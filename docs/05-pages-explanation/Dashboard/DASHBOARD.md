# 🎛️ Dashboard (Screen #7) — Full Explanation

> **Indha file edhukku?**
> Dashboard-la irukkura **ovvoru section-um yen irukku**, **antha data enga irundhu varudhu**, **edhu module/menu kuduthu**, admin **enna decision edukka mudiyum** — ellame ondru sernthu oru idathula. Two weeks kazhichu PM-o, developer-o, client-o kekkurappo, indha file-a open panni direct-a answer kudukkalaam. Thirumba analyse panna vendaam.

| | |
|---|---|
| **Screen** | #7 Dashboard — Phase 1, section 1️⃣ |
| **Status** | ✅ **SIGNED OFF — 2026-09-07, Dinesh.** Visual pass + keyboard pass + cross-screen data reconciliation ellaam done. |
| **Designed** | 2026-09-04 (4 review rounds) · signed off 2026-09-07 |
| **Sign-off-ku munnadi enna fix aachu** | Cohorts module build panra podhu **anju data defect** kandupidichadhu — keezhе §12 paakka. #7-oda **structure edhuvum maarala**; figures and oru table pattern mattum. |
| **Code** | [`src/screens/dashboard/`](../../../src/screens/dashboard/) |
| **Roadmap row** | [`DESIGN-ROADMAP.md`](../../../DESIGN-ROADMAP.md) → #7 |
| **Source of scope** | `COMPLETE-PAGE-LIST.md` → **D1** (Dashboard) + **D2** (Needs Attention queue) |

---

## 0. Mudhalla theriyanumnu oru vishayam

Indha screen-la **naama sondhama edhuvum kandupidichi serkkala.** Ella section-um `COMPLETE-PAGE-LIST.md`-la already agree pannina **D1** and **D2** spec-la irundhu thaan vandhurukku:

> **D1 —** *"Headline counts (total students, active, delayed, reinstated, graduated, cohorts), progression and completion rates, a per-cohort summary table, recent status changes, and a **Needs Attention** queue."*
>
> **D2 —** *"unresolved Incompletes approaching their deadline, withdrawals in process, planned reinstatements for next term, graduated cohorts missing licensure or employment data."*

Adhaoda **mele** naama edhuvum serkkala. Mudinja varaikkum **kammi** thaan pannirukkom (Section 8 paarunga).

⚠️ **Screen-la theriyura ella number-um ippo demo data.** #7-a naama order thappi design panrom — indha screen-oda vela-nnu paatha, #9 to #33 screens-ku drill through panradhu thaan. Andha screens innum illa. Adhanaala **structure ippo, numbers #33-la** nu agree pannom. So review panradhu **shape** — metric set-um values-um illa. (`demoData.js` mela indha warning irukku.)

---

## 1. Indha screen yaarukku?

**Director of Nursing Programs** and **Associate Dean** — indha rendu perukku.

**Secretaries-ku illa.** Page list-la already settle aagiduchu: role-based landing — secretaries **Progression Tracker (#8)**-la land aavaanga, Director/Dean **Dashboard**-la land aavaanga.

Idhu romba mukkiyam, edhanaala-na **indha oru fact thaan screen-oda layout-a decide pannuchu.** Director kaalaila app open pannumbodhu kekkura kelvi *"enna kadamai en mela irukku?"* — *"total students evlo?"* nu illa. Andha number vaaram vaaram onnu rendu thaan maarum.

---

## 2. Screen layout — oru glance-la

```
┌──────────────────────────────────────────────────────────────┐
│  Dashboard                                          [ 🔲 ]   │  ← 1. Page Header
│  Monday, September 7, 2026                                   │     (background illa)
└──────────────────────────────────────────────────────────────┘
                            ↕ 32px
┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐
│ Active     │ │ Cohorts    │ │ In         │ │ On-time    │  ← 2. Stat Cards
│ students   │ │ in flight  │ │ exception  │ │ completion │     (4 white cards)
│ 158        │ │ 6          │ │ 12         │ │ 77%        │
└────────────┘ └────────────┘ └────────────┘ └────────────┘
                            ↕ 32px
┌────────────────────────────────────┐ ┌──────────────────┐
│  Needs attention              (6)  │ │ Recent changes   │  ← 3 + 4
│  ● 5 Incompletes · Oct 2       >   │ │ ● Marcus Teague  │
│  ● 2 withdrawals in process    >   │ │ ● Dana Whitfield │
│  ● 3 planned reinstatements    >   │ │ ● Cole Bassett   │
│  ● 1 academic course failure   >   │ │ …  (scroll)      │
│  ● 2 non-progression warnings  >   │ │                  │
│  ● 1 cohort missing NCLEX      >   │ │                  │
└────────────────────────────────────┘ └──────────────────┘
                            ↕ 32px
┌──────────────────────────────────────────────────────────────┐
│  Cohorts in flight  (6)                      All cohorts →   │  ← 5.
│  Cohort   Site    Semester    Students  Exceptions   Next    │
└──────────────────────────────────────────────────────────────┘
```

**Section gap 32px, ulla irukkura pieces gap 24px.** Slate ground-la thaani thaani white card-a irukku — oru periya white sheet-ukkulla box-ukkulla box illa.

---

# 📄 SECTION 1 — Page Header

**File:** `DashboardHeader.jsx`

### Enna irukku
Left: **"Dashboard"** title (24px bold) + keezha **innaikki date** (12px).
Right: oru chinna **white icon tile** (48px) — ulla azure glyph.

### Yen indha section
1. **Page title orientation kuduthudhu.** Screen reader mudhalla idhai thaan sollum, and sidebar-la "Dashboard" highlight aagirundhaalum, page-ku sondhamaa oru thalaippu venum.
2. **Date-thaan indha screen-oda periya thevai.** Header-la mudhalla "Fall 2026" nu oru **academic term chip** irundhuchu. PM-oda schema-la **institution-wide TERMS table illa**-nu therinjadhum, Academic Terms (#51–52) Phase 1-la irundhu defer aayiduchu, andha chip-um poyiduchu. So ippo app frame-la **"eppo"** nu solra edhuvum illa. Keezha irukkura ovvoru figure-um oru moment-a vechu thaan answer pannuthu — date thaan adha solra mikka cheap-aana honest vazhi.

### Data
| Enna | Source |
|---|---|
| "Dashboard" | Static text |
| Date | **Browser client-side** — `new Date().toLocaleDateString()`. DB-la irundhu illa. |
| Icon | Static (sidebar-oda Dashboard glyph-e thaan) |

**Backend dependency: ILLA.** Indha section-ku API call edhuvum thevai illa.

### Admin enna panna mudiyum
Edhuvum illa — idhu **orientation** mattum. Action illa.

### Design decisions
- **"Welcome back, Betty" nu illa, "Dashboard" nu.** Greeting-a oru thadava padipaanga, apparam paakka maattaanga. Indha rendu peru **dhinamum kaalaila** indha screen-a open panraanga. Page title thaan orient pannum.
- **Indha section-ku background illa.** Idhu **6 pass** pona vishayam — teal gradient → bare text → light sweep → flat teal-50 → flat sand-100 → **surface-e illa**. Kadaisi kathukkitta paadam: azure rail + white header card-oda mela, **aarumaavadhu surface romba adhigam, enna colour-a irundhaalum.** Colour thappi illa — **card-e thaan** problem.
- **Icon tile white.** azure-50 podumbodhu slate ground-la **karaijiduchu** — 2026-09-04-la re-measure panninom, verdict innum **strong** aayiduchu: #F2F7FF vs #F6F7F9 = **1.00:1**, same value, ippo same temperature-um. (Teal-la #F1F9F8 vs #F7F5F0 irundhuchu — atleast warmth-la vithyasam irundhuchu.) Solid azure-600 podumbodhu **button maari** theriyuchu. Dark gradient podumbodhu **logo maari** theriyuchu (wordmark already rail-la irukku). White thaan velaikku aagum — warm sand-ku edhira-um cool slate-ku edhira-um **value-la** thaan separate aagudhu. Adhaan idhu palette change-a thaangi nikkudhu: temperature argument-e illama irundhadhaala, edhaiyum izhakkala.

---

# 📊 SECTION 2 — Stat Cards (4 cards)

**File:** `StatCards.jsx` · data: `demoData.js` → `STATS`

### Yen indha section
D1-la *"headline counts"* nu kekkuraanga. Aana **naanga 7 figure-la irundhu 4-ku kammi pannirukkom** — reasoning Section 8-la.

Ovvoru card-ku **rendaavadhu oru line** irukku. Idhu romba mukkiyam: வெறும் `158` nu podradhu padikka mudiyaadha number. `158 — of 175 at census` nu podumbodhu adhu oru **fact**. Indha oru 12px line thaan "admin use panra dashboard"-ukkum "admin paakkave maatanga-nra dashboard"-ukkum vithyaasam.

**Ovvoru card-um oru LINK.** Page list rule: *"a dashboard number nobody can verify is a number nobody trusts"* — indha figures kadaisila ACEN/ABN regulatory submission-ukkulla poidum, so ovvoru number-um adhoda pinnadi irukkura students-a kaamikkanum.

---

### 2.1 — Active students · `158` · *of 175 at census*

| | |
|---|---|
| **Enna** | Ippo programme-la actively padikkura student count |
| **Yen** | Programme-oda ippothaya size. Ella regulator-um mudhalla idhai thaan kekkuraanga. |
| **Data** | `STUDENT_COHORT_ENROLLMENTS.current_status` = active-aana rows count |
| **Menu / module** | **Students (#15 Students List)** |
| **Click pannaa** | → `#/students` |
| **Admin action** | Enrolment size paakka; number thappaa irundha students list-ku poi verify panna |
| ⚠️ **Dependency** | *"of 175 at census"* — **`census_date` schema-la ILLA.** Open Question #1 paarunga. |

---

### 2.2 — Cohorts in flight · `6` · *2 graduate in December*

| | |
|---|---|
| **Enna** | Ippo nadandhukittu irukkura cohort count |
| **Yen** | Client-oda workbook-e **oru cohort-ku oru worksheet** thaan. Cohort thaan avanga mental model. |
| **Data** | `COHORTS.is_active = true` count · "2 graduate in December" = `COHORTS.expected_graduation_date` andha maasathula irukkuradhu |
| **Menu / module** | **Cohorts (#9 Cohorts List)** |
| **Click pannaa** | → `#/cohorts` |
| **Admin action** | December-la 3 cohort graduate aaguthu-nu munnadiye theriyum → #13 Graduate Cohort-ku plan panna |
| **Dependency** | Illa — rendu field-um schema-la irukku ✅ |

---

### 2.3 — In exception · `12` · *delayed, withdrawing or repeating* 🟠

| | |
|---|---|
| **Enna** | Normal-a semester-la move aagaama, ethaavadhu exception state-la irukkura students |
| **Yen** | **Idhu thaan client-oda dhinamum irukkura problem.** Avanga workbook-la 30–50% rows exception thaan. Indha number koodudhu-nu paatha, andha term-la ethaavadhu thappa nadakkudhu-nu artham. |
| **Data** | `STUDENT_COHORT_ENROLLMENTS.current_status` — active illaadha ella status-um count |
| **Menu / module** | **Students (#15)** — filter pannina view |
| **Click pannaa** | → `#/students` |
| **Admin action** | Yaar exception-la irukkaanga-nu paarthu, #18 Status Change Drawer-la action edukka |
| ⚠️ **Dependency** | **`cohort_status` enum-oda values theriyaadhu.** "Exception" nu edhu-nu define panna mudiyaadha nilai. Open Question #2. |

> **Yen indha card mattum tinted?** Naalu card-la idhu mattum thaan **problem**, matha moonum **fact**. Progression Tracker-oda sondha rule — *only exceptions are tinted* — adhai oru screen munnadiye apply pannirukkom, so warm square-oda meaning grid-la enna-vo adhe thaan inga-yum.

---

### 2.4 — On-time completion · `77%` · *ACEN definition · 2025 cohorts*

| | |
|---|---|
| **Enna** | Advertised time-kulla graduate aana students-oda percentage |
| **Yen** | **ACEN judge panra single figure idhu thaan.** Accreditation-ku direct-a idhu thaan mukkiyam. |
| **Data** | Graduates ÷ census-date intake, on-time only. On-time = `STUDENT_COHORT_ENROLLMENTS.completion_date` ≤ `COHORTS.expected_graduation_date`. **Demo-la `77%` = 75 ÷ 98**, naalu 2025 cohort-um serthu — `(14+11+36+14) ÷ (16+12+54+16)`. ⚠️ **Weighted, naalu percentage-oda average illa** — average pannaa 84% varum, and 12 per irukkura cohort-um 54 per irukkura cohort-um samamaa izhukkum. Numerator **census intake-la irundhu mudichavanga** mattum; reinstated joiners avanga sondha cohort-ku poavaanga |
| **Menu / module** | **Reports → Analytics (#28 Cohort Completion Report, #29 Graduation Rates)** |
| **Click pannaa** | → `#/reports` |
| **Admin action** | Rate kammiyaa irundha, #28-ku poi disaggregate panni yaar drop aanaanga-nu paarkka |
| ⚠️ **Dependency** | Denominator-ku **`census_date` venum — schema-la illa.** Open Question #1. On-time/late derive panradhu ✅ possible. |

---

# 🔔 SECTION 3 — Needs Attention

**File:** `NeedsAttention.jsx` · data: `demoData.js` → `NEEDS_ATTENTION`

### Yen indha section — **இதுதான் screen-oda மையம்**

Page list oru periya commitment kuduthurukku, adhu **முழுசா indha component mela** vandhu vizhundhurukku:

> *"Internal alerting means the Needs Attention queue (D2), and nothing else. No email, no push, no notification centre, no bell icon with a badge."*

Adhaan header-la **bell icon illa**. So — **indha panel miss panna vishayam, product-la mothamaa miss aagiduchu.** Vera edhuvum sollaadhu.

Adhanaala thaan idhu screen-la **periya element**, and stats-oda keezha **mudhalla** varudhu.

### Rows-la enna irukku (D2-la irundhu)

| # | Row | Data source | Menu / module |
|---|---|---|---|
| 1 | *"5 Incomplete grades are still unresolved · earliest Sep 18"* | `STUDENT_COURSE_GRADES.course_status` = incomplete | **Tracker (#8)** |
| 2 | *"2 withdrawals in process awaiting a final status"* | `current_status` = withdrawal-in-process · "opened Sep 1" = `STUDENT_STATUS_HISTORY.effective_date` | **Students (#15) → Status Change (#18)** |
| 3 | *"3 planned reinstatements for Spring 2027 need a decision"* | Future-dated status intent | **Students (#15) → #18 Reinstate** |
| 4 | *"1 student unsuccessful in a required academic course"* | `STUDENT_COURSE_GRADES.course_status` + `COURSES.is_nursing_course = false` | **Tracker (#8)** |
| 5 | *"N graduated cohorts missing NCLEX licensure figures"* | ✅ **Q13 = A (2026-09-09).** `licensure.js`-la irundhu **derive** aagudhu — headline-la irukkura number-um hard-code illa | **Cohorts (#11 Overview)** |
| 6 🆕 | *"N students have withdrawn from a course in two separate semesters"* | ✅ **Q20 = A (2026-09-09).** `COURSE_WITHDRAWALS`-la irundhu derive. **"As soon as" nu sonnaanga — adhu thaan idha inga kondu vandhadhu** | **Students (#16 grades tab)** |

⚠️ Row 1, 3, 5 — **schema dependency irukku.** Open Questions #3, #5, #6.

### Admin enna panna mudiyum
Ovvoru row-um **click pannina antha vela irukkura screen-ku** kondu pogum. Idhu oru list illa — **oru work queue**. Row-a click panni, vela mudichu, thirumba vandha row poyirum.

### Design decisions
- **Row-gal vaakkiyam (sentence), label/value pair illa.** *"5 Incomplete grades are still unresolved · earliest Sep 18"* — idhukku interpretation thevai illa. Template version-la `INCOMPLETE` nu oru badge-um pakkathula `5`-um irukkum, adhu oru puzzle.
  Idhula innoru benefit: **ovvoru row-um adhoda status-a vaarthaiyila sollidudhu**, so design system-oda rule — *"colour is never the only signal"* — automatic-a satisfy aagidudhu.
- **Marker = dot + pale halo.** Client-oda sondha status colours — saturated `edge` dot-ku, pale `fill` ring-ku. Staff already indha 8 colours-a avanga spreadsheet-la fluent-a padikkiraanga, so queue-a kathukka nேரம் aagaadhu.
- **Urgency order, type-wise grouping illa.** Category-wise group pannina, Friday-ku enna due-nu theriya panna mothamum padikkanum.
- **Due chip system colour (danger), status colour illa.** Urgency-nnu sonna adhu **app-oda kural** — student-oda state illa. Client-oda palette dot-la mattum.
- **Empty state design pannirukkom** (`DEMO_EMPTY = false` → `true` panni paarunga). 4 per college-la most weeks amaidhiyaa thaan irukkum, so *"nothing needs your attention"* — indha rendu peru **niraya thadava** paakka porra state. Prototype-gal pothuvaa idha thaan skip pannum.

---

# 📋 SECTION 4 — Cohorts in Flight

**File:** `CohortsInFlight.jsx` · data: `demoData.js` → `COHORTS_IN_FLIGHT`

### Yen indha section
D1-la *"a per-cohort summary table"* nu kekkuraanga.

Aana adhukku mela oru periya reason: **client-oda workbook-e oru cohort-ku oru worksheet.** Adhu thaan avanga programme-a paakkura vidham. So **indha table = avanga workbook-oda index page.** 6 row, ovvondrukkum oru subject irukku — 4 count-a vida idhu Director-kku adhigam sollum, edhanaala-na **count-ku subject illa, indha ovvoru row-kum irukku.**

Idhu **kadaisila** varudhu, mudhalla illa — edhanaala-na idhu **ulagathoda nilai (state of the world)**, mele irukkura queue **vela (work)**. Vela mudhalla.

### Columns

| Column | Data source | Note |
|---|---|---|
| **Cohort** | `COHORTS.cohort_name` (`1226` = Dec 2026 graduation) | Mono font |
| **Programme** | `PROGRAMS.name` via `COHORTS.program_id` | RN · PN · Transition |
| **Site** | ❌ | ⚠️ **Schema-la SITES table-e illa.** Open Question #4 |
| **Semester** | `COHORT_SEMESTERS` count + inniki edhu current-nu `start_date`/`end_date` vechu | Track + "3 of 5" |
| **Students** | Antha cohort-oda enrolment count | |
| **Exceptions** | Status-wise count | ⚠️ enum values pending |
| **Next** | `COHORT_SEMESTERS.end_date` / `COHORTS.expected_graduation_date` | "Advance to Sem 4 · 5 Jan" |

### Admin enna panna mudiyum
- Row click → **#10 Cohort Detail**
- *"All cohorts →"* → **#9 Cohorts List**
- **"Next" column** paarthu, endha cohort-ku #12 Advance / #13 Graduate pannanum-nu plan panna

### Design decisions
- **Programme column-a remove panna mudiyaadhu.** Rendu cohort oree code-a share pannalaam — Dec 2026-la graduate aagura RN-um PN-um rendum `1226` thaan. **Code mattum identifier illa.**
- **Semester = track, fraction illa.** "3 of 5" padikkanum; 5 segment-la 3 fill aagirundha **padikkaame puriyum**. Fraction pakkathula irukku — exact number-kkum, screen reader-kkum.
  ⚠️ **Indha track-a "future greyed out" nu edhukkum padikka koodaadhu.** Andha thappu #8-ku sonthamaanadhu — academic courses order thappi eduppaanga.
- **`table-fixed`, 6 equal columns.** Munnadi browser auto-size panniduchu — `Site`-ku "Martin"-oda width, mitham ellame `Next`-ku. Rhythm-e illa. Ippo data maarunaalum column width maaraadhu.
- **Students / Exceptions centre-la, right-la illa.** Right-align pannina, agalamaana column-oda kadaisi ottiduchu — heading-la irundhu vilaki. Ippo rendum thaniyaa equal column-la centre.
- **Exceptions count tint pannala.** Adhu **pala status-oda mixture**, so client-oda 8 fill-la ethaavadhu ondru edutha **poi sollura maadhiri aagidum**. Weight + quiet chip mattum.

---

# 🕒 SECTION 5 — Recent Changes

**File:** `RecentChanges.jsx` · data: `demoData.js` → `RECENT_CHANGES`

### Yen indha section
D1-la *"recent status changes"* nu kekkuraanga.

Nejamaana kelvi idhu: **naalu per oree data-va share panraanga.** So *"naan paakkaadha nேரathula vera yaaro enna maathinaanga?"* — adhukku badhil. Adhaan **ovvoru row-um yaaru maathinaanga-nu peru solludhu.** Actor illaadha feed veedu vetti seydhi.

### Data — **இதுதான் screen-la மிக clean-aana section**

| Field | Source |
|---|---|
| Student peyar | `STUDENTS.first_name` + `last_name` |
| Event | `STUDENT_STATUS_HISTORY.previous_status` → `new_status` |
| Context | Cohort + semester |
| Yaaru | `STUDENT_STATUS_HISTORY.recorded_by` → `USERS` |
| Eppo | `STUDENT_STATUS_HISTORY.effective_date` / `created_at` |

**Menu / module:** **Student Profile → Timeline tab (#16)**

> ⚠️ **Developer kandippa theriya vendiyadhu:** indha feed **rendu table-a merge pannudhu.**
> · Status events → `STUDENT_STATUS_HISTORY`
> · Grade events (*"Incomplete recorded · NUR 211"*, *"Unsuccessful · NUR 221"*) → `STUDENT_COURSE_GRADES.updated_at` + `updated_by`
> Idhu oru **UNION query**, oru table select illa.

### Admin enna panna mudiyum
Row click → antha student-oda **timeline (#16)**.

### Design decisions
- ⚠️ **"View all" link vேndumnu vekkala.** **#65 Audit Log Phase 1-la irundhu defer aayiduchu**, so andha link edhaiyum kaamikkaadhu. Naama oru fake destination invent panna virumbala. Adhukku badhil ovvoru row-um antha student-oda timeline-ku pogudhu — deferral-la naama sonna maadhiriye, *"the history users actually need is #16"*.
  Audit Log epavaachum thirumba vandha, indha panel-ku oru link serum, vera edhuvum maaraadhu.
- **Height = Needs Attention-oda height.** Feed-oda cell `relative`, panel `absolute inset-0` — so feed-oda intrinsic height row-ku edhuvum kudukkaadhu, queue thaan height set pannum, feed ulla scroll aagum.
  *Yen ippadi?* Rendaiyum stretch panna vittaa, **perisaana panel** row-a decide pannum — adhu feed. Appo queue-oda keezha vெறும் white idam irukkum, feed epavum scroll aagaadhu. Queue-a **muzhusaa** paakkanum: scroll panni thaan adi paakkanum-nra queue, **velaiya maraikkura queue**.
- **Scrollbar hide pannirukkom** (Dinesh's call). Inga safe, edhanaala-na row height exact multiple-la vizhaadhu, so **kadaisi row epavum paadhila veddupadum** — adhuve "innum keezha irukku"-nu solra signal.
  ⚠️ **Indha reasoning #8-ku transfer aagaadhu.** Anga 40+ course column valadhu pakkam odudhu, veddupatta row edhuvum illa — adhukku thaan `scrollbar-visible` irukku.

---

# 🚫 SECTION 8 — Naama DELIBERATE-a serkkaadhadhu

Idhu oru mukkiyamaana list. Yaaraavadhu *"idhu yen illa?"* nu kettaa, indha table.

| Enna | Yen illa |
|---|---|
| **Chart / graph** | Plot pannalaam-nu irukkura rendu figure-um — progression, completion — **oru term-ku oru thadava** thaan move aagum. 4 point-a vechu oru line varaiyaradhu **kittathatta onnume illaadha padam**. 8 status-a donut-la podradhu — client-oda sondha colour key-a, avanga spreadsheet-a vida **mosamaa** varaiyaradhu. Chart potta, adhu thaan indha page-la **space fill panna mattum irukkura mudhal item** aagidum. |
| **Progression rate** stat | Completion-oda serndhe move aagum. Rendum kaamichaa **oree vishayathai rendu thadava** sollradhu. |
| **Graduated this year** stat | September-la yaarum indha number-a vechu edhuvum pannamaataanga. Lagging number. |
| **Reinstated** stat | Exceptions-oda **subset**. Queue-la already actionable-a irukku. |
| **Total students** separate stat | Adhukku badhil `158 — of 175` nu **denominator-a active card-kulla** kondu vandhurukkom. Oru card kammi, meaning adhigam. |
| **Notification bell** | Page list rule: *"no bell icon with a badge"*. Internal alerting-ku **oru veedu** thaan — Needs Attention. |
| **Search bar** (Cohorts in flight-la) | **6 row.** Search-nnu irukkuradhu paakka mudiyaadha vishayathai thedradhukku — inga ellame already screen-la irukku. Mேlum header-la **global search (Ctrl/⌘K)** already irukku, adhu *"the single most common action in the app"*. Rendaavadhu search box adhukku competition. |
| **Filter** (Cohorts in flight-la) | 6 row-ku filter podradhu, filter illaadhadha vida **mosam** — list nееламa irukkura maadhiri oru thappaana feeling kudukkum. Table 10 row thaandina, **programme filter chips (RN/PN/Transition)** thaan sari — text search illa. Adhu Director yosikkura vidham. Aana client **Q4** (real course list + programme structure) answer varattum. |
| **Calendar icon** (Recent changes-la) | Ovvoru row-um already adhoda timestamp-a carry pannudhu — **aaru thadava**. Header-la oru calendar glyph adhe vishayathai **ezhaavadhu thadava, weak-aa** solradhu. Panel header-oda valadhu slot **action**-ukku (`All cohorts →` maadhiri); anga velai seyyaadha icon vechaa, andha slot-a nambaradhu kammi aagum. |

---

# 🎨 SECTION 9 — Screen-level UX / Design decisions

| Decision | Reasoning |
|---|---|
| **Queue mudhalla, counts kammiyaa** | Template order = 6 KPI card mele, actionable list keezha fold-ku appuram. Adhu *"counts thaan point"* nu solludhu. Illa: counts onnu rendaa thaan move aagum, aana queue thaan product-oda **onnе onnu** internal alerting channel. Weight-um width-um adhukku. |
| **Thanithani white card, oru periya sheet illa** | `AppShell` munnadi ovvoru page-aiyum **oru white card**-ukkulla wrap panniduchu — so ella screen-um "box-ukkulla box-ukkulla box" aayiduchu, edhu mukkiyam-nu solla idame illa. Ippo main area **transparent**, page adhoda sondha section-a **neradiyaa slate ground mela** vaikkudhu. Hierarchy-a **idaiveli (ground)** carry pannudhu, nested border illa. |
| **Gap: 24px vs 32px** | 24 = page frame, header-ku keezha adhoda sondha content, **serndhu irukkura pieces** (4 stat card, queue+feed). 32 = **rail** matha ellathukkum edhira *(rail vera axis-la irukkura vera object — pakkathula irukkura column-oda moodi illa)*, and **oru section mudinju adutha section aarambikkiradhu**. |
| **Layout width** | Queue `1fr`, feed `380px` fixed. 50/50 panna, queue-oda headline-gal ellame rendu line-a wrap aagum — timestamp-ku epavum thevaipadaadha idam kudukka. **Queue-oda row-gal vaakkiyam, vaakkiyathukku measure venum.** |
| **1280-ku keezha** | Ondru column-a stack aagum. 1024 read-only support (page list commitment). |
| **Ovvoru figure-um link** | *"A dashboard number nobody can verify is a number nobody trusts."* Indha numbers ACEN/ABN submission-ukkulla poidum. |
| **Hover = border + very light fill** | Stat card-la `surface-sunk` (slate-25, white-la irundhu 2 point). Check pannirukkom: rendaavadhu line **6.09:1** — AA-ku mela. *(Header-oda search field border-only hover edukkuradhu oru real contrast reason-ku — anga fill dark aagi placeholder 3.80:1-ku poyiduchu. Inga andha constraint kadikkala.)* |
| **Design system-la irundhu mattum** | Puthusaa oru colour-o size-o invent pannala. Naama use panna ella token-um `index.css`-la irukku, and **build aana CSS-la emit aaguthaanu grep panni verify pannirukkom** — Day 3-la `duration-*` onnume compile aagaama poduchu, adhe thappu thirumba varakoodaadhu. |

### Shell-la naama pannina rendu amendment (⚠️ #6 already sign-off aanadhu)

| Enna maarunchu | Yen |
|---|---|
| Shell gap **12px → 24px**, rail gap **32px** | 12px-la moonu card **oru slab-la seam potta maadhiri** theriyuchu — direction-oda mothap-porule adhu illa. Tracker ~56px width izhakkudhu (1440-la 4%-ku kammi). |
| **Content sheet remove** | Mele solla reason. Padding guarantee `AppShell`-la irundhu **`Panel` component**-ku poyiduchu. |
| **Rail toggle-oda teal ON state remove** | teal-100-la adhu warm sand user chip-kum cool grey search field-kum naduvula oru **mint chip** aa theriyuchu — 200px header-la **moonu fill, moonu temperature**. Ippo `surface-alt` — user chip-oda **same fill**. Open-la light, closed-la dark: closed-la rail 68px unlabelled icons, so toggle thaan **onnе onnu affordance** — adhu theriyanum. Open-la 248px azure rail already state-a full volume-la solludhu. |

---

# 🔢 SECTION 10 — Numbers pass (#33-la thirumba varum)

**#7 order thappi design aachu.** Navigation-la idhu position 7, aana idhoda vela **#9 to #33 screens-ku drill through** panradhu — andha screens edhuvume illa.

Roadmap-la agree pannadhu:
> *Structure ippo → numbers #33 Report Filters & Export mudinjadhukku appuram.*

**#33-la thirumba vandhu enna panna:**
1. Real metric set-a confirm panna (ippo irukkura 4 correct-aa?)
2. Ovvoru figure-oda **destination-a wire panna** — ippo 2 figure `#/reports`-ku suttudhu, adhu innum design aagala
3. Demo data-va real query-la maathra
4. `demoData.js`-oda mela irukkura warning-a remove panna

---

# 🔴 SECTION 11 — Open Questions / PM & Schema Dependencies

> **Idhu ellame backend/schema gap. Naama design panna Dashboard flow-o UI-o thappu illa.**
> Ovvondrum: **enna missing** · **yen venum** · **edhu affect aagudhu** · **yaarukitta confirm panna**

---

## 🔴 1. `census_date` — schema-la ILLA

| | |
|---|---|
| **Enna missing** | `COHORT_SEMESTERS`-la `start_date`, `end_date` mattum irukku. **`census_date` field-e illa.** First day of classes-um illa. |
| **Yen venum** | Rendu regulator-um **vera vera moment-la** headcount edukkuraanga — ABN *first day of classes*-la, ACEN *census date*-la. Idha real data-va store pannaalе thaan, **antha rendu number-aiyum thirumba prove panna mudiyum.** |
| **Edhu affect aagudhu** | Dashboard: stat 2.1-oda *"of 175 at census"* · stat 2.4 completion rate-oda **denominator**. Vera: **#28 Cohort Completion**, **#29 Graduation Rates**, **#32 Enrolment As-At-Date**, **#46 Semester Requirements Editor** (inga thaan capture aaganum), **ACEN + ABN reports rendum**. |
| **Confirm panna** | **PM** — `COHORT_SEMESTERS`-la `census_date` (+ first day of classes) serkka mudiyuma? |
| **Status** | ⚠️ Already flag pannachu (roadmap-oda "three data requirements", #2). Reply illa. |

---

## 🔴 2. `cohort_status` enum values — theriyaadhu

| | |
|---|---|
| **Enna missing** | `STUDENT_COHORT_ENROLLMENTS.current_status` and `STUDENT_STATUS_HISTORY.previous_status`/`new_status` — moonum `cohort_status` enum type. **ER diagram-la enum-oda values kaamikkala.** `STUDENT_COURSE_GRADES.course_status`-um adhе. |
| **Yen venum** | Client-oda **8 status colours** indha enum mela map aaganum. Values theriyaama, "exception" nu edhu-nu define panna mudiyaadhu. |
| **Edhu affect aagudhu** | Dashboard: stat 2.3 *In exception* · Cohorts table-oda **Exceptions column** · Needs Attention row 2 · Recent Changes-la ovvoru dot-oda colour. Vera: **#8 Tracker** (ovvoru cell-um), **#18 Status Change Drawer** (12 events), **#60** (statuses editable-aa vekkaradhu). |
| **Confirm panna** | **PM** — `cohort_status` and `course_status`-oda allowed values enna? |
| **Extra** | ⚠️ `cohort_status` **Postgres enum**-a irundha, **#60 statuses-a editable-a vekka mudiyaadhu**, and requirement 19-oda white-label goal-kum conflict. |
| **Status** | ⚠️ Already flag pannachu. Reply illa. |

---

## 🔴 3. Incomplete deadline date — schema-la ILLA *(2026-09-04-la kandupidichadhu)*

| | |
|---|---|
| **Enna missing** | `STUDENT_COURSE_GRADES`-la `grade_value`, `course_status`, `updated_by`, `updated_at` mattum. **Incomplete eppo expire aagum-nu solra date field-e illa.** |
| **Yen venum** | Client docs-la **~30-day Incomplete deadline** pathi irukku, and page list-la D2 explicit-a *"unresolved Incompletes **approaching their deadline**"* nu kekkudhu. |
| **Edhu affect aagudhu** | **Needs Attention-oda mudhal row** — *"5 Incomplete grades are still unresolved · earliest Sep 18"*. Idhu screen-la **mikka prominent-aana vishayam**, and ippo **compute panna mudiyaadhu.** Vera: **#8 Tracker** (Incomplete cell), **#18**. |
| **Confirm panna** | **PM** — `STUDENT_COURSE_GRADES`-la `incomplete_deadline` (or `resolve_by`) date serkka mudiyuma? **Client** — deadline evlo naal, and adhu grade podra dhinathula irundhaa illa semester end-la irundhaa? |
| **Status** | 🆕 **Innum flag pannala.** PM-kitta poganum. |

---

## 🔴 4. Sites — table-e ILLA *(2026-09-04-la kandupidichadhu)*

| | |
|---|---|
| **Enna missing** | Schema-la **10 table** irukku — `SITES` table **illave illa**. `COHORTS`-la `site_id` FK-um illa. |
| **Yen venum** | **Martin** and **Bibb** — idhu client-oda **real** data, avanga sondha model-la irukku. **ABN**-ku ovvoru site-kum **name, address, administrator, student count** kudukkanum. |
| **Edhu affect aagudhu** | Dashboard: **Cohorts in Flight-oda Site column** (ippo demo data mattum). Vera — idhu perisu: **#49 Sites List**, **#50 Add/Edit Site** — **rendum Phase 1 screens**, aana pinnadi data-ve illa. **ABN report** modules. Client Q5 (*"PN a and PN b nu solradhu Martin/Bibb-aa?"*) innum answer varala. |
| **Confirm panna** | **PM** — `SITES` table + `COHORTS.site_id` (illa enrolment-la site) serkkanum. **Client Q5** answer-um venum. |
| **Status** | 🆕 **Innum flag pannala. Idhu Dashboard-a vida munnadiye #49/#50-la adikkum.** |

---

## 🔴 5. Planned reinstatement — data home ILLA *(2026-09-04-la kandupidichadhu)*

| | |
|---|---|
| **Enna missing** | Schema-la **future intent**-a store panra concept illa. `STUDENT_STATUS_HISTORY`-la `effective_date` irukku — so **future-dated row** podalaam-nu theriyudhu, aana adhu **allowed-aa nu edhuvum sollala**, and "planned" nu oru state-um illa. |
| **Yen venum** | D2 explicit-a kekkudhu: *"**planned reinstatements** for next term"*. Betty-oda answer-la reinstatement innum complex — student **munnadi semesters-a test panni thaandanum**, illaati programme-e restart. So "planned" nu oru real intermediate state irukku. |
| **Edhu affect aagudhu** | **Needs Attention row 3**. Vera: **#18 Status Change Drawer → Reinstate** (SC10 flow). |
| **Confirm panna** | **PM** — `STUDENT_STATUS_HISTORY`-la future `effective_date` allowed-aa? Illa `planned_status` nu thani field venuma? **Client Q7** (testing-through process) answer-um idhoda serndhadhu. |
| **Status** | 🆕 **Innum flag pannala.** |

---

## 🟡 6. NCLEX Licensure — client confirmation pending

| | |
|---|---|
| **Enna missing** | Graduating cohort-ku **tested count** + **passed count** + computed pass rate. Schema-la edhuvum illa. |
| **Yen venum** | Client-oda *Program Data Excel*-la indha moonu line **ovvoru graduating cohort-kum irukku, values mattum காலியா irukku**. Andha workbook-oda sondha conclusion: *"Licensure tracking belongs inside Easy Cohort's scope… a system that PROMPTS for it would deliver real value."* **Kaali cells thaan problem — adhu scope-ku veliya-nu artham illa.** |
| **Edhu affect aagudhu** | **Needs Attention row 5** (*"2 graduated cohorts missing NCLEX licensure figures"*). Capture aagura idam: **#10 Cohort Detail** (cohort graduate aana pinnadi). |
| **Confirm panna** | ~~Client — Q13~~ ✅ **BADHIL VANDHUDUCHU 2026-09-09 — A.** Number **Board-la irundhu** varudhu: **monthly** report yaar test panninaanga, **January annual** report yaar **mudhal attempt-la** pass aanaanga. |
| **Ippo enna nilai** | ✅ **Flag neekkiyaachu.** Row ippo `licensure.js`-la irundhu **derive** aagudhu — ella graduated cohort-um figure vandha pinnadi row **thaana poidum**. Idhu oruthane queue item, thaana mudiyum. |
| ⚠️ **Badhil kelvi-ya vida periusu** | ACEN-ku pogura number **first-time** pass rate. Rendu number illa, **moonu**: `sat` · `confirmed` · `passedFirst`. Rate = `passedFirst / confirmed`. `licensure.js` paakka. |

---

## 🟡 7. `STUDENT_COURSE_GRADES` overwrite aagudhu

| | |
|---|---|
| **Enna problem** | Table-oda structure **oru attempt-a mattum** hold pannum. Repeat attempt store panna mudiyaadhu. |
| **Yen venum** | Client docs explicit: *"the audit trail must handle a corrected grade without erasing the original."* Namma page list: *"repeat attempts side by side rather than overwriting."* |
| **Edhu affect aagudhu** | Dashboard-a **neradiyaa** affect pannala. Aana **#8 Tracker cell**, **#16 Student Profile grades tab** — rendum idhoda thaan nikkudhu. Roadmap-oda **requirement #1**. |
| **Confirm panna** | **PM** — attempt number / superseded flag serkka mudiyuma? |
| **Status** | ⚠️ Already flag pannachu. Reply illa. |

---

## ℹ️ 8. Recent Changes = rendu table union *(gap illa, dev-ku info)*

Developer-ku theriyanum: indha feed **oru table select illa**.

| Event type | Table |
|---|---|
| Status changes (Withdrew, Reinstated, Opted out…) | `STUDENT_STATUS_HISTORY` |
| Grade events (*Incomplete recorded*, *Unsuccessful · NUR 221*) | `STUDENT_COURSE_GRADES` (`updated_at`, `updated_by`) |

Rendaiyum **UNION** panni, `updated_at` / `effective_date` descending-la sort pannanum.

---

## 📌 Summary — PM-kitta ketka vendiyadhu

| # | Item | Status |
|---|---|---|
| 1 | `census_date` + first day of classes | ⚠️ Flagged, reply illa |
| 2 | `cohort_status` / `course_status` enum values | ⚠️ Flagged, reply illa |
| 3 | **Incomplete deadline date field** | 🆕 Puthusu |
| 4 | **`SITES` table + `COHORTS.site_id`** | 🆕 Puthusu — #49/#50 block aagum |
| 5 | **Planned reinstatement — future-dated status?** | 🆕 Puthusu |
| 7 | `STUDENT_COURSE_GRADES` overwrite | ⚠️ Flagged, reply illa |

## 📌 Summary — client-kitta ketka vendiyadhu

| # | Item | Status |
|---|---|---|
| Q5 | PN a / PN b = Martin / Bibb-aa? | ⏳ Pending — item 4-oda serndhadhu |
| Q7 | Reinstatement testing-through process | ⏳ Pending — item 5-oda serndhadhu |
| Q13 | NCLEX licensure counts venuma? | ✅ **A — 2026-09-09.** Build aachu, gate poidichu |
| Q20 🆕 | Rendu course withdrawal — warn pannanumaa? | ✅ **A — 2026-09-09.** Pudhu queue row, "as soon as" |

---

*Ezhudhinadhu: 2026-09-04 · Design #7 mudinja pinnadi, sign-off-ku munnadi.*
*Design maarina, **indha file-um maathanum** — illaati rendu naal kazhichu idhu poi sollum.*
