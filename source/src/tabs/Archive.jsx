// Scheda "Archivio": eventi conclusi e notizie più vecchie di 60 giorni.
import React from "react";
import { T, ct, dateT, archivedEvents, archivedArticles, articleDate, status, gameName, RUMORS, DISPROVEN } from "../data.js";
import { Link } from "../components/common.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import RumorList from "../components/RumorList.jsx";

export default function Archive() {
  const evs = archivedEvents().slice().reverse();
  const arts = archivedArticles().slice().sort((a, b) => articleDate(b) - articleDate(a));
  return (
    <>
      <section id="archivio">
        <h2 className="sec">{T("Archivio")}</h2>
        <p className="note">{T("Eventi conclusi e notizie più vecchie di 60 giorni. Niente viene cancellato: qui resta la storia, con fonti e traduzioni.")}</p>
      </section>

      <section>
        <h2 className="sec">{T("Eventi conclusi")}</h2>
        <ul className="events">
          {evs.map((ev) => (
            <li className="ev done" key={ev.name}>
              <div className="ev-when">
                <span className="ev-date">{dateT(ev.when)}</span>
                <span className="ev-status">{status(ev)[0]}</span>
              </div>
              <div className="ev-body">
                <h3 className="ev-name">{ev.name}</h3>
                <p className="ev-where">{T(ev.where)}</p>
                <p className="ev-text">{ct("e", ev.name, null, ev.text)}</p>
                <div className="ev-src">
                  {T("Fonti") + ":"}
                  {ev.src.map((x) => <Link href={x[1]} key={x[1]}>{x[0]}</Link>)}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="sec">{T("Rumor chiusi o smentiti")}</h2>
        <ul className="rumors">
          <RumorList items={RUMORS.filter((r) => r.closed).concat(DISPROVEN)} labels={[T("Cosa si diceva"), T("Chi lo diceva"), T("Com'è finita")]} />
        </ul>
      </section>

      <section>
        <h2 className="sec">{T("Notizie archiviate")}</h2>
        <div className="list">
          {arts.map((a) => (
            <div key={a.url + a.date + a.outlet}>
              <p className="note">{gameName(a.game)}</p>
              <ArticleCard a={a} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
