import type { Metadata } from "next";
import "./globals.css";
import { Header, StickyWhatsApp } from "./ui";

export const metadata: Metadata = {
  title: "Olympus Fitness & Recovery | Train. Recover. Repeat.",
  description: "Sauna, cold plunge, contrast therapy and a private training space in Bengaluru. First session from ₹699. Open 7 days, walk-ins welcome.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<StickyWhatsApp /></body></html>;
}
