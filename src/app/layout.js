import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Srijan Kumar | Software Developer & Problem Solver",
  description:
    "Portfolio of Srijan Kumar — B.Tech CSE student passionate about DSA, Web Development, and AI. Explore projects, skills, and achievements.",
  keywords: [
    "Srijan Kumar",
    "Software Developer",
    "Portfolio",
    "Web Developer",
    "B.Tech CSE",
    "Full Stack Developer",
  ],
  authors: [{ name: "Srijan Kumar" }],
  openGraph: {
    title: "Srijan Kumar | Software Developer & Problem Solver",
    description:
      "Portfolio of Srijan Kumar — B.Tech CSE student passionate about DSA, Web Development, and AI.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-dark-900 text-foreground">{children}</body>
    </html>
  );
}
