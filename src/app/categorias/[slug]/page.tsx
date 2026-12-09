import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { CATEGORIAS } from "@/data/produtos";
import { produtosDaCategoria } from "@/lib/busca";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return CATEGORIAS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const categoria = CATEGORIAS.find((c) => c.slug === slug);
    return { title: categoria ? `${categoria.nome} | Chique Xodó` : "Categoria" };
}

export default async function CategoriaPage({ params }: Props) {
    const { slug } = await params;
    const categoria = CATEGORIAS.find((c) => c.slug === slug);
    if (!categoria) notFound();

    const produtos = produtosDaCategoria(slug);

    return (
        <section className="mx-auto max-w-6xl px-4 py-8">
            {/* Troca rápida entre categorias */}
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
                {CATEGORIAS.map((c) => (
                    <Link
                        key={c.slug}
                        href={`/categorias/${c.slug}`}
                        className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium ${c.slug === slug
                            ? "bg-brand-500 text-white"
                            : "bg-white text-ink ring-1 ring-brand-100 hover:bg-brand-100"
                            }`}
                    >
                        {c.nome}
                    </Link>
                ))}
            </div>

            <h1 className="mt-6 text-2xl font-bold">{categoria.nome}</h1>

            {produtos.length === 0 ? (
                <p className="mt-6 text-ink/60">Em breve, novidades nesta categoria 💗</p>
            ) : (
                <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {produtos.map((p) => (
                        <ProductCard key={p.slug} produto={p} className="w-full" />
                    ))}
                </div>
            )}
        </section>
    );
}