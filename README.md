# QS Kosovë – Qendra e Studentëve

Projekti përfundimtar – **Programimi në WWW 2026**
Repository: `ProgramimiNeWWW2026_GrQendraStudenteve`

## Tema dhe qëllimi

Website i vogël për Qendrën e Studentëve, i ndërtuar sipas posterit tonë të dizajnit UX/UI ("Ridizajnimi i Qendrës së Studentëve Kosovë"). Qëllimi është që studentët t'i gjejnë shpejt informatat për strehim, mensë, njoftime dhe pagesa, si dhe të aplikojnë për konvikt përmes një formulari (demonstrim).

## Autorët

- Pranvera Haliti
- Ela Tafilaj
- Ajshe Asllani

## Hapja e projektit

1. Klononi repository-n: `git clone https://github.com/ella372/ProgramimiNeWWW2026_GrQendraStudenteve.git`
2. Hapni skedarin `index.html` në shfletues (Chrome, Firefox ose Edge).
3. Nuk nevojitet server, instalim apo internet.


## Struktura

```text
ProgramimiNeWWW2026_GrQendraStudenteve/
├── index.html       – ballina: hero, shërbimet, llogaritësi i pagesës
├── njoftimet.html   – gjashtë kartelat e njoftimeve dhe kërkimi
├── aplikimi.html    – formulari i aplikimit për konvikt dhe kontakti
├── css/style.css
├── js/script.js
├── images/qendra.svg
├── images/kontakti.svg
└── README.md
```

## Funksionalitetet JavaScript

**A. Kërkimi sipas titullit** (`njoftimet.html`)
Përdoruesi shkruan një fjalë dhe shtyp **Kërko**. Kodi kalon me `for...of` nëpër gjashtë kartelat e njoftimeve dhe krahason tekstin me titullin `h3` të secilës (me `toLowerCase()` dhe `includes()`). Kartelat që nuk përputhen fshihen me klasën CSS `hidden` (`classList.add` / `classList.remove`). Kur nuk gjendet asnjë kartelë shfaqet mesazhi "Nuk u gjet asnjë njoftim me këtë titull." Butoni **Shfaq të gjitha** e pastron fushën dhe i shfaq përsëri të gjitha kartelat.

**B. Formulari interaktiv** (`aplikimi.html`)
Fushat kontrollohen fillimisht nga HTML-ja (`required`, `type="email"`, `min="1"`/`max="5"`). Në ngjarjen `submit`, `e.preventDefault()` ndalon dërgimin real. Si kontroll shtesë, emri duhet të ketë të paktën 3 karaktere pas `trim()`; përndryshe shfaqet mesazh gabimi. Për të dhëna të sakta shfaqet përmbledhja në faqe, me shënimin se është vetëm demonstrim dhe se asgjë nuk është dërguar apo ruajtur.

**C. Llogaritësi i pagesës së konviktit** (`index.html`)
Përdoruesi shkruan çmimin mujor dhe numrin e muajve dhe shtyp **Llogarit**. Vlerat lexohen me `parseInt()` dhe kontrollohen: çmimi duhet të jetë më i madh se 0, ndërsa muajt nga 1 deri në 12 (me `isNaN()` për fushat bosh). Për hyrje të pasakta shfaqet mesazh; përndryshe shfaqet totali: çmimi × muajt.

## Ndarja e punës

| Anëtarja | Puna | Commit-et |
|---|---|---|
| Pranvera | `index.html`, CSS bazë (menyja, hero, butonat, footer), JavaScript C – llogaritësi i pagesës | `0d1550b` Ballina dhe stili bazë i faqes; `c9e1adb` Zgjidhja e konfliktit |
| Ela | `njoftimet.html`, CSS i kartelave, JavaScript A – kërkimi, rregullimi i strukturës, README | `56d02fc` Faqja e njoftimeve dhe kërkimi sipas titullit; `041a81e` README dhe rregullimi i skedarëve |
| Ajshe | `aplikimi.html`, `images/kontakti.svg`, CSS i formularit, JavaScript B – validimi i formularit | `5a1dd02` Vendosja e faqes së aplikimit; `bf90905` Vendosja e fotos 'kontakti' |
| Të treja | Testimi në 360 px dhe 1000 px, navigimi me Tab, kontrolli përfundimtar | punë e përbashkët |

## Burimet dhe licencat e imazheve

- `images/qendra.svg` – ilustrim i krijuar nga grupi për këtë projekt, me ndihmën e AI-së (shih deklarimin). Nuk është marrë nga burime të jashtme.
- `images/kontakti.svg` – ilustrim i krijuar nga grupi për këtë projekt, me ndihmën e AI-së (shih deklarimin). Nuk është marrë nga burime të jashtme.
- Libri i lëndës: R. Connolly, R. Hoar, *Fundamentals of Web Development*, kapitujt 1–10 (HTML, CSS, Flexbox/Grid, JavaScript dhe DOM).

## Deklarimi i përdorimit të AI-së

- **Mjeti:** Claude (Anthropic).
- **Ku është përdorur:** për strukturën fillestare të faqeve, CSS-në, kodin JavaScript, ilustrimet SVG.
- **Çfarë kemi verifikuar ose ndryshuar:** kemi testuar faqet në 360 px dhe 1000 px, kemi kontrolluar navigimin me Tab, kemi testuar formularin me të dhëna të sakta dhe të pasakta, kemi ndryshuar tekstet/ngjyrat.
