# 🔥 Progression Tracker

**Purpose:** Client-oda **Excel sheet**-oda replacement.
Student **kuththa** · course **kuruka** · cell-la **grade**.

---

## My Questions

### 1.Progression Tracker menu ethuku ena purpose ku use -- my undertstandig indha menu clnent avinag kitta nandhautu iruka course kull iruka studnet ka sem mark kana grade aupdate anuvan avlo than right - so inga potra grade studnet menu smese kul garde aa varum right

**Badhil: Aamaa, rendum sari.** ✅

Client-kitta innaikku oru Excel file irukku — *"Semesterly Progression
Tracking"*, oru cohort-ku oru sheet. **Indha menu adhoda replacement.**

Grade podra idam **idhu thaan**. Vēra enga-yum grade poda mudiyaadhu.

Rendaavadhu kelvi-yum sari — **inga potta grade, Students menu-la antha
student-oda page-la varum** (Course & Grade tab). **Oru data, rendu paarvai:**

| | |
|---|---|
| **Tracker** | Niraya student · oru cohort |
| **Student page** | Oru student · avaroda ellaa course-um |

---

### 2.Indha menu completed ann and currently nadadkua couser aa admin athukam right

**Badhil: Aamaa — and adhoda kooda innum varaadha semester-um.** ✅

**Muzhu programme-um** theriyum. RN-ku 14 course, 5 semester — ellaame.

Ippo nadakkura semester **neela-la highlight** aagum, mேla `Sem 4 · now` nu
sollum.

⚠️ **Meedhi semester-a maraikka maattom** — adhu client-oda vidhi. Kaaranam:
academic course-a **order-la illama** edukkuraanga. Semester 4-la irukkura
student innum semester 1-oda `MTH 100`-a edukkalaam. So **endha cell-um
eppovum** edit panna mudiyum.

---

### 3.table la last i see notes - indha section ethuku fisrt enaku purila

**Badhil: Row-oda colour "enna" nu sollum.**

Oru row **sivappaa** irundhaa — *"edho thappu"* nu mattum theriyum.
Notes column *"**enna** thappu"* nu sollum.

```
Row colour  →  edho prachanai irukku
Notes       →  "Unsuccessful — nursing"  ·  "NUR 211"
```

**Rendu kaaranam:**

1. Antha sheet **print aagum, email aagum** — appo colour poidum, **vaarthai
   irukkanum**
2. Kuruka scroll pannaalum Notes **nagaraadhu** (freeze). Illaati column 14-ku
   ponaa *"yen sivappu"* nu **maranthu poidum**

---

### 4.notes clcik pan athu oru page ku pokuthu - it was recors chanege - admin en record chnage pananum - apdi progresion track la irdhum note aa clcik pani recird chnage pan ena aakum - suthama purila

**Badhil:**

Mudhalla oru chinna thiruttham — **note-a click panna illa**. Antha row-oda
**valadhu kadaisi-la oru arrow ( › )** irukku. Adhu thaan Record a change-ku
pogum.

**Admin yen record change panna-num:**

Grid-la **grade mattum** type panna mudiyum. Aana sila vishayam **grade illa**:

> Student **withdraw** aayittaar · **opt out** pannitaar ·
> **reinstate** aayittaar · **Incomplete** kuduthaanga

Idhellaam **event** — grade illa. Adhaan thani page.

**Record change pannaa enna aagum:**

```
Admin event record pannuvaaru
   ↓
Student-oda status maarum
   ↓
Antha row-oda COLOUR maarum
   ↓
Notes-la antha vaarthai varum
   ↓
Dashboard queue-la-yum varum
```

**Oru event, naalu edathula thaana theriyum.** Yaarum vேra enga-yum poi
update panna vேndaam.

---

### 5.some studnet list la notes empty aa irukau  some tumdet table notes l some state text irukru etha abse pani ithau varum and epdi inga visble aakaithu

**Badhil: Student nalla irundhaa notes KAALI.**

| Student nilai | Row | Notes |
|---|---|---|
| **Nallaa irukkaar** (active) | Vellai | **Kaali** — `—` |
| **Edhaavadhu prachanai** | Colour | Status vaarthai + note |

**Yen kaali-yaa vekkurom** — idhu thaan indha screen-oda **mukkiyamaana
vidhi**:

> **Exception-ku mattum colour.**
>
> 36 student-la **30 per fine**. Avanga row-la-yum colour irundhaa,
> **prachanai irukkura 6 per theriyave maattaanga**.

**Enga irundhu varum:** admin **Record a change**-la event podum podhu
(kelvi 4-la irukkura padam).

---

### 6.bul entry an ena ethauku ahdha  button irukku

**Badhil: Semester mudiyum podhu 36 grade poda.**

Term mudiyudhu. Faculty `NUR 211`-oda grade kuduthaanga. Admin **36 grade**
poda-num.

**Normal-aa:** cell click → type → adutha cell click → type … **36 thadava**.

**Bulk entry azhuthina:**

```
Antha column LOCK aagum
Type:  A ↵  B ↵  C ↵  D ↵ ...       ↵ = thaana keela
Column-a vittu poga MUDIYAADHU
Keezhe kaattum:  "24 left of 35"
```

**Kai mouse-a thodave vēndaam.** Idhu thaan indha product-oda **mukkiyamaana
oru interaction** — Excel-a jeyikkiradhu idhu thaan.

---

### 7.we show total student with some 8 status like withdrwa  etc epdi andha staus count varitu - indha stundet unsucessfukl , indha studnet withdrwa apdni enag add pan indha table athu varum so atha theliav solu

**Badhil: Grid-la status poda MUDIYAADHU. Ellaam Record a change-la irundhu.**

**Vazhi — oru edam mattum:**

```
Students menu  →  oru student  →  Record a change
   ↓
"Complete withdrawal" select pannuvaaru
   ↓
Antha student-oda status = Withdrew
   ↓
Tracker-la:  row manjal  ·  Notes-la "Withdrew"
             status dropdown-la "Withdrew  1"
```

**Count-a yaarum type pannaadhu.** Antha cohort-la ethana per antha status-la
irukkaangalo, **system-e ennum**.

**Dropdown-la ettu status-um eppovum irukkum** — zero-vaa irundhaalum:

```
Everyone                     31 students
Unsuccessful — nursing        1 student
Unsuccessful — academic       none
Incomplete                    1 student
Withdrawal in process         1 student
Withdrew                      none
...
```

**Zero-vum oru thagaval.** *"Withdrew · none"* nu irundhaa **badhil kidaichudhu**.
Antha row-e illaati — *"status podaadha? yaarukkum illaya? keduthudaa?"* nu
yosippaanga.

Zero-vai select pannaa table naduvula sollum: **"No students with this status"**.

---

### 8.so in progresion tracker iruka purpsoe admin grade potupau and andha studnet susue any issues - like clinet give pana andha 12 status tyor recrid a change oru type anga add pani submit pana inga visble akaum note tag ila

> ex : oru new session aramiku ku semset 1 iniatl time notes ll studet emoty aa irukaum - in betwen la live class la studnet varitla , or withdraw panikure ipdi teacher kit solau pothu apo ahda dmin andah studet od statue chnage anuvanga - once avinag update oana tha notes column la varum right aa bro please confirma
> 
> withdrawel inprogress nu iruku - apdina ena yaroda confirmation ka in progress nu irukau epdi in progress nu varum andha date enga irundhu varum - like due 12 , statred on 12 in progress so epdi date varuthu
> 
> konjma itha thelaiva and easy teach me

**Badhil:**

## Pagudhi 1 — unga puriyudhal **muzhusaa sari** ✅

Neenga sonna udhaaranam **appadiye** sari:

```
Semester 1 aarambikkudhu
   →  ellaa student-um nallaa irukkaanga
   →  Notes column KAALI, row VELLAI

Naduvula: student class-ku varala / withdraw pannuraaru
   →  teacher admin-kitta solraanga
   →  admin  Record a change-la  antha status-a poduvaaru
   →  APPO Notes-la varum, row-um colour aagum
```

**Admin update pannaa mattum varum.** Adhukku munnaadi kaali. ✅

---

## Pagudhi 2 — "Withdrawal in process" enna

**Withdraw panradhu oru nodi-la mudiyaadhu. Adhu oru process.**

Client-oda sondha COLOR CODES sheet-la **rendu vēra status** irukku — adhaan
namma-lum rendu vachirukkom:

| Status | Artham |
|---|---|
| **Withdrawal in process** | Aarambichaachu, **innum mudiyala** |
| **Withdrew** | **Mudinjadhu.** Poyittaar |

**Naduvula enna nadakkum:** form fill panradhu, advisor-a paakkiradhu,
registrar approve panradhu — **college-oda sondha process**. Namma app adha
**decide pannaadhu**, avanga **already panra rendu step-ai pathivu** pannudhu.

### Antha neratthula student-oda nilai

| | |
|---|---|
| **Roster-la irukkaaraa?** | ✅ **Aamaa** — innum antha cohort-la thaan |
| **Class-ku varuvaaraa?** | ✅ Varalaam |
| **Term mudiyum podhu advance aagalaamaa?** | ❌ **Mudiyaadhu** — *"finish or cancel it first"* |

> 💡 **Idhu thaan indha status-oda mukkiyamaana velை.**
> Term close panra podhu system **niruthum** — *"indha student-a enna
> panradhu-nu mudhalla mudivu pannunga"*.
>
> Illaati oru **half-withdrawn** student adutha semester-ku **poyiduvaar**,
> and appuram avara kandupidikka mudiyaadhu.

---

## Pagudhi 3 — Date enga irundhu varum

**Admin-e podraanga.** Record a change page-la **Effective date** nu oru
field irukku — **kaali vittu submit panna mudiyaadhu**.

Antha field-oda hint: *"The day it happened, not the day it is typed."*

```
Sep 4 -la student withdraw panna vandhaar
Sep 6 -la admin system-la podraaru
   →  Effective date =  Sep 4     (nadandha naal)
   →  Notes-la  "Started Sep 4"
```

**Yen "type panna naal" illa:** appuram yaaraavadhu *"idhu eppo nadandhadhu?"*
nu kேttaa, **nija naal** venum. Admin thaamadhamaa poattadhu antha student-oda
kadhai-ya maathaadhu.

### Ovvoru status-kum date enna solludhu

| Notes-la | Enna naal |
|---|---|
| `Started Sep 4` | Withdrawal **aarambicha** naal |
| `Withdrew Sep 5` | **Mudincha** naal |
| `NUR 211 · due Oct 2` | Incomplete-a **mudikka vேndiya** kadaisi naal (~30 naal) |
| `Returning Fall 2027` | Thirumba **vara** nenaikkura term |

**Rendu vagai date:**

```
"Started Sep 4"    →  pinnadi paakkiradhu  →  ethana naal aachu?
"due Oct 2"        →  munnadi paakkiradhu  →  ethana naal bakki?
```

Adhaan Dashboard-la *"opened Sep 1"* nu onnu, *"earliest Oct 2"* nu onnu
kaattudhu. **Rendum vēra kelvi.**

---

#### 📌 Q8 — motham

> **Notes column ondrē vazhi-la nirambum: admin Record a change-la oru event
> podum podhu.**
>
> **Date-um admin-e podraaru** — Effective date field, and adhu **nadandha
> naal**, type panna naal illa.
>
> **"In process" nu irundhaa** — antha student **innum roster-la irukkaar**,
> aana **term close panra podhu system niruthum**.

---

## Motham

| Pagudhi | Enna |
|---|---|
| **Grid** | Grade podra idam — **idhu mattum** |
| **Row colour** | Yaaru-ku prachanai. Nallaa irundhaa **vellai** |
| **Notes** | **Enna** prachanai |
| **Arrow ›** | Record a change-ku (status maatha) |
| **Bulk entry** | Oru column, motha cohort, **oru pass-la** |
| **Status dropdown** | Filter — *"withdraw aanavanga mattum kaattu"* |

> **Grade inga podunga. Status Record a change-la podunga.**
> Migudhi ellaam **thaana** maarum.
