
import Navbar from "./Components/Navbar";

import Hero from "./section/Hero";
import About from "./section/About";
import Projects from "./section/Projects";
import ExperienceEducation from "./section/ExperienceEducation";
import Contact from "./section/Contact";
import Footer from "./section/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <ExperienceEducation />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
