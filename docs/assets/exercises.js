/* ============================================================
   Banque d'exercices — issue des TD 1 et 2 et des compléments.
   Niveau 1 : numérique  |  2 : graphique  |  3 : littéral  |  4 : problèmes de synthèse
   ============================================================ */
(function () {
  'use strict';
  var PV = window.PV, U = PV.U, f = U.f, pick = U.pick;

  PV.NOTIONS = {
    'maths-deriv': 'D\u00e9riv\u00e9es et primitives',
    'maths-log': 'Logarithmes et exponentielles',
    'maths-opt': 'Optimiser une fonction',
    'syntaxe': 'Saisir une expression',
    'quasi': 'Utilit\u00e9 quasi-lin\u00e9aire',
    'demande': 'Fonction de demande',
    'elasticite': '\u00c9lasticit\u00e9-prix',
    'surplus': 'Surplus du consommateur',
    'graph': 'Lire un graphique',
    'couts': 'Co\u00fbts moyen et marginal',
    'echelle': 'Rendements d\u2019\u00e9chelle',
    'concurrence': '\u00c9quilibre concurrentiel',
    'bienetre': 'Bien-\u00eatre et optimum social',
    'monopole': 'Monopole',
    'perte': 'Perte s\u00e8che',
    'pdg': 'Objectif du dirigeant (\u03b8)'
  };

  var add = function (ex) { PV.EX.push(ex); };
  var ex = function (id, level, theme, section, title, notions, def) { def.id = id; def.level = level; def.theme = theme; def.section = section; def.title = title; def.notions = notions; add(def); };
  var S1 = 'Le consommateur', S2 = 'Le producteur', S3 = 'March\u00e9 concurrentiel et monopole', S4 = 'La soci\u00e9t\u00e9 (bien-\u00eatre)';
  var M = function (s) { return '\\(' + s + '\\)'; };

  // ---------- fonctions communes (monopole : P(q)=a-q, C=cq+(d/2)q^2) ----------
  var T = {
    qc: function (a, c, d) { return (a - c) / (1 + d); }, pc: function (a, c, d) { return a - (a - c) / (1 + d); },
    qm: function (a, c, d) { return (a - c) / (2 + d); }, pm: function (a, c, d) { return a - (a - c) / (2 + d); }
  };
  function mkt(a, c, d, extra) {
    var sp = { xmin: 0, xmax: a, ymin: 0, ymax: Math.round(a * 1.1), xlabel: 'q', ylabel: 'p',
      curves: [{ f: function (q) { return a - q; }, color: '#3D6C99', label: 'D = P(q)', lpos: [a * 0.12] }, { f: function (q) { return c + d * q; }, color: '#9C5518', label: 'Cm', lpos: [a * 0.93] }] };
    return Object.assign(sp, extra || {});
  }
  var abcd = [[10, 2, 1], [10, 2, 3], [12, 2, 1], [14, 2, 2], [14, 2, 3], [12, 4, 3], [10, 4, 2]];
  var abcdM = [[10, 2, 2], [14, 2, 1], [12, 2, 3], [14, 4, 3], [10, 2, 0], [16, 4, 2]];

  /* =========================== NIVEAU 1 =========================== */
  ex('n1-01', 1, 'conso', S1, 'Demande d\u2019un consommateur quadratique', ['quasi', 'demande', 'maths-deriv'], {
    kind: 'num',
    gen: function () { var a = pick([4, 6, 8, 10]); return { a: a, p: pick([1, 2, 3].filter(function (x) { return x < a; })) }; },
    stmt: function (P) { return 'Un consommateur a l\u2019utilit\u00e9 quasi-lin\u00e9aire ' + M('u(x)=x(a-x)') + ' avec ' + M('a=' + P.a) + ' (consommation ' + M('x\\le a/2') + '). Quelle quantit\u00e9 demande-t-il au prix ' + M('p=' + P.p) + '\u00a0?'; },
    answer: function (P) { return (P.a - P.p) / 2; },
    hints: function () { return ['Le consommateur ach\u00e8te jusqu\u2019\u00e0 ce que l\u2019utilit\u00e9 marginale \u00e9gale le prix\u00a0: ' + M('u\u2032(x)=p') + '.', 'Ici ' + M('u(x)=ax-x^2') + ', donc ' + M('u\u2032(x)=a-2x') + '.']; },
    steps: function (P) { return ['Utilit\u00e9 marginale\u00a0: ' + M('u\u2032(x)=a-2x') + '.', 'Condition ' + M('u\u2032(x)=p') + '\u00a0: ' + M('a-2x=p\\Rightarrow x=\\dfrac{a-p}{2}') + '.', 'Application\u00a0: ' + M('x=\\dfrac{' + P.a + '-' + P.p + '}{2}=' + f((P.a - P.p) / 2) + '') + '.']; },
    wrong: [{ v: function (P) { return P.a - P.p; }, msg: 'Tu as r\u00e9solu ' + M('a-x=p') + '. L\u2019utilit\u00e9 marginale est ' + M('a-2x') + ' (d\u00e9rive bien ' + M('ax-x^2') + ').' }]
  });
  ex('n1-02', 1, 'conso', S1, 'Pr\u00e9f\u00e9rences Cobb-Douglas \u2014 demande', ['quasi', 'demande', 'maths-deriv'], {
    kind: 'num',
    gen: function () { return { p: pick([0.25, 0.5, 1, 2]) }; },
    stmt: function (P) { return 'Utilit\u00e9 ' + M('u(x)=x^{\\alpha}') + ' avec ' + M('\\alpha=1/2') + '. La demande est ' + M('D(p)=\\left(\\dfrac{\\alpha}{p}\\right)^{\\frac{1}{1-\\alpha}}') + '. Calcule ' + M('D(' + f(P.p) + ')') + '.'; },
    answer: function (P) { return Math.pow(0.5 / P.p, 2); },
    hints: function () { return ['Avec ' + M('\\alpha=1/2') + ', l\u2019exposant ' + M('\\frac{1}{1-\\alpha}') + ' vaut\u00a0?']; },
    steps: function (P) { return ['' + M('\\frac{1}{1-\\alpha}=\\frac{1}{1/2}=2') + '.', M('D(p)=\\left(\\dfrac{1/2}{p}\\right)^2=\\dfrac{1}{4p^2}') + '.', 'Pour ' + M('p=' + f(P.p)) + '\u00a0: ' + M('D=' + f(Math.pow(0.5 / P.p, 2), 4)) + '.']; },
    wrong: [{ v: function (P) { return 0.5 / P.p; }, msg: 'Tu as calcul\u00e9 ' + M('\\alpha/p') + '\u00a0; il reste \u00e0 \u00e9lever \u00e0 la puissance ' + M('\\frac{1}{1-\\alpha}=2') + '.' }]
  });
  ex('n1-03', 1, 'conso', S1, '\u00c9lasticit\u00e9 d\u2019une demande lin\u00e9aire', ['elasticite', 'maths-deriv'], {
    kind: 'num',
    gen: function () { var a = pick([6, 8, 10]); return { a: a, p: pick([2, 3, 4, 5].filter(function (x) { return x < a; })) }; },
    stmt: function (P) { return 'Pour ' + M('D(p)=a-p') + ' avec ' + M('a=' + P.a) + ', calcule l\u2019\u00e9lasticit\u00e9-prix ' + M('\\varepsilon=-\\dfrac{p}{D(p)}D\u2032(p)') + ' au prix ' + M('p=' + P.p) + '.'; },
    answer: function (P) { return P.p / (P.a - P.p); },
    hints: function () { return ['' + M('D\u2032(p)=-1') + ', donc le signe \u00ab\u00a0\u2212\u00a0\u00bb de la d\u00e9finition donne une \u00e9lasticit\u00e9 positive.']; },
    steps: function (P) { return [M('D\u2032(p)=-1') + '.', M('\\varepsilon=-\\dfrac{p}{a-p}\\times(-1)=\\dfrac{p}{a-p}') + '.', M('\\varepsilon=\\dfrac{' + P.p + '}{' + P.a + '-' + P.p + '}=' + f(P.p / (P.a - P.p)) + '') + '.']; },
    wrong: [{ v: function (P) { return (P.a - P.p) / P.p; }, msg: 'Tu as invers\u00e9 le rapport\u00a0: c\u2019est ' + M('p/D(p)') + ', pas ' + M('D(p)/p') + '.' }, { v: function (P) { return -P.p / (P.a - P.p); }, msg: 'Le signe \u00ab\u00a0\u2212\u00a0\u00bb de la d\u00e9finition compense celui de ' + M('D\u2032') + '\u00a0: ' + M('\\varepsilon') + ' est positive.' }]
  });
  ex('n1-04', 1, 'conso', S1, 'Surplus pour une demande lin\u00e9aire', ['surplus', 'graph', 'maths-deriv'], {
    kind: 'num',
    gen: function () { var a = pick([6, 8, 10]); return { a: a, p: pick([2, 3, 4].filter(function (x) { return x < a; })) }; },
    stmt: function (P) { return 'Pour ' + M('D(p)=a-p') + ' avec ' + M('a=' + P.a) + ', calcule le surplus du consommateur ' + M('\\mathrm{Sc}') + ' au prix ' + M('p=' + P.p) + ' (aire sous la demande, au-dessus du prix).'; },
    answer: function (P) { return (P.a - P.p) * (P.a - P.p) / 2; },
    hints: function () { return ['Dans le plan ' + M('(q,p)') + ', c\u2019est un triangle\u00a0: base ' + M('q=D(p)') + ', hauteur ' + M('a-p') + '.']; },
    steps: function (P) { var q = P.a - P.p; return ['Quantit\u00e9 achet\u00e9e\u00a0: ' + M('q=D(' + P.p + ')=' + q) + '.', 'Triangle\u00a0: base ' + M(q) + ' et hauteur ' + M(P.a + '-' + P.p + '=' + q) + '.', M('\\mathrm{Sc}=\\tfrac12\\times' + q + '\\times' + q + '=' + f(q * q / 2)) + '.']; },
    wrong: [{ v: function (P) { return (P.a - P.p) * (P.a - P.p); }, msg: 'Il manque le facteur ' + M('\\tfrac12') + ' de l\u2019aire du triangle.' }]
  });
  ex('n1-05', 1, 'conso', S1, 'Surplus pour des pr\u00e9f\u00e9rences logarithmiques', ['surplus', 'quasi', 'maths-log'], {
    kind: 'num',
    gen: function () { return { p: pick([0.25, 0.4, 0.5]) }; },
    stmt: function (P) { return 'Utilit\u00e9 ' + M('u(x)=\\ln(1+x)') + ' (\u00ab\u00a0' + M('\\beta=1') + '\u00a0\u00bb). La demande est ' + M('D(p)=\\dfrac1p-1') + '. Calcule le surplus ' + M('\\mathrm{Sc}=U(q)-U(0)-pq') + ' au prix ' + M('p=' + f(P.p)) + '.'; },
    answer: function (P) { return Math.log(1 / P.p) - 1 + P.p; },
    tol: { abs: 0.006 },
    hints: function () { return ['Calcule d\u2019abord ' + M('q=D(p)') + ', puis ' + M('U(q)=\\ln(1+q)') + '.', 'Remarque\u00a0: ' + M('1+q=1/p') + '.']; },
    steps: function (P) { var q = 1 / P.p - 1; return ['' + M('q=\\dfrac1p-1=' + f(q)) + '.', M('U(q)=\\ln(1+q)=\\ln(1/p)=' + f(Math.log(1 / P.p), 4)) + ', ' + M('U(0)=0') + '.', 'D\u00e9pense\u00a0: ' + M('pq=' + f(P.p) + '\\times' + f(q) + '=' + f(P.p * q, 4)) + '.', M('\\mathrm{Sc}=' + f(Math.log(1 / P.p), 4) + '-' + f(P.p * q, 4) + '=' + f(Math.log(1 / P.p) - 1 + P.p, 4)) + '.']; },
    wrong: [{ v: function (P) { return Math.log(1 / P.p); }, msg: 'Tu as calcul\u00e9 ' + M('U(q)-U(0)') + '\u00a0; il faut encore retrancher la d\u00e9pense ' + M('pq') + '.' }]
  });
  ex('n1-06', 1, 'conso', S1, '\u00c9lasticit\u00e9 constante (Cobb-Douglas)', ['elasticite', 'demande'], {
    kind: 'num',
    gen: function () { var al = pick([[0.5, '1/2'], [2 / 3, '2/3'], [0.75, '3/4']]); return { al: al[0], lab: al[1] }; },
    stmt: function (P) { return 'Pour ' + M('u(x)=x^{\\alpha}') + ' avec ' + M('\\alpha=' + P.lab) + ', la demande est ' + M('D(p)=(\\alpha/p)^{\\frac1{1-\\alpha}}') + '. Calcule l\u2019\u00e9lasticit\u00e9-prix (elle ne d\u00e9pend pas de ' + M('p') + ').'; },
    answer: function (P) { return 1 / (1 - P.al); },
    hints: function () { return ['Pour ' + M('D=Kp^{-m}') + ', on a ' + M('D\u2032=-mKp^{-m-1}') + ' donc ' + M('\\varepsilon=m') + '. Ici ' + M('m=\\frac{1}{1-\\alpha}') + '.']; },
    steps: function (P) { return ['' + M('D(p)=Kp^{-m}') + ' avec ' + M('m=\\dfrac{1}{1-\\alpha}') + '.', M('\\varepsilon=-\\dfrac{p}{D}D\u2032=-\\dfrac{p}{Kp^{-m}}(-mKp^{-m-1})=m') + '.', M('\\varepsilon=\\dfrac{1}{1-' + P.lab + '}=' + f(1 / (1 - P.al)) + '') + '.']; }
  });
  ex('n1-07', 1, 'prod', S2, 'Fonction de co\u00fbt \u00e0 un facteur', ['couts', 'echelle'], {
    kind: 'num',
    gen: function () { return { w: pick([2, 3, 4, 5]), q: pick([4, 9, 16, 25]) }; },
    stmt: function (P) { return 'Technologie ' + M('q=l^2') + ' (un seul facteur, salaire ' + M('w=' + P.w) + '). Calcule le co\u00fbt de production de ' + M('q=' + P.q) + ' unit\u00e9s.'; },
    answer: function (P) { return P.w * Math.sqrt(P.q); },
    hints: function () { return ['Pour produire ' + M('q') + ', il faut ' + M('l=\\sqrt q') + '.']; },
    steps: function (P) { return ['' + M('l=\\sqrt{q}=\\sqrt{' + P.q + '}=' + Math.sqrt(P.q)) + '.', M('C=wl=' + P.w + '\\times' + Math.sqrt(P.q) + '=' + P.w * Math.sqrt(P.q)) + '.']; },
    wrong: [{ v: function (P) { return P.w * P.q; }, msg: 'Il faut ' + M('l=\\sqrt q') + ' heures de travail, pas ' + M('l=q') + '.' }]
  });
  ex('n1-08', 1, 'prod', S2, 'Co\u00fbt marginal', ['couts', 'maths-deriv'], {
    kind: 'num',
    gen: function () { return { c: pick([1, 2, 3]), d: pick([1, 2, 3]), q: pick([2, 3, 4]) }; },
    stmt: function (P) { return M('C(q)=cq+\\dfrac d2q^2') + ' avec ' + M('c=' + P.c + ',\\ d=' + P.d) + '. Calcule le co\u00fbt marginal ' + M('Cm(q)') + ' pour ' + M('q=' + P.q) + '.'; },
    answer: function (P) { return P.c + P.d * P.q; },
    hints: function () { return [M('Cm(q)=C\u2019(q)') + '.']; },
    steps: function (P) { return [M('Cm(q)=C\u2019(q)=c+dq') + '.', M('Cm(' + P.q + ')=' + P.c + '+' + P.d + '\\times' + P.q + '=' + (P.c + P.d * P.q)) + '.']; },
    wrong: [{ v: function (P) { return P.c + P.d * P.q / 2; }, msg: 'Tu as calcul\u00e9 le co\u00fbt <em>moyen</em> ' + M('c+\\frac d2q') + '. Le co\u00fbt marginal est la d\u00e9riv\u00e9e du co\u00fbt total.' }]
  });
  ex('n1-09', 1, 'prod', S2, '\u00c9conomies ou d\u00e9s\u00e9conomies d\u2019\u00e9chelle\u00a0?', ['echelle'], {
    kind: 'mcq',
    gen: function () { var m = pick([[0.5, '\\tfrac12'], [2, '2'], [1.5, '\\tfrac32'], [1, '1']]); return { m: m[0], lab: m[1] }; },
    stmt: function (P) { return 'Soit ' + M('C(q)=2q^{' + P.lab + '}') + '. On triple la production (' + M('\\lambda=3') + '). Compare ' + M('C(\\lambda q)') + ' et ' + M('\\lambda C(q)') + '\u00a0: quelle est la nature des rendements\u00a0?'; },
    choices: function () { return ['\u00c9conomies d\u2019\u00e9chelle (' + M('C(\\lambda q)<\\lambda C(q)') + ')', 'Rendements constants (' + M('C(\\lambda q)=\\lambda C(q)') + ')', 'D\u00e9s\u00e9conomies d\u2019\u00e9chelle (' + M('C(\\lambda q)>\\lambda C(q)') + ')']; },
    correct: function (P) { return P.m < 1 ? 0 : P.m === 1 ? 1 : 2; },
    hints: function () { return ['Calcule ' + M('C(\\lambda q)=2\\lambda^{m}q^{m}') + ' et compare \u00e0 ' + M('\\lambda C(q)=2\\lambda q^{m}') + ', donc ' + M('\\lambda^m') + ' contre ' + M('\\lambda') + '.']; },
    steps: function (P) { return [M('C(3q)=2\\cdot3^{' + P.lab + '}q^{' + P.lab + '}') + ' et ' + M('3C(q)=2\\cdot3\\,q^{' + P.lab + '}') + '.', 'On compare ' + M('3^{' + P.lab + '}=' + f(Math.pow(3, P.m), 3)) + ' \u00e0 ' + M('3') + '.', P.m < 1 ? 'Comme ' + M('3^m<3') + ' : \u00e9conomies d\u2019\u00e9chelle.' : P.m === 1 ? 'Egalit\u00e9 : rendements constants.' : 'Comme ' + M('3^m>3') + ' : d\u00e9s\u00e9conomies d\u2019\u00e9chelle.']; }
  });
  ex('n1-10', 1, 'marche', S3, '\u00c9quilibre concurrentiel (num\u00e9rique)', ['concurrence', 'couts'], {
    kind: 'num',
    gen: function () { var t = pick(abcd); return { a: t[0], c: t[1], d: t[2] }; },
    stmt: function (P) { return 'Demande inverse ' + M('P(q)=a-q') + ', co\u00fbt ' + M('C(q)=cq+\\frac d2q^2') + ' avec ' + M('a=' + P.a + ',\\ c=' + P.c + ',\\ d=' + P.d) + '. Une entreprise concurrentielle fixe ' + M('P(q)=Cm(q)') + '. Calcule la quantit\u00e9 ' + M('q_c') + '.'; },
    answer: function (P) { return T.qc(P.a, P.c, P.d); },
    hints: function () { return ['R\u00e9sous ' + M('a-q=c+dq') + '.']; },
    steps: function (P) { return [M('a-q=c+dq\\iff a-c=(1+d)q') + '.', M('q_c=\\dfrac{a-c}{1+d}=\\dfrac{' + P.a + '-' + P.c + '}{1+' + P.d + '}=' + f(T.qc(P.a, P.c, P.d)) + '') + '.']; },
    wrong: [{ v: function (P) { return T.qm(P.a, P.c, P.d); }, msg: 'Tu as calcul\u00e9 la quantit\u00e9 de <em>monopole</em> (' + M('R\u2019=Cm') + ').\u00a0Ici l\u2019entreprise est concurrentielle\u00a0: ' + M('P=Cm') + '.' }]
  });
  ex('n1-11', 1, 'monopole', S3, 'Quantit\u00e9 de monopole (num\u00e9rique)', ['monopole', 'maths-opt'], {
    kind: 'num',
    gen: function () { var t = pick(abcdM); return { a: t[0], c: t[1], d: t[2] }; },
    stmt: function (P) { return 'M\u00eames hypoth\u00e8ses (' + M('P(q)=a-q,\\ C(q)=cq+\\frac d2q^2') + ') avec ' + M('a=' + P.a + ',\\ c=' + P.c + ',\\ d=' + P.d) + '. Le monopole maximise son profit. Calcule ' + M('q_m') + '.'; },
    answer: function (P) { return T.qm(P.a, P.c, P.d); },
    hints: function () { return ['Recette ' + M('R(q)=(a-q)q') + ', donc ' + M('R\u2019(q)=a-2q') + '. Egalise \u00e0 ' + M('Cm(q)=c+dq') + '.']; },
    steps: function (P) { return [M('R\u2019(q)=a-2q') + ' ; ' + M('Cm(q)=c+dq') + '.', M('a-2q=c+dq\\iff a-c=(2+d)q') + '.', M('q_m=\\dfrac{' + P.a + '-' + P.c + '}{2+' + P.d + '}=' + f(T.qm(P.a, P.c, P.d)) + '') + '.']; },
    wrong: [{ v: function (P) { return T.qc(P.a, P.c, P.d); }, msg: 'C\u2019est la quantit\u00e9 concurrentielle (' + M('P=Cm') + '). Le monopole utilise la recette marginale ' + M('R\u2019=a-2q') + '.' }]
  });
  ex('n1-12', 1, 'societe', S4, 'Bien-\u00eatre d\u2019une quantit\u00e9 donn\u00e9e', ['bienetre', 'surplus'], {
    kind: 'num',
    gen: function () { return { a: pick([8, 10]), c: pick([2, 4]), q: pick([2, 3, 4]) }; },
    stmt: function (P) { return 'Demande inverse ' + M('P(q)=a-q') + ', co\u00fbt ' + M('C(q)=cq') + ', ' + M('a=' + P.a + ',\\ c=' + P.c) + '. Calcule le bien-\u00eatre ' + M('W(q)=U(q)-U(0)-C(q)') + ' pour ' + M('q=' + P.q) + ' (rappel\u00a0: ' + M('U\u2019(q)=P(q)') + ').'; },
    answer: function (P) { return (P.a - P.c) * P.q - P.q * P.q / 2; },
    hints: function () { return ['Primitive de ' + M('a-q') + '\u00a0: ' + M('U(q)=aq-\\frac{q^2}{2}') + '.']; },
    steps: function (P) { var q = P.q; return [M('U(q)=aq-\\dfrac{q^2}{2}=' + (P.a * q - q * q / 2) + '') + '.', M('C(q)=' + P.c * q) + '.', M('W=' + (P.a * q - q * q / 2) + '-' + P.c * q + '=' + ((P.a - P.c) * q - q * q / 2)) + '.']; }
  });

  /* =========================== NIVEAU 2 =========================== */
  ex('n2-01', 2, 'marche', S3, 'Rep\u00e9rer l\u2019\u00e9quilibre concurrentiel', ['concurrence', 'graph'], {
    kind: 'click',
    gen: function () { var t = pick([[10, 2, 1], [12, 2, 2], [10, 4, 1], [12, 3, 3]]); return { a: t[0], c: t[1], d: t[2] }; },
    stmt: function (P) { return 'Voici la demande ' + M('D=P(q)') + ' et le co\u00fbt marginal ' + M('Cm') + ' (avec ' + M('a=' + P.a + ',\\ c=' + P.c + ',\\ d=' + P.d) + '). Clique sur le point d\u2019\u00e9quilibre concurrentiel ' + M('(q_c,p_c)') + '.'; },
    plot: function (P) { return mkt(P.a, P.c, P.d); },
    target: function (P) { return { x: T.qc(P.a, P.c, P.d), y: T.pc(P.a, P.c, P.d) }; },
    reveal: function (P) { var q = T.qc(P.a, P.c, P.d), p = T.pc(P.a, P.c, P.d); return { points: [{ x: q, y: p, label: '(q_c, p_c)' }], vlines: [{ x: q, y1: p, label: 'q_c' }], hlines: [{ y: p, x1: q, label: 'p_c' }] }; },
    hints: function () { return ['C\u2019est l\u2019intersection de deux courbes\u00a0: ' + M('P(q)=Cm(q)') + '.']; },
    steps: function (P) { return [M('P(q)=Cm(q)\\iff q_c=\\dfrac{a-c}{1+d}=' + f(T.qc(P.a, P.c, P.d)) + '') + '.', M('p_c=P(q_c)=' + f(T.pc(P.a, P.c, P.d)) + '') + ' : intersection des deux courbes.']; }
  });
  ex('n2-02', 2, 'monopole', S3, 'Mécanisme du monopole', ['monopole', 'graph'], {
    kind: 'click',
    gen: function () { var t = pick([[10, 2, 1], [12, 2, 2], [10, 4, 1], [12, 3, 3]]); return { a: t[0], c: t[1], d: t[2] }; },
    stmt: function (P) { return 'Le graphique montre la demande ' + M('D') + ', la recette marginale ' + M('R\u2019(q)=a-2q') + ' et le co\u00fbt marginal ' + M('Cm') + ' (' + M('a=' + P.a + ',\\ c=' + P.c + ',\\ d=' + P.d) + '). Clique sur le point <strong>(quantit\u00e9, prix)</strong> choisi par le monopole.'; },
    plot: function (P) { var s = mkt(P.a, P.c, P.d); s.curves.push({ f: function (q) { return P.a - 2 * q; }, color: '#5E80A3', dash: [6, 4], label: 'R\u2019', lpos: [P.a * 0.4] }); return s; },
    ptol: { x: 0.035, y: 0.045 },
    target: function (P) { return { x: T.qm(P.a, P.c, P.d), y: T.pm(P.a, P.c, P.d) }; },
    spots: function (P) { var q = T.qm(P.a, P.c, P.d); return [{ x: q, y: P.c + P.d * q, msg: 'Tu as cliqu\u00e9 sur l\u2019intersection ' + M('R\u2019=Cm') + '\u00a0: elle donne bien ' + M('q_m') + ', mais le prix se lit sur la <strong>demande</strong> (on remonte verticalement jusqu\u2019\u00e0 ' + M('D') + ').' }, { x: T.qc(P.a, P.c, P.d), y: T.pc(P.a, P.c, P.d), msg: 'C\u2019est l\u2019\u00e9quilibre concurrentiel (' + M('D=Cm') + '), pas le monopole.' }]; },
    reveal: function (P) { var q = T.qm(P.a, P.c, P.d), p = T.pm(P.a, P.c, P.d); return { points: [{ x: q, y: P.c + P.d * q, r: 3.5, color: '#5E80A3' }, { x: q, y: p, label: '(q_m, p_m)' }], vlines: [{ x: q, y1: p, label: 'q_m' }], hlines: [{ y: p, x1: q, label: 'p_m' }] }; },
    hints: function () { return ['\u00c9tape 1\u00a0: ' + M('R\u2019=Cm') + ' donne la quantit\u00e9.', '\u00c9tape 2\u00a0: on lit le prix sur ' + M('D') + ' (le consommateur paie le prix de la demande).']; },
    steps: function (P) { return [M('R\u2019(q)=Cm(q)\\iff q_m=\\dfrac{a-c}{2+d}=' + f(T.qm(P.a, P.c, P.d)) + '') + '.', M('p_m=P(q_m)=a-q_m=' + f(T.pm(P.a, P.c, P.d)) + '') + '\u00a0: le point est sur la courbe de demande.']; }
  });
  ex('n2-03', 2, 'conso', S1, 'Lire un surplus sur le graphique', ['surplus', 'graph'], {
    kind: 'num',
    gen: function () { var a = pick([6, 8, 10]); return { a: a, p: pick([2, 3, 4]) }; },
    stmt: function (P) { return 'La zone gris\u00e9e est le surplus du consommateur au prix ' + M('p=' + P.p) + '. Lis l\u2019ordonn\u00e9e \u00e0 l\u2019origine ' + M('a') + ' sur le graphique et calcule l\u2019aire.'; },
    plot: function (P) { var a = P.a, p = P.p; return { xmin: 0, xmax: a, ymin: 0, ymax: a + 1, xlabel: 'q', ylabel: 'p', curves: [{ f: function (q) { return a - q; }, label: 'D(q)', lpos: [a * 0.85] }], hlines: [{ y: p, label: 'p = ' + p }], shades: [{ f1: function (q) { return a - q; }, f2: function () { return p; }, x0: 0, x1: a - p, color: 'rgba(61,108,153,.28)', label: 'Sc', lx: (a - p) / 3, ly: p + (a - p) / 3 }] }; },
    answer: function (P) { return (P.a - P.p) * (P.a - P.p) / 2; },
    hints: function () { return ['Triangle rectangle\u00a0: les deux c\u00f4t\u00e9s de l\u2019angle droit valent ' + M('a-p') + '.']; },
    steps: function (P) { return [M('a=' + P.a) + ' (la droite coupe l\u2019axe vertical \u00e0 ' + P.a + ').', 'Base\u00a0: ' + M('q=a-p=' + (P.a - P.p)) + '\u00a0; hauteur\u00a0: ' + M('a-p=' + (P.a - P.p)) + '.', M('\\mathrm{Sc}=\\tfrac12(a-p)^2=' + f((P.a - P.p) * (P.a - P.p) / 2)) + '.']; }
  });
  ex('n2-04', 2, 'conso', S1, 'Où l\u2019\u00e9lasticit\u00e9 vaut-elle 1\u00a0?', ['elasticite', 'graph'], {
    kind: 'click',
    gen: function () { return { a: pick([6, 8, 10]) }; },
    stmt: function (P) { return 'Sur la demande lin\u00e9aire ' + M('q=D(p)=' + P.a + '-p') + ' (trac\u00e9e dans le plan ' + M('(q,p)') + '), clique sur le point o\u00f9 ' + M('\\varepsilon=\\dfrac{p}{a-p}=1') + '.'; },
    plot: function (P) { var a = P.a; return { xmin: 0, xmax: a, ymin: 0, ymax: a + 1, xlabel: 'q', ylabel: 'p', curves: [{ f: function (q) { return a - q; }, label: 'D', lpos: [a * 0.85] }] }; },
    target: function (P) { return { x: P.a / 2, y: P.a / 2 }; },
    ptol: { x: 0.06, y: 0.06 },
    reveal: function (P) { return { points: [{ x: P.a / 2, y: P.a / 2, label: '\u03b5 = 1' }], texts: [{ x: P.a * 0.1, y: P.a * 0.85, t: '\u03b5 > 1 (\u00e9lastique)', color: '#2E6B3C' }, { x: P.a * 0.62, y: P.a * 0.2, t: '\u03b5 < 1 (in\u00e9lastique)', color: '#9C5518' }] }; },
    hints: function () { return ['R\u00e9sous ' + M('p=a-p') + '.']; },
    steps: function (P) { return [M('\\varepsilon=1\\iff p=a-p\\iff p=\\dfrac a2=' + P.a / 2) + '.', M('q=a-p=\\dfrac a2') + '\u00a0: c\u2019est le milieu de la droite, o\u00f9 la recette ' + M('pq') + ' est maximale.']; }
  });
  ex('n2-05', 2, 'conso', S1, 'Tracer la demande inverse', ['quasi', 'demande', 'graph'], {
    kind: 'fit',
    gen: function () { return { a: pick([4, 6, 8]) }; },
    stmt: function (P) { return 'Utilit\u00e9 ' + M('u(x)=x(a-x)') + ' avec ' + M('a=' + P.a) + '. La demande inverse est ' + M('P(q)=u\u2019(q)') + '. R\u00e8gle les curseurs pour tracer la droite ' + M('p=A-B\\,q') + ' qui la repr\u00e9sente, puis valide.'; },
    plot: function (P) { var a = P.a; return { xmin: 0, xmax: a, ymin: 0, ymax: a + 1, xlabel: 'q', ylabel: 'p', curves: [] }; },
    sliders: [{ id: 'A', label: 'A (ordonn\u00e9e \u00e0 l\u2019origine)', min: 0, max: 12, step: 0.5, init: 2 }, { id: 'B', label: 'B (pente)', min: 0, max: 4, step: 0.5, init: 1 }],
    curve: function (v) { return function (q) { return v.A - v.B * q; }; },
    curveLabel: 'ton trac\u00e9',
    fitTarget: function (P) { return { A: P.a, B: 2 }; },
    fitTol: 0.26,
    reveal: function (P) { return { curves: [{ f: function (q) { return P.a - 2 * q; }, color: '#2E6B3C', dash: [6, 4], label: 'P(q)=a\u22122q', lpos: [P.a * 0.15] }] }; },
    hints: function () { return ['D\u00e9rive ' + M('u(x)=ax-x^2') + '.', M('u\u2019(q)=a-2q') + ' donc ' + M('A=a') + ' et ' + M('B=2') + '.']; },
    steps: function (P) { return [M('u\u2019(q)=a-2q') + '.', 'Donc ' + M('A=a=' + P.a) + ' et ' + M('B=2') + '\u00a0: la droite coupe l\u2019axe horizontal en ' + M('q=a/2=' + P.a / 2) + ' (limite de validit\u00e9 du mod\u00e8le).']; }
  });
  ex('n2-06', 2, 'monopole', S3, 'Identifier la perte s\u00e8che', ['perte', 'monopole', 'graph'], {
    kind: 'gchoice',
    gen: function () { var t = pick([[10, 2, 1], [12, 2, 2], [10, 2, 0]]); return { a: t[0], c: t[1], d: t[2] }; },
    stmt: function (P) { return 'Parmi les figures suivantes (' + M('D') + ' en bleu, ' + M('Cm') + ' en ambre, avec ' + M('q_m') + ' et ' + M('q_c') + ' marqu\u00e9s), laquelle gris\u00e8re la <strong>perte s\u00e8che</strong> due au monopole\u00a0?'; },
    options: function (P) {
      var a = P.a, c = P.c, d = P.d, qm = T.qm(a, c, d), qc = T.qc(a, c, d), pm = T.pm(a, c, d), D = function (q) { return a - q; }, Cm = function (q) { return c + d * q; };
      var base = function (sh) { return Object.assign(mkt(a, c, d, { curves: [{ f: D, color: '#3D6C99' }, { f: Cm, color: '#9C5518' }], vlines: [{ x: qm, label: 'q_m', y1: pm }, { x: qc, label: 'q_c', y1: T.pc(a, c, d) }] }), { shades: [sh] }); };
      return [
        { caption: 'Zone entre D et Cm, de q_m \u00e0 q_c', plot: base({ f1: D, f2: Cm, x0: qm, x1: qc, color: 'rgba(40,73,106,.45)' }) },
        { caption: 'Zone sous D, au-dessus de p_m', plot: base({ f1: D, f2: function () { return pm; }, x0: 0, x1: a - pm, color: 'rgba(40,73,106,.45)' }) },
        { caption: 'Zone entre D et Cm, de 0 \u00e0 q_m', plot: base({ f1: D, f2: Cm, x0: 0, x1: qm, color: 'rgba(40,73,106,.45)' }) }
      ];
    },
    correct: function () { return 0; },
    okMsg: function () { return 'La perte s\u00e8che correspond aux unit\u00e9s \u00ab\u00a0non produites\u00a0\u00bb entre ' + M('q_m') + ' et ' + M('q_c') + ' dont la valeur pour le consommateur (' + M('P') + ') d\u00e9passe le co\u00fbt (' + M('Cm') + ').'; },
    wrongMsg: function (P, i) { return i === 2 ? 'Cette zone est le surplus total <em>r\u00e9alis\u00e9</em> sur les unit\u00e9s produites.' : 'Cette zone est un surplus du consommateur\u00a0; la perte s\u00e8che concerne les unit\u00e9s qui ne sont <em>pas</em> produites.'; },
    hints: function () { return ['La perte s\u00e8che = surplus total perdu sur les unit\u00e9s entre ' + M('q_m') + ' et ' + M('q_c') + '.']; },
    steps: function () { return ['Chaque unit\u00e9 entre ' + M('q_m') + ' et ' + M('q_c') + ' vaut ' + M('P(q)') + ' pour le consommateur et co\u00fbte ' + M('Cm(q)<P(q)') + '.', 'Le surplus ' + M('P-Cm') + ' perdu forme le triangle entre ' + M('D') + ' et ' + M('Cm') + '.']; }
  });
  ex('n2-07', 2, 'prod', S2, 'Minimum du co\u00fbt moyen', ['couts', 'echelle', 'graph'], {
    kind: 'click',
    gen: function () { return { F: pick([4, 9, 16]) }; },
    stmt: function (P) { return 'Co\u00fbt ' + M('C(q)=q^2+F') + ' avec ' + M('F=' + P.F) + '. Le graphique montre ' + M('CM(q)') + ' et ' + M('Cm(q)') + '. Clique sur le minimum du co\u00fbt moyen.'; },
    plot: function (P) { var F = P.F, s = Math.sqrt(F); return { xmin: 0, xmax: Math.round(2.4 * s * 10) / 10, ymin: 0, ymax: Math.round(4 * s), xlabel: 'q', ylabel: '\u20ac', curves: [{ f: function (q) { return q + F / q; }, label: 'CM', lpos: [s * 2.2], color: '#3D6C99' }, { f: function (q) { return 2 * q; }, label: 'Cm', color: '#9C5518', lpos: [s * 1.9] }] }; },
    target: function (P) { var s = Math.sqrt(P.F); return { x: s, y: 2 * s }; },
    ptol: { x: 0.05, y: 0.06 },
    spots: function () { return []; },
    reveal: function (P) { var s = Math.sqrt(P.F); return { points: [{ x: s, y: 2 * s, label: 'min CM = Cm' }], vlines: [{ x: s, y1: 2 * s }] }; },
    hints: function () { return ['Le minimum de ' + M('CM') + ' est l\u00e0 o\u00f9 ' + M('Cm') + ' coupe ' + M('CM') + '.']; },
    steps: function (P) { var s = Math.sqrt(P.F); return [M('CM=q+\\dfrac Fq') + ', ' + M('Cm=2q') + '.', M('CM=Cm\\iff \\dfrac Fq=q\\iff q^*=\\sqrt F=' + s) + '.', 'En dessous de ' + M('q^*') + ' : ' + M('Cm<CM') + ' donc ' + M('CM') + ' d\u00e9cro\u00eet (\u00e9conomies d\u2019\u00e9chelle), au-dessus il cro\u00eet (d\u00e9s\u00e9conomies).']; }
  });
  ex('n2-08', 2, 'monopole', S3, 'Le dirigeant et la quantit\u00e9 choisie', ['pdg', 'monopole', 'graph'], {
    kind: 'click',
    gen: function () { var th = pick([[0, '0'], [1 / 3, '1/3'], [2 / 3, '2/3']]); return { a: 10, c: 6, th: th[0], lab: th[1] }; },
    stmt: function (P) { return 'Le dirigeant maximise ' + M('G_\\theta=\\theta R+(1-\\theta)\\Pi') + ' avec ' + M('\\theta=' + P.lab) + ', ' + M('a=10,\\ c=6,\\ d=0') + '. Il \u00e9galise ' + M('R\u2019(q)') + ' au co\u00fbt marginal effectif ' + M('(1-\\theta)c') + ' (droite ambre). Clique sur le couple (quantit\u00e9, prix) qu\u2019il retient.'; },
    plot: function (P) { var a = P.a, c = P.c, e = (1 - P.th) * c; return { xmin: 0, xmax: a, ymin: 0, ymax: 11, xlabel: 'q', ylabel: 'p', curves: [{ f: function (q) { return a - q; }, label: 'D', lpos: [1] }, { f: function (q) { return a - 2 * q; }, color: '#5E80A3', dash: [6, 4], label: 'R\u2019', lpos: [3.2] }], hlines: [{ y: e, color: '#9C5518', label: '(1\u2212\u03b8)c = ' + f(e, 2) }] }; },
    target: function (P) { var q = (P.a - (1 - P.th) * P.c) / 2; return { x: q, y: P.a - q }; },
    ptol: { x: 0.04, y: 0.05 },
    spots: function (P) { var q = (P.a - (1 - P.th) * P.c) / 2; return [{ x: q, y: (1 - P.th) * P.c, msg: 'Tu as cliqu\u00e9 sur l\u2019intersection ' + M('R\u2019=(1-\\theta)c') + ' qui donne ' + M('q_\\theta') + '. Le prix se lit sur la demande.' }]; },
    reveal: function (P) { var q = (P.a - (1 - P.th) * P.c) / 2; return { points: [{ x: q, y: P.a - q, label: '(q\u03b8, p\u03b8)' }], vlines: [{ x: q, y1: P.a - q }] }; },
    hints: function () { return ['' + M('R\u2019(q)=a-2q') + ' ; r\u00e9sous ' + M('a-2q=(1-\\theta)c') + ', puis ' + M('p=a-q') + '.']; },
    steps: function (P) { var q = (P.a - (1 - P.th) * P.c) / 2; return [M('q_\\theta=\\dfrac{a-(1-\\theta)c}{2}=' + f(q, 3)) + '.', M('p_\\theta=a-q_\\theta=' + f(P.a - q, 3)) + '.']; }
  });
  ex('n2-09', 2, 'monopole', S3, 'Quel \u03b8 maximise le bien-\u00eatre\u00a0?', ['pdg', 'bienetre', 'graph'], {
    kind: 'click',
    gen: function () { var t = pick([[10, 6], [9, 6], [8, 6], [10, 8]]); return { a: t[0], c: t[1] }; },
    stmt: function (P) { return 'Courbe du bien-\u00eatre ' + M('W_\\theta') + ' en fonction de ' + M('\\theta\\in[0,1]') + ' (' + M('a=' + P.a + ',\\ c=' + P.c) + '). Clique sur le maximum.'; },
    plot: function (P) { var a = P.a, c = P.c, u = a - c; return { xmin: 0, xmax: 1, ymin: 0, ymax: Math.ceil(u * u / 2 + 1), xlabel: '\u03b8', ylabel: 'W', curves: [{ f: function (t) { return (u + t * c) * (3 * u - t * c) / 8; }, label: 'W\u03b8', lpos: [0.12] }] }; },
    target: function (P) { return { x: (P.a - P.c) / P.c, y: Math.pow(P.a - P.c, 2) / 2 }; },
    ptol: { x: 0.06, y: 0.07 },
    reveal: function (P) { var t = (P.a - P.c) / P.c; return { points: [{ x: t, y: Math.pow(P.a - P.c, 2) / 2, label: '\u03b8* = (a\u2212c)/c' }], vlines: [{ x: t, y1: Math.pow(P.a - P.c, 2) / 2 }] }; },
    hints: function () { return ['Le maximum est atteint quand la quantit\u00e9 choisie \u00e9gale la quantit\u00e9 socialement optimale ' + M('q_c=a-c') + '.']; },
    steps: function (P) { return [M('q_\\theta=q_c\\iff \\dfrac{a-c+\\theta c}{2}=a-c\\iff\\theta^*=\\dfrac{a-c}{c}=' + f((P.a - P.c) / P.c, 3)) + '.', M('W(\\theta^*)=\\dfrac{(a-c)^2}{2}=' + f(Math.pow(P.a - P.c, 2) / 2)) + '.']; }
  });
  ex('n2-10', 2, 'conso', S1, 'Le surplus dans le plan (p, x)', ['surplus', 'graph'], {
    kind: 'gchoice',
    gen: function () { return { a: pick([8, 10]), p: pick([3, 4]) }; },
    stmt: function (P) { return 'Ici le prix est en abscisse et la quantit\u00e9 demand\u00e9e ' + M('x=D(p)=' + P.a + '-p') + ' en ordonn\u00e9e. Quelle figure repr\u00e9sente le surplus du consommateur au prix ' + M('p_0=' + P.p) + '\u00a0?'; },
    options: function (P) {
      var a = P.a, p0 = P.p, D = function (p) { return a - p; };
      var base = function (sh, extra) { return Object.assign({ xmin: 0, xmax: a, ymin: 0, ymax: a + 1, xlabel: 'p', ylabel: 'x', curves: [{ f: D, color: '#3D6C99', label: 'D(p)', lpos: [a * 0.85] }], vlines: [{ x: p0, y1: D(p0), label: 'p0' }], shades: [sh] }, extra || {}); };
      return [
        { caption: 'Aire sous D de p0 \u00e0 a', plot: base({ f1: D, f2: function () { return 0; }, x0: p0, x1: a, color: 'rgba(40,73,106,.45)' }) },
        { caption: 'Aire sous D de 0 \u00e0 p0', plot: base({ f1: D, f2: function () { return 0; }, x0: 0, x1: p0, color: 'rgba(40,73,106,.45)' }) },
        { caption: 'Rectangle p0 \u00d7 D(p0)', plot: base({ f1: function () { return D(p0); }, f2: function () { return 0; }, x0: 0, x1: p0, color: 'rgba(40,73,106,.45)' }) }
      ];
    },
    correct: function () { return 0; },
    okMsg: function () { return M('\\mathrm{Sc}=\\int_{p_0}^{a}D(p)\\,dp') + '\u00a0: pour tous les prix sup\u00e9rieurs \u00e0 ' + M('p_0') + ' (disponibilit\u00e9 \u00e0 payer plus \u00e9lev\u00e9e).'; },
    wrongMsg: function (P, i) { return i === 2 ? 'Le rectangle ' + M('p_0\\times D(p_0)') + ' est la <em>d\u00e9pense</em>, pas le surplus.' : 'Le surplus s\u2019obtient en int\u00e9grant ' + M('D(p)') + ' pour les prix <em>au-dessus</em> de ' + M('p_0') + '.'; },
    hints: function () { return ['Dans ce plan, ' + M('\\mathrm{Sc}=\\int_{p_0}^{a} D(p)\\,dp') + '.']; },
    steps: function () { return ['Surplus = aire sous la demande, \u00e0 droite de ' + M('p_0') + ' (jusqu\u2019au prix maximal ' + M('a') + ').']; }
  });
  ex('n2-11', 2, 'monopole', S3, 'Calculer la perte s\u00e8che sur le graphique', ['perte', 'graph', 'monopole'], {
    kind: 'num',
    gen: function () { var t = pick([[10, 2], [12, 4], [14, 2]]); return { a: t[0], c: t[1] }; },
    stmt: function (P) { return 'Cas ' + M('d=0') + ' (' + M('Cm=c') + ' constant), ' + M('a=' + P.a + ',\\ c=' + P.c) + '. Le triangle gris\u00e9 est la perte s\u00e8che\u00a0; ses sommets sont indiqu\u00e9s. Calcule son aire.'; },
    plot: function (P) { var a = P.a, c = P.c, qm = (a - c) / 2, qc = a - c, pm = a - qm; return { xmin: 0, xmax: a, ymin: 0, ymax: Math.round(a * 1.1), xlabel: 'q', ylabel: 'p', curves: [{ f: function (q) { return a - q; }, label: 'D', lpos: [a * 0.12] }, { f: function () { return c; }, color: '#9C5518', label: 'Cm', lpos: [a * 0.9] }], shades: [{ f1: function (q) { return a - q; }, f2: function () { return c; }, x0: qm, x1: qc, color: 'rgba(40,73,106,.45)', label: 'DWL', lx: qm + (qc - qm) * 0.35, ly: c + (pm - c) * 0.3 }], points: [{ x: qm, y: c, label: '(' + qm + ' ; ' + c + ')' }, { x: qm, y: pm, label: '(' + qm + ' ; ' + pm + ')' }, { x: qc, y: c, label: '(' + qc + ' ; ' + c + ')' }] }; },
    answer: function (P) { var qm = (P.a - P.c) / 2, qc = P.a - P.c; return 0.5 * (qc - qm) * ((P.a - qm) - P.c); },
    hints: function () { return ['Base = diff\u00e9rence des abscisses\u00a0; hauteur = diff\u00e9rence des ordonn\u00e9es des deux sommets align\u00e9s verticalement.']; },
    steps: function (P) { var qm = (P.a - P.c) / 2, qc = P.a - P.c, h = (P.a - qm) - P.c; return ['Base\u00a0: ' + M(qc + '-' + qm + '=' + (qc - qm)) + '. Hauteur\u00a0: ' + M((P.a - qm) + '-' + P.c + '=' + h) + '.', M('DWL=\\tfrac12\\times' + (qc - qm) + '\\times' + h + '=' + f(0.5 * (qc - qm) * h)) + '.', 'V\u00e9rification\u00a0: ' + M('\\dfrac{(a-c)^2}{8}=' + f(Math.pow(P.a - P.c, 2) / 8)) + '.']; }
  });

  /* =========================== NIVEAU 3 (litt\u00e9ral) =========================== */
  var samp = {
    ap: function () { var a = 2 + Math.random() * 4; return { a: a, p: 0.3 + Math.random() * (a - 0.6) }; },
    bp: function () { var b = 2 + Math.random() * 3; return { beta: b, p: 0.3 + Math.random() * (b - 0.5) }; },
    gp: function () { var g = 1.5 + Math.random() * 3; return { gamma: g, p: 0.3 + Math.random() * (g - 0.5) }; },
    al: function () { return { alpha: 0.2 + Math.random() * 0.6, p: 0.5 + Math.random() * 3 }; },
    ac: function () { var c = 0.5 + Math.random() * 2; return { a: c + 0.5 + Math.random() * 5, c: c, d: Math.random() * 3 }; }
  };
  var LIT = function (id, th, sec, title, notions, stmt, vars, ref, sample, extra) {
    ex(id, 3, th, sec, title, notions, Object.assign({
      kind: 'expr', vars: vars, ref: ref, sample: sample, stmt: function () { return stmt; }
    }, extra));
  };
  LIT('n3-01', 'conso', S1, 'Demande quadratique', ['quasi', 'demande', 'maths-deriv', 'syntaxe'],
    'Utilit\u00e9 ' + M('u(x)=x(a-x)') + '. D\u00e9termine la fonction de demande ' + M('D(p)') + ' (en fonction de ' + M('a') + ' et ' + M('p') + ').', ['a', 'p'], function (e) { return (e.a - e.p) / 2; }, samp.ap, {
      hints: function () { return ['Condition d\u2019optimalit\u00e9\u00a0: ' + M('u\u2019(x)=p') + '.', M('u\u2019(x)=a-2x') + '.']; },
      steps: function () { return [M('u\u2019(x)=a-2x') + '.', M('a-2x=p\\Rightarrow D(p)=\\dfrac{a-p}{2}') + '.']; },
      wrong: [{ ref: function (e) { return e.a - e.p; }, msg: 'Tu as r\u00e9solu ' + M('a-x=p') + '\u00a0; la d\u00e9riv\u00e9e de ' + M('ax-x^2') + ' est ' + M('a-2x') + '.' }]
    });
  LIT('n3-02', 'conso', S1, 'Demande logarithmique', ['quasi', 'demande', 'maths-log', 'syntaxe'],
    'Utilit\u00e9 ' + M('u(x)=\\beta\\ln(1+x)') + '. D\u00e9termine ' + M('D(p)') + ' (variables\u00a0: ' + M('\\beta') + ' saisi <span class="pv-kbd">beta</span>, et ' + M('p') + ').', ['beta', 'p'], function (e) { return e.beta / e.p - 1; }, samp.bp, {
      hints: function () { return [M('u\u2019(x)=\\dfrac{\\beta}{1+x}') + ', \u00e9gal \u00e0 ' + M('p') + '.']; },
      steps: function () { return [M('u\u2019(x)=\\dfrac{\\beta}{1+x}=p\\Rightarrow 1+x=\\dfrac{\\beta}{p}') + '.', M('D(p)=\\dfrac{\\beta}{p}-1') + ' (si ' + M('p\\le\\beta') + ', sinon 0).']; },
      wrong: [{ ref: function (e) { return e.beta / e.p; }, msg: 'N\u2019oublie pas le ' + M('1') + '\u00a0: ' + M('1+x=\\beta/p') + ' donc ' + M('x=\\beta/p-1') + '.' }]
    });
  LIT('n3-03', 'conso', S1, 'Demande Cobb-Douglas', ['quasi', 'demande', 'maths-deriv', 'syntaxe'],
    'Utilit\u00e9 ' + M('u(x)=x^{\\alpha}') + ', ' + M('0<\\alpha<1') + '. D\u00e9termine ' + M('D(p)') + ' (saisis <span class="pv-kbd">alpha</span> et ' + M('p') + ' ; puissance avec <span class="pv-kbd">^</span>, par ex. <span class="pv-kbd">(alpha/p)^(1/(1-alpha))</span>).', ['alpha', 'p'], function (e) { return Math.pow(e.alpha / e.p, 1 / (1 - e.alpha)); }, samp.al, {
      hints: function () { return [M('u\u2019(x)=\\alpha x^{\\alpha-1}=p') + ', puis isole ' + M('x') + ' en \u00e9levant \u00e0 la puissance ' + M('\\frac{1}{\\alpha-1}') + '.']; },
      steps: function () { return [M('\\alpha x^{\\alpha-1}=p\\Rightarrow x^{\\alpha-1}=\\dfrac{p}{\\alpha}') + '.', M('x=\\left(\\dfrac p\\alpha\\right)^{\\frac1{\\alpha-1}}=\\left(\\dfrac\\alpha p\\right)^{\\frac1{1-\\alpha}}') + '.']; },
      wrong: [{ ref: function (e) { return e.alpha / e.p; }, msg: 'Il reste \u00e0 \u00e9lever ' + M('\\alpha/p') + ' \u00e0 la puissance ' + M('\\frac1{1-\\alpha}') + '.' }]
    });
  LIT('n3-04', 'conso', S1, 'Demande exponentielle', ['quasi', 'demande', 'maths-log', 'syntaxe'],
    'Utilit\u00e9 ' + M('u(x)=-e^{-\\gamma x}') + '. D\u00e9termine ' + M('D(p)') + ' (saisis <span class="pv-kbd">gamma</span> et ' + M('p') + ' ; logarithme\u00a0: <span class="pv-kbd">ln(...)</span>).', ['gamma', 'p'], function (e) { return Math.log(e.gamma / e.p) / e.gamma; }, samp.gp, {
      hints: function () { return [M('u\u2019(x)=\\gamma e^{-\\gamma x}=p') + ', puis prends le logarithme.']; },
      steps: function () { return [M('\\gamma e^{-\\gamma x}=p\\Rightarrow e^{-\\gamma x}=\\dfrac p\\gamma') + '.', M('-\\gamma x=\\ln\\dfrac p\\gamma\\Rightarrow x=\\dfrac1\\gamma\\ln\\dfrac\\gamma p') + '.']; },
      wrong: [{ ref: function (e) { return Math.log(e.gamma / e.p); }, msg: 'Il manque le facteur ' + M('1/\\gamma') + ' en divisant par ' + M('-\\gamma') + '.' }]
    });
  LIT('n3-05', 'conso', S1, '\u00c9lasticit\u00e9 (demande quadratique)', ['elasticite', 'maths-deriv'],
    'Pour ' + M('D(p)=\\dfrac{a-p}{2}') + ', donne l\u2019\u00e9lasticit\u00e9 ' + M('\\varepsilon(p)=-\\dfrac{p}{D(p)}D\u2019(p)') + '.', ['a', 'p'], function (e) { return e.p / (e.a - e.p); }, samp.ap, {
      hints: function () { return [M('D\u2019(p)=-\\frac12') + '.']; },
      steps: function () { return [M('D\u2019(p)=-\\dfrac12') + '.', M('\\varepsilon=-\\dfrac{p}{(a-p)/2}\\left(-\\dfrac12\\right)=\\dfrac{p}{a-p}') + '.']; },
      wrong: [{ ref: function (e) { return (e.a - e.p) / e.p; }, msg: 'Rapport invers\u00e9\u00a0: c\u2019est ' + M('p/D(p)') + '.' }, { ref: function (e) { return 2 * e.p / (e.a - e.p); }, msg: 'Le facteur ' + M('\\frac12') + ' de ' + M('D\u2019') + ' se simplifie avec celui de ' + M('D') + '.' }]
    });
  LIT('n3-06', 'conso', S1, '\u00c9lasticit\u00e9 (demande logarithmique)', ['elasticite', 'maths-deriv'],
    'Pour ' + M('D(p)=\\dfrac{\\beta}{p}-1') + ', donne ' + M('\\varepsilon(p)') + ' (saisis <span class="pv-kbd">beta</span> et ' + M('p') + ').', ['beta', 'p'], function (e) { return e.beta / (e.beta - e.p); }, samp.bp, {
      hints: function () { return [M('D\u2019(p)=-\\dfrac{\\beta}{p^2}') + '.']; },
      steps: function () { return [M('D\u2019(p)=-\\dfrac{\\beta}{p^2}') + '.', M('\\varepsilon=-\\dfrac{p}{\\beta/p-1}\\left(-\\dfrac\\beta{p^2}\\right)=\\dfrac{\\beta/p}{\\beta/p-1}=\\dfrac{\\beta}{\\beta-p}') + '.']; }
    });
  LIT('n3-07', 'conso', S1, '\u00c9lasticit\u00e9 (demande exponentielle)', ['elasticite', 'maths-log'],
    'Pour ' + M('D(p)=\\dfrac1\\gamma\\ln\\dfrac\\gamma p') + ', donne ' + M('\\varepsilon(p)') + ' (saisis <span class="pv-kbd">gamma</span>, ' + M('p') + ').', ['gamma', 'p'], function (e) { return 1 / Math.log(e.gamma / e.p); }, samp.gp, {
      hints: function () { return [M('D\u2019(p)=-\\dfrac{1}{\\gamma p}') + '.']; },
      steps: function () { return [M('D\u2019(p)=\\dfrac1\\gamma\\cdot\\left(-\\dfrac1p\\right)') + '.', M('\\varepsilon=-\\dfrac{p}{\\frac1\\gamma\\ln(\\gamma/p)}\\left(-\\dfrac1{\\gamma p}\\right)=\\dfrac{1}{\\ln(\\gamma/p)}') + '.']; }
    });
  LIT('n3-08', 'conso', S1, 'Surplus (demande quadratique)', ['surplus', 'quasi', 'maths-deriv'],
    'Pour ' + M('u(x)=x(a-x)') + ' et ' + M('D(p)=\\dfrac{a-p}{2}') + ', calcule ' + M('\\mathrm{Sc}=U(q)-U(0)-pq') + ' au prix ' + M('p') + ' (en fonction de ' + M('a') + ' et ' + M('p') + ').', ['a', 'p'], function (e) { return Math.pow(e.a - e.p, 2) / 4; }, samp.ap, {
      hints: function () { return ['Avec ' + M('q=\\frac{a-p}2') + ' : ' + M('U(q)=aq-q^2') + ' et ' + M('p=a-2q') + '.']; },
      steps: function () { return ['' + M('q=\\dfrac{a-p}{2}') + ', ' + M('U(q)=aq-q^2') + ', ' + M('p=a-2q') + '.', M('\\mathrm{Sc}=aq-q^2-(a-2q)q=q^2=\\dfrac{(a-p)^2}{4}') + '.']; },
      wrong: [{ ref: function (e) { return Math.pow(e.a - e.p, 2) / 2; }, msg: 'Ici ' + M('q=(a-p)/2') + ' et la hauteur du triangle vaut ' + M('a-p') + '\u00a0: v\u00e9rifie base \u00d7 hauteur \u00f7 2 avec la base ' + M('q') + '.' }]
    });
  LIT('n3-09', 'conso', S1, 'Surplus (demande logarithmique)', ['surplus', 'quasi', 'maths-log'],
    'Pour ' + M('u(x)=\\beta\\ln(1+x)') + ' et ' + M('D(p)=\\dfrac\\beta p-1') + ', calcule ' + M('\\mathrm{Sc}') + ' (saisis <span class="pv-kbd">beta</span>, ' + M('p') + ').', ['beta', 'p'], function (e) { return e.beta * Math.log(e.beta / e.p) - e.beta + e.p; }, samp.bp, {
      hints: function () { return [M('U(q)=\\beta\\ln(1+q)=\\beta\\ln(\\beta/p)') + ', ' + M('pq=\\beta-p') + '.']; },
      steps: function () { return [M('q=\\dfrac\\beta p-1') + ', ' + M('1+q=\\dfrac\\beta p') + '.', M('U(q)-U(0)=\\beta\\ln\\dfrac\\beta p') + ' ; ' + M('pq=\\beta-p') + '.', M('\\mathrm{Sc}=\\beta\\ln\\dfrac\\beta p-\\beta+p') + '.']; }
    });
  LIT('n3-10', 'conso', S1, 'Surplus (demande exponentielle)', ['surplus', 'quasi', 'maths-log'],
    'Pour ' + M('u(x)=-e^{-\\gamma x}') + ' et ' + M('D(p)=\\dfrac1\\gamma\\ln\\dfrac\\gamma p') + ', calcule ' + M('\\mathrm{Sc}=U(q)-U(0)-pq') + ' (saisis <span class="pv-kbd">gamma</span>, ' + M('p') + ').', ['gamma', 'p'], function (e) { return 1 - e.p / e.gamma - (e.p / e.gamma) * Math.log(e.gamma / e.p); }, samp.gp, {
      hints: function () { return [M('U(q)-U(0)=1-e^{-\\gamma q}') + ' et ' + M('e^{-\\gamma q}=p/\\gamma') + '.']; },
      steps: function () { return [M('U(q)-U(0)=-e^{-\\gamma q}+1') + ', et ' + M('e^{-\\gamma q}=\\dfrac p\\gamma') + ' (d\u00e9finition de ' + M('q') + ').', M('pq=\\dfrac p\\gamma\\ln\\dfrac\\gamma p') + '.', M('\\mathrm{Sc}=1-\\dfrac p\\gamma-\\dfrac p\\gamma\\ln\\dfrac\\gamma p') + '.']; }
    });
  LIT('n3-11', 'prod', S2, 'Deux facteurs : fonction de co\u00fbt', ['couts', 'echelle', 'maths-opt'],
    'Technologie ' + M('q=\\sqrt{xl}') + ', prix des facteurs ' + M('w') + ' (pour ' + M('x') + ') et ' + M('r') + ' (pour ' + M('l') + '). Fonction de co\u00fbt ' + M('C(q)=\\min\\,wx+rl') + ' sous ' + M('\\sqrt{xl}=q') + '\u00a0? (saisis <span class="pv-kbd">w</span>, <span class="pv-kbd">r</span>, <span class="pv-kbd">q</span> ; racine\u00a0: <span class="pv-kbd">sqrt(...)</span>).', ['w', 'r', 'q'], function (e) { return 2 * e.q * Math.sqrt(e.w * e.r); }, null, {
      hints: function () { return ['TMS = rapport des prix\u00a0: ' + M('\\dfrac{l}{x}=\\dfrac wr') + '.', 'Contrainte ' + M('xl=q^2') + '.']; },
      steps: function () { return [M('l/x=w/r\\Rightarrow l=\\dfrac wr x') + '.', M('xl=q^2\\Rightarrow x=q\\sqrt{r/w},\\ l=q\\sqrt{w/r}') + '.', M('C=wx+rl=q\\sqrt{wr}+q\\sqrt{wr}=2q\\sqrt{wr}') + ' : lin\u00e9aire en ' + M('q') + ', rendements constants.']; },
      wrong: [{ ref: function (e) { return e.q * Math.sqrt(e.w * e.r); }, msg: 'Chacun des deux facteurs co\u00fbte ' + M('q\\sqrt{wr}') + '\u00a0: il y a deux termes \u00e0 additionner.' }]
    });
  LIT('n3-12', 'prod', S2, 'Co\u00fbt fixe : taille minimisant le co\u00fbt moyen', ['couts', 'echelle', 'maths-opt'],
    'Co\u00fbt ' + M('C(q)=wq^2+F') + '. Donne la quantit\u00e9 ' + M('q^*') + ' qui minimise le co\u00fbt moyen (saisis <span class="pv-kbd">F</span> et <span class="pv-kbd">w</span>).', ['F', 'w'], function (e) { return Math.sqrt(e.F / e.w); }, null, {
      hints: function () { return [M('CM=wq+\\dfrac Fq') + ' et ' + M('Cm=2wq') + '.', 'Au minimum de ' + M('CM') + ' on a ' + M('CM=Cm') + '.']; },
      steps: function () { return [M('CM=wq+\\dfrac Fq') + ', ' + M('Cm=2wq') + '.', M('CM=Cm\\iff \\dfrac Fq=wq\\iff q^*=\\sqrt{F/w}') + '.', 'Pour ' + M('q<q^*') + '\u00a0: \u00e9conomies d\u2019\u00e9chelle\u00a0; pour ' + M('q>q^*') + ' : d\u00e9s\u00e9conomies.']; }
    });
  var ACD = function (id, th, sec, title, notions, stmt, ref, extra) { LIT(id, th, sec, title, notions, stmt, ['a', 'c', 'd'], ref, samp.ac, extra); };
  var HEAD = 'Demande inverse ' + M('P(q)=a-q') + ', co\u00fbt ' + M('C(q)=cq+\\dfrac d2q^2') + ' (' + M('a>c>0,\\ d\\ge0') + '). ';
  ACD('n3-13', 'marche', S3, 'Quantit\u00e9 concurrentielle', ['concurrence', 'couts', 'syntaxe'], HEAD + 'Exprime ' + M('q_c') + ' (comportement concurrentiel ' + M('P=Cm') + ').', function (e) { return (e.a - e.c) / (1 + e.d); }, {
    hints: function () { return [M('a-q=c+dq') + '.']; }, steps: function () { return [M('a-q=c+dq\\iff a-c=(1+d)q') + '.', M('q_c=\\dfrac{a-c}{1+d}') + '.']; },
    wrong: [{ ref: function (e) { return (e.a - e.c) / (2 + e.d); }, msg: 'C\u2019est la quantit\u00e9 de monopole. Ici ' + M('P=Cm') + '\u00a0: ' + M('a-q=c+dq') + '.' }]
  });
  ACD('n3-14', 'marche', S3, 'Prix concurrentiel', ['concurrence'], HEAD + 'Exprime le prix ' + M('p_c') + '.', function (e) { return (e.c + e.a * e.d) / (1 + e.d); }, {
    hints: function () { return ['Le prix se lit sur la demande\u00a0: ' + M('p_c=a-q_c') + '.']; }, steps: function () { return [M('p_c=a-\\dfrac{a-c}{1+d}=\\dfrac{a(1+d)-(a-c)}{1+d}=\\dfrac{c+ad}{1+d}') + '.', 'Contr\u00f4le\u00a0: ' + M('Cm(q_c)=c+d q_c=\\dfrac{c+ad}{1+d}') + '.']; }
  });
  ACD('n3-15', 'marche', S3, 'Surplus du consommateur \u00e0 la concurrence', ['surplus', 'quasi', 'concurrence'], HEAD + 'Exprime ' + M('\\mathrm{Sc}_c=U(q_c)-U(0)-p_cq_c') + ' (avec ' + M('U\u2019=P') + ').', function (e) { return Math.pow(e.a - e.c, 2) / (2 * Math.pow(1 + e.d, 2)); }, {
    hints: function () { return [M('U(q)=aq-\\frac{q^2}{2}') + ' et ' + M('p_c=a-q_c') + '.']; },
    steps: function () { return [M('U(q_c)=aq_c-\\dfrac{q_c^2}{2}') + ', ' + M('p_cq_c=aq_c-q_c^2') + '.', M('\\mathrm{Sc}_c=\\dfrac{q_c^2}{2}=\\dfrac{(a-c)^2}{2(1+d)^2}') + '.']; },
    wrong: [{ ref: function (e) { return Math.pow(e.a - e.c, 2) / (2 * (1 + e.d)); }, msg: 'Tu as donn\u00e9 le bien-\u00eatre total ' + M('W_c=\\mathrm{Sc}_c+\\pi_c') + '.' }]
  });
  ACD('n3-16', 'marche', S3, 'Profit \u00e0 la concurrence', ['concurrence', 'couts'], HEAD + 'Exprime le profit ' + M('\\pi_c=p_cq_c-C(q_c)') + '.', function (e) { return e.d * Math.pow(e.a - e.c, 2) / (2 * Math.pow(1 + e.d, 2)); }, {
    hints: function () { return ['Utilise ' + M('p_c=c+dq_c') + '.']; },
    steps: function () { return [M('p_cq_c=cq_c+dq_c^2') + ' et ' + M('C(q_c)=cq_c+\\frac d2q_c^2') + '.', M('\\pi_c=\\dfrac d2q_c^2=\\dfrac{d(a-c)^2}{2(1+d)^2}') + '.']; }
  });
  ACD('n3-17', 'monopole', S3, 'Quantit\u00e9 de monopole', ['monopole', 'maths-opt'], HEAD + 'Exprime ' + M('q_m') + '.', function (e) { return (e.a - e.c) / (2 + e.d); }, {
    hints: function () { return [M('R\u2019(q)=a-2q') + ' ; ' + M('R\u2019=Cm') + '.']; }, steps: function () { return [M('a-2q=c+dq\\iff a-c=(2+d)q') + '.', M('q_m=\\dfrac{a-c}{2+d}') + '.']; },
    wrong: [{ ref: function (e) { return (e.a - e.c) / (1 + e.d); }, msg: 'C\u2019est la quantit\u00e9 concurrentielle. Le monopole utilise ' + M('R\u2019=a-2q') + ' (non ' + M('P') + ').' }]
  });
  ACD('n3-18', 'monopole', S3, 'Prix de monopole', ['monopole'], HEAD + 'Exprime ' + M('p_m') + '.', function (e) { return (e.a * (1 + e.d) + e.c) / (2 + e.d); }, {
    hints: function () { return ['Le prix se lit sur la demande\u00a0: ' + M('p_m=a-q_m') + '.']; }, steps: function () { return [M('p_m=a-\\dfrac{a-c}{2+d}=\\dfrac{a(2+d)-(a-c)}{2+d}=\\dfrac{a(1+d)+c}{2+d}') + '.']; },
    wrong: [{ ref: function (e) { return (e.a - e.c) / (2 + e.d); }, msg: 'Tu as donn\u00e9 ' + M('q_m') + '. Le prix se lit sur la demande\u00a0: ' + M('p_m=a-q_m') + '.' }]
  });
  ACD('n3-19', 'monopole', S3, 'Perte s\u00e8che de monopole', ['perte', 'monopole', 'bienetre'], HEAD + 'Exprime la perte s\u00e8che ' + M('DWL=W(q_c)-W(q_m)') + ', avec ' + M('W(q)=(a-c)q-\\frac{1+d}{2}q^2') + '.', function (e) { return Math.pow(e.a - e.c, 2) / (2 * (1 + e.d) * Math.pow(2 + e.d, 2)); }, {
    hints: function () { return ['Option g\u00e9om\u00e9trique\u00a0: triangle de base ' + M('q_c-q_m') + ' et de hauteur ' + M('P(q_m)-Cm(q_m)') + '.']; },
    steps: function () { return ['Base\u00a0: ' + M('q_c-q_m=\\dfrac{a-c}{(1+d)(2+d)}') + '\u00a0; hauteur\u00a0: ' + M('\\dfrac{a-c}{2+d}') + '.', M('DWL=\\dfrac12\\cdot\\dfrac{a-c}{(1+d)(2+d)}\\cdot\\dfrac{a-c}{2+d}=\\dfrac{(a-c)^2}{2(1+d)(2+d)^2}') + '.']; }
  });
  LIT('n3-20', 'societe', S4, 'Bien-\u00eatre net avec co\u00fbt fixe', ['bienetre', 'maths-opt'],
    'Demande ' + M('D(p)=\\dfrac{a-p}{2}') + ' (donc ' + M('P(q)=a-2q') + '), co\u00fbt ' + M('C(q)=cq+F') + '. Le bien-\u00eatre maximal est atteint pour ' + M('P(q)=c') + '. Donne ' + M('W^*') + ' (saisis <span class="pv-kbd">a</span>, <span class="pv-kbd">c</span>, <span class="pv-kbd">F</span>).', ['a', 'c', 'F'], function (e) { return Math.pow(e.a - e.c, 2) / 4 - e.F; }, function () { var c = 0.5 + Math.random() * 2; return { a: c + 0.5 + Math.random() * 5, c: c, F: Math.random() * 3 }; }, {
      hints: function () { return [M('U(q)=aq-q^2') + ', ' + M('q^*=\\frac{a-c}{2}') + '.']; },
      steps: function () { return [M('P(q)=c\\Rightarrow q^*=\\dfrac{a-c}{2}') + '.', M('W=aq-q^2-cq-F=(a-c)q^*-q^{*2}-F=\\dfrac{(a-c)^2}{4}-F') + '.', 'Il est utile de produire seulement si ' + M('F<\\dfrac{(a-c)^2}{4}') + '.']; }
    });
  ACD('n3-21', 'societe', S4, 'Quantit\u00e9 optimale (rendements d\u00e9croissants)', ['bienetre', 'maths-opt'], 'Demande ' + M('D(p)=\\dfrac{a-p}{2}') + ' (' + M('P(q)=a-2q') + '), co\u00fbt ' + M('C(q)=cq+dq^2') + '. Quantit\u00e9 optimale ' + M('q^*') + ' (maximise ' + M('W=U-C') + ')\u00a0?', function (e) { return (e.a - e.c) / (2 * (1 + e.d)); }, {
    hints: function () { return ['CPO\u00a0: ' + M('P(q)=Cm(q)') + ' avec ' + M('Cm=c+2dq') + '.']; },
    steps: function () { return [M('a-2q=c+2dq\\iff a-c=2(1+d)q') + '.', M('q^*=\\dfrac{a-c}{2(1+d)}') + '.']; },
    wrong: [{ ref: function (e) { return (e.a - e.c) / (2 + e.d); }, msg: 'Le co\u00fbt marginal est ' + M('c+2dq') + ' (et non ' + M('c+dq') + ').' }]
  });
  ACD('n3-22', 'societe', S4, 'Prix optimal (rendements d\u00e9croissants)', ['bienetre'], 'M\u00eame contexte que l\u2019exercice pr\u00e9c\u00e9dent. Exprime le prix optimal ' + M('p^*=P(q^*)') + '.', function (e) { return (e.c + e.a * e.d) / (1 + e.d); }, {
    hints: function () { return [M('p^*=a-2q^*') + '.']; },
    steps: function () { return [M('p^*=a-2q^*=a-\\dfrac{a-c}{1+d}=\\dfrac{c+ad}{1+d}') + '.', 'Contr\u00f4le\u00a0: ' + M('Cm(q^*)=c+2dq^*=\\dfrac{c+ad}{1+d}') + '.']; }
  });

  /* =========================== NIVEAU 4 (probl\u00e8mes) =========================== */
  var vr = function (a, c, d) { return { a: a, c: c, d: d }; };
  ex('n4-01', 4, 'monopole', 'Probl\u00e8mes de synth\u00e8se', 'Monopole et rendements d\u00e9croissants (TD 2, ex. 1.1)', ['monopole', 'perte', 'echelle'], {
    gen: function () { var t = pick([[10, 2, 1], [12, 2, 2], [14, 2, 1], [10, 4, 2]]); return { a: t[0], c: t[1], d: t[2] }; },
    intro: function (P) { return 'Un monopole a le co\u00fbt ' + M('C(q)=cq+\\dfrac d2q^2') + ' face \u00e0 ' + M('D(p)=\\max\\{a-p,0\\}') + '. Valeurs de l\u2019instance\u00a0: ' + M('a=' + P.a + ',\\ c=' + P.c + ',\\ d=' + P.d) + '.'; },
    parts: [
      { label: '1) Rendements', kind: 'mcq', stmt: function () { return 'Les rendements d\u2019\u00e9chelle sont constants si et seulement si\u2026'; }, choices: function () { return [M('d=0'), M('d>0'), M('c=0'), M('d=c')]; }, correct: function () { return 0; },
        hints: function () { return ['Compare ' + M('CM=c+\\frac d2q') + ' et ' + M('Cm=c+dq') + '.']; }, steps: function () { return [M('CM=Cm\\iff d=0') + '.']; } },
      { label: '2) Bien-\u00eatre concurrentiel', kind: 'expr', vars: ['a', 'c', 'd'], sample: samp.ac, stmt: function () { return 'Exprime ' + M('W_c=\\mathrm{Sc}_c+\\pi_c') + ' (saisie\u00a0: <span class="pv-kbd">a</span>, <span class="pv-kbd">c</span>, <span class="pv-kbd">d</span>).'; }, ref: function (e) { return Math.pow(e.a - e.c, 2) / (2 * (1 + e.d)); },
        hints: function () { return [M('\\mathrm{Sc}_c=\\frac{q_c^2}{2}') + ', ' + M('\\pi_c=\\frac d2q_c^2') + ' avec ' + M('q_c=\\frac{a-c}{1+d}') + '.']; },
        steps: function () { return [M('W_c=\\dfrac{1+d}{2}q_c^2=\\dfrac{(a-c)^2}{2(1+d)}') + '.']; } },
      { label: '3) Perte s\u00e8che relative', kind: 'expr', vars: ['d'], sample: function () { return { d: Math.random() * 4 }; }, stmt: function () { return 'Exprime ' + M('DWL/W_c') + ' uniquement en fonction de ' + M('d') + ' (on rappelle ' + M('DWL=\\dfrac{(a-c)^2}{2(1+d)(2+d)^2}') + ').'; }, ref: function (e) { return 1 / Math.pow(2 + e.d, 2); },
        hints: function () { return ['Divise ' + M('DWL') + ' par ' + M('W_c') + ' et simplifie.']; }, steps: function () { return [M('\\dfrac{DWL}{W_c}=\\dfrac{(a-c)^2}{2(1+d)(2+d)^2}\\times\\dfrac{2(1+d)}{(a-c)^2}=\\dfrac1{(2+d)^2}') + '.']; } },
      { label: '4) Application', kind: 'num', stmt: function (P) { return 'Avec ' + M('d=' + P.d) + ', quelle est la perte s\u00e8che relative en pourcentage\u00a0?'; }, answer: function (P) { return 100 / Math.pow(2 + P.d, 2); }, unit: '%', tol: { abs: 0.1 },
        hints: function () { return [M('100/(2+d)^2') + '.']; }, steps: function (P) { return [M('\\dfrac{100}{(2+' + P.d + ')^2}=' + f(100 / Math.pow(2 + P.d, 2), 2) + '\\,\\%') + '.']; } },
      { label: '5) Interpr\u00e9tation', kind: 'mcq', stmt: function () { return 'La perte s\u00e8che relative est la plus forte lorsque\u2026'; }, choices: function () { return ['les rendements sont constants (' + M('d=0') + ')', 'les rendements sont tr\u00e8s d\u00e9croissants (' + M('d') + ' grand)', 'elle ne d\u00e9pend pas de ' + M('d')]; }, correct: function () { return 0; },
        steps: function () { return [M('1/(2+d)^2') + ' est d\u00e9croissante en ' + M('d') + '\u00a0: 25\u00a0% pour ' + M('d=0') + '. Un co\u00fbt marginal croissant limite l\u2019\u00e9cart ' + M('q_c-q_m') + '.']; } }
    ]
  });
  ex('n4-02', 4, 'monopole', 'Probl\u00e8mes de synth\u00e8se', 'Le dirigeant et le chiffre d\u2019affaires (TD 2, ex. 1.2)', ['pdg', 'monopole', 'bienetre', 'elasticite'], {
    gen: function () { var t = pick([[10, 6], [9, 6], [8, 6], [10, 8]]); return { a: t[0], c: t[1] }; },
    intro: function (P) { return 'Un dirigeant maximise ' + M('G_\\theta=\\theta R+(1-\\theta)\\Pi') + ' avec ' + M('P(q)=a-q') + ', ' + M('C(q)=cq') + ', ' + M('a=' + P.a + ',\\ c=' + P.c) + '.'; },
    parts: [
      { label: '1) Quantit\u00e9', kind: 'expr', vars: ['a', 'c', 'theta'], sample: function () { var c = 1 + Math.random() * 3; return { a: c + 0.5 + Math.random() * 4, c: c, theta: Math.random() }; }, stmt: function () { return 'Exprime ' + M('q_\\theta') + ' (saisis <span class="pv-kbd">a</span>, <span class="pv-kbd">c</span>, <span class="pv-kbd">theta</span>).'; }, ref: function (e) { return (e.a - (1 - e.theta) * e.c) / 2; },
        hints: function () { return [M('G_\\theta=R-(1-\\theta)cq') + ', puis CPO.']; }, steps: function () { return [M('G_\\theta(q)=(a-(1-\\theta)c)q-q^2') + '.', M('G_\\theta\u2019=0\\Rightarrow q_\\theta=\\dfrac{a-(1-\\theta)c}{2}') + '.']; },
        wrong: [{ ref: function (e) { return (e.a - e.c) / 2; }, msg: 'C\u2019est la quantit\u00e9 de monopole (' + M('\\theta=0') + '). Tiens compte de ' + M('\\theta') + '\u00a0: le co\u00fbt marginal effectif est ' + M('(1-\\theta)c') + '.' }] },
      { label: '2) Prix', kind: 'expr', vars: ['a', 'c', 'theta'], sample: function () { var c = 1 + Math.random() * 3; return { a: c + 0.5 + Math.random() * 4, c: c, theta: Math.random() }; }, stmt: function () { return 'Exprime le prix ' + M('p_\\theta') + '.'; }, ref: function (e) { return (e.a + (1 - e.theta) * e.c) / 2; },
        hints: function () { return [M('p_\\theta=a-q_\\theta') + '.']; }, steps: function () { return [M('p_\\theta=a-\\dfrac{a-(1-\\theta)c}{2}=\\dfrac{a+(1-\\theta)c}{2}') + ', d\u00e9croissant en ' + M('\\theta') + '.']; } },
      { label: '3) \u03b8 optimal', kind: 'expr', vars: ['a', 'c'], sample: function () { var c = 1 + Math.random() * 3; return { a: c + 0.5 + Math.random() * 4, c: c }; }, stmt: function () { return 'Exprime la valeur ' + M('\\theta^*') + ' pour laquelle ' + M('q_\\theta') + ' co\u00efncide avec l\u2019optimum social ' + M('q_c=a-c') + '.'; }, ref: function (e) { return (e.a - e.c) / e.c; },
        hints: function () { return ['R\u00e9sous ' + M('\\dfrac{a-(1-\\theta)c}{2}=a-c') + '.']; }, steps: function () { return [M('a-c+\\theta c=2(a-c)\\Rightarrow\\theta^*=\\dfrac{a-c}{c}') + '.']; } },
      { label: '4) Condition', kind: 'mcq', stmt: function () { return 'Ce ' + M('\\theta^*') + ' est r\u00e9alisable (' + M('\\theta^*\\le1') + ') si et seulement si\u2026'; }, choices: function () { return [M('a\\le 2c'), M('a\\ge2c'), M('a\\le c'), 'toujours']; }, correct: function () { return 0; },
        steps: function () { return [M('\\dfrac{a-c}{c}\\le1\\iff a\\le2c') + '.']; } },
      { label: '5) Application', kind: 'num', stmt: function (P) { return 'Pour ' + M('a=' + P.a + ',\\ c=' + P.c) + ', calcule le bien-\u00eatre atteint en ' + M('\\theta^*') + ' (' + M('W=\\frac{(a-c)^2}{2}') + ').'; }, answer: function (P) { return Math.pow(P.a - P.c, 2) / 2; }, steps: function (P) { return [M('\\theta^*=' + f((P.a - P.c) / P.c, 3) + '\\le1') + '\u00a0; ' + M('W=\\dfrac{(' + (P.a - P.c) + ')^2}{2}=' + f(Math.pow(P.a - P.c, 2) / 2)) + '.']; } },
      { label: '6) Discussion', kind: 'mcq', stmt: function () { return 'La maximisation du profit pur (' + M('\\theta=0') + ') est-elle souhaitable pour le bien-\u00eatre\u00a0?'; }, choices: function () { return ['Non\u00a0: le monopole produit trop peu (' + M('q_m<q_c') + ') et un l\u00e9ger biais pour le volume am\u00e9liore ' + M('W'), 'Oui\u00a0: le profit mesure toujours la valeur sociale', 'Oui, car ' + M('p=c') + ' \u00e0 l\u2019optimum du monopole'];  }, correct: function () { return 0; },
        steps: function () { return [M('DWL_\\theta=\\dfrac{(a-c-\\theta c)^2}{8}') + ' est strictement positive en ' + M('\\theta=0') + ' et d\u00e9cro\u00eet avec ' + M('\\theta') + ' jusqu\u2019\u00e0 ' + M('\\theta^*') + '.']; } }
    ]
  });
  ex('n4-03', 4, 'societe', 'Probl\u00e8mes de synth\u00e8se', 'Prix optimal et rendements d\u00e9croissants (TD 1, ex. 3.4)', ['bienetre', 'maths-opt', 'couts'], {
    gen: function () { var t = pick([[10, 2, 1], [12, 4, 3], [8, 2, 2]]); return { a: t[0], c: t[1], d: t[2] }; },
    intro: function (P) { return M('D(p)=\\dfrac{a-p}{2}') + ' (donc ' + M('P(q)=a-2q') + '), ' + M('C(q)=cq+dq^2') + ' avec ' + M('a=' + P.a + ',\\ c=' + P.c + ',\\ d=' + P.d) + '. On cherche l\u2019optimum social (' + M('P=Cm') + ').'; },
    parts: [
      { label: '1) Quantit\u00e9', kind: 'expr', vars: ['a', 'c', 'd'], sample: samp.ac, stmt: function () { return 'Exprime ' + M('q^*') + '.'; }, ref: function (e) { return (e.a - e.c) / (2 * (1 + e.d)); }, hints: function () { return [M('a-2q=c+2dq') + '.']; }, steps: function () { return [M('q^*=\\dfrac{a-c}{2(1+d)}') + '.']; } },
      { label: '2) Prix', kind: 'expr', vars: ['a', 'c', 'd'], sample: samp.ac, stmt: function () { return 'Exprime ' + M('p^*=P(q^*)') + '.'; }, ref: function (e) { return (e.c + e.a * e.d) / (1 + e.d); }, steps: function () { return [M('p^*=a-2q^*=\\dfrac{c+ad}{1+d}') + '.']; } },
      { label: '3) Sensibilit\u00e9', kind: 'expr', vars: ['a', 'c', 'd'], sample: samp.ac, stmt: function () { return 'Calcule ' + M('\\dfrac{\\partial p^*}{\\partial d}') + '.'; }, ref: function (e) { return (e.a - e.c) / Math.pow(1 + e.d, 2); },
        hints: function () { return ['Quotient\u00a0: ' + M('\\left(\\frac{u}{v}\\right)\u2019=\\frac{u\u2019v-uv\u2019}{v^2}') + ' avec ' + M('u=c+ad') + ', ' + M('v=1+d') + '.']; }, steps: function () { return [M('\\dfrac{a(1+d)-(c+ad)}{(1+d)^2}=\\dfrac{a-c}{(1+d)^2}') + '.']; } },
      { label: '4) Interpr\u00e9tation', kind: 'mcq', stmt: function () { return 'Quand ' + M('d') + ' augmente (rendements plus d\u00e9croissants), le prix optimal\u2026'; }, choices: function () { return ['augmente (car ' + M('a>c') + ')', 'diminue', 'ne change pas']; }, correct: function () { return 0; }, steps: function () { return ['Le co\u00fbt marginal croissant plus vite rend les unit\u00e9s suppl\u00e9mentaires plus ch\u00e8res\u00a0: ' + M('p^*') + ' monte, ' + M('q^*') + ' baisse.']; } }
    ]
  });
  ex('n4-04', 4, 'societe', 'Probl\u00e8mes de synth\u00e8se', 'Faut-il produire\u00a0? (co\u00fbt fixe, TD 1 ex. 3.2)', ['bienetre', 'couts'], {
    gen: function () { var F = pick([6, 12, 20]); return { a: 10, c: 2, F: F }; },
    intro: function (P) { return M('D(p)=\\dfrac{a-p}{2}') + ', ' + M('C(q)=cq+F') + ', ' + M('a=' + P.a + ',\\ c=' + P.c + ',\\ F=' + P.F) + '.'; },
    parts: [
      { label: '1) Quantit\u00e9 optimale', kind: 'expr', vars: ['a', 'c'], sample: function () { var c = 1 + Math.random() * 2; return { a: c + 1 + Math.random() * 5, c: c }; }, stmt: function () { return 'Exprime ' + M('q^*') + ' (o\u00f9 ' + M('P(q)=c') + ').'; }, ref: function (e) { return (e.a - e.c) / 2; }, steps: function () { return [M('a-2q=c\\Rightarrow q^*=\\dfrac{a-c}{2}') + '.']; } },
      { label: '2) Bien-\u00eatre net', kind: 'expr', vars: ['a', 'c', 'F'], sample: function () { var c = 1 + Math.random() * 2; return { a: c + 1 + Math.random() * 5, c: c, F: Math.random() * 4 }; }, stmt: function () { return 'Exprime ' + M('W^*') + ' (co\u00fbt fixe inclus).'; }, ref: function (e) { return Math.pow(e.a - e.c, 2) / 4 - e.F; }, steps: function () { return [M('W^*=\\dfrac{(a-c)^2}{4}-F') + '.']; } },
      { label: '3) Seuil', kind: 'num', stmt: function (P) { return 'Quelle valeur maximale de ' + M('F') + ' rend la production socialement utile pour ' + M('a=' + P.a + ',\\ c=' + P.c) + '\u00a0?'; }, answer: function (P) { return Math.pow(P.a - P.c, 2) / 4; }, steps: function (P) { return [M('F_{max}=\\dfrac{(a-c)^2}{4}=\\dfrac{' + Math.pow(P.a - P.c, 2) + '}{4}=' + Math.pow(P.a - P.c, 2) / 4) + '.']; } },
      { label: '4) D\u00e9cision', kind: 'mcq', stmt: function (P) { return 'Avec ' + M('F=' + P.F) + ', la production est-elle socialement souhaitable\u00a0?'; }, choices: function () { return ['Oui', 'Non']; }, correct: function (P) { return P.F < 16 ? 0 : 1; }, steps: function (P) { return [M('F=' + P.F + (P.F < 16 ? '<' : '>') + '16') + ', donc ' + (P.F < 16 ? 'oui\u00a0: ' + M('W^*>0') + '.' : 'non\u00a0: ' + M('W^*<0') + ' (le co\u00fbt fixe n\u2019est pas couvert par le surplus).')]; } }
    ]
  });
  ex('n4-05', 4, 'societe', 'Probl\u00e8mes de synth\u00e8se', 'Demande logarithmique (TD 1, ex. 3.3)', ['bienetre', 'maths-log', 'quasi'], {
    gen: function () { return { g: pick([2, 3, 4]), c: pick([0.5, 1]) }; },
    intro: function (P) { return M('D(p)=\\dfrac1\\gamma\\ln\\dfrac\\gamma p') + ' (' + M('u(x)=-e^{-\\gamma x}') + '), co\u00fbt unitaire ' + M('c') + '. Instance\u00a0: ' + M('\\gamma=' + P.g + ',\\ c=' + f(P.c)) + '.'; },
    parts: [
      { label: '1) Utilit\u00e9', kind: 'expr', vars: ['gamma', 'q'], sample: function () { return { gamma: 1 + Math.random() * 3, q: 0.2 + Math.random() * 2 }; }, stmt: function () { return 'Avec ' + M('U\u2019(q)=P(q)=\\gamma e^{-\\gamma q}') + ' et ' + M('U(0)=0') + ' (utilit\u00e9 normalis\u00e9e), exprime ' + M('U(q)') + ' (saisie\u00a0: <span class="pv-kbd">exp(...)</span>).'; }, ref: function (e) { return 1 - Math.exp(-e.gamma * e.q); }, steps: function () { return [M('U(q)=\\int_0^q\\gamma e^{-\\gamma t}dt=1-e^{-\\gamma q}') + '.']; } },
      { label: '2) Optimum', kind: 'expr', vars: ['gamma', 'c'], sample: function () { var g = 1.5 + Math.random() * 3; return { gamma: g, c: 0.2 + Math.random() * (g - 0.4) }; }, stmt: function () { return 'Quantit\u00e9 optimale ' + M('q^*') + ' (\u00e9gale ' + M('P(q)=c') + ').'; }, ref: function (e) { return Math.log(e.gamma / e.c) / e.gamma; }, steps: function () { return [M('\\gamma e^{-\\gamma q}=c\\Rightarrow q^*=\\dfrac1\\gamma\\ln\\dfrac\\gamma c') + '.']; } },
      { label: '3) Bien-\u00eatre', kind: 'num', stmt: function (P) { return 'Calcule ' + M('W^*=U(q^*)-cq^*') + ' pour ' + M('\\gamma=' + P.g + ',\\ c=' + f(P.c)) + '.'; }, answer: function (P) { return 1 - P.c / P.g - (P.c / P.g) * Math.log(P.g / P.c); }, tol: { abs: 0.006 },
        hints: function () { return [M('U(q^*)=1-e^{-\\gamma q^*}=1-c/\\gamma') + '.']; }, steps: function (P) { var q = Math.log(P.g / P.c) / P.g; return [M('q^*=' + f(q, 4)) + ', ' + M('U(q^*)=1-c/\\gamma=' + f(1 - P.c / P.g, 4)) + '.', M('W^*=' + f(1 - P.c / P.g, 4) + '-' + f(P.c, 2) + '\\times' + f(q, 4) + '=' + f(1 - P.c / P.g - P.c * q, 4)) + '.']; } },
      { label: '4) Cas limite', kind: 'mcq', stmt: function () { return 'Si ' + M('c\\ge\\gamma') + ' (co\u00fbt sup\u00e9rieur \u00e0 la disposition \u00e0 payer maximale ' + M('P(0)=\\gamma') + '), que vaut ' + M('q^*') + '\u00a0?'; }, choices: function () { return [M('q^*=0') + ' : il ne faut pas produire', M('q^*>0') + ' mais petit', 'Impossible \u00e0 dire']; }, correct: function () { return 0; }, steps: function () { return ['Le prix maximal que paie le consommateur est ' + M('\\gamma') + '\u00a0: aucune unit\u00e9 ne vaut son co\u00fbt, donc ' + M('q^*=0') + '.']; } }
    ]
  });
  ex('n4-06', 4, 'conso', 'Probl\u00e8mes de synth\u00e8se', 'Quatre pr\u00e9f\u00e9rences, un m\u00eame prix (bilan TD 1)', ['surplus', 'quasi', 'maths-log'], {
    gen: function () { return {}; },
    intro: function () { return 'Prix ' + M('p_0=0{,}4') + '. Param\u00e8tres\u00a0: Cobb-Douglas ' + M('\\alpha=\\tfrac12') + ', quadratique ' + M('a=1') + ', logarithmique ' + M('\\beta=1') + ', exponentielle ' + M('\\gamma=1') + '. Calcule le surplus dans chaque cas (' + M('\\mathrm{Sc}=U(q)-U(0)-p_0q') + ').'; },
    parts: [
      { label: '1) Cobb-Douglas', kind: 'num', stmt: function () { return M('u=\\sqrt x') + ', ' + M('q=(0{,}5/0{,}4)^2') + '. Calcule ' + M('\\mathrm{Sc}') + '.'; }, answer: function () { return 0.625; }, tol: { abs: 0.006 }, steps: function () { return [M('q=1{,}5625') + ', ' + M('U=\\sqrt q=1{,}25') + ', ' + M('p_0q=0{,}625') + '.', M('\\mathrm{Sc}=0{,}625') + '.']; } },
      { label: '2) Quadratique', kind: 'num', stmt: function () { return M('D(p)=\\frac{1-p}2') + '. Calcule ' + M('\\mathrm{Sc}=\\dfrac{(a-p)^2}{4}') + '.'; }, answer: function () { return 0.09; }, tol: { abs: 0.004 }, steps: function () { return [M('\\dfrac{(1-0{,}4)^2}{4}=0{,}09') + '.']; } },
      { label: '3) Logarithmique', kind: 'num', stmt: function () { return 'Calcule ' + M('\\mathrm{Sc}=\\ln(1/p_0)-1+p_0') + '.'; }, answer: function () { return Math.log(2.5) - 0.6; }, tol: { abs: 0.006 }, steps: function () { return [M('\\ln(2{,}5)-1+0{,}4=0{,}3163') + '.']; } },
      { label: '4) Exponentielle', kind: 'num', stmt: function () { return 'Calcule ' + M('\\mathrm{Sc}=1-p_0-p_0\\ln(1/p_0)') + '.'; }, answer: function () { return 1 - 0.4 - 0.4 * Math.log(2.5); }, tol: { abs: 0.006 }, steps: function () { return [M('1-0{,}4-0{,}4\\times0{,}9163=0{,}2335') + '.']; } },
      { label: '5) Classement', kind: 'mcq', stmt: function () { return 'Classe par surplus d\u00e9croissant.'; }, choices: function () { return ['Cobb-Douglas > logarithmique > exponentielle > quadratique', 'Quadratique > exponentielle > logarithmique > Cobb-Douglas', 'Logarithmique > Cobb-Douglas > exponentielle > quadratique']; }, correct: function () { return 0; }, steps: function () { return [M('0{,}625>0{,}316>0{,}234>0{,}09') + '.']; } }
    ]
  });
  ex('n4-07', 4, 'societe', 'Probl\u00e8mes de synth\u00e8se', 'Optimum social Cobb-Douglas (TD 1, ex. 3.1)', ['bienetre', 'demande', 'surplus'], {
    gen: function () { return { al: 0.5, c: pick([0.25, 0.5]) }; },
    intro: function (P) { return M('D(p)=(\\alpha/p)^{\\frac1{1-\\alpha}}') + ' (' + M('u(x)=x^{\\alpha}') + '), co\u00fbt unitaire ' + M('c') + '. Instance\u00a0: ' + M('\\alpha=\\tfrac12,\\ c=' + f(P.c, 2)) + '.'; },
    parts: [
      { label: '1) Optimum', kind: 'expr', vars: ['alpha', 'c'], sample: function () { return { alpha: 0.2 + Math.random() * 0.6, c: 0.2 + Math.random() * 1.2 }; }, stmt: function () { return 'L\u2019optimum social impose ' + M('P(q)=c') + ', donc ' + M('D(c)') + '. Exprime ' + M('q^*') + ' (saisie <span class="pv-kbd">(alpha/c)^(1/(1-alpha))</span>).'; }, ref: function (e) { return Math.pow(e.alpha / e.c, 1 / (1 - e.alpha)); }, steps: function () { return [M('q^*=D(c)=\\left(\\dfrac\\alpha c\\right)^{\\frac1{1-\\alpha}}') + '.']; } },
      { label: '2) Bien-\u00eatre', kind: 'num', stmt: function (P) { return 'Calcule ' + M('W^*=U(q^*)-cq^*') + ' pour ' + M('\\alpha=\\frac12,\\ c=' + f(P.c, 2)) + '.'; }, answer: function (P) { var q = Math.pow(0.5 / P.c, 2); return Math.sqrt(q) - P.c * q; }, tol: { abs: 0.006 },
        hints: function () { return ['On a ' + M('cq^*=\\alpha q^{*\\alpha}') + ' donc ' + M('W^*=(1-\\alpha)q^{*\\alpha}') + '.']; }, steps: function (P) { var q = Math.pow(0.5 / P.c, 2); return [M('q^*=(0{,}5/' + f(P.c, 2) + ')^2=' + f(q, 4)) + '.', M('U=\\sqrt{q^*}=' + f(Math.sqrt(q), 4) + ',\\ cq^*=' + f(P.c * q, 4)) + '.', M('W^*=' + f(Math.sqrt(q) - P.c * q, 4)) + '.']; } }
    ]
  });

  /* ============ AJOUT v1.1 — monopole régulé (TD 2, 1.3) et double marge (TD 2, 2.1) ============ */
  PV.NOTIONS.trinome = 'Trinôme du second degré et discriminant Δ';
  PV.NOTIONS.regule = 'Monopole régulé (tarification au coût moyen)';
  PV.NOTIONS.nash = 'Meilleure réponse et équilibre en prix';
  PV.NOTIONS.doublemarge = 'Double marge et intégration verticale';
  var S5 = 'Double marge (biens complémentaires)';
  var RG = [[10, 2, 12], [10, 2, 7], [10, 2, 15], [8, 2, 5], [12, 2, 21], [12, 2, 24], [9, 3, 8], [14, 2, 32], [14, 2, 35]];
  var rgGen = function () { var t = pick(RG); return { a: t[0], c: t[1], F: t[2] }; };
  function rg(P) {
    var k = P.a - P.c, D = k * k - 4 * P.F, s = Math.sqrt(D), qr = (k + s) / 2;
    return { k: k, D: D, s: s, qr: qr, pr: P.a - qr, qm: k / 2, pm: (P.a + P.c) / 2, pim: k * k / 4 - P.F, W: qr * qr / 2, dwl: (k - s) * (k - s) / 8 };
  }
  var rgInst = function (P) { return M('a=' + P.a + ',\\ c=' + P.c + ',\\ F=' + P.F); };
  var rgIntro = function (P) { return 'Monopole de coût ' + M('C(q)=cq+F') + ' face à ' + M('P(q)=a-q') + '. Instance\u00a0: ' + rgInst(P) + '.'; };
  var sRG = function () { var k = 1 + Math.random() * 6, c = 0.5 + Math.random() * 2; return { a: c + k, c: c, F: Math.random() * 0.85 * k * k / 4 }; };
  var kb = function (x) { return '<span class="pv-kbd">' + x + '</span>'; };

  /* ---- Niveau 1 ---- */
  ex('n1-13', 1, 'monopole', S3, 'Discriminant de la contrainte de profit nul', ['trinome', 'regule', 'maths-opt'], {
    kind: 'num', gen: rgGen,
    stmt: function (P) { return 'Un monopole a le coût ' + M('C(q)=cq+F') + ' et la demande inverse ' + M('P(q)=a-q') + ' (' + rgInst(P) + '). Son profit s\u2019annule quand ' + M('q^2-(a-c)q+F=0') + '. Calcule le discriminant ' + M('\\Delta=B^2-4AC') + ' de ce trinôme.'; },
    answer: function (P) { return rg(P).D; },
    hints: function () { return ['Identifie ' + M('A') + ', ' + M('B') + ', ' + M('C') + ' dans ' + M('Aq^2+Bq+C=0') + '\u00a0: ici ' + M('B=-(a-c)') + '.']; },
    steps: function (P) { var r = rg(P); return ['Coefficients\u00a0: ' + M('A=1,\\ B=-(a-c)=-' + r.k + ',\\ C=F=' + P.F) + '.', M('\\Delta=B^2-4AC=(-' + r.k + ')^2-4\\times1\\times' + P.F + '=' + (r.k * r.k) + '-' + (4 * P.F) + '=' + f(r.D)) + '.', 'Forme littérale\u00a0: ' + M('\\Delta=(a-c)^2-4F=4\\left[\\dfrac{(a-c)^2}{4}-F\\right]') + '.']; },
    interp: function (P) { return ['' + M('\\Delta>0') + '\u00a0: il existe deux quantités pour lesquelles le prix couvre exactement le coût total (profit nul). ' + M('\\Delta') + ' compare le coût fixe ' + M('F') + ' au profit brut maximal du monopole, ' + M('\\frac{(a-c)^2}{4}') + '.', 'Si ' + M('\\Delta<0') + ' (coût fixe trop élevé), aucun prix ne couvre ' + M('F') + '\u00a0: le marché n\u2019existe pas sans subvention.']; },
    wrong: [{ v: function (P) { return Math.pow(P.a - P.c, 2) - 2 * P.F; }, msg: 'Le terme est ' + M('4AC=4F') + ' (et non ' + M('2F') + ').' }]
  });
  ex('n1-14', 1, 'monopole', S3, 'Quantité régulée (tarification au coût moyen)', ['regule', 'trinome', 'monopole'], {
    kind: 'num', gen: rgGen,
    stmt: function (P) { return 'Le régulateur impose la plus grande quantité compatible avec un profit nul. Avec ' + M('C(q)=cq+F') + ', ' + M('P(q)=a-q') + ' et ' + rgInst(P) + ', calcule ' + M('q_r=\\dfrac{(a-c)+\\sqrt{\\Delta}}{2}') + '.'; },
    answer: function (P) { return rg(P).qr; },
    hints: function () { return ['Calcule d\u2019abord ' + M('\\Delta=(a-c)^2-4F') + ', puis sa racine carrée.']; },
    steps: function (P) { var r = rg(P); return [M('\\Delta=' + r.k + '^2-4\\times' + P.F + '=' + f(r.D)) + ', ' + M('\\sqrt\\Delta=' + f(r.s)) + '.', M('q_r=\\dfrac{' + r.k + '+' + f(r.s) + '}{2}=' + f(r.qr)) + '.', 'Contrôle\u00a0: prix ' + M('p_r=a-q_r=' + f(r.pr) + '=CM(q_r)=c+F/q_r') + '.']; },
    interp: function () { return ['Profit nul ' + M('\\iff p=CM(q)') + '\u00a0: le régulateur fait payer à chaque unité son coût moyen (variable + part du coût fixe).', 'On prend la plus grande racine car le bien-être croît avec la quantité jusqu\u2019à ' + M('q_c=a-c') + '\u00a0: on produit autant que le budget le permet.']; },
    wrong: [{ v: function (P) { var r = rg(P); return (r.k - r.s) / 2; }, msg: 'C\u2019est la plus petite racine\u00a0; elle donne aussi un profit nul mais un bien-être bien plus faible. Retiens le signe +.' }]
  });
  ex('n1-15', 1, 'monopole', S3, 'Profit du monopole libre avec coût fixe', ['monopole', 'couts'], {
    kind: 'num', gen: rgGen,
    stmt: function (P) { return 'Monopole libre, ' + M('C(q)=cq+F') + ', ' + M('P(q)=a-q') + ', ' + rgInst(P) + '. Calcule son profit ' + M('\\pi_m=p_mq_m-C(q_m)') + '.'; },
    answer: function (P) { return rg(P).pim; },
    hints: function () { return ['Monopole\u00a0: ' + M('R\u2032(q)=Cm') + ' donne ' + M('q_m=\\frac{a-c}{2}') + '\u00a0; prix sur la demande\u00a0; puis recette moins coût total (fixe inclus).']; },
    steps: function (P) { var r = rg(P); return [M('q_m=\\dfrac{a-c}{2}=' + f(r.qm) + ',\\ p_m=a-q_m=' + f(r.pm)) + '.', 'Recette ' + M(f(r.pm) + '\\times' + f(r.qm) + '=' + f(r.pm * r.qm)) + '. Coût ' + M('c\\,q_m+F=' + f(P.c * r.qm) + '+' + P.F + '=' + f(P.c * r.qm + P.F)) + '.', M('\\pi_m=' + f(r.pm * r.qm) + '-' + f(P.c * r.qm + P.F) + '=' + f(r.pim)) + '.']; },
    interp: function (P) { return ['Le monopole fait payer une marge ' + M('p_m-c=\\frac{a-c}{2}') + ' sur chaque unité\u00a0: ' + M('\\frac{(a-c)^2}{4}') + ' de marge brute, dont il retranche le coût fixe ' + M('F') + '.', 'Le profit est positif tant que ' + M('F\\le\\frac{(a-c)^2}{4}') + '\u00a0: c\u2019est la condition pour que le monopole libre reste sur le marché.']; }
  });
  var dmGen = function () { var t = pick([[12, 1], [12, 2], [18, 3], [18, 2], [24, 4], [24, 2]]); return { a: t[0], m: t[1] }; };
  ex('n1-16', 1, 'monopole', S5, 'Double marge : prix d\u2019équilibre d\u2019un intrant', ['nash', 'doublemarge', 'monopole'], {
    kind: 'num', gen: dmGen,
    stmt: function (P) { return 'Deux monopoles fournissent deux intrants complémentaires, le bien final se vend au prix ' + M('p=m_1p_1+m_2p_2') + ' avec ' + M('D(p)=a-p') + '. On montre que ' + M('m_1p_1=m_2p_2=\\frac a3') + ' à l\u2019équilibre de Nash en prix. Avec ' + M('a=' + P.a + ',\\ m_1=' + P.m) + ', calcule ' + M('p_1^*') + '.'; },
    answer: function (P) { return P.a / (3 * P.m); },
    hints: function () { return ['Chaque monopole obtient le tiers de ' + M('a') + ' sous la forme ' + M('m_1p_1') + '.']; },
    steps: function (P) { return [M('m_1p_1^*=\\dfrac a3=' + f(P.a / 3)) + '.', M('p_1^*=\\dfrac{a}{3m_1}=\\dfrac{' + P.a + '}{' + (3 * P.m) + '}=' + f(P.a / (3 * P.m))) + '.']; },
    interp: function (P) { return ['Chaque monopole se comporte comme s\u2019il était seul sur le bien final et ignorait que l\u2019autre ajoute aussi sa marge\u00a0: la marge totale ' + M('m_1p_1+m_2p_2=\\frac{2a}{3}') + ' dépasse celle d\u2019un monopole unique (' + M('a/2') + ').']; }
  });
  ex('n1-17', 1, 'monopole', S5, 'Double marge : écart de prix avec l\u2019intégration', ['doublemarge', 'monopole'], {
    kind: 'num', gen: function () { return { a: pick([12, 18, 24, 30]) }; },
    stmt: function (P) { return 'Même situation, avec ' + M('a=' + P.a) + '. Prix final avec deux monopoles indépendants\u00a0: ' + M('p_{dec}=\\frac{2a}3') + '\u00a0; avec un seul producteur (intégré)\u00a0: ' + M('p_{int}=\\frac a2') + '. Calcule ' + M('p_{dec}-p_{int}') + '.'; },
    answer: function (P) { return P.a / 6; },
    hints: function () { return ['Réduis au même dénominateur\u00a0: ' + M('\\frac23-\\frac12') + '.']; },
    steps: function (P) { return [M('p_{dec}=' + f(2 * P.a / 3) + ',\\ p_{int}=' + f(P.a / 2)) + '.', M('p_{dec}-p_{int}=\\left(\\dfrac23-\\dfrac12\\right)a=\\dfrac a6=' + f(P.a / 6)) + '.'];},
    interp: function () { return ['L\u2019intégration fait baisser le prix final\u00a0: elle supprime la double marge. Les consommateurs achètent plus, et les producteurs gagnent aussi (leur profit joint augmente)\u00a0: tout le monde est gagnant.']; }
  });

  /* ---- Niveau 2 ---- */
  var cmPlot = function (P, extra) {
    var a = P.a, c = P.c, F = P.F;
    return Object.assign({ xmin: 0, xmax: a, ymin: 0, ymax: Math.round(a * 1.1), xlabel: 'q', ylabel: 'p', curves: [
      { f: function (q) { return a - q; }, color: '#3D6C99', label: 'D = P(q)', lpos: [a * 0.1] },
      { f: function () { return c; }, color: '#9C5518', label: 'Cm', lpos: [a * 0.93], dash: [6, 4] },
      { f: function (q) { return c + F / q; }, color: '#4A5A6A', label: 'CM', lpos: [a * 0.95] }] }, extra || {});
  };
  ex('n2-12', 2, 'monopole', S3, 'Repérer le point régulé (profit nul)', ['regule', 'couts', 'graph'], {
    kind: 'click', gen: rgGen,
    stmt: function (P) { return 'Demande ' + M('D=P(q)') + ', coût marginal ' + M('Cm=c') + ' et coût moyen ' + M('CM=c+F/q') + ' (' + rgInst(P) + '). Clique sur le point où le régulateur fixe prix et quantité (profit nul, bien-être maximal parmi les points à profit nul).'; },
    plot: function (P) { return cmPlot(P); },
    target: function (P) { var r = rg(P); return { x: r.qr, y: r.pr }; },
    reveal: function (P) { var r = rg(P); return { points: [{ x: r.qr, y: r.pr, label: '(q_r, p_r)' }], vlines: [{ x: r.qr, y1: r.pr, label: 'q_r' }], hlines: [{ y: r.pr, x1: r.qr, label: 'p_r' }] }; },
    hints: function () { return ['Profit nul ' + M('\\iff p=CM(q)') + '\u00a0: cherche l\u2019intersection de ' + M('D') + ' et ' + M('CM') + '. Il y en a deux\u00a0; retiens celle de droite.']; },
    steps: function (P) { var r = rg(P); return ['Profit nul\u00a0: ' + M('P(q)=CM(q)\\iff a-q=c+F/q') + '.', 'Intersections en ' + M('q=\\frac{(a-c)\\pm\\sqrt\\Delta}{2}') + ' soit ' + M('q=' + f((r.k - r.s) / 2) + '\\text{ ou }' + f(r.qr)) + '.', 'On retient la plus grande\u00a0: ' + M('q_r=' + f(r.qr) + ',\\ p_r=' + f(r.pr)) + '.']; },
    interp: function () { return ['Entre les deux intersections, la demande est au-dessus du coût moyen (profit positif)\u00a0; le régulateur pousse la quantité jusqu\u2019au bout de cette zone, donc au plus bas prix compatible avec l\u2019équilibre budgétaire.', 'Le prix reste supérieur au coût marginal (' + M('p_r>c') + ')\u00a0: c\u2019est un optimum de second rang.']; }
  });
  ex('n2-13', 2, 'monopole', S3, 'Perte sèche de la régulation (graphique)', ['perte', 'regule', 'graph'], {
    kind: 'num', gen: rgGen,
    stmt: function (P) { return 'Le triangle grisé est la perte sèche résiduelle du monopole régulé (' + rgInst(P) + '). Ses sommets sont indiqués\u00a0; calcule son aire.'; },
    plot: function (P) {
      var a = P.a, c = P.c, r = rg(P), qc = r.k;
      return cmPlot(P, { shades: [{ f1: function (q) { return a - q; }, f2: function () { return c; }, x0: r.qr, x1: qc, color: 'rgba(40,73,106,.45)', label: 'DWL', lx: r.qr + (qc - r.qr) * 0.3, ly: c + (r.pr - c) * 0.25 }],
        points: [{ x: r.qr, y: r.pr, label: '(' + f(r.qr) + ' ; ' + f(r.pr) + ')' }, { x: r.qr, y: c, label: '(' + f(r.qr) + ' ; ' + c + ')' }, { x: qc, y: c, label: '(' + qc + ' ; ' + c + ')' }] });
    },
    answer: function (P) { var r = rg(P); return 0.5 * (r.k - r.qr) * (r.pr - P.c); },
    hints: function () { return ['Base = ' + M('q_c-q_r') + ' (horizontale)\u00a0; hauteur = ' + M('p_r-c') + ' (verticale).']; },
    steps: function (P) { var r = rg(P), b = r.k - r.qr, h = r.pr - P.c; return ['Base\u00a0: ' + M(r.k + '-' + f(r.qr) + '=' + f(b)) + '. Hauteur\u00a0: ' + M(f(r.pr) + '-' + P.c + '=' + f(h)) + '.', M('DWL_r=\\tfrac12\\times' + f(b) + '\\times' + f(h) + '=' + f(0.5 * b * h)) + '.', 'Contrôle\u00a0: ' + M('\\dfrac{[(a-c)-\\sqrt\\Delta]^2}{8}=' + f(r.dwl)) + '.']; },
    interp: function () { return ['Ce triangle mesure la valeur des unités entre ' + M('q_r') + ' et ' + M('q_c') + ' que les consommateurs valoriseraient plus que leur coût marginal mais qui ne sont pas produites, car le prix devrait alors passer sous le coût moyen.', 'C\u2019est le prix à payer de l\u2019équilibre budgétaire\u00a0: moindre que celle du monopole libre.']; }
  });
  ex('n2-14', 2, 'monopole', S5, 'Équilibre en prix dans le plan (p1, p2)', ['nash', 'doublemarge', 'graph'], {
    kind: 'click', gen: function () { var t = pick([[1, 1], [1, 2], [2, 1], [2, 2]]); return { a: pick([12, 18]), m: t[0], n: t[1] }; },
    stmt: function (P) { return 'Deux monopoles, ' + M('m_1=' + P.m + ',\\ m_2=' + P.n + ',\\ a=' + P.a) + '. Les droites sont les meilleures réponses de 1 (en bleu) et de 2 (en ambre) dans le plan ' + M('(p_1,p_2)') + '. Clique sur l\u2019équilibre de Nash.'; },
    plot: function (P) {
      var a = P.a, m = P.m, n = P.n;
      return { xmin: 0, xmax: a / m, ymin: 0, ymax: a / n * 1.05, xlabel: 'p1', ylabel: 'p2', curves: [
        { f: function (x) { return (a - 2 * m * x) / n; }, color: '#3D6C99', label: 'RM 1', lpos: [a / m * 0.1] },
        { f: function (x) { return (a - m * x) / (2 * n); }, color: '#9C5518', label: 'RM 2', lpos: [a / m * 0.8] }] };
    },
    target: function (P) { return { x: P.a / (3 * P.m), y: P.a / (3 * P.n) }; },
    reveal: function (P) { var x = P.a / (3 * P.m), y = P.a / (3 * P.n); return { points: [{ x: x, y: y, label: '(p1*, p2*)' }], vlines: [{ x: x, y1: y, label: 'p1*' }], hlines: [{ y: y, x1: x, label: 'p2*' }] }; },
    hints: function () { return ['À l\u2019équilibre de Nash, les deux meilleures réponses sont satisfaites en même temps\u00a0: intersection des deux droites.']; },
    steps: function (P) { return ['RM 1\u00a0: ' + M('p_1=\\dfrac{a-m_2p_2}{2m_1}') + '\u00a0; RM 2\u00a0: ' + M('p_2=\\dfrac{a-m_1p_1}{2m_2}') + '.', 'En posant ' + M('x_i=m_ip_i') + '\u00a0: ' + M('x_1=\\frac{a-x_2}{2},\\ x_2=\\frac{a-x_1}{2}\\Rightarrow x_1=x_2=\\frac a3') + '.', M('p_1^*=' + f(P.a / (3 * P.m)) + ',\\ p_2^*=' + f(P.a / (3 * P.n))) + '.']; },
    interp: function () { return ['Chaque droite donne le meilleur prix d\u2019un monopole face au prix de l\u2019autre\u00a0: elles sont décroissantes, car les intrants sont complémentaires (un prix élevé chez l\u2019un réduit la demande de l\u2019autre, qui compense en baissant son prix).', 'Les pentes se coupent «\u00a0en spirale\u00a0»\u00a0: le tâtonnement converge vers l\u2019équilibre.']; }
  });

  /* ---- Niveau 3 ---- */
  var KV = 'saisis ' + kb('a') + ', ' + kb('c') + ', ' + kb('F') + ' (et ' + kb('sqrt(...)') + ' pour la racine)';
  LIT('n3-30', 'monopole', S3, 'Discriminant du monopole régulé', ['trinome', 'regule'],
    M('C(q)=cq+F') + ', ' + M('P(q)=a-q') + '. Le profit s\u2019annule quand ' + M('q^2-(a-c)q+F=0') + '. Exprime le discriminant ' + M('\\Delta') + ' (' + KV + ').', ['a', 'c', 'F'], function (e) { return Math.pow(e.a - e.c, 2) - 4 * e.F; }, sRG, {
      hints: function () { return [M('A=1,\\ B=-(a-c),\\ C=F') + ' et ' + M('\\Delta=B^2-4AC') + '.']; },
      steps: function () { return [M('A=1,\\ B=-(a-c),\\ C=F') + '.', M('\\Delta=B^2-4AC=(a-c)^2-4F') + '.']; },
      interp: function () { return [M('\\Delta=4\\left[\\frac{(a-c)^2}{4}-F\\right]') + ' est positif si et seulement si le profit brut maximal ' + M('\\frac{(a-c)^2}{4}') + ' du monopole couvre le coût fixe\u00a0: c\u2019est la condition d\u2019existence du marché.']; },
      wrong: [{ ref: function (e) { return Math.pow(e.a - e.c, 2) - 2 * e.F; }, msg: M('4AC=4\\times1\\times F=4F') + '.' }, { ref: function (e) { return (e.a - e.c) * (e.a - e.c) + 4 * e.F; }, msg: 'Le signe est ' + M('B^2-4AC') + ' (moins).' }]
    });
  LIT('n3-31', 'monopole', S3, 'Quantité du monopole régulé', ['regule', 'trinome', 'maths-opt'],
    'Le régulateur maximise le bien-être sous ' + M('\\pi\\ge0') + '\u00a0: la contrainte est saturée et on retient la plus grande racine. Exprime ' + M('q_r') + ' (' + KV + ').', ['a', 'c', 'F'], function (e) { return ((e.a - e.c) + Math.sqrt(Math.pow(e.a - e.c, 2) - 4 * e.F)) / 2; }, sRG, {
      hints: function () { return ['Racines de ' + M('q^2-(a-c)q+F=0') + '\u00a0: ' + M('q=\\frac{-B\\pm\\sqrt\\Delta}{2A}') + ' avec ' + M('-B=a-c') + '.']; },
      steps: function () { return [M('\\Delta=(a-c)^2-4F') + '.', M('q_\\pm=\\dfrac{(a-c)\\pm\\sqrt{\\Delta}}{2}') + ', on prend ' + M('q_+') + ' car ' + M('W') + ' croît jusqu\u2019en ' + M('q_c=a-c>q_+') + '.', M('q_r=\\dfrac{(a-c)+\\sqrt{(a-c)^2-4F}}{2}') + '.']; },
      interp: function () { return ['Quand ' + M('F\\to0') + ', ' + M('q_r\\to a-c=q_c') + ' (concurrence)\u00a0; quand ' + M('F=\\frac{(a-c)^2}{4}') + ', ' + M('\\Delta=0') + ' et ' + M('q_r=\\frac{a-c}{2}=q_m') + ' (monopole)\u00a0: la régulation interpole entre les deux selon le poids du coût fixe.']; },
      wrong: [{ ref: function (e) { return ((e.a - e.c) - Math.sqrt(Math.pow(e.a - e.c, 2) - 4 * e.F)) / 2; }, msg: 'C\u2019est la petite racine\u00a0: profit nul aussi, mais moins de bien-être. Prends le signe +.' }, { ref: function (e) { return (e.a - e.c) + Math.sqrt(Math.pow(e.a - e.c, 2) - 4 * e.F); }, msg: 'N\u2019oublie pas le dénominateur ' + M('2A=2') + '.' }]
    });
  LIT('n3-32', 'monopole', S3, 'Prix du monopole régulé', ['regule', 'couts'],
    'Avec ' + M('q_r=\\frac{(a-c)+\\sqrt\\Delta}{2}') + ', exprime le prix ' + M('p_r=P(q_r)') + ' (' + KV + ').', ['a', 'c', 'F'], function (e) { return ((e.a + e.c) - Math.sqrt(Math.pow(e.a - e.c, 2) - 4 * e.F)) / 2; }, sRG, {
      hints: function () { return ['Prix lu sur la demande\u00a0: ' + M('p_r=a-q_r') + '.']; },
      steps: function () { return [M('p_r=a-\\dfrac{(a-c)+\\sqrt\\Delta}{2}=\\dfrac{2a-(a-c)-\\sqrt\\Delta}{2}') + '.', M('p_r=\\dfrac{(a+c)-\\sqrt{\\Delta}}{2}') + '.']; },
      interp: function () { return ['Le prix régulé est entre ' + M('c') + ' (concurrence) et ' + M('\\frac{a+c}{2}') + ' (monopole libre), et égal au coût moyen ' + M('c+F/q_r') + '\u00a0: il couvre le coût variable et la part du coût fixe qui revient à chaque unité.']; }
    });
  LIT('n3-33', 'monopole', S3, 'Perte sèche du monopole régulé', ['perte', 'regule'],
    'Avec ' + M('W(q_c)-W(q)=\\frac12(q_c-q)^2') + ' et ' + M('q_c=a-c') + ', exprime la perte sèche ' + M('DWL_r') + ' du monopole régulé (' + KV + ').', ['a', 'c', 'F'], function (e) { return Math.pow((e.a - e.c) - Math.sqrt(Math.pow(e.a - e.c, 2) - 4 * e.F), 2) / 8; }, sRG, {
      hints: function () { return ['Calcule ' + M('q_c-q_r=(a-c)-\\frac{(a-c)+\\sqrt\\Delta}{2}') + '.']; },
      steps: function () { return [M('q_c-q_r=\\dfrac{(a-c)-\\sqrt\\Delta}{2}') + '.', M('DWL_r=\\dfrac12(q_c-q_r)^2=\\dfrac{[(a-c)-\\sqrt\\Delta]^2}{8}') + '.']; },
      interp: function () { return ['' + M('DWL_r\\le DWL_m=\\frac{(a-c)^2}{8}') + '\u00a0: la régulation au coût moyen réduit la perte sèche sans subvention, mais ne l\u2019élimine pas tant que ' + M('F>0') + ' (second rang).']; },
      wrong: [{ ref: function (e) { return Math.pow((e.a - e.c) - Math.sqrt(Math.pow(e.a - e.c, 2) - 4 * e.F), 2) / 4; }, msg: 'Le triangle a pour aire ' + M('\\frac12(q_c-q_r)^2') + ' avec ' + M('q_c-q_r=\\frac{(a-c)-\\sqrt\\Delta}{2}') + ', donc un dénominateur 8.' }]
    });
  var sDM = function () { return { a: 4 + Math.random() * 10, m: 1 + Math.random() * 2, n: 1 + Math.random() * 2, p: Math.random() * 3 }; };
  var DMv = 'saisis ' + kb('a') + ', ' + kb('m') + ' (pour ' + '\u006d₁' + '), ' + kb('n') + ' (pour m₂), ' + kb('p') + ' (pour p₂)';
  LIT('n3-34', 'monopole', S5, 'Double marge : meilleure réponse du monopole 1', ['nash', 'doublemarge', 'maths-opt'],
    M('\\pi_1=m_1p_1(a-m_1p_1-m_2p_2)-F') + '. Le monopole 1 choisit ' + M('p_1') + ' en tenant ' + M('p_2') + ' pour donné. Exprime sa meilleure réponse (' + DMv + ').', ['a', 'm', 'n', 'p'], function (e) { return (e.a - e.n * e.p) / (2 * e.m); }, sDM, {
      hints: function () { return ['Dérive ' + M('\\pi_1') + ' par rapport à ' + M('p_1') + '\u00a0: ' + M('\\pi_1=-m_1^2p_1^2+m_1(a-m_2p_2)p_1-F') + '.']; },
      steps: function () { return [M('\\dfrac{\\partial\\pi_1}{\\partial p_1}=-2m_1^2p_1+m_1(a-m_2p_2)=0') + '.', M('p_1=\\dfrac{a-m_2p_2}{2m_1}') + '\u00a0; CSO\u00a0: ' + M('-2m_1^2<0') + '.']; },
      interp: function () { return ['La meilleure réponse décroît avec ' + M('p_2') + '\u00a0: si l\u2019autre monopole augmente son prix, la demande du bien final baisse et le monopole 1 doit baisser le sien (compléments stratégiques inverses).']; },
      wrong: [{ ref: function (e) { return (e.a - e.n * e.p) / e.m; }, msg: 'Il manque le facteur 2\u00a0: la dérivée de ' + M('-m_1^2p_1^2') + ' est ' + M('-2m_1^2p_1') + '.' }]
    });
  LIT('n3-35', 'monopole', S5, 'Double marge : prix d\u2019équilibre p1*', ['nash', 'doublemarge'],
    'En résolvant les deux meilleures réponses simultanément (poser ' + M('x_i=m_ip_i') + '), exprime ' + M('p_1^*') + ' (' + kb('a') + ', ' + kb('m') + ' pour m₁).', ['a', 'm'], function (e) { return e.a / (3 * e.m); }, function () { return { a: 4 + Math.random() * 10, m: 1 + Math.random() * 2 }; }, {
      hints: function () { return [M('x_1=\\frac{a-x_2}{2}') + ' et ' + M('x_2=\\frac{a-x_1}{2}') + '.']; },
      steps: function () { return [M('x_1=\\dfrac12\\left(a-\\dfrac{a-x_1}{2}\\right)=\\dfrac{a+x_1}{4}\\Rightarrow x_1=\\dfrac a3') + '.', M('p_1^*=\\dfrac{x_1}{m_1}=\\dfrac{a}{3m_1}') + '.']; },
      interp: function () { return ['Le résultat ne dépend pas de ' + M('m_2') + ' ni de ' + M('F') + '\u00a0: ' + M('m_1p_1^*=\\frac a3') + ' est la part du prix final que chaque monopole s\u2019approprie. Le prix final ' + M('\\frac{2a}3') + ' est trop élevé par rapport à ' + M('\\frac a2') + '.']; }
    });
  LIT('n3-36', 'societe', S5, 'Double marge : gain de bien-être de l\u2019intégration', ['doublemarge', 'bienetre', 'surplus'],
    'Sans coût marginal, ' + M('W=U(q)-2F') + ' avec ' + M('U(q)=aq-\\frac{q^2}2') + '. Deux fournisseurs\u00a0: ' + M('q=\\frac a3') + '\u00a0; un fournisseur\u00a0: ' + M('q=\\frac a2') + '. Exprime ' + M('W_{int}-W_{dec}') + ' (' + kb('a') + ').', ['a'], function (e) { return 7 * e.a * e.a / 72; }, function () { return { a: 3 + Math.random() * 12 }; }, {
      hints: function () { return ['' + M('U(\\frac a3)=\\frac{5a^2}{18}') + ' et ' + M('U(\\frac a2)=\\frac{3a^2}{8}') + '.']; },
      steps: function () { return [M('U(a/3)=\\dfrac{a^2}{3}-\\dfrac{a^2}{18}=\\dfrac{5a^2}{18}') + ', ' + M('U(a/2)=\\dfrac{a^2}{2}-\\dfrac{a^2}{8}=\\dfrac{3a^2}{8}') + '.', M('\\dfrac{3}{8}-\\dfrac{5}{18}=\\dfrac{27-20}{72}=\\dfrac{7}{72}') + ', soit ' + M('\\dfrac{7a^2}{72}') + '.']; },
      interp: function () { return ['Le gain est positif\u00a0: la double marge est une inefficacité pure (externalité entre fournisseurs). Les consommateurs, les producteurs et la société y gagnent à l\u2019intégration (amélioration au sens de Pareto), sans coût marginal à économiser.']; }
    });

  /* ---- Niveau 4 ---- */
  ex('n4-08', 4, 'monopole', 'Problèmes de synthèse', 'Le monopole régulé (TD 2, ex. 1.3)', ['regule', 'trinome', 'monopole', 'perte', 'bienetre'], {
    gen: rgGen, intro: rgIntro,
    parts: [
      { label: '1) Tarification concurrentielle', kind: 'mcq', stmt: function (P) { return 'Si la loi impose ' + M('p=Cm=c') + ', le monopole\u2026'; }, choices: function () { return ['réalise un profit nul', 'perd exactement son coût fixe ' + M('F'), 'réalise un profit positif']; }, correct: function () { return 1; },
        hints: function () { return ['Profit ' + M('=pq-C(q)=cq-(cq+F)') + '.']; }, steps: function () { return [M('\\pi_c=cq_c-(cq_c+F)=-F') + '.']; },
        interp: function () { return ['Le prix égal au coût marginal est efficace mais ne rémunère pas le coût fixe irrécouvrable\u00a0: sans subvention, l\u2019entreprise sort du marché (prix ' + M('<CM') + ').']; } },
      { label: '2) Discriminant', kind: 'num', stmt: function (P) { return 'Pour la tarification qui annule le profit, calcule ' + M('\\Delta=(a-c)^2-4F') + '.'; }, answer: function (P) { return rg(P).D; },
        hints: function () { return ['Trinôme ' + M('q^2-(a-c)q+F=0') + '.']; }, steps: function (P) { var r = rg(P); return [M('\\Delta=' + r.k + '^2-4\\times' + P.F + '=' + f(r.D)) + '.']; },
        interp: function () { return [M('\\Delta\\ge0') + ' signifie que le profit brut maximal du monopole couvre le coût fixe\u00a0: sinon, aucune tarification ne rend l\u2019entreprise viable.']; } },
      { label: '3) Quantité régulée', kind: 'num', stmt: function () { return 'Calcule la quantité régulée ' + M('q_r=\\frac{(a-c)+\\sqrt\\Delta}{2}') + '.'; }, answer: function (P) { return rg(P).qr; },
        hints: function () { return ['Plus grande racine de ' + M('\\pi(q)=0') + '.']; }, steps: function (P) { var r = rg(P); return [M('\\sqrt\\Delta=' + f(r.s) + ',\\ q_r=\\dfrac{' + r.k + '+' + f(r.s) + '}{2}=' + f(r.qr)) + '.']; },
        interp: function () { return ['On produit le plus possible sous la contrainte budgétaire\u00a0: la quantité est entre celle du monopole libre ' + M('\\frac{a-c}{2}') + ' et celle de la concurrence ' + M('a-c') + '.']; } },
      { label: '4) Prix régulé', kind: 'num', stmt: function () { return 'Calcule le prix régulé ' + M('p_r=a-q_r') + ' (et vérifie ' + M('p_r=CM(q_r)') + ').'; }, answer: function (P) { return rg(P).pr; },
        hints: function () { return ['Prix lu sur la demande.']; }, steps: function (P) { var r = rg(P); return [M('p_r=' + P.a + '-' + f(r.qr) + '=' + f(r.pr)) + '\u00a0; ' + M('CM(q_r)=' + P.c + '+\\frac{' + P.F + '}{' + f(r.qr) + '}=' + f(r.pr)) + '.']; },
        interp: function () { return ['Le prix égale le coût moyen\u00a0: chaque consommateur paie le coût complet d\u2019une unité (coût marginal plus part du coût fixe), aucun profit ni perte.']; } },
      { label: '5) Perte sèche', kind: 'num', stmt: function () { return 'Calcule la perte sèche résiduelle ' + M('DWL_r=\\frac{[(a-c)-\\sqrt\\Delta]^2}{8}') + '.'; }, answer: function (P) { return rg(P).dwl; },
        hints: function () { return ['' + M('\\tfrac12(q_c-q_r)^2') + ' avec ' + M('q_c=a-c') + '.']; }, steps: function (P) { var r = rg(P); return [M('q_c-q_r=' + r.k + '-' + f(r.qr) + '=' + f(r.k - r.qr)) + ', ' + M('DWL_r=\\dfrac12(' + f(r.k - r.qr) + ')^2=' + f(r.dwl)) + '.']; },
        interp: function (P) { return ['Comparer avec le monopole libre (' + M('\\frac{(a-c)^2}{8}=' + f(Math.pow(P.a - P.c, 2) / 8)) + ')\u00a0: la régulation récupère une grande partie de la perte sèche tout en laissant l\u2019entreprise juste rentable.']; } },
      { label: '6) Seuil de F', kind: 'num', stmt: function () { return 'Pour quelle valeur de ' + M('F') + ' la tarification régulée coïncide-t-elle avec le monopole libre\u00a0? (donne ' + M('F') + ' en fonction des valeurs de l\u2019instance)'; }, answer: function (P) { return Math.pow(P.a - P.c, 2) / 4; },
        hints: function () { return ['Il faut ' + M('\\Delta=0') + '.']; }, steps: function (P) { return [M('\\Delta=0\\iff F=\\dfrac{(a-c)^2}{4}=\\dfrac{' + Math.pow(P.a - P.c, 2) + '}{4}=' + f(Math.pow(P.a - P.c, 2) / 4)) + '.']; },
        interp: function () { return ['Quand le coût fixe égale le profit brut maximal, la contrainte budgétaire n\u2019admet qu\u2019un seul point\u00a0: le monopole libre. Au-delà, plus aucune production n\u2019est viable sans subvention, même si elle serait socialement utile (' + M('W_c\\ge0') + ').']; } },
      { label: '7) Classement', kind: 'mcq', stmt: function () { return 'Quel classement du bien-être est correct\u00a0?'; }, choices: function () { return ['concurrence > régulé > monopole libre (mais la concurrence exige de couvrir ' + M('F') + ' par une subvention)', 'monopole libre > régulé > concurrence', 'régulé > concurrence > monopole libre']; }, correct: function () { return 0; },
        steps: function () { return [M('W_c=\\dfrac{(a-c)^2}{2}-F>W_r>W_m=\\dfrac{3(a-c)^2}{8}-F') + '.'];},
        interp: function () { return ['Arbitrage efficacité–viabilité\u00a0: la tarification au coût marginal est la meilleure mais non finançable\u00a0; le coût moyen est le meilleur prix à budget équilibré\u00a0; le monopole libre est le pire pour la société mais le meilleur pour l\u2019entreprise.']; } }
    ]
  });
  var dmG = function () { var t = pick([[1, 2], [1, 1], [2, 1], [2, 3]]); return { a: pick([12, 18, 24]), m: t[0], n: t[1], F: pick([8, 10, 12]) }; };
  ex('n4-09', 4, 'monopole', 'Problèmes de synthèse', 'La double marge selon Cournot (TD 2, ex. 2.1)', ['doublemarge', 'nash', 'monopole', 'bienetre'], {
    gen: dmG,
    intro: function (P) { return 'Un bien final est fabriqué avec ' + M('m_1') + ' unités du bien 1 et ' + M('m_2') + ' unités du bien 2 (deux monopoles, coût fixe ' + M('F') + ' chacun, pas de coût marginal). Prix final ' + M('p=m_1p_1+m_2p_2') + ', ' + M('D(p)=\\max\\{a-p,0\\}') + '. Instance\u00a0: ' + M('a=' + P.a + ',\\ m_1=' + P.m + ',\\ m_2=' + P.n + ',\\ F=' + P.F) + '.'; },
    parts: [
      { label: '1) Profit du monopole 1', kind: 'mcq', stmt: function () { return 'Le profit du monopole 1 est\u2026'; }, choices: function () { return [M('m_1p_1(a-m_1p_1-m_2p_2)-F'), M('p_1(a-p_1-p_2)-F'), M('m_1p_1(a-p_1-p_2)-F'), M('m_1p_1(a-m_1p_1)-F')]; }, correct: function () { return 0; },
        steps: function () { return ['Il vend ' + M('m_1D(p)') + ' unités au prix ' + M('p_1') + '\u00a0: ' + M('\\pi_1=p_1\\,m_1(a-p)-F') + ' avec ' + M('p=m_1p_1+m_2p_2') + '.']; },
        interp: function () { return ['Le profit de chaque monopole dépend du prix de l\u2019autre à travers le prix final\u00a0: c\u2019est ce qui crée l\u2019interaction stratégique (jeu en prix).']; } },
      { label: '2) Meilleure réponse', kind: 'expr', vars: ['a', 'm', 'n', 'p'], sample: sDM, stmt: function () { return 'Meilleure réponse du monopole 1 (' + DMv + ').'; }, ref: function (e) { return (e.a - e.n * e.p) / (2 * e.m); },
        hints: function () { return ['CPO\u00a0: ' + M('-2m_1^2p_1+m_1(a-m_2p_2)=0') + '.']; }, steps: function () { return [M('p_1=\\dfrac{a-m_2p_2}{2m_1}') + '.']; },
        interp: function () { return ['Plus le prix de l\u2019autre est élevé, plus le monopole 1 baisse le sien\u00a0: les deux intrants sont achetés ensemble, donc leurs prix agissent comme un prix unique.']; } },
      { label: '3) Prix d\u2019équilibre', kind: 'num', stmt: function (P) { return 'Calcule ' + M('p_1^*=\\frac{a}{3m_1}') + '.'; }, answer: function (P) { return P.a / (3 * P.m); },
        hints: function () { return ['Avec ' + M('x_i=m_ip_i') + ', ' + M('x_1=x_2=\\frac a3') + '.']; }, steps: function (P) { return [M('p_1^*=\\dfrac{' + P.a + '}{3\\times' + P.m + '}=' + f(P.a / (3 * P.m))) + '.']; },
        interp: function () { return ['Chaque monopole capte un tiers de ' + M('a') + '. La somme des marges ' + M('\\frac{2a}3') + ' dépasse la marge d\u2019un monopole unique (' + M('\\frac a2') + ')\u00a0: c\u2019est la double marge.']; } },
      { label: '4) Prix final décentralisé', kind: 'num', stmt: function () { return 'Calcule ' + M('p_{dec}=m_1p_1^*+m_2p_2^*') + '.'; }, answer: function (P) { return 2 * P.a / 3; },
        hints: function () { return ['Somme de deux parts égales à ' + M('a/3') + '.']; }, steps: function (P) { return [M('p_{dec}=\\dfrac a3+\\dfrac a3=\\dfrac{2a}3=' + f(2 * P.a / 3)) + '.']; },
        interp: function () { return ['Le prix final ne dépend pas de ' + M('m_1,m_2') + '\u00a0: seule compte la somme des parts de chaque fournisseur.']; } },
      { label: '5) Prix après fusion', kind: 'num', stmt: function () { return 'Un producteur rachète l\u2019autre. Calcule le prix final ' + M('p_{int}') + '.'; }, answer: function (P) { return P.a / 2; },
        hints: function () { return ['Le profit joint ne dépend que de ' + M('p') + '\u00a0: ' + M('\\Pi=p(a-p)-2F') + '.']; }, steps: function (P) { return [M('\\Pi\u2032(p)=a-2p=0\\Rightarrow p_{int}=\\dfrac a2=' + f(P.a / 2)) + '.']; },
        interp: function () { return ['Le producteur unique internalise l\u2019effet de sa marge sur la demande de l\u2019autre bien\u00a0: il se comporte comme un monopole sur le bien final, et le prix baisse.']; } },
      { label: '6) Gain de bien-être', kind: 'num', stmt: function () { return 'Calcule ' + M('W_{int}-W_{dec}=\\frac{7a^2}{72}') + '.'; }, answer: function (P) { return 7 * P.a * P.a / 72; },
        hints: function () { return [M('W=U(q)-2F') + ', ' + M('U(q)=aq-\\frac{q^2}{2}') + '.']; }, steps: function (P) { return [M('W_{dec}=\\dfrac{5a^2}{18}-2F,\\ W_{int}=\\dfrac{3a^2}{8}-2F') + '.', M('\\dfrac{7a^2}{72}=\\dfrac{7\\times' + (P.a * P.a) + '}{72}=' + f(7 * P.a * P.a / 72)) + '.']; },
        interp: function () { return ['Gain net pour la société. Les consommateurs gagnent (' + M('\\mathrm{Sc}') + ' passe de ' + M('\\frac{a^2}{18}') + ' à ' + M('\\frac{a^2}8') + ') et les producteurs aussi (profit joint ' + M('\\frac{a^2}4') + ' contre ' + M('\\frac{2a^2}9') + ').']; } },
      { label: '7) Interprétation', kind: 'mcq', stmt: function () { return 'Pourquoi le prix est-il plus bas avec un seul fournisseur\u00a0?'; }, choices: function () { return ['Chaque monopole ignore l\u2019effet de sa marge sur la demande adressée à l\u2019autre (externalité)', 'Les coûts fixes disparaissent', 'La demande devient plus élastique']; }, correct: function () { return 0; },
        steps: function () { return ['Chaque monopole maximise seul\u00a0; l\u2019intégration internalise l\u2019externalité.']; },
        interp: function () { return ['C\u2019est un exemple d\u2019externalité négative entre producteurs de compléments. Cela justifie une intégration verticale ou des contrats (prix maximum, redevances) pour restaurer l\u2019efficacité.']; } },
      { label: '8) Biens substituts', kind: 'mcq', stmt: function () { return 'Si les deux biens étaient des substituts (concurrents) plutôt que des compléments, la fusion\u2026'; }, choices: function () { return ['ferait baisser le prix', 'ferait monter le prix', 'n\u2019aurait aucun effet']; }, correct: function () { return 1; },
        steps: function () { return ['Pour des substituts, chaque vendeur ne tient pas compte du fait qu\u2019en baissant son prix il vole des ventes à l\u2019autre\u00a0: la fusion supprime cette concurrence et fait monter les prix.']; },
        interp: function () { return ['Le sens de l\u2019effet d\u2019une fusion dépend de la nature de la relation\u00a0: compléments (fusion bénéfique) ou substituts (fusion nuisible)\u00a0; d\u2019où l\u2019intérêt d\u2019une analyse par cas des autorités de concurrence.']; } }
    ]
  });

  /* ============ Interprétations économiques des exercices existants ============ */
  PV.INTERP = PV.INTERP || {};
  var I = PV.INTERP;
  I['n1-01'] = ['La demande est décroissante en ' + M('p') + ' : à un prix plus élevé, le consommateur renonce aux unités dont l’utilité marginale est inférieure au prix.', 'On consomme jusqu’au point où la dernière unité vaut exactement son prix (utilité marginale = prix).'];
  I['n1-02'] = ['La demande Cobb-Douglas décroît avec le prix à un rythme qui dépend de l’exposant ' + M('\\alpha') + ' : plus ' + M('\\alpha') + ' est grand, plus la consommation est élastique.'];
  I['n1-03'] = ['' + M('\\varepsilon>1') + ' : demande élastique (une hausse de prix réduit la dépense) ; ' + M('\\varepsilon<1') + ' : inélastique. Le monopole ne se place jamais sur la partie inélastique.'];
  I['n1-04'] = ['Le surplus mesure le gain net des consommateurs : ce qu’ils auraient été prêts à payer moins ce qu’ils paient réellement (triangle sous la demande, au-dessus du prix).'];
  I['n1-05'] = ['Même idée que pour une demande linéaire : le surplus diminue quand le prix monte et s’annule au prix maximal que le consommateur accepte.'];
  I['n1-06'] = ['Une élasticité constante signifie qu’une variation de 1 % du prix entraîne toujours la même variation en pourcentage de la quantité, quel que soit le prix.'];
  I['n1-07'] = ['La fonction de coût donne le coût minimal pour produire ' + M('q') + ' unités ; elle résume la technologie (choix de facteurs) et les prix des facteurs.'];
  I['n1-08'] = ['Le coût marginal est le coût de la dernière unité produite : il détermine la décision de produire une unité de plus (comparée au prix ou à la recette marginale).'];
  I['n1-09'] = ['Économies d’échelle : le coût moyen baisse avec la taille (grandes entreprises avantagées, tendance au monopole naturel). Déséconomies : le coût moyen monte (taille limitée).'];
  I['n1-10'] = ['À l’équilibre concurrentiel, le prix égale le coût marginal : la dernière unité vaut exactement ce qu’elle coûte, il n’y a pas de gain à échanger plus ou moins.'];
  I['n1-11'] = ['Le monopole restreint la quantité pour garder un prix élevé : il vend moins que la quantité concurrentielle car baisser le prix pour vendre une unité de plus lui coûte sur toutes les autres.'];
  I['n1-12'] = ['Le bien-être mesure l’utilité totale moins le coût : il est maximal quand l’utilité marginale (le prix sur la demande) égale le coût marginal.'];
  I['n2-01'] = ['Le point d’équilibre est l’intersection de la disposition à payer marginale (demande) et du coût marginal : avant, la dernière unité vaut plus qu’elle ne coûte ; après, moins.'];
  I['n2-02'] = ['Le monopole choisit la quantité où la recette marginale égale le coût marginal, puis remonte sur la demande pour fixer le prix : le prix est supérieur au coût marginal (marge de monopole).'];
  I['n2-03'] = ['Le surplus lu sur le graphique est le gain total des consommateurs : plus le prix est bas, plus le triangle est grand.'];
  I['n2-04'] = ['Au point d’élasticité 1, la recette est maximale (la recette marginale s’annule) : au-dessus (élastique), baisser le prix augmente la recette ; au-dessous, la diminue.'];
  I['n2-05'] = ['La demande inverse ' + M('P(q)') + ' donne la disposition marginale à payer : c’est la même courbe que la demande, vue avec les axes échangés.'];
  I['n2-06'] = ['La perte sèche représente les échanges mutuellement avantageux qui n’ont pas lieu à cause du pouvoir de marché : les consommateurs valoriseraient ces unités plus que leur coût.'];
  I['n2-07'] = ['Au minimum du coût moyen (taille efficace), le coût marginal égale le coût moyen : avant, produire plus abaisse le coût moyen ; après, l’augmente.'];
  I['n2-08'] = ['Un dirigeant qui maximise une combinaison de profit et de recette (paramètre ' + M('\\theta') + ') produit plus que le monopole pur : la quantité se rapproche de la concurrence quand ' + M('\\theta') + ' augmente.'];
  I['n2-09'] = ['Le ' + M('\\theta') + ' qui maximise le bien-être n’est pas celui du profit : les objectifs du dirigeant peuvent corriger partiellement la sous-production du monopole.'];
  I['n2-10'] = ['Dans le plan prix-quantité demandée, le surplus est l’aire sous la demande au-dessus du prix : même grandeur économique que dans le plan ' + M('(q,p)') + ', vue sous un autre angle.'];
  I['n2-11'] = ['La perte sèche mesure ce que la société perd en laissant le monopole sous-produire ; elle vaut ' + M('\\frac{(a-c)^2}{8}') + ' pour un coût marginal constant (un quart du bien-être concurrentiel).'];
  I['n3-01'] = I['n1-01']; I['n3-02'] = I['n1-02']; I['n3-03'] = I['n1-02'];
  I['n3-04'] = ['La demande exponentielle décroît avec le prix : le consommateur arrête d’acheter quand le prix atteint l’utilité marginale de la première unité.'];
  I['n3-05'] = I['n1-03']; I['n3-06'] = I['n1-03']; I['n3-07'] = I['n1-03'];
  I['n3-08'] = I['n1-04']; I['n3-09'] = I['n1-05']; I['n3-10'] = I['n1-04'];
  I['n3-11'] = ['Le coût est le coût minimal pour une production donnée avec deux facteurs : il traduit la substituabilité entre les facteurs et leurs prix relatifs.'];
  I['n3-12'] = ['Avec un coût fixe, il existe une taille efficace (minimum du coût moyen) : en dessous, le coût fixe est dilué ; au dessus, le coût marginal croissant domine.'];
  I['n3-13'] = ['À la concurrence, prix = coût marginal : la quantité est la plus grande, aucune unité valorisée au-dessus de son coût n’est écartée.'];
  I['n3-14'] = ['Le prix concurrentiel reflète le coût marginal : les entreprises sont preneuses de prix et n’ont aucune marge.'];
  I['n3-15'] = ['Le surplus à la concurrence est le maximum possible pour les consommateurs : le prix est le plus bas compatible avec les coûts.'];
  I['n3-16'] = ['Profit nul (ou proche) à la concurrence : la concurrence rapproche le prix du coût, ce qui répartit les gains vers les consommateurs.'];
  I['n3-17'] = ['Le monopole produit moins que la concurrence (' + M('q_m<q_c') + ') : il restreint volontairement l’offre pour augmenter le prix.'];
  I['n3-18'] = ['Le prix de monopole est supérieur au coût marginal : l’écart (marge de monopole) mesure son pouvoir de marché, inversement lié à l’élasticité de la demande.'];
  I['n3-19'] = ['La perte sèche est strictement positive dès qu’il y a pouvoir de marché : elle est d’autant plus grande que la demande est peu élastique et l’écart de quantité important.'];
  I['n3-20'] = ['Avec un coût fixe, il n’est socialement utile de produire que si le bien-être brut dépasse ce coût : ' + M('W^*>0\\iff F<\\frac{(a-c)^2}{4}') + '.'];
  I['n3-21'] = ['Avec un coût marginal croissant, produire plus coûte de plus en plus cher : la quantité optimale est inférieure à celle d’un coût marginal constant.'];
  I['n3-22'] = ['Le prix optimal égale le coût marginal en ' + M('q^*') + ' : c’est le prix que fixerait un régulateur bien informé ou la concurrence parfaite.'];
  I['n4-01#0'] = ['Rendements constants : coût moyen = coût marginal, la concurrence est possible. Si ' + M('d>0') + ', le coût marginal dépasse le coût moyen (déséconomies d’échelle).'];
  I['n4-01#1'] = ['Le bien-être concurrentiel est la somme du surplus des consommateurs et du profit : avec des rendements décroissants, les entreprises dégagent un profit même en concurrence.'];
  I['n4-01#2'] = ['La perte sèche relative est indépendante de ' + M('a') + ' et ' + M('c') + ' : elle ne dépend que de la convexité du coût.'];
  I['n4-01#3'] = ['Un coût marginal croissant limite l’écart entre quantité de monopole et quantité concurrentielle, donc la perte sèche relative.'];
  I['n4-01#4'] = ['Plus le coût marginal est croissant, moins le monopole peut restreindre l’offre sans perdre de rentabilité : son pouvoir de marché est limité par la technologie.'];
  I['n4-02#0'] = ['Un dirigeant qui valorise le chiffre d’affaires produit plus que le monopole maximisant son profit : son objectif s’écarte de celui des actionnaires.'];
  I['n4-02#1'] = ['Le chiffre d’affaires est maximal au point d’élasticité 1 : au-delà, vendre plus fait baisser la recette.'];
  I['n4-02#2'] = ['La quantité du dirigeant se situe entre celle du monopole et celle de la concurrence : plus ' + M('\\theta') + ' est grand, plus on se rapproche du maximum du chiffre d’affaires.'];
  I['n4-03#0'] = ['Le prix optimal égale le coût marginal : pour des rendements décroissants, il est supérieur au coût moyen et laisse un profit.'];
  I['n4-04#0'] = ['Avec coût fixe, produire n’est socialement utile que si le bien-être brut couvre le coût fixe : sinon, ne pas produire est efficace.'];
  I['n4-05#0'] = ['Une demande logarithmique implique une élasticité qui varie avec le prix : le surplus est fini même à prix nul.'];
  I['n4-06#0'] = ['À prix égal, différentes préférences donnent des surplus différents : le surplus dépend de la forme de la demande, pas seulement du prix.'];
  I['n4-07#0'] = ['À l’optimum social, le prix égale le coût marginal : le bien-être est ' + M('(1-\\alpha)q^{*\\alpha}') + ', le surplus de consommateur étant toute la valeur créée.'];


  I['n4-02#3'] = ['Si ' + M('\\theta^*>1') + ', l’objectif du dirigeant ne peut pas aller assez loin : la concurrence ne peut être reproduite et un écart de bien-être subsiste.'];
  I['n4-02#4'] = ['Atteindre le bien-être concurrentiel grâce à un bon réglage de l’objectif du dirigeant est un instrument de politique économique alternatif à la régulation des prix.'];
  I['n4-02#5'] = ['Non : la maximisation du profit pur sous-produit (perte sèche). Il peut être socialement souhaitable d’inciter les dirigeants à valoriser aussi les ventes (rémunération au chiffre d’affaires, etc.), mais cela réduit le profit des actionnaires.'];
  I['n4-03#1'] = ['Le prix optimal égale le coût marginal en ' + M('q^*') + ', c’est le prix d’un marché concurrentiel ou d’un régulateur parfaitement informé.'];
  I['n4-03#2'] = ['Le signe de la dérivée indique comment le prix optimal réagit au degré de rendements décroissants : un coût marginal plus pentu rend chaque unité supplémentaire plus chère à produire.'];
  I['n4-03#3'] = ['Quand les rendements sont plus décroissants, produire est plus coûteux à la marge : le prix optimal monte et la quantité optimale baisse.'];
  I['n4-04#1'] = ['Le bien-être net est le bien-être brut diminué du coût fixe : il peut devenir négatif, alors produire n’est pas efficace même si le prix est au coût marginal.'];
  I['n4-04#2'] = ['Le seuil ' + M('F^*=\\frac{(a-c)^2}{4}') + ' mesure la valeur sociale maximale de l’activité : au-delà, aucun niveau de production ne justifie le coût fixe.'];
  I['n4-04#3'] = ['Comparer ' + M('F') + ' au bien-être brut est le critère de décision : si ' + M('F') + ' le dépasse, il vaut mieux ne pas produire (ou fermer l’activité).'];
  I['n4-05#1'] = ['Le consommateur valorise de moins en moins les unités successives : on s’arrête quand la valeur marginale (prix sur la demande) égale le coût unitaire.'];
  I['n4-05#2'] = ['Le bien-être est la valeur créée nette de tous les coûts : elle augmente quand le coût unitaire baisse ou que la disposition à payer augmente.'];
  I['n4-05#3'] = ['Si le coût dépasse la disposition à payer maximale, aucune unité ne vaut son coût : la production optimale est nulle.'];
  I['n4-06#1'] = ['Pour une demande linéaire, le surplus est un triangle : il baisse comme le carré de l’écart entre le prix maximal et le prix payé.'];
  I['n4-06#2'] = ['La demande logarithmique est plus convexe : les premières unités sont très valorisées, ce qui augmente le surplus à bas prix.'];
  I['n4-06#3'] = ['La demande exponentielle est aussi convexe : le surplus dépend de la rapidité avec laquelle l’utilité marginale décroît.'];
  I['n4-06#4'] = ['À prix identique, le surplus dépend de la forme des préférences (courbure de la demande) : comparer les surplus oblige à regarder la demande entière, pas seulement le prix.'];
  I['n4-07#1'] = ['À l’optimum social, tout le bien-être revient aux consommateurs (profit nul si coût marginal constant sans coût fixe) : c’est la référence pour mesurer la perte sèche.'];


  /* ============ AJOUT v1.2 — double marge verticale et concurrence de Cournot (horizontale) ============ */
  PV.NOTIONS.verticale = 'Double marge verticale (chaîne amont–aval)';
  PV.NOTIONS.cournot = 'Concurrence de Cournot (double marge horizontale)';
  PV.NOTIONS.lerner = 'Indice de Lerner et concentration';
  var S6 = 'Double marge verticale', S7 = 'Oligopole de Cournot (horizontal)';
  var VG = function () { var t = pick([[12, 4], [10, 2], [18, 2], [20, 4], [14, 2], [22, 6]]); return { a: t[0], c: t[1] }; };
  var CG = function () { var t = pick([[12, 3], [15, 3], [18, 6], [20, 2], [24, 6], [10, 1]]); return { a: t[0], c: t[1] }; };
  var NG = function () { var n = pick([3, 4, 5]), c = pick([1, 2, 3]), kk = (n + 1) * pick([2, 3, 4]); return { a: c + kk, c: c, n: n }; };
  var vi = function (P) { return M('a=' + P.a + ',\\ c=' + P.c); };
  var vIntro = function (P) { return 'Un monopole amont (coût unitaire ' + M('c') + ') vend un intrant au prix de gros ' + M('w') + ' à un monopole aval qui transforme 1 unité d\u2019intrant en 1 unité de bien final, sans autre coût\u00a0; ' + M('P(q)=a-q') + ' (' + vi(P) + ').'; };
  var sV = function () { var c = 0.5 + Math.random() * 3; return { a: c + 3 + Math.random() * 10, c: c }; };

  /* ---------- Niveau 1 ---------- */
  ex('n1-18', 1, 'monopole', S6, 'Prix de gros du monopole amont', ['verticale', 'monopole'], {
    kind: 'num', gen: VG,
    stmt: function (P) { return vIntro(P) + ' L\u2019aval choisit ' + M('q=\\frac{a-w}{2}') + '. L\u2019amont maximise ' + M('(w-c)\\,\\frac{a-w}{2}') + '. Calcule le prix de gros ' + M('w^*') + '.'; },
    answer: function (P) { return (P.a + P.c) / 2; },
    hints: function () { return ['Dérive ' + M('(w-c)(a-w)') + ' par rapport à ' + M('w') + ' et annule.']; },
    steps: function (P) { return [M('\\frac{d}{dw}\\big[(w-c)(a-w)\\big]=a-w-(w-c)=a+c-2w=0') + '.', M('w^*=\\dfrac{a+c}{2}=\\dfrac{' + P.a + '+' + P.c + '}{2}=' + f((P.a + P.c) / 2)) + '.']; },
    interp: function () { return ['L\u2019amont se comporte en monopole sur l\u2019intrant\u00a0: il fait payer le prix de monopole du bien final, ' + M('\\frac{a+c}{2}') + '. Le prix de gros est déjà majoré par rapport au coût ' + M('c') + ', ce qui fait monter le coût marginal de l\u2019aval\u00a0: première marge.']; }
  });
  ex('n1-19', 1, 'monopole', S6, 'Prix final de la chaîne verticale décentralisée', ['verticale', 'monopole'], {
    kind: 'num', gen: VG,
    stmt: function (P) { return vIntro(P) + ' L\u2019aval, de coût marginal ' + M('w^*=\\frac{a+c}{2}') + ', fixe le prix de monopole ' + M('p=\\frac{a+w^*}{2}') + '. Calcule ' + M('p') + '.'; },
    answer: function (P) { return (3 * P.a + P.c) / 4; },
    hints: function () { return ['Monopole de coût marginal ' + M('w') + '\u00a0: ' + M('p=\\frac{a+w}{2}') + '.']; },
    steps: function (P) { var w = (P.a + P.c) / 2; return [M('w^*=' + f(w)) + ', ' + M('p=\\dfrac{' + P.a + '+' + f(w) + '}{2}=' + f((3 * P.a + P.c) / 4)) + '.', 'Forme littérale\u00a0: ' + M('p=\\dfrac{3a+c}{4}') + '.']; },
    interp: function (P) { return ['Le prix final ' + M('\\frac{3a+c}{4}') + ' dépasse le prix d\u2019un monopole intégré ' + M('\\frac{a+c}{2}=' + f((P.a + P.c) / 2)) + '\u00a0: deux marges successives, c\u2019est la double marge verticale.']; }
  });
  ex('n1-20', 1, 'monopole', S7, 'Duopole de Cournot : quantité par firme', ['cournot', 'nash', 'monopole'], {
    kind: 'num', gen: CG,
    stmt: function (P) { return 'Deux firmes identiques (coût marginal ' + M('c') + ', pas de coût fixe) vendent un bien homogène, ' + M('P(Q)=a-Q') + ', ' + M('Q=q_1+q_2') + ' (' + vi(P) + '). Elles choisissent simultanément leur quantité. Calcule la quantité de chaque firme à l\u2019équilibre de Cournot.'; },
    answer: function (P) { return (P.a - P.c) / 3; },
    hints: function () { return ['Meilleure réponse\u00a0: ' + M('q_1=\\frac{a-c-q_2}{2}') + '\u00a0; à l\u2019équilibre symétrique ' + M('q_1=q_2=q') + '.']; },
    steps: function (P) { var kk = P.a - P.c; return [M('\\pi_1=(a-q_1-q_2-c)\\,q_1\\Rightarrow a-c-2q_1-q_2=0\\Rightarrow q_1=\\dfrac{a-c-q_2}{2}') + '.', 'Symétrie\u00a0: ' + M('q=\\dfrac{a-c-q}{2}\\Rightarrow 3q=a-c') + '.', M('q^*=\\dfrac{a-c}{3}=\\dfrac{' + kk + '}{3}=' + f(kk / 3)) + '.']; },
    interp: function () { return ['Chaque firme traite la quantité de l\u2019autre comme donnée\u00a0: elle produit les deux tiers de ce qu\u2019un monopole produirait en l\u2019absence de rivale (' + M('\\frac{a-c}{2}') + ' pour le monopole). La production totale ' + M('\\frac{2(a-c)}{3}') + ' dépasse celle du monopole mais reste inférieure à ' + M('a-c') + '.']; },
    wrong: [{ v: function (P) { return (P.a - P.c) / 4; }, msg: 'Ne confonds pas avec ' + M('\\frac{a-c}{4}') + ' (la moitié du monopole ' + M('/2') + ')\u00a0: en Cournot la meilleure réponse dépend de ' + M('q_2') + '.' }]
  });
  ex('n1-21', 1, 'monopole', S7, 'Duopole de Cournot : prix d\u2019équilibre', ['cournot', 'monopole'], {
    kind: 'num', gen: CG,
    stmt: function (P) { return 'Même duopole (' + vi(P) + '), avec ' + M('q_1^*=q_2^*=\\frac{a-c}{3}') + '. Calcule le prix d\u2019équilibre ' + M('p=a-Q') + '.'; },
    answer: function (P) { return (P.a + 2 * P.c) / 3; },
    hints: function () { return ['Quantité totale ' + M('Q=2q^*') + ', prix lu sur la demande.']; },
    steps: function (P) { var kk = P.a - P.c; return [M('Q=\\dfrac{2(a-c)}{3}=' + f(2 * kk / 3)) + '.', M('p=a-Q=' + P.a + '-' + f(2 * kk / 3) + '=' + f((P.a + 2 * P.c) / 3)) + ', soit ' + M('\\dfrac{a+2c}{3}') + '.']; },
    interp: function (P) { return ['Le prix de Cournot se situe entre le prix de monopole ' + M('\\frac{a+c}{2}=' + f((P.a + P.c) / 2)) + ' et le coût marginal ' + M('c=' + P.c) + '\u00a0: deux firmes ne suffisent pas à ramener le prix au coût (contrairement à Bertrand, où deux firmes suffisent).']; }
  });
  ex('n1-22', 1, 'monopole', S7, 'Cournot à n firmes : profit par firme', ['cournot', 'lerner', 'monopole'], {
    kind: 'num', gen: NG,
    stmt: function (P) { return P.n + ' firmes identiques (coût marginal ' + M('c') + '), ' + M('P(Q)=a-Q') + ', ' + vi(P) + '. À l\u2019équilibre de Cournot, ' + M('q^*=\\frac{a-c}{n+1}') + '. Calcule le profit de chaque firme.'; },
    answer: function (P) { return Math.pow((P.a - P.c) / (P.n + 1), 2); },
    hints: function () { return ['Profit ' + M('=(p-c)\\,q^*') + ' avec ' + M('p-c=\\frac{a-c}{n+1}') + '.']; },
    steps: function (P) { var kk = P.a - P.c, qq = kk / (P.n + 1); return [M('Q=nq^*=' + f(P.n * qq) + ',\\ p=a-Q=' + f(P.a - P.n * qq) + ',\\ p-c=' + f(qq)) + '.', M('\\pi=(p-c)\\,q^*=' + f(qq) + '\\times' + f(qq) + '=' + f(qq * qq)) + ', soit ' + M('\\dfrac{(a-c)^2}{(n+1)^2}') + '.']; },
    interp: function () { return ['Plus il y a de firmes, plus la marge ' + M('p-c=\\frac{a-c}{n+1}') + ' et le profit par firme ' + M('\\frac{(a-c)^2}{(n+1)^2}') + ' diminuent\u00a0; à la limite ' + M('n\\to\\infty') + ' on retrouve la concurrence parfaite (' + M('p\\to c') + ', profit nul).']; }
  });

  /* ---------- Niveau 2 ---------- */
  ex('n2-15', 2, 'monopole', S6, 'Repérer le prix de gros (graphique)', ['verticale', 'graph', 'monopole'], {
    kind: 'click', gen: VG,
    stmt: function (P) { return 'Dans le plan ' + M('(q,p)') + ' (' + vi(P) + ')\u00a0: la demande ' + M('D') + ', la recette marginale de l\u2019aval ' + M('R_a=a-2q') + ' (c\u2019est la <b>demande d\u2019intrant</b>), la recette marginale de l\u2019amont ' + M('R_u=a-4q') + ' et le coût ' + M('c') + '. Clique sur le point de la demande d\u2019intrant qui donne le prix de gros ' + M('w^*') + ' (quantité où ' + M('R_u=c') + ').'; },
    plot: function (P) {
      var a = P.a, c = P.c;
      return { xmin: 0, xmax: a, ymin: 0, ymax: a * 1.05, xlabel: 'q', ylabel: 'prix', curves: [
        { f: function (q) { return a - q; }, color: '#3D6C99', label: 'D', lpos: [a * 0.12] },
        { f: function (q) { return a - 2 * q; }, color: '#2E6B3C', label: 'demande d\u2019intrant', lpos: [a * 0.34] },
        { f: function (q) { return a - 4 * q; }, color: '#4A5A6A', label: 'Rm amont', lpos: [a * 0.12] },
        { f: function () { return c; }, color: '#9C5518', label: 'c', lpos: [a * 0.9], dash: [6, 4] }] };
    },
    target: function (P) { return { x: (P.a - P.c) / 4, y: (P.a + P.c) / 2 }; },
    reveal: function (P) { var x = (P.a - P.c) / 4, y = (P.a + P.c) / 2; return { points: [{ x: x, y: y, label: '(q, w*)' }], vlines: [{ x: x, y1: y, label: 'q' }], hlines: [{ y: y, x1: x, label: 'w*' }] }; },
    hints: function () { return ['Quantité\u00a0: ' + M('R_u=c') + '. Puis remonte jusqu\u2019à la demande d\u2019intrant (courbe verte) pour lire ' + M('w^*') + '.']; },
    steps: function (P) { return [M('R_u=c\\iff a-4q=c\\Rightarrow q=\\dfrac{a-c}{4}=' + f((P.a - P.c) / 4)) + '.', 'Le prix de gros se lit sur la demande d\u2019intrant\u00a0: ' + M('w^*=a-2q=' + f((P.a + P.c) / 2)) + '.']; },
    interp: function () { return ['L\u2019amont est un monopole face à une «\u00a0demande d\u2019intrant\u00a0» déjà amputée de la marge de l\u2019aval\u00a0: sa recette marginale ' + M('a-4q') + ' est deux fois plus pentue que celle d\u2019un monopole intégré. D\u2019où une quantité de moitié moindre.']; }
  });
  ex('n2-16', 2, 'monopole', S6, 'Perte sèche de la chaîne décentralisée', ['verticale', 'perte', 'bienetre'], {
    kind: 'num', gen: VG,
    stmt: function (P) { return vIntro(P) + ' La chaîne décentralisée produit ' + M('q_{dec}=\\frac{a-c}{4}') + '\u00a0; l\u2019optimum social est ' + M('q_c=a-c') + '. Calcule la perte sèche ' + M('W(q_c)-W(q_{dec})') + '.'; },
    answer: function (P) { return 9 * Math.pow(P.a - P.c, 2) / 32; },
    hints: function () { return ['Rappel\u00a0: ' + M('W(q_c)-W(q)=\\frac12(q_c-q)^2') + '.']; },
    steps: function (P) { var kk = P.a - P.c; return [M('q_c-q_{dec}=' + kk + '-' + f(kk / 4) + '=' + f(3 * kk / 4)) + '.', M('DWL=\\dfrac12\\left(' + f(3 * kk / 4) + '\\right)^2=' + f(9 * kk * kk / 32)) + ', soit ' + M('\\dfrac{9(a-c)^2}{32}') + '.', 'Contrôle\u00a0: ' + M('W_c=\\frac{(a-c)^2}{2}=' + f(kk * kk / 2) + ',\\ W_{dec}=\\frac{7(a-c)^2}{32}=' + f(7 * kk * kk / 32)) + '.']; },
    interp: function (P) { return ['Perte sèche de ' + M('\\frac{9}{16}') + ' du bien-être optimal, contre ' + M('\\frac14') + ' pour un monopole intégré (' + M('\\frac{(a-c)^2}{8}=' + f(Math.pow(P.a - P.c, 2) / 8)) + ')\u00a0: la double marge est plus coûteuse pour la société qu\u2019un monopole simple.']; }
  });
  ex('n2-17', 2, 'monopole', S7, 'Équilibre de Cournot dans le plan (q1, q2)', ['cournot', 'nash', 'graph'], {
    kind: 'click', gen: CG,
    stmt: function (P) { return 'Duopole de Cournot (' + vi(P) + ')\u00a0: les droites sont les courbes de réaction de la firme 1 (bleu) et de la firme 2 (ambre) dans le plan ' + M('(q_1,q_2)') + '. Clique sur l\u2019équilibre de Cournot-Nash.'; },
    plot: function (P) {
      var kk = P.a - P.c;
      return { xmin: 0, xmax: kk, ymin: 0, ymax: kk, xlabel: 'q1', ylabel: 'q2', curves: [
        { f: function (x) { return kk - 2 * x; }, color: '#3D6C99', label: 'R1', lpos: [kk * 0.1] },
        { f: function (x) { return (kk - x) / 2; }, color: '#9C5518', label: 'R2', lpos: [kk * 0.8] }] };
    },
    target: function (P) { var kk = P.a - P.c; return { x: kk / 3, y: kk / 3 }; },
    reveal: function (P) { var kk = P.a - P.c; return { points: [{ x: kk / 3, y: kk / 3, label: '(q*, q*)' }], vlines: [{ x: kk / 3, y1: kk / 3, label: 'q1*' }], hlines: [{ y: kk / 3, x1: kk / 3, label: 'q2*' }] }; },
    hints: function () { return ['À l\u2019équilibre, les deux courbes de réaction sont satisfaites\u00a0: intersection.']; },
    steps: function (P) { var kk = P.a - P.c; return ['R1\u00a0: ' + M('q_2=a-c-2q_1') + '\u00a0; R2\u00a0: ' + M('q_2=\\frac{a-c-q_1}{2}') + '.', M('a-c-2q_1=\\dfrac{a-c-q_1}{2}\\Rightarrow q_1=\\dfrac{a-c}{3}=' + f(kk / 3)) + ', puis ' + M('q_2=' + f(kk / 3)) + '.']; },
    interp: function () { return ['Les courbes de réaction sont décroissantes (quantités substituts stratégiques)\u00a0: si l\u2019autre produit plus, je produis moins. Contrairement à la double marge de 2.1 (compléments, où les prix se corrigent), ici les quantités se substituent.']; }
  });
  ex('n2-18', 2, 'monopole', S7, 'Perte sèche du duopole de Cournot', ['cournot', 'perte', 'bienetre'], {
    kind: 'num', gen: CG,
    stmt: function (P) { return 'Duopole de Cournot (' + vi(P) + ')\u00a0: ' + M('Q_{C}=\\frac{2(a-c)}{3}') + '\u00a0; optimum social ' + M('Q_c=a-c') + '. Calcule la perte sèche.'; },
    answer: function (P) { return Math.pow(P.a - P.c, 2) / 18; },
    hints: function () { return [M('DWL=\\frac12(Q_c-Q_C)^2') + '.']; },
    steps: function (P) { var kk = P.a - P.c; return [M('Q_c-Q_C=' + kk + '-' + f(2 * kk / 3) + '=' + f(kk / 3)) + '.', M('DWL=\\dfrac12\\left(' + f(kk / 3) + '\\right)^2=' + f(kk * kk / 18)) + ', soit ' + M('\\dfrac{(a-c)^2}{18}') + '.']; },
    interp: function (P) { return ['Perte sèche ' + M('\\frac{(a-c)^2}{18}') + ' < monopole ' + M('\\frac{(a-c)^2}{8}') + '\u00a0: plus de rivaux, moins de perte. Avec ' + M('n') + ' firmes, ' + M('DWL=\\frac{(a-c)^2}{2(n+1)^2}') + ' (par exemple ' + M('n=1\\Rightarrow\\frac{(a-c)^2}{8}') + ').']; }
  });
  ex('n2-19', 2, 'monopole', S7, 'Collusion\u00a0: la tentation de dévier', ['cournot', 'nash', 'monopole'], {
    kind: 'num', gen: function () { return { a: 0, c: 0, k: pick([8, 16, 24]) }; },
    stmt: function (P) { return 'Deux firmes (coût marginal ' + M('c') + ', ' + M('P=a-Q') + ', ' + M('a-c=' + P.k) + ') s\u2019entendent pour produire la quantité de monopole ' + M('\\frac{a-c}{2}') + ', soit ' + M('\\frac{a-c}{4}') + ' chacune. La firme 1 triche et choisit sa meilleure réponse à ' + M('q_2=\\frac{a-c}{4}') + '. Calcule son profit après déviation.'; },
    answer: function (P) { return 9 * P.k * P.k / 64; },
    hints: function () { return ['Meilleure réponse\u00a0: ' + M('q_1=\\frac{(a-c)-q_2}{2}') + '\u00a0; puis ' + M('\\pi_1=(a-c-q_1-q_2)\\,q_1') + '.']; },
    steps: function (P) { var k = P.k; return [M('q_1=\\dfrac{' + k + '-' + f(k / 4) + '}{2}=' + f(3 * k / 8)) + '.', M('p-c=' + k + '-' + f(3 * k / 8) + '-' + f(k / 4) + '=' + f(3 * k / 8)) + '.', M('\\pi_1=' + f(3 * k / 8) + '\\times' + f(3 * k / 8) + '=' + f(9 * k * k / 64)) + '.', 'Comparaison\u00a0: collusion ' + M('\\frac{k^2}{8}=' + f(k * k / 8)) + ', Cournot ' + M('\\frac{k^2}{9}=' + f(k * k / 9)) + '.']; },
    interp: function (P) { return ['Profit de déviation ' + M(f(9 * P.k * P.k / 64)) + ' > profit de collusion ' + M(f(P.k * P.k / 8)) + ' > profit de Cournot ' + M(f(P.k * P.k / 9)) + '\u00a0: chaque firme a intérêt à tricher, d\u2019où l\u2019instabilité d\u2019un cartel (dilemme du prisonnier). La collusion ne tient que si le jeu est répété et la menace de punition crédible.']; }
  });

  /* ---------- Niveau 3 ---------- */
  var kbs = function () { return ''; };
  LIT('n3-37', 'monopole', S6, 'Prix de gros du monopole amont', ['verticale', 'maths-opt'],
    vIntro({ a: 'a', c: 'c' }).replace(' (' + M('a=a,\\ c=c') + ')', '') + ' Le monopole aval, de coût ' + M('w') + ', vend ' + M('q=\\frac{a-w}{2}') + '. Exprime le prix de gros optimal ' + M('w^*') + ' (' + kb('a') + ', ' + kb('c') + ').', ['a', 'c'], function (e) { return (e.a + e.c) / 2; }, sV, {
      hints: function () { return ['Maximise ' + M('(w-c)\\frac{a-w}{2}') + ' en ' + M('w') + '.']; },
      steps: function () { return [M('\\pi_u=(w-c)\\dfrac{a-w}{2}\\Rightarrow\\pi_u\u2032=\\dfrac{a+c-2w}{2}=0') + '.', M('w^*=\\dfrac{a+c}{2}') + ' (CSO\u00a0: ' + M('-1<0') + ').']; },
      interp: function () { return ['L\u2019amont fixe le prix de monopole de l\u2019intrant. Mais l\u2019aval, qui en dépend, ajoute une seconde marge\u00a0: les prix s\u2019empilent le long de la chaîne.']; }
    });
  LIT('n3-38', 'monopole', S6, 'Prix final de la chaîne verticale', ['verticale', 'monopole'],
    'Avec ' + M('w^*=\\frac{a+c}{2}') + ', l\u2019aval fixe ' + M('p=\\frac{a+w^*}{2}') + '. Exprime ' + M('p_{dec}') + ' puis la quantité ' + M('q_{dec}=a-p_{dec}') + '\u00a0; saisis <b>' + M('p_{dec}') + '</b> (' + kb('a') + ', ' + kb('c') + ').', ['a', 'c'], function (e) { return (3 * e.a + e.c) / 4; }, sV, {
      hints: function () { return ['Remplace ' + M('w^*') + ' dans ' + M('\\frac{a+w}{2}') + '.']; },
      steps: function () { return [M('p_{dec}=\\dfrac{a+\\frac{a+c}{2}}{2}=\\dfrac{3a+c}{4}') + '.', M('q_{dec}=a-p_{dec}=\\dfrac{a-c}{4}') + '.']; },
      interp: function () { return ['Comparé au monopole intégré (' + M('\\frac{a+c}{2}') + '), le prix est plus élevé de ' + M('\\frac{a-c}{4}') + '\u00a0: c\u2019est le surcoût de la double marge, supporté par le consommateur.']; },
      wrong: [{ ref: function (e) { return (e.a + e.c) / 2; }, msg: 'C\u2019est le prix de gros (ou le prix intégré), pas le prix final décentralisé.' }]
    });
  LIT('n3-39', 'societe', S6, 'Gain de bien-être de l\u2019intégration verticale', ['verticale', 'bienetre'],
    'Sans coût fixe, ' + M('W(q)=(a-c)q-\\frac{q^2}{2}') + '. Chaîne décentralisée\u00a0: ' + M('q=\\frac{a-c}{4}') + '\u00a0; chaîne intégrée\u00a0: ' + M('q=\\frac{a-c}{2}') + '. Exprime ' + M('W_{int}-W_{dec}') + ' (' + kb('a') + ', ' + kb('c') + ').', ['a', 'c'], function (e) { return 5 * Math.pow(e.a - e.c, 2) / 32; }, sV, {
      hints: function () { return [M('W_{int}=\\frac{3(a-c)^2}{8}') + ' et ' + M('W_{dec}=\\frac{7(a-c)^2}{32}') + '.']; },
      steps: function () { return [M('W_{dec}=\\dfrac{(a-c)^2}{4}-\\dfrac{(a-c)^2}{32}=\\dfrac{7(a-c)^2}{32}') + '.', M('W_{int}=\\dfrac{(a-c)^2}{2}-\\dfrac{(a-c)^2}{8}=\\dfrac{3(a-c)^2}{8}=\\dfrac{12(a-c)^2}{32}') + '.', M('W_{int}-W_{dec}=\\dfrac{5(a-c)^2}{32}') + '.']; },
      interp: function () { return ['L\u2019intégration verticale (ou un contrat bien conçu) améliore tout le monde\u00a0: consommateurs (prix plus bas), producteurs (profit joint ' + M('\\frac{(a-c)^2}{4}') + ' contre ' + M('\\frac{3(a-c)^2}{16}') + ').']; }
    });
  LIT('n3-40', 'monopole', S6, 'Tarif en deux parties (redevance fixe)', ['verticale', 'monopole'],
    'L\u2019amont propose à l\u2019aval un contrat «\u00a0prix de gros ' + M('w=c') + ' + redevance fixe ' + M('T') + '\u00a0». L\u2019aval, de coût marginal ' + M('c') + ', réalise alors un profit brut ' + M('\\pi_a(c)') + '\u00a0; l\u2019amont fixe ' + M('T') + ' pour lui prendre tout ce profit. Exprime ' + M('T') + ' (' + kb('a') + ', ' + kb('c') + ').', ['a', 'c'], function (e) { return Math.pow(e.a - e.c, 2) / 4; }, sV, {
      hints: function () { return ['Profit d\u2019un monopole de coût marginal ' + M('c') + '.']; },
      steps: function () { return ['À ' + M('w=c') + ', l\u2019aval produit ' + M('q=\\frac{a-c}{2}') + ' au prix ' + M('p=\\frac{a+c}{2}') + '.', M('\\pi_a=(p-c)q=\\dfrac{(a-c)^2}{4}=T') + '.']; },
      interp: function () { return ['Le tarif binôme règle la double marge\u00a0: le prix de gros égal au coût marginal supprime la deuxième marge, et la redevance fixe sert à répartir le profit (l\u2019amont capte tout). On retrouve le résultat d\u2019une intégration verticale par contrat (franchise, redevance).']; }
    });
  var sC = function () { var c = 0.5 + Math.random() * 3; return { a: c + 3 + Math.random() * 10, c: c, d: 0.5 + Math.random() * 3, q: Math.random() * 4, n: 2 + Math.floor(Math.random() * 5), F: 1 + Math.random() * 3 }; };
  var sC2 = function () { var P = sC(); return { a: P.a, c: P.c, q: P.q }; };
  LIT('n3-41', 'monopole', S7, 'Cournot\u00a0: courbe de réaction', ['cournot', 'nash', 'maths-opt'],
    'Deux firmes, coût marginal ' + M('c') + ', ' + M('P=a-q_1-q_2') + '. Exprime la meilleure réponse de la firme 1 à la quantité ' + M('q_2') + ' de l\u2019autre (saisis ' + kb('q') + ' pour ' + M('q_2') + ', ' + kb('a') + ', ' + kb('c') + ').', ['a', 'c', 'q'], function (e) { return (e.a - e.c - e.q) / 2; }, sC2, {
      hints: function () { return ['Maximise ' + M('(a-c-q_1-q_2)\\,q_1') + ' en ' + M('q_1') + '.']; },
      steps: function () { return [M('\\dfrac{\\partial\\pi_1}{\\partial q_1}=a-c-2q_1-q_2=0') + '.', M('q_1=\\dfrac{a-c-q_2}{2}') + ' (CSO\u00a0: ' + M('-2<0') + ').']; },
      interp: function () { return ['Pente ' + M('-\\tfrac12') + '\u00a0: si l\u2019autre produit une unité de plus, je produis une demi-unité de moins (la baisse de prix rogne ma marge). C\u2019est le cœur du jeu en quantités.']; },
      wrong: [{ ref: function (e) { return (e.a - e.c - e.q); }, msg: 'Il manque le facteur 2\u00a0: la dérivée de ' + M('-q_1^2') + ' est ' + M('-2q_1') + '.' }]
    });
  LIT('n3-42', 'monopole', S7, 'Cournot\u00a0: quantité d\u2019équilibre du duopole', ['cournot', 'nash'],
    'Duopole symétrique de Cournot (coût marginal ' + M('c') + ', ' + M('P=a-Q') + '). Exprime ' + M('q^*') + ' par firme (' + kb('a') + ', ' + kb('c') + ').', ['a', 'c'], function (e) { return (e.a - e.c) / 3; }, sV, {
      hints: function () { return ['À l\u2019équilibre symétrique ' + M('q=\\frac{a-c-q}{2}') + '.']; },
      steps: function () { return [M('2q=a-c-q\\Rightarrow q^*=\\dfrac{a-c}{3}') + '.', M('Q^*=\\dfrac{2(a-c)}{3}') + '.']; },
      interp: function () { return [M('Q^*=\\frac23(a-c)') + ' est entre la quantité de monopole (' + M('\\frac12(a-c)') + ') et la quantité concurrentielle (' + M('a-c') + ')\u00a0: la rivalité en quantités rapproche le marché de la concurrence, sans l\u2019atteindre.']; },
      wrong: [{ ref: function (e) { return (e.a - e.c) / 2; }, msg: 'C\u2019est la quantité du monopole\u00a0; ici il faut tenir compte de la production du rival.' }]
    });
  LIT('n3-43', 'monopole', S7, 'Cournot\u00a0: prix d\u2019équilibre du duopole', ['cournot', 'monopole'],
    'Avec ' + M('q^*=\\frac{a-c}{3}') + ' par firme, exprime le prix d\u2019équilibre ' + M('p^*=a-Q^*') + ' (' + kb('a') + ', ' + kb('c') + ').', ['a', 'c'], function (e) { return (e.a + 2 * e.c) / 3; }, sV, {
      hints: function () { return [M('Q^*=2q^*') + '.']; },
      steps: function () { return [M('p^*=a-\\dfrac{2(a-c)}{3}=\\dfrac{3a-2a+2c}{3}=\\dfrac{a+2c}{3}') + '.']; },
      interp: function () { return ['Le prix est la moyenne pondérée ' + M('\\frac13a+\\frac23c') + '\u00a0: chaque firme supplémentaire rapproche le prix du coût marginal. Marge de Cournot\u00a0: ' + M('p^*-c=\\frac{a-c}{3}') + '.']; }
    });
  LIT('n3-44', 'monopole', S7, 'Cournot à n firmes\u00a0: quantité par firme', ['cournot', 'nash'],
    ' ' + M('n') + ' firmes identiques, coût marginal ' + M('c') + ', ' + M('P=a-Q') + '. Résous ' + M('q=\\frac{a-c-(n-1)q}{2}') + ' et exprime ' + M('q^*') + ' (' + kb('a') + ', ' + kb('c') + ', ' + kb('n') + ').', ['a', 'c', 'n'], function (e) { return (e.a - e.c) / (e.n + 1); }, sC, {
      hints: function () { return ['Regroupe les termes en ' + M('q') + '.']; },
      steps: function () { return [M('2q=a-c-(n-1)q\\Rightarrow(n+1)q=a-c') + '.', M('q^*=\\dfrac{a-c}{n+1}') + ', ' + M('Q^*=\\dfrac{n(a-c)}{n+1}') + '.']; },
      interp: function () { return ['' + M('n=1') + '\u00a0: monopole (' + M('\\frac{a-c}{2}') + ')\u00a0; ' + M('n=2') + '\u00a0: duopole (' + M('\\frac{a-c}{3}') + ' chacune)\u00a0; ' + M('n\\to\\infty') + '\u00a0: production totale ' + M('\\to a-c') + ' (concurrence parfaite). Cournot interpole entre monopole et concurrence.']; },
      wrong: [{ ref: function (e) { return (e.a - e.c) / e.n; }, msg: 'Ce serait un partage égal de ' + M('a-c') + '. Le dénominateur est ' + M('n+1') + '.' }]
    });
  LIT('n3-45', 'monopole', S7, 'Cournot à n firmes\u00a0: profit par firme', ['cournot', 'lerner'],
    'Avec ' + M('q^*=\\frac{a-c}{n+1}') + ', exprime le profit de chaque firme (' + kb('a') + ', ' + kb('c') + ', ' + kb('n') + ').', ['a', 'c', 'n'], function (e) { return Math.pow(e.a - e.c, 2) / Math.pow(e.n + 1, 2); }, sC, {
      hints: function () { return ['Prix ' + M('p=a-nq^*') + ' puis marge ' + M('p-c') + '.']; },
      steps: function () { return [M('p=a-\\dfrac{n(a-c)}{n+1}=\\dfrac{a+nc}{n+1},\\quad p-c=\\dfrac{a-c}{n+1}') + '.', M('\\pi=(p-c)q^*=\\dfrac{(a-c)^2}{(n+1)^2}') + '.']; },
      interp: function () { return ['Le profit par firme décroît comme ' + M('\\frac{1}{(n+1)^2}') + ' alors que le profit de l\u2019industrie ' + M('\\frac{n(a-c)^2}{(n+1)^2}') + ' décroît lentement\u00a0: l\u2019entrée de firmes dissipe la rente mais bénéficie aux consommateurs.']; }
    });
  LIT('n3-46', 'monopole', S7, 'Cournot\u00a0: coûts asymétriques', ['cournot', 'nash', 'couts'],
    'Deux firmes de coûts marginaux ' + M('c_1') + ' et ' + M('c_2') + ', ' + M('P=a-Q') + '. Exprime ' + M('q_1^*') + ' (saisis ' + kb('c') + ' pour ' + M('c_1') + ' et ' + kb('d') + ' pour ' + M('c_2') + ', ' + kb('a') + ').', ['a', 'c', 'd'], function (e) { return (e.a - 2 * e.c + e.d) / 3; }, sC, {
      hints: function () { return ['Deux meilleures réponses\u00a0: ' + M('q_1=\\frac{a-c_1-q_2}{2}') + ', ' + M('q_2=\\frac{a-c_2-q_1}{2}') + '.']; },
      steps: function () { return [M('q_1=\\dfrac{a-c_1}{2}-\\dfrac12\\cdot\\dfrac{a-c_2-q_1}{2}\\Rightarrow\\dfrac34q_1=\\dfrac{a-2c_1+c_2}{4}') + '.', M('q_1^*=\\dfrac{a-2c_1+c_2}{3}') + ', ' + M('q_2^*=\\dfrac{a-2c_2+c_1}{3}') + '.']; },
      interp: function () { return ['La firme au coût plus bas produit davantage et gagne plus de parts de marché\u00a0: ' + M('q_1^*-q_2^*=c_2-c_1') + '. Un avantage de coût se renforce par l\u2019équilibre (effet «\u00a0parts de marché\u00a0»).']; }
    });
  LIT('n3-47', 'monopole', S7, 'Indice de Lerner à l\u2019équilibre de Cournot', ['lerner', 'cournot'],
    'Avec ' + M('p^*=\\frac{a+nc}{n+1}') + ', exprime l\u2019indice de Lerner ' + M('L=\\frac{p^*-c}{p^*}') + ' (' + kb('a') + ', ' + kb('c') + ', ' + kb('n') + ').', ['a', 'c', 'n'], function (e) { return (e.a - e.c) / (e.a + e.n * e.c); }, sC, {
      hints: function () { return [M('p^*-c=\\frac{a-c}{n+1}') + '.']; },
      steps: function () { return [M('L=\\dfrac{(a-c)/(n+1)}{(a+nc)/(n+1)}=\\dfrac{a-c}{a+nc}') + '.']; },
      interp: function () { return ['La marge relative baisse avec ' + M('n') + ' (concentration). Plus généralement, ' + M('L=\\dfrac{HHI}{\\varepsilon}') + ' (HHI = ' + M('1/n') + ' pour des firmes identiques)\u00a0: pouvoir de marché = concentration / élasticité de la demande.']; }
    });
  LIT('n3-48', 'monopole', S7, 'Entrée libre en Cournot', ['cournot', 'monopole'],
    'Chaque firme a un coût fixe ' + M('F') + ' en plus du coût marginal ' + M('c') + '. En entrée libre, le profit brut ' + M('\\frac{(a-c)^2}{(n+1)^2}') + ' égale ' + M('F') + '. Exprime le nombre de firmes ' + M('n') + ' (' + kb('a') + ', ' + kb('c') + ', ' + kb('F') + ').', ['a', 'c', 'F'], function (e) { return (e.a - e.c) / Math.sqrt(e.F) - 1; }, sC, {
      hints: function () { return ['Résous ' + M('\\frac{(a-c)^2}{(n+1)^2}=F') + ' en ' + M('n+1') + '.']; },
      steps: function () { return [M('(n+1)^2=\\dfrac{(a-c)^2}{F}\\Rightarrow n+1=\\dfrac{a-c}{\\sqrt F}') + '.', M('n=\\dfrac{a-c}{\\sqrt F}-1') + '.']; },
      interp: function () { return ['Le nombre de firmes est limité par le coût fixe (' + M('F') + ' élevé, peu d\u2019entrants)\u00a0: le marché est concentré à cause de la technologie, et non d\u2019une barrière artificielle. Le nombre d\u2019entrants à l\u2019équilibre libre est en général supérieur à l\u2019optimum social (effet de vol de clientèle).']; }
    });

  /* ---------- Niveau 4 ---------- */
  var vG = function () { return VG(); };
  ex('n4-10', 4, 'monopole', 'Problèmes de synthèse', 'La double marge verticale (chaîne amont–aval)', ['verticale', 'monopole', 'bienetre', 'perte'], {
    gen: vG, intro: vIntro,
    parts: [
      { label: '1) Demande d\u2019intrant', kind: 'expr', vars: ['a', 'w'], sample: function () { return { a: 4 + Math.random() * 10, w: Math.random() * 3 }; }, stmt: function () { return 'Le monopole aval, de coût marginal ' + M('w') + ', maximise ' + M('(a-q-w)\\,q') + '. Exprime sa quantité ' + M('q(w)') + ' (' + kb('a') + ', ' + kb('w') + ').'; }, ref: function (e) { return (e.a - e.w) / 2; },
        hints: function () { return ['CPO\u00a0: ' + M('a-2q-w=0') + '.']; }, steps: function () { return [M('a-2q-w=0\\Rightarrow q(w)=\\dfrac{a-w}{2}') + '.']; },
        interp: function () { return ['C\u2019est la demande adressée à l\u2019amont (demande d\u2019intrant)\u00a0: le prix de gros joue pour l\u2019aval le rôle d\u2019un coût marginal. Plus ' + M('w') + ' est élevé, moins l\u2019aval produit.']; } },
      { label: '2) Prix de gros', kind: 'num', stmt: function () { return 'Calcule le prix de gros optimal de l\u2019amont ' + M('w^*') + '.'; }, answer: function (P) { return (P.a + P.c) / 2; },
        hints: function () { return ['Maximise ' + M('(w-c)\\frac{a-w}{2}') + '.']; }, steps: function (P) { return [M('w^*=\\dfrac{a+c}{2}=' + f((P.a + P.c) / 2)) + '.']; },
        interp: function () { return ['L\u2019amont capte la moitié de l\u2019écart ' + M('a-c') + ' sous forme de marge ' + M('w^*-c') + '.']; } },
      { label: '3) Prix final', kind: 'num', stmt: function () { return 'Calcule le prix final ' + M('p_{dec}') + ' payé par les consommateurs.'; }, answer: function (P) { return (3 * P.a + P.c) / 4; },
        hints: function () { return [M('p=\\frac{a+w^*}{2}') + '.']; }, steps: function (P) { return [M('p_{dec}=\\dfrac{3a+c}{4}=' + f((3 * P.a + P.c) / 4)) + '.']; },
        interp: function (P) { return ['Le consommateur paie ' + M('p_{dec}-c=\\frac{3(a-c)}{4}') + ' de marge cumulée, contre ' + M('\\frac{a-c}{2}') + ' avec un monopole intégré.']; } },
      { label: '4) Profits', kind: 'num', stmt: function () { return 'Calcule le profit total de la chaîne ' + M('\\pi_u+\\pi_d') + ' (profit amont ' + M('\\frac{(a-c)^2}{8}') + ', aval ' + M('\\frac{(a-c)^2}{16}') + ').'; }, answer: function (P) { return 3 * Math.pow(P.a - P.c, 2) / 16; },
        hints: function () { return ['Additionne les deux profits.']; }, steps: function (P) { var k = P.a - P.c; return [M('\\pi_u=(w^*-c)q=' + f(k * k / 8) + ',\\ \\pi_d=(p-w^*)q=' + f(k * k / 16)) + '.', M('\\pi_u+\\pi_d=\\dfrac{3(a-c)^2}{16}=' + f(3 * k * k / 16)) + '.']; },
        interp: function () { return ['L\u2019amont gagne deux fois plus que l\u2019aval\u00a0: il est en position de force car il fixe son prix en premier. Mais le profit total de la chaîne est inférieur à celui d\u2019un monopole intégré (' + M('\\frac{(a-c)^2}{4}') + ').']; } },
      { label: '5) Profit intégré', kind: 'num', stmt: function () { return 'Si l\u2019amont et l\u2019aval fusionnent, calcule le profit ' + M('\\Pi_{int}') + ' de la chaîne.'; }, answer: function (P) { return Math.pow(P.a - P.c, 2) / 4; },
        hints: function () { return ['Monopole de coût ' + M('c') + '.']; }, steps: function (P) { var k = P.a - P.c; return [M('q=\\dfrac{a-c}{2},\\ p=\\dfrac{a+c}{2},\\ \\Pi=\\dfrac{(a-c)^2}{4}=' + f(k * k / 4)) + '.']; },
        interp: function () { return ['Le profit intégré dépasse la somme des profits décentralisés de ' + M('\\frac{(a-c)^2}{16}') + '\u00a0: le «\u00a0gâteau\u00a0» est plus grand quand on supprime la double marge.']; } },
      { label: '6) Gain de bien-être', kind: 'num', stmt: function () { return 'Calcule ' + M('W_{int}-W_{dec}') + ' (en utilisant ' + M('W(q)=(a-c)q-\\frac{q^2}{2}') + ').'; }, answer: function (P) { return 5 * Math.pow(P.a - P.c, 2) / 32; },
        hints: function () { return [M('q_{int}=\\frac{a-c}{2}') + ', ' + M('q_{dec}=\\frac{a-c}{4}') + '.']; }, steps: function (P) { var k = P.a - P.c; return [M('W_{int}-W_{dec}=\\dfrac{12k^2-7k^2}{32}=\\dfrac{5k^2}{32}=' + f(5 * k * k / 32)) + ' (avec ' + M('k=a-c') + ').']; },
        interp: function () { return ['Les consommateurs et les producteurs gagnent tous deux à l\u2019intégration\u00a0: amélioration de Pareto, donc argument fort pour tolérer la fusion verticale.']; } },
      { label: '7) Cause', kind: 'mcq', stmt: function () { return 'Quelle est l\u2019origine de l\u2019inefficacité\u00a0?'; }, choices: function () { return ['L\u2019aval ajoute sa marge à un prix de gros qui contient déjà celle de l\u2019amont', 'Les coûts fixes sont dupliqués', 'L\u2019amont produit trop']; }, correct: function () { return 0; },
        steps: function () { return ['Deux marges successives\u00a0: chacun maximise son profit sans tenir compte de l\u2019effet de sa marge sur le profit de l\u2019autre.']; },
        interp: function () { return ['Externalité verticale négative\u00a0: l\u2019amont ne prend pas en compte que sa marge réduit la demande qu\u2019adresse l\u2019aval, ce qui lui coûte à lui-même.']; } },
      { label: '8) Remède', kind: 'mcq', stmt: function () { return 'Quel contrat rétablit l\u2019efficacité sans intégration\u00a0?'; }, choices: function () { return ['Tarif en deux parties\u00a0: ' + M('w=c') + ' plus une redevance fixe ' + M('T=\\frac{(a-c)^2}{4}'), 'Un prix de gros plus élevé', 'Un coût fixe supplémentaire pour l\u2019aval']; }, correct: function () { return 0; },
        steps: function () { return ['Avec ' + M('w=c') + ', l\u2019aval produit comme un monopole intégré\u00a0; la redevance fixe transfère son profit à l\u2019amont.']; },
        interp: function () { return ['Le prix de gros au coût marginal supprime la double marge\u00a0; la redevance fixe est un simple transfert de profit, sans effet sur les quantités. C\u2019est le principe des contrats de franchise ou de licence.']; } }
    ]
  });
  ex('n4-11', 4, 'monopole', 'Problèmes de synthèse', 'Oligopole de Cournot (double marge horizontale)', ['cournot', 'nash', 'bienetre', 'lerner'], {
    gen: CG,
    intro: function (P) { return 'Deux firmes (coût marginal ' + M('c') + ', pas de coût fixe) vendent un bien homogène, ' + M('P=a-Q') + ' (' + vi(P) + '), et choisissent leurs quantités simultanément.'; },
    parts: [
      { label: '1) Courbe de réaction', kind: 'expr', vars: ['a', 'c', 'q'], sample: sC2, stmt: function () { return 'Courbe de réaction de la firme 1 (' + kb('q') + ' pour ' + M('q_2') + ').'; }, ref: function (e) { return (e.a - e.c - e.q) / 2; },
        hints: function () { return ['CPO\u00a0: ' + M('a-c-2q_1-q_2=0') + '.']; }, steps: function () { return [M('q_1=\\dfrac{a-c-q_2}{2}') + '.']; },
        interp: function () { return ['La firme réduit sa production quand l\u2019autre augmente la sienne\u00a0: les quantités sont des substituts stratégiques.']; } },
      { label: '2) Quantité d\u2019équilibre', kind: 'num', stmt: function () { return 'Quantité ' + M('q^*') + ' de chaque firme.'; }, answer: function (P) { return (P.a - P.c) / 3; },
        hints: function () { return ['Symétrie ' + M('q_1=q_2') + '.']; }, steps: function (P) { return [M('q^*=\\dfrac{a-c}{3}=' + f((P.a - P.c) / 3)) + '.']; },
        interp: function () { return ['Chaque firme produit ' + M('\\frac23') + ' de la quantité qu\u2019elle produirait seule (' + M('\\frac{a-c}{2}') + ').']; } },
      { label: '3) Prix', kind: 'num', stmt: function () { return 'Prix d\u2019équilibre ' + M('p^*') + '.'; }, answer: function (P) { return (P.a + 2 * P.c) / 3; },
        hints: function () { return [M('p=a-2q^*') + '.']; }, steps: function (P) { return [M('p^*=a-\\dfrac{2(a-c)}{3}=' + f((P.a + 2 * P.c) / 3)) + '.']; },
        interp: function () { return ['Le prix est inférieur au prix de monopole mais supérieur au coût\u00a0: marge ' + M('\\frac{a-c}{3}') + '. Contraste avec Bertrand, où deux firmes suffisent à ramener le prix au coût.']; } },
      { label: '4) Profit', kind: 'num', stmt: function () { return 'Profit de chaque firme.'; }, answer: function (P) { return Math.pow(P.a - P.c, 2) / 9; },
        hints: function () { return [M('(p-c)q^*') + '.']; }, steps: function (P) { var k = P.a - P.c; return [M('\\pi=\\dfrac{a-c}{3}\\times\\dfrac{a-c}{3}=' + f(k * k / 9)) + '.']; },
        interp: function () { return ['Deux firmes en Cournot gagnent chacune moins que la moitié du profit de monopole ' + M('\\frac{(a-c)^2}{8}') + '\u00a0: la rivalité transfère du profit aux consommateurs.']; } },
      { label: '5) Bien-être', kind: 'num', stmt: function () { return 'Bien-être total ' + M('W=U(Q)-cQ') + ' à l\u2019équilibre.'; }, answer: function (P) { return 4 * Math.pow(P.a - P.c, 2) / 9; },
        hints: function () { return [M('W=\\Sc+\\pi_1+\\pi_2') + ', ' + M('\\Sc=\\frac{Q^2}{2}') + '.']; }, steps: function (P) { var k = P.a - P.c; return [M('\\Sc=\\dfrac{(2k/3)^2}{2}=' + f(2 * k * k / 9) + ',\\ \\pi_1+\\pi_2=' + f(2 * k * k / 9)) + '.', M('W=\\dfrac{4k^2}{9}=' + f(4 * k * k / 9)) + '.']; },
        interp: function () { return ['Classement du bien-être\u00a0: concurrence ' + M('\\frac{k^2}{2}') + ' > Cournot ' + M('\\frac{4k^2}{9}') + ' > monopole ' + M('\\frac{3k^2}{8}') + '.']; } },
      { label: '6) Collusion', kind: 'num', stmt: function () { return 'Si les deux firmes colludent (quantité de monopole partagée), quel est le profit de chacune\u00a0?'; }, answer: function (P) { return Math.pow(P.a - P.c, 2) / 8; },
        hints: function () { return ['Profit de monopole ' + M('\\frac{(a-c)^2}{4}') + ' partagé en deux.']; }, steps: function (P) { var k = P.a - P.c; return [M('\\dfrac{(a-c)^2}{4}\\Big/2=' + f(k * k / 8)) + '.']; },
        interp: function () { return ['La collusion est meilleure pour chacune que le Cournot (' + M('\\frac{k^2}{8}>\\frac{k^2}{9}') + ') mais pire pour les consommateurs\u00a0: c\u2019est ce que les autorités de concurrence combattent.']; } },
      { label: '7) Stabilité', kind: 'mcq', stmt: function () { return 'Le cartel est-il stable en jeu unique\u00a0?'; }, choices: function () { return ['Non\u00a0: chaque firme a intérêt à produire plus que sa quote-part', 'Oui, car le profit est plus élevé', 'Oui, car les courbes de réaction sont décroissantes']; }, correct: function () { return 0; },
        steps: function () { return ['Dévier rapporte ' + M('\\frac{9k^2}{64}>\\frac{k^2}{8}') + ' (' + M('k=a-c') + ').']; },
        interp: function () { return ['Dilemme du prisonnier\u00a0: coopérer est collectivement meilleur, mais individuellement on est tenté de tricher. Sans répétition ni sanction, l\u2019équilibre est le Cournot.']; } },
      { label: '8) Fusion de deux firmes sur trois', kind: 'num', stmt: function () { return 'Trois firmes identiques (' + M('q^*=\\frac{a-c}{4},\\ \\pi=\\frac{(a-c)^2}{16}') + '), puis deux fusionnent sans gain d\u2019efficacité (duopole). Calcule la variation du profit cumulé des deux firmes fusionnées\u00a0: ' + M('\\frac{(a-c)^2}{9}-2\\frac{(a-c)^2}{16}') + '.'; }, answer: function (P) { return -Math.pow(P.a - P.c, 2) / 72; },
        hints: function () { return ['Réduis au dénominateur 144.']; }, steps: function (P) { var k = P.a - P.c; return [M('\\dfrac{k^2}{9}-\\dfrac{k^2}{8}=\\dfrac{8k^2-9k^2}{72}=-\\dfrac{k^2}{72}=' + f(-k * k / 72)) + '.']; },
        interp: function () { return ['Paradoxe de la fusion\u00a0: sans synergie, les firmes fusionnées perdent. La firme non fusionnée profite de la réduction de production (passager clandestin). Une fusion horizontale n\u2019est rentable que si elle abaisse les coûts ou concerne une grande part du marché.']; } }
    ]
  });
  var uG = function () { var n = pick([1, 2, 3, 4]), c = pick([1, 2]), m = pick([1, 2]); return { n: n, c: c, a: c + 2 * (n + 1) * m, m: m }; };
  ex('n4-12', 4, 'monopole', 'Problèmes de synthèse', 'Amont monopole, aval en Cournot (marges verticale et horizontale)', ['verticale', 'cournot', 'monopole', 'lerner'], {
    gen: uG,
    intro: function (P) { return 'Un monopole amont (coût ' + M('c') + ') vend à ' + M('n=' + P.n) + ' firmes aval identiques, en concurrence de Cournot, à un prix de gros ' + M('w') + '. Une unité d\u2019intrant donne une unité de bien final, sans autre coût\u00a0; ' + M('P=a-Q') + ', ' + M('a=' + P.a + ',\\ c=' + P.c) + '.'; },
    parts: [
      { label: '1) Demande d\u2019intrant', kind: 'expr', vars: ['a', 'w', 'n'], sample: function () { return { a: 4 + Math.random() * 10, w: Math.random() * 3, n: 1 + Math.floor(Math.random() * 5) }; }, stmt: function () { return 'À prix de gros ' + M('w') + ', les ' + M('n') + ' firmes aval produisent ' + M('q=\\frac{a-w}{n+1}') + ' chacune. Exprime la quantité totale ' + M('Q(w)') + ' (' + kb('a') + ', ' + kb('w') + ', ' + kb('n') + ').'; }, ref: function (e) { return e.n * (e.a - e.w) / (e.n + 1); },
        hints: function () { return [M('Q=nq') + '.']; }, steps: function () { return [M('Q(w)=\\dfrac{n(a-w)}{n+1}') + '.']; },
        interp: function () { return ['C\u2019est la demande d\u2019intrant adressée à l\u2019amont. Plus il y a de firmes aval, plus la demande est sensible au prix de gros (tend vers ' + M('a-w') + ').']; } },
      { label: '2) Prix de gros', kind: 'num', stmt: function () { return 'Prix de gros ' + M('w^*') + ' maximisant ' + M('(w-c)Q(w)') + '.'; }, answer: function (P) { return (P.a + P.c) / 2; },
        hints: function () { return ['Le facteur ' + M('\\frac{n}{n+1}') + ' est une constante.']; }, steps: function (P) { return [M('(w-c)(a-w)\\Rightarrow w^*=\\dfrac{a+c}{2}=' + f((P.a + P.c) / 2)) + '.']; },
        interp: function () { return ['Le prix de gros ne dépend pas de ' + M('n') + '\u00a0: le facteur ' + M('\\frac{n}{n+1}') + ' multiplie le profit de l\u2019amont mais ne change pas son maximum. L\u2019amont fait toujours payer le prix de monopole de l\u2019intrant.']; } },
      { label: '3) Prix final', kind: 'num', stmt: function () { return 'Prix final ' + M('p=a-Q(w^*)') + '.'; }, answer: function (P) { return P.a - P.n * (P.a - P.c) / (2 * (P.n + 1)); },
        hints: function () { return ['Quantité totale ' + M('Q=\\frac{n(a-c)}{2(n+1)}') + '.']; }, steps: function (P) { var k = P.a - P.c, Q = P.n * k / (2 * (P.n + 1)); return [M('Q=\\dfrac{' + P.n + '\\times' + k + '}{2\\times' + (P.n + 1) + '}=' + f(Q)) + '.', M('p=' + P.a + '-' + f(Q) + '=' + f(P.a - Q)) + '.']; },
        interp: function (P) { return ['Pour ' + M('n=1') + ', on retrouve la double marge verticale (' + M('p=\\frac{3a+c}{4}') + ')\u00a0; la concurrence aval fait baisser le prix à mesure que ' + M('n') + ' croît.']; } },
      { label: '4) Profit de l\u2019amont', kind: 'num', stmt: function () { return 'Profit de l\u2019amont ' + M('(w^*-c)Q') + '.'; }, answer: function (P) { return P.n * Math.pow(P.a - P.c, 2) / (4 * (P.n + 1)); },
        hints: function () { return [M('w^*-c=\\frac{a-c}{2}') + '.']; }, steps: function (P) { var k = P.a - P.c; return [M('\\pi_u=\\dfrac{a-c}{2}\\cdot\\dfrac{n(a-c)}{2(n+1)}=' + f(P.n * k * k / (4 * (P.n + 1)))) + '.']; },
        interp: function () { return ['Le profit de l\u2019amont croît avec ' + M('n') + ' et tend vers ' + M('\\frac{(a-c)^2}{4}') + ' (profit d\u2019un monopole intégré)\u00a0: plus l\u2019aval est concurrentiel, plus l\u2019amont capte la rente.']; } },
      { label: '5) Limite', kind: 'num', stmt: function () { return 'Quand ' + M('n\\to\\infty') + ', vers quel prix final tend ' + M('p') + '\u00a0?'; }, answer: function (P) { return (P.a + P.c) / 2; },
        hints: function () { return [M('\\frac{n}{n+1}\\to1') + '.']; }, steps: function (P) { return [M('Q\\to\\dfrac{a-c}{2},\\ p\\to a-\\dfrac{a-c}{2}=\\dfrac{a+c}{2}=' + f((P.a + P.c) / 2)) + '.']; },
        interp: function () { return ['Avec un aval parfaitement concurrentiel, la marge aval disparaît\u00a0: reste seule la marge amont, et le prix final égale le prix de monopole intégré. La double marge verticale s\u2019efface.']; } },
      { label: '6) Interprétation', kind: 'mcq', stmt: function () { return 'Pourquoi la double marge disparaît-elle quand ' + M('n') + ' grandit\u00a0?'; }, choices: function () { return ['Parce que la concurrence aval ramène la marge de l\u2019aval vers zéro, il ne reste que la marge de l\u2019amont', 'Parce que l\u2019amont baisse son prix de gros', 'Parce que la demande devient plus élastique']; }, correct: function () { return 0; },
        steps: function () { return ['La marge aval ' + M('p-w^*=\\frac{a-w^*}{n+1}') + ' tend vers 0.']; },
        interp: function () { return ['Une marge verticale n\u2019existe que si l\u2019aval a du pouvoir de marché. Ici la concurrence aval protège les consommateurs de l\u2019empilement des marges (mais pas de celle de l\u2019amont).']; } }
    ]
  });

})();
