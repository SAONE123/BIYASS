import React from "react";
import { Users, UserCheck, School, Handshake } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      icon: <Users className="w-8 h-8 text-brand-primary" />,
      value: "50+",
      label: "Siswa ",
      desc: "Siswa aktif dibawah bimbingan yayasan",
    },
    {
      icon: <UserCheck className="w-8 h-8 text-brand-primary" />,
      value: "5+",
      label: "Guru & Staf",
      desc: "Tenaga pendidik Berpengalaman",
    },
    {
      icon: <Handshake className="w-8 h-8 text-brand-primary" />,
      value: "10+",
      label: "Donatur",
      desc: "Berbagai macam donatur yang mendukung yayasan",
    },
    {
      icon: <Handshake className="w-8 h-8 text-brand-primary" />,
      value: "10+",
      label: "Kegiatan",
      desc: "Yayasan rutin mengadakan kegiatan sosial dan pendidikan",
    },
  ];

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* Background Decorative Shapes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-brand-secondary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-zinc-50 border border-zinc-100 rounded-2xl p-6 hover:bg-zinc-100/50 transition-all duration-300 hover:shadow-md hover:-translate-y-1 group"
            >
              <div className="w-14 id-stats-icon-wrapper h-14 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-5 ">
                <div className="group-hover:scale-110 group-hover:text-white transition-transform text-brand-primary">
                  {stat.icon}
                </div>
              </div>

              <div className="text-3xl font-extrabold text-zinc-900 tracking-tight mb-1">
                {stat.value}
              </div>

              <div className="font-bold text-sm text-brand-primary mb-2">
                {stat.label}
              </div>

              <p className="text-xs text-zinc-500 leading-relaxed">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
