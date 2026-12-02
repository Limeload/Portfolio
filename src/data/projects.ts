export type ProjectCategory =
  | "Prototyping"
  | "UI Design"
  | "Interaction Design"
  | "AI Product Design"
  | "UX Research"
  | "UX Writing"
  | "Accessibility"
  | "Design Systems";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  lessonsLearned: string[];
  category: ProjectCategory[];
  tech: string[];
  stage: string;
  resourceUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
  featured?: boolean;
}

/* ─── Stage 1 — Learn Figma and Prototyping ──────────────────────────── */

export const projects: Project[] = [
  {
    id: "offline-field-inspection",
    title: "Offline Field Inspection Notes",
    tagline: "A PWA prototype letting field inspectors capture structured notes without connectivity",
    description:
      "Designed a mobile-first prototyped app for field inspectors who work in basements, construction sites, and areas with no signal. The design solves the full offline-to-sync workflow: form capture, local storage indicators, and conflict-resolution UI when data syncs back.",
    bullets: [
      "Mapped the offline-to-sync user journey through contextual research with two field inspection personas.",
      "Designed a persistent offline-state banner and queue counter so users always know what's pending sync.",
      "Created a structured form system with auto-save and resume — inspectors can close the app mid-entry safely.",
      "Prototype built in Figma with interaction-linked states for online, offline, partial-sync, and conflict states.",
      "Ran usability testing on 5 participants; reduced task completion time by 30% from first to final iteration.",
    ],
    lessonsLearned: [
      "Offline-first design demands a mental model shift — users need constant ambient feedback about connectivity state, not just error alerts.",
      "Conflict resolution UI is the hardest part: users needed plain language, not technical 'version conflict' messages.",
      "Progressive disclosure helped reduce cognitive load on small screens — advanced fields collapsed by default.",
    ],
    category: ["Prototyping"],
    tech: ["Figma", "FigJam", "Usability Testing", "PWA concepts"],
    stage: "Stage 1 — Learn Figma and Prototyping",
    image: "/images/field-research.svg",
    resourceUrl: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation",
    featured: true,
  },
  {
    id: "claims-evidence-companion",
    title: "Claims Evidence Companion",
    tagline: "Guided mobile prototype helping homeowners document insurance claims step-by-step",
    description:
      "Homeowners filing insurance claims after damage face high stress, unclear instructions, and missing documentation that delays payouts. This prototype guides claimants through photo evidence capture, room-by-room damage logging, and final claim summary generation.",
    bullets: [
      "Conducted competitive analysis of 4 insurance apps to identify gaps in guidance and evidence quality.",
      "Designed a checklist-driven capture flow with contextual tooltips drawn from NAIC homeowner guidelines.",
      "Created a progress tracker showing completion percentage and estimated claim strength as users add evidence.",
      "Prototyped an AI-suggested photo framing overlay to help users capture what adjusters actually need.",
      "Designed an accessible color system (4.5:1 contrast ratio) for high-stress readability.",
    ],
    lessonsLearned: [
      "Users under emotional stress need directive, imperative microcopy — not options or alternatives.",
      "Progress feedback reduced abandonment intent in moderated tests: 'claim strength' meter was more motivating than a bare checklist.",
      "Tooltips need to surface at the moment of confusion, not up front — timing matters as much as content.",
    ],
    category: ["Prototyping"],
    tech: ["Figma", "Principle", "User Interviews", "Competitive Analysis"],
    stage: "Stage 1 — Learn Figma and Prototyping",
    image: "/images/interaction-prototype.svg",
    resourceUrl: "https://content.naic.org/sites/default/files/publication-hoi-pp-consumer-homeowners.pdf",
    featured: true,
  },
  {
    id: "transformer-lead-time-planner",
    title: "Transformer Lead-Time Planner",
    tagline: "Dashboard UI for utility procurement teams tracking transformer supply-chain delays",
    description:
      "Electric utility companies face transformer lead times of 1–2+ years due to global supply disruptions. This dashboard UI helps procurement teams track orders, model delivery scenarios, and prioritize which substations are at risk — without leaving a single screen.",
    bullets: [
      "Analyzed DOE supply-chain analysis reports to understand the data model and procurement mental model.",
      "Designed a risk heat-map view that surfaces the highest-impact delayed units at a glance.",
      "Created a scenario-planning module with slider-based delivery date ranges and downstream impact projections.",
      "Defined a dense-data typography and color system optimized for utility analysts using wide monitors.",
      "Documented a component library of 24 chart and table patterns with Figma variables for theming.",
    ],
    lessonsLearned: [
      "Dashboard design for expert users requires density — hiding data behind hovers that analysts need constantly erodes trust.",
      "Figma variables made light/dark theme exploration trivially fast once tokens were structured correctly.",
      "Domain literacy matters: reading the DOE report first changed the information hierarchy of the whole layout.",
    ],
    category: ["UI Design"],
    tech: ["Figma", "Figma Variables", "Data Visualization", "Design Tokens"],
    stage: "Stage 1 — Learn Figma and Prototyping",
    image: "/images/ui-dashboard.svg",
    resourceUrl: "https://www.energy.gov/oe/supply-chain-and-market-analysis",
    featured: true,
  },

  /* ─── Stage 2 — Learn Service Design ───────────────────────────────── */

  {
    id: "contractor-bid-to-buy",
    title: "Contractor Bid-to-Buy Workflow",
    tagline: "End-to-end interaction design for a preconstruction bid management platform",
    description:
      "General contractors juggle multiple subcontractor bids across dozens of cost codes — in spreadsheets and email threads. This interaction design project maps and redesigns the full bid-to-buy journey, from invitation to award, inside a Figma prototype validated with two GC personas.",
    bullets: [
      "Service-mapped the existing bid workflow via stakeholder interviews to expose 11 pain-point handoffs.",
      "Designed a consolidated bid comparison view that surfaces scope gaps and unit-price anomalies side-by-side.",
      "Created interactive states for the full award flow: invite → clarify → level → award → reject with notifications.",
      "Prototyped an inline thread for each bid line item so back-and-forth clarifications stay in context.",
      "Ran two rounds of moderated usability testing with estimators; iterated on column sort and filter patterns.",
    ],
    lessonsLearned: [
      "Service design blueprinting uncovered a critical gap: award notifications never reached the sub's PM — only the estimator.",
      "Comparison tables need sticky headers and inline math — users were doing manual arithmetic in separate spreadsheets.",
      "Preconstruction timelines are brutal; design had to support async, interrupted workflows rather than linear task flows.",
    ],
    category: ["Interaction Design"],
    tech: ["Figma", "FigJam", "Service Blueprinting", "Usability Testing"],
    stage: "Stage 2 — Learn Service Design",
    image: "/images/journey-mapping.svg",
    resourceUrl: "https://www.autodesk.com/learn/ondemand/course/preconstruction-management/module/oLnOpOBGpGlHz0zAPLtFu",
    featured: true,
  },
  {
    id: "construction-drawing-conflict",
    title: "Construction Drawing Conflict Review",
    tagline: "AI-assisted RFI workflow design for detecting clashes between drawings before they hit the field",
    description:
      "RFIs (Requests for Information) on construction projects delay schedules and increase costs. This AI product design project creates the UX layer for an AI conflict-detection engine: surfacing clash findings, triaging severity, and routing RFIs to the right reviewers.",
    bullets: [
      "Designed the AI-output review panel: conflict cards with affected sheets, severity badge, and suggested resolution.",
      "Created an 'explain this conflict' inline expansion so engineers can verify the AI's reasoning before acting.",
      "Designed a triage queue with batch-select, assignee routing, and due-date nudges integrated into the RFI timeline.",
      "Defined a confidence-score visual indicator system — users needed to calibrate how much to trust AI findings.",
      "Mapped the human-in-the-loop handoff states: AI flags → engineer reviews → rejects or converts to RFI.",
    ],
    lessonsLearned: [
      "AI design requires surfacing uncertainty, not hiding it — an unlabeled AI suggestion erodes trust faster than a labeled 65% confidence one.",
      "The RFI creation step was the highest-friction point; autofilling fields from the conflict card cut steps from 9 to 3.",
      "Batch operations are essential for high-volume AI output — single-item review at scale is unusable.",
    ],
    category: ["AI Product Design"],
    tech: ["Figma", "Prototyping", "AI UX Patterns", "RFI workflow research"],
    stage: "Stage 2 — Learn Service Design",
    image: "/images/ai-product.svg",
    resourceUrl: "https://help.autodesk.com/cloudhelp/ENU/Build-Rfis/files/getting_started_rfis/RFIs_Overview.html",
    featured: true,
  },
  {
    id: "permit-review-inbox",
    title: "Permit Review Inbox",
    tagline: "UX research and redesign of Chicago's permit submission experience for small contractors",
    description:
      "Small contractors and homeowners applying for Chicago building permits face a confusing multi-step portal with unclear status feedback and opaque rejections. This UX research project diagnoses the failure points and proposes a redesigned inbox and status model.",
    bullets: [
      "Conducted 6 user interviews with small contractors, architects, and homeowners who had filed permits in the past year.",
      "Synthesized findings into a journey map covering 7 stages from pre-application research to final inspection.",
      "Identified the top 3 pain points: unclear rejection reasons, no estimated timeline, and re-upload friction.",
      "Designed a redesigned status model with named states, plain-language explanations, and next-action prompts.",
      "Prototyped a reviewer note component that translates code citations into plain English guidance.",
    ],
    lessonsLearned: [
      "Government UX research requires extra sensitivity to digital literacy — several participants had filed on paper previously.",
      "Status models need to handle concurrent parallel reviews (zoning, electrical, structural) — a single progress bar was misleading.",
      "Plain-language translations of code rejections were the highest-impact design change; users re-submitted faster and with fewer follow-up calls.",
    ],
    category: ["UX Research"],
    tech: ["User Interviews", "Journey Mapping", "Figma", "Affinity Diagramming"],
    stage: "Stage 2 — Learn Service Design",
    image: "/images/user-interviews.svg",
    resourceUrl: "https://chicago.gov/city/en/sites/guide-to-building-permits/home/instructions.html",
    featured: false,
  },
  {
    id: "benefits-caseworker-desk",
    title: "Benefits Caseworker Expert Desk",
    tagline: "Interaction design for a caseworker tool navigating Medicaid eligibility determination",
    description:
      "Medicaid caseworkers manage complex eligibility rules, verification requirements, and renewal timelines across dozens of simultaneous cases. This interaction design project creates a structured task interface that surfaces the right rule at the right step — reducing decision errors.",
    bullets: [
      "Shadowed caseworker workflow documentation to map the 14-step eligibility determination path.",
      "Designed a split-panel layout: left for case data entry, right for eligibility rule guidance surfaced in context.",
      "Created a smart checklist that adapts to applicant type (family, aged/blind/disabled, CHIP) and surfaces only relevant verification requirements.",
      "Designed an audit-trail timeline so supervisors can review every determination decision with timestamps.",
      "Prototyped keyboard-first interactions for power users who navigate entirely without mouse.",
    ],
    lessonsLearned: [
      "Expert users need density and keyboard navigation — a simplified wizard for caseworkers who process 40 cases/day would be patronizing.",
      "Adaptive checklists reduced the most common error: caseworkers applying the wrong verification standard to the wrong applicant type.",
      "The audit trail was not originally in scope but emerged from supervisor interviews as the highest-priority feature.",
    ],
    category: ["Interaction Design"],
    tech: ["Figma", "Interaction Design", "Contextual Inquiry", "Keyboard Navigation"],
    stage: "Stage 2 — Learn Service Design",
    image: "/images/interaction-prototype.svg",
    resourceUrl: "https://www.medicaid.gov/resources-for-states/eligibility-enrollment-and-renewal-tools-and-resources",
    featured: false,
  },
  {
    id: "physical-asset-finance-cockpit",
    title: "Physical-Asset Finance Cockpit",
    tagline: "UX research for a loan management dashboard serving equipment financing for small businesses",
    description:
      "Small businesses financing heavy equipment through SBA 7(a) loans struggle with fragmented loan management: interest calculations, draw schedules, and collateral tracking across multiple documents. This UX research project scopes a unified cockpit interface.",
    bullets: [
      "Conducted secondary research synthesis of SBA 7(a) loan structures, draw schedules, and collateral requirements.",
      "Ran 5 discovery interviews with small business owners and equipment dealers to map the financing mental model.",
      "Built an experience map covering the full loan lifecycle: application → approval → draw → repayment → payoff.",
      "Prioritized a backlog of 22 feature concepts through a MoSCoW exercise with 3 stakeholder proxies.",
      "Delivered a research synthesis report with 8 design principles guiding the subsequent prototyping phase.",
    ],
    lessonsLearned: [
      "Equipment financing has a highly domain-specific vocabulary — 'draw schedule' meant different things to dealers vs. borrowers.",
      "Research participants wanted transparency on interest accrual more than any UI feature — trust was the core design problem.",
      "Discovery research scoping documents (what we will and won't study) prevent scope creep in research projects.",
    ],
    category: ["UX Research"],
    tech: ["User Interviews", "Experience Mapping", "Research Synthesis", "FigJam"],
    stage: "Stage 2 — Learn Service Design",
    image: "/images/ui-dashboard.svg",
    resourceUrl: "https://www.sba.gov/loans/7a-loans/",
    featured: false,
  },

  /* ─── Stage 3 — Learn UX Writing ───────────────────────────────────── */

  {
    id: "311-request-router",
    title: "311 Request Router",
    tagline: "UX writing redesign of Chicago 311's service request entry and confirmation flows",
    description:
      "Chicago 311 receives thousands of daily service requests across dozens of categories — many routed incorrectly or duplicated because the entry UI fails to disambiguate request types. This UX writing project rewrites the full request flow: prompts, confirmations, and status messages.",
    bullets: [
      "Audited 18 existing 311 request categories for microcopy clarity, reading level, and disambiguation.",
      "Rewrote question prompts using plain language principles — average Flesch-Kincaid grade dropped from 10 to 6.",
      "Designed a disambiguation layer for ambiguous requests (e.g., 'pothole vs. street damage') with example photos.",
      "Wrote confirmation and status update messages for 6 request states, optimized for SMS delivery constraints.",
      "Created a UX writing style guide covering voice, tone, and terminology standards for 311 request contexts.",
    ],
    lessonsLearned: [
      "SMS-length constraints (160 characters) forced decisions about what information is actually essential at each status update.",
      "Example photos in disambiguation prompts outperformed text-only disambiguation by 2:1 in a first-click test.",
      "Style guides need a 'do / don't' format per rule — abstract principles don't transfer to new writers without examples.",
    ],
    category: ["UX Writing"],
    tech: ["UX Writing", "Figma", "Plain Language", "First-Click Testing"],
    stage: "Stage 3 — Learn UX Writing",
    image: "/images/ux-writing.svg",
    resourceUrl: "https://311.chicago.gov/",
    featured: true,
  },
  {
    id: "medical-billing-appeal-desk",
    title: "Medical Billing Appeal Desk",
    tagline: "UX writing for a guided Medicare claims appeal interface that removes bureaucratic jargon",
    description:
      "Medicare beneficiaries appealing denied claims face forms dense with acronyms, opaque deadlines, and unexplained steps. This UX writing project redesigns the appeal initiation flow — translating CMS regulatory language into accessible, action-oriented copy.",
    bullets: [
      "Analyzed CMS appeals documentation and existing appeal form language for jargon density and reading level.",
      "Rewrote 14 form field labels, helper text snippets, and error messages across 4 appeal form screens.",
      "Created a deadline explainer component that converts regulatory day-counts to plain calendar dates.",
      "Wrote a 'What happens next' section template for each appeal stage using active voice and named timelines.",
      "Defined a plain language glossary for 22 Medicare terms that must appear in the UI context.",
    ],
    lessonsLearned: [
      "Passive voice in government forms isn't a style preference — it's often legally required. UX writers need to work around it strategically.",
      "Date math is a failure point: users could not translate '60 days from date of denial' into a calendar date without help.",
      "Every jargon term needs a tooltip or inline definition — the glossary alone is not enough for in-flow comprehension.",
    ],
    category: ["UX Writing"],
    tech: ["UX Writing", "Plain Language", "Figma", "Content Strategy"],
    stage: "Stage 3 — Learn UX Writing",
    image: "/images/ux-writing.svg",
    resourceUrl: "https://www.cms.gov/medicare/appeals-grievances/fee-for-service",
    featured: false,
  },
  {
    id: "voice-writing-interviewer",
    title: "Your-Voice Writing Interviewer",
    tagline: "UX research prototype for an AI tool that learns a user's writing style through conversational prompts",
    description:
      "AI writing assistants often impose a generic voice. This UX research project explores how a conversational AI interviewer could extract and encode a user's natural writing style — through targeted prompts, preference choices, and style calibration interactions.",
    bullets: [
      "Conducted 7 generative research interviews to map how users think about and describe their own writing voice.",
      "Identified 5 voice dimensions users could articulate: formality, sentence rhythm, vocabulary range, humor tolerance, and structure preference.",
      "Prototyped 3 interview interaction patterns: direct Q&A, A/B preference selection, and edit-the-AI-output calibration.",
      "Designed a 'voice profile card' output that surfaced the inferred style in human-readable terms.",
      "Ran a comparative usability study: edit-the-output calibration produced the most accurate style capture in the fewest rounds.",
    ],
    lessonsLearned: [
      "Users cannot introspect their writing voice directly — indirect preference tasks and example editing surfaced richer signals.",
      "The voice profile card needed to feel like a mirror, not a label — users rejected profiles that felt reductive or misrepresentative.",
      "Prompt engineering research (how the AI asks questions) is a UX problem as much as a technical one.",
    ],
    category: ["UX Research"],
    tech: ["User Research", "Figma", "Prototyping", "AI UX Patterns"],
    stage: "Stage 3 — Learn UX Writing",
    image: "/images/user-interviews.svg",
    resourceUrl: "https://platform.openai.com/docs/guides/prompt-engineering",
    featured: false,
  },

  /* ─── Stage 4 — Learn Accessibility ────────────────────────────────── */

  {
    id: "parent-teacher-learning-report",
    title: "Parent and Teacher Learning Report",
    tagline: "Accessible report design for a K-8 learning progress tool serving screen-reader and low-vision users",
    description:
      "Learning progress reports sent to parents often fail accessibility standards — low contrast charts, non-descriptive links, and PDF layouts that screen readers cannot parse. This project redesigns the report as an accessible web component meeting WCAG 2.2 AA.",
    bullets: [
      "Audited existing PDF report against WCAG 2.2 success criteria; documented 23 failures across 8 categories.",
      "Redesigned the data visualization system using text alternatives, pattern fills, and ARIA-labelled chart descriptions.",
      "Implemented a focus-order review ensuring keyboard navigation matches the logical reading sequence.",
      "Designed skip-navigation links and landmark regions for the full report structure.",
      "Tested with VoiceOver and NVDA screen readers; iterated on alt text and table header markup across 4 rounds.",
    ],
    lessonsLearned: [
      "WCAG conformance is not a checklist — the same color can pass AA in one context and fail in another based on adjacent colors.",
      "Charts require two layers of accessibility: a visible text summary and a machine-readable data table, not just alt text.",
      "Focus order issues are invisible in Figma and only surfaced during prototype browser testing with keyboard navigation.",
    ],
    category: ["Accessibility"],
    tech: ["Figma", "WCAG 2.2", "ARIA", "VoiceOver", "NVDA", "Accessibility Audit"],
    stage: "Stage 4 — Learn Accessibility",
    image: "/images/usability-testing.svg",
    resourceUrl: "https://www.w3.org/WAI/WCAG22/quickref/",
    featured: true,
  },
  {
    id: "verify-once-benefits-passport",
    title: "Verify-Once Benefits Passport",
    tagline: "Accessible UX design for a cross-agency benefits verification system reducing re-verification burden",
    description:
      "Low-income families applying for multiple benefits programs (Medicaid, SNAP, housing assistance) submit the same identity and income documents repeatedly to different agencies. This design project creates a 'benefits passport' — a verified-once profile reused across programs — with full accessibility compliance.",
    bullets: [
      "Mapped the cross-agency verification landscape using Medicaid eligibility documentation as a base.",
      "Designed the document upload and verification status interface meeting WCAG 2.2 AA at all touch points.",
      "Created accessible error state patterns with inline descriptive messages and focus management after submission.",
      "Designed a consent and permission model allowing beneficiaries to control which agencies can access their passport.",
      "Ran accessibility review with a low-vision tester using 400% zoom and high-contrast mode; resolved 11 issues.",
    ],
    lessonsLearned: [
      "Consent interfaces need to be accessible before functional — a consent screen a user cannot read is not meaningful consent.",
      "400% zoom testing revealed layout breakdowns invisible at standard viewport sizes.",
      "Trust language in government digital services requires specific careful phrasing — 'we will never sell your data' is not enough without specific scope statements.",
    ],
    category: ["Accessibility"],
    tech: ["Figma", "WCAG 2.2", "Accessibility Testing", "High-Contrast Design"],
    stage: "Stage 4 — Learn Accessibility",
    image: "/images/usability-testing.svg",
    resourceUrl: "https://www.medicaid.gov/medicaid/eligibility-policy/medicaid/chip-eligibility-verification-plans",
    featured: false,
  },

  /* ─── Stage 5 — Learn AI Product Design ────────────────────────────── */

  {
    id: "writing-style-test-bench",
    title: "Writing Style Test Bench",
    tagline: "UI design for a prompt evaluation interface letting writers compare AI style outputs side by side",
    description:
      "Prompt engineers and content teams need to compare how different system prompt variations affect writing style output — but existing evaluation tooling is built for engineers, not writers. This UI design creates a writer-facing test bench with controlled comparison and annotation.",
    bullets: [
      "Designed a 2-up and 4-up comparison layout for AI output variants, with synchronized scroll and inline annotation.",
      "Created a prompt variable panel allowing non-technical writers to adjust style parameters without touching raw prompt text.",
      "Defined a rating and tagging system for capturing qualitative output quality signals at scale.",
      "Designed an experiment history and diff view so teams can trace which prompt change caused a quality shift.",
      "Applied OpenAI's evaluation best practices as the informational architecture for the evaluation workflow.",
    ],
    lessonsLearned: [
      "Writers and prompt engineers have different mental models of 'evaluation' — writers think in feel, engineers think in metrics; the UI had to bridge both.",
      "Synchronized scrolling in comparison views sounds obvious but required multiple prototyped interaction states to get right.",
      "Experiment history is the killer feature for iterative prompt engineering — teams lose weeks to un-traced regressions.",
    ],
    category: ["UI Design"],
    tech: ["Figma", "AI UX Patterns", "Data Comparison UI", "Annotation Systems"],
    stage: "Stage 5 — Learn AI Product Design",
    image: "/images/ui-dashboard.svg",
    resourceUrl: "https://platform.openai.com/docs/guides/evals",
    featured: true,
  },
  {
    id: "agent-action-approval-ledger",
    title: "Agent Action Approval Ledger",
    tagline: "Interaction design for a human-in-the-loop approval interface for autonomous AI agent actions",
    description:
      "As AI agents take consequential actions — sending emails, creating records, booking appointments — users need a reliable way to review, approve, and audit agent decisions. This interaction design creates the approval ledger UI informed by Google's People + AI Guidebook.",
    bullets: [
      "Designed a pending-action queue with action type, impact summary, affected entities, and approve/reject controls.",
      "Created a 'show your reasoning' expansion panel where the agent explains why it chose this action.",
      "Designed batch approval patterns for low-stakes repetitive actions and single-action review for high-stakes ones.",
      "Built an audit log timeline with rollback affordances for reversible actions and lock indicators for irreversible ones.",
      "Prototyped a notification system for time-sensitive agent actions requiring approval before an expiry window.",
    ],
    lessonsLearned: [
      "Reversibility must be communicated before the action is approved, not after — users need to know what they're committing to.",
      "Batch approval is a double-edged sword: it scales approvals but erodes deliberate review — the UI needs friction tuned per action type.",
      "Agent reasoning explanations must be specific and grounded — 'I took this action because it matches your preferences' is not enough.",
    ],
    category: ["Interaction Design"],
    tech: ["Figma", "AI UX Patterns", "PAIR Guidebook", "Human-in-the-Loop Design"],
    stage: "Stage 5 — Learn AI Product Design",
    image: "/images/ai-product.svg",
    resourceUrl: "https://pair.withgoogle.com/guidebook-v2/chapters",
    featured: true,
  },
  {
    id: "adaptive-early-reading-tutor",
    title: "Adaptive Early-Reading Tutor",
    tagline: "Figma prototype for a K-2 AI reading tutor that adapts phonics instruction to each child's error patterns",
    description:
      "Early reading interventions are most effective when instruction targets each child's specific phonics gaps. This prototype designs the student-facing UI for an AI tutor that adapts in real time to error patterns, guided by IES foundational-reading research.",
    bullets: [
      "Designed a character-guided lesson interface with animated feedback calibrated for K-2 attention spans.",
      "Created an error-response design system: 3 attempt levels with scaffolded hint patterns, never showing the answer immediately.",
      "Prototyped the adaptive branching logic as an interactive Figma flow with 8 phonics pattern modules.",
      "Designed a parent/teacher view showing progress by phonics skill, flagged error patterns, and recommended at-home activities.",
      "Applied IES foundational-reading practice guide principles to the instructional sequence and feedback timing.",
    ],
    lessonsLearned: [
      "Feedback timing in educational UX is as important as feedback content — instant correction interferes with self-retrieval practice.",
      "Character design affects engagement dramatically in K-2 interfaces; the visual took longer than the interaction design.",
      "Adaptive branching in Figma prototypes quickly becomes unmanageable — a component state matrix helped track all paths.",
    ],
    category: ["Prototyping"],
    tech: ["Figma", "Prototyping", "Educational UX", "Adaptive Systems Design"],
    stage: "Stage 5 — Learn AI Product Design",
    image: "/images/interaction-prototype.svg",
    resourceUrl: "https://ies.ed.gov/ncee/wwc/PracticeGuide/21",
    featured: false,
  },
  {
    id: "workflow-to-eval-studio",
    title: "Workflow-to-Eval Studio",
    tagline: "Design systems work for an evaluation studio that converts business workflows into AI test harnesses",
    description:
      "Teams building AI features need evaluation pipelines, but most eval tooling assumes engineering context. This design systems project builds the component library for a no-code eval studio — where domain experts can convert their existing workflow steps into measurable AI test cases.",
    bullets: [
      "Defined the token system: semantic color tokens, spacing scale, and typography ramp in Figma variables.",
      "Built 40+ components covering form inputs, pipeline node cards, metric result tiles, and diff comparison views.",
      "Documented each component in Storybook-style annotation frames with usage guidelines, states, and accessibility notes.",
      "Created a workflow canvas component system with connector lines, grouping, and node-type variants.",
      "Established a contribution model and versioning convention for the team to extend the library.",
    ],
    lessonsLearned: [
      "Token naming conventions are the hardest part of a design system — semantic names age better than role-specific ones.",
      "Component documentation is only useful if it lives where designers work — in-file annotation frames beat external wikis.",
      "Versioning design systems requires the same discipline as versioning code — breaking changes need a migration guide.",
    ],
    category: ["Design Systems"],
    tech: ["Figma", "Figma Variables", "Design Tokens", "Component Documentation", "Storybook"],
    stage: "Stage 5 — Learn AI Product Design",
    image: "/images/design-system.svg",
    resourceUrl: "https://platform.openai.com/docs/guides/evals",
    featured: false,
  },
  {
    id: "factory-quality-triage",
    title: "Factory Quality Triage",
    tagline: "UI design for a smart manufacturing quality inspection interface surfacing AI defect detections",
    description:
      "Smart manufacturing AI systems detect defects on production lines — but surface findings in raw data dashboards that floor engineers struggle to act on. This UI design translates AI quality detections into a prioritized triage interface informed by NIST's smart manufacturing test-bed research.",
    bullets: [
      "Designed a defect card system with severity level, production line source, detection confidence, and suggested disposition.",
      "Created a floor-map view overlaying defect hotspots on a visual plant layout for spatial triage.",
      "Designed a disposition workflow: accept, quarantine, or escalate — with required notes for escalation decisions.",
      "Built a shift summary view aggregating defect rates, false-positive rates, and disposition outcomes per shift.",
      "Applied NIST smart manufacturing interface patterns for data density and industrial display legibility.",
    ],
    lessonsLearned: [
      "Industrial UIs need to work in high-ambient-light environments — standard dark themes become unreadable on a factory floor.",
      "Defect confidence scores require calibration UI — users needed to see historical accuracy before trusting the AI's confidence numbers.",
      "Shift handoff is a critical interaction moment; the shift summary had to surface everything the incoming engineer needed in the first 60 seconds.",
    ],
    category: ["UI Design"],
    tech: ["Figma", "Data Visualization", "Industrial UX", "AI UX Patterns"],
    stage: "Stage 5 — Learn AI Product Design",
    image: "/images/ui-dashboard.svg",
    resourceUrl: "https://www.nist.gov/laboratories/tools-instruments/smart-manufacturing-systems-sms-test-bed",
    featured: false,
  },
  {
    id: "onprem-ai-deployment-console",
    title: "On-Prem AI Deployment Console",
    tagline: "AI product design for a console managing private LLM deployments under NIST AI RMF governance",
    description:
      "Enterprises deploying AI on-premises need governance dashboards that surface model risk, usage audit trails, and policy compliance — not just uptime metrics. This AI product design creates the console UI aligned with NIST's AI Risk Management Framework.",
    bullets: [
      "Mapped the NIST AI RMF's four core functions (Govern, Map, Measure, Manage) to dashboard views and workflows.",
      "Designed a model registry with risk classification, impact category, and deployment approval status per model.",
      "Created an audit log interface with filterable event types, actor attribution, and policy citation links.",
      "Designed policy violation alerts with severity levels, affected model, impacted user population, and remediation steps.",
      "Prototyped an approvals workflow for new model deployments requiring multi-stakeholder sign-off.",
    ],
    lessonsLearned: [
      "AI governance UX requires translating framework language into concrete, actionable UI states — 'measure' means nothing without 'measure what, by when, for whom'.",
      "Multi-stakeholder approval workflows need asynchronous notification design — not everyone is in the product when decisions are needed.",
      "Risk classification UI must be explainable to non-technical executives — the same information needs two presentation layers.",
    ],
    category: ["AI Product Design"],
    tech: ["Figma", "AI UX Patterns", "NIST AI RMF", "Governance UX", "Prototyping"],
    stage: "Stage 5 — Learn AI Product Design",
    image: "/images/ai-product.svg",
    resourceUrl: "https://www.nist.gov/itl/ai-risk-management-framework",
    featured: false,
  },

  /* ─── Stage 6 — Design-System Capstone ─────────────────────────────── */

  {
    id: "trust-patterns-private-ai",
    title: "Trust Patterns for Private AI",
    tagline: "Design systems capstone: a reusable component library for transparency and trust in private AI products",
    description:
      "Every AI product team rebuilds the same trust patterns from scratch — consent dialogs, uncertainty indicators, audit trails, explanation panels, and confidence disclosures. This capstone design system documents and packages these as a reusable Figma library with full Storybook documentation.",
    bullets: [
      "Catalogued 24 recurring trust UI patterns across 15 AI products through competitive analysis and pattern mining.",
      "Built the component library in Figma using variables for theming, component properties for state variants, and nested auto-layout.",
      "Defined the semantic token set covering trust-specific color semantics: uncertainty, risk, verification, and confidence.",
      "Documented every component with usage intent, accessibility requirements, anti-patterns, and real-world examples.",
      "Published Storybook documentation with interactive component stories, variant tables, and do/don't guidelines.",
      "Defined a contribution workflow and design review checklist for adding new patterns to the library.",
    ],
    lessonsLearned: [
      "Pattern libraries for AI trust need opinion — a 'neutral' confidence indicator ends up being used wrong; prescriptive usage guidance prevents misuse.",
      "Storybook and Figma need to stay in sync; a documentation drift tracking convention (changelog + last-reviewed date) is essential.",
      "The most valuable deliverable was the pattern taxonomy itself — teams used it to audit their own products against, before even using the components.",
    ],
    category: ["Design Systems"],
    tech: ["Figma", "Figma Variables", "Storybook", "Design Tokens", "Component Architecture", "AI UX Patterns"],
    stage: "Stage 6 — Design-System Capstone",
    image: "/images/design-system.svg",
    resourceUrl: "https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma",
    featured: true,
  },
];
