import { CATEGORIAS, PRODUTOS, type Produto } from "@/data/produtos";

export const normalizar = (texto: string) =>
    texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

export function produtosDaCategoria(slug: string): Produto[] {
    return PRODUTOS.filter((p) => p.categoria === slug);
}

export function buscarProdutos(consulta: string): Produto[] {
    const termos = normalizar(consulta).split(/\s+/).filter(Boolean);
    if (termos.length === 0) return [];

    return PRODUTOS.filter((p) => {
        const categoria = CATEGORIAS.find((c) => c.slug === p.categoria)?.nome ?? "";
        const alvo = normalizar(`${p.nome} ${categoria}`);
        return termos.every((t) => alvo.includes(t));
    });
}