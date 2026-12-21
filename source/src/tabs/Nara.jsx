// Scheda "Nara Studio": dati, cronologia e articoli sullo studio italiano e su Wonderful Neoran Valley.
import React from "react";
import { T, ct, dateT, NARA, ARTICLES } from "../data.js";
import { Link, SourceLinks } from "../components/common.jsx";
import ArticleCard from "../components/ArticleCard.jsx";

export default function Nara() {
  return (
    <section id="nara-pane">
      <h2 className="sec">Nara Studio</h2>
      <p className="note">{T("Studio italiano di Milano e il suo primo gioco, Wonderful Neoran Valley, creato con il content creator Cydonia. Cifre e date vengono dagli articoli indicati, scritti in momenti diversi: dove si contraddicono, la scheda lo dice.")}</p>

      {/* Dati principali: etichetta, valore, fonti */}
      <div className="rm">
        <dl>
          {NARA.facts.map((f) => (
            <React.Fragment key={f[0]}>
              <dt>{T(f[0])}</dt>
              <dd>
                <p>{ct("n", f[0], null, f[1])}</p>
                <div className="meta">{T("Fonti") + ": "}<SourceLinks list={f[2]} /></div>
              </dd>
            </React.Fragment>
          ))}
        </dl>
      </div>

      <h3 className="sub">{T("Cronologia")}</h3>
      <div className="card">
        <ul className="sitems">
          {NARA.timeline.map((i) => (
            <li key={i.when + i.text.slice(0, 15)}>
              <span className="when">{dateT(i.when)}</span>
              <span>{ct("t", i.when, null, i.text)}</span>
              <span className="meta">
                {T("Fonte") + ": "}<SourceLinks list={i.src} />{i.note ? " · " + T(i.note) : ""}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <h3 className="sub">{T("Articoli e interviste")}</h3>
      {/* Nota con tre link a video YouTube: il testo è spezzato attorno ai link e ogni pezzo è tradotto */}
      <p className="note">
        {T("Interviste trovate: due scritte, su Multiplayer.it (11 giugno, a Cydonia) e su Open (28 ottobre, a Cydonia e ad Andrea Filippi). Video su YouTube comparsi nella ricerca, che non sono riuscito ad aprire (titoli e canale non verificati, quindi non so se siano vere interviste):")}{" "}
        <Link href="https://www.youtube.com/watch?v=C1MtAZ74VWA">{T("«Da voce dei Pokémon a creatore di videogiochi: la nuova sfida di Cydonia»")}</Link>,{" "}
        <Link href="https://www.youtube.com/watch?v=ce-DIyvlifw">{T("la diretta di annuncio e Kickstarter con Cydonia e Chiara")}</Link>{" "}{T("e")}{" "}
        <Link href="https://www.youtube.com/watch?v=ef9PhyHTRo4">{T("il Q&A e watch party di Lucca 2026 con Nara Studio")}</Link>
        {T(". Il trailer del 27 ottobre era in diretta su Twitch. L'indirizzo dell'articolo di Open contiene «video-intervista», ma l'articolo è solo testo. Un articolo di StartupItalia sulla raccolta fondi e uno di Esports Insider non si sono aperti. Un sito che sembra generato da un'IA (The Daily Perspective) ha ripreso la notizia: non l'ho usato.")}
      </p>
      <div className="list">
        {ARTICLES.filter((a) => a.game === "nvd").map((a) => <ArticleCard a={a} key={a.url} />)}
      </div>
    </section>
  );
}
