import { Code, Camera, Globe, Trophy } from 'lucide-react';

const AboutSection = () => {
  const highlights = [
    {
      icon: Code,
      title: 'AI/ML Researcher',
      description: 'Former research intern at ABV-IIITM Gwalior and paper presenter at IEEE ICIIS 2026.',
    },
    {
      icon: Camera,
      title: 'Creative Lead',
      description: 'Chitrachaya - Photography Lead at IIIT Kottayam; mentored recruits and directed coverage for 10+ major events.',
    },
    {
      icon: Globe,
      title: 'Full-Stack Development',
      description: 'Building marketplace and e-commerce platforms using modern web technologies.',
    },
    {
      icon: Trophy,
      title: 'Academic & Oratory Honours',
      description: 'Top 4% nationally in JEE Main 2024 (96.46%ile), Gold Medalist in MP Tourism Quiz, and 1st place in debate.',
    },
  ];

  const coreSkills = ['Python', 'C/C++', 'Java', 'TypeScript', 'SQL', 'PyTorch', 'NumPy/Pandas', 'TensorFlow/Keras', 'TinyML', 'React.js', 'Next.js', 'Node.js', 'PostgreSQL', 'MongoDB', 'FastAPI'];

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="site-container">
        <header className="section-header">
          <p className="section-kicker">Background & Profile</p>
          <h2 id="about-title">
            About <span className="text-gradient">Me</span>
          </h2>
          <p>Exploring machine learning, building software, and leading creative initiatives.</p>
        </header>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              I&apos;m a third-year Computer Science and Engineering student at IIIT Kottayam, 
              with interests in machine learning research and full-stack software development. 
              What started as curiosity has grown into a focused drive to build
              practical, resource-efficient intelligence for real-world software systems.
            </p>

            <p>
              My research background centers on applied machine learning and edge computing. 
              During my research internship at ABV-IIITM Gwalior, I developed lightweight autoencoder-
              based intrusion detection models for resource-constrained IoT devices. 
              I presented my research at the IEEE 20th International Conference on Industrial and Information Systems (ICIIS 2026).
            </p>

            <p>
              Alongside research, I build full-stack web applications, including B2B e-commerce platforms and marketplace applications. 
              Beyond technology, I serve as Photography Lead at Chitrachaya, IIIT Kottayam&apos;s Photography Club.
            </p>

            <div className="chip-list" aria-label="Core technical skills">
              {coreSkills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="about-highlights">
            {highlights.map((item) => (
              <article key={item.title} className="glass-panel highlight-card">
                <div className="highlight-card__header">
                  <div className="highlight-card__icon" aria-hidden="true">
                    <item.icon size={20} />
                  </div>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
