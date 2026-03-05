# Recommended Architecture: Hybrid Migration (Option 2)

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 1: DESIGN EXTRACTION (Weeks 1-4)                             │
│                                                                     │
│ IBM i Greenscreen (5250 Terminal)                                  │
│         ↓                                                           │
│ Profound UI Designer (localhost:8081/ide)                          │
│         ↓                                                           │
│ Export 300-400 screens as JSON files                               │
│         ↓                                                           │
│ Store in: reactPOCE2E/profound-ui-screens/*.json                  │
│                                                                     │
│ Deliverable: 300-400 JSON screen definitions                       │
└─────────────────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 2: AUTOMATED MIGRATION (Weeks 5-20)                          │
│                                                                     │
│ reactPOCE2E Migration Tool                                         │
│   - Batch process JSON files                                       │
│   - Generate React components (300-400 .jsx files)                 │
│   - Generate API proxy routes                                      │
│   - Apply UI/UX enhancements                                       │
│                                                                     │
│ Command:                                                            │
│   npm run migrate:batch profound-ui-screens/*.json                 │
│                                                                     │
│ Deliverable: 300-400 React components + API routes                 │
└─────────────────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────────┐
│ PRODUCTION ARCHITECTURE                                             │
│                                                                     │
│ ┌─────────────────────────────────────────────────────────────┐   │
│ │ FRONTEND TIER (Cloud-Deployed)                              │   │
│ │                                                              │   │
│ │ React Application (Vite/Next.js)                            │   │
│ │   - 300-400 migrated screens                                │   │
│ │   - Modern UI components (Material-UI/Ant Design)           │   │
│ │   - Responsive design                                       │   │
│ │   - Client-side routing                                     │   │
│ │                                                              │   │
│ │ Deployment: AWS CloudFront + S3 / Vercel / Azure Static    │   │
│ │ URL: https://app.yourcompany.com                            │   │
│ └──────────────────────┬──────────────────────────────────────┘   │
│                        │                                            │
│                        │ HTTPS/REST API                             │
│                        │                                            │
│ ┌──────────────────────▼──────────────────────────────────────┐   │
│ │ API GATEWAY TIER (Express.js Proxy)                         │   │
│ │                                                              │   │
│ │ Express.js Smart Router (Node.js)                           │   │
│ │   - Route: /api/products → Profound.js                      │   │
│ │   - Route: /api/customers → Profound.js                     │   │
│ │   - Route: /api/orders → Profound.js                        │   │
│ │   - Authentication/Authorization middleware                 │   │
│ │   - Request logging & monitoring                            │   │
│ │                                                              │   │
│ │ Deployment: AWS EC2 / Azure VM / On-Premise                 │   │
│ │ URL: https://api.yourcompany.com                            │   │
│ └──────────────────────┬──────────────────────────────────────┘   │
│                        │                                            │
│                        │ HTTP Proxy                                 │
│                        │                                            │
│ ┌──────────────────────▼──────────────────────────────────────┐   │
│ │ BACKEND TIER (IBM i - NO CHANGES)                           │   │
│ │                                                              │   │
│ │ Profound.js Server (Port 8081)                              │   │
│ │   - Existing RPG programs (UNCHANGED)                       │   │
│ │   - pjs.query() for DB2 access                              │   │
│ │   - Business logic layer                                    │   │
│ │                                                              │   │
│ │ IBM DB2 Database                                             │   │
│ │   - Existing tables (UNCHANGED)                             │   │
│ │   - Stored procedures (UNCHANGED)                           │   │
│ │                                                              │   │
│ │ Location: On-Premise IBM i Server                           │   │
│ └──────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘