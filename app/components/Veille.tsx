import ScrollReveal from "./ScrollReveal";

const sources = [
  {
    name: "CNIL",
    tag: "RGPD & Données personnelles",
    description:
      "Actualités officielles sur le RGPD, les guides de conformité, la sécurité des données et les sanctions liées à la protection de la vie privée.",
    url: "https://www.cnil.fr/",
  },
  {
    name: "ANSSI",
    tag: "Cybersécurité nationale",
    description:
      "Recommandations techniques, guides de durcissement et alertes de sécurité publiées par l'Agence nationale de la sécurité des systèmes d'information.",
    url: "https://cyber.gouv.fr/",
  },
  {
    name: "Cybermalveillance.gouv.fr",
    tag: "Menaces & Prévention",
    description:
      "Suivi des menaces courantes (phishing, rançongiciels, fuites de données) et bonnes pratiques de prévention pour les collectivités et entreprises.",
    url: "https://www.cybermalveillance.gouv.fr/",
  },
];

export default function Veille() {
  return (
    <section id="veille" className="max-w-5xl mx-auto px-6 py-24">
      <ScrollReveal>
        <div className="flex items-center gap-3 mb-4">
          <span className="h-1 w-10 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Veille <span className="text-purple-400">Technologique</span>
          </h2>
        </div>
        <p className="text-gray-400 text-sm sm:text-base mb-10 max-w-2xl">
          Thématique suivie : <strong className="text-white">Cybersécurité &amp; Réglementation RGPD</strong>.
          Une veille continue indispensable pour développer des applications conformes et sécurisées.
        </p>
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-3">
        {sources.map((src, idx) => (
          <ScrollReveal key={idx} delay={idx * 100}>
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-6 flex flex-col justify-between h-full group"
            >
              <div>
                <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
                  {src.tag}
                </span>
                <h3 className="text-xl font-bold text-white mt-2 mb-3 group-hover:text-purple-300 transition-colors">
                  {src.name}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed mb-6">
                  {src.description}
                </p>
              </div>
              <span className="text-xs font-semibold text-purple-300 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Consulter le site officiel ↗
              </span>
            </a>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
