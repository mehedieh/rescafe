import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REScafe | Restaurant POS Ecosystem",
  description:
    "Premium restaurant ordering, POS, kitchen display, and Snowy CRM platform with Supabase realtime architecture.",
  manifest: "/manifest.json",
  applicationName: "REScafe",
  keywords: ["Restaurant POS", "Supabase", "KDS", "CRM", "REScafe"],
  authors: [{ name: "Mehedi Ackerman" }]
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#11131A"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
