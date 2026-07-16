import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Ibrahim | Software Engineer & Creator Portfolio",
  description: "Welcome to Ibrahim's developer portfolio. Discover projects, technical services, blog articles, and get in touch.",
  keywords: ["software engineer", "portfolio", "next.js", "developer", "web dev", "frontend designer"],
  authors: [{ name: "Ibrahim" }],
  openGraph: {
    title: "Ibrahim | Software Engineer Portfolio",
    description: "Welcome to Ibrahim's developer portfolio.",
    url: "https://ibrahimdev.vercel.app",
    siteName: "IbrahimDev",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
