import type { Exam, ExamQuestion } from "./types";

/**
 * Prova final de 2022.2 de Cálculo I (turma de veteranos) da UFRJ. Os
 * enunciados são os da prova; as resoluções são nossas. Ainda sem o PDF
 * oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const pf_2022_2: Exam = {
  slug: "pf-2022-2",
  title: "PF",
  semester: "2022.2",
  details: "Cálculo 1 (Veteranos), Prova Final",
  questions: [
    q(
      r`A reta $y=3x-1$ é tangente ao gráfico da função $y=f(x)$ no ponto $(1,\,2)$ e, além disso, intersepta o mesmo gráfico no ponto $(3,\,f(3))$. O valor de $f(3)$ é:`,
      [
        r`O ponto $(3,\,f(3))$ está no gráfico **e** na reta. Então ele satisfaz a equação da reta: $f(3)=3\cdot3-1=8$.`,
        r`(A informação de tangência em $(1,2)$ não é necessária para esta conta; ela só confirma que a reta toca o gráfico ali: $3\cdot1-1=2$.)`,
      ],
      r`(A) $8$`,
      { label: "Questão 1.1", options: [r`$8$`, r`$6$`, r`$5$`, r`$4$`] },
    ),
    q(
      r`Seja $f:[1,4]\to\mathbb R$ tal que $0<f(1)<f(4)$, $f(3)<0$, $f'(3)=0$ e $f''(x)>0$ em $(1,4)$. Julgue cada afirmação como verdadeira ou falsa:

(a) $f$ tem exatamente duas raízes e seu valor mínimo absoluto é $f(3)$.

(b) $f$ tem pelo menos duas raízes.

(c) $f$ assume seu valor mínimo absoluto em dois pontos distintos, sendo esse valor igual a $f(3)$.

(d) $f'$ é decrescente em $(1,4)$.`,
      [
        r`$f''>0$ quer dizer que $f'$ é **crescente** e o gráfico é côncavo para cima. Como $f'(3)=0$, temos $f'<0$ antes de $3$ e $f'>0$ depois: $f$ desce até $x=3$ e sobe depois. O mínimo absoluto é $f(3)$, e é atingido **só** em $x=3$.`,
        r`**Raízes:** $f(1)>0$ e $f(3)<0$ dão uma raiz em $(1,3)$; $f(3)<0$ e $f(4)>0$ dão outra em $(3,4)$ (Teorema do Valor Intermediário). Como $f$ é estritamente decrescente em $[1,3]$ e estritamente crescente em $[3,4]$, cada trecho tem só uma: **exatamente duas** raízes.`,
        r`**(a) Verdadeira**, pelo que vimos.`,
        r`**(b) Verdadeira** também: "exatamente duas" implica "pelo menos duas". (A (a) diz mais, mas as duas estão certas.)`,
        r`**(c) Falsa:** o mínimo é atingido num ponto só, $x=3$.`,
        r`**(d) Falsa:** $f''>0$ quer dizer que $f'$ é **crescente**.`,
      ],
      r`(a) V; (b) V; (c) F; (d) F`,
      { label: "Questão 1.2" },
    ),
    q(
      r`O valor de $$\lim_{x\to1^+}\frac{1}{(x-1)^2}\int_1^x\sen(t-1)\,\ln\!\left(t+e^3-1\right)dt$$ é:`,
      [
        r`Em $x=1$ a integral vale $0$ (intervalo de tamanho zero) e $(x-1)^2$ também: indeterminação $\frac00$.`,
        r`L'Hôpital, derivando a integral pelo Teorema Fundamental: $\displaystyle\lim_{x\to1^+}\frac{\sen(x-1)\,\ln\!\left(x+e^3-1\right)}{2(x-1)}$.`,
        r`Separe: $\dfrac{\sen(x-1)}{x-1}\to1$ (limite fundamental) e $\ln\!\left(x+e^3-1\right)\to\ln\!\left(e^3\right)=3$.`,
        r`O limite é $\dfrac{1\cdot3}{2}=\dfrac32$.`,
      ],
      r`(B) $3/2$`,
      { label: "Questão 1.3", options: [r`$1/2$`, r`$3/2$`, r`$2$`, r`$3$`] },
    ),
    q(
      r`Seja $R$ a região finita do plano delimitada pelas curvas $y=x^2$ e $y=1$. O volume do sólido de revolução obtido ao girar a região $R$ em torno da reta $x=2$ é representado pela expressão integral:`,
      [
        r`A região vai de $x=-1$ a $x=1$, entre a parábola e $y=1$. O eixo de rotação é **vertical** ($x=2$), então use fatias horizontais (em $y$, de $0$ a $1$).`,
        r`Na altura $y$, a fatia vai de $x=-\sqrt y$ a $x=\sqrt y$. As distâncias até $x=2$ são $2+\sqrt y$ (raio externo, a ponta da esquerda) e $2-\sqrt y$ (raio interno).`,
        r`$V=\pi\displaystyle\int_0^1\left[(2+\sqrt y)^2-(2-\sqrt y)^2\right]dy$. Expandindo, $(2+\sqrt y)^2-(2-\sqrt y)^2=8\sqrt y$.`,
        r`$V=8\pi\displaystyle\int_0^1\sqrt y\,dy$ (que vale $\frac{16\pi}{3}$).`,
      ],
      r`(B) $8\pi\displaystyle\int_0^1\sqrt y\,dy$`,
      {
        label: "Questão 1.4",
        options: [
          r`$\pi\displaystyle\int_0^1\left(2-\sqrt y\right)^2dy$`,
          r`$8\pi\displaystyle\int_0^1\sqrt y\,dy$`,
          r`$\pi\displaystyle\int_0^1\left(2+\sqrt y\right)^2dy$`,
          r`$8\pi\displaystyle\int_0^2\sqrt y\,dy$`,
        ],
      },
    ),
    q(
      r`Sejam $$I=\int_0^1\frac{\ln(x)}{x}\,dx\quad\text{e}\quad J=\int_0^{+\infty}\frac{1}{x^2+3x+2}\,dx.$$ Assinale a afirmação correta:`,
      [
        r`**$I$:** com $u=\ln x$, a primitiva é $\dfrac{(\ln x)^2}{2}$. Em $x=1$ vale $0$, mas quando $x\to0^+$, $(\ln x)^2\to+\infty$. Então $I=-\infty$: **diverge**.`,
        r`**$J$:** $x^2+3x+2=(x+1)(x+2)$ e $\dfrac{1}{(x+1)(x+2)}=\dfrac{1}{x+1}-\dfrac{1}{x+2}$. A primitiva é $\ln\dfrac{x+1}{x+2}$, que tende a $\ln1=0$ no infinito e vale $\ln\frac12$ em $0$.`,
        r`$J=0-\ln\frac12=\ln2$: **converge**.`,
      ],
      r`(C) $I$ é divergente e $J$ é convergente`,
      {
        label: "Questão 1.5",
        options: [
          r`$I$ é convergente e $J$ é divergente.`,
          r`$I$ e $J$ são convergentes.`,
          r`$I$ é divergente e $J$ é convergente.`,
          r`$I$ e $J$ são divergentes.`,
        ],
      },
    ),
    q(
      r`Sejam $a,\,b\in\mathbb R$ e considere a função $$f(x)=\begin{cases}\dfrac{2x^3-16}{(x^2+1)(x-a)}, & x\ne a\\[8pt] b, & x=a\end{cases}$$

(a) Determine para quais valores de $a$ a função $f$ possui, pelo menos, uma assíntota vertical.

(b) Determine as assíntotas horizontais de $f$, caso existam.

(c) Determine quais valores de $a$ e $b$ tornam a função $f$ contínua em todos os reais.`,
      [
        r`Fatore o numerador: $2x^3-16=2(x^3-8)=2(x-2)(x^2+2x+4)$. E $x^2+1$ nunca zera. O único candidato a assíntota vertical é $x=a$.`,
        r`**(a)** Se $a\ne2$, o numerador não zera em $x=a$ e o denominador sim: $f$ explode, e $x=a$ é assíntota vertical. Se $a=2$, o fator $(x-2)$ cancela e o limite em $2$ é finito. Logo há assíntota vertical **para todo $a\ne2$**.`,
        r`**(b)** Em cima e embaixo o grau é $3$; os coeficientes de $x^3$ são $2$ e $1$. Então $f(x)\to2$ quando $x\to\pm\infty$: assíntota horizontal $y=2$ (para qualquer $a$).`,
        r`**(c)** Fora de $x=a$, $f$ já é contínua. Em $x=a$, o limite só é finito se $a=2$. Aí $f(x)=\dfrac{2(x^2+2x+4)}{x^2+1}$ para $x\ne2$, e o limite em $2$ é $\dfrac{2\cdot12}{5}=\dfrac{24}{5}$. Para ser contínua, $b=f(2)=\dfrac{24}{5}$.`,
      ],
      r`(a) $a\ne2$; (b) $y=2$; (c) $a=2$ e $b=\frac{24}{5}$`,
      { label: "Questão 2" },
    ),
    q(
      r`Considere a curva no plano cartesiano que satisfaz $x^2-5xe^y+3e^{2y}+1=0$. Sabendo que $y$ está definida implicitamente como função de $x$ numa vizinhança do ponto $(1,\,0)$, determine o valor de $y'(1)$.`,
      [
        r`Confirme o ponto: $1-5+3+1=0$. ✓`,
        r`Derive dos dois lados, com $y=y(x)$: $2x-\left(5e^y+5xe^y\,y'\right)+6e^{2y}\,y'=0$. (O $5xe^y$ pede regra do produto; o $e^{2y}$, regra da cadeia.)`,
        r`Em $(1,0)$, onde $e^0=1$: $2-5-5y'+6y'=0$, ou seja, $y'-3=0$.`,
        r`$y'(1)=3$.`,
      ],
      r`$y'(1)=3$`,
      { label: "Questão 3" },
    ),
    q(
      r`Considere uma reta vertical (paralela ao eixo $OY$) que intercepta os gráficos $$y=\frac{x^2+1}{x}\quad\text{e}\quad y=-3x$$ nos pontos $P$ e $Q$, respectivamente. Sabendo que o comprimento $L$ do segmento $\overline{PQ}$ é o menor possível, determine o valor de $L$.`,
      [
        r`A reta é $x=a$, com $a\ne0$. O comprimento é a distância vertical: $L(a)=\left|\dfrac{a^2+1}{a}-(-3a)\right|=\left|a+\dfrac1a+3a\right|=\left|4a+\dfrac1a\right|$.`,
        r`Como $4a+\frac1a$ é ímpar, o módulo dá o mesmo valor em $a$ e em $-a$ ($L(-a)=L(a)$), então basta olhar $a>0$: $L(a)=4a+\dfrac1a$.`,
        r`$L'(a)=4-\dfrac{1}{a^2}=0\Rightarrow a^2=\dfrac14\Rightarrow a=\dfrac12$. É mínimo: $L''=\frac{2}{a^3}>0$.`,
        r`$L\!\left(\tfrac12\right)=2+2=4$.`,
      ],
      r`$L=4$, nas retas $x=\pm\frac12$`,
      { label: "Questão 4" },
    ),
    q(
      r`Calcule a integral indefinida $$\int(x+1)\cos\!\left(x^2+2x+5\right)dx.$$`,
      [
        r`A derivada de dentro é $\left(x^2+2x+5\right)'=2x+2=2(x+1)$, que aparece (quase) inteira fora.`,
        r`Substituição $u=x^2+2x+5$, $du=2(x+1)\,dx$: $\displaystyle\int\cos u\,\frac{du}{2}=\frac{\sen u}{2}+C$.`,
      ],
      r`$\dfrac12\sen\!\left(x^2+2x+5\right)+C$`,
      { label: "Questão 5a" },
    ),
    q(
      r`Calcule a integral indefinida $$\int x\arctan\!\left(\frac1x\right)dx.$$`,
      [
        r`Por partes, derivando o arco tangente: $u=\arctan\!\left(\frac1x\right)$, $dv=x\,dx$, então $v=\dfrac{x^2}{2}$.`,
        r`$du=\dfrac{1}{1+\frac{1}{x^2}}\cdot\left(-\dfrac{1}{x^2}\right)dx=-\dfrac{1}{x^2+1}\,dx$.`,
        r`$\displaystyle\int x\arctan\!\left(\tfrac1x\right)dx=\frac{x^2}{2}\arctan\!\left(\tfrac1x\right)+\frac12\int\frac{x^2}{x^2+1}\,dx$.`,
        r`Como $\dfrac{x^2}{x^2+1}=1-\dfrac{1}{x^2+1}$, a última integral é $x-\arctan x$.`,
        r`Resultado: $\dfrac{x^2}{2}\arctan\!\left(\dfrac1x\right)+\dfrac{x-\arctan x}{2}+C$.`,
      ],
      r`$\dfrac{x^2}{2}\arctan\!\left(\dfrac1x\right)+\dfrac{x}{2}-\dfrac{\arctan x}{2}+C$`,
      { label: "Questão 5b" },
    ),
  ],
};
