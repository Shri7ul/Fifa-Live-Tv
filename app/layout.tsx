import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pulse IPTV",
  description: "Premium IPTV live television platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
