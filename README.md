# Fullstack Developer — od nule

Vježbe i mini-projekti napravljeni prateći tečaj
**[Become a Fullstack Developer from Scratch – Full Beginner's Tutorial](https://www.youtube.com/watch?v=LzMnsfqjzkA)**.

Repozitorij prati cijeli put učenja: od prve HTML stranice preko CSS-a i JavaScripta, pa do backenda u Node.js-u, React aplikacija, SQL upita i aplikacija koje koriste AI API-je. Sve je poredano redom kojim je nastajalo, pa se napredak vidi od mape do mape.

> Ovo je repozitorij za učenje. Kod je namjerno jednostavan i ponegdje nedovršen ili s greškama, jer točno tako izgleda učenje. Nije zamišljen kao biblioteka ni kao gotov proizvod.

---

## Sadržaj

- [Struktura repozitorija](#struktura-repozitorija)
- [Područja i vježbe](#područja-i-vježbe)
- [Istaknuti projekti](#istaknuti-projekti)
- [Pokretanje](#pokretanje)
- [API ključevi i `.env`](#api-ključevi-i-env)
- [Tehnologije](#tehnologije)
- [Konvencije](#konvencije)

---

## Struktura repozitorija

```
.
├── HTML/                 # 6 vježbi: osnove HTML-a
├── CSS/                  # 13 vježbi: stiliziranje, box model, Flexbox
├── JavaScript/           # 32 vježbe: osnove JS-a, DOM, male igre
├── AdvancedJavaScript/   # 23 vježbe: ES6+, Promise, fetch, event loop
├── Node.js/              # 7 vježbi: HTTP server, routing, fullstack app
├── React/                # 16 vježbi: komponente, props, state
├── Databases/            # SQL upiti
└── AIEngineering/        # 4 vježbe: rad s AI API-jima
```

Svaka mapa `vjezbaN<Naziv>` je jedna lekcija ili mini-projekt. Broj označava redoslijed unutar područja, a naziv govori što se uvježbava.

---

## Područja i vježbe

### 1. HTML — [`HTML/`](HTML)
Struktura dokumenta, naslovi, odlomci, linkovi, slike i liste.

| Vježba | Tema |
|---|---|
| `vjezba1`, `vjezba2` | Prva stranica, osnovni elementi |
| `vjezba3Mojgoogle` | Kopija Google početne stranice: forma i input |
| `vjezba4Portfolio`, `vjezba6MojPortfoilio` | Jednostavna portfolio stranica |
| `vjezba5Liste` | Uređene i neuređene liste |

### 2. CSS — [`CSS/`](CSS)
Selektori, box model, padding i margine, centriranje i Flexbox.

| Vježba | Tema |
|---|---|
| `vjezba7Css_1`, `vjezba8Flags` | Prvi stilovi, zastave napravljene samo CSS-om |
| `vjezba9Csscentirranje` | Centriranje elemenata |
| `vjezba10Csspadding`, `vjezba11CssBoxmodel` | Padding i box model |
| `vjezba12Fixinputfield` | Stiliziranje input polja |
| `vjezba13FlexBox`, `vjezba15FlexboxChild`, `vjezba19AlignItems` | Flexbox: kontejner, djeca, poravnanje |
| `vjezba14BuissnesCard` | **Projekt:** digitalna posjetnica |
| `vjezba16Space`, `vjezba17Spantag` | Vlastiti fontovi, pozadine, `<span>` |
| `vjezba18BirthdayShop` | **Projekt:** stranica rođendanske trgovine |

### 3. JavaScript — [`JavaScript/`](JavaScript)
Varijable, funkcije, uvjeti, petlje, nizovi, objekti, rad s DOM-om i događajima.

| Vježba | Tema |
|---|---|
| `vjezba20Counter` – `vjezba29IncrDecr` | Brojač, stringovi, escape znakovi, varijable, funkcije |
| `vjezba30RenderError` – `vjezba32RezultatApp` | Prikaz u DOM-u, kalkulator, semafor s rezultatom |
| `vjezba33BlackJack` | **Igra:** Blackjack |
| `vjezba34Ifelse` – `vjezba46LogicalOperators` | Uvjeti, booleani, nizovi, petlje, `Math.random`, logički operatori, objekti |
| `vjezba21RaceCarGame`, `vjezba47KamenSkarePapir`, `vjezba48EmojiFighter` | **Igre:** utrka, kamen-škare-papir, Emoji Fighter |
| `vjezba49SortFruits` | Sortiranje i filtriranje niza |
| `vjezba50PasswordGenerator` | **Projekt:** generator lozinki |
| `vjezba51ChromeExstensions` | **Projekt:** Chrome ekstenzija, s podvježbama za ponavljanje osnova |

### 4. Napredni JavaScript — [`AdvancedJavaScript/`](AdvancedJavaScript)
Moderni JS i asinkrono programiranje.

| Vježba | Tema |
|---|---|
| `vjezba1`–`vjezba3` | Ternarni operator, `switch` |
| `vjezba4ObjectDestructuring` | Destrukturiranje objekata |
| `vjezba5`–`vjezba7` | `setTimeout`, event loop, `Date` |
| `vjezba8Error()` – `vjezba11Hoisting` | Greške, pre-inkrement, `BigInt`, numerički separatori, hoisting |
| `vjezba12StockTick` | Ticker dionica koji se osvježava pomoću `setInterval` |
| `vjezba13ArrowFunction` – `vjezba15RestParameter` | Arrow funkcije, inline arrow funkcije, rest parametri |
| `vjezba16`–`vjezba19` | `fetch()` i `.then()`, rad s javnim API-jima |
| `vjezba20`–`vjezba23` | Konstruktor `Promise`, `Promise.all`, asinkrono učitavanje slika |

### 5. Node.js — [`Node.js/`](Node.js)
Backend bez frameworka, samo s ugrađenim modulima.

| Vježba | Tema |
|---|---|
| `vjezba1WildHorizons` | Kostur prvog projekta (prazne datoteke) |
| `vjezba2ThePackage.json` | `package.json`, npm skripte |
| `vjezba3HTTPmodule` | HTTP server s modulom `http` |
| `vjezba4RoutingAndReqObj` | Routing i objekt zahtjeva |
| `vjezba5ServeStringifiedJSON` | Posluživanje JSON podataka |
| `vjezba6FullstackNodeApp` | **Projekt:** From the Other Side (vidi niže) |
| `vjezba7EventEmitter` | `EventEmitter` i arhitektura vođena događajima |

### 6. React — [`React/`](React)
Komponente, JSX, props, state i renderiranje listi (Vite).

| Vježba | Tema |
|---|---|
| `vjezba1FirstReact` – `vjezba4Housekeeping` | Prva React aplikacija, komponente koje se slažu jedna u drugu, organizacija koda |
| `vjezba5ReactStaticPageProject` | **Projekt:** statična stranica |
| `vjezba6ReactFamilijaProject` | **Projekt:** popis s komponentama |
| `vjezba7TravelJournalProject` | **Projekt:** putni dnevnik |
| `vjezba8PropsConcept` – `vjezba11Array.map` | Props, JS unutar JSX-a, renderiranje listi pomoću `map` |
| `vjezba12ChefCloudeHeader` | Header aplikacije za recepte |
| `vjezba13PropsVsState` – `vjezba16ArrayState` | Usporedba state i props, brojač, toggle, state s nizovima |

### 7. Baze podataka — [`Databases/`](Databases)
SQL upiti (`SELECT`, `WHERE`, `ORDER BY` i ostalo) u mapi `Querrys/`. Svaka vježba ima `.sql` datoteku i mali Node.js program koji je izvršava nad Postgres bazom u memoriji ([PGlite](https://pglite.dev)), pa ne treba instalirati bazu.

### 8. AI Engineering — [`AIEngineering/`](AIEngineering)
Rad s AI API-jima iz preglednika.

| Vježba | Tema |
|---|---|
| `vjezba1StockPrediction` | **Projekt:** dohvaća podatke o dionicama s Polygon.io i od OpenAI modela traži izvještaj |
| `vjezba2OpenAIDependency` | Poziv chat modela preko SDK-a |
| `vjezba3PromptEngineering` | Prompt engineering |
| `vjezba4CreateImageAI` | **Projekt:** generiranje slika pomoću AI-ja |

---

## Istaknuti projekti

### 👻 From the Other Side — [`Node.js/vjezba6FullstackNodeApp`](Node.js/vjezba6FullstackNodeApp)
Fullstack aplikacija u čistom Node.js-u, bez Expressa, za dijeljenje prijava "paranormalnih" viđenja.
- REST API s vlastitim routingom
- Server-Sent Events za vijesti uživo
- sanitizacija unosa (`sanitize-html`) kao zaštita od XSS-a
- spremanje podataka u JSON datoteku
- vlastiti server za statične datoteke

Detaljna dokumentacija nalazi se u [README-u projekta](Node.js/vjezba6FullstackNodeApp/README.md).

### 🔐 Password Generator — [`JavaScript/vjezba50PasswordGenerator`](JavaScript/vjezba50PasswordGenerator)
Generator nasumičnih lozinki. [Live demo](https://passwordgeneratorapp23.netlify.app/)

### 🪪 Business Card — [`CSS/vjezba14BuissnesCard`](CSS/vjezba14BuissnesCard)
Digitalna posjetnica u HTML-u i CSS-u. [Live demo](https://kjbussinescard.netlify.app/)

### 📈 Stock Prediction — [`AIEngineering/vjezba1StockPrediction`](AIEngineering/vjezba1StockPrediction)
Unosiš oznake dionica (tickere). Aplikacija dohvaća njihove cijene za posljednjih nekoliko dana, a AI model piše kratak izvještaj i preporuku.

### 🎮 Male igre
[Blackjack](JavaScript/vjezba33BlackJack) · [Kamen-Škare-Papir](JavaScript/vjezba47KamenSkarePapir) · [Emoji Fighter](JavaScript/vjezba48EmojiFighter) · [Race Car Game](JavaScript/vjezba21RaceCarGame)

### 🧩 Chrome ekstenzija — [`JavaScript/vjezba51ChromeExstensions`](JavaScript/vjezba51ChromeExstensions)
Prva ekstenzija za preglednik. Učitava se preko `chrome://extensions` → *Load unpacked*.

---

## Pokretanje

**Za HTML, CSS i JavaScript vježbe** dovoljno je otvoriti `index.html` u pregledniku. Za vježbe koje koriste `fetch` ili ES module pokreni lokalni server, na primjer:

```bash
npx serve .
```

**Za projekte s `package.json`** (Node.js, React, Databases, AIEngineering):

```bash
cd <mapa-projekta>
npm install
npm start        # Node.js projekti
npm run dev      # React (Vite) projekti
```

**Za AI vježbe** (`AIEngineering/`) treba Vite, jer učitava ključeve iz `.env` datoteke:

```bash
cd AIEngineering/vjezba1StockPrediction
npm install
cp .env.example .env    # pa upiši svoje ključeve
npx vite
```

Potreban je **Node.js 18+**.

---

## API ključevi i `.env`

U repozitoriju **nema API ključeva**. AI vježbe ih čitaju iz varijabli okruženja preko `import.meta.env`:

| Projekt | Varijable | Gdje dobiti ključ |
|---|---|---|
| `vjezba1StockPrediction` | `VITE_POLYGON_API_KEY`, `VITE_OPENAI_API_KEY` | polygon.io, platform.openai.com |
| `vjezba2OpenAIDependency` | `VITE_AIMLAPI_KEY` | aimlapi.com |

Postupak:
1. Kopiraj `.env.example` u `.env` u mapi projekta.
2. Upiši svoje ključeve.
3. `.env` je u `.gitignore` i nikad se ne commita.

> ⚠️ Ove vježbe pozivaju API izravno iz preglednika (`dangerouslyAllowBrowser: true`). To je u redu za lokalno učenje. U pravoj aplikaciji ključ mora ostati na serveru, jer svaki ključ u frontend kodu korisnik može vidjeti u pregledniku.

---

## Tehnologije

HTML5 · CSS3 (Flexbox) · JavaScript (ES6+) · Node.js · React · Vite · SQL (PGlite) · OpenAI / AIML API · Polygon.io

---

## Konvencije

- **Nazivi mapa:** `vjezbaN<Tema>`. Pravopisne greške u nazivima (npr. `Portfoilio`, `Exstensions`) namjerno su zadržane da linkovi i povijest ostanu isti.
- **Jezik:** komentari i nazivi su mješavina hrvatskog i engleskog, onako kako su nastajali na tečaju.
- **`node_modules`, `dist/`, `.env`** isključeni su iz repozitorija (vidi [`.gitignore`](.gitignore)).
- Imena, e-mail adrese i slike u vježbama su izmišljeni podaci za primjer.
