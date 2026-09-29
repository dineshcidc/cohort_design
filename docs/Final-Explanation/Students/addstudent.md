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
Add student                                 THIS STUDENT WILL BE
"A student can be admitted before           Lindengard, Freya
 there is a cohort for them"                264152 · ADN · not placed
                                            "No cohort yet. They appear under
NAME                                         Not studying…"
  Given name  [Freya]
  Surname *   [Lindengard]                  [Cancel] [Add student]
  "Lists will show Lindengard, Freya"

STUDENT NUMBER
  Student number * [264152]
  "Six digits, as on their record."

CONTACT
  Personal email  [freya@gmail.com]

PLACEMENT
  Cohort   [Not placed yet v]
  Program  [ADN v]
```

**4 card left-la**, right-la live preview + button.

---

## Card 1 — Name

| Field | Kattaayam? |
|---|---|
| Given name | Illa |
| **Surname** | **Aamaa** |

- Keezhe: *"Lists will show Lindengard, Freya — their own page shows Freya Lindengard."*
- Yen rendu field? List-ellaam **surname vechu sort** *(Betty Excel maadhiri)*

---

## Card 2 — Student number

| Field | Kattaayam? |
|---|---|
| **Student number** | **Aamaa** |

- Hint: *"Six digits, as on their record."*
- **Already irukkura number** pottaa → 🔴 **block**
  - Field keezhe: *"Already used by Talia Brennan."*
  - Right-la red alert: *"That number belongs to someone else"* + andha student link
- **6 digit illaati** *(ex: 12AB)* → 🔵 info mattum, **block illa**: *"Not the college's usual student number…"*

---

## Card 3 — Contact

| Field | Kattaayam? |
|---|---|
| Personal email | Illa |

- *"Used to reach them after they graduate, for the six-month employment survey."*
- Hint: *"Their own email, not the college one — that stops working when they leave."*
- Thappu format *(ex: freya@gmail)* → 🔴 **block**: *"This does not look like an email address…"*
- Idhu thaan Graduated cohort-la **Six-month survey → Copy emails**-la varum

---

## Card 4 — Placement *(optional)*

**Cohort dropdown:**
- **Not placed yet** *(default)* — *"admitted, awaiting a cohort"*
- Illa **ippo odura 8 batch**-la onnu *(graduated batch varaadhu)*

**Batch choose pannala-na:**
- **Program** dropdown: Not decided · ADN *(5 semesters)* · PN *(3 semesters)*
- Hint: *"What they were admitted to."*

**Batch choose pannaa:**
- Program **lock** — *"Set by the cohort."* → ex: ADN · Traditional
- Keezhe thaane varum: **Site · Sitting · Joins at · Cohort intake**

---

## Right side

**"This student will be"** — live preview:
- **Lindengard, Freya** · 264152
- *ADN · not placed* / *No program yet* / batch-na *ADN · Traditional · Martin*

**Batch illaati:** *"No cohort yet. They appear under Not studying on the students list until someone places them…"*

**Button:** **Add student**
- **Surname + Student number** illaati work aagaadhu → *"A surname and a student number are needed."*
- Email thappu-na → *"Fix the personal email, or leave it empty."*

---

## Add student click pannaa

1. Popup: **"Add this student?"** — *"A student number is typed once and lived with. Check it before the record is made."*
2. Peru + number + program kaattum
3. **Add student** → Students list-ku pogum

---

## Betty steps

**Pudhu student, batch innum illa:**
1. Students → **+ Add student**
2. Given name, **Surname**
3. **Student number** *(6 digit)*
4. Personal email *(irundhaa)*
5. Cohort → **Not placed yet**, Program → ADN
6. **Add student** → popup → **Add student**
7. Student **Not studying** tab-la *"Awaiting placement"*-aa varuvaanga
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

- **Add student click pannaa list-ku pogum, aana pudhu student list-la varaadhu.** Database illa
- Add students *(cohort)* list-la-yum varaadhu

## ⚠️ Kandupidichadhu — rendu vazhi, rendu rule

Inga **Cohort** choose pannaa:
- *"Joins at Semester 5"* — batch **ippo odura semester**-la
- *"The census figure this cohort is measured against does not move"*

Aana **Cohort → Add students → Original intake**-la:
- **Semester 1**
- **Census yerum**

| | Add student form-la batch | Cohort → Add students |
|---|---|---|
| Endha semester | Batch ippo irukkura semester *(ex: 5)* | Original = **1**, Reinstated = poana semester |
| Census | Maaraadhu | Original = **yerum** |
| Original / Reinstated? | **Sollala** | Betty choose pannanum |

👉 Pudhu student Sem 5-la join panna mudiyaadhu. Idhu completion kanakku-la thappu varalaam.

**Suggestion:** inga Cohort field-a **eduthudalaam** — batch-la poda **cohort → Add students** mattum. Illa inga-yum **Original / Reinstated** kekkanum. Dinesh / dev team mudivu.
