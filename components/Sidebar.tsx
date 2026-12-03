'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  // State Profile & Role
  const [role, setRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [loading, setLoading] = useState(true);

  // State Modal Logout
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    checkUserRole();
  }, []);

  const checkUserRole = () => {
    try {
      const storedUser = localStorage.getItem('medika_user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setRole(parsedUser.role || 'staff');
        setUserName(
          parsedUser.nama ||
            parsedUser.name ||
            parsedUser.email?.split('@')[0] ||
            'Pengguna'
        );
      }
    } catch (err) {
      console.error('Gagal memuat profil pengguna:', err);
    } finally {
      setLoading(false);
    }
  };

  const processLogout = async () => {
    setShowLogoutModal(false);
    const logoutToast = toast.loading('Memproses keluar...');
    try {
      localStorage.removeItem('medika_user');
      toast.success('Berhasil keluar!', { id: logoutToast });
      router.push('/login');
      router.refresh();
    } catch (err: any) {
      toast.error('Gagal keluar: ' + err.message, { id: logoutToast });
    }
  };

  return (
    <>
      {/* Header Floating Mobile */}
      <div className="md:hidden fixed top-3 left-3 right-3 z-40 bg-slate-900/90 backdrop-blur-xl text-white px-4 py-3 flex items-center justify-between rounded-2xl shadow-lg border border-white/10">
        <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-white p-0.5 overflow-hidden flex items-center justify-center shadow-sm shrink-0">
            <img
              src="/logo-puskesmas.png"
              alt="Logo UPTD Puskesmas Banyu Urip"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
          <div className="truncate">
            <h1 className="font-bold text-xs leading-tight text-white truncate">e-Konseling & e-PIO</h1>
            <p className="text-[10px] text-slate-400 font-medium truncate">UPTD Puskesmas Banyu Urip</p>
          </div>
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 text-slate-200 hover:text-white hover:bg-white/10 border border-white/10 transition active:scale-95 text-sm shrink-0"
        >
          <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Backdrop Gelap saat Menu Terbuka di Mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 md:hidden transition-opacity"
        />
      )}

      {/* Sidebar Floating Desktop & Mobile Slide-over */}
      <aside
        className={`fixed md:sticky top-0 md:top-3 left-0 z-50 w-64 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-slate-300 h-screen md:h-[calc(100vh-1.5rem)] md:ml-3 md:my-3 md:rounded-2xl flex flex-col justify-between p-4 shadow-2xl shadow-slate-950/20 border-r md:border border-white/10 shrink-0 transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Container Menu dengan Scrollbar */}
        <div className="space-y-5 overflow-y-auto pr-0.5">
          {/* Header App Desktop */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="hidden md:flex items-center gap-3 px-2 pt-1 pb-2 group"
          >
            <div className="w-10 h-10 rounded-full bg-white p-0.5 overflow-hidden flex items-center justify-center shadow-md shadow-black/20 group-hover:scale-105 transition-transform shrink-0">
              <img
                src="/logo-puskesmas.png"
                alt="Logo UPTD Puskesmas Banyu Urip"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="overflow-hidden">
              <h1 className="font-bold text-white text-sm tracking-tight group-hover:text-teal-300 transition truncate">
                e-Konseling & e-PIO
              </h1>
              <p className="text-[11px] text-slate-400 truncate">UPTD Puskesmas Banyu Urip</p>
            </div>
          </Link>

          {/* Profile Card Glassy */}
          <div className="bg-white/[0.05] backdrop-blur-md p-3 rounded-2xl border border-white/10 flex items-center gap-3 mt-14 md:mt-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white font-bold flex items-center justify-center text-xs shadow-sm shrink-0">
              {userName ? userName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="overflow-hidden flex-1">
              <p className="font-semibold text-xs text-white truncate">
                {userName || 'Pengguna'}
              </p>
              <span
                className={`inline-block px-2 py-0.5 text-[9px] font-bold rounded-full mt-1 uppercase tracking-wider ${
                  role === 'admin'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                    : 'bg-teal-500/20 text-teal-300 border border-teal-400/30'
                }`}
              >
                {loading ? '...' : role === 'admin' ? 'Administrator' : 'Staff'}
              </span>
            </div>
          </div>

          {/* Menu Navigasi */}
          <nav className="space-y-5 text-sm font-medium">
            {/* Utama */}
            <div>
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all duration-200 ${
                  pathname === '/'
                    ? 'bg-white/10 text-white font-semibold shadow-sm border border-white/10'
                    : 'text-slate-400 hover:bg-white/[0.05] hover:text-white hover:translate-x-1'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition ${
                      pathname === '/'
                        ? 'bg-white/5 text-slate-400 group-hover:text-white'
                        : 'bg-teal-500/20 text-teal-300'
                    }`}
                  >
                    <i className="fa-solid fa-house text-[11px]"></i>
                  </span>
                  <span>Dashboard Utama</span>
                </div>
              </Link>
            </div>

            {/* E-KONSELING */}
            <div className="space-y-1.5">
              <div className="px-3 text-[10px] font-bold text-slate-500 tracking-widest uppercase">
                e-Konseling
              </div>
              <div className="space-y-1">
                <Link
                  href="/e-konseling/tambah"
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    pathname === '/e-konseling/tambah'
                      ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white font-semibold shadow-md shadow-teal-950/50'
                      : 'text-slate-400 hover:bg-white/[0.05] hover:text-white hover:translate-x-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition ${
                        pathname === '/e-konseling/tambah'
                          ? 'bg-white/20 text-white'
                          : 'bg-white/5 text-teal-400/80 group-hover:text-teal-300'
                      }`}
                    >
                      <i className="fa-solid fa-file-circle-plus text-[11px]"></i>
                    </span>
                    <span>Tambah Data</span>
                  </div>
                </Link>

                <Link
                  href="/e-konseling/terdata"
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    pathname === '/e-konseling/terdata'
                      ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white font-semibold shadow-md shadow-teal-950/50'
                      : 'text-slate-400 hover:bg-white/[0.05] hover:text-white hover:translate-x-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition ${
                        pathname === '/e-konseling/terdata'
                          ? 'bg-white/20 text-white'
                          : 'bg-white/5 text-teal-400/80 group-hover:text-teal-300'
                      }`}
                    >
                      <i className="fa-solid fa-list-check text-[11px]"></i>
                    </span>
                    <span>Data Terdata</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* E-PIO */}
            <div className="space-y-1.5">
              <div className="px-3 text-[10px] font-bold text-slate-500 tracking-widest uppercase">
                e-PIO (Info Obat)
              </div>
              <div className="space-y-1">
                <Link
                  href="/e-pio/tambah"
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    pathname === '/e-pio/tambah'
                      ? 'bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-semibold shadow-md shadow-cyan-950/50'
                      : 'text-slate-400 hover:bg-white/[0.05] hover:text-white hover:translate-x-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition ${
                        pathname === '/e-pio/tambah'
                          ? 'bg-white/20 text-white'
                          : 'bg-white/5 text-cyan-400/80 group-hover:text-cyan-300'
                      }`}
                    >
                      <i className="fa-solid fa-file-medical text-[11px]"></i>
                    </span>
                    <span>Tambah Data</span>
                  </div>
                </Link>

                <Link
                  href="/e-pio/terdata"
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    pathname === '/e-pio/terdata'
                      ? 'bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-semibold shadow-md shadow-cyan-950/50'
                      : 'text-slate-400 hover:bg-white/[0.05] hover:text-white hover:translate-x-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition ${
                        pathname === '/e-pio/terdata'
                          ? 'bg-white/20 text-white'
                          : 'bg-white/5 text-cyan-400/80 group-hover:text-cyan-300'
                      }`}
                    >
                      <i className="fa-solid fa-box-archive text-[11px]"></i>
                    </span>
                    <span>Data Terdata</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* KHUSUS ADMIN */}
            {role === 'admin' && (
              <div className="space-y-1.5">
                <div className="px-3 text-[10px] font-bold text-slate-500 tracking-widest uppercase">
                  Administrator
                </div>
                <Link
                  href="/admin/users"
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    pathname === '/admin/users'
                      ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white font-semibold shadow-md shadow-rose-950/50'
                      : 'text-rose-300/90 hover:bg-rose-500/10 hover:text-rose-200 hover:translate-x-1'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition ${
                      pathname === '/admin/users'
                        ? 'bg-white/20 text-white'
                        : 'bg-rose-500/15 text-rose-400'
                    }`}
                  >
                    <i className="fa-solid fa-user-shield text-[11px]"></i>
                  </span>
                  <span>Kelola Akun & Blokir</span>
                </Link>
              </div>
            )}
          </nav>
        </div>

        {/* Tombol Log Out */}
        <div className="pt-3 shrink-0">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-white/[0.04] hover:bg-rose-600 border border-white/10 hover:border-rose-500 text-slate-300 hover:text-white font-semibold text-xs rounded-xl transition-all duration-200"
          >
            <i className="fa-solid fa-right-from-bracket text-[11px]"></i>
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* MODAL DIALOG KONFIRMASI LOGOUT */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-lg shrink-0">
                <i className="fa-solid fa-right-from-bracket"></i>
              </div>
              <h3 className="font-bold text-slate-800 text-base">Konfirmasi Log Out</h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Apakah Anda yakin ingin keluar dari aplikasi e-Konseling & e-PIO?
            </p>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition"
              >
                Batal
              </button>
              <button
                onClick={processLogout}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl transition shadow-md"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}