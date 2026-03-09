window.CONFIG = {

  /* ─── IDENTITÉ CLIENT ─── */
  client: {
    name:    "Cabinet ARC",
    initials:"ARC",
    tagline: "Recouvrement de créances B2B · 82% taux de recouvrement · 1,2 Md€ récupérés (2024) · 35 ans d'expertise",
    colors: {
      primary:   "#0F1E3C",   /* navy cabinet           */
      secondary: "#1565C0",   /* bleu institutionnel    */
      accent:    "#0E7C43"    /* vert recouvrement      */
    }
  },

  /* ─── SLIDE 1 — COVER ─── */
  cover: {
    headline:  "H'appi pour Cabinet ARC",
    sub:       "Un assistant conversationnel sur votre portail client — vos créanciers suivent leurs dossiers, déposent de nouvelles créances et accèdent à vos 35 ans d'expertise sans solliciter votre équipe",
    chips: [
      { label: "📋 Suivi de dossier 24h/24"              },
      { label: "📂 Dépôt de créance guidé"               },
      { label: "🔍 Renseignement solvabilité on demand"  },
      { label: "⚖️ 1er bot recouvrement de France"       }
    ],
    presenter: "Nicolas Bayonne",
    role:      "Fondateur H'appi",
    contact:   "nbayonne76@gmail.com · contact@happi-bot.com",
    date:      "Mars 2026"
  },

  /* ─── SLIDE 2 — PROBLÈME ─── */
  problems: [
    {
      icon:  "📞",
      title: "Vos chargés de dossier mobilisés sur des questions de statut",
      desc:  "Vos clients B2B (ETI, grands comptes, CAC40) contactent régulièrement votre équipe pour connaître l'avancement de leurs dossiers : paiement reçu ? Mise en demeure envoyée ? Procédure judiciaire engagée ? Sans canal automatisé, ces demandes occupent vos collaborateurs au détriment des actions à forte valeur ajoutée — la négociation et la procédure."
    },
    {
      icon:  "📂",
      title: "Dépôt de nouvelles créances chronophage et peu structuré",
      desc:  "Chaque nouveau dossier nécessite la collecte d'informations multiples : identité du débiteur, montant, date d'échéance, pièces justificatives, contexte commercial. Sans formulaire conversationnel guidé, vos clients transmettent des dossiers incomplets, générant des allers-retours et allongeant les délais de prise en charge."
    },
    {
      icon:  "🔍",
      title: "Expertise solvabilité et processus de recouvrement peu accessibles",
      desc:  "Vos clients ont des questions récurrentes avant de vous confier un dossier : quelle est la procédure ? Quels délais ? Quels honoraires ? Peut-on vérifier la solvabilité d'un débiteur avant ? Ces informations existent mais nécessitent un interlocuteur humain — frein à la conversion de nouveaux clients."
    }
  ],

  /* ─── SLIDE 3 — SOLUTION ─── */
  features: [
    {
      icon:  "📋",
      title: "Suivi de dossier 24h/24 via interface conversationnelle",
      desc:  "Connecté à votre portail GIRCNET, le bot permet à vos clients de suivre en temps réel l'état de chaque créance : relance amiable envoyée, réponse débiteur, mise en demeure, échéancier accepté, procédure judiciaire engagée. Réduction estimée de 60% des appels de statut sur vos chargés de dossier.",
      tag:   "En production"
    },
    {
      icon:  "📂",
      title: "Dépôt de créance guidé : dossier complet dès la première transmission",
      desc:  "Le bot accompagne le client étape par étape dans la constitution du dossier : informations débiteur, montant et ancienneté de la créance, pièces justificatives requises, contexte et historique commercial. Votre équipe reçoit un dossier structuré et complet — traitement immédiat, sans aller-retour.",
      tag:   "En production"
    },
    {
      icon:  "🔍",
      title: "FAQ recouvrement + renseignement solvabilité on demand",
      desc:  "Processus amiable vs judiciaire, délais moyens, taux de recouvrement par profil de débiteur, honoraires, investigation commerciale et solvabilité — accessibles en quelques secondes. Vos prospects et clients accèdent à 35 ans d'expertise sans décrocher le téléphone.",
      tag:   "Phase 2"
    }
  ],

  /* ─── SLIDE 4 — DÉMO CHATBOT ─── */
  chatbot: {
    name:    "Assistant H'appi · Cabinet ARC",
    welcome: "Bonjour et bienvenue chez Cabinet ARC. ⚖️\nJe suis votre assistant recouvrement. Comment puis-je vous aider ?",
    steps: {
      start: {
        opts: [
          ["📋 Suivre un dossier en cours",           "dossier"],
          ["📂 Déposer une nouvelle créance",          "depot"],
          ["🔍 Renseignement solvabilité",             "solvabilite"],
          ["❓ Comment fonctionne le recouvrement",    "faq"],
          ["🎓 Formation & audit crédit",              "formation"],
          ["📞 Contacter mon chargé de dossier",       "contact"]
        ]
      },

      /* ── DOSSIER ── */
      dossier: {
        fan: "📋 Suivre un dossier en cours",
        bot: "Je consulte l'état de votre dossier. Quelle information souhaitez-vous ?",
        opts: [
          ["📊 Statut global du dossier",             "dossier_statut"],
          ["💶 Paiements reçus",                      "dossier_paiements"],
          ["📨 Dernière action effectuée",            "dossier_action"],
          ["⚖️ Procédure judiciaire",                 "dossier_judiciaire"],
          ["← Retour",                                "start"]
        ]
      },
      dossier_statut: {
        fan: "📊 Statut global",
        bot: "Indiquez-moi votre référence dossier (format ARC-XXXXX) ou le nom de votre société — je consulte l'état en temps réel : phase amiable ou judiciaire, montant recouvré à date, prochaine étape planifiée et délai estimé de clôture.",
        opts: [["← Retour", "start"]]
      },
      dossier_paiements: {
        fan: "💶 Paiements reçus",
        bot: "Je consulte l'historique des encaissements sur votre dossier. Indiquez-moi votre référence — montant total recouvré, date des derniers paiements et ventilation par débiteur vous sont transmis instantanément.",
        opts: [["← Retour", "start"]]
      },
      dossier_action: {
        fan: "📨 Dernière action",
        bot: "Je récupère le détail de la dernière action effectuée sur votre dossier : mise en demeure envoyée, réponse débiteur reçue, proposition d'échéancier, huissier mandaté… Indiquez-moi votre référence dossier.",
        opts: [["← Retour", "start"]]
      },
      dossier_judiciaire: {
        fan: "⚖️ Procédure judiciaire",
        bot: "Je consulte l'avancement de la procédure judiciaire en cours. Référence de l'injonction de payer, date d'audience si applicable, état de la signification et étapes suivantes vous sont transmis. Indiquez-moi votre référence dossier.",
        opts: [["← Retour", "start"]]
      },

      /* ── DÉPÔT ── */
      depot: {
        fan: "📂 Déposer une nouvelle créance",
        bot: "Je vous guide dans la constitution de votre dossier. Quel est le profil de votre débiteur ?",
        opts: [
          ["🏢 Société (B2B)",                        "depot_societe"],
          ["👤 Particulier (B2C)",                    "depot_particulier"],
          ["🌍 Débiteur à l'étranger",                "depot_international"],
          ["← Retour",                                "start"]
        ]
      },
      depot_societe: {
        fan: "🏢 Débiteur société",
        bot: "Pour un débiteur société, voici les pièces nécessaires :\n\n• Nom et SIRET de la société débitrice\n• Factures impayées (PDF) avec dates d'échéance\n• Bon de commande ou contrat si disponible\n• Historique des relances effectuées\n• Montant total TTC réclamé\n\nJe prépare votre dossier et le transmets à notre équipe — prise en charge sous 24h ouvrées.",
        opts: [["📅 Prendre rendez-vous", "contact"], ["← Retour", "start"]]
      },
      depot_particulier: {
        fan: "👤 Débiteur particulier",
        bot: "Pour un débiteur particulier, les pièces requises sont :\n\n• Nom, prénom et adresse du débiteur\n• Justificatif de la créance (facture, contrat, bon de commande)\n• Montant réclamé et date d'échéance\n• Historique des relances si déjà effectuées\n\nNotre équipe analyse la recouvrabilité et vous revient sous 48h avec notre stratégie recommandée.",
        opts: [["← Retour", "start"]]
      },
      depot_international: {
        fan: "🌍 Débiteur à l'étranger",
        bot: "Cabinet ARC dispose d'un réseau de 150+ huissiers et correspondants judiciaires à l'international (Europe, Asie, Afrique, États-Unis). Pour un débiteur étranger, indiquez-moi le pays concerné et le montant — notre équipe internationale évalue la faisabilité et les délais spécifiques à la juridiction.",
        opts: [["← Retour", "start"]]
      },

      /* ── SOLVABILITÉ ── */
      solvabilite: {
        fan: "🔍 Renseignement solvabilité",
        bot: "Cabinet ARC propose des services d'investigation commerciale avant engagement. Que souhaitez-vous vérifier ?",
        opts: [
          ["🏢 Solvabilité d'une société",            "solv_societe"],
          ["👤 Solvabilité d'un particulier",         "solv_particulier"],
          ["📊 Audit portefeuille créances",           "solv_audit"],
          ["← Retour",                                "start"]
        ]
      },
      solv_societe: {
        fan: "🏢 Solvabilité société",
        bot: "Notre service d'investigation commerciale vérifie la santé financière d'une société avant que vous lui accordiez un crédit ou livriez une commande importante. Bilan, endettement, incidents de paiement, dirigeants, structure juridique — rapport complet sous 48-72h. Indiquez-moi le nom ou SIRET de la société concernée.",
        opts: [["← Retour", "start"]]
      },
      solv_particulier: {
        fan: "👤 Solvabilité particulier",
        bot: "Notre investigation sur particulier vérifie la capacité de remboursement avant engagement. Revenus, patrimoine immobilier, incidents bancaires connus — rapport confidentiel sous 48h dans le respect des règles RGPD. Indiquez-moi vos besoins.",
        opts: [["← Retour", "start"]]
      },
      solv_audit: {
        fan: "📊 Audit portefeuille",
        bot: "Notre service d'audit analyse votre portefeuille de créances existant pour identifier les créances prioritaires, les débiteurs solvables et la stratégie optimale de recouvrement. Idéal pour les entreprises avec plus de 20 créances actives. Un expert vous contacte sous 24h.",
        opts: [["← Retour", "start"]]
      },

      /* ── FAQ ── */
      faq: {
        fan: "❓ Comment fonctionne le recouvrement",
        bot: "Quelle information souhaitez-vous ?",
        opts: [
          ["📋 Processus amiable vs judiciaire",      "faq_process"],
          ["⏱️ Délais moyens de recouvrement",        "faq_delais"],
          ["💶 Honoraires et tarification",            "faq_honoraires"],
          ["📊 Taux de recouvrement",                  "faq_taux"],
          ["← Retour",                                "start"]
        ]
      },
      faq_process: {
        fan: "📋 Processus amiable vs judiciaire",
        bot: "Le recouvrement se déroule en deux phases :\n\n🤝 Phase amiable (0-90 jours) : relances téléphoniques, lettres de mise en demeure, négociation d'échéancier. 82% de nos dossiers se règlent à cette étape.\n\n⚖️ Phase judiciaire : si le débiteur ne répond pas, injonction de payer, saisie sur compte ou salaire, hypothèque judiciaire. Nos 40+ juristes spécialisés pilotent l'intégralité de la procédure.",
        opts: [["← Retour", "start"]]
      },
      faq_delais: {
        fan: "⏱️ Délais moyens",
        bot: "Les délais varient selon le profil du débiteur :\n\n• Recouvrement amiable : 30 à 90 jours en moyenne\n• Injonction de payer : 2 à 4 mois\n• Procédure judiciaire contentieuse : 6 à 18 mois\n\nNotre taux de recouvrement de 82% est majoritairement atteint en phase amiable, ce qui minimise les délais pour nos clients.",
        opts: [["← Retour", "start"]]
      },
      faq_honoraires: {
        fan: "💶 Honoraires",
        bot: "Cabinet ARC fonctionne sur un modèle au résultat : nos honoraires sont calculés en pourcentage des sommes effectivement recouvrées. Pas de recouvrement = pas d'honoraires. Le taux varie selon le montant de la créance, l'ancienneté et le profil du débiteur. Un expert vous transmet une proposition personnalisée sous 24h.",
        opts: [["📞 Contacter mon chargé de dossier", "contact"], ["← Retour", "start"]]
      },
      faq_taux: {
        fan: "📊 Taux de recouvrement",
        bot: "En 2024, Cabinet ARC affiche un taux de recouvrement de 82% sur les créances confiées, pour un total de 1,2 milliard d'euros récupérés. Nous sommes membres AFDCC et DFCG, et maintenons un score de satisfaction client de 8,5/10. Ces résultats reflètent 35 ans d'expertise et un réseau de 150+ correspondants en France et à l'international.",
        opts: [["← Retour", "start"]]
      },

      /* ── FORMATION ── */
      formation: {
        fan: "🎓 Formation & audit crédit",
        bot: "Cabinet ARC propose des formations et audits pour renforcer votre gestion du crédit client. Quel est votre besoin ?",
        opts: [
          ["📚 Formation gestion du crédit",          "form_credit"],
          ["🔎 Audit processus de recouvrement interne","form_audit"],
          ["← Retour",                                "start"]
        ]
      },
      form_credit: {
        fan: "📚 Formation gestion du crédit",
        bot: "Nos formations couvrent la prévention des impayés, les techniques de relance, le droit des procédures collectives et la gestion des litiges commerciaux. Disponibles en inter-entreprises (Paris) ou intra-entreprise (sur site). Indiquez-moi votre secteur et la taille de votre équipe — un programme adapté vous est proposé sous 48h.",
        opts: [["← Retour", "start"]]
      },
      form_audit: {
        fan: "🔎 Audit interne",
        bot: "Notre audit de processus analyse vos délais de paiement moyens, vos procédures de relance, vos conditions générales de vente et votre politique de crédit client. Nous identifions les points de friction et vous proposons un plan d'action concret. Idéal pour les entreprises avec un DSO supérieur à 45 jours.",
        opts: [["← Retour", "start"]]
      },

      /* ── CONTACT ── */
      contact: {
        fan: "📞 Contacter mon chargé de dossier",
        bot: "Je vous mets en relation avec le bon interlocuteur. Quel est votre besoin ?",
        opts: [
          ["📋 Dossier en cours — urgence",           "contact_urgence"],
          ["🆕 Nouveau client — premier contact",     "contact_nouveau"],
          ["🌍 Dossier international",                "contact_intl"],
          ["← Retour",                                "start"]
        ]
      },
      contact_urgence: {
        fan: "📋 Urgence dossier",
        bot: "Je transmets votre demande en urgence à votre chargé de dossier. Indiquez-moi votre référence dossier, votre nom et la nature de l'urgence — votre interlocuteur vous rappelle dans l'heure.",
        opts: [["← Retour", "start"]]
      },
      contact_nouveau: {
        fan: "🆕 Nouveau client",
        bot: "Bienvenue chez Cabinet ARC. Je transmets vos coordonnées à notre équipe commerciale — un expert recouvrement vous contacte sous 24h pour un premier échange gratuit et sans engagement. Indiquez-moi votre nom, société et numéro de téléphone.",
        opts: [["← Retour", "start"]]
      },
      contact_intl: {
        fan: "🌍 Dossier international",
        bot: "Notre équipe internationale gère les créances dans toute l'Europe, en Asie, Afrique et aux États-Unis via notre réseau de 150+ correspondants judiciaires. Indiquez-moi le pays du débiteur et le montant — notre responsable international vous recontacte sous 48h.",
        opts: [["← Retour", "start"]]
      }
    }
  },

  /* ─── SLIDE 5 — TÉMOIGNAGE CLIENT ─── */
  testimonial: {
    show: true,
    client: {
      name:     "Mobilier de France",
      initials: "MF",
      sector:   "Ameublement · Réseau multi-magasins · SAV & suivi dossiers clients"
    },
    built: [
      { icon: "🤖", title: "Bot qualification et suivi de dossier",  desc: "Triage automatique des demandes entrantes, suivi en temps réel des dossiers — même logique que le portail de suivi de créances ARC" },
      { icon: "📱", title: "Application mobile terrain",              desc: "Suivi d'interventions sur réseau distribué — en production, cohérence avec la couverture nationale ARC (150+ huissiers)" }
    ],
    quote:   "Olivier Bouteiller peut témoigner directement de la qualité de notre travail et de la valeur concrète apportée à leur réseau multi-sites.",
    contact: "Olivier Bouteiller · Référence client Mobilier de France",
    note:    "Coordonnées LinkedIn et téléphone disponibles sur demande"
  },

  /* ─── SLIDE 6 — CONTACT ─── */
  cta: {
    title:    "Prochaine étape",
    subtitle: "30 minutes pour une démo live : votre assistant recouvrement, sur vos vrais dossiers, connecté à votre portail existant",
    chips: [
      "📅 Démo sur vos cas d'usage réels",
      "⚖️ 1er bot recouvrement de France",
      "🔗 Connexion portail GIRCNET existant",
      "🚀 Déploiement en 4 semaines"
    ],
    contact: {
      name:   "Nicolas Bayonne",
      role:   "Fondateur H'appi",
      email:  "nbayonne76@gmail.com",
      email2: "contact@happi-bot.com",
      site:   "happi-bot.com"
    }
  }

};
