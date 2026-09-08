import { useState } from "react";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import Tabs, { TabPanel } from "../../components/ui/Tabs";
import { ALL_STUDENTS } from "./demoData";
import { COHORT_DETAIL } from "../cohorts/demoData";
import { parseTerm, addTerms, termLabel } from "../cohorts/terms";
import StudentProfileHeader from "./StudentProfileHeader";
import StudentOverviewTab from "./tabs/StudentOverviewTab";
import StudentTimelineTab from "./tabs/StudentTimelineTab";
import StudentGradesTab from "./tabs/StudentGradesTab";

/* ============================================================================
   #16 STUDENT PROFILE — the screen the page list calls the heart of the product

   Three tabs, and the middle one is the reason the module exists. #65 Audit
   Log was deferred out of Phase 1, so Timeline & Cohort History is the ONLY
   place this app shows a student's history — and Client Q15 (2026-09-08) is
   Betty telling us that is her worst gap, unprompted:

     "Students who reinstate are typically lost in the count because no one
      really goes back to see where they started and with which cohort they
      belong to for completion rates. I believe that the platform you are
      building will help eliminate that issue."

   ── TAB LIVES IN THE URL, LIKE #10 ──────────────────────────────────────
   `#/students/<id>/<tab>` so a tab survives a refresh and can be linked. Same
   shape as the cohort detail route, and matched by the same table — see
   `src/router.js`, where the ordering rule that used to be a comment became
   something the code enforces.

   ── BUILT ONE TAB AT A TIME, DELIBERATELY ───────────────────────────────
   Overview first. The other two are named in the strip and disabled rather
   than hidden: a person who lands here should see the shape of the record they
   are going to get, and hiding a tab until it exists means the screen changes
   shape under them next week. They are not placeholders — they are a stated
   order of work.
   ========================================================================= */

const TABS = ["overview", "timeline", "grades"];

export default function StudentProfilePage({ studentId, tab }) {
  const student = ALL_STUDENTS.find((s) => s.id === studentId);
  if (!student) return <NotFound studentId={studentId} />;

  const active = TABS.includes(tab) ? tab : "overview";

  /* ── WHAT #18 JUST RECORDED ────────────────────────────────────────────
     Read once from sessionStorage and cleared, the same way #10 picks up a
     transition from #12 Advance. Read in an initialiser rather than an effect
     so the banner is in the first paint — arriving, seeing nothing, and then
     seeing a banner appear is worse than either.

     ⚠️ This is the ONLY thing that changes on the page. The demo does not
     mutate the student, and doing so would mean re-deriving every figure on
     three tabs from a mutated record — a simulation of a backend rather than
     a design. What IS real is the transition: what was chosen, what it turns
     into, and where it shows up. The banner says plainly that nothing was
     saved, so the screen is never claiming more than it did. */
  const [recorded, setRecorded] = useState(() => {
    try {
      const raw = sessionStorage.getItem("easycohort:lastStudentEvent");
      if (!raw) return null;
      sessionStorage.removeItem("easycohort:lastStudentEvent");
      const parsed = JSON.parse(raw);
      return parsed.studentId === studentId ? parsed : null;
    } catch {
      return null;
    }
  });
  const cohort = student.cohort;
  const detail = cohort ? COHORT_DETAIL[cohort.id] : null;
  const intake = parseTerm(detail?.intakeTerm);

  /* THE TWO DATES THE HEADER CARRIES.

     `started` is the term this student began IN THIS COHORT, which for a
     reinstated joiner is not the cohort's own intake — they arrived part-way
     through, and saying "Fall 2025" for someone who joined in Summer 2026
     would be the exact error Q16 exists to prevent.

     `expected` is the cohort's final term, because a student progressing every
     semester finishes when their cohort does. A student who has already
     graduated gets the real date instead. */
  const started =
    intake && student.entrySemester
      ? termLabel(addTerms(intake, student.entrySemester - 1))
      : null;

  const expected =
    student.status === "graduated"
      ? (cohort?.when ?? null)
      : intake && cohort
        ? termLabel(addTerms(intake, cohort.of - 1))
        : null;

  const goTo = (key) => {
    window.location.hash = `#/students/${student.id}/${key}`;
  };

  const tabList = [
    { key: "overview", label: "Overview" },
    { key: "timeline", label: "Timeline & Cohort History" },
    { key: "grades", label: "Course & Grade Progress" },
  ];

  return (
    <>
      <StudentProfileHeader
        student={student}
        started={started}
        expected={expected}
        onRecordChange={() =>
          (window.location.hash = `#/students/${student.id}/record`)
        }
      />

      {/* No top margin. `main` already puts gap-section between its
          children, so mt-shell here was a 24px gap stacked on a 32px one —
          the tabbed card sat noticeably further from the stats than the stats
          sat from the title. */}
      {/* No `mt-shell` here or on the card below it — `main` already puts
          `gap-section` between its children, so the margin was a second gap
          stacked on the first. */}
      {recorded && (
        <Alert tone="info" title={`${recorded.label} — recorded`}>
          {/* Dismiss on the RIGHT, centred against the text rather than sitting
              under it. Under the last line it read as a third sentence; beside
              the block it reads as what it is — the control that closes this. */}
          <div className="flex items-center justify-between gap-5">
            <span className="min-w-0">
              <span className="block">
                {(recorded.rows ?? [])
                  .map(([label, , to]) => `${label}: ${to}`)
                  .join(" · ")}
                {recorded.effectiveDate ? ` · effective ${recorded.effectiveDate}` : ""}
              </span>
              <span className="mt-1.5 block">
                <em className="not-italic text-ink-muted">
                  Not persisted — this prototype has no database, so the figures
                  on this page have not moved.
                </em>
              </span>
            </span>

            <button
              type="button"
              onClick={() => setRecorded(null)}
              className={[
                "shrink-0 rounded-md border border-line bg-surface px-2.5 py-1.5",
                "text-label font-medium text-ink-2",
                "transition-colors duration-quick ease-out-soft",
                "hover:border-line-strong hover:bg-surface-alt hover:text-ink",
              ].join(" ")}
            >
              Dismiss
            </button>
          </div>
        </Alert>
      )}

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        <Tabs
          tabs={tabList}
          active={active}
          onChange={goTo}
          idPrefix={`student-${student.id}`}
        />

        <TabPanel idPrefix={`student-${student.id}`} tabKey={active}>
          {active === "overview" && <StudentOverviewTab student={student} />}
          {active === "timeline" && (
            <StudentTimelineTab student={student} recorded={recorded} />
          )}
          {active === "grades" && (
            <StudentGradesTab student={student} recorded={recorded} />
          )}
        </TabPanel>
      </section>
    </>
  );
}

/* Not a placeholder card — a stated position in a queue. The rule this
   codebase follows is that a placeholder is a card nobody designed and
   everybody reviews, so the tab says which one it is and when it comes. */
function NotYet({ tab }) {
  return (
    <div className="px-5 py-10">
      <p className="text-h3 text-ink">{tab}</p>
      <p className="mt-1.5 text-sm text-ink-muted">
        Being designed next. Overview was built first because the other two
        depend on decisions it settles &mdash; where a student entered their
        cohort, and which cohort they entered from.
      </p>
    </div>
  );
}

function NotFound({ studentId }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-line bg-surface px-5 py-16 text-center">
      <p className="text-h3 text-ink">That student could not be found</p>
      <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
        Nothing matches <span className="font-mono text-ink-2">{studentId}</span>.
      </p>
      <Button
        variant="create"
        icon={null}
        className="mt-5"
        onClick={() => (window.location.hash = "#/students")}
      >
        Back to all students
      </Button>
    </div>
  );
}
