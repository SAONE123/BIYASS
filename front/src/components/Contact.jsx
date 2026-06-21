"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Printer,
  Send,
  Clock,
  AlertCircle,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: "", email: "", subject: "", message: "" });
      }, 4000);
    }
  };

  return (
    <section id="kontak" className="py-24 bg-zinc-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-primary text-xs font-bold uppercase tracking-widest bg-brand-primary/10 px-3.5 py-1.5 rounded-full">
            Hubungi Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-4 tracking-tight">
            Hubungi Layanan Informasi
          </h2>
          <div className="w-16 h-1 bg-brand-secondary mx-auto mt-4 rounded" />
          <p className="text-zinc-600 text-sm sm:text-base mt-4">
            Kami siap melayani kebutuhan informasi Anda seputar yayasan.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm space-y-6">
              <h3 className="font-bold text-lg text-zinc-900">Detail Kontak</h3>

              <div className="space-y-4 text-xs font-medium text-zinc-600">
                <div className="flex gap-4">
                  <div className="p-2.5 bg-brand-primary/10 rounded-xl text-brand-primary h-fit">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800 text-sm mb-0.5">
                      Alamat :
                    </h4>
                    <p className="leading-relaxed">
                      Villa permata sindang sari blok G8 No.1
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-2.5 bg-brand-primary/10 rounded-xl text-brand-primary h-fit">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800 text-sm mb-0.5">
                      Telepon & Fax
                    </h4>
                    <p className="leading-relaxed">(+62)85691941488</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-2.5 bg-brand-primary/10 rounded-xl text-brand-primary h-fit">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800 text-sm mb-0.5">
                      E-mail Resmi
                    </h4>
                    <p className="leading-relaxed">Biyass@gmail.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-2.5 bg-brand-primary/10 rounded-xl text-brand-primary h-fit">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800 text-sm mb-0.5">
                      Jam Operasional Pelayanan
                    </h4>
                    <ul className="list-disc pl-4 space-y-1 mt-1 text-[11px]">
                      <li>Senin - Kamis : 07:00 - 15:30 WIB</li>
                      <li>Jumat : 07:00 - 14:00 WIB</li>
                      <li className="text-red-500 font-semibold list-none -ml-4 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>Sabtu, Minggu & Hari Besar: Libur</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-3xl overflow-hidden shadow-sm border border-zinc-100 h-64 bg-zinc-200">
              <iframe
                title="Lokasi SMKN 1 Pati"
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d247.93387514937518!2d106.53332672491177!3d-6.138494333122467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1782056817099!5m2!1sid!2sid"
                allowfullscreen=""
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm">
            <h3 className="font-bold text-lg text-zinc-900 mb-6">
              Kirim Pesan Ke Kami
            </h3>

            {submitted ? (
              <div className="p-6 bg-green-50 border border-green-200/50 rounded-2xl text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto">
                  <Send className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-green-900 text-sm">
                  Pesan Berhasil Terkirim!
                </h4>
                <p className="text-xs text-green-700 max-w-sm mx-auto">
                  Terima kasih telah menghubungi kami. Tim administrasi kami
                  akan segera meninjau pesan Anda dan membalas melalui email
                  secepatnya.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="form-name"
                      className="text-xs font-bold text-zinc-700"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      placeholder="Masukkan nama lengkap Anda"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full text-xs font-semibold px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-brand-primary transition-colors focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="form-email"
                      className="text-xs font-bold text-zinc-700"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      required
                      placeholder="Masukkan alamat email Anda"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full text-xs font-semibold px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-brand-primary transition-colors focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="form-subject"
                    className="text-xs font-bold text-zinc-700"
                  >
                    Subjek
                  </label>
                  <input
                    id="form-subject"
                    type="text"
                    placeholder="Masukkan subjek pesan"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="w-full text-xs font-semibold px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-brand-primary transition-colors focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="form-message"
                    className="text-xs font-bold text-zinc-700"
                  >
                    Isi Pesan
                  </label>
                  <textarea
                    id="form-message"
                    required
                    rows="5"
                    placeholder="Tuliskan detail pertanyaan atau pesan Anda di sini..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full text-xs font-semibold px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-brand-primary transition-colors focus:bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-brand-primary hover:bg-brand-primary-dark text-white text-xs font-bold py-3.5 px-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group w-full sm:w-auto"
                >
                  <span>Kirim Pesan</span>
                  <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
