import Link from "next/link";

export default function Services() {
  const serviceItems = [
    {
      title: "Software Development",
      desc: "I build modern, responsive, and performance-driven web applications using cutting-edge frameworks like Next.js (React), Node.js, and Tailwind CSS.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      )
    },
    {
      title: "UI/UX & Digital Design",
      desc: "I bridge the gap between structure and aesthetics, utilizing Figma to map out user experiences and construct clean, efficient system architectures.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      )
    },
    {
      title: "Branding & Graphic Design",
      desc: "Beyond development, I help businesses establish their visual identity by crafting professional product labels, packaging designs, corporate banners, and promotional materials.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 8v8M8 12h8"></path>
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
