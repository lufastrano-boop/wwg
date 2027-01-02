// Scheda "Eventi": fiere ed eventi in ordine di data, più le uscite in arrivo.
import React from "react";
import { T, ct, dateT, RELEASES, status, upcomingEvents } from "../data.js";
import { Link } from "../components/common.jsx";

export default function Events() {
  return (
    <>
      <section id="eventi">
        <h2 className="sec">{T("Eventi")}</h2>
        <p className="note">{T("In ordine di data. Lo stato si aggiorna in base al giorno in cui apri la pagina.")}</p>
        <ul className="events">
          {upcomingEvents().map((ev) => {
            // status() calcola "Concluso", "In corso" o "Tra N giorni" dal giorno di oggi
            const st = status(ev);
            return (
              <li className={"ev" + (st[1] ? " done" : "")} key={ev.name}>
                <div className="ev-when">
                  <span className="ev-date">{dateT(ev.when)}</span>
                  <span className="ev-status">{st[0]}</span>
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
            );
          })}
        </ul>
        {!upcomingEvents().length ? <p className="empty">{T("Nessun evento in programma per ora. Gli eventi conclusi sono in Archivio.")}</p> : null}
      </section>

      <section id="novembre">
        <h2 className="sec">{T("In arrivo: gennaio e febbraio 2027")}</h2>
        <ul className="rel">
          {RELEASES.map((r) => (
            <li key={r.t}>
              <span className="d">{dateT(r.d)}</span>
              <span className="vt">{T(r.t)}</span>
              <span className="meta">{T("Fonte") + ": "}<Link href={r.u}>{r.s}</Link></span>
            </li>
          ))}
        </ul>
        <p className="note">{T("Date dalla selezione PlayStation Blog del 1° gennaio 2027 (14 giochi PS5 di inizio 2027): non è un calendario completo e le date possono cambiare.")}</p>
      </section>
    </>
  );
}
