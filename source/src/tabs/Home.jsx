// Scheda "Home": conteggi in striscia, notizia principale + ultime notizie,
// prossimo evento, rumor in evidenza e giochi in rassegna (primi 8, espandibili).
import React, { useState } from "react";
import {
  T, ct, dateT, getLang, ARTICLES, RUMORS, DISPROVEN, VIDEOS, STUDIOS, EVENTS, GAMES, FEATURED,
  LANG_ORDER, STATUS_LABEL, STATUS_LEVEL, status, gameName, genreLabel, snip, articleText,
} from "../data.js";
import { Link, Meter, Tile } from "../components/common.jsx";

/* Trasforma date come "20 dic 2026" in un numero ordinabile (20261220); "dic 2026" vale 20261200. */
const MESI = { gen: 1, feb: 2, mar: 3, apr: 4, mag: 5, giu: 6, lug: 7, ago: 8, set: 9, ott: 10, nov: 11, dic: 12 };
function dkey(d) {
  const m = /^(?:(\d{1,2}) )?([a-z]{3}) (\d{4})$/.exec(d || "");
  return m ? +m[3] * 10000 + (MESI[m[2]] || 0) * 100 + (m[1] ? +m[1] : 0) : 0;
}

export default function Home({ go, goGame }) {
  const UI = getLang();
  const now = new Date();
  const [showAllGames, setShowAllGames] = useState(false);

  /* Conteggi riassuntivi in striscia compatta: cliccandoli si apre la scheda corrispondente */
  const stats = [
    [ARTICLES.length, T("Articoli"), (LANG_ORDER.length - 1) + " " + T("lingue"), "rec"],
    [RUMORS.length + DISPROVEN.length, T("Schede rumor"), T("3 livelli di affidabilità"), "rum"],
    [VIDEOS.length, T("Video"), T("test e trailer"), "vid"],
    ["2028", "Wonderful Neoran Valley", T("Nara Studio, Milano"), "nara"],
    [STUDIOS.length, T("Case e studi"), T("anche italiani"), "stu"],
    [EVENTS.length, T("Eventi"), T("da Gamescom a Lucca"), "ev"],
  ];

  /* Ultime notizie: solo le "Notizia" di dicembre 2026 in poi, dalle più recenti.
     La prima fa da notizia principale, le altre 5 la seguono in elenco. */
  const news = ARTICLES.filter((a) => a.kind === "Notizia" && dkey(a.date) >= 20261201)
    .sort((a, b) => dkey(b.date) - dkey(a.date)).slice(0, 6);
  const lead = news[0];
  const rest = news.slice(1);
  // Testo da mostrare: originale se è nella lingua della pagina, altrimenti traduzione in quella lingua
  const newsText = (a) => articleText(a);

  /* Conto alla rovescia: solo i titoli non ancora usciti. Se sono usciti tutti,
     il blocco sparisce e il prossimo evento prende il suo posto in evidenza. */
  const upcoming = FEATURED.filter((f) => new Date(f[1] + "T00:00:00") - now >= -86400000);

  /* Primo evento non ancora concluso */
  const next = EVENTS.filter((e) => !status(e)[1])[0];

  /* Rumor in evidenza (scelti dal titolo): massimo 3, dal più affidabile */
  const hot = RUMORS.filter((r) => /Elder Scrolls VI si|GTA VI su PC|^PS6:|Dietro la chiusura/.test(r.title))
    .sort((a, b) => STATUS_LEVEL[b.status] - STATUS_LEVEL[a.status]).slice(0, 3);

  /* Giochi in rassegna ordinati per numero di fonti: primi 8, il resto a richiesta */
  const games = GAMES.map((g) => ({ g, n: ARTICLES.filter((a) => a.game === g.id).length }))
    .sort((a, b) => a.g.name.localeCompare(b.g.name));
  const shownGames = showAllGames ? games : games.slice(0, 8);

  return (
    <section id="home-pane">
      {/* Striscia compatta dei conteggi (prima era il blocco "Start" con 6 riquadri grandi) */}
      <div className="stats-strip">
        {stats.map((s) => (
          <button key={s[3]} type="button" className="stat" onClick={() => go(s[3])}>
            <span className="stat-n">{s[0]}</span>
            <span className="stat-l">{s[1]}</span>
            <span className="stat-s">{s[2]}</span>
          </button>
        ))}
      </div>

      {/* Riquadro evidenziato "Ultime notizie": notizia principale grande + 5 in elenco */}
      <div className="hot">
        <h3 className="hot-h"><span className="hot-badge">NEW</span><span>{T("Ultime notizie")}</span></h3>
        {lead ? (
          <article className="lead">
            <span className="d">{dateT(lead.date) + " · " + lead.outlet}</span>
            <h4 className="lead-title">{gameName(lead.game)}</h4>
            <p className="lead-text">{newsText(lead).length > 420 ? newsText(lead).slice(0, 417) + "…" : newsText(lead)}</p>
            <span className="meta"><Link href={lead.url}>{T("Apri la fonte")}</Link></span>
          </article>
        ) : null}
        <ul className="rel">
          {rest.map((a) => (
            <li key={a.url + a.date + a.outlet}>
              <span className="d">{dateT(a.date) + " · " + a.outlet}</span>
              <span className="news-title">{gameName(a.game)}</span>
              <span className="meta">{snip(newsText(a))}</span>
              <span className="meta"><Link href={a.url}>{T("Apri la fonte")}</Link></span>
            </li>
          ))}
        </ul>
        <p className="note"><button type="button" className="linkbtn" onClick={() => go("rec")}>{T("Apri tutte le schede")}</button></p>
      </div>

      {/* Conto alla rovescia, solo se c'è almeno un'uscita futura */}
      {upcoming.length ? (
        <>
          <h3 className="sub">{T("Conto alla rovescia")}</h3>
          <div className="tiles">
            {upcoming.map((f) => {
              const d = new Date(f[1] + "T00:00:00");
              const diff = Math.ceil((d - now) / 86400000);
              // Giorni mancanti; nel giorno stesso: "OGGI"
              const big = diff > 0 ? String(diff) : T("OGGI");
              return (
                <Tile key={f[0]} big={big} label={f[0]} sub={(diff > 0 ? T("giorni all'uscita") + " · " : "") + f[2]}>
                  <span className="meta"><Link href={f[3]}>{T("Fonte")}</Link></span>
                </Tile>
              );
            })}
          </div>
          <p className="note">{T("Date dai publisher o da calendari di testate. Possono cambiare: la fonte è sotto ogni riquadro.")}</p>
        </>
      ) : null}

      {/* Prossimo evento, promosso in evidenza quando il conto alla rovescia è vuoto */}
      <h3 className="sub">{T("Prossimo evento")}</h3>
      <ul className="rel">
        <li className={upcoming.length ? undefined : "next-ev"}>
          {next ? (
            <>
              <span className="d">{dateT(next.when)}</span>
              <span className="vt">{next.name}</span>
              <span className="meta">{T(next.where) + " · " + status(next)[0] + " · "}<Link href={next.src[0][1]}>{T("Fonte")}</Link></span>
            </>
          ) : <span className="vt">{T("Nessun evento in programma")}</span>}
        </li>
      </ul>

      <h3 className="sub">{T("Dal fronte dei rumor")}</h3>
      <ul className="rel">
        {hot.map((r) => (
          <li key={r.title}>
            <span className="vk">
              <span className={"st st-" + r.status}>{T(STATUS_LABEL[r.status])}</span>{" "}
              <Meter level={STATUS_LEVEL[r.status]} />
            </span>
            <span className="vt">{ct("r", r.title, 0, r.title)}</span>
            <span className="meta">{T("Fonte") + ": "}<Link href={r.src[0][2]}>{r.src[0][0]}</Link></span>
          </li>
        ))}
      </ul>
      <p className="note"><button type="button" className="linkbtn" onClick={() => go("rum")}>{T("Apri tutti i rumor")}</button></p>

      {/* Giochi in rassegna: primi 8 per numero di fonti, espandibili.
          Cliccando un riquadro si salta alla sua scheda nelle Recensioni. */}
      <h3 className="sub">{T("Giochi in rassegna")}</h3>
      <ul className="rel games-compact">
        {shownGames.map(({ g, n }) => (
          <li key={g.id}>
            <button type="button" className="game-row" onClick={() => goGame(g.id)}>
              <span className="news-title">{g.name}</span>
              <span className="meta">{genreLabel(g.genre) + " · " + (n === 1 ? "1 " + T("fonte") : n + " " + T("fonti"))}</span>
            </button>
          </li>
        ))}
      </ul>
      {games.length > 8 ? (
        <p className="note">
          <button type="button" className="linkbtn" aria-expanded={showAllGames}
            onClick={() => setShowAllGames((v) => !v)}>
            {showAllGames ? T("Mostra meno giochi") : T("Mostra tutti i giochi") + " (" + games.length + ")"}
          </button>
        </p>
      ) : null}
    </section>
  );
}
