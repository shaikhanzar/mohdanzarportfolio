export default function Resume() {
  return (
    <section id="resume" className="section">
      <h2>📄 Resume</h2>

      <div className="resume-card">

        <p>
          Download my ATS-friendly resume showcasing my experience in 
          Full Stack Development, React, and Django.
        </p>

        <div className="resume-buttons">
          
          {/* View Resume */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            View Resume
          </a>

          {/* Download Resume */}
          <a
            href="/resume.pdf"
            download="Mohd_Anzar_Resume.pdf"
            className="btn"
          >
            Download Resume
          </a>

        </div>

      </div>
    </section>
  );
}