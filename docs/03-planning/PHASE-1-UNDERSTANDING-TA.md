# Easy Cohort — Phase 1 முழு புரிதல் (தமிழ்)

> **இந்த ஆவணம் யாருக்கு:** Dinesh — design வேலையை தொடங்கும் முன், Phase 1-ல் என்ன
> செய்யப் போகிறோம் என்பதில் முழு தெளிவு பெறுவதற்கு.
>
> **தேதி:** 2026-09-03 · **நிலை:** Phase 1 flow முடிவு செய்யப்பட்டது
> *(client-ன் 12 கேள்விகளுக்கு பதில் வந்த பிறகு இறுதி செய்யப்படும்)*
>
> ஆங்கில ஆவணங்கள்: [`DESIGN-ROADMAP.md`](../../DESIGN-ROADMAP.md) ·
> [`COMPLETE-PAGE-LIST.md`](01-page-list/COMPLETE-PAGE-LIST.md) ·
> [`status.md`](../../status.md)

---

# 1. Easy Cohort — இது என்ன ஆப்?

ஒரு **community college**-ல் nursing programs நடக்கிறது. அங்கு படிக்கும்
மாணவர்கள் ஒவ்வொருவரின் பயணத்தையும் — சேர்ந்த நாளிலிருந்து, ஒவ்வொரு
semester, ஒவ்வொரு பாடம், தேர்ச்சி பெறாதவர்கள், விலகியவர்கள், திரும்ப
வந்தவர்கள், cohort மாறியவர்கள், graduation வரை — கண்காணிக்க வேண்டும்.

இன்று இது **முழுவதும் Excel-ல்** நடக்கிறது.

**Easy Cohort** = அந்த Excel வேலையை முழுவதுமாக மாற்றித் தரும் ஒரு web
application. **நான்கு உள் ஊழியர்கள்** மட்டுமே பயன்படுத்துவார்கள்.
**மாணவர்கள் இதில் login செய்ய மாட்டார்கள்.** இது LMS அல்ல.

## 1.1 யார் பயன்படுத்துவார்கள்?

| பயனர் | வேலை | எவ்வளவு பயன்படுத்துவார்? |
|---|---|---|
| **Administrative Secretaries (2 பேர்)** | தினசரி data entry — மாணவர்கள், grades, status | 🔥 **மிக அதிகம்.** இவர்களே நாள் முழுவதும் type செய்கிறார்கள் |
| **Director of Nursing Programs** | மேற்பார்வை | dashboard, reports பார்ப்பார் |
| **Associate Dean** | program நிர்வாகம் | progression, exceptions கவனிப்பார் |

> 🔴 **மிக முக்கியம்:** இந்த **இரண்டு secretaries** தான் இந்த project
> வெற்றியா தோல்வியா என்பதை முடிவு செய்கிறார்கள். Director-ம் Dean-ம்
> பெரும்பாலும் **படிக்க** மட்டுமே. எனவே **type செய்பவர்களுக்காக design
> செய்யுங்கள்**; படிப்பவர்களுக்கு தெளிவு கொடுங்கள்.

---

# 2. Client-ன் இன்றைய பிரச்சனை என்ன?

## 2.1 மிக முக்கியமான கண்டுபிடிப்பு

அவர்களின் Excel file-ல் **ஒரு cohort-க்கு ஒரு worksheet tab**. அந்த tab-ன்
பெயர் = அந்த cohort **தற்போது இருக்கும் semester-ன் பெயர்**.

```
Tab பெயர்:  "Semester 1 - PN a"
   ↓  ஒரு term முடிந்ததும், staff அந்த tab-ஐ கையால் rename செய்கிறார்கள்
Tab பெயர்:  "Semester 2 - PN a"
```

அதாவது — **cohort எந்த semester-ல் இருக்கிறது என்பது ஒரு tab-ன் பெயராக
மட்டுமே இருக்கிறது.** அது data இல்லை.

## 2.2 அதனால் வரும் விளைவுகள்

| இன்றைய நிலை | விளைவு |
|---|---|
| Cohort = ஒரு tab பெயர் | ஒவ்வொரு term-ம் கையால் rename செய்ய வேண்டும் |
| **எந்த date column-ம் இல்லை** | எப்போது என்ன நடந்தது என்று தெரியாது. நேரம் = tab பெயர் + Notes-ல் உள்ள எழுத்து மட்டும் |
| Student status = ஒரு **cell-ன் நிறம்** மட்டும் | filter செய்ய முடியாது, report எடுக்க முடியாது |
| 🔴 **திரும்ப வந்த மாணவரின் பழைய row-க்கும் புதிய row-க்கும் எந்த தொடர்பும் இல்லை** | **இதுவே data தொலைவதற்கான உண்மையான காரணம்** |
| Audit trail இல்லை | ஒரு cell-ஐ மாற்றினால், பழைய மதிப்பு **முழுவதுமாக போய்விடும்** |

## 2.3 Exceptions சிறிய விஷயம் இல்லை

**ஒவ்வொரு cohort-லும் 30–50% மாணவர்கள் exception ஆக இருக்கிறார்கள்** —
தேர்ச்சி பெறாதவர்கள், விலகியவர்கள், திரும்ப வந்தவர்கள்.

> இது edge case அல்ல. இதுவே **சாதாரண நிலை**. எனவே exceptions கையாளும்
> வேலையை main path ஆக design செய்ய வேண்டும், side path ஆக அல்ல.

## 2.4 Client-ன் 8 நிற codes (COLOR CODES)

அவர்களுக்கு ஏற்கனவே ஒரு நிற மொழி இருக்கிறது. Staff அதை சரளமாக
படிக்கிறார்கள். **அதை மாற்றக் கூடாது.**

| நிறம் | அர்த்தம் |
|---|---|
| 🔴 சிவப்பு | Nursing course-ல் தேர்ச்சி பெறவில்லை |
| 🟠 ஆரஞ்சு | Required academic course-ல் தேர்ச்சி பெறவில்லை |
| 🟡 மஞ்சள் | Withdrew (விலகினார்) |
| 🟤 வெளிர் peach | Withdrawal நடைபெறுகிறது |
| 🔵 வெளிர் நீலம் | Incomplete grade *(course அளவில், student அளவில் அல்ல)* |
| ⚫ சாம்பல் | Reinstated *(திரும்ப வந்தார் — இது நிரந்தரம்)* |
| 🟣 plum | தற்காலிகமாக opt out *(திரும்பும் term குறிப்பிட்டு)* |
| 🟢 வெளிர் பச்சை | நிரந்தரமாக opt out |

> 🔴 **மேலும் ஒரு முக்கிய கவனிப்பு:** **exceptions-க்கு மட்டுமே நிறம்.**
> சாதாரணமாக படிக்கும் மாணவர்கள் **வெள்ளையாகவே** இருக்கிறார்கள். இது
> அவர்களின் சரியான instinct — நமது design-ல் அதை அப்படியே வைக்க வேண்டும்.

---

# 3. நாம் ஏன் இதை கட்டுகிறோம்? — ஆப்பின் இதயம்

> # 🎯 **ஒரு மாணவரின் வரலாறு எப்போதும் தொலையக் கூடாது.**

இதுவே இந்த product இருப்பதற்கான காரணம். மற்ற எல்லாமே இதற்கு அடுத்தது.

நான்கு அடிப்படை மாற்றங்கள்:

| Excel-ல் இன்று | Easy Cohort-ல் |
|---|---|
| Cohort = tab பெயர் (rename செய்ய வேண்டும்) | Cohort = ஒரு **record**. Rename இல்லை. **"Advance to Semester 4" என்ற button** |
| Status = cell நிறம் | Status = **data** — filter செய்யலாம், report எடுக்கலாம் |
| Date எதுவும் இல்லை | ஒவ்வொரு மாற்றத்திற்கும் **date + காரணம் + யார் செய்தார்** |
| திரும்ப வந்த மாணவர் = 2 தொடர்பில்லாத rows | **ஒரு மாணவர், ஒரு தொடர்ச்சியான timeline** — எத்தனை cohort மாறினாலும் |

---

# 4. Phase 1 — நாம் என்ன செய்கிறோம்?

## 4.1 Phase 1-ன் நோக்கம்

> **ஒரு முழுமையான, முதல் முதல் இறுதி வரை (end-to-end) வேலை செய்யும் flow-ஐ
> முழுமையாக design செய்வது.** எல்லா feature-களையும் மேலோட்டமாக தொடுவது அல்ல.

**காரணம்:** இது **6 வார** project, மேலும் **Dinesh ஒருவர் மட்டுமே** design
செய்கிறார். 68 திரைகளை நன்றாக design செய்ய முடியாது. முயற்சித்தால் —
அகலமான, ஆழமில்லாத வேலை வரும். அதற்கு பதிலாக, client-ன் தினசரி வேலை
முழுவதும் நடக்கும் ஒரு முழு flow-ஐ சரியாக செய்வோம்.

## 4.2 Phase 1 அளவு

| | |
|---|---|
| **மொத்த திரைகள்** | **59** *(68-ல் 9 Phase 2-க்கு தள்ளப்பட்டது)* |
| **முடிந்தது** | **4** — Login, Forgot Password, Reset Password, App Shell |
| **மீதம்** | **55** |
| **Sidebar பகுதிகள்** | **7** *(8-ல் ஒன்று தள்ளப்பட்டது)* |

## 4.3 எதிர்பார்க்கும் விளைவு — client-க்கு என்ன கொடுக்கிறோம்?

> **Static mockup படங்கள் அல்ல.** **உண்மையான app போல வேலை செய்யும், click
> செய்யக்கூடிய React + Tailwind prototype.**

இது Day 1-ல் முடிவு செய்யப்பட்டது, இன்னும் மாறவில்லை:

- திரைகள் **click செய்யக்கூடியதாக** இருக்க வேண்டும், **நடந்து காட்ட** வேண்டும்
- வெறும் "அழகாக இருக்கிறது" போதாது — **நடத்தை (behaviour)** சரியாக இருக்க வேண்டும்
- ஒவ்வொரு திரையின் **எல்லா நிலைகளும்** (states) design செய்யப்பட வேண்டும் —
  empty, loading, error, read-only — வெறும் happy path அல்ல

**ஒரு திரை "முடிந்தது" என்று சொல்ல 6 நிபந்தனைகள்:**

1. Design system-ல் இருந்தே கட்டப்பட்டது — புதிய நிறம்/அளவு கண்டுபிடிக்கக் கூடாது
2. 1440px-ல் design, 1280px-ல் சரிபார்க்கப்பட்டது
3. **எல்லா states-ம்** design செய்யப்பட்டது
4. **Keyboard வேலை செய்கிறது** — focus தெரிகிறது, tab order சரி
5. **Print சரிபார்க்கப்பட்டது** (Tracker, reports, rosters-க்கு)
6. Dinesh review செய்தார்

---

# 5. முழு Application Flow — முதல் முதல் இறுதி வரை

இது **client-ன் உண்மையான ஆண்டு வேலை சுழற்சி**. இதை அவர்களின் Excel
files-ல் இருந்து நாம் கண்டுபிடித்தோம். **நமது app இதை அப்படியே பின்பற்ற
வேண்டும்** — அவர்களின் process-ஐ தேவையில்லாமல் மாற்றக் கூடாது.

```
┌──────────────────────────────────────────────────────────────────┐
│  SETUP  (ஒரு முறை)                                               │
│  Programs → semesters → courses → sites → users                  │
└────────────────────────────┬─────────────────────────────────────┘
                             ▼
┌──────────────────────────────────────────────────────────────────┐
│  INTAKE  (Fall, Spring மட்டும் — Summer இல்லை)                   │
│  Cohort உருவாக்கு → மாணவர்களை சேர்                              │
└────────────────────────────┬─────────────────────────────────────┘
                             ▼
┌──────────────────────────────────────────────────────────────────┐
│  TERM நடைபெறுகிறது                                               │
│  மாணவர்கள் active. அதிக data entry இல்லை. அமைதியான காலம்.        │
└────────────────────────────┬─────────────────────────────────────┘
                             ▼
┌──────────────────────────────────────────────────────────────────┐
│  🔥 SEMESTER முடிவு  —  முதல் உச்ச நேரம் (PEAK)                  │
│  ஒரு cohort-ன் எல்லா மாணவர்களின் grades-ஐயும் ஒரே பயணத்தில்      │
│  type செய்கிறார்கள். இது Progression Tracker-ன் வேலை.            │
└────────────────────────────┬─────────────────────────────────────┘
                             ▼
┌──────────────────────────────────────────────────────────────────┐
│  EXCEPTIONS  (30–50% மாணவர்கள்!)                                 │
│  Repeat · transfer · opt out · reinstate                          │
│  ஒவ்வொன்றுக்கும் date + காரணம். வரலாறு பாதுகாக்கப்படுகிறது.      │
└────────────────────────────┬─────────────────────────────────────┘
                             ▼
┌──────────────────────────────────────────────────────────────────┐
│  COHORT முன்னேறுகிறது                                            │
│  "Advance to next semester" button. RN 5 முறை · PN 3 முறை        │
│  (rename இல்லை — இதுவே அவர்களின் மிக மோசமான பழக்கத்தை மாற்றுகிறது)│
└────────────────────────────┬─────────────────────────────────────┘
                             ▼
┌──────────────────────────────────────────────────────────────────┐
│  GRADUATION  (May · August · December)                            │
│  🔴 on-time-ஆ, late-ஆ என்று பதிவு செய்ய வேண்டும் (ACEN-க்கு)     │
└────────────────────────────┬─────────────────────────────────────┘
                             ▼
┌──────────────────────────────────────────────────────────────────┐
│  🔥 ஆண்டு REPORTING  —  இரண்டாம் உச்ச நேரம் (PEAK)               │
│  ABN: Oct 1 – Sep 30  ·  ACEN: Jul 1 – Jun 30                    │
└──────────────────────────────────────────────────────────────────┘
```

> 🔥 **இந்த ஆப்பிற்கு இரண்டு உச்ச நேரங்கள் மட்டுமே:** semester முடிவில்
> bulk grade entry, மற்றும் ஆண்டு reporting. மற்ற நேரமெல்லாம் அமைதி.
> **உச்ச நேரங்களுக்காக design செய்யுங்கள்.**

> ✅ **Phase 1-ல் இரண்டு உச்ச நேரங்களும் உள்ளன.** நாம் தள்ளி வைத்தது
> எல்லாமே அமைதியான பகுதிகளில் இருந்து. அதனால் இந்த வெட்டு பாதுகாப்பானது.

---

# 6. Phase 1 Flow-கள் — சரியான வரிசை

Phase 1-ல் **9 flows**. இவை **sidebar வரிசையில்** இருக்கின்றன, மேலும் அது
**மாணவரின் வாழ்க்கை வரிசையிலும்** இருக்கிறது.

| # | Flow | திரைகள் | எத்தனை முறை பயன்படும் |
|---|---|---|---|
| **0** | 🔐 Authentication | 3 ✅ | ஒவ்வொரு காலையும் |
| **0** | 🧱 App Shell | 1 ✅ | எப்போதும் திரையில் |
| **1** | 1️⃣ Dashboard | 1 | ஒவ்வொரு login-ம் |
| **2** | 2️⃣ **Progression Tracker** 🔥 | 1 | **தினசரி** — term முடிவில் மிக அதிகம் |
| **3** | 3️⃣ Cohorts | 6 | வாரம் ஒருமுறை + ஒவ்வொரு term எல்லையிலும் |
| **4** | 4️⃣ Students | 4 | வாரம் ஒருமுறை |
| **5** | 6️⃣ Reports — Analytics | 8 | Term முடிவு + ஆண்டுக்கு ஒருமுறை |
| **6** | 6️⃣ Reports — ACEN | 5 | ஆண்டுக்கு ஒருமுறை |
| **7** | 6️⃣ Reports — ABN | 4 | ஆண்டுக்கு ஒருமுறை *(சட்டப்படி கட்டாயம்)* |
| **8** | 7️⃣ Setup | 8 | ஆண்டுக்கு ஒருமுறை |
| **9** | 8️⃣ Administration | 11 | அரிதாக |
| **+** | 9️⃣ Data Import & First-Run | 6 | **முதல் நாள் மட்டும்** |
| **+** | 🔍 Global Search | 1 | எல்லா திரையிலிருந்தும் |
| | **மொத்தம்** | **59** | |

## 6.1 இந்த வரிசை ஏன் சரி? — 3 விதிகள், மூன்றும் ஒத்துப்போகின்றன

**விதி 1 — அதிகம் பயன்படுவது மேலே.** மேலிருந்து கீழாக frequency
குறைந்துகொண்டே வருகிறது. அதிகம் பயன்படும் எதுவும் அரிதாக பயன்படுவதற்கு
கீழே இல்லை.

**விதி 2 — மாணவரின் வாழ்க்கையை பின்பற்றுகிறது.**

```
Dashboard    →  இன்று எல்லாம் எங்கே இருக்கிறது?
Progression  →  semester வழியாக நகரும் மாணவர்கள்
Cohorts      →  அவர்கள் பயணிக்கும் குழு
Students     →  தனி மனிதர்
Reports      →  எல்லாம் சேர்ந்து என்ன சொல்கிறது?
Setup        →  எல்லாம் நிற்கும் அடித்தளம்
Administration → யார் system-ஐ நடத்துகிறார்கள்
```

**விதி 3 — வேலை, configuration-க்கு மேலே.** 1–4 இடங்கள் **data
உருவாக்குகின்றன**. 5–7 அந்த data-வை **படிக்கின்றன**. 8–9 system-ஐ
**configure** செய்கின்றன.

> 🤔 **Setup ஏன் கீழே இருக்கிறது?** Logic-படி programs, courses **முதலில்**
> உருவாக்கப்பட வேண்டும். ஆனால் Setup **ஆண்டுக்கு ஒருமுறை** மட்டுமே
> தொடப்படுகிறது; Tracker **தினமும்**. **தினசரி tool-ல், frequency
> hierarchy-ஐ வெல்லும்.**

> 🤔 **Cohorts ஏன் Students-க்கு மேலே?** Client-ன் Excel முழுவதும்
> cohort-வாரியாக இருக்கிறது — ஒரு cohort-க்கு ஒரு worksheet. அவர்கள்
> **cohort-first** ஆக யோசிக்கிறார்கள். மேலும் Tracker cohort-scoped.
> தனி மாணவரை தேட **global search** இருக்கிறது — அது எந்த menu-வையும்
> விட வேகம்.

---

# 7. ஒவ்வொரு Flow-ம் விரிவாக

## 🔐 Flow 0a — Authentication *(3 திரைகள் · ✅ முடிந்தது)*

**நோக்கம்:** நான்கு உள் ஊழியர்களை பாதுகாப்பாக உள்ளே அனுமதிப்பது.

| # | திரை | என்ன செய்கிறது |
|---|---|---|
| 1 | **Login** ✅ | Email + password. **6 states** — idle, validation, submitting, தவறான password *(lockout-க்கு முன் எச்சரிக்கை)*, account deactivated, locked out *(உண்மையான countdown)* |
| 2 | **Forgot Password** ✅ | Email → reset link. **ஒரு email account-ல் இருக்கிறதா இல்லையா என்று ஒருபோதும் சொல்லாது** — பாதுகாப்பு |
| 3 | **Reset Password** ✅ | புதிய password + confirm, live requirement checklist, expired/invalid link states |

> **மாணவர்கள் login செய்ய மாட்டார்கள்** — அது Login திரையிலேயே எழுதப்பட்டு
> இருக்கிறது.

---

## 🧱 Flow 0b — App Shell *(1 திரை · ✅ முடிந்தது)*

**நோக்கம்:** ஒவ்வொரு திரையையும் சுற்றி இருக்கும் frame.

**என்ன செய்கிறது:**
- **Sidebar** — 7 items, ஆரம்பத்தில் collapsed *(68px)*, விரிந்தால் 248px
- **Header** — sidebar toggle · நடுவில் search *(Ctrl+K வேலை செய்கிறது)* · user menu

> 🤔 **Sidebar ஏன் ஆரம்பத்தில் collapsed?** ஏனெனில் **Tracker-க்கு
> அதிகபட்ச அகலம் தேவை** — 40+ course columns காட்ட வேண்டும். 68px chrome,
> 248px அல்ல.

---

## 1️⃣ Flow 1 — Dashboard *(1 திரை)*

**நோக்கம்:** "இன்று எல்லாம் எங்கே இருக்கிறது?" — login செய்த உடனேயே
தெரிய வேண்டும்.

**என்ன செய்கிறது:**
- **Stat cards** — மொத்த மாணவர்கள், active, delayed, reinstated, graduated, cohorts
- **Rate cards** — completion %, graduation %, retention % *(trend-உடன்)*
- **Cohort summary table** — ஒவ்வொரு cohort-க்கும்: மொத்தம், on track, delayed, exited
- 🔥 **Needs Attention queue** — காலக்கெடு நெருங்கும் incompletes, நடைபெறும்
  withdrawals, திட்டமிட்ட reinstatements, licensure data இல்லாதவை
- சமீபத்திய status changes feed

> 🔴 **ஒவ்வொரு எண்ணும் அதற்குப் பின்னால் இருக்கும் மாணவர்களுக்கு drill
> through ஆக வேண்டும்.** யாரும் சரிபார்க்க முடியாத எண்ணை யாரும்
> நம்பமாட்டார்கள்.

> ⚠️ **Design குறிப்பு:** இப்போது **structure மட்டும்** design செய்யுங்கள்.
> எண்கள் #33-க்கு பிறகு — அப்போது ஒவ்வொரு எண்ணுக்கும் உண்மையான இலக்கு
> திரை இருக்கும்.

---

## 2️⃣ Flow 2 — Progression Tracker 🔥 *(1 திரை — ஆனால் மிக முக்கியமானது)*

**நோக்கம்:** இதுவே இந்த product இருப்பதற்கான காரணம். Client-ன் முக்கிய
Excel sheet-ன் நேரடி மாற்று.

**அமைப்பு:** மாணவர்கள் = rows · பாடங்கள் = columns *(semester-வாரியாக
குழுவாக)*

```
┌────┬──────────┬─────────┬══════ SEMESTER 1 ══════╤══ SEMESTER 2 ══╤─ ... ─┬───────┐
│ ID │ Last     │ First   │ Nur.1 │ Acad.1 │ Acad.2 │ Nur.2 │ Acad.3 │  ...  │ Notes │
├────┼──────────┼─────────┼───────┼────────┼────────┼───────┼────────┼───────┼───────┤
│052 │ ...      │ ...     │   B   │   A    │   C    │       │   A    │       │  ...  │
│053 │ ...      │ ...     │   A   │   A    │   A    │   B   │   B    │       │  ...  │  ← 🔴 சிவப்பு row
└────┴──────────┴─────────┴───────┴────────┴────────┴───────┴────────┴───────┴───────┘
  ↑ இந்த 3 columns freeze ஆகும்                    course columns பக்கவாட்டில் scroll ஆகும் →
```

**கட்டாய தேவைகள்** *(அவர்களின் உண்மையான file-ல் இருந்து கண்டறியப்பட்டவை)*:

| # | தேவை | ஏன் |
|---|---|---|
| 1 | **ஒரு நேரத்தில் ஒரு cohort** *(dropdown-ல் தேர்வு)* | Excel-ல் ஒரு tab = ஒரு cohort |
| 2 | **முழு program அகலம்** காட்ட வேண்டும் *(5 அல்லது 3 semesters)* | இன்று அவர்கள் பார்ப்பது அதுவே |
| 3 | **Identity columns freeze** *(ID, Last, First)* | பக்கவாட்டில் scroll செய்யும்போது தெரிய வேண்டும் |
| 4 | **Nursing vs Academic columns வேறுபட்டு தெரிய வேண்டும்** | அவை **வேறு விதமாக** தேர்ச்சி பெறாமல் போகின்றன (🔴 vs 🟠) |
| 5 | 🔴 **ஒருபோதும் வரிசையை கட்டாயப்படுத்தக் கூடாது** | **Academic courses வரிசையில்லாமல்** எடுக்கப்படுகின்றன. "Future" column-ஐ grey out செய்யக் கூடாது |
| 6 | 🔥 **Bulk entry-க்காக கட்டப்பட வேண்டும்** | Keyboard-ல் ஒரு column முழுவதும் கீழே இறங்கி type செய்ய வேண்டும் |
| 7 | **Row-level status dropdown** *(row-ஐ நிறமாக்கும்)* | அவர்களின் மனநிலைக்கு சரியாக பொருந்தும் |
| 8 | **Notes column வலது ஓரத்தில் pin** | இன்று அப்படியே இருக்கிறது |
| 9 | **Status legend தெரிய வேண்டும்** | அவர்களின் COLOR CODES tab போல |
| 10 | **Unsaved-changes recovery** | 🔴 Session போய்விட்டால் பாதி type செய்த cohort தொலையக் கூடாது |

> 🔴 **அளவுகோல்:** *"ஒரு secretary இதற்குப் பக்கத்தில் Excel-ஐ திறந்து
> வைத்திருந்தால், நாம் தோற்றுவிட்டோம்."*

> 🔥 **Tracker-ல் இந்த product-ன் முழு visual vocabulary உருவாகிறது** —
> table density, cell states, inline editing, 8 நிறங்கள் இடத்தில்,
> drawer pattern, keyboard affordances. **இதை 20 திரைகள் கடன் வாங்கும்.**
> தாமதமாக design செய்தால், 20 திரைகளையும் திரும்ப செய்ய வேண்டும்.

---

## 3️⃣ Flow 3 — Cohorts *(6 திரைகள்)*

**நோக்கம்:** Cohort = மாணவர்கள் ஒன்றாக பயணிக்கும் குழு. Client
cohort-first ஆக யோசிக்கிறார்கள்.

**Cohort அடையாளம் = எதிர்பார்க்கும் graduation மாதம்/ஆண்டு**
*(எ.கா. `0825` = August 2025)*. இது **அவர்களின் சொந்த வழக்கம்**, மேலும்
term-கள் மாறினாலும் **நிலையாக** இருக்கும்.

| # | திரை | என்ன செய்கிறது |
|---|---|---|
| 9 | **Cohorts List** | எல்லா cohorts-ம். `0825`, `1224` என்ற அடையாளத்தில் |
| 10 | **Cohort Detail** *(tabs)* | Overview · Roster · Progress by semester. 🔴 Roster-ல் **அசல் உறுப்பினர்களையும் திரும்ப வந்து சேர்ந்தவர்களையும் வேறுபடுத்த வேண்டும்** — ACEN formula-க்கு இது **நிரந்தரமாக** தேவை |
| 11 | **Create / Edit Cohort** | Census-date headcount உட்பட |
| 12 | 🔥 **Advance Cohort to Next Semester** | **அவர்களின் worksheet-rename சடங்கை மாற்றும் button** |
| 13 | **Graduate Cohort** | 🔴 **on-time-ஆ late-ஆ பதிவு செய்கிறது** — ACEN-க்கு தேவை, பின்னால் கண்டுபிடிக்க முடியாது |
| 14 | **Add Students to Cohort** *(drawer)* | அசல் intake ஆகவோ, அல்லது நடுவில் திரும்ப வந்தவராகவோ |

---

## 4️⃣ Flow 4 — Students *(4 திரைகள்)*

**நோக்கம்:** தனி மாணவரின் முழு பயணம். **"வரலாறு தொலையக் கூடாது"
என்பதற்கான உணர்வுபூர்வமான இதயம் இங்கே.**

| # | திரை | என்ன செய்கிறது |
|---|---|---|
| 15 | **Students List** | அடர்த்தியான, sort/filter செய்யக்கூடிய list |
| 16 | 🔥 **Student Profile** *(tabs)* | Overview · Course & grades *(🔴 **repeat attempts பக்கத்தில் பக்கம்**)* · **Timeline & cohort history** |
| 17 | **Add / Edit Student** | |
| 18 | 🔥 **Status Change Drawer** *(12 நிகழ்வுகள், ஒரே அமைப்பு)* | **யார் · என்ன · effective date · காரணம் · impact preview**. Exceptions 30–50% என்பதால் **இது main event** |

> 🔴 **#16-ன் Timeline இப்போது வரலாறு தெரியும் ஒரே இடம்** — Audit Log
> திரை Phase 2-க்கு தள்ளப்பட்டதால்.

---

## 6️⃣ Flow 5 — Reports: Analytics *(8 திரைகள்)*

**நோக்கம்:** Client-ன் கையால் பராமரிக்கும் **Program Data Excel**-ஐ
முழுவதுமாக மாற்றுவது.

> 🔴 **ஆளும் விதி: ஒவ்வொரு எண்ணும் கணக்கிடப்பட வேண்டும், ஒருபோதும்
> type செய்யக் கூடாது.** மூன்று term sheets-ல் **இரண்டில்** அவர்களின்
> கையால் போட்ட totals **சரியாக கூடவில்லை**.

| # | திரை | என்ன செய்கிறது |
|---|---|---|
| 26 | **Reports Home** | |
| 27 | **Term Progression Report** | Free-text notes-க்கு பதிலாக **கட்டமைக்கப்பட்ட காரண breakdown** |
| 28 | **Cohort Completion Report** | ACEN-ன் வரையறை — **on-time**, census-date intake-க்கு எதிராக |
| 29 | **Graduation Rates Report** | Aggregated + disaggregated |
| 30 | **Retention & Progression Report** | |
| 31 | **Attrition & Exit Reasons Report** | |
| 32 | 🔥 **Enrolment As-At-Date Report** | **எந்த கடந்த நாளிலும்** headcount — இரண்டு regulators **மூன்று வேறு நேரங்களில்** எண்ணுகிறார்கள் |
| 33 | **Report Filters & Export** | ↩️ **இங்கே #7-க்கு திரும்ப வர வேண்டும்** — Dashboard எண்கள் pass |

---

## 6️⃣ Flow 6 — Reports: ACEN *(5 திரைகள்)*

**நோக்கம்:** ACEN accreditation report. **Jul 1 – Jun 30**.
ACEN **formula-வை நிர்ணயிக்கிறது** — completion **on-time** ஆக இருக்க
வேண்டும், census date-ல் இருந்து.

| # | திரை | என்ன செய்கிறது |
|---|---|---|
| 34 | **ACEN Reports List** | |
| 35 | **ACEN Report Builder** | ஒவ்வொரு field-ம் **அதன் சொந்த period** + **அதன் source**-உடன் label செய்யப்படும் *(computed / configured / external / entered)* |
| 36 | **Field Source & Trace** *(drawer)* | ஒரு எண்ணை click செய்தால், **அதற்குப் பின்னால் உள்ள மாணவர்கள்** தெரிவார்கள். இதுவே report-ஐ **defensible** ஆக்குகிறது |
| 37 | **ACEN Preview & Print** | |
| 38 | **ACEN Submitted Archive** | **சமர்ப்பித்தது சரியாக என்ன என்பதற்கான மாற்ற முடியாத பதிவு** |

---

## 6️⃣ Flow 7 — Reports: ABN *(4 திரைகள்)*

**நோக்கம்:** Alabama Board of Nursing report. **சட்டப்படி கட்டாயம்.**
**Oct 1 – Sep 30**, அறிவிப்பு வந்த **30 நாட்களுக்குள்**.

> 🔴 **மிக முக்கியமான design முடிவு:** ABN report **அவர்களின் சொந்த web
> portal-ல்** module-வாரியாக type செய்யப்படுகிறது, சமர்ப்பித்த பிறகு
> **மாற்ற முடியாது**. எனவே நாம் **PDF உருவாக்கவில்லை**. நாம்
> **portal-ன் அதே 17-module வரிசையை பிரதிபலிக்கும், copy செய்யத் தயாரான
> worksheet** உருவாக்குகிறோம் — ஒவ்வொரு மதிப்பும் முன்பே கணக்கிடப்பட்டு
> validate செய்யப்பட்டு.

| # | திரை | என்ன செய்கிறது |
|---|---|---|
| 39 | **ABN Reports List** | |
| 40 | **ABN Module Navigator** | 17 modules, portal வரிசையில். இந்த flow-ன் முதுகெலும்பு |
| 41 | 🔑 **ABN Module Screens** *(×17)* | **ஒரே pattern-ஐ design செய்து, 17 முறை பயன்படுத்துங்கள்** — *Carry-Forward Annual Form*: கடந்த ஆண்டை முன்பே நிரப்பு → உறுதி செய் அல்லது திருத்து → completeness காட்டு |
| 42 | **ABN Preview & Submission Record** | |

> ⚠️ **Dinesh-க்கு எச்சரிக்கை:** #41 தான் இந்த project-ன் **மிகப்பெரிய
> ஒற்றை பகுதி**. **"ஒரே pattern, 17 முறை"** என்ற ஒழுக்கத்தை கடைபிடிக்க
> வேண்டும் — இல்லையென்றால் இது மீதமுள்ள வாரங்களை விழுங்கிவிடும்.

---

## 7️⃣ Flow 8 — Setup *(8 திரைகள்)*

**நோக்கம்:** Programs, courses, sites. **மற்ற எல்லாமே இவை சரியாக
இருப்பதைச் சார்ந்தது.**

| # | திரை | என்ன செய்கிறது |
|---|---|---|
| 43 | **Programs List** | Client-ன் சொற்கள்: **RN · PN · Transition** |
| 44 | **Program Detail** | `1plus1` programs-க்கான **PN exit point** உட்பட |
| 45 | **Add / Edit Program** | |
| 46 | **Semester Requirements Editor** *(drawer)* | Nursing vs required academic **தனித்தனியாக**. 🔴 **மேலும் #52-ன் fields-ஐ இது எடுத்துக்கொள்கிறது:** semester-க்கு **census date** + first day of classes |
| 47 | **Course Catalogue** | ⏳ உள்ளடக்கம் client Q4-ஐ சார்ந்தது |
| 48 | **Add / Edit Course** | Fields = **ABN கட்டாயப்படுத்தும் பட்டியல்** — number, title, credit, theory hours, lab hours, **sim hours, direct patient hours, observation hours**, description |
| 49 | **Sites List** | **Martin · Bibb**. ஒவ்வொரு site-ன் மாணவர் எண்ணிக்கை கணக்கிடப்படும் |
| 50 | **Add / Edit Site** | ABN-க்கு name, address, administrator தேவை |

> 🤔 **`1plus1` program model:** RN-ல் **semester 3 முடிவில் ஒரு PN exit
> point** இருக்கிறது. "Embedded PN" என்பதன் அர்த்தம் இதுவே.

---

## 8️⃣ Flow 9 — Administration *(11 திரைகள்)*

**நோக்கம்:** யார் system-ஐ பயன்படுத்துகிறார்கள், மற்றும் system-ன்
அமைப்புகள்.

| # | திரை | என்ன செய்கிறது |
|---|---|---|
| 53 | **Users List** | |
| 54 | **Invite / Add User** | ⏸️ *(#4 தள்ளப்பட்டதால், அழைக்கப்பட்டவர் #2 → #3 வழியாக password அமைப்பார்)* |
| 55 | **Edit User & Role** | ⏳ Permission model client Q9-ஐ சார்ந்தது |
| 56 | **Deactivate User** | Access-ஐ நிறுத்தும், **ஆனால் அவர்களின் வரலாற்றை audit trail-ல் வைத்திருக்கும்** |
| 57 | **My Profile** | |
| 58 | **Settings Home** | |
| 59 | **Institution Profile** | **NCLEX program codes** உட்பட — ABN portal-ன் அடையாளம் |
| 60 | 🔥 **Statuses & Colours** | இங்கே edit செய்தால் **முழு app முழுவதும், Tracker grid உட்பட** பரவும். White-label lever-ம் இதுவே |
| 61 | **ELA Targets** | ஒருமுறை configure, ஆண்டுதோறும் type செய்யத் தேவையில்லை |
| 62 | **Completion Rules** | Advertised length + census rule. ⏳ மதிப்புகள் client Q12–13-ல் இருந்து |
| 64 | **Data Export** | **பதிவுகள் system-ல் சிக்கிக் கொள்ளாமல் இருக்க** |

---

## 9️⃣ Flow + — Data Import & First-Run *(6 திரைகள்)*

**நோக்கம்:** முதல் நாளில் college-ன் **தற்போதைய நிலை** எப்படி உள்ளே
வருகிறது. ⏳ **இந்த முழு பகுதியும் client Q8-ஐ சார்ந்தது.**

| # | திரை | என்ன செய்கிறது |
|---|---|---|
| 66 | **First-Run Setup Checklist** | நான்கு ஊழியர்கள், IT department இல்லை — **empty state எங்கேயாவது வழிநடத்த வேண்டும்** |
| 67 | **Import Wizard — Upload & Scope** | |
| 68 | **Column Mapping** | அவர்களின் sheets-ல் ஏற்கனவே ID, names, course columns, Notes இருக்கிறது — பெரும்பாலும் தானாக பொருந்தும் |
| 69 | 🔥 **Validation & Conflict Resolution** | **இந்த பகுதியில் மிக முக்கியமான திரை.** திரும்ப வந்த ஒரு மாணவர் = இரண்டு worksheets-ல் இரண்டு தொடர்பில்லாத rows. அவர்கள் **இரண்டு மாணவர்களாக** import ஆனால், **நாம் இருப்பதற்கான காரணமான bug-ஐ, நமது சொந்த database-ல், முதல் நாளிலேயே திரும்ப உருவாக்கிவிட்டோம்** |
| 70 | **Preview & Commit** | உறுதி செய்யும் வரை எதுவும் எழுதப்படாது |
| 71 | **Import History & Rollback** | மூன்றாம் நாள் கண்டுபிடிக்கும் ஒரு தவறான import-ஐ, 200 மாணவர்களை கையால் delete செய்யாமல் திரும்ப எடுக்க வேண்டும் |

---

## 🔍 Global Search *(1 திரை)*

எந்த திரையிலிருந்தும் அணுகலாம். **ஒரு மாணவரை பெயரால் கண்டுபிடிப்பது
இந்த ஆப்பில் மிக அதிகமாக செய்யப்படும் ஒற்றை செயல்.**

---

# 8. Flow-கள் எப்படி இணைகின்றன?

```
                        🔐 Login  (1,2,3)
                             │
                             ▼
                     🧱 App Shell  (6)
                    ┌────────┴────────┐
                    │  sidebar + header │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────────┐
        │                    │                        │
        ▼                    ▼                        ▼
  1️⃣ Dashboard (7)   2️⃣ Tracker (8) 🔥        7️⃣ Setup (43-50)
        │                    │                        │
        │ எண்ணை click         │ cohort தேர்வு           │ இங்கே உருவானது
        │ செய்தால் drill       │                        │ எல்லாவற்றுக்கும்
        │ through             │                        │ அடித்தளம்
        ▼                    ▼                        │
  ┌─────────────────────────────────────┐             │
  │  3️⃣ Cohorts (9-14)                  │◄────────────┘
  │  ┌───────────────────────────────┐  │   program, courses,
  │  │ 9  List                       │  │   semesters, sites
  │  │ 10 Detail (roster, progress)  │  │
  │  │ 11 Create/Edit                │  │
  │  │ 12 Advance to next semester ──┼──┼──► Tracker-ன் columns மாறும்
  │  │ 13 Graduate  🔴 on-time/late  │  │
  │  │ 14 Add students ──────────────┼──┼──► Tracker-ன் rows வரும்
  │  └───────────────────────────────┘  │
  └───────────────┬─────────────────────┘
                  │  ஒரு மாணவரை click
                  ▼
  ┌─────────────────────────────────────┐
  │  4️⃣ Students (15-18)                │
  │  ┌───────────────────────────────┐  │
  │  │ 15 List                       │  │
  │  │ 16 Profile (timeline) 🔥      │◄─┼── Tracker-ல் ஒரு பெயரை click
  │  │ 17 Add/Edit                   │  │
  │  │ 18 Status Change Drawer  🔥   │◄─┼── Tracker-ல் status மாற்றினால்
  │  └───────────────────────────────┘  │   இதே drawer திறக்கும்
  └───────────────┬─────────────────────┘
                  │
                  │  எல்லா data-வும் மேலே இருந்து வருகிறது
                  ▼
  ┌─────────────────────────────────────────────────────┐
  │  6️⃣ Reports  (26-42)                                │
  │  Analytics (26-33) → ACEN (34-38) → ABN (39-42)     │
  │  🔴 ஒவ்வொரு எண்ணும் கணக்கிடப்பட்டது, type செய்யப்படவில்லை │
  └─────────────────────────────────────────────────────┘

  8️⃣ Administration (53-64)  ── system-ஐ நடத்துகிறது, தனியாக
  9️⃣ Data Import (66-71)     ── முதல் நாள் மட்டும், ஒருமுறை
  🔍 Global Search           ── எல்லா திரையிலிருந்தும்
```

## 8.1 மிக முக்கியமான இணைப்புகள்

| இணைப்பு | ஏன் முக்கியம் |
|---|---|
| **Setup → Cohorts → Tracker** | Setup-ல் program + courses உருவாகிறது → Cohort அதை பயன்படுத்தி semesters + course list அமைக்கிறது → Tracker அந்த course-களை **columns** ஆக காட்டுகிறது |
| **#14 Add Students → Tracker rows** | Cohort-ல் சேர்க்கும் மாணவர்கள் = Tracker-ன் rows |
| **#12 Advance → Tracker highlight மாறும்** | Cohort semester 3-ல் இருந்து 4-க்கு நகர்ந்தால், Tracker அதை பிரதிபலிக்க வேண்டும் |
| 🔥 **Tracker ↔ #18 Status Drawer** | Tracker-ல் ஒரு row-ன் status-ஐ மாற்றினால் **இதே drawer** திறக்கும். ஒரே component, இரண்டு இடங்கள் |
| 🔥 **Tracker → #16 Student Profile** | Tracker-ல் ஒரு பெயரை click செய்தால், அந்த மாணவரின் முழு timeline |
| **எல்லாம் → Reports** | Reports எதையும் உருவாக்குவதில்லை. மேலே உள்ள எல்லாவற்றையும் **படிக்கிறது** |
| **Dashboard → எல்லாம்** | Dashboard-ன் ஒவ்வொரு எண்ணும் அதற்குப் பின்னால் உள்ள மாணவர்களுக்கு **drill through** |

---

# 9. Design வரிசை — எந்த திரையை எப்போது?

| வரிசை | திரை | நிலை | குறிப்பு |
|---|---|---|---|
| 1 | #1, #2, #3 Authentication | ✅ | முடிந்தது |
| 2 | #6 App Shell | ✅ | முடிந்தது |
| **3** | **#7 Dashboard** | ⬜ **அடுத்தது** | **Structure மட்டும்** — எண்கள் #33-க்கு பிறகு |
| **4** | **#8 Progression Tracker** 🔥 | ⬜ | ⏳ **Client Q1–Q4 பதில் வந்த பிறகு.** இங்கே visual vocabulary உருவாகிறது |
| 5 | #9–14 Cohorts | ⬜ | Tracker-ன் patterns-ஐ பயன்படுத்தும் |
| 6 | #15–18 Students | ⬜ | |
| 7 | #43–50 Setup | ⬜ | |
| 8 | #26–33 Reports Analytics | ⬜ | ↩️ இங்கே #7-க்கு திரும்பி எண்கள் pass |
| 9 | #34–42 Reports ACEN + ABN | ⬜ | ⚠️ #41 — ஒரே pattern, 17 முறை |
| 10 | #53–64 Administration | ⬜ | |
| 11 | #66–71 Data Import | ⬜ | ⏳ Client Q8-ஐ சார்ந்தது |
| 12 | Global Search | ⬜ | |

> 🔴 **#8-ஐ Q1–Q4 பதில் வரும் வரை design செய்யாதீர்கள்.** அந்த நான்கு
> கேள்விகளும் Tracker-ன் cell-ல் என்ன இருக்கும் என்பதை தீர்மானிக்கின்றன.
> மற்ற எல்லாவற்றையும் இன்றே design செய்யலாம்.

---

# 10. Phase 2-க்கு தள்ளப்பட்டவை *(9 திரைகள்)*

**மறைக்கப்பட்டது, ரத்து செய்யப்படவில்லை.** திரை எண்கள் **மாற்றப்படவில்லை**,
எனவே ~115 cross-references எல்லாம் இன்னும் சரியாக இருக்கும்.

| தள்ளியது | திரைகள் | ஏன் பாதுகாப்பானது |
|---|---|---|
| **Graduates & Outcomes** | #19–24 | **Client இதை இன்று செய்யவில்லை** — அவர்களின் workbook-ல் licensure fields **காலியாக** இருக்கின்றன. #23 நமது சொந்த plan-லேயே *"எந்த client file-ம் இதை ஆதரிக்கவில்லை"* என்று குறிக்கப்பட்டது. PM-ன் schema-ல் இதற்கு **எந்த table-ம் இல்லை** |
| **Academic Terms** | #51, #52 | Cohorts-ல் சேர்க்கப்பட்டது. PM-ன் schema-ல் **institution-wide terms table இல்லை** |
| **Audit Log** | #65 | **ஒருபோதும் client-ன் தேவை இல்லை** — நமது சொந்த ஆவணமே *"we assume yes"* என்று சொல்கிறது. வரலாறு தெரிய #16-ன் timeline இருக்கிறது |

**மேலும் நீக்கப்பட்டவை:** header-ன் term chip *(schema-ல் global terms
table இல்லை)*, notification bell *(page list-ன் சொந்த விதியை மீட்டது)*.

---

# 11. 🔴 வெட்டை தாண்டி உயிர் பிழைக்க வேண்டிய 3 தேவைகள்

**ஒரு திரையை மறைப்பது இலவசம். ஒரு தேவையை கைவிடுவது இல்லை.** இந்த
மூன்றும் **பின்னால் திரும்ப உருவாக்க முடியாத** ஒன்றை பிடிக்கின்றன.

| # | தேவை | இப்போது எங்கே |
|---|---|---|
| **1** | **திருத்தப்பட்ட grade, பழையதை அழிக்கக் கூடாது.** Client ஆவணம்: *"audit trail must handle a corrected grade without erasing the original"*. நமது page list: *"repeat attempts side by side rather than overwriting"* | Backend spec + **#8** Tracker cell + **#16** grades tab. ⚠️ PM-ன் `STUDENTCOURSEGRADES` இப்போது **overwrite** செய்கிறது — அவரிடம் தெரிவிக்கப்பட்டது |
| **2** | **`census_date` + first day of classes சேமிக்கப்பட வேண்டும்.** *"இவை உண்மையான data ஆக இல்லாமல், எந்த regulatory எண்ணையும் மீண்டும் உருவாக்கவோ, நியாயப்படுத்தவோ முடியாது"* | **#46** Semester Requirements Editor-க்கு நகர்கிறது |
| **3** | **On-time vs late graduation, graduation நடக்கும் அந்த நேரத்திலேயே** பதிவு செய்யப்பட வேண்டும். ACEN-க்கு தேவை, பின்னால் கணக்கிட முடியாது | **#13** Graduate Cohort — இது Cohorts-ல் இருக்கிறது |

---

# 12. இன்னும் பதில் வராத கேள்விகள்

## 12.1 Client-க்கு 12 கேள்விகள் *(இன்று அனுப்பப்படுகிறது)*

| கேள்வி | எந்த திரையை பாதிக்கும் |
|---|---|
| Q1 — percentage-ஆ letter grade-ஆ? Fail-ஆனால் என்ன type செய்வார்கள்? | 🔴 **#8** |
| Q2 — asterisk `*`-ன் அர்த்தம் என்ன? | 🔴 **#8** |
| Q3 — course repeat செய்தால் பழைய grade-ஐ மாற்றுவார்களா, இரண்டையும் வைப்பார்களா? | 🔴 **#8, #16** |
| Q4 — RN, PN, Transition-ன் course list | 🔴 **#8, #47, #48** |
| Q5 — PN a / PN b = Martin / Bibb sites? | #49 |
| Q6 — Withdrew vs Opted Out வேறுபாடு | #18 |
| Q7 — reinstatement testing எப்படி வேலை செய்கிறது? | #18 |
| Q8 — தற்போதைய spreadsheets import செய்ய வேண்டுமா? | #66–71 |
| Q9 — permissions, யார் எந்த திரையில் land ஆவார்கள்? | #55, #7 |
| Q10 — graduate employment follow-up இன்று நடக்கிறதா? | *(Phase 2)* |
| Q11 — முழு ABN report-ஆ, student modules மட்டுமா? | #41 |
| Q12 — Transition 2-ஆ 3-ஆ semesters? | #62 |

## 12.2 PM-க்கு ஒரு கேள்வி

> ❓ **`cohort_status` மற்றும் `course_status` enum-களின் அனுமதிக்கப்பட்ட
> மதிப்புகள் என்ன?**
>
> Client-ன் **8 நிற codes** `cohort_status`-ல் பொருந்த வேண்டும், ஆனால்
> diagram-ல் enum மதிப்புகள் காட்டப்படவில்லை. **#8-ல் நமக்கு ஆச்சரியம்
> கொடுக்கக்கூடிய ஒரே விஷயம் இதுவே.**

## 12.3 நாமே கவனிக்க வேண்டியவை

| விஷயம் | எங்கே |
|---|---|
| `DEMO_ALWAYS_SUCCEEDS = true` — endpoint இணைக்கும் முன் `false` ஆக வேண்டும் | `LoginPage.jsx:63` |
| Unsplash profile photo — client-க்கு காட்டும் முன் மாற்ற வேண்டும் | `ProfilePhoto.jsx` |
| College-ன் உண்மையான பெயர் — இன்னும் தெரியவில்லை | `institution.js` |
| `MIN_LENGTH = 6` — college-ன் IT policy தேவை | `ResetPasswordPage.jsx:43` |

---

# 13. சுருக்கம் — 10 வாக்கியங்களில்

1. **Easy Cohort** = ஒரு nursing college-ன் Excel வேலையை மாற்றும் web app,
   **4 உள் ஊழியர்களுக்கு** மட்டும். மாணவர்கள் login செய்ய மாட்டார்கள்.
2. அவர்களின் இன்றைய பிரச்சனை — **cohort ஒரு tab பெயராக மட்டுமே இருக்கிறது**,
   date எதுவும் இல்லை, status வெறும் நிறம், மேலும் **திரும்ப வந்த மாணவரின்
   பழைய row-க்கும் புதிய row-க்கும் தொடர்பே இல்லை**.
3. இந்த product-ன் இதயம் — **ஒரு மாணவரின் வரலாறு எப்போதும் தொலையக் கூடாது.**
4. **Phase 1 = 59 திரைகள்**, ஒரு முழுமையான end-to-end flow. 4 முடிந்தது,
   55 மீதம்.
5. நாம் கொடுப்பது **static mockup அல்ல** — **உண்மையான app போல வேலை செய்யும்
   clickable React prototype**, எல்லா states-உடன்.
6. Client-ன் ஆண்டு சுழற்சி: **Setup → Intake → Term → 🔥 Semester முடிவு
   (bulk grades) → Exceptions → Advance → Graduation → 🔥 ஆண்டு Reporting**.
   நமது flow இதை **படிப்படியாக பொருந்துகிறது**.
7. **இரண்டு உச்ச நேரங்கள்** மட்டுமே — bulk grade entry, ஆண்டு reporting.
   **Phase 1-ல் இரண்டும் உள்ளன.**
8. 🔥 **Progression Tracker (#8)** தான் மிக முக்கியமான திரை. இதில் இந்த
   product-ன் **முழு visual vocabulary உருவாகிறது**; 20 திரைகள் இதை
   கடன் வாங்கும்.
9. **Exceptions 30–50%** — அவை edge case அல்ல, சாதாரண நிலை. எனவே
   **#18 Status Change Drawer** main event.
10. **அடுத்த வேலை:** இன்று **#7 Dashboard structure**. நாளை client பதில்
    வந்ததும் **#8 Tracker**. அதன் பிறகு Cohorts → Students → Setup →
    Reports.

---

## தொடர்புடைய ஆவணங்கள்

| ஆவணம் | என்ன இருக்கிறது |
|---|---|
| [`DESIGN-ROADMAP.md`](../../DESIGN-ROADMAP.md) | 🗺️ 59 திரைகள் வரிசையில் + Phase 1 scope முடிவு |
| [`status.md`](../../status.md) | எங்கே நிற்கிறோம், அடுத்து என்ன |
| [`02-design-system/DESIGN-SYSTEM.md`](02-design-system/DESIGN-SYSTEM.md) | 🎨 எல்லா நிறம், அளவு, token |
| [`01-page-list/QUICK-SCREEN-LIST.md`](01-page-list/QUICK-SCREEN-LIST.md) | ஒவ்வொரு திரையின் உள்ளே என்ன |
| [`01-page-list/COMPLETE-PAGE-LIST.md`](01-page-list/COMPLETE-PAGE-LIST.md) | 17 flows, விரிவான விளக்கம் |
| [`../02-understanding/COMPLETE-PROJECT-UNDERSTANDING.md`](../02-understanding/COMPLETE-PROJECT-UNDERSTANDING.md) | ⭐ முழு project புரிதல் (v2) |
| [`../04-client-docs/`](../04-client-docs/) | Client-ன் உண்மையான files + ஒவ்வொன்றின் புரிதல் |
| [`../06-client-questions/ENGLISH-QUESTIONS.md`](../06-client-questions/ENGLISH-QUESTIONS.md) | 12 கேள்விகள் |
