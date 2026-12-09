"use client";

import { useState } from "react";
import { Check, Heart, ShoppingBag } from "lucide-react";
import type { Produto } from "@/data/produtos";
import { brl } from "@/lib/format";
import { acoes, useLoja } from "@/lib/loja-store";
import { ICONES_CATEGORIA } from "./categoria-icones";
import Link from "next/link";

const COR_SELO = {
    Destaque: "bg-brand-500",
    Novo: "bg-green-500",
    "Mais Vendido": "bg-amber-500",
} as const;

export default function ProductCard({
    produto,
    className = "w-64 shrink-0 snap-start",
}: {
    produto: Produto;
    className?: string;
}) {
    const { favoritos } = useLoja();
    const [adicionado, setAdicionado] = useState(false);
    const favorito = favoritos.includes(produto.slug);
    const Icone = ICONES_CATEGORIA[produto.categoria] ?? ShoppingBag;

    function adicionar() {
        acoes.adicionar(produto.slug);
        setAdicionado(true);
        setTimeout(() => setAdicionado(false), 1400);
    }

    return (
        <article className={`${className} overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-100`}>
            <div className="relative grid aspect-[4/3] place-items-center bg-gradient-to-br from-brand-100 to-brand-50">
                {/* Quando tiver foto: troque este ícone por <Image src={produto.imagem} ... /> */}
                <Icone className="h-14 w-14 text-brand-500/60" />
                <Link
                    href={`/produto/${produto.slug}`}
                    aria-label={produto.nome}
                    className="absolute inset-0"
                />

                {produto.selo && (
                    <span
                        className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white ${COR_SELO[produto.selo]}`}
                    >
                        {produto.selo}
                    </span>
                )}
                <button
                    type="button"
                    onClick={() => acoes.alternarFavorito(produto.slug)}
                    aria-label={favorito ? "Remover dos favoritos" : "Favoritar"}
                    aria-pressed={favorito}
                    className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-brand-600"
                >
                    <Heart className={`h-4 w-4 ${favorito ? "fill-brand-500" : ""}`} />
                </button>
            </div>

            <div className="space-y-1 p-4">
                <h3 className="text-sm">
                    <Link href={`/produto/${produto.slug}`} className="hover:text-brand-600">
                        {produto.nome}
                    </Link>
                </h3>
                <p className="text-lg font-bold text-brand-600">{brl(produto.preco)}</p>
                <button
                    type="button"
                    onClick={adicionar}
                    className={`mt-2 flex w-full items-center justify-center gap-2 rounded-full py-2 text-sm font-semibold text-white transition ${adicionado ? "bg-green-500" : "bg-brand-500 hover:bg-brand-600"
                        }`}
                >
                    {adicionado ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                    {adicionado ? "Adicionado!" : "Adicionar ao carrinho"}
                </button>
            </div>
        </article>
    );
}