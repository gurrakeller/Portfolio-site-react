import React, { useState, useEffect } from "react";

function Portfolio() {
  const [githubRepos, setGithubRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    // Hämtar publika projekt från GitHub API
    fetch("https://api.github.com/users/gurrakeller/repos")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Kunde inte hämta GitHub-projekt");
        }
        return res.json();
      })
      .then((data) => {
        setGithubRepos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Kunde inte ladda in projekt från GitHub just nu.");
        setLoading(false);
      });
  }, []);

  return (
    <main className="container my-5">
      <header className="text-center mb-5">
        <h1>Projekt Portfolio</h1>
        <p className="lead">Här är mina utvalda projekt samt mina publika GitHub-projekt.</p>
      </header>

      {/* Utvalda projekt */}
      <h2 className="h3 mb-4 text-primary">Utvalda Projekt</h2>
      <div className="row g-4 mb-5">
        
        {/* Projekt 1 */}
        <div className="col-md-6">
          <div className="card h-100 shadow-sm border-0 project-card">
            <img
              src="/project1.jpg"
              className="card-img-top"
              alt="Real-time Frequency Analysis"
              style={{ height: "220px", objectFit: "cover" }}
            />
            <div className="card-body d-flex flex-column">
              <h3 className="h4 card-title text-primary">Real-time Frequency Analysis & AI Threat Assessment</h3>
              <p className="card-text">Ett Signal Intelligence-system för frekvensanalys och identifiering i realtid.</p>
              <div className="mt-auto">
                <button
                  type="button"
                  className="btn btn-primary w-100"
                  onClick={() => setActiveModal("project1")}
                >
                  Mer information
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Projekt 2 */}
        <div className="col-md-6">
          <div className="card h-100 shadow-sm border-0 project-card">
            <img
              src="/project2.jpg"
              className="card-img-top"
              alt="Multi-Agent SRS Documentation System"
              style={{ height: "220px", objectFit: "cover" }}
            />
            <div className="card-body d-flex flex-column">
              <h3 className="h4 card-title text-primary">Multi-Agent SRS Documentation System</h3>
              <p className="card-text">Automatiserad skapande av teknisk dokumentation från källkod med hjälp av AI-agenter.</p>
              <div className="mt-auto">
                <button
                  type="button"
                  className="btn btn-primary w-100"
                  onClick={() => setActiveModal("project2")}
                >
                  Mer information
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      <hr className="my-5" />

      {/* GitHub Projekt Sektion */}
      <h2 className="h3 mb-4 text-primary">GitHub Projekt (Hämtade via API)</h2>

      {/* Laddningsindikator */}
      {loading && (
        <div className="alert alert-info text-center p-4 shadow-sm" role="alert">
          <div className="spinner-border text-primary me-2" role="status">
            <span className="visually-hidden">Laddar...</span>
          </div>
          <span className="fs-5">⏳ Laddar in projekt från GitHub... Vänligen vänta.</span>
        </div>
      )}

      {/* Felmeddelande vid misslyckad hämtning */}
      {error && !loading && (
        <div className="alert alert-warning text-center p-3" role="alert">
          {error}
        </div>
      )}

      {/* GitHub Projektlista */}
      {!loading && !error && (
        <div className="row g-4">
          {githubRepos.length === 0 ? (
            <p className="text-muted">Inga publika projekt hittades på GitHub.</p>
          ) : (
            githubRepos.map((repo) => (
              <div key={repo.id} className="col-md-6">
                <div className="card h-100 border p-3 shadow-sm">
                  <div className="card-body d-flex flex-column">
                    <h3 className="h5 text-dark fw-bold">{repo.name}</h3>
                    <p className="text-muted small">
                      {repo.description ? repo.description : "Ingen beskrivning angiven för detta repo."}
                    </p>
                    <div className="mt-auto pt-3 d-flex justify-content-between align-items-center">
                      <span className="badge bg-secondary">
                        {repo.language || "Kod"}
                      </span>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-primary btn-sm"
                      >
                        Visa på GitHub ↗
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modal 1 */}
      {activeModal === "project1" && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabindex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Real-time Frequency Analysis & AI Threat Assessment</h5>
                <button type="button" className="btn-close" onClick={() => setActiveModal(null)}></button>
              </div>
              <div className="modal-body">
                <img src="/project1.jpg" className="img-fluid rounded mb-3" alt="Projekt 1" />
                <h4>Om projektet</h4>
                <p>Det här projektet fångar radarsignaler på en Raspberry Pi och strömmar dem via låglatens-UDP till en C++ arbetsstation. Där görs frekvensanalys på en NVIDIA GPU med hjälp av CUDA och FFT.</p>
                <h5>Tekniker som använts:</h5>
                <ul>
                  <li>C++ & CUDA</li>
                  <li>Raspberry Pi & UDP</li>
                  <li>cuFFT</li>
                  <li>Llama 3 (RAG)</li>
                </ul>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setActiveModal(null)}>
                  Stäng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2 */}
      {activeModal === "project2" && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabindex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Multi-Agent SRS Documentation System</h5>
                <button type="button" className="btn-close" onClick={() => setActiveModal(null)}></button>
              </div>
              <div className="modal-body">
                <img src="/project2.jpg" className="img-fluid rounded mb-3" alt="Projekt 2" />
                <h4>Om projektet</h4>
                <p>Ett system som automatiskt skapar systemkravsspecifikationer (SRS) från källkod. Agentkedjan (Writer → Coder → Tester) validerar dokumentationen för 100% teknisk korrekthet.</p>
                <h5>Tekniker som använts:</h5>
                <ul>
                  <li>Python & .NET (C#)</li>
                  <li>Multi-Agent AI Orchestration</li>
                  <li>Statisk Kodanalys</li>
                </ul>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setActiveModal(null)}>
                  Stäng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}

export default Portfolio;
