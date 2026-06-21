import React from "react";
import { Phone, Mail, MapPin, Award, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400 text-xs border-t border-zinc-900">
      {/* Upper Footer: 4-Column Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Logo & Brand (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 id-footer-logo-wrapper h-10 rounded-full bg-brand-primary flex items-center justify-center text-white shadow-md">
                <Award className="w-5 h-5 text-brand-secondary" />
              </div>
              <div className="font-bold text-base tracking-tight text-white">
                SMK <span className="text-brand-primary">NEGERI 1 PATI</span>
              </div>
            </div>

            <p className="leading-relaxed text-zinc-400 font-medium">
              Mulai Perjalanan Anda Hari Ini Jangan tunda niat baik untuk
              menyempurnakan bacaan firman Allah. Percayakan pendidikan mengaji
              Anda dan keluarga kepada mereka yang benar-benar ahli di
              bidangnya. Hubungi kami sekarang untuk pendaftaran dan konsultasi
              program!
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-brand-primary hover:text-white flex items-center justify-center transition-colors text-zinc-400"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-brand-primary hover:text-white flex items-center justify-center transition-colors text-zinc-400"
              >
                <svg
                  className="w-4 h-4 stroke-current fill-none stroke-2"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-brand-primary hover:text-white flex items-center justify-center transition-colors text-zinc-400"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.53 12 3.53 12 3.53s-7.53 0-9.388.525a3.003 3.003 0 0 0-2.11 2.108C0 8.017 0 12 0 12s0 3.983.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.47 20.47 12 20.47 12 20.47s7.53 0 9.388-.525a3.003 3.003 0 0 0 2.11 2.108C24 15.983 24 12 24 12s0-3.983-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-white font-bold text-sm tracking-wide">
              Navigasi
            </h4>
            <div className="w-8 h-0.5 bg-brand-primary rounded" />
            <ul className="space-y-3 font-semibold">
              <li>
                <a
                  href="#home"
                  className="hover:text-brand-primary transition-colors flex items-center gap-1.5 group"
                >
                  <ArrowRight className="w-3 h-3 text-brand-primary/50 group-hover:translate-x-0.5 transition-transform" />
                  <span>Beranda</span>
                </a>
              </li>
              <li>
                <a
                  href="#profil"
                  className="hover:text-brand-primary transition-colors flex items-center gap-1.5 group"
                >
                  <ArrowRight className="w-3 h-3 text-brand-primary/50 group-hover:translate-x-0.5 transition-transform" />
                  <span>Visi & Misi</span>
                </a>
              </li>
              <li>
                <a
                  href="#keahlian"
                  className="hover:text-brand-primary transition-colors flex items-center gap-1.5 group"
                >
                  <ArrowRight className="w-3 h-3 text-brand-primary/50 group-hover:translate-x-0.5 transition-transform" />
                  <span>Program Keahlian</span>
                </a>
              </li>
              <li>
                <a
                  href="#berita"
                  className="hover:text-brand-primary transition-colors flex items-center gap-1.5 group"
                >
                  <ArrowRight className="w-3 h-3 text-brand-primary/50 group-hover:translate-x-0.5 transition-transform" />
                  <span>Berita Terbaru</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info (3 Cols) */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-white font-bold text-sm tracking-wide">
              Informasi Kontak
            </h4>
            <div className="w-8 h-0.5 bg-brand-primary rounded" />
            <ul className="space-y-4 text-zinc-400 font-medium">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>Villa permata sindang sari blok G8 No.1</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-primary shrink-0" />
                <span>(+62)85691941488</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-primary shrink-0" />
                <span>Biyass@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Vision Motto (3 Cols) */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-white font-bold text-sm tracking-wide">
              Slogan Kami
            </h4>
            <div className="w-8 h-0.5 bg-brand-primary rounded" />
            <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-900 space-y-3">
              <p className="text-[11px] leading-relaxed text-zinc-400 italic font-semibold">
                "Sebaik-baik kalian adalah orang yang belajar Al-Qur'an dan
                mengajarkannya." (HR. Bukhari) "Aku dan orang yang menanggung
                anak yatim di surga seperti ini (beliau merapatkan jari telunjuk
                dan jari tengahnya)." (HR. Bukhari)
              </p>
              <div className="text-[10px] font-bold text-brand-secondary tracking-widest uppercase">
                &mdash; Kepedulian & Kemanusiaan
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer: Copyright */}
      <div className="border-t border-zinc-900/80 py-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-zinc-500 font-semibold text-[11px]">
          <div>
            (BIYASS) BINA ANAK YATIM SOLEH SOLEHAH. &copy;{" "}
            {new Date().getFullYear()} Hak Cipta Dilindungi Undang-Undang.
          </div>
        </div>
      </div>
    </footer>
  );
}
