# Validation Rules, Pitfalls & Scope (`draft0structure`)

This note summarizes common failure modes when building AI-assisted tools for analyzing experience, facilitation, and negotiation dynamics—plus practical guardrails and IP boundaries.

## 1. Common pitfalls if you build something similar
- **Turning observable dialogue into personality labels:** Treating utterances as proof of personality traits or psychological diagnosis rather than observable interaction patterns (e.g., accusations, leading questions, missing deadlines).
- **Taking sides under the guise of "helpfulness":** Agreeing with one party's framing ("You're right, they always...") or pushing a leading question instead of keeping a neutral, verifiable reflection of stated concerns and interests.
- **Mistaking polite tone for real agreement:** Marking a conversation as resolved when participants only say "we'll try" or "sounds good" without defining **who** does **what**, **by when**, and **how** progress is checked.
- **Ignoring turn/airtime skew:** Looking only at overall sentiment while one speaker or side dominates the floor and key stakeholders barely speak.
- **Unbounded free-text model outputs:** Allowing the LLM to return unstructured commentary that cannot be reliably parsed, audited, or compared across sessions.

## 2. Practical validation rules (draft)
1. **Strict contract first:** Require structured output (`schemas/dialogue-analysis-example.schema.json`) and validate types, enums, and numeric bounds `[0.0, 1.0]` before rendering UI or storing analytics.
2. **Evidence-bound claims:** Tie neutrality/paraphrasing flags to specific turns or wording rather than vague impressions.
3. **Closure check at the end of alignment/negotiation:** Flag `VAGUE_CLOSURE` / `MISSING_SPECIFICS` whenever commitments lack an owner, concrete deliverable, or target date/time.
4. **Deterministic post-checks alongside LLM output:** Combine model judgment with simple code assertions (e.g., if `consistency_score < 0.4`, require at least one `ALERT` or `WARN` flag and a concrete next step).

## 3. Scope & boundaries
- **Intended for:** Structuring dialogue review, spotting facilitation/negotiation blind spots, and testing repeatable evaluation logic on synthetic or properly anonymized inputs.
- **Not intended for:** Clinical/psychological assessment, automated HR/disciplinary decisions, or acting as a sole source of truth without human judgment.

## 4. Intellectual property & synthetic data note
All examples and specifications in `draft0structure` use synthetic scenarios and generalized architectural concepts. Confidential client materials and full third-party copyrighted methodologies or training texts are excluded.
