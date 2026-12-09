import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/brand";
import Butterfly from "./Butterfly"
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-200 via-brand-100 to-brand-50">
            <Butterfly className="absolute -left-10 top-6 h-64 w-64 -rotate-12 text-brand-500/15" />
            <Butterfly className="absolute -bottom-6 right-0 h-80 w-80 rotate-12 text-brand-500/20" />

            {BRAND.heroImagem && (
                <div className="absolute inset-y-0 right-0 hidden w-2/5 md:block">
                    <Image
                        src={BRAND.heroImagem}
                        alt=""
                        fill
                        priority
                        sizes="40vw"
                        className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-100 via-brand-100/30 to-transparent" />
                </div>
            )}

            <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-24">
                <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-brand-600">
                    Chique Xodó <span className="h-px w-16 bg-brand-500" />
                </p>

                <h1 className="mt-4 max-w-xl text-4xl font-bold leading-tight md:text-6xl">
                    Beleza, autoestima e cuidado
                    <span className="block font-script text-5xl font-normal text-brand-600 md:text-7xl">
                        em um só lugar!
                    </span>
                </h1>

                <p className="mt-4 max-w-md text-ink/75">
                    Produtos que fazem você se sentir ainda mais linda, todos os dias 💗
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                    <a
                        href={BRAND.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600"
                    >
                        <MessageCircle className="h-5 w-5" />
                        Compre pelo WhatsApp
                        <ArrowRight className="h-4 w-4" />
                    </a>
                    <Link
                        href="/categorias"
                        className="inline-flex items-center rounded-full border border-brand-500 px-6 py-3 font-semibold text-brand-600 transition hover:bg-brand-100"
                    >
                        Ver categorias
                    </Link>
                </div>
            </div>
        </section>
    );
}