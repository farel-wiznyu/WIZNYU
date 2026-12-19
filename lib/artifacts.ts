export type Artifact = {
  id: string;
  title: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  note: string;
  meta: string;
  fullWidth?: boolean;
};

export const artifacts: Artifact[] = [
  {
    id: "ART.001",
    title: "BELONG",
    image: "/images/artifact-belong.webp",
    width: 2000,
    height: 1128,
    alt: "Hutan gelap dengan teks di tengah gambar: 'If this is where I began, why does it feel so strange?'",
    note: "Sebuah kegundahan, jika ini tempat semuanya bermula, kenapa terasa begitu asing?",
    meta: "PERSONAL ARTWORK / 2026",
    fullWidth: true,
  },
  {
    id: "ART.002",
    title: "BURN",
    image: "/images/artifact-burn.webp",
    width: 2000,
    height: 1500,
    alt: "Api dari ogoh ogoh yang besar di malam hari dengan siluet orang-orang dan kata BURN yang tembus pandang.",
    note: "Api membara saat ogoh ogoh dibakar, menakutkan tapi juga cantik, kan?",
    meta: "PERSONAL ARTWORK / 2026",
  },
  {
    id: "ART.003",
    title: "LUSH",
    image: "/images/artifact-lush.webp",
    width: 2000,
    height: 1500,
    alt: "Lanskap hutan hijau terang dengan kata LUSH yang tembus pandang.",
    note: "Perjalanan kereta api yang indah, pemandangan hijau memenuhi pandangan.",
    meta: "PERSONAL ARTWORK / 2026",
  },
];
