/* Gera mindfulness-app/gravacao/falas-para-gravar.md: todas as falas que o aplicativo
   Mindfulness-IBE lê em voz alta, tiradas de protocolo.json pelas mesmas regras do aplicativo.
   Rode de novo sempre que um texto do protocolo mudar:  node scripts/gerar_falas_mindfulness.js */
'use strict';
var fs = require('fs'), path = require('path');
var APP = path.join(__dirname, '..', 'mindfulness-app');
var R = require(path.join(APP, 'regras.js'));
var P = JSON.parse(fs.readFileSync(path.join(APP, 'protocolo.json'), 'utf8'));

function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
function mmss(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function slug(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function dias(lista) {
  if (lista.length === 7) return '';
  var faixas = [], i = 0;
  while (i < lista.length) { var j = i; while (j + 1 < lista.length && lista[j + 1] === lista[j] + 1) j++; faixas.push(i === j ? String(lista[i]) : lista[i] + (j === i + 1 ? ' e ' : ' a ') + lista[j]); i = j + 1; }
  return (lista.length === 1 ? 'dia ' : 'dias ') + faixas.join(' e ');
}

var ANCORAS = R.guiasAncora(P).map(function (g) { return g.ancora; });
var ESCOLHAS = P.semanas[7].roteiros.PADRAO.passos[1].escolha;
var RAMOS = [['PADRAO', 'Ramo PADRÃO'], ['TRAUMA', 'Ramo TRAUMA-INFORMADO']];

var vistas = {}, total = 0, palavras = 0, out = [];
function fala(p, op) {
  var t = cap(p.texto || '');
  if (p.id === 'bloco' && op.escolha) t += ' Hoje: ' + op.escolha + '.';
  return (p.nome + '. ' + t + (p.falar_detalhe && p.detalhe ? ' ' + p.detalhe : '')).trim();
}

P.semanas.forEach(function (sem) {
  var n = sem.numero;
  out.push('', '## Semana ' + n + ': ' + sem.titulo);
  RAMOS.forEach(function (ramo) {
    var e = { ramo: { trauma: ramo[0] === 'TRAUMA', estendida: false }, passagens: [{ semana: n }], alertas: [], sessoes: [] };
    var variantes = [{}];
    if (n === 1) { variantes = []; ANCORAS.forEach(function (a) { variantes.push({ ancora: a }); variantes.push({ ancora: a, curta: true }); }); }
    if (n === 8) variantes = ESCOLHAS.map(function (x) { return { escolha: x }; });
    var itens = [], porChave = {};
    variantes.forEach(function (v) {
      for (var dia = 1; dia <= 7; dia++) {
        var op = { semana: n, dia: dia, padrao: '4-6', passagemIdx: 0, ancora: v.ancora, curta: v.curta, escolha: v.escolha };
        var ro = R.montarRoteiro(P, e, op);
        ro.passos.forEach(function (p) {
          if (p.registro) return;
          var texto = fala(p, op);
          var chave = p.id + '|' + texto;
          if (!porChave[chave]) {
            if (vistas[n + '|' + chave]) return;
            porChave[chave] = { p: p, texto: texto, dias: [], vars: [] };
            itens.push(porChave[chave]);
          }
          var it = porChave[chave];
          if (it.dias.indexOf(dia) < 0) it.dias.push(dia);
          var rot = v.ancora ? 'âncora ' + v.ancora + (v.curta ? ', sessão curta' : '') : (v.escolha ? 'bloco ' + v.escolha : '');
          if (rot && it.vars.indexOf(rot) < 0) it.vars.push(rot);
        });
      }
    });
    Object.keys(porChave).forEach(function (k) { vistas[n + '|' + k] = true; });
    if (!itens.length) { out.push('', '### ' + ramo[1], '', 'Mesmas falas do ramo PADRÃO.'); return; }
    out.push('', '### ' + ramo[1], '');
    var usados = {};
    itens.forEach(function (it) {
      var bases = [];
      it.vars.forEach(function (r) { var b = r.replace(/^(âncora|bloco) /, '').replace(', sessão curta', ''); if (bases.indexOf(b) < 0) bases.push(b); });
      var especifica = bases.length && bases.length < (n === 1 ? ANCORAS.length : ESCOLHAS.length);
      var id = 's' + n + '-' + ramo[0].toLowerCase() + '-' + slug(it.p.id);
      if (especifica) id += '-' + slug(bases.join(' e '));
      var d = dias(it.dias);
      if (usados[id]) id += '-' + (d ? slug(d) : ++usados[id]);
      usados[id] = (usados[id] || 0) + 1;
      var quando = [especifica || /curta/.test(it.vars.join()) ? it.vars.join('; ') : '', d].filter(Boolean).join(' · ');
      total++; palavras += it.texto.split(/\s+/).length;
      out.push('**`' + id + '`** · passo de ' + mmss(it.p.duracao_s) + (quando ? ' · ' + quando : ''), '', '> ' + it.texto, '');
    });
  });
});

var w3 = P.semanas[2].roteiros.TRAUMA.passos.filter(function (p) { return p.condicao; })[0];
var w5 = P.semanas[4].roteiros.TRAUMA.passos.filter(function (p) { return p.condicao_extra; })[0];
var cab = [
  '# Mindfulness-IBE: falas para gravar',
  '',
  'Arquivo gerado por `scripts/gerar_falas_mindfulness.js` a partir de `protocolo.json` (protocolo v' + P.versao_protocolo + '). Não edite à mão: mude o texto no protocolo e gere de novo.',
  '',
  'São as falas que o aplicativo lê em voz alta hoje, com a voz do aparelho. Cada fala é lida uma vez, no início do passo; o restante do passo é silêncio, com um sino na troca.',
  '',
  '- **Total:** ' + total + ' falas, cerca de ' + palavras + ' palavras (por volta de ' + Math.round(palavras / 130) + ' min de áudio em ritmo calmo).',
  '- **Código:** identifica a fala e pode ser o nome do arquivo de áudio (por exemplo, `s1-padrao-ancora-som.mp3`).',
  '- **Passo de m:ss:** duração do passo em que a fala toca. A gravação precisa caber com folga nesse tempo.',
  '- Falas iguais em mais de um dia, âncora ou ramo aparecem uma vez só.',
  '- O aplicativo fala o nome do passo antes da instrução; ele está incluído em cada fala.',
  '',
  '## Falas gerais',
  '',
  '**`geral-fechamento`** · ao terminar o último passo de qualquer sessão',
  '',
  '> Agora a nota de desconforto e o registro.',
  '',
  '## Falas montadas na hora',
  '',
  'Estas dependem do dia, da nota ou de um texto digitado pela pessoa. Com áudio gravado, cada variação vira um arquivo; as da prática livre continuam com a voz do aparelho.',
  '',
  '- **Semana 3, ramo TRAUMA-INFORMADO, "' + w3.nome + '"**, antes do dia ' + w3.condicao.dia_min + ' (uma gravação para cada dia, de 1 a ' + (w3.condicao.dia_min - 1) + '):',
  '  > ' + w3.nome + '. Hoje é o dia [1, 2 ou 3] de prática. A aproximação começa no dia ' + w3.condicao.dia_min + ': neste minuto, continue na âncora externa.',
  '- **O mesmo passo**, quando a nota está acima de ' + w3.condicao.nota_max + ':',
  '  > ' + w3.nome + '. Sua nota está acima de ' + w3.condicao.nota_max + ': neste minuto, continue na âncora externa.',
  '- **Semana 5, ramo TRAUMA-INFORMADO, "' + w5.nome + '"**: depois da fala do passo, uma destas três frases:',
  '  > ' + w5.condicao_extra.texto,
  '',
  '  > Hoje tronco e rosto ficam de fora: registre a nota para avaliar.',
  '',
  '  > Hoje tronco e rosto ficam de fora: a nota passou de ' + w5.condicao_extra.nota_max_toda_pratica + ' nesta prática.',
  '- **Prática livre e retomada** (o nome e a duração são escolhidos pela pessoa):',
  '  > [Nome da prática]. Prática de [N] min. Quando perceber que se distraiu, note e volte com gentileza.'
];

var destino = path.join(APP, 'gravacao', 'falas-para-gravar.md');
fs.mkdirSync(path.dirname(destino), { recursive: true });
fs.writeFileSync(destino, cab.concat(out).join('\n') + '\n');
console.log(total + ' falas, ' + palavras + ' palavras -> ' + path.relative(process.cwd(), destino));
