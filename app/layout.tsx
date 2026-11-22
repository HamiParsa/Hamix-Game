
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "HAMIX | Gaming Experience",
    template: "%s | HAMIX",
  },
  description:
    "HAMIX؛ تجربه‌ای متفاوت از دنیای گیمینگ، با فضایی مدرن و تجهیزات حرفه‌ای.",
  applicationName: "HAMIX",
  keywords: [
    "HAMIX",
    "گیم نت",
    "Gaming",
    "Gaming Experience",
    "گیمینگ",
  ],
  openGraph: {
    title: "HAMIX | Gaming Experience",
    description: "A different kind of gaming experience.",
    siteName: "HAMIX",
    type: "website",
    locale: "fa_IR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#08090D] text-white">
        {children}
      </body>
    </html>
  );
}
