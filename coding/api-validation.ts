// Exercise: API response validation without a schema library.
// Mirrors what you assert in Rest Assured / Playwright API suites:
// shape, types, business rules, and pagination integrity.

export type FieldType = 'string' | 'number' | 'boolean' | 'object' | 'array';

export interface FieldRule {
  type: FieldType;
  required?: boolean;
  /** For numbers: inclusive bounds. For strings/arrays: length bounds. */
  min?: number;
  max?: number;
  pattern?: RegExp;
}

export type Schema = Record<string, FieldRule>;

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

function typeOf(value: unknown): string {
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

/** Validate a JSON object against a flat schema, collecting ALL errors. */
export function validateSchema(data: unknown, schema: Schema): ValidationResult {
  const errors: string[] = [];
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return { valid: false, errors: [`expected object, got ${typeOf(data)}`] };
  }
  const obj = data as Record<string, unknown>;
  for (const [field, rule] of Object.entries(schema)) {
    const value = obj[field];
    if (value === undefined || value === null) {
      if (rule.required) errors.push(`${field}: required but missing`);
      continue;
    }
    if (typeOf(value) !== rule.type) {
      errors.push(`${field}: expected ${rule.type}, got ${typeOf(value)}`);
      continue;
    }
    const measured =
      rule.type === 'number' ? (value as number) : (value as string | unknown[]).length;
    if (rule.min !== undefined && measured < rule.min) {
      errors.push(`${field}: ${measured} is below min ${rule.min}`);
    }
    if (rule.max !== undefined && measured > rule.max) {
      errors.push(`${field}: ${measured} exceeds max ${rule.max}`);
    }
    if (rule.pattern && typeof value === 'string' && !rule.pattern.test(value)) {
      errors.push(`${field}: "${value}" does not match ${rule.pattern}`);
    }
  }
  return { valid: errors.length === 0, errors };
}

export interface ApiResponse<T = unknown> {
  status: number;
  headers: Record<string, string>;
  body: T;
}

/** Assert-style check: status + JSON content type. Returns list of problems. */
export function checkResponse(
  res: ApiResponse,
  expectedStatus: number,
): ValidationResult {
  const errors: string[] = [];
  if (res.status !== expectedStatus) {
    errors.push(`expected status ${expectedStatus}, got ${res.status}`);
  }
  const contentType = res.headers['content-type'] ?? res.headers['Content-Type'] ?? '';
  if (!contentType.includes('application/json')) {
    errors.push(`expected JSON content-type, got "${contentType || 'none'}"`);
  }
  return { valid: errors.length === 0, errors };
}

export interface Page<T> {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
}

/**
 * Walk a paginated endpoint and verify integrity: every page fetched,
 * no duplicate ids, item count matches totalItems.
 * `fetchPage` is injected so this is testable without a network.
 */
export async function collectAllPages<T extends { id: string | number }>(
  fetchPage: (page: number) => Promise<Page<T>>,
): Promise<{ items: T[]; errors: string[] }> {
  const errors: string[] = [];
  const items: T[] = [];
  const first = await fetchPage(1);
  items.push(...first.items);
  for (let p = 2; p <= first.totalPages; p++) {
    const page = await fetchPage(p);
    if (page.page !== p) errors.push(`requested page ${p}, got page ${page.page}`);
    items.push(...page.items);
  }
  const ids = new Set(items.map((i) => i.id));
  if (ids.size !== items.length) {
    errors.push(`duplicate ids across pages: ${items.length - ids.size} duplicates`);
  }
  if (items.length !== first.totalItems) {
    errors.push(`expected ${first.totalItems} items, collected ${items.length}`);
  }
  return { items, errors };
}
