/* ============================================================================
   STUDENT IDENTITY — 🅓, the third shared primitive of this design

   Like 🅐 the cohort chip and 🅑 the membership marker, this exists because the
   same pairing is already copied in FOUR places — #10's roster, #12's
   disposition rows, #13's completion rows and #14's candidate list — and #15,
   #16 and #18 all want it too. Extracting it now stops seven copies drifting.

   ── A STUDENT IS EASIER THAN A COHORT, AND THAT IS THE POINT ────────────
   The cohort chip needs four parts because a cohort has no name — `1226` alone
   is ambiguous between an RN and a PN cohort. A student HAS a name, so identity
   is just two things:

       Achebe, Ferdinand          ← the name
       264014                     ← the student ID

   Programme, cohort and semester are CONTEXT, not identity. They get their own
   columns on #15 and their own strip on #16. Folding them in here would repeat
   on every row what the row already says in its other cells.

   ── THE ID IS NEVER OPTIONAL ────────────────────────────────────────────
   It is the client's own primary key: their worksheets open with `ID`, then
   last name, then first name. And it is how they tell two students with the
   same surname apart — which a 251-student list will contain. So the id is
   always rendered, in mono, muted: present for the person who needs it,
   quiet for the person who does not.

   ── SURNAME FIRST IN LISTS, NATURAL ORDER AS A TITLE ────────────────────
   The one real decision here. Their worksheets are sorted by surname and hold
   last name and first name in separate columns, so surname-first is their own
   convention — but it also solves a legibility problem we created.

   A surname-sorted list rendered in natural order reads as UNSORTED:

       Ferdinand Achebe      ← sorted by A-chebe
       Leopold Achterberg    ← sorted by A-chterberg
       Bronwyn Adeyemi       ← sorted by A-deyemi

   Three rows, first names F, L, B — the eye sees no order at all. Rendered
   surname-first the sort becomes visible:

       Achebe, Ferdinand
       Achterberg, Leopold
       Adeyemi, Bronwyn

   So: `list` puts the surname first, `lead` uses natural order because #16's
   header is a title rather than a row in a sorted column. Same component,
   because a person's name must not be formatted two different ways by two
   different files.
   ========================================================================= */

/* Last token is the surname. Good enough for this data set and honest about
   its limit: a real system needs separate `first_name` / `last_name` columns,
   which the client's own sheets already have and the PM's schema should too. */
function split(name) {
  const parts = name.trim().split(/\s+/);
  return { first: parts.slice(0, -1).join(" "), last: parts.at(-1) };
}

export function sortKey(name) {
  const { first, last } = split(name);
  return `${last} ${first}`.toLowerCase();
}

export function surnameFirst(name) {
  const { first, last } = split(name);
  return first ? `${last}, ${first}` : last;
}

export default function StudentIdentity({
  student,
  /* `list`  surname first, 13.5px — dense rows on #15, #10, #12, #13
     `lead`  natural order, 19px — #16's page title and #18's drawer subject */
  variant = "list",
  /* A second line under the name. #15 uses it for nothing; #18 uses it for the
     event being recorded, #16 for the programme. Passing it here rather than
     rendering it outside keeps the two lines optically locked together. */
  note,
  className = "",
}) {
  const lead = variant === "lead";

  return (
    <span className={["block min-w-0", className].join(" ")}>
      <span className="flex flex-wrap items-baseline gap-x-2">
        <span
          className={[
            "min-w-0 truncate text-ink",
            lead ? "text-h2 font-semibold" : "text-sm font-medium",
          ].join(" ")}
        >
          {lead ? student.name : surnameFirst(student.name)}
        </span>

        {/* Mono, because it is a number people read digit by digit when
            checking one against a printed sheet. */}
        <span
          className={[
            "shrink-0 font-mono text-ink-muted",
            lead ? "text-sm" : "text-data",
          ].join(" ")}
        >
          {student.id}
        </span>
      </span>

      {note && (
        <span className="mt-0.5 block truncate text-data text-ink-muted">
          {note}
        </span>
      )}
    </span>
  );
}
