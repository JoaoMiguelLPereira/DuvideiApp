import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const c4LimiteSequencia: Lesson = {
  slug: "calculo-do-limite-de-uma-sequencia",
  title: "Cálculo do Limite de uma Sequência",
  summary: "O que é uma sequência, quando ela converge e as técnicas para calcular o limite.",
  goals: [
    "Decidir se uma sequência converge ou diverge",
    "Calcular limites dividindo pela maior potência, por L'Hôpital e pelo confronto",
    "Usar o teorema das sequências monótonas e limitadas",
  ],
  sections: [
    {
      id: "o-que-e-sequencia",
      title: "O que é uma sequência e para onde ela vai?",
      blocks: [
        {
          type: "text",
          text: r`Uma **sequência** é uma lista infinita e ordenada de números: $a_1, a_2, a_3, \dots, a_n, \dots$. Em outras palavras, é uma função que só aceita números inteiros positivos ($n=1,2,3,\dots$) e devolve um valor $a_n$ para cada posição da fila.`,
        },
        {
          type: "intuition",
          title: "Só importa o rabo infinito da fila",
          text: r`Os dez ou os mil primeiros termos de uma sequência não decidem o seu destino. O que queremos saber é o que acontece bem lá na frente, quando $n$ cresce sem parar ($n\to\infty$): os números se aproximam cada vez mais de um único valor fixo $L$ (**converge**), ou nunca se estabilizam (**diverge**)?`,
        },
        {
          type: "compare",
          title: "Sequência convergente vs. divergente",
          left: {
            label: "Converge (estabiliza em um número L)",
            tone: "good",
            items: [
              r`$a_n = \dfrac{1}{n}$: $1, \tfrac12, \tfrac13, \tfrac14, \dots \to 0$.`,
              r`$a_n = \dfrac{n}{n+1}$: $\tfrac12, \tfrac23, \tfrac34, \dots \to 1$.`,
              r`$a_n = \dfrac{(-1)^n}{n}$: oscila, mas a amplitude encolhe até $0$, então converge para $0$.`,
            ],
          },
          right: {
            label: "Diverge (explode ou oscila sem parar)",
            tone: "bad",
            items: [
              r`$a_n = 2^n$: $2, 4, 8, 16, \dots \to +\infty$ (cresce sem limite).`,
              r`$a_n = (-1)^n$: $-1, 1, -1, 1, \dots$ (não se aproxima de um único número).`,
              r`$a_n = (-1)^n\dfrac{n}{n+1}$: os termos pares vão a $1$ e os ímpares vão a $-1$.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`A sequência $a_n = (-1)^n \dfrac{n}{n+1}$ converge para algum número?`,
          options: [
            {
              label: r`Sim, converge para $1$, porque $\dfrac{n}{n+1}\to 1$`,
              feedback: r`Quase lá na fração, mas você esqueceu o $(-1)^n$: para $n$ par o termo vai para $+1$, e para $n$ ímpar vai para $-1$. Como não existe um único valor limite, ela diverge.`,
            },
            {
              label: r`Não, ela diverge porque oscila entre valores próximos de $1$ e $-1$`,
              correct: true,
              feedback: r`Exato! Para convergir, TODOS os termos (pares e ímpares) precisam se aproximar do mesmo número $L$. Aqui as duas metades da fila apontam para lugares opostos.`,
            },
            {
              label: r`Sim, converge para $0$, porque os sinais se cancelam`,
              feedback: r`Cuidado! Uma sequência é apenas uma lista de valores, não uma soma. Os termos alternam perto de $+1$ e $-1$, nunca chegando perto de $0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "definicao",
      title: "Sequências e convergência",
      blocks: [
        {
          type: "formula",
          title: "Definição formal de limite",
          text: r`$$\lim_{n\to\infty}a_n=L\iff\text{para todo }\varepsilon>0\text{ existe }N\text{ tal que }n>N\Rightarrow|a_n-L|<\varepsilon$$`,
        },
        {
          type: "intuition",
          title: "Traduzindo o ε e o N para o português",
          text: r`Pense em $\varepsilon$ como uma **tolerância de erro** ao redor de $L$ (por exemplo, $0{,}001$). A definição diz: não importa quão estreita seja a faixa $(L-\varepsilon, L+\varepsilon)$ que você desenhar, existe uma posição $N$ na fila a partir da qual **todos** os termos seguintes ficam presos dentro dessa faixa.`,
        },
        {
          type: "text",
          text: r`Na prática, raramente usamos $\varepsilon$ e $N$ para calcular limites. Quando a fórmula de $a_n$ também faz sentido para números reais $x$, olhamos para a função contínua $f(x)$ com $a_n = f(n)$: se $\lim_{x\to\infty} f(x) = L$, então $\lim_{n\to\infty} a_n = L$. Isso libera **L'Hôpital** e todas as técnicas de Cálculo 1!`,
        },
        {
          type: "recipe",
          title: "Roteiro para calcular o limite de uma sequência",
          steps: [
            r`**Quociente de polinômios ou raízes:** divida numerador e denominador pela **maior potência de $n$** que aparece no denominador.`,
            r`**Indeterminação $\frac{\infty}{\infty}$ ou $1^\infty$ com $\ln n$, $e^n$ ou raízes:** passe para a variável real $x$ e aplique L'Hôpital (ou tome $\ln$ antes).`,
            r`**Termo oscilante limitado ($\sen n$, $\cos n$, $(-1)^n$) multiplicado por algo que vai a $0$:** prenda entre duas sequências que vão ao mesmo limite (**Teorema do Confronto**).`,
            r`**Sequência geométrica $r^n$:** olhe apenas para o módulo da razão $|r|$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Dividindo pela maior potência",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{n\to\infty}\frac{4n^2-n}{2n^2+5}$.`,
          understand: r`Tanto em cima quanto embaixo a expressão cresce para $\infty$ (indeterminação $\frac{\infty}{\infty}$). Em quocientes de polinômios, o termo de maior grau domina o comportamento no infinito; dividir tudo por $n^2$ deixa evidente quem sobrevive.`,
          steps: [
            r`**Identifique a maior potência de $n$:** tanto no numerador quanto no denominador, o maior grau é $n^2$.`,
            r`**Divida todos os termos por $n^2$:** $$\frac{4n^2-n}{2n^2+5} = \frac{\dfrac{4n^2}{n^2}-\dfrac{n}{n^2}}{\dfrac{2n^2}{n^2}+\dfrac{5}{n^2}} = \frac{4-\dfrac{1}{n}}{2+\dfrac{5}{n^2}}.$$`,
            r`**Aplique o limite termo a termo:** quando $n\to\infty$, temos $\dfrac{1}{n}\to 0$ e $\dfrac{5}{n^2}\to 0$, logo $$\lim_{n\to\infty}\frac{4-1/n}{2+5/n^2} = \frac{4-0}{2+0} = 2.$$`,
          ],
          answer: r`$2$`,
          takeaway: r`Quando numerador e denominador têm o mesmo grau, o limite é simplesmente a razão entre os coeficientes dos termos de maior grau ($\frac{4}{2}=2$).`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de f(x) = (4x^2 - x)/(2x^2 + 5) se aproximando da assíntota horizontal y = 2 conforme x cresce.",
            caption: "Os valores de a_n = (4n^2 - n)/(2n^2 + 5) acompanham a curva contínua e encostam cada vez mais na reta y = 2.",
            x: [1, 15],
            y: [0, 2.5],
            curves: [
              { f: (x) => (4 * x * x - x) / (2 * x * x + 5), label: "(4x^2 - x)/(2x^2 + 5)", color: 1 },
            ],
            guides: [{ y: 2 }],
          },
        },
        {
          type: "formula",
          title: "Sequência geométrica e três teoremas essenciais",
          text: r`**Sequência geométrica:** $r^n \to 0$ se $|r|<1$; $\;r^n \to 1$ se $r=1$; e **diverge** se $r>1$ ou $r\le -1$.`,
        },
        {
          type: "list",
          items: [
            r`**Teorema do Confronto:** se $b_n\le a_n\le c_n$ para $n$ grande e $\lim b_n=\lim c_n=L$, então $\lim a_n=L$.`,
            r`**Monótona e limitada converge:** toda sequência crescente e limitada superiormente (existe um "teto" $M$ com $a_n \le M$) converge; da mesma forma, toda sequência decrescente e limitada inferiormente converge.`,
          ],
        },
        {
          type: "warning",
          text: r`Não aplique a regra de L'Hôpital diretamente na variável discreta $n$ como se fosse contínua sem justificar passando para $f(x)$, e lembre-se de que L'Hôpital só vale em indeterminações $\frac{0}{0}$ ou $\frac{\infty}{\infty}$!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Usando o Teorema do Confronto",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{n\to\infty}\frac{\sen n}{n}$.`,
          understand: r`Como $\sen n$ fica oscilando entre $-1$ e $1$ quando $n\to\infty$, o limite $\lim \sen n$ não existe — então não dá para aplicar L'Hôpital nem separar o limite. Mas como $\sen n$ é **limitado** e está dividido por $n\to\infty$, podemos espremer a fração pelo Confronto.`,
          steps: [
            r`**Limite o numerador:** para todo número $n$, o seno está preso entre $-1$ e $1$: $$-1 \le \sen n \le 1.$$`,
            r`**Divida a desigualdade por $n$:** como $n \ge 1$ é positivo, os sinais das desigualdades não invertem: $$-\frac{1}{n} \le \frac{\sen n}{n} \le \frac{1}{n}.$$`,
            r`**Calcule os limites das pontas:** sabemos que $\lim_{n\to\infty}\left(-\dfrac{1}{n}\right)=0$ e $\lim_{n\to\infty}\dfrac{1}{n}=0$. Pelo Teorema do Confronto, o termo do meio é obrigado a ir para $0$ também.`,
          ],
          answer: r`$0$`,
          pitfalls: [
            r`Tentar usar L'Hôpital em $\frac{\sen n}{n}$: como $\sen n$ não vai para $0$ nem para $\infty$, não há indeterminação $\frac{0}{0}$ ou $\frac{\infty}{\infty}$!`,
          ],
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Sequência definida por recorrência",
          open: false,
          statement: r`Considere $a_1=\sqrt{2}$ e $a_{n+1}=\sqrt{2+a_n}$ para $n\ge 1$. Sabendo que essa sequência é crescente e limitada superiormente por $2$, calcule $\lim_{n\to\infty} a_n$.`,
          understand: r`Pelo teorema das sequências monótonas e limitadas, o limite $L = \lim_{n\to\infty} a_n$ **existe**. Como $a_{n+1}$ é a mesma sequência deslocada de uma posição, temos também $\lim_{n\to\infty} a_{n+1} = L$.`,
          steps: [
            r`**Aplique o limite dos dois lados da recorrência:** $$\lim_{n\to\infty} a_{n+1} = \lim_{n\to\infty}\sqrt{2+a_n} \implies L = \sqrt{2+L}.$$`,
            r`**Resolva a equação em $L$:** elevando os dois lados ao quadrado, obtemos $$L^2 = 2+L \implies L^2 - L - 2 = 0 \implies (L-2)(L+1)=0.$$`,
            r`**Escolha a raiz válida:** as soluções são $L=2$ ou $L=-1$. Como todos os termos $a_n$ são positivos, o limite não pode ser negativo, logo $L=2$.`,
          ],
          answer: r`$2$`,
          takeaway: r`Em recorrências, primeiro garanta que o limite $L$ existe (monótona + limitada); só depois troque $a_{n+1}$ e $a_n$ por $L$.`,
        },
      ],
    },
    {
      id: "limites-notaveis",
      title: "Limites notáveis",
      blocks: [
        {
          type: "text",
          text: r`Alguns limites reaparecem tanto em Cálculo 4 (especialmente nos testes de séries) que vale reconhecê-los de imediato e entender **por que** eles valem.`,
        },
        {
          type: "formula",
          title: "Limites que aparecem sempre",
          text: r`$$\lim_{n\to\infty}\left(1+\frac{x}{n}\right)^n=e^x,\qquad\lim_{n\to\infty}\sqrt[n]{n}=1,\qquad\lim_{n\to\infty}\frac{\ln n}{n}=0,\qquad\lim_{n\to\infty}\frac{n^k}{b^n}=0\ (b>1),\qquad\lim_{n\to\infty}\frac{b^n}{n!}=0$$`,
        },
        {
          type: "intuition",
          title: "A corrida do crescimento (hierarquia)",
          text: r`Pense numa corrida quando $n\to\infty$: $$\ln n \ll n^k \ll b^n \ll n! \ll n^n\qquad(k>0,\ b>1)$$ O logaritmo $\ln n$ cresce absurdamente devagar; qualquer potência $n^k$ ganha dele, mas perde de qualquer exponencial $b^n$. Por sua vez, $n!$ multiplica por números cada vez maiores ($n$), então atropela $b^n$ (que só multiplica por uma constante $b$). Em um quociente, **quem cresce mais rápido manda no resultado**.`,
        },
        {
          type: "warning",
          text: r`Não caia na armadilha de achar que $\left(1+\dfrac{x}{n}\right)^n \to 1^n = 1$! Quando $n\to\infty$, a base vai a $1$ **ao mesmo tempo** em que o expoente vai a $\infty$: isso é uma indeterminação $1^\infty$, cujo resultado depende da velocidade de cada parte e vale $e^x$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Usando a hierarquia de crescimento",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{n\to\infty}\frac{n^5 + 3^n}{2^n + n!}$.`,
          understand: r`Temos uma soma de potências, exponenciais e fatorial. Na hierarquia $\ln n \ll n^k \ll b^n \ll n!$, o termo mais rápido de todos é $n!$. Se dividirmos em cima e embaixo por $n!$, todos os outros termos serão esmagados para $0$.`,
          steps: [
            r`**Divida numerador e denominador pelo termo dominante $n!$:** $$\frac{n^5 + 3^n}{2^n + n!} = \frac{\dfrac{n^5}{n!} + \dfrac{3^n}{n!}}{\dfrac{2^n}{n!} + 1}.$$`,
            r`**Aplique os limites notáveis:** como o fatorial vence qualquer potência e qualquer exponencial, temos $\dfrac{n^5}{n!}\to 0$, $\dfrac{3^n}{n!}\to 0$ e $\dfrac{2^n}{n!}\to 0$.`,
            r`**Substitua os limites:** $$\lim_{n\to\infty}\frac{0+0}{0+1} = 0.$$`,
          ],
          answer: r`$0$`,
          takeaway: r`Num quociente com termos misturados, divida tudo pelo "campeão" da hierarquia que aparece na expressão.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o valor de $\displaystyle\lim_{n\to\infty}\left(1+\frac{3}{n}\right)^n$?`,
          options: [
            {
              label: r`$1$`,
              feedback: r`Cuidado com a indeterminação $1^\infty$! A base tende a $1$, mas o expoente $n\to\infty$ amplifica a diferença $\frac{3}{n}$. Use o limite notável $\left(1+\frac{x}{n}\right)^n \to e^x$.`,
            },
            {
              label: r`$e^3$`,
              correct: true,
              feedback: r`Perfeito! Comparando diretamente com $\lim\left(1+\frac{x}{n}\right)^n = e^x$, temos $x=3$, logo o limite vale $e^3$.`,
            },
            {
              label: r`$+\infty$`,
              feedback: r`A base está maior que $1$, mas ela encolhe rumo a $1$ rápido o bastante para que o resultado estabilize em um número finito: $e^3$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calcule $\lim\dfrac{n}{n+1}$.`, r`Divida por $n$.`, [r`$\dfrac{1}{1+1/n}\to1$.`], r`$1$`),
      ex(r`Calcule $\lim\dfrac{3n^2+1}{n^2-2}$.`, r`Divida por $n^2$.`, [r`$\dfrac{3+1/n^2}{1-2/n^2}\to3$.`], r`$3$`),
      ex(r`Calcule $\lim\left(\tfrac12\right)^n$.`, r`Geométrica com $|r|<1$.`, [r`$r=\tfrac12$.`], r`$0$`),
      ex(r`A sequência $a_n=(-1)^n$ converge?`, r`Olhe os termos pares e ímpares.`, [r`Alterna entre $1$ e $-1$ sem se aproximar de um valor.`], r`Diverge (oscila)`),
      ex(r`Calcule $\lim\dfrac{5}{\sqrt n}$.`, r`O denominador cresce sem limite.`, [r`$\sqrt n\to\infty$.`], r`$0$`),
    ],
    [
      ex(r`Calcule $\lim\dfrac{2n^3-n}{5n^3+4n^2}$.`, r`Maior potência: $n^3$.`, [r`$\dfrac{2-1/n^2}{5+4/n}$.`], r`$\dfrac25$`),
      ex(r`Calcule $\lim\dfrac{\ln n}{n}$.`, r`L'Hôpital em $f(x)=\frac{\ln x}{x}$.`, [r`$\dfrac{1/x}{1}\to0$.`], r`$0$`),
      ex(r`Calcule $\lim\dfrac{\sen n}{n}$.`, r`Confronto com $\pm\frac1n$.`, [r`$|\sen n|\le1$.`], r`$0$`),
      ex(r`Calcule $\lim\left(1+\dfrac1n\right)^n$.`, r`Limite notável.`, [r`É a definição de $e$.`], r`$e$`),
      ex(r`Calcule $\lim\left(\sqrt{n^2+n}-n\right)$.`, r`Multiplique pelo conjugado.`, [r`$\dfrac{n}{\sqrt{n^2+n}+n}=\dfrac{1}{\sqrt{1+1/n}+1}$.`], r`$\dfrac12$`),
    ],
    [
      ex(r`Calcule $\lim\sqrt[n]{n}$.`, r`Escreva como $e^{\ln n/n}$.`, [r`$\dfrac{\ln n}{n}\to0$, então $e^0=1$.`], r`$1$`),
      ex(r`Calcule $\lim\left(1+\dfrac3n\right)^n$.`, r`$\left(1+\frac xn\right)^n\to e^x$.`, [r`$x=3$.`], r`$e^3$`),
      ex(r`Calcule $\lim\dfrac{n^2}{2^n}$.`, r`Exponencial ganha de potência.`, [r`L'Hôpital duas vezes em $\frac{x^2}{2^x}$: $\frac{2}{2^x(\ln2)^2}\to0$.`], r`$0$`),
      ex(r`A sequência $a_n=(-1)^n\dfrac{n}{n+1}$ converge?`, r`Para onde vão os pares e os ímpares?`, [r`Pares $\to1$, ímpares $\to-1$.`], r`Diverge`),
      ex(r`Calcule $\lim\dfrac{3^n+2^n}{4^n}$.`, r`Separe em duas geométricas.`, [r`$\left(\tfrac34\right)^n+\left(\tfrac12\right)^n\to0$.`], r`$0$`),
    ],
    [
      ex(r`Calcule $\lim\dfrac{n!}{n^n}$.`, r`Escreva como produto de frações.`, [r`$\dfrac{n!}{n^n}=\dfrac1n\cdot\dfrac2n\cdots\dfrac nn\le\dfrac1n$.`, r`Confronto entre $0$ e $\frac1n$.`], r`$0$`),
      ex(r`$a_1=\sqrt2$ e $a_{n+1}=\sqrt{2+a_n}$. Calcule o limite.`, r`É crescente e limitada por $2$; no limite, $L=\sqrt{2+L}$.`, [r`$L^2=2+L$, logo $L^2-L-2=0$: $L=2$ ou $L=-1$.`, r`Os termos são positivos.`], r`$2$`),
      ex(r`Calcule $\lim n\,\sen\!\left(\dfrac1n\right)$.`, r`Troque $x=\frac1n$.`, [r`$\dfrac{\sen x}{x}\to1$ quando $x\to0$.`], r`$1$`),
      ex(r`Calcule $\lim\sqrt[n]{2^n+5^n}$.`, r`Coloque $5^n$ em evidência.`, [r`$5\sqrt[n]{1+(2/5)^n}$ e a raiz vai a $1$.`], r`$5$`),
      ex(r`Calcule $\lim\left(1-\dfrac{1}{n^2}\right)^n$.`, r`Tome o logaritmo.`, [r`$n\ln\left(1-\tfrac1{n^2}\right)\approx n\cdot\left(-\tfrac1{n^2}\right)=-\tfrac1n\to0$.`, r`$e^0=1$.`], r`$1$`),
    ],
  ],
  moreTopics: [],
};

export const c4IntroSeries: Lesson = {
  slug: "introducao-as-series",
  title: "Introdução às Séries",
  summary: "Somas parciais, série geométrica, séries telescópicas e o teste do termo geral.",
  goals: [
    "Entender uma série como limite das somas parciais",
    "Somar séries geométricas e telescópicas",
    "Usar o teste do termo geral para mostrar divergência",
  ],
  sections: [
    {
      id: "por-que-series",
      title: "Como uma soma infinita pode dar um número finito?",
      blocks: [
        {
          type: "text",
          text: r`Na aula anterior, olhamos para listas de números $a_1, a_2, a_3, \dots$ Agora vamos **somar** todos esses infinitos termos: $\sum_{n=1}^{\infty} a_n = a_1 + a_2 + a_3 + \cdots$. Isso é uma **série**.`,
        },
        {
          type: "intuition",
          title: "Caminhando metade do que falta até a parede",
          text: r`Imagine que você está a $1$ metro de uma parede. No passo 1, anda $\tfrac12$ m; no passo 2, anda $\tfrac14$ m; no passo 3, $\tfrac18$ m, sempre metade do que ainda falta. Você dá **infinitos** passos positivos, mas a soma total $\tfrac12 + \tfrac14 + \tfrac18 + \cdots$ nunca passa de $1$ metro — ela se aproxima exatamente de $1$!`,
        },
        {
          type: "compare",
          title: "Não confunda o termo a_n com a soma S_N",
          left: {
            label: "Termo geral a_n (o passo atual)",
            tone: "neutral",
            items: [
              r`É apenas o $n$-ésimo número da lista.`,
              r`No exemplo da parede: $a_1=\tfrac12$, $a_2=\tfrac14$, $a_3=\tfrac18$.`,
            ],
          },
          right: {
            label: "Soma parcial S_N (o total acumulado)",
            tone: "good",
            items: [
              r`É a soma dos $N$ primeiros termos: $S_N = a_1 + a_2 + \cdots + a_N$.`,
              r`No exemplo da parede: $S_1=\tfrac12$, $S_2=\tfrac34$, $S_3=\tfrac78 \to 1$.`,
            ],
          },
        },
      ],
    },
    {
      id: "somas-parciais",
      title: "Séries e somas parciais",
      blocks: [
        {
          type: "formula",
          title: "Definição de convergência de uma série",
          text: r`Seja $S_N = \displaystyle\sum_{n=1}^{N} a_n$ a **$N$-ésima soma parcial**. Dizemos que a série converge para $S$ quando $$\sum_{n=1}^{\infty}a_n = \lim_{N\to\infty} S_N = S.$$ Se esse limite não existe (ou vai a $\pm\infty$), a série **diverge**.`,
        },
        {
          type: "text",
          text: r`Em quase toda série, é impossível achar uma fórmula fechada simples para $S_N$. Existem, porém, **dois tipos especiais** em que conseguimos calcular a soma exata diretamente: a **série geométrica** e a **série telescópica**.`,
        },
        {
          type: "formula",
          title: "Série geométrica",
          text: r`$$\sum_{n=0}^{\infty}ar^n = a + ar + ar^2 + \cdots = \frac{a}{1-r}\quad\text{se }|r|<1;\qquad\text{diverge se }|r|\ge 1$$ Aqui $a$ ($a\ne 0$) é o **primeiro termo** da soma e $r$ é a **razão** (o fator que multiplica de um termo para o próximo).`,
        },
        {
          type: "warning",
          text: r`Cuidado com o índice inicial! A fórmula $\dfrac{a}{1-r}$ exige que $a$ seja o **primeiro termo que de fato aparece na soma**, não um coeficiente solto. Se a série começar em $n=1$ ou $n=2$, escreva os dois primeiros termos na mão antes de aplicar a fórmula.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Somando séries geométricas",
          open: true,
          statement: r`Calcule a soma $\displaystyle\sum_{n=1}^{\infty}\frac{2^n+3^n}{6^n}$.`,
          understand: r`Uma soma no numerador pode ser quebrada em duas frações separadas. Fazendo isso, cada fração vira uma série geométrica simples — e como ambas convergem, podemos somar os dois resultados.`,
          steps: [
            r`**Separe a fração em duas potências:** $$\frac{2^n+3^n}{6^n} = \frac{2^n}{6^n} + \frac{3^n}{6^n} = \left(\frac{1}{3}\right)^n + \left(\frac{1}{2}\right)^n.$$`,
            r`**Calcule a primeira série $\sum_{n=1}^{\infty}\left(\frac13\right)^n$:** como começa em $n=1$, o primeiro termo é $a=\tfrac13$ e a razão é $r=\tfrac13$. Como $|r|=\tfrac13<1$, ela converge para $$\frac{1/3}{1 - 1/3} = \frac{1/3}{2/3} = \frac{1}{2}.$$`,
            r`**Calcule a segunda série $\sum_{n=1}^{\infty}\left(\frac12\right)^n$:** o primeiro termo é $a=\tfrac12$ e a razão é $r=\tfrac12$ ($|r|<1$). Logo converge para $$\frac{1/2}{1 - 1/2} = 1.$$`,
            r`**Some os resultados** pela linearidade: $\dfrac{1}{2} + 1 = \dfrac{3}{2}$.`,
          ],
          answer: r`$\dfrac{3}{2}$`,
          pitfalls: [
            r`Colocar $a=1$ no numerador de $\frac{a}{1-r}$ esquecendo que a soma começa em $n=1$ (o que daria $\frac{1}{1-1/3}=\frac32$ só para a primeira parte!).`,
          ],
        },
        {
          type: "formula",
          title: "Série telescópica",
          text: r`$$S_N = \sum_{n=1}^{N}(b_n-b_{n+1}) = b_1 - b_{N+1} \quad\Longrightarrow\quad \sum_{n=1}^{\infty}(b_n-b_{n+1}) = b_1 - \lim_{N\to\infty} b_{N+1}$$`,
        },
        {
          type: "intuition",
          title: "Por que o nome telescópica?",
          text: r`Como aquelas lunetas antigas que dobram os tubos uns dentro dos outros até sobrar só a ponta e a base, na soma parcial $S_N$ os termos intermediários vão se cancelando aos pares ($-\tfrac12 + \tfrac12$, $-\tfrac13 + \tfrac13$, $\dots$), deixando apenas o primeiro termo e o último.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Frações parciais + série telescópica",
          open: true,
          statement: r`Determine se $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n(n+1)}$ converge e, em caso afirmativo, calcule sua soma.`,
          understand: r`Não é uma série geométrica (porque a razão muda com $n$). Mas o denominador está fatorado como $n(n+1)$, o que pede **frações parciais** para transformar o termo geral em uma diferença $b_n - b_{n+1}$.`,
          steps: [
            r`**Decomponha em frações parciais:** procurando $A, B$ tais que $\dfrac{1}{n(n+1)} = \dfrac{A}{n} + \dfrac{B}{n+1}$, temos $1 = A(n+1)+Bn$. Com $n=0$ sai $A=1$; com $n=-1$ sai $B=-1$. Portanto: $$\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}.$$`,
            r`**Escreva a soma parcial $S_N$ até $N$** (nunca cancele direto com $\infty$!): $$S_N = \left(1-\frac{1}{2}\right) + \left(\frac{1}{2}-\frac{1}{3}\right) + \left(\frac{1}{3}-\frac{1}{4}\right) + \cdots + \left(\frac{1}{N}-\frac{1}{N+1}\right).$$`,
            r`**Cancele os termos vizinhos:** todos do meio somem, sobrando apenas o primeiro e o último: $$S_N = 1 - \frac{1}{N+1}.$$`,
            r`**Tome o limite com $N\to\infty$:** como $\dfrac{1}{N+1}\to 0$, temos $\lim_{N\to\infty} S_N = 1 - 0 = 1$.`,
          ],
          answer: r`Converge e sua soma é $1$`,
          takeaway: r`Em séries telescópicas, **sempre** monte $S_N$ com $N$ finito primeiro para ver exatamente quais termos sobram antes de fazer $N\to\infty$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a soma da série geométrica $\displaystyle\sum_{n=2}^{\infty}\left(\frac{1}{2}\right)^n$?`,
          options: [
            {
              label: r`$2$`,
              feedback: r`Atenção ao índice inicial! $2 = \frac{1}{1-1/2}$ seria a soma começando em $n=0$. Aqui a soma começa em $n=2$, então faltam os termos $n=0$ ($1$) e $n=1$ ($\tfrac12$).`,
            },
            {
              label: r`$1$`,
              feedback: r`$1$ seria a soma começando em $n=1$ (com primeiro termo $\tfrac12$). Como começa em $n=2$, o primeiro termo é $\left(\tfrac12\right)^2 = \tfrac14$.`,
            },
            {
              label: r`$\dfrac{1}{2}$`,
              correct: true,
              feedback: r`Isso mesmo! O primeiro termo é $a = \left(\tfrac12\right)^2 = \tfrac14$ e a razão é $r=\tfrac12$, logo a soma vale $\dfrac{1/4}{1-1/2} = \dfrac{1}{2}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "termo-geral",
      title: "Teste do termo geral",
      blocks: [
        {
          type: "text",
          text: r`Quando não sabemos somar a série explicitamente, precisamos de testes para decidir se ela converge ou diverge. O primeiro filtro — rápido e obrigatório antes de qualquer outro teste — é olhar para o limite do termo geral $a_n$.`,
        },
        {
          type: "intuition",
          title: "Por que os termos precisam ir a zero?",
          text: r`Se você continua somando parcelas que não encolhem para zero (por exemplo, sempre por volta de $0{,}5$, ou alternando $+1$ e $-1$), o total acumulado nunca consegue estabilizar em um valor fixo.`,
        },
        {
          type: "formula",
          title: "Teste do termo geral (ou da divergência)",
          text: r`$$\text{Se }\lim_{n\to\infty} a_n \ne 0\text{ (ou se o limite não existe), então }\sum_{n=1}^{\infty}a_n\text{ diverge.}$$`,
        },
        {
          type: "compare",
          title: "O que o teste do termo geral responde vs. o que NÃO responde",
          left: {
            label: "Quando lim a_n != 0 (ou não existe)",
            tone: "good",
            items: [
              r`**Resposta definitiva:** a série **diverge** com 100% de certeza.`,
              r`Ex.: $\sum \dfrac{n}{n+1}$ diverge porque $\dfrac{n}{n+1}\to 1 \ne 0$.`,
              r`Ex.: $\sum \cos(1/n)$ diverge porque $\cos(1/n)\to \cos 0 = 1 \ne 0$.`,
            ],
          },
          right: {
            label: "Quando lim a_n = 0 (armadilha clássica!)",
            tone: "bad",
            items: [
              r`**Inconclusivo!** $a_n\to 0$ **NÃO** garante que a série converge.`,
              r`Ex.: $\sum \dfrac{1}{n}$ (série harmônica) tem $\dfrac{1}{n}\to 0$, mas **diverge**!`,
              r`Ex.: $\sum \dfrac{1}{n^2}$ também tem $\dfrac{1}{n^2}\to 0$, e **converge**.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Nunca escreva na prova *"converge pelo teste do termo geral porque $a_n\to 0$"*. Esse teste só prova **divergência**! Se $a_n\to 0$, você apenas sabe que o teste foi inconclusivo e precisa avançar para os critérios das próximas aulas.`,
        },
        {
          type: "list",
          items: [
            r`**Linearidade:** se $\sum a_n=A$ e $\sum b_n=B$ (ambas convergem), então $\sum(\alpha a_n+\beta b_n)=\alpha A+\beta B$.`,
            r`**Início finito não muda convergência:** tirar ou acrescentar um número finito de termos no começo nunca altera se a série converge ou diverge (só altera o valor final da soma).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Aplicando o teste do termo geral",
          open: true,
          statement: r`Analise a convergência de $\displaystyle\sum_{n=1}^{\infty}\frac{n^2}{3n^2+1}$ e de $\displaystyle\sum_{n=1}^{\infty}\ln\left(\frac{n}{n+1}\right)$.`,
          understand: r`Antes de pensar em critérios sofisticados, calculamos $\lim a_n$ na primeira série e verificamos a estrutura da segunda.`,
          steps: [
            r`**Primeira série:** calculamos o limite do termo geral dividindo por $n^2$: $$\lim_{n\to\infty}\frac{n^2}{3n^2+1} = \lim_{n\to\infty}\frac{1}{3+1/n^2} = \frac{1}{3} \ne 0.$$ Como o termo geral não tende a $0$, a série **diverge** pelo teste do termo geral.`,
            r`**Segunda série:** primeiro olhamos $\lim_{n\to\infty}\ln\left(\frac{n}{n+1}\right) = \ln(1) = 0$. Aqui o teste do termo geral é **inconclusivo**!`,
            r`**Como resolver a segunda:** usando $\ln\left(\frac{n}{n+1}\right) = \ln n - \ln(n+1)$, vemos que ela é uma **série telescópica**: $$S_N = (\ln 1 - \ln 2) + (\ln 2 - \ln 3) + \cdots + (\ln N - \ln(N+1)) = -\ln(N+1).$$ Como $-\ln(N+1)\to -\infty$, a segunda série também **diverge**!`,
          ],
          answer: r`Ambas divergem (a primeira pelo teste do termo geral; a segunda por ser telescópica com $S_N\to-\infty$)`,
        },
        {
          type: "checkpoint",
          question: r`Se $\lim_{n\to\infty} a_n = 0$, o que podemos concluir sobre $\sum_{n=1}^{\infty} a_n$?`,
          options: [
            {
              label: r`Nada ainda: a série pode tanto convergir quanto divergir`,
              correct: true,
              feedback: r`Exato! $a_n\to 0$ é condição necessária, mas não suficiente. Tanto $\sum\frac{1}{n}$ (diverge) quanto $\sum\frac{1}{n^2}$ (converge) têm $a_n\to 0$.`,
            },
            {
              label: r`Que a série converge, pois os termos ficam desprezíveis`,
              feedback: r`Essa é a armadilha mais comum de séries! Na série harmônica $\sum\frac1n$, os termos ficam minúsculos, mas mesmo assim acumulam até $+\infty$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calcule $\sum_{n=0}^{\infty}\left(\tfrac12\right)^n$.`, r`Geométrica com $a=1$, $r=\frac12$.`, [r`$\dfrac{1}{1-1/2}$.`], r`$2$`),
      ex(r`Calcule $\sum_{n=1}^{\infty}\left(\tfrac13\right)^n$.`, r`Primeiro termo $\frac13$.`, [r`$\dfrac{1/3}{1-1/3}$.`], r`$\dfrac12$`),
      ex(r`A série $\sum\dfrac{n}{n+1}$ converge?`, r`Termo geral.`, [r`$\dfrac{n}{n+1}\to1\ne0$.`], r`Diverge`),
      ex(r`Calcule a soma parcial $S_3$ de $\sum\frac1n$.`, r`Some os três primeiros.`, [r`$1+\tfrac12+\tfrac13$.`], r`$\dfrac{11}{6}$`),
      ex(r`A série $\sum2^n$ converge?`, r`Razão $2$.`, [r`$|r|\ge1$.`], r`Diverge`),
    ],
    [
      ex(r`Calcule $\sum_{n=1}^{\infty}\dfrac{1}{n(n+1)}$.`, r`Telescópica.`, [r`$S_N=1-\frac{1}{N+1}$.`], r`$1$`),
      ex(r`Calcule $\sum_{n=0}^{\infty}3\left(-\tfrac23\right)^n$.`, r`$a=3$, $r=-\frac23$.`, [r`$\dfrac{3}{1+2/3}$.`], r`$\dfrac95$`),
      ex(r`Escreva $0{,}777\ldots$ como fração usando uma série.`, r`$\frac{7}{10}+\frac{7}{100}+\cdots$.`, [r`$\dfrac{7/10}{1-1/10}$.`], r`$\dfrac79$`),
      ex(r`Calcule $\sum_{n=1}^{\infty}\dfrac{2^n+3^n}{6^n}$.`, r`Separe em duas geométricas.`, [r`$\sum\left(\tfrac13\right)^n+\sum\left(\tfrac12\right)^n=\tfrac12+1$.`], r`$\dfrac32$`),
      ex(r`A série $\sum\cos\left(\dfrac1n\right)$ converge?`, r`Termo geral.`, [r`$\cos(1/n)\to1$.`], r`Diverge`),
    ],
    [
      ex(r`Calcule $\sum_{n=1}^{\infty}\dfrac{1}{n^2+3n+2}$.`, r`$n^2+3n+2=(n+1)(n+2)$.`, [r`$\dfrac{1}{n+1}-\dfrac{1}{n+2}$: telescópica.`, r`$S_N=\tfrac12-\tfrac1{N+2}$.`], r`$\dfrac12$`),
      ex(r`Calcule $\sum_{n=2}^{\infty}\left(\tfrac12\right)^n$.`, r`Primeiro termo é $\frac14$.`, [r`$\dfrac{1/4}{1-1/2}$.`], r`$\dfrac12$`),
      ex(r`Para quais $x$ a série $\sum_{n=0}^\infty x^n$ converge, e qual a soma?`, r`Geométrica de razão $x$.`, [r`Converge se $|x|<1$.`], r`$|x|<1$, soma $\dfrac{1}{1-x}$`),
      ex(r`A série $\sum_{n=1}^{\infty}\ln\dfrac{n}{n+1}$ converge?`, r`$\ln n-\ln(n+1)$: telescópica.`, [r`$S_N=\ln1-\ln(N+1)=-\ln(N+1)\to-\infty$.`], r`Diverge`),
      ex(r`Calcule $\sum_{n=1}^{\infty}\dfrac{4}{(2n-1)(2n+1)}$.`, r`$\frac{4}{(2n-1)(2n+1)}=\frac{2}{2n-1}-\frac{2}{2n+1}$.`, [r`Telescópica: $S_N=2-\frac{2}{2N+1}$.`], r`$2$`),
    ],
    [
      ex(r`Uma bola cai de $10$ m e cada quique a leva a $\frac34$ da altura anterior. Qual a distância total percorrida?`, r`Desce $10$, depois sobe e desce cada altura.`, [r`$10+2\left(7{,}5+5{,}625+\cdots\right)=10+2\cdot\dfrac{7{,}5}{1-3/4}$.`], r`$70$ m`),
      ex(r`Calcule $\sum_{n=1}^{\infty}\dfrac{n}{2^n}$.`, r`Compare $S$ com $\frac S2$.`, [r`$S-\frac S2=\frac12+\frac14+\frac18+\cdots=1$.`], r`$2$`),
      ex(r`Mostre que a série harmônica $\sum\frac1n$ diverge agrupando termos.`, r`$\frac13+\frac14>\frac12$, $\frac15+\cdots+\frac18>\frac12$...`, [r`Cada bloco até $2^k$ soma mais que $\frac12$; são infinitos blocos.`], r`Diverge (as somas parciais crescem sem limite)`),
      ex(r`A série $\sum\left(\sqrt{n+1}-\sqrt n\right)$ converge?`, r`Telescópica.`, [r`$S_N=\sqrt{N+1}-1\to\infty$.`], r`Diverge`),
      ex(r`Se $\sum a_n=5$ e $\sum b_n=3$, quanto vale $\sum(2a_n-b_n)$?`, r`Linearidade.`, [r`$2\cdot5-3$.`], r`$7$`),
    ],
  ],
  moreTopics: [],
};

export const c4Criterios1: Lesson = {
  slug: "criterios-para-convergencia-de-series-parte-1",
  title: "Critérios para Convergência de Séries - Parte I",
  summary: "Teste da integral, p-séries, comparação direta e comparação no limite, para séries de termos positivos.",
  goals: [
    "Usar o teste da integral e as p-séries",
    "Comparar uma série com outra conhecida",
    "Escolher a série certa para a comparação no limite",
  ],
  sections: [
    {
      id: "termos-positivos",
      title: "A lógica dos critérios para termos positivos",
      blocks: [
        {
          type: "text",
          text: r`Quando $a_n\to 0$ e a série não é geométrica nem telescópica, quase nunca conseguimos calcular sua soma exata. Mas se todos os termos forem positivos ($a_n > 0$), responder **se ela converge ou diverge** fica muito mais fácil.`,
        },
        {
          type: "intuition",
          title: "Subindo uma escada sem nunca dar passo para trás",
          text: r`Quando $a_n > 0$, cada novo termo aumenta a soma parcial ($S_1 < S_2 < S_3 < \cdots$). Como a soma só sobe e não pode oscilar, só há dois destinos possíveis: ou ela fica presa abaixo de algum teto finito (**converge**), ou cresce para sempre (**diverge para $+\infty$**).`,
        },
      ],
    },
    {
      id: "integral",
      title: "Teste da integral e p-séries",
      blocks: [
        {
          type: "text",
          text: r`A primeira grande ideia é comparar a soma discreta $\sum a_n$ com uma **integral imprópria** $\int_1^\infty f(x)\,dx$. Se desenharmos retângulos de base $1$ e altura $a_n = f(n)$ ao longo da curva $y=f(x)$, a soma dos retângulos e a área sob a curva acompanham uma à outra até o infinito.`,
        },
        {
          type: "formula",
          title: "Teste da integral",
          text: r`Se $f(x)$ é **contínua, positiva e decrescente** para $x\ge 1$ (ou a partir de algum $x\ge k$) e $a_n=f(n)$, então: $$\sum_{n=1}^{\infty}a_n\text{ converge}\iff\int_1^{\infty}f(x)\,dx\text{ converge}$$`,
        },
        {
          type: "text",
          text: r`Aplicando o teste da integral em $f(x)=\dfrac{1}{x^p}$, obtemos a família de séries mais usada como régua de comparação em toda a matéria:`,
        },
        {
          type: "formula",
          title: "p-série (nosso padrão nº 1)",
          text: r`$$\sum_{n=1}^{\infty}\frac{1}{n^p}\ \text{converge se }p>1\quad\text{e}\quad\text{diverge se }p\le 1$$ Para $p=1$, temos a **série harmônica** $\sum\dfrac{1}{n}$, que é exatamente a fronteira onde a série diverge ($\int_1^\infty\frac{dx}{x}=\ln x\big|_1^\infty=\infty$).`,
        },
        {
          type: "plot",
          plot: {
            alt: "Comparação entre y = 1/x (área infinita, diverge) e y = 1/x^2 (área finita, converge).",
            caption: "A fronteira das p-séries: 1/x^2 cai rápido o suficiente para ter área finita a partir de x = 1; já 1/x cai devagar demais.",
            x: [1, 5],
            y: [0, 1.1],
            curves: [
              { f: (x) => 1 / x, label: "1/x (p = 1, diverge)", color: 2, dashed: true },
              { f: (x) => 1 / (x * x), label: "1/x^2 (p = 2, converge)", color: 1 },
            ],
            area: {
              top: (x) => 1 / (x * x),
              bottom: () => 0,
              from: 1,
              to: 5,
            },
          },
        },
        {
          type: "formula",
          title: "Estimativa do resto (erro ao truncar em S_N)",
          text: r`Se você aproximar uma série convergente pela soma dos $N$ primeiros termos $S_N$, o erro $R_N = S - S_N$ (tudo o que ficou de fora depois de $N$) satisfaz: $$0 \le S - S_N \le \int_N^{\infty} f(x)\,dx.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Aplicando o teste da integral",
          open: true,
          statement: r`Determine se a série $\displaystyle\sum_{n=2}^{\infty}\frac{1}{n\ln n}$ converge ou diverge.`,
          understand: r`Não é uma $p$-série pura por causa do $\ln n$, mas $f(x)=\dfrac{1}{x\ln x}$ é fácil de integrar por substituição ($u=\ln x$). Só precisamos conferir as três hipóteses antes de integrar.`,
          steps: [
            r`**Verifique as hipóteses em $[2,\infty)$:** para $x\ge 2$, tanto $x$ quanto $\ln x$ são positivos, contínuos e crescentes. Logo o produto $x\ln x$ cresce e $f(x)=\dfrac{1}{x\ln x}$ é **contínua, positiva e decrescente**.`,
            r`**Monte a integral imprópria como limite:** $$\int_2^\infty\frac{dx}{x\ln x} = \lim_{b\to\infty}\int_2^b \frac{1}{\ln x}\cdot\frac{dx}{x}.$$`,
            r`**Integre com substituição $u=\ln x$** ($du = \frac{dx}{x}$): $$\int_2^b \frac{du}{u} = \Big[\ln(\ln x)\Big]_2^b = \ln(\ln b) - \ln(\ln 2).$$`,
            r`**Faça $b\to\infty$:** como $\ln b\to\infty$, temos $\ln(\ln b)\to\infty$. A integral diverge, logo a série também **diverge**.`,
          ],
          answer: r`Diverge`,
          pitfalls: [
            r`Achar que o valor da integral é igual ao valor da soma da série! O teste da integral só diz se **converge ou diverge** — a integral e a série não têm o mesmo valor numérico.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual das séries abaixo **converge**?`,
          options: [
            {
              label: r`$\displaystyle\sum_{n=1}^{\infty}\frac{1}{\sqrt{n}}$`,
              feedback: r`Reescreva como potência: $\frac{1}{\sqrt{n}} = \frac{1}{n^{1/2}}$. Aqui $p = \frac12 \le 1$, logo é uma $p$-série divergente.`,
            },
            {
              label: r`$\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^{1{,}01}}$`,
              correct: true,
              feedback: r`Correto! É uma $p$-série com $p = 1{,}01 > 1$. Mesmo passando de $1$ por bem pouco, já é suficiente para convergir.`,
            },
            {
              label: r`$\displaystyle\sum_{n=1}^{\infty}\frac{1}{n}$`,
              feedback: r`Essa é a série harmônica ($p=1$), o caso clássico de fronteira que **diverge** mesmo com os termos indo a zero.`,
            },
          ],
        },
      ],
    },
    {
      id: "comparacao",
      title: "Comparação",
      blocks: [
        {
          type: "text",
          text: r`Na maioria das questões de prova, o termo geral é uma fração feia que você **não** quer integrar (como $\frac{n+1}{n^3+2}$). Em vez disso, comparamos a série com uma $p$-série ou geométrica parecida.`,
        },
        {
          type: "formula",
          title: "Teste da comparação direta",
          text: r`Suponha $0\le a_n\le b_n$ para todo $n$ grande:
- Se a maior $\sum b_n$ **converge**, então a menor $\sum a_n$ **converge** (teto finito).
- Se a menor $\sum a_n$ **diverge**, então a maior $\sum b_n$ **diverge** (piso infinito).`,
        },
        {
          type: "compare",
          title: "Desigualdade que funciona vs. desigualdade inútil",
          left: {
            label: "Prova alguma coisa",
            tone: "good",
            items: [
              r`$0 \le a_n \le b_n$ e $\sum b_n$ **converge** $\Rightarrow$ $\sum a_n$ converge.`,
              r`$a_n \ge b_n \ge 0$ e $\sum b_n$ **diverge** $\Rightarrow$ $\sum a_n$ diverge.`,
            ],
          },
          right: {
            label: "Não prova nada!",
            tone: "bad",
            items: [
              r`$a_n \le b_n$ e $\sum b_n$ **diverge**: ser menor que $+\infty$ não garante ser finito.`,
              r`$a_n \ge b_n$ e $\sum b_n$ **converge**: ser maior que um número finito não impede de explodir.`,
            ],
          },
        },
        {
          type: "text",
          text: r`Quando a desigualdade direta ficar chata de montar (por causa de sinais de menos ou constantes atrapalhando), existe uma ferramenta muito mais limpa: a **comparação no limite**.`,
        },
        {
          type: "formula",
          title: "Teste da comparação no limite",
          text: r`Se $a_n>0$, $b_n>0$ e $$\lim_{n\to\infty}\frac{a_n}{b_n}=c\qquad\text{com }0<c<\infty,$$ então $\sum a_n$ e $\sum b_n$ têm **exatamente o mesmo comportamento** (ou ambas convergem, ou ambas divergem).`,
        },
        {
          type: "recipe",
          title: "Como escolher b_n sem chutar",
          steps: [
            r`**Fique só com os termos dominantes** do numerador e do denominador (ignore somas/subtrações menores). Ex.: em $\dfrac{n+1}{n^3+2}$, o dominante é $\dfrac{n}{n^3} = \dfrac{1}{n^2}$.`,
            r`**Use essa versão simplificada como $b_n$** (descartando constantes multiplicativas, se quiser).`,
            r`**Calcule $\lim_{n\to\infty}\dfrac{a_n}{b_n}$** e verifique se dá um número $c$ finito e maior que $0$.`,
            r`**Conclua** usando o comportamento já conhecido de $\sum b_n$ ($p$-série ou geométrica).`,
          ],
        },
        {
          type: "warning",
          text: r`Em frações como $\dfrac{1}{n^2-1}$ ou $\dfrac{1}{3^n-1}$, o denominador é **menor** que $n^2$ (ou $3^n$), então a fração é **maior** que $\dfrac{1}{n^2}$! A comparação direta vai para o lado inútil. Nesses casos, use **comparação no limite** com $b_n=\dfrac{1}{n^2}$ (ou $\dfrac{1}{3^n}$): o limite dá $1$ e resolve em duas linhas.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Comparação no limite passo a passo",
          open: true,
          statement: r`A série $\displaystyle\sum_{n=1}^{\infty}\frac{n+1}{n^3+2}$ converge ou diverge?`,
          understand: r`Temos um quociente de polinômios com termos positivos. Olhando só para as maiores potências ($n$ em cima e $n^3$ embaixo), a fração se comporta como $\frac{n}{n^3}=\frac{1}{n^2}$ para $n$ grande.`,
          steps: [
            r`**Escolha a série conhecida para comparar:** tomamos $b_n = \dfrac{1}{n^2}$, cuja série $\sum \dfrac{1}{n^2}$ **converge** ($p$-série com $p=2>1$).`,
            r`**Calcule o limite da razão $\dfrac{a_n}{b_n}$:** $$\frac{a_n}{b_n} = \frac{n+1}{n^3+2}\cdot \frac{n^2}{1} = \frac{n^3+n^2}{n^3+2}.$$`,
            r`**Divida por $n^3$:** $$\lim_{n\to\infty}\frac{1 + 1/n}{1 + 2/n^3} = \frac{1+0}{1+0} = 1.$$`,
            r`**Conclua:** como $0 < 1 < \infty$, as duas séries têm o mesmo comportamento. Como $\sum \frac{1}{n^2}$ converge, $\sum \frac{n+1}{n^3+2}$ também **converge**.`,
          ],
          answer: r`Converge`,
          takeaway: r`Comparação no limite dispensa ficar brigando com desigualdades — basta acertar o termo dominante para escolher $b_n$.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Com raiz no denominador",
          open: false,
          statement: r`A série $\displaystyle\sum_{n=1}^{\infty}\frac{2n^2+1}{\sqrt{n^5+3}}$ converge ou diverge?`,
          understand: r`Para $n$ grande, o numerador parece $2n^2$ e o denominador parece $\sqrt{n^5}=n^{5/2}$. A razão dominante é $\frac{n^2}{n^{5/2}} = \frac{1}{n^{1/2}}$.`,
          steps: [
            r`**Escolha $b_n = \dfrac{1}{\sqrt{n}}$:** essa é uma $p$-série com $p=\tfrac12\le 1$, portanto $\sum b_n$ **diverge**.`,
            r`**Calcule $\lim\dfrac{a_n}{b_n}$:** $$\frac{a_n}{b_n} = \frac{2n^2+1}{\sqrt{n^5+3}}\cdot n^{1/2} = \frac{2n^{5/2}+n^{1/2}}{\sqrt{n^5+3}}.$$ Dividindo em cima e embaixo por $n^{5/2}=\sqrt{n^5}$: $$\lim_{n\to\infty}\frac{2 + 1/n^2}{\sqrt{1 + 3/n^5}} = 2.$$`,
            r`**Conclua:** como $0<2<\infty$ e $\sum b_n$ diverge, a série original **diverge**.`,
          ],
          answer: r`Diverge`,
        },
        {
          type: "checkpoint",
          question: r`Para testar $\displaystyle\sum_{n=2}^{\infty}\frac{1}{n^2-1}$, qual estratégia funciona de forma correta?`,
          options: [
            {
              label: r`Comparação direta dizendo que $\dfrac{1}{n^2-1} < \dfrac{1}{n^2}$`,
              feedback: r`Desigualdade invertida! Diminuir o denominador ($n^2-1 < n^2$) torna a fração **maior**: $\frac{1}{n^2-1} > \frac{1}{n^2}$.`,
            },
            {
              label: r`Comparação no limite com $b_n = \dfrac{1}{n^2}$, obtendo razão limite $1$`,
              correct: true,
              feedback: r`Perfeito! $\lim\dfrac{n^2}{n^2-1} = 1$ (finito e positivo), e como $\sum\frac{1}{n^2}$ converge ($p=2$), a série converge sem precisar forçar desigualdade.`,
            },
            {
              label: r`Comparação no limite com $b_n = \dfrac{1}{n}$, pois $\frac{1}{n}$ diverge`,
              feedback: r`Se você dividir por $\frac{1}{n}$, o limite será $\lim\frac{n}{n^2-1}=0$, o que não satisfaz $0 < c < \infty$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\sum\dfrac{1}{n^2}$ converge?`, r`p-série.`, [r`$p=2>1$.`], r`Converge`),
      ex(r`$\sum\dfrac{1}{\sqrt n}$ converge?`, r`p-série.`, [r`$p=\frac12\le1$.`], r`Diverge`),
      ex(r`$\sum\dfrac{1}{n^2+1}$ converge?`, r`Compare com $\frac1{n^2}$.`, [r`$\dfrac1{n^2+1}<\dfrac1{n^2}$.`], r`Converge`),
      ex(r`$\sum\dfrac{1}{n^{1{,}001}}$ converge?`, r`p-série.`, [r`$p=1{,}001>1$.`], r`Converge`),
      ex(r`$\sum\dfrac{1}{n+5}$ converge?`, r`Comparação no limite com $\frac1n$.`, [r`$\dfrac{n}{n+5}\to1$ e a harmônica diverge.`], r`Diverge`),
    ],
    [
      ex(r`$\sum_{n\ge2}\dfrac{1}{n\ln n}$ converge?`, r`Teste da integral, $u=\ln x$.`, [r`$\int_2^\infty\dfrac{dx}{x\ln x}=\left[\ln(\ln x)\right]_2^\infty=\infty$.`], r`Diverge`),
      ex(r`$\sum\dfrac{n+1}{n^3+2}$ converge?`, r`Limite com $\frac1{n^2}$.`, [r`Razão $\to1$.`], r`Converge`),
      ex(r`$\sum\dfrac{\sen^2n}{n^2}$ converge?`, r`$\sen^2n\le1$.`, [r`$\le\frac1{n^2}$.`], r`Converge`),
      ex(r`$\sum\dfrac{1}{2^n+n}$ converge?`, r`Compare com $\frac1{2^n}$.`, [r`$\dfrac1{2^n+n}<\left(\tfrac12\right)^n$.`], r`Converge`),
      ex(r`$\sum n\,e^{-n^2}$ converge?`, r`Teste da integral.`, [r`$\int_1^\infty xe^{-x^2}dx=\left[-\tfrac12e^{-x^2}\right]_1^\infty=\tfrac{1}{2e}$.`], r`Converge`),
    ],
    [
      ex(r`$\sum_{n\ge2}\dfrac{1}{n(\ln n)^2}$ converge?`, r`Integral com $u=\ln x$.`, [r`$\int_2^\infty\dfrac{dx}{x(\ln x)^2}=\left[-\dfrac{1}{\ln x}\right]_2^\infty=\dfrac{1}{\ln2}$.`], r`Converge`),
      ex(r`$\sum\dfrac{2n^2+1}{\sqrt{n^5+3}}$ converge?`, r`Termo dominante: $\frac{2n^2}{n^{5/2}}$.`, [r`Compare com $\frac{1}{\sqrt n}$: razão $\to2$.`, r`$p=\frac12$.`], r`Diverge`),
      ex(r`$\sum\dfrac{\ln n}{n^2}$ converge?`, r`$\ln n<\sqrt n$ para $n$ grande.`, [r`$\dfrac{\ln n}{n^2}<\dfrac{1}{n^{3/2}}$.`, r`$p=\frac32$.`], r`Converge`),
      ex(r`$\sum\dfrac{1}{3^n-1}$ converge?`, r`Comparação no limite com $\frac1{3^n}$.`, [r`$\dfrac{3^n}{3^n-1}\to1$.`], r`Converge`),
      ex(r`Para quais $p$ a série $\sum\dfrac{1}{n^p}$ converge?`, r`Teste da integral em $x^{-p}$.`, [r`$\int_1^\infty x^{-p}dx$ é finita só se $p>1$.`], r`$p>1$`),
    ],
    [
      ex(r`$\sum\sen\left(\dfrac1n\right)$ converge?`, r`$\sen x\approx x$ perto de $0$.`, [r`$\dfrac{\sen(1/n)}{1/n}\to1$; compare com a harmônica.`], r`Diverge`),
      ex(r`$\sum\left(1-\cos\dfrac1n\right)$ converge?`, r`$1-\cos x\approx\frac{x^2}{2}$.`, [r`Razão com $\frac{1}{n^2}$ tende a $\frac12$.`], r`Converge`),
      ex(r`Somando $\sum\frac1{n^2}$ até $N=10$, qual o erro máximo?`, r`$S-S_N\le\int_N^\infty f$.`, [r`$\int_{10}^\infty\dfrac{dx}{x^2}=\dfrac1{10}$.`], r`No máximo $0{,}1$`),
      ex(r`$\sum\dfrac{1}{n^{1+1/n}}$ converge?`, r`Não é uma p-série: o expoente muda. Compare com $\frac1n$.`, [r`$\dfrac{1/n}{1/n^{1+1/n}}=n^{1/n}\to1$.`], r`Diverge`),
      ex(r`$\sum_{n\ge2}\dfrac{1}{(\ln n)^2}$ converge?`, r`$(\ln n)^2<n$ para $n$ grande.`, [r`$\dfrac1{(\ln n)^2}>\dfrac1n$ e a harmônica diverge.`], r`Diverge`),
    ],
  ],
  moreTopics: [],
};

export const c4Criterios2: Lesson = {
  slug: "criterios-para-convergencia-de-series-parte-2",
  title: "Critérios para Convergência de Séries - Parte II",
  summary: "Testes da razão e da raiz, séries alternadas e convergência absoluta e condicional.",
  goals: [
    "Usar os testes da razão e da raiz",
    "Aplicar o critério de Leibniz para séries alternadas",
    "Distinguir convergência absoluta e condicional",
  ],
  sections: [
    {
      id: "alem-dos-positivos",
      title: "Fatoriais, potências de n e sinais alternados",
      blocks: [
        {
          type: "text",
          text: r`Os critérios da aula passada exigiam $a_n>0$ e funcionavam melhor em frações com potências de $n$. Mas e quando aparecem **fatoriais ($n!$)**, exponenciais misturadas com $n$, ou termos que **alternam de sinal** ($+ - + -\dots$)? Para isso entram os testes da **razão**, da **raiz** e o **critério de Leibniz**.`,
        },
      ],
    },
    {
      id: "razao-raiz",
      title: "Testes da razão e da raiz",
      blocks: [
        {
          type: "intuition",
          title: "Comparando a série com uma geométrica disfarçada",
          text: r`Numa série geométrica, a razão entre um termo e o anterior é sempre fixa: $\left|\frac{a_{n+1}}{a_n}\right| = r$. Se numa série qualquer essa razão se estabilizar perto de um número $L$ quando $n\to\infty$, então o rabo da série se comporta como uma geométrica de razão $L$: se $L<1$, encolhe exponencialmente e **converge**; se $L>1$, os termos crescem e a série **diverge**.`,
        },
        {
          type: "formula",
          title: "Teste da razão (D'Alembert)",
          text: r`Calcule $$L = \lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|.$$
- $L<1 \implies$ a série **converge (absolutamente)**;
- $L>1$ (ou $L=\infty$) $\implies$ a série **diverge**;
- $L=1 \implies$ o teste é **inconclusivo** (use outro critério!).`,
        },
        {
          type: "formula",
          title: "Teste da raiz (Cauchy)",
          text: r`Calcule $$L = \lim_{n\to\infty}\sqrt[n]{|a_n|}.$$ As conclusões são **exatamente as mesmas** do teste da razão ($L<1$ converge absolutamente; $L>1$ diverge; $L=1$ inconclusivo).`,
        },
        {
          type: "compare",
          title: "Quando escolher Razão vs. Raiz",
          left: {
            label: "Vá de Teste da Razão",
            tone: "good",
            items: [
              r`Quando há **fatoriais**: $n!$, $(2n)!$, $(n!)^2$.`,
              r`Produtos de potências e exponenciais, como $\dfrac{n^2}{3^n}$ ou $\dfrac{2^n}{n!}$.`,
            ],
          },
          right: {
            label: "Vá de Teste da Raiz",
            tone: "good",
            items: [
              r`Quando o termo inteiro (ou quase inteiro) está **elevado a $n$** ou $n^2$.`,
              r`Ex.: $\left(\dfrac{n}{2n+1}\right)^n$ ou $\left(1-\dfrac{1}{n}\right)^{n^2}$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Se der $L=1$, **não conclua nada**! Por exemplo, $\sum\frac{1}{n}$ (que diverge) e $\sum\frac{1}{n^2}$ (que converge) dão ambas $L=1$ tanto na Razão quanto na Raiz. Esses dois testes são "cegos" para $p$-séries.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Teste da razão com fatorial",
          open: true,
          statement: r`Verifique se a série $\displaystyle\sum_{n=1}^{\infty}\frac{2^n}{n!}$ converge ou diverge.`,
          understand: r`A presença do fatorial $n!$ junto com $2^n$ é o sinal clássico do Teste da Razão, porque $(n+1)! = (n+1)\cdot n!$ vai cancelar quase tudo na divisão.`,
          steps: [
            r`**Escreva $a_n$ e $a_{n+1}$:** temos $a_n = \dfrac{2^n}{n!}$ e, trocando $n$ por $n+1$, $a_{n+1} = \dfrac{2^{n+1}}{(n+1)!}$.`,
            r`**Monte a razão $\left|\dfrac{a_{n+1}}{a_n}\right|$** (dividir por $a_n$ é multiplicar pelo inverso): $$\left|\frac{a_{n+1}}{a_n}\right| = \frac{2^{n+1}}{(n+1)!}\cdot\frac{n!}{2^n}.$$`,
            r`**Abra os fatores e simplifique:** usando $2^{n+1}=2\cdot 2^n$ e $(n+1)!=(n+1)\cdot n!$, cancelamos $2^n$ e $n!$: $$\frac{2\cdot 2^n}{(n+1)\cdot n!}\cdot\frac{n!}{2^n} = \frac{2}{n+1}.$$`,
            r`**Tome o limite:** $$L = \lim_{n\to\infty}\frac{2}{n+1} = 0.$$ Como $L=0<1$, a série **converge**.`,
          ],
          answer: r`Converge ($L=0$)`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Teste da raiz",
          open: true,
          statement: r`Verifique se $\displaystyle\sum_{n=1}^{\infty}\left(\frac{n}{2n+1}\right)^n$ converge ou diverge.`,
          understand: r`Todo o termo geral está elevado a $n$, então a raiz $n$-ésima elimina esse expoente imediatamente.`,
          steps: [
            r`**Aplique a raiz $n$-ésima no módulo de $a_n$:** $$\sqrt[n]{|a_n|} = \sqrt[n]{\left(\frac{n}{2n+1}\right)^n} = \frac{n}{2n+1}.$$`,
            r`**Calcule o limite** dividindo por $n$: $$L = \lim_{n\to\infty}\frac{n}{2n+1} = \lim_{n\to\infty}\frac{1}{2+1/n} = \frac{1}{2}.$$`,
            r`**Conclua:** como $L = \tfrac12 < 1$, a série **converge**.`,
          ],
          answer: r`Converge ($L=1/2$)`,
        },
        {
          type: "checkpoint",
          question: r`Ao aplicar o Teste da Razão na série $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2}$, encontramos $L = 1$. O que isso significa?`,
          options: [
            {
              label: r`Que a série diverge, pois $L$ não é menor que $1$`,
              feedback: r`Cuidado! Só diverge quando $L>1$. Para $L=1$, o teste da razão não decide.`,
            },
            {
              label: r`Que o teste da razão foi inconclusivo; precisamos de outro critério (como $p$-série)`,
              correct: true,
              feedback: r`Exato! O teste da razão dá $L=1$ para qualquer $p$-série. Olhando como $p$-série com $p=2>1$, sabemos que $\sum \frac{1}{n^2}$ converge.`,
            },
          ],
        },
      ],
    },
    {
      id: "alternadas",
      title: "Séries alternadas",
      blocks: [
        {
          type: "text",
          text: r`Agora vamos para séries cujos termos alternam de sinal: $+ - + - \dots$, escritas na forma $\sum (-1)^{n+1}b_n$ ou $\sum (-1)^n b_n$ (com $b_n>0$). Como os termos negativos cancelam parte dos positivos, essas séries conseguem convergir mesmo quando $\sum b_n$ diverge!`,
        },
        {
          type: "intuition",
          title: "Um passo para frente, um passo menor para trás",
          text: r`Imagine andar para a direita $b_1$, voltar $b_2$, avançar $b_3$... Se cada passo for **menor** que o anterior ($b_{n+1}\le b_n$) e os passos encolherem até **zero** ($b_n\to 0$), você vai fazendo um zigue-zague cada vez mais apertado e acaba preso num único ponto $S$. E mais: em qualquer parada $S_N$, a soma final $S$ está entre você e o próximo passo, logo o erro nunca passa de $b_{N+1}$.`,
        },
        {
          type: "formula",
          title: "Critério de Leibniz (séries alternadas)",
          text: r`Para $\displaystyle\sum_{n=1}^{\infty}(-1)^{n+1}b_n$ com $b_n>0$, se valerem as **duas** condições:
1. $b_n$ é **decrescente** ($b_{n+1}\le b_n$, ao menos a partir de algum $n$);
2. $\displaystyle\lim_{n\to\infty} b_n = 0$;

então a série **converge**. Além disso, o erro ao parar em $S_N$ é no máximo o primeiro termo desprezado: $|S-S_N|\le b_{N+1}$.`,
        },
        {
          type: "warning",
          text: r`Não pule a verificação de $b_n\to 0$! Se $b_n$ não for a zero (como em $\sum (-1)^n\frac{n}{n+1}$), então $a_n$ também não vai a zero e a série **diverge** pelo teste do termo geral.`,
        },
        {
          type: "formula",
          title: "Convergência absoluta e condicional",
          text: r`Se $\sum |a_n|$ converge, então $\sum a_n$ também converge e dizemos que ela **converge absolutamente**. Se $\sum a_n$ converge, mas $\sum |a_n|$ diverge, dizemos que a convergência é **condicional**.`,
        },
        {
          type: "compare",
          title: "Convergência absoluta vs. condicional",
          left: {
            label: "Convergência absoluta (mais forte)",
            tone: "good",
            items: [
              r`$\sum |a_n|$ já converge sozinha, sem precisar do cancelamento dos sinais.`,
              r`Garante automaticamente que $\sum a_n$ converge (mesmo sem ser alternada).`,
              r`Ex.: $\sum\dfrac{(-1)^n}{n^2}$, porque $\sum\dfrac{1}{n^2}$ converge ($p=2$).`,
            ],
          },
          right: {
            label: "Convergência condicional (frágil)",
            tone: "neutral",
            items: [
              r`$\sum a_n$ só converge **graças** aos sinais alternados; se tirar o sinal, explode.`,
              r`Ex.: $\sum\dfrac{(-1)^{n+1}}{n}$ converge por Leibniz, mas $\sum\dfrac{1}{n}$ diverge.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como classificar uma série com sinais variados",
          steps: [
            r`**Teste do termo geral:** se $a_n\not\to 0$, pare na hora — **diverge**.`,
            r`**Teste o módulo $\sum |a_n|$:** use Razão, Raiz, $p$-série ou Comparação. Se $\sum |a_n|$ convergir, pronto: **converge absolutamente**.`,
            r`**Se $\sum |a_n|$ divergir** e a série for alternada, teste Leibniz em $b_n=|a_n|$: se passar nas duas condições, **converge condicionalmente**.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Classificando a série harmônica alternada",
          open: true,
          statement: r`Classifique $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}$ como absolutamente convergente, condicionalmente convergente ou divergente.`,
          understand: r`Como os termos alternam de sinal, vamos testar primeiro a série dos módulos $\sum |a_n|$ e, se ela divergir, verificar as duas condições de Leibniz em $b_n = \frac{1}{n}$.`,
          steps: [
            r`**Teste em módulo:** tirando os sinais, temos $\sum_{n=1}^{\infty}|a_n| = \sum_{n=1}^{\infty}\frac{1}{n}$, que é a série harmônica ($p=1$) e **diverge**. Portanto, não há convergência absoluta.`,
            r`**Verifique a 1ª condição de Leibniz ($b_n$ decrescente):** para $b_n=\dfrac{1}{n}>0$, temos $n+1>n \implies \dfrac{1}{n+1} < \dfrac{1}{n}$, logo $b_{n+1}<b_n$ (decrescente).`,
            r`**Verifique a 2ª condição de Leibniz ($b_n\to 0$):** $\displaystyle\lim_{n\to\infty}\frac{1}{n}=0$.`,
            r`**Conclua:** a série converge pelo critério de Leibniz, mas diverge em módulo, logo **converge condicionalmente** (o valor exato da soma é $\ln 2$).`,
          ],
          answer: r`Converge condicionalmente`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Estimativa de erro por Leibniz",
          open: false,
          statement: r`Quantos termos de $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}$ garantem um erro menor que $0{,}01$?`,
          understand: r`Pelo critério de Leibniz, o erro $|S - S_N|$ é menor ou igual ao módulo do primeiro termo desprezado, $b_{N+1}$.`,
          steps: [
            r`**Escreva a desigualdade do erro:** aqui $b_n=\dfrac{1}{n}$, então queremos $$|S-S_N| \le b_{N+1} = \frac{1}{N+1} < 0{,}01 = \frac{1}{100}.$$`,
            r`**Isole $N$:** invertendo os dois lados positivos, obtemos $N+1 > 100 \implies N > 99$.`,
            r`O menor inteiro que serve é $N = 100$.`,
          ],
          answer: r`$100$ termos`,
        },
        {
          type: "checkpoint",
          question: r`Como classificamos a série $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}$?`,
          options: [
            {
              label: r`Converge absolutamente`,
              correct: true,
              feedback: r`Isso! Em módulo ela vira $\sum\frac{1}{n^2}$, que é uma $p$-série com $p=2>1$ e converge. Logo a série original converge absolutamente.`,
            },
            {
              label: r`Converge condicionalmente`,
              feedback: r`Ela de fato converge por Leibniz, mas para ser condicional a série dos módulos $\sum\frac{1}{n^2}$ teria que divergir — e ela converge ($p=2>1$)!`,
            },
            {
              label: r`Diverge`,
              feedback: r`Não! Tanto a série em módulo $\sum\frac{1}{n^2}$ quanto a série alternada convergem.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\sum\dfrac{1}{n!}$ converge?`, r`Razão.`, [r`$\dfrac{n!}{(n+1)!}=\dfrac1{n+1}\to0$.`], r`Converge`),
      ex(r`$\sum\dfrac{2^n}{n!}$ converge?`, r`Razão.`, [r`$\dfrac{2}{n+1}\to0$.`], r`Converge`),
      ex(r`$\sum\dfrac{n}{3^n}$ converge?`, r`Razão.`, [r`$\dfrac{n+1}{3n}\to\dfrac13$.`], r`Converge`),
      ex(r`$\sum\dfrac{(-1)^{n+1}}{n}$ converge? De que tipo?`, r`Leibniz e depois módulo.`, [r`Leibniz: sim. Módulo: harmônica, diverge.`], r`Converge condicionalmente`),
      ex(r`$\sum\dfrac{n!}{2^n}$ converge?`, r`Razão.`, [r`$\dfrac{n+1}{2}\to\infty$.`], r`Diverge`),
    ],
    [
      ex(r`$\sum\left(\dfrac{n}{2n+1}\right)^n$ converge?`, r`Raiz.`, [r`$\dfrac{n}{2n+1}\to\dfrac12$.`], r`Converge`),
      ex(r`$\sum\dfrac{(-1)^n}{n^2}$: absoluta ou condicional?`, r`Módulo é p-série.`, [r`$\sum\frac1{n^2}$ converge.`], r`Converge absolutamente`),
      ex(r`$\sum\dfrac{n^n}{n!}$ converge?`, r`Razão.`, [r`$\dfrac{(n+1)^{n+1}}{(n+1)!}\cdot\dfrac{n!}{n^n}=\left(1+\tfrac1n\right)^n\to e>1$.`], r`Diverge`),
      ex(r`$\sum\dfrac{(-1)^n}{\sqrt n}$: absoluta ou condicional?`, r`Leibniz; módulo com $p=\frac12$.`, [r`Converge por Leibniz; $\sum\frac{1}{\sqrt n}$ diverge.`], r`Converge condicionalmente`),
      ex(r`$\sum\dfrac{3^n}{n\,2^n}$ converge?`, r`Razão.`, [r`$\dfrac32\cdot\dfrac{n}{n+1}\to\dfrac32$.`], r`Diverge`),
    ],
    [
      ex(r`$\sum(-1)^n\dfrac{n}{n+1}$ converge?`, r`Termo geral.`, [r`$|a_n|\to1$, então $a_n\not\to0$.`], r`Diverge`),
      ex(r`$\sum\dfrac{(n!)^2}{(2n)!}$ converge?`, r`Razão.`, [r`$\dfrac{(n+1)^2}{(2n+2)(2n+1)}\to\dfrac14$.`], r`Converge`),
      ex(r`$\sum_{n\ge2}(-1)^n\dfrac{\ln n}{n}$: absoluta ou condicional?`, r`$\frac{\ln n}{n}$ decresce para $n\ge3$.`, [r`Leibniz: converge. Módulo: $\frac{\ln n}{n}>\frac1n$, diverge.`], r`Converge condicionalmente`),
      ex(r`$\sum\left(1-\dfrac1n\right)^{n^2}$ converge?`, r`Raiz.`, [r`$\sqrt[n]{a_n}=\left(1-\tfrac1n\right)^n\to\dfrac1e<1$.`], r`Converge`),
      ex(r`O que o teste da razão diz sobre $\sum\frac1{n^2}$?`, r`Calcule $L$.`, [r`$\dfrac{n^2}{(n+1)^2}\to1$: inconclusivo. Pela p-série, converge.`], r`Inconclusivo ($L=1$); a série converge`),
    ],
    [
      ex(r`Quantos termos de $\sum\frac{(-1)^{n+1}}{n}$ garantem erro menor que $0{,}01$?`, r`$|S-S_N|\le b_{N+1}$.`, [r`$\dfrac{1}{N+1}<0{,}01\Rightarrow N+1>100$.`], r`$100$ termos`),
      ex(r`$\sum\dfrac{(2n)!}{(n!)^2\,5^n}$ converge?`, r`Razão.`, [r`$\dfrac{(2n+2)(2n+1)}{(n+1)^2\cdot5}\to\dfrac45$.`], r`Converge`),
      ex(r`Para quais $x$ a série $\sum\dfrac{x^n}{n}$ converge?`, r`Razão dá $|x|$; teste as pontas.`, [r`$|x|<1$ converge. $x=1$: harmônica. $x=-1$: alternada, converge.`], r`$-1\le x<1$`),
      ex(r`$\sum(-1)^n\sen\left(\dfrac1n\right)$: absoluta ou condicional?`, r`Leibniz; módulo como $\frac1n$.`, [r`$\sen\frac1n$ decresce a $0$: converge. $\sum\sen\frac1n$ diverge.`], r`Converge condicionalmente`),
      ex(r`$\sum\dfrac{n^{100}}{1{,}01^n}$ converge?`, r`Razão.`, [r`$\left(\dfrac{n+1}{n}\right)^{100}\cdot\dfrac{1}{1{,}01}\to\dfrac1{1{,}01}<1$.`], r`Converge (a exponencial vence)`),
    ],
  ],
  moreTopics: [],
};
