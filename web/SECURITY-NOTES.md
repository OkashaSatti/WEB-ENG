# Security Notes - Web Engineering Lab 11

## 1. Database Security
- Added a role column to users with student as the default role.
- Added userId to bookings as a foreign key.
- Added student and instructor test accounts.
- Used password hashing for account credentials.

## 2. IDOR Protection
- Protected individual booking pages using the logged-in user's ID.
- Users can only access their own bookings.
- Unauthorized booking access returns a 404 response.

## 3. Role-Based Access Control (RBAC)
- Created requireUser to protect authenticated pages.
- Created requireInstructor to restrict instructor-only pages.
- Protected the instructor dashboard and booking cancellation action.
- Students cannot access instructor functionality.

## 4. Cross-Site Scripting (XSS)
- Reviewed the risk of rendering untrusted feedback as HTML.
- Used React's normal text rendering to display feedback safely.
- Avoided dangerouslySetInnerHTML in the final implementation.

## 5. Trusted Types
- Added Content-Security-Policy-Report-Only header.
- Enabled the require-trusted-types-for 'script' directive.
- Created a LivePreview component to demonstrate DOM injection risk.
- Replaced unsafe innerHTML with textContent.

## 6. Security Testing
- Tested student booking ownership.
- Tested that a student cannot access the instructor dashboard.
- Verified instructor access to the instructor dashboard.
- TypeScript and production build checks are pending.

## Conclusion
Lab 11 introduced database ownership checks, role-based access control,
XSS prevention, and Trusted Types security concepts.

# Lab 12 - Security Notes
## SQL Injection and Server-Side Request Forgery

### (a) Why did a single quote break the unsafe search but not the safe one?
In the unsafe query, the quote ended the SQL string early and caused a SQL error. In the safe query, user input is treated only as text, so it cannot change the SQL command.

### (b) Why is removing quotes a poor fix?
Removing quotes is not a reliable solution because attackers can use other characters and techniques. Parameterised queries are safer because they separate SQL commands from user input.

### (c) What can the server reach that the attacker's browser cannot?
The server may access internal services, private network resources, localhost addresses and administrative systems that are not directly accessible from the attacker's browser.

### (d) Why use redirect: "manual" and an exact hostname match?
Manual redirects prevent an allowed website from redirecting the server to an internal or malicious address. Exact hostname matching ensures that only approved domains are accepted.
