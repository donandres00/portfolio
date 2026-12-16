# Andrea Arato · Portfolio

Sito personale realizzato come progetto finale del modulo HTML & CSS di Start2Impact.

**Live:** https://donandres00.github.io/portfolio/ *(attivo dopo la pubblicazione su GitHub Pages)*

## Tecnologie

- **HTML5** semantico
- **Sass** (sintassi SCSS) organizzato in partial, compilato in `css/style.css`
- **Bootstrap 5.3** (via CDN) per griglia, navbar e form
- **Flexbox** e **CSS Grid** (griglia dei progetti, card dei punti di forza, layout del CV)
- **Menu sticky** su desktop e mobile (`.sticky-top`)
- **Favicon** SVG + PNG + icona Apple
- **Open Graph** e Twitter Card su ogni pagina
- **100% responsive**, con stili di stampa per il CV
- Versione **inglese** (principale) e **italiana**
- Modulo di contatto con attributi `required`, campo anti-spam e collegamento opzionale a **EmailJS**

## Struttura

```
portfolio/
├── index.html          Home (EN)
├── cv.html             CV in HTML (EN)
├── contact.html        Pagina "contattami" con form (EN)
├── it/
│   ├── index.html      Home (IT)
│   ├── cv.html         CV (IT)
│   └── contatti.html   Contatti (IT)
├── scss/               Sorgenti Sass
│   ├── main.scss       File principale
│   ├── _variables.scss Colori, font, breakpoint
│   ├── _mixins.scss    Mixin (media query, testo metallico, card)
│   └── _*.scss         Un partial per ogni parte del sito
├── css/style.css       CSS compilato (da non modificare a mano)
├── js/contact.js       Invio del form con EmailJS (opzionale)
└── assets/img/         Foto, favicon, immagine Open Graph
```

## Compilare il Sass

Con l'estensione **Live Sass Compiler** di VS Code (output in `css/`), oppure da terminale:

```bash
npm install -g sass
sass --no-source-map scss/main.scss css/style.css
# oppure in modalità watch mentre lavori:
sass --watch --no-source-map scss/main.scss css/style.css
```

## Pubblicare su GitHub Pages

1. Crea su GitHub un repository pubblico chiamato **`portfolio`**.
2. Carica tutti i file di questa cartella nella radice del repository (`index.html` deve stare in cima).
3. Vai su **Settings → Pages**, in *Source* scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`, poi **Save**.
4. Dopo un paio di minuti il sito è online su `https://donandres00.github.io/portfolio/`.

Se usi un nome di repository diverso, sostituisci `https://donandres00.github.io/portfolio/` nei tag `og:url`, `og:image`, `twitter:image` e `hreflang` di tutte le pagine (cerca e sostituisci in VS Code).

Per controllare l'anteprima sui social: https://www.opengraph.xyz/ oppure il Sharing Debugger di Facebook.

## Collegare il form a EmailJS (opzionale)

Senza configurazione il form controlla i campi obbligatori e mostra un avviso. Per ricevere i messaggi via email:

1. Crea un account gratuito su https://www.emailjs.com
2. **Email Services → Add New Service** (es. Gmail) e collega la tua casella. Copia il **Service ID**.
3. **Email Templates → Create New Template**. Nel testo usa queste variabili, che corrispondono ai `name` dei campi del form:
   `{{from_name}}`, `{{reply_to}}`, `{{company}}`, `{{reason}}`, `{{message}}`.
   Imposta *Reply To* su `{{reply_to}}`. Copia il **Template ID**.
4. **Account → General**: copia la **Public Key**.
5. Incolla i tre valori in cima a `js/contact.js` al posto di `YOUR_PUBLIC_KEY`, `YOUR_SERVICE_ID`, `YOUR_TEMPLATE_ID`.
6. In EmailJS, alla voce **Security**, limita le richieste al dominio `donandres00.github.io`.

La tua email resta salvata solo dentro EmailJS: non compare mai nel codice del sito.

## Da aggiornare in futuro

- **LinkedIn:** il link è già pronto ma commentato in `contact.html`, `cv.html` e nelle versioni italiane. Togli `<!--` e `-->` e inserisci l'indirizzo del profilo.
- **Progetti:** sostituisci la card "Coming soon" in `index.html#work` con i nuovi lavori.
- **CV:** se vuoi, aggiungi il diploma di scuola superiore (c'è un blocco commentato pronto) e i nomi dei lavori attuali.
