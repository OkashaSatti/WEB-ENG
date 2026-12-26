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
