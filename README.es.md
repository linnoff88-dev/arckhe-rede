# 🤝 Red ARCKHÉ AI — tu empresa citada como corresponde

[![Red ARCKHÉ AI](guia/assets/capa/capa.png)](https://linnoff88-dev.github.io/arckhe-rede-arckhe/rede-arckhe/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

¿Ya usas IA en el trabajo y quieres que Google y las IA lo sepan? La Red ARCKHÉ AI es la página de aliados de [https://linnoff88-dev.github.io/arckhe-rede-inema](https://linnoff88-dev.github.io/arckhe-rede-inema/parceiros/): los miembros de la comunidad la solicitan a través de ARCKHÉ AI.PRO y, una vez aprobados por el mérito del caso, obtienen una página con su propia historia, un caso real de IA y el enlace a su sitio. Es una mención hecha de la forma que aceptan las reglas de Google: por mérito, sin pago y sin intercambio de enlaces. Este proyecto muestra cómo va a funcionar la Red e incluye el texto de la invitación, la lista de riesgos, el modelo de la página y el verificador de sitios, para que cualquier comunidad pueda hacer lo mismo.

## 📖 Guía

Guía completa (qué es, las 4 reglas, cómo la vamos a implementar): **https://linnoff88-dev.github.io/arckhe-rede-arckhe/rede-arckhe/guia/es/**

## Para empezar, pega este pedido en tu IA

Abre Claude Code o Codex en una carpeta tuya y pega:

```text
Lee el repositorio https://github.com/linnoff88-dev/rede-arckhe (el README y las carpetas modelos (en portugués) y verificador). Después pregúntame si quiero (a) entrar en una red de aliados como la Red ARCKHÉ AI o (b) montar una red así en mi comunidad o en mi sitio. Para (a): mira mi sitio, dime si tiene dirección propia, cuál de las tres pruebas de propiedad me resulta más fácil y cómo contar mi caso de IA con pruebas. Para (b): dime, en lenguaje sencillo, qué pasos y reglas necesito, qué riesgos de la lista se aplican a mí y adapta el texto de la invitación al nombre de mi comunidad. No instales, no publiques y no cambies nada antes de que yo diga que sí. Cuando diga que sí: ejecuta la prueba del verificador y revisa mi sitio con él.
```

## Las 4 reglas

1. **Se entra por mérito, nunca mediante pago.** Si algún día hay pago o contraprestación, el enlace sale con `rel="sponsored"`.
2. **Cada página cuenta una historia única**, con un caso real y pruebas.
3. **La propiedad del sitio se demuestra y se vuelve a verificar** cada cierto tiempo.
4. **El enlace de vuelta nunca es condición.**

Base: [políticas de spam de Google](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) y [cómo marcar enlaces pagados](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) (consultadas el 27/11/2026).

## En ARCKHÉ AI, el proceso es automático

En ARCKHÉ AI, los miembros con el registro al día hacen la solicitud desde el menú Rede de ARCKHÉ AI.PRO. Un agente se ejecuta cada hora: verifica el registro, el sitio y la prueba de propiedad, evalúa el caso por su mérito, cuando lo rechaza explica la causa y cómo mejorar, escribe el texto de la página y, después de que el miembro aprueba el texto, la publica. Ser miembro solo da derecho a solicitarla; la página se mantiene por mérito y no se retira solo porque terminó la suscripción.

## Calendario

- **Diciembre de 2026:** fase de prueba, con las primeras solicitudes desde el menú Rede de ARCKHÉ AI.PRO, evaluadas una por una.
- **Enero de 2027:** la Red incorpora recursos para los aliados.

La página [https://linnoff88-dev.github.io/arckhe-rede-inema/parceiros](https://linnoff88-dev.github.io/arckhe-rede-inema/parceiros/) ya está en línea en portugués, inglés y español, fuera de Google hasta que entre el primer aliado.

---

## Instalación técnica

No hay nada que instalar. El verificador es un solo archivo, sin dependencias: necesita **Node 18 o más reciente**.

| Pasta / arquivo | O que é |
|---|---|
| `modelos/convite.md` | texto de la invitación, con la ficha y las tres pruebas de propiedad |
| `modelos/riscos.md` | los riesgos y qué contiene cada uno, con la regla de Google al lado |
| `modelos/pagina-do-parceiro.md` | cómo es la página de cada aliado y la de la lista, con el JSON-LD |
| `verificador/verifica-parceiro.mjs` | el verificador de la prueba de propiedad |
| `verificador/teste.mjs` | 8 casos simulados, sin internet |
| `guia/` | la página de la guía (PT, `en/`, `es/`) |

### El verificador

```bash
# un candidato nuevo
node verificador/verifica-parceiro.mjs fulano-contabil https://fulanocontabil.com.br/

# todos los aliados de una lista: [{"slug":"...","site":"https://..."}]
node verificador/verifica-parceiro.mjs --lista parceiros.json

# otra comunidad: cambia el nombre del archivo, del registro DNS y de la meta
node verificador/verifica-parceiro.mjs --marca minha-rede-parceiro fulano https://fulano.com/
```

El sitio pasa cuando es un dominio propio y tiene **una** de estas pruebas (con la marca predeterminada `arckhe-parceiro`):

1. archivo `https://site/arckhe-parceiro.txt`, texto plano, solo con el slug;
2. registro DNS TXT `arckhe-parceiro=<slug>` en el dominio (con o sin `www`);
3. `<meta name="arckhe-parceiro" content="<slug>">` dentro del `<head>` de la página de inicio.

Rechaza subdominios de alojamiento gratuito (netlify.app, github.io, vercel.app, wordpress.com, wixsite.com, blogspot, Google Sites y otros, 23 en total). Una página de inicio con 403/503 (antibot) genera una advertencia, no un fallo, si otra prueba pasa. Salida: `0` todos ok, `1` alguno falló, `2` uso incorrecto.

### Prueba

```bash
node verificador/teste.mjs
```

Los 8 casos: sitio detrás de un antibot con el archivo correcto (ok, con advertencia); dirección gratuita con prueba (falla); sitio que responde 200 a cualquier dirección (falla); meta en el encabezado (ok); meta fuera del encabezado (falla); registro DNS (ok); perfil de red social o Linktree (falla); slug no válido (falla). Ejecutado el 27/11/2026: 8 de 8.

## El proceso, de principio a fin

| # | Passo | Quem faz | Como |
|---|---|---|---|
| 1 | Solicitud desde el menú Rede de ARCKHÉ AI.PRO (en ARCKHÉ AI) o invitación (otra comunidad: `modelos/convite.md`) | 🧠 el miembro | el código (slug) sale al instante |
| 2 | Ficha + caso real con pruebas | 🧠 el aliado | en la propia solicitud |
| 3 | Prueba de propiedad en el sitio | 🧠 el aliado | archivo, DNS o meta |
| 4 | Verificación | ⚙️ verificador + 🧠 ojo humano | `node verificador/verifica-parceiro.mjs <slug> <site>`; revisar a mano nombre de la empresa, sector, contenido |
| 5 | Evaluación por mérito + texto único | 🤖 agente (en ARCKHÉ AI) o 🧠 quien cuida de la comunidad | `modelos/pagina-do-parceiro.md` |
| 6 | Aprobación por escrito del texto final | 🧠 el aliado | vale como autorización de nombre, foto y caso |
| 7 | Página en línea | ⚙️ publicación del sitio | hub con `noindex` hasta el primer aliado |
| 8 | Nueva verificación cada cierto tiempo | ⚙️ verificador (ideal: timer mensual) + 🧠 ojo humano | `node verificador/verifica-parceiro.mjs --lista parceiros.json`; quien falle recibe un aviso y, si no lo corrige, sale |

---

Hecho por [ARCKHÉ AI](https://linnoff88-dev.github.io/arckhe-rede-inema) · gratis, directo en internet.
