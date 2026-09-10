export type TimelineMonth = {
  id: string;
  month: number;
  title: string;
  focus: string;
  materi: string[];
  target: string;
  milestone?: string;
};

export const timeline: TimelineMonth[] = [
  {
    id: "m1",
    month: 1,
    title: "Fondasi Jaringan",
    focus: "Paham cara kerja jaringan dari nol, bukan hafal.",
    materi: ["osi", "router-switch"],
    target: "Bisa jelasin perjalanan data & peran router vs switch pakai bahasa sendiri.",
  },
  {
    id: "m2",
    month: 2,
    title: "Addressing & Subnetting",
    focus: "Alamat IP dan cara memotong jaringan.",
    materi: ["subnetting", "ip-address", "dns-dhcp-arp"],
    target: "Subnetting lancar tanpa kalkulator, paham IP private/public & DNS/DHCP/ARP.",
  },
  {
    id: "m3",
    month: 3,
    title: "Protokol & Lab Dasar",
    focus: "Mulai praktik, bukan cuma baca.",
    materi: ["port-protokol", "tcp-udp"],
    target: "Paham port & TCP/UDP, punya lab Packet Tracer pertama di GitHub.",
  },
  {
    id: "m4",
    month: 4,
    title: "Switching",
    focus: "Segmentasi jaringan pakai VLAN.",
    materi: ["vlan", "stp-etherchannel"],
    target: "Bisa bikin VLAN, trunk, inter-VLAN, dan paham anti-loop.",
  },
  {
    id: "m5",
    month: 5,
    title: "Routing & NAT",
    focus: "Menghubungkan antar jaringan.",
    materi: ["routing", "nat-ip-private"],
    target: "Bisa konfigurasi routing, gateway, dan NAT.",
  },
  {
    id: "m6",
    month: 6,
    title: "Analisa & Troubleshooting",
    focus: "Melihat isi jaringan & mendiagnosis masalah.",
    materi: ["wireshark", "troubleshooting"],
    target: "Bisa baca paket dan debug masalah secara sistematis.",
    milestone: "Lab lengkap dipindah ke GNS3.",
  },
  {
    id: "m7",
    month: 7,
    title: "Sertifikasi MTCNA",
    focus: "Ambil sertifikat pertamamu.",
    materi: [],
    target: "Lulus MTCNA → sudah bisa lamar NOC / ISP / IT support.",
    milestone: "MTCNA ✅",
  },
  {
    id: "m8",
    month: 8,
    title: "Keamanan Dasar",
    focus: "Mulai masuk dunia security.",
    materi: ["firewall-acl", "vpn"],
    target: "Paham firewall, ACL, dan VPN.",
  },
  {
    id: "m9",
    month: 9,
    title: "Routing Dinamis & Lanjutan",
    focus: "Level menengah yang bikin lo naik kelas.",
    materi: ["ospf-bgp", "ipv6", "wireless", "qos"],
    target: "OSPF/BGP dasar, IPv6, WiFi, dan QoS.",
    milestone: "Mulai persiapan CCNA.",
  },
  {
    id: "m10",
    month: 10,
    title: "Network Automation",
    focus: "Gabungin ngoding dengan jaringan — ini pembeda lo.",
    materi: ["automation"],
    target: "Otomasi jaringan pakai Python & Ansible.",
    milestone: "Projek automation pertama di GitHub.",
  },
  {
    id: "m11",
    month: 11,
    title: "Desain & Monitoring",
    focus: "Berpikir seperti engineer, bukan teknisi.",
    materi: ["network-design", "monitoring"],
    target: "Bisa desain jaringan redundan & memantau kesehatan jaringan.",
  },
  {
    id: "m12",
    month: 12,
    title: "Cloud, Security & Portfolio",
    focus: "Siap kerja & siap pivot ke security.",
    materi: ["sdn-cloud", "security-lanjutan", "mpls-wan"],
    target: "Paham cloud networking & keamanan lanjutan, portfolio siap.",
    milestone: "CCNA + lamar kerja agresif.",
  },
];
