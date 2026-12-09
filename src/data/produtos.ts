export type Categoria = {
    slug: string;
    nome: string;
};

export type Produto = {
    slug: string;
    nome: string;
    preco: number;
    categoria: string; // slug da categoria
    selo?: "Destaque" | "Novo" | "Mais Vendido";
    imagem?: string; // ex: "/produtos/bolsa-tiracolo.jpg"
    descricao?: string;  //"Bolsa tiracolo com alça ajustável e acabamento premium."
};

export const CATEGORIAS: Categoria[] = [
    { slug: "bolsas", nome: "Bolsas" },
    { slug: "bijuterias", nome: "Bijuterias" },
    { slug: "skin-care", nome: "Skin Care" },
    { slug: "care-premium", nome: "Care Premium" },
    { slug: "xodos", nome: "Xodós" },
    { slug: "pratas", nome: "Pratas" },
];

// Exemplos: troque pelos produtos reais dela
export const PRODUTOS: Produto[] = [
    { slug: "bolsa-tiracolo-fashion", nome: "Bolsa Tiracolo Fashion", preco: 89.9, categoria: "bolsas", selo: "Destaque" },
    { slug: "brinco-argola-glow", nome: "Brinco Argola Glow", preco: 49.9, categoria: "bijuterias", selo: "Novo" },
    { slug: "kit-skin-care-glow", nome: "Kit Skin Care Glow", preco: 99.9, categoria: "skin-care", selo: "Destaque" },
    { slug: "creme-care-premium", nome: "Creme Care Premium", preco: 79.9, categoria: "care-premium" },
    { slug: "kit-cilios", nome: "Kit Cílios", preco: 34.9, categoria: "xodos", selo: "Mais Vendido" },
    { slug: "pulseira-prata-925", nome: "Pulseira Prata 925", preco: 119.9, categoria: "pratas" },
];