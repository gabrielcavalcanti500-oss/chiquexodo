import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = { title: "Contato | Chique Xodó" };

export default function ContatoPage() {
    return (
        <section className="mx-auto max-w-3xl px-4 py-12">
            <h1 className="text-3xl font-bold">
                Vamos <span className="font-script font-normal text-brand-600">conversar?</span>
            </h1>
            <p className="mt-2 text-ink/60">
                O jeito mais rápido é pelo WhatsApp. Você também pode nos visitar na loja.
            </p>

            <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-brand-500 py-4 font-semibold text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600"
            >
                <MessageCircle className="h-5 w-5" />
                Chamar no WhatsApp
            </a>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-brand-100">
                    <MapPin className="h-6 w-6 text-brand-500" strokeWidth={1.5} />
                    <p className="mt-3 font-semibold">Endereço</p>
                    <p className="text-sm text-ink/70">{BRAND.address}</p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-brand-100">
                    <Clock className="h-6 w-6 text-brand-500" strokeWidth={1.5} />
                    <p className="mt-3 font-semibold">Horário</p>
                    <p className="text-sm text-ink/70">{BRAND.hours}</p>
                </div>
            </div>

            <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block font-semibold text-brand-600 hover:underline"
            >
                Siga @chiquexodo_ no Instagram
            </a>
        </section>
    );
}