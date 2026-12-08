"""draft0structure — Python post-output validation checks.

Demonstrates deterministic sanity checks on structured dialogue-analysis output
so low-consistency sessions or missing-closure endings are caught consistently.
"""

from dataclasses import dataclass, field
from typing import List


@dataclass
class Flag:
    code: str
    severity: str  # "INFO" | "WARN" | "ALERT"
    detail: str


@dataclass
class AnalysisOutput:
    session_id: str
    consistency_score: float
    tension_level: float
    smart_closure_status: str  # "PASS" | "PARTIAL" | "MISSING_SPECIFICS" | "NOT_APPLICABLE"
    flags: List[Flag] = field(default_factory=list)


def run_deterministic_checks(result: AnalysisOutput) -> List[str]:
    """Return human-readable validation issues found in the analysis result."""
    issues: List[str] = []

    for name, val in (
        ("consistency_score", result.consistency_score),
        ("tension_level", result.tension_level),
    ):
        if not (0.0 <= val <= 1.0):
            issues.append(f"{name}={val} is outside valid range [0.0, 1.0].")

    has_alert_or_warn = any(f.severity in {"WARN", "ALERT"} for f in result.flags)
    if result.consistency_score < 0.45 and not has_alert_or_warn:
        issues.append(
            "Low consistency_score (< 0.45) should include at least one WARN or ALERT flag."
        )

    has_closure_flag = any(f.code == "VAGUE_CLOSURE" for f in result.flags)
    if result.smart_closure_status == "MISSING_SPECIFICS" and not has_closure_flag:
        issues.append(
            "smart_closure_status is MISSING_SPECIFICS but VAGUE_CLOSURE flag is missing."
        )

    return issues


if __name__ == "__main__":
    sample = AnalysisOutput(
        session_id="SYN-003-CLOSURE",
        consistency_score=0.32,
        tension_level=0.25,
        smart_closure_status="MISSING_SPECIFICS",
        flags=[
            Flag(
                code="VAGUE_CLOSURE",
                severity="WARN",
                detail="Agreement lacks named owners, concrete deliverables, and target deadline.",
            )
        ],
    )
    print("Issues found:", run_deterministic_checks(sample))
