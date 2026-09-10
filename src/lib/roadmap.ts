export type Resource = {
  label: string;
  url: string;
};

export type Task = {
  id: string;
  title: string;
  detail: string;
  lab?: string;
  resources?: Resource[];
};

export type Phase = {
  id: string;
  order: number;
  title: string;
  period: string;
  goal: string;
  emoji: string;
  accent: string;
};

export type PhaseWithTasks = Phase & {
  tasks: Task[];
};

export const phases: PhaseWithTasks[] = [
  {
    id: "p1",
    order: 1,
    title: "Fondasi & Orientasi",
    period: "Bulan 1",
    goal: "Paham jaringan itu apa dan bisa pakai Linux dasar.",
    emoji: "🌱",
    accent: "emerald",
    tasks: [
      {
        id: "p1-t1",
        title: "Setup alat belajar",
        detail:
          "Install Cisco Packet Tracer, VirtualBox + Ubuntu, Wireshark, dan VS Code. Bikin akun GitHub buat nyimpen catatan & lab.",
        resources: [
          { label: "Cisco Skills for All (Packet Tracer)", url: "https://skillsforall.com" },
          { label: "VirtualBox", url: "https://www.virtualbox.org" },
          { label: "Wireshark", url: "https://www.wireshark.org" },
        ],
      },
      {
        id: "p1-t2",
        title: "Pahami model OSI & TCP/IP",
        detail:
          "Hafalin 7 layer OSI, fungsi tiap layer, dan padanannya di TCP/IP. Ini bahasa dasar semua network engineer.",
        resources: [
          { label: "Professor Messer - Network+", url: "https://www.professormesser.com" },
        ],
      },
      {
        id: "p1-t3",
        title: "IP & MAC address, router vs switch",
        detail:
          "Bedain IP (logical) vs MAC (physical), fungsi router, switch, dan hub. Wajib bisa jelasin pakai bahasa sendiri.",
      },
      {
        id: "p1-t4",
        title: "Linux dasar",
        detail:
          "CLI, struktur file, permission, user, dan perintah jaringan: ip, ss, ping, traceroute, ssh.",
        resources: [{ label: "Linux Journey", url: "https://linuxjourney.com" }],
      },
      {
        id: "p1-t5",
        title: "Lab pertama: 2 PC lewat switch",
        detail:
          "Di Packet Tracer, konek 2 PC via switch, setting IP manual, lalu tes ping sampai berhasil.",
        lab: "Commit lab-01-topologi-dasar ke GitHub.",
      },
      {
        id: "p1-t6",
        title: "Bikin catatan rangkuman sendiri",
        detail:
          "Tulis ulang konsep minggu ini dengan kata-kata sendiri (bukan copas). Setup Notion/Obsidian.",
      },
    ],
  },
  {
    id: "p2",
    order: 2,
    title: "Dasar Jaringan & Subnetting",
    period: "Bulan 2-3",
    goal: "Lancar subnetting dan paham layanan jaringan inti.",
    emoji: "🔢",
    accent: "cyan",
    tasks: [
      {
        id: "p2-t1",
        title: "Subnetting /24 sampai /30 + CIDR",
        detail:
          "Harus bisa hitung subnet, host range, dan broadcast tanpa kalkulator. Ini pertanyaan interview paling umum.",
        resources: [
          { label: "Subnetting Practice", url: "https://subnettingpractice.com" },
        ],
      },
      {
        id: "p2-t2",
        title: "VLSM",
        detail: "Variable Length Subnet Mask — bagi subnet sesuai kebutuhan host.",
      },
      {
        id: "p2-t3",
        title: "Layanan jaringan: DNS, DHCP, ARP, NAT",
        detail:
          "Ngerti cara kerja tiap layanan dan port-nya. DNS=53, DHCP=67/68, HTTP=80, HTTPS=443.",
      },
      {
        id: "p2-t4",
        title: "Lab: DHCP server + client",
        detail: "Bikin DHCP server di Packet Tracer, PC otomatis dapat IP.",
      },
      {
        id: "p2-t5",
        title: "Switching dasar: VLAN, trunk, inter-VLAN",
        detail:
          "Segmentasi jaringan pakai VLAN, trunk antar switch, dan routing antar VLAN.",
        resources: [
          { label: "Jeremy's IT Lab (CCNA)", url: "https://www.youtube.com/@JeremysITLab" },
        ],
      },
      {
        id: "p2-t6",
        title: "Lab: topologi VLAN + trunk",
        detail: "3 VLAN, 2 switch, trunk, dan inter-VLAN routing via router-on-a-stick.",
        lab: "Commit lab-02-vlan-trunk ke GitHub.",
      },
    ],
  },
  {
    id: "p3",
    order: 3,
    title: "Switching & Routing",
    period: "Bulan 4-5",
    goal: "Bisa bangun dan troubleshooting jaringan multi-router.",
    emoji: "🛣️",
    accent: "violet",
    tasks: [
      {
        id: "p3-t1",
        title: "STP, EtherChannel, port security",
        detail:
          "Cegah loop pakai Spanning Tree, gabung link pakai EtherChannel, amankan port akses.",
      },
      {
        id: "p3-t2",
        title: "Static routing & default route",
        detail: "Konfigurasi route manual dan jalur default ke internet.",
      },
      {
        id: "p3-t3",
        title: "OSPF",
        detail:
          "Routing dinamis paling umum di industri. Kuasai single-area dulu, lanjut multi-area.",
      },
      {
        id: "p3-t4",
        title: "Dasar BGP",
        detail:
          "Konsep AS, peering, dan kenapa BGP penting buat ISP. Cukup paham konsep dulu.",
      },
      {
        id: "p3-t5",
        title: "ACL & NAT konfigurasi",
        detail: "Filter trafik pakai ACL dan translasi IP pakai NAT.",
      },
      {
        id: "p3-t6",
        title: "Pindah lab ke GNS3",
        detail:
          "GNS3 lebih realistis dari Packet Tracer. Bikin lab OSPF multi-router di sini.",
        resources: [{ label: "GNS3", url: "https://www.gns3.com" }],
        lab: "Commit lab-03-ospf ke GitHub.",
      },
      {
        id: "p3-t7",
        title: "Writeup Wireshark",
        detail:
          "Capture & jelasin ARP, TCP 3-way handshake, dan OSPF hello pakai Wireshark.",
      },
    ],
  },
  {
    id: "p4",
    order: 4,
    title: "Sertifikasi Pertama",
    period: "Bulan 6-7",
    goal: "Punya sertifikat dan siap lamar NOC / ISP.",
    emoji: "🏅",
    accent: "amber",
    tasks: [
      {
        id: "p4-t1",
        title: "Pelajari materi MTCNA",
        detail:
          "MikroTik Certified Network Associate — murah (~Rp 1,5 jt) dan sangat diakui ISP/WISP Indonesia.",
        resources: [
          { label: "MikroTik Training", url: "https://mikrotik.com/training" },
        ],
      },
      {
        id: "p4-t2",
        title: "Latihan MikroTik: routing, firewall, hotspot",
        detail:
          "Praktik langsung di RouterOS (bisa pakai CHR di VirtualBox, gratis).",
      },
      {
        id: "p4-t3",
        title: "Ambil ujian MTCNA",
        detail: "Daftar di training center MikroTik terdekat, ambil ujian sekali jadi.",
      },
      {
        id: "p4-t4",
        title: "Rapihin CV + GitHub + LinkedIn",
        detail:
          "Headline: 'Informatics student | Network & Automation'. Pajang lab & projek.",
      },
      {
        id: "p4-t5",
        title: "Lamarr magang / NOC / IT support",
        detail:
          "Manfaatin status mahasiswa buat magang/MBKM. Target minimal 10 lamaran.",
      },
    ],
  },
  {
    id: "p5",
    order: 5,
    title: "Network Automation",
    period: "Bulan 8-10",
    goal: "Gabungin skill ngoding dengan jaringan — ini pembeda lo.",
    emoji: "🤖",
    accent: "blue",
    tasks: [
      {
        id: "p5-t1",
        title: "Refresh Python + JSON/YAML",
        detail: "File I/O, requests, parsing JSON/YAML, regex.",
      },
      {
        id: "p5-t2",
        title: "netmiko & paramiko",
        detail: "Konek ke device via SSH dan kirim konfigurasi otomatis.",
        resources: [
          { label: "Netmiko Docs", url: "https://github.com/ktbyers/netmiko" },
        ],
      },
      {
        id: "p5-t3",
        title: "Ansible untuk network",
        detail:
          "Otomasi konfigurasi banyak device sekaligus pakai playbook.",
        resources: [{ label: "Ansible Docs", url: "https://docs.ansible.com" }],
      },
      {
        id: "p5-t4",
        title: "Scapy",
        detail: "Bikin & analisa paket sendiri — jembatan ke security.",
        resources: [{ label: "Scapy Docs", url: "https://scapy.readthedocs.io" }],
      },
      {
        id: "p5-t5",
        title: "Maintain config di Git",
        detail: "Simpan semua konfigurasi device di repo Git dengan versioning.",
      },
    ],
  },
  {
    id: "p6",
    order: 6,
    title: "Portfolio & Masuk Industri",
    period: "Bulan 11-12",
    goal: "Portfolio matang, kerja dapat, siap pivot ke security.",
    emoji: "🚀",
    accent: "rose",
    tasks: [
      {
        id: "p6-t1",
        title: "Projek 1: backup config otomatis",
        detail: "Script Python backup config semua device ke Git secara terjadwal.",
        lab: "Push ke GitHub + tulis README.",
      },
      {
        id: "p6-t2",
        title: "Projek 2: provision VLAN massal",
        detail: "Ansible playbook buat bikin VLAN di banyak switch sekaligus.",
        lab: "Push ke GitHub + tulis README.",
      },
      {
        id: "p6-t3",
        title: "Projek 3: scanner pakai Scapy",
        detail: "Network scanner / packet analyzer buatan sendiri.",
        lab: "Push ke GitHub + tulis README.",
      },
      {
        id: "p6-t4",
        title: "Mulai belajar Security+",
        detail: "Jembatan ke jalur security setelah kerja di network.",
      },
      {
        id: "p6-t5",
        title: "Aktif di komunitas",
        detail:
          "Ikut IDNOG, komunitas MikroTik, atau forum network. Referral nembus kerja lebih cepat dari lamaran dingin.",
      },
      {
        id: "p6-t6",
        title: "Lamar agresif",
        detail: "Minimal 10 posisi: NOC, Jr Network Engineer, Network Support.",
      },
    ],
  },
];

export const totalTasks = phases.reduce((sum, p) => sum + p.tasks.length, 0);
export const allTaskIds = phases.flatMap((p) => p.tasks.map((t) => t.id));
