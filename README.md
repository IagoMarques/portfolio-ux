# Portfólio — Iago Marques

Next.js 15 (App Router) · React 19 · Three.js · conteúdo em MDX. Site estático, pronto para a Vercel.

## Rodar no seu computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, e-mail, título do hero, redes, cor do 3D, faixa de imagens do contato | `lib/site.ts` |
| Cada projeto (texto do case, ano, cliente, cor, imagens) | `content/work/*.mdx` |
| Visual (cores, tamanhos, responsivo) | `app/globals.css` |
| Cena 3D do topo + parallax | `components/Hero.tsx` |

**Texto do case em dois idiomas:** dentro do `.mdx`, escreva o texto em inglês entre `<En>` e `</En>` e em português entre `<Pt>` e `</Pt>` (deixe uma linha em branco depois de abrir e antes de fechar cada bloco). O botão EN / PT da navbar mostra o bloco do idioma escolhido.

**Novo projeto:** crie `content/work/meu-projeto.mdx` copiando um existente. O nome do arquivo vira a URL (`/work/meu-projeto`) e `order` define a posição na home (1 grande à direita, 2 e 3 lado a lado, 4 grande à esquerda).

**Imagens:** coloque em `public/work/<projeto>/` e aponte no frontmatter:

```yaml
cover: /work/greendata-pro/cover.jpg        # 914 × 665 (ou 660 × 483 nos projetos 2 e 3)
images:                                      # 1354 × 699 a primeira, 1354 × 759 as outras
  - /work/greendata-pro/01.jpg
  - /work/greendata-pro/02.jpg
  - /work/greendata-pro/03.jpg
  - /work/greendata-pro/04.jpg
```

Campo vazio (`""`) mostra um placeholder com o tamanho esperado.

**Placeholders para trocar** (procure por `[`): e-mail, anos, clientes, o 4º projeto, e nos textos dos cases `[THE PROBLEM…]` e `[RESULT…]`.

## Publicar na Vercel

1. Crie um repositório no GitHub e suba esta pasta:
   ```bash
   git init && git add . && git commit -m "Portfolio inicial"
   git branch -M main
   git remote add origin https://github.com/<seu-usuario>/<repo>.git
   git push -u origin main
   ```
2. Em vercel.com → **Add New… → Project** → importe o repositório. A Vercel detecta Next.js sozinha; não precisa mudar nada.
3. **Deploy.** Cada `git push` depois disso publica uma versão nova.

Domínio próprio: no projeto da Vercel, **Settings → Domains**.

Alternativa sem GitHub: `npx vercel` dentro da pasta.
