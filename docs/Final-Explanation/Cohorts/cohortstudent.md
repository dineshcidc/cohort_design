# Add students — batch-kulla students serkka

**Oru vari:** Oru batch-kulla students-a serkkura page. **Rendu vazhi** — pudhu student-aa, illa thirumba varra student-aa.

**Enga:** Cohorts → batch open → **+ Add students**
*(Graduated batch-la indha button illa)*

---

## Mudhalla — rendu vazhi (door)

| | Original intake | Reinstated joiner |
|---|---|---|
| **Yaaru** | Pudhu student. Batch-oda **aarambathula** irundhu | Vera batch-la irundhu **nadula thirumba** varravanga |
| **List-la yaaru varuvaanga** | Endha batch-lum illaadha students | Oru batch-la irundhu **veliya poanavanga** |
| **Endha semester** | **Semester 1** eppovum | Avanga **poana semester** *(Betty maathalaam)* |
| **Census count** | **Yerum** (+1) | **Maaraadhu** |
| **Completion kanakku** | **Indha batch**-la count | **Pazhaya batch**-la count *(Betty Q16)* |

🔑 **Idhu thaan mukkiyam.** Thappu vazhi choose pannaa completion rate thappu aagum. Adhanaala **Step 1-la mudhalla** idha choose pannanum.

---

## Page-oda amaippu

```
LEFT                                          RIGHT
-------------------------------------------   ---------------------------
Add students                                  THIS ADD
0827 PN · Stand-Alone · Bibb · p.m.           Selected          2
                                              Joining as        Original intake
(1) How are they joining?                     Entering at       Semester 1
    ( ) Original intake   ( ) Reinstated
                                              [Cancel] [Add 2 to cohort]
(2) Choose students
    Find by name or ID...   Select all        WHAT THIS WILL CHANGE
    [x] Freya Lindengard    Spring 2027       Active students   16 -> 18
    [x] Gaspard Mwangi      Spring 2027       Census headcount  16 -> 18
    [ ] ...
                                              (orange) Census closed on
(3) Review before adding                      Sep 2, 2026 ...
```

**3 step, mela irundhu keezhe.** Step 3 yaaraiyaavadhu tick panna appuram thaan varum.

---

# Flow 1 — Original intake (pudhu student)

**Example:** 0827 PN · Stand-Alone · Bibb · p.m. *(Sem 1, 16 per)*
**Serkka:** Freya Lindengard, Gaspard Mwangi

## Step 1 — How are they joining?

- **Original intake** select *(default idhu thaan)*
- Card-la: *"Counted in the census headcount — the denominator of this cohort's completion rate."*
- Census headcount **increases** · Chooses from **8 students not yet in a cohort**

## Step 2 — Choose students

- List = **endha batch-lum illaadha 8 students**
- Columns: Student *(peru + ID)* · **Entered** *(join panna term)*
- **Find by name or ID** box · **Select all** · **Clear all**
- Row click pannaalum tick aagum

**Indha 8 per enga irundhu?**
- **Students → Add student** form-la create panni, **cohort choose pannaama** vittavanga
- Students list-la *"not placed"*-aa irukkura adhe aalunga

## Step 3 — Review before adding

- Tick panna students **chip**-aa varuvaanga. **✕** click pannaa remove
- *"All 2 enter at semester 1 and join the census headcount."*
- Semester choose panna **vazhi illa** — original = eppovum Sem 1

## Right side

**This add:** Selected **2** · Original intake · **Semester 1**

**What this will change:**

| | Munnadi | Appuram |
|---|---|---|
| Active students | 16 | **18** |
| Census headcount | 16 | **18** |

**Orange warning** — census date already poayiduchu-na:
> *"Census closed on Sep 2, 2026, so this raises a frozen figure by 2. Correct while loading existing students in — check twice otherwise, because every completion rate for this cohort divides by it."*

- **Block illa.** Go-live-la pazhaya students-a load pannum podhu idhu sari *(Betty Q8)*
- Matha neram → *"sure-aa?"* nu check

---

# Flow 2 — Reinstated joiner (thirumba varra student)

**Example:** 0527 ADN · Traditional · Martin · a.m. *(Sem 4, 36 per, census 41)*
**Serkka:** Georgia Pemberton *(1226 ADN-la Sem 4 fail)*

## Step 1

- **Reinstated joiner** select
- Card-la: *"Excluded from this cohort's completion rate, permanently. Counts toward the cohort they originally started in."*
- Census headcount **unchanged** · Chooses from **4 students who have exited one**

## Step 2 — Choose students

- List = **batch-la irundhu veliya poanavanga**, **adhe program mattum** *(ADN batch-ku ADN)*
- Columns:

| Column | Ex |
|---|---|
| Student | Georgia Pemberton · 20249110 |
| Came from | **1226 ADN · Martin** · left Sem 4 · May 15, 2026 |
| How they left | **Unsuccessful — nursing** |

**Indha list enga irundhu?**
- Student profile → **Record a change** → Withdrew / Unsuccessful / Opted out potta students
- Automatic-aa inga varuvaanga

## Step 3 — Where each of them enters

- Ovvoru student-kkum **Entry semester** dropdown
- Default = **avanga poana semester** → Georgia **Semester 4**
- Dropdown hint: *"where they left"* · *"where this cohort is now"*
- Keezhe: *"Defaulted to the semester each student left. Change it if the Director has placed them elsewhere."*

## Right side

**This add:** Selected **1** · Reinstated joiner · **Semester 4**

**What this will change:**

| | Munnadi | Appuram |
|---|---|---|
| Active students | 36 | **37** |
| Census headcount | 41 | **41** *(maaraadhu)* |

✓ *"Completion rate stays measured against 41. This student counts toward the cohort they originally started in."*

---

## Add click pannaa enna aagum

1. **Roster tab**-ku poagum
2. Mela blue message:
   - Original: *"2 students added as original intake — Counted in the census headcount, so counted in this cohort's completion rate."*
   - Reinstated: *"… added as reinstated joiners — Excluded from this cohort's completion rate…"*
3. Pudhu rows **blue highlight + "New"** tag
4. Entry column: **Original intake** / **Reinstated · Sem 4**
5. Header count-um maarum *(Active 18 / Census 18)*

**Confirm popup illa.** Right side-la enna maarum nu already kaattudhu — adhu thaan confirm.

---

## Betty steps — short

**Pudhu student:**
1. Batch → **Add students**
2. **Original intake**
3. Students tick
4. Right-la numbers check
5. **Add N to cohort**

**Thirumba varra student:**
1. Ippo andha semester odura batch → **Add students**
2. **Reinstated joiner**
3. Student tick *(Came from, How they left paaru)*
4. Entry semester check
5. **Add N to cohort**

---

## Kettaa sollu

- **"Original-la yen semester choose panna mudiyala?"** Original = aarambathula irundhu. Eppovum Sem 1
- **"Reinstated census-a yen yethala?"** Census = mudhal naal count. Avanga appo indha batch-la illa
- **"Door-a appuram maathalaamaa?"** Illa. *"This cannot be changed later without correcting the cohort's reported figures."*
- **"PN student ADN batch-la reinstate aagalaamaa?"** Illa. List-la adhe program mattum *(handbook rule)*
- **"Graduated batch-la add?"** Button illa. Link type pannaa page varum, aana warning: *"This cohort has graduated…"*

## Testing team kandupidikkalaam — prototype

- Add aanadhu **indha browser tab-la mattum** irukkum. Tab close pannaa poayidum. Database illa
- Add pannina student **cohort page-la mattum** varuvaanga. **Students list, Tracker, Dashboard-la maaraadhu** — anga innum *"not placed"* / pazhaya count thaan
- Demo-la ellaa batch-oda census date-um **already poayiduchu**, so Original-la eppovum orange warning varum
- Students → Add student-la **cohort illaama** create panna pudhu student Students list-la *(Not studying)* varuvaanga, **inga Original intake list-laiyum varuvaanga** *(session mattum, 2026-10-01 muthal)*. Admitted term column-la *"—"*, en-na form-la andha field illa
- Add student form-laye **cohort choose** pannaa → andha cohort Roster-la Original intake-aa varuvaanga, census **+1** — census date poayiduchu-na warning, block illa *(inga Original door maadhiri-ye)*
