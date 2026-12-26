import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ExternalLink,
  Flame,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Thermometer,
  Trash2,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import FloatingMenu from "@/components/ui/liquid-morph-floating-menu";
import {
  CopiedIcon,
  SendIcon,
  SuccessIcon,
} from "@/components/ui/animated-state-icons";
import { KaruaFooter } from "@/components/ui/karua-footer";
import { HeroSteamCanvas } from "@/components/ui/hero-steam-canvas";

type DishCategory =
  | "TODOS"
  | "CORTES NA BRASA"
  | "PRATOS AUTORAIS"
  | "ENTRADAS"
  | "SOBREMESAS";

interface Dish {
  id: string;
  shortName: string;
  name: string;
  cat: Exclude<DishCategory, "TODOS">;
  tag: string;
  desc: string;
  price: number;
  img: string;
  highlight?: boolean;
}

const DISHES: Dish[] = [
  {
    id: "picanha",
    shortName: "Picanha",
    name: "Picanha na Parrilla",
    cat: "CORTES NA BRASA",
    tag: "350g · Lenha frutífera",
    desc: "Picanha Angus fatiada ao ponto rosado, capa de gordura dourada, alho assado na brasa, alecrim fresco e flor de sal.",
    price: 89,
    img: "/assets/img/prato-picanha.jpg",
    highlight: true,
  },
  {
    id: "ancho",
    shortName: "Ancho",
    name: "Bife Ancho & Manteiga de Ervas",
    cat: "CORTES NA BRASA",
    tag: "Corte alto · Ferro fundido",
    desc: "Ancho selado em parrilla de ferro fundido, servido com manteiga de alho negro e ervas derretendo e chimichurri artesanal.",
    price: 92,
    img: "/assets/img/prato-ancho.jpg",
    highlight: true,
  },
  {
    id: "costela",
    shortName: "Costela",
    name: "Costela 12h na Brasa",
    cat: "CORTES NA BRASA",
    tag: "12 horas · Fogo lento",
    desc: "Costela bovina assada lentamente por 12 horas em lenha frutífera até desmanchar, com glaze defumado e batatas rústicas.",
    price: 84,
    img: "/assets/img/prato-costela.jpg",
    highlight: true,
  },
  {
    id: "salmao",
    shortName: "Salmão",
    name: "Salmão Cítrico na Brasa",
    cat: "PRATOS AUTORAIS",
    tag: "Pele crocante · Limão siciliano",
    desc: "Filé de salmão grelhado com pele crocante, glaze suave de mel e limão siciliano tostado com aspargos frescos na brasa.",
    price: 78,
    img: "/assets/img/prato-salmao.jpg",
  },
  {
    id: "risoto",
    shortName: "Risoto",
    name: "Risoto Trufado com Filé",
    cat: "PRATOS AUTORAIS",
    tag: "Arbóreo · Parmesão 24 meses",
    desc: "Arroz arbóreo cremoso com cogumelos silvestres, azeite trufado e parmesão 24 meses, coroado com medalhões de filé na brasa.",
    price: 86,
    img: "/assets/img/prato-risoto.jpg",
  },
  {
    id: "entrada",
    shortName: "Provolone",
    name: "Provolone Defumado na Brasa",
    cat: "ENTRADAS",
    tag: "Para compartilhar",
    desc: "Provolone artesanal gratinado em ferro fundido com tomates cereja confit, tomilho fresco e pão de fermentação natural.",
    price: 48,
    img: "/assets/img/prato-entrada.jpg",
  },
  {
    id: "sobremesa",
    shortName: "Petit Gâteau",
    name: "Petit Gâteau & Gelato de Baunilha",
    cat: "SOBREMESAS",
    tag: "Chocolate belga",
    desc: "Bolo quente de chocolate belga com interior cremoso, servido com gelato artesanal de fava de baunilha e avelãs caramelizadas.",
    price: 36,
    img: "/assets/img/prato-sobremesa.jpg",
  },
];

const CATEGORIES: DishCategory[] = [
  "TODOS",
  "CORTES NA BRASA",
  "PRATOS AUTORAIS",
  "ENTRADAS",
  "SOBREMESAS",
];

const WHATSAPP = "5599984731371";
const ADDRESS = "Av. Beira Rio, 1420 · Centro · Imperatriz – MA · CEP 65900-440";

interface CartItem {
  dish: Dish;
  qty: number;
}

function formatBRL(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<DishCategory>("TODOS");

  // Comanda (cart)
  const [cart, setCart] = useState<CartItem[]>([]);
  const [comandaOpen, setComandaOpen] = useState(false);
  const [doneness, setDoneness] = useState("Ao ponto (rosado)");
  const [orderNote, setOrderNote] = useState("");

  // Reserva de mesa
  const [resName, setResName] = useState("");
  const [resDate, setResDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  });
  const [resTime, setResTime] = useState("20:00");
  const [resGuests, setResGuests] = useState("2 pessoas");
  const [resArea, setResArea] = useState("Varanda Beira Rio");

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const filteredDishes = useMemo(() => {
    if (activeCategory === "TODOS") return DISHES;
    return DISHES.filter((d) => d.cat === activeCategory);
  }, [activeCategory]);

  const totalItems = useMemo(() => cart.reduce((acc, c) => acc + c.qty, 0), [cart]);
  const totalValue = useMemo(
    () => cart.reduce((acc, c) => acc + c.dish.price * c.qty, 0),
    [cart]
  );

  const getQty = (id: string) => cart.find((c) => c.dish.id === id)?.qty ?? 0;

  const addToComanda = (dish: Dish) => {
    setCart((prev) => {
      const found = prev.find((i) => i.dish.id === dish.id);
      if (found) {
        return prev.map((i) =>
          i.dish.id === dish.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { dish, qty: 1 }];
    });
    showToast(`${dish.shortName} adicionado à comanda`);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.dish.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendComanda = () => {
    if (cart.length === 0) return;
    const lines = [
      "Olá Karuã Brasa! Segue minha comanda:",
      ...cart.map(
        (c) => `• ${c.qty}x ${c.dish.name} — ${formatBRL(c.dish.price * c.qty)}`
      ),
      `• Ponto sugerido: ${doneness}`,
      orderNote.trim() ? `• Obs.: ${orderNote.trim()}` : null,
      `• Total estimado: ${formatBRL(totalValue)}`,
    ].filter(Boolean);
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSendReserva = () => {
    const [y, m, d] = resDate.split("-");
    const brDate = y && m && d ? `${d}/${m}/${y}` : resDate;
    const msg = [
      "Olá Karuã Brasa! Gostaria de reservar uma mesa:",
      resName.trim() ? `• Nome: ${resName.trim()}` : null,
      `• Data: ${brDate} às ${resTime}`,
      `• Pessoas: ${resGuests}`,
      `• Ambiente: ${resArea}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      showToast("Endereço copiado!");
    } catch {
      showToast("Não foi possível copiar o endereço.");
    }
  };

  const floatingItems = useMemo(
    () => [
      { label: "Início", onClick: () => scrollToId("topo") },
      { label: "Cardápio", onClick: () => scrollToId("cardapio") },
      { label: "A Brasa", onClick: () => scrollToId("brasa") },
      { label: "Reserva", onClick: () => scrollToId("reserva") },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-[#0F0C0A] text-[#F6EFE6] selection:bg-[#E06A2B]/30 selection:text-[#F6EFE6]">
      {/* Header fixo limpo e alinhado */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#F6EFE6]/10 bg-[#0F0C0A]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8 md:px-12">
          <a href="#topo" className="flex items-center gap-2.5 min-w-0">
            <img
              src="/assets/img/logo-karua-v2.png"
              alt="Karuã Brasa"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div className="leading-none">
              <span className="font-display text-2xl tracking-[0.08em] text-[#F6EFE6]">
                KARUÃ BRASA
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.22em] text-[#E06A2B]">
                Imperatriz – MA
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.18em] text-[#F6EFE6]/72">
            <a href="#cardapio" className="hover:text-[#F08C4B] transition">
              Cardápio
            </a>
            <a href="#brasa" className="hover:text-[#F08C4B] transition">
              A Brasa
            </a>
            <a href="#reserva" className="hover:text-[#F08C4B] transition">
              Reserva &amp; Local
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setComandaOpen(true)}
              aria-label="Abrir Sua Comanda"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E06A2B]/45 bg-[#1B1410] px-3 py-2 text-xs font-semibold text-[#F6EFE6] transition hover:border-[#E06A2B] hover:bg-[#241A14]"
            >
              <ShoppingBag className="h-4 w-4 text-[#E06A2B]" />
              <span className="hidden sm:inline">Comanda</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E06A2B] px-1.5 text-[11px] font-bold text-[#140D09]">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToId("reserva")}
              className="hidden sm:inline-flex items-center rounded-xl bg-[#E06A2B] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#140D09] transition hover:bg-[#F08C4B]"
            >
              Reservar Mesa
            </button>
          </div>
        </div>
      </header>

      {/* 1. HERO DIRETA E PRÁTICA (sem repetir lista de pratos) */}
      <section
        id="topo"
        className="relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 70% 20%, rgba(224,106,43,0.16) 0%, rgba(15,12,10,0) 70%)",
        }}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E06A2B]/35 bg-[#19130F] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F08C4B]">
                <Flame className="h-3.5 w-3.5 shrink-0" />
                <span>Ter a Dom · 18h30 às 23h30 · Beira Rio</span>
              </div>

              <h1 className="mt-5 font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.92] tracking-[0.02em] text-[#F6EFE6]">
                FOGO VIVO,
                <br />
                <span className="text-[#E06A2B]">CORTES NOBRES.</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[#F6EFE6]/72">
                Parrilla argentina na lenha frutífera, cortes selecionados e cozinha
                autoral na Av. Beira Rio, 1420 em Imperatriz.
              </p>

              {/* 2 CTAs limpos, sólidos e práticos (zero botão metálico) */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToId("cardapio")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E06A2B] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#140D09] shadow-[0_12px_30px_rgba(224,106,43,0.3)] transition hover:bg-[#F08C4B]"
                >
                  <UtensilsCrossed className="h-4 w-4" />
                  <span>Ver Cardápio</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToId("reserva")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#F6EFE6]/20 bg-[#181310] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6EFE6] transition hover:border-[#E06A2B] hover:text-[#F08C4B]"
                >
                  <Calendar className="h-4 w-4 text-[#E06A2B]" />
                  <span>Reservar Mesa</span>
                </button>
              </div>
            </div>

            {/* Foto hero única com fumaça orgânica e fagulhas subindo do prato */}
            <div className="lg:col-span-6 pt-4 lg:pt-0">
              <div className="relative overflow-visible rounded-3xl border border-[#F6EFE6]/12 bg-[#17120F] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                <HeroSteamCanvas />
                <div className="aspect-[16/11] w-full overflow-hidden rounded-t-3xl">
                  <img
                    src="/assets/img/prato-picanha.jpg"
                    alt="Picanha na Parrilla do Karuã Brasa"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 rounded-b-3xl border-t border-[#F6EFE6]/10 bg-[#14100D] px-5 py-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E06A2B]">
                      Destaque da Parrilla
                    </p>
                    <p className="mt-0.5 font-serif text-xl font-semibold text-[#F6EFE6]">
                      Picanha na Parrilla · 350g
                    </p>
                  </div>
                  <span className="shrink-0 text-lg font-bold text-[#F08C4B]">
                    R$ 89
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CARDÁPIO ÚNICO E PRÁTICO (#cardapio) — zero repetição, controle direto de quantidade no card */}
      <section
        id="cardapio"
        className="border-t border-[#F6EFE6]/10 bg-[#130F0C] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E06A2B]">
                Escolha e monte sua comanda
              </p>
              <h2 className="mt-1.5 font-display text-5xl sm:text-6xl tracking-[0.03em] text-[#F6EFE6]">
                CARDÁPIO DA CASA
              </h2>
            </div>

            {/* Filtros limpos com rolagem horizontal suave no mobile */}
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition ${
                      active
                        ? "bg-[#E06A2B] text-[#140D09]"
                        : "border border-[#F6EFE6]/15 bg-[#1A1411] text-[#F6EFE6]/72 hover:border-[#E06A2B]/50 hover:text-[#F6EFE6]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish) => {
              const qty = getQty(dish.id);
              return (
                <article
                  key={dish.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#F6EFE6]/10 bg-[#0F0C0A] transition hover:border-[#E06A2B]/45"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1411]">
                    <img
                      src={dish.img}
                      alt={dish.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0F0C0A]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F08C4B] backdrop-blur-sm">
                      {dish.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold leading-snug text-[#F6EFE6]">
                        {dish.name}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#F6EFE6]/65">
                        {dish.desc}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F6EFE6]/10 pt-4">
                      <span className="text-lg font-bold text-[#F08C4B]">
                        {formatBRL(dish.price)}
                      </span>

                      {qty > 0 ? (
                        <div className="inline-flex items-center gap-2 rounded-xl border border-[#E06A2B]/60 bg-[#1B1410] p-1">
                          <button
                            type="button"
                            onClick={() => updateQty(dish.id, -1)}
                            aria-label="Diminuir quantidade"
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F0C0A] text-[#F6EFE6] hover:text-[#E06A2B]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[20px] text-center text-xs font-bold text-[#F6EFE6]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(dish.id, 1)}
                            aria-label="Aumentar quantidade"
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E06A2B] text-[#140D09]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToComanda(dish)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#E06A2B] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#140D09] transition hover:bg-[#F08C4B]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Adicionar</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Barra prática de acesso rápido à comanda quando há itens */}
          {totalItems > 0 && (
            <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#E06A2B]/40 bg-[#1A130F] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E06A2B]">
                  Sua Comanda · {totalItems} {totalItems === 1 ? "item" : "itens"}
                </p>
                <p className="mt-0.5 text-lg font-bold text-[#F6EFE6]">
                  Total estimado: {formatBRL(totalValue)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setComandaOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E06A2B] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#140D09] transition hover:bg-[#F08C4B]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Revisar e Enviar Pedido</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. ANATOMIA DA BRASA (#brasa) — enxuta e visual */}
      <section
        id="brasa"
        className="border-t border-[#F6EFE6]/10 bg-[#0F0C0A] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 overflow-hidden rounded-3xl border border-[#F6EFE6]/12 bg-[#16110E] aspect-[4/3]">
              <img
                src="/assets/img/anatomia-brasa.jpg"
                alt="Anatomia da Brasa no Karuã Brasa"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E06A2B]">
                Ritual do Fogo
              </p>
              <h2 className="mt-1.5 font-display text-5xl sm:text-6xl tracking-[0.03em] text-[#F6EFE6]">
                ANATOMIA DA BRASA
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F6EFE6]/72">
                Selagem rápida a 380°C na grelha argentina, calor indireto em lenha
                frutífera e descanso térmico antes do corte para preservar toda a suculência.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#F6EFE6]/10 bg-[#16110E] p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E06A2B]/15 text-[#E06A2B]">
                    <Thermometer className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F6EFE6]">
                    380°C na Grelha
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#F6EFE6]/62">
                    Crosta dourada por fora e interior rosado no ponto exato.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#F6EFE6]/10 bg-[#16110E] p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E06A2B]/15 text-[#E06A2B]">
                    <SuccessIcon size={22} color="#E06A2B" />
                  </div>
                  <h3 className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F6EFE6]">
                    Lenha Frutífera
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#F6EFE6]/62">
                    Defumação limpa, flor de sal e corte na hora de servir.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. RESERVA DE MESA & LOCALIZAÇÃO (#reserva) */}
      <section
        id="reserva"
        className="border-t border-[#F6EFE6]/10 bg-[#130F0C] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Formulário de reserva com inputs 100% alinhados no mobile */}
            <div className="lg:col-span-6 rounded-3xl border border-[#F6EFE6]/12 bg-[#0F0C0A] p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E06A2B]">
                Reserva Direta
              </p>
              <h2 className="mt-1.5 font-display text-4xl sm:text-5xl tracking-[0.03em] text-[#F6EFE6]">
                RESERVE SUA MESA
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#F6EFE6]/65">
                Confirmação rápida pelo WhatsApp. Terça a domingo, das 18h30 às 23h30.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F08C4B] mb-1.5">
                    Seu nome
                  </label>
                  <input
                    type="text"
                    value={resName}
                    onChange={(e) => setResName(e.target.value)}
                    placeholder="Ex.: Mariana Souza"
                    className="w-full min-w-0 rounded-xl border border-[#F6EFE6]/15 bg-[#17120F] px-4 py-3 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/35 focus:border-[#E06A2B] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F08C4B] mb-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      Data
                    </label>
                    <input
                      type="date"
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      className="w-full min-w-0 appearance-none rounded-xl border border-[#F6EFE6]/15 bg-[#17120F] px-4 py-3 text-sm text-[#F6EFE6] focus:border-[#E06A2B] focus:outline-none [color-scheme:dark]"
                    />
                  </div>

                  <div className="min-w-0">
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F08C4B] mb-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      Horário
                    </label>
                    <select
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      className="w-full min-w-0 rounded-xl border border-[#F6EFE6]/15 bg-[#17120F] px-4 py-3 text-sm text-[#F6EFE6] focus:border-[#E06A2B] focus:outline-none"
                    >
                      {["18:30", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"].map(
                        (t) => (
                          <option key={t} value={t} className="bg-[#0F0C0A]">
                            {t}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F08C4B] mb-1.5">
                      <Users className="h-3.5 w-3.5" />
                      Pessoas
                    </label>
                    <select
                      value={resGuests}
                      onChange={(e) => setResGuests(e.target.value)}
                      className="w-full min-w-0 rounded-xl border border-[#F6EFE6]/15 bg-[#17120F] px-4 py-3 text-sm text-[#F6EFE6] focus:border-[#E06A2B] focus:outline-none"
                    >
                      {["2 pessoas", "4 pessoas", "6 pessoas", "8+ pessoas (grupo)"].map(
                        (g) => (
                          <option key={g} value={g} className="bg-[#0F0C0A]">
                            {g}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className="min-w-0">
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F08C4B] mb-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      Ambiente
                    </label>
                    <select
                      value={resArea}
                      onChange={(e) => setResArea(e.target.value)}
                      className="w-full min-w-0 rounded-xl border border-[#F6EFE6]/15 bg-[#17120F] px-4 py-3 text-sm text-[#F6EFE6] focus:border-[#E06A2B] focus:outline-none"
                    >
                      <option value="Varanda Beira Rio" className="bg-[#0F0C0A]">
                        Varanda Beira Rio
                      </option>
                      <option value="Salão Climatizado" className="bg-[#0F0C0A]">
                        Salão Climatizado
                      </option>
                      <option value="Balcão da Parrilla" className="bg-[#0F0C0A]">
                        Balcão da Parrilla
                      </option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSendReserva}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E06A2B] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#140D09] shadow-[0_12px_28px_rgba(224,106,43,0.3)] transition hover:bg-[#F08C4B]"
                >
                  <SendIcon size={18} color="#140D09" />
                  <span>Confirmar Reserva no WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Mapa real + endereço */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="overflow-hidden rounded-3xl border border-[#F6EFE6]/12 bg-[#0F0C0A] flex-1 min-h-[300px]">
                <iframe
                  title="Mapa Karuã Brasa em Imperatriz - MA"
                  src="https://maps.google.com/maps?q=Av.%20Beira%20Rio,%201420,%20Centro,%20Imperatriz,%20MA&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[300px] w-full border-0"
                />
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-[#F6EFE6]/12 bg-[#0F0C0A] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E06A2B]" />
                  <div>
                    <p className="text-sm font-semibold text-[#F6EFE6]">
                      Av. Beira Rio, 1420 · Centro
                    </p>
                    <p className="text-xs text-[#F6EFE6]/55">
                      Imperatriz – MA · CEP 65900-440
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl border border-[#F6EFE6]/15 bg-[#17120F] px-4 py-2.5 text-xs font-semibold text-[#F6EFE6] hover:border-[#E06A2B]"
                  >
                    <CopiedIcon size={17} color="#E06A2B" />
                    <span>Copiar</span>
                  </button>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Av.+Beira+Rio,+1420,+Centro,+Imperatriz+MA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl bg-[#E06A2B] px-4 py-2.5 text-xs font-bold text-[#140D09] hover:bg-[#F08C4B]"
                  >
                    <span>Abrir Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rodapé próprio de Parrilla */}
      <KaruaFooter onOpenComanda={() => setComandaOpen(true)} />

      {/* #17 LiquidMorphFloatingMenu — 100% alinhado no fechado e no aberto */}
      <FloatingMenu items={floatingItems} menuLabel="Menu" />

      {/* Drawer lateral: Sua Comanda (com botões modernos limpos) */}
      <AnimatePresence>
        {comandaOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setComandaOpen(false)}
              className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[95] flex w-full max-w-md flex-col border-l border-[#F6EFE6]/12 bg-[#120E0C] text-[#F6EFE6] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#F6EFE6]/10 px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <UtensilsCrossed className="h-5 w-5 text-[#E06A2B]" />
                  <h3 className="font-display text-3xl tracking-[0.06em]">
                    SUA COMANDA
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setComandaOpen(false)}
                  aria-label="Fechar comanda"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F6EFE6]/15 hover:border-[#E06A2B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <Flame className="h-10 w-10 text-[#E06A2B]/55" />
                    <p className="mt-4 text-sm font-medium text-[#F6EFE6]/85">
                      Sua comanda ainda está vazia.
                    </p>
                    <p className="mt-1 text-xs text-[#F6EFE6]/55">
                      Adicione cortes e pratos no cardápio para enviar seu pedido.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setComandaOpen(false);
                        scrollToId("cardapio");
                      }}
                      className="mt-5 rounded-xl border border-[#E06A2B]/50 bg-[#E06A2B]/15 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#F08C4B]"
                    >
                      Ir para o Cardápio
                    </button>
                  </div>
                ) : (
                  <>
                    {cart.map(({ dish, qty }) => (
                      <div
                        key={dish.id}
                        className="flex items-center gap-3.5 rounded-2xl border border-[#F6EFE6]/10 bg-[#1A1411] p-3"
                      >
                        <img
                          src={dish.img}
                          alt={dish.name}
                          className="h-16 w-16 rounded-xl object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-sm font-semibold text-[#F6EFE6]">
                            {dish.name}
                          </p>
                          <p className="text-xs font-bold text-[#F08C4B]">
                            {formatBRL(dish.price * qty)}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateQty(dish.id, -1)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#F6EFE6]/15 bg-[#0F0C0A]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-5 text-center text-xs font-bold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(dish.id, 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E06A2B] text-[#140D09]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => updateQty(dish.id, -qty)}
                          aria-label="Remover item"
                          className="p-2 text-[#F6EFE6]/45 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}

                    <div className="pt-2 space-y-3">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F08C4B] mb-1.5">
                          Ponto da carne
                        </label>
                        <select
                          value={doneness}
                          onChange={(e) => setDoneness(e.target.value)}
                          className="w-full rounded-xl border border-[#F6EFE6]/15 bg-[#0F0C0A] px-3.5 py-2.5 text-xs text-[#F6EFE6] focus:border-[#E06A2B] focus:outline-none"
                        >
                          <option value="Mal passado">Mal passado</option>
                          <option value="Ao ponto (rosado)">Ao ponto (rosado)</option>
                          <option value="Ao ponto para bem">Ao ponto para bem</option>
                          <option value="Bem passado">Bem passado</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F08C4B] mb-1.5">
                          Observações
                        </label>
                        <textarea
                          rows={2}
                          value={orderNote}
                          onChange={(e) => setOrderNote(e.target.value)}
                          placeholder="Ex.: Sem cebola, entrega ou mesa..."
                          className="w-full rounded-xl border border-[#F6EFE6]/15 bg-[#0F0C0A] px-3.5 py-2 text-xs text-[#F6EFE6] placeholder:text-[#F6EFE6]/35 focus:border-[#E06A2B] focus:outline-none resize-none"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="border-t border-[#F6EFE6]/10 bg-[#0F0C0A] p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#F6EFE6]/60">
                    Total estimado
                  </span>
                  <strong className="font-serif text-2xl text-[#F08C4B]">
                    {formatBRL(totalValue)}
                  </strong>
                </div>

                <button
                  type="button"
                  disabled={cart.length === 0}
                  onClick={handleSendComanda}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E06A2B] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#140D09] shadow-[0_10px_24px_rgba(224,106,43,0.28)] transition hover:bg-[#F08C4B] disabled:cursor-not-allowed disabled:bg-[#2A221D] disabled:text-[#F6EFE6]/35 disabled:shadow-none"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enviar Comanda no WhatsApp</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            className="fixed top-20 left-1/2 z-[100] -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E06A2B]/60 bg-[#16110E]/95 px-5 py-2.5 text-xs font-semibold text-[#F6EFE6] shadow-2xl backdrop-blur-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
