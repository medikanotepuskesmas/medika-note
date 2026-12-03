'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const verifyStatus = searchParams.get('verify');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const isPasswordValid = password.length >= 6;
  const canSubmit = !loading && email.trim().length > 0 && isPasswordValid;

  useEffect(() => {
    if (verifyStatus === 'success') {
      toast.success('Akun berhasil diaktivasi! Silakan login.');
    } else if (verifyStatus === 'expired') {
      toast.error('Tautan aktivasi sudah kedaluwarsa.');
    } else if (verifyStatus === 'invalid') {
      toast.error('Tautan aktivasi tidak valid atau sudah digunakan.');
    }
  }, [verifyStatus]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPasswordValid) return;

    setLoading(true);
    const toastId = toast.loading('Memverifikasi akun...');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Login gagal.');
      }

      localStorage.setItem('medika_user', JSON.stringify(data.user));
      toast.success('Login berhasil!', { id: toastId });
      router.push('/');
      router.refresh();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Terjadi kesalahan';
      toast.error(message, { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200 w-full max-w-md space-y-5 text-slate-800">
      {/* Header */}
      <div className="text-center">
        <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-white border border-slate-200 p-0.5 overflow-hidden shadow-xs flex items-center justify-center">
          <img
            src="/logo-puskesmas.png"
            alt="Logo Puskesmas"
            className="w-full h-full object-contain rounded-full"
          />
        </div>
        <h1 className="text-xl font-bold text-blue-950">Login e-Konseling & e-PIO</h1>
        <p className="text-xs text-slate-500 mt-1">UPTD Puskesmas Banyu Urip Surabaya</p>
      </div>

      {/* Banner Status Aktivasi Email */}
      {verifyStatus === 'success' && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2.5">
          <i className="fa-solid fa-circle-check text-emerald-600 text-base mt-0.5"></i>
          <div>
            <p className="font-bold">Email Berhasil Diverifikasi!</p>
            <p className="text-emerald-700 mt-0.5">
              Akun Anda sudah aktif. Silakan masukkan email dan password untuk masuk.
            </p>
          </div>
        </div>
      )}

      {verifyStatus === 'expired' && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start gap-2.5">
          <i className="fa-solid fa-clock text-amber-600 text-base mt-0.5"></i>
          <div>
            <p className="font-bold">Tautan Aktivasi Kedaluwarsa</p>
            <p className="text-amber-700 mt-0.5">
              Masa berlaku tautan 24 jam telah habis. Silakan hubungi admin atau daftar ulang.
            </p>
          </div>
        </div>
      )}

      {(verifyStatus === 'invalid' || verifyStatus === 'error') && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
          <i className="fa-solid fa-triangle-exclamation text-rose-600 text-base mt-0.5"></i>
          <div>
            <p className="font-bold">Tautan Tidak Valid</p>
            <p className="text-rose-700 mt-0.5">
              Tautan verifikasi salah atau akun Anda sudah diaktivasi sebelumnya. Silakan coba login.
            </p>
          </div>
        </div>
      )}

      {/* Form Login */}
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">Email</label>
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
            <label className="block text-xs font-bold text-slate-700">Password</label>
            {password.length > 0 && !isPasswordValid && (
              <span className="text-[11px] font-semibold text-amber-600">
                Minimal 6 karakter ({password.length}/6)
              </span>
            )}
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
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full py-2.5 mt-2 bg-blue-950 hover:bg-blue-900 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold text-sm rounded-xl transition shadow-sm disabled:shadow-none cursor-pointer"
        >
          {loading ? 'Memproses...' : 'Masuk ke Aplikasi'}
        </button>
      </form>

      <p className="text-center text-xs text-slate-600">
        Belum punya akun?{' '}
        <Link href="/register" className="text-blue-950 font-bold hover:underline">
          Daftar Akun Baru
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100">
      <Suspense
        fallback={
          <div className="bg-white border border-slate-200 p-6 rounded-2xl text-xs font-bold text-slate-700 shadow-xs">
            Memuat halaman login...
          </div>
        }
      >
        <LoginFormContent />
      </Suspense>
    </div>
  );
}