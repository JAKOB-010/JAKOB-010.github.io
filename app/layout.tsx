import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jacob P Saji - Developer Portfolio",
  description: "Portfolio of Jacob P Saji - Developer of apps, websites and hardware",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
