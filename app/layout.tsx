import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
const sans = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--roma-sans",
  display: "swap",
});
const serif = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--roma-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
import { Provider } from "@/components/store";
import { Header, Footer } from "@/components/shell";
import { demo } from "@/data/business";
export const metadata: Metadata = {
  title: { default: "ROMA — Aromas y Sabores", template: "%s | ROMA" },
  description:
    "Conoce la carta, el patio y los sabores de ROMA en San Martín de Hidalgo, Jalisco.",
  robots: { index: demo.indexable, follow: demo.indexable },
  icons: { icon: "/brand/roma-medallion.webp" },
  openGraph: {
    title: "ROMA — Aromas y Sabores",
    description: "La carta y el espacio de ROMA en San Martín de Hidalgo.",
    locale: "es_MX",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={sans.variable + " " + serif.variable}>
      <body>
        <a className="skip" href="#contenido">
          Ir al contenido
        </a>
        <Provider>
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
        </Provider>
      </body>
    </html>
  );
}
