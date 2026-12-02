import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get('token');
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  if (!token) {
    return NextResponse.redirect(`${baseUrl}/login?verify=invalid`);
  }

  try {
    const user = await prisma.profile.findUnique({
      where: { verification_token: token },
    });

    if (!user) {
      return NextResponse.redirect(`${baseUrl}/login?verify=invalid`);
    }

    if (user.verification_expires && user.verification_expires < new Date()) {
      return NextResponse.redirect(`${baseUrl}/login?verify=expired`);
    }

    await prisma.profile.update({
      where: { id: user.id },
      data: {
        email_verified: true,
        verification_token: null,
        verification_expires: null,
      },
    });

    return NextResponse.redirect(`${baseUrl}/login?verify=success`);
  } catch (error) {
    console.error('Verify Error:', error);
    return NextResponse.redirect(`${baseUrl}/login?verify=error`);
  }
}