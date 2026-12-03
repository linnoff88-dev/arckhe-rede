# Como é a página de cada parceiro

Endereço: `seusite/parceiros/<slug>/` (no ARCKHÉ AI: `https://linnoff88-dev.github.io/arckhe-rede-inema/parceiros/<slug>/`, `/en/partners/<slug>/`, `/es/aliados/<slug>/`).

## O que a página tem, nesta ordem

1. **Título = nome da empresa.**
2. Nome da pessoa, cidade, "na Rede desde <mês/ano>" e a data da última conferência.
3. **O que faz** (uma frase, para quem).
4. **A história**: 2 a 4 parágrafos escritos pela comunidade, com as palavras dela. Nunca colar o "sobre" do site do parceiro.
5. **O resultado** (só com prova). Sem prova, vira a frase do parceiro.
6. **A frase dele** (opcional), entre aspas.
7. **O link do site**, um só, dentro do texto: `<a href="https://empresa.com.br/" rel="noopener">empresa.com.br</a>`. Se houver pagamento ou contrapartida: `rel="sponsored noopener"`.
8. Volta para a lista da Rede e um convite para conhecer a comunidade.

## A lista (hub) da Rede

- Uma página `/parceiros/` com um cartão por parceiro (empresa, frase do que faz, "ver a página").
- Enquanto não houver nenhum parceiro publicado: a página fica com `noindex` e fora do sitemap. Página vazia não deve entrar no Google.
- Parceiro sem texto num idioma aparece na lista daquele idioma apontando para a página que existe, marcado "(PT)".

## Dados estruturados (JSON-LD)

Na página do parceiro, um `ProfilePage` cuja entidade principal é a empresa dele:

```json
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "dateModified": "2026-12-10",
  "mainEntity": {
    "@type": "Organization",
    "name": "Empresa Exemplo",
    "url": "https://empresaexemplo.com.br/",
    "address": { "@type": "PostalAddress", "addressLocality": "Cidade" },
    "description": "O que a empresa faz, em uma frase."
  }
}
```

Não pôr `memberOf` nem `founder` apontando para a comunidade: a empresa é dela, e a página só a apresenta.
No hub: `CollectionPage` com um `ItemList` dos parceiros, só quando houver parceiros.

## Por que isso ajuda o parceiro

- **Para o Google:** um link dentro de um texto sobre o trabalho dele, num site com conteúdo de verdade. É o tipo de link que a busca valoriza, porque ninguém comprou.
- **Para as IAs** (ChatGPT, Gemini, Claude, Perplexity): uma menção da marca ligada a um caso real, num site que elas leem. Quanto mais fontes confiáveis citam uma empresa, mais fácil ela aparecer numa resposta. Não há garantia de citação: é uma fonte a mais, não um botão.
