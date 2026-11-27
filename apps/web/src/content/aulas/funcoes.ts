import type { Lesson } from "./types";

const r = String.raw;

export const funcoes: Lesson = {
  slug: "funcoes",
  title: "Funções",
  summary: "A linguagem de todo o curso: domínio, gráficos, composição e inversa.",
  goals: [
    "Encontrar o domínio de uma função",
    "Reconhecer e deslocar os gráficos mais comuns",
    "Compor funções e calcular inversas",
    "Resolver equações com exponencial, logaritmo e seno",
  ],
  sections: [
    {
      id: "o-que-e",
      title: "O que é uma função",
      blocks: [
        {
          type: "text",
          text: r`Uma função é uma regra que pega um número de entrada $x$ e devolve **um único** número de saída, chamado $f(x)$. Pense em uma máquina: a mesma entrada dá sempre a mesma saída.`,
        },
        {
          type: "text",
          text: r`O conjunto de entradas permitidas é o **domínio**. O conjunto de saídas que realmente aparecem é a **imagem**. No gráfico, isso vira um teste rápido: se alguma reta vertical corta a curva duas vezes, a curva não é gráfico de função, porque um mesmo $x$ teria duas saídas.`,
        },
        {
          type: "formula",
          title: "Três perguntas para achar o domínio",
          text: r`Tem denominador? Ele não pode ser zero. Tem raiz de índice par? O que está dentro não pode ser negativo. Tem logaritmo? O que está dentro precisa ser positivo.`,
        },
        {
          type: "example",
          statement: r`Qual é o domínio de $f(x)=\dfrac{\sqrt{x-2}}{x^2-9}$?`,
          steps: [
            r`Pela raiz: $x-2\ge 0$, ou seja, $x\ge 2$.`,
            r`Pelo denominador: $x^2-9\ne 0$, ou seja, $x\ne 3$ e $x\ne -3$.`,
            r`Como já exigimos $x\ge 2$, o $-3$ está fora de qualquer jeito. Só falta tirar o $3$.`,
          ],
          answer: r`$[2,3)\cup(3,+\infty)$`,
        },
      ],
    },
    {
      id: "transformacoes",
      title: "Gráficos e transformações",
      blocks: [
        {
          type: "text",
          text: r`Você não precisa montar tabela para cada gráfico. Basta conhecer alguns formatos, como $x^2$, $|x|$, $\sqrt{x}$ e $\frac1x$, e saber movê-los.`,
        },
        {
          type: "formula",
          title: "Movendo um gráfico (com c > 0)",
          text: r`$f(x)+c$ sobe $c$. $f(x)-c$ desce $c$. $f(x-c)$ vai $c$ para a **direita**. $f(x+c)$ vai $c$ para a **esquerda**. $-f(x)$ espelha no eixo $x$. $f(-x)$ espelha no eixo $y$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola x ao quadrado com vértice na origem e a mesma parábola deslocada, com vértice no ponto (2, -1).",
            caption: "A parábola deslocada: 2 para a direita e 1 para baixo.",
            x: [-3, 5],
            y: [-2, 6],
            curves: [
              { f: (x) => x * x, label: "y = x²", color: 1, dashed: true },
              { f: (x) => (x - 2) ** 2 - 1, label: "y = (x − 2)² − 1", color: 2 },
            ],
            points: [{ x: 2, y: -1, label: "(2, −1)" }],
          },
        },
        {
          type: "warning",
          text: r`Dentro do parêntese, tudo parece ao contrário: $f(x-2)$ anda para a direita. O motivo é que o $x$ precisa ser $2$ unidades maior para chegar ao mesmo valor de antes.`,
        },
        {
          type: "example",
          statement: r`Descreva o gráfico de $y=3-|x+1|$ e ache onde ele corta o eixo $x$.`,
          steps: [
            r`Comece de $|x|$, que é um V com ponta na origem.`,
            r`$|x+1|$ leva a ponta para $x=-1$. O sinal de menos vira o V de cabeça para baixo. Somar $3$ sobe tudo: a ponta fica em $(-1,3)$.`,
            r`Corte com o eixo $x$: $|x+1|=3$ dá $x+1=3$ ou $x+1=-3$.`,
          ],
          answer: r`V invertido com ponta em $(-1,3)$; corta o eixo em $x=2$ e $x=-4$`,
        },
      ],
    },
    {
      id: "composicao",
      title: "Composição",
      blocks: [
        {
          type: "text",
          text: r`Compor é ligar duas máquinas em sequência: a saída de uma vira a entrada da outra. Em $f(g(x))$, a $g$ trabalha primeiro.`,
        },
        {
          type: "formula",
          title: "Domínio da composta",
          text: r`$x$ precisa estar no domínio de $g$, **e** $g(x)$ precisa estar no domínio de $f$. Confira as duas condições antes de simplificar.`,
        },
        {
          type: "example",
          statement: r`Com $f(x)=\sqrt{x}$ e $g(x)=1-x^2$, calcule $f(g(x))$ e $g(f(x))$, com os domínios.`,
          steps: [
            r`$f(g(x))=\sqrt{1-x^2}$. A raiz exige $1-x^2\ge 0$, isto é, $-1\le x\le 1$.`,
            r`$g(f(x))=1-(\sqrt{x})^2=1-x$. Parece valer sempre, mas a $f$ só aceita $x\ge 0$.`,
            r`Repare que a ordem importa: as duas compostas são diferentes.`,
          ],
          answer: r`$f(g(x))=\sqrt{1-x^2}$ em $[-1,1]$; $g(f(x))=1-x$ em $[0,+\infty)$`,
        },
        {
          type: "text",
          text: r`Saber **desmontar** uma composta é o que mais vai ajudar nas derivadas. Por exemplo, $\sen(x^3)$ é a função seno aplicada em $x^3$.`,
        },
      ],
    },
    {
      id: "inversa-e-logaritmo",
      title: "Inversa, exponencial e logaritmo",
      blocks: [
        {
          type: "text",
          text: r`A inversa $f^{-1}$ desfaz o que a $f$ fez. Ela só existe se saídas iguais vierem de entradas iguais, o que se chama função **injetora**. Para calcular, escreva $y=f(x)$, isole $x$ e troque as letras.`,
        },
        {
          type: "text",
          text: r`O logaritmo natural é a inversa da exponencial: $\ln x$ responde "a que expoente elevo $e$ para dar $x$?". Por isso os dois gráficos são espelhados na reta $y=x$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráficos de e elevado a x e de logaritmo natural de x, simétricos em relação à reta y igual a x.",
            caption: "Uma função e sua inversa são simétricas na reta y = x.",
            x: [-3, 4],
            y: [-3, 4],
            curves: [
              { f: (x) => Math.exp(x), label: "y = eˣ", color: 1 },
              { f: (x) => (x > 0 ? Math.log(x) : NaN), label: "y = ln x", color: 2 },
              { f: (x) => x, label: "y = x", color: 3, dashed: true },
            ],
          },
        },
        {
          type: "formula",
          title: "Regras do logaritmo (a, b > 0)",
          text: r`$$\ln(ab)=\ln a+\ln b\qquad \ln\frac ab=\ln a-\ln b\qquad \ln a^{p}=p\ln a$$ $$e^{\ln a}=a\qquad \ln e^{x}=x$$`,
        },
        {
          type: "warning",
          text: r`Não existe regra para o logaritmo da soma: $\ln(a+b)$ **não** é $\ln a+\ln b$.`,
        },
        {
          type: "example",
          statement: r`Ache a inversa de $f(x)=e^{2x}+1$.`,
          steps: [
            r`Escreva $y=e^{2x}+1$ e isole a exponencial: $e^{2x}=y-1$. Isso só é possível com $y>1$.`,
            r`Aplique o logaritmo dos dois lados: $2x=\ln(y-1)$.`,
            r`Divida por $2$ e troque as letras.`,
          ],
          answer: r`$f^{-1}(x)=\frac12\ln(x-1)$, com $x>1$`,
        },
      ],
    },
    {
      id: "trigonometria",
      title: "O mínimo de trigonometria",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo, os ângulos são sempre em **radianos**: $\pi$ radianos são $180^\circ$. No círculo de raio $1$, o ângulo $x$ marca o ponto $(\cos x,\sen x)$.`,
        },
        {
          type: "list",
          items: [
            r`Valores para decorar: $\sen\frac{\pi}{6}=\frac12$, $\sen\frac{\pi}{4}=\frac{\sqrt2}{2}$, $\sen\frac{\pi}{3}=\frac{\sqrt3}{2}$. Para o cosseno, a ordem se inverte.`,
            r`Identidade fundamental: $\sen^2x+\cos^2x=1$.`,
            r`Ângulo duplo: $\sen 2x=2\sen x\cos x$ e $\cos 2x=1-2\sen^2x$.`,
            r`Paridade: $\sen(-x)=-\sen x$ (ímpar) e $\cos(-x)=\cos x$ (par).`,
          ],
        },
        {
          type: "example",
          statement: r`Resolva $2\sen x-1=0$ em $[0,2\pi]$.`,
          steps: [
            r`Isole: $\sen x=\frac12$.`,
            r`No primeiro quadrante, $x=\frac{\pi}{6}$.`,
            r`O seno também é positivo no segundo quadrante: $x=\pi-\frac{\pi}{6}=\frac{5\pi}{6}$.`,
          ],
          answer: r`$x=\dfrac{\pi}{6}$ ou $x=\dfrac{5\pi}{6}$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Seja $f(x)=x^2-3x+2$. Calcule $f(-1)$, simplifique $f(a+1)$ e ache os zeros de $f$.`,
        hint: r`Troque cada $x$ por $(a+1)$, com parênteses.`,
        steps: [
          r`$f(-1)=1+3+2=6$.`,
          r`$f(a+1)=(a+1)^2-3(a+1)+2=a^2+2a+1-3a-3+2=a^2-a$.`,
          r`Zeros: $x^2-3x+2=(x-1)(x-2)=0$.`,
        ],
        answer: r`$f(-1)=6$; $f(a+1)=a^2-a$; zeros em $x=1$ e $x=2$`,
      },
      {
        statement: r`Determine o domínio de $f(x)=\sqrt{5-2x}+\dfrac1x$.`,
        hint: r`Há uma condição da raiz e outra do denominador.`,
        steps: [
          r`Raiz: $5-2x\ge 0$ dá $x\le\frac52$.`,
          r`Denominador: $x\ne 0$.`,
        ],
        answer: r`$(-\infty,0)\cup\left(0,\frac52\right]$`,
      },
      {
        statement: r`O gráfico de $y=x^2$ é movido $3$ unidades para a direita e $2$ para cima. Escreva a nova função e diga onde ela corta o eixo $y$.`,
        hint: r`Direita é subtração dentro do quadrado.`,
        steps: [
          r`Direita $3$: $(x-3)^2$. Para cima $2$: $(x-3)^2+2$.`,
          r`O corte com o eixo $y$ é em $x=0$: $(-3)^2+2=11$.`,
        ],
        answer: r`$y=(x-3)^2+2$; corta o eixo $y$ em $(0,11)$`,
      },
    ],
    [
      {
        statement: r`Com $f(x)=\dfrac{x}{x+1}$ e $g(x)=\dfrac1x$, calcule $f(g(x))$ e seu domínio.`,
        hint: r`Multiplique em cima e embaixo por $x$, mas ache o domínio antes.`,
        steps: [
          r`$g$ exige $x\ne 0$. E $g(x)$ não pode ser $-1$ (domínio de $f$): $\frac1x\ne -1$, isto é, $x\ne -1$.`,
          r`$f(g(x))=\dfrac{\frac1x}{\frac1x+1}$. Multiplicando em cima e embaixo por $x$: $\dfrac{1}{1+x}$.`,
        ],
        answer: r`$f(g(x))=\dfrac{1}{1+x}$, com $x\ne 0$ e $x\ne -1$`,
      },
      {
        statement: r`Encontre a inversa de $f(x)=\dfrac{2x+1}{x-3}$.`,
        hint: r`Junte de um lado tudo o que tem $x$ e coloque em evidência.`,
        steps: [
          r`De $y(x-3)=2x+1$ vem $xy-2x=3y+1$.`,
          r`Coloque $x$ em evidência: $x(y-2)=3y+1$, logo $x=\dfrac{3y+1}{y-2}$.`,
        ],
        answer: r`$f^{-1}(x)=\dfrac{3x+1}{x-2}$, com $x\ne 2$`,
      },
      {
        statement: r`Resolva $\ln(x+1)+\ln(x-1)=\ln 8$.`,
        hint: r`Junte os logaritmos e confira se a resposta cabe no domínio.`,
        steps: [
          r`Domínio: $x+1>0$ e $x-1>0$, portanto $x>1$.`,
          r`Soma vira produto: $\ln(x^2-1)=\ln 8$, então $x^2=9$.`,
          r`$x=3$ serve. $x=-3$ está fora do domínio.`,
        ],
        answer: r`$x=3$`,
      },
      {
        statement: r`Resolva $e^{2x}-5e^{x}+6=0$.`,
        hint: r`Com $u=e^x$, vira uma equação do 2º grau.`,
        steps: [
          r`$u^2-5u+6=0$ dá $u=2$ ou $u=3$.`,
          r`$e^x=2$ e $e^x=3$: aplique o logaritmo natural.`,
        ],
        answer: r`$x=\ln 2$ ou $x=\ln 3$`,
      },
    ],
    [
      {
        statement: r`Seja $f(x)=\ln\dfrac{2+x}{2-x}$. Dê o domínio, mostre que $f$ é ímpar e calcule $f^{-1}$.`,
        hint: r`O logaritmo de uma fração invertida troca de sinal.`,
        steps: [
          r`É preciso $\frac{2+x}{2-x}>0$. Numerador e denominador têm o mesmo sinal apenas em $-2<x<2$.`,
          r`$f(-x)=\ln\dfrac{2-x}{2+x}=-\ln\dfrac{2+x}{2-x}=-f(x)$: a função é ímpar.`,
          r`Inversa: $e^{y}=\dfrac{2+x}{2-x}$ dá $2e^{y}-xe^{y}=2+x$, isto é, $x(1+e^{y})=2(e^{y}-1)$.`,
        ],
        answer: r`Domínio $(-2,2)$; $f$ é ímpar; $f^{-1}(x)=\dfrac{2(e^{x}-1)}{e^{x}+1}$`,
      },
      {
        statement: r`Determine o domínio de $f(x)=\sqrt{|2x-1|-x-4}$.`,
        hint: r`Separe em dois casos, conforme o sinal de $2x-1$.`,
        steps: [
          r`É preciso $|2x-1|\ge x+4$.`,
          r`Se $x\ge\frac12$: $2x-1\ge x+4$ dá $x\ge 5$. Todos esses servem.`,
          r`Se $x<\frac12$: $1-2x\ge x+4$ dá $x\le -1$. Todos esses servem.`,
        ],
        answer: r`$(-\infty,-1]\cup[5,+\infty)$`,
      },
      {
        statement: r`Um retângulo tem a base no eixo $x$ e os dois vértices de cima na parábola $y=12-x^2$. Escreva a área em função da abscissa $x>0$ do vértice direito, com o domínio, e calcule a área para $x=2$.`,
        hint: r`Por simetria, a base vai de $-x$ até $x$.`,
        steps: [
          r`A base mede $2x$ e a altura é $12-x^2$: $A(x)=2x(12-x^2)$.`,
          r`A altura precisa ser positiva: $x^2<12$. Com $x>0$, o domínio é $(0,2\sqrt3)$.`,
          r`$A(2)=4\cdot(12-4)=32$.`,
        ],
        answer: r`$A(x)=2x(12-x^2)$ em $(0,2\sqrt3)$; $A(2)=32$`,
      },
    ],
    [
      {
        statement: r`Seja $f(x)=\dfrac{ax+b}{cx-a}$, com $c\ne 0$ e $a^2+bc\ne 0$. Mostre que $f$ é a inversa dela mesma.`,
        hint: r`Calcule $f(f(x))$ e multiplique em cima e embaixo por $cx-a$.`,
        steps: [
          r`Queremos $f(f(x))=x$. Substituindo: $$f(f(x))=\frac{a\cdot\frac{ax+b}{cx-a}+b}{c\cdot\frac{ax+b}{cx-a}-a}.$$`,
          r`Multiplique em cima e embaixo por $cx-a$. Numerador: $a^2x+ab+bcx-ab=(a^2+bc)x$.`,
          r`Denominador: $acx+bc-acx+a^2=a^2+bc$, que não é zero.`,
          r`O quociente é $x$. Logo $f$ desfaz a si mesma, isto é, $f^{-1}=f$.`,
        ],
        answer: r`$f(f(x))=x$, portanto $f^{-1}=f$`,
      },
      {
        statement: r`Quantas soluções reais tem a equação $\sen x=\dfrac{x}{10}$?`,
        hint: r`Desenhe as duas curvas. A reta só pode cruzar o seno onde $|x|\le 10$.`,
        steps: [
          r`Como $|\sen x|\le 1$, é preciso $|x|\le 10$. As duas funções são ímpares, então basta contar em $x>0$ e dobrar.`,
          r`Em $(0,\pi)$: a reta começa abaixo do seno e termina acima. Há $1$ cruzamento.`,
          r`Em $(\pi,2\pi)$ o seno é negativo e a reta é positiva: nenhum.`,
          r`Em $(2\pi,3\pi)\approx(6{,}28;\,9{,}42)$: no topo, $x=\frac{5\pi}{2}\approx 7{,}85$, o seno vale $1$ e a reta vale $0{,}785$. Nas pontas a reta está acima, então há $2$ cruzamentos.`,
          r`De $3\pi$ até $10$ o seno é negativo: nenhum. São $3$ positivas, $3$ negativas e o $x=0$.`,
        ],
        answer: r`$7$ soluções`,
      },
      {
        statement: r`Ache todas as funções com $f(x)+2f\!\left(\frac1x\right)=3x$ para todo $x\ne 0$.`,
        hint: r`A equação vale também para $\frac1x$ no lugar de $x$.`,
        steps: [
          r`Trocando $x$ por $\frac1x$: $f\!\left(\frac1x\right)+2f(x)=\frac3x$.`,
          r`Temos um sistema nas incógnitas $f(x)$ e $f\!\left(\frac1x\right)$. Da segunda, $f\!\left(\frac1x\right)=\frac3x-2f(x)$.`,
          r`Na primeira: $f(x)+\frac6x-4f(x)=3x$, logo $-3f(x)=3x-\frac6x$.`,
          r`Conferindo com $f(x)=\frac2x-x$: $\frac2x-x+2\left(2x-\frac1x\right)=3x$.`,
        ],
        answer: r`Só existe uma: $f(x)=\dfrac2x-x$`,
      },
    ],
  ],
  moreTopics: ["funcoes"],
};
