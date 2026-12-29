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
        'If you use Companion, your message and the context you explicitly attach are sent to Avenra’s server and then to the configured AI provider. Learning sessions are stored locally in this browser on this device; their content is not sent to Avenra's servers unless you explicitly attach it to a Companion message.',
      ],
    },
    {
      id: 'what-we-process',
      heading: 'What the prototype handles',
      bullets: [
        'Inquiry content — topics, positions, notes, sources and reflections are stored in IndexedDB in this browser profile on this device. They are not uploaded to Avenra's servers, synced, or backed up. Clearing browser site data, private browsing, or storage eviction may remove them.',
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
        'Companion uses a server-side AI integration when available. Submitted chat turns, explicitly attached inquiry context, and selected Companion preferences are sent to the configured Vercel AI Gateway and model provider. Avenra does not control provider-side retention or training settings; review the provider’s current terms. Do not submit sensitive or identifying information.',
        'No background capture: the microphone, camera and screen only run after you press a start button, and they stop when you press stop, leave the page, or close the tab.',
        'No bot or AI-content detection: Avenra never labels people or accounts as bots.',
      ],
    },
    {
      id: 'childrens-privacy',
      heading: 'Privacy for students and minors',
      paragraphs: [
        'Avenra is designed for middle- and high-school learners. It does not require an account. Learning sessions are stored in IndexedDB in the current browser profile on this device; they are not sent to Avenra's servers, synced, or backed up. Clearing browser site data or using private browsing may remove them. Companion requests leave the browser and are processed by the configured external AI provider. Do not enter personal or identifying information about yourself or others. Guardians and teachers can raise questions through the project repository.',
      ],
    },
    {
      id: 'your-choices',
      heading: 'Your choices and controls',
      bullets: [
        'Review what is stored in Settings → Privacy & data, including a live count of sessions saved on this device.',
        'Export sessions saved on this device as a JSON file; the file is created in your browser and never uploaded.',
        'Clear all locally saved sessions at any time. Reloading the page does not clear them.',
        'Clear language, theme and motion preferences by clearing site data in your browser.',
        'Deny or revoke camera, microphone or screen-sharing permission in your browser at any time.',
      ],
    },
    {
      id: 'security',
      heading: 'Security',
      paragraphs: [
        'Sessions stay in this browser profile on this device. Anyone with access to the same browser profile or device may be able to access them. Avoid entering sensitive personal information and clear or export your sessions before sharing the device.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      paragraphs: [
        'This policy must be reviewed whenever data-handling behavior changes. D-006 approves browser-local IndexedDB for learning sessions only. Accounts, server-side storage, and sync remain unapproved under D-018. The Companion route is implemented, but successful live production generation and the deployed provider’s current retention, training, region, subprocessor, and age-eligibility settings have not been verified. Check the current provider disclosure before using Companion.',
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
        'Jika Anda menggunakan Companion, pesan dan konteks yang secara eksplisit Anda lampirkan dikirim ke server Avenra lalu ke penyedia AI yang dikonfigurasi. Sesi belajar disimpan secara lokal di peramban ini pada perangkat ini; isinya tidak dikirim ke server Avenra kecuali Anda melampirkannya secara eksplisit ke pesan Companion.',
      ],
    },
    {
      id: 'what-we-process',
      heading: 'Apa yang ditangani prototipe',
      bullets: [
        'Isi penelusuran — topik, posisi, catatan, sumber, dan refleksi disimpan di IndexedDB pada profil peramban ini di perangkat ini. Data tidak diunggah ke server Avenra, tidak disinkronkan, dan tidak dicadangkan. Menghapus data situs, menggunakan penjelajahan privat, atau penghapusan penyimpanan oleh peramban dapat menghapusnya.',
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
        'Companion menggunakan integrasi AI di sisi server saat tersedia. Pesan percakapan yang dikirim, konteks penelusuran yang Anda lampirkan secara eksplisit, dan preferensi Companion yang dipilih akan dikirim ke Vercel AI Gateway dan penyedia model yang dikonfigurasi. Avenra tidak mengendalikan retensi atau pengaturan pelatihan di pihak penyedia; periksa ketentuan penyedia yang berlaku. Jangan kirim informasi sensitif atau yang dapat mengidentifikasi Anda.',
        'Tanpa perekaman latar: mikrofon, kamera, dan layar hanya berjalan setelah Anda menekan tombol mulai, dan berhenti saat Anda menekan stop, meninggalkan halaman, atau menutup tab.',
        'Tanpa deteksi bot atau konten AI: Avenra tidak pernah melabeli orang atau akun sebagai bot.',
      ],
    },
    {
      id: 'childrens-privacy',
      heading: 'Privasi untuk pelajar dan anak-anak',
      paragraphs: [
        'Avenra dirancang untuk pelajar sekolah menengah pertama dan atas. Aplikasi ini tidak mewajibkan akun. Sesi belajar disimpan di IndexedDB pada profil peramban ini di perangkat ini; data tidak dikirim ke server Avenra, tidak disinkronkan, dan tidak dicadangkan. Menghapus data situs peramban atau menggunakan penjelajahan privat dapat membuat sesi tidak tersedia. Namun, permintaan Companion keluar dari peramban dan diproses oleh penyedia AI eksternal yang dikonfigurasi. Jangan masukkan informasi pribadi atau informasi yang dapat mengidentifikasi diri Anda maupun orang lain. Wali dan guru dapat mengajukan pertanyaan melalui repositori proyek.',
      ],
    },
    {
      id: 'your-choices',
      heading: 'Pilihan dan kendali Anda',
      bullets: [
        'Tinjau apa yang tersimpan di Pengaturan → Privasi & data, termasuk jumlah sesi yang tersimpan di perangkat ini.',
        'Ekspor sesi yang tersimpan di perangkat ini sebagai berkas JSON; berkas dibuat di peramban Anda dan tidak pernah diunggah.',
        'Hapus semua sesi lokal kapan saja. Memuat ulang halaman tidak menghapusnya.',
        'Hapus preferensi bahasa, tema, dan gerakan dengan membersihkan data situs di peramban Anda.',
        'Tolak atau cabut izin kamera, mikrofon, atau berbagi layar di peramban kapan saja.',
      ],
    },
    {
      id: 'security',
      heading: 'Keamanan',
      paragraphs: [
        'Sesi tersimpan di profil peramban ini pada perangkat ini. Siapa pun yang dapat mengakses profil peramban atau perangkat yang sama mungkin dapat mengaksesnya. Hindari memasukkan informasi pribadi yang sensitif dan ekspor atau hapus sesi sebelum berbagi perangkat.',
      ],
    },
    {
      id: 'changes',
      heading: 'Perubahan kebijakan ini',
      paragraphs: [
        'Kebijakan ini harus ditinjau setiap kali perilaku pengelolaan data berubah. D-006 menyetujui IndexedDB lokal di peramban hanya untuk sesi belajar. Akun, penyimpanan sisi server, dan sinkronisasi masih belum disetujui berdasarkan D-018. Rute Companion sudah diimplementasikan, tetapi keberhasilan generasi langsung di produksi serta pengaturan retensi, pelatihan, wilayah pemrosesan, subprosesor, dan kelayakan usia dari penyedia yang digunakan belum diverifikasi. Periksa pemberitahuan penyedia yang berlaku sebelum menggunakan Companion.',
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
        'Companion uses a server-side AI integration when available. Submitted messages and explicitly attached inquiry context may be processed by the configured external AI provider; review the Privacy Policy before using Companion.',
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
        'The prototype is provided as is. Learning sessions persist locally in this browser profile on this device; clearing browser site data or using private browsing may make them unavailable. Features may change, pause, or be unavailable at any time. Live capture tools depend on your browser, device and permission settings.',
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
        'The Privacy Policy explains the current data flow. Learning sessions stay in browser IndexedDB on this device and preferences stay in browser storage. When you use Companion, submitted messages and explicitly attached context are sent to Avenra’s server and the configured external AI provider.',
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
        'Companion menggunakan integrasi AI di sisi server saat tersedia. Pesan yang dikirim dan konteks penelusuran yang Anda lampirkan secara eksplisit dapat diproses oleh penyedia AI eksternal yang dikonfigurasi; baca Kebijakan Privasi sebelum menggunakan Companion.',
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
        'Prototipe ini disediakan apa adanya. Sesi belajar disimpan secara lokal di profil peramban ini pada perangkat ini; menghapus data situs atau menggunakan penjelajahan privat dapat membuatnya tidak tersedia. Fitur dapat berubah, berhenti sementara, atau tidak tersedia kapan saja. Alat perekaman langsung bergantung pada peramban, perangkat, dan pengaturan izin Anda.',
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
        'Kebijakan Privasi menjelaskan alur data saat ini. Sesi belajar disimpan di IndexedDB pada perangkat ini dan preferensi tersimpan di peramban. Saat Anda menggunakan Companion, pesan yang dikirim dan konteks yang dilampirkan secara eksplisit dikirim ke server Avenra dan penyedia AI eksternal yang dikonfigurasi.',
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
