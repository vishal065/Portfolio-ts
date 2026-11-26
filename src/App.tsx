import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import About from "./Components/About";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import { motion, useScroll } from "framer-motion";
import Skills from "./Components/Skills";
import Education from "./Components/Education";

function App() {
  const { scrollYProgress } = useScroll();
  return (
    <>
      <motion.div
        className=" fixed top-0 left-0 right-0 h-[7px] transform origin-left bg-red-500 mb-5"
        style={{ scaleX: scrollYProgress }}
      ></motion.div>
      <div className="mt-2 overflow-x-hidden text-neutral-300 antialiased selection:bg-cyan-300  selection:text-cyan-800 ">
        <div className="fixed top-0 -z-10 h-full w-full">
          <div className="absolute top-0 z-[-2] h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
        </div>

        <div className=" container sm:p-10 md:p-auto mx-auto ">
          <Navbar />
          <Hero />
          <About />
          {/* <Technologies /> */}
          <Skills />
          <Experience />
          <Education />
          <Projects />
          <Contact />
        </div>
      </div>
    </>
  );
}

export default App;
