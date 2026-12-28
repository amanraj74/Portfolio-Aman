import { profile } from '../data.js';
import { TextReveal, FadeIn } from '../components/TextReveal.jsx';
import { MagneticLink } from '../components/MagneticButton.jsx';
import { Icon } from '../components/Icon.jsx';

const principles = [
  {
    title: 'Evaluation over hype',
    body: 'Offline benchmarks, error analysis, human feedback loops, and calibrated metrics beat flashy demos every time.',
  },
  {
    title: 'Production-first APIs',
    body: 'Models earn trust when wrapped in FastAPI services, JWT/RBAC auth, tests, Docker images, and CI/CD.',
  },
  {
    title: 'Explainable by default',
    body: 'From SHAP and counterfactuals in fraud detection to grounded citations in RAG, outputs should justify themselves.',
  },
  {
    title: 'Built for real data',
    body: 'Noisy 14-channel EEG signals, 22-language Indic speech, and 30 state-wise KCC datasets demand disciplined preprocessing.',
  },
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <FadeIn immediate>
            <span className="eyebrow">About</span>
          </FadeIn>
          <h1>
            <TextReveal immediate delay={0.04} stagger={0.03}>The short version.</TextReveal>
          </h1>
          <FadeIn immediate delay={0.14}>
            <p>Final-year Computer Applications undergraduate and IIT Ropar AI Major building production-grade LLM agents, RAG pipelines, multilingual speech systems, and applied ML products.</p>
          </FadeIn>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-grid about-grid-top">
            <FadeIn>
              <div className="about-photo">
                <picture>
                  <source srcSet="./images/profile.webp 1x, ./images/profile@2x.webp 2x" type="image/webp" />
                  <img src="./images/profile.jpg" alt={profile.name} width="1000" height="1000" loading="lazy" decoding="async" />
                </picture>
                <div className="about-photo-badge">
                  <span className="about-photo-badge-dot" />
                  <span>{profile.location} · {profile.timezone}</span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.12}>
              <div className="about-prose">
                <h2><span className="num">01</span>Who I am</h2>
                <p>I'm <strong>Aman Jaiswal</strong> — an AI/ML engineer from Ranchi, India pursuing a Bachelor of Science (Computer Applications) at <strong>Ranchi University</strong> (2023–2027), alongside a <strong>Major in Artificial Intelligence from IIT Ropar</strong> (2025–2026).</p>
                <p>Over the last year I've interned across AI evaluation and chatbot backends at <strong>Jilo Health</strong>, full-stack educational AI at <strong>VLED Lab (IIT Ropar)</strong>, multilingual Indic speech research at <strong>Annam.ai (IIT Ropar)</strong> under Prof. Sudarshan Iyengar, and knowledge-graph engineering at <strong>Infosys Springboard</strong>.</p>

                <h2><span className="num">02</span>What I build</h2>
                <p>I enjoy sitting right at the intersection of applied research and software engineering — taking ambiguous problems from noisy raw data to deployed, testable services.</p>
                <ul>
                  <li>LLM agents &amp; tool calling</li>
                  <li>Retrieval-augmented generation</li>
                  <li>Multilingual Indic speech (ASR)</li>
                  <li>Explainable ML &amp; fraud detection</li>
                  <li>FastAPI, Docker &amp; CI/CD</li>
                  <li>Interactive ML dashboards</li>
                </ul>

                <h2><span className="num">03</span>How I work</h2>
                <div className="principles-grid">
                  {principles.map((item) => (
                    <div className="principle-card" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  ))}
                </div>

                <h2><span className="num">04</span>Outside the terminal</h2>
                <p>When I'm not experimenting with models or sharpening backends, I'm competing at national hackathons, contributing to open-source communities (GSSoC, Google Student Ambassador), reading engineering write-ups, and running.</p>

                <div className="btn-group" style={{ marginTop: 'var(--space-8)' }}>
                  <MagneticLink to="/resume" className="btn btn-primary">
                    <Icon name="file" size={16} />
                    View resume
                  </MagneticLink>
                  <MagneticLink href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    <Icon name="external-link" size={16} />
                    Open PDF online
                  </MagneticLink>
                  <MagneticLink href={profile.resumeUrl} download className="btn btn-ghost">
                    <Icon name="download" size={16} />
                    Download PDF
                  </MagneticLink>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
