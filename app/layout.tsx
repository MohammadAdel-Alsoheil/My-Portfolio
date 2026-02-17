import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Portfolio",
  description: "Simple one-page portfolio",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="winter">
      <body className="min-h-screen bg-base-100 text-base-content">
        {children}
      </body>
    </html>
  );
}
