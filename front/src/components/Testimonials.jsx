"use client";

import React, { useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const testimonials = [
    {
      name: "K. K. Dokania",
      role: "Alumni TKJ - Angkatan 2018",
      feedback: "Belajar di SMKN 1 Pati memberikan saya pondasi teknologi dan jaringan yang sangat kuat. Begitu lulus, keterampilan praktis saya langsung diakui industri dan kini saya bekerja sebagai Network Engineer di ISP terkemuka.",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150",
      rating: 5
    },
    {
      name: "Amelia Ava",
      role: "Alumni BDP - Angkatan 2005",
      feedback: "Pendidikan karakter, kepemimpinan, dan etos kerja yang dibentuk selama bersekolah di sini sangat luar biasa. Bekal ilmu pemasaran digital membantu saya mengembangkan bisnis e-commerce saya sendiri hingga berkembang pesat.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150",
      rating: 5
    },
    {
      name: "Lucy Evelyn",
      role: "Alumni AKL - Angkatan 2012",
      feedback: "Fasilitas laboratorium komputer akuntansi yang modern serta program magang kerja yang terstruktur dengan mitra industri mempermudah jalan saya diterima bekerja di salah satu BUMN sektor perbankan tak lama setelah kelulusan.",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const prevTestimonial = () => {
    setActive((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gradient-to-tr from-brand-primary-dark to-brand-primary text-white relative overflow-hidden">
      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,255,255,0.15),transparent)] z-0" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Quote Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-pulse">
          <Quote className="w-8 h-8 text-brand-secondary" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-12">
          Apa Kata Alumni Kami?
        </h2>

        {/* Feedback Slider */}
        <div className="relative min-h-[220px] md:min-h-[180px] flex items-center justify-center">
          {testimonials.map((item, idx) => {
            if (idx !== active) return null;
            return (
              <div key={idx} className="space-y-6 animate-fadeIn max-w-2xl">
                {/* Rating stars */}
                <div className="flex justify-center gap-1">
                  {[...Array(item.rating)].map((_, starIdx) => (
                    <Star key={starIdx} className="w-4 h-4 fill-brand-secondary text-brand-secondary" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-base sm:text-lg italic leading-relaxed text-zinc-100 font-medium">
                  "{item.feedback}"
                </p>

                {/* Profile Meta */}
                <div className="flex items-center justify-center gap-3.5 pt-4">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-secondary shadow-md"
                  />
                  <div className="text-left">
                    <h4 className="font-bold text-sm text-white">
                      {item.name}
                    </h4>
                    <p className="text-xs text-brand-secondary">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slide Controls */}
        <div className="flex justify-center items-center gap-6 mt-12">
          <button
            onClick={prevTestimonial}
            className="w-10 h-10 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActive(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === active ? "bg-brand-secondary w-6" : "bg-white/30"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="w-10 h-10 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
