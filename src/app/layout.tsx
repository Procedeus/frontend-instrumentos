import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Curso de Instrumentos Musicais",
  description:
    "Aprenda a tocar o instrumento dos seus sonhos em poucas semanas com instrutores experientes e suporte personalizado.",
  icons: {
    icon: "/guitar-instrument.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="bg-white font-sans text-brand-dark antialiased">
        {children}
      </body>
    </html>
  );
}
