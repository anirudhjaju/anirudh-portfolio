import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Anirudh Jaju | Machine Learning Engineer & Data Scientist",
  description:
    "Portfolio of Anirudh Jaju — Machine Learning Engineer and Data Science professional with 3+ years of experience in AI/ML, Python, TensorFlow, Databricks, and Generative AI.",
  keywords: [
    "Machine Learning",
    "Data Science",
    "Python",
    "AI",
    "Anirudh Jaju",
    "Freelancer",
    "Hyderabad",
  ],
  authors: [{ name: "Anirudh Jaju" }],
  openGraph: {
    title: "Anirudh Jaju | ML Engineer & Data Scientist",
    description:
      "Machine Learning and Data Science professional available for freelance projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#0b0f14] font-sans text-zinc-300 antialiased">
        {children}
      </body>
    </html>
  );
}
