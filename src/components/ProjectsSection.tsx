import { ExternalLink, Github, Briefcase, FileArchive, Terminal, GraduationCap } from 'lucide-react';

const ProjectsSection = () => {
  const projects = [
    {
      title: 'KSTCO - eCommerce',
      description:
        'A B2B e-commerce platform being developed for a sanitaryware wholesale distributor serving Gwalior and the Chambal region. It is designed to help retailers browse a searchable product catalog, filter products, access trade pricing, and place orders. The platform combines a customer-facing storefront with an administrative dashboard for product, order, and inventory management, along with authentication and online payment integration in development.',
      tech: ['TypeScript', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'Prisma', 'NextAuth', 'Cashfree'],
      icon: Briefcase,
      links: {
        live: 'https://kstco.vercel.app',
        github: null as string | null,
      },
      liveLabel: 'Development Preview',
      note: 'Under Active Development',
    },
    {
      title: 'ShikshaVid',
      description:
        'A hyperlocal tutor marketplace designed to connect students and parents with nearby tutors. The prototype focuses on tutor discovery through location-based search and filters, detailed teacher profiles, and student reviews. It is also designed to support authentication, teacher verification, role-based access, and administrative moderation to support a trusted learning community.',
      tech: ['Next.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
      icon: GraduationCap,
      links: {
        live: 'https://shikshavid.vercel.app',
        github: null as string | null,
      },
      liveLabel: 'View Prototype',
      note: 'Under Active Development',
    },
    {
      title: 'File Compression Tool',
      description:
        'A C++ command-line utility for lossless text compression and decompression using Huffman coding. It builds a frequency-based Huffman tree to assign shorter binary codes to frequently occurring characters and reconstructs the original text during decompression. Demonstrated up to 40% storage reduction on tested text datasets without data loss.',
      tech: ['C++', 'DSA', 'Huffman Coding', 'Greedy Algorithms'],
      icon: FileArchive,
      links: {
        live: null,
        github: null as string | null,
      },
    },
  ];

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="site-container">
        <header className="section-header">
          <p className="section-kicker">Featured Work</p>
          <h2 id="projects-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p>Full-stack web applications, prototypes, and algorithmic software.</p>
        </header>

        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title} className="glass-panel project-card">
              <div className="project-card__content">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flex: '1 1 11rem', minWidth: 0 }}>
                    <div className="project-card__icon" aria-hidden="true" style={{ margin: 0, flexShrink: 0 }}>
                      <project.icon size={26} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <h3 style={{ margin: 0 }}>{project.title}</h3>
                      {project.note && (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            marginTop: '0.4rem',
                            padding: '0.24rem 0.55rem',
                            borderRadius: '999px',
                            border: '1px solid rgba(180, 118, 25, 0.25)',
                            background: 'rgba(180, 118, 25, 0.09)',
                            color: '#8A5A12',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            lineHeight: 1.35,
                          }}
                        >
                          <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', flexShrink: 0 }} />
                          {project.note}
                        </span>
                      )}
                    </div>
                  </div>

                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        marginLeft: 'auto',
                        marginTop: '0.15rem',
                        padding: '0.42rem 0.65rem',
                        flexShrink: 0,
                        border: '1px solid rgba(15, 138, 99, 0.26)',
                        borderRadius: '0.65rem',
                        background: 'rgba(15, 138, 99, 0.06)',
                        fontSize: '0.8rem',
                        lineHeight: 1.3,
                        whiteSpace: 'nowrap',
                        textDecoration: 'none',
                      }}
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      {project.liveLabel ?? 'Live Demo'}
                    </a>
                  )}
                </div>
                <p>{project.description}</p>

                <div className="chip-list">
                  {project.tech.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.links.github || !project.links.live) && (
                  <div className="project-card__links">
                    {project.links.github ? (
                      <a href={project.links.github} className="text-link" target="_blank" rel="noopener noreferrer">
                        <Github size={16} aria-hidden="true" />
                        Code
                      </a>
                    ) : (
                      <span className="project-card__link-muted">
                        <Terminal size={16} aria-hidden="true" />
                        Local / CLI build
                      </span>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="section-actions">
          <a
            href="https://github.com/sidd-sharma22"
            target="_blank"
            rel="noopener noreferrer"
            className="button button--secondary"
          >
            <Github size={18} aria-hidden="true" />
            Explore More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
