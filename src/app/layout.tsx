import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/session-provider";
import { ConditionalChatBot } from "@/components/ai/ConditionalChatBot";
import { NavbarWrapper } from "@/components/NavbarWrapper";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: 'Property Rental Kenya - Find Your Perfect Home',
  description: 'Premium property rental platform for the Kenyan market. Find apartments, houses, and commercial spaces for rent.',
  keywords: 'property rental kenya, apartments nairobi, houses for rent kenya, real estate kenya',
  authors: [{ name: 'Property Rental Kenya' }],
  openGraph: {
    title: 'Property Rental Kenya',
    description: 'Find your perfect home in Kenya',
    type: 'website',
    locale: 'en_KE',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} font-poppins antialiased`}
      >
        <Providers>
          <NavbarWrapper />
          {children}
          <ConditionalChatBot />
          <Footer/>
        </Providers>
      </body>
    </html>
  );
}
