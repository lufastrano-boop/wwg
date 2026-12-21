// Scheda "Rumor": legenda dei livelli, filtro, rumor, uscite già annunciate e rumor smentiti.
import React from "react";
import { T, ct, dateT, RUMORS, CONFIRMED, DISPROVEN, STATUSES } from "../data.js";
import { Chips, Link } from "../components/common.jsx";
import RumorList from "../components/RumorList.jsx";

export default function Rumors({ f, setF }) {
  // Filtro per livello di affidabilità
  const shown = RUMORS.filter((r) => f.status === "all" || r.status === f.status);
  return (
    <section id="rumor">
      <h2 className="sec">{T("Rumor e uscite future")}</h2>

      {/* Legenda: spiega i tre livelli di affidabilità */}
      <div className="legend" aria-label={T("Come leggere i livelli di affidabilità")}>
        <p><span className="st st-ufficiale">{T("Ufficiale")}</span> {T("Annunciato da chi fa il gioco o la console.")}</p>
        <p><span className="st st-riportato">{T("Riportato")}</span> {T("Una testata o un giornalista con nome dice di avere fonti, ma l'azienda non conferma.")}</p>
        <p><span className="st st-voce">{T("Voce")}</span> {T("Leaker, forum o YouTuber, senza verifica indipendente.")}</p>
      </div>

      <Chips label="Livello" ariaLabel="Filtra per affidabilità" items={STATUSES} value={f.status} onChange={(v) => setF({ status: v })} />
      <ul className="rumors" aria-live="polite">
        <RumorList items={shown} labels={[T("Cosa si dice"), T("Chi lo dice"), T("Già confermato")]} />
      </ul>

      <h3 className="sub">{T("Già annunciati con data o finestra ufficiale")}</h3>
      <p className="note">{T("Qui non c'è niente da verificare: sono date comunicate dai publisher, così le distingui dalle voci qui sopra.")}</p>
      <ul className="conf">
        {CONFIRMED.map((c) => (
          <li key={c.t}>
            <span className="d">{dateT(c.d)}</span>
            <span className="vt">{ct("ct", c.t, null, c.t)}</span>
            <span className="meta">{ct("c", c.t, null, c.s) + " · " + T("Fonte") + ": "}<Link href={c.u}>{c.n}</Link></span>
          </li>
        ))}
      </ul>

      <h3 className="sub">{T("Rumor smentiti, ritirati o cambiati")}</h3>
      <p className="note">{T("Casi in cui la voce è stata contraddetta dall'azienda, ritirata dalla testata o rivista dalla stessa fonte. Servono a capire quanto fidarsi di un tipo di fonte.")}</p>
      <ul className="rumors">
        <RumorList items={DISPROVEN} labels={[T("Cosa si diceva"), T("Chi lo diceva"), T("Com'è finita")]} />
      </ul>
      <p className="note">{T("Controllato tra il 2 novembre e il 18 dicembre 2026. Dove la voce arriva da un articolo che cita altri (per esempio Bloomberg), non ho aperto la fonte originale e la scheda lo dice.")}</p>
    </section>
  );
}
