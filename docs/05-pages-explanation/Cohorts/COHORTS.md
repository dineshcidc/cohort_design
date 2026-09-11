# 🎓 Cohorts Module (Screens #9–14) — Flow & Page Explanation

> ⚠️ **Indha file oru VITTIYAASAM — design-ku MUNNADI ezhudhinadhu.**
>
> Indha folder-oda rule: *"design pannitta pinnadi ezhudhura reference."* Aana
> Cohorts module-la **aaru screen** irukku, and adhula moonu (#12, #13, #14)
> **cohort-oda ellaa student-a onnaa maathura** transition. Antha flow-a
> munnadiye onnaa pesi mudikkaama oru screen-a design panna, **rework
> guarantee**.
>
> So indha file **rendu velai** seiyum:
> 1. **Ippo (design-ku munnadi):** ottha flow, aaru page-oda purpose, order, and
>    settle aagi irukkura vishayangal — idhu **contract**.
> 2. **Design nadakkura podhu:** ovvoru screen mudinjadhum, andha screen-oda
>    section-la `✅ Designed` nu potu, real component / data details
>    nirappanum — appo idhu Dashboard-oda file pola full reference aagidum.
>
> **Date:** 2026-09-07 (Day 6) · doc sync **2026-09-09**
> **Status:** ✅ **AARU SCREEN-UM BUILD AACHU.** Flow FINAL, **D1–D4 decide
> aachu** (§11), client **Q1–Q12 badhil vandhaachu** (§12).
> ✅ **2026-09-08: Q14–Q17 badhil vandhaachu** (§13). 🔴 **#12-la oru defect**
> — Q14 = B namma `ended` calculation-a contradict pannudhu, fix aachu.
>
> ### 🎉 2026-09-09 — **Q18-um Q13-um badhil vandhuduchu. Cohorts-la edhuvum pending illa.**
>
> | Q | Badhil | Enna aachu |
> |---|---|---|
> | **Q18** | **A** — closed term **RESTATE** aagum | `termBoundary.js` `restateTerm()` 🆕 · #10-la **holding** row-um **restated** row-um vera vera theriyum · 🔴 idhu **#18-la oru defect-a** kandupidichadhu |
> | **Q13** | **A** — NCLEX venum | `licensure.js` 🆕 · #11-la real card · `PENDING_Q13_LICENSURE` **flag poidichu** |
> | **Q21** | **B** — warn, block illa | Already appadi thaan build aayirundhadhu. Confirm mattum |
>
> ⚠️ **Q13-oda badhil naama ketkiradhavida jaasthi.** Rate **first-time** pass
> rate — Board-oda **January** report thaan adha sollum, **monthly** report yaar
> test panninaanga-nu mattum sollum. So **moonu figure**, rendu illa. §15 paakka.

---

## 🔨 BUILD LOG — design nadakkura podhu enna maarichu (2026-09-07)

> Indha file **design-ku munnadi** ezhudhinadhu, so build panra podhu sila
> vishayam maarichu. **Ovvondrum inga pathivu** — illaati indha file rendu naal
> kazhichu poi sollum, and adhu indha file-oda sondha rule.

| Enna maarichu | Munnadi | Ippo | Yen |
|---|---|---|---|
| **#11 · #12 · #13 type** | Modal | **PAGE** | Dinesh-oda call. Moonum **niraiya data** — #12-la 36 student-oda disposition, #13-la 28 completion date + on-time flag, #11-la 8 field moonu subject-la. Modal-la antha ellaam oru box-ku ulle scroll aagum, and **live counts + impact preview** kooda scroll aagi poidum. Page-aa aanaa **sticky aside** kidaikkum — counts, impact, commit moonum kannu munnadi nikkum. |
| **`Modal.jsx`** | Build pannachu | **Delete pannachu** | #11/#12/#13 page aana pinnadi, and Flow 9 ellaam drawer — so consumer illa. Screen-ku munnadi build panna component vachirukkuradhu Day 2-la remove panna adhē thappu. |
| **#14 type** *(2026-09-10)* | Drawer | **PAGE** | Dinesh-oda call, mela irukkura adhē vidhi #14-kum. §14-oda muzhu vaadham `SCREEN #14`-la. ⚠️ Idhanaala **`Drawer.jsx`-ku consumer illaama poidichu** — **2026-09-11-la delete pannaachu**, `Modal.jsx`-a delete panna adhē kaaranam. Vaadham `Dialog.jsx`-oda thalைppu comment-la irukku: vēlai-ya vachukkura sheet ellaame page aagiduchu, so Reports/Setup **page-la aarambikkanum**; nejamaave *short* aana oru vēlai kedaicha git history-la irundhu thirumba edukkalaam. |
| **Native `<select>`** | Vachirundhom | **Custom `Select`** | Dinesh-oda call. Native select-a design panna mudiyaadhu (OS thaan varaiyudhu), and adhu **filled/empty distinction**-um, **option-ku rendaavadhu line**-um carry panna mudiyaadhu — "RN — 5 semesters", "Semester 4 — where this cohort is now". Antha hint thaan thappaana semester-la student-a serkkaama thadukkudhu. |
| **Form input states** | Ottha look | **Empty ≠ Filled** | Dinesh-oda call. Empty = sunken (slate-25 + soft hairline), filled = raised (white + **strong** hairline + medium weight). Ottha form-a paakkumbodhu **enna migudhi** nu label padikkaama theriyanum. Colour mattum illa — border-um maarudhu, so greyscale-lum theriyum. |
| **UI-la client question number** | `Awaiting client confirmation · Q13`, `Q14–Q16` | **Neekkiyaachu** | Dinesh-oda call, and correct: namma question log oru **project artefact**. Client "Q13" nu padichaa adhu error code pola theriyum. Tracking `docs/04-client-questions`-la; UI **state**-a mattum sollum. |
| **`Create` / `Add` button** | Solid azure 44px | **Light azure 36px + `+` icon** | Dinesh-oda call. List screen-la **list thaan** kanamaa irukkanum — filled 44px button pathu-row table-a mingi vittadhu. Create **aarambikkudhu**, mudikkala. Button-ku moonu variant aachu: `primary` (form submit) · `action` (solid 36, Advance/Graduate) · `create` (light 36). |
| **Table pattern (D4)** | `table-fixed` 6 equal columns | **Content-driven + `overflow-x`** | Identity ippo **naalu pakuthi** (D3), so adhu thaan mikka wide column. Aaru column-a samamaa pirichaa, `Exceptions` (oru digit) kum identity-kum onnē idam — adhu ulta. Day 5-oda 1024 wrap item-um idhula **pattern-aa** solve aachu. |
| **Breadcrumbs** | Illa | **`Breadcrumbs` component** | #11/#12/#13 page aana pinnadi moonu level deep — `All cohorts › 0527 RN › Advance`. #10 sondha "All cohorts" back link-a vachirukku, and adhu correct: rendu-level trail-la rendaavadhu item nee irukkura page-e, adhu back link + punctuation mattum. |

### Build panra podhu kandupidicha DATA defect — ellaam fix aachu

| Enna | Enga | Fix |
|---|---|---|
| Dashboard `"3 graduate in December"` | #7 stat, aana `Graduate` milestone **rendu** mattum | → `2` |
| Moonu cohort-oda **semester number** code-oda match aagala | `0527-rn` sem 3-la irundhu Spring 2027-la graduate aaga **mudiyaadhu** | sem 3→4, 1→2, 1→2 + milestone. Ippo **aaru cohort-um** fully cohere: intake term · length · semester · milestone · code |
| **Mobility length** | RN-oda 5 semester Mobility cohort-ku apply aachu, so `0525 RN Mobility` code `1225` nu vandhadhu | `semestersFor(programme, track)` — Mobility **3** (Q12 route A) |
| `0527-tr` breakdown-la **phantom `withdrew`** | Roster-la Priya `optedtemp`. And **exit oru active exception illa** | `{incomplete:1, nursing:1}`. Rule: breakdown = **active** exceptions mattum |
| Graduated cohort-ku `COHORT_DETAIL` entry illa | #9-la click pannaa **"not found"** | Naalu entry-um serthaachu |
| `1227-rn` roster-la **4 student rendu thadava** | 42 student, name pool 36 | Pool 60-aa |
| Dashboard census total `172` | Per-cohort census sum **175** | → `175` |
| **Needs Attention-la naalu row thappu** | Roster-la illaadha per (`Jordan Kessler`), thappaana state (`Marcus Teague` Incomplete-aa kaamichadhu, aana avar withdrew), thappaana count | Ellaam roster-oda reconcile aachu — §12.5 |

---

## 0. Mudhalla theriyanumnu oru vishayam

Cohorts **CRUD section illa.**

Idhu oru **lifecycle console**. Indha module-oda value pathula moonu **verb**-la
irukku — **Advance**, **Graduate**, **Add-as-reinstated** — list page-la illa.

| | |
|---|---|
| Oru cohort-a **create** panradhu | programme-ku **2–3 times a year** |
| Oru cohort-a **advance** panradhu | **ovvoru term-um** — cohort-oda life-la **2–4 times** |
| Oru cohort-a **graduate** panradhu | **oru thadava** — and antha oru thadava-la ACEN-ku vendiya data capture aaganum, illaati **epavum illa** |

So design effort-a ippadi thaan pirikkanum: **#12 Advance-ku romba nēram,
#9 List-ku kammi.** Ulta panna, namma azhaga oru table design panni, product-oda
main velai-ya kammi-yaa kaamikkirupom.

---

## 1. Yen indha module irukku

### 1.1 Mukkiya kaaranam — worksheet rename ritual

Client-oda ippo-oda habit, avanga sondha workbook-la irundhu:

> **Ovvoru term-um worksheet-oda peru-a maathuraanga.** `1226 Sem 3` → `1226 Sem 4`

Antha oru pazhakkam thaan indha module cure panra noy. Sheet-a rename pannaa,
cohort-oda **programme-la irukkura position**, andha **container-oda peru-la**
store aagudhu. Adhanaala:

| Enna nadakkudhu | Vilaivu |
|---|---|
| Munnadi term-oda state **overwrite** aagudhu | Archive illa — **azhinjudhu** |
| Pazhaya sheet-la irukkura student row-kum, pudhu sheet-la irukkura row-kum **link illa** | 🔥 **Idhu thaan history lose aagura exact mechanism** |
| *"1226 ippo endha semester-la?"* | Tab label-a padichaa mattum thaan badhil |

> ### 🎯 Cohorts module = position-a **NAME**-la irundhu **DATA**-va maathuradhu.
>
> `current_semester` oru record-oda **field** aagum. Appo "advance" panradhu oru
> **transition** — adhu history-a **append** pannum, rename pola **azhikkaadhu**.

Idhu Tracker-oda understanding doc-la ezhuthi irukkura vishayathoda neradiyaa
serudhu:

> *A tab called "Semester 1 - RN" is not "students in semester 1". It is **the RN
> cohort that is currently sitting in semester 1**.*

Cohort thaan nirandharam. Semester adhu **ippo irukkura idam** — sondha
identity illa.

### 1.2 Regulatory denominator inga thaan irukku

**Census-date headcount** cohort record mela freeze aagudhu (#11).

```
ACEN completion rate  =  original cohort-la irundhu graduate aanavanga
                         ─────────────────────────────────────────────
                              CENSUS-DATE original intake headcount
```

Cohort record illaati → defensible denominator illa → report oru **abhiprayam**,
evidence illa.

### 1.3 Tracker-oda scope selector

#8 **oru cohort-a mattum** kaamikkum. Cohorts and Tracker — **onnē
vishayathoda rendu view**: summary and grid. So Cohorts sidebar-la Tracker-ku
keezhē irukkuradhu correct.

### 1.4 Client-oda mental model idhē

Avanga workbook **muzhukka cohort-a vachu** organise aagi irukku — oru cohort-ku
oru worksheet. Avanga **cohort-first**-a ninaikkuraanga. Adhanaala Cohorts,
Students-ku munnadi.

---

## 2. Cohort Lifecycle — muzhu flow

```
   #11 CREATE COHORT
   programme · track · site · sitting · intake term · expected grad term
            │
            ▼
   #14 ADD STUDENTS  ──  ORIGINAL INTAKE-aa
            │
            ▼
   ⏸  CENSUS DATE  ──▶  headcount FREEZE  (#11 field)
                        idhu thaan denominator — epavum maaraadhu
            │
            ▼
   ┌────────────── ACTIVE / IN FLIGHT ──────────────────────┐
   │                                                        │
   │   #8  Tracker      → term muzhukka grades              │
   │   #9/#10           → paathukondu irukkuradhu           │
   │   Flow 9 drawers   → exceptions (30–50% rows!)         │
   │                                                        │
   │   term end-la ──▶ #12 ADVANCE TO NEXT SEMESTER         │
   │       yaaru advance · repeat · exited · JOINS          │◀── #14 REINSTATED
   │       └────────── (N−1) thadava loop aagum ────────────┘    JOINER-aa
   │                                                        │    (mid-programme)
   └───────────────────────┬────────────────────────────────┘
                           ▼  kadaisi semester mudiyudhu
                  #13 GRADUATE COHORT
                  completions · actual dates · 🔴 ON-TIME vs LATE
                           │
                           ▼
                  HISTORICAL — read-only
                  aana idhukku appuram varura ELLA ACEN/ABN
                  report-kum idhu thaan denominator
```

### Indha flow-la irukkura naalu property — design-a idhu thaan decide pannudhu

**1. Loop thaan product.**
#12 oru cohort-oda life-la **2–4 thadava** odum (RN 5 sem · PN 3 · Transition
2–3). Matha ellaam **oru thadava**. So #12-ku thaan **adhika design nēram**.

**2. Membership fixed set illa.**
Students **mid-programme-la** reinstated joiner-aa varuvaanga. Cohort-oda roster
**census-ku appuramum valarum**. Adhanaala original-vs-reinstated **ella
edathulum** theriyanum — vera oru filter-aa mattum illa.

**3. Transitions client-oda ulagathula irreversible.**
#12 and #13 **cohort-oda ella student-kum onnaa** write pannum. So rendukkum
**commit-ku munnadi impact preview** venum — Flow 9-oda drawer-la irukkura
adhē skeleton.

**4. Graduation oru one-shot data capture.**
On-time vs late **#13-la illaati epavume illa** — #19–24 defer aachu, and
programme-oda *appo irundha* advertised length theriyaama, apparam idha
**derive panna mudiyaadhu.**

---

## 3. Enna page-ellaam irukku

| # | Screen | Type | Oru vaarthai-la adhoda velai |
|---|---|---|---|
| **9** | Cohorts List | Page | *"Ella group-um ippo enga irukku?"* + ellaathukkum ulle povura vazhi |
| **10** | Cohort Detail | Page + tabs | Oru cohort-oda muzhu padam; ella verb-um inga irundhu launch aagum |
| **11** | Create / Edit Cohort | **Page** ⚠️ | Identity define + **denominator freeze** |
| **12** | Advance to Next Semester | **Page** ⚠️ | 🔥 Rename ritual-a replace panradhu |
| **13** | Graduate Cohort | **Page** ⚠️ | 🔴 Cohort-a close + ACEN-ku vendiyadha capture |
| **14** | Add Students to Cohort | **Page** ⚠️ | Manushanga ulle — **rendu vaasal-la** edhaavadhu onnu *(drawer-aa irundhadhu, 2026-09-10-la page aachu)* |

**Aaru screen. Adhula moonu (#12/#13/#14) bulk-write.**

---

# 📄 SCREEN #9 — Cohorts List ✅ Designed

### Enna irukku

- **Filters:** programme · track · site · sitting · status
- **Table:** identity · programme · site · current semester · headcount · progression %
- **Create cohort** button

### Yen indha screen

Ellaa group-um oru glance-la. Dashboard-oda `CohortsInFlight` **literally indha
page-oda index version** — aana Dashboard *in-flight* mattum kaamikkum, **idhu
graduated-um kaamikkum** (status filter irukkuradhukku kaaranam adhu).

### Data

⚠️ `src/screens/dashboard/demoData.js`-la irukkura `COHORTS_IN_FLIGHT`-a
**reuse pannanum** — pudhusaa oru set **create panna koodaadhu**, illaati
Dashboard-oda numbers-oda mismatch aagum.

Aana antha array-la **ippo illaadha field** irukku — extend pannanum:

| Field | `COHORTS_IN_FLIGHT`-la irukkaa? | #9-ku yen venum |
|---|---|---|
| `code`, `program`, `site`, `semester`, `of`, `students`, `exceptions` | ✅ irukku | — |
| **`track`** | ❌ **ILLA** | Filter-la kekkudhu (Traditional/Mobility · Embedded/Stand-Alone) |
| **`sitting`** | ❌ **ILLA** | Filter-la kekkudhu (a.m./p.m.) — **and identity-ku thevaipadalaam** (§6 paakka) |
| **`status`** | ❌ **ILLA** | Filter-la kekkudhu. ⛔ **Enum values theriyaadhu** — PM dependency |
| **`censusHeadcount`** | ❌ **ILLA** | #10 Overview-oda *"now vs at census"* |

> ⚠️ Extend panra podhu **`students` sum = 160-aa** irukkanum (31+18+36+11+22+42),
> illaati Dashboard-oda `Active students` stat poi solla aarambichidum.

### Admin enna panna mudiyum

Filter · sort · oru row-a click panni #10-ku poradhu · **Create cohort** (#11)

### Design decisions

- **Identity chip mudhalla design pannanum** — ithu **aaru edathula** thirumba varum (§7 🅐). Inga thaan adhu pirakkudhu.
- **Table pattern-um inga thaan set aagudhu** — #15 Students and adhukku appuram varura ella list-um idha follow pannum. So **1024 wrap decision (D4)** indha screen-oda decision.
- **Progression % — endha rate?** ⚠️ Rendu vera rate irukku, rendukkum onnē peru. §5 paakka. In-flight cohort-ku completion % **compute panna mudiyaadhu** (yaarum graduate aagala), so **#9-la varuradhu semester progression %** — and label adha **theliva** solla vēndum.

---

# 📄 SCREEN #10 — Cohort Detail ✅ Designed *(MOONU TAB-UM MUDINJUDUCHU)*

### Enna irukku

| Tab | Enna |
|---|---|
| **Overview** | headcount **now vs at census** · progression rate · exception counts |
| **Roster** | students — **original members vs reinstated joiners theliva mark** |
| **Progress by semester** ✅ | **Build aachu 2026-09-08.** Ovvoru **mudinja** term-ku oru row · exit reason **row-la** · chain **thevaippatta idathula mattum** · running term-ku **projection** |
| *(4th tab? **Planned reinstatements**)* | ⚠️ **D1 — decide pending.** §11 paakka. |

Header: cohort identity · current semester · key stats
Actions: **Advance** (#12) · **Graduate** (#13) · **Add students** (#14) · **Edit** (#11)

### Yen indha screen

Oru cohort-a pathi ketkura ella kelvi-kkum badhil, and **ella verb-oda launchpad**.

**Progress-by-semester tab pathi specific-a:** idhu client-oda **Program Data
workbook-oda per-cohort version**. Idhu oru "nice-to-have tab" illa — **avanga
ippo kaiyaala maintain panra artefact**, adha naama ulle edukkurom. Andha
workbook-oda understanding doc explicit-a solludhu:

> *Per cohort, per term: Started / Ended / Progression % — this is the core
> report table. **Build it exactly in this shape; it's what they already read.***

### Data — chaining rule

Progress-by-semester tab-la irukkura arithmetic **thappaama** irukkanum:

```
Adutha term-oda Started  =  Indha term-oda Ended  +  Reinstated-aa joins panravanga
```

Client-oda workbook-la idhu **verify aagi irukku** — `50 ended + 10 reinstated = 60 started` ✅

### Admin enna panna mudiyum

Tab maathuradhu · Advance · Graduate · Add students · Edit · roster-la oru
student-a click panni #16-ku poradhu

### Design decisions

- **Overview-la RENDU rate-um thani-thaniyaa kaamikkanum**, label thelivaa — §5.
- **Q13 NCLEX** capture aagura idam **idhu** (cohort graduate aana pinnadi). ✅ **Build aachu 2026-09-09** — `licensure.js`, and gate **poidichu**. Moonu figure: `sat` · `confirmed` · `passedFirst`. Rate = `passedFirst / confirmed`. §10.6 paakka.
- Roster-la **membership marker** pirakkudhu (§7 🅑) — colour mattum podhaadhu, **label-um** venum (indha sheets print + email aagum).

---

# 📄 SCREEN #11 — Create / Edit Cohort *(PAGE)* ✅ Designed

### Enna irukku

programme · track · site · **sitting (a.m./p.m.)** · intake term · expected
graduation term · **census date + census headcount**

### Yen indha screen

Identity define panradhu — **and denominator-a freeze panradhu.** Rendaavadhu
thaan mukkiyam. Census headcount **oru thadava** set aagi, apparam **epavume
maaraadhu** — adhu thaan ACEN completion rate-oda keezhē irukkura number.

### Design decisions

- **Census headcount-a edit panra idathula, adhu "freeze" aagura vishayam UI-la theriyanum.** Vera field pola idha treat panna, yaaraavadhu adha "correct" pannuvaanga, and rendu varusham kazhichu oru regulatory number thappaa irukkum. Idhukku **oru warning / confirm** venum.
- Expected graduation term → **cohort code** (MMYY) generate aagum. Adhu **derive aagudhaa illa type panraangalaa**? — design-la decide pannanum.

### 🔴 Schema gap

**`census_date` schema-la ILLA.** `COHORT_SEMESTERS`-la `start_date` /
`end_date` mattum. Idhu **indha screen-oda mukkiya field** — §10.1-la full details.

---

# 📄 SCREEN #12 — Advance Cohort to Next Semester *(PAGE)* 🔥 ✅ Designed

### Enna irukku

- Per-student disposition: **advances / repeats / has exited / joins as reinstatement**
- Effective term
- **Impact preview** — commit-ku munnadi
- Confirm

### Yen indha screen

> **Indha oru button thaan manual worksheet-renaming ritual-a replace pannudhu.**

Indha module-la **mikka mukkiyamaana screen idhu.** Cohort-oda life-la 2–4
thadava odum, and odum ovvoru thadavaiyum **ella student-oda record-um** maarum.

### Design decisions

- **Bulk-write-ku impact preview kattaayam.** Flow 9-oda drawer skeleton (yaaru · enna · effective date · reason · impact preview) idhukkum poruththum.
- Default disposition **"advances"**-aa irukkanum, exceptions-a mattum thodanum — client-oda instinct-um adhē (*only exceptions get colour*).
- **Reinstated joiners inga thaan cohort-ku ulle varaanga** — so #14-oda "reinstated joiner" pattern idhukku ulle irukkanum, illa idhu #14-a open pannanum. Design-la decide.

---

# 📄 SCREEN #13 — Graduate Cohort *(PAGE)* 🔴 ✅ Designed

### Enna irukku

- Completing students list
- **Actual completion dates**
- 🔴 **On-time vs late — per student**
- Confirm

### Yen indha screen

Cohort-a close panradhu. Aana **mukkiyam idhu:**

> 🔴 **On-time vs late #13-la capture aagala-naa, adhu epavume capture aagaadhu.**
>
> #19–24 (Graduates & Outcomes) Phase 2-ku defer aachu — so **idhu thaan ottha
> idam.** And apparam derive panna mudiyaadhu, yenna programme-oda **appo
> irundha** advertised length theriyanum.

ACEN indha distinction-a **kekkudhu**. Design-la idha optional-aa vekka koodaadhu.

### Design decisions

- **#12-oda per-student-decision shape-a reuse pannanum** — user rendu vera pattern kaththukka vēndaadhu.
- On-time/late **default** enna? Expected graduation term-a vachu **auto-compute** panni, override allow panradhu correct-aa irukkum — aana adhu programme length-a depend pannudhu (§10.7).

---

# 📄 SCREEN #14 — Add Students to Cohort *(**PAGE** ⚠️)* ✅ Designed

> ⚠️ **Drawer-aa irundhadhu. 2026-09-10-la PAGE aachu** — Dinesh-oda call.
> `#/cohorts/:id/add-students` · `AddStudentsPage.jsx`

### Enna irukku

- Students search / select *(table, select-all-oda)*
- **Original intake-aa illa reinstated joiner-aa** mark panradhu
- Entry semester — **ovvoru student-kum thaniyaa** *(2026-09-10)*

### Yen indha screen

Cohort-ku ulle varura **rendu vaasal**, and antha rendum **rendu vera vishayam**:

| Vaasal | Eppo | Vilaivu |
|---|---|---|
| **Original intake** | Census-ku munnadi | Completion rate-oda **denominator-la serum** |
| **Reinstated joiner** | Mid-programme, epavum | 🔥 Denominator-la **seraadhu** — §5 paakka |

Antha rendaavadhu vari thaan **indha screen-oda muzhu kaaranam.** Idhu oru
"add student" form illa — **rendu vera regulatory meaning** oru screen-la.

### 🔴 Yen drawer-la irundhu page-ku maathinom (2026-09-10)

#11 · #12 · #13 ellaam **idhē vazhiyaa** poidichu. Vidhi ondrudhaan:

> **Drawer-oda interruption-ku vilai irukku. Decision SHORT-aa irundhaa mattum
> adhu worth.**

#14 short illa: **permanent membership choice** + pool search + multi-select +
per-student entry semester + **regulatory denominator-a nagarthura impact
preview**. Half-width sheet-la ellaame oru box-ukkulla scroll aagum — and
adhoda **rendu headcount-um** kooda scroll aagi poidum. Adhaavadhu, **thera
vendiya edam-um, vilaivu paakka vendiya edam-um rendu vera scroll position.**
Antha thappu thaan indha screen thaduka vandhadhu.

Page aana pinnadi #12/#13 madhiri **sticky aside** kedaikkudhu — count ·
arithmetic · commit, moonum **epavum** thiraiyila. Census figure ippo adha
nagarthura selection-oda **pakkathulaye** irukku.

**Innum moonu laabam:**

| Enna | Yen mukkiyam |
|---|---|
| **URL** | `#/cohorts/0825-pn-am/add-students` — link anuppalaam, refresh thaangum, Back velila kondu varum. Drawer-oda open-state #10-la `useState`-aa irundhadhu — moonum illa |
| **Table-ku edam** | Pool ippo **column**. "From 0526 RN · left Sem 2 · tested through 2" — 520px-la moonu wrap aana line, inga moonu column |
| **Step 3** | Drawer-ku edame illa. Keezhe paakka |

### 🔥 Step 3 — per-student entry semester *(Q7)*

Drawer-la **motha selection-ukkum oru** entry-semester control. Adhu **width
kaaranamaa vandha compromise**, and adhu **thappu**: entry semester-nnu
solradhu oru **manushan** pathina fact, oru batch pathinadhu illa.

Q7 idha settle pannudhu — **reinstatement exam pass pannaa antha semester
COMPLETE aagiduchu**. So `testedThrough = 2` nu irundhaa Sem 3-la nuzhaivaar;
test panname illaadhavar cohort ippo enga irukkaano anga nuzhaivaar. **Oru
naal-la reinstate aagura rendu per-um sagajamaa vera vera.**

```
default entry  =  testedThrough == null
                    ? cohort.semester
                    : min(testedThrough + 1, cohort.semester)
```

Testing reach-a thaandi select pannalaam — **Director-oda mudivu adhu** — aana
antha row-la **sollidum**, amaidhiyaa vittudaadhu.

Original intake-ku indha step illa: **semester 1-nnu irukkuradhu thaan
"original intake"-oda artham**. Anga step 3 oru **review list** — commit-ku
munnadi kadaisi paarvai.

### Design decisions

- **Moonu numbered step**, wizard illa — ella step-um **thurandhe** irukkum. Student select panna pinnadi door maathuradhu oru **sagaja correction**; adha "back" button-ku pinnadi maraikkuradhu adha **velai-yaa** aakkidum
- Door **rendu panel, pakkam pakkam** — oru comparison-a mela-keezha vachaa adhu **rendu thani statement** aayidum. Ovvoru panel-um adhoda **pool size**-um **census-ku enna aagum**-num sollum
- **Select all** — Q8. Client-ku history onnum illa, so go-live-nnaa **vaaram kanakkula** students-a cohort-la ஏற்றுradhu. Panniru box-a kaiyaala tick panradhu screen ottikkanum
- **Confirm dialog illa.** Impact preview button-oda **pakkathulaye** irukku. Preview-ku appuram innoru "sure-aa?" nu kekkuradhu **double confirm** — adhu manushana rendaiyum thallividura pazhakkathukku kondu poidum

### 🔴 Oru defect — build panra podhu kandupidichadhu

**`<StrictMode>` state initializer-a RENDU THADAVA kootudhu.** #12/#13-oda
confirmation message `useState(() => { read; remove; })` madhiri irundhadhu —
mudhal call message-a eduthu **delete** pannum, rendaavadhu `null` thirupppum,
React **rendaavadhadha** vachukkum.

> Adhaavadhu Advance/Graduate confirmation **production build-la varum**,
> **`npm run dev`-la varaadhu** — and namma review panradhe dev-la thaan.

Ippo **read pure**, **clear oru effect**. `cohortAdds.js`-la muzhu note.

---

# 🔢 SECTION 5 — RENDU RATE. Idha kalakka koodaadhu. 🔥

> **Idhu indha module-la kandupidicha mikka mukkiyamaana vishayam.**
> Client-oda workbook **rendu vera percentage** compute pannudhu, and **rendukkum
> loose-aa onnē peru** kudukkuraanga. Kalanthaa, **regulatory numbers thappaa
> poidum.**

### 5.1 Semester progression rate — per cohort, per term

```
Progression %  =  Ended ÷ Started        (oru term-oda ULLE)
```

### 5.2 Program completion rate — ORIGINAL intake-a vachu

```
Completion %  =  Original cohort-la irundhu graduate aanavanga
                 ──────────────────────────────────────────────
                      Original intake headcount (census)
```

### 5.3 🔥 Critical detail — client-oda sondha data-la irundhu

`Semester 3 - PN A p.m. (0824) GRADS` block-a paarunga:

| Enna irukku | Value |
|---|---|
| Started | **14** |
| Ended | **14** |
| Aana stated completion rate | **11/12 = 91.6%** |

**Yen?** Rendu student **reinstatement-la join pannaanga.** Avangalum graduate
aanaanga — aana **indha cohort-oda completion rate-la illa**, yenna completion
antha cohort-oda **original** intake-a vachu mattum measure aagudhu. (Avanga
avanga **sondha original cohort-oda** rate-la serubaanga.)

> 🟡 **Indha oru fact thaan namma data model-oda oru periya pakuthiyai justify
> pannudhu.** Namakku, **epavum**, ovvoru student-kum venum:
> *neenga **originally** endha cohort-la start pannunga, and endha cohort-oda
> **graduate** aanunga?* Rendum illaati, regulatory completion rate compute
> panna **mudiyaadhu**.
>
> **Idhu thaan "never lose history" requirement — arithmetic-aa solli irukku.**

### 5.4 Design-la enna aagudhu

| Screen | Endha rate | Yen |
|---|---|---|
| **#9** table column | **Semester progression %** | In-flight cohort-ku completion % compute panna mudiyaadhu — yaarum graduate aagala |
| **#10** Overview | **Rendum** — thelivaa label panni | Oru cohort-oda muzhu padam idhu |
| **#10** Progress-by-semester | **Semester progression %**, per term | Client-oda workbook shape idhē |
| **#13** Graduate | **Completion %** inga thaan final aagudhu | Original-vs-reinstated split inga apply aagum |

⚠️ **Client-oda label-a reuse panna koodaadhu.** Avanga *"Completion Rate for SP
2024: 274/239 = 87.2%"* nu ezhudhi irukkaanga — adhu **completion rate illa**,
adhu **ella cohort-um serndha aggregate term progression rate**. (And fraction
**thalai keezhaa** ezhudhi irukku — compute `ended ÷ started`.) Namma product-la
antha naming error-a **build panna koodaadhu**. Client-kitta **methuvaa** idha
solla vēndum.

---

# 🆔 SECTION 6 — Identity problem (ninaicha-ala periyadhu)

`status.md` solludhu: *"code alone is not an identifier — oru RN-um oru PN-um
rendum `1226`-aa irukkalaam."* Adhu **sari, aana podhaadhu.**

Client-oda sondha workbook tab names:

| Avanga tab peru | Adhoda artham |
|---|---|
| `Semester 1- PN -A p.m. (graduates 0824)` | PN, **section A**, **p.m. sitting**, graduates Aug 2024 |
| `Semester 3- ADN p.m. (graduates 1224)` | ADN, **p.m. sitting**, graduates Dec 2024 |
| `PN a` · `PN b` · `RN pm` | section / sitting identifiers |

So identity-la **anju** pakuthi irukkalaam:

```
code (MMYY)  ·  programme  ·  track  ·  site  ·  sitting
   1226          ADN/PN      Trad/Mob   Martin   a.m./p.m.
```

**Track taxonomy** (client-oda model-la irundhu):

| Programme | Tracks |
|---|---|
| **ADN** (1plus1) | Traditional · Mobility |
| **PN** | Embedded · Stand-Alone |
| Transition | *(theriyala)* |

### ✅ RESOLVED — Client Q5 (2026-09-07)

> **Client-oda badhil:** *"Do 'PN A' and 'PN B' refer to the Martin and Bibb
> sites? — **Yes, they stand for the Martin campus and the Bibb campus.**"*

So `PN a` / `PN b` = **SITES**, sections illa. Naan bayanthu irundha
**5-aavadhu pakuthi (section) illave illa.** 👍

**Aana `sitting` innum irukku, thaniyaa.** Avanga sondha tab peru
`Semester 1- PN -A p.m.` — inga `A` = site (Martin), `p.m.` = sitting. Rendum
**vēra vēra token**. `Semester 3- ADN p.m.`-um adhē.

> ### 🆔 FINAL identity = **NAALU pakuthi**
>
> ```
> code (MMYY) · programme · site · sitting
>    1226         RN        Martin   p.m.
> ```
>
> **D3 decide aachu** (§11). Oru programme + site-ku **oru sitting mattum**
> irundhaa, chip-la sitting **kaamikka vēndaam** — aana layout adhukku
> **idam vittu** design pannanum.

---

# 🗂️ SECTION 7 — Design panra order

Straight 9→14 **illa**. Moonu vishayam **mudhal screen-ku munnadi** settle
aaganum, yenna ovvondrum **anju-aaru edathula** reuse aagum:

### 🅐 Cohort identity chip
`1226 · RN · Martin` eppadi render aagudhu. Idhu varura idangal: **#9 rows ·
#10 header · #12 page header · #13 page header · #14 page header · #8 Tracker
selector · #7 Dashboard · #16 Student profile.**
**Oru thadava correct-aa design panni, apparam reuse.**

### 🅑 Membership marker
**Original intake vs reinstated joiner.** Varura idangal: **#10 Roster · #12 ·
#14 · #16.** Oru visual pattern, oru thadava decide. **Colour mattum podhaadhu** —
indha sheets print + email aagum.

### 🅒 Table pattern
Adhu thaan **D4** (1024 wrap). #9-oda table **#15 Students** and adhukku appuram
varura **ella list-ukkum** pattern set pannum.

### Apparam:

| Order | Screen | Yen inga |
|---|---|---|
| 1 | **#9 List** | Chip + table pattern inga pirakkudhu |
| 2 | **#10 Overview + Roster** | Roster-la membership marker pirakkudhu |
| 3 | **#14 Add Students** | Edhu ezhudhudho antha roster-oda udanē design pannunga |
| 4 | **#11 Create / Edit** | #10-oda Overview kaamikkura census figure-a idhu create pannudhu |
| 5 | **#12 Advance** 🔥 | Roster + dispositions settle aagi irukkanum. **Idhukku adhika nēram** |
| 6 | **#13 Graduate** | #12-oda per-student-decision shape-a reuse, + on-time flag |
| 7 | **#10 Progress-by-semester** | **Kadaisi** — idhu #12/#13 produce panra transitions-a *report* pannudhu, so adhoda shape idhukku munnadi theriyanum |

⚠️ **#10 rendaa pirikkapadudhu** — loop-a summarise panra tab, **loop design
aana pinnadi**.

---

# 🚫 SECTION 8 — Naama DELIBERATE-a serkkaadhadhu

| Enna | Yen illa |
|---|---|
| **Cohort delete** | Oru cohort-la regulatory history irukku. Delete panradhu = evidence azhikkuradhu. Edit + status (archived) podhum. |
| **Advance-a undo panradhu** | Client-oda ulagathula transition irreversible. Undo button oru poi. Thappaa pona, correction oru **pudhu event**-aa varanum (Flow 9 pattern). |
| **Cohort merge** | Evidence illa avanga idha panraanga nu. **SC11 Transfer Cohort** per-student-aa idha handle pannudhu. |
| **Saved views / named filters** | #8-la ithē reason-ku defer aachu — 4 users, and filter state selector-la irukku. |
| **Cohort-level notes free-text** | Client Program Data-la free-text notes vekkuraanga (*"4 will join as reinstaters"*) — aana adhu **structured data-va** aaganum (planned reinstatements), free-text-aa illa. Free-text field podradhu antha problem-a thirumba create pannum. |

---

# 🔴 SECTION 10 — Open Questions / PM & Schema Dependencies

> Ellame **backend/schema gap**. Namma design panra flow-o UI-o thappu illa.
> Ovvondrum: **enna missing · yen venum · edhu affect aagudhu · yaarukitta**

### 🔴 10.1 `census_date` — schema-la ILLA ⚠️ *already flagged, reply illa*

| | |
|---|---|
| **Enna missing** | `COHORT_SEMESTERS`-la `start_date`/`end_date` mattum. **`census_date` field-e illa.** First day of classes-um illa. |
| **Cohorts-ku yen venum** | **#11-oda mukkiya field.** Census headcount = ACEN completion rate-oda **denominator**. #10 Overview-oda *"now vs at census"*. |
| **Edhu affect aagudhu** | **#11** (capture) · **#10** Overview · **#13** completion % · **#9** censusHeadcount column · #28, #29, #32, #46 · ACEN + ABN reports |
| **Yaar** | **PM** |

### 🔴 10.2 `cohort_status` enum values — theriyaadhu ⚠️ *already flagged, reply illa*

| | |
|---|---|
| **Enna missing** | ER diagram-la enum-oda **values kaamikkala**. |
| **Cohorts-ku yen venum** | **#9-oda status filter** — filter build panna values venum. And "graduated" nu oru state irukkaa nu theriyanum, illaati #13 eppadi close pannum? |
| **Edhu affect aagudhu** | **#9** filter · **#13** final state · #10 exception counts · #8 · #18 · #60 |
| **Yaar** | **PM** |

### 🔴 10.3 `SITES` table — table-e ILLA 🆕 *innum flag pannala*

| | |
|---|---|
| **Enna missing** | Schema-la 10 table irukku — **`SITES` table illave illa**. `COHORTS.site_id` FK-um illa. |
| **Cohorts-ku yen venum** | **#9-oda site filter and site column**, **#11-oda site field**. Martin / Bibb **real** data. |
| **Edhu affect aagudhu** | **#9** · **#11** · #49, #50 (rendum Phase 1) · ABN report |
| **Yaar** | **PM** + **Client Q5** |

### 🔴 10.4 `track` / `sitting` — schema-la irukkaa? 🆕 *puthusu — Cohorts-la kandupidichadhu*

| | |
|---|---|
| **Enna missing** | #9-oda filters and #11-oda fields **track** and **sitting** rendaiyum kekkudhu. `COHORTS`-la indha rendu field irukkaa nu **namakku theriyala**. |
| **Yen venum** | Client-oda **sondha taxonomy** — ADN(Traditional/Mobility), PN(Embedded/Stand-Alone), a.m./p.m. sittings. ACEN **per-track disaggregated** report kekkudhu. |
| **Edhu affect aagudhu** | **#9** filters · **#11** fields · **§6 identity chip** (chip-la ethana pakuthi) · #28/#29 disaggregated reports |
| **Yaar** | **PM** |

### 🔴 10.5 Planned reinstatement — data home ILLA 🆕 *innum flag pannala*

| | |
|---|---|
| **Enna missing** | Schema-la **future intent** store panra concept illa. "planned" nu oru state illa. |
| **Cohorts-ku yen venum** | 👉 **Idhu thaan D1-oda kaaranam.** `QUICK-SCREEN-LIST` #10-ku **naalaavadhu tab** *Planned reinstatements* nu kekkudhu — aana adhukku **data home illa**. |
| **Edhu affect aagudhu** | **D1** (#10-oda 4th tab) · Dashboard Needs Attention row 3 · #18 Reinstate (SC10) |
| **Yaar** | **PM** + **Client Q7** |

### ✅ 10.6 NCLEX Licensure — **RESOLVED, Client Q13 = A (2026-09-09)**

Capture aagura idam **#11 Cohort Overview** (graduate aana pinnadi).
`PENDING_Q13_LICENSURE` flag **neekkiyaachu** — badhil vandha pinnadi oru gate
vechirundhaa, adhu adutha reader-oda neram-a mattum thaan vinaadikkum.

⚠️ **Aana badhil shape-a maathiduchu.** Kelvi rendu figure ketchu; avanga moonu
sonnaanga, and **rendu vera clock**-la:

| | |
|---|---|
| `sat` | Yaar exam eluthinaanga — **monthly** ABN report |
| `confirmed` | Adhula, **annual (January)** report cover panna-vanga |
| `passedFirst` | Adhula, **mudhal attempt-la** pass aanavanga — ACEN-ku pogura number |

**Rate = `passedFirst / confirmed`** — `sat` illa. March-la exam eluthinavar
adutha January varaikkum endha annual report-lum varamaattaar, so avara
denominator-la potta rate ovvoru January-um student-ku sambandham illaadha
kaaranathukku thaavum. Muzhu derivation `src/screens/cohorts/licensure.js`-la.

🟠 **Oru pudhu kelvi** — *"expected level of achievement"* nu sonnaanga, aana
antha **number enna-nu sollala**. So rate **colour illama** print aagudhu
(#10-oda progression-ku irukkura adhே rule). Q22, block pannaadhu.

### ✅ 10.7 Programme advertised length — **RESOLVED, Client Q12 (2026-09-07)**

> **Client-oda badhil:** *"Is it always 2 or 3 semesters, or does the length
> depend on the individual student? — **The length depends on the individual
> student.**"*
>
> | Route | Yaaru | Length |
> |---|---|---|
> | **A** | Vēra health field-la irundhu varuravanga (paramedic · respiratory therapist · LPN). **NUR 209** (Fall mattum) pass panni → Spring **NUR 211** (sem 4) → Summer **NUR 221** (sem 5) | **3 semester** |
> | **B** | ACCS concept-based curriculum mudichu, **NCLEX-PN**-a apply panra 1 varushathukkulla pass pannina LPN | **2 semester** |

🔥 **Idhu oru periya structural fact:**

> **Oru cohort-oda ULLE, vēra vēra student-ku vēra vēra length irukkum.**

Adhanaala:

| Vilaivu | Enna aagudhu |
|---|---|
| **#13-oda on-time flag** | **Per-student-aa irukkanum, per-cohort illa.** Idhu ippo *confirmed requirement* — namma oohai illa. `QUICK-SCREEN-LIST` #13-la *"on-time vs late flag **per student**"* nu already sari-yaa irukku ✅ |
| **Auto-compute** | Cohort-oda expected grad term-a vachu **mattum** compute panna **mudiyaadhu**. Student-oda **route (A/B)** theriyanum. |
| **#14 entry semester** | Route A sem 4-la joins pannum (NUR 209 mudinja pinnadi), Route B-um sem 4 — aana NUR 209 **illaama**. |

⚠️ **PM-ku migudhi irukkura kelvi:** programme length **versioned**-aa store
aagudhaa? Curriculum maarinaa, **pazhaya cohort-a pazhaya length-a vachu** thaan
judge pannanum.

### ℹ️ 10.8 Client-oda sondha open questions — Program Data doc-la irundhu

Indha moonu, **avanga arithmetic-a** pathi — #10-oda Progress tab-a neradiyaa
affect pannum:

1. **"Ended" = term end headcount-aa, illa progress aanavanga count-aa?** (Unresolved Incomplete irukkuravanga "ended"-la serubaangala?)
2. **Reinstated joiners "Started"-la serubaangala?** Arithmetic *aamaam* nu solludhu. Confirm.
3. **Oru reinstated student-oda completion rate yaarukku?** — original cohort-aa illa graduate aana cohort-aa? (PN A p.m. block *original* nu solludhu.)

---

# 📌 SECTION 11 — D1–D4 ✅ DECIDE AACHU (2026-09-07)

> Dinesh: *"you can decide the correct approach based on the overall Cohorts flow
> and UX — go with whichever option is more logically correct and future-proof."*
>
> Naalu-um **client answers + product logic** vachu decide pannirukken. Ovvondrukkum
> **kaaranam** keezhē — apparam yaaraavadhu *"yen ippadi?"* nu ketta, badhil inga.

---

### ✅ D1 — #10-ku **MOONU tab**, and *Planned reinstatements* = **Roster-la oru PANEL**

**Decision:** 3 tabs — **Overview · Roster · Progress by semester**. *Planned
reinstatements* Roster tab-oda **keezhē oru panel**-aa. `QUICK-SCREEN-LIST`-la
irukkura "4th tab" **panel-aa maarudhu** — content poganum illa, **idam** mattum
maarudhu.

**Naalu kaaranam:**

1. **Planned joiners = adutha term-oda roster.** Indha term-oda roster pakkathula vekkaama, thani tab-la vachaa, user **rendu tab-a maari maari** paakkanum — aana adhu **onnē list-oda rendu kaalam**.
2. **Varusham pathula antha tab kaaliyaa irukkum.** Kaaliyaa irukkura tab **broken**-aa theriyum. Panel-aa irundhaa, "adutha term yaarum illa" nu oru vari podhum.
3. 🔴 **Adhukku schema-la data home illa** (§10.5). Full tab commit panni, apparam PM *"future-dated status allowed illa"* nu sonnaa, oru tab-a pudhungiduvom. Panel-a nagarthuradhu evlavo easy.
4. **#12 Advance-ku idhu thaan feed.** #12-la *"yaaru reinstatement-aa joins pannuraanga"* nu oru pakuthi irukku — antha same list. Roster-oda pakkathula irundhaa, #12 open panra mundhaneere user adha paathirupaanga.

> ⚠️ **Q7 idha innum mukkiyam-aakkudhu:** reinstatement testing oru **real
> process** (semester-ku oru exam · Director + Associate Dean approve · pass
> aanaa antha semesters **complete**-aa serum). So panel-la **vெறும் per illa** —
> *"testing through Sem 1–3"* / *"eligibility pending"* nu **status-um** venum.
> Aana antha **process-a nadathura form SC10 Reinstate**-la, inga illa. Inga
> **roster forecast** mattum.

---

### ✅ D2 — `COHORTS_IN_FLIGHT`-a **extend pannunga** (fork panna koodaadhu)

**Decision:** Adhē array-la **naalu field** serkkanum:

| Field | Value shape |
|---|---|
| `track` | `"Traditional"` · `"Mobility"` · `null` (PN-ku track illa) |
| `sitting` | `"a.m."` · `"p.m."` · `null` |
| `censusHeadcount` | number — #10 Overview-oda *"now vs at census"* |
| `status` | ⛔ **enum values PM-la irundhu varanum** (§10.2). Varum varaikkum `"active"` / `"graduated"` nu **namma sondha** placeholder, and oru comment-la *"PM confirm pending"* |

> ⚠️ **`students` sum = 160-aa** irukkanum (31+18+36+11+22+42), illaati Dashboard-oda
> `Active students` stat poi solla aarambikkum.

**🚫 Ippo `program`-a MAATTA KOODAADHU.** Client Q2+Q12 solludhu **Transition =
Mobility = Health Transition, moonum onnē** — and Mobility **ADN-oda oru track**,
thani programme illa. So technically `program: "Transition"` → `program: "ADN",
track: "Mobility"` nu maaranum.

**Aana ippo illa.** Kaaranam: **#7 Dashboard innum sign-off aagala.** Sign-off
kaathirukkura oru screen-oda **display label-a** maathuradhu thappana nேram.
👉 **#7 sign-off aana pinnadi** indha vocabulary reconciliation-a pannalaam —
§12.3-la note pannirukken.

---

### ✅ D3 — Identity chip = **NAALU pakuthi**

**Decision:** `code · programme · site · sitting` → `1226 · RN · Martin · p.m.`

**Client Q5 idha settle pannidhu:** `PN A`/`PN B` = **Martin/Bibb sites**. So naan
bayanthu irundha **5-aavadhu pakuthi (section) illave illa** — chip 4-la nikkudhu,
5 illa.

**Aana 3 illa, 4 — yenna `sitting` thaniyaa irukku.** Avanga tab peru
`Semester 1- PN -A p.m.` — `A` = site, `p.m.` = sitting, **rendum vēra token**.

**Render rule:** oru programme + site-ku **oru sitting mattum** irundhaa, sitting-a
**kaamikka vēndaam** (noise). Aana **layout adhukku idam vittu** design pannanum,
appo a.m./p.m. rendum vandha **edhuvum nagaraadhu**.

---

### ✅ D4 — Table pattern = **content-driven widths + `overflow-x` container**. `table-fixed` **poganum**

**Decision:** #9-oda table-la (and Dashboard-oda `CohortsInFlight` card-la):

| | |
|---|---|
| ❌ **`table-fixed` + aaru equal column** | Poganum |
| ✅ **Content-driven widths** | Identity column-ku **adhu kekkura idam**; numeric columns content-ku **suruṅgudhu** (design system-la digits **DM Mono**, so alignment kedaiyaadhu) |
| ✅ **Natural min-width-ku keezhē** | Table **adhoda sondha `overflow-x` container-la** scroll aagum — **page body epavum horizontal-aa scroll aagakoodaadhu** |

**Yen `table-fixed` ippo definitively thappu:** D3-la identity **naalu pakuthi**
aachu. So identity column thaan **mikka wide-um mikka mukkiyamaana-dhum**. Aaru
column-a **samamaa** pirikkuradhu — antha oru mukkiyamaana column-a **pisaindhu**,
`5 of 5` pola **kammi mukkiyamaana** cell-ku same idam kudukkuradhu. Adhu
backwards.

**Bonus:** idhu 1024 rail-open-la `"5 of 5"` moonu line-aa odaira problem-a
**patch panni** illa, **pattern-a sari pannі** solve pannudhu. Dashboard-oda card
idhē pattern-a edukkum.

> 📌 Idhu **#15 Students** and adhukku appuram varura **ella list-ukkum** pattern.

---

---

# 📬 SECTION 12 — CLIENT ANSWERS (2026-09-07) — enna resolve aachu

> Client **Q1–Q12** badhil anuppiyaachu. ⚠️ **Q13 (NCLEX) badhil ILLA** — antha
> block-la 12 badhil mattum irukku.
> Kீzhе irukkuradhu **Cohorts-a affect panra** vishayangal mattum.

## 12.1 Cohorts-a NERADIYAA affect panra badhil

| Q | Badhil | Cohorts-la enna aagudhu |
|---|---|---|
| **Q5** | `PN A`/`PN B` = **Martin campus / Bibb campus** | ✅ **D3 settle aachu.** Section nu oru pakuthi illa. Identity = **4 part** (`code · programme · site · sitting`) — `p.m.` innum thaniyaa irukku |
| **Q12** | Transition length **student-a depend pannudhu** — Route A = 3 sem (NUR 209 → 211 → 221), Route B = 2 sem (LPN + NCLEX-PN) | ✅ **§10.7 settle aachu.** 🔥 **Oru cohort-oda ULLE vēra vēra length.** So **#13-oda on-time flag per-student-aa irukkanum** — idhu ippo *confirmed*, oohai illa |
| **Q7** | Reinstatement testing: **semester-ku oru exam** · **Director of Nursing Programs + Associate Dean** approve · pass aanaa antha semesters **COMPLETE-aa serum** | ✅ **D1-oda panel-ku status venum** (*testing through Sem 1–3* / *eligibility pending*). And #14-la varura reinstated joiner-oda sem 1–3 **exam-la** complete aagi irukkalaam, **coursework-la illa** — vēra provenance |
| **Q2** | Asterisk `*` = **mobility/health transition** students, mudhal **moonu semester nursing courses** edukka vēndaam. NUR 209 (10-hour) mattum. **Vēra symbol illa** | 🔥 Oru **Mobility cohort-oda Progress-by-semester tab semester 1-la aarambikkaadhu.** #10-oda Progress tab `1..N` nu **assume panna koodaadhu** |
| **Q8** | **"Start fresh. Nothing historical."** Fictitious student names | ✅ Cohorts-ku **nalladhu** — #9/#10-la "partially imported" state design panna vēndaam. ⚠️ Aana #11-la **"cohort ippo endha semester-la"** nu oru field venum (go-live-la sem 3-la irukkura cohort-a create pannuvaanga), and #14-la **entry semester > 1** venum — rendum already flow-la irukku ✅ |
| **Q6** | **"Withdrew" mattum thaan use panraanga.** Opted Out / Not Returning — 3 varushathula paathadhe illa | ⚠️ Ettu status colour-um **vekkanum** (workbook-la irukku, legend mirror pannanum) — aana **UI-a antha unused-ku optimise panna koodaadhu**. #10-oda exception counts-la **Withdrew** thaan primary |
| **Q9** | **Ella 4 staff-kum onnē level access** | ✅ #9–14-la **role-based hide/show edhuvum vēndaam.** Design romba simple aagudhu |
| **Q3** | Ippo **old grade-a replace** panraanga — aana *"Yes, if possible"* **rendu attempt-um paakkanum**, *"that would also let us know that they are a repeater"* | ✅ §10-la irundha **schema gap 7 ippo client requirement**, namma oohai illa. #10-oda Roster-la **"repeater"** nu oru marker vekkalaam |

## 12.2 🔴 PUDHUSAA vandha periya kelvi — Mobility oru **cohort**-aa illa **track**-aa?

Q12-oda badhil oru pudhu kelvi-a thirakkudhu:

> Route A student **NUR 209** pass panni, apparam *"**join the Spring, 4th
> semester class - NUR 211**"* — adhu **Traditional cohort-oda semester 4-oda
> adhē class**.

Aana client-oda **Program Data workbook** avanga-a **thani block**-aa report
pannudhu, **thani completion rate**-oda:

```
Semester 5 Trad ADN 0824      →  36/54 = 66.6%
Semester 5 Mobility ADN 0824  →  14/16 = 87.5%
Serndhu (ACEN aggregate)      →  50/70 = 71.4%
```

### ✅ Naan edutha decision — **Mobility = thani COHORT record**

**Kaaranam §1.2-la irundhu neradiyaa varudhu:** oru cohort-oda velai
**denominator-a hold panradhu**. Mobility-ku **sondha intake** (16), **sondha
census**, **sondha completion rate** (87.5%) irukku. Traditional-oda (54) adhu
**vēra number**. ACEN **rendaiyum thaniyaa** (disaggregated) **and serndhu**
(aggregated) kekkudhu.

> Oru cohort record **oru denominator**-a mattum hold pannum.
> Rendu denominator irukku. **So rendu cohort record.**

| Enna nadakkudhu | Eppadi |
|---|---|
| **Class** | Mobility students Traditional cohort-oda sem 4–5 **class-la** utkaruvaanga |
| **Cohort record** | **Thani** — sondha code, sondha census, sondha completion rate |
| **#9-la** | **Rendu thani row** (`0527 · ADN · Traditional` and `0527 · ADN · Mobility`) |
| **#12 Advance-la** | **Thani thaniyaa** advance aagum — length vēra (5 vs 3/2) |

⚠️ **Idhu client-kitta confirm pannanum** — aana **block panna vēndaam**, yenna
avanga sondha workbook idhē maadhiri thaan report pannudhu.

## 12.3 Cohorts-ku veLiyе irukkura periya impact *(inga record mattum)*

Indha module-oda velai illa, aana **roadmap-a maathum** — so pathivu:

| Q | Badhil | Impact |
|---|---|---|
| **Q1** | **Letter grade** · fail aanaa **grade-um podraanga, row-um red** | ✅ **#8-oda cell semantics theriyudhu** — Q1–Q4-oda main blocker poyaachu |
| **Q4** | Course list — **"Will send"** | ⛔ **Innum varala.** #8-oda 40+ column idhu illaama design panna mudiyaadhu |
| **Q8** | Nothing historical | 🔥 **#66–71 (aaru import screen) thevaiyillaama poagalaam** → Phase 1 **59 → 53** design target. ⚠️ Aaru screen-a **confirm illaama** kolla koodaadhu — §12.4 paakka |
| **Q9** | Same access | 🔥 **Users & Access** screens romba simple aagum. ⚠️ *"which screen first?"* — **badhil illa** |
| **Q11** | **Full ABN report** support pannunga, and adhu **munnadi varusha data-vodu open aagudhu** | ✅ Namma recommendation confirm aachu |
| **Q10** | Director personal email collect panni **6 months post-graduation** email pannuraanga. Response rate **kammi** | ✅ ST7 / #19–24 (Phase 2) — timing confirm aachu |
| **Q2 + Q12** | **Transition = Mobility = Health Transition** — *"the terms are used interchangeably"* (client-oda sondha vaarthai) | 🔤 **Vocabulary reconciliation venum** — demoData-la `program: "Transition"`. **#7 sign-off aana pinnadi** (D2 paakka) |

## 12.4 🔴 INNUM MIGUDHI IRUKKURA DOUBT (Cohorts-ku)

| # | Doubt | Yaar | Cohorts-a block pannudhaa? |
|---|---|---|---|
| 1 | **`cohort_status` enum values** | **PM** | ❌ Illa — #9-oda filter placeholder-la poidum (D2) |
| 2 | **`SITES` table schema-la illa** | **PM** | ❌ Illa — Q5-la **Martin/Bibb confirm aachu**, ippo suddha PM task |
| 3 | **`track` / `sitting` field schema-la irukkaa?** | **PM** | ❌ Illa — demoData-la naame vekkurom |
| 4 | ~~**Mobility = thani cohort-aa?**~~ | **Client** | ✅ **MUDINJUDUCHU** — Q17 = **A**. Thani cohort, sem 4+5 class share. §12.2-oda decision confirm aachu |
| 5 | **Programme length versioned-aa?** | **PM** | ❌ Illa — #13-oda default-a mattum affect pannum |
| 6 | ~~🔴 **Client-oda arithmetic — moonu kelvi (§10.8)**~~ | **Client** | ✅ **BADHIL VANDHUDUCHU 2026-09-08** — Q14 = B · Q15 = A · Q16 = A. §13 paakka. Adhula vandha **Q18-um 2026-09-09-la badhil vandhuduchu** — **A**, closed term restate aagum |
| 7 | ~~🟡 **Q13 NCLEX — badhil illa**~~ | **Client** | ✅ **MUDINJUDUCHU 2026-09-09** — **A**. `licensure.js` build aachu, flag neekkiyaachu. §10.6 paakka |

> ### 👉 Mudivu: **Cohorts flow FULL-aa clear. #9-la design aarambikkalaam.**
> Migudhi irukkura 7-lum **onnu koodа #9, #10(Overview/Roster), #11, #12, #13,
> #14-a block pannala.** Doubt 6 mattum **#10-oda Progress tab**-a thoduthu —
> and adhu **design order-la kadaisi**, so client badhil varura nேram irukku.

---

# 📬 SECTION 13 — CLIENT ANSWERS ROUND 2 (2026-09-08) — Q14–Q17

> Naalu kelvi-kkum badhil vandhaachu. **Moonu namma build-a confirm pannudhu.**
> **Onnu contradict pannudhu.** Adhoda **theme-um sign off aachu.**

| Q | Badhil | Namma build-ku enna |
|---|---|---|
| **Q14** — Unresolved Incomplete `Ended`-la serumaa? | **B — sera koodaadhu** | 🔴 **#12-la DEFECT** |
| **Q15** — Reinstated joiner `Started`-la serumaa? | **A — serum**, aana **completion rate-la seraadhu** | 🟢 Chaining confirm · #10 unblock |
| **Q16** — Reinstated student-oda completion rate yaarukku? | **A — original cohort-ukku** | ✅ #13 **already correct** |
| **Q17** — Mobility / Traditional thaniyaa? | **A — thani, sem 4+5 share** | ✅ **already correct** |

---

## 13.1 🔴 Q14 = B — #12 Advance-la irukkura defect

`AdvanceCohortPage.jsx`-la **disposition** and **counting** rendum **ottha
vishayam**-aa treat pannirukkom:

```js
incomplete: { group: "decide", disposition: "advance" }   // student munnadi pogudhu
const ended = counts.advance + counts.repeat;             // ...adhoda count-lum serudhu
```

Q14 = B antha rendaiyum **piriykkudhu**:

| | Incomplete student |
|---|---|
| **Advance aagudhaa?** | ✅ **Aagum** — `I`-ku ~30 naal deadline, term boundary-ku appuram resolve aagalaam |
| **`Ended`-la serumaa?** | ❌ **Seraadhu** — resolve aana pinnadi thaan |

So **`Ended` oru PROVISIONAL number** aagudhu — appuram **koodalaam**. Antha
concept antha screen-la **ippo illa**, and adhu **theriyanum**, yenna antha
number **ACEN-ku pogudhu**.

⚠️ Demo roster-la **anju (5) `incomplete` student** irukkaanga —
(*mudhalla "11" nu sonnen, adhu thappu: antha grep unassigned and exited
pool-aiyum sethu ennirundhadhu*). Advance panna mudiyura cohort-la **moonu
term** affect aagudhu:

| Cohort | started | held | **Ended** | pazhaya % | **pudhu %** | ceiling |
|---|---|---|---|---|---|---|
| 0527 TR | 11 | 1 | 9 | 91% | **82%** | 91% |
| 0527 RN | 36 | 1 | 33 | 94% | **92%** | 94% |
| 1227 RN | 42 | 1 | 41 | 100% | **98%** | 100% |

**0527 TR-la onbadhu point kuraiyudhu** — chinna cohort-la oru student periya
vithiyaasam.

## 13.2 🟠 Q18 — Q14 + Q15 sernthu oru PUDHU gap-a thirakkudhu

Q15 chaining-a settle pannudhu:

```
next term Started = indha term Ended + reinstated joiners
```

Aana Q14 antha Incomplete student-a `Ended`-la irundhu **eduthiduthu** —
avanga **physically advance aaguraanga**, aana equation-oda **rendu
pakkathiliyum illa**. Rendu vazhi:

| | Rule |
|---|---|
| **(a)** | Incomplete resolve aana pinnadi `Ended`-a **restate** pannurom |
| **(b)** | `next Started = prev Ended + reinstated + resolved Incompletes` |

Client-oda workbook-la idhu **theriyala**, yenna avanga **kai-yaale** sari
pannuraanga. **Idhu Betty-kku pudhu kelvi — assume panna koodaadhu.**
Provisional-aa **(a) restatement** — `Ended`-ku **oru definition** mattum
irukkanum-nu.

## 13.3 🟠 Q16 — credit-back design pannala

Betty sonnadhu: *“we are doing a poor job with tracking reinstated students”*
and *“no one really goes back to see where they started”*. Adhu namma platform
**sari pannanum**-nu solradhu.

#13 ippo **correct-aa** reinstated graduate-a graduating cohort-oda rate-la
irundhu **neekkudhu**. Aana **original cohort-oda rate-ku thirumba serkkala** —
and antha original cohort **ippo graduate aagi close aagirukkum**.

👉 **Cohorts-ku thirumba varumbodhu idhu decide panganum.**

## 13.4 🎨 Theme — ✅ SIGN OFF

> *“Your team has done amazing work. I love the way this looks. The wording on
> the prototype page is spot on... You've put together a pristine, professional
> look.”*

**Azure palette and prototype copy CLOSED.** Thirumba thirakka koodaadhu.

---

# 📊 SECTION 14 — #10 PROGRESS BY SEMESTER ✅ BUILD AACHU (2026-09-08)

> Cohorts module-oda **kadaisi** unbuilt piece. Ippo **#9–#14 muzhusaa mudinjuduchu.**

## 14.1 Naalu design decision

| # | Decision | Yen |
|---|---|---|
| **P1** | **Column moonu mattum** — Started · Ended · Progression % | Client-oda understanding doc: *“Build it exactly in this shape; it's what they already read.”* Namma column serthaa avanga workbook illa |
| **P2** | **Exit reason row-oda keezhe**, thani column illa | Workbook-la antha vilakkam free-text note-la irukku. Ippo term-oda keezhe, client-oda **ettu status-la**. ⚠️ Nursing fail = **repeat**, exit **illa** — avanga innum cohort-la irukkaanga, so `Ended`-la irukkaanga |
| **P3** | 🔥 **Chain line thevaipatta idathula MATTUM** | Reinstated joiner illaati, `Ended` and adutha `Started` **ottha number**, adjacent row-la. "Idhu idhukku samam" nu line podradhu **noise**. Joiner irukkumbodhu mattum antha rendu number **veva-veva** — appo thaan reader "indha rendu per enga irundhu vandhaanga?" nu kekkuvaanga. **Confusion varura exact idathula** table thanna vilakkikkudhu |
| **P4** | **Bar illa** | Ella progression-um 88–100% idaila. Zero-la irundhu bar podaa 88-um 100-um **onnu pola** theriyum; 85-la irundhu podaa rendu point-a **periya theerpaa** kaamikkum. Rendum poi. College-ku **published threshold-um illa**, so row-ku colour koduka **aadhaaram illa** |

## 14.2 Moonu nilai, moonu vidhamaana screen

| Nilai | Enna theriyum |
|---|---|
| **Mudinja term** | Real row — started · ended · % · exit reason |
| **Ippo odura term** | Started **real**, Ended **em-dash**. Term close aagalai, so figure **illa**. Adha kandupidichu ezhudhradhu #12/#13-oda velai |
| **History-е illa** | 0527 PN and 1227 RN. **Client Q8: *“start fresh, nothing historical”*** — go-live-ku munnadi odina term yaarum record pannala. **Day one-la ELLA cohort-um ippadi thaan irukkum**, so empty state **kaaranathoda** varudhu |

## 14.3 Projection — table-ku VELIYE, vேnumnu

Odura term-ku **“If semester N closed today”** nu oru panel. Adhu **table-ku
uLLe illa** — record-oda naduvula oru projection vachaa, adhuvum record pola
theriyum.

⚠️ Antha figure **#12-oda adhe function-la irundhu** varudhu
(`termBoundary.js` — `closeTerm()`). Rendu screen-um **oru definition**.
Rendu copy irundhaa, mudhal maatram-la rendum verupadum — and antha number
**ACEN-ku pogudhu**.

## 14.4 Data — **check pannadhu**, nambadhu illa

`TERM_HISTORY` **anju constraint**-a satisfy pannanum, and `recon` script
ovvondraiyum **assert** pannudhu:

1. Semester 1-oda `started` = **census** (ella completion rate-oda denominator)
2. Chain: `started(n) = ended(n-1) + joined(n)` — **Q15**
3. Kadaisi mudinja `ended` + joiner = **innaikku roster size**
4. Mothha `joined` = `detail.reinstated`, and **semester-um match aaganum**
5. `started - ended` = **ovvoru exit-um itemised**. Vilakkam illaadha gap illa

✅ **Pathu cohort-um pass aachu.** Idhu mukkiyam: header-la irukkura
progression % indha table-la irundhu **veLiyே** verify pannalaam. Rendum
mismatch aanaa, onnu thappu — and ippo adhu **theriyum**.

## 14.6 🎨 Visual pass (Dinesh-oda review, adhe naal)

Mudhal build **wireframe pola** irundhadhu — Dinesh sonnaar. Sari. Aana
**decoration serkkala**; irukkura vocabulary-la irundhu **artham ulla**
colour-a eduthu potten.

| Enna | Enna panninen | Yen — artham enna |
|---|---|---|
| **Exit reason** | Client-oda **ettu colour-la dot** + text | Antha colour avanga **COLOR CODES worksheet**-la irundhu. Staff adha **saralamaa padippaanga**. `data-status` print-ku poidum, and **text eppovum irukku** — colour mattum signal illa |
| **Chain line** | **Reinstated status colour** (fill + edge + text) | Antha line **reinstated joiner pathi thaan**. Roster row-la antha colour enna solludho, inga-yum adhe. Naama thernthedutha colour illa — **client-oda** colour |
| **Running now row** | **Azure wash** + `Running now` pill | #12-oda *“What this will write”* panel-oda **adhe tint**. Moonu screen, oru artham: **idhu innum commit aagala** |
| **Projection card** | Adhே azure wash + edge | Adhu **adhe figure**, oru screen munnadi paakkurom. Thani look koduthaa rendum verai nu theriyum |
| **Table header + footer** | `bg-surface-sunk` | Data row-a **vellai-la** vittu, chrome-a **grey**-la. Row hover-um sunk — #9-oda established pattern |
| **Row hover** | `hover:bg-surface-sunk` | #9 CohortsTable-la already irukkura pattern. Pudhusaa onnu kandupidikkala |
| **Progression %** | `text-h3` → **`text-h2`** | Adhu thaan **scan panra column**. Chinna-vaa irundhadhu |
| **Projection card layout** | **Rendu column** (md+) | Number kutta, vilakkam nedusa. Oru column-la vachaa **valadhu paathi kaali**, idadhu pakkam **nerukkadi**. Ippo width **muzhusaa** use aagudhu |
| **`max-w-[70ch]` neekkiyaachu** | Card-е bound kudukkudhu | Table-oda keezhe paathi width-la nikkura text **mudiyaadha maadhiri** theriyudhu |

> 💡 **Vidhi:** indha screen-la oru colour-um *azhaguku* illa. Ovvoru
> colour-um **oru kelvikku badhil** — “yaaru poyitaanga?” (status colour),
> “indha rendu per enga irundhu?” (reinstated colour), “idhu record-aa
> illa innum varalaiya?” (azure wash).

---

## 14.5 Q18 — muzhu screen-a gate pannala *(and 2026-09-09-la badhil vandhuduchu)*

Mudhalla “Q18 varum varaikkum indha tab-a build panna mudiyaadhu” nu
ninaichen. **Adhu thappu.** Antha neram mudinja term ellaam `held: 0`-aa
irundhadhu, so **ella closed figure-um settle aayirundhadhu**.

Q18 **odura term-oda** held Incomplete-a mattum thoduthu — antha neram.

> ### ✅ 2026-09-09 — **Q18 = A. Closed term RESTATE aagum.**
>
> Ippo indha tab-la **rendu pudhu state** irukku, and rendum **oru chinna
> number-aala** sollave mudiyaadhu:
>
> | State | Enna artham | Eppadi theriyum |
> |---|---|---|
> | **HOLDING** | Term close aachu, aana **correction bakki** irukku | Row-oda keezhe Incomplete colour-la — *"1 unresolved Incomplete — Ended is restated to 18 (90%) when it finishes"*. **Number-e sollum**, "maaralaam" nu illa |
> | **RESTATED** | Correction **pannaachu** | Ended and Progression cell-la **pazhaya number strike-la**, pudhusu pakkathula. #16-oda repeat grade-ku irukkura adhே idiom (Q3) |
>
> **Demo data-la rendum irukku** — 1226 PN sem 1 restated, sem 2 innum
> holding. Onnu innoru-ku mela, adhu thaan rendum **vera vera state** nu
> theriya oru vazhi.
>
> ### ⚠️ Chain arithmetic-um maaridichu
>
> ```
> next started  =  ended  +  held  +  joined
> ```
>
> Held student **advance aagraar** (Q14) — avar adutha term class-la
> irukkaar, indha term-oda Ended-la mattum illa. So connector — mudhalla
> reinstated joiner-ku mattum vandhadhu — **ippo held-ukkum varum**. Rendum
> ottha kelvi: *"indha extra student enga irundhu vandhaanga?"*
>
> ### 🔴 Innoru vishayam — Q18 **#18-la oru defect-a kandupidichadhu**
>
> *Resolve Incomplete* padikkiravanga-kitta sonnadhu: **fail**-aa resolve
> aanaa student *"Still not counted"*-la irupaar. **Illa.** `held` nu
> soldradhu `counts: false` rule irukkuravanga mattum, and adhu
> `incomplete`-ku mattum thaan irukku. `nursing` / `academic`-aa maarina
> student **count aagraar** — avar cohort-la thaan irukkaar, and *repeat oru
> exit illa*.
>
> ```
> carrying I     started 5  stillIn 4  held 1  ended 3   60%
> resolved pass  started 5  stillIn 4  held 0  ended 4   80%
> resolved FAIL  started 5  stillIn 4  held 0  ended 4   80%   ← ottha number
> ```
>
> **Rendu outcome-um ottha alavu restate pannudhu.** Vithyaasam — advance-aa
> repeat-aa. Adhu thaan `termBoundary.js` **yedhukkaaga extract pannomo antha
> conflation**, vera oru veshathula.

### ⚠️ Adhoda note-a UI-la irundhu **NEEKKIYAACHU** (Dinesh kettaar)

Mudhalla antha projection panel-la oru paragraph vachirundhen — *"Where a
resolved Incomplete lands afterwards… is with the college for confirmation."*
Dinesh **"is this text need in ui?"** nu kettaar. **Illa. Adhu thappu.**

| Yen neekkinen |
|---|
| Adhu **namma** kelvi, **padikkiravanga** kelvi illa. App use panra yaarum adha vachu **onnum panna mudiyaadhu** |
| Adhu **innum nadakkaadha** oru nilaimai pathi pesudhu |
| Reader-ku **thevaiyaana** uncertainty **already rendu thadava** sollirukkom, avanga bhaashai-la — *"A projection, not a record"* and *"every figure here can still change"*. Antha paragraph **length** thaan serthadhu, **thagaval** illa |

📌 Idhu **already irukkura vidhi** — OverviewTab-oda licensure card paakka:
*"NO INTERNAL QUESTION NUMBER IN THE UI… the UI states the STATE."*
Inga **state-е illa** — Q18 indha tab-la edhaiyum gate pannala, mela irukkura
ovvoru closed figure-um settle aachu. So sollradhukku onnum illa.

Antha vilakkam ippo **code comment-la** and **indha file-la** irukku.

---

*Ezhudhinadhu: 2026-09-07 (Day 6) · Client Q1–Q12 badhil vandha pinnadi update aachu.*
*Update: 2026-09-08 (Day 7) — §13 (Q14–Q17 badhil) and §14 (#10 Progress tab build) serthaachu.*
*✅ **COHORTS MODULE MUZHUSAA MUDINJUDUCHU** — #9–#14, ella tab-um.*
*Ovvoru screen design aana pinnadi, andha section-a `✅ Designed`-aa maathi real
details nirappanum.*
*Design maarina, **indha file-um andha naale maathanum** — illaati rendu naal
kazhichu idhu poi sollum, adhu document-e illaadha nilaimai-ya vida mosam.*
