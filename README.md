# 🤝 Rede ARCKHÉ AI — sua empresa citada do jeito certo

[![Rede ARCKHÉ AI](capa/capa.png)](https://linnoff88-dev.github.io/arckhe-rede-arckhe/rede-arckhe/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## O que é

Você já usa IA no trabalho e quer que o Google e as IAs saibam disso? A Rede ARCKHÉ AI é a página de parceiros do [https://linnoff88-dev.github.io/arckhe-rede-inema](https://linnoff88-dev.github.io/arckhe-rede-inema/parceiros/): membros da comunidade pedem pelo ARCKHÉ AI.PRO e, aprovados pelo mérito do caso, ganham uma página com a própria história, um caso real de IA e o link do site. É uma citação feita do jeito que as regras do Google aceitam: por mérito, sem pagamento e sem troca de links. Este projeto mostra como a Rede vai funcionar e traz o texto do convite, a lista de riscos, o modelo da página e o conferidor de sites, para qualquer comunidade fazer igual.

## 📖 Guia

Guia completo (o que é, as 4 regras, como vamos implementar): **https://linnoff88-dev.github.io/arckhe-rede-arckhe/rede-arckhe/guia/**

## Para começar, cole este pedido na sua IA

Abra o Claude Code ou o Codex numa pasta sua e cole:

```text
Leia o repositório https://github.com/linnoff88-dev/rede-arckhe (o README e as pastas modelos e verificador). Depois me pergunte se eu quero (a) entrar numa rede de parceiros como a Rede ARCKHÉ AI ou (b) montar uma rede assim na minha comunidade ou no meu site. Para (a): olhe o meu site, me diga se ele tem endereço próprio, qual das três provas de posse é mais fácil para mim e como contar o meu caso de IA com prova. Para (b): me diga, em linguagem simples, quais passos e regras eu preciso, quais riscos da lista valem para mim e adapte o texto do convite ao nome da minha comunidade. Não instale, não publique e não mude nada antes do meu sim. Com o meu sim: rode o teste do verificador e confira o meu site com ele.
```

## As 4 regras

1. **Entra por mérito, nunca por pagamento.** Se um dia houver pagamento ou contrapartida, o link sai com `rel="sponsored"`.
2. **Cada página conta uma história única**, com um caso real e prova.
3. **O site é provado e conferido de novo** de tempos em tempos.
4. **Link de volta nunca é condição.**

Base: [políticas de spam do Google](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) e [como marcar links pagos](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) (conferidas em 27/11/2026).

## No ARCKHÉ AI, o processo é automático

No ARCKHÉ AI, membros com cadastro em dia pedem pelo menu Rede do ARCKHÉ AI.PRO. Um agente roda de hora em hora: confere o cadastro, o site e a prova de posse, avalia o caso pelo mérito, responde a causa e como melhorar quando recusa, escreve o texto da página e, depois que o membro aprova o texto, publica. Ser membro só dá o direito de pedir; a página fica pelo mérito e não sai só porque a assinatura acabou.

## Calendário

- **Dezembro de 2026:** fase de teste, com os primeiros pedidos pelo menu Rede do ARCKHÉ AI.PRO, avaliados um a um.
- **Janeiro de 2027:** a Rede ganha recursos para os parceiros.

A página [https://linnoff88-dev.github.io/arckhe-rede-inema/parceiros](https://linnoff88-dev.github.io/arckhe-rede-inema/parceiros/) já está no ar em português, inglês e espanhol, fora do Google até o primeiro parceiro entrar.

---

## Instalação técnica

Não há o que instalar. O conferidor é um arquivo só, sem dependências: precisa de **Node 18 ou mais novo**.

| Pasta / arquivo | O que é |
|---|---|
| `modelos/convite.md` | texto do convite, com a ficha e as três provas de posse |
| `modelos/riscos.md` | os riscos e o que segura cada um, com a regra do Google ao lado |
| `modelos/pagina-do-parceiro.md` | como é a página de cada parceiro e da lista, com o JSON-LD |
| `verificador/verifica-parceiro.mjs` | o conferidor da prova de posse |
| `verificador/teste.mjs` | 8 casos simulados, sem internet |
| `guia/` | a página do guia (PT, `en/`, `es/`) |

### O conferidor

```bash
# um candidato novo
node verificador/verifica-parceiro.mjs fulano-contabil https://fulanocontabil.com.br/

# todos os parceiros de uma lista: [{"slug":"...","site":"https://..."}]
node verificador/verifica-parceiro.mjs --lista parceiros.json

# outra comunidade: troca o nome do arquivo, do registro DNS e da meta
node verificador/verifica-parceiro.mjs --marca minha-rede-parceiro fulano https://fulano.com/
```

Passa quando o site é domínio próprio e tem **uma** destas provas (com a marca padrão `arckhe-parceiro`):

1. arquivo `https://site/arckhe-parceiro.txt`, texto puro, só com o slug;
2. registro DNS TXT `arckhe-parceiro=<slug>` no domínio (com ou sem `www`);
3. `<meta name="arckhe-parceiro" content="<slug>">` dentro do `<head>` da página inicial.

Recusa subdomínio de hospedagem grátis (netlify.app, github.io, vercel.app, wordpress.com, wixsite.com, blogspot, Google Sites e outros, 23 no total). Página inicial com 403/503 (antibot) vira aviso, não falha, se outra prova passar. Saída: `0` todos ok, `1` algum falhou, `2` uso errado.

### Teste

```bash
node verificador/teste.mjs
```

Os 8 casos: site atrás de antibot com o arquivo certo (ok, com aviso); endereço grátis com prova (falha); site que responde 200 a qualquer endereço (falha); meta no cabeçalho (ok); meta fora do cabeçalho (falha); registro DNS (ok); perfil de rede social ou Linktree (falha); slug inválido (falha). Rodado em 27/11/2026: 8 de 8.

## O processo, do início ao fim

| # | Passo | Quem faz | Como |
|---|---|---|---|
| 1 | Pedido pelo menu Rede do ARCKHÉ AI.PRO (no ARCKHÉ AI) ou convite (outra comunidade: `modelos/convite.md`) | 🧠 o membro | o código (slug) sai na hora |
| 2 | Ficha + caso real com prova | 🧠 o parceiro | no próprio pedido |
| 3 | Prova de posse no site | 🧠 o parceiro | arquivo, DNS ou meta |
| 4 | Conferência | ⚙️ conferidor + 🧠 olho humano | `node verificador/verifica-parceiro.mjs <slug> <site>`; conferir à mão nome da empresa, setor, conteúdo |
| 5 | Avaliação por mérito + texto único | 🤖 agente (no ARCKHÉ AI) ou 🧠 quem cuida da comunidade | `modelos/pagina-do-parceiro.md` |
| 6 | Aprovação por escrito do texto final | 🧠 o parceiro | vale como autorização de nome, foto e caso |
| 7 | Página no ar | ⚙️ publicação do site | hub com `noindex` até o primeiro parceiro |
| 8 | Rechecagem de tempos em tempos | ⚙️ conferidor (ideal: timer mensal) + 🧠 olho humano | `node verificador/verifica-parceiro.mjs --lista parceiros.json`; quem falhar é avisado e, sem correção, sai |

---

Feito pelo [ARCKHÉ AI](https://linnoff88-dev.github.io/arckhe-rede-inema) · grátis, direto na internet.
