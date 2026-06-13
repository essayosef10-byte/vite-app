import React from 'react';

export default function DiseaseTab() {
  return (
    <div>
      <h2>🛡️ Defense Against Cancer & Heart Disease</h2>
      <p className="panel-desc">How antioxidant vitamins relate to specific disease protection — and the limits of the evidence.</p>

      <div className="card">
        <h3>🎗️ Defending Against Cancer</h3>
        <ul>
          <li>Cancers occur when <strong>cellular DNA is damaged</strong>, causing mutations — sometimes from <strong>free-radical attacks</strong>.</li>
          <li><strong>Antioxidants may reduce cancer risk</strong> by protecting DNA from oxidative damage.</li>
          <li>Diets rich in <strong>Vitamin C</strong> correlate with <strong>lower cancer rates</strong>, especially of the <strong>mouth, larynx, esophagus, and stomach</strong>.</li>
          <li>⚠️ These correlations reflect benefits of a diet rich in fruits/vegetables and low in fat — they do <strong>not necessarily support taking Vitamin C supplements</strong> to treat/prevent cancer.</li>
          <li>The <strong>protective effect of Vitamin E against cancer is less consistent</strong> than that of Vitamin C — however, people with <strong>low Vitamin E blood levels have higher rates of certain cancers</strong>.</li>
          <li>Fruits/vegetables rich in <strong>beta-carotene and other carotenoids</strong> also show a cancer-protective effect in several studies.</li>
        </ul>
      </div>

      <div className="card">
        <h3>❤️ Defending Against Heart Disease</h3>
        <ul>
          <li><strong>High LDL cholesterol</strong> is a major cardiovascular risk factor.</li>
          <li>Free radicals in arteries <strong>oxidize LDL cholesterol</strong> → oxidized LDL accelerates <strong>artery-clogging plaque formation</strong>.</li>
          <li>Free radicals also oxidize <strong>PUFA in cell membranes</strong>, initiating changes in artery walls that <strong>decrease blood flow</strong>.</li>
          <li>Oxidative damage in artery walls is <strong>increased by diets high in saturated fat or cigarette smoke</strong>.</li>
          <li>Diets high in <strong>fruits/vegetables + low saturated fat</strong> increase antioxidant action against LDL oxidation, helping decrease atherosclerosis development.</li>
          <li><strong>Vitamin E especially</strong> may protect against cardiovascular disease — people consuming diets rich in Vitamin E have <strong>lower cardiovascular death rates</strong> (epidemiological studies).</li>
          <li><strong>Vitamin C</strong> may also protect against LDL oxidation, raise HDL, lower total cholesterol, improve blood pressure, and decrease free radical oxidation in artery walls following a high-fat meal.</li>
        </ul>
      </div>

      <div className="card">
        <h3>🍽️ The Bigger Picture: Food, Nutrients & Phytochemicals</h3>
        <p>The lecture's food diagram groups dietary components into:</p>
        <div className="grid-2" style={{ marginTop: '10px' }}>
          <div>
            <h3 style={{ fontSize: '14px' }}>Nutrients (energy & building materials)</h3>
            <div className="pill-row">
              <span className="pill">Lipids</span>
              <span className="pill">Proteins</span>
              <span className="pill">Carbohydrates</span>
              <span className="pill">Water</span>
              <span className="pill">Vitamins</span>
              <span className="pill">Minerals</span>
              <span className="pill">Fibers</span>
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '14px' }}>Non-nutrients (regulate metabolism)</h3>
            <div className="pill-row">
              <span className="pill good">Phytochemicals</span>
              <span className="pill good">Pigments</span>
              <span className="pill good">Antioxidants (Zn, Se, Vit C, E, β-carotene)</span>
              <span className="pill good">Cys / GSH</span>
            </div>
          </div>
        </div>
        <p style={{ marginTop: '12px' }}>
          The overall theme: antioxidant vitamins and minerals work <strong>together</strong> as a network —
          Vitamin E protects lipid environments, Vitamin C protects aqueous environments and regenerates
          Vitamin E, and trace minerals (Se, Cu, Mn, Zn) power the enzymatic antioxidant defenses.
        </p>
      </div>
    </div>
  );
}
