import { GitFork, EyeOff, ClipboardList } from 'lucide-react';
import './ProblemSection.css';

export default function ProblemSection() {
  const problems = [
    {
      icon: <GitFork size={24} className="problem-icon" style={{ color: 'var(--amber-500)' }} />,
      title: 'Complex Lifecycle',
      desc: 'Mining and metallurgical activities involve multiple interconnected stages.',
      detail: 'From extraction to metallurgy and product end-of-life, materials undergo chemical and mechanical changes, each carrying distinct ecological footprints that are hard to trace.',
      tag: 'Disconnected Stages',
    },
    {
      icon: <EyeOff size={24} className="problem-icon" style={{ color: 'var(--amber-500)' }} />,
      title: 'Hidden Environmental Impact',
      desc: 'Environmental impacts can occur far beyond the extraction stage.',
      detail: 'While raw extraction is highly visible, smelting refining and transport logistics can account for the majority of CO₂ and energy consumption, remaining hidden from traditional assessments.',
      tag: 'Logistics & Processing',
    },
    {
      icon: <ClipboardList size={24} className="problem-icon" style={{ color: 'var(--amber-500)' }} />,
      title: 'Difficult Decision Making',
      desc: 'Without consolidated impact data, identifying effective sustainability improvements becomes difficult.',
      detail: 'Sustainability teams struggle to choose between process modifications, material substitutions, or vendor upgrades due to data fragmentation.',
      tag: 'Fragmented Metrics',
    },
  ];

  return (
    <section id="about" className="problem-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag problem-tag">
            The Industry Problem
          </div>
          <h2 className="section-title">The Challenge</h2>
          <p className="section-desc">
            Mining and metallurgy involve complex processes that consume energy and water, generate emissions and waste, and require significant natural resources. Understanding the environmental impact of these activities across their entire lifecycle can be difficult when data is distributed across multiple processes and stages.
          </p>
        </div>

        {/* Problem Cards Grid */}
        <div className="grid-3">
          {problems.map((prob, idx) => (
            <div
              key={idx}
              className="card-hover-effect problem-card"
            >
              {/* Highlight ribbon */}
              <div className="problem-card-ribbon"></div>

              <div className="problem-card-icon-wrapper">
                {prob.icon}
              </div>

              <span className="problem-card-tag">
                {prob.tag}
              </span>

              <h3 className="problem-card-title">
                {prob.title}
              </h3>

              <p className="problem-card-desc">
                {prob.desc}
              </p>

              <p className="problem-card-detail">
                {prob.detail}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
