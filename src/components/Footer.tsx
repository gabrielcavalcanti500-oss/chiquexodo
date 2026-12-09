import Link from "next/link";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { CATEGORIAS } from "@/data/produtos";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className="mt-16 bg-brand-700 pb-28 text-white md:pb-8">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
                <div>
                    <Image src="/logo-branca.png" alt={BRAND.name} width={417} height={133} className="h-14 w-auto" />
                    <p className="mt-2 max-w-xs text-sm text-white/80">{BRAND.tagline}</p>
                    <ul className="mt-4 space-y-1 text-sm text-white/80">
                        <li><Link href="/sobre" className="hover:text-white">Sobre nós</Link></li>
                        <li><Link href="/contato" className="hover:text-white">Contato</Link></li>
                    </ul>
                </div>

                <div>
                    <p className="font-semibold">Categorias</p>
                    <ul className="mt-3 space-y-1 text-sm text-white/80">
                        {CATEGORIAS.map((c) => (
                            <li key={c.slug}>
                                <Link href={`/categorias/${c.slug}`} className="hover:text-white">
                                    {c.nome}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-2 text-sm text-white/80">
                    <p className="font-semibold text-white">Fale com a gente</p>
                    <a
                        href={BRAND.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 hover:text-white"
                    >
                        <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                    <a
                        href={BRAND.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 hover:text-white"
                    >
                        <span className="grid h-4 w-4 place-items-center text-xs font-bold">@</span> chiquexodo_
                    </a>
                    <p className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 shrink-0" /> {BRAND.address}
                    </p>
                    <p className="flex items-center gap-2">
                        <Clock className="h-4 w-4 shrink-0" /> {BRAND.hours}
                    </p>
                </div>
            </div>

            <p className="border-t border-white/15 py-4 text-center text-xs text-white/60">
                © 2026 Chique Xodó. Todos os direitos reservados.
            </p>
        </footer>
    );
}