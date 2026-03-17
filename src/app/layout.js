import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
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
  title: "Teen Багш — Ангиараа суралц",
  description:
    "6-аас 10-р ангийн сурагчдад зориулсан үнэ төлбөргүй, боловсролын видео платформ.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* ─── Header / Navbar ─── */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#13111c]/80 border-b border-white/5">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
            <Link
              href="/"
              className="flex items-center gap-3 text-xl font-bold tracking-tight text-white hover:text-primary-light transition-colors"
            >
              <Image
                src="/logo.png"
                alt="Teen Багш Logo"
                width={32}
                height={32}
                className="rounded-lg"
              />
              <span>Teen Багш</span>
            </Link>
          </nav>
        </header>

        {/* ─── Main Content ─── */}
        <main className="mx-auto max-w-5xl px-5 py-8">{children}</main>

        {/* ─── Footer ─── */}
        <footer className="border-t border-white/5 mt-16">
          <div className="mx-auto max-w-5xl px-5 py-8 flex flex-col items-center gap-4 text-center">
            <Image
              src="/logo.png"
              alt="Teen Багш Logo"
              width={40}
              height={40}
              className="rounded-xl grayscale opacity-50"
            />
            <div className="text-sm text-muted">
              © {new Date().getFullYear()} Teen Багш · Суралцагчдад зориулав.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
