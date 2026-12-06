import { Geist, Geist_Mono } from "next/font/google";
import ParallaxScroll from "@/components/ParallaxScroll";
import GlobalClickSparkle from "@/components/GlobalClickSparkle";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mensiversary",
  description: "Untuk kamu",
};

// layout.js
export const viewport = {
  colorScheme: "only light",
  themeColor: "#3a3c4b",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      style={{ colorScheme: "only light" }}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <noscript>
          <style>{`.reveal-scroll{opacity:1!important;scale:1!important;rotate:0deg!important;translate:0 0!important}.section-reveal{opacity:1!important;translate:0 0!important}.typed-char{opacity:1!important}.type-caret{display:none!important}`}</style>
        </noscript>
        {children}
        <ParallaxScroll />
        <GlobalClickSparkle />
      </body>
    </html>
  );
}
