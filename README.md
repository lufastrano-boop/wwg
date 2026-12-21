# W.W.G. World Wide Gamings

Il mondo dei videogiochi, letto nella lingua delle testate.

Notizie e recensioni con testo originale e traduzione affiancati, rumor con livelli di affidabilità, eventi, studi di sviluppo e una scheda sulle testate. Interfaccia in italiano, inglese e tedesco.

## Come è fatto il progetto

- `index.html` e `assets/` nella cartella principale: il sito compilato, pubblicato da GitHub Pages.
- `source/`: il codice React (Vite). Qui si lavora.
  - `source/src/data.js`: tutti i contenuti (giochi, articoli, rumor, eventi, studi, testate) e le traduzioni.
  - `source/src/App.jsx`: lo stato del sito (lingua, scheda aperta, filtri, ricerca).
  - `source/src/tabs/`: una schermata per ogni scheda.
  - `source/src/components/`: pezzi riusati (scheda articolo, filtri, ecc.).
  - `source/src/styles.css`: lo stile.

## Aggiornare il sito

```
cd source
npm install
npm run dev      # prova in locale
npm run build    # compila nella cartella principale
```

Poi fai commit e push: GitHub Pages pubblica la nuova versione dopo uno o due minuti.
