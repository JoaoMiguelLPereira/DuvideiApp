import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2025.1 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const p1_2025_1: Exam = {
  slug: "p1-2025-1",
  title: "P1",
  semester: "2025.1",
  details: "Cálculo 1 (Veteranos), Primeira Prova",
  questions: [
    q(
      r`Um sistema em $15$ variáveis`,
      [
        r`**(A) é verdadeira.** Um sistema homogêneo sempre tem a solução nula, e tem infinitas quando o posto da matriz é menor que $15$. Com $17$ equações isso pode acontecer: por exemplo, se várias equações forem múltiplas umas das outras (no caso extremo, todas $0=0$).`,
        r`**(B) é falsa.** Com menos equações que variáveis, se houver solução, há infinitas. Mas pode não haver nenhuma: $x_1+\dots+x_{15}=0$ e $x_1+\dots+x_{15}=1$ juntas já são impossíveis.`,
        r`**(C) é falsa.** Mais equações que variáveis não impede solução: $18$ cópias de $x_1=0$ têm infinitas soluções.`,
        r`**(D) é falsa.** Sistema quadrado só tem solução única quando a matriz é invertível. Com $15$ equações iguais, por exemplo, não é.`,
      ],
      r`(A) homogêneo com $17$ equações pode ter infinitas soluções.`,
      {
        options: [
          r`homogêneo com $17$ equações pode ter infinitas soluções.`,
          r`com $10$ equações sempre tem infinitas soluções.`,
          r`com $18$ equações nunca tem solução.`,
          r`com $15$ equações sempre tem solução única.`,
          "Não sei",
        ],
      },
    ),
    q(
      r`Determine as assíntotas horizontais de $$f(x)=\frac{|x-4|}{3x-1}.$$`,
      [
        r`Assíntota horizontal vem dos limites em $+\infty$ e em $-\infty$. Por causa do módulo, eles podem ser diferentes.`,
        r`**Em $+\infty$:** para $x>4$, $|x-4|=x-4$. Então $f(x)=\dfrac{x-4}{3x-1}=\dfrac{1-\frac4x}{3-\frac1x}\to\dfrac13$.`,
        r`**Em $-\infty$:** para $x<4$, $|x-4|=4-x$. Então $f(x)=\dfrac{4-x}{3x-1}=\dfrac{\frac4x-1}{3-\frac1x}\to-\dfrac13$.`,
        r`Duas assíntotas horizontais: $y=\frac13$ (à direita) e $y=-\frac13$ (à esquerda). As alternativas com $x=\dots$ são retas verticais, não horizontais.`,
      ],
      r`(A) $y=\frac13$ e $y=-\frac13$`,
      {
        options: [
          r`$y=\frac13,\ y=-\frac13$`,
          r`$y=\frac13,\ x=-\frac13$`,
          r`$y=0$`,
          r`$x=1,\ x=-1$`,
        ],
      },
    ),
    q(
      r`A derivada da função $y=\big(\cos(e^x)+x\big)^2$ é:`,
      [
        r`Regra da cadeia por fora: $y=u^2$ com $u=\cos(e^x)+x$, então $y'=2u\cdot u'$.`,
        r`Derivada de dentro: $\big(\cos(e^x)\big)'=-\sen(e^x)\cdot e^x$ (cadeia de novo, porque o argumento é $e^x$), e $(x)'=1$. Logo $u'=-\sen(e^x)\,e^x+1$.`,
        r`$y'=2\big(\cos(e^x)+x\big)\big(-\sen(e^x)\,e^x+1\big)$. As outras alternativas esquecem o $e^x$ da cadeia interna ou o fator $2u$.`,
      ],
      r`(C) $2\big(\cos(e^x)+x\big)\big(-\sen(e^x)\,e^x+1\big)$`,
      {
        options: [
          r`$2\big(-\sen(e^x)+1\big)\big(-\cos(e^x)+0\big)$`,
          r`$-\sen(e^x)+1$`,
          r`$2\big(\cos(e^x)+x\big)\big(-\sen(e^x)\,e^x+1\big)$`,
          r`$2\big(-\sen(e^x)+1\big)$`,
        ],
      },
    ),
    q(
      r`Qual o valor da constante $c$ que torna a seguinte função contínua em $x=0$? $$f(x)=\begin{cases}\dfrac{1-\cos x}{\sen^2x}, & x\ne0\\[4pt] c, & x=0\end{cases}$$`,
      [
        r`Contínua em $0$ exige $c=f(0)=\displaystyle\lim_{x\to0}\frac{1-\cos x}{\sen^2x}$. Substituindo direto dá $\frac00$.`,
        r`Use $\sen^2x=1-\cos^2x=(1-\cos x)(1+\cos x)$.`,
        r`Para $x$ perto de $0$ (com $\cos x\ne1$): $\dfrac{1-\cos x}{(1-\cos x)(1+\cos x)}=\dfrac{1}{1+\cos x}\to\dfrac{1}{1+1}=\dfrac12$.`,
      ],
      r`(B) $c=\frac12$`,
      { options: [r`$1$`, r`$\frac12$`, r`$2$`, r`$0$`] },
    ),
    q(
      r`O deslocamento (em metros) de uma partícula movendo-se ao longo de uma reta é dado pela equação do movimento $s=1/t^2$. Quais as velocidades da partícula nos instantes $t=2$ e $t=3$?`,
      [
        r`A velocidade é a derivada do deslocamento: $s=t^{-2}$, então $v(t)=s'(t)=-2t^{-3}=-\dfrac{2}{t^3}$.`,
        r`$v(2)=-\dfrac{2}{8}=-\dfrac14$ e $v(3)=-\dfrac{2}{27}$.`,
        r`As duas são negativas: a partícula está voltando (o deslocamento diminui com o tempo).`,
      ],
      r`(C) $v(2)=-\frac14,\ v(3)=-\frac{2}{27}$`,
      {
        options: [
          r`$v(2)=-\frac14,\ v(3)=\frac{2}{27}$`,
          r`$v(2)=\frac14,\ v(3)=\frac{2}{27}$`,
          r`$v(2)=-\frac14,\ v(3)=-\frac{2}{27}$`,
          r`$v(2)=-4,\ v(3)=-27$`,
        ],
      },
    ),
    q(
      r`Sejam $T:\mathbb R^n\to\mathbb R^m$ uma transformação linear e $\{\vec u_1,\dots,\vec u_n\}$ uma base do $\mathbb R^n$. Defina $\vec v_i=T\vec u_i$ para $i=1,\dots,n$ e defina as matrizes $U$ e $V$ cujas colunas são, respectivamente, os vetores $\vec u_i$'s e $\vec v_i$'s. A matriz que representa $T$ é dada por:`,
      [
        r`Seja $A$ a matriz de $T$. Aplicar $A$ a cada coluna de $U$ dá a coluna correspondente de $V$: $A\vec u_i=\vec v_i$. Em forma de matriz, $AU=V$.`,
        r`Como os $\vec u_i$ formam uma base, $U$ é quadrada ($n\times n$) e invertível.`,
        r`Multiplicando $AU=V$ por $U^{-1}$ **pela direita**: $A=VU^{-1}$. (Pela esquerda não dá: $U^{-1}V$ nem tem o tamanho certo quando $m\ne n$.)`,
      ],
      r`(A) $VU^{-1}$`,
      { options: [r`$VU^{-1}$`, r`$U^{-1}V$`, r`$V^{-1}U$`, r`$UV^{-1}$`, "Não sei"] },
    ),
    q(
      r`Seja $A$ uma matriz $72\times62$. O intervalo dos possíveis valores para a dimensão $D$ do complemento ortogonal da Imagem de $A$ é:`,
      [
        r`$A$ leva $\mathbb R^{62}$ em $\mathbb R^{72}$, então a imagem é um subespaço de $\mathbb R^{72}$ e o complemento ortogonal também.`,
        r`$\dim(\operatorname{Im}A)+\dim(\operatorname{Im}A)^\perp=72$, logo $D=72-\operatorname{posto}(A)$.`,
        r`O posto vai de $0$ (matriz nula) até $62$ (o número de colunas, que é o menor lado). Então $D$ vai de $72-62=10$ até $72-0=72$.`,
      ],
      r`(A) $10\le D\le72$`,
      {
        options: [
          r`$10\le D\le72$`,
          r`$62\le D\le72$`,
          r`$10\le D\le62$`,
          r`$0\le D\le72$`,
          "Não sei",
        ],
      },
    ),
    q(
      r`Para quais $a\in\mathbb R$: $$\lim_{x\to a^+}\frac{x}{(x-2)(x+2)}=+\infty\,?$$`,
      [
        r`Um limite infinito só pode aparecer onde o denominador zera: $a=2$ ou $a=-2$. Em qualquer outro $a$ o limite é finito.`,
        r`**$a=2$, pela direita:** o numerador vai a $2>0$, $x-2\to0^+$ e $x+2\to4>0$. O denominador vai a $0^+$, então o quociente vai a $+\infty$. ✓`,
        r`**$a=-2$, pela direita:** o numerador vai a $-2<0$, $x-2\to-4<0$ e $x+2\to0^+$. O denominador vai a $0^-$ (negativo vezes positivo pequeno). Negativo sobre $0^-$ dá $+\infty$. ✓`,
        r`Os dois valores funcionam.`,
      ],
      r`(D) $a=2$ e $a=-2$`,
      {
        options: [r`Apenas $a=2$`, r`Nenhum valor de $a$`, r`Apenas $a=-2$`, r`$a=2$ e $a=-2$`],
      },
    ),
  ],
};
