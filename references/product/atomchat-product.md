# atomchat-product.md

## 🏢 Contexto del Producto: AtomChat

### ¿Qué es AtomChat?

AtomChat es una **plataforma B2B SaaS conversacional** diseñada para equipos de sales, marketing y operaciones. Facilita la automatización de workflows, gestión de leads, y comunicación integrada con herramientas existentes (CRM, email, calendarios, etc.).

**Tipo:** Conversational AI Platform + Workflow Automation  
**Modelo:** SaaS B2B (suscripción mensual/anual)  
**Mercado:** Equipos de 5-500 personas en sales, marketing, customer success  
**Posicionamiento:** "Conversational workflows that scale"

---

### Visión

Convertir conversaciones y datos dispersos en workflows automatizados, permitiendo que equipos se enfoquen en relaciones y decisiones estratégicas, no en tareas manuales.

---

### Tipo de Software

- **Core:** Conversational AI (LLM-powered chat interface)
- **Features:** Automation, integrations, data aggregation, reporting
- **Architecture:** Cloud-based, multi-tenant SaaS
- **Interfaces:** Web app (NEW), mobile (planned), API, webhooks
- **Design Systems:** NEW (human-centered) y LEGACY (data-centric) coexisten

---

### Branding

**Color:** Orange (#FF5A00 LEGACY, #ff6600 NEW) + Dark accents  
**Tone:** Professional yet approachable. Smart, not condescending.  
**Personality:** Reliable, efficient, human-focused.

**Brand Promise:** "Your team talks. We automate."

---

### Key Features

| Feature | Purpose | Status | Target Users |
|---------|---------|--------|--------------|
| **Bots** | Automate repetitive tasks (lead qualification, follow-up) | Mature | Sales, Support |
| **Leads** | Centralized lead management, bulk actions, assignments | Mature | Sales Managers |
| **HubSpot Integration** | Sync contacts, deals, custom fields | Mature | CRM users |
| **Calendar Sync** | Follow-up scheduling, meeting intelligence | Mature | All users |
| **Bulk Actions** | Batch operations (update, delete, export) | Active | Power users |
| **Analytics** | Conversation metrics, team performance | Planning | Managers, Analysts |
| **Custom Workflows** | Low-code automation builder | Planning | Ops teams |
| **AI Insights** | Auto-generated summaries, recommendations | Planning | Executives |

---

### User Personas

**Sales Manager (Primary)**
- Goal: Close more deals, manage team
- Pain: Time spent on admin, lead distribution, follow-ups
- Tech level: Moderate (knows CRM, email, spreadsheets)
- Workflow: Morning standup → lead assignment → check progress → evening report

**Sales Rep (Primary)**
- Goal: Hit quota, manage pipeline
- Pain: Switching between tools, manual data entry, follow-up reminders
- Tech level: Varies (comfort with Salesforce, email, chat)
- Workflow: Check new leads → reach out → log activity → schedule follow-up

**Marketing Manager (Secondary)**
- Goal: Generate qualified leads, nurture prospects
- Pain: Lead scoring, routing delays, campaign tracking
- Tech level: Moderate (knows automation tools, analytics)
- Workflow: Campaign launch → monitor performance → adjust targeting

**Data Analyst (Secondary)**
- Goal: Understand trends, optimize performance
- Pain: Data silos, manual reporting, limited dashboarding
- Tech level: High (SQL, Python, BI tools)
- Workflow: Extract data → analyze → create reports

**Ops/Admin (Secondary)**
- Goal: Keep systems running, enforce processes
- Pain: Integration management, user admin, troubleshooting
- Tech level: High (system administration, APIs)
- Workflow: Onboard users → configure workflows → monitor health

---

### Use Cases

#### Sales Workflow
```
Lead enters system (web form, email, API)
  ↓
Bot qualifies lead (predefined questions)
  ↓
Auto-assigned to rep (based on territory/capacity)
  ↓
Rep reaches out (prompted with context, history)
  ↓
Follow-ups scheduled (automatic reminders)
  ↓
Deal tracked (synced to HubSpot, analytics updated)
```

#### Support Workflow
```
Customer inquiry (email, chat, ticket)
  ↓
Bot triages (urgent? common issue? escalate?)
  ↓
Route to specialist or self-serve
  ↓
Logged and tracked (SLA monitoring)
  ↓
Follow-up scheduled (satisfaction check)
```

#### Marketing Workflow
```
Campaign launch (email, ad, content)
  ↓
Leads captured, scored
  ↓
Auto-routed based on score
  ↓
Tracked through entire funnel
  ↓
Analytics show conversion rates
```

---

### Current State (Product Landscape)

**What We Have:**
- ✅ Core bot platform (conversational, rule-based)
- ✅ Lead management (CRM integration)
- ✅ HubSpot integration (two-way sync)
- ✅ Calendar integration (scheduling)
- ✅ Bulk operations (team actions)
- ✅ Basic reporting (manual dashboards)

**What's Growing:**
- 🔄 AI-powered insights (LLM-driven analysis)
- 🔄 Custom workflow builder (low-code)
- 🔄 Mobile app (iOS, Android)
- 🔄 Advanced analytics (predictive)

**What's Missing:**
- ❌ Advanced automations (conditional logic)
- ❌ Third-party integrations (beyond HubSpot)
- ❌ Multimodal AI (voice, video)
- ❌ Enterprise SSO (planned 2026)

---

### Product Principles

**For Users:**
- Speed: Actions completed in <3 steps
- Clarity: No hidden state or confusing UI
- Automation: Reduce manual work ruthlessly
- Intelligence: Suggest next steps, not demand them

**For AtomChat:**
- Scalability: Handle teams of any size
- Reliability: 99.9% uptime
- Security: Enterprise-grade compliance (SOC2, GDPR)
- Extensibility: API-first, webhook support

---

### Features (Linked to references/product/feat-*.md)

Each major feature has a dedicated file with:
- Detailed description
- User personas
- Use cases
- Success criteria
- Technical constraints
- Known issues
- Design status (what's in-progress or planned)

**See:**
- `feat-bots.md` — Conversational automation
- `feat-leads.md` — Lead management
- `feat-hubspot-integration.md` — CRM sync
- `feat-calendar.md` — Scheduling & follow-ups
- `feat-bulk-actions.md` — Batch operations
- `feat-analytics.md` — Reporting and insights
- `feat-*.md` — Additional features (add as needed)

---

### Market Position

**Competitors:** Salesforce (heavy), Outreach (workflow-focused), Pipedrive (simple), HubSpot (all-in-one)

**AtomChat Advantage:**
- Conversational-first (not form-first)
- AI-native (LLM-powered from day 1)
- Lightweight (deploy in minutes, not months)
- Flexible (works WITH existing tools, not replacing them)

---

### Success Metrics

**Customer Success:**
- Time saved per rep per week
- Lead response time
- Deal close rate improvement
- User adoption rate

**Business:**
- ARR (Annual Recurring Revenue)
- Churn rate
- NPS (Net Promoter Score)
- Feature adoption

---

### Design System Status

**NEW System** (Human-Centered, Progressive Disclosure)
- Used for: Upcoming redesigns, new features
- Goal: Make AtomChat accessible to non-technical users
- Status: Active (v1.0.0)

**LEGACY System** (Data-Centric, Professional)
- Used for: Current app, power user workflows
- Goal: Efficient, data-rich interfaces
- Status: Maintenance mode (being phased out)

**Transition:** Features gradually migrate NEW ← → LEGACY based on user type and use case.

---

### Key Contacts

- **Product Manager:** [Name] — strategy, roadmap, prioritization
- **Design Lead:** [Name] — design vision, system governance
- **Engineering Lead:** [Name] — technical feasibility, architecture
- **Customer Success:** [Name] — user feedback, support issues

---

## 🎯 How to Use This File

**For Designers:**
- Understand who uses AtomChat and why
- Know the features you might be designing for
- Reference user personas when planning workflows
- Check feature constraints and technical details

**For Product Managers:**
- Keep market positioning in mind
- Align new features with core principles
- Consider how features serve key personas
- Reference success metrics for validation

**For Developers:**
- Understand the product vision
- Know user personas (for UX dev)
- See integration landscape
- Check technical constraints per feature

---

**Version:** v1.0.0  
**Last Updated:** 2026-06-17  
**System:** Applies to both NEW and LEGACY
