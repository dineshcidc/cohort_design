# 🎓 Cohorts — Simple Explanation (Dinesh-ku)

> Dev team kekkumbodhu neradiyaa badhil solla. **Chinna-dhaa.**
> Ippo cover: **Cohort na enna · #9 Cohorts List table + filter**

---

## 1️⃣ Cohort na enna?

**Onnaa start panni, onnaa padikkura student BATCH.**
(School-la *"10th A class"* nu solvom-la — adhē.)

Client cohort-a **code** vachu solluvaanga. Antha code = **graduate aagura
maasam + varusham**.

| Code | Artham |
|---|---|
| `1226` | **December 2026**-la graduate aagum |
| `0527` | **May 2027**-la graduate aagum |

⚠️ Graduation varushathula **moonu thadava** mattum — **May · August ·
December**. So code-la `05` · `08` · `12` mattum varum.

---

## 2️⃣ Indha menu edhukku?

**Client ippo enna panraanga:** Excel worksheet-oda **peru-a maathuraanga**.

```
"1226 Sem 3"   →   "1226 Sem 4"
```

**Problem:** peru maarumbodhu **pazhaya term-oda data azhinjudum**. And pazhaya
sheet-la irukkura student-kum pudhu sheet-la irukkura student-kum **link illa**.

**Namma solution:** semester oru **FIELD** (data). So rename illa —
**history serum, azhiyaadhu.**

---

## 3️⃣ Vocabulary — ovvondrum oru line

| Vaarthai | Enna |
|---|---|
| **RN** | Registered Nurse — **5 semester**. Periya nursing degree |
| **PN** | Practical Nurse — **3 semester**. Kuraivaana level |
| **Transition** | Vera health field-la irundhu varuravanga (paramedic, LPN…) — **3 semester**. **= Mobility** (onnē vishayam) |
| **Track** | Programme-oda **ULLE** oru sub-type |
| → RN track | **Traditional** (full 5 sem) · **Mobility** (mudhal 3 sem skip) |
| → PN track | **Embedded** (ADN-oda ulle) · **Stand-Alone** (thaniyaa) |
| **Site** | Campus — **Martin** illa **Bibb** |
| **a.m. / p.m.** | Class **நேரம்** — kaalai batch / maalai batch |
| **Census** | Class start aana konjam naal kazhichu **official student count** edukkura naal |
| **Exception** | Student oru problem state-la (fail · Incomplete · withdraw) |

---

## 4️⃣ #9 Cohorts List — indha page edhukku?

> **"Ella cohort-um IPPO enga irukku?"** — adhukku badhil.

And **ella cohort page-kkum vaasal** — inga irundhu #10, #11, #12, #13, #14.

---

## 5️⃣ Filter bar — table-oda mela

```
[In flight | Graduated | All]   🔍 Find   [Programme▾] [Track▾] [Site▾] [Sitting▾]   6 of 10
```

| Control | Type | Enna | Yen ippadi |
|---|---|---|---|
| **In flight / Graduated / All** | Segmented button | Odura cohort-aa, mudinjadhaa | Dropdown illa — **default theriyanum**. Illaati graduated cohort silent-aa oLindhirukkum |
| **Find** | Text box | code · programme · track · site | Client **code** vachu solluvaanga (`1226`) — adhu avanga pazhakkam |
| **Programme** | Dropdown | RN · PN · Transition | Filter |
| **Track** | Dropdown | Traditional · Mobility · Embedded · Stand-Alone | ACEN **track-wise** report kekkudhu |
| **Site** | Dropdown | Martin · Bibb | Filter |
| **Sitting** | Dropdown | a.m. · p.m. | Onnē programme, onnē campus, **நேரம் mattum vேra** = **vera cohort** |
| **6 of 10** | Text | Ethana kaamikkurom / motham | **Ethana oLinjirukku** nu solradhu mukkiyam |

### Filter chip-oda rendu look

| Nilai | Look |
|---|---|
| **Set aagala** | Grey border, grey text (amaidhi) |
| **Set aachu** | **Azure border + azure text** |

📌 **Filled colour = ACTION** (Create button) · **Outline = STATE** (filter set aachu)

---

## 6️⃣ Table — aaru column

### Oru real row

```
0527  RN                     ●●●●○ 4 of 5    36              4     88%   Advance to Sem 5
Traditional · Martin · a.m.                  of 41 at census                    Jan 5
```

| Column | Enna kaamikkum | Yen venum |
|---|---|---|
| **Cohort** | **Line 1:** code + programme (= peru)<br>**Line 2:** track · site · sitting | 🔥 **Code mattum podhaadhu** — `1226 RN` and `1226 PN` **rendum irukku**. So naalu pakuthi |
| **Semester** | `●●●●○ 4 of 5` — 5-la 4 mudinjuduchu | Dot **paakkurappo** purinjidum, number **padikkanum**. Rendum venum |
| **Headcount** | **Line 1:** ippo active student<br>**Line 2:** census headcount | `36` mattum artham illa. `36, of 41 at census` = **oru fact** |
| **Exceptions** | Ethana student problem state-la | Client-oda sheet-la **30–50% row-la** exception. Idhu **main event** |
| **Progression** | Indha semester-oda % | Ended ÷ Started |
| **Next** | Adutha milestone + naal | Ella velai-um **term boundary**-la nadakkum |

### ⚠️ Progression column-la oru trick

| Lens | Heading | Kணakku |
|---|---|---|
| **In flight** | `Progression` | Ended ÷ Started (**oru semester**) |
| **Graduated** | `Completion` | Graduates ÷ Census (**full programme**) |

**Yen?** Client **rendaiyum** *"completion rate"* nu solluvaanga — **aana rendum
vera**. Kalanthaa **regulatory number thappaa poidum**.

So **oru column-la rendu meaning epavum vekka maattom** — column-e lens-oda
maarum.

### Row-a click pannaa

**Full row click aagum** → **#10 Cohort Detail** page.

---

## 7️⃣ Ninaivula vekka — moonu vishayam mattum

| # | Vishayam |
|---|---|
| **1** | **Code mattum identifier illa.** `1226 RN` + `1226 PN` rendum irukku → identity **naalu pakuthi** (code · programme · site · sitting) |
| **2** | **Progression ≠ Completion.** Oru semester vs full programme. Kalakka koodaadhu |
| **3** | **Census headcount freeze aagum.** Adhu ACEN-oda denominator. So **cohort epavum delete illa** |

---

## ❓ Dev kekkalaam

| Kelvi | Badhil |
|---|---|
| *"Code eppadi varum?"* | **Namma type panna maattom** — graduation term-la irundhu **derive** aagum |
| *"Status enum values?"* | ⛔ **PM-la irundhu innum varala** |
| *"SITES table irukkaa?"* | ⛔ **Illa.** Martin/Bibb client confirm pannitaanga, aana table venum |
| *"Cohort delete panna mudiyumaa?"* | ❌ **Illa** — census = future report-oda denominator |

---
---

# 📄 #10 View Page — `1226 RN` click pannaa

## 8️⃣ Page-la enna irukku

```
← All cohorts

1226  RN                     [+ Add students]  [Graduate cohort]  [⋯]
Traditional · Martin · a.m.

┌──────────┬──────────┬─────────────┬──────────────┐
│ SEMESTER │ ACTIVE   │ PROGRESSION │ IN EXCEPTION │   ← 4 number
│ 5 of 5   │ 31       │ 94%         │ 3            │     (epavum theriyum)
└──────────┴──────────┴─────────────┴──────────────┘

┌───────────┬─────────────┬───────────────────────┐
│ Overview  │ Roster  31  │ Progress by semester  │   ← 3 TAB
└───────────┴─────────────┴───────────────────────┘
```

---
---

# 1️⃣ TAB 1 — Overview

## Enna kaamikkum?

**Rendu card.**

**Card 1 — Exceptions:**

```
Unsuccessful — nursing      1    of 31
Incomplete                  1    of 31
Withdrawal in process       1    of 31
```

**Card 2 — Census record:** programme · track · site · census date · census headcount

---

## 🔥 Antha exception data ENGA IRUNDHU varum?

> **Mukkiyam:** Overview **edhuvum pudhusaa create panradhu illa.**
> Adhu **student-oda status-a COUNT** mattum pannum.

### Chain — naalu step

```
STEP 1   #8 Tracker-la secretary grade podraar
         ─────────────────────────────────────
         Reuben Ortiz   ·   NUR 210   ·   FAIL


STEP 2   App kekkum: "Indha student enna aanaar?"
         ─────────────────────────────────────
         → Status set aagum:  "Unsuccessful — nursing"


STEP 3   Antha status STUDENT-oda record-la SAVE aagum
         ─────────────────────────────────────
         Reuben Ortiz  →  status = Unsuccessful — nursing


STEP 4   #10 Overview antha status-a COUNT pannum
         ─────────────────────────────────────
         Unsuccessful — nursing   1
```

### Yaar antha status-a set pannum?

| Status | Eppo set aagum |
|---|---|
| Unsuccessful — nursing | Nursing course fail aanaa |
| Unsuccessful — academic | Academic course fail aanaa |
| Incomplete | Grade innum varala (`I`) |
| Withdrawal in process | Student withdraw panna aarambichaa |
| Withdrew | Withdraw mudinjaa |

**Ellaam #8 Tracker-la illa student page-la** set aagum. **#10-la illa.**

---

## ❓ Dev team kettaa enna solla

> **"Indha exception number enga irundhu varum?"**

**Badhil:**

```
Overview-la namma edhuvum calculate panradhu illa.
Antha cohort-la irukkura ella student-oda STATUS-a
edhuthu, GROUP BY panni, COUNT pannurom.

Table:  STUDENT_COHORT_ENROLLMENTS
Field:  current_status
```

⚠️ **Innum oru vishayam solla:** antha `current_status` oru **enum**. Aana
**PM-oda schema-la antha enum-oda values kaamikkala**. Adhu **innum pending**.

### Yen Overview-la idha kaamikkurom?

Header-la already **number** irukku → `In exception  3`

Overview antha number **edhula irundhu vandhadhu** nu kaamikkum:

```
Header:     In exception  3               ← summary (motham)

Overview:   Unsuccessful — nursing   1
            Incomplete               1    ← breakdown (vivaram)
            Withdrawal in process    1
                                    ───
                                     3   ✓
```

---
---

# 2️⃣ TAB 2 — Roster

## Roster na enna?

> **Roster = antha cohort-la irukkura STUDENT LIST.**

Attendance register pola. **Per per list.**

```
204118   Corinne Adebayo    Reinstated Sem 2    Active
204125   Talia Brennan      Original intake     Incomplete
204132   Iris Kovacs        Original intake     Withdrawal in process
...
```

---

## `Roster 31` — antha number enna?

> **Antha cohort-la ETHANA STUDENT irukkaanga.**

Adhu vera onnum illa. **Student count** mattum.

| Cohort | Tab-la enna theriyum | Yenna |
|---|---|---|
| `1226 RN` | **Roster 31** | 31 student irukkaanga |
| `1226 PN` | **Roster 18** | 18 student irukkaanga |
| `0527 RN` | **Roster 36** | 36 student irukkaanga |

**Ovvoru cohort-um vera size.** So number-um vera.

### Yen tab-la number kaamikkurom?

**Click panna munnadiye theriyanum** — ethana per irukkaanga nu.
Adhu thaan antha tab-a thirakkura kaaranam.

---

## Roster-la naalu column

| Column | Enna |
|---|---|
| **Student ID** | ID number |
| **Name** | Per (click pannaa student page-ku poidum) |
| **Entry** | **Original intake** illa **Reinstated** |
| **Status** | Active illa exception |

### 🔥 `Entry` and `Status` — yen rendu vera column?

| | Enna sollum | Maarumaa? |
|---|---|---|
| **Entry** | **Eppadi ulle vandhaar** | ❌ **Epavum maaraadhu** |
| **Status** | **Ippo enna nilai** | ✅ Thodarndhu maarum |

**Oru student rendum irukkalaam:**

```
Corinne Adebayo    Reinstated Sem 2    Withdrawal in process
                   ─────────────       ─────────────────────
                   eppadi vandhaar     ippo enna nilai
```

Oru column-la vachaa — **rendula onnu mattum** kaamikka mudiyum. So **rendu**.

---

## Table-oda mela oru line

```
29 original members still active + 2 reinstated joiners = 31 on this roster
Census intake was 34.
```

**Yen indha line?** Reinstated student-a **completion rate-la serkka maattom**.
Avanga **mudhalla start pannina cohort-ku** serubaanga.

Antha rule **inga theriyanum** — illaati yaaraavadhu **thappaana number-a
divide pannuvaanga**.

---
---

# 3️⃣ TAB 3 — Progress by semester

## Enna varum?

Ovvoru semester-oda summary:

| Semester | Started | Ended | % |
|---|---|---|---|
| Sem 1 | 34 | 32 | 94% |
| Sem 2 | 32 | 31 | 97% |
| Sem 3 | 31 | 31 | 100% |

| Vaarthai | Enna |
|---|---|
| **Started** | Antha semester **aarambichappo** ethana per |
| **Ended** | Antha semester **mudinjappo** ethana per |
| **%** | Ended ÷ Started |

---

## 🔥 Indha data enga irundhu varum?

> **#12 Advance button aduchaa MATTUM.**

```
#12 Advance page-la "Advance 34 students" adikkurappo
                    ↓
        Antha semester CLOSE aagum
                    ↓
        Started / Ended / %  →  SAVE aagum
                    ↓
        Tab 3-la oru PUDHU ROW varum
```

| Ethana thadava advance pannunga | Tab 3-la ethana row |
|---|---|
| 0 thadava (pudhu cohort) | **Kaali** |
| 1 thadava | 1 row |
| 4 thadava | 4 row |

> ⚠️ **Antha number-a namma type panradhu illa.** #12-la
> advance pannumbodhu **automatic-aa** save aagum.

---

## Eppo namma design panuvom?

**Ippo illa.** Rendu kaaranam:

| # | Kaaranam | Nilai |
|---|---|---|
| **1** | **#12 / #13 thaan indha data-a create pannum.** So adhukku appuram design panradhu correct | ✅ #12, #13 aachu |
| **2** | Client-kitta **moonu kelvi** kaathirukkom | ⏳ Neenga anuppuraanga |

### Antha moonu kelvi enna?

1. Student-ku **Incomplete** irundhaa, avara **"Ended"**-la serkkalaamaa?
2. **Reinstated** student **"Started"**-la serubaangala?
3. Reinstated student-oda **completion rate yaaruku** — pazhaya cohort-aa, pudhu cohort-aa?

> **Moonu kelvi-kkum badhil vandha udanē** Tab 3 design pannalaam.
> **Araikkaal screen** velai mattum.

**Ippo antha tab-la enna theriyum:** *"Not yet available"* + enna varum nu list.

---
---

# ✅ #10-la ninaivula vekka — naalu vishayam

| # | Vishayam |
|---|---|
| **1** | **Naalu number tab-oda MELA** — tab maarinaalum theriyum |
| **2** | **Tab 1 Overview edhuvum create panradhu illa** — student status-a **count** mattum pannum. Status #8 Tracker-la set aagum |
| **3** | **Roster = student list.** `Roster 31` = 31 student. Adhu vera onnum illa |
| **4** | **Tab 3-oda data #12 Advance create pannum** — namma type panradhu illa |

---

---
---

# ➕ #14 Add Students — cohort-la student serkkuradhu

## Enga irundhu thirakkum?

**#10 View page** → mela **`[+ Add students]`** button → **oru PUDHU PAGE**
thirakkum.

`#/cohorts/1226-rn/add-students`

> ⚠️ **2026-09-10-la maarichu.** Munnadi idhu **drawer**-aa irundhadhu.
> Ippo #11 · #12 · #13 madhiri **page**. Yen?
>
> Indha screen-la **niraiya velai** irukku — vaasal choice · search ·
> select · ovvoruthanukkum entry semester · impact preview. Drawer-la
> ellaame **oru box-ukkulla scroll** aagum, and adhu nagarthura **rendu
> headcount-um** kooda scroll aagi maraiyum.
>
> **Adhaavadhu:** thera vendiya edam-um, vilaivu paakka vendiya edam-um
> **rendu vera scroll position**. Antha thappu thaan indha screen thaduka
> vandhadhu.
>
> Page-la valathu pakkam **sticky aside** — count · number · button
> moonum **epavum** kannu munnadi.

---

## Moonu STEP — number podhu inga

```
┌─ 1 ─  Rendu vaasal-la EDHU?          ← idhu thaan main
├─ 2 ─  Student SELECT pannunga
└─ 3 ─  Yaar ENGA nuzhaiyaraanga       ← reinstated-ku mattum velai
```

Ovvoru step-um oru **card**, and mudinjaa antha number **azhagaa neela
circle**-la tick aagidum. **Wizard illa** — ella step-um **thurandhe**
irukkum, so vaasal-a thirumba maathanumnaa neradiyaa mela poi maathalaam.

---
---

# 🚪 STEP 1 — Rendu vaasal

> **Cohort-ku ulle vara RENDU vazhi irukku.** And antha rendum **vera vera
> vishayam**.

```
┌──────────────────────────┐   ┌──────────────────────────┐
│  ○ Original intake       │   │  ○ Reinstated joiner     │
│                          │   │                          │
│  Aarambathula irundhu    │   │  Naduvula join panraar   │
│  indha cohort-la         │   │  (vera cohort-la irundhu)│
│                          │   │                          │
│  Census-la SERUM         │   │  Census-la SERAADHU      │
└──────────────────────────┘   └──────────────────────────┘
```

## Antha rendu difference

| | **Original intake** | **Reinstated joiner** |
|---|---|---|
| **Eppo serubaanga** | Aarambathula | **Naduvula** |
| **Census-la serumaa** | ✅ **Serum** | ❌ **Seraadhu** |
| **Completion rate yaaruku** | **Indha** cohort | **Pazhaya** cohort |

---

## 🔥 Oru example — appo purinjidum

**`0825 PN` cohort:**

```
Census (original intake)     12 per
Antha 12-la graduate aanaanga 11 per
Plus reinstated-aa vandhu graduate aanaanga  2 per
                             ──────
Motham graduate aanaanga     13 per
```

**Completion rate = 11 / 12 = 92%**

⚠️ **13/12 illa!** Antha rendu reinstated per — **avanga pazhaya cohort-ku**
serubaanga.

> 💡 **Idhu client-oda sondha kணakku.** Avanga workbook-la ippadiye irukku.
> So namma app-um ippadiye irukkanum.

---

## Yen antha choice-a mudhalla kekkurom?

| Kaaranam | |
|---|---|
| **1** | Antha choice **epavum maaraadhu** — oru thadava thappaa போட்டா, apparam antha cohort-oda **regulatory number thappaa** poidum |
| **2** | So **rendu card**, and ovvoru card-lum **antha vilaivu vaarthai-la** ezhudhirukku. Click panra per **antha line-a padikkaama poga mudiyaadhu** |

---
---

# 👥 STEP 2 — Student select

## 🔥 List **vaasal-oda maarum**

| Vaasal | Yaar list-la varuvaanga |
|---|---|
| **Original intake** | Innum **endha cohort-lum illaadhavanga** |
| **Reinstated joiner** | **Vera cohort-la irundhu veLiyе ponavanga** |

**Yen?** Cohort-la **ulle irundhu veLiyе pogaathavara** *"reinstate"* panna
**mudiyaadhu**. Reinstate na *"thirumba serkkuradhu"* — so **munnadi
irundhirukkanum**.

---

## Reinstated list-la **extra info** varum

Page aana pinnadi idhu **TABLE** — munnadi drawer-la moonu wrap aana line-aa
irundhadhu, ippo **column**. Column-nnaa **mela keezha ottha pola padikkalaam**,
adhu thaan oru pool-a ottharaa paakka udhavum.

```
☐  Student            Came from             How they left   Testing
───────────────────────────────────────────────────────────────────────
☐  Marcus Teague      0527 RN · Martin      [Withdrew]      Through Sem 2
   244103             left Sem 3 · Sep 5

☐  Dwayne Ferris      0526 RN · Martin      [Opted out]     Not yet tested
   249204             left Sem 2 · Mar 14
```

## ➕ `Select all 6` — Q8-ku

Search box pakkathula **`Select all 6`** button. **Filter aanadha mattum**
select pannum — thedina pinnadi 6 per irundhaa, antha 6 mattum.

**Yen venum?** Client-ku **history onnum illa** (Q8). So go-live-nnaa
**vaaram kanakkula** paza student-a cohort-la ஏற்ற வேண்டியிருக்கும். Panniru
box-a kaiyaala tick panradhu **screen ottikkanum**, manushan illa.

| Info | Yen venum |
|---|---|
| **From 0527 RN · Martin** | Avanga **completion rate antha cohort-ku** serum. So paakkanum |
| **Left Sem 3** | Ethana semester mudinjadhu |
| **Withdrew** | Yen veLiyе ponaar |
| **Tested through Sem 2** | **Exam pass pannaa antha semester complete-aa serum** (client Q7). So **endha semester-la ulle serkkalaam** nu idhu solludhu |

---
---

# 📅 STEP 3 — Yaar enga nuzhaiyaraanga

## 🔥 Ovvoruthanukkum THANI control *(2026-09-10-la maarichu)*

**Munnadi (drawer):** motha selection-ukkum **oru** entry semester.

**Ippo (page):** select panna **ovvoru per-kum thani** dropdown.

```
Marcus Teague                     244103          Entry semester
from 0527 RN · Martin · left Sem 3 ·             [ Semester 3   ▾ ]
tested through Sem 2                              ↑ their testing
                                                    reaches here
Dwayne Ferris                     249204          Entry semester
from 0526 RN · Martin · left Sem 2 ·             [ Semester 4   ▾ ]
not yet tested                                    ↑ where this
                                                    cohort is now
```

**Yen maathinom?** Entry semester-nnu solradhu oru **manushan** pathina fact,
oru **batch** pathinadhu illa. Drawer-la ondrudhaan irundhadhu — adhu
**width kaaranamaa vandha compromise**, and adhu **thappu**. Oru naal-la
reinstate aagura rendu per **sagajamaa vera vera semester-la** nuzhaivaanga.

## Default eppadi varudhu (Q7)

```
testedThrough illa       →  cohort ippo enga irukkudho anga
testedThrough = 2        →  Sem 3   (aana cohort-a thaanda maattaan)
```

Client Q7: **reinstatement exam pass pannaa antha semester COMPLETE aagiduchu.**
So Sem 1–2 exam pass pannaa, avar **Sem 3**-la nuzhaivaar — cohort Sem 4-la
irundhaalum.

## Testing-a thaandi select pannaa?

**Allow pannuvom** — adhu **Director-oda mudivu**. Aana antha row-la
**mancha vaarthai-la sollidum**:

> ⚠ *Ahead of Sem 3, which is as far as their testing reaches.*

**Amaidhiyaa vittudaadhu.** Sollum, aana thadukkaadhu.

## Original intake-ku?

**Step 3 illa** — pathila oru **review list** (chip-aa, `×` button-oda).
Yen? **"Original intake"-nnu solradhoda arthame semester 1.** Anga oru
dropdown vachaa adhu **oru option mattum irukkura dropdown** — velai illa.

---
---

# 📊 Add adikkura munnadi — Impact preview

## Reinstated joiner serkkumbodhu

```
Active students              36  →  38
Census headcount (denominator) 41  →  41     ← MAARAADHU
✓ Completion rate 41-a vachu thaan. Indha rendu per
  avanga pazhaya cohort-ku serubaanga.
```

## Original intake serkkumbodhu

```
Active students              36  →  38
Census headcount (denominator) 41  →  43     ← MAARUDHU!
⚠ Census Jan 8, 2026-la close aachu. Idhu oru
  freeze aana number-a maathudhu.
```

> 🔥 **Yen rendu number-um kaamikkurom?**
> Idhu thaan indha screen thadukkura thappu — **census (denominator) maarudhu,
> aana yaarum paakkala**. So `41 → 41` nu irundhaalum kaamikkurom.

---

## ❓ Census date mudinjiruntha block pannalaamaa?

**Illa — warn mattum.**

**Yen?** Client *"start fresh, nothing historical"* nu sonnaanga (Q8). So
**mudhal naal** avanga **semester 3-la irukkura cohort-a create panni**,
students-a **census date mudinja pinnadi** serpaanga.

Block pannaa — **go-live-e nadakkaadhu.**

---
---

# ✅ Add adichaa enna nadakkum?

```
[ Add 2 to cohort ]  adikkurappo
        ↓
1.  Button "Adding…" nu maarum
        ↓
2.  Page moodum
        ↓
3.  ROSTER tab-ku thaana poidum
        ↓
4.  Pudhu row-la  [New]  nu mark irukkum
        ↓
5.  Mela irukkura number ellaam update aagum
```

## ❓ "Are you sure?" popup varumaa?

**Illa.**

**Yen?** Antha **impact preview-e** confirmation. Number-oda, click panra
munnadi. Adhukku appuram innoru *"are you sure?"* — adhu **rendu thadava**
confirm. Appo per **rendaiyum** kaana-mala click panna kaththukiduvaanga.

And student serkkuradhu **thirumba maatha mudiyum** — so periya risk illa.

> ⚠️ **#12 Advance and #13 Graduate** — antha rendu **vera**. Avai
> **thirumba maatha mudiyaadhu**. So avatthukku impact preview **kattaayam**.

---
---

# ✅ #14-la ninaivula vekka — moonu vishayam

| # | Vishayam |
|---|---|
| **1** | **Rendu vaasal.** Original intake = census-la **serum** · Reinstated = **seraadhu** |
| **2** | **List vaasal-oda maarum.** Original → cohort illaadhavanga · Reinstated → veLiyе ponavanga |
| **3** | **Rendu number-um kaamikkurom** — active and census. Census maarudhu nu **yaarum kaana-mal irukka koodaadhu** |

---

---
---

# 📝 #11 Create Cohort — pudhu cohort உருvaakkuradhu

## Enga irundhu thirakkum?

**#9 Cohorts List** → mela **`[+ Create cohort]`** button → **pudhu PAGE**
thirakkum (`#/cohorts/new`)

*(Edit panna: #10-la **⋯** → **Edit cohort details**)*

---

## Page-la enna irukku

```
All cohorts › Create cohort              ← breadcrumb

Create cohort

┌─ FORM (idadhu pakkam) ────────┐   ┌─ ASIDE (valadhu, sticky) ──┐
│                                │   │  THIS COHORT WILL BE       │
│  Card 1 — IDENTITY             │   │                            │
│  [Programme] [Track]           │   │  1226  RN                  │
│  [Site]      [Sitting]         │   │  Traditional · Martin      │
│                                │   │                            │
│  Card 2 — DATES                │   │  Code 1226 = Fall 2026     │
│  [Intake] [Graduation]         │   │  graduation (December 2026)│
│                                │   │                            │
│  Card 3 — CENSUS               │   │  [Create cohort] [Cancel]  │
│  [Census date] [Headcount]     │   │                            │
└────────────────────────────────┘   └────────────────────────────┘
```

📌 **Valadhu pakkam sticky** — keezhе scroll pannaalum **antha identity-um
button-um kannu munnadi** irukkum.

---
---

# 🧩 Moonu card = moonu kelvi

| Card | Kelvi |
|---|---|
| **1. Identity** | **Yaaru** indha cohort? |
| **2. Dates** | **Eppo** odum? |
| **3. Census** | **Ethana per**? (regulatory number) |

---
---

# 1️⃣ CARD 1 — Identity (naalu field)

| Field | Enna kekkum | Yen venum |
|---|---|---|
| **Programme** ⭐ | RN · PN · Transition | **Endha course.** Idhu semester count-a-um decide pannum (RN 5 · PN 3) |
| **Track** | Traditional/Mobility *illa* Embedded/Stand-Alone | ACEN **track-wise thaniyaa** report kekkudhu |
| **Site** ⭐ | Martin · Bibb | **Endha campus** |
| **Sitting** | a.m. · p.m. | **Class நேரம்**. Onnē campus-la rendu batch irundhaa idhu venum |

⭐ = **kattaayam** (illaama save aagaadhu)

## Rendu chinna vishayam

**1. Programme maathinaa, Track thaana clear aagum.**
Yenna RN-oda track (Traditional) PN-ku **இல்லை**. So pazhaya value irundhaa
**thappu**.

**2. Transition-ku Track field-e varaadhu.**
Transition = Mobility (onnē vishayam). So track podaa **onnē vishayam rendu
thadava**.

> 📌 **Disable panna maattom — MARAIKKUROM.**
> Grey-aa irukkura field-a paathu *"yen idhu வேலை செய்யலை?"* nu
> yosikkanum. Illaadha field-a yosikka vேndaam.

---
---

# 2️⃣ CARD 2 — Dates (rendu field)

| Field | Enna kekkum | Yen venum |
|---|---|---|
| **Intake term** ⭐ | Eppo aarambichaanga (`Fall 2025`) | Cohort-oda **start point** |
| **Expected graduation term** ⭐ | Eppo mudiyum (`Spring 2027`) | 🔥 **Idhu thaan CODE-a உருvaakkum** |

---

## 🔥 CODE — namma type panna MAATTOM

> **Cohort code = graduation term-la irundhu AUTOMATIC-aa varum.**

```
Graduation term select panunga     →     Code thaana varum

Spring 2027   →   0527         (05 = May)
Summer 2025   →   0825         (08 = August)
Fall 2026     →   1226         (12 = December)
```

**Valadhu pakkam antha code உடனே theriyum:**

```
1226  RN
Traditional · Martin · a.m.

Code 1226 = Fall 2026 graduation — December 2026.
Worked out from the term, never typed.
```

### ❓ Yen type panna vidala?

Code = **graduation date-oda short form**. Type panna vittaa —
**code onnu sollum, term innonnu sollum**. Appo **edhu correct** nu
**theriyaadhu**.

Derive pannaa antha thappu **nadakkave mudiyaadhu**.

---

## App oru suggestion kudukkum

```
Intake: Fall 2025    +    Programme: RN (5 semester)
                     ↓
        Suggestion: Spring 2027
```

**Aana kattaayam illa** — maathalaam. Yenna cohort **oru term hold**
aagirukkalaam.

Match aagalaana oru **amaidhiyaana note** varum:
> *"That is 6 terms from Fall 2025, and RN normally runs 5. Fine if this
> cohort is held back — just worth checking."*

⚠️ **Error illa, note mattum.** Yenna Transition-ku length **student-a
depend** pannudhu (client Q12).

---
---

# 3️⃣ CARD 3 — Census (rendu field)

| Field | Enna kekkum | Yen venum |
|---|---|---|
| **Census date** | Official count edukkura naal | Antha **naal**-oda count thaan ACEN-ku |
| **Census headcount** | Antha naal ethana per | 🔴 **ACEN completion rate-oda DENOMINATOR** |

```
completion %  =  graduate aanavanga  ÷  CENSUS HEADCOUNT
                                          └── indha field
```

---

## Rendu chinna vishayam

**1. Census date thaana நிரம்பum.**
Intake term select pannaa → census date **prefill** aagum
(Fall → late August, Spring → early January).
Yenna census **class start aana konjam naal kazhichu** thaan.

**2. Create panrappo headcount OPTIONAL.**
Yenna cohort create pannumbodhu **innum students-e illa**. Census date
varumbodhu thaan count edupaanga.

```
Census headcount   [ Not yet counted ]     ← create-la kaali-aa vidalaam
```

---

## ⚠️ Edit panrappo — oru WARNING varum

Antha number-a **maathinaa mattum** varum:

```
⚠ This changes the denominator from 41 to 43

Every completion rate this cohort reports will divide by 43 instead.
```

**Graduated cohort-a maathinaa** — innum theliva:

```
⚠ This cohort has already reported 67% (36/54).
  Saving restates it as 36/58 = 62%.
  If a figure has already gone to ACEN, this will not match it.
```

> 📌 **Thirakkumbodhu warning varaadhu** — **maathina pinnadi mattum**.
> Epavum varum warning-a yaarum padikka maattaanga.

---
---

# 🔥 Collision detection — rendu cohort onnaa irundhaa?

## Case 1 — **Exactly onnе** (🔴 BLOCK aagum)

Code · programme · track · site · sitting — **anjum onnе**-nnaa:

```
🔴 A cohort with this exact identity already exists

Nothing would tell these two apart — not on the list, not in
the Tracker, not in a report.
```

**Save button work aagaadhu.** Yenna **cohort-a delete panna mudiyaadhu** —
so apparam clean panna **vazhi illa**.

## Case 2 — **Onnu mattum vera** (🔵 sollum, block panna maattom)

```
🔵 0825 is already in use

0825 · PN · Embedded · Martin · p.m. also graduates then.
These two are told apart ONLY BY SITTING.
```

**Idhu legal** — aana *"antha field ippo mukkiyam aagiduchu"* nu **solla
vேndum**. Illaati yaaraavadhu apparam **sitting-a report-la irundhu
drop pannuvaanga**.

---
---

# 🎨 Input-la oru design vishayam

## Kaali field-um, நிரம்பina field-um **vera-aa theriyum**

| Nilai | Look |
|---|---|
| **Kaali** | **Grey background** + soft border + grey text |
| **நிரம்பினadhu** | **White background** + **strong border** + dark bold text |

**Yen?** Form-a paathu **enna migudhi** nu **label padikkaama** theriyanum.

```
Programme     [ RN                    ]   ← white = aachu
Track         [ Traditional           ]   ← white = aachu
Site          [ Choose a site…        ]   ← GREY = migudhi!
Sitting       [ No separate sitting   ]   ← GREY = migudhi
```

📌 **Colour mattum illa — border-um maarum.** So colour-blind
per-um paakka mudiyum.

---
---

# ✅ #11-la ninaivula vekka — naalu vishayam

| # | Vishayam |
|---|---|
| **1** | **Code-a namma type panna maattom** — graduation term-la irundhu derive aagum |
| **2** | **Valadhu pakkam identity live-aa theriyum** — naalu field select pannumbodhu antha chip உடனே உருvaagum |
| **3** | **Census headcount = ACEN denominator.** Create-la optional, Edit-la maathinaa **warning** |
| **4** | **Exactly onnе cohort irundhaa BLOCK.** Onnu mattum vera-nnaa **sollum**, block panna maattom |

---

## ❓ Dev kekkalaam

| Kelvi | Badhil |
|---|---|
| *"Code field DB-la irukkumaa?"* | **Store panna vேndaam** — graduation term-la irundhu compute pannalaam. Aana **store pannaa-um** ok, query easy aagum |
| *"Census headcount-a roster-la irundhu count pannalaamaa?"* | ❌ **Mudiyaadhu.** Client *"start fresh"* nu sonnaanga — pazhaya cohort-la **census 54, aana roster-la 36 mattum** irukkum. So **stored field** venum |
| *"census_date field irukkaa?"* | ⛔ **Schema-la ILLA.** Idhu **Day 3-la irundhu pending**. #11-oda mukkiya field |
| *"Collision check backend-la venumaa?"* | ✅ **Aamaam** — UI-la check pannurom, aana **DB-la unique constraint** venum (code + programme + track + site + sitting) |

---

*#9 · #10 · #14 · #11 mudinjuduchu. Adutha part → **#12 Advance**.*
