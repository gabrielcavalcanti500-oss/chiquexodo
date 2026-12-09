import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import ProductActions from "@/components/ProductActions";
import ProductCard from "@/components/ProductCard";
import { CATEGORIAS, PRODUTOS } from "@/data/produtos";
import { produtosDaCategoria } from "@/lib/busca";
import { brl } from "@/lib/format";
import { linkWhatsApp } from "@/lib/whatsapp";
import ProductImage from "@/components/ProductImage";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return PRODUTOS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const produto = PRODUTOS.find((p) => p.slug === slug);
    return {
        title: produto ? `${produto.nome} | Chique Xodó` : "Produto",
        description: produto?.descricao,
    };
}

export default async function ProdutoPage({ params }: Props) {
    const { slug } = await params;
    const produto = PRODUTOS.find((p) => p.slug === slug);
    if (!produto) notFound();

    const categoria = CATEGORIAS.find((c) => c.slug === produto.categoria);
    const relacionados = produtosDaCategoria(produto.categoria)
        .filter((p) => p.slug !== produto.slug)
        .slice(0, 4);

    const duvida = linkWhatsApp(
        `Olá, Chique Xodó! 💗 Tenho interesse neste produto: ${produto.nome} (${brl(produto.preco)}). Ainda está disponível?`,
    );

    return (
        <section className="mx-auto max-w-6xl px-4 py-8">
            <nav className="text-xs text-ink/50">
                <Link href="/" className="hover:text-brand-600">Início</Link> /{" "}
                {categoria && (
                    <>
                        <Link href={`/categorias/${categoria.slug}`} className="hover:text-brand-600">
                            {categoria.nome}
                        </Link>{" "}
                        /{" "}
                    </>
                )}
                <span className="text-ink/80">{produto.nome}</span>
            </nav>

            <div className="mt-5 grid gap-8 md:grid-cols-2">
                <div className="relative grid aspect-square place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-brand-100 to-brand-50">
                    <ProductImage
                        produto={produto}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        prioridade
                        iconeClasse="h-24 w-24"
                    />
                </div>

                <div className="flex flex-col gap-4">
                    {produto.selo && (
                        <span className="w-fit rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
                            {produto.selo}
                        </span>
                    )}
                    <h1 className="text-3xl font-bold leading-tight">{produto.nome}</h1>
                    <p className="text-3xl font-bold text-brand-600">{brl(produto.preco)}</p>
                    {produto.descricao && <p className="text-ink/70">{produto.descricao}</p>}

                    <ProductActions slug={produto.slug} />

                    <a
                        href={duvida}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-500 py-3 font-semibold text-brand-600 transition hover:bg-brand-100"
                    >
                        <MessageCircle className="h-5 w-5" />
                        Perguntar sobre este produto
                    </a>
                    <p className="text-xs text-ink/50">
                        Pagamento e entrega são combinados com a loja pelo WhatsApp.
                    </p>
                </div>
            </div>

            {relacionados.length > 0 && (
                <div className="mt-12">
                    <h2 className="text-xl font-bold">Você também pode gostar</h2>
                    <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
                        {relacionados.map((p) => (
                            <ProductCard key={p.slug} produto={p} className="w-full" />
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}