import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="container my-5 text-center">
      <div className="p-5 mb-4 bg-light rounded-3 border">
        <h1 className="display-4 fw-bold text-primary">Välkommen!</h1>
        <p className="fs-4 lead">Jag är Gustav Keller – utvecklare och IT-entusiast.</p>
        <hr className="my-4" />
        <p>Här hittar du min personliga webbplats i React med min portfolio, mitt CV och mer information om mig.</p>
        <div className="d-flex justify-content-center gap-3">
          <Link className="btn btn-primary btn-lg" to="/portfolio">
            Se Portfolio
          </Link>
          <Link className="btn btn-outline-secondary btn-lg" to="/cv">
            Läs mitt CV
          </Link>
        </div>
      </div>

      <div className="row text-start mt-4">
        <div className="col-md-6 mb-3">
          <div className="card p-3 h-100">
            <h3>🚀 Projekt</h3>
            <p>Kolla in mitt utbud av projekt från GitHub och egna utmanande projekt.</p>
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div className="card p-3 h-100">
            <h3>👨‍💻 Erfarenhet</h3>
            <p>Läs mitt CV laddat dynamiskt från JSON om min bakgrund inom utveckling och ledarskap.</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;
