import json
from typing import Tuple
from models import (
    Experience,
    Profile,
    ResearchProjectAchievement,
    SkillCertification,
    db,
)


def seed_cv_data(clear_existing: bool = False) -> Tuple[int, int, int]:
    """Populate SQL tables with Achmad Sabill Aldandhy Nadjar's complete CV data."""
    if clear_existing:
        # Clear and re-seed portfolio tables idempotently (preserve contact_messages)
        Profile.query.delete()
        ResearchProjectAchievement.query.delete()
        Experience.query.delete()
        SkillCertification.query.delete()

    highlights = [
        {"value": "3.84 / 4.00", "label": "IPK Kumulatif — S1 Teknik Sistem Energi ITPLN"},
        {"value": "Silver Medalist", "label": "Vietech International Paper & Expo 2026"},
        {"value": "Vice President", "label": "Society of Renewable Energy (SRE) IT-PLN"},
    ]

    profile = Profile(
        name="Achmad Sabill Aldandhy Nadjar",
        headline="PORTOFOLIO TEKNIK",
        summary=(
            "Mahasiswa S1 Teknik Sistem Energi yang memiliki kombinasi pengalaman di bidang akademis, "
            "teknis, serta pemrograman menggunakan Python dan C/C++, dengan ketertarikan mendalam pada "
            "Internet of Things (IoT), Machine Learning, Microgrid, otomatisasi, dan manajemen energi."
        ),
        university="Institut Teknologi PLN",
        major="S1 Teknik Sistem Energi",
        education_period="2024 – 2028",
        gpa="3.84",
        high_school="SMA Negeri Siwalima Ambon",
        high_school_major="Matematika dan Ilmu Pengetahuan Alam",
        high_school_period="2021 – 2024",
        email="aldandy0303@gmail.com",
        phone="+62 822-9985-7767",
        linkedin="https://www.linkedin.com/search/results/people/?keywords=Achmad%20Sabill%20Aldandhy%20Nadjar",
        highlights_json=json.dumps(highlights, ensure_ascii=False),
    )
    db.session.add(profile)

    research_projects_achievements = [
        {
            "entry_type": "project",
            "status": "ON PROGRESS",
            "title": "AgriSense — Smart Garden & Automated Irrigation System",
            "organizer": "Proyek Mandiri IoT, Machine Learning & SQL Database",
            "period": "2026 – Sekarang",
            "description": (
                "Sistem penyiraman tanaman cerdas berbasis ESP32 dengan mode operasi ganda "
                "(Manual dan Otomatis berbasis Machine Learning), terintegrasi dengan database SQL "
                "untuk pencatatan historis data cuaca, suhu, kelembapan udara, dan kelembapan tanah."
            ),
            "tags": ["ESP32", "Python", "Machine Learning", "SQL", "IoT", "C/C++"],
        },
        {
            "entry_type": "achievement",
            "status": "SILVER MEDALIST & TOP 5 BEST PAPER",
            "title": "International Paper and Expo Competition Vietech 2026",
            "organizer": "Universitas Diponegoro",
            "period": "2026",
            "description": (
                'Karya tulis ilmiah berjudul "BUMIKAS: Energy-Self-Sufficient Village Transition '
                'Solution Via Geothermal-Assisted Coffee Waste Gasification for Sustainable Syngas Production".'
            ),
            "tags": ["Geothermal", "Gasification", "Bioenergy", "Best Paper"],
        },
        {
            "entry_type": "research",
            "status": "PERAIH HIBAH PENELITIAN",
            "title": "Student Research Challenge — Institut Teknologi PLN",
            "organizer": "Institut Teknologi PLN",
            "period": "2026 – 2027",
            "description": (
                'Penelitian berjudul "Pengaruh Konsentrasi Dosis Fe3O4 Nanoparticle Sebagai '
                'Pengurai Warna Limbah Tekstil Berbasis Koagulasi-Flokulasi".'
            ),
            "tags": ["Fe3O4 Nanoparticle", "Koagulasi-Flokulasi", "Riset Material"],
        },
        {
            "entry_type": "achievement",
            "status": "TOP 5 PEREMPAT FINALIS",
            "title": "Lomba Debat Legislatif",
            "organizer": "Universitas Negeri Semarang (UNNES)",
            "period": "",
            "description": (
                "Meraih peringkat Top 5 Perempat Finalis dalam kompetisi Lomba Debat Legislatif "
                "tingkat nasional di Universitas Negeri Semarang."
            ),
            "tags": ["Debat Legislatif", "Public Speaking", "Analisis Kebijakan"],
        },
        {
            "entry_type": "achievement",
            "status": "ANGGOTA PASKIBRAKA",
            "title": "Paskibraka Kota Ambon",
            "organizer": "Pemerintah Kota Ambon",
            "period": "2023",
            "description": (
                "Terpilih dan bertugas sebagai Anggota Pasukan Pengibar Bendera Pusaka (Paskibraka) "
                "tingkat Kota Ambon tahun 2023."
            ),
            "tags": ["Kepemimpinan", "Kedisiplinan", "Kerja Tim"],
        },
        {
            "entry_type": "achievement",
            "status": "SILVER MEDALIST & FINALIS",
            "title": "Olimpiade Sains Kota (OSK) Matematika Kota Ambon",
            "organizer": "Olimpiade Sains Nasional — Tingkat Kota Ambon",
            "period": "2022 – 2023",
            "description": (
                "Meraih Silver Medal OSK Matematika Kota Ambon tahun 2023 serta menjadi Finalis "
                "OSK Matematika Kota Ambon tahun 2022."
            ),
            "tags": ["Matematika", "Olimpiade Sains", "Problem Solving"],
        },
    ]

    for order, item in enumerate(research_projects_achievements, start=1):
        db.session.add(
            ResearchProjectAchievement(
                entry_type=item["entry_type"],
                status=item["status"],
                title=item["title"],
                organizer=item["organizer"],
                period=item["period"],
                description=item["description"],
                tags_json=json.dumps(item["tags"], ensure_ascii=False),
                display_order=order,
            )
        )

    experiences = [
        # Work Experience (1)
        {
            "category": "work",
            "role": "Asisten Laboratorium",
            "organization": "Laboratorium Algoritma dan Pemrograman — Institut Teknologi PLN",
            "period": "2025 – Sekarang",
            "description": (
                "Memfasilitasi instruksi teknis dan debugging kode menggunakan Python serta C/C++ "
                "untuk memastikan akurasi logika algoritma dan pemahaman struktur data mahasiswa."
            ),
        },
        # Organization Experiences (5)
        {
            "category": "organization",
            "role": "Vice President",
            "organization": "Society of Renewable Energy (SRE) IT-PLN",
            "period": "Agustus 2026 – Sekarang",
            "description": (
                "Mengoordinasikan, memantau, dan memastikan program yang dilaksanakan oleh seluruh "
                "departemen berjalan selaras dengan visi dan misi organisasi SRE IT-PLN."
            ),
        },
        {
            "category": "organization",
            "role": "Kepala Departemen Pendidikan, Riset, Teknologi dan Karir (Penristek)",
            "organization": "Himpunan Mahasiswa Teknik Sistem Energi (HIMSNER) IT-PLN",
            "period": "November 2026 – Sekarang",
            "description": (
                "Mengoordinasikan dan menjalankan program pengembangan akademik, penelitian, teknologi, "
                "dan karir mahasiswa guna meningkatkan kualitas sumber daya manusia serta pencapaian target organisasi."
            ),
        },
        {
            "category": "organization",
            "role": "Staf Kementerian Pendidikan dan Karir",
            "organization": "BEM KBM IT-PLN",
            "period": "Desember 2025 – November 2026",
            "description": (
                "Mengelola implementasi program kerja strategis di bidang pendidikan dan karir serta "
                "mengoptimalkan aset digital kementerian untuk meningkatkan kesiapan profesional mahasiswa di dunia kerja."
            ),
        },
        {
            "category": "organization",
            "role": "Staf Departemen Human Resource Development (HRD)",
            "organization": "Society of Renewable Energy (SRE) IT-PLN",
            "period": "September 2025 – Agustus 2026",
            "description": (
                "Mengoordinasikan program pengembangan soft skills dan hard skills anggota serta "
                "mengoptimalkan sinergi antardepartemen untuk memastikan kelancaran operasional organisasi."
            ),
        },
        {
            "category": "organization",
            "role": "Ketua Departemen Kerohanian",
            "organization": "OSIS — SMA Negeri Siwalima Ambon",
            "period": "2022 – 2023",
            "description": (
                "Memimpin perencanaan dan pelaksanaan program pengembangan karakter religius guna "
                "membangun lingkungan organisasi yang harmonis dan berintegritas."
            ),
        },
        # Committee & Volunteer Experiences (10)
        {
            "category": "committee",
            "role": "Penanggung Jawab",
            "organization": "Career Day — Badan Pengembangan Karir dan Alumni (BPKA) IT-PLN",
            "period": "16 – 17 November 2026",
            "description": (
                "Memimpin dan mengarahkan mahasiswa relawan (volunteer) agar berkolaborasi sesuai pembagian "
                "tugas arahan BPKA IT-PLN serta menjadi narahubung utama antara pihak kampus dan tim relawan."
            ),
        },
        {
            "category": "committee",
            "role": "Wakil Koordinator Divisi Humas",
            "organization": "KARISMA ITPLN — Institut Teknologi PLN",
            "period": "7 – 13 September 2026",
            "description": (
                "Mendampingi koordinator divisi dalam memantau serta mengoordinasikan anggota menjalankan "
                "tugas komunikasi publik sesuai pembagian tanggung jawab dan indikator kinerja (KPI) divisi."
            ),
        },
        {
            "category": "committee",
            "role": "Koordinator Lapangan",
            "organization": "Kompas Karir Muda — BEM KBM IT-PLN",
            "period": "4 Juli 2026",
            "description": (
                "Memimpin operasional dan mobilisasi tim di lapangan agar kegiatan berjalan lancar, aman, "
                "dan tepat waktu sesuai rundown, serta mengambil keputusan cepat dalam mengatasi kendala teknis di lokasi."
            ),
        },
        {
            "category": "committee",
            "role": "Wakil Koordinator Divisi Perlombaan",
            "organization": "Symposium Energy — BEM KBM IT-PLN",
            "period": "24 – 26 Juni 2026",
            "description": (
                "Mendampingi koordinator dalam merencanakan, mengelola teknis, dan mengawasi seluruh tahapan "
                "perlombaan sesuai rundown, mengoordinasikan kebutuhan juri serta peserta, dan membagi alur operasional tim."
            ),
        },
        {
            "category": "committee",
            "role": "Koordinator Divisi Humas",
            "organization": "Pengabdian Masyarakat — HIMSNER IT-PLN",
            "period": "17 Juni 2026",
            "description": (
                "Memantau dan mengoordinasikan seluruh anggota divisi humas dalam menjalankan tugas hubungan "
                "masyarakat serta memastikan pemenuhan target (KPI) divisi."
            ),
        },
        {
            "category": "committee",
            "role": "Staf Divisi Humas",
            "organization": "Weekly Education — SRE IT-PLN",
            "period": "14 Desember 2025",
            "description": (
                "Mengoordinasikan alur publikasi dan komunikasi strategis untuk mendukung kelancaran program "
                "edukasi rutin serta memperluas jangkauan informasi kepada mahasiswa."
            ),
        },
        {
            "category": "committee",
            "role": "Staf Divisi Humas",
            "organization": "PEMIRA HIMSNER 2025 — Himpunan Mahasiswa Teknik Sistem Energi IT-PLN",
            "period": "29 November 2025",
            "description": (
                "Membangun hubungan kolaboratif dengan pihak eksternal dan mengelola alur informasi publik guna "
                "mendukung kelancaran serta kredibilitas pelaksanaan kegiatan."
            ),
        },
        {
            "category": "committee",
            "role": "Staf Divisi Acara",
            "organization": "Pattimura Cup — Himpunan Mahasiswa Pattimura",
            "period": "3 – 5 Juli 2025",
            "description": (
                "Merancang dan menyusun rundown kegiatan secara terstruktur dari tahap perencanaan hingga "
                "pelaksanaan serta menjalin koordinasi lintas pihak agar seluruh rangkaian acara berjalan tepat waktu."
            ),
        },
        {
            "category": "committee",
            "role": "Ketua Divisi Acara",
            "organization": "SMAFEST Cup — SMA Negeri Siwalima Ambon",
            "period": "9 – 21 Agustus 2023",
            "description": (
                "Memimpin perencanaan dan eksekusi teknis rangkaian kegiatan HUT sekolah dan turnamen basket, "
                "termasuk penyusunan manajemen alur acara (rundown) sesuai target operasional."
            ),
        },
        {
            "category": "committee",
            "role": "Ketua Pelaksana",
            "organization": "Peringatan Isra Mi'raj — SMA Negeri Siwalima Ambon",
            "period": "18 Februari 2023",
            "description": (
                "Mengoordinasikan perencanaan strategis dan eksekusi teknis kegiatan dengan mengoptimalkan "
                "sumber daya panitia guna mencapai keberhasilan acara."
            ),
        },
    ]

    for order, exp in enumerate(experiences, start=1):
        db.session.add(
            Experience(
                category=exp["category"],
                role=exp["role"],
                organization=exp["organization"],
                period=exp["period"],
                description=exp["description"],
                display_order=order,
            )
        )

    skill_groups = [
        (
            "Simulasi Energi & Rekayasa",
            ["HOMER Pro", "PVsyst", "ETAP 2022", "SAM (System Advisor Model)"],
        ),
        (
            "Pemrograman, Data & IoT",
            ["Python", "C/C++", "SQL", "Machine Learning", "IoT", "Microsoft Office"],
        ),
        (
            "Kompetensi Interpersonal",
            ["Leadership", "Team Management", "Teamwork"],
        ),
        (
            "Pelatihan & Sertifikasi",
            ["LKMM Pra-TD", "LKMM TD", "BEES English Certificate by LDC"],
        ),
    ]

    skill_order = 1
    for category, items in skill_groups:
        for item_name in items:
            db.session.add(
                SkillCertification(
                    category=category,
                    name=item_name,
                    display_order=skill_order,
                )
            )
            skill_order += 1

    db.session.commit()
    return (len(research_projects_achievements), len(experiences), skill_order - 1)


def seed_database() -> None:
    """Populate SQL database with Achmad Sabill Aldandhy Nadjar's complete CV data."""
    from app import app

    with app.app_context():
        db.create_all()
        r_count, e_count, s_count = seed_cv_data(clear_existing=True)
        print(
            f"Seeded 1 profile, {r_count} research/projects/achievements, "
            f"{e_count} experiences, and {s_count} skills/certifications."
        )


if __name__ == "__main__":
    seed_database()
