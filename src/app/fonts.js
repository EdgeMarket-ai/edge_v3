import { Inter, Mulish } from "next/font/google";

// Inter: page text (title, nav, filters, category labels).
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Mulish: everything inside market cards. Use the `font-mulish` class.
export const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-mulish",
});
