(() => {
  const ui = {
    fr: {
      launch: "Poser une question", title: "Assistant du séjour", close: "Fermer le chat", send: "Envoyer",
      label: "Votre question", welcome: "Bonjour ! Je peux vous aider avec le Wi-Fi, les équipements, le métro ou le départ.",
      fallback: "Je n’ai pas trouvé de réponse sûre dans le guide. Pour une question sur votre réservation, écrivez à votre hôte via la messagerie Airbnb.",
      source: "Voir dans le guide", contact: "Comment joindre l’hôte ?", wifi: "Quel est le mot de passe Wi-Fi ?",
      metro: "Où est le métro ?", checkout: "Que faire avant le départ ?",
      emergency: "En cas d’urgence immédiate, composez le 112."
    },
    en: {
      launch: "Ask a question", title: "Guest assistant", close: "Close chat", send: "Send",
      label: "Your question", welcome: "Hello! I can help with Wi-Fi, appliances, the metro or checkout.",
      fallback: "I couldn’t find a reliable answer in the guide. For a question about your booking, message your host on Airbnb.",
      source: "See in the guide", contact: "How do I contact the host?", wifi: "What is the Wi-Fi password?",
      metro: "Where is the metro?", checkout: "What should I do before checkout?",
      emergency: "In an immediate emergency, call 112."
    },
    pt: {
      launch: "Fazer uma pergunta", title: "Assistente da estadia", close: "Fechar o chat", send: "Enviar",
      label: "A sua pergunta", welcome: "Olá! Posso ajudar com o Wi-Fi, os equipamentos, o metro ou o check-out.",
      fallback: "Não encontrei uma resposta segura no guia. Para questões sobre a sua reserva, envie uma mensagem ao anfitrião pelo Airbnb.",
      source: "Ver no guia", contact: "Como contacto o anfitrião?", wifi: "Qual é a senha do Wi-Fi?",
      metro: "Onde fica o metro?", checkout: "O que devo fazer antes do check-out?",
      emergency: "Em caso de emergência imediata, ligue 112."
    },
    es: {
      launch: "Hacer una pregunta", title: "Asistente de la estancia", close: "Cerrar el chat", send: "Enviar",
      label: "Tu pregunta", welcome: "¡Hola! Puedo ayudarte con el Wi-Fi, los electrodomésticos, el metro o la salida.",
      fallback: "No encontré una respuesta fiable en la guía. Si tienes una pregunta sobre tu reserva, escribe a tu anfitrión por Airbnb.",
      source: "Ver en la guía", contact: "¿Cómo contacto con el anfitrión?", wifi: "¿Cuál es la contraseña del Wi-Fi?",
      metro: "¿Dónde está el metro?", checkout: "¿Qué debo hacer antes de salir?",
      emergency: "En caso de emergencia inmediata, llama al 112."
    }
  };

  const examples = {
    wifi: "wifi|wi-fi|internet|mot de passe du réseau|connexion sans fil|wireless network password|how do I get online|senha da internet|palavra-passe da rede|contraseña del wifi|clave de internet|identifiants wifi|Wi-Fi network name|connect to wifi|rede wifi|red wifi",
    metro: "métro|station Hoche|ligne 5|comment aller au centre de Paris|nearest subway station|how do I get to central Paris|estação de metrô|como ir ao centro de Paris|estación de metro más cercana|línea 5|arrêt de métro le plus proche|nearest subway stop|estação de metro mais próxima",
    lock: "serrure|code d accès|comment ouvrir la porte|clavier de l appartement|door access code|how to unlock the front door|código da fechadura|como abrir a porta|código de entrada|cómo abrir la puerta|code pour rentrer dans l’appart|perdu mon code pour rentrer|código da porta|código perdido",
    sofa: "canapé-lit|déplier le canapé|ouvrir le clic clac|sofa bed|how to unfold the couch|sofá-cama|como abrir o sofá|cómo desplegar el sofá",
    washer: "lave-linge|machine à laver|sèche-linge|comment laver mes vêtements|washer dryer|how to do laundry|washing machine|máquina de lavar roupa|como secar a roupa|lavadora secadora|cómo lavar la ropa|dry my clothes|dry clothes in the washer|sécher les vêtements|secadora",
    checkout: "checkout|check-out|heure de départ|que faire avant de partir|quitter le logement|when do I have to leave|checkout time|what should we do before checking out|horário de saída|o que fazer antes de sair|hora de salida|a qué hora hay que dejar el apartamento|fermer les fenêtres avant de partir|quitter l’appartement|what time must we check out|horas de sair do apartamento",
    groceries: "Leclerc|supermarché|où faire mes courses|grocery store|where can I buy groceries|supermarket|mercado perto|supermercado|dónde comprar comida|tienda de comestibles|mercado mais próximo|acheter de quoi manger",
    canal: "canal de l Ourcq|se promener au bord de l eau|walk along the canal|caminhar junto ao canal|paseo junto al canal",
    transfer: "transfert privé|navette aéroport|chauffeur depuis la gare|airport pickup|airport transfer|train station pickup|transfer aeroporto|traslado privado desde el aeropuerto|recogida en la estación|récupérer à l’aéroport|trajet en voiture depuis l’aéroport|take us to the train station",
    night: "Paris by Night|visite de Paris de nuit|circuit en voiture avec chauffeur|night tour in Paris|sightseeing after dark|passeio noturno por Paris|tour nocturno por París|visita nocturna con chófer|visiter Paris de nuit|night sightseeing tours|recorrido por París de noche",
    contact: "parler à l hôte|joindre le propriétaire|contacter mon hôte sur Airbnb|message my host|contact the owner|falar com o anfitrião|contato do anfitrião|contactar al anfitrión|escribir al propietario",
    emergency: "urgence|appeler les secours|ambulance|police|pompiers|emergency services|fire department|emergência|bombeiros|urgencias|policía|bomberos",
    unavailable: "place de parking|restaurants recommandés|pharmacie|pharmacy|farmácia|farmacia|boulangerie|horaires du magasin|heure d arrivée|arrivée anticipée|annuler ma réservation|réserver une nuit supplémentaire|prix du transfert|train schedule|parking garage|restaurant recommendations|check-in time|early check-in|late checkout|booking cancellation|price of the airport transfer|estacionamento|horário de chegada|cancelar reserva|preço do transfer|aparcamiento|dónde comer|hora de llegada|precio del traslado|code postal|postal code|animaux acceptés|pets allowed|animal de estimação|se admiten mascotas"
  };

  // Match free-form questions against labeled examples with TF-IDF and cosine similarity.
  const ignored = new Set("a ai al ao au aux ce ces com con da das de del des do dos du el en et for how i il is je la las le les los me mi my o of os ou para por pour qual que quel quelle se the to un una une what where you".split(" "));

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
    const gather = (...keys) => keys.map(key => t[key]).filter(Boolean).join("\n");
    switch (topic) {
      case "wifi": {
        const credentials = [...document.querySelectorAll("#wifi .wifi-row")].map(row => {
          const [label, value] = row.children;
          return label.textContent + " · " + value.textContent;
        });
        return [credentials.join("\n"), "#wifi"];
      }
      case "metro": return [t.metro_text, "#metro"];
      case "lock": return [gather("lock_note", "lock1", "lock2", "lock3"), "#lock"];
      case "sofa": return [gather("sofa_note", "sofa1", "sofa2", "sofa3", "sofa4"), "#sofa"];
      case "washer": return [gather("wash1", "wash2", "wash3", "wash4", "wash_note"), "#washer"];
      case "checkout": return [gather("c4", "c1", "c2", "c3"), "#checkout"];
      case "groceries": return ["E.Leclerc · " + t.leclerc, "#nearby"];
      case "canal": return ["Canal de l’Ourcq · " + t.canal_text, "#metro"];
      case "transfer": return [t.transfer_text, "#transfer"];
      case "night": return [t.night_text, byId("paris-by-night-link").href, t.night_btn];
      case "contact": return [t.help_text, "#help"];
      case "emergency": return [strings.emergency, "#help"];
      default: return [strings.fallback, "#help"];
    }
  }

  function addMessage(text, isQuestion, href, linkLabel) {
    const message = document.createElement("p");
    message.className = "guest-chat-message";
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
    for (const topic of ["wifi", "metro", "checkout", "contact"]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = strings[topic];
      button.addEventListener("click", () => ask(strings[topic], topic));
      topics.append(button);
    }
    if (log.childElementCount <= 1) {
      log.replaceChildren();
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
