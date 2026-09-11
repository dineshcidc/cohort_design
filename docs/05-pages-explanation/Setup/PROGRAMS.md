# ⚙️ SETUP — Programs · Course catalogue · Sites

> **Idhu design doc illa. Idhu *purinjukkura* doc.**
> Design panradhukku munnadi — **indha menu enna, yen, yaaru use panuvaanga,
> and idhu munnadi mudinja naalu menu-kkooda eppadi sேrudhu.**
> Page list flow adhukku appuram.
>
> *Ezhudhinadhu 2026-09-11.*

---

## 1️⃣ Oru vari-la — idhu enna?

> **College-oda sondha amaippu inga irukku.** Endha programme irukku, adhula
> endha semester, andha semester-la endha course, and evlo edathula
> padikkiraanga.

Idhu **studentaiyum cohort-aiyum patthina menu illa.** Idhu **antha ellaathukkum
munnadi irukkura frame**.

---

## 2️⃣ 🔑 Mikka mukkiyamaana vishayam — **Setup MELE irukku**

Naalu menu mudichom: Dashboard · Tracker · Cohorts · Students.

**Antha naalum Setup-ku edhuvum kudukkala. Setup thaan antha naalukkum kudukkudhu.**

```
                    ⚙️  SETUP
                        │
        ┌───────────────┼───────────────┬──────────────┐
        ▼               ▼               ▼              ▼
   🔥 #8 Tracker    #9–14 Cohorts   #15–18 Students   📊 Reports
   (column-e        (programme ·    (grade pass-aa    (ACEN · ABN)
    curriculum)      track · site)   fail-aa)
```

**Thirumba oru arrow illa.** Idhu **oru vazhi** thaan.

### Idhukku aadhaaram — ippo namma **hard-code** pannirukkom

Setup screen-gal **pudhusaa data kekkala**. Ippo `terms.js`-la-yum `courses.js`-la-yum
**file-la ezhudhi vechirukkura value**, adhaiye **admin edit panra record-aa** aakkuradhu thaan.

| Ippo enga hard-code aagirukku | Setup-la yaaru sotthu | Innaikku **yaar padikkuraanga** |
|---|---|---|
| `CURRICULUM` — RN 5 sem · PN 3 · Transition 3, ovvoru semester-lum endha course | **#44** Program Detail · **#46** Semester Requirements | 🔥 **#8 Tracker** — grid-oda **column-ே idhu thaan** |
| `COURSES` — pathinanju course, nursing-aa academic-aa, credits | **#47** Course Catalogue · **#48** Add/Edit Course | **#8 Tracker** · **#16** grades tab · **#7** queue row |
| `PASS_MARK` — nursing **75**, academic **70** | **#48** *(illa programme mேlே)* | **#8** — oru cell **sivappaa aagumaa** nu idhu thaan mudivu pannudhu |
| `PROGRAMME_SEMESTERS` + Mobility-oda **3** | **#45** Add/Edit Program | **#11** cohort code derive · **#8** evlo column |
| `PROGRAMME_TRACKS` — ADN Traditional/Mobility, PN Embedded/Stand-Alone | **#45** | **#11** dropdown |
| `SITES` (Martin · Bibb) · `SITTINGS` (a.m. · p.m.) | **#49** Sites List | **#11** dropdown · **#9** identity chip |
| `TRANSITION_PREREQ` — aaru prereq course | **#46** | **#8** Transition column · **#16** |
| 🔴 **census date** + **first day of classes** | **#46** *(#52 defer aanadhaala inga vandhadhu)* | **ACEN-oda-um ABN-oda-um number rendum** |

> **Padam:** Setup-oda oru screen "pudhu page" mattum illa.
> **Oru constant-a record-aa maathuradhu.** Adhaan indha menu.

---

## 3️⃣ Admin yen idha thirappaanga? — **naalu nேram**

| Eppo | Enna panuvaanga |
|---|---|
| 🔴 **Go-live, mudhal naal** | Onnume illa. **Programme · course · site podaama oru cohort-ே create panna mudiyaadhu.** Q8 *"start fresh"* — adhaavadhu mudhalla varuvadhu **idhu thaan** |
| **Curriculum maarumbodhu** | Pudhu course vandhaa, semester maarina, credit maarina |
| **Pudhu site thorandhaa** | Martin · Bibb — moonaavadhu vandhaa inga sேrkkanum |
| 📋 **ABN report ezhudhumbodhu** | Course-oda **theory / lab hours**, site-oda **address + administrator** — ABN **kandippaa** indha field-a kekkum |

**Ellaa naalum thirakkura menu illa.** `navigation.js`-la Setup keezhe irukkuradhukku
kaaranam-e adhu thaan: *"varusha-thukku oru thadava thoduvaanga; Tracker dhinamum."*

---

## 4️⃣ Ettu page

### Programs

| # | Page | Vagai | Enna |
|---|---|---|---|
| **43** | Programs List | Page | ADN Traditional · ADN Mobility · PN Stand-Alone. Semester count, advertised length, ippo evlo student |
| **44** | Program Detail | Page | Ovvoru semester-lum endha course. 🔑 **PN exit point** marker. Curriculum version history tab |
| **45** | Add / Edit Program | Modal | Peyar · type · track · evlo semester · advertised length |
| 🔥 **46** | Semester Requirements Editor | Drawer | Antha semester-oda **nursing course** and **academic course** — client rendaiyum **vேra vேra-yaa** paakkuraanga, so namma-vum. 🔴 **#52-oda rendu field-um inga**: first day of classes + **census date** |
| **47** | Course Catalogue | Page | Ellaa course-um. Search · nursing vs academic filter · number, title, credits, contact hours |
| **48** | Add / Edit Course | Modal | 📋 **ABN kekkura field appadiye** — number · title · credit · theory hours · lab hours · description |

### Sites

| # | Page | Vagai | Enna |
|---|---|---|---|
| **49** | Sites List | Page | Peyar · address · administrator. **Site-ku evlo student** — idhu compute aagum |
| **50** | Add / Edit Site | Modal | Site peyar · muzhu address · Nursing Program Administrator illa Site Coordinator |

### ⏸️ Phase 2-ku poanadhu

| # | Page | Yen |
|---|---|---|
| ~~51~~ | Academic Terms List | PM-oda schema-la **institution-wide terms table illa**. Cohort-ukkulla madichaachu |
| ~~52~~ | Add / Edit Term | 🔴 **Aana adhoda rendu field-a vidala** — first day of classes + census date **#46-ku poachu**. Ivai storeaagalaati **rendu regulator-oda number-um defend panna mudiyaadhu** |

---

## 5️⃣ Rendu vishayam kandippaa nyaabagam vekkanum

### 🔴 #46 — indha menu-la mikka mukkiyamaana screen

Paakka chinnadhaa oru drawer. Aana adhu **rendu vேlை** seiyudhu:

1. Antha semester-la **endha course** nu solludhu → **#8-oda column adhula irundhu varudhu**
2. **census date** and **first day of classes** vachikkudhu → **ACEN-oda completion rate-um ABN-oda enrolment count-um adhula irundhu varudhu**

> Indha oru screen thappaa irundhaa, **Tracker-oda grid-um thappu, rendu
> regulator-oda number-um thappu.**

### 📋 #48-oda field namma yோசிச்சது illa

Course form-la irukkura aaru field — number · title · credit · theory hours ·
lab hours · description — **ABN-oda sondha list**. Namma design pannadhu illa,
**avanga kேttadhu**. So antha field-la ondru kooda kuraikka mudiyaadhu.

---

## 6️⃣ Idhu thani flow-aa?

**Illa — aana adhukku oru nuNukkam irukku.**

| | |
|---|---|
| **Data-la** | **Thani illa.** Setup thaan naalu menu-kkum ஊட்டுdhu. Mேlே irukkura table paaru |
| **Vேlை-la** | **Thani thaan.** Oru secretary Tracker-la grade type pannumbodhu Setup-ku poagave maattaanga. Idhu **varushathukku oru thadava** velை |

Adhaavadhu: **use panra vidhathula thani, depend panra vidhathula illa.**
Adhanaala thaan idhu sidebar-la **keezhe** irukku, aana naama **Reports-ku munnadi**
kattapoarom — Reports idhula irundhu **padikkum**.

---

## 7️⃣ Pending

| Enna | Yaar |
|---|---|
| **#47 Course Catalogue-la dosage calculation varumaa?** | Q19 = B — *thaniyaa course vேndaam*. So **row illa**, aana #46-la oru note vேnuma nu paakkanum |
| ✅ **Course description MUST vேnum** — 2026-09-11 verify pannaachu | `abn.md`-oda sondha vaarthai: *"Enter the Course Number, Course Title, Total Credit, Theory Clock/Contact, Lab Clock/Contact hours, **and Course Description** for courses WITH EXCEPTION OF ELECTIVE COURSES."* Neekka mudiyaadhu. 🔴 **Aana namma 15 course-la ondrukkum description illa** — avanga curriculum table-la adhu kidaiyaadhu. Client-kitta kekkanum |
| 🆕 **Elective row-ku ABN-oda sondha code irukku** | `ELEC` · title `Humanities` · description `Miscellaneous Electives`. ⚠️ Idhu namma `HUM ELE`-oda **ottha record illa** — `HUM ELE` **curriculum** pakkam (#8-oda column-ku), `ELEC` **report** pakkam. #39–42 `ELEC` print pannanum |
| **Curriculum version history** (#44 tab) — pazhaya version-a eppadi vekkanum | Design pannumbodhu mudivu pannanum |
| **Programme-ku paththa `PASS_MARK`** — ippo global 75/70. Programme-ku vேra vேra-yaa vேnuma? | Client-kitta kekkalaam |
| **#46-oda rendu date** — PM-oda `COHORTSEMESTERS`-la `start_date`/`end_date` irukku, aana **census date thaniyaa vேnum** | PM |

---

## 8️⃣ Adutha step

```
1  Indha file padi  ✅  ← ippo inga irukkom
2  Page list flow   ⬜  ovvoru page-lum enna irukkum, endha order-la
3  Design           ⬜
```

---

### 📎 Sambandhappatta file

| File | Enna |
|---|---|
| [`../Courses/COURSES.md`](../Courses/COURSES.md) | 📚 **Antha pathinanju course, padichu cross-check pannadhu.** #47-oda content idhula irundhu varum |
| [`src/screens/cohorts/terms.js`](../../../src/screens/cohorts/terms.js) | Ippo programme · track · site · sitting hard-code aagirukkura edam |
| [`src/screens/students/courses.js`](../../../src/screens/students/courses.js) | Ippo course · curriculum · pass mark hard-code aagirukkura edam |
| [`../../02-planning/01-page-list/QUICK-SCREEN-LIST.md`](../../02-planning/01-page-list/QUICK-SCREEN-LIST.md) | §7 — ovvoru page-lum enna field |
| [`../../03-client-docs/Alabama Board of Nursing/`](../../03-client-docs/Alabama%20Board%20of%20Nursing/) | #48-oda field enga irundhu vandhadhu |
