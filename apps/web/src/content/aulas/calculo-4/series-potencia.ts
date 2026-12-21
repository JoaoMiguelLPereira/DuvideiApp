import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const c4SeriesPotencia: Lesson = {
  slug: "series-de-potencia",
  title: "Séries de Potência",
  summary: "Raio e intervalo de convergência, derivar e integrar termo a termo e representar funções por séries.",
  goals: [
    "Calcular o raio e o intervalo de convergência",
    "Testar as extremidades do intervalo",
    "Obter novas séries derivando e integrando a geométrica",
  ],
  sections: [
    {
      id: "por-que-series-potencia",
      title: "O que é uma série de potências (e por que ela é tão útil)",
      blocks: [
        {
          type: "text",
          text: r`Até aqui, você lidou com **séries numéricas** como $\sum \frac{1}{n^2}$, que somam números fixos e dão (ou não) um único valor. Agora damos um passo gigante: colocamos uma variável $x$ dentro da soma. Para cada valor que você escolhe para $x$, a expressão vira uma série numérica diferente — e o resultado define uma **função** de $x$.`,
        },
        {
          type: "intuition",
          title: "Polinômios infinitos",
          text: r`Polinômios comuns ($1+x+x^2$) são um sonho no Cálculo: fáceis de derivar, integrar e calcular no computador. Funções como $e^x$, $\sen x$ ou $\arctg x$ não são polinômios — mas, se permitirmos **infinitos termos**, conseguimos escrever essas funções como "polinômios infinitos". O único cuidado é descobrir **para quais valores de $x$** essa soma infinita realmente converge.`,
        },
        {
          type: "formula",
          title: "Forma geral de uma série de potências",
          text: r`$$\sum_{n=0}^{\infty}c_n(x-a)^n = c_0 + c_1(x-a) + c_2(x-a)^2 + c_3(x-a)^3 + \cdots$$`,
        },
        {
          type: "list",
          items: [
            r`**$a$ é o centro da série:** a expansão "mora" em torno de $x=a$. Quando $a=0$, temos simplesmente $\sum_{n=0}^{\infty}c_n x^n$.`,
            r`**$c_n$ são os coeficientes:** números que dependem apenas de $n$ (nunca de $x$).`,
            r`**Em $x=a$, ela sempre converge:** trocando $x$ por $a$, todas as potências $(a-a)^n$ para $n\ge 1$ zeram e a soma inteira dá exatamente $c_0$.`,
          ],
        },
      ],
    },
    {
      id: "raio",
      title: "Raio e intervalo de convergência",
      blocks: [
        {
          type: "text",
          text: r`Uma série de potências centrada em $a$ nunca converge num conjunto bagunçado de pontos: existem só três comportamentos possíveis. Ela converge **apenas no centro** $x=a$, converge **para todo $x\in\mathbb R$**, ou converge num **intervalo simétrico em torno de $a$** de meia-largura $R$. Esse número $R$ é o **raio de convergência**.`,
        },
        {
          type: "intuition",
          title: "A geometria do compasso",
          text: r`Imagine fixar a ponta seca do compasso no centro $a$ e abrir até $R$. **Dentro** do intervalo aberto $(a-R,\,a+R)$, isto é, quando $|x-a|<R$, a série converge com folga (convergência absoluta). **Fora** dele ($|x-a|>R$), ela diverge. A única dúvida mora exatamente **em cima das duas bordas**, $x=a-R$ e $x=a+R$.`,
        },
        {
          type: "formula",
          title: "Raio pelo Teste da Razão (ou da Raiz)",
          text: r`$$\frac{1}{R}=\lim_{n\to\infty}\left|\frac{c_{n+1}}{c_n}\right|\qquad\text{ou}\qquad\frac{1}{R}=\lim_{n\to\infty}\sqrt[n]{|c_n|}$$ com $R=\infty$ se o limite der $0$ (converge em todo $\mathbb R$) e $R=0$ se o limite der $\infty$ (só converge em $x=a$).`,
        },
        {
          type: "text",
          text: r`Na prática, você nem precisa decorar $\frac{1}{R}$ invertido: basta aplicar o **Teste da Razão diretamente no termo geral** $u_n=c_n(x-a)^n$ e exigir $\displaystyle\lim_{n\to\infty}\left|\frac{u_{n+1}}{u_n}\right|<1$. Isso já entrega automaticamente a desigualdade $|x-a|<R$ — e ainda evita erros quando a série pula potências, como $\sum c_n x^{2n}$.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 3 passos para o intervalo de convergência",
          steps: [
            r`**Ache o centro e o raio:** aplique o Teste da Razão (ou da Raiz) em $|u_{n+1}/u_n|<1$ e isole $|x-a|<R$.`,
            r`**Escreva o interior $(a-R,\,a+R)$:** se $R=0$, a resposta é só $\{a\}$ e acabou; se $R=\infty$, é $(-\infty,\infty)$ e acabou.`,
            r`**Teste as duas extremidades à parte:** substitua $x=a-R$ e depois $x=a+R$ na série original. Cada conta vira uma série numérica comum (use $p$-série, Leibniz, comparação ou termo geral).`,
          ],
        },
        {
          type: "warning",
          text: r`Nas extremidades $x=a\pm R$, o Teste da Razão **sempre dá $L=1$** (inconclusivo). Nunca tente decidir as pontas pela Razão: você precisa substituir os dois números na série e usar outro critério.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Intervalo com teste das duas pontas",
          open: true,
          statement: r`Determine o raio e o intervalo de convergência de $\displaystyle\sum_{n=1}^{\infty}\frac{(x-3)^n}{n}$.`,
          understand: r`A série está centrada em $a=3$. Vamos aplicar o Teste da Razão ao termo geral $u_n=\frac{(x-3)^n}{n}$ para encontrar o raio $R$ e, em seguida, testar as duas bordas separadamente.`,
          steps: [
            r`**Monte a razão $\left|\dfrac{u_{n+1}}{u_n}\right|$ e passe o limite:** $$\lim_{n\to\infty}\left|\frac{(x-3)^{n+1}}{n+1}\cdot\frac{n}{(x-3)^n}\right| = |x-3|\lim_{n\to\infty}\frac{n}{n+1} = |x-3|\cdot 1 = |x-3|.$$`,
            r`**Imponha a condição de convergência ($L<1$):** $$|x-3|<1 \iff -1 < x-3 < 1 \iff 2 < x < 4.$$ Logo, o raio é $R=1$ e o intervalo aberto é $(2,4)$.`,
            r`**Teste a ponta esquerda ($x=2$):** substituindo $x=2$, temos $2-3=-1$, e a série vira $$\sum_{n=1}^{\infty}\frac{(-1)^n}{n}=-1+\frac{1}{2}-\frac{1}{3}+\frac{1}{4}-\cdots$$ É a **série harmônica alternada**: os módulos $\frac{1}{n}$ decrescem e tendem a $0$, então **converge** pelo Critério de Leibniz. Logo, $x=2$ entra.`,
            r`**Teste a ponta direita ($x=4$):** substituindo $x=4$, temos $4-3=1$, e a série vira $$\sum_{n=1}^{\infty}\frac{1^n}{n}=\sum_{n=1}^{\infty}\frac{1}{n}.$$ É a **série harmônica** ($p$-série com $p=1\le 1$), que **diverge**. Logo, $x=4$ fica fora.`,
          ],
          answer: r`Raio $R=1$ e intervalo de convergência $[2,\,4)$`,
          pitfalls: [
            r`Parar no teste da razão e responder $(2,4)$ sem testar as bordas.`,
            r`Achar que, se uma ponta converge, a outra também converge: aqui $x=2$ convergiu e $x=4$ divergiu.`,
          ],
          takeaway: r`Sempre teste $x=a-R$ e $x=a+R$ uma por uma; os quatro formatos de intervalo — $(a-R,a+R)$, $[a-R,a+R)$, $(a-R,a+R]$ e $[a-R,a+R]$ — são comuns na prova.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Série que pula potências (x^{2n})",
          open: true,
          statement: r`Encontre o raio e o intervalo de convergência de $\displaystyle\sum_{n=1}^{\infty}\frac{x^{2n}}{n\,4^n}$.`,
          understand: r`Como só aparecem potências pares $x^{2n}$, usar a fórmula $1/R=\lim |c_{n+1}/c_n|$ direto exigiria cuidado com os coeficientes nulos das potências ímpares. Aplicar o Teste da Razão diretamente no termo geral $u_n$ resolve isso sem risco de erro.`,
          steps: [
            r`**Calcule $\lim_{n\to\infty}\left|\dfrac{u_{n+1}}{u_n}\right|$ com $u_n=\dfrac{x^{2n}}{n\,4^n}$:** $$\lim_{n\to\infty}\left|\frac{x^{2(n+1)}}{(n+1)4^{n+1}}\cdot\frac{n\,4^n}{x^{2n}}\right| = \lim_{n\to\infty}\left|\frac{x^2}{4}\cdot\frac{n}{n+1}\right| = \frac{x^2}{4}.$$`,
            r`**Exija que esse limite seja menor que $1$:** $$\frac{x^2}{4}<1 \iff x^2<4 \iff |x|<2.$$ Portanto, o centro é $a=0$ e o raio é $R=2$.`,
            r`**Teste as duas pontas ($x=2$ e $x=-2$):** em **ambos** os casos temos $x^{2n}=(\pm 2)^{2n}=4^n$, pois o expoente $2n$ é par! A série fica $$\sum_{n=1}^{\infty}\frac{4^n}{n\,4^n}=\sum_{n=1}^{\infty}\frac{1}{n},$$ que é a série harmônica e **diverge** nos dois extremos.`,
          ],
          answer: r`Raio $R=2$ e intervalo $(-2,\,2)$`,
          pitfalls: [
            r`Achar que $x=-2$ gera uma série alternada: como $(-2)^{2n}=((-2)^2)^n=4^n>0$, o sinal negativo some no expoente par.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Uma série de potências centrada em $a=1$ converge em $x=4$ e diverge em $x=-3$. O que podemos garantir sobre o raio de convergência $R$?`,
          options: [
            {
              label: r`$R = 3$`,
              feedback: r`Cuidado: convergir em $x=4$ garante que a distância $|4-1|=3$ não excede $R$ (ou seja, $R\ge 3$), mas a série ainda poderia convergir até $3{,}5$, por exemplo, antes de divergir em $x=-3$.`,
            },
            {
              label: r`$3 \le R \le 4$`,
              correct: true,
              feedback: r`Exato! Como converge em $x=4$ (distância $3$ do centro $1$), $R\ge 3$. Como diverge em $x=-3$ (distância $4$ do centro $1$), $R\le 4$. Logo, $3\le R\le 4$.`,
            },
            {
              label: r`$R > 4$`,
              feedback: r`Não pode: se $R>4$, todo ponto a distância menor que $R$ do centro $1$ deveria convergir — o que incluiria $x=-3$, pois $|-3-1|=4<R$.`,
            },
          ],
        },
      ],
    },
    {
      id: "operacoes",
      title: "Derivar, integrar e representar funções",
      blocks: [
        {
          type: "text",
          text: r`Dentro do intervalo aberto de convergência $(a-R,\,a+R)$, uma série de potências se comporta exatamente como um polinômio gigante: podemos **derivar** e **integrar termo a termo** sem precisar calcular integrais ou derivadas infinitas complicadas.`,
        },
        {
          type: "formula",
          title: "A série-mãe (série geométrica)",
          text: r`$$\frac{1}{1-x}=\sum_{n=0}^{\infty}x^n=1+x+x^2+x^3+\cdots,\qquad |x|<1$$ Ela nada mais é do que a soma da progressão geométrica infinita de primeiro termo $1$ e razão $x$.`,
        },
        {
          type: "intuition",
          title: "Fábrica de séries sem derivar do zero",
          text: r`Em vez de calcular derivadas de ordem $n$ toda vez que precisar da série de uma função, use $\frac{1}{1-u}=\sum u^n$ como uma peça de Lego: **substitua** $u$ por outra expressão (como $-x$, $x^2$, $-x/3$), **multiplique** por potências de $x$, **derive** ou **integre** termo a termo.`,
        },
        {
          type: "formula",
          title: "Derivação e integração termo a termo",
          text: r`Se $\displaystyle f(x)=\sum_{n=0}^{\infty}c_n(x-a)^n$ tem raio de convergência $R>0$, então para todo $x\in(a-R,\,a+R)$: $$f'(x)=\sum_{n=1}^{\infty}n\,c_n(x-a)^{n-1}\qquad\text{e}\qquad\int f(x)\,dx = C+\sum_{n=0}^{\infty}c_n\frac{(x-a)^{n+1}}{n+1}.$$ Tanto $f'(x)$ quanto $\int f(x)\,dx$ têm **exatamente o mesmo raio de convergência $R$** da série original.`,
        },
        {
          type: "warning",
          text: r`O raio $R$ não muda ao derivar ou integrar, mas **as extremidades podem mudar**! Ao derivar, coeficientes são multiplicados por $n$ (a série pode *perder* convergência nas bordas). Ao integrar, dividimos por $n+1$ (a série pode *ganhar* convergência nas bordas). Por isso, sempre teste as pontas da nova série se o exercício pedir o intervalo completo.`,
        },
        {
          type: "compare",
          title: "Derivar vs. Integrar uma série de potências",
          left: {
            label: "Ao derivar termo a termo",
            tone: "neutral",
            items: [
              r`O termo constante ($n=0$) some, então o somatório passa a começar em $n=1$.`,
              r`O fator $n$ desce multiplicando (tende a piorar a convergência nas pontas).`,
              r`Ex.: derivando $\dfrac{1}{1-x}$, sai $\dfrac{1}{(1-x)^2}=\sum_{n=1}^{\infty}nx^{n-1}$.`,
            ],
          },
          right: {
            label: "Ao integrar termo a termo",
            tone: "neutral",
            items: [
              r`Sempre aparece uma constante $+C$ (que você descobre trocando $x$ pelo centro $a$).`,
              r`O denominador ganha $(n+1)$ (tende a ajudar a convergência nas pontas).`,
              r`Ex.: integrando $\dfrac{1}{1+x^2}$, sai $\arctg x=\sum_{n=0}^{\infty}\dfrac{(-1)^nx^{2n+1}}{2n+1}$.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Troca $x\to -x$ e integração ($\ln(1+x)$):** $\dfrac{1}{1+x}=\sum_{n=0}^\infty(-1)^nx^n$ ($|x|<1$). Integrando de $0$ até $x$, temos $\ln(1+x)=\sum_{n=1}^{\infty}\dfrac{(-1)^{n+1}x^n}{n}$, válida para $-1<x\le 1$ (ganhou a ponta $x=1$!).`,
            r`**Troca $x\to -x^2$ e integração ($\arctg x$):** $\dfrac{1}{1+x^2}=\sum_{n=0}^\infty(-1)^nx^{2n}$ ($|x|<1$). Integrando de $0$ até $x$, temos $\arctg x=\sum_{n=0}^{\infty}\dfrac{(-1)^nx^{2n+1}}{2n+1}$, válida para $-1\le x\le 1$ (ganhou as duas pontas!).`,
            r`**Derivação direta:** $\dfrac{1}{(1-x)^2}=\dfrac{d}{dx}\left(\dfrac{1}{1-x}\right)=\sum_{n=1}^{\infty}nx^{n-1}=\sum_{n=0}^{\infty}(n+1)x^n$, para $|x|<1$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Adaptando frações para a série geométrica",
          open: true,
          statement: r`Escreva $f(x)=\dfrac{x^2}{3+x}$ como uma série de potências centrada em $0$ e determine seu raio de convergência.`,
          understand: r`A fração lembra $\dfrac{1}{1-u}=\sum_{n=0}^{\infty}u^n$. Para encaixar nesse molde, precisamos deixar o "$1-$" aparecendo no denominador colocando o $3$ em evidência.`,
          steps: [
            r`**Separe $x^2$ e coloque $3$ em evidência no denominador** para surgir o $1$: $$f(x)=x^2\cdot\frac{1}{3\left(1+\dfrac{x}{3}\right)}=\frac{x^2}{3}\cdot\frac{1}{1-\left(-\dfrac{x}{3}\right)}.$$`,
            r`**Aplique a série geométrica** com $u=-\dfrac{x}{3}$, válida quando $|u|<1$, isto é, $\left|-\dfrac{x}{3}\right|<1 \iff |x|<3$: $$f(x)=\frac{x^2}{3}\sum_{n=0}^{\infty}\left(-\frac{x}{3}\right)^n=\frac{x^2}{3}\sum_{n=0}^{\infty}\frac{(-1)^nx^n}{3^n}.$$`,
            r`**Passe $\dfrac{x^2}{3}$ para dentro da soma** somando os expoentes de $x$ e de $3$: $$f(x)=\sum_{n=0}^{\infty}\frac{(-1)^nx^{n+2}}{3^{n+1}}.$$`,
          ],
          answer: r`$\displaystyle f(x)=\sum_{n=0}^{\infty}\frac{(-1)^nx^{n+2}}{3^{n+1}}$, com raio $R=3$ (para $|x|<3$)`,
          pitfalls: [
            r`Esquecer de escrever $1+\frac{x}{3}$ como $1-\left(-\frac{x}{3}\right)$ e errar os sinais alternados $(-1)^n$.`,
            r`Dizer que o raio é $1$: como substituímos $u=-x/3$, a condição $|u|<1$ vira $|x|<3$, logo $R=3$.`,
          ],
          takeaway: r`Viu $\dfrac{\text{polinômio}}{A+Bx}$? Coloque $A$ em evidência para formar $\dfrac{1}{1-(-Bx/A)}$ e aplique a geométrica.`,
        },
        {
          type: "checkpoint",
          question: r`Sabendo que $\displaystyle\frac{1}{1-x}=\sum_{n=0}^{\infty}x^n$ tem raio de convergência $R=1$, qual é o raio de convergência de sua derivada $\displaystyle\frac{1}{(1-x)^2}=\sum_{n=1}^{\infty}nx^{n-1}$?`,
          options: [
            {
              label: r`Menor que $1$, porque o fator $n$ aumenta os termos`,
              feedback: r`Apesar de $n$ crescer, ele cresce muito mais devagar do que $x^n$ decai para $|x|<1$ (no teste da razão, $\frac{n+1}{n}\to 1$). O raio não encolhe!`,
            },
            {
              label: r`Igual a $1$, pois derivar termo a termo preserva o raio de convergência`,
              correct: true,
              feedback: r`Isso mesmo! Derivar ou integrar termo a termo mantém exatamente o mesmo raio $R=1$ — só o comportamento nas extremidades $x=\pm 1$ pode mudar.`,
            },
            {
              label: r`Igual a $\infty$, porque o denominador está ao quadrado`,
              feedback: r`Em $x=1$ a função $\frac{1}{(1-x)^2}$ ainda explode para $\infty$, então a série não pode convergir além de $R=1$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Raio e intervalo de $\sum\dfrac{x^n}{2^n}$.`, r`Geométrica de razão $\frac x2$.`, [r`$|x|<2$. Nas pontas o termo vale $\pm1$, não vai a $0$.`], r`$R=2$, intervalo $(-2,2)$`),
      ex(r`Raio de $\sum nx^n$.`, r`Razão dos coeficientes.`, [r`$\dfrac{n+1}{n}\to1$.`], r`$R=1$`),
      ex(r`Raio de $\sum\dfrac{x^n}{n!}$.`, r`Razão.`, [r`$\dfrac{1}{n+1}\to0$.`], r`$R=\infty$`),
      ex(r`Raio de $\sum n!\,x^n$.`, r`Razão.`, [r`$n+1\to\infty$.`], r`$R=0$ (só converge em $x=0$)`),
      ex(r`Escreva $\dfrac{1}{1-x}$ como série de potências.`, r`Geométrica.`, [r`$1+x+x^2+\cdots$.`], r`$\sum_{n\ge0}x^n$, para $|x|<1$`),
    ],
    [
      ex(r`Intervalo de $\sum_{n\ge1}\dfrac{(x-3)^n}{n}$.`, r`$R=1$; teste $2$ e $4$.`, [r`$x=2$: alternada, converge. $x=4$: harmônica.`], r`$[2,4)$`),
      ex(r`Intervalo de $\sum_{n\ge1}\dfrac{x^n}{n^2}$.`, r`$R=1$; nas pontas compare com $\frac1{n^2}$.`, [r`Em $x=\pm1$, $\sum\frac{(\pm1)^n}{n^2}$ converge absolutamente.`], r`$[-1,1]$`),
      ex(r`Série de $\dfrac{1}{1+x^2}$.`, r`Troque $x$ por $-x^2$ na geométrica.`, [r`$\sum(-x^2)^n$.`], r`$\sum(-1)^nx^{2n}$, $|x|<1$`),
      ex(r`Série de $\dfrac{x}{1-2x}$.`, r`$x\cdot\frac{1}{1-2x}$.`, [r`$x\sum(2x)^n$.`], r`$\sum_{n\ge0}2^nx^{n+1}$, $|x|<\tfrac12$`),
      ex(r`Intervalo de $\sum_{n\ge1}\dfrac{(-1)^nx^n}{n\,3^n}$.`, r`$R=3$; pontas $\pm3$.`, [r`$x=3$: $\sum\frac{(-1)^n}{n}$ converge. $x=-3$: $\sum\frac1n$ diverge.`], r`$(-3,3]$`),
    ],
    [
      ex(r`Obtenha a série de $\ln(1+x)$.`, r`Integre $\frac1{1+x}=\sum(-1)^nx^n$.`, [r`$\int_0^x$: $\sum\dfrac{(-1)^nx^{n+1}}{n+1}$.`], r`$\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\cdots$, para $-1<x\le1$`),
      ex(r`Obtenha a série de $\arctg x$.`, r`Integre $\frac1{1+x^2}$.`, [r`$\int_0^x\sum(-1)^nt^{2n}dt$.`], r`$\arctg x=\sum\dfrac{(-1)^nx^{2n+1}}{2n+1}$, $|x|\le1$`),
      ex(r`Série de $\dfrac{1}{(1-x)^2}$.`, r`Derive a geométrica.`, [r`$\dfrac{d}{dx}\sum x^n=\sum nx^{n-1}$.`], r`$\sum_{n\ge0}(n+1)x^n$, $|x|<1$`),
      ex(r`Intervalo de $\sum_{n\ge1}\dfrac{(2x-1)^n}{n}$.`, r`$|2x-1|<1$; teste as pontas.`, [r`$0<x<1$. $x=0$: alternada, converge. $x=1$: harmônica.`], r`$[0,1)$`),
      ex(r`Use $\sum_{n\ge1}nx^n=\dfrac{x}{(1-x)^2}$ para somar $\sum\frac{n}{2^n}$.`, r`$x=\frac12$.`, [r`$\dfrac{1/2}{1/4}$.`], r`$2$`),
    ],
    [
      ex(r`Intervalo e soma de $\sum\dfrac{x^{2n}}{4^n}$.`, r`Geométrica de razão $\frac{x^2}{4}$.`, [r`$x^2<4$; nas pontas o termo é $1$.`, r`Soma $\dfrac{1}{1-x^2/4}$.`], r`$(-2,2)$, soma $\dfrac{4}{4-x^2}$`),
      ex(r`Quanto vale $1-\frac12+\frac13-\frac14+\cdots$?`, r`Série de $\ln(1+x)$ em $x=1$.`, [r`O intervalo inclui $x=1$.`], r`$\ln2$`),
      ex(r`Mostre que $1-\frac13+\frac15-\cdots=\frac\pi4$.`, r`$\arctg$ em $x=1$.`, [r`$\arctg1=\frac\pi4$.`], r`$\dfrac\pi4$`),
      ex(r`Raio de $\sum n^2x^n$.`, r`Razão.`, [r`$\left(\frac{n+1}{n}\right)^2\to1$.`], r`$R=1$`),
      ex(r`Raio de $\sum\dfrac{n!}{n^n}x^n$.`, r`Razão dos coeficientes.`, [r`$\dfrac{(n+1)!\,n^n}{(n+1)^{n+1}n!}=\left(\dfrac{n}{n+1}\right)^n\to\dfrac1e$.`], r`$R=e$`),
    ],
  ],
  moreTopics: [],
};

export const c4Taylor: Lesson = {
  slug: "serie-de-taylor-e-de-maclaurin",
  title: "Série de Taylor e de Maclaurin",
  summary: "Coeficientes de Taylor, as séries mais importantes, resto de Lagrange e aplicações em limites e aproximações.",
  goals: [
    "Montar a série de Taylor de uma função em torno de um ponto",
    "Usar as séries de exponencial, seno, cosseno, logaritmo e binomial",
    "Aplicar séries em limites, integrais e aproximações",
  ],
  sections: [
    {
      id: "ideia-taylor",
      title: "A ideia: aproximar funções por polinômios",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo 1, você usou a **reta tangente** $T_1(x)=f(a)+f'(a)(x-a)$ para aproximar uma função perto de $x=a$. Ela acerta o valor e a inclinação da função naquele ponto, mas, assim que você anda um pouco para longe de $a$, uma reta não acompanha a curva do gráfico.`,
        },
        {
          type: "intuition",
          title: "Imitando cada vez mais derivadas",
          text: r`Para a aproximação "abraçar" a função por mais tempo, exigimos que o polinômio $T_N(x)$ tenha em $x=a$ não só o mesmo valor e a mesma $1^{\text{a}}$ derivada, mas também a mesma **concavidade** ($f''(a)$), a mesma **$3^{\text{a}}$ derivada** ($f'''(a)$) e assim por diante. Quanto maior o grau $N$, melhor o encaixe — e, levando $N\to\infty$, nasce a **série de Taylor**.`,
        },
        {
          type: "text",
          text: r`De onde sai o famoso $n!$ no denominador? Se escrevemos $T(x)=\sum_{n=0}^{\infty}c_n(x-a)^n$ e derivamos $n$ vezes em $x=a$, todos os outros termos somem e sobra apenas $n!\,c_n$. Igualando isso a $f^{(n)}(a)$, descobrimos imediatamente que $c_n=\dfrac{f^{(n)}(a)}{n!}$.`,
        },
      ],
    },
    {
      id: "taylor",
      title: "A série de Taylor",
      blocks: [
        {
          type: "formula",
          title: "Série de Taylor em torno de x = a",
          text: r`$$f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2+\frac{f'''(a)}{3!}(x-a)^3+\cdots$$ Quando escolhemos o centro $a=0$, ela recebe o nome especial de **série de Maclaurin**.`,
        },
        {
          type: "recipe",
          title: "Como montar uma série de Taylor pela definição",
          steps: [
            r`Calcule as primeiras derivadas $f(x),\, f'(x),\, f''(x),\, f'''(x), \dots$`,
            r`Substitua **$x=a$ em todas elas** para obter os números $f(a),\, f'(a),\, f''(a), \dots$`,
            r`Divida cada $f^{(n)}(a)$ por $n!$ e multiplique por $(x-a)^n$.`,
          ],
        },
        {
          type: "warning",
          text: r`Erro clássico de prova: deixar a variável $x$ dentro de $f^{(n)}$ em vez de calcular $f^{(n)}(a)$, ou esquecer o $n!$ no denominador. O coeficiente $\dfrac{f^{(n)}(a)}{n!}$ precisa ser um **número fixo**, nunca uma função de $x$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Taylor centrada fora da origem",
          open: true,
          statement: r`Encontre o polinômio de Taylor de ordem $3$ de $f(x)=\dfrac{1}{x}$ em torno de $a=2$.`,
          understand: r`Como o centro é $a=2\ne 0$, calculamos as derivadas até a $3^{\text{a}}$ ordem, avaliamos todas em $x=2$ e montamos a soma em potências de $(x-2)$.`,
          steps: [
            r`**Calcule as derivadas de $f(x)=x^{-1}$:** $$f(x)=x^{-1},\qquad f'(x)=-x^{-2},\qquad f''(x)=2x^{-3},\qquad f'''(x)=-6x^{-4}.$$`,
            r`**Avalie tudo no centro $a=2$:** $$f(2)=\frac{1}{2},\qquad f'(2)=-\frac{1}{4},\qquad f''(2)=\frac{2}{8}=\frac{1}{4},\qquad f'''(2)=-\frac{6}{16}=-\frac{3}{8}.$$`,
            r`**Jogue na fórmula de Taylor** dividindo por $0!=1$, $1!=1$, $2!=2$ e $3!=6$: $$T_3(x)=\frac{1}{2}-\frac{1}{4}(x-2)+\frac{1/4}{2}(x-2)^2+\frac{-3/8}{6}(x-2)^3.$$`,
            r`**Simplifique as frações:** $\dfrac{1/4}{2}=\dfrac{1}{8}$ e $\dfrac{-3/8}{6}=-\dfrac{1}{16}$.`,
          ],
          answer: r`$T_3(x)=\dfrac{1}{2}-\dfrac{1}{4}(x-2)+\dfrac{1}{8}(x-2)^2-\dfrac{1}{16}(x-2)^3$`,
          takeaway: r`Quando o centro é $a$, a série anda em potências de $(x-a)$ — nunca misture com $x$ solto.`,
        },
        {
          type: "formula",
          title: "As 5 séries de Maclaurin essenciais",
          text: r`$$\begin{array}{c|c|c}\text{Função}&\text{Série de Maclaurin}&\text{Onde converge}\\\hline e^x&\displaystyle\sum_{n=0}^{\infty}\frac{x^n}{n!}=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots&\mathbb R\\[10pt]\sen x&\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^nx^{2n+1}}{(2n+1)!}=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots&\mathbb R\\[10pt]\cos x&\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^nx^{2n}}{(2n)!}=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots&\mathbb R\\[10pt]\ln(1+x)&\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}x^n}{n}=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots&(-1,\,1]\\[10pt](1+x)^k&\displaystyle 1+kx+\frac{k(k-1)}{2!}x^2+\frac{k(k-1)(k-2)}{3!}x^3+\cdots&|x|<1\text{ (se }k\notin\mathbb N\text{)}\end{array}$$`,
        },
        {
          type: "intuition",
          title: "Como nunca confundir seno, cosseno e ln(1+x)",
          text: r`$\sen x$ é uma função **ímpar**, então só tem **potências ímpares** ($x, x^3, x^5\dots$). $\cos x$ é **par**, então só tem **potências pares** ($1, x^2, x^4\dots$). Já $\ln(1+x)$ vem da integral de $\frac{1}{1+x}$, por isso **não tem fatorial** no denominador — só $1, 2, 3, 4\dots$`,
        },
        {
          type: "formula",
          title: "Resto de Lagrange (limitando o erro da aproximação)",
          text: r`$$f(x)-T_N(x)=\frac{f^{(N+1)}(\xi)}{(N+1)!}(x-a)^{N+1}\quad\text{para algum }\xi\text{ entre }a\text{ e }x$$ Como não sabemos o valor exato de $\xi$, achamos uma cota superior $M\ge |f^{(N+1)}(t)|$ no intervalo entre $a$ e $x$ para garantir que $|\text{erro}|\le \dfrac{M}{(N+1)!}|x-a|^{N+1}$.`,
        },
        {
          type: "checkpoint",
          question: r`Ao montar a série de Maclaurin de $f(x)=\cos(2x)$, quais potências de $x$ aparecem com coeficiente diferente de zero?`,
          options: [
            {
              label: r`Apenas potências ímpares ($x, x^3, x^5, \dots$)`,
              feedback: r`$\cos(2x)$ é uma função par ($\cos(-2x)=\cos(2x)$), então todas as derivadas de ordem ímpar em $x=0$ são iguais a zero.`,
            },
            {
              label: r`Apenas potências pares ($1, x^2, x^4, \dots$)`,
              correct: true,
              feedback: r`Perfeito! Trocando $u$ por $2x$ em $\cos u=1-\frac{u^2}{2!}+\frac{u^4}{4!}-\cdots$, permanecem apenas as potências pares de $x$.`,
            },
            {
              label: r`Todas as potências, pares e ímpares`,
              feedback: r`Isso acontece com $e^x$ ou $\ln(1+x)$, que não têm simetria par/ímpar. Para $\cos(2x)$, todos os termos ímpares somem.`,
            },
          ],
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Aplicações",
      blocks: [
        {
          type: "text",
          text: r`Na prática de prova, raramente você calcula uma série longa derivando várias vezes: quase sempre você **reaproveita a tabela de Maclaurin** (substituindo $x$, multiplicando por $x^k$, derivando ou integrando) para resolver limites, integrais e derivadas altas em segundos.`,
        },
        {
          type: "compare",
          title: "Atalho pela tabela vs. Derivação direta",
          left: {
            label: "Use a tabela de Maclaurin",
            tone: "good",
            items: [
              r`Funções compostas com $a=0$: $e^{-x^2}$, $\cos(3x)$, $x^2\sen x$, $\ln(1+2x)$.`,
              r`Limites $\frac{0}{0}$ que exigiriam várias aplicações de L'Hôpital.`,
              r`Integrais sem primitiva elementar, como $\int e^{-x^2}dx$ ou $\int \frac{\sen x}{x}dx$.`,
            ],
          },
          right: {
            label: "Use derivação direta",
            tone: "neutral",
            items: [
              r`Quando o centro $a$ não é $0$ e a função não se encaixa fácil em $\ln(1+u)$ ou geométrica.`,
              r`Quando o enunciado pede para construir a série pela definição.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Limites $\frac{0}{0}$:** troque cada função pelos primeiros termos de sua série até o numerador não se anular por completo; depois simplifique a potência de $x$.`,
            r`**Integrais sem primitiva elementar:** substitua o integrando por sua série e integre termo a termo (como em $\int_0^1 e^{-x^2}dx$).`,
            r`**Derivadas de ordem alta em $0$:** na série de Maclaurin, o coeficiente de $x^n$ é sempre $\dfrac{f^{(n)}(0)}{n!}$. Logo, **$f^{(n)}(0)=n!\cdot(\text{coeficiente de }x^n)$**, sem precisar derivar $n$ vezes!`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando limite sem L'Hôpital repetido",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$ por séries.`,
          understand: r`Em $x=0$ temos $\frac{0}{0}$. Como o denominador é $x^2$, basta expandir $\cos x$ até aparecer um termo com $x^2$ que sobreviva; os termos seguintes terão $x^4, x^6\dots$, que ainda zeram após dividir por $x^2$.`,
          steps: [
            r`**Troque $\cos x$ por sua série de Maclaurin:** $$\cos x = 1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots = 1-\frac{x^2}{2}+\frac{x^4}{24}-\cdots$$`,
            r`**Subtraia de $1$:** o termo constante $1$ cancela: $$1-\cos x = \frac{x^2}{2}-\frac{x^4}{24}+\cdots$$`,
            r`**Divida termo a termo por $x^2$:** $$\frac{1-\cos x}{x^2}=\frac{1}{2}-\frac{x^2}{24}+\cdots$$`,
            r`**Passe o limite $x\to 0$:** todos os termos com $x$ vão a zero, sobrando apenas $\dfrac{1}{2}$.`,
          ],
          answer: r`$\dfrac{1}{2}$`,
          takeaway: r`Em limites no $0$, você não precisa escrever muitos termos: pare logo após o primeiro termo que não cancela.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Derivada de ordem 10 sem derivar",
          open: true,
          statement: r`Se $f(x)=x^2\cos(x^2)$, quanto vale $f^{(10)}(0)$?`,
          understand: r`Derivar $x^2\cos(x^2)$ dez vezes pela regra do produto e da cadeia daria uma expressão gigante. Em vez disso, montamos a série de Maclaurin de $f(x)$ pela tabela e olhamos diretamente para o coeficiente de $x^{10}$.`,
          steps: [
            r`**Monte $\cos(x^2)$** trocando $x$ por $x^2$ em $\cos x=\sum_{n=0}^{\infty}\dfrac{(-1)^n x^{2n}}{(2n)!}$: $$\cos(x^2)=\sum_{n=0}^{\infty}\frac{(-1)^n(x^2)^{2n}}{(2n)!}=\sum_{n=0}^{\infty}\frac{(-1)^n x^{4n}}{(2n)!}.$$`,
            r`**Multiplique por $x^2$:** $$f(x)=x^2\cos(x^2)=\sum_{n=0}^{\infty}\frac{(-1)^n x^{4n+2}}{(2n)!}.$$`,
            r`**Ache o índice $n$ que gera $x^{10}$:** iguale os expoentes: $$4n+2=10 \implies 4n=8 \implies n=2.$$`,
            r`**Leia o coeficiente de $x^{10}$ e use $c_{10}=\dfrac{f^{(10)}(0)}{10!}$:** para $n=2$, o coeficiente é $\dfrac{(-1)^2}{(2\cdot 2)!}=\dfrac{1}{4!}=\dfrac{1}{24}$. Logo, $$f^{(10)}(0)=10!\cdot\frac{1}{4!}=\frac{10!}{24}.$$`,
          ],
          answer: r`$\dfrac{10!}{4!}=151\,200$`,
          pitfalls: [
            r`Achar que a resposta é apenas o coeficiente $\frac{1}{24}$ e esquecer de multiplicar por $10!$.`,
            r`Pegar o termo $n=10$ em vez do termo cujo expoente de $x$ vale $10$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Na série de Maclaurin de $g(x)$, o termo com $x^5$ é $-\dfrac{2}{15}x^5$. Qual é o valor de $g^{(5)}(0)$?`,
          options: [
            {
              label: r`$-\dfrac{2}{15}$`,
              feedback: r`$-\frac{2}{15}$ é o coeficiente $c_5=\frac{g^{(5)}(0)}{5!}$, não a derivada. Falta multiplicar por $5!=120$.`,
            },
            {
              label: r`$-16$`,
              correct: true,
              feedback: r`Isso! Como $\dfrac{g^{(5)}(0)}{5!}=-\dfrac{2}{15}$, multiplicamos por $5!=120$: $g^{(5)}(0)=120\cdot\left(-\dfrac{2}{15}\right)=-16$.`,
            },
            {
              label: r`$-\dfrac{2}{15\cdot 5!}$`,
              feedback: r`Você dividiu por $5!$ em vez de multiplicar: na fórmula de Maclaurin a derivada já vem dividida por $5!$, então para isolar $g^{(5)}(0)$ multiplicamos por $5!$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Maclaurin de $e^x$ até $x^3$.`, r`Todas as derivadas valem $1$ em $0$.`, [r`$\sum\frac{x^n}{n!}$.`], r`$1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}$`),
      ex(r`Maclaurin de $\sen x$ até $x^5$.`, r`Só potências ímpares.`, [r`Derivadas em $0$: $0,1,0,-1,0,1$.`], r`$x-\dfrac{x^3}{6}+\dfrac{x^5}{120}$`),
      ex(r`Maclaurin de $\cos x$ até $x^4$.`, r`Só potências pares.`, [r`Derivadas em $0$: $1,0,-1,0,1$.`], r`$1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$`),
      ex(r`Série de $e^{2x}$.`, r`Troque $x$ por $2x$.`, [r`$\sum\frac{(2x)^n}{n!}$.`], r`$\sum\dfrac{2^nx^n}{n!}$`),
      ex(r`Taylor de $\dfrac1x$ em $a=1$ até ordem $2$.`, r`$f(1)=1$, $f'(1)=-1$, $f''(1)=2$.`, [r`$1-(x-1)+\frac{2}{2}(x-1)^2$.`], r`$1-(x-1)+(x-1)^2$`),
    ],
    [
      ex(r`Série de $e^{-x^2}$.`, r`Troque $x$ por $-x^2$ em $e^x$.`, [r`$\sum\frac{(-x^2)^n}{n!}$.`], r`$\sum\dfrac{(-1)^nx^{2n}}{n!}=1-x^2+\frac{x^4}{2}-\cdots$`),
      ex(r`Série de $x\sen x$ até $x^6$.`, r`Multiplique a série de seno por $x$.`, [r`$x\left(x-\frac{x^3}{6}+\frac{x^5}{120}\right)$.`], r`$x^2-\dfrac{x^4}{6}+\dfrac{x^6}{120}$`),
      ex(r`$\sqrt{1+x}$ até $x^2$.`, r`Binomial com $k=\frac12$.`, [r`$1+\frac12x+\frac{\frac12\cdot(-\frac12)}{2}x^2$.`], r`$1+\dfrac x2-\dfrac{x^2}{8}$`),
      ex(r`Taylor de $\ln x$ em $a=1$ até ordem $3$.`, r`$\ln x=\ln(1+(x-1))$.`, [r`Use a série de $\ln(1+u)$ com $u=x-1$.`], r`$(x-1)-\dfrac{(x-1)^2}{2}+\dfrac{(x-1)^3}{3}$`),
      ex(r`Estime $e^{0{,}1}$ com três termos.`, r`$1+x+\frac{x^2}{2}$.`, [r`$1+0{,}1+0{,}005$.`], r`$\approx1{,}105$`),
    ],
    [
      ex(r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen x-x}{x^3}$.`, r`$\sen x-x=-\frac{x^3}{6}+\cdots$.`, [r`Divida por $x^3$.`], r`$-\dfrac16$`),
      ex(r`Calcule $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$.`, r`$1-\cos x=\frac{x^2}{2}-\cdots$.`, [r`Divida por $x^2$.`], r`$\dfrac12$`),
      ex(r`Taylor de $\cos x$ em $a=\frac\pi2$ até ordem $3$.`, r`$f(\frac\pi2)=0$, $f'=-1$, $f''=0$, $f'''=1$.`, [r`$-\left(x-\frac\pi2\right)+\frac{1}{6}\left(x-\frac\pi2\right)^3$.`], r`$-\left(x-\tfrac\pi2\right)+\tfrac16\left(x-\tfrac\pi2\right)^3$`),
      ex(r`Coeficiente de $x^5$ em $\sen(2x)$.`, r`Termo $\frac{(2x)^5}{5!}$.`, [r`$\dfrac{32}{120}$.`], r`$\dfrac{4}{15}$`),
      ex(r`Se $f(x)=x^2e^x$, quanto vale $f^{(10)}(0)$?`, r`$f=\sum\frac{x^{n+2}}{n!}$: coeficiente de $x^{10}$ é $\frac1{8!}$.`, [r`$f^{(10)}(0)=10!\cdot\dfrac1{8!}=10\cdot9$.`], r`$90$`),
    ],
    [
      ex(r`Aproxime $\int_0^1e^{-x^2}dx$ com quatro termos da série.`, r`Integre $1-x^2+\frac{x^4}2-\frac{x^6}6$.`, [r`$1-\frac13+\frac1{10}-\frac1{42}\approx0{,}743$.`, r`Série alternada: erro menor que o próximo termo, $\frac{1}{216}$.`], r`$\approx0{,}743$`),
      ex(r`Erro máximo ao usar $\sen(0{,}1)\approx0{,}1$.`, r`O próximo termo é $\frac{x^3}{6}$.`, [r`Série alternada: $|R|\le\dfrac{0{,}1^3}{6}$.`], r`$\approx1{,}7\times10^{-4}$`),
      ex(r`Mostre, por séries, que $e^{i\theta}=\cos\theta+i\sen\theta$.`, r`Substitua $x=i\theta$ e separe partes real e imaginária.`, [r`As potências pares de $i\theta$ dão $\cos\theta$; as ímpares, $i\sen\theta$.`], r`$e^{i\theta}=\cos\theta+i\sen\theta$ (fórmula de Euler)`),
      ex(r`Estime $\sqrt[3]{1{,}1}$ por binomial até $x^2$.`, r`$k=\frac13$, $x=0{,}1$.`, [r`$1+\frac{0{,}1}{3}-\frac{0{,}01}{9}$.`], r`$\approx1{,}0322$`),
      ex(r`Calcule $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$.`, r`$e^x-1-x=\frac{x^2}{2}+\cdots$.`, [r`Divida por $x^2$.`], r`$\dfrac12$`),
    ],
  ],
  moreTopics: [],
};

export const c4EdoSeries: Lesson = {
  slug: "solucoes-de-edos-por-series",
  title: "Soluções de EDO's por Séries",
  summary: "Supor a solução como série de potências, encontrar a relação de recorrência e montar a solução.",
  goals: [
    "Substituir uma série de potências numa EDO e reindexar",
    "Encontrar a relação de recorrência dos coeficientes",
    "Reconhecer pontos ordinários e singulares",
  ],
  sections: [
    {
      id: "por-que-edo-series",
      title: "Por que resolver EDOs com séries de potências?",
      blocks: [
        {
          type: "text",
          text: r`Quando uma EDO linear tem coeficientes constantes ($y''+4y=0$), resolvemos fácil com a equação característica. Mas basta aparecer um $x$ multiplicando $y$ ou $y'$ — como na equação de Airy ($y''-xy=0$) ou de Bessel — para os métodos elementares travarem: a solução simplesmente **não é** feita de senos, cossenos e exponenciais comuns.`,
        },
        {
          type: "intuition",
          title: "Construindo a solução tijolo por tijolo",
          text: r`A estratégia é brilhante de tão direta: se a solução $y(x)$ existe e é bem-comportada perto de $x=0$, ela deve ter uma série de potências $y(x)=\sum_{n=0}^{\infty}a_nx^n$. Em vez de tentar adivinhar a fórmula fechada de $y(x)$, jogamos a série dentro da EDO e deixamos a própria equação contar quanto valem os coeficientes $a_0,a_1,a_2,\dots$ um após o outro.`,
        },
      ],
    },
    {
      id: "metodo",
      title: "O método",
      blocks: [
        {
          type: "formula",
          title: "A série candidata e suas derivadas",
          text: r`$$y=\sum_{n=0}^{\infty}a_nx^n,\qquad y'=\sum_{n=1}^{\infty}n\,a_nx^{n-1},\qquad y''=\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}$$ Note que o índice inicial sobe a cada derivada porque o termo constante ($a_0$ em $y$, $a_1$ em $y'$) desaparece ao derivar.`,
        },
        {
          type: "intuition",
          title: "Por que precisamos reindexar as somas?",
          text: r`Ao jogar $y$, $y'$ e $y''$ na EDO, ficamos com somas em potências diferentes ($x^{n-2}$, $x^n$, $x^{n+1}$). Só conseguimos agrupar tudo numa única soma $\sum[\cdots]x^n=0$ — e então igualar o colchete a zero — quando **todas as somas têm exatamente $x^n$** e **começam no mesmo índice**.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 5 passos para resolver uma EDO por séries",
          steps: [
            r`**Substitua $y$, $y'$ e $y''$ na EDO.** Se houver $x$ ou $x^2$ multiplicando uma soma, passe-o para dentro somando ao expoente de $x$.`,
            r`**Reindexe cada soma** para que todas exibam exatamente $x^n$: em somas com $x^{n-2}$, troque $n$ por $n+2$ (e o início desce $2$ unidades, de $n=2$ para $n=0$). Em somas com $x^{n+1}$, troque $n$ por $n-1$ (e o início sobe $1$).`,
            r`**Alinhe o início das somas:** se uma começa em $n=0$ e outra em $n=1$, tire o termo $n=0$ da primeira para fora para que ambas comecem em $n=1$ e possam ser fundidas.`,
            r`**Iguale cada coeficiente a zero** (o termo avulso e o colchete geral de $x^n$). Disso sai a **relação de recorrência**, expressando $a_{n+2}$ em termos dos coeficientes anteriores.`,
            r`**Calcule os primeiros termos** deixando $a_0=y(0)$ e $a_1=y'(0)$ livres (em uma EDO de $2^{\text{a}}$ ordem, eles são as duas constantes arbitrárias) e separe a resposta em $y=a_0\,y_1(x)+a_1\,y_2(x)$.`,
          ],
        },
        {
          type: "warning",
          text: r`Ao substituir $n$ por $n+2$ numa soma como $\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}$, troque **todos** os $n$ sem exceção: o início ($n+2=2\implies n=0$), os fatores $n(n-1)\to(n+2)(n+1)$, o subscrito $a_n\to a_{n+2}$ e o expoente $x^{n-2}\to x^n$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Resolvendo y'' + y = 0 por séries",
          open: true,
          statement: r`Resolva $y''+y=0$ usando séries de potências em torno de $x=0$.`,
          understand: r`Já sabemos a resposta exata pela teoria de EDOs ($a_0\cos x+a_1\sen x$), então este exemplo é ótimo para ver a reindexação e a relação de recorrência funcionando na prática.`,
          steps: [
            r`**Substitua $y''$ e $y$ na EDO:** $$\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}+\sum_{n=0}^{\infty}a_nx^n=0.$$`,
            r`**Reindexe a primeira soma** trocando $n$ por $n+2$ (como $n_{\text{antigo}}$ começava em $2$, $n_{\text{novo}}+2=2\implies n_{\text{novo}}=0$): $$\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n+\sum_{n=0}^{\infty}a_nx^n=0.$$`,
            r`**Junte tudo em uma única soma** (ambas começam em $n=0$ e têm $x^n$): $$\sum_{n=0}^{\infty}\left[(n+2)(n+1)a_{n+2}+a_n\right]x^n=0.$$`,
            r`**Iguale o colchete a zero** para obter a relação de recorrência: $$(n+2)(n+1)a_{n+2}+a_n=0 \implies a_{n+2}=-\frac{a_n}{(n+2)(n+1)},\quad n\ge 0.$$`,
            r`**Calcule pares (a partir de $a_0$) e ímpares (a partir de $a_1$):**
- $n=0:\ a_2=-\dfrac{a_0}{2\cdot 1}=-\dfrac{a_0}{2!}$; $\quad n=2:\ a_4=-\dfrac{a_2}{4\cdot 3}=\dfrac{a_0}{4!}$.
- $n=1:\ a_3=-\dfrac{a_1}{3\cdot 2}=-\dfrac{a_1}{3!}$; $\quad n=3:\ a_5=-\dfrac{a_3}{5\cdot 4}=\dfrac{a_1}{5!}$.`,
            r`**Agrupe $a_0$ e $a_1$ separados:** $$y(x)=a_0\left(1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots\right)+a_1\left(x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots\right).$$`,
          ],
          answer: r`$y=a_0\cos x+a_1\sen x$`,
          takeaway: r`Quando a recorrência relaciona $a_{n+2}$ com $a_n$, os termos pulam de $2$ em $2$: pares dependem só de $a_0$ e ímpares só de $a_1$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Alinhando índices iniciais quando há x",
          open: true,
          statement: r`Encontre a relação de recorrência e a solução em série de $y''+xy'=0$ até a potência $x^5$.`,
          understand: r`Ao multiplicar $y'$ por $x$, a soma de $xy'$ continua começando em $n=1$, enquanto a de $y''$ reindexada começa em $n=0$. Precisaremos tirar o termo $n=0$ para fora antes de juntar as somas.`,
          steps: [
            r`**Substitua $y''$ e $y'$, passando o $x$ para dentro de $y'$:** $$\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}+x\sum_{n=1}^{\infty}na_nx^{n-1}=0 \implies \sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}+\sum_{n=1}^{\infty}na_nx^n=0.$$`,
            r`**Reindexe a primeira soma** trocando $n$ por $n+2$: $$\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n+\sum_{n=1}^{\infty}na_nx^n=0.$$`,
            r`**Alinhe os inícios:** retire o termo $n=0$ da primeira soma ($2\cdot 1\cdot a_2\,x^0=2a_2$) para que ambas comecem em $n=1$: $$2a_2+\sum_{n=1}^{\infty}\left[(n+2)(n+1)a_{n+2}+na_n\right]x^n=0.$$`,
            r`**Iguale cada coeficiente a zero:**
- Termo constante: $2a_2=0 \implies a_2=0$.
- Para $n\ge 1$: $a_{n+2}=-\dfrac{n}{(n+2)(n+1)}a_n$.`,
            r`**Calcule os termos:** como $a_2=0$, todos os pares seguintes zeram ($a_4=a_6=\cdots=0$). Para os ímpares:
- $n=1:\ a_3=-\dfrac{1}{3\cdot 2}a_1=-\dfrac{a_1}{6}$.
- $n=3:\ a_5=-\dfrac{3}{5\cdot 4}a_3=-\dfrac{3}{20}\left(-\dfrac{a_1}{6}\right)=\dfrac{a_1}{40}$.`,
          ],
          answer: r`$a_2=0$, $a_{n+2}=-\dfrac{n}{(n+2)(n+1)}a_n$ ($n\ge 1$) e $y(x)=a_0+a_1\left(x-\dfrac{x^3}{6}+\dfrac{x^5}{40}-\cdots\right)$`,
          pitfalls: [
            r`Esquecer de separar o termo $n=0$ e achar que $a_2$ entra na fórmula geral (ou perder a condição $a_2=0$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Ao reindexar $\displaystyle\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}$ para que apareça $x^n$, qual expressão está correta?`,
          options: [
            {
              label: r`$\displaystyle\sum_{n=0}^{\infty}n(n-1)a_{n+2}x^n$`,
              feedback: r`Quase! Você atualizou o índice inicial e o subscrito $a_{n+2}$, mas esqueceu de trocar $n$ por $n+2$ também dentro do produto $n(n-1)$.`,
            },
            {
              label: r`$\displaystyle\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n$`,
              correct: true,
              feedback: r`Perfeito! Trocando $n$ por $n+2$ em toda a expressão: o início $n=2$ vira $n=0$, $n(n-1)$ vira $(n+2)(n+1)$, $a_n$ vira $a_{n+2}$ e $x^{n-2}$ vira $x^n$.`,
            },
            {
              label: r`$\displaystyle\sum_{n=2}^{\infty}(n+2)(n+1)a_{n+2}x^n$`,
              feedback: r`Faltou atualizar o índice inicial da soma: como $n_{\text{antigo}}=n_{\text{novo}}+2$ começa em $2$, o novo índice começa em $n=0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "pontos",
      title: "Pontos ordinários e singulares",
      blocks: [
        {
          type: "text",
          text: r`Antes de gastar tempo montando recorrências em torno de um ponto $x_0$, você precisa saber duas coisas: **será que realmente existe solução em série ali**, e **até onde essa série converge**? Para responder, sempre escrevemos a EDO linear de $2^{\text{a}}$ ordem na **forma padrão** (com coeficiente $1$ na frente de $y''$): $$y''+P(x)y'+Q(x)y=0.$$`,
        },
        {
          type: "formula",
          title: "Ponto ordinário vs. ponto singular",
          text: r`Dizemos que $x_0$ é um **ponto ordinário** de $y''+P(x)y'+Q(x)y=0$ se tanto $P(x)$ quanto $Q(x)$ forem **analíticas** em $x_0$ (em frações de polinômios, basta que os denominadores de $P$ e $Q$ não zerem em $x_0$). Se pelo menos uma falhar em $x_0$, ele é um **ponto singular**.`,
        },
        {
          type: "recipe",
          title: "Como achar singularidades e o raio mínimo de convergência",
          steps: [
            r`**Deixe $y''$ sozinho:** divida toda a EDO pelo coeficiente de $y''$ para identificar $P(x)$ e $Q(x)$.`,
            r`**Encontre onde $P(x)$ ou $Q(x)$ quebram:** iguale os denominadores a zero — **inclusive procurando raízes complexas**! Esses valores são os pontos singulares.`,
            r`**Meça a distância até o centro $x_0$:** o Teorema de Fuchs garante que a solução em série em torno de $x_0$ converge **pelo menos** até a singularidade mais próxima no plano complexo ($R\ge d_{\min}$).`,
          ],
        },
        {
          type: "compare",
          title: "Ponto ordinário vs. Ponto singular",
          left: {
            label: "Em torno de ponto ordinário",
            tone: "good",
            items: [
              r`$P(x)$ e $Q(x)$ são bem-comportadas em $x_0$.`,
              r`A série simples $y=\sum_{n=0}^{\infty}a_n(x-x_0)^n$ **sempre funciona** e dá $2$ soluções independentes.`,
              r`Converge pelo menos até a singularidade (real ou complexa) mais próxima de $x_0$.`,
            ],
          },
          right: {
            label: "Em torno de ponto singular",
            tone: "bad",
            items: [
              r`Pelo menos uma entre $P(x)$ e $Q(x)$ explode em $x_0$.`,
              r`O método simples pode falhar (por exemplo, em $x^2y''+y=0$ ele força todos os $a_n=0$).`,
              r`Exige o **método de Frobenius**, com $y=\sum_{n=0}^{\infty}a_n(x-x_0)^{n+r}$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Nunca ignore **singularidades complexas** ao estimar o raio de convergência! Na EDO $(1+x^2)y''+y=0$, o denominador $1+x^2$ nunca zera nos reais, mas zera em $x=\pm i$. Como a distância de $0$ até $\pm i$ no plano complexo é $1$, o raio garantido em torno de $x_0=0$ é $R\ge 1$ — e **não** $\infty$!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Singularidades e raio mínimo de convergência",
          open: true,
          statement: r`Classifique $x_0=0$ para a EDO $(x^2-4)y''+3xy'+y=0$ e encontre o raio mínimo de convergência garantido para a solução em série centrada em $x_0=1$.`,
          understand: r`Primeiro dividimos pelo coeficiente de $y''$ para achar $P(x)$ e $Q(x)$. Depois achamos onde os denominadores zeram e medimos a distância dessas singularidades até o centro $x_0=1$.`,
          steps: [
            r`**Coloque na forma padrão** dividindo tudo por $x^2-4$: $$y''+\frac{3x}{x^2-4}y'+\frac{1}{x^2-4}y=0.$$ Logo, $P(x)=\dfrac{3x}{x^2-4}$ e $Q(x)=\dfrac{1}{x^2-4}$.`,
            r`**Encontre os pontos singulares** igualando o denominador a zero: $$x^2-4=0 \implies x=2\quad\text{e}\quad x=-2.$$`,
            r`**Classifique $x_0=0$:** como $0\ne \pm 2$, os denominadores não zeram ali, então $x_0=0$ é **ponto ordinário** (assim como $x_0=1$).`,
            r`**Calcule a distância do centro $x_0=1$ até cada singularidade:**
- Até $x=2$: $|2-1|=1$.
- Até $x=-2$: $|-2-1|=3$.`,
            r`**Escolha a menor distância:** a singularidade mais próxima de $1$ é $x=2$, à distância $1$.`,
          ],
          answer: r`$x_0=0$ é ponto ordinário; em torno de $x_0=1$, o raio mínimo garantido é $R\ge 1$`,
          takeaway: r`Sempre divida pelo coeficiente de $y''$ antes de procurar singularidades — e meça a distância até o centro pedido no enunciado, que nem sempre é $0$.`,
        },
        {
          type: "checkpoint",
          question: r`Para a EDO $(x^2+9)y''+y'-xy=0$, qual é o raio de convergência mínimo garantido para a solução em série centrada em $x_0=0$?`,
          options: [
            {
              label: r`$R=\infty$, porque $x^2+9$ nunca zera nos números reais`,
              feedback: r`Armadilha clássica! O teorema considera singularidades no plano complexo: $x^2+9=0$ tem raízes $x=\pm 3i$, cuja distância até a origem é $3$.`,
            },
            {
              label: r`$R\ge 3$, por causa das singularidades complexas $x=\pm 3i$`,
              correct: true,
              feedback: r`Exato! Na forma padrão, $P(x)=\frac{1}{x^2+9}$ e $Q(x)=\frac{-x}{x^2+9}$ falham em $x=\pm 3i$. A distância de $0$ até $\pm 3i$ vale $|0\pm 3i|=3$, garantindo $R\ge 3$.`,
            },
            {
              label: r`$R\ge 9$`,
              feedback: r`Cuidado: $9$ é o termo independente, mas as raízes de $x^2+9=0$ são $x=\pm 3i$, que estão a distância $\sqrt{9}=3$ da origem.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resolva $y'=y$ por séries.`, r`$(n+1)a_{n+1}=a_n$.`, [r`$a_n=\frac{a_0}{n!}$.`], r`$y=a_0e^x$`),
      ex(r`Resolva $y'=2y$ por séries.`, r`$(n+1)a_{n+1}=2a_n$.`, [r`$a_n=\frac{2^na_0}{n!}$.`], r`$y=a_0e^{2x}$`),
      ex(r`Escreva $y'$ e $y''$ para $y=\sum a_nx^n$.`, r`Derive termo a termo.`, [r`O termo constante some a cada derivada.`], r`$y'=\sum_{n\ge1}na_nx^{n-1}$, $y''=\sum_{n\ge2}n(n-1)a_nx^{n-2}$`),
      ex(r`Reindexe $\sum_{n\ge2}n(n-1)a_nx^{n-2}$ para aparecer $x^n$.`, r`Troque $n$ por $n+2$.`, [r`O índice passa a começar em $0$.`], r`$\sum_{n\ge0}(n+2)(n+1)a_{n+2}x^n$`),
      ex(r`Recorrência de $y''+y=0$.`, r`Coeficiente de $x^n$.`, [r`$(n+2)(n+1)a_{n+2}+a_n=0$.`], r`$a_{n+2}=-\dfrac{a_n}{(n+2)(n+1)}$`),
    ],
    [
      ex(r`$y''+y=0$ com $y(0)=1$, $y'(0)=0$.`, r`$a_0=1$, $a_1=0$.`, [r`Só sobram os pares: $1-\frac{x^2}{2}+\frac{x^4}{24}-\cdots$.`], r`$y=\cos x$`),
      ex(r`Resolva $y''-y=0$ por séries.`, r`$a_{n+2}=\frac{a_n}{(n+2)(n+1)}$.`, [r`Pares: $a_0\left(1+\frac{x^2}{2}+\cdots\right)$; ímpares: $a_1\left(x+\frac{x^3}{6}+\cdots\right)$.`], r`$y=a_0\cosh x+a_1\senh x$`),
      ex(r`Resolva $y'=xy$ por séries.`, r`Coeficiente de $x^n$: $(n+1)a_{n+1}=a_{n-1}$, e $a_1=0$.`, [r`$a_2=\frac{a_0}{2}$, $a_4=\frac{a_0}{8}$, ...: $a_{2k}=\frac{a_0}{2^kk!}$.`], r`$y=a_0e^{x^2/2}$`),
      ex(r`Recorrência da equação de Airy, $y''=xy$.`, r`$xy=\sum a_{n-1}x^n$.`, [r`Em $x^0$: $2a_2=0$. Em $x^n$: $(n+2)(n+1)a_{n+2}=a_{n-1}$.`], r`$a_2=0$ e $a_{n+2}=\dfrac{a_{n-1}}{(n+2)(n+1)}$`),
      ex(r`$x=0$ é ponto ordinário de $y''+xy'+y=0$?`, r`$P=x$, $Q=1$.`, [r`São polinômios, analíticos em toda parte.`], r`Sim (todos os pontos são ordinários)`),
    ],
    [
      ex(r`$y''+xy'+y=0$, $y(0)=1$, $y'(0)=0$.`, r`$(n+2)(n+1)a_{n+2}+(n+1)a_n=0$.`, [r`$a_{n+2}=-\frac{a_n}{n+2}$: $a_2=-\frac12$, $a_4=\frac18$, $a_6=-\frac1{48}$.`, r`$a_{2k}=\frac{(-1)^k}{2^kk!}$.`], r`$y=e^{-x^2/2}$`),
      ex(r`Airy com $y(0)=1$, $y'(0)=0$: primeiros termos.`, r`$a_3=\frac{a_0}{6}$, $a_6=\frac{a_3}{30}$.`, [r`$a_1=a_2=0$; $a_4=a_5=0$.`], r`$y=1+\dfrac{x^3}{6}+\dfrac{x^6}{180}+\cdots$`),
      ex(r`$y'-y=x$, $y(0)=0$, por séries.`, r`Coeficientes: $a_1=a_0$, $2a_2-a_1=1$, $(n+1)a_{n+1}=a_n$ para $n\ge2$.`, [r`$a_0=a_1=0$, $a_2=\frac12$, $a_3=\frac16$, ...`], r`$y=e^x-1-x$`),
      ex(r`Verifique que $y=x$ resolve $(1-x^2)y''-2xy'+2y=0$.`, r`$y'=1$, $y''=0$.`, [r`$0-2x+2x=0$.`], r`Sim (é o polinômio de Legendre $P_1$)`),
      ex(r`Raio mínimo da série em torno de $0$ para $y''+\dfrac{y}{1+x^2}=0$.`, r`Singularidades de $\frac{1}{1+x^2}$.`, [r`$x=\pm i$, a distância $1$ da origem.`], r`$R\ge1$`),
    ],
    [
      ex(r`$y''-2xy'+4y=0$, $y(0)=1$, $y'(0)=0$.`, r`$a_{n+2}=\frac{(2n-4)a_n}{(n+2)(n+1)}$.`, [r`$a_2=-2$, $a_4=0$ e daí em diante zero.`], r`$y=1-2x^2$ (polinômio de Hermite)`),
      ex(r`$y''+y=0$ com $y(0)=0$, $y'(0)=1$.`, r`$a_0=0$, $a_1=1$.`, [r`Só os ímpares: $x-\frac{x^3}{6}+\cdots$.`], r`$y=\sen x$`),
      ex(r`$y'=1+y^2$, $y(0)=0$: termos até $x^5$.`, r`Tente $y=a_1x+a_3x^3+a_5x^5$.`, [r`$a_1=1$; $3a_3=a_1^2=1$; $5a_5=2a_1a_3=\frac23$.`], r`$y=x+\dfrac{x^3}{3}+\dfrac{2x^5}{15}+\cdots$ (é $\tg x$)`),
      ex(r`Recorrência de $y''+x^2y=0$.`, r`$x^2y=\sum a_{n-2}x^n$.`, [r`$a_2=a_3=0$ e, para $n\ge2$, $(n+2)(n+1)a_{n+2}+a_{n-2}=0$.`], r`$a_{n+2}=-\dfrac{a_{n-2}}{(n+2)(n+1)}$`),
      ex(r`Por que $y=\sum a_nx^n$ falha em $x^2y''+y=0$?`, r`Coeficiente de $y''$ em $x=0$.`, [r`$x=0$ é ponto singular: o coeficiente de $y''$ zera.`, r`Substituindo, cada $a_n$ é forçado a $0$.`], r`$x=0$ é singular: é preciso Frobenius`),
    ],
  ],
  moreTopics: [],
};
