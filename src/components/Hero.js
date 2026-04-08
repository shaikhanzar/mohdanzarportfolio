import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        Mohd Anzar 🚀
      </motion.h1>

      <motion.p initial={{ y: 20 }} animate={{ y: 0 }}>
        Full Stack Developer | React | Django
      </motion.p>

      <a href="#projects" className="btn">Explore Work</a>
    </section>
  );
}