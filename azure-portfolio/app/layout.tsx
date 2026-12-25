import type { Metadata } from "next";
import { Schibsted_Grotesk, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Galih Madu Seno | Infrastruktur IT",
  description:
    "Portofolio Galih Madu Seno, mahasiswa D3 Sistem Informasi dengan fondasi jaringan, administrasi sistem, IoT, dan perbaikan perangkat keras.",
  openGraph: {
    title: "Galih Madu Seno | Infrastruktur IT",
    description:
      "Portofolio Galih Madu Seno, mahasiswa D3 Sistem Informasi dengan fondasi jaringan, administrasi sistem, IoT, dan perbaikan perangkat keras.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${schibstedGrotesk.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="ambient" aria-hidden="true" />
        <div id="mouseGlow" className="mouse-glow" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
