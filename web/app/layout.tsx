
import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web Engineering Lab 10",
  description: "Office Hours, Feedback and Authentication",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <header>
          <h1>Web Engineering Lab</h1>

          <nav aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/office-hours">Office Hours</Link>
            <Link href="/feedback">Send Feedback</Link>
            <Link href="/register">Register</Link>
            <Link href="/login">Log In</Link>
            <Link href="/account">My Account</Link>
          </nav>
        </header>

        <main id="main-content">{children}</main>

        <footer>
          <p>Web Engineering Lab 10</p>
        </footer>
      </body>
    </html>
  );
}
