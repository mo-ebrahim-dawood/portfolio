/*
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this file to update the portfolio.
 *  Skills, projects, roadmap, learning goals and courses are all
 *  rendered from the objects below. No build step needed.
 *
 *  Icons: `icon` is either a brand slug from js/brand-icons.js
 *  (e.g. "python") or a generic glyph name from js/glyphs.js
 *  (e.g. "api", "database"). Unknown names fall back to a dot.
 * ─────────────────────────────────────────────────────────────
 */
window.SITE = {
  github: "mo-ebrahim-dawood",
  links: {
    github: "https://github.com/mo-ebrahim-dawood",
    linkedin: "https://www.linkedin.com/in/mohmed-dawood-374455352",
    email: "mo.ebrahim.dawood@gmail.com",
  },

  /* ── Skills I use today ─────────────────────────────────── */
  skills: [
    {
      group: "Languages",
      items: [
        { name: "Python", icon: "python" },
        { name: "SQL", icon: "database" },
        { name: "C", icon: "c" },
        { name: "C++", icon: "cplusplus" },
        { name: "JavaScript", icon: "javascript", note: "Foundational" },
      ],
    },
    {
      group: "Backend",
      items: [
        { name: "FastAPI", icon: "fastapi" },
        { name: "SQLAlchemy", icon: "sqlalchemy" },
        { name: "Pydantic", icon: "pydantic" },
        { name: "REST APIs", icon: "api" },
        { name: "HTTP", icon: "globe" },
        { name: "JSON", icon: "json" },
      ],
    },
    {
      group: "Databases",
      items: [
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "MySQL", icon: "mysql" },
        { name: "SQLite", icon: "sqlite" },
        { name: "Database Design", icon: "schema" },
        { name: "Normalization", icon: "table" },
        { name: "Transactions", icon: "transaction" },
        { name: "SQL Queries", icon: "query" },
      ],
    },
    {
      group: "AI & Automation",
      items: [
        { name: "n8n", icon: "n8n" },
        { name: "AI Agents", icon: "bot" },
        { name: "Multi-Agent Systems", icon: "network" },
        { name: "LLM Integration", icon: "chip" },
        { name: "Prompt Engineering", icon: "terminal" },
        { name: "Tool Calling", icon: "wrench" },
        { name: "Groq", icon: "bolt" },
        { name: "OpenAI API", icon: "openai" },
        { name: "Whisper", icon: "mic" },
        { name: "AI Vision", icon: "eye" },
        { name: "Webhooks", icon: "webhook" },
      ],
    },
    {
      group: "Development Tools",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "GitHub Actions", icon: "githubactions" },
        { name: "VS Code", icon: "code" },
        { name: "Postman", icon: "postman" },
        { name: "Visual Studio", icon: "code" },
      ],
    },
    {
      group: "Testing & Quality",
      items: [
        { name: "unittest", icon: "flask" },
        { name: "pytest", icon: "pytest", note: "Basics" },
        { name: "Testing Fundamentals", icon: "check" },
        { name: "Debugging", icon: "bug" },
        { name: "Input Validation", icon: "shield" },
      ],
    },
    {
      group: "Web",
      items: [
        { name: "HTML5", icon: "html5" },
        { name: "CSS3", icon: "css" },
        { name: "JavaScript", icon: "javascript" },
        { name: "DOM Manipulation", icon: "tree" },
        { name: "Responsive Design", icon: "devices", note: "Basics" },
      ],
    },
  ],

  /* ── Currently exploring (NOT listed as skills) ─────────── */
  exploring: [
    { name: "Docker", icon: "docker", note: "Fundamentals" },
    { name: "Alembic", icon: "migrate", note: "Schema migrations" },
    { name: "Authentication & JWT", icon: "lock", note: "Securing APIs" },
    { name: "RAG", icon: "book", note: "Retrieval-augmented generation" },
    { name: "LangChain", icon: "langchain", note: "LLM application framework" },
    { name: "LangGraph", icon: "langgraph", note: "Stateful agent graphs" },
    { name: "Vector Databases", icon: "vector", note: "Embeddings & search" },
    { name: "Cloud Deployment", icon: "cloud", note: "Shipping services" },
    { name: "System Design", icon: "layers", note: "Scalable architecture" },
  ],

  /* ── Career direction ───────────────────────────────────── */
  roadmap: [
    { title: "Python Programming", status: "done" },
    { title: "SQL & Relational Databases", status: "done" },
    { title: "Backend Engineering", status: "current" },
    { title: "AI Engineering", detail: "LLMs, RAG & Agents", status: "next" },
    { title: "Deployment & Cloud Infrastructure", status: "next" },
    { title: "Production AI Applications", status: "goal" },
  ],

  interests: [
    "Backend Engineering",
    "Artificial Intelligence",
    "AI Agents & Intelligent Automation",
    "Database Architecture",
    "Software Engineering",
    "Business Intelligence",
    "Entrepreneurship",
    "Data-Driven Decision Making",
  ],

  courses: [
    { title: "CS50x — Introduction to Computer Science", org: "Harvard University" },
    { title: "CS50P — Introduction to Programming with Python", org: "Harvard University" },
    { title: "Database Fundamentals", org: "ITI – Mahara-Tech" },
    { title: "AI & Automation Training", org: "RAY Group" },
    { title: "Software Testing Summer Camp — 40 Hours", org: "Sprints × Microsoft" },
    { title: "ChatGPT for SQL Beginners", org: "365 Data Science" },
  ],

  /* ── Featured projects ──────────────────────────────────────
   * diagram.nodes: { id, x, y, w?, label, sub?, accent? }  (x,y = top-left, viewBox 560 wide)
   * diagram.edges: [fromId, toId, label?]
   * ─────────────────────────────────────────────────────────── */
  projects: [
    {
      id: "order-api",
      title: "Order Management API",
      category: "Backend",
      status: "In development",
      repo: "order-management-api",
      summary:
        "A REST API project demonstrating the evolution from in-memory data storage to PostgreSQL-backed services and SQLAlchemy ORM.",
      context:
        "Order and inventory operations need consistent data: an order should never be created against stock that doesn't exist. This project rebuilds the same API in stages so each storage layer — and its trade-offs — is visible in the code history.",
      evolution: ["In-memory storage", "PostgreSQL with raw SQL", "SQLAlchemy ORM"],
      features: [
        "RESTful API endpoints and CRUD operations.",
        "Request validation and HTTP error handling.",
        "PostgreSQL relational database integration.",
        "Inventory management and transaction handling.",
        "Automated tests and environment configuration.",
      ],
      notes: [
        "Pydantic models define request and response contracts at the API boundary.",
        "Order creation and stock updates run inside one transaction.",
        "Next step: integration tests running against PostgreSQL.",
      ],
      stack: [
        { name: "Python", icon: "python" },
        { name: "FastAPI", icon: "fastapi" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "SQLAlchemy", icon: "sqlalchemy" },
        { name: "Pydantic", icon: "pydantic" },
        { name: "Postman", icon: "postman" },
      ],
      diagram: {
        height: 250,
        nodes: [
          { id: "c", x: 10, y: 30, w: 120, label: "Client", sub: "Postman / HTTP" },
          { id: "f", x: 220, y: 30, w: 130, label: "FastAPI", sub: "routes", accent: true },
          { id: "p", x: 430, y: 30, w: 120, label: "Pydantic", sub: "validation" },
          { id: "s", x: 220, y: 150, w: 130, label: "Service layer", sub: "orders · stock" },
          { id: "o", x: 10, y: 150, w: 120, label: "SQLAlchemy", sub: "ORM session" },
          { id: "db", x: 430, y: 150, w: 120, label: "PostgreSQL", sub: "relational", accent: true },
        ],
        edges: [
          ["c", "f", "JSON"],
          ["f", "p"],
          ["f", "s"],
          ["s", "o"],
          ["s", "db", "transaction"],
        ],
      },
    },
    {
      id: "order-manager",
      title: "Customer Order Manager",
      category: "Backend",
      repo: "customer_order_manager",
      summary:
        "A Python-based order and inventory management system that evolved from JSON storage into a four-table relational SQLite database.",
      context:
        "A small business tracks customers, products and orders. Starting from a JSON file and moving to a normalized relational schema made the cost of each design visible: duplicated data, broken stock counts, and the need for transactions.",
      evolution: ["JSON file storage", "Single-table SQLite", "Four-table relational SQLite"],
      features: [
        "Customer, product, and order management.",
        "Multi-product orders.",
        "Relational database architecture.",
        "Inventory tracking and automatic stock restoration.",
        "SQL transactions and rollback handling.",
        "Sales reporting and automated testing.",
      ],
      notes: [
        "Order items store the unit price at purchase time, so reports stay correct after price changes.",
        "Cancelling an order restores stock inside the same transaction.",
        "Tests run automatically on every push with GitHub Actions.",
      ],
      stack: [
        { name: "Python", icon: "python" },
        { name: "SQLite", icon: "sqlite" },
        { name: "SQL", icon: "database" },
        { name: "JSON", icon: "json" },
        { name: "unittest", icon: "flask" },
        { name: "GitHub Actions", icon: "githubactions" },
      ],
      diagram: {
        height: 250,
        nodes: [
          { id: "cli", x: 128, y: 20, w: 160, label: "Python app", sub: "menus · reports", accent: true },
          { id: "cu", x: 2, y: 150, w: 118, label: "customers", sub: "PK id" },
          { id: "or", x: 149, y: 150, w: 118, label: "orders", sub: "FK customer_id" },
          { id: "oi", x: 293, y: 150, w: 120, label: "order_items", sub: "FK order · product" },
          { id: "pr", x: 440, y: 150, w: 118, label: "products", sub: "PK id · stock" },
        ],
        edges: [
          ["cli", "or", "SQL"],
          ["cu", "or", "1:n"],
          ["or", "oi", "1:n"],
          ["pr", "oi", "1:n"],
        ],
      },
    },
    {
      id: "ai-assistant",
      title: "Personal AI Assistant",
      category: "AI & Automation",
      status: "Prototype",
      repo: "personal-ai-assistant",
      summary:
        "A multimodal AI assistant prototype that processes text, voice, and images through Telegram and routes requests to specialized AI agents.",
      context:
        "Everyday tasks — replying to email, scheduling, logging expenses — are spread across separate apps. This assistant accepts a single Telegram message in any format, works out what is being asked, and hands it to an agent that has the right tools.",
      features: [
        "AI-powered intent classification.",
        "Email management through Gmail.",
        "Google Calendar integration.",
        "Personal finance tracking using Google Sheets.",
        "Speech-to-text transcription.",
        "AI-powered image analysis.",
        "Conversation memory.",
      ],
      notes: [
        "Voice notes are transcribed with Whisper before classification, so every input becomes text.",
        "Each agent only has the tools for its own domain.",
        "Published as a sanitized workflow template; live use needs your own credentials.",
      ],
      stack: [
        { name: "n8n", icon: "n8n" },
        { name: "AI Agents", icon: "bot" },
        { name: "Groq", icon: "bolt" },
        { name: "OpenAI", icon: "openai" },
        { name: "Whisper", icon: "mic" },
        { name: "Telegram API", icon: "telegram" },
        { name: "Google Workspace", icon: "googlecalendar" },
      ],
      diagram: {
        height: 270,
        nodes: [
          { id: "tg", x: 10, y: 20, w: 130, label: "Telegram", sub: "text · voice · image" },
          { id: "pre", x: 215, y: 20, w: 130, label: "Pre-processing", sub: "Whisper · Vision" },
          { id: "ic", x: 420, y: 20, w: 130, label: "Intent classifier", sub: "LLM", accent: true },
          { id: "a1", x: 10, y: 190, w: 120, label: "Email agent", sub: "Gmail" },
          { id: "a2", x: 150, y: 190, w: 120, label: "Calendar agent", sub: "Google Calendar" },
          { id: "a3", x: 290, y: 190, w: 120, label: "Finance agent", sub: "Google Sheets" },
          { id: "a4", x: 430, y: 190, w: 120, label: "Chat agent", sub: "with memory" },
        ],
        edges: [
          ["tg", "pre"],
          ["pre", "ic", "text"],
          ["ic", "a1"],
          ["ic", "a2"],
          ["ic", "a3"],
          ["ic", "a4", "route"],
        ],
      },
    },
    {
      id: "workflow",
      title: "Business Workflow Automation",
      category: "AI & Automation",
      repo: "business-workflow-automation",
      summary:
        "An automated lead capture system connecting a web-based contact form to business services.",
      context:
        "Leads that arrive through a website form are easy to lose when someone has to copy them by hand. This workflow validates each submission, stores it in a shared sheet, notifies the team, and raises an alert if any step fails.",
      features: [
        "Responsive web contact form.",
        "Input validation.",
        "Webhook integration.",
        "Automated Google Sheets data storage.",
        "Gmail notifications.",
        "Error handling and workflow alerts.",
      ],
      notes: [
        "The form validates input in the browser before it calls the webhook.",
        "Failures go to a separate error workflow that sends an alert.",
        "Workflow exports are reusable; credentials and the webhook URL are configured per deployment.",
      ],
      stack: [
        { name: "n8n", icon: "n8n" },
        { name: "HTML", icon: "html5" },
        { name: "CSS", icon: "css" },
        { name: "JavaScript", icon: "javascript" },
        { name: "Webhooks", icon: "webhook" },
        { name: "Google Sheets", icon: "googlesheets" },
        { name: "Gmail", icon: "gmail" },
      ],
      diagram: {
        height: 250,
        nodes: [
          { id: "f", x: 10, y: 30, w: 120, label: "Contact form", sub: "HTML · JS" },
          { id: "wh", x: 220, y: 30, w: 130, label: "n8n webhook", sub: "receives lead", accent: true },
          { id: "gs", x: 430, y: 30, w: 120, label: "Google Sheets", sub: "lead record" },
          { id: "gm", x: 430, y: 150, w: 120, label: "Gmail", sub: "notification" },
          { id: "er", x: 220, y: 150, w: 130, label: "Error workflow", sub: "alert on failure" },
        ],
        edges: [
          ["f", "wh", "POST"],
          ["wh", "gs", "append"],
          ["gs", "gm"],
          ["wh", "er", "on error"],
        ],
      },
    },
  ],
};
