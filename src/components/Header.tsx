import Image from "next/image";
import Link from "next/link";
import { Heart, Search, ShoppingBag } from "lucide-react";
import { BRAND } from "@/lib/brand";
import CartBadge from "@/components/CartBadge";

const LINKS = [
    { href: "/", label: "Início" },
    { href: "/categorias", label: "Categorias" },
    { href: "/sobre", label: "Sobre nós" },
    { href: "/contato", label: "Contato" },
];

export default function Header() {
    return (
        <header className="sticky top-0 z-40">
            {/* Faixa rosa de avisos (só desktop) */}
            <div className="hidden bg-brand-600 text-xs text-white md:block">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
                    <span>🦋 Atendimento especial pelo WhatsApp</span>
                    <span>📍 {BRAND.address} · {BRAND.hours}</span>
                </div>
            </div>

            <div className="border-b border-brand-200/60 bg-brand-100/85 backdrop-blur">
                <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
                    <Link href="/" className="font-script text-2xl text-brand-600">
                        {BRAND.logo ? (
                            <Image
                                src={BRAND.logo}
                                alt={BRAND.name}
                                width={417}
                                height={133}
                                priority
                                className="h-10 w-auto md:h-11"
                            />
                        ) : (
                            "chiquexodo"
                        )}
                    </Link>

                    <nav className="ml-6 hidden items-center gap-2 md:flex">
                        {LINKS.map((l, i) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                className={`rounded-full px-4 py-2 text-sm font-medium transition ${i === 0
                                    ? "bg-brand-500 text-white hover:bg-brand-600"
                                    : "hover:bg-white/60"
                                    }`}
                            >
                                {l.label}
                            </Link>
                        ))}
                    </nav>

                    <form
                        action="/busca"
                        className="ml-auto hidden w-72 items-center rounded-full bg-white/70 px-4 py-2 md:flex"
                    >
                        <input
                            name="q"
                            placeholder="O que você procura?"
                            className="w-full bg-transparent text-sm outline-none placeholder:text-ink/50"
                        />
                        <button type="submit" aria-label="Buscar">
                            <Search className="h-4 w-4 text-brand-600" />
                        </button>
                    </form>

                    <div className="ml-auto flex items-center gap-4 md:ml-0">
                        <Link href="/busca" aria-label="Buscar" className="md:hidden">
                            <Search className="h-5 w-5 text-brand-600" />
                        </Link>
                        <Link href="/favoritos" aria-label="Favoritos" className="hidden md:block">
                            <Heart className="h-5 w-5 text-brand-600" />
                        </Link>
                        <Link href="/carrinho" aria-label="Carrinho" className="relative">
                            <ShoppingBag className="h-5 w-5 text-brand-600" />
                            <CartBadge />
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}