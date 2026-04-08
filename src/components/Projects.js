export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="grid">

        <div className="card">
          <h3>Safeway App</h3>
          <p>Django-based safety web app with route optimization.</p>
          <ul>
            <li>Waterlogging mapping</li>
            <li>Live weather API</li>
            <li>Smart route system</li>
          </ul>
        </div>

        <div className="card">
          <h3>Maison de Parfum</h3>
          <p>Luxury perfume e-commerce platform.</p>
          <ul>
            <li>Authentication & cart system</li>
            <li>Razorpay integration</li>
            <li>Responsive UI</li>
          </ul>
        </div>

      </div>
    </section>
  );
}