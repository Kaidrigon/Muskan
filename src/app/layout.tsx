
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MUSKAN. — Objects of Expression",
    template: "%s | MUSKAN.",
  },
  description:
    "Discover a different perspective on everyday handbags. Sculptural forms, experimental colours and objects of expression.",
  openGraph: {
    title: "MUSKAN. — Objects of Expression",
    description:
      "A different perspective on everyday handbags.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
