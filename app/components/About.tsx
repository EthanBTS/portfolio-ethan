import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section id="apropos" className="max-w-5xl mx-auto px-6 py-24">
      <ScrollReveal>
        <div className="flex items-center gap-3 mb-8">
          <span className="h-1 w-10 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            À propos <span className="text-purple-400">de moi</span>
          </h2>
        </div>

        <div className="glass-card rounded-2xl p-8 sm:p-10 text-gray-300 leading-relaxed space-y-5">
          <p>
            Je m&apos;appelle <strong className="text-white">Ethan MOREAU FITOUSSI</strong> et je suis
            actuellement en <strong className="text-purple-300">2ème année de BTS SIO SLAM</strong>{" "}
            au <strong className="text-white">Lycée Bonaparte (Toulon)</strong>.
          </p>
          <p>
            Depuis ma première année de BTS, j&apos;effectue mon alternance au{" "}
            <strong className="text-purple-300">Département du Var</strong>, où je travaille sur des
            projets concrets : documentation technique &amp; flux de données sur l&apos;application{" "}
            <em>Départements &amp; Notaires</em>, automatisation RPA des fichiers FGD bancaires et
            scripts PowerShell pour soulager les équipes au quotidien.
          </p>
          <p>
            Issu d&apos;un <strong className="text-white">Bac Professionnel CIEL / Systèmes Numériques</strong>,
            je suis immergé dans le monde du travail depuis la <strong className="text-white">3ème</strong>{" "}
            grâce à de nombreux stages. Cette expérience de terrain m&apos;a appris à être autonome,
            rigoureux et réactif face aux besoins réels d&apos;une organisation.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
