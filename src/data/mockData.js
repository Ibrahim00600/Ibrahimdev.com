export const projects = [
  {
    id: 1,
    title: "CloudScale SaaS Platform",
    desc: "A microservices-based SaaS orchestration engine designed to optimize cloud resource utilization and reduce hosting overhead by 30%. Built with highly scalable pub/sub architecture and auto-scaling node pools.",
    details: "This project was designed for enterprises dealing with multi-tenant SaaS scaling issues. By implementing a custom Kubernetes operator and intelligent resource scaling algorithms, the system monitors workload metrics and adjusts provisioning in real time. It includes an analytics dashboard featuring real-time charts showing latency, memory footprint, and cost optimizations.",
    tags: ["Node.js", "Docker", "AWS", "Kubernetes", "TypeScript"],
    link: "https://cloudscale-demo.vercel.app",
    github: "https://github.com/ibrahimdev/cloudscale",
    category: "backend",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "OmniSearch AI Assistant",
    desc: "An intelligent, context-aware semantic search portal linking internal enterprise wikis with AI models. Features low-latency hybrid search and real-time LLM response streaming.",
    details: "OmniSearch acts as a unified knowledge layer. It ingests markdown, PDF, and Confluence documentation, parses them into semantic chunks, and creates vector embeddings stored in Pinecone. The search uses a hybrid keyword/semantic search to retrieve the most relevant context and injects it into a Llama-3 model for citation-backed answers.",
    tags: ["Next.js", "Python", "FastAPI", "Pinecone", "OpenAI"],
    link: "https://omnisearch-demo.vercel.app",
    github: "https://github.com/ibrahimdev/omnisearch",
    category: "ai",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Vortex Web3 Marketplace",
    desc: "A decentralized NFT marketplace enabling fractional ownership of physical fine art with automated royalty distribution via EVM-compatible Smart Contracts.",
    details: "Vortex bridges physical assets with digital ownership. The marketplace uses Ethereum smart contracts built in Solidity. Artists can mint ERC-721 tokens linked to audited legal deeds of ownership. Buyers can purchase fractionated ERC-20 tokens representing shares of the artwork, with automated royalty splits handled on-chain.",
    tags: ["Solidity", "Next.js", "Ethers.js", "Hardhat", "Web3"],
    link: "https://vortex-demo.vercel.app",
    github: "https://github.com/ibrahimdev/vortex",
    category: "frontend",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=600&auto=format&fit=crop"
  }
];

export const skills = [
  {
    category: "Frontend Engineering",
    items: [
      { name: "React & Next.js", level: 95 },
      { name: "JavaScript (ES6+) & TypeScript", level: 90 },
      { name: "Semantic HTML5 & Vanilla CSS", level: 90 },
      { name: "Responsive Layouts & CSS Grid", level: 85 }
    ]
  },
  {
    category: "Backend & Systems",
    items: [
      { name: "Node.js & Express", level: 90 },
      { name: "Python & FastAPI", level: 85 },
      { name: "RESTful & GraphQL APIs", level: 90 },
      { name: "Relational & NoSQL Databases", level: 80 }
    ]
  },
  {
    category: "DevOps & Cloud",
    items: [
      { name: "Docker & Containerization", level: 80 },
      { name: "Git, GitHub Actions & CI/CD", level: 85 },
      { name: "Vercel, AWS & Cloud Hosting", level: 80 },
      { name: "Linux Systems & CLI Scripting", level: 75 }
    ]
  }
];

export const blogPosts = [
  {
    slug: "building-high-performance-nextjs-apps",
    title: "Building High-Performance Next.js Applications with Vanilla CSS",
    date: "July 12, 2026",
    readTime: "5 min read",
    excerpt: "Learn how to optimize Next.js rendering, minimize bundle sizes, and create bespoke designs without sacrificing development speed by combining Vanilla CSS with React Server Components.",
    content: `
Next.js is an incredibly powerful framework, but as applications grow, styling payloads and hydration overhead can slow down performance. While Tailwind CSS is popular, using pure Vanilla CSS offers complete control over the cascade, reduces compile times, and eliminates third-party dependencies.

In this guide, we'll cover:
1. Setting up CSS Custom Properties for dynamic styling.
2. Building layouts using CSS Grid and Flexbox.
3. Writing performant, scope-safe CSS Modules.
4. Optimizing fonts and rendering speeds.

## Why Vanilla CSS in Next.js?

Modern Vanilla CSS has evolved rapidly. With native nesting, custom properties (variables), container queries, and subgrids, the need for CSS preprocessors (SASS/LESS) or utility-first frameworks has drastically decreased. By utilizing standard CSS, your application loads only the CSS it needs, maximizing PageSpeed scores and avoiding complex toolchains.

\`\`\`css
/* Example of native CSS nesting and variables */
.card-component {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  
  &:hover {
    border-color: var(--primary);
    transform: translateY(-2px);
  }
}
\`\`\`

## Performance Auditing

When you build your application using pure CSS, you'll notice a massive decrease in the bundle size. Since Next.js automatically splits CSS files by page entry points, your users only load the styling specific to the view they are currently viewing. This is critical for meeting Core Web Vitals targets.
    `
  },
  {
    slug: "intro-to-vector-databases",
    title: "An Introduction to Vector Databases and Semantic Search",
    date: "June 28, 2026",
    readTime: "7 min read",
    excerpt: "An in-depth guide on how vector embeddings work, why they are essential for LLMs, and how to build a simple semantic search engine from scratch.",
    content: `
Large Language Models (LLMs) have revolutionized natural language understanding, but their static training data limits their ability to access private or real-time information. This is where Retrieval-Augmented Generation (RAG) and Vector Databases come in.

In this article, we'll demystify vector search and write a simple backend using FastAPI and Pinecone.

## What is a Vector Embedding?

At its core, a vector embedding is a list of floating-point numbers representing the semantic meaning of a word, sentence, or document. Text that shares similar meanings will have embeddings located closer together in high-dimensional vector spaces.

\`\`\`python
# Example of using OpenAI API to generate embeddings
import openai

def get_embedding(text, model="text-embedding-3-small"):
    response = openai.Embedding.create(
        input=[text],
        model=model
    )
    return response['data'][0]['embedding']
\`\`=
\`\`\`

## Querying and Retrieving

Once embeddings are indexed inside a Vector DB, we can run queries by embedding the user's search string and asking the database to perform a Cosine Similarity search, returning the top K documents with the highest matching scores. These matches are then fed directly into our LLM prompt as context.
    `
  },
  {
    slug: "writing-secure-smart-contracts",
    title: "Writing Secure Smart Contracts: Common Vulnerabilities & Audits",
    date: "May 15, 2026",
    readTime: "8 min read",
    excerpt: "Discover the most critical security exploits in Solidity smart contracts, including reentrancy and integer overflow, and how to prevent them with automated tools.",
    content: `
Blockchain technology guarantees decentralization, but it also means that once a smart contract is deployed, it cannot be easily updated. A single vulnerability can lead to millions of dollars in stolen funds.

We will analyze the Reentrancy vulnerability and see how to prevent it.

## The Reentrancy Exploit

Reentrancy occurs when a contract sends funds to an untrusted contract before updating its state balance. The receiving contract can recursively call back into the withdraw function, draining the contract before the first call is completed.

\`\`\`solidity
// VULNERABLE CONTRACT
function withdrawBalance() public {
    uint amount = userBalances[msg.sender];
    require(amount > 0);
    
    // External call transferring funds
    (bool success, ) = msg.sender.call{value: amount}("");
    require(success);
    
    // State update occurs AFTER external call
    userBalances[msg.sender] = 0;
}
\`\`\`

## The Solution: Checks-Effects-Interactions Pattern

Always modify contract states (effects) before making external transfers or calls (interactions). Alternatively, you can inherit OpenZeppelin's \`ReentrancyGuard\` and apply the \`nonReentrant\` modifier to critical functions.

\`\`\`solidity
// SECURE CONTRACT
function withdrawBalanceSecure() public {
    uint amount = userBalances[msg.sender];
    require(amount > 0);
    
    // State update (Effect)
    userBalances[msg.sender] = 0;
    
    // External transfer (Interaction)
    (bool success, ) = msg.sender.call{value: amount}("");
    require(success);
}
\`\`\`
    `
  }
];
