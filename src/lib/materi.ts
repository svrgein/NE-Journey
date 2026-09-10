export type LessonBlock =
  | { type: "text"; content: string }
  | { type: "list"; items: string[] }
  | { type: "diagram"; content: string }
  | { type: "tip"; content: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export type Lesson = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  tag: string;
  blocks: LessonBlock[];
};

export type LessonLevel = "Dasar" | "Menengah" | "Pro";

export const lessonLevelOrder: LessonLevel[] = ["Dasar", "Menengah", "Pro"];

export const lessonLevels: Record<string, LessonLevel> = {
  osi: "Dasar",
  subnetting: "Dasar",
  "tcp-udp": "Dasar",
  "router-switch": "Dasar",
  "ip-address": "Dasar",
  "dns-dhcp-arp": "Dasar",
  "port-protokol": "Dasar",
  vlan: "Menengah",
  routing: "Menengah",
  "nat-ip-private": "Menengah",
  "firewall-acl": "Menengah",
  vpn: "Menengah",
  ipv6: "Menengah",
  wireshark: "Menengah",
  wireless: "Menengah",
  "stp-etherchannel": "Menengah",
  "ospf-bgp": "Menengah",
  qos: "Menengah",
  "network-design": "Pro",
  monitoring: "Pro",
  automation: "Pro",
  "sdn-cloud": "Pro",
  "security-lanjutan": "Pro",
  troubleshooting: "Pro",
  "mpls-wan": "Pro",
  encapsulation: "Dasar",
  "media-jaringan": "Dasar",
  topologi: "Dasar",
  "ethernet-switch": "Menengah",
  "subnetting-vlsm": "Menengah",
  "cli-cisco": "Menengah",
  "linux-net": "Menengah",
  "studi-kasus": "Pro",
};

export const lessons: Lesson[] = [
  {
    id: "osi",
    title: "Model OSI",
    subtitle: "Peta 7 langkah perjalanan data, dari aplikasi sampai kabel.",
    icon: "🗺️",
    tag: "Dasar",
    blocks: [
      {
        type: "text",
        content:
          "OSI (Open Systems Interconnection) itu cara kita memotong proses kirim data jadi 7 langkah. Tujuannya: kalau ada masalah, kita tahu masalahnya ada di langkah mana. Tanpa OSI, semuanya jadi satu kekacauan.",
      },
      {
        type: "text",
        content:
          "Analogi gampangnya: kirim paket lewat ekspedisi. Aplikasi kamu = isi paketnya. OSI = semua lapisan bungkus + alamat + kurir yang bikin paket sampai tujuan.",
      },
      {
        type: "table",
        headers: ["Layer", "Nama", "Kerjaan singkat", "Contoh"],
        rows: [
          ["7", "Application", "Pesan / isi yang kamu pakai", "HTTP, DNS, FTP, WhatsApp"],
          ["6", "Presentation", "Format, enkripsi, kompresi", "TLS/HTTPS, JPEG, ASCII"],
          ["5", "Session", "Buka & jaga sesi koneksi", "Login, session token"],
          ["4", "Transport", "Potong data + port + cek keandalan", "TCP, UDP"],
          ["3", "Network", "IP address + cari rute", "IP, Router, ICMP"],
          ["2", "Data Link", "MAC address + kirim ke tetangga", "Ethernet, Switch"],
          ["1", "Physical", "Sinyal fisik lewat kabel/radio", "Kabel, WiFi, Fiber"],
        ],
      },
      {
        type: "tip",
        content:
          "Cara nafalin dari atas: Anak Perempuan Solehah Tidak Nakal Di Pasar (A-P-S-T-N-D-P = Application → Presentation → Session → Transport → Network → DataLink → Physical).",
      },
      {
        type: "text",
        content:
          "Inti OSI ada di proses encapsulation. Bayangkan kirim pesan 'HALO'. Datanya turun dari layer 7 ke 1, dan tiap layer menambahkan bungkus:",
      },
      {
        type: "diagram",
        content:
          "L7 Aplikasi     [          HALO          ]                 <- isi pesan\nL4 Transport    [ TCP |      HALO         ]                 <- + nomor & port\nL3 Network      [ IP  | TCP |    HALO      ]                 <- + alamat IP\nL2 Data Link    [MAC | IP | TCP | HALO |FCS]                 <- + alamat MAC\nL1 Physical     1 0 1 1 0 0 1 0 1 1 0 1 ...                 <- jadi sinyal/bit",
      },
      {
        type: "text",
        content:
          "Di komputer penerima, prosesnya dibalik dari bawah ke atas: bungkus dibuka satu per satu sampai 'HALO' muncul lagi di aplikasi. Membungkus = encapsulation, membuka = decapsulation.",
      },
      {
        type: "list",
        items: [
          "L7–L5 (atas): urusan kamu & aplikasi — pesan, format, sesi.",
          "L4 (tengah): urusan potong + percaya nggak. TCP dicatat dipastikan sampai, UDP gas aja cepat.",
          "L3–L1 (bawah): urusan jalan & alamat biar paket nyampe (IP → MAC → kabel).",
        ],
      },
      {
        type: "text",
        content:
          "Contoh nyata waktu kamu buka Google. Data turun dari browser sampai kabel:",
      },
      {
        type: "diagram",
        content:
          "[Browser]  L7 HTTP     -> minta halaman\n           L6 TLS      -> enkripsi biar aman\n           L4 TCP      -> port 443, potong & pastikan utuh\n           L3 IP       -> alamat 142.250.x.x, cari rute\n           L2 MAC      -> kirim ke router/gateway\n           L1 Kabel    -> sinyal keluar",
      },
      {
        type: "text",
        content:
          "Biar nggak bingung: OSI itu 7 layer (model teori buat belajar & troubleshooting). TCP/IP itu 4 layer (yang beneran dipakai internet).",
      },
      {
        type: "diagram",
        content:
          "   OSI (7)                    TCP/IP (4)\n 7 Application  \\\n 6 Presentation   }------->   Application\n 5 Session       /\n 4 Transport    --------->    Transport\n 3 Network      --------->    Internet\n 2 Data Link    \\\n 1 Physical      }------>     Network Access",
      },
      {
        type: "tip",
        content:
          "Intinya: OSI = peta 7 langkah perjalanan data. Atas (5-7) ngurus pesan & sesi, tengah (4) ngurus potongan & keandalan, bawah (3-1) ngurus alamat & jalan fisik.",
      },
    ],
  },
  {
    id: "subnetting",
    title: "Subnetting",
    subtitle: "Memotong 1 jaringan besar jadi beberapa jaringan kecil.",
    icon: "🔢",
    tag: "Dasar",
    blocks: [
      {
        type: "text",
        content:
          "Alamat IP itu kayak alamat rumah lengkap. Ada bagian nama komplek (network) dan nomor rumah (host). Subnet mask menentukan sampai angka berapa yang dianggap nama komplek.",
      },
      {
        type: "diagram",
        content:
          "   192  .  168  .   1   .   10\n   └──────── nama komplek ────┘ └nomor rumah┘\n        (NETWORK)                 (HOST)",
      },
      {
        type: "text",
        content:
          "Subnetting = memotong 1 komplek besar jadi beberapa komplek kecil. Kenapa? Biar rapi, hemat alamat, aman, dan broadcast nggak nyebar ke semua orang.",
      },
      {
        type: "text",
        content:
          "Tiap angka IP cuma 0–255, karena tiap bagian = 8 bit (disebut 1 oktet). Total ada 32 bit.",
      },
      {
        type: "diagram",
        content:
          "192      .168      .1        .10\n11000000 .10101000 .00000001 .00001010",
      },
      {
        type: "text",
        content:
          "Subnet mask itu pemisah network & host. Aturannya: 1 = network, 0 = host. Contoh /24 sama dengan 255.255.255.0:",
      },
      {
        type: "diagram",
        content:
          "255       .255      .255      .0\n11111111  .11111111 .11111111 .00000000\n└──── 24 bit = NETWORK ────┘ └8 bit = HOST┘",
      },
      {
        type: "text",
        content:
          "Jadi /24 artinya: 24 bit pertama nama komplek, 8 bit terakhir nomor rumah. 8 bit host = 256 alamat, tapi 2 dipakai buat network & broadcast, jadi 254 rumah bisa dipakai.",
      },
      {
        type: "text",
        content: "Rumus yang perlu dihafal cuma dua:",
      },
      {
        type: "diagram",
        content:
          "Jumlah HOST   = 2^(bit host) - 2\nJumlah SUBNET = 2^(bit yang dipinjam)",
      },
      {
        type: "tip",
        content:
          "Kenapa dikurangi 2? Karena alamat pertama = nama komplek (network address) dan alamat terakhir = pengumuman ke semua (broadcast). Bukan rumah, jadi nggak bisa dipakai device.",
      },
      {
        type: "text",
        content:
          "Trik paling cepat namanya Magic Number. Magic number = 256 - nilai oktet mask. Contoh 192.168.1.10/26:",
      },
      {
        type: "diagram",
        content:
          "Langkah 1: /26 -> oktet terakhir = 192\n           magic number = 256 - 192 = 64\n\nLangkah 2: bikin blok subnet, mulai dari 0, naik 64\n           Blok: 0   64   128   192\n\nLangkah 3: IP .10 ada di blok mana?\n           .10 ada di 0-63\n\nLangkah 4: tentukan semuanya\n           Network   : 192.168.1.0\n           Broadcast : 192.168.1.63\n           Host pakai: 192.168.1.1 s/d 192.168.1.62\n           Jumlah    : 62 host",
      },
      {
        type: "text",
        content:
          "Contoh kedua: 192.168.1.100/26. IP .100 ada di blok 64–127.",
      },
      {
        type: "diagram",
        content:
          "Network   : 192.168.1.64\nBroadcast : 192.168.1.127\nHost      : .65 s/d .126\nJumlah    : 62 host",
      },
      {
        type: "table",
        headers: ["CIDR", "Subnet", "Host/Subnet", "Jumlah Subnet (dari /24)"],
        rows: [
          ["/24", "256", "254", "1"],
          ["/25", "128", "126", "2"],
          ["/26", "64", "62", "4"],
          ["/27", "32", "30", "8"],
          ["/28", "16", "14", "16"],
          ["/29", "8", "6", "32"],
          ["/30", "4", "2", "64 (buat link router)"],
        ],
      },
      {
        type: "text",
        content:
          "Kenapa ini penting? Buat bagi jaringan kantor per divisi, hemat alamat IP, batasi broadcast, dan wajib muncul di interview serta sertifikasi CCNA/MTCNA.",
      },
      {
        type: "tip",
        content:
          "Latihan tiap hari 15 menit di subnettingpractice.com. Awalnya lambat, setelah ~2 minggu jadi refleks. Target: jawab network/broadcast/host-range dalam 10 detik.",
      },
    ],
  },
  {
    id: "tcp-udp",
    title: "TCP vs UDP",
    subtitle: "Kapan data harus dipastikan sampai, kapan harus cepat.",
    icon: "📦",
    tag: "Transport",
    blocks: [
      {
        type: "text",
        content:
          "TCP dan UDP itu dua cara mengirim data di layer Transport (L4). Bedanya satu hal: TCP memastikan data sampai dan urut, UDP enggak peduli — yang penting cepat.",
      },
      {
        type: "diagram",
        content:
          "TCP  = kirim paket tercatat (registered). Dicek, diurutkan, kalau hilang dikirim ulang.\nUDP  = kirim paket kilat (express). Nggak dicek, nggak diurutkan, nggak dikirim ulang.",
      },
      {
        type: "text",
        content:
          "Analogi: TCP itu kirim dokumen penting pakai kurir yang minta tanda tangan dan cek kelengkapan. UDP itu lempar selebaran dari atas gedung — cepat, tapi belum tentu semua sampai.",
      },
      {
        type: "table",
        headers: ["Aspek", "TCP", "UDP"],
        rows: [
          ["Keandalan", "Dijamin sampai & urut", "Tidak dijamin"],
          ["Koneksi", "Ada handshake dulu", "Langsung kirim"],
          ["Kecepatan", "Lebih lambat", "Lebih cepat"],
          ["Cocok buat", "Web, email, download, SSH", "Video, game, VoIP, DNS"],
        ],
      },
      {
        type: "text",
        content:
          "TCP pakai 3-way handshake sebelum kirim data. Ini 'perkenalan' dulu biar dua sisi siap:",
      },
      {
        type: "diagram",
        content:
          "Client                      Server\n   |------- SYN ------------->|   \"Halo, bisa konek?\"\n   |<------ SYN-ACK ----------|   \"Bisa, siap!\"\n   |------- ACK ------------->|   \"Oke, gas!\"\n   |====== DATA MENGALIR =====|",
      },
      {
        type: "tip",
        content:
          "Waktu belajar Wireshark nanti, cari 3 paket ini (SYN, SYN-ACK, ACK). Kalau paham ini, kamu paham kenapa koneksi bisa lambat atau gagal.",
      },
      {
        type: "text",
        content:
          "UDP dipakai kalau kecepatan lebih penting dari kesempurnaan. Video call: kalau 1 frame hilang, nggak masalah — mending lanjut daripada nunggu frame itu dikirim ulang.",
      },
    ],
  },
  {
    id: "router-switch",
    title: "Router vs Switch",
    subtitle: "Dua alat pengantar paket yang sering ketuker.",
    icon: "🔀",
    tag: "Perangkat",
    blocks: [
      {
        type: "text",
        content:
          "Router dan switch sama-sama alat jaringan, tapi beda tugas dan beda 'alamat' yang mereka lihat. Switch kerja pakai MAC address (L2), router kerja pakai IP address (L3).",
      },
      {
        type: "diagram",
        content:
          "SWITCH  (L2)  -> lihat MAC address  -> hubungkan device DALAM satu jaringan\nROUTER  (L3)  -> lihat IP address   -> hubungkan ANTAR jaringan berbeda",
      },
      {
        type: "text",
        content:
          "Analogi: switch itu resepsionis di dalam satu gedung — dia tahu tiap orang di lantai mana (berdasarkan MAC). Router itu kurir antar kota — dia tahu jalan menuju kota lain (berdasarkan IP).",
      },
      {
        type: "table",
        headers: ["Aspek", "Switch", "Router"],
        rows: [
          ["Layer", "Data Link (L2)", "Network (L3)"],
          ["Lihat apa", "MAC address", "IP address"],
          ["Tugas", "Hubungkan device 1 jaringan", "Hubungkan antar jaringan"],
          ["Contoh", "Kantor, lab, rumah", "Antar kantor, ke internet"],
        ],
      },
      {
        type: "text",
        content:
          "Kenapa ini penting dipahami? Karena 90% troubleshooting jaringan dimulai dari pertanyaan: 'Masalahnya di dalam jaringan yang sama, atau antar jaringan?' Jawabannya menentukan kamu cek switch atau router.",
      },
      {
        type: "tip",
        content:
          "Kalau 2 device di jaringan sama nggak bisa saling ping, curigai switch/VLAN. Kalau bisa ping sesama tapi nggak bisa ke internet, curigai router/gateway/NAT.",
      },
    ],
  },
  {
    id: "ip-address",
    title: "IP Address & Kelasnya",
    subtitle: "Alamat logis tiap device, plus IP private vs public.",
    icon: "📍",
    tag: "Addressing",
    blocks: [
      {
        type: "text",
        content:
          "IP address itu alamat logis sebuah device di jaringan. Beda dengan MAC address yang menempel di hardware, IP bisa berubah dan dipakai router buat ngarahin paket antar jaringan.",
      },
      {
        type: "text",
        content:
          "IPv4 panjangnya 32 bit, ditulis 4 angka dipisah titik. Tiap angka 0-255. Contoh 192.168.1.10. Ada juga IPv6 (128 bit) yang makin dipakai karena IPv4 hampir habis.",
      },
      {
        type: "text",
        content:
          "Dulu IP dibagi kelas-kelas. Kelas menentukan default subnet mask dan berapa banyak host.",
      },
      {
        type: "table",
        headers: ["Kelas", "Range oktet pertama", "Default mask", "Dipakai buat"],
        rows: [
          ["A", "1 - 126", "/8 (255.0.0.0)", "Jaringan sangat besar"],
          ["B", "128 - 191", "/16 (255.255.0.0)", "Jaringan menengah"],
          ["C", "192 - 223", "/24 (255.255.255.0)", "Jaringan kecil"],
          ["D", "224 - 239", "-", "Multicast"],
          ["E", "240 - 255", "-", "Riset / eksperimen"],
        ],
      },
      {
        type: "tip",
        content:
          "Sekarang orang lebih pakai CIDR (notasi /24, /26) daripada kelas. Tapi kelas tetap muncul di soal ujian dan interview.",
      },
      {
        type: "text",
        content:
          "IP private adalah alamat yang cuma dipakai di dalam jaringan lokal dan nggak bisa langsung ke internet. Router pakai NAT buat keluar. Sisanya IP public.",
      },
      {
        type: "table",
        headers: ["Kelas", "Range IP private"],
        rows: [
          ["A", "10.0.0.0 - 10.255.255.255"],
          ["B", "172.16.0.0 - 172.31.255.255"],
          ["C", "192.168.0.0 - 192.168.255.255"],
        ],
      },
      {
        type: "list",
        items: [
          "Static IP: diatur manual, tetap. Dipakai server, router, printer.",
          "Dynamic IP: otomatis dari DHCP, bisa berubah. Dipakai PC, HP.",
          "Loopback 127.0.0.1: alamat diri sendiri (localhost).",
          "APIPA 169.254.x.x: muncul kalau device gagal dapat DHCP.",
        ],
      },
    ],
  },
  {
    id: "dns-dhcp-arp",
    title: "DNS, DHCP, ARP",
    subtitle: "Tiga layanan yang bikin jaringan terasa hidup.",
    icon: "🛎️",
    tag: "Layanan",
    blocks: [
      {
        type: "text",
        content:
          "Tiga layanan ini sering ditanya di interview dan sering jadi sumber masalah jaringan. Pahami cara kerjanya.",
      },
      {
        type: "text",
        content:
          "DNS menerjemahkan nama domain jadi IP address, karena manusia gampang ingat nama, komputer cuma paham angka.",
      },
      {
        type: "diagram",
        content:
          "google.com  ---[ DNS server ]--->  142.250.4.100\n  (nama)                              (IP yang dipakai konek)",
      },
      {
        type: "text",
        content:
          "DHCP memberi IP address otomatis ke device. Prosesnya disebut DORA (Discover, Offer, Request, Acknowledge).",
      },
      {
        type: "diagram",
        content:
          "Client                         DHCP Server\n   |--- DISCOVER ------------->|  \"Ada yang punya IP buat saya?\"\n   |<-- OFFER -----------------|  \"Ini IP 192.168.1.20\"\n   |--- REQUEST -------------->|  \"Saya ambil ya\"\n   |<-- ACK -------------------|  \"Oke, sah!\"",
      },
      {
        type: "text",
        content:
          "ARP mencari MAC address dari sebuah IP. Ini penting karena switch butuh MAC buat ngirim frame di jaringan lokal.",
      },
      {
        type: "diagram",
        content:
          "PC A: \"Siapa yang punya IP 192.168.1.1? Kasih MAC lo!\"  (broadcast)\nRouter: \"Saya, MAC-nya AA:BB:CC:DD:EE:FF\"              (balasan)",
      },
      {
        type: "table",
        headers: ["Layanan", "Fungsi", "Port"],
        rows: [
          ["DNS", "Nama domain ke IP", "53"],
          ["DHCP", "Bagi IP otomatis", "67 / 68"],
          ["ARP", "IP ke MAC address", "- (L2)"],
        ],
      },
      {
        type: "tip",
        content:
          "Urutan saat device baru nyambung WiFi: dapat IP dari DHCP, cari gateway pakai ARP, lalu cari IP website pakai DNS, baru bisa buka halaman.",
      },
    ],
  },
  {
    id: "vlan",
    title: "VLAN",
    subtitle: "Bikin beberapa jaringan logis di dalam satu switch fisik.",
    icon: "🧩",
    tag: "Switching",
    blocks: [
      {
        type: "text",
        content:
          "VLAN (Virtual LAN) memotong satu switch fisik jadi beberapa jaringan logis yang terpisah. Device di VLAN beda nggak bisa komunikasi langsung tanpa router.",
      },
      {
        type: "diagram",
        content:
          "SWITCH FISIK YANG SAMA\n  ┌──────────────────────────────┐\n  │  VLAN 10 (Finance)  port 1-4  │\n  │  VLAN 20 (IT)       port 5-8  │\n  │  VLAN 30 (Tamu)     port 9-12 │\n  └──────────────────────────────┘",
      },
      {
        type: "text",
        content:
          "Kenapa pakai VLAN? Biar broadcast nggak nyebar ke semua, lebih aman (divisi terpisah), dan hemat alat karena nggak perlu beli switch terpisah tiap divisi.",
      },
      {
        type: "table",
        headers: ["Istilah", "Artinya"],
        rows: [
          ["Access port", "Port yang cuma buat 1 VLAN (biasanya ke PC/server)"],
          ["Trunk port", "Port yang lewat banyak VLAN (biasanya antar switch)"],
          ["Native VLAN", "VLAN default pada trunk, trafiknya tidak di-tag"],
          ["Inter-VLAN routing", "Routing antar VLAN, butuh router atau L3 switch"],
        ],
      },
      {
        type: "tip",
        content:
          "Device di VLAN sama bisa saling ping. Device di VLAN beda nggak bisa — kecuali ada inter-VLAN routing. Ini sering ditanya di interview sebagai studi kasus.",
      },
    ],
  },
  {
    id: "routing",
    title: "Routing & Gateway",
    subtitle: "Cara paket nyari jalan antar jaringan.",
    icon: "🛣️",
    tag: "Routing",
    blocks: [
      {
        type: "text",
        content:
          "Routing itu proses router nentuin jalan yang dilewatin paket dari satu jaringan ke jaringan lain. Router nyimpen daftar jalan ini di routing table.",
      },
      {
        type: "text",
        content:
          "Gateway (default gateway) adalah pintu keluar device menuju jaringan lain, biasanya router. Kalau device mau ke internet, paketnya dikirim ke gateway dulu.",
      },
      {
        type: "diagram",
        content:
          "PC 192.168.1.10  ----->  Gateway/Router  ----->  Internet\n   (jaringan lokal)        192.168.1.1",
      },
      {
        type: "table",
        headers: ["Jenis routing", "Cara kerja", "Contoh"],
        rows: [
          ["Static", "Diatur manual, tetap", "Rute kecil, lab"],
          ["Dynamic", "Router saling info otomatis", "OSPF, BGP, EIGRP, RIP"],
        ],
      },
      {
        type: "table",
        headers: ["Protokol", "Cocok buat", "Catatan"],
        rows: [
          ["OSPF", "Dalam 1 organisasi", "Paling umum, open standard"],
          ["BGP", "Antar ISP / internet", "Dipakai backbone internet global"],
          ["RIP", "Jaringan kecil", "Lawas, jarang dipakai"],
        ],
      },
      {
        type: "tip",
        content:
          "Kalau device bisa ping sesama tapi nggak bisa ke internet, cek gateway dan routing table dulu. 80% masalah 'internet mati' ada di sini atau di NAT/DNS.",
      },
    ],
  },
  {
    id: "nat-ip-private",
    title: "NAT & IP Private vs Public",
    subtitle: "Kenapa banyak device bisa internet walau IP-nya terbatas.",
    icon: "🔄",
    tag: "Addressing",
    blocks: [
      {
        type: "text",
        content:
          "NAT (Network Address Translation) menerjemahkan IP private di jaringan lokal jadi satu IP public saat keluar ke internet. Ini yang bikin IP private bisa internet dan IPv4 tetap bertahan walau jumlahnya terbatas.",
      },
      {
        type: "diagram",
        content:
          "  Di rumah/kantor                    Internet\n  192.168.1.10  \\\n  192.168.1.11   }-->[ Router NAT ]--> 103.20.5.7 (IP public)\n  192.168.1.12  /\n\n  Semua device keluar dengan 1 IP public yang sama",
      },
      {
        type: "table",
        headers: ["Jenis NAT", "Artinya"],
        rows: [
          ["Static NAT", "1 IP private <-> 1 IP public (mapping tetap)"],
          ["Dynamic NAT", "IP private dapat IP public dari kumpulan IP"],
          ["PAT / NAT Overload", "Banyak IP private pakai 1 IP public (pakai nomor port). Paling umum."],
        ],
      },
      {
        type: "text",
        content:
          "Biasanya rumah memakai PAT: satu IP public dipakai bareng oleh semua HP, laptop, TV. Router membedakan pakai port sumber. Makanya sering disebut NAT overload.",
      },
      {
        type: "tip",
        content:
          "Kalau dari luar mau akses server di dalam, butuh port forwarding: 'lalu lintas ke IP public port 80 arahkan ke 192.168.1.100 port 80'. Ini konfigurasi umum di router rumah maupun kantor.",
      },
    ],
  },
  {
    id: "port-protokol",
    title: "Port & Protokol Umum",
    subtitle: "Nomor pintu layanan yang wajib kamu hafal.",
    icon: "🚪",
    tag: "Protokol",
    blocks: [
      {
        type: "text",
        content:
          "IP address itu alamat gedung, port itu nomor pintunya. Satu server bisa melayani banyak layanan sekaligus karena beda port. Ini yang wajib kamu hafal karena sering muncul di interview dan troubleshooting.",
      },
      {
        type: "table",
        headers: ["Port", "Protokol", "Fungsi"],
        rows: [
          ["20 / 21", "FTP", "Transfer file (dan kontrol)"],
          ["22", "SSH", "Remote akses aman (terenkripsi)"],
          ["23", "Telnet", "Remote akses lawas (tidak aman)"],
          ["25", "SMTP", "Kirim email"],
          ["53", "DNS", "Terjemah nama ke IP"],
          ["67 / 68", "DHCP", "Bagi IP otomatis"],
          ["80", "HTTP", "Web tidak terenkripsi"],
          ["110", "POP3", "Ambil email"],
          ["143", "IMAP", "Sinkron email"],
          ["161", "SNMP", "Monitoring perangkat"],
          ["443", "HTTPS", "Web terenkripsi (TLS)"],
          ["3389", "RDP", "Remote desktop Windows"],
        ],
      },
      {
        type: "text",
        content:
          "Port dibagi tiga kelompok: well-known (0-1023, layanan umum), registered (1024-49151, aplikasi), dan dynamic/private (49152-65535, port sementara saat konek).",
      },
      {
        type: "tip",
        content:
          "Hafalin dulu yang wajib: 22 SSH, 53 DNS, 67/68 DHCP, 80 HTTP, 443 HTTPS, 3389 RDP. Ini paling sering dipakai dan ditanya.",
      },
    ],
  },
  {
    id: "firewall-acl",
    title: "Firewall & ACL",
    subtitle: "Satpam yang mengatur siapa boleh lewat.",
    icon: "🧱",
    tag: "Keamanan",
    blocks: [
      {
        type: "text",
        content:
          "Firewall itu satpam lalu lintas jaringan. Dia memeriksa setiap paket lalu memutuskan: lolos atau diblokir. Aturannya disebut ACL (Access Control List).",
      },
      {
        type: "table",
        headers: ["Jenis firewall", "Cara kerja"],
        rows: [
          ["Packet filter (stateless)", "Lihat header paket satu-satu (IP, port). Cepat tapi bodoh."],
          ["Stateful", "Ingat koneksi yang sedang berjalan, lebih pintar."],
          ["NGFW (Next-Gen)", "Bisa inspeksi aplikasi, malware, dan identitas user."],
          ["WAF", "Khusus melindungi aplikasi web dari serangan seperti SQL injection."],
        ],
      },
      {
        type: "text",
        content:
          "ACL diproses urut dari atas ke bawah. Begitu satu aturan cocok, sisanya tidak dicek. Jadi urutan sangat penting.",
      },
      {
        type: "diagram",
        content:
          "Aturan ACL (dibaca atas ke bawah):\n  1. IZINKAN  IP 10.0.0.5 ke server port 443\n  2. BLOKIR   semua ke server port 443\n  3. IZINKAN  sisanya\n\nKalau aturan 1 cocok -> langsung dipakai, aturan lain dilewati.",
      },
      {
        type: "tip",
        content:
          "Prinsip emas firewall: default deny. Blokir semua dulu, lalu buka hanya yang benar-benar perlu. Jangan sebaliknya.",
      },
    ],
  },
  {
    id: "vpn",
    title: "VPN",
    subtitle: "Terowongan aman lewat internet publik.",
    icon: "🛡️",
    tag: "Layanan",
    blocks: [
      {
        type: "text",
        content:
          "VPN (Virtual Private Network) membuat terowongan terenkripsi di atas internet publik. Data yang lewat tidak bisa dibaca orang lain, seolah kamu berada di jaringan yang sama.",
      },
      {
        type: "table",
        headers: ["Jenis VPN", "Kegunaan"],
        rows: [
          ["Remote access", "Karyawan dari rumah terhubung aman ke kantor."],
          ["Site-to-site", "Menghubungkan dua kantor seolah satu jaringan."],
          ["Client VPN", "Perorangan menyembunyikan/amankan trafik."],
        ],
      },
      {
        type: "text",
        content:
          "Protokol VPN yang umum: IPsec (paling umum di enterprise), WireGuard (modern & ringan), OpenVPN (open source), dan SSL/TLS VPN (lewat browser, port 443).",
      },
      {
        type: "diagram",
        content:
          "Laptop di rumah ~~~ internet ~~~~ [ VPN Gateway kantor ] ---- server internal\n        (terowongan terenkripsi)        (seolah berada di kantor)",
      },
      {
        type: "tip",
        content:
          "Karena terenkripsi, isi paket tidak bisa dibaca. Tapi metadata seperti IP tujuan masih terlihat. Ini kenapa keamanan tetap berlapis.",
      },
    ],
  },
  {
    id: "ipv6",
    title: "IPv6",
    subtitle: "Alamat generasi baru karena IPv4 hampir habis.",
    icon: "🆙",
    tag: "Addressing",
    blocks: [
      {
        type: "text",
        content:
          "IPv4 cuma punya sekitar 4,3 miliar alamat dan sudah habis. IPv6 dibuat dengan 128 bit sehingga jumlahnya nyaris tidak terbatas.",
      },
      {
        type: "text",
        content:
          "IPv6 ditulis dalam heksadesimal, dipisah titik dua. Contoh: 2001:0db8:85a3:0000:0000:8a2e:0370:7334. Bisa disingkat dengan menghilangkan nol di depan dan menggabungkan blok nol jadi ::.",
      },
      {
        type: "diagram",
        content:
          "Full  : 2001:0db8:85a3:0000:0000:0000:0370:7334\nSingkat: 2001:db8:85a3::370:7334\n         (:: mewakili deretan blok nol)",
      },
      {
        type: "table",
        headers: ["Jenis alamat", "Fungsi"],
        rows: [
          ["Global unicast", "Alamat publik, bisa diakses internet."],
          ["Link-local (fe80::/10)", "Otomatis, hanya berlaku di satu link lokal."],
          ["Unique local (fc00::/7)", "Mirip private IP di IPv4."],
          ["Multicast (ff00::/8)", "Kirim ke sekelompok penerima."],
        ],
      },
      {
        type: "text",
        content:
          "IPv6 tidak butuh broadcast (pakai multicast), tidak butuh NAT, dan device bisa mengonfigurasi IP sendiri tanpa DHCP lewat fitur SLAAC.",
      },
      {
        type: "tip",
        content:
          "Saat belajar IPv6, fokus dulu pahami bentuk alamat dan jenis-jenisnya. Subnet di IPv6 biasanya /64 untuk LAN.",
      },
    ],
  },
  {
    id: "wireshark",
    title: "Wireshark & Analisa Paket",
    subtitle: "Melihat isi percakapan jaringan secara nyata.",
    icon: "🦈",
    tag: "Operasional",
    blocks: [
      {
        type: "text",
        content:
          "Wireshark menangkap paket yang lewat di interface jaringan dan menampilkannya secara detail. Ini alat paling penting buat troubleshooting dan belajar protokol secara nyata.",
      },
      {
        type: "list",
        items: [
          "Pilih interface (WiFi/Kabel) lalu klik Start untuk mulai capture.",
          "Gunakan display filter untuk menyaring, misal ketik http atau dns.",
          "Klik satu paket untuk melihat isinya layer per layer (Ethernet, IP, TCP).",
          "Ikuti percakapan dengan klik kanan lalu Follow -> TCP Stream.",
        ],
      },
      {
        type: "diagram",
        content:
          "Filter yang sering dipakai:\n  ip.addr == 192.168.1.10     -> trafik dari/ke IP tertentu\n  tcp.port == 443             -> trafik HTTPS\n  icmp                        -> trafik ping\n  dns                         -> trafik DNS\n  http.request.method == GET  -> permintaan web",
      },
      {
        type: "text",
        content:
          "Yang paling sering dianalisa pemula: TCP 3-way handshake (SYN, SYN-ACK, ACK), permintaan DNS, paket ping, dan ARP request/reply.",
      },
      {
        type: "tip",
        content:
          "Latihan terbaik: buka satu website sambil capture di Wireshark, lalu coba temukan handshake TCP dan paket DNS-nya. Kalau bisa jelasin, kamu sudah paham jaringan lebih dari banyak orang.",
      },
    ],
  },
  {
    id: "wireless",
    title: "Wireless (WiFi)",
    subtitle: "Jaringan tanpa kabel dan tantangannya.",
    icon: "📡",
    tag: "Perangkat",
    blocks: [
      {
        type: "text",
        content:
          "WiFi mengikuti standar IEEE 802.11 dan berjalan di gelombang radio. Karena mediumnya udara dan dibagi bersama, WiFi jauh lebih rentan gangguan dibanding kabel.",
      },
      {
        type: "table",
        headers: ["Band", "Karakter"],
        rows: [
          ["2,4 GHz", "Jangkauan jauh, tapi lambat dan banyak gangguan (banyak device)."],
          ["5 GHz", "Lebih cepat, lebih sedikit gangguan, jangkauan lebih pendek."],
          ["6 GHz (WiFi 6E)", "Paling lega tapi butuh device yang mendukung."],
        ],
      },
      {
        type: "text",
        content:
          "SSID adalah nama WiFi yang kamu lihat. BSSID adalah MAC address access point-nya. Channel adalah kanal frekuensi; kalau bertabrakan dengan tetangga, koneksi melambat.",
      },
      {
        type: "table",
        headers: ["Keamanan WiFi", "Status"],
        rows: [
          ["WEP", "Sudah bobol, jangan dipakai."],
          ["WPA", "Lawas, ada celah."],
          ["WPA2", "Standar minimal aman sekarang."],
          ["WPA3", "Paling aman, pakai kalau device mendukung."],
          ["WPA2/3-Enterprise", "Pakai login akun (802.1X), untuk kantor."],
        ],
      },
      {
        type: "tip",
        content:
          "Untuk kantor, pakai WPA2/3-Enterprise + RADIUS. Untuk rumah, WPA2/WPA3 dengan password kuat sudah cukup.",
      },
    ],
  },
  {
    id: "stp-etherchannel",
    title: "STP & EtherChannel",
    subtitle: "Mencegah loop dan menambah bandwidth di switch.",
    icon: "🔁",
    tag: "Switching",
    blocks: [
      {
        type: "text",
        content:
          "Kalau kabel switch tersambung membentuk lingkaran (loop), broadcast akan berputar tanpa henti dan jaringan tumbang. STP (Spanning Tree Protocol) mencegahnya dengan mematikan sebagian port secara logis.",
      },
      {
        type: "diagram",
        content:
          "   [Switch A]────────[Switch B]\n        │                  │\n        └─────[Switch C]───┘\n\nLoop terdeteksi -> STP memblokir satu link\nagar hanya ada satu jalur aktif (anti-loop).",
      },
      {
        type: "text",
        content:
          "STP memilih satu switch sebagai root bridge, lalu setiap switch menghitung jalur terbaik. Port yang kalah jadi blocking, tapi siap menggantikan kalau link utama mati.",
      },
      {
        type: "text",
        content:
          "EtherChannel menggabungkan beberapa kabel fisik jadi satu link logis. Manfaatnya: bandwidth bertambah, dan kalau satu kabel putus link tetap jalan (redundancy).",
      },
      {
        type: "tip",
        content:
          "Jangan asal colok kabel antar switch berkeliling tanpa mikir. Bisa bikin loop. Kalau perlu lebih dari satu link, pakai EtherChannel.",
      },
    ],
  },
  {
    id: "ospf-bgp",
    title: "OSPF & BGP Lebih Dalam",
    subtitle: "Dua protokol routing yang menggerakkan dunia.",
    icon: "🌐",
    tag: "Routing",
    blocks: [
      {
        type: "text",
        content:
          "OSPF dipakai di dalam satu organisasi. Router yang bertetangga saling bertukar informasi topologi dan menghitung jalur terbaik berdasarkan cost. Informasinya disimpan di LSDB (Link-State Database).",
      },
      {
        type: "diagram",
        content:
          "OSPF neighbor:\n  Router A ---HELLO--- Router B\n     (kenalan)   (tukar topologi)   (hitung jalur terbaik)\n\n  Semua router menyimpan peta jaringan yang sama.",
      },
      {
        type: "text",
        content:
          "BGP menghubungkan antar organisasi/ISP yang disebut Autonomous System (AS). BGP memilih jalur berdasarkan kebijakan bisnis dan atribut, bukan sekadar jarak. Karena itulah BGP mengatur rute seluruh internet.",
      },
      {
        type: "table",
        headers: ["Aspek", "OSPF", "BGP"],
        rows: [
          ["Skala", "Dalam 1 organisasi", "Antar ISP/AS"],
          ["Fokus", "Jalur tercepat/murah", "Kebijakan & stabilitas"],
          ["Tipe", "Link-state", "Path-vector"],
        ],
      },
      {
        type: "tip",
        content:
          "Untuk karier, kuasai OSPF sampai bisa konfigurasi dan troubleshooting. BGP cukup paham konsep dulu; detailnya dipelajari saat kerja di ISP/telco.",
      },
    ],
  },
  {
    id: "qos",
    title: "QoS (Quality of Service)",
    subtitle: "Kasih prioritas buat trafik yang penting.",
    icon: "🎚️",
    tag: "Layanan",
    blocks: [
      {
        type: "text",
        content:
          "QoS mengatur siapa yang dapat prioritas saat jaringan padat. Tanpa QoS, download file bisa bikin video call patah-patah karena semua trafik dianggap sama.",
      },
      {
        type: "text",
        content:
          "Caranya: trafik diklasifikasi lalu ditandai (marking dengan DSCP), lalu diantrikan berdasarkan prioritas. Bisa juga dibatasi (policing) atau diratakan (shaping).",
      },
      {
        type: "diagram",
        content:
          "Trafik masuk -> klasifikasi -> marking -> antrian\n\n  Prioritas tinggi : VoIP, video call   (duluan)\n  Prioritas sedang : web, email\n  Prioritas rendah : download, backup   (dikemudiankan)",
      },
      {
        type: "tip",
        content:
          "Aturan praktis: jangan kasih prioritas ke semua hal, nanti tidak ada yang istimewa. Tandai hanya trafik yang benar-benar sensitif delay seperti suara dan video.",
      },
    ],
  },
  {
    id: "network-design",
    title: "Desain Jaringan & Redundansi",
    subtitle: "Cara mendesain jaringan yang rapi dan tidak mudah mati.",
    icon: "🏗️",
    tag: "Design",
    blocks: [
      {
        type: "text",
        content:
          "Jaringan kantor yang baik mengikuti model hierarki tiga lapis. Ini bikin jaringan mudah dikembangkan, mudah dirawat, dan tetap jalan kalau sebagian rusak.",
      },
      {
        type: "diagram",
        content:
          "        [ Core ]        <- inti, kecepatan tinggi\n         /    \\\n  [Distribution] [Distribution]  <- kebijakan & routing\n    /     \\        /     \\\n[Access][Access][Access][Access]  <- tempat device nyambung",
      },
      {
        type: "text",
        content:
          "Redundansi artinya menyiapkan jalur cadangan. Kalau satu link mati, trafik pindah otomatis. Contoh: dua uplink, dua switch, dua ISP, dan protokol gateway redundan seperti HSRP/VRRP.",
      },
      {
        type: "list",
        items: [
          "Redundant link: pakai STP/EtherChannel biar tidak loop tapi tetap ada cadangan.",
          "Redundant gateway: HSRP/VRRP bikin dua router seolah satu gateway.",
          "Redundant ISP: dua penyedia internet, salah satu mati tetap online.",
          "Dokumentasi: catat diagram dan alokasi IP (IPAM). Jaringan tanpa dokumentasi bikin susah saat darurat.",
        ],
      },
      {
        type: "tip",
        content:
          "Prinsip desain: jangan ada titik tunggal yang bikin seluruh jaringan mati (single point of failure). Selalu pikirkan 'kalau ini mati, apa yang terjadi?'",
      },
    ],
  },
  {
    id: "monitoring",
    title: "Monitoring & Observability",
    subtitle: "Mengawasi jaringan sebelum masalah jadi besar.",
    icon: "📊",
    tag: "Operasional",
    blocks: [
      {
        type: "text",
        content:
          "Network engineer yang pro tidak menunggu user mengeluh. Dia memantau jaringan terus-menerus supaya masalah ketahuan lebih awal.",
      },
      {
        type: "table",
        headers: ["Protokol", "Kegunaan"],
        rows: [
          ["SNMP", "Mengambil data perangkat (CPU, memori, interface)."],
          ["Syslog", "Mengirim log event dari perangkat ke server pusat."],
          ["NetFlow", "Menghitung trafik siapa ke siapa, untuk analisa."],
          ["NTP", "Menyamakan jam semua perangkat agar log akurat."],
        ],
      },
      {
        type: "text",
        content:
          "Tool populer: Zabbix, LibreNMS, Prometheus + Grafana untuk visualisasi. Semua data itu digabung jadi dashboard dan alert otomatis.",
      },
      {
        type: "tip",
        content:
          "Jam yang tidak sinkron (NTP) bikin log kacau dan sulit investigasi insiden. Pastikan NTP jalan di semua perangkat sejak awal.",
      },
    ],
  },
  {
    id: "automation",
    title: "Network Automation & Programmability",
    subtitle: "Otomasi kerjaan jaringan pakai kode — ini pembeda kamu.",
    icon: "🤖",
    tag: "Otomasi",
    blocks: [
      {
        type: "text",
        content:
          "Konfigurasi manual satu per satu untuk ratusan perangkat itu lambat dan rawan salah. Network automation membuat perubahan jadi terprogram, konsisten, dan bisa diulang.",
      },
      {
        type: "table",
        headers: ["Alat", "Fungsi"],
        rows: [
          ["Python (Netmiko/NAPALM)", "Konek ke perangkat dan konfigurasi lewat SSH."],
          ["Ansible", "Jalankan perubahan ke banyak perangkat dari satu playbook."],
          ["NETCONF/RESTCONF", "Protokol standar konfigurasi via API."],
          ["Terraform", "Kelola infrastruktur sebagai kode."],
          ["Git", "Menyimpan & melacak perubahan konfigurasi."],
        ],
      },
      {
        type: "diagram",
        content:
          "Tanpa otomasi:          Dengan otomasi:\n login ke 50 router      jalankan 1 playbook\n satu per satu            -> 50 router beres\n (berjam-jam, rawan)      (menit, konsisten)",
      },
      {
        type: "tip",
        content:
          "Kalau kamu bisa networking DAN ngoding, kamu bukan cuma network engineer biasa. Kamu calon NetDevOps, dan itu langka serta bernilai tinggi.",
      },
    ],
  },
  {
    id: "sdn-cloud",
    title: "SDN & Cloud Networking",
    subtitle: "Masa depan jaringan: terpusat dan di cloud.",
    icon: "☁️",
    tag: "Design",
    blocks: [
      {
        type: "text",
        content:
          "SDN (Software-Defined Networking) memisahkan control plane (otak yang ambil keputusan) dari data plane (yang meneruskan paket). Kontrolnya jadi terpusat dan bisa diprogram.",
      },
      {
        type: "text",
        content:
          "Di cloud (AWS/Azure/GCP), jaringan dibangun lewat software. Konsepnya perlu kamu kenali karena makin banyak perusahaan pindah ke sana.",
      },
      {
        type: "table",
        headers: ["On-prem", "Cloud"],
        rows: [
          ["Switch & router fisik", "VPC / VNet (jaringan virtual)"],
          ["VLAN", "Subnet"],
          ["Firewall fisik", "Security Group / NACL"],
          ["Routing table router", "Route Table"],
          ["Load balancer hardware", "Load Balancer cloud (ALB/NLB)"],
        ],
      },
      {
        type: "tip",
        content:
          "Kalau sudah kuat networking klasik, belajar cloud networking jauh lebih mudah karena konsepnya sama, cuma istilahnya beda.",
      },
    ],
  },
  {
    id: "security-lanjutan",
    title: "Keamanan Jaringan Lanjutan",
    subtitle: "Crypto, PKI, dan prinsip pertahanan berlapis.",
    icon: "🔐",
    tag: "Keamanan",
    blocks: [
      {
        type: "text",
        content:
          "Ada dua cara enkripsi: symmetric (satu kunci sama, cepat) dan asymmetric (kunci publik + privat, lebih aman untuk bertukar). Hashing (seperti SHA-256) memastikan data tidak berubah.",
      },
      {
        type: "text",
        content:
          "PKI dan sertifikat digital memungkinkan dua pihak saling percaya lewat Certificate Authority (CA). Ini dasar dari HTTPS dan banyak sistem keamanan.",
      },
      {
        type: "diagram",
        content:
          "TLS Handshake (versi sederhana):\n  Client  --->  \"Halo, saya mau koneksi aman\"\n  Server  --->  kirim sertifikat (diverifikasi ke CA)\n  Client  <-->  sepakati kunci sesi\n  Data pun terenkripsi lewat kunci itu",
      },
      {
        type: "list",
        items: [
          "Defense in depth: jangan hanya mengandalkan satu lapis pertahanan.",
          "Segmentasi: pisahkan jaringan penting jauh dari yang lain.",
          "Zero trust: verifikasi tiap akses, jangan percaya default.",
          "Least privilege: beri izin seperlunya saja.",
        ],
      },
      {
        type: "tip",
        content:
          "Network engineer yang paham security jadi sangat bernilai, karena banyak serangan masuk lewat pemahaman jaringan yang salah. Ini jembatan alami ke karier security.",
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Metodologi Troubleshooting",
    subtitle: "Cara sistematis menemukan masalah tanpa panik.",
    icon: "🧰",
    tag: "Operasional",
    blocks: [
      {
        type: "text",
        content:
          "Engineer pro tidak menebak-nebak. Dia mengikuti langkah sistematis dari bawah ke atas (bottom-up) atau atas ke bawah (top-down), sesuai situasi.",
      },
      {
        type: "diagram",
        content:
          "Bottom-up (masalah fisik dulu):\n  L1 kabel/lampu  ->  L2 MAC/VLAN  ->  L3 IP/routing  ->  L4 port  ->  L7 aplikasi\n\nTop-down (masalah aplikasi dulu):\n  L7 aplikasi  ->  L4 port  ->  L3 IP  ->  L2 MAC  ->  L1 kabel",
      },
      {
        type: "list",
        items: [
          "Tentukan dulu: masalahnya satu user, satu bagian, atau semua orang?",
          "Cek yang paling gampang dan paling sering dulu (kabel, WiFi, gateway).",
          "Test bertahap: ping localhost, ping gateway, ping IP internet, ping domain (nanti didiagnosis dari mana yang gagal).",
          "Catat perubahan dan hasilnya, jangan ubah banyak hal sekaligus.",
        ],
      },
      {
        type: "diagram",
        content:
          "Urutan tes yang menceritakan banyak hal:\n  ping 127.0.0.1     -> jaringan internal device hidup?\n  ping <gateway>     -> sampai ke router?\n  ping 8.8.8.8       -> sampai ke internet (routing/NAT)?\n  ping google.com    -> DNS jalan?",
      },
      {
        type: "tip",
        content:
          "Kalau ping 8.8.8.8 berhasil tapi ping google.com gagal, masalahnya di DNS, bukan internet. Kemampuan membaca hasil tes seperti ini bikin kamu cepat menemukan akar masalah.",
      },
    ],
  },
  {
    id: "mpls-wan",
    title: "WAN & MPLS",
    subtitle: "Menghubungkan lokasi berjauhan skala besar.",
    icon: "🏢",
    tag: "Routing",
    blocks: [
      {
        type: "text",
        content:
          "WAN menghubungkan kantor-kantor yang berjauhan. Pilihan klasik: sewa line (MPLS), VSAT, atau sekarang yang populer SD-WAN di atas internet.",
      },
      {
        type: "text",
        content:
          "MPLS mengarahkan paket berdasarkan label, bukan IP tujuan. Kelebihannya: cepat, stabil, dan bisa menjamin kualitas per kelas trafik. Banyak dipakai bank dan perusahaan besar.",
      },
      {
        type: "text",
        content:
          "SD-WAN adalah pendekatan modern: memanfaatkan beberapa koneksi internet (termasuk murah) dan mengaturnya lewat software, sering jadi alternatif MPLS yang lebih hemat.",
      },
      {
        type: "tip",
        content:
          "MPLS jarang ditanya detail buat posisi entry-level. Cukup paham konsepnya; detailnya dipelajari saat kamu kerja di telco atau enterprise besar.",
      },
    ],
  },
  {
    id: "media-jaringan",
    title: "Media Jaringan (Kabel & Nirkabel)",
    subtitle: "Jalan raya tempat data lewat.",
    icon: "🛤️",
    tag: "Dasar",
    blocks: [
      {
        type: "text",
        content:
          "Data butuh 'jalan' untuk berpindah. Analoginya: kabel tembaga itu jalan kampung, fiber optik itu jalan tol super cepat, dan wireless itu jembatan sinyal di udara.",
      },
      {
        type: "table",
        headers: ["Media", "Analoginya", "Kelebihan"],
        rows: [
          ["Kabel UTP (tembaga)", "Jalan kampung", "Murah, gampang dipasang"],
          ["Fiber optik", "Jalan tol cahaya", "Sangat cepat, jauh, tahan gangguan"],
          ["Kabel coaxial", "Jalan lama", "Dipakai TV kabel/modem lawas"],
          ["Wireless (radio)", "Jembatan udara", "Tanpa kabel, fleksibel"],
        ],
      },
      {
        type: "text",
        content:
          "Kabel UTP dikelompokkan dalam kategori (Cat5e, Cat6, Cat6a). Makin tinggi kategorinya, makin cepat dan tahan gangguan. Konektornya RJ45.",
      },
      {
        type: "text",
        content:
          "Fiber optik punya dua jenis: single-mode (jarak sangat jauh, antar kota) dan multi-mode (jarak menengah, dalam gedung/data center).",
      },
      {
        type: "tip",
        content:
          "Kabel yang benar-benar berpasangan (twisted pair) lebih tahan gangguan karena dua kabel saling membatalkan noise. Ini kenapa disebut unshielded twisted pair (UTP).",
      },
    ],
  },
  {
    id: "topologi",
    title: "Topologi Jaringan",
    subtitle: "Bentuk/tata letak hubungan antar device.",
    icon: "🕸️",
    tag: "Dasar",
    blocks: [
      {
        type: "text",
        content:
          "Topologi itu bentuk susunan jaringan. Ini seperti tata letak kota: ada yang jalan melingkar, ada yang semua menuju satu pusat.",
      },
      {
        type: "table",
        headers: ["Topologi", "Bentuk", "Catatan"],
        rows: [
          ["Star", "Semua ke satu pusat (switch)", "Paling umum sekarang"],
          ["Mesh", "Semua terhubung banyak jalur", "Paling andal, mahal"],
          ["Bus", "Satu kabel utama", "Lawas, rentan"],
          ["Ring", "Melingkar", "Jarang dipakai"],
          ["Hybrid", "Campuran", "Dipakai di jaringan nyata"],
        ],
      },
      {
        type: "diagram",
        content:
          "STAR (paling umum)          MESH (paling andal)\n        [PC]                        [A]---[B]\n         │                        /│ \\  /│\n     [Switch]---[PC]            [C]---[D] \\ /\n         │                        \\  X  /\n        [PC]                         [E]",
      },
      {
        type: "text",
        content:
          "Di LAN modern, topologi fisiknya star (semua ke switch) tapi logisnya bisa mesh. Internet sendiri adalah jaringan mesh raksasa yang saling terhubung.",
      },
      {
        type: "tip",
        content:
          "Kalau satu jalur putus di star, cuma device itu yang mati. Kalau di bus, semua bisa mati. Ini kenapa star menang.",
      },
    ],
  },
  {
    id: "encapsulation",
    title: "Cara Data Bepergian (Encapsulation)",
    subtitle: "Memahami perjalanan paket sampai detail.",
    icon: "🎁",
    tag: "Dasar",
    blocks: [
      {
        type: "text",
        content:
          "Waktu data dikirim, dia dibungkus berlapis-lapis. Analoginya kirim barang: isi barang → dimasukkan kardus → ditempel label alamat → ditaruh di truk. Tiap lapis menambah info.",
      },
      {
        type: "diagram",
        content:
          "Aplikasi   : DATA\nTransport  : [TCP][DATA]\nNetwork    : [IP][TCP][DATA]\nData Link  : [MAC][IP][TCP][DATA][FCS]\nPhysical   : 1011010110... (sinyal)",
      },
      {
        type: "text",
        content:
          "Di penerima, urutannya dibalik: bungkus dibuka dari luar ke dalam sampai DATA muncul di aplikasi. Proses bungkus = encapsulation, buka = de-encapsulation.",
      },
      {
        type: "table",
        headers: ["Layer", "Nama unit data (PDU)"],
        rows: [
          ["Aplikasi", "Data"],
          ["Transport", "Segment"],
          ["Network", "Packet"],
          ["Data Link", "Frame"],
          ["Physical", "Bit"],
        ],
      },
      {
        type: "tip",
        content:
          "Kalau kamu paham encapsulation, kamu paham 'kenapa' dari semua layer OSI. Ini fondasi debugging: tahu di bungkus mana masalahnya.",
      },
    ],
  },
  {
    id: "ethernet-switch",
    title: "Cara Kerja Switch (Ethernet)",
    subtitle: "Kenapa switch lebih pintar dari hub.",
    icon: "🧠",
    tag: "Switching",
    blocks: [
      {
        type: "text",
        content:
          "Switch seperti resepsionis yang hafal siapa ada di ruangan mana. Awalnya dia nggak tahu, tapi belajar sendiri dari setiap data yang lewat.",
      },
      {
        type: "text",
        content:
          "Setiap frame yang masuk, switch mencatat alamat MAC pengirim dan port asalnya ke MAC address table. Jadi lama-lama dia tahu tiap MAC ada di port mana.",
      },
      {
        type: "diagram",
        content:
          "1) PC A kirim ke PC B (switch belum tahu B di mana)\n   -> switch FLOOD ke semua port (kecuali sumber)\n   -> sambil catat: A ada di port 1\n\n2) PC B balas\n   -> switch catat: B ada di port 2\n\n3) Lain kali A kirim ke B\n   -> switch langsung UNICAST ke port 2 (nggak flood lagi)",
      },
      {
        type: "table",
        headers: ["Istilah", "Arti"],
        rows: [
          ["Flooding", "Kirim ke semua port saat tujuan belum diketahui"],
          ["Unicast", "Kirim ke satu port tujuan yang sudah diketahui"],
          ["Aging", "Entri lama dihapus kalau tak ada aktivitas"],
        ],
      },
      {
        type: "tip",
        content:
          "Hub itu 'teriak ke semua orang' (boros & bikin tabrakan). Switch itu 'mengantar ke orang yang tepat'. Itu bedanya.",
      },
    ],
  },
  {
    id: "subnetting-vlsm",
    title: "Subnetting VLSM + Contoh Soal",
    subtitle: "Membagi alamat sesuai kebutuhan, bukan sama rata.",
    icon: "🧮",
    tag: "Addressing",
    blocks: [
      {
        type: "text",
        content:
          "VLSM (Variable Length Subnet Mask) artinya membagi subnet dengan ukuran berbeda-beda sesuai kebutuhan. Analoginya: bagi lahan — keluarga besar dapat lahan besar, keluarga kecil dapat lahan kecil. Bukan dibagi rata.",
      },
      {
        type: "text",
        content:
          "Contoh: punya 192.168.1.0/24 (256 alamat), mau dibagi untuk 100 host, 50 host, 25 host, dan 2 link router. Urutkan dari kebutuhan terbesar ke terkecil.",
      },
      {
        type: "diagram",
        content:
          "Butuh 100 host -> 2^7-2 = 126  -> pakai /25\n  Subnet: 192.168.1.0/25   (host .1 - .126)\n\nButuh 50 host  -> 2^6-2 = 62   -> pakai /26\n  Subnet: 192.168.1.128/26 (host .129 - .190)\n\nButuh 25 host  -> 2^5-2 = 30   -> pakai /27\n  Subnet: 192.168.1.192/27 (host .193 - .222)\n\nButuh 2 host   -> 2^2-2 = 2    -> pakai /30\n  Subnet: 192.168.1.224/30 (host .225 - .226)",
      },
      {
        type: "list",
        items: [
          "Langkah 1: urutkan kebutuhan dari terbesar ke terkecil.",
          "Langkah 2: pilih mask yang cukup (host = 2^n - 2).",
          "Langkah 3: alokasikan blok berurutan, jangan tumpang tindih.",
          "Langkah 4: sisanya cadangan untuk pengembangan.",
        ],
      },
      {
        type: "tip",
        content:
          "Kalau sudah paham VLSM, kamu sudah di level yang bikin banyak orang menyerah. Latih terus sampai otomatis.",
      },
    ],
  },
  {
    id: "cli-cisco",
    title: "CLI Cisco Dasar (Praktik)",
    subtitle: "Perintah yang wajib kamu kuasai di perangkat.",
    icon: "⌨️",
    tag: "Praktik",
    blocks: [
      {
        type: "text",
        content:
          "Perangkat jaringan dikonfigurasi lewat CLI (Command Line Interface). Ada mode bertingkat, seperti naik tangga: makin dalam, makin berkuasa.",
      },
      {
        type: "diagram",
        content:
          "Router>              -> user mode (lihat saja)\nRouter#              -> privileged mode (enable)\nRouter(config)#      -> global config (ubah setelan)\nRouter(config-if)#   -> interface config (atur port)",
      },
      {
        type: "diagram",
        content:
          "Perintah yang sering dipakai:\n  enable\n  configure terminal\n  interface gigabitEthernet0/0\n    ip address 192.168.1.1 255.255.255.0\n    no shutdown\n  exit\n  show ip interface brief\n  show running-config\n  copy running-config startup-config",
      },
      {
        type: "text",
        content:
          "Perintah 'show' itu mata kamu: show ip interface brief (lihat status port), show running-config (lihat konfigurasi aktif), show ip route (lihat tabel routing).",
      },
      {
        type: "tip",
        content:
          "Simpan konfigurasi! Tanpa 'copy running-config startup-config', setelan hilang saat perangkat restart. Ini kesalahan pemula nomor satu.",
      },
    ],
  },
  {
    id: "linux-net",
    title: "Perintah Jaringan di Linux",
    subtitle: "Bekal wajib buat troubleshooting & automation.",
    icon: "🐧",
    tag: "Praktik",
    blocks: [
      {
        type: "text",
        content:
          "Network engineer zaman sekarang wajib nyaman di Linux, karena server dan alat otomasi jalan di sana. Ini perintah yang paling sering dipakai.",
      },
      {
        type: "table",
        headers: ["Perintah", "Fungsi"],
        rows: [
          ["ip a", "Lihat IP address & interface"],
          ["ip r", "Lihat tabel routing"],
          ["ss -tuln", "Lihat port yang terbuka/listening"],
          ["ping", "Tes koneksi ke host"],
          ["traceroute", "Lihat jalur/hop ke tujuan"],
          ["dig / nslookup", "Tes DNS"],
          ["curl", "Tes akses web dari CLI"],
          ["tcpdump", "Tangkap paket di terminal"],
          ["ssh", "Remote ke perangkat/server"],
        ],
      },
      {
        type: "diagram",
        content:
          "Contoh diagnosa cepat:\n  ip a                 -> saya punya IP berapa?\n  ip r                 -> gateway saya siapa?\n  ping 8.8.8.8         -> internet jalan?\n  dig google.com       -> DNS jalan?",
      },
      {
        type: "tip",
        content:
          "Di Windows padanannya: ipconfig, route print, netstat -an, nslookup. Konsepnya sama, tinggal beda nama perintah.",
      },
    ],
  },
  {
    id: "studi-kasus",
    title: "Studi Kasus: Internet Mati",
    subtitle: "Cara berpikir engineer saat masalah nyata.",
    icon: "🚨",
    tag: "Troubleshooting",
    blocks: [
      {
        type: "text",
        content:
          "Bayangkan user komplain: 'Internet saya mati.' Engineer pro nggak langsung panik — dia menyempitkan masalah lewat tes berurutan. Ini rangkaian tes yang menceritakan banyak hal.",
      },
      {
        type: "diagram",
        content:
          "ping 127.0.0.1   -> device sendiri hidup? (kalau gagal: masalah internal/NIC)\nping <gateway>    -> sampai ke router? (kalau gagal: kabel/WiFi/VLAN/IP salah)\nping 8.8.8.8      -> sampai internet? (kalau gagal: routing/NAT/ISP)\nping google.com   -> DNS jalan? (kalau gagal: masalah DNS, bukan internet)",
      },
      {
        type: "table",
        headers: ["Gejala", "Kemungkinan penyebab"],
        rows: [
          ["Dapat IP 169.254.x.x", "Gagal DHCP / kabel / WiFi"],
          ["Ping gateway gagal", "Kabel putus, VLAN salah, WiFi drop"],
          ["Ping 8.8.8.8 gagal", "Gateway/routing/NAT/ISP bermasalah"],
          ["Ping IP bisa, domain gagal", "Masalah DNS"],
          ["Lambat tapi jalan", "Bandwidth penuh, interferensi, duplikat IP"],
        ],
      },
      {
        type: "text",
        content:
          "Alur berpikir ini yang membedakan teknisi dan engineer. Teknisi menebak; engineer menguji dan menyempitkan sampai ketemu akar masalah.",
      },
      {
        type: "tip",
        content:
          "Selalu tanya: masalahnya satu orang, satu ruangan, atau semua orang? Jawabannya langsung memotong separuh kemungkinan.",
      },
    ],
  },
];
