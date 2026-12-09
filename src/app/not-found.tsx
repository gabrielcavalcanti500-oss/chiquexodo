import Link from "next/link";

export default function NotFound() {
    return (
        <section className="mx-auto max-w-xl px-4 py-20 text-center">
            <p className="font-script text-5xl text-brand-600">ops!</p>
            <h1 className="mt-3 text-2xl font-bold">Essa página não existe</h1>
            <p className="mt-1 text-ink/60">Mas temos muita coisa linda esperando por você.</p>
            <Link
                href="/"
                className="mt-6 inline-flex rounded-full bg-brand-500 px-6 py-3 font-semibold text-white hover:bg-brand-600"
            >
                Voltar para o início
            </Link>
        </section>
    );
}