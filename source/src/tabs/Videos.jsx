// Scheda "Video": elenco di test video, anteprime e trailer (si aprono sul sito d'origine).
import React from "react";
import { T, ct, VIDEOS } from "../data.js";
import { Link } from "../components/common.jsx";

export default function Videos() {
  return (
    <section id="video">
      <h2 className="sec">{T("Video")}</h2>
      <p className="note">{T("I video di YouTube non si possono incorporare in questa pagina, quindi si aprono sul sito d'origine. Sono test video di creator e materiale ufficiale su Ace Combat 8; per gli altri giochi non ho trovato video recensioni allegate agli articoli.")}</p>
      <ul className="vids">
        {VIDEOS.map((v) => (
          <li key={v.url}>
            <span className="vk">{T(v.kind) + " · " + v.where}</span>
            <span className="vt"><Link href={v.url}>{ct("v", v.title, null, v.title)}</Link></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
