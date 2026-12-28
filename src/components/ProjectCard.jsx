import { Icon } from './Icon.jsx';

function ProjectArtwork({ type }) {
  const base = {
    className: 'project-artwork-svg',
    viewBox: '0 0 400 220',
    fill: 'none',
    'aria-hidden': 'true',
  };

  switch (type) {
    case 'fraud-graph':
      return (
        <svg {...base}>
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.5">
            <line x1="90" y1="70" x2="170" y2="55" />
            <line x1="170" y1="55" x2="230" y2="110" />
            <line x1="230" y1="110" x2="155" y2="155" />
            <line x1="155" y1="155" x2="90" y2="70" />
            <line x1="170" y1="55" x2="155" y2="155" />
            <line x1="230" y1="110" x2="310" y2="65" />
            <line x1="230" y1="110" x2="320" y2="145" />
            <line x1="310" y1="65" x2="320" y2="145" />
            <line x1="90" y1="70" x2="48" y2="132" strokeDasharray="4 4" />
            <line x1="155" y1="155" x2="215" y2="190" strokeDasharray="4 4" />
          </g>
          <circle cx="164" cy="108" r="64" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="6 6" />
          <circle cx="90" cy="70" r="9" fill="rgba(255,255,255,0.9)" />
          <circle cx="170" cy="55" r="7" fill="rgba(255,255,255,0.75)" />
          <circle cx="230" cy="110" r="12" fill="rgba(254,202,202,0.95)" stroke="#fff" strokeWidth="2.5" />
          <circle cx="155" cy="155" r="9" fill="rgba(255,255,255,0.9)" />
          <circle cx="310" cy="65" r="7" fill="rgba(255,255,255,0.65)" />
          <circle cx="320" cy="145" r="8" fill="rgba(255,255,255,0.7)" />
          <circle cx="48" cy="132" r="5" fill="rgba(255,255,255,0.45)" />
          <circle cx="215" cy="190" r="5" fill="rgba(255,255,255,0.45)" />
          <rect x="20" y="20" width="124" height="26" rx="13" fill="rgba(0,0,0,0.32)" stroke="rgba(255,255,255,0.28)" />
          <text x="82" y="37" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">AUC 99.35%</text>
        </svg>
      );
    case 'radar':
      return (
        <svg {...base}>
          <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.2">
            <circle cx="200" cy="115" r="32" />
            <circle cx="200" cy="115" r="64" />
            <circle cx="200" cy="115" r="96" />
            <line x1="200" y1="12" x2="200" y2="215" />
            <line x1="88" y1="115" x2="312" y2="115" />
          </g>
          <path d="M200 115 L268 47 A96 96 0 0 1 296 115 Z" fill="rgba(255,255,255,0.18)" />
          <circle cx="238" cy="78" r="6" fill="#fff" />
          <circle cx="152" cy="88" r="4.5" fill="rgba(255,255,255,0.8)" />
          <circle cx="248" cy="148" r="5" fill="rgba(255,255,255,0.85)" />
          <circle cx="176" cy="158" r="4" fill="rgba(255,255,255,0.65)" />
          <circle cx="200" cy="115" r="4" fill="#fff" />
          <rect x="20" y="20" width="154" height="26" rx="13" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.3)" />
          <text x="97" y="37" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">7 SOURCES · 50+</text>
        </svg>
      );
    case 'eeg':
      return (
        <svg {...base}>
          <path d="M18 68 Q40 42 58 68 T96 68 T130 48 T166 78 T202 52 T240 82 T278 60 T318 72 T382 62" stroke="rgba(255,255,255,0.85)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M18 112 Q46 136 74 112 T124 96 T172 126 T222 102 T266 130 T320 108 T382 118" stroke="rgba(255,255,255,0.58)" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M18 158 Q48 144 82 158 T146 172 T210 144 T274 166 T338 150 T382 162" stroke="rgba(255,255,255,0.38)" strokeWidth="1.6" strokeLinecap="round" />
          <g stroke="rgba(255,255,255,0.12)" strokeWidth="1">
            <line x1="100" y1="28" x2="100" y2="196" />
            <line x1="200" y1="28" x2="200" y2="196" />
            <line x1="300" y1="28" x2="300" y2="196" />
          </g>
          <rect x="20" y="20" width="174" height="26" rx="13" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.28)" />
          <text x="107" y="37" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">14-CH · -95% NOISE</text>
        </svg>
      );
    case 'bars':
      return (
        <svg {...base}>
          <g fill="rgba(255,255,255,0.22)">
            <rect x="52" y="138" width="26" height="44" rx="5" />
            <rect x="92" y="116" width="26" height="66" rx="5" />
            <rect x="132" y="128" width="26" height="54" rx="5" />
            <rect x="172" y="96" width="26" height="86" rx="5" />
            <rect x="212" y="84" width="26" height="98" rx="5" fill="rgba(255,255,255,0.45)" />
            <rect x="252" y="64" width="26" height="118" rx="5" fill="rgba(255,255,255,0.68)" />
            <rect x="292" y="48" width="26" height="134" rx="5" fill="rgba(255,255,255,0.9)" />
          </g>
          <path d="M65 126 L105 104 L145 112 L185 84 L225 70 L265 52 L305 36" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="305" cy="36" r="5" fill="#fff" />
          <rect x="20" y="20" width="126" height="26" rx="13" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.3)" />
          <text x="83" y="37" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">97.46% ACC</text>
        </svg>
      );
    case 'frontier':
      return (
        <svg {...base}>
          <path d="M56 176 Q116 74 338 56" stroke="rgba(255,255,255,0.9)" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M56 176 Q150 156 338 112" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="142" cy="112" r="7" fill="rgba(255,255,255,0.85)" />
          <circle cx="196" cy="126" r="4" fill="rgba(255,255,255,0.5)" />
          <circle cx="242" cy="108" r="4.5" fill="rgba(255,255,255,0.55)" />
          <circle cx="164" cy="144" r="4" fill="rgba(255,255,255,0.45)" />
          <circle cx="278" cy="72" r="9" fill="#fff" />
          <line x1="56" y1="180" x2="346" y2="180" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
          <line x1="56" y1="42" x2="56" y2="180" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
          <rect x="20" y="20" width="136" height="26" rx="13" fill="rgba(0,0,0,0.32)" stroke="rgba(255,255,255,0.28)" />
          <text x="88" y="37" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">SHARPE 1.458</text>
        </svg>
      );
    case 'pipeline':
      return (
        <svg {...base}>
          <g stroke="rgba(255,255,255,0.45)" strokeWidth="2">
            <line x1="108" y1="112" x2="160" y2="112" />
            <line x1="240" y1="112" x2="292" y2="112" />
            <path d="M108 112 C132 112 132 68 160 68" />
            <path d="M108 112 C132 112 132 156 160 156" />
          </g>
          <rect x="38" y="88" width="70" height="48" rx="12" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" />
          <rect x="160" y="48" width="80" height="36" rx="10" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
          <rect x="160" y="94" width="80" height="36" rx="10" fill="rgba(255,255,255,0.3)" stroke="#fff" strokeWidth="1.8" />
          <rect x="160" y="140" width="80" height="36" rx="10" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
          <rect x="292" y="88" width="70" height="48" rx="12" fill="rgba(255,255,255,0.25)" stroke="#fff" strokeWidth="1.8" />
          <circle cx="73" cy="112" r="5" fill="#fff" />
          <circle cx="327" cy="112" r="5" fill="#fff" />
          <rect x="20" y="20" width="144" height="26" rx="13" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.3)" />
          <text x="92" y="37" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">~3S STREAM RAG</text>
        </svg>
      );
    case 'vision':
      return (
        <svg {...base}>
          <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.2">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect key={`${r}-${c}`} x={136 + c * 32} y={48 + r * 32} width="30" height="30" rx="4" fill={(r + c) % 3 === 0 ? 'rgba(255,255,255,0.18)' : 'transparent'} />
              ))
            )}
          </g>
          <path d="M120 68 V40 H148 M280 68 V40 H252 M120 156 V184 H148 M280 156 V184 H252" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="112" y1="112" x2="288" y2="112" stroke="rgba(255,255,255,0.9)" strokeWidth="1.8" strokeDasharray="6 4" />
          <rect x="20" y="20" width="138" height="26" rx="13" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.3)" />
          <text x="89" y="37" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">30 VIT PASSES</text>
        </svg>
      );
    case 'kg':
      return (
        <svg {...base}>
          <g stroke="rgba(255,255,255,0.38)" strokeWidth="1.6">
            <line x1="110" y1="110" x2="200" y2="62" />
            <line x1="110" y1="110" x2="200" y2="158" />
            <line x1="200" y1="62" x2="294" y2="96" />
            <line x1="200" y1="158" x2="294" y2="96" />
            <line x1="200" y1="62" x2="200" y2="158" />
            <line x1="294" y1="96" x2="344" y2="152" />
          </g>
          <circle cx="110" cy="110" r="14" fill="rgba(255,255,255,0.88)" />
          <circle cx="200" cy="62" r="10" fill="rgba(255,255,255,0.68)" />
          <circle cx="200" cy="158" r="10" fill="rgba(255,255,255,0.68)" />
          <circle cx="294" cy="96" r="12" fill="rgba(255,255,255,0.82)" />
          <circle cx="344" cy="152" r="7" fill="rgba(255,255,255,0.55)" />
          <rect x="20" y="20" width="142" height="26" rx="13" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.3)" />
          <text x="91" y="37" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">&lt;100MS SEARCH</text>
        </svg>
      );
    case 'lidar':
      return (
        <svg {...base}>
          <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.2">
            <path d="M90 178 A110 110 0 0 1 310 178" />
            <path d="M126 178 A74 74 0 0 1 274 178" />
            <path d="M162 178 A38 38 0 0 1 238 178" />
            <line x1="200" y1="178" x2="112" y2="96" />
            <line x1="200" y1="178" x2="200" y2="54" />
            <line x1="200" y1="178" x2="288" y2="96" />
          </g>
          <rect x="132" y="106" width="24" height="24" rx="4" fill="rgba(255,255,255,0.75)" />
          <rect x="246" y="88" width="28" height="18" rx="4" fill="rgba(255,255,255,0.55)" />
          <circle cx="200" cy="178" r="7" fill="#fff" />
          <rect x="20" y="20" width="132" height="26" rx="13" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.3)" />
          <text x="86" y="37" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">ROS2 · LIDAR</text>
        </svg>
      );
    default:
      return (
        <svg {...base}>
          <path d="M40 162 L92 140 L138 152 L192 104 L244 120 L300 72 L360 58" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 162 L92 140 L138 152 L192 104 L244 120 L300 72 L360 58 L360 190 L40 190 Z" fill="rgba(255,255,255,0.16)" />
          <circle cx="300" cy="72" r="5" fill="#fff" />
          <circle cx="360" cy="58" r="5" fill="#fff" />
          <rect x="20" y="20" width="128" height="26" rx="13" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.3)" />
          <text x="84" y="37" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="0.8">TIME SERIES</text>
        </svg>
      );
  }
}

export default function ProjectCard({ project }) {
  const isExternal = project.href.startsWith('http');

  return (
    <a
      className="project-card"
      href={project.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
    >
      <div className={`project-visual project-visual-${project.gradient}`}>
        <ProjectArtwork type={project.artwork} />
        <span className="project-arrow" aria-hidden="true">
          <Icon name="arrow-up-right" size={16} />
        </span>
      </div>
      <div className="project-body">
        <div className="project-meta">
          <span className="project-year">{project.year}</span>
          <span className="project-tag">{project.tag}</span>
        </div>
        {project.badge && (
          <div className="project-badge">
            <Icon name="award" size={13} />
            <span>{project.badge}</span>
          </div>
        )}
        <div>
          <h3>{project.title}</h3>
          {project.subtitle && <div className="project-subtitle">{project.subtitle}</div>}
        </div>
        <p>{project.description}</p>
        {project.metrics && project.metrics.length > 0 && (
          <ul className="project-metrics" aria-label="Key results">
            {project.metrics.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}
        <div className="project-footer">
          <div className="project-tech">
            {project.tech.map((t) => <span key={t}>{t}</span>)}
          </div>
          <span className="project-source">
            <Icon name="github" size={13} />
            Source
          </span>
        </div>
      </div>
    </a>
  );
}
