// Dias da conferência em horário de Brasília (UTC-3).
const DAYS = [
  [Date.parse("2026-12-12T09:00:00-03:00"), Date.parse("2026-12-12T21:00:00-03:00"), "O 1º dia começa em"],
  [Date.parse("2026-12-13T09:00:00-03:00"), Date.parse("2026-12-13T21:00:00-03:00"), "O 2º dia começa em"],
] as const;

export type CountdownState = { kind: "wait"; ms: number; label: string } | { kind: "live" } | { kind: "over" };

export function countdownState(now: number): CountdownState {
  for (const [start, end, label] of DAYS) {
    if (now < start) return { kind: "wait", ms: start - now, label };
    if (now < end) return { kind: "live" };
  }
  return { kind: "over" };
}
