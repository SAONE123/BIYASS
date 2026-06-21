"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  Clock,
  Menu,
  X,
  ChevronDown,
  Award,
  Users,
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "#home" },
    {
      name: "Profil",
      href: "#profil",
      submenu: [
        { name: "Visi & Misi", href: "#visi-misi" },
        { name: "Sejarah Singkat", href: "#sejarah" },
        { name: "Struktur Organisasi", href: "#struktur" },
      ],
    },
    { name: "Program Keahlian", href: "#keahlian" },
    { name: "Berita", href: "#berita" },
    { name: "Hubungi Kami", href: "#kontak" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300">
      {/* Top Bar - Hidden on scroll and mobile */}
      <div
        className={`bg-brand-primary text-white text-xs border-b border-white/10 transition-all duration-300 ${
          isScrolled
            ? "h-0 py-0 overflow-hidden opacity-0"
            : "py-2.5 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-2">
          {/* Info Contact */}
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5 transition-colors hover:text-brand-secondary">
              <Phone className="w-3.5 h-3.5" />
              <span>(+62)85691941488</span>
            </span>
            <span className="flex items-center gap-1.5 transition-colors hover:text-brand-secondary">
              <Mail className="w-3.5 h-3.5" />
              <span>Biyass@gmail.com</span>
            </span>
            <span className="flex items-center gap-1.5 text-white/90">
              <Clock className="w-3.5 h-3.5 text-brand-secondary" />
              <span>Senin - Kamis: 07:00 - 15:30 | Jum'at: 07:00 - 14:00</span>
            </span>
          </div>

          {/* Socials & Ticker */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-secondary transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-secondary transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 stroke-current fill-none stroke-2"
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
                className="hover:text-brand-secondary transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.53 12 3.53 12 3.53s-7.53 0-9.388.525a3.003 3.003 0 0 0-2.11 2.108C0 8.017 0 12 0 12s0 3.983.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.47 20.47 12 20.47 12 20.47s7.53 0 9.388-.525a3.003 3.003 0 0 0 2.11-2.108C24 15.983 24 12 24 12s0-3.983-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-secondary transition-colors"
              >
                {/* Custom Tiktok Icon */}
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.97 1.23 2.37 2.05 3.91 2.3v3.79c-1.84-.02-3.64-.67-5.1-1.74-.29-.21-.55-.45-.8-.7v9.33c-.07 2.36-.97 4.67-2.6 6.39-1.86 1.95-4.57 2.97-7.27 2.76-2.91-.23-5.63-2.06-7.01-4.66-1.54-2.88-1.38-6.6.43-9.33 1.5-2.27 4.1-3.68 6.85-3.76V8.6c-1.34.05-2.65.65-3.5 1.7-.99 1.23-1.22 2.99-.6 4.45.62 1.48 2.07 2.52 3.68 2.61 1.7.1 3.32-.88 3.86-2.5.17-.5.25-1.03.24-1.56V.02z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? "glass shadow-lg py-3 bg-white/90"
            : "bg-white/40 backdrop-blur-md border-b border-white/20 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            {/* SVG Logo */}
            <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center text-white shadow-md relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-lg leading-tight tracking-tight text-zinc-900 flex items-center gap-1.5">
                BINA
                <span className="text-brand-primary">
                  ANAK YATIM SOLEH SOLEHAH
                </span>
              </div>
              <div className="text-[10px] uppercase font-semibold tracking-widest text-zinc-600">
                Bisa <span className="text-brand-secondary-dark">Mengaji</span>{" "}
                &bull; Santun &bull; berakhlak mulia
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative group/item"
                onMouseEnter={() =>
                  link.submenu && setActiveDropdown(link.name)
                }
                onMouseLeave={() => link.submenu && setActiveDropdown(null)}
              >
                <a
                  href={link.href}
                  className="font-medium text-sm text-zinc-700 hover:text-brand-primary transition-colors py-2 flex items-center gap-1"
                >
                  <span>{link.name}</span>
                  {link.submenu && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === link.name ? "rotate-180" : ""}`}
                    />
                  )}
                </a>

                {/* Submenu Dropdown */}
                {link.submenu && activeDropdown === link.name && (
                  <div className="absolute left-0 mt-0 w-48 bg-white border border-zinc-100 rounded-xl shadow-xl py-2 animate-fadeIn z-50">
                    {link.submenu.map((sub) => (
                      <a
                        key={sub.name}
                        href={sub.href}
                        className="block px-4 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-50 hover:text-brand-primary transition-all duration-150"
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-zinc-700 hover:bg-zinc-100 focus:outline-none transition-colors"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-zinc-100 py-4 px-6 shadow-inner absolute left-0 right-0 z-40 animate-slideDown">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.submenu ? (
                    <div>
                      <span className="font-semibold text-sm text-zinc-900 block pb-1 border-b border-zinc-50">
                        {link.name}
                      </span>
                      <div className="pl-4 mt-2 flex flex-col gap-2 border-l-2 border-brand-primary/20">
                        {link.submenu.map((sub) => (
                          <a
                            key={sub.name}
                            href={sub.href}
                            onClick={() => setIsOpen(false)}
                            className="text-xs text-zinc-600 hover:text-brand-primary py-1 block"
                          >
                            {sub.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="font-semibold text-sm text-zinc-700 hover:text-brand-primary block py-1"
                    >
                      {link.name}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
