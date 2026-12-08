# Merit Foundry — Eclipse Starter Project

A responsive EdTech/Learning Management System starter built for development in Eclipse IDE.

## Current phase

The project is intentionally frontend-first. The pages are static UI previews and do not yet authenticate users, accept payments, save enrollments, or protect course content. Those features will be implemented in the Spring Boot backend phase.

## Technology

- Java 21
- Spring Boot 3.5.7
- Maven
- HTML5, CSS3, JavaScript
- PostgreSQL planned for backend phase
- Razorpay planned for payment phase

No Python is used or required.

## Import into Eclipse

1. Extract `Merit-Foundry-Eclipse-Starter.zip`.
2. Open Eclipse.
3. Select **File → Import**.
4. Choose **Maven → Existing Maven Projects**.
5. Browse to the extracted `Merit-Foundry-Eclipse-Starter` folder.
6. Select the project and click **Finish**.
7. Wait for Maven dependencies to download.
8. Right-click `MeritFoundryApplication.java`.
9. Select **Run As → Java Application** or **Spring Boot App**.

Open: http://localhost:8080

If Eclipse does not show Spring Boot App, Java Application works because the main class starts Spring Boot.

## Frontend pages

- `/` or `/index.html` — homepage
- `/courses.html` — course catalog
- `/login.html` — login UI preview
- `/register.html` — registration UI preview
- `/student-dashboard.html` — student dashboard preview
- `/admin-dashboard.html` — admin dashboard preview

## Logo assets

The two logo files in `src/main/resources/static/images/` are the exact logo images supplied by the project owner. No substitute logos are included.

- `mf-logo-horizontal.webp` — horizontal logo
- `mf-logo-emblem.webp` — circular emblem

## Backend starter

- `MeritFoundryApplication.java` — Spring Boot entry point
- `HealthController.java` — temporary health-check API at `/api/health`

The backend currently includes only the web and validation foundations. Database, authentication, authorization, enrollment, assessments, storage and Razorpay dependencies will be added in their respective implementation phases.

## Important development notes

- Course cards and metrics are sample UI content.
- Login and registration forms are not connected to authentication yet.
- Do not use real student data or accept real payments in this preview.
- Do not commit secrets, passwords, API keys or production credentials to Git.
