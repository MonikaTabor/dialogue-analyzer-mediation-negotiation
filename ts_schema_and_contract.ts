/**
 * draft0structure — TypeScript contract & lightweight structural guard
 * Illustrates how to keep LLM dialogue-analysis outputs typed and verifiable
 * before passing them to UI components or downstream pipelines.
 */

export type RoleId = "MEDIATOR_OR_FACILITATOR" | "SIDE_A" | "SIDE_B" | "ALL_PARTICIPANTS";
export type FlagSeverity = "INFO" | "WARN" | "ALERT";
export type ClosureStatus = "PASS" | "PARTIAL" | "MISSING_SPECIFICS" | "NOT_APPLICABLE";

export interface DialogueTurnInput {
  turnId: string;
  speaker: string;
  role: RoleId;
  text: string;
  timestampSec?: number;
}

export interface AnalysisFlag {
  code: string;
  severity: FlagSeverity;
  detail: string;
}

export interface DialogueAnalysisResult {
  sessionId: string;
  consistencyScore: number; // expected range: [0.0, 1.0]
  tensionLevel: number; // expected range: [0.0, 1.0]
  smartClosureStatus: ClosureStatus;
  flags: AnalysisFlag[];
}

function isUnitInterval(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 1;
}

export function validateAnalysisContract(raw: unknown): {
  ok: boolean;
  errors: string[];
  data?: DialogueAnalysisResult;
} {
  const errors: string[] = [];
  if (!raw || typeof raw !== "object") {
    return { ok: false, errors: ["Payload must be a non-null object."] };
  }

  const candidate = raw as Record<string, unknown>;
  if (typeof candidate.sessionId !== "string" || candidate.sessionId.trim() === "") {
    errors.push("sessionId must be a non-empty string.");
  }
  if (!isUnitInterval(candidate.consistencyScore)) {
    errors.push("consistencyScore must be a number within [0.0, 1.0].");
  }
  if (!isUnitInterval(candidate.tensionLevel)) {
    errors.push("tensionLevel must be a number within [0.0, 1.0].");
  }
  if (!Array.isArray(candidate.flags)) {
    errors.push("flags must be an array.");
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: [],
    data: candidate as unknown as DialogueAnalysisResult,
  };
}
