import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { MapPin, Shield, Vibrate, PhoneCall, Check, ArrowRight } from "lucide-react";
const steps = [{
  n: "01",
  icon: MapPin,
  title: "Defina seu trajeto",
  desc: "Digite onde você está e para onde vai. Buscamos a melhor rota a pé, evitando zonas marcadas como perigosas pela comunidade."
}, {
  n: "02",
  icon: Shield,
  title: "Ative o modo proteção",
  desc: "Confirmamos um tempo estimado de chegada com base na rota real e iniciamos o cronômetro do seu trajeto."
}, {
  n: "03",
  icon: Vibrate,
  title: "Check-in ao chegar",
  desc: "Quando o tempo acabar, seu celular vibra e abrimos uma janela de 5 minutos para você confirmar que chegou bem."
}, {
  n: "04",
  icon: PhoneCall,
  title: "Emergência automática",
  desc: "Se não obtivermos resposta no prazo, abrimos o discador para 190 (PM) e 180 (Delegacia da Mulher) imediatamente."
}];
function HowItWorksPage() {
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-4 md:px-6 py-12 md:py-20", children: [
    /* @__PURE__ */ jsxs("header", { className: "text-center max-w-2xl mx-auto", children: [
      /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-primary", children: "Como funciona" }),
      /* @__PURE__ */ jsxs("h1", { className: "mt-3 font-display text-4xl md:text-6xl text-plum", children: [
        "Quatro passos",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("span", { className: "italic text-primary", children: "até em casa." })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-5 text-foreground/70", children: "Uma camada invisível de cuidado que age automaticamente." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-12 md:mt-16 space-y-5 md:space-y-6", children: steps.map((s) => /* @__PURE__ */ jsxs("div", { className: "relative rounded-3xl bg-card border border-border/60 p-5 sm:p-6 md:p-8 shadow-card overflow-hidden", children: [
      /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "pointer-events-none absolute -top-4 -right-2 sm:top-2 sm:right-4 font-display text-7xl sm:text-8xl text-primary/10 leading-none select-none", children: s.n }),
      /* @__PURE__ */ jsxs("div", { className: "relative flex items-start gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-2xl bg-gradient-warm flex items-center justify-center text-primary shadow-soft", children: /* @__PURE__ */ jsx(s.icon, { className: "h-5 w-5 sm:h-6 sm:w-6" }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxs("span", { className: "text-xs font-semibold tracking-widest text-primary", children: [
            "PASSO ",
            s.n
          ] }),
          /* @__PURE__ */ jsx("h2", { className: "mt-1 font-display text-xl sm:text-2xl text-plum", children: s.title }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm sm:text-base text-foreground/75 leading-relaxed", children: s.desc })
        ] })
      ] })
    ] }, s.n)) }),
    /* @__PURE__ */ jsxs("section", { className: "mt-20 rounded-[2.5rem] bg-gradient-warm p-8 md:p-12", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl text-plum text-center", children: "O que prometemos a você" }),
      /* @__PURE__ */ jsx("ul", { className: "mt-8 grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto", children: ["Suas rotas e relatos ficam privados.", "Funciona mesmo com sinal fraco — apenas a rota inicial precisa de internet.", "O check-in pode ser feito com um único toque.", "A emergência só é acionada após 5 minutos sem resposta."].map((p) => /* @__PURE__ */ jsxs("li", { className: "flex gap-3 items-start rounded-2xl bg-card/70 backdrop-blur p-4", children: [
        /* @__PURE__ */ jsx("div", { className: "h-6 w-6 rounded-full bg-safe flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(Check, { className: "h-3.5 w-3.5 text-white" }) }),
        /* @__PURE__ */ jsx("span", { className: "text-sm text-foreground/85", children: p })
      ] }, p)) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-16 text-center", children: /* @__PURE__ */ jsxs(Link, { to: "/mapa", className: "inline-flex items-center gap-2 rounded-full bg-gradient-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.03] transition-transform", children: [
      "Experimentar agora ",
      /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
    ] }) })
  ] });
}
export {
  HowItWorksPage as component
};
