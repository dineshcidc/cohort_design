# 🔥 Progression Tracker — In progress

## 🧠 Mudhalla idhu mattum purinjukko

Betty-kitta ippo oru **Excel** irukku:

```
             NUR 112   BIO 201   NUR 113
Chidi          A         B         A
Cole           B         A         D      ← fail
Iris           A         A         I      ← incomplete
```

- **Kuththa (row)** = student
- **Kuruka (column)** = course
- **Ulla (cell)** = grade

👉 **Progression Tracker = indha Excel, app-kulla.** Adhu mattum thaan.

---

## 👣 Betty eppadi use pannuvaanga — step by step

### Step 1 — Tracker open

Sidebar → **Progression Tracker**

### Step 2 — "In progress" select

Mela rendu button: **In progress** | Graduated
👉 **In progress** = ippo padikkura batch

### Step 3 — Batch select

Dropdown-la batch choose pannu → ex: **0527 ADN**
👉 Andha batch-oda students + courses table-la varum

### Step 4 — Grade podu

Cell-la click → letter type → **Enter**
👉 Enter adichaa **keezhe adutha student**-ku poagum. Excel maadhiri

### Step 5 — Save

Mela **Save changes** click ✅

**Adhu thaan. 5 step.**

---

## ⌨️ Cell-la enna type pannalaam

- **A B C D F** → grade
- **I** → Incomplete (innum mudikkala)
- **W** → course-a vittutaanga
- **V** → ✓ (grade illaama pass)
- **E** → Exempt (NUR 209-la mattum)

---

## 🎨 Row-la colour yen?

- **Nalla student** → vellai row
- **Problem student** → colour row
- Right side **Notes**-la problem enna nu **vaarthai-la** varum

👉 Colour paatha udane **"idhu problem student"** nu theriyum.

---

## ⚡ Bulk entry — fast-aa grade poda

Semester end-la **36 student-ku** orey course grade podanum. Appo:

1. **Bulk entry** button click
2. **A ↵ B ↵ C ↵ ...** — type, Enter, type, Enter
3. Keezhe count: **"24 left"** → **"Column complete ✓"**
4. **Done** → **Save changes**

---

## 🔘 Matha button — chinna vishayam

- **Full view** → table full screen (Esc = close)
- **Print** → print
- **Status filter** → problem students mattum paakka

---

## ❓ Kettaa sollu

- **"Idhu enna page?"** → Students grade poda. Excel-ku badhil
- **"Yaaru use pannuvaanga?"** → Secretaries, dhinamum
- **"Save pannalaati?"** → Warning varum
- **"Graduated batch-la grade podalaamaa?"** → Illa → `graduated.md`

---

## ⚠️ Testing team-ku

- Prototype-la **grade Save aagaadhu** — "saved" nu varum, aana cell pazhaya maadhiri aagidum. **Bug illa**, dev team pannuvaanga
- Grade pottaa **row colour maaraadhu** — adhuvum bug illa

---

## 🙋 Dinesh-oda doubts

### 1. A B C D F and matha symbol — meaning enna?

**School marks maadhiri thaan.** Faculty mark kudupaanga, Betty letter-aa podu vaanga.

| Type | Varum | Meaning |
|---|---|---|
| **A** | A | Romba nalla mark ✅ |
| **B** | B | Nalla mark ✅ |
| **C** | C | Pass ✅ |
| **D** | D | Fail ❌ |
| **F** | F | Fail ❌ |
| **I** | I | **Incomplete** — course innum mudikkala. ~30 naal-kulla mudichaa grade varum |
| **W** | W | **Withdraw** — andha oru course-a mattum vittutaanga. Program-la innum irukkaanga |
| **V** | ✓ | **Grade illaama pass** — requirement mudinjadhu, letter illa |
| **E** | E | **Exempt** — NUR 209 edukka theva illa. Mobility/Transition students mattum |

- 🔑 **Pass mark:** Nursing course (NUR...) = **75%** · Matha course (BIO, ENG...) = **70%**
- Fail grade pottaa → cell-la letter **sivappu**
- ⚠️ Endha letter = endha % nu app-la illa — adhu college-oda grade scale

---

### 2. "Problem student" — yaar mudivu pannuvaanga? Edhai vechu?

**Grade vechu illa. Student-oda STATUS vechu.**

- Ovvoru student-kkum oru **status** irukku — Active, Withdrew, Incomplete...
- Active = nalla student → **vellai row**
- Matha 8 status-la ethavadhu onnu = problem student → **colour row**

**Status yaar maathuvaanga?**
👉 **Betty** — student profile-la **"Record a change"** page-la
👉 Tracker-la **Notes cell mela mouse vechaa arrow** varum → click → adhe page

```
Student profile → Record a change → "Withdrew" select → Save
        ↓
Tracker-la andha row thaanaa colour aagum
```

⚠️ Tracker-la **D** type pannaa row thaanaa colour aagaadhu — status maathanum.

---

### 3. Notes add pannaa thaan problem student theriyumaa?

**Illa bro. Notes-a Betty type panna maattaanga. Adhu thaanaa varum.**

- Status maathinaa → row colour **+** Notes-la vaarthai **rendum thaanaa**
- Ex: status = Withdrew → Notes-la **"Withdrew"**
- Keezhe small-aa student-oda note irundhaa adhuvum (ex: *"NUR 211 · due Oct 2"*)
- Nalla student → Notes-la **"—"**

**Yen Notes-la vaarthai?** Print pannaa colour theriyaadhu. Vaarthai theriyum.

---

### 4. Bulk entry — enna, eppadi work aagum?

**Oru course-ku, ellaa student-kkum, orey thadavaiyaa grade poda.**

**Kadha:** Semester mudinjadhu. Faculty **NUR 211** mark list kuduthaanga — 36 per.

❌ **Bulk entry illaama:**
Cell click → type → cell click → type → ... 36 thadava click

✅ **Bulk entry-oda:**

```
1. "Bulk entry" button click
      → NUR 211 column select aagum
      → matha column ellaam mangalaa (dim) aagum
      → mudhal student cell ready

2. Type:  A  Enter
          B  Enter
          C  Enter   ← Enter = thaanaa keezhe adutha student
          ...

3. Keezhe bar sollum:  "NUR 211 · 24 left of 34"
                              ↓ type panna panna kammi aagum
                       "✓ Column complete"

4. "Next course" → adutha course column, adhe maadhiri
   "Done"        → bulk mode close

5. Mela "Save changes" ✅
```

- 🔑 **Mouse theva illa.** Keyboard mattum — letter, Enter, letter, Enter
- **"34" yen, 36 illa?** Withdraw / opt-out aana 2 per-ku grade vendaam — count-la illa
- Faculty list paathukittu type panna **romba fast**

---

## 🙋 Doubts — round 2

### 5. Grade vs Status — rendum vera vera

| | **Grade** | **Status** |
|---|---|---|
| Edhu pathi | **Oru course** result | **Student muzhusaa** — ippo enna nilai |
| Enga poduvaanga | **Tracker cell** | **Record a change** page |
| Screen-la | **Cell** letter (D/F = sivappu letter) | **Row colour** + **Notes** vaarthai |

**Example — Cole, NUR 211 fail:**

```
Step 1  Tracker-la NUR 211 cell-la "D"
        → andha cell mattum sivappu letter
        → row colour maaraadhu, Notes maaraadhu

Step 2  Betty → Cole profile → Record a change → "Unsuccessful — nursing" → Save
        → ippo thaan row colour + Notes-la "Unsuccessful — nursing"
```

👉 **Grade = "andha course-la enna aachu"** · **Status = "student ippo enna nilai-la"**

---

### 6. W, V, E — easy-aa

- **W** — **oru course mattum vittutaanga.** Ex: Iris BIO 201-a paadhiyila vittutaanga, aana matha course padikkuraanga. **Program-la irukkaanga.**
  ⚠️ **"Withdrew" status vera** — adhu **program-e vittutaanga**
- **V → ✓** — **Letter grade illaadha course-a pass pannitaanga.** A/B/C podaa mudiyaadhu, adhanaala **tick**
- **E** — **"Idhu unakku vendaam."** Mobility/Transition students-la sila per-ku NUR 209 edukka theva illa. Avanga cell-la **E**. Fail illa, pass illa — **exempt**. NUR 209 column-la mattum

---

### 7. Notes — Betty status pottaa thaan varumaa?

**Aamaa bro, correct ✅**

```
Betty → Student profile → "Record a change" → status choose → Save
          ↓
Tracker Notes-la andha status vaarthai + row colour — thaanaa
```

- Betty **Notes-la type panna maattaanga** — Notes-la type panra idam-e illa
- Status podaaa varaikkum → Notes-la **"—"**, row **vellai**
- Tracker-la Notes cell mela mouse vechaa **→ arrow** → click → adhe **Record a change** page
