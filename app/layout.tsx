import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Casablanca Weather",
  description: "Live weather for Casablanca, Morocco",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
