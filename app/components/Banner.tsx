"use client";
import { useEffect, useState } from "react";

const roles = [
  "Étudiant en BTS SIO (2ème année)",
  "Alternant au Département du Var",
  "Développeur PHP / PowerShell / Python",
  "Passionné d'automatisation & RPA",
];

export default function Banner() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <section
      id="accueil"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 relative"
    >
      <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs sm:text-sm backdrop-blur-md animate-float">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        Lycée Bonaparte — Toulon &amp; Département du Var
      </div>

      {/* Photo de profil : placez votre image dans public/profil.jpg */}
      <div className="relative mb-6">
        <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-purple-600 via-violet-500 to-fuchsia-500 opacity-40 blur-2xl animate-pulse-glow" />
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-[#2B0F54] to-[#1A0B2E] border-2 border-purple-400/60 flex items-center justify-center shadow-2xl overflow-hidden">
          {!imgError ? (
            <img
              src="/profil.jpg"
              alt="Ethan MOREAU FITOUSSI"
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-purple-300 via-white to-fuchsia-300 bg-clip-text text-transparent">
              EM
            </span>
          )}
        </div>
      </div>

      <p className="text-gray-300 text-sm sm:text-base mb-2">
        Bonjour, je suis
      </p>

      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
        Ethan{" "}
        <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          MOREAU FITOUSSI
        </span>
      </h1>

      <div className="h-8 sm:h-10 flex items-center justify-center mb-6">
        <p className="text-lg sm:text-2xl font-medium text-purple-200">
          {text}
          <span className="inline-block w-0.5 h-6 bg-purple-400 ml-1 animate-blink align-middle" />
        </p>
      </div>

      <p className="text-sm sm:text-base text-gray-400 max-w-2xl mb-10 leading-relaxed">
        Dans le monde du travail depuis la 3ème grâce à de nombreux stages et à mon{" "}
        <span className="text-white">Bac Pro CIEL / Systèmes Numériques</span>. Aujourd&apos;hui en{" "}
        <span className="text-white">2ème année de BTS SIO</span>, je conçois des applications web et des
        scripts d&apos;automatisation pour simplifier le quotidien.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <a
          href="#projets"
          className="px-7 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-semibold shadow-lg shadow-purple-700/40 transition-all hover:scale-105"
        >
          Voir mes projets
        </a>
        <a
          href="#contact"
          className="px-7 py-3 rounded-xl border border-purple-500/50 hover:bg-purple-900/30 text-white font-semibold transition-all hover:scale-105"
        >
          Me contacter
        </a>
      </div>
    </section>
  );
}
