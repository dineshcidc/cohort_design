# 📖 05 — Pages Explanation

**Oru screen design mudinjadhukku appuram, adhoda full explanation inga varum.**

Idhu design *plan* illa — adhu [`02-planning/`](../02-planning/)-la irukku. Idhu **design pannitta pinnadi ezhudhura reference**: enna build pannom, yen, antha data enga irundhu varudhu, and PM/developer-ku enna dependency irukku.

## Yen indha folder venum

Rendu vaaram kazhichu yaaraavadhu kekkalaam:

> *"Indha section yen Dashboard-la irukku?"*
> *"Indha data enga irundhu varudhu?"*
> *"Endha menu / module idha kudukkudhu?"*
> *"Indha number-a developer eppadi compute panradhu?"*

Andha nேrathula thirumba analyse pannaama, andha screen-oda file-a open panni **neradiyaa badhil** solla mudiyanum. Adhukku thaan.

## Ovvoru file-lum enna irukkum

| | |
|---|---|
| Ovvoru section-um — **enna, yen, enna data, enga irundhu, admin enna panna mudiyum** | |
| **Design decisions** — yen ippadi, and yen **innoru vazhi** velaikku aagala | |
| **Naama deliberate-a serkkaadhadhu** — and yen | |
| **🔴 Open Questions / PM & Schema Dependencies** — kadaisi section-la, epavum | |

Kadaisi section thaan mikka mukkiyam. Design correct-a irundhaalum, PM-oda DB schema-la field illaati andha figure compute aagaadhu — andha **rendu vishayathaiyum thani thaniyaa** vechukkanum.

## Screens

| # | Screen | File | Status |
|---|---|---|---|
| 7 | **Dashboard** | [`Dashboard/DASHBOARD.md`](Dashboard/DASHBOARD.md) | ✅ Ezhudhi mudichaachu — 2026-09-04 |
| **8** | **Progression Tracker** 🔥 | 🔥 [`Progression-Tracker/PROGRESSION-TRACKER.md`](Progression-Tracker/PROGRESSION-TRACKER.md) 🆕 + 📚 [`Courses/COURSES.md`](Courses/COURSES.md) | ✅ **BUILD AACHU 2026-09-09.** TR1–TR6 + TR8 + print. `#/tracker`. Antha file-la §1–8 *"idhu enna"*, §9 **build log**. 🔴 Rendu defect kandupidichadhu — **Mobility cohort-ku 14 column** vandhadhu (11 varanum) and **prerequisite column-e illa**. Munnadi: **Edhuvume block pannala** — course list 2026-09-08, kadaisi aaru client kelvi 2026-09-09. Grid **14 column** (RN), 40+ illa. ⚠️ Antha pudhu file **"idhu enna, yen irukku"** nu mattum sollum — **design illa, page list illa**. Adhu adutha step |
| 9–14 | **Cohorts** | [`Cohorts/COHORTS.md`](Cohorts/COHORTS.md) + 🎓 [`06-Dinesh-Explantion/Cohorts/`](../06-Dinesh-Explantion/Cohorts/) | ✅ **Aaru screen-um build aachu — 2026-09-07.** D1–D4 decide aachu · build log irukku · ✅ #10-oda Progress tab-um mudinjadhu 2026-09-08 |
| 15–18 | **Students** | [`Students/STUDENTS.md`](Students/STUDENTS.md) | ✅ **MUZHUSAA MUDINJUDUCHU 2026-09-08.** #15 list · #16 profile (3 tab) · #17 add/edit (page) · #18 status change (**page**, 4/8 split). S1–S6 ellaam decide aachu |
| 43–50 | **Setup** ⚙️ *(Programs · Course catalogue · Sites)* | [`Setup/PROGRAMS.md`](Setup/PROGRAMS.md) 🆕 | 🎤 **Purinjukkura file — 2026-09-11.** Design illa, page list illa. *"Indha menu enna, yen, yaaru use panuvaanga, and munnadi mudinja naalu menu-kkooda eppadi sேrudhu."* 🔑 Mudivu: **Setup MELE irukku** — antha naalu menu Setup-ku onnum kudukkala, **Setup thaan avangalukku kudukkudhu**. Ippo `terms.js`/`courses.js`-la hard-code aagirukkura value-ye Setup **record-aa** aakkum. Adutha step: page list flow |

> **Rule:** design maarina, **indha file-um andha naale maathanum.** Illaati rendu naal kazhichu indha document poi sollum — adhu document-e illaadha nilaimai-ya vida mosam.

## ⚠️ Oru vittiyaasam — Cohorts (`COHORTS.md`)

Melе irukkura rule *"design pannitta pinnadi ezhudhu"* nu solludhu. **Cohorts
adhukku விதிவிலக்கு**, and adhukku kaaranam irukku:

Cohorts-la **aaru screen** irukku, and adhula **moonu (#12 Advance · #13
Graduate · #14 Add)** cohort-oda **ella student-oda record-aiyum onnaa maathura**
transition. Antha moonu, oru **lifecycle**-a serndhu உருvaakkudhu — so oru
screen-a thaniyaa design panna mudiyaadhu; flow-a mudhalla mudikkanum.

So `COHORTS.md` **rendu velai** seiyum:

| Eppo | Adhu enna |
|---|---|
| **Ippo** (design-ku munnadi) | Flow **contract** — lifecycle, aaru page-oda purpose, design order, and settle aana vishayangal |
| **Design nadakkura podhu** | Ovvoru screen mudinjadhum andha section `✅ Designed`-aa maari, real component + data details nirambum — appo idhu `DASHBOARD.md` pola full reference aagidum |

**Idhu indha folder-oda pudhu default illa.** Oru module-la **bulk-write
transitions** irundhaa mattum ippadi — normal screens-ku pazhaya rule-e.

## 🎓 Explain file-gal — vera folder, vera velai

**2026-09-08-la [`docs/06-Dinesh-Explantion/`](../06-Dinesh-Explantion/)-ku
move pannaachu.** Munnadi `Cohorts/`-la `COHORTS.md` pakkathula irundhadhu.

Yen thani folder: **rendu vera reader.**

| Folder | Yaaruku | Enna |
|---|---|---|
| **`05-pages-explanation/`** *(idhu)* | **PM / developer** | Schema dependency, decision rationale, build log |
| **`06-Dinesh-Explantion/`** | **Dinesh** | Dev team kekkura kelvi-kku badhil solla. **Chinna step, periya paragraph illa**, Tanglish-la |

`06`-la ippo moonu file, ellaam `Cohorts/`-la:

| File | Enna cover pannudhu |
|---|---|
| [`DineshExplain.md`](../06-Dinesh-Explantion/Cohorts/DineshExplain.md) | Vocabulary mudhalla — programme, track, site, sitting, census, progression vs completion. Apparam #9 · #10 · #11 · #14 page by page |
| [`AdvanceExplain.md`](../06-Dinesh-Explantion/Cohorts/AdvanceExplain.md) | #12 mattum, `0527 RN` example vachu |
| [`GraduateExplain.md`](../06-Dinesh-Explantion/Cohorts/GraduateExplain.md) | #13 mattum, `1226 RN` example vachu |
| [`Students/StudentList.md`](../06-Dinesh-Explantion/Students/StudentList.md) | **#15 Students List** mattum — 251 student engendhu varudhu, yen naalu tab, ovvoru column-um yen |
| [`Students/StudentView.md`](../06-Dinesh-Explantion/Students/StudentView.md) | **#16 Student View** mattum — moonu tab edhukku, and **ovvoru data-vum endha menu-la add pannaanga** |
| [`Students/RecordChange.md`](../06-Dinesh-Explantion/Students/RecordChange.md) | **#18 Record a Change** mattum — 12 event, **"7 of 12" edhu base pani varudhu**, and aaru step flow |

Onnе file-la rendu tone-a kalanthaa, **rendu perukkum theriyaadha file aagidum**
— adhaan mudhalla thani file, ippo thani folder.
