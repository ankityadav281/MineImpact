import './WhatIsMineImpact.css';
import { Database, Activity, Cpu, Lightbulb, ArrowRight } from 'lucide-react';

export default function WhatIsMineImpact() {
  const steps = [
    {
      icon: <Database size={22} />,
      title: 'Input Data',
      desc: 'Raw materials, energy, water, logistics, and process emissions specs.'
    },
    {
      icon: <Activity size={22} />,
      title: 'Lifecycle Analysis',
      desc: 'Mapping of material streams and logistics through 8 distinct stages.'
    },
    {
      icon: <Cpu size={22} />,
      title: 'Impact Calculation',
      desc: 'Evaluating chemical, carbon, water, and waste footprints.'
    },
    {
      icon: <Lightbulb size={22} />,
      title: 'Insights',
      desc: 'Visual dashboards, hot-spot analyses, and exportable audit reports.'
    }
  ];

  return (
    <section className="what-is-section">
      <div className="container what-is-grid">
        {/* Left Column: Core Descriptions */}
        <div className="what-is-content">
          <div className="section-tag">Overview</div>
          <h2 className="section-title text-left">What is MineImpact?</h2>
          
          <div className="what-is-text-block">
            <p>
              MineImpact is a digital platform designed to help organizations evaluate and understand environmental impacts associated with mining and metallurgical activities across their complete lifecycle.
            </p>
            <p>
              Instead of looking at an individual operation in isolation, MineImpact takes a lifecycle perspective — considering activities from raw material extraction and transportation through processing, metallurgical operations, manufacturing, use, recycling, and end-of-life.
            </p>
            <p>
              The platform brings lifecycle information together and transforms it into understandable environmental impact indicators, dashboards, comparisons, and reports.
            </p>
          </div>
        </div>

        {/* Right Column: Processing Flow diagram */}
        <div className="what-is-diagram-wrapper">
          <div className="what-is-diagram-header">
            <h3>The Platform Operational Flow</h3>
            <p>How raw project specifications are translated into environmental intelligence</p>
          </div>
          
          <div className="what-is-steps-container">
            {steps.map((step, idx) => (
              <div key={idx} className="what-is-step-card-wrapper">
                <div className="glass-panel what-is-step-card">
                  <div className="what-is-step-icon-wrapper">
                    {step.icon}
                  </div>
                  <div className="what-is-step-text">
                    <span className="what-is-step-num">0{idx + 1}</span>
                    <h4 className="what-is-step-title">{step.title}</h4>
                    <p className="what-is-step-desc">{step.desc}</p>
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <div className="what-is-step-connector">
                    <ArrowRight size={20} className="connector-arrow" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
