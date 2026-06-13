import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Abdulrahman Gamal | Full Stack Software Engineer",
  description:
    "Portfolio of Abdulrahman Gamal, a Full Stack Software Engineer building responsive web applications using React.js, Next.js, Django, REST APIs, and modern web technologies.",
  keywords: [
    "Abdulrahman Gamal",
    "Full Stack Software Engineer",
    "React Developer",
    "Next.js Developer",
    "Django Developer",
    "Portfolio",
  ],
  authors: [{ name: "Abdulrahman Gamal" }],
  creator: "Abdulrahman Gamal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}