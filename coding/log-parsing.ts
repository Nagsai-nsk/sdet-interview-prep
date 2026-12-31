// Exercise: parse and summarise structured application logs.
// Format per line: 2026-12-31T10:15:30Z LEVEL service message...
// Log analysis is daily SDET work: triage, flake hunts, CI failure grouping.

export type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL';

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  service: string;
  message: string;
}

const LINE_PATTERN =
  /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)\s+(DEBUG|INFO|WARN|ERROR|FATAL)\s+(\S+)\s+(.*)$/;

/** Parse log text into entries; malformed lines are counted, not silently dropped. */
export function parseLogs(text: string): { entries: LogEntry[]; malformed: number } {
  const entries: LogEntry[] = [];
  let malformed = 0;
  for (const line of text.split('\n')) {
    if (line.trim() === '') continue;
    const match = LINE_PATTERN.exec(line);
    if (!match) {
      malformed++;
      continue;
    }
    entries.push({
      timestamp: match[1],
      level: match[2] as LogLevel,
      service: match[3],
      message: match[4],
    });
  }
  return { entries, malformed };
}

/** Count entries per level. */
export function countByLevel(entries: LogEntry[]): Record<LogLevel, number> {
  const counts: Record<LogLevel, number> = {
    DEBUG: 0,
    INFO: 0,
    WARN: 0,
    ERROR: 0,
    FATAL: 0,
  };
  for (const e of entries) counts[e.level]++;
  return counts;
}

/** Services with the most ERROR+FATAL entries, descending. */
export function topErrorServices(
  entries: LogEntry[],
  limit: number,
): { service: string; errors: number }[] {
  const counts = new Map<string, number>();
  for (const e of entries) {
    if (e.level === 'ERROR' || e.level === 'FATAL') {
      counts.set(e.service, (counts.get(e.service) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([service, errors]) => ({ service, errors }))
    .sort((a, b) => b.errors - a.errors || a.service.localeCompare(b.service))
    .slice(0, limit);
}

/**
 * Group error messages into signatures by masking volatile parts
 * (numbers, UUIDs, hex ids) — how real failure-clustering works.
 */
export function errorSignature(message: string): string {
  return message
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '<uuid>')
    .replace(/\b\d+\b/g, '<n>')
    .trim();
}

export function groupErrors(
  entries: LogEntry[],
): { signature: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const e of entries) {
    if (e.level !== 'ERROR' && e.level !== 'FATAL') continue;
    const sig = errorSignature(e.message);
    counts.set(sig, (counts.get(sig) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([signature, count]) => ({ signature, count }))
    .sort((a, b) => b.count - a.count);
}
