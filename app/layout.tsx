import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./animations.css";

export const metadata: Metadata = {
  title: "Glint Icons — Icons in motion",
  description: "Hand-tuned animated icons for the small moments in your interface.",
};

const restoreTheme = `
  try {
    if (localStorage.getItem("glint-theme") === "light") {
      document.documentElement.dataset.theme = "light";
    }
  } catch {}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
