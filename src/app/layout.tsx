import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Alex | Web Portfolio",
  description: "Software Engineer portfolio showcasing projects, skills, and experience.",
  icons: {
    icon: "/devicontab.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <body
        className="bg-[#0a0a0a] text-gray-100 font-sans tracking-tight"
        suppressHydrationWarning
      >
        <main className="max-w-6xl mx-auto px-6">{children}</main>

        <footer className="border-t border-gray-800 mt-20 py-6 text-center text-sm text-gray-100">
          <p>© {year} Alexander F. Novenario. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
