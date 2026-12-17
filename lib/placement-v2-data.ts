// Italian Placement & Progress Test — v2 adaptive engine content (client-supplied
// 16/12/2026). 16 blocks × 5 multiple-choice questions, 3 options each.
// IMPORTANT: options[0] is ALWAYS the correct answer (the "source list" order).
// The runner shuffles both the question order within a block and the 3 options
// on screen, so the correct answer is never in a fixed position for the taker.
// Level labels (A1.1 … B2.5) are internal — the taker only sees a block NUMBER.

export type V2Question = {
  prompt: string;
  options: [string, string, string]; // options[0] = correct
  audio?: boolean;                    // listening item
  audioSrc?: string;                  // audio clip for the listening item
  transcript?: string;               // kept for reference/accessibility — NOT shown during the test
};
export type V2Block = { level: string; questions: V2Question[] };

export const PLACEMENT_V2_BLOCKS: V2Block[] = [
  {
    level: "A1.1",
    questions: [
      { prompt: "Ciao, come ti ______?", options: ["chiami", "sei", "sono"] },
      { prompt: "Noi ______ a scuola alle otto.", options: ["andiamo", "andate", "vanno"] },
      { prompt: "______ amici di Luca sono francesi.", options: ["Gli", "I", "Le"] },
      { prompt: "Al ristorante: «Scusi, mi porta il conto, ______?»", options: ["per favore", "arrivederci", "ciao"] },
      { prompt: "Mi ______ gli spaghetti.", options: ["piacciono", "piace", "piaci"] },
    ],
  },
  {
    level: "A1.2",
    questions: [
      { prompt: "In camera ______ due letti.", options: ["ci sono", "c'è", "sono"] },
      { prompt: "Vado ______ fermata del bus.", options: ["alla", "al", "allo"] },
      { prompt: "Ogni mattina mi ______ alle sette.", options: ["sveglio", "sveglia", "svegli"] },
      { prompt: "______ amici sono italiani.", options: ["I miei", "Miei", "I mio"] },
      { prompt: "Scusi, ______ la stazione?", options: ["dov'è", "come", "quando"] },
    ],
  },
  {
    level: "A1.3",
    questions: [
      { prompt: "Ieri sera noi ______ al cinema.", options: ["siamo andati", "abbiamo andati", "siamo andato"] },
      { prompt: "Vorrei ______ pane, per favore.", options: ["del", "dei", "delle"] },
      { prompt: "Compri tu gli spaghetti? Sì, ______ compro io.", options: ["li", "le", "ne"] },
      { prompt: "______ madre è insegnante.", options: ["Mia", "La mia", "Mio"] },
      { prompt: "In Italia ______ mangia bene!", options: ["si", "ci", "si sono"] },
    ],
  },
  {
    level: "A2.1",
    questions: [
      { prompt: "Quando ero piccolo, ______ sempre al parco con mio nonno.", options: ["andavo", "sono andato", "andrò"] },
      { prompt: "Ieri sera ______ una pizza, poi sono andato a letto.", options: ["ho mangiato", "mangiavo", "mangio"] },
      { prompt: "Hai telefonato a Maria? Sì, ______ ho telefonato ieri.", options: ["le", "gli", "la"] },
      { prompt: "Questo maglione è ______ caro di quello rosso: costa troppo.", options: ["più", "come", "tanto"] },
      { prompt: "______ questo cappotto, è bellissimo!", options: ["Prova", "Provano", "Provare"] },
    ],
  },
  {
    level: "A2.2",
    questions: [
      { prompt: "______ un caffè, per favore.", options: ["Vorrei", "Vuoi", "Prendi"] },
      { prompt: "In questo momento Luca ______ leggendo un libro.", options: ["sta", "è", "ha"] },
      { prompt: "Hai visto i film? Sì, ______.", options: ["li ho visti", "ho li visti", "li ho visto"] },
      { prompt: "Il libro ______ ho appena letto è molto interessante.", options: ["che", "cui", "chi"] },
      { prompt: "Marco è ______ simpatico quanto Luca.", options: ["tanto", "più", "come"] },
    ],
  },
  {
    level: "A2.3",
    questions: [
      { prompt: "Quando ho incontrato Luca, ______ già la notizia.", options: ["sapevo", "ho saputo", "seppi"] },
      { prompt: "Signore, ______ il documento, per favore.", options: ["mi mostri", "mostrami", "mostratemi"] },
      { prompt: "______ mi piace di te è la sincerità.", options: ["Quello che", "Che", "Cui"] },
      { prompt: "Oggi sto ______ di ieri.", options: ["meglio", "più bene", "migliore"] },
      { prompt: "Scusi, ______ costa una camera doppia?", options: ["quanto", "come", "quale"] },
    ],
  },
  {
    level: "A2.4",
    questions: [
      { prompt: "Settimana prossima ______ al mare con i miei amici.", options: ["andrò", "andavo", "sono andato"] },
      { prompt: "Penso che Luca ______ ragione.", options: ["abbia", "ha", "sia"] },
      { prompt: "Se ______ presto, arriveremo in tempo.", options: ["partiamo", "partirei", "partissimo"] },
      { prompt: "Ieri ______ studiare tutto il giorno, quindi non sono uscito.", options: ["ho dovuto", "sono dovuto", "ho dovuta"] },
      { prompt: "Gentile direttore, ______ invio il mio curriculum.", options: ["Le", "La", "Gli"] },
    ],
  },
  {
    level: "B1.1",
    questions: [
      { audio: true, audioSrc: "/placement-audio/b1.1.mp3", transcript: "Ieri sera sono arrivato alla stazione alle otto. Il treno era già partito alle sette e quarantacinque. Ho dovuto aspettare il prossimo.", prompt: "Che cosa era già successo quando la persona è arrivata alla stazione?", options: ["Il treno era già partito.", "Il treno è partito dopo.", "Il treno non è mai partito."] },
      { prompt: "Hai dato il libro a Maria? Sì, ______ ho dato.", options: ["gliel'", "le lo", "gli lo"] },
      { prompt: "Se avessi più tempo, ______ venire con te.", options: ["potrei", "posso", "potevo"] },
      { prompt: "Quando ho saputo che stavi bene, ho provato un grande ______.", options: ["sollievo", "sorpresa", "dubbio"] },
      { prompt: "A te ______ organizzare la partenza.", options: ["tocca", "toccano", "toccare"] },
    ],
  },
  {
    level: "B1.2",
    questions: [
      { prompt: "Spero che Luca ______ già finito i compiti.", options: ["abbia", "ha", "avrà"] },
      { prompt: "Ho studiato molto ______ superare l'esame.", options: ["per", "da", "a"] },
      { prompt: "Che ______! Non mi piace per niente.", options: ["giornataccia", "giornatina", "giornatona"] },
      { prompt: "______ Marco ______ Luca verranno alla festa: ci saranno entrambi!", options: ["Sia / sia", "O / o", "Né / né"] },
      { prompt: "Leggi il testo.\n\n«Marco non è ancora arrivato alla riunione e sono già le nove e mezza. Forse si sarà dimenticato dell'appuntamento, oppure avrà confuso l'orario. Probabilmente avrà perso il treno delle otto e adesso starà aspettando la coincidenza. Di sicuro non avrà sentito la sveglia, perché ieri sera è andato a letto molto tardi. In ogni caso, qualcuno sarà andato a cercarlo o gli avrà telefonato. Nessuno, però, ha ancora ricevuto una risposta: chissà dove sarà finito?»\n\nSecondo il testo, quale affermazione è corretta?", options: ["Il testo presenta diverse supposizioni sul ritardo di Marco.", "Chi parla sa con certezza dove si trova Marco.", "Marco ha sicuramente risposto al telefono."] },
    ],
  },
  {
    level: "B1.3",
    questions: [
      { audio: true, audioSrc: "/placement-audio/b1.3.mp3", transcript: "Ieri ho incontrato Paolo. Mi ha parlato come se fosse il mio capo, ma in realtà è solo un collega.", prompt: "Lui cosa pensa del comportamento di Paolo?", options: ["Lo considera un collega che si comporta come il capo.", "Lo considera un vero capo.", "Lo considera un amico che scherza."] },
      { prompt: "La lettera ______ dal direttore.", options: ["è stata scritta", "ha scritto", "scrive"] },
      { prompt: "Dante ______ la Divina Commedia.", options: ["scrisse", "scriverebbe", "scrivendo"] },
      { prompt: "______ fosse stanco, andò alla riunione.", options: ["Sebbene", "Perché", "Quando"] },
      { prompt: "Per quanto ______ la trama, il romanzo racconta la storia di un giovane che cerca lavoro.", options: ["riguarda", "riguardo", "riguardare"] },
    ],
  },
  {
    level: "B1.4",
    questions: [
      { prompt: "______ attentamente, ho capito il problema.", options: ["Leggendolo", "Lo leggendo", "Leggendo lo"] },
      { prompt: "La persona a ______ ho parlato è mia sorella.", options: ["cui", "che", "quale"] },
      { prompt: "Questo è un libro ______ leggere in treno.", options: ["da", "per", "a"] },
      { prompt: "______ voluto visitare Roma, ma non ho avuto tempo.", options: ["Avrei", "Avevo", "Avrò"] },
      { prompt: "Leggi il testo.\n\n«Se avessi più tempo, andrei a trovare mia nonna in campagna. Le piace raccontare storie del passato e, se potessi, resterei da lei tutto il fine settimana. Mio cugino, invece, se avesse una macchina, verrebbe con me; ma purtroppo lavora anche il sabato. Se non piovesse, potremmo fare una passeggiata nei boschi e fare qualche foto. In realtà, però, nessuno di noi ha abbastanza tempo libero, quindi rimandiamo sempre.»\n\nSecondo il testo, lui che cosa farebbe se avesse più tempo?", options: ["Andrebbe a trovare la nonna in campagna.", "Lavorerebbe anche il sabato.", "Comprerebbe una macchina al cugino."] },
    ],
  },
  {
    level: "B2.1",
    questions: [
      { audio: true, audioSrc: "/placement-audio/b2.1.mp3", transcript: "Quando Caterina ha perso il lavoro, all'inizio non sapeva come fare. Ma alla fine se l'è cavata da sola: ha aperto un piccolo negozio online e ora guadagna più di prima. I suoi amici dicono che è stata bravissima.", prompt: "Cosa significa «se l'è cavata da sola»?", options: ["Ha risolto la situazione senza aiuto.", "È stata aiutata dagli amici.", "Ha perso il lavoro."] },
      { prompt: "______ disse la verità fu premiato.", options: ["Chi", "Che", "Cui"] },
      { prompt: "Quando arriverai, io ______ già la cena.", options: ["avrò preparato", "preparerò", "ho preparato"] },
      { prompt: "Le regole, chiunque ______, deve rispettarle.", options: ["sia", "è", "sarà"] },
      { prompt: "In questa ricetta, le uova ______ a temperatura ambiente.", options: ["si usano", "si usa", "si usano le"] },
    ],
  },
  {
    level: "B2.2",
    questions: [
      { prompt: "Mi ha chiesto di ______ dove abitavo.", options: ["dirgli", "gli dire", "dirlo"] },
      { prompt: "Secondo fonti non confermate, il ministro ______ dimettersi entro domani.", options: ["sarebbe pronto a", "è pronto a", "sarà pronto a"] },
      { prompt: "È il film più bello che ______ mai visto.", options: ["abbia", "ho", "avevo"] },
      { prompt: "______ in anticipo, avresti evitato tutto questo traffico.", options: ["Partendo", "Partito", "Partire"] },
      { prompt: "Leggi il testo.\n\n«Gentile Dott.ssa Bianchi, Le scrivo per chiedere un incontro. Sono disponibile lunedì mattina o, in alternativa, giovedì pomeriggio. Le sarei grato se potesse confermarmi la Sua disponibilità entro venerdì. Alla fine, se nessuno dei due orari andrà bene, La prego di propormi una data alternativa. La ringrazio anticipatamente per la cortese attenzione e resto in attesa di un Suo riscontro. Cordiali saluti.»\n\nSecondo il testo, cosa chiede il mittente alla destinataria?", options: ["Di confermare la disponibilità entro venerdì o proporre una data alternativa.", "Di fissare l'incontro solo lunedì mattina.", "Di rispondere dopo la fine del mese."] },
    ],
  },
  {
    level: "B2.3",
    questions: [
      { audio: true, audioSrc: "/placement-audio/b2.3.mp3", transcript: "Se avessi saputo che il film era così bello, sarei andato al cinema con voi. Invece sono rimasto a casa, come se non avessi niente da fare. Peccato, perché senza che io lo sapessi, avevano già comprato i biglietti.", prompt: "Cosa sarebbe successo se il parlante avesse saputo che il film era bello?", options: ["Sarebbe andato al cinema con gli altri.", "Sarebbe rimasto a casa.", "Avrebbe comprato i biglietti per tutti."] },
      { prompt: "Alla fine ______ con una scusa poco credibile.", options: ["se n'è uscito", "si è uscito", "ne è uscito"] },
      { prompt: "Non penso che lui ______ ragione, ma apprezzo che sia disposto ad ascoltare.", options: ["abbia", "ha", "avrà"] },
      { prompt: "Ho fatto ______ il libro a Marco.", options: ["leggere", "letto", "leggendo"] },
      { prompt: "È una persona ______: non si lamenta mai.", options: ["tranquilla", "tranquillo", "tranquille"] },
    ],
  },
  {
    level: "B2.4",
    questions: [
      { prompt: "Pensavo che lui ______ già arrivato quando abbiamo chiamato.", options: ["fosse", "sia", "sarebbe"] },
      { prompt: "Il progetto, ______ obiettivi sono ambiziosi, è stato approvato.", options: ["i cui", "che", "del quale"] },
      { prompt: "Non avevo ancora letto il documento, quindi ho deciso di ______ subito.", options: ["leggerlo", "lo leggere", "leggendo lo"] },
      { prompt: "Non so dove sia Luca: ______ a casa.", options: ["sarà", "è", "sarebbe"] },
      { prompt: "Leggi il testo.\n\n«L'inquinamento da plastica nei mari è un'emergenza crescente: entro il 2050 potrebbe esserci più plastica che pesce negli oceani. Oltre a limitare gli imballaggi monouso e potenziare il riciclo, serve cambiare le abitudini quotidiane. Per questo, la Commissione propone campagne educative nelle scuole e incentivi per chi sceglie alternative riutilizzabili.»\n\nSecondo il testo, quale misura propone concretamente la Commissione?", options: ["Promuovere l'educazione scolastica e premiare l'uso di prodotti riutilizzabili.", "Limitare la produzione di imballaggi monouso attraverso nuove leggi.", "Potenziare gli impianti di riciclo per ridurre i rifiuti entro il 2050."] },
    ],
  },
  {
    level: "B2.5",
    questions: [
      { audio: true, audioSrc: "/placement-audio/b2.5.mp3", transcript: "Pur avendo poco tempo, Sofia se l'è cavata benissimo con l'intervista. A dirla tutta, non era mica facile: le domande erano piuttosto insidiose. Ma lei, sorridendo, ha risposto a tutto senza arrampicarsi sugli specchi.", prompt: "Cosa si deduce dal testo?", options: ["Sofia ha affrontato l'intervista con sicurezza nonostante le difficoltà.", "Sofia si è arrampicata sugli specchi per rispondere.", "L'intervista era facile e Sofia non ha avuto problemi."] },
      { prompt: "Ha parlato in modo che tutti ______ capire.", options: ["potessero", "potevano", "potranno"] },
      { prompt: "Quest'estate vorremmo andare in vacanza ______ Filippine.", options: ["nelle", "alle", "sulle"] },
      { prompt: "Non è ______ difficile ______ pensavo.", options: ["tanto / quanto", "più / che", "meno / che"] },
      { prompt: "Non ______: è solo un malinteso!", options: ["prendertela", "prenderti la", "prendere te la"] },
    ],
  },
];

// The level label shown in the recommendation for the block a taker fails, or the
// top level when every block is passed.
export const PLACEMENT_V2_TOP_LEVEL = "C1 o superiore";
