import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_APP_PASSWORD,
  },
});

export async function sendActivationEmail(toEmail: string, nama: string, token: string) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const activationLink = `${baseUrl}/api/auth/verify?token=${token}`;

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #0f172a, #0e7490); padding: 24px; text-align: center; color: #ffffff;">
        <h2 style="margin: 0; font-size: 18px;">Aktivasi Akun e-Konseling & e-PIO</h2>
        <p style="margin: 6px 0 0; font-size: 12px; color: #cbd5e1;">UPTD Puskesmas Banyu Urip Surabaya</p>
      </div>
      <div style="padding: 24px; color: #334155; font-size: 14px; line-height: 1.6;">
        <p>Halo <strong>${nama}</strong>,</p>
        <p>Terima kasih telah mendaftar di aplikasi <strong>e-Konseling & e-PIO</strong>. Klik tombol di bawah ini untuk mengaktifkan akun Anda:</p>
        <div style="text-align: center; margin: 28px 0;">
          <a href="${activationLink}" style="background-color: #0d9488; color: #ffffff; text-decoration: none; padding: 12px 26px; border-radius: 8px; font-weight: bold; display: inline-block;">
            Aktivasi Akun Sekarang
          </a>
        </div>
        <p style="font-size: 12px; color: #64748b;">
          Link aktivasi ini berlaku selama <strong>24 jam</strong>. Jika tombol tidak berfungsi, salin dan buka tautan berikut di browser:<br/>
          <a href="${activationLink}" style="color: #0284c7; word-break: break-all;">${activationLink}</a>
        </p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"e-Konseling & e-PIO Puskesmas Banyu Urip" <${process.env.SMTP_EMAIL}>`,
    to: toEmail,
    subject: 'Aktivasi Akun - e-Konseling & e-PIO Puskesmas Banyu Urip',
    html: htmlContent,
  });
}