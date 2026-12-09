"use client";

import Link from "next/link";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { acoes, useLoja, useMontado } from "@/lib/loja-store";
import { linhasDoCarrinho, totalCentavos } from "@/lib/carrinho";
import { brl } from "@/lib/format";
import { linkWhatsApp, montarMensagem } from "@/lib/whatsapp";
import { ICONES_CATEGORIA } from "@/components/categoria-icones";

export default function CarrinhoPage() {
    const montado = useMontado();
    const { carrinho } = useLoja();

    if (!montado) {
        return <div className="mx-auto max-w-3xl px-4 py-10 text-ink/50">Carregando…</div>;
    }

    const linhas = linhasDoCarrinho(carrinho);
    const total = totalCentavos(linhas);

    if (linhas.length === 0) {
        return (
            <section className="mx-auto max-w-3xl px-4 py-16 text-center">
                <ShoppingBag className="mx-auto h-14 w-14 text-brand-500/60" strokeWidth={1.2} />
                <h1 className="mt-4 text-2xl font-bold">Seu carrinho está vazio</h1>
                <p className="mt-1 text-ink/60">Que tal dar uma olhadinha nos nossos xodós?</p>
                <Link
                    href="/"
                    className="mt-6 inline-flex rounded-full bg-brand-500 px-6 py-3 font-semibold text-white hover:bg-brand-600"
                >
                    Ver produtos
                </Link>
            </section>
        );
    }

    const mensagem = montarMensagem(linhas, total);

    return (
        <section className="mx-auto max-w-3xl px-4 py-8">
            <h1 className="text-2xl font-bold">Seu carrinho</h1>

            <ul className="mt-5 space-y-3">
                {linhas.map(({ produto, qtd, subtotalCentavos }) => {
                    const Icone = ICONES_CATEGORIA[produto.categoria] ?? ShoppingBag;
                    return (
                        <li
                            key={produto.slug}
                            className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-brand-100"
                        >
                            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-brand-100">
                                <Icone className="h-7 w-7 text-brand-500/70" />
                            </span>

                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium">{produto.nome}</p>
                                <p className="text-xs text-ink/60">{brl(produto.preco)} cada</p>
                                <div className="mt-2 flex items-center gap-3">
                                    <div className="flex items-center rounded-full bg-brand-50">
                                        <button
                                            onClick={() => acoes.alterar(produto.slug, -1)}
                                            aria-label="Diminuir"
                                            className="grid h-8 w-8 place-items-center text-brand-600"
                                        >
                                            <Minus className="h-4 w-4" />
                                        </button>
                                        <span className="w-6 text-center text-sm font-semibold">{qtd}</span>
                                        <button
                                            onClick={() => acoes.alterar(produto.slug, 1)}
                                            aria-label="Aumentar"
                                            className="grid h-8 w-8 place-items-center text-brand-600"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => acoes.remover(produto.slug)}
                                        aria-label="Remover"
                                        className="text-ink/40 hover:text-brand-600"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <p className="font-bold text-brand-600">{brl(subtotalCentavos / 100)}</p>
                        </li>
                    );
                })}
            </ul>

            <div className="sticky bottom-20 mt-6 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-brand-100 md:bottom-4">
                <div className="flex items-center justify-between">
                    <span className="text-ink/70">Total</span>
                    <span className="text-2xl font-bold text-brand-600">{brl(total / 100)}</span>
                </div>
                <a
                    href={linkWhatsApp(mensagem)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 py-3 font-semibold text-white transition hover:bg-brand-600"
                >
                    <MessageCircle className="h-5 w-5" />
                    Finalizar pedido pelo WhatsApp
                </a>
                <p className="mt-2 text-center text-xs text-ink/50">
                    Pagamento e entrega são combinados com a loja pelo WhatsApp.
                </p>
                <button
                    onClick={() => acoes.limpar()}
                    className="mt-2 block w-full text-center text-xs text-ink/40 hover:text-brand-600"
                >
                    Limpar carrinho
                </button>
            </div>
        </section>
    );
}