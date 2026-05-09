import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import ChatBot from "@/components/ui/ChatBot";

export const metadata: Metadata = {
  title: "eAI Academy — Master Tomorrow's Skills Today",
  description: "India's #1 professional upskilling platform. Expert-led courses in Technology, Marketing, Business, Mechanical & Electrical engineering.",
};

// Prevent flash of default theme before JS hydrates
const themeScript = `
  try {
    var t = localStorage.getItem('eai-theme');
    if (t && t !== 'cosmic') document.documentElement.setAttribute('data-theme', t);
  } catch(e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased bg-dark-900 text-white">
        <Providers>{children}</Providers>
        <ChatBot />
      </body>
    </html>
  );
}
