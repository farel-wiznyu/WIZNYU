export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  caption?: string;
};

export type Project = {
  slug: string;
  record: string;
  title: string;
  year?: string;
  category?: string;
  summary: string;
  role?: string;
  contribution?: string[];
  process?: string;
  outcome?: string;
  stack: string[];
  cover?: string;
  coverAlt?: string;
  gallery?: ProjectImage[];
  href?: string;
  featured: boolean;
};

/**
 * Add real records only. The archive intentionally renders a pending state
 * instead of inventing projects, clients, roles, or outcomes.
 */
export const projects: Project[] = [
  {
    slug: "smart-garden",
    record: "RECORD / 001",
    title: "Smart Garden",
    year: "2026",
    category: "IOT / PROTOTYPE",
    summary:
      "Penyiraman otomatis untuk tanaman. ESP32 membaca kelembapan tanah lewat sensor kapasitif, lalu menyalakan pompa 12V melalui MOSFET. Adaptor 12V diturunkan ke 5V dengan buck converter, dan pengaturannya lewat captive portal di jaringan lokal.",
    role: "Personal build",
    stack: [
      "ESP32",
      "Arduino IDE",
      "Capacitive soil sensor",
      "IRLZ44N MOSFET",
      "12V pump",
    ],
    outcome: "Berjalan sebagai prototipe; belum ada repo atau demo publik.",
    gallery: [
      {
        src: "/images/project-smart-garden-open.webp",
        alt: "Unit Smart Garden dengan penutup terbuka, memperlihatkan ESP32, breadboard, pompa, dan kabel di dalam wadah plastik bening.",
        width: 1600,
        height: 1200,
        label: "FIG. 01 / OPEN UNIT",
        caption: "Wiring dan komponen masih dalam kondisi prototipe.",
      },
      {
        src: "/images/project-smart-garden-closed.webp",
        alt: "Unit Smart Garden tertutup dengan penutup plastik bening, sensor kelembapan tanah dan kabelnya tergeletak di atas laptop.",
        width: 1200,
        height: 1600,
        label: "FIG. 02 / CLOSED UNIT",
        caption: "Sensor tanah dikeluarkan dari wadah.",
      },
      {
        src: "/images/project-smart-garden-process.webp",
        alt: "Meja kerja berantakan selama pengerjaan Smart Garden: monitor menampilkan kode Arduino, keyboard, kabel jumper, kapasitor, resistor, dan transistor berserakan.",
        width: 1600,
        height: 1200,
        label: "FIG. 03 / PROCESS",
        caption:
          "Kabel jumper, kapasitor, resistor, dan transistor berseliweran di meja selama pengerjaan.",
      },
    ],
    featured: true,
  },
];

export const pendingRecordCount = 3;
