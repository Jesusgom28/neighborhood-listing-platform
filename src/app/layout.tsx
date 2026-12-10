
import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Neighborhood Listing Platform",
  description:
    "Explore approved property listings and local community sponsors.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-gray-200 bg-white text-gray-900">
          <nav
            aria-label="Main navigation"
            className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4"
          >
            <Link href="/" className="text-lg font-bold">
              Neighborhood Listings
            </Link>

            <div className="flex flex-wrap items-center gap-5">
              <Link href="/" className="hover:underline">
                Home
              </Link>

              <Link href="/login" className="hover:underline">
                Sign in
              </Link>

              <Link
                href="/realtor-dashboard"
                className="rounded-md bg-blue-700 px-4 py-2 text-white"
              >
                Realtor Dashboard
              </Link>
            </div>
          </nav>
        </header>

        {children}

        <footer className="mt-auto border-t border-gray-200 p-6 text-center text-sm">
          Neighborhood Listing Platform | CIS 3610
        </footer>
      </body>
    </html>
  );
}
