# 👥 Cohorts — List page

**Oru vari:** College-la irukkura **ellaa batch-um oru list-la**. *"Endha batch ippo enga irukku?"* nu paakura page.

📍 Sidebar → **Cohorts** → `#/cohorts`

Page-la **3 part** irukku 👇

```
┌──────────────────────────────────────────────────────────┐
│ 1  Cohorts                                [+ Create cohort] │
│    2 cohorts graduate in December · 6 advance in January   │
├──────────────────────────────────────────────────────────┤
│ 2  [In progress 8 | Graduated 4]   🔍 Find  Program Track Site Sitting │
├──────────────────────────────────────────────────────────┤
│ 3  Table — oru row = oru batch                         >  │
└──────────────────────────────────────────────────────────┘
```

---

## 📖 Mudhalla words — idhu purinjaa page purinjidum

### Cohort = oru batch

Orey naal-la join panni, orey naal-la graduate aagura students group.

### Cohort peru epdi padikkanum?

Ex: **1226 ADN** · Traditional · Martin · p.m.

| Part | Artham |
|---|---|
| **1226** | **Graduate aagura month + year.** 12 = December, 26 = 2026 |
| **ADN** | Program |
| **Traditional** | Track — orey program-kulla **endha vazhi**-la padikkiraanga *(keezhe doubt 1)* |
| **Martin** | Site — endha campus |
| **p.m.** | Sitting — kaalai (a.m.) / saayangaalam (p.m.) class |

👉 Code padikkura vazhi: **MM + YY**
- **1226** → Dec 2026
- **0527** → May 2027
- **0827** → Aug 2027
- **0525** → May 2025 *(already graduate aachu)*

⚠️ **Code mattum pothaadhu.** 1226 ADN-um 1226 PN-um irukku — rendum Dec 2026, aana **rendu vera batch**. Adhanaala code + program **eppovum serndhe** varum.

### Program — rendu thaan

| Program | Enna |
|---|---|
| **ADN** | Associate Degree in Nursing — **RN** aagura course. **5 semester** (~2 varusham) |
| **PN** | Practical Nursing — **LPN** aagura course. **3 semester** (~1 varusham) |

### Track — orey program-kulla vera vera vazhi

| Track | Program | Simple-aa |
|---|---|---|
| **Traditional** | ADN | Normal ADN. Semester 1 → 5 |
| **Embedded** | ADN | ADN thaan, aana **Sem 3 mudinjadhum LPN exam ezhudhalaam** — appuram Sem 4, 5 thodarndhu RN *(keezhe doubt 5)* |
| **Mobility/Transition** | ADN | Already **LPN** aanavanga RN-ku varradhu. **Bridge (NUR 209)** → Sem 4 → Sem 5. Moonu term thaan |
| **Stand-Alone** | PN | PN mattum thaniyaa. Evening (p.m.) class |

### Site — rendu campus

**Martin** · **Bibb**

### Sitting

**a.m.** = kaalai class · **p.m.** = saayangaalam class

---

## 1. Header

- **"Cohorts"** title
- Keezhe oru vari: **"2 cohorts graduate in December · 6 advance in January"**
  - Adutha varra periya event enna nu solludhu
  - Type panninadhu illa — table row-la irundhu **count pannudhu**
- Right side: **Create cohort** button → pudhu batch create panra page

👉 Number card inga **illa**. Adhu Dashboard-la already irukku, rendu thadava vendaam.

---

## 2. Filter strip

Rendu group: **edathu = endha list**, **valathu = list-kulla narrow pannu**.

### Ⓐ Left — In progress / Graduated

| Button | Enna kaattum |
|---|---|
| **In progress 8** | Ippo padikkura batch. **Default idhu thaan** |
| **Graduated 4** | Mudinja batch |

- Button-kulla irukkura number = andha list-la ethana batch
- "All" button **illa** — ovvoru batch-um rendula onnula kandippaa irukkum
- ⚠️ Filter pottaalum indha 8 / 4 **maaraadhu**. Idhu total count

### Ⓑ Right — Find + 4 filter

| Filter | Options |
|---|---|
| 🔍 **Find a cohort…** | Type pannu — code, program, track, site. Ex: `1226`, `martin` |
| **Program** | Any · ADN · PN |
| **Track** | Any · Embedded · Mobility/Transition · Stand-Alone · Traditional |
| **Site** | Any · Bibb · Martin |
| **Sitting** | Any · a.m. · p.m. |

- Filter podaadha podhu → grey, label mattum
- Pottaa → **blue border** + value: **"Program: PN"**
- Filter pottaa **"Clear filter"** button varum → ellaam reset
- Match onnum illaati → *"No cohorts match these filters"* + **Clear filters** button

---

## 3. Table — In progress

Oru row = oru batch. **Row-la engayum click** → andha cohort page.

| Column | Enna | Ex |
|---|---|---|
| **Cohort** | Batch peru (mela sonna 5 part) | 1226 ADN · Traditional · Martin · p.m. |
| **Semester** | Ippo endha semester. Kutti bar + word | ▮▮▮▮▮ Semester 5 |
| **Headcount** | Ippo irukkura students / census count | **31** · of 34 at census |
| **Exceptions** | Problem-la irukkura students | 3 |
| **Progression** | Kadaisi semester-la start panninavanga-la ethana per mudichaanga | 94% |
| **Next** | Adutha step + date | Graduate · Dec 12 |

**Ippo irukkura 8 batch:**

| Cohort | Semester | Headcount | Exc | Progression | Next |
|---|---|---|---|---|---|
| 1226 ADN Traditional Martin p.m. | Sem 5 | 31 / 34 | 3 | 94% | Graduate Dec 12 |
| 1226 PN Stand-Alone Martin p.m. | Sem 3 | 18 / 20 | 2 | 85% | Graduate Dec 12 |
| 0527 ADN Traditional Martin a.m. | Sem 4 | 36 / 41 | 4 | 88% | Sem 5 · Jan 5 |
| 0527 ADN Mobility/Transition Martin | **Bridge** | 11 / 12 | 2 | — | Sem 4 · Jan 5 |
| 0827 ADN Traditional Martin a.m. | Sem 3 | 42 / 44 | 1 | — | Sem 4 · Jan 5 |
| 0827 ADN Embedded Martin a.m. | Sem 3 | 22 / 24 | — | — | Sem 4 · Jan 5 |
| 0827 PN Stand-Alone Bibb p.m. | Sem 1 | 16 / 16 | — | — | Sem 2 · Jan 5 |
| 0528 ADN Embedded Martin a.m. | Sem 1 | 24 / 24 | — | — | Sem 2 · Jan 5 |

👉 **2 graduate December-la** (rendu 1226), **6 advance January-la** — adhu thaan header vari.

---

## 4. Table — Graduated

**Graduated** click pannaa **3 column maarum**:

| Column | In progress-la | Graduated-la |
|---|---|---|
| Semester | Semester 3 | **Complete** |
| Headcount | 31 · of 34 at census | **14 · graduated of 16** |
| Progression → | Progression % | **Completion %** |
| Next → | Graduate · Dec 12 | **Graduated · Aug 8, 2025** |

**Ippo irukkura 4 batch:**

| Cohort | Graduated / census | Completion | Graduated on |
|---|---|---|---|
| 0825 PN Stand-Alone Bibb p.m. | 14 / 16 | 88% | Aug 8, 2025 |
| 0825 PN Stand-Alone Martin p.m. | 11 / 12 | 92% | Aug 8, 2025 |
| 0525 ADN Traditional Martin a.m. | 36 / 54 | 67% | May 9, 2025 |
| 0525 ADN Mobility/Transition Martin a.m. | 14 / 16 | 88% | May 9, 2025 |

👉 11/12, 36/54, 14/16 — **Betty-oda sondha Excel number.** Avanga paathaa udane theriyum.

---

## ➗ Progression vs Completion — rendum vera

| | Progression | Completion |
|---|---|---|
| **Enna** | Oru semester-la start → end | Batch start → graduation |
| **Kanakku** | Semester mudichavanga ÷ start panninavanga | Graduate aanavanga ÷ census count |
| **Enga varum** | In progress | Graduated |

👉 Table keezhe **oru vari definition** irukku — list maathinaa adhuvum maarum.
- Graduated-la: *"Completion rate = graduates from the original cohort intake ÷ census-date headcount. Students reinstated after the census date are excluded."*

⚠️ Completion-la **reinstate aagi late-aa join panninavanga count illa** — Betty-oda rule.

---

## ❓ Kettaa sollu

- **"Progression-la '—' yen?"** → Andha batch-oda semester innum app-la **mudiyala / record illa**. App fresh-aa start (Betty Q8) — pazhaya history illa
- **"0527 Mobility-la 'Bridge' yen?"** → Mobility students mudhalla **NUR 209 bridge** term. Adhukku semester number illa. Appuram **Sem 4**
- **"Graduated batch delete / archive aagumaa?"** → **Illa, eppovum list-la irukkum.** Report ellaam avanga census count vechu thaan kanakku
- **"Census enna?"** → Semester start-la eduthu **freeze** panra student count. Report-oda denominator
- **"Headcount-la 31 of 34 — 3 per enga?"** → Census-ku appuram withdraw / fail / opt-out aanavanga
- **"Exceptions yen colour illa?"** → Adhu pala status mix (fail, withdraw, incomplete). Orey colour pottaa thappu artham
- **"Row click?"** → Andha **cohort detail page** — adutha file-la
- **"Numbers nejamaa?"** → Demo data. Aana Dashboard, Tracker, Reports ellaam **match** aagum

---

## 🙋 Dinesh-oda doubts

### 1. Track-na enna? Yen few types?

**Oru vari:** Program = **enna** padikkiraanga. Track = **epdi / endha vazhi**-la padikkiraanga.

🚗 **Example:** Chennai → Madurai poganum (idhu thaan program). Bus-la poalaam, train-la poalaam, car-la poalaam (idhu thaan track). Poara oor orey oor thaan, vazhi mattum vera.

Adhe maadhiri **ADN**-la ellaarum RN aagiraanga, aana moonu vazhi irukku:

| Track | Yaaru | Epdi |
|---|---|---|
| **Traditional** | Pudhu student, zero-la irundhu | Sem 1 → 2 → 3 → 4 → 5. Normal vazhi |
| **Embedded** | Pudhu student | ADN thaan, aana **Sem 3-la oru stop** — LPN aagalaam *(doubt 5)* |
| **Mobility/Transition** | **Already LPN** aanavanga | Mudhal 3 semester skip. **Bridge (NUR 209)** → Sem 4 → Sem 5 |

**PN**-la oru vazhi thaan:

| Track | Epdi |
|---|---|
| **Stand-Alone** | PN mattum thaniyaa. Evening (p.m.) class |

👉 **Yen track mukkiyam?** Vazhi vera-na **semester count vera, course vera, report-la thani row**. Adhanaala 0525 Traditional-um 0525 Mobility-um orey month graduate aanaalum **rendu thani batch**.

---

### 2. 0525 mattum yen graduate aachu?

**Special illa. Date thaan.** Innaikku **Sep 2026.**

Code = graduate aagura month + year. So code-a innaikku date-oda compare pannu:

| Code | Graduate date | Innaikku (Sep 2026) vida | Nilai |
|---|---|---|---|
| **0525** | May **2025** | Munnadi — poayiduchu | ✅ Graduated |
| **0825** | Aug **2025** | Munnadi — poayiduchu | ✅ Graduated |
| **1226** | Dec 2026 | Innum 3 maasam | 🔄 In progress |
| **0527** | May 2027 | Innum varala | 🔄 In progress |
| **0827** | Aug 2027 | Innum varala | 🔄 In progress |
| **0528** | May 2028 | Innum varala | 🔄 In progress |

👉 **Year kadandhu poachu na graduated.** 0525-um 0825-um 2025 batch, adhanaala Graduated list-la irukku.

⚠️ Aana app **date-a paathu thaane maathaadhu.** Betty **"Graduate cohort"** button adicha thaan Graduated aagum *(adutha file-la)*.

---

### 3. RN enna, LPN enna? ADN 5 varushamaa?

⚠️ **5 varusham illa, 5 semester.** Oru semester sumaar 4 maasam → ADN **~2 varusham**, PN **~1 varusham**.

| | **LPN** | **RN** |
|---|---|---|
| Full form | Licensed **Practical** Nurse | **Registered** Nurse |
| Endha course | **PN** (3 semester) | **ADN** (5 semester) |
| Exam | NCLEX-**PN** | NCLEX-**RN** |
| Velai | Junior nurse. RN / doctor keezhe — BP, medicine kudukkuradhu, basic care | Senior nurse. Patient plan pannuvaanga, LPN-a supervise pannuvaanga |

🏥 **Simple-aa:** Hospital-la **LPN = assistant nurse**, **RN = main nurse**.

👉 Ippo **Mobility track** purinjirukkum: already LPN aanavanga, adhanaala mudhal 3 semester thevai illa. Bridge mudichu Sem 4-la RN class-la join.

---

### 4. Progression — number enga irundhu varudhu?

**Oru vari:** **Kadaisiyaa mudinja semester**-la *start panninavanga-la ethana per end panninaanga.*

```
Progression %  =  semester END panninavanga  ÷  semester START panninavanga
```

**1226 ADN Traditional — 94% epdi vandhudhu:**

| Semester | Start | Poanavanga | End | |
|---|---|---|---|---|
| Sem 1 | 34 | — | 34 | |
| Sem 2 | 34 | 1 withdrew | 33 | |
| Sem 3 | 34 | 2 withdrew | 32 | |
| **Sem 4** | **33** | 1 withdrew, 1 opted out | **31** | ← kadaisi mudinja semester |
| Sem 5 | ippo odudhu | | | innum mudiyala |

👉 **31 ÷ 33 = 94%** ✅ — table-la varra number adhu thaan.

Matha rendu:
- **1226 PN** → Sem 2: 17 ÷ 20 = **85%**
- **0527 ADN** → Sem 3: 36 ÷ 41 = **88%**

**"—" yen varudhu?**
- App **fresh-aa start** aagudhu (Betty Q8) — pazhaya semester record illa
- 0827, 0528 batch-oda **oru semester-um app-la innum mudiyala** → kanakku poda number illa → **"—"**

⚠️ **Sem 5 (ippo odura semester) count illa.** Mudinja appuram thaan adhoda number varum.

---

### 5. Traditional-um Embedded-um onnu thaane? Rendum ADN, 5 semester, pudhu student

**Aamaa, 90% same.** Orey course, orey 5 semester, orey classroom. **Oru vithiyaasam thaan — Sem 3-la oru stop.**

🔑 Mudhalla oru fact: **ADN-oda Sem 1, 2, 3 = PN course muzhusum.** Course-ku course same.

Adhanaala Sem 3 mudicha ADN student **PN-um mudichitaar** nu artham. Andha idathula thaan rendu track pirinjidudhu:

```
Traditional   Sem 1 → Sem 2 → Sem 3 ──────────────────→ Sem 4 → Sem 5 → 🎓 RN
                                  (nirkkaama poraanga)

Embedded      Sem 1 → Sem 2 → Sem 3 → 🛑 LPN exam (NCLEX-PN) → Sem 4 → Sem 5 → 🎓 RN
                                        LPN licence kidaikkum
                                        LPN-aa velai seiyalaam
```

🚆 **Train example:** Chennai → Madurai, orey train.
- **Traditional** = direct-aa Madurai
- **Embedded** = Trichy-la irangi oru certificate vaangittu, adhe train-la thirumba eri Madurai

| | Traditional | Embedded |
|---|---|---|
| Course | ADN, 5 sem | ADN, 5 sem — **same** |
| Classroom | Same | Same |
| Sem 3-ku appuram | Nera Sem 4 | **LPN exam ezhudhalaam**, LPN-aa velai |
| Kadaisila | RN | RN *(nadula LPN-um)* |

👉 **Yen app-la thani batch?**
- ABN report-la Embedded students **PN count-lum varuvaanga** — Betty: *"Because of the embedded PN, yes, the ADN (RN) is 1 plus 1"*
- ACEN report-la **orey student-a rendu thadava count panna koodaadhu** — thani track-aa irundhaa thaan pirichu paakka mudiyum
- **Betty-oda sondha list-la** 0827 ADN-um 0827 ADN (embedded)-um **rendu thani row**

⚠️ **Idhu namma purithal**, ABN doc + Betty 1plus1 badhil vechu. "Traditional student Sem 3-la LPN exam ezhudha mudiyaadhaa?" nu Betty-kitta **nera kekkala**. Testing team kettaa: *"Course same, Embedded-la Sem 3 mudinjadhum LPN exit irukku"* nu sollunga.

---

### 6. Progression vs Completion — real easy calculation

#### 🏃 Progression = **oru semester** pass rate

> *"Indha semester-la class-ku vandhavanga-la ethana per semester mudichaanga?"*

**Easy example:**
```
Semester start-la   10 per
Oruthar withdraw    − 1
Semester end-la      9 per

Progression  =  9 ÷ 10  =  90%
```

**App-la real — 1226 ADN, Sem 4:**
```
Start      33 per
Withdraw   − 1
Opt out    − 1
End        31 per

31 ÷ 33  =  94%   ← table-la varra number
```

👉 **Ovvoru semester-kkum pudhu kanakku.** Adutha semester-la start = 31-la irundhu thirumba.

---

#### 🎓 Completion = **muzhu course** pass rate

> *"Mudhal naal join panninavanga-la ethana per graduate aanaanga?"*

**Easy example:**
```
Mudhal naal (census)   10 per
Sem 1-la poanavanga    − 1
Sem 3-la poanavanga    − 1
Graduate                8 per

Completion  =  8 ÷ 10  =  80%
```

**App-la real — 0525 ADN Traditional (Betty-oda Excel number):**
```
Census (mudhal naal)   54 per
Graduate               36 per

36 ÷ 54  =  67%
```

👉 **Batch-ku oru thadava thaan.** Graduate aana appuram thaan varum.

---

#### Rendum pakkathula

| | 🏃 Progression | 🎓 Completion |
|---|---|---|
| Kelvi | Indha **semester** mudichaangalaa? | Muzhu **course** mudichaangalaa? |
| Divide by | Semester **start** count | **Mudhal naal** (census) count |
| Eppo | Ovvoru semester mudivila | Graduation-la, oru thadava |
| Enga varum | **In progress** list | **Graduated** list |

🏏 **Cricket example:**
- **Progression** = oru over-la ethana ball-la run vandhudhu
- **Completion** = muzhu match-la jeichaangalaa

⚠️ Completion-la **late-aa vandhavanga count illa.** Vera batch-la irundhu reinstate aagi indha batch-la join panninaa, avanga **pazhaya batch** kanakku-la thaan varuvaanga. Betty-oda rule (Q16).

---

### 7. Table-la "Bridge" nu varudhu — adhu enna?

**Oru vari:** Bridge = **LPN-la irundhu RN class-ku poga oru chinna "palam" course.** Mobility/Transition batch-la mattum varum.

🌉 **Palam example:** Aathu-oda indha karai = **LPN**, andha karai = **RN class (Sem 4)**. Nadula oru palam = **NUR 209**. Adha thaandi thaan andha pakkam poga mudiyum.

**Mobility student-oda vazhi — 3 term:**

```
Term 1          Term 2       Term 3
🌉 Bridge   →   Sem 4    →   Sem 5   →  🎓 RN
(NUR 209)       (ADN class-la join)
```

- Avanga **already LPN** → ADN Sem 1, 2, 3 thevai illa (adhu PN course thaan, already mudichaachu)
- Aana nera Sem 4-la utkaara mudiyaadhu → mudhalla **NUR 209 transition** course
- Adhu mudinjadhum **Sem 4-la Traditional ADN students-oda orey class**-la join

**Table-la yen "Semester 1" podala?**

- Idhu ADN-oda **semester illa** — ADN Sem 1-um illa, Sem 4-um illa
- "Semester 1" pottaa → *"ADN Sem 1 padikkiraanga"* nu **thappaa** purinjukkuvaanga
- Adhanaala **"Bridge"** nu peru. Mudinjadhum table-la **"Semester 4"** nu maarum

👉 **Ippo table-la:** 0527 ADN Mobility/Transition · **▮▯▯ Bridge**
- 3 bar-la **1 fill** = 3 term-la mudhal term
- Word = **Bridge** (NUR 209 odudhu)
- Next = **Advance to Sem 4 · Jan 5**

⚠️ **Ellaarum NUR 209 edukka vendaam.** Silar **exempt** (thevai illa). Aanaalum avangalum indha batch-la thaan irukkaanga. Grades / Tracker-la avanga NUR 209 cell-la **"E"** (Exempt) — Betty-oda design review Q1.

⚠️ Progression inga **"—"** — Bridge term innum odudhu, oru term-um mudiyala.
