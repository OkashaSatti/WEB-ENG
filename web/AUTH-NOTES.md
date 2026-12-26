
# Lab 10 – Authentication Notes

## Task 5: Session vs JWT

| Question | Session | JWT |
|---|---|---|
| Where are user details kept? | In the database, linked through a session ID. | Inside the signed token payload. |
| Is the database checked on every request? | Yes, in our implementation. | Not necessarily. The server verifies the signature and expiry. |
| Can the server log a user out immediately? | Yes, by deleting the session record. | It is harder with stateless JWTs unless a denylist or revocation system is used. |
| What can someone read from the ticket? | The random session token does not reveal user details. | The payload can be decoded and read, but its signature prevents undetected changes. |

## Task 6: OAuth, OIDC and Passkeys

### a) Does our application see the Google password?

No. Google handles the user's password. Our application receives identity information through OpenID Connect (OIDC).

### b) What is the ID token for?

An ID token communicates the authenticated user's identity to the application.

### c) What does the state parameter protect against?

The state parameter helps protect against Cross-Site Request Forgery (CSRF) by connecting the login request with its callback.

### d) Why is a passkey difficult to steal using a fake website?

The private key stays on the user's device. WebAuthn also connects the credential to the legitimate website's origin, making passkeys resistant to phishing.
