import React, { Suspense, lazy } from "react";
import "./styles.css";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import ParticlesBg from "./components/ParticlesBg";

const Hero = lazy(() => import("./components/Hero"));
const About = lazy(() => import("./components/About"));
const Projects = lazy(() => import("./components/Projects"));
const GithubStats = lazy(() => import("./components/GithubStats"));
const Skills = lazy(() => import("./components/Skills"));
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
        <Projects />
        <GithubStats />
        <Skills />
        <Contact />
        
      </Suspense>
    </>
  );
}

export default App;