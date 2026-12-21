// Scheda "Testate": le testate usate come fonti, con paese, lingua e stato della verifica.
import React from "react";
import { T, OUTLETS, OUT_ST, LANG_NAME_BY_CODE, ARTICLES } from "../data.js";
import { Link } from "../components/common.jsx";

export default function Outlets() {
  return (
    <section id="testate">
      <h2 className="sec">{T("Testate e fonti")}</h2>
      <p className="note">{T("Le testate che questa rassegna usa o ha provato a leggere. Lo stato dice se ho aperto la pagina in questa verifica (20 dicembre 2026), se avevo letto articoli in precedenza o se non sono riuscito ad aprirla. Ogni scheda di notizia indica la testata e il link all'articolo o alla pagina.")}</p>
      <ul className="rel">
        {OUTLETS.map((o) => {
          // Quante schede di questa testata ci sono nella pagina
          const n = ARTICLES.filter((a) => a.outlet === o.name).length;
          return (
            <li key={o.name}>
              <span className="vk">{T(o.country) + " · " + T(LANG_NAME_BY_CODE[o.lang]) + " · " + T(o.kind)}</span>
              <span className="vt">{o.name}</span>
              <span className="meta">
                {T(OUT_ST[o.st]) + (n ? " · " + n + " " + T(n === 1 ? "scheda qui" : "schede qui") : "") + " · "}
                <Link href={o.url}>{T("Apri il sito")}</Link>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
