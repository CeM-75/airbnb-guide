(() => {
  const ui = {
    it: {
      launch: "Fai una domanda", title: "Assistente per il soggiorno", close: "Chiudi la chat", send: "Invia",
      label: "La tua domanda", welcome: "Ciao! Posso aiutarti con il Wi-Fi, le dotazioni dell’appartamento, la metro o il check-out.",
      fallback: "Non ho trovato una risposta affidabile nella guida. Per domande sulla prenotazione, scrivi al tuo host tramite Airbnb.",
      source: "Vedi nella guida", contact: "Come posso contattare l’host?", wifi: "Qual è la password del Wi-Fi?",
      checkin: "A che ora posso arrivare?", checkout: "A che ora devo partire?",
      emergency: "In caso di emergenza, chiama subito il 112."
    },
    fr: {
      launch: "Poser une question", title: "Assistant du séjour", close: "Fermer le chat", send: "Envoyer",
      label: "Votre question", welcome: "Bonjour ! Je peux vous aider avec le Wi-Fi, les équipements, le métro ou le départ.",
      fallback: "Je n’ai pas trouvé de réponse sûre dans le guide. Pour une question sur votre réservation, écrivez à votre hôte via la messagerie Airbnb.",
      source: "Voir dans le guide", contact: "Comment joindre l’hôte ?", wifi: "Quel est le mot de passe Wi-Fi ?",
      checkin: "À quelle heure puis-je arriver ?", checkout: "À quelle heure dois-je partir ?",
      emergency: "En cas d’urgence immédiate, composez le 112."
    },
    en: {
      launch: "Ask a question", title: "Guest assistant", close: "Close chat", send: "Send",
      label: "Your question", welcome: "Hello! I can help with Wi-Fi, appliances, the metro or checkout.",
      fallback: "I couldn’t find a reliable answer in the guide. For a question about your booking, message your host on Airbnb.",
      source: "See in the guide", contact: "How do I contact the host?", wifi: "What is the Wi-Fi password?",
      checkin: "What time can I check in?", checkout: "What time is checkout?",
      emergency: "In an immediate emergency, call 112."
    },
    pt: {
      launch: "Fazer uma pergunta", title: "Assistente da estadia", close: "Fechar o chat", send: "Enviar",
      label: "A sua pergunta", welcome: "Olá! Posso ajudar com o Wi-Fi, os equipamentos, o metro ou o check-out.",
      fallback: "Não encontrei uma resposta segura no guia. Para questões sobre a sua reserva, envie uma mensagem ao anfitrião pelo Airbnb.",
      source: "Ver no guia", contact: "Como contacto o anfitrião?", wifi: "Qual é a palavra-passe do Wi-Fi?",
      checkin: "A que horas posso entrar?", checkout: "A que horas devo sair?",
      emergency: "Em caso de emergência imediata, ligue 112."
    },
    es: {
      launch: "Hacer una pregunta", title: "Asistente de la estancia", close: "Cerrar el chat", send: "Enviar",
      label: "Tu pregunta", welcome: "¡Hola! Puedo ayudarte con el Wi-Fi, los electrodomésticos, el metro o la salida.",
      fallback: "No encontré una respuesta fiable en la guía. Si tienes una pregunta sobre tu reserva, escribe a tu anfitrión por Airbnb.",
      source: "Ver en la guía", contact: "¿Cómo contacto con el anfitrión?", wifi: "¿Cuál es la contraseña del Wi-Fi?",
      checkin: "¿A qué hora puedo entrar?", checkout: "¿A qué hora debo salir?",
      emergency: "En caso de emergencia inmediata, llama al 112."
    }
  };

  const examples = {
    checkin: "a che ora posso arrivare|orario di arrivo|check-in anticipato|posso entrare prima|arrivo tardi|heure d’arrivée|à partir de quelle heure puis-je entrer dans l’appartement|arriver plus tôt ou tard le soir|check-in anticipé|arrivée autonome|check-in time|early check-in|late arrival|arrive at 1 am|arriver vers minuit|arriver après minuit|chegar antes do horário|puedo entrar antes de las tres|can I check in after midnight|horário de chegada|check-in antecipado|chegar tarde|hora de llegada|entrada anticipada|puedo llegar por la noche",
    lockProblem: "il codice non funziona|non ho ricevuto il codice|la porta non si apre|non riesco a entrare|je n’ai pas reçu le code d’entrée|la serrure refuse mon code|code ne fonctionne pas|la porte est bloquée|I never got the entry code|my door code doesn’t work|locked out|não recebi o código da porta|código da fechadura não funciona|no recibí el código de entrada|la cerradura no acepta mi código|no puedo abrir la puerta principal",
    lock: "come apro la porta|serratura elettronica|codice di accesso|tastierino|serrure|code d'accès|comment ouvrir la porte|clavier de l’appartement|door access code|how to unlock the front door|código da fechadura|como abrir a porta|código de entrada|cómo abrir la puerta",
    checkout: "a che ora devo partire|orario di partenza|a che ora devo lasciare l’appartamento|check-out tardivo|checkout|heure de départ|départ tardif|à quelle heure dois-je libérer l’appartement|quand quitter le logement|what time must we check out|can I have a late checkout|when do I have to leave|horário de saída|horas de sair do apartamento|saída tardia|hora de salida|salida tardía|a qué hora hay que dejar el apartamento",
    checkoutTasks: "cosa devo fare prima di partire|devo lavare i piatti|pulizie prima del check-out|que faire avant de partir|fermer les fenêtres avant de partir|avant le départ retirer les draps|dois-je faire la vaisselle|faut-il sortir les poubelles en partant|what should we do before checking out|do I have to strip the bed|take the trash out at checkout|should I wash the dishes before leaving|o que fazer antes de sair|preciso lavar a loiça antes do checkout|qué hago antes del checkout|tengo que quitar las sábanas al salir",
    luggage: "posso lasciare i bagagli|deposito bagagli|lasciare le valigie|déposer les bagages|laisser les valises après le départ|bagagerie|déposer mes bagages avant l’arrivée|luggage storage|can I leave my bags after checkout|store our luggage before check-in|deixar as malas após a saída|guardar bagagem|dejar las maletas antes de entrar|guardar el equipaje",
    parking: "dove posso parcheggiare|parcheggio|posto auto|parking|places dans la rue|stationnement payant|places de stationnement|où se garer|où s’arrêter pour déposer les bagages|où stationner|parking garage|where can I park|street parking|estacionamento|onde estacionar|aparcamiento|dónde aparcar",
    wifi: "qual è la password del wifi|come mi collego al wifi|rete wifi|wifi|wi-fi|internet|mot de passe du réseau|connexion sans fil|wireless network password|how do I get online|senha da internet|palavra-passe da rede|contraseña del wifi|clave de internet|identifiants wifi|Wi-Fi network name|connect to wifi|rede wifi|red wifi",
    wifiProblem: "il wifi non funziona|non funziona internet|problema di connessione|wifi ne fonctionne pas|wifi ne marche plus|wifi caiu|je n’ai plus internet|coupure de wifi|problème de connexion|panne internet|wifi not working|internet is down|lost the connection|não consigo ligar o wifi|internet caiu|wifi não funciona|no funciona el wifi|se cortó internet|problema de conexión",
    climate: "riscaldamento|aria condizionata|termosifoni|fa freddo|comment régler le chauffage|radiateur|il fait froid|climatisation|clim|thermostat|heating controls|air conditioning|AC|how do I turn on the heater|aquecimento|ar condicionado|como ligar o radiador|calefacción|aire acondicionado|cómo subir la temperatura",
    rubbish: "dove butto la spazzatura|rifiuti|immondizia|poubelles|déchets|local poubelles|où jeter mes déchets|tri du verre|poubelle dans la cour|where do I put the rubbish|trash bins|take the trash|where to take the trash|garbage room|onde jogar o lixo|onde ficam os contentores|dónde tiro la basura|contenedor de basura",
    sofa: "come si apre il divano letto|dove sono le lenzuola|come chiudo il divano|canapé-lit|déplier le canapé|ouvrir le clic clac|où sont les draps du canapé|poignée arrière dossier|sofa bed|how to unfold the couch|where are the sofa bed sheets|sofá-cama|como abrir o sofá|lençóis do sofá|cómo desplegar el sofá|sábanas del sofá cama",
    washer: "come si usa la lavatrice|lavasciuga|asciugatrice|detersivo|lave-linge|machine à laver|sèche-linge|comment laver mes vêtements|où est la lessive|dosette lessive|washer dryer|how to do laundry|washing machine|dry my clothes|where is the detergent|máquina de lavar roupa|como secar a roupa|detergente para roupa|lavadora secadora|cómo lavar la ropa|cápsulas de detergente",
    television: "come accendo la tv|telecomando|televisione|télévision|télécommande Free|comment allumer la télé|changer de chaîne|TV remote|turn on the television|turn the TV on|switch channels|comando da televisão|mudar de canal|mando de la tele|cómo encender la televisión",
    coffee: "macchina del caffè|capsule di caffè|café|cafetière|machine à café|capsules Nespresso|coffee machine|what coffee pods do I need|máquina de café|cápsulas de café|cafetera|hay café",
    baby: "lettino da viaggio|culla per bambini|lit bébé|lit pour bébé|lit parapluie|berceau|travel cot|baby crib|baby bed|berço portátil|cama de viagem para bebé|cuna de viaje|cuna de bebé",
    noise: "orari di silenzio|rumore|vicini|bruit|voisins|musique le soir|heure du calme|à quelle heure faut-il arrêter de faire du bruit|quiet hours|noise restrictions|when do we need to be quiet|barulho|horário de silêncio|ruido|horario de silencio",
    visitors: "posso invitare amici|sono ammessi visitatori|posso ricevere ospiti|visiteurs|inviter des amis|recevoir des invités|mon ami peut-il venir|faire venir un ami qui n’est pas dans la réservation|can I have visitors|can friends come over|guests not on the booking|posso receber visitas|convidar amigos|puedo recibir visitas|invitados no incluidos en la reserva",
    smoking: "posso fumare|vietato fumare|tabac|cigarette|est-ce qu’on peut fumer|fumer à l’intérieur|smoking|can I smoke inside|posso fumar|é permitido fumar|puedo fumar|se permite fumar",
    pets: "sono ammessi animali|posso portare il cane|gatti|animaux acceptés|animal de compagnie|je peux amener mon chien|chat autorisé|pets allowed|can I bring my dog|can I bring a cat|animal de estimação|posso levar o meu cão|se admiten mascotas|puedo traer a mi perro",
    rules: "regole della casa|regole dell’appartamento|règlement intérieur|règles du logement|règles bruit visiteurs tabac animaux|quelles sont les règles de la maison|house rules|apartment rules|regras da casa|reglas del apartamento|normas del alojamiento",
    groceries: "supermercato|dove fare la spesa|alimentari|Leclerc|supermarché|où faire mes courses|grocery store|where can I buy groceries|supermarket|mercado perto|supermercado|dónde comprar comida|tienda de comestibles|mercado mais próximo",
    lateGroceries: "negozi aperti fino a tardi|fare la spesa di sera|faire les courses tard le soir|faire mes courses tard le soir|grocery store open late|épicerie ouverte le soir|acheter à manger tard|grocery shop open late|where to buy food at night|lojas abertas à noite|mercearia à noite|comprar comida por la noche|tienda abierta hasta tarde",
    metro: "dov’è la metropolitana|fermata della metro più vicina|come arrivo alla metro|métro|station Hoche|ligne 5|comment aller au centre de Paris|nearest subway station|how do I get to central Paris|estação de metrô|como ir ao centro de Paris|estación de metro más cercana|línea 5|arrêt de métro le plus proche|nearest subway stop|estação de metro mais próxima",
    gareDuNord: "come arrivo alla gare du nord|stazione nord|gare du Nord|comment rejoindre la gare du Nord|métro vers gare du Nord|how do I get to Gare du Nord|Eurostar station Gare du Nord|chegar à Gare du Nord|cómo llegar a la estación Gare du Nord",
    canal: "passeggiata lungo il canale|canale|canal de l’Ourcq|se promener au bord de l’eau|walk along the canal|caminhar junto ao canal|paseo junto al canal",
    transfer: "transfer privato|trasferimento per l’aeroporto|navetta aeroporto|transfert privé|navette aéroport|chauffeur depuis la gare|prix du transfert|airport pickup|airport transfer|train station pickup|price of the airport transfer|transfer aeroporto|preço do transfer|traslado privado desde el aeropuerto|recogida en la estación|precio del traslado|récupérer à l’aéroport|trajet en voiture depuis l’aéroport|take us to the train station",
    night: "tour di parigi di notte|visita notturna|prenotare un tour|Paris by Night|visite de Paris de nuit|circuit en voiture avec chauffeur|night tour in Paris|sightseeing after dark|passeio noturno por Paris|tour nocturno por París|visita nocturna con chófer|visiter Paris de nuit|night sightseeing tours|recorrido por París de noche",
    contact: "come posso contattare l’host|numero di telefono|contattare il proprietario|parler à l’hôte|joindre le propriétaire|contacter mon hôte sur Airbnb|problème urgent ce soir|numéro de téléphone de l’hôte|message my host|call the host|phone the host|contact the owner|what’s the host’s phone number|urgent issue at night|falar com o anfitrião|contato do anfitrião|contactar al anfitrión|escribir al propietario|telefono del anfitrión",
    emergency: "emergenza|ambulanza|polizia|vigili del fuoco|soccorso|urgence médicale|appeler les secours|ambulance|police|pompiers|emergency services|fire department|emergência médica|bombeiros|urgencia médica|policía|bomberos",
    unavailable: "ristoranti consigliati|panetteria|annullare la prenotazione|restaurants recommandés|pharmacie|pharmacy|farmácia|farmacia|boulangerie|horaires du magasin|annuler ma réservation|réserver une nuit supplémentaire|train schedule|restaurant recommendations|booking cancellation|cancelar reserva|dónde comer|code postal|postal code|courses le dimanche|transports depuis Orly|public transport from CDG Airport"
  };

  const answerLinks = {
    checkin: "#lock",
    lockProblem: "#help",
    checkout: "#checkout",
    checkoutTasks: "#checkout",
    luggage: "#help",
    wifiProblem: "#help",
    sofa: "#sofa",
    washer: "#washer",
    contact: "#help",
    gareDuNord: "#metro",
    transfer: "#help",
    night: "#help"
  };

  // Match free-form questions against labeled examples with TF-IDF and cosine similarity.
  const ignored = new Set("a ai al ao au aux ce ces com con da das de del des do dos du el en et for how i il is je la las le les los me mi my o of os ou para por pour qual que quel quelle se the to un una une what where you can could does do should would we our your is are have need est il elle on nous vous puis peut peux faut qui y des em eu posso meu minha son su sus puedes puedo hay donde como there".split(" "));

  function features(text) {
    const words = text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
      .replace(/wi[\s-]fi/g, "wifi").replace(/check[\s-]out/g, "checkout")
      .match(/[a-z0-9]+/g) || [];
    const content = words.filter(word => word.length > 1 && !ignored.has(word));
    const tokens = new Set();
    content.forEach((word, index) => {
      tokens.add("w:" + word);
      if (index) tokens.add("b:" + content[index - 1] + " " + word);
      const padded = "^" + word + "$";
      for (let i = 0; i + 3 <= padded.length; i++) tokens.add("c:" + padded.slice(i, i + 3));
    });
    return tokens;
  }

  const training = Object.entries(examples).flatMap(([topic, phrases]) =>
    phrases.split("|").map(phrase => ({ topic, tokens: features(phrase) })));
  const frequency = new Map();
  training.forEach(({ tokens }) => tokens.forEach(token => frequency.set(token, (frequency.get(token) || 0) + 1)));

  function vector(tokens) {
    const values = new Map();
    for (const token of tokens) {
      const idf = 1 + Math.log((training.length + 1) / ((frequency.get(token) || 0) + 1));
      values.set(token, idf * (token.startsWith("c:") ? 0.4 : 1));
    }
    const magnitude = Math.hypot(...values.values());
    for (const [token, weight] of values) values.set(token, weight / magnitude);
    return values;
  }

  training.forEach(example => { example.vector = vector(example.tokens); });

  function classify(question) {
    const tokens = [...features(question)].filter(token => frequency.has(token));
    if (!tokens.some(token => token.startsWith("w:"))) return "unavailable";
    const query = vector(tokens);
    const scores = new Map();
    for (const { topic, vector: sample } of training) {
      let similarity = 0;
      for (const [token, weight] of sample) similarity += weight * (query.get(token) || 0);
      scores.set(topic, Math.max(scores.get(topic) || 0, similarity));
    }
    const [[topic, best], [, second]] = [...scores].sort((a, b) => b[1] - a[1]);
    return best >= 0.34 && best - second >= 0.075 ? topic : "unavailable";
  }

  const byId = id => document.getElementById(id);
  const dialog = byId("guest-chat");
  const launch = byId("guest-chat-launch");
  if (typeof dialog.showModal !== "function") return;

  const close = byId("guest-chat-close");
  const form = byId("guest-chat-form");
  const question = byId("guest-chat-question");
  const log = byId("guest-chat-log");
  const topics = byId("guest-chat-topics");
  const language = () => Object.hasOwn(ui, document.documentElement.lang) ? document.documentElement.lang : "fr";

  function reply(topic) {
    const lang = language();
    const t = T[lang];
    const strings = ui[lang];
    const stay = guestStay[topic];
    if (stay) return [stay[lang], answerLinks[topic]];
    if (topic === "rules") {
      return [["noise", "visitors", "smoking", "pets"].map(rule => guestStay[rule][lang]).join("\n")];
    }
    switch (topic) {
      case "wifi": {
        const credentials = [...document.querySelectorAll("#wifi .wifi-row")].map(row => {
          const [label, value] = row.children;
          return label.textContent + " · " + value.textContent;
        });
        return [credentials.join("\n"), "#wifi"];
      }
      case "metro": return [t.metro_text, "#metro"];
      case "lock": return [[t.lock_note, t.lock1, t.lock2, t.lock3].join("\n"), "#lock"];
      case "groceries": return ["E.Leclerc · " + t.leclerc, "#nearby"];
      case "canal": return ["Canal de l’Ourcq · " + t.canal_text, "#metro"];
      case "emergency": return [strings.emergency, "#help"];
      default: return [strings.fallback, "#help"];
    }
  }

  function addMessage(text, isQuestion, href, linkLabel) {
    const message = document.createElement("p");
    message.className = "guest-chat-message";
    if (!isQuestion) message.lang = language();
    message.classList.toggle("is-question", isQuestion);
    message.textContent = text;
    if (href) {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = linkLabel || ui[language()].source;
      if (href.startsWith("#")) link.addEventListener("click", () => dialog.close());
      message.append(link);
    }
    log.append(message);
    log.scrollTop = log.scrollHeight;
  }

  function ask(text, topic = classify(text)) {
    addMessage(text, true);
    const [answer, href, label] = reply(topic);
    addMessage(answer, false, href, label);
  }

  let renderedLanguage;
  function localize() {
    const lang = language();
    if (lang === renderedLanguage) return;
    renderedLanguage = lang;
    const strings = ui[lang];
    launch.textContent = strings.launch;
    byId("guest-chat-title").textContent = strings.title;
    close.setAttribute("aria-label", strings.close);
    byId("guest-chat-send").textContent = strings.send;
    form.querySelector("label").textContent = strings.label;
    topics.replaceChildren();
    for (const topic of ["checkin", "wifi", "checkout", "contact"]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = strings[topic];
      button.addEventListener("click", () => ask(strings[topic], topic));
      topics.append(button);
    }
    const greeting = log.firstElementChild;
    if (greeting) {
      greeting.lang = lang;
      greeting.textContent = strings.welcome;
    } else {
      addMessage(strings.welcome, false);
    }
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const text = question.value.trim();
    if (!text) return;
    ask(text);
    question.value = "";
  });

  launch.addEventListener("click", () => {
    dialog.showModal();
    close.focus();
    log.scrollTop = log.scrollHeight;
  });
  close.addEventListener("click", () => dialog.close());
  new MutationObserver(localize).observe(document.documentElement, { attributeFilter: ["lang"] });
  localize();
  launch.hidden = false;
})();
