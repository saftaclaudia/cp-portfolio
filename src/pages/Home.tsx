import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import About from "../components/About";
import Experience from "../components/Experience";
import HireCta from "../components/HireCta";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <HireCta />
    </>
  );
}

export default Home;
