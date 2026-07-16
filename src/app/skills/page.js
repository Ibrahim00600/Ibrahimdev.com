import { skills } from "@/data/mockData";

export default function Skills() {
  return (
    <div className="container animate-fade-in section">
      <div className="section-header">
        <p className="section-subtitle">Proficiencies</p>
        <h1 className="section-title">Skills & Technologies</h1>
      </div>

      <div className="skills-grid">
        {skills.map((category, idx) => (
          <div key={idx} className="skills-category glass-panel">
            <h3>{category.category}</h3>
            <div className="skill-list">
              {category.items.map((skill, sIdx) => (
                <div key={sIdx} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-progress-bg">
                    <div 
                      className="skill-progress-bar" 
                      style={{ width: `${skill.level}%` }}
                      role="progressbar"
                      aria-valuenow={skill.level}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Additional Frameworks List */}
      <div className="glass-panel" style={{ marginTop: "4rem", padding: "3rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.6rem", marginBottom: "1rem", fontFamily: "var(--font-heading)" }}>Workflow & Paradigms</h2>
        <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto 2rem auto" }}>
          In addition to my core tech stack, I focus heavily on solid software engineering principles.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem" }}>
          {["RESTful APIs", "GraphQL", "CI/CD & Pipelines", "Test-Driven Development (TDD)", "Responsive Layouts", "Agile Methodologies", "UI/UX Prototyping", "Object-Oriented Programming", "Functional Programming"].map((item, idx) => (
            <span 
              key={idx} 
              style={{
                padding: "0.5rem 1.2rem",
                borderRadius: "var(--radius-full)",
                background: "var(--bg-secondary)",
                border: "1px solid var(--card-border)",
                fontSize: "0.9rem",
                fontWeight: "600"
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
