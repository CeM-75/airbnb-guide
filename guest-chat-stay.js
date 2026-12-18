const guestStay = {
  checkin: {
    it: "Puoi entrare dalle 15:00, anche a tarda sera. La serratura elettronica ti permette di entrare in autonomia. Se vuoi arrivare prima delle 15:00, chiedimelo in anticipo tramite Airbnb.",
    fr: "Vous pouvez entrer à partir de 15 h, même tard le soir. La serrure connectée permet une arrivée autonome. Pour arriver avant 15 h, demandez-moi au préalable via la messagerie Airbnb.",
    en: "You can check in from 3 pm, including late in the evening. The smart lock lets you enter on your own. For an earlier arrival, please ask me in advance through Airbnb messages.",
    pt: "Pode entrar a partir das 15h, mesmo tarde à noite. A fechadura inteligente permite uma chegada autónoma. Se quiser chegar antes das 15h, peça-me com antecedência pela mensagem do Airbnb.",
    es: "Puedes entrar a partir de las 15:00, incluso tarde por la noche. La cerradura inteligente permite la entrada autónoma. Si quieres llegar antes de las 15:00, consúltame con antelación por la mensajería de Airbnb."
  },
  lockProblem: {
    it: "Se non hai ricevuto il codice di accesso o la serratura non lo accetta, scrivimi subito su Airbnb o chiama il numero indicato nella prenotazione Airbnb.",
    fr: "Si votre code d’entrée manque ou si la serrure le refuse, contactez-moi immédiatement sur Airbnb ou appelez le numéro indiqué dans votre réservation Airbnb.",
    en: "If you haven’t received your entry code or the lock rejects it, contact me immediately through Airbnb or call the number listed in your Airbnb reservation.",
    pt: "Se não recebeu o código de entrada ou se a fechadura não o aceitar, contacte-me imediatamente pelo Airbnb ou ligue para o número indicado na sua reserva.",
    es: "Si no has recibido el código de entrada o la cerradura lo rechaza, contáctame de inmediato por Airbnb o llama al número indicado en tu reserva."
  },
  checkout: {
    it: "Lascia l’appartamento entro le 11:00 per consentire le pulizie prima dell’arrivo dei prossimi ospiti. Se vuoi partire più tardi, scrivimi su Airbnb il giorno prima e attendi la mia conferma.",
    fr: "Libérez l’appartement au plus tard à 11 h pour que le ménage puisse être fait avant les voyageurs suivants. Pour un départ tardif, faites la demande la veille via Airbnb. Elle est soumise à mon accord.",
    en: "Please vacate the apartment by 11 am so it can be cleaned for the next guests. For a late checkout, send me a request through Airbnb the day before. I’ll let you know if it’s possible.",
    pt: "Deixe o apartamento até às 11h para que seja possível limpá-lo antes da chegada dos próximos hóspedes. Para sair mais tarde, faça o pedido na véspera pelo Airbnb. Confirmarei se é possível.",
    es: "Deja el apartamento como muy tarde a las 11:00 para que se pueda limpiar antes de la llegada de los siguientes huéspedes. Si quieres salir más tarde, pídemelo el día anterior por Airbnb. Te confirmaré si es posible."
  },
  checkoutTasks: {
    it: "Prima di partire, chiudi le finestre, spegni le luci e controlla di aver preso tutto. Puoi lasciare le stoviglie, la spazzatura e le lenzuola così come sono.",
    fr: "Avant de partir, fermez les fenêtres, éteignez les lumières et pensez à vos affaires. Vous pouvez laisser la vaisselle, les poubelles et les draps en place.",
    en: "Before leaving, close the windows, turn off the lights and check that you have all your belongings. You can leave the dishes, rubbish and bed linen as they are.",
    pt: "Antes de sair, feche as janelas, apague as luzes e confira se levou todos os seus pertences. Pode deixar a loiça, o lixo e os lençóis como estão.",
    es: "Antes de salir, cierra las ventanas, apaga las luces y comprueba que llevas todas tus pertenencias. Puedes dejar los platos, la basura y las sábanas tal como están."
  },
  luggage: {
    it: "Se vuoi lasciare i bagagli prima del check-in o dopo il check-out, scrivimi su Airbnb. Ti farò sapere se è possibile.",
    fr: "Si vous souhaitez déposer vos bagages avant l’arrivée ou les laisser après le départ, demandez-moi via Airbnb. Je vous confirmerai si c’est possible.",
    en: "If you’d like to drop off luggage before check-in or leave it after checkout, message me on Airbnb. I’ll let you know if it’s possible.",
    pt: "Se quiser deixar as malas antes da chegada ou depois da saída, faça o pedido pelo Airbnb. Confirmarei se é possível.",
    es: "Si quieres dejar el equipaje antes de entrar o después de salir, consúltame por Airbnb. Te confirmaré si es posible."
  },
  parking: {
    it: "In zona trovi posti auto a pagamento in strada e parcheggi privati a pagamento.",
    fr: "Il y a des places payantes dans la rue et des parkings privés payants dans le secteur.",
    en: "Paid on-street parking and paid private car parks are available in the area.",
    pt: "Há lugares pagos na rua e parques de estacionamento privados pagos na zona.",
    es: "En la zona hay plazas de pago en la calle y aparcamientos privados de pago."
  },
  wifiProblem: {
    it: "In rari casi, lavori o interventi di manutenzione possono interrompere la connessione. Se il Wi-Fi non funziona, avvisami e farò una verifica.",
    fr: "Il arrive rarement qu’une opération de maintenance ou des travaux interrompent la connexion. Si le Wi-Fi ne fonctionne pas, signalez-le-moi et je vérifierai de mon côté.",
    en: "Maintenance or work in the area can occasionally interrupt the internet connection. If the Wi-Fi isn’t working, let me know and I’ll check it.",
    pt: "Ocasionalmente, a manutenção ou obras podem interromper a ligação à internet. Se o Wi-Fi não funcionar, avise-me e verificarei.",
    es: "En raras ocasiones, el mantenimiento o unas obras pueden interrumpir la conexión. Si el Wi-Fi no funciona, avísame y lo comprobaré."
  },
  climate: {
    it: "Puoi regolare il riscaldamento con la manopola su ciascun termosifone. L’appartamento non dispone di aria condizionata.",
    fr: "Réglez le chauffage à l’aide du bouton sur chaque radiateur. L’appartement n’est pas climatisé.",
    en: "Adjust the heating using the dial on each radiator. The apartment has no air conditioning.",
    pt: "Ajuste o aquecimento com o botão de cada radiador. O apartamento não tem ar condicionado.",
    es: "Regula la calefacción con el mando de cada radiador. El apartamento no tiene aire acondicionado."
  },
  rubbish: {
    it: "Il locale dei rifiuti si trova nel cortile del palazzo.",
    fr: "Le local à poubelles se trouve dans la cour de l’immeuble.",
    en: "The bin room is in the building’s courtyard.",
    pt: "O local dos contentores de lixo fica no pátio do prédio.",
    es: "El cuarto de basuras está en el patio del edificio."
  },
  contact: {
    it: "Per qualsiasi domanda durante il soggiorno, scrivimi su Airbnb. Per un problema urgente, anche di sera, chiamami o mandami un SMS al numero indicato nella prenotazione Airbnb.",
    fr: "Pour une question pendant votre séjour, écrivez-moi sur Airbnb. En cas de problème urgent, même le soir, appelez-moi ou envoyez-moi un SMS au numéro indiqué dans votre réservation Airbnb.",
    en: "For questions during your stay, message me on Airbnb. For an urgent issue, including in the evening, call or text the number listed in your Airbnb reservation.",
    pt: "Para questões durante a estadia, escreva-me pelo Airbnb. Se houver um problema urgente, mesmo à noite, ligue-me ou envie um SMS para o número indicado na sua reserva.",
    es: "Si tienes preguntas durante la estancia, escríbeme por Airbnb. Si hay un problema urgente, incluso por la noche, llama o envía un SMS al número indicado en tu reserva."
  },
  sofa: {
    it: "Il letto principale è già pronto. Per aprire il divano letto, tira verso di te la piccola maniglia in tessuto dietro lo schienale. Una volta aperto, troverai le lenzuola all’interno. Per richiuderlo, solleva la stessa maniglia e riporta il divano nella posizione iniziale.",
    fr: "Le lit principal est déjà fait. Pour déplier le canapé-lit, tirez vers vous la petite poignée en tissu à l’arrière du dossier. Les draps sont dans le canapé et sont accessibles une fois le canapé déplié. Pour le replier, soulevez la même poignée et ramenez le canapé en position assise.",
    en: "The main bed is already made. To unfold the sofa bed, pull the small fabric handle behind the backrest towards you. You’ll find the sheets inside once it’s unfolded. To fold it back, lift the same handle and return the sofa to its sitting position.",
    pt: "A cama principal já está feita. Para abrir o sofá-cama, puxe para si a pequena alça de tecido atrás do encosto. Os lençóis estão no interior e ficam acessíveis quando o sofá está aberto. Para o fechar, levante a mesma alça e volte a pôr o sofá na posição de assento.",
    es: "La cama principal ya está hecha. Para abrir el sofá cama, tira hacia ti de la pequeña asa de tela detrás del respaldo. Las sábanas están dentro del sofá y quedan accesibles al abrirlo. Para cerrarlo, levanta la misma asa y devuelve el sofá a la posición de asiento."
  },
  washer: {
    it: "Scegli il programma di lavaggio o asciugatura adatto ai capi. Le capsule di detersivo sono nel cassetto sotto il lavello della cucina.",
    fr: "Choisissez le programme de lavage ou de séchage en fonction du linge. Les dosettes de lessive se trouvent dans le tiroir sous l’évier de la cuisine.",
    en: "Choose the wash or dry cycle that suits your laundry. Detergent pods are in the drawer under the kitchen sink.",
    pt: "Escolha o programa de lavagem ou secagem adequado à roupa. As cápsulas de detergente estão na gaveta por baixo do lava-loiça da cozinha.",
    es: "Elige el programa de lavado o secado según la ropa. Las cápsulas de detergente están en el cajón debajo del fregadero de la cocina."
  },
  television: {
    it: "Accendi la TV con il telecomando piccolo. Per cambiare canale usa il telecomando Free.",
    fr: "Allumez la télévision avec la petite télécommande. Utilisez ensuite la télécommande Free pour changer de chaîne.",
    en: "Turn on the TV with the small remote. Use the Free remote to change channels.",
    pt: "Ligue a televisão com o comando pequeno. Use depois o comando Free para mudar de canal.",
    es: "Enciende la televisión con el mando pequeño. Usa después el mando Free para cambiar de canal."
  },
  coffee: {
    it: "La macchina del caffè usa capsule di tipo Nespresso. Ne troverai alcune a disposizione.",
    fr: "La machine à café utilise des capsules de type Nespresso. Quelques capsules sont fournies.",
    en: "The coffee machine uses Nespresso-style capsules. A few capsules are provided.",
    pt: "A máquina de café usa cápsulas do tipo Nespresso. Há algumas cápsulas disponíveis.",
    es: "La cafetera usa cápsulas de tipo Nespresso. Hay algunas cápsulas disponibles."
  },
  baby: {
    it: "Su richiesta è disponibile un lettino da viaggio. Per richiederlo, scrivimi su Airbnb.",
    fr: "Un lit parapluie est disponible sur demande. Écrivez-moi via Airbnb pour le demander.",
    en: "A travel cot is available on request. Please message me through Airbnb to request it.",
    pt: "Há uma cama de viagem para bebé disponível a pedido. Peça-a pela mensagem do Airbnb.",
    es: "Hay una cuna de viaje disponible bajo petición. Pídemela por la mensajería de Airbnb."
  },
  noise: {
    it: "Per rispetto dei vicini, limita i rumori dalle 21:00 e mantieni il silenzio in casa dalle 22:00.",
    fr: "Merci de limiter le bruit dès 21 h et de respecter le calme dans l’appartement à partir de 22 h, par respect pour les voisins.",
    en: "Please keep noise down from 9 pm and keep the apartment quiet from 10 pm out of consideration for the neighbours.",
    pt: "Por respeito aos vizinhos, reduza o ruído a partir das 21h e mantenha o silêncio no apartamento a partir das 22h.",
    es: "Por respeto a los vecinos, reduce el ruido a partir de las 21:00 y mantén el silencio en el apartamento a partir de las 22:00."
  },
  visitors: {
    it: "Possono entrare nell’appartamento solo le persone indicate nella prenotazione Airbnb. Non sono ammessi visitatori esterni.",
    fr: "Seules les personnes inscrites sur la réservation Airbnb sont autorisées à entrer dans l’appartement. Les visiteurs extérieurs ne sont pas autorisés.",
    en: "Only guests listed on the Airbnb reservation may enter the apartment. Outside visitors aren’t allowed.",
    pt: "Só podem entrar no apartamento as pessoas incluídas na reserva do Airbnb. Não são permitidas visitas de outras pessoas.",
    es: "Solo pueden entrar en el apartamento las personas incluidas en la reserva de Airbnb. No se admiten visitas externas."
  },
  smoking: {
    it: "È vietato fumare nell’appartamento.",
    fr: "Il est interdit de fumer dans l’appartement.",
    en: "Smoking is not allowed inside the apartment.",
    pt: "Não é permitido fumar dentro do apartamento.",
    es: "No está permitido fumar dentro del apartamento."
  },
  pets: {
    it: "Gli animali non sono ammessi nell’appartamento.",
    fr: "Les animaux ne sont pas autorisés dans l’appartement.",
    en: "Pets aren’t allowed in the apartment.",
    pt: "Não são permitidos animais no apartamento.",
    es: "No se admiten animales en el apartamento."
  },
  lateGroceries: {
    it: "Nel quartiere ci sono negozi di alimentari aperti fino a tarda sera. Gli orari variano da un negozio all’altro.",
    fr: "Pour faire des courses tard le soir, il y a des épiceries de quartier. Les horaires varient selon le commerce.",
    en: "There are small grocery shops in the neighbourhood for late-evening shopping. Opening hours vary by shop.",
    pt: "Há pequenas mercearias no bairro para fazer compras à noite. O horário varia de loja para loja.",
    es: "Hay tiendas de alimentación de barrio para comprar a última hora. El horario depende de cada comercio."
  },
  gareDuNord: {
    it: "Da Hoche prendi la linea 5 della metro fino a Gare du Nord. Il tragitto dura meno di 15 minuti, senza cambi.",
    fr: "Depuis la station Hoche, prenez le métro ligne 5 pour rejoindre la gare du Nord directement, en moins de 15 minutes en métro.",
    en: "Take metro line 5 from Hoche directly to Gare du Nord. The metro ride takes less than 15 minutes.",
    pt: "A partir da estação Hoche, apanhe a linha 5 do metro até à Gare du Nord, sem transbordo. A viagem de metro demora menos de 15 minutos.",
    es: "Desde Hoche, toma la línea 5 del metro hasta Gare du Nord sin transbordos. El trayecto en metro dura menos de 15 minutos."
  },
  transfer: {
    it: "Per organizzare un transfer privato, scrivimi direttamente su Airbnb o chiamami al numero indicato nella prenotazione Airbnb.",
    fr: "Pour organiser un transfert privé, contactez-moi directement via Airbnb ou appelez-moi au numéro indiqué dans votre réservation Airbnb.",
    en: "To arrange a private transfer, message me directly on Airbnb or call the number listed in your Airbnb reservation.",
    pt: "Para organizar um transfer privado, contacte-me diretamente pelo Airbnb ou ligue para o número indicado na sua reserva.",
    es: "Para organizar un traslado privado, contáctame directamente por Airbnb o llama al número indicado en tu reserva."
  },
  night: {
    it: "Per prenotare un tour Paris by Night Experience, scrivimi direttamente su Airbnb o chiamami al numero indicato nella prenotazione Airbnb.",
    fr: "Pour réserver une visite Paris by Night Experience, contactez-moi directement via Airbnb ou appelez-moi au numéro indiqué dans votre réservation Airbnb.",
    en: "To book a Paris by Night Experience tour, message me directly on Airbnb or call the number listed in your Airbnb reservation.",
    pt: "Para reservar um passeio Paris by Night Experience, contacte-me diretamente pelo Airbnb ou ligue para o número indicado na sua reserva.",
    es: "Para reservar una visita Paris by Night Experience, contáctame directamente por Airbnb o llama al número indicado en tu reserva."
  }
};
