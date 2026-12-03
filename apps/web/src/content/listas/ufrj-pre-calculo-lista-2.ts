import type { ExamQuestion } from "@/content/provas";

import type { ProblemSet } from ".";

/**
 * Lista 2 de Pré-Cálculo da UFRJ. Os enunciados são os da lista; as
 * resoluções são nossas.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

const TABLE_X = [0, 0.1, 0.125, 0.2, 0.25, 0.5, 0.6, 0.75, 0.8, 1];

export const preCalculoLista2: ProblemSet = {
  slug: "lista-2",
  title: "Lista 2",
  summary: "Progressões, produtos notáveis, primos e mdc/mmc",
  questions: [
    q(
      r`Os termos da sequência finita $4,7,\dots,88$ são da forma $s_n=an+b$, para $n=1,2,3,\dots,N$. Assinale o valor de $a+b+N$ e calcule a soma $S$ definida por: $$S=\sum_{n=1}^{N}s_n$$`,
      [
        r`De um termo para o seguinte soma-se $3$: é uma progressão aritmética de razão $3$. Em $s_n=an+b$, a razão é o coeficiente de $n$, então $a=3$.`,
        r`Primeiro termo: $s_1=3\cdot1+b=4$, logo $b=1$. A sequência é $s_n=3n+1$.`,
        r`Último termo: $3N+1=88$, então $3N=87$ e $N=29$.`,
        r`$a+b+N=3+1+29=33$.`,
        r`Soma da PA: $S=\dfrac{N(s_1+s_N)}{2}=\dfrac{29\cdot(4+88)}{2}=29\cdot46=1334$.`,
        r`Conferindo pela fórmula do termo geral: $S=\sum(3n+1)=3\cdot\dfrac{29\cdot30}{2}+29=3\cdot435+29=1305+29=1334$. ✓`,
      ],
      r`$s_n=3n+1$, com $N=29$: $a+b+N=33$ e $S=1334$.`,
    ),
    q(
      r`Sem o auxílio de calculadoras, utilize produtos notáveis para calcular $(2{,}25)^2$, $(2{,}45)^2$ e $(2{,}65)^2$. Utilize esses resultados e decida, também sem calculadoras, qual é o maior entre $a$ e $b$ definidos abaixo: $$a=\frac{1+\sqrt5}{2}\quad\text{ou}\quad b=\frac{\sqrt6+\sqrt7}{3}$$ (Dica: escreva $2{,}25=2+\frac14$; $2{,}45=2+\frac{45}{100}=2+\frac{9}{20}$ e $2{,}65=3-0{,}35=3-\frac{35}{100}=3-\frac{7}{20}$ antes de aplicar o quadrado da soma.)`,
      [
        r`**Quadrados.** $(2{,}25)^2=\left(2+\tfrac14\right)^2=4+2\cdot2\cdot\tfrac14+\tfrac{1}{16}=4+1+0{,}0625=5{,}0625$.`,
        r`$(2{,}45)^2=\left(2+\tfrac{9}{20}\right)^2=4+2\cdot2\cdot\tfrac{9}{20}+\tfrac{81}{400}=4+1{,}8+0{,}2025=6{,}0025$.`,
        r`$(2{,}65)^2=\left(3-\tfrac{7}{20}\right)^2=9-2\cdot3\cdot\tfrac{7}{20}+\tfrac{49}{400}=9-2{,}1+0{,}1225=7{,}0225$.`,
        r`**O que isso diz das raízes.** Como $2{,}25^2>5$, $2{,}45^2>6$ e $2{,}65^2>7$, os três números ficam um pouquinho **acima** de $\sqrt5$, $\sqrt6$ e $\sqrt7$.`,
        r`**Majorando a.** Como $\sqrt5<2{,}25$, então $a=\dfrac{1+\sqrt5}{2}<\dfrac{1+2{,}25}{2}=\dfrac{3{,}25}{2}=1{,}625$.`,
        r`**Minorando b.** Os quadrados acima passam de $6$ e de $7$ por muito pouco, então baixando um centésimo eles já ficam abaixo. Pelo quadrado da diferença: $2{,}44^2=(2{,}45-0{,}01)^2=6{,}0025-0{,}049+0{,}0001=5{,}9536<6$, e $2{,}64^2=(2{,}65-0{,}01)^2=7{,}0225-0{,}053+0{,}0001=6{,}9696<7$.`,
        r`Logo $\sqrt6>2{,}44$ e $\sqrt7>2{,}64$, e $b=\dfrac{\sqrt6+\sqrt7}{3}>\dfrac{2{,}44+2{,}64}{3}=\dfrac{5{,}08}{3}>1{,}69$.`,
        r`Juntando: $a<1{,}625<1{,}69<b$. O maior é $b$. (Os valores são $a\approx1{,}618$, a razão áurea, e $b\approx1{,}698$.)`,
      ],
      r`$2{,}25^2=5{,}0625$, $2{,}45^2=6{,}0025$ e $2{,}65^2=7{,}0225$. O maior é $b$: $a<1{,}625$ e $b>1{,}69$.`,
    ),
    q(
      r`Preencha a tabela e esboce os gráficos das funções $f(x)=x$ e $g(x)=x^2$ no intervalo $[0,1]$:

$$\begin{array}{c|c|c|c|c|c|c|c|c|c|c}x&0&0{,}1&0{,}125&0{,}2&0{,}25&0{,}5&0{,}6&0{,}75&0{,}8&1\\\hline x^2&0&&&&&&&&&1\end{array}$$

(Dica: identifique os valores de $x$ da tabela como as frações $\frac{1}{10}$, $\frac18$, $\frac15$, $\frac14$, $\frac12$, ... e calcule os seus quadrados.)`,
      [
        r`Com frações fica fácil: $\left(\tfrac{1}{10}\right)^2=\tfrac{1}{100}$, $\left(\tfrac18\right)^2=\tfrac{1}{64}$, $\left(\tfrac15\right)^2=\tfrac{1}{25}$, $\left(\tfrac14\right)^2=\tfrac{1}{16}$, $\left(\tfrac12\right)^2=\tfrac14$, $\left(\tfrac35\right)^2=\tfrac{9}{25}$, $\left(\tfrac34\right)^2=\tfrac{9}{16}$ e $\left(\tfrac45\right)^2=\tfrac{16}{25}$.`,
        r`$$\begin{array}{c|c|c}x&\text{fração}&x^2\\\hline 0&0&0\\0{,}1&\tfrac{1}{10}&0{,}01\\0{,}125&\tfrac18&0{,}015625\\0{,}2&\tfrac15&0{,}04\\0{,}25&\tfrac14&0{,}0625\\0{,}5&\tfrac12&0{,}25\\0{,}6&\tfrac35&0{,}36\\0{,}75&\tfrac34&0{,}5625\\0{,}8&\tfrac45&0{,}64\\1&1&1\end{array}$$`,
        r`**Esboço.** $f(x)=x$ é a reta diagonal de $(0,0)$ a $(1,1)$. $g(x)=x^2$ é um pedaço de parábola que sai de $(0,0)$ bem rente ao eixo $x$ e sobe cada vez mais rápido até $(1,1)$.`,
        r`Entre $0$ e $1$ a parábola fica sempre **abaixo** da reta: se $0<x<1$, então $x^2=x\cdot x<x\cdot1=x$. Elevar ao quadrado um número entre $0$ e $1$ o diminui. As duas curvas só se encontram em $x=0$ e $x=1$.`,
      ],
      r`$x^2$: $0$; $0{,}01$; $0{,}015625$; $0{,}04$; $0{,}0625$; $0{,}25$; $0{,}36$; $0{,}5625$; $0{,}64$; $1$. Em $[0,1]$ a parábola $x^2$ fica abaixo da reta $x$, tocando-a só em $0$ e $1$.`,
      {
        solutionPlot: {
          alt: "Reta y = x e parábola y = x² entre 0 e 1, com os pontos da tabela marcados sobre a parábola, que fica abaixo da reta e a encontra em 0 e em 1.",
          caption: "f(x) = x e g(x) = x² em [0, 1], com os pontos da tabela",
          x: [0, 1],
          y: [0, 1],
          curves: [
            { f: (x) => x, label: "f(x) = x", color: 1 },
            { f: (x) => x * x, label: "g(x) = x²", color: 2 },
          ],
          points: TABLE_X.map((x) => ({ x, y: x * x })),
        },
      },
    ),
    q(
      r`Verifique, e justifique, qual dos números abaixo é primo sem utilizar computadores:`,
      [
        r`Vamos eliminar os que têm divisor fácil de achar, usando os critérios de divisibilidade.`,
        r`**Número** $100107$: a soma dos algarismos é $1+0+0+1+0+7=9$, múltiplo de $3$. Então $100107$ é divisível por $3$ (e por $9$): $100107=9\cdot11123$. Não é primo.`,
        r`**Critério do 11:** some os algarismos alternando sinais, a partir da direita; se der múltiplo de $11$ (inclusive $0$), o número é divisível por $11$.`,
        r`**Número** $100111$: $1-1+1-0+0-1=0$. Divisível por $11$: $100111=11\cdot9101$. Não é primo.`,
        r`**Número** $100133$: $3-3+1-0+0-1=0$. Divisível por $11$: $100133=11\cdot9103$. Não é primo.`,
        r`**Número** $100109$: soma dos algarismos $11$ (não é múltiplo de $3$), não termina em $0$, $2$, $4$, $5$, $6$ ou $8$, e pelo critério do $11$ dá $9-0+1-0+0-1=9$ (não é múltiplo de $11$). Sobra ele: entre as alternativas, é o primo.`,
        r`Para ter certeza completa, bastaria testar os primos até $\sqrt{100109}\approx316$; nenhum divide $100109$, então ele é de fato primo.`,
      ],
      r`(B) $100109$. Os outros caem nos critérios: $100107$ é múltiplo de $3$, e $100111$ e $100133$ são múltiplos de $11$.`,
      { options: ["$100107$", "$100109$", "$100111$", "$100133$"] },
    ),
    q(
      r`Sejam $a$, $b$ e $c$ números primos distintos e considere os números $M$ e $N$ definidos através de suas fatorações em primos por: $$M=a^2b^3c\quad\text{e}\quad N=a^5bc^3$$ Calcule o maior número que divide $M$ e $N$ e o menor múltiplo entre eles.`,
      [
        r`Com as fatorações em primos em mãos: o **mdc** pega cada primo com o **menor** expoente que aparece, e o **mmc** pega cada primo com o **maior** expoente.`,
        r`Expoentes de $a$: $2$ em $M$ e $5$ em $N$. De $b$: $3$ e $1$. De $c$: $1$ e $3$.`,
        r`$\text{mdc}(M,N)=a^{\min(2,5)}\,b^{\min(3,1)}\,c^{\min(1,3)}=a^2bc$.`,
        r`$\text{mmc}(M,N)=a^{\max(2,5)}\,b^{\max(3,1)}\,c^{\max(1,3)}=a^5b^3c^3$.`,
        r`Conferindo com $\text{mdc}\cdot\text{mmc}=M\cdot N$: $a^2bc\cdot a^5b^3c^3=a^7b^4c^4$ e $a^2b^3c\cdot a^5bc^3=a^7b^4c^4$. ✓`,
      ],
      r`$\text{mdc}(M,N)=a^2bc$ e $\text{mmc}(M,N)=a^5b^3c^3$.`,
    ),
  ],
};
