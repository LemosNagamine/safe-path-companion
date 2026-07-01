# Frida 🌸

> Um app pra caminhar sem medo. Feito de mulher pra mulher.

Rota real (a pé ou de carro), mapa customizado, modo Uber que avisa seus contatos, e um modo proteção que **liga pra polícia se você não responder em 5 minutos**. Simples assim.

---

## Antes de rodar

Você vai precisar de UM desses (Bun é bem mais rápido, recomendo):

- **Bun 1.1+** → https://bun.sh
- ou **Node 20+** → https://nodejs.org

E um editor decente. Aqui a gente usa VSCode: https://code.visualstudio.com

Extensões que ajudam MUITO:
- ESLint
- Prettier
- Tailwind CSS IntelliSense

---

## Bora rodar

Abre a pasta no editor:
```bash
code .
```

Instala tudo (escolhe um):
```bash
bun install
# ou, se odeia velocidade:
npm install
```

Sobe o dev:
```bash
bun run dev
```

Abre no navegador → **http://localhost:8080**

Pronto, tá no ar. 🚀

Pra buildar de verdade:
```bash
bun run build
bun run preview
```

---

## O que tem dentro

```
src/
├── routes/          ← as páginas (TanStack Router faz a mágica)
│   ├── __root.tsx       shell da aplicação
│   ├── index.tsx        home
│   ├── mapa.tsx         onde a coisa acontece
│   ├── comentarios.tsx  relatos da comunidade
│   ├── perfil.tsx       contatos de emergência
│   ├── como-funciona.tsx
│   └── sobre.tsx
├── components/
│   ├── StreetMap.tsx    MapLibre + rota OSRM
│   ├── AlertOverlay.tsx modo proteção + check-in
│   └── SiteHeader.tsx
├── lib/
│   ├── routing.ts       chamadas OSRM / Nominatim / Overpass
│   └── safety-store.ts  store em memória (sem backend)
└── styles.css           Tailwind v4 + tokens
```

---

## Quando der ruim

**"Failed to resolve import" / "Cannot find module"**
Provavelmente o `node_modules` foi dormir. Acorda ele:
```bash
rm -rf node_modules bun.lockb package-lock.json
bun install
```

**"Porta 8080 ocupada"**
Alguma coisa já tá lá. Muda a porta:
```bash
bun run dev -- --port 3000
```

**Mapa em branco / "Falha ao buscar rota"**
OSRM e Nominatim são públicos e às vezes engasgam com rate-limit. Espera uns segundos e tenta de novo.

**Vibração não funciona**
`navigator.vibrate` só existe em celular (Android/Chrome). No desktop nada vibra mesmo, é normal.

**O Uber não abriu SMS**
Só funciona em celular, o navegador do desktop ignora `sms:`. Testa no seu Android.

---

## Detalhes técnicos rápidos

- **Sem backend.** Contatos e comentários vivem em memória — recarregou, sumiu. É de propósito (protótipo).
- **APIs públicas:**
  - OSRM → cálculo de rota a pé
  - Nominatim → geocodificação (endereço → coordenadas)
  - Overpass → contexto do mapa
- **Stack:** TanStack Start + React 19 + Vite 7 + Tailwind v4 + MapLibre GL

---

Feito com carinho, café e um pouquinho de raiva. 💜
