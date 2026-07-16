import Link from "next/link";

export default function About() {
  const timelineEvents = [
    {
      date: "2024 - Present",
      title: "Senior Full-Stack Engineer",
      company: "InnovateTech Labs",
      desc: "Architecting enterprise SaaS solutions using Next.js, Node.js, and AWS. Leading a team of developers and implementing CI/CD automation pipelines."
    },
    {
      date: "2022 - 2024",
      title: "Full-Stack Developer",
      company: "PixelPerfect Solutions",
      desc: "Developed responsive web portals and RESTful APIs. Reduced client loading times by 40% using advanced static site generation techniques."
    },
    {
      date: "2020 - 2022",
      title: "Junior Web Developer",
      company: "CoreWeb Studios",
      desc: "Maintained legacy client websites and built new user interfaces using modern JavaScript frameworks. Handled QA testing and security audits."
    }
  ];

  return (
    <div className="container animate-fade-in section">
      <div className="section-header">
        <p className="section-subtitle">Biography</p>
        <h1 className="section-title">About Me</h1>
      </div>

      <div className="about-grid">
        {/* Left Side: Photo Visual */}
        <div className="about-img-container">
          <div 
            className="about-img" 
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop')` }}
          >
            <div className="about-img-overlay"></div>
          </div>
        </div>

        {/* Right Side: Bio Narrative */}
        <div className="about-bio">
          <h2>I am a software builder based in London.</h2>
          <p>
            I specialize in crafting premium web applications that fuse visual elegance with high-performance infrastructure. My passion lies in resolving complex scalability issues, setting up efficient APIs, and implementing pixel-perfect frontend layouts.
          </p>
          <p>
            With over five years of experience in modern JavaScript ecosystems, I build solutions using React, Next.js, Node.js, and cloud orchestration. I believe that good software isn't just functional; it's clean, intuitive, and satisfying to use.
          </p>
          <p>
            When I'm not coding, you can find me exploring the latest AI developments, writing tech blog posts, or contributing to open-source libraries.
          </p>

          <div style={{ marginTop: "1rem" }}>
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Download CV / Resume
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="timeline-section" style={{ marginTop: "5rem" }}>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "2rem", fontFamily: "var(--font-heading)" }}>Career Timeline</h2>
        <div className="timeline">
          {timelineEvents.map((event, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">{event.date}</div>
              <div className="timeline-title">{event.title} — <span style={{ color: "var(--text-muted)" }}>{event.company}</span></div>
              <div className="timeline-desc">{event.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
