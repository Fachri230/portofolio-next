import FormKontak from "@/app/components/FormKontak";
import Social from "@/app/components/Social";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
    title: "Kontak",
    description: "Hubungi Andi Pratama melalui form kontak, email, atau GitHub."
};


export default function Kontak() {
    return (
        <main className="mx-auto w-full max-w-5xl px-4 py-10">
            <h1 className="text-3xl font-bold text-primary dark:text-sky-200 md:text-4xl">Hubungi Saya</h1>
            <p className="mt-3 text-lg text-muted-foreground">Halaman ini akan
                berisi form kontak.</p>

            <div className="mt-8 grid gap-6 md:grid-cols-5 dark:transition-colors duration-0">
                <Card className="md:col-span-3">
                    <CardContent>
                        <FormKontak />
                    </CardContent>
                </Card>

                <Card className="md:col-span-2">
                    <CardContent>
                        <Social />
                    </CardContent>
                </Card>
            </div>
        </main >
    );
}