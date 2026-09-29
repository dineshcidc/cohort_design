# Create cohort

**Oru vari:** Pudhu batch-a app-la create panra page. Betty sila vishayam choose pannuvaanga, **batch code-a app thaane podum.**

**Enga:** Cohorts → **+ Create cohort**

---

## Mudhalla oru rule — college-la varushathukku 3 term

| Term | Maasam | Code-la |
|---|---|---|
| Spring | Jan – May | **05** |
| Summer | Jun – Aug | **08** |
| Fall | Aug – Dec | **12** |

Oru term = oru semester.

---

## Kadha — innaikku Betty oru batch create pannuraanga

**Innaikku:** Sep 29, 2026
**Betty mind-la:** *"January 2027-la pudhu ADN batch start aagudhu. Martin campus, kaalai class."*

### Step 1 — Identity

| Field | Betty choose | Artham |
|---|---|---|
| Program * | **ADN** | Enna course *(ADN 5 sem, PN 3 sem)* |
| Track | **Traditional** | Endha vazhi |
| Site * | **Martin** | Endha campus |
| Sitting | **a.m.** | Kaalai class |

`*` = kattaayam

### Step 2 — Intake term

January 2027 start → **Spring 2027**

### Step 3 — App thaane kanakku podum

ADN = 5 semester. Spring 2027-la irundhu 5 term ennu:

```
Spring 2027   Summer 2027   Fall 2027   Spring 2028   Summer 2028
   Sem 1         Sem 2        Sem 3        Sem 4         Sem 5
                                                           ▲
                                                     graduation
```

- **Expected graduation = Summer 2028** — app suggest pannum
- Summer = August = **08**, 2028 = **28**
- **Code = 0828**

Right side-la udane varum: **0828 ADN** · Traditional · Martin · a.m.

### Step 4 — Census

- **Census date:** app thaane **Jan 8, 2027** podum
- **Census headcount:** kaali-yaa vidu. Jan 8 appuram podalaam

### Step 5 — Create cohort ✓

---

## Dates rule — short-aa

```
Intake term       =  batch START aagura term      (Betty choose)
Graduation term   =  Intake + (length − 1) term   (app suggest)
Code              =  Graduation month + year      (app podum)
```

**Innum rendu example:**

| Program | Intake | Length | Graduation | Code |
|---|---|---|---|---|
| ADN Traditional | Summer 2025 | 5 | Fall 2026 | **1226** |
| ADN Mobility/Transition | Fall 2026 | 3 | Summer 2027 | **0827** |
| PN Stand-Alone | Spring 2027 | 3 | Fall 2027 | **1227** |

👉 Code **type panna mudiyaadhu**. Graduation term-la irundhu thaan varum.

---

## "Length match aagala" warning — enna?

**Oru vari:** Betty graduation term-a **kai-yaala maathi**, adhu program length-oda match aagalana varra orange note.

**Example:**
- ADN = **5** semester
- Intake **Spring 2027** → app suggest **Summer 2028**
- Betty adha **Spring 2028**-nu maathuraanga

```
Spring 2027 → Summer 2027 → Fall 2027 → Spring 2028
   1             2             3            4          ← 4 term thaan
```

App sollum:
> *"That is 4 terms from Spring 2027, and Traditional normally runs 5. Fine if this cohort is held back, running short, or being entered retrospectively — just worth checking."*

- **Block illa.** Create pannalaam
- Just *"check pannunga"* nu nyaabagam
- Eppo sari: batch late-aa pogudhu, short program, pazhaya batch-a serkkuradhu

---

## Census — enna, yen, Betty enna pannuvaanga

**Census = semester start aagi sila naal kazhichu, class-la ethana per irukkaanga nu oru count.**

**Yen?**
- Mudhal 1–2 vaaram silar *"set aagala"* nu poiduvaanga *(full fees refund)*
- Avangala count panna koodaadhu
- **Census date-la irukkuravanga thaan nejamaana batch**
- Completion rate = graduate ÷ **census count** *(ACEN rule)*

**Rendu field:**

| Field | Enna | Yaaru podraanga |
|---|---|---|
| Census date | Count edukkura naal | **App suggest** — Spring Jan 8 · Summer Jun 3 · Fall Aug 28. Betty maathalaam |
| Census headcount | Andha naal **class-la irundha student count** | **Betty type** pannanum |

**Aamaa — census headcount = student count thaan.** Aana **census date-la** irundha count. Eppovum maaraadhu 🔒

**Betty timeline:**

```
Sep 29, 2026   Create cohort — headcount kaali ("Not yet counted")
Jan 2027       Class start, students add
Jan 8, 2027    Census naal — class-la 40 per
               Betty → ⋯ → Edit cohort → Census headcount = 40 → Save
Appuram        40 eppovum 40. Graduation-la completion = graduate ÷ 40
```

👉 App **roster-la irundhu count pannaadhu**. Betty thaan podanum.

---

## Duplicate check

| Nilai | Enna aagum |
|---|---|
| **Ellaa part-um same** *(code + program + track + site + sitting)* | 🔴 Red. **Create block** |
| **Code same, oru part vera** | 🔵 Blue info. Create pannalaam |

Ex: 1226 ADN Traditional Martin **p.m.** already irukku.
- Adhe ellaam pottaa → 🔴 block
- **a.m.** pottaa → 🔵 *"1226 is already in use… told apart only by sitting"*

---

## Edit cohort — adhe page

- Cohort page → **⋯** → **Edit cohort details**
- Census headcount inga thaan podanum
- Headcount maathinaa orange warning: *"This changes the denominator from 34 to …"*

---

## Kettaa sollu

- **"Code-a type pannalaamaa?"** Illa. Graduation term-la irundhu
- **"Graduation maathalaamaa?"** Aamaa. Suggest mattum
- **"Headcount yen kaali?"** Census naal innum varala
- **"Delete?"** Illa. Cohort eppovum irukkum

## Testing team — prototype

- **Create click pannaa list-la pudhu batch varaadhu.** Database illa
- Program / Track list code-la fixed, Setup → Programs-la irundhu varala. **Site** mattum Setup → Sites-la irundhu
- ADN-ku **"No track"** option irukku — Setup-la track illaadha ADN program illa. Dev team-kitta kekkanum
- Term box-la **"Spring"** mattum theriyum, year theriyaadhu
