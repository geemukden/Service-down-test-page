import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Service unavailable",
  description: "Service unavailable. Please come back later.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
