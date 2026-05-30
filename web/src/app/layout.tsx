import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PeerPrep | Anonymous Interview & Peer Practice Platform",
  description:
    "Connect with students worldwide for interview preparation, English speaking practice, and peer-to-peer learning through real-time video chat.",
  keywords: [
    "PeerPrep",
    "Interview Preparation",
    "English Speaking Practice",
    "Student Networking",
    "Video Chat",
    "Peer Learning",
    "Mock Interviews",
    "Socket.IO",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}