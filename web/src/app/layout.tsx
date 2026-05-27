import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "PeerPrep | Random Video & Voice Chat for Students",
  description: "Random Video & Voice Chat for Students",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
