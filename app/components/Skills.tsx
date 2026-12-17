import ScrollReveal from "./ScrollReveal";

const skillGroups = [
  {
    title: "Développement & Langages",
    items: ["PHP", "PowerShell", "Python", "Java", "HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Bases de données & Architecture",
    items: ["MySQL / SQL", "Modélisation relationnelle", "Architecture MVC", "Requêtes préparées PDO"],
  },
  {
    title: "Outils & Méthodes de travail",
    items: ["GitHub", "Docker", "VS Code & IDE", "RPA & Ordonnanceur", "Travail en équipe"],
  },
  {
    title: "Expérience & Terrain",
    items: [
      "Monde du travail depuis la 3ème",
      "Multiples stages (Bac Pro CIEL/SN)",
      "Alternance en collectivité",
      "Veille Cyber & RGPD",
    ],
  },
];

export default function Skills() {
  return (
    <section id="competences" className="max-w-5xl mx-auto px-6 py-24">
      <ScrollReveal>
        <div className="flex items-center gap-3 mb-12">
          <span className="h-1 w-10 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Mes <span className="text-purple-400">Compétences</span>
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, idx) => (
          <ScrollReveal key={idx} delay={idx * 100}>
            <div className="glass-card rounded-2xl p-6 h-full">
              <h3 className="text-lg font-bold text-purple-300 mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs sm:text-sm px-3.5 py-1.5 rounded-lg bg-[#241042] text-gray-200 border border-purple-500/30 hover:border-purple-400 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
