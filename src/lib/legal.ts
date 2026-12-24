import type { Language } from '@/lib/i18n/use-translation'

export type LegalDocumentId = 'privacy' | 'terms'

export interface LegalSection {
  id: string
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export interface LegalDocument {
  sections: LegalSection[]
}

const PRIVACY_EN: LegalDocument = {
  sections: [
    {
      id: 'overview',
      heading: 'The short version',
      paragraphs: [
        'Avenra is an open-source learning prototype built for students. This policy explains, in plain language, what the current app does with information.',
      ],
      bullets: [
        'Avenra does not require an account.',
        'There are no analytics, advertising, or third-party trackers.',
        'Nothing you write is sent to a server by this build.',
      ],
    },
    {
      id: 'what-we-process',
      heading: 'What the prototype handles',
      bullets: [
        'Inquiry content — the topics, positions, notes, sources and reflections you type are kept in memory in the open browser tab only. Reloading or closing the page clears them; nothing is written to a database or disk.',
        'Preferences — your interface language, theme and motion choice are stored in your browser’s localStorage on this device so the app remembers them.',
        'Live capture — if you choose to start the microphone, camera or screen share, the browser streams that media locally for preview and level display. It is not recorded, stored, transcribed, or uploaded by Avenra.',
      ],
    },
    {
      id: 'what-we-do-not-do',
      heading: 'What Avenra does not do',
      bullets: [
        'No accounts, profiles, or sign-in.',
        'No cookies, analytics, crash reporting, or third-party scripts.',
        'No AI provider is connected; your writing is not sent for model training or inference.',
        'No background capture: the microphone, camera and screen only run after you press a start button, and they stop when you press stop, leave the page, or close the tab.',
        'No bot or AI-content detection: Avenra never labels people or accounts as bots.',
      ],
    },
    {
      id: 'childrens-privacy',
      heading: 'Privacy for students and minors',
      paragraphs: [
        'Avenra is designed for middle- and high-school learners. Because it stores nothing on a server, there is no student record to lose or share. Please do not enter personal information about yourself or others into inquiry fields. Guardians and teachers can raise questions through the project repository.',
      ],
    },
    {
      id: 'your-choices',
      heading: 'Your choices and controls',
      bullets: [
        'Review what is stored in Settings → Privacy & data, including a live count of in-tab sessions.',
        'Export in-tab sessions as a JSON file; the file is created in your browser and never uploaded.',
        'Clear all in-tab sessions at any time; reloading the page also clears them.',
        'Clear language, theme and motion preferences by clearing site data in your browser.',
        'Deny or revoke camera, microphone or screen-sharing permission in your browser at any time.',
      ],
    },
    {
      id: 'security',
      heading: 'Security',
      paragraphs: [
        'Because sessions stay in the tab’s memory, security depends on your device and browser. Avoid entering sensitive personal information. Avenra cannot protect information you paste into a device that other people can access.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      paragraphs: [
        'This policy will be updated whenever a capability that touches data is added — for example a cloud AI provider, accounts, or persistent storage. Those features require explicit product decisions and will be disclosed before use. Storage technology (D-006) and an AI provider (OQ-1) are currently open decisions and neither is connected.',
      ],
    },
  ],
}

const PRIVACY_ID: LegalDocument = {
  sections: [
    {
      id: 'overview',
      heading: 'Ringkasan singkat',
      paragraphs: [
        'Avenra adalah prototipe belajar sumber terbuka yang dibuat untuk pelajar. Kebijakan ini menjelaskan dengan bahasa sederhana apa yang dilakukan aplikasi saat ini terhadap informasi.',
      ],
      bullets: [
        'Avenra tidak memerlukan akun.',
        'Tidak ada analitik, iklan, atau pelacak pihak ketiga.',
        'Tidak ada yang Anda tulis yang dikirim ke server oleh versi ini.',
      ],
    },
    {
      id: 'what-we-process',
      heading: 'Apa yang ditangani prototipe',
      bullets: [
        'Isi penelusuran — topik, posisi, catatan, sumber, dan refleksi yang Anda ketik hanya disimpan di memori tab peramban yang sedang terbuka. Memuat ulang atau menutup halaman akan menghapusnya; tidak ada yang ditulis ke basis data atau disk.',
        'Preferensi — bahasa antarmuka, tema, dan pilihan gerakan disimpan di localStorage peramban pada perangkat ini agar aplikasi mengingatnya.',
        'Perekaman langsung — jika Anda memilih menyalakan mikrofon, kamera, atau berbagi layar, peramban mengalirkan media itu secara lokal untuk pratinjau dan pengukur level. Media tidak direkam, disimpan, ditranskripsikan, atau diunggah oleh Avenra.',
      ],
    },
    {
      id: 'what-we-do-not-do',
      heading: 'Yang tidak dilakukan Avenra',
      bullets: [
        'Tanpa akun, profil, atau masuk.',
        'Tanpa kuki, analitik, pelaporan kerusakan, atau skrip pihak ketiga.',
        'Tidak ada penyedia AI yang terhubung; tulisan Anda tidak dikirim untuk pelatihan atau inferensi model.',
        'Tanpa perekaman latar: mikrofon, kamera, dan layar hanya berjalan setelah Anda menekan tombol mulai, dan berhenti saat Anda menekan stop, meninggalkan halaman, atau menutup tab.',
        'Tanpa deteksi bot atau konten AI: Avenra tidak pernah melabeli orang atau akun sebagai bot.',
      ],
    },
    {
      id: 'childrens-privacy',
      heading: 'Privasi untuk pelajar dan anak-anak',
      paragraphs: [
        'Avenra dirancang untuk pelajar sekolah menengah pertama dan atas. Karena tidak menyimpan apa pun di server, tidak ada catatan siswa yang bisa hilang atau dibagikan. Mohon jangan memasukkan informasi pribadi tentang diri Anda atau orang lain ke kolom penelusuran. Wali dan guru dapat mengajukan pertanyaan melalui repositori proyek.',
      ],
    },
    {
      id: 'your-choices',
      heading: 'Pilihan dan kendali Anda',
      bullets: [
        'Tinjau apa yang tersimpan di Pengaturan → Privasi & data, termasuk jumlah sesi di tab secara langsung.',
        'Ekspor sesi di tab sebagai berkas JSON; berkas dibuat di peramban Anda dan tidak pernah diunggah.',
        'Hapus semua sesi di tab kapan saja; memuat ulang halaman juga menghapusnya.',
        'Hapus preferensi bahasa, tema, dan gerakan dengan membersihkan data situs di peramban Anda.',
        'Tolak atau cabut izin kamera, mikrofon, atau berbagi layar di peramban kapan saja.',
      ],
    },
    {
      id: 'security',
      heading: 'Keamanan',
      paragraphs: [
        'Karena sesi hanya berada di memori tab, keamanan bergantung pada perangkat dan peramban Anda. Hindari memasukkan informasi pribadi yang sensitif. Avenra tidak dapat melindungi informasi yang Anda tempel di perangkat yang dapat diakses orang lain.',
      ],
    },
    {
      id: 'changes',
      heading: 'Perubahan kebijakan ini',
      paragraphs: [
        'Kebijakan ini akan diperbarui setiap kali kemampuan yang menyentuh data ditambahkan — misalnya penyedia AI cloud, akun, atau penyimpanan persisten. Kemampuan tersebut memerlukan keputusan produk yang eksplisit dan akan diungkapkan sebelum digunakan. Teknologi penyimpanan (D-006) dan penyedia AI (OQ-1) saat ini masih menjadi keputusan terbuka dan keduanya belum terhubung.',
      ],
    },
  ],
}

const TERMS_EN: LegalDocument = {
  sections: [
    {
      id: 'acceptance',
      heading: 'Accepting these terms',
      paragraphs: [
        'By using Avenra you agree to these terms. If you do not agree, please do not use the prototype. Avenra is an early-stage, open-source student project that is still being built.',
      ],
    },
    {
      id: 'educational-purpose',
      heading: 'An educational tool, not advice',
      paragraphs: [
        'Avenra structures reasoning through seven revisitable stages: Encounter, Think, Attempt, Investigate, Challenge, Verify, and Reflect and Transfer. It does not provide professional advice — legal, medical, financial or otherwise.',
      ],
      bullets: [
        'Evidence labels are provisional judgments about narrow claims, not verdicts about people or whole topics.',
        'No AI provider is connected in this build; prompts are written guidance.',
        'Sources are entered manually; nothing is fetched or verified automatically.',
        'Confidence is not correctness, and popularity is not proof.',
      ],
    },
    {
      id: 'acceptable-use',
      heading: 'Using Avenra responsibly',
      bullets: [
        'Use Avenra to think through questions and practise reasoning.',
        'Do not use it to harass, deceive, or harm others.',
        'Do not attempt to abuse connected services or bypass privacy controls.',
        'Do not enter confidential information you are not allowed to share.',
      ],
    },
    {
      id: 'responsibility',
      heading: 'Your responsibility for your conclusions',
      paragraphs: [
        'You are responsible for your own conclusions. Avenra is designed to coach your thinking, not think for you. Check sources yourself and show uncertainty when the evidence is thin.',
      ],
    },
    {
      id: 'availability',
      heading: 'Availability and changes',
      paragraphs: [
        'The prototype is provided as is. Sessions are temporary and disappear when the page reloads. Features may change, pause, or be unavailable at any time. Live capture tools depend on your browser, device and permission settings.',
      ],
    },
    {
      id: 'intellectual-property',
      heading: 'Licences and third-party names',
      paragraphs: [
        'Avenra’s source code is released under the MIT License in the project repository. Model names, licences and reference metadata shown in the Model Library belong to their respective providers and are included for reference only; no model is downloaded or run by this app.',
      ],
    },
    {
      id: 'privacy',
      heading: 'Privacy',
      paragraphs: [
        'The Privacy Policy explains what the prototype handles and what it deliberately avoids. In short: sessions stay in this tab, preferences stay in this browser, and nothing is sent to a server.',
      ],
    },
    {
      id: 'limitation',
      heading: 'Limitation of liability',
      paragraphs: [
        'To the extent permitted by law, the project maintainers are not liable for any loss or damage arising from use of this prototype. Nothing in these terms limits rights that cannot be limited by law.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to these terms',
      paragraphs: [
        'These terms may change as the product evolves; the effective date on this page will be updated. Questions can be raised through the project repository on GitHub.',
      ],
    },
  ],
}

const TERMS_ID: LegalDocument = {
  sections: [
    {
      id: 'acceptance',
      heading: 'Menyetujui ketentuan ini',
      paragraphs: [
        'Dengan menggunakan Avenra, Anda menyetujui ketentuan ini. Jika tidak setuju, mohon jangan menggunakan prototipe ini. Avenra adalah proyek pelajar sumber terbuka tahap awal yang masih dikembangkan.',
      ],
    },
    {
      id: 'educational-purpose',
      heading: 'Alat belajar, bukan nasihat',
      paragraphs: [
        'Avenra menata penalaran melalui tujuh tahap yang dapat ditinjau ulang: Encounter, Think, Attempt, Investigate, Challenge, Verify, serta Reflect and Transfer. Avenra tidak memberikan nasihat profesional — hukum, medis, keuangan, atau lainnya.',
      ],
      bullets: [
        'Label bukti adalah penilaian sementara atas klaim yang sempit, bukan putusan tentang orang atau topik secara keseluruhan.',
        'Tidak ada penyedia AI yang terhubung di versi ini; pemicu yang terlihat adalah panduan tertulis.',
        'Sumber dimasukkan secara manual; tidak ada yang diambil atau diverifikasi otomatis.',
        'Keyakinan bukan kebenaran, dan popularitas bukan bukti.',
      ],
    },
    {
      id: 'acceptable-use',
      heading: 'Menggunakan Avenra secara bertanggung jawab',
      bullets: [
        'Gunakan Avenra untuk memikirkan pertanyaan dan melatih penalaran.',
        'Jangan menggunakannya untuk mengganggu, menipu, atau merugikan orang lain.',
        'Jangan mencoba menyalahgunakan layanan yang terhubung atau melewati kontrol privasi.',
        'Jangan memasukkan informasi rahasia yang tidak boleh Anda bagikan.',
      ],
    },
    {
      id: 'responsibility',
      heading: 'Tanggung jawab atas kesimpulan Anda',
      paragraphs: [
        'Anda bertanggung jawab atas kesimpulan Anda sendiri. Avenra dirancang untuk membimbing pemikiran Anda, bukan menggantikannya. Periksa sumber sendiri dan tunjukkan ketidakpastian bila bukti masih tipis.',
      ],
    },
    {
      id: 'availability',
      heading: 'Ketersediaan dan perubahan',
      paragraphs: [
        'Prototipe ini disediakan apa adanya. Sesi bersifat sementara dan hilang saat halaman dimuat ulang. Fitur dapat berubah, berhenti sementara, atau tidak tersedia kapan saja. Alat perekaman langsung bergantung pada peramban, perangkat, dan pengaturan izin Anda.',
      ],
    },
    {
      id: 'intellectual-property',
      heading: 'Lisensi dan nama pihak ketiga',
      paragraphs: [
        'Kode sumber Avenra dirilis di bawah Lisensi MIT di repositori proyek. Nama model, lisensi, dan metadata referensi yang ditampilkan di Pustaka Model milik masing-masing penyedianya dan hanya untuk referensi; aplikasi ini tidak mengunduh atau menjalankan model apa pun.',
      ],
    },
    {
      id: 'privacy',
      heading: 'Privasi',
      paragraphs: [
        'Kebijakan Privasi menjelaskan apa yang ditangani prototipe dan apa yang sengaja dihindari. Singkatnya: sesi tetap di tab ini, preferensi tetap di peramban ini, dan tidak ada yang dikirim ke server.',
      ],
    },
    {
      id: 'limitation',
      heading: 'Batasan tanggung jawab',
      paragraphs: [
        'Sejauh diizinkan hukum, pengelola proyek tidak bertanggung jawab atas kerugian atau kerusakan yang timbul dari penggunaan prototipe ini. Tidak ada dalam ketentuan ini yang membatasi hak yang tidak dapat dibatasi oleh hukum.',
      ],
    },
    {
      id: 'changes',
      heading: 'Perubahan ketentuan ini',
      paragraphs: [
        'Ketentuan ini dapat berubah seiring perkembangan produk; tanggal berlaku di halaman ini akan diperbarui. Pertanyaan dapat disampaikan melalui repositori proyek di GitHub.',
      ],
    },
  ],
}

export const LEGAL_CONTENT: Record<Language, Record<LegalDocumentId, LegalDocument>> = {
  en: { privacy: PRIVACY_EN, terms: TERMS_EN },
  id: { privacy: PRIVACY_ID, terms: TERMS_ID },
}
