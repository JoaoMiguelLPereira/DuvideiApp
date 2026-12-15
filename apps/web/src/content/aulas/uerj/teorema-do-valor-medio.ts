import type { Lesson } from "../types";

const r = String.raw;

export const teoremaDoValorMedio: Lesson = {
  slug: "teorema-do-valor-medio",
  title: "Teorema do Valor Médio",
  summary:
    "Rolle e o Teorema do Valor Médio: em algum ponto, a taxa instantânea é igual à taxa média. E o que isso garante.",
  goals: [
    "conferir as hipóteses de Rolle e do TVM",
    "achar o ponto que os teoremas garantem",
    "usar o TVM para provar desigualdades e contar raízes",
  ],
  sections: [
    {
      id: "rolle",
      title: "Teorema de Rolle",
      blocks: [
        {
          type: "formula",
          title: "Rolle",
          text: r`Se $f$ é **contínua** em $[a,b]$, **derivável** em $(a,b)$ e $f(a)=f(b)$, então existe $c\in(a,b)$ com $$f'(c)=0.$$`,
        },
        {
          type: "text",
          text: r`A ideia: se a função sai de uma altura e volta para a mesma altura sem quebrar nem fazer bico, em algum momento ela "vira" e, ali, a reta tangente é horizontal.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola que sai de zero em x igual a 0, sobe até 4 em x igual a 2 e volta a zero em x igual a 4.",
            caption: r`$f(x)=4x-x^2$ em $[0,4]$: $f(0)=f(4)=0$ e a tangente é horizontal em $c=2$.`,
            x: [-0.5, 4.5],
            y: [-1, 5],
            curves: [
              { f: (x) => 4 * x - x * x, label: "f(x) = 4x − x²", color: 1 },
              { f: () => 4, label: "tangente em c = 2", color: 2, dashed: true },
            ],
            points: [
              { x: 0, y: 0, label: "a" },
              { x: 4, y: 0, label: "b" },
              { x: 2, y: 4, label: "c" },
            ],
          },
        },
      ],
    },
    {
      id: "tvm",
      title: "O Teorema do Valor Médio",
      blocks: [
        {
          type: "formula",
          title: "TVM (Lagrange)",
          text: r`Se $f$ é **contínua** em $[a,b]$ e **derivável** em $(a,b)$, então existe $c\in(a,b)$ com $$f'(c)=\frac{f(b)-f(a)}{b-a}.$$`,
        },
        {
          type: "text",
          text: r`O lado direito é a inclinação da **reta secante** que liga $(a,f(a))$ a $(b,f(b))$: a taxa média. O teorema diz que em algum ponto a **tangente é paralela à secante**. Rolle é o caso em que a secante é horizontal.`,
        },
        {
          type: "example",
          statement: r`Ache o $c$ do TVM para $f(x)=x^2$ em $[1,3]$.`,
          steps: [
            r`$f$ é polinômio: contínua e derivável em toda parte.`,
            r`Secante: $\dfrac{f(3)-f(1)}{3-1}=\dfrac{9-1}{2}=4$.`,
            r`$f'(c)=2c=4$, então $c=2$, que está em $(1,3)$.`,
          ],
          answer: r`$c=2$`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola y igual a x ao quadrado, com a reta secante de x igual a 1 a x igual a 3 e a tangente paralela em x igual a 2.",
            caption: r`A secante de $(1,1)$ a $(3,9)$ e a tangente em $c=2$ têm a mesma inclinação, $4$.`,
            x: [0, 3.5],
            y: [-1, 12],
            curves: [
              { f: (x) => x * x, label: "f(x) = x²", color: 1 },
              { f: (x) => 4 * x - 3, label: "secante", color: 2, dashed: true },
              { f: (x) => 4 * x - 4, label: "tangente em c = 2", color: 3, dashed: true },
            ],
            points: [
              { x: 1, y: 1 },
              { x: 3, y: 9 },
              { x: 2, y: 4, label: "c" },
            ],
          },
        },
        {
          type: "warning",
          text: r`As hipóteses importam. $f(x)=|x|$ em $[-1,1]$ tem $f(-1)=f(1)$, mas nunca tem $f'=0$: ela não é derivável em $x=0$ (tem um bico), então Rolle não se aplica.`,
        },
      ],
    },
    {
      id: "consequencias",
      title: "O que o TVM garante",
      blocks: [
        {
          type: "list",
          items: [
            r`**Derivada zero, função constante:** se $f'(x)=0$ em todo um intervalo, $f$ é constante nele. Por isso duas primitivas da mesma função diferem por uma constante.`,
            r`**Sinal da derivada:** $f'>0$ no intervalo faz $f$ crescente; $f'<0$, decrescente.`,
            r`**Estimativas:** se $|f'(x)|\le M$, então $|f(b)-f(a)|\le M\,|b-a|$.`,
            r`**Contar raízes:** entre duas raízes de $f$ há uma raiz de $f'$ (Rolle). Se $f'$ nunca zera, $f$ tem no máximo uma raiz.`,
          ],
        },
        {
          type: "example",
          statement: r`Mostre que $|\sen a-\sen b|\le|a-b|$ para quaisquer $a$ e $b$.`,
          steps: [
            r`Pelo TVM, $\sen a-\sen b=\cos c\,(a-b)$ para algum $c$ entre $a$ e $b$.`,
            r`Como $|\cos c|\le1$, $|\sen a-\sen b|=|\cos c|\,|a-b|\le|a-b|$.`,
          ],
          answer: r`$|\sen a-\sen b|\le|a-b|$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Verifique as hipóteses de Rolle para $f(x)=x^2-4x+3$ em $[1,3]$ e ache o $c$.`,
        hint: r`Calcule $f(1)$ e $f(3)$ e resolva $f'(c)=0$.`,
        steps: [
          r`Polinômio: contínuo e derivável. $f(1)=0$ e $f(3)=0$.`,
          r`$f'(x)=2x-4=0$ dá $c=2\in(1,3)$.`,
        ],
        answer: r`$c=2$`,
      },
      {
        statement: r`Ache o $c$ do TVM para $f(x)=x^3$ em $[0,2]$.`,
        hint: r`Secante: $\frac{f(2)-f(0)}{2}$.`,
        steps: [
          r`Secante: $\dfrac{8-0}{2}=4$.`,
          r`$3c^2=4$, então $c=\dfrac{2}{\sqrt3}\approx1{,}15$ (o $-\frac2{\sqrt3}$ fica fora do intervalo).`,
        ],
        answer: r`$c=\dfrac{2}{\sqrt3}$`,
      },
      {
        statement: r`Para $f(x)=3x+1$ em $[0,5]$, quais pontos $c$ satisfazem o TVM?`,
        hint: r`Uma reta é a própria secante.`,
        steps: [
          r`Secante: $\dfrac{16-1}{5}=3$ e $f'(x)=3$ em todo ponto.`,
        ],
        answer: r`Todo $c\in(0,5)$`,
      },
      {
        statement: r`Por que Rolle não se aplica a $f(x)=\dfrac1x$ em $[-1,1]$?`,
        hint: r`Olhe o que acontece em $x=0$.`,
        steps: [
          r`$f$ não está definida em $x=0$, então não é contínua em $[-1,1]$.`,
          r`Além disso, $f(-1)=-1\ne1=f(1)$.`,
        ],
        answer: r`$f$ não é contínua em $[-1,1]$ (e $f(-1)\ne f(1)$)`,
      },
    ],
    [
      {
        statement: r`Ache o $c$ do TVM para $f(x)=\sqrt x$ em $[1,4]$.`,
        hint: r`$f'(x)=\dfrac{1}{2\sqrt x}$.`,
        steps: [
          r`Secante: $\dfrac{2-1}{4-1}=\dfrac13$.`,
          r`$\dfrac1{2\sqrt c}=\dfrac13$ dá $\sqrt c=\dfrac32$, ou seja, $c=\dfrac94$.`,
        ],
        answer: r`$c=\dfrac94$`,
      },
      {
        statement: r`Aplique Rolle a $f(x)=\sen x$ em $[0,\pi]$.`,
        hint: r`$\sen0=\sen\pi$.`,
        steps: [
          r`$f(0)=f(\pi)=0$, e o seno é contínuo e derivável.`,
          r`$f'(c)=\cos c=0$ em $(0,\pi)$ dá $c=\dfrac\pi2$.`,
        ],
        answer: r`$c=\dfrac\pi2$`,
      },
      {
        statement: r`Aplique Rolle a $f(x)=x^2+2x$ em $[-2,0]$.`,
        hint: r`Confira $f(-2)$ e $f(0)$.`,
        steps: [
          r`$f(-2)=4-4=0$ e $f(0)=0$.`,
          r`$f'(x)=2x+2=0$ dá $c=-1$.`,
        ],
        answer: r`$c=-1$`,
      },
      {
        statement: r`Ache o $c$ do TVM para $f(x)=\ln x$ em $[1,e]$.`,
        hint: r`$\ln1=0$ e $\ln e=1$.`,
        steps: [
          r`Secante: $\dfrac{1-0}{e-1}=\dfrac1{e-1}$.`,
          r`$\dfrac1c=\dfrac1{e-1}$ dá $c=e-1\approx1{,}72$, que está em $(1,e)$.`,
        ],
        answer: r`$c=e-1$`,
      },
    ],
    [
      {
        statement: r`Um carro percorre $200$ km em $2$ horas. Mostre que, em algum instante, o velocímetro marcou exatamente $100$ km/h.`,
        understand: r`A velocidade média é a inclinação da secante do gráfico da posição; a do velocímetro é a derivada.`,
        hint: r`Aplique o TVM à posição $s(t)$ em $[0,2]$.`,
        steps: [
          r`A posição $s(t)$ é contínua e derivável (o carro não teleporta).`,
          r`Pelo TVM, existe $c\in(0,2)$ com $s'(c)=\dfrac{s(2)-s(0)}{2-0}=\dfrac{200}{2}=100$.`,
        ],
        answer: r`Em algum $c\in(0,2)$, $s'(c)=100$ km/h`,
      },
      {
        statement: r`Mostre que $x^3+x-1=0$ tem exatamente uma raiz real.`,
        hint: r`Existência com o Teorema do Valor Intermediário; unicidade com Rolle.`,
        steps: [
          r`$f(x)=x^3+x-1$ tem $f(0)=-1<0$ e $f(1)=1>0$: pelo TVI, há uma raiz em $(0,1)$.`,
          r`Se houvesse duas raízes $r_1<r_2$, Rolle daria $c$ com $f'(c)=0$.`,
          r`Mas $f'(x)=3x^2+1>0$ sempre. Contradição: a raiz é única.`,
        ],
        answer: r`Exatamente uma raiz, e ela está em $(0,1)$`,
        takeaway: r`Para contar raízes: o TVI garante que existe; Rolle limita quantas podem existir.`,
      },
      {
        statement: r`Sabe-se que $f(1)=3$ e que $f'(x)\le2$ para todo $x$. Qual o maior valor possível de $f(4)$?`,
        hint: r`$f(4)-f(1)=f'(c)\cdot(4-1)$.`,
        steps: [
          r`Pelo TVM, $f(4)-f(1)=3f'(c)\le3\cdot2=6$.`,
          r`Logo $f(4)\le9$, e $f(x)=2x+1$ mostra que $9$ é atingido.`,
        ],
        answer: r`$f(4)\le9$`,
      },
      {
        statement: r`Use o TVM para mostrar que $|\cos a-\cos b|\le|a-b|$.`,
        hint: r`A derivada do cosseno é $-\sen x$, e $|\sen x|\le1$.`,
        steps: [
          r`$\cos a-\cos b=-\sen c\,(a-b)$ para algum $c$ entre $a$ e $b$.`,
          r`$|\cos a-\cos b|=|\sen c|\,|a-b|\le|a-b|$.`,
        ],
        answer: r`$|\cos a-\cos b|\le|a-b|$`,
      },
    ],
    [
      {
        statement: r`Mostre que, se $f'(x)=g'(x)$ em todo um intervalo, então $f-g$ é constante nele. Use isso para achar $f$ com $f'(x)=\cos x$ e $f(0)=2$.`,
        hint: r`Aplique o TVM a $h=f-g$.`,
        steps: [
          r`$h'=f'-g'=0$. Para $x_1<x_2$ no intervalo, o TVM dá $h(x_2)-h(x_1)=h'(c)(x_2-x_1)=0$: $h$ é constante.`,
          r`$\sen x$ tem a mesma derivada, então $f(x)=\sen x+C$.`,
          r`$f(0)=C=2$.`,
        ],
        answer: r`$f(x)=\sen x+2$`,
      },
      {
        statement: r`Mostre que $e^x>1+x$ para todo $x>0$.`,
        hint: r`Aplique o TVM a $e^t$ em $[0,x]$.`,
        steps: [
          r`Existe $c\in(0,x)$ com $e^x-e^0=e^c\,(x-0)$.`,
          r`Como $c>0$, $e^c>1$, então $e^x-1=e^c\,x>x$.`,
        ],
        answer: r`$e^x>1+x$ para $x>0$`,
      },
      {
        statement: r`Vale o TVM para $f(x)=|x-1|$ em $[0,3]$? Confira procurando o $c$.`,
        hint: r`Calcule a secante e veja quais valores $f'$ assume.`,
        steps: [
          r`Secante: $\dfrac{f(3)-f(0)}{3}=\dfrac{2-1}{3}=\dfrac13$.`,
          r`$f'(x)=-1$ para $x<1$ e $f'(x)=1$ para $x>1$; em $x=1$ não existe.`,
          r`Nenhum ponto tem $f'(c)=\frac13$. A hipótese que falha é a derivabilidade em $x=1$.`,
        ],
        answer: r`Não: $f$ não é derivável em $x=1$ e nenhum $c$ funciona`,
        pitfalls: [r`Achar que o TVM "falhou": ele só garante o $c$ quando as hipóteses valem.`],
      },
      {
        statement: r`Mostre que $x^4+4x+k=0$ tem no máximo duas raízes reais, qualquer que seja a constante $k$.`,
        hint: r`Quantas raízes tem a derivada?`,
        steps: [
          r`$f'(x)=4x^3+4=0$ só em $x=-1$.`,
          r`Se houvesse três raízes $r_1<r_2<r_3$, Rolle daria um zero de $f'$ em $(r_1,r_2)$ e outro em $(r_2,r_3)$: dois zeros diferentes.`,
          r`Como $f'$ só tem um zero, isso é impossível.`,
        ],
        answer: r`No máximo duas raízes reais`,
      },
    ],
  ],
  moreTopics: ["Teorema do Valor Médio", "Teorema de Rolle", "Aplicações de derivadas"],
};
