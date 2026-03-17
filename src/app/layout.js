import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "EduWatch — Learn by Grade",
  description:
    "A free, simple educational video platform organized by grade level. Watch curated YouTube lessons for grades 6 through 10.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* ─── Header / Navbar ─── */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#13111c]/80 border-b border-white/5">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-white hover:text-primary-light transition-colors"
            >
              📚 EduWatch
            </Link>
          </nav>
        </header>

        {/* ─── Main Content ─── */}
        <main className="mx-auto max-w-5xl px-5 py-8">{children}</main>

        {/* ─── Footer ─── */}
        <footer className="border-t border-white/5 mt-16">
          <div className="mx-auto max-w-5xl px-5 py-6 text-center text-sm text-muted">
            © {new Date().getFullYear()} EduWatch · Built for learners
            everywhere.
          </div>
        </footer>
      </body>
    </html>
  );
}
