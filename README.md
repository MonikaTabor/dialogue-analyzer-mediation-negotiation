# Dialogue Analyzer — Mediation & Negotiation Adaptation (`draft0structure`)

**Part of the Human-Centered Agentic Strategy Orchestrator architecture**

A working draft of an analytical specification, validation contract, and reference code snippets for analyzing dialogue dynamics in mediation, negotiation, and cross-team alignment—focused on **experience and interaction analysis** (turn dynamics, neutrality/paraphrasing checks, and concrete closure) rather than personality guessing or open-ended AI commentary.

## Why this draft exists
When building LLM-assisted dialogue or workshop analyzers, "happy-path" prompts often look convincing on demos and break down on real conversations—mixing objective interaction signals with subjective labels, missing neutrality/nudging issues, or celebrating vague agreement without concrete commitments.

This `draft0structure` package provides a lightweight starting point for anyone building similar tooling:
- **Output & validation contract (`schemas/`):** A structured JSON example showing how an analyzer can emit consistent signals, scores, flags, and guidance instead of free-form prose.
- **Pitfalls, rules & boundaries (`docs/validation-and-rules.md`):** Practical failure modes, neutrality and closure checks, applicability limits, and IP/synthetic-data boundaries.
- **Code snippets (`snippets/`):** Two small, self-contained reference snippets (TypeScript and Python) illustrating structured schema/contract handling and post-output validation checks.
- **Synthetic test cases (`samples/`):** Anonymized, synthetic scenarios covering cross-team friction, leader dominance/neutrality risk, and vague closure.

## Repository layout (`draft0structure`)
- `README.md` — Module overview and navigation.
- `schemas/dialogue-analysis-example.schema.json` — JSON Schema for structured dialogue/turn analysis output.
- `docs/validation-and-rules.md` — Pitfalls, anti-patterns, validation rules, and scope/IP notes.
- `snippets/ts_schema_and_contract.ts` — TypeScript snippet defining input/output contracts and a lightweight validation guard.
- `snippets/py_post_validation_checks.py` — Python snippet running deterministic consistency/closure checks on parsed analyzer output.
- `samples/synthetic-scenarios.json` — Synthetic scenarios (silo tension, neutrality/dominance alert, apparent consensus without SMART closure).

## Status & IP note
This is `draft0structure`—an early structural draft using synthetic data only. It does not contain confidential client files or full third-party copyrighted methodologies.
