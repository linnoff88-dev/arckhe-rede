#!/usr/bin/env node
// Teste do verificador sem internet: sites e DNS simulados. node verificador/teste.mjs  → saída 0 se todos passam.
import { confere } from './verifica-parceiro.mjs'

const resp = (status, { tipo = 'text/html', body = '', url } = {}) => ({
  status, ok: status >= 200 && status < 300, url,
  headers: { get: (h) => (h.toLowerCase() === 'content-type' ? tipo : null) },
  text: async () => body,
})

// Um "mundo" simulado: cada URL responde o que a gente quiser.
function mundo(paginas, dns = {}) {
  return {
    fetchFn: async (url) => {
      const p = paginas[url]
      if (!p) return resp(404, { url })
      if (p === 'tudo200') return resp(200, { url, body: '<html><head></head><body>app</body></html>' })
      return resp(p.status ?? 200, { url: p.final ?? url, tipo: p.tipo, body: p.body })
    },
    resolveTxt: async (d) => { if (dns[d]) return dns[d].map((t) => [t]); throw new Error('ENODATA') },
  }
}

const casos = [
  {
    nome: 'site atrás de antibot, com o arquivo .txt certo → ok (com aviso)',
    alvo: { slug: 'loja-x', site: 'https://lojax.com.br/' },
    mundo: mundo({
      'https://lojax.com.br/arckhe-parceiro.txt': { tipo: 'text/plain', body: 'loja-x\n' },
      'https://lojax.com.br/': { status: 403 },
    }),
    espera: (r) => r.falhas.length === 0 && r.provas.includes('arquivo') && r.avisos.length === 1,
  },
  {
    nome: 'endereço grátis (netlify.app) mesmo com prova → falha',
    alvo: { slug: 'loja-x', site: 'https://loja-x.netlify.app/' },
    mundo: mundo({ 'https://loja-x.netlify.app/arckhe-parceiro.txt': { tipo: 'text/plain', body: 'loja-x' } }),
    espera: (r) => r.falhas.some((f) => f.includes('hospedagem grátis')),
  },
  {
    nome: 'site que responde 200 a qualquer endereço (sem prova de verdade) → falha',
    alvo: { slug: 'loja-x', site: 'https://spa.com.br/' },
    mundo: mundo({ 'https://spa.com.br/arckhe-parceiro.txt': 'tudo200', 'https://spa.com.br/': 'tudo200' }),
    espera: (r) => r.falhas.some((f) => f.startsWith('sem prova')),
  },
  {
    nome: 'meta no cabeçalho da página inicial → ok',
    alvo: { slug: 'estudio-y', site: 'https://estudioy.com/' },
    mundo: mundo({ 'https://estudioy.com/': { body: '<html><head><meta name="arckhe-parceiro" content="estudio-y"></head><body></body></html>' } }),
    espera: (r) => r.falhas.length === 0 && r.provas.includes('meta'),
  },
  {
    nome: 'meta fora do cabeçalho (colada num comentário do blog) → falha',
    alvo: { slug: 'estudio-y', site: 'https://blogz.com/' },
    mundo: mundo({ 'https://blogz.com/': { body: '<html><head></head><body><meta name="arckhe-parceiro" content="estudio-y"></body></html>' } }),
    espera: (r) => r.falhas.some((f) => f.startsWith('sem prova')),
  },
  {
    nome: 'registro TXT no DNS → ok',
    alvo: { slug: 'contab-z', site: 'https://www.contabz.com.br/' },
    mundo: mundo({ 'https://www.contabz.com.br/': { body: '<html><head></head></html>' } }, { 'contabz.com.br': ['arckhe-parceiro=contab-z'] }),
    espera: (r) => r.falhas.length === 0 && r.provas.includes('dns'),
  },
  {
    nome: 'perfil de rede social ou Linktree no lugar do site → falha',
    alvo: { slug: 'loja-x', site: 'https://linktr.ee/lojax' },
    mundo: mundo({}),
    espera: (r) => r.falhas.some((f) => f.startsWith('rede social')),
  },
  {
    nome: 'slug com letra maiúscula ou espaço → falha',
    alvo: { slug: 'Loja X', site: 'https://lojax.com.br/' },
    mundo: mundo({}),
    espera: (r) => r.falhas.some((f) => f.startsWith('slug inválido')),
  },
]

let ruins = 0
for (const c of casos) {
  const r = await confere(c.alvo, c.mundo)
  const ok = c.espera(r)
  if (!ok) ruins++
  console.log(`${ok ? 'passou' : 'ERROU '}  ${c.nome}${ok ? '' : '  → ' + JSON.stringify(r)}`)
}
console.log(`\n${casos.length - ruins} de ${casos.length} casos passaram`)
process.exit(ruins ? 1 : 0)
