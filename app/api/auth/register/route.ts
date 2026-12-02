import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nama, email, password, role } = body;

    if (!nama || !email || !password) {
      return NextResponse.json(
        { error: 'Nama, email, dan password wajib diisi.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await prisma.profile.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email ini sudah terdaftar! Silakan gunakan email lain atau Login.' },
        { status: 409 }
      );
    }

    const totalUsers = await prisma.profile.count();
    const assignedRole = totalUsers === 0 ? 'admin' : role || 'staff';

    const newUser = await prisma.profile.create({
      data: {
        nama: nama.trim(),
        email: normalizedEmail,
        password: hashPassword(password),
        role: assignedRole,
        is_blocked: false,
      },
    });

    const { password: _, ...safeUser } = newUser;

    return NextResponse.json(
      { message: 'Registrasi berhasil!', user: safeUser },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Terjadi kesalahan pada server';
    console.error('Register Error:', error);
    return NextResponse.json(
      { error: 'Gagal mendaftarkan akun: ' + message },
      { status: 500 }
    );
  }
}
