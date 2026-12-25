
import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";
import { MessageCircle, Phone } from "lucide-react";
import { waLink } from "@/libs/contents/data";

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: " Topchoice International Academy | Where Little Minds Grow",
  description:
    "Where little minds grow through play, care, and confidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} font-brand relative`}>
     
    
        
        <div className="fixed bottom-8 right-5 z-50 animate-pulse">

      <a
            href={waLink("Hello School Name, I'd like to ...")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-green-600 p-4 text-sm font-semibold text-white shadow-lg shadow-gold-400/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-xl hover:shadow-gold-400/30 "
          >
            <Phone size={18} />
          </a>
        </div>


      <Navbar />
        {children}
        <Footer/>

        
      </body>
    </html>
  );
}
