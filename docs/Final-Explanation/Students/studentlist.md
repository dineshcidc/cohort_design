# Students — List page

**Oru vari:** College-la irukkura **ellaa student-um oru list-la**. *"Indha student yaaru, endha batch, ippo enna nilai?"* nu paakura page.

**Enga:** Sidebar → **Students** → `#/students`

---

## Page-la enna irukku

```
Students                                              [+ Add student]
198 active · 12 in exception · 79 graduated

[Active 198 | In exception 12 | Graduated 79 | Not studying 14]
                          Search name or ID...  Program  Track  Site  Cohort

STUDENT          PROGRAM       COHORT          SEMESTER  ENTRY      STATUS
Achebe, Amara    PN            0827 PN         1         Original   Active
264035           Stand-Alone   Stand-Alone·Bibb           intake
```

3 part: **Header** · **4 tab + filters** · **Table**

---

## 1. Header

- **Students** title
- Keezhe: **198 active · 12 in exception · 79 graduated**
- Right: **+ Add student** → pudhu student create *(adutha file)*

---

## 2. Naalu tab

| Tab | Count | Yaaru |
|---|---|---|
| **Active** | 198 | Ippo odura batch-la **padikkuravanga** |
| **In exception** | 12 | Active-la **problem** irukkuravanga |
| **Graduated** | 79 | **Mudichavanga** |
| **Not studying** | 14 | Padikkala — **poanavanga** illa **innum batch-la podala** |

🔑 **In exception = Active-kulla oru part.** 12 per Active 198-laiyum irukkaanga.

```
Active 198  +  Graduated 79  +  Not studying 14  =  291 ellaa student-um
               (In exception 12 → Active 198-kulla)
```

Default tab **Active**.

---

### Tab 1 — Active (198)

**Yaaru:** Ippo odura batch-la irukkaanga, **withdraw / opt out aagala**.

- Fail, Incomplete irundhaalum **Active** thaan — avanga innum class-la irukkaanga
- 186 per **Active** status + 12 per problem-la

---

### Tab 2 — In exception (12)

**Yaaru:** Active-la irundhu, **problem** irukkuravanga.

| Status | Count | Artham | Ex |
|---|---|---|---|
| Incomplete | 5 | Assignment innum mudikkala, due date irukku | Talia · NUR 221 · due Oct 4 |
| Unsuccessful — nursing | 4 | Nursing course fail | Beckett · NUR 211 |
| Withdrawal in process | 2 | Withdraw paadhi-la | Cole · Started Sep 4 |
| Unsuccessful — academic | 1 | Academic course fail *(ex: SPH)* | Errol · SPH 106 |

👉 Dashboard-la **"In exception 12"** card — adhe 12 per.

---

### Tab 3 — Graduated (79)

**Yaaru:** Batch graduate aana students.

- Semester column **"—"** *(mudinjadhu)*
- Cohort-la graduated batch *(0525 ADN, 0825 PN)*

---

### Tab 4 — Not studying (14)

**Yaaru:** Active-um illa, Graduated-um illa. **Rendu vagai:**

| Vagai | Count | Status | Cohort column-la |
|---|---|---|---|
| **Innum batch-la podala** | 8 | Awaiting placement | *Admitted Fall 2026* |
| **Poanavanga** | 6 | Withdrew · Opted out · Unsuccessful | *Left 1226 ADN · Martin · Semester 4* |

**Ex:**
- **Freya Lindengard** — Awaiting placement · *Admitted Spring 2027* → Add students-la **Original intake** list-la varuvaanga
- **Georgia Pemberton** — Unsuccessful — nursing · *Left 1226 ADN · Martin · Semester 4* → Add students-la **Reinstated** list-la varuvaanga
- **Priya Nandan** — Opted out — temporarily · *Returning Fall 2027*

👉 Yen "All" tab illa? Indha 3 tab (Active + Graduated + Not studying) serndhaa **ellaarum** varuvaanga. Yaarum miss aaga maattaanga.

---

## 3. Filters

| Filter | Options |
|---|---|
| **Search name or ID…** | Peru illa ID type pannu. Ex: `Talia`, `264007` |
| **Program** | Any · ADN · PN |
| **Track** | Any · Embedded · Mobility/Transition · Stand-Alone · Traditional |
| **Site** | Any · Bibb · Martin |
| **Cohort** | Any · 12 batch *(ex: 1226 ADN — Traditional · Martin · p.m.)* |

- Filter pottaa blue border + value: **"Program: PN"**
- **Clear filter** button varum
- Match illaati → *"No students match"* + **Clear filters**
- Tab count *(198, 12…)* filter pottaalum **maaraadhu**

---

## 4. Table — ovvoru column

| Column | Enna | Ex | Enga irundhu |
|---|---|---|---|
| **Student** | **Surname, First** + ID | Brennan, Talia · 264007 | Add student form |
| **Program** | Program + track | ADN · Traditional | Batch-la irundhu |
| **Cohort** | Batch peru | 1226 ADN · Traditional · Martin · p.m. | Batch-la irundhu |
| **Semester** | Ippo endha semester | 5 · **Bridge** · — | Batch-la irundhu |
| **Entry** | Epdi batch-ku vandhaanga | Original intake · Reinstated Sem 2 | Add students |
| **Status** | Ippo nilai | Active · Incomplete + NUR 221 · due Oct 4 | Record a change |

**Row click** → andha student **profile** page.

### Column-la varra special values

**Cohort column — batch illaadhavanga:**
- *Admitted Fall 2026* → admit aanavanga, innum batch-la podala
- *Left 0526 PN · Bibb · Semester 2* → endha batch, endha semester-la poanaanga

**Semester column:**
- **Number** → ippo andha semester
- **Bridge** → Mobility/Transition batch, NUR 209 odudhu
- **—** → graduate aanavanga, illa batch illaadhavanga

**Entry column:**
- **Original intake** → mudhal naal-ley batch-la
- **Reinstated · Sem 2** → vera batch-la irundhu Sem 2-la vandhavanga *(ex: Corinne Adebayo, 0527 ADN)*

**Status column:**

| Status | Colour badge | Keezhe |
|---|---|---|
| Active | Illa, plain text | — |
| Graduated | Illa, plain text | — |
| Awaiting placement | Illa, plain text | — |
| Incomplete | Aamaa | course · due date |
| Unsuccessful — nursing | Aamaa | course |
| Unsuccessful — academic | Aamaa | course |
| Withdrawal in process | Aamaa | Started Sep 4 |
| Withdrew | Aamaa | Withdrew Sep 5 |
| Opted out — temporarily | Aamaa | Returning Fall 2027 |

Normal status-ku colour **illa**. Problem-ku mattum colour — Betty-oda Excel maadhiri-ye.

---

## Kettaa sollu

- **"In exception student Active-laiyum irukkaanga yen?"** Avanga innum class-la irukkaanga. Problem mattum
- **"Not studying-la Awaiting placement enna?"** Admit aanavanga, batch-la innum podala. Add students-la podalaam
- **"Georgia Not studying-la, aana status 'Unsuccessful'?"** Fail aagi batch-a vittu poyittaanga. Reinstate aana thirumba Active
- **"Numbers nejamaa?"** Demo data. Dashboard 198 / 12 match aagum
- **"Peru yen surname first?"** Betty-oda Excel sort order surname vechu

## Innaikku sari pannadhu (2026-09-29)

- Mobility/Transition students-ku Semester **"1"**-nu vandhudhu → ippo **"Bridge"** *(Cohort, Tracker page maadhiri)*. Advance aana appuram "2" illa **"4"** varum

## Testing team — prototype

- Status keezhe *"Unsuccessful · NUR 211"* — "Unsuccessful" badge-laiyum irukku, rendu thadava varudhu
- Cohort-la **Add students** pannina student inga maaraadhu — innum *Awaiting placement*-aa thaan irukkum
