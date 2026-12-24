
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EMBER & OAK | Contemporary Fire-Led Dining",
  description:
    "Discover EMBER & OAK, a contemporary restaurant concept celebrating seasonal ingredients, open-fire cooking and memorable dining.",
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
