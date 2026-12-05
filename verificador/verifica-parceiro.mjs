#!/usr/bin/env node
// Confere se o site de um parceiro é mesmo dele, antes de entrar na rede e de tempos em tempos depois.
//
//   node verificador/verifica-parceiro.mjs <slug> <https://site/>        → um candidato novo
//   node verificador/verifica-parceiro.mjs --lista parceiros.json         → todos ([{ "slug": "...", "site": "..." }])
//   opção --marca <nome>  (padrão: arckhe-parceiro) muda o nome do arquivo, do registro DNS e da meta
//
// Passa quando o site é domínio próprio (não subdomínio de hospedagem grátis) e tem UMA prova de posse:
//   1) arquivo /<marca>.txt só com o <slug> (texto puro, no mesmo domínio), OU
//   2) registro TXT no DNS "<marca>=<slug>", OU
//   3) <meta name="<marca>" content="<slug>"> dentro do <head> da página inicial.
// Página inicial atrás de antibot (403/503) vira aviso, não falha, se outra prova passar.
// Saída 0 = todos ok; 1 = algum falhou; 2 = uso errado. Sem dependências: Node 18+.
import { readFileSync } from 'node:fs'
import { resolveTxt as resolveTxtReal } from 'node:dns/promises'
import { pathToFileURL } from 'node:url'

const TIMEOUT = 15000

// Hospedagem grátis: qualquer um cria "empresa-x.netlify.app" e põe a prova. Só domínio próprio entra.
export const HOSPEDAGEM_GRATIS = /\.(netlify\.app|github\.io|vercel\.app|pages\.dev|wordpress\.com|wixsite\.com|blogspot\.com|webnode\.page|webflow\.io|carrd\.co|square\.site|godaddysites\.com|weebly\.com|linktr\.ee|bio\.link|firebaseapp\.com|web\.app|onrender\.com|herokuapp\.com|glitch\.me|framer\.website|notion\.site)$/i

// Rede social e página de links: a página do parceiro aponta para um site dele, não para um perfil.
export const REDE_SOCIAL = /^(www\.)?(linktr\.ee|instagram\.com|facebook\.com|fb\.com|tiktok\.com|linkedin\.com|x\.com|twitter\.com|youtube\.com|wa\.me|api\.whatsapp\.com|beacons\.ai|bio\.link)$/i

const dominio = (u) => new URL(u).hostname.replace(/^www\./, '')

async function get(fetchFn, url) {
  const r = await fetchFn(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT),
    headers: { 'user-agent': 'Rede-Parceiros-Verificador/1.0' },
  })
  return { status: r.status, final: r.url || url, tipo: r.headers.get('content-type') ?? '', body: r.ok ? (await r.text()).slice(0, 500_000) : '' }
}

/** Confere um parceiro. fetchFn e resolveTxt podem ser trocados no teste. */
export async function confere({ slug, site }, { marca = 'arckhe-parceiro', fetchFn = fetch, resolveTxt = resolveTxtReal } = {}) {
  const falhas = []
  const avisos = []
  const provas = []
  if (!/^[a-z0-9-]+$/.test(slug)) return { slug, site, falhas: ['slug inválido (use a-z, 0-9 e hífen)'], avisos, provas }
  let host
  try { host = new URL(site).hostname } catch { return { slug, site, falhas: ['endereço do site inválido'], avisos, provas } }
  if (!site.startsWith('https://')) falhas.push('site sem https')
  if (REDE_SOCIAL.test(host)) falhas.push(`rede social ou página de links (${host}): precisa do site da empresa`)
  if (HOSPEDAGEM_GRATIS.test(host) || host === 'sites.google.com') falhas.push(`subdomínio de hospedagem grátis (${host}): precisa de domínio próprio`)

  // 1) arquivo .txt: texto puro, mesmo domínio, conteúdo exatamente o slug
  try {
    const txt = await get(fetchFn, new URL(`/${marca}.txt`, site).href)
    if (txt.status === 200 && /^text\/plain/i.test(txt.tipo) && dominio(txt.final) === dominio(site) && txt.body.trim() === slug) provas.push('arquivo')
  } catch {}
  // 2) DNS TXT no domínio (com e sem www)
  for (const d of new Set([host, dominio(site)])) {
    try {
      const regs = (await resolveTxt(d)).map((r) => r.join(''))
      if (regs.includes(`${marca}=${slug}`)) { provas.push('dns'); break }
    } catch {}
  }
  // 3) meta no <head> da página inicial
  try {
    const home = await get(fetchFn, site)
    if (home.status === 403 || home.status === 503) avisos.push(`página inicial respondeu ${home.status} (antibot?): conferir à mão`)
    else if (home.status !== 200) avisos.push(`página inicial respondeu ${home.status}`)
    else if (dominio(home.final) !== dominio(site)) falhas.push(`página inicial redireciona para outro domínio (${dominio(home.final)})`)
    if (home.body) {
      const head = home.body.match(/<head[\s>][\s\S]*?<\/head>/i)?.[0] ?? ''
      const meta = head.match(new RegExp(`<meta[^>]+name=["']${marca}["'][^>]*>`, 'i'))?.[0] ?? ''
      if (new RegExp(`content=["']${slug}["']`, 'i').test(meta)) provas.push('meta')
    }
  } catch (e) {
    avisos.push(`página inicial não respondeu (${e.name})`)
  }
  if (provas.length === 0) falhas.push(`sem prova de posse (arquivo /${marca}.txt, DNS TXT ou meta ${marca})`)
  return { slug, site, falhas, avisos, provas }
}

export function linha(r) {
  const extra = [...r.falhas, ...r.avisos.map((a) => `aviso: ${a}`)]
  return `${r.falhas.length ? 'FALHOU' : 'ok    '}  ${r.slug}  ${r.site}${r.provas?.length ? '  [prova: ' + r.provas.join(', ') + ']' : ''}${extra.length ? '  → ' + extra.join('; ') : ''}`
}

async function main(argv) {
  let marca = 'arckhe-parceiro'
  let lista = null
  const resto = []
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--marca') marca = argv[++i]
    else if (argv[i] === '--lista') lista = argv[++i]
    else resto.push(argv[i])
  }
  let alvos
  if (lista) alvos = JSON.parse(readFileSync(lista, 'utf8'))
  else if (resto.length === 2) alvos = [{ slug: resto[0], site: resto[1] }]
  else {
    console.error('uso: verifica-parceiro.mjs <slug> <https://site/>  |  --lista parceiros.json  [--marca arckhe-parceiro]')
    return 2
  }
  if (!Array.isArray(alvos) || alvos.length === 0) { console.log('Nenhum parceiro na lista.'); return 0 }
  let erro = false
  for (const r of await Promise.all(alvos.map((a) => confere(a, { marca })))) {
    if (r.falhas.length) erro = true
    console.log(linha(r))
  }
  return erro ? 1 : 0
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(await main(process.argv.slice(2)))
