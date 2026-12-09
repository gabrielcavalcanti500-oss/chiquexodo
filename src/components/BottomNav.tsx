"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Heart, ShoppingBag, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/brand";
import CartBadge from "@/components/CartBadge";

const ITENS = [
    { href: "/", label: "Início", Icon: Home },
    { href: "/categorias", label: "Categorias", Icon: LayoutGrid },
    { href: "/favoritos", label: "Favoritos", Icon: Heart },
    { href: "/carrinho", label: "Carrinho", Icon: ShoppingBag },
];

export default function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
            <ul className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
                {ITENS.map(({ href, label, Icon }) => {
                    const ativo = href === "/" ? pathname === "/" : pathname.startsWith(href);
                    return (
                        <li key={href}>
                            <Link
                                href={href}
                                className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] ${ativo ? "font-semibold text-brand-600" : "text-ink/60"
                                    }`}
                            >
                                <span className="relative">
                                    <Icon className="h-5 w-5" />
                                    {href === "/carrinho" && <CartBadge />}
                                </span>
                                {label}
                            </Link>
                        </li>
                    );
                })}
                <li>
                    <a
                        href={BRAND.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold text-green-600"
                    >
                        <MessageCircle className="h-5 w-5" />
                        WhatsApp
                    </a>
                </li>
            </ul>
        </nav>
    );
}