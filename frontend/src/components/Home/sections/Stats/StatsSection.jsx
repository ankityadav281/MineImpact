import { useState, useEffect, useRef } from 'react';
import './StatsSection.css';

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [countCategories, setCountCategories] = useState(0);
  const [countDegrees, setCountDegrees] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    // Count categories up to 6
    let startCat = 0;
    const catTimer = setInterval(() => {
      startCat += 1;
      setCountCategories(startCat);
      if (startCat >= 6) clearInterval(catTimer);
    }, 150);

    // Count degrees up to 360
    let startDeg = 0;
    const degStep = 12; // Speed up steps
    const degTimer = setInterval(() => {
      startDeg += degStep;
      setCountDegrees(startDeg);
      if (startDeg >= 360) {
        setCountDegrees(360);
        clearInterval(degTimer);
      }
    }, 30);

    return () => {
      clearInterval(catTimer);
      clearInterval(degTimer);
    };
  }, [isVisible]);

  const statItems = [
    {
      value: `${countCategories}+`,
      label: 'Environmental Impact Categories',
      desc: 'Including CO₂, Water, Energy, and Land impact metrics.',
    },
    {
      value: `${countDegrees}°`,
      label: 'Lifecycle Assessment',
      desc: 'Continuous analysis from raw extraction to recycling/disposal.',
    },
    {
      value: 'Real-Time',
      label: 'Impact Analysis',
      desc: 'Instant updates as process metrics change or get optimized.',
    },
    {
      value: 'Data-Driven',
      label: 'Sustainability Decisions',
      desc: 'Reliable indicators to justify environmental strategy investments.',
    },
  ];

  return (
    <section id="stats" ref={sectionRef} className="stats-section">
      <div className="container">
        <div className="grid-4 stats-grid">
          {statItems.map((stat, idx) => (
            <div
              key={idx}
              className={`stats-card ${isVisible ? 'visible' : 'hidden'}`}
              style={{
                transitionDelay: `${idx * 150}ms`
              }}
            >
              <div className="stats-value">
                {stat.value}
              </div>
              <div className="stats-label">
                {stat.label}
              </div>
              <div className="stats-desc">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
