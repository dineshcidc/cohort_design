# 👤 Students Module (Screens #15–#18) — Flow & Page Explanation

> **Date:** 2026-09-08 (Day 7) · **Status:** 🎨 Flow contract — **design-ku munnadi ezhudhinadhu**
>
> ⚠️ Indha folder-oda rule *"design pannitta pinnadi ezhudhu"* nu solludhu.
> **Students-um Cohorts pola விதிவிலக்கு**, adhe kaaranathula: #18-la **pannirendu
> event** irukku, and ovvondrum student-oda **record-aiyum, avanga cohort-oda
> number-aiyum** onnaa maathudhu. Antha 12-um serndhu oru **lifecycle**. Oru
> screen-a thaniyaa design panna mudiyaadhu — flow-a mudhalla mudikkanum.
>
> | | |
> |---|---|
> | **#15 Students List** | ✅ Build aachu 2026-09-07 |
> | **#16 Student Profile** | ⏭️ Ippo idhu |
> | **#17 Add / Edit Student** | ✅ Build aachu 2026-09-08 |
> | **#18 Status Change** | ✅ Build aachu 2026-09-08 — **DRAWER illa, PAGE** |

---

# 0 · MUDHALLA THERIYANUM — moonu vaarthai, moonu vera vishayam

Cohorts-la *progression vs completion* kalakkaradhu periya thappu-nu paathom.
Students-la antha idathula **veera moonu vaarthai** irukku, and rendum kalanthaa
student-oda history-е thappaa போidum.

| Vaarthai | Enna | Maarumaa? |
|---|---|---|
| **`status`** | Student-oda **ippo nilai** — active · incomplete · nursing · withdrew … | ✅ Adikkadi maarum |
| **`membership`** | Antha cohort-ku **eppadi vandhaar** — original illa reinstated | ❌ **Eppovum maaraadhu** |
| **`event`** | Oru **naaLil nadandha vishayam** — timeline-la oru varisai | ❌ Ezhudhina pinnadi maaraadhu |

> ⚠️ **Dana Whitfield case-a marakka koodaadhu** (Day 6-la kandupidichadhu).
> Feed-la `status: "reinstated"` = **event**. Roster-la
> `membership: "reinstated"` + `status: "active"` = **ippo nilai**.
> **Rendum correct.** Oru per reinstate aagi, ippo nalla irukkaar.

## Moonu cohort, oru student

Idhu thaan indha module-oda **இதயம்**, and Client **Q15 + Q16** (2026-09-08)
rendum idha uruthi pannuchu:

| | Enna | Yen venum |
|---|---|---|
| **Original cohort** | Edhula **mudhalla** serndhaaro | **Completion rate idhukku thaan** (Q16 = A) |
| **Current cohort** | **Ippo** edhula irukkaaro | Roster · advance · innaikku yaar enga |
| **Graduating cohort** | Edhoda **mudichaaro** | Graduation date · antha cohort-oda ceremony |

Betty-oda sonna vaarthai:

> *"Students who reinstate are typically lost in the count because **no one
> really goes back to see where they started** and with which cohort they belong
> to for completion rates. I believe that the platform you are building will
> help eliminate that issue."*

👉 **Adhu #16-oda Timeline tab-oda velai.** Client-е namma-kitta sonnaanga —
idhu namma yosichadhu illa.

---

# 1 · YEN INDHA MODULE IRUKKU

Cohorts **kootam** pathi. Students **oru per** pathi.

| Kelvi | Endha screen |
|---|---|
| *"Indha peru enga irukkaanga?"* | #15 → #16 |
| *"Ivanga **eppadi** inga vandhaanga?"* | **#16 Timeline** 🔥 |
| *"Ivanga enna course pass pannaanga?"* | #16 Course & Grade |
| *"Pudhu student-a sеrkkanum"* | #17 |
| *"Ivangalukku **onnu nadandhirukku** — pathivu pannanum"* | **#18** |

⚠️ **#65 Audit Log defer aachu.** So **#16 Timeline thaan** indha app-la history
theriyura **ottha idam**. Adhu oru tab illa — adhu **module-oda kaaranam**.

---

# 2 · STUDENT LIFECYCLE — muzhu flow

```
   ADMIT (#17)
      │
      ▼
   NO COHORT  ──────────────┐
      │                     │
      ▼                     │
   COHORT-LA SERTHAL (#14)  │
      │                     │
      ▼                     │
   ┌──── ACTIVE ────┐       │
   │       │        │       │
   │       ▼        │       │
   │   EXCEPTION (#18)      │
   │   nursing · academic   │
   │   incomplete · withdrawing
   │       │        │       │
   │       ├────────┴───► VELIYE POITAANGA
   │       │              withdrew · optedtemp · optedperm
   │       │                     │
   │       ▼                     │
   │   ADVANCE (#12)             │  ⏱ 1 varusham uLLe
   │       │                     │
   │       ▼                     ▼
   └──► GRADUATE (#13)  ◄─── REINSTATE (#18)
                                 │
                     ⚠️ Mudhal semester-la fail
                        aanaa reinstate ILLA —
                        pudhu student-aa apply
                        pannanum (handbook)
```

**Mukkiyam:** veLiyе poravanga **azhikkappadaraadhu**. Roster-la irundhu
neekkaradhu illa — `status` maarudhu, `membership` adhe. Adhu thaan
*"never lose history"*.

---

# 3 · ENNA PAGE-ELLAAM IRUKKU

| # | Screen | Vagai | Nilai |
|---|---|---|---|
| 🅓 | Student identity chip | Shared primitive | ✅ Aachu |
| **15** | Students List | Page | ✅ **Build aachu** |
| **16** | Student Profile | Page + 3 tab | ✅ **Build aachu** |
| **17** | Add / Edit Student | **PAGE** (S1) | ✅ **Build aachu** |
| **18** | Status Change | **PAGE** — drawer illa | ✅ **Build aachu** |

---

# 📄 SCREEN #15 — Students List ✅ Designed

**Build aachu 2026-09-07.** 251 student · **anju lens** · search **name AND id** ·
naalu filter chip · D4 table pattern.

⚠️ **Ippo oru dead-end irukku** — row click pannaa `#/students`-ku thirumbudhu.
**#16 mudinjaa antha link correct aagum.** Adhu thaan #16-oda mudhal velai.

Anju lens: `Active · In exception · Graduated · No cohort · All`. *(`All` Day 7-la poidichu; naalaavadhu lens `Not studying` nu peyar maariduchu 2026-09-11.)*
Kadaisi lens **subtraction-la** define aagudhu, so **gap varave mudiyaadhu** —
Day 6-la rendu per (Georgia, Perpetua) ella lens-laiyum vizhundhadhaala.

---

# 📄 SCREEN #16 — Student Profile 🔥 *(design pannalaam)*

## Enna irukku

**Identity header strip** — name · ID · programme · **current cohort** · status.
Header ella tab-laiyum irukkum (#10 pola).

| Tab | Enna | Nilai |
|---|---|---|
| **Overview** | Details · current position · expected vs actual completion date · notes | ✅ |
| **Timeline & Cohort History** 🔥 | **Muzhu dated payanam.** Original · current · graduating cohort **link** aagi | ✅ **Idhu thaan main** |
| **Course & Grade Progress** | Semester vaariyaa 14 course · repeat attempt **pakkathula** · letter grade | ✅ **Ippo unblock aachu** |
| ~~Post-Graduation Outcomes~~ | Licensure · employment follow-up | ⏸️ #19–24-oda defer |

## Yen Timeline periyadhu

#65 defer aana pinnadi, **history theriyura ottha idam idhu**. Adhoda Betty-е
sonnaanga *"no one really goes back to see where they started"*. So Timeline
oru log illa — adhu **client-oda mudhal problem-ku badhil**.

## 🆕 Course & Grade tab — ippo build panna mudiyum

Course list **2026-09-08-la vandhuduchu**
([`../Courses/COURSES.md`](../Courses/COURSES.md)):

| | |
|---|---|
| **Course** | **14** (ADN) · 10 (PN) · 11 (Mobility) — page list *"40+"* nu sonnadhu **thappu** |
| **Nursing vs academic** | **`NUR` prefix** — guess illa, source irukku |
| **Cell** | Letter grade (Q1) · fail-na **red row** (Q1) · mobility-ku **asterisk** (Q2) |
| **Repeat** | Pazhaya grade **replace** aagum, aana **rendu attempt-um theriyanum** (Q3) |
| **Pass mark** | Nursing **75%** · academic **70%** — client handbook |

---

## ✅ Tab 1 Overview — BUILD AACHU (2026-09-08)

⚠️ **Mudhal pass wireframe pola irundhadhu.** Dinesh sonnaar — sari.
Content correct, aana **presentation-la ella panel-um ottha weight**, ottha
grey title bar, ottha padding. So **hero-е footnote pola** theriyuchu.

**Sari panna vazhi: client edha already pugazhnthaaro adha paakkaradhu** —
#7-oda stat card (*“pristine”* nu sonnaanga). Adhu enna panradhu, namma
pannalai:

| # | Maatram |
|---|---|
| **1** | **Grey title bar poidhu.** Heading-oda pakkathula **tinted icon badge**. Indha system-la panel-a *designed* pola kaamikkura **ottha device** adhu thaan |
| **2** | **Hero periyasu aachu** — node 14px → **24px**, node-ukkuLLe **number**, vertical room **rendu madangu**, and connector **fill aagi progress kaamikkudhu** |
| **3** | **Weight ippo ottha maadhiri illa** — journey-ku mattum **azure ground**, detail card **amaidhi**. Kannu **mudhalla enga vizhanum-nu** theriyudhu |
| **4** | 🆕 **Monogram** — student-oda initials, azure circle-la. Person-oda page **text label-la aarambichaa** adhu database row. ⚠️ **Ellarukkum ottha tint** — name-a hash panni colour koduthaa, amber-la vandha student **problem irukkura maadhiri** theriyum. Indha app-la **colour-ku artham irukku** |
| **5** | Header stat **naalu → moonu**. “Cohort” peyar-oda keezhe **already** irundhadhu |

**Ella state-um test aachu** — active · reinstated · naalu exception · withdrew ·
opted out · graduated · graduated+reinstated · unassigned · unknown id.
**11 state, ellaam render aagudhu.**

🪤 **Render pass-la oru defect kandupidichadhu:** veLiyе pona student-oda
**kadaisi semester `done` nu** kaamichadhu — **fill aana node** = *credit
earned* nu reader padippaar. Aana antha term **mudikkave illa**. Ippo adhu
`left` nu **thani state**, withdrew colour-la.

---
## ✅ Tab 2 Timeline & Tab 3 Course & Grade — BUILD AACHU (2026-09-08)

### Tab 2 — chapter, feed illa 🔥

Timeline-nu sonnaa ellarum **oru vertical line, date order-la dot** nu
pannuvaanga. Mudhalla adhe thaan nenachen — **thappu**, and kaaranam theliva:

> Flat feed **eppo** nadandhudhu-nu kaappaathum, aana **endha cohort-la**
> nadandhudhu-nu **tholachidum** — adhu thaan client innaikku tholakkuradhu.

So **cohort thaan spine**, event ellaam adhukkuLLe. Ovvoru cohort-um oru
**chapter** (thani card), and rendu chapter naduvula **seam** varaiyarom.
Reinstated student-ku antha seam thaan **yaarum ippo varaikkum paakka
mudiyaadha** vishayam.

**Moonu role badge:** `ORIGINAL` · `CURRENT` · `GRADUATING`. Niraya student-ku
**oru cohort-e moonu role-um** vachirukkum — appo oru header, rendu badge,
screen amaidhiyaa irukkum. Adhu sari: **niraya per-oda history simple**, adha
complicated-aa kaamikka koodaadhu.

### 🎨 Tree-oda colour — Dinesh-oda call (moonu thadava kettaar)

| Nilai | Enna |
|---|---|
| **Completed** | Pachai + **tick** |
| **In progress** | Manjal + **clock** + ring |
| **Problem** | **Client-oda status colour** — maaraadhu |
| **Graduated** | Pachai + tick |

⚠️ Pachai `optedperm`-ku, manjal `withdrew`-ku **already irukku**. Adha rendu
thadava sonnen; Dinesh mudivu pannaar, so `--color-step-*` nu **thani token**
potten, and **antha collision-a token comment-la ezhudhiyaachu**. Moonu
vishayam idha kaappaathudhu:

1. Ovvoru node-kum **icon** irukku — shape mudhalla padikkum
2. Ovvoru node-oda pakkathula **title ezhudhi** irukku
3. **Status colour-e jeyikkum** — Incomplete-ku client-oda blue thaan, ring
   mattum “ippo idhu” nu sollum

> ⚠️ **Indha rendu colour-a Timeline-ku veliye use pannakoodaadhu.** #8-oda
> grid pola chip niraya irukkura idathula label illa, appo collision **nija**
> aagidum. Anga **status token mattum**.

### Tab 3 — course list vandha pinnadi

`courses.js` — client-oda curriculum, COURSES.md-la cross-check pannitu
ezhudhinadhu. **Grid illa, list** — #8 thaan grid (niraya student × 14 column).
Idhu **oru student**, so **semester vaariyaa** group.

| | |
|---|---|
| **Cell** | Letter grade (Q1) · fail-na **row muzhusum sivappu** (Q1) |
| **Pass mark** | Ovvoru row-um **thanoda mark** kaamikkum — nursing 75%, academic 70%. Ottha letter, **ottha saadhanai illa** |
| **Repeat** | Pazhaya attempt **pakkathula strike-oda** (Q3) — click-ku pinnadi illa |
| **Mobility** | NUR 209-ku munnadi kondu vandha course **thani-yaa** (Q2) |
| **Dosage 85%** | **Screen-la sollirukkom** — course illa, so row illa. Q4 client-kitta |

### 🪤 Tab 3 kandupidicha DEFECT — **ezhu course name thappu**

Student-oda note-a **curriculum-oda pakkathula** vacha mudhal screen idhu.
Antha note ellaam **maasangalukku munnadi** ezhudhinadhu — course list
varadhukku munnadi. So:

| Thappu | Enna |
|---|---|
| **NUR 203 · NUR 204 · NUR 210** | 🔴 **Indha course-e kidaiyaadhu.** College-la **pathinanju** course thaan irukku |
| BIO 201 → PN sem 3 | Real course, **thappaana semester** |
| NUR 209 → TR sem 2 | Real course, **thappaana semester** |
| NUR 114 → RN sem 2 | Real course, **thappaana semester** |

**Pathula ezhu thappu.** Sari-yaa irundha moonum **adhe maadhiri** thaan
theriyudhu — so **script** vachu check pannachu, kannaala illa.

🪤 Adhoda `PRIOR_ATTEMPTS`-la oru **id yaarukkum illa** (`264220`).
**Sethha demo data** — test aana maadhiri theriyum, aana test aagave illa.
Ippo test antha id-aiyum check pannudhu.

> 💡 **Adhே pattern, moonaavadhu thadava:** rendu vishayathai **mudhal
> thadavaiyaa onnaa** kaamikkura screen thaan defect-a kandupidikkum.
> #15 duplicate student, #10 Progress census mismatch, **#16 grade tab
> course name.**

---
# 📄 SCREEN #17 — Add / Edit Student *(PAGE)* ✅ Designed

**S1-la modal illa, PAGE nu decide aachu** — #11 pola, adhе kaaranathula:
administrative field niraya irukku, and modal-la niramba vechaa scroll aagum.

Field: student number / A number · name · programme, track, site ·
cohort, start term · administrative field.

⚠️ **Cohort optional-aa irukkanum.** Client Q8: *"start fresh"* — admit aana
udane cohort irukkaadhu. #15-oda `Not studying` lens-la **ettu per** ippove
irukkaanga.

---

# 📄 SCREEN #18 — Status Change ✅ Designed *(DRAWER illa — PAGE)*

**Oru shell, pannirendu event.** `Drawer` primitive #14-la irundhu irundhadhu — aana idhu **page** aana pinnadi adhukku consumer illaama poachu, **2026-09-11-la delete pannaachu**.

## Ovvoru event-kum kandippaa venum

| | Yen |
|---|---|
| **Student** | Yaaru |
| **Event type** | Enna nadandhadhu |
| **Effective date** ⚠️ | **Eppovum venum.** Naal illaama timeline illa |
| **Reason / note** ⚠️ | **Eppovum venum.** Client-oda worksheet-la free-text note irukku |
| **Impact preview** | Idhu student-oda timeline-aiyum, **cohort-oda number-aiyum** enna pannum |

## Antha 12 event — moonu koottam

| Koottam | Event |
|---|---|
| **📝 Grade** | Mark Unsuccessful — nursing · Mark Unsuccessful — academic · Record Incomplete *(deadline-oda)* · **Resolve Incomplete** · Grade Appeal outcome |
| **🚪 VeLiyе** | Start Withdrawal · Complete Withdrawal · Opt Out Temporary *(return term-oda)* · Opt Out Permanent |
| **🔄 Nagardhal** | **Reinstate** *(adhе illa vera cohort)* · Transfer Cohort · Graduate Student |

## ⚠️ Rendu event-ku innum client badhil kaathirukku

| Event | Kaathirukkura kelvi |
|---|---|
| **Resolve Incomplete** | **Q1** (2026-09-08 batch) — resolve aana pinnadi mudinja term-oda `Ended` **restate** aagumaa, illa adutha term-oda `Started`-la serumaa? |
| **Reinstate** | **Q6** — eligibility illaadhavanga-va **block** pannanuma, illa **warn** mattum pannanuma? |

Rendum **design-a block pannala** — drawer-oda shape rendukkum ondrе.

---

# 🆔 SECTION 4 — Identity problem *(Cohorts-la irundhu paadam)*

Day 6-la #15 build panna podhu **naalu defect** kandupidichom, and ellaam
**onnе pattern**:

> 💡 Oru screen **thaniyaa** paakkumbodhu correct-aa theriyum. **Ellaathaiyum
> onnaa** paakkura mudhal screen antha thappa kandupidikkum.

#15 thaan **ella 251 per-aiyum** onnaa list panna mudhal screen — appo thaan
`Ferdinand Achebe` **onbadhu cohort-la** irukkaar-nu theriyudhu.

⚠️ **#16 adhe pola oru pudhu konam** — **oru student-oda muzhu vaazhkkai**
mudhal thadavaiyaa oru edathula. Antha konam **pudhu defect** kandupidikkum.
So #16 mudinja pinnadi **reconcile pannanum**:

| Check | Edhukku |
|---|---|
| Timeline-oda event, roster-oda `status`-oda match aagudhaa? | Rendum vera edathula irundhu varudhu |
| Reinstated student-oda **original cohort** irukkaa? | Q16-oda muzhu aadhaaram |
| Grade tab-oda course, `COURSES.md`-oda match aagudhaa? | 14 course, kammiyum illa adhigamum illa |

---

# 🚫 SECTION 5 — DELIBERATE-a serkkaadhadhu

| Enna | Yen |
|---|---|
| **Post-Graduation Outcomes tab** | #19–24-oda defer aachu (2026-09-03) |
| **Audit log / "view all history"** | #65 defer. Timeline thaan adhu |
| **Bulk edit** | Bulk transition **cohort-oda velai** (#12/#13/#14). Students **oru per** |
| **Student delete** | *"Never lose history."* Status maarum, record **azhiyaadhu** |

---

# 📌 SECTION 6 — DECIDE PANNANUM (S1–S6)

> D1–D4 Cohorts-ku eppadi irundhadho, adhe pola. **Build-ku munnadi settle.**

| # | Kelvi | Namma nilai |
|---|---|---|
| **S1** | #17 modal-aa PAGE-aa? | ✅ **PAGE** — decide aachu 2026-09-07 |
| **S2** | Route enna? | ✅ **MUDINJUDUCHU 2026-09-08** — `#/students/<id>[/<tab>]`, #10 pola. Router-um sari pannachu, keezhe paakka |
| **S3** | #16-la ettana tab? | **Moonu** — Post-graduation defer |
| **S4** | #18 event **eppadi thaerivu** aagum? | Drawer-la dropdown **illa** — entry point event-a **set** pannum. Illaati "Withdraw" thirandhu "Graduate"-aa maathiduvaanga |
| **S5** | Timeline-la **cohort-oda event-um** varumaa? | Varanum-nu ninaikkiren — *"Advanced to Sem 3 with 0527 RN"* adhu student-oda payanam thaan. Confirm venum |
| **S6** | Header-la **endha cohort**? | **Current** — graduate aayitaa **graduating**. Migudhi Timeline-la |

---

# 🧭 SECTION 6b — S2 ROUTER MUDIVU (2026-09-08)

`App.jsx`-la rendu naaLaa oru note irundhadhu:

> *"a fourth hand-parsed path is the point at which this stops being cheaper
> than a dependency."*

#16-ku route podumbodhu **aaraavadhu** aagum. So mudivu edukka vேndiya neram.

## Mudivu: **react-router illa. Route TABLE.**

Antha note **thappaana fix**-a sonnadhu. Nijamaana problem *matching* illa —
**order**. Pazhaya code-la `if` chain irundhadhu, and mele oru comment:

> ⚠️ ORDER MATTERS HERE. Literal segments first, wildcards after.

**Comment-aala kaappaathura vidhi**, yaaraavadhu file-a organise pannura varaikkum
mattum thaan velai seiyum. `/cohorts/:id`-a `/cohorts/new`-ku mela vachaa —
**sathame varaadhu**. App `"new"`-a cohort id-aa padichu *"that cohort could not
be found"* nu kaamikkum. Adhu **routing bug**, aana **data bug** pola theriyum.

## Yen dependency illa

| # | Kaaranam |
|---|---|
| **1** | Idhu **design prototype**. Production-la endha router-nu **dev team** mudivu pannanum. Inga onnu ship pannaa, **avanga saarbaa naama mudivu** panra maadhiri |
| **2** | `createHashRouter` + `RouterProvider` + route object — adhu `router.js`-a vida **jaasthi wiring**. Adhukku badhilaa loader · nested outlet · `<Link>` · navigation blocking kidaikkum — **onnu koodа namma use pannala** |
| **3** | Hash routing **irukkanum** — prototype filesystem-la thirakkappadum, and `vite preview`-la path route refresh-la 404 aagum |

## Enna panninom

`src/router.js` — **naappadhu line**. Route ippo oru **list**, and
**specificity-la sort** aagi match aagudhu:

```
/cohorts/new        2 literal  ─┐ mudhalla
/cohorts/:id/edit   2 literal  ─┘
/cohorts/:id        1 literal  ─── apparam
```

👉 **Order ippo oru vidhi illa — adhu code-oda uruthi.** Table-la eppadi
ezhudhinaalum sari.

**Test:** 17 case — ella cohort route, student route (#16 sernthu), and
*"match aaga koodaadhu"* case naalu. **Ellaam pass.** Antha **trap-um** test
pannachu: wildcard-a mela vachu `/cohorts/new` correct-aa match aagudhaa nu.

**Rendu bonus:** ovvoru route-um **thanoda shell section**-a sollum, so
`<AppShell activeId="cohorts">` **anju thadava illa, oru thadava**. And ettu
nav section **special case illa** — adhuvum adhe table-la oru row.

---

# 🔴 SECTION 7 — OPEN QUESTIONS / PM & SCHEMA DEPENDENCIES

| # | Vishayam | Yaar | Block pannudhaa? |
|---|---|---|---|
| 1 | **`student_events` table** — 12 event-um oru table-la? `effective_date`, `reason`, `actor` venum | **PM** | ⚠️ **#18-a thoduthu.** Demo data-la naame vekkalaam, aana schema-la illa |
| 2 | **`original_cohort_id`** student record-la irukkaa? | **PM** | 🔴 **Q16-ku idhu kandippaa venum.** Illaati completion rate compute aagaadhu |
| 3 | **Course / grade table** | **PM** | ⚠️ #16-oda 3-vadhu tab |
| 4 | **Reinstatement eligibility** — block illa warn | **Client (Q6)** | ❌ Illa — warn default |
| 5 | **Resolve Incomplete** — restate illa carry-forward | **Client (Q1)** | ❌ Illa — event shape ondrе |
| 6 | **Rendu withdrawal rule** — platform paakkanuma? | **Client (Q5)** | ❌ Illa — Timeline-la mattum theriyum |

---

## ✅ #17 and #18 — BUILD AACHU (2026-09-08)

### #17 Add / Edit Student

**Moonu vishayam indha form pannave vidaadhu:**

| # | Enna | Yen |
|---|---|---|
| **1** | **Duplicate student number** | Rendu student `274100`-a share panninaanga, #15 kandupidichadhu. Adhu **data** bug; inga adhu **data-entry** bug, and adha thadukka **type panra neram** thaan idam |
| **2** | **Cohort-a contradict panradhu** | Programme · track · site · sitting ellaam **cohort-oda fact**. Cohort select pannaa **derive** aagum, control illa. RN student-a PN cohort-la serkka mudiyaadhu |
| **3** | **Surname-a tholaikkiradhu** | Name **rendu field**. Ella list-um surname-la sort aagudhu, and `StudentIdentity` ippo kadaisi word-a surname-nu **oohikkudhu** |

**Cohort optional** — Client Q8 (*"start fresh"*) go-live-la **ellarukkum** idhu
thaan nilai. Confirm dialog **before → after** kaamikkum, and **endha lens-la**
varuvaanga-nu sollum (*"will show under Active"*).

### #18 Status Change — **DRAWER illa, PAGE**

Page list *drawer* nu solludhu, and `Drawer` primitive #14-la irundhu
irundhadhu. **Maathachu** — kaaranam #11/#12/#13-oda adhe:

> Drawer oru **chinna vishayathukku**. Idhu chinnadhu illa: 12 event-la
> theriyanum, aindhu yen mudiyaadhu-nu padikkanum, event-oda form nirappanum,
> and **ACEN-ku pogura figure** irukkura impact preview paakkanum. Sheet-la
> choice mela scroll aagi poidum, impact keezhe.

**Ippo 4/8 master-detail:** pannirendu **idadhu pakkam nikkum**, form valadhu
pakkam nirambum.

| Design decision | |
|---|---|
| **Idadhu column thaan design** | 12 illa — **indha student-ku enna nadakka mudiyumo adhu**. Migudhi grey, **ovvondrukkum kaaranam**. Maraikkaradhu sulabam, aana **kaaranam solradhu vidhi-ya solli kudukkum** |
| **Valadhu column kaaliyaa aarambikkum** | Pre-select illa. **Undo illaadha screen-la romba aabathaana default** — already thernthedutha maadhiri theriyuradhu |
| **Confirm dialog** | **Before → after**, client-oda vaarthai-la. Pazhaya value **strike**, arrow, pudhu value |
| **Correct tab-ku land aagum** | `landsOn` — move/exit → **Timeline**, course vishayam → **Course & Grade**. **Overview-la edhuvume theriyaadhu**, so adhu edhukkum sari illa |
| **Timeline-la antha event varum** | `JUST RECORDED` marker-oda, **date order-la** (mudhalla illa — adhu Dinesh kandupidicha defect) |

⚠️ **Rendu event client-oda badhil kaathirukku** — Resolve Incomplete (Q1) and
Reinstate (Q6). **Rendum design-a block pannala.** Reinstate handbook-oda moonu
limit-a **warn** pannudhu, block pannala: Q6 badhil varum varaikkum **Director**
thaan exception mudivu pannuvaar.

---
*Ezhudhinadhu 2026-09-08 (Day 7), **design-ku munnadi**. Ovvoru screen design
aana pinnadi, andha section `✅ Designed`-aa maari real component + data details
nirambum.*
*Design maarina, **indha file-um andha naale maathanum.***
