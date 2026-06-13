import React from 'react';

export default function FreeRadicalsTab() {
  return (
    <div>
      <h2>⚡ Antioxidants, Free Radicals & Oxidative Stress</h2>
      <p className="panel-desc">Mechanisms behind free radical damage and how antioxidants neutralize them.</p>

      <div className="grid-2">
        <div className="card">
          <h3>🛡️ What Are Antioxidants?</h3>
          <p>Compounds that <strong>neutralize free radicals</strong>.</p>
        </div>
        <div className="card">
          <h3>☢️ What Are Free Radicals?</h3>
          <p>
            <strong>Unstable organic molecules</strong> with an <strong>unpaired valence electron</strong>,
            making them highly reactive.
          </p>
        </div>
      </div>

      <div className="card">
        <h3>🔁 The Electron-Stealing Chain Reaction</h3>
        <p>
          A free radical has one or more unpaired electrons. To gain stability, it attacks a stable but
          vulnerable molecule and <strong>steals an electron</strong>. The molecule that loses the electron
          becomes a free radical itself, and attacks another — creating a <strong>chain reaction</strong>.
        </p>
        <div className="fr-flow">
          <div className="fr-box">Stable Molecule</div>
          <div className="fr-arrow">→</div>
          <div className="fr-box danger">Attacked by Free Radical (loses e⁻)</div>
          <div className="fr-arrow">→</div>
          <div className="fr-box danger">Becomes New Free Radical</div>
          <div className="fr-arrow">→</div>
          <div className="fr-box danger">Attacks Next Molecule...</div>
        </div>
        <p style={{ marginTop: '14px' }}>
          <strong>Antioxidants (e.g. Vitamin E)</strong> break this chain by <strong>donating one of their own electrons</strong>
          — and remain stable in either form, so they do not themselves become damaging free radicals.
        </p>
        <div className="fr-flow">
          <div className="fr-box shield">Vitamin E (Antioxidant)</div>
          <div className="fr-arrow">→</div>
          <div className="fr-box shield">Donates electron</div>
          <div className="fr-arrow">→</div>
          <div className="fr-box">Free Radical Neutralized</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>🌍 Sources of Free Radicals</h3>
          <p>Factors that increase free radical production:</p>
          <ul>
            <li>Ingested toxins</li>
            <li>Environmental pollutants</li>
            <li>Excessive UV-A exposure</li>
            <li>Tobacco smoke / air pollution</li>
            <li>Normal metabolic reactions (oxygen use)</li>
          </ul>
        </div>

        <div className="card">
          <h3>🧩 Types of Free Radicals</h3>
          <ul>
            <li><strong>Reactive Oxygen Species (ROS)</strong></li>
            <li><strong>Reactive Nitrogen Species (RNS)</strong> — e.g. NO</li>
            <li><strong>Reactive Metabolites/Intermediates</strong> — from metabolic activation of drugs, toxins, pollutants, cigarette smoke</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h3>🔥 Oxidative Stress</h3>
        <p>
          <strong>Oxidative stress</strong> occurs when free radicals accumulate <strong>faster than the body can metabolize them</strong>.
          This damages <strong>DNA</strong> and <strong>proteins</strong>, and alters cell structure.
        </p>
        <p style={{ marginTop: '10px' }}><strong>Excess free radicals → chronic diseases, including:</strong></p>
        <div className="pill-row">
          <span className="pill warn">Heart Disease</span>
          <span className="pill warn">Cancer</span>
          <span className="pill warn">Aging</span>
          <span className="pill warn">Diabetes</span>
          <span className="pill warn">Parkinson's Disease</span>
          <span className="pill warn">Alzheimer's Disease</span>
          <span className="pill warn">Arthritis</span>
          <span className="pill warn">Macular Degeneration</span>
        </div>
      </div>

      <div className="card">
        <h3>✅ Beneficial Side of Free Radicals</h3>
        <p>
          Free radical attacks aren't always harmful — the <strong>immune system uses free radicals</strong>
          as an <strong>"oxidative burst"</strong> to destroy disease-causing viruses and bacteria.
        </p>
      </div>

      <div className="card">
        <h3>🧫 Body's Defense Systems</h3>
        <ul>
          <li>The <strong>immune system</strong> uses enzymes to disable free radicals — these enzymes depend on <strong>selenium, copper, manganese, and zinc</strong>. Inadequate dietary minerals weaken this defense.</li>
          <li>This system becomes <strong>less efficient with age</strong>, letting free radical damage accumulate.</li>
          <li><strong>Vitamin E</strong> protects body lipids (cell membranes, lipoproteins) by stopping the free-radical chain reaction.</li>
          <li><strong>Vitamin C</strong> protects watery components (blood fluid) and is especially good against air pollution/cigarette smoke radicals — it may also <strong>restore oxidized Vitamin E back to its active state</strong>.</li>
        </ul>
        <p style={{ marginTop: '10px' }}>Together, antioxidants & phytochemicals act by:</p>
        <div className="pill-row">
          <span className="pill good">Limiting free-radical formation</span>
          <span className="pill good">Destroying radicals/precursors</span>
          <span className="pill good">Stimulating antioxidant enzymes</span>
          <span className="pill good">Repairing oxidative damage</span>
          <span className="pill good">Stimulating repair enzymes</span>
        </div>
      </div>
    </div>
  );
}
