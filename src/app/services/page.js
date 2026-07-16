import Link from "next/link";

export default function Services() {
  const serviceItems = [
    {
      title: "Frontend Engineering",
      desc: "Creating high-performance, responsive, and accessible user interfaces. I build modern single-page applications and static sites using React, Next.js, and clean Vanilla CSS.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      )
    },
    {
      title: "Full-Stack Development",
      desc: "Designing and building complete web applications from database schemas to client layouts. Expertise in writing scalable Node.js/Python APIs and integrating relational/NoSQL databases.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
          <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
          <path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6"></path>
        </svg>
      )
    },
    {
      title: "API & System Integration",
      desc: "Architecting low-latency microservices, writing RESTful/GraphQL interfaces, and integrating third-party payment gates, AI APIs, and authentication providers safely.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      )
    },
    {
      title: "Cloud & CI/CD Pipelines",
      desc: "Streamlining deployment workflows using Git, Docker, and GitHub Actions. Setting up cloud hosting, serverless functions, and resource scaling pools on Vercel and AWS.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
        </svg>
      )
    }
  ];

  return (
    <div className="container animate-fade-in section">
      <div className="section-header">
        <p className="section-subtitle">Expertise</p>
        <h1 className="section-title">Services Offered</h1>
      </div>

      <div className="services-grid">
        {serviceItems.map((service, idx) => (
          <div key={idx} className="service-card glass-panel animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
            <div className="service-icon">
              {service.icon}
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA Box */}
      <div className="glass-panel" style={{ marginTop: "4rem", padding: "4rem 3rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem", fontFamily: "var(--font-heading)" }}>Need a bespoke development solution?</h2>
        <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto 2rem auto" }}>
          Let's discuss your product requirements and outline a development strategy tailored to your business needs.
        </p>
        <Link href="/contact" className="btn btn-primary">
          Start a Consultation
        </Link>
      </div>
    </div>
  );
}
