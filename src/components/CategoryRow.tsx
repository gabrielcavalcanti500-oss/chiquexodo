import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIAS } from "@/data/produtos";
import { ICONES_CATEGORIA } from "./categoria-icones";

export default function CategoryRow() {
    return (
        <section className="relative z-10 mx-auto max-w-6xl px-4 pb-2 pt-8 md:pt-10">
            <div className="grid grid-cols-3 gap-x-2 gap-y-6 md:flex md:items-start md:justify-between md:gap-4">
                {CATEGORIAS.map((c) => {
                    const Icone = ICONES_CATEGORIA[c.slug];
                    return (
                        <Link
                            key={c.slug}
                            href={`/categorias/${c.slug}`}
                            className="group flex flex-col items-center gap-2 text-center text-xs font-semibold md:text-sm"
                        >
                            <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/30 ring-4 ring-white/80 transition group-hover:-translate-y-1 group-hover:bg-brand-600 md:h-20 md:w-20">
                                <Icone className="h-7 w-7 md:h-8 md:w-8" />
                            </span>
                            {c.nome}
                        </Link>
                    );
                })}
                <Link
                    href="/categorias"
                    className="hidden shrink-0 items-center gap-2 self-center rounded-full border border-brand-500 px-4 py-2 text-sm font-semibold text-brand-600 transition hover:bg-brand-100 lg:inline-flex"
                >
                    Ver todas as categorias <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </section>
    );
}