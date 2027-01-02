/*
 * data.js — tutti i contenuti del sito e il sistema di traduzione.
 * File generato dalla vecchia pagina HTML: i testi italiani sono la lingua base,
 * le traduzioni inglese e tedesca stanno in STR (testi dell'interfaccia) e CT (contenuti).
 * Per aggiornare il sito basta modificare gli elenchi qui sotto (GAMES, ARTICLES, RUMORS...).
 */

/* ---------- Lingua corrente ----------
 * UI vale "it", "en" o "de". Le funzioni T, dateT, ct e status la leggono.
 * Il componente App la cambia con setLang() PRIMA di far ridisegnare la pagina. */
let UI = "it";
export function setLang(l) { UI = l; }
export function getLang() { return UI; }

/* ---------- Dizionari di traduzione ----------
 * STR: testo italiano -> { en, de }. CT: contenuti lunghi per tipo (r, c, ct, v, e, n, t, sn, s, g). */
var STR = {};
function addStr(rows) { rows.forEach(function (r) { STR[r[0]] = { en: r[1], de: r[2] }; }); }
var CT = { en: {}, de: {} };
var MON = {
  en: { gen: "Jan", feb: "Feb", mar: "Mar", apr: "Apr", mag: "May", giu: "Jun", lug: "Jul", ago: "Aug", set: "Sep", ott: "Oct", nov: "Nov", dic: "Dec" },
  de: { gen: "Jan", feb: "Feb", mar: "Mär", apr: "Apr", mag: "Mai", giu: "Jun", lug: "Jul", ago: "Aug", set: "Sep", ott: "Okt", nov: "Nov", dic: "Dez" }
};

/* ---------- Funzioni di traduzione ----------
 * T(testo): traduce una stringa dell'interfaccia.
 * dateT(data): traduce i mesi abbreviati ("dic" -> "Dec" / "Dez").
 * ct(tipo, chiave, indice, alternativa): traduce un contenuto; se manca la traduzione usa l'italiano. */
function T(s) { if (UI === "it" || !s) return s; var r = STR[s]; return (r && r[UI]) || s; }
function dateT(s) {
  if (UI === "it" || !s) return s;
  return s.replace(/^Primavera/, UI === "en" ? "Spring" : "Frühjahr").replace(/\b(gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)\b/g, function (m) { return MON[UI][m] || m; });
}
function ct(kind, key, i, fallback) {
  if (UI === "it") return fallback;
  var d = CT[UI] && CT[UI][kind], v = d && d[key];
  if (v === undefined) return fallback;
  if (i === null) return v;
  return v[i] ? v[i] : fallback;
}

/* ---------- Traduzioni dei testi dell'interfaccia (parte 1 e 2) ---------- */
addStr([
  ["Player 1 pronto · aggiornato il 2 gennaio 2027", "Player 1 ready · updated 2 January 2027", "Player 1 bereit · aktualisiert am 2. Januar 2027"],
  ["Segui LUFA", "Follow LUFA", "LUFA folgen"],
  ["Archivio", "Archive", "Archiv"],
  ["Eventi conclusi e notizie più vecchie di 60 giorni. Niente viene cancellato: qui resta la storia, con fonti e traduzioni.", "Past events and news older than 60 days. Nothing is deleted: the history stays here, with sources and translations.", "Vergangene Events und Nachrichten, die älter als 60 Tage sind. Nichts wird gelöscht: Die Geschichte bleibt hier, mit Quellen und Übersetzungen."],
  ["Eventi conclusi", "Past events", "Vergangene Events"],
  ["Rumor chiusi o smentiti", "Closed or disproven rumors", "Abgeschlossene oder widerlegte Gerüchte"],
  ["Notizie archiviate", "Archived news", "Archivierte Nachrichten"],
  ["Nessun evento in programma per ora. Gli eventi conclusi sono in Archivio.", "No upcoming events for now. Past events are in the Archive.", "Derzeit keine kommenden Events. Vergangene Events stehen im Archiv."],
  ["Le notizie di WWG le raccontiamo in live e nei reel", "We talk about WWG news live and in reels", "Die WWG-News besprechen wir live und in Reels"],
  ["Il mondo dei videogiochi, letto nella lingua delle testate", "The world of video games, read in the language of the outlets", "Die Welt der Videospiele, gelesen in der Sprache der Redaktionen"],
  ["Ogni scheda affianca il riassunto nella lingua originale e la traduzione italiana, con la fonte scritta per esteso. L'interfaccia è in italiano, inglese e tedesco. Filtra per genere e lingua.", "Each card pairs a summary in the original language with the English translation, with the source written out in full. The interface is in Italian, English and German. Filter by genre and language.", "Jede Karte zeigt die Zusammenfassung in der Originalsprache neben der deutschen Übersetzung, mit vollständig ausgeschriebener Quelle. Die Oberfläche gibt es auf Italienisch, Englisch und Deutsch. Filtere nach Genre und Sprache."],
  ["Lingua dell'interfaccia", "Interface language", "Oberflächensprache"],
  ["Sezioni del sito", "Site sections", "Bereiche der Seite"],
  ["Home", "Home", "Start"],
  ["Recensioni", "Reviews", "Rezensionen"],
  ["Video", "Videos", "Videos"],
  ["Rumor", "Rumors", "Gerüchte"],
  ["Studi", "Studios", "Studios"],
  ["Eventi", "Events", "Events"],
  ["Condividi", "Share", "Teilen"],
  ["Cerca", "Search", "Suche"],
  ["Un gioco, una testata, un rumor", "A game, an outlet, a rumor", "Ein Spiel, eine Redaktion, ein Gerücht"],
  ["Start", "Start", "Start"],
  ["Conto alla rovescia", "Countdown", "Countdown"],
  ["Date dai publisher o da calendari di testate. Possono cambiare: la fonte è sotto ogni riquadro.", "Dates from publishers or outlets' calendars. They may change: the source is under each box.", "Termine von Publishern oder aus Kalendern von Medien. Sie können sich ändern: Die Quelle steht unter jedem Kasten."],
  ["Prossimo evento", "Next event", "Nächstes Event"],
  ["Dal fronte dei rumor", "From the rumor front", "Von der Gerüchtefront"],
  ["Apri tutti i rumor", "Open all rumors", "Alle Gerüchte öffnen"],
  ["Giochi in rassegna", "Games covered", "Behandelte Spiele"],
  ["Risultati", "Results", "Ergebnisse"],
  ["Genere", "Genre", "Genre"],
  ["Lingua", "Language", "Sprache"],
  ["Vista", "View", "Ansicht"],
  ["Filtra per genere", "Filter by genre", "Nach Genre filtern"],
  ["Filtra per lingua", "Filter by language", "Nach Sprache filtern"],
  ["Modo di lettura", "Reading mode", "Lesemodus"],
  ["Filtra per affidabilità", "Filter by reliability", "Nach Verlässlichkeit filtern"],
  ["Filtra per paese", "Filter by country", "Nach Land filtern"],
  ["Come leggere i livelli di affidabilità", "How to read the reliability levels", "So liest du die Verlässlichkeitsstufen"],
  ["I video di YouTube non si possono incorporare in questa pagina, quindi si aprono sul sito d'origine. Sono test video di creator e materiale ufficiale su Ace Combat 8; per gli altri giochi non ho trovato video recensioni allegate agli articoli.", "YouTube videos can't be embedded in this page, so they open on the original site. They are video tests by creators and official material on Ace Combat 8; for the other games I found no video reviews attached to the articles.", "YouTube-Videos lassen sich in dieser Seite nicht einbetten, deshalb öffnen sie sich auf der Originalseite. Es sind Video-Tests von Creatorn und offizielles Material zu Ace Combat 8; zu den anderen Spielen habe ich keine Video-Rezensionen gefunden, die den Artikeln beigefügt sind."],
  ["Rumor e uscite future", "Rumors and upcoming releases", "Gerüchte und kommende Releases"],
  ["Ufficiale", "Official", "Offiziell"],
  ["Riportato", "Reported", "Berichtet"],
  ["Voce", "Rumor", "Gerücht"],
  ["Annunciato da chi fa il gioco o la console.", "Announced by the maker of the game or console.", "Von den Machern des Spiels oder der Konsole angekündigt."],
  ["Una testata o un giornalista con nome dice di avere fonti, ma l'azienda non conferma.", "An outlet or a named journalist says they have sources, but the company does not confirm.", "Ein Medium oder ein namentlich genannter Journalist beruft sich auf Quellen, das Unternehmen bestätigt aber nicht."],
  ["Leaker, forum o YouTuber, senza verifica indipendente.", "Leakers, forums or YouTubers, with no independent verification.", "Leaker, Foren oder YouTuber, ohne unabhängige Überprüfung."],
  ["Livello", "Level", "Stufe"],
  ["Già annunciati con data o finestra ufficiale", "Already announced with an official date or window", "Bereits mit offiziellem Datum oder Zeitfenster angekündigt"],
  ["Qui non c'è niente da verificare: sono date comunicate dai publisher, così le distingui dalle voci qui sopra.", "Nothing to verify here: these are dates announced by publishers, so you can tell them apart from the rumors above.", "Hier gibt es nichts zu überprüfen: Es sind von den Publishern mitgeteilte Termine, damit du sie von den Gerüchten oben unterscheiden kannst."],
  ["Rumor smentiti, ritirati o cambiati", "Rumors denied, retracted or changed", "Dementierte, zurückgezogene oder geänderte Gerüchte"],
  ["Casi in cui la voce è stata contraddetta dall'azienda, ritirata dalla testata o rivista dalla stessa fonte. Servono a capire quanto fidarsi di un tipo di fonte.", "Cases where the rumor was contradicted by the company, withdrawn by the outlet or revised by the same source. They help you judge how far to trust a type of source.", "Fälle, in denen das Gerücht vom Unternehmen widerlegt, vom Medium zurückgezogen oder von derselben Quelle korrigiert wurde. Sie helfen einzuschätzen, wie sehr man einer Art von Quelle trauen kann."],
  ["Controllato tra il 2 novembre e il 18 dicembre 2026. Dove la voce arriva da un articolo che cita altri (per esempio Bloomberg), non ho aperto la fonte originale e la scheda lo dice.", "Checked between 2 November and 18 December 2026. Where the rumor comes from an article that cites others (for example Bloomberg), I did not open the original source and the card says so.", "Geprüft zwischen dem 2. November und dem 18. Dezember 2026. Wenn das Gerücht aus einem Artikel stammt, der andere zitiert (zum Beispiel Bloomberg), habe ich die Originalquelle nicht geöffnet, und die Karte sagt das."],
  ["Case e studi", "Companies and studios", "Firmen und Studios"],
  ["Novità di publisher e sviluppatori, internazionali e italiani. Ogni voce ha la sua fonte e la data dell'articolo, non sempre recente: la data è scritta sopra ogni voce.", "News from publishers and developers, international and Italian. Each entry has its source and the article date, not always recent: the date is written above each entry.", "Neuigkeiten von Publishern und Entwicklern, international und italienisch. Jeder Eintrag hat seine Quelle und das Artikeldatum, nicht immer aktuell: Das Datum steht über jedem Eintrag."],
  ["Paese", "Country", "Land"],
  ["Nara Studio", "Nara Studio", "Nara Studio"],
  ["Studio italiano di Milano e il suo primo gioco, Wonderful Neoran Valley, creato con il content creator Cydonia. Cifre e date vengono dagli articoli indicati, scritti in momenti diversi: dove si contraddicono, la scheda lo dice.", "Italian studio from Milan and its first game, Wonderful Neoran Valley, made with the content creator Cydonia. Figures and dates come from the articles listed, written at different times: where they contradict each other, the card says so.", "Italienisches Studio aus Mailand und sein erstes Spiel, Wonderful Neoran Valley, entstanden mit dem Content Creator Cydonia. Zahlen und Daten stammen aus den genannten Artikeln, die zu verschiedenen Zeiten geschrieben wurden: Wo sie sich widersprechen, weist die Karte darauf hin."],
  ["Cronologia", "Timeline", "Chronologie"],
  ["Articoli e interviste", "Articles and interviews", "Artikel und Interviews"],
  ["Interviste trovate: due scritte, su Multiplayer.it (11 giugno, a Cydonia) e su Open (28 ottobre, a Cydonia e ad Andrea Filippi). Video su YouTube comparsi nella ricerca, che non sono riuscito ad aprire (titoli e canale non verificati, quindi non so se siano vere interviste):", "Interviews found: two written ones, on Multiplayer.it (11 June, with Cydonia) and on Open (28 October, with Cydonia and Andrea Filippi). YouTube videos that showed up in the search and that I could not open (titles and channel not verified, so I don't know whether they are real interviews):", "Gefundene Interviews: zwei schriftliche, bei Multiplayer.it (11. Juni, mit Cydonia) und bei Open (28. Oktober, mit Cydonia und Andrea Filippi). YouTube-Videos, die in der Suche auftauchten und die ich nicht öffnen konnte (Titel und Kanal nicht überprüft, ich weiß also nicht, ob es echte Interviews sind):"],
  ["la diretta di annuncio e Kickstarter con Cydonia e Chiara", "the announcement and Kickstarter livestream with Cydonia and Chiara", "der Livestream zur Ankündigung und zum Kickstarter mit Cydonia und Chiara"],
  ["e", "and", "und"],
  ["il Q&A e watch party di Lucca 2026 con Nara Studio", "the Lucca 2026 Q&A and watch party with Nara Studio", "das Q&A und die Watchparty von Lucca 2026 mit Nara Studio"],
  [". Il trailer del 27 ottobre era in diretta su Twitch. L'indirizzo dell'articolo di Open contiene «video-intervista», ma l'articolo è solo testo. Un articolo di StartupItalia sulla raccolta fondi e uno di Esports Insider non si sono aperti. Un sito che sembra generato da un'IA (The Daily Perspective) ha ripreso la notizia: non l'ho usato.", ". The trailer of 27 October was streamed live on Twitch. The address of the Open article contains “video-intervista”, but the article is text only. An article by StartupItalia about the fundraising and one by Esports Insider did not open. A site that looks AI-generated (The Daily Perspective) picked up the story: I did not use it.", ". Der Trailer vom 27. Oktober lief live auf Twitch. Die Adresse des Open-Artikels enthält „video-intervista“, der Artikel ist aber reiner Text. Ein Artikel von StartupItalia über die Spendenaktion und einer von Esports Insider ließen sich nicht öffnen. Eine Seite, die KI-generiert wirkt (The Daily Perspective), hat die Meldung aufgegriffen: Ich habe sie nicht verwendet."],
  ["In ordine di data. Lo stato si aggiorna in base al giorno in cui apri la pagina.", "In date order. The status updates based on the day you open the page.", "In zeitlicher Reihenfolge. Der Status aktualisiert sich nach dem Tag, an dem du die Seite öffnest."],
  ["In arrivo a novembre", "Coming in November", "Im November erscheinend"],
  ["Le date possono cambiare. Football Manager 27 viene da un calendario di una fonte minore: controlla prima di pianificare.", "Dates can change. Football Manager 27 comes from a calendar of a minor source: check before planning.", "Termine können sich ändern. Football Manager 27 stammt aus dem Kalender einer kleineren Quelle: Prüfe es, bevor du planst."],
  ["Come leggere le schede: il testo nella lingua originale è un breve riassunto scritto per questa rassegna, non un estratto dell'articolo. Per il testo integrale apri la fonte e usa la traduzione del browser. Dove una recensione è riportata da un altro sito, la scheda lo dice.", "How to read the cards: the text in the original language is a short summary written for this roundup, not an excerpt of the article. For the full text open the source and use your browser's translation. Where a review is reported by another site, the card says so.", "So liest du die Karten: Der Text in der Originalsprache ist eine kurze, für diese Rundschau geschriebene Zusammenfassung, kein Auszug aus dem Artikel. Für den vollständigen Text öffne die Quelle und nutze die Übersetzung deines Browsers. Wenn eine Rezension von einer anderen Seite berichtet wird, sagt die Karte das."],
  /* etichette dinamiche */
  ["Tutti", "All", "Alle"], ["Tutte", "All", "Alle"],
  ["Italia", "Italy", "Italien"], ["Internazionali", "International", "International"],
  ["Volo e azione", "Flight and action", "Flug und Action"], ["Sparatutto", "Shooter", "Shooter"],
  ["Platform", "Platformer", "Platformer"], ["Narrativo", "Narrative", "Erzählspiel"],
  ["Avventura", "Adventure", "Abenteuer"], ["Corse", "Racing", "Rennspiel"],
  ["GdR e strategia", "RPG and strategy", "Rollenspiel und Strategie"], ["Gestionale", "Management", "Management"],
  ["Affiancato", "Side by side", "Nebeneinander"], ["Solo traduzione", "Translation only", "Nur Übersetzung"], ["Solo originale", "Original only", "Nur Original"],
  ["Italiano (lingua originale)", "Italian (original language)", "Italienisch (Originalsprache)"],
  ["Originale", "Original", "Original"],
  ["Traduzione italiana", "Italian translation", "Italienische Übersetzung"],
  ["Traduzione inglese", "English translation", "Englische Übersetzung"],
  ["Traduzione tedesca", "German translation", "Deutsche Übersetzung"],
  ["lingua originale", "original language", "Originalsprache"],
  ["Apri la fonte", "Open the source", "Quelle öffnen"],
  ["Nessun articolo con questa combinazione di genere e lingua.", "No articles with this combination of genre and language.", "Keine Artikel mit dieser Kombination aus Genre und Sprache."],
  ["Nessuna scheda con questo livello.", "No cards at this level.", "Keine Karten auf dieser Stufe."],
  ["Cosa si dice", "What is being said", "Was erzählt wird"], ["Chi lo dice", "Who says it", "Wer es sagt"], ["Già confermato", "Already confirmed", "Bereits bestätigt"],
  ["Cosa si diceva", "What was being said", "Was erzählt wurde"], ["Chi lo diceva", "Who said it", "Wer es sagte"], ["Com'è finita", "How it ended", "Wie es ausging"],
  ["Fonti", "Sources", "Quellen"], ["Fonte", "Source", "Quelle"], ["Titolo originale", "Original title", "Originaltitel"],
  ["Ritirato", "Retracted", "Zurückgezogen"], ["Chiarito", "Clarified", "Klargestellt"], ["Non avvenuto", "Did not happen", "Nicht eingetreten"], ["Rivisto", "Revised", "Revidiert"], ["Smentito", "Denied", "Dementiert"],
  ["Inglese", "English", "Englisch"], ["Tedesco", "German", "Deutsch"], ["Giapponese", "Japanese", "Japanisch"], ["Italiano", "Italian", "Italienisch"], ["Francese", "French", "Französisch"], ["Polacco", "Polish", "Polnisch"], ["Spagnolo", "Spanish", "Spanisch"],
  ["Recensione", "Review", "Rezension"], ["Notizia", "News", "Meldung"], ["Anteprima", "Preview", "Vorschau"], ["Speciale", "Feature", "Special"],
  ["Anteprima video", "Video preview", "Video-Vorschau"], ["Recensione (riportata)", "Review (reported)", "Rezension (berichtet)"],
  ["Sintesi dei voti", "Score roundup", "Wertungsübersicht"], ["Recensione in corso", "Review in progress", "Test in Arbeit"],
  ["Cross review (riportata)", "Cross review (reported)", "Cross-Review (berichtet)"], ["Analisi dei voti", "Score analysis", "Wertungsanalyse"],
  ["Test video di creator", "Creator video test", "Video-Test von Creatorn"], ["Trailer ufficiale", "Official trailer", "Offizieller Trailer"],
  ["GameStar: video su Ace Combat 8", "GameStar: video on Ace Combat 8", "GameStar: Video zu Ace Combat 8"],
  ["Concluso", "Ended", "Beendet"], ["In corso", "Ongoing", "Läuft"], ["Domani", "Tomorrow", "Morgen"],
  ["Articoli", "Articles", "Artikel"], ["lingue", "languages", "Sprachen"],
  ["Schede rumor", "Rumor cards", "Gerüchte-Karten"], ["3 livelli di affidabilità", "3 reliability levels", "3 Verlässlichkeitsstufen"],
  ["test e trailer", "tests and trailers", "Tests und Trailer"], ["Nara Studio, Milano", "Nara Studio, Milan", "Nara Studio, Mailand"],
  ["anche italiani", "including Italian ones", "auch italienische"], ["da Gamescom a Lucca", "from Gamescom to Lucca", "von der Gamescom bis Lucca"],
  ["OGGI", "TODAY", "HEUTE"], ["USCITO", "OUT", "ERSCHIENEN"], ["giorni all'uscita", "days to release", "Tage bis zum Release"],
  ["Nessun evento in programma", "No upcoming events", "Keine anstehenden Events"],
  ["fonte", "source", "Quelle"], ["fonti", "sources", "Quellen"],
  ["Evento", "Event", "Event"], ["Studio", "Studio", "Studio"], ["Uscita annunciata", "Announced release", "Angekündigter Release"],
  ["Vai alla sezione", "Go to section", "Zum Bereich"],
  ["Link copiato", "Link copied", "Link kopiert"], ["Copia il link dalla barra del browser", "Copy the link from the browser bar", "Kopiere den Link aus der Adressleiste"],
  ["Notizie, recensioni e rumor sui videogiochi", "News, reviews and rumors about video games", "Nachrichten, Rezensionen und Gerüchte rund um Videospiele"],
  ["Affidabilità", "Reliability", "Verlässlichkeit"], ["su", "of", "von"],
  ["Gioco", "Game", "Spiel"]
]);
addStr([
  ["Vendite", "Sales", "Verkäufe"],
  ["su 88 recensioni", "from 88 reviews", "aus 88 Rezensionen"],
  ["di media tra i critici principali, 98% lo consiglia", "average among top critics, 98% recommend it", "Durchschnitt der Top-Kritiker, 98 % empfehlen es"],
  ["1 milione", "1 million", "1 Million"],
  ["in una settimana, annuncio Bandai Namco del 9 ottobre", "in one week, Bandai Namco announcement of 9 October", "in einer Woche, Ankündigung von Bandai Namco vom 9. Oktober"],
  ["su 49 recensioni, 95% positive", "from 49 reviews, 95% positive", "aus 49 Rezensionen, 95 % positiv"],
  ["su circa 60 recensioni, 98% lo consiglia", "from about 60 reviews, 98% recommend it", "aus etwa 60 Rezensionen, 98 % empfehlen es"],
  ["Voti raccolti da Multiplayer.it", "Scores collected by Multiplayer.it", "Von Multiplayer.it gesammelte Wertungen"],
  ["da 5 a 9,5; il più frequente è 8", "from 5 to 9.5; the most frequent is 8", "von 5 bis 9,5; am häufigsten ist 8"],
  ["al 16 settembre", "as of 16 September", "Stand 16. September"],
  ["1,34 milioni", "1.34 million", "1,34 Millionen"], ["2,42 milioni", "2.42 million", "2,42 Millionen"],
  ["dato Nintendo riportato da Otakukart", "Nintendo figure reported by Otakukart", "Nintendo-Zahl, berichtet von Otakukart"],
  ["circa 920.000 €", "about €920,000", "rund 920.000 €"],
  ["da oltre 14.000 sostenitori, concluso", "from over 14,000 backers, ended", "von über 14.000 Unterstützern, beendet"],
  ["Sviluppatore indipendente (Milano)", "Independent developer (Milan)", "Unabhängiger Entwickler (Mailand)"],
  ["Sviluppatore e publisher di giochi di corse", "Racing game developer and publisher", "Entwickler und Publisher von Rennspielen"],
  ["Sviluppatore di simulatori di guida e gruppo editore", "Driving simulator developer and publishing group", "Entwickler von Fahrsimulatoren und Verlagsgruppe"],
  ["Associazione che organizza Svilupparty", "Association that organizes Svilupparty", "Verband, der Svilupparty organisiert"],
  ["Publisher e sviluppatore", "Publisher and developer", "Publisher und Entwickler"],
  ["Sviluppatore", "Developer", "Entwickler"], ["Publisher", "Publisher", "Publisher"],
  ["Publisher e studio", "Publisher and studio", "Publisher und Studio"],
  ["Sviluppatore di Football Manager", "Developer of Football Manager", "Entwickler von Football Manager"],
  ["Giappone", "Japan", "Japan"], ["Stati Uniti", "United States", "USA"], ["Francia", "France", "Frankreich"], ["Regno Unito", "United Kingdom", "Vereinigtes Königreich"],
  ["Hardware", "Hardware", "Hardware"], ["Industria", "Industry", "Branche"], ["Intervista", "Interview", "Interview"],
  ["Colonia, Germania", "Cologne, Germany", "Köln, Deutschland"],
  ["Makuhari Messe, Chiba, Giappone", "Makuhari Messe, Chiba, Japan", "Makuhari Messe, Chiba, Japan"],
  ["Paris Expo Porte de Versailles, Padiglione 1, Parigi", "Paris Expo Porte de Versailles, Hall 1, Paris", "Paris Expo Porte de Versailles, Halle 1, Paris"],
  ["Lucca, Toscana", "Lucca, Tuscany", "Lucca, Toskana"],
  ["Persone", "People", "Personen"], ["Il gioco", "The game", "Das Spiel"], ["Uscita", "Release", "Erscheinen"], ["Piattaforme", "Platforms", "Plattformen"],
  ["Raccolta fondi", "Fundraising", "Spendenaktion"], ["Doppiaggio", "Voice acting", "Synchronisation"], ["Prossimi passi", "Next steps", "Nächste Schritte"],
  ["Editori e Giappone", "Publishers and Japan", "Publisher und Japan"], ["Lucca 2026", "Lucca 2026", "Lucca 2026"],
  ["World of Warcraft: Forever (PC), già uscito", "World of Warcraft: Forever (PC), already out", "World of Warcraft: Forever (PC), bereits erschienen"],
  ["Football Manager 27 (PC, PS5, Xbox), già uscito", "Football Manager 27 (PC, PS5, Xbox), already out", "Football Manager 27 (PC, PS5, Xbox), bereits erschienen"],
  ["The Legend of Zelda: Ocarina of Time, remake per Switch 2", "The Legend of Zelda: Ocarina of Time, remake for Switch 2", "The Legend of Zelda: Ocarina of Time, Remake für Switch 2"],
  ["Elenco delle recensioni IGN su OpenCritic", "List of IGN reviews on OpenCritic", "Liste der IGN-Rezensionen auf OpenCritic"],
  ["Elenco delle recensioni IGN su OpenCritic (pagina 2)", "List of IGN reviews on OpenCritic (page 2)", "Liste der IGN-Rezensionen auf OpenCritic (Seite 2)"],
  ["Elenco articoli GameStar: cerca «Ace Combat 8 im Test»", "GameStar article list: search “Ace Combat 8 im Test”", "GameStar-Artikelliste: nach „Ace Combat 8 im Test“ suchen"],
  ["Scritta sulla base dell'accesso anticipato su Steam", "Written from the Steam early access", "Auf Grundlage des Early Access auf Steam geschrieben"],
  ["Voto riportato da The Shortcut; la recensione originale non è stata aperta", "Score reported by The Shortcut; the original review was not opened", "Wertung von The Shortcut berichtet; die ursprüngliche Rezension wurde nicht geöffnet"],
  ["Sintesi dal titolo dell'articolo; non ho letto il testo", "Summary from the article's title; I did not read the text", "Zusammenfassung aus dem Artikeltitel; den Text habe ich nicht gelesen"],
  ["Riportato da GamerFuzion sulla base di una traduzione di Nintendo Everything", "Reported by GamerFuzion based on a translation by Nintendo Everything", "Von GamerFuzion auf Grundlage einer Übersetzung von Nintendo Everything berichtet"],
  ["Recensito su PS5", "Reviewed on PS5", "Auf PS5 getestet"], ["Provato su PS5", "Played on PS5", "Auf PS5 gespielt"],
  ["Voto 4/5 indicato da Nintendo Life: la pagina mostra solo un riquadro di giudizio", "4/5 score given by Nintendo Life: the page only shows a verdict box", "Wertung 4/5 laut Nintendo Life: Die Seite zeigt nur einen Urteilskasten"],
  ["GamesRadar scrive «Nara Studios» con la s", "GamesRadar writes “Nara Studios” with an s", "GamesRadar schreibt „Nara Studios“ mit s"],
  ["GamesRadar conta in dollari", "GamesRadar counts in dollars", "GamesRadar rechnet in Dollar"],
  ["non ho trovato una registrazione della diretta", "I found no recording of the livestream", "Eine Aufzeichnung des Livestreams habe ich nicht gefunden"],
  ["evento annunciato: non ho trovato un resoconto", "event announced: I found no report", "Veranstaltung angekündigt: Einen Bericht habe ich nicht gefunden"],
  ["dichiarazioni dell'azienda, non verificate in modo indipendente", "company statements, not independently verified", "Aussagen des Unternehmens, nicht unabhängig überprüft"],
  ["notizia del 2023", "news from 2023", "Meldung von 2023"],
  ["non ho trovato un resoconto dell'evento", "I found no report on the event", "Einen Bericht über die Veranstaltung habe ich nicht gefunden"],
  ["fonte secondaria: un dato sul software della Switch originale sembrava sbagliato, confronta con il comunicato Nintendo", "secondary source: a figure on original Switch software looked wrong, compare with Nintendo's release", "Sekundärquelle: Eine Angabe zur Software der ursprünglichen Switch wirkte falsch, vergleiche mit der Nintendo-Mitteilung"],
  ["dato di luglio: i risultati del trimestre successivo non li ho trovati", "July figure: I did not find the next quarter's results", "Angabe von Juli: Die Ergebnisse des Folgequartals habe ich nicht gefunden"],
  ["Microsoft non aveva ancora risposto alla richiesta di commento di Aftermath", "Microsoft had not yet replied to Aftermath's request for comment", "Microsoft hatte auf die Anfrage von Aftermath noch nicht geantwortet"],
  ["notizia di un anno fa: non ho trovato risultati Ubisoft recenti verificati", "news from a year ago: I found no verified recent Ubisoft results", "Meldung von vor einem Jahr: Aktuelle, geprüfte Ubisoft-Ergebnisse habe ich nicht gefunden"],
  ["numeri dall'annual report Microsoft come riportati dalle testate indicate; documento primario non aperto direttamente", "figures from Microsoft's annual report as reported by the outlets shown; primary document not opened directly", "Zahlen aus dem Microsoft-Jahresbericht, wie von den genannten Medien berichtet; Primärdokument nicht direkt geöffnet"],
  ["fonti secondarie sui documenti Sony", "secondary sources on Sony's documents", "Sekundärquellen zu den Sony-Dokumenten"]
]);

/* ---------- Traduzioni dei contenuti (inglese e tedesco) ---------- */
CT.en = {
  r: {
    "GTA VI esce il 19 novembre 2026": ["GTA VI is out on 19 November 2026",
      "Released on 19 November 2026 on PS5 and Xbox Series X|S. According to Rockstar and Take-Two it took in $3.79 billion at retail in its first 24 hours, a launch record. It has 99 on Metacritic, tied with Ocarina of Time as the site's highest score. On 10 December it won Game of the Year at The Game Awards.",
      "Rockstar Games.",
      "The date and platforms were repeated by several outlets after the launch trailer. I did not read Rockstar's original announcement. A Circana figure of 29 October speaks of a release “next year”, at odds with every other source: it looks like an error. On 13 November Game Informer wrote that the launch was the following week, that preloading on PS5 and Xbox was open (about 200 GB), that the game runs at 30 fps on all consoles (on PS5 Pro with more clarity and ray-traced shadows) and that it is the most pre-ordered game in the history of the PlayStation and Xbox stores. These are that article's figures, not read in a Rockstar release. After launch, HNGN (21 November) wrote that the $3.79 billion figure is an estimate by the two companies, with more than 32.5 million copies sold before the game reached players; an analyst's estimate from before the announcement put it at about 24.6 million copies and $2.4 billion. Also per HNGN, all 147 PS5 reviews were positive, 118 of them with full marks, and the Metacritic user score was not yet available. Other outlets mention player criticism and PSN problems: I did not read those articles."],
    "GTA VI su PC nel primo trimestre del 2027": ["GTA VI on PC in the first quarter of 2027",
      "The PC version would arrive between January and March 2027, shortly after the console one.",
      "GamesBeat, 13 October 2026, with four anonymous industry sources. Inven Global picked up the story.",
      "Nothing. Rockstar did not reply to the request for comment and has not announced a PC version. Rechecked on 18 December: IBTimes (20 November) writes that Rockstar has confirmed only PS5 and Xbox Series, without announcing PC, price, store or requirements, and that GamesBeat updated the story on 18 November, repeating the first quarter of 2027. Take-Two CEO Strauss Zelnick, asked by Variety about other platforms, answered that “the information always comes from our labels”. I did not find a PC announcement among those at The Game Awards listed by Tech Princess."],
    "GTA VI: embargo sulle recensioni il 18 novembre": ["GTA VI: review embargo on 18 November",
      "Review codes would already have been sent and the embargo would fall the day before launch.",
      "The insider NateTheHate (26 October). According to Beebom (27 October) the news was independently verified by Insider Gaming, whose article I did not open. Beebom adds that the codes were reportedly sent in late October.",
      "Nothing from Rockstar in the articles read. Closed: the reviews came out before the 19 November launch, with Metacritic at 99 according to Tech-ish (19 November) and HNGN (21 November). I did not verify whether the embargo really lifted on the 18th at 12:01 CET. Before launch: rechecked on 15 November, several outlets repeated the 18 November date but the source stayed the same and Rockstar had not confirmed."],
    "PlayStation cancella Fairgames": ["PlayStation cancels Fairgames",
      "Haven Studios' live-service shooter has reportedly been cancelled. No layoffs: the studio would move to support other PlayStation first-party teams.",
      "Bloomberg, 10 November 2026, citing an email from PlayStation executives Sean Decker and John Doyle to employees. Game Informer picked up the story and writes “reportedly”.",
      "The reason, according to the email cited: a test with thousands of players gave “mixed” results on feedback and retention, below the goals, and the PvP shooter market is tough. I did not read Bloomberg's article or a public statement from PlayStation."],
    "Wolfenstein 3 è in produzione": ["Wolfenstein 3 is in production",
      "Bethesda Softworks and MachineGames announced on 12 November 2026 that Wolfenstein 3 is “in production”. Platforms and release date were not given.",
      "Bethesda and MachineGames, according to Gematsu's page. Earlier there had only been a leaked casting call, published by MP1ST and picked up by VGC on 26 February 2026.",
      "Development and production are confirmed; I did not read the original announcement. Still unconfirmed are the code name “Valkyrie”, the character Sofiya and the motion-capture dates given by the leaked casting call. On 15 November this card was a rumor: it is now official."],
    "The Elder Scrolls VI si chiama «Sentinel»": ["The Elder Scrolls VI is called “Sentinel”",
      "Official title: The Elder Scrolls VI: Sentinel, with a logo, announced in a video for Bethesda Game Studios' 40th anniversary. Sentinel is the capital of Hammerfell, but according to Shacknews the setting is an inference from the name and logo, not an official detail; one outlet (Digital Citizen) speaks instead of a Bethesda confirmation, which I did not verify.",
      "Bethesda, with Todd Howard, on 3 November 2026. The news had been anticipated on 29 October by Tom Warren of The Verge, with anonymous sources.",
      "Title and logo. Platforms, release window and gameplay were not announced. Bloomberg's Jason Schreier wrote on Bluesky that the game is still more than two years away (Dexerto, 3 November): it is his estimate, not the company's. The 11 November date that circulated earlier did not hold: the announcement came on the 3rd."],
    "Due remaster di Fallout prima di The Elder Scrolls VI": ["Two Fallout remasters before The Elder Scrolls VI",
      "A Fallout 3 remaster and a Fallout: New Vegas one would arrive before The Elder Scrolls VI, which would be further away than many expect.",
      "The insider Jez Corden, according to a Game Rant summary republished by OpenCritic on 24 May 2026.",
      "Bethesda has not announced any remaster. It only says The Elder Scrolls VI is going well, with no date."],
    "PS6: 2027 o 2028?": ["PS6: 2027 or 2028?",
      "Two conflicting versions. In October 2025 a NeoGAF user, KeplerL2, wrote that 2027 is “the plan” barring delays. In April 2026 a GamesRadar+ article pointed to 2028 as more likely, because of memory costs that have been rising for years.",
      "KeplerL2 (a forum user who, according to VGC, had already reported correct news about AMD hardware) and a GamesRadar+ analysis of 23 April 2026, picked up by Pulse.",
      "Sony has given no date. Mark Cerny only spoke of “a few years”."],
    "La prossima Xbox è in sviluppo": ["The next Xbox is in development",
      "Microsoft is developing next-generation Xbox hardware, together with AMD.",
      "Sarah Bond, then president of Xbox, 21 October 2025. Microsoft later denied that the hardware plans had been cancelled.",
      "The project's existence. No launch date has been announced."],
    "La prossima Xbox nel 2027, con chip AMD «Magnus»": ["The next Xbox in 2027, with an AMD “Magnus” chip",
      "Launch in 2027, a console more powerful than the PS6 but more expensive, a hybrid of console and PC. An article cited above instead speaks of Microsoft documents that would point to a start of the next generation after 2028: I did not verify it.",
      "The YouTuber Moore's Law is Dead, 13 October 2025. His estimate had already changed once, moving from late 2026 to 2027.",
      "Microsoft has confirmed neither date nor specifications."],
    "Prossimo Resident Evil principale verso il 2029": ["Next main Resident Evil toward 2029",
      "The next main entry, which may not be called “Resident Evil 10”, would aim for 2029 and could slip to 2031. A Code: Veronica remake would be planned for the first half of 2027 and a Resident Evil Zero one for 2028.",
      "The leaker AestheticGamer (Dusk Golem) on X, 8 March 2026. GamingBolt called it a rumor. He himself warns that predicting dates is “like asking a fortune teller”.",
      "Nothing. Capcom has not confirmed. On 22 September 2026 the same leaker said the Code: Veronica remake might have slipped to autumn 2027: see the card under “Rumors denied, retracted or changed”."],
    "The Duskbloods slitta al 2027": ["The Duskbloods slips to 2027",
      "FromSoftware's Switch 2 game comes out in 2027 rather than 2026, to refine rules and balance after the network test.",
      "FromSoftware, with a post on the game's X account, 29 October 2026.",
      "The delay to 2027. No exact date. Some recaps still had it as a rumor."],
    "Ninja Theory: proposta di chiusura": ["Ninja Theory: closure proposal",
      "Xbox has started consultation with employees on a proposal to close Ninja Theory, the Hellblade studio, after two deals to sell it fell through.",
      "Matt Booty, head of Xbox content, as reported by Aftermath on 5 October 2026 (updated on the 6th).",
      "The closure proposal and the two failed deals, with the Xbox statement cited by Aftermath. Hellblade: Senua had been announced for 2027: the article does not say what will happen to the game. Microsoft had not replied to the request for comment at the time of publication."],
    "BioWare chiude e il nuovo Mass Effect è cancellato": ["BioWare closes and the new Mass Effect is cancelled",
      "The studio closes and early development of the next Mass Effect stops. EA cuts about 3% of its global staff.",
      "BioWare, with a social media post, 21 October 2026. EA spoke of restructuring in a memo to employees.",
      "Closure and cancellation. The article does not quote a direct EA statement on the closure."],
    "Dietro la chiusura di BioWare ci sarebbe un nuovo Star Wars Battlefront": ["A new Star Wars Battlefront would be behind the BioWare closure",
      "EA did not want to spend hundreds of millions on both Mass Effect and a Star Wars project and would have chosen an unannounced Star Wars shooter. The debt of about $18 billion after the acquisition and internal struggles also weigh.",
      "Bloomberg, 30 October 2026, as reported by Game Developer. I did not open Bloomberg's article.",
      "Nothing. Neither EA nor Lucasfilm commented in the articles read. Game Informer, picking up Bloomberg, speaks of “Star Wars Battlefront III” developed with Disney; Game Developer does not use that name. Rechecked on 3 November."],
    "Xbox cancellerebbe la prossima console": ["Xbox would cancel the next console",
      "Microsoft would have cancelled its next-generation Xbox console and left hardware to focus on cloud and software.",
      "A ResetEra user, SneakersSO, citing sources inside Team Xbox, in early October 2025. The post said the plans were “on hold”; on social media it became “cancelled”.",
      "Microsoft told Windows Central it is actively investing in future consoles and in devices designed and built by Xbox (statement reported on 6 October 2025). On 21 October 2025 the confirmation of development with AMD followed: see the card on the next Xbox."],
    "Il leaker CYBERLEEK avrebbe la build PC di GTA VI": ["The leaker CYBERLEEK would have GTA VI's PC build",
      "The leaker would have had the complete PC build of GTA VI and threatened to publish it unless Rockstar met his demands.",
      "Insider Gaming, which had published the story.",
      "Insider Gaming retracted the article, writing that it was based on fabricated content circulating online: the story rested on a screenshot and an online discussion that turned out to be fake. According to the source, the threat probably came from someone using the leaker's name. The original article was deleted, so I rely on Khel Now's account of 23 August 2026."],
    "Un altro rinvio di GTA VI": ["Another GTA VI delay",
      "A rumor of a new GTA VI delay was circulating.",
      "A remark by the journalist Jason Schreier on a podcast, taken out of context: he had said another delay is possible “because it's a video game” and that a fall release would not surprise him.",
      "Schreier publicly clarified that he never said the game would be delayed again (article of 10 January 2026). The 19 November 2026 date stayed, see above."],
    "Un nuovo Star Fox per Switch 2 ad aprile 2026": ["A new Star Fox for Switch 2 in April 2026",
      "A new Star Fox for Switch 2 would have been revealed in April 2026 and released the same year.",
      "The insider NateTheHate.",
      "The reveal did not happen in April. An article of 2 May 2026 reports that the insider said the timing was “off the mark” (the article's title). I did not read his full reply. Rechecked on 8 November: a report on Nintendo's results (Otakukart, 5 November) lists Star Fox among Switch 2 games with 1.17 million copies, so the game came out later; announcement and release dates not verified."],
    "Il remake di Code: Veronica potrebbe slittare all'autunno 2027": ["The Code: Veronica remake could slip to autumn 2027",
      "It was first said to be the first half of 2027. On 22 September 2026 the leaker said there is a “high probability” it has slipped to autumn 2027, and links this to Capcom's absence from Tokyo Game Show.",
      "Dusk Golem, in a social media post, picked up by Gameranx as a rumor.",
      "Nothing. In the article read Capcom does not comment. Capcom has only announced 2027, with no season. The link with Tokyo Game Show is the leaker's inference, unconfirmed."]
  },
  c: {
    "Metro 2039": "PC, PS5, Xbox Series · date announced at The Game Awards 2026",
    "Tomb Raider: Legacy of Atlantis": "PS5, PC, Xbox Series, Switch 2 · delayed from 2026",
    "Fable": "PS5, Xbox Series, PC · date announced on 7 June 2026",
    "The Duskbloods": "Switch 2 · date announced at The Game Awards 2026, after the delay to 2027 of 29 October",
    "Resident Evil Requiem: Echoes of Spencer": "Announced at The Game Awards 2026",
    "Exodus": "PC, PS5, Xbox Series · announced at The Game Awards 2026",
    "Mariachi Legends": "Switch eShop · announced at Gamescom 2026 Opening Night Live",
    "God of War: Laufey": "PS5 · announced at The Game Awards 2026",
    "Final Fantasy VII Revelation e Turok: Origins": "Switch/Switch 2 versions · announced at Gamescom 2026 Opening Night Live",
    "Mega Man: Dual Override": "Switch/Switch 2 version · announced at Gamescom 2026 Opening Night Live"
  },
  ct: { "Final Fantasy VII Revelation e Turok: Origins": "Final Fantasy VII Revelation and Turok: Origins" },
  v: {
    "Ace Combat 8: test video, «un ritorno abbagliante» (francese)": "Ace Combat 8: video test, “a dazzling return” (French)",
    "Ace Combat 8: ritrovi la stessa magia? (francese)": "Ace Combat 8: do you find the same magic? (French)",
    "Ace Combat 8, video di anteprima da 21 minuti, 5 giugno 2026 (tedesco)": "Ace Combat 8, 21-minute preview video, 5 June 2026 (German)",
    "Trailer con la guida ai sistemi di gioco, giugno 2026": "Trailer with the guide to the game systems, June 2026"
  },
  e: {
    "Svilupparty 2026": "17th edition of the festival of Italian developers and indie games, organized by the IPID association, with free play of the games. Titles cited in the January announcement: Slaps & Beans (with Bud Spencer and Terence Hill), Retro Gadgets, Stonemachia, Simon The Sorcerer Origins and Terminator Survivors. The source does not name the studios. I found no report on the event.",
    "Gamescom 2026": "Opening Night Live on 25 August, hosted by Geoff Keighley. Games confirmed for the show: Gears of War: E-Day, Fable, Onimusha: Way of the Sword, Ace Combat 8 and Crimson Desert. From Opening Night Live: The Witcher III: Wild Hunt Remastered on Switch 2 from 29 September 2026 and Mega Man: Dual Override in 2027. The first source's page contains traces of past editions: recheck the dates on the official site.",
    "Tokyo Game Show 2026": "257,642 visitors, slightly fewer than the 263,101 of 2025. The fifth day, 21 September, was cancelled because of an approaching typhoon. The title of another article by the same outlet gives the next edition as 16 to 20 September 2027.",
    "Paris Games Week 2026": "“Playground” edition for the show's 15th anniversary. Games to try: Alien: Isolation 2 and Persona 4 Revival from SEGA, Ace Combat 8 and Gundam Rogue Orbit from Bandai Namco, Marvel's Wolverine in the PlayStation area. On the main stage, a Fortnite challenge by the creator Inoxtag. The source gives contradictory ticket prices, so I do not report them.",
    "Lucca Comics & Games 2026": "60th edition, with video games at the center. Guests: Yoshinori Kitase, Hideki Kamiya and Remedy's Mikael Kasurinen. Playable previews from Plaion (Alien: Isolation 2, Stranger Than Heaven, Persona 4 Revival), Metaphor: ReFantazio on Switch 2 and a Bandai Namco area of over 400 sq m. EA Sports FC 27 tournament with national final on 30 and 31 October. IlVideogiocatore's balance (3 November): about 345,000 participants, with an estimated 800,000 visitors in the city. Guests also included Charles Cecil and Noah Falstein. CD Projekt Red showed a demo of Songs of the Past, a Witcher 3 expansion planned for 2027; among the Italians, Nara Studio with the Wonderful Neoran Valley trailer. Next edition from 28 October to 1 November 2027.",
    "The Game Awards 2026": "Livestreamed on YouTube and Twitch. Grand Theft Auto VI won Game of the Year and other awards (VGC speaks of 8 awards in total; the list I read shows 7: Game Direction, Narrative, Score & Music, Audio Design, Performance by Manni L. Perez and Action/Adventure). Other winners: Phantom Blade Zero for Best Action, The Blood of Dawnwalker for Best RPG, Big Walk for Best Independent Game and Zelda: Ocarina of Time for Best Art Direction. Among the announcements, according to Tech Princess: Metro 2039 (4 February 2027), Resident Evil Requiem: Echoes of Spencer (19 March 2027), God of War: Laufey (20 May 2027, PS5) and a new BioShock with no date. I found no Italian winners or news on Nara Studio.",
    "Gamescom 2027": "The period includes trade days: general admission is planned from 26 to 29 August. The Opening Night Live date is not yet given."
  },
  n: {
    "Studio": "Nara Studio, Milan. Independent Italian studio with 15 people active in full production as of June 2026. It wants to stay small (20 people at most), not become AAA, and is considering a sequel, merchandise and an animated series.",
    "Persone": "Cydonia (Francesco Cilurzo), content creator and creative director, who built his community over 12 years of streaming. Andrea Filippi, art director and co-founder.",
    "Il gioco": "Wonderful Neoran Valley, a turn-based roguelite monster collector. Over 70 creatures called Neorans, which are not captured but persuaded through dialogue; the protagonist, the Knight, has the power of foresight. Cited inspirations: Pokémon, Shin Megami Tensei, Slay the Spire, Balatro, Inscryption. The March trailer shows a horror twist.",
    "Uscita": "2028. The February announcement says March 2028; the October trailer says only the year. I did not find a more precise date.",
    "Piattaforme": "Inconsistent. February: PC only, with Switch 2 tied to €400,000. June and October: PC, PS5 and Switch 2. On 28 October Open writes that a PlayStation or Xbox port might need an outside partner, so PS5 at launch is unclear. The game's Gematsu page lists PC, PS5 and Switch 2, release 2028, with Nara Studio as developer and publisher.",
    "Raccolta fondi": "Kickstarter ended with about €920,000 from over 14,000 backers, about 3,000 from abroad. Open calls it the most funded Italian video game ever on Kickstarter: that is the article's claim, I did not verify it. The initial goal was €100,000, reached in about 10 minutes. Vgmag (24 September) writes “over a million dollars”: a figure in dollars that I did not verify.",
    "Doppiaggio": "Troy Baker for the Knight and Ben Starr for the dragon Iris.",
    "Prossimi passi": "In June Cydonia announced big news by the end of the year, and about 1,900 people take part as alpha and beta testers. The studio is now aiming at foreign markets, especially Japan.",
    "Editori e Giappone": "According to Open, Cilurzo describes the publishing sector as a complex maze, with little investment, and Filippi says a publisher funding the whole project sets limits on creativity. The studio might still use a third party for marketing abroad, localization and console ports. Filippi reports a lot of interest from Japan and a studio post with 3.5 million views.",
    "Lucca 2026": "Stand in Sala Canova from 28 October to 1 November with daily meet & greets and, for the first time, official merchandise. A watch party of the trailer at the Teatro del Giglio with questions and answers was planned for 30 October. New key art by LRNZ; Cydonia confirmed a major redesign of the Knight."
  },
  t: {
    "27 feb 2026": "Announcement and start of the Kickstarter. The €100,000 goal was reached in about 10 minutes, over €300,000 at the time of the article. Release planned for March 2028, PC only.",
    "1 mar 2026": "Over $570,000, about 570% of the goal, from almost 8,000 backers. Goal doubled in 20 minutes; new trailer with a horror twist.",
    "11 mar 2026": "Over $800,000, more than seven times the goal, with 18 days to go. Stretch goals: infinite mode, a Switch 2 version, more creatures, new quests and independence without a publisher.",
    "11 giu 2026": "Interview with Cydonia: over €918,000 raised, 15 people on the team, game in full production, about 1,900 testers. Platforms: PC, PS5 and Switch 2.",
    "24 set 2026": "New trailer announced for 27 October at 15:00, live on Cydonia's Twitch channel, with new key art by LRNZ. Presence at Lucca announced.",
    "12 ott 2026": "Dedicated stand at Lucca confirmed, in Sala Canova from 28 October to 1 November. Cydonia confirms a major redesign of the protagonist.",
    "27 ott 2026": "New trailer “Welcome to the Valley” released, according to Gematsu. The 15:00 time and the Twitch channel come from the 24 September announcement.",
    "28 ott 2026": "Trailer “Welcome to the Valley” with new combat mechanics and three new creatures (Fortuna, Alacris, Biskem). According to Open it was presented at Lucca Comics & Games. Kickstarter closed at about €920,000 from over 14,000 backers; the game is on wishlists on Steam. Release in 2028.",
    "30 ott 2026": "Watch party of the trailer at the Teatro del Giglio in Lucca, with questions and answers with the team."
  },
  sn: {
    "Kunos Simulazioni e Digital Bros (505 Games)": "Kunos Simulazioni and Digital Bros (505 Games)",
    "IPID e la scena indie italiana": "IPID and the Italian indie scene",
    "Electronic Arts e BioWare": "Electronic Arts and BioWare",
    "Ubisoft e Vantage Studios": "Ubisoft and Vantage Studios"
  },
  s: {
    "Nara Studio|28 ott 2026": "New trailer of Wonderful Neoran Valley, with the Kickstarter closed at about €920,000 from over 14,000 backers. Release in 2028. All the details are on the Nara Studio card.",
    "Milestone|26 mar 2026": "Screamer, the revival of the classic 1990s racing game, comes out on PS5, Xbox Series and PC. Multiplayer.it rates it 7/10 and collects 22 press scores, from 5 to 9.5.",
    "Milestone|17 lug 2026": "Interview with CEO Luisa Bixio: Milestone says it is self-funded and profitable, and was left out of the Embracer group's cuts. She points out that Italy lacks structured support and incentives: the video game tax credit arrived late and is worth about 2-3% of film funds. Women are about 18% of employees.",
    "Kunos Simulazioni e Digital Bros (505 Games)|3 giu 2026": "Assetto Corsa EVO, in Steam early access with 505 Games as publisher, receives update 0.7: five new cars, including the Audi R8 LMS GT3 Evo II and Porsche 935, a first SDK for creating cars, the Safety Rating system and a new particle system.",
    "Kunos Simulazioni e Digital Bros (505 Games)|14 nov 2023": "Historical context: Digital Bros announced layoffs of about 30% of its worldwide staff, mostly in the studios, and a strategy of sequels and fewer but costlier productions.",
    "IPID e la scena indie italiana|8-10 mag 2026": "Svilupparty reaches its 17th edition in Bologna, with free play of the games. Titles cited in the January announcement: Slaps & Beans (with Bud Spencer and Terence Hill), Retro Gadgets, Stonemachia, Simon The Sorcerer Origins and Terminator Survivors. The article does not name the studios developing them.",
    "Nintendo|5 nov 2026": "Ergebnisse des ersten Halbjahres des Geschäftsjahres (April-September 2026) aus der offiziellen Nintendo-Mitteilung vom 5. November: Umsatz 966 Mrd. Yen (-12,1 %), Betriebsgewinn 216,5 Mrd. Yen (+49,1 %). Switch 2: 6,49 Mio. Konsolen im Halbjahr (-37,4 %) und 24,49 Mio. Spiele (+18,8 %); Digitalverkäufe 249,6 Mrd. Yen (+60,5 %). Bis Ende Oktober waren über 25 Mio. Switch 2 an Spieler verkauft. Jahresprognose unverändert.",
    "Nintendo|8 set 2026": "In the September Direct it announces The Legend of Zelda: Ocarina of Time as a remake for Switch 2, out on 5 November.",
    "Capcom|28 lug 2026": "First quarter (April-June 2026): Resident Evil Requiem passes 8 million copies, Pragmata passes 2.5 million, operating profit at 41.05 billion yen (+66.9%).",
    "Bandai Namco|9 ott 2026": "Ace Combat 8: Wings of Theve passes 1 million copies in its first week, the fastest in the series, according to the game's official profiles.",
    "Bethesda Game Studios (Microsoft)|3 nov 2026": "Todd Howard announces the title and logo of The Elder Scrolls VI: Sentinel in a video for the studio's 40th anniversary. Platforms, release window and gameplay were not announced. Bloomberg's Jason Schreier writes that the game is still more than two years away: it is his estimate, not the company's.",
    "Xbox Game Studios (Microsoft)|5-6 ott 2026": "Ninja Theory (Hellblade) has begun layoffs. Matt Booty says two deals to sell the studio fell through and Xbox is starting consultation with employees on a closure proposal, weighing other options. Hellblade: Senua had been announced for 2027; Project Mara had been cancelled in June.",
    "Xbox Game Studios (Microsoft)|lug 2026": "Microsoft cuts 1,600 jobs and removes Double Fine, Compulsion, Undead Labs and Ninja Theory from its portfolio. Double Fine and Compulsion become independent; Undead Labs becomes independent and employee-owned. Arkane would be in talks about its future: reported, not confirmed.",
    "Electronic Arts e BioWare|21 ott 2026": "BioWare closes and the new Mass Effect is cancelled; EA speaks of restructuring, with cuts of about 3% of its global staff.",
    "Electronic Arts e BioWare|30 ott 2026": "According to Bloomberg, a new Star Wars Battlefront would be behind the decision. EA and Lucasfilm did not comment in the articles read: see the card in Rumors.",
    "Ubisoft e Vantage Studios|22 nov 2025": "Tencent completes its €1.16 billion investment in Vantage Studios (Assassin's Creed, Far Cry, Rainbow Six), for a 26.32% economic stake. Ubisoft keeps control. Vantage has been operational since 1 October 2025.",
        "Microsoft (Xbox)|8 dic 2026": "Xbox closed fiscal 2026 (ended 30 June) with revenue of $21.79 billion, down 7%: content and services -5%, hardware -29% on fewer consoles sold (Microsoft annual report). At the 8 December shareholders meeting CFO Amy Hood spoke of more weight on great games and player value. On 2 December Xbox removed up-front concept approval for developers (up to 14 business days saved; identity, legal, safety and certification checks remain) and let ID@Xbox members use a retail console as a devkit.",
    "Sony (PlayStation)|30 dic 2026": "PlayStation Plus Monthly Games for January 2027, from 5 January to 1 February at every tier: Ghost of Yōtei Legends (PS5, standalone, base game not included), Kena: Bridge of Spirits (PS5/PS4), Party Animals (PS5) and Tails of Iron 2: Whiskers of Winter (PS5/PS4). The lineup may differ by region.",
    "Sony (PlayStation)|5 nov 2026": "July-September 2026 quarter for the Game & Network Services segment (Sony results of 5 November): sales 1,208.5 billion yen (+8.6%), operating income 220.1 billion yen (+82.8%, margin about 18.2%). PS5 shipped in the quarter: 2.6 million (-35%); PS4/PS5 games sold 88.2 million (+9.8%). In November total PS5 passed 100 million. Sony set 1 December 2027 as the last disc order date for new PlayStation games: from January 2028 no more disc production for new titles (reprints of existing titles remain possible).",
"Sports Interactive (SEGA)|21 ott 2026": "Football Manager 27 comes out on 10 November, with a free preview from 29 October to 3 November on PC and Mac. It follows FM26, criticized for bugs and missing features: the studio admitted it fell short of expectations."
  },
  g: {
    ace: "Flight and action · released 2 October 2026 · PS5, Xbox Series, PC",
    gears: "Third-person shooter · released October 2026 · Xbox Series X|S, PC",
    arc: "Third-person extraction shooter · released 30 October 2025 · PS5, Xbox Series, PC",
    wow: "MMORPG · released 4 November 2026 · PC only",
    cv: "Action with map exploration · released 14 or 15 October 2026 (sources disagree) · PC, Switch, PS5, Xbox Series",
    mio: "Science-fiction metroidvania · released 20 January 2026 · PC, PS5, Xbox Series, Switch, Switch 2",
    yoshi: "Platformer · May 2026",
    bubsy: "Platformer · May 2026",
    mixtape: "Musical narrative adventure · May 2026",
    zelda: "Adventure · released 5 November 2026 · Switch 2 · 5.2 million copies in four days (Nintendo figure)",
    screamer: "Arcade racing with combat · developed by Milestone (Italy) · released 26 March 2026 · PS5, Xbox Series, PC",
    fe: "Tactical RPG · released 17 September 2026 · Switch 2 · Intelligent Systems",
    splat: "Single-player spin-off · released in the week of 21 July 2026 · Switch 2",
    fm: "Football management · due 10 November 2026 · free preview from 29 October to 3 November on PC and Mac",
    nvd: "Monster collector roguelite · Nara Studio (Milan) with Cydonia · release planned for 2028 · platforms inconsistent between sources"
  }
};
CT.de = {
  r: {
    "GTA VI esce il 19 novembre 2026": ["GTA VI erscheint am 19. November 2026",
      "Am 19. November 2026 für PS5 und Xbox Series X|S erschienen. Laut Rockstar und Take-Two hat es in den ersten 24 Stunden 3,79 Milliarden Dollar im Einzelhandel umgesetzt, ein Launch-Rekord. Auf Metacritic steht es bei 99, gleichauf mit Ocarina of Time als höchste Wertung der Seite. Am 10. Dezember gewann es bei The Game Awards das Spiel des Jahres.",
      "Rockstar Games.",
      "Termin und Plattformen wurden nach dem Launch-Trailer von mehreren Medien wiederholt. Die ursprüngliche Mitteilung von Rockstar habe ich nicht gelesen. Eine Circana-Angabe vom 29. Oktober spricht von einem Release „nächstes Jahr“, im Widerspruch zu allen anderen Quellen: Es sieht nach einem Fehler aus. Am 13. November schrieb Game Informer, dass der Launch in der Folgewoche stattfindet, dass das Vorab-Laden auf PS5 und Xbox offen ist (etwa 200 GB), dass das Spiel auf allen Konsolen mit 30 fps läuft (auf der PS5 Pro mit mehr Schärfe und Raytracing-Schatten) und dass es das am häufigsten vorbestellte Spiel in der Geschichte der PlayStation- und Xbox-Stores ist. Das sind Angaben aus diesem Artikel, nicht aus einer Rockstar-Mitteilung. Nach dem Launch schreibt HNGN (21. November), die Zahl von 3,79 Milliarden sei eine Schätzung der beiden Unternehmen, mit mehr als 32,5 Millionen verkauften Exemplaren, bevor das Spiel die Spieler erreichte; die Schätzung eines Analysten vor der Ankündigung lag bei etwa 24,6 Millionen Exemplaren und 2,4 Milliarden. Ebenfalls laut HNGN waren alle 147 PS5-Rezensionen positiv, 118 davon mit voller Punktzahl, und die Nutzerwertung auf Metacritic war noch nicht verfügbar. Andere Medien berichten von Kritik der Spieler und Problemen mit PSN: Diese Artikel habe ich nicht gelesen."],
    "GTA VI su PC nel primo trimestre del 2027": ["GTA VI für PC im ersten Quartal 2027",
      "Die PC-Version soll zwischen Januar und März 2027 erscheinen, kurz nach der Konsolenversion.",
      "GamesBeat, 13. Oktober 2026, mit vier anonymen Branchenquellen. Inven Global hat die Meldung aufgegriffen.",
      "Nichts. Rockstar hat auf die Anfrage nicht geantwortet und keine PC-Version angekündigt. Am 18. Dezember erneut geprüft: IBTimes (20. November) schreibt, dass Rockstar nur PS5 und Xbox Series bestätigt hat, ohne PC, Preis, Store oder Anforderungen anzukündigen, und dass GamesBeat die Meldung am 18. November aktualisiert und das erste Quartal 2027 bekräftigt hat. Take-Two-CEO Strauss Zelnick antwortete auf Nachfrage von Variety zu weiteren Plattformen, die Informationen kämen „immer von unseren Labels“. Unter den von Tech Princess aufgelisteten Ankündigungen der The Game Awards habe ich keine PC-Ankündigung gefunden."],
    "GTA VI: embargo sulle recensioni il 18 novembre": ["GTA VI: Review-Embargo am 18. November",
      "Die Testmuster sollen schon verschickt worden sein, und das Embargo soll am Tag vor dem Launch enden.",
      "Der Insider NateTheHate (26. Oktober). Laut Beebom (27. Oktober) wurde die Meldung von Insider Gaming unabhängig bestätigt; dessen Artikel habe ich nicht geöffnet. Beebom ergänzt, die Codes seien Ende Oktober verschickt worden.",
      "Nichts von Rockstar in den gelesenen Artikeln. Abgeschlossen: Die Rezensionen erschienen vor dem Launch am 19. November, mit Metacritic bei 99 laut Tech-ish (19. November) und HNGN (21. November). Ich habe nicht geprüft, ob das Embargo wirklich am 18. um 12:01 Uhr MEZ endete. Vor dem Launch: Am 15. November erneut geprüft, mehrere Medien wiederholten das Datum 18. November, die Quelle blieb aber dieselbe, und Rockstar hatte nicht bestätigt."],
    "PlayStation cancella Fairgames": ["PlayStation streicht Fairgames",
      "Der Live-Service-Shooter von Haven Studios soll eingestellt worden sein. Keine Entlassungen: Das Studio soll andere First-Party-Teams von PlayStation unterstützen.",
      "Bloomberg, 10. November 2026, unter Berufung auf eine E-Mail der PlayStation-Manager Sean Decker und John Doyle an die Mitarbeiter. Game Informer greift die Meldung auf und schreibt „reportedly“.",
      "Der Grund laut der zitierten E-Mail: Ein Test mit Tausenden Spielern ergab „gemischte“ Ergebnisse bei Feedback und Retention, unter den Zielen, und der Markt für PvP-Shooter ist schwierig. Den Artikel von Bloomberg oder eine öffentliche Mitteilung von PlayStation habe ich nicht gelesen."],
    "Wolfenstein 3 è in produzione": ["Wolfenstein 3 ist in Produktion",
      "Bethesda Softworks und MachineGames haben am 12. November 2026 angekündigt, dass Wolfenstein 3 „in Produktion“ ist. Plattformen und Erscheinungsdatum wurden nicht genannt.",
      "Bethesda und MachineGames, laut der Seite von Gematsu. Zuvor gab es nur eine durchgesickerte Casting-Anzeige, veröffentlicht von MP1ST und am 26. Februar 2026 von VGC aufgegriffen.",
      "Entwicklung und Produktion sind bestätigt; die ursprüngliche Mitteilung habe ich nicht gelesen. Unbestätigt bleiben der Codename „Valkyrie“, die Figur Sofiya und die Motion-Capture-Termine aus der durchgesickerten Casting-Anzeige. Am 15. November war diese Karte noch ein Gerücht: Jetzt ist sie offiziell."],
    "The Elder Scrolls VI si chiama «Sentinel»": ["The Elder Scrolls VI heißt „Sentinel“",
      "Offizieller Titel: The Elder Scrolls VI: Sentinel, mit Logo, angekündigt in einem Video zum 40-jährigen Bestehen von Bethesda Game Studios. Sentinel ist die Hauptstadt von Hammerfell, aber laut Shacknews ist das Setting eine Schlussfolgerung aus Name und Logo und kein offizielles Detail; ein Medium (Digital Citizen) spricht dagegen von einer Bestätigung durch Bethesda, was ich nicht geprüft habe.",
      "Bethesda, mit Todd Howard, am 3. November 2026. Die Meldung war am 29. Oktober von Tom Warren von The Verge mit anonymen Quellen vorweggenommen worden.",
      "Titel und Logo. Plattformen, Erscheinungsfenster und Gameplay wurden nicht mitgeteilt. Jason Schreier von Bloomberg schrieb auf Bluesky, das Spiel sei noch mehr als zwei Jahre entfernt (Dexerto, 3. November): Das ist seine Schätzung, nicht die des Unternehmens. Der zuvor kursierende Termin 11. November traf nicht zu: Die Ankündigung kam am 3."],
    "Due remaster di Fallout prima di The Elder Scrolls VI": ["Zwei Fallout-Remaster vor The Elder Scrolls VI",
      "Ein Remaster von Fallout 3 und eines von Fallout: New Vegas sollen vor The Elder Scrolls VI erscheinen, das weiter entfernt sei, als viele erwarten.",
      "Der Insider Jez Corden, laut einer Zusammenfassung von Game Rant, die OpenCritic am 24. Mai 2026 erneut veröffentlichte.",
      "Bethesda hat kein Remaster angekündigt. Es sagt nur, dass The Elder Scrolls VI gut vorankommt, ohne Termin."],
    "PS6: 2027 o 2028?": ["PS6: 2027 oder 2028?",
      "Zwei widersprüchliche Versionen. Im Oktober 2025 schrieb ein NeoGAF-Nutzer, KeplerL2, 2027 sei „der Plan“, sofern es keine Verzögerungen gebe. Im April 2026 nannte ein Artikel von GamesRadar+ 2028 als wahrscheinlicher, wegen der seit Jahren steigenden Speicherkosten.",
      "KeplerL2 (ein Forennutzer, der laut VGC bereits korrekt über AMD-Hardware berichtet hatte) und eine Analyse von GamesRadar+ vom 23. April 2026, von Pulse aufgegriffen.",
      "Sony hat keinen Termin genannt. Mark Cerny sprach nur von „einigen Jahren“."],
    "La prossima Xbox è in sviluppo": ["Die nächste Xbox ist in Entwicklung",
      "Microsoft entwickelt gemeinsam mit AMD Xbox-Hardware der nächsten Generation.",
      "Sarah Bond, damals Präsidentin von Xbox, 21. Oktober 2025. Microsoft dementierte später, dass die Hardware-Pläne gestrichen worden seien.",
      "Die Existenz des Projekts. Ein Erscheinungstermin wurde nicht angekündigt."],
    "La prossima Xbox nel 2027, con chip AMD «Magnus»": ["Die nächste Xbox 2027, mit AMD-Chip „Magnus“",
      "Launch 2027, eine Konsole, die leistungsstärker als die PS6, aber teurer ist, ein Hybrid aus Konsole und PC. Ein oben zitierter Artikel spricht dagegen von Microsoft-Dokumenten, die auf einen Beginn der nächsten Generation nach 2028 hindeuten sollen: Das habe ich nicht geprüft.",
      "Der YouTuber Moore's Law is Dead, 13. Oktober 2025. Seine Schätzung hatte sich schon einmal geändert, von Ende 2026 auf 2027.",
      "Microsoft hat weder Termin noch Spezifikationen bestätigt."],
    "Prossimo Resident Evil principale verso il 2029": ["Nächstes Haupt-Resident-Evil Richtung 2029",
      "Der nächste Hauptteil, der vielleicht nicht „Resident Evil 10“ heißen wird, ziele auf 2029 und könnte sich bis 2031 verschieben. Ein Remake von Code: Veronica sei für die erste Hälfte 2027 geplant und eines von Resident Evil Zero für 2028.",
      "Der Leaker AestheticGamer (Dusk Golem) auf X, 8. März 2026. GamingBolt nannte es ein Gerücht. Er selbst warnt, Termine vorherzusagen sei „wie eine Wahrsagerin zu fragen“.",
      "Nichts. Capcom hat nicht bestätigt. Am 22. September 2026 sagte derselbe Leaker, das Remake von Code: Veronica könnte auf Herbst 2027 gerutscht sein: siehe die Karte unter „Dementierte, zurückgezogene oder geänderte Gerüchte“."],
    "The Duskbloods slitta al 2027": ["The Duskbloods wird auf 2027 verschoben",
      "Das Switch-2-Spiel von FromSoftware erscheint 2027 statt 2026, um Regeln und Balancing nach dem Netzwerktest zu verfeinern.",
      "FromSoftware, mit einem Beitrag auf dem X-Account des Spiels, 29. Oktober 2026.",
      "Die Verschiebung auf 2027. Kein genauer Termin. Einige Zusammenfassungen hatten es noch als Gerücht geführt."],
    "Ninja Theory: proposta di chiusura": ["Ninja Theory: Vorschlag zur Schließung",
      "Xbox hat mit den Mitarbeitern die Beratung über einen Vorschlag zur Schließung von Ninja Theory, dem Studio hinter Hellblade, begonnen, nachdem zwei Abkommen zum Verkauf gescheitert sind.",
      "Matt Booty, Verantwortlicher für Xbox-Inhalte, laut Aftermath vom 5. Oktober 2026 (am 6. aktualisiert).",
      "Der Schließungsvorschlag und die zwei gescheiterten Abkommen, mit der von Aftermath zitierten Erklärung von Xbox. Hellblade: Senua war für 2027 angekündigt: Der Artikel sagt nicht, was mit dem Spiel geschieht. Microsoft hatte bei der Veröffentlichung nicht auf die Anfrage geantwortet."],
    "BioWare chiude e il nuovo Mass Effect è cancellato": ["BioWare schließt und das neue Mass Effect wird gestrichen",
      "Das Studio schließt, und die frühe Entwicklung des nächsten Mass Effect wird gestoppt. EA kürzt etwa 3 % des weltweiten Personals.",
      "BioWare, mit einem Social-Media-Beitrag, 21. Oktober 2026. EA sprach in einem Memo an die Mitarbeiter von Umstrukturierung.",
      "Schließung und Streichung. Der Artikel zitiert keine direkte Erklärung von EA zur Schließung."],
    "Dietro la chiusura di BioWare ci sarebbe un nuovo Star Wars Battlefront": ["Hinter der BioWare-Schließung soll ein neues Star Wars Battlefront stehen",
      "EA wollte nicht Hunderte Millionen sowohl für Mass Effect als auch für ein Star-Wars-Projekt ausgeben und soll sich für einen nicht angekündigten Star-Wars-Shooter entschieden haben. Auch die Schulden von etwa 18 Milliarden Dollar nach der Übernahme und interne Kämpfe fallen ins Gewicht.",
      "Bloomberg, 30. Oktober 2026, laut Game Developer. Den Artikel von Bloomberg habe ich nicht geöffnet.",
      "Nichts. Weder EA noch Lucasfilm äußerten sich in den gelesenen Artikeln. Game Informer, das Bloomberg aufgreift, spricht von „Star Wars Battlefront III“, entwickelt mit Disney; Game Developer verwendet diesen Namen nicht. Am 3. November erneut geprüft."],
    "Xbox cancellerebbe la prossima console": ["Xbox würde die nächste Konsole streichen",
      "Microsoft habe seine Xbox-Konsole der nächsten Generation gestrichen und die Hardware aufgegeben, um auf Cloud und Software zu setzen.",
      "Ein ResetEra-Nutzer, SneakersSO, der sich auf Quellen im Team Xbox berief, Anfang Oktober 2025. Der Beitrag sagte, die Pläne seien „auf Eis gelegt“; in den sozialen Netzwerken wurde daraus „gestrichen“.",
      "Microsoft sagte Windows Central, es investiere aktiv in zukünftige Konsolen und in von Xbox entworfene und gebaute Geräte (Erklärung vom 6. Oktober 2025). Am 21. Oktober 2025 folgte die Bestätigung der Entwicklung mit AMD: siehe die Karte zur nächsten Xbox."],
    "Il leaker CYBERLEEK avrebbe la build PC di GTA VI": ["Der Leaker CYBERLEEK soll den PC-Build von GTA VI haben",
      "Der Leaker soll den kompletten PC-Build von GTA VI gehabt haben und drohte, ihn zu veröffentlichen, wenn Rockstar seine Forderungen nicht erfülle.",
      "Insider Gaming, das die Meldung veröffentlicht hatte.",
      "Insider Gaming hat den Artikel zurückgezogen und schrieb, er beruhe auf gefälschten Inhalten, die online kursieren: Die Meldung stützte sich auf einen Screenshot und eine Online-Diskussion, die sich als falsch erwiesen. Laut der Quelle stammte die Drohung wahrscheinlich von jemandem, der den Namen des Leakers benutzte. Der ursprüngliche Artikel wurde gelöscht, daher stütze ich mich auf den Bericht von Khel Now vom 23. August 2026."],
    "Un altro rinvio di GTA VI": ["Eine weitere Verschiebung von GTA VI",
      "Es kursierte das Gerücht einer neuen Verschiebung von GTA VI.",
      "Ein aus dem Zusammenhang gerissener Satz des Journalisten Jason Schreier in einem Podcast: Er hatte gesagt, eine weitere Verschiebung sei möglich, „weil es ein Videospiel ist“, und ein Release im Herbst würde ihn nicht überraschen.",
      "Schreier hat öffentlich klargestellt, nie gesagt zu haben, das Spiel werde erneut verschoben (Artikel vom 10. Januar 2026). Der Termin 19. November 2026 blieb bestehen, siehe oben."],
    "Un nuovo Star Fox per Switch 2 ad aprile 2026": ["Ein neues Star Fox für Switch 2 im April 2026",
      "Ein neues Star Fox für Switch 2 sollte im April 2026 vorgestellt und im selben Jahr veröffentlicht werden.",
      "Der Insider NateTheHate.",
      "Die Vorstellung fand im April nicht statt. Ein Artikel vom 2. Mai 2026 berichtet, der Insider habe gesagt, das Timing sei „daneben“ gewesen (so der Titel des Artikels). Seine vollständige Antwort habe ich nicht gelesen. Am 8. November erneut geprüft: Ein Bericht über die Nintendo-Ergebnisse (Otakukart, 5. November) führt Star Fox unter den Switch-2-Spielen mit 1,17 Millionen Exemplaren auf, das Spiel ist also später erschienen; Ankündigungs- und Erscheinungsdatum nicht geprüft."],
    "Il remake di Code: Veronica potrebbe slittare all'autunno 2027": ["Das Code-Veronica-Remake könnte sich auf Herbst 2027 verschieben",
      "Zuerst war von der ersten Hälfte 2027 die Rede. Am 22. September 2026 sagte der Leaker, es gebe eine „hohe Wahrscheinlichkeit“, dass es auf Herbst 2027 gerutscht sei, und bringt das mit Capcoms Abwesenheit bei der Tokyo Game Show in Verbindung.",
      "Dusk Golem, in einem Social-Media-Beitrag, von Gameranx als Gerücht aufgegriffen.",
      "Nichts. Im gelesenen Artikel äußert sich Capcom nicht. Capcom hat nur 2027 angekündigt, ohne Jahreszeit. Die Verbindung zur Tokyo Game Show ist eine Schlussfolgerung des Leakers, unbestätigt."]
  },
  c: {
    "Metro 2039": "PC, PS5, Xbox Series · Termin bei den The Game Awards 2026 angekündigt",
    "Tomb Raider: Legacy of Atlantis": "PS5, PC, Xbox Series, Switch 2 · von 2026 verschoben",
    "Fable": "PS5, Xbox Series, PC · Termin am 7. Juni 2026 angekündigt",
    "The Duskbloods": "Switch 2 · Termin bei den The Game Awards 2026 angekündigt, nach der Verschiebung auf 2027 vom 29. Oktober",
    "Resident Evil Requiem: Echoes of Spencer": "Bei den The Game Awards 2026 angekündigt",
    "Exodus": "PC, PS5, Xbox Series · bei den The Game Awards 2026 angekündigt",
    "Mariachi Legends": "Switch eShop · bei der Opening Night Live der Gamescom 2026 angekündigt",
    "God of War: Laufey": "PS5 · bei den The Game Awards 2026 angekündigt",
    "Final Fantasy VII Revelation e Turok: Origins": "Switch-/Switch-2-Versionen · bei der Opening Night Live der Gamescom 2026 angekündigt",
    "Mega Man: Dual Override": "Switch-/Switch-2-Version · bei der Opening Night Live der Gamescom 2026 angekündigt"
  },
  ct: { "Final Fantasy VII Revelation e Turok: Origins": "Final Fantasy VII Revelation und Turok: Origins" },
  v: {
    "Ace Combat 8: test video, «un ritorno abbagliante» (francese)": "Ace Combat 8: Video-Test, „eine blendende Rückkehr“ (Französisch)",
    "Ace Combat 8: ritrovi la stessa magia? (francese)": "Ace Combat 8: Findet man dieselbe Magie wieder? (Französisch)",
    "Ace Combat 8, video di anteprima da 21 minuti, 5 giugno 2026 (tedesco)": "Ace Combat 8, 21-minütiges Vorschau-Video, 5. Juni 2026 (Deutsch)",
    "Trailer con la guida ai sistemi di gioco, giugno 2026": "Trailer mit dem Leitfaden zu den Spielsystemen, Juni 2026"
  },
  e: {
    "Svilupparty 2026": "17. Ausgabe des Festes der italienischen Entwickler und Indie-Spiele, organisiert vom Verband IPID, mit kostenlosem Ausprobieren der Spiele. In der Ankündigung vom Januar genannte Titel: Slaps & Beans (mit Bud Spencer und Terence Hill), Retro Gadgets, Stonemachia, Simon The Sorcerer Origins und Terminator Survivors. Die Quelle nennt die Studios nicht. Einen Bericht über die Veranstaltung habe ich nicht gefunden.",
    "Gamescom 2026": "Opening Night Live am 25. August, moderiert von Geoff Keighley. Für die Messe bestätigte Spiele: Gears of War: E-Day, Fable, Onimusha: Way of the Sword, Ace Combat 8 und Crimson Desert. Aus der Opening Night Live: The Witcher III: Wild Hunt Remastered für Switch 2 ab 29. September 2026 und Mega Man: Dual Override 2027. Die Seite der ersten Quelle enthält Spuren früherer Ausgaben: Prüfe die Termine auf der offiziellen Seite nach.",
    "Tokyo Game Show 2026": "257.642 Besucher, etwas weniger als die 263.101 von 2025. Der fünfte Tag, der 21. September, wurde wegen eines nahenden Taifuns abgesagt. Der Titel eines anderen Artikels desselben Mediums nennt die nächste Ausgabe vom 16. bis 20. September 2027.",
    "Paris Games Week 2026": "Ausgabe „Playground“ zum 15-jährigen Bestehen der Messe. Spiele zum Ausprobieren: Alien: Isolation 2 und Persona 4 Revival von SEGA, Ace Combat 8 und Gundam Rogue Orbit von Bandai Namco, Marvel's Wolverine im PlayStation-Bereich. Auf der Hauptbühne eine Fortnite-Herausforderung des Creators Inoxtag. Die Quelle nennt sich widersprechende Ticketpreise, daher gebe ich sie nicht an.",
    "Lucca Comics & Games 2026": "60. Ausgabe, mit den Videospielen im Mittelpunkt. Gäste: Yoshinori Kitase, Hideki Kamiya und Mikael Kasurinen von Remedy. Spielbare Vorschauen von Plaion (Alien: Isolation 2, Stranger Than Heaven, Persona 4 Revival), Metaphor: ReFantazio auf Switch 2 und ein Bandai-Namco-Bereich von über 400 m². Turnier von EA Sports FC 27 mit nationalem Finale am 30. und 31. Oktober. Bilanz von IlVideogiocatore (3. November): etwa 345.000 Teilnehmer, mit geschätzten 800.000 Besuchern in der Stadt. Zu den Gästen gehörten auch Charles Cecil und Noah Falstein. CD Projekt Red zeigte eine Demo von Songs of the Past, einer für 2027 geplanten Erweiterung von The Witcher 3; unter den Italienern Nara Studio mit dem Trailer von Wonderful Neoran Valley. Nächste Ausgabe vom 28. Oktober bis 1. November 2027.",
    "The Game Awards 2026": "Live auf YouTube und Twitch. Grand Theft Auto VI gewann das Spiel des Jahres und weitere Preise (VGC spricht von insgesamt 8 Preisen; die Liste, die ich gelesen habe, zeigt 7: Game Direction, Narrative, Score & Music, Audio Design, Performance von Manni L. Perez und Action/Adventure). Weitere Gewinner: Phantom Blade Zero für Best Action, The Blood of Dawnwalker für Best RPG, Big Walk für Best Independent Game und Zelda: Ocarina of Time für Best Art Direction. Unter den Ankündigungen laut Tech Princess: Metro 2039 (4. Februar 2027), Resident Evil Requiem: Echoes of Spencer (19. März 2027), God of War: Laufey (20. Mai 2027, PS5) und ein neues BioShock ohne Termin. Italienische Gewinner oder Neuigkeiten zu Nara Studio habe ich nicht gefunden.",
    "Gamescom 2027": "Der Zeitraum umfasst die Fachbesuchertage: Der allgemeine Einlass ist vom 26. bis 29. August vorgesehen. Das Datum der Opening Night Live steht noch nicht fest."
  },
  n: {
    "Studio": "Nara Studio, Mailand. Unabhängiges italienisches Studio mit 15 Personen, die im Juni 2026 in voller Produktion aktiv sind. Es will klein bleiben (höchstens 20 Personen), kein AAA werden und erwägt einen Nachfolger, Merchandise und eine Animationsserie.",
    "Persone": "Cydonia (Francesco Cilurzo), Content Creator und Creative Director, der seine Community in 12 Jahren Streaming aufgebaut hat. Andrea Filippi, Art Director und Mitgründer.",
    "Il gioco": "Wonderful Neoran Valley, ein rundenbasierter Roguelite-Monstersammler. Über 70 Kreaturen namens Neoran, die nicht gefangen, sondern im Dialog überzeugt werden; der Protagonist, der Knight, hat die Gabe der Vorahnung. Genannte Inspirationen: Pokémon, Shin Megami Tensei, Slay the Spire, Balatro, Inscryption. Der Trailer vom März zeigt eine Horror-Wendung.",
    "Uscita": "2028. Die Ankündigung vom Februar nennt März 2028; der Trailer vom Oktober sagt nur das Jahr. Ein genaueres Datum habe ich nicht gefunden.",
    "Piattaforme": "Nicht einheitlich. Februar: nur PC, mit Switch 2 gekoppelt an 400.000 Euro. Juni und Oktober: PC, PS5 und Switch 2. Am 28. Oktober schreibt Open, für einen Port auf PlayStation oder Xbox sei möglicherweise ein externer Partner nötig, daher ist PS5 zum Launch unklar. Die Seite des Spiels bei Gematsu nennt PC, PS5 und Switch 2, Release 2028, mit Nara Studio als Entwickler und Publisher.",
    "Raccolta fondi": "Kickstarter endete mit etwa 920.000 Euro von über 14.000 Unterstützern, etwa 3.000 aus dem Ausland. Open nennt es das am meisten finanzierte italienische Videospiel auf Kickstarter: Das ist die Aussage des Artikels, ich habe sie nicht geprüft. Das ursprüngliche Ziel lag bei 100.000 Euro und wurde in etwa 10 Minuten erreicht. Vgmag (24. September) schreibt „über eine Million Dollar“: eine Dollar-Zahl, die ich nicht geprüft habe.",
    "Doppiaggio": "Troy Baker für den Knight und Ben Starr für den Drachen Iris.",
    "Prossimi passi": "Im Juni kündigte Cydonia wichtige Neuigkeiten bis Jahresende an, und etwa 1.900 Personen nehmen als Alpha- und Beta-Tester teil. Das Studio zielt nun auf den ausländischen Markt, besonders auf Japan.",
    "Editori e Giappone": "Laut Open beschreibt Cilurzo den Publishing-Sektor als komplexes Labyrinth mit wenig Investitionen, und Filippi sagt, ein Publisher, der das ganze Projekt finanziert, setze der Kreativität Grenzen. Das Studio könnte dennoch einen Dritten für Marketing im Ausland, Lokalisierung und Konsolen-Ports nutzen. Filippi berichtet von großem Interesse aus Japan und einem Beitrag des Studios mit 3,5 Millionen Aufrufen.",
    "Lucca 2026": "Stand in der Sala Canova vom 28. Oktober bis 1. November mit täglichen Meet & Greets und, zum ersten Mal, offiziellem Merchandise. Am 30. Oktober war eine Watchparty des Trailers im Teatro del Giglio mit Fragen und Antworten geplant. Neue Key Art von LRNZ; Cydonia bestätigte eine große Überarbeitung des Knight."
  },
  t: {
    "27 feb 2026": "Ankündigung und Start des Kickstarters. Das Ziel von 100.000 Euro wurde in etwa 10 Minuten erreicht, zum Zeitpunkt des Artikels über 300.000 Euro. Release für März 2028 geplant, nur PC.",
    "1 mar 2026": "Über 570.000 Dollar, etwa 570 % des Ziels, von fast 8.000 Unterstützern. Ziel in 20 Minuten verdoppelt; neuer Trailer mit einer Horror-Wendung.",
    "11 mar 2026": "Über 800.000 Dollar, mehr als das Siebenfache des Ziels, noch 18 Tage bis zum Ende. Zusatzziele: endloser Modus, eine Switch-2-Version, weitere Kreaturen, neue Missionen und Unabhängigkeit ohne Publisher.",
    "11 giu 2026": "Interview mit Cydonia: über 918.000 Euro gesammelt, 15 Personen im Team, Spiel in voller Produktion, etwa 1.900 Tester. Plattformen: PC, PS5 und Switch 2.",
    "24 set 2026": "Neuer Trailer für den 27. Oktober um 15:00 Uhr angekündigt, live auf Cydonias Twitch-Kanal, mit neuer Key Art von LRNZ. Präsenz in Lucca angekündigt.",
    "12 ott 2026": "Eigener Stand in Lucca bestätigt, in der Sala Canova vom 28. Oktober bis 1. November. Cydonia bestätigt eine große Überarbeitung des Protagonisten.",
    "27 ott 2026": "Neuer Trailer „Welcome to the Valley“ erscheint, laut Gematsu. Die Uhrzeit 15:00 und der Twitch-Kanal stammen aus der Ankündigung vom 24. September.",
    "28 ott 2026": "Trailer „Welcome to the Valley“ mit neuen Kampfmechaniken und drei neuen Kreaturen (Fortuna, Alacris, Biskem). Laut Open wurde er bei Lucca Comics & Games vorgestellt. Kickstarter bei etwa 920.000 Euro von über 14.000 Unterstützern geschlossen; das Spiel steht auf Wunschlisten bei Steam. Release 2028.",
    "30 ott 2026": "Watchparty des Trailers im Teatro del Giglio in Lucca, mit Fragen und Antworten mit dem Team."
  },
  sn: {
    "Kunos Simulazioni e Digital Bros (505 Games)": "Kunos Simulazioni und Digital Bros (505 Games)",
    "IPID e la scena indie italiana": "IPID und die italienische Indie-Szene",
    "Electronic Arts e BioWare": "Electronic Arts und BioWare",
    "Ubisoft e Vantage Studios": "Ubisoft und Vantage Studios"
  },
  s: {
    "Nara Studio|28 ott 2026": "Neuer Trailer von Wonderful Neoran Valley, mit dem Kickstarter bei etwa 920.000 Euro von über 14.000 Unterstützern geschlossen. Release 2028. Alle Details stehen auf der Karte Nara Studio.",
    "Milestone|26 mar 2026": "Screamer, der Neustart des legendären Rennspiels der 90er, erscheint für PS5, Xbox Series und PC. Multiplayer.it bewertet es mit 7/10 und sammelt 22 Wertungen der Presse, von 5 bis 9,5.",
    "Milestone|17 lug 2026": "Interview mit CEO Luisa Bixio: Milestone sagt, es sei selbstfinanziert und profitabel und von den Kürzungen des Embracer-Konzerns ausgenommen geblieben. Sie weist darauf hin, dass es in Italien an struktureller Unterstützung und Anreizen fehlt: Die Steuergutschrift für Videospiele kam spät und beträgt etwa 2–3 % der Mittel für den Film. Frauen machen etwa 18 % der Beschäftigten aus.",
    "Kunos Simulazioni e Digital Bros (505 Games)|3 giu 2026": "Assetto Corsa EVO, im Early Access auf Steam mit 505 Games als Publisher, erhält das Update 0.7: fünf neue Autos, darunter der Audi R8 LMS GT3 Evo II und der Porsche 935, ein erstes SDK zum Erstellen von Autos, das Safety-Rating-System und ein neues Partikelsystem.",
    "Kunos Simulazioni e Digital Bros (505 Games)|14 nov 2023": "Historischer Kontext: Digital Bros kündigte Entlassungen von etwa 30 % des weltweiten Personals an, vor allem in den Studios, sowie eine Strategie mit Fortsetzungen und weniger, aber teureren Produktionen.",
    "IPID e la scena indie italiana|8-10 mag 2026": "Svilupparty erreicht in Bologna die 17. Ausgabe, mit kostenlosem Ausprobieren der Spiele. In der Ankündigung vom Januar genannte Titel: Slaps & Beans (mit Bud Spencer und Terence Hill), Retro Gadgets, Stonemachia, Simon The Sorcerer Origins und Terminator Survivors. Der Artikel nennt die Studios nicht, die sie entwickeln.",
    "Nintendo|5 nov 2026": "Ergebnisse des ersten Halbjahrs des Geschäftsjahres (April–September 2026): Switch 2 insgesamt bei 26,35 Millionen verkauften Konsolen, davon 6,49 Millionen im Zeitraum. Operativer Gewinn bei 216,5 Milliarden Yen (+49,1 %), Umsatz bei 966 Milliarden (−12,1 %). Jahresprognosen bestätigt. Unter den Switch-2-Spielen: Splatoon Raiders 2,42 Millionen Exemplare, Fire Emblem: Fortune's Weave 1,34 Millionen, Star Fox 1,17 Millionen.",
    "Nintendo|8 set 2026": "Im September-Direct kündigt es The Legend of Zelda: Ocarina of Time als Remake für Switch 2 an, erscheint am 5. November.",
    "Capcom|28 lug 2026": "Erstes Quartal (April–Juni 2026): Resident Evil Requiem übertrifft 8 Millionen Exemplare, Pragmata übertrifft 2,5 Millionen, operativer Gewinn bei 41,05 Milliarden Yen (+66,9 %).",
    "Bandai Namco|9 ott 2026": "Ace Combat 8: Wings of Theve übertrifft in der ersten Woche 1 Million Exemplare, am schnellsten in der Serie, laut den offiziellen Profilen des Spiels.",
    "Bethesda Game Studios (Microsoft)|3 nov 2026": "Todd Howard kündigt Titel und Logo von The Elder Scrolls VI: Sentinel in einem Video zum 40-jährigen Bestehen des Studios an. Plattformen, Erscheinungsfenster und Gameplay wurden nicht mitgeteilt. Jason Schreier von Bloomberg schreibt, das Spiel sei noch mehr als zwei Jahre entfernt: Das ist seine Schätzung, nicht die des Unternehmens.",
    "Xbox Game Studios (Microsoft)|5-6 ott 2026": "Ninja Theory (Hellblade) hat mit Entlassungen begonnen. Matt Booty sagt, zwei Abkommen zum Verkauf des Studios seien gescheitert, und Xbox beginnt die Beratung mit den Mitarbeitern über einen Schließungsvorschlag und prüft andere Wege. Hellblade: Senua war für 2027 angekündigt; Project Mara war im Juni gestrichen worden.",
    "Xbox Game Studios (Microsoft)|lug 2026": "Microsoft streicht 1.600 Stellen und nimmt Double Fine, Compulsion, Undead Labs und Ninja Theory aus seinem Portfolio. Double Fine und Compulsion werden unabhängig; Undead Labs wird unabhängig und gehört den Mitarbeitern. Arkane soll über seine Zukunft verhandeln: berichtet, nicht bestätigt.",
    "Electronic Arts e BioWare|21 ott 2026": "BioWare schließt und das neue Mass Effect wird gestrichen; EA spricht von Umstrukturierung, mit Kürzungen von etwa 3 % des weltweiten Personals.",
    "Electronic Arts e BioWare|30 ott 2026": "Laut Bloomberg soll ein neues Star Wars Battlefront hinter der Entscheidung stehen. EA und Lucasfilm äußerten sich in den gelesenen Artikeln nicht: siehe die Karte unter Gerüchte.",
    "Ubisoft e Vantage Studios|22 nov 2025": "Tencent schließt die Investition von 1,16 Milliarden Euro in Vantage Studios (Assassin's Creed, Far Cry, Rainbow Six) ab, für einen wirtschaftlichen Anteil von 26,32 %. Ubisoft behält die Kontrolle. Vantage ist seit dem 1. Oktober 2025 operativ.",
        "Microsoft (Xbox)|8 dic 2026": "Xbox schloss das Geschäftsjahr 2026 (Ende 30. Juni) mit 21,79 Mrd. Dollar Umsatz ab, minus 7 %: Inhalte und Dienste -5 %, Hardware -29 % wegen weniger verkaufter Konsolen (Microsoft-Jahresbericht). Auf der Hauptversammlung am 8. Dezember sprach CFO Amy Hood von mehr Gewicht auf große Spiele und Wert für die Spieler. Am 2. Dezember strich Xbox die vorherige Concept-Approval für Entwickler (bis zu 14 Arbeitstage gespart; Identitäts-, Rechts-, Sicherheits- und Zertifizierungsprüfungen bleiben) und erlaubt ID@Xbox-Mitgliedern, eine Retail-Konsole als Devkit zu nutzen.",
    "Sony (PlayStation)|30 dic 2026": "PlayStation-Plus-Monatsspiele für Januar 2027, vom 5. Januar bis 1. Februar für alle Stufen: Ghost of Yōtei Legends (PS5, eigenständig, ohne Hauptspiel), Kena: Bridge of Spirits (PS5/PS4), Party Animals (PS5) und Tails of Iron 2: Whiskers of Winter (PS5/PS4). Die Auswahl kann je nach Region abweichen.",
    "Sony (PlayStation)|5 nov 2026": "Quartal Juli-September 2026 des Segments Game & Network Services (Sony-Ergebnisse vom 5. November): Umsatz 1.208,5 Mrd. Yen (+8,6 %), Betriebsgewinn 220,1 Mrd. Yen (+82,8 %, Marge rund 18,2 %). Im Quartal ausgelieferte PS5: 2,6 Mio. (-35 %); verkaufte PS4-/PS5-Spiele 88,2 Mio. (+9,8 %). Im November überschritt die PS5 insgesamt 100 Mio. Sony setzte den 1. Dezember 2027 als letzte Disc-Bestellfrist für neue PlayStation-Spiele: ab Januar 2028 keine Disc-Produktion mehr für neue Titel (Nachpressungen bestehender Titel bleiben möglich).",
"Sports Interactive (SEGA)|21 ott 2026": "Football Manager 27 erscheint am 10. November, mit kostenloser Vorschau vom 29. Oktober bis 3. November auf PC und Mac. Es folgt auf FM26, das wegen Bugs und fehlender Funktionen kritisiert wurde: Das Studio räumte ein, die Erwartungen nicht erfüllt zu haben."
  },
  g: {
    ace: "Flug und Action · erschienen am 2. Oktober 2026 · PS5, Xbox Series, PC",
    gears: "Third-Person-Shooter · erschienen im Oktober 2026 · Xbox Series X|S, PC",
    arc: "Third-Person-Extraction-Shooter · erschienen am 30. Oktober 2025 · PS5, Xbox Series, PC",
    wow: "MMORPG · erschienen am 4. November 2026 · nur PC",
    cv: "Action mit Karten-Erkundung · erschienen am 14. oder 15. Oktober 2026 (die Quellen widersprechen sich) · PC, Switch, PS5, Xbox Series",
    mio: "Science-Fiction-Metroidvania · erschienen am 20. Januar 2026 · PC, PS5, Xbox Series, Switch, Switch 2",
    yoshi: "Platformer · Mai 2026",
    bubsy: "Platformer · Mai 2026",
    mixtape: "Musikalisches Erzähl-Adventure · Mai 2026",
    zelda: "Abenteuer · erschienen am 5. November 2026 · Switch 2 · 5,2 Millionen Exemplare in vier Tagen (Nintendo-Angabe)",
    screamer: "Arcade-Rennspiel mit Kampf · entwickelt von Milestone (Italien) · erschienen am 26. März 2026 · PS5, Xbox Series, PC",
    fe: "Taktisches Rollenspiel · erschienen am 17. September 2026 · Switch 2 · Intelligent Systems",
    splat: "Einzelspieler-Ableger · erschienen in der Woche des 21. Juli 2026 · Switch 2",
    fm: "Fußball-Management · Release am 10. November 2026 · kostenlose Vorschau vom 29. Oktober bis 3. November auf PC und Mac",
    nvd: "Roguelite-Monstersammler · Nara Studio (Mailand) mit Cydonia · Release für 2028 geplant · Plattformen in den Quellen nicht einheitlich"
  }
};

/* ---------- Giochi e articoli ----------
 * GAMES: un gioco = id, genere, nome, riga descrittiva, dati aggregati.
 * ARTICLES: una scheda = gioco, testata, lingua, data, riassunto originale + traduzioni it/en/de, link. */
var GAMES = [
  { id: "ace", genre: "volo", name: "Ace Combat 8: Wings of Theve", meta: "Volo e azione · uscito il 2 ottobre 2026 · PS5, Xbox Series, PC",
    agg: [["Metacritic", "87/100", "su 88 recensioni"], ["PC", "86", "· PS5 87 · Xbox Series 90"], ["OpenCritic", "88", "di media tra i critici principali, 98% lo consiglia"], ["Vendite", "1 milione", "in una settimana, annuncio Bandai Namco del 9 ottobre"]] },
  { id: "gears", genre: "shooter", name: "Gears of War: E-Day", meta: "Sparatutto in terza persona · uscito a ottobre 2026 · Xbox Series X|S, PC",
    agg: [["Metacritic", "88/100", "su 49 recensioni, 95% positive"]] },
  { id: "arc", genre: "shooter", name: "ARC Raiders", meta: "Sparatutto di estrazione in terza persona · uscito il 30 ottobre 2025 · PS5, Xbox Series, PC",
    agg: [["Metacritic", "87/100", ""]] },
  { id: "wow", genre: "mmo", name: "World of Warcraft: Forever", meta: "MMORPG · uscito il 4 novembre 2026 · solo PC", agg: [] },
  { id: "cv", genre: "metroid", name: "Castlevania: Belmont's Curse", meta: "Azione con esplorazione a mappa · uscito il 14 o 15 ottobre 2026 (le fonti non concordano) · PC, Switch, PS5, Xbox Series",
    agg: [["OpenCritic", "85/100", "su circa 60 recensioni, 98% lo consiglia"]] },
  { id: "mio", genre: "metroid", name: "MIO: Memories in Orbit", meta: "Metroidvania di fantascienza · uscito il 20 gennaio 2026 · PC, PS5, Xbox Series, Switch, Switch 2", agg: [] },
  { id: "yoshi", genre: "platform", name: "Yoshi and the Mysterious Book", meta: "Platform · maggio 2026", agg: [] },
  { id: "bubsy", genre: "platform", name: "Bubsy 4D", meta: "Platform · maggio 2026", agg: [] },
  { id: "mixtape", genre: "narr", name: "Mixtape", meta: "Avventura narrativa musicale · maggio 2026", agg: [] },
  { id: "zelda", genre: "avv", name: "The Legend of Zelda: Ocarina of Time (remake)", meta: "Avventura · uscito il 5 novembre 2026 · Switch 2 · 5,2 milioni di copie in quattro giorni (dato Nintendo)", agg: [] },
  { id: "screamer", genre: "corse", name: "Screamer", meta: "Corse arcade con combattimento · sviluppato da Milestone (Italia) · uscito il 26 marzo 2026 · PS5, Xbox Series, PC",
    agg: [["Voti raccolti da Multiplayer.it", "22", "da 5 a 9,5; il più frequente è 8"]] },
  { id: "fe", genre: "gdr", name: "Fire Emblem: Fortune's Weave", meta: "GdR tattico · uscito il 17 settembre 2026 · Switch 2 · Intelligent Systems",
    agg: [["Metacritic", "89", "al 16 settembre"], ["Vendite", "1,34 milioni", "dato Nintendo riportato da Otakukart"]] },
  { id: "splat", genre: "avv", name: "Splatoon Raiders", meta: "Spin-off per giocatore singolo · uscito nella settimana del 21 luglio 2026 · Switch 2",
    agg: [["OpenCritic", "80", ""], ["Metacritic", "81", ""], ["Vendite", "2,42 milioni", "dato Nintendo riportato da Otakukart"]] },
  { id: "fm", genre: "gest", name: "Football Manager 27", meta: "Gestionale calcistico · uscito il 10 novembre 2026 · prova gratuita dal 29 ottobre al 3 novembre su PC e Mac", agg: [] },
  { id: "nvd", genre: "gdr", name: "Wonderful Neoran Valley", meta: "Monster collector roguelite · Nara Studio (Milano) con Cydonia · uscita prevista nel 2028 · piattaforme non coerenti tra le fonti",
    agg: [["Kickstarter", "circa 920.000 €", "da oltre 14.000 sostenitori, concluso"]] }
];
var ARTICLES = [
  /* Ace Combat 8 */
  { game: "ace", outlet: "Game Informer", lang: "en", langName: "Inglese", kind: "Recensione", date: "14 ott 2026", author: "Eric Van Allen", score: "",
    orig: "Reviewed on PC and marked as a must-play. The review sees the game building on the 2019 predecessor that revived the series.",
    it: "Recensito su PC e segnalato come da giocare. La recensione lo vede come la continuazione del capitolo del 2019 che ha rilanciato la serie.",
    en: "Reviewed on PC and marked as a must-play. The review sees the game building on the 2019 predecessor that revived the series.",
    de: "Auf PC getestet und als Must-play ausgezeichnet. Die Rezension sieht das Spiel als Fortsetzung des Teils von 2019, der die Reihe wiederbelebt hat.",
    url: "https://gameinformer.com/review/ace-combat-8-wings-of-theve/soaring-higher-than-ever" },
  { game: "ace", outlet: "IGN", lang: "en", langName: "Inglese", kind: "Recensione", date: "20 ott 2026", author: "", score: "",
    orig: "IGN calls it a remarkable achievement for Project Aces, with an excellent story and some of the best aerial combat the series has had.",
    it: "IGN lo definisce un risultato notevole per Project Aces, con un'ottima storia e alcuni dei migliori combattimenti aerei della serie.",
    en: "IGN calls it a remarkable achievement for Project Aces, with an excellent story and some of the best aerial combat the series has had.",
    de: "IGN nennt es eine bemerkenswerte Leistung von Project Aces, mit einer hervorragenden Geschichte und einigen der besten Luftkämpfe, die die Reihe je hatte.",
    url: "https://opencritic.com/outlet/56/ign", note: "Elenco delle recensioni IGN su OpenCritic" },
  { game: "ace", outlet: "TheSixthAxis", lang: "en", langName: "Inglese", kind: "Recensione", date: "25 set 2026", author: "Dom Leighton", score: "9/10",
    orig: "The guns now use a revised hitbox and are more reliable than in earlier games in the series.",
    it: "Le armi usano una hitbox rivista e sono più affidabili che nei capitoli precedenti della serie.",
    en: "The guns now use a revised hitbox and are more reliable than in earlier games in the series.",
    de: "Die Waffen verfügen nun über eine überarbeitete Hitbox und sind zuverlässiger als in früheren Teilen der Reihe.",
    url: "https://www.thesixthaxis.com/2026/09/25/ace-combat-8-wings-of-theve-review/" },
  { game: "ace", outlet: "Push Square", lang: "en", langName: "Inglese", kind: "Recensione", date: "", author: "", score: "",
    orig: "The most sure-footed entry so far: punchy flying refined, a more cinematic story, and voice acting that is cheesy in the right way.",
    it: "Il capitolo più sicuro di sé finora: volo incisivo rifinito, storia più cinematografica e doppiaggio sopra le righe nel modo giusto.",
    en: "The most sure-footed entry so far: punchy flying refined, a more cinematic story, and voice acting that is cheesy in the right way.",
    de: "Der bislang selbstsicherste Teil der Reihe: verfeinertes, knackiges Fluggefühl, eine filmischere Geschichte und eine Synchronisation, die auf die richtige Art übertrieben ist.",
    url: "https://pushsquare.com/reviews/ps5/ace-combat-8-wings-of-theve" },
  { game: "ace", outlet: "TechRadar", lang: "en", langName: "Inglese", kind: "Recensione", date: "", author: "", score: "",
    orig: "The reviewer enjoys the Top Gun fantasy and the flying, but wishes fewer cutscenes got in the way.",
    it: "Il recensore apprezza la fantasia alla Top Gun e il volo, ma vorrebbe meno filmati a interrompere l'azione.",
    en: "The reviewer enjoys the Top Gun fantasy and the flying, but wishes fewer cutscenes got in the way.",
    de: "Der Rezensent genießt die Top-Gun-Fantasie und das Fliegen, wünscht sich aber weniger Zwischensequenzen, die dazwischenfunken.",
    url: "https://techradar.com/gaming/ace-combat-8-wings-of-theve-review" },
  { game: "ace", outlet: "GameStar", lang: "de", langName: "Tedesco", kind: "Recensione", date: "", author: "", score: "",
    orig: "Nach langer Pause gibt es wieder richtig gute Luftkampf-Action. Laut Redaktion liegt die Wertung sogar über der des Vorgängers. Der volle Test steht hinter der Plus-Bezahlschranke.",
    it: "Dopo una lunga pausa torna un ottimo combattimento aereo. Secondo la redazione il voto supera persino quello del predecessore. Il test completo è dietro l'abbonamento Plus.",
    en: "After a long break, there is once again really good aerial combat action. According to the editorial team, the score is even higher than its predecessor's. The full review is behind the Plus paywall.",
    de: "Nach langer Pause gibt es wieder richtig gute Luftkampf-Action. Laut Redaktion liegt die Wertung sogar über der des Vorgängers. Der volle Test steht hinter der Plus-Bezahlschranke.",
    url: "https://www.gamestar.de/artikel/alle-artikel,9100,newest,p9/", note: "Elenco articoli GameStar: cerca «Ace Combat 8 im Test»",
    video: { kind: "Anteprima video", label: "GameStar: video su Ace Combat 8", url: "https://www.gamestar.de/videos/ace-combat-8-wings-of-theve,16999_138/" } },
  { game: "ace", outlet: "Game8", lang: "ja", langName: "Giapponese", kind: "Recensione", date: "", author: "", score: "95/100",
    orig: "『エースコンバット8』を95点と高く評価。一人称視点のストーリーの没入感と、僚機指示や特殊兵装による戦術的な空戦が魅力とされている。重めの操作感には慣れが必要。",
    it: "Valutato 95 su 100. Si apprezzano l'immersione della storia in prima persona e il combattimento tattico con ordini ai gregari e armi speciali. I comandi pesanti richiedono un po' di abitudine.",
    en: "Rated 95 out of 100. Highlights include the immersion of the first-person story and the tactical aerial combat using wingman orders and special weapons. The heavy controls take some getting used to.",
    de: "Mit 95 von 100 Punkten hoch bewertet. Gelobt werden die Immersion der Geschichte aus der Egoperspektive und die taktischen Luftkämpfe mit Befehlen an die Flügelmänner und Spezialwaffen. Die schwere Steuerung erfordert etwas Eingewöhnung.",
    url: "https://game8.jp/ps5/820369", note: "Scritta sulla base dell'accesso anticipato su Steam" },
  { game: "ace", outlet: "Den Faminico Gamer", lang: "ja", langName: "Giapponese", kind: "Notizia", date: "", author: "", score: "",
    orig: "Metacriticの平均は87点(88件)。PC版は86点、PS5版は87点、Xbox Series X版は90点と、どの機種でも高評価。",
    it: "Media Metacritic 87 su 88 recensioni: 86 su PC, 87 su PS5, 90 su Xbox Series X. Accoglienza alta su tutte le piattaforme.",
    en: "Metacritic average of 87 across 88 reviews: 86 on PC, 87 on PS5, 90 on Xbox Series X. Strong reception on all platforms.",
    de: "Metacritic-Durchschnitt von 87 aus 88 Rezensionen: 86 auf PC, 87 auf PS5, 90 auf Xbox Series X. Hohe Bewertungen auf allen Plattformen.",
    url: "https://news.denfaminicogamer.jp/news/2609282t" },
  { game: "ace", outlet: "Famitsu", lang: "ja", langName: "Giapponese", kind: "Speciale", date: "1 ott 2026", author: "", score: "",
    orig: "週刊ファミ通2026年10月15日号に、発売記念として全16ページの特集を掲載。図解付きで、飛行ゲーム未経験の人にも分かりやすく解説している。",
    it: "Il numero del 15 ottobre 2026 di Weekly Famitsu ha uno speciale di 16 pagine per il lancio, con schemi pensati anche per chi non ha mai giocato a un simulatore di volo. È una guida, non una recensione.",
    en: "The October 15, 2026 issue of Weekly Famitsu features a 16-page launch special, with diagrams designed also for people who have never played a flight game. It is a guide, not a review.",
    de: "Die Ausgabe der Weekly Famitsu vom 15. Oktober 2026 enthält ein 16-seitiges Special zum Launch, mit Schaubildern, die auch für Menschen gedacht sind, die noch nie ein Flugspiel gespielt haben. Es handelt sich um einen Guide, nicht um eine Rezension.",
    url: "https://www.famitsu.com/article/202609/89138" },
  { game: "ace", outlet: "Smartworld", lang: "it", langName: "Italiano", kind: "Recensione", date: "", author: "Lorenzo Delli", score: "",
    orig: "Il gioco diventa più stratificato senza perdere l'anima arcade. La squadra è parte concreta del sistema, le missioni complesse cambiano obiettivo in fretta e Ace Combat Online è il multiplayer più ampio della serie.",
    it: "",
    en: "The game becomes more layered without losing its arcade soul. The squadron is a concrete part of the system, complex missions change objectives quickly, and Ace Combat Online is the series' largest multiplayer mode.",
    de: "Das Spiel wird vielschichtiger, ohne seine Arcade-Seele zu verlieren. Die Staffel ist ein konkreter Teil des Systems, komplexe Missionen wechseln schnell ihre Ziele, und Ace Combat Online ist der größte Multiplayer-Modus der Reihe.", url: "https://www.smartworld.it/recensioni/ace-combat-8-wings-of-theve" },
  { game: "ace", outlet: "Open", lang: "it", langName: "Italiano", kind: "Recensione", date: "19 ott 2026", author: "Riccardo Lichene", score: "",
    orig: "Il primo impatto è disorientante per chi non ha mai pilotato un caccia, ma una volta in volo comandi, gestione delle risorse e ritmo funzionano. Un gioco che conquista anche i novizi.",
    it: "",
    en: "The first impression is disorienting for anyone who has never piloted a fighter jet, but once airborne, the controls, resource management and pacing work. A game that wins over newcomers too.",
    de: "Der erste Eindruck ist verwirrend für alle, die noch nie einen Kampfjet gesteuert haben, doch einmal in der Luft funktionieren Steuerung, Ressourcenmanagement und Tempo. Ein Spiel, das auch Neulinge für sich gewinnt.", url: "https://www.open.online/2026/10/19/ace-combat-8-wings-of-theve-videogioco-recensione/" },
  { game: "ace", outlet: "Journal du Geek", lang: "fr", langName: "Francese", kind: "Recensione", date: "", author: "", score: "",
    orig: "Le test le compare à Top Gun Maverick. Les missions se répètent un peu, mais l'histoire donne envie de continuer. Les attaques au sol, en vol rasant, sont plus délicates.",
    it: "Il test lo paragona a Top Gun Maverick. Le missioni si ripetono un po', ma la storia spinge a continuare. Gli attacchi a terra, volando a bassa quota, sono più difficili.",
    en: "The review compares it to Top Gun Maverick. The missions repeat a little, but the story makes you want to keep going. Ground attacks at low altitude are more difficult.",
    de: "Der Test vergleicht es mit Top Gun Maverick. Die Missionen wiederholen sich ein wenig, aber die Geschichte motiviert zum Weiterspielen. Bodenangriffe im Tiefflug sind schwieriger.",
    url: "https://www.journaldugeek.com/test/test-ace-combat-8-le-top-gun-maverick-du-jeu-davion/" },
  { game: "ace", outlet: "Spider's Web", lang: "pl", langName: "Polacco", kind: "Recensione", date: "ott 2026", author: "", score: "",
    orig: "Zdaniem autora to jedna z najlepszych kampanii dla jednego gracza w tym roku i najlepsza część serii w nowożytnej historii. Osobny tryb online jest duży i dopracowany.",
    it: "Secondo l'autore è una delle migliori campagne single player dell'anno e il miglior capitolo della serie in tempi moderni. La modalità online separata è ampia e curata.",
    en: "According to the author, it is one of the best single-player campaigns of the year and the best entry in the series in modern times. The separate online mode is large and polished.",
    de: "Laut Autor ist es eine der besten Einzelspieler-Kampagnen des Jahres und der beste Teil der Reihe in der modernen Ära. Der separate Online-Modus ist groß und sorgfältig ausgearbeitet.",
    url: "https://spidersweb.pl/2026/10/ace-combat-8-jest-wybitne-opinia-recenzja-oceny.html" },
  { game: "ace", outlet: "Cultura Geek", lang: "es", langName: "Spagnolo", kind: "Recensione", date: "", author: "", score: "",
    orig: "Destaca una campaña de unas 20 horas, un modo online enorme y una historia inesperada, tras una séptima entrega que dividió opiniones.",
    it: "Si sottolineano una campagna di circa 20 ore, una modalità online enorme e una storia inattesa, dopo un settimo capitolo che aveva diviso il pubblico.",
    en: "It highlights a campaign of around 20 hours, a huge online mode and an unexpected story, following a seventh entry that divided opinion.",
    de: "Hervorgehoben werden eine Kampagne von rund 20 Stunden, ein riesiger Online-Modus und eine unerwartete Geschichte, nach einem siebten Teil, der die Meinungen gespalten hatte.",
    url: "https://culturageek.com.ar/review-ace-combat-8-wings-of-theve/" },

  /* Gears of War: E-Day */
  { game: "gears", outlet: "IGN", lang: "en", langName: "Inglese", kind: "Recensione", date: "12 ott 2026", author: "", score: "",
    orig: "IGN praises the story campaign and an excellent multiplayer suite, singling out the evolved Horde Siege co-op mode.",
    it: "IGN elogia la campagna narrativa e un ottimo comparto multiplayer, con una menzione per la modalità cooperativa Horde Siege, evoluta rispetto al passato.",
    en: "IGN praises the story campaign and an excellent multiplayer suite, singling out the evolved Horde Siege co-op mode.",
    de: "IGN lobt die Story-Kampagne und ein hervorragendes Multiplayer-Angebot und hebt besonders den weiterentwickelten kooperativen Modus Horde Siege hervor.",
    url: "https://opencritic.com/outlet/56/ign", note: "Elenco delle recensioni IGN su OpenCritic" },
  { game: "gears", outlet: "The Shortcut", lang: "en", langName: "Inglese", kind: "Sintesi dei voti", date: "", author: "", score: "Metacritic 88",
    orig: "Critics call the combat the series' best in years, helped by better movement. The most common complaint is the story, which some reviewers found too thin on the Marcus and Dom relationship. Most reviews cover the campaign only.",
    it: "I critici definiscono il combattimento il migliore della serie da anni, grazie a un movimento migliorato. La critica più frequente riguarda la storia, giudicata da alcuni troppo povera sul rapporto tra Marcus e Dom. La maggior parte delle recensioni copre solo la campagna.",
    en: "Critics call the combat the series' best in years, helped by better movement. The most common complaint is the story, which some reviewers found too thin on the Marcus and Dom relationship. Most reviews cover the campaign only.",
    de: "Kritiker bezeichnen die Kämpfe als die besten der Reihe seit Jahren, unterstützt durch eine verbesserte Bewegung. Der häufigste Kritikpunkt ist die Geschichte, die manche Rezensenten in Bezug auf die Beziehung zwischen Marcus und Dom als zu dünn empfanden. Die meisten Rezensionen behandeln nur die Kampagne.",
    url: "https://www.theshortcut.com/p/gears-of-war-e-day-review-roundup" },
  { game: "gears", outlet: "Gamekult", lang: "fr", langName: "Francese", kind: "Recensione (riportata)", date: "", author: "", score: "5/10",
    orig: "Gamekult est le plus sévère du lot avec un 5/10 : jeu jugé gonflé et formulaïque, mais l'acte 3 et le travail sonore sont salués.",
    it: "Gamekult è il più severo del gruppo con 5 su 10: gioco ritenuto gonfiato e di formula, ma il terzo atto e il lavoro sul sonoro sono lodati.",
    en: "Gamekult is the harshest of the bunch with 5/10: the game is judged bloated and formulaic, but Act 3 and the sound work are praised.",
    de: "Gamekult ist mit 5 von 10 am strengsten: Das Spiel gilt als aufgebläht und formelhaft, doch Akt 3 und die Soundarbeit werden gelobt.",
    url: "https://www.theshortcut.com/p/gears-of-war-e-day-review-roundup", note: "Voto riportato da The Shortcut; la recensione originale non è stata aperta" },
  { game: "gears", outlet: "PC Gamer", lang: "en", langName: "Inglese", kind: "Recensione in corso", date: "", author: "", score: "",
    orig: "In its review in progress, PC Gamer finds the shooting good but the campaign a slog.",
    it: "Nella recensione in corso PC Gamer trova il tiro valido ma la campagna faticosa da portare avanti.",
    en: "In its review in progress, PC Gamer finds the shooting good but the campaign a slog.",
    de: "In seinem noch nicht abgeschlossenen Test findet PC Gamer das Schießen gut, die Kampagne jedoch zäh.",
    url: "https://www.pcgamer.com/games/third-person-shooter/gears-of-war-e-day-review-in-progress/", note: "Sintesi dal titolo dell'articolo; non ho letto il testo" },

  /* ARC Raiders */
  { game: "arc", outlet: "Console & PC Gaming", lang: "en", langName: "Inglese", kind: "Notizia", date: "", author: "", score: "Metacritic 87",
    orig: "The game is described as the highest-rated multiplayer-only shooter in almost a decade, behind only Overwatch. The article notes the claim is narrow, since many higher-scoring shooters have campaigns.",
    it: "Il gioco è descritto come lo sparatutto solo multiplayer con la valutazione più alta da quasi dieci anni, dietro solo a Overwatch. L'articolo precisa che il primato è limitato, perché molti sparatutto con voti più alti hanno una campagna.",
    en: "The game is described as the highest-rated multiplayer-only shooter in almost a decade, behind only Overwatch. The article notes the claim is narrow, since many higher-scoring shooters have campaigns.",
    de: "Das Spiel wird als der am höchsten bewertete reine Multiplayer-Shooter seit fast einem Jahrzehnt beschrieben, nur hinter Overwatch. Der Artikel weist darauf hin, dass dieser Anspruch eng gefasst ist, da viele höher bewertete Shooter Kampagnen haben.",
    url: "https://consolepcgaming.com/arc-raiders-is-the-highest-rated-multiplayer-shooter-in-almost-a-decade" },

  /* World of Warcraft: Forever */
  { game: "wow", outlet: "Shacknews", lang: "en", langName: "Inglese", kind: "Notizia", date: "", author: "", score: "",
    orig: "A new MMORPG from the WoW Classic team, announced at BlizzCon 2026. It adds a new playable race, over 1,000 new quests, new dungeons and 10- and 20-player raids, with a choice of Alliance or Horde.",
    it: "Un nuovo MMORPG dal team di WoW Classic, annunciato al BlizzCon 2026. Aggiunge una nuova razza giocabile, oltre 1.000 nuove missioni, nuovi dungeon e raid da 10 e 20 giocatori, con la scelta tra Alleanza e Orda.",
    en: "A new MMORPG from the WoW Classic team, announced at BlizzCon 2026. It adds a new playable race, over 1,000 new quests, new dungeons and 10- and 20-player raids, with a choice of Alliance or Horde.",
    de: "Ein neues MMORPG vom Team von WoW Classic, angekündigt auf der BlizzCon 2026. Es fügt eine neue spielbare Rasse, über 1.000 neue Quests, neue Dungeons und Raids für 10 und 20 Spieler hinzu, mit der Wahl zwischen Allianz und Horde.",
    url: "https://shacknews.com/article/150712/world-of-warcraft-forever-classic-release-date-beta-sign-up" },
  { game: "wow", outlet: "PC Gamer", lang: "en", langName: "Inglese", kind: "Notizia", date: "21 ott 2026", author: "Tyler Colp", score: "",
    orig: "On October 21 anyone with a WoW account could try a free stress-test client through Battle.net, no subscription needed. Everyone started from scratch, so testing covered only the first leveling zones. The regular beta resumed afterwards, and the full launch was set for November 4.",
    it: "Il 21 ottobre chiunque avesse un account di WoW poteva provare gratis un client di prova dei server tramite Battle.net, senza abbonamento. Tutti partivano da zero, quindi il test copriva solo le prime zone di livellamento. La beta normale è ripresa dopo, con il lancio completo fissato per il 4 novembre.",
    en: "On October 21 anyone with a WoW account could try a free stress-test client through Battle.net, no subscription needed. Everyone started from scratch, so testing covered only the first leveling zones. The regular beta resumed afterwards, and the full launch was set for November 4.",
    de: "Am 21. Oktober konnte jeder mit einem WoW-Account über Battle.net einen kostenlosen Stresstest-Client ausprobieren, ganz ohne Abonnement. Alle fingen bei null an, sodass der Test nur die ersten Levelgebiete abdeckte. Die reguläre Beta wurde danach fortgesetzt, und der vollständige Launch war für den 4. November angesetzt.",
    url: "https://www.pcgamer.com/games/world-of-warcraft/everyone-gets-a-free-ticket-to-world-of-warcraft-forever-today-as-blizzard-stress-tests-the-servers-ahead-of-launch-day/" },

  /* Castlevania: Belmont's Curse */
  { game: "cv", outlet: "IGN", lang: "en", langName: "Inglese", kind: "Recensione", date: "13 ott 2026", author: "", score: "",
    orig: "The game brings Konami's series into the modern era with a fast-paced focus on action first.",
    it: "Il gioco porta la serie Konami nell'era moderna con un ritmo veloce e l'azione al primo posto.",
    en: "The game brings Konami's series into the modern era with a fast-paced focus on action first.",
    de: "Das Spiel bringt Konamis Reihe mit hohem Tempo und klarem Fokus auf Action in die Moderne.",
    url: "https://opencritic.com/outlet/56/ign", note: "Elenco delle recensioni IGN su OpenCritic" },
  { game: "cv", outlet: "Famitsu", lang: "ja", langName: "Giapponese", kind: "Cross review (riportata)", date: "", author: "", score: "32/40",
    orig: "ファミ通のクロスレビューは32点で、4人全員が8点。難易度の高さが共通の話題で、ボスから得るアルカナによるマップの広がりや、ムチを使った移動が評価されている。",
    it: "Il cross review di Famitsu è 32 su 40, con 8 da tutti e quattro i recensori. Il tema comune è la difficoltà alta; piacciono l'espansione della mappa tramite gli Arcana ottenuti dai boss e gli spostamenti con la frusta.",
    en: "Famitsu's cross review totals 32 out of 40, with all four reviewers awarding 8. The high difficulty is a common talking point; the map expansion through the Arcana obtained from bosses and the whip-based movement are praised.",
    de: "Famitsus Cross Review ergibt 32 von 40 Punkten, wobei alle vier Rezensenten 8 Punkte vergaben. Gemeinsames Thema ist der hohe Schwierigkeitsgrad; gelobt werden die Erweiterung der Karte durch die von Bossen erhaltenen Arcana und die Fortbewegung mit der Peitsche.",
    url: "https://www.gamerfuzion.com/castlevania-belmonts-curse-first-review-famitsu-32-40/", note: "Riportato da GamerFuzion sulla base di una traduzione di Nintendo Everything" },
  { game: "cv", outlet: "Kami Labs", lang: "en", langName: "Inglese", kind: "Analisi dei voti", date: "", author: "", score: "OpenCritic 85",
    orig: "Two caveats stand out across reviews: difficulty feels uneven, with critics disagreeing on whether the opening or the late game is the problem, and the design plays it a little too safe for genre fans.",
    it: "Due riserve emergono dalle recensioni: la difficoltà è irregolare, con critici in disaccordo su quale parte sia il problema, e il design è un po' troppo prudente per chi conosce il genere.",
    en: "Two caveats stand out across reviews: difficulty feels uneven, with critics disagreeing on whether the opening or the late game is the problem, and the design plays it a little too safe for genre fans.",
    de: "Zwei Kritikpunkte ziehen sich durch die Rezensionen: Der Schwierigkeitsgrad wirkt unausgewogen, wobei sich die Kritiker uneinig sind, welcher Abschnitt das Problem ist, und das Design geht für Genrekenner etwas zu sehr auf Nummer sicher.",
    url: "https://kami-labs.fr/en/gaming/castlevania-belmonts-curse-critiques/" },

  /* MIO */
  { game: "mio", outlet: "The Geekly Grind", lang: "en", langName: "Inglese", kind: "Recensione", date: "", author: "Sam Kahn", score: "9/10",
    orig: "Rated 9/10 and tagged Essential. Praise goes to responsive movement, varied bosses, a customizable build system and a watercolor look. Complaints: a harsh opening before dodging unlocks, limited fast travel and long walks back to bosses.",
    it: "Valutato 9 su 10 e segnato come imprescindibile. Si lodano movimento reattivo, boss vari, sistema di build personalizzabile e stile ad acquerello. Difetti: avvio duro prima di sbloccare la schivata, viaggio rapido limitato e lunghi ritorni ai boss.",
    en: "Rated 9/10 and tagged Essential. Praise goes to responsive movement, varied bosses, a customizable build system and a watercolor look. Complaints: a harsh opening before dodging unlocks, limited fast travel and long walks back to bosses.",
    de: "Mit 9 von 10 Punkten bewertet und als unverzichtbar gekennzeichnet. Gelobt werden die reaktionsschnelle Bewegung, die abwechslungsreichen Bosse, das anpassbare Build-System und der Aquarell-Look. Kritikpunkte: ein harter Einstieg, bevor das Ausweichen freigeschaltet wird, eingeschränktes Schnellreisen und lange Wege zurück zu den Bossen.",
    url: "https://www.thegeeklygrind.com/all-posts/mio-memories-in-orbit-review", note: "Recensito su PS5" },

  /* Platform */
  { game: "yoshi", outlet: "IGN", lang: "en", langName: "Inglese", kind: "Recensione", date: "19 mag 2026", author: "", score: "",
    orig: "IGN compares it to bubble wrap: very charming to pop, but with little beyond that.",
    it: "IGN lo paragona alla pluriball: molto affascinante da far scoppiare, ma con poco altro oltre a questo.",
    en: "IGN compares it to bubble wrap: very charming to pop, but with little beyond that.",
    de: "IGN vergleicht es mit Luftpolsterfolie: sehr charmant, wenn man sie zerplatzen lässt, aber viel mehr steckt nicht dahinter.",
    url: "https://opencritic.com/outlet/56/ign?page=2", note: "Elenco delle recensioni IGN su OpenCritic (pagina 2)" },
  { game: "bubsy", outlet: "IGN", lang: "en", langName: "Inglese", kind: "Recensione", date: "21 mag 2026", author: "", score: "",
    orig: "Sharp, energetic platforming built on skill-testing movement, but short and a bit safe.",
    it: "Platform preciso ed energico, basato su un movimento che mette alla prova l'abilità, ma breve e un po' prudente.",
    en: "Sharp, energetic platforming built on skill-testing movement, but short and a bit safe.",
    de: "Präzises, energiegeladenes Platforming, das auf Können bei der Fortbewegung setzt, aber kurz und etwas zu risikoscheu.",
    url: "https://opencritic.com/outlet/56/ign?page=2", note: "Elenco delle recensioni IGN su OpenCritic (pagina 2)" },

  /* Narrativo */
  { game: "mixtape", outlet: "IGN", lang: "en", langName: "Inglese", kind: "Recensione", date: "7 mag 2026", author: "", score: "10/10",
    orig: "IGN gives it 10/10 and calls the music-driven story a new benchmark for coming-of-age games, with confident style throughout.",
    it: "IGN gli dà 10 su 10 e definisce la storia guidata dalla musica un nuovo punto di riferimento per i racconti di formazione nei giochi, con uno stile sicuro dall'inizio alla fine.",
    en: "IGN gives it 10/10 and calls the music-driven story a new benchmark for coming-of-age games, with confident style throughout.",
    de: "IGN vergibt 10 von 10 Punkten und bezeichnet die von Musik getragene Geschichte als neuen Maßstab für Coming-of-Age-Spiele, mit durchgehend sicherem Stil.",
    url: "https://opencritic.com/outlet/56/ign?page=2", note: "Elenco delle recensioni IGN su OpenCritic (pagina 2)" },

  /* Zelda */
  { game: "zelda", outlet: "Gematsu", lang: "en", langName: "Inglese", kind: "Notizia", date: "8 set 2026", author: "", score: "",
    orig: "Nintendo announced in its September 2026 Direct that the game is a remake with completely overhauled visuals for Switch 2, out November 5 at $59.99 digital and $69.99 physical.",
    it: "Nintendo ha annunciato nel Direct di settembre 2026 che il gioco è un remake con grafica completamente rifatta per Switch 2, in uscita il 5 novembre a 59,99 dollari in digitale e 69,99 in versione fisica.",
    en: "Nintendo announced in its September 2026 Direct that the game is a remake with completely overhauled visuals for Switch 2, out November 5 at $59.99 digital and $69.99 physical.",
    de: "Nintendo kündigte in seiner Direct im September 2026 an, dass das Spiel ein Remake mit komplett überarbeiteter Grafik für Switch 2 ist und am 5. November erscheint – für 59,99 US-Dollar digital und 69,99 US-Dollar als physische Version.",
    url: "https://www.gematsu.com/2026/09/the-legend-of-zelda-ocarina-of-time-remake-launches-november-5" },
  { game: "zelda", outlet: "Game Informer", lang: "en", langName: "Inglese", kind: "Anteprima", date: "14 ott 2026", author: "Brian Shea", score: "",
    orig: "A hands-on preview based on about an hour with the Switch 2 remake, covering both Young Link and Adult Link. The writer finds it visually striking and fresh, with new controls, but criticizes the lock-on for making it awkward to switch targets in fights with several enemies.",
    it: "Anteprima basata su circa un'ora di gioco con il remake per Switch 2, tra Link bambino e Link adulto. L'autore lo trova bello da vedere e fresco, con nuovi comandi, ma critica il blocco sul bersaglio, scomodo quando bisogna cambiare nemico negli scontri con più avversari.",
    en: "A hands-on preview based on about an hour with the Switch 2 remake, covering both Young Link and Adult Link. The writer finds it visually striking and fresh, with new controls, but criticizes the lock-on for making it awkward to switch targets in fights with several enemies.",
    de: "Eine Vorschau auf Basis von etwa einer Stunde mit dem Switch-2-Remake, mit Link als Kind und als Erwachsenem. Der Autor findet es optisch beeindruckend und frisch, mit neuer Steuerung, kritisiert aber das Anvisieren von Gegnern, das den Zielwechsel in Kämpfen gegen mehrere Gegner umständlich macht.",
    url: "https://gameinformer.com/preview/2026/10/14/a-beautiful-step-back-in-time" },

  /* Screamer (Milestone, Italia) */
  { game: "screamer", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Recensione", date: "22 mar 2026", author: "Tommaso Pugliese", score: "7/10",
    orig: "Un misto di corse arcade e combattimento, con una storia forte. Personaggi e filmati animati sono il punto di forza; la narrazione rallenta a metà e comandi e meccaniche risultano troppo complicati. L'unica modalità davvero sostanziosa è il Torneo.",
    it: "",
    en: "A mix of arcade racing and combat, with a strong story. The characters and animated cutscenes are its strength; the narrative slows down in the middle, and the controls and mechanics feel overly complicated. The only truly substantial mode is the Tournament.",
    de: "Eine Mischung aus Arcade-Rennen und Kämpfen mit einer starken Geschichte. Figuren und animierte Zwischensequenzen sind die große Stärke; in der Mitte verliert die Erzählung an Tempo, und Steuerung und Mechaniken wirken zu kompliziert. Der einzige wirklich gehaltvolle Modus ist das Turnier.", url: "https://multiplayer.it/recensioni/screamer-recensione.html", note: "Provato su PS5" },
  { game: "screamer", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Sintesi dei voti", date: "22 mar 2026", author: "", score: "",
    orig: "Raccolti 22 voti della stampa: il più alto è 9,5 (Xbox Tavern), il più basso 5 (ScreenHub), il più frequente 8 in nove testate. PC Gamer contesta il drifting con la leva destra; ScreenHub critica tracciati mediocri e una trama poco interessante.",
    it: "",
    en: "22 press scores were collected: the highest is 9.5 (Xbox Tavern), the lowest 5 (ScreenHub), and the most frequent is 8, given by nine outlets. PC Gamer criticizes the right-stick drifting; ScreenHub faults mediocre tracks and an uninteresting plot.",
    de: "22 Wertungen der Presse wurden ausgewertet: Die höchste ist eine 9,5 (Xbox Tavern), die niedrigste eine 5 (ScreenHub), am häufigsten kommt die 8 vor, vergeben von neun Redaktionen. PC Gamer kritisiert das Driften mit dem rechten Stick; ScreenHub bemängelt mittelmäßige Strecken und eine wenig interessante Handlung.", url: "https://multiplayer.it/notizie/voti-di-screamer-sono-positivi-pur-al-netto-di-qualche-eccezione.html" },

  /* Fire Emblem: Fortune's Weave */
  { game: "fe", outlet: "Nintendo Life", lang: "en", langName: "Inglese", kind: "Sintesi dei voti", date: "16 set 2026", author: "Ollie Reynolds", score: "Metacritic 89",
    orig: "A round-up of launch scores. VGC and Eurogamer give 5/5 and IGN 10/10; GameSpot, Destructoid and CG Magazine give 9/10; Nintendo Life gives 8/10, praising battles and content but criticizing late-game pacing; Gfinity gives 7/10, finding the combat excellent but the open-world and dungeon sections tedious.",
    it: "Una raccolta dei voti al lancio. VGC ed Eurogamer danno 5/5 e IGN 10/10; GameSpot, Destructoid e CG Magazine 9/10; Nintendo Life 8/10, con elogi a battaglie e contenuti ma critiche al ritmo nelle fasi finali; Gfinity 7/10, che trova il combattimento eccellente ma noiose le parti a mondo aperto e i dungeon.",
    en: "A round-up of launch scores. VGC and Eurogamer give 5/5 and IGN 10/10; GameSpot, Destructoid and CG Magazine give 9/10; Nintendo Life gives 8/10, praising battles and content but criticizing late-game pacing; Gfinity gives 7/10, finding the combat excellent but the open-world and dungeon sections tedious.",
    de: "Eine Übersicht der Wertungen zum Launch. VGC und Eurogamer vergeben 5/5, IGN 10/10; GameSpot, Destructoid und CG Magazine 9/10; Nintendo Life 8/10 und lobt Kämpfe und Umfang, kritisiert aber das Tempo in der Endphase; Gfinity vergibt 7/10 und findet die Kämpfe hervorragend, die Open-World- und Dungeon-Abschnitte jedoch ermüdend.",
    url: "https://www.nintendolife.com/news/2026/09/round-up-the-reviews-for-fire-emblem-fortunes-weave-are-in" },
  { game: "fe", outlet: "GamesRadar+", lang: "en", langName: "Inglese", kind: "Recensione", date: "16 set 2026", author: "Alan Wen", score: "4/5",
    orig: "It is a bigger, more ambitious follow-up to the multi-route structure of Three Houses, with a gripping story and engaging battles. Busywork, including a convoluted turn-based time system and skippable mini-dungeons, drags down its momentum.",
    it: "È un seguito più grande e ambizioso della struttura a percorsi multipli di Three Houses, con una storia avvincente e battaglie coinvolgenti. Le attività di contorno, tra cui un sistema del tempo a turni complicato e mini-dungeon saltabili, ne frenano lo slancio.",
    en: "It is a bigger, more ambitious follow-up to the multi-route structure of Three Houses, with a gripping story and engaging battles. Busywork, including a convoluted turn-based time system and skippable mini-dungeons, drags down its momentum.",
    de: "Es ist ein größerer, ambitionierterer Nachfolger der Struktur mit mehreren Handlungssträngen aus Three Houses, mit fesselnder Geschichte und packenden Kämpfen. Die Nebenaktivitäten, darunter ein verworrenes rundenbasiertes Zeitsystem und überspringbare Mini-Dungeons, bremsen den Schwung aus.",
    url: "https://www.gamesradar.com/games/rpg/fire-emblem-fortunes-weave-review/", note: "Voto 4/5 indicato da Nintendo Life: la pagina mostra solo un riquadro di giudizio" },

  /* Splatoon Raiders */
  { game: "splat", outlet: "OpenCritic", lang: "en", langName: "Inglese", kind: "Sintesi dei voti", date: "21 lug 2026", author: "", score: "OpenCritic 80",
    orig: "Reviews average 80 on OpenCritic and 81 on Metacritic, in line with earlier Splatoon games (81, 83 and 83). TheGamer says the scores suggest it is almost as good as the main trilogy; Giant Bomb gives 3.5/5, praising the post-game content but feeling little drive to return to it.",
    it: "Le recensioni hanno una media di 80 su OpenCritic e 81 su Metacritic, in linea con i Splatoon precedenti (81, 83 e 83). TheGamer scrive che i voti suggeriscono un gioco quasi all'altezza della trilogia principale; Giant Bomb dà 3,5/5, lodando i contenuti dopo la fine ma sentendo poca voglia di tornarci.",
    en: "Reviews average 80 on OpenCritic and 81 on Metacritic, in line with earlier Splatoon games (81, 83 and 83). TheGamer says the scores suggest it is almost as good as the main trilogy; Giant Bomb gives 3.5/5, praising the post-game content but feeling little drive to return to it.",
    de: "Die Rezensionen kommen im Schnitt auf 80 Punkte bei OpenCritic und 81 bei Metacritic, ähnlich wie bei früheren Splatoon-Spielen (81, 83 und 83). TheGamer schreibt, die Wertungen deuteten darauf hin, dass es fast so gut sei wie die Hauptrilogie; Giant Bomb vergibt 3,5/5, lobt die Inhalte nach dem Abspann, verspürt aber wenig Anreiz zurückzukehren.",
    url: "https://opencritic.com/news/34816/splatoon-raiders-is-just-as-good-as-the-main-games-if-its-reviews-are-anything-to-go-by" },

  /* Football Manager 27 */
  { game: "fm", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "21 ott 2026", author: "Andy Robinson", score: "",
    orig: "Football Manager 27 launches on November 10, preceded by a free launch preview from October 29 to November 3 on PC, with progress carrying over and 10% off for buyers. It follows FM26, a Unity revamp criticized for bugs and missing features whose Steam rating fell below 25% at one point and stood at 38% in the article; the studio admitted it missed expectations.",
    it: "Football Manager 27 esce il 10 novembre, preceduto da una prova gratuita dal 29 ottobre al 3 novembre su PC, con progressi che si mantengono e il 10% di sconto per chi compra. Segue FM26, un rifacimento in Unity criticato per bug e funzioni mancanti, con una valutazione su Steam scesa sotto il 25% e al 38% nell'articolo; lo studio ha ammesso di non aver raggiunto le aspettative.",
    en: "Football Manager 27 launches on November 10, preceded by a free launch preview from October 29 to November 3 on PC, with progress carrying over and 10% off for buyers. It follows FM26, a Unity revamp criticized for bugs and missing features whose Steam rating fell below 25% at one point and stood at 38% in the article; the studio admitted it missed expectations.",
    de: "Football Manager 27 erscheint am 10. November, vorab gibt es vom 29. Oktober bis 3. November eine kostenlose Vorschauversion auf PC, bei der der Fortschritt übernommen wird und Käufer 10 % Rabatt erhalten. Es folgt auf FM26, eine Unity-Neuauflage, die für Bugs und fehlende Funktionen kritisiert wurde und deren Steam-Wertung zeitweise unter 25 % fiel und im Artikel bei 38 % lag; das Studio räumte ein, die Erwartungen verfehlt zu haben.",
    url: "https://videogameschronicle.com/news/football-manager-27-is-launching-for-free-for-a-limited-time-following-troubled-26-game" },

  /* Wonderful Neoran Valley (Nara Studio, Italia) */
  { game: "nvd", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Notizia", date: "27 feb 2026", author: "", score: "",
    orig: "Annunciato il monster collector roguelite di Cydonia, content creator italiano e creative director del progetto; lo sviluppo tecnico è del team indipendente Nara Studio, con sede a Milano. L'obiettivo Kickstarter di 100.000 euro è stato raggiunto in circa 10 minuti e la raccolta superava i 300.000 euro. Uscita prevista a marzo 2028, confermata solo per PC, con la versione Switch 2 legata ai 400.000 euro. Oltre 70 creature, combattimento a turni, protagonista con il potere della preveggenza.",
    it: "",
    en: "The monster-collector roguelite by Cydonia, Italian content creator and the project's creative director, has been announced; technical development is handled by independent team Nara Studio, based in Milan. The €100,000 Kickstarter goal was reached in about 10 minutes, and the campaign had raised over €300,000. Release is planned for March 2028, confirmed only for PC, with the Switch 2 version tied to reaching €400,000. Over 70 creatures, turn-based combat, and a protagonist with the power of foresight.",
    de: "Angekündigt wurde das Monster-Collector-Roguelite von Cydonia, italienischer Content Creator und Creative Director des Projekts; die technische Entwicklung übernimmt das unabhängige Team Nara Studio mit Sitz in Mailand. Das Kickstarter-Ziel von 100.000 Euro wurde in etwa 10 Minuten erreicht, und die Kampagne lag bei über 300.000 Euro. Die Veröffentlichung ist für März 2028 geplant, bislang nur für PC bestätigt, die Switch-2-Version hängt vom Erreichen der 400.000 Euro ab. Über 70 Kreaturen, rundenbasierte Kämpfe und eine Hauptfigur mit der Gabe der Vorsehung.", url: "https://multiplayer.it/notizie/annunciato-wonderful-neoran-valley-pokemon-like-cydonia-cifre-folli-kickstarter.html" },
  { game: "nvd", outlet: "GamesRadar", lang: "en", langName: "Inglese", kind: "Notizia", date: "1 mar 2026", author: "Kaan Serin", score: "",
    orig: "The Kickstarter for Wonderful Neoran Valley, a creature-collecting roguelike from Nara Studios, reached its $100,000 goal in 10 minutes and doubled it in 20. It stood at about 570% funded, over $570,000 from almost 8,000 backers, with an unexpected horror twist in the latest trailer. The influences listed are Pokémon, Shin Megami Tensei, Slay the Spire, Balatro and Inscryption.",
    it: "Il Kickstarter di Wonderful Neoran Valley, un roguelike di raccolta creature di Nara Studios, ha raggiunto l'obiettivo di 100.000 dollari in 10 minuti e lo ha raddoppiato in 20. Era al 570% circa, con oltre 570.000 dollari da quasi 8.000 sostenitori, e un risvolto horror inatteso nell'ultimo trailer. Le influenze citate sono Pokémon, Shin Megami Tensei, Slay the Spire, Balatro e Inscryption.",
    en: "The Kickstarter for Wonderful Neoran Valley, a creature-collecting roguelike from Nara Studios, reached its $100,000 goal in 10 minutes and doubled it in 20. It stood at about 570% funded, over $570,000 from almost 8,000 backers, with an unexpected horror twist in the latest trailer. The influences listed are Pokémon, Shin Megami Tensei, Slay the Spire, Balatro and Inscryption.",
    de: "Die Kickstarter-Kampagne zu Wonderful Neoran Valley, einem Creature-Collector-Roguelike von Nara Studios, erreichte ihr Ziel von 100.000 US-Dollar in 10 Minuten und verdoppelte es in 20. Sie stand bei rund 570 % Finanzierung, mit über 570.000 US-Dollar von fast 8.000 Unterstützern, und der neueste Trailer brachte eine unerwartete Horror-Wendung. Als Einflüsse werden Pokémon, Shin Megami Tensei, Slay the Spire, Balatro und Inscryption genannt.",
    url: "https://www.gamesradar.com/games/rpg/pokemon-and-balatro-inspired-roguelike-with-an-unexpected-horror-twist-doubled-its-kickstarter-goal-in-20-minutes-and-is-now-570-percent-funded", note: "GamesRadar scrive «Nara Studios» con la s" },
  { game: "nvd", outlet: "PC Gamer", lang: "en", langName: "Inglese", kind: "Notizia", date: "11 mar 2026", author: "Jody Macgregor", score: "",
    orig: "Cydonia, a popular Italian Pokémon streamer and creative director of developer Nara Studio, hit the Kickstarter target in 10 minutes and raised over $800,000, more than seven times the goal, with 18 days left. Stretch goals include an endless mode, a Switch 2 port, more Neoran creatures, extra questlines and going fully independent without a publisher.",
    it: "Cydonia, popolare streamer italiano di Pokémon e creative director dello sviluppatore Nara Studio, ha raggiunto l'obiettivo del Kickstarter in 10 minuti e ha raccolto oltre 800.000 dollari, più di sette volte l'obiettivo, con 18 giorni ancora da correre. Gli obiettivi extra comprendono una modalità infinita, una versione per Switch 2, altre creature Neoran, nuove missioni e la scelta di restare del tutto indipendenti senza un publisher.",
    en: "Cydonia, a popular Italian Pokémon streamer and creative director of developer Nara Studio, hit the Kickstarter target in 10 minutes and raised over $800,000, more than seven times the goal, with 18 days left. Stretch goals include an endless mode, a Switch 2 port, more Neoran creatures, extra questlines and going fully independent without a publisher.",
    de: "Cydonia, beliebter italienischer Pokémon-Streamer und Creative Director des Entwicklers Nara Studio, erreichte das Kickstarter-Ziel in 10 Minuten und sammelte über 800.000 US-Dollar ein, mehr als das Siebenfache des Ziels, bei noch 18 verbleibenden Tagen. Zu den Stretch Goals gehören ein Endlosmodus, eine Switch-2-Version, weitere Neoran-Kreaturen, zusätzliche Questreihen und der Schritt, ganz unabhängig ohne Publisher zu bleiben.",
    url: "https://www.pcgamer.com/games/rpg/pokemon-streamers-kickstarter-for-a-roguelite-monster-collector-hits-its-target-in-10-minutes-then-blows-past-usd800k/" },
  { game: "nvd", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Intervista", date: "11 giu 2026", author: "", score: "",
    orig: "Cydonia (Francesco Cilurzo) parla di un gioco in piena produzione, con 15 persone nel team e circa 1.900 tester alpha e beta. Il Kickstarter ha superato 918.000 euro. Ispirazioni dichiarate: il filone indie del «cute horror» con riferimenti a Doki Doki Literature Club, Shin Megami Tensei per i mostri e Balatro per la parte roguelite non ancora svelata. Piattaforme: PC, PS5 e Switch 2; novità importanti annunciate entro fine anno.",
    it: "",
    en: "Cydonia (Francesco Cilurzo) describes a game in full production, with 15 people on the team and around 1,900 alpha and beta testers. The Kickstarter has passed €918,000. Stated inspirations: the indie ‘cute horror’ vein, with references to Doki Doki Literature Club, Shin Megami Tensei for the monsters, and Balatro for the as-yet-unrevealed roguelite side. Platforms: PC, PS5 and Switch 2; major news is promised by the end of the year.",
    de: "Cydonia (Francesco Cilurzo) spricht von einem Spiel in voller Produktion, mit 15 Personen im Team und rund 1.900 Alpha- und Beta-Testern. Die Kickstarter-Kampagne hat 918.000 Euro überschritten. Als Inspirationen nennt er die Indie-Richtung des „Cute Horror“ mit Bezügen zu Doki Doki Literature Club, Shin Megami Tensei für die Monster und Balatro für den noch nicht enthüllten Roguelite-Teil. Plattformen: PC, PS5 und Switch 2; wichtige Neuigkeiten sind bis Jahresende angekündigt.", url: "https://multiplayer.it/notizie/wonderful-neoran-valley-cydonia-parla-dello-sviluppo-e-delle-ispirazioni-del-monster-collector-per-pc-e-console.html" },
  { game: "nvd", outlet: "Open", lang: "it", langName: "Italiano", kind: "Intervista", date: "28 ott 2026", author: "Riccardo Lichene", score: "",
    orig: "Intervista a Cydonia e ad Andrea Filippi, art director e co-fondatore. Il gioco è presentato come il videogioco italiano più finanziato di sempre su Kickstarter, con circa 920.000 euro (l'articolo cita anche 922.000) da oltre 14.000 sostenitori, circa 3.000 dall'estero. I Neoran parlano e hanno personalità; la trama parte da un'epidemia che li ha fatti impazzire. Lo studio vuole restare sotto le 20 persone, punta al Giappone e valuta sequel, merchandise e serie animata; per marketing, localizzazione e porting su PlayStation o Xbox potrebbe servire un partner esterno.",
    it: "",
    en: "An interview with Cydonia and Andrea Filippi, art director and co-founder. The game is presented as the most-funded Italian video game ever on Kickstarter, with around €920,000 (the article also cites €922,000) from over 14,000 backers, about 3,000 of them from abroad. The Neoran speak and have personalities; the plot starts from an epidemic that drove them mad. The studio wants to stay under 20 people, is aiming at Japan, and is considering sequels, merchandise and an animated series; an external partner might be needed for marketing, localization and porting to PlayStation or Xbox.",
    de: "Ein Interview mit Cydonia und Andrea Filippi, Art Director und Mitgründer. Das Spiel wird als das am höchsten finanzierte italienische Videospiel aller Zeiten auf Kickstarter vorgestellt, mit rund 920.000 Euro (der Artikel nennt auch 922.000) von über 14.000 Unterstützern, etwa 3.000 davon aus dem Ausland. Die Neoran sprechen und haben Persönlichkeiten; die Handlung geht von einer Epidemie aus, die sie wahnsinnig gemacht hat. Das Studio will unter 20 Personen bleiben, zielt auf Japan und erwägt Fortsetzungen, Merchandise und eine Animationsserie; für Marketing, Lokalisierung und Portierungen auf PlayStation oder Xbox könnte ein externer Partner nötig sein.", url: "https://www.open.online/2026/10/28/wonderful-neoran-valley-videogioco-italiano-sfida-pokemon-video-intervista/" },
  { game: "nvd", outlet: "Tech Princess", lang: "it", langName: "Italiano", kind: "Notizia", date: "28 ott 2026", author: "Marco Brunasso", score: "",
    orig: "Il trailer «Welcome to the Valley» presenta il Cavaliere, doppiato da Troy Baker, e il drago Iris, doppiato da Ben Starr, con nuove meccaniche di combattimento e tre creature inedite: Fortuna, Alacris e Biskem. Uscita nel 2028 su PC, PS5 e Switch 2; il gioco è in wishlist su Steam e la raccolta Kickstarter ha superato 920.000 euro.",
    it: "",
    en: "The ‘Welcome to the Valley’ trailer introduces the Knight, voiced by Troy Baker, and the dragon Iris, voiced by Ben Starr, with new combat mechanics and three previously unseen creatures: Fortuna, Alacris and Biskem. Out in 2028 on PC, PS5 and Switch 2; the game can be wishlisted on Steam, and the Kickstarter campaign has passed €920,000.",
    de: "Der Trailer „Welcome to the Valley“ stellt den Ritter vor, gesprochen von Troy Baker, und den Drachen Iris, gesprochen von Ben Starr, dazu neue Kampfmechaniken und drei bisher unbekannte Kreaturen: Fortuna, Alacris und Biskem. Veröffentlichung 2028 für PC, PS5 und Switch 2; das Spiel lässt sich auf Steam auf die Wunschliste setzen, und die Kickstarter-Kampagne hat 920.000 Euro überschritten.", url: "https://techprincess.it/wonderful-neoran-valley-trailer/" },
  { game: "nvd", outlet: "Vgmag", lang: "it", langName: "Italiano", kind: "Notizia", date: "24 set 2026", author: "Adriano Fiorilli", score: "",
    orig: "Nara Studio presenterà un nuovo trailer il 27 ottobre alle 15:00 sul canale Twitch di Cydonia, con una nuova key art dell'illustratore LRNZ. Dal 28 ottobre al 1° novembre sarà a Lucca con uno stand nella Sala Canova, meet & greet e, per la prima volta, merchandise ufficiale; il 30 ottobre watch party del trailer al Teatro del Giglio con domande e risposte. Descritto come monster collector roguelite narrativo: il Knight prevede il futuro e una timeline mostra i sette turni successivi; la Valle è minacciata dagli Ammassi di Neura. Previsto nel 2028 su PC, PS5 e Switch 2.",
    it: "",
    en: "Nara Studio will present a new trailer on October 27 at 3:00 p.m. on Cydonia's Twitch channel, featuring new key art by illustrator LRNZ. From October 28 to November 1, it will be in Lucca with a booth in Sala Canova, meet & greets and, for the first time, official merchandise; on October 30, a trailer watch party at Teatro del Giglio with a Q&A. Described as a narrative monster-collector roguelite: the Knight foresees the future and a timeline shows the next seven turns; the Valley is threatened by the Ammassi di Neura. Planned for 2028 on PC, PS5 and Switch 2.",
    de: "Nara Studio präsentiert am 27. Oktober um 15:00 Uhr auf dem Twitch-Kanal von Cydonia einen neuen Trailer mit einer neuen Key Art des Illustrators LRNZ. Vom 28. Oktober bis 1. November ist das Studio in Lucca mit einem Stand in der Sala Canova, Meet & Greets und erstmals offiziellem Merchandise vertreten; am 30. Oktober folgt eine Watch Party zum Trailer im Teatro del Giglio mit Fragerunde. Beschrieben wird das Spiel als narratives Monster-Collector-Roguelite: Der Knight sieht die Zukunft voraus, und eine Timeline zeigt die nächsten sieben Züge; das Tal wird von den Ammassi di Neura bedroht. Erscheinen soll es 2028 für PC, PS5 und Switch 2.", url: "https://www.vgmag.it/443437/wonderful-neoran-valley-torna-sotto-i-riflettori-nuovo-trailer-prima-di-lucca-comics-games-2026/" },
  { game: "nvd", outlet: "FantasyMagazine", lang: "it", langName: "Italiano", kind: "Notizia", date: "12 ott 2026", author: "", score: "",
    orig: "Il nuovo trailer esce il 27 ottobre, alla vigilia della fiera, e il 30 ottobre sarà proiettato su grande schermo al Teatro del Giglio con domande e risposte con il team. Stand dedicato in Sala Canova dal 28 ottobre al 1° novembre con meet & greet quotidiani. Nuova key art di Lorenzo Ceccotti (LRNZ). Cydonia ha confermato un grande rifacimento del Knight; il doppiaggio inglese era già stato confermato.",
    it: "",
    en: "The new trailer arrives on October 27, on the eve of the fair, and on October 30 will be screened on the big screen at Teatro del Giglio, with a Q&A with the team. A dedicated booth in Sala Canova from October 28 to November 1, with daily meet & greets. New key art by Lorenzo Ceccotti (LRNZ). Cydonia has confirmed a major redesign of the Knight; English voice acting had already been confirmed.",
    de: "Der neue Trailer erscheint am 27. Oktober, am Vorabend der Messe, und wird am 30. Oktober auf großer Leinwand im Teatro del Giglio gezeigt, mit einer Fragerunde mit dem Team. Ein eigener Stand in der Sala Canova vom 28. Oktober bis 1. November mit täglichen Meet & Greets. Neue Key Art von Lorenzo Ceccotti (LRNZ). Cydonia hat eine große Überarbeitung des Knight bestätigt; die englische Synchronisation war bereits bestätigt.", url: "https://www.fantasymagazine.it/38576/wonderful-neoran-valley-a-lucca-comics-and-games-2026-con-un-nuovo-trailer-e-uno-stand-dedicato" }
];

/* ---------- Video, rumor e uscite annunciate ---------- */
var VIDEOS = [
  { kind: "Test video di creator", title: "Ace Combat 8: test video, «un ritorno abbagliante» (francese)", where: "WeArePlayStation.fr", url: "https://www.weareplaystation.fr/communautes/ace-combat-8-wings-of-theve/actualites-communaute/ace-combat-8-wings-of-theve-test-un-retour-eblouissant" },
  { kind: "Test video di creator", title: "Ace Combat 8: ritrovi la stessa magia? (francese)", where: "WeArePlayStation.fr", url: "https://www.weareplaystation.fr/communautes/ace-combat-8-wings-of-theve/avis-medias/test-fr-ace-combat-8-est-ce-toujours-la-meme-magie-gameplay-fr-ps5-xbox-pc" },
  { kind: "Anteprima video", title: "Ace Combat 8, video di anteprima da 21 minuti, 5 giugno 2026 (tedesco)", where: "GameStar", url: "https://www.gamestar.de/videos/ace-combat-8-wings-of-theve,16999_138/" },
  { kind: "Trailer ufficiale", title: "Trailer con la guida ai sistemi di gioco, giugno 2026", where: "YouTube (Bandai Namco)", url: "https://www.youtube.com/watch?v=DcphpBvdt28" }
];
var RUMORS = [
  { title: "GTA VI esce il 19 novembre 2026", closed: true, area: "Gioco", status: "ufficiale",
    claim: "Uscito il 19 novembre 2026 su PS5 e Xbox Series X|S. Secondo Rockstar e Take-Two ha incassato 3,79 miliardi di dollari al dettaglio nelle prime 24 ore, un record di lancio. Su Metacritic ha 99, a pari merito con Ocarina of Time come voto più alto del sito. Il 10 dicembre dei The Game Awards ha vinto Game of the Year.",
    who: "Rockstar Games.",
    confirmed: "Data e piattaforme sono ripetute da più testate dopo il trailer di lancio. Non ho letto il comunicato originale di Rockstar. Un dato Circana del 29 ottobre parla di uscita «l'anno prossimo», in contrasto con tutte le altre fonti: sembra un errore. Il 13 novembre Game Informer scrive che il lancio è la settimana successiva, che il precaricamento su PS5 e Xbox è aperto (circa 200 GB), che il gioco gira a 30 fps su tutte le console (su PS5 Pro con più nitidezza e ombre con ray tracing) e che è il più preordinato nella storia degli store PlayStation e Xbox. Sono dati di quell'articolo, non letti su un comunicato di Rockstar. Dopo il lancio, HNGN (21 novembre) scrive che la cifra di 3,79 miliardi è una stima delle due aziende, con più di 32,5 milioni di copie vendute prima che il gioco arrivasse ai giocatori; una stima di un'analista precedente all'annuncio indicava circa 24,6 milioni di copie e 2,4 miliardi. Sempre per HNGN, tutte le 147 recensioni per PS5 erano positive, 118 con voto pieno, e il voto degli utenti su Metacritic non era ancora disponibile. Altre testate parlano di critiche dei giocatori e di problemi su PSN: non ho letto quegli articoli.",
    src: [["VGC", "Upcoming Video Game Release Dates Schedule", "https://www.videogameschronicle.com/news/new-game-release-dates/"],
          ["PlayNews", "GTA 6 trailer 3 is out: the launch trailer shot in-game on PS5 ahead of 19 November", "https://www.playnews.gg/en/trailers/gta-6-trailer-3-is-out-the-launch-trailer-shot-in-game-on-ps5-ahead-of-19-november"],
          ["VGTimes (cronologia delle notizie)", "GTA 6 news — latest news and rumors", "https://vgtimes.com/games/gta-6/news/"],
          ["HNGN", "Rockstar Says GTA VI Made $3.79 Billion in 24 Hours, a Launch Record", "https://www.hngn.com/articles/273909/20261121/rockstar-says-gta-vi-made-379-billion-24-hours-launch-record.htm"],
          ["VGC", "The Game Awards 2026: complete list of winners as GTA 6 wins Game of the Year and 7 more awards", "https://www.videogameschronicle.com/news/the-game-awards-2026-complete-list-of-winners/"]] },
  { title: "GTA VI su PC nel primo trimestre del 2027", area: "Gioco", status: "riportato",
    claim: "La versione PC arriverebbe tra gennaio e marzo 2027, poco dopo quella per console.",
    who: "GamesBeat, 13 ottobre 2026, con quattro fonti anonime del settore. Inven Global ha ripreso la notizia.",
    confirmed: "Nulla. Rockstar non ha risposto alla richiesta di commento e non ha annunciato una versione PC. Ricontrollato il 18 dicembre: IBTimes (20 novembre) scrive che Rockstar ha confermato solo PS5 e Xbox Series, senza annunciare PC, prezzo, negozio o requisiti, e che GamesBeat ha aggiornato la notizia il 18 novembre ribadendo il primo trimestre 2027. Il CEO di Take-Two Strauss Zelnick, interrogato da Variety su altre piattaforme, ha risposto che «le informazioni arrivano sempre dalle nostre etichette». Non ho trovato un annuncio PC tra quelli dei The Game Awards elencati da Tech Princess. Aggiornamento 31 dicembre: ancora nessuna conferma Rockstar; a dicembre le diffide Take-Two su GitHub parlano di «commercial release» PC, senza data (Men's Journal). Livello invariato: riportato (2).",
    src: [["Inven Global (riprende GamesBeat)", "'GTA 6' PC Version Could Launch in Q1 Next Year", "https://www.invenglobal.com/articles/27110/gta-6-pc-version-could-launch-in-q1-next-year"],
          ["IBTimes UK", "Is GTA 6 Coming to PC? What Rockstar Has Confirmed and What Remains Unknown After the Console Launch", "https://www.ibtimes.co.uk/gta-vi-pc-release-early-2027-report-1833680"],
          ["Men's Journal", "GTA 6 update: Take-Two appears to confirm PC release is coming", "https://www.mensjournal.com/news/gta-6-update-take-two-appears-to-confirm-pc-release-is-coming"]] },
  { title: "GTA VI: embargo sulle recensioni il 18 novembre", closed: true, area: "Gioco", status: "riportato",
    claim: "I codici per le recensioni sarebbero già stati inviati e l'embargo cadrebbe il giorno prima del lancio.",
    who: "L'insider NateTheHate (26 ottobre). Secondo Beebom (27 ottobre) la notizia è stata verificata in modo indipendente da Insider Gaming, di cui non ho aperto l'articolo. Beebom aggiunge che i codici sarebbero stati inviati a fine ottobre.",
    confirmed: "Nulla da parte di Rockstar negli articoli letti. Chiusa: le recensioni sono uscite prima del lancio del 19 novembre, con Metacritic a 99 secondo Tech-ish (19 novembre) e HNGN (21 novembre). Non ho verificato se l'embargo sia caduto davvero il 18 alle 12:01 CET. Prima del lancio: ricontrollato il 15 novembre, più testate riprendevano la data del 18 ma la fonte restava la stessa e Rockstar non aveva confermato. Un altro rapporto parla di una finestra tra le 12:01 e le 13:01 CET, e di alcuni siti e canali YouTube che dovrebbero aspettare il 19 (non verificato).",
    src: [["Beebom", "GTA 6 Review Embargo Date Revealed as Rockstar Sends Out Review Codes", "https://beebom.com/gta-6-review-embargo-date-revealed/"]] },
  { title: "PlayStation cancella Fairgames", closed: true, area: "Gioco", status: "riportato",
    claim: "Lo sparatutto live service di Haven Studios sarebbe stato cancellato. Nessun licenziamento: lo studio passerebbe a sostenere altri team first party di PlayStation.",
    who: "Bloomberg, 10 novembre 2026, che cita un'email dei dirigenti PlayStation Sean Decker e John Doyle ai dipendenti. Game Informer riprende la notizia e scrive «reportedly».",
    confirmed: "Il motivo, secondo l'email citata: un test con migliaia di giocatori ha dato risultati «mixed» su feedback e retention, sotto gli obiettivi, e il mercato degli sparatutto PvP è difficile. Non ho letto l'articolo di Bloomberg né un comunicato pubblico di PlayStation.",
    src: [["Game Informer (riprende Bloomberg)", "PlayStation cancels in-development live service shooter Fairgames at Jade Raymond's studio", "https://gameinformer.com/2026/11/10/playstation-cancels-in-development-live-service-shooter-fairgames-at-jade-raymonds"],
          ["Shacknews", "PlayStation has canceled Fairgames, no layoffs planned", "https://www.shacknews.com/article/151324/fairgames-canceled-playstation"]] },
  { title: "Wolfenstein 3 è in produzione", area: "Gioco", status: "ufficiale",
    claim: "Bethesda Softworks e MachineGames hanno annunciato il 12 novembre 2026 che Wolfenstein 3 è «in produzione». Piattaforme e data di uscita non sono state indicate.",
    who: "Bethesda e MachineGames, secondo la scheda di Gematsu. In precedenza c'era stato solo un annuncio di casting trapelato, pubblicato da MP1ST e ripreso da VGC il 26 febbraio 2026.",
    confirmed: "Sviluppo e produzione sono confermati; non ho letto il comunicato originale. Restano non confermati il nome in codice «Valkyrie», il personaggio di Sofiya e le date di motion capture indicati dal casting trapelato. Il 15 novembre la scheda era una voce: ora è ufficiale.",
    src: [["Gematsu", "Wolfenstein 3", "https://www.gematsu.com/games/wolfenstein-3"],
          ["VGC", "Casting call seemingly confirms Wolfenstein 3 is coming and reveals new character", "https://www.videogameschronicle.com/news/casting-call-seemingly-confirms-wolfenstein-3-is-coming-and-reveals-new-character"],
          ["Game Informer", "The video games and more you should play this weekend, November 13, 2026", "https://gameinformer.com/opinion/2026/11/13/the-video-games-and-more-you-should-play-this-weekend-november-13-2026"]] },
  { title: "The Elder Scrolls VI si chiama «Sentinel»", area: "Gioco", status: "ufficiale",
    claim: "Titolo ufficiale: The Elder Scrolls VI: Sentinel, con logo, annunciato in un video per i 40 anni di Bethesda Game Studios. Sentinel è la capitale di Hammerfell, ma secondo Shacknews l'ambientazione è una deduzione dal nome e dal logo, non un dettaglio ufficiale; una testata (Digital Citizen) parla invece di conferma di Bethesda, che non ho verificato.",
    who: "Bethesda, con Todd Howard, il 3 novembre 2026. La notizia era stata anticipata il 29 ottobre da Tom Warren di The Verge, con fonti anonime.",
    confirmed: "Titolo e logo. Non sono stati comunicati piattaforme, finestra di uscita e gameplay. Jason Schreier di Bloomberg ha scritto su Bluesky che il gioco è ancora lontano più di due anni (Dexerto, 3 novembre): è una sua stima, non dell'azienda. La data dell'11 novembre circolata prima non si è verificata: l'annuncio è arrivato il 3.",
    src: [["Final Weapon (riprende The Verge)", "The Elder Scrolls VI is Reportedly Subtitled 'Sentinel'", "https://finalweapon.net/2026/10/29/the-elder-scrolls-vi-is-reportedly-subtitled-sentinel/"],
          ["Windows Report", "The Elder Scrolls 6 to Be Called Sentinel, With Reveal Rumored for November 11", "https://windowsreport.com/?p=1513803"],
          ["Shacknews", "The Elder Scrolls 6: Sentinel has officially been announced", "https://shacknews.com/article/151249/the-elder-scrolls-6-sentinel-reveal"],
          ["Dexerto", "Elder Scrolls VI reportedly still more than 2 years away despite Bethesda finally revealing its name", "https://www.dexerto.com/gaming/elder-scrolls-vi-reportedly-still-more-than-2-years-away-despite-bethesda-finally-revealing-its-name-3424474/"]] },
  { title: "Due remaster di Fallout prima di The Elder Scrolls VI", area: "Gioco", status: "voce",
    claim: "Un remaster di Fallout 3 e uno di Fallout: New Vegas arriverebbero prima di The Elder Scrolls VI, che sarebbe più lontano di quanto molti si aspettino.",
    who: "L'insider Jez Corden, secondo un riassunto di Game Rant ripubblicato da OpenCritic il 24 maggio 2026.",
    confirmed: "Bethesda non ha annunciato nessun remaster. Dice solo che The Elder Scrolls VI procede bene, senza data.",
    src: [["OpenCritic (riprende Game Rant)", "Bethesda Leaker Gives Updates on Fallout Remasters and Elder Scrolls 6 Release Dates", "https://opencritic.com/news/31579/bethesda-leaker-gives-updates-on-fallout-remasters-and-elder-scrolls-6-release-dates"]] },
  { title: "PS6: 2027 o 2028?", area: "Hardware", status: "voce",
    claim: "Due versioni in contrasto. Nell'ottobre 2025 un utente di NeoGAF, KeplerL2, ha scritto che il 2027 è «il piano» salvo ritardi. Ad aprile 2026 un articolo di GamesRadar+ ha indicato il 2028 come più probabile, per il costo delle memorie salito da anni.",
    who: "KeplerL2 (forum, che secondo VGC aveva già riportato notizie corrette su hardware AMD) e analisi di GamesRadar+ del 23 aprile 2026, ripresa da Pulse.",
    confirmed: "Sony non ha dato nessuna data. Mark Cerny ha parlato solo di «qualche anno». Aggiornamento 31 dicembre: Totoki, nel dialogo IR del 17 dicembre, dice che Sony non ha fretta di spingere la nuova generazione e ha componenti per spedire PS5 per tutto il 2027 (Kantan.News). Livello invariato: voce (1).",
    src: [["VGC", "PS6 and next Xbox console are both aiming for 2027 release, separate reports claim", "https://www.videogameschronicle.com/news/ps6-and-next-xbox-console-are-both-aiming-for-2027-release-separate-reports-claim"],
          ["Pulse (riprende GamesRadar+)", "PS6 Release Date Rumors Are Spiralling, but It Looks Like Things Could Kick Off in 2028", "https://www.pulse.bot/gaming/news/ps6-release-date-rumors-are-spiralling-but-it-looks-like-things-could-kick-off-in-2028-632a2b4c-a38d-4a6f-83c0-b3372dd79ac7/"],
          ["Kantan.News", "Sony is in no rush for PS6, PS5 sales surpass 100 million", "https://kantan.news/news/sony-is-in-no-rush-for-ps6-ps5-sales-surpass-100-million"],
          ["Tom's Guide", "PS6 and next-gen Xbox tipped for 2027 launch — 'it's the plan' claims leaker", "https://www.tomsguide.com/gaming/playstation/ps6-and-next-gen-xbox-tipped-for-2027-launch-its-the-plan-claims-leaker"]] },
  { title: "La prossima Xbox è in sviluppo", area: "Hardware", status: "ufficiale",
    claim: "Microsoft sviluppa hardware Xbox di nuova generazione, insieme ad AMD.",
    who: "Sarah Bond, allora presidente di Xbox, 21 ottobre 2025. Microsoft ha poi smentito che i piani hardware fossero stati cancellati.",
    confirmed: "L'esistenza del progetto. Nessuna data di lancio è stata annunciata.",
    src: [["TechRadar", "Next-gen Xbox console is officially in development as Microsoft confirms it's working on the hardware", "https://www.techradar.com/gaming/next-gen-xbox-console-is-officially-in-development-as-microsoft-confirms-its-working-on-the-hardware"]] },
  { title: "La prossima Xbox nel 2027, con chip AMD «Magnus»", area: "Hardware", status: "voce",
    claim: "Lancio nel 2027, console più potente della PS6 ma più costosa, ibrida tra console e PC. Un articolo citato sopra parla invece di documenti Microsoft che indicherebbero un inizio della prossima generazione dopo il 2028: non l'ho verificato.",
    who: "Il YouTuber Moore's Law is Dead, 13 ottobre 2025. La sua stima era già cambiata una volta, passando da fine 2026 al 2027.",
    confirmed: "Microsoft non ha confermato né data né specifiche.",
    src: [["VGC", "PS6 and next Xbox console are both aiming for 2027 release, separate reports claim", "https://www.videogameschronicle.com/news/ps6-and-next-xbox-console-are-both-aiming-for-2027-release-separate-reports-claim"],
          ["Tom's Guide", "PS6 and next-gen Xbox tipped for 2027 launch — 'it's the plan' claims leaker", "https://www.tomsguide.com/gaming/playstation/ps6-and-next-gen-xbox-tipped-for-2027-launch-its-the-plan-claims-leaker"]] },
  { title: "Prossimo Resident Evil principale verso il 2029", area: "Gioco", status: "voce",
    claim: "Il prossimo capitolo principale, che forse non si chiamerà «Resident Evil 10», punterebbe al 2029 e potrebbe slittare al 2031. Un remake di Code: Veronica sarebbe previsto nella prima metà del 2027 e uno di Resident Evil Zero nel 2028.",
    who: "Il leaker AestheticGamer (Dusk Golem) su X, 8 marzo 2026. GamingBolt lo ha definito un rumor. Lui stesso avverte che prevedere le date è «come chiedere a un indovino».",
    confirmed: "Nulla. Capcom non ha confermato. Il 22 settembre 2026 lo stesso leaker ha detto che il remake di Code: Veronica potrebbe essere slittato all'autunno 2027: vedi la scheda in «Rumor smentiti, ritirati o cambiati».",
    src: [["GamingBolt", "Resident Evil 10 Could Release in 2029, Resident Evil 1 Remake is About 4-7 Years Away – Rumor", "https://gamingbolt.com/resident-evil-10-could-release-in-2029-resident-evil-1-remake-is-about-4-7-years-away-rumor"]] },
  { title: "The Duskbloods slitta al 2027", area: "Gioco", status: "ufficiale",
    claim: "Il gioco di FromSoftware per Switch 2 esce il 18 marzo 2027 (data annunciata ai The Game Awards 2026), dopo il rinvio dal 2026 per rifinire regole e bilanciamento dopo il test di rete.",
    who: "FromSoftware, con un post sull'account X del gioco, 29 ottobre 2026.",
    confirmed: "Il rinvio al 2027 e la data del 18 marzo 2027 annunciata ai The Game Awards (vedi anche «Già annunciati»).",
    src: [["Game Informer", "The Duskbloods Delayed to 2027 So FromSoftware Can Adjust Game Rules and Balancing", "https://gameinformer.com/2026/10/29/the-duskbloods-delayed-to-2027-so-fromsoftware-can-adjust-game-rules-and-balancing"]] },
  { title: "Ninja Theory: proposta di chiusura", closed: true, area: "Industria", status: "ufficiale",
    claim: "Xbox ha avviato la consultazione con i dipendenti su una proposta di chiusura di Ninja Theory, lo studio di Hellblade, dopo che due accordi per cederlo sono saltati.",
    who: "Matt Booty, responsabile dei contenuti di Xbox, come riportato da Aftermath il 5 ottobre 2026 (aggiornato il 6).",
    confirmed: "La proposta di chiusura e i due accordi falliti, con la dichiarazione di Xbox citata da Aftermath. Hellblade: Senua era stato annunciato per il 2027: l'articolo non dice cosa accadrà al gioco. Microsoft non aveva risposto alla richiesta di commento al momento della pubblicazione.",
    src: [["Aftermath", "Ninja Theory layoffs and possible closure at Xbox Game Studios", "https://aftermath.site/ninja-theory-layoffs-closure-xbox-game-studios.md"]] },
  { title: "BioWare chiude e il nuovo Mass Effect è cancellato", closed: true, area: "Industria", status: "ufficiale",
    claim: "Lo studio chiude e lo sviluppo iniziale del prossimo Mass Effect si ferma. EA taglia circa il 3% del personale mondiale.",
    who: "BioWare, con un post sui social, 21 ottobre 2026. EA ha parlato di ristrutturazione in un memo ai dipendenti.",
    confirmed: "Chiusura e cancellazione. L'articolo non cita una dichiarazione diretta di EA sulla chiusura.",
    src: [["KATV", "EA shuts down BioWare, cancels development on next 'Mass Effect' project", "https://katv.com/news/entertainment/ea-shuts-down-bioware-cancels-development-on-next-mass-effect-project"]] },
  { title: "Dietro la chiusura di BioWare ci sarebbe un nuovo Star Wars Battlefront", area: "Industria", status: "riportato",
    claim: "EA non voleva spendere centinaia di milioni sia su Mass Effect sia su un progetto Star Wars e avrebbe scelto uno sparatutto Star Wars non annunciato. Pesano anche il debito da circa 18 miliardi di dollari dopo l'acquisizione e le lotte interne.",
    who: "Bloomberg, 30 ottobre 2026, come riportato da Game Developer. Non ho aperto l'articolo di Bloomberg.",
    confirmed: "Nulla. Né EA né Lucasfilm hanno commentato negli articoli letti. Game Informer, che riprende Bloomberg, parla di «Star Wars Battlefront III» sviluppato con Disney; Game Developer non usa quel nome. Ricontrollato il 3 novembre.",
    src: [["Game Developer (riprende Bloomberg)", "Report: EA shut down BioWare in favor of Star Wars: Battlefront sequel after previously decrying licensed games", "https://www.gamedeveloper.com/business/report-ea-shut-down-bioware-in-favor-of-star-wars-battlefront-sequel-after-previously-decrying-licensed-games"],
          ["Game Informer (riprende Bloomberg)", "EA reportedly closed BioWare to invest in developing Star Wars Battlefront III instead", "https://gameinformer.com/2026/10/30/ea-reportedly-closed-bioware-to-invest-in-developing-star-wars-battlefront-iii-instead"]] }
];
var CONFIRMED = [
  { d: "4 feb 2027", t: "Metro 2039", s: "PC, PS5, Xbox Series · data annunciata ai The Game Awards 2026", u: "https://techprincess.it/the-game-awards-2026-annunci-trailer-giochi/", n: "Tech Princess" },
  { d: "12 feb 2027", t: "Tomb Raider: Legacy of Atlantis", s: "PS5, PC, Xbox Series, Switch 2 · rinviato dal 2026", u: "https://videogameschronicle.com/news/tomb-raider-legacy-of-atlantis-has-been-delayed-to-2027/", n: "VGC" },
  { d: "23 feb 2027", t: "Fable", s: "PS5, Xbox Series, PC · data annunciata il 7 giugno 2026", u: "https://www.gematsu.com/2026/06/fable-launches-february-23-2027", n: "Gematsu" },
  { d: "18 mar 2027", t: "The Duskbloods", s: "Switch 2 · data annunciata ai The Game Awards 2026, dopo il rinvio al 2027 del 29 ottobre", u: "https://techprincess.it/the-game-awards-2026-annunci-trailer-giochi/", n: "Tech Princess" },
  { d: "19 mar 2027", t: "Resident Evil Requiem: Echoes of Spencer", s: "Annunciato ai The Game Awards 2026", u: "https://techprincess.it/the-game-awards-2026-annunci-trailer-giochi/", n: "Tech Princess" },
  { d: "7 apr 2027", t: "Exodus", s: "PC, PS5, Xbox Series · annunciato ai The Game Awards 2026", u: "https://techprincess.it/the-game-awards-2026-annunci-trailer-giochi/", n: "Tech Princess" },
  { d: "27 apr 2027", t: "Mariachi Legends", s: "Switch eShop · annunciato all'Opening Night Live di Gamescom 2026", u: "https://www.nintendolife.com/features/round-up-gamescom-opening-night-live-2026-every-switch-1-and-2-announcement-and-trailer", n: "Nintendo Life" },
  { d: "20 mag 2027", t: "God of War: Laufey", s: "PS5 · annunciato ai The Game Awards 2026", u: "https://techprincess.it/the-game-awards-2026-annunci-trailer-giochi/", n: "Tech Princess" },
  { d: "Primavera 2027", t: "Final Fantasy VII Revelation e Turok: Origins", s: "Versioni Switch/Switch 2 · annunciati all'Opening Night Live di Gamescom 2026", u: "https://www.nintendolife.com/features/round-up-gamescom-opening-night-live-2026-every-switch-1-and-2-announcement-and-trailer", n: "Nintendo Life" },
  { d: "2027", t: "Mega Man: Dual Override", s: "Versione Switch/Switch 2 · annunciato all'Opening Night Live di Gamescom 2026", u: "https://www.nintendolife.com/features/round-up-gamescom-opening-night-live-2026-every-switch-1-and-2-announcement-and-trailer", n: "Nintendo Life" }
];

/* ---------- Nara Studio ---------- */
var NARA = {
  facts: [
    ["Studio", "Nara Studio, Milano. Studio indipendente italiano con 15 persone attive in piena produzione a giugno 2026. Vuole restare piccolo (al massimo 20 persone), non diventare AAA e valuta un sequel, merchandise e una serie animata.", [["Multiplayer.it, febbraio", "https://multiplayer.it/notizie/annunciato-wonderful-neoran-valley-pokemon-like-cydonia-cifre-folli-kickstarter.html"], ["Multiplayer.it, giugno", "https://multiplayer.it/notizie/wonderful-neoran-valley-cydonia-parla-dello-sviluppo-e-delle-ispirazioni-del-monster-collector-per-pc-e-console.html"], ["Open", "https://www.open.online/2026/10/28/wonderful-neoran-valley-videogioco-italiano-sfida-pokemon-video-intervista/"]]],
    ["Persone", "Cydonia (Francesco Cilurzo), content creator e creative director, che ha costruito la community in 12 anni di streaming. Andrea Filippi, art director e co-fondatore.", [["Open", "https://www.open.online/2026/10/28/wonderful-neoran-valley-videogioco-italiano-sfida-pokemon-video-intervista/"], ["Multiplayer.it, giugno", "https://multiplayer.it/notizie/wonderful-neoran-valley-cydonia-parla-dello-sviluppo-e-delle-ispirazioni-del-monster-collector-per-pc-e-console.html"]]],
    ["Il gioco", "Wonderful Neoran Valley, monster collector roguelite a turni. Oltre 70 creature chiamate Neoran, che non si catturano ma si convincono con il dialogo; il protagonista, il Knight, ha il potere della preveggenza. Ispirazioni citate: Pokémon, Shin Megami Tensei, Slay the Spire, Balatro, Inscryption. Il trailer di marzo mostra un risvolto horror.", [["Multiplayer.it", "https://multiplayer.it/notizie/annunciato-wonderful-neoran-valley-pokemon-like-cydonia-cifre-folli-kickstarter.html"], ["GamesRadar", "https://www.gamesradar.com/games/rpg/pokemon-and-balatro-inspired-roguelike-with-an-unexpected-horror-twist-doubled-its-kickstarter-goal-in-20-minutes-and-is-now-570-percent-funded"]]],
    ["Uscita", "2028. L'annuncio di febbraio indica marzo 2028; il trailer di ottobre dice solo l'anno. Non ho trovato una data più precisa.", [["Multiplayer.it", "https://multiplayer.it/notizie/annunciato-wonderful-neoran-valley-pokemon-like-cydonia-cifre-folli-kickstarter.html"], ["Tech Princess", "https://techprincess.it/wonderful-neoran-valley-trailer/"]]],
    ["Piattaforme", "Non coerenti. Febbraio: solo PC, con Switch 2 legata a 400.000 euro. Giugno e ottobre: PC, PS5 e Switch 2. Il 28 ottobre Open scrive che per un porting su PlayStation o Xbox potrebbe servire un partner esterno, quindi la presenza di PS5 al lancio non è chiara. La scheda del gioco su Gematsu elenca PC, PS5 e Switch 2, uscita 2028, con Nara Studio come sviluppatore e publisher.", [["Multiplayer.it, febbraio", "https://multiplayer.it/notizie/annunciato-wonderful-neoran-valley-pokemon-like-cydonia-cifre-folli-kickstarter.html"], ["Multiplayer.it, giugno", "https://multiplayer.it/notizie/wonderful-neoran-valley-cydonia-parla-dello-sviluppo-e-delle-ispirazioni-del-monster-collector-per-pc-e-console.html"], ["Tech Princess", "https://techprincess.it/wonderful-neoran-valley-trailer/"], ["Open", "https://www.open.online/2026/10/28/wonderful-neoran-valley-videogioco-italiano-sfida-pokemon-video-intervista/"], ["Gematsu", "https://www.gematsu.com/games/wonderful-neoran-valley"]]],
    ["Raccolta fondi", "Kickstarter concluso con circa 920.000 euro da oltre 14.000 sostenitori, circa 3.000 dall'estero. Open lo definisce il videogioco italiano più finanziato di sempre su Kickstarter: è un'affermazione dell'articolo, non l'ho verificata. L'obiettivo iniziale era di 100.000 euro, raggiunto in circa 10 minuti. Vgmag (24 settembre) scrive «oltre il milione di dollari»: cifra in dollari che non ho verificato.", [["Open", "https://www.open.online/2026/10/28/wonderful-neoran-valley-videogioco-italiano-sfida-pokemon-video-intervista/"], ["Multiplayer.it", "https://multiplayer.it/notizie/annunciato-wonderful-neoran-valley-pokemon-like-cydonia-cifre-folli-kickstarter.html"]]],
    ["Doppiaggio", "Troy Baker per il Knight e Ben Starr per il drago Iris.", [["Tech Princess", "https://techprincess.it/wonderful-neoran-valley-trailer/"]]],
    ["Prossimi passi", "A giugno Cydonia ha annunciato novità importanti entro fine anno, e circa 1.900 persone partecipano come tester alpha e beta. Lo studio punta ora al mercato estero, in particolare al Giappone.", [["Multiplayer.it, giugno", "https://multiplayer.it/notizie/wonderful-neoran-valley-cydonia-parla-dello-sviluppo-e-delle-ispirazioni-del-monster-collector-per-pc-e-console.html"], ["Open", "https://www.open.online/2026/10/28/wonderful-neoran-valley-videogioco-italiano-sfida-pokemon-video-intervista/"]]],
    ["Editori e Giappone", "Secondo Open, Cilurzo descrive il settore editoriale come un labirinto complesso, con pochi investimenti, e Filippi dice che un editore che finanzia tutto il progetto pone limiti alla creatività. Lo studio potrebbe comunque servirsi di un terzo per marketing all'estero, localizzazione e porting su console. Filippi riferisce molto interesse dal Giappone e un post dello studio con 3,5 milioni di visualizzazioni.", [["Open", "https://www.open.online/2026/10/28/wonderful-neoran-valley-videogioco-italiano-sfida-pokemon-video-intervista/"]]],
    ["Lucca 2026", "Stand in Sala Canova dal 28 ottobre al 1° novembre con meet & greet quotidiani e, per la prima volta, merchandise ufficiale. Il 30 ottobre era previsto un watch party del trailer al Teatro del Giglio con domande e risposte. Nuova key art di LRNZ; Cydonia ha confermato un grande rifacimento del Knight.", [["Vgmag", "https://www.vgmag.it/443437/wonderful-neoran-valley-torna-sotto-i-riflettori-nuovo-trailer-prima-di-lucca-comics-games-2026/"], ["FantasyMagazine", "https://www.fantasymagazine.it/38576/wonderful-neoran-valley-a-lucca-comics-and-games-2026-con-un-nuovo-trailer-e-uno-stand-dedicato"], ["IlVideogiocatore", "https://www.ilvideogiocatore.it/2026/11/03/lucca-comics-games-2026-bilancio-videogiochi/"]]]
  ],
  timeline: [
    { when: "27 feb 2026", text: "Annuncio e avvio del Kickstarter. Obiettivo di 100.000 euro raggiunto in circa 10 minuti, oltre 300.000 euro al momento dell'articolo. Uscita prevista a marzo 2028, solo PC.", src: [["Multiplayer.it", "https://multiplayer.it/notizie/annunciato-wonderful-neoran-valley-pokemon-like-cydonia-cifre-folli-kickstarter.html"]] },
    { when: "1 mar 2026", text: "Oltre 570.000 dollari, circa il 570% dell'obiettivo, da quasi 8.000 sostenitori. Obiettivo raddoppiato in 20 minuti; nuovo trailer con un risvolto horror.", src: [["GamesRadar", "https://www.gamesradar.com/games/rpg/pokemon-and-balatro-inspired-roguelike-with-an-unexpected-horror-twist-doubled-its-kickstarter-goal-in-20-minutes-and-is-now-570-percent-funded"]], note: "GamesRadar conta in dollari" },
    { when: "11 mar 2026", text: "Oltre 800.000 dollari, più di sette volte l'obiettivo, con 18 giorni alla fine. Obiettivi extra: modalità infinita, versione Switch 2, altre creature, nuove missioni e indipendenza senza publisher.", src: [["PC Gamer", "https://www.pcgamer.com/games/rpg/pokemon-streamers-kickstarter-for-a-roguelite-monster-collector-hits-its-target-in-10-minutes-then-blows-past-usd800k/"]] },
    { when: "11 giu 2026", text: "Intervista a Cydonia: oltre 918.000 euro raccolti, 15 persone nel team, gioco in piena produzione, circa 1.900 tester. Piattaforme: PC, PS5 e Switch 2.", src: [["Multiplayer.it", "https://multiplayer.it/notizie/wonderful-neoran-valley-cydonia-parla-dello-sviluppo-e-delle-ispirazioni-del-monster-collector-per-pc-e-console.html"]] },
    { when: "24 set 2026", text: "Annunciato il nuovo trailer per il 27 ottobre alle 15:00, in diretta sul canale Twitch di Cydonia, con la nuova key art di LRNZ. Annunciata la presenza a Lucca.", src: [["Vgmag", "https://www.vgmag.it/443437/wonderful-neoran-valley-torna-sotto-i-riflettori-nuovo-trailer-prima-di-lucca-comics-games-2026/"]] },
    { when: "12 ott 2026", text: "Confermato lo stand dedicato a Lucca, in Sala Canova dal 28 ottobre al 1° novembre. Cydonia conferma un grande rifacimento del protagonista.", src: [["FantasyMagazine", "https://www.fantasymagazine.it/38576/wonderful-neoran-valley-a-lucca-comics-and-games-2026-con-un-nuovo-trailer-e-uno-stand-dedicato"]] },
    { when: "27 ott 2026", text: "Esce il nuovo trailer «Welcome to the Valley», secondo Gematsu. Il 15:00 e il canale Twitch vengono dall'annuncio del 24 settembre.", src: [["Gematsu", "https://www.gematsu.com/games/wonderful-neoran-valley"]], note: "non ho trovato una registrazione della diretta" },
    { when: "28 ott 2026", text: "Trailer «Welcome to the Valley» con nuove meccaniche di combattimento e tre creature inedite (Fortuna, Alacris, Biskem). Secondo Open è stato presentato a Lucca Comics & Games. Kickstarter chiuso a circa 920.000 euro da oltre 14.000 sostenitori; il gioco è in wishlist su Steam. Uscita nel 2028.", src: [["Tech Princess", "https://techprincess.it/wonderful-neoran-valley-trailer/"], ["Open", "https://www.open.online/2026/10/28/wonderful-neoran-valley-videogioco-italiano-sfida-pokemon-video-intervista/"]] },
    { when: "30 ott 2026", text: "Watch party del trailer al Teatro del Giglio di Lucca, con domande e risposte con il team.", src: [["FantasyMagazine", "https://www.fantasymagazine.it/38576/wonderful-neoran-valley-a-lucca-comics-and-games-2026-con-un-nuovo-trailer-e-uno-stand-dedicato"]], note: "evento annunciato: non ho trovato un resoconto" }
  ]
};

/* ---------- Case di sviluppo, eventi, uscite, rumor smentiti ---------- */
var COUNTRIES = [["all", "Tutti"], ["it", "Italia"], ["int", "Internazionali"]];
var STUDIOS = [
  { name: "Nara Studio", code: "IT", country: "Italia", it: true, role: "Sviluppatore indipendente (Milano)", items: [
    { when: "28 ott 2026", text: "Nuovo trailer di Wonderful Neoran Valley, con il Kickstarter chiuso a circa 920.000 euro da oltre 14.000 sostenitori. Uscita nel 2028. Tutti i dettagli sono nella scheda Nara Studio.", src: [["Open", "https://www.open.online/2026/10/28/wonderful-neoran-valley-videogioco-italiano-sfida-pokemon-video-intervista/"], ["Tech Princess", "https://techprincess.it/wonderful-neoran-valley-trailer/"]] }
  ] },
  { name: "Milestone", code: "IT", country: "Italia", it: true, role: "Sviluppatore e publisher di giochi di corse", items: [
    { when: "26 mar 2026", text: "Screamer, il rilancio dello storico gioco di corse degli anni '90, esce su PS5, Xbox Series e PC. Multiplayer.it lo valuta 7/10 e raccoglie 22 voti della stampa, da 5 a 9,5.", src: [["Recensione", "https://multiplayer.it/recensioni/screamer-recensione.html"], ["Sintesi dei voti", "https://multiplayer.it/notizie/voti-di-screamer-sono-positivi-pur-al-netto-di-qualche-eccezione.html"]] },
    { when: "17 lug 2026", text: "Intervista a Luisa Bixio, CEO: Milestone si dice autofinanziata e in utile, rimasta fuori dai tagli del gruppo Embracer. Segnala che in Italia mancano sostegno strutturato e incentivi: il tax credit per il videogioco è arrivato in ritardo e vale circa il 2-3% dei fondi per il cinema. Le donne sono circa il 18% dei dipendenti.", src: [["Forbes Italia", "https://forbes.it/2026/07/17/il-futuro-del-gaming-in-italia-creativita-proprieta-intellettuali-e-sfide-globali-nella-visione-di-milestone"]], note: "dichiarazioni dell'azienda, non verificate in modo indipendente" }
  ] },
  { name: "Kunos Simulazioni e Digital Bros (505 Games)", code: "IT", country: "Italia", it: true, role: "Sviluppatore di simulatori di guida e gruppo editore", items: [
    { when: "3 giu 2026", text: "Assetto Corsa EVO, in accesso anticipato su Steam con 505 Games come editore, riceve l'aggiornamento 0.7: cinque nuove auto, tra cui Audi R8 LMS GT3 Evo II e Porsche 935, un primo SDK per creare auto, il sistema Safety Rating e un nuovo sistema di particelle.", src: [["CogConnected", "https://cogconnected.com/?p=387406"]] },
    { when: "14 nov 2023", text: "Contesto storico: Digital Bros annunciò licenziamenti per circa il 30% del personale mondiale, soprattutto negli studi, e una strategia su seguiti e produzioni meno numerose ma più costose.", src: [["Multiplayer.it", "https://multiplayer.it/notizie/digital-bros-annuncia-licenziamenti-per-30-della-sua-forza-lavoro.html"]], note: "notizia del 2023" }
  ] },
  { name: "IPID e la scena indie italiana", code: "IT", country: "Italia", it: true, role: "Associazione che organizza Svilupparty", items: [
    { when: "8-10 mag 2026", text: "Svilupparty arriva alla 17ª edizione a Bologna, con prova gratuita dei giochi. Titoli citati nell'annuncio di gennaio: Slaps & Beans (con Bud Spencer e Terence Hill), Retro Gadgets, Stonemachia, Simon The Sorcerer Origins e Terminator Survivors. L'articolo non indica gli studi che li sviluppano.", src: [["Multiplayer.it", "https://multiplayer.it/notizie/svilupparty-2026-torna-a-bologna-la-festa-degli-sviluppatori-italiani-di-videogiochi.html"]], note: "non ho trovato un resoconto dell'evento" }
  ] },
  { name: "Nintendo", code: "JP", country: "Giappone", it: false, role: "Publisher e sviluppatore", items: [
    { when: "5 nov 2026", text: "Risultati del primo semestre dell'anno fiscale (aprile-settembre 2026), dal comunicato ufficiale Nintendo del 5 novembre: ricavi 966 miliardi di yen (-12,1%), utile operativo 216,5 miliardi (+49,1%). Switch 2: 6,49 milioni di console nel semestre (-37,4%) e 24,49 milioni di giochi (+18,8%); vendite digitali a 249,6 miliardi di yen (+60,5%). Entro fine ottobre le Switch 2 vendute ai giocatori hanno superato i 25 milioni. Previsioni annuali confermate.", src: [["Nintendo Co., Ltd. (comunicato ufficiale)", "https://www.nintendo.co.jp/ir/pdf/2026/261105e.pdf"], ["Nintendo, materiale esplicativo risultati", "https://www.nintendo.co.jp/ir/pdf/2026/261105_3e.pdf"]] },
    { when: "8 set 2026", text: "Nel Direct di settembre annuncia The Legend of Zelda: Ocarina of Time come remake per Switch 2, in uscita il 5 novembre.", src: [["Gematsu", "https://www.gematsu.com/2026/09/the-legend-of-zelda-ocarina-of-time-remake-launches-november-5"]] }
  ] },
  { name: "Capcom", code: "JP", country: "Giappone", it: false, role: "Publisher e sviluppatore", items: [
    { when: "28 lug 2026", text: "Primo trimestre (aprile-giugno 2026): Resident Evil Requiem supera 8 milioni di copie, Pragmata supera 2,5 milioni, utile operativo a 41,05 miliardi di yen (+66,9%).", src: [["Video Games Chronicle", "https://www.videogameschronicle.com/news/capcom-reports-another-strong-quarter-as-resident-evil-requiem-passes-8-million-sold-and-pragmata-hits-2-5-million/"]], note: "dato di luglio: i risultati del trimestre successivo non li ho trovati" }
  ] },
  { name: "Bandai Namco", code: "JP", country: "Giappone", it: false, role: "Publisher e sviluppatore", items: [
    { when: "9 ott 2026", text: "Ace Combat 8: Wings of Theve supera 1 milione di copie nella prima settimana, il più veloce della serie, secondo i profili ufficiali del gioco.", src: [["Push Square", "https://www.pushsquare.com/news/2026/10/ace-combat-8-has-sold-one-million-copies-faster-than-any-previous-entry-in-the-series"]] }
  ] },
  { name: "Bethesda Game Studios (Microsoft)", code: "US", country: "Stati Uniti", it: false, role: "Sviluppatore", items: [
    { when: "3 nov 2026", text: "Todd Howard annuncia titolo e logo di The Elder Scrolls VI: Sentinel in un video per i 40 anni dello studio. Piattaforme, finestra di uscita e gameplay non sono stati comunicati. Jason Schreier di Bloomberg scrive che il gioco è ancora lontano più di due anni: è una sua stima, non dell'azienda.", src: [["Shacknews", "https://shacknews.com/article/151249/the-elder-scrolls-6-sentinel-reveal"], ["Dexerto", "https://www.dexerto.com/gaming/elder-scrolls-vi-reportedly-still-more-than-2-years-away-despite-bethesda-finally-revealing-its-name-3424474/"]] }
  ] },
  { name: "Xbox Game Studios (Microsoft)", code: "US", country: "Stati Uniti", it: false, role: "Publisher", items: [
    { when: "5-6 ott 2026", text: "Ninja Theory (Hellblade) ha iniziato i licenziamenti. Matt Booty dice che due accordi per cedere lo studio sono saltati e Xbox avvia la consultazione con i dipendenti su una proposta di chiusura, valutando altre strade. Hellblade: Senua era stato annunciato per il 2027; Project Mara era stato cancellato a giugno.", src: [["Aftermath", "https://aftermath.site/ninja-theory-layoffs-closure-xbox-game-studios.md"]], note: "Microsoft non aveva ancora risposto alla richiesta di commento di Aftermath" },
    { when: "lug 2026", text: "Microsoft taglia 1.600 posti e toglie dal proprio portafoglio Double Fine, Compulsion, Undead Labs e Ninja Theory. Double Fine e Compulsion diventano indipendenti; Undead Labs diventa indipendente e di proprietà dei dipendenti. Arkane sarebbe in trattative sul proprio futuro: riportato, non confermato.", src: [["Aftermath", "https://aftermath.site/ninja-theory-layoffs-closure-xbox-game-studios.md"]] }
  ] },
  { name: "Electronic Arts e BioWare", code: "US", country: "Stati Uniti", it: false, role: "Publisher e studio", items: [
    { when: "21 ott 2026", text: "BioWare chiude e il nuovo Mass Effect viene cancellato; EA parla di ristrutturazione, con tagli di circa il 3% del personale mondiale.", src: [["KATV", "https://katv.com/news/entertainment/ea-shuts-down-bioware-cancels-development-on-next-mass-effect-project"]] },
    { when: "30 ott 2026", text: "Secondo Bloomberg, dietro la scelta ci sarebbe un nuovo Star Wars Battlefront. EA e Lucasfilm non hanno commentato negli articoli letti: vedi la scheda nei Rumor.", src: [["Game Developer", "https://www.gamedeveloper.com/business/report-ea-shut-down-bioware-in-favor-of-star-wars-battlefront-sequel-after-previously-decrying-licensed-games"], ["Game Informer", "https://gameinformer.com/2026/10/30/ea-reportedly-closed-bioware-to-invest-in-developing-star-wars-battlefront-iii-instead"]] }
  ] },
  { name: "Ubisoft e Vantage Studios", code: "FR", country: "Francia", it: false, role: "Publisher e sviluppatore", items: [
    { when: "22 nov 2025", text: "Tencent completa l'investimento di 1,16 miliardi di euro in Vantage Studios (Assassin's Creed, Far Cry, Rainbow Six), per una quota economica del 26,32%. Ubisoft ne mantiene il controllo. Vantage è operativa dal 1° ottobre 2025.", src: [["Gamesmarket", "https://www.gamesmarket.global/tencent-completes-strategic-investment-in-ubisofts-vantage-studios/"]], note: "notizia di un anno fa: non ho trovato risultati Ubisoft recenti verificati" }
  ] },
  { name: "Microsoft (Xbox)", code: "US", country: "Stati Uniti", it: false, role: "Publisher", items: [
    { when: "8 dic 2026", text: "Xbox chiude l'anno fiscale 2026 (terminato il 30 giugno) con ricavi di 21,79 miliardi di dollari, in calo del 7%: contenuti e servizi -5%, hardware -29% per le minori console vendute (annual report Microsoft). All'assemblea degli azionisti dell'8 dicembre la CFO Amy Hood parla di maggiore peso su grandi giochi e valore per i giocatori. Il 2 dicembre Xbox ha rimosso l'approvazione preventiva dei concept per gli sviluppatori (fino a 14 giorni lavorativi risparmiati; restano controlli di identità, legali, sicurezza e certificazione) e permette ai membri ID@Xbox di usare una console retail come devkit.", src: [["WindowsForum", "https://windowsforum.com/news/microsoft-sharpens-xbox-focus-on-games-and-player-value-after-7-revenue-decline.456308/"], ["TwistedVoxel", "https://twistedvoxel.com/microsoft-xbox-strategy-games-player-value/"], ["Tech-Insider (riporta Xbox Wire)", "https://tech-insider.org/xbox-concept-approval-removed-retail-devkit-playtest-10000-players/"]], note: "numeri dall'annual report Microsoft come riportati dalle testate indicate; documento primario non aperto direttamente" }
  ] },
  { name: "Sony (PlayStation)", code: "JP", country: "Giappone", it: false, role: "Publisher e sviluppatore", items: [
    { when: "30 dic 2026", text: "Giochi mensili PlayStation Plus di gennaio 2027, dal 5 gennaio al 1° febbraio per tutti i livelli: Ghost of Yōtei Legends (PS5, versione standalone senza gioco base), Kena: Bridge of Spirits (PS5/PS4), Party Animals (PS5) e Tails of Iron 2: Whiskers of Winter (PS5/PS4). La selezione può variare per regione.", src: [["PlayStation Blog", "https://blog.playstation.com/2026/12/30/playstation-plus-monthly-games-for-january-ghost-of-yotei-legends-kena-bridge-of-spirits-party-animals-tails-of-iron-2-whiskers-of-winter/"]] },
    { when: "5 nov 2026", text: "Trimestre luglio-settembre 2026 del segmento Game & Network Services (risultati Sony del 5 novembre): vendite 1.208,5 miliardi di yen (+8,6%), utile operativo 220,1 miliardi (+82,8%, margine circa 18,2%). PS5 spedite nel trimestre: 2,6 milioni (-35%); giochi PS4/PS5 venduti 88,2 milioni (+9,8%). A novembre le PS5 totali hanno superato i 100 milioni. Sony ha fissato al 1° dicembre 2027 l'ultimo ordine di dischi per i nuovi giochi PlayStation: dal gennaio 2028 niente più produzione di dischi per i nuovi titoli (le ristampe dei titoli esistenti restano possibili).", src: [["GamesBeat (dati Sony)", "https://gamesbeat.com/sonys-game-division-profits-rose-83-in-september-quarter-but-ps5-sales-dipped/"], ["Kantan.News", "https://kantan.news/news/sony-is-in-no-rush-for-ps6-ps5-sales-surpass-100-million"], ["WatchPreviously", "https://www.watchpreviously.com/news/sony-totoki-ps5-100-million-no-rush-ps6-december-17/"]], note: "fonti secondarie sui documenti Sony" }
  ] },
  { name: "Sports Interactive (SEGA)", code: "UK", country: "Regno Unito", it: false, role: "Sviluppatore di Football Manager", items: [
    { when: "21 ott 2026", text: "Football Manager 27 esce il 10 novembre, con prova gratuita dal 29 ottobre al 3 novembre su PC e Mac. Segue FM26, criticato per bug e funzioni mancanti: lo studio ha ammesso di non aver raggiunto le aspettative.", src: [["Video Games Chronicle", "https://videogameschronicle.com/news/football-manager-27-is-launching-for-free-for-a-limited-time-following-troubled-26-game"]] }
  ] }
];
var EVENTS = [
  { name: "Svilupparty 2026", start: "2026-05-08", end: "2026-05-10", when: "8–10 mag 2026", where: "TPO, Bologna",
    text: "17ª edizione della festa degli sviluppatori e dei giochi indie italiani, organizzata dall'associazione IPID, con prova gratuita dei giochi. Titoli citati nell'annuncio di gennaio: Slaps & Beans (con Bud Spencer e Terence Hill), Retro Gadgets, Stonemachia, Simon The Sorcerer Origins e Terminator Survivors. La fonte non indica gli studi. Non ho trovato un resoconto dell'evento.",
    src: [["Multiplayer.it (IT)", "https://multiplayer.it/notizie/svilupparty-2026-torna-a-bologna-la-festa-degli-sviluppatori-italiani-di-videogiochi.html"]] },
  { name: "Gamescom 2026", start: "2026-08-26", end: "2026-08-30", when: "26–30 ago 2026", where: "Colonia, Germania",
    text: "Opening Night Live il 25 agosto, condotta da Geoff Keighley. Tra i giochi confermati per la fiera: Gears of War: E-Day, Fable, Onimusha: Way of the Sword, Ace Combat 8 e Crimson Desert. Dall'Opening Night Live: The Witcher III: Wild Hunt Remastered su Switch 2 dal 29 settembre 2026 e Mega Man: Dual Override nel 2027. La pagina della prima fonte contiene tracce di edizioni passate: ricontrolla le date sul sito ufficiale.",
    src: [["Sortiraparis (EN)", "https://www.sortiraparis.com/en/what-to-do-in-paris/gaming/articles/280182-gamescom-2026-dates-opening-night-live-and-the-lineup-for-the-video-game-expo"], ["Nintendo Life (EN)", "https://www.nintendolife.com/features/round-up-gamescom-opening-night-live-2026-every-switch-1-and-2-announcement-and-trailer"]] },
  { name: "Tokyo Game Show 2026", start: "2026-09-17", end: "2026-09-20", when: "17–20 set 2026", where: "Makuhari Messe, Chiba, Giappone",
    text: "257.642 visitatori, un po' meno dei 263.101 del 2025. Il quinto giorno, il 21 settembre, è stato annullato per l'arrivo di un tifone. Il titolo di un altro articolo della stessa testata indica la prossima edizione dal 16 al 20 settembre 2027.",
    src: [["FinalWeapon: affluenza (EN)", "https://finalweapon.net/2026/09/20/tokyo-game-show-2026-ends-early-with-in-person-attendance-of-257642/"], ["FinalWeapon: edizione 2027 (EN)", "https://finalweapon.net/2026/09/20/tokyo-game-show-returns-september-16-20-2027/"]] },
  { name: "Paris Games Week 2026", start: "2026-10-22", end: "2026-10-25", when: "22–25 ott 2026", where: "Paris Expo Porte de Versailles, Padiglione 1, Parigi",
    text: "Edizione «Playground» per i 15 anni della fiera. Giochi in prova: Alien: Isolation 2 e Persona 4 Revival da SEGA, Ace Combat 8 e Gundam Rogue Orbit da Bandai Namco, Marvel's Wolverine nello spazio PlayStation. Sul palco principale una sfida a Fortnite del creator Inoxtag. La fonte riporta prezzi dei biglietti in contraddizione tra loro, quindi non li riporto.",
    src: [["Sortiraparis (EN)", "https://www.sortiraparis.com/en/what-to-do-in-paris/gaming/articles/54523-paris-games-week-2026-dates-schedule-games-to-try-and-tickets"]] },
  { name: "Lucca Comics & Games 2026", start: "2026-10-28", end: "2026-11-01", when: "28 ott – 1 nov 2026", where: "Lucca, Toscana",
    text: "60ª edizione, con il videogioco al centro. Ospiti: Yoshinori Kitase, Hideki Kamiya e Mikael Kasurinen di Remedy. Anteprime giocabili Plaion (Alien: Isolation 2, Stranger Than Heaven, Persona 4 Revival), Metaphor: ReFantazio su Switch 2 e un'area Bandai Namco di oltre 400 mq. Torneo di EA Sports FC 27 con finale nazionale il 30 e 31 ottobre. Bilancio di IlVideogiocatore (3 novembre): circa 345.000 partecipanti, con una stima di 800.000 visitatori in città. Tra gli ospiti anche Charles Cecil e Noah Falstein. CD Projekt Red ha mostrato una demo di Songs of the Past, espansione di The Witcher 3 prevista nel 2027; tra gli italiani, Nara Studio con il trailer di Wonderful Neoran Valley. Prossima edizione dal 28 ottobre al 1° novembre 2027.",
    src: [["Smartworld (IT)", "https://www.smartworld.it/news/lucca-comics-and-games-2026.html"], ["IlVideogiocatore (IT)", "https://www.ilvideogiocatore.it/2026/11/03/lucca-comics-games-2026-bilancio-videogiochi/"]] },
  { name: "The Game Awards 2026", start: "2026-12-10", end: "2026-12-10", when: "10 dic 2026", where: "Peacock Theater, Los Angeles",
    text: "Diretta su YouTube e Twitch. Grand Theft Auto VI ha vinto Game of the Year e altri premi (VGC parla di 8 premi in totale; l'elenco che ho letto ne mostra 7: Game Direction, Narrative, Score & Music, Audio Design, Performance di Manni L. Perez e Action/Adventure). Altri vincitori: Phantom Blade Zero per Best Action, The Blood of Dawnwalker per Best RPG, Big Walk per Best Independent Game e Zelda: Ocarina of Time per Best Art Direction. Tra gli annunci, secondo Tech Princess: Metro 2039 (4 febbraio 2027), Resident Evil Requiem: Echoes of Spencer (19 marzo 2027), God of War: Laufey (20 maggio 2027, PS5) e un nuovo BioShock senza data. Non ho trovato vincitori italiani né novità su Nara Studio.",
    src: [["Insider Gaming (EN)", "https://insider-gaming.com/the-game-awards-2026-date-and-venue-revealed/"], ["Gfinity (EN)", "https://www.gfinityesports.com/article/gta-6-confirmed-eligible-for-nominations-at-the-game-awards-2026"], ["VGC, vincitori (EN)", "https://www.videogameschronicle.com/news/the-game-awards-2026-complete-list-of-winners/"], ["Tech Princess, annunci (IT)", "https://techprincess.it/the-game-awards-2026-annunci-trailer-giochi/"]] },
  { name: "GDC Festival of Gaming 2027", start: "2027-03-01", end: "2027-03-04", when: "1–4 mar 2027", where: "Moscone Center, San Francisco, USA",
    text: "Nuovo formato a 4 giorni (prima 5), con Business Hall. GDC Awards il 2 marzo, IGF il 3 marzo.",
    src: [["Sito ufficiale GDC (EN)", "https://gdconf.com/"]] },
  { name: "Gamescom 2027", start: "2027-08-23", end: "2027-08-29", when: "23–29 ago 2027", where: "Colonia, Germania",
    text: "Il periodo include i giorni per addetti ai lavori: l'ingresso generale è previsto dal 26 al 29 agosto. La data della Opening Night Live non è ancora indicata.",
    src: [["Gameswelt (DE)", "https://www.gameswelt.de/gamescom-koeln/news/termin-fuer-das-kommende-jahr-steht-bereits-fest-334660"]] },
  { name: "Tokyo Game Show 2027", start: "2027-09-16", end: "2027-09-20", when: "16–20 set 2027", where: "Makuhari Messe, Chiba, Giappone",
    text: "Cinque giorni, come il 2026; il 20 settembre è festa nazionale in Giappone. Suddivisione tra giorni business e pubblico da confermare da CESA.",
    src: [["FinalWeapon: edizione 2027 (EN)", "https://finalweapon.net/2026/09/20/tokyo-game-show-returns-september-16-20-2027/"]] },
  { name: "Paris Games Week 2027", start: "2027-10-28", end: "2027-10-31", when: "28–31 ott 2027", where: "Paris Expo Porte de Versailles, Parigi",
    text: "Stesso weekend di Lucca Comics & Games 2027: chi segue entrambi deve scegliere.",
    src: [["Sito ufficiale Paris Games Week (EN)", "https://www.parisgamesweek.com/en"]] },
  { name: "Lucca Comics & Games 2027", start: "2027-10-28", end: "2027-11-01", when: "28 ott – 1 nov 2027", where: "Lucca, Toscana",
    text: "Date annunciate alla chiusura dell'edizione 2026 (345.000 partecipanti). Stesso weekend della Paris Games Week 2027: chi segue entrambi deve scegliere.",
    src: [["Comunicato ufficiale Lucca Comics & Games (IT)", "https://www.luccacomicsandgames.com/wp-content/uploads/2026/11/CS_1.11.2026_CHIUSURA.docx-1.pdf"]] },
  { name: "The Game Awards 2027", start: "2027-12-09", end: "2027-12-09", when: "9 dic 2027", where: "Peacock Theater, Los Angeles",
    text: "Annunciato il 29 dicembre 2026 sul sito ufficiale. In Europa si segue nella notte tra 9 e 10 dicembre.",
    src: [["Sito ufficiale The Game Awards (EN)", "https://thegameawards.com/news/tga-2027-set-for-december-9"]] }
];
var RELEASES = [
  { d: "15 gen", t: "Stranger Than Heaven (PS5, Xbox Series X|S, PC, Game Pass)", s: "IlVideogiocatore", u: "https://www.ilvideogiocatore.it/2026/12/29/videogiochi-piu-attesi-2027/" },
  { d: "28 gen", t: "Until Dawn 2 (PS5)", s: "IlVideogiocatore", u: "https://www.ilvideogiocatore.it/2026/12/29/videogiochi-piu-attesi-2027/" },
  { d: "28 gen", t: "Metroid Ravenous (Switch 2)", s: "IlVideogiocatore", u: "https://www.ilvideogiocatore.it/2026/12/29/videogiochi-piu-attesi-2027/" }
];
var DISPROVEN = [
  { title: "Xbox cancellerebbe la prossima console", status: "smentito", label: "Smentito", area: "Hardware",
    claim: "Microsoft avrebbe cancellato la console Xbox di nuova generazione e lasciato l'hardware per puntare su cloud e software.",
    who: "Un utente di ResetEra, SneakersSO, che citava fonti interne a Team Xbox, a inizio ottobre 2025. Il post diceva che i piani erano «in sospeso»; sui social è diventato «cancellati».",
    confirmed: "Microsoft ha risposto a Windows Central che investe attivamente nelle future console e nei dispositivi progettati e costruiti da Xbox (dichiarazione riportata il 6 ottobre 2025). Il 21 ottobre 2025 è seguita la conferma dello sviluppo con AMD, vedi la scheda sulla prossima Xbox.",
    src: [["Pure Xbox", "Xbox Issues Statement Denying Rumour That Next-Gen Console Could Be Cancelled", "https://www.purexbox.com/news/2025/10/xbox-issues-statement-denying-rumour-that-next-gen-console-could-be-cancelled"]] },
  { title: "Il leaker CYBERLEEK avrebbe la build PC di GTA VI", status: "smentito", label: "Ritirato", area: "Gioco",
    claim: "Il leaker avrebbe avuto la build PC completa di GTA VI e minacciava di pubblicarla se Rockstar non avesse soddisfatto le sue richieste.",
    who: "Insider Gaming, che aveva pubblicato la notizia.",
    confirmed: "Insider Gaming ha ritirato l'articolo, scrivendo che si basava su contenuti fabbricati che circolano online: la notizia poggiava su uno screenshot e una discussione online rivelatisi falsi. Secondo la fonte, la minaccia veniva probabilmente da qualcuno che usava il nome del leaker. L'articolo originale è stato cancellato, quindi mi baso sul resoconto di Khel Now del 23 agosto 2026.",
    src: [["Khel Now", "Is Cyberleek releasing a full GTA 6 PC build? Report officially debunked", "https://khelnow.com/gaming/is-cyberleek-releasing-a-full-gta-6-pc-build-report-officially-debunked-202608"]] },
  { title: "Un altro rinvio di GTA VI", status: "smentito", label: "Chiarito", area: "Gioco",
    claim: "Circolava la voce di un nuovo rinvio di GTA VI.",
    who: "Una frase del giornalista Jason Schreier in un podcast, tolta dal contesto: aveva detto che un altro rinvio è possibile «perché è un videogioco» e che non lo sorprenderebbe un'uscita in autunno.",
    confirmed: "Schreier ha chiarito pubblicamente di non aver mai detto che il gioco sarebbe stato rinviato di nuovo (articolo del 10 gennaio 2026). La data del 19 novembre 2026 è rimasta, vedi sopra.",
    src: [["Generación Xbox", "This is how the false rumor about the new delay of GTA 6 was born", "https://en.generacionxbox.com/this-is-how-the-false-rumor-about-the-new-delay-of-gta-6-was-born"]] },
  { title: "Un nuovo Star Fox per Switch 2 ad aprile 2026", status: "smentito", label: "Non avvenuto", area: "Gioco",
    claim: "Un nuovo Star Fox per Switch 2 sarebbe stato presentato ad aprile 2026 e uscito nello stesso anno.",
    who: "L'insider NateTheHate.",
    confirmed: "L'annuncio non c'è stato ad aprile. Un articolo del 2 maggio 2026 riporta che l'insider ha detto che la tempistica era «sbagliata» (è il titolo dell'articolo). Non ho letto la sua risposta completa. Ricontrollato l'8 novembre: un resoconto dei risultati Nintendo (Otakukart, 5 novembre) elenca Star Fox tra i giochi Switch 2 con 1,17 milioni di copie, quindi il gioco è uscito più tardi; date di annuncio e di uscita non verificate.",
    src: [["OpenCritic", "Reliable Leaker Says New Star Fox Reveal Timing Was \"Off The Mark\"", "https://opencritic.com/news/30515/reliable-leaker-says-new-star-fox-reveal-timing-was-off-the-mark-"],
          ["Otakukart", "Nintendo reports November 2026 financial results", "https://otakukart.com/nintendo-reports-november-2026-financial-results-switch-2-sales-reach-26-35-million-original-switch-hits-157-20-million-units-as-operating-profit-rises-49-1/"]] },
  { title: "Il remake di Code: Veronica potrebbe slittare all'autunno 2027", status: "smentito", label: "Rivisto", area: "Gioco",
    claim: "Prima si parlava della prima metà del 2027. Il 22 settembre 2026 il leaker ha detto che c'è «un'alta probabilità» che sia scivolato all'autunno 2027, e collega la cosa all'assenza di Capcom dal Tokyo Game Show.",
    who: "Dusk Golem, in un post sui social, ripreso da Gameranx come rumor.",
    confirmed: "Nulla. Nell'articolo letto Capcom non commenta. Capcom ha annunciato solo il 2027, senza stagione. Il collegamento con il Tokyo Game Show è una deduzione del leaker, non confermata.",
    src: [["Gameranx", "Rumor: Resident Evil Veronica's 2027 release has slipped to fall that year", "https://gameranx.com/updates/id/564154/article/rumor-resident-evil-veronicas-2027-release-has-slipped-to-fall-that-year/"]] }
];

/* ---------- Notizie di dicembre (aggiunte ai giochi e agli articoli) ---------- */
GAMES.push(
  { id: "gta6", genre: "avv", name: "Grand Theft Auto VI", meta: "Azione e avventura open world · uscito il 19 novembre 2026 · PS5, Xbox Series X|S",
    agg: [["Vendite", "3,79 miliardi di dollari", "nelle prime 24 ore, stima di Rockstar e Take-Two (HNGN)"], ["Metacritic", "99", "secondo Tech-ish e HNGN"]] },
  { id: "gow", genre: "avv", name: "God of War: Laufey", meta: "Azione e avventura · in uscita il 20 maggio 2027 · PS5", agg: [] },
  { id: "bond", genre: "avv", name: "007 First Light", meta: "Azione e infiltrazione · uscito il 27 maggio 2026 · PS5, Xbox Series X|S, PC · seguito annunciato il 18 dicembre", agg: [] },
  { id: "revero", genre: "avv", name: "Resident Evil Code Veronica (remake)", meta: "Survival horror · remake · autunno 2027 secondo l'elenco VGC dei Game Awards", agg: [] },
  { id: "bigwalk", genre: "avv", name: "Big Walk", meta: "Avventura cooperativa · House House · premio Games for Impact ai The Game Awards 2026", agg: [] },
  { id: "layton", genre: "avv", name: "Professeur Layton", meta: "Avventura a rompicapi · il gioco è stato modificato dopo i blocchi dei giocatori", agg: [] },
  { id: "halo", genre: "shooter", name: "Halo", meta: "Franchise di sparatutto · Halo: Campaign Evolved", agg: [] },
  { id: "atomic", genre: "shooter", name: "Atomic Heart: The CUBE", meta: "Sparatutto RPG multiplayer · data non indicata", agg: [] },
  { id: "bioshock", genre: "shooter", name: "BioShock", meta: "Sparatutto narrativo · remake di Certain Affinity (2028) e BioShock: Memento Mori, quarto capitolo senza data", agg: [] },
  { id: "witchfire", genre: "shooter", name: "Witchfire", meta: "RPG sparatutto · in uscita il 16 febbraio 2027", agg: [] },
  { id: "witcher4", genre: "gdr", name: "The Witcher 4", meta: "GdR d'azione · CD Projekt Red · 2028 secondo l'elenco VGC dei Game Awards", agg: [] },
  { id: "cp77", genre: "gdr", name: "Cyberpunk 2077", meta: "GdR d'azione · CD Projekt Red · espansione Phantom Liberty del 2023", agg: [] },
  { id: "dawn", genre: "gdr", name: "The Blood of Dawnwalker", meta: "GdR d'azione · Best RPG ai The Game Awards 2026", agg: [] },
  { id: "ff7", genre: "gdr", name: "Final Fantasy VII Remake (trilogia)", meta: "GdR · Square Enix · Final Fantasy VII Revelation con nuovo trailer ai Game Awards", agg: [] },
  { id: "pokechamp", genre: "gdr", name: "Pokémon Champions", meta: "Pokémon in versione competitiva · aggiornamenti previsti nei prossimi mesi", agg: [] },
  { id: "p4r", genre: "gdr", name: "Persona 4 Revival", meta: "GdR · remake · provabile a Lucca e alla Paris Games Week 2026 · requisiti PC resi noti a dicembre", agg: [] },
  { id: "kotor", genre: "gdr", name: "Star Wars: Knights of the Old Republic Remake", meta: "GdR · remake · 2027 · PS5, Xbox Series, Switch 2 · su Game Pass dal primo giorno", agg: [] },
  { id: "ud2", genre: "narr", name: "Until Dawn 2", meta: "Horror narrativo · seguito sviluppato da un altro studio · 28 gennaio secondo l'elenco VGC", agg: [] },
  { id: "spyro", genre: "platform", name: "Spyro: A Realm Beyond", meta: "Platform · 2 aprile secondo l'elenco VGC dei Game Awards", agg: [] },
  { id: "megaman", genre: "platform", name: "Mega Man: Dual Override", meta: "Platform d'azione · 2027 · Capcom", agg: [] },
  { id: "ridge", genre: "corse", name: "Ridge Racer 2", meta: "Corse arcade · Namco · prima uscita su console casalinga", agg: [] },
  { id: "clutch", genre: "corse", name: "Clutch", meta: "Corse · Maverick Games · 8 marzo secondo l'elenco VGC dei Game Awards", agg: [] },
  { id: "inj3", genre: "pic", name: "Injustice 3", meta: "Picchiaduro · 27 aprile 2027 · preordini con Harley Quinn", agg: [] },
  { id: "tekken", genre: "pic", name: "Tekken", meta: "Picchiaduro · Bandai Namco", agg: [] },
  { id: "dwarf", genre: "gest", name: "Dwarf Fortress", meta: "Gestionale e simulazione di colonia", agg: [] },
  { id: "industria", genre: "ind", name: "Industria, hardware e negozi digitali", meta: "Notizie su console, negozi, premi e studi, senza un gioco solo", agg: [] }
);
ARTICLES.push(
  /* Avventura */
  { game: "gta6", outlet: "GameSpot", lang: "en", langName: "Inglese", kind: "Notizia", date: "8 dic 2026", author: "Jessica Cogswell", score: "",
    orig: "GameSpot names Grand Theft Auto 6 its Game of the Year 2026.",
    it: "GameSpot nomina Grand Theft Auto 6 gioco dell'anno 2026.",
    en: "GameSpot names Grand Theft Auto 6 its Game of the Year 2026.",
    de: "GameSpot kürt Grand Theft Auto 6 zu seinem Spiel des Jahres 2026.",
    url: "https://www.gamespot.com/articles/grand-theft-auto-6-is-gamespots-game-of-the-year-2026/", note: "La pagina non contiene una classifica completa" },
  { game: "gta6", outlet: "GameSpot", lang: "en", langName: "Inglese", kind: "Notizia", date: "11 dic 2026", author: "", score: "",
    orig: "GTA 6 won eight awards at The Game Awards, including Game of the Year, and is called the biggest winner in the show's history, with an asterisk: the total also counts its Most Anticipated Game wins from 2024 and 2025, and the single-show record still belongs to Clair Obscur: Expedition 33, with nine.",
    it: "GTA 6 ha vinto otto premi ai The Game Awards, tra cui Game of the Year, ed è definito il più premiato nella storia dello show, con un asterisco: il totale conta anche i premi Most Anticipated Game del 2024 e 2025, e il record in una singola serata resta di Clair Obscur: Expedition 33, con nove.",
    en: "GTA 6 won eight awards at The Game Awards, including Game of the Year, and is called the biggest winner in the show's history, with an asterisk: the total also counts its Most Anticipated Game wins from 2024 and 2025, and the single-show record still belongs to Clair Obscur: Expedition 33, with nine.",
    de: "GTA 6 gewann bei den The Game Awards acht Preise, darunter Game of the Year, und gilt als größter Gewinner in der Geschichte der Show – mit einem Sternchen: Die Gesamtzahl zählt auch seine Siege als Most Anticipated Game 2024 und 2025 mit, und der Rekord für eine einzelne Show gehört weiterhin Clair Obscur: Expedition 33 mit neun.",
    url: "https://www.gamespot.com/articles/gta-6-is-now-the-biggest-winner-in-tga-history-but-with-a-big-asterisk/" },
  { game: "gta6", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "17 dic 2026", author: "", score: "",
    orig: "VGC reports that GTA 6 has smashed US sales records. The figures are in the full article, which I did not open.",
    it: "VGC riporta che GTA 6 ha battuto i record di vendite negli Stati Uniti. Le cifre sono nell'articolo completo, che non ho aperto.",
    en: "VGC reports that GTA 6 has smashed US sales records. The figures are in the full article, which I did not open.",
    de: "VGC berichtet, GTA 6 habe US-Verkaufsrekorde gebrochen. Die Zahlen stehen im vollständigen Artikel, den ich nicht geöffnet habe.",
    url: "https://www.videogameschronicle.com/category/news/", note: "Titolo letto nell'elenco delle notizie" },
  { game: "gta6", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Notizia", date: "20 dic 2026", author: "", score: "",
    orig: "Dal datamining della versione Xbox emergono dettagli sul multiplayer PvP, cooperativo e sul crossplay di GTA 6. Titolo letto nell'elenco delle notizie.",
    it: "",
    en: "Datamining of the Xbox version has revealed details about GTA 6's PvP and co-op multiplayer and crossplay. Headline read in the news list.",
    de: "Datamining der Xbox-Version fördert Details zum PvP- und Koop-Multiplayer sowie zum Crossplay von GTA 6 zutage. Titel in der Nachrichtenliste gelesen.", url: "https://multiplayer.it/notizie/", note: "Elenco delle notizie: cerca il titolo, articolo non aperto" },
  { game: "gow", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Notizia", date: "20 dic 2026", author: "", score: "",
    orig: "Sony annulla alcuni preordini della Collector's Edition di God of War: Laufey e di altri prodotti. Titolo letto nell'elenco delle notizie.",
    it: "",
    en: "Sony cancels some pre-orders for the God of War: Laufey Collector's Edition and other products. Headline read in the news list.",
    de: "Sony storniert einige Vorbestellungen der Collector's Edition von God of War: Laufey und anderer Produkte. Titel in der Nachrichtenliste gelesen.", url: "https://multiplayer.it/notizie/", note: "Elenco delle notizie: cerca il titolo, articolo non aperto" },
  { game: "bond", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "18 dic 2026", author: "", score: "",
    orig: "IO Interactive and Amazon MGM Studios announce that 007 First Light is getting a sequel. It is in development, with no platforms or release window yet. The first game launched on PS5, Xbox Series X|S and PC on May 27.",
    it: "IO Interactive e Amazon MGM Studios annunciano che 007 First Light avrà un seguito. È in sviluppo, senza ancora piattaforme né finestra di uscita. Il primo gioco è uscito il 27 maggio su PS5, Xbox Series X|S e PC.",
    en: "IO Interactive and Amazon MGM Studios announce that 007 First Light is getting a sequel. It is in development, with no platforms or release window yet. The first game launched on PS5, Xbox Series X|S and PC on May 27.",
    de: "IO Interactive und Amazon MGM Studios kündigen an, dass 007 First Light eine Fortsetzung erhält. Sie befindet sich in Entwicklung, bislang ohne Plattformen oder Veröffentlichungszeitraum. Das erste Spiel erschien am 27. Mai für PS5, Xbox Series X|S und PC.",
    url: "https://www.videogameschronicle.com/news/007-first-light-is-officially-getting-a-sequel/" },
  { game: "revero", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "dic 2026", author: "", score: "",
    orig: "Capcom shares a new Resident Evil Veronica trailer showing more of the Code Veronica remake. VGC's list of Game Awards announcements gives fall 2027 for the remake.",
    it: "Capcom pubblica un nuovo trailer di Resident Evil Veronica con più immagini del remake di Code Veronica. L'elenco di VGC degli annunci dei Game Awards indica l'autunno 2027 per il remake.",
    en: "Capcom shares a new Resident Evil Veronica trailer showing more of the Code Veronica remake. VGC's list of Game Awards announcements gives fall 2027 for the remake.",
    de: "Capcom veröffentlicht einen neuen Trailer zu Resident Evil Veronica, der mehr vom Code-Veronica-Remake zeigt. VGCs Liste der Game-Awards-Ankündigungen nennt für das Remake Herbst 2027.",
    url: "https://www.videogameschronicle.com/news/capcom-shares-new-resident-evil-veronica-trailer-showing-more-of-the-code-veronica-remake/", note: "Data dell'articolo non letta" },
  { game: "bigwalk", outlet: "GameSpot", lang: "en", langName: "Inglese", kind: "Notizia", date: "10 dic 2026", author: "", score: "",
    orig: "Accepting the Games for Impact award for Big Walk at The Game Awards, House House co-founder Jake Strasser said \"Free Palestine\" and urged players to cancel Xbox Game Pass and boycott Xbox games. The studio skipped an Xbox release of Big Walk and pulled Untitled Goose Game from the platform for the same reason.",
    it: "Ritirando il premio Games for Impact per Big Walk ai The Game Awards, il cofondatore di House House Jake Strasser ha detto «Free Palestine» e ha invitato i giocatori a cancellare Xbox Game Pass e a boicottare i giochi Xbox. Lo studio ha rinunciato a una versione Xbox di Big Walk e ha ritirato Untitled Goose Game dalla piattaforma per lo stesso motivo.",
    en: "Accepting the Games for Impact award for Big Walk at The Game Awards, House House co-founder Jake Strasser said \"Free Palestine\" and urged players to cancel Xbox Game Pass and boycott Xbox games. The studio skipped an Xbox release of Big Walk and pulled Untitled Goose Game from the platform for the same reason.",
    de: "Bei der Entgegennahme des Games-for-Impact-Preises für Big Walk bei den The Game Awards sagte House-House-Mitgründer Jake Strasser „Free Palestine“ und rief Spieler dazu auf, Xbox Game Pass zu kündigen und Xbox-Spiele zu boykottieren. Das Studio verzichtete aus demselben Grund auf eine Xbox-Version von Big Walk und zog Untitled Goose Game von der Plattform zurück.",
    url: "https://www.gamespot.com/articles/big-walk-devs-ask-you-to-boycott-xbox-after-the-game-awards-win/" },
  { game: "layton", outlet: "jeuxvideo.com", lang: "fr", langName: "Francese", kind: "Notizia", date: "18 dic 2026", author: "", score: "",
    orig: "Des joueurs de 2026 restent bloqués dans Professeur Layton et le studio modifie le jeu. Titre lu dans la liste des actualités.",
    it: "Alcuni giocatori del 2026 restano bloccati in Professor Layton e lo studio modifica il gioco. Titolo letto nell'elenco delle notizie.",
    en: "Some players in 2026 are getting stuck in Professor Layton, and the studio is modifying the game. Headline read in the news list.",
    de: "Manche Spieler bleiben 2026 in Professor Layton stecken, und das Studio ändert das Spiel. Titel in der Nachrichtenliste gelesen.",
    url: "https://www.jeuxvideo.com/", note: "Pagina principale: cerca il titolo, articolo non aperto" },

  /* Sparatutto */
  { game: "halo", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Notizia", date: "20 dic 2026", author: "", score: "",
    orig: "Halo ha superato i 90 milioni di copie vendute tra Bungie e 343 Industries. Titolo letto nell'elenco delle notizie.",
    it: "",
    en: "Halo has passed 90 million copies sold across Bungie and 343 Industries. Headline read in the news list.",
    de: "Halo hat die Marke von 90 Millionen verkauften Exemplaren unter Bungie und 343 Industries überschritten. Titel in der Nachrichtenliste gelesen.", url: "https://multiplayer.it/notizie/", note: "Elenco delle notizie: cerca il titolo, articolo non aperto" },
  { game: "halo", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "dic 2026", author: "", score: "",
    orig: "Halo: Campaign Evolved is getting a free co-op PvE Firefight update this week. Title read in the news list.",
    it: "Halo: Campaign Evolved riceve questa settimana un aggiornamento gratuito con la modalità cooperativa PvE Firefight. Titolo letto nell'elenco delle notizie.",
    en: "Halo: Campaign Evolved is getting a free co-op PvE Firefight update this week. Title read in the news list.",
    de: "Halo: Campaign Evolved erhält diese Woche ein kostenloses Update mit dem kooperativen PvE-Modus Firefight. Titel in der Nachrichtenliste gelesen.",
    url: "https://www.videogameschronicle.com/news/halo-campaign-evolved-is-getting-a-free-co-op-pve-firefight-update-this-week/", note: "Data non letta; articolo non aperto" },
  { game: "atomic", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Notizia", date: "20 dic 2026", author: "", score: "",
    orig: "Nuovo video di gameplay di Atomic Heart: The CUBE. VGC lo elenca tra gli annunci dei Game Awards come sparatutto RPG multiplayer, senza data.",
    it: "",
    en: "New gameplay video for Atomic Heart: The CUBE. VGC lists it among the Game Awards announcements as a multiplayer RPG shooter, with no date.",
    de: "Neues Gameplay-Video zu Atomic Heart: The CUBE. VGC führt es unter den Ankündigungen der Game Awards als Multiplayer-RPG-Shooter, ohne Datum.", url: "https://multiplayer.it/notizie/", note: "Elenco delle notizie: cerca il titolo, articolo non aperto" },
  { game: "bioshock", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Notizia", date: "20 dic 2026", author: "", score: "",
    orig: "Ken Levine ridimensiona il proprio ruolo nel remake di BioShock. Ai Game Awards, secondo VGC, sono stati mostrati BioShock: Memento Mori (quarto capitolo, senza data) e il remake di Certain Affinity, previsto per il 2028; sempre in elenco, il prossimo gioco di Levine, Judas, nel 2027.",
    it: "",
    en: "Ken Levine plays down his role in the BioShock remake. At the Game Awards, according to VGC, BioShock: Memento Mori (fourth instalment, no date) and Certain Affinity's remake, planned for 2028, were shown; also on the list, Levine's next game, Judas, in 2027.",
    de: "Ken Levine relativiert seine Rolle beim BioShock-Remake. Bei den Game Awards wurden laut VGC BioShock: Memento Mori (vierter Teil, ohne Datum) und das Remake von Certain Affinity gezeigt, das für 2028 geplant ist; ebenfalls auf der Liste: Levines nächstes Spiel Judas, 2027.", url: "https://multiplayer.it/notizie/", note: "Titolo letto nell'elenco delle notizie; dettagli sui Game Awards da VGC" },
  { game: "witchfire", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "dic 2026", author: "", score: "",
    orig: "Witchfire, an RPG shooter, is dated February 16, 2027 in VGC's list of everything announced at The Game Awards 2026.",
    it: "Witchfire, uno sparatutto RPG, ha data 16 febbraio 2027 nell'elenco di VGC di tutto ciò che è stato annunciato ai The Game Awards 2026.",
    en: "Witchfire, an RPG shooter, is dated February 16, 2027 in VGC's list of everything announced at The Game Awards 2026.",
    de: "Witchfire, ein RPG-Shooter, ist in VGCs Liste aller Ankündigungen bei den The Game Awards 2026 auf den 16. Februar 2027 datiert.",
    url: "https://videogameschronicle.com/news/heres-everything-announced-at-the-game-awards-2026", note: "Elenco degli annunci; data dell'articolo non letta" },

  /* GdR */
  { game: "witcher4", outlet: "PC Gamer", lang: "en", langName: "Inglese", kind: "Notizia", date: "11 dic 2026", author: "", score: "",
    orig: "Lady Gaga plays Aurelia Vanderhoff, governor of Cintra, in a trailer for The Witcher 4 shown at The Game Awards 2026. The page gives no release window.",
    it: "Lady Gaga interpreta Aurelia Vanderhoff, governatrice di Cintra, in un trailer di The Witcher 4 mostrato ai The Game Awards 2026. La pagina non indica una finestra di uscita.",
    en: "Lady Gaga plays Aurelia Vanderhoff, governor of Cintra, in a trailer for The Witcher 4 shown at The Game Awards 2026. The page gives no release window.",
    de: "Lady Gaga spielt Aurelia Vanderhoff, Gouverneurin von Cintra, in einem Trailer zu The Witcher 4, der bei den The Game Awards 2026 gezeigt wurde. Die Seite nennt keinen Veröffentlichungszeitraum.",
    url: "https://www.pcgamer.com/games/the-witcher/lady-gaga-the-witcher-4/" },
  { game: "witcher4", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Notizia", date: "19 dic 2026", author: "", score: "",
    orig: "Gli sviluppatori di The Witcher 4 spiegano perché ingaggiano celebrità per interpretare i personaggi. Titolo letto nell'elenco delle notizie.",
    it: "",
    en: "The Witcher 4 developers explain why they hire celebrities to play characters. Headline read in the news list.",
    de: "Die Entwickler von The Witcher 4 erklären, warum sie Prominente für die Rollen besetzen. Titel in der Nachrichtenliste gelesen.", url: "https://multiplayer.it/notizie/", note: "Elenco delle notizie: cerca il titolo, articolo non aperto" },
  { game: "cp77", outlet: "GameSpot", lang: "en", langName: "Inglese", kind: "Notizia", date: "9 dic 2026", author: "Eddie Makuch", score: "",
    orig: "CD Projekt CFO Piotr Nielubowicz told Reuters the studio is not planning a second expansion after 2023's Phantom Liberty. The studio had earlier said it had no plans for additional DLC or expansions, while leaving room for future content.",
    it: "Il CFO di CD Projekt Piotr Nielubowicz ha detto a Reuters che lo studio non pianifica una seconda espansione dopo Phantom Liberty del 2023. Lo studio aveva già detto di non avere piani per altri DLC o espansioni, lasciando spazio a contenuti futuri.",
    en: "CD Projekt CFO Piotr Nielubowicz told Reuters the studio is not planning a second expansion after 2023's Phantom Liberty. The studio had earlier said it had no plans for additional DLC or expansions, while leaving room for future content.",
    de: "Der CFO von CD Projekt, Piotr Nielubowicz, sagte Reuters, das Studio plane keine zweite Erweiterung nach Phantom Liberty von 2023. Das Studio hatte zuvor erklärt, keine Pläne für zusätzliche DLCs oder Erweiterungen zu haben, ließ aber Raum für künftige Inhalte.",
    url: "https://www.gamespot.com/articles/cyberpunk-2077-wont-get-another-expansion-dev-says-but-the-studio-also-said-that-about-witcher-3/" },
  { game: "dawn", outlet: "PC Gamer", lang: "en", langName: "Inglese", kind: "Notizia", date: "dic 2026", author: "", score: "",
    orig: "The Blood of Dawnwalker won Best RPG at The Game Awards. PC Gamer's headline calls it the conventional pick.",
    it: "The Blood of Dawnwalker ha vinto Best RPG ai The Game Awards. Il titolo di PC Gamer lo definisce la scelta convenzionale.",
    en: "The Blood of Dawnwalker won Best RPG at The Game Awards. PC Gamer's headline calls it the conventional pick.",
    de: "The Blood of Dawnwalker gewann bei den The Game Awards als Best RPG. PC Gamers Überschrift nennt es die konventionelle Wahl.",
    url: "https://pcgamer.com/games/rpg/of-course-the-blood-of-dawnwalker-won-best-rpg-at-the-game-awards-its-the-conventional-pick", note: "Sintesi dal titolo; non ho letto il testo" },
  { game: "ff7", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Notizia", date: "20 dic 2026", author: "", score: "",
    orig: "Square Enix considera un successo la trilogia remake di Final Fantasy 7, ma la divisione in tre giochi era rischiosa. Titolo letto nell'elenco delle notizie.",
    it: "",
    en: "Square Enix considers the Final Fantasy 7 remake trilogy a success, but splitting it into three games was risky. Headline read in the news list.",
    de: "Square Enix hält die Remake-Trilogie zu Final Fantasy 7 für einen Erfolg, doch die Aufteilung in drei Spiele war riskant. Titel in der Nachrichtenliste gelesen.", url: "https://multiplayer.it/notizie/", note: "Elenco delle notizie: cerca il titolo, articolo non aperto" },
  { game: "pokechamp", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Notizia", date: "20 dic 2026", author: "", score: "",
    orig: "Aggiornamenti in arrivo per Pokémon Champions nei prossimi mesi. Titolo letto nell'elenco delle notizie.",
    it: "",
    en: "Updates are coming to Pokémon Champions in the coming months. Headline seen in the news list.",
    de: "In den kommenden Monaten stehen Updates für Pokémon Champions an. Überschrift aus der Nachrichtenübersicht.", url: "https://multiplayer.it/notizie/", note: "Elenco delle notizie: cerca il titolo, articolo non aperto" },
  { game: "p4r", outlet: "Multiplayer.it", lang: "it", langName: "Italiano", kind: "Notizia", date: "20 dic 2026", author: "", score: "",
    orig: "I requisiti PC di Persona 4 Revival sono molto più alti di quelli del remake precedente. Titolo letto nell'elenco delle notizie.",
    it: "",
    en: "The PC system requirements for Persona 4 Revival are much higher than those of the previous remake. Headline seen in the news list.",
    de: "Die PC-Systemanforderungen von Persona 4 Revival liegen deutlich über denen des vorherigen Remakes. Überschrift aus der Nachrichtenübersicht.", url: "https://multiplayer.it/notizie/", note: "Elenco delle notizie: cerca il titolo, articolo non aperto" },
  { game: "kotor", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "dic 2026", author: "", score: "",
    orig: "A new trailer for the Star Wars: Knights of the Old Republic remake confirms a 2027 release, versions for Xbox and Switch 2 as well as PS5, and Xbox Game Pass on day one.",
    it: "Un nuovo trailer del remake di Star Wars: Knights of the Old Republic conferma l'uscita nel 2027, versioni per Xbox e Switch 2 oltre che PS5, e Xbox Game Pass dal primo giorno.",
    en: "A new trailer for the Star Wars: Knights of the Old Republic remake confirms a 2027 release, versions for Xbox and Switch 2 as well as PS5, and Xbox Game Pass on day one.",
    de: "Ein neuer Trailer zum Remake von Star Wars: Knights of the Old Republic bestätigt einen Release im Jahr 2027, Versionen für Xbox und Switch 2 neben der PS5 sowie Xbox Game Pass ab dem ersten Tag.",
    url: "https://www.videogameschronicle.com/news/star-wars-knights-of-the-old-republic-remake-trailer-confirms-2027-release-xbox-game-pass-on-day-one/", note: "Sintesi dal titolo; data non letta" },

  /* MMORPG */
  { game: "wow", outlet: "PC Gamer", lang: "en", langName: "Inglese", kind: "Notizia", date: "17 dic 2026", author: "", score: "",
    orig: "WoW: Forever's hardcore ruleset, where losing a character is permanent, is on the PTR now and goes live for everyone on February 4, 2027. Players worry it launches too early: layer swaps can bring respawning enemies and the new raids needed repeated nerfs.",
    it: "La modalità hardcore di WoW: Forever, in cui perdere il personaggio è permanente, è ora sul PTR e arriva per tutti il 4 febbraio 2027. I giocatori temono che arrivi troppo presto: i cambi di layer possono far rigenerare i nemici e i nuovi raid hanno richiesto più indebolimenti.",
    en: "WoW: Forever's hardcore ruleset, where losing a character is permanent, is on the PTR now and goes live for everyone on February 4, 2027. Players worry it launches too early: layer swaps can bring respawning enemies and the new raids needed repeated nerfs.",
    de: "Der Hardcore-Modus von WoW: Forever, in dem ein verlorener Charakter dauerhaft verloren ist, ist jetzt auf dem PTR verfügbar und startet am 4. Februar 2027 für alle. Spieler befürchten, dass er zu früh kommt: Layer-Wechsel können Gegner respawnen lassen, und die neuen Raids mussten mehrfach abgeschwächt werden.",
    url: "https://pcgamer.com/games/world-of-warcraft/this-is-going-to-be-a-bloodbath-wow-forevers-upcoming-permadeath-mode-has-players-worried-blizzard-is-dropping-it-too-early" },
  { game: "wow", outlet: "GameStar", lang: "de", langName: "Tedesco", kind: "Notizia", date: "20 dic 2026", author: "", score: "",
    orig: "Die Forever-Entwickler wollen die Community nach dem Update-Chaos beruhigen. Überschrift aus der Startseite von GameStar.",
    it: "Gli sviluppatori di Forever vogliono tranquillizzare la community dopo il caos degli aggiornamenti. Titolo letto nella pagina principale di GameStar.",
    en: "The Forever developers want to reassure the community after the update chaos. Headline seen on the GameStar homepage.",
    de: "Die Forever-Entwickler wollen die Community nach dem Update-Chaos beruhigen. Überschrift aus der Startseite von GameStar.",
    url: "https://www.gamestar.de/", note: "Pagina principale: cerca il titolo, articolo non aperto" },

  /* Narrativo */
  { game: "ud2", outlet: "GameStar", lang: "de", langName: "Tedesco", kind: "Notizia", date: "19 dic 2026", author: "", score: "",
    orig: "Bei Until Dawn 2 kommt die Fortsetzung von einem anderen Studio. Überschrift aus der Startseite von GameStar; VGC nennt den 28. Januar in seiner Liste der Game-Awards-Ankündigungen.",
    it: "Per Until Dawn 2 il seguito arriva da un altro studio. Titolo letto nella pagina principale di GameStar; VGC indica il 28 gennaio nell'elenco degli annunci dei Game Awards.",
    en: "For Until Dawn 2, the sequel comes from a different studio. Headline seen on the GameStar homepage; VGC lists January 28 in its list of Game Awards announcements.",
    de: "Bei Until Dawn 2 kommt die Fortsetzung von einem anderen Studio. Überschrift aus der Startseite von GameStar; VGC nennt den 28. Januar in seiner Liste der Game-Awards-Ankündigungen.",
    url: "https://www.gamestar.de/", note: "Pagina principale: cerca il titolo, articolo non aperto" },

  /* Platform */
  { game: "spyro", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "dic 2026", author: "", score: "",
    orig: "Spyro: A Realm Beyond is dated April 2 in VGC's list of everything announced at The Game Awards 2026.",
    it: "Spyro: A Realm Beyond ha data 2 aprile nell'elenco di VGC di tutto ciò che è stato annunciato ai The Game Awards 2026.",
    en: "Spyro: A Realm Beyond is dated April 2 in VGC's list of everything announced at The Game Awards 2026.",
    de: "Spyro: A Realm Beyond wird in VGCs Liste aller Ankündigungen bei den The Game Awards 2026 auf den 2. April datiert.",
    url: "https://videogameschronicle.com/news/heres-everything-announced-at-the-game-awards-2026", note: "Elenco degli annunci; anno e data dell'articolo non letti" },
  { game: "megaman", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "17 dic 2026", author: "", score: "",
    orig: "Mega Man has a new voice actor as Capcom confirms the Dual Override cast. Title read in the news list.",
    it: "Mega Man ha un nuovo doppiatore, mentre Capcom conferma il cast di Dual Override. Titolo letto nell'elenco delle notizie.",
    en: "Mega Man has a new voice actor as Capcom confirms the Dual Override cast. Title read in the news list.",
    de: "Mega Man bekommt eine neue Synchronstimme, während Capcom die Besetzung von Dual Override bestätigt. Überschrift aus der Nachrichtenübersicht.",
    url: "https://www.videogameschronicle.com/category/news/", note: "Elenco delle notizie; articolo non aperto" },

  /* Corse */
  { game: "ridge", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "16 dic 2026", author: "", score: "",
    orig: "Namco's arcade classic Ridge Racer 2 gets its first ever home console release this week. Title read in the news list.",
    it: "Il classico arcade Namco Ridge Racer 2 esce per la prima volta su console casalinga questa settimana. Titolo letto nell'elenco delle notizie.",
    en: "Namco's arcade classic Ridge Racer 2 gets its first ever home console release this week. Title read in the news list.",
    de: "Namcos Arcade-Klassiker Ridge Racer 2 erscheint diese Woche erstmals für eine Heimkonsole. Überschrift aus der Nachrichtenübersicht.",
    url: "https://www.videogameschronicle.com/category/news/", note: "Elenco delle notizie; articolo non aperto" },
  { game: "clutch", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "dic 2026", author: "", score: "",
    orig: "Clutch, a racing game from Maverick Games, is dated March 8 in VGC's list of everything announced at The Game Awards 2026.",
    it: "Clutch, un gioco di corse di Maverick Games, ha data 8 marzo nell'elenco di VGC di tutto ciò che è stato annunciato ai The Game Awards 2026.",
    en: "Clutch, a racing game from Maverick Games, is dated March 8 in VGC's list of everything announced at The Game Awards 2026.",
    de: "Clutch, ein Rennspiel von Maverick Games, wird in VGCs Liste aller Ankündigungen bei den The Game Awards 2026 auf den 8. März datiert.",
    url: "https://videogameschronicle.com/news/heres-everything-announced-at-the-game-awards-2026", note: "Elenco degli annunci; anno e data dell'articolo non letti" },

  /* Picchiaduro */
  { game: "inj3", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "dic 2026", author: "", score: "",
    orig: "Injustice 3 is dated April 27, 2027, with pre-orders including Harley Quinn, in VGC's list of Game Awards announcements. An earlier VGC article says art and screenshots appeared to have leaked before the reveal.",
    it: "Injustice 3 ha data 27 aprile 2027, con Harley Quinn nei preordini, nell'elenco di VGC degli annunci dei Game Awards. Un articolo precedente di VGC dice che immagini e screenshot sembravano trapelati prima della presentazione.",
    en: "Injustice 3 is dated April 27, 2027, with pre-orders including Harley Quinn, in VGC's list of Game Awards announcements. An earlier VGC article says art and screenshots appeared to have leaked before the reveal.",
    de: "Injustice 3 wird in VGCs Liste der Game-Awards-Ankündigungen auf den 27. April 2027 datiert, Vorbestellungen enthalten Harley Quinn. Ein früherer VGC-Artikel berichtet, dass Grafiken und Screenshots vor der Enthüllung offenbar geleakt waren.",
    url: "https://www.videogameschronicle.com/news/injustice-3-art-and-screenshots-appear-to-have-leaked-before-a-potential-reveal-at-the-game-awards/", note: "Articolo sulla fuga di notizie; data non letta" },
  { game: "tekken", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "17 dic 2026", author: "", score: "",
    orig: "Tekken's King gets a Nike sneaker collab with low-poly Air Max 1 trainers, themed on Tekken 3 and Tekken 8. Title read in the news list.",
    it: "Il personaggio King di Tekken ha una collaborazione con Nike: scarpe Air Max 1 a basso numero di poligoni, a tema Tekken 3 e Tekken 8. Titolo letto nell'elenco delle notizie.",
    en: "Tekken's King gets a Nike sneaker collab with low-poly Air Max 1 trainers, themed on Tekken 3 and Tekken 8. Title read in the news list.",
    de: "Tekkens King erhält eine Sneaker-Kooperation mit Nike: Air Max 1 im Low-Poly-Look, gestaltet im Stil von Tekken 3 und Tekken 8. Überschrift aus der Nachrichtenübersicht.",
    url: "https://www.videogameschronicle.com/category/news/", note: "Elenco delle notizie; articolo non aperto" },

  /* Gestionale */
  { game: "dwarf", outlet: "GameStar", lang: "de", langName: "Tedesco", kind: "Notizia", date: "19 dic 2026", author: "", score: "",
    orig: "In Dwarf Fortress werden Katzen alkoholkrank. Überschrift aus der Startseite von GameStar.",
    it: "In Dwarf Fortress i gatti diventano alcolizzati. Titolo letto nella pagina principale di GameStar.",
    en: "In Dwarf Fortress, cats become alcoholics. Headline seen on the GameStar homepage.",
    de: "In Dwarf Fortress werden Katzen alkoholkrank. Überschrift aus der Startseite von GameStar.",
    url: "https://www.gamestar.de/", note: "Pagina principale: cerca il titolo, articolo non aperto" },

  /* Industria e hardware */
  { game: "industria", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "18 dic 2026", author: "", score: "",
    orig: "Sony's president and CEO says there is no need to push PS6 aggressively yet. Title read in the news list.",
    it: "Il presidente e CEO di Sony dice che non serve ancora spingere con decisione la PS6. Titolo letto nell'elenco delle notizie.",
    en: "Sony's president and CEO says there is no need to push PS6 aggressively yet. Title read in the news list.",
    de: "Sonys Präsident und CEO sagt, es bestehe noch keine Notwendigkeit, die PS6 mit Nachdruck voranzutreiben. Überschrift aus der Nachrichtenübersicht.",
    url: "https://www.videogameschronicle.com/category/news/", note: "Elenco delle notizie; articolo non aperto" },
  { game: "industria", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "16 dic 2026", author: "", score: "",
    orig: "Nintendo is reportedly toughening its Switch eShop guidelines. Title read in the news list.",
    it: "Nintendo starebbe rendendo più severe le regole dell'eShop di Switch. Titolo letto nell'elenco delle notizie.",
    en: "Nintendo is reportedly toughening its Switch eShop guidelines. Title read in the news list.",
    de: "Nintendo verschärft Berichten zufolge seine Richtlinien für den Switch eShop. Überschrift aus der Nachrichtenübersicht.",
    url: "https://www.videogameschronicle.com/category/news/", note: "Elenco delle notizie; articolo non aperto" },
  { game: "industria", outlet: "Video Games Chronicle", lang: "en", langName: "Inglese", kind: "Notizia", date: "15 dic 2026", author: "", score: "",
    orig: "Ubisoft hires the Total War boss to lead its division for Beyond Good & Evil, Rayman and Prince of Persia. Title read in the news list.",
    it: "Ubisoft assume il responsabile di Total War a capo della divisione di Beyond Good & Evil, Rayman e Prince of Persia. Titolo letto nell'elenco delle notizie.",
    en: "Ubisoft hires the Total War boss to lead its division for Beyond Good & Evil, Rayman and Prince of Persia. Title read in the news list.",
    de: "Ubisoft holt den Total-War-Chef, um seine Abteilung für Beyond Good & Evil, Rayman und Prince of Persia zu leiten. Überschrift aus der Nachrichtenübersicht.",
    url: "https://www.videogameschronicle.com/category/news/", note: "Elenco delle notizie; articolo non aperto" },
  { game: "industria", outlet: "Famitsu", lang: "ja", langName: "Giapponese", kind: "Notizia", date: "18 dic 2026", author: "", score: "",
    orig: "ファミ通・電撃ゲームアワード2026の投票受付が12月18日から1月17日23:59まで。全16部門(Game of the Yearなど)で、2026年に発売またはサービス中のゲームが対象。結果は2027年3月の特別番組で発表される。",
    it: "Le votazioni dei Famitsu Dengeki Game Awards 2026 vanno dal 18 dicembre al 17 gennaio alle 23:59. Le categorie sono 16 (tra cui Game of the Year) e sono ammessi i giochi usciti o in servizio nel 2026. I risultati saranno annunciati in una trasmissione speciale a marzo 2027.",
    en: "Voting for the Famitsu Dengeki Game Awards 2026 runs from December 18 to January 17 at 11:59 p.m. There are 16 categories (including Game of the Year), open to games released or in service in 2026. The results will be announced in a special broadcast in March 2027.",
    de: "Die Abstimmung für die Famitsu Dengeki Game Awards 2026 läuft vom 18. Dezember bis zum 17. Januar um 23:59 Uhr. Es gibt 16 Kategorien (darunter Game of the Year), teilnahmeberechtigt sind Spiele, die 2026 erschienen sind oder sich im laufenden Betrieb befinden. Die Ergebnisse werden im März 2027 in einer Sondersendung bekannt gegeben.",
    url: "https://www.famitsu.com/article/202612/97753" },
  { game: "industria", outlet: "GameStar", lang: "de", langName: "Tedesco", kind: "Notizia", date: "19 dic 2026", author: "", score: "",
    orig: "Der Epic Games Store verschenkt im Adventskalender jeden Tag ein Spiel. Überschrift aus der Startseite von GameStar.",
    it: "L'Epic Games Store regala un gioco al giorno con il calendario dell'Avvento. Titolo letto nella pagina principale di GameStar.",
    en: "The Epic Games Store is giving away a game a day in its Advent calendar. Headline seen on the GameStar homepage.",
    de: "Der Epic Games Store verschenkt im Adventskalender jeden Tag ein Spiel. Überschrift aus der Startseite von GameStar.",
    url: "https://www.gamestar.de/", note: "Pagina principale: cerca il titolo, articolo non aperto" },
  { game: "industria", outlet: "PC Gamer", lang: "en", langName: "Inglese", kind: "Notizia", date: "dic 2026", author: "", score: "",
    orig: "The Steam Winter Sale returns for 2026. PC Gamer's page tracks the sale live.",
    it: "I saldi invernali di Steam tornano nel 2026. La pagina di PC Gamer segue i saldi in diretta.",
    en: "The Steam Winter Sale returns for 2026. PC Gamer's page tracks the sale live.",
    de: "Der Steam Winter Sale kehrt 2026 zurück. PC Gamer begleitet die Rabattaktion auf seiner Seite live.",
    url: "https://www.pcgamer.com/games/steam-winter-sale-2026-live/", note: "Sintesi dal titolo; date dei saldi non lette" }
);

/* ---------- Testate ---------- */
var OUTLETS = [
  { name: "GameSpot", country: "Stati Uniti", lang: "en", kind: "Generalista", url: "https://www.gamespot.com/", st: "now" },
  { name: "IGN", country: "Stati Uniti", lang: "en", kind: "Generalista", url: "https://www.ign.com/", st: "no" },
  { name: "Game Informer", country: "Stati Uniti", lang: "en", kind: "Generalista", url: "https://gameinformer.com/", st: "prev" },
  { name: "Kotaku", country: "Stati Uniti", lang: "en", kind: "Generalista", url: "https://kotaku.com/", st: "no" },
  { name: "Gematsu", country: "Stati Uniti", lang: "en", kind: "Giappone e annunci", url: "https://www.gematsu.com/", st: "prev" },
  { name: "Video Games Chronicle", country: "Regno Unito", lang: "en", kind: "Generalista e industria", url: "https://www.videogameschronicle.com/", st: "now" },
  { name: "PC Gamer", country: "Regno Unito", lang: "en", kind: "PC", url: "https://www.pcgamer.com/", st: "now" },
  { name: "Eurogamer", country: "Regno Unito", lang: "en", kind: "Generalista", url: "https://www.eurogamer.net/", st: "no" },
  { name: "Nintendo Life", country: "Regno Unito", lang: "en", kind: "Nintendo", url: "https://www.nintendolife.com/", st: "prev" },
  { name: "Push Square", country: "Regno Unito", lang: "en", kind: "PlayStation", url: "https://pushsquare.com/", st: "prev" },
  { name: "GameStar", country: "Germania", lang: "de", kind: "PC", url: "https://www.gamestar.de/", st: "now" },
  { name: "Multiplayer.it", country: "Italia", lang: "it", kind: "Generalista", url: "https://multiplayer.it/", st: "now" },
  { name: "IlVideogiocatore", country: "Italia", lang: "it", kind: "Generalista", url: "https://www.ilvideogiocatore.it/", st: "prev" },
  { name: "Smartworld", country: "Italia", lang: "it", kind: "Generalista", url: "https://www.smartworld.it/", st: "prev" },
  { name: "Open", country: "Italia", lang: "it", kind: "Quotidiano online", url: "https://www.open.online/", st: "prev" },
  { name: "jeuxvideo.com", country: "Francia", lang: "fr", kind: "Generalista", url: "https://www.jeuxvideo.com/", st: "now" },
  { name: "Gamekult", country: "Francia", lang: "fr", kind: "Generalista", url: "https://www.gamekult.com/", st: "no" },
  { name: "Journal du Geek", country: "Francia", lang: "fr", kind: "Generalista", url: "https://www.journaldugeek.com/", st: "prev" },
  { name: "Famitsu", country: "Giappone", lang: "ja", kind: "Generalista", url: "https://www.famitsu.com/", st: "now" },
  { name: "Den Faminico Gamer", country: "Giappone", lang: "ja", kind: "Generalista", url: "https://news.denfaminicogamer.jp/", st: "prev" },
  { name: "Game8", country: "Giappone", lang: "ja", kind: "Guide e recensioni", url: "https://game8.jp/", st: "prev" },
  { name: "Spider's Web", country: "Polonia", lang: "pl", kind: "Tecnologia e giochi", url: "https://spidersweb.pl/", st: "prev" },
  { name: "Cultura Geek", country: "Argentina", lang: "es", kind: "Generalista", url: "https://culturageek.com.ar/", st: "prev" },
  { name: "OpenCritic", country: "Stati Uniti", lang: "en", kind: "Aggregatore di voti", url: "https://opencritic.com/", st: "prev" }
];
var OUT_ST = { now: "Pagina aperta in questa verifica", prev: "Articoli letti in precedenza", no: "Non aperta direttamente" };
var LANG_NAME_BY_CODE = { en: "Inglese", de: "Tedesco", it: "Italiano", fr: "Francese", ja: "Giapponese", pl: "Polacco", es: "Spagnolo" };
addStr([
  ["Ultime notizie", "Latest news", "Neueste Meldungen"],
  ["Apri tutte le schede", "Open all cards", "Alle Karten öffnen"],
  ["Mostra tutti i giochi", "Show all games", "Alle Spiele anzeigen"],
  ["Mostra meno giochi", "Show fewer games", "Weniger Spiele anzeigen"],
  ["Testate", "Outlets", "Medien"],
  ["Testate e fonti", "Outlets and sources", "Medien und Quellen"],
  ["Le testate che questa rassegna usa o ha provato a leggere. Lo stato dice se ho aperto la pagina in questa verifica (20 dicembre 2026), se avevo letto articoli in precedenza o se non sono riuscito ad aprirla. Ogni scheda di notizia indica la testata e il link all'articolo o alla pagina.", "The outlets this roundup uses or tried to read. The status says whether I opened the page in this check (20 December 2026), had read articles earlier, or could not open it. Each news card names the outlet and links to the article or page.", "Die Medien, die diese Rundschau nutzt oder zu lesen versucht hat. Der Status sagt, ob ich die Seite bei dieser Prüfung (20. Dezember 2026) geöffnet habe, früher Artikel gelesen habe oder sie nicht öffnen konnte. Jede Meldungskarte nennt das Medium und verlinkt auf den Artikel oder die Seite."],
  ["Pagina aperta in questa verifica", "Page opened in this check", "Seite bei dieser Prüfung geöffnet"],
  ["Articoli letti in precedenza", "Articles read earlier", "Früher gelesene Artikel"],
  ["Non aperta direttamente", "Not opened directly", "Nicht direkt geöffnet"],
  ["scheda qui", "card here", "Karte hier"], ["schede qui", "cards here", "Karten hier"],
  ["Apri il sito", "Open the site", "Seite öffnen"],
  ["Germania", "Germany", "Deutschland"], ["Polonia", "Poland", "Polen"], ["Argentina", "Argentina", "Argentinien"],
  ["Generalista", "General", "Allgemein"], ["Generalista e industria", "General and industry", "Allgemein und Branche"],
  ["Giappone e annunci", "Japan and announcements", "Japan und Ankündigungen"], ["Quotidiano online", "Online newspaper", "Online-Tageszeitung"],
  ["Guide e recensioni", "Guides and reviews", "Guides und Rezensionen"], ["Tecnologia e giochi", "Technology and games", "Technik und Spiele"],
  ["Aggregatore di voti", "Score aggregator", "Wertungsaggregator"], ["PC", "PC", "PC"],
  ["Picchiaduro", "Fighting", "Prügelspiel"], ["Industria e hardware", "Industry and hardware", "Branche und Hardware"],
  ["3,79 miliardi di dollari", "$3.79 billion", "3,79 Milliarden Dollar"],
  ["nelle prime 24 ore, stima di Rockstar e Take-Two (HNGN)", "in the first 24 hours, estimate by Rockstar and Take-Two (HNGN)", "in den ersten 24 Stunden, Schätzung von Rockstar und Take-Two (HNGN)"],
  ["secondo Tech-ish e HNGN", "according to Tech-ish and HNGN", "laut Tech-ish und HNGN"],
  ["La pagina non contiene una classifica completa", "The page has no complete ranking", "Die Seite enthält keine vollständige Rangliste"],
  ["Titolo letto nell'elenco delle notizie", "Title read in the news list", "Titel in der Nachrichtenliste gelesen"],
  ["Elenco delle notizie: cerca il titolo, articolo non aperto", "News list: search for the title, article not opened", "Nachrichtenliste: nach dem Titel suchen, Artikel nicht geöffnet"],
  ["Pagina principale: cerca il titolo, articolo non aperto", "Home page: search for the title, article not opened", "Startseite: nach dem Titel suchen, Artikel nicht geöffnet"],
  ["Elenco delle notizie; articolo non aperto", "News list; article not opened", "Nachrichtenliste; Artikel nicht geöffnet"],
  ["Titolo letto nell'elenco delle notizie; dettagli sui Game Awards da VGC", "Title read in the news list; Game Awards details from VGC", "Titel in der Nachrichtenliste gelesen; Details zu den Game Awards von VGC"],
  ["Data non letta; articolo non aperto", "Date not read; article not opened", "Datum nicht gelesen; Artikel nicht geöffnet"],
  ["Elenco degli annunci; data dell'articolo non letta", "List of announcements; article date not read", "Liste der Ankündigungen; Artikeldatum nicht gelesen"],
  ["Elenco degli annunci; anno e data dell'articolo non letti", "List of announcements; year and article date not read", "Liste der Ankündigungen; Jahr und Artikeldatum nicht gelesen"],
  ["Data dell'articolo non letta", "Article date not read", "Artikeldatum nicht gelesen"],
  ["Sintesi dal titolo; non ho letto il testo", "Summary from the title; I did not read the text", "Zusammenfassung aus dem Titel; den Text habe ich nicht gelesen"],
  ["Sintesi dal titolo; data non letta", "Summary from the title; date not read", "Zusammenfassung aus dem Titel; Datum nicht gelesen"],
  ["Sintesi dal titolo; date dei saldi non lette", "Summary from the title; sale dates not read", "Zusammenfassung aus dem Titel; Termine des Sales nicht gelesen"],
  ["Anno e data dell'articolo non letti", "Year and article date not read", "Jahr und Artikeldatum nicht gelesen"],
  ["Articolo sulla fuga di notizie; data non letta", "Article on the leak; date not read", "Artikel zum Leak; Datum nicht gelesen"]
]);
CT.en.g.gta6 = "Open-world action-adventure · released 19 November 2026 · PS5, Xbox Series X|S";
CT.en.g.gow = "Action-adventure · due 20 May 2027 · PS5";
CT.en.g.bond = "Action and stealth · released 27 May 2026 · PS5, Xbox Series X|S, PC · sequel announced on 18 December";
CT.en.g.revero = "Survival horror · remake · fall 2027 according to VGC's Game Awards list";
CT.en.g.bigwalk = "Co-op adventure · House House · Games for Impact award at The Game Awards 2026";
CT.en.g.layton = "Puzzle adventure · the game was changed after players got stuck";
CT.en.g.halo = "Shooter franchise · Halo: Campaign Evolved";
CT.en.g.atomic = "Multiplayer RPG shooter · date not given";
CT.en.g.bioshock = "Narrative shooter · remake by Certain Affinity (2028) and BioShock: Memento Mori, fourth game with no date";
CT.en.g.witchfire = "RPG shooter · due 16 February 2027";
CT.en.g.witcher4 = "Action RPG · CD Projekt Red · 2028 according to VGC's Game Awards list";
CT.en.g.cp77 = "Action RPG · CD Projekt Red · Phantom Liberty expansion of 2023";
CT.en.g.dawn = "Action RPG · Best RPG at The Game Awards 2026";
CT.en.g.ff7 = "RPG · Square Enix · Final Fantasy VII Revelation with a new trailer at the Game Awards";
CT.en.g.pokechamp = "Competitive Pokémon · updates planned in the coming months";
CT.en.g.p4r = "RPG · remake · playable at Lucca and Paris Games Week 2026 · PC requirements released in December";
CT.en.g.kotor = "RPG · remake · 2027 · PS5, Xbox Series, Switch 2 · on Game Pass from day one";
CT.en.g.ud2 = "Narrative horror · sequel developed by another studio · 28 January according to VGC's list";
CT.en.g.spyro = "Platformer · 2 April according to VGC's Game Awards list";
CT.en.g.megaman = "Action platformer · 2027 · Capcom";
CT.en.g.ridge = "Arcade racing · Namco · first home console release";
CT.en.g.clutch = "Racing · Maverick Games · 8 March according to VGC's Game Awards list";
CT.en.g.inj3 = "Fighting game · 27 April 2027 · pre-orders include Harley Quinn";
CT.en.g.tekken = "Fighting game · Bandai Namco";
CT.en.g.dwarf = "Colony management and simulation";
CT.en.g.industria = "News on consoles, stores, awards and studios, not tied to a single game";
CT.de.g.gta6 = "Open-World-Action-Adventure · erschienen am 19. November 2026 · PS5, Xbox Series X|S";
CT.de.g.gow = "Action-Adventure · Release am 20. Mai 2027 · PS5";
CT.de.g.bond = "Action und Schleichen · erschienen am 27. Mai 2026 · PS5, Xbox Series X|S, PC · Fortsetzung am 18. Dezember angekündigt";
CT.de.g.revero = "Survival-Horror · Remake · Herbst 2027 laut VGC-Liste der Game Awards";
CT.de.g.bigwalk = "Koop-Abenteuer · House House · Games-for-Impact-Preis bei den The Game Awards 2026";
CT.de.g.layton = "Rätsel-Adventure · das Spiel wurde geändert, nachdem Spieler feststeckten";
CT.de.g.halo = "Shooter-Franchise · Halo: Campaign Evolved";
CT.de.g.atomic = "Multiplayer-RPG-Shooter · Termin nicht genannt";
CT.de.g.bioshock = "Narrativer Shooter · Remake von Certain Affinity (2028) und BioShock: Memento Mori, vierter Teil ohne Termin";
CT.de.g.witchfire = "RPG-Shooter · Release am 16. Februar 2027";
CT.de.g.witcher4 = "Action-Rollenspiel · CD Projekt Red · 2028 laut VGC-Liste der Game Awards";
CT.de.g.cp77 = "Action-Rollenspiel · CD Projekt Red · Erweiterung Phantom Liberty von 2023";
CT.de.g.dawn = "Action-Rollenspiel · Best RPG bei den The Game Awards 2026";
CT.de.g.ff7 = "Rollenspiel · Square Enix · Final Fantasy VII Revelation mit neuem Trailer bei den Game Awards";
CT.de.g.pokechamp = "Pokémon im Wettkampf · Updates in den kommenden Monaten geplant";
CT.de.g.p4r = "Rollenspiel · Remake · spielbar in Lucca und bei der Paris Games Week 2026 · PC-Anforderungen im Dezember bekannt";
CT.de.g.kotor = "Rollenspiel · Remake · 2027 · PS5, Xbox Series, Switch 2 · ab dem ersten Tag im Game Pass";
CT.de.g.ud2 = "Narrativer Horror · Fortsetzung von einem anderen Studio · 28. Januar laut VGC-Liste";
CT.de.g.spyro = "Platformer · 2. April laut VGC-Liste der Game Awards";
CT.de.g.megaman = "Action-Platformer · 2027 · Capcom";
CT.de.g.ridge = "Arcade-Rennspiel · Namco · erste Veröffentlichung auf einer Heimkonsole";
CT.de.g.clutch = "Rennspiel · Maverick Games · 8. März laut VGC-Liste der Game Awards";
CT.de.g.inj3 = "Prügelspiel · 27. April 2027 · Vorbesteller erhalten Harley Quinn";
CT.de.g.tekken = "Prügelspiel · Bandai Namco";
CT.de.g.dwarf = "Kolonie-Management und Simulation";
CT.de.g.industria = "Meldungen zu Konsolen, Stores, Preisen und Studios, nicht an ein einzelnes Spiel gebunden";

/* ---------- Filtri e valori fissi ---------- */
var GENRES = [["all", "Tutti"], ["volo", "Volo e azione"], ["shooter", "Sparatutto"], ["mmo", "MMORPG"], ["metroid", "Metroidvania"], ["platform", "Platform"], ["narr", "Narrativo"], ["avv", "Avventura"], ["corse", "Corse"], ["gdr", "GdR e strategia"], ["gest", "Gestionale"], ["pic", "Picchiaduro"], ["ind", "Industria e hardware"]];
var STATUSES = [["all", "Tutti"], ["ufficiale", "Ufficiale"], ["riportato", "Riportato"], ["voce", "Voce"]];
var STATUS_LABEL = { ufficiale: "Ufficiale", riportato: "Riportato", voce: "Voce" };
var STATUS_LEVEL = { ufficiale: 3, riportato: 2, voce: 1, smentito: 0 };
var LANG_ORDER = ["all", "en", "de", "ja", "it", "fr", "pl", "es"];
var LANG_LABEL = { all: "Tutte", en: "EN", de: "DE", ja: "JA", it: "IT", fr: "FR", pl: "PL", es: "ES" };
var VIEWS = [["both", "Affiancato"], ["tr", "Solo traduzione"], ["orig", "Solo originale"]];
var FEATURED = [
  ["World of Warcraft: Forever", "2026-11-04", "PC", "https://shacknews.com/article/150712/world-of-warcraft-forever-classic-release-date-beta-sign-up"],
  ["Zelda: Ocarina of Time (remake)", "2026-11-05", "Switch 2", "https://www.gematsu.com/2026/09/the-legend-of-zelda-ocarina-of-time-remake-launches-november-5"],
  ["Football Manager 27", "2026-11-10", "PC, PS5, Xbox", "https://www.gamingamigos.com/post/nov-2026-game-releases-gta6"],
  ["Grand Theft Auto VI", "2026-11-19", "PS5, Xbox Series", "https://www.videogameschronicle.com/news/new-game-release-dates/"]
];

/* ---------- Funzioni di supporto ---------- */
function langCount(c) { return ARTICLES.filter(function (a) { return a.lang === c; }).length; }
/* Testo del riassunto nella lingua dell'interfaccia: l'originale se coincide, altrimenti la traduzione (it/en/de), con ripiego sull'italiano. */
function articleText(a) { if (a.lang === UI) return a.orig; return a[UI] || a.it || a.orig; }
function status(ev) {
  var now = new Date();
  var s = new Date(ev.start + "T00:00:00");
  var e = new Date(ev.end + "T23:59:59");
  if (now > e) return [T("Concluso"), true];
  if (now >= s) return [T("In corso"), false];
  var days = Math.ceil((s - now) / 86400000);
  if (days === 1) return [T("Domani"), false];
  var months = Math.round(days / 30);
  var P = { it: ["Tra " + days + " giorni", "Tra " + months + " mesi"], en: ["In " + days + " days", "In " + months + " months"], de: ["In " + days + " Tagen", "In " + months + " Monaten"] }[UI];
  return [days <= 90 ? P[0] : P[1], false];
}
function gameName(id) { for (var i = 0; i < GAMES.length; i++) if (GAMES[i].id === id) return GAMES[i].name; return id; }
function genreLabel(id) { for (var i = 0; i < GENRES.length; i++) if (GENRES[i][0] === id) return T(GENRES[i][1]); return id; }
function snip(s) { s = s || ""; return s.length > 170 ? s.slice(0, 167) + "…" : s; }



/* ---------- Aggiornamento 1 gennaio 2027 (proposta approvata da Luigi) ---------- */
GAMES.push(
  { id: "od", genre: "narr", name: "OD (Kojima Productions)", meta: "Esperienza narrativa horror · assemblaggio su hardware reale nel 2027 · data e piattaforme non indicate", agg: [] },
  { id: "darkheresy", genre: "gdr", name: "Warhammer 40,000: Dark Heresy", meta: "GdR · Owlcat Games · rinviato al 25 febbraio 2027 · PC, PS5, Xbox Series X|S", agg: [] },
  { id: "sf6", genre: "pic", name: "Street Fighter 6", meta: "Picchiaduro · Capcom · 40° anniversario della serie dal 1 gennaio 2027 · Tifa il 26 gennaio 2027", agg: [] }
);
ARTICLES.push(
  { game: "od", outlet: "Gematsu", lang: "en", langName: "Inglese", kind: "Notizia", date: "31 dic 2026", author: "", score: "",
    orig: "In his New Year message on 31 December, Hideo Kojima says a little recording work remains, but in 2027 OD will enter a crucial phase as the team begins assembling the game on actual hardware. PHYSINT continues in parallel with concept, design, scenario, casting, modeling, location scouting, scanning and system building. Two Death Stranding anime projects and the A24 live-action film are also moving forward. No release date or platforms were given.",
    it: "Nel messaggio di Capodanno del 31 dicembre Hideo Kojima dice che resta ancora un po' di lavoro di registrazione, ma che nel 2027 OD entrerà in una fase decisiva: la squadra comincerà ad assemblare il gioco su hardware reale. In parallelo PHYSINT prosegue con concept, design, sceneggiatura, casting, modellazione, ricerca delle location, scansioni e costruzione dei sistemi. Avanzano anche due progetti anime di Death Stranding e il film dal vivo con A24. Nessuna data di uscita né piattaforme indicate.",
    en: "In his New Year message on 31 December, Hideo Kojima says a little recording work remains, but in 2027 OD will enter a crucial phase as the team begins assembling the game on actual hardware. PHYSINT continues in parallel with concept, design, scenario, casting, modeling, location scouting, scanning and system building. Two Death Stranding anime projects and the A24 live-action film are also moving forward. No release date or platforms were given.",
    de: "In seiner Neujahrsbotschaft vom 31. Dezember sagt Hideo Kojima, dass noch etwas Aufnahmearbeit bleibt, OD aber 2027 in eine entscheidende Phase eintritt: Das Team beginnt, das Spiel auf echter Hardware zusammenzusetzen. Parallel läuft PHYSINT mit Konzept, Design, Drehbuch, Casting, Modellierung, Location-Suche, Scans und Systembau weiter. Auch zwei Death-Stranding-Animeprojekte und der Realfilm mit A24 kommen voran. Kein Erscheinungsdatum und keine Plattformen genannt.",
    url: "https://www.gematsu.com/2026/12/games-industry-new-year-2027-cards-and-messages", note: "Messaggio di Kojima su X raccolto da Gematsu" },
  { game: "gta6", outlet: "Eurogamer", lang: "en", langName: "Inglese", kind: "Notizia", date: "31 dic 2026", author: "Matt Wales", score: "",
    orig: "Eurogamer names Grand Theft Auto VI its game of the year 2026, after placing it first in its 50 best games of 2026 list (top 10 published 30 December), ahead of Big Walk and Queen's Domain. Five developers explain why it struck them: Sam Barlow compares it to a cathedral, Robert Yang praises the engine load times, Rebecca Ford calls the complete package an unbelievable accomplishment, Jon McKellan an incredible feat of engineering and artistry, and Cara Ellison praises the romance of ordinary things done together.",
    it: "Eurogamer nomina Grand Theft Auto VI gioco dell'anno 2026, dopo averlo messo primo nella lista dei 50 migliori giochi del 2026 (top 10 pubblicata il 30 dicembre), davanti a Big Walk e Queen's Domain. Cinque sviluppatori spiegano perché li ha colpiti: Sam Barlow lo paragona a una cattedrale, Robert Yang loda i caricamenti del motore, Rebecca Ford chiama il pacchetto completo un risultato incredibile, Jon McKellan un'impresa straordinaria di ingegneria e arte, e Cara Ellison loda il romanticismo delle cose ordinarie fatte insieme.",
    en: "Eurogamer names Grand Theft Auto VI its game of the year 2026, after placing it first in its 50 best games of 2026 list (top 10 published 30 December), ahead of Big Walk and Queen's Domain. Five developers explain why it struck them: Sam Barlow compares it to a cathedral, Robert Yang praises the engine load times, Rebecca Ford calls the complete package an unbelievable accomplishment, Jon McKellan an incredible feat of engineering and artistry, and Cara Ellison praises the romance of ordinary things done together.",
    de: "Eurogamer kürt Grand Theft Auto VI zu seinem Spiel des Jahres 2026, nachdem es in der Liste der 50 besten Spiele 2026 auf Platz eins stand (Top 10 am 30. Dezember veröffentlicht), vor Big Walk und Queen's Domain. Fünf Entwickler erklären, warum es sie beeindruckt hat: Sam Barlow vergleicht es mit einer Kathedrale, Robert Yang lobt die Ladezeiten der Engine, Rebecca Ford nennt das Gesamtpaket eine unglaubliche Leistung, Jon McKellan eine außergewöhnliche Tat aus Technik und Kunst, und Cara Ellison lobt die Romantik alltäglicher Dinge, die man zusammen tut.",
    url: "https://www.eurogamer.net/gta-6-is-eurogamers-game-of-the-year-2026-five-developers-from-across-the-industry-tell-us-why-its-so-special", note: "Articolo Eurogamer non aperto direttamente; contenuto da resoconti secondari" },
  { game: "darkheresy", outlet: "Eurogamer", lang: "en", langName: "Inglese", kind: "Notizia", date: "30 dic 2026", author: "", score: "",
    orig: "Owlcat Games has delayed Warhammer 40,000: Dark Heresy by four weeks, from 28 January to 25 February 2027 on PC, PS5 and Xbox Series X|S, for extra polish. Founder's Packs stay on sale until 4 February and the founders' beta now closes on 11 February.",
    it: "Owlcat Games ha rinviato Warhammer 40,000: Dark Heresy di quattro settimane, dal 28 gennaio al 25 febbraio 2027 su PC, PS5 e Xbox Series X|S, per rifinirlo meglio. I Founder's Pack restano in vendita fino al 4 febbraio e la beta dei fondatori ora chiude l'11 febbraio.",
    en: "Owlcat Games has delayed Warhammer 40,000: Dark Heresy by four weeks, from 28 January to 25 February 2027 on PC, PS5 and Xbox Series X|S, for extra polish. Founder's Packs stay on sale until 4 February and the founders' beta now closes on 11 February.",
    de: "Owlcat Games hat Warhammer 40,000: Dark Heresy um vier Wochen verschoben, vom 28. Januar auf den 25. Februar 2027 für PC, PS5 und Xbox Series X|S, für mehr Feinschliff. Founder's Packs bleiben bis zum 4. Februar im Verkauf, die Founder-Beta schließt jetzt am 11. Februar.",
    url: "https://videogameregistry.com/news/warhammer-40000-dark-heresy-delayed-february-25-2027/", note: "Annuncio Owlcat del 29 dicembre riportato da Eurogamer il 30 dicembre; link diretto Eurogamer non recuperato" },
  { game: "sf6", outlet: "Nintendo Life", lang: "en", langName: "Inglese", kind: "Notizia", date: "30 dic 2026", author: "", score: "",
    orig: "Street Fighter's 40th anniversary period runs from 1 January 2027 to 29 August 2028, producer Shuhei Matsumoto told 4Gamer, as reported by Nintendo Life on 30 December. The series itself turns 40 on 30 August 2027. Tifa Lockhart from Final Fantasy VII joins Street Fighter 6 on 26 January 2027; Capcom says more anniversary projects beyond Street Fighter 6 are prepared, but has not named them.",
    it: "Il periodo del 40° anniversario di Street Fighter va dal 1° gennaio 2027 al 29 agosto 2028, ha detto il producer Shuhei Matsumoto a 4Gamer, come riportato da Nintendo Life il 30 dicembre. La serie compie davvero 40 anni il 30 agosto 2027. Tifa Lockhart di Final Fantasy VII arriva in Street Fighter 6 il 26 gennaio 2027; Capcom dice di avere altri progetti per l'anniversario oltre Street Fighter 6, ma non li ha nominati.",
    en: "Street Fighter's 40th anniversary period runs from 1 January 2027 to 29 August 2028, producer Shuhei Matsumoto told 4Gamer, as reported by Nintendo Life on 30 December. The series itself turns 40 on 30 August 2027. Tifa Lockhart from Final Fantasy VII joins Street Fighter 6 on 26 January 2027; Capcom says more anniversary projects beyond Street Fighter 6 are prepared, but has not named them.",
    de: "Der Zeitraum zum 40. Jubiläum von Street Fighter läuft vom 1. Januar 2027 bis zum 29. August 2028, sagte Producer Shuhei Matsumoto gegenüber 4Gamer, wie Nintendo Life am 30. Dezember berichtete. Die Serie wird am 30. August 2027 wirklich 40 Jahre alt. Tifa Lockhart aus Final Fantasy VII kommt am 26. Januar 2027 in Street Fighter 6; Capcom sagt, weitere Jubiläumsprojekte über Street Fighter 6 hinaus seien vorbereitet, hat sie aber nicht genannt.",
    url: "https://www.nintendolife.com/", note: "Producer Matsumoto a 4Gamer, riportato da Nintendo Life il 30 dicembre; link diretto non recuperato" }
);
CT.en.g.od = "Narrative horror experience · assembly on actual hardware in 2027 · no date or platforms given";
CT.de.g.od = "Narrative Horror-Erfahrung · Zusammenbau auf echter Hardware 2027 · kein Datum und keine Plattformen genannt";
CT.en.g.darkheresy = "RPG · Owlcat Games · delayed to 25 February 2027 · PC, PS5, Xbox Series X|S";
CT.de.g.darkheresy = "Rollenspiel · Owlcat Games · verschoben auf den 25. Februar 2027 · PC, PS5, Xbox Series X|S";
CT.en.g.sf6 = "Fighting game · Capcom · series 40th anniversary from 1 January 2027 · Tifa on 26 January 2027";
CT.de.g.sf6 = "Prügelspiel · Capcom · 40. Jubiläum der Serie ab 1. Januar 2027 · Tifa am 26. Januar 2027";
/* Sony privacy IA + Red Art Games in STUDIOS */
STUDIOS.forEach(function (st) {
  if (st.name === "Sony (PlayStation)") st.items.unshift(
    { when: "31 dic 2026", text: "La privacy policy PlayStation aggiornata (versione 10, in vigore dal 29 settembre 2026, notificata via email a fine dicembre) dice che Sony può usare le informazioni personali dei giocatori per sviluppare e addestrare modelli di intelligenza artificiale. Non c'è un opt-out dedicato: le impostazioni privacy permettono di limitare i dati del dispositivo, la trascrizione vocale e la pubblicità personalizzata, ma Sony non dice se questo escluda dall'addestramento. In Regno Unito, SEE e Svizzera resta il diritto di opporsi ad alcuni trattamenti. Sony non ha confermato se l'addestramento sui dati dei giocatori sia già iniziato.", src: [["TweakTown", "https://www.tweaktown.com/news/115506/sony-may-use-your-playstation-data-to-train-ai-and-theres-no-specific-opt-out/index.html"]] }
  );
});
CT.en.s["Sony (PlayStation)|31 dic 2026"] = "The updated PlayStation privacy policy (version 10, in effect since 29 September 2026, emailed to players in late December) says Sony may use players' personal information to develop and train AI models. There is no dedicated opt-out: privacy settings can limit device data, voice transcription and personalised ads, but Sony does not say whether that keeps data out of training. In the UK, EEA and Switzerland the right to object to some processing remains. Sony has not confirmed whether training on player data has already begun.";
CT.de.s["Sony (PlayStation)|31 dic 2026"] = "Die aktualisierte PlayStation-Datenschutzrichtlinie (Version 10, in Kraft seit dem 29. September 2026, Ende Dezember per E-Mail mitgeteilt) sagt, dass Sony persönliche Daten der Spieler zur Entwicklung und zum Training von KI-Modellen nutzen darf. Es gibt kein eigenes Opt-out: Die Datenschutzeinstellungen können Gerätedaten, Sprachtranskription und personalisierte Werbung begrenzen, aber Sony sagt nicht, ob das Daten vom Training ausschließt. In Großbritannien, EWR und der Schweiz bleibt das Widerspruchsrecht gegen bestimmte Verarbeitungen. Sony hat nicht bestätigt, ob das Training mit Spielerdaten schon begonnen hat.";
STUDIOS.push(
  { name: "Red Art Games", code: "FR", country: "Francia", it: false, role: "Editore di giochi fisici", items: [
    { when: "31 dic 2026", text: "Red Art Games, editore di giochi fisici, annuncia che nel 2027 darà priorità alle versioni fisiche PlayStation prima che la produzione di dischi per i nuovi giochi finisca a gennaio 2028: calendario riorganizzato e alcune uscite Switch rinviate dopo quelle PlayStation. Dettagli a gennaio.", src: [["Gematsu (lettera del CEO)", "https://www.gematsu.com/2026/12/games-industry-new-year-2027-cards-and-messages"]] }
  ] }
);
CT.en.s["Red Art Games|31 dic 2026"] = "Physical publisher Red Art Games says that in 2027 it will prioritise physical PlayStation releases before disc production for new games ends in January 2028: its schedule will be reorganised and some Switch releases will follow the PlayStation ones. Details in January.";
CT.de.s["Red Art Games|31 dic 2026"] = "Der physische Publisher Red Art Games kündigt an, 2027 physische PlayStation-Versionen zu priorisieren, bevor die Disc-Produktion für neue Spiele im Januar 2028 endet: Zeitplan neu geordnet, manche Switch-Releases erst nach den PlayStation-Versionen. Details im Januar.";
/* Evento Direct Metroid Ravenous */
EVENTS.push(
  { name: "Metroid Ravenous Direct", start: "2027-01-07", end: "2027-01-07", when: "7 gen 2027, ore 15:00", where: "Online (Nintendo Direct)",
    text: "Direct dedicato di circa 15 minuti con nuove informazioni su Metroid Ravenous, tre settimane prima dell'uscita del 28 gennaio su Switch 2.",
    src: [["IlVideogiocatore (IT)", "https://www.ilvideogiocatore.it/2026/12/29/videogiochi-piu-attesi-2027/"]] }
);
CT.en.e["Metroid Ravenous Direct"] = "A dedicated Direct of about 15 minutes with new information on Metroid Ravenous, three weeks before the 28 January launch on Switch 2.";
CT.de.e["Metroid Ravenous Direct"] = "Eine eigene Direct von rund 15 Minuten mit neuen Informationen zu Metroid Ravenous, drei Wochen vor dem Start am 28. Januar auf Switch 2.";
EVENTS.sort(function (a, b) { return a.start < b.start ? -1 : 1; });


/* ---------- Aggiornamento 2 gennaio 2027 (proposta approvata da Luigi) ---------- */
/* 1. Rumor Spider-Man 3, livello 2 (riportato) */
RUMORS.unshift(
  { title: "Marvel's Spider-Man 3 nel 2028 o 2029, con Peter in un ruolo importante", area: "Gioco", status: "riportato",
    claim: "Un terzo Spider-Man di Insomniac sarebbe in lavorazione con obiettivo 2028 o 2029. Peter Parker resterebbe un personaggio importante, non relegato in panchina. Green Goblin come villain principale è una previsione diffusa, non confermata.",
    who: "La roadmap interna trapelata nel data breach Insomniac di dicembre 2023 indicava 2028 o 2029. Yuri Lowenthal, voce di Peter, ha detto a The Direct nel febbraio 2025 che Peter ci sarà nel prossimo gioco e non sarà relegato in panchina.",
    confirmed: "Nulla di ufficiale: Sony e Insomniac non hanno annunciato il gioco, né data, piattaforme o villain. Le parti dichiarate/trapelate sono il ruolo di Peter e la finestra 2028/2029 della roadmap 2023; Green Goblin e una data 2028 precisa restano previsioni.",
    src: [["Digital Trends", "Marvel's Spider-Man 3: everything we know", "https://www.digitaltrends.com/gaming/marvel-spider-man-3-everything-we-know/"],
          ["ComicBook", "What's going on with Marvel's Spider-Man 3?", "https://comicbook.com/gaming/feature/whats-going-on-with-marvels-spider-man-3/"]] }
);
CT.en.r["Marvel's Spider-Man 3 nel 2028 o 2029, con Peter in un ruolo importante"] = ["Marvel's Spider-Man 3 in 2028 or 2029, with Peter in an important role",
  "A third Insomniac Spider-Man is reportedly in the works targeting 2028 or 2029. Peter Parker would remain an important character, not sidelined. Green Goblin as the main villain is a widespread prediction, not confirmed.",
  "The internal roadmap leaked in the December 2023 Insomniac data breach pointed to 2028 or 2029. Yuri Lowenthal, Peter's voice actor, told The Direct in February 2025 that Peter will be in the next game and will not be relegated to the couch.",
  "Nothing official: Sony and Insomniac have not announced the game, a date, platforms or a villain. The stated/leaked parts are Peter's role and the 2028/2029 window from the 2023 roadmap; Green Goblin and a precise 2028 date remain predictions."];
CT.de.r["Marvel's Spider-Man 3 nel 2028 o 2029, con Peter in un ruolo importante"] = ["Marvel's Spider-Man 3 2028 oder 2029, mit Peter in wichtiger Rolle",
  "Ein drittes Spider-Man von Insomniac soll in Arbeit sein, Ziel 2028 oder 2029. Peter Parker bliebe eine wichtige Figur, nicht auf die Bank verbannt. Green Goblin als Hauptgegner ist eine verbreitete Vorhersage, nicht bestätigt.",
  "Die im Datenleck bei Insomniac im Dezember 2023 geleakte interne Roadmap nannte 2028 oder 2029. Yuri Lowenthal, Peters Synchronsprecher, sagte im Februar 2025 zu The Direct, Peter werde im nächsten Spiel dabei sein und nicht auf die Bank verbannt.",
  "Nichts Offizielles: Sony und Insomniac haben weder Spiel noch Datum, Plattformen oder Gegner angekündigt. Erklärt/geleakt sind Peters Rolle und das Fenster 2028/2029 aus der Roadmap von 2023; Green Goblin und ein genaues Datum 2028 bleiben Vorhersagen."];

/* 2. GTA VI gioco dell'anno anche per Push Square; 4. Skyblivion */
GAMES.push(
  { id: "skyblivion", genre: "gdr", name: "Skyblivion", meta: "Remake fan gratuito di Oblivion in Skyrim Special Edition · squadra TESRenewal · 20 marzo 2027 solo PC · non ufficiale Bethesda", agg: [] }
);
CT.en.g.skyblivion = "Free fan remake of Oblivion inside Skyrim Special Edition · TESRenewal team · 20 March 2027, PC only · not an official Bethesda release";
CT.de.g.skyblivion = "Kostenloses Fan-Remake von Oblivion in Skyrim Special Edition · Team TESRenewal · 20. März 2027, nur PC · kein offizieller Bethesda-Release";
ARTICLES.push(
  { game: "gta6", outlet: "Push Square", lang: "en", langName: "Inglese", kind: "Notizia", date: "1 gen 2027", author: "Sammy Barker", score: "",
    orig: "Push Square puts Grand Theft Auto VI first in its Game of the Year 2026 top 10 and calls it the game of the generation, arguing that Game of the Year undersells a generation-defining, highly reactive sandbox. The ranking is decided by staff and regular contributors, with the community poll playing a considerable part.",
    it: "Push Square mette Grand Theft Auto VI primo nella sua top 10 dei giochi dell'anno 2026 e lo chiama gioco della generazione, sostenendo che «gioco dell'anno» sminuisca una sandbox che definisce una generazione e reagisce a tutto. La classifica è decisa da staff e contributor abituali, con un peso considerevole del sondaggio della community.",
    en: "Push Square puts Grand Theft Auto VI first in its Game of the Year 2026 top 10 and calls it the game of the generation, arguing that Game of the Year undersells a generation-defining, highly reactive sandbox. The ranking is decided by staff and regular contributors, with the community poll playing a considerable part.",
    de: "Push Square setzt Grand Theft Auto VI auf Platz eins seiner Top 10 der Spiele des Jahres 2026 und nennt es das Spiel der Generation: «Spiel des Jahres» verkaufe eine Sandbox unter Wert, die eine Generation definiere und auf alles reagiere. Die Rangliste entscheiden Team und regelmäßige Autoren, die Community-Umfrage spielt eine erhebliche Rolle.",
    url: "https://www.pushsquare.com/features/game-of-the-year-1-gta-6-is-the-game-of-the-generation" },
  { game: "skyblivion", outlet: "Insider Gaming", lang: "en", langName: "Inglese", kind: "Notizia", date: "31 dic 2026", author: "", score: "",
    orig: "The volunteer TESRenewal team has dated Skyblivion, its free fan remake of The Elder Scrolls IV: Oblivion inside Skyrim Special Edition, for 20 March 2027 on PC only, 21 years after the original. You need to own both Skyrim Special Edition and Oblivion Game of the Year Edition Deluxe (Steam or GOG). It is not an official Bethesda release.",
    it: "La squadra di volontari TESRenewal ha datato Skyblivion, il remake gratuito fatto dai fan di The Elder Scrolls IV: Oblivion dentro Skyrim Special Edition, al 20 marzo 2027 solo su PC, 21 anni dopo l'originale. Servono sia Skyrim Special Edition sia Oblivion Game of the Year Edition Deluxe (Steam o GOG). Non è un'uscita ufficiale Bethesda.",
    en: "The volunteer TESRenewal team has dated Skyblivion, its free fan remake of The Elder Scrolls IV: Oblivion inside Skyrim Special Edition, for 20 March 2027 on PC only, 21 years after the original. You need to own both Skyrim Special Edition and Oblivion Game of the Year Edition Deluxe (Steam or GOG). It is not an official Bethesda release.",
    de: "Das Freiwilligen-Team TESRenewal hat Skyblivion, sein kostenloses Fan-Remake von The Elder Scrolls IV: Oblivion in Skyrim Special Edition, auf den 20. März 2027 datiert, nur für PC, 21 Jahre nach dem Original. Nötig sind Skyrim Special Edition und Oblivion Game of the Year Edition Deluxe (Steam oder GOG). Kein offizieller Bethesda-Release.",
    url: "https://insider-gaming.com/skyblivion-release-date-revealed-new-video/", note: "Annuncio del team TESRenewal nello Skyblivion Summit del 31 dicembre 2026, riportato anche da PC Gamer (link diretto non recuperato)" }
);

/* 3. Uscite gennaio-febbraio 2027 (selezione PlayStation Blog del 1 gennaio) */
RELEASES.length = 0;
RELEASES.push(
  { d: "15 gen", t: "Stranger Than Heaven (PS5, Xbox Series X|S, PC, Game Pass)", s: "PlayStation Blog", u: "https://blog.playstation.com/2027/01/01/14-most-wanted-ps5-games-of-early-2027" },
  { d: "15 gen", t: "Ananta (PS5, PC, mobile)", s: "PlayStation Blog", u: "https://blog.playstation.com/2027/01/01/14-most-wanted-ps5-games-of-early-2027" },
  { d: "26 gen", t: "Forza Horizon 6 (PS5, in Giappone)", s: "PlayStation Blog", u: "https://blog.playstation.com/2027/01/01/14-most-wanted-ps5-games-of-early-2027" },
  { d: "28 gen", t: "Until Dawn 2 (PS5)", s: "IlVideogiocatore", u: "https://www.ilvideogiocatore.it/2026/12/29/videogiochi-piu-attesi-2027/" },
  { d: "28 gen", t: "Metroid Ravenous (Switch 2)", s: "IlVideogiocatore", u: "https://www.ilvideogiocatore.it/2026/12/29/videogiochi-piu-attesi-2027/" },
  { d: "4 feb", t: "Metro 2039 (PS5)", s: "PlayStation Blog", u: "https://blog.playstation.com/2027/01/01/14-most-wanted-ps5-games-of-early-2027" },
  { d: "12 feb", t: "Tomb Raider: Legacy of Atlantis (PS5)", s: "PlayStation Blog", u: "https://blog.playstation.com/2027/01/01/14-most-wanted-ps5-games-of-early-2027" },
  { d: "18 feb", t: "Persona 4 Revival (PS5)", s: "PlayStation Blog", u: "https://blog.playstation.com/2027/01/01/14-most-wanted-ps5-games-of-early-2027" },
  { d: "25 feb", t: "Warhammer 40,000: Dark Heresy (PC, PS5, Xbox Series X|S)", s: "Owlcat Games, riportato da Eurogamer", u: "https://videogameregistry.com/news/warhammer-40000-dark-heresy-delayed-february-25-2027/" }
);
addStr([
  ["In arrivo: gennaio e febbraio 2027", "Coming in January and February 2027", "Erscheinungen im Januar und Februar 2027"],
  ["Date dalla selezione PlayStation Blog del 1° gennaio 2027 (14 giochi PS5 di inizio 2027): non è un calendario completo e le date possono cambiare.", "Dates from the PlayStation Blog selection of 1 January 2027 (14 early-2027 PS5 games): not a complete calendar, and dates can change.", "Daten aus der Auswahl des PlayStation Blog vom 1. Januar 2027 (14 PS5-Spiele für Anfang 2027): kein vollständiger Kalender, Daten können sich ändern."]
]);

/* 5. Nagoshi rompe il silenzio */
STUDIOS.push(
  { name: "Nagoshi Studio", code: "JP", country: "Giappone", it: false, role: "Studio di Toshihiro Nagoshi (chiuso il 31 ottobre 2026)", items: [
    { when: "1 gen 2027", text: "Toshihiro Nagoshi, creatore di Like a Dragon, ha parlato per la prima volta dopo la chiusura di Nagoshi Studio, in una diretta Famitsu riportata da VGC il 1° gennaio: sta bene, si è scusato per non aver consegnato Gang of Dragon e ha detto che la squadra aveva pronta una versione alpha. Nessun dettaglio sulla chiusura o sul destino del gioco; nel 2027 lavorerà da freelance, tornando alle sue radici.", src: [["Video Games Chronicle", "https://www.videogameschronicle.com/news/toshihiro-nagoshi-breaks-silence-after-seeing-his-studio-closed/"]], note: "diretta Famitsu di fine dicembre, traduzione Automaton riportata da VGC" }
  ] }
);
CT.en.s["Nagoshi Studio|1 gen 2027"] = "Like a Dragon creator Toshihiro Nagoshi has spoken for the first time since Nagoshi Studio closed, in a Famitsu livestream reported by VGC on 1 January: he is doing fine, apologised for not delivering Gang of Dragon, and said the team had an alpha version ready. He shared no details on the closure or the game's fate and will work freelance in 2027, returning to his roots.";
CT.de.s["Nagoshi Studio|1 gen 2027"] = "Like-a-Dragon-Schöpfer Toshihiro Nagoshi hat erstmals seit der Schließung von Nagoshi Studio gesprochen, in einem Famitsu-Livestream, über den VGC am 1. Januar berichtete: Es geht ihm gut, er entschuldigte sich, Gang of Dragon nicht geliefert zu haben, und sagte, das Team habe eine Alpha-Version bereit gehabt. Keine Details zu Schließung oder Schicksal des Spiels; 2027 arbeitet er freiberuflich und kehrt zu seinen Wurzeln zurück.";

/* 8. Xbox: Asha Sharma e l'IA nel 2027 (visione, nessun prodotto) */
STUDIOS.forEach(function (st) {
  if (st.name === "Microsoft (Xbox)") st.items.unshift(
    { when: "1 gen 2027", text: "Asha Sharma, CEO di Xbox, scrive il 1° gennaio che nel 2027 le barriere per creare giochi cadranno più in fretta e che la storia più grande sarà come i giochi faranno avanzare l'intelligenza artificiale. Nessun prodotto, prezzo o politica Xbox annunciati: è una visione, non un lancio.", src: [["Inven Global (riporta il post su X)", "https://www.invenglobal.com/articles/30698/i-think-gaming-will-get-much-bigger-xbox-chief-gives-2027-ai-outlook"]], note: "post su X di Asha Sharma del 1° gennaio 2027, riportato anche da GamesBeat" }
  );
});
CT.en.s["Microsoft (Xbox)|1 gen 2027"] = "Xbox CEO Asha Sharma wrote on 1 January that in 2027 the barriers to making games will fall faster and that the bigger story will be how gaming advances artificial intelligence. No Xbox product, price or policy was announced: an outlook, not a launch.";
CT.de.s["Microsoft (Xbox)|1 gen 2027"] = "Xbox-CEO Asha Sharma schrieb am 1. Januar, 2027 würden die Hürden zum Spieleentwickeln schneller fallen und die größere Geschichte sei, wie Spiele die künstliche Intelligenz voranbringen. Kein Xbox-Produkt, Preis oder Politik angekündigt: eine Vision, kein Launch.";

/* 6. CES 2027 Take-Two; 7. Ananta Release Showcase */
EVENTS.push(
  { name: "CES 2027: keynote Take-Two", start: "2027-01-07", end: "2027-01-07", when: "7 gen 2027, ore 19:00–19:40 CET", where: "ARIA, Las Vegas · livestream CES",
    text: "Strauss Zelnick, CEO di Take-Two, parla con Geoff Keighley della prossima era dell'intrattenimento interattivo. La scheda ufficiale non annuncia nessun gioco: nessuna promessa di novità su GTA VI, versione PC o Online.",
    src: [["Inven Global (EN)", "https://www.invenglobal.com/articles/30697/take-two-chief-zelnick-and-geoff-keighley-to-discuss-gamings-future-at-ces-2027"]] },
  { name: "Ananta Release Showcase", start: "2027-01-09", end: "2027-01-09", when: "9 gen 2027, ore 13:00 CET", where: "Online (YouTube, in inglese, giapponese e coreano)",
    text: "NetEase e Naked Rain mostrano combattimento, vita in città e multiplayer di Ananta, con ricompense di lancio e piani per gli aggiornamenti, sei giorni prima dell'uscita del 15 gennaio su PS5, PC e mobile.",
    src: [["Gematsu (EN)", "https://www.gematsu.com/event/ananta-release-showcase"]] }
);
CT.en.e["CES 2027: keynote Take-Two"] = "Take-Two CEO Strauss Zelnick talks with Geoff Keighley about the next era of interactive entertainment. The official listing announces no game: no promised news on GTA VI, a PC version or Online.";
CT.de.e["CES 2027: keynote Take-Two"] = "Take-Two-CEO Strauss Zelnick spricht mit Geoff Keighley über die nächste Ära der interaktiven Unterhaltung. Die offizielle Ankündigung nennt kein Spiel: keine versprochenen Neuigkeiten zu GTA VI, PC-Version oder Online.";
CT.en.e["Ananta Release Showcase"] = "NetEase and Naked Rain show Ananta's combat, city life and multiplayer, with launch rewards and update plans, six days before the 15 January release on PS5, PC and mobile.";
CT.de.e["Ananta Release Showcase"] = "NetEase und Naked Rain zeigen Kampf, Stadtleben und Multiplayer von Ananta, mit Launch-Belohnungen und Update-Plänen, sechs Tage vor dem Start am 15. Januar auf PS5, PC und Mobilgeräten.";
EVENTS.sort(function (a, b) { return a.start < b.start ? -1 : 1; });

/* Archivio: eventi conclusi e notizie più vecchie di 60 giorni escono dalle sezioni attuali */
var MESI_IT = { gen:0, feb:1, mar:2, apr:3, mag:4, giu:5, lug:6, ago:7, set:8, ott:9, nov:10, dic:11 };
function articleDate(a) {
  var m = String(a.date || "").match(/(\d{1,2})\s+(gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)\s+(\d{4})/);
  if (!m) return null;
  return new Date(+m[3], MESI_IT[m[2]], +m[1]);
}
function isArchivedArticle(a) {
  if (a.kind === "Recensione") return false;
  var d = articleDate(a);
  return !!d && (Date.now() - d.getTime()) > 60 * 86400000;
}
function archivedArticles() { return ARTICLES.filter(isArchivedArticle); }
function currentArticles() { return ARTICLES.filter(function (a) { return !isArchivedArticle(a); }); }
function upcomingEvents() { var now = new Date(); return EVENTS.filter(function (ev) { return now <= new Date(ev.end + "T23:59:59"); }); }
function archivedEvents() { var now = new Date(); return EVENTS.filter(function (ev) { return now > new Date(ev.end + "T23:59:59"); }); }

export { STR, CT, T, dateT, ct, addStr, GAMES, ARTICLES, VIDEOS, RUMORS, CONFIRMED, NARA, COUNTRIES, STUDIOS,
  EVENTS, RELEASES, DISPROVEN, OUTLETS, OUT_ST, LANG_NAME_BY_CODE, GENRES, STATUSES, STATUS_LABEL, STATUS_LEVEL,
  LANG_ORDER, LANG_LABEL, VIEWS, FEATURED, langCount, articleText, status, articleDate, isArchivedArticle, archivedArticles, currentArticles, upcomingEvents, archivedEvents, gameName, genreLabel, snip };
