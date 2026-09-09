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

   ── AND WHEN IT RESOLVES, THE CLOSED TERM IS REOPENED ───────────────────
   Client Q18 came back A on 2026-09-09, and it is the half of Q14 that was
   missing. A student finishes an Incomplete in October; the Fall term closed
   in August and they are already sitting in the Spring class. Where do they go?

     A  back into FALL's Ended. Fall's progression % changes after the fact.
     B  forward into SPRING's Started.

   She said A. So `ended` IS NOT IMMUTABLE, and that is the whole consequence:
   a figure this system has already shown a director — and, at year end, ACEN —
   can legitimately move. Three things follow, and all three are design
   requirements rather than implementation details:

     1  A closed term carrying `held > 0` is NOT FINISHED. It is a record with
        a known outstanding correction, which is a different thing from a
        record, and #10 has to say so on the row rather than let a reader take
        the % as settled.
     2  A restatement must carry its own provenance — what the figure was, what
        it became, and when. A number that changes silently is worse than one
        that was wrong, because nobody can tell that it changed.
     3  It does not cascade. Restating Fall's Ended does NOT move Spring's
        Started: the student sat in the Spring class either way, and Q15's
        chain (Ended + joiners = next Started) is about reinstated joiners, not
        about this. A restatement touches ONE term's `ended`, and stops.

   `restateTerm` below is where all three live, so #10, #12 and #18 quote one
   arithmetic instead of three.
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

   `held` is therefore not a footnote — it is the size of the correction this
   term is still owed. Q18 = A means every one of those students comes BACK
   into this `ended` when their `I` resolves, so `progressionIfResolved` is
   not a hypothetical: it is the figure this term reaches if nobody fails.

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
    /* Where this term LANDS once every outstanding `I` resolves in the
       student's favour — the ceiling, not a forecast. Under Q18 = A it is a
       figure this same term will actually be restated to, which is why #10
       shows it on a closed row and not only on the running one. */
    progressionIfResolved: pct(stillIn),
  };
}

/* ── RESTATEMENT — a closed term, corrected ──────────────────────────────
   Q18 = A. `term` is a row out of TERM_HISTORY; `resolved` is how many of its
   held Incompletes have now finished in the student's favour.

   Returns the SAME shape with `ended` moved and a `restated` block attached,
   never a bare new number: rule 2 in the header is that a figure which changes
   must carry what it changed from. #10 renders that block; nothing else has to
   remember to.

   ⚠️ `resolved` MEANS RESOLVED, NOT PASSED, and that distinction was a defect
   on #18 until 2026-09-09. The obvious reading is that only a favourable
   outcome puts the student back into Ended. It is wrong, and `closeTerm` above
   is the proof: `held` is the set whose rule says `counts: false`, and only
   `incomplete` carries that flag. A student whose `I` resolves as a FAILURE
   becomes `nursing` or `academic` — neither of which is held — so they are
   counted too. They stay in the cohort and repeat the semester, and #10's own
   docblock already says a repeat is not an exit.

       carrying I    started 5  stillIn 4  held 1  ended 3   60%
       resolved pass started 5  stillIn 4  held 0  ended 4   80%
       resolved FAIL started 5  stillIn 4  held 0  ended 4   80%   ← same

   So BOTH outcomes restate the term by the same amount. What they change is
   `disposition` — advance against repeat — which is the other question this
   module exists to keep separate. #18 used to tell the reader "Still not
   counted" on the failing branch, which was the conflation this file was
   extracted to end, wearing a different hat.

   One guard, therefore, and it is real: you cannot restate more students than
   the term is holding, or `ended` climbs past `stillIn` and the progression %
   past the number of people who were actually there. */
export function restateTerm(term, { resolved = 0, on = null } = {}) {
  const n = Math.max(0, Math.min(resolved, term.held ?? 0));
  if (n === 0) return term;

  const from = term.ended;
  const ended = from + n;

  return {
    ...term,
    ended,
    held: Math.max(0, (term.held ?? 0) - n),
    restated: {
      from,
      to: ended,
      n,
      on,
      /* Both percentages, because the row has to show the correction and not
         just the corrected figure. Rounded here so the two never disagree with
         the one #10 prints. */
      fromPct: Math.round((from / term.started) * 100),
      toPct: Math.round((ended / term.started) * 100),
    },
  };
}
