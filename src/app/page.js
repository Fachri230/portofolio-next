import Link from "next/link";
import Hero from "@/app/components/Hero";
import ProyekCard from "@/app/components/ProyekCard";
import Desc from "@/app/components/Description";
import SkillCard from "@/app/components/SkillCard";
import { proyek } from "@/app/data/proyek";

const hobi = [
  { nama: "Membaca Komik" },
  { nama: "Bermain Game" },
  { nama: "Bersepeda" },
];

const tentang = [
  { judul: "Tentang Saya", item: "Saya tinggal di Malang dan senang mempelajari hal baru pada dunia teknologi. Saya ingin membuat website yang berguna bagi khalayak umum dan juga bagi sekolah." },
];

const proyekTerbaru = proyek.slice(-3);

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git & Github", level: "Dasar" },
  { nama: "Desain Poster dengan Canva", level: "Dasar" },
  { nama: "JavaScript", level: "Menengah" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero
        nama="Muhammad Fachri"
        tagline="Siswa kelas XI SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />


      <section className="mt-10">
        <div>
          {tentang.map((tent) => (
            <Desc key={tent.judul} judul={tent.judul}
              item={tent.item} />
          ))}
        </div>
      </section>

      <section className="mt-10 p-5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 dark:transition-colors duration-500 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-utama dark:text-sky-200 dark:text-sky-200">Keahlian</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.nama} nama={skill.nama}
              level={skill.level} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-utama dark:text-sky-200 dark:text-sky-200">Proyek
          Terbaru</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {proyekTerbaru.map((item) => (
            <ProyekCard key={item.slug} proyek={item} />
          ))}
        </div>

        <Link href="/proyek" className="mt-6 inline-block rounded-lg bg-aksen px-5 py-2 font-semibold text-white hover:bg-white hover:text-aksen hover:transition-colors duration-350">

          Lihat semua proyek
        </Link>
      </section>
    </main>
  );
}
