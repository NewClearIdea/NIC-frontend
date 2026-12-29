import type { Metadata } from "next";
import { Berkshire_Swash, Doto } from "next/font/google";
import { AuthProvider } from "@/components/auth/AuthProvider";
import "./globals.css";

// Headings and highlights
const swash = Berkshire_Swash({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-swash" });
// Labels, step numbers and the walkthrough logs
const doto = Doto({ subsets: ["latin"], display: "swap", variable: "--font-doto" });

export const metadata: Metadata = {
  title: "New Clear Idea: business ideas and the tech to run them",
  description:
    "New Clear Idea finds business ideas, tests them against a real market, and builds the websites, apps and systems they run on. Across Nigeria.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${swash.variable} ${doto.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before paint so there is no flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
