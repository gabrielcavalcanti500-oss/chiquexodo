"use client";

import { useLoja } from "@/lib/loja-store";
import { linhasDoCarrinho, quantidadeTotal } from "@/lib/carrinho";

export default function CartBadge() {
    const { carrinho } = useLoja();
    const qtd = quantidadeTotal(linhasDoCarrinho(carrinho));
    if (qtd === 0) return null;

    return (
        <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-white">
            {qtd}
        </span>
    );
}