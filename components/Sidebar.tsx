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
      {/* Header Top Bar Mobile (Putih Polos & Menempel) */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white text-slate-800 px-4 py-3 flex items-center justify-between border-b border-slate-200 shadow-xs">
        <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-white border border-slate-200 p-0.5 overflow-hidden flex items-center justify-center shrink-0">
            <img
              src="/logo-puskesmas.png"
              alt="Logo UPTD Puskesmas Banyu Urip"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
          <div className="truncate">
            <h1 className="font-bold text-xs leading-tight text-blue-950 truncate">e-Konseling & e-PIO</h1>
            <p className="text-[10px] text-slate-500 font-medium truncate">UPTD Puskesmas Banyu Urip</p>
          </div>
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 text-blue-950 hover:bg-blue-950 hover:text-white border border-slate-200 transition text-sm shrink-0"
        >
          <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Backdrop Gelap saat Menu Terbuka di Mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-40 md:hidden transition-opacity"
        />
      )}

      {/* Sidebar Putih Polos Menempel Penuh */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 w-64 bg-white text-slate-700 h-screen flex flex-col justify-between p-4 border-r border-slate-200 shrink-0 transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Container Menu tanpa Horizontal Scrollbar */}
        <div className="space-y-5 overflow-y-auto overflow-x-hidden">
          {/* Header App Desktop */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="hidden md:flex items-center gap-3 px-2 pt-1 pb-3 border-b border-slate-100 group"
          >
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 p-0.5 overflow-hidden flex items-center justify-center shadow-xs shrink-0">
              <img
                src="/logo-puskesmas.png"
                alt="Logo UPTD Puskesmas Banyu Urip"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="overflow-hidden">
              <h1 className="font-bold text-blue-950 text-sm tracking-tight truncate">
                e-Konseling & e-PIO
              </h1>
              <p className="text-[11px] text-slate-500 truncate">UPTD Puskesmas Banyu Urip</p>
            </div>
          </Link>

          {/* Profile Card Formal */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 flex items-center gap-3 mt-14 md:mt-0">
            <div className="w-9 h-9 rounded-lg bg-blue-950 text-white font-bold flex items-center justify-center text-xs shrink-0">
              {userName ? userName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="overflow-hidden flex-1">
              <p className="font-bold text-xs text-slate-800 truncate">
                {userName || 'Pengguna'}
              </p>
              <span
                className={`inline-block px-2 py-0.5 text-[9px] font-bold rounded-md mt-1 uppercase tracking-wider ${
                  role === 'admin'
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : 'bg-blue-950/10 text-blue-950 border border-blue-950/20'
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
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-colors duration-150 ${
                  pathname === '/'
                    ? 'bg-blue-950 text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:bg-blue-950/5 hover:text-blue-950'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                    pathname === '/'
                      ? 'bg-white/15 text-white'
                      : 'bg-slate-100 text-slate-500 group-hover:bg-blue-950/10 group-hover:text-blue-950'
                  }`}
                >
                  <i className="fa-solid fa-house text-[11px]"></i>
                </span>
                <span className="truncate">Dashboard Utama</span>
              </Link>
            </div>

            {/* E-KONSELING */}
            <div className="space-y-1.5">
              <div className="px-3 text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                e-Konseling
              </div>
              <div className="space-y-1">
                <Link
                  href="/e-konseling/tambah"
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-xs transition-colors duration-150 ${
                    pathname === '/e-konseling/tambah'
                      ? 'bg-blue-950 text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:bg-blue-950/5 hover:text-blue-950'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                      pathname === '/e-konseling/tambah'
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-blue-950/10 group-hover:text-blue-950'
                    }`}
                  >
                    <i className="fa-solid fa-file-circle-plus text-[11px]"></i>
                  </span>
                  <span className="truncate">Tambah Data</span>
                </Link>

                <Link
                  href="/e-konseling/terdata"
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-xs transition-colors duration-150 ${
                    pathname === '/e-konseling/terdata'
                      ? 'bg-blue-950 text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:bg-blue-950/5 hover:text-blue-950'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                      pathname === '/e-konseling/terdata'
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-blue-950/10 group-hover:text-blue-950'
                    }`}
                  >
                    <i className="fa-solid fa-list-check text-[11px]"></i>
                  </span>
                  <span className="truncate">Data Terdata</span>
                </Link>
              </div>
            </div>

            {/* E-PIO */}
            <div className="space-y-1.5">
              <div className="px-3 text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                e-PIO (Info Obat)
              </div>
              <div className="space-y-1">
                <Link
                  href="/e-pio/tambah"
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-xs transition-colors duration-150 ${
                    pathname === '/e-pio/tambah'
                      ? 'bg-blue-950 text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:bg-blue-950/5 hover:text-blue-950'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                      pathname === '/e-pio/tambah'
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-blue-950/10 group-hover:text-blue-950'
                    }`}
                  >
                    <i className="fa-solid fa-file-medical text-[11px]"></i>
                  </span>
                  <span className="truncate">Tambah Data</span>
                </Link>

                <Link
                  href="/e-pio/terdata"
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-xs transition-colors duration-150 ${
                    pathname === '/e-pio/terdata'
                      ? 'bg-blue-950 text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:bg-blue-950/5 hover:text-blue-950'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                      pathname === '/e-pio/terdata'
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-blue-950/10 group-hover:text-blue-950'
                    }`}
                  >
                    <i className="fa-solid fa-box-archive text-[11px]"></i>
                  </span>
                  <span className="truncate">Data Terdata</span>
                </Link>
              </div>
            </div>

            {/* KHUSUS ADMIN */}
            {role === 'admin' && (
              <div className="space-y-1.5">
                <div className="px-3 text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                  Administrator
                </div>
                <Link
                  href="/admin/users"
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-xs transition-colors duration-150 ${
                    pathname === '/admin/users'
                      ? 'bg-blue-950 text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:bg-blue-950/5 hover:text-blue-950'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                      pathname === '/admin/users'
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-blue-950/10 group-hover:text-blue-950'
                    }`}
                  >
                    <i className="fa-solid fa-user-shield text-[11px]"></i>
                  </span>
                  <span className="truncate">Kelola Akun & Blokir</span>
                </Link>
              </div>
            )}
          </nav>
        </div>

        {/* Tombol Log Out */}
        <div className="pt-3 border-t border-slate-100 shrink-0">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-slate-100 hover:bg-rose-600 border border-slate-200 hover:border-rose-600 text-slate-700 hover:text-white font-semibold text-xs rounded-xl transition-colors duration-150 cursor-pointer"
          >
            <i className="fa-solid fa-right-from-bracket text-[11px]"></i>
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* MODAL DIALOG KONFIRMASI LOGOUT */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-lg shrink-0">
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
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={processLogout}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl transition shadow-sm cursor-pointer"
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