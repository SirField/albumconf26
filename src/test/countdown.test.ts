import { describe, expect, it } from "vitest";
import { countdownState } from "../lib/countdown";
const t = (s: string) => Date.parse(s);
describe("countdownState", () => {
  it("conta até o 1º dia", () => expect(countdownState(t("2026-12-12T08:00:00-03:00"))).toEqual({ kind: "wait", ms: 36e5, label: "O 1º dia começa em" }));
  it("ao vivo no 1º dia", () => expect(countdownState(t("2026-12-12T15:00:00-03:00")).kind).toBe("live"));
  it("conta até o 2º dia à noite", () => expect(countdownState(t("2026-12-12T23:42:00-03:00"))).toEqual({ kind: "wait", ms: 9 * 36e5 + 18 * 6e4, label: "O 2º dia começa em" }));
  it("ao vivo no 2º dia", () => expect(countdownState(t("2026-12-13T10:00:00-03:00")).kind).toBe("live"));
  it("encerrado depois das 21h do dia 13", () => expect(countdownState(t("2026-12-13T21:00:00-03:00")).kind).toBe("over"));
});
