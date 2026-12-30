import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Rumah Yoga Jababeka — Ladies-Only Yoga & Wellness Studio | Cikarang",
  description:
    "Studio yoga khusus wanita di CBD Jababeka, Cikarang Utara. Kelas Hatha Beginner, Vinyasa Flow, Prenatal & Gentle Yoga, serta Core & Posture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#D64B7A]/20 selection:text-[#23141B]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
