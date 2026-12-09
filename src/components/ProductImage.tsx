import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import type { Produto } from "@/data/produtos";
import { ICONES_CATEGORIA } from "./categoria-icones";

type Props = {
    produto: Produto;
    sizes: string;
    prioridade?: boolean;
    iconeClasse?: string;
};

/** O elemento pai precisa ser `relative` e ter tamanho definido. */
export default function ProductImage({
    produto,
    sizes,
    prioridade = false,
    iconeClasse = "h-14 w-14",
}: Props) {
    if (produto.imagem) {
        return (
            <Image
                src={produto.imagem}
                alt={produto.nome}
                fill
                sizes={sizes}
                priority={prioridade}
                className="object-cover"
            />
        );
    }

    const Icone = ICONES_CATEGORIA[produto.categoria] ?? ShoppingBag;
    return <Icone className={`${iconeClasse} text-brand-500/60`} />;
}