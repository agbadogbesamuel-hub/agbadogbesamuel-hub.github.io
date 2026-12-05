/* =============================================================
   FICHIER DE CONTENU DU SITE
   C'est le seul fichier a modifier pour changer le contenu.

   Regles :
   - garder les guillemets autour de chaque texte ;
   - garder les virgules entre les blocs ;
   - pour ecrire un guillemet dans un texte, ecrire \" ;
   - <strong>...</strong> met un mot en gras.

   AJOUTER UN PROJET : copier le modele tout en bas du fichier,
   le coller dans la liste PROJETS, puis le remplir.
   ============================================================= */


/* -------------------------------------------------------------
   1. IDENTITE ET EN-TETE
   ------------------------------------------------------------- */

const IDENTITE = {
  prenom: "Josfrid",
  nom: "Agbadogbe",
  logo: "Josfrid.data",               /* texte en haut a gauche */
  disponibilite: "Ouvert aux opportunités",
  titre: "Data Analyst · BI · Data Engineering",
  titresAnimes: ["Analyse de données", "Tableaux de bord Power BI", "Pipelines de données", "Aide à la décision"],  /* defilent apres "Data Analyst ·" ; [] pour desactiver */
  accroche: "Je transforme des données brutes en décisions claires. SQL, Python et Power BI pour l'analyse, Snowflake, dbt et BigQuery pour des données fiables.",
  photo: "img/photo.jpg",             /* "" pour afficher les initiales a la place */
  badges: [                           /* pastilles autour de la photo (4 au maximum) */
    { court: "SQL", nom: "SQL" },
    { court: "PBI", nom: "Power BI" },
    { court: "Py",  nom: "Python" },
    { court: "dbt", nom: "dbt" }
  ],
  cv: "CV_Josfrid_Samuel_AGBADOGBE_Data_Analyst.pdf",
  courriel: "agbadogbesamuel@gmail.com",
  telephone: "+229 01 52 25 63 39",
  ville: "Cotonou, Bénin",
  liens: [
    { libelle: "GitHub", url: "https://github.com/agbadogbesamuel-hub" },
    { libelle: "LinkedIn", url: "https://www.linkedin.com/in/josfrid-samuel-agbadogbe-baaa142a0" }
  ]
};


/* -------------------------------------------------------------
   2. A PROPOS
   ------------------------------------------------------------- */

const APROPOS = {
  paragraphes: [
    "Formé à la <strong>Recherche Opérationnelle</strong> (Master, IMSP Dangbo), j'aborde chaque analyse avec rigueur : je questionne les résultats avant de conclure, et je cherche toujours ce qu'ils changent pour les équipes.",
    "Chez KPS Groupe, je couvre tout le cycle de la donnée : analyses SQL et Python, KPI, tableaux de bord Power BI, pipelines Snowflake et BigQuery, modèles dbt testés. Mon objectif reste le même : livrer des analyses que les gens utilisent vraiment pour décider."
  ],
  chiffres: [
    { valeur: "14 mois", libelle: "d'expérience data" },
    { valeur: "3", libelle: "certifications" },
    { valeur: "7", libelle: "projets publiés" }
  ]
};


/* -------------------------------------------------------------
   3. COMPETENCES
   icone : base, code, graphique, couches, nuage, cible
   niveau : facultatif, de 0 a 100 (affiche une barre). Laisser
   vide ("") pour ne pas afficher de barre.
   ------------------------------------------------------------- */

const COMPETENCES = [
  { intitule: "SQL", icone: "base", niveau: "", details: "CTE, fenêtrage, vues, procédures stockées" },
  { intitule: "Python", icone: "code", niveau: "", details: "pandas, NumPy, Matplotlib, seaborn, scikit-learn" },
  { intitule: "Power BI", icone: "graphique", niveau: "", details: "Power Query, DAX, tableaux de bord multi-pages" },
  { intitule: "Snowflake & dbt", icone: "couches", niveau: "", details: "Stages S3, Snowpipe, modèles staging et marts, tests" },
  { intitule: "Google Cloud", icone: "nuage", niveau: "", details: "BigQuery, Cloud Storage, Cloud Composer / Airflow" },
  { intitule: "Analyse & statistiques", icone: "cible", niveau: "", details: "KPI, segmentation, tests statistiques, recherche opérationnelle" }
];


/* -------------------------------------------------------------
   4. EXPERIENCE (la plus recente en premier)
   ------------------------------------------------------------- */

const EXPERIENCES = [
  {
    etiquette: "Poste actuel",
    dates: "Oct. 2025 – aujourd'hui",
    poste: "Data Analytics & Engineering",
    structure: "KPS Groupe Bénin, Cotonou",
    points: [
      "Analyse de données métiers en SQL et Python, définition de KPI et tableaux de bord Power BI.",
      "Pipelines Snowflake et BigQuery et modèles dbt testés, des fichiers bruts aux tables prêtes pour le reporting.",
      "Conception de projets pratiques Snowflake et dbt pour les nouvelles promotions."
    ]
  },
  {
    etiquette: "Stage",
    dates: "Août – sept. 2026",
    poste: "Stagiaire Data Analyst",
    structure: "AnalystLab Africa Consulting",
    points: [
      "Rendez-vous manqués d'une clinique : segmentation des patients à risque et modèle détectant 82 % des absences.",
      "Dashboard Power BI de rentabilité et analyse du churn d'un opérateur télécom, avec recommandations à la direction."
    ]
  },
  {
    etiquette: "Stage",
    dates: "Août – sept. 2024",
    poste: "Stagiaire en Recherche Opérationnelle",
    structure: "DECISION SARL, Togo",
    points: [
      "Enquête de satisfaction client : collecte, traitement, analyse et interprétation des données."
    ]
  }
];


/* -------------------------------------------------------------
   5. FORMATION ET CERTIFICATIONS
   ------------------------------------------------------------- */

const FORMATIONS = [
  { dates: "2025", diplome: "Master en Recherche Opérationnelle et Mathématiques d'Aide à la Décision", ecole: "IMSP Dangbo, Bénin" },
  { dates: "2022", diplome: "Licence en Mathématiques Fondamentales", ecole: "Université d'Abomey-Calavi, Bénin" }
];

const CERTIFICATIONS = [
  { intitule: "Associate Data Analyst", organisme: "DataCamp · 2026" },
  { intitule: "Snowflake Hands-On Essentials", organisme: "Snowflake" },
  { intitule: "dbt Fundamentals", organisme: "dbt Labs" }
];


/* -------------------------------------------------------------
   6. PROJETS (affiches dans cet ordre)
   La carte montre : image, titre, resume, outils.
   Le bouton "Voir le détail" ouvre : cadre, parties, donnees.
   ------------------------------------------------------------- */

const PROJETS = [

  {
    id: "healthconnect",
    titre: "Réduire les rendez-vous manqués d'une clinique",
    menu: "Rendez-vous manqués",
    cadre: "HealthConnect Clinic · AnalystLab Africa, Data Analytics Internship · août à septembre 2026",
    resume: "Sur 5 000 rendez-vous, près d'un patient sur deux ne venait pas. Le taux d'absence passe de 29,5 % pour un rendez-vous pris à moins de 7 jours à 71,4 % au-delà de 45 jours.",
    parties: [
      { titre: "Question", texte: "Comment utiliser les données pour réduire les absences et mieux cibler les rappels ?" },
      { titre: "Démarche", texte: "Nettoyage et analyse exploratoire, tests du Chi² sur les facteurs d'absence, segmentation des patients par niveau de risque, régression logistique validée en 5 plis, ajustement du seuil de décision pour détecter 82 % des absences." },
      { titre: "Recommandation", texte: "Un protocole de rappel à trois niveaux (appel personnel, double SMS, SMS standard), un rappel intermédiaire pour les réservations de plus de 30 jours, et un pilote de 8 semaines avec groupe témoin. Le modèle sert à prioriser, jamais à exclure un patient." }
    ],
    image: "img/health.jpg",
    legende: "Tableau de bord final présenté à la direction de la clinique.",
    outils: ["Python", "pandas", "scikit-learn", "Matplotlib", "Statistiques"],
    travail: "Projet suivi sur 5 semaines, du cadrage à la présentation finale.",
    donnees: "Jeu de données fictif fourni par le programme.",
    liens: [{ libelle: "Code et rapports sur GitHub", url: "https://github.com/agbadogbesamuel-hub/healthconnect-noshow-analysis" }]
  },

  {
    id: "superstore",
    titre: "Diagnostic de rentabilité d'un distributeur mondial",
    menu: "Dashboard Power BI",
    cadre: "Global Superstore · AnalystLab Africa · août 2026",
    resume: "12,6 M€ de ventes analysés : 30 % des commandes sont à perte, et une seule sous-catégorie, Tables, détruit de la marge (−8,5 %) alors qu'elle est la plus remisée.",
    parties: [
      { titre: "Démarche", texte: "Préparation des données dans Power Query, 14 mesures DAX dont la croissance annuelle (table calendrier, SAMEPERIODLASTYEAR), dashboard de 4 pages aux filtres synchronisés : vue exécutive, rentabilité, tendances et remises, produits et clients." },
      { titre: "Résultats", texte: "Technology représente 37,5 % des ventes mais 45 % du profit, Furniture 32,5 % des ventes pour 19 % du profit. Six recommandations priorisées pour la direction, dont un audit de la sous-catégorie Tables et un suivi trimestriel des marges." }
    ],
    image: "img/superstore.jpg",
    legende: "Page « Overview » du dashboard Power BI.",
    outils: ["Power BI", "Power Query", "DAX"],
    donnees: "Global Superstore (Kaggle), 51 290 lignes de commande, 2011 à 2014.",
    liens: [{ libelle: "Dashboard et rapports sur GitHub", url: "https://github.com/agbadogbesamuel-hub/global-superstore-bi-dashboard-week3" }]
  },

  {
    id: "churn",
    titre: "Comprendre pourquoi les clients résilient",
    menu: "Churn télécom",
    cadre: "Opérateur télécom · AnalystLab Africa · août 2026",
    resume: "26,5 % des 7 043 clients sont partis. Les clients au mois résilient dix fois plus que ceux engagés sur deux ans (environ 42 % contre 3 %).",
    parties: [
      { titre: "Démarche", texte: "Inspection et nettoyage des données, analyse par type de contrat, ancienneté, services souscrits et moyen de paiement, neuf visualisations, rapport et présentation pour la direction." },
      { titre: "Recommandations", texte: "Inciter aux contrats longs, faire migrer les payeurs par chèque électronique (environ 45 % de churn) vers le prélèvement automatique, renforcer l'accompagnement des six premiers mois." }
    ],
    image: "img/churn.jpg",
    legende: "Le type de contrat, premier facteur de churn (extrait de la présentation à la direction).",
    outils: ["Python", "pandas", "seaborn", "Jupyter"],
    donnees: "Telco Customer Churn (Kaggle).",
    liens: [{ libelle: "Notebook et rapports sur GitHub", url: "https://github.com/agbadogbesamuel-hub/telco-customer-churn-week1" }]
  },

  {
    id: "afromarket",
    titre: "Analyse des ventes d'une marketplace ouest-africaine",
    menu: "AfroMarket",
    cadre: "AfroMarket · KPS Groupe · 2025",
    resume: "1 500 commandes et 3,15 M€ analysés sur 22 mois, après nettoyage de 11 fichiers sources et conversion des montants XOF et USD en euros.",
    parties: [
      { titre: "Démarche", texte: "Normalisation des dates et des textes, suppression des doublons, validation des clés, base SQLite relationnelle, quatre vues SQL analytiques et graphiques générés en Python." },
      { titre: "Résultats", texte: "Évolution du chiffre d'affaires mensuel, produits les plus rentables, clients à plus forte valeur, produits les plus retournés et coût des remboursements." }
    ],
    image: "img/afro.jpg",
    legende: "Chiffre d'affaires mensuel en euros.",
    outils: ["SQL", "SQLite", "Python", "pandas"],
    donnees: "Données synthétiques.",
    liens: [{ libelle: "Code sur GitHub", url: "https://github.com/agbadogbesamuel-hub/AfroMarket-project" }]
  },

  {
    id: "scoring",
    titre: "Score de risque crédit calculé chaque matin",
    menu: "Scoring crédit",
    cadre: "Banque digitale fictive · Google Cloud · 2026",
    resume: "Après une acquisition, trois systèmes aux formats différents devaient produire un score de risque unique par client : VERT, ORANGE ou ROUGE selon le taux d'endettement.",
    parties: [
      { titre: "Réalisation", texte: "Intégration d'un export CRM, d'une API de prêts en JSON imbriqué et d'un flux de transactions. Architecture Bronze / Silver / Gold sur BigQuery, tables partitionnées et clusterisées, procédures stockées de calcul, pipeline Cloud Composer planifié à 6 h, infrastructure déployée avec Terraform." }
    ],
    image: "img/bank.jpg",
    legende: "Le pipeline dans Airflow : chargement, transformation, scoring, validation.",
    outils: ["BigQuery", "Cloud Storage", "Cloud Composer", "Airflow", "Terraform"],
    liens: [{ libelle: "Code et documentation sur GitHub", url: "https://github.com/agbadogbesamuel-hub/bank-risk-scoring" }]
  },

  {
    id: "fashionhub",
    titre: "Plateforme analytique e-commerce",
    menu: "FashionHub",
    cadre: "FashionHub · Snowflake et dbt · 2026",
    resume: "Des données brutes stockées sur AWS S3 jusqu'aux rapports de segmentation clients, de performance produits et de ROI marketing.",
    parties: [
      { titre: "Réalisation", texte: "Ingestion vers Snowflake, modèle en étoile dbt (staging, dimensions, faits), 19 tests de qualité, rapports prêts pour la BI, sécurité par rôles." }
    ],
    image: "img/fashion.jpg",
    legende: "Lignage dbt, des sources aux rapports.",
    outils: ["Snowflake", "dbt", "AWS S3", "Python"],
    liens: [{ libelle: "Code sur GitHub", url: "https://github.com/agbadogbesamuel-hub/FashionHub_Project" }]
  },

  {
    id: "mutuelle",
    titre: "Reste à charge des patients : réel contre simulé",
    menu: "MutuelleProtect",
    cadre: "MutuelleProtect · mutuelle santé fictive · Snowflake",
    resume: "Comparer le reste à charge réellement payé par les patients avec les simulations faites dans l'application mobile, par gamme de contrat.",
    parties: [
      { titre: "Réalisation", texte: "Chargement de fichiers CSV, JSON et AVRO depuis S3, identifiants sensibles hachés en SHA-256 dès l'ingestion, couches Bronze et Silver, datamart de comparaison." }
    ],
    image: "img/mutuelle.jpg",
    legende: "Lignage des données, de la couche Bronze au datamart.",
    outils: ["Snowflake", "SQL", "AWS S3"],
    liens: [{ libelle: "Code sur GitHub", url: "https://github.com/agbadogbesamuel-hub/mutuelleprotect" }]
  }

];




/* -------------------------------------------------------------
   MODELE DE PROJET A COPIER
   (copier de { jusqu'a }, puis le coller dans PROJETS)

  {
    id: "mon-projet",               // sans espace ni accent, unique
    titre: "Titre du projet",
    cadre: "Contexte · structure · date",
    resume: "Le constat principal, en une ou deux phrases.",
    parties: [
      { titre: "Question", texte: "..." },
      { titre: "Démarche", texte: "..." },
      { titre: "Résultats", texte: "..." }
    ],
    image: "img/mon-image.jpg",     // ou "" si pas d'image
    legende: "Légende de l'image.",
    outils: ["SQL", "Python"],
    travail: "",                    // conditions de réalisation
    donnees: "",                    // origine des données
    liens: [{ libelle: "Code sur GitHub", url: "https://github.com/..." }]
  },

   ------------------------------------------------------------- */
