'use client';

import { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // State setelah registrasi berhasil
  const [isRegistered, setIsRegistered] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');

  const isPasswordValid = password.length >= 6;
  const canSubmit = !loading && nama.trim().length > 0 && email.trim().length > 0 && isPasswordValid;

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPasswordValid) return;

    setLoading(true);
    const toastId = toast.loading('Mendaftarkan akun & mengirim email aktivasi...');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nama, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Gagal mendaftarkan akun.');
      }

      toast.success('Registrasi berhasil! Cek email Anda.', { id: toastId });
      setRegisteredEmail(email.trim().toLowerCase());
      setIsRegistered(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Terjadi kesalahan';
      toast.error(message, { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const getWebmailUrl = (userEmail: string) => {
    const domain = userEmail.split('@')[1]?.toLowerCase() || '';
    if (domain.includes('gmail.com')) return 'https://mail.google.com';
    if (domain.includes('yahoo.')) return 'https://mail.yahoo.com';
    if (domain.includes('outlook.') || domain.includes('hotmail.') || domain.includes('live.')) {
      return 'https://outlook.live.com/mail';
    }
    return `mailto:${userEmail}`;
  };

  const getWebmailLabel = (userEmail: string) => {
    const domain = userEmail.split('@')[1]?.toLowerCase() || '';
    if (domain.includes('gmail.com')) return 'Buka Gmail Sekarang';
    if (domain.includes('yahoo.')) return 'Buka Yahoo Mail';
    if (domain.includes('outlook.') || domain.includes('hotmail.')) return 'Buka Outlook';
    return 'Buka Aplikasi Email';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200 w-full max-w-md text-slate-800">
        {!isRegistered ? (
          <>
            {/* Header Form */}
            <div className="text-center mb-6">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-white border border-slate-200 p-0.5 overflow-hidden shadow-xs flex items-center justify-center">
                <img
                  src="/logo-puskesmas.png"
                  alt="Logo Puskesmas"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <h1 className="text-xl font-bold text-blue-950">Daftar Akun Baru</h1>
              <p className="text-xs text-slate-500 mt-1">
                e-Konseling & e-PIO • UPTD Puskesmas Banyu Urip
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nama Lengkap & Gelar
                </label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: apt. Budi Santoso, S.Farm."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl hover:border-blue-900 focus:outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-950/15 text-slate-800 placeholder-slate-400 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Alamat Email Aktif
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@gmail.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl hover:border-blue-900 focus:outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-950/15 text-slate-800 placeholder-slate-400 transition"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Password
                  </label>
                  <span
                    className={`text-[11px] font-semibold ${
                      password.length === 0
                        ? 'text-slate-400'
                        : isPasswordValid
                        ? 'text-emerald-600'
                        : 'text-amber-600'
                    }`}
                  >
                    {password.length}/6 karakter
                  </span>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full pl-3.5 pr-10 py-2.5 text-sm bg-white border border-slate-300 rounded-xl hover:border-blue-900 focus:outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-950/15 text-slate-800 placeholder-slate-400 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                    className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-400 hover:text-blue-950 transition cursor-pointer"
                  >
                    <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-sm`}></i>
                  </button>
                </div>

                {password.length > 0 && !isPasswordValid && (
                  <p className="text-[11px] text-amber-600 mt-1.5 flex items-center gap-1.5 font-medium">
                    <i className="fa-solid fa-circle-exclamation"></i>
                    <span>Password minimal 6 karakter agar tombol aktif.</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={!canSubmit}
                className="w-full py-2.5 mt-2 bg-blue-950 hover:bg-blue-900 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold text-sm rounded-xl transition shadow-sm disabled:shadow-none cursor-pointer"
              >
                {loading ? 'Mengirim Email Aktivasi...' : 'Daftar Sekarang'}
              </button>
            </form>

            <p className="text-center text-xs text-slate-600 mt-5">
              Sudah punya akun aktif?{' '}
              <Link href="/login" className="text-blue-950 font-bold hover:underline">
                Login di sini
              </Link>
            </p>
          </>
        ) : (
          /* UI Konfirmasi Cek Email Setelah Registrasi */
          <div className="text-center space-y-5 py-2">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-950/5 border border-blue-950/15 text-blue-950 flex items-center justify-center text-3xl shadow-xs">
              <i className="fa-solid fa-envelope-circle-check"></i>
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 rounded-full">
                Menunggu Aktivasi
              </span>
              <h2 className="text-xl font-bold text-blue-950">
                Cek Kotak Masuk Email Anda
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Kami telah mengirimkan tautan aktivasi akun ke alamat:
              </p>
              <div className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl font-semibold text-xs text-blue-950 break-all">
                {registeredEmail}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-left text-[11px] text-slate-700 space-y-1">
              <p className="font-bold text-blue-950 flex items-center gap-1.5">
                <i className="fa-solid fa-circle-info text-blue-900"></i>
                Langkah Selanjutnya:
              </p>
              <ol className="list-decimal list-inside space-y-1 text-slate-600">
                <li>Buka email dari <strong className="text-slate-800">e-Konseling & e-PIO</strong> (cek folder <strong className="text-slate-800">Spam</strong> jika belum terlihat).</li>
                <li>Klik tombol <strong className="text-slate-800">Aktivasi Akun Sekarang</strong> di dalam email.</li>
                <li>Anda akan otomatis diarahkan kembali ke halaman <strong className="text-slate-800">Login</strong>.</li>
              </ol>
            </div>

            <div className="space-y-2.5 pt-1">
              <a
                href={getWebmailUrl(registeredEmail)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs rounded-xl transition shadow-sm"
              >
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
                <span>{getWebmailLabel(registeredEmail)}</span>
              </a>

              <Link
                href="/login"
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition"
              >
                <span>Sudah Aktivasi? Lanjut ke Login</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}