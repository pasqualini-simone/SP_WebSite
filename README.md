<div align="center">

# 🌌 Simone Pasqualini — Portfolio

### Sito web personale di un **.NET / Blazor Developer**

Una vetrina single-page dal look *Aurora premium*: sfondo animato, cursore personalizzato,
animazioni allo scroll e micro-interazioni curate. **Niente framework, niente build** — solo
HTML, CSS e JavaScript.

[![Live](https://img.shields.io/badge/🔗_Live-pasqualini--simone.github.io-818cf8?style=for-the-badge)](https://pasqualini-simone.github.io/SP_WebSite/)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-22d3ee?style=for-the-badge&logo=github)](https://pages.github.com/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=black)
![Lenis](https://img.shields.io/badge/Lenis-smooth_scroll-111827)

**[➡️ Apri il sito](https://pasqualini-simone.github.io/SP_WebSite/)**

</div>

---

## ✨ Caratteristiche

- 🌠 **Sfondo aurora animato** in `<canvas>` che reagisce al movimento del mouse
- 🎯 **Cursore personalizzato** con alone luminoso che segue il puntatore
- 🃏 **Card con tilt 3D + spotlight** che segue il mouse
- 🧲 **Bottoni magnetici** con rimbalzo elastico
- 🎬 **Hero coreografata**: il titolo entra parola per parola
- 🪄 **Animazioni allo scroll** a cascata + parallax + barra di avanzamento
- 🌀 **Smooth scroll** elegante e **marquee** infinito delle tecnologie
- 📱 **Responsive** e alleggerito su mobile
- ♿ Rispetta **`prefers-reduced-motion`** (animazioni disattivate per chi lo preferisce)
- 🛟 **Fallback** automatico se le librerie CDN non sono raggiungibili

## 🛠️ Tecnologie

| Ambito | Strumenti |
|---|---|
| Base | HTML5, CSS3, JavaScript (vanilla) |
| Animazioni | [GSAP](https://gsap.com/) + ScrollTrigger |
| Smooth scroll | [Lenis](https://github.com/darkroomengineering/lenis) |
| Hosting | GitHub Pages |

> GSAP e Lenis sono caricati via CDN: nessuna installazione, nessun passo di build.

## 📁 Struttura

```
SP_WebSite/
├─ index.html        La pagina (navbar, hero, chi sono, competenze, progetti, contatti, footer)
├─ css/styles.css    Tema "Aurora premium", responsive e animazioni
└─ js/main.js        Aurora, cursore, tilt, magnetici, reveal, smooth scroll
```

## 🚀 Avvio in locale

Apri la cartella in **Visual Studio Code**, poi:

- **Veloce** → doppio click su `index.html`
- **Consigliato** → estensione **Live Server** → tasto destro su `index.html` → *Open with Live Server*
  (ricarica automatica a ogni salvataggio)

## 🎨 Personalizzazione

| Cosa | Dove |
|---|---|
| Testi, competenze, progetti | `index.html` (sezioni `#about`, `#skills`, `#projects`) |
| Link Email / GitHub / LinkedIn | sezione `#contact` di `index.html` |
| Colori e accenti | variabili CSS in cima a `css/styles.css` (`--accent`, `--accent-2`, `--bg`, …) |
| Intensità animazioni | parametri in `js/main.js` (durate, `lerp` di Lenis, forza del tilt) |

## 🌍 Pubblicazione

Il sito è pubblicato con **GitHub Pages** (*Settings → Pages → Deploy from a branch → `main` / `root`*).
Ad ogni `git push` su `main` il sito si aggiorna **automaticamente**:

```bash
git add -A
git commit -m "update: ..."
git push
```

---

<div align="center">

Realizzato con ❤️ da **Simone Pasqualini**

</div>
