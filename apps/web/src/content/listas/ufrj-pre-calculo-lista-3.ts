import type { ExamQuestion } from "@/content/provas";

import type { ProblemSet } from ".";

/**
 * Lista 3 de Pré-Cálculo da UFRJ (sem a questão 5). Os enunciados são os da
 * lista; as resoluções são nossas.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

const quartic = (x: number) => (x * x - 1) * (x - 3) * (x + 2);

export const preCalculoLista3: ProblemSet = {
  slug: "lista-3",
  title: "Lista 3",
  summary: "Polinômios: raízes, fatoração, sinal e gráficos",
  questions: [
    q(
      r`Encontre uma raiz racional, $r=\dfrac mn$, $m$ e $n$ inteiros, para os polinômios com coeficientes inteiros abaixo:

a) $p_1(x)=x^3-x^2-x+1$

b) $p_2(x)=x^3-x+1$

c) $p_3(x)=2x^3-x^2+2x-1$

d) $p_4(x)=3x^3-4x^2+3x-4$`,
      [
        r`**Teorema das raízes racionais:** se $\dfrac mn$ (fração irredutível) é raiz de um polinômio com coeficientes inteiros, então $m$ divide o termo independente e $n$ divide o coeficiente líder. Isso dá uma lista finita de candidatos para testar.`,
        r`**a)** Candidatos: $\pm1$. $p_1(1)=1-1-1+1=0$, então $r=1$. Agrupando: $p_1(x)=x^2(x-1)-(x-1)=(x-1)(x^2-1)=(x-1)^2(x+1)$, e $-1$ também é raiz.`,
        r`**b)** Candidatos: $\pm1$. Mas $p_2(1)=1-1+1=1$ e $p_2(-1)=-1+1+1=1$. Nenhum candidato funciona: $p_2$ **não tem raiz racional**. (Ele tem uma raiz real, perto de $-1{,}32$, mas ela é irracional.)`,
        r`**c)** Candidatos: $\pm1$ e $\pm\tfrac12$. Agrupando, $p_3(x)=x^2(2x-1)+(2x-1)=(2x-1)(x^2+1)$. Logo $r=\tfrac12$ (e $x^2+1$ não tem raiz real).`,
        r`**d)** Candidatos: $\pm1,\pm2,\pm4,\pm\tfrac13,\pm\tfrac23,\pm\tfrac43$. Agrupando, $p_4(x)=x^2(3x-4)+(3x-4)=(3x-4)(x^2+1)$. Logo $r=\tfrac43$.`,
      ],
      r`a) $r=1$ ($p_1=(x-1)^2(x+1)$). b) Nenhuma: os candidatos $\pm1$ não são raízes. c) $r=\frac12$. d) $r=\frac43$.`,
    ),
    q(
      r`Utilize a informação dada para calcular todas as raízes dos seguintes polinômios:

a) $q_1(x)=x^3-3x^2-4x+12$, $q_1(3)=0$

b) $q_2(x)=x^3+2x^2+x+1$, $q_2(-2)=0$

c) $q_3(x)=x^3-3x^2+x-3$

d) $q_4(x)=x^3-(a+b+c)x^2+(ab+bc+ac)x-abc$, $q_4(a)=0$`,
      [
        r`Se $q(r)=0$, então $(x-r)$ divide $q$: dividindo, sobra um polinômio de grau $2$, que se resolve por Bhaskara ou fatoração.`,
        r`**a)** Agrupando: $q_1(x)=x^2(x-3)-4(x-3)=(x-3)(x^2-4)=(x-3)(x-2)(x+2)$. Raízes: $3$, $2$ e $-2$.`,
        r`**b)** Atenção: com o polinômio como está escrito, $q_2(-2)=-8+8-2+1=-1\ne0$. Deve haver um erro de digitação; o mais provável é o termo independente ser $2$: $q_2(x)=x^3+2x^2+x+2$, que de fato zera em $-2$.`,
        r`Nesse caso, $q_2(x)=x^2(x+2)+(x+2)=(x+2)(x^2+1)$. Raiz real: $-2$ (as outras são as complexas $\pm i$, já que $x^2+1=0$ não tem solução real).`,
        r`**c)** Agrupando: $q_3(x)=x^2(x-3)+(x-3)=(x-3)(x^2+1)$. Raiz real: $3$ (e as complexas $\pm i$).`,
        r`**d)** Dividindo por $(x-a)$ sobra $x^2-(b+c)x+bc$, que é $(x-b)(x-c)$. Ou seja, $q_4(x)=(x-a)(x-b)(x-c)$: basta expandir para conferir. Raízes: $a$, $b$ e $c$.`,
        r`Essa é a ideia geral (relações de Girard): num polinômio mônico de grau 3, o coeficiente de $x^2$ é menos a soma das raízes, o de $x$ é a soma dos produtos dois a dois, e o termo independente é menos o produto das três.`,
      ],
      r`a) $3$, $2$ e $-2$. b) Como escrito, $q_2(-2)\ne0$; com $x^3+2x^2+x+2=(x+2)(x^2+1)$, a raiz real é $-2$. c) $3$ (as outras são $\pm i$). d) $a$, $b$ e $c$.`,
    ),
    q(
      r`Esboce o gráfico do polinômio $q(x)=x^2-(a+b)x+ab$, onde $ab<0$.`,
      [
        r`Fatorando (soma e produto): $q(x)=(x-a)(x-b)$. As raízes são $a$ e $b$.`,
        r`$ab<0$ quer dizer que $a$ e $b$ têm sinais opostos: uma raiz é negativa e a outra positiva. Digamos $a<0<b$.`,
        r`O coeficiente de $x^2$ é $1>0$: a parábola tem a concavidade para cima.`,
        r`Ela corta o eixo $y$ em $q(0)=ab<0$, abaixo da origem. Isso confirma que a origem fica entre as duas raízes.`,
        r`Vértice no meio das raízes: $x_v=\dfrac{a+b}{2}$, com valor mínimo $q(x_v)=-\dfrac{(b-a)^2}{4}<0$. O gráfico abaixo usa $a=-1$ e $b=2$ como exemplo.`,
      ],
      r`Parábola com concavidade para cima, cortando o eixo $x$ em $a<0$ e $b>0$, o eixo $y$ em $ab<0$, com vértice em $x=\frac{a+b}{2}$, abaixo do eixo $x$.`,
      {
        solutionPlot: {
          alt: "Parábola y = (x + 1)(x − 2), com concavidade para cima, raízes em −1 e 2 e cortando o eixo y em −2.",
          caption: "Exemplo com a = −1 e b = 2: q(x) = (x + 1)(x − 2)",
          x: [-2.5, 3.5],
          y: [-3, 4],
          curves: [{ f: (x) => (x + 1) * (x - 2), label: "q(x)", color: 1 }],
          points: [
            { x: -1, y: 0, label: "a" },
            { x: 2, y: 0, label: "b" },
            { x: 0, y: -2, label: "ab" },
          ],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Considere os polinômios $p(x)=x^2+1$ e $q(x)=(x-1)^2(x-10)$. Esboce seus gráficos utilizando as suas raízes e suas tendências. Baseado neste esboço, calcule quantas vezes seus gráficos se cruzam.`,
      [
        r`**Parábola** $p(x)=x^2+1$: parábola para cima com vértice em $(0,1)$. Não tem raiz real e é sempre $\ge1$.`,
        r`**Cúbica** $q(x)=(x-1)^2(x-10)$: cúbica com coeficiente líder positivo, então vai a $-\infty$ quando $x\to-\infty$ e a $+\infty$ quando $x\to+\infty$. Raízes: $x=1$ (dupla: o gráfico **encosta** no eixo e volta) e $x=10$ (simples: atravessa). Corta o eixo $y$ em $q(0)=-10$.`,
        r`**Sinal da cúbica:** $(x-1)^2\ge0$ sempre, então o sinal de $q$ é o de $x-10$: $q\le0$ para $x<10$ e $q>0$ para $x>10$.`,
        r`**Cruzamentos:** para $x\le10$, $q(x)\le0<1\le p(x)$, então os gráficos não se encontram aí.`,
        r`Para $x>10$, os dois são positivos. Em $x=10$, $q=0<p=101$; mas $q$ cresce como $x^3$ e $p$ só como $x^2$, então em algum momento $q$ ultrapassa $p$. Por exemplo, $q(11)=100<p(11)=122$, e $q(12)=121\cdot2=242>p(12)=145$. Depois disso $q$ cresce mais rápido e não volta para baixo de $p$.`,
        r`Os gráficos se cruzam **uma vez**, entre $x=11$ e $x=12$.`,
      ],
      r`Uma vez, num ponto entre $x=11$ e $x=12$: para $x\le10$ temos $q\le0<p$, e depois $q$ (cúbica) ultrapassa $p$ (parábola) uma única vez.`,
      {
        solutionPlot: {
          alt: "Parábola p(x) = x² + 1 e cúbica q(x) = (x − 1)²(x − 10) entre x = −2 e 13: a cúbica fica abaixo de zero até x = 10, encostando no eixo em x = 1, e cruza a parábola uma única vez entre 11 e 12.",
          caption: "p(x) = x² + 1 e q(x) = (x − 1)²(x − 10)",
          x: [-2, 13],
          y: [-120, 200],
          curves: [
            { f: (x) => x * x + 1, label: "p(x)", color: 1 },
            { f: (x) => (x - 1) ** 2 * (x - 10), label: "q(x)", color: 2 },
          ],
          points: [
            { x: 1, y: 0 },
            { x: 10, y: 0 },
          ],
        },
      },
    ),
    q(
      r`Uma piscina com $126$ mil litros de água precisa ser construída de forma que o seu comprimento é um metro maior que a sua largura e a sua profundidade é metade da largura. Desenhe essa piscina, indicando as suas dimensões.`,
      [
        r`Unidades: $1\ \text{m}^3=1000$ litros, então $126$ mil litros $=126\ \text{m}^3$.`,
        r`Com largura $x$ (em metros): comprimento $x+1$ e profundidade $\dfrac x2$. Volume: $x\cdot(x+1)\cdot\dfrac x2=126$, ou seja, $x^2(x+1)=252$.`,
        r`Procurando uma raiz inteira (divisores de $252$): $x=6$ dá $36\cdot7=252$. ✓`,
        r`É a única solução positiva: $x^2(x+1)$ cresce sempre para $x>0$, então só passa por $252$ uma vez. (Fatorando, $x^3+x^2-252=(x-6)(x^2+7x+42)$, e o segundo fator não tem raiz real.)`,
        r`Dimensões: largura $6\ \text{m}$, comprimento $7\ \text{m}$ e profundidade $3\ \text{m}$. Conferindo: $6\cdot7\cdot3=126\ \text{m}^3$. ✓ No desenho, um bloco retangular com essas três medidas.`,
      ],
      r`Largura $6\ \text{m}$, comprimento $7\ \text{m}$ e profundidade $3\ \text{m}$ ($6\cdot7\cdot3=126\ \text{m}^3=126$ mil litros).`,
      { label: "Questão 6" },
    ),
    q(
      r`Considere o polinômio $p(x)=x^4-x^3-7x^2+x+6$. Faça uma tabela indicando os intervalos onde $p$ é positivo e onde $p$ é negativo e desenhe o gráfico de $p$.`,
      [
        r`**Raízes.** Candidatas a raiz racional: divisores de $6$. $p(1)=1-1-7+1+6=0$ e $p(-1)=1+1-7-1+6=0$. Então $(x-1)(x+1)=x^2-1$ divide $p$.`,
        r`Dividindo: $p(x)=(x^2-1)(x^2-x-6)$. Conferindo: $(x^2-1)(x^2-x-6)=x^4-x^3-6x^2-x^2+x+6$. ✓ E $x^2-x-6=(x-3)(x+2)$.`,
        r`$p(x)=(x+2)(x+1)(x-1)(x-3)$, com raízes $-2$, $-1$, $1$ e $3$, todas simples: o sinal troca em cada uma.`,
        r`**Tabela de sinais.** Para $x$ muito grande, $p>0$ (o termo $x^4$ manda). Indo da direita para a esquerda, o sinal alterna:
$$\begin{array}{c|c}\text{intervalo}&\text{sinal de }p\\\hline x<-2&+\\-2<x<-1&-\\-1<x<1&+\\1<x<3&-\\x>3&+\end{array}$$`,
        r`**Gráfico.** Em "W": vem de $+\infty$, desce e cruza em $-2$, faz um vale raso entre $-2$ e $-1$ (perto de $-2{,}8$), sobe passando por $p(0)=6$, desce cruzando em $1$, faz um vale mais fundo entre $1$ e $3$ (perto de $p(2)=-12$) e sobe de novo depois de $3$.`,
      ],
      r`$p(x)=(x+2)(x+1)(x-1)(x-3)$: positivo para $x<-2$, $-1<x<1$ e $x>3$; negativo para $-2<x<-1$ e $1<x<3$.`,
      {
        label: "Questão 7",
        solutionPlot: {
          alt: "Gráfico em forma de W de p(x) = x⁴ − x³ − 7x² + x + 6, cortando o eixo x em −2, −1, 1 e 3, com p(0) = 6, um vale raso entre −2 e −1 e um vale fundo perto de −13 entre 1 e 3.",
          caption: "p(x) = (x + 2)(x + 1)(x − 1)(x − 3)",
          x: [-2.8, 3.6],
          y: [-15, 20],
          curves: [{ f: quartic, label: "p(x)", color: 1 }],
          points: [
            { x: -2, y: 0 },
            { x: -1, y: 0 },
            { x: 1, y: 0 },
            { x: 3, y: 0 },
            { x: 0, y: 6 },
          ],
          hideLegend: true,
        },
      },
    ),
    q(
      r`A função $$f(x)=\frac{x^4-x^3-4x}{x^3+x^2+x+1}$$ tende a infinito, quando $x\to\infty$, e se aproxima da função $g(x)=x-a$. Descubra o valor de $a$.`,
      [
        r`Divisão de polinômios: $x^4-x^3+0x^2-4x+0$ dividido por $x^3+x^2+x+1$.`,
        r`Primeiro termo do quociente: $x$. Subtraindo $x\cdot(x^3+x^2+x+1)=x^4+x^3+x^2+x$, sobra $-2x^3-x^2-5x$.`,
        r`Próximo termo: $-2$. Subtraindo $-2(x^3+x^2+x+1)=-2x^3-2x^2-2x-2$, sobra $x^2-3x+2$, de grau menor que o divisor. Fim.`,
        r`Então $f(x)=x-2+\dfrac{x^2-3x+2}{x^3+x^2+x+1}$. A fração tem grau $2$ em cima e $3$ embaixo, então vai a $0$ quando $x\to\infty$.`,
        r`Para $x$ grande, $f(x)\approx x-2$: o gráfico de $f$ se aproxima da reta $y=x-2$ (uma assíntota oblíqua). Comparando com $g(x)=x-a$: $a=2$.`,
      ],
      r`$a=2$: $f(x)=x-2+\dfrac{x^2-3x+2}{x^3+x^2+x+1}$, e a fração some quando $x\to\infty$.`,
      { label: "Questão 8" },
    ),
  ],
};
