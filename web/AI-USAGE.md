# AI Usage � Web Engineering Lab 07

AI tools were used for guidance and assistance during development.

## Assistance Used
- Understanding Next.js App Router and Server Components.
- Creating shared layouts and navigation using Next.js Link.
- Implementing Client Components with React useState.
- Reading office-hour data from a JSON file.
- Creating feedback forms using Next.js Server Actions.
- Saving feedback to a JSON file.
- Troubleshooting errors and testing the application.

## Developer Work
- Created and organized the project files.
- Ran commands and tested the application locally.
- Verified office-hour booking buttons.
- Tested feedback form submission and JSON persistence.
- Reviewed and applied suggested code changes.

## Tools
- ChatGPT
- Next.js
- React
- TypeScript
- Visual Studio Code
- PowerShell

---

# AI Usage – Web Engineering Lab 08

## Assistance Used

ChatGPT was used for guidance and code generation during Lab 08.

The assistance included:

- Designing the feedback JSON API.
- Creating the GET and POST Route Handler.
- Implementing offset pagination.
- Implementing cursor pagination.
- Adding request validation and HTTP error responses.
- Implementing Idempotency-Key handling.
- Improving feedback storage with serialized writes.
- Preparing API-NOTES.md documentation.

## Developer Review

The generated implementation was reviewed to understand:

- HTTP methods and status codes.
- JSON request and response structures.
- Query parameter validation.
- Feedback field validation.
- Idempotent request handling.
- Pagination behavior.
- Limitations of process-local storage.

The API will be tested using curl and the application will be checked using npm commands.

## Rejected Approaches

- A separate feedback data file was not selected because the existing Lab 7 storage can be reused.
- A database was not introduced because database integration is planned for the next lab.
- A process-local Map was selected for idempotency because it is acceptable for this exercise, despite its persistence and multi-instance limitations.

## Tools Used

- ChatGPT
- Next.js 16
- React 19
- TypeScript
- Node.js
- Visual Studio Code
- PowerShell
- Git and GitHub
- Chrome DevTools / curl

---

# AI Usage – Web Engineering Lab 10

## Assistance Used

ChatGPT was used for guidance and assistance during the implementation of authentication features.

The assistance included:

- Creating users and sessions tables using Drizzle ORM.
- Generating and applying database migrations.
- Hashing passwords securely using Node.js scrypt.
- Verifying passwords using timing-safe comparison.
- Creating the user registration page and Server Action.
- Implementing login functionality.
- Creating secure database-backed sessions.
- Protecting the account page from unauthorized access.
- Implementing logout and session deletion.
- Configuring HTTP-only, Secure, and SameSite cookies.
- Understanding the difference between sessions and JWT.
- Testing JWT signatures and expiration.
- Documenting OAuth, OpenID Connect, and passkeys.

## Developer Review

The implementation was reviewed and tested to understand:

- Password hashing and salting.
- Password verification.
- User registration and login.
- Database-backed session management.
- Protected routes and redirects.
- Cookie security settings.
- Logout and session invalidation.
- JWT payloads, signatures, and expiration.
- OAuth, OIDC, and passkey concepts.

## Testing Performed

- Verified TypeScript using `npx tsc --noEmit`.
- Tested user registration with a dummy account.
- Tested login with correct credentials.
- Tested account protection in a private browser window.
- Tested logout functionality.
- Inspected session cookies using Chrome DevTools.
- Checked that JavaScript could not read the HttpOnly session cookie.
- Ran the JWT test script and checked forged and expired tokens.

## Tools Used

- ChatGPT
- Next.js 16
- React 19
- TypeScript
- Node.js
- Drizzle ORM
- PGlite
- Visual Studio Code
- PowerShell
- Git and GitHub
- Chrome DevTools

---

# AI Usage - Web Engineering Lab 11

## Assistance Used

ChatGPT was used for guidance during the implementation of security features.

The assistance included:

- Adding user roles and booking ownership.
- Implementing IDOR protection.
- Creating role-based access control.
- Protecting instructor-only routes and actions.
- Understanding Cross-Site Scripting (XSS).
- Using safe React rendering for feedback.
- Configuring a Trusted Types Report-Only security header.
- Creating a LivePreview component.
- Replacing unsafe innerHTML with textContent.
- Preparing security documentation.

## Developer Review

The implementation was reviewed to understand:

- Database ownership and foreign keys.
- Authentication and authorization.
- Student and instructor permissions.
- IDOR vulnerabilities.
- XSS prevention.
- Content Security Policy.
- Trusted Types and safe DOM manipulation.

## Testing Performed

- Tested student access to their own booking.
- Tested access to another student's booking.
- Tested student restrictions on the instructor dashboard.
- Tested instructor dashboard access.
- Reviewed the Trusted Types configuration.

## Tools Used

- ChatGPT
- Next.js 16
- React 19
- TypeScript
- Drizzle ORM
- PGlite
- Visual Studio Code
- PowerShell
- Git and GitHub
- Chrome DevTools

---

# AI Usage - Web Engineering Lab 12

## Assistance Used

ChatGPT was used for guidance and assistance during SQL Injection and Server-Side Request Forgery (SSRF) implementation.

The assistance included:

- Understanding SQL injection vulnerabilities.
- Understanding how unsafe SQL string construction can expose database information.
- Implementing parameterised queries using Drizzle ORM and ilike().
- Creating a room search page.
- Understanding Server-Side Request Forgery (SSRF).
- Creating an internal service for demonstrating SSRF.
- Implementing an HTTPS-only URL allowlist.
- Using exact hostname validation.
- Disabling automatic redirects.
- Adding a 3-second request timeout.
- Preparing SECURITY-NOTES.md.

## Developer Review

The implementation was reviewed to understand:

- Trust boundaries and untrusted user input.
- SQL injection and parameterised queries.
- Database security.
- SSRF vulnerabilities.
- Internal service access.
- URL validation and hostname allowlisting.
- Redirect handling and request timeouts.

## Testing Performed

- Verified the room search implementation.
- Demonstrated SSRF using the local internal service.
- Verified that https://example.com was allowed.
- Verified that the localhost internal service was blocked.
- Reviewed the TypeScript implementation.

## Tools Used

- ChatGPT
- Next.js 16
- React 19
- TypeScript
- Drizzle ORM
- PGlite
- Node.js
- Visual Studio Code
- PowerShell
- Git and GitHub
- Chrome

