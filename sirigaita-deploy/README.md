# Sirigaita Calçados — Dia dos Namorados 2026

App de curadoria de presentes pro Dia dos Namorados da Sirigaita Calçados.

## 🚀 Deploy no Vercel (passo a passo)

### Opção 1: Deploy via interface web (mais fácil)

1. Faça login em https://vercel.com
2. Clique em **"Add New Project"**
3. Arraste a pasta inteira deste projeto pra área de upload
   - Alternativamente, suba pra um repositório no GitHub e importe
4. Vercel detecta automaticamente que é um projeto Next.js
5. Clique em **"Deploy"** — em 1-2 minutos seu site está no ar

### Opção 2: Deploy via CLI

```bash
# Instalar Vercel CLI (uma vez só)
npm install -g vercel

# Dentro desta pasta:
vercel

# Pra produção (URL final):
vercel --prod
```

### Opção 3: Via GitHub

```bash
# Inicializa git
git init
git add .
git commit -m "Sirigaita app inicial"

# Crie um repositório novo no GitHub e:
git remote add origin https://github.com/SEU_USUARIO/sirigaita-app.git
git branch -M main
git push -u origin main

# Depois vá em vercel.com e importe o repositório
```

## 🛠 Rodar localmente (opcional)

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## 📁 Estrutura

```
sirigaita/
├── app/
│   ├── layout.js       # Layout raiz + metadata
│   └── page.js         # App principal (toda a lógica)
├── public/
│   └── produtos/       # 19 fotos dos produtos (01.jpg a 19.jpg)
├── package.json
├── next.config.js
└── .gitignore
```

## ✏️ Como editar produtos depois

No arquivo `app/page.js`, procure por `const PRODUCTS = [`. Cada produto é um objeto com:

```js
{
  id: 1,
  name: 'Nome do Produto',
  desc: 'Descrição curta',
  price: 549.90,        // ou null pra "Sob consulta"
  image: IMAGES.img01,  // referência da foto
  category: 'bota',     // bota | tenis | sandalia
  range: 'acima-500',   // ate-200 | 200-350 | 350-500 | acima-500
}
```

Pra trocar uma foto, basta substituir o arquivo correspondente em `public/produtos/` (mantendo o mesmo nome). Pra adicionar foto nova, salve em `public/produtos/20.jpg` e adicione `img20: '/produtos/20.jpg'` na lista `IMAGES`.

## 📱 WhatsApp

Número configurado: **+55 33 99970-5543**

Pra alterar, busque `WHATSAPP_NUMBER` no `app/page.js`.

## 🎨 Identidade visual

- **Paleta:** off-white (`#FAFAF7`) + amarelo Sirigaita (`#FFD60A`) + navy (`#1E2A5E`)
- **Tipografia:** Fraunces (serif) + Inter (sans) + DM Mono (técnico)
- **Inspiração:** editorial moderno feminino
