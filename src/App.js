import React, { Suspense, lazy } from "react";
import "./styles.css";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import ParticlesBg from "./components/ParticlesBg";

const Hero = lazy(() => import("./components/Hero"));
const About = lazy(() => import("./components/About"));
const Experience = lazy(() => import("./components/Experience"));
const Projects = lazy(() => import("./components/Projects"));
const GithubStats = lazy(() => import("./components/GithubStats"));
const Skills = lazy(() => import("./components/Skills"));
const EducationCert = lazy(() => import("./components/EducationCert"));
const Resume = lazy(() => import("./components/Resume"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <>
      <ParticlesBg />
      <ScrollProgress />
      <Navbar />

      <Suspense fallback={<h2>Loading...</h2>}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <GithubStats />
        <Skills />
        <EducationCert />
        <Resume />
        <Contact />
        
      </Suspense>
    </>
  );
}

export default App;