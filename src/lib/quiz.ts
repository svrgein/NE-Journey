export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const quizzes: Record<string, QuizQuestion[]> = {
  osi: [
    {
      question: "OSI terdiri dari berapa layer?",
      options: ["5", "6", "7", "8"],
      answer: 2,
      explanation: "Model OSI punya 7 layer, dari Physical sampai Application.",
    },
    {
      question: "Layer mana yang mengurus IP address dan mencari rute?",
      options: ["Transport", "Network", "Data Link", "Physical"],
      answer: 1,
      explanation: "Layer Network (L3) yang pegang IP address dan cari rute.",
    },
    {
      question: "Pada proses encapsulation, layer Transport menambahkan apa?",
      options: ["Alamat MAC", "Alamat IP", "Nomor dan port", "Sinyal listrik"],
      answer: 2,
      explanation: "L4 Transport nambahin TCP dan port ke data sebelum turun ke bawah.",
    },
  ],
  subnetting: [
    {
      question: "Dengan subnet mask /24, berapa host yang bisa dipakai?",
      options: ["256", "254", "128", "255"],
      answer: 1,
      explanation: "2^8 - 2 = 254, karena network dan broadcast nggak bisa dipakai device.",
    },
    {
      question: "Magic number untuk menghitung blok subnet dihitung dengan rumus?",
      options: ["256 - nilai oktet mask", "256 + nilai oktet mask", "nilai oktet mask - 2", "2 x nilai oktet mask"],
      answer: 0,
      explanation: "Magic number = 256 dikurangi nilai oktet subnet mask.",
    },
    {
      question: "Pada 192.168.1.10/26, alamat broadcast-nya adalah?",
      options: ["192.168.1.63", "192.168.1.64", "192.168.1.127", "192.168.1.255"],
      answer: 0,
      explanation: ".10 masuk blok 0-63, jadi broadcast-nya 192.168.1.63.",
    },
  ],
  "tcp-udp": [
    {
      question: "Protokol layer Transport yang menjamin data sampai dan urut adalah?",
      options: ["UDP", "TCP", "IP", "ICMP"],
      answer: 1,
      explanation: "TCP itu tercatat, dicek, diurutkan, dan dikirim ulang kalau hilang.",
    },
    {
      question: "TCP membuka koneksi dulu dengan cara?",
      options: ["3-way handshake (SYN, SYN-ACK, ACK)", "Langsung kirim data", "Broadcast ARP", "Minta IP ke DHCP"],
      answer: 0,
      explanation: "TCP pakai 3-way handshake biar dua sisi siap sebelum data mengalir.",
    },
    {
      question: "Aplikasi yang paling cocok pakai UDP adalah?",
      options: ["Email", "Download file", "Video call", "SSH"],
      answer: 2,
      explanation: "Video call mementingkan kecepatan, frame hilang dikit nggak masalah.",
    },
  ],
  "router-switch": [
    {
      question: "Switch bekerja di layer berapa dan lihat alamat apa?",
      options: ["L3, IP address", "L2, MAC address", "L4, port", "L1, sinyal"],
      answer: 1,
      explanation: "Switch kerja di Data Link (L2) dan lihat MAC address.",
    },
    {
      question: "Router tugasnya menghubungkan?",
      options: ["Device dalam satu jaringan", "Antar jaringan berbeda", "Dua kabel dalam satu switch", "Port di VLAN yang sama"],
      answer: 1,
      explanation: "Router (L3) hubungin antar jaringan berbeda pakai IP address.",
    },
    {
      question: "Dua device di jaringan sama nggak bisa saling ping, kamu curigai?",
      options: ["Switch/VLAN", "ISP", "DNS server", "Kabel ISP"],
      answer: 0,
      explanation: "Masalah di jaringan yang sama biasanya ada di switch atau VLAN.",
    },
  ],
  "ip-address": [
    {
      question: "IP private kelas C berada di range?",
      options: ["10.0.0.0 - 10.255.255.255", "172.16.0.0 - 172.31.255.255", "192.168.0.0 - 192.168.255.255", "127.0.0.0 - 127.255.255.255"],
      answer: 2,
      explanation: "Kelas C private pakai range 192.168.0.0 sampai 192.168.255.255.",
    },
    {
      question: "Alamat 169.254.x.x (APIPA) muncul kalau?",
      options: ["Device gagal dapat DHCP", "DNS mati", "Gateway salah", "IP duplikat"],
      answer: 0,
      explanation: "APIPA muncul otomatis saat device gagal dapet IP dari DHCP.",
    },
    {
      question: "IP 192.168.1.10 termasuk kelas?",
      options: ["A", "B", "C", "D"],
      answer: 2,
      explanation: "Oktet pertama 192 masuk range kelas C (192-223).",
    },
  ],
  "dns-dhcp-arp": [
    {
      question: "DNS berfungsi untuk?",
      options: ["Bagi IP otomatis", "Terjemah nama domain jadi IP", "Cari MAC dari IP", "Enkripsi data"],
      answer: 1,
      explanation: "DNS nerjemahin nama domain jadi IP karena komputer cuma paham angka.",
    },
    {
      question: "Proses DHCP memberi IP otomatis disebut?",
      options: ["DORA", "SYN-ACK", "OSPF", "DSCP"],
      answer: 0,
      explanation: "Urutan DHCP itu Discover, Offer, Request, Acknowledge alias DORA.",
    },
    {
      question: "ARP mencari?",
      options: ["IP dari MAC", "MAC dari IP", "Domain dari IP", "Port dari IP"],
      answer: 1,
      explanation: "ARP nyari MAC address dari sebuah IP di jaringan lokal.",
    },
  ],
  "port-protokol": [
    {
      question: "Port HTTPS adalah?",
      options: ["80", "443", "22", "3389"],
      answer: 1,
      explanation: "HTTPS pakai port 443 dan terenkripsi pakai TLS.",
    },
    {
      question: "Port SSH adalah?",
      options: ["21", "22", "23", "25"],
      answer: 1,
      explanation: "SSH ada di port 22 buat remote akses yang aman.",
    },
    {
      question: "Port RDP remote desktop Windows adalah?",
      options: ["161", "443", "3389", "53"],
      answer: 2,
      explanation: "RDP Windows pakai port 3389.",
    },
  ],
  vlan: [
    {
      question: "Port yang melewatkan banyak VLAN disebut?",
      options: ["Access port", "Trunk port", "Native VLAN", "Console port"],
      answer: 1,
      explanation: "Trunk port lewatin banyak VLAN, biasanya antar switch.",
    },
    {
      question: "Device di VLAN beda bisa komunikasi kalau?",
      options: ["Ada inter-VLAN routing", "Pakai kabel yang sama", "Satu switch", "Pakai ARP"],
      answer: 0,
      explanation: "VLAN beda butuh router atau L3 switch buat inter-VLAN routing.",
    },
    {
      question: "Native VLAN pada trunk, trafiknya?",
      options: ["Di-tag", "Tidak di-tag", "Diblokir", "Dienkripsi"],
      answer: 1,
      explanation: "Native VLAN itu VLAN default pada trunk dan trafiknya tidak di-tag.",
    },
  ],
  routing: [
    {
      question: "Default gateway adalah?",
      options: ["Pintu keluar device menuju jaringan lain", "Alamat DNS", "MAC address server", "IP public ISP"],
      answer: 0,
      explanation: "Gateway itu pintu keluar device ke jaringan lain, biasanya router.",
    },
    {
      question: "Protokol routing yang dipakai antar ISP / internet?",
      options: ["OSPF", "BGP", "RIP", "EIGRP"],
      answer: 1,
      explanation: "BGP dipakai buat routing antar ISP dan backbone internet global.",
    },
    {
      question: "Routing yang diatur manual dan tetap disebut?",
      options: ["Dynamic", "Static", "Default", "Hybrid"],
      answer: 1,
      explanation: "Static routing diatur manual, cocok buat rute kecil atau lab.",
    },
  ],
  "nat-ip-private": [
    {
      question: "NAT berfungsi untuk?",
      options: ["Terjemah nama ke IP", "Terjemah IP private ke IP public", "Bagi IP otomatis", "Cari MAC address"],
      answer: 1,
      explanation: "NAT nge-translate IP private jadi IP public saat keluar internet.",
    },
    {
      question: "Jenis NAT di mana banyak IP private pakai 1 IP public lewat port?",
      options: ["Static NAT", "Dynamic NAT", "PAT / NAT Overload", "Port forwarding"],
      answer: 2,
      explanation: "PAT alias NAT overload bikin banyak device keluar lewat satu IP public.",
    },
    {
      question: "Agar server di dalam bisa diakses dari luar, pakai konfigurasi?",
      options: ["Port forwarding", "DHCP relay", "VLAN trunk", "STP"],
      answer: 0,
      explanation: "Port forwarding arahkan trafik IP public ke IP private server tujuan.",
    },
  ],
  "firewall-acl": [
    {
      question: "ACL diproses dengan urutan?",
      options: ["Acak", "Dari atas ke bawah", "Dari bawah ke atas", "Berdasarkan port"],
      answer: 1,
      explanation: "ACL dibaca dari atas ke bawah, begitu cocok sisanya dilewati.",
    },
    {
      question: "Prinsip emas firewall adalah?",
      options: ["Default allow", "Default deny", "Blokir semua user", "Izinkan semua"],
      answer: 1,
      explanation: "Default deny: blokir semua dulu, baru buka yang benar-benar perlu.",
    },
    {
      question: "Firewall yang khusus melindungi aplikasi web dari SQL injection?",
      options: ["Stateful", "Packet filter", "WAF", "Syslog"],
      answer: 2,
      explanation: "WAF khusus jaga aplikasi web dari serangan seperti SQL injection.",
    },
  ],
  vpn: [
    {
      question: "VPN membuat apa di atas internet publik?",
      options: ["Jaringan tanpa enkripsi", "Terowongan terenkripsi", "Koneksi broadcast", "VLAN baru"],
      answer: 1,
      explanation: "VPN bikin terowongan terenkripsi biar data nggak bisa dibaca orang lain.",
    },
    {
      question: "VPN untuk menghubungkan dua kantor seolah satu jaringan?",
      options: ["Remote access", "Site-to-site", "Client VPN", "Proxy"],
      answer: 1,
      explanation: "Site-to-site VPN nyambungin dua kantor jadi seolah satu jaringan.",
    },
    {
      question: "Protokol VPN modern dan ringan adalah?",
      options: ["IPsec", "WireGuard", "PPTP", "Telnet"],
      answer: 1,
      explanation: "WireGuard itu protokol VPN modern dan ringan.",
    },
  ],
  ipv6: [
    {
      question: "IPv6 panjangnya berapa bit?",
      options: ["32", "64", "128", "256"],
      answer: 2,
      explanation: "IPv6 pakai 128 bit, jauh lebih banyak dari IPv4 yang cuma 32 bit.",
    },
    {
      question: "Tanda :: pada IPv6 mewakili?",
      options: ["Deretan blok nol", "Pemisah network", "Alamat broadcast", "Nomor port"],
      answer: 0,
      explanation: ":: dipakai buat nyingkat deretan blok nol yang berurutan.",
    },
    {
      question: "Alamat link-local IPv6 dimulai dengan?",
      options: ["fe80::/10", "fc00::/7", "ff00::/8", "2001::/16"],
      answer: 0,
      explanation: "Link-local IPv6 pakai prefix fe80::/10 dan cuma berlaku di satu link.",
    },
  ],
  wireshark: [
    {
      question: "Display filter Wireshark untuk trafik ping adalah?",
      options: ["http", "icmp", "dns", "tcp.port == 443"],
      answer: 1,
      explanation: "Ping pakai ICMP, jadi filternya icmp.",
    },
    {
      question: "Untuk mengikuti percakapan TCP di Wireshark, kamu?",
      options: ["Klik kanan lalu Follow -> TCP Stream", "Start capture ulang", "Ganti interface", "Export pcap"],
      answer: 0,
      explanation: "Klik kanan paket lalu Follow -> TCP Stream buat lihat percakapan utuh.",
    },
    {
      question: "Paket yang paling sering dianalisa pemula saat handshake TCP?",
      options: ["SYN, SYN-ACK, ACK", "DISCOVER, OFFER", "ARP request", "DNS query"],
      answer: 0,
      explanation: "Handshake TCP terdiri dari SYN, SYN-ACK, lalu ACK.",
    },
  ],
  wireless: [
    {
      question: "WiFi mengikuti standar?",
      options: ["IEEE 802.3", "IEEE 802.11", "IEEE 802.1Q", "IEEE 802.1X"],
      answer: 1,
      explanation: "WiFi mengikuti standar IEEE 802.11 dan jalan di gelombang radio.",
    },
    {
      question: "Band 5 GHz dibanding 2,4 GHz?",
      options: ["Lebih jauh jangkauannya", "Lebih cepat tapi jangkauan lebih pendek", "Sama saja", "Lebih lambat"],
      answer: 1,
      explanation: "5 GHz lebih cepat dan sedikit gangguan, tapi jangkauannya lebih pendek.",
    },
    {
      question: "SSID adalah?",
      options: ["MAC address access point", "Nama WiFi yang kamu lihat", "Kanal frekuensi", "Password WiFi"],
      answer: 1,
      explanation: "SSID adalah nama WiFi, sedangkan BSSID itu MAC access point-nya.",
    },
  ],
  "stp-etherchannel": [
    {
      question: "STP berfungsi untuk?",
      options: ["Mencegah loop di switch", "Mempercepat WiFi", "Bagi IP otomatis", "Enkripsi trafik"],
      answer: 0,
      explanation: "STP matiin sebagian port secara logis biar broadcast nggak muter jadi loop.",
    },
    {
      question: "Switch yang dipilih sebagai pusat perhitungan STP disebut?",
      options: ["Root bridge", "Gateway", "Access point", "Core router"],
      answer: 0,
      explanation: "STP milih satu root bridge lalu tiap switch hitung jalur terbaik.",
    },
    {
      question: "Manfaat EtherChannel adalah?",
      options: ["Tambah bandwidth & redundancy", "Enkripsi trafik", "Bagi VLAN", "Filter paket"],
      answer: 0,
      explanation: "EtherChannel gabung beberapa kabel jadi satu link: bandwidth naik dan tetap jalan kalau satu putus.",
    },
  ],
  "ospf-bgp": [
    {
      question: "OSPF dipakai untuk?",
      options: ["Routing dalam satu organisasi", "Routing antar ISP", "Kirim email", "Monitoring perangkat"],
      answer: 0,
      explanation: "OSPF dipakai di dalam satu organisasi dan hitung jalur terbaik berdasarkan cost.",
    },
    {
      question: "BGP menghubungkan antar?",
      options: ["VLAN", "Autonomous System / ISP", "Port", "Host"],
      answer: 1,
      explanation: "BGP hubungin antar organisasi atau ISP yang disebut Autonomous System.",
    },
    {
      question: "OSPF menyimpan informasi topologi jaringannya di?",
      options: ["LSDB", "MAC address table", "ARP cache", "Route table browser"],
      answer: 0,
      explanation: "Informasi topologi OSPF disimpan di LSDB (Link-State Database).",
    },
  ],
  qos: [
    {
      question: "QoS paling berguna saat?",
      options: ["Jaringan padat", "Jaringan kosong", "DNS mati", "Kabel putus"],
      answer: 0,
      explanation: "QoS ngatur prioritas saat jaringan padat biar trafik penting tetap lancar.",
    },
    {
      question: "QoS menandai trafik (marking) memakai?",
      options: ["DSCP", "MAC address", "SSID", "ARP"],
      answer: 0,
      explanation: "Marking trafik di QoS pakai DSCP sebelum masuk antrian.",
    },
    {
      question: "Trafik yang paling layak dapat prioritas tinggi?",
      options: ["Download backup", "VoIP / video call", "Email", "Update software"],
      answer: 1,
      explanation: "VoIP dan video call sensitif delay, jadi paling layak diprioritaskan.",
    },
  ],
  "network-design": [
    {
      question: "Model hierarki jaringan kantor yang baik adalah?",
      options: ["Dua lapis", "Tiga lapis (Core, Distribution, Access)", "Empat lapis", "Satu lapis"],
      answer: 1,
      explanation: "Jaringan kantor yang baik ikut model tiga lapis Core, Distribution, Access.",
    },
    {
      question: "Protokol gateway redundan adalah?",
      options: ["HSRP/VRRP", "STP", "ARP", "DNS"],
      answer: 0,
      explanation: "HSRP/VRRP bikin dua router seolah jadi satu gateway cadangan.",
    },
    {
      question: "Single point of failure artinya?",
      options: ["Titik yang bikin seluruh jaringan mati kalau rusak", "Jalur cadangan", "Dua ISP", "Server cepat"],
      answer: 0,
      explanation: "Single point of failure itu satu titik yang kalau mati bikin semua tumbang.",
    },
  ],
  monitoring: [
    {
      question: "Protokol untuk ambil data perangkat seperti CPU dan memori?",
      options: ["SNMP", "Syslog", "NetFlow", "NTP"],
      answer: 0,
      explanation: "SNMP ngambil data perangkat seperti CPU, memori, dan interface.",
    },
    {
      question: "Protokol untuk menyamakan jam semua perangkat?",
      options: ["NTP", "SNMP", "NetFlow", "Syslog"],
      answer: 0,
      explanation: "NTP menyamakan jam biar log akurat dan mudah diinvestigasi.",
    },
    {
      question: "Protokol untuk mengirim log event ke server pusat?",
      options: ["Syslog", "NTP", "SNMP", "NetFlow"],
      answer: 0,
      explanation: "Syslog ngirim log event dari perangkat ke server pusat.",
    },
  ],
  automation: [
    {
      question: "Alat untuk jalankan perubahan ke banyak perangkat dari satu playbook?",
      options: ["Ansible", "Git", "SNMP", "Syslog"],
      answer: 0,
      explanation: "Ansible jalanin perubahan ke banyak perangkat dari satu playbook.",
    },
    {
      question: "Python Netmiko/NAPALM dipakai untuk?",
      options: ["Konek & konfigurasi perangkat lewat SSH", "Visualisasi dashboard", "Enkripsi kabel", "Monitoring suhu"],
      answer: 0,
      explanation: "Netmiko/NAPALM konek ke perangkat dan konfigurasi lewat SSH.",
    },
    {
      question: "Git berguna untuk?",
      options: ["Menyimpan & melacak perubahan konfigurasi", "Mengganti kabel", "Bagi IP otomatis", "Routing dinamis"],
      answer: 0,
      explanation: "Git nyimpen dan nge-track perubahan konfigurasi dari waktu ke waktu.",
    },
  ],
  "sdn-cloud": [
    {
      question: "SDN memisahkan apa?",
      options: ["Control plane & data plane", "VLAN & subnet", "MAC & IP", "Upload & download"],
      answer: 0,
      explanation: "SDN pisahin control plane (otak) dari data plane (yang nerusin paket).",
    },
    {
      question: "Padanan VLAN di cloud adalah?",
      options: ["VPC", "Subnet", "Security group", "Route table"],
      answer: 1,
      explanation: "Di cloud, konsep VLAN dipetakan jadi Subnet.",
    },
    {
      question: "Padanan firewall fisik di cloud adalah?",
      options: ["Security Group / NACL", "Subnet", "VPC", "Route Table"],
      answer: 0,
      explanation: "Firewall fisik di cloud dipetakan jadi Security Group / NACL.",
    },
  ],
  "security-lanjutan": [
    {
      question: "Enkripsi yang pakai kunci publik + privat adalah?",
      options: ["Symmetric", "Asymmetric", "Hashing", "Base64"],
      answer: 1,
      explanation: "Asymmetric pakai sepasang kunci publik dan privat buat bertukar dengan aman.",
    },
    {
      question: "Fungsi hashing seperti SHA-256 adalah?",
      options: ["Memastikan data tidak berubah", "Enkripsi kabel", "Bagi IP otomatis", "Routing dinamis"],
      answer: 0,
      explanation: "Hashing memastikan data nggak berubah; kalau berubah, hash-nya beda.",
    },
    {
      question: "Dasar HTTPS dan kepercayaan dua pihak lewat?",
      options: ["PKI & Certificate Authority", "DHCP", "ARP", "OSPF"],
      answer: 0,
      explanation: "PKI dan sertifikat digital dari CA bikin dua pihak saling percaya.",
    },
  ],
  troubleshooting: [
    {
      question: "Pendekatan troubleshooting dari masalah fisik dulu disebut?",
      options: ["Top-down", "Bottom-up", "Random", "Trial-error"],
      answer: 1,
      explanation: "Bottom-up mulai dari L1 kabel/lampu naik ke layer atas.",
    },
    {
      question: "Ping 8.8.8.8 berhasil tapi ping google.com gagal, masalahnya?",
      options: ["DNS", "Kabel", "Gateway", "NIC"],
      answer: 0,
      explanation: "IP kebanyakan jalan tapi nama gagal, berarti masalahnya di DNS.",
    },
    {
      question: "Tes pertama untuk cek jaringan internal device adalah?",
      options: ["ping 127.0.0.1", "ping google.com", "ping 8.8.8.8", "traceroute"],
      answer: 0,
      explanation: "Ping 127.0.0.1 ngecek stack jaringan di device sendiri hidup atau nggak.",
    },
  ],
  "mpls-wan": [
    {
      question: "MPLS mengarahkan paket berdasarkan?",
      options: ["Label", "IP tujuan", "MAC address", "Nomor port"],
      answer: 0,
      explanation: "MPLS ngatur arah paket pakai label, bukan IP tujuan.",
    },
    {
      question: "Alternatif MPLS yang lebih hemat di atas internet adalah?",
      options: ["SD-WAN", "VSAT", "Frame Relay", "X.25"],
      answer: 0,
      explanation: "SD-WAN manfaatin beberapa koneksi internet dan diatur lewat software.",
    },
    {
      question: "MPLS banyak dipakai oleh?",
      options: ["Bank & perusahaan besar", "Warung", "Rumah", "Lab kecil"],
      answer: 0,
      explanation: "MPLS cepat dan stabil, banyak dipakai bank dan perusahaan besar.",
    },
  ],
  encapsulation: [
    {
      question: "PDU di layer Transport disebut?",
      options: ["Data", "Segment", "Packet", "Frame"],
      answer: 1,
      explanation: "Di layer Transport, unit datanya disebut Segment.",
    },
    {
      question: "PDU di layer Network disebut?",
      options: ["Segment", "Packet", "Frame", "Bit"],
      answer: 1,
      explanation: "Di layer Network, unit datanya disebut Packet.",
    },
    {
      question: "Proses membuka bungkus di penerima disebut?",
      options: ["Encapsulation", "De-encapsulation", "Fragmentasi", "Routing"],
      answer: 1,
      explanation: "Buka bungkus dari luar ke dalam namanya de-encapsulation.",
    },
  ],
  "media-jaringan": [
    {
      question: "Konektor untuk kabel UTP adalah?",
      options: ["RJ45", "RJ11", "BNC", "SC"],
      answer: 0,
      explanation: "Kabel UTP pakai konektor RJ45.",
    },
    {
      question: "Fiber optik single-mode cocok untuk?",
      options: ["Jarak sangat jauh antar kota", "Dalam gedung", "TV kabel", "Rumah murah"],
      answer: 0,
      explanation: "Single-mode buat jarak sangat jauh seperti antar kota.",
    },
    {
      question: "Kabel UTP disebut twisted pair karena?",
      options: ["Dua kabel saling membatalkan noise", "Satu kabel lurus", "Dilapisi emas", "Berisi fiber"],
      answer: 0,
      explanation: "Pasangan kabel yang dipilin bikin noise saling membatalkan.",
    },
  ],
  topologi: [
    {
      question: "Topologi yang semua device terhubung ke satu pusat adalah?",
      options: ["Star", "Mesh", "Bus", "Ring"],
      answer: 0,
      explanation: "Topologi star nyambungin semua device ke satu pusat seperti switch.",
    },
    {
      question: "Topologi paling andal tapi mahal adalah?",
      options: ["Star", "Mesh", "Bus", "Ring"],
      answer: 1,
      explanation: "Mesh punya banyak jalur cadangan, paling andal tapi mahal.",
    },
    {
      question: "Kenapa topologi star lebih unggul dari bus?",
      options: ["Kalau satu jalur putus, cuma device itu yang mati", "Lebih murah", "Paling cepat", "Tanpa switch"],
      answer: 0,
      explanation: "Di star, satu jalur putus cuma matiin device itu; di bus bisa mati semua.",
    },
  ],
  "ethernet-switch": [
    {
      question: "Switch mencatat MAC pengirim dan port asalnya ke?",
      options: ["MAC address table", "Routing table", "ARP cache", "DNS cache"],
      answer: 0,
      explanation: "Switch nyatet MAC dan port asal di MAC address table.",
    },
    {
      question: "Saat tujuan belum diketahui, switch akan?",
      options: ["Flooding ke semua port", "Unicast ke tujuan", "Drop paket", "Kirim ke router"],
      answer: 0,
      explanation: "Kalau tujuan belum dikenal, switch flooding ke semua port kecuali sumber.",
    },
    {
      question: "Aging pada switch artinya?",
      options: ["Entri lama dihapus kalau tak ada aktivitas", "Menambah VLAN", "Enkripsi port", "Bagi bandwidth"],
      answer: 0,
      explanation: "Aging ngehapus entri MAC yang udah lama nggak ada aktivitas.",
    },
  ],
  "subnetting-vlsm": [
    {
      question: "VLSM artinya?",
      options: ["Bagi subnet dengan ukuran berbeda sesuai kebutuhan", "Bagi subnet sama rata", "Enkripsi subnet", "Routing antar subnet"],
      answer: 0,
      explanation: "VLSM bagi subnet beda-beda ukuran sesuai kebutuhan tiap segmen.",
    },
    {
      question: "Langkah pertama saat membagi VLSM adalah?",
      options: ["Urutkan kebutuhan dari terbesar ke terkecil", "Bagi rata semua", "Mulai dari terkecil", "Acak saja"],
      answer: 0,
      explanation: "Urutkan kebutuhan dari terbesar ke terkecil biar alokasi rapi.",
    },
    {
      question: "Untuk 2 host pada link router, mask yang pas adalah?",
      options: ["/30", "/24", "/26", "/28"],
      answer: 0,
      explanation: "/30 cuma punya 2 host, pas buat link antar router.",
    },
  ],
  "cli-cisco": [
    {
      question: "Perintah untuk masuk privileged mode di Cisco adalah?",
      options: ["enable", "configure terminal", "interface", "show"],
      answer: 0,
      explanation: "Ketik enable buat naik dari user mode ke privileged mode.",
    },
    {
      question: "Perintah untuk lihat status port secara singkat?",
      options: ["show ip interface brief", "copy running-config startup-config", "enable", "ping"],
      answer: 0,
      explanation: "show ip interface brief nampilin status port dengan singkat.",
    },
    {
      question: "Kenapa harus jalankan copy running-config startup-config?",
      options: ["Agar setelan tidak hilang saat restart", "Agar CLI cepat", "Agar IP berubah", "Agar bisa ping"],
      answer: 0,
      explanation: "Tanpa simpan ke startup-config, setelan hilang saat perangkat restart.",
    },
  ],
  "linux-net": [
    {
      question: "Perintah lihat IP address & interface di Linux?",
      options: ["ip a", "ip r", "ss -tuln", "dig"],
      answer: 0,
      explanation: "ip a nampilin IP address dan interface di Linux.",
    },
    {
      question: "Perintah lihat tabel routing di Linux?",
      options: ["ip r", "ip a", "ping", "curl"],
      answer: 0,
      explanation: "ip r nampilin tabel routing.",
    },
    {
      question: "Perintah menangkap paket di terminal Linux?",
      options: ["tcpdump", "dig", "ss", "ip a"],
      answer: 0,
      explanation: "tcpdump nangkep paket langsung dari terminal.",
    },
  ],
  "studi-kasus": [
    {
      question: "Gejala dapat IP 169.254.x.x kemungkinan penyebabnya?",
      options: ["Gagal DHCP / kabel / WiFi", "DNS mati", "Routing salah", "NAT rusak"],
      answer: 0,
      explanation: "169.254.x.x muncul kalau device gagal dapet IP DHCP.",
    },
    {
      question: "Ping ke gateway gagal, kemungkinan penyebabnya?",
      options: ["Kabel putus, VLAN salah, WiFi drop", "DNS bermasalah", "IP public habis", "Kode salah"],
      answer: 0,
      explanation: "Gagal ke gateway biasanya karena kabel, VLAN salah, atau WiFi drop.",
    },
    {
      question: "Menurut studi kasus, bedanya engineer dan teknisi?",
      options: ["Engineer menguji & menyempitkan, teknisi menebak", "Engineer menebak", "Teknisi pakai alat", "Engineer tidak tes"],
      answer: 0,
      explanation: "Engineer nguji dan nyempitin masalah sampai ketemu akar, bukan menebak.",
    },
  ],
};
