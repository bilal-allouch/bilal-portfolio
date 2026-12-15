/* ================================================================
   TRANSLATE.JS | Système de traduction FR / EN
   ----------------------------------------------------------------
   Ce fichier contient tous les textes du portfolio dans les 2 langues.
================================================================ */

const translations = {

  /* ============================================================
     FRANÇAIS
  ============================================================ */
  fr: {

    /* --- Navigation --- */
    home:       "Accueil",
    about:      "À propos",
    experience: "Expérience",
    skills:     "Compétences",
    projects:   "Projets",
    alternance: "Alternance",
    contact:    "Contact",
    hire:       "Me contacter",

    /* --- Hero --- */
    hi: "Bonjour, je suis",

    heroRole:  "Étudiant ingénieur en informatique | CESI Rouen",
    heroPitch: "Je cherche une alternance de 3 ans en informatique. Disponible dès maintenant, prêt à signer.",






    download:  "Télécharger CV",
    contactme: "Me contacter",

    /* --- Section À propos --- */
    aboutTitle: "À propos de moi",

    aboutDescription:
      "Arrivé du Liban à Rouen en 2024 pour mes études, j'ai appris à m'adapter vite : nouveau pays, nouvelle façon de travailler, nouvelle langue au quotidien. Je retrouve ce réflexe dans mes projets, du C++ au réseau d'entreprise, d'un hackathon de 24 h à un laboratoire de recherche. Ce qui me motive : comprendre un vrai problème et livrer une solution qui fonctionne.",

    projectsDone: "projets réalisés",
    statLabValue: "3 mois",
    statLab: "en laboratoire de recherche",
    statHackathon: "de hackathon",

    /* --- Section Expérience --- */
    experienceTitle:    "Expérience",
    experienceSubtitle: "Mon parcours professionnel.",

    expRole:    "Stagiaire XR & Digital Twin",
    expCompany: "CESI LINEACT, laboratoire de recherche",
    expPeriod:  "Avril à juillet 2026",

    expMission1: "Migration du jumeau numérique d'un bras robotique (Unity) de l'API DTAPI V1 vers la V2.",
    expMission2: "Correction de bugs dans le pilotage du robot et la communication avec la pince.",
    expMission3: "Travail dans le cadre du projet européen VLF4EU, avec OPC UA et GitLab.",

    /* --- Section Compétences --- */
    skillsTitle:    "Mes compétences",
    skillsSubtitle: "Technologies et outils que j'utilise dans mes projets.",

    programming: "Langages",
    softdev:     "Développement logiciel",
    webdev:      "Développement Web",
    databases:   "Bases de données",
    networks:    "Systèmes & Réseaux",
    simulation:  "Simulation & Temps réel",
    tools:       "Outils",

    tagOOP:         "POO",
    tagMVC:         "Architecture MVC",
    tagAPI:         "API REST",
    tagDistributed: "Systèmes distribués",
    tagRefactoring: "Refactoring",
    tagResponsive:  "Responsive Design",

    /* --- Section Projets --- */
    projectsKicker:   "PROJECTS / PROJETS",
    projectsTitle:    "Projets",
    projectsSubtitle: "Projets académiques, personnels et de hackathon, classés par domaine.",

    /* --- Onglets --- */
    tabHackathon: "Hackathon",
    tabDev: "Développement logiciel",
    tabWeb: "Web",
    tabNetwork: "Réseaux & cybersécurité",
    tabEmbedded: "Embarqué & IoT",
    tabData: "Data & simulation",

    /* --- Badges et boutons --- */
    badgeHackathon: "Hackathon 24 h",
    badgeTeam: "Projet d'équipe",
    badgePerso: "Projet perso",
    btnLive: "Voir en ligne",

    /* --- Tags --- */
    tagAI: "IA",
    tagElectronics: "Électronique",
    tagModeling: "Modélisation",
    tagSimulation: "Simulation",
    tagSignal: "Signal",

    /* --- Hackathon --- */
    groupHackathonTitle: "Hack4Good | ADEME",
    groupHackathonDesc:  "24 h pour concevoir et livrer une solution, avec une équipe formée sur place.",

    pEcoPromptTitle: "EcoPrompt",
    pEcoPromptMeta:  "HTML, CSS, JavaScript",
    pEcoPromptDesc:
      "Outil web qui estime l'impact énergétique et carbone d'un prompt envoyé à une IA, pour encourager un usage plus sobre.",

    pNeuroChatTitle: "NeuroChat",
    pNeuroChatMeta:  "Python, API Gemini, CustomTkinter",
    pNeuroChatDesc:
      "Assistant qui choisit automatiquement le modèle Gemini adapté à la complexité de chaque question (score de 0 à 100), avec bascule automatique en cas d'échec.",

    /* --- Développement logiciel --- */
    groupDevTitle: "Développement logiciel",
    groupDevDesc:  "Applications et jeux en Python et C++, avec une architecture pensée pour évoluer.",

    pAlternTrackTitle: "AlternTrack",
    pAlternTrackMeta:  "Python (Flask), PostgreSQL (Supabase), API Gemini, Bootstrap",
    pAlternTrackDesc:
      "Application web de suivi de candidatures d'alternance. Une IA (Gemini, Groq en secours) extrait les informations des offres. Multi-utilisateur, export PDF, pensée mobile d'abord.",

    pGameOfLifeTitle: "Game of Life",
    pGameOfLifeMeta:  "C++, SFML, MVC, design patterns",
    pGameOfLifeDesc:
      "Jeu de la Vie en C++ orienté objet : architecture MVC, patterns Observer et Strategy, affichage console et graphique, tests unitaires.",

    pSnakeTitle: "Snake",
    pSnakeMeta:  "C++17, SFML, UML",
    pSnakeDesc:
      "Snake en C++17 : boucle de jeu, gestion d'états, collisions et difficulté progressive, avec une architecture documentée en UML.",

    /* --- Web --- */
    groupWebTitle: "Web",
    groupWebDesc:  "Applications web complètes, de la base de données au déploiement.",

    pWebPlatformTitle: "Plateforme de stages",
    pWebPlatformMeta:  "PHP, MySQL, JavaScript, Docker",
    pWebPlatformDesc:
      "Site de recherche de stages avec 4 rôles (admin, pilote, étudiant, visiteur), recherche avancée, candidatures et wish-list. Architecture MVC, déploiement Docker.",

    /* --- Réseaux & cybersécurité --- */
    groupReseauTitle: "Réseaux & cybersécurité",
    groupReseauDesc:  "Conception et sécurisation d'infrastructures réseau et système sur plusieurs sites.",

    pNeoLinkTitle: "NeoLink Industries : SI sécurisé multi-sites",
    pNeoLinkMeta:  "Proxmox, Active Directory, OPNsense, PowerShell, Zabbix",
    pNeoLinkDesc:
      "Refonte complète du SI d'une PME industrielle de 75 salariés sur 2 sites. Maquette Proxmox d'une quinzaine de VM : réseau segmenté par VLAN, 3 pare-feu avec matrice de flux, AD redondant avec RODC sur le site distant, PKI, VPN site-à-site, supervision Zabbix et 10 scripts PowerShell qui automatisent le cycle de vie des comptes.",

    pFunkyTownTitle: "FunkyTown : réseau multi-sites",
    pFunkyTownMeta:  "Cisco Packet Tracer, VLAN, routage, IPv6",
    pFunkyTownDesc:
      "Conception d'un réseau multi-sites : VLAN, routage inter-VLAN, DHCP/DNS, Wi-Fi, accès SSH sécurisé et liaison IPv6 vers un datacenter.",

    /* --- Embarqué & IoT --- */
    groupEmbarqueTitle: "Embarqué & IoT",
    groupEmbarqueDesc:  "Prototypes Arduino qui relient capteurs, électronique et programme.",

    pWeatherTitle: "Worldwide Weather Watcher",
    pWeatherMeta:  "Arduino, capteurs, carte SD, RTC",
    pWeatherDesc:
      "Station météo embarquée : capteurs, horodatage, enregistrement CSV sur carte SD, plusieurs modes de fonctionnement et sauvegarde EEPROM vérifiée par CRC.",

    pStrongboxTitle: "Strongbox 3000",
    pStrongboxMeta:  "Arduino, logique combinatoire, électronique",
    pStrongboxDesc:
      "Prototype de coffre-fort sécurisé : logique combinatoire (Karnaugh), circuit de validation et programme Arduino d'authentification.",

    /* --- Data & simulation --- */
    groupDataTitle: "Data & simulation",
    groupDataDesc:  "Bases de données, simulations physiques et traitement du signal.",

    pAirTitle: "Qualité de l'air",
    pAirMeta:  "MySQL, modélisation, SQL",
    pAirDesc:
      "Base de données qui centralise des mesures publiques de capteurs : modélisation MCD/MLD, requêtes avancées et gestion des droits.",

    pFastTitle: "Fast & Furious",
    pFastMeta:  "Python, Jupyter, modélisation physique",
    pFastDesc:
      "Simulation d'un circuit (pente, looping, saut) : calcul des vitesses minimales et comparaison de modèles physiques.",

    pEscapeTitle: "Escape No Game",
    pEscapeMeta:  "Python, traitement du signal",
    pEscapeDesc:
      "Preuve de concept de transmission d'un message par son haute fréquence : chaîne émission/réception, filtrage et analyse fréquentielle.",

    /* --- Section Recherche d'alternance --- */
    altTitle: "Recherche d'alternance",
    altTrainingLabel: "Formation",
    altTraining: "Cycle ingénieur informatique, CESI Rouen (2026-2029)",
    altDurationLabel: "Durée",
    altDuration: "3 ans",
    altAvailabilityLabel: "Disponibilité",
    altAvailability: "Dès maintenant, prêt à signer",
    altFieldsLabel: "Domaines",
    altFields: "Développement logiciel, web, systèmes et réseaux",
    altLocationLabel: "Lieu",
    altLocation: "Rouen et alentours",
    altRhythmLabel: "Rythme",
    altRhythmFallback: "Calendrier disponible sur demande",
    altDownload: "Télécharger mon CV",

    /* --- Section Contact --- */
    contactTitle:        "Contact",
    contactSubtitle:     "Pour parler d'une alternance, écrivez-moi ou appelez-moi.",
    contactInfoTitle:    "Coordonnées",
    contactInfoSubtitle: "Disponible dès maintenant pour une alternance de 3 ans.",

    emailLabel:    "Email",
    phoneLabel:    "Téléphone",
    githubLabel:   "GitHub",
    linkedinLabel: "LinkedIn",
    vimeoLabel:    "Vimeo"
  },

  /* ============================================================
     ANGLAIS
  ============================================================ */
  en: {

    /* --- Navigation --- */
    home:       "Home",
    about:      "About",
    experience: "Experience",
    skills:     "Skills",
    projects:   "Projects",
    alternance: "Work-study",
    contact:    "Contact",
    hire:       "Contact Me",

    /* --- Hero --- */
    hi: "Hi, I'm",

    heroRole:  "Computer engineering student | CESI Rouen",
    heroPitch: "I am looking for a 3-year work-study position in computer science. Available now, ready to sign.",






    download:  "Download CV",
    contactme: "Contact Me",

    /* --- Section About --- */
    aboutTitle: "About Me",

    aboutDescription:
      "I moved from Lebanon to Rouen in 2024 for my studies and learned to adapt quickly: a new country, a new way of working, a new language every day. I bring that same reflex to my projects, from C++ to enterprise networks, from a 24-hour hackathon to a research lab. What drives me: understanding a real problem and delivering a solution that works.",

    projectsDone: "projects completed",
    statLabValue: "3 months",
    statLab: "in a research lab",
    statHackathon: "hackathon",

    /* --- Experience --- */
    experienceTitle:    "Experience",
    experienceSubtitle: "My professional background.",

    expRole:    "XR & Digital Twin Intern",
    expCompany: "CESI LINEACT, research lab",
    expPeriod:  "April to July 2026",

    expMission1: "Migrated the digital twin of a robotic arm (Unity) from the DTAPI V1 API to V2.",
    expMission2: "Fixed bugs in the robot control and in the communication with the gripper.",
    expMission3: "Worked within the European VLF4EU project, using OPC UA and GitLab.",

    /* --- Skills --- */
    skillsTitle:    "My Skills",
    skillsSubtitle: "Technologies and tools I use in my projects.",

    programming: "Languages",
    softdev:     "Software Development",
    webdev:      "Web Development",
    databases:   "Databases",
    networks:    "Systems & Networks",
    simulation:  "Simulation & Real-time",
    tools:       "Tools",

    tagOOP:         "OOP",
    tagMVC:         "MVC Architecture",
    tagAPI:         "REST API",
    tagDistributed: "Distributed Systems",
    tagRefactoring: "Refactoring",
    tagResponsive:  "Responsive Design",

    /* --- Projects --- */
    projectsKicker:   "PROJECTS",
    projectsTitle:    "Projects",
    projectsSubtitle: "Academic, personal and hackathon projects, sorted by field.",

    /* --- Tabs --- */
    tabHackathon: "Hackathon",
    tabDev: "Software development",
    tabWeb: "Web",
    tabNetwork: "Networks & cybersecurity",
    tabEmbedded: "Embedded & IoT",
    tabData: "Data & simulation",

    /* --- Badges and buttons --- */
    badgeHackathon: "24-hour hackathon",
    badgeTeam: "Team project",
    badgePerso: "Personal project",
    btnLive: "View live",

    /* --- Tags --- */
    tagAI: "AI",
    tagElectronics: "Electronics",
    tagModeling: "Modeling",
    tagSimulation: "Simulation",
    tagSignal: "Signal",

    /* --- Hackathon --- */
    groupHackathonTitle: "Hack4Good | ADEME",
    groupHackathonDesc:  "24 hours to design and deliver a solution, with a team formed on the spot.",

    pEcoPromptTitle: "EcoPrompt",
    pEcoPromptMeta:  "HTML, CSS, JavaScript",
    pEcoPromptDesc:
      "Web tool that estimates the energy and carbon impact of a prompt sent to an AI, to encourage more sustainable use.",

    pNeuroChatTitle: "NeuroChat",
    pNeuroChatMeta:  "Python, Gemini API, CustomTkinter",
    pNeuroChatDesc:
      "Assistant that automatically picks the right Gemini model for the complexity of each question (score from 0 to 100), with automatic fallback on failure.",

    /* --- Software development --- */
    groupDevTitle: "Software development",
    groupDevDesc:  "Applications and games in Python and C++, built on an architecture designed to evolve.",

    pAlternTrackTitle: "AlternTrack",
    pAlternTrackMeta:  "Python (Flask), PostgreSQL (Supabase), Gemini API, Bootstrap",
    pAlternTrackDesc:
      "Web app for tracking work-study applications. An AI (Gemini, with Groq as backup) extracts the key details from job offers. Multi-user, PDF export, mobile-first.",

    pGameOfLifeTitle: "Game of Life",
    pGameOfLifeMeta:  "C++, SFML, MVC, design patterns",
    pGameOfLifeDesc:
      "Object-oriented Game of Life in C++: MVC architecture, Observer and Strategy patterns, console and graphical display, unit tests.",

    pSnakeTitle: "Snake",
    pSnakeMeta:  "C++17, SFML, UML",
    pSnakeDesc:
      "Snake in C++17: game loop, state management, collisions and progressive difficulty, with an architecture documented in UML.",

    /* --- Web --- */
    groupWebTitle: "Web",
    groupWebDesc:  "Full web applications, from the database to deployment.",

    pWebPlatformTitle: "Internship platform",
    pWebPlatformMeta:  "PHP, MySQL, JavaScript, Docker",
    pWebPlatformDesc:
      "Internship search website with 4 roles (admin, tutor, student, visitor), advanced search, applications and a wish list. MVC architecture, Docker deployment.",

    /* --- Networks & cybersecurity --- */
    groupReseauTitle: "Networks & cybersecurity",
    groupReseauDesc:  "Design and security of network and system infrastructures across multiple sites.",

    pNeoLinkTitle: "NeoLink Industries: secure multi-site IT system",
    pNeoLinkMeta:  "Proxmox, Active Directory, OPNsense, PowerShell, Zabbix",
    pNeoLinkDesc:
      "Complete overhaul of the IT system of a 75-employee industrial SME across 2 sites. Proxmox lab of around fifteen VMs: VLAN-segmented network, 3 firewalls with a flow matrix, redundant AD with an RODC at the remote site, PKI, site-to-site VPN, Zabbix monitoring and 10 PowerShell scripts that automate the account lifecycle.",

    pFunkyTownTitle: "FunkyTown: multi-site network",
    pFunkyTownMeta:  "Cisco Packet Tracer, VLAN, routing, IPv6",
    pFunkyTownDesc:
      "Design of a multi-site network: VLANs, inter-VLAN routing, DHCP/DNS, Wi-Fi, secure SSH access and an IPv6 link to a datacenter.",

    /* --- Embedded & IoT --- */
    groupEmbarqueTitle: "Embedded & IoT",
    groupEmbarqueDesc:  "Arduino prototypes that bring together sensors, electronics and code.",

    pWeatherTitle: "Worldwide Weather Watcher",
    pWeatherMeta:  "Arduino, sensors, SD card, RTC",
    pWeatherDesc:
      "Embedded weather station: sensors, timestamping, CSV logging to an SD card, several operating modes and a CRC-checked EEPROM backup.",

    pStrongboxTitle: "Strongbox 3000",
    pStrongboxMeta:  "Arduino, combinational logic, electronics",
    pStrongboxDesc:
      "Secure safe prototype: combinational logic (Karnaugh maps), a validation circuit and an Arduino authentication program.",

    /* --- Data & simulation --- */
    groupDataTitle: "Data & simulation",
    groupDataDesc:  "Databases, physics simulations and signal processing.",

    pAirTitle: "Air quality",
    pAirMeta:  "MySQL, modeling, SQL",
    pAirDesc:
      "Database that centralizes public sensor measurements: conceptual and logical data modeling, advanced queries and access rights management.",

    pFastTitle: "Fast & Furious",
    pFastMeta:  "Python, Jupyter, physical modeling",
    pFastDesc:
      "Simulation of a track (slope, loop, jump): minimum speed calculations and comparison of physical models.",

    pEscapeTitle: "Escape No Game",
    pEscapeMeta:  "Python, signal processing",
    pEscapeDesc:
      "Proof of concept for sending a message through high-frequency sound: transmit/receive chain, filtering and frequency analysis.",

    /* --- Work-study search --- */
    altTitle: "Work-study search",
    altTrainingLabel: "Program",
    altTraining: "Computer engineering degree, CESI Rouen (2026-2029)",
    altDurationLabel: "Duration",
    altDuration: "3 years",
    altAvailabilityLabel: "Availability",
    altAvailability: "Available now, ready to sign",
    altFieldsLabel: "Fields",
    altFields: "Software development, web, systems and networks",
    altLocationLabel: "Location",
    altLocation: "Rouen and surrounding area",
    altRhythmLabel: "Schedule",
    altRhythmFallback: "Schedule available on request",
    altDownload: "Download my CV",

    /* --- Contact --- */
    contactTitle:        "Contact",
    contactSubtitle:     "To talk about a work-study position, email or call me.",
    contactInfoTitle:    "Contact Information",
    contactInfoSubtitle: "Available now for a 3-year work-study position.",

    emailLabel:    "Email",
    phoneLabel:    "Phone",
    githubLabel:   "GitHub",
    linkedinLabel: "LinkedIn",
    vimeoLabel:    "Vimeo"
  }
};