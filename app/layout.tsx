import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ToolKK Open",
  description: "Open-source browser tools from ToolKK.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <a href="#main-content" className="sr-only fixed left-4 top-4 z-50 rounded-md bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
