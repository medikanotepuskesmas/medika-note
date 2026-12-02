import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, key] = storedHash.split(':');
  if (!salt || !key) return false;
  const hashBuffer = crypto.scryptSync(password, salt, 64);
  const keyBuffer = Buffer.from(key, 'hex');
  return crypto.timingSafeEqual(hashBuffer, keyBuffer);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email dan password wajib diisi.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await prisma.profile.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user || !verifyPassword(password, user.password)) {
      return NextResponse.json(
        { error: 'Email atau password salah.' },
        { status: 401 }
      );
    }

    if (user.is_blocked) {
      return NextResponse.json(
        { error: 'Akun Anda telah DIBLOKIR oleh Admin. Hubungi penanggung jawab!' },
        { status: 403 }
      );
    }

    if (!user.email_verified) {
      return NextResponse.json(
        { error: 'Akun Anda belum aktif. Silakan buka email Anda dan klik tautan aktivasi terlebih dahulu.' },
        { status: 403 }
      );
    }

    const { password: _, ...safeUser } = user;

    return NextResponse.json(
      { message: 'Login berhasil!', user: safeUser },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Login Error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan server: ' + error.message },
      { status: 500 }
    );
  }
}
