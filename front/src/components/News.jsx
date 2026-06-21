import React from "react";
import { Calendar, ArrowRight, BookOpen } from "lucide-react";

export default function News() {
  const articles = [
    {
      title:
        "PMI Kota Tangerang dan Yayasan Amway Peduli Salurkan Ratusan Bantuan Perlengkapan Sekolah",
      date: "08 Juni 2026",
      category: "BANTUAN",
      desc: "Palang Merah Indonesia (PMI) Kota Tangerang bekerja sama dengan Yayasan Amway Peduli baru saja menyalurkan 300 paket bantuan perlengkapan sekolah di Sekolah Dasar Negeri (SDN) Panunggangan 9, Pinang, Kota Tangerang.",
      image:
        "https://tangerangkab.go.id/images/berita-449fe8f8-7433-44fc-806f-0b42b34f9d59.jpeg",
    },
    {
      title:
        "Bupati Tangerang Apresiasi Peran Yayasan Islam dalam Mencetak Generasi Unggul dan Berakhlak",
      date: "21 Juni 2026",
      category: "APRESIASI",
      desc: "Dalam sambutannya, Bupati Maesyal Rasyid menyampaikan apresiasinya kepada Yayasan Pendidikan Islam yang telah berkontribusi besar dalam mencetak generasi muda yang berilmu dan berakhlak.",
      image:
        "https://tangerangkab.go.id/images/berita-ba044c09-8c3b-4c5f-ae3f-48d0750ff8df.jpeg",
    },
    {
      title:
        "Bupati Tangerang Kunjungi Yayasan Rehabilitasi Mental dan Napza Benteng Darul Iman di Sindang Jaya",
      date: "12 Mei 2026",
      category: "KUNJUNGAN",
      desc: "Dalam kunjungannya, Bupati Maesyal Rasyid mengapresiasi dedikasi pengelola yayasan, khususnya Ustaz Solihin, yang dengan penuh keikhlasan merawat dan mendampingi para pasien hingga pulih dan kembali ke keluarganya masing-masing",
      image:
        "https://tangerangkab.go.id/images/berita-336b9984-011a-4b7f-b504-6dc00e49bb30.jpeg",
    },
  ];

  return (
    <section id="berita" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-4">
          <div>
            <span className="text-brand-primary text-xs font-bold uppercase tracking-widest bg-brand-primary/10 px-3.5 py-1.5 rounded-full">
              Kabar lainnya
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-4 tracking-tight">
              Berita & Informasi
            </h2>
            <div className="w-16 h-1 bg-brand-secondary mt-4 rounded" />
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <article
              key={idx}
              className="bg-zinc-50 border border-zinc-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group cursor-pointer"
            >
              {/* Image Section */}
              <div className="h-52 relative overflow-hidden bg-zinc-200">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Float Category Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-brand-primary text-white text-[10px] font-bold tracking-wider px-3 py-1 rounded-md uppercase">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  {/* Date */}
                  <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-medium">
                    <Calendar className="w-4 h-4 text-brand-primary/80" />
                    <span>{article.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-extrabold text-base text-zinc-900 leading-snug group-hover:text-brand-primary transition-colors">
                    {article.title}
                  </h3>

                  {/* Desc */}
                  <p className="text-xs text-zinc-500 leading-relaxed line-clamp-3">
                    {article.desc}
                  </p>
                </div>

                {/* Read more CTA link */}
                <div className="pt-2 border-t border-zinc-200/60 flex justify-between items-center text-zinc-900">
                  <span className="text-xs font-bold text-zinc-800 group-hover:text-brand-primary transition-colors flex items-center gap-1">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>

                  <span className="p-1.5 rounded-lg bg-zinc-200/50 group-hover:bg-brand-primary/10 group-hover:text-brand-primary transition-colors">
                    <BookOpen className="w-4 h-4 text-zinc-600 group-hover:text-brand-primary transition-colors" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
