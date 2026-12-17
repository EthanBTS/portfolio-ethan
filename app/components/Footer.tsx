import ScrollReveal from "./ScrollReveal";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-purple-900/40 bg-[#140726]/80 backdrop-blur-md py-16 px-6 text-center mt-12"
    >
      <ScrollReveal>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-3">
            Me <span className="text-purple-400">contacter</span>
          </h2>
          <p className="text-gray-400 mb-8 text-sm sm:text-base">
            N&apos;hésitez pas à me contacter pour toute question, échange technique ou opportunité.
          </p>
          <a
            href="mailto:ethanmf83@gmail.com"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white text-sm font-semibold shadow-lg shadow-purple-700/40 transition-all hover:scale-105 mb-10"
          >
            ✉ ethanmf83@gmail.com
          </a>
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Ethan MOREAU FITOUSSI — Portfolio BTS SIO SLAM (Lycée Bonaparte, Toulon).
          </p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
