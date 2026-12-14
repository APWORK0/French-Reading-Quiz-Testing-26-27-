    const STORAGE_KEY_SEEN = "lecture_adaptative_seen_v2";

    const LEVEL_INFO = {
      1: {
        code: "Niv. 1 • A1",
        cefr: "A1 (Débutant)",
        hsPlacement: "French 1 (Fondations)",
        baseLexile: 220,
        desc: "Vous identifiez des informations explicites dans des textes courts au présent."
      },
      2: {
        code: "Niv. 2 • A2",
        cefr: "A2 (Élémentaire)",
        hsPlacement: "French 1 Solide / French 2 Début",
        baseLexile: 340,
        desc: "Vous comprenez des récits quotidiens simples au présent, passé composé et futur proche."
      },
      3: {
        code: "Niv. 3 • B1",
        cefr: "B1 (Intermédiaire)",
        hsPlacement: "French 2 Solide / French 3",
        baseLexile: 460,
        desc: "Vous suivez des récits détaillés combinant passé composé et imparfait ainsi que des liens logiques."
      },
      4: {
        code: "Niv. 4 • B1+",
        cefr: "B1+ (Intermédiaire Avancé)",
        hsPlacement: "French 3 Solide / French 4",
        baseLexile: 580,
        desc: "Vous saisissez les nuances, les pronoms compléments (y, en, dont) et les intentions implicites."
      },
      5: {
        code: "Niv. 5 • B2",
        cefr: "B2 (Avancé)",
        hsPlacement: "French 4 / AP French Language",
        baseLexile: 700,
        desc: "Vous analysez des textes argumentatifs et littéraires complexes utilisant le subjonctif et le conditionnel."
      },
      6: {
        code: "Niv. 6 • C1",
        cefr: "C1 (Autonome)",
        hsPlacement: "AP French (Score 5) / Niveau Universitaire",
        baseLexile: 820,
        desc: "Vous maîtrisez les subtilités stylistiques, l'ironie, les tournures idiomatiques et les textes abstraits."
      }
    };

    /**
     * 36 COMPLETELY DISTINCT PASSAGES (6 PER LEVEL FROM 1 TO 6) × 5 QUESTIONS = 180 CLOSE-READING QUESTIONS
     */
    const PASSAGE_BANK = [
      // ==================== LEVEL 1 (A1) — 6 PASSAGES ====================
      {
        id: "L1_P1", level: 1, genre: "Vie quotidienne", title: "Le sac à dos de Léo",
        glossary: [{ fr: "une trousse", en: "pencil case" }, { fr: "oublier", en: "to forget" }, { fr: "la cour", en: "schoolyard" }, { fr: "prêter", en: "to lend" }],
        sentences: [
          "Ce matin, Léo prépare son sac à dos avant d'aller au collège.",
          "Il met trois cahiers bleus, un livre d'histoire et sa trousse rouge dans son sac.",
          "Sur la table de la cuisine, il voit une pomme verte et une bouteille d'eau, mais il prend seulement la bouteille d'eau.",
          "À huit heures moins dix, Léo arrive dans la cour du collège et retrouve son amie Inès.",
          "Quand la cloche sonne, Léo ouvre son sac et réalise qu'il a oublié sa trousse sur son bureau à la maison.",
          "Heureusement, Inès a deux stylos noirs et elle lui prête un stylo pour le cours de français."
        ],
        questions: [
          { skill: "Détails précis", prompt: "Qu'est-ce que Léo laisse sur la table de la cuisine ?", englishHint: "What does Léo leave on the kitchen table?", options: ["Une pomme verte", "Une bouteille d'eau", "Sa trousse rouge", "Un livre d'histoire"], correct: 0, proofSentence: 2, explanation: "Il voit une pomme verte et une bouteille d'eau, « mais il prend seulement la bouteille d'eau ». Il laisse donc la pomme." },
          { skill: "Chronologie", prompt: "À quelle heure Léo arrive-t-il au collège ?", englishHint: "At what time does Léo arrive at school?", options: ["À 7h50", "À 8h10", "À 8h00 pile", "À 7h10"], correct: 0, proofSentence: 3, explanation: "« Huit heures moins dix » signifie 7h50." },
          { skill: "Exceptions (Vrai/Faux)", prompt: "Lequel de ces objets n'est PAS dans le sac de Léo au collège ?", englishHint: "Which item is NOT in Léo's bag at school?", options: ["Sa trousse rouge", "Trois cahiers bleus", "Un livre d'histoire", "Une bouteille d'eau"], correct: 0, proofSentence: 4, explanation: "Il réalise « qu'il a oublié sa trousse sur son bureau à la maison »." },
          { skill: "Pronoms et références", prompt: "Dans « elle lui prête un stylo », qui est « lui » ?", englishHint: "In 'elle lui prête un stylo', who is 'lui'?", options: ["Léo", "Inès", "Le professeur", "Sa mère"], correct: 0, proofSentence: 5, explanation: "Inès (« elle ») prête un stylo à Léo (« lui »)." },
          { skill: "Cause et conséquence", prompt: "Pourquoi Inès peut-elle aider Léo ?", englishHint: "Why can Inès help Léo?", options: ["Parce qu'elle a deux stylos noirs", "Parce qu'elle a trouvé sa trousse", "Parce qu'elle habite à côté", "Parce que le professeur donne des stylos"], correct: 0, proofSentence: 5, explanation: "Inès a deux stylos noirs et peut donc lui en prêter un." }
        ]
      },
      {
        id: "L1_P2", level: 1, genre: "Annonce & Horaires", title: "Le café du musée",
        glossary: [{ fr: "sauf", en: "except" }, { fr: "une boisson", en: "a drink" }, { fr: "la caisse", en: "cash register" }, { fr: "à emporter", en: "to go / takeout" }],
        sentences: [
          "Le café « Le Petit Jardin » se trouve au deuxième étage du musée des Beaux-Arts.",
          "Il est ouvert tous les jours de dix heures à dix-huit heures, sauf le mardi parce que le musée est fermé.",
          "Le midi, le café propose une formule déjeuner à douze euros avec un sandwich, une salade et une boisson froide.",
          "Les étudiants ont une réduction de deux euros s'ils montrent leur carte d'étudiant à la caisse.",
          "Attention : il est interdit de manger dans les salles d'exposition, mais on peut acheter un café à emporter pour le jardin extérieur."
        ],
        questions: [
          { skill: "Exceptions (Vrai/Faux)", prompt: "Quel jour le café est-il fermé ?", englishHint: "Which day is the café closed?", options: ["Le mardi", "Le lundi", "Le dimanche", "Le samedi"], correct: 0, proofSentence: 1, explanation: "Il est ouvert tous les jours « sauf le mardi parce que le musée est fermé »." },
          { skill: "Conditions & Calcul", prompt: "Combien paie un étudiant avec sa carte pour la formule déjeuner ?", englishHint: "How much does a student with an ID pay for lunch?", options: ["10 euros", "12 euros", "14 euros", "2 euros"], correct: 0, proofSentence: 3, explanation: "La formule est à 12 euros moins 2 euros de réduction = 10 euros." },
          { skill: "Détails précis", prompt: "Où se situe le café ?", englishHint: "Where is the café located?", options: ["Au deuxième étage du musée", "Dans le jardin extérieur", "À l'entrée du musée", "Au sous-sol"], correct: 0, proofSentence: 0, explanation: "Il se trouve « au deuxième étage du musée des Beaux-Arts »." },
          { skill: "Exceptions (Vrai/Faux)", prompt: "Qu'est-ce qui n'est PAS dans la formule déjeuner ?", englishHint: "What is NOT in the lunch combo?", options: ["Un dessert", "Un sandwich", "Une salade", "Une boisson froide"], correct: 0, proofSentence: 2, explanation: "Elle comprend un sandwich, une salade et une boisson froide." },
          { skill: "Règles et lieux", prompt: "Où peut-on boire un café à emporter ?", englishHint: "Where can you drink a takeout coffee?", options: ["Dans le jardin extérieur", "Dans les salles d'exposition", "Uniquement à la caisse", "Nulle part"], correct: 0, proofSentence: 4, explanation: "On peut l'acheter « pour le jardin extérieur »." }
        ]
      },
      {
        id: "L1_P3", level: 1, genre: "Message personnel", title: "Un week-end à Lyon",
        glossary: [{ fr: "la gare", en: "train station" }, { fr: "arroser", en: "to water" }, { fr: "un chaton", en: "kitten" }, { fr: "nourrir", en: "to feed" }],
        sentences: [
          "Salut Lucas, ce week-end je vais chez mes grands-parents à Lyon avec ma sœur Emma.",
          "Nous prenons le train vendredi après l'école à seize heures trente.",
          "Mon grand-père va nous chercher à la gare avec sa vieille voiture bleue.",
          "Samedi matin, je vais aider ma grand-mère à arroser les fleurs dans le jardin, pendant qu'Emma joue avec leur nouveau chaton.",
          "Peux-tu nourrir mon poisson rouge samedi et dimanche ? La boîte jaune est à côté de l'aquarium.",
          "Nous rentrons à Paris dimanche soir vers vingt heures."
        ],
        questions: [
          { skill: "Détails précis", prompt: "Comment vont-ils à Lyon ?", englishHint: "How do they travel to Lyon?", options: ["En train", "En voiture bleue", "En bus", "En avion"], correct: 0, proofSentence: 1, explanation: "Ils prennent le train vendredi à 16h30." },
          { skill: "Distinction des personnages", prompt: "Que fait Emma samedi matin ?", englishHint: "What does Emma do Saturday morning?", options: ["Elle joue avec le chaton", "Elle arrose les fleurs", "Elle nourrit le poisson", "Elle va à la gare"], correct: 0, proofSentence: 3, explanation: "« Emma joue avec leur nouveau chaton. »" },
          { skill: "Demande / Service", prompt: "Que demande l'auteur à Lucas ?", englishHint: "What does the author ask Lucas to do?", options: ["Nourrir son poisson rouge", "Arroser le jardin", "Garder le chaton", "Aller à la gare"], correct: 0, proofSentence: 4, explanation: "« Peux-tu nourrir mon poisson rouge samedi et dimanche ? »" },
          { skill: "Détails précis", prompt: "De quelle couleur est la boîte de nourriture ?", englishHint: "What color is the food box?", options: ["Jaune", "Bleue", "Rouge", "Verte"], correct: 0, proofSentence: 4, explanation: "« La boîte jaune est à côté de l'aquarium. »" },
          { skill: "Chronologie", prompt: "Quand reviennent-ils à Paris ?", englishHint: "When do they return to Paris?", options: ["Dimanche vers 20h00", "Vendredi à 16h30", "Samedi soir", "Dimanche matin"], correct: 0, proofSentence: 5, explanation: "« Nous rentrons à Paris dimanche soir vers vingt heures. »" }
        ]
      },
      {
        id: "L1_P4", level: 1, genre: "Vie sportive", title: "L'entraînement de natation",
        glossary: [{ fr: "la piscine", en: "swimming pool" }, { fr: "un bonnet de bain", en: "swim cap" }, { fr: "vestiaire", en: "locker room" }, { fr: "nager", en: "to swim" }],
        sentences: [
          "Chaque mercredi après-midi, Clara va à la piscine municipale avec son cousin Hugo.",
          "Avant d'entrer dans l'eau, ils doivent obligatoirement mettre un bonnet de bain et des lunettes.",
          "Clara nage très vite le crawl, mais Hugo préfère la brasse parce que c'est plus calme.",
          "À quinze heures quinze, l'entraîneur siffle la fin de la séance et tout le monde sort du bassin.",
          "Dans le vestiaire, Hugo achète un jus d'orange au distributeur pendant que Clara sèche ses cheveux longs."
        ],
        questions: [
          { skill: "Règles et conditions", prompt: "Qu'est-ce qui est obligatoire avant d'entrer dans l'eau ?", englishHint: "What is mandatory before entering the water?", options: ["Porter un bonnet de bain et des lunettes", "Boire un jus d'orange", "Nager le crawl", "Sécher ses cheveux"], correct: 0, proofSentence: 1, explanation: "« Ils doivent obligatoirement mettre un bonnet de bain et des lunettes. »" },
          { skill: "Distinction des personnages", prompt: "Pourquoi Hugo préfère-t-il la brasse ?", englishHint: "Why does Hugo prefer breaststroke?", options: ["Parce que c'est plus calme", "Parce que c'est plus rapide", "Parce que Clara n'aime pas ça", "Parce que l'entraîneur l'exige"], correct: 0, proofSentence: 2, explanation: "« Hugo préfère la brasse parce que c'est plus calme. »" },
          { skill: "Chronologie", prompt: "À quelle heure l'entraînement se termine-t-il ?", englishHint: "At what time does practice end?", options: ["À 15h15", "À 15h45", "À 14h15", "À 16h00"], correct: 0, proofSentence: 3, explanation: "« À quinze heures quinze, l'entraîneur siffle la fin de la séance. »" },
          { skill: "Détails précis", prompt: "Où Hugo achète-t-il son jus d'orange ?", englishHint: "Where does Hugo buy his orange juice?", options: ["Au distributeur dans le vestiaire", "Au café en face de la piscine", "À l'accueil du bâtiment", "Dans le bassin"], correct: 0, proofSentence: 4, explanation: "« Dans le vestiaire, Hugo achète un jus d'orange au distributeur. »" },
          { skill: "Fréquence", prompt: "Quel jour Clara et Hugo vont-ils à la piscine ?", englishHint: "Which day do Clara and Hugo go to the pool?", options: ["Le mercredi", "Le samedi", "Le lundi", "Le vendredi"], correct: 0, proofSentence: 0, explanation: "« Chaque mercredi après-midi, Clara va à la piscine... »" }
        ]
      },
      {
        id: "L1_P5", level: 1, genre: "Cuisine & Courses", title: "Les crêpes du dimanche",
        glossary: [{ fr: "la farine", en: "flour" }, { fr: "un œuf", en: "an egg" }, { fr: "le frigo", en: "fridge" }, { fr: "la confiture", en: "jam" }],
        sentences: [
          "Ce dimanche matin, Samir veut faire des crêpes pour le petit-déjeuner de sa famille.",
          "Dans le placard, il trouve un paquet de farine et du sucre, mais il n'y a plus d'œufs dans le frigo.",
          "Il met son manteau et marche cinq minutes jusqu'à la petite épicerie au coin de la rue.",
          "Il achète une boîte de six œufs frais et un pot de confiture de fraises.",
          "De retour à la maison, Samir prépare vingt crêpes chaudes et sa petite sœur met les assiettes sur la table."
        ],
        questions: [
          { skill: "Cause et conséquence", prompt: "Pourquoi Samir doit-il sortir avant de cuisiner ?", englishHint: "Why must Samir go out before cooking?", options: ["Parce qu'il n'y a plus d'œufs dans le frigo", "Parce qu'il n'a plus de farine", "Parce qu'il veut acheter du lait", "Parce que l'épicerie va fermer"], correct: 0, proofSentence: 1, explanation: "« Il n'y a plus d'œufs dans le frigo. »" },
          { skill: "Détails précis", prompt: "Combien de temps dure la marche jusqu'à l'épicerie ?", englishHint: "How long is the walk to the grocery store?", options: ["Cinq minutes", "Quinze minutes", "Vingt minutes", "Une heure"], correct: 0, proofSentence: 2, explanation: "« Il marche cinq minutes jusqu'à la petite épicerie. »" },
          { skill: "Exceptions (Vrai/Faux)", prompt: "Qu'est-ce que Samir n'achète PAS à l'épicerie ?", englishHint: "What does Samir NOT buy at the store?", options: ["Du sucre", "Six œufs frais", "Un pot de confiture de fraises", "Des ingrédients pour les crêpes"], correct: 0, proofSentence: 3, explanation: "Il avait déjà du sucre dans le placard ; il achète seulement les œufs et la confiture." },
          { skill: "Détails précis", prompt: "Combien de crêpes Samir prépare-t-il ?", englishHint: "How many crêpes does Samir make?", options: ["Vingt", "Six", "Douze", "Dix"], correct: 0, proofSentence: 4, explanation: "« Samir prépare vingt crêpes chaudes. »" },
          { skill: "Distinction des personnages", prompt: "Que fait la petite sœur de Samir ?", englishHint: "What does Samir's little sister do?", options: ["Elle met les assiettes sur la table", "Elle va à l'épicerie", "Elle casse les œufs", "Elle mange toutes les crêpes"], correct: 0, proofSentence: 4, explanation: "« Sa petite sœur met les assiettes sur la table. »" }
        ]
      },
      {
        id: "L1_P6", level: 1, genre: "Transport & Ville", title: "Le billet de train de Manon",
        glossary: [{ fr: "le quai", en: "train platform" }, { fr: "une valise", en: "suitcase" }, { fr: "composter", en: "to validate a ticket" }, { fr: "le départ", en: "departure" }],
        sentences: [
          "Manon est à la gare de Bordeaux parce qu'elle prend le train pour Toulouse.",
          "Son train part à quatorze heures vingt du quai numéro quatre.",
          "Elle porte une petite valise verte et un sac à main noir.",
          "Avant de monter dans le wagon, elle achète un magazine dans un kiosque et une bouteille d'eau.",
          "Dans le train, Manon s'assoit près de la fenêtre à la place quarante-deux et commence à lire."
        ],
        questions: [
          { skill: "Détails précis", prompt: "Quelle est la destination de Manon ?", englishHint: "What is Manon's destination?", options: ["Toulouse", "Bordeaux", "Paris", "Lyon"], correct: 0, proofSentence: 0, explanation: "« Elle prend le train pour Toulouse. »" },
          { skill: "Détails précis", prompt: "Sur quel quai se trouve son train ?", englishHint: "Which platform is her train on?", options: ["Le quai numéro 4", "Le quai numéro 2", "Le quai numéro 42", "Le quai numéro 14"], correct: 0, proofSentence: 1, explanation: "« Son train part à quatorze heures vingt du quai numéro quatre. »" },
          { skill: "Exceptions (Vrai/Faux)", prompt: "Qu'est-ce que Manon n'achète PAS à la gare ?", englishHint: "What does Manon NOT buy at the station?", options: ["Un sandwich", "Un magazine", "Une bouteille d'eau", "De la lecture pour le voyage"], correct: 0, proofSentence: 3, explanation: "Elle achète seulement un magazine et une bouteille d'eau." },
          { skill: "Détails précis", prompt: "Où est située la place de Manon dans le wagon ?", englishHint: "Where is Manon's seat located?", options: ["Près de la fenêtre (place 42)", "À côté de la porte (place 4)", "Au milieu du wagon (place 20)", "Près du restaurant"], correct: 0, proofSentence: 4, explanation: "« Manon s'assoit près de la fenêtre à la place quarante-deux. »" },
          { skill: "Détails précis", prompt: "De quelle couleur est sa valise ?", englishHint: "What color is her suitcase?", options: ["Verte", "Noire", "Bleue", "Rouge"], correct: 0, proofSentence: 2, explanation: "« Elle porte une petite valise verte et un sac à main noir. »" }
        ]
      },

      // ==================== LEVEL 2 (A2) — 6 PASSAGES ====================
      {
        id: "L2_P1", level: 2, genre: "Récit d'expérience", title: "Une panne de vélo sous la pluie",
        glossary: [{ fr: "un pneu crevé", en: "flat tire" }, { fr: "pousser", en: "to push" }, { fr: "trempé(e)", en: "soaked" }, { fr: "réparer", en: "to fix" }],
        sentences: [
          "Hier après-midi, Camille a décidé d'aller à la bibliothèque municipale à vélo parce qu'il faisait beau.",
          "Elle a travaillé pendant deux heures sur son exposé de géographie avant de sortir du bâtiment.",
          "Malheureusement, quand elle est sortie, il pleuvait très fort et le ciel était tout gris.",
          "Après seulement trois cents mètres, la roue arrière de son vélo a touché un morceau de verre et le pneu a crevé.",
          "Comme elle n'avait pas d'argent pour prendre le bus, Camille a dû pousser son vélo sous la pluie pendant vingt minutes jusqu'à un atelier de réparation.",
          "Le mécanicien a été très gentil : il a réparé le pneu gratuitement parce qu'elle était complètement trempée."
        ],
        questions: [
          { skill: "Cause et conséquence", prompt: "Pourquoi Camille a-t-elle pris son vélo au départ ?", englishHint: "Why did Camille take her bike initially?", options: ["Parce qu'il faisait beau au moment de partir", "Parce qu'elle n'avait pas d'argent", "Parce que le bus était en grève", "Parce qu'elle voulait tester son pneu"], correct: 0, proofSentence: 0, explanation: "Elle y est allée à vélo « parce qu'il faisait beau »." },
          { skill: "Chronologie", prompt: "Que s'est-il passé juste avant que le pneu ne crève ?", englishHint: "What happened right before the tire went flat?", options: ["La roue arrière a touché un morceau de verre", "Camille a poussé son vélo pendant 20 minutes", "Le mécanicien a réparé la roue", "Camille est entrée à la bibliothèque"], correct: 0, proofSentence: 3, explanation: "« La roue arrière de son vélo a touché un morceau de verre et le pneu a crevé. »" },
          { skill: "Contraintes & Choix", prompt: "Pourquoi n'a-t-elle pas pris le bus pour rentrer ?", englishHint: "Why didn't she take the bus?", options: ["Parce qu'elle n'avait pas d'argent sur elle", "Parce que les vélos sont interdits dans le bus", "Parce qu'il n'y avait pas d'arrêt de bus", "Parce que l'atelier était juste en face"], correct: 0, proofSentence: 4, explanation: "« Comme elle n'avait pas d'argent pour prendre le bus, Camille a dû pousser son vélo... »" },
          { skill: "Détails précis", prompt: "Combien de temps Camille a-t-elle marché sous la pluie ?", englishHint: "How long did Camille walk in the rain?", options: ["Vingt minutes", "Deux heures", "Trois cents minutes", "Dix minutes"], correct: 0, proofSentence: 4, explanation: "Elle a poussé son vélo « pendant vingt minutes »." },
          { skill: "Inférence & Motivation", prompt: "Pourquoi le mécanicien n'a-t-il rien fait payer ?", englishHint: "Why didn't the mechanic charge her?", options: ["Par gentillesse en voyant qu'elle était trempée", "Parce qu'il n'avait pas de pièces neuves", "Parce que Camille travaille à la mairie", "Parce que le vélo était neuf"], correct: 0, proofSentence: 5, explanation: "« Il a réparé le pneu gratuitement parce qu'elle était complètement trempée. »" }
        ]
      },
      {
        id: "L2_P2", level: 2, genre: "Article pratique", title: "Les jardins partagés en ville",
        glossary: [{ fr: "un terrain vide", en: "empty lot" }, { fr: "cultiver", en: "to grow" }, { fr: "une cotisation", en: "membership fee" }, { fr: "l'ombre", en: "shade" }],
        sentences: [
          "Dans plusieurs quartiers de Marseille, des habitants transforment des terrains vides en jardins partagés.",
          "Chaque membre de l'association paie une petite cotisation de quinze euros par an pour acheter des graines et des outils.",
          "On y cultive surtout des tomates, des herbes aromatiques et des fraises, mais les arbres fruitiers sont interdits car ils font trop d'ombre.",
          "Tous les dimanches matin, les jardiniers se retrouvent pour arroser les plantes ensemble et échanger des conseils.",
          "À la fin de l'été, l'association organise un grand pique-nique où chacun apporte un plat préparé avec les légumes du jardin."
        ],
        questions: [
          { skill: "Exceptions (Vrai/Faux)", prompt: "Pourquoi les arbres fruitiers sont-ils interdits dans ces jardins ?", englishHint: "Why are fruit trees forbidden?", options: ["Parce qu'ils font trop d'ombre aux autres plantes", "Parce qu'ils coûtent plus de quinze euros", "Parce que la mairie les interdit", "Parce qu'ils attirent trop d'oiseaux"], correct: 0, proofSentence: 2, explanation: "« Les arbres fruitiers sont interdits car ils font trop d'ombre. »" },
          { skill: "Pronoms et références", prompt: "Dans « On y cultive surtout des tomates », que remplace « y » ?", englishHint: "What does 'y' replace in 'On y cultive'?", options: ["Les jardins partagés", "Les outils", "Les dimanches matin", "Les terrains vides avant nettoyage"], correct: 0, proofSentence: 2, explanation: "« y » désigne le lieu mentionné : dans les jardins partagés." },
          { skill: "Détails précis", prompt: "À quoi sert la cotisation de quinze euros ?", englishHint: "What is the 15-euro fee used for?", options: ["À acheter des graines et des outils", "À payer le terrain à la ville", "À acheter des plats pour le pique-nique", "À payer un gardien"], correct: 0, proofSentence: 1, explanation: "Elle sert « pour acheter des graines et des outils »." },
          { skill: "Chronologie & Habitudes", prompt: "Que font les membres tous les dimanches matin ?", englishHint: "What do members do every Sunday morning?", options: ["Ils arrosent ensemble et échangent des conseils", "Ils organisent le pique-nique d'été", "Ils plantent des arbres fruitiers", "Ils paient leur cotisation"], correct: 0, proofSentence: 3, explanation: "Ils se retrouvent « pour arroser les plantes ensemble et échanger des conseils »." },
          { skill: "Conditions de participation", prompt: "Que doit apporter chaque participant au pique-nique de fin d'été ?", englishHint: "What must everyone bring to the picnic?", options: ["Un plat cuisiné avec les légumes du jardin", "Quinze euros en espèces", "Un sac de graines", "Des outils de jardinage"], correct: 0, proofSentence: 4, explanation: "Chacun apporte « un plat préparé avec les légumes du jardin »." }
        ]
      },
      {
        id: "L2_P3", level: 2, genre: "Histoire & Découverte", title: "La grotte de Lascaux",
        glossary: [{ fr: "un trou", en: "a hole" }, { fr: "les racines", en: "roots" }, { fr: "un cerf", en: "a deer / stag" }, { fr: "abîmer", en: "to damage" }],
        sentences: [
          "En septembre 1940, quatre adolescents se promenaient dans une forêt du sud-ouest de la France avec leur chien, Robot.",
          "Tout à coup, Robot a disparu dans un trou profond caché sous les racines d'un grand arbre.",
          "En descendant dans le trou avec une lampe pour sauver leur chien, les garçons ont découvert une immense grotte.",
          "Sur les murs de pierre, ils ont vu des centaines de peintures magnifiques représentant des chevaux, des taureaux et des cerfs.",
          "Après la guerre, des milliers de touristes ont visité la grotte chaque année, mais leur respiration abîmait les peintures anciennes.",
          "C'est pourquoi le gouvernement a fermé la vraie grotte en 1963 et a construit une copie exacte juste à côté."
        ],
        questions: [
          { skill: "Cause et conséquence", prompt: "Pourquoi les garçons sont-ils descendus dans le trou ?", englishHint: "Why did the boys climb into the hole?", options: ["Pour sauver leur chien Robot", "Pour chercher un trésor préhistorique", "Pour s'abriter de la pluie", "Parce qu'un guide leur avait montré l'entrée"], correct: 0, proofSentence: 2, explanation: "Ils sont descendus « avec une lampe pour sauver leur chien »." },
          { skill: "Exceptions (Vrai/Faux)", prompt: "Quel animal n'est PAS cité parmi les peintures du texte ?", englishHint: "Which animal is NOT mentioned in the text?", options: ["Des ours", "Des chevaux", "Des taureaux", "Des cerfs"], correct: 0, proofSentence: 3, explanation: "Le texte mentionne des chevaux, des taureaux et des cerfs, mais pas d'ours." },
          { skill: "Cause et conséquence", prompt: "Pourquoi a-t-on fermé la vraie grotte en 1963 ?", englishHint: "Why was the real cave closed in 1963?", options: ["La respiration des visiteurs abîmait les peintures", "Le plafond menaçait de s'effondrer", "Les garçons voulaient garder le secret", "Il n'y avait plus d'électricité"], correct: 0, proofSentence: 4, explanation: "« Leur respiration abîmait les peintures anciennes. »" },
          { skill: "Solutions & Détails", prompt: "Comment le public peut-il voir ces peintures aujourd'hui ?", englishHint: "How can the public see these paintings today?", options: ["En visitant une copie exacte construite juste à côté", "En entrant par groupes de quatre dans la vraie grotte", "Uniquement dans un livre d'histoire", "En descendant avec une lampe"], correct: 0, proofSentence: 5, explanation: "Le gouvernement « a construit une copie exacte juste à côté »." },
          { skill: "Pronoms et références", prompt: "Dans « ils ont vu des centaines de peintures », qui est « ils » ?", englishHint: "Who is 'ils' in 'ils ont vu des centaines de peintures'?", options: ["Les quatre adolescents", "Les touristes", "Les membres du gouvernement", "Les animaux"], correct: 0, proofSentence: 3, explanation: "« Ils » reprend « les garçons » de la phrase précédente." }
        ]
      },
      {
        id: "L2_P4", level: 2, genre: "Vie étudiante", title: "Un stage dans une boulangerie",
        glossary: [{ fr: "se réveiller", en: "to wake up" }, { fr: "la pâte", en: "dough" }, { fr: "le four", en: "oven" }, { fr: "un croissant", en: "croissant" }],
        sentences: [
          "Pendant les vacances d'hiver, Thomas a fait un stage d'une semaine dans la boulangerie de son oncle à Nantes.",
          "Le plus difficile pour lui a été le réveil : il devait arriver au travail à quatre heures trente du matin.",
          "Dès son arrivée, il aidait son oncle à préparer la pâte à pain et à ranger les croissants chauds sur les plaques.",
          "À sept heures, quand le magasin ouvrait ses portes, une bonne odeur de pain grillé attirait déjà les premiers clients.",
          "À la fin de la semaine, Thomas était très fatigué, mais il était fier de savoir faire une vraie baguette traditionnelle."
        ],
        questions: [
          { skill: "Détails précis", prompt: "À quelle heure Thomas devait-il arriver à la boulangerie ?", englishHint: "What time did Thomas have to arrive?", options: ["À 4h30 du matin", "À 7h00 du matin", "À 5h30 du matin", "À 8h00 du matin"], correct: 0, proofSentence: 1, explanation: "« Il devait arriver au travail à quatre heures trente du matin. »" },
          { skill: "Chronologie", prompt: "Que faisait Thomas avant l'ouverture du magasin à sept heures ?", englishHint: "What did Thomas do before the shop opened at 7?", options: ["Il préparait la pâte et rangeait les croissants chauds", "Il vendait les baguettes aux clients", "Il dormait dans l'arrière-boutique", "Il nettoyait les vitrines dehors"], correct: 0, proofSentence: 2, explanation: "Il aidait son oncle « à préparer la pâte à pain et à ranger les croissants chauds »." },
          { skill: "Détails précis", prompt: "Combien de temps a duré le stage de Thomas ?", englishHint: "How long was Thomas's internship?", options: ["Une semaine", "Un mois", "Deux jours", "Tout l'hiver"], correct: 0, proofSentence: 0, explanation: "« Thomas a fait un stage d'une semaine. »" },
          { skill: "Inférence & Sentiment", prompt: "Quel sentiment Thomas ressent-il à la fin de son expérience ?", englishHint: "How does Thomas feel at the end?", options: ["De la fierté malgré la fatigue", "De la colère contre son oncle", "De l'ennui parce qu'il n'a rien appris", "De la déception"], correct: 0, proofSentence: 4, explanation: "« Il était très fatigué, mais il était fier de savoir faire une vraie baguette traditionnelle. »" },
          { skill: "Détails précis", prompt: "Chez qui Thomas a-t-il travaillé ?", englishHint: "Who did Thomas work for?", options: ["Chez son oncle à Nantes", "Chez son grand-père à Paris", "Chez un voisin à Lyon", "Dans un supermarché"], correct: 0, proofSentence: 0, explanation: "« Dans la boulangerie de son oncle à Nantes. »" }
        ]
      },
      {
        id: "L2_P5", level: 2, genre: "Culture & Loisirs", title: "La Fête de la Musique",
        glossary: [{ fr: "gratuit", en: "free" }, { fr: "amateur", en: "amateur" }, { fr: "une place", en: "public square" }, { fr: "tard", en: "late" }],
        sentences: [
          "Chaque année, le 21 juin, la France célèbre la Fête de la Musique le premier jour de l'été.",
          "Ce soir-là, des musiciens amateurs et professionnels jouent gratuitement dans les rues, les parcs et sur les places publiques.",
          "On peut écouter tous les styles : du rock, du jazz, de la musique classique ou du rap.",
          "Comme les concerts sont en plein air et ouverts à tous, des milliers de familles et d'amis se promènent tard dans la nuit.",
          "Créée en France en 1982, cette fête est aujourd'hui organisée dans plus de cent vingt pays à travers le monde."
        ],
        questions: [
          { skill: "Détails précis", prompt: "À quelle date précise a lieu la Fête de la Musique ?", englishHint: "On what exact date is the Fête de la Musique?", options: ["Le 21 juin", "Le 14 juillet", "Le 1er mai", "Le 21 décembre"], correct: 0, proofSentence: 0, explanation: "« Chaque année, le 21 juin, la France célèbre la Fête de la Musique. »" },
          { skill: "Conditions & Accès", prompt: "Combien coûte l'entrée aux concerts dans la rue ce soir-là ?", englishHint: "How much do street concerts cost that night?", options: ["Rien, ils sont gratuits", "Douze euros", "Deux euros pour les étudiants", "Vingt euros"], correct: 0, proofSentence: 1, explanation: "Les musiciens « jouent gratuitement dans les rues »." },
          { skill: "Exceptions (Vrai/Faux)", prompt: "Qui a le droit de jouer pendant la Fête de la Musique ?", englishHint: "Who is allowed to play?", options: ["À la fois les amateurs et les professionnels", "Uniquement les artistes célèbres", "Seulement les orchestres classiques", "Uniquement les professeurs de musique"], correct: 0, proofSentence: 1, explanation: "« Des musiciens amateurs et professionnels jouent gratuitement. »" },
          { skill: "Chronologie historique", prompt: "Quand cette fête a-t-elle été créée en France ?", englishHint: "When was this festival created in France?", options: ["En 1982", "En 1963", "En 2000", "En 1940"], correct: 0, proofSentence: 4, explanation: "« Créée en France en 1982... »" },
          { skill: "Détails précis", prompt: "Quelle est l'ampleur internationale de cet événement aujourd'hui ?", englishHint: "What is the international scale today?", options: ["Il est célébré dans plus de 120 pays", "Il existe seulement à Paris", "Il a lieu uniquement en Europe", "Il se déroule dans 12 pays"], correct: 0, proofSentence: 4, explanation: "« Organisée dans plus de cent vingt pays à travers le monde. »" }
        ]
      },
      {
        id: "L2_P6", level: 2, genre: "Nature & Animaux", title: "Les hérissons dans nos jardins",
        glossary: [{ fr: "un hérisson", en: "hedgehog" }, { fr: "un escargot", en: "snail" }, { fr: "hiberner", en: "to hibernate" }, { fr: "un tas de feuilles", en: "pile of leaves" }],
        sentences: [
          "Le hérisson est un petit animal nocturne très utile pour les jardiniers parce qu'il mange beaucoup d'escargots et d'insectes.",
          "Pendant la journée, il dort caché sous un tas de feuilles mortes ou dans une haie épaisse.",
          "Attention : il ne faut jamais donner de lait de vache à un hérisson, car cela le rend très malade ; une soucoupe d'eau fraîche suffit.",
          "En automne, il mange énormément pour constituer des réserves de graisse avant d'hiberner tout l'hiver.",
          "Pour l'aider à circuler d'un jardin à l'autre sans traverser la route dangereuse, on peut laisser un petit passage de douze centimètres sous la clôture."
        ],
        questions: [
          { skill: "Cause et conséquence", prompt: "Pourquoi les jardiniers apprécient-ils la présence des hérissons ?", englishHint: "Why do gardeners like hedgehogs?", options: ["Parce qu'ils mangent les escargots et les insectes", "Parce qu'ils arrosent les plantes", "Parce qu'ils chassent les chats", "Parce qu'ils mangent les feuilles mortes"], correct: 0, proofSentence: 0, explanation: "Il est très utile « parce qu'il mange beaucoup d'escargots et d'insectes »." },
          { skill: "Exceptions & Interdictions", prompt: "Que ne faut-il JAMAIS donner à boire à un hérisson ?", englishHint: "What should you NEVER give a hedgehog to drink?", options: ["Du lait de vache", "De l'eau fraîche", "De l'eau de pluie", "De l'eau dans une soucoupe"], correct: 0, proofSentence: 2, explanation: "« Il ne faut jamais donner de lait de vache à un hérisson, car cela le rend très malade. »" },
          { skill: "Chronologie & Saisons", prompt: "Pourquoi mange-t-il beaucoup en automne ?", englishHint: "Why does it eat a lot in autumn?", options: ["Pour faire des réserves avant d'hiberner l'hiver", "Parce qu'il n'y a plus d'insectes en été", "Parce qu'il doit voyager vers le sud", "Parce qu'il dort tout l'automne"], correct: 0, proofSentence: 3, explanation: "Pour « constituer des réserves de graisse avant d'hiberner tout l'hiver »." },
          { skill: "Solutions pratiques", prompt: "Comment éviter que le hérisson ne traverse la route ?", englishHint: "How to prevent the hedgehog from crossing the road?", options: ["En laissant un passage de 12 cm sous la clôture", "En l'enfermant dans un garage", "En lui donnant du lait devant la maison", "En coupant toutes les haies"], correct: 0, proofSentence: 4, explanation: "« On peut laisser un petit passage de douze centimètres sous la clôture. »" },
          { skill: "Habitudes", prompt: "Quand le hérisson est-il actif ?", englishHint: "When is the hedgehog active?", options: ["La nuit (c'est un animal nocturne)", "Uniquement à midi", "Seulement en hiver", "Tôt le matin pendant deux heures"], correct: 0, proofSentence: 0, explanation: "« Le hérisson est un petit animal nocturne... Pendant la journée, il dort. »" }
        ]
      },

      // ==================== LEVEL 3 (B1) — 6 PASSAGES ====================
      {
        id: "L3_P1", level: 3, genre: "Société & Écologie", title: "Le succès des cafés de réparation",
        glossary: [{ fr: "jeter", en: "to throw away" }, { fr: "un bénévole", en: "volunteer" }, { fr: "une pièce détachée", en: "spare part" }, { fr: "croiser", en: "to run into / meet" }],
        sentences: [
          "Face à l'augmentation des déchets électroniques, de plus en plus de villes françaises accueillent des « Repair Cafés ».",
          "Le principe est simple : au lieu de jeter un grille-pain en panne ou un vêtement déchiré, les habitants l'apportent lors d'un atelier mensuel.",
          "Sur place, des bénévoles expérimentés leur apprennent à diagnostiquer le problème et à effectuer la réparation eux-mêmes.",
          "Contrairement à un service commercial, l'aide est entièrement gratuite, même si les participants doivent parfois acheter une pièce détachée neuve.",
          "Au-delà de l'aspect écologique, ces rencontres permettent surtout de recréer du lien social entre des générations qui se croisent rarement."
        ],
        questions: [
          { skill: "Nuance & Fonctionnement", prompt: "Quelle est la différence clé entre un Repair Café et un magasin classique ?", options: ["Les visiteurs réparent eux-mêmes leur objet avec l'aide de bénévoles", "Les bénévoles réparent les objets pendant que les clients boivent un café", "On échange gratuitement un vieil appareil contre un neuf", "Seuls les appareils sous garantie sont acceptés"], correct: 0, proofSentence: 2, explanation: "Les bénévoles « leur apprennent à diagnostiquer le problème et à effectuer la réparation eux-mêmes »." },
          { skill: "Conditions financières", prompt: "Dans quel cas un participant paie-t-il quelque chose ?", options: ["S'il faut acheter une pièce détachée neuve", "S'il reste plus d'une heure", "Pour payer l'inscription mensuelle", "Pour remercier le bénévole"], correct: 0, proofSentence: 3, explanation: "L'aide est gratuite, « même si les participants doivent parfois acheter une pièce détachée neuve »." },
          { skill: "Pronoms et références", prompt: "Dans « les habitants l'apportent lors d'un atelier », que remplace « l' » ?", options: ["L'objet en panne ou le vêtement déchiré", "Le déchet électronique", "Le principe", "L'atelier mensuel"], correct: 0, proofSentence: 1, explanation: "« l' » reprend « un grille-pain en panne ou un vêtement déchiré »." },
          { skill: "Idée principale & Nuance", prompt: "Quel est l'avantage le plus important selon l'auteur au-delà de l'écologie ?", options: ["Recréer du lien social entre différentes générations", "Réduire le prix des grille-pain neufs", "Former des ingénieurs en électronique", "Financer les associations de quartier"], correct: 0, proofSentence: 4, explanation: "Ils « permettent surtout de recréer du lien social entre des générations qui se croisent rarement »." },
          { skill: "Fréquence", prompt: "À quelle fréquence ces ateliers sont-ils organisés ?", englishHint: "", options: ["Une fois par mois", "Chaque semaine", "Une fois par an", "Tous les jours"], correct: 0, proofSentence: 1, explanation: "« Lors d'un atelier mensuel » = une fois par mois." }
        ]
      },
      {
        id: "L3_P2", level: 3, genre: "Récit de voyage", title: "Perdus dans les ruelles de Fès",
        glossary: [{ fr: "une ruelle", en: "narrow alley" }, { fr: "se fier à", en: "to rely on" }, { fr: "une impasse", en: "dead end" }, { fr: "rebrousser chemin", en: "to turn back" }],
        sentences: [
          "Lors de notre premier jour à Fès, mon frère et moi avions décidé d'explorer l'ancienne médina sans guide touristique.",
          "Au début, tout semblait facile car nous suivions les panneaux indiquant la célèbre tannerie Chouara.",
          "Cependant, après une demi-heure de marche, les ruelles sont devenues si étroites que notre application GPS a complètement perdu le signal.",
          "Plutôt que de rebrousser chemin immédiatement, nous avons continué en nous fiant à notre sens de l'orientation, ce qui nous a menés dans une impasse.",
          "Voyant notre air perplexe, un artisan qui travaillait le cuivre nous a invités à boire un thé à la menthe avant de demander à son fils de nous raccompagner jusqu'à la porte principale."
        ],
        questions: [
          { skill: "Cause et conséquence", prompt: "Pourquoi l'application GPS a-t-elle cessé de fonctionner ?", options: ["Parce que les ruelles étaient trop étroites pour le signal", "Parce que la batterie était vide", "Parce qu'il n'y avait pas de réseau au Maroc", "Parce qu'ils avaient éteint leur téléphone"], correct: 0, proofSentence: 2, explanation: "« Les ruelles sont devenues si étroites que notre application GPS a complètement perdu le signal. »" },
          { skill: "Comportement & Conséquence", prompt: "Qu'ont fait les deux frères juste après la perte du signal ?", options: ["Ils ont continué au hasard et sont arrivés dans une impasse", "Ils ont fait demi-tour tout de suite", "Ils ont appelé un taxi", "Ils ont trouvé la tannerie"], correct: 0, proofSentence: 3, explanation: "Ils ont continué en se fiant à leur orientation, « ce qui nous a menés dans une impasse »." },
          { skill: "Détails précis", prompt: "Qui les a finalement raccompagnés jusqu'à la sortie ?", options: ["Le fils de l'artisan", "L'artisan lui-même", "Un guide officiel", "Un policier"], correct: 0, proofSentence: 4, explanation: "L'artisan a demandé « à son fils de nous raccompagner jusqu'à la porte principale »." },
          { skill: "Vocabulaire en contexte", prompt: "Que signifie « rebrousser chemin » dans ce contexte ?", options: ["Faire demi-tour et revenir en arrière", "Courir très vite", "Demander son chemin", "Changer de téléphone"], correct: 0, proofSentence: 3, explanation: "« Rebrousser chemin » signifie revenir sur ses pas." },
          { skill: "Chronologie", prompt: "Qu'ont-ils fait juste avant de suivre le fils de l'artisan ?", options: ["Ils ont bu un thé à la menthe offert par l'artisan", "Ils ont acheté un plat en cuivre", "Ils ont visité la tannerie", "Ils ont retrouvé leur signal GPS"], correct: 0, proofSentence: 4, explanation: "L'artisan les a « invités à boire un thé à la menthe avant de demander à son fils... »" }
        ]
      },
      {
        id: "L3_P3", level: 3, genre: "Sciences & Environnement", title: "Les abeilles sur les toits de Paris",
        glossary: [{ fr: "une ruche", en: "beehive" }, { fr: "un pesticide", en: "pesticide" }, { fr: "priver de", en: "to deprive of" }, { fr: "un apiculteur", en: "beekeeper" }],
        sentences: [
          "Depuis une vingtaine d'années, des centaines de ruches ont été installées sur les toits des monuments et des immeubles parisiens.",
          "Contre toute attente, les abeilles produisent souvent plus de miel en ville qu'à la campagne.",
          "Ce phénomène s'explique par l'interdiction des pesticides dans les parcs publics et par la grande variété de fleurs plantées sur les balcons tout au long de l'année.",
          "Toutefois, certains scientifiques s'inquiètent aujourd'hui de cette mode : une trop forte concentration de ruches domestiques peut priver les insectes sauvages de nourriture.",
          "Les apiculteurs responsables recommandent donc de limiter le nombre de ruches et de privilégier la plantation de fleurs locales."
        ],
        questions: [
          { skill: "Cause et conséquence", prompt: "Pourquoi les abeilles produisent-elles plus de miel à Paris ?", options: ["Absence de pesticides dans les parcs et grande diversité de fleurs", "Températures plus chaudes en hiver", "Absence de vent sur les monuments", "Nourriture artificielle donnée par la mairie"], correct: 0, proofSentence: 2, explanation: "Cela s'explique par « l'interdiction des pesticides dans les parcs publics et par la grande variété de fleurs »." },
          { skill: "Nuance & Problème", prompt: "Quel risque pose la multiplication excessive des ruches urbaines ?", options: ["Elle prive les insectes sauvages de nourriture", "Elle endommage les toits des monuments", "Elle rend le miel toxique", "Elle attire trop d'oiseaux en ville"], correct: 0, proofSentence: 3, explanation: "Une trop forte concentration « peut priver les insectes sauvages de nourriture »." },
          { skill: "Vocabulaire en contexte", prompt: "Que signifie « Contre toute attente » ?", options: ["De façon surprenante, contrairement à ce qu'on pensait", "Après une très longue attente", "Sans aucune raison logique", "Uniquement pendant l'été"], correct: 0, proofSentence: 1, explanation: "« Contre toute attente » signifie de manière inattendue." },
          { skill: "Solutions proposées", prompt: "Que recommandent les apiculteurs responsables ?", options: ["Limiter le nombre de ruches et planter des fleurs locales", "Déplacer toutes les ruches hors de Paris", "Interdire les fleurs sur les balcons", "Nourrir les insectes sauvages"], correct: 0, proofSentence: 4, explanation: "Ils recommandent « de limiter le nombre de ruches et de privilégier la plantation de fleurs locales »." },
          { skill: "Chronologie", prompt: "Depuis combien de temps installe-t-on des ruches sur les toits parisiens ?", options: ["Depuis environ vingt ans", "Depuis deux siècles", "Depuis deux ans", "Depuis le Moyen Âge"], correct: 0, proofSentence: 0, explanation: "« Depuis une vingtaine d'années... »" }
        ]
      },
      {
        id: "L3_P4", level: 3, genre: "Innovation & Transports", title: "Le retour des trains de nuit en Europe",
        glossary: [{ fr: "une couchette", en: "sleeping berth" }, { fr: "concurrence", en: "competition" }, { fr: "empreinte carbone", en: "carbon footprint" }, { fr: "se réveiller", en: "to wake up" }],
        sentences: [
          "Longtemps menacés par les compagnies aériennes à bas prix, les trains de nuit connaissent un véritable renouveau partout en Europe.",
          "Voyager en train-couchettes permet non seulement de réduire considérablement son empreinte carbone, mais aussi d'économiser une nuit d'hôtel.",
          "En montant à bord à Paris le soir, un passager peut ainsi se réveiller directement au centre de Vienne ou de Berlin le lendemain matin.",
          "Pour séduire une clientèle plus large, les compagnies ferroviaires modernisent leurs wagons en proposant désormais des cabines individuelles plus confortables et le Wi-Fi gratuit.",
          "Néanmoins, le prix élevé des billets et le manque de wagons neufs freinent encore le développement rapide de ces lignes."
        ],
        questions: [
          { skill: "Avantages pratiques", prompt: "Quel avantage financier le train de nuit offre-t-il aux voyageurs ?", options: ["Il évite de devoir payer une nuit d'hôtel", "Il est toujours moins cher que le bus", "Il offre des repas gastronomiques gratuits", "Il rembourse le billet en cas de pluie"], correct: 0, proofSentence: 1, explanation: "Il permet « aussi d'économiser une nuit d'hôtel »." },
          { skill: "Cause et conséquence", prompt: "Qu'est-ce qui avait failli faire disparaître les trains de nuit auparavant ?", options: ["Les compagnies aériennes low-cost", "La pollution des locomotives", "L'interdiction de voyager la nuit", "Le manque de gares en centre-ville"], correct: 0, proofSentence: 0, explanation: "Ils étaient « longtemps menacés par les compagnies aériennes à bas prix »." },
          { skill: "Nouveautés", prompt: "Quelles améliorations les compagnies apportent-elles pour attirer plus de voyageurs ?", options: ["Des cabines individuelles et le Wi-Fi gratuit", "Des piscines et des salles de cinéma", "Des trajets deux fois plus rapides que l'avion", "Des billets gratuits pour tous les étudiants"], correct: 0, proofSentence: 3, explanation: "Elles proposent « désormais des cabines individuelles plus confortables et le Wi-Fi gratuit »." },
          { skill: "Obstacles & Nuance", prompt: "Quels deux problèmes limitent encore l'essor des trains de nuit ?", options: ["Le tarif élevé des billets et la pénurie de matériel récent", "Le refus des passagers de dormir dans un train", "La fermeture des frontières européennes", "L'absence d'électricité sur les voies"], correct: 0, proofSentence: 4, explanation: "« Le prix élevé des billets et le manque de wagons neufs freinent encore le développement. »" },
          { skill: "Détails précis", prompt: "Quelles villes peut-on rejoindre depuis Paris selon l'exemple du texte ?", options: ["Vienne ou Berlin", "Madrid ou Lisbonne", "Rome ou Athènes", "Londres ou Dublin"], correct: 0, proofSentence: 2, explanation: "« Se réveiller directement au centre de Vienne ou de Berlin. »" }
        ]
      },
      {
        id: "L3_P5", level: 3, genre: "Culture & Patrimoine", title: "Les bouquinistes des quais de la Seine",
        glossary: [{ fr: "un bouquiniste", en: "secondhand bookseller" }, { fr: "une boîte", en: "box / stall" }, { fr: "un loyer", en: "rent" }, { fr: "s'engager à", en: "to commit to" }],
        sentences: [
          "Depuis plus de quatre siècles, les célèbres boîtes vert foncé des bouquinistes bordent les quais de la Seine au cœur de Paris.",
          "Ces libraires en plein air vendent des livres anciens, des bandes dessinées d'occasion, des affiches rétro et des cartes postales.",
          "Fait remarquable, la mairie de Paris ne leur fait payer aucun loyer pour occuper cet espace public prestigieux.",
          "En échange de cette gratuité, chaque bouquiniste s'engage à ouvrir sa boîte au moins quatre jours par semaine et à vendre majoritairement des livres plutôt que des souvenirs touristiques.",
          "Inscrits au patrimoine culturel immatériel français, ils attirent aussi bien les collectionneurs passionnés que les promeneurs curieux."
        ],
        questions: [
          { skill: "Conditions & Règles", prompt: "Quelle contrepartie les bouquinistes doivent-ils respecter pour ne pas payer de loyer ?", options: ["Ouvrir au moins 4 jours par semaine et vendre surtout des livres", "Nettoyer les quais de la Seine chaque matin", "Vendre uniquement des livres écrits avant 1900", "Offrir des livres gratuits aux écoles parisiennes"], correct: 0, proofSentence: 3, explanation: "Ils s'engagent à « ouvrir sa boîte au moins quatre jours par semaine et à vendre majoritairement des livres »." },
          { skill: "Détails précis", prompt: "Combien coûte le loyer demandé par la mairie de Paris aux bouquinistes ?", englishHint: "", options: ["Zéro euro, l'emplacement est gratuit", "Cent euros par mois", "Quinze euros par an", "La moitié de leurs ventes"], correct: 0, proofSentence: 2, explanation: "« La mairie de Paris ne leur fait payer aucun loyer. »" },
          { skill: "Exceptions (Vrai/Faux)", prompt: "Quel produit n'est PAS censé devenir majoritaire dans les boîtes des bouquinistes ?", options: ["Les souvenirs touristiques", "Les livres anciens", "Les bandes dessinées d'occasion", "Les ouvrages littéraires"], correct: 0, proofSentence: 3, explanation: "Ils doivent « vendre majoritairement des livres plutôt que des souvenirs touristiques »." },
          { skill: "Chronologie", prompt: "Depuis combien de temps cette tradition existe-t-elle à Paris ?", options: ["Depuis plus de quatre cents ans", "Depuis cinquante ans", "Depuis la Révolution de 1968", "Depuis vingt ans"], correct: 0, proofSentence: 0, explanation: "« Depuis plus de quatre siècles... » (4 siècles = 400 ans)." },
          { skill: "Pronoms et références", prompt: "Dans « ils attirent aussi bien les collectionneurs... », qui est « ils » ?", options: ["Les bouquinistes", "Les souvenirs touristiques", "Les quais de la Seine", "Les touristes"], correct: 0, proofSentence: 4, explanation: "« Ils » reprend les bouquinistes inscrits au patrimoine culturel." }
        ]
      },
      {
        id: "L3_P6", level: 3, genre: "Alimentation & Société", title: "Le phénomène des cantines anti-gaspillage",
        glossary: [{ fr: "un invendu", en: "unsold item" }, { fr: "tordu", en: "crooked / misshapen" }, { fr: "un tarif libre", en: "pay-what-you-can" }, { fr: "sensibiliser", en: "to raise awareness" }],
        sentences: [
          "Chaque année, des tonnes de fruits et légumes parfaitement comestibles sont rejetées par les supermarchés uniquement parce que leur forme est jugée trop tordue ou leur taille irrégulière.",
          "Pour lutter contre ce gaspillage absurde, des associations ouvrent des cantines solidaires dans plusieurs grandes villes.",
          "Des cuisiniers bénévoles récupèrent ces produits invendus auprès des marchés et des producteurs locaux afin de préparer des menus créatifs et équilibrés.",
          "Dans certains de ces restaurants, le prix du repas est libre : chacun paie selon ses moyens financiers, permettant aux étudiants et aux personnes précaires de bien manger.",
          "Ces lieux chaleureux prouvent qu'il est possible de concilier écologie, gastronomie et solidarité au quotidien."
        ],
        questions: [
          { skill: "Cause et conséquence", prompt: "Pourquoi les supermarchés refusent-ils certains fruits et légumes pourtant bons à manger ?", options: ["À cause de leur apparence ou de leur calibre irrégulier", "Parce qu'ils sont déjà périmés", "Parce qu'ils coûtent trop cher à transporter", "Parce que les clients n'aiment pas les légumes locaux"], correct: 0, proofSentence: 0, explanation: "Uniquement « parce que leur forme est jugée trop tordue ou leur taille irrégulière »." },
          { skill: "Fonctionnement social", prompt: "Comment fonctionne le « prix libre » dans certaines cantines solidaires ?", options: ["Chaque client donne la somme qu'il peut selon son budget", "Tous les repas sont obligatoirement gratuits", "Le prix dépend du poids de l'assiette", "Seuls les bénévoles ont le droit de manger"], correct: 0, proofSentence: 3, explanation: "« Chacun paie selon ses moyens financiers. »" },
          { skill: "Détails précis", prompt: "Où les cuisiniers bénévoles trouvent-ils leurs ingrédients ?", englishHint: "", options: ["Auprès des marchés et des producteurs locaux", "Dans les poubelles des restaurants", "En les cultivant eux-mêmes sur les toits", "En les commandant à l'étranger"], correct: 0, proofSentence: 2, explanation: "Ils récupèrent ces invendus « auprès des marchés et des producteurs locaux »." },
          { skill: "Vocabulaire en contexte", prompt: "Que signifie l'adjectif « comestibles » dans la première phrase ?", options: ["Qui peuvent être mangés sans danger", "Qui sont très chers", "Qui sont cultivés sans eau", "Qui sont déjà cuisinés"], correct: 0, proofSentence: 0, explanation: "« Comestible » signifie propre à la consommation alimentaire." },
          { skill: "Idée principale", prompt: "Quel double objectif ces cantines atteignent-elles ?", options: ["Réduire le gaspillage alimentaire tout en aidant les personnes à petit budget", "Remplacer les supermarchés et supprimer les marchés", "Former des chefs étoilés et exporter des légumes", "Vendre des fruits tordus plus cher que les fruits normaux"], correct: 0, proofSentence: 4, explanation: "Elles concilient « écologie, gastronomie et solidarité »." }
        ]
      },

      // ==================== LEVEL 4 (B1+) — 6 PASSAGES ====================
      {
        id: "L4_P1", level: 4, genre: "Culture & Cinéma", title: "Le défi du sous-titrage cinématographique",
        glossary: [{ fr: "une contrainte", en: "constraint" }, { fr: "un jeu de mots", en: "pun / wordplay" }, { fr: "condenser", en: "to condense" }, { fr: "un registre", en: "language register" }],
        sentences: [
          "Contrairement à une idée reçue, traduire les dialogues d'un film pour le sous-titrage ne consiste pas simplement à transposer mot à mot ce que disent les acteurs.",
          "Le traducteur doit respecter des contraintes techniques strictes : chaque ligne ne peut contenir qu'une quarantaine de caractères afin que le spectateur ait le temps de lire sans quitter l'image des yeux.",
          "Par conséquent, il faut souvent condenser les phrases tout en préservant le registre de langue, l'humour et les émotions des personnages.",
          "Lorsque survient un jeu de mots intraduisible, le professionnel doit faire preuve de créativité pour inventer une équivalence culturelle qui produira le même effet sur le public étranger.",
          "Un bon sous-titre est donc celui qui se fait oublier, laissant au spectateur l'illusion qu'il comprend directement la langue originale."
        ],
        questions: [
          { skill: "Cause et conséquence", prompt: "Pourquoi limite-t-on le nombre de caractères par ligne dans un sous-titre ?", options: ["Pour permettre au public de lire sans manquer l'action visuelle", "Parce que les écrans de cinéma sont trop étroits", "Pour réduire le salaire des traducteurs", "Parce que les acteurs parlent trop lentement"], correct: 0, proofSentence: 1, explanation: "« Afin que le spectateur ait le temps de lire sans quitter l'image des yeux. »" },
          { skill: "Stratégie de traduction", prompt: "Comment un sous-titreur traite-t-il un jeu de mots impossible à traduire littéralement ?", options: ["Il invente une blague équivalente adaptée à la culture du public", "Il ajoute une note explicative en haut de l'écran", "Il supprime entièrement la réplique", "Il laisse le mot dans la langue d'origine"], correct: 0, proofSentence: 3, explanation: "Il doit « inventer une équivalence culturelle qui produira le même effet sur le public étranger »." },
          { skill: "Pronoms et références", prompt: "Dans « celui qui se fait oublier », à quoi « celui » renvoie-t-il ?", options: ["À un bon sous-titre", "Au spectateur", "Au traducteur", "À l'acteur"], correct: 0, proofSentence: 4, explanation: "« Un bon sous-titre est donc celui [= le sous-titre] qui se fait oublier. »" },
          { skill: "Nuance & Paradoxe", prompt: "Quel est le critère ultime d'un sous-titrage réussi selon l'auteur ?", options: ["Sa discrétion, qui donne l'impression de comprendre la version originale", "La traduction mot à mot de chaque syllabe", "L'utilisation d'un vocabulaire très soutenu", "La rapidité de défilement du texte"], correct: 0, proofSentence: 4, explanation: "Il « se fait oublier, laissant au spectateur l'illusion qu'il comprend directement la langue originale »." },
          { skill: "Exceptions (Vrai/Faux)", prompt: "Que doit-on absolument préserver malgré la réduction de longueur des phrases ?", options: ["Le registre de langue, l'humour et les émotions", "Le nombre exact de mots de l'acteur", "Toutes les hésitations orales", "L'ordre grammatical exact de la langue source"], correct: 0, proofSentence: 2, explanation: "« Tout en préservant le registre de langue, l'humour et les émotions des personnages. »" }
        ]
      },
      {
        id: "L4_P2", level: 4, genre: "Psychologie", title: "Le paradoxe du choix dans nos décisions",
        glossary: [{ fr: "l'abondance", en: "abundance" }, { fr: "un seuil", en: "threshold" }, { fr: "retenir", en: "to select / keep" }, { fr: "la sérénité", en: "peace of mind" }],
        sentences: [
          "Nous avons tendance à croire que plus nous disposons d'options, plus notre liberté et notre satisfaction augmentent.",
          "Pourtant, le psychologue Barry Schwartz a démontré qu'au-delà d'un certain seuil, l'abondance de choix produit l'effet inverse : elle génère de l'anxiété et paralyse la prise de décision.",
          "Lorsqu'un consommateur hésite entre trente modèles de chaussures, il craint non seulement de se tromper, mais il imagine aussi tous les avantages des modèles qu'il n'a pas retenus.",
          "Ainsi, même après avoir effectué un achat tout à fait convenable, sa satisfaction reste diminuée par le regret potentiel des autres possibilités.",
          "Pour retrouver une certaine sérénité, les chercheurs conseillent de fixer ses critères à l'avance et d'accepter une solution « suffisamment bonne » plutôt que de chercher la perfection."
        ],
        questions: [
          { skill: "Idée centrale & Nuance", prompt: "Quelle croyance Barry Schwartz remet-il en cause ?", options: ["L'idée qu'un très grand nombre d'options garantit toujours plus de bonheur", "L'idée que les achats en ligne sont plus rapides", "L'idée que le prix détermine la qualité", "L'idée que les consommateurs regrettent rarement leurs achats"], correct: 0, proofSentence: 1, explanation: "Au-delà d'un certain seuil, « l'abondance de choix produit l'effet inverse : elle génère de l'anxiété »." },
          { skill: "Analyse psychologique", prompt: "Pourquoi l'acheteur est-il moins satisfait après avoir choisi parmi trente modèles ?", options: ["Parce qu'il imagine les qualités des modèles qu'il a écartés", "Parce que les chaussures sont de mauvaise qualité", "Parce qu'il a dépensé trop d'argent", "Parce que le vendeur l'a pressé"], correct: 0, proofSentence: 2, explanation: "Il imagine « tous les avantages des modèles qu'il n'a pas retenus »." },
          { skill: "Pronoms et références", prompt: "Dans « les avantages des modèles qu'il n'a pas retenus », que remplace « qu' » ?", options: ["Les modèles de chaussures", "Les avantages", "Les consommateurs", "Les critères"], correct: 0, proofSentence: 2, explanation: "« qu' » est COD de « a retenus » (il n'a pas retenu ces modèles)." },
          { skill: "Recommandations", prompt: "Quelle méthode les chercheurs proposent-ils pour décider sereinement ?", options: ["Définir ses critères à l'avance et renoncer à l'idéal absolu", "Essayer obligatoirement tous les modèles disponibles", "Demander l'avis d'un expert avant chaque achat", "Attendre les soldes pour réduire les options"], correct: 0, proofSentence: 4, explanation: "« Fixer ses critères à l'avance et accepter une solution 'suffisamment bonne' plutôt que de chercher la perfection. »" },
          { skill: "Vocabulaire en contexte", prompt: "Que signifie « au-delà d'un certain seuil » ?", options: ["Une fois qu'une certaine limite est dépassée", "Avant d'entrer dans le magasin", "Uniquement pour les produits chers", "Sans aucune limite"], correct: 0, proofSentence: 1, explanation: "Un « seuil » est une limite ; « au-delà » signifie au-dessus de cette limite." }
        ]
      },
      {
        id: "L4_P3", level: 4, genre: "Histoire & Architecture", title: "Les passages couverts de Paris",
        glossary: [{ fr: "la boue", en: "mud" }, { fr: "une verrière", en: "glass skylight" }, { fr: "flâner", en: "to stroll" }, { fr: "subsister", en: "to remain" }],
        sentences: [
          "Au début du XIXe siècle, se promener dans les rues de Paris relevait souvent du parcours d'obstacles en raison de l'absence de trottoirs et de la boue omniprésente.",
          "Pour offrir à la bourgeoisie un espace propre et élégant où flâner, des investisseurs privés ont percé des galeries marchandes à travers les immeubles, coiffées de magnifiques verrières.",
          "Éclairés au gaz dès la tombée de la nuit, ces passages couverts abritaient des librairies, des salons de thé et des boutiques de luxe à l'abri des intempéries.",
          "Cependant, dès les années 1850, les grands travaux du baron Haussmann — qui a percé de larges boulevards aérés — et l'apparition des grands magasins ont entraîné leur déclin.",
          "Aujourd'hui, seule une vingtaine de ces galeries subsistent, offrant aux promeneurs une parenthèse hors du temps loin du vacarme automobile."
        ],
        questions: [
          { skill: "Cause et conséquence", prompt: "Pourquoi a-t-on construit ces galeries couvertes au début du XIXe siècle ?", options: ["Pour offrir un lieu propre et abrité loin de la boue des rues sans trottoirs", "Pour loger les ouvriers d'Haussmann", "Pour remplacer les grands magasins incendiés", "Pour faciliter le passage des calèches"], correct: 0, proofSentence: 1, explanation: "Les rues n'avaient pas de trottoirs et étaient pleines de boue ; les galeries offraient un espace propre et élégant." },
          { skill: "Innovations & Détails", prompt: "Comment ces passages étaient-ils éclairés le soir ?", options: ["Au gaz dès la tombée de la nuit", "À l'électricité moderne", "Par des bougies sur les tables", "Uniquement par la lune"], correct: 0, proofSentence: 2, explanation: "« Éclairés au gaz dès la tombée de la nuit... »" },
          { skill: "Facteurs historiques", prompt: "Quels deux événements ont provoqué le déclin des passages couverts ?", options: ["Les boulevards d'Haussmann et la naissance des grands magasins", "Le coût du gaz et la Première Guerre mondiale", "L'interdiction des librairies et la pollution", "La construction du métro souterrain"], correct: 0, proofSentence: 3, explanation: "« Les grands travaux du baron Haussmann... et l'apparition des grands magasins ont entraîné leur déclin. »" },
          { skill: "Pronoms et références", prompt: "Dans « ont entraîné leur déclin », à quoi « leur » renvoie-t-il ?", options: ["Aux passages couverts", "Aux grands magasins", "Aux boulevards", "Aux investisseurs"], correct: 0, proofSentence: 3, explanation: "« Leur déclin » = le déclin des passages couverts." },
          { skill: "Inférence & État actuel", prompt: "Que révèle la dernière phrase sur l'évolution du nombre de passages couverts ?", options: ["Que la majorité d'entre eux a disparu depuis le XIXe siècle", "Qu'ils sont plus nombreux qu'en 1850", "Qu'ils sont tous fermés au public", "Qu'ils ont été transformés en gares"], correct: 0, proofSentence: 4, explanation: "« Seule une vingtaine de ces galeries subsistent » indique que la plupart ont disparu." }
        ]
      },
      {
        id: "L4_P4", level: 4, genre: "Sciences & Sommeil", title: "Les bienfaits insoupçonnés de la micro-sieste",
        glossary: [{ fr: "la vigilance", en: "alertness" }, { fr: "l'inertie du sommeil", en: "sleep inertia / grogginess" }, { fr: "un cycle", en: "cycle" }, { fr: "accroître", en: "to increase" }],
        sentences: [
          "Souvent perçue à tort comme un signe de paresse dans les pays occidentaux, la sieste en milieu de journée fait pourtant l'objet d'un consensus scientifique solide.",
          "Les neuroscientifiques ont montré qu'un repos de dix à vingt minutes en début d'après-midi suffit à restaurer la vigilance, améliorer la mémoire de travail et réduire le stress.",
          "En revanche, dépasser trente minutes risque de plonger le cerveau dans une phase de sommeil profond, provoquant au réveil une sensation de lourdeur appelée « inertie du sommeil ».",
          "C'est pourquoi les spécialistes recommandent de programmer une alarme et de privilégier un environnement calme sans chercher à s'endormir profondément.",
          "Certaines entreprises innovantes aménagent désormais des salles de repos dédiées, ayant compris qu'un salarié reposé est nettement plus créatif et productif."
        ],
        questions: [
          { skill: "Durée & Conditions", prompt: "Quelle est la durée idéale d'une micro-sieste selon les neuroscientifiques ?", options: ["Entre dix et vingt minutes", "Entre quarante-cinq et soixante minutes", "Exactement deux heures", "Moins de deux minutes"], correct: 0, proofSentence: 1, explanation: "« Un repos de dix à vingt minutes en début d'après-midi suffit à restaurer la vigilance. »" },
          { skill: "Cause et conséquence", prompt: "Que se passe-t-il si l'on dort plus de trente minutes l'après-midi ?", options: ["On entre en sommeil profond et on se réveille groggy (« inertie du sommeil »)", "On améliore encore davantage sa mémoire de travail", "On n'arrive plus jamais à dormir la nuit suivante", "On réduit totalement son niveau de stress"], correct: 0, proofSentence: 2, explanation: "Dépasser trente minutes plonge dans le sommeil profond, provoquant « l'inertie du sommeil »." },
          { skill: "Recommandations", prompt: "Quel conseil pratique les spécialistes donnent-ils pour réussir sa micro-sieste ?", options: ["Mettre un réveil pour éviter de dormir trop longtemps", "Boire deux cafés juste après la sieste", "Éteindre son téléphone toute l'après-midi", "Dormir uniquement dans un lit complet"], correct: 0, proofSentence: 3, explanation: "Ils « recommandent de programmer une alarme »." },
          { skill: "Évolution culturelle", prompt: "Pourquoi certaines entreprises installent-elles des salles de repos ?", options: ["Parce qu'elles ont constaté que le repos augmente la créativité et l'efficacité", "Parce que la loi les oblige à le faire", "Pour remplacer les pauses déjeuner", "Pour réduire les salaires des employés"], correct: 0, proofSentence: 4, explanation: "« Ayant compris qu'un salarié reposé est nettement plus créatif et productif. »" },
          { skill: "Vocabulaire en contexte", prompt: "Que signifie l'expression « à tort » dans la première phrase ?", options: ["De manière injustifiée, par erreur", "Avec raison", "Uniquement le week-end", "De façon officielle"], correct: 0, proofSentence: 0, explanation: "« Perçue à tort » signifie jugée faussement, à mauvais escient." }
        ]
      },
      {
        id: "L4_P5", level: 4, genre: "Société & Langue", title: "Pourquoi le français emprunte-t-il des mots à l'anglais ?",
        glossary: [{ fr: "un emprunt", en: "loanword" }, { fr: "l'Académie française", en: "French Academy" }, { fr: "un anglicisme", en: "anglicism" }, { fr: "s'enrichir", en: "to enrich itself" }],
        sentences: [
          "L'arrivée massive de termes anglais comme « podcast », « streaming » ou « week-end » suscite régulièrement des débats passionnés sur la préservation de la langue française.",
          "Si certaines institutions comme l'Académie française proposent des équivalents officiels — tel que « diffusion en flux » pour streaming —, l'usage quotidien tranche souvent en faveur du mot le plus court.",
          "Les linguistes rappellent toutefois que le français a toujours évolué en absorbant des mots étrangers, qu'ils viennent de l'italien à la Renaissance, de l'arabe ou du persan.",
          "Paradoxalement, la langue anglaise elle-même doit près d'un tiers de son vocabulaire au français ancien, hérité de la conquête normande de 1066.",
          "Plutôt qu'un signe d'appauvrissement, ces échanges lexicaux témoignent donc de la vitalité d'une langue vivante qui s'adapte aux réalités techniques de son époque."
        ],
        questions: [
          { skill: "Analyse comportementale", prompt: "Pourquoi les francophones préfèrent-ils souvent le mot anglais à l'équivalent officiel ?", options: ["Parce que le terme anglais est généralement plus court et pratique", "Parce qu'ils ignorent l'existence de l'Académie française", "Parce que les mots français sont interdits sur Internet", "Parce que le gouvernement encourage les anglicismes"], correct: 0, proofSentence: 1, explanation: "« L'usage quotidien tranche souvent en faveur du mot le plus court. »" },
          { skill: "Perspective historique", prompt: "Quel fait historique montre que l'influence linguistique est réciproque entre le français et l'anglais ?", options: ["Environ un tiers du vocabulaire anglais provient du français ancien", "L'Académie française a été fondée à Londres en 1066", "L'anglais n'a jamais emprunté de mots aux langues latines", "Le français de la Renaissance venait uniquement d'Angleterre"], correct: 0, proofSentence: 3, explanation: "L'anglais « doit près d'un tiers de son vocabulaire au français ancien, hérité de la conquête normande de 1066 »." },
          { skill: "Pronoms et références", prompt: "Dans « qu'ils viennent de l'italien... », à quoi « ils » fait-il référence ?", options: ["Aux mots étrangers absorbés par le français", "Aux linguistes", "Aux débats passionnés", "Aux termes anglais"], correct: 0, proofSentence: 2, explanation: "« En absorbant des mots étrangers, qu'ils [= ces mots étrangers] viennent de l'italien... »" },
          { skill: "Position des linguistes", prompt: "Comment les linguistes interprètent-ils l'intégration de nouveaux mots étrangers ?", options: ["Comme la preuve qu'une langue est vivante et s'adapte à son temps", "Comme le début de la disparition complète du français", "Comme une erreur grammaticale qu'il faut punir", "Comme un phénomène apparu uniquement au XXIe siècle"], correct: 0, proofSentence: 4, explanation: "« Ces échanges lexicaux témoignent donc de la vitalité d'une langue vivante. »" },
          { skill: "Détails précis", prompt: "Quel équivalent officiel est cité pour remplacer « streaming » ?", options: ["Diffusion en flux", "Écoute rapide", "Téléchargement direct", "Radio numérique"], correct: 0, proofSentence: 1, explanation: "« Tel que 'diffusion en flux' pour streaming. »" }
        ]
      },
      {
        id: "L4_P6", level: 4, genre: "Arts & Musique", title: "L'acoustique mystérieuse des théâtres antiques",
        glossary: [{ fr: "un gradin", en: "tiered stone seat" }, { fr: "un murmure", en: "whisper" }, { fr: "le calcaire", en: "limestone" }, { fr: "étouffer", en: "to muffle" }],
        sentences: [
          "Dans le célèbre théâtre antique d'Épidaure, construit au IVe siècle avant notre ère, un spectateur assis au tout dernier rang peut entendre distinctement le bruit d'une pièce de monnaie tombant sur la scène, à soixante mètres de distance.",
          "Pendant des siècles, les architectes ont attribué cette prouesse acoustique uniquement à la forme semi-circulaire des gradins et à l'orientation du vent.",
          "Cependant, des physiciens ont découvert récemment que la clé du mystère résidait dans la structure même des sièges en pierre calcaire.",
          "Les rangées de gradins agissent en réalité comme un filtre acoustique naturel : elles étouffent les sons graves de basse fréquence — comme le murmure de la foule ou le bruissement des feuilles — tout en amplifiant les fréquences aiguës de la voix humaine.",
          "Cette ingénierie intuitive démontre que les bâtisseurs de l'Antiquité maîtrisaient empiriquement des lois physiques complexes bien avant leur formalisation mathématique."
        ],
        questions: [
          { skill: "Découverte scientifique", prompt: "Quelle explication récente les physiciens ont-ils trouvée pour l'acoustique d'Épidaure ?", options: ["Les gradins en calcaire filtrent les bruits graves et amplifient la voix", "Des tuyaux cachés sous la scène transportent le son", "Le vent souffle toujours de la scène vers les gradins", "Les acteurs utilisaient des masques métalliques"], correct: 0, proofSentence: 3, explanation: "Les rangées « étouffent les sons graves... tout en amplifiant les fréquences aiguës de la voix humaine »." },
          { skill: "Anciennes hypothèses", prompt: "À quoi attribuait-on autrefois cette qualité sonore exceptionnelle ?", options: ["Seulement à la géométrie en demi-cercle et au vent", "À la composition chimique du calcaire", "À l'absence totale de spectateurs", "À des microphones dissimulés"], correct: 0, proofSentence: 1, explanation: "On l'attribuait « uniquement à la forme semi-circulaire des gradins et à l'orientation du vent »." },
          { skill: "Détails précis", prompt: "Quelle distance sépare la scène du dernier rang d'Épidaure ?", options: ["Soixante mètres", "Quatre cents mètres", "Quinze mètres", "Deux cents mètres"], correct: 0, proofSentence: 0, explanation: "« À soixante mètres de distance. »" },
          { skill: "Pronoms et références", prompt: "Dans « bien avant leur formalisation mathématique », à quoi « leur » renvoie-t-il ?", options: ["Aux lois physiques complexes", "Aux bâtisseurs de l'Antiquité", "Aux sièges en pierre", "Aux fréquences aiguës"], correct: 0, proofSentence: 4, explanation: "« Maîtrisaient empiriquement des lois physiques complexes bien avant leur [= de ces lois] formalisation. »" },
          { skill: "Inférence", prompt: "Que signifie le fait que les bâtisseurs maîtrisaient ces lois « empiriquement » ?", options: ["Par l'observation et l'expérience pratique plutôt que par des équations", "Grâce à des ordinateurs antiques", "Uniquement par pur hasard sans jamais tester", "En copiant des plans modernes"], correct: 0, proofSentence: 4, explanation: "« Empiriquement » s'oppose ici à la « formalisation mathématique » : ils ont réussi par l'expérience concrète." }
        ]
      },

      // ==================== LEVEL 5 (B2) — 6 PASSAGES ====================
      {
        id: "L5_P1", level: 5, genre: "Essai & Technologie", title: "L'illusion de l'objectivité algorithmique",
        glossary: [],
        sentences: [
          "On prête volontiers aux algorithmes de recommandation une neutralité mathématique qui les affranchirait des préjugés humains.",
          "Or, cette prétendue objectivité relève largement du mythe : tout modèle informatique est conçu par des ingénieurs qui définissent, consciemment ou non, ce qui mérite d'être mis en avant.",
          "Plus fondamentalement, ces systèmes s'entraînent sur des données historiques qui reflètent déjà les biais sociaux, culturels et économiques de notre société.",
          "En maximisant le temps d'attention des utilisateurs, les plateformes tendent ainsi à enfermer chacun dans une « bulle de filtres », où seules les opinions conformes à ses goûts antérieurs lui sont présentées.",
          "Il importe donc que les citoyens développent une véritable littératie numérique, non pour rejeter ces outils en bloc, mais pour garder un regard critique sur la manière dont l'information est hiérarchisée."
        ],
        questions: [
          { skill: "Thèse de l'auteur", prompt: "Pourquoi l'auteur qualifie-t-il la neutralité des algorithmes de « mythe » ?", options: [
            "Parce qu'ils intègrent les choix de leurs concepteurs et reproduisent les biais des données passées",
            "Parce que les ordinateurs commettent souvent des erreurs de calcul aléatoires",
            "Parce que les utilisateurs modifient volontairement le code source",
            "Parce que les données historiques sont effacées chaque année"
          ], correct: 0, proofSentence: 2, explanation: "Les ingénieurs définissent les priorités et les données reflètent déjà les biais existants." },
          { skill: "Mécanisme & Conséquence", prompt: "Quel est l'effet direct de la maximisation du temps d'attention ?", options: [
            "La réduction de la diversité des opinions auxquelles l'utilisateur est exposé",
            "La hausse du coût des abonnements numériques",
            "La disparition des contenus culturels",
            "L'obligation de vérifier chaque source"
          ], correct: 0, proofSentence: 3, explanation: "La bulle de filtres fait que « seules les opinions conformes à ses goûts antérieurs lui sont présentées »." },
          { skill: "Nuance & Positionnement", prompt: "Quelle attitude l'auteur préconise-t-il face aux algorithmes ?", options: [
            "Une approche lucide et critique sans tomber dans le rejet total",
            "L'abandon immédiat de toutes les plateformes numériques",
            "Une confiance aveugle dans l'intelligence artificielle",
            "L'interdiction légale des données historiques"
          ], correct: 0, proofSentence: 4, explanation: "« Non pour rejeter ces outils en bloc, mais pour garder un regard critique. »" },
          { skill: "Pronoms et références", prompt: "Dans « qui les affranchirait des préjugés », que remplace « les » ?", options: ["Les algorithmes de recommandation", "Les préjugés humains", "Les ingénieurs", "Les utilisateurs"], correct: 0, proofSentence: 0, explanation: "« les » reprend « aux algorithmes de recommandation »." },
          { skill: "Vocabulaire & Grammaire", prompt: "Pourquoi l'auteur emploie-t-il le conditionnel « affranchirait » dans la première phrase ?", options: [
            "Pour marquer une distance critique envers une croyance qu'il juge erronée",
            "Pour exprimer un souhait personnel pour l'avenir",
            "Pour décrire un fait historique prouvé",
            "Pour formuler une politesse"
          ], correct: 0, proofSentence: 0, explanation: "Le conditionnel exprime ici une affirmation non assumée, réfutée dès la phrase suivante (« Or, cette prétendue objectivité... »)." }
        ]
      },
      {
        id: "L5_P2", level: 5, genre: "Littérature & Critique", title: "La renaissance du roman épistolaire",
        glossary: [],
        sentences: [
          "Longtemps considéré comme un genre désuet hérité du XVIIIe siècle, le roman épistolaire connaît aujourd'hui un regain d'intérêt remarquable sous des formes profondément renouvelées.",
          "À l'ère de la messagerie instantanée, les échanges de lettres manuscrites ont cédé la place aux courriels, aux textos ou même aux fils de discussion sur les réseaux sociaux.",
          "Ce dispositif narratif séduit les écrivains contemporains car il permet de fragmenter le récit tout en dévoilant la subjectivité brute de chaque personnage sans l'intervention d'un narrateur omniscient.",
          "Néanmoins, la brièveté inhérente aux communications numériques impose un défi stylistique majeur : comment suggérer la profondeur psychologique en quelques lignes seulement ?",
          "Les auteurs les plus habiles y parviennent en jouant sur les non-dits, les délais de réponse et les décalages entre ce qu'un protagoniste écrit et ce qu'il dissimule."
        ],
        questions: [
          { skill: "Analyse littéraire", prompt: "Pourquoi les écrivains contemporains apprécient-ils la forme épistolaire ?", options: [
            "Elle révèle directement la pensée des personnages sans narrateur omniscient",
            "Elle permet d'écrire des romans plus longs qu'au XVIIIe siècle",
            "Elle évite de créer plusieurs protagonistes",
            "Elle facilite la traduction automatique"
          ], correct: 0, proofSentence: 2, explanation: "Elle dévoile « la subjectivité brute de chaque personnage sans l'intervention d'un narrateur omniscient »." },
          { skill: "Contraintes stylistiques", prompt: "Quelle difficulté les formats numériques (SMS, courriels) posent-ils aux romanciers ?", options: [
            "Suggérer la complexité psychologique malgré la concision des messages",
            "Traduire les abréviations en langue soutenue",
            "Convaincre les lecteurs d'abandonner les lettres papier",
            "Corriger les fautes d'orthographe des personnages"
          ], correct: 0, proofSentence: 3, explanation: "« Comment suggérer la profondeur psychologique en quelques lignes seulement ? »" },
          { skill: "Procédés narratifs", prompt: "Comment les meilleurs auteurs surmontent-ils la brièveté des textos ?", options: [
            "En exploitant les non-dits, l'attente entre deux messages et ce qui est caché",
            "En ajoutant de longues notes de bas de page",
            "En insérant des chapitres classiques entre chaque SMS",
            "En limitant l'intrigue à des faits divers"
          ], correct: 0, proofSentence: 4, explanation: "Ils jouent « sur les non-dits, les délais de réponse et les décalages entre ce qu'un protagoniste écrit et ce qu'il dissimule »." },
          { skill: "Pronoms et références", prompt: "Dans « Les auteurs les plus habiles y parviennent », que remplace « y » ?", options: [
            "À suggérer la profondeur psychologique malgré la brièveté",
            "Aux réseaux sociaux",
            "Au XVIIIe siècle",
            "Aux lettres manuscrites"
          ], correct: 0, proofSentence: 4, explanation: "« Parvenir à relever ce défi stylistique » se pronominalise par « y »." },
          { skill: "Vocabulaire en contexte", prompt: "Que signifie l'adjectif « désuet » dans la première phrase ?", options: ["Démodé, passé de mode", "Scandaleux", "Très populaire", "Indispensable"], correct: 0, proofSentence: 0, explanation: "« Désuet » signifie archaïque, qui n'est plus en usage." }
        ]
      },
      {
        id: "L5_P3", level: 5, genre: "Urbanisme & Sociologie", title: "La ville du quart d'heure : utopie ou réalité ?",
        glossary: [],
        sentences: [
          "Popularisé récemment par des urbanistes européens, le concept de « ville du quart d'heure » vise à réorganiser l'espace urbain afin que chaque habitant puisse accéder à ses besoins essentiels en moins de quinze minutes à pied ou à vélo.",
          "Cette approche rompt avec l'urbanisme fonctionnel du XXe siècle, qui séparait strictement les zones résidentielles des quartiers d'affaires et des centres commerciaux, imposant ainsi de longues migrations pendulaires.",
          "Bien que séduisante sur le plan environnemental, cette vision suscite néanmoins des réserves chez certains sociologues.",
          "Ces derniers redoutent que le repli sur le quartier de proximité ne renforce involontairement la ségrégation sociale, les quartiers aisés bénéficiant déjà d'équipements culturels et médicaux bien plus denses que les zones périphériques.",
          "Pour que ce modèle tienne ses promesses, il faudrait donc l'accompagner d'investissements massifs dans les territoires les moins favorisés, faute de quoi il risquerait d'accentuer les inégalités existantes."
        ],
        questions: [
          { skill: "Opposition conceptuelle", prompt: "En quoi la ville du quart d'heure rompt-elle avec l'urbanisme du XXe siècle ?", options: [
            "Elle rapproche logements, emplois et services au lieu de les isoler par zones",
            "Elle privilégie les autoroutes urbaines",
            "Elle encourage les déménagements fréquents",
            "Elle supprime les transports en commun"
          ], correct: 0, proofSentence: 1, explanation: "Elle rompt avec la séparation stricte entre zones résidentielles, quartiers d'affaires et commerces." },
          { skill: "Nuance & Critique", prompt: "Quelle crainte les sociologues expriment-ils à propos de ce modèle ?", options: [
            "Qu'il aggrave la ségrégation entre quartiers riches bien équipés et périphéries",
            "Qu'il fasse baisser la fréquentation des musées",
            "Qu'il rende le vélo dangereux",
            "Qu'il augmente le temps de trajet quotidien"
          ], correct: 0, proofSentence: 3, explanation: "Ils redoutent que cela « ne renforce involontairement la ségrégation sociale »." },
          { skill: "Condition de réussite", prompt: "À quelle condition ce modèle peut-il tenir ses promesses selon l'auteur ?", options: [
            "En investissant massivement dans les quartiers moins favorisés",
            "En interdisant les bureaux dans le centre-ville",
            "En imposant le télétravail à tous",
            "En taxant les piétons"
          ], correct: 0, proofSentence: 4, explanation: "Il faudrait « l'accompagner d'investissements massifs dans les territoires les moins favorisés »." },
          { skill: "Vocabulaire en contexte", prompt: "Que désignent les « migrations pendulaires » ?", options: [
            "Les trajets quotidiens aller-retour entre le domicile et le travail",
            "Les déménagements saisonniers",
            "L'immigration internationale",
            "Les départs en vacances"
          ], correct: 0, proofSentence: 1, explanation: "Les « migrations pendulaires » sont les déplacements quotidiens domicile-travail." },
          { skill: "Pronoms et références", prompt: "Dans « faute de quoi il risquerait d'accentuer... », que reprend « il » ?", options: ["Ce modèle urbain", "Le territoire favorisé", "L'investissement", "Le sociologue"], correct: 0, proofSentence: 4, explanation: "« Il » reprend « ce modèle » mentionné au début de la phrase." }
        ]
      },
      {
        id: "L5_P4", level: 5, genre: "Économie & Travail", title: "La semaine de quatre jours à l'épreuve des faits",
        glossary: [],
        sentences: [
          "Longtemps cantonnée au rang de revendication utopique, la réduction du temps de travail hebdomadaire à quatre jours sans perte de salaire a fait l'objet d'expérimentations grandeur nature au Royaume-Uni, en Islande et en France.",
          "Les bilans publiés à l'issue de ces essais révèlent des résultats contre-intuitifs : loin de chuter, la productivité globale s'est maintenue, voire légèrement accrue dans la majorité des entreprises participantes.",
          "Ce gain d'efficacité s'explique notamment par la suppression des réunions superflues, une baisse notable de l'absentéisme et un engagement accru de salariés mieux reposés.",
          "Toutefois, les économistes soulignent que ce dispositif reste difficilement transposable aux secteurs en tension qui exigent une présence continue, tels que les hôpitaux ou la restauration.",
          "Sa généralisation supposerait dès lors une réorganisation profonde des effectifs plutôt qu'une simple compression uniforme des horaires."
        ],
        questions: [
          { skill: "Résultats empiriques", prompt: "Quel résultat surprenant les expérimentations de la semaine de 4 jours ont-elles montré ?", options: [
            "La productivité est restée stable ou a même progressé malgré la baisse d'heures",
            "Les salaires ont dû être réduits de vingt pour cent",
            "L'absentéisme a fortement augmenté",
            "Toutes les entreprises ont abandonné l'essai après un mois"
          ], correct: 0, proofSentence: 1, explanation: "« Loin de chuter, la productivité globale s'est maintenue, voire légèrement accrue. »" },
          { skill: "Cause et conséquence", prompt: "Comment s'explique le maintien de l'efficacité des salariés ?", options: [
            "Par la réduction des réunions inutiles et un meilleur repos des équipes",
            "Par le doublement du temps de travail quotidien",
            "Par l'embauche immédiate de deux fois plus de personnel",
            "Par la suppression des congés payés"
          ], correct: 0, proofSentence: 2, explanation: "Par « la suppression des réunions superflues, une baisse notable de l'absentéisme et un engagement accru »." },
          { skill: "Limites & Nuance", prompt: "Pourquoi ce modèle ne peut-il pas s'appliquer facilement à tous les métiers ?", options: [
            "Certains secteurs comme la santé exigent une continuité de service permanente",
            "Les employés des hôpitaux refusent d'avoir un jour de repos supplémentaire",
            "La loi interdit la semaine de quatre jours dans la restauration",
            "Le coût de l'électricité augmente le vendredi"
          ], correct: 0, proofSentence: 3, explanation: "Il est difficilement transposable aux « secteurs en tension qui exigent une présence continue, tels que les hôpitaux »." },
          { skill: "Condition de généralisation", prompt: "Qu'exigerait l'extension de ce modèle à plus grande échelle selon la conclusion ?", options: [
            "Une refonte en profondeur de l'organisation des équipes",
            "Une simple réduction automatique des horaires partout",
            "La fermeture des hôpitaux le vendredi",
            "La baisse des salaires dans le secteur privé"
          ], correct: 0, proofSentence: 4, explanation: "Elle « supposerait dès lors une réorganisation profonde des effectifs plutôt qu'une simple compression uniforme »." },
          { skill: "Vocabulaire en contexte", prompt: "Que signifie « cantonnée au rang de revendication utopique » ?", options: [
            "Limitée au statut d'idée jugée irréalisable",
            "Appliquée obligatoirement dans toutes les usines",
            "Interdite par les syndicats",
            "Financée par les banques"
          ], correct: 0, proofSentence: 0, explanation: "« Cantonnée » = enfermée/limitée ; « utopique » = irréalisable." }
        ]
      },
      {
        id: "L5_P5", level: 5, genre: "Histoire & Médias", title: "La naissance de la photographie et la crise de la peinture",
        glossary: [],
        sentences: [
          "Lorsque Louis Daguerre dévoile officiellement le daguerréotype à Paris en 1839, le peintre Paul Delaroche se serait exclamé : « À partir d'aujourd'hui, la peinture est morte ! »",
          "Cette réaction dramatique traduisait l'angoisse de nombreux artistes académiques face à une machine capable de reproduire le réel avec une précision mécanique inégalée en quelques minutes.",
          "De fait, les portraitistes miniatures ont rapidement vu leur clientèle se tourner vers les studios photographiques, beaucoup plus abordables.",
          "Pourtant, loin d'anéantir la peinture, l'invention de la photographie l'a libérée de sa fonction traditionnelle d'imitation fidèle du monde visible.",
          "Affranchis de cette contrainte documentaire, les peintres ont alors pu explorer la lumière fugitive, l'émotion pure et l'abstraction, ouvrant ainsi la voie à l'impressionnisme et à l'art moderne."
        ],
        questions: [
          { skill: "Cause et conséquence", prompt: "Pourquoi l'invention du daguerréotype a-t-elle inquiété les peintres en 1839 ?", options: [
            "Parce qu'elle reproduisait la réalité plus vite et plus fidèlement que le pinceau",
            "Parce que le gouvernement a interdit la vente de peinture à l'huile",
            "Parce que la photographie était beaucoup plus chère que la peinture",
            "Parce que Louis Daguerre a fermé l'Académie des Beaux-Arts"
          ], correct: 0, proofSentence: 1, explanation: "Elle était « capable de reproduire le réel avec une précision mécanique inégalée en quelques minutes »." },
          { skill: "Impact économique", prompt: "Quelle catégorie d'artistes a subi immédiatement la concurrence de la photographie ?", options: ["Les peintres de portraits miniatures", "Les sculpteurs sur marbre", "Les architectes de monuments", "Les peintres abstraits"], correct: 0, proofSentence: 2, explanation: "« Les portraitistes miniatures ont rapidement vu leur clientèle se tourner vers les studios photographiques. »" },
          { skill: "Paradoxe historique", prompt: "Comment la photographie a-t-elle finalement stimulé l'évolution de la peinture ?", options: [
            "En la déchargeant de l'obligation de copier exactement la réalité",
            "En fournissant des produits chimiques pour fabriquer de nouvelles couleurs",
            "En obligeant les peintres à travailler uniquement la nuit",
            "En supprimant les expositions publiques"
          ], correct: 0, proofSentence: 3, explanation: "Elle « l'a libérée de sa fonction traditionnelle d'imitation fidèle du monde visible »." },
          { skill: "Pronoms et références", prompt: "Dans « loin d'anéantir la peinture, l'invention... l'a libérée », que remplace « l' » ?", options: ["La peinture", "La photographie", "La clientèle", "L'angoisse"], correct: 0, proofSentence: 3, explanation: "« l' » reprend « la peinture » mentionnée juste avant." },
          { skill: "Grammaire & Nuance", prompt: "Pourquoi l'auteur écrit-il « se serait exclamé » au conditionnel passé ?", options: [
            "Parce que l'authenticité historique de cette citation célèbre n'est pas certaine",
            "Parce que Paul Delaroche n'a jamais existé",
            "Parce que l'événement aura lieu dans le futur",
            "Parce que le peintre parlait en anglais"
          ], correct: 0, proofSentence: 0, explanation: "Le conditionnel passé indique une information rapportée dont l'exactitude historique reste incertaine." }
        ]
      },
      {
        id: "L5_P6", level: 5, genre: "Psychologie & Numérique", title: "La lecture sur écran face au livre papier",
        glossary: [],
        sentences: [
          "Si les liseuses électroniques et les tablettes offrent un confort indéniable en permettant de transporter une bibliothèque entière dans un sac, les recherches en sciences cognitives nuancent l'idée d'une équivalence parfaite avec le papier.",
          "Plusieurs études comparatives révèlent en effet que la compréhension globale et la mémorisation des détails complexes demeurent sensiblement supérieures sur support imprimé, en particulier pour les textes longs.",
          "Ce phénomène tiendrait au fait que le livre physique offre des repères spatiaux et tactiles stables — l'épaisseur des pages déjà lues, la position d'un paragraphe en haut à gauche — qui aident le cerveau à construire une carte mentale du récit.",
          "À l'inverse, le défilement continu sur écran prive le lecteur de cette géographie matérielle et favorise une lecture plus rapide, mais souvent plus superficielle.",
          "Plutôt que d'opposer stérilement les deux supports, les pédagogues suggèrent donc de réserver le numérique à la recherche documentaire et de privilégier le papier pour l'étude approfondie."
        ],
        questions: [
          { skill: "Résultats scientifiques", prompt: "Dans quel cas le livre papier montre-t-il un avantage cognitif net sur l'écran ?", options: [
            "Pour retenir les détails complexes et comprendre en profondeur les textes longs",
            "Pour chercher rapidement un mot-clé dans une encyclopédie",
            "Pour lire dans l'obscurité sans lampe",
            "Pour transporter cinquante livres en voyage"
          ], correct: 0, proofSentence: 1, explanation: "« La compréhension globale et la mémorisation des détails complexes demeurent sensiblement supérieures sur support imprimé. »" },
          { skill: "Mécanisme cognitif", prompt: "Comment le livre physique aide-t-il le cerveau à mémoriser un texte ?", options: [
            "Grâce à des repères tactiles et visuels fixes qui forment une carte mentale",
            "Grâce à une taille de caractères toujours plus grande",
            "Parce que l'encre sur papier stimule davantage la vue",
            "Parce qu'il est impossible de sauter des pages"
          ], correct: 0, proofSentence: 2, explanation: "Il « offre des repères spatiaux et tactiles stables... qui aident le cerveau à construire une carte mentale »." },
          { skill: "Effet du défilement", prompt: "Quel travers le défilement continu (« scrolling ») sur écran encourage-t-il ?", options: [
            "Un survol plus rapide mais moins approfondi du contenu",
            "Une lenteur excessive qui empêche de finir le livre",
            "L'oubli immédiat de la langue maternelle",
            "Une meilleure localisation des paragraphes"
          ], correct: 0, proofSentence: 3, explanation: "Il « favorise une lecture plus rapide, mais souvent plus superficielle »." },
          { skill: "Recommandation pédagogique", prompt: "Quelle répartition d'usage les pédagogues conseillent-ils ?", options: [
            "Utiliser l'écran pour la consultation rapide et le papier pour l'étude sérieuse",
            "Bannir totalement les tablettes des écoles et universités",
            "Imprimer tous les sites Internet avant de les lire",
            "Lire uniquement des romans sur téléphone"
          ], correct: 0, proofSentence: 4, explanation: "« Réserver le numérique à la recherche documentaire et privilégier le papier pour l'étude approfondie. »" },
          { skill: "Grammaire & Nuance", prompt: "Quelle nuance exprime le conditionnel « tiendrait » dans la troisième phrase ?", options: [
            "Une explication scientifique plausible mais présentée avec prudence",
            "Une certitude mathématique absolue",
            "Un regret du passé",
            "Une condition impossible"
          ], correct: 0, proofSentence: 2, explanation: "« Ce phénomène tiendrait au fait que... » présente l'hypothèse explicative des chercheurs." }
        ]
      },

      // ==================== LEVEL 6 (C1) — 6 PASSAGES ====================
      {
        id: "L6_P1", level: 6, genre: "Philosophie & Esthétique", title: "L'éloge de l'imperfection dans l'artisanat",
        glossary: [],
        sentences: [
          "La standardisation industrielle nous a accoutumés à une perfection formelle si lisse qu'elle en devient presque désincarnée, effaçant toute trace du geste humain qui a présidé à la fabrication de l'objet.",
          "À rebours de cette uniformité clinique, l'esthétique japonaise du wabi-sabi invite à discerner une beauté singulière dans l'asymétrie, la patine du temps et la fêlure assumée.",
          "Loin de constituer un défaut rédhibitoire, l'irrégularité d'une céramique façonnée à la main atteste la singularité d'une rencontre entre la matière brute et la sensibilité de l'artisan.",
          "En cela, l'objet imparfait oppose une résistance silencieuse à l'obsolescence programmée : parce qu'il porte une histoire unique, il suscite un attachement affectif qui dissuade de le remplacer à la moindre usure.",
          "Apprivoiser l'imperfection revient ainsi à réhabiliter le temps long face à la frénésie de l'éphémère."
        ],
        questions: [
          { skill: "Synthèse & Opposition", prompt: "Que reproche implicitement l'auteur aux objets industriels standardisés ?", options: [
            "Leur uniformité froide qui efface toute trace de sensibilité humaine",
            "Leur fragilité face aux chocs quotidiens",
            "Leur coût de production trop élevé",
            "Leur incapacité à s'adapter aux intérieurs modernes"
          ], correct: 0, proofSentence: 0, explanation: "La perfection industrielle est « désincarnée, effaçant toute trace du geste humain »." },
          { skill: "Inférence & Valeur", prompt: "Pourquoi un objet artisanal résiste-t-il mieux à la culture du jetable ?", options: [
            "Son unicité crée un lien émotionnel qui incite à le conserver durablement",
            "Les matériaux artisanaux sont techniquement indestructibles",
            "Les artisans réparent gratuitement tous leurs objets à vie",
            "Les objets imparfaits n'ont aucune valeur de revente"
          ], correct: 0, proofSentence: 3, explanation: "« Il suscite un attachement affectif qui dissuade de le remplacer à la moindre usure. »" },
          { skill: "Vocabulaire soutenu", prompt: "Que signifie l'adjectif « rédhibitoire » dans la troisième phrase ?", options: [
            "Qui constitue un obstacle suffisant pour entraîner le rejet définitif",
            "Qui est purement décoratif",
            "Qui résulte d'une maladresse involontaire",
            "Qui augmente la valeur financière"
          ], correct: 0, proofSentence: 2, explanation: "Un défaut « rédhibitoire » est un défaut grave justifiant le rejet." },
          { skill: "Connecteurs logiques", prompt: "Quelle relation logique la locution « À rebours de » introduit-elle ?", options: [
            "Une opposition directe, à contre-courant de ce qui précède",
            "Une conséquence chronologique inévitable",
            "Une illustration chiffrée",
            "Une concession suivie d'un accord"
          ], correct: 0, proofSentence: 1, explanation: "« À rebours de » signifie à l'inverse de, à contre-courant de." },
          { skill: "Portée philosophique", prompt: "Quelle conclusion générale l'auteur tire-t-il de cette réflexion ?", options: [
            "Valoriser l'imperfection permet de réhabiliter la durée face au jetable",
            "L'industrie doit abandonner toute production en série",
            "Seule la céramique japonaise possède une valeur esthétique",
            "Le temps détruit toute forme de beauté"
          ], correct: 0, proofSentence: 4, explanation: "« Apprivoiser l'imperfection revient ainsi à réhabiliter le temps long face à la frénésie de l'éphémère. »" }
        ]
      },
      {
        id: "L6_P2", level: 6, genre: "Épistémologie & Sciences", title: "La sérendipité dans la recherche scientifique",
        glossary: [],
        sentences: [
          "L'histoire des sciences regorge de découvertes majeures — de la pénicilline au rayonnement fossile — qui doivent autant au hasard qu'à la rigueur protocolaire.",
          "Toutefois, réduire la sérendipité à un simple coup de chance reviendrait à méconnaître la préparation intellectuelle qu'elle exige : comme le soulignait Louis Pasteur, « le hasard ne favorise que les esprits préparés ».",
          "Pour qu'une anomalie expérimentale se mue en percée théorique, encore faut-il que le chercheur accepte de suspendre ses certitudes et de dévier de son hypothèse initiale.",
          "Or, les modes actuels de financement de la recherche, fondés sur des projets calibrés à court terme et des résultats prévisibles, tendent précisément à marginaliser ces pas de côté féconds.",
          "Sanctuariser une part de recherche fondamentale affranchie d'objectifs immédiats demeure dès lors la condition sine qua non de l'innovation véritable."
        ],
        questions: [
          { skill: "Nuance conceptuelle", prompt: "Pourquoi est-il erroné de réduire la sérendipité à de la pure chance ?", options: [
            "Parce qu'elle exige une solide préparation scientifique pour interpréter l'imprévu",
            "Parce que toutes les découvertes sont planifiées à l'avance",
            "Parce que les anomalies n'arrivent que dans les grands laboratoires",
            "Parce que Pasteur a nié l'existence du hasard"
          ], correct: 0, proofSentence: 1, explanation: "Elle exige une « préparation intellectuelle » : « le hasard ne favorise que les esprits préparés »." },
          { skill: "Attitude du chercheur", prompt: "Quelle posture mentale permet de transformer une anomalie en découverte ?", options: [
            "Accepter de remettre en question ses certitudes et explorer une piste imprévue",
            "Répéter obstinément le même protocole sans rien changer",
            "Publier immédiatement les données brutes sans analyse",
            "Refuser toute collaboration interdisciplinaire"
          ], correct: 0, proofSentence: 2, explanation: "Il faut que le chercheur « accepte de suspendre ses certitudes et de dévier de son hypothèse initiale »." },
          { skill: "Critique institutionnelle", prompt: "Quel reproche l'auteur adresse-t-il au financement scientifique contemporain ?", options: [
            "Il décourage l'exploration imprévue en exigeant des résultats rapides et planifiés",
            "Il finance uniquement la recherche fondamentale sans application",
            "Il privilégie les découvertes purement accidentelles",
            "Il empêche la citation des travaux anciens"
          ], correct: 0, proofSentence: 3, explanation: "Les projets « calibrés à court terme et des résultats prévisibles, tendent précisément à marginaliser ces pas de côté féconds »." },
          { skill: "Vocabulaire en contexte", prompt: "Que désigne la métaphore « ces pas de côté féconds » ?", options: [
            "Les changements d'orientation imprévus qui aboutissent à des découvertes",
            "Les erreurs administratives",
            "Les mutations de chercheurs entre universités",
            "Les pauses professionnelles"
          ], correct: 0, proofSentence: 3, explanation: "Un « pas de côté » signifie s'écarter du chemin tracé, avec un résultat productif (« fécond »)." },
          { skill: "Structure argumentative", prompt: "Quelle fonction joue la conjonction « Or » au début de la quatrième phrase ?", options: [
            "Introduire une réalité actuelle qui contredit l'exigence énoncée juste avant",
            "Donner un exemple historique confirmant Pasteur",
            "Conclure l'argumentation par une solution pratique",
            "Exprimer une synonymie"
          ], correct: 0, proofSentence: 3, explanation: "« Or » marque une tension argumentative entre la nécessité de dévier et la rigidité des financements actuels." }
        ]
      },
      {
        id: "L6_P3", level: 6, genre: "Linguistique & Anthropologie", title: "Ce que la disparition des langues fait perdre à l'humanité",
        glossary: [],
        sentences: [
          "Selon les estimations de l'UNESCO, près de la moitié des sept mille langues parlées aujourd'hui sur la planète pourraient s'éteindre d'ici la fin du siècle.",
          "Au-delà de la perte d'un simple vecteur de communication, chaque idiome qui s'efface emporte avec lui une architecture cognitive singulière, une manière irréductible de découper et d'interpréter le réel.",
          "Ainsi, certaines langues autochtones encodent l'orientation spatiale non pas en fonction du corps du locuteur — gauche ou droite — mais selon les points cardinaux absolus, dotant leurs locuteurs d'un sens de l'orientation hors du commun.",
          "D'autres recèlent des taxinomies botaniques et pharmacologiques élaborées au fil de millénaires d'observation intime des écosystèmes locaux, bien avant l'avènement de la science moderne.",
          "Préserver cette diversité linguistique ne relève donc nullement d'un folklore nostalgique, mais d'une sauvegarde vitale du patrimoine intellectuel de l'espèce humaine."
        ],
        questions: [
          { skill: "Thèse & Profondeur", prompt: "Pourquoi l'extinction d'une langue dépasse-t-elle la perte d'un simple outil de dialogue ?", options: [
            "Chaque langue porte une structure cognitive unique pour appréhender le monde",
            "Il devient impossible de rédiger des traités internationaux",
            "L'apprentissage des langues vivantes devient impossible",
            "Les locuteurs perdent immédiatement leurs droits civiques"
          ], correct: 0, proofSentence: 1, explanation: "Chaque idiome emporte « une architecture cognitive singulière, une manière irréductible de découper et d'interpréter le réel »." },
          { skill: "Exemple illustratif", prompt: "Quelle capacité l'exemple des points cardinaux met-il en évidence ?", options: [
            "L'influence des structures grammaticales d'une langue sur la perception de l'espace",
            "L'incapacité d'utiliser une boussole",
            "La supériorité des langues écrites sur les langues orales",
            "L'origine unique de toutes les langues du monde"
          ], correct: 0, proofSentence: 2, explanation: "Encoder l'espace selon les points cardinaux dote les locuteurs d'un sens de l'orientation exceptionnel." },
          { skill: "Savoirs scientifiques", prompt: "Quel savoir concret certaines langues menacées renferment-elles ?", options: [
            "Des classifications poussées des plantes et de leurs propriétés médicinales",
            "Des techniques métallurgiques antiques",
            "Des modèles mathématiques climatiques",
            "Des plans d'architecture parasismique"
          ], correct: 0, proofSentence: 3, explanation: "Elles recèlent « des taxinomies botaniques et pharmacologiques élaborées au fil de millénaires »." },
          { skill: "Nuance & Réfutation", prompt: "À quelle objection implicite l'auteur répond-il dans la phrase finale ?", options: [
            "À l'idée que défendre les langues minoritaires serait un passe-temps nostalgique inutile",
            "À l'affirmation que l'UNESCO surestime le nombre de langues",
            "À la proposition d'adopter une langue universelle",
            "À l'hypothèse que la science a déjà tout découvert"
          ], correct: 0, proofSentence: 4, explanation: "Cela « ne relève donc nullement d'un folklore nostalgique, mais d'une sauvegarde vitale »." },
          { skill: "Pronoms et références", prompt: "Dans « D'autres recèlent des taxinomies... », que remplace « D'autres » ?", options: ["D'autres langues", "D'autres écosystèmes", "D'autres scientifiques", "D'autres points cardinaux"], correct: 0, proofSentence: 3, explanation: "Par symétrie avec « certaines langues autochtones », « D'autres » désigne d'autres langues." }
        ]
      },
      {
        id: "L6_P4", level: 6, genre: "Droit & Éthique", title: "Le droit à l'oubli à l'ère de la mémoire numérique",
        glossary: [],
        sentences: [
          "Dans les sociétés prénumériques, l'oubli constituait la règle tacite de l'existence sociale : les archives papier jaunissaient, les rumeurs s'estompaient et chacun conservait la faculté implicite de se réinventer loin de ses erreurs de jeunesse.",
          "L'indexation quasi instantanée des données par les moteurs de recherche a brutalement inversé ce paradigme en instaurant une mémoire numérique exhaustive, pérenne et accessible à quiconque en quelques clics.",
          "C'est pour conjurer cette assignation perpétuelle au passé que le droit européen a consacré le « droit au déréférencement », autorisant un individu à demander le retrait de liens portant atteinte à sa vie privée lorsque l'information n'est plus pertinente.",
          "Toutefois, ce principe entre frontalement en collision avec deux impératifs démocratiques tout aussi fondamentaux : la liberté d'expression et le devoir d'information du public, notamment lorsqu'il s'agit de personnalités exerçant des responsabilités.",
          "Trouver le point d'équilibre entre protection de la dignité individuelle et transparence collective demeure ainsi l'un des arbitrages juridiques les plus délicats de notre temps."
        ],
        questions: [
          { skill: "Opposition historique", prompt: "Quel changement fondamental le numérique a-t-il opéré par rapport aux époques antérieures ?", options: [
            "Il a remplacé l'oubli naturel par une mémoire permanente et immédiatement consultable",
            "Il a détruit toutes les archives papier des bibliothèques",
            "Il a rendu impossible toute recherche biographique",
            "Il a supprimé les erreurs de jeunesse des archives judiciaires"
          ], correct: 0, proofSentence: 1, explanation: "Il a « inversé ce paradigme en instaurant une mémoire numérique exhaustive, pérenne et accessible »." },
          { skill: "Finalité juridique", prompt: "Quel problème humain le « droit au déréférencement » cherche-t-il à résoudre ?", options: [
            "Éviter qu'un individu reste prisonnier à vie d'erreurs ou de faits anciens devenus obsolètes",
            "Effacer définitivement tous les articles de presse sur Internet",
            "Interdire aux moteurs de recherche de fonctionner en Europe",
            "Protéger uniquement les hommes politiques contre toute critique"
          ], correct: 0, proofSentence: 2, explanation: "Pour « conjurer cette assignation perpétuelle au passé » et préserver la faculté de se réinventer." },
          { skill: "Tension démocratique", prompt: "À quels principes le droit à l'oubli se heurte-t-il fréquemment ?", options: [
            "La liberté d'expression et le droit du public à être informé",
            "Le droit d'auteur et la propriété industrielle",
            "Le secret bancaire et la fiscalité",
            "La neutralité technologique des serveurs"
          ], correct: 0, proofSentence: 3, explanation: "Il entre en collision avec « la liberté d'expression et le devoir d'information du public »." },
          { skill: "Exception implicite", prompt: "Dans quel cas le droit au déréférencement est-il plus difficile à accorder selon le texte ?", options: [
            "Lorsque les informations concernent des personnes occupant des fonctions publiques",
            "Lorsque l'information date de plus de cinquante ans",
            "Lorsque le demandeur vit hors d'Europe",
            "Lorsque le lien est écrit dans une langue étrangère"
          ], correct: 0, proofSentence: 3, explanation: "Le devoir d'information prime « notamment lorsqu'il s'agit de personnalités exerçant des responsabilités »." },
          { skill: "Vocabulaire soutenu", prompt: "Que signifie l'adjectif « pérenne » dans la deuxième phrase ?", options: ["Qui dure très longtemps, permanent", "Qui est éphémère", "Qui est illégal", "Qui est payant"], correct: 0, proofSentence: 1, explanation: "« Pérenne » signifie durable, qui traverse le temps sans disparaître." }
        ]
      },
      {
        id: "L6_P5", level: 6, genre: "Histoire de l'Art & Restauration", title: "Les dilemmes éthiques de la restauration des œuvres d'art",
        glossary: [],
        sentences: [
          "Restaurer un chef-d'œuvre pictural ou architectural ne relève jamais d'une simple opération technique neutre ; chaque intervention engage une vision philosophique de l'histoire et de l'authenticité.",
          "Au XIXe siècle, sous l'impulsion d'architectes comme Eugène Viollet-le-Duc, prévalait une doctrine interventionniste visant à rétablir l'édifice dans un état idéal complet, quitte à inventer des éléments qui n'avaient jamais existé.",
          "À l'opposé, le critique britannique John Ruskin dénonçait toute restauration comme une falsification destructrice, plaidant pour le respect religieux des ruines et de l'usure naturelle du temps.",
          "La déontologie contemporaine s'efforce de tracer une voie médiane fondée sur le principe de réversibilité et de lisibilité : toute retouche moderne doit pouvoir être retirée sans endommager l'original et demeurer discernable pour l'œil averti.",
          "Il s'agit ainsi de transmettre l'œuvre aux générations futures sans prétendre abolir les strates historiques qui témoignent de sa traversée des siècles."
        ],
        questions: [
          { skill: "Opposition doctrinale", prompt: "En quoi la conception de Viollet-le-Duc s'opposait-elle à celle de John Ruskin ?", options: [
            "Viollet-le-Duc reconstituait un idéal quitte à inventer, tandis que Ruskin refusait toute retouche",
            "Viollet-le-Duc préférait les ruines naturelles, tandis que Ruskin voulait tout démolir",
            "Viollet-le-Duc travaillait uniquement sur la peinture, Ruskin sur les cathédrales",
            "Viollet-le-Duc prônait des retouches réversibles, Ruskin des ajouts définitifs"
          ], correct: 0, proofSentence: 2, explanation: "Viollet-le-Duc rétablissait un état idéal complet ; Ruskin dénonçait toute restauration comme une falsification." },
          { skill: "Déontologie actuelle", prompt: "Quelles sont les deux exigences fondamentales de la restauration moderne ?", options: [
            "Pouvoir annuler l'intervention ultérieurement et distinguer l'ajout moderne de l'original",
            "Rendre l'œuvre totalement neuve et masquer toute trace de réparation",
            "Utiliser exclusivement des matériaux synthétiques invisibles",
            "Interdire l'accès du public aux œuvres restaurées"
          ], correct: 0, proofSentence: 3, explanation: "Le principe de « réversibilité » (pouvoir être retirée) et de « lisibilité » (demeurer discernable)." },
          { skill: "Vocabulaire en contexte", prompt: "Que désigne la métaphore « les strates historiques » dans la dernière phrase ?", options: [
            "Les différentes traces laissées sur l'œuvre par les époques successives",
            "Les couches de poussière accumulées dans les musées",
            "Les livres d'histoire écrits sur l'artiste",
            "Les cadres dorés ajoutés au XIXe siècle"
          ], correct: 0, proofSentence: 4, explanation: "Les « strates historiques » sont les marques successives de sa traversée des siècles." },
          { skill: "Synthèse", prompt: "Pourquoi l'auteur affirme-t-il que restaurer n'est jamais une opération neutre ?", options: [
            "Parce que chaque choix reflète une conception philosophique du rapport au passé",
            "Parce que les produits chimiques changent toujours la couleur",
            "Parce que les restaurateurs signent leur nom sur le tableau",
            "Parce que le coût financier est toujours polémique"
          ], correct: 0, proofSentence: 0, explanation: "« Chaque intervention engage une vision philosophique de l'histoire et de l'authenticité. »" },
          { skill: "Nuance", prompt: "Que signifie l'expression « l'œil averti » dans la quatrième phrase ?", options: [
            "Un observateur expérimenté ou un spécialiste capable de repérer les détails",
            "Un visiteur qui entre pour la première fois dans un musée",
            "Un appareil photographique à haute résolution",
            "Un système d'alarme"
          ], correct: 0, proofSentence: 3, explanation: "« Averti » signifie ici éclairé, connaisseur, expérimenté." }
        ]
      },
      {
        id: "L6_P6", level: 6, genre: "Sociologie & Ville", title: "La gentrification ou le paradoxe de la revitalisation urbaine",
        glossary: [],
        sentences: [
          "Désignant à l'origine l'embourgeoisement progressif des quartiers populaires londoniens dans les années 1960, le terme de gentrification recouvre aujourd'hui une dynamique urbaine ambivalente aux répercussions profondes.",
          "Dans un premier temps, l'arrivée d'artistes, d'étudiants et de jeunes cadres attire des investissements qui réhabilitent un bâti dégradé, dynamisent les commerces de proximité et améliorent la sécurité.",
          "Cependant, cette attractivité retrouvée déclenche mécaniquement une flambée spéculative des loyers et des prix immobiliers qui évince peu à peu les habitants historiques à revenus modestes.",
          "À terme, le quartier risque de perdre précisément l'authenticité culturelle et la mixité sociale qui avaient motivé l'installation des premiers nouveaux arrivants, se muant en une vitrine uniformisée.",
          "Dès lors, le défi majeur des politiques municipales consiste à réguler le marché foncier — notamment par le logement social et l'encadrement des loyers — afin de rénover la ville sans en exclure ses propres citoyens."
        ],
        questions: [
          { skill: "Paradoxe central", prompt: "En quoi la gentrification finit-elle par détruire ce qui faisait son attrait initial ?", options: [
            "La hausse des prix chasse la diversité sociale et culturelle qui attirait les premiers arrivants",
            "Les nouveaux habitants détruisent volontairement les bâtiments anciens",
            "Les commerces de proximité ferment tous dès l'arrivée des artistes",
            "La sécurité se dégrade à mesure que les loyers augmentent"
          ], correct: 0, proofSentence: 3, explanation: "Le quartier « risque de perdre précisément l'authenticité culturelle et la mixité sociale qui avaient motivé l'installation »." },
          { skill: "Chronologie du processus", prompt: "Quel effet positif observe-t-on généralement durant la phase initiale ?", options: [
            "La rénovation des logements dégradés et le dynamisme des petits commerces",
            "La baisse immédiate des loyers pour les familles modestes",
            "La construction d'usines au centre-ville",
            "Le départ de tous les étudiants"
          ], correct: 0, proofSentence: 1, explanation: "« Des investissements qui réhabilitent un bâti dégradé, dynamisent les commerces de proximité. »" },
          { skill: "Mécanisme économique", prompt: "Qu'est-ce qui provoque le départ progressif des résidents d'origine ?", options: [
            "L'augmentation spéculative des loyers et de l'immobilier",
            "L'interdiction légale d'habiter dans le quartier plus de dix ans",
            "La suppression des transports publics",
            "Le manque de logements rénovés"
          ], correct: 0, proofSentence: 2, explanation: "« Une flambée spéculative des loyers et des prix immobiliers qui évince peu à peu les habitants historiques. »" },
          { skill: "Solutions politiques", prompt: "Quels leviers les municipalités peuvent-elles activer pour éviter cette exclusion ?", options: [
            "Développer le logement social et plafonner l'évolution des loyers",
            "Interdire aux artistes de s'installer dans les quartiers anciens",
            "Laisser les immeubles sans rénovation",
            "Supprimer tous les commerces indépendants"
          ], correct: 0, proofSentence: 4, explanation: "« Notamment par le logement social et l'encadrement des loyers. »" },
          { skill: "Vocabulaire soutenu", prompt: "Que signifie l'adjectif « ambivalente » dans la première phrase ?", options: [
            "Qui présente simultanément des aspects positifs et négatifs",
            "Qui est exclusivement bénéfique",
            "Qui n'existe qu'à Londres",
            "Qui est totalement invisible"
          ], correct: 0, proofSentence: 0, explanation: "« Ambivalente » désigne une réalité à double face, mêlant effets favorables et effets pervers." }
        ]
      }
    ];

    // ==================== ANTI-REPEAT PERSISTENT STORAGE & SHUFFLING ====================

    function getSeenPassageIds() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_SEEN);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }

    function markPassageAsSeen(passageId) {
      try {
        const seen = new Set(getSeenPassageIds());
        seen.add(passageId);
        localStorage.setItem(STORAGE_KEY_SEEN, JSON.stringify([...seen]));
      } catch (e) {
        // Ignore storage quota errors in restricted iframes
      }
    }

    function clearSeenTier(tierLevel) {
      try {
        const tierIds = new Set(PASSAGE_BANK.filter(p => p.level === tierLevel).map(p => p.id));
        const filtered = getSeenPassageIds().filter(id => !tierIds.has(id));
        localStorage.setItem(STORAGE_KEY_SEEN, JSON.stringify(filtered));
      } catch (e) {}
    }

    function resetSeenHistory() {
      try {
        localStorage.removeItem(STORAGE_KEY_SEEN);
      } catch (e) {}
      updateUnseenBankBanner();
    }

    function updateUnseenBankBanner() {
      const seenSet = new Set(getSeenPassageIds());
      const total = PASSAGE_BANK.length;
      const unseenCount = PASSAGE_BANK.filter(p => !seenSet.has(p.id)).length;
      const badgeEl = document.getElementById('unseenBankBadge');
      const textEl = document.getElementById('unseenBankText');
      if (badgeEl) {
        badgeEl.textContent = `${unseenCount} / ${total} textes inédits`;
      }
      if (textEl) {
        textEl.textContent = unseenCount === total
          ? "Tous les textes de la bibliothèque sont inédits. L'ordre des questions et des choix est aléatoire."
          : `Vous avez déjà exploré ${total - unseenCount} texte(s). La prochaine session choisira exclusivement parmi les ${unseenCount} textes restants.`;
      }
    }

    // Fisher-Yates unbiased shuffle
    function shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    // ==================== APPLICATION STATE ====================

    const state = {
      totalBlocks: 7,
      currentLevel: 3,
      lexileScore: 460,
      displayedLexile: 460,
      allowGlossary: true,
      passageFontSize: 'md',

      isSpeaking: false,
      speechRate: 1.0,
      ttsSentenceIdx: -1,

      currentBlockIdx: 0,
      currentQuestionIdx: 0,
      sessionUsedIds: [],
      currentPassage: null,
      activeQuestions: [],

      selectedOptionIdx: null,
      isSubmitted: false,
      streak: 0,
      blockCorrectCount: 0,

      blockHistory: [],
      questionHistory: []
    };

    // ==================== SETUP & CONFIGURATION HANDLERS ====================

    function selectLength(blocks) {
      state.totalBlocks = blocks;
      document.querySelectorAll('#lengthSelector .choice-card').forEach(card => {
        const isSelected = Number(card.dataset.blocks) === blocks;
        card.classList.toggle('selected', isSelected);
      });
    }

    function selectStartLevel(lvl) {
      state.currentLevel = lvl;
      document.querySelectorAll('#startLevelSelector .choice-card').forEach(card => {
        const isSelected = Number(card.dataset.level) === lvl;
        card.classList.toggle('selected', isSelected);
      });
    }

    function startDiagnostic() {
      stopPassageAudio();
      state.allowGlossary = document.getElementById('toggleGlossaryOption').checked;
      state.lexileScore = LEVEL_INFO[state.currentLevel].baseLexile;
      state.displayedLexile = state.lexileScore;
      state.currentBlockIdx = 0;
      state.currentQuestionIdx = 0;
      state.sessionUsedIds = [];
      state.streak = 0;
      state.blockCorrectCount = 0;
      state.blockHistory = [];
      state.questionHistory = [];

      document.getElementById('setupScreen').classList.add('hidden');
      document.getElementById('reportScreen').classList.add('hidden');
      document.getElementById('transitionScreen').classList.add('hidden');
      document.getElementById('quizWorkspace').classList.remove('hidden');

      document.getElementById('headerTelemetry').classList.remove('hidden');
      document.getElementById('headerActions').classList.remove('hidden');

      loadPassageForCurrentLevel();
    }

    // ==================== ANTI-REPEAT PASSAGE & SHUFFLED QUESTION LOADER ====================

    function pickUnseenPassage(targetLevel) {
      let persistentSeen = new Set(getSeenPassageIds());
      const sessionSeen = new Set(state.sessionUsedIds);

      // 1. Prefer passages at targetLevel that have NEVER been seen across any session
      let candidates = PASSAGE_BANK.filter(
        p => p.level === targetLevel && !persistentSeen.has(p.id) && !sessionSeen.has(p.id)
      );

      // 2. If all 6 passages in this tier were completed in prior sessions, reset only this tier's persistent memory
      if (candidates.length === 0) {
        clearSeenTier(targetLevel);
        persistentSeen = new Set(getSeenPassageIds());
        candidates = PASSAGE_BANK.filter(
          p => p.level === targetLevel && !sessionSeen.has(p.id)
        );
      }

      // 3. Fallback to adjacent tier unseen passages if user is doing a 12-passage run at one level
      if (candidates.length === 0) {
        candidates = PASSAGE_BANK.filter(
          p => Math.abs(p.level - targetLevel) === 1 && !persistentSeen.has(p.id) && !sessionSeen.has(p.id)
        );
      }
      if (candidates.length === 0) {
        candidates = PASSAGE_BANK.filter(p => !sessionSeen.has(p.id));
      }

      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      state.sessionUsedIds.push(chosen.id);
      markPassageAsSeen(chosen.id);
      return chosen;
    }

    function buildShuffledQuestions(passage) {
      // Shuffle question order AND shuffle the 4 answer choices inside each question
      const shuffledQs = shuffleArray(passage.questions);
      return shuffledQs.map(q => {
        const indexedOptions = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.correct
        }));
        const shuffledOpts = shuffleArray(indexedOptions);
        const newCorrectIdx = shuffledOpts.findIndex(o => o.isCorrect);
        return {
          skill: q.skill,
          prompt: q.prompt,
          englishHint: q.englishHint || "",
          options: shuffledOpts.map(o => o.text),
          correct: newCorrectIdx,
          proofSentence: q.proofSentence,
          explanation: q.explanation
        };
      });
    }

    function loadPassageForCurrentLevel() {
      stopPassageAudio();
      state.currentPassage = pickUnseenPassage(state.currentLevel);
      state.activeQuestions = buildShuffledQuestions(state.currentPassage);
      state.currentQuestionIdx = 0;
      state.blockCorrectCount = 0;

      renderPassage();
      renderQuestion();
      updateHeaderTelemetry();
    }

    // ==================== FONT SIZE & FRENCH WEB SPEECH AUDIO ====================

    function setPassageFontSize(size) {
      state.passageFontSize = size;
      const bodyEl = document.getElementById('passageBody');
      bodyEl.classList.remove('font-sm', 'font-md', 'font-lg');
      bodyEl.classList.add(`font-${size}`);

      ['sm', 'md', 'lg'].forEach(key => {
        document.getElementById(`fontBtn-${key}`).classList.toggle('active', key === size);
      });
    }

    function togglePassageAudio() {
      if (!('speechSynthesis' in window)) return;
      if (state.isSpeaking) {
        stopPassageAudio();
      } else {
        playPassageFromSentence(0);
      }
    }

    function playPassageFromSentence(idx) {
      if (!('speechSynthesis' in window) || !state.currentPassage) return;
      window.speechSynthesis.cancel();

      const sentences = state.currentPassage.sentences;
      if (idx >= sentences.length) {
        stopPassageAudio();
        return;
      }

      state.isSpeaking = true;
      state.ttsSentenceIdx = idx;
      updateTTSUI();

      document.querySelectorAll('.sentence').forEach((el, i) => {
        el.classList.toggle('tts-active', i === idx);
      });

      const utterance = new SpeechSynthesisUtterance(sentences[idx]);
      utterance.lang = 'fr-FR';
      utterance.rate = state.speechRate;

      const voices = window.speechSynthesis.getVoices();
      const frVoice = voices.find(v => v.lang.startsWith('fr') && (v.name.includes('Thomas') || v.name.includes('Amélie') || v.name.includes('Google')))
                   || voices.find(v => v.lang.startsWith('fr'));
      if (frVoice) utterance.voice = frVoice;

      utterance.onend = () => {
        if (state.isSpeaking) playPassageFromSentence(idx + 1);
      };
      utterance.onerror = () => stopPassageAudio();

      window.speechSynthesis.speak(utterance);
    }

    function stopPassageAudio() {
      state.isSpeaking = false;
      state.ttsSentenceIdx = -1;
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      document.querySelectorAll('.sentence').forEach(el => {
        el.classList.remove('tts-active');
      });
      updateTTSUI();
    }

    function cycleSpeechRate() {
      state.speechRate = state.speechRate === 1.0 ? 0.8 : 1.0;
      document.getElementById('ttsSpeedBtn').textContent = `${state.speechRate.toFixed(1)}x`;
      if (state.isSpeaking && state.ttsSentenceIdx >= 0) {
        playPassageFromSentence(state.ttsSentenceIdx);
      }
    }

    function updateTTSUI() {
      const icon = document.getElementById('ttsIcon');
      const label = document.getElementById('ttsLabel');
      if (!icon || !label) return;
      icon.textContent = state.isSpeaking ? "⏹" : "🔊";
      label.textContent = state.isSpeaking ? "Pause" : "Écouter";
    }

    // ==================== PASSAGE & EVIDENCE RENDERING ====================

    function renderPassage() {
      const p = state.currentPassage;
      const lvlInfo = LEVEL_INFO[p.level];

      document.getElementById('passageTierTag').textContent = lvlInfo.code;
      document.getElementById('passageGenreTag').textContent = p.genre;
      document.getElementById('passageTitle').textContent = p.title;

      if (!('speechSynthesis' in window)) {
        document.getElementById('ttsControlGroup').classList.add('hidden');
      }

      const glossaryBtn = document.getElementById('glossaryToggleBtn');
      const glossaryDrawer = document.getElementById('glossaryDrawer');
      glossaryDrawer.classList.add('hidden');

      if (state.allowGlossary && p.glossary && p.glossary.length > 0 && p.level <= 4) {
        glossaryBtn.classList.remove('hidden');
        document.getElementById('glossaryContent').innerHTML = p.glossary.map(item => `
          <div class="glossary-item">
            <strong>${item.fr}</strong>
            <span style="color:#475569;font-style:italic;">${item.en}</span>
          </div>
        `).join('');
      } else {
        glossaryBtn.classList.add('hidden');
      }

      const bodyEl = document.getElementById('passageBody');
      bodyEl.innerHTML = p.sentences.map((sentence, idx) => `
        <p><span id="sentence-${idx}" class="sentence" data-s="${idx}">${sentence}</span></p>
      `).join('');

      clearHighlights();
    }

    function toggleGlossaryDrawer() {
      document.getElementById('glossaryDrawer').classList.toggle('hidden');
    }

    function highlightEvidence() {
      clearHighlights();
      const q = state.activeQuestions[state.currentQuestionIdx];
      const targetSpan = document.getElementById(`sentence-${q.proofSentence}`);
      if (targetSpan) {
        targetSpan.classList.add('evidence-highlight');
        targetSpan.scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.getElementById('evidenceFooter').classList.remove('hidden');
      }
    }

    function clearHighlights() {
      document.querySelectorAll('.sentence').forEach(el => {
        el.classList.remove('evidence-highlight');
      });
      document.getElementById('evidenceFooter').classList.add('hidden');
    }

    // ==================== QUESTION RENDERING & INTERACTION ====================

    function renderQuestion() {
      clearHighlights();
      state.selectedOptionIdx = null;
      state.isSubmitted = false;

      const p = state.currentPassage;
      const q = state.activeQuestions[state.currentQuestionIdx];
      const qInBlock = state.currentQuestionIdx + 1;

      document.getElementById('questionProgressPill').textContent = `Question ${qInBlock} sur 5`;
      document.getElementById('questionSkillTag').textContent = `Compétence : ${q.skill}`;
      document.getElementById('questionPrompt').textContent = q.prompt;

      const hintEl = document.getElementById('questionEnglishHint');
      if (p.level <= 2 && q.englishHint) {
        hintEl.textContent = `(${q.englishHint})`;
        hintEl.classList.remove('hidden');
      } else {
        hintEl.classList.add('hidden');
      }

      const letters = ['A', 'B', 'C', 'D'];
      document.getElementById('optionsContainer').innerHTML = q.options.map((optText, idx) => `
        <button type="button" id="opt-btn-${idx}" onclick="selectOption(${idx})" class="option-btn">
          <span id="opt-letter-${idx}" class="opt-letter">${letters[idx]}</span>
          <span class="opt-text">${optText}</span>
        </button>
      `).join('');

      document.getElementById('feedbackBox').classList.add('hidden');
      const submitBtn = document.getElementById('submitAnswerBtn');
      submitBtn.classList.remove('hidden');
      submitBtn.disabled = true;

      document.getElementById('nextQuestionBtn').classList.add('hidden');
      updateHeaderTelemetry();
    }

    function selectOption(idx) {
      if (state.isSubmitted) return;
      state.selectedOptionIdx = idx;

      document.querySelectorAll('.option-btn').forEach((btn, i) => {
        btn.classList.toggle('selected', i === idx);
      });

      document.getElementById('submitAnswerBtn').disabled = false;
    }

    document.addEventListener('keydown', (e) => {
      const workspaceVisible = !document.getElementById('quizWorkspace').classList.contains('hidden');
      const modalVisible = !document.getElementById('quitModal').classList.contains('hidden');
      if (!workspaceVisible || modalVisible) return;

      const key = e.key.toLowerCase();
      if (!state.isSubmitted) {
        if (key === 'a' || key === '1') selectOption(0);
        else if (key === 'b' || key === '2') selectOption(1);
        else if (key === 'c' || key === '3') selectOption(2);
        else if (key === 'd' || key === '4') selectOption(3);
        else if (key === 'enter' && state.selectedOptionIdx !== null) {
          e.preventDefault();
          submitAnswer();
        }
      } else if (key === 'enter') {
        e.preventDefault();
        handleNextStep();
      }
    });

    function animateLexileTicker(targetValue) {
      const badge = document.getElementById('headerScoreBadge');
      if (!badge) return;
      const start = state.displayedLexile;
      const diff = targetValue - start;
      if (diff === 0) {
        badge.textContent = `${targetValue}L`;
        return;
      }
      const steps = 15;
      let step = 0;
      const timer = setInterval(() => {
        step += 1;
        const current = Math.round(start + (diff * step) / steps);
        badge.textContent = `${current}L`;
        if (step >= steps) {
          clearInterval(timer);
          state.displayedLexile = targetValue;
          badge.textContent = `${targetValue}L`;
        }
      }, 22);
    }

    function submitAnswer() {
      if (state.selectedOptionIdx === null || state.isSubmitted) return;
      state.isSubmitted = true;

      const p = state.currentPassage;
      const q = state.activeQuestions[state.currentQuestionIdx];
      const isCorrect = state.selectedOptionIdx === q.correct;

      if (isCorrect) {
        state.streak += 1;
        state.blockCorrectCount += 1;
        state.lexileScore = Math.min(880, state.lexileScore + 12 + p.level * 2);
      } else {
        state.streak = 0;
        state.lexileScore = Math.max(180, state.lexileScore - 10);
      }

      animateLexileTicker(state.lexileScore);

      state.questionHistory.push({
        passageTitle: p.title,
        level: p.level,
        skill: q.skill,
        prompt: q.prompt,
        userOption: q.options[state.selectedOptionIdx],
        correctOption: q.options[q.correct],
        isCorrect,
        explanation: q.explanation
      });

      document.querySelectorAll('.option-btn').forEach((btn, i) => {
        btn.disabled = true;
        btn.classList.remove('selected');
        const letter = document.getElementById(`opt-letter-${i}`);
        if (i === q.correct) {
          btn.classList.add('correct');
          letter.textContent = "✓";
        } else if (i === state.selectedOptionIdx && !isCorrect) {
          btn.classList.add('wrong');
          letter.textContent = "✕";
        } else {
          btn.classList.add('dimmed');
        }
      });

      const fbBox = document.getElementById('feedbackBox');
      const fbHeader = document.getElementById('feedbackHeader');
      const fbExp = document.getElementById('feedbackExplanation');

      fbBox.classList.remove('hidden', 'fb-correct', 'fb-wrong');
      if (isCorrect) {
        fbBox.classList.add('fb-correct');
        fbHeader.textContent = "✓ Exact ! Bonne analyse";
      } else {
        fbBox.classList.add('fb-wrong');
        fbHeader.textContent = "✕ Nuance manquée";
      }
      fbExp.textContent = q.explanation;

      document.getElementById('submitAnswerBtn').classList.add('hidden');
      const nextBtn = document.getElementById('nextQuestionBtn');
      const nextLabel = document.getElementById('nextBtnLabel');
      nextBtn.classList.remove('hidden');

      const isLastQuestionOfBlock = state.currentQuestionIdx === 4;
      const isLastBlock = state.currentBlockIdx === state.totalBlocks - 1;

      if (isLastQuestionOfBlock && isLastBlock) {
        nextLabel.textContent = "Voir mon certificat final";
      } else if (isLastQuestionOfBlock) {
        nextLabel.textContent = "Terminer ce texte";
      } else {
        nextLabel.textContent = "Question suivante";
      }

      updateHeaderTelemetry();
    }

    // ==================== ADAPTIVE PROGRESSION & HEADER TELEMETRY ====================

    function handleNextStep() {
      if (state.currentQuestionIdx < 4) {
        state.currentQuestionIdx += 1;
        renderQuestion();
        return;
      }

      stopPassageAudio();
      const completedBlockNum = state.currentBlockIdx + 1;
      const levelUsed = state.currentPassage.level;

      state.blockHistory.push({
        blockNum: completedBlockNum,
        level: levelUsed,
        title: state.currentPassage.title,
        correctCount: state.blockCorrectCount,
        lexileAfter: state.lexileScore
      });

      if (completedBlockNum >= state.totalBlocks) {
        showFinalReport();
        return;
      }

      const prevLevel = state.currentLevel;
      let shiftDirection = "STAY";

      if (state.blockCorrectCount >= 4) {
        if (state.currentLevel < 6) {
          state.currentLevel += 1;
          state.lexileScore = Math.max(state.lexileScore, LEVEL_INFO[state.currentLevel].baseLexile);
          shiftDirection = "UP";
        } else {
          shiftDirection = "MAX";
        }
      } else if (state.blockCorrectCount <= 2) {
        if (state.currentLevel > 1) {
          state.currentLevel -= 1;
          state.lexileScore = Math.min(state.lexileScore, LEVEL_INFO[state.currentLevel].baseLexile + 40);
          shiftDirection = "DOWN";
        } else {
          shiftDirection = "MIN";
        }
      } else {
        shiftDirection = "STAY";
      }

      state.displayedLexile = state.lexileScore;
      state.currentBlockIdx += 1;
      showTransitionScreen(prevLevel, state.currentLevel, state.blockCorrectCount, shiftDirection);
    }

    function showTransitionScreen(prevLevel, newLevel, scoreOutOf5, shiftDirection) {
      document.getElementById('quizWorkspace').classList.add('hidden');
      document.getElementById('transitionScreen').classList.remove('hidden');

      const iconEl = document.getElementById('transitionIcon');
      const badgeEl = document.getElementById('transitionBadge');
      const titleEl = document.getElementById('transitionTitle');
      const descEl = document.getElementById('transitionDesc');

      badgeEl.className = "trans-badge";

      if (shiftDirection === "UP") {
        iconEl.textContent = "🚀";
        badgeEl.textContent = "Palier Supérieur Débloqué";
        badgeEl.classList.add('trans-badge-up');
        titleEl.textContent = `Bravo ! Passage au Niveau ${newLevel}`;
        descEl.textContent = `Avec ${scoreOutOf5}/5 sur ce passage, vous maîtrisez ce niveau. Le prochain texte inédit augmente la complexité syntaxique et lexicale.`;
      } else if (shiftDirection === "MAX") {
        iconEl.textContent = "🏆";
        badgeEl.textContent = "Sommet CEFR • Niveau C1";
        badgeEl.classList.add('trans-badge-max');
        titleEl.textContent = "Maîtrise remarquable au sommet !";
        descEl.textContent = `Vous maintenez le palier C1 (Niveau 6). Poursuivez sur un nouveau texte exigeant pour confirmer votre excellence.`;
      } else if (shiftDirection === "DOWN") {
        iconEl.textContent = "🧭";
        badgeEl.textContent = "Calibrage Adaptatif";
        badgeEl.classList.add('trans-badge-stay');
        titleEl.textContent = `Ajustement au Niveau ${newLevel}`;
        descEl.textContent = `Vous avez obtenu ${scoreOutOf5}/5. Le prochain passage inédit adopte une structure plus directe afin de consolider vos repères.`;
      } else {
        iconEl.textContent = "🎯";
        badgeEl.textContent = "Consolidation du Palier";
        badgeEl.classList.add('trans-badge-stay');
        titleEl.textContent = `Maintien au Niveau ${newLevel}`;
        descEl.textContent = `Avec ${scoreOutOf5}/5, vous êtes au cœur de votre zone optimale. Un nouveau texte inédit de même palier va affiner la mesure.`;
      }

      document.getElementById('transBlockScore').textContent = `${scoreOutOf5} / 5`;
      document.getElementById('transNewLevel').textContent = LEVEL_INFO[newLevel].code;
      document.getElementById('transNewLexile').textContent = `${state.lexileScore}L`;
    }

    function proceedToNextBlock() {
      document.getElementById('transitionScreen').classList.add('hidden');
      document.getElementById('quizWorkspace').classList.remove('hidden');
      loadPassageForCurrentLevel();
    }

    function updateHeaderTelemetry() {
      const totalQs = state.totalBlocks * 5;
      const currentGlobalQ = state.currentBlockIdx * 5 + state.currentQuestionIdx + 1;

      document.getElementById('headerPassageLabel').textContent = `Texte ${state.currentBlockIdx + 1} sur ${state.totalBlocks}`;
      document.getElementById('headerQuestionLabel').textContent = `Q ${currentGlobalQ} / ${totalQs}`;

      const segContainer = document.getElementById('segmentedProgressContainer');
      let segHTML = '';
      for (let b = 0; b < state.totalBlocks; b++) {
        let fillPct = 0;
        if (b < state.currentBlockIdx) {
          fillPct = 100;
        } else if (b === state.currentBlockIdx) {
          const doneInBlock = state.currentQuestionIdx + (state.isSubmitted ? 1 : 0);
          fillPct = (doneInBlock / 5) * 100;
        }
        segHTML += `<div class="seg-pill"><div class="seg-fill" style="width:${fillPct}%;"></div></div>`;
      }
      segContainer.innerHTML = segHTML;

      document.getElementById('headerLevelBadge').textContent = LEVEL_INFO[state.currentLevel].code;
      document.getElementById('headerScoreBadge').textContent = `${state.displayedLexile}L`;
      document.getElementById('headerStreakCount').textContent = state.streak;
    }

    // ==================== END-OF-DIAGNOSTIC CERTIFICATE & ANALYTICS ====================

    function showFinalReport() {
      stopPassageAudio();
      document.getElementById('quizWorkspace').classList.add('hidden');
      document.getElementById('transitionScreen').classList.add('hidden');
      document.getElementById('headerTelemetry').classList.add('hidden');
      document.getElementById('headerActions').classList.add('hidden');
      document.getElementById('reportScreen').classList.remove('hidden');

      const finalTier = LEVEL_INFO[state.currentLevel];
      const totalCorrect = state.questionHistory.filter(q => q.isCorrect).length;
      const totalQs = state.questionHistory.length;
      const accuracyPct = Math.round((totalCorrect / totalQs) * 100);

      const dateStr = new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });

      document.getElementById('reportPlacementTitle').textContent = `${finalTier.code} — ${finalTier.hsPlacement}`;
      document.getElementById('reportPlacementSummary').textContent = finalTier.desc;
      document.getElementById('reportDateStamp').textContent = `Délivré le ${dateStr} • ${totalQs} questions évaluées`;
      document.getElementById('reportFinalLexile').textContent = `${state.lexileScore}L`;
      document.getElementById('reportOverallAccuracy').textContent = `${accuracyPct}%`;

      renderAdaptiveSVGChart();
      renderSkillBreakdown();
      renderMissedQuestions();
    }

    function renderAdaptiveSVGChart() {
      const container = document.getElementById('adaptiveChartContainer');
      const data = state.blockHistory;
      const width = 540;
      const height = 210;
      const padLeft = 44;
      const padRight = 24;
      const padTop = 22;
      const padBottom = 34;
      const plotW = width - padLeft - padRight;
      const plotH = height - padTop - padBottom;

      const getX = (idx) => (data.length === 1 ? padLeft + plotW / 2 : padLeft + (idx / (data.length - 1)) * plotW);
      const getY = (lvl) => padTop + plotH - ((lvl - 1) / 5) * plotH;

      let gridLines = '';
      for (let lvl = 1; lvl <= 6; lvl++) {
        const y = getY(lvl);
        gridLines += `
          <line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke="#DCD6C8" stroke-dasharray="4 4" stroke-width="1" />
          <text x="${padLeft - 8}" y="${y + 4}" text-anchor="end" font-family="monospace" font-size="10" font-weight="600" fill="#64748B">Niv.${lvl}</text>
        `;
      }

      const points = data.map((d, i) => `${getX(i)},${getY(d.level)}`).join(' ');
      const areaPoints = `${getX(0)},${getY(1)} ${points} ${getX(data.length - 1)},${getY(1)}`;

      let nodes = '';
      data.forEach((d, i) => {
        const cx = getX(i);
        const cy = getY(d.level);
        nodes += `
          <circle cx="${cx}" cy="${cy}" r="6" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5" />
          <text x="${cx}" y="${cy - 11}" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#0F172A">${d.correctCount}/5</text>
          <text x="${cx}" y="${height - 10}" text-anchor="middle" font-family="monospace" font-size="10" font-weight="600" fill="#475569">T${d.blockNum}</text>
        `;
      });

      container.innerHTML = `
        <svg width="100%" height="100%" viewBox="0 0 ${width} ${height}" style="overflow:visible;">
          <defs>
            <linearGradient id="parisAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1D4ED8" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          ${gridLines}
          <polygon points="${areaPoints}" fill="url(#parisAreaGrad)" />
          <polyline fill="none" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${points}" />
          ${nodes}
        </svg>
      `;
    }

    function renderSkillBreakdown() {
      const categories = {
        "Détails & Exceptions": { total: 0, correct: 0 },
        "Chronologie & Logique": { total: 0, correct: 0 },
        "Référents & Grammaire": { total: 0, correct: 0 },
        "Inférence & Nuance": { total: 0, correct: 0 }
      };

      state.questionHistory.forEach(item => {
        const s = item.skill.toLowerCase();
        let bucket = "Inférence & Nuance";
        if (s.includes("détail") || s.includes("exception") || s.includes("règle") || s.includes("savoir")) {
          bucket = "Détails & Exceptions";
        } else if (s.includes("chronologie") || s.includes("fréquence") || s.includes("cause") || s.includes("condition") || s.includes("structure")) {
          bucket = "Chronologie & Logique";
        } else if (s.includes("pronom") || s.includes("grammaire") || s.includes("connecteur")) {
          bucket = "Référents & Grammaire";
        }
        categories[bucket].total += 1;
        if (item.isCorrect) categories[bucket].correct += 1;
      });

      const container = document.getElementById('skillBreakdownContainer');
      let lowestBucket = null;
      let lowestPct = 101;

      container.innerHTML = Object.entries(categories).map(([name, stats]) => {
        const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 100;
        if (stats.total > 0 && pct < lowestPct) {
          lowestPct = pct;
          lowestBucket = name;
        }
        const barColor = pct >= 80 ? '#059669' : pct >= 60 ? '#1D4ED8' : '#D97706';
        return `
          <div>
            <div class="skill-row-top">
              <span>${name}</span>
              <span style="font-family:var(--font-mono);color:#475569;">${stats.correct}/${stats.total} (${pct}%)</span>
            </div>
            <div class="skill-track">
              <div class="skill-fill" style="width:${pct}%;background:${barColor};"></div>
            </div>
          </div>
        `;
      }).join('');

      const tipEl = document.getElementById('reportStudyTip');
      if (lowestBucket && lowestPct < 100) {
        tipEl.innerHTML = `<strong style="color:#0F172A;">Axe de progression :</strong> Travaillez en priorité la compétence <strong>« ${lowestBucket} »</strong> en repérant systématiquement les pronoms et connecteurs dans chaque phrase.`;
      } else {
        tipEl.innerHTML = `<strong style="color:#0F172A;">Excellence confirmée :</strong> 100 % de réussite sur les 4 axes ! Tentez le démarrage direct au Niveau 4 lors de votre prochaine session.`;
      }
    }

    function renderMissedQuestions() {
      const container = document.getElementById('missedQuestionsList');
      const missed = state.questionHistory.filter(q => !q.isCorrect);

      if (missed.length === 0) {
        container.innerHTML = `
          <div style="padding:22px;border-radius:14px;background:#ECFDF5;border:1px solid #A7F3D0;color:#047857;font-weight:700;text-align:center;">
            🎉 Sans faute ! Vous avez répondu correctement à l'ensemble des questions du diagnostic.
          </div>
        `;
        return;
      }

      container.innerHTML = missed.map((item, idx) => `
        <div class="missed-item">
          <div class="missed-item-head">
            <span class="tag-tier">${item.passageTitle} • ${LEVEL_INFO[item.level].code}</span>
            <span class="q-skill-pill">${item.skill}</span>
          </div>
          <p class="q-prompt" style="font-size:16.5px;margin-top:6px;">${idx + 1}. ${item.prompt}</p>
          <div class="missed-compare">
            <div class="missed-box-wrong"><strong>Votre choix :</strong> ${item.userOption}</div>
            <div class="missed-box-right"><strong>Réponse attendue :</strong> ${item.correctOption}</div>
          </div>
          <p class="fb-explanation"><strong>Preuve textuelle :</strong> ${item.explanation}</p>
        </div>
      `).join('');
    }

    // ==================== QUIT & RESET HANDLERS ====================

    function openQuitModal() {
      document.getElementById('quitModal').classList.remove('hidden');
    }

    function closeQuitModal() {
      document.getElementById('quitModal').classList.add('hidden');
    }

    function confirmQuit() {
      stopPassageAudio();
      closeQuitModal();
      resetToSetup();
    }

    function resetToSetup() {
      stopPassageAudio();
      document.getElementById('quizWorkspace').classList.add('hidden');
      document.getElementById('transitionScreen').classList.add('hidden');
      document.getElementById('reportScreen').classList.add('hidden');
      document.getElementById('headerTelemetry').classList.add('hidden');
      document.getElementById('headerActions').classList.add('hidden');
      document.getElementById('setupScreen').classList.remove('hidden');
      updateUnseenBankBanner();
    }

    // Initialize unseen passage counter on load
    window.addEventListener('DOMContentLoaded', () => {
      updateUnseenBankBanner();
    });
