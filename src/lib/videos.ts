export type VideoStage = "Dasar" | "Menengah" | "Pro";

export type VideoPick = {
  id: string;
  stage: VideoStage;
  title: string;
  channel: string;
  url: string;
  why: string;
  levelNote: string;
};

const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const videoStageOrder: VideoStage[] = ["Dasar", "Menengah", "Pro"];

export const videos: VideoPick[] = [
  {
    id: "v-osi-anim",
    stage: "Dasar",
    title: "OSI Model (versi animasi)",
    channel: "PowerCert Animated Videos",
    url: yt("PowerCert OSI model animated"),
    why: "Penjelasan OSI paling gampang di internet. Animasi bikin langsung kebayang.",
    levelNote: "Tonton minggu pertama, sebelum baca materi lain.",
  },
  {
    id: "v-messer-net",
    stage: "Dasar",
    title: "Network+ Full Course",
    channel: "Professor Messer",
    url: yt("Professor Messer Network+ full course 2024"),
    why: "Kurikulum jaringan paling rapi & gratis. Referensi dasar yang lengkap.",
    levelNote: "Ikutin bertahap, jangan dibinge.",
  },
  {
    id: "v-jeremy-start",
    stage: "Dasar",
    title: "CCNA Day 1 — Jaringan Dasar",
    channel: "Jeremy's IT Lab",
    url: yt("Jeremy's IT Lab CCNA day 1 network fundamentals"),
    why: "Kursus CCNA gratis terbaik. All-in-one dari nol sampai siap ujian.",
    levelNote: "Ini playlist utama kamu untuk 6 bulan pertama.",
  },
  {
    id: "v-subnet-mastery",
    stage: "Dasar",
    title: "Subnetting Mastery",
    channel: "Practical Networking",
    url: yt("Practical Networking subnetting mastery"),
    why: "Metode subnetting paling cepat dan sistematis. Bikin yang rumit jadi simpel.",
    levelNote: "Tonton sambil latihan harian 15 menit.",
  },
  {
    id: "v-indo-osi",
    stage: "Dasar",
    title: "Jaringan Dasar Bahasa Indonesia (OSI)",
    channel: "Berbagai kreator Indonesia",
    url: yt("belajar jaringan dasar bahasa indonesia osi model untuk pemula"),
    why: "Kalau istilah Inggris bikin pusing, versi Indonesia ini mempercepat paham.",
    levelNote: "Pakai sebagai pelengkap, bukan pengganti.",
  },
  {
    id: "v-vlan",
    stage: "Menengah",
    title: "VLAN Dijelaskan",
    channel: "CertBros",
    url: yt("CertBros VLAN explained"),
    why: "Visual VLAN paling jelas. Sekali tonton, konsepnya nyantol.",
    levelNote: "Tonton sebelum lab VLAN.",
  },
  {
    id: "v-wireshark",
    stage: "Menengah",
    title: "Wireshark untuk Pemula",
    channel: "David Bombal",
    url: yt("David Bombal Wireshark tutorial for beginners"),
    why: "Belajar baca paket nyata: handshake, DNS, ARP. Ini yang bikin teori jadi hidup.",
    levelNote: "Praktik langsung sambil tonton.",
  },
  {
    id: "v-mikrotik-id",
    stage: "Menengah",
    title: "MikroTik & MTCNA Bahasa Indonesia",
    channel: "Komunitas MikroTik Indonesia",
    url: yt("tutorial MikroTik MTCNA bahasa indonesia lengkap"),
    why: "MikroTik dipakai hampir semua ISP Indonesia. Ini pintu masuk kerja cepat.",
    levelNote: "Wajib sebelum ambil MTCNA di bulan 7.",
  },
  {
    id: "v-ospf",
    stage: "Menengah",
    title: "OSPF Dijelaskan",
    channel: "CertBros",
    url: yt("CertBros OSPF explained"),
    why: "Routing dinamis paling umum. Visualnya bikin neighbor & area gampang dipahami.",
    levelNote: "Tonton sebelum lab OSPF.",
  },
  {
    id: "v-firewall",
    stage: "Menengah",
    title: "Firewall & Keamanan Dasar",
    channel: "PowerCert Animated Videos",
    url: yt("PowerCert firewall explained"),
    why: "Konsep firewall dijelaskan dengan animasi sederhana, langsung paham.",
    levelNote: "Jembatan awal ke dunia security.",
  },
  {
    id: "v-network-automation",
    stage: "Pro",
    title: "Network Automation dengan Python",
    channel: "David Bombal & NetworkChuck",
    url: yt("network automation python netmiko ansible tutorial"),
    why: "Skill yang bikin kamu beda dari network engineer biasa dan lebih tahan AI.",
    levelNote: "Mulai bulan 10, setelah networking dasar kuat.",
  },
  {
    id: "v-ansible",
    stage: "Pro",
    title: "Ansible untuk Jaringan",
    channel: "David Bombal",
    url: yt("ansible network automation tutorial"),
    why: "Otomasi ratusan perangkat dari satu playbook. Wajib di era sekarang.",
    levelNote: "Lanjutkan setelah nyaman dengan Python.",
  },
  {
    id: "v-bgp",
    stage: "Pro",
    title: "BGP Dijelaskan",
    channel: "David Bombal",
    url: yt("BGP explained David Bombal"),
    why: "Protokol yang mengatur seluruh internet. Dipelajari buat level ISP/telco.",
    levelNote: "Fokus di ISP atau enterprise besar.",
  },
  {
    id: "v-cloud-net",
    stage: "Pro",
    title: "Cloud Networking (VPC)",
    channel: "AWS / Azure official + komunitas",
    url: yt("AWS VPC explained networking tutorial"),
    why: "Masa depan jaringan ada di cloud. Konsepnya sama, istilahnya beda.",
    levelNote: "Setelah kuat networking klasik.",
  },
  {
    id: "v-deep-net",
    stage: "Pro",
    title: "Deep Networking (TCP/IP under the hood)",
    channel: "Hussein Nasser",
    url: yt("Hussein Nasser networking fundamentals TCP IP"),
    why: "Bahas jaringan dari sisi engineer backend. Bikin pemahaman kamu dalam.",
    levelNote: "Buat yang mau level expert, bukan sekadar bisa.",
  },
  {
    id: "v-homelab",
    stage: "Pro",
    title: "Bangun Homelab Network Engineer",
    channel: "NetworkChuck",
    url: yt("NetworkChuck home lab networking setup"),
    why: "Belajar paling cepat dari lab sendiri. Homelab = portfolio nyata.",
    levelNote: "Mulai kecil: 1 router + beberapa VM.",
  },
  {
    id: "v-cisco-official",
    stage: "Pro",
    title: "Cisco Official Training",
    channel: "Cisco",
    url: yt("Cisco networking academy CCNA training"),
    why: "Materi langsung dari pembuat teknologinya. Kredensial resmi.",
    levelNote: "Pelengkap saat siap CCNA/CCNP.",
  },
  {
    id: "v-keith-barker",
    stage: "Pro",
    title: "Konsep Routing & Switching Lanjutan",
    channel: "Keith Barker",
    url: yt("Keith Barker CCIE routing switching concepts"),
    why: "Penjelasan level expert dengan gaya yang tetap mudah dicerna.",
    levelNote: "Buat yang mau lompat ke level pro.",
  },
];
