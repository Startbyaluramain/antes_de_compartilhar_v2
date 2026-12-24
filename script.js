/* Antes de compartilhar: interface da simulação (os conteúdos ficam em data.js) */
"use strict";
{
/* ================= Utilidades ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const porId = lista => new Map(lista.map(x => [x.id, x]));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ".");
const plural = (n, um, varios) => `${num(n)} ${n === 1 ? um : varios}`;

const perfis = porId(PERFIS), publicacoes = porId(PUBLICACOES), republicacoes = porId(REPUBLICACOES), paginas = porId(PAGINAS), resultadosImagem = porId(RESULTADOS_IMAGEM);

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const dia = d => { const [a, m, x] = d.slice(0, 10).split("-").map(Number); return `${x === 1 ? "1º" : x} de ${MESES[m - 1]} de ${a}`; };
const hora = d => d.length > 10 ? d.slice(11).replace(":", "h") : "";
const quando = d => dia(d) + (hora(d) ? " · " + hora(d) : "");
const diaCurto = d => d.slice(0, 10).split("-").reverse().join("/");
const tempo = d => `<time datetime="${d}">${quando(d)}</time>`;

const DESENHOS = {
  pessoas: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4c2.2.8 3.5 2.6 3.5 5.6"/>',
  lupa: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5.5 5.5"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.5" r="3.7"/>',
  reiniciar: '<path d="M4 4v6h6"/><path d="M4.6 10A8 8 0 1 1 4 14"/>',
  esquerda: '<path d="M20 12H4M11 5l-7 7 7 7"/>',
  direita: '<path d="M4 12h16M13 5l7 7-7 7"/>',
  curtir: '<path d="M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.500 2c0 6-8.500 11-8.500 11z"/>',
  comentario: '<path d="M3 4h18v13H11l-5 4v-4H3z"/>',
  repetir: '<path d="M4 11V7h14M15 3.500 18.500 7 15 10.500M20 13v4H6M9 20.500 5.500 17 9 13.500"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  menos: '<path d="M5 12h14"/>',
  enquadrar: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  fechar: '<path d="m5 5 14 14M19 5 5 19"/>',
  acoes: '<g fill="currentColor" stroke="none"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></g>',
  tocar: '<path d="M7 4.500v15l12.500-7.500z" fill="currentColor"/>',
  pausar: '<path d="M8 5v14M16 5v14" stroke-width="4"/>',
  volume: '<path d="M4 9.500v5h4l5 4v-13l-5 4zM16.500 9a4.500 4.500 0 0 1 0 6"/>',
  encaminhada: '<path d="M10 5l6 6-6 6v-3.500c-4 0-6.500 1.200-8 4 0-5 2.500-8.500 8-9zM16 5l6 6-6 6"/>',
  seta: '<path d="m6 9 6 6 6-6"/>',
  encaminhar: '<path d="M13 5l7 6.500-7 6.500v-4c-5 0-8 1.500-9.500 5 0-6 3-10 9.500-10z"/>',
  relogio: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
  inicio: '<path d="M4 11 12 4l8 7v9h-5.500v-6h-5v6H4z"/>',
  calendario: '<path d="M4 6h16v14H4zM4 10.500h16M8.500 3.500V7M15.500 3.500V7"/>',
  local: '<path d="M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  pagina: '<path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6"/>',
  comparar: '<path d="M3.500 5h7v14h-7zM13.500 5h7v14h-7z"/>',
  noticias: '<path d="M3 5h15v14H5a2 2 0 0 1-2-2zM18 9h3v8a2 2 0 0 1-2 2M6.500 9h8M6.500 12.500h8M6.500 16h5"/>'
};
const ic = n => `<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DESENHOS[n]}</svg>`;

// Textos com links internos: [[texto|pagina:id]]
const rico = s => esc(s).replace(/\[\[(.+?)\|(\w+):([\w-]+)\]\]/g, (_, t, v, id) => `<button type="button" class="ligacao" data-acao="ir" data-valor="${v}:${id}">${t}</button>`);

/* ================= Estado e navegação ================= */
const CHAVE = "antes-de-compartilhar";
const RAIZ = { rede: { v: "inicio" }, pesquisa: { v: "busca" }, creditos: { v: "creditos" } };
const novoEstado = () => ({
  area: "rede",
  pilhas: { rede: [{ ...RAIZ.rede }], pesquisa: [{ ...RAIZ.pesquisa }], creditos: [{ ...RAIZ.creditos }] },
  frente: { rede: [], pesquisa: [], creditos: [] }
});
const novaMemoria = () => ({ transcricoes: {}, visitas: [], sincronia: true, curtidas: {}, respostas: {}, todos: {}, ordem: "relevantes" });
let nav = novoEstado(), memoria = novaMemoria();
const copia = o => JSON.parse(JSON.stringify(o));
const atual = () => nav.pilhas[nav.area][nav.pilhas[nav.area].length - 1];

const salvar = () => { try { sessionStorage.setItem(CHAVE, JSON.stringify({ nav, memoria })); } catch (e) { /* segue sem salvar */ } };
const gravarHistorico = modo => { try { history[modo]({ nav: copia(nav) }, ""); } catch (e) { /* navegação interna continua */ } };

const main = $("#conteudo");
const focaveis = () => $$("button,a[href],input,select,[tabindex='0']", main);
let trava = false;
function guardarPosicao() {
  const e = atual();
  e.rolagem = Math.round(scrollY);
  const i = focaveis().indexOf(document.activeElement);
  if (i >= 0) e.foco = i;
}
function navegar(mudanca) {
  guardarPosicao();
  gravarHistorico("replaceState");
  mudanca();
  gravarHistorico("pushState");
  desenhar();
}
function abrir(area, vista) {
  navegar(() => { nav.area = area; nav.pilhas[area].push(vista); nav.frente[area] = []; registrarVisita(vista); });
}
function voltar() {
  const p = nav.pilhas[nav.area];
  if (p.length < 2) return;
  navegar(() => nav.frente[nav.area].push(p.pop()));
}
function avancar() {
  const f = nav.frente[nav.area];
  if (f.length) navegar(() => nav.pilhas[nav.area].push(f.pop()));
}
function irParaArea(area) {
  if (area === nav.area) {
    if (atual().v === RAIZ[area].v) { scrollTo(0, 0); return; }
    abrir(area, { ...RAIZ[area] });
  } else navegar(() => { nav.area = area; });
}
addEventListener("popstate", e => {
  const aberta = $("dialog[open]");
  if (aberta) { aberta.close(); gravarHistorico("pushState"); return; }
  if (e.state && e.state.nav) { nav = copia(e.state.nav); desenhar(); }
});
let espera;
addEventListener("scroll", () => {
  if (trava || $("dialog[open]")) return;
  clearTimeout(espera);
  espera = setTimeout(() => { atual().rolagem = Math.round(scrollY); salvar(); gravarHistorico("replaceState"); }, 400);
}, { passive: true });

function registrarVisita(v) {
  let item;
  if (v.v === "resultados") item = { tipo: "lupa", texto: v.q, vista: { v: "resultados", q: v.q } };
  else if (v.v === "imagem") item = { tipo: "camera", texto: "Pesquisa por imagem", vista: { v: "imagem", ordem: "relevancia", pronto: true } };
  else if (v.v === "pagina") { const p = paginas.get(v.id); item = { tipo: "pagina", texto: `${p.titulo} · ${SITES[p.site].nome}`, vista: { v: "pagina", id: v.id } }; }
  if (!item) return;
  memoria.visitas = [item, ...memoria.visitas.filter(x => x.texto !== item.texto || x.tipo !== item.tipo)];
}

function desenhar() {
  clearTimeout(espera);
  trava = true;
  const e = atual();
  main.innerHTML = VISTAS[e.v](e);
  document.body.dataset.vista = e.v; // cabeçalho grande só na página inicial
  $$("[data-acao=area]").forEach(b => b.dataset.valor === nav.area ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  Som.atualizar();
  if (Som.tocando && !$("[data-som]", main)) Som.pausar();
  const alvo = e.ancora && $("#" + e.ancora);
  const elemento = e.foco != null ? focaveis()[e.foco] : null;
  (elemento || main).focus({ preventScroll: true });
  if (e.rolagem != null) scrollTo(0, e.rolagem);
  else if (alvo) alvo.scrollIntoView();
  else scrollTo(0, 0);
  delete e.ancora;
  requestAnimationFrame(() => { trava = false; });
  const h = $("h1", main);
  $("#aviso").textContent = h ? h.textContent : "";
  if (e.v === "imagem" && !e.pronto) carregarImagens(e);
  salvar();
}
// Atualiza a vista atual sem mover a página (abas, ordenação, transcrição).
function redesenhar() { guardarPosicao(); desenhar(); }

/* ================= Componentes ================= */
function avatar(p, grande) {
  const a = p.avatar, c = grande ? " grande" : "";
  if (a.tipo === "padrao") return `<span class="avatar padrao${c}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9.500" r="4"/><path d="M4 24c0-6 3.500-9 8-9s8 3 8 9z"/></svg></span>`;
  return `<span class="avatar${c}" style="background:${a.cor}" aria-hidden="true">${a.tipo === "noticias" ? ic("noticias") : esc(a.valor)}</span>`;
}
const perfilBotao = (p, classe, conteudo, extra = "") => `<button type="button" class="${classe}" data-acao="ir" data-valor="perfil:${p.id}"${extra}>${conteudo}</button>`;
const avatarBotao = p => perfilBotao(p, "avatar-botao", avatar(p), ' tabindex="-1" aria-hidden="true"');
// Cabeçalho de publicação: avatar e nome abrem o perfil; a data abre a publicação.
const autoria = (p, data, destino, prefixo = "") => `<header class="autor">${avatarBotao(p)}<div>${perfilBotao(p, "autor-nome", esc(p.nome))}
  <p class="autor-sub"><span>@${esc(p.usuario)}</span> · ${destino ? `<button type="button" class="data" data-acao="ir" data-valor="${destino}">${prefixo}${tempo(data)}</button>` : prefixo + tempo(data)}</p></div></header>`;

const imagem = () => `<img src="${MIDIAS.foto.src}" width="${MIDIAS.foto.largura}" height="${MIDIAS.foto.altura}" alt="${esc(MIDIAS.foto.alt)}">`;
const creditoBotao = () => `<button type="button" class="credito" data-acao="credito-foto">${MIDIAS.foto.credito}</button>`;
// O crédito aparece junto à foto só nas páginas documentais (comCredito).
const foto = comCredito => `<div class="foto-bloco"><button type="button" class="foto" data-acao="ampliar"${comCredito ? ' data-valor="credito"' : ""}><span class="so-leitor">Ampliar foto. </span>${imagem()}</button>${comCredito ? creditoBotao() : ""}</div>`;

const ONDA = Array.from({ length: 44 }, (_, i) => 16 + Math.round(Math.abs(Math.sin(i * 1.7) * 38 + Math.sin(i * .55) * 34)));
function audio(chave) {
  const aberta = !!memoria.transcricoes[chave];
  return `<section class="audio" data-som aria-label="Mensagem de voz">
    <p class="audio-topo">${ic("encaminhada")}${MIDIAS.audio.rotulo}</p>
    <div class="audio-linha">
      <button type="button" class="tocar" data-acao="tocar" aria-label="Reproduzir áudio">${ic("tocar")}</button>
      <div class="onda"><div class="onda-barras" aria-hidden="true">${ONDA.map(h => `<i style="height:${h}%"></i>`).join("")}</div><input type="range" class="posicao" min="0" max="1000" value="0" aria-label="Posição do áudio"></div>
      <button type="button" class="velocidade" data-acao="velocidade">1×</button>
    </div>
    <div class="audio-pe"><span class="tempo">0:00</span>
      <label class="volume">${ic("volume")}<span class="so-leitor">Volume</span><input type="range" class="nivel" min="0" max="100" value="100"></label>
      <button type="button" class="abrir-texto" data-acao="transcricao" data-valor="${chave}" aria-expanded="${aberta}">Transcrição${ic("seta")}</button></div>
    <p class="indisponivel" hidden>Reprodução indisponível neste navegador.</p>
    <p class="transcricao"${aberta ? "" : " hidden"}>${esc(MIDIAS.audio.transcricao)}</p>
  </section>`;
}

/* Curtir é uma interação local: muda só nesta tela e volta ao normal ao reiniciar. */
const totalCurtidas = (id, n) => (n || 0) + (memoria.curtidas[id] ? 1 : 0);
const textoCurtidas = (id, n, curto) => { const t = totalCurtidas(id, n); return curto ? (t ? num(t) : "") : plural(t, "curtida", "curtidas"); };
const curtir = (id, n, curto) => { const t = totalCurtidas(id, n); return `<button type="button" class="${curto ? "curtir-mini" : "numero"}" data-acao="curtir" data-valor="${id}" data-n="${n || 0}"${curto ? " data-curto" : ""} aria-pressed="${!!memoria.curtidas[id]}">${ic("curtir")}<span class="so-leitor">Curtir${curto ? " comentário" : ""}. </span><span class="quantia">${textoCurtidas(id, n, curto)}</span>${curto && t ? '<span class="so-leitor"> curtidas</span>' : ""}</button>`; };

const comentariosDe = id => COMENTARIOS.filter(c => c.post === id).sort((a, b) => a.data.localeCompare(b.data));
const republicacoesDe = id => REPUBLICACOES.filter(r => r.de === id).sort((a, b) => a.data.localeCompare(b.data));

function numeros(p, aberta) {
  const c = comentariosDe(p.id).length, r = republicacoesDe(p.id).length;
  const tc = ic("comentario") + plural(p.comentarios, "comentário", "comentários"), tr = ic("repetir") + plural(p.compartilhamentos, "compartilhamento", "compartilhamentos");
  return `<div class="numeros">${curtir(p.id, p.curtidas)}
    ${c ? `<button type="button" class="numero" data-acao="${aberta ? "rolar-comentarios" : "ir"}" data-valor="post:${p.id}">${tc}</button>` : `<span class="numero">${tc}</span>`}
    ${r ? `<button type="button" class="numero" data-acao="ir" data-valor="republicacoes:${p.id}">${tr}</button>` : `<span class="numero">${tr}</span>`}
  </div>`;
}
function publicacao(p, aberta) {
  return `<article class="cartao">
    ${autoria(perfis.get(p.autor), p.data, aberta ? "" : "post:" + p.id)}
    <p class="texto">${esc(p.texto)}</p>
    ${p.foto ? foto() : ""}
    ${p.audio ? audio(p.id) : ""}
    ${numeros(p, aberta)}
  </article>`;
}
function republicacao(r) {
  const o = publicacoes.get(r.de), a = perfis.get(o.autor), m = r.mostra;
  return `<article class="cartao">
    ${autoria(perfis.get(r.autor), r.data, "", "republicou em ")}
    ${r.texto ? `<p class="texto">${esc(r.texto)}</p>` : ""}
    <div class="citada">
      ${autoria(a, o.data, "post:" + o.id, "publicação original: ")}
      ${m.includes("texto") ? `<p class="texto">${esc(o.texto)}</p>` : ""}
      ${m.includes("foto") && o.foto ? foto() : ""}
      ${m.includes("audio") && o.audio ? audio(r.id) : ""}
    </div>
    <div class="numeros">${curtir(r.id, r.curtidas)}</div>
  </article>`;
}

/* Comentários e respostas */
const INICIAIS = 8;
const porUsuario = new Map(PERFIS.map(p => [p.usuario, p]));
const comMencoes = t => esc(t).replace(/@([\w.]*\w)/g, (x, u) => porUsuario.has(u) ? perfilBotao(porUsuario.get(u), "mencao", x) : x);
const respostasDe = c => comentariosDe(c.post).filter(x => x.em === c.id);
const ORDENS = {
  relevantes: ["Mais relevantes", (a, b) => b.peso - a.peso || a.c.data.localeCompare(b.c.data)],
  recentes: ["Mais recentes", (a, b) => b.c.data.localeCompare(a.c.data)],
  antigos: ["Mais antigos", (a, b) => a.c.data.localeCompare(b.c.data)]
};
function comentario(c, p) {
  const a = perfis.get(c.autor), rs = respostasDe(c), aberto = !!memoria.respostas[c.id];
  const rotulo = aberto ? "Ocultar respostas" : `Ver ${plural(rs.length, "resposta", "respostas")}`;
  return `<li class="comentario" id="${c.id}" tabindex="-1">${avatarBotao(a)}<div>
    <p class="linha">${perfilBotao(a, "usuario", esc(a.usuario))}<time datetime="${c.data}">${c.data.slice(0, 10) === p.data.slice(0, 10) ? hora(c.data) : quando(c.data)}</time></p>
    <p class="fala">${comMencoes(c.texto)}</p>
    <div class="acoes">${curtir(c.id, c.curtidas, true)}${rs.length ? `<button type="button" class="ver-respostas" data-acao="respostas" data-valor="${c.id}" aria-expanded="${aberto}">${rotulo}</button>` : ""}</div>
    ${rs.length ? `<ul class="respostas"${aberto ? "" : " hidden"}>${rs.map(r => comentario(r, p)).join("")}</ul>` : ""}</div></li>`;
}
function conteudoComentarios(p) {
  const todos = comentariosDe(p.id);
  const l = todos.filter(c => !c.em).map(c => ({ c, peso: (c.curtidas || 0) + respostasDe(c).length * 5 })).sort(ORDENS[memoria.ordem][1]);
  const visiveis = memoria.todos[p.id] ? l : l.slice(0, INICIAIS);
  return `<div class="comentarios-topo"><h2 class="titulo-secao">Comentários</h2>${l.length > 1 ? `<label class="ordenar"><span class="so-leitor">Ordenar comentários</span><select id="ordem-comentarios" data-post="${p.id}">${Object.entries(ORDENS).map(([k, [t]]) => `<option value="${k}"${k === memoria.ordem ? " selected" : ""}>${t}</option>`).join("")}</select></label>` : ""}</div>
    <ul class="comentarios">${visiveis.map(x => comentario(x.c, p)).join("")}</ul>
    ${visiveis.length < l.length ? `<button type="button" class="mais-comentarios" data-acao="mais-comentarios" data-valor="${p.id}">Ver mais comentários</button>` : todos.length < p.comentarios ? `<p class="nota">Seleção de ${todos.length} dos ${num(p.comentarios)} comentários</p>` : ""}`;
}
const listaComentarios = p => comentariosDe(p.id).length ? `<section class="area-comentarios" id="comentarios" tabindex="-1" aria-label="Comentários">${conteudoComentarios(p)}</section>` : "";
const atualizarComentarios = id => { $("#comentarios").innerHTML = conteudoComentarios(publicacoes.get(id)); salvar(); };
const botaoVoltar = () => nav.pilhas[nav.area].length > 1 ? `<button type="button" class="voltar" data-acao="voltar">${ic("esquerda")}Voltar</button>` : "";

/* ================= Vistas: rede social ================= */
const rede = html => `<div class="area-rede">${html}</div>`;
const VISTAS = {
  inicio() {
    const p = publicacoes.get(ID_PUBLICACAO_PRINCIPAL);
    return rede(`<h1 class="so-leitor">Rede social ${REDE.nome}</h1>
      <p class="intro">${esc(SIMULACAO.mensagemInicial)}</p>
      <div class="duas">
        <div class="pilha">${publicacao(p, true)}</div>
        <div class="pilha">${listaComentarios(p)}</div>
      </div>
      <section class="pilha" style="margin-top:32px"><h2 class="titulo-secao">Mais publicações</h2>
      <div class="duas" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))">${PUBLICACOES_NO_INICIO.map(id => publicacao(publicacoes.get(id))).join("")}</div></section>`);
  },
  post({ id }) {
    const p = publicacoes.get(id), c = listaComentarios(p);
    return rede(`${botaoVoltar()}<h1 class="so-leitor">Publicação de ${esc(perfis.get(p.autor).nome)}</h1><div class="duas"><div>${publicacao(p, true)}</div>${c}</div>`);
  },
  repost({ id }) {
    const r = republicacoes.get(id);
    return rede(`${botaoVoltar()}<h1 class="so-leitor">Republicação de ${esc(perfis.get(r.autor).nome)}</h1><div style="max-width:720px">${republicacao(r)}</div>`);
  },
  republicacoes({ id }) {
    const p = publicacoes.get(id), l = republicacoesDe(id);
    return rede(`${botaoVoltar()}<div class="pilha" style="max-width:720px"><div><h1 style="font-size:26px">Republicações</h1>
      <p class="nota">Publicação de ${esc(perfis.get(p.autor).nome)}, ${quando(p.data)}. Seleção de ${l.length} dos ${plural(p.compartilhamentos, "compartilhamento", "compartilhamentos")}.</p></div>
      ${l.map(republicacao).join("")}</div>`);
  },
  perfil(e) {
    const p = perfis.get(e.id), aba = e.aba || "publicacoes";
    const recente = (a, b) => b.data.localeCompare(a.data);
    const pubs = PUBLICACOES.filter(x => x.autor === p.id).sort(recente);
    const coms = COMENTARIOS.filter(x => x.autor === p.id).sort(recente);
    const reps = REPUBLICACOES.filter(x => x.autor === p.id).sort(recente);
    const conteudo = {
      publicacoes: pubs.map(x => publicacao(x)).join("") || '<p class="nota">Nenhuma publicação.</p>',
      comentarios: coms.map(c => { const o = publicacoes.get(c.post), a = perfis.get(o.autor), r = c.em && perfis.get(COMENTARIOS.find(x => x.id === c.em).autor); return `<article class="cartao comentario-perfil"><p class="nota">${r ? `Em resposta a @${esc(r.usuario)} · ` : ""}${tempo(c.data)}</p><p class="texto">${comMencoes(c.texto)}</p>
        <button type="button" class="contexto-comentario" data-acao="ver-comentario" data-valor="${c.id}"><b>${esc(a.nome)}</b> ${esc(o.texto.split("\n")[0])}</button>${curtir(c.id, c.curtidas, true)}</article>`; }).join("") || '<p class="nota">Nenhum comentário.</p>',
      republicacoes: reps.map(republicacao).join("") || '<p class="nota">Nenhuma republicação.</p>'
    }[aba];
    return rede(`${botaoVoltar()}<div class="perfil">
      <section class="cartao perfil-dados">${avatar(p, true)}<h1>${esc(p.nome)}</h1><p class="nota">@${esc(p.usuario)}</p>
        ${p.bio ? `<p style="margin-top:10px">${esc(p.bio)}</p>` : ""}
        <ul><li>${ic("pessoas")}<span><b>${num(p.seguidores)}</b> ${p.seguidores === 1 ? "seguidor" : "seguidores"}</span></li><li>${ic("direita")}<span>Seguindo <b>${num(p.seguindo)}</b></span></li>
        <li>${ic("calendario")}Conta criada em ${p.criacao}</li>${p.local ? `<li>${ic("local")}${esc(p.local)}</li>` : ""}</ul></section>
      <section><div class="abas" role="tablist" aria-label="Atividade do perfil">${[["publicacoes", "Publicações"], ["comentarios", "Comentários"], ["republicacoes", "Republicações"]].map(([k, t]) => `<button type="button" role="tab" id="aba-${k}" aria-controls="painel" class="aba" aria-selected="${k === aba}" tabindex="${k === aba ? 0 : -1}" data-acao="aba" data-valor="${k}">${t}</button>`).join("")}</div>
        <div class="pilha" id="painel" role="tabpanel" aria-labelledby="aba-${aba}">${conteudo}<p class="nota">Atividade recente</p></div></section>
    </div>`);
  },

  /* ================= Vistas: pesquisa ================= */
  busca: () => navegador(BUSCADOR.endereco, `<div class="folha"><div class="inicio-busca"><h1>${BUSCADOR.nome}</h1>${caixa("")}</div></div>`),
  resultados({ q }) {
    const l = pesquisar(q);
    return navegador(`${BUSCADOR.endereco}/pesquisa?q=${q}`, `<div class="folha"><h1 class="so-leitor">Resultados para ${esc(q)}</h1>${caixa(q)}
      ${l.length ? `<ul class="resultados">${l.map(p => { const s = SITES[p.site]; return `<li>
        <span class="fonte"><b>${esc(s ? s.nome : p.fonte)}</b> <span>${esc(s ? s.endereco + (p.caminho ? "/" + p.caminho : "") : p.endereco)}</span></span>
        <button type="button" class="res-titulo" data-acao="resultado" data-valor="${p.id}">${esc(p.titulo)}</button>
        <p><span class="res-data">${quando(p.data)}.</span> ${esc(p.resumo)}</p></li>`; }).join("")}</ul>` : '<p style="margin-top:28px">Nenhum resultado encontrado. Experimente outros termos.</p>'}</div>`);
  },
  imagem(e) {
    const ordem = e.ordem || "relevancia";
    const l = [...RESULTADOS_IMAGEM];
    if (ordem !== "relevancia") l.sort((a, b) => (ordem === "antigas" ? 1 : -1) * a.data.localeCompare(b.data));
    return navegador(`${BUSCADOR.endereco}/imagem`, `<div class="folha"><h1 class="so-leitor">Resultados da pesquisa por imagem</h1>${caixa("")}
      ${e.pronto ? `<div class="busca-imagem">
        <div class="pesquisada"><div><p class="titulo-secao" style="margin-bottom:8px">Imagem pesquisada</p><button type="button" class="foto" data-acao="ampliar"><span class="so-leitor">Ampliar foto. </span>${imagem()}</button></div></div>
        <div><div class="ordem"><h2 class="titulo-secao">Páginas com esta imagem</h2><label>Ordenar: <select id="ordem">${[["relevancia", "Por relevância"], ["antigas", "Mais antigas"], ["recentes", "Mais recentes"]].map(([k, t]) => `<option value="${k}"${k === ordem ? " selected" : ""}>${t}</option>`).join("")}</select></label></div>
        <ul class="res-imagens">${l.map(r => `<li><button type="button" class="foto" style="cursor:pointer;align-self:start" data-acao="resultado-imagem" data-valor="${r.id}"><span class="so-leitor">Abrir página de ${esc(r.fonte)}. </span><img src="${MIDIAS.foto.src}" width="${MIDIAS.foto.largura}" height="${MIDIAS.foto.altura}" alt=""></button>
          <div><span class="fonte"><b>${esc(r.fonte)}</b> <span>${r.endereco}</span></span><button type="button" class="res-titulo" data-acao="resultado-imagem" data-valor="${r.id}">${esc(r.titulo)}</button>
          <p><span class="res-data">${quando(r.data)}.</span> ${esc(r.resumo)}</p><button type="button" class="botao claro" data-acao="comparar" data-valor="${r.id}">${ic("comparar")}Comparar imagens</button></div></li>`).join("")}</ul></div>
      </div>` : '<div class="carregando" role="status"><p>Pesquisando imagem…</p><div class="trilho"><i></i></div></div>'}</div>`);
  },
  pagina({ id }) {
    const p = paginas.get(id), s = SITES[p.site];
    const topo = `<header class="site-topo" style="background:${s.cor}"><div><strong>${esc(s.nome)}</strong>${esc(s.sub)}</div></header>`;
    const pe = `<footer class="site-pe">${rico(RODAPES[s.rodape])}</footer>`;
    let corpo;
    if (p.tipo === "registro") corpo = registro(p);
    else {
      const blocos = p.corpo.map(b => typeof b === "string" ? `<p>${rico(b)}</p>` : b.foto ? `<div>${foto(true)}<p class="legenda">${esc(b.legenda)}</p></div>` : `<ul>${b.lista.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("");
      corpo = p.tipo === "portal"
        ? `<div class="materia"><h1>Comunicados e notícias</h1>${blocos}<ul class="portal">${p.itens.map(i => { const x = paginas.get(i); return `<li><button type="button" class="res-titulo" data-acao="ir" data-valor="pagina:${i}">${esc(x.titulo)}</button><p class="nota">${quando(x.data)}</p></li>`; }).join("")}</ul></div>`
        : `<article class="materia"><h1>${esc(p.titulo)}</h1><p class="nota">${p.autoria ? esc(p.autoria) + ". " : ""}${quando(p.data)}</p>${blocos}${p.site === "escola" ? '<p><button type="button" class="ligacao" data-acao="ir" data-valor="pagina:escola">Todos os comunicados e notícias</button></p>' : ""}</article>`;
    }
    return navegador(`${s.endereco}${p.caminho ? "/" + p.caminho : ""}`, `${topo}<div class="folha">${corpo}</div>${pe}`);
  },
  historico: () => navegador(`${BUSCADOR.endereco}/historico`, `<div class="folha"><h1 style="font-size:28px">Histórico</h1>
    ${memoria.visitas.length ? `<ul class="historico">${memoria.visitas.map((x, i) => `<li><button type="button" data-acao="visita" data-valor="${i}">${ic(x.tipo)}<span>${esc(x.texto)}</span></button></li>`).join("")}</ul>` : '<p style="margin-top:14px">Nenhuma página visitada.</p>'}</div>`),

  /* ================= Vista: créditos ================= */
  creditos() {
    const f = REGISTRO_FOTO, m = MIDIAS.foto;
    const menor = m.real && m.real[0] < m.larguraOriginal;
    return `<div class="area-creditos"><div class="creditos">
      <h1 class="so-leitor">Créditos</h1>
      <h2 style="margin:0">Sobre esta atividade</h2>
      <p>Este ambiente foi desenvolvido para fins educacionais, com o objetivo de incentivar a investigação crítica de conteúdos que circulam na internet.</p>
      <p>Os perfis, comentários, publicações locais, comunicados institucionais e páginas simuladas foram criados para esta atividade.</p>
      <p>A fotografia utilizada na investigação é um registro documental autêntico, disponibilizado sob uma licença Creative Commons.</p>
      <p>O ambiente combina elementos fictícios e recursos documentais para possibilitar a discussão sobre a circulação de informações em diferentes contextos.</p>
      <h2 id="credito-foto">Créditos da fotografia</h2>
      <dl class="ficha">
        <dt>Título original</dt><dd lang="en">${f.titulo}</dd>
        <dt>Autoria</dt><dd>${f.autor}</dd>
        <dt>Fonte</dt><dd><a href="${f.urlFonte}" target="_blank" rel="noopener noreferrer">Wikimedia Commons<span class="so-leitor"> (abre em nova aba)</span></a></dd>
        <dt>Licença</dt><dd><a href="${f.urlLicenca}" target="_blank" rel="noopener noreferrer license">${f.licenca}<span class="so-leitor"> (abre em nova aba)</span></a></dd>
        <dt>Alterações</dt><dd>Fotografia reproduzida sem alterações em seu conteúdo visual.${menor ? ` Arquivo redimensionado de ${m.larguraOriginal} × ${m.alturaOriginal} para ${m.real[0]} × ${m.real[1]} pixels.` : ""}</dd>
      </dl>
      <p>A utilização desta fotografia não implica apoio ou endosso de seu autor às afirmações apresentadas nas publicações fictícias desta atividade.</p>
    </div></div>`;
  }
};

/* ================= Pesquisa ================= */
function navegador(endereco, html) {
  return `<div class="area-pesquisa"><div class="navegador"><div class="barra">
    <button type="button" data-acao="voltar" aria-label="Voltar"${nav.pilhas.pesquisa.length > 1 ? "" : " disabled"}>${ic("esquerda")}</button>
    <button type="button" data-acao="avancar" aria-label="Avançar"${nav.frente.pesquisa.length ? "" : " disabled"}>${ic("direita")}</button>
    <button type="button" data-acao="nova-busca" aria-label="Página inicial da pesquisa">${ic("inicio")}</button>
    <div class="endereco"><span class="so-leitor">Endereço: </span>${esc(endereco)}</div>
    <button type="button" data-acao="historico" aria-label="Histórico">${ic("relogio")}<span class="rotulo">Histórico</span></button>
  </div>${html}</div></div>`;
}
const caixa = q => `<form class="busca" role="search"><div class="campo"><input type="search" id="termo" name="q" value="${esc(q)}" aria-label="Pesquisar" placeholder="Pesquisar" autocomplete="off" autocapitalize="none" enterkeyhint="search"><button type="button" data-acao="midias" aria-label="Pesquisar por imagem">${ic("camera")}</button></div><button type="submit" class="botao">Pesquisar</button></form>`;

const normal = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const singular = t => t.length < 4 ? t : t.replace(/coes$/, "cao").replace(/soes$/, "sao").replace(/oes$/, "ao").replace(/ns$/, "m").replace(/([rz])es$/, "$1").replace(/([^s])s$/, "$1");
const palavras = s => normal(s).split(" ").filter(Boolean).map(singular);
const grupos = SINONIMOS.map(g => g.map(singular));
const ignoradas = new Set(PALAVRAS_IGNORADAS);
let indice;
function pesquisar(q) {
  indice = indice || PAGINAS.map(p => ({ p, campos: [[palavras(p.titulo), 6], [palavras((SITES[p.site] || { nome: p.fonte }).nome + " " + (SITES[p.site] ? SITES[p.site].endereco : "")), 4], [palavras(p.termos), 3], [palavras(p.resumo), 2], [palavras(p.corpo.map(b => typeof b === "string" ? b.replace(/\|\w+:[\w-]+/g, "") : b.legenda || b.lista.join(" ")).join(" ")), 1]] }));
  let termos = normal(q).split(" ").filter(t => t && !ignoradas.has(t)).map(singular);
  termos = [...new Set(termos)];
  if (!termos.length) return [];
  const bate = (lista, t) => {
    if (lista.includes(t)) return 1;
    if (t.length >= 4 && lista.some(x => x.startsWith(t) || (x.length >= 5 && t.startsWith(x)))) return .7;
    const g = grupos.find(g => g.some(x => x === t || (t.length >= 5 && x.startsWith(t))));
    return g && lista.some(x => g.includes(x)) ? .6 : 0;
  };
  return indice.map(({ p, campos }) => {
    let soma = 0, achados = 0;
    for (const t of termos) {
      const v = campos.reduce((s, [l, peso]) => s + bate(l, t) * peso, 0);
      if (v) { achados++; soma += v; }
    }
    const cobertura = achados / termos.length;
    return { p, cobertura, nota: soma * cobertura * cobertura };
  }).filter(r => r.cobertura >= .34).sort((a, b) => b.nota - a.nota || b.p.data.localeCompare(a.p.data)).slice(0, 12).map(r => r.p);
}
function carregarImagens(e) {
  setTimeout(() => { e.pronto = true; if (atual() === e) { gravarHistorico("replaceState"); redesenhar(); $("#aviso").textContent = "Resultados da pesquisa por imagem carregados"; } }, 900);
}
function registro(p) {
  const f = REGISTRO_FOTO;
  return `<article class="registro"><div><h1 lang="en">${f.titulo}</h1><p style="margin-top:8px">${f.traducao}</p></div>
    ${foto(true)}
    <p>${p.corpo[0]}</p>
    <dl class="ficha">
      <dt>Escola</dt><dd lang="en">${f.escola}</dd>
      <dt>Localização</dt><dd>${f.local}</dd>
      <dt>País</dt><dd>${f.pais}</dd>
      <dt>Data do acontecimento</dt><dd>${diaCurto(f.dataAcontecimento)}</dd>
      <dt>Data de publicação no repositório</dt><dd>${diaCurto(f.dataEnvio)}</dd>
      <dt>Autoria</dt><dd>${f.autor}</dd>
      <dt>Resolução original</dt><dd>${MIDIAS.foto.larguraOriginal} × ${MIDIAS.foto.alturaOriginal} pixels</dd>
      <dt>Licença</dt><dd><a href="${f.urlLicenca}" target="_blank" rel="noopener noreferrer license">${f.licenca}<span class="so-leitor"> (abre em nova aba)</span></a></dd>
      <dt>Registro documental</dt><dd><a href="${f.urlFonte}" target="_blank" rel="noopener noreferrer">Página do arquivo no Wikimedia Commons<span class="so-leitor"> (abre em nova aba)</span></a></dd>
    </dl></article>`;
}

/* ================= Áudio (arquivo em MIDIAS.audio.src) ================= */
const Som = (() => {
  const el = new Audio(), VELOCIDADES = [1, 1.5, 2];
  let pronto = false, falhou = false, tocando = false, veloz = 0, nivel = 1, quadro = 0;
  el.volume = .5; const volumeAjustavel = el.volume === .5; el.volume = 1;
  el.preload = "metadata";
  el.addEventListener("loadedmetadata", () => { pronto = true; el.playbackRate = VELOCIDADES[veloz]; atualizar(); });
  el.addEventListener("error", () => { falhou = true; tocando = false; atualizar(); });
  el.addEventListener("ended", () => { tocando = false; el.currentTime = 0; atualizar(); });
  el.addEventListener("pause", () => { if (tocando && !el.ended) { tocando = false; atualizar(); } });
  // Carrega o arquivo inteiro na memória, para a barra de posição funcionar em qualquer hospedagem.
  // Sem fetch (por exemplo, ao abrir o index.html direto do computador), usa o caminho do arquivo.
  fetch(MIDIAS.audio.src).then(r => { if (!r.ok) throw 0; return r.blob(); })
    .then(b => { el.src = URL.createObjectURL(b); })
    .catch(() => { el.src = MIDIAS.audio.src; });

  function passo() { if (tocando) { atualizar(); quadro = requestAnimationFrame(passo); } }
  function tocar() {
    if (falhou || !el.src) return;
    tocando = true; el.defaultPlaybackRate = el.playbackRate = VELOCIDADES[veloz];
    el.play().catch(() => { tocando = false; atualizar(); });
    cancelAnimationFrame(quadro); passo();
  }
  function pausar() { tocando = false; cancelAnimationFrame(quadro); el.pause(); atualizar(); }
  function mover(p) { if (pronto) { el.currentTime = Math.min(.995, p) * el.duration; atualizar(); } }
  const relogio = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  function atualizar() {
    const d = el.duration || 0, t = el.currentTime || 0, pos = d ? t / d : 0;
    for (const c of $$("[data-som]")) {
      const b = $(".tocar", c), estado = tocando ? "pausar" : "tocar";
      if (b.dataset.estado !== estado) { b.dataset.estado = estado; b.innerHTML = ic(estado); b.setAttribute("aria-label", tocando ? "Pausar áudio" : "Reproduzir áudio"); }
      b.disabled = falhou;
      const r = $(".posicao", c); r.disabled = falhou; r.value = Math.round(pos * 1000);
      r.setAttribute("aria-valuetext", `${relogio(t)} de ${relogio(d)}`);
      const n = Math.round(pos * ONDA.length);
      $$(".onda-barras i", c).forEach((x, i) => x.classList.toggle("lida", i < n));
      $(".tempo", c).textContent = tocando || t ? `${relogio(t)} / ${relogio(d)}` : relogio(d);
      const v = $(".velocidade", c), x = String(VELOCIDADES[veloz]).replace(".", ","); v.textContent = x + "×"; v.setAttribute("aria-label", `Velocidade de reprodução: ${x} vez${veloz ? "es" : ""}`); v.disabled = falhou;
      $(".indisponivel", c).hidden = !falhou;
      $(".volume", c).style.display = volumeAjustavel && !falhou ? "" : "none"; $(".nivel", c).value = nivel * 100;
    }
  }
  addEventListener("pagehide", pausar);
  return { atualizar, pausar, mover, alternar: () => tocando ? pausar() : tocar(),
    volume(v) { nivel = el.volume = v; atualizar(); },
    velocidade() { veloz = (veloz + 1) % VELOCIDADES.length; el.playbackRate = VELOCIDADES[veloz]; atualizar(); },
    zerar() { pausar(); veloz = 0; if (pronto) el.currentTime = 0; atualizar(); }, get tocando() { return tocando; } };
})();

/* ================= Ampliação da fotografia =================
   A imagem muda de tamanho de verdade (largura e altura), sem escala por CSS,
   para o navegador sempre redesenhar a partir do arquivo em alta resolução. */
class Ampliador {
  constructor(quadro, aoMudar) {
    this.q = quadro; this.aoMudar = aoMudar; this.img = $("img", quadro); this.z = 1; this.x = .5; this.y = .5; this.dedos = new Map();
    quadro.addEventListener("wheel", e => { e.preventDefault(); const p = this.ponto(e); this.zoom(this.z * Math.exp(-Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * .004), p); }, { passive: false });
    quadro.addEventListener("pointerdown", e => { if (e.button) return; try { quadro.setPointerCapture(e.pointerId); } catch (x) { /* sem captura */ } this.dedos.set(e.pointerId, this.ponto(e)); quadro.classList.add("arrastando"); });
    quadro.addEventListener("pointermove", e => {
      if (!this.dedos.has(e.pointerId)) return;
      const antes = [...this.dedos.values()], c0 = Ampliador.centro(antes), d0 = Ampliador.distancia(antes);
      this.dedos.set(e.pointerId, this.ponto(e));
      const depois = [...this.dedos.values()], c1 = Ampliador.centro(depois), d1 = Ampliador.distancia(depois);
      this.x -= (c1.x - c0.x) / this.w; this.y -= (c1.y - c0.y) / this.h;
      if (d0 && d1) this.zoom(this.z * d1 / d0, c1); else this.aplicar();
    });
    for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) quadro.addEventListener(t, e => { this.dedos.delete(e.pointerId); if (!this.dedos.size) quadro.classList.remove("arrastando"); });
    for (const t of ["gesturestart", "gesturechange"]) quadro.addEventListener(t, e => e.preventDefault());
    quadro.addEventListener("dblclick", e => this.zoom(this.z > 1.05 ? 1 : 2.5, this.ponto(e)));
    quadro.addEventListener("keydown", e => {
      const passo = 60, m = { ArrowLeft: [-passo, 0], ArrowRight: [passo, 0], ArrowUp: [0, -passo], ArrowDown: [0, passo] }[e.key];
      if (m) { this.x += m[0] / this.w; this.y += m[1] / this.h; this.aplicar(); }
      else if (e.key === "+" || e.key === "=") this.zoom(this.z * 1.4);
      else if (e.key === "-") this.zoom(this.z / 1.4);
      else if (e.key === "0") this.inicial();
      else return;
      e.preventDefault();
    });
    this.obs = new ResizeObserver(() => this.aplicar()); this.obs.observe(quadro);
    this.img.addEventListener("load", () => this.aplicar());
  }
  static centro(p) { return { x: p.reduce((s, a) => s + a.x, 0) / p.length, y: p.reduce((s, a) => s + a.y, 0) / p.length }; }
  static distancia(p) { return p.length > 1 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0; }
  ponto(e) { const r = this.q.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  get base() { const W = this.q.clientWidth, H = this.q.clientHeight, r = MIDIAS.foto.largura / MIDIAS.foto.altura; return Math.min(W, H * r); }
  get w() { return this.base * this.z; }
  get h() { return this.w * MIDIAS.foto.altura / MIDIAS.foto.largura; }
  get max() { return Math.max(4, (this.img.naturalWidth || 2500) * 2 / this.base); }
  // (x, y): ponto da foto, de 0 a 1, que fica no centro do quadro
  zoom(z, p) {
    const W = this.q.clientWidth, H = this.q.clientHeight; p = p || { x: W / 2, y: H / 2 };
    const fx = this.x + (p.x - W / 2) / this.w, fy = this.y + (p.y - H / 2) / this.h;
    this.z = Math.min(this.max, Math.max(1, z));
    this.x = fx - (p.x - W / 2) / this.w; this.y = fy - (p.y - H / 2) / this.h;
    this.aplicar();
  }
  inicial() { this.z = 1; this.x = this.y = .5; this.aplicar(); }
  aplicar(silencioso) {
    const W = this.q.clientWidth, H = this.q.clientHeight; if (!W || !H) return;
    const lim = (v, total, vista) => total <= vista ? .5 : Math.min(1 - vista / 2 / total, Math.max(vista / 2 / total, v));
    this.x = lim(this.x, this.w, W); this.y = lim(this.y, this.h, H);
    Object.assign(this.img.style, { width: this.w + "px", height: this.h + "px", left: W / 2 - this.x * this.w + "px", top: H / 2 - this.y * this.h + "px" });
    if (!silencioso && this.aoMudar) this.aoMudar(this);
  }
  imitar(o) { this.z = o.z; this.x = o.x; this.y = o.y; this.aplicar(true); }
  fim() { this.obs.disconnect(); }
}
const quadroHtml = rotulo => `<div class="quadro" tabindex="0" role="group" aria-label="${rotulo}. Use as setas para mover e as teclas mais, menos e zero para o zoom.">${imagem()}</div>`;
const zoomHtml = i => `<div class="zoom"><button type="button" class="quadrado" data-zoom="menos" data-n="${i}" aria-label="Diminuir zoom">${ic("menos")}</button><button type="button" class="quadrado" data-zoom="mais" data-n="${i}" aria-label="Aumentar zoom">${ic("mais")}</button><button type="button" class="quadrado" data-zoom="inicial" data-n="${i}" aria-label="Voltar ao enquadramento inicial">${ic("enquadrar")}</button></div>`;
let ampliadores = [];
function botoesZoom(d) {
  $$("[data-zoom]", d).forEach(b => { const a = ampliadores[b.dataset.n]; if (a) b.disabled = b.dataset.zoom === "mais" ? a.z >= a.max - .001 : a.z <= 1.001; });
}
function abrirJanela(d, html) {
  d.innerHTML = html; d.showModal(); document.documentElement.style.overflow = "hidden";
}
$$("dialog").forEach(d => {
  d.addEventListener("close", () => { document.documentElement.style.overflow = ""; ampliadores.forEach(a => a.fim()); ampliadores = []; d.innerHTML = ""; });
  d.addEventListener("cancel", e => { const m = $(".menu:not([hidden])", d); if (m) { e.preventDefault(); menu(false); } });
  d.addEventListener("click", e => { if (e.target === d && d.classList.contains("janela")) d.close(); });
});
const topoTela = (titulo, extra = "") => `<div class="tela-topo">${titulo ? `<h2>${titulo}</h2>` : ""}<div class="direita">${extra}<button type="button" class="quadrado" data-acao="fechar" aria-label="Fechar">${ic("fechar")}</button></div></div>`;

function ampliar(comCredito) {
  const d = $("#d-foto");
  abrirJanela(d, `${topoTela("", `<button type="button" class="quadrado" data-acao="menu" aria-haspopup="true" aria-expanded="false" aria-label="Mais ações">${ic("acoes")}</button>
      <div class="menu" hidden><button type="button" data-acao="pesquisar-foto">${ic("camera")}Pesquisar por imagem</button>${comCredito ? `<button type="button" data-acao="credito-foto">${ic("pagina")}Créditos da foto</button>` : ""}</div>`)}
    ${quadroHtml("Fotografia ampliada")}<p class="so-leitor">Descrição da fotografia: ${esc(MIDIAS.foto.descricao)}</p>
    <div class="tela-pe">${comCredito ? creditoBotao() : ""}${zoomHtml(0)}</div>`);
  ampliadores = [new Ampliador($(".quadro", d), () => botoesZoom(d))];
}
function menu(aberto) {
  const d = $("#d-foto"), m = $(".menu", d), b = $("[data-acao=menu]", d);
  m.hidden = !aberto; b.setAttribute("aria-expanded", aberto);
  (aberto ? $("button", m) : b).focus();
}
function comparar(id) {
  const r = resultadosImagem.get(id), d = $("#d-comparar"), p = publicacoes.get(ID_PUBLICACAO_PRINCIPAL);
  const documental = r.destino.v === "pagina";
  const lado = (i, t, fonte, data, comCredito) => `<section class="comparada" aria-label="${t}"><h3>${t}</h3><p>${esc(fonte)}. Publicação: ${quando(data)}</p>${quadroHtml(t)}<div class="tela-pe" style="padding:0">${comCredito ? creditoBotao() : ""}${zoomHtml(i)}</div></section>`;
  abrirJanela(d, `${topoTela("Comparar imagens")}<div class="lado-a-lado">${lado(0, "Imagem pesquisada", perfis.get(p.autor).nome, p.data)}${lado(1, "Imagem encontrada", r.fonte, r.data, documental)}</div>
    <div class="tela-pe"><label class="sincronia"><input type="checkbox" id="sincronia"${memoria.sincronia ? " checked" : ""}>Mover as duas imagens juntas</label></div>`);
  const mudou = a => { if (memoria.sincronia) { const o = ampliadores.find(x => x !== a); if (o) o.imitar(a); } botoesZoom(d); };
  ampliadores = $$(".quadro", d).map(q => new Ampliador(q, mudou));
}
function midias() {
  abrirJanela($("#d-midias"), `<div class="janela-topo"><h2 id="t-midias">Pesquisar por imagem</h2><button type="button" class="quadrado" data-acao="fechar" aria-label="Fechar">${ic("fechar")}</button></div>
    <div class="janela-corpo"><p>Imagens recentes</p><button type="button" class="midia" data-acao="pesquisar-foto">${imagem()}<span>Foto da publicação de Plantão Vila Agora</span></button></div>`);
}
function confirmarReinicio() {
  abrirJanela($("#d-reiniciar"), `<div class="janela-topo"><h2 id="t-reiniciar">Reiniciar a simulação?</h2><button type="button" class="quadrado" data-acao="fechar" aria-label="Fechar">${ic("fechar")}</button></div>
    <div class="janela-corpo"><p>As pesquisas, o histórico e as páginas abertas serão apagados.</p><div class="janela-acoes"><button type="button" class="botao claro" data-acao="fechar" autofocus>Cancelar</button><button type="button" class="botao" data-acao="confirmar-reinicio">Reiniciar</button></div></div>`);
}
const fecharJanelas = () => $$("dialog[open]").forEach(d => d.close());

/* ================= Ações ================= */
function seguir(valor) {
  const [v, id] = valor.split(":");
  abrir(v === "pagina" ? "pesquisa" : "rede", { v, id });
}
const ACOES = {
  area: v => irParaArea(v),
  ir: seguir,
  voltar, avancar,
  "rolar-comentarios"() { const c = $("#comentarios"); c.scrollIntoView({ block: "start" }); c.focus({ preventScroll: true }); },
  aba(v) { atual().aba = v; redesenhar(); $("#aba-" + v).focus({ preventScroll: true }); },
  ampliar,
  menu: () => menu($("#d-foto .menu").hidden),
  fechar: () => fecharJanelas(),
  "credito-foto"() { fecharJanelas(); abrir("creditos", { v: "creditos", ancora: "credito-foto" }); },
  "pesquisar-foto"() { fecharJanelas(); abrir("pesquisa", { v: "imagem", ordem: "relevancia" }); },
  midias, comparar,
  resultado(id) { const p = paginas.get(id); p.tipo === "rede" ? abrir("rede", { ...p.destino }) : abrir("pesquisa", { v: "pagina", id }); },
  "resultado-imagem"(id) { const { area, ...vista } = resultadosImagem.get(id).destino; abrir(area, vista); },
  "nova-busca": () => { if (atual().v !== "busca") abrir("pesquisa", { v: "busca" }); $("#termo").focus(); },
  historico: () => { if (atual().v !== "historico") abrir("pesquisa", { v: "historico" }); },
  visita: i => abrir("pesquisa", { ...memoria.visitas[i].vista }),
  tocar: () => Som.alternar(),
  velocidade: () => Som.velocidade(),
  curtir(id) {
    memoria.curtidas[id] = !memoria.curtidas[id];
    $$(`[data-acao=curtir][data-valor="${id}"]`).forEach(b => { b.setAttribute("aria-pressed", memoria.curtidas[id]); $(".quantia", b).textContent = textoCurtidas(id, +b.dataset.n, "curto" in b.dataset); });
    salvar();
  },
  respostas(id) {
    const aberto = memoria.respostas[id] = !memoria.respostas[id], li = $("#" + id);
    $(".respostas", li).hidden = !aberto;
    const b = $(".ver-respostas", li); b.setAttribute("aria-expanded", aberto);
    b.textContent = aberto ? "Ocultar respostas" : `Ver ${plural($(".respostas", li).children.length, "resposta", "respostas")}`;
    salvar();
  },
  "mais-comentarios"(id) {
    const antes = $$(".comentarios > li").length;
    memoria.todos[id] = true; atualizarComentarios(id);
    $$(".comentarios > li")[antes].focus({ preventScroll: true });
  },
  "ver-comentario"(id) {
    const c = COMENTARIOS.find(x => x.id === id);
    memoria.todos[c.post] = true; if (c.em) memoria.respostas[c.em] = true;
    abrir("rede", { v: "post", id: c.post, ancora: id });
  },
  transcricao(k) {
    const aberta = memoria.transcricoes[k] = !memoria.transcricoes[k];
    const b = $(`[data-acao=transcricao][data-valor="${k}"]`); b.setAttribute("aria-expanded", aberta);
    $(".transcricao", b.closest(".audio")).hidden = !aberta; salvar();
  },
  reiniciar: confirmarReinicio,
  "confirmar-reinicio"() { fecharJanelas(); Som.zerar(); nav = novoEstado(); memoria = novaMemoria(); gravarHistorico("pushState"); desenhar(); }
};
document.addEventListener("click", e => {
  const z = e.target.closest("[data-zoom]");
  if (z) { const a = ampliadores[z.dataset.n]; ({ mais: () => a.zoom(a.z * 1.5), menos: () => a.zoom(a.z / 1.5), inicial: () => a.inicial() })[z.dataset.zoom](); return; }
  const m = $("#d-foto .menu:not([hidden])");
  if (m && !e.target.closest(".menu,[data-acao=menu]")) m.hidden = true, $("#d-foto [data-acao=menu]").setAttribute("aria-expanded", "false");
  const b = e.target.closest("[data-acao]");
  if (b) ACOES[b.dataset.acao](b.dataset.valor);
});
document.addEventListener("submit", e => {
  e.preventDefault();
  const q = $("#termo").value.trim();
  if (q) abrir("pesquisa", { v: "resultados", q }); else $("#termo").focus();
});
document.addEventListener("change", e => {
  if (e.target.id === "ordem-comentarios") { memoria.ordem = e.target.value; atualizarComentarios(e.target.dataset.post); $("#ordem-comentarios").focus({ preventScroll: true }); }
  if (e.target.id === "ordem") { atual().ordem = e.target.value; redesenhar(); }
  if (e.target.id === "sincronia") { memoria.sincronia = e.target.checked; if (memoria.sincronia) ampliadores[1].imitar(ampliadores[0]); salvar(); }
});
document.addEventListener("input", e => {
  if (e.target.classList.contains("posicao")) Som.mover(e.target.value / 1000);
  if (e.target.classList.contains("nivel")) Som.volume(e.target.value / 100);
});
document.addEventListener("keydown", e => {
  if (e.target.getAttribute && e.target.getAttribute("role") === "tab" && /^Arrow(Left|Right)$/.test(e.key)) {
    const abas = $$("[role=tab]", main), i = abas.indexOf(e.target) + (e.key === "ArrowRight" ? 1 : -1);
    abas[(i + abas.length) % abas.length].click(); e.preventDefault();
  }
});

/* ================= Início ================= */
$$("[data-icone]").forEach(s => { s.innerHTML = ic(s.dataset.icone); });
$("#relogio").textContent = `${SIMULACAO.diaSemana}, ${dia(SIMULACAO.agora)} · ${hora(SIMULACAO.agora)} · ${SIMULACAO.cidade}`;
const faixa = $(".faixa"), pasta = $(".pasta"); // só a faixa das abas fica presa no topo
const medidor = new ResizeObserver(() => { const r = document.documentElement.style; r.setProperty("--topo", faixa.offsetHeight + "px"); r.setProperty("--pasta", pasta.offsetHeight + "px"); });
medidor.observe(faixa); medidor.observe(pasta);
const medida = new Image();
medida.onload = () => { MIDIAS.foto.real = [medida.naturalWidth, medida.naturalHeight]; if (atual().v === "creditos") redesenhar(); };
medida.src = MIDIAS.foto.src;
try { history.scrollRestoration = "manual"; } catch (e) { /* opcional */ }
try {
  const g = JSON.parse(sessionStorage.getItem(CHAVE));
  if (g && g.nav && VISTAS[g.nav.pilhas[g.nav.area].slice(-1)[0].v]) { nav = g.nav; memoria = { ...novaMemoria(), ...g.memoria }; }
} catch (e) { /* começa do zero */ }
gravarHistorico("replaceState");
desenhar();
}
