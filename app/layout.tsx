import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: "ForestLens AI",
  description: "Forest-cover alert triage and investigation",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body><Suspense fallback={null}><AppShell>{children}</AppShell></Suspense></body>
    </html>
  );
}
