"use client";

import { useEffect, useRef, useState } from "react";

type Member = { name: string; emoji: string; color: string };
type Item = {
  id: number;
  name: string;
  qty: string;
  aisle: string;
  price: number;
  doneBy?: Member;
  doneAt?: string;
};

const ME: Member = { name: "Você", emoji: "🙂", color: "bg-terracotta-soft text-terracotta-dark" };
const FAMILY: Member[] = [
  { name: "Mãe (Ana)", emoji: "👩🏽", color: "bg-sage-soft text-sage" },
  { name: "Pai (Roberto)", emoji: "🧔🏻‍♂️", color: "bg-honey-soft text-honey-dark" },
  { name: "Lucas", emoji: "👦🏽", color: "bg-cream text-stone" },
];

const INITIAL: Item[] = [
  { id: 1, name: "Bananas", qty: "1 kg", aisle: "Hortifrúti", price: 6.9 },
  { id: 2, name: "Leite integral", qty: "6 L", aisle: "Laticínios", price: 29.4 },
  { id: 3, name: "Pão francês", qty: "10 un", aisle: "Padaria", price: 8.5 },
  { id: 4, name: "Arroz", qty: "5 kg", aisle: "Mercearia", price: 27.9 },
  { id: 5, name: "Detergente", qty: "2 un", aisle: "Limpeza", price: 5.8 },
];

const EXTRA = [
  { name: "Café", qty: "500 g", aisle: "Mercearia", price: 18.9 },
  { name: "Tomates", qty: "1 kg", aisle: "Hortifrúti", price: 7.5 },
  { name: "Queijo minas", qty: "1 pct", aisle: "Laticínios", price: 16.0 },
];

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const now = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

export default function LiveDemo() {
  const [items, setItems] = useState<Item[]>(INITIAL);
  const [toast, setToast] = useState<string | null>(null);
  const extraIdx = useRef(0);
  const nextId = useRef(100);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const toggle = (id: number) =>
    setItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? it.doneBy
            ? { ...it, doneBy: undefined, doneAt: undefined }
            : { ...it, doneBy: ME, doneAt: now() }
          : it,
      ),
    );

  const simulate = () => {
    const member = FAMILY[Math.floor(Math.random() * FAMILY.length)];
    const pending = items.filter((i) => !i.doneBy);
    const shouldAdd = pending.length === 0 || (Math.random() < 0.35 && extraIdx.current < EXTRA.length);

    if (shouldAdd && extraIdx.current < EXTRA.length) {
      const extra = EXTRA[extraIdx.current++];
      setItems((prev) => [...prev, { ...extra, id: nextId.current++ }]);
      setToast(`${member.emoji} ${member.name} adicionou “${extra.name}”`);
      return;
    }
    if (pending.length === 0) {
      setToast("🎉 Lista completa! Hora de ir para o caixa.");
      return;
    }
    const target = pending[Math.floor(Math.random() * pending.length)];
    setItems((prev) => prev.map((it) => (it.id === target.id ? { ...it, doneBy: member, doneAt: now() } : it)));
    setToast(`${member.emoji} ${member.name} marcou “${target.name}”`);
  };

  const reset = () => {
    setItems(INITIAL);
    extraIdx.current = 0;
  };

  const total = items.reduce((s, i) => s + i.price, 0);
  const inCart = items.filter((i) => i.doneBy).reduce((s, i) => s + i.price, 0);
  const progress = items.length ? Math.round((items.filter((i) => i.doneBy).length / items.length) * 100) : 0;

  return (
    <div className="card relative overflow-hidden p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden>🛒</span>
            <h3 className="text-xl font-extrabold">Mercado do fim de semana</h3>
          </div>
          <p className="mt-1 text-sm text-muted">
            Código de convite <span className="rounded-md bg-cream px-1.5 py-0.5 font-mono font-semibold text-stone">MERC26</span> · 4 membros
          </p>
        </div>
        <div className="flex gap-2">
          <button id="demo-reset" onClick={reset} className="btn-ghost px-4 py-2 text-sm">
            Recomeçar
          </button>
          <button id="demo-simulate" onClick={simulate} className="btn-primary px-4 py-2 text-sm">
            ⚡ Simular familiar
          </button>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-semibold text-stone">
            No carrinho: <span className="text-sage">{brl(inCart)}</span>
          </span>
          <span className="text-muted">Estimado {brl(total)}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-cream" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-sage transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <ul className="mt-5 divide-y divide-sand/70">
        {items.map((it) => {
          const done = Boolean(it.doneBy);
          return (
            <li key={it.id} className="animate-rise">
              <button
                id={`demo-item-${it.id}`}
                onClick={() => toggle(it.id)}
                className="group flex w-full items-center gap-4 rounded-2xl px-2 py-3 text-left transition-colors hover:bg-linen"
                aria-pressed={done}
              >
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-full ring-2 transition-all duration-200 ${
                    done ? "bg-sage text-white ring-sage" : "bg-white ring-sand group-hover:ring-sage-border"
                  }`}
                >
                  {done && (
                    <svg viewBox="0 0 24 24" className="size-4 animate-pop" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block font-semibold transition-colors ${done ? "text-muted line-through decoration-sage/60" : "text-espresso"}`}>
                    {it.name} <span className="font-normal text-muted">· {it.qty}</span>
                  </span>
                  {done && it.doneBy ? (
                    <span className="mt-0.5 block text-xs text-sage">
                      ✅ Marcado por {it.doneBy.emoji} {it.doneBy.name} às {it.doneAt}
                    </span>
                  ) : (
                    <span className="mt-0.5 block text-xs text-muted">{it.aisle}</span>
                  )}
                </span>
                <span className="text-sm font-semibold tabular-nums text-stone">{brl(it.price)}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        aria-live="polite"
        className={`pointer-events-none absolute inset-x-5 bottom-5 rounded-2xl bg-espresso px-4 py-3 text-sm font-medium text-white shadow-float transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {toast ?? " "}
      </div>
    </div>
  );
}
