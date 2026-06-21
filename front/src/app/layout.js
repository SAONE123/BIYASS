import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata = {
  title: "SMK Negeri 1 Pati - Unggul, Berkarakter & Peduli Lingkungan",
  description: "Website Resmi SMK Negeri 1 Pati. Membentuk siswa dan siswi yang berkarakter, unggul dalam prestasi, teknologi, dan skill vokasi.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 font-sans">{children}</body>
    </html>
  );
}

