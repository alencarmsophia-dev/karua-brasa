import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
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
import { LiquidButton, MetalButton } from "@/components/ui/liquid-glass-button";
import {
  CopiedIcon,
  SendIcon,
  SuccessIcon,
} from "@/components/ui/animated-state-icons";
import { KaruaFooter } from "@/components/ui/karua-footer";

type DishCategory =
  | "TODOS"
  | "CORTES NA BRASA"
  | "PRATOS AUTORAIS"
  | "ENTRADAS & PORÇÕES"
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
  featured?: boolean;
}

const DISHES: Dish[] = [
  {
    id: "picanha",
    shortName: "Picanha",
    name: "Picanha na Parrilla",
    cat: "CORTES NA BRASA",
    tag: "350G · LENHA FRUTÍFERA",
    desc: "350g de picanha Angus fatiada ao ponto rosado, capa de gordura dourada, alho assado na brasa, alecrim fresco e flor de sal.",
    price: 89,
    img: "/assets/img/prato-picanha.jpg",
    featured: true,
  },
  {
    id: "ancho",
    shortName: "Ancho",
    name: "Bife Ancho & Manteiga de Ervas",
    cat: "CORTES NA BRASA",
    tag: "CORTE ALTO · FERRO FUNDIDO",
    desc: "Corte alto de ancho selado em parrilla de ferro fundido, servido com manteiga composta de alho negro e ervas derretendo e chimichurri artesanal.",
    price: 92,
    img: "/assets/img/prato-ancho.jpg",
    featured: true,
  },
  {
    id: "costela",
    shortName: "Costela",
    name: "Costela 12h na Brasa",
    cat: "CORTES NA BRASA",
    tag: "12 HORAS · FOGO LENTO",
    desc: "Costela bovina assada lentamente por 12 horas em lenha frutífera até desmanchar, finalizada com glaze defumado, cebolinha tostada e batatas rústicas.",
    price: 84,
    img: "/assets/img/prato-costela.jpg",
    featured: true,
  },
  {
    id: "salmao",
    shortName: "Salmão",
    name: "Salmão Cítrico na Brasa",
    cat: "PRATOS AUTORAIS",
    tag: "PELE CROCANTE · LIMÃO SICILIANO",
    desc: "Filé de salmão grelhado com pele crocante, glaze suave de mel e limão siciliano tostado, acompanhado de aspargos frescos na brasa.",
    price: 78,
    img: "/assets/img/prato-salmao.jpg",
    featured: true,
  },
  {
    id: "risoto",
    shortName: "Risoto",
    name: "Risoto Trufado com Filé",
    cat: "PRATOS AUTORAIS",
    tag: "ARBÓREO · PARMESÃO 24 MESES",
    desc: "Arroz arbóreo cremoso com cogumelos silvestres, azeite trufado e lascas de parmesão 24 meses, coroado com medalhões de filé mignon na brasa.",
    price: 86,
    img: "/assets/img/prato-risoto.jpg",
    featured: true,
  },
  {
    id: "entrada",
    shortName: "Provolone",
    name: "Provolone Defumado na Brasa",
    cat: "ENTRADAS & PORÇÕES",
    tag: "PARA COMPARTILHAR · FERRO FUNDIDO",
    desc: "Provolone artesanal gratinado em ferro fundido com tomates cereja confit, tomilho fresco e fatias de pão de fermentação natural tostado.",
    price: 48,
    img: "/assets/img/prato-entrada.jpg",
  },
  {
    id: "sobremesa",
    shortName: "Petit Gâteau",
    name: "Petit Gâteau & Gelato de Baunilha",
    cat: "SOBREMESAS",
    tag: "CHOCOLATE BELGA · GELATO ARTESANAL",
    desc: "Bolo quente de chocolate belga com interior cremoso, servido com quenelle de gelato artesanal de fava de baunilha e avelãs caramelizadas.",
    price: 36,
    img: "/assets/img/prato-sobremesa.jpg",
  },
];

const CATEGORIES: DishCategory[] = [
  "TODOS",
  "CORTES NA BRASA",
  "PRATOS AUTORAIS",
  "ENTRADAS & PORÇÕES",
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
  const featuredDishes = useMemo(() => DISHES.filter((d) => d.featured), []);
  const [heroIdx, setHeroIdx] = useState(0);
  const [spotIdx, setSpotIdx] = useState(0);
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
    window.setTimeout(() => setToast(null), 2500);
  };

  const heroDish = featuredDishes[heroIdx];
  const spotDish = featuredDishes[spotIdx];

  const filteredDishes = useMemo(() => {
    if (activeCategory === "TODOS") return DISHES;
    return DISHES.filter((d) => d.cat === activeCategory);
  }, [activeCategory]);

  const totalItems = useMemo(() => cart.reduce((acc, c) => acc + c.qty, 0), [cart]);
  const totalValue = useMemo(
    () => cart.reduce((acc, c) => acc + c.dish.price * c.qty, 0),
    [cart]
  );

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
    showToast(`${dish.shortName} adicionado à Sua Comanda`);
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
      showToast("Endereço do Karuã Brasa copiado!");
    } catch {
      showToast("Não foi possível copiar o endereço.");
    }
  };

  const floatingItems = useMemo(
    () => [
      { label: "Início", onClick: () => scrollToId("topo") },
      { label: "Clássicos", onClick: () => scrollToId("classicos") },
      { label: "Cardápio", onClick: () => scrollToId("cardapio") },
      { label: "A Brasa", onClick: () => scrollToId("brasa") },
      { label: "Reserva", onClick: () => scrollToId("reserva") },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-[#0F0C0A] text-[#F6EFE6] selection:bg-[#E06A2B]/30 selection:text-[#F6EFE6]">
      {/* Header fixo limpo */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#F6EFE6]/10 bg-[#0F0C0A]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8 md:px-12">
          <a href="#topo" className="flex items-center gap-2.5">
            <img
              src="/assets/img/logo-karua-v2.png"
              alt="Karuã Brasa"
              className="h-9 w-9 object-contain"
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
            <a href="#classicos" className="hover:text-[#F08C4B] transition">
              Clássicos
            </a>
            <a href="#cardapio" className="hover:text-[#F08C4B] transition">
              Cardápio
            </a>
            <a href="#brasa" className="hover:text-[#F08C4B] transition">
              A Brasa
            </a>
            <a href="#reserva" className="hover:text-[#F08C4B] transition">
              Reserva
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setComandaOpen(true)}
              aria-label="Abrir Sua Comanda"
              className="relative inline-flex items-center gap-2 rounded-full border border-[#E06A2B]/50 bg-[#1B1410] px-3.5 py-2 text-xs font-semibold text-[#F6EFE6] transition hover:border-[#E06A2B] hover:bg-[#251A14]"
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
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#E06A2B] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#140D09] transition hover:bg-[#F08C4B]"
            >
              Reservar
            </button>
          </div>
        </div>
      </header>

      {/* HERO 60 fps leve — Mobile e Desktop com fotos reais em alta nitidez */}
      <section
        id="topo"
        className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 75% 25%, rgba(224,106,43,0.18) 0%, rgba(15,12,10,0) 68%)",
        }}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Copy + CTAs */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E06A2B]/40 bg-[#1A130F] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F08C4B]">
                <Flame className="h-3.5 w-3.5" />
                <span>Ter a Dom · 18h30 às 23h30 · Beira Rio</span>
              </div>

              <h1 className="mt-5 font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.92] tracking-[0.02em] text-[#F6EFE6]">
                FOGO VIVO,
                <br />
                <span className="text-[#E06A2B]">CORTES NOBRES.</span>
              </h1>

              <p className="mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-[#F6EFE6]/72">
                Parrilla argentina na lenha frutífera, maturação precisa e cozinha
                autoral no endereço mais acolhedor da Av. Beira Rio em Imperatriz.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MetalButton
                  variant="bronze"
                  onClick={() => scrollToId("reserva")}
                  className="px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em]"
                >
                  Reservar Mesa
                </MetalButton>

                <LiquidButton
                  onClick={() => scrollToId("cardapio")}
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F6EFE6]"
                >
                  Ver Cardápio
                </LiquidButton>
              </div>
            </div>

            {/* Palco fotográfico interativo dos pratos reais */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#F6EFE6]/12 bg-[#17120F] shadow-[0_28px_70px_rgba(0,0,0,0.7)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={heroDish.id}
                      src={heroDish.img}
                      alt={heroDish.name}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0C0A] via-[#0F0C0A]/25 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-[#E06A2B]/40 bg-[#0F0C0A]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F08C4B] backdrop-blur-md">
                    {heroDish.tag}
                  </span>
                </div>

                {/* Card de preço + Comanda */}
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F6EFE6]">
                        {heroDish.name}
                      </h2>
                      <p className="mt-1 text-lg font-bold text-[#F08C4B]">
                        {formatBRL(heroDish.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToComanda(heroDish)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E06A2B] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#140D09] transition hover:bg-[#F08C4B]"
                    >
                      <Plus className="h-4 w-4" />
                      <span>+ Comanda</span>
                    </button>
                  </div>

                  {/* Miniaturas dos 5 clássicos */}
                  <div className="mt-5 grid grid-cols-5 gap-2">
                    {featuredDishes.map((dish, idx) => {
                      const active = idx === heroIdx;
                      return (
                        <button
                          key={dish.id}
                          type="button"
                          onClick={() => setHeroIdx(idx)}
                          className={`group relative overflow-hidden rounded-xl border transition ${
                            active
                              ? "border-[#E06A2B] ring-2 ring-[#E06A2B]/35"
                              : "border-[#F6EFE6]/12 opacity-65 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={dish.img}
                            alt={dish.shortName}
                            className="aspect-square w-full object-cover"
                          />
                          <span className="absolute inset-x-0 bottom-0 bg-[#0F0C0A]/80 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#F6EFE6]">
                            {dish.shortName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OS CLÁSSICOS DA CASA (#classicos) */}
      <section
        id="classicos"
        className="relative overflow-hidden border-t border-[#F6EFE6]/10 bg-[#14100D] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-10 flex justify-center overflow-hidden"
        >
          <span className="font-display text-[22vw] leading-none text-[#F6EFE6]/[0.03] uppercase">
            {spotDish.shortName}
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E06A2B]">
                Seleção da Parrilla
              </p>
              <h2 className="mt-2 font-display text-5xl sm:text-6xl tracking-[0.03em] text-[#F6EFE6]">
                OS CLÁSSICOS DA CASA
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-bold tracking-[0.2em] text-[#F6EFE6]/60">
                0{spotIdx + 1} / 0{featuredDishes.length}
              </span>
              <button
                type="button"
                aria-label="Prato anterior"
                onClick={() =>
                  setSpotIdx((p) => (p - 1 + featuredDishes.length) % featuredDishes.length)
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F6EFE6]/15 bg-[#1B1512] text-[#F6EFE6] transition hover:border-[#E06A2B]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Próximo prato"
                onClick={() => setSpotIdx((p) => (p + 1) % featuredDishes.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F6EFE6]/15 bg-[#1B1512] text-[#F6EFE6] transition hover:border-[#E06A2B]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center rounded-3xl border border-[#F6EFE6]/10 bg-[#0F0C0A]/90 p-5 sm:p-8">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[4/3] bg-[#1B1512]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={spotDish.id}
                  src={spotDish.img}
                  alt={spotDish.name}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-[#E06A2B]/35 bg-[#E06A2B]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F08C4B]">
                {spotDish.tag}
              </span>
              <h3 className="mt-4 font-display text-4xl sm:text-5xl tracking-[0.03em] text-[#F6EFE6]">
                {spotDish.name}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F6EFE6]/72">
                {spotDish.desc}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F6EFE6]/10 pt-6">
                <strong className="font-serif text-3xl text-[#F08C4B]">
                  {formatBRL(spotDish.price)}
                </strong>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => addToComanda(spotDish)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#E06A2B] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#140D09] transition hover:bg-[#F08C4B]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Adicionar</span>
                  </button>
                  <a
                    href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                      `Olá Karuã Brasa! Quero pedir: ${spotDish.name} (${formatBRL(spotDish.price)}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#F6EFE6]/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6EFE6] transition hover:border-[#E06A2B]"
                  >
                    <span>Pedir agora</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CARDÁPIO COMPLETO FILTRÁVEL (#cardapio) */}
      <section
        id="cardapio"
        className="border-t border-[#F6EFE6]/10 bg-[#0F0C0A] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E06A2B]">
                Cozinha de Fogo
              </p>
              <h2 className="mt-2 font-display text-5xl sm:text-6xl tracking-[0.03em] text-[#F6EFE6]">
                CARDÁPIO COMPLETO
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition ${
                      active
                        ? "bg-[#E06A2B] text-[#140D09]"
                        : "border border-[#F6EFE6]/15 bg-[#181310] text-[#F6EFE6]/70 hover:border-[#E06A2B]/50 hover:text-[#F6EFE6]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish) => (
              <article
                key={dish.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#F6EFE6]/10 bg-[#16110E] transition hover:border-[#E06A2B]/45"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#1D1612]">
                  <img
                    src={dish.img}
                    alt={dish.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#0F0C0A]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F08C4B] backdrop-blur-sm">
                    {dish.cat}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#F6EFE6]">
                      {dish.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#F6EFE6]/65">
                      {dish.desc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F6EFE6]/10 pt-4">
                    <span className="text-lg font-bold text-[#F08C4B]">
                      {formatBRL(dish.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToComanda(dish)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E06A2B]/55 bg-[#E06A2B]/12 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F08C4B] transition hover:bg-[#E06A2B] hover:text-[#140D09]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Comanda</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ANATOMIA DA BRASA (#brasa) com #19 AnimatedStateIcons */}
      <section
        id="brasa"
        className="border-t border-[#F6EFE6]/10 bg-[#14100D] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 overflow-hidden rounded-3xl border border-[#E06A2B]/25 bg-[#0F0C0A] aspect-[4/3]">
              <img
                src="/assets/img/anatomia-brasa.jpg"
                alt="Anatomia da Brasa no Karuã Brasa"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E06A2B]">
                Ritual do Fogo
              </p>
              <h2 className="mt-2 font-display text-5xl sm:text-6xl tracking-[0.03em] text-[#F6EFE6]">
                ANATOMIA DA BRASA
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F6EFE6]/72">
                Cada corte passa por três etapas rigorosas antes de chegar à mesa:
                selagem rápida na brasa viva, calor indireto na lenha frutífera e
                descanso térmico para manter toda a suculência.
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-[#F6EFE6]/10 bg-[#0F0C0A] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E06A2B]/15 text-[#E06A2B]">
                    <Thermometer className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#F6EFE6]">
                      380°C na Grelha Argentina
                    </h3>
                    <p className="mt-1 text-xs text-[#F6EFE6]/62">
                      Selagem instantânea que forma crosta caramelizada preservando o interior rosado.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#F6EFE6]/10 bg-[#0F0C0A] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E06A2B]/15 text-[#E06A2B]">
                    <SuccessIcon size={24} color="#E06A2B" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#F6EFE6]">
                      Lenha Frutífera &amp; Descanso Térmico
                    </h3>
                    <p className="mt-1 text-xs text-[#F6EFE6]/62">
                      Defumação sutil e corte no momento exato de servir, acompanhado de flor de sal.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESERVA DE MESA & LOCALIZAÇÃO (#reserva) */}
      <section
        id="reserva"
        className="border-t border-[#F6EFE6]/10 bg-[#0F0C0A] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Formulário de reserva */}
            <div className="lg:col-span-6 rounded-3xl border border-[#E06A2B]/25 bg-[#16110E] p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E06A2B]">
                Reserva Direta
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl tracking-[0.03em] text-[#F6EFE6]">
                RESERVE SUA MESA
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#F6EFE6]/65">
                Confirmação rápida pelo WhatsApp da casa. Terça a domingo, das 18h30 às 23h30.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F08C4B] mb-1.5">
                    Seu nome
                  </label>
                  <input
                    type="text"
                    value={resName}
                    onChange={(e) => setResName(e.target.value)}
                    placeholder="Ex.: Mariana Souza"
                    className="w-full rounded-xl border border-[#F6EFE6]/15 bg-[#0F0C0A] px-4 py-3 text-sm text-[#F6EFE6] placeholder:text-[#F6EFE6]/35 focus:border-[#E06A2B] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F08C4B] mb-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      Data
                    </label>
                    <input
                      type="date"
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      className="w-full rounded-xl border border-[#F6EFE6]/15 bg-[#0F0C0A] px-4 py-3 text-sm text-[#F6EFE6] focus:border-[#E06A2B] focus:outline-none [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F08C4B] mb-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      Horário
                    </label>
                    <select
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      className="w-full rounded-xl border border-[#F6EFE6]/15 bg-[#0F0C0A] px-4 py-3 text-sm text-[#F6EFE6] focus:border-[#E06A2B] focus:outline-none"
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
                  <div>
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F08C4B] mb-1.5">
                      <Users className="h-3.5 w-3.5" />
                      Pessoas
                    </label>
                    <select
                      value={resGuests}
                      onChange={(e) => setResGuests(e.target.value)}
                      className="w-full rounded-xl border border-[#F6EFE6]/15 bg-[#0F0C0A] px-4 py-3 text-sm text-[#F6EFE6] focus:border-[#E06A2B] focus:outline-none"
                    >
                      {["2 pessoas", "4 pessoas", "6 pessoas", "8+ pessoas (mesa grupo)"].map(
                        (g) => (
                          <option key={g} value={g} className="bg-[#0F0C0A]">
                            {g}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F08C4B] mb-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      Ambiente
                    </label>
                    <select
                      value={resArea}
                      onChange={(e) => setResArea(e.target.value)}
                      className="w-full rounded-xl border border-[#F6EFE6]/15 bg-[#0F0C0A] px-4 py-3 text-sm text-[#F6EFE6] focus:border-[#E06A2B] focus:outline-none"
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

                <div className="pt-2">
                  <MetalButton
                    variant="bronze"
                    onClick={handleSendReserva}
                    className="w-full justify-center py-3.5 text-xs font-bold uppercase tracking-[0.18em]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <SendIcon size={20} color="currentColor" />
                      Confirmar Reserva no WhatsApp
                    </span>
                  </MetalButton>
                </div>
              </div>
            </div>

            {/* Mapa real + endereço */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <div className="overflow-hidden rounded-3xl border border-[#F6EFE6]/12 bg-[#16110E] flex-1 min-h-[320px]">
                <iframe
                  title="Mapa Karuã Brasa em Imperatriz - MA"
                  src="https://maps.google.com/maps?q=Av.%20Beira%20Rio,%201420,%20Centro,%20Imperatriz,%20MA&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[320px] w-full border-0"
                />
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-[#F6EFE6]/12 bg-[#16110E] p-5 sm:flex-row sm:items-center sm:justify-between">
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

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#F6EFE6]/15 bg-[#0F0C0A] px-3.5 py-2 text-xs font-semibold text-[#F6EFE6] hover:border-[#E06A2B]"
                  >
                    <CopiedIcon size={18} color="#E06A2B" />
                    <span>Copiar</span>
                  </button>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Av.+Beira+Rio,+1420,+Centro,+Imperatriz+MA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#E06A2B] px-3.5 py-2 text-xs font-bold text-[#140D09] hover:bg-[#F08C4B]"
                  >
                    <span>Maps</span>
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

      {/* #17 LiquidMorphFloatingMenu — 100% original do 21st.dev */}
      <FloatingMenu items={floatingItems} menuLabel="Menu" />

      {/* Drawer lateral: Sua Comanda */}
      <AnimatePresence>
        {comandaOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setComandaOpen(false)}
              className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[95] flex w-full max-w-md flex-col border-l border-[#E06A2B]/25 bg-[#120E0C] text-[#F6EFE6] shadow-2xl"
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
                    <Flame className="h-10 w-10 text-[#E06A2B]/50" />
                    <p className="mt-4 text-sm font-medium text-[#F6EFE6]/80">
                      Sua comanda ainda está vazia.
                    </p>
                    <p className="mt-1 text-xs text-[#F6EFE6]/50">
                      Escolha cortes e pratos no cardápio para montar seu pedido.
                    </p>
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
                              className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#F6EFE6]/15 bg-[#0F0C0A]"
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
                        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F08C4B] mb-1.5">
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
                        <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F08C4B] mb-1.5">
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

                <MetalButton
                  variant="bronze"
                  disabled={cart.length === 0}
                  onClick={handleSendComanda}
                  className="w-full justify-center py-3.5 text-xs font-bold uppercase tracking-[0.16em] disabled:opacity-40"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Enviar Comanda no WhatsApp
                  </span>
                </MetalButton>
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
            className="fixed top-20 left-1/2 z-[100] -translate-x-1/2 rounded-full border border-[#E06A2B]/60 bg-[#16110E]/95 px-5 py-2.5 text-xs font-semibold text-[#F6EFE6] shadow-2xl backdrop-blur-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
