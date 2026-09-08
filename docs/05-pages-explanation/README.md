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
| **8** | **Progression Tracker** 🔥 | 📚 [`Courses/COURSES.md`](Courses/COURSES.md) | 🔥 **ADUTHA VELAI.** Unblock aachu 2026-09-08 — course list vandhuduchu, cross-check pannachu. Grid **14 column** (RN), 40+ illa. Nursing vs academic = **`NUR` prefix** |
| 9–14 | **Cohorts** | [`Cohorts/COHORTS.md`](Cohorts/COHORTS.md) + 🎓 [`Cohorts/DineshExplain.md`](Cohorts/DineshExplain.md) | ✅ **Aaru screen-um build aachu — 2026-09-07.** D1–D4 decide aachu · build log irukku · ⏸️ #10-oda Progress tab mattum pending |
| 15–18 | **Students** | [`Students/STUDENTS.md`](Students/STUDENTS.md) | ✅ **MUZHUSAA MUDINJUDUCHU 2026-09-08.** #15 list · #16 profile (3 tab) · #17 add/edit (page) · #18 status change (**page**, 4/8 split). S1–S6 ellaam decide aachu |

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

## 🎓 `DineshExplain.md` — vera oru file, vera velai

`COHORTS.md` **PM / developer-ku** — schema dependency, decision rationale,
build log.

`DineshExplain.md` **Dinesh-ku** — dev team kekkura kelvi-kku badhil solla.
**Chinna step, periya paragraph illa**, Tanglish-la. Vocabulary mudhalla:
programme, track, site, sitting, census, progression vs completion. Apparam
ovvoru page-um section by section.

Rendum thani file-aa irukku, yenna **rendu vera reader**. Onnе file-la rendu
tone-a kalanthaa, rendu perukkum theriyaadha file aagidum.
