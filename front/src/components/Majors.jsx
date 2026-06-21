"use client";

import React from "react";
import {
  Cpu,
  Megaphone,
  Calculator,
  ClipboardList,
  Compass,
  ArrowUpRight,
} from "lucide-react";

export default function Majors() {
  const majors = [
    {
      icon: <Cpu className="w-6 h-6 text-brand-primary" />,
      name: "Mengaji & Tahfidz (MT)",
      desc: "Program ini adalah pilar pembinaan spiritual yang berfokus pada literasi dan pedalaman Al-Qur'an. Kegiatannya mencakup pembelajaran dasar membaca huruf hijaiyah, perbaikan kualitas bacaan (Tahsin) sesuai dengan kaidah tajwid dan makharijul huruf, hingga program bimbingan menghafal Al-Qur'an (Tahfidz) secara terstruktur",
      image:
        "https://www.nurulfalah.or.id/_next/image?url=https%3A%2F%2Fadminpanel.nurulfalah.or.id%2Fimg_thumbnail%2F1764301718.jpg&w=1920&q=75",
      skills: [
        "Penguasaan Tajwid & Makhraj",
        "Penguatan Daya Ingat",
        "Manajemen Waktu & Kedisiplinan",
        "Kecerdasan Spiritual & Regulasi Diri",
      ],
    },
    {
      icon: <Megaphone className="w-6 h-6 text-brand-primary" />,
      name: "Santunan & Kegiatan Sosial (SKS)",
      desc: "Program ini meliputi penggalangan dan penyaluran bantuan kepada anak yatim, kaum dhuafa, atau korban bencana alam. Selain itu, kegiatan sosial ini juga mencakup kerja bakti, pembagian sembako, dan berbagai proyek pemberdayaan masyarakat yang bertujuan meringankan beban mereka yang membutuhkan.",
      image:
        "https://rricoid-assets.obs.ap-southeast-4.myhuaweicloud.com/berita/Bovendigoel/o/1721743668091-IMG-20240722-WA0148/fpam34r1gqznzu2.jpeg",
      skills: [
        "Empati & Kecerdasan Emosional",
        "Manajemen Acara",
        "Kerja Sama Tim",
        "Manajemen Logistik",
      ],
    },
    {
      icon: <Calculator className="w-6 h-6 text-brand-primary" />,
      name: "Layanan Kesehatan & Konseling (LKK)",
      desc: "Kegiatan ini menyediakan pemeriksaan kesehatan dasar (seperti cek tensi, gula darah), edukasi pola hidup sehat, serta layanan pendampingan psikologis atau spiritual (konseling). Layanan konseling ini menjadi ruang aman bagi masyarakat untuk bercerita dan mencari solusi atas tekanan hidup, konflik keluarga, atau masalah mental lainnya.",
      image:
        "https://thumb.viva.id/vivamedan/665x374/2024/02/04/65bf702ce1450-yang-digelar-yayasan-taokwan-sinar-sejati-binjai_medan.jpg",
      skills: [
        "Komunikasi Interpersonal",
        "Pengetahuan Dasar Kesehatan",
        "Manajemen Krisis",
        "Resolusi Konflik",
      ],
    },
  ];

  return (
    <section id="keahlian" className="py-24 bg-zinc-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-primary text-xs font-bold uppercase tracking-widest bg-brand-primary/10 px-3.5 py-1.5 rounded-full">
            Kegiatan dalam yayasan
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-4 tracking-tight">
            BINA ANAK YATIM SOLEH SOLEHAH
          </h2>
          <div className="w-16 h-1 bg-brand-secondary mx-auto mt-4 rounded" />
          <p className="text-zinc-600 text-sm sm:text-base mt-4 leading-relaxed">
            Kami menghadirkan program Pendidikan Mengaji dari Ahlinya, sebuah
            solusi pembelajaran Al-Qur'an interaktif di mana Anda dan buah hati
            akan dibimbing langsung oleh para pengajar berpengalaman,
            bersertifikasi, dan memiliki sanad keilmuan yang jelas.
          </p>
        </div>

        {/* Majors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {majors.map((major, idx) => (
            <div
              key={idx}
              className="bg-white border border-zinc-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col hover-card-trigger"
            >
              {/* Card Image */}
              <div className="h-48 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent z-10" />
                <img
                  src={major.image}
                  alt={major.name}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                />

                {/* Float Major Icon Badge */}
                <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
                  <div className="p-2 bg-white rounded-xl shadow-md text-brand-primary flex items-center justify-center">
                    {major.icon}
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-bold text-lg text-zinc-900 leading-snug hover:text-brand-primary transition-colors cursor-pointer">
                    {major.name}
                  </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    {major.desc}
                  </p>
                </div>

                {/* Skill Badges */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {major.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-semibold text-zinc-600 bg-zinc-100 border border-zinc-200/60 px-2 py-0.5 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#kontak"
                    className="w-full border border-brand-primary/20 hover:border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer"
                  >
                    <span>Pelajari Lebih Lanjut</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
