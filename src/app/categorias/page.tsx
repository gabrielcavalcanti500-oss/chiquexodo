import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIAS } from "@/data/produtos";
import { produtosDaCategoria } from "@/lib/busca";
import { ICONES_CATEGORIA } from "@/components/categoria-icones";

export const metadata: Metadata = { title: "Categorias | Chique Xodó" };

export default function CategoriasPage() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-10">
            <h1 className="text-2xl font-bold">Categorias</h1>
            <p className="mt-1 text-ink/60">Escolha por onde começar.</p>

            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
                {CATEGORIAS.map((c) => {
                    const Icone = ICONES_CATEGORIA[c.slug];
                    const qtd = produtosDaCategoria(c.slug).length;
                    return (
                        <Link
                            key={c.slug}
                            href={`/categorias/${c.slug}`}
                            className="group flex flex-col items-center gap-3 rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-500 text-white shadow-md shadow-brand-500/30 group-hover:bg-brand-600">
                                <Icone className="h-7 w-7" />
                            </span>
                            <span className="font-semibold">{c.nome}</span>
                            <span className="text-xs text-ink/50">
                                {qtd} {qtd === 1 ? "produto" : "produtos"}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}