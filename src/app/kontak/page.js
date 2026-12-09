import FormKontak from "@/app/components/FormKontak";

export const metadata = {
    title: "Kontak",
    description: "Hubungi Andi Pratama melalui form kontak, email, atau GitHub."
};


export default function Kontak() {
    return (
        <main className="mx-auto w-full max-w-5xl px-4 py-10">
            <h1 className="text-3xl font-bold text-utama dark:text-sky-200 dark:text-sky-200 md:text-4xl">Hubungi Saya</h1>
            <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">Halaman ini akan
                berisi form kontak.</p>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
                <section className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm md:col-span-2">
                    <FormKontak />
                </section>
            </div>
        </main>
    );
}