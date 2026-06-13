import React from 'react';

const FUNCTIONS = [
  {
    text: <>Vitamin E acts as a <strong>scavenger</strong> — it gets itself oxidized (to the <strong>quinone form</strong>) by free radicals, sparing PUFA (polyunsaturated fatty acids) from damage.</>
  },
  {
    text: <>Essential for <strong>membrane structure and integrity</strong> of the cell — hence regarded as a <strong>"membrane antioxidant."</strong></>
  },
  {
    text: <>Prevents <strong>peroxidation of PUFA</strong> in tissues and membranes; protects <strong>RBCs from hemolysis</strong> caused by oxidizing agents (e.g. H₂O₂).</>
  },
  {
    text: <><strong>Reproductive function</strong> — closely associated with reproduction and prevents sterility; preserves the <strong>germinal epithelium of gonads</strong>.</>
  },
  {
    text: <>Increases <strong>heme synthesis</strong> by enhancing the activity of <strong>ALA synthase</strong> and <strong>ALA dehydratase</strong> enzymes.</>
  },
  {
    text: <>Required for <strong>cellular respiration</strong> via the electron transport chain — believed to <strong>stabilize Coenzyme Q</strong>.</>
  },
  {
    text: <>Prevents the <strong>oxidation of Vitamin A and carotenes</strong>.</>
  },
  {
    text: <>Required for proper <strong>storage of creatine</strong> in skeletal muscle.</>
  },
  {
    text: <>Needed for <strong>optimal absorption of amino acids</strong> from the intestine.</>
  },
  {
    text: <>Involved in proper <strong>synthesis of nucleic acids</strong>.</>
  },
  {
    text: <>Protects the <strong>liver</strong> from damage by toxic compounds such as <strong>carbon tetrachloride (CCl₄)</strong>.</>
  },
  {
    text: <>Works with <strong>Vitamins A, C, and β-carotene</strong> to delay the <strong>onset of cataract</strong>.</>
  },
  {
    text: <>Recommended for prevention of <strong>chronic diseases (cancer, heart disease)</strong>; large doses linked to a <strong>40% lower risk of heart disease</strong>; <strong>improves immune function in the elderly</strong>.</>
  },
];

export default function FunctionsTab() {
  return (
    <div>
      <h2>⚙️ Biochemical & Metabolic Functions</h2>
      <p className="panel-desc">Most functions of Vitamin E relate to its core antioxidant property — listed here as the 13 numbered functions from the lecture.</p>

      <div className="card">
        <h3>🛡️ Core Antioxidant Role</h3>
        <p>
          Vitamin E prevents <strong>non-enzymatic oxidation</strong> of cell components (e.g. unsaturated fatty acids)
          by molecular oxygen and free radicals such as <strong>superoxide (O₂⁻)</strong> and{' '}
          <strong>hydrogen peroxide (H₂O₂)</strong>.
        </p>
        <p style={{ marginTop: '8px' }}>
          <strong>Selenium</strong> helps support these functions (works alongside Vitamin E in antioxidant enzyme systems).
        </p>
      </div>

      <h3 style={{ color: 'var(--accent-gold-soft)', fontFamily: "'Playfair Display', serif", margin: '18px 0 12px', fontSize: '18px' }}>
        The 13 Functions
      </h3>

      <div className="func-list">
        {FUNCTIONS.map((fn, i) => (
          <div className="func-item" key={i}>
            <div className="func-num">{i + 1}</div>
            <div className="func-text">{fn.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
