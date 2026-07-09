---
id: projects
title: Projects
keywords: [projects, docucaine, lotvue, squarebox, tsbpass, ts-bpass, build, product, saas, apps]
projects:
  - { id: docucaine, name: "Docucaine", kind: "Personal Product", role: "Solo — full stack + infra", scene: docucaine }
  - { id: lotvue, name: "LotVue", kind: "Enterprise Platform", company: "ECI Solutions", scene: enterprise }
  - { id: squarebox, name: "Squarebox", kind: "SaaS Platform", company: "Hyno Technologies" }
  - { id: tsbpass, name: "TS-bPASS", kind: "Government Platform", company: "Hyno Technologies" }
docucaine:
  tagline: "The visual workspace for documents."
  highlights:
    - "Documents on an infinite canvas — edit, convert, compress, collaborate"
    - "Built solo across the entire stack: React 19, Node, FastAPI, Postgres, Redis"
    - "Owns backend, frontend, auth, infra, Docker, workers, and DevOps end to end"
    - "Companion Chrome extension with AI + voice assistant"
  metric: { value: "1", label: "engineer, whole stack" }
  features:
    - { label: "Edit PDFs", icon: "pdf" }
    - { label: "Edit Office Files", icon: "doc" }
    - { label: "AI Assistant", icon: "spark" }
    - { label: "Collaborate", icon: "users" }
    - { label: "Infinite Canvas", icon: "canvas" }
    - { label: "And More", icon: "more" }
  window:
    title: "Docucaine"
    sidebar: ["Projects", "All Documents", "Recent", "Shared", "Starred", "Trash"]
    workspace: "My Workspace"
    files: ["Project Plan.pdf", "Design System.pptx", "Research.docx", "Meeting Notes.txt"]
    assistant: "Ask anything about your documents…"
lotvue:
  tagline: "Enterprise platform for home builders."
  highlights:
    - "Designed the complete Plan Module"
    - "Automated PDF generation with Google Maps + SVG lot/plan overlays"
    - "AI features: chat assistant, document analysis, rewriting, image categorization"
    - "Cut image upload from ~15s to 1–2s; refactored a 10+ year Rails monolith"
  stack: ["Rails", "PostgreSQL", "LLMs", "Background jobs"]
  metric: { value: "180+", label: "customer applications shipped" }
squarebox:
  tagline: "Real-time WhatsApp marketing at scale."
  highlights:
    - "Backend APIs + WebSockets for real-time messaging"
    - "Meta WhatsApp integrations and 7 WhatsApp / AI bots"
    - "High-throughput background jobs and large data imports"
    - "Customer segmentation, Razorpay payments, mailers"
  stack: ["Node", "WebSockets", "Meta API", "Redis"]
  metric: { value: "7", label: "WhatsApp bots in production" }
tsbpass:
  tagline: "Backend for national-scale government infrastructure."
  highlights:
    - "API development and backend architecture for a high-volume platform"
    - "Database design for government-scale data"
    - "Performance optimization under public load"
    - "Production support on a live, citizen-facing system"
  stack: ["Backend", "Database design", "Performance", "Prod support"]
  metric: { value: "State", label: "of Telangana, citizen-facing" }
---

# Projects

Four systems that define the work: a solo-built product, an enterprise platform, a real-time SaaS, and a government service.

---

<!-- scene:docucaine -->
## Docucaine — The Visual Workspace for Documents

*Personal product. Built almost entirely by myself — backend, frontend, database, infrastructure, and everything between.*

Docucaine is a visual workspace where documents live on an **infinite canvas**. Instead of jumping between a dozen single-purpose tools, you edit, convert, compress, and collaborate on almost any file type in one place — with AI on hand.

### What it does

- **Edit** PDFs, Office files, images, video, audio, and code
- **Convert** documents between formats
- **Compress** files
- **Collaborate** with others in real time
- **AI assistance** throughout
- **Infinite canvas workspace** — documents as objects in a space, not rows in a list

### Architecture

Designed and built solo across the entire stack:

| Layer | Technology |
|---|---|
| Frontend | React 19 |
| API | Node.js · Express |
| Processing service | FastAPI |
| Database | PostgreSQL |
| Cache / queues | Redis · BullMQ |
| Storage | Cloudflare R2 |
| Hosting | Railway · Docker |
| Documents | LibreOffice · OCR |
| Media | FFmpeg |
| AI | Google Gemini |

I owned everything: **backend, frontend, database, authentication, architecture, deployment, Docker, infrastructure, cloud storage, background workers, APIs, and DevOps.**

### Chrome Extension

Docucaine reaches out of the browser tab with a companion extension:

- **AI Assistant** and **Voice Assistant**
- **Side Panel** with full **Workspace Access**
- **File Upload** and **Document Preview**
- **Capture Screen Region**
- **Search Projects**

**The point:** Docucaine is proof I can take a product from an empty repository to running infrastructure — design, build, ship, and operate it end to end, alone.

---

<!-- scene:enterprise -->
## LotVue — Enterprise Platform for Home Builders

*ECI Solutions. Backend engineering, AI features, and the deployment automation I'm proudest of.*

LotVue helps home builders and developers manage communities, inventory, lots, floor plans, and sales operations. I work across its backend, its hardest performance problems, and its AI capabilities.

### Highlights

- Designed the complete **Plan Module**
- Automated **PDF generation** with **Google Maps** rendered inside the PDFs and **SVG overlays** for lots and plans
- Built AI features: **Chat Assistant**, **Document Analysis**, **Document Rewriting**, **Image Categorization** — on **LLM integrations**
- Optimized **image upload/update from ~15s to 1–2s**
- Refactored a **10+ year old legacy Rails monolith**
- Built **background jobs**, drove **scaling** and **performance improvements**

### The deployment win

LotVue ships as **180+ customer applications**. Manual deployment took **2–3 days**. I built automation scripts that brought it down to **a few hours**.

---

<!-- scene:squarebox -->
## Squarebox — WhatsApp Marketing Platform

*Hyno Technologies. Real-time backend on top of Meta's WhatsApp ecosystem.*

A marketing platform that runs campaigns and conversations over WhatsApp at scale. I built the backend that powers it.

- **Backend APIs** and **WebSockets** for real-time messaging
- **Meta WhatsApp Integrations**
- **7 WhatsApp Bots** and **AI Chatbots** for automated conversations
- **Background Jobs** for high-throughput async work
- **Customer Segmentation**
- **Razorpay Integration** for payments
- **Mailers**
- **Large Data Imports**

---

<!-- scene:tsbpass -->
## TS-bPASS — Telangana Government Platform

*Hyno Technologies. Backend for a high-volume public system.*

A government project for the State of Telangana. As a backend developer I owned the parts that had to stay correct and available under public-scale load.

- **API Development**
- **Backend Architecture** for a high-volume platform
- **Database Design** for government-scale data
- **Performance Optimization**
- **Production Support** on a live, citizen-facing system
