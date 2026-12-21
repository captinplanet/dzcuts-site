import type { Metadata, Viewport } from "next";
import { Exo_2, Montserrat, Roboto } from "next/font/google";
import "./globals.css";

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#023106",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dzcutslawncare.com"),
  title: "DZ Cuts Lawn Care | Residential & Commercial Lawn Care in Orlando",
  description:
    "Professional residential and commercial mowing, trimming, edging, cleanups, and mulching in Orlando and Southchase. Operated by David & Dustin Remp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${exo2.variable} ${montserrat.variable} ${roboto.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
