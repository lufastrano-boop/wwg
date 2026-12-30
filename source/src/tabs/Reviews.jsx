// Scheda "Recensioni": filtri (genere, lingua, vista) e gli articoli raggruppati per gioco.
import React from "react";
import { T, ct, GAMES, currentArticles, articleDate, GENRES, LANG_ORDER, LANG_LABEL, VIEWS, langCount } from "../data.js";
import { Chips } from "../components/common.jsx";
import ArticleCard from "../components/ArticleCard.jsx";

/* Elenco dei pulsanti-lingua: "Tutte" + solo le lingue con almeno un articolo, col conteggio ("EN · 48") */
export function langItems() {
  return LANG_ORDER.filter((c) => c === "all" || langCount(c) > 0)
    .map((c) => [c, c === "all" ? LANG_LABEL[c] : LANG_LABEL[c] + " · " + langCount(c)]);
}

export default function Reviews({ f, setF }) {
  // Giochi che passano i filtri, ognuno con i suoi articoli (nessun articolo = gioco nascosto)
  const groups = GAMES.filter((g) => f.genre === "all" || g.genre === f.genre)
    .map((g) => ({ g, items: currentArticles()
      .filter((a) => a.game === g.id && (f.lang === "all" || a.lang === f.lang))
      .sort((a, b) => articleDate(b) - articleDate(a)) }))
    .filter((x) => x.items.length)
    .sort((a, b) => articleDate(b.items[0]) - articleDate(a.items[0]));

  return (
    <>
      <div className="controls" id="recensioni">
        <Chips label="Genere" ariaLabel="Filtra per genere" items={GENRES} value={f.genre} onChange={(v) => setF({ genre: v })} />
        <Chips label="Lingua" ariaLabel="Filtra per lingua" items={langItems()} value={f.lang} onChange={(v) => setF({ lang: v })} />
        <Chips label="Vista" ariaLabel="Modo di lettura" items={VIEWS} value={f.view} onChange={(v) => setF({ view: v })} />
      </div>

      <div className="games" aria-live="polite">
        {groups.map(({ g, items }) => (
          <div className="game" id={"game-" + g.id} key={g.id}>
            <div className="game-h">
              <h2 className="game-name">{g.name}</h2>
              <p className="game-meta">{ct("g", g.id, null, g.meta)}</p>
              {/* Dati aggregati (voti, vendite...) se presenti */}
              {g.agg.length ? (
                <p className="agg">
                  {g.agg.map((x) => (
                    <span key={x[0]}>{T(x[0]) + " "}<b>{T(x[1])}</b>{x[2] ? " " + T(x[2]) : ""}</span>
                  ))}
                </p>
              ) : null}
            </div>
            <div className="list">{items.map((a) => <ArticleCard a={a} key={a.url + a.date + a.outlet} />)}</div>
          </div>
        ))}
        {!groups.length ? <p className="empty">{T("Nessun articolo con questa combinazione di genere e lingua.")}</p> : null}
      </div>
    </>
  );
}
