import { BRAND } from "@/lib/brand";
import { brl } from "@/lib/format";
import type { Linha } from "@/lib/carrinho";

export function montarMensagem(linhas: Linha[], totalCentavos: number) {
    const itens = linhas
        .map((l) => `• ${l.qtd}x ${l.produto.nome} - ${brl(l.subtotalCentavos / 100)}`)
        .join("\n");

    return [
        "Olá, Chique Xodó! 💗",
        "Gostaria de fazer este pedido:",
        "",
        itens,
        "",
        `Total: ${brl(totalCentavos / 100)}`,
        "",
        "Pode confirmar a disponibilidade?",
    ].join("\n");
}

export function linkWhatsApp(mensagem: string) {
    // Sem número configurado, abre o link do perfil (sem texto pronto)
    if (!BRAND.whatsappNumero) return BRAND.whatsapp;
    return `https://wa.me/${BRAND.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}