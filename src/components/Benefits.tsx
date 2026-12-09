import { Headset, MessageCircle, Sparkles, Store } from "lucide-react";

const ITENS = [
    { Icone: MessageCircle, titulo: "Pedido pelo WhatsApp", texto: "Rápido e sem cadastro" },
    { Icone: Store, titulo: "Retire na loja", texto: "Av. dos Guarapes, 1142" },
    { Icone: Sparkles, titulo: "Produtos selecionados", texto: "Escolhidos com carinho" },
    { Icone: Headset, titulo: "Atendimento especial", texto: "Seg a Sáb, 10h às 19h" },
];

export default function Benefits() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-10">
            <div className="grid grid-cols-2 gap-4 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-4">
                {ITENS.map(({ Icone, titulo, texto }) => (
                    <div key={titulo} className="flex items-center gap-3">
                        <Icone className="h-8 w-8 shrink-0 text-brand-500" strokeWidth={1.5} />
                        <div>
                            <p className="text-sm font-semibold leading-tight">{titulo}</p>
                            <p className="text-xs text-ink/60">{texto}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}