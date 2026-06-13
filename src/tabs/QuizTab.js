import React, { useState } from 'react';

const QUESTIONS = [
  {
    q: "Why is Vitamin E also called the 'anti-sterility vitamin'?",
    options: [
      "Because it cures bacterial infections",
      "Because it is essential for normal reproduction in many animals",
      "Because it prevents tooth decay",
      "Because it lowers blood sugar"
    ],
    correct: 1,
    explain: "Vitamin E is essential for normal reproduction in many animals, hence the name 'anti-sterility vitamin.'"
  },
  {
    q: "Which tocopherol is described as the most active form of Vitamin E?",
    options: ["β-Tocopherol", "γ-Tocopherol", "δ-Tocopherol", "α-Tocopherol"],
    correct: 3,
    explain: "α-Tocopherol (5,7,8-trimethyltocol) is the most biologically active of the tocopherols."
  },
  {
    q: "What structural feature of tocopherols is responsible for their antioxidant property?",
    options: ["The isoprenoid side chain", "The chromane ring", "The hydroxyl group on the side chain", "The methyl ester bond"],
    correct: 1,
    explain: "The antioxidant property of tocopherols is due to the chromane ring (part of the 6-hydroxy chromane / tocol structure)."
  },
  {
    q: "Vitamin E absorption in the small intestine requires the presence of:",
    options: ["Pancreatic amylase", "Bile salts", "Gastric acid only", "Vitamin C"],
    correct: 1,
    explain: "Since Vitamin E is fat-soluble, bile salts are necessary for its absorption along with dietary fat."
  },
  {
    q: "Which lipoproteins carry Vitamin E after it is incorporated in the liver?",
    options: ["HDL only", "Chylomicrons only", "VLDL and LDL", "Albumin-bound free form"],
    correct: 2,
    explain: "In the liver, Vitamin E is incorporated into lipoproteins, mainly VLDL and LDL, for transport."
  },
  {
    q: "What is the normal plasma level of tocopherol?",
    options: ["Less than 1 mg/dL", "5-10 mg/dL", "10-20 mg/dL", "Over 50 mg/dL"],
    correct: 0,
    explain: "The normal plasma level of tocopherol is less than 1 mg/dL."
  },
  {
    q: "When Vitamin E neutralizes a free radical, it gets oxidized to which form?",
    options: ["Phenol form", "Quinone form", "Carboxylic acid form", "Aldehyde form"],
    correct: 1,
    explain: "Vitamin E acts as a scavenger and gets itself oxidized to the quinone form, sparing PUFA from oxidation."
  },
  {
    q: "Vitamin E enhances heme synthesis by increasing the activity of which enzymes?",
    options: [
      "ALA synthase and ALA dehydratase",
      "Cytochrome oxidase and catalase",
      "Superoxide dismutase and glutathione peroxidase",
      "Ferrochelatase and uroporphyrinogen decarboxylase"
    ],
    correct: 0,
    explain: "Vitamin E increases heme synthesis by enhancing the activity of ALA synthase and ALA dehydratase."
  },
  {
    q: "Vitamin E is believed to play a role in cellular respiration by stabilizing which compound?",
    options: ["Cytochrome C", "NADH", "Coenzyme Q", "ATP synthase"],
    correct: 2,
    explain: "Vitamin E is required for cellular respiration via the electron transport chain and is believed to stabilize Coenzyme Q."
  },
  {
    q: "Vitamin E protects the liver against damage caused by which toxic compound (mentioned in the lecture)?",
    options: ["Ethanol", "Carbon tetrachloride (CCl4)", "Aspirin", "Acetaminophen"],
    correct: 1,
    explain: "Vitamin E protects the liver from being damaged by toxic compounds such as carbon tetrachloride (CCl4)."
  },
  {
    q: "At approximately what intake level were no harmful effects observed (per lecture)?",
    options: ["10x RDA", "50x RDA (1200-1500 IU)", "100x RDA", "RDA level only"],
    correct: 1,
    explain: "No harmful effects were observed at 50x RDA (approximately 1,200-1,500 IU)."
  },
  {
    q: "At 2,400 IU/day, what adverse effect of Vitamin E may occur?",
    options: ["Hair loss", "Bleeding, due to its clot-preventing ability", "Kidney stones", "Hyperthyroidism"],
    correct: 1,
    explain: "At 2,400 IU/day, Vitamin E may cause bleeding because of its clot-preventing (anticoagulant) ability."
  },
  {
    q: "Which mineral is highlighted as helping support Vitamin E's antioxidant functions?",
    options: ["Iron", "Selenium", "Calcium", "Iodine"],
    correct: 1,
    explain: "Selenium helps support Vitamin E's antioxidant functions, working together in antioxidant enzyme systems."
  },
  {
    q: "A free radical is best described as a molecule that has:",
    options: [
      "An extra proton in its nucleus",
      "An unpaired electron in its outer shell, making it unstable and reactive",
      "A double bond that cannot rotate",
      "Lost all its electrons"
    ],
    correct: 1,
    explain: "Free radicals are unstable organic molecules with one or more unpaired valence electrons, making them highly reactive."
  },
  {
    q: "How do antioxidants stop the free-radical chain reaction without becoming free radicals themselves?",
    options: [
      "By absorbing the free radical entirely",
      "By donating an electron while remaining stable in either form",
      "By converting the free radical into water",
      "By binding it permanently to a protein"
    ],
    correct: 1,
    explain: "Antioxidants donate one of their own electrons to a free radical and remain stable in either form, ending the chain reaction."
  },
  {
    q: "Which of these is NOT listed as a type of free radical/reactive species?",
    options: ["Reactive Oxygen Species (ROS)", "Reactive Nitrogen Species (RNS)", "Reactive Metabolites/Intermediates", "Reactive Carbohydrate Species"],
    correct: 3,
    explain: "The lecture lists ROS, RNS, and Reactive Metabolites/Intermediates (from drugs, toxins, pollutants, smoke) - not 'Reactive Carbohydrate Species.'"
  },
  {
    q: "Which vitamin may help restore oxidized Vitamin E back to its active state?",
    options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"],
    correct: 1,
    explain: "Vitamin C may help restore oxidized Vitamin E to its active (reduced) state."
  },
  {
    q: "Oxidized LDL cholesterol contributes to heart disease mainly by:",
    options: [
      "Lowering blood pressure too much",
      "Accelerating formation of artery-clogging plaques",
      "Increasing HDL excessively",
      "Reducing total cholesterol"
    ],
    correct: 1,
    explain: "Free radicals oxidize LDL cholesterol, and oxidized LDL accelerates the formation of artery-clogging plaques."
  },
  {
    q: "Regarding Vitamin E and cancer protection, the lecture notes that the evidence is:",
    options: [
      "Stronger and more consistent than for Vitamin C",
      "Less consistent than for Vitamin C, though low Vitamin E levels link to higher rates of certain cancers",
      "Completely absent with no link at all",
      "Only relevant for skin cancer"
    ],
    correct: 1,
    explain: "The protective effect of Vitamin E against cancer is less consistent than that for Vitamin C, but people with low Vitamin E blood levels have higher rates of certain cancers."
  },
  {
    q: "Which group is specifically recommended to consider Vitamin E supplements?",
    options: [
      "Children under 5 years old",
      "People over 55, smokers, and alcohol abusers",
      "Pregnant women only",
      "Professional athletes only"
    ],
    correct: 1,
    explain: "People over 55, smokers, people who abuse alcohol, and those with inadequate nutritional intake should consider supplements."
  },
];

export default function QuizTab() {
  const [answers, setAnswers] = useState({});

  const handleSelect = (qIndex, optIndex) => {
    if (answers[qIndex] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
  };

  const reset = () => setAnswers({});

  const answeredCount = Object.keys(answers).length;
  const score = Object.entries(answers).reduce((acc, [qIdx, optIdx]) => {
    return acc + (QUESTIONS[qIdx].correct === optIdx ? 1 : 0);
  }, 0);

  return (
    <div>
      <h2>📝 Vitamin E Question Bank</h2>
      <p className="panel-desc">{QUESTIONS.length} questions covering the full lecture. Tap an option to check your answer.</p>

      {QUESTIONS.map((item, qIdx) => {
        const selected = answers[qIdx];
        return (
          <div className="card quiz-q" key={qIdx}>
            <p className="question">{qIdx + 1}. {item.q}</p>
            <div className="quiz-options">
              {item.options.map((opt, optIdx) => {
                let cls = 'quiz-opt';
                if (selected !== undefined) {
                  cls += ' disabled';
                  if (optIdx === item.correct) cls += ' correct';
                  else if (optIdx === selected) cls += ' wrong';
                }
                return (
                  <button
                    key={optIdx}
                    className={cls}
                    onClick={() => handleSelect(qIdx, optIdx)}
                  >
                    {String.fromCharCode(65 + optIdx)}. {opt}
                  </button>
                );
              })}
            </div>
            {selected !== undefined && (
              <div className="quiz-explain">💡 {item.explain}</div>
            )}
          </div>
        );
      })}

      <div className="quiz-score">
        Score: {score} / {answeredCount} answered ({QUESTIONS.length} total)
      </div>
      <button className="reset-btn" onClick={reset}>Reset Quiz</button>
    </div>
  );
}
