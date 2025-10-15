import type { Metadata } from "next";
import { Montserrat, Raleway } from "next/font/google";

import "./globals.css";

const basicFont = Montserrat({
  subsets: ["cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

const timerFont = Raleway({
  subsets: ["cyrillic"],
  weight: "700",
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: "fitnes-tariffs",
  description: "page with tarrifs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${timerFont.variable} ${basicFont.variable} `}>
      <body className="font-basic bg-bg-primary">
        <div className="bg-bg-primary rounded-main  min-h-full">{children}</div>
      </body>
    </html>
  );
}
