import './TargetUsers.css';
import { Hammer, Factory, Leaf, Settings, GraduationCap, Briefcase } from 'lucide-react';

export default function TargetUsers() {
  const users = [
    {
      icon: <Hammer size={24} />,
      title: 'Mining Companies',
      desc: 'Assess environmental impacts associated with raw mining, drilling, overburden relocation, and extraction operations.'
    },
    {
      icon: <Factory size={24} />,
      title: 'Metallurgical Industries',
      desc: 'Evaluate impacts from chemical leaching, smelting furnace configurations, metal refining, and alloy production.'
    },
    {
      icon: <Leaf size={24} />,
      title: 'Sustainability Teams',
      desc: 'Monitor compliance indicators, map scope emissions targets, and coordinate sustainability reporting metrics.'
    },
    {
      icon: <Settings size={24} />,
      title: 'Engineers',
      desc: 'Analyze specific industrial processes, optimize resource efficiency, and evaluate alternative design scenarios.'
    },
    {
      icon: <GraduationCap size={24} />,
      title: 'Researchers & Students',
      desc: 'Explore raw lifecycle environmental databases and analyze industrial sustainability methodologies.'
    },
    {
      icon: <Briefcase size={24} />,
      title: 'Consultants & Decision Makers',
      desc: 'Use structured environmental datasets to support regulatory audits, investment checks, and strategic options.'
    }
  ];

  return (
    <section className="target-users-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag users-tag">User Personas</div>
          <h2 className="section-title">Designed for the Mining & Metallurgy Ecosystem</h2>
          <p className="section-desc">
            MineImpact provides tailored environmental analytics tools built for stakeholders across the industrial mining value chain.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid-3 users-grid">
          {users.map((user, idx) => (
            <div key={idx} className="glass-panel card-hover-effect user-card">
              <div className="user-card-icon-wrapper">
                {user.icon}
              </div>
              <h3 className="user-card-title">{user.title}</h3>
              <p className="user-card-desc">{user.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
