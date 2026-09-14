import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";

export const clashDisplay = localFont({
  src: "../fonts/clash-display/ClashDisplay-Variable.woff2",
  variable: "--font-display",
  weight: "200 700",
  display: "swap",
});

export const generalSans = localFont({
  src: [
    {
      path: "../fonts/general-sans/GeneralSans-Variable.woff2",
      weight: "200 700",
      style: "normal",
    },
    {
      path: "../fonts/general-sans/GeneralSans-VariableItalic.woff2",
      weight: "200 700",
      style: "italic",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
