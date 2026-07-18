import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "lávamelo todo — Lavado y detallado de vehículos a domicilio",
  description:
    "Agenda tu lavado en minutos por WhatsApp. Elige tu paquete, confirma tu dirección y un técnico llega a ti. Servicio a domicilio en El Salvador.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${instrument.variable} ${bricolage.variable} bg-espuma font-sans text-pizarra antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
