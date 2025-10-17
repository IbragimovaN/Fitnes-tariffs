import type { Metadata } from "next";
import { Montserrat, Raleway } from "next/font/google";
import { Header } from "@/components/layout";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";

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
    <html lang="ru" className={`${timerFont.variable} ${basicFont.variable}`}>
      <body className="font-basic">
        <div className="bg-bg-primary sm:rounded-main min-h-screen">
          <Header />
          <div className="px-4 py-5 lg:py-[50px] sm:px-0 border-2 border-amber-300 w-[var(--container-width)] m-auto">
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
