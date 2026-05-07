import type { Metadata } from "next";
import "./globals.css";

import {
  Poppins,
  Dancing_Script,
  Great_Vibes,
} from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
});

const vibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-vibes",
  weight: "400",
});

export const metadata: Metadata = {
  title: "For You ❤️",
  description: "A heartfelt apology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${dancing.variable} ${vibes.variable}`}
      >
        {children}
      </body>
    </html>
  );
}