export default function Desc({ judul, item }) {
    return (
        <section className="rounded-xl border border-border bg-card dark:transition-colors duration-500 p-6 w-auto shadow-sm">
            <h2 className="mb-3 text-2xl font-bold
text-primary dark:text-sky-200">{judul}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{item}</p>
        </section>
    );
}