# SecureFlow — Cloud Security & Privacy Assurance

![SecureFlow dashboard preview](public/preview.png)

**[View the live demonstration](https://parisash.github.io/secureflow-cloud-assurance/)**

SecureFlow is an interactive React and TypeScript product concept that translates cloud-security findings into accountable remediation and audit-ready evidence workflows.

> **Portfolio disclosure:** This is a sanitised representative concept. All organisations, findings, resources and metrics are fictional.

## Product problem

Security findings often live across technical scanners, tickets, spreadsheets and audit folders. That fragmentation makes it difficult for engineers, governance teams and leaders to answer three basic questions:

1. What requires attention now?
2. Who owns the next action?
3. Is the evidence ready for assurance review?

SecureFlow brings those answers into one focused workspace.

## Interactive demonstration

- Search findings by control, AWS resource, service or owner.
- Filter the action centre by severity and remediation status.
- Open a finding to review business impact, recommended action and evidence.
- Reassign ownership and update remediation status.
- Generate a fictional audit-evidence pack.
- Export the filtered findings as CSV.
- Synchronise findings and receive clear system feedback.
- Navigate through a responsive mobile menu.

## Front-end and UX highlights

- Responsive desktop, tablet and mobile layouts.
- Clear visual hierarchy for data-dense enterprise workflows.
- Status information is communicated with text and colour.
- Keyboard-visible focus states and a skip link.
- Escape-key support for dialogs and drawers.
- Screen-reader summary table for the visual trend chart.
- Reduced-motion support.
- Australian English labels and date presentation.
- Fictional-data disclosure visible in the interface and export.

## Stack

React · TypeScript · Vite · CSS design system · SVG visualisation · GitHub Actions

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## UX rationale

### Translate technical risk into action

The design keeps the technical service and resource visible while making severity, owner, SLA and evidence status immediately scannable.

### Support more than one audience

Executive metrics provide a high-level assurance view, while the finding drawer supports operational remediation decisions.

### Make one journey complete

A user can search for a finding, inspect the risk, change the accountable owner, update the status and receive confirmation that the audit trail was updated.

### Design for trust

The interface clearly identifies fictional data, presents traceability language and avoids claiming formal compliance or production use.

## Proposed validation plan

The next product-design stage would include task-based usability sessions with cloud engineers, security analysts and governance professionals. Suggested measures:

- Time to locate the highest-priority finding
- Successful owner assignment rate
- Successful evidence-pack generation rate
- Errors and points of hesitation
- User confidence after completing the workflow

## Portfolio description

Designed and implemented a responsive cloud-assurance dashboard that converts AWS-style security findings into prioritised remediation and evidence workflows. The React and TypeScript interface demonstrates enterprise information architecture, accessible status communication, interactive filtering, accountable ownership and privacy-conscious product design.
