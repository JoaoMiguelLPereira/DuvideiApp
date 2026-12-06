import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2026.1 de Pré-Cálculo da UFRJ. Os enunciados são os da prova; as
 * resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const preCalculo_p1_2026_1: Exam = {
  slug: "p1-2026-1",
  title: "P1",
  semester: "2026.1",
  details: "Pré-Cálculo, Primeira Prova",
  questions: [
    q(
      r`Seja $p_1=2$, o primeiro número primo; analogamente, $p_2=3$ é o segundo e, genericamente, $p_n$ é o $n$-ésimo número primo. Classifique em verdadeira ou falsa as afirmações abaixo:

(I) A soma dos 100 primeiros números primos é um número par.

(II) A soma $p_1+p_9+p_{10}$ é divisível por 3.`,
      [
        r`**(I) Falsa.** O único primo par é o $2$. Os outros $99$ primos entre os $100$ primeiros são ímpares.`,
        r`Soma de uma quantidade ímpar ($99$) de números ímpares é ímpar. Somando o $2$, continua ímpar. Então a soma dos 100 primeiros primos é **ímpar**.`,
        r`**(II) Verdadeira.** Os dez primeiros primos são $2,3,5,7,11,13,17,19,23,29$. Logo $p_9=23$ e $p_{10}=29$.`,
        r`$p_1+p_9+p_{10}=2+23+29=54=3\cdot18$, divisível por 3.`,
      ],
      r`(I) Falsa: a soma é ímpar. (II) Verdadeira: $2+23+29=54=3\cdot18$.`,
    ),
    q(
      r`Assinale o maior número:`,
      [
        r`Todos são positivos, então comparar os números é o mesmo que comparar os quadrados, e o quadrado tira a raiz: $(a\sqrt b)^2=a^2b$.`,
        r`$(3\sqrt{51})^2=9\cdot51=459$; $(4\sqrt{31})^2=16\cdot31=496$; $(5\sqrt{19})^2=25\cdot19=475$; $(6\sqrt{13})^2=36\cdot13=468$.`,
        r`O maior quadrado é $496$, de $4\sqrt{31}$.`,
      ],
      r`(B) $4\sqrt{31}$`,
      { options: [r`$3\sqrt{51}$`, r`$4\sqrt{31}$`, r`$5\sqrt{19}$`, r`$6\sqrt{13}$`] },
    ),
    q(
      r`Assinale uma aproximação para $\dfrac{2\sqrt3}{3\sqrt5}$:`,
      [
        r`Juntando as raízes: $\dfrac{2\sqrt3}{3\sqrt5}=\dfrac23\sqrt{\dfrac35}=\dfrac23\sqrt{0{,}6}$.`,
        r`$\sqrt{0{,}6}\approx0{,}77$, já que $0{,}77^2=0{,}5929$ e $0{,}78^2=0{,}6084$.`,
        r`$\dfrac23\cdot0{,}77\approx0{,}51$. Outro jeito: elevando ao quadrado, $\dfrac{4\cdot3}{9\cdot5}=\dfrac{12}{45}\approx0{,}267$, e $0{,}51^2=0{,}2601$ é o que mais se aproxima.`,
      ],
      r`(A) $0{,}51$`,
      { options: ["$0{,}51$", "$0{,}43$", "$0{,}65$", "$0{,}73$"] },
    ),
    q(
      r`A soma de dois números é igual a 6 e o produto deles é igual a 2. Quantos desses números são maiores que 5?`,
      [
        r`Dois números com soma $S=6$ e produto $P=2$ são as raízes de $t^2-St+P=0$, ou seja, $t^2-6t+2=0$.`,
        r`$t=\dfrac{6\pm\sqrt{36-8}}{2}=3\pm\sqrt7$.`,
        r`Como $2<\sqrt7<3$ (na verdade $\sqrt7\approx2{,}65$): $3+\sqrt7\approx5{,}65>5$ e $3-\sqrt7\approx0{,}35<5$. Só um deles passa de 5.`,
      ],
      r`(A) apenas um`,
      { options: ["apenas um", "ambos", "nenhum", "um deles é exatamente igual a 5"] },
    ),
    q(
      r`Você deposita 100 reais todo primeiro dia útil do mês em um investimento com uma taxa de juros mensal de 5%. Quanto você terá acumulado em 24 meses aproximadamente? Utilize que $1{,}05^6\approx1{,}34$.`,
      [
        r`Logo depois do 24º depósito, o primeiro rendeu 23 meses, o segundo 22, e assim por diante, até o último, que não rendeu nada: total $=100\left(1+1{,}05+1{,}05^2+\dots+1{,}05^{23}\right)$.`,
        r`É uma progressão geométrica de razão $1{,}05$ com $24$ termos: $1+1{,}05+\dots+1{,}05^{23}=\dfrac{1{,}05^{24}-1}{1{,}05-1}=\dfrac{1{,}05^{24}-1}{0{,}05}$.`,
        r`Pela dica: $1{,}05^{24}=\left(1{,}05^6\right)^4\approx1{,}34^4$. Como $1{,}34^2=1{,}7956$, vem $1{,}34^4\approx1{,}7956^2\approx3{,}224$.`,
        r`Total $\approx100\cdot\dfrac{3{,}224-1}{0{,}05}=100\cdot44{,}48\approx4448$ reais, ou seja, cerca de $4{,}4$ a $4{,}5$ mil reais. A única alternativa nessa faixa é $4480$ reais.`,
      ],
      r`(A) 4480 reais`,
      { options: ["4480 reais", "3360 reais", "5370 reais", "2790 reais"] },
    ),
    q(
      r`Considere a função $$f(x)=\frac{x-\frac1x}{1-\frac1x}$$ e assinale o valor de $f(1{,}5)$:`,
      [
        r`Multiplicando numerador e denominador por $x$: $f(x)=\dfrac{x^2-1}{x-1}=\dfrac{(x-1)(x+1)}{x-1}=x+1$, para $x\ne0$ e $x\ne1$.`,
        r`$f(1{,}5)=1{,}5+1=2{,}5=\dfrac52$.`,
        r`Conferindo direto: numerador $1{,}5-\dfrac{1}{1{,}5}=\dfrac32-\dfrac23=\dfrac56$; denominador $1-\dfrac23=\dfrac13$; razão $\dfrac56\cdot3=\dfrac52$. ✓`,
      ],
      r`(A) $\dfrac52$`,
      { options: [r`$\dfrac52$`, r`$\dfrac32$`, r`$-\dfrac32$`, r`$-\dfrac52$`] },
    ),
    q(
      r`Um terreno retangular, cujo comprimento é 10 metros maior que a largura, possui $200\ \text{m}^2$ de área. Assinale o valor do seu perímetro, em metros:`,
      [
        r`Largura $x$ e comprimento $x+10$: $x(x+10)=200$, ou seja, $x^2+10x-200=0$.`,
        r`$x=\dfrac{-10\pm\sqrt{100+800}}{2}=\dfrac{-10\pm30}{2}$. Só a raiz positiva serve: $x=10$. Comprimento: $20$.`,
        r`Perímetro: $2(10+20)=60\ \text{m}$.`,
      ],
      r`(A) $60$`,
      { options: ["$60$", "$55$", "$65$", "$50$"] },
    ),
    q(
      r`O gráfico de um polinômio do segundo grau, $p(x)=ax^2+bx+c$, passa pelos pontos $(-1,24)$, $(1,8)$ e $(2,3)$. Assinale a soma das raízes de $p$:`,
      [
        r`Substituindo os pontos: $a-b+c=24$, $a+b+c=8$ e $4a+2b+c=3$.`,
        r`Subtraindo as duas primeiras: $2b=-16$, então $b=-8$, e $a+c=16$.`,
        r`Na terceira: $4a-16+c=3$, ou seja, $4a+c=19$. Tirando $a+c=16$: $3a=3$, logo $a=1$ e $c=15$.`,
        r`$p(x)=x^2-8x+15=(x-3)(x-5)$: raízes $3$ e $5$, soma $8$. (Direto: a soma das raízes é $-\dfrac ba=8$.)`,
      ],
      r`(A) $8$`,
      { options: ["$8$", r`$2\sqrt3$`, r`$-1-\sqrt2$`, "$23$"] },
    ),
    q(
      r`A figura abaixo mostra os gráficos das funções $f(x)=x+\dfrac1x$, $g(x)=\sqrt x+\dfrac{1}{\sqrt x}$, $h(x)=x+\dfrac{1}{\sqrt x}$ e $r(x)=\sqrt x+\dfrac1x$, no intervalo $[0{,}5;\ 1{,}2]$. Assinale o gráfico da função $g$:`,
      [
        r`As quatro funções valem $2$ em $x=1$: é o ponto onde as curvas se cruzam. Para separar, olhe a ponta esquerda, $x=0{,}5$, onde $\sqrt{0{,}5}\approx0{,}71$ e $\dfrac{1}{\sqrt{0{,}5}}\approx1{,}41$.`,
        r`$r(0{,}5)\approx0{,}71+2=2{,}71$; $f(0{,}5)=0{,}5+2=2{,}5$; $g(0{,}5)\approx0{,}71+1{,}41=2{,}12$; $h(0{,}5)\approx0{,}5+1{,}41=1{,}91$.`,
        r`Na figura, em $x=0{,}5$ a ordem de cima para baixo é $g_1$, $g_2$, $g_3$, $g_4$. Então $g_1=r$, $g_2=f$, $g_3=g$ e $g_4=h$.`,
        r`Confere com outra propriedade: $g(x)=\sqrt x+\dfrac{1}{\sqrt x}\ge2$ para todo $x>0$ (soma de um número positivo com o inverso), com igualdade só em $x=1$. Por isso $g_3$ é a curva mais "achatada", que encosta em $2$ por cima.`,
      ],
      r`(A) $g_3$`,
      {
        statementPlot: {
          alt: "Quatro curvas entre x = 0,5 e 1,2, todas passando por (1, 2). Em x = 0,5, de cima para baixo: g1 perto de 2,7, g2 em 2,5, g3 perto de 2,1 e g4 perto de 1,9.",
          caption: "Gráficos de g₁, g₂, g₃ e g₄ no intervalo [0,5; 1,2]",
          x: [0.5, 1.2],
          y: [1.8, 2.8],
          curves: [
            { f: (x) => Math.sqrt(x) + 1 / x, label: "g₁", color: 3, dashed: true },
            { f: (x) => x + 1 / x, label: "g₂", color: 1 },
            { f: (x) => Math.sqrt(x) + 1 / Math.sqrt(x), label: "g₃", color: 2, dashed: true },
            { f: (x) => x + 1 / Math.sqrt(x), label: "g₄", color: 3 },
          ],
          points: [{ x: 1, y: 2 }],
        },
        options: ["$g_3$", "$g_2$", "$g_1$", "$g_4$"],
      },
    ),
    q(
      r`Em uma pequena cidade, três ônibus, $A$, $B$ e $C$, fazem seus trajetos circulares em $30$, $42$ e $70$ minutos, saindo da estação rodoviária no centro da cidade e servindo às regiões norte, sul e oeste, respectivamente. Os ônibus começam a circular simultaneamente às seis da manhã e nenhum ônibus sai mais da estação depois das onze da noite. Quantas vezes, entre 6:01 e 23:00, esses três ônibus se reencontram simultaneamente na estação?`,
      [
        r`Cada ônibus está na estação nos múltiplos do seu período, contados a partir das 6:00. Os três estão juntos nos múltiplos comuns de $30$, $42$ e $70$: a cada $\text{mmc}(30,42,70)$ minutos.`,
        r`$30=2\cdot3\cdot5$, $42=2\cdot3\cdot7$, $70=2\cdot5\cdot7$. O mmc pega cada fator uma vez: $2\cdot3\cdot5\cdot7=210$ minutos, ou seja, $3$ h $30$ min.`,
        r`Encontros depois das 6:00: 9:30, 13:00, 16:30, 20:00 e 23:30. O de 23:30 já passa das 23:00 (e nenhum ônibus sai depois das onze).`,
        r`Entre 6:01 e 23:00 são $4$ encontros.`,
      ],
      r`(A) $4$`,
      { options: ["$4$", "$3$", "$2$", "$5$"] },
    ),
  ],
};
