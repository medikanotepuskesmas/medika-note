'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = () => {
      try {
        const storedUser = localStorage.getItem('medika_user');
        if (!storedUser) {
          router.replace('/login');
          return;
        }

        const parsedUser = JSON.parse(storedUser);
        if (!parsedUser || (!parsedUser.id && !parsedUser.email)) {
          localStorage.removeItem('medika_user');
          router.replace('/login');
          return;
        }

        setLoading(false);
      } catch {
        localStorage.removeItem('medika_user');
        router.replace('/login');
      }
    };

    checkSession();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'medika_user' && !e.newValue) {
        router.replace('/login');
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="flex items-center gap-3 text-cyan-800 font-bold bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-200">
          <i className="fa-solid fa-circle-notch animate-spin text-2xl text-cyan-700"></i>
          <span>Memuat Dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-100/90 overflow-x-hidden">
      <Sidebar />

      <main className="flex-1 p-3 pt-20 md:p-8 w-full max-w-full md:max-w-5xl mx-auto space-y-6 box-border">
        {/* Hero Banner Welcome dengan Foto Gedung Puskesmas */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 shadow-md w-full min-h-[210px] md:min-h-[245px] flex items-end">
          <img
            src="/puskesmas-banyu-urip.jpeg"
            alt="Gedung UPTD Puskesmas Banyu Urip"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/25" />

          {/* Konten Teks */}
          <div className="relative z-10 p-5 md:p-8 max-w-2xl text-white">
            {/* Badge Glassmorphism */}
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-3 text-[11px] font-semibold uppercase tracking-wider bg-white/15 backdrop-blur-md border border-white/25 text-white rounded-full shadow-lg shadow-black/10">
              Dinas Kesehatan Kota Surabaya
            </span>

            <h2 className="text-xl md:text-2xl font-bold leading-tight tracking-tight">
              Selamat Datang di Aplikasi e-Konseling & e-PIO
            </h2>
            <p className="text-slate-200/90 mt-1.5 text-xs md:text-sm leading-relaxed">
              Sistem rekapitulasi data Pelayanan Informasi Obat dan Konseling Pasien UPTD Puskesmas Banyu Urip.
            </p>
          </div>
        </div>

        {/* Action Quick Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Card e-Konseling */}
          <div className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 space-y-4 w-full">
            <div className="flex items-center gap-3 text-teal-700">
              <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                <i className="fa-solid fa-user-doctor text-lg"></i>
              </div>
              <h3 className="font-bold text-base md:text-lg text-slate-800">Menu e-Konseling</h3>
            </div>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              Input data formulir dokumentasi konseling pasien baru atau lihat rekap data terdata.
            </p>
            <div className="flex gap-3 pt-1">
              <Link
                href="/e-konseling/tambah"
                className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs md:text-sm transition shadow-sm"
              >
                + Tambah Data
              </Link>
              <Link
                href="/e-konseling/terdata"
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-semibold rounded-xl text-xs md:text-sm transition"
              >
                Lihat Terdata
              </Link>
            </div>
          </div>

          {/* Card e-PIO */}
          <div className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 space-y-4 w-full">
            <div className="flex items-center gap-3 text-cyan-700">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center">
                <i className="fa-solid fa-pills text-lg"></i>
              </div>
              <h3 className="font-bold text-base md:text-lg text-slate-800">Menu e-PIO</h3>
            </div>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              Input data formulir Pelayanan Informasi Obat baru atau unduh laporan file Excel.
            </p>
            <div className="flex gap-3 pt-1">
              <Link
                href="/e-pio/tambah"
                className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-xl text-xs md:text-sm transition shadow-sm"
              >
                + Tambah Data
              </Link>
              <Link
                href="/e-pio/terdata"
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-semibold rounded-xl text-xs md:text-sm transition"
              >
                Lihat Terdata
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}