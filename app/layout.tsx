import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "McQuilter Recipes — Diabetic-Friendly, High-Protein Recipes",
  description:
    "244 diabetic-friendly, high-protein, lower-sugar recipes from McQuilter: 6 protein cheesecakes, paleo / keto mains, and French, Italian, Indian, Russian, Mexican, Japanese, Chinese, Thai, Korean, Vietnamese, and Mediterranean dishes, plus 52 weekly meal plans.",
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to recipes</a>
        <header className="site">
          <Link className="brand" href="/">McQuilter Recipes</Link>
          <nav aria-label="Main">
            <Link href="/">All recipes</Link>
            <Link href="/shopping-list/">One week shopping list</Link>
            <Link href="/weekly-plans/">52 weekly plans</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer>
          244 recipes · 52 weekly meal plans · Nutrition figures are estimates, not medical advice.
          <br />
          McQuilter Recipes is a static site — no account, no tracking, no server.
        </footer>
      </body>
    </html>
  );
}
