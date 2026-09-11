# 👥 #15 Students List — Simple Explanation (Dinesh-ku)

> Dev team kekkumbodhu neradiyaa badhil solla. **Chinna-dhaa.**
> Indha file **#15 Students List page** mattum. Profile · Add · Record change
> — adhukku vera file.

---

## 1️⃣ Indha page edhukku?

> **"Endha student, ippo enga irukkaanga?"** — adhukku badhil.

Cohort page **batch**-a paakkum. Indha page **AAL**-a paakkum.

**Rendu vazhi use aagum:**

| Yaaru | Enna kekkuraanga |
|---|---|
| Secretary | *"Ferdinand Achebe engaya irukkaan?"* → **search panni open pannuvaanga** |
| Director | *"Innaikku yaarukku problem?"* → **In exception tab** |

---

## 2️⃣ 251 student — engendhu varudhu?

⚠️ **Idhu romba mukkiyam. Dev team kandippaa kekkuvaanga.**

**Student-oda thani list KIDAIYAADHU.** Ellaam **cohort roster-la irundhu
derive** aagudhu.

| Engendhu | Evlo |
|---|---|
| **Cohort roster-la** (10 cohort) | **239** |
| **Cohort illaadhavanga** — admit aachu, place pannala | **8** |
| **Vera cohort-la irundhu poitavanga** (demo-la illaadha cohort) | **4** |
| | **= 251** |

**Yen ippadi?** Rendu list vechaa **rendum vera vera aagidum** — oru naal-la.
Roster-la student-a add panni, student list-la add panna marandhaa, andha
aal **maayama poiduvaan.**

> 💡 **Rule:** student list **roster-la irundhu varanum**, thani-yaa
> type panna koodaadhu.

**Idhu unmaiyaa oru bug-a pudichadhu:** ovvoru cohort-um thani-thaniyaa
paathappo theriyala. Ella 251 perayum **oru list-la** potadhum udanே
theriyudhu — *Ferdinand Achebe* **onbadhu thadava** irundhaan, and **rendu
student ku onnē ID** (`274100`). Fix pannaachu.

---

## 3️⃣ Naalu tab — yen indha naalu?

```
[ Active 158 | In exception 12 | Graduated 79 | Not studying 14 ]
```

| Tab | Yaaru irukkaanga | Evlo |
|---|---|---|
| **Active** *(default)* | Odikittu irukkura cohort-la, innum vilagala | **158** |
| **In exception** | Active-la **problem irukkuravanga** | **12** |
| **Graduated** | Mudichitaanga | **79** |
| **Not studying** | Padikkala, mudikkala — **place aagala illa poitaanga** | **14** |

### ⚠️ Point 1 — "In exception" oru SUBSET, sibling illa

**Idhu dev team kekkura #1 kelvi.**

```
158 Active
 └── 12  ← ivanga Active-oda ULLE thaan. Thaniyaa illa.
```

Oru student-ku **Incomplete** irundhaalum avan **innum cohort-la thaan
irukkaan** — class-ku vararaan. So avan **Active-um aavaan, exception-um
aavaan.**

**Kootta koodaadhu:** 158 + 12 ≠ ondrum. 12 already 158-la ulle irukku.

### ⚠️ Point 2 — Moonu tab mattum thaan ellaraiyum cover pannum

```
Active 158  +  Graduated 79  +  Not studying 14  =  251  ✅
```

**In exception** kootta koodaadhu (adhu subset). Indha moonu **ovvoru
student-um kandippaa onnula irupaan** — yaarum thavara maatta.

### 🎯 "Not studying" ezhudhina vidham — idhu oru design trick

Mudhalla **"Left"** nu oru tab irundhadhu, and adhula moonu exit status list
pannirundhen. **Rendu student thavarinaanga** — Georgia Pemberton, Perpetua
Nightingale. Rendu perum **course fail status** vechirundhaanga, aana avanga
**demo-la illaadha cohort-la irundhu poitavanga**. So:

- `active` illa — cohort odala
- `graduated` illa — mudikkala
- `left` illa — avanga status "withdrew" illa, "nursing fail"

**Moonu tab-lum illa. Kaanaama poitaanga.**

**Fix — kazhikkiradhu (subtraction):**

```
Not studying  =  Active illa  AND  Graduated illa
```

Ippadi ezhudhinaa **naalaikku pudhu status vandhaalum yaarum thavara maatta.**
Status-a list panna, list-la illaadha status vandha udanே aal kaanaama poiduvaan.

> 💡 **Paadam:** *"idhu idhu ellaam"* nu list pannaadhaadhu —
> *"idhu idhu thavira mathadhu ellaam"* nu ezhudhu.

### ❓ "All 251" tab yen remove pannom?

Neenga sonneenga, and **correct**. Kaaranam:

- Moonu tab already ellaraiyum cover pannudhu — **All-ku velai illa**
- **251 row** oru kelvi-kkum badhil illa
- Matha tab ellaam *"yaaru irukkaanga"* nu solludhu. All *"filter panna vendaam"*
  nu mattum solludhu
- Adhu oru **count** — mathathoda kootta match aagalaina **yaarukkum theriyaadhu**

---

## 4️⃣ Table — aaru column, ovvondrum yen?

```
Student │ Programme │ Cohort │ Semester │ Entry │ Status │ ›
```

| # | Column | Enna kaatudhu | Yen idhu venum |
|---|---|---|---|
| 1 | **Student** | `Achebe, Ferdinand` + `264014` | **Yaaru** — peru + ID |
| 2 | **Programme** | `RN` + track | **Enna padikkiraanga** |
| 3 | **Cohort** | `1226 RN` + qualifiers | **Endha batch** |
| 4 | **Semester** | `3` | **Evlo dooram vandhaanga** |
| 5 | **Entry** | Original / Reinstated | **Eppadi ulla vandhaanga** |
| 6 | **Status** | Active / colour chip | **Ippo enna nilai** |
| 7 | **›** | Arrow | Click panna profile |

Adhaavadhu ovvoru column-um **oru kelvi** — *yaaru · enna · engе · evlo ·
eppadi · enna nilai.* Ondrum extra illa.

---

### 1️⃣ Student — ID and peru **onnē column**

Page list *"ID"* and *"Name"* **rendu column** nu sonnadhu. **Onnaa** pannen.

**Yen:** rendum sernthu thaan **oru identity**. Rendaa pirichaa, vera oru
page-la vera maadhiri kaattidum vaaippu irukku.

**Surname mundhi — `Achebe, Ferdinand`:**

Client-oda sheet **surname vachu sort** pannirukku. Aana natural order-la
kaatinaa **sort pannaadhaa maadhiri** theriyum:

| ❌ Ippadi kaatinaa | ✅ Ippadi kaatinaa |
|---|---|
| Ferdinand **A**chebe | **A**chebe, Ferdinand |
| Leopold **A**chterberg | **A**chterberg, Leopold |
| Bronwyn **A**deyemi | **A**deyemi, Bronwyn |

Idadhu pakkam mudhal ezhuthu **F · L · B** — order-e theriyala.
Valadhu pakkam **A · A · A** — order theriyudhu.

**ID eppovum kaatuvom** — adhu **client-oda primary key**. Avanga sheet
`ID`-la thaan aarambikkum. And **onnē surname rendu perukku** irundhaa,
ID thaan pirichu kaatum.

---

### 2️⃣ Programme — track kooda

`RN` mattum illa — keezhe **track**-um.

**Yen:** `RN` **Traditional** (5 semester muzhusaa) and `RN` **Mobility**
(mudhal 3 semester skip) — **rendum vera vazhi**. Programme mattum sonnaa
paadhi thagaval thaan.

---

### 3️⃣ Cohort — vெறும் code **podave koodaadhu**

⚠️ **Indha table-oda mukkiyamaana trap.**

```
1226 RN   ← December 2026-la graduate
1226 PN   ← IDHUVUM December 2026-la graduate
```

**Rendum `1226`.** So code mattum poatta **yaarukkum theriyaadhu edhu edhu-nu.**

Adhaan `1226 RN` nu **programme kooda** kaatuvom, and keezhe **track · site ·
sitting** chinna text-la.

**Cohort illaadha student-ku:** dash `—` illa, **kaaranam** kaatuvom —
*"Admitted Fall 2026"* illa *"Left 0824 PN · Semester 2"*.
`—` podaathadhukku kaaranam: *"Not studying"* tab-la **adhu thaan romba
common cell** aayidum, and onnumē solladhu.

---

### 4️⃣ Semester — velaiyaana number

`1` … `5` (RN) illa `1` … `3` (PN / Transition).

**Graduated student-ku `—`** — mudichitaanga, avanga innum semester-la illa.

---

### 5️⃣ Entry — page list-la **illa**, aana venum

Rendu vazhi-la mattum oru student cohort-la varuvaan:

| Entry | Artham | ACEN-ku |
|---|---|---|
| **Original** | Mudhaleye indha cohort-la start pannaan | **Denominator-la varuvaan** ✅ |
| **Reinstated** | Naduvula vandhu serndhaan | **Denominator-la varamaatan** ❌ |

⚠️ **Idhu ACEN-ku poara number-a maathudhu — nirandharamaa.**

Client-oda sheet-lеye proof irukku: `Semester 3 - PN A p.m. (0824)` —
**14 start, 14 end**, aana completion rate **11/12 = 91.6%**.
14 perula **rendu per reinstated**, so avanga **kanakkulеye illa**.

**Ippo:** 240 original · **11 reinstated**.

**Yen Status-oda serkkala?** Oru reinstated student-ku **Incomplete-um**
irukkalaam. Onnē column-la potta **onnu mattum thaan kaatta mudiyum**.
And **Entry maaraadhu** (eppovum reinstated thaan), **Status thinam maarum**.
Rendum **vera vera vishayam**.

**Original-ku chip illa, saadhaarana text** — 10-la 9 per original.
Ellarukkum badge potta **badge-oda velai poidum**.

---

### 6️⃣ Status — rendu vagai

| Vagai | Yaaru | Eppadi kaatuvom |
|---|---|---|
| **Saadhaarana** | Active · Graduated · Awaiting placement | **Amaidhiyaana grey text** |
| **Exception** | Incomplete · nursing fail · academic fail · withdrawing · withdrew · opted out | **Client-oda COLOUR chip** |

**Yen rendu vagai?** Client-oda **COLOR CODES sheet**-la **ettu colour**
irukku, and ovvondrum oru **problem**-a kurikkum. *Active* problem illa.
Adhukku colour potta **ettu colour-oda arthamе poidum** — ellaamе colour-aa
irundha, colour ondrum sollaadhu.

**Chip-ku keezhe detail:** *"NUR 211 · due Oct 2"*.

Yen: *"indha student-ku Incomplete irukku"* nu mattum sonnaa **ondrum panna
mudiyaadhu**. *"Endha course, edhukkulla"* nu sonnaa thaan **velai
seyya mudiyum**.

---

## 5️⃣ Search and filter

```
[ 4 tab ]              🔍 Search name or ID…   [Programme▾][Track▾][Site▾][Cohort▾]  Clear
   ↑ idadhu                              ↑ valadhu
   YAARU paakkuren                       antha ULLE kuraikka
```

**Idadhu / valadhu split — ungaloda call.** Rendum vera velai:
**tab** = *endha set*, **filter** = *antha set-ukkulla kuraikka*.

| Control | Options |
|---|---|
| **Search** | Peru **and** ID — rendum |
| **Programme** | PN · RN · Transition |
| **Track** | Embedded · Mobility · Stand-Alone · Traditional |
| **Site** | Bibb · Martin |
| **Cohort** | 10 cohort |

**Search-la programme/cohort SERKKALA — venumnе vidален.** Serthirundhaa
`"rn"` nu type pannaa **163 per** varuvaanga — adhu use illa.
Adhukku **thani chip** irukku.

**Search-la ID yen?** Client **print pannina sheet-a paathu** thaan
thedavaanga, and antha sheet **ID-la** aarambikkum. So number type
panna vேndiyadhu irukkum.

⚠️ **Tab-oda count eppovum MUZHU set-la irundhu** — filter போட்டாலும் maaraadhu.
*"In exception 12"* nu irukkanum, Site filter poatta *"In exception 3"*
nu maarakkoodaadhu. **Tab solludhu evlo per antha nilaiyila; filter
adhukkulla kuraikkum.**

---

## 6️⃣ Row click pannaa?

**Muzhu row-um click aagum** (peru mattum illa) → **Student Profile page**
(`#/students/264014`).

**Oru row = oru tab stop** keyboard-ku. Row-la 5 link irundhaa,
Tab press panni **251 × 5 thadava** poganum.

---

## 7️⃣ Pagination illa — venumnе

**251 row onnē scroll-la.** Page 1, 2, 3 kidaiyaadhu.

**Yen:**

- Client-oda sheet-um **onnē neenda scroll** thaan — avanga pazhakkam adhu
- Avanga **Ctrl-F** thaan use panraanga. Page pirichaa **Ctrl-F velai
  seyyaadhu**
- Surname order **page-ku page** pirinjaa scan panna mudiyaadhu
- **Tab + search** already list-a chinnadhaakkuduthu — default 158, peru
  thedina **1**

Naalaikku aayiram aana? **Virtualisation**, pagination illa.

---

## 8️⃣ Dev team kekkalaam — ready badhil

| Kelvi | Badhil |
|---|---|
| *"Student table thaniyaa venuma?"* | **Aamaa** — student record thani-yaa irukkanum. Aana **list roster-la irundhu derive** aagum |
| *"158 + 12 + 79 + 14 = 263. 251 illaye?"* | **Exception subset.** 158 + 79 + 14 = 251 ✅ |
| *"Status column-la evlo value?"* | **10.** 7 exception (`nursing` `academic` `incomplete` `withdrawing` `withdrew` `optedtemp` `optedperm`) + `active` + `graduated` + `unassigned`. Demo-la **9** — `optedperm` yaarum illa |
| *"Graduated flag store pannava?"* | **Vேndaam.** Cohort graduated-naa student graduated. **Derive pannu** — illaati rendum vera aagidum |
| *"First name / last name onnē column-aa?"* | ⚠️ **Illa — RENDU column venum.** Ippo demo kadaisi word-a surname-nu **oohikkudhu**. Client sheet-la already rendu column irukku |
| *"Reinstated flag edhukku?"* | **ACEN completion rate.** Reinstated denominator-la varamaatan. **Per student, nirandharam** store pannanum |
| *"Sort venuma?"* | Data **already surname order**-la. Column click sort **innum illa** |
| *"Search server-la-va?"* | Ippo client-side. 251-ku podhum. Aayiram aanaa server |

---

## 9️⃣ Pending — mudivu aagala

| # | Vishayam | Yaaru |
|---|---|---|
| 1 | `first_name` / `last_name` **thani column** | **PM** |
| 2 | Column click **sort** venuma? | **Namma** |
| 3 | ~~**"No cohort"** tab-oda peru~~ — ✅ **mudinjadhu 2026-09-11**, keezhe paaru | **Namma** |

### ✅ #3 — inspection-la kandupidichadhu (2026-09-08), **sari pannaachu (2026-09-11)**

**"No cohort" tab-la 14 per. Aana 12 per-ku thaan cohort illa.**

Rendu per — **Marcus Teague** (`0527 RN`) and **Priya Nandan**
(`0527 Transition`) — **cohort column-la cohort theriyum**, aana avanga
indha tab-la irukkaanga.

**Yen:** avanga **poitaanga** (withdrew · opted out), aana avanga
**roster-la innum irukkaanga** — adhu **sari**, history azhiyakkoodaadhu.
Antha roster row thaan cohort-oda **denominator**.

Tab-oda **rule sari** (Active illa + Graduated illa = yaarum thavara
maatta). **Peru mattum thaan thappu** — *"No cohort"* nu solludhu, aana
unmaiyila *"padikkala"* nu artham.

### 🎯 Peru: **"Not studying"**

Rendu peru irundhadhu — *"Not studying"* and *"Left / unplaced"*. **Mudhaladhu
edukkapattadhu**, and kaaranam **rule-oda adhே kaaranam thaan**:

> Tab **kazhikkiradhu** (subtraction) vachu ezhudhapattadhu, so **peru-vum
> kazhikkiradhu maadhiriye** irukkanum.

*"Left / unplaced"* **innikku irukkura rendu group-a** list pannudhu. Naalaikku
**moonaavadhu madhiri** oru aal inga vandhaa — antha peru **pazhasaa
aagidum**. Adhē thappu thaan **mudhal "Left" tab-a** kondu poachu: Georgia-um
Perpetua-um moonu tab-lum illaama kaanaama poanaanga.

*"Not studying"* **eppadi vandhaanga** nu **onnume solladhu** — *"odura
cohort-la illa, mudikka-vum illa"* nu mattum solludhu. Adhu **pazhasaa
aaga vazhiye illa**.

⚙️ **Code-la `nocohort` KEY maathala** — adhu ullе irukkura peru,
`matchesLens` mattum padikkum. Key-ya maathinaa aaru file-la rename, screen-la
**onnume maaraadhu**.

---

*Ezhudhinadhu 2026-09-08 (Day 7). Number ellaam **demo data-la irundhu
script vachu** edukkapattadhu — kai-yaala type pannala.*
