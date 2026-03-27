import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saltwater Cycles | Rainbow Harbor Water Bike Rides",
  description: "Premium Schiller water bike rides from Dock 8 in Rainbow Harbor, Long Beach.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
