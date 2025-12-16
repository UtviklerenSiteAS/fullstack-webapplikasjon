import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blank Next App",
  description: "Minimal blank Next.js page",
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

