// Scheda "Studi": case di sviluppo con le loro novità, filtrabili per Italia / internazionali.
import React from "react";
import { T, ct, dateT, STUDIOS, COUNTRIES } from "../data.js";
import { Chips, SourceLinks } from "../components/common.jsx";

export default function Studios({ f, setF }) {
  // "it" = solo studi italiani, "int" = solo internazionali, "all" = tutti
  const shown = STUDIOS.filter((s) => f.country === "all" || (f.country === "it" ? s.it : !s.it));
  return (
    <section id="studi">
      <h2 className="sec">{T("Case e studi")}</h2>
      <p className="note">{T("Novità di publisher e sviluppatori, internazionali e italiani. Ogni voce ha la sua fonte e la data dell'articolo, non sempre recente: la data è scritta sopra ogni voce.")}</p>
      <Chips label="Paese" ariaLabel="Filtra per paese" items={COUNTRIES} value={f.country} onChange={(v) => setF({ country: v })} />
      <ul className="rumors" aria-live="polite">
        {shown.map((s) => (
          <li className="card" key={s.name}>
            <div className="card-h">
              <span className="outlet">{ct("sn", s.name, null, s.name)}</span>
              <span className="badge">{s.code}</span>
              <span className="meta">{T(s.country) + " · " + T(s.role)}</span>
            </div>
            <ul className="sitems">
              {s.items.map((i) => (
                <li key={(i.when || "") + i.text.slice(0, 20)}>
                  {i.when ? <span className="when">{dateT(i.when)}</span> : null}
                  <span>{ct("s", s.name + "|" + (i.when || ""), null, i.text)}</span>
                  <span className="meta">
                    {T("Fonte") + ": "}<SourceLinks list={i.src} />
                    {i.note ? " · " + T(i.note) : ""}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
