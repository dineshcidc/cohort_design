# 🔥 #8 Progression Tracker — idhu enna, yen irukku

> **Idhu enna file:** §1–8 #8 menu-va **purinjukka** — example vachu, chinnadhaa.
> §9 **build log** — 2026-09-09-la enna build pannom, enna defect kandupidichom.
> **Route:** `#/tracker` · **Date:** 2026-09-09 (Day 8) · Padikka **5 nimisham**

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

## 8 · Page list — ezhu piece

📄 [`COMPLETE-PAGE-LIST.md`](../../02-planning/01-page-list/COMPLETE-PAGE-LIST.md) § FLOW 8

| ID | Enna | ✅ |
|---|---|---|
| **TR1** | Grid | ✅ |
| **TR2** | Cohort selector | ✅ |
| **TR3** | Inline cell editor | ✅ |
| **TR4** | Bulk entry mode | ✅ |
| **TR5** | Row status change | ✅ |
| **TR6** | Status legend | ✅ **Filter aachu** — mela |
| ~~TR7~~ | ~~Saved views~~ | ⏸️ Deferred |
| **TR8** | Unsaved changes | ✅ |
| 🖨️ | Print view | ✅ 🆕 |
| ⛶ | **Full view** — rail + header maraiyum | ✅ 🆕 |

**Ellaam build aachu 2026-09-09.** §9 build log paakka.

---

# 9 · 🔨 BUILD LOG — 2026-09-09

> Section 1–8 melе **"idhu enna"** nu sollum. Idhu **"enna build pannom"**.
> Screen route: `#/tracker`

## 9.1 Ezhu piece, aaru file

| ID | Enga irukku | Nilai |
|---|---|---|
| **TR1** Grid | `TrackerGrid.jsx` | ✅ |
| **TR2** Cohort selector | `TrackerPage.jsx` → `CohortStrip` | ✅ |
| **TR3** Inline editor | `TrackerGrid.jsx` + `TrackerPage.jsx` keyboard | ✅ |
| **TR4** Bulk entry | Adhே cursor, oru constraint-oda | ✅ |
| **TR5** Row status change | Notes column-la chevron → #18 | ✅ |
| **TR6** Legend | `StatusLegend.jsx` colour key + status dropdown | ✅ |
| **TR8** Unsaved | `TrackerPage.jsx` + `sessionStorage` | ✅ |
| 🖨️ Print | `index.css` `@media print` | ✅ |

```
src/screens/tracker/
├── trackerData.js      column · row · progress · cell input map · status counts
├── TrackerPage.jsx     state, keyboard, TR2 (3 controls) · TR4 bar · TR8 save
├── TrackerGrid.jsx     TR1 table, frozen edges, cell render, empty state
└── StatusLegend.jsx    TR6 colour key
```

## 9.2 🔴 Build panra podhu kandupidicha DEFECT

### Mobility cohort-ku **14 column** vandhirundhadhu — 11 varanum

Demo data ottha programme-a **rendu vithamaa** solludhu:

```
0527 Transition     program "Transition"  track null       3 semester
0525 RN Mobility    program "RN"          track Mobility   3 semester
```

`cohort.program`-a mattum padichadhula **Mobility cohort-ku muzhu RN
curriculum** vandhadhu — **14 column, 5 semester**, aana antha cohort-oda
sondha record `3 of 3` nu sollum. Grid oru Mobility student-ku **onbadhu
course** kaattirukkum, avanga **edukka vேndiya thேvaiye illa**.

> **#16-lum idhே blind spot irukku, aana anga theriyaadhu** — oru student-oda
> list avanga programme ethana semester-nu **sollave illa**. Curriculum-aiyum
> cohort-aiyum **pakkathula vecha podhu** thaan theriyudhu. Idhu thaan grid-a
> **describe pannaama build panradhoda** point.

🔧 `curriculumProgram(cohort)` — `track === "Mobility"` → Transition.

### Prerequisite column **illave illa**

Transition grid **anju column** vandhadhu; COURSES.md **11** nu sollum.
Vithyaasam — **aaru academic prerequisite**, avanga document-la
semester-ukku **veliye** irukku.

Adhu **column-aa varanum**, footnote-aa illa: grid-la illaadha prerequisite
**yaarum paakka mudiyaadha requirement**. #16 already antha aaru-ay oru
student-ku list pannudhu, so **grid profile-a vida kammiya sollradhu thappu**.

🔧 `semester: 0`, banner-la **"Prereq"** (*"Sem 0"* illa — yaarum
utkaraadha term-a number pannuradhu thappu). Cell `prior` — *"vேra
edathula mudinjadhu"*, dash-la theriyum.

### Legend-la **dynamic Tailwind class**

`bg-${family}-fill` nu ezhudhirundhen. **Tailwind source-a text-aa scan
pannudhu** — runtime-la build aana class **stylesheet-la irukkaadhu**. Chip
**background-e illaama** render aagirukkum, and **error onnum varaadhu**.

> Idhu thaan **mosamaana failure** — oru **design decision maadhiri theriyum**.

🔧 Literal class name. And **158 class-um build aana CSS-la irukkaa** nu
check pannen.

## 9.3 🔑 Mukkiyamaana mudivu

| # | Decision | Yen |
|---|---|---|
| 1 | **TR3 + TR4 rendum oru cursor** | Rendum *"focus enga pogudhu"* nu solradhu. Pirichaa arrow handler oru file-la, Enter handler innoru file-la. Bulk mode oru **thani grid illa** — adhே cursor, **column-a vittu poga mudiyaadhu**, Enter **kandippaa keela** |
| 2 | **Type-to-edit** | `B` podanum, `Enter` + `B` illa. **Oru student oru key.** Oru column-la 18 keystroke kammi — idhu thaan grid-a "spreadsheet" maadhiri feel panna vaikkum |
| 3 | **Kaali cell-la rendu vithiyaasam** | *"Reached, aana grade illa"* = **vellai** · *"Semester varale"* = **konjam sunk**. Term end-la secretary **grade padikkala, MISSING-a thedraanga** — indha oru vithyaasam thaan gap-a therya vaikkum |
| 4 | **Bulk bar-la "24 left"**, % illa | *"24 left"* — mudikka mudiyum. *"33%"* — mananaala translate pannanum. Denominator-la **poitavanga illa**, illaati column **zero-ku varave mudiyaadhu** |
| 5 | **Row colour ≠ cell colour** | Student withdraw aagitrukkalaam (row manjal) **and** NUR 113-la pass aagirukkalaam (cell plain). Sethuttaa row-oda nilai **course record-a thirudhi ezhudhum** |
| 6 | **Notes valadhu pakkam FREEZE** | Mudhalla vidura vishayam idhu, **vidakoodaadhu**. Colour-oda row, note illaama — *"edho thappu"* nu sollum, *"enna thappu"* nu sollaadhu. Column 14-ku scroll panni **antha paathi-ya izhakkuradhu** |
| 7 | **Cursor oru RING, fill illa** | Fill **ettu status tint-a** jeyikkanum, and **kandippaa onnula thottu poidum** |
| 8 | **Stat row ILLA** | #9-oda mudivu, inga innum valimai. Grid app-la **uyaramaana vishayam** — mela irukkura ovvoru 90px-um **fold-ku keela thallappatta oru student** |
| 9 | **Programme/track/site filter ILLA** | Pathu cohort. Ovvoru option-um naalu vishayathaiyum **already sollum**. 60 cohort aanaa idhu maarum — note pottirukken, **adhu oru decision-aa irukkanum, thirumba kandupidikkiradhaa illa** |
| 10 | **Semester filter ILLA** | Filter panna-na **column maraiyanum**, and *"muzhu width kaattu"* oru **locked constraint**. **Thadai seiyappatta velை-ya mattum** panra control-a build panradhu vேndaam |
| 11 | **Legend eppovum thirandhirukkum** | Popover-a nirakarichen: grid-a scan panra podhu padikkura reference. Thirandhu, padichu, moodi, thirumba thirakkura key-a **yaarum use panna maattaanga** — appo **ettu tint-um veen** |
| 12 | **TR5 drawer illa, #18-ku link** | #18 **2026-09-08-la page-aa maarichaachu** — 12 event, adhula anju *"yen mudiyaadhu"* nu sollum. Adhu drawer alavu velை illa |

## 9.4 🧪 Check pannadhu

| Enna | Result |
|---|---|
| **158 Tailwind class** build aana CSS-la irukkaa | ✅ Ellaam. *(Silent-aa render aagaama irukkaradhukku)* |
| Column count vs COURSES.md — pathu cohort | ✅ RN **14** · PN **10** · Transition **11** |
| Banner span == column count | ✅ |
| Curriculum length == cohort-oda `of` | ✅ |
| Ovvoru row-kkum ovvoru column-ku cell | ✅ |
| Roster count == cohort-oda `students` | ✅ |
| `@page { size: landscape }` CSS-la | ✅ |
| `vite build` | ✅ Clean |

## 9.6 🎨 UI corrections — Dinesh, 2026-09-09 (adhே naal)

Ezhu correction, and **ezhum oru maatram-la serudhu**: indha page oru
**document illa, oru spreadsheet**.

### Munnadi enna thappu

App-la vera ellaa page-um **valarum**, window scroll aagum. #9-oda pathu
row-ku adhu sari. **Inga thappu.** 42 student irukkura cohort-la, row 20-a
thaandina udane:

- **Column heading poidum** — endha course-la type panren nu theriyaadhu
- **Cohort selector poidum**
- **Save button poidum** — save panna **mela scroll pannanum**

> Yaarum adha oru naal-la 40 thadava panna maattaanga. **Excel-a thirandhu
> vachukkuvaanga.**

### Ippo enna

```
title + button          FIX
cohort strip + save     FIX     ← Save inga, keezhe illa
THE GRID                x AND y scroll · header uLLey freeze
bulk bar + legend       FIX
```

| # | Correction | Enna aachu |
|---|---|---|
| 1 | `p-shell` neekku | Shell **already** app-a pad pannudhu. Rendaavadhu padding = product-la **agalamaana table-ku** naalu pakkamum 24px veen |
| 2 | Title-la icon box neekku | #7-la mark irukku, yenna Dashboard-la **azhutha edhuvum illa**. Inga **rendu button** irukku — mark + button = oru line-la **rendu object sandai** |
| 3 | Rendu button **ottha height** | Print `create` (36px), Bulk entry `primary` (44px)-aa irundhadhu. Pakkathula rendu button **vera height** — hierarchy-nu thonradhukku munnadi **thappu-nu thonum**. Ippo rendum `create`. Bulk entry **icon-la** vithyaasam kaattudhu, **karuppu fill-la illa** |
| 4 | Tab-um Select-um ottha height | Lens `py-1`-la irundhadhu, Select `h-11`. Ippo rendum **`h-11`** |
| 5 | Count **idadhu**, Save **valadhu mela** | Count antha cohort-a **varnikkiradhu**, so selector-oda **serndhu** irukkanum. Valadhu pakkam **save-ku** vittachu |
| 6 | Table `th` **sticky** | Rendu header row-um — semester banner (`top-0`), course code (`top-8`) |
| 7 | Strip-um title-um FIX | Flex column, `min-h-0` + `flex-1` — **grid mattum** scroll |

### 🔴 Rendu vishayam idhu kandupidichadhu

**1. `border-collapse` sticky-oda velை seiyaadhu.** Collapsed border **pakkathu
cell-oda** resolve aagum; `position: sticky`-la thookkina cell-ku **pakkathu
cell-e illa** — so **stick panna aarambikkura antha nimisham border poidum**.
`border-separate border-spacing-0`-ku maathiyaachu. Vilai: `<tr>` border carry
panna mudiyaadhu, so ovvoru row-oda keezh-kodu **cell-la** poga vேndiyadhaachu.

**2. `Button`-oda `icon` prop oru COMPONENT, element illa.**
`<Glyph size={16} />` nu render pannudhu — naan `icon={<ReportsIcon size={16} />}`
nu element kuduthirundhen. **Runtime-la crash.** `icon={ReportsIcon}`-ku
maathiyaachu.

### Aaru freeze aagura vishayam

```
       ┌─ top: semester banner ────────────────┐
       ├─ top: course code + pass mark ────────┤
 left  │                                       │  right
 ID    │        14 course column               │  Notes
 Last  │        (x scroll)                     │
 First │        (y scroll)                     │
       └───────────────────────────────────────┘
```

Corner cell — idadhu-um **melayum** sticky — **rendaiyum jeyikkanum**,
illaati identity column course heading mela nazhuvum (illa keezhe, adhu
render fault maadhiri theriyum). z-order: **corner 40 · edge 30 · body 20**.

---

## 9.7 🎨 UI corrections, round 2 — Dinesh, 2026-09-09

| # | Correction | Enna aachu |
|---|---|---|
| 1 | ID · Last · First **moonu column vேndaam** — oru **Student** column | ✅ ID mela (micro mono), **muzhu peru keezhe** surname order-la. **304px → 224px**, **80px meedhi** |
| 2 | Student + Notes sticky, uLLey x scroll, semester congested-aa irukka koodaadhu | ✅ Course column **58 → 68px**. Ovvoru semester block mudiyum idathula **2px divider**, grid muzhukka |
| 3 | Discard/Save **circle badge** + cursor | ✅ Moonu pill, **h-7**, fully rounded. Cursor — keezhe paakka 🔴 |
| 4 | Tracker dropdown-la **6** varanumaa? | ✅ **Aamaa, and already sari.** Keezhe paakka |

### #1 — 80px enna korachadhu

```
munnadi   ID 84  ·  Last 116  ·  First 104   =  304px   moonu heading
ippo      Student 224                        =  224px   oru heading
```

**80px oru course column-a vida perusu.** Antha maatram, adhu edhukkaaga
irukkurathukkே pa panniduthu.

⚠️ **ID mela, peru keezhe** — idhu app-la **vera ellaa list-ukkum ethiraana**
order (#15, #10, #12 ellaam peru mudhalla). **Dinesh-oda call**, and inga
niyaayam irukku: identity block indha screen-la **oru rail**, row-oda
subject illa — and secretary paper list-la irundhu **ID-yai** thaan
padichukittu type pannuvaanga.

### #4 — ✅ Aamaa, and vேlai onnum illa

| | |
|---|---|
| #9 Cohorts · in flight | **6** |
| #8 Tracker · In flight dropdown | **6** |

`COHORTS_IN_FLIGHT` **oru edathula** thaan irukku (`dashboard/demoData.js`) —
rendu screen-um adhையே padikkudhu. **Vera vera aaga vaaippே illa.**

---

### 🔴 #3-la irundhu vandha vishayam — idhu **app muzhukka**

Dinesh Tracker-oda save badge-ku cursor kettaar. Paatha podhu:

> **Tailwind v4 `<button>`-oda `cursor: pointer` default-a NEEKKIDUCHU.**
> v3-oda preflight adha kudukkum; v4 kudukkaadhu.

Adhoda artham — **indha app-la edhuvume click panradhu maadhiri theriyaadhu**:

| | |
|---|---|
| `Button.jsx` | Ovvoru screen-lum |
| Hand-written `<button>` | **21 file-la 35** |

Tracker-la mattum sari panninaa **rendu button** sari aagum, **migudhi ellaam
thappaave** irukkum. And **cursor screenshot-la theriyaadhu** — review pannum
podhu yaarum pidikka mudiyaadha oru vishayam.

🔧 So `index.css`-la **oru rule**, ellaathukkum:

```css
@layer base {
  button:not(:disabled),
  [role="button"]:not([aria-disabled="true"]) { cursor: pointer; }
}
```

`:not(:disabled)` thaan sookshmam — disabled control `not-allowed`-a
vechukkanum, and `Button.jsx` adha utility-aa podudhu. Utility base-a
jeyikkum, so adhu evanavaachum velை seiyum — aana inga disabled-a
vilakkunaa antha rule **sandaiye poda maattaadhu**.

**Grid cell mattum `cursor-cell`** — adhu override, restoration illa. Grade
cell oru link-um illa button-um illa; adhu **oru cell**, and crosshair thaan
click panradhukku munnadiye *"inga type pannu"* nu sollum.

---

## 9.8 🎨 UI corrections, round 3 — Dinesh, 2026-09-09

| # | Correction | Aachu |
|---|---|---|
| 1 | Select dropdown thirakkum podhu *"31 students"* and *"Student"* header **mela varudhu** | ✅ Strip-ku **`relative z-50`** |
| 2 | Ovvoru semester-oda valadhu border **karuppaa** varudhu — ellaam pola vekkanum | ✅ 2px divider **neekkiyaachu**, ellaa rule-um **oru weight** |
| 3 | Unsaved → **text mattum** · Save → **tick + pachai bg** · Discard → **light grey, chinna radius** | ✅ |

### #1 — z-index, and yen **strip**-la sari pannen

Select-oda popup `z-40`. Grid-oda frozen header cell-um `z-40`. **Ottha
z-index-la DOM-la kadaisiyaa varradhu jeyikkum**, and grid indha strip-ku
**appuram** varudhu. So cohort list *"31 students"*-ku **pinnaadi** render
aachu.

🔧 Sari panradhu **popup-la illa, STRIP-la**. Popup-a `z-50` nu aakkina
**indha oru case** mattum sari aagum; adutha thadava indha strip-la edhaavadhu
serthaa **adhே bug** thirumba varum. Strip-ku **sondha stacking context**
kuduthaa, strip-la eppove enna vandhaalum sari.

### #2 — 2px divider **thappu-nu oppukkuren**

Naan podradhukku kaaranam: banner-a thaandi scroll pannaalum grouping
theriyanum. **Nadai-la adhu thappu.**

Antha grid-oda **muzhu colour rule-um** *"exception-ku mattum colour"* —
aana antha divider **naalu karuppu kodu** varainjadhu. So screen-la
**sattham adhigam-aana kodu structure-ku** poyiduchu, **kavanam thேvaippadura
student-ku illa**. Active row vellai-yaa irukkura adhே kolgai.

Ippo **ovvoru rule-um oru weight**. Block-a pirikkiradhu **width**.

### #3 — moondrula **rendu mattum** button

Mudhalla moonu-um pill-aa irundhadhu. **Adhu thappu** — oru varisai-la moonu
lozenge irundhaa, *"moonu-um azhuthalaam"* nu thonum, and adhula **onnu
velை seiyaadhu**.

| | Enna | Yen |
|---|---|---|
| **N unsaved** | Amber **text** | Nilai, action illa. Colour-e adha solli-dum — button-oda vadivam kadan vaanga vேndaam |
| **Discard** | Light grey, `rounded-sm` | Idhu thaan **azhikkura** onnu, and sivappaa aakkura aasai varum — **thappu**. Sivappu podanaa **aabathaana option** thaan kannula padum. Amaidhiyaa irukkanum |
| **Save changes** | ✅ **Pachai bg + tick** | Screen-la **oru edathula** mattum colour oru **action**-ku selavu aagudhu. Adhu thaangum, yenna save panra edhaavadhu irundhaa **mattum** varum — sivappu row-oda sandai podadhu |

**Tick button-la irukku**, confirmation-la mattum illa: 12px-la *"Save"*-um
*"Saving"*-um kittathatta **ottha vadivam**, and kannu grid-la irukkum podhu
antha glyph thaan button-a **konjam ooram-la irundhu** kandupidikka vaikkum.

---

## 9.9 🖥️ FULL VIEW — Dinesh, 2026-09-09

> **Point sari-yaa? Aamaa, and idhu #8-ku thaan sari.**
> Indha screen oru spreadsheet-a replace pannudhu, and **spreadsheet
> full-screen**. Rail-um header-um **rendu pakkamum ~88px** thinnudhu. Vera
> endha screen-lum adhu **navigation-oda vilai**, and adhu thaanga koodiyadhu.
> Inga adhu **rendu course column and rendu row student** — column-um row-um
> thaan **motha product**-aa irukkura oru screen-la.

### Enna aachu

```
Print-ku MUNNADI  →  [⛶ Full view]        rail + header poidum
                     [⛶ Close view]       thirumba varum
```

| | |
|---|---|
| **URL** | `#/tracker?view=full` |
| **Veliya vara moonu vazhi** | Button · **Esc** · browser **Back** |
| **Icon** | `ExpandIcon` / `CollapseIcon` — pudhusaa varainjadhu |

### 🔑 Moonu mudivu

**1. State-la illa, URL-la.** `useState` podirundhaa moondrum poyirukkum:

| | |
|---|---|
| Refresh pannaa | View **irukkum** |
| Browser Back | View-la irundhu **veliyeRum** |
| Bookmark | Secretary **velை seira maadhiriyே** save panna mudiyum |

**2. Veliya vara vazhi SCREEN-LA irukkanum.** Navigation-a maraikkiradhu
thaan **aabathaana pagudhi**: rail theriyaadhu, veliyeRa vazhi theriyaadhu-na
antha aal **maatikittaar**. *"Esc adikkanum"* nu yaarukkum **theriyaadhu**.

So toggle **azhuthina adhே idathula** irukku, **adhே slot**-la, label mattum
thirumbudhu. **Button nagaraadhu — adhu manasa maathudhu.** Azhuthina pinnadi
idam maarura control thaan **navigation illaadha screen-la** oru aala
thoLaikka vaikkum.

**3. Escape oru ETHANI (ladder).** Ovvoru azhuthalum **kadaisiyaa panna
onnai** thirumbap-perum:

```
Esc  →  edit thirandhirundhaa    cancel
Esc  →  bulk mode-la irundhaa    bulk-a vittu veliye
Esc  →  migudhi                  full view-a vittu veliye
```

`full` irundhaa mattum listener irukkum — saadhaaraNa page-la Esc **dialog-ku**
sondham.

### ⚠️ Yen #8 mattum

`FULL_VIEW_ROUTES` oru **Set**, route-la oru flag illa. App-la vera ellaa
screen-um **shell-ukkuLLe oru document**, and navigation-a maraikkura oru
page-la **aal thoLaiya mudiyum** — so veliya vara vazhi-ya **design pannanum**.
#8-la adhu irukku. Vera edhulum illa, so vera edhuvum antha set-la illa.

---

## 9.10 🎨 Moonu ground, and STATUS ippo FILTER — Dinesh, 2026-09-09

### 1 · Moonu button, moonu ground

Moonum `create`-aa irundhadhu — **ottha azhagaana neela wash**. Oru varisai-la
moonu ottha button irundhaa, **edhu edhu-nu** sollaadhu; ovvoru azhuthalum
**label padikkiradhula** aarambikkum.

**Idhu oru hierarchy illa** — moonum peers. Accent **velை seira onnukku**;
migudhi rendu **ground-la** pirikkudhu, **weight-la illa**.

| Button | Variant | Ground |
|---|---|---|
| **Full view** | `outline` 🆕 | Vellai + kadumaana border — chrome, romba amaidhi |
| **Print** | `quiet` 🆕 | Light grey fill — saadhaaraNa |
| **Bulk entry** | `create` | Light azure — **screen edhukkaaga irukkо adhu** |

`Button.jsx`-la **rendu pudhu variant**. Moonum **36px**, moonum **light** —
ettu status tint-ku selavu aana oru screen-oda mேla oru solid fill irundhaa
**data-vே mudhukkidum**.

---

### 2 · Status ippo **strip-la moonaavadhu DROPDOWN**

> **Idhu naan build panna vidhathai vida nalladhu.**

Ettu status colour **card-oda keezhe oru legend**-aa irundhadhu: **already
kandupidicha** oru fill-a decode panra key. Aana **nija velை ethirthisai** —
42 per irukkura cohort-a thirandhu, **thேvaippadura anju per**-a kandupidikkanum.
Antha velை-kku legend **udhava mudiyaadhu**; innum grid-a scroll panni
**colour row-a thedanum**.

So status ippo strip-la **moonaavadhu control**:

```
[ In flight | Graduated ]   [ 0527 RN ▾ ]   [ Everyone ▾ ]
        tab                    cohort          status
```

⚠️ **Naan mudhalla badge row-aa vachen — adhu thappu.** Dinesh sonnadhu:
strip-la **moonu control**, pudhu row illa. Sari — moonum **ottha vagai
mudivu** (*edhu paakkanum*), so moonum **ottha varisai-la** irukkanum.
Naalaavadhu row oru naalaavadhu **paarvai**-yaa thonum, adhu illa.

### ⚠️ ELLAA ETTU-UM, eppovum — **zero-vum sethu**

Idhu-um Dinesh-oda thiruttham, and idhu thaan mukkiyam.

Naan mudhalla **antha cohort-la irukkura status mattum** kaattinen. Kaaranam:
*"onnum thiruppi tharaadha filter, filter-e illaadhadhavida mosam"*.

**Adhu thappu.** Antha ettu **client-oda sondha vaarthai** (COLOR CODES
worksheet), and **cohort-ku-cohort maarura oru list-a yaaraalum katrukka
mudiyaadhu**. 1226 RN thirakkura director-um 0527 PN thirakkura director-um
**ottha ettu option**-a paakkanum — **avanga sondha count**-oda.

**Zero-vē oru thagaval:**

| | |
|---|---|
| *"Withdrew · none"* | Oru **kelvikku badhil** |
| Antha row **illave illa** | Reader yosippaar — *status podaadha?* *yaarukkum illaya?* *control keduthuduchaa?* |

Ovvoru option-ku-um **count** irukku, so **thirakkura munnaadiyē** mudivu
theriyum: cohort-oda **muzhu vadivathaiyum** indha list-la irundhu padikkalaam.

```
Everyone                     31 students
Unsuccessful — nursing        1 student
Unsuccessful — academic       none
Incomplete                    1 student
Withdrawal in process         1 student
Withdrew                      none
Opted out — temporarily       none
Opted out — permanently       none
Reinstated                    none
```

### Zero-vai select pannaa — table **naduvula** badhil

Ettu-um eppovum irukkiradhaal, **kaali result oru saadhaaraNa mudivu**, oru
thappu illa. So adhukku **spashtamaana badhil**:

> ### No students with this status
> Nobody in 0527 RN is currently marked **Withdrew**.
> The status is on the list for every cohort, so you can see it is empty
> rather than wonder whether it applies.
>
> `[ Show everyone ]`

⚠️ **Table-ukkuLLē, table-ukku pathila illa.** Header **irukkum** — adhu thaan
*"innum 0527 RN thaan, innum 14 course thaan, indha filter-la mattum yaarum
illa"* nu sollum. Muzhu grid-aiyum oru panel-aa maathina **antha ellaam
poidum**, and adhu **error page maadhiri** padikkum.

`colSpan` motha width-lum — message **naduvula** varanum, freeze aana identity
rail-oda keezhe illa.

### Moonu sinnasinna mudivu

| # | Enna | Yen |
|---|---|---|
| 1 | **Row filter aam, column filter illa** | Student oru list — filter panalaam. Course **koodaadhu**: *"muzhu width kaattu"* oru **locked constraint** |
| 2 | **Bulk entry filter-a azhikkum** | *"Motha cohort-oda outcome oru pass-la"* — antha feature-oda **sondha vaarthai**. Moonu row filter-la panna moonu grade podum, **32 left** nu sollum: unmai, aana payanillai |
| 3 | **Filter podum podhu cursor reset** | Cursor **thirai-la irukkura table-la** oru position. Moonu row view-la **row 30**-la cursor irukka mudiyaadhu |

`3 of 36` **counts line-la** thெrikkum — regulatory grid-la **maraincha student
sattham illaama irukka koodaadhu**.

### Keezhe legend-la enna meedhi

Status mela poyiduchu. Keezhe **cell value** mattum — and antha pirivu **sari**:

| | | |
|---|---|---|
| **Row-oda colour** | Indha **STUDENT**-ku enna nadakkudhu | ✅ Filter panna mudiyum |
| **Cell-oda ezhuthu** | Indha **COURSE**-la enna nadanthadhu | ❌ Mudiyaadhu |

*"I-ku filter pannu"* nu panna **onnum artham illa** — oru Incomplete
**oru course-la oru cell**, and antha row **Incomplete status filter-la**
already kidaikkum.

### ...and appuram **antha keezhe strip-um poidichu**

Dinesh: *"bottom-la 'In a cell' section thேvaiyaa?"* — **illa**, and antha
kelvi sari. Adhula irundha **ovvondrum vera edathukku** poyiduchu:

| | Enga poyiduchu |
|---|---|
| **I · W** | Status dropdown-la **muzhu vaarthai-yaa** — *"Incomplete"*, *"Withdrew"*. Rendum registrar notation-la **ulaga vazhakkam** |
| **✓** | `gradeRecord` **oru naalum produce pannaadhu** — type panna mattum. So adhu therinjukka vேndiyavar **grade podravar mattum**, and bulk bar **antha nimisham** solludhu: *"V for ✓"* |
| **–** | *"Prereq"* nu sollura banner-ku keezhe irukku. Antha banner-e vilakkam |
| **75 / 70** | **Ovvoru column code-oda keezhe-yum** — pathinaanku thadava. Antha strip **pathinanjaavadhu** |

App-la **uyaramaana screen**-la ~40px, screen **already sollradhaiye** thirumba
solla selavu aachu. **Kaagidhathula-yum onnum poagala**: Notes column ovvoru
row-oda status-aiyum **vaarthaiyaa** print pannudhu, pass mark column
header-la print aagudhu.

> **Vidhi:** oru legend **thanakku vேra vilakkam illaadha** onnai decode
> pannum podhu thaan idam sambaadhikkum. Status filter aana pinnadi, indha
> legend **thanoda meedhi-yai** decode pannikittu irundhadhu.

### 🔴 Innoru class-conflict pidichen

Chip-la `border-y-transparent` and `border-st-nursing-edge` **rendum**
irundhadhu — **ottha specificity-la rendu border-colour utility**. Edhu
jeyikkum-nu Tailwind **emit panra order** mudivu pannum, **naan ezhudhina
order illa**. Adhu **design decision maadhiri udutthina oru nAnayam suzhattal**.

🔧 Oru edge-ku **oru utility**. Select aana nilai oru **ring** — and adhu
nேrmaiyaana signal-um: fill **status colour-e**, so adha karuppaakkina
*"status maarichu"* nu sollum.

---

## 9.11 🎨 Legend thirumba, and REINSTATED sari aachu — Dinesh, 2026-09-09

### 1 · Colour key **thirumba vandhuduchu** — naan neekkinadhu **thappu**

Ettu status filter aana pinnadi indha strip **thேvaiyillai** nu ninaichen:
*"antha ettu vaarthai-yum ippo dropdown-la irukku"*.

> ⚠️ **Dropdown VAARTHAI-yai kaattudhu, COLOUR-a illa.** Adhu thaan idaiveLi.

36 row-a scan panra director **fill-a padikkiraar** — colour edhukkaaga
irukko adhே. And oru fill ezhuppura kelvi *"indha manjal enna?"*. Dropdown
adhukku **badhil solla mudiyaadhu**: adhu vellai ground-la oru label list.
Grid-um mudiyaadhu — Notes column-la **oru row-ku oru row** mattum.

**Rendu vேra velை, rendum thேvai:**

| | | |
|---|---|---|
| **Dropdown** | peru → row | *"withdrawal-a kaattu"* |
| **Keezhe strip** | colour → peru | *"antha manjal row enna?"* |

Oru key, **vேra vilakkam illaadha** onnai decode pannum podhu thaan idam
sambaadhikkum. **Colour-ku vேra vilakkame illa.**

⚠️ **Cell value (`I` `W` `✓` `–`) and pass mark — adhu poyiduchu, poyiduchu
thaan.** Ovvondrum **appearing idathula** vilakkam irukku (§9.10 kadaisi).

### 2 · 🔴 Reinstated — `*` **client-oda mark, and vேra artham**

Dinesh: *"in table i see reinstated only `*` — that is not clear"*.
**Rendu vidhathula sari.**

**Mudhal vishayam — antha asterisk avanga-oda, and adhukku vேra artham.**

> **Client Q2, verbatim:** asterisk **MOBILITY / TRANSITION** student-a
> kurikkum — *"not required to take the first three semesters of nursing
> courses"*.

Avanga symbol-a reinstatement-ku eduthukkiradhu **pudhusaa onnu
kandupidikkiradhavida mosam**: avanga **sariyaa padikkura oru mark**-ku
sattham illaama **pudhu artham** kudukkudhu.

*(And indha grid-la mobility oru **muzhu cohort** — 0525 RN Mobility, 0527
Transition — so per-row mobility mark-nu vachaa **ovvoru row-lum** asterisk
varum. Avanga sheet-la thேvai, yenna mobility-um traditional-um **oru
roster-la** irukkaanga; namma-la illa. So adhu **muzhusaa poyiduchu**.)*

**Rendaavadhu — Reinstated avanga-oda ETTU colour code-la ONNU.**

Adhu avanga sondha COLOR CODES worksheet-la, fail-um withdrawal-um pakkathula
— **college already antha row-a colour pannudhu**. *"Exception-ku mattum
colour"* oru naalum avanga palette-ku ethiraana vidhi illa; adhu **nallaa
irukkura student-a colour panradhukku** ethiraana vidhi. And oru reinstated
student-a **office kandippaa kandupidikkanum**: avanga completion **vேra
cohort-ku** (Q16), and avanga meedhi requirement **pakkathula irukkuravanga
maadhiri illa**.

### Precedence — **nadakkura vishayam, nadandha vishayathai vidum**

```
rowTone(student) = rowStatus(student) ?? (reinstated ? "reinstated" : null)
```

Reinstated aana student **withdrawal-la** irundhaa → avar **WITHDRAWING**.
Adhu thaan **ippo** nadakkudhu, and roster-a scan panravar **adha thaan**
seiyanum. Avanga reinstatement innum unmai — **Notes column-la vaarthaiyaa**
theriyum.

### Notes column ippo enna sollum

| Nilai | Notes-la |
|---|---|
| Reinstated, vேra onnum illa | **Entered at semester 2** — meedhi enna kadan nu solra paadhi |
| Reinstated **and** withdrawing | Status *"Withdrawal in process"*, **and** keezhe *"Reinstated at semester 2"* |

### 🧪 Check

| | |
|---|---|
| **Ellaa reinstated student-um** ippo colour-la | ✅ **7 per**, 4 cohort |
| Dropdown *"Reinstated N"* == grid colour panradhu | ✅ |
| Live exception historical-a jeyikkum | ✅ |
| Legend chip-ku **ettu token-um** irukku | ✅ |

---

## 9.5 ⏸️ Meedhi irukkiradhu

| Enna | Yaar |
|---|---|
| **Kannaala paakkanum** — 1280 / 1024, keyboard pass, print preview | **Dinesh** |
| `course_grades` schema — student × course × term × value | **PM** |
| `course_withdrawals` — Q20-ku (`W` cell) | **PM** |
| Save nija-vaa illa (550ms simulate pannirukku) | Dev team |
