import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Papercuts - Vote on Features & Fixes",
  description: "A ranked voting tool for engineers to prioritize features and papercuts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
