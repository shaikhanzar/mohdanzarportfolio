export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Selected Work</h2>

      <div className="grid">

        <div className="card">
          <h3>Safeway</h3>
          <p>
            Real-time route optimization platform using weather APIs.
          </p>

          <a 
            href="https://github.com/shaikhanzar/safeway"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Code →
          </a>
        </div>

        <div className="card">
          <h3>Maison de Parfum</h3>
          <p>
            Full-stack e-commerce platform with payment integration.
          </p>

          <a 
            href="https://github.com/shaikhanzar/maisondeparfum"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Code →
          </a>
        </div>

      </div>
    </section>
  );
}