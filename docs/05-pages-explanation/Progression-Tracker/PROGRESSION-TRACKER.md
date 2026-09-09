# 🔥 #8 Progression Tracker — idhu enna, yen irukku

> **Idhu enna file:** #8 menu-va **purinjukka** mattum. Design illa, page list
> illa, screen list illa. Adhu ellaam **adutha step**.
> **Date:** 2026-09-09 (Day 8) · Padikka **5 nimisham**

---

## 1 · Oru vari-la

> ### Ovvoru student, ovvoru course-la enna grade vaangunaanga — **oru table-la**.
>
> Student **kuththa** (row) · course **kuruka** (column) · cell-la **grade**.

Adhu thaan. Migudhi ellaam vivaram.

---

## 2 · Yen idhu irukku — client-oda **Excel**

Betty-kitta innaikku oru Excel file irukku:
**"Semesterly Progression Tracking"**.

Adhula **oru cohort-ku oru worksheet**. Antha worksheet ippadi irukkum:

```
              NUR 112  MTH 100  BIO 201  NUR 113  ENG 101 ...
Adebayo, C       A        B        A        C        B
Bassett, C       B        A        B        D        —        ← row sivappu
Kovacs, I        A        A        A        I        B        ← Incomplete
Reyes, B         A        W        A        B        B        ← withdrawal
```

**#8 antha Excel sheet-oda replacement.** Vera onnum illa.

> ### 📏 Indha screen-oda pass mark
> *"Oru secretary indha screen pakkathula Excel-a thirandhu vechirundhaa,
> **project fail**."*
>
> Idhu page list-la ezhudhi irukkura vaarthai. #8-a judge panradhukku **ondrே
> alavukol** — Excel moodiduvaangala, illaya.

---

## 3 · Yaaru, eppo use pannuvaanga

| | |
|---|---|
| **Yaaru** | **Secretaries** — Director illa, Dean illa |
| **Eppo** | **Dhinam dhinam**, and **semester mudiyum podhu ROMBA jaasthi** |
| **Ethana neram** | App-la ellaa screen-aiyum vida **adhigam** |

Adhaan #8 sidebar-la **rendaavadhu** — Dashboard-ku keezhe, Cohorts-ku mela.
Menu order **use panra alavu**-la irukku, and idhu naal-thoRum thodura screen.

---

## 4 · Oru **example** — Fall semester mudiyudhu

### Nilai

| | |
|---|---|
| Cohort | **0527 RN** · Martin · a.m. |
| Semester | **4** (5-la) |
| Student | **36 per** |
| Antha semester-oda course | **NUR 211** (nursing) · **BIO 220** (academic) |

Fall term innaikku mudiyudhu. Faculty grade kudichaanga. Secretary **antha 36
grade-aiyum system-la podanum.**

### Excel-la innaikku enna nadakkudhu

```
1. 0527 RN worksheet-a thira
2. NUR 211 column-a kandupidi
3. 36 row-um kuththa keela type pannu
4. Fail aana student-oda row-a MANUALLY sivappaakku
5. Innoru sheet-la "ethana per pass" nu ennu
6. Antha number-a Program Data workbook-la copy pannu
```

**Aaru step. Kai-yaala. Ovvoru semester-um. Ovvoru cohort-ku-um.**

### #8-la enna nadakkanum

```
1. Cohort select pannu  →  0527 RN
2. NUR 211 column-la mudhal cell-la click pannu
3. Type:  A ↵  B ↵  C ↵  D ↵  A ↵  ...        (Enter = adutha row)
4. "D" podum podhu antha row THAANA sivappaagum
5. Ethana per pass — THAANA theriyum
6. Program Data number — THAANA update aagum
```

**Rendu step. Migudhi naanku-um system-e pannum.**

> ### 💡 Idhu thaan #8-oda mulu point.
> Data-va **kaatradhu** illa — data-va **podradhu**.
> Antha `A ↵ B ↵ C ↵` **muppathiaaru thadava** — adhu thaan indha product-oda
> **mukkiyamaana oru interaction**.

---

## 5 · Antha screen eppadi irukkum — oru sketch

```
┌────────────────────────────────────────────────────────────────────┐
│  Cohort:  0527 RN · Martin · a.m.  ▾        Semester 4    [Print]  │
├──────────────────────┬─────────────────────────────────────────────┤
│ FREEZE (nagaraadhu)  │  SCROLL  →  (14 course column)              │
│ ID      Last   First │  Sem 1        Sem 2        Sem 3    Sem 4   │
│                      │  NUR112 MTH100 NUR113 ENG101 ...  NUR211    │
├──────────────────────┼─────────────────────────────────────────────┤
│ 274378  Adebayo   C  │    A     B      C     B          [  ]  ←ipo │
│ 274385  Bassett   C  │    B     A      D     B          [  ]       │  sivappu row
│ 274392  Kovacs    I  │    A     A      I     B          [  ]       │  Incomplete
│ 274427  Reyes     B  │    A     W      B     B          [  ]       │  W = withdrawal
└──────────────────────┴─────────────────────────────────────────────┘
   Legend:  ⬜ Active   🟥 Nursing fail   🟧 Academic fail   🟨 Withdrew  ...
```

| Enna | Yen |
|---|---|
| **Idadhu 3 column freeze** | Kuruka scroll pannum podhu **yaaru row idhu** nu theriyanum |
| **14 column** — RN. PN 10, Mobility 11 | Page list *"40+"* nu sonnadhu. **Nija number 14.** Motha college-la 15 course |
| **Semester banner mela** | Course-a group panna. Aana **ellaa semester-um theriyum** — maraikka koodaadhu |
| **Row-ku colour** | Client-oda **ettu status colour**. Cell-ku illa, **muzhu row**-ukku |
| **Legend keezhe** | Ettu pale colour-a yaarum nyaabagam vechukka maattaanga |

---

## 6 · Moonu vidhi — **maatha koodaadhu**

Client-oda sondha Excel-la irundhu vandhadhu:

| # | Vidhi | Yen |
|---|---|---|
| 1 | **Sequence enforce panna koodaadhu** | Endha cell-um **eppovum** edit panna mudiyanum. Semester 4 student semester 1-oda `MTH 100`-a innum edukkalaam — academic course **order-la illama** edukkuraanga. "Future" column-a grey panna **koodaadhu** |
| 2 | **Exception-ku mattum colour** | Nalla-irukkura student **vellai-yaave**. 36-la 30 per fine — avanga row-la colour irundhaa, **problem irukkura 6 per theriyave maattaanga** |
| 3 | **Colour + label, colour mattum illa** | Indha sheet **print aagum, email aagum**. Colour poidum, label irukkanum |

---

## 7 · Ithuvarai enna ready

| | |
|---|---|
| ✅ **Course list** | 15 course, semester map — `courses.js` |
| ✅ **Nursing vs academic** | `NUR` prefix. Guess illa |
| ✅ **Pass mark** | Nursing **75%** · academic **70%** |
| ✅ **Cell-la enna varum** | Letter grade · `I` (Incomplete) · `W` (course withdrawal) |
| ✅ **Dosage marker vேndaam** | Q19 = B. Cell-la **grade mattum** |
| ✅ **Row flag** | Q20 = A — rendu semester-la rendu `W` = non-progression warning |
| ✅ **Colour, vocabulary, logic** | #16-la already build aachu — anga **oru student-ku**, inga **niraya student-ku** |

> **Block panra vishayam onnume illa.** Course list 2026-09-08-la vandhuduchu,
> kadaisi aaru client kelvi 2026-09-09-la badhil vandhuduchu.

---

## 8 · Adutha step

Indha file **"idhu enna"** nu mattum sollum.
**"Idhula enna enna screen"** — adhu **adutha discussion**.

```
Ippo idhu          →   #8 enna, yen irukku            ← neenga inga
Adutha             →   Page list — TR1…TR8, ovvondrum enna
Adhukku appuram    →   Design
```

📄 Page list already ezhudhirukku —
[`../../02-planning/01-page-list/COMPLETE-PAGE-LIST.md`](../../02-planning/01-page-list/COMPLETE-PAGE-LIST.md)
§ FLOW 8. Adha **onnaa padichu pesuvom**.

---

*Ezhudhinadhu 2026-09-09 (Day 8), #8-oda design aarambikkaradhukku munnaadi.
Indha file-la **oru design decision-um illa** — vேnum-nu. Mudhalla menu
purinjukkanum, appuram thaan screen.*
