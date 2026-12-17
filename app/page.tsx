import Header from "./components/Header";
import Banner from "./components/Banner";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Veille from "./components/Veille";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#11071F] text-white overflow-hidden">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-purple-700/20 blur-[120px] animate-pulse-glow" />
        <div className="absolute top-[40%] -right-40 w-[450px] h-[450px] rounded-full bg-violet-600/15 blur-[130px] animate-pulse-glow" />
        <div className="absolute bottom-0 left-[25%] w-[400px] h-[400px] rounded-full bg-fuchsia-700/10 blur-[120px]" />
      </div>

      <div className="relative z-10">
        <Header />
        <Banner />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Veille />
        <Footer />
      </div>
    </main>
  );
}
