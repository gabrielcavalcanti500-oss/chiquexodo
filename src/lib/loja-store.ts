"use client";

import { useSyncExternalStore } from "react";

export type Estado = {
    carrinho: Record<string, number>; // slug -> quantidade
    favoritos: string[]; // slugs
};

const CHAVE = "chiquexodo:v1";
const VAZIO: Estado = { carrinho: {}, favoritos: [] };
const LIMITE_POR_ITEM = 20;

let estado: Estado = VAZIO;
let carregado = false;
const ouvintes = new Set<() => void>();

function carregar() {
    if (carregado || typeof window === "undefined") return;
    carregado = true;
    try {
        const bruto = localStorage.getItem(CHAVE);
        if (bruto) estado = { ...VAZIO, ...JSON.parse(bruto) };
    } catch {
        estado = VAZIO;
    }
}

function definir(novo: Estado) {
    estado = novo;
    try {
        localStorage.setItem(CHAVE, JSON.stringify(novo));
    } catch {
        /* modo privado ou storage cheio: segue só em memória */
    }
    ouvintes.forEach((f) => f());
}

function assinar(f: () => void) {
    ouvintes.add(f);
    return () => {
        ouvintes.delete(f);
    };
}

const getSnapshot = () => {
    carregar();
    return estado;
};
const getServerSnapshot = () => VAZIO;

export function useLoja(): Estado {
    return useSyncExternalStore(assinar, getSnapshot, getServerSnapshot);
}

/** false no servidor e na 1ª renderização; true depois que o navegador carregou. */
export function useMontado(): boolean {
    return useSyncExternalStore(
        () => () => { },
        () => true,
        () => false,
    );
}

export const acoes = {
    adicionar(slug: string) {
        carregar();
        const atual = estado.carrinho[slug] ?? 0;
        definir({
            ...estado,
            carrinho: { ...estado.carrinho, [slug]: Math.min(atual + 1, LIMITE_POR_ITEM) },
        });
    },
    alterar(slug: string, delta: 1 | -1) {
        carregar();
        const nova = (estado.carrinho[slug] ?? 0) + delta;
        const carrinho = { ...estado.carrinho };
        if (nova < 1) delete carrinho[slug];
        else carrinho[slug] = Math.min(nova, LIMITE_POR_ITEM);
        definir({ ...estado, carrinho });
    },
    remover(slug: string) {
        carregar();
        const carrinho = { ...estado.carrinho };
        delete carrinho[slug];
        definir({ ...estado, carrinho });
    },
    limpar() {
        carregar();
        definir({ ...estado, carrinho: {} });
    },
    alternarFavorito(slug: string) {
        carregar();
        const favoritos = estado.favoritos.includes(slug)
            ? estado.favoritos.filter((s) => s !== slug)
            : [...estado.favoritos, slug];
        definir({ ...estado, favoritos });
    },
};