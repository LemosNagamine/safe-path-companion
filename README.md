# Frida — Rodando localmente no VSCode

App de segurança para mulheres com mapa customizado, rotas reais (OSRM) e modo de alerta.

## Pré-requisitos

- **Node.js 20+**: https://nodejs.org
- ou **Bun 1.1+**: https://bun.sh
- **VSCode**: https://code.visualstudio.com

### Extensões recomendadas
- ESLint (dbaeumer.vscode-eslint)
- Prettier (esbenp.prettier-vscode)
- Tailwind CSS IntelliSense (bradlc.vscode-tailwindcss)

---

## Passo a passo

### 1. Abrir o projeto
```bash
code .
```

### 2. Instalar dependências
```bash
npm install
```
ou
```bash
bun install
```

### 3. Rodar em modo desenvolvimento
```bash
npm run dev
```
ou
```bash
bun run dev
```

Abre em http://localhost:8080.

### 4. Build de produção
```bash
npm run build
npm run preview
```

---

## Estrutura

```
src/
├── routes/
│   ├── __root.tsx
│   ├── index.tsx
│   ├── mapa.tsx
│   ├── comentarios.tsx
│   ├── perfil.tsx
│   ├── como-funciona.tsx
│   └── sobre.tsx
├── components/
│   ├── StreetMap.tsx
│   ├── AlertOverlay.tsx
│   └── SiteHeader.tsx
├── lib/
│   ├── routing.ts
│   └── safety-store.ts
└── styles.css
```

---

## Problemas comuns

### Cannot find module / Failed to resolve import
```bash
rm -rf node_modules package-lock.json bun.lockb
npm install
```

### Porta 8080 ocupada
```bash
npm run dev -- --port 3000
```

### Mapa em branco / "Falha ao buscar rota"
OSRM e Nominatim têm rate-limit público. Aguarde e tente de novo.

### Vibração não funciona
`navigator.vibrate` só roda em dispositivos móveis (Android/Chrome).

---

## Backend
Versão frontend-only (mock). Comentários e contatos ficam apenas em memória.

## APIs externas
- **OSRM** — cálculo de rotas a pé
- **Nominatim** — geocodificação de endereços
