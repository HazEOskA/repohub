import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "RepoHub — Evidence-Based Repository Command Center",
  description:
    "Local-first control desk for repository status, proof, blockers, and next actions. v0.1 runs on mock data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="control-room-bg min-h-screen">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
