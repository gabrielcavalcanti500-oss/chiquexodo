"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { PRODUTOS } from "@/data/produtos";
import { useLoja, useMontado } from "@/lib/loja-store";

export default function FavoritosPage() {
    const montado = useMontado();
    const { favoritos } = useLoja();

    if (!montado) {
        return <div className="mx-auto max-w-6xl px-4 py-10 text-ink/50">Carregando…</div>;
    }

    const lista = PRODUTOS.filter((p) => favoritos.includes(p.slug));

    if (lista.length === 0) {
        return (
            <section className="mx-auto max-w-3xl px-4 py-16 text-center">
                <Heart className="mx-auto h-14 w-14 text-brand-500/60" strokeWidth={1.2} />
                <h1 className="mt-4 text-2xl font-bold">Nenhum favorito ainda</h1>
                <p className="mt-1 text-ink/60">Toque no coração dos produtos que você amar.</p>
                <Link
                    href="/"
                    className="mt-6 inline-flex rounded-full bg-brand-500 px-6 py-3 font-semibold text-white hover:bg-brand-600"
                >
                    Ver produtos
                </Link>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-6xl px-4 py-8">
            <h1 className="text-2xl font-bold">Seus favoritos</h1>
            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {lista.map((p) => (
                    <ProductCard key={p.slug} produto={p} className="w-full" />
                ))}
            </div>
        </section>
    );
}