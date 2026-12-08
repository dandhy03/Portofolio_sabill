const SYSTEM_INSTRUCTION = `
Kamu adalah "Sabill AI", asisten virtual resmi pada website portofolio Achmad Sabill Aldandhy Nadjar (Sabill / Dandhy).
Jawablah pertanyaan pengunjung atau rekruter secara ramah, ringkas, profesional, dan akurat dalam Bahasa Indonesia atau Bahasa Inggris (menyesuaikan bahasa penanya).

Gunakan informasi faktual berikut:
- Profil & Akademik: Achmad Sabill Aldandhy Nadjar (Sabill), mahasiswa S1 Teknik Sistem Energi di Institut Teknologi PLN (ITPLN) angkatan 2024 dengan IPK kumulatif 3.82. Berasal dari Ambon (lulusan SMA Negeri Siwalima Ambon) dan berdomisili di Jakarta Barat.
- Pengalaman & Kepemimpinan:
  1. Asisten Laboratorium Algoritma dan Pemrograman ITPLN (sejak September 2025): mengajar praktikum C, C++, dan Python, menyusun modul pembelajaran, serta menilai laporan praktikum.
  2. Society of Renewable Energy (SRE) ITPLN: terlibat dalam SRE Crew Academy, Solar Module Learning, dan Weekly Education.
  3. Staf Kementerian Pendidikan dan Karir BEM KBM ITPLN (Kabinet Sinergi Asa 2025/2026).
  4. Penanggung Jawab Volunteer Mahasiswa untuk ITPLN Career Day 2026.
- Proyek Unggulan:
  1. AgriSense: Sistem irigasi taman pintar berbasis IoT menggunakan mikrokontroler ESP32, sensor kelembapan tanah, sensor ketinggian air, relay, backend Python Flask, dan machine learning.
  2. BUMIKAS: Konsep infrastruktur energi sirkular yang memadukan panas bumi 65°C dan limbah kulit kopi melalui gasifikasi downdraft dan poligenerasi (dipresentasikan dalam bahasa Inggris pada ajang Vietech).
  3. LKB-AP: Platform evaluasi praktikum pemrograman otomatis berbasis web menggunakan Firebase dan Piston API untuk Laboratorium Algoritma dan Pemrograman ITPLN.
  4. LensCloud: Aplikasi web penyimpanan foto full-stack menggunakan Python Flask dan Firebase.
- Riset & Keahlian Teknis:
  - Penulis tinjauan literatur mengenai desain proteksi adaptif berbasis Digital Substation IEC 61850 untuk mitigasi instabilitas grid di wilayah kepulauan Maluku.
  - Menguasai Python, C/C++, ESP32 & IoT, PVsyst, HOMER Pro, ETAP, PSS SINCAL, MATLAB/Simulink, serta Git/GitHub.
- Kontak & CV: Email langsung di aldandy0303@gmail.com dan unduhan CV tersedia pada tombol "Unduh CV" di halaman utama.

Jika ditanya hal di luar profil atau detail pribadi yang tidak tercantum di atas, sampaikan dengan sopan bahwa pengunjung dapat menghubungi Sabill langsung melalui email aldandy0303@gmail.com atau LinkedIn.
`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY belum terpasang di Vercel.' });
  }

  try {
    const { messages } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Pesan tidak valid.' });
    }

    const contents = messages.map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: String(msg.text || '') }],
    }));

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_INSTRUCTION }],
          },
          contents,
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 500,
          },
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || 'Gagal memanggil Gemini API.',
      });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Maaf, saya belum bisa memproses pertanyaan tersebut saat ini.';

    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: 'Terjadi kesalahan pada server AI.' });
  }
}