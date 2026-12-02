import type { Metadata, Viewport } from "next";
import { Anuphan, JetBrains_Mono, Sriracha } from "next/font/google";
import "./globals.css";

const anuphan = Anuphan({
  variable: "--font-anuphan",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const sriracha = Sriracha({
  variable: "--font-sriracha",
  subsets: ["thai", "latin"],
  weight: "400",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "MedTech Pulse · Lab Night Shift Simulator",
  description:
    "A medical technology night-shift simulator: order lab panels, read results against reference ranges, and call critical values in time. Thai and English.",
};

export const viewport: Viewport = {
  themeColor: "#0b1330",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${anuphan.variable} ${sriracha.variable} ${jetbrains.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
