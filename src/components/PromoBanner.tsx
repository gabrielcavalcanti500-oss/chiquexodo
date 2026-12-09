import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";
import Butterfly from "./Butterfly";

export default function PromoBanner() {
    return (
        <section className="mx-auto max-w-6xl px-4">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-700 to-brand-500 px-6 py-8 text-white md:px-12">
                <Butterfly className="absolute -right-6 -top-6 h-48 w-48 rotate-12 text-white/15" />
                <div className="relative flex flex-col items-start gap-5 md:flex-row md:items-center">
                    <Gift className="h-14 w-14 shrink-0" strokeWidth={1.2} />
                    <div>
                        <h2 className="text-2xl font-bold">
                            Cuide de você <span className="font-script font-normal">com muito amor</span> 💗
                        </h2>
                        <p className="mt-1 text-sm text-white/85">Beleza, bem-estar e autocuidado em cada detalhe.</p>
                    </div>
                    <Link
                        href="/categorias"
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-700 md:ml-auto"
                    >
                        Explorar produtos <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}