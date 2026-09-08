/* ============================================================================
   TERM BOUNDARY — one place decides what a status means when a term closes

   Extracted from AdvanceCohortPage on 2026-09-08, when #10's Progress tab
   needed the same arithmetic to project the running term. Two copies of these
   rules would have disagreed the first time one of them changed, and the
   figure they produce is the one that reaches ACEN.

   ── THE DISTINCTION THIS MODULE EXISTS TO HOLD ──────────────────────────
   `disposition` and `counts` are two different questions:

     disposition  Does this student move to Sem N+1, or retake Sem N?
     counts       Does this student appear in the term's "Ended" figure?

   For every status but one the answer is the same. The exception is an
   unresolved Incomplete: Client Q14 came back B on 2026-09-08 — the student is
   NOT counted in Ended until the Incomplete is finished — while the `I` carries
   a ~30-day deadline that routinely falls after the term boundary, so they DO
   advance. They move on; they are simply not yet in the number.

   Conflating the two was a real defect, and it made "Ended" and "who is here
   next term" the same population when they are not.
   ========================================================================= */

export const RULES = {
  active: { group: "advancing", disposition: "advance" },
  incomplete: { group: "decide", disposition: "advance", counts: false },
  nursing: { group: "decide", disposition: "repeat" },
  academic: { group: "decide", disposition: "advance" },
  withdrawing: {
    group: "blocked",
    reason: "Withdrawal in process — finish or cancel it first",
  },
  withdrew: { group: "gone", reason: "Withdrew" },
  optedtemp: { group: "gone", reason: "Opted out — temporarily" },
  optedperm: { group: "gone", reason: "Opted out — permanently" },
};

export const ruleFor = (status) => RULES[status] ?? RULES.active;

/* Splits a roster the way a term boundary does. Returned separately rather
   than pre-summed, because #12 renders the groups and #10 only needs the
   counts — and a shared shape is what stops them describing one student
   differently. */
export function splitAtBoundary(roster) {
  const out = { advancing: [], decide: [], blocked: [], gone: [] };
  for (const s of roster) {
    const rule = ruleFor(s.status);
    if (rule.group === "gone" || rule.group === "blocked") {
      out[rule.group].push({ ...s, reason: rule.reason });
    } else if (rule.group === "decide") {
      out.decide.push(s);
    } else {
      out.advancing.push(s);
    }
  }
  return out;
}

/* THE THREE FIGURES, which used to be one.

     started   everyone in the cohort when the term began
     stillIn   everyone still in it at term end — advancing plus repeating.
               ROSTER CONTINUITY: it decides who is here next term.
     ended     of those, the ones the college will COUNT this term. An
               unresolved Incomplete is excluded until it is finished (Q14),
               so ended <= stillIn and the gap is `held`.

   `dispositionOf` is injected because #12 lets a person override the default
   per student, while #10 is projecting and takes the defaults as they stand. */
export function closeTerm(roster, dispositionOf = (s) => ruleFor(s.status).disposition) {
  const groups = splitAtBoundary(roster);
  let advance = 0;
  let repeat = 0;
  const held = [];

  for (const s of [...groups.advancing, ...groups.decide]) {
    if (dispositionOf(s) === "advance") advance += 1;
    else repeat += 1;
    /* Held whether they advance or retake: Q14 is about the outstanding `I`,
       not about which semester they sit in next. */
    if (ruleFor(s.status).counts === false) held.push(s);
  }

  /* Exits itemised by the client's own status, so "started minus ended" is
     never an unexplained gap. A repeat is NOT an exit — that student is still
     in the cohort, just retaking. */
  const exits = {};
  for (const s of [...groups.blocked, ...groups.gone]) {
    exits[s.status] = (exits[s.status] ?? 0) + 1;
  }

  const started = roster.length;
  const stillIn = advance + repeat;
  const ended = stillIn - held.length;
  const pct = (n) => (started > 0 ? Math.round((n / started) * 100) : null);

  return {
    groups,
    advance,
    repeat,
    held,
    exits,
    started,
    stillIn,
    ended,
    notAdvancing: groups.blocked.length + groups.gone.length,
    progression: pct(ended),
    progressionIfResolved: pct(stillIn),
  };
}
