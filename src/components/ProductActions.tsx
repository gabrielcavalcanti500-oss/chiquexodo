"use client";

import { useState } from "react";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { acoes, useLoja } from "@/lib/loja-store";

export default function ProductActions({ slug }: { slug: string }) {
    const { favoritos } = useLoja();
    const [adicionado, setAdicionado] = useState(false);
    const favorito = favoritos.includes(slug);

    function adicionar() {
        acoes.adicionar(slug);
        setAdicionado(true);
        setTimeout(() => setAdicionado(false), 1400);
    }

    return (
        <div className="flex gap-3">
            <button
                type="button"
                onClick={adicionar}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3 font-semibold text-white transition ${adicionado ? "bg-green-500" : "bg-brand-500 hover:bg-brand-600"
                    }`}
            >
                {adicionado ? <Check className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
                {adicionado ? "Adicionado!" : "Adicionar ao carrinho"}
            </button>
            <button
                type="button"
                onClick={() => acoes.alternarFavorito(slug)}
                aria-label={favorito ? "Remover dos favoritos" : "Favoritar"}
                aria-pressed={favorito}
                className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand-600 ring-1 ring-brand-200"
            >
                <Heart className={`h-5 w-5 ${favorito ? "fill-brand-500" : ""}`} />
            </button>
        </div>
    );
}