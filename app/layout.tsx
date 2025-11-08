import './globals.css';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bharat Life Care - Social Media Manager AI',
  description: 'Plan, generate, and schedule content end-to-end',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-white/10 sticky top-0 z-40 backdrop-blur bg-black/30">
          <div className="container flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-brand to-cyan-400" />
              <div>
                <div className="text-lg font-semibold">Bharat Life Care</div>
                <div className="text-xs text-gray-400">Social Media Manager AI</div>
              </div>
            </Link>
            <nav className="flex gap-4 text-sm">
              <Link className="hover:text-white text-gray-300" href="/generator">Generator</Link>
              <Link className="hover:text-white text-gray-300" href="/scheduler">Scheduler</Link>
              <Link className="hover:text-white text-gray-300" href="/assets">Assets</Link>
              <Link className="hover:text-white text-gray-300" href="/settings">Settings</Link>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="container py-10 text-xs text-gray-400">
          ? {new Date().getFullYear()} Bharat Life Care. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
