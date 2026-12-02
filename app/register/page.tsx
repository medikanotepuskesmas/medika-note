'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nama, setNama] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama,
          email,
          password,
          role: 'staff',
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.error || 'Registrasi gagal. Email mungkin sudah terdaftar.');
      } else {
        toast.success('Registrasi berhasil! Silakan login dengan akun Anda.');
        router.push('/login');
      }
    } catch (err: any) {
      toast.error('Terjadi kesalahan: ' + (err.message || 'Gagal terhubung ke server'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200 w-full max-w-md">
        <h2 className="text-2xl font-bold text-cyan-800 text-center mb-1">
          Registrasi Akun
        </h2>
        <p className="text-xs text-slate-600 text-center mb-6 font-medium">
          e-Konseling & e-PIO UPTD Puskesmas Banyu Urip
        </p>

        <form onSubmit={handleRegister} className="space-y-4">
          {/* NAMA LENGKAP */}
          <div>
            <label className="block text-sm font-bold text-cyan-800 mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 bg-white focus:ring-2 focus:ring-cyan-600 outline-none font-medium"
              placeholder="Nama Anda"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-sm font-bold text-cyan-800 mb-1">
              Email Valid
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 bg-white focus:ring-2 focus:ring-cyan-600 outline-none font-medium"
              placeholder="email@puskesmas.com"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm font-bold text-cyan-800 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 pr-10 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 bg-white focus:ring-2 focus:ring-cyan-600 outline-none font-medium"
                placeholder="Minimal 6 karakter"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-cyan-800 transition"
              >
                <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-cyan-700 hover:bg-cyan-800 text-white font-bold rounded-lg shadow transition disabled:opacity-50 mt-2"
          >
            {loading ? 'Mendaftarkan Akun...' : 'Daftar Akun'}
          </button>
        </form>

        <p className="text-xs text-center text-slate-700 mt-5">
          Sudah punya akun?{' '}
          <a href="/login" className="text-cyan-800 font-bold hover:underline">
            Login di sini
          </a>
        </p>
      </div>
    </div>
  );
}