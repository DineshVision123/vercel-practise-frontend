import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <main className="page">
      <nav className="nav">
        <div className="logo">PracticeSite</div>
        <div className="navLinks">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="heroText">
          <p className="badge">Frontend Deployment Practice</p>
          <h1>Deploy your first Vite website on Vercel.</h1>
          <p className="subtitle">
            This is a simple frontend-only project created for learning GitHub to Vercel deployment.
          </p>
          <div className="actions">
            <a className="button primary" href="#features">View Features</a>
            <a className="button secondary" href="#contact">Contact</a>
          </div>
        </div>
        <div className="heroCard">
          <h2>Deployment Flow</h2>
          <ul>
            <li>Run locally</li>
            <li>Push to GitHub</li>
            <li>Import in Vercel</li>
            <li>Deploy live site</li>
          </ul>
        </div>
      </section>

      <section id="features" className="section">
        <h2>What this project includes</h2>
        <div className="grid">
          <div className="card"><h3>React</h3><p>Built using React components.</p></div>
          <div className="card"><h3>Vite</h3><p>Fast local development and build.</p></div>
          <div className="card"><h3>Frontend Only</h3><p>No API, no backend, no database.</p></div>
        </div>
      </section>

      <section id="about" className="section split">
        <div>
          <h2>Why this is useful</h2>
          <p>
            You can practice the exact same deployment flow before replacing a real website domain later.
          </p>
        </div>
        <div className="infoBox">Ready for Vercel deployment</div>
      </section>

      <section id="contact" className="section contact">
        <h2>Contact</h2>
        <p>This is only a demo contact section. No backend needed.</p>
        <a className="button primary" href="mailto:test@example.com">Email Us</a>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
