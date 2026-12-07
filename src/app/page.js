import Hero from "@/app/components/Hero";
import SkillCard from "@/app/components/SkillCard";

const skills = [
  { nama: "HTML", level: "Menengah"},
  { nama: "CSS", level: "Menengah"},
  { nama: "Git & Github", level: "Dasar"},
  { nama: "Desain Poster dengan Canva", level: "Dasar"},
  { nama: "JavaScript", level: "Menengah"},
];

export default function Home() {
  return (
  <main className="mx-auto max-w-5xl px-4 py-10">
  <Hero
  nama="Muhammad Fachri"
  tagline="Siswa kelas XI SMK, calon Junior Web Developer di Kelas Industri UBIG."
  />

  <section className="mt-10">
  <h2 className="grid gap-4 md:grid-cols-3">Keahlian</h2>
  {skills.map((skill) => (
    <SkillCard key={skill.nama} nama={skill.nama}
    level={skill.level} />
  ))}
  </section>
  </main>
  );
}
