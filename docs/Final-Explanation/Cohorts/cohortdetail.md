# 👥 Cohorts — Detail page (View page)

**Oru vari:** List-la oru batch row click pannaa varra page. **Andha oru batch-oda muzhu kadha** — yaar irukkaanga, epdi poyittu irukkaanga, adutha step enna.

📍 `#/cohorts/1226-rn` *(1226 ADN click pannaa)*

🔑 **Orey page, rendu roopam:**

| Batch | Page epdi |
|---|---|
| 🔄 **In progress** | *"Ippo enna nadakkudhu, adutha enna pannanum?"* — buttons irukku |
| 🎓 **Graduated** | *"Mudivu enna aachu?"* — result mattum, buttons illa |

---

# 🔄 PART A — In progress batch

Example: **1226 ADN · Traditional · Martin · p.m.** *(Dec 12-la graduate aagum)*

```
┌──────────────────────────────────────────────────────────────┐
│ ← All cohorts                                                │
│ 1226 ADN                  [+ Add students] [Graduate cohort] [⋯] │
│ Traditional · Martin · p.m.                                  │
├──────────────┬──────────────┬──────────────┬─────────────────┤
│ SEMESTER     │ ACTIVE       │ PROGRESSION  │ WITH EXCEPTIONS │
│ ▮▮▮▮▮ Sem 5  │ 31           │ 94%          │ 3               │
│ Graduate·Dec12│ of 34 census│              │ delayed, ...    │
├──────────────┴──────────────┴──────────────┴─────────────────┤
│  [ Overview ]  [ Roster 31 ]  [ Progress by semester ]        │
│   ... tab content ...                                        │
└──────────────────────────────────────────────────────────────┘
```

Page-la **3 part**: Header · 4 number strip · 3 tab

---

## 1. Header

- **← All cohorts** → list-ku thirumba
- Batch peru — **1226 ADN**, keezhe Traditional · Martin · p.m.
- **Right side buttons:**

| Button | Enna pannum |
|---|---|
| **+ Add students** | Indha batch-ku student serkka *(adutha file)* |
| **Graduate cohort** | Kadaisi semester-la mattum varum. Batch-a graduate pannu |
| **Advance to Sem N** | Matha semester-la idhu varum. Adutha semester-ku move |
| **⋯** | Edit cohort details · Open in Progression Tracker · Print roster |

👉 **Orey neram-la Graduate / Advance-la onnu thaan theriyum.** 1226 ADN Sem 5 (last) → **Graduate**. 0527 ADN Sem 4 → **Advance to Sem 5**.

---

## 2. Four number strip

| Box | 1226 ADN | Artham |
|---|---|---|
| **Semester** | ▮▮▮▮▮ Semester 5 · *Graduate · Dec 12* | Ippo endha semester + adutha step |
| **Active students** | **31** · *of 34 at census* | Ippo 31 per. Start-la 34 |
| **Progression** | **94%** | Kadaisi mudinja semester pass rate *(Sem 4: 31 ÷ 33)* |
| **With exceptions** | **3** 🟠 | Problem-la irukkura students |

👉 Idhu **list page row-la irundha adhe number** — konjam perusaa.

---

## 3. Three tabs

| Tab | Oru vari |
|---|---|
| **Overview** | Batch-oda summary — problem enna, batch details enna |
| **Roster** | Batch-la irukkura **students list** |
| **Progress by semester** | Ovvoru semester-la **ethana per start, ethana per end** |

---

### 📑 Tab 1 — Overview

Rendu card:

**Ⓐ Exceptions (left)** — 3 per enna problem-la:

| Status | Count |
|---|---|
| 🔴 Unsuccessful — nursing | 1 of 31 |
| 🟡 Incomplete | 1 of 31 |
| 🟠 Withdrawal in process | 1 of 31 |

- Keezhe: *"3 of 31 active students are in an exception state."*
- Problem illaati → *"No student in this cohort is currently in an exception state."*

**Ⓑ Census record (right)** — batch-oda **fixed details**:

| Row | 1226 ADN |
|---|---|
| Program | ADN |
| Track | Traditional |
| Site | Martin · p.m. sitting |
| Intake term | Summer 2025 *(join panna term)* |
| Census date | Jun 4, 2025 *(count freeze panna naal)* |
| Census headcount | **34** — completion rate-oda denominator |
| Expected graduation | 12/2026 — *code-e indha date thaan* |

📦 **Data enga irundhu:**
- Exceptions → ovvoru **student-oda status** count pannudhu *(Tracker-la "Record a change")*
- Census record → **Create cohort** form-la pottadhu

---

### 📑 Tab 2 — Roster *(31)*

**Indha batch-la irukkura ellaa student-um.**

Mela oru summary vari:
> **29** original members still active **+ 2** reinstated joiners **= 31** on this roster.
> Census intake was **34**. The 2 reinstated are excluded from this cohort's completion rate.

**Table:**

| Column | Enna | Ex |
|---|---|---|
| **Student ID** | ID | — |
| **Name** | Peru | — |
| **Entry** | Epdi indha batch-ku vandhaanga | **Original intake** / **Reinstated · Sem 3** |
| **Status** | Ippo nilai | Active / Incomplete / Withdrawal in process... |

🔑 **Entry — rendu vagai:**
- **Original intake** = mudhal naal-ley indha batch-la join → completion kanakku-la **count aagum**
- **Reinstated** = vera batch-la irundhu late-aa vandhavanga → indha batch completion-la **count illa**

📦 **Data enga irundhu:** Students + **Add students** button-la serthavanga.
- Pudhusaa add pannaa → row **blue highlight + "New"** tag + mela info message

---

### 📑 Tab 3 — Progress by semester

**Betty-oda Excel "Program Data" maadhiri — ovvoru semester oru row.**

| Semester | Started | Ended | Progression |
|---|---|---|---|
| Semester 1 | 34 | 34 | 100% |
| Semester 2 | 34 | 33 −1 | 97% · *1 withdrew* |
| Semester 3 | 34 | 32 −2 | 94% · *2 withdrew* |
| Semester 4 | 33 | 31 −2 | 94% · *1 withdrew, 1 opted out permanently* |
| **Semester 5** | 31 | — | 🟢 **Running now** — *Closing it on Graduate writes this row* |

- Ovvoru row keezhe **yen kuranjadhu** nu ezhudhirukkum *(withdrew, opted out...)*
- Keezhe summary: *34 at census · X have left · Y joined by reinstatement · 31 in the cohort now*

**Adhukku keezhe — "If semester 5 closed today"** 🔮
- **94%** — *29 of 31*
- **"A projection, not a record."** — ippo close pannaa enna varum nu mattum
- 1 per withdraw aagittu irukkaanga · 1 per Incomplete — *adhu mudinjaa % yerum*

📦 **Data enga irundhu:**
- Mudinja semester rows → **Advance / Graduate** button adikkum podhu **save** aagudhu
- "Running now" + projection → ippo irukkura **students status**-la irundhu live kanakku

⚠️ **Pudhu batch-ku idhu kaali-yaa irukkum:**
- Sem 1-la irundhaa → *"no term has closed yet, so there is nothing to show here"*
- App-ku munnadi start aana batch → *"terms before that ran outside Easy Cohort... Nothing is missing here"* (Betty Q8 — fresh start)

---

# 🎓 PART B — Graduated batch

Example: **0525 ADN · Traditional · Martin · a.m.** *(May 9, 2025-la graduate aachu)*

🔑 **Idhu mudinja batch.** Change panna onnum illa → **buttons poayidum, result cards varum.**

```
┌──────────────────────────────────────────────────────────────┐
│ ← All cohorts                                                │
│ 0525 ADN                                                 [⋯] │
│ Traditional · Martin · a.m.                                  │
├──────────────┬──────────────┬──────────────┬─────────────────┤
│ SEMESTER     │ GRADUATES    │ COMPLETION   │ WITH EXCEPTIONS │
│ Complete     │ 36           │ 67%          │ —               │
│ May 9, 2025  │ of 54 census │ vs original  │                 │
├──────────────┴──────────────┴──────────────┴─────────────────┤
│  [ Overview ]  [ Roster 38 ]  [ Progress by semester ]        │
└──────────────────────────────────────────────────────────────┘
```

## Enna maarudhu — In progress vs Graduated

| Edam | 🔄 In progress | 🎓 Graduated |
|---|---|---|
| **Buttons** | Add students · Advance / Graduate · ⋯ | **⋯ mattum** |
| **Box 1** | ▮▮▮▮▮ Semester 5 | **Complete** · May 9, 2025 |
| **Box 2** | Active students **31** | **Graduates 36** of 54 |
| **Box 3** | Progression **94%** | **Completion 67%** |
| **Box 4** | With exceptions **3** | **—** |
| **Overview** | Exceptions + Census record | **Completion + NCLEX + Survey** + Census record |
| **Roster** | Still active | **Graduated** |
| **Progress** | Kadaisi row "Running now" | **Ellaa row-um mudinjadhu** |

---

### 📑 Tab 1 — Overview *(idhu thaan periya maatram)*

Exceptions card **poayidum**. Adhukku badhil **3 card**:

**Ⓐ Completion rate**
- **67%** · 36 of 54
- *Graduates from the original intake, divided by the census-date headcount*
- Keezhe:

| Row | |
|---|---|
| Graduated from original intake | 36 |
| Census intake | 54 — *the denominator* |
| Reinstated joiners who graduated | 2 — *excluded* |

> 38 per graduate aanaanga, aana 2 per reinstate aagi vandhavanga → rate **36/54**, **38/54 illa**. Betty-oda Excel rule.

**Ⓑ NCLEX licensure** 🩺
- **86%** — First-time pass rate · *31 of 36 with a result*

| Graduates | With a result | Passed first time |
|---|---|---|
| 38 *(joiners included)* | 36 *(2 no result yet)* | 31 |

- **Update NCLEX results** link → Tracker
- Result illaati → *"No NCLEX results for this cohort yet"* + **Enter NCLEX results** button

📦 Data → **Tracker NCLEX column**-la type pannadhu. Inga **count mattum** *(graduatedtracker.md paaru)*

**Ⓒ Six-month employment survey** ✉️
- **Due November 9, 2025** *(graduation + 6 maasam)*
- *36 of 38 graduates have a personal email on record. 2 do not.*
- **See list** → peru + email table. Email illaati → **Add** link
- **Copy emails** → ellaa email-um copy (`;` pottu) → Outlook-la paste

📦 Data → student form-la **personal email**

**Ⓓ Census record** — In progress maadhiri-ye, maatram illa

---

### 📑 Tab 2 — Roster *(38)*

- Summary: **36** original members graduated **+ 2** reinstated joiners **= 38**
- Adhe table. Status column ellaam **Active**-aa irukkum *(ellaarum mudichaachu)*

---

### 📑 Tab 3 — Progress by semester

**Ellaa 5 semester-um mudinjadhu.** "Running now" row illa, projection card illa.

| Semester | Started | Ended | Progression |
|---|---|---|---|
| Semester 1 | 54 | 48 | 89% |
| Semester 2 | 48 | 43 | 90% |
| Semester 3 | 44 | 40 | 91% |
| Semester 4 | 41 | 38 | 93% |
| Semester 5 | 38 | 38 | 100% |

- Keezhe: *54 at census · ... · 38 graduated — 36 of them from the original intake, which is the figure the completion rate uses*

👉 Semester 3-la **44** start — 43 end aachu, aana 1 per reinstate aagi join. Adhanaala start count ethana varum nu row keezhe **"43 ended + 1 reinstated = 44 started"** nu kaattum.

---

## 📦 Data enga irundhu — oru glance

| Page-la | Enga irundhu |
|---|---|
| Batch peru, census, intake | **Create cohort** form |
| Students list | **Add students** |
| Status / exceptions | Tracker → **Record a change** |
| Progress rows | **Advance / Graduate** button adikkum podhu save |
| NCLEX | Tracker **NCLEX column** |
| Survey emails | Student form **personal email** |

---

## ❓ Kettaa sollu

- **"Graduated batch-la Add students yen illa?"** → Mudinja batch. Pudhusaa yaarum join panna mudiyaadhu
- **"Progression-um Completion-um orey box-la yen?"** → In progress-la completion illa (yaarum graduate aagala). Graduated-la progression thevai illa. Box maarum
- **"Progress tab kaali-yaa irukku"** → Bug illa. App fresh start — pazhaya semester record illa
- **"Projection-um table row-um vera number"** → Projection = *ippo close pannaa*. Row = *close pannadhu*. Close pannum varai save aagaadhu
- **"Reinstated yen completion-la illa?"** → Avanga **pazhaya batch** kanakku-la varuvaanga. Betty rule (Q16)

⚠️ **Testing team kandupidikkalaam (prototype):**
- **Advance / Graduate** panni mudichaa mela oru blue message varum, aana *"Not persisted — this prototype has no database"* — number maaraadhu
- **⋯ → Open in Progression Tracker, Print roster** — click pannaa **onnum nadakkaadhu** innum
- Roster-la **peru click** → Students **list**-ku pogum, andha student profile-ku illa

---

## 🙋 Dinesh-oda doubts

### 1. Semester 5 of 5 — kadaisi semester. Inga "Add students" Betty use pannuvaangalaa?

**Pudhu student-aa — illa. Reinstated student-aa — aamaa, varalaam.**

| Yaaru | Sem 5-la add aagalaamaa? |
|---|---|
| **Original intake** (pudhu student) | ❌ Illa. Pudhu student Sem 1-la thaan start pannuvaanga |
| **Reinstated** (thirumba varra student) | ✅ Aamaa |

📖 **Example (namma kadha, app data illa):**
- **Meena** — **1225 ADN** batch-la irundhaanga *(Dec 2025 graduate aaganum)*
- Sem 5-la **NUR 221 fail**
- 1225 batch Dec 2025-la graduate aagi poyiduchu — Meena illaama
- Adutha varusham Meena **reinstatement exam** pass pannaanga
- Ippo Sem 5-a **thirumba** padikkanum → **1226 ADN** batch-la join *(ippo Sem 5-la irukkura batch)*
- Betty → 1226 ADN → **Add students** → **Reinstated joiner** → Meena ✅

👉 Adhanaala button Sem 5-laiyum irukku. **Graduate aana appuram thaan poagum.**

⚠️ Idhu namma purithal. "Sem 5-la reinstate aagalaamaa?" nu Betty-kitta **nera kekkala**. Aana app-la ippove 1226 ADN-la **Nadia Sowell** Sem 4-la reinstate aagi vandhirukkaanga — adhe maadhiri thaan.

---

### 2. Intake term "Summer 2025" — cohort peru 1226, ippo Sem 5. Epdi Summer 2025?

**1226 = mudiyura date. Summer 2025 = aarambicha date.** Rendum orey batch-oda rendu mulai.

**College-la varushathukku 3 term:** Spring (Jan–May) · Summer (May–Aug) · Fall (Aug–Dec)

**1226 ADN-oda vazhi:**

```
Summer 2025   Fall 2025   Spring 2026   Summer 2026   Fall 2026
  Sem 1    →   Sem 2   →    Sem 3    →    Sem 4    →   Sem 5   →  🎓 Dec 2026
  ▲                                                       ▲           ▲
  INTAKE — join panna term                          ippo (Sep 2026)  1226
```

👉 **Summer 2025-la join → 5 term → Dec 2026-la graduate.** Adhu thaan 1226.

---

### 3. Census date — "count freeze"-na enna? Sem 5-la freeze aagudhaa?

**Illa. Sem 1-oda aarambathula, orey oru thadava.** Appuram eppovum maaraadhu.

**Census date = Sem 1 start aagi konja naal kazhichu** — *fees full refund kidaikkura kadaisi naal*.

📖 **Yen andha naal?**

```
Summer 2025 semester start  →  mudhal 1–2 vaaram  →  Jun 4, 2025 (census)
                                "idhu enakku set aagala"
                                nu silar poiduvaanga
                                (full fees thirumba kidaikkum)
```

- Andha mudhal vaaram **"try panni paathutu poanavanga"** — avangala count panna koodaadhu
- **Jun 4-la yaar class-la irukkaangalo** → avanga thaan indha batch-oda nejamaana start
- 1226 ADN-ku adhu **34 per**

**"Freeze"** = andha 34 **eppovum 34 thaan.** Appuram yaar poanaalum, yaar vandhaalum maaraadhu.

| Eppo | Class-la | Census |
|---|---|---|
| Jun 4, 2025 (Sem 1) | 34 | **34** 🔒 |
| Sem 3 | 32 | 34 |
| Ippo, Sem 5 | 31 | 34 |
| Graduation | ? | **34** — completion = graduate ÷ 34 |

👉 **Yen freeze?** Completion rate-ku oru **nilaiyaana start number** venum. Maarikittae irundhaa "100 per-la ethana per mudichaanga" nu kanakku poda mudiyaadhu. ACEN rule idhu.

📦 Census date-um count-um **Create cohort** form-la pottadhu.

---

### 4. "29 original members still active + 2 reinstated joiners = 31 on this roster" — idhu enna?

**Oru vari:** *"Indha list-la 31 per irukkaanga — adhula 29 per aarambathula irundhavanga, 2 per nadula vandhavanga."*

📖 **Class photo example:**
- **Jun 2025** — 1226 ADN mudhal naal photo: **34 per** *(census)*
- **Ippo Sep 2026** photo: **31 per**
- Aana 31 per-um mudhal photo-la irundhavanga illa!

```
Mudhal photo (census)                 34 per
  poanavanga (withdraw, opt out...)   − 5
  mudhal photo-la irundhu innum        = 29 per   ← "original members still active"

Nadula vandhavanga (reinstated)       + 2 per    ← Dwayne, Nadia
                                      ─────
Ippo photo-la                           31 per   ← "on this roster"
```

**Rendaavadhu vari:**
> *"Census intake was 34. Reinstated joiners are excluded from this cohort's completion rate."*

Artham: **Graduation-la kanakku = 34-la irundhu ethana per mudichaanga.** Dwayne-um Nadia-vum mudhal photo-la illa, adhanaala andha kanakku-la **varaadhu**.

```
Dec 2026 graduation-la 31 perum pass-nu vechukko:

✅ Sari:     29 ÷ 34 = 85%    (original mattum)
❌ Thappu:   31 ÷ 34 = 91%    (vandhavangalaiyum serthaa — rate pogga-aa yerudhu)
```

👉 Nadula vandhavangala serthaa, **34 per-la start panni 31 per mudichaanga** nu thappu kadha varum. Nejamaa 34-la 29 thaan.

---

### 5. Reinstated student indha list-la irukkaanga, aana completion-la illa. Avanga **endha batch** kanakku-la varuvaanga?

**Avanga mudhal-la join panna batch.** Betty Q16 = **A** — *"the cohort they ORIGINALLY started in."*

📖 **App-la irukkura real example — 1226 ADN-oda 2 reinstated:**

| Student | Mudhalla endha batch | Enna aachu | Ippo | Completion enga count |
|---|---|---|---|---|
| **Dwayne Ferris** | **0526 ADN** · Martin | Nadula poyittaar | 1226-la **Sem 3**-la join | **0526 ADN** |
| **Nadia Sowell** | **1225 ADN** · Martin | Nadula poyittaar | 1226-la **Sem 4**-la join | **1225 ADN** |

**Nadia-oda kadha:**

```
1225 ADN batch (Dec 2025 graduate)
  Sem 1 → Sem 2 → Sem 3 → ❌ poyittaanga
                              │
                              │  konja naal kazhichu reinstatement exam pass
                              ▼
1226 ADN batch               Sem 4 → Sem 5 → 🎓 Dec 2026
```

- Nadia **1226 ADN roster-la** irukkaanga — class, grade, Tracker ellaam 1226-la ✅
- Aana graduate aanaa → **1225 ADN**-oda completion-la **+1** 🎓
- **1226-oda completion-la count illa**

👉 **Yen?** Nadia **1225-oda census 🔒 count-la** irundhaanga. So avanga mudichaa adhu **1225-oda success**. 1226-oda 34 per-la avanga illa.

🏏 **Cricket example:** Oru player **Team A**-la select aagi, injury-la veliya poyi, adutha season **Team B**-la vilaiyaadinaalum — avangala **mudhalla eduthadhu Team A**, adhanaala avanga record-la Team A peru thaan.

⚠️ **Betty-ye sonnaanga:** *"we are doing a poor job with tracking reinstated students."* Excel-la idha track panna kastam. App-la **Entry column-la "Reinstated · Sem 4"** + pazhaya batch peru save aagudhu → idha thaan app solve pannudhu.

⚠️ **Prototype limit:** Nadia graduate aanaa 1225 batch-ku **automatic-aa +1 aagaadhu** innum. Adhu design pannala — dev team-ku open item.
