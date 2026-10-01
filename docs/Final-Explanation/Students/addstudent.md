# Add student

**Oru vari:** College-la **pudhu student-a create** panra page. Batch-la podradhu optional — apram-um podalaam.

**Enga:** Students → mela right **+ Add student** → `#/students/new`

---

## Mudhalla — rendu vera velai

| Page | Enna pannum |
|---|---|
| **Students → Add student** *(indha page)* | **Aala** create pannum — peru, number, email |
| **Cohorts → batch → Add students** | Already irukkura aala **batch-kulla** podum |

👉 Normal vazhi: **Add student** (batch illaama) → apram cohort-la **Add students → Original intake**.

---

## Page-oda amaippu

```
LEFT                                        RIGHT
Add student                                 STUDENT STATUS
"A student can be admitted before           Lindengard, Freya
 there is a cohort for them"                20264152 · ADN · not yet assigned
                                            Not yet assigned to a cohort
NAME                                        "This student will remain unassigned
  First name * [Freya]                       until they are added to a cohort."
  Last name *  [Lindengard]                 [Cancel] [Add student]
  "Lists will show Lindengard, Freya"

STUDENT NUMBER
  Student number * [20264152]
  "Must be 8 digits and unique to each student."

CONTACT
  Personal email  [freya@gmail.com]

PLACEMENT
  Cohort   [Not yet assigned to a cohort v]
  Program  [ADN v]
```

**4 card left-la**, right-la live preview + button.

---

## Card 1 — Name

| Field | Kattaayam? |
|---|---|
| **First name** | **Aamaa** |
| **Last name** | **Aamaa** |

- Keezhe: *"Lists will show Lindengard, Freya — their own page shows Freya Lindengard."*
- Yen rendu field? List-ellaam **last name vechu sort** *(Betty Excel maadhiri)*

---

## Card 2 — Student number

| Field | Kattaayam? |
|---|---|
| **Student number** | **Aamaa** |

- Hint: *"Must be 8 digits and unique to each student."*
- **Already irukkura number** pottaa → 🔴 **block**
  - Field keezhe: *"Already used by Talia Brennan."*
  - Right-la red alert: *"That number belongs to someone else"* + andha student link
- **8 digit illaati** *(ex: 12AB, 2026400)* → 🔴 **block**: field keezhe *"Must be 8 digits, numbers only."*, save button velai seyyaadhu. *(Betty, 2026-10-01 — munnaadi 6 digit, info mattum)*

---

## Card 3 — Contact

| Field | Kattaayam? |
|---|---|
| Personal email | Illa |

- *"Optional. Used for post-graduation communication, including the six-month employment survey."*
- Hint: *"Enter the student's personal email address rather than their college email."*
- Thappu format *(ex: freya@gmail)* → 🔴 **block**: *"This does not look like an email address…"*
- Idhu thaan Graduated cohort-la **Six-month survey → Copy emails**-la varum

---

## Card 4 — Placement *(optional)*

**Cohort dropdown:**
- **Not yet assigned to a cohort** *(default)*
- Illa **ippo odura 8 batch**-la onnu *(graduated batch varaadhu)*

**Batch choose pannala-na:**
- **Program** dropdown: Not decided · ADN *(5 semesters)* · PN *(3 semesters)*
- Hint: *"What they were admitted to."*

**Batch choose pannaa:**
- Program **lock** — *"Set by the cohort."* → ex: ADN · Traditional
- Keezhe thaane varum: **Site · Sitting · Joins at · Cohort intake**

---

## Right side

**"Student status"** — live preview:
- Peru type pannura varaikkum **student card varaadhu** *(pazhaya "New student" placeholder card illa)*
- Peru pottadhum: **Lindengard, Freya** · 20264152
- *ADN · not yet assigned* / *No program yet* / batch-na *ADN · Traditional · Martin*

**Batch illaati:** **Not yet assigned to a cohort** — *"This student will remain unassigned until they are added to a cohort."*

**Batch choose pannaa:** *"Added to the roster at semester 5 as original intake, so census goes from 34 to 35."*
- Census date already poayiduchu-na 🟠 **warning mattum, block illa**: *"Census closed on …, so this raises a frozen figure by 1…"*

**Button:** **Add student**
- **First name + Last name + Student number** illaati work aagaadhu → *"First name, last name and student number are required."*
- Email thappu-na → *"Fix the personal email, or leave it empty."*

---

## Add student click pannaa

1. Popup: **"Add this student?"** — *"A student number is typed once and lived with. Check it before the record is made."*
2. Peru + number + program kaattum
   - Batch illaati: *"Not yet assigned to a cohort, so they will show under Not studying until someone places them."*
   - Batch irundhaa: *"Joins 1226 ADN at semester 5 as original intake, and will show under Active. Census 34 → 35."*
3. **Add student** → Students list-ku pogum — avanga vandha tab thaane open aagum *(Not studying / Active)*

---

## Betty steps

**Pudhu student, batch innum illa:**
1. Students → **+ Add student**
2. **First name**, **Last name**
3. **Student number** *(6 digit)*
4. Personal email *(irundhaa)*
5. Cohort → **Not yet assigned to a cohort**, Program → ADN
6. **Add student** → popup → **Add student**
7. Student **Not studying** tab-la *"Awaiting placement"*-aa varuvaanga — Cohort cell **"—"**
8. Batch ready aanadhum → Cohorts → batch → **Add students → Original intake** → avanga

---

## Edit student — adhe page

- Profile → **⋯** → **Edit student details**
- Adhe 4 card, values fill aagi irukkum
- Button **Save changes**

---

## Kettaa sollu

- **"Batch illaama create pannalaamaa?"** Aamaa. Go-live-la ellaarum apdi thaan *(Betty Q8)*
- **"Same number rendu per?"** Block. Apram pirikka mudiyaadhu
- **"Program yen lock?"** Batch choose pannaa program batch-oda thaan
- **"Email kattaayamaa?"** Illa. Aana graduate-ku munnadi venum *(survey)*

## Testing team — prototype

- **Add student click pannaa pudhu student nejamaave list-la varuvaanga** — aana **session mattum** *(refresh pannaa poayidum, database illa)*
- Batch illaati → **Not studying** tab · *Awaiting placement* · Cohort cell **"—"** *(pazhaya "Admitted Fall 2026" illa)*
- Batch irundhaa → **Active** tab + andha cohort-oda **Roster**-la *Original intake*-aa · cohort census **+1** · Active students **+1**

## ⚠️ Kandupidichadhu — rendu vazhi, semester rule mattum vera

Inga **Cohort** choose pannaa:
- *"Joins at Semester 5"* — batch **ippo odura semester**-la
- **Original intake**-aa roster-la podum · **Census yerum (+1)** *(2026-10-01 — munnaadi "does not move" nu irundhudhu, ippo fix)*
- Census date poayiduchu-na **warning mattum, block illa** — Cohorts → Add students → Original intake maadhiri-ye

Aana **Cohort → Add students → Original intake**-la:
- **Semester 1**
- **Census yerum**

| | Add student form-la batch | Cohort → Add students |
|---|---|---|
| Endha semester | Batch ippo irukkura semester *(ex: 5)* | Original = **1**, Reinstated = poana semester |
| Census | **Yerum (+1)** · census poayiduchu-na warning | Original = **yerum** · adhe warning |
| Original / Reinstated? | **Original intake** thaan *(choice illa)* | Betty choose pannanum |

👉 Census ippo rendu vazhi-laiyum orey rule. Aana semester innum vera — pudhu student Sem 5-la join aagudhu.

**Suggestion:** Semester-um orey rule-aa irukkanumaa nu Dinesh / dev team mudivu.
