import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Flash Overseas - Your Gateway to Global Education",
  description: "Expert guidance for studying abroad. IELTS, PTE, TOEFL preparation and visa assistance for USA, UK, Canada, Australia, and more.",
  keywords: "study abroad, overseas education, IELTS, PTE, TOEFL, student visa, international education",
  authors: [{ name: "Flash Overseas" }],
  openGraph: {
    title: "Flash Overseas - Your Gateway to Global Education",
    description: "Expert guidance for studying abroad with comprehensive test preparation and visa assistance.",
    type: "website",
    locale: "en_US",
    siteName: "Flash Overseas",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <Providers>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
