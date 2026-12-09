import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Sparkles, Flower2 } from "lucide-react";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = { title: "Sobre nós | Chique Xodó" };

// ✏️ Troque estes textos pela história real da loja
const PARAGRAFOS = [
    "A Chique Xodó nasceu para reunir, em um só lugar, tudo o que ajuda você a se sentir ainda mais bonita: bolsas, bijuterias, pratas, skin care e cuidados especiais.",
    "Cada produto é escolhido com carinho, pensando em quem quer cuidar de si sem complicação e com muito estilo.",
    "Aqui o atendimento é próximo: você escolhe, chama a gente no WhatsApp e combina tudo de forma simples.",
];

const VALORES = [
    { Icone: Heart, titulo: "Autoestima", texto: "Você se sente bem quando se cuida." },
    { Icone: Flower2, titulo: "Cuidado", texto: "Produtos escolhidos com atenção." },
    { Icone: Sparkles, titulo: "Carinho", texto: "Atendimento que faz a diferença." },
];

export default function SobrePage() {
    return (
        <section className="mx-auto max-w-3xl px-4 py-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Sobre nós</p>
            <h1 className="mt-2 text-4xl font-bold">
                Cuidar de você é o nosso{" "}
                <span className="font-script font-normal text-brand-600">xodó</span>
            </h1>

            <div className="mt-6 space-y-4 text-ink/75">
                {PARAGRAFOS.map((p) => (
                    <p key={p}>{p}</p>
                ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {VALORES.map(({ Icone, titulo, texto }) => (
                    <div key={titulo} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-brand-100">
                        <Icone className="h-7 w-7 text-brand-500" strokeWidth={1.5} />
                        <p className="mt-3 font-semibold">{titulo}</p>
                        <p className="text-sm text-ink/60">{texto}</p>
                    </div>
                ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
                <Link
                    href="/categorias"
                    className="rounded-full bg-brand-500 px-6 py-3 font-semibold text-white hover:bg-brand-600"
                >
                    Conhecer os produtos
                </Link>
                <a
                    href={BRAND.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-brand-500 px-6 py-3 font-semibold text-brand-600 hover:bg-brand-100"
                >
                    Falar no WhatsApp
                </a>
            </div>
        </section>
    );
}