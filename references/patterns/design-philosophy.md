# design-philosophy.md

**Mantra:** "Clean, Functional, Human-Centered"

AtomChat's NEW design system is built for **inclusive work tooling**. It must support both technical and non-technical users doing serious work — with clarity, simplicity, and human-focused copy.

---

## Core Principles

### 1. Claridad Funcional Primero
- No ornamentación. Every element serves a purpose.
- Readability is non-negotiable. Even non-technical users understand instantly.
- Information hierarchy guides naturally. Users know where to look without thinking.

### 2. Functional, NOT Data-Dense
- Show what matters now. Not everything at once.
- Progressive disclosure. Reveal complexity on demand.
- Breathing room is a feature. White space reduces cognitive load.
- Focused interfaces. One task per view, clear next steps.

### 3. Workflows Rápidos
- Minimize friction. Get to the goal fast.
- Clear affordances. Users know what's clickable without hovering.
- Smart defaults. Most common path is obvious.

### 4. Consistencia Visual Estricta
- Same component = same behavior everywhere. No surprises.
- Color has meaning. Dark is primary action. Gray is secondary.
- Spacing grid. 4px baseline, consistent throughout.
- Visual weight matters. Hierarchy through size + color, not clutter.

### 5. Color con Propósito
- **Primary (Dark #09090B):** Main CTAs, primary actions, important text
- **Secondary (Gray #52525C):** Body copy, helper text, secondary actions
- **Accent (Orange #FF5A00):** Brand moments, highlights, success states
- **Status:** Green (success), Red (error), Yellow (warning), Blue (info)
- No filler colors. Every color is intentional.

### 6. Behavioral Design
- Design for jobs-to-be-done, not features.
- Remove friction. Every interaction should feel natural.
- Anticipate needs. Smart suggestions, not overwhelming.
- Consistent mental models. Users predict what happens next.

### 7. Progressive Disclosure
- Show basics first. Advanced options available but not overwhelming.
- Details on demand. Click for more, not buried in tabs.
- Smart simplicity. Complex tasks feel simple through good sequencing.
- Onboarding is invisible. Users learn by doing, not by reading.

### 8. Copy Humano, No Técnico
- Talk like a person. Avoid jargon unless necessary.
- Active voice, simple words. "You" not "the system."
- Clear errors. Tell users what went wrong and how to fix it.
- Encouraging tone. Not robotic, not condescending.
- ✅ "Sorry, that password didn't work. Try again?" ❌ "Authentication failure."

### 9. Nielsen's 10 Usability Principles
Designs respect: visibility, control, error prevention, help, flexibility, aesthetics, recognition, standards, efficiency, documentation.

- **Visibility of system status.** Users always know what's happening.
- **Control & freedom.** Easy to undo, not trapped.
- **Error prevention.** Stop problems before they happen.
- **Match between system & world.** Real user language.

### 10. UX Laws (Applied)
- **Hick's Law.** Fewer options = faster decisions. Progressive disclosure helps.
- **Fitts' Law.** Big buttons for common actions. Easy targets.
- **Jakob's Law.** Users prefer familiar patterns. Consistency wins.
- **Zeigarnik Effect.** Progress indicators keep users engaged.
- **Peak-End Rule.** Last impression matters. Make endings clear.

### 11. Event Sourcing Design Driven
- Every action creates an event. Audit trail exists naturally.
- UI reflects source of truth. No hidden state.
- Undo/redo becomes easier. Events are reversible.
- Users feel in control. They see what they did.

### 12. Semantic Interaction Design
- Interactions match real-world meaning. Drag feels like moving.
- Affordances are clear. Buttons look pressable. Fields look editable.
- Feedback is immediate. Action → Reaction (< 100ms).
- Reversible actions are forgiving. Delete needs confirmation.

### 13. Liviandad, No Densidad
- Atmosphere of lightness. Not cluttered or heavy.
- Generous padding and margins. Elements don't crowd.
- Subtle shadows and depth. Visual clarity without complexity.
- Motion is graceful. Not jarring, not stuck.

---

## Behavioral Design in Practice

**Jobs to Be Done (not Features)**
- User's job: "Connect our CRM to AtomChat"
- Feature: Integration modal
- Design: Make the job frictionless, not the feature visible

**Smart Defaults**
- Most users want X behavior? Default to X. Power users can change it.

**Anticipation**
- "You connected HubSpot. Next, you'll want to map fields. Want to do that now?"
- Not pushy, just helpful.

---

## Copy Guidelines

**✅ Say this:**
- "That email is already in use. Try another?"
- "You're all set! Check your email to confirm."
- "Let's get started. First, what's your team name?"

**❌ Not this:**
- "Error: Duplicate email address detected."
- "Success: Action completed successfully."
- "Enter team identifier."

---

## What NOT to Do

❌ Hide things. Show what they need to see.
❌ Overcrowd with info. One task per screen.
❌ Use jargon without explanation.
❌ Forget about non-technical users. Design for everyone.
❌ Skip feedback. Users need to know things happened.
❌ Make decisions hard. Progressive disclosure helps.
❌ Ignore real-world metaphors. Users think in tasks, not features.

---

## Compliance Checklist

Before shipping any design:
- [ ] Is this task clear to a non-technical person?
- [ ] Can the user undo this action?
- [ ] Is there copy explaining what's happening?
- [ ] Does the layout have breathing room?
- [ ] Is this the simplest way to show this info?
- [ ] Does the component pattern match other components?
- [ ] Is the motion smooth and purposeful?

---

**Version:** v1.0.0
**System:** NEW
**Last Updated:** 2026-06-17
