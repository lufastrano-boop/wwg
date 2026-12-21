// Piccoli componenti riusati in tutto il sito.
import React from "react";
import { T } from "../data.js";

/* Link che si apre in una nuova scheda (rel evita che la pagina aperta controlli la nostra). */
export function Link({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

/* Gruppo di pulsanti-filtro ("chip"). items = [[valore, etichetta], ...].
 * L'etichetta è tradotta con T(); il valore scelto torna al genitore con onChange. */
export function Chips({ label, ariaLabel, items, value, onChange }) {
  return (
    <div className="group" role="group" aria-label={T(ariaLabel)}>
      <span className="lbl">{T(label)}</span>
      {items.map(([v, text]) => (
        <button key={v} type="button" className="chip" aria-pressed={value === v} onClick={() => onChange(v)}>
          {T(text)}
        </button>
      ))}
    </div>
  );
}

/* Indicatore di affidabilità a tre barrette (livello da 0 a 3). */
export function Meter({ level }) {
  return (
    <span className="meter" role="img" aria-label={`${T("Affidabilità")} ${level} ${T("su")} 3`}>
      {[1, 2, 3].map((i) => <i key={i} className={i <= level ? "on" : ""} />)}
    </span>
  );
}

/* Riquadro con un numero grande, un titolo e una riga di dettaglio.
 * Se "onClick" è presente diventa un pulsante, altrimenti un semplice riquadro. */
export function Tile({ big, label, sub, onClick, children }) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag className="tile" type={onClick ? "button" : undefined} onClick={onClick}>
      <span className="big">{big}</span>
      <span className="t">{label}</span>
      {sub ? <span className="meta">{sub}</span> : null}
      {children}
    </Tag>
  );
}

/* Elenco di fonti "Nome · Nome" dove ogni coppia è [nome, indirizzo]. */
export function SourceLinks({ list }) {
  return list.map((x, k) => (
    <React.Fragment key={x[1]}>
      {k ? " · " : null}
      <Link href={x[1]}>{x[0]}</Link>
    </React.Fragment>
  ));
}
