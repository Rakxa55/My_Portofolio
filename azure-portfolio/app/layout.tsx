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
  title: "Galih Madu Seno | IT Networking & Web Developer",
  description:
    "Portofolio Galih Madu Seno, mahasiswa D3 Sistem Informasi dengan fondasi jaringan, administrasi sistem, IoT, dan perbaikan perangkat keras.",
  alternates: {
    canonical: "https://galihmaduseno-tech.vercel.app",
  },
  openGraph: {
    title: "Galih Madu Seno | IT Networking & Web Developer",
    description:
      "Portofolio Galih Madu Seno, mahasiswa D3 Sistem Informasi dengan fondasi jaringan, administrasi sistem, IoT, dan perbaikan perangkat keras.",
    type: "website",
    url: "https://galihmaduseno-tech.vercel.app",
    images: [
      {
        url: "https://galihmaduseno-tech.vercel.app/assets/galih-portrait.jpg",
        width: 1200,
        height: 630,
        alt: "Galih Madu Seno - IT Networking & Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galih Madu Seno | IT Networking & Web Developer",
    description:
      "Portofolio Galih Madu Seno, mahasiswa D3 Sistem Informasi dengan fondasi jaringan, administrasi sistem, IoT, dan perbaikan perangkat keras.",
    images: ["https://galihmaduseno-tech.vercel.app/assets/galih-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Galih Madu Seno",
              jobTitle: "IT Networking & Web Developer",
              url: "https://galihmaduseno-tech.vercel.app",
              image: "https://galihmaduseno-tech.vercel.app/assets/galih-portrait.jpg",
              email: "madusenogalih@gmail.com",
              telephone: "+6285882915269",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Karawang",
                addressCountry: "ID",
              },
              knowsAbout: [
                "IT Networking",
                "Web Development",
                "Next.js",
                "Three.js",
                "Linux Administration",
                "IoT",
                "Cybersecurity",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <div className="ambient" aria-hidden="true" />
        <div id="mouseGlow" className="mouse-glow" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
