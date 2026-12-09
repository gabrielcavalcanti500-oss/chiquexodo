import { PRODUTOS, type Produto } from "@/data/produtos";

export type Linha = {
    produto: Produto;
    qtd: number;
    subtotalCentavos: number;
};

/** Monta as linhas lendo SEMPRE o preço do catálogo (nunca do localStorage). */
export function linhasDoCarrinho(carrinho: Record<string, number>): Linha[] {
    return Object.entries(carrinho).flatMap(([slug, qtd]) => {
        const produto = PRODUTOS.find((p) => p.slug === slug);
        if (!produto || !Number.isInteger(qtd) || qtd < 1) return [];
        return [{ produto, qtd, subtotalCentavos: Math.round(produto.preco * 100) * qtd }];
    });
}

export const totalCentavos = (linhas: Linha[]) =>
    linhas.reduce((soma, l) => soma + l.subtotalCentavos, 0);

export const quantidadeTotal = (linhas: Linha[]) =>
    linhas.reduce((soma, l) => soma + l.qtd, 0);