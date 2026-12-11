# Project planning
Problem: manual collection requests lack visibility and coordination. Solution: role-based web portal for submission, assignment and completion. Objectives: transparent status, structured records, basic analytics. Scope: software only. Nonfunctional goals: responsive layout, access control, validation and maintainability.
## Architecture / data flow
```mermaid
flowchart LR
 Citizen --> React
 Staff --> React
 Admin --> React
 React -->|REST JWT| Express
 Express --> Mongoose --> MongoDB
```
## Data model
```mermaid
erDiagram
 USER ||--o{ RECORD : owns
 USER o|--o{ RECORD : assigned
 USER { string email string role string ward }
 RECORD { string kind string status string category number quantity }
```
## Workflow
Pending → Approved → Assigned → In Progress → Collected → Completed. Pending can be rejected or cancelled. Approved can be cancelled. Citizen submits; admin approves and assigns; staff collects; admin verifies completion.
## Prototype layout
Sidebar navigation | header with profile/theme | KPI cards | charts | searchable records and forms. Mobile uses horizontal navigation.
## Manual test plan (not executed)
Register citizen: role citizen. Wrong password: 401. Citizen calls users API: 403. Admin creates staff: staff account. Staff cannot read another staff member's tasks. Invalid transition: 400. Completed record updates points. CSV export downloads filtered rows. Refresh persists MongoDB records. Run npm test for priority and forecast tests.
