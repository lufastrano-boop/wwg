// Scheda di un articolo: testa (testata, lingua, data, voto), testo originale e traduzione, fonte.
import React from "react";
import { T, dateT, getLang, articleText } from "../data.js";
import { Link } from "./common.jsx";

/* Una colonna di testo (originale o traduzione). "lang" dice al browser in che lingua è scritta. */
function Col({ cls, label, text, lang }) {
  return (
    <div className={"col " + cls}>
      <h3>{label}</h3>
      <p lang={lang}>{text}</p>
    </div>
  );
}

/* Etichetta della colonna traduzione per lingua dell'interfaccia (chiave italiana tradotta da T) */
const TR_LABEL = { it: "Traduzione italiana", en: "Traduzione inglese", de: "Traduzione tedesca" };

export default function ArticleCard({ a }) {
  // Riga sotto il nome della testata: lingua, tipo, data e autore (solo quelli presenti)
  const meta = [T(a.langName), T(a.kind), dateT(a.date), a.author].filter(Boolean).join(" · ");
  return (
    <article className="card">
      <div className="card-h">
        <span className="outlet">{a.outlet}</span>
        <span className="badge">{a.lang.toUpperCase()}</span>
        <span className="meta">{meta}</span>
        {a.score ? <span className="score">{a.score}</span> : null}
      </div>

      {/* Se l'originale è già nella lingua dell'interfaccia mostro una sola colonna,
          altrimenti originale + traduzione nella lingua dell'interfaccia */}
      {a.lang === getLang() ? (
        <div className="pair single">
          <Col cls="" label={T(a.langName) + " (" + T("lingua originale") + ")"} text={a.orig} lang={a.lang} />
        </div>
      ) : (
        <div className="pair">
          <Col cls="col-orig" label={T("Originale") + " · " + T(a.langName)} text={a.orig} lang={a.lang} />
          <Col cls="col-tr" label={T(TR_LABEL[getLang()])} text={articleText(a)} lang={getLang()} />
        </div>
      )}

      {/* Piè di scheda: link alla fonte, eventuale video, indirizzo scritto per esteso */}
      <div className="card-f">
        <Link href={a.url}>{T("Apri la fonte")}</Link>
        {a.video ? <Link href={a.video.url}>{T(a.video.kind) + ": " + T(a.video.label)}</Link> : null}
        <span className="src">{a.url + (a.note ? "  (" + T(a.note) + ")" : "")}</span>
      </div>
    </article>
  );
}
