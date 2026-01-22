import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Authentication Next",
  description: "Implement authentication on next js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
