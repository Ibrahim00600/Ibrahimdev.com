import { blogPosts } from "@/data/mockData";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function BlogPost({ params }) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container animate-fade-in section blog-article">
      {/* Back button */}
      <div style={{ marginBottom: "2rem" }}>
        <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--primary)", fontWeight: "600", fontSize: "0.95rem" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back to Blog
        </Link>
      </div>

      <header className="blog-article-header">
        <h1 style={{ fontSize: "2.8rem", fontFamily: "var(--font-heading)", lineHeight: "1.1", marginBottom: "1.5rem" }}>
          {post.title}
        </h1>
        <div className="blog-article-meta">
          <span>Published on <strong>{post.date}</strong></span>
          <span>&bull;</span>
          <span>{post.readTime}</span>
        </div>
      </header>

      {/* Render Markdown-like content safely */}
      <div className="blog-article-content glass-panel" style={{ padding: "3rem", border: "1px solid var(--card-border)" }}>
        {post.content.split("\n\n").map((paragraph, idx) => {
          const trimmed = paragraph.trim();
          if (!trimmed) return null;

          // Simple heading parser
          if (trimmed.startsWith("## ")) {
            return (
              <h2 key={idx} style={{ fontSize: "1.8rem", marginTop: "2rem", marginBottom: "1rem", fontFamily: "var(--font-heading)" }}>
                {trimmed.replace("## ", "")}
              </h2>
            );
          }
          if (trimmed.startsWith("1. ")) {
            return (
              <ol key={idx} style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem" }}>
                {trimmed.split("\n").map((li, lIdx) => (
                  <li key={lIdx} style={{ marginBottom: "0.5rem" }}>
                    {li.replace(/^\d+\.\s+/, "")}
                  </li>
                ))}
              </ol>
            );
          }

          // Simple code block parser
          if (trimmed.startsWith("```")) {
            const lines = trimmed.split("\n");
            const code = lines.slice(1, -1).join("\n");
            const lang = lines[0].replace("```", "") || "code";
            return (
              <pre key={idx} style={{ background: "var(--bg-primary)", padding: "1.5rem", borderRadius: "var(--radius-md)", overflowX: "auto", border: "1px solid var(--card-border)", margin: "1.5rem 0", fontFamily: "monospace" }}>
                <code>{code}</code>
              </pre>
            );
          }

          // Standard paragraph
          return (
            <p key={idx} style={{ marginBottom: "1.5rem" }}>
              {trimmed}
            </p>
          );
        })}
      </div>
    </article>
  );
}
