import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// ============================================
// RESSOURCES DE TRADUCTION - FRANÇAIS
// ============================================

const fr = {
  translation: {

    toast: {
      copied: "Copié !",
      link_copied: "Lien copié dans le presse-papier",
      favorite_added: "Ajouté aux favoris",
      favorite_removed: "Retiré des favoris",
      error: "Une erreur est survenue",
    },

    // ============================================
    // LOGIN - CLÉS AJOUTÉES
    // ============================================
    login: {
        subtitle: 'Gestion de flotte intelligente',
        performance_mode: 'Mode Performance',
        username: "Nom d'utilisateur",
        username_placeholder: "Entrez votre nom d'utilisateur",
        password: 'Mot de passe',
        password_placeholder: 'Entrez votre mot de passe',
        forgot_password: 'Mot de passe oublié ?',
        loading: 'Connexion en cours...',
        success: 'Connexion réussie !',
        button: 'Démarrer',
        button_short: 'Démarrer',
        biometric: 'Biométrique',
        magic_link: 'Lien magique',
        or_continue: 'Ou continuez avec',
        no_account: "Pas encore de compte ?",
        register: "S'inscrire",
        system_online: 'Système en ligne',
        encrypted: 'Chiffré SSL',
        performance: 'Performance',
        powered_by: 'Propulsé par',
    },

    // ============================================
    // NAVIGATION
    // ============================================
    nav: {
      home: 'Accueil',
      vehicles: 'Véhicules',
      rentals: 'Locations',
      sales: 'Ventes',
      services: 'Services',
      dashboard: 'Tableau de bord',
      profile: 'Profil',
      settings: 'Paramètres',
      logout: 'Déconnexion',
      login: 'Connexion',
      register: 'Inscription',
      brands: 'Marques',
      categories: 'Catégories',
      users: 'Utilisateurs',
      reviews: 'Avis',
      help: 'Aide',
      security: 'Sécurité',
    },

    // ============================================
    // COMMUN
    // ============================================
    common: {
      loading: 'Chargement...',
      error: 'Erreur',
      success: 'Succès',
      save: 'Enregistrer',
      cancel: 'Annuler',
      delete: 'Supprimer',
      edit: 'Modifier',
      view: 'Voir',
      favorite: "Favori",
      add_to_favorites: "Ajouter aux favoris",
      remove_from_favorites: "Retirer des favoris",
      copied: "Copié !",
      copy_link: "Copier le lien",
      search: 'Rechercher',
      filter: 'Filtrer',
      reset: 'Réinitialiser',
      apply: 'Appliquer',
      close: 'Fermer',
      back: 'Retour',
      next: 'Suivant',
      previous: 'Précédent',
      confirm: 'Confirmer',
      yes: 'Oui',
      no: 'Non',
      all: 'Tous',
      none: 'Aucun',
      actions: 'Actions',
      status: 'Statut',
      categories: 'Categories',
      date: 'Date',
      time: 'Heure',
      share: 'Transférer',
      created_at: 'Créé le',
      updated_at: 'Modifié le',
      unknown: 'Inconnu',
      unspecified: 'Non spécifié',
      not_available: 'Non disponible',
      see_all: 'Voir tout',
      showing: 'Affichage de',
      to: 'à',
      of: 'sur',
      items: 'éléments',
      per_page: 'par page',
      total: 'Total',
      more: 'Plus',
      less: 'Moins',
      refresh: 'Actualiser',
      user: 'Utilisateur',
      legal: 'Mentions légales',
      privacy: 'Politique de confidentialité',
      version: 'Version',
      system: 'Système',
      operational: 'Opérationnel',
      no_results: 'Aucun résultat',
      no_data: 'Aucune donnée disponible',
      try_again: 'Réessayer',
      confirm_delete: 'Confirmer la suppression',
      cancel_delete: 'Annuler la suppression',
    },

    // ============================================
    // SIDEBAR
    // ============================================
    sidebar: {
      dashboard: 'Tableau de bord',
      vehicles: 'Véhicules',
      rentals: 'Locations',
      sales: 'Ventes',
      menu: 'Menu',
      toggle_sidebar: 'Basculer la sidebar',
      users: 'Utilisateurs',
      services: 'Services',
      reviews: 'Avis',
      settings: 'Paramètres',
      profile: 'Profil',
      logout: 'Déconnexion',
      collapse: 'Réduire',
      expand: 'Agrandir',
      brands: 'Marques',
      categories: 'Catégories',
      administration: 'Administration',
    },

    // ============================================
    // HEADER
    // ============================================
    header: {
      search: 'Rechercher...',
      notifications: 'Notifications',
      profile: 'Profil',
      settings: 'Paramètres',
      logout: 'Déconnexion',
      no_notifications: 'Aucune notification',
      mark_all_read: 'Tout marquer comme lu',
      menu: 'Ouvrir la navigation',
      security: 'Sécurité',
      help: 'Aide',
      theme: 'Thème',
      language: 'Langue',
    },

    // ============================================
    // AUTHENTIFICATION
    // ============================================
    auth: {
      login: 'Connexion',
      register: 'Inscription',
      forgot_password: 'Mot de passe oublié',
      reset_password: 'Réinitialiser le mot de passe',
      email: 'Email',
      username: "Nom d'utilisateur",
      password: 'Mot de passe',
      confirm_password: 'Confirmer le mot de passe',
      remember_me: 'Se souvenir de moi',
      login_button: 'Se connecter',
      register_button: "S'inscrire",
      reset_button: 'Réinitialiser',
      already_have_account: 'Déjà un compte ?',
      dont_have_account: "Pas encore de compte ?",
      login_success: 'Connexion réussie',
      register_success: 'Inscription réussie',
      logout_success: 'Déconnexion réussie',
      welcome_back: 'Bon retour !',
      welcome: 'Bienvenue',
      login_error: 'Erreur de connexion',
      invalid_credentials: 'Identifiants invalides',
      required_field: 'Ce champ est requis',
      password_min_length: 'Le mot de passe doit contenir au moins 8 caractères',
      password_mismatch: 'Les mots de passe ne correspondent pas',
      email_invalid: 'Email invalide',
      username_min_length: "Le nom d'utilisateur doit contenir au moins 3 caractères",
      vehicle_management: 'Gestion des Véhicules',
      login_subtitle: 'Connectez-vous à votre compte pour continuer',
      password_placeholder: '••••••••',
      password_requirements: {
        min_length: 'Au moins 8 caractères',
        uppercase_lowercase: 'Majuscules et minuscules',
        digit: 'Au moins un chiffre',
        special_char: 'Au moins un caractère spécial (!@#$%^&*)',
        password_strength: 'Force du mot de passe',
        weak: 'Faible',
        medium: 'Moyen',
        strong: 'Fort',
        very_strong: 'Très fort',
      },
      field_errors: {
        username_required: "Le nom d'utilisateur est obligatoire.",
        email_required: "L'email est obligatoire.",
        password_required: 'Le mot de passe est obligatoire.',
        password_mismatch: 'Les mots de passe ne correspondent pas.',
        username_min_length: "Le nom d'utilisateur doit contenir au moins 3 caractères.",
        email_invalid: 'Veuillez entrer un email valide.',
        phone_invalid: 'Numéro de téléphone invalide.',
      }
    },

    // ============================================
    // VALIDATION
    // ============================================
    validation: {
      required: 'Ce champ est obligatoire',
      min_length: 'Doit contenir au moins {count} caractères',
      max_length: 'Ne peut pas dépasser {count} caractères',
      email: 'Email invalide',
      phone: 'Numéro de téléphone invalide',
      password_mismatch: 'Les mots de passe ne correspondent pas',
    },

    // ============================================
    // TABLEAU DE BORD
    // ============================================
    dashboard: {
      title: 'Tableau de bord',
      subtitle: "Vue d'ensemble de votre activité",
      welcome: 'Bonjour',
      live: 'En direct',
      system_operational: 'Système opérationnel',
      version: 'Version',
      period: {
        week: 'Cette semaine',
        month: 'Ce mois',
        year: 'Cette année',
      },
      stats: {
        total_users: 'Utilisateurs',
        total_vehicles: 'Véhicules',
        total_rentals: 'Locations',
        total_sales: 'Ventes',
        active_rentals: 'Locations actives',
        total_revenue: 'Revenus totaux',
        period_revenue: 'Revenus de la période',
        pending_services: 'Services en attente',
        occupation_rate: "Taux d'occupation",
        vs_previous: 'vs période précédente',
      },
      activity: {
        title: 'Activité récente',
        subtitle: 'Suivi en temps réel des actions',
        live: 'En direct',
        search: 'Rechercher une activité...',
        filters: {
          all: 'Toutes',
          create: 'Créations',
          update: 'Modifications',
          delete: 'Suppressions',
          login: 'Connexions',
          rental: 'Locations',
          sale: 'Ventes',
        },
        no_activity: 'Aucune activité pour le moment',
        no_activity_found: 'Aucune activité trouvée',
        no_activity_match: 'Aucune activité ne correspond à vos critères',
        new_activities: 'nouvelles activités',
        additional: 'activités supplémentaires',
        end_of_list: 'Fin de la liste',
        reset_filters: 'Réinitialiser les filtres',
      },
      popular: {
        title: 'Véhicules populaires',
        subtitle: 'Les plus recherchés du moment',
        top: 'Top',
        sort: {
          popular: 'Populaires',
          rating: 'Mieux notés',
          price: 'Prix',
          recent: 'Récents',
        },
        search: 'Rechercher un véhicule...',
        no_vehicles: 'Aucun véhicule disponible',
        no_vehicles_found: 'Aucun véhicule trouvé',
        no_vehicles_match: 'Aucun véhicule ne correspond à votre recherche',
        clear_search: 'Effacer la recherche',
        see_all: 'Voir tous les véhicules',
        page: 'Page',
      },
      footer: {
        copyright: 'Tous droits réservés',
        system_operational: 'Système opérationnel',
        version: 'Version',
      },
    },

    // ============================================
    // VÉHICULES
    // ============================================
    vehicles: {
      title: 'Véhicules',
      subtitle: 'Gérez votre flotte de véhicules',
      add: 'Ajouter un véhicule',
      new: 'Nouveau',
      total: 'au total',
      filters: 'Filtres',
      reset: 'Réinitialiser',
      no_vehicles: 'Aucun véhicule',
      no_vehicles_with_filters: 'Aucun véhicule ne correspond à vos critères',
      clear_filters: 'Effacer les filtres',
      manage_fleet: 'Gérez votre flotte',
      add_vehicle: 'Ajouter un véhicule',
      favorite: "Favori",
      add_to_favorites: "Ajouter aux favoris",
      remove_from_favorites: "Retirer des favoris",
      share: "Partager",
      copy_link: "Copier le lien",
      link_copied: "Lien copié dans le presse-papier",
      

      stats: {
        total: 'Total',
        total_desc: 'Tous les véhicules',
        available: 'Disponibles',
        available_desc: 'Prêts à louer',
        rented: 'En location',
        rented_desc: 'Actuellement loués',
        maintenance: 'En maintenance',
        maintenance_desc: 'En réparation',
        reserved: 'Réservés',
        sold: 'Vendus',
        unavailable: 'Indisponibles',
        vs_last_month: 'vs mois dernier',
        occupation: "Taux d'occupation",
        occupation_desc: 'Véhicules en location',
      },

      view_mode: {
        grid: 'Grille',
        list: 'Liste',
      },

      show: 'Afficher',
      per_page: 'par page',
      status: {
        available: 'Disponible',
        rented: 'Loué',
        reserved: 'Réservé',
        maintenance: 'En maintenance',
        sold: 'Vendu',
        unavailable: 'Indisponible',
      },

      details: {
        title: 'Détails du véhicule',
        back: 'Retour',
        edit: 'Modifier',
        delete: 'Supprimer',
        delete_confirm: 'Êtes-vous sûr de vouloir supprimer ce véhicule ? Cette action est irréversible.',
        featured: 'À la une',
        license_plate: 'Plaque',
        overview: 'Aperçu',
        details: 'Détails',
        history: 'Historique',
        price_per_day: 'Prix / jour',
        price_per_week: 'Prix / semaine',
        price_per_month: 'Prix / mois',
        sale_price: 'Prix de vente',
        mileage: 'Kilométrage',
        fuel_type: 'Carburant',
        rating: 'Note',
        description: 'Description',
        features: 'Équipements',
        general_info: 'Informations générales',
        technical_specs: 'Caractéristiques techniques',
        location: 'Localisation',
        documents: 'Documents',
        registration_document: 'Carte grise',
        insurance_document: 'Assurance',
        maintenance: 'Maintenance',
        last_maintenance: 'Dernière maintenance',
        next_maintenance: 'Prochaine maintenance',
        statistics: 'Statistiques',
        total_rentals: 'Total locations',
        total_revenue: 'Revenus générés',
        average_rating: 'Note moyenne',
        total_reviews: "Nombre d'avis",
        availability: 'Disponibilité',
        available_for_rent: 'Disponible pour location',
        available_for_sale: 'Disponible pour vente',
        is_active: 'Actif',
        is_featured: 'À la une',
        model: 'Modèle',
        brand: 'Marque',
        category: 'Catégorie',
        year: 'Année',
        color: 'Couleur',
        transmission: 'Transmission',
        seats: 'Places',
        doors: 'Portes',
        deposit: 'Caution',
        rental_history: 'Historique des locations',
        no_rental_history: 'Historique des locations à venir',
      },
    },

    // ============================================
    // CARTE VÉHICULE
    // ============================================
    vehicleCard: {
      view: 'Voir',
      edit: 'Modifier',
      delete: 'Supprimer',
      favorite: 'Favori',
      per_day: 'FCFA/jour',
      locations: 'locations',
      featured: 'À la une',
      unknown: 'Inconnu',
      na: 'N/A',
      day: 'jour',
      status_available: 'Disponible',
      status_rented: 'Loué',
      status_reserved: 'Réservé',
      status_maintenance: 'En maintenance',
      status_sold: 'Vendu',
      status_unavailable: 'Indisponible',
    },


    // ============================================
    // DETAIL VÉHICULE
    // ============================================
    vehicleDetail: {
      full_details:'Détails complets',
      save_s:'Économisez',
      categories: {
        overview: "Aperçu",
        general: "Général",
        technical: "Technique",
        pricing: "Tarifs",
        documents: "Documents",
        maintenance: "Maintenance",
        statistics: "Statistiques",
        availability: "Disponibilité"
      }
    },

    // ============================================
    // PAGINATION
    // ============================================
    pagination: {
      first: 'Première page',
      previous: 'Page précédente',
      next: 'Page suivante',
      last: 'Dernière page',
      showing: 'Affichage de',
      items: 'éléments',
      rows_per_page: 'Lignes par page',
      loading: 'Chargement...',
      of: 'sur',
      page: 'Page',
      go_to_page: 'Aller à la page',
      go: 'Aller',
      to: 'à',
    },

    // ============================================
    // LOCATIONS
    // ============================================
    rental: {
      title: 'Locations',
      list: 'Liste des locations',
      details: 'Détails de la location',
      add: 'Nouvelle location',
      edit: 'Modifier la location',
      delete: 'Supprimer la location',
      start_date: 'Date de début',
      end_date: 'Date de fin',
      actual_return: 'Date de retour réelle',
      pickup_location: 'Lieu de prise en charge',
      return_location: 'Lieu de retour',
      days: 'Nombre de jours',
      subtotal: 'Sous-total',
      tax: 'Taxes',
      discount: 'Remise',
      late_fee: 'Frais de retard',
      total_price: 'Prix total',
      status: {
        pending: 'En attente',
        confirmed: 'Confirmée',
        ongoing: 'En cours',
        completed: 'Terminée',
        cancelled: 'Annulée',
        overdue: 'En retard',
      },
      is_paid: 'Payé',
      deposit_paid: 'Caution payée',
      deposit_refunded: 'Caution remboursée',
      contract_signed: 'Contrat signé',
      notes: 'Notes',
    },

    // ============================================
    // VENTES
    // ============================================
    sale: {
      title: 'Ventes',
      list: 'Liste des ventes',
      details: 'Détails de la vente',
      add: 'Nouvelle vente',
      edit: 'Modifier la vente',
      sale_price: 'Prix de vente',
      total_price: 'Prix total',
      status: {
        pending: 'En attente',
        negotiation: 'Négociation',
        confirmed: 'Confirmée',
        completed: 'Terminée',
        cancelled: 'Annulée',
      },
      delivery_date: 'Date de livraison',
      contract_signed: 'Contrat signé',
      is_paid: 'Payé',
      payment_method: 'Méthode de paiement',
      payment_reference: 'Référence paiement',
    },

    // ============================================
    // SERVICES
    // ============================================
    service: {
      title: 'Services',
      list: 'Demandes de service',
      details: 'Détails du service',
      add: 'Nouvelle demande',
      type: {
        maintenance: 'Maintenance',
        repair: 'Réparation',
        inspection: 'Inspection',
        diagnostic: 'Diagnostic',
        oil_change: 'Vidange',
        tire_change: 'Changement de pneus',
        brake_service: 'Freins',
        cleaning: 'Nettoyage',
        other: 'Autre',
      },
      priority: {
        low: 'Basse',
        normal: 'Normale',
        high: 'Haute',
        urgent: 'Urgente',
      },
      status: {
        pending: 'En attente',
        scheduled: 'Planifié',
        in_progress: 'En cours',
        completed: 'Terminé',
        cancelled: 'Annulé',
      },
      scheduled_date: 'Date planifiée',
      completed_date: 'Date de réalisation',
      estimated_cost: 'Coût estimé',
      actual_cost: 'Coût réel',
      technician_notes: 'Notes du technicien',
      user_notes: 'Notes du client',
    },

    // ============================================
    // UTILISATEURS
    // ============================================
    user: {
      title: 'Utilisateurs',
      list: 'Liste des utilisateurs',
      details: "Détails de l'utilisateur",
      add: 'Ajouter un utilisateur',
      edit: "Modifier l'utilisateur",
      delete: "Supprimer l'utilisateur",
      username: "Nom d'utilisateur",
      email: 'Email',
      first_name: 'Prénom',
      last_name: 'Nom',
      full_name: 'Nom complet',
      phone: 'Téléphone',
      address: 'Adresse',
      city: 'Ville',
      country: 'Pays',
      type: {
        admin: 'Administrateur',
        agent: 'Agent',
        client: 'Client',
        mechanic: 'Mécanicien',
      },
      is_verified: 'Vérifié',
      is_active: 'Actif',
      total_rentals: 'Locations totales',
      total_purchases: 'Achats totaux',
      total_spent: 'Dépenses totales',
      rating: 'Note moyenne',
      profile_picture: 'Photo de profil',
      language: 'Langue',
      email_notifications: 'Notifications par email',
      sms_notifications: 'Notifications par SMS',
    },

    // ============================================
    // NOTIFICATIONS
    // ============================================
    notification: {
      title: 'Notifications',
      mark_all_read: 'Tout marquer comme lu',
      unread: 'Non lues',
      read: 'Lues',
      type: {
        account: 'Compte',
        rental: 'Location',
        sale: 'Vente',
        service: 'Service',
        payment: 'Paiement',
        promotion: 'Promotion',
        system: 'Système',
        reminder: 'Rappel',
      },
    },

    // ============================================
    // LANGUE ET THÈME
    // ============================================
    language: {
      title: 'Changer de langue',
      current: 'Langue actuelle',
      french: 'Français',
      english: 'English',
      native_fr: 'Français',
      native_en: 'English',
      active: 'Actif',
    },

    theme: {
      title: 'Thème',
      light: 'Clair',
      dark: 'Sombre',
      system: 'Système',
      description: {
        light: 'Jour',
        dark: 'Nuit',
        system: 'Auto',
      },
      current: 'Thème actuel',
    },

    // ============================================
    // ERREURS
    // ============================================
    error: {
      general: 'Une erreur est survenue',
      network: 'Erreur réseau',
      unauthorized: 'Non autorisé',
      forbidden: 'Accès refusé',
      not_found: 'Ressource non trouvée',
      validation: 'Erreur de validation',
      server: 'Erreur serveur',
      load_failed: 'Échec du chargement',
      save_failed: "Échec de l'enregistrement",
      delete_failed: 'Échec de la suppression',
      update_failed: 'Échec de la mise à jour',
      invalid_id: 'ID invalide',
      something_went_wrong: 'Une erreur est survenue',
    },
  },
};

// ============================================
// RESSOURCES DE TRADUCTION - ANGLAIS
// ============================================

const en = {
  translation: {
    toast: {
      copied: "Copied!",
      link_copied: "Link copied to clipboard",
      favorite_added: "Added to favorites",
      favorite_removed: "Removed from favorites",
      error: "An error occurred"
    },

    // ============================================
    // LOGIN - CLÉS AJOUTÉES
    // ============================================
    login: {
        subtitle: 'Smart fleet management',
        performance_mode: 'Performance Mode',
        username: 'Username',
        username_placeholder: 'Enter your username',
        password: 'Password',
        password_placeholder: 'Enter your password',
        forgot_password: 'Forgot password?',
        loading: 'Logging in...',
        success: 'Login successful!',
        button: 'Start',
        button_short: 'Start',
        biometric: 'Biometric',
        magic_link: 'Magic link',
        or_continue: 'Or continue with',
        no_account: "Don't have an account?",
        register: 'Register',
        system_online: 'System online',
        encrypted: 'SSL encrypted',
        performance: 'Performance',
        powered_by: 'Powered by',
    },

    // ============================================
    // NAVIGATION
    // ============================================
    nav: {
      home: 'Home',
      vehicles: 'Vehicles',
      rentals: 'Rentals',
      sales: 'Sales',
      services: 'Services',
      dashboard: 'Dashboard',
      profile: 'Profile',
      settings: 'Settings',
      logout: 'Logout',
      login: 'Login',
      register: 'Register',
      brands: 'Brands',
      categories: 'Categories',
      users: 'Users',
      reviews: 'Reviews',
      help: 'Help',
      security: 'Security',
    },

    // ============================================
    // COMMUN
    // ============================================
    common: {
      favorite: "Favorite",
      add_to_favorites: "Add to favorites",
      remove_from_favorites: "Remove from favorites",
      copied: "Copied!",
      copy_link: "Copy link",
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      view: 'View',
      search: 'Search',
      filter: 'Filter',
      reset: 'Reset',
      apply: 'Apply',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      confirm: 'Confirm',
      yes: 'Yes',
      no: 'No',
      all: 'All',
      none: 'None',
      actions: 'Actions',
      status: 'Status',
      date: 'Date',
      time: 'Time',
      share: 'Share',
      categories: 'Categories',
      created_at: 'Created at',
      updated_at: 'Updated at',
      unknown: 'Unknown',
      unspecified: 'Unspecified',
      not_available: 'Not available',
      see_all: 'See all',
      showing: 'Showing',
      to: 'to',
      of: 'of',
      items: 'items',
      per_page: 'per page',
      total: 'Total',
      more: 'More',
      less: 'Less',
      refresh: 'Refresh',
      user: 'User',
      legal: 'Legal notice',
      privacy: 'Privacy policy',
      version: 'Version',
      system: 'System',
      operational: 'Operational',
      no_results: 'No results',
      no_data: 'No data available',
      try_again: 'Try again',
      confirm_delete: 'Confirm delete',
      cancel_delete: 'Cancel delete',
    },

    // ============================================
    // SIDEBAR
    // ============================================
    sidebar: {
      dashboard: 'Dashboard',
      vehicles: 'Vehicles',
      rentals: 'Rentals',
      sales: 'Sales',
      menu: 'Menu',
      toggle_sidebar: 'Toggle sidebar',
      users: 'Users',
      services: 'Services',
      reviews: 'Reviews',
      settings: 'Settings',
      profile: 'Profile',
      logout: 'Logout',
      collapse: 'Collapse',
      expand: 'Expand',
      brands: 'Brands',
      categories: 'Categories',
      administration: 'Administration',
    },

    // ============================================
    // HEADER
    // ============================================
    header: {
      search: 'Search...',
      notifications: 'Notifications',
      profile: 'Profile',
      settings: 'Settings',
      logout: 'Logout',
      no_notifications: 'No notifications',
      mark_all_read: 'Mark all as read',
      menu: 'Open navigation',
      security: 'Security',
      help: 'Help',
      theme: 'Theme',
      language: 'Language',
    },

    // ============================================
    // AUTHENTIFICATION
    // ============================================
    auth: {
      login: 'Login',
      register: 'Register',
      forgot_password: 'Forgot password',
      reset_password: 'Reset password',
      email: 'Email',
      username: 'Username',
      password: 'Password',
      confirm_password: 'Confirm password',
      remember_me: 'Remember me',
      login_button: 'Login',
      register_button: 'Register',
      reset_button: 'Reset',
      already_have_account: 'Already have an account?',
      dont_have_account: "Don't have an account?",
      login_success: 'Login successful',
      register_success: 'Registration successful',
      logout_success: 'Logout successful',
      welcome_back: 'Welcome back!',
      welcome: 'Welcome',
      login_error: 'Login error',
      invalid_credentials: 'Invalid credentials',
      required_field: 'This field is required',
      password_min_length: 'Password must be at least 8 characters',
      password_mismatch: 'Passwords do not match',
      email_invalid: 'Invalid email',
      username_min_length: 'Username must be at least 3 characters',
      vehicle_management: 'Vehicle Management',
      login_subtitle: 'Login to your account to continue',
      password_placeholder: '••••••••',
      password_requirements: {
        min_length: 'At least 8 characters',
        uppercase_lowercase: 'Uppercase and lowercase letters',
        digit: 'At least one number',
        special_char: 'At least one special character (!@#$%^&*)',
        password_strength: 'Password strength',
        weak: 'Weak',
        medium: 'Medium',
        strong: 'Strong',
        very_strong: 'Very strong',
      },
      field_errors: {
        username_required: 'Username is required.',
        email_required: 'Email is required.',
        password_required: 'Password is required.',
        password_mismatch: 'Passwords do not match.',
        username_min_length: 'Username must be at least 3 characters.',
        email_invalid: 'Please enter a valid email address.',
        phone_invalid: 'Invalid phone number.',
      }
    },

    validation: {
      required: 'This field is required',
      min_length: 'Must contain at least {count} characters',
      max_length: 'Cannot exceed {count} characters',
      email: 'Invalid email',
      phone: 'Invalid phone number',
      password_mismatch: 'Passwords do not match',
    },

    // ============================================
    // DASHBOARD
    // ============================================
    dashboard: {
      title: 'Dashboard',
      subtitle: 'Overview of your activity',
      welcome: 'Hello',
      live: 'Live',
      system_operational: 'System operational',
      version: 'Version',
      period: {
        week: 'This week',
        month: 'This month',
        year: 'This year',
      },
      stats: {
        total_users: 'Users',
        total_vehicles: 'Vehicles',
        total_rentals: 'Rentals',
        total_sales: 'Sales',
        active_rentals: 'Active rentals',
        total_revenue: 'Total revenue',
        period_revenue: 'Period revenue',
        pending_services: 'Pending services',
        occupation_rate: 'Occupation rate',
        vs_previous: 'vs previous period',
      },
      activity: {
        title: 'Recent activity',
        subtitle: 'Real-time action tracking',
        live: 'Live',
        search: 'Search activity...',
        filters: {
          all: 'All',
          create: 'Creations',
          update: 'Updates',
          delete: 'Deletions',
          login: 'Logins',
          rental: 'Rentals',
          sale: 'Sales',
        },
        no_activity: 'No activity at the moment',
        no_activity_found: 'No activity found',
        no_activity_match: 'No activity matches your criteria',
        new_activities: 'new activities',
        additional: 'additional activities',
        end_of_list: 'End of list',
        reset_filters: 'Reset filters',
      },
      popular: {
        title: 'Popular vehicles',
        subtitle: 'Most searched right now',
        top: 'Top',
        sort: {
          popular: 'Popular',
          rating: 'Top rated',
          price: 'Price',
          recent: 'Recent',
        },
        search: 'Search vehicle...',
        no_vehicles: 'No vehicles available',
        no_vehicles_found: 'No vehicles found',
        no_vehicles_match: 'No vehicles match your search',
        clear_search: 'Clear search',
        see_all: 'See all vehicles',
        page: 'Page',
      },
      footer: {
        copyright: 'All rights reserved',
        system_operational: 'System operational',
        version: 'Version',
      },
    },

    // ============================================
    // VEHICLES
    // ============================================
    vehicles: {
      title: 'Vehicles',
      subtitle: 'Manage your vehicle fleet',
      add: 'Add vehicle',
      new: 'New',
      total: 'in total',
      filters: 'Filters',
      reset: 'Reset',
      no_vehicles: 'No vehicles',
      no_vehicles_with_filters: 'No vehicles match your criteria',
      clear_filters: 'Clear filters',
      manage_fleet: 'Manage your fleet',
      add_vehicle: 'Add vehicle',

      stats: {
        total: 'Total',
        total_desc: 'All vehicles',
        available: 'Available',
        available_desc: 'Ready to rent',
        rented: 'Rented',
        rented_desc: 'Currently rented',
        maintenance: 'In maintenance',
        maintenance_desc: 'Under repair',
        reserved: 'Reserved',
        sold: 'Sold',
        unavailable: 'Unavailable',
        vs_last_month: 'vs last month',
        occupation: 'Occupation rate',
        occupation_desc: 'Vehicles on rent',
      },

      view_mode: {
        grid: 'Grid',
        list: 'List',
      },
      show: 'Show',
      per_page: 'per page',
      status: {
        available: 'Available',
        rented: 'Rented',
        reserved: 'Reserved',
        maintenance: 'In maintenance',
        sold: 'Sold',
        unavailable: 'Unavailable',
      },
      details: {
        title: 'Vehicle details',
        back: 'Back',
        edit: 'Edit',
        delete: 'Delete',
        delete_confirm: 'Are you sure you want to delete this vehicle? This action is irreversible.',
        featured: 'Featured',
        license_plate: 'Plate',
        overview: 'Overview',
        details: 'Details',
        history: 'History',
        price_per_day: 'Price / day',
        price_per_week: 'Price / week',
        price_per_month: 'Price / month',
        sale_price: 'Sale price',
        mileage: 'Mileage',
        fuel_type: 'Fuel type',
        rating: 'Rating',
        description: 'Description',
        features: 'Features',
        general_info: 'General information',
        technical_specs: 'Technical specifications',
        location: 'Location',
        documents: 'Documents',
        registration_document: 'Registration document',
        insurance_document: 'Insurance',
        maintenance: 'Maintenance',
        last_maintenance: 'Last maintenance',
        next_maintenance: 'Next maintenance',
        statistics: 'Statistics',
        total_rentals: 'Total rentals',
        total_revenue: 'Revenue generated',
        average_rating: 'Average rating',
        total_reviews: 'Total reviews',
        availability: 'Availability',
        available_for_rent: 'Available for rent',
        available_for_sale: 'Available for sale',
        is_active: 'Active',
        is_featured: 'Featured',
        model: 'Model',
        brand: 'Brand',
        category: 'Category',
        year: 'Year',
        color: 'Color',
        transmission: 'Transmission',
        seats: 'Seats',
        doors: 'Doors',
        deposit: 'Deposit',
        rental_history: 'Rental history',
        no_rental_history: 'Rental history coming soon',
      },
    },

    // ============================================
    // VEHICLE CARD
    // ============================================
    vehicleCard: {
      view: 'View',
      edit: 'Edit',
      delete: 'Delete',
      favorite: 'Favorite',
      per_day: 'FCFA/day',
      locations: 'rentals',
      featured: 'Featured',
      unknown: 'Unknown',
      na: 'N/A',
      day: 'day',
      status_available: 'Available',
      status_rented: 'Rented',
      status_reserved: 'Reserved',
      status_maintenance: 'In maintenance',
      status_sold: 'Sold',
      status_unavailable: 'Unavailable',
    },

    // ============================================
    // DETAIL VÉHICULE
    // ============================================
    
    vehicleDetail: {
      full_details: 'Full Details',
      save_s: 'Save',
      categories: {
        overview: "Overview",
        general: "General",
        technical: "Technical",
        pricing: "Pricing",
        documents: "Documents",
        maintenance: "Maintenance",
        statistics: "Statistics",
        availability: "Availability"
      }
    },

    // ============================================
    // PAGINATION
    // ============================================
    pagination: {
      first: 'First page',
      previous: 'Previous page',
      next: 'Next page',
      last: 'Last page',
      showing: 'Showing',
      items: 'items',
      rows_per_page: 'Rows per page',
      loading: 'Loading...',
      of: 'of',
      page: 'Page',
      go_to_page: 'Go to page',
      go: 'Go',
      to: 'to',
    },

    // ============================================
    // RENTALS
    // ============================================
    rental: {
      title: 'Rentals',
      list: 'Rental list',
      details: 'Rental details',
      add: 'New rental',
      edit: 'Edit rental',
      delete: 'Delete rental',
      start_date: 'Start date',
      end_date: 'End date',
      actual_return: 'Actual return date',
      pickup_location: 'Pickup location',
      return_location: 'Return location',
      days: 'Number of days',
      subtotal: 'Subtotal',
      tax: 'Tax',
      discount: 'Discount',
      late_fee: 'Late fee',
      total_price: 'Total price',
      status: {
        pending: 'Pending',
        confirmed: 'Confirmed',
        ongoing: 'Ongoing',
        completed: 'Completed',
        cancelled: 'Cancelled',
        overdue: 'Overdue',
      },
      is_paid: 'Paid',
      deposit_paid: 'Deposit paid',
      deposit_refunded: 'Deposit refunded',
      contract_signed: 'Contract signed',
      notes: 'Notes',
    },

    // ============================================
    // SALES
    // ============================================
    sale: {
      title: 'Sales',
      list: 'Sales list',
      details: 'Sale details',
      add: 'New sale',
      edit: 'Edit sale',
      sale_price: 'Sale price',
      total_price: 'Total price',
      status: {
        pending: 'Pending',
        negotiation: 'Negotiation',
        confirmed: 'Confirmed',
        completed: 'Completed',
        cancelled: 'Cancelled',
      },
      delivery_date: 'Delivery date',
      contract_signed: 'Contract signed',
      is_paid: 'Paid',
      payment_method: 'Payment method',
      payment_reference: 'Payment reference',
    },

    // ============================================
    // SERVICES
    // ============================================
    service: {
      title: 'Services',
      list: 'Service requests',
      details: 'Service details',
      add: 'New request',
      type: {
        maintenance: 'Maintenance',
        repair: 'Repair',
        inspection: 'Inspection',
        diagnostic: 'Diagnostic',
        oil_change: 'Oil change',
        tire_change: 'Tire change',
        brake_service: 'Brake service',
        cleaning: 'Cleaning',
        other: 'Other',
      },
      priority: {
        low: 'Low',
        normal: 'Normal',
        high: 'High',
        urgent: 'Urgent',
      },
      status: {
        pending: 'Pending',
        scheduled: 'Scheduled',
        in_progress: 'In progress',
        completed: 'Completed',
        cancelled: 'Cancelled',
      },
      scheduled_date: 'Scheduled date',
      completed_date: 'Completion date',
      estimated_cost: 'Estimated cost',
      actual_cost: 'Actual cost',
      technician_notes: 'Technician notes',
      user_notes: 'User notes',
    },

    // ============================================
    // USERS
    // ============================================
    user: {
      title: 'Users',
      list: 'User list',
      details: 'User details',
      add: 'Add user',
      edit: 'Edit user',
      delete: 'Delete user',
      username: 'Username',
      email: 'Email',
      first_name: 'First name',
      last_name: 'Last name',
      full_name: 'Full name',
      phone: 'Phone',
      address: 'Address',
      city: 'City',
      country: 'Country',
      type: {
        admin: 'Administrator',
        agent: 'Agent',
        client: 'Client',
        mechanic: 'Mechanic',
      },
      is_verified: 'Verified',
      is_active: 'Active',
      total_rentals: 'Total rentals',
      total_purchases: 'Total purchases',
      total_spent: 'Total spent',
      rating: 'Average rating',
      profile_picture: 'Profile picture',
      language: 'Language',
      email_notifications: 'Email notifications',
      sms_notifications: 'SMS notifications',
    },

    // ============================================
    // NOTIFICATIONS
    // ============================================
    notification: {
      title: 'Notifications',
      mark_all_read: 'Mark all as read',
      unread: 'Unread',
      read: 'Read',
      type: {
        account: 'Account',
        rental: 'Rental',
        sale: 'Sale',
        service: 'Service',
        payment: 'Payment',
        promotion: 'Promotion',
        system: 'System',
        reminder: 'Reminder',
      },
    },

    // ============================================
    // LANGUAGE AND THEME
    // ============================================
    language: {
      title: 'Change language',
      current: 'Current language',
      french: 'French',
      english: 'English',
      native_fr: 'Français',
      native_en: 'English',
      active: 'Active',
    },

    theme: {
      title: 'Theme',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
      description: {
        light: 'Day',
        dark: 'Night',
        system: 'Auto',
      },
      current: 'Current theme',
    },

    // ============================================
    // ERRORS
    // ============================================
    error: {
      general: 'An error occurred',
      network: 'Network error',
      unauthorized: 'Unauthorized',
      forbidden: 'Forbidden',
      not_found: 'Not found',
      validation: 'Validation error',
      server: 'Server error',
      load_failed: 'Failed to load',
      save_failed: 'Failed to save',
      delete_failed: 'Failed to delete',
      update_failed: 'Failed to update',
      invalid_id: 'Invalid ID',
      something_went_wrong: 'Something went wrong',
    },
  },
};

// ============================================
// INITIALISATION I18N
// ============================================

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fr,
      en,
    },
    fallbackLng: 'fr',
    debug: import.meta.env.DEV,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;