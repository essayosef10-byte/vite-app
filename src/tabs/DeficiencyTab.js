import React from 'react';

export default function DeficiencyTab() {
  return (
    <div>
      <h2>⚖️ Deficiency, Toxicity & Practical Notes</h2>
      <p className="panel-desc">Who is at risk, dosage limits, food handling, and supplement guidance.</p>

      <div className="card">
        <h3>⚠️ Who Is Likely to Be Deficient?</h3>
        <p><strong>Severe Vitamin E deficiency is rare.</strong> When it occurs, symptoms include:</p>
        <div className="pill-row">
          <span className="pill warn">Lack of vitality</span>
          <span className="pill warn">Lethargy</span>
          <span className="pill warn">Apathy</span>
          <span className="pill warn">Inability to concentrate</span>
          <span className="pill warn">Muscle weakness</span>
        </div>
        <p style={{ marginTop: '10px', fontSize: '12px', color: 'var(--text-faint)' }}>Reference: Snapshot 7-3, p. 226</p>
      </div>

      <div className="card">
        <h3>🚫 Can You Take Too Much?</h3>
        <ul>
          <li><strong>No harmful effects at 50× RDA</strong> (≈1,200–1,500 IU).</li>
          <li>At <strong>2,400 IU/day</strong>, may cause <strong>bleeding</strong> due to Vitamin E's clot-preventing (anticoagulant) ability.</li>
          <li>May <strong>reduce the body's supply of Vitamin A</strong>.</li>
          <li>May <strong>alter the immune system</strong>.</li>
          <li><strong>Vitamin E toxicity is rare overall.</strong></li>
        </ul>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>🥗 Natural Foods or Supplements?</h3>
          <ul>
            <li><strong>Natural form is more bioavailable.</strong></li>
            <li>It's <strong>easier to obtain the needed amount from supplements</strong> when diet is insufficient.</li>
          </ul>
        </div>

        <div className="card">
          <h3>💊 Who Should Take Supplements?</h3>
          <div className="pill-row">
            <span className="pill">People over 55</span>
            <span className="pill">Smokers</span>
            <span className="pill">Alcohol abusers</span>
            <span className="pill">Inadequate dietary intake / increased needs</span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>🍳 Miscellaneous — Storage & Cooking Notes</h3>
        <ul>
          <li><strong>Freezing</strong> may destroy Vitamin E.</li>
          <li><strong>Extreme heat</strong> causes Vitamin E to break down.</li>
          <li><strong>Avoid deep-fat frying</strong> foods that are natural sources of Vitamin E.</li>
          <li>Vitamin E <strong>reduces potential toxicity of Vitamin A</strong> — but excessive Vitamin E doses can cause <strong>Vitamin A depletion</strong>.</li>
        </ul>
      </div>
    </div>
  );
}
