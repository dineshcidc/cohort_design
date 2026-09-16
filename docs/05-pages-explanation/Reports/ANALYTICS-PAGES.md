# 📈 ANALYTICS — Phase 1-la enna kattuvom

> **Design-ku munnadi irukkura padi.** [`REPORTS.md`](REPORTS.md)-la *moonu
> submenu yen* nu paarthom. Idhu **Analytics mattum** — ethanai page, ovvondrula
> enna, and **yen antha meedhi-ya kattala**.
>
> *Ezhudhinadhu 2026-09-16.*

---

## 0️⃣ 🔑 Oru vidhi, and adhu maaraadhu

> **Namma kitta irukkura data-va vachu mattum.**
> Illaadha number-a kaatta maattom. Veliyila irundhu edhaiyum kondu vara maattom.

⚠️ Report screen-la oru thappaana number irundhaa — adhu **screen-oda thappu
illa, college-oda thappu-aa** theriyum. Antha number thaan ACEN-ku poagum.

---

## 1️⃣ Namma kitta **enna irukku** — naan paathuten

| Data | Enna irukku | Evlo |
|---|---|---|
| **Student** | status · programme · track · site · semester · membership · entry semester | **251** |
| **Student status** | active · graduated · incomplete · withdrawing · withdrew · unassigned · nursing · academic · optedtemp | **9 vagai** |
| **Membership** | original · reinstated | 240 / 11 |
| **Cohort** | code · programme · track · site · sitting · semester · census · graduates · completion | **10** |
| **Term history** | ovvoru semester-kkum: joined · started · exits · held · ended | ⚠️ **10-la 8** |
| **Exit vagai** | withdrew · optedtemp · optedperm | 3 |
| **Intake term** | Fall 2023 → Summer 2026 | **7 term** |
| **Grade** | passed · current · ahead · prior · incomplete · withdrawn | 6 nilai |
| **Licensure** | sat · confirmed · passed first time | ⚠️ **naalu cohort mattum** |
| **Programme** | neelam · semester · course · credit | 6 |
| **Site** | Martin · Bibb, and per-site student count | 2 |

---

## 2️⃣ ❌ Enna **katta MUDIYAADHU** — and yen

Idhu mukkiyam. Roadmap-la moonu vishayam irukku, **rendu namma kitta illa.**

### ❌ `#32` Enrolment As-At-Date — **kattave mudiyaadhu**

Roadmap solludhu: *"headcount on **any** past date"*.

```
Namma kitta irukkuradhu:   "Summer 2026"     <- TERM
Idhukku vendiyadhu:         "13 Oct 2025"    <- NAAL
```

🔴 **Semester-oda start date and end date data-la illave illa.** Oru naal
kuduthaa, antha naal endha term-la vizhum nu solla mudiyaadhu — so antha naal
yaaru padichitirundhaanga nu **solla vazhiye illa**.

> **Padhilaa:** `Enrolment snapshot` — *"**innaikku** yaaru padikkiraanga"*.
> Adhu namma kitta irukku, and adhu nejam.
>
> ⚠️ Term date data-la vandha appuram, as-at-date screen-aa valaralaam.

### ❌ Job placement — **oru field-um illa**

ACEN moonu vishayam kekkudhu; moonaavadhu *"ethanai per velai-ku poanaanga"*.
Antha data **app-la engayum illa**. Analytics-la kaatta maattom, and ACEN
screen anga **"veliyila irundhu type pannanum"** nu sollum.

### ⚠️ Rendu cohort-ku term history **illave illa**

Q8 — *"start fresh, nothing historical"*. So **10-la 8** cohort-ku mattum
semester-by-semester varalaaru irukku.

🔑 **Screen adha maraikka koodaadhu.** *"Indha rendu cohort go-live-ku munnadi
aarambichadhu"* nu **sollanum** — illaati Betty number kammiyaa irukku nu
nenaipaanga.

---

## 3️⃣ ✅ Anju page — idhu thaan Phase 1

Betty-oda naalu kelvi ([`REPORTS.md`](REPORTS.md) §4), and ovvondrukkum oru page.

```
📈 ANALYTICS
   |
   |-- A1  Reports home            <- enna report irukku
   |-- A2  Term progression        <- "term-la ethanai per thodarnaanga?"
   |-- A3  Cohort outcomes         <- "nerathula mudichaangala? NCLEX pass aanaangala?"
   |-- A4  Attrition & exits       <- "ethanai per vittu poanaanga? yen?"
   |-- A5  Enrolment snapshot      <- "innaikku yaaru padikkiraanga, enga?"
```

---

### 🅐1 · Reports home

| | |
|---|---|
| **Betty-oda kelvi** | *"Enna report irukku, and edhu innaikku thayaar?"* |
| **Route** | `#/reports` |

**Enna irukkum**

- Naalu report card — peru, oru vari vilakkam, **kadaisiyaa edhula irundhu kanakku poattadhu**
- ACEN and ABN-ku **rendu link** *(adhu vera submenu, aana inga irundhu poagalaam)*
- ⚠️ **Enna data bakki** nu oru vari — *"naalu graduated cohort-la rendukku NCLEX number illa"* madhiri

**Data** — meedhi naalu page-oda thalaippu mattum. **Pudhu kanakku ondrum illa.**

> 🔑 Idhu oru **dashboard illa**. Number kaattaadhu. *"Enga poganum"* nu mattum
> sollum. `#7` Dashboard eppove number kaattudhu; rendu edathula ore number
> irundhaa, oru naal rendum vera aagidum.

---

### 🅐2 · Term progression

| | |
|---|---|
| **Betty-oda kelvi** | *"Ovvoru term-lum ethanai per thodarnaanga? Kuraiyudhaa?"* |
| **Route** | `#/reports/progression` |
| **Data** | `TERM_HISTORY` — **8 cohort × ovvoru semester** |

**Enna irukkum**

```
Cohort         Sem   Started   Joined   Exits   Held   Ended    %
0527 RN         1       34        0       —       0      34    100%
                2       34        0       1       0      33     97%
                3       34        1       2       0      32     94%
                4       33        1       2       0      31     94%
```

- Oru row = **oru cohort-oda oru semester**
- `Exits` column-a thorandhaa **vagai-vaariyaa** — withdrew · optedtemp · optedperm
- Kadaisi column **progression %** — `ended ÷ started`

**Yen idhu mukkiyam**

🔑 Idhu `#10`-oda Progress tab-oda **ellaa cohort-um serndha version**. Anga oru
cohort; inga **ellaam pakkathu pakkathula**, so *"Mobility-la kammi
thodaraangalaa"* nu paakka mudiyum.

⚠️ **Odaiyaadha vidhi:** nursing course fail aanadhu **exit illa** — avanga
thirumba padikkiraanga, `Ended`-la irukkuvaanga. Idhu `termBoundary.js`-la
eppove mudivaachu, and indha screen **antha adhe function-a** padikkanum.

---

### 🅐3 · Cohort outcomes

| | |
|---|---|
| **Betty-oda kelvi** | *"Nerathula ethanai per mudichaanga? Avanga NCLEX pass aanaangala?"* |
| **Route** | `#/reports/outcomes` |
| **Data** | Graduated cohort + census + `graduates` + on-time, and `licensure.js` |

**Enna irukkum**

```
Cohort              Intake       Census   Graduated   On-time   Rate
0825 PN a.m.        Fall 2023      16        14         14      88%
0525 RN Traditional Summer 2023    54        36         36      67%
0525 RN Mobility    Summer 2024    16        14         14      88%
```

- 🔴 **ACEN vidhi**: `on-time ÷ census`. Graduate aanaalum **nerathula
  illaati kanakkula varaadhu**
- **Reinstated joiner denominator-la varaadhu** — Q15/Q16
- Keezhe **programme-vaariyaa** and **site-vaariyaa** kootti oru sinna table

**Rendaavadhu paadhi — NCLEX**

```
Cohort                Sat   Confirmed   Passed 1st   Rate
0525 RN Traditional    38       36          31       86%
0525 RN Mobility       14       14          13       93%
```

- 🔑 Rate-oda keezhaala **`confirmed`**, `sat` illa — ellaarum result
  kudukkala, and kudukkaadhavanga *"fail"* illa
- **Naalu cohort-ku mattum** data irukku. Meedhi *"innum varala"* nu sollum

**Yen indha rendum ore page-la**

🔑 Rendum *"graduate aana cohort enna aachu"* nu **ore kelvi**. And rendum
**appadiye ACEN-ku poagum** — adhaan idhu Analytics-lum irukku:
*"ACEN-ku anuppura munnadi namma-le paakkanum."*

---

### 🅐4 · Attrition & exits

| | |
|---|---|
| **Betty-oda kelvi** | *"Ethanai per vittu poanaanga, and **yen**?"* |
| **Route** | `#/reports/attrition` |
| **Data** | Student status + `TERM_HISTORY.exits` |

**Enna irukkum**

```
Yen poanaanga              Ethanai   Endha semester-la jaasthi
Withdrew                      6            Semester 2
Opted out — temporary         3            Semester 1
Opted out — permanent         2            Semester 3
Nursing course fail           5         (exit illa — repeat)
Academic course fail          2         (exit illa — advance)
```

- **Semester-vaariyaa** — endha semester-la jaasthi per poraanga nu
- **Programme-vaariyaa · site-vaariyaa**
- Oru number-a click panna → **antha student list**

⚠️ **Namma kitta irukkura karanam indha moonu mattum** — withdrew · optedtemp ·
optedperm. Adhukku mela vilakkam (*"pana prachanai"*, *"kudumba prachanai"*)
**data-la illa**. Kandupidichu kaatta maattom.

🔑 **Fail-a exit-la serkka maattom**, and screen adha **sollum** — nursing fail
= repeat, academic fail = advance. Rendum *"vittu poanadhu"* illa.

---

### 🅐5 · Enrolment snapshot

| | |
|---|---|
| **Betty-oda kelvi** | *"**Innaikku** yaaru padikkiraanga? Enga? Endha semester-la?"* |
| **Route** | `#/reports/enrolment` |
| **Data** | Active student, cohort-vaariyaa kootti |

**Enna irukkum**

```
                    Martin    Bibb    Motham
ADN Traditional        67       27       94
ADN Mobility           11        —       11
PN Embedded            18        —       18
PN Stand-Alone          —       18       18
ADN Transition         11        —       11
                      ---      ---      ---
                      107       45      152
```

- Programme × site
- Semester-vaariyaa innoru paarvai
- Kadaisi vari **motham** — and adhu `#7` Dashboard-oda `Active students`-oda **othu poaganum**

⚠️ **Thalaippula thedhi irukkanum** — *"as at 16 Sep 2026"*. Idhu **oru nodi-la
irukkura padam**, oru kaalathoda kanakku illa. Betty idha print panni file
pannuvaanga, so antha naal adhula irukkanum.

---

## 4️⃣ 🎛️ Filter — **ellaa page-lum ore madhiri**

Idhu oru page illa. **Anju page-lum ore filter bar.**

### ✅ Namma kudukka mudiyura filter *(data irukku)*

| Filter | Value |
|---|---|
| **Programme** | 6 — ADN Traditional · Mobility · Transition · PN Embedded · Stand-Alone · Paramedic |
| **Site** | Martin · Bibb |
| **Sitting** | a.m. · p.m. |
| **Intake term** | Fall 2023 → Summer 2026 *(7)* |
| **Cohort nilai** | In progress · Graduated |
| **Semester** | 1–5 |

### ❌ Kudukka **mudiyaadha** filter

```
Naal vaariyaa (date range)     term date illa
Faculty vaariyaa               data illa
Vayasu · paalinam · inam        data illa
Kattanam                        data illa
```

🔑 **Illaadha filter-a grey-aa kaatta maattom.** Adhu *"varum"* nu solladhu
maadhiri. Illaanaa **illa**.

---

## 5️⃣ 📤 Download — 🔴 **idhu thaan report-oda MUKKIYA PAYAN**

> **Dinesh, 2026-09-16:** *"all report aa Betty Excel or any format download
> option kudukkanum thaan bro, adhukku thaan main use report."*

**Avar sari, and idhu oru side feature illa.** Betty report-a thirai-la paakka
varala — **veliye eduthu poaga** varraanga.

| Enga poagum | Enna panuvaanga |
|---|---|
| ACEN form | Number-a **copy** panna |
| ABN portal | Adhe |
| Faculty meeting | **Print** panni thara |
| Dean-ku email | **File** attach panna |
| Sondha file | Varushathukku oru copy **vechukka** |

### Rendu button, ovvoru page-lum, ore edathula

```
📥 Download CSV     Excel-la NERADIYAA thorakkum. Double-click, mudinjadhu
🖨️ Print            browser-e PDF kudukkum (Ctrl+P -> Save as PDF)
```

⚠️ **`.xlsx` library kondu vara maattom.** Namma-ku colour, formula, pala sheet
edhuvum vendaam — **verum row and column**. CSV adha panudhu, Excel-la ore
madhiri thorakkum, and app-ku **oru library-yum serkkaadhu**.

### 🔴 Odaiyaadha vidhi — **file-la filter-um thedhi-yum irukkanum**

```
analytics_outcomes_2026-09-16.csv

Cohort outcomes · Martin campus mattum · 16 Sep 2026
Cohort, Intake, Census, Graduated, On-time, Rate
...
```

Filter poattu download panni, *"idhu enna filter"* nu theriyaama file-la
vechaa — adhu **thappaana aadhaaram**, and antha number **ACEN-ku poagum**.

🔑 Download **thirai-la enna theriyudho adhe** kudukkanum. Kammiyum illa,
jaasthiyum illa. Filter poattaa file-um filter aaganum.

---

## 6️⃣ 🔢 Katta vendiya varisai — **menu varisai-ye**

```
A1  ->  A2  ->  A3  ->  A4  ->  A5
```

Menu-la endha varisaila irukko, **adhe varisaila kattuvom**. Betty
paakkura varisai adhu, and review panradhukkum adhu thaan easy.

### 🔴 Naan mudhalla VERA varisai sonnen, and adhu thappu

*"A5 mudhalla, A1 kadaisiyaa — `#7` Dashboard madhiri"* nu ezhudhiyirundhen.
**Dinesh kettaar: yen varisai maathi maathi?** Paarthaa, en karanam-e thappu.

```
#7 Dashboard     NUMBER kaattudhu    -> meedhi ellaam vendum  -> kadaisiyaa SARI
A1 Reports home  number kaattaadhu   -> edhuvum vendaam       -> mudhalla SARI
```

🔑 Naane indha doc-la `A1` pathi *"idhu oru dashboard illa, number kaattaadhu"*
nu ezhudhiyirundhen — appuram Dashboard-oda karanatha adhukku poatten.
**Antha rendukkum sambandham illa.** `A1`-la naalu card and rendu link
mattum; adhukku vera screen edhuvum vendaam.

⚠️ **Paadam:** *"munnadi oru thadava ippadi panninom"* nu-radhu oru karanam
illa. Antha thadava **yen** appadi panninom nu paakkanum.

---

## 7️⃣ ✅ Mudivu pannaachu — kelvi illa

Rendu vishayam kelviyaa nikkuthu nu ezhudhiyirundhen. **Dinesh: naane mudivu
panna sonnaar.** Idho, and idhu **moodiyaachu**.

| | Mudivu | Yen |
|---|---|---|
| **NCLEX result** | `A3`-ku **ulle**, thani page illa | Naalu row-ku oru page perusu. And `A3`-um idhu-vum *"graduate aana cohort enna aachu"* nu **ore kelvi** |
| **`A3`-oda peru** | **`Cohort outcomes`** | Completion + NCLEX rendum ulle irukku, so *"completion"* podhaadhu |

---

## 8️⃣ Oru varila

> **Anju page, menu varisaila. Ellaa number-um namma data-la irundhu.**
> **Ovvoru page-lum CSV download and Print — adhu thaan Betty-oda mukkiya payan.**
> Kandupidicha number ondrum illa. Illaadha filter ondrum illa.

| | Page | Betty-oda kelvi |
|---|---|---|
| A1 | Reports home | *Enna report irukku?* |
| A2 | Term progression | *Ethanai per thodarnaanga?* |
| A3 | Cohort outcomes | *Nerathula mudichaangala? NCLEX pass aanaangala?* |
| A4 | Attrition & exits | *Ethanai per poanaanga, yen?* |
| A5 | Enrolment snapshot | *Innaikku yaaru padikkiraanga?* |

🔴 **Roadmap-la ettu page irundhadhu. Naan anju solren:**

```
#29 Graduation rates       ->  A3-la serndhudum (ore kanakku)
#30 Retention              ->  A2-la serndhudum (ore data, ethir pakkam)
#32 Enrolment as-at-date   ->  KATTA MUDIYAADHU, term date illa
#33 Filters & export       ->  page illa, ellaa page-lum irukkura PATTERN
```
