import './WhyMineImpact.css';

export default function WhyMineImpact() {
  return (
    <section className="why-section">
      <div className="container why-grid">
        {/* Left Column: Industrial-Environmental Themed SVG Illustration */}
        <div className="why-visual-wrapper">
          <svg viewBox="0 0 500 500" className="why-svg-graphic" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background grids and circular flows */}
            <circle cx="250" cy="250" r="220" stroke="var(--emerald-100)" strokeWidth="1.5" strokeDasharray="5 5" />
            <circle cx="250" cy="250" r="180" stroke="var(--charcoal-200)" strokeWidth="1" />
            
            {/* Glowing gradient backdrops */}
            <defs>
              <radialGradient id="green-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--emerald-400)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--emerald-400)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="metal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--charcoal-800)" />
                <stop offset="100%" stopColor="var(--charcoal-950)" />
              </linearGradient>
              <linearGradient id="emerald-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--emerald-400)" />
                <stop offset="100%" stopColor="var(--emerald-600)" />
              </linearGradient>
            </defs>
            
            <circle cx="250" cy="250" r="120" fill="url(#green-glow)" />

            {/* Mining Mountain silhouette at the bottom */}
            <path d="M120 380 L220 230 L270 300 L380 180 L450 380 Z" fill="url(#metal-grad)" opacity="0.85" />
            <path d="M180 380 L280 200 L320 270 L400 380 Z" fill="var(--charcoal-700)" opacity="0.5" />

            {/* Industrial Refinery tower overlay */}
            <rect x="300" y="220" width="30" height="90" fill="var(--charcoal-900)" rx="2" />
            <rect x="310" y="160" width="10" height="60" fill="var(--charcoal-800)" />
            <line x1="310" y1="180" x2="320" y2="180" stroke="var(--emerald-400)" strokeWidth="2" />
            <line x1="310" y1="200" x2="320" y2="200" stroke="var(--emerald-400)" strokeWidth="2" />
            <path d="M 315 160 Q 305 130 325 110" stroke="var(--charcoal-400)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />

            {/* Green ecological overlay (Leaves / Planet outline) */}
            <path d="M150 260 C150 200, 200 150, 250 150 C300 150, 350 200, 350 260" stroke="var(--emerald-500)" strokeWidth="3" strokeLinecap="round" />
            <path d="M220 180 Q250 120 280 180" stroke="var(--emerald-400)" strokeWidth="2" strokeDasharray="3 3" />
            
            {/* The leaf symbol emerging at the peak */}
            <g transform="translate(235, 125) scale(1.2)">
              <path d="M12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2ZM13 18H11V16H13V18ZM13 14H11V7H13V14Z" fill="var(--emerald-500)" style={{display: 'none'}} />
              {/* Custom SVG leaf */}
              <path d="M12 2C12 2 6 8 6 13C6 16.31 8.69 19 12 19C15.31 19 18 16.31 18 13C18 8 12 2 12 2Z" fill="url(#emerald-grad)" />
              <path d="M12 7 V18" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M12 11 Q15 10 15.5 12" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" />
              <path d="M12 14 Q9 13 8.5 15" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" />
            </g>

            {/* Data-dots orbiting */}
            <circle cx="100" cy="220" r="6" fill="var(--amber-500)" className="animate-float" />
            <circle cx="410" cy="260" r="5" fill="var(--emerald-400)" />
            <circle cx="210" cy="320" r="7" fill="var(--blue-500)" />
          </svg>
        </div>

        {/* Right Column: Narrative */}
        <div className="why-content">
          <div className="section-tag why-tag">Our Philosophy</div>
          <h2 className="section-title text-left">Why MineImpact?</h2>
          
          <div className="why-text-block">
            <p>
              Mining and metallurgy are essential to modern society. Metals and minerals are required for infrastructure, transportation, electronics, renewable energy technologies, manufacturing, and countless everyday products.
            </p>
            <p>
              However, extracting and processing these resources can require significant amounts of energy, water, land, and raw materials while generating emissions and waste.
            </p>
            <p>
              Understanding these impacts is not always simple because environmental impacts can occur across many interconnected lifecycle stages.
            </p>
            <p>
              MineImpact was created to provide a structured digital approach for bringing these lifecycle impacts together and making them easier to understand, analyze, compare, and communicate.
            </p>

            <div className="glass-panel why-quote-card">
              <div className="why-quote-ribbon"></div>
              <p className="why-quote-text">
                "Evaluating ecological parameters is no longer just about regional operations — we must calculate footprints <strong>from extraction to end-of-life</strong>."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
