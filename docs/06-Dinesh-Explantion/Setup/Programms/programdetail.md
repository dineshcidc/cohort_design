# 🎓 #44 · #46 · #45 — Oru programme-oda ULLE (Dinesh-ku)

> `programslist.md` padichirukkeenga nu vechukiren. Anga **veliyila irundhu**
> anju programme-a paarthom. Inga **ulle** poarom.
>
> 📍 `#/setup/rn-traditional` · `#/setup/rn-traditional/semester/3`

---
---

# PART 0 — Moonu screen, oru kadhai

`#43`-la oru row-a click panneenga. Appuram enna?

```
#43  Programs list      anju row                PAARKKA
      |
      |  row click
      v
#44  Program detail     oru programme muzhusum  PAARKKA
      |
      |  semester header-la PENCIL
      v
#46  Semester edit      oru semester mattum     MAATHA
```

**#45** vera vazhi — `#44`-la `Edit programme` button, illa `#43`-la
`New programme`. Adhu **course pathi illa**, programme-oda **peru and neelam**
pathi.

| Screen | Oru varila | Enna vagai |
|---|---|---|
| **#44** | Indha programme-la enna kathukkodukkuraanga | **Page** |
| **#46** | Oru semester-la course serkka / neekka | **Page** |
| **#45** | Programme-oda peru · track · neelam | **Popup** |

> 🔑 Rendu page, oru popup. **Yen?** Keezhe Part 7-la.

---
---

# PART 1 — `#44` yen ivlo mukkiyam

## 1.1 Indha page-la irukkura number-a **naalu vera screen padikkudhu**

```
#44  ADN Traditional = 5 semester, 14 course, 72 credit
      |
      +--> #8   Tracker      anju COLUMN varaiyudhu
      +--> #11  Cohort       "eppo graduate aavaanga" kanakku
      +--> #13  On-time      "sariyaana nerathula mudichaangala"
      +--> ACEN report       completion rate-oda keezh paadhi
```

> 🔴 **Indha page thappaanaa, naalum thappu.**
> Adhaan `#44`-a *"Setup-oda idhayam"* nu solren.

## 1.2 Yaaru varuvaanga inga?

**Program Director.** Varushathukku oru thadava, illa rendu thadava.
Curriculum committee oru maatram sonna pinnadi.

⚠️ **Thinamum varra page illa idhu.** Adhaan idhu **padikkura page**, maathura
page illa. Maatharadhu `#46`-oda velai.

---
---

# PART 2 — Page-a mela irundhu keezhe

Idho `#/setup/rn-traditional` eppadi irukkum:

```
< All programs                                      <- breadcrumb

ADN Traditional                          [Edit programme]
RN · Traditional · curriculum version 3

+-----------+-----------+-----------+-----------+
| ADVERTISED| COURSES   | CREDITS   | STUDENTS  |    <- naalu FIGURE
|     5     |    14     |    72     |    94     |
| semesters | in the    | to        | across 3  |
|           | programme | graduate  | cohorts   |
+-----------+-----------+-----------+-----------+

+--------------------------------------------------+
| [ Curriculum 14 ]  [ Version history 3 ]         |    <- rendu TAB
+--------------------------------------------------+
|                                                  |
|  > Semester 1    3 courses · 14 credits · 21 hrs |
|  > Semester 2    4 courses · 17 credits · 25 hrs |
|  ...                                             |
+--------------------------------------------------+
```

## 2.1 Naalu figure — yen tab-ukku **veliye**?

Tab maathinaalum indha naalu **asaiyaadhu**.

> 🔑 Indha naalu **programme-oda sondham**. "Curriculum view"-oda sondham illa.
> Tab-ukku ulle vechaa, tab maathum-bodhu adhu **asanjadhu madhiri** theriyum —
> aana asaiyala, neenga vera ondra paakka poareenga, adhaan.

## 2.2 `Advertised length` — yen **semester**, month illa?

Client kekkura vaarthai: *"advertised program length in terms"*.

Namma badhil: **5 semesters**.

**Yen month-aa sollala?** Adhu namma **kandupidicha** number-aa irukkum. Avanga
document ellaa edathulum **semester**-la solludhu. `terms.js`-um antha number
vachu thaan graduation term kanakku podudhu. `#13` on-time-um adhe number.

> 🔑 **Oru number, naalu screen.** Rendaavadhu number kandupidichaa, oru naal
> antha rendum vera aagidum.

## 2.3 `Credits` figure-la rendu paagam

ADN Traditional:

```
Credits
  72
to graduate
```

Mobility:

```
Credits
  20
+ 24 before it starts
```

**Yen?** Mobility student **aaru prerequisite** mudichittu thaan varraanga.
Antha 24 credit programme-oda ulle illa, **aana avanga padichaanga**. Rendaiyum
oru number-aa kootina, ADN Traditional-oda 72-oda **oppida mudiyaadhu**.

## 2.4 `Students` — `0` varum-bodhu

```
Students
  0
no cohort in progress
```

`0 across 0 cohorts` nu solla maatom. **Aal illaatha edathula number
ezhudhaadha** — `#43`-la `—` poatta adhe vidhi.

---
---

# PART 3 — Curriculum tab — **antha accordion**

## 3.1 Yen accordion, yen ellaam open illa?

Anju semester, ovvondrulum 3–4 course. Ellaam open-aa vechaa:

```
kitta-thatta 60 vari. Yaarum keezhe varaikkum scroll pannamaattaanga.
```

And **mukkiyamaana vishayam thoathudhu** — indha anju **ondre programme**, oru
**varisai**-la, and antha varisai oru student-oda **moonu varusham**.

**Moodi vechaa:**

```
> Semester 1    3 courses · 14 credits · 21 hours a week
> Semester 2    4 courses · 17 credits · 25 hours a week
> Semester 3    3 courses · 15 credits · 23 hours a week
> Semester 4    2 courses · 13 credits · 19 hours a week
> Semester 5    2 courses · 13 credits · 19 hours a week
```

**Anju vari. Idhuve programme.** Appuram neenga paakka vandha ondra mattum
thorakkureenga.

### 🔑 Mudhal ondru mattum open

| | Enna aagum |
|---|---|
| Ellaam open | Namma thavirkka ninaicha antha neelamaana page |
| Ellaam close | **Summary suvar** — onnum theriyaadhu |
| **Ondru open** | "Semester 1 idho, meedhi programme mela keezhe oru varila" |

### ⚠️ Oru chinna technical vishayam — `<details>`

Naanga React state use pannala. Browser-oda sondha `<details>` tag.

**Yen?** Director `Ctrl+F` poattu `BIO 220` thedinaa, **moodi irukkura
section-a browser-e thorandhu** kaattidum. Namma code onnume panna vendaam.
React state-la pannirundhaa, moodi irukkuradhu **HTML-la irukkaadhu**, so
Ctrl+F kandupidikkaadhu.

## 3.2 Rendu vagai block — **dashed** and **solid**

`#/setup/transition-none` thorandhu paarunga:

```
+- - - - - - - - - - - - - - - - - - - - -+
| BEFORE THE PROGRAMME                      |   dashed
| Prerequisites            6 courses        |
+- - - - - - - - - - - - - - - - - - - - -+

+- - - - - - - - - - - - - - - - - - - - -+
| BEFORE THE NUMBERED SEMESTERS             |   dashed
| Bridge — NUR 209         1 course         |
+- - - - - - - - - - - - - - - - - - - - -+

+-------------------------------------------+
| SEMESTER 4 — the ADN programme's own       |   solid
| Semester 4               2 courses         |
+-------------------------------------------+

+-------------------------------------------+
| SEMESTER 5 — the ADN programme's own       |   solid
| Semester 5               2 courses         |
+-------------------------------------------+
```

> 🔑 **Dashed = number-la seraadhu.**
> Idhe mark `#43`-oda strip-lum, `#8`-oda prefix column-lum irukku. Oru
> product-la oru mark, oru artham.

### Yen prerequisite-a `Semester 0` nu sollala?

Number kuduthaa, adhu **neelathukkulla** varum. Antha neelam vachu thaan ACEN
*"on time-la mudichaangala"* nu kekkudhu. Admission-ku **munnadi** padicha
paadatha, padippu neelathula koottaradhu **thappu**.

### 🆕 Bridge — `NUR 209`

Betty 2026-09-15-la ezhudhinaanga:

> *"This course does not count in with the five semesters, but is required for
> certain students… It's really a pre-mobility or bridge course."*

So `NUR 209`-ku **sondha block**, dashed, prerequisite-ku **keezhe** aana
number-ku **mela** — adhu ninnukkura edam appadiye.

⚠️ Prerequisite vera, Bridge vera. Ondru **admission** (varradhukku munnadi),
innondru **kathukkodukkuradhu** (inga, aana ennikkaila illa).

## 3.3 🔴 Antha rendu dashed block-la **pencil KIDAIYAADHU**

Semester block-la pencil irukku. Prerequisite-lum Bridge-lum **illa**.

**Idhu marandhu poanadhu illa — venumnu.**

| | Yaar mudivu pannuvaanga |
|---|---|
| Semester-la course | **Program Director** — curriculum |
| Prerequisite | **Admissions** — yaar ulle vara mudiyum |
| Bridge | Adhe kelvi, vera aal |

Pencil poattirundhaa, "idhaiyum indha aal maathalaam" nu **solli irukkum**.
Namma solla virumbala. So control-e illa, and antha block-oda note-la *"they
are not edited here"* nu **ezhudhiyirukku**.

> 💡 **Paadam:** control vekkaama vidradhum oru mudivu. Adha **ezhudhi
> vekkanum**, illaati adhu marandhu poanadhu madhiri theriyum.

## 3.4 🗑️ Antha *"exit point"* band — **poachu**, and adhu sari

**Munnadi:** Semester 3-kum 4-kum naduvula oru periya colour band:

```
+==========================================================+
| A student may stop here and leave as an LPN              |
| 10 courses · 46 credits · eligible for NCLEX-PN          |
| "Eligible to apply to sit for the NCLEX-PN and leave     |
|  as an LPN after this semester."                         |
+==========================================================+
```

**Neenga sonneenga:** *"athu ethuku anga, no need — that much of info irudha
confusing a irukkum."*

🔴 **Neenga sari, and karanam naan ninaichadhukkum mosam.** Antha kadaisi vari —
quote-la irukkuradhu — **eppove Semester 3 block-oda adiyila irundhadhu**.
College-oda sondha handbook vari adhu. Band adhe vaarthaiye **thirumba**
poattadhu.

```
Semester 3 block
   ...
   note: "Eligible to apply to sit for the NCLEX-PN..."     <- 1

+== BAND ==+
   "A student may stop here and leave as an LPN"
   note: "Eligible to apply to sit for the NCLEX-PN..."     <- 2  ORE VAARTHAI
```

**Oru vishayam, rendu paragraph, oru vari idaiveli.**

### 🔑 Aana antha KANAKKU poagala — velai maarichu

`exitPoint()` nu oru function irukku. Adhu enna kekkudhu:

> *"ADN-oda mudhal moonu semester = PN programme muzhusum-aa?"*

**Aamaa-na**, ADN student moonu semester mudichittu **LPN-aa veliye pogalaam**.

Ippo antha function **screen-la edhaiyum varaiyala**. Adhu `#46`-la **sodhanai**
pannudhu:

```
Neenga SPH 106-a ADN semester 3-la irundhu neekkureenga
   |
   v
exitPoint() rendu thadava kekkudhu:  munnadi enna? appuram enna?
   |
   v
"Munnadi exit point irundhadhu. Ippo illa."
   |
   v
Confirmation popup-la:  "students can no longer stop after semester 3
                         and leave qualified"
```

> 🔑 **Mark oru azhagu. Kanakku oru sodhanai.** Azhagu poachu, sodhanai nikkudhu.

## 3.5 🔴 Oru nejamaana thappu — `exitPoint()` **varisai paarthadhu**

Mudhal version rendu semester-a **position-by-position** oppittadhu:

```
PN sem 1     = [NUR 112, BIO 201, ENG 101]
ADN sem 1    = [BIO 201, NUR 112, ENG 101]      <- BIO mela poachu
                              |
                              v
                        "match illa" -> exit point POACHU
```

**Aana course rendum ondre!** Student ellaa course-aiyum **ore neram**
padikkiraanga. Table-la endha varisai-la theriyudhu-nu antha kelvikku
**sambandham-e illa**.

⚠️ **Idhu yen munnadi theriyala?** Reorder panra vazhi-ye irundhadhu illa. `#46`
reorder button kuduthadhukku appuram, **mudhal check-le** kedaichadhu.

Ippo `.sort()` poattu **set-aa** oppidudhu.

> 💡 **Paadam:** *"idhu thappu nu nirupikka oru vazhi-e illa"* — adhu *"sari"* nu
> artham illa. Pudhu feature **pazhaya thappa velila kondu varum**.

### Aana varisai **vera edathula mukkiyam**

```
Enna KATHUKKODUKKURAANGA   ->  varisai mukkiyam illa  (exit point)
Eppadi KAATTURAANGA        ->  varisai mukkiyam       (#8 grid column)
```

Adhaan `#46`-la reorder button irukku, and impact panel reorder-a **oru
nejamaana maatram**-aa solludhu.

## 3.6 Kaali programme — `ADN Paramedic`

`#/setup` kadaisi row thorandhu paarunga:

```
+----------------------------------------------------------+
| (i) This programme has no courses yet                     |
|     Its 3 semesters exist and are numbered, but nothing   |
|     is taught in them. Open a semester with the pencil on |
|     its header and add courses from the catalogue. No     |
|     cohort can start on this programme until every        |
|     semester has some.                                    |
+----------------------------------------------------------+

> Semester 1    No courses in this semester
> Semester 2    No courses in this semester
> Semester 3    No courses in this semester
```

**Neenga kettadhu idhu** — *"admin oru programme create pani save pannum, name
and semester all zero."*

🔑 **Setup-la idhu mattum thaan nejamaava mudiyaadha nilai.** Meedhi ellaa
kaali-yum *"innum onnum nadakkala"* (sariyaana nilai). Idhu *"velai bakki
irukku"*. Antha vithyaasatha **ezhudhi kaattanum**, illaati adhu oru **thappu**
madhiri theriyum.

⚠️ Idhu **demo data**. Nejamaana college-la indha row kidaiyaadhu — dev team
naalu vari neekkuvaanga.

---
---

# PART 4 — Version history tab

## 4.1 Idhu edhukku?

```
2024-la serndha cohort    ->  antha nera curriculum      14 course
2026-la serndha cohort    ->  ippo-tha curriculum        15 course
```

2024 cohort-oda completion rate-a **2026-oda curriculum vachu** kanakku poattaa
**thappu**. Avanga padichadhe vera.

> 🔑 ACEN-kku badhil solla, **antha nerathula enna irundhadhu** nu theriyanum.
> Adhaan indha tab.

## 4.2 Card illa — **timeline tree**

**Neenga sonneenga:** *"all places we use cards, so keep as timeline tree style
with good spacing gap."*

🔑 **Neenga sari, and karanam style illa — ARTHAM.**

Card nu-na *"idhu oru thani porul, adutha card vera oru porul"*. Cohort-ku sari.
Student-ku sari. **Version-ku thappu** — version ellaam **ore curriculum**, vera
vera nerathula. Antha *"varisai"* thaan indha tab-oda mukkiya vishayam. Card
antha ondra mattum **maraikkudhu**.

```
  (o)  Version 3   CURRENT               Sep 15, 2026 · 2 changes
   |     Semester 3   + SPH 106
   |     Semester 4   - NUR 240
   |
  (o)  Version 2   Replaced              Mar 3, 2026 · 1 change
   |     Semester 1   reordered
   |
  (o)  Version 1   Replaced              at go-live
        The curriculum this programme started with — 14 courses
        across 5 semesters. Nothing has replaced it.
```

Pudhusu **mela**. Neenga ippo irukkuradha thaan mudhalla paakka varreenga;
varalaaru adhukku **keezhe**.

### ⚠️ Colour — pachai illa

`#16` student timeline-la pachai/manjal irukku (`step-done`, `step-now`). Inga
**illa**.

**Yen?** Pachai = *"mudinjadhu"*. Manjal = *"nadakkudhu"*. Adhu **munnetram**.
Version-la munnetram illa — ondru **ippo velai seiyudhu**, meedhi
**maathapattadhu**. Adhu **nilai**, munnetram illa.

So: current-ku app-oda **azure**, meedhi **grey**.

### Version 1-ku date illa — `at go-live`

Product innum live-la poagala. Oru date poattaa, adhu **indha tab-la yaarum
sodhikka mudiyaadha ore number**-aa irukkum. So vaarthaiyaa sollrom.

---
---

# PART 5 — `#46` Semester edit — **pencil-a click panna**

## 5.1 🔑 Indha screen **rendu thadava** varainjadhu

### Mudhal design (naan pannadhu)

`#44`-la mela oru `Edit curriculum` button. Adha adichaa **anju semester-um ore
neram** form aagum. Oru Save. Keezhe **otti-kittu** oru impact bar.

**Yen appadi pannen?** *Atomicity*. Semester 3-la irundhu semester 4-ku oru
course nagarthuradhu **oru velai**. Rendu Save-aa pirichaa, naduvula antha
course **endha semester-lum illa**.

### Neenga sonneenga

> *"Indha UI admin-ku puriyaadhu and kashtama irukkum — semester card inside add
> panra flow admin-ku easy and clear-aa irukkanum."*

### 🔴 Neenga sari, and naan **thappaana kelvikku** badhil sollikittirundhen

| | Ethanai thadava nadakkum | Naan enna panninen |
|---|---|---|
| **Cross-semester move** | Curriculum restructure — **oru thadava** | Idha **easy** aakkinen |
| **Semester 3-la oru course serkka** | **Adikkadi** | Idha **kashtam** aakkinen |

Rare-a easy aakka, common-a kashtam aakkiten. Oru table maatha, muzhu
programme-aiyum form aakka vechen.

### And antha *"orphan"* bayam?

Antha bayam **poagala — velila vandhuduchu**.

Ippo course neekkum-bodhu confirmation **vaarthaila** solludhu: *"SPH 106 would
be left in no programme."*

🔑 **Thaduppadha vida, kaatturadhu nallaadhu** — nilai thirumba sari panna
mudiyum-na, and eccharikkai **nermaiyaa** irundhaa. `#47` orphan course-a eppove
kaatturadhu.

## 5.2 Page-oda shape — **kurusaa, venumnu**

```
< ADN Traditional                          <- back (kekkum, keezhe paaru)

Semester 3
ADN Traditional · semester 3 of 5 · 3 courses, 15 credits, 23 hours a week

+----------------------------------------------------------+
| ^ v  NUR 211   Adult Health Nursing II    6  4  6  ... x  |
| ^ v  BIO 220   Microbiology               4  3  3  ... x  |
| ^ v  SPH 106   Oral Communication         3  3  0  ... x  |
|      TOTAL                               13  10 9  ...    |
+----------------------------------------------------------+
| [ + Add course ]                                          |
+----------------------------------------------------------+
| (i) Eligible to apply to sit for the NCLEX-PN and leave   |
|     as an LPN after this semester.                        |
+----------------------------------------------------------+
| 2 changes in this semester —          [Cancel] [Save      |
| nothing moves anywhere else            curriculum]        |
| until you save.                                           |
+----------------------------------------------------------+
```

**Muzhu page-um oru thirai-la theriyum.** Adhu thaan nokkam.

### Sticky bar illa

Mudhal design-la irundha antha **otti-kittu irukkura bar** poachu.

**Yen?** Eppovum thirai-la irukkura bar, moonaavadhu edit-ku appuram
**furniture** aagidum — yaarum padikka maattaanga. Consequences **oru thadava**
varanum, **mudivu edukkura antha nodi-la**.

Page-la meedhi irukkuradhu oru **ennikkai** (`2 changes`) — adhu **nilai**,
vaadham illa.

## 5.3 Table rendu thadava **varaiyala**

⚠️ Thani screen-oda **ore nejamaana vilai** idhu thaan: rendu edathula rendu
table, and kaalappoakkula rendum **vera** aagidum — column varisai vera, Total
row vera edathula.

```
SemesterTable.jsx
      |
      +---> #44  read-only-aa
      +---> #46  edit={{ onRemove, onMove }} kuduthu
```

**Oru definition.** Rendu screen-um adha **vera frame**-la kaattudhu.

## 5.4 ✕ kekkudhu, ^ v kekkaadhu

**Neenga sonneenga:** *"close mark click panna data we will remove, so
theriyaama admin adha panniduvaar, so we need to ask one small confirmation."*

⚠️ **Aana reorder kekkaadhu.** Vithyaasam *"periya maatramaa"* illa —

| | Apram enna theriyum |
|---|---|
| **^ v** | Course **innum table-la irukku**. Thappaanaa thirumba nagarthalaam |
| **✕** | Course **poachu**. Undo = "enna irundhadhu nu nyaabagam vechu, catalogue-la irundhu thirumba serkkanum" |

> 🔑 Confirmation-ku vilai irukku (idaiyoottam). **Antha vilai thaangakoodiyadhu,
> seidha pinnadi mudivu panna mudiyaadha-bodhu mattum.**

### Antha ✕ popup enna solludhu

```
+------------------------------------------+
| Remove SPH 106 from semester 3?          |
|                                          |
| Oral Communication · 3 credits           |
|                                          |
| 🔴 After this, SPH 106 is in no          |
|    programme — it stays in the catalogue |
|    but nobody teaches it.                |
|                                          |
|              [ Keep it ]  [ Remove ]     |
+------------------------------------------+
```

Innum vera programme-la irundhaa:

```
| Still taught in: PN Embedded, ADN Mobility |
```

🔑 Idhu `usedIn()` — **maatrathukku APPURAM** irukkura curriculum-a kekkudhu.
*"Indha semester-la irundhu poagum"* nu solradhu velai illa (adhu kannukku
theriyum). *"College-la irundhu poagum"* — **adhu yaarum table-a paarthu solla
mudiyaadha vishayam**.

## 5.5 Add course — picker **table-oda keezhe**

Button-a adichaa, Total row-oda **keezhe** picker thorakkum.

**Yen anga?** Course therndhedukkum-bodhu manasula irukkura kelvi: *"indha
semester-la innum 4 credit-ku edam irukkaa?"* Antha badhil **Total row**-la
irukku. So picker adhukku **keezhe**, row **kannu munnadi**.

### 🔑 Picker-la **catalogue mattum** — and **padhinanju-um** varum

```
#47 Course catalogue
    Nursing 7  +  Academic 8  =  15
           |
           |  IDHU MATTUM. Vera vazhi-e illa
           v
#46 Add course
```

Type panna mudiyaadhu, free text illa. **Catalogue-la illaatha course-a oru
semester-la poada mudiyaadhu.** Pudhu course vendumnaa: mudhalla `#48`, appuram
inga.

⚠️ **Aana filter pannala — padhinanju-um kaattudhu**, poada mudiyaadhadha
**grey** panni, **yen nu solli**:

```
NURSING  7
 NUR 112  Fundamental Concepts...   7 cr · 13 hrs   Already in semester 1
 NUR 211  Advanced Nursing...       7 cr · 13 hrs   Already in this semester
 NUR 115  Evidence Based Clinical   2 cr ·  4 hrs   [+ Add]

ACADEMIC  8
 BIO 201  Anatomy & Physiology I    4 cr ·  6 hrs   Already in semester 1
 PSY 210  Developmental Psychology  3 cr ·  3 hrs   [+ Add]
```

🔑 **Yen maraikkala?** Oru course list-la **illa**-na, *"catalogue-la irundhu
adhu poachaa?"* nu thonum. Grey-aa irundhu *"Already in semester 1"* nu sonnaa,
**avanga kettadhukku badhil kedaikkudhu**. Idhe mudivu `#47`-oda search empty
state-lum.

### Moonu karanathukku grey aagum

| Grey | Vaarthai |
|---|---|
| Idhe semester-la irukku | *"Already in this semester"* |
| **Idhe programme-oda vera semester**-la | *"Already in semester 2"* |
| Transition prereq / bridge-la | *"Already a prerequisite / the bridge course"* |

🔑 **Vidhi: oru programme-ukkulla ore course rendu thadava koodaadhu.** Idhu
namma vidhi illa — avanga **anju curriculum-lum** appadi thaan. Rendu thadava
irundhaa, `#8` **rendu column** varaiyum oru grade-ukku, and ABN-ku credit
**rendu thadava** kootappadum.

⚠️ **Vera programme-la irundhaa block illa.** `BIO 201` ADN-lum PN-lum irukku —
adhu sari. Sodhanai **indha programme-ukkulla** mattum.

💡 Kaali `ADN Paramedic`-la padhinanju-um `[+ Add]`-oda varum — onnum grey illa.

## 5.6 Save popup — **indha module-oda idhayam**

**Neenga sonneenga:** *"once add panna, apram enna nadakkum-nu oru confirmation
popup-la thelivaa admin-ku sollanum, after that save."*

```
+-------------------------------------------------------+
| (!) Save this change to the curriculum?               |
|     Semester 3 of ADN Traditional                     |
|                                                       |
|  Before you save                                      |
|  • students can no longer stop after semester 3 and   |
|    leave qualified — those semesters are no longer    |
|    the whole PN programme.                            |
|      Semester 3 would still read "Eligible to apply   |
|      to sit for the NCLEX-PN..."                      |
|  • SPH 106 would be left in no programme — still in   |
|    the catalogue, taught by nobody.                   |
|                                                       |
|  The Tracker's semester-3 column loses a row, the     |
|  programme total drops to 69 credits, and cohorts     |
|  that already graduated stay measured against the     |
|  curriculum they took.                                |
|                                                       |
|                       [ Go back ]  [ Save curriculum ]|
+-------------------------------------------------------+
```

### 🔑 Rendu register, anju alert illa

| | Enna | Eppadi |
|---|---|---|
| **List** | Neenga **mudivu edukkanum**-na vishayam — exit point poagudhu, orphan, kaali semester | Bullet, warn colour |
| **Sentence** | Thaanaa **nadakkura** vishayam — grid column, credit total, pazhaya cohort | Normal text |

Anju alert box-aa poattirundhaa, **thee pidicha madhiri** theriyum. Indha
product-la colour muzhusum **student status**-ku othukkiyirukku.

### ⚠️ Vera programme-oda exit point-um solludhu

Neenga **PN semester 3**-la oru course serkkureenga. Popup solludhu:

> *"ADN Traditional, which you are not editing: students can no longer stop
> after semester 3 and leave qualified."*

🔑 Neenga **thorakka-kooda illaadha page** maaridichu. Vera endha screen-lum
idhu theriyaadhu.

## 5.7 Veliye poagum-bodhum kekkum

**Neenga sonneenga:** *"Close x mark click, also show one confirmation popup."*

Rendu vazhi veliye — `Cancel` button, and mela `< ADN Traditional` breadcrumb.
**Rendum ore madhiri nadakkanum.**

⚠️ **Ondrum maathala-na, kekkaadhu.** Summa thorandhu paarthittu poaradhukku
vilai irukka koodaadhu. Ondrum illaadhadha *"thooki erikkavaa?"* nu kekkura
popup — adha padikkaama close panra palakkam varum, and appuram **mukkiyamaana
popup-um** padikkaama poaidum.

## 5.8 Moonu popup, moonu **alavu** — venumnu

| Popup | Alavu | Endha edai |
|---|---|---|
| Course neekku | Chinnadhu | Oru row. Thirumba serkkalaam |
| Veliye poa | Naduthara | Oru draft. Thirumba pannalaam |
| **Save** | **Periyadhu (`lg`)** | **Curriculum. `#8` · ACEN · ABN thodum** |

🔴 **Oru nejamaana defect inga kedaichadhu.** `Dialog`-ku **max-height
irundhadhu illa**. Neelamaana popup thirai-vida periyadhaa irundhaa **melaiyum
keezhaiyum vettappattu** poidum — title-um theriyaadhu, button-um theriyaadhu.
Neenga `#50`-la paarthu sonneenga. Component-la sari pannaachu, so **ezhu
dialog-ukkum** sari aachu.

---
---

# PART 6 — `#45` Add / Edit programme

## 6.1 Client anju field kettaanga — naanga **moonu** kuduthom

```
Client kettadhu:
   name · type · track · number of semesters · advertised length in terms

Namma kuduthadhu:
   type · track · length
```

### `name` yen field illa?

Peru **kanakku**:

```
type = RN,  track = Traditional    ->  "ADN Traditional"
type = PN,  track = Embedded       ->  "PN Embedded"
type = Transition, track = (illa)  ->  "ADN Transition"
```

Field-aa kuduthaa, oruthar `"ADN - Traditional"` nu type panna mudiyum, and
`#43` list-la **vera peru**, inga **vera peru**.

> Client *"name oru field"* nu sonnaanga. Nejamaa adhu **oru mudivu illa, oru
> vilaivu**.

### `number of semesters` and `advertised length` — **ondre number**

🔑 Rendu thadava kettaa, **rendum vera aagurathukku vazhi panniruppom**.

```
semesters = 5     ->  #46 anju semester nirappum
length    = 5     ->  #11 cohort graduation kanakku
                      #13 on-time sodhanai
                      ACEN denominator
```

Rendum **ore vishayam**. So oru field: `Length`, semester-la, and keezhe oru
vari *"vera yaar idha padikkuraanga"* nu solli.

## 6.2 Track — dropdown, type panna mudiyaadhu

```
RN          ->  Traditional · Mobility
PN          ->  Embedded · Stand-Alone
Transition  ->  (track illa)
```

Type panna vittirundhaa, `"Stand Alone"` and `"Stand-Alone"` **rendu
programme**-aa aagidum — ore curriculum-oda. **Adhe thappu `#43` data-la eppove
kedaichadhu** (Mobility vs Transition).

## 6.3 🔴 `New programme` button — **innaikku velai seiyaadhu**

Form-la therndhedukka mudiyura **ovvoru serkkai-yum** eppove table-la irukku:

```
RN + Traditional      irukku
RN + Mobility         irukku
PN + Embedded         irukku
PN + Stand-Alone      irukku
Transition            irukku
```

Endha ondru poattaalum form solludhu: *"that programme already exists."*

**Mudivu (Dinesh, 2026-09-16): button IRUKKATTUM.**

> Prototype-la button-e illaanaa, dev team-um client-um *"antha button
> kidaiyaadhu"* nu nenaipaanga. Demo data-la anju serkkai-yum
> niraiyirukkiradhaala thaan "already exists" varudhu — **demo-oda vaal,
> design-oda thappu illa**. Nejamaana college pudhu programme serkkum-bodhu
> antha serkkai kaaliyaa irukkum.

## 6.4 Save pannaadhu, delete pannaadhu

**Save illa** — persistence layer illa. Flow, derivation, validation thaan indha
nilaiyila deliverable.

**Delete illa** — cohort odikittirukkura programme-a **neekka mudiyaadhu**,
antha student-ku enna aagum nu mudivu pannaama. Antha kelvi **avangala kaatta
kudiya oru screen**-oda velai.

---
---

# PART 7 — Dev team kekkura kelvi

### K1 — *"`#46` yen page? `#45` yen popup?"*

👉 **Ulle irukkuradhu ethanai neram paarkkanum** nu paaru.

| | Ulle enna | Ethanai neram |
|---|---|---|
| `#45` | Moonu field | 20 vinaadi |
| `#46` | Oru table, picker, total, note, moonu popup | **Yosikkanum** |

Popup-ku **oru vilai** irukku: pinnadi irukkura page **maraiyum**, and adha
paakka mudiyaadhu. `#46`-la pinnadi irukkura programme page thaan neenga
**oppida** vendiya vishayam. So page.

`Dialog.jsx`-oda sondha vidhi: *"a modal earns its interruption when the thing
inside is short and consequential."*

### K2 — *"Semester 4-la aarambikkura programme eppadi velai seiyudhu?"*

👉 `firstSemester`.

```
ADN Traditional     firstSemester = 1    ->  1 2 3 4 5
ADN Transition      firstSemester = 4    ->  4 5
```

⚠️ URL-la irukkuradhu **neenga paakkura number** —
`#/setup/transition-none/semester/4`. So index kanakku:

```
index = 4 - firstSemester = 4 - 4 = 0     <- sari
index = 4 - 1             = 3             <- THAPPU
```

`- 1` nu poattirundhaa Transition-ku thappaana semester thorandhirukkum.

### K3 — *"`Semester 4 of 3` nu yen varala?"*

👉 Antha rendu number **vera vishayam**:

```
length   = 3      <- ETHANAI NERAM (bridge serthu moonu term)
semester = 4      <- ADN-oda NUMBER
```

Rendum `1`-la aarambicha varaikkum ondre madhiri irundhadhu. Transition `4`-la
aarambicha-bodhu velila vandhudhu. So Transition-ku eyebrow vera:

```
ADN Traditional    "Semester 3 of 5"
ADN Transition     "Semester 4 — the ADN programme's own"
```

### K4 — *"Draft enga store aagudhu? Save pannaama page vittu poanaa?"*

👉 **Antha visit-oda sondham.** Page thorakkum-bodhu oru thadava seed aagum,
appuram `live`-a **paakkaadhu**.

**Yen?** Ovvoru render-lum thirumba seed pannaa, **mudhal keystroke-le** edit
azhinjudum. Store maarum-bodhu seed pannaa, **vera tab save pannaa** ungaloda
velai poidum.

Page vittu poanadhu = **kaividaradhu**. Adhaan `tryLeave()` kekkudhu.

### K5 — *"Save pannaa data enga poagudhu?"*

👉 `curriculumStore` — **browser memory**, tab moodina poidum.

```
CURRICULUM                 <- ship aana curriculum (code-la)
     +
store-la irukkura save     <- indha session-oda maatram
     =
liveCurriculumFrom(store)  <- ellaa screen-um padikkuradhu
```

Adhaan `#46`-la save panna, **udane** `#44`-la theriyudhu.

---
---

# PART 8 — Oru varila

> **`#44` = college-oda curriculum document, kanakku poattu.**
> **`#46` = antha document-a maathura ore edam, and maathura munnadi enna
> nadakkum nu sollradhu.**
> **`#45` = programme-oda peru and neelam. Peru kanakku, neelam oru number.**

```
#44  padikkura page      accordion, dashed = number illa
#46  maathura page       oru semester, moonu popup
#45  chinna popup        moonu field, peru derive
```

---

### 📎 File

| File | Enna |
|---|---|
| `src/screens/setup/ProgramDetailPage.jsx` | `#44` — block, accordion, timeline tree |
| `src/screens/setup/SemesterEditPage.jsx` | `#46` — draft, moonu dialog, save |
| `src/screens/setup/ProgramFormDialog.jsx` | `#45` — moonu field, clash check |
| `src/screens/setup/SemesterTable.jsx` | **Oru table, rendu screen** |
| `src/screens/setup/CurriculumImpact.jsx` | Save popup-oda ulle — rendu register |
| `src/screens/setup/curriculumEdit.js` | `draftFrom` · `diffSemesters` · `impactOf` · `versionFrom` |
| `src/screens/setup/curriculumStore.js` | Save enga poagudhu |
| `src/screens/setup/programmes.js` | `exitPoint()` — set, sequence illa |
| `src/screens/setup/courseCatalogue.js` | `usedIn()` — orphan sodhanai |
