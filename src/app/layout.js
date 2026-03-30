import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ModalProvider } from "@/context/ModalProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata = {
  title: "INNOS | Токарные и фрезерные станки с ЧПУ",
  description: "Поставка, пусконаладка и инжиниринг металлорежущего оборудования с ЧПУ. Комплексные решения для производств от INNOS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <ModalProvider>
          <Header />
          <div style={{ paddingTop: "70px", minHeight: "100vh" }}>
            {children}
          </div>
          <Footer />
        </ModalProvider>
      </body>
    </html>
  );
}
