import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendActivationEmail } from '@/lib/mailer';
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
        { error: 'Email ini sudah terdaftar! Silakan cek email aktivasi atau Login.' },
        { status: 409 }
      );
    }

    const totalUsers = await prisma.profile.count();
    const assignedRole = totalUsers === 0 ? 'admin' : role || 'staff';

    // Generate token aktivasi berlaku 24 jam
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const newUser = await prisma.profile.create({
      data: {
        nama: nama.trim(),
        email: normalizedEmail,
        password: hashPassword(password),
        role: assignedRole,
        is_blocked: false,
        email_verified: false,
        verification_token: verificationToken,
        verification_expires: verificationExpires,
      },
    });

    try {
      await sendActivationEmail(normalizedEmail, nama.trim(), verificationToken);
    } catch (mailError) {
      // Hapus user jika email gagal terkirim agar user bisa mendaftar ulang
      await prisma.profile.delete({ where: { id: newUser.id } });
      console.error('SMTP Error:', mailError);
      return NextResponse.json(
        { error: 'Gagal mengirim email aktivasi. Pastikan alamat email valid dan konfigurasi SMTP benar.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: 'Registrasi berhasil! Silakan cek kotak masuk (atau folder Spam) email Anda untuk aktivasi akun.',
      },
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