import type { Exam, ExamQuestion } from "./types";

/**
 * P2 de 2025.2 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

/** f(x) = x³ − 3x² + 1, da questão 3 */
const f3 = (x: number) => x ** 3 - 3 * x * x + 1;

/** corda da questão 2: da proa do bote, em (8, 0), até a polia, em (0, 1) */
function rope(t: number): [number, number] {
  return [8 * (1 - t), t];
}

export const p2_2025_2: Exam = {
  slug: "p2-2025-2",
  title: "P2",
  semester: "2025.2",
  details: "Cálculo 1 (Veteranos), Segunda Prova",
  questions: [
    q(
      r`Seja $y=f(x)$ uma função derivável dada implicitamente pela equação $$x^2+xy+y^2=4.$$

(a) Encontre a derivada $dy/dx$ (como função de $x$ e $y$) por derivação implícita.

(b) Determine a equação da reta tangente no ponto $(2,\,0)$.`,
      [
        r`**(a)** Derive os dois lados em relação a $x$, lembrando que $y=y(x)$. O termo $xy$ pede a regra do produto: $(xy)'=y+xy'$. E $(y^2)'=2y\,y'$ pela regra da cadeia.`,
        r`$2x+y+x\,y'+2y\,y'=0\ \Rightarrow\ y'\,(x+2y)=-(2x+y)\ \Rightarrow\ \dfrac{dy}{dx}=-\dfrac{2x+y}{x+2y}$.`,
        r`**(b)** O ponto está na curva: $4+0+0=4$. ✓ A inclinação ali é $\dfrac{dy}{dx}=-\dfrac{4+0}{2+0}=-2$.`,
        r`Reta: $y=0-2(x-2)$, ou seja, $y=-2x+4$.`,
      ],
      r`(a) $\dfrac{dy}{dx}=-\dfrac{2x+y}{x+2y}$; (b) $y=-2x+4$`,
      { label: "Questão 1" },
    ),
    q(
      r`Um bote é puxado em direção ao ancoradouro por uma corda que está atada na proa do bote e que passa por uma polia sobre o ancoradouro (colocada $1\,\text{m}$ mais alto que a proa). Se a corda for puxada a uma taxa de $1\,\text{m/s}$, quão rápido se aproxima o bote do ancoradouro, quando ele estiver a $8\,\text{m}$ dele?`,
      [
        r`Monte o triângulo retângulo: $x$ é a distância horizontal do bote até o ancoradouro, o cateto vertical é $1$ (a altura da polia) e a hipotenusa é o comprimento $L$ da corda até a polia. Então $L^2=x^2+1$.`,
        r`A corda é puxada, então $L$ diminui: $\dfrac{dL}{dt}=-1\,\text{m/s}$. Queremos $\dfrac{dx}{dt}$.`,
        r`Derivando em $t$: $2L\,\dfrac{dL}{dt}=2x\,\dfrac{dx}{dt}$, ou seja, $\dfrac{dx}{dt}=\dfrac{L}{x}\,\dfrac{dL}{dt}$.`,
        r`Quando $x=8$: $L=\sqrt{64+1}=\sqrt{65}$. Então $\dfrac{dx}{dt}=\dfrac{\sqrt{65}}{8}\cdot(-1)\approx-1{,}008\,\text{m/s}$.`,
        r`O sinal negativo só diz que $x$ está diminuindo. O bote se aproxima a $\dfrac{\sqrt{65}}{8}\approx1{,}01\,\text{m/s}$, um pouco mais rápido que a corda, porque parte do puxão é "gasto" na direção vertical.`,
      ],
      r`O bote se aproxima a $\dfrac{\sqrt{65}}{8}\approx1{,}01\ \text{m/s}$`,
      {
        label: "Questão 2",
        statementPlot: {
          alt: "Esquema: o bote na superfície da água, a 8 m do ancoradouro, e a corda indo da proa até a polia, 1 m acima, formando um triângulo retângulo.",
          caption: "O bote em $(x,0)$, a polia $1\\,\\text{m}$ acima da proa e a corda de comprimento $L$.",
          x: [-1, 9],
          y: [-0.6, 2],
          curves: [
            { f: (x) => (x >= 0 && x <= 8 ? 0 : NaN), label: "x", color: 2 },
          ],
          paths: [
            { at: rope, t: [0, 1], color: 1 },
            { at: (t) => [0, t], t: [0, 1], color: 3 },
          ],
          points: [
            { x: 0, y: 1, label: "polia" },
            { x: 8, y: 0, label: "bote" },
            { x: 4, y: 0, label: "x" },
            { x: 4, y: 0.5, label: "L" },
          ],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Dada a função $f(x)=x^3-3x^2+1$, determine:

(a) Descreva o domínio da função $f$.

(b) Encontre as assíntotas horizontais e verticais, caso existam.

(c) Determine os intervalos de crescimento e decrescimento de $f$.

(d) Determine os pontos de inflexão e os intervalos de concavidade para cima e para baixo de $f$.

(e) Encontre os pontos de máximo e mínimo locais de $f$, caso existam.

(f) Use as informações acima para fazer um esboço do gráfico de $f$.`,
      [
        r`**(a)** É um polinômio: o domínio é $\mathbb R$.`,
        r`**(b)** Polinômio é contínuo em toda a reta, então **não há assíntota vertical**. E $f(x)\to+\infty$ quando $x\to+\infty$ e $f(x)\to-\infty$ quando $x\to-\infty$ (domina o $x^3$): **não há assíntota horizontal**.`,
        r`**(c)** $f'(x)=3x^2-6x=3x(x-2)$. É positiva para $x<0$, negativa entre $0$ e $2$, e positiva para $x>2$. Então $f$ é **crescente** em $(-\infty,0]$ e em $[2,+\infty)$, e **decrescente** em $[0,2]$.`,
        r`**(d)** $f''(x)=6x-6$, que troca de sinal em $x=1$. **Côncava para baixo** em $(-\infty,1)$ e **para cima** em $(1,+\infty)$. **Ponto de inflexão**: $(1,\,f(1))=(1,\,-1)$.`,
        r`**(e)** Em $x=0$, $f$ passa de crescente para decrescente: **máximo local** em $(0,\,1)$. Em $x=2$, passa de decrescente para crescente: **mínimo local** em $(2,\,-3)$, porque $f(2)=8-12+1=-3$. (Confere com $f''(0)=-6<0$ e $f''(2)=6>0$.)`,
        r`**(f)** Vem de $-\infty$ subindo, côncava para baixo, cruza o eixo perto de $x\approx-0{,}53$, chega ao máximo $(0,1)$, desce cruzando o eixo perto de $x\approx0{,}65$, passa pela inflexão $(1,-1)$, chega ao mínimo $(2,-3)$ e sobe para $+\infty$, cruzando o eixo de novo perto de $x\approx2{,}88$.`,
      ],
      r`(a) $\mathbb R$; (b) não há assíntotas; (c) crescente em $(-\infty,0]$ e $[2,\infty)$, decrescente em $[0,2]$; (d) inflexão em $(1,-1)$, côncava para baixo em $(-\infty,1)$ e para cima em $(1,\infty)$; (e) máximo local $(0,1)$ e mínimo local $(2,-3)$`,
      {
        label: "Questão 3",
        solutionPlot: {
          alt: "Gráfico de f(x) = x³ − 3x² + 1: sobe até o máximo (0, 1), desce passando pela inflexão (1, −1) até o mínimo (2, −3) e depois sobe.",
          caption: "Esboço de $f(x)=x^3-3x^2+1$, com o máximo, o mínimo e a inflexão marcados.",
          x: [-1.5, 3.5],
          y: [-4, 3],
          curves: [{ f: f3, label: "f(x)", color: 1 }],
          points: [
            { x: 0, y: 1, label: "máx (0, 1)" },
            { x: 1, y: -1, label: "inflexão (1, −1)" },
            { x: 2, y: -3, label: "mín (2, −3)" },
          ],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Calcule o limite $$\lim_{x\to\infty}x^3e^{-x^2}.$$`,
      [
        r`Reescreva como quociente: $x^3e^{-x^2}=\dfrac{x^3}{e^{x^2}}$. Fica $\dfrac\infty\infty$: dá para usar L'Hôpital.`,
        r`Uma vez: $\dfrac{3x^2}{2x\,e^{x^2}}=\dfrac{3x}{2e^{x^2}}$. Ainda $\dfrac\infty\infty$.`,
        r`De novo: $\dfrac{3}{4x\,e^{x^2}}\to0$, porque o denominador vai a $+\infty$.`,
        r`Intuição: a exponencial $e^{x^2}$ cresce muito mais rápido que qualquer potência de $x$.`,
      ],
      r`$0$`,
      { label: "Questão 4a" },
    ),
    q(
      r`Calcule o limite $$\lim_{x\to0^+}x^{\sen(x)}.$$`,
      [
        r`É uma indeterminação do tipo $0^0$. Escreva com exponencial: $x^{\sen x}=e^{\sen x\cdot\ln x}$, e calcule o limite do expoente.`,
        r`Separe: $\sen x\cdot\ln x=\dfrac{\sen x}{x}\cdot\left(x\ln x\right)$. O primeiro fator tende a $1$ (limite fundamental).`,
        r`Para o segundo, $x\ln x=\dfrac{\ln x}{1/x}$, do tipo $\dfrac{-\infty}{\infty}$. Por L'Hôpital: $\dfrac{1/x}{-1/x^2}=-x\to0$.`,
        r`Então o expoente tende a $1\cdot0=0$, e o limite é $e^0=1$.`,
      ],
      r`$1$`,
      { label: "Questão 4b" },
    ),
  ],
};
