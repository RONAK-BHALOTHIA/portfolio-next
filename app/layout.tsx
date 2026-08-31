
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Portfolio Next",
  description: "My Portfolio Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        <nav className="bg-blue-600 text-white p-4">
          <div className="max-w-6xl mx-auto flex gap-6">
            <Link href="/" className="hover:underline">
              Home
            </Link>

            <Link href="/about" className="hover:underline">
              About
            </Link>

            <Link href="/projects" className="hover:underline">
              Projects
            </Link>

            <Link href="/contact" className="hover:underline">
              Contact
            </Link>

            <Link href="/health" className="hover:underline">
              Health
            </Link>
          </div>
        </nav>

        <main>{children}</main>
      </body>
    </html>
  );
}