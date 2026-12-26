import { ArrowUp, Clock, Flame, Instagram, Mail, MapPin, Phone } from "lucide-react";

export function KaruaFooter({ onOpenComanda }: { onOpenComanda: () => void }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#E06A2B]/25 bg-[#0B0806] text-[#F6EFE6]">
      {/* Brilho quente discreto de brasa no topo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(224,106,43,0.14) 0%, rgba(11,8,6,0) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-16 pb-28 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-[#F6EFE6]/10">
          {/* Marca */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/img/logo-karua-v2.png"
                alt="Karuã Brasa"
                className="h-12 w-12 object-contain"
              />
              <div>
                <p className="font-display text-3xl tracking-[0.08em] text-[#F6EFE6] leading-none">
                  KARUÃ BRASA
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#E06A2B]">
                  Cozinha de Fogo &amp; Parrilla
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F6EFE6]/68">
              Cortes nobres selados em lenha frutífera na beira do Rio Tocantins.
              Fogo lento, ponto exato e cozinha autoral em Imperatriz – MA.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenComanda}
                className="inline-flex items-center gap-2 rounded-lg bg-[#E06A2B] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#140D09] transition hover:bg-[#F08C4B]"
              >
                <Flame className="h-3.5 w-3.5" />
                <span>Abrir Sua Comanda</span>
              </button>
              <a
                href="https://www.instagram.com/karuabrasa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F6EFE6]/15 bg-[#16110E] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6EFE6]/85 transition hover:border-[#E06A2B]/60"
              >
                <Instagram className="h-3.5 w-3.5 text-[#E06A2B]" />
                <span>@karuabrasa</span>
              </a>
            </div>
          </div>

          {/* Horários & Endereço */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E06A2B]">
              Casa &amp; Horários
            </p>
            <div className="flex items-start gap-2.5 text-sm text-[#F6EFE6]/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E06A2B]" />
              <div>
                <p>Av. Beira Rio, 1420 · Centro</p>
                <p className="text-xs text-[#F6EFE6]/55">Imperatriz – MA · CEP 65900-440</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#F6EFE6]/80">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E06A2B]" />
              <div>
                <p>Terça a Domingo · 18h30 às 23h30</p>
                <p className="text-xs text-[#F6EFE6]/55">Parrilla acesa a partir das 18h</p>
              </div>
            </div>
          </div>

          {/* Contato direto */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E06A2B]">
              Reservas &amp; Pedidos
            </p>
            <a
              href="https://wa.me/5599984731371?text=Ol%C3%A1!%20Gostaria%20de%20reservar%20uma%20mesa%20no%20Karu%C3%A3%20Brasa."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-[#F6EFE6]/85 hover:text-[#F08C4B] transition"
            >
              <Phone className="h-4 w-4 text-[#E06A2B]" />
              <span>(99) 98473-1371</span>
            </a>
            <a
              href="mailto:reservas@karuabrasa.com.br"
              className="flex items-center gap-2.5 text-sm text-[#F6EFE6]/75 hover:text-[#F08C4B] transition"
            >
              <Mail className="h-4 w-4 text-[#E06A2B]" />
              <span>reservas@karuabrasa.com.br</span>
            </a>
          </div>
        </div>

        {/* Rodapé final (com pb-28 acima para o menu flutuante #17 nunca sobrepor) */}
        <div className="mt-7 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#F6EFE6]/45 text-center sm:text-left">
            © 2026 Karuã Brasa · Imperatriz · Maranhão · Brasil
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6EFE6]/70 hover:text-[#E06A2B] transition"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
