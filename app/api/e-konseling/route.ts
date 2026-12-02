import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const records = await prisma.eKonseling.findMany({
      orderBy: { createdAt: 'desc' },
    });

    const formatted = records.map((item) => ({
      ...(typeof item.data_tambahan === 'object' && item.data_tambahan !== null
        ? item.data_tambahan
        : {}),
      ...item,
    }));

    return NextResponse.json({ data: formatted }, { status: 200 });
  } catch (error: any) {
    console.error('GET e-Konseling Error:', error);
    return NextResponse.json(
      { error: 'Gagal memuat data e-Konseling: ' + error.message },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const created = await prisma.eKonseling.create({
      data: {
        tanggal: body.tanggal || body.tglKonseling || new Date().toISOString().split('T')[0],
        nama_pasien: body.nama_pasien || body.namaPasien || body.nama || '-',
        jenis_kelamin: body.jenis_kelamin || body.jenisKelamin || null,
        umur: body.umur ? String(body.umur) : null,
        alamat: body.alamat || null,
        no_hp: body.no_hp || body.noTelp || body.telepon || null,
        nama_dokter: body.nama_dokter || body.namaDokter || null,
        diagnosa: body.diagnosa || null,
        riwayat_penyakit: body.riwayat_penyakit || body.riwayatPenyakit || null,
        riwayat_alergi: body.riwayat_alergi || body.riwayatAlergi || null,
        nama_obat: body.nama_obat || body.resepObat || null,
        keluhan: body.keluhan || body.keluhanPasien || null,
        tindak_lanjut: body.tindak_lanjut || body.tindakLanjut || null,
        petugas: body.petugas || body.apoteker || body.namaApoteker || null,
        user_id: body.user_id || null,
        data_tambahan: body,
      },
    });

    return NextResponse.json(
      { message: 'Data e-Konseling berhasil disimpan!', data: created },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('POST e-Konseling Error:', error);
    return NextResponse.json(
      { error: 'Gagal menyimpan data e-Konseling: ' + error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID data wajib disertakan.' }, { status: 400 });
    }

    await prisma.eKonseling.delete({ where: { id } });
    return NextResponse.json({ message: 'Data berhasil dihapus.' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Gagal menghapus data: ' + error.message },
      { status: 500 }
    );
  }
}
