'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import toast from 'react-hot-toast';

interface UserProfile {
  id: string;
  email: string;
  nama: string;
  role: string;
  is_blocked: boolean;
  createdAt: string;
}

export default function AdminUsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('medika_user');
    if (!storedUser) {
      router.replace('/login');
      return;
    }

    try {
      const parsed = JSON.parse(storedUser);
      if (parsed.role !== 'admin') {
        toast.error('Akses ditolak! Halaman ini khusus Administrator.');
        router.replace('/');
        return;
      }
      setCurrentUserId(parsed.id || '');
      fetchUsers();
    } catch {
      router.replace('/login');
    }
  }, [router]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/users');
      const result = await res.json();
      if (!res.ok) {
        toast.error(result.error || 'Gagal memuat daftar pengguna');
        return;
      }
      setUsers(result.users || []);
    } catch (err: any) {
      toast.error('Terjadi kesalahan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleBlock = async (user: UserProfile) => {
    if (user.id === currentUserId) {
      toast.error('Anda tidak dapat memblokir akun Anda sendiri.');
      return;
    }

    setUpdatingId(user.id);
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: user.id,
          is_blocked: !user.is_blocked,
        }),
      });

      const result = await res.json();
      if (!res.ok) {
        toast.error(result.error || 'Gagal mengubah status blokir');
        return;
      }

      toast.success(
        !user.is_blocked
          ? `Akun ${user.nama} berhasil diblokir.`
          : `Blokir akun ${user.nama} telah dibuka.`
      );
      fetchUsers();
    } catch (err: any) {
      toast.error('Gagal memperbarui status: ' + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleToggleRole = async (user: UserProfile) => {
    if (user.id === currentUserId) {
      toast.error('Anda tidak dapat mengubah role akun Anda sendiri.');
      return;
    }

    const newRole = user.role === 'admin' ? 'staff' : 'admin';
    setUpdatingId(user.id);
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: user.id,
          role: newRole,
        }),
      });

      const result = await res.json();
      if (!res.ok) {
        toast.error(result.error || 'Gagal mengubah role pengguna');
        return;
      }

      toast.success(`Role ${user.nama} diubah menjadi ${newRole.toUpperCase()}.`);
      fetchUsers();
    } catch (err: any) {
      toast.error('Gagal memperbarui role: ' + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-100 overflow-x-hidden">
      <Sidebar />

      <main className="flex-1 p-3 pt-20 md:p-8 w-full max-w-6xl mx-auto space-y-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              Kelola Akun & Hak Akses Pengguna
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Atur role Administrator/Staff serta blokir akses akun pengguna yang tidak aktif.
            </p>
          </div>
          <button
            onClick={fetchUsers}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs transition self-start sm:self-auto"
          >
            <i className="fa-solid fa-rotate mr-1.5"></i>
            Refresh Data
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-slate-500 text-sm font-medium">
              <i className="fa-solid fa-circle-notch animate-spin mr-2 text-cyan-700"></i>
              Memuat daftar akun...
            </div>
          ) : users.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm">
              Belum ada akun terdaftar.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase">
                    <th className="py-3.5 px-4">Nama Lengkap</th>
                    <th className="py-3.5 px-4">Email</th>
                    <th className="py-3.5 px-4">Role</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3.5 px-4 font-bold text-slate-800">
                        {user.nama}
                        {user.id === currentUserId && (
                          <span className="ml-2 px-2 py-0.5 text-[10px] bg-cyan-100 text-cyan-800 rounded-full">
                            Anda
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{user.email}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                            user.role === 'admin'
                              ? 'bg-rose-100 text-rose-700'
                              : 'bg-teal-100 text-teal-700'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {user.is_blocked ? (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-100 text-red-700">
                            DIBLOKIR
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                            AKTIF
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <button
                          disabled={updatingId === user.id || user.id === currentUserId}
                          onClick={() => handleToggleRole(user)}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition disabled:opacity-40"
                        >
                          Jadikan {user.role === 'admin' ? 'Staff' : 'Admin'}
                        </button>
                        <button
                          disabled={updatingId === user.id || user.id === currentUserId}
                          onClick={() => handleToggleBlock(user)}
                          className={`px-3 py-1.5 font-bold rounded-lg text-white transition disabled:opacity-40 ${
                            user.is_blocked
                              ? 'bg-emerald-600 hover:bg-emerald-700'
                              : 'bg-rose-600 hover:bg-rose-700'
                          }`}
                        >
                          {user.is_blocked ? 'Buka Blokir' : 'Blokir Akun'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}