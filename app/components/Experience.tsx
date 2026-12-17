import ScrollReveal from "./ScrollReveal";

const timeline = [
  {
    period: "2025 – Présent (1ère & 2ème année)",
    title: "Alternant Informatique",
    place: "Département du Var",
    badge: "Alternance",
    description:
      "Administration technique et documentation de l'application « Départements & Notaires » (flux CSV, imports/exports optimisés, logs, scripts de maintenance), automatisation RPA des fichiers bancaires FGD et création de scripts PowerShell.",
  },
  {
    period: "2025 – 2027",
    title: "BTS SIO — Option SLAM",
    place: "Lycée Bonaparte — Toulon",
    badge: "Formation",
    description:
      "Services Informatiques aux Organisations : conception logicielle, architecture MVC, développement web (PHP, HTML, CSS, JS), bases de données MySQL, cybersécurité et veille réglementaire RGPD.",
  },
  {
    period: "Avant le BTS",
    title: "Bac Professionnel CIEL / Systèmes Numériques",
    place: "Lycée professionnel",
    badge: "Diplôme",
    description:
      "Formation en Cybersécurité, Informatique et Réseaux, Électronique (CIEL / SN) avec de nombreuses périodes de stage en entreprise qui m'ont permis d'acquérir une vraie expérience professionnelle dès la 3ème.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-24">
      <ScrollReveal>
        <div className="flex items-center gap-3 mb-12">
          <span className="h-1 w-10 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Parcours &amp; <span className="text-purple-400">Expériences</span>
          </h2>
        </div>
      </ScrollReveal>

      <div className="relative border-l-2 border-purple-700/40 pl-6 sm:pl-10 space-y-8">
        {timeline.map((item, idx) => (
          <ScrollReveal key={idx} delay={idx * 120}>
            <div className="relative">
              <span className="absolute -left-[33px] sm:-left-[49px] top-6 h-4 w-4 rounded-full bg-purple-500 border-4 border-[#11071F] shadow-md shadow-purple-500/60" />
              <div className="glass-card rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                    {item.period}
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full bg-purple-900/50 border border-purple-500/30 text-purple-200">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="text-sm text-purple-300/80 mb-3">{item.place}</p>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
