import { jsxs, jsx } from "react/jsx-runtime";
import { useLocation, Link, createRootRoute, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter, useRouter } from "@tanstack/react-router";
import { Shield, Map, MessageCircle, User, BookOpen, Info } from "lucide-react";
const appCss = "/assets/styles-B6WjGHOf.css";
const links = [
  { to: "/", label: "Início", icon: Shield },
  { to: "/mapa", label: "Mapa", icon: Map },
  { to: "/comentarios", label: "Comentários", icon: MessageCircle },
  { to: "/perfil", label: "Perfil", icon: User },
  { to: "/como-funciona", label: "Como funciona", icon: BookOpen },
  { to: "/sobre", label: "Sobre", icon: Info }
];
function SiteHeader() {
  const { pathname } = useLocation();
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl", children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2 group", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-primary rounded-full blur-md opacity-50 group-hover:opacity-80 transition-opacity" }),
          /* @__PURE__ */ jsx("div", { className: "relative h-9 w-9 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow", children: /* @__PURE__ */ jsx(Shield, { className: "h-4.5 w-4.5 text-primary-foreground", strokeWidth: 2.5 }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col leading-none", children: [
          /* @__PURE__ */ jsx("span", { className: "font-display text-lg text-plum", children: "Frida" }),
          /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "caminhe segura" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "hidden md:flex items-center gap-1", children: links.map(({ to, label, icon: Icon }) => {
        const a = pathname === to || to !== "/" && pathname.startsWith(to);
        return /* @__PURE__ */ jsxs(Link, { to, className: `flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${a ? "bg-primary text-primary-foreground shadow-soft" : "text-foreground/70 hover:bg-blush hover:text-foreground"}`, children: [
          /* @__PURE__ */ jsx(Icon, { className: "h-3.5 w-3.5" }),
          label
        ] }, to);
      }) }),
      /* @__PURE__ */ jsx(Link, { to: "/mapa", className: "hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.03] transition-transform", children: "Iniciar trajeto" })
    ] }),
    /* @__PURE__ */ jsx("nav", { className: "md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-border/60 bg-background/95 backdrop-blur-xl", children: /* @__PURE__ */ jsx("div", { className: "flex justify-around px-2 py-2", children: links.slice(0, 5).map(({ to, label, icon: Icon }) => {
      const a = pathname === to || to !== "/" && pathname.startsWith(to);
      return /* @__PURE__ */ jsxs(Link, { to, className: `flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] transition-colors ${a ? "text-primary" : "text-muted-foreground"}`, children: [
        /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5", strokeWidth: a ? 2.4 : 1.8 }),
        /* @__PURE__ */ jsx("span", { className: "font-medium", children: label })
      ] }, to);
    }) }) })
  ] });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "font-display text-7xl text-plum", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 font-display text-2xl text-foreground", children: "Caminho não encontrado" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Esta página não existe. Vamos te levar de volta com segurança." }),
    /* @__PURE__ */ jsx("a", { href: "/", className: "mt-6 inline-flex items-center justify-center rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow", children: "Voltar para o início" })
  ] }) });
}
const Route$6 = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Frida — caminhe segura" },
      { name: "description", content: "Plataforma de segurança para mulheres com rotas inteligentes, alertas em zonas perigosas e check-in obrigatório." },
      { name: "theme-color", content: "#e8b8c4" },
      { property: "og:title", content: "Frida — caminhe segura" },
      { property: "og:description", content: "Caminhe com confiança: rotas seguras, alertas e comunidade." },
      { property: "og:type", content: "website" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "pt-BR", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col pb-20 md:pb-0", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsx(Outlet, {}) })
  ] });
}
const $$splitComponentImporter$5 = () => import("./sobre-DoaznFRj.js");
const Route$5 = createFileRoute("/sobre")({
  head: () => ({
    meta: [{
      title: "Sobre o Frida"
    }, {
      name: "description",
      content: "Conheça a história e os valores por trás da plataforma."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./perfil-CY839nSl.js");
const Route$4 = createFileRoute("/perfil")({
  head: () => ({
    meta: [{
      title: "Meu perfil — Frida"
    }, {
      name: "description",
      content: "Configure seus contatos de emergência e preferências de proteção."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./mapa-L0JV36Kq.js");
const Route$3 = createFileRoute("/mapa")({
  head: () => ({
    meta: [{
      title: "Mapa interativo — Frida"
    }, {
      name: "description",
      content: "Calcule a rota mais segura e ative o modo proteção durante o trajeto."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./como-funciona-BzfDsDeX.js");
const Route$2 = createFileRoute("/como-funciona")({
  head: () => ({
    meta: [{
      title: "Como funciona — Frida"
    }, {
      name: "description",
      content: "Entenda passo a passo como o Frida te protege durante o trajeto."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./comentarios-QJZ8efYT.js");
const Route$1 = createFileRoute("/comentarios")({
  head: () => ({
    meta: [{
      title: "Comentários da comunidade — Frida"
    }, {
      name: "description",
      content: "Leia e compartilhe relatos sobre a segurança das ruas."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-B6_BcqMT.js");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Frida — caminhe segura"
    }, {
      name: "description",
      content: "Aplicativo de segurança para mulheres com rotas inteligentes, modo de proteção e check-in automático."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const SobreRoute = Route$5.update({
  id: "/sobre",
  path: "/sobre",
  getParentRoute: () => Route$6
});
const PerfilRoute = Route$4.update({
  id: "/perfil",
  path: "/perfil",
  getParentRoute: () => Route$6
});
const MapaRoute = Route$3.update({
  id: "/mapa",
  path: "/mapa",
  getParentRoute: () => Route$6
});
const ComoFuncionaRoute = Route$2.update({
  id: "/como-funciona",
  path: "/como-funciona",
  getParentRoute: () => Route$6
});
const ComentariosRoute = Route$1.update({
  id: "/comentarios",
  path: "/comentarios",
  getParentRoute: () => Route$6
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$6
});
const rootRouteChildren = {
  IndexRoute,
  ComentariosRoute,
  ComoFuncionaRoute,
  MapaRoute,
  PerfilRoute,
  SobreRoute
};
const routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
function DefaultErrorComponent({ error, reset }) {
  const r = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("div", { className: "mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10", children: /* @__PURE__ */ jsx("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-8 w-8 text-destructive", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2, children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" }) }) }),
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight text-foreground", children: "Algo deu errado" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Um erro inesperado aconteceu. Tente novamente." }),
    false,
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center justify-center gap-3", children: [
      /* @__PURE__ */ jsx("button", { onClick: () => {
        r.invalidate();
        reset();
      }, className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90", children: "Tentar de novo" }),
      /* @__PURE__ */ jsx("a", { href: "/", className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent", children: "Voltar ao início" })
    ] })
  ] }) });
}
const getRouter = () => createRouter({
  routeTree,
  context: {},
  scrollRestoration: true,
  defaultPreloadStaleTime: 0,
  defaultErrorComponent: DefaultErrorComponent
});
export {
  getRouter
};
