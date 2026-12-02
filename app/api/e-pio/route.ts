import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const records = await prisma.ePIO.findMany({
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
    console.error('GET e-PIO Error:', error);
    return NextResponse.json(
      { error: 'Gagal memuat data e-PIO: ' + error.message },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const created = await prisma.ePIO.create({
      data: {
        tanggal: body.tanggal || body.tglPertanyaan || new Date().toISOString().split('T')[0],
        jam: body.jam || body.waktu || null,
        metode: body.metode || body.metodePenyampaian || null,
        nama_penanya: body.nama_penanya || body.namaPenanya || body.nama || '-',
        status_penanya: body.status_penanya || body.statusPenanya || body.status || null,
        no_hp: body.no_hp || body.noTelp || body.telepon || null,
        jenis_pertanyaan: body.jenis_pertanyaan || body.jenisPertanyaan || body.jenis || null,
        uraian_pertanyaan: body.uraian_pertanyaan || body.uraianPertanyaan || body.pertanyaan || null,
        jawaban: body.jawaban || body.jawabanPIO || null,
        referensi: body.referensi || body.pustaka || null,
        petugas: body.petugas || body.apoteker || null,
        user_id: body.user_id || null,
        data_tambahan: body,
      },
    });

    return NextResponse.json(
      { message: 'Data e-PIO berhasil disimpan!', data: created },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('POST e-PIO Error:', error);
    return NextResponse.json(
      { error: 'Gagal menyimpan data e-PIO: ' + error.message },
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

    await prisma.ePIO.delete({ where: { id } });
    return NextResponse.json({ message: 'Data berhasil dihapus.' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Gagal menghapus data: ' + error.message },
      { status: 500 }
    );
  }
}
