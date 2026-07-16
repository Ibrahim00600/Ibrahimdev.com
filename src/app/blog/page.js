import Link from "next/link";
import { blogPosts } from "@/data/mockData";

export default function Blog() {
  return (
    <div className="container animate-fade-in section">
      <div className="section-header">
        <p className="section-subtitle">Insights</p>
        <h1 className="section-title">Technical Writing & Blog</h1>
      </div>

      <div className="blog-grid">
        {blogPosts.map((post) => (
          <article key={post.slug} className="blog-card glass-panel">
            <div className="blog-card-content">
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <span className="blog-date">{post.date}</span>
                <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{post.readTime}</span>
              </div>
              <h3 style={{ fontSize: "1.4rem", fontWeight: "700", fontFamily: "var(--font-heading)" }}>
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                {post.excerpt}
              </p>
              <Link href={`/blog/${post.slug}`} className="blog-read-more">
                Read Article
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
