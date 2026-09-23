# 🎓 ACEN — muzhusum, sulabamaa

> **Yaarukku:** Dinesh.
> **Nokkam:** idha oru thadava padichaa, **team-kku nee-ye ACEN flow solla
> mudiyanum** — doc-a thirumba paakkaama.
> **Neram:** ~15 nimisham.
> **Indha file-la irukkura ellaa number-um** app-la irundhu nejamaa
> run panni eduthadhu. Katti-vidalai.

---
---

## 0️⃣ Ore vari-la — **idhu enna**

> Varushathukku oru thadava, ACEN oru website-a thorakkum, and college
> **padhinaalu number** type pannanum. Betty adha type panraanga.
> **Namma app antha padhinaalu number-a thedi kandupidikkura velaiya
> kuraikkudhu** — anuppuradhu illa.

🔑 **Idhu oru submission tool illa. Idhu oru thayaarippu tool.**

Idhu purinjaa, meedhi ellaam adhoda pinnadi varum.

---
---

## 1️⃣ Naalu peru — **mudhalla ivanga yaaru nu theriyanum**

Indha naalu per kuzhappam thaan ACEN-la ellarukkum varum. Oru thadava
pirichuttaa, appuram problem-e illa.

```
        🎓 ACEN                     🏛️ BOARD
   report ketkuravanga          licence kudukkuravanga
   (college-ku veliye)          (college-ku veliye)
            │                            │
            │  report                    │  NCLEX result
            ▼                            ▼
        ┌─────────────────────────────────────┐
        │        👩 BETTY                     │
        │   Director of Nursing Programs      │
        │   app-a use panradhu AVANGA MATTUM  │
        └─────────────────────────────────────┘
                         ▲
                         │  ilakku (ELA)
                 ┌───────┴────────┐
                 │  👥 FACULTY    │
                 │  adhe college  │
                 │  nursing       │
                 │  teachers      │
                 └────────────────┘
```

| Yaaru | Oru vari-la | Enga irukkaanga |
|---|---|---|
| 👩 **Betty** | Nursing department head. **App-a use panradhu avanga mattum** | College ullaye |
| 👥 **Faculty** | Antha college-oda nursing teachers. Betty-oda sondha team | College ullaye, **pakkathu arai** |
| 🏛️ **Board** | Alabama Board of Nursing. Nurse licence kudukkuraanga, NCLEX thervu result veliyiduraanga | **Veliye**, government |
| 🎓 **ACEN** | *"Indha college nallaa kathukkodukkudhaa?"* nu saandru kudukkuravanga | **Veliye**, accreditation body |

### ⚠️ Ore oru thappu ellarum panraanga

> *"Faculty ngradhu veliyaal-aa?"*

**Illa.** Faculty = **antha college-oda sondha teachers**. Naalu per oru
arai-la okkaandhu oru mudivu edukkiraanga. Adhu thaan `ELA` *(kaeezhe
varudhu)*.

**Board** thaan veliyaal. Rendum vera vera.

---
---

## 2️⃣ ACEN enna kekkudhu — **moonu kelvi, adhu thaan**

Varushathukku oru thadava oru email varum: *"unga annual report anuppunga."*

Ulle **moonu mukkiyamaana kelvi**:

```
1️⃣  COMPLETION
    "Ethanai per NERATHTHULA padippa mudichaanga?"

2️⃣  LICENSURE
    "NCLEX thervula MUDHAL THADAVAIYE ethanai per pass panninaanga?"

3️⃣  PLACEMENT
    "Mudichavangalula ethanai per NURSING VELAI-ku poanaanga?"
```

Koodave oru chinna kelvi:

```
➕  ENROLMENT
    "Ippo ethanai per padikkiraanga?"
```

🔑 **Antha moonu kelvikkum oru peru irukku: `outcome`.** ACEN moonu outcome
paakkudhu. Enrolment outcome illa — verum oru thalaiyenni.

---
---

## 3️⃣ `ELA` — **indha oru vaarthai purinjaa pova sulabam**

ACEN ovvoru outcome-ukkum **rendu vishayam** kekkum:

```
"Unga ILAKKU enna?"      <- ELA
"NADANDHADHU enna?"      <- result
"Ethineengalaa?"         <- verdict
"Illa-naa YEN?"          <- plan for improvement
```

**ELA = Expected Level of Achievement.** Tamil-la sollanumnaa —
**"namma ethai edhirpaakkirom"**.

### 🔑 Romba mukkiyam — **ELA-va yaaru vaikkiraanga?**

```
❌  ACEN vaikkala       — ACEN "unga ilakku enna" nu KEKKUDHU mattum
❌  Namma app vaikkala  — namma vaikka koodaadhu
✅  FACULTY vaikkiraanga
```

**Epdi nadakkum — kadhai maadhiri:**

> Oru naaL, oru arai-la. Betty + naalu nursing teacher.
> Oruthar: *"namma padippula ethanai % per neratthula mudikkanum nu
> edhirpaakkanum?"*
> Innoruthar: *"50% nu vaippom."*
> Ellaarum: *"sari."*
>
> ➜ Antha `50` oru file-la ezhudhi vekkapadum
> ➜ Antha file peru: **Systematic Evaluation Plan**
> ➜ Adutha varusham Betty antha file-a thoranthu `50` nu paathu type panraanga

🔑 **Antha 50-ai namma app kandupidikka mudiyaadhu.** Adhu oru *number*
illa — adhu **oru koottathula eduttha MUDIVU**.

### Indha college-oda ELA — Betty sonnadhu *(2026-09-22)*

```
                completion   licensure   placement
    ADN             50           80          85
    PN              50           80          20   <- kavanikka
```

⚠️ **PN placement 20 — typo illa.** Embedded PN mudichavanga perumbaalum
**ADN-ku thodarndhu poiduvaanga**, velai-ku poagala. Adhaala ilakku
kammi. Antha kaaranam **screen-la-ye** oru vari-yaa irukku, illaataa
adutha Director vandhu adha "sari panniduvaar".

📄 Indha aaru number-um `src/config/acen.js`-la irukku.

---
---

## 4️⃣ 🔑 **Padhinaalu number, naalu moolam** — idhu thaan ida-nenju

Indha oru table purinjaa, **ACEN muzhusum purinjadhu**.

```
   ┌──────────────┬──────────────┬──────────────┬──────────────┐
   │ 🖥️ NAMMA APP │ 🏛️ BOARD     │ 👥 FACULTY   │ 📞 GRADUATE  │
   │              │              │              │    SURVEY    │
   ├──────────────┼──────────────┼──────────────┼──────────────┤
   │ enrolment    │ NCLEX        │ ELA moonu    │ badhil sonna │
   │ completion   │ pass rate    │ ilakku       │ velai-la     │
   │ graduates    │              │              │              │
   ├──────────────┼──────────────┼──────────────┼──────────────┤
   │ THAANAA      │ Betty        │ Betty        │ Betty        │
   │ varudhu      │ EMAIL-a      │ FILE-a       │ SURVEY-a     │
   │              │ paapaanga    │ paapaanga    │ paapaanga    │
   └──────────────┴──────────────┴──────────────┴──────────────┘
```

### 🏷️ Adhaan screen-la ovvoru number pakkathula oru **badge** irukku

| Badge | Artham | Betty enga paapaanga |
|---|---|---|
| 🔵 **Counted here** | Namma app ennadhu | **Enga-yum poaga vendaam.** Number-a click pannaa kanakku-um kaattum |
| ⚪ **From the Board** | Alabama Board of Nursing | 📧 **January**-la varra email + ABN website |
| ⚪ **From your faculty** | College-oda nursing teachers | 📋 Faculty koottathoda file |
| ⚪ **From your graduates** | Padippa mudichavanga | 📧 **Aaru maasa** survey |
| ⚪ **Worked out above** | Mela irukkura rendu number-a vagutthadhu | Thaanaa |

### ⚠️ Badge *"yaaru type panraanga"* nu SOLLAADHU

**Type panradhu eppovum Betty.** Badge **"endha file-a thorakkanum"** nu
mattum sollum.

> Idhu naan mudhalla thappaa panniten — `You enter` nu oru badge vechen.
> Dinesh sonnaar: *"betty avanga kitta answer vangi than enter panuvanga
> la"*. **Sari.** Ippo ellaa badge-um **moolam** mattum solludhu.

### 🔴 Badge illaati enna aagum?

Betty **ellaa number-um app kanakku poattadhu** nu nenappaanga. Appuram
ACEN *"idhu enga irundhu vandhadhu?"* nu kettaa, badhil irukkaadhu.
**Adhu thaan accreditation-a azhikkum.**

---
---

## 5️⃣ 🔴 **Moonu kaalam** — yen screen-la date picker illa

Idhu konjam nuNukkam, aana **oru thadava purinjaa poadhum**. And idhu thaan
**screen-oda vadivathai mudivu pannichu**.

ACEN moonu number kekkudhu — **moondrum vera vera kaalathula irundhu**:

```
2026 report-ku:

  COMPLETION    July 1, 2025  –  June 30, 2026      <- padippu varusham
  ENROLMENT     October 2026 (oru naaL)             <- oru thedhi mattum
  LICENSURE     January 1  –  December 31, 2025     <- MUNDHAYA calendar varusham
```

🔑 **Moonum vera. Sernthu varaadhu.**

### Adhaala oru periya UI mudivu

Mela oru *"reporting period"* date picker vachirundhaa enna aagum?

```
Betty:  "July 2025 – June 2026" nu poaduraanga
    ->  completion    ✅ sari
    ->  enrolment     ❌ thappu
    ->  licensure     ❌ thappu

...and antha rendu thappu YAARUKKUM THERIYAADHU.
```

**Namma panradhu:** Betty **oru varusham** mattum therivu pannuvaanga —
*"2026 report"*. Appuram **ovvoru number-oda keezhe** adhoda sondha kaalam
ezhudhi irukkum.

> 🎤 **Team-kku sollum bodhu idhu oru nalla point:** *"Naanga vendumendre
> date picker vaikkala. Moonu number-um moonu vera kaalathula irundhu
> varudhu, so oru date picker moonula rendukku poi sollum."*

---
---

## 6️⃣ Naalu screen — **Betty-oda oru naaL**

Naalu address, **moonu vadivam**:

```
#/reports/acen                     screen 1   varusha list
#/reports/acen/2026/adn            screen 2   worksheet   (ADN)
#/reports/acen/2026/pn             screen 2   worksheet   (PN)
#/reports/acen/2026/preview        screen 3   sheet       LIVE
#/reports/acen/archive/2025        screen 3   sheet       FROZEN
```

---

### 🅐 SCREEN 1 — varusha list

**Betty-oda kelvi:** *"2026 enna nilai? 2025-la enna sonnom?"*

```
┌──────────────────────────────────────────────┐
│  2026                        Not sent yet    │
│    ADN   Associate Degree Nursing            │
│    PN    Practical Nursing                   │
└──────────────────────────────────────────────┘

  Older year reports
┌──────────────────────────────────────────────┐
│  2025                              Sent      │
└──────────────────────────────────────────────┘
```

🔑 **Varusham row, padippu row illa.** Yen? ACEN **varushathukku oru form**
kekkudhu — rendu padippum **ore submission-la**. Padippu row-aa vechaa,
*"2026 mudinjaacha?"* nu kekkura kelvikku badhil sollra row-e irukkaadhu.

---

### 🅑 SCREEN 2 — 🔥 **worksheet** *(idhu thaan mukkiyamaana page)*

ADN-ku onnu, PN-ku onnu — **thani thani**.

**Naalu card. ACEN-oda adhe naalu kelvi.**

> 👇 Keezhe irukkura udhaaranam **2025 · ADN** worksheet — anuppi mudicha
> adhu. **Ovvoru number-um app-la irukkura nejamaana number**, naan
> katti-vidalai. `#/reports/acen/archive/2025`-la nee-ye paakkalaam.

```
┌─ CARD 1 ─ Enrolment ─────────────────────────────────┐
│  How many students are enrolled?                     │
│  118                            🔵 Counted here      │
│  Census date · October 2025                          │
└──────────────────────────────────────────────────────┘

┌─ CARD 2 ─ Program completion ────────────────────────┐
│  How many completed on time?                         │
│  71.43%                         🔵 Counted here      │
│  Academic year · July 1, 2024 – June 30, 2025        │
│                                                      │
│  Your expected level of achievement                  │
│  [ 50 ]                         ⚪ From your faculty  │
│                                                      │
│  ✅ Met — 71.43 is above 50                          │
└──────────────────────────────────────────────────────┘

┌─ CARD 3 ─ NCLEX-RN first-time pass rate ─────────────┐
│  What share passed at the first attempt?             │
│  [ 78.26 ]                      ⚪ From the Board     │
│  Calendar year · January 1 – December 31, 2024       │
│                                                      │
│  Your expected level of achievement                  │
│  [ 80 ]                         ⚪ From your faculty  │
│                                                      │
│  ❌ Not met — 78.26 is below 80                      │
│  Your plan for improvement                           │
│  [ ................................ ]                │
└──────────────────────────────────────────────────────┘

┌─ CARD 4 ─ Job placement ─────────────────────────────┐
│  How many graduates were there?                      │
│  52                             🔵 Counted here      │
│                                                      │
│  How many replied to the six-month survey?           │
│  [ 31 ]                         ⚪ From your graduates│
│  How many said they are working in nursing?          │
│  [ 27 ]                         ⚪ From your graduates│
│                                                      │
│  Job placement rate                                  │
│  87.10%                         ⚪ Worked out above   │
│                                                      │
│  Your expected level of achievement                  │
│  [ 85 ]                         ⚪ From your faculty  │
│                                                      │
│  ✅ Met                                              │
└──────────────────────────────────────────────────────┘
```

#### 🔑 Card 3-oda thalaippu **padippu vaariyaa maarum**

```
ADN worksheet  ->  "NCLEX-RN first-time pass rate"
PN  worksheet  ->  "NCLEX-PN first-time pass rate"
```

⚠️ **Idhu munnadi rendukkum `NCLEX-RN` nu hardcode-aa irundhadhu** — oru
nejamaana defect. PN student **NCLEX-PN** ezhudhuraanga. Thappaana label,
sari-yaana box — **kaali card-a vida mosam**, karanam yaarum pudikka
maattaanga. `2026-09-22`-la sari pannaachu.

#### 🔑 Number-a click pannaa **pinnani virium**

```
Betty:  "71.43% enga irundhu vandhudhu?"  ->  click

        ┌────────────────────────────────────┐
        │  0525 RN Traditional   54     36   │
        │  0525 RN Mobility      16     14   │
        │  Total                 70     50   │
        │  50 ÷ 70 = 71.43%                  │
        └────────────────────────────────────┘

        "sari, sari."
```

**Thani page illa, adhe page-la virium.** Yen? Betty **padhinaalu number-a
keezhnoki sodhichukittu** poaraanga. Thani page-nna ovvoru thadavaiyum
thirumba vara vendiyirukkum.

#### 🔑 Oru nunukkamaana vishayam — **completion 50, graduates 52**

```
completion (on time)   50
graduates (motham)     52
```

**Rendum vendumendre vera.** Rendu per thirumba sernthu **neram thaandi**
mudichirukkaanga — avanga **graduate**, aana **on-time completion kanakkula
illa**. Adhe screen-la naalu vari idaiveli-la irundhaa **antha vithyaasam
kannukku therium**. Thani page-la paathaa *"idhula onnu thappu"* nu
nenappaanga.

---

### 🅒 SCREEN 3 (live) — **copy sheet**

**Betty-oda kelvi:** *"ellaam ready. Ippo epdi anuppuradhu?"*

```
Betty rendu window thorakkiraanga:

   edathu pakkam                valathu pakkam
   ┌──────────────────┐         ┌──────────────────┐
   │  NAMMA APP       │  ─────> │  ACEN PORTAL     │
   │  sheet           │  copy   │  avanga form     │
   │  [Copy] [Copy]   │         │                  │
   └──────────────────┘         └──────────────────┘

-> onnu onnaa Copy adichi, ACEN-la paste
-> ACEN site-la SUBMIT adikkiraanga        🔑 namma app illa
-> thirumba vandhu "Mark 2026 as sent" adikkiraanga
```

🔑 **Ellaa number-um ACEN-oda sondha varisaila.** Avanga form-oda
varisai enna-vo, adhe varisai inga-yum. So Betty **thedaama** onnu onnaa
poaga mudiyum.

🔑 **PDF export illa. Yen?** Betty Q1-ku badhil sonnadhu: *"I log in and
type in the numbers."* Portal thaan, file illa. So oru PDF button
**payanaRRadhu**.

---

### 🅓 SCREEN 3 (frozen) — **archive**

**Betty-oda kelvi:** *"pona varusham namma enna sonnom?"*

Adhe vadivam, aana **uraindhadhu**. Anuppina naaL, anuppinavar peru, and
**anuppina antha number**.

#### 🔴 Idhu yen romba mukkiyam

```
2025-la anuppinom:   71.43%

Innaikku oru graduation thedhi thiruthinaa
app kanakku poadum:  70.00%

RENDUM SARI.
Aana ACEN-ku POANADHU 71.43%.
```

Adhaala archive **anuppinadha maaraama** kaattum, and edhavadhu
maarirundhaa **antha vithyaasathaiyum** kaattum. Amaidhiyaa sari
pannaadhu.

> 🎤 **Team-kku:** *"Submission-a store panrom, meedhi ellaam thaanaa
> ennurom. Yen-naa anuppinadhu oru unmai — adha thirumba kanakku poattaa
> varalaaru poidum."*

---
---

## 7️⃣ Yen ippadi kattinom — **anju mudivu**

| # | Mudivu | Yen |
|---|---|---|
| **1** | Screen 1-la **varusham** row, padippu row illa | ACEN varushathukku oru form kekkudhu. Padippu row-la *"2026 mudinjaacha"* nu badhil illa |
| **2** | Pinnani **thani page illa**, worksheet-ukkulla virium | Betty moonu-naalu thadava thorappaanga. And completion 50 vs graduates 52 vithyaasam **adhe page-la** theriyanum |
| **3** | ELA **screen-la maathalaam**, config-la verum default | ACEN-oda sondha vaarthai: ELA *"identified by the faculty"*. Faculty koottathula maathuvaanga — config-la irundhaa **ovvoru maatramum developer velai** |
| **4** | Screen 3 **copy sheet**, PDF illa | ACEN-oda file-la `box` · `field` · `enter` — **file vaarthai onnu kooda illa**. Portal thaan |
| **5** | **Anju illa, moonu screen** | Pinnani → screen 2-ukkulla · archive list → screen 1-e adhu thaan · archive record → screen 3-oda frozen nilai |

🔑 **Mudivu 5-ku oru azhagaana vaadham irukku:** *"Rendaavadhu list =
rendaavadhu kadhavu. Ore arai-ku rendu kadhavu vasadhi illa."*

---
---

## 8️⃣ 🔴 Naan senja **rendu thappu** — and adhu solra paadam

Idha team-kku sollu. Idhu thaan indha module-oda mikka nalla paadam.

### Thappu 1 — job placement

Naan card 4-la manjal band-la ezhudhinen:

> *"That is not something the college does today, so there is nowhere in
> this app for them to come from yet."*

**Adhu thappu.** Betty badhil sonnappo **rendu survey irukku** nu
theriyudhu:

| Eppo | Enna | Yaaru |
|---|---|---|
| **Graduation naal** | Pre-employment survey. **98%-ku contingent offer** | Students |
| **Aaru maasam kazhichu** | *"Nejamaave velai-la irukkeengala?"* | **Director of Nursing Programs** |

#### 🔴 Adhaala **aabathu edam maarirukku** — and pudhusu mosam

```
Palaya problem:  "number-e illa"
Pudhu problem:   "rendu number irukku, oru number THAPPU"
```

Antha **98%** — perisaa irukku, kai-la irukku, **thappu**. Adhu **velai
OFFER** ennikkudhu, **velai** illa. Adha type pannaa, ACEN-oda form-la
**offer-la irundhu vandha oru placement rate** poagum — and **appuram adha
yaaraalum pudikka mudiyaadhu**.

🔑 So card-la innum oru vari irukku — aana *"survey illa"* nu illa,
**"EDHU survey"** nu:

> *"Both figures come from the survey the Director emails graduates six
> months after they leave — not the pre-employment survey they fill in on
> graduation day, which records job offers rather than employment."*

### Thappu 2 — NCLEX-RN label

Mela paathom. Rendu worksheet-ukkum `NCLEX-RN` nu hardcode.

### 🔑 **Rendu thappum oru paadam sollum**

```
09-21-la naan `acenYears.js`-la ezhudhi vechen:
   "PN EMBEDDED IS AN ASSUMPTION, NOT A FACT"
   "if the answer comes back the other way, this grouping is the
    one place that changes"

-> Badhil vandhappo ANTHA ORU EDATHAI paathaa poadhum-aa irundhadhu.


Aana job placement-a naan "college idha panradhe illa" nu
ORU UNMAI MAADHIRI ezhudhinen — assumption nu sollala.

-> Adhu NAALU EDATHULA parava
-> ellaa edathaiyum thedi sari panna vendi irundhadhu.
```

> 🎤 **Team-kku sollu:** *"Oru assumption-a `idhu naan nenaikkuradhu` nu
> ezhudhi vekkanum. `Idhu nadakkudhu` nu ezhudhina, badhil vandhaa
> pathu edathula thedanum."*

---
---

## 9️⃣ Ippo enna bakki

### ✅ Mudinjadhu
Naalu screen · aaru padi · Betty-oda **padhimoonu badhil** UI-la
serthaachu · build pass.

### ⏳ Betty-kitta **anju kelvi** poirukku

| # | Kelvi | Yen |
|---|---|---|
| **15** | October-la **edhu thedhi**? | Screen-la thedhi print aagum |
| **16** | 85% — **ellaa** graduates-aa, **badhil sonna** graduates-aa? | Rendum vera number. Verdict thappaa *"No"* nu sollidum |
| **17** | Student **personal email** app-la vekkanumaa? | Vechaa aaru maasa survey-ku **list app-e kudukkum** |
| **18** | Section 1 General Information | Reminder |
| **19** | Report November, survey December — placement-la **yaaru**? | Paadhi per-a mattum survey pannirundhaa rate kammiyaa kaattum |

⚠️ **Anju-um onnum block panraadhu.** Naalu-um *oru value / oru vari text*.
**18 mattum vera** — adhu oru **pudhu pagudhi**, Betty anuppina appuram
katta vendiyadhu irukkum.

---
---

## 🔟 🎤 **TEAM-KKU SOLLU** — rendu nimisha script

> Idha appadiye padikkalaam. Padam varaiya vendaam.

---

**"ACEN oru accreditation body. Varushathukku oru thadava, college avanga
website-la poi padhinaalu number type pannanum. Namma app antha number-a
anuppudhu illa — antha number-a THEDURA velaiya kuraikkudhu.**

**Antha padhinaalu-la moonu mattum namma app-oda. Enrolment, completion,
graduates. Meedhi Board-la irundhu, faculty-kitta irundhu, and graduate
survey-la irundhu varum. Adhaala ovvoru number pakkathula oru badge
vechirukkom — 'idhu enga irundhu varudhu' nu. Adhu illaataa, ACEN 'idhu
enga irundhu vandhudhu' nu kettaa Betty-kitta badhil irukkaadhu.**

**ELA nu oru vishayam — expected level of achievement. Ovvoru
outcome-ukkum college oru ilakku vaikkanum. Antha ilakku-va vaikkuradhu
ACEN illa, namma app illa — antha college-oda FACULTY. Avanga oru
koottathula mudivu panni oru file-la ezhudhi vaippaanga. Betty antha file-a
paathu type panraanga. Ilakku-ku keezha vandhaa, ACEN oru 'plan for
improvement' kekkum — adhukku oru box irukku.**

**Oru mukkiyamaana design mudivu: indha screen-la date picker illa. Yen-naa
ACEN moonu number kekkudhu, moondrum moonu vera kaalathula irundhu.
Completion July-June, enrolment October oru naaL, NCLEX mundhaya calendar
varusham. Oru date picker vachaa moonula rendukku poi sollum. Adhaala
Betty oru VARUSHAM mattum therivu panraanga, and ovvoru number-oda keezhe
adhoda sondha kaalam ezhudhi irukkum.**

**Naalu screen. Varusha list — 'indha varusham enna nilai'. Worksheet —
ADN-ku onnu PN-ku onnu, naalu card, ACEN-oda adhe naalu kelvi; number-a
click pannaa pinnani kanakku virium. Sheet — ACEN-oda adhe varisaila,
ovvoru varisaikkum oru Copy button, Betty pakkathula vachu portal-la type
panuvaanga. And archive — anuppinadha maaraama. Anuppinadhu oru unmai;
adha thirumba kanakku poattaa varalaaru poidum."**

---
---

## 1️⃣1️⃣ ✅ Nee unakke test pannikko — **pathu kelvi**

Badhil keezhe. Mudhalla paakkaama muyarchi pannu.

```
1.  ACEN-um Board-um vera vera-aa? Ovvoruthar enna panraanga?
2.  Faculty veliyaal-aa, ullaal-aa?
3.  ELA ngradhu enna? Yaaru vaikkiraanga?
4.  ACEN kekkura moonu outcome enna?
5.  Padhinaalu number-la ethanai namma app-oda? Edhu edhu?
6.  Yen screen-la date picker illa?
7.  Naalu screen enna enna? Ovvondrula Betty enna panuvaanga?
8.  Completion 50, graduates 52 — yen vera?
9.  Anuppina appuram number maarina enna nadakkum?
10. Job placement-la rendu survey-la EDHU ACEN-ku vendiyadhu? Yen?
```

---

### 📝 Badhil

**1.** ACEN = accreditation kudukkuravanga, report ketpaanga. Board =
Alabama Board of Nursing, licence kudukkuravanga, NCLEX result
veliyiduvaanga. **Rendum veliyaal, aana vera velai.**

**2.** **Ullaal.** Faculty = antha college-oda nursing teachers.

**3.** Expected Level of Achievement — *"namma ethai edhirpaakkirom"*.
**Faculty** vaikkiraanga, oru koottathula, and oru file-la ezhudhuvaanga.

**4.** Completion *(neratthula mudichadhu)* · Licensure *(NCLEX first-time
pass)* · Placement *(nursing velai)*. Koodave enrolment nu oru thalaiyenni.

**5.** **Moonu** — enrolment, completion, graduates. *(Placement rate-um
verdict-um namma app vagukkum, aana adhu pudhu number illa — mela irukkura
number-la irundhu varudhu.)*

**6.** Moonu number moonu vera kaalathula irundhu varudhu. Oru date picker
**moonula rendukku poi sollum**, and antha poi **yaarukkum theriyaadhu**.

**7.** Varusha list *(enna nilai)* · Worksheet *(sodhikkuradhu + type
panradhu)* · Sheet live *(copy panni portal-la poaduradhu)* · Archive
*(pona varusham enna sonnom)*.

**8.** Rendu per **neram thaandi** mudichirukkaanga — graduate aayiruppaanga,
aana **on-time completion** kanakkula varamaattaanga.

**9.** Onnum nadakkaadhu. **Archive uraindhadhu.** App-oda pudhu kanakku
vera-aa irundhaa, antha **vithyaasathai kaattum** — aana anuppinadha
maathaadhu.

**10.** **Aaru maasa survey.** Graduation naaL survey **velai OFFER**
ennikkudhu, velai illa — antha 98%-a poattaa ACEN-ku oru thappaana
placement rate poagum, and **appuram adha yaaraalum pudikka mudiyaadhu**.

---
---

## 📄 Innum aazhamaa padikkanumnaa

| File | Enna |
|---|---|
| [`06-Dinesh-Explantion/Reports/acen.md`](acen.md) | Idhe vishayam, innum vivaramaa. Betty-oda padhimoonu badhil enna maathichu nu table-um anga |
| [`05-pages-explanation/Reports/acen.md`](../../05-pages-explanation/Reports/acen.md) | **Design-ku munnadi** ezhudhinadhu — moonu screen yen, anju mudivu yen |
| [`03-client-docs/ACEN Annual Report Information/UNDERSTANDING.md`](../../03-client-docs/ACEN%20Annual%20Report%20Information/UNDERSTANDING.md) | ACEN-oda sondha aavanam-la irundhu namma purinjadhu |
| [`04-client-questions/ACEN-QUESTIONS-FOR-BETTY.md`](../../04-client-questions/ACEN-QUESTIONS-FOR-BETTY.md) | Padhinaalu kelvi + badhil, and pudhu anju |
| [`src/config/acen.js`](../../../src/config/acen.js) | ELA aaru number, and PN 20-ku yen |
