import React from 'react';

export default function ChemistryTab() {
  return (
    <div>
      <h2>🧪 Chemistry, Absorption, Transport & Storage</h2>
      <p className="panel-desc">Structure basis and how Vitamin E moves through the body.</p>

      <div className="card">
        <h3>🔬 Chemical Structure</h3>
        <ul>
          <li>Tocopherols are derivatives of a <strong>6-hydroxy chromane (tocol)</strong> ring system.</li>
          <li>Attached to this ring is an <strong>isoprenoid side chain made of 3 units</strong>.</li>
          <li>The <strong>antioxidant property is due to the chromane ring</strong> — this is the functional part that "donates" electrons to free radicals.</li>
          <li>The different tocopherols (α, β, γ) differ by the number/position of methyl groups on the chromane ring.</li>
        </ul>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>🍽️ Absorption</h3>
          <ul>
            <li>Vitamin E is absorbed <strong>along with fat</strong> in the <strong>small intestine</strong>.</li>
            <li><strong>Bile salts are necessary</strong> for its absorption (since it is fat-soluble).</li>
          </ul>
        </div>

        <div className="card">
          <h3>🚚 Transport</h3>
          <ul>
            <li>In the liver, Vitamin E is incorporated into <strong>lipoproteins</strong>.</li>
            <li>Mainly carried by <strong>VLDL and LDL</strong>.</li>
          </ul>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>🏠 Storage Sites</h3>
          <p>Vitamin E is stored mainly in:</p>
          <div className="pill-row">
            <span className="pill">Adipose tissue</span>
            <span className="pill">Liver</span>
            <span className="pill">Muscle</span>
          </div>
        </div>

        <div className="card">
          <h3>🩸 Normal Plasma Level</h3>
          <p>
            The normal plasma level of tocopherol is <strong>less than 1 mg/dL</strong>.
          </p>
        </div>
      </div>

      <div className="card">
        <h3>💧 Lipophilic Nature & Location</h3>
        <p>
          Vitamin E is <strong>lipophilic</strong> (fat-loving) in character, so it is found associated with:
        </p>
        <div className="pill-row">
          <span className="pill">Lipoproteins</span>
          <span className="pill">Fat deposits</span>
          <span className="pill">Cellular membranes</span>
        </div>
        <p style={{ marginTop: '10px' }}>
          Because of this location, it directly <strong>protects against peroxidation reactions</strong> happening
          right where unsaturated fatty acids live — inside membranes and lipoproteins.
        </p>
      </div>
    </div>
  );
}
