import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const users = await prisma.profile.findMany({
      orderBy: { created_at: 'desc' },
      select: {
        id: true,
        email: true,
        nama: true,
        role: true,
        is_blocked: true,
        created_at: true,
      },
    });
    return NextResponse.json({ users }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Gagal memuat daftar pengguna: ' + error.message },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, is_blocked, role } = body;

    if (!id) {
      return NextResponse.json({ error: 'ID pengguna wajib diisi.' }, { status: 400 });
    }

    const updated = await prisma.profile.update({
      where: { id },
      data: {
        ...(typeof is_blocked === 'boolean' ? { is_blocked } : {}),
        ...(role ? { role } : {}),
      },
    });

    const { password: _, ...safeUser } = updated;
    return NextResponse.json({ user: safeUser }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Gagal memperbarui akun: ' + error.message },
      { status: 500 }
    );
  }
}
