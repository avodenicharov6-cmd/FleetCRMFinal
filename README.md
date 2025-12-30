
# Onshore CRM - Yacht Management Ecosystem

## Project Specter & Scope

**Onshore CRM** is a comprehensive, dual-interface management platform designed specifically for the luxury yachting industry. It bridges the operational gap between the **Onshore Support Office** (Management Companies, Family Offices) and the **Onboard Crew** (Captains, Engineers, Deck/Interior teams).

The system addresses the unique challenges of intermittent connectivity at sea, strict safety compliance requirements, and the complex logistical needs of high-value asset management.

## Core Architecture

The application is built with a **Dual-View Architecture**:

### 1. Onshore View (Office Mode)
*Target Audience: Yacht Managers, DPA (Designated Person Ashore), HR, Finance.*

Designed for high-level fleet oversight and complex administrative workflows.
*   **Fleet Dashboard:** Real-time telemetry, 3D vessel status visualization, and financial KPIs.
*   **Departmental Workflows:** Specialized Kanban boards for HR, Crewing, Finance, and Technical departments.
*   **Employee Directory:** Centralized crew database with certification tracking and status monitoring.
*   **Executive Reporting:** Financial analytics (Revenue vs. Expenses) and operational efficiency reports.

### 2. Onboard View (Vessel Mode)
*Target Audience: Captains, Chief Engineers, Crew.*

Designed for touch-friendly, high-contrast, safety-critical operations, optimized for low-bandwidth environments.
*   **Bridge Dashboard:** Immediate visibility of vessel status, readiness indicators, and connection health.
*   **Safety & Alarms:** Critical alarm monitoring and active Permit-to-Work tracking.
*   **Watchkeeping:** Digital logbook (Deck & Engine) with handover functionality.
*   **Maintenance Rounds:** Interactive checklists for routine inspections (e.g., Engine Room Rounds) with defect flagging.
*   **Incident Reporting:** Rapid data entry for safety observations and near-misses.

## Key Features & Functionalities

*   **Intelligent Automation (Gemini AI):** A context-aware AI assistant that helps crew find Standard Operating Procedures (SOPs), draft charter emails, or summarize complex maintenance reports.
*   **Role-Based Access:** Distinct views and permissions for onshore vs. onboard users.
*   **Safety First UI:** The onboard interface prioritizes readability and access to critical safety information (Alarms, Permits) over administrative tasks.
*   **Integrated Workflows:** Seamless transition of data. A defect flagged onboard immediately becomes a maintenance ticket in the onshore technical department's queue.

## Tech Stack

*   **Frontend:** React 19, TypeScript, Tailwind CSS.
*   **UI Components:** Custom "Glassmorphic" components for Onshore, High-contrast Slate/Dark components for Onboard.
*   **AI Integration:** Google Gemini 1.5 Flash via `@google/genai`.
*   **Visualization:** Recharts for analytics, Custom CSS 3D transforms for fleet visualization.
*   **Icons:** Lucide React.
