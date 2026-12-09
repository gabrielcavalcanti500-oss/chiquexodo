import type { Metadata } from "next";
import { Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { buscarProdutos } from "@/lib/busca";

export const metadata: Metadata = { title: "Busca | Chique Xodó" };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function BuscaPage({ searchParams }: Props) {
    const { q = "" } = await searchParams;
    const resultados = buscarProdutos(q);

    return (
        <section className="mx-auto max-w-6xl px-4 py-8">
            <form action="/busca" className="flex items-center rounded-full bg-white px-5 py-3 shadow-sm ring-1 ring-brand-100">
                <input
                    name="q"
                    defaultValue={q}
                    placeholder="O que você procura?"
                    className="w-full bg-transparent outline-none placeholder:text-ink/40"
                />
                <button type="submit" aria-label="Buscar">
                    <Search className="h-5 w-5 text-brand-600" />
                </button>
            </form>

            {q.trim() && (
                <h1 className="mt-6 text-lg font-semibold">
                    {resultados.length} {resultados.length === 1 ? "resultado" : "resultados"} para “{q}”
                </h1>
            )}

            {q.trim() && resultados.length === 0 && (
                <p className="mt-3 text-ink/60">
                    Não achamos nada com esse nome. Tente outra palavra ou chame a gente no WhatsApp 💗
                </p>
            )}

            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {resultados.map((p) => (
                    <ProductCard key={p.slug} produto={p} className="w-full" />
                ))}
            </div>
        </section>
    );
}