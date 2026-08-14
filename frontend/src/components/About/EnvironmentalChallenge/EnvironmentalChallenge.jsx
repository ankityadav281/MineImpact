import './EnvironmentalChallenge.css';
import { Database, Network, EyeOff, GitCompare } from 'lucide-react';

export default function EnvironmentalChallenge() {
  const challenges = [
    {
      num: '01',
      icon: <Database size={24} />,
      title: 'Fragmented Data',
      desc: 'Environmental information may be distributed across different processes, departments, and lifecycle stages, creating operational blindspots.'
    },
    {
      num: '02',
      icon: <Network size={24} />,
      title: 'Complex Processes',
      desc: 'Mining and metallurgical operations involve highly interconnected chemical and mechanical processes that make environmental assessment complex.'
    },
    {
      num: '03',
      icon: <EyeOff size={24} />,
      title: 'Hidden Lifecycle Impacts',
      desc: 'An activity may have environmental impacts beyond the location where it physically occurs, such as shipping corridors or secondary slag dumps.'
    },
    {
      num: '04',
      icon: <GitCompare size={24} />,
      title: 'Difficult Comparisons',
      desc: 'Comparing alternative materials, refining technologies, or energy systems is difficult without a unified, standardized assessment framework.'
    }
  ];

  return (
    <section className="challenge-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag challenge-tag">The Industry Challenge</div>
          <h2 className="section-title">The Environmental Impact Challenge</h2>
          <p className="section-desc">
            Evaluating industrial metallurgy and mining footprints is difficult due to several critical structural obstacles.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid-4 challenge-grid">
          {challenges.map((item, idx) => (
            <div key={idx} className="glass-panel card-hover-effect challenge-card">
              <div className="challenge-card-header">
                <div className="challenge-card-icon">
                  {item.icon}
                </div>
                <span className="challenge-card-num">{item.num}</span>
              </div>
              
              <h3 className="challenge-card-title">{item.title}</h3>
              <p className="challenge-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Closing Callout Statement */}
        <div className="challenge-footer-callout">
          <div className="challenge-footer-dot"></div>
          <p className="challenge-footer-text">
            MineImpact aims to make lifecycle environmental information more <strong>structured, visible, and actionable</strong>.
          </p>
        </div>

      </div>
    </section>
  );
}
