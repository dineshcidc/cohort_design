# 🔄 #18 Record a Change — Simple Explanation (Dinesh-ku)

> **Padhinettu = student-ku edhaavadhu nadandhaa, adhai PATHIVU panradhu.**
> Indha file-oda mukkiya part = **§3 "7 of 12" edhu base pani varudhu**.

---

## 0️⃣ Mudhalla oru chinna thiruthham

Neenga *"14 status"* nu sonneenga. Unmaiyila **rendu vera vishayam**:

| | Evlo | Enna |
|---|---|---|
| **Event** | **12** | *Enna nadandhadhu* — Record change page-la theriyum |
| **Status** | **8 colour** | *Ippo enna nilai* — client-oda COLOR CODES sheet-la irundhu |

**Event nadakkum → status maarum.** Ellaa event-um status-a maathaadhu
(*Transfer cohort* cohort-a mattum maathum, status-a illa).

---

## 1️⃣ Record a change na enna?

Student profile page-la **mela valadhu pakkam** oru button:

```
[ Record a change ]
```

Adhai click pannaa → **pudhu page**, `#/students/274378/record`.

**Admin edhukku use pannuvaaru?** Student-ku **edhaavadhu nadandhaa**:

- Course fail aayiduchu
- Incomplete kuduthaanga
- Withdraw pannaraanga
- Vera cohort-ku maaraanga
- Graduate aayittaanga

Ellaam **inga** pathivu aagum. **Onnē vaasal.**

---

## 2️⃣ ⚠️ Yen idhu romba critical?

> **Client-oda ulagathula UNDO kidaiyaadhu.**

Thappaa pathivu pannaa **azhikka mudiyaadhu** — **innoru correcting event**
thaan podanum. And indha number ellaam **ACEN-ku** poagum.

Adhaan indha page-oda velai *"form-a fill panradhu"* illa —
**mudhal thadavaiyilеye sariyaa pathivu panna vekkiradhu.**

Adhaan **drawer illa, PAGE** — 4/8 split:

```
┌─────────────┬──────────────────────────────┐
│  12 event   │  Form + enna aagum-nu preview │
│  (idadhu)   │  (valadhu)                    │
└─────────────┴──────────────────────────────┘
```

Drawer-la **choice mேlே scroll aagi poidum**, impact keezhe. Page-la
**rendum onnē neram theriyum**.

---

## 3️⃣ ⭐ "7 of 12" — idhu edhu base pani varudhu?

Page-la mela indha vari varum:

```
What happened?
7 of 12 can happen right now. The rest say why not.
```

**Ovvoru event-um oru kelvi kekkudhu:** *"indha student-ku idhu
nadakka MUDIYUMA?"*

Mudiyum-naa → **click panna mudiyum**
Mudiyaadhu-naa → **grey**, and **YEN nu oru vari** pakkathula

### Evlo varum? — status base pani

| Student-oda nilai | Evlo of 12 | Yen |
|---|---|---|
| **Active** | **7** *(kadaisi semester-naa 8)* | Saadhaaranam |
| **Incomplete** vechirukkaanga | **7** *(8)* | *Record Incomplete* poidum, *Resolve* varum |
| **Course fail** aanavanga *(cohort-la)* | **8** *(9)* | *Grade appeal* **extra** varum |
| **Withdrawal process**-la | **4** *(5)* | Niraiya vishayam **block** aagum |
| **Poitavanga** (withdrew · opted out) | **1** | *Reinstate* **mattum** |
| **Course fail + cohort illa** | **2** | *Appeal* + *Reinstate* |
| **Graduated** | **0** | Mudinjaachu |
| **Cohort-e illa** (unassigned) | **0** | Innum place pannala |

*(Bracket-la irukkura number = **kadaisi semester**-la irundhaa. Appo
`Graduate` thorandhukkum, so **+1**.)*

### Aidhu rule thaan ellaam mudivu pannudhu

| # | Rule | Udhaaranam |
|---|---|---|
| 1 | **Cohort-la irukkaangala?** | Cohort illaati *"course fail"* podave mudiyaadhu |
| 2 | **Graduate aayittaangala?** | Aanaa **ondrum** panna mudiyaadhu |
| 3 | **Already poitaangala?** | Poitavanga-ku *Reinstate* mattum |
| 4 | **Already antha nilaiyilеye irukkaangala?** | Incomplete irundhaa **innoru** Incomplete podamudiyaadhu |
| 5 | **Kadaisi semester-aa?** | *Graduate* **kadaisi semester-la mattum** |

### 🎯 Yen grey pannurom, maraikkala?

**Idhu oru vேṇumnе eduttha mudivu.**

| Maraichaa | Grey pannaa |
|---|---|
| Admin *"antha option engе?"* nu thedhuvaaru | *"Aaha, indha kaaranathukku mudiyaadhu"* nu **kathukiraaru** |
| **Ondrum solladhu** | **Vidhi-ye solli kudukkudhu** |

Udhaaranam — grey aana option pakkathula:

> *"They are in semester 2 of 5. Graduating happens from the last one."*
> *"A withdrawal is already in process. Finish or cancel it first."*

**0 of 12 aana?** Andha page thaniyaa sollum —
*"Nothing more can be recorded — they have graduated."*

---

## 4️⃣ Pannirendu event — moonu group

### 📚 Group 1 — Grades and coursework (5)

| Event | Enna aagum |
|---|---|
| **Mark unsuccessful — nursing** | Status → *Unsuccessful — nursing*. ⚠️ **Semester repeat pannuvaanga** |
| **Mark unsuccessful — academic** | Status → *Unsuccessful — academic*. **Advance aavaanga** (academic course order illaama edukkalaam) |
| **Record Incomplete** | Status → *Incomplete* + deadline. ⚠️ **Antha term-oda `Ended`-la irundhu −1** |
| **Resolve Incomplete** | Pass-naa → *Active*, `Ended` **+1**. Fail-naa → *Unsuccessful* |
| **Apply grade appeal outcome** | Upheld-naa grade maarum (**rendu attempt-um theriyum**), denied-naa maaraadhu |

### 🚪 Group 2 — Leaving the programme (4)

| Event | Enna aagum |
|---|---|
| **Start withdrawal** | Status → *Withdrawal in process*. **Roster-la innum irupaanga**, aana **advance aaga mudiyaadhu** |
| **Complete withdrawal** | Status → *Withdrew*. Active **−1**, `Ended` **−1** |
| **Opt out — temporary** | *"Eppo thirumba varuveenga?"* nu **term kேkkum**. Adhu illaati **thirumba kandupidikka mudiyaadhu** |
| **Opt out — permanent** | Thirumba varamaataanga |

### 🔀 Group 3 — Moving between cohorts (3)

| Event | Enna aagum |
|---|---|
| **Reinstate student** | Thirumba cohort-la sேrpaanga. ⚠️ **Completion pazhaya cohort-ku thaan** (Q16) |
| **Transfer cohort** | Vera cohort-ku. **Completion start panna cohort-kuḍеye** |
| **Graduate student** | ⚠️ **Kadaisi semester-la mattum.** *On time* / *late* kேkkum |

> ⚠️ **Rendu event Betty-oda badhil kaathirukku** — *Resolve Incomplete*
> (question 1) and *Reinstate* (question 6). **Rendum design-a block pannala.**

---

## 5️⃣ Full flow — aaru step

```
1  Profile page          [ Record a change ]  click
        ↓
2  Record page           idadhu-la 12 event, 7 click aagum
        ↓
3  Oru event select      valadhu-la FORM thorandhukkum
        ↓
4  Form fill             + effective date + reason (rendum kattaayam)
        ↓
5  [ Review ]            ⭐ POPUP — "idhu idhaa maarum" nu kaatum
        ↓
6  [ Confirm ]           → SARIYAANA tab-ku poidum + banner
```

### Step 5 — popup-la enna theriyum?

**Pazhaya value → pudhu value**, client-oda vaarthaiyilеye:

```
Status        Active            →  Incomplete
Course        —                 →  NUR 211 · I · due Oct 2, 2026
This term's   Counted           →  Not counted until it resolves
Ended
```

**Idhu thaan neenga kettu serndha step.** Munnadi submit pannaa
**neradiyaa save aagi Overview-ku** poidum — and Overview-la
**ondrumе theriyaadhu**. Ippo *"enna maarum"* nu **padikkalaam**.

### Step 6 — endha tab-ku poagum?

⚠️ **Overview-ku POAGAADHU** — Overview-la timeline-um illa, grade-um illa.
So andha maatram **theriyavе theriyaadhu**.

| Event vagai | Endha tab |
|---|---|
| Course sambandham (fail · Incomplete · appeal) | **Course & Grade Progress** |
| Move / exit (withdraw · transfer · reinstate · graduate) | **Timeline & Cohort History** |

Anga **`JUST RECORDED` marker**-oda antha event theriyum — and
**date order-la**, mudhalla illa.

---

## 6️⃣ Oru example — Aurelio Achebe (`275022`)

**Active · `1227 RN` · semester 2 of 5** → **7 of 12**

| ✔ Mudiyum (7) | ✘ Mudiyaadhu (5) — and yen |
|---|---|
| Mark unsuccessful — nursing | Resolve Incomplete — *Incomplete-e illa* |
| Mark unsuccessful — academic | Apply grade appeal — *fail grade-e illa* |
| Record Incomplete | Complete withdrawal — *withdrawal start aagala* |
| Start withdrawal | Reinstate — *already cohort-la irukkaaru* |
| Opt out — temporary | Graduate — *semester **2 of 5**, kadaisiyila mattum* |
| Opt out — permanent | |
| Transfer cohort | |

**Semester 5-ku vandhaa** → *Graduate* thorandhukkum → **8 of 12**.
**Onnumе naama maathala** — avaroda **nilai** maarudhu, adhaan.

---

## 7️⃣ Dev team kekkalaam

| Kelvi | Badhil |
|---|---|
| *"Ovvoru event-ukkum thani form-aa?"* | **Illa.** Ovvoru event-um *"enakku indha field venum"* nu **soll**udhu. Page adhai **render** mattum pannudhu |
| *"Padhimoonaavadhu event add pannaa?"* | `events.js`-la **oru object** poattaa podhum. **Page code maathave vேndaam** |
| *"Undo venuma?"* | **Illa** — client-oda ulagathula undo kidaiyaadhu. **Correcting event** thaan |
| *"Yen effective date thani-yaa?"* | Nadandha naal **ONNU**, pathivu panna naal **INNONNU**. Rendum vera |
| *"Reason kattaayama?"* | **Aamaa.** Rendu varusham kazhichu *"yen ippadi pannaanga"* nu kekkumbodhu — adhu thaan badhil |
| *"DB-la enna venum?"* | **`student_events` table** — student · event · effective date · reason · values |

---

## 8️⃣ Pending

| # | Vishayam | Yaaru |
|---|---|---|
| 1 | **Resolve Incomplete** — moodina term-oda `Ended`-a thirumba maathanuma? | **Betty** *(question 1)* |
| 2 | **Reinstate** — handbook-oda moonu limit **block**-a illa **warn**-a? | **Betty** *(question 6)* |
| 3 | `student_events` table | **PM** |

> **Ippo naama `warn` panrom, block pannala.** Warning thappaana-naa
> **oru pேchchu** thaan nashtam. Block thappaana-naa **oru student-oda
> idam** poidum.

---

*Ezhudhinadhu 2026-09-08 (Day 7). "7 of 12" · "4 of 12" ellaam
**script vachu** demo data-la irundhu edukkapattadhu.*
