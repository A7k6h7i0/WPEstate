import type { Metadata } from "next";
import { Roboto, Roboto_Slab } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WPEstate \u2013 WordPress Theme Company",
  description: "WpEstate is a WordPress development company behind WpResidence, WpRentals, and WpEstate themes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${robotoSlab.variable} h-full w-full antialiased`}
    >
      <body className="min-h-full w-full flex flex-col font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
