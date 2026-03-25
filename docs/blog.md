# Blog

O blog é uma seção do portfólio onde os artigos são escritos como componentes React (JSX), sem dependência de CMS, banco de dados ou parser de markdown.

## Estrutura

```
data/posts/
  types.ts                        # Interface PostMeta
  index.ts                        # Índice e helpers (posts, getPostBySlug)
  why-ai-agents-fail.tsx          # Exemplo de post

app/blog/
  page.tsx                        # Listagem de posts
  [slug]/page.tsx                 # Página individual do post
```

## Como adicionar um novo post

### 1. Criar o arquivo do post

Crie um arquivo `.tsx` em `data/posts/`. Use o exemplo abaixo como template:

```tsx
import type { PostMeta } from "./types";

export const meuNovoPost: PostMeta = {
  slug: "meu-novo-post",
  title: {
    pt: "Título em português",
    en: "Title in English",
  },
  summary: {
    pt: "Resumo em português.",
    en: "Summary in English.",
  },
  date: "2025-04-01",
  tags: ["Tag1", "Tag2"],
  content: {
    pt: () => (
      <>
        <p>Conteúdo em português.</p>
        <h2>Subtítulo</h2>
        <p>
          Você pode usar <a href="https://example.com">links</a>,
          <strong>negrito</strong>, imagens, listas — qualquer JSX.
        </p>
        <img src="/imagens/exemplo.png" alt="Descrição" />
        <ul>
          <li>Item 1</li>
          <li>Item 2</li>
        </ul>
      </>
    ),
    en: () => (
      <>
        <p>Content in English.</p>
      </>
    ),
  },
};
```

### 2. Registrar no índice

Em `data/posts/index.ts`, importe e adicione ao array:

```ts
import { meuNovoPost } from "./meu-novo-post";

export const posts: PostMeta[] = [whyAiAgentsFail, meuNovoPost].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);
```

Os posts são ordenados automaticamente por data (mais recente primeiro).

## Interface PostMeta

| Campo     | Tipo                                       | Descrição                          |
| --------- | ------------------------------------------ | ---------------------------------- |
| `slug`    | `string`                                   | URL do post (`/blog/{slug}`)       |
| `title`   | `{ pt: string; en: string }`               | Título bilíngue                    |
| `summary` | `{ pt: string; en: string }`               | Resumo para a listagem             |
| `date`    | `string`                                   | Data no formato `YYYY-MM-DD`       |
| `tags`    | `string[]`                                 | Tags exibidas como badges          |
| `content` | `{ pt: () => ReactNode; en: () => ReactNode }` | Conteúdo JSX bilíngue          |

## Estilização do conteúdo

A página do post aplica estilos via classes utilitárias do Tailwind nos seletores filhos. Os elementos suportados com estilo automático são:

- `<p>` — texto com opacidade e espaçamento
- `<h2>` — subtítulos em bold com margem superior
- `<a>` — links com underline e hover
- `<strong>` — texto em destaque
- `<ul>` / `<li>` — listas com disc e espaçamento
- `<img>` — imagens (coloque na pasta `public/`)

## Rotas

| Rota            | Descrição              |
| --------------- | ---------------------- |
| `/blog`         | Listagem de todos os posts |
| `/blog/{slug}`  | Página individual do post  |

## i18n

O blog usa o mesmo sistema de idioma do portfólio (`useLocale`). Cada post tem conteúdo em PT e EN — o idioma ativo determina qual versão é exibida.
