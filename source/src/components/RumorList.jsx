// Elenco di schede rumor (usato per i rumor e per i rumor smentiti).
import React from "react";
import { T, ct, STATUS_LABEL, STATUS_LEVEL } from "../data.js";
import { Link, Meter } from "./common.jsx";

/* items = elenco di rumor; labels = [etichetta 1, 2, 3] delle tre righe (cosa si dice, chi lo dice, esito) */
export default function RumorList({ items, labels }) {
  if (!items.length) return <li className="empty">{T("Nessuna scheda con questo livello.")}</li>;
  return items.map((r) => (
    <li className="rm" key={r.title}>
      <div className="rm-h">
        <h3 className="rm-title">{ct("r", r.title, 0, r.title)}</h3>
        {/* Etichetta del livello: i rumor smentiti hanno un'etichetta propria (r.label) */}
        <span className={"st st-" + r.status}>{T(r.label || STATUS_LABEL[r.status])}</span>
        <Meter level={STATUS_LEVEL[r.status]} />
        <span className="meta">{T(r.area)}</span>
      </div>
      <dl>
        <dt>{labels[0]}</dt><dd>{ct("r", r.title, 1, r.claim)}</dd>
        <dt>{labels[1]}</dt><dd>{ct("r", r.title, 2, r.who)}</dd>
        <dt>{labels[2]}</dt><dd>{ct("r", r.title, 3, r.confirmed)}</dd>
        <dt>{T("Fonti")}</dt>
        <dd className="links">
          {r.src.map((s) => (
            <div key={s[2]}>
              <Link href={s[2]}>{s[0]}</Link><br />
              <span>{T("Titolo originale") + ": " + s[1]}</span>
            </div>
          ))}
        </dd>
      </dl>
    </li>
  ));
}
