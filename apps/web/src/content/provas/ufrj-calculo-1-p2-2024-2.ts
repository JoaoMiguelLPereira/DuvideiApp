import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * P2 de 2024.2 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; os gráficos foram redesenhados e as resoluções são nossas. Ainda
 * sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

/** Gráfico pequeno de alternativa: sem legenda, com a descrição em `alt`. */
function mini(alt: string, plot: Omit<Plot, "alt" | "caption" | "hideLegend">): Plot {
  return { alt, caption: "", hideLegend: true, ...plot };
}

/** f fora das assíntotas em x = ±1 */
const offAsymptotes = (f: (x: number) => number) => (x: number) =>
  Math.abs(Math.abs(x) - 1) < 0.02 ? NaN : f(x);

/** a mesma janela para os cinco gráficos da questão 8 */
const window8 = { x: [-3, 3] as [number, number], y: [-4, 4] as [number, number] };

export const p2_2024_2: Exam = {
  slug: "p2-2024-2",
  title: "P2",
  semester: "2024.2",
  details: "Cálculo 1 (Veteranos), Segunda Prova",
  questions: [
    q(
      r`A $50^{\text a}$ derivada de $y=\cos(2x)$ é:`,
      [
        r`Cada derivada multiplica por $2$ (regra da cadeia) e gira o ciclo $\cos\to-\sen\to-\cos\to\sen\to\cos$, que se repete a cada $4$ derivadas.`,
        r`$y'=-2\sen2x$, $y''=-4\cos2x$, $y'''=8\sen2x$, $y^{(4)}=16\cos2x$. Ou seja, $y^{(n)}=2^n\times$(o termo do ciclo na posição $n$).`,
        r`$50=4\cdot12+2$: a $50^{\text a}$ derivada cai na mesma posição da $2^{\text a}$, que é $-\cos2x$.`,
        r`Logo $y^{(50)}=-2^{50}\cos(2x)$.`,
      ],
      r`(A) $-2^{50}\cos(2x)$`,
      {
        options: [
          r`$-2^{50}\cos(2x)$`,
          r`$100\cos(2x)$`,
          r`$2^{50}\sen(2x)$`,
          r`$-100\sen(2x)$`,
          r`$2^{50}\cos(2x)$`,
        ],
      },
    ),
    q(
      r`Encontre o valor de $$\lim_{x\to+\infty}\frac{\ln\sqrt x}{\sqrt{x+1}}.$$`,
      [
        r`Simplifique o numerador: $\ln\sqrt x=\frac12\ln x$. Fica $\dfrac{\frac12\ln x}{\sqrt{x+1}}$, do tipo $\dfrac\infty\infty$.`,
        r`L'Hôpital: $\dfrac{\frac{1}{2x}}{\frac{1}{2\sqrt{x+1}}}=\dfrac{\sqrt{x+1}}{x}$, que tende a $0$ (o denominador cresce como $x$ e o numerador só como $\sqrt x$).`,
        r`Intuição: o logaritmo cresce mais devagar que qualquer potência de $x$, até $\sqrt x$.`,
      ],
      r`(A) $0$`,
      { options: [r`$0$`, r`$1$`, r`$2$`, r`$-1$`, r`$1/2$`] },
    ),
    q(
      r`Encontre o valor de $$\lim_{x\to0}\frac{1-\cos x}{x^2}.$$`,
      [
        r`Substituindo dá $\frac00$. Multiplique em cima e embaixo por $1+\cos x$: $\dfrac{1-\cos^2x}{x^2(1+\cos x)}=\dfrac{\sen^2x}{x^2}\cdot\dfrac{1}{1+\cos x}$.`,
        r`Pelo limite fundamental, $\left(\dfrac{\sen x}{x}\right)^2\to1$, e $\dfrac{1}{1+\cos x}\to\dfrac12$.`,
        r`O limite é $1\cdot\frac12=\frac12$. (Por L'Hôpital duas vezes também dá: $\frac{\sen x}{2x}\to\frac{\cos x}{2}\to\frac12$.)`,
      ],
      r`(A) $1/2$`,
      { options: [r`$1/2$`, r`$1$`, r`$2$`, r`$-1$`, r`$0$`] },
    ),
    q(
      r`A derivada da função $f(x)=\dfrac{1}{x+1}$ é:`,
      [
        r`Escreva $f(x)=(x+1)^{-1}$. Pela regra da cadeia (ou da potência): $f'(x)=-1\cdot(x+1)^{-2}\cdot1$.`,
        r`$f'(x)=\dfrac{-1}{(x+1)^2}$. O sinal negativo faz sentido: $\frac{1}{x+1}$ é decrescente em cada pedaço do domínio.`,
      ],
      r`(B) $\dfrac{-1}{(x+1)^2}$`,
      {
        options: [
          r`$\dfrac{1}{(x+1)^2}$`,
          r`$\dfrac{-1}{(x+1)^2}$`,
          r`$\dfrac{1}{x+1}$`,
          r`$1$`,
          r`$\dfrac{2x+1}{(x+1)^2}$`,
        ],
      },
    ),
    q(
      r`Considere a equação $x^3+e^x=0$. Use o teorema do valor intermediário e o teorema do valor médio para classificar as afirmações em verdadeiras e falsas:

1. Existe uma solução no intervalo $[-1,0]$.

2. Existem duas soluções da equação em $\mathbb R$.

3. Existe uma única solução da equação em $\mathbb R$.`,
      [
        r`Seja $g(x)=x^3+e^x$, contínua em toda a reta.`,
        r`**1 é verdadeira** (Valor Intermediário): $g(-1)=-1+e^{-1}\approx-0{,}63<0$ e $g(0)=0+1=1>0$. Então $g$ zera em algum ponto de $[-1,0]$.`,
        r`**Unicidade** (Valor Médio / Rolle): se houvesse duas raízes $a<b$, existiria $c$ entre elas com $g'(c)=0$. Mas $g'(x)=3x^2+e^x>0$ sempre. Então não há duas raízes.`,
        r`**2 é falsa** e **3 é verdadeira**: V-F-V.`,
      ],
      r`(A) V-F-V`,
      { options: ["V-F-V", "V-F-F", "F-V-F", "F-F-F", "V-V-F"] },
    ),
    q(
      r`Considere $V=-x^3+bx^2+2$ definida para $x>0$. Para quais valores de $b$ a função $V(x)$ tem um máximo?`,
      [
        r`$V'(x)=-3x^2+2bx=x\,(2b-3x)$. Para $x>0$, ela só zera em $x=\dfrac{2b}{3}$, e esse ponto só está no domínio se $b>0$.`,
        r`**Se $b>0$:** $V'>0$ antes de $\frac{2b}{3}$ e $V'<0$ depois. É um máximo (confere: $V''\!\left(\frac{2b}3\right)=-4b+2b=-2b<0$).`,
        r`**Se $b\le0$:** $V'(x)=x(2b-3x)<0$ para todo $x>0$. $V$ é sempre decrescente em $(0,\infty)$ e, como o intervalo é aberto em $0$, nunca atinge um máximo.`,
      ],
      r`(A) $b>0$`,
      { options: [r`$b>0$`, r`$b=2$`, r`$b=-2$`, r`$b<0$`, r`$-1<b<1$`] },
    ),
    q(
      r`Se a função $g$ é a inversa da função $f$, então vale a relação $g(f(x))=x$, para todo $x\in\operatorname{Dom}(f)$. Seja $f(x)=x^5+3x$ e $g$ a função inversa de $f$. Observando que $f(1)=4$, responda quanto vale $g'(4)$.`,
      [
        r`Derive $g(f(x))=x$ pela regra da cadeia: $g'(f(x))\cdot f'(x)=1$, ou seja, $g'(f(x))=\dfrac{1}{f'(x)}$.`,
        r`Em $x=1$, como $f(1)=4$: $g'(4)=\dfrac{1}{f'(1)}$.`,
        r`$f'(x)=5x^4+3$, então $f'(1)=8$ e $g'(4)=\dfrac18$.`,
      ],
      r`(A) $\dfrac18$`,
      {
        options: [r`$\dfrac18$`, r`$8$`, r`$28$`, r`$\dfrac{1}{28}$`, r`$\dfrac{1}{128}$`],
      },
    ),
    q(
      r`Considere uma função $f(x)$, onde $f'(x)=-\dfrac{2x}{(x^2-1)^2}$ e $f''(x)=\dfrac{2+6x^2}{(x^2-1)^3}$. Assinale a opção que corresponde ao gráfico de $f(x)$.`,
      [
        r`As derivadas não existem em $x=\pm1$: é ali que ficam as assíntotas verticais. Agora leia os sinais.`,
        r`**Crescimento:** o denominador de $f'$ é sempre positivo, então $f'$ tem o sinal de $-2x$. $f$ **cresce** para $x<0$ e **decresce** para $x>0$ (fora de $\pm1$).`,
        r`**Concavidade:** o numerador de $f''$ é sempre positivo, então $f''$ tem o sinal de $(x^2-1)^3$. **Côncava para cima** fora de $[-1,1]$ e **para baixo** entre $-1$ e $1$.`,
        r`Juntando: os dois ramos de fora são côncavos para cima (o da esquerda sobe para $+\infty$ em $-1$, o da direita desce de $+\infty$ depois de $1$), e o do meio é um "$\cap$" com máximo em $x=0$, descendo para $-\infty$ nas duas assíntotas.`,
        r`É o gráfico II. (É o de $f(x)=\dfrac{1}{x^2-1}$, que tem exatamente essa derivada.)`,
      ],
      r`(A) II`,
      {
        options: ["II", "I", "III", "IV", "V"],
        figures: [
          {
            label: "I",
            plot: mini("Uma só assíntota vertical, em x = 1: à esquerda, a curva desce para −∞; à direita, desce de +∞.", {
              ...window8,
              curves: [{ f: (x) => (Math.abs(x - 1) < 0.02 ? NaN : 1 / (x - 1)), label: "I", color: 1 }],
            }),
          },
          {
            label: "II",
            plot: mini("Assíntotas em x = −1 e x = 1. Os ramos de fora ficam acima do eixo e sobem para +∞ perto das assíntotas; o do meio é um arco virado para baixo, abaixo do eixo, que desce para −∞ nas duas assíntotas.", {
              ...window8,
              curves: [{ f: offAsymptotes((x) => 1 / (x * x - 1)), label: "II", color: 1 }],
            }),
          },
          {
            label: "III",
            plot: mini("Assíntotas em x = −1 e x = 1. O ramo da esquerda sobe para +∞; o do meio sobe de −∞ a +∞; o da direita sobe de −∞ em direção a 0.", {
              ...window8,
              curves: [{ f: offAsymptotes((x) => -x / (x * x - 1)), label: "III", color: 1 }],
            }),
          },
          {
            label: "IV",
            plot: mini("Assíntotas em x = −1 e x = 1. Os ramos de fora ficam abaixo do eixo e descem para −∞ perto das assíntotas; o do meio é um U acima do eixo.", {
              ...window8,
              curves: [{ f: offAsymptotes((x) => 1 / (1 - x * x)), label: "IV", color: 1 }],
            }),
          },
          {
            label: "V",
            plot: mini("Assíntotas em x = −1 e x = 1. Os três ramos ficam acima do eixo e sobem para +∞ perto das assíntotas.", {
              ...window8,
              curves: [{ f: offAsymptotes((x) => 1 / (x * x - 1) ** 2), label: "V", color: 1 }],
            }),
          },
        ],
      },
    ),
    q(
      r`Use a derivação implícita para encontrar a reta tangente à elipse $x^2+xy+y^2=1$ no ponto $(1,\,-1)$.`,
      [
        r`O ponto está na curva: $1-1+1=1$. ✓`,
        r`Derivando: $2x+y+x\,y'+2y\,y'=0$, então $y'=-\dfrac{2x+y}{x+2y}$.`,
        r`Em $(1,-1)$: $y'=-\dfrac{2-1}{1-2}=-\dfrac{1}{-1}=1$.`,
        r`Reta: $y=-1+1\cdot(x-1)=x-2$.`,
      ],
      r`(A) $y=x-2$`,
      { options: [r`$y=x-2$`, r`$y=2x-3$`, r`$y=-x$`, r`$y=x+2$`, r`$y=-2x+1$`] },
    ),
    q(
      r`Considere $$f(x)=\begin{cases}\sen(\alpha x), & \text{se } x<0\\[2pt] x^2-\frac{\pi}{2}x, & \text{se } 0\le x\le\frac\pi2\\[2pt] \arctan(x-\beta), & \text{se } x>\frac\pi2\end{cases}$$ Para quais valores das constantes $\alpha$ e $\beta$ a função $f(x)$ é contínua em todo seu domínio?`,
      [
        r`Cada pedaço já é contínuo. Só falta olhar as emendas $x=0$ e $x=\frac\pi2$.`,
        r`**Em $x=0$:** o pedaço do meio vale $0$. Pela esquerda, $\sen(\alpha x)\to\sen0=0$, **qualquer que seja $\alpha$**. Então $\alpha$ é livre.`,
        r`**Em $x=\frac\pi2$:** o pedaço do meio vale $\frac{\pi^2}{4}-\frac{\pi^2}{4}=0$. Pela direita, $\arctan(x-\beta)\to\arctan\!\left(\frac\pi2-\beta\right)$. Precisa ser $0$.`,
        r`A arco tangente só vale $0$ em $0$ (ela é injetora, não periódica como a tangente). Então $\frac\pi2-\beta=0$, ou seja, $\beta=\frac\pi2$.`,
      ],
      r`(A) Para todo $\alpha\in\mathbb R$ e $\beta=\frac\pi2$`,
      {
        options: [
          r`Para todo $\alpha\in\mathbb R$ e $\beta=\frac\pi2$.`,
          r`Para todo $\alpha=k\pi$, onde $k\in\mathbb Z$, e $\beta=0$.`,
          r`Para quaisquer valores $\alpha\in\mathbb R$ e $\beta\in\mathbb R$.`,
          r`Para todo $\alpha=\frac\pi2$ e $\beta=\frac\pi2+k\pi$, onde $k\in\mathbb Z$.`,
          r`Não existe $\alpha\in\mathbb R$ que torne $f(x)$ contínua em $x=0$.`,
        ],
      },
    ),
  ],
};
