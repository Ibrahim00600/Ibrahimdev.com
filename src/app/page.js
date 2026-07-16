import Link from "next/link";
import { projects } from "@/data/mockData";

export default function Home() {
  // Grab the first two projects for showcase
  const featuredProjects = projects.slice(0, 2);

  return (
    <div className="animate-fade-in">
      {/* Background ambient glow */}
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      {/* Hero Section */}
      <section className="section hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="hero-subtitle">Engineering & Design</p>
            <h1 className="hero-title">
              Hi, I'm Ibrahim Yusuf.<br />
              <span className="text-gradient">Software Developer</span>
            </h1>
            <p className="hero-desc">
              I am a software engineer and digital designer based in Nigeria. Balancing the logical world of code with the creative world of visual communication, I specialize in building functional web applications while delivering high-impact branding assets.
            </p>
            <div className="hero-actions">
              <Link href="/projects" className="btn btn-primary">
                View Work
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-graphic-container">
              <div className="hero-graphic-circle"></div>
              <div className="hero-graphic-circle-inner"></div>
              <img 
                src="/ibrahim.jpg" 
                alt="Ibrahim Yusuf" 
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "var(--radius-lg)",
                  position: "relative",
                  zIndex: 2,
                  border: "2px solid var(--primary)"
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="section" style={{ backgroundColor: "var(--bg-secondary)", borderTop: "1px solid var(--card-border)" }}>
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">Showcase</p>
            <h2 className="section-title">Featured Projects</h2>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <div key={project.id} className="project-card glass-panel">
                <div 
                  className="project-img-container" 
                  style={{ backgroundImage: `url(${project.image})` }}
                >
                  <div className="project-img-overlay"></div>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <Link href="/projects" className="project-link">
                      Learn More 
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link href="/projects" className="btn btn-secondary">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <div className="glass-panel" style={{ padding: "4rem 3rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div className="bg-glow bg-glow-1" style={{ top: "0", left: "20%", opacity: 0.1 }}></div>
            <h2 style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>Have a project in mind?</h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto 2.5rem auto", fontSize: "1.1rem" }}>
              Whether you need a custom web application, an AI-powered portal, or a design refresh, I'm always open to discussing new opportunities.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Let's Work Together
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
