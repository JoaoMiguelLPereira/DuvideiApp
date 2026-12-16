import type { Reforco } from "./types";

const r = String.raw;

/** Transformada de Laplace: mais explicação nas aulas que já têm 20 exercícios. */
export const LAPLACE: Record<string, Reforco> = {
  "calculo-de-transformadas-de-funcoes-1": {
    after: [
      {
        id: "pela-definicao",
        title: "Calculando pela definição, com calma",
        blocks: [
          {
            type: "text",
            text: r`A transformada troca uma função do tempo, $f(t)$, por uma função de $s$: $F(s)=\int_0^\infty e^{-st}f(t)\,dt$. É uma integral imprópria: calcule de $0$ a $b$ e depois faça $b\to\infty$. Ela só existe para os $s$ em que esse limite é finito.`,
          },
          {
            type: "example",
            statement: r`Calcule $\mathcal L\{e^{at}\}$ pela definição.`,
            steps: [
              r`$\int_0^b e^{-st}e^{at}\,dt=\int_0^b e^{-(s-a)t}\,dt=\dfrac{1-e^{-(s-a)b}}{s-a}$.`,
              r`Se $s>a$, $e^{-(s-a)b}\to0$ quando $b\to\infty$; se $s\le a$, a integral diverge.`,
            ],
            answer: r`$\mathcal L\{e^{at}\}=\dfrac{1}{s-a}$, para $s>a$`,
          },
          {
            type: "formula",
            title: "Quando a transformada existe",
            text: r`Se $f$ é contínua por partes e de **ordem exponencial** ($|f(t)|\le Me^{ct}$ para $t$ grande), então $F(s)$ existe para $s>c$. Por isso $\mathcal L\{e^{t^2}\}$ não existe: $e^{t^2}$ cresce mais rápido que qualquer $e^{ct}$.`,
          },
          {
            type: "list",
            items: [
              r`$\mathcal L\{1\}=\dfrac1s$, $\quad\mathcal L\{t^n\}=\dfrac{n!}{s^{n+1}}$, $\quad\mathcal L\{e^{at}\}=\dfrac1{s-a}$`,
              r`$\mathcal L\{\sen bt\}=\dfrac{b}{s^2+b^2}$, $\quad\mathcal L\{\cos bt\}=\dfrac{s}{s^2+b^2}$`,
              r`$\mathcal L\{\senh bt\}=\dfrac{b}{s^2-b^2}$, $\quad\mathcal L\{\cosh bt\}=\dfrac{s}{s^2-b^2}$`,
              r`Linearidade: $\mathcal L\{\alpha f+\beta g\}=\alpha F+\beta G$. Mas $\mathcal L\{fg\}\neq FG$!`,
            ],
          },
          {
            type: "warning",
            text: r`Para potências de seno e cosseno, linearize antes: $\cos^2t=\frac{1+\cos2t}2$ e $\sen t\cos t=\frac{\sen2t}2$. Não existe regra de produto direta.`,
          },
        ],
      },
    ],
  },

  "calculo-de-transformadas-de-funcoes-2": {
    after: [
      {
        id: "degrau-por-partes",
        title: "Funções por partes com o degrau",
        blocks: [
          {
            type: "text",
            text: r`O degrau unitário $u(t-a)$ vale $0$ antes de $a$ e $1$ depois. Ele "liga" uma função a partir de $t=a$. Para escrever uma função por partes, comece pela primeira expressão e, em cada ponto de troca, **some a diferença** (nova menos antiga) multiplicada pelo degrau.`,
          },
          {
            type: "formula",
            title: "Segundo teorema do deslocamento",
            text: r`$$\mathcal L\{f(t-a)\,u(t-a)\}=e^{-as}F(s)$$ A função precisa estar escrita em termos de $t-a$. Se não estiver, reescreva: $\mathcal L\{g(t)\,u(t-a)\}=e^{-as}\,\mathcal L\{g(t+a)\}$.`,
          },
          {
            type: "example",
            statement: r`Calcule $\mathcal L\{f\}$ para $f(t)=t$ se $0\le t<1$ e $f(t)=1$ se $t\ge1$.`,
            steps: [
              r`$f=t+(1-t)\,u(t-1)=t-(t-1)\,u(t-1)$.`,
              r`$\mathcal L\{t\}=\dfrac1{s^2}$ e $\mathcal L\{(t-1)u(t-1)\}=\dfrac{e^{-s}}{s^2}$.`,
            ],
            answer: r`$F(s)=\dfrac{1-e^{-s}}{s^2}$`,
          },
          {
            type: "warning",
            text: r`Não confunda os dois deslocamentos: $e^{at}f(t)$ desloca em $s$ ($F(s-a)$); $f(t-a)u(t-a)$ multiplica por $e^{-as}$.`,
          },
        ],
      },
    ],
  },

  "transformadas-inversas": {
    after: [
      {
        id: "fracoes-parciais",
        title: "Frações parciais e completar quadrados",
        blocks: [
          {
            type: "list",
            items: [
              r`Fator linear $(s-a)$: termo $\dfrac{A}{s-a}$ → $Ae^{at}$.`,
              r`Fator repetido $(s-a)^k$: termos $\dfrac{A_1}{s-a}+\dots+\dfrac{A_k}{(s-a)^k}$; $\dfrac{1}{(s-a)^k}$ → $\dfrac{t^{k-1}e^{at}}{(k-1)!}$.`,
              r`Quadrático irredutível: complete o quadrado, $s^2+bs+c=(s-\alpha)^2+\beta^2$, e procure $\dfrac{s-\alpha}{(s-\alpha)^2+\beta^2}$ (→ $e^{\alpha t}\cos\beta t$) e $\dfrac{\beta}{(s-\alpha)^2+\beta^2}$ (→ $e^{\alpha t}\sen\beta t$).`,
            ],
          },
          {
            type: "example",
            statement: r`Calcule $\mathcal L^{-1}\left\{\dfrac{3s+1}{s^2+4s+8}\right\}$.`,
            steps: [
              r`$s^2+4s+8=(s+2)^2+4$.`,
              r`Escreva o numerador com $s+2$: $3s+1=3(s+2)-5$.`,
              r`$\dfrac{3(s+2)}{(s+2)^2+4}-\dfrac52\cdot\dfrac{2}{(s+2)^2+4}$.`,
            ],
            answer: r`$e^{-2t}\left(3\cos2t-\dfrac52\sen2t\right)$`,
          },
          {
            type: "text",
            text: r`**Atalho dos polos simples (Heaviside):** em $\dfrac{P(s)}{(s-a)(s-b)}$, o coeficiente de $\frac1{s-a}$ é o resto da fração calculado em $s=a$, tapando o fator $(s-a)$. Exemplo: $\dfrac{1}{(s-1)(s-2)}$ dá $\frac{1}{1-2}=-1$ em $s=1$ e $\frac{1}{2-1}=1$ em $s=2$, ou seja, $-e^t+e^{2t}$.`,
          },
        ],
      },
    ],
  },

  "transformadas-topicos-adicionais": {
    after: [
      {
        id: "convolucao-na-pratica",
        title: "Convolução na prática",
        blocks: [
          {
            type: "formula",
            title: "Teorema da convolução",
            text: r`$$(f*g)(t)=\int_0^t f(\tau)\,g(t-\tau)\,d\tau,\qquad\mathcal L\{f*g\}=F(s)\,G(s)$$`,
          },
          {
            type: "text",
            text: r`Use a convolução quando a inversa é um **produto** de transformadas conhecidas e as frações parciais ficam trabalhosas. Ela também resolve equações integrais: um termo $\int_0^t k(t-\tau)\,y(\tau)\,d\tau$ vira $K(s)\,Y(s)$.`,
          },
          {
            type: "example",
            statement: r`Calcule $\mathcal L^{-1}\left\{\dfrac{1}{s(s^2+1)}\right\}$ por convolução.`,
            steps: [
              r`$\dfrac1s\cdot\dfrac{1}{s^2+1}$ é a transformada de $1*\sen t$.`,
              r`$\int_0^t\sen\tau\,d\tau=1-\cos t$.`,
            ],
            answer: r`$1-\cos t$`,
          },
          {
            type: "warning",
            text: r`Os teoremas do valor inicial e final pedem cuidado: $\lim_{t\to\infty}f(t)=\lim_{s\to0}sF(s)$ só vale se o limite de $f$ existir, ou seja, se os polos de $sF(s)$ tiverem parte real negativa.`,
          },
        ],
      },
    ],
  },

  "edo-com-transformada-de-laplace": {
    after: [
      {
        id: "roteiro-completo",
        title: "Exemplos completos",
        blocks: [
          {
            type: "formula",
            title: "As duas regras que fazem tudo funcionar",
            text: r`$$\mathcal L\{y'\}=sY-y(0),\qquad\mathcal L\{y''\}=s^2Y-s\,y(0)-y'(0)$$ As condições iniciais entram já na transformada: não sobram constantes para achar no fim.`,
          },
          {
            type: "example",
            statement: r`Resolva $y''+3y'+2y=0$ com $y(0)=1$ e $y'(0)=0$.`,
            steps: [
              r`$(s^2Y-s)+3(sY-1)+2Y=0$, então $Y(s^2+3s+2)=s+3$.`,
              r`$Y=\dfrac{s+3}{(s+1)(s+2)}=\dfrac{2}{s+1}-\dfrac{1}{s+2}$.`,
            ],
            answer: r`$y=2e^{-t}-e^{-2t}$`,
          },
          {
            type: "example",
            statement: r`Resolva $y'+y=u(t-1)$ com $y(0)=0$ (uma força que liga em $t=1$).`,
            steps: [
              r`$sY+Y=\dfrac{e^{-s}}{s}$, então $Y=e^{-s}\cdot\dfrac{1}{s(s+1)}=e^{-s}\left(\dfrac1s-\dfrac1{s+1}\right)$.`,
              r`$\mathcal L^{-1}\left\{\dfrac1s-\dfrac1{s+1}\right\}=1-e^{-t}$; o $e^{-s}$ atrasa em $1$.`,
            ],
            answer: r`$y=u(t-1)\left(1-e^{-(t-1)}\right)$`,
          },
          {
            type: "warning",
            text: r`O método brilha com forçamentos descontínuos ($u(t-a)$, $\delta(t-a)$): os coeficientes a determinar exigiriam resolver por partes e emendar as soluções.`,
          },
        ],
      },
    ],
  },
};
