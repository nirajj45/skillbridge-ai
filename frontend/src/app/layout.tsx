import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StudentProvider } from "@/context/StudentContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SkillBridge AI — Education & Career Intelligence Platform",
  description: "AI-Powered Resume Intelligence, Personalized Learning Roadmap, Student Academic Performance Predictor, and Mock Interview Studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StudentProvider>{children}</StudentProvider>
      </body>
    </html>
  );
}
