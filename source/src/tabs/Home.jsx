// Scheda "Home": numeri riassuntivi, ultime notizie, conto alla rovescia, prossimo evento, rumor e giochi.
import React from "react";
import {
  T, ct, dateT, getLang, ARTICLES, RUMORS, DISPROVEN, VIDEOS, STUDIOS, EVENTS, GAMES, FEATURED,
  LANG_ORDER, STATUS_LABEL, STATUS_LEVEL, status, gameName, genreLabel, snip,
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

  /* Riquadri-numero in alto: cliccandoli si apre la scheda corrispondente */
  const stats = [
    [ARTICLES.length, T("Articoli"), (LANG_ORDER.length - 1) + " " + T("lingue"), "rec"],
    [RUMORS.length + DISPROVEN.length, T("Schede rumor"), T("3 livelli di affidabilità"), "rum"],
    [VIDEOS.length, T("Video"), T("test e trailer"), "vid"],
    ["2028", "Wonderful Neoran Valley", T("Nara Studio, Milano"), "nara"],
    [STUDIOS.length, T("Case e studi"), T("anche italiani"), "stu"],
    [EVENTS.length, T("Eventi"), T("da Gamescom a Lucca"), "ev"],
  ];

  /* Ultime notizie: solo le "Notizia" di dicembre 2026 in poi, dalle più recenti, massimo 12 */
  const news = ARTICLES.filter((a) => a.kind === "Notizia" && dkey(a.date) >= 20261201)
    .sort((a, b) => dkey(b.date) - dkey(a.date)).slice(0, 12);

  /* Primo evento non ancora concluso */
  const next = EVENTS.filter((e) => !status(e)[1])[0];

  /* Alcuni rumor in evidenza (scelti dal titolo) */
  const hot = RUMORS.filter((r) => /Elder Scrolls VI si|GTA VI su PC|^PS6:|Dietro la chiusura/.test(r.title));

  return (
    <section id="home-pane">
      <h2 className="sec">Start</h2>
      <div className="tiles">
        {stats.map((s) => <Tile key={s[3]} big={String(s[0])} label={s[1]} sub={s[2]} onClick={() => go(s[3])} />)}
      </div>

      {/* Riquadro evidenziato "Ultime notizie" */}
      <div className="hot">
        <h3 className="hot-h"><span className="hot-badge">NEW</span><span>{T("Ultime notizie")}</span></h3>
        <ul className="rel">
          {news.map((a) => {
            // Testo da mostrare: nella lingua della pagina se coincide con quella dell'articolo, altrimenti la traduzione italiana
            const txt = UI !== "it" && a.lang === UI ? a.orig : (a.it || a.orig);
            return (
              <li key={a.url + a.date + a.outlet}>
                <span className="d">{dateT(a.date) + " · " + a.outlet + " · " + gameName(a.game)}</span>
                <span className="meta">{snip(txt)}</span>
                <span className="meta"><Link href={a.url}>{T("Apri la fonte")}</Link></span>
              </li>
            );
          })}
        </ul>
        <p className="note"><button type="button" className="linkbtn" onClick={() => go("rec")}>{T("Apri tutte le schede")}</button></p>
      </div>

      {/* Conto alla rovescia dei giochi in evidenza */}
      <h3 className="sub">{T("Conto alla rovescia")}</h3>
      <div className="tiles">
        {FEATURED.map((f) => {
          const d = new Date(f[1] + "T00:00:00");
          const diff = Math.ceil((d - now) / 86400000);
          // Giorni mancanti; se la data è passata: "OGGI" nel giorno stesso, poi "USCITO"
          const big = diff > 0 ? String(diff) : (now - d < 86400000 ? T("OGGI") : T("USCITO"));
          return (
            <Tile key={f[0]} big={big} label={f[0]} sub={(diff > 0 ? T("giorni all'uscita") + " · " : "") + f[2]}>
              <span className="meta"><Link href={f[3]}>{T("Fonte")}</Link></span>
            </Tile>
          );
        })}
      </div>
      <p className="note">{T("Date dai publisher o da calendari di testate. Possono cambiare: la fonte è sotto ogni riquadro.")}</p>

      <h3 className="sub">{T("Prossimo evento")}</h3>
      <ul className="rel">
        <li>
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

      {/* Un riquadro per ogni gioco: cliccandolo si salta alla sua scheda nelle Recensioni */}
      <h3 className="sub">{T("Giochi in rassegna")}</h3>
      <div className="tiles">
        {GAMES.map((g) => {
          const n = ARTICLES.filter((a) => a.game === g.id).length;
          return (
            <Tile key={g.id} big={String(n)} label={g.name}
              sub={genreLabel(g.genre) + " · " + (n === 1 ? "1 " + T("fonte") : n + " " + T("fonti"))}
              onClick={() => goGame(g.id)} />
          );
        })}
      </div>
    </section>
  );
}
