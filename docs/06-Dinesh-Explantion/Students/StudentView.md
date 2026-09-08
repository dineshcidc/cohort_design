# 🧑 #16 Student View — Simple Explanation (Dinesh-ku)

> **Moonu tab. Ovvondrum oru kelvi-kku badhil.**
> Indha file-oda mukkiya part = **§6 data engendhu varudhu**.

---

## 1️⃣ Indha page edhukku?

Student list-la oru row click pannaa → **indha page**.

```
#/students/274378/overview
#/students/274378/timeline
#/students/274378/grades
```

Tab **URL-la irukku** — so refresh pannaalum antha tab-e irukkum, and
**link anuppalaam**.

---

## 2️⃣ ⚠️ Mudhalla idhu puriyanum

> **Indha page-la ONDRUM type panna mudiyaadhu. Idhu PADIKKURA page.**

Ella data-vum **vera menu-la irundhu** varudhu. Inga **onnē button** —
**"Record change"** → adhu **#18** page-ku kootitu poidum.

Adhaan §6-la ovvoru data-vukkum *"yaaru, engе add pannaanga"* nu
solli irukken.

---

## 3️⃣ Mela header — ella tab-lum theriyum

```
Adebayo, Corinne              [Reinstated]  [Record change] [⋯]
274378 · 0527 RN · Martin

┌ Position ─────────────┬ Started ─────────┬ Expected completion ┐
│ ●━●━●━●━○  4 / 5      │ Spring 2026      │ Spring 2027         │
│ 0527 RN ·             │ joined at sem 2  │ if they progress    │
│ Advance to Sem 5      │                  │ each term           │
└───────────────────────┴──────────────────┴─────────────────────┘
```

**Moonu stat mattum, naalu illa.** Naalaavadhu *"Cohort"* nu irundhadhu —
adhu **peru-kku keezhe already** irukku. Onnē vishayathai rendu thadava
solradhu.

**Position mattum click aagum** → cohort page. *"Semester 4 of 5"* padikkura
aal **udanே** *"endha cohort?"* nu kekkuvaaru.

---

## 4️⃣ Moonu tab — ovvondrum edhukku?

| Tab | Kelvi | Badhil |
|---|---|---|
| **1. Overview** | *"Ippo enga irukkaanga?"* | **Ippo** oda nilai |
| **2. Timeline & Cohort History** | *"Eppadi inga vandhaanga?"* | **Nேṟṟu** — muzhu history |
| **3. Course & Grade Progress** | *"Enna padichaanga, pass aanaangala?"* | **Course** wise |

Adhaavadhu — **ippo · munnadi · course.**

---

## 5️⃣ Ovvoru tab-lum enna irukku?

### 📋 Tab 1 — Overview

| Enna | Eppo theriyum |
|---|---|
| 🔴 **Problem band** | Student exception-la irundhaa **mattum**, mela |
| 🎯 **Programme journey** | Eppovum — semester 1…5 vari, ippo enga-nu |
| 👤 **Student card** | ID · programme · track · site · sitting |
| 🎓 **Cohort placement card** | Cohort · eppadi join pannaanga · original cohort · census date |
| 📝 **Note** | Note irundhaa mattum |

**Yen journey mudhalla, field list illa?**

Field list oru **database row**-ku stylesheet potta maadhiri. Director
kekkura kelvi *"enga irukkaanga · inga thaan start pannaangala · eppo
mudippaanga"*. Adhula **onnu mattum thaan field** — mathadhu rendum
**relationship**. Adhaan vari mudhalla.

⚠️ **Munnaadi irukkura semester grey pannakoodaadhu.** Academic course
**order illaama** eduppaanga. Adhaan avanga **outline** aa irukku,
"mudinjadhu" maadhiri illa.

---

### 🕐 Tab 2 — Timeline & Cohort History

> **Idhu thaan indha module-e irukkiradhukku kaaranam.**

Client-oda vaarthai (Q15):

> *"Students who reinstate are typically lost in the count because no one
> really goes back to see where they started."*

**Design decision — feed illa, CHAPTER:**

| ❌ Saadhaarana timeline | ✅ Namma design |
|---|---|
| Dot-gal date order-la, ondrudan ondru | **Cohort = spine.** Ovvoru cohort-um oru **chapter** |
| *Eppo* nadandhadhu theriyum | *Eppo* **and** **ENDHA COHORT-la** nadandhadhu theriyum |

Client **ippo edhai izhakkiraangalo adhеye** flat feed-um izhakkum.

**Chapter header-la moonu badge:** `Original` · `Current` · `Graduating`.

⚠️ **`Original` thaan mukkiyam.** Reinstated student-oda completion
**avanga MUDHALLA start panna cohort-ku** thaan poagum — graduate aagura
cohort-ku illa (Q16).

**Pazhaiya-dhu mudhalla** (oldest first). Dashboard feed pudhusu mudhalla —
adhu *"naan illaadhappo enna nadandhadhu"*. Idhu *"ivanga eppadi inga
vandhaanga"* — **payanam onnē vazhi thaan padikkum.**

---

### 📚 Tab 3 — Course & Grade Progress

Semester wise **block**, ovvoru block-lum antha semester-oda course.

| Cell-la enna | Artham |
|---|---|
| ✅ Letter grade | Pass aanaanga |
| 🔴 Letter grade (red) | Fail — client *"failing grade poattu row-a red pannuvom"* |
| ⏳ `I` | Incomplete |
| ⬜ Kaali | Innum varala |

**Rendu vishayam client-oda handbook-la irundhu:**

| Course vagai | Pass mark |
|---|---|
| **Nursing** (`NUR`) | **75%** |
| **Academic** (BIO · ENG · MTH…) | **70%** |

So `NUR 112`-la C-um `BIO 201`-la C-um **onnē illa**. Adhaan ovvoru
row-um **thanoda pass mark**-a kaatudhu.

**Repeat panna course:** pudhu grade **periyadhaa**, pazhaya attempt
**adichu (strike)** pakkathula. Client Q3: *"rendu attempt-um theriyanum"*.

⚠️ **Dosage gate-ku idam illa.** Handbook: sila course-la *"dosage
calculation 85% venum"*. Adhu **course-ukku ULLE** oru gate — thani
course illa, so **column illa**. **Endha course-la nu namakku theriyaadhu**
— adhaan **Betty-kku question 4**. Screen-la **theliva sollirukkom**,
maraikkala.

---

## 6️⃣ ⭐ DATA ENGENDHU VARUDHU?

> **Neenga kettadhu idhu thaan. Dev team-um idhеye kekkuvaanga.**

| Data | Yaaru sேrpaanga | **Endha menu-la** | Profile-la **enga theriyum** |
|---|---|---|---|
| Peru · ID · programme · site | Admin | **#17 Add student** | Header + Overview *Student* card |
| **Cohort placement** | Admin | **#14 Add students** *(illa #17-la cohort select)* | Header *Position* · Overview *Cohort placement* · Timeline chapter |
| **Original / Reinstated** | Admin | **#14** *(illa #18 Reinstate)* | Overview *How they joined* · Timeline badge |
| **Semester number** | ⚠️ **Yaarum type panna maatanga** | **#12 Advance cohort** *(cohort muzhusaa nagarum)* | Header track · Overview journey |
| **Graduated** | Admin | **#13 Graduate cohort** | Status · Timeline *Graduated* |
| **Status maatram** (Incomplete · fail · withdraw · opt out) | Admin | **#18 Record change** | Status chip · Overview red band · Timeline event |
| **Grade (letter)** | Instructor / Admin | **#8 Progression Tracker** *(antha grid)* | **Grades tab** cell |
| Note | Admin | #17 illa #18 | Overview note / red band |
| Census date · intake term | Admin | **#11 Cohort create/edit** | Overview *Cohort placement* |

### Moonu vishayam idhula kavanikkanum

**1. Semester-a yaarum type panna maataanga.**
**#12 Advance** panna **cohort muzhusaa** nagarum. Adhaan `0527 RN`-la
irukkura **ellarukkum** onnē neram semester maarum. Oruthanoda semester-a
mattum thani-yaa maatta mudiyaadhu — **antha cohort-e** nagaranum.

**2. Grade inga type panna mudiyaadhu — #8-la thaan.**
Indha tab **grade-a kaatum**, **vaangaadhu**. Grade poduradhu
**#8 Progression Tracker** (naalaikku design pannuvom).

**3. Timeline-la yaarum ondrum type pannala.**
Timeline **thaanaa** urvaagudhu — cohort join + #12 advance + #13 graduate
+ #18 record change, ellaam sேrndhu. **Thani "timeline" form kidaiyaadhu.**

> ⚠️ **PM-ku:** aana **database-la `student_events` table venum**. Illaati
> *"eppo nadandhadhu"* nu sollavே mudiyaadhu.

---

## 7️⃣ Oru example — Corinne Adebayo (`274378`)

| Enna theriyum | Engendhu vandhadhu |
|---|---|
| Peru · `274378` · RN · Martin | **#17** |
| Ippo `0527 RN`, **semester 4** | **#12 Advance**, rendu thadava (2 → 3 → 4) |
| **Reinstated**, semester **2**-la join · Spring 2026 | **#14** |
| Original cohort **`0526 RN · Martin`** | **#14** — *completion **idhukku** thaan poagum* |
| Timeline-la **rendu chapter** | `0526 RN` → seam → `0527 RN` |

**Indha kadaisi vari thaan product-oda mudhal value.** Client-oda
Excel-la `0526 RN` **azhinjirukkum** — sheet rename aagi. Inga
**rendum irukku.**

---

## 8️⃣ Dev team kekkalaam

| Kelvi | Badhil |
|---|---|
| *"Profile-la edit panna mudiyuma?"* | **Illa.** Padikkura page. `⋯` menu-la *Edit* → **#17** |
| *"Timeline table venuma?"* | **Aamaa — `student_events`.** Ippo demo-la derive pannirukkom |
| *"Grade enga store aagum?"* | Thani **grade table** — student × course × attempt. **#8** ezhudhum |
| *"Semester student-la store pannava?"* | ⚠️ **Illa — COHORT-la.** Student cohort-a point pannuvaan |
| *"Original cohort edhukku?"* | **ACEN completion rate.** Reinstated-oda completion **original cohort-ku**, Q16 |
| *"3 tab-um onnē API-ya?"* | Student + cohort + roster + events + grades. **Tab wise pirikkalaam** |

---

## 9️⃣ Pending

| # | Vishayam | Yaaru |
|---|---|---|
| 1 | `student_events` table | **PM** |
| 2 | Grade table (attempt history kooda) | **PM** |
| 3 | **Dosage 85%** — endha course? | **Betty** *(question 4, anuppiyaachu)* |
| 4 | *Open in Progression Tracker* · *Print record* — innum wire pannala | **Namma** — #8 kazhichu |

---

*Ezhudhinadhu 2026-09-08 (Day 7). Example-la irukkura number ellaam
**demo data-la irundhu script vachu** edukkapattadhu.*
