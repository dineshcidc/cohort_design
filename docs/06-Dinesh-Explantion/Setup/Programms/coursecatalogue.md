# 🎓 #47 · #48 — Course catalogue (Dinesh-ku)

> `programslist.md`-la **programme** paarthom. `programdetail.md`-la oru
> programme-oda **ulle** poanom.
>
> Ippo **course-oda sondha veedu**.
>
> 📍 `#/setup/courses`

---
---

# PART 0 — Mudhalla oru mukkiyamaana vithyaasam

## Programme course-a **sondhamaa vechukkala**. **Kaattudhu**.

```
BIO 201  Anatomy & Physiology I
   |
   +--> ADN Traditional   semester 1-la irukku
   +--> PN Embedded       semester 1-la irukku
   +--> ADN Mobility      prerequisite-aa irukku

ORU course. MOONU programme.
```

Antha `BIO 201`-a *"ADN-oda course"* nu sonna thappu. Adhu **college-oda
course**. ADN adha **kekkudhu**, adhu mattum.

> 🔑 Adhaan catalogue **Programs-oda pakkathula**, adhukku **ulle** illa.
>
> ```
> Setup
>   |-- Programs            <- anju programme
>   |-- Course catalogue    <- padhinanju course      PAKKATHULA
>   |-- Sites
>   |-- Users & Access
> ```

## 🔴 Naan idha oru thadava thappaa pannen

Aarambathula `#44` ovvoru programme page-lum `Course catalogue` nu oru button
irundhadhu.

**Neenga kettadhu:** *"every view page-la Course catalogue irukku, anga en
catalogue varudhu?"*

**Sari-yaana kelvi.** Antha button rendu thappu sonnadhu:

1. *"Indha programme-ku oru catalogue irukku"* — illa, college-ku thaan irukku
2. Anju page-la irundhum **ore edathukku** poanadhu — appo yen anju thadava?

Ippo antha link **oru edathula mattum** — `#43`-la, anga catalogue nejamaava
oru **pakkathu porul**.

⚠️ Idhe thappu breadcrumb-lum oru mani neram irundhadhu:
`Programs > Course catalogue`. Adhu-vum poachu. **Catalogue-ku parent page
kidaiyaadhu.**

---
---

# PART 1 — Indha page yen **munnadi** kattinom

Setup-la **mudhal screen** idhu. Karanam:

> 🔑 **Indha padhinanju row mattum thaan indha app-la nejamaana data.**

Meedhi ellaa list-um namma **kandupidicha** row. Student peru, cohort, site
address — ellaam namma ezhudhinadhu.

Indha padhinanju:

```
Client-oda document (nursing-program-information.md)
       |
       |  oru oru-aa padichu, cross-check panni
       v
docs/05-pages-explanation/Courses/COURSES.md
       |
       v
src/screens/students/courses.js   <- COURSES
       |
       v
#47 table
```

**Onnum kandupidikkala.** Adhaan idhu mudhalla.

---
---

# PART 2 — Page eppadi irukkum

```
Course catalogue
Every course the college teaches — fifteen of them.

[ Nursing 7 ] [ Academic 8 ]      [ 🔍 Search...        ]   [+ New course]
     ^^^^ default

+--------------------------------------------------------------------+
|                          |  Contact hours per week  |               |
| Course          Credits  | Theory  Lab  Clinical | Weekly | Used in |
+--------------------------------------------------------------------+
| NUR 112  pass 75%    7   |   4      6      3     |   13   | RN 1    | >
| Fundamental Concepts...  |                       |        | PN 1    |
+--------------------------------------------------------------------+
| NUR 113  pass 75%    8   |   4      3      9     |   16   | RN 2    | >
| Nursing Concepts I       |                       |        | PN 2    |
+--------------------------------------------------------------------+
```

## 2.1 Ettu column, aana **naalu ondru serndhadhu**

```
Course | Credits |[ Theory  Lab  Clinical  Weekly ]| Used in
                  \___________________________/
                    "Contact hours per week"
```

Naalum **ore alavu**, vera vera paagam. Thani-thaniyaa header poattaa, naalum
**naalu vera vishayam** madhiri theriyum.

💡 Idhe idiom `#8`-la eppove irukku — semester banner, adhukku keezhe column.

## 2.2 `Weekly` — **kanakku**, type panna number illa

```
Weekly = Theory + Lab + Clinical
```

Client document-lum antha column irukku. **Namma adha copy pannala — kanakku
podrom.**

🔑 **Yen?** Naalu number pakkathu pakkathula irundhu, ondru copy pannadhaa
irundhaa, oru naal antha naalum **oththu poagaadhu**.

⚠️ And idhu **oru sodhanai-yum** — namma kanakku avanga document-oda number
oththu poagudhu-na, **transcription sari** nu artham.

## 2.3 `Used in` — **indha screen-oda uyir**

```
NUR 112    ->   RN 1 · PN 1
SPH 106    ->   RN 3 · PN 3 · TR pre
NUR 211    ->   RN 4 · TR 4
NUR 209    ->   TR bridge
```

Idhu **type pannadhu illa**. `CURRICULUM`-la irundhu **padikkudhu**.

### Eppadi kanakku aagudhu — `NUR 112`-ku

```js
CURRICULUM = {
  RN: [
    ["NUR 112", "MTH 100", "BIO 201"],            <- ithula irukkaa? AAMAA
    ["NUR 113", "ENG 101", "PSY 210", "BIO 202"],
    ["NUR 114", "NUR 115", "SPH 106"],
    ["NUR 211", "BIO 220"],
    ["NUR 221", "HUM ELE"],
  ],
  PN: [
    ["NUR 112", "MTH 100", "BIO 201"],            <- ithulaiyum AAMAA
    ...
  ],
}
```

Rendu vishayam thaan edukkudhu:

| | Enga irundhu |
|---|---|
| `RN` / `PN` / `TR` | **Endha programme-oda list** |
| `1` / `4` / `5` | **Antha list-la ethanaavadhu edam** + programme-oda **mudhal semester number** |

Moonu edathula thedudhu: **curriculum · prerequisite · bridge**.

```
CURRICULUM
    |
    +---> #8 Tracker grid    (column varaiyudhu)
    +---> #44 semester block
    +---> #47 "Used in"       <- ORE array
```

🔑 Ore array padikkiradhaala, `#47` sollradhu `#8` kaattradhukku **maaraa
irukka mudiyaadhu**. Kai-yaala type pannirundhaa, oru naal catalogue *"semester
3"* nu sollum, Tracker adha **semester 3-la kaattaadhu**.

## 2.4 🔴 **Orphan** — indha column irukkura mudhal karanam

```
| MTH 100  ...  |  Used in:  Not in any programme  |
```

`#48`-la oru course serthu, **endha semester-lum poadaama vittaa** — adhu
*orphan*. Irukku, oru row-a edukkudhu, **yaarukkum kathukkodukkala**.

Vera endha screen-lum idhu **theriyaadhu**. `#44`-la poai paathaa, **illaadha
ondra** eppadi paakka mudiyum?

> Innaikku padhinanju-lum orphan illa. **Adhaiyum paakka mudiyanum** —
> "onnum illa" nu theriyaradhu-kkum oru madhippu irukku.

## 2.5 🔴 Oru nejamaana thappu — `NUR 209` **orphan-aa theriyuchu**

2026-09-15 mathiyam, Betty badhil vandhadhukku appuram:

```
NUR 209  CURRICULUM.Transition-la irundhu VELIYE poachu
             (bridge, semester illa)
                    |
                    v
usedIn() rendu edam mattum paarthadhu:
     - CURRICULUM
     - TRANSITION_PREREQ
                    |
                    v
NUR 209  ->  onnum illa  ->  #47-la ORPHAN
```

**Antha screen-oda mukkiya velaiye orphan-a kaattradhu.** Adhu **thappaana
orphan** kaattichu — college **venumnu** kathukkodukkura course.

Ippo moonaavadhu edam serthaachu: `TRANSITION_BRIDGE`.

> 💡 **Paadam:** `usedIn()` *"course endha semester-la"* nu kekkala. Adhu
> *"course **enga vendiyadhu**"* nu kekkanum. Semester oru vazhi, prerequisite
> innoru vazhi, bridge moonaavadhu.

⚠️ Idhu **pazhaya check**-la kedaichadhu. Antha check pazhaya model-ukku
ezhudhinadhu, so adhu **thappaana assert**-la fail aachu — aana **sariyaana
karanathukku**.

## 2.6 🔴 Rendaavadhu thappu — `TR 1` nu ezhudhichu *(2026-09-16)*

**Dinesh kettadhu:** *"`RN 1`, `PN 1` apdina enna, epdi athu varudhu?"*

Naan antha kanakka vilakka poai, **innoru thappa pidichen**.

```
CURRICULUM.Transition = [ ["NUR 211","BIO 220"], ["NUR 221","HUM ELE"] ]
                              ^ list-la 1-vadhu      ^ list-la 2-vadhu

usedIn()  "list-la ethanaavadhu edam" nu ezhudhichu:
              NUR 211  ->  TR 1
              NUR 221  ->  TR 2
```

**Aana Betty badhil sonna pinnadi**, Transition **4-la aarambikkudhu**:

```
#44  #/setup/transition-none   ->  "Semester 4"    "Semester 5"
#47  Used in                   ->  "TR 1"          "TR 2"
                                    ^^^^^^^^^^^^^^^^^^^^^^^^
                                    ORE semester, RENDU peru
```

### Yen nadandhadhu

`FIRST_SEMESTER = { Transition: 4 }` nu 09-15-la serthom. Antha offset-a
**ellaarum padikka** vendum:

```
#44  block                 padikkudhu   ✅
#43  strip                 padikkudhu   ✅
#46  index                 padikkudhu   ✅
#8   column                padikkudhu   ✅
#9 #10 #7  SemesterTrack   padikkudhu   ✅
#47  Used in               PADIKKALA    🔴
#46  picker-oda reason     PADIKKALA    🔴
#16  student header        PADIKKALA    🔴   (vera modul, adhe thappu)
#16  Programme journey     PADIKKALA    🔴   (node 1 · 2 · 3)
```

**Ezhu edam sari, naalu vittu poachu.**

> 🔑 **Paadam — and idhu Part 2.5-la irukkuradha vida periyadhu:**
> Oru array-oda **index oru semester number ILLA**. Rendaiyum ondru nu
> ezhudhura ovvoru edamum, indha thappu **thirumba varra edam**.
> `firstSemester()` mattum thaan index-a number-aa maatha anumathi.

### Sari pannadhu

```
usedIn()                i + 1        ->  firstSemester(programme) + i
pickable() reason       i + 1        ->  firstSemester(key) + i
StudentProfileHeader    shown illa   ->  shown={currentSemester(cohort)}
#16 Programme journey   i + 1        ->  semesterAt(cohort, i + 1)
```

Kadaisi rendum **Students module-la** — `#16` header-la Transition student
*"2 of 3"* nu kaattikittirundhadhu. **Betty-oda point 7 antha label pathi
thaan** — `#9`, `#10`, `#7` moonum sari pannikkichu, `#16` mattum vittu
poanadhu.

### 🆕 `semesterAt()` — pudhu helper *(Dinesh, `A` nu mudivu)*

`currentSemester(cohort)` *"ippo endha semester?"* nu mattum thaan badhil
sonnadhu. Journey-ku **ovvoru node-kkum** badhil vendum.

```js
semesterAt(cohort, 1)  ->  null   (bridge)
semesterAt(cohort, 2)  ->  4
semesterAt(cohort, 3)  ->  5
```

🔑 **Copy pannaama, perusaakkinom.** Oru position-a semester number-aa
maathura **rendaavadhu function** — adhu thaan indha thappu **thirumba varra**
vazhi. Ippo `currentSemester()`-um idhe function-a kooppidudhu.

### Journey-la enna maarudhu

```
Munnadi:                        Ippo:
 (1)   (2)   (3)                 (–)     (4)     (5)
Sum26 Fall26 Spr27              Sum26   Fall26  Spr27
                               [BRIDGE]

"semester 2 of 3"        ->  "in semester 4 · term 2 of 3"
"in this cohort from         "in this cohort from the bridge."
 semester 1."
```

⚠️ **Pip-um node-um innum MOONU thaan** — avanga moonu term padikkiraanga,
adhu maaraladhu. Maarunadhu **vaarthai mattum**. `SemesterTrack` 09-15-la
edutha adhe vazhi: *pip = evlo thooram, vaarthai = nejamaana number*.

🔑 **Vera programme onnum thodala** — `renumbered` nu oru sodhanai *kekkudhu*,
programme peru-va *paakkala*. So naalaiki innoru programme 1-la aarambikkalaina,
indha code-a thoda vendiyadhu illa.

---
---

# PART 3 — Varisai, filter, search

## 3.1 Varisai — **Nursing mudhalla**, alphabetical illa

Alphabetical-aa poattaa:

```
BIO 201
BIO 220
ENG 101
HUM ELE
MTH 100
PSY 210
SPH 106
------------ inga varaikkum academic ettu
NUR 112
NUR 113
...
```

🔴 **Student progress-a mudivu pannura ezhu course, keezhe poidum.** Padhinanju
row-la, adhu **page-e thala-keezhaa** aanadhu.

Ippo:

```
NUR 112 ... NUR 221       ezhu nursing
--------------------
BIO 201 ... SPH 106       ettu academic
```

**Alphabetical kuduthadhu ondrum poagala:**

| Alphabetical edhukku nallaadhu | Inga yen thevai illa |
|---|---|
| Position vachu thedaradhu | Padhinanju row **ore paarvaiyila** theriyum |
| Ctrl+F | Adhu browser-oda velai, table-oda illa |
| Oru course-a thedaradhu | **Search box** irukku |

And moonu edam **ore varisai** solludhu: `courses.js`-la declare pannadhu,
table-la varradhu, filter-oda varisai.

## 3.2 Rendu lens — `All` **poachu**

Munnadi moonu: `All · Nursing · Academic`. Ippo rendu.

🔑 **Karanam:** indha rendu catalogue-a **muzhusaa pirikkudhu**.

```
Nursing 7  +  Academic 8  =  15        <- onnum meedhi illa
```

Moonaavadhu segment *"filter pannaadha"* nu mattum thaan solla mudiyum. Adhu
oru **lens illa**, oru **thappicha vazhi**.

### ⚠️ Aana inga adhukku oru **vilai** irukku — and adha kuduthom

`#15` student list-la `All` neekkumbodhu vilai illa: **251 student oru
list-la** yaarukkum edhukku?

Inga vera. *"College enna kathukkodukkudhu?"* — adhu **nejamaana kelvi**, and
`All` adhukku badhil sollum.

**So antha badhila vera edathula kuduthom:**

1. Varisai **nursing mudhalla** — rendu paagamum ore page-la theriyum
2. Segment-la **ennikkai** (`Nursing 7`, `Academic 8`) — motham 15 nu kootikka mudiyum
3. 🔑 **Search-ku innoru vishayam** — keezhe

## 3.3 Search — **rendu pakkamum paakkum**

Neenga `Nursing` lens-la irundhu `"microbiology"` nu thedureenga.

`BIO 220` **academic**, so indha lens-la **onnum kidaikkaadhu**.

`All` lens irundhaa idhu prachanai illa. Illaadha-bodhu, kaali table oru
**bug** madhiri theriyum.

So:

```
+------------------------------------------------+
| No nursing course matches "microbiology".      |
|                                                |
| 1 academic course does.   [ Show academic ]    |
+------------------------------------------------+
```

> 🔑 **Oru lens-a neekkina, adhu senja velai-ya vera edathula seiyanum.**
> Neekki vittu poaradhu illa.

## 3.4 Search **code-um title-um** paakkum

```
"BIO"            ->  code match      (avanga worksheet vachirukkaanga)
"microbiology"   ->  title match     (code theriyaadhu)
```

Rendu vagai aalum indha catalogue-a theduvaanga.

## 3.5 Pagination illa, sort button illa

**Padhinanju row.** `#15` 251 row-ukke pagination vendaam nu sonnadhu; inga
kelvi-ye illa.

**Sort button yen illa?** Sortable header oru **vaakkuruthi** — *"indha
varisai mukkiyam"* nu solludhu. Padhinanju row eppove avanga document-oda
varisai-la irukku. Catalogue oru naal oru thirai-ya thaandi valarndhaa, appo
sort serkkanum.

---
---

# PART 4 — 🅒 `CourseIdentity` — course-a **eppadi ezhudhuradhu**

## 4.1 Idhu oru **primitive**

`#47`-ku **munnadi** kattinadhu. Yen?

```
Moonu screen oru course-a varaiya poagudhu:
   #47  catalogue list
   #44  semester block
   #46  semester editor + picker

Moonum thani-thaniyaa varainjaa  ->  moonum vera-aa aagidum
```

Students module-la `StudentIdentity` idhe velai senjadhu.

## 4.2 **Code mela, peru keezhe**

```
NUR 112   pass 75%
Fundamental Concepts of Nursing
```

Peru mela irukkanum nu thonalaam. **Aana illa.**

Avanga **ellaa document-um** — aaru curriculum table, tracker worksheet,
handbook — course row-a **code-la** aarambikkudhu. Adhu avangaloda
**primary key**, and avanga **adha thaan mudhalla padikkiraanga**.

## 4.3 🔑 Nursing-ku **mark**, academic-ku illa

```
NUR 112     <- karuppa (text-ink)
BIO 201     <- maangalaa (text-ink-muted)
```

**Yen rendukkum mark poadala?**

| | Fail aanaa enna aagum |
|---|---|
| **Nursing** | 🔴 **Semester-e thirumba padikkanum** |
| **Academic** | Illa — varisai illaama edukkalaam |

**Oru vithyaasathukku mattum vilaivu irukku.** Rendukkum label poattaa, oru
label **onnum sollaadhu**.

### ⚠️ Colour badge yen illa?

Pachai `Nursing` pill, neela `Academic` pill — adhu thaan mudhalla thonum.
**Rendu vagaiyila thappu:**

1. Indha app-la colour muzhusum **student status**-ku. Anga colour nu-na *"oru
   aalukku edho nadakkudhu"*
2. Padhinanju row, padhinanju pill = **alangaaram**

Vithyaasam **vaarthaiyaa** solla vendiya edathula — catalogue-oda filter —
adhu **oru control-la oru vaarthai**, ovvoru row-lum oru mark illa.

## 4.4 `pass 75%` — idhu **adaiyaalathoda paagam**

```
NUR 112   pass 75%
BIO 201   pass 70%
```

Avanga handbook rendaiyum vechirukku. So `BIO 201`-la oru C-um, `NUR 112`-la
oru C-um **ore saadhanai illa**.

Antha vithyaasatha **maangal colour**-aa mattum kaattina, adhu oru **unarvu**.
Number-aa poattaa, adhu oru **unmai**. `#8` grid-lum ovvoru column
header-ukku keezhe idhu irukku.

---
---

# PART 5 — `#48` Add / Edit course

## 5.1 Rendu kadhavu, **pencil illa**

```
[+ New course]        <- pudhusu
row click             <- irukkuradha maatha
```

**Pencil icon yen illa?** Padhinanju row-la padhinanju pencil — *"indha row-a
maathalaam"* nu padhinanju thadava sollradhu. Chevron **oru thadava** solludhu,
and **row-e** thaan target.

⚠️ **Neenga thaan idha ketteenga.** Mudhal version-la `New course` mattum
irundhadhu — **irukkura course-a thoraka vazhi-ye illa**. Adhu vittu poanadhu.

## 5.2 Ezhu field — aaru **ABN kekkuradhu**

Alabama Board of Nursing-oda sondha vaarthai:

> *"Enter the Course Number, Course Title, Total Credit, Theory Clock/Contact,
> Lab Clock/Contact hours, and course description for courses with exception of
> elective courses."*

```
Course Number      ABN
Course Title       ABN
Total Credit       ABN
Theory hours       ABN
Lab hours          ABN
Description        ABN
Clinical hours     <- CLIENT-oda sondham
```

⚠️ **Description-a neekka thonum** — yaarum nirappa maattaanga. **Aana adhu
namma mudivu illa.** Field serkkuradhu oru mudivu; field neekkuradhu **thirumba
varra oru submission**.

### `Clinical` yen serthom?

Avanga **ovvoru curriculum table-lum** clinical column irukku. And nursing
course-ku adhu thaan **periya number**:

```
NUR 221    theory 3    lab 0    clinical 12
```

Regulator-oda list-ukku sari-yaa nikka adha neekkinaa, **nursing course-a
varnikkura number-e** thooki eriyuradhu.

## 5.3 🔑 *"Nursing-aa academic-aa?"* nu **kekkave illa**

Badhil **course number-la eppove irukku**:

```
NUR 112   ->  nursing
BIO 201   ->  academic
```

Dropdown vechirundhaa, oruthar `NUR 112` nu type panni dropdown-la
`Academic` nu poattirukkalaam. Appuram `#8` grid oru cell-oda colour-ukku
**rendu source** vachirukkum.

**So form adha kandupidikkudhu, and kandupidichadha sollum:**

```
Course number
[ NUR 112                    ]
A nursing course — passes at 75%      <- live-aa maarum
```

`NUP` nu type pannaa, udane *"An academic course"* nu maarum. **Typo
thaanaa velila varum.**

## 5.4 Moonu step, oru panel

```
form      nirappu
confirm   ENNA FILE AAGUM nu padi        <- idhu thaan mukkiyam
done      catalogue-la serndhuduchu
```

### Naduvula irukkura step — *"nichayamaa?"* **illa**

Course serkkuradhu **aabathu illa**. Oru semester adha kekkura varaikkum
yaarukkum onnum aagaadhu.

🔑 **Karanam vera — form MOONU vishayatha KANAKKU podudhu:**

```
Type          <- prefix-la irundhu
Pass mark     <- type-la irundhu
Weekly total  <- moonu field-la irundhu
```

Moonaiyum **yaarum type pannala**. And rendu, student fail aanaa enna aagum nu
**mudivu pannum**.

`NUR`-ku badhil `NUP` type pannavar oru **academic course** file
pannirukkaar — and adhu **maasa kanakkula appuram** thaan theriyum, Tracker
column thappaana weight-la varaiyum-bodhu.

### ⚠️ Confirm step form-a **thirumba kaattaadhu**

```
+---------------------------------------------------+
| Add NUR 112?                                      |
| This is what gets filed. Three of these were      |
| worked out rather than typed.                     |
|                                                   |
| NUR 112                                           |
| Fundamental Concepts of Nursing                   |
|                                                   |
| +-----------------------------------------------+ |
| | A nursing course, passing at 75%              | |  <- tint
| | Failing it repeats the semester. Read the     | |
| | number above — it came from the NUR prefix,   | |
| | not from a choice.                            | |
| +-----------------------------------------------+ |
|                                                   |
| [Credits 7][Theory 4][Lab 6][Clinical 3][Weekly 13]|
|                                          ^^^^^^^  |
|                                          derive   |
|                                                   |
| It joins the catalogue only. No semester requires |
| it until somebody says so.                        |
|                                                   |
|                    [ Back ]  [ Add course ]       |
+---------------------------------------------------+
```

Neenga type panna vaarthaiya thirumba kaattuvadhu **payanillaadha
confirmation** — ippo thaan ezhudhinadha thirumba padikka sollradhu.

**Derive panna paagam tint aagirukku.** Adhu thaan indha step-oda karanam.

### Edit panra-bodhu innoru vari varum

```
RN 1, PN 1 already require this course — the figures above are
what those cohorts will see on the Tracker.
```

Idhu `usedIn()`. **Neenga oru credit number maathureenga; adhu rendu
programme-oda Tracker-a thodum.**

## 5.5 `HUM ELE` — code shape-oda kadhai

Code sodhanai: **moonu ezhuthu, oru space, moonu ILAKKAM**.

```
NUR 112   ✓
BIO 201   ✓
HUM ELE   ✗   <- eccharikkai varum
```

⚠️ Mudhal version *"moonu ezhuthu, moonu character"* nu irundhadhu — `HUM ELE`
**summa-va ulle poachu**.

🔴 **Aana `HUM ELE` thaan velila vara vendiya ore code!** Avanga table-la
*"Humanity Elective (Ethics Preferred)"* nu irukku, **number-e illa**. Namma
thaan antha code-a **kandupidichom**, `#8` grid-ku oru column vendi.

> 💡 Namma sondha kandupidippa ethukkura alavukku thalarnda sodhanai, **onnume
> sodhikkala**.

**Aana idhu oru WARNING, thadai illa.** Page list solludhu: indha form *"also
handles the electives aggregate row"*. So course number illaadha code-um
anumathikkanum — form adha vidudhu, and **enna paarthadho adha solludhu**.

### 🆕 ABN-oda elective row — **vera record**

```
HUM ELE   <- NAMMA code.      College enna kathukkodukkudhu (curriculum)
ELEC      <- ABN-oda code.    Eppadi file aagum (report)
```

⚠️ **Rendum ore vishayam illa.** `#39–42` ABN report `ELEC` nu thaan print
pannanum, namma code-a illa.

## 5.6 Save illa, delete illa

**Save illa** — persistence layer illa. Flow, derivation, validation thaan
deliverable.

**Delete illa** — and `Used in` column thaan karanam. Moonu semester-la
irukkura course-a **neekka mudiyaadhu**, antha moonu semester-ku enna aagum nu
mudivu pannaama. Adhu **`#46`-oda kelvi**, indha form-oda illa.

---
---

# PART 6 — Dev team kekkura kelvi

### K1 — *"`#48` yen dialog? `#46` page-aa irukku?"*

👉 `Dialog.jsx`-oda vidhi: **ulle irukkuradhu kurusaa and mukkiyamaa irundhaa**
modal sari.

| | Ulle enna | Pinnadi irukkura page vendumaa |
|---|---|---|
| `#48` | Ezhu field | **Illa** — catalogue list-a paakka vendiya avasiyam illa |
| `#46` | Table + picker + total + note | **Aamaa** — programme-oda meedhi semester |

`lg` width, karanam theory · lab · clinical **oru alavu, moonu paagam** — ore
varisaila irukkanum. Adukki vechaa, moonu **thani mudivu** madhiri theriyum.

### K2 — *"`Used in`-la `TR pre` and `TR bridge` nu number illaama varudhu?"*

👉 Venumnu.

```
RN 1        semester number
TR pre      prerequisite   —  programme-ku MUNNADI
TR bridge   NUR 209        —  number-la seraadhu
```

Number kuduthaa, avai **neelathukkulla** varum. Antha neelam thaan ACEN
on-time sodhanai.

### K3 — *"Padhinanju course-la ethanai orphan?"*

👉 **Innaikku poojyam.** And adhu theriya vendiya vishayam.

`NUR 209` oru **naal** orphan-aa theriyuchu — antha thappu 10 nimishathula
sari pannaachu.

### K4 — *"Course code maathina enna aagum?"*

👉 🔴 **Ippo prototype-la save aagaadhu**, so kelvi vara mudiyaadhu.

Nejamaana app-la idhu **periya kelvi**: `CURRICULUM` array-la code irukku,
student record-la code irukku, `#8` column-la code irukku. Code maathina
**ellaa edathulum** maaranum, illaati orphan.

Dev team-ku handover point: **code = primary key. Maathradhu rename illa,
migration.**

### K5 — *"`Weekly` column edit panna mudiyaadha?"*

👉 **Mudiyaadhu, and mudiya-kudaadhu.** Adhu `theory + lab + clinical`. Edit
panna vittaa, naalu number **oththu poagaadha** oru record uruvaagum.

Confirm step-la adhu **tint-la** kaattapadudhu — *"idha naanga kanakku
poattom"* nu.

---
---

# PART 7 — Oru varila

> **`#47` = college enna kathukkodukkudhu, padhinanju vari.**
> **`#48` = antha padhinanju-la ondru, and adhu enna vagai nu adhe
> kandupidikkum.**

```
#47   padhinanju row       nejamaana data, kandupidicha data illa
      Used in              CURRICULUM-la irundhu — orphan velila varum
      rendu lens           All poachu, search antha idatha nirappudhu

#48   ezhu field           aaru ABN, clinical client-oda
      moonu step           naduvula irukkuradhu DERIVE pannadha kaattum
      type kekkaadhu       NUR prefix thaan vidhi
```

---

### 📎 File

| File | Enna |
|---|---|
| `src/screens/setup/CourseCataloguePage.jsx` | `#47` — lens, search, rendu kadhavu |
| `src/screens/setup/CoursesTable.jsx` | Ettu column, naalu ondra serndhadhu |
| `src/screens/setup/courseCatalogue.js` | `usedIn()` · varisai · lens vidhi |
| `src/screens/setup/CourseFormDialog.jsx` | `#48` — moonu step, code shape, ELEC |
| `src/components/course/CourseIdentity.jsx` | 🅒 Code mela, nursing mark, pass % |
| `src/screens/students/courses.js` | `COURSES` · `CURRICULUM` · `weeklyHours()` |
| `docs/05-pages-explanation/Courses/COURSES.md` | Padhinanju course, cross-check pannadhu |
