// Componente principale: tiene lo stato (lingua, scheda aperta, filtri, ricerca) e disegna la pagina.
import React, { useEffect, useRef, useState } from "react";
import { T, setLang } from "./data.js";
import Home from "./tabs/Home.jsx";
import Reviews from "./tabs/Reviews.jsx";
import Videos from "./tabs/Videos.jsx";
import Rumors from "./tabs/Rumors.jsx";
import Studios from "./tabs/Studios.jsx";
import Nara from "./tabs/Nara.jsx";
import Events from "./tabs/Events.jsx";
import Outlets from "./tabs/Outlets.jsx";
import Archive from "./tabs/Archive.jsx";
import Search from "./tabs/Search.jsx";

/* Le schede del sito: [chiave, etichetta italiana]. La chiave compare nell'indirizzo (#rec, #rum...). */
const TABS = [
  ["home", "Home"], ["rec", "Recensioni"], ["vid", "Video"], ["rum", "Rumor"],
  ["stu", "Studi"], ["nara", "Nara Studio"], ["ev", "Eventi"], ["out", "Testate"], ["arc", "Archivio"],
];
const LANGS = ["it", "en", "de"];

/* Legge la lingua salvata nel browser (se c'è), altrimenti italiano */
function savedLang() {
  try { const v = localStorage.getItem("wwg-lang"); if (LANGS.includes(v)) return v; } catch (e) { /* storage non disponibile */ }
  return "it";
}
/* Legge la scheda dall'indirizzo (#rum ...), altrimenti Home */
function tabFromHash() {
  try { const h = location.hash.slice(1); if (TABS.some((t) => t[0] === h)) return h; } catch (e) { /* ignora */ }
  return "home";
}

export default function App() {
  const [lang, setLangState] = useState(savedLang);
  const [tab, setTab] = useState(tabFromHash);
  const [query, setQuery] = useState("");
  const [shareMsg, setShareMsg] = useState("");
  // Filtri di tutte le schede in un unico oggetto
  const [f, setFilters] = useState({ genre: "all", lang: "all", view: "both", status: "all", country: "all", slang: "all" });
  const setF = (patch) => setFilters((old) => ({ ...old, ...patch }));
  const pendingGame = useRef(null); // gioco a cui scorrere dopo aver aperto le Recensioni

  // Imposto la lingua del modulo dati PRIMA di disegnare, così T() e ct() traducono bene
  setLang(lang);

  // Quando cambia la lingua: salvo la scelta, aggiorno <html lang>
  useEffect(() => {
    try { localStorage.setItem("wwg-lang", lang); } catch (e) { /* ignora */ }
    document.documentElement.lang = lang;
  }, [lang]);

  // La "vista" (affiancato / solo traduzione / solo originale) è letta dal CSS tramite un attributo del body
  useEffect(() => { document.body.setAttribute("data-view", f.view); }, [f.view]);

  // Cambio scheda: aggiorno l'indirizzo e torno in cima
  const go = (t) => {
    setQuery("");
    setTab(t);
    try { history.replaceState(null, "", "#" + t); } catch (e) { /* ignora */ }
    window.scrollTo(0, 0);
  };

  // Dalla Home: apro le Recensioni senza filtri e scorro fino al gioco scelto
  const goGame = (id) => {
    setF({ genre: "all", lang: "all" });
    pendingGame.current = id;
    go("rec");
  };
  useEffect(() => {
    if (tab === "rec" && pendingGame.current) {
      const el = document.getElementById("game-" + pendingGame.current);
      pendingGame.current = null;
      if (el) el.scrollIntoView({ block: "start" });
    }
  }, [tab, f.genre, f.lang]);

  // Pulsante Condividi: usa la condivisione del telefono, altrimenti copia il link
  const share = () => {
    const url = location.href;
    const done = (t) => { setShareMsg(t); setTimeout(() => setShareMsg(""), 4000); };
    const data = { title: "W.W.G. World Wide Gamings", text: T("Notizie, recensioni e rumor sui videogiochi"), url };
    if (navigator.share) { navigator.share(data).catch(() => {}); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => done(T("Link copiato")), () => done(T("Copia il link dalla barra del browser")));
      return;
    }
    done(T("Copia il link dalla barra del browser"));
  };

  // Con almeno 2 lettere nella ricerca si mostrano i risultati al posto della scheda aperta
  const q = query.trim();
  const searching = q.length >= 2;

  // L'hero grande (payoff + spiegazione) sta solo in Home: nelle altre sezioni
  // resta l'header compatto e il titolo della sezione fa da contesto.
  const isHome = !searching && tab === "home";

  return (
    <div className="wrap">
      <header>
        {/* Riga compatta: logo a sinistra, selettore lingua a destra */}
        <div className="topbar">
          <h1>
            <button type="button" className="logo-btn" onClick={() => go("home")} aria-label="W.W.G. World Wide Gamings — Home">
              <span className="logo">W.W.G.</span><span className="logo-sub">World Wide Gamings</span>
            </button>
          </h1>
          <div className="langsw" role="group" aria-label={T("Lingua dell'interfaccia")}>
            {LANGS.map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLangState(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>
        {isHome ? (
          <>
            <div className="eyebrow">{T("Player 1 pronto · aggiornato il 30 dicembre 2026")}</div>
            <p className="tagline">{T("Il mondo dei videogiochi, letto nella lingua delle testate")}</p>
            <p className="lede">{T("Ogni scheda affianca il riassunto nella lingua originale e la traduzione italiana, con la fonte scritta per esteso. L'interfaccia è in italiano, inglese e tedesco. Filtra per genere e lingua.")}</p>
          </>
        ) : null}
      </header>

      {/* Barra delle schede + pulsante Condividi */}
      <nav className="tabs" aria-label={T("Sezioni del sito")}>
        {TABS.map(([k, label]) => (
          <button key={k} type="button" className="tab" aria-pressed={!searching && tab === k} onClick={() => go(k)}>{T(label)}</button>
        ))}
        <button type="button" className="share" onClick={share}>{T("Condividi")}</button>
        <span className="share-msg" role="status">{shareMsg}</span>
      </nav>

      <div className="searchbar">
        <label htmlFor="q">{T("Cerca")}</label>
        <input type="search" id="q" value={query} autoComplete="off"
          placeholder={T("Un gioco, una testata, un rumor")} onChange={(e) => setQuery(e.target.value)} />
      </div>

      {/* Contenuto: risultati di ricerca oppure la scheda scelta */}
      {searching ? <Search q={q} f={f} setF={setF} go={go} /> : null}
      {!searching && tab === "home" ? <Home go={go} goGame={goGame} /> : null}
      {!searching && tab === "rec" ? <Reviews f={f} setF={setF} /> : null}
      {!searching && tab === "vid" ? <Videos /> : null}
      {!searching && tab === "rum" ? <Rumors f={f} setF={setF} /> : null}
      {!searching && tab === "stu" ? <Studios f={f} setF={setF} /> : null}
      {!searching && tab === "nara" ? <Nara /> : null}
      {!searching && tab === "ev" ? <Events /> : null}
      {!searching && tab === "out" ? <Outlets /> : null}
      {!searching && tab === "arc" ? <Archive /> : null}

      <p className="note">{T("Come leggere le schede: il testo nella lingua originale è un breve riassunto scritto per questa rassegna, non un estratto dell'articolo. Per il testo integrale apri la fonte e usa la traduzione del browser. Dove una recensione è riportata da un altro sito, la scheda lo dice.")}</p>

      {/* Striscia social LUFA: WWG è la redazione del canale */}
      <footer className="lufa-strip">
        <div className="lufa-strip-title">{T("Segui LUFA")}</div>
        <p>{T("Le notizie di WWG le raccontiamo in live e nei reel")}</p>
        <div className="lufa-links">
          <a href="https://www.twitch.tv/lufa_live" target="_blank" rel="noreferrer">Twitch</a>
          <a href="https://www.tiktok.com/@lufa_live" target="_blank" rel="noreferrer">TikTok</a>
          <a href="https://www.instagram.com/lufa_live" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.youtube.com/@lufa_live" target="_blank" rel="noreferrer">YouTube</a>
          <a href="https://www.facebook.com/profile.php?id=61598141375490" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://discord.gg/Vk8c2MPhrg" target="_blank" rel="noreferrer">Discord</a>
        </div>
      </footer>
    </div>
  );
}
