"use client";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

interface Project {
  id: string;
  initials: string;
  title: string;
  subtitle: string;
  category: "Alternance" | "Formation";
  cadre: string;
  statut: string;
  context: string;
  features: string[];
  competences: { code: string; label: string; detail: string }[];
  tech: string[];
  accent: string;
  screenshots: { src: string; caption: string }[];
}

const projects: Project[] = [
  {
    id: "notaires",
    initials: "DN",
    title: "Départements & Notaires",
    subtitle: "Documentation technique, flux & paramétrage",
    category: "Alternance",
    cadre: "Alternance Département du Var",
    statut: "En production / Interne",
    context:
      "Ce document technique et de paramétrage concerne l'application « Départements & Notaires ». Il synthétise l'organisation des environnements de recette et de production, la gestion des flux de données à grand volume, la traçabilité ainsi que les scripts d'administration et de bascule de modes.",
    features: [
      "Architecture et Environnements : Organisation des serveurs de recette et de production, ainsi que la configuration des bases de données associées.",
      "Gestion des Flux de Données (Exports CSV) : Procédures d'export régulières des données (individus et créances) sous forme de fichiers CSV.",
      "Gestion des Flux de Données (Imports optimisés) : Instructions d'importation incluant des optimisations de performance (traitement par lots et gestion de la mémoire pour les grands volumes).",
      "Traçabilité et Journaux (Logs) : Centralisation des journaux d'exécution, archivage des fichiers sources et récapitulatif des erreurs fréquentes.",
      "Paramétrage et Personnalisation : Configuration des modèles de courriers (e-mails et PDF), des pages d'accessibilité et des paramètres spécifiques.",
      "Gestion du Site et Automatisation : Scripts permettant de basculer entre les différents modes du site (service, maintenance, indisponibilité) et synchronisation entre les environnements.",
      "Fermeture nocturne automatique (21h – 07h) : Bascule automatique en mode maintenance/indisponibilité chaque soir et remise en service chaque matin.",
      "Pages clés accessibles : Maintien et mise à jour automatique des pages obligatoires (aide, accessibilité, conditions d'utilisation) même pendant la fermeture.",
      "Synchronisation test / production : Alignement complet de la base de données et des fichiers entre l'environnement de test et la production pour fiabiliser les vérifications.",
    ],
    competences: [
      {
        code: "B1.1",
        label: "Gérer le patrimoine informatique",
        detail: "Organisation des environnements, journaux d'exécution et documentation technique.",
      },
      {
        code: "B1.2",
        label: "Répondre aux incidents",
        detail: "Suivi des logs, archivage des fichiers sources et résolution des erreurs fréquentes.",
      },
    ],
    tech: ["PHP", "CSV / Flux de données", "Bases de données", "Logs & Scripts"],
    accent: "from-violet-600 to-fuchsia-600",
    screenshots: [
      { src: "/projects/notaires-1.png", caption: "Capture 1 — Départements & Notaires" },
      { src: "/projects/notaires-2.png", caption: "Capture 2 — Départements & Notaires" },
      { src: "/projects/notaires-3.png", caption: "Capture 3 — Départements & Notaires" },
    ],
  },
  {
    id: "rpa-guichet",
    initials: "RPA",
    title: "Guichet de banque (automatisation RPA)",
    subtitle: "Intégration mensuelle des fichiers FGD",
    category: "Alternance",
    cadre: "Alternance Département du Var",
    statut: "Déployé & suivi",
    context:
      "L'intégration mensuelle des fichiers de coordonnées bancaires (FGD) nécessitait un dépôt manuel dans un répertoire dédié avec une nomenclature stricte, ce qui provoquait des blocages récurrents en cas d'oubli ou d'erreur. L'objectif a été de supprimer les étapes manuelles intermédiaires en automatisant la récupération via un robot RPA couplé à un ordonnanceur.",
    features: [
      "Connexion sécurisée au portail bancaire externe pour accéder aux fichiers mensuels.",
      "Détection et téléchargement automatique du seul fichier pertinent pour le périmètre national (en excluant les fichiers annexes).",
      "Déclenchement automatique du traitement d'intégration via l'ordonnanceur.",
      "Suivi de projet : Organisation d'un point d'avancement avec l'équipe projet pour valider et suivre le déploiement de l'automatisation.",
    ],
    competences: [
      {
        code: "B2.2",
        label: "Automatiser les processus",
        detail: "Déploiement d'un robot RPA fiable couplé à un ordonnanceur.",
      },
      {
        code: "B1.4",
        label: "Travailler en mode projet",
        detail: "Suivi d'avancement et validation avec l'équipe projet.",
      },
    ],
    tech: ["RPA", "Ordonnanceur", "Automatisation", "Flux FGD"],
    accent: "from-fuchsia-600 to-purple-700",
    screenshots: [
      { src: "/projects/rpa-1.png", caption: "Capture 1 — Guichet de banque (RPA)" },
      { src: "/projects/rpa-2.png", caption: "Capture 2 — Guichet de banque (RPA)" },
      { src: "/projects/rpa-3.png", caption: "Capture 3 — Guichet de banque (RPA)" },
      { src: "/projects/rpa-4.png", caption: "Capture 4 — Guichet de banque (RPA)" },
    ],
  },
  {
    id: "powershell",
    initials: "PS",
    title: "Scripts d'automatisation PowerShell",
    subtitle: "Outils internes — Département du Var",
    category: "Alternance",
    cadre: "Alternance Département du Var",
    statut: "Continu",
    context:
      "Création régulière de scripts PowerShell pour automatiser des tâches habituellement faites à la main et enlever une charge de travail répétitive aux collègues et services du Département.",
    features: [
      "Remplacement de procédures manuelles longues par des scripts exécutables rapidement.",
      "Scripts pensés pour être simples à utiliser et réutilisables par l'équipe.",
      "Fiabilisation des opérations courantes et gain de temps au quotidien.",
    ],
    competences: [
      {
        code: "B1.1",
        label: "Administration & Scripting",
        detail: "Automatisation de tâches systèmes et bureautiques.",
      },
    ],
    tech: ["PowerShell", "Windows", "Automatisation"],
    accent: "from-indigo-600 to-purple-600",
    screenshots: [
      { src: "/projects/powershell-1.png", caption: "Capture 1 — Script PowerShell" },
      { src: "/projects/powershell-2.png", caption: "Capture 2 — Script PowerShell" },
    ],
  },
  {
    id: "gsb",
    initials: "GSB",
    title: "Laboratoire GSB",
    subtitle: "Projet officiel d'épreuve",
    category: "Formation",
    cadre: "Projet BTS SIO E5",
    statut: "Projet officiel d'épreuve",
    context:
      "Cas professionnel fil rouge du BTS SIO SLAM. Le projet informatise le processus de déclaration, de suivi et de validation comptable des frais engagés par les délégués médicaux du laboratoire Galaxy Swiss Bourdin.",
    features: [
      "Double interface : Espaces distincts Visiteur (saisie) et Comptable (contrôle et mise en paiement).",
      "Gestion des frais : Traitement des frais forfaitisés (hébergement, repas, km) et hors-forfait.",
      "Sécurité des données : Requêtes préparées PDO évitant les failles d'injection SQL.",
    ],
    competences: [
      {
        code: "B1.2",
        label: "Répondre aux incidents",
        detail: "Correction d'anomalies de calcul et traitement des retours utilisateurs.",
      },
      {
        code: "B2.1",
        label: "Conception logicielle & MVC",
        detail: "Architecture Modèle-Vue-Contrôleur et base de données relationnelle.",
      },
    ],
    tech: ["PHP", "MySQL", "Architecture MVC", "Bootstrap"],
    accent: "from-purple-600 to-indigo-600",
    screenshots: [
      { src: "/projects/gsb-1.png", caption: "Capture 1 — Laboratoire GSB" },
      { src: "/projects/gsb-2.png", caption: "Capture 2 — Laboratoire GSB" },
    ],
  },
  {
    id: "nolark",
    initials: "NO",
    title: "Nolark",
    subtitle: "Projet de 1ère année",
    category: "Formation",
    cadre: "Projet Formation",
    statut: "Projet de 1ère année",
    context:
      "Projet de première année axé sur l'intégration web et l'accessibilité numérique.",
    features: [
      "Catalogue catégorisé : Présentation des gammes Route, Cross, Piste et Enfants.",
      "Formulaire interactif sécurisé : Contrôles de validité des champs.",
      "Design multi-supports : Adaptabilité complète de l'ergonomie sur mobile et tablette.",
    ],
    competences: [
      {
        code: "B1.3",
        label: "Développer la présence en ligne",
        detail: "Intégration sémantique HTML/CSS.",
      },
    ],
    tech: ["HTML", "CSS", "Responsive Design"],
    accent: "from-purple-500 to-violet-700",
    screenshots: [],
  },
  {
    id: "chocolatein",
    initials: "CH",
    title: "Chocolate'in",
    subtitle: "Projet de formation",
    category: "Formation",
    cadre: "Projet Formation",
    statut: "Projet de formation",
    context:
      "Conception d'une application web permettant à un artisan de présenter ses confections, de gérer les commandes clients en ligne et d'assurer le suivi de son stock de matières premières.",
    features: [
      "Catalogue produits et panier : Visualisation des créations et commande en ligne.",
      "Espace de gestion interne : Opérations CRUD complètes sur les produits et le suivi des stocks.",
      "Base de données relationnelle : Modélisation des commandes, clients et articles.",
    ],
    competences: [
      {
        code: "B2.1",
        label: "Concevoir et développer une solution",
        detail: "Modélisation relationnelle sous MySQL et persistance des données.",
      },
    ],
    tech: ["PHP", "MySQL", "JavaScript", "CSS3"],
    accent: "from-violet-700 to-purple-500",
    screenshots: [],
  },
];

function ScreenshotCard({ src, caption }: { src: string; caption: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="rounded-xl overflow-hidden border border-purple-700/40 bg-[#200D3B] flex flex-col">
      {!failed ? (
        <img
          src={src}
          alt={caption}
          className="w-full h-44 object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="w-full h-44 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#2B1052] to-[#190930]">
          <span className="text-2xl mb-1 opacity-60">🖼️</span>
          <span className="text-xs text-purple-200 font-medium">{caption}</span>
          <code className="mt-1 text-[10px] text-purple-400/90 bg-black/30 px-2 py-0.5 rounded">
            public{src}
          </code>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<"Tous" | "Alternance" | "Formation">("Tous");
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects =
    filter === "Tous" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projets" className="max-w-6xl mx-auto px-6 py-24">
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-1 w-10 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Mes <span className="text-purple-400">Projets</span>
              </h2>
            </div>
            <p className="text-gray-400 text-sm">
              Cliquez sur un projet pour afficher la fiche détaillée et les captures d&apos;écran.
            </p>
          </div>

          <div className="flex gap-2 bg-[#1A0B2E] p-1 rounded-xl border border-purple-900/50 self-start">
            {(["Tous", "Alternance", "Formation"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  filter === tab
                    ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, idx) => (
          <ScrollReveal key={project.id} delay={idx * 80}>
            <div
              onClick={() => setSelected(project)}
              className="glass-card rounded-2xl overflow-hidden flex flex-col h-full cursor-pointer group"
            >
              <div
                className={`h-36 bg-gradient-to-br ${project.accent} relative flex flex-col items-center justify-center p-4 overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <span className="relative text-3xl font-extrabold tracking-widest text-white/95 group-hover:scale-110 transition-transform duration-300">
                  {project.initials}
                </span>
                <span className="relative mt-1 text-[10px] uppercase tracking-widest text-white/75">
                  {project.screenshots.length > 0
                    ? `${project.screenshots.length} capture(s)`
                    : "Visuel temporaire"}
                </span>
                <span className="absolute top-3 right-3 text-[10px] px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-sm text-white border border-white/20">
                  {project.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-purple-400 mb-3">{project.subtitle}</p>
                  <p className="text-gray-300 text-sm leading-relaxed line-clamp-3 mb-4">
                    {project.context}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-purple-900/40 text-purple-200 border border-purple-700/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs font-semibold text-purple-300 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Voir la fiche détaillée →
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#160829] border border-purple-500/40 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl shadow-purple-900/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                  {selected.cadre} • {selected.statut}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  {selected.title}
                </h3>
                <p className="text-sm text-gray-400">{selected.subtitle}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-2 rounded-lg bg-purple-900/40 hover:bg-purple-800/60 text-white"
                aria-label="Fermer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6 text-sm text-gray-300">
              {selected.screenshots.length > 0 && (
                <div>
                  <h4 className="text-base font-bold text-purple-300 mb-3">
                    Captures d&apos;écran ({selected.screenshots.length})
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {selected.screenshots.map((shot, i) => (
                      <ScreenshotCard key={i} src={shot.src} caption={shot.caption} />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-base font-bold text-purple-300 mb-2">
                  Contexte &amp; Enjeux
                </h4>
                <p className="leading-relaxed">{selected.context}</p>
              </div>

              <div>
                <h4 className="text-base font-bold text-purple-300 mb-2">
                  Fonctionnalités &amp; Détails Clés
                </h4>
                <ul className="space-y-2 list-disc list-inside">
                  {selected.features.map((f, i) => (
                    <li key={i} className="leading-relaxed">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-base font-bold text-purple-300 mb-2">
                  Compétences BTS SIO SLAM
                </h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  {selected.competences.map((c, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-[#200D3B] border border-purple-700/40 p-3.5"
                    >
                      <span className="text-xs font-bold text-purple-400">{c.code}</span>
                      <p className="text-white font-semibold text-sm">{c.label}</p>
                      <p className="text-xs text-gray-400 mt-1">{c.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-base font-bold text-purple-300 mb-2">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-purple-900/50 text-purple-200 border border-purple-500/40"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
