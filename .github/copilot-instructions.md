# CloudDesk Repository Guidance

## Repository state

CloudDesk is an early-stage MERN IT support and incident management project. The repository currently contains only `README.md`; there is no application source, package manifest, test suite, lint configuration, or CI workflow yet.

Treat planned features in `README.md` as the project scope, not as implemented behavior. Do not report build, test, or lint commands as available until the corresponding project files and scripts exist.

## Planned architecture

The intended stack is MongoDB, Express.js, React.js, and Node.js.

The project is designed around IT support tickets and incidents. Planned core areas include:
- Role-based authentication
- Ticket creation and assignment
- Priority and status tracking
- Ticket comments and updates
- Dashboard analytics

Keep the REST API and React UI responsibilities separate when implementation begins. Persist domain data in MongoDB through the Express/Node backend rather than coupling React components to database access.

## Setup and verification

No build, test, lint, or start commands exist in the current repository.

When scaffolding the MERN application, inspect the package manifests and scripts at the time of implementation and document or use the repository's own commands. Do not assume package-manager or framework conventions until they are present.

## Key conventions

- README feature names are the canonical product terminology: IT support tickets, incidents, role-based authentication, assignments, priority, status, comments and updates, and dashboard analytics.
- Add implementation under conventional MERN boundaries, such as separate client/server areas, only when the project structure explicitly introduces them.
- Keep configuration and secrets out of source control.
