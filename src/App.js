import React, { useState } from 'react';
import OverviewTab from './tabs/OverviewTab';
import ChemistryTab from './tabs/ChemistryTab';
import FunctionsTab from './tabs/FunctionsTab';
import DeficiencyTab from './tabs/DeficiencyTab';
import FreeRadicalsTab from './tabs/FreeRadicalsTab';
import DiseaseTab from './tabs/DiseaseTab';
import QuizTab from './tabs/QuizTab';

const TABS = [
  { id: 'overview', label: 'Overview', icon: '🌿' },
  { id: 'chemistry', label: 'Chemistry & Absorption', icon: '🧪' },
  { id: 'functions', label: 'Biochemical Functions', icon: '⚙️' },
  { id: 'deficiency', label: 'Deficiency & Toxicity', icon: '⚖️' },
  { id: 'radicals', label: 'Free Radicals & Oxidative Stress', icon: '⚡' },
  { id: 'disease', label: 'Disease Defense', icon: '🛡️' },
  { id: 'quiz', label: 'Question Bank', icon: '📝' },
];

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderTab = () => {
    switch (activeTab) {
      case 'overview': return <OverviewTab />;
      case 'chemistry': return <ChemistryTab />;
      case 'functions': return <FunctionsTab />;
      case 'deficiency': return <DeficiencyTab />;
      case 'radicals': return <FreeRadicalsTab />;
      case 'disease': return <DiseaseTab />;
      case 'quiz': return <QuizTab />;
      default: return null;
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-eyebrow">Biochemistry · 406 BC</div>
        <h1>Vitamin E — Study Guide</h1>
        <p className="subtitle">
          Tocopherols, antioxidant defense, free radicals & oxidative stress —
          based on lecture notes of Dr. Rasha F. Zahran, Assistant Professor of Biochemistry, Faculty of Science.
        </p>
        <div className="header-meta">
          <span className="meta-chip">Course: <b>Biochemistry (Vitamins)</b></span>
          <span className="meta-chip">Topic: <b>Vitamin E</b></span>
          <span className="meta-chip">Author: <b>Yousef Eissa</b></span>
        </div>
        <div className="dedication">for his love, Shosho 💛</div>
      </header>

      <nav className="tabs-nav">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="panel">
        {renderTab()}
      </main>

      <footer className="footer">
        "Vitamin E — a vitamin in search of a disease." · Study guide compiled by Yousef Eissa
      </footer>
    </div>
  );
}

export default App;
