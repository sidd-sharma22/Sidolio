import { Cpu, Camera, Users, Award, BookOpen, Sparkles, Circle, CheckCircle2 } from 'lucide-react';

const ExperienceSection = () => {
  const experiences = [
    {
      icon: Cpu,
      role: 'Research Intern',
      organization: 'ABV-IIITM Gwalior',
      period: 'May 16 – July 25, 2026',
      description:
        'Conducted research under Dr. G. Bhanu Chander on lightweight intrusion detection for resource-constrained smart city IoT devices. Developed and evaluated Dense and Undercomplete Autoencoders, using feature selection and model optimization to achieve 99.78% detection accuracy with a 39.47 KB serialized Undercomplete Autoencoder model. The resulting research paper was presented at IEEE ICIIS 2026.',
      highlights: ['Machine Learning', 'TinyML', 'Autoencoders', 'IoT Security', 'TensorFlow/Keras', 'Python'],
    },
    {
      icon: Camera,
      role: 'Photography Lead',
      organization: 'Chitrachaya | Photography Club, IIIT Kottayam',
      period: 'Aug 2026 – Present',
      description:
        'Lead the photography team and coordinate visual coverage of major institute events. Have guided 15+ active members across 10+ major events, mentored 8 junior recruits, and contributed to visual storytelling for campus publications.',
      timeline: [
        { role: 'Lead', period: 'Aug 2026 – Present', current: true },
        { role: 'Sub-Lead', period: 'Sept 2025 – Aug 2026', current: false },
        { role: 'Member', period: 'Oct 2024 – Sept 2025', current: false },
      ],
      highlights: ['Team Leadership', 'Mentorship', 'Creative Direction', 'Event Media'],
    },
    {
      icon: Users,
      role: 'Community Volunteer',
      organization: 'MindQuest | IIIT Kottayam',
      period: 'Jan 2026 – Present',
      description:
        'Support IIIT Kottayam’s student mental health and wellness initiative through peer workshops, mindfulness sessions, and awareness drives fostering an inclusive campus community.',
      highlights: ['Peer Support', 'Community Well-Being', 'Workshop Facilitation'],
    },
  ];

  const certifications = [
    {
      title: 'Google Cloud Gen AI Academy',
      issuer: 'Google Cloud',
      icon: Award,
    },
    {
      title: 'Advances in Robotics',
      issuer: 'IIIT Kottayam',
      icon: BookOpen,
    },
    {
      title: 'Prompt Design in Vertex AI',
      issuer: 'Google Cloud',
      icon: Sparkles,
    },
  ];

  return (
    <section id="experience" className="section section--soft-bg" aria-labelledby="experience-title">
      <div className="site-container">
        <header className="section-header">
          <p className="section-kicker">Experience & Leadership</p>
          <h2 id="experience-title">
            Research & <span className="text-gradient">Leadership</span>
          </h2>
          <p>Research experience, student leadership, and community involvement.</p>
        </header>

        <div className="experience-grid">
          {experiences.map((exp) => {
            const timeline = exp.timeline;
            return (
              <article key={exp.role + exp.organization} className="glass-panel experience-card">
                <div className="experience-card__header" style={{ display: 'flex', alignItems: 'flex-start' }}>
                  <div className="experience-card__icon" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <exp.icon size={24} />
                  </div>
                  <div style={{ flex: '1 1 0%', minWidth: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '0.3rem 0.75rem',
                      }}
                    >
                      <h3 style={{ margin: 0, minWidth: 0 }}>{exp.role}</h3>
                      <p
                        className="experience-card__period"
                        style={{ margin: '0 0 0 auto', textAlign: 'right', fontSize: '0.85rem', flexShrink: 0, maxWidth: '100%' }}
                      >
                        {exp.period}
                      </p>
                    </div>
                    <p className="experience-card__org">{exp.organization}</p>
                  </div>
                </div>

                {timeline ? (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'flex-start',
                      gap: '1.25rem',
                      width: '100%',
                    }}
                  >
                    <ol
                      aria-label="Chitrachaya role progression"
                      style={{ listStyle: 'none', padding: 0, margin: 0, flex: '1 1 10.5rem', minWidth: 0 }}
                    >
                      {timeline.map((stage, index) => (
                        <li
                          key={stage.role}
                          aria-current={stage.current ? 'step' : undefined}
                          style={{ display: 'flex', alignItems: 'stretch', gap: '0.5rem' }}
                        >
                          <div
                            aria-hidden="true"
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              flexShrink: 0,
                              color: '#0F8A63',
                            }}
                          >
                            {stage.current ? (
                              <CheckCircle2 size={18} />
                            ) : (
                              <Circle size={18} />
                            )}
                            {index < timeline.length - 1 && (
                              <span style={{ width: 2, flex: 1, minHeight: '1.25rem', background: 'currentColor', opacity: 0.28 }} />
                            )}
                          </div>
                          <div style={{ flex: 1, minWidth: 0, paddingBottom: index < timeline.length - 1 ? '0.85rem' : 0 }}>
                            <strong>{stage.role}</strong>
                            <p className="experience-card__period" style={{ margin: '0.2rem 0 0' }}>
                              {stage.period}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                    <div style={{ flex: '1.6 1 12rem', minWidth: 0 }}>
                      <p style={{ margin: 0 }}>{exp.description}</p>
                    </div>
                  </div>
                ) : (
                  <p>{exp.description}</p>
                )}

                <div className="chip-list">
                  {exp.highlights.map((highlight) => (
                    <span key={highlight} className="chip chip--outlined">
                      {highlight}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="section-header section-header--tight">
          <h3>
            Certifications & <span className="text-gradient">Specializations</span>
          </h3>
          <p>Continuous learning and credentialing in generative AI, cloud, and robotics.</p>
        </div>

        <div className="cert-grid">
          {certifications.map((cert) => (
            <article key={cert.title} className="glass-panel cert-card">
              <div className="cert-card__icon" aria-hidden="true">
                <cert.icon size={20} />
              </div>
              <div>
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
