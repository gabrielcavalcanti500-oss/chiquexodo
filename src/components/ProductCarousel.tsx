"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import type { Produto } from "@/data/produtos";
import ProductCard from "./ProductCard";

export default function ProductCarousel({
    titulo,
    produtos,
}: {
    titulo: string;
    produtos: Produto[];
}) {
    const faixa = useRef<HTMLDivElement>(null);
    const mover = (direcao: 1 | -1) =>
        faixa.current?.scrollBy({ left: direcao * 280, behavior: "smooth" });

    return (
        <section className="mx-auto max-w-6xl px-4 py-10">
            <div className="mb-4 flex items-end justify-between">
                <div>
                    <p className="flex items-center gap-2 text-xs font-semibold text-brand-600">
                        <span className="h-px w-8 bg-brand-500" /> Nossos produtos
                    </p>
                    <h2 className="mt-1 flex items-center gap-2 text-2xl font-bold">
                        {titulo} <Heart className="h-5 w-5 fill-brand-500 text-brand-500" />
                    </h2>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => mover(-1)} aria-label="Anterior" className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm ring-1 ring-brand-100">
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button onClick={() => mover(1)} aria-label="Próximo" className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm ring-1 ring-brand-100">
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>
            </div>

            <div ref={faixa} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
                {produtos.map((p) => (
                    <ProductCard key={p.slug} produto={p} />
                ))}
            </div>
        </section>
    );
}