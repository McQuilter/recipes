import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Inter } from "next/font/google";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "McQuilter Recipes — Diabetic-Friendly, High-Protein Recipes",
  description:
    "244 diabetic-friendly, high-protein, lower-sugar recipes from McQuilter: 6 protein cheesecakes, paleo / keto mains, and French, Italian, Indian, Russian, Mexican, Japanese, Chinese, Thai, Korean, Vietnamese, and Mediterranean dishes, plus 52 weekly meal plans.",
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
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
          <div className="quilt-strip" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => <span key={i} />)}
          </div>
          <p className="footer-brand">McQuilter Recipes</p>
          <p>
            <Link href="/">All recipes</Link> · <Link href="/shopping-list/">One week shopping list</Link> · <Link href="/weekly-plans/">52 weekly plans</Link>
          </p>
          <p>244 recipes · 52 weekly meal plans · Nutrition figures are estimates, not medical advice.<br />A static site — no account, no tracking, no server.</p>
        </footer>
      </body>
    </html>
  );
}
