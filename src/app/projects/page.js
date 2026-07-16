"use client";

import { useState } from "react";
import { projects } from "@/data/mockData";

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [activeModal, setActiveModal] = useState(null);

  const categories = [
    { label: "All Work", value: "all" },
    { label: "AI & ML", value: "ai" },
    { label: "Backend / Cloud", value: "backend" },
    { label: "Frontend", value: "frontend" }
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="container animate-fade-in section">
      <div className="section-header">
        <p className="section-subtitle">Portfolio</p>
        <h1 className="section-title">Case Studies & Projects</h1>
      </div>

      {/* Category Filters */}
      <div className="projects-filter">
        {categories.map((cat) => (
          <button
            key={cat.value}
            className={`filter-btn ${filter === cat.value ? "active" : ""}`}
            onClick={() => setFilter(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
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
                <button 
                  className="project-link" 
                  onClick={() => setActiveModal(project)}
                  style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
                >
                  View Case Study
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Case Study Modal Dialog */}
      {activeModal && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content glass-panel animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveModal(null)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <div 
              style={{ 
                height: "250px", 
                borderRadius: "var(--radius-md)", 
                backgroundImage: `url(${activeModal.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                marginBottom: "2rem"
              }}
            ></div>
            <p className="section-subtitle" style={{ fontSize: "0.85rem" }}>
              Case Study &bull; {activeModal.category.toUpperCase()}
            </p>
            <h2 style={{ fontSize: "2rem", marginBottom: "1rem", fontFamily: "var(--font-heading)" }}>
              {activeModal.title}
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
              {activeModal.tags.map((tag) => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: "1.7", marginBottom: "2rem" }}>
              {activeModal.details}
            </p>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              <a 
                href={activeModal.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary"
              >
                Launch Demo
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              </a>
              <a 
                href={activeModal.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-secondary"
              >
                GitHub Repo
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
