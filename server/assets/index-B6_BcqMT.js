import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { Sparkles, ArrowRight, Shield, MapPin, Bell, Users, Heart } from "lucide-react";
const features = [{
  icon: MapPin,
  title: "Rotas inteligentes",
  desc: "Calculamos o caminho mais seguro evitando áreas escuras e isoladas."
}, {
  icon: Bell,
  title: "Modo proteção",
  desc: "Cronômetro automático no trajeto e check-in obrigatório ao chegar."
}, {
  icon: Shield,
  title: "Emergência ativa",
  desc: "Se você não responder em 5 min, ligamos para a polícia e delegacia."
}, {
  icon: Users,
  title: "Comunidade",
  desc: "Comentários reais de outras mulheres sobre cada rua e bairro."
}];
function HomePage() {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("section", { className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-hero pointer-events-none" }),
      /* @__PURE__ */ jsx("div", { className: "absolute -top-32 -right-20 h-80 w-80 rounded-full bg-rose-soft/40 blur-3xl pointer-events-none" }),
      /* @__PURE__ */ jsx("div", { className: "absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-primary/15 blur-3xl pointer-events-none" }),
      /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-4 md:px-6 py-16 md:py-28 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded-full bg-card/80 backdrop-blur border border-primary/15 px-4 py-1.5 text-xs font-medium text-primary", children: [
            /* @__PURE__ */ jsx(Sparkles, { className: "h-3.5 w-3.5" }),
            " Feito por mulheres, para mulheres"
          ] }),
          /* @__PURE__ */ jsxs("h1", { className: "mt-5 font-display text-5xl md:text-7xl leading-[0.95] text-plum", children: [
            "Caminhe",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("span", { className: "italic text-primary", children: "com confiança." })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-6 text-lg text-foreground/75 max-w-xl leading-relaxed", children: "Frida detecta áreas isoladas, calcula sua rota mais segura e fica de olho no seu trajeto. Se algo der errado, agimos por você." }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxs(Link, { to: "/mapa", className: "inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.03] transition-transform", children: [
              "Iniciar trajeto seguro ",
              /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
            ] }),
            /* @__PURE__ */ jsx(Link, { to: "/como-funciona", className: "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/60 backdrop-blur px-7 py-3.5 text-sm font-semibold text-plum hover:bg-card transition-colors", children: "Como funciona" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-10 flex items-center gap-6 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsx("div", { className: "flex -space-x-2", children: ["#f5c2c7", "#e8a4b3", "#d68a9c", "#c47086"].map((c, i) => /* @__PURE__ */ jsx("div", { className: "h-8 w-8 rounded-full border-2 border-background", style: {
              background: c
            } }, i)) }),
            /* @__PURE__ */ jsxs("p", { children: [
              "Mais de ",
              /* @__PURE__ */ jsx("span", { className: "font-semibold text-foreground", children: "12.4k mulheres" }),
              " caminhando juntas hoje"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative mx-auto w-full max-w-sm", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute -inset-6 bg-gradient-primary opacity-20 blur-3xl rounded-full" }),
          /* @__PURE__ */ jsx("div", { className: "relative aspect-[9/19] rounded-[3rem] bg-plum p-3 shadow-glow", children: /* @__PURE__ */ jsxs("div", { className: "h-full w-full rounded-[2.5rem] bg-cream overflow-hidden relative", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute top-0 inset-x-0 h-6 flex justify-center", children: /* @__PURE__ */ jsx("div", { className: "mt-2 h-5 w-24 rounded-full bg-plum" }) }),
            /* @__PURE__ */ jsxs("div", { className: "pt-12 px-5 h-full flex flex-col", children: [
              /* @__PURE__ */ jsx("p", { className: "text-[10px] uppercase tracking-widest text-primary font-semibold", children: "Modo proteção" }),
              /* @__PURE__ */ jsx("h3", { className: "font-display text-xl text-plum mt-1", children: "A caminho de casa" }),
              /* @__PURE__ */ jsxs("div", { className: "mt-3 rounded-2xl bg-blush p-3", children: [
                /* @__PURE__ */ jsx("p", { className: "text-[10px] text-muted-foreground", children: "Tempo restante" }),
                /* @__PURE__ */ jsx("p", { className: "font-display text-3xl text-foreground tabular-nums", children: "08:42" }),
                /* @__PURE__ */ jsx("div", { className: "mt-2 h-1.5 rounded-full bg-card overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "h-full w-2/3 bg-gradient-primary rounded-full" }) })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "mt-3 flex-1 rounded-2xl bg-gradient-warm p-3 relative overflow-hidden", children: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 200 240", className: "absolute inset-0 w-full h-full", children: [
                /* @__PURE__ */ jsx("path", { d: "M 20 220 Q 60 180 100 150 T 180 30", fill: "none", stroke: "oklch(0.62 0.2 5)", strokeWidth: "4", strokeLinecap: "round", strokeDasharray: "6 6" }),
                /* @__PURE__ */ jsx("circle", { cx: "20", cy: "220", r: "6", fill: "oklch(0.7 0.12 160)" }),
                /* @__PURE__ */ jsx("circle", { cx: "180", cy: "30", r: "6", fill: "oklch(0.6 0.22 5)" }),
                /* @__PURE__ */ jsx("circle", { cx: "100", cy: "150", r: "10", fill: "white", stroke: "oklch(0.62 0.18 5)", strokeWidth: "3" })
              ] }) }),
              /* @__PURE__ */ jsxs("div", { className: "mt-3 mb-3 flex items-center gap-2 rounded-2xl bg-card border border-border p-2.5", children: [
                /* @__PURE__ */ jsx("div", { className: "h-7 w-7 rounded-full bg-safe flex items-center justify-center", children: /* @__PURE__ */ jsx(Shield, { className: "h-3.5 w-3.5 text-white" }) }),
                /* @__PURE__ */ jsx("p", { className: "text-[11px] font-medium text-foreground leading-tight", children: "Rota evitando 2 zonas perigosas" })
              ] })
            ] })
          ] }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-4 md:px-6 py-20", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center max-w-2xl mx-auto", children: [
        /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-primary", children: "Como te protegemos" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-3 font-display text-4xl md:text-5xl text-plum", children: "Cada passo, acompanhado." }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-foreground/70", children: "Quatro camadas de proteção que se ativam automaticamente sempre que você precisa." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5", children: features.map((f) => /* @__PURE__ */ jsxs("div", { className: "group relative rounded-3xl bg-card border border-border/60 p-6 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all", children: [
        /* @__PURE__ */ jsx("div", { className: "h-12 w-12 rounded-2xl bg-gradient-warm flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ jsx(f.icon, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsx("h3", { className: "font-display text-xl text-plum", children: f.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-foreground/70 leading-relaxed", children: f.desc })
      ] }, f.title)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-4 md:px-6 pb-20", children: /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden rounded-[2.5rem] bg-gradient-primary p-10 md:p-16 text-center shadow-glow", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-20 pointer-events-none", style: {
        backgroundImage: "radial-gradient(circle at 20% 30%, white 0px, transparent 50%), radial-gradient(circle at 80% 70%, white 0px, transparent 50%)"
      } }),
      /* @__PURE__ */ jsx(Heart, { className: "h-10 w-10 text-primary-foreground mx-auto" }),
      /* @__PURE__ */ jsx("h2", { className: "mt-4 font-display text-4xl md:text-5xl text-primary-foreground", children: "Você não está sozinha." }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-primary-foreground/85 max-w-xl mx-auto", children: "Junte-se a uma comunidade que cuida umas das outras. Comente sobre as ruas, ajude outras mulheres e caminhe protegida." }),
      /* @__PURE__ */ jsxs(Link, { to: "/mapa", className: "mt-8 inline-flex items-center gap-2 rounded-full bg-card px-8 py-4 text-sm font-semibold text-primary shadow-soft hover:scale-105 transition-transform", children: [
        "Começar agora ",
        /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
      ] })
    ] }) })
  ] });
}
export {
  HomePage as component
};
