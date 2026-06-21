"use client";

import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ShieldCheck,
  Leaf,
  ArrowRight,
} from "lucide-react";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      slogan: "TEACHING OUR CHILDREN'S RELIGION",
      title: "Pendidikan Mengaji dari ahlinya",
      description:
        "Membaca Al-Qur'an dengan tartil dan tajwid yang benar adalah kewajiban sekaligus impian setiap muslim. Namun, proses belajar membutuhkan arahan yang tepat untuk menghindari kesalahan pengucapan maknanya.",
      image:
        "https://pustakaguru.com/wp-content/uploads/2019/11/10-Mematangkan-Hafalan-Al-Quran-dengan-Bantuan-Guru-Ngaji-di-Rumah.jpg",
      ctaText: "Informasi ",
      ctaLink: "#ppdb",
    },
    {
      slogan: "VISI UTAMA YAYASAN",
      title: "Membantu yang membutuhkan tanpa pamrih",
      description:
        "Inisiatif sosial ini didedikasikan untuk memberikan pendampingan dan bantuan langsung kepada kelompok masyarakat rentan yang membutuhkan. Berlandaskan pada prinsip kesukarelaan, dedikasi, dan ketulusan, seluruh elemen kami bergerak tanpa pamrih untuk memastikan setiap bantuan yang disalurkan tepat sasaran dan berwujud nyata.",
      image:
        "https://amalsholeh-s3.imgix.net/cover/AtjvhJTXFcNbETkfElZlXN5Ry7iA8sFmwOyOs53y.jpg",
      ctaText: "Lihat Profil Yayasan",
      ctaLink: "#profil",
    },
    {
      slogan: "BINA ANAK YATIM SOLEH SOLEHAH",
      title: "Pengenalan huruf hijaiyah, harakat, dan cara membaca",
      description:
        "Sebaik-baik kalian adalah orang yang belajar Al-Qur'an dan mengajarkannya. (HR. Bukhari)",
      image:
        "https://i0.wp.com/zaloraadmin.wpcomstaging.com/wp-content/uploads/2024/09/doa-setelah-mengaji.png?fit=1200%2C620&ssl=1",
      ctaText: "Santunan",
      ctaLink: "#santunan",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const visionCards = [
    {
      icon: <BookOpen className="w-6 h-6 text-brand-primary" />,
      title: "Iman & Taqwa",
      desc: "Meningkatkan keimanan dan ketaqwaan kepada Tuhan Yang Maha Esa sebagai pilar karakter utama.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-primary" />,
      title: "Standar Nasional",
      desc: "Melaksanakan pemenuhan standar nasional pendidikan vokasi yang berdaya saing global.",
    },
    {
      icon: <Leaf className="w-6 h-6 text-brand-primary" />,
      title: "Peduli Lingkungan",
      desc: "Menumbuhkan kesadaran sikap peduli dan cinta lingkungan hidup di seluruh ekosistem sekolah.",
    },
  ];

  return (
    <section
      id="home"
      className="relative bg-zinc-900 overflow-hidden min-h-screen flex flex-col justify-between pt-24 md:pt-0"
    >
      {/* Slide Images */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Background Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-zinc-900/60 to-transparent z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover transform scale-105 transition-transform duration-7000 ease-out"
            />
          </div>
        ))}
      </div>

      {/* Slide Content */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex-1 flex flex-col justify-center py-20 lg:py-32">
        <div className="max-w-3xl">
          {slides.map((slide, index) => {
            if (index !== currentSlide) return null;
            return (
              <div key={index} className="space-y-6 animate-fadeIn">
                <span className="inline-block bg-brand-secondary/90 text-zinc-950 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-sm text-shadow-sm">
                  {slide.slogan}
                </span>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight text-shadow-md">
                  {slide.title}
                </h1>

                <p className="text-base sm:text-lg text-zinc-200 leading-relaxed font-medium">
                  {slide.description}
                </p>

                <div className="pt-4 flex flex-wrap gap-4">
                  <a
                    href={slide.ctaLink}
                    className="bg-brand-primary hover:bg-brand-primary-dark text-white text-sm font-semibold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <span>{slide.ctaText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="#profil"
                    className="bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-8 py-3.5 rounded-full border border-white/20 backdrop-blur-sm transition-all duration-300"
                  >
                    Tentang Kami
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Manual Slide Controls */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3.5 h-3.5 rounded-full border border-white transition-all duration-300 ${
              index === currentSlide
                ? "bg-brand-secondary border-brand-secondary scale-125"
                : "bg-transparent hover:bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Navigation Arrows
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 id-hero-prev-btn h-10 rounded-full bg-black/30 hover:bg-brand-primary hover:text-white border border-white/10 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-200"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 id-hero-next-btn h-10 rounded-full bg-black/30 hover:bg-brand-primary hover:text-white border border-white/10 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-200"
      >
        <ChevronRight className="w-5 h-5" />
      </button> */}

      {/* Visi/Misi Highlight Cards (Bottom) */}
      <div className="relative z-30 bg-zinc-950/20 backdrop-blur-sm border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visionCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-white/95 rounded-2xl p-5 shadow-md flex items-start gap-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="p-3 bg-brand-primary/10 rounded-xl">
                  {card.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-zinc-900 mb-1">
                    {card.title}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
