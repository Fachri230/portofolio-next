export default function Desc({ judul, item }) {
    return (
        <section className="rounded-xl border border-gray-200 bg-white
p-6 w-auto shadow-sm">
            <h2 className="mb-3 text-2xl font-bold
text-utama">{judul}</h2>
            <p className="mt-1 text-sm text-gray-600">{item}</p>
        </section>
    );
}