# SP_WebSite — Portfolio di Simone Pasqualini

Sito web personale (vetrina single-page) realizzato con **solo HTML, CSS e JavaScript**.
Nessun framework, nessuna build: file statici pronti per **GitHub Pages**.

## Struttura

```
index.html        La pagina (tutte le sezioni)
css/styles.css    Stile (tema dark elegante, responsive)
js/main.js        Menu mobile, animazioni allo scroll, anno footer
```

## Anteprima in locale

Apri la cartella in **Visual Studio Code** e:

- **Più semplice**: doppio click su `index.html` (si apre nel browser).
- **Consigliato (live reload)**: installa l'estensione **Live Server**, poi tasto destro su
  `index.html` → *Open with Live Server*. A ogni salvataggio la pagina si ricarica da sola.

## Personalizzazione

- **Testi, competenze, progetti**: tutto in [`index.html`](index.html) (sezioni `#about`, `#skills`, `#projects`).
- **Contatti**: nella sezione `#contact` di `index.html` sostituisci i link di GitHub e LinkedIn con i tuoi profili.
- **Colori / stile**: variabili CSS in cima a [`css/styles.css`](css/styles.css) (`--accent`, `--accent-2`, `--bg`, ...).

## Pubblicazione su GitHub Pages

1. Crea un repository su GitHub e fai il push di questi file (l'`index.html` deve stare nella radice).
2. Su GitHub: **Settings → Pages → Build and deployment → Source = Deploy from a branch**.
3. Scegli branch **`main`** e cartella **`/ (root)`**, poi **Save**.

Dopo qualche minuto il sito sarà online su `https://<tuo-utente>.github.io/<nome-repo>/`.

> I percorsi nel sito sono **relativi** (`css/styles.css`, `js/main.js`), quindi funziona
> sia nella sottocartella del repo sia, se chiami il repo `<tuo-utente>.github.io`, dalla radice.
> A ogni `git push` su `main` GitHub Pages aggiorna il sito da solo.
