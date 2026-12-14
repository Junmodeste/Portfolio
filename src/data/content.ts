// Tout le contenu du site est ici : textes FR/EN, projets, liens.
// Pour ajouter un projet ou une expérience, modifier ce fichier uniquement.

import type { ImageMetadata } from 'astro';
import itf2026 from '../assets/events/ivoire-tech-forum-2026.jpg';
import metaConnect2026 from '../assets/events/meta-connect-2026.jpg';
import cyberImmersion2026 from '../assets/events/cyber-immersion-2026.jpg';
import imgPayslip from '../assets/projects/payslip-lens.png';
import imgAmount from '../assets/projects/odoo-amount-to-text-fr.png';
import imgNcc from '../assets/projects/odoo-partner-ncc.png';
import imgOwl from '../assets/projects/odoo-owl-widgets-demo.jpg';
import imgSnippets from '../assets/projects/odoo-snippets.png';

export type Lang = 'fr' | 'en';
type Text = Record<Lang, string>;

export const profile = {
  name: 'Modeste Junior Koffi',
  github: 'https://github.com/Junmodeste',
  email: 'modestekoffi005@gmail.com',
  // Laisser vide pour masquer le lien.
  linkedin: 'https://www.linkedin.com/in/modeste-koffi-odoo/',
  tiktok: 'https://www.tiktok.com/@modeste_jun',
  // CV en PDF, servi depuis public/.
  cv: '/cv-modeste-junior-koffi.pdf',
};

export interface Project {
  name: string;
  repo: string;
  // Site en ligne : remplace le lien vers le code (repo privé par exemple).
  site?: string;
  description: Text;
  tags: string[];
  featured?: boolean;
  // Capture du projet, sinon un visuel généré avec cette icône.
  image?: ImageMetadata;
  cover?: string;
}

export const projects: Project[] = [
  {
    name: 'Griot-Comptoir',
    cover: 'sparkles',
    repo: 'https://github.com/Junmodeste/Griot-Comptoir',
    featured: true,
    description: {
      fr: "Agent IA qui transforme les cahiers manuscrits, photos de rayons et notes vocales des petits commerçants d'Afrique de l'Ouest en stocks, ventes et dettes vérifiés, synchronisés avec Odoo.",
      en: "AI agent that turns West African small traders' handwritten ledgers, shelf photos and voice notes into verified stock, sales and debt records synced to Odoo.",
    },
    tags: ['IA', 'OCR', 'Odoo', 'Voice'],
  },
  {
    name: 'PayslipLens',
    image: imgPayslip,
    repo: 'https://github.com/Junmodeste/PayslipLens',
    site: 'https://payslip-lens.web.app',
    description: {
      fr: "Comprendre sa fiche de paie ivoirienne en toute confidentialité : Gemini Nano dans Chrome extrait les chiffres, un moteur de règles vérifie CNPS, ITS et CMU, et seul un résumé anonymisé part dans le cloud, avec accord de l'utilisateur.",
      en: 'Understand an Ivorian payslip privately: on-device Gemini Nano extracts the figures, a rules engine checks CNPS, ITS and CMU, and only an anonymized summary reaches the cloud, with user consent.',
    },
    tags: ['IA', 'Gemini Nano', 'Firebase', 'TypeScript', 'Côte d’Ivoire'],
  },
  {
    name: 'odoo-amount-to-text-fr',
    image: imgAmount,
    repo: 'https://github.com/Junmodeste/odoo-amount-to-text-fr',
    description: {
      fr: 'Montant total en toutes lettres, en français, sur les factures, devis et reçus de paiement. Gère le FCFA (XOF).',
      en: 'Total amount in French words on invoices, quotations and payment receipts, with FCFA (XOF) support.',
    },
    tags: ['Odoo 17 · 18 · 19 · 20', 'Python', 'QWeb', 'FCFA'],
  },
  {
    name: 'odoo-partner-ncc',
    image: imgNcc,
    repo: 'https://github.com/Junmodeste/odoo-partner-ncc',
    description: {
      fr: 'Identifiants ivoiriens NCC et RCCM sur les contacts, contrôlés et imprimés sur les factures PDF.',
      en: 'Ivorian NCC and RCCM identifiers on contacts, validated and printed on invoice PDFs.',
    },
    tags: ['Odoo 17 · 18 · 19 · 20', 'Python', 'Côte d’Ivoire'],
  },
  {
    name: 'odoo-mobile-money-statement-import',
    cover: 'credit-card',
    repo: 'https://github.com/Junmodeste/odoo-mobile-money-statement-import',
    description: {
      fr: 'Import des exports CSV Wave comme relevés bancaires Odoo, avec option de ligne de frais séparée pour le rapprochement.',
      en: 'Import Wave CSV exports as Odoo bank statements, with an optional separate fee line for reconciliation.',
    },
    tags: ['Odoo 17 · 18 · 19', 'Python', 'OCA', 'Mobile money'],
  },
  {
    name: 'odoo-module-generator',
    cover: 'terminal',
    repo: 'https://github.com/Junmodeste/odoo-module-generator',
    description: {
      fr: "CLI `odoo-gen` : un squelette de module Odoo 17, 18, 19 ou 20 complet et testé en une commande.",
      en: 'The `odoo-gen` CLI: a complete, tested Odoo 17, 18, 19 or 20 module skeleton in one command.',
    },
    tags: ['Odoo 17 · 18 · 19 · 20', 'Python', 'Jinja2', 'CLI', 'CI'],
  },
  {
    name: 'odoo-owl-widgets-demo',
    image: imgOwl,
    repo: 'https://github.com/Junmodeste/odoo-owl-widgets-demo',
    description: {
      fr: 'Widgets de champ OWL pédagogiques (compteur, badge de statut), commentés en français et testés (hoot, QUnit en 17).',
      en: 'Educational OWL field widgets (counter, status badge), commented in French and tested (hoot, QUnit on 17).',
    },
    tags: ['Odoo 17 · 18 · 19 · 20', 'OWL', 'JavaScript'],
  },
  {
    name: 'odoo-snippets',
    image: imgSnippets,
    repo: 'https://github.com/Junmodeste/odoo-snippets',
    description: {
      fr: 'Aide-mémoire Odoo 17, 18, 19 et 20 commenté en français, sous forme de module installable et testé.',
      en: 'A commented Odoo 17, 18, 19 and 20 cheat sheet (in French) shipped as an installable, tested module.',
    },
    tags: ['Odoo 17 · 18 · 19 · 20', 'Python', 'Formation'],
  },
  {
    name: 'Divine Providence de Daloa',
    cover: 'graduation-cap',
    repo: '',
    site: 'https://www.divine-providence-daloa.com/',
    description: {
      fr: 'Site web du Groupe Scolaire Privé Divine Providence de Daloa : cycles de la garderie au collège, actualités, galerie photo et préinscription en ligne.',
      en: 'Website of the Divine Providence private school group in Daloa: classes from daycare to middle school, news, photo gallery and online pre-registration.',
    },
    tags: ['Site web', 'Python', 'JavaScript', 'Éducation'],
  },
  {
    name: 'odoo-docker-quickstart',
    cover: 'package',
    repo: 'https://github.com/Junmodeste/odoo-docker-quickstart',
    description: {
      fr: 'Odoo 17, 18, 19 ou 20 et PostgreSQL 16 avec Docker Compose, prêts en une commande.',
      en: 'Odoo 17, 18, 19 or 20 and PostgreSQL 16 with Docker Compose, ready in one command.',
    },
    tags: ['Docker', 'Odoo 17 · 18 · 19 · 20', 'PostgreSQL'],
  },
];

// Expérience : reprend le CV, une entreprise puis ses postes, du plus récent au plus ancien.
export interface Role {
  title: Text;
  period: Text;
  points: Text[];
}
export interface Job {
  org: string;
  city: string;
  roles: Role[];
}
export const jobs: Job[] = [
  {
    org: 'Thalys Conseil & Associés',
    city: 'Abidjan',
    roles: [
      {
        title: { fr: 'Ingénieur logiciel', en: 'Software Engineer' },
        period: { fr: 'mai 2026 – aujourd’hui', en: 'May 2026 – present' },
        points: [
          { fr: 'Mise en place de solutions Odoo du cadrage à la production', en: 'Odoo solutions delivered from scoping to production' },
          { fr: 'Analyse des besoins et paramétrage des applications Odoo', en: 'Needs analysis and configuration of Odoo apps' },
          { fr: 'Modules et contrôleurs Odoo sur mesure', en: 'Custom Odoo modules and controllers' },
          { fr: 'Déploiement de serveurs Odoo et PostgreSQL avec Docker', en: 'Odoo and PostgreSQL servers deployed with Docker' },
          { fr: 'Intégrations API et automatisation des tâches récurrentes', en: 'API integrations and automation of recurring tasks' },
        ],
      },
      {
        title: { fr: 'Ingénieur logiciel junior', en: 'Junior Software Engineer' },
        period: { fr: 'nov. 2025 – avr. 2026', en: 'Nov 2025 – Apr 2026' },
        points: [
          {
            fr: 'Déploiement d’Odoo chez des entreprises clientes : installation, configuration, mise en production, suivi',
            en: 'Odoo rollouts for client companies: installation, configuration, go-live, follow-up',
          },
          { fr: 'Paramétrage selon les besoins de chaque client et formation des utilisateurs', en: 'Configuration for each client’s needs and user training' },
        ],
      },
      {
        title: { fr: 'Développeur Odoo (stage)', en: 'Odoo Developer (internship)' },
        period: { fr: 'oct. 2024 – oct. 2025', en: 'Oct 2024 – Oct 2025' },
        points: [
          {
            fr: 'Stock multi-entrepôts, actions automatisées, adaptation de modules, intégration de la paie',
            en: 'Multi-warehouse inventory, automated actions, module customization, payroll integration',
          },
        ],
      },
    ],
  },
  {
    org: 'Ivoirephoenix',
    city: 'Grand-Bassam',
    roles: [
      {
        title: { fr: 'Développeur logiciel junior', en: 'Junior Software Developer' },
        period: { fr: 'août 2024 – oct. 2024', en: 'Aug 2024 – Oct 2024' },
        points: [
          { fr: 'Système de gestion scolaire : API REST avec Django, interfaces avec Angular', en: 'School management system: REST API with Django, Angular front end' },
          { fr: 'Plateforme de streaming de films africains : participation au front-end et au back-end', en: 'African film streaming platform: worked on front end and back end' },
        ],
      },
    ],
  },
  {
    org: 'Institut Ivoirien de Technologie',
    city: 'Abidjan',
    roles: [
      {
        title: { fr: 'Développeur logiciel junior (stage)', en: 'Junior Software Developer (internship)' },
        period: { fr: 'juil. 2022 – août 2022', en: 'Jul 2022 – Aug 2022' },
        points: [
          { fr: 'Premiers scripts Python, installation d’Odoo', en: 'First Python scripts, Odoo installation' },
          { fr: 'Modules Odoo : gestion immobilière, points de vente Mobile Money', en: 'Odoo modules: real estate management, Mobile Money points of sale' },
        ],
      },
    ],
  },
];

export interface Certification {
  name: string;
  issuer: string;
}
// Certifications du CV.
export const certifications: Certification[] = [
  { name: 'Google AI Essentials', issuer: 'Google' },
  { name: 'Open Agent Hackathon 2026', issuer: 'Hackathon' },
];

// Formation : comme dans le CV.
export interface Degree {
  title: Text;
  school: string;
  period: Text;
}
export const education: Degree[] = [
  {
    title: { fr: 'Master Computer Science', en: 'Master’s in Computer Science' },
    school: 'Institut Ivoirien de Technologie',
    period: { fr: '2024 – 2026', en: '2024 – 2026' },
  },
  {
    title: { fr: 'Séjour d’études', en: 'Study abroad' },
    school: 'Sun Moon University (Corée du Sud)',
    period: { fr: 'sept. – déc. 2023', en: 'Sep – Dec 2023' },
  },
  {
    title: { fr: 'Licence Computer Science', en: 'Bachelor’s in Computer Science' },
    school: 'Institut Ivoirien de Technologie',
    period: { fr: '2021 – 2024', en: '2021 – 2024' },
  },
];

// Événements tech : laisser vide pour masquer la section.
export interface TechEvent {
  name: string;
  // Les événements qui partagent le même `day` sont regroupés sous un seul en-tête de date.
  day: Text;
  time: Text;
  place: string;
  summary: Text;
  tags: string[];
  url: string;
  // Affiche ou photo de l'événement, dans src/assets/events/.
  image?: ImageMetadata;
}
// Du plus récent au plus ancien : le premier est mis en avant.
export const events: TechEvent[] = [
  {
    name: 'Cyber Immersion 2026',
    day: { fr: 'Jeudi 3 décembre 2026', en: 'Thursday, December 3, 2026' },
    time: { fr: '8 h – 17 h 50', en: '8:00 AM – 5:50 PM' },
    place: 'Capitol Hôtel, Cocody Riviera Golf, Abidjan',
    summary: {
      fr: 'Journée immersive de l’APSI-CI sur la cybersécurité, « Gouverner. Détecter. Décider. » : 6 ateliers pratiques pour se préparer à une cyberattaque.',
      en: 'APSI-CI’s immersive cybersecurity day, “Govern. Detect. Decide.”: 6 hands-on workshops to get ready for a cyberattack.',
    },
    tags: ['Cybersécurité', 'APSI-CI', 'Ateliers'],
    url: 'https://cyber-immersion2026.apsi.ci/',
    image: cyberImmersion2026,
  },
  {
    name: 'META CONNECT 2026',
    day: { fr: 'Samedi 21 novembre 2026', en: 'Saturday, November 21, 2026' },
    time: { fr: '10 h – 17 h', en: '10:00 AM – 5:00 PM' },
    place: 'Centre Ivoiro-Coréen, Abidjan',
    summary: {
      fr: 'Journée « Compétences & IA : les nouveaux leviers de l’économie numérique ivoirienne » : conférences, panels, ateliers et networking autour du digital. Organisée par DigiSages, indépendante de Meta.',
      en: 'A day on “Skills & AI: the new levers of the Ivorian digital economy”: talks, panels, workshops and networking around digital. Organized by DigiSages, independent from Meta.',
    },
    tags: ['Compétences & IA', 'Participant', 'Networking'],
    url: 'https://luma.com/1yj762bg',
    image: metaConnect2026,
  },
  {
    name: 'Ivoire Tech Forum 2026',
    day: { fr: 'Du mercredi 11 au vendredi 13 novembre 2026', en: 'Wednesday, November 11 – Friday, November 13, 2026' },
    time: { fr: '8 h 30 – 18 h', en: '8:30 AM – 6:00 PM' },
    place: 'Sofitel Abidjan Hôtel Ivoire, Abidjan',
    summary: {
      fr: '2ᵉ édition du forum de référence sur les technologies émergentes et l’innovation en Afrique de l’Ouest, sur le thème « Innover pour transformer ».',
      en: '2nd edition of the reference forum on emerging technologies and innovation in West Africa, themed “Innovate to transform”.',
    },
    tags: ['ITF 2026', 'Visiteur', 'Innovation'],
    url: 'https://luma.com/2dppzs5y',
    image: itf2026,
  },
];

export const ui = {
  fr: {
    metaTitle: 'Modeste Junior Koffi — Consultant technico-fonctionnel Odoo, ingénieur logiciel',
    metaDescription:
      "Développeur Odoo : modules, outils et agents IA pour les consultants, intégrateurs et PME d'Afrique de l'Ouest francophone.",
    skip: 'Aller au contenu',
    nav: { projects: 'Projets', expertise: 'Expertise', experience: 'Expérience', events: 'Événements', contact: 'Contact' },
    themeToggle: 'Changer de thème',
    langSwitch: 'English',
    langSwitchLabel: 'Read this site in English',
    role: 'Consultant technico-fonctionnel Odoo · Ingénieur logiciel',
    cvLabel: 'Mon CV (PDF)',
    pitch:
      'J’accompagne les PME d’Afrique de l’Ouest dans la mise en place d’Odoo, du cadrage du besoin à la mise en production. Un seul interlocuteur pour le fonctionnel et le technique.',
    projectsTitle: 'Projets',
    projectsIntro: 'Code ouvert, testé, documenté en français et en anglais.',
    featured: 'Projet phare',
    viewCode: 'Voir le code',
    seeProjects: 'Voir les projets',
    viewSite: 'Voir le site',
    expertiseTitle: 'Ce que je fais',
    expertise: [
      {
        icon: 'rocket',
        title: 'Déploiement Odoo pour entreprises et PME',
        text: "Installation et configuration de votre base Odoo selon vos processus, puis contrat d'assistance et de formation pour vos équipes, avec paramétrage sur mesure si besoin après la mise en service.",
      },
      {
        icon: 'blocks',
        title: 'Modules Odoo sur mesure',
        text: 'Modèles, vues, rapports QWeb et widgets OWL, suivant les conventions OCA, avec tests automatisés.',
      },
      {
        icon: 'map',
        title: "Localisation Afrique de l'Ouest",
        text: 'NCC et RCCM ivoiriens, FCFA, montants en lettres en français : ce qui manque à Odoo pour nos entreprises.',
      },
      {
        icon: 'sparkles',
        title: 'IA & automatisation',
        text: "Agents IA, OCR et reconnaissance vocale branchés sur Odoo pour supprimer la saisie manuelle.",
      },
      {
        icon: 'wrench',
        title: 'Outillage & qualité',
        text: 'Docker, intégration continue GitHub Actions et générateur de modules pour livrer vite et sans régression.',
      },
    ],
    experienceTitle: 'Expérience',
    educationTitle: 'Formation',
    eventsTitle: 'Événements tech',
    eventsIntro: 'Conférences et rencontres tech auxquelles je participe.',
    socialLabel: 'Me retrouver',
    offerTitle: 'Votre Odoo en production, et quelqu’un pour vous accompagner ensuite.',
    offerSteps: [
      { title: 'Installation et configuration', text: 'Une base Odoo adaptée à vos processus, prête à l’emploi.' },
      { title: 'Formation', text: 'Vos équipes prennent l’outil en main, sur vos propres données.' },
      { title: 'Assistance sur contrat', text: 'Questions, corrections et paramétrage sur mesure après la mise en service.' },
    ],
    offerCta: 'Parlons de votre projet',
    hubModules: ['RH', 'Ventes', 'Achats', 'Comptabilité', 'Opérations', 'Analyse', 'Stock', 'CRM'],
    hubCenter: 'Mise en place',
    hubLabel: 'Schéma animé : les applications Odoo (RH, ventes, achats, comptabilité, opérations, analyse, stock, CRM) reliées à une seule base.',
    certificationsTitle: 'Certifications',
    location: 'Abidjan, Côte d’Ivoire',
    contactTitle: 'Travaillons ensemble',
    contactText:
      'Un projet Odoo, une localisation ou une automatisation à mettre en place ? Écrivez-moi, je réponds rapidement.',
    contactEmail: 'Écrire un email',
    footer: 'Site construit avec Astro et Tailwind CSS.',
    source: 'Code source',
  },
  en: {
    metaTitle: 'Modeste Junior Koffi — Techno-functional Odoo Consultant, Software Engineer',
    metaDescription:
      'Odoo developer: modules, tools and AI agents for Odoo consultants, integrators and small businesses in French-speaking West Africa.',
    skip: 'Skip to content',
    nav: { projects: 'Projects', expertise: 'Expertise', experience: 'Experience', events: 'Events', contact: 'Contact' },
    themeToggle: 'Toggle theme',
    langSwitch: 'Français',
    langSwitchLabel: 'Lire ce site en français',
    role: 'Techno-functional Odoo Consultant · Software Engineer',
    cvLabel: 'My CV (PDF, French)',
    pitch:
      'I help small businesses in West Africa roll out Odoo, from scoping their needs to go-live. One contact for both the functional and the technical side.',
    projectsTitle: 'Projects',
    projectsIntro: 'Open, tested code, documented in French and English.',
    featured: 'Featured project',
    viewCode: 'View code',
    seeProjects: 'See projects',
    viewSite: 'Visit site',
    expertiseTitle: 'What I do',
    expertise: [
      {
        icon: 'rocket',
        title: 'Odoo rollout for companies and SMEs',
        text: 'Installation and configuration of your Odoo database around your processes, followed by a support and training contract for your teams, with custom configuration when needed after go-live.',
      },
      {
        icon: 'blocks',
        title: 'Custom Odoo modules',
        text: 'Models, views, QWeb reports and OWL widgets, following OCA conventions, with automated tests.',
      },
      {
        icon: 'map',
        title: 'West African localization',
        text: 'Ivorian NCC and RCCM, FCFA, amounts in French words: what Odoo lacks for businesses in the region.',
      },
      {
        icon: 'sparkles',
        title: 'AI & automation',
        text: 'AI agents, OCR and speech recognition connected to Odoo to remove manual data entry.',
      },
      {
        icon: 'wrench',
        title: 'Tooling & quality',
        text: 'Docker, GitHub Actions CI and a module generator to ship fast without regressions.',
      },
    ],
    experienceTitle: 'Experience',
    educationTitle: 'Education',
    eventsTitle: 'Tech events',
    eventsIntro: 'Tech conferences and gatherings I take part in.',
    socialLabel: 'Find me on',
    offerTitle: 'Your Odoo in production, with someone by your side afterwards.',
    offerSteps: [
      { title: 'Installation and configuration', text: 'An Odoo database shaped around your processes, ready to use.' },
      { title: 'Training', text: 'Your teams learn the tool on their own data.' },
      { title: 'Support contract', text: 'Questions, fixes and custom configuration after go-live.' },
    ],
    offerCta: "Let's talk about your project",
    hubModules: ['HR', 'Sales', 'Purchase', 'Accounting', 'Operations', 'Analytics', 'Inventory', 'CRM'],
    hubCenter: 'Implementation',
    hubLabel: 'Animated diagram: Odoo apps (HR, sales, purchase, accounting, operations, analytics, inventory, CRM) connected to one database.',
    certificationsTitle: 'Certifications',
    location: 'Abidjan, Côte d’Ivoire',
    contactTitle: "Let's work together",
    contactText: 'Need an Odoo project, a localization or an automation? Write to me, I answer quickly.',
    contactEmail: 'Send an email',
    footer: 'Built with Astro and Tailwind CSS.',
    source: 'Source code',
  },
} as const;
