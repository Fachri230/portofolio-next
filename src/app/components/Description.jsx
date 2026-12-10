export default function Desc({ judul, item }) {
    return (
        <section className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 dark:transition-colors duration-500 p-6 w-auto shadow-sm">
            <h2 className="mb-3 text-2xl font-bold
text-utama dark:text-sky-200 dark:text-sky-200">{judul}</h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{item}</p>
        </section>
    );
}