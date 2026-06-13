import React from 'react';

export default function OverviewTab() {
  return (
    <div>
      <h2>🌿 What is Vitamin E?</h2>
      <p className="panel-desc">General introduction, naming, and the famous "vitamin in search of a disease" idea.</p>

      <div className="card">
        <h3>🔑 Key Definition</h3>
        <p>
          <strong>Vitamin E (tocopherol)</strong> is a naturally occurring antioxidant. It is essential for
          normal reproduction in many animals, which is why it is also called the
          <strong> "anti-sterility vitamin."</strong>
        </p>
      </div>

      <div className="card">
        <h3>🤔 "A vitamin in search of a disease"</h3>
        <p>
          This famous description reflects that, unlike vitamins such as C (scurvy) or D (rickets),
          Vitamin E deficiency in humans does not produce one single, clearly defined disease — its
          deficiency effects are subtle and only appear in specific conditions (e.g. fat malabsorption,
          premature infants).
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>🧬 Family of Compounds</h3>
          <p>
            Vitamin E is not a single molecule — it is a name given to a group of
            <strong> tocopherols</strong> and <strong>tocotrienols</strong>.
          </p>
          <div className="pill-row">
            <span className="pill">α-Tocopherol</span>
            <span className="pill">β-Tocopherol</span>
            <span className="pill">γ-Tocopherol</span>
            <span className="pill">δ-Tocopherol</span>
            <span className="pill good">~8 vitamers total</span>
          </div>
        </div>

        <div className="card">
          <h3>⭐ Most Active Form</h3>
          <p>
            About <strong>eight tocopherols (Vitamin E vitamers)</strong> have been identified
            (α, β, γ, δ, etc.).
          </p>
          <p style={{ marginTop: '8px' }}>
            <strong>α-Tocopherol is the most biologically active</strong> form of Vitamin E.
          </p>
        </div>
      </div>

      <div className="card">
        <h3>🏷️ Naming Logic (from Fig. 7.10)</h3>
        <p>
          The tocopherols differ only in the position/number of <strong>methyl group substitutions</strong> on the
          chromane ring:
        </p>
        <ul>
          <li><strong>α-Tocopherol</strong> = 5,7,8-trimethyltocol (3 methyl groups)</li>
          <li><strong>β-Tocopherol</strong> = 5,8-dimethyltocol</li>
          <li><strong>γ-Tocopherol</strong> = 7,8-dimethyltocol</li>
        </ul>
      </div>
    </div>
  );
}
