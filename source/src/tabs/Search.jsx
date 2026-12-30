// Risultati della ricerca: cerca in articoli, rumor, studi, eventi, video e uscite.
import React from "react";
import {
  T, ct, dateT, getLang, ARTICLES, RUMORS, DISPROVEN, STUDIOS, EVENTS, VIDEOS, CONFIRMED, RELEASES,
  STATUS_LABEL, LANG_LABEL, gameName, snip, articleText,
} from "../data.js";
import { Chips, Link } from "../components/common.jsx";
import { langItems } from "./Reviews.jsx";

/* Costruisce l'elenco dei risultati per il testo cercato q.
 * Ogni risultato: { type, title, text, url, go } dove "go" è la scheda da aprire col pulsante. */
function search(q, slang) {
  const n = q.toLowerCase();
  const res = [];
  // true se uno dei pezzi di testo contiene la parola cercata
  const has = (parts) => parts.join(" ").toLowerCase().indexOf(n) >= 0;
  // Con un filtro lingua attivo restano solo gli articoli (le altre voci non hanno una lingua)
  const add = (type, title, text, url, go) => { if (slang === "all" || go === "rec") res.push({ type, title, text, url, go }); };

  ARTICLES.forEach((a) => {
    if (slang !== "all" && a.lang !== slang) return;
    if (has([a.outlet, a.orig, a.it, a.en, a.de, gameName(a.game), a.kind, a.langName]))
      add(T(a.kind) + " · " + T(a.langName), a.outlet + " · " + gameName(a.game), articleText(a), a.url, "rec");
  });
  RUMORS.forEach((r) => {
    if (has([r.title, r.claim, r.who, r.confirmed, r.area]))
      add(T("Rumor") + " · " + T(STATUS_LABEL[r.status]), ct("r", r.title, 0, r.title), ct("r", r.title, 1, r.claim), r.src[0][2], "rum");
  });
  DISPROVEN.forEach((r) => {
    if (has([r.title, r.claim, r.who, r.confirmed, r.area]))
      add(T("Rumor") + " · " + T(r.label), ct("r", r.title, 0, r.title), ct("r", r.title, 1, r.claim), r.src[0][2], "rum");
  });
  STUDIOS.forEach((s) => {
    if (has([s.name, s.country, s.role].concat(s.items.map((i) => i.text))))
      add(T("Studio") + " · " + T(s.country), s.name, ct("s", s.name + "|" + (s.items[0].when || ""), null, s.items[0].text), s.items[0].src[0][1], "stu");
  });
  EVENTS.forEach((e) => {
    if (has([e.name, e.where, e.text, e.when])) add(T("Evento"), e.name + " · " + dateT(e.when), ct("e", e.name, null, e.text), e.src[0][1], "ev");
  });
  VIDEOS.forEach((v) => {
    if (has([v.title, v.where, v.kind])) add(T("Video"), ct("v", v.title, null, v.title), v.where, v.url, "vid");
  });
  CONFIRMED.forEach((c) => {
    if (has([c.t, c.s, c.d])) add(T("Uscita annunciata"), c.t, dateT(c.d) + " · " + ct("c", c.t, null, c.s), c.u, "rum");
  });
  RELEASES.forEach((r) => {
    if (has([r.t, r.d])) add(T("In arrivo a novembre"), r.t, dateT(r.d), r.u, "ev");
  });
  return res;
}

export default function Search({ q, f, setF, go }) {
  const results = search(q, f.slang);
  // Frase sopra i risultati ("3 risultati per «xyz»") nelle tre lingue
  const RN = {
    it: ["risultato per", "risultati per", "Nessun risultato per"],
    en: ["result for", "results for", "No results for"],
    de: ["Ergebnis für", "Ergebnisse für", "Keine Ergebnisse für"],
  }[getLang()];
  const count = results.length;
  const note = count ? count + " " + (count === 1 ? RN[0] : RN[1]) + " «" + q + "»" : RN[2] + " «" + q + "»";

  return (
    <section id="results">
      <h2 className="sec">{T("Risultati")}</h2>
      <p className="note">{note}</p>
      <Chips label="Lingua" ariaLabel="Filtra per lingua" items={langItems()} value={f.slang} onChange={(v) => setF({ slang: v })} />
      <ul className="rel">
        {results.map((r, i) => (
          <li key={i}>
            <span className="vk">{r.type}</span>
            <span className="vt">{r.title}</span>
            {r.text ? <span className="meta">{snip(r.text)}</span> : null}
            <span className="meta">
              <Link href={r.url}>{T("Apri la fonte")}</Link>{" · "}
              <button type="button" className="linkbtn" onClick={() => go(r.go)}>{T("Vai alla sezione")}</button>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
