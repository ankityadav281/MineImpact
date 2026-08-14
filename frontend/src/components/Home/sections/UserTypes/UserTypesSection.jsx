import { Hammer, Factory, Leaf, Settings, Briefcase, TrendingUp } from 'lucide-react';
import './UserTypesSection.css';

export default function UserTypesSection() {
  const users = [
    {
      icon: <Hammer size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Mining Companies',
      desc: 'Evaluate environmental impacts associated with extraction and mining operations.',
      bullet: 'Track diesel equipment fleets, tailings waste rock volume, and ecology remediation metrics.',
    },
    {
      icon: <Factory size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Metallurgical Plants',
      desc: 'Analyze environmental impacts of processing, smelting, refining, and metallurgical activities.',
      bullet: 'Audit carbon reduction processes, slag generation ratios, and thermal energy efficiencies.',
    },
    {
      icon: <Leaf size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Sustainability Teams',
      desc: 'Monitor environmental indicators and support sustainability initiatives.',
      bullet: 'Consolidate Scope 1, 2, and 3 emissions into standardized reports for ESG compliance.',
    },
    {
      icon: <Settings size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Engineers & Researchers',
      desc: 'Analyze lifecycle scenarios and evaluate alternative processes.',
      bullet: 'Simulate material substitutions, green-hydrogen energy switches, and process upgrades.',
    },
    {
      icon: <Briefcase size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Consultants',
      desc: 'Perform structured environmental impact assessments for clients.',
      bullet: 'Generate ISO-compliant documentation, share report links, and verify client carbon audits.',
    },
    {
      icon: <TrendingUp size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Decision Makers',
      desc: 'Use data-driven insights to support sustainable business decisions.',
      bullet: 'Justify sustainable capital expenditures with solid, audited environmental indicators.',
    },
  ];

  return (
    <section id="user-types" className="usertypes-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            Target Audience
          </div>
          <h2 className="section-title">Built for the Mining & Metallurgy Ecosystem</h2>
          <p className="section-desc">
            Tailored dashboards and tools configured for every stakeholder in the industrial sustainability value chain.
          </p>
        </div>

        {/* User Cards Grid */}
        <div className="grid-3">
          {users.map((user, idx) => (
            <div
              key={idx}
              className="card-hover-effect usertypes-card"
            >
              <div className="usertypes-card-icon-wrapper">
                {user.icon}
              </div>

              <h3 className="usertypes-card-title">
                {user.title}
              </h3>

              <p className="usertypes-card-desc">
                {user.desc}
              </p>

              <p className="usertypes-card-details">
                {user.bullet}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
