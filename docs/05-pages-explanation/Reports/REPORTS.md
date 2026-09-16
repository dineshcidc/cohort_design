# 📊 REPORTS — idhu enna, yen, yaaru kekkuraanga

> **Idhu design doc illa. Idhu *purinjukkura* doc.**
> Design panradhukku munnadi — **indha menu yen irukku, moonu submenu yen,
> and Betty ovvondrula enna panuvaanga.**
>
> *Ezhudhinadhu 2026-09-16.*

---

## 1️⃣ Oru vari-la

> **Meedhi ellaa menu-vum data-va ULLE vaangudhu.
> Reports mattum adha VELIYE kudukkudhu.**

```
Setup       amaippu poadudhu
Cohorts     kuzhu uruvaakkudhu
Students    aal serkkudhu
Tracker     grade poadudhu
                  |
                  v
REPORTS     ellaathaiyum kootti, VELIYILA irukkuravangalukku badhil sollum
```

Reports **onnum pudhusaa uruvaakkaadhu**. Eppove irukkura data-va **kelvikku
badhil-aa** maathudhu.

---

## 2️⃣ Yen indha app-ku report vendum?

### Nejamaana karanam: **rendu perukku badhil sollaama college nadatha mudiyaadhu**

| Yaaru | Enna | Sollaaita enna aagum |
|---|---|---|
| **ACEN** | Accreditation kudukkudhu | Accreditation poidum — degree-oda madhippu poidum |
| **ABN** | Alabama Board of Nursing | 🔴 **Sattam.** College nadatha mudiyaadhu |

⚠️ **Idhu *"nallaa irundhaa nallaa irukkum"* vagai illa.** Rendum
**kattaayam**, and rendum **varushathukku oru thadava**.

### Ippo avanga eppadi panraanga?

**Excel.** Workbook thorandhu, kai-yaala ennuvaanga, oru sheet-la irukkura
number innoru sheet-la maattaadhu, thirumba ennuvaanga.

🔑 **Antha veela thaan indha app vaangura karanam.** Dashboard-um Tracker-um
*thinamum* udhavudhu; Reports **antha rendu vaaram naragathai** mudichudhu.

---

## 3️⃣ 🔑 Moonu submenu yen? — **moonu VERA aal kekkuraanga**

Idhu thaan indha doc-oda mukkiyamaana vishayam.

```
📊 REPORTS
   |
   |-- 📈 Analytics      <-  NAMMA kelvi        (college-ukkulla)
   |-- 🎓 ACEN           <-  ACEN-oda kelvi     (accreditation)
   |-- 🏛️ ABN            <-  SATTATHODA kelvi   (Alabama Board)
```

**Moonum ore data-va padikkudhu. Moonum vera KELVIKKU badhil solludhu.**

⚠️ **Adhaan moonu thani menu.** Ondraa poattirundhaa, Betty *"ACEN-ku evlo
number vendum"* nu thedikittu irukka vendiyirukkum — and **ovvondrukkum vera
thedhi, vera vidhi**.

---

## 4️⃣ 📈 Analytics — **namma sondha kelvi**

### Yaaru kekkuraanga? **Yaarum illa. Betty-ye thaan.**

Veliyila irundhu yaarum idha kekkala. Idhu **college-ukkulla** irukkura kelvi.

### Betty enna panuvaanga?

```
"Indha varusham ethanai per vittu poanaanga? Yen?"
"Mobility student-um Traditional student-um ore madhiri mudikkiraangalaa?"
"Martin campus-um Bibb campus-um oppidalaam-aa?"
"Kadesi moonu varusham progression kuraiyudhaa?"
```

### Eppo paapaanga?

**Thinamum illa.** Term mudiyum-bodhu, faculty meeting-ku munnadi, illa oru
prachanai thonum-bodhu.

### 🔑 Yen idhu mukkiyam?

ACEN-um ABN-um *"nadandhadha sollunga"* nu kekkum. Analytics
*"**yen** nadandhadhu"* nu kekkum.

> Completion rate kuraiyudhu nu ACEN-la theriyum. **Yen kuraiyudhu** nu
> Analytics-la thaan theriyum.

⚠️ And oru nadaimurai karanam: **ACEN-ku anuppura munnadi namma number-a
namma-le sodhikkanum**. Antha edam idhu.

---

## 5️⃣ 🎓 ACEN — **accreditation**

### ACEN nu-na enna?

**Accreditation Commission for Education in Nursing.** Nursing padippukku
*"idhu nallaa kathukkodukkudhu"* nu sandhippu kudukkura amaippu.

Accreditation illaanaa — student-ku federal udhavi kidaikkaadhu, avanga degree
vera university-la ethukkaadhu, RN velai-ku koodadhu.

### Avanga **moonu** vishayam mattum kekkuraanga

```
1. Program completion rate     ethanai per SARIYAANA NERATHULA mudichaanga
2. Licensure pass rate         NCLEX mudhal thadava ethanai per pass
3. Job placement rate          ethanai per velai-ku poanaanga
```

### 🔴 Mikka mukkiyamaana vishayam — **"on-time"**

> ACEN-oda sondha vaarthai: *"complete the program of study **in the
> advertised program length (i.e., on-time)**"*

```
5 semester programme-a 5-la mudichaanga    ->  ✅ kanakkula varum
5 semester programme-a 7-la mudichaanga    ->  ❌ VARAADHU
```

⚠️ **Graduate aanaalum kanakkula varaadhu.** Repeat panna student, reinstate
aana student — **mudichaanga, aana neratthula illa**.

🔑 Adhaan `#13 Graduate Cohort`-la *"on-time-aa illaiya"* nu ketom. Antha
kelvi **inga vandhu nikkum**.

### 🔴 Rendaavadhu vishayam — **moonu vera thedhi**

| Enna | Endha kaalam |
|---|---|
| Completion rate | **Jul 1 – Jun 30** (academic year) |
| Enrolment | **Oct 13 anru irundha ennikkai** (oru naal) |
| Licensure pass | **Calendar year**, mudhal thadava ezhudhinavanga mattum |

⚠️ **Oru date picker vachu mudiyaadhu.** Ovvoru number-um **vera kaalathula**
irundhu varudhu, and screen adha **sollanum**.

### Betty enna panuvaanga?

Varushathukku oru thadava, ACEN-oda form-a nirappuvaanga. Namma screen antha
number-a **thayaaraa** vechirukkum — and 🔑 **oru number-a click panna, antha
number-oda pinnaadi irukkura student-a kaattanum**. Adhu thaan *"indha number
sari"* nu sollura vazhi.

---

## 6️⃣ 🏛️ ABN — **sattam**

### ABN nu-na enna?

**Alabama Board of Nursing.** Mandila arasu amaippu. `610-X-3-.03(6)` nu oru
sattam solludhu: ovvoru nursing programme-um **varushathukku oru report
kodukkanum**.

⚠️ **ACEN-um ABN-um vera.** ACEN *"nallaa kathukkodukkureengalaa"* nu
paakkudhu. ABN *"unga license sari-aa irukkaa"* nu paakkudhu.

### 🔴 Idhu **portal**, document illa

Idhu thaan periya vithyaasam.

```
ABN-oda website-la LOGIN pannanum
17 module, oru oru-aa nirappanum
Ovvoru entry-kkum appuram SAVE adikkanum
Pinnaadi poanaa data poidum
Submit panna appuram MAATHAVE MUDIYAADHU
```

### 🔑 So namma velai **PDF kudukkuradhu ILLA**

Report avanga form-la thaan poagum. Namma PDF kuduthaa oru payanum illa.

> **Namma velai:** antha 17 module-oda **ORE VARISAILA**, ellaa number-um
> kanakku poattu, **copy panna thayaaraa** oru sheet kudukkuradhu.

Betty rendu thirai thorandhu vechukkuvaanga — **namma app oru pakkam, ABN
portal innoru pakkam** — and **thedaama, oru murai-la** nirappuvaanga.

### Innum rendu vishayam

```
Kaalam        Oct 1 – Sep 30          (ACEN-oda Jul-Jun-la irundhu VERA)
Neram         Notification vandhu 30 naal
Login         NCLEX program code, US78 nu aarambikkum
```

⚠️ **Antha 30 naal thaan azhutham.** Notification varum-bodhu badhil thayaaraa
irundhaa — adhu perusu.

---

## 7️⃣ Moonaiyum pakkathu pakkathula

| | 📈 Analytics | 🎓 ACEN | 🏛️ ABN |
|---|---|---|---|
| **Yaaru kekkuraanga** | Yaarum illa — namma | ACEN | Alabama arasu |
| **Kattaayamaa** | Illa | Accreditation-ku | 🔴 **Sattam** |
| **Kaalam** | Namma virumbunadhu | Jul–Jun *(and rendu vera)* | Oct–Sep |
| **Enna kudukkum** | Thirai-la badhil | Nirappa vendiya number | **Portal-ku copy sheet** |
| **Ethanai screen** | ~8 | ~5 | ~4 *(17 module)* |
| **Sollaaita** | Onnum illa | Accreditation poidum | 🔴 **College moodum** |

---

## 8️⃣ Yen Reports **kadaisiyaa**?

```
Reports edhaiyum SONDHAMAA vechukkala.
Ellaa number-um vera menu-la irundhu varudhu.
```

| Reports-ku vendiyadhu | Enga irundhu varum | Nilai |
|---|---|---|
| Programme neelam *(on-time-ku)* | Setup | ✅ |
| Semester, course | Setup | ✅ |
| Cohort, census, intake | Cohorts | ✅ |
| Graduate, on-time-aa illaiya | `#13` | ✅ |
| Student status, veliyeru karanam | Students | ✅ |
| Grade | Tracker | ✅ |
| Site-oda student count | Setup › Sites | ✅ |

🔑 **Ellaam mudinjadhu.** Adhaan Reports **ippo** katta mudiyum — and
munnadiye kattiyirundhaa, kandupidicha number mela katti irupom.

---

## 9️⃣ ⚠️ Aarambikkura munnadi — **rendu value illa**

| Vendiyadhu | Yaaru-ku | Ippo enga irukku |
|---|---|---|
| **ELA target** *(ovvoru padippu ilakkukkum %)* | ACEN | 🔴 **Engayum illa** |
| **NCLEX program code** *(`US78…`)* | ABN login-um adaiyaalamum | 🔴 **Engayum illa** |

Settings ratthu pannumbodhu *"config file-la, developer thaanguvaar"* nu
mudivu pannom. **Antha rendu number illaama ACEN-um ABN-um katta mudiyaadhu.**

⚠️ Rendum ondre illa:

```
NCLEX code    oru thadava poattaa poadhum        -> config sari
ELA target    faculty ADIKKADI maathuvaanga      -> config-la irundhaa
                                                    ovvoru maatramum DEVELOPER velai
```

---

## 🔟 Oru varila mudivu

> **Analytics** = *"namma college-la enna nadakkudhu?"*
> **ACEN** = *"nallaa kathukkodukkureengalaa nu nirupinga."*
> **ABN** = *"sattam solradha seiyunga, illaati moodunga."*

Moonum **ore data**. Moonum **vera kelvi**, **vera thedhi**, **vera vilaivu**.

---

### 📎 Padikka

| File | Enna |
|---|---|
| `docs/03-client-docs/ACEN Annual Report Information/UNDERSTANDING.md` | ACEN muzhusum — moonu outcome, moonu kaalam |
| `docs/03-client-docs/Alabama Board of Nursing/UNDERSTANDING.md` | ABN muzhusum — portal, 17 module, 30 naal |
| `src/screens/cohorts/licensure.js` | NCLEX number, and rate yen `confirmed`-aala vagukkudhu |
| `src/screens/cohorts/termBoundary.js` | Term mudiyum-bodhu kanakku |
