# ⏸️ PARKED — ACEN UI, 2026-09-17

**Indha code app-la ODALA.** `src/`-la irundhu veliya edukkapattadhu, route
ellaam `App.jsx`-la irundhu neekkapattadhu. `#/reports/acen` thirumba
`EMPTY_SECTIONS`-ku poayidum.

## Yen

2026-09-17-la ACEN anju screen-um **pesaama, mudivu ketkaama** kattapattadhu.
Dinesh-oda vaarthai:

> *"Bro una yaaru first en permission illama direct-aa UI start pana — enakku
> ne total UI-aa complete panita, but adha paakka enakku suththama puriyala
> and idea-ve illa. Then epdi Betty-ku purium, solu, and dev team?"*

Avar sollradhu sari, and `status.md`-la antha vidhi **mudhale ezhudhi
irukku**:

> *"it starts with a DISCUSSION, not a design. Same way #8 was done: talk the
> screen through first."*

Naan adha thaandi poayiten. Anju screen sernthu vandhaa, adha oruthar
padikkave mudiyaadhu — and **oru prototype-oda velai-ye tholaindhu poagum**:
namma clean-aa, naalu-naala, puriyura madhiri kudukkanum.

## Ippo enna nadakkudhu

Namma pattern-ku thirumbi vandhirukkom:

```
1. pages list + ovvoru page-oda PURPOSE   <- docs/.../Reports/acen.md
2. Dinesh purinjukittu okay solradhu
3. appuram ORU page, UI
4. adhu okay-aana pinnadi adutha page
```

Padi: [`docs/05-pages-explanation/Reports/acen.md`](../../05-pages-explanation/Reports/acen.md)

## Indha folder-la enna

Anju screen-oda muzhu code. **Adha thirumba potta koodaadhu** — page-oda
purpose okay aana pinnadi, **antha page mattum**, pudhusaa.

⚠️ Aana onnu inga payanulladhu: `acenReport.js`-la irukkura **kanakku**
sodhikkapattadhu, and rendu vishayam ottudhu —

```
enrolment    118 + 40 = 158      #7 · #15 · Sites · #32 ellaam 158 nu solludhu
completion   50 / 70 = 71.43%    client-oda sondha workbook: 71.4%
```

Rendaavadhu seed panniyadhu illa — avanga data-la irundhu ACEN-oda on-time
vilakkam vazhiyaa vandhadhu. **Antha kanakku sari** nu adhu solludhu; UI
mattum thaan ratthu.

---

## 🔴 Indha code-la oru THAPPU irukku — thirumba padikkum-bodhu jaakkirathai

`acenReport.js` and adhoda comment ipdi solludhu:

> *"ADN graduates in May and PN in August, so ACEN's July-to-June year ALWAYS
> puts the two program types in different annual reports."*

**Adhu thappu.** Kanakku poattu paarunga:

```
2026 window:   Jul 1, 2025  ->  Jun 30, 2026
PN   Aug 2025   ulla varum
ADN  May 2026   ulla varum      <- RENDUM ORE REPORT-LA
```

Namma demo data-la **naalu graduated cohort mattum** irukku *(ADN May 2025,
PN Aug 2025)*, and **ADN May 2026 cohort illa** — adhaala 2026 report-la ADN
kaali-yaa therinjadhu. **Adhu demo data-oda kuraiv, ACEN-oda vidhi illa.**

⚠️ Saadhaarana varushathula **rendu program type-um ore report-la** irukkum.
Pudhusaa kattumbodhu idha nyaabagam vechukkanum.
