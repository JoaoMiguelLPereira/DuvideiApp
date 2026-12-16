import type { Reforco } from "./types";

const r = String.raw;

/** Cálculo 1: limites, indeterminações, limites fundamentais, continuidade e assíntotas. */
export const CALCULO_1_LIMITES: Record<string, Reforco> = {
  "introducao-aos-limites": {
    after: [
      {
        id: "propriedades",
        title: "Propriedades e substituição direta",
        blocks: [
          {
            type: "text",
            text: r`Se $\lim_{x\to a}f=L$ e $\lim_{x\to a}g=M$, os limites passam pelas contas: o limite da soma é $L+M$, do produto é $LM$, do quociente é $\frac LM$ (se $M\neq0$), e de uma potência ou raiz é a potência ou raiz de $L$.`,
          },
          {
            type: "formula",
            title: "Substituição direta",
            text: r`Para polinômios, funções racionais (fora das raízes do denominador), exponenciais, logaritmos, seno, cosseno e raízes (no domínio): $$\lim_{x\to a}f(x)=f(a)$$ É o primeiro teste a fazer. Só quando ele dá uma expressão sem sentido, como $\frac00$, é que começa o trabalho.`,
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\lim_{x\to2}\frac{x^2+1}{x+3}$.`,
            steps: [r`O denominador não zera em $x=2$: substitua.`, r`$\dfrac{4+1}{2+3}=1$.`],
            answer: r`$1$`,
          },
        ],
      },
      {
        id: "quando-nao-existe",
        title: "Quando o limite não existe",
        blocks: [
          {
            type: "list",
            items: [
              r`**Salto**: os limites laterais existem mas são diferentes, como $\frac{|x|}x$ em $0$ (dá $-1$ e $1$).`,
              r`**Explosão**: a função cresce sem limite, como $\frac1{x^2}$ em $0$. Escrevemos $\lim=+\infty$, mas o limite não é um número.`,
              r`**Oscilação**: a função fica indo e voltando, como $\sen\frac1x$ perto de $0$.`,
            ],
          },
          {
            type: "plot",
            plot: {
              alt: "Gráfico de 1 sobre (x - 1): à esquerda de x = 1 a curva desce para menos infinito, à direita sobe para mais infinito.",
              caption: r`$\frac{1}{x-1}$: os laterais em $x=1$ são $-\infty$ e $+\infty$.`,
              x: [-2, 4],
              y: [-6, 6],
              curves: [{ f: (x) => 1 / (x - 1), label: "1/(x − 1)", color: 1 }],
              guides: [{ x: 1 }],
            },
          },
          {
            type: "warning",
            text: r`Para saber o sinal do infinito num $\frac{k}{0}$, olhe o sinal do denominador de cada lado. Em $\lim_{x\to1^-}\frac{2}{x-1}$, $x-1$ é negativo e pequeno: o resultado é $-\infty$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\lim_{x\to2}\left(x^2+3x-1\right)$.`,
          hint: r`Polinômio: substitua.`,
          steps: [r`$4+6-1$.`],
          answer: r`$9$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to\pi}x\cos x$.`,
          hint: r`Substituição direta.`,
          steps: [r`$\pi\cos\pi=\pi\cdot(-1)$.`],
          answer: r`$-\pi$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{e^x+1}{x+2}$.`,
          hint: r`O denominador não zera em $0$.`,
          steps: [r`$\dfrac{1+1}{0+2}$.`],
          answer: r`$1$`,
        },
      ],
      [
        {
          statement: r`Seja $f(x)=x^2$ se $x<2$ e $f(x)=3x-2$ se $x\ge2$. Existe $\displaystyle\lim_{x\to2}f(x)$?`,
          hint: r`Compare os laterais.`,
          steps: [r`Pela esquerda: $4$. Pela direita: $6-2=4$.`],
          answer: r`Existe e vale $4$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to3^+}\frac1{x-3}$ e $\displaystyle\lim_{x\to3^-}\frac1{x-3}$. Existe $\displaystyle\lim_{x\to3}\frac{1}{x-3}$?`,
          hint: r`Sinal de $x-3$ de cada lado.`,
          steps: [r`Pela direita, $x-3\to0^+$: $+\infty$. Pela esquerda: $-\infty$.`],
          answer: r`$+\infty$ e $-\infty$; o limite não existe`,
        },
        {
          statement: r`Existe $\displaystyle\lim_{x\to0}\frac{|x|}{x}$?`,
          hint: r`Para $x>0$, $|x|=x$; para $x<0$, $|x|=-x$.`,
          steps: [r`Pela direita: $1$. Pela esquerda: $-1$.`],
          answer: r`Não existe (laterais $1$ e $-1$)`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to-2}x\sqrt{x+6}$.`,
          hint: r`Substituição direta.`,
          steps: [r`$-2\cdot\sqrt4$.`],
          answer: r`$-4$`,
        },
        {
          statement: r`Seja $f(x)=2x+a$ se $x<1$ e $f(x)=x^2+3$ se $x\ge1$. Ache $a$ para que $\displaystyle\lim_{x\to1}f(x)$ exista.`,
          hint: r`Iguale os laterais.`,
          steps: [r`$2+a=1+3$.`],
          answer: r`$a=2$`,
        },
      ],
      [
        {
          statement: r`Use uma tabela de valores para estimar $\displaystyle\lim_{x\to0}\frac{e^x-1}{x}$.`,
          hint: r`Teste $x=\pm0{,}1$, $\pm0{,}01$.`,
          steps: [r`$x=0{,}1$: $\approx1{,}052$; $x=-0{,}1$: $\approx0{,}952$; $x=\pm0{,}01$: $\approx1{,}005$ e $0{,}995$.`],
          answer: r`O limite é $1$`,
        },
        {
          statement: r`Existe $\displaystyle\lim_{x\to0}\sen\frac1x$?`,
          hint: r`Quanto vale $\sen\frac1x$ em $x=\frac{1}{k\pi}$ e em $x=\frac{1}{\frac\pi2+2k\pi}$?`,
          steps: [r`Existem pontos tão perto de $0$ quanto se queira com valor $0$ e outros com valor $1$.`],
          answer: r`Não existe: a função oscila entre $-1$ e $1$`,
        },
        {
          statement: r`Sendo $\lfloor x\rfloor$ o maior inteiro menor ou igual a $x$, calcule os laterais de $\lfloor x\rfloor$ em $x=2$.`,
          hint: r`Logo antes de $2$, $\lfloor x\rfloor=1$.`,
          steps: [r`Pela esquerda: $1$. Pela direita: $2$.`],
          answer: r`$1$ e $2$: o limite não existe`,
        },
        {
          statement: r`Se $\displaystyle\lim_{x\to a}f=3$ e $\displaystyle\lim_{x\to a}g=-2$, calcule $\displaystyle\lim_{x\to a}\frac{2f-g^2}{f+g}$.`,
          hint: r`Use as propriedades.`,
          steps: [r`$\dfrac{6-4}{3-2}$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to1^-}\frac{x+1}{x-1}$.`,
          hint: r`Numerador perto de $2$, denominador negativo e pequeno.`,
          steps: [r`$\frac{2}{0^-}$.`],
          answer: r`$-\infty$`,
        },
      ],
      [
        {
          statement: r`Seja $f(x)=ax+b$ se $x<1$, $f(1)=5$ e $f(x)=x^2+a$ se $x>1$. Ache $a$ e $b$ para que $\displaystyle\lim_{x\to1}f(x)=5$.`,
          hint: r`Os dois laterais precisam valer $5$.`,
          steps: [r`Direita: $1+a=5$, $a=4$. Esquerda: $a+b=5$, $b=1$.`],
          answer: r`$a=4$ e $b=1$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0^+}e^{1/x}$ e $\displaystyle\lim_{x\to0^-}e^{1/x}$.`,
          hint: r`$\frac1x\to+\infty$ pela direita e $-\infty$ pela esquerda.`,
          steps: [r`$e^{+\infty}=+\infty$ e $e^{-\infty}=0$.`],
          answer: r`$+\infty$ e $0$`,
        },
        {
          statement: r`Existe $\displaystyle\lim_{x\to0}\left(\frac1x-\frac1{|x|}\right)$?`,
          hint: r`Separe $x>0$ e $x<0$.`,
          steps: [r`Para $x>0$ a expressão é $0$. Para $x<0$, é $\frac2x\to-\infty$.`],
          answer: r`Não: os laterais são $0$ e $-\infty$`,
        },
      ],
    ],
  },

  "como-sair-de-indeterminacoes": {
    after: [
      {
        id: "tres-truques",
        title: "Os três truques que resolvem quase tudo",
        blocks: [
          {
            type: "text",
            text: r`$\frac00$ não é um número: é um aviso de que o numerador e o denominador têm um **fator comum** que está zerando os dois. O trabalho é achar e cancelar esse fator.`,
          },
          {
            type: "list",
            items: [
              r`**Fatorar**: se $x=a$ zera um polinômio, $(x-a)$ é fator dele. Fatore (Bhaskara, produtos notáveis ou Briot-Ruffini) e corte.`,
              r`**Conjugado**: com raízes, multiplique em cima e embaixo pelo conjugado: $(\sqrt u-b)(\sqrt u+b)=u-b^2$.`,
              r`**Maior potência**: em $\frac\infty\infty$ com $x\to\pm\infty$, divida tudo pela maior potência de $x$ do denominador.`,
            ],
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\lim_{x\to2}\frac{x^3-3x-2}{x^2-4}$.`,
            steps: [
              r`Em $x=2$: $\frac{8-6-2}{0}=\frac00$. Briot-Ruffini por $x-2$: $x^3-3x-2=(x-2)(x^2+2x+1)$.`,
              r`$\dfrac{(x-2)(x+1)^2}{(x-2)(x+2)}=\dfrac{(x+1)^2}{x+2}\to\dfrac94$.`,
            ],
            answer: r`$\dfrac94$`,
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+3x}-x\right)$.`,
            steps: [
              r`É $\infty-\infty$: multiplique e divida pelo conjugado.`,
              r`$\dfrac{(x^2+3x)-x^2}{\sqrt{x^2+3x}+x}=\dfrac{3x}{x\left(\sqrt{1+\frac3x}+1\right)}\to\dfrac32$.`,
            ],
            answer: r`$\dfrac32$`,
          },
          {
            type: "warning",
            text: r`Cancelar $(x-a)$ é permitido porque no limite $x\neq a$. Mas o cancelamento muda a função só no ponto $a$: o limite é o mesmo, o valor em $a$ não.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\lim_{x\to2}\frac{x^2-4}{x-2}$.`,
          hint: r`Diferença de quadrados.`,
          steps: [r`$\frac{(x-2)(x+2)}{x-2}=x+2$.`],
          answer: r`$4$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to1}\frac{x^2-1}{x^2+x-2}$.`,
          hint: r`$x^2+x-2=(x-1)(x+2)$.`,
          steps: [r`$\dfrac{x+1}{x+2}\to\dfrac23$.`],
          answer: r`$\dfrac23$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to-3}\frac{x+3}{x^2-9}$.`,
          hint: r`$x^2-9=(x-3)(x+3)$.`,
          steps: [r`$\dfrac1{x-3}\to-\dfrac16$.`],
          answer: r`$-\dfrac16$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{x^2+5x}{x}$.`,
          hint: r`Ponha $x$ em evidência.`,
          steps: [r`$x+5\to5$.`],
          answer: r`$5$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\lim_{x\to4}\frac{\sqrt x-2}{x-4}$.`,
          hint: r`$x-4=(\sqrt x-2)(\sqrt x+2)$.`,
          steps: [r`$\dfrac1{\sqrt x+2}\to\dfrac14$.`],
          answer: r`$\dfrac14$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to1}\frac{x^3-1}{x-1}$.`,
          hint: r`$x^3-1=(x-1)(x^2+x+1)$.`,
          steps: [r`$x^2+x+1\to3$.`],
          answer: r`$3$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to2}\frac{x^3-8}{x^2-4}$.`,
          hint: r`Diferença de cubos em cima.`,
          steps: [r`$\dfrac{(x-2)(x^2+2x+4)}{(x-2)(x+2)}\to\dfrac{12}4$.`],
          answer: r`$3$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{h\to0}\frac{(2+h)^2-4}{h}$.`,
          hint: r`Expanda o quadrado.`,
          steps: [r`$\dfrac{4h+h^2}{h}=4+h$.`],
          answer: r`$4$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\lim_{x\to1}\frac{\sqrt{x+3}-2}{x-1}$.`,
          hint: r`Conjugado: $\sqrt{x+3}+2$.`,
          steps: [r`$\dfrac{x-1}{(x-1)(\sqrt{x+3}+2)}\to\dfrac14$.`],
          answer: r`$\dfrac14$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\sqrt{1+x}-\sqrt{1-x}}{x}$.`,
          hint: r`Conjugado: $\sqrt{1+x}+\sqrt{1-x}$.`,
          steps: [r`$\dfrac{2x}{x\left(\sqrt{1+x}+\sqrt{1-x}\right)}\to\dfrac22$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to2}\frac{x^3-3x-2}{x^2-4}$.`,
          hint: r`Briot-Ruffini por $x-2$.`,
          steps: [r`$\dfrac{(x+1)^2}{x+2}\to\dfrac94$.`],
          answer: r`$\dfrac94$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+3x}-x\right)$.`,
          hint: r`Conjugado e depois divida por $x$.`,
          steps: [r`$\dfrac{3x}{\sqrt{x^2+3x}+x}\to\dfrac32$.`],
          answer: r`$\dfrac32$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to1}\left(\frac1{x-1}-\frac2{x^2-1}\right)$.`,
          hint: r`Junte as frações.`,
          steps: [r`$\dfrac{x+1-2}{(x-1)(x+1)}=\dfrac1{x+1}$.`],
          answer: r`$\dfrac12$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\sqrt[3]{1+x}-1}{x}$.`,
          hint: r`$u=\sqrt[3]{1+x}$: $x=u^3-1$ e $u\to1$.`,
          steps: [r`$\dfrac{u-1}{u^3-1}=\dfrac1{u^2+u+1}\to\dfrac13$.`],
          answer: r`$\dfrac13$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+x}-\sqrt{x^2-x}\right)$.`,
          hint: r`Conjugado.`,
          steps: [r`$\dfrac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}\to\dfrac{2}{2}$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to a}\frac{x^n-a^n}{x-a}$, com $n$ inteiro positivo.`,
          hint: r`$x^n-a^n=(x-a)(x^{n-1}+x^{n-2}a+\dots+a^{n-1})$.`,
          steps: [r`Depois de cancelar sobram $n$ parcelas, cada uma tendendo a $a^{n-1}$.`],
          answer: r`$n\,a^{n-1}$`,
          takeaway: r`É a derivada de $x^n$ em $a$, calculada pela definição.`,
        },
      ],
    ],
  },

  "limites-fundamentais": {
    after: [
      {
        id: "exponencial-e",
        title: "Os limites do número e",
        blocks: [
          {
            type: "formula",
            title: "Exponenciais e logaritmos",
            text: r`$$\lim_{x\to\pm\infty}\left(1+\frac1x\right)^x=e,\qquad\lim_{x\to0}\frac{e^x-1}{x}=1,\qquad\lim_{x\to0}\frac{a^x-1}{x}=\ln a,\qquad\lim_{x\to0}\frac{\ln(1+x)}{x}=1$$`,
          },
          {
            type: "formula",
            title: "Forma geral do limite exponencial",
            text: r`$$\lim_{x\to\infty}\left(1+\frac kx\right)^{mx}=e^{km}$$`,
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\lim_{x\to\infty}\left(1+\frac2x\right)^{3x}$.`,
            steps: [r`$k=2$ e $m=3$.`],
            answer: r`$e^6$`,
          },
        ],
      },
      {
        id: "ajustar-argumento",
        title: "Ajustando o argumento",
        blocks: [
          {
            type: "text",
            text: r`O limite $\frac{\sen u}{u}\to1$ vale quando **o mesmo** $u$ está no seno e embaixo, com $u\to0$. Se não estiver, multiplique e divida pelo que falta.`,
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen5x}{3x}$.`,
            steps: [r`$\dfrac{\sen5x}{3x}=\dfrac53\cdot\dfrac{\sen5x}{5x}$.`, r`O segundo fator tende a $1$.`],
            answer: r`$\dfrac53$`,
          },
          {
            type: "warning",
            text: r`Se $x\to\pi$ (ou outro ponto que não é $0$), mude a variável para algo que vá a $0$: $u=x-\pi$. Assim $\sen x=\sen(u+\pi)=-\sen u$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen5x}{x}$.`,
          hint: r`Multiplique e divida por $5$.`,
          steps: [r`$5\cdot\dfrac{\sen5x}{5x}$.`],
          answer: r`$5$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen x}{3x}$.`,
          hint: r`$\frac13\cdot\frac{\sen x}x$.`,
          steps: [r`$\frac13\cdot1$.`],
          answer: r`$\dfrac13$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{e^{3x}-1}{x}$.`,
          hint: r`$3\cdot\frac{e^{3x}-1}{3x}$.`,
          steps: [r`$3\cdot1$.`],
          answer: r`$3$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to\infty}\left(1+\frac1x\right)^{2x}$.`,
          hint: r`$k=1$, $m=2$.`,
          steps: [r`$e^{1\cdot2}$.`],
          answer: r`$e^2$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\ln(1+4x)}{x}$.`,
          hint: r`$4\cdot\frac{\ln(1+4x)}{4x}$.`,
          steps: [r`$4\cdot1$.`],
          answer: r`$4$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen2x}{\sen3x}$.`,
          hint: r`Divida em cima e embaixo por $x$.`,
          steps: [r`$\dfrac{2\cdot\frac{\sen2x}{2x}}{3\cdot\frac{\sen3x}{3x}}$.`],
          answer: r`$\dfrac23$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\tg x}{x}$.`,
          hint: r`$\tg x=\frac{\sen x}{\cos x}$.`,
          steps: [r`$\dfrac{\sen x}{x}\cdot\dfrac1{\cos x}\to1\cdot1$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{2^x-1}{x}$.`,
          hint: r`$\frac{a^x-1}x\to\ln a$.`,
          steps: [r`$a=2$.`],
          answer: r`$\ln2$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to\infty}\left(1+\frac3x\right)^x$.`,
          hint: r`$k=3$, $m=1$.`,
          steps: [r`$e^3$.`],
          answer: r`$e^3$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{x^2}{1-\cos x}$.`,
          hint: r`Use $\frac{1-\cos x}{x^2}\to\frac12$.`,
          steps: [r`É o inverso: $\frac{1}{1/2}$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to\infty}\left(\frac{x+2}{x}\right)^x$.`,
          hint: r`$\frac{x+2}x=1+\frac2x$.`,
          steps: [r`$e^2$.`],
          answer: r`$e^2$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{e^x-e^{-x}}{x}$.`,
          hint: r`Some e subtraia $1$ no numerador.`,
          steps: [r`$\dfrac{e^x-1}{x}+\dfrac{e^{-x}-1}{-x}\to1+1$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}x\sen\frac1x$.`,
          hint: r`Confronto: $-|x|\le x\sen\frac1x\le|x|$.`,
          steps: [r`Os dois lados tendem a $0$.`],
          answer: r`$0$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\lim_{x\to\pi}\frac{\sen x}{x-\pi}$.`,
          hint: r`$u=x-\pi\to0$.`,
          steps: [r`$\sen(u+\pi)=-\sen u$, então fica $-\dfrac{\sen u}u$.`],
          answer: r`$-1$`,
          pitfalls: [r`Usar $\frac{\sen x}{x}\to1$ com $x\to\pi$: o limite fundamental é com o argumento indo a $0$.`],
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to\infty}\left(\frac{x+1}{x-1}\right)^x$.`,
          hint: r`$\frac{x+1}{x-1}=1+\frac{2}{x-1}$.`,
          steps: [r`Com $u=x-1$: $\left(1+\frac2u\right)^{u+1}\to e^2\cdot1$.`],
          answer: r`$e^2$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x\sen x}$.`,
          hint: r`Divida em cima e embaixo por $x^2$.`,
          steps: [r`$\dfrac{\frac{1-\cos x}{x^2}}{\frac{\sen x}{x}}\to\dfrac{1/2}{1}$.`],
          answer: r`$\dfrac12$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\tg x-\sen x}{x^3}$.`,
          hint: r`$\tg x-\sen x=\tg x\,(1-\cos x)$.`,
          steps: [r`$\dfrac{\tg x}{x}\cdot\dfrac{1-\cos x}{x^2}\to1\cdot\dfrac12$.`],
          answer: r`$\dfrac12$`,
        },
      ],
    ],
  },

  continuidade: {
    after: [
      {
        id: "tipos",
        title: "Tipos de descontinuidade",
        blocks: [
          {
            type: "text",
            text: r`$f$ é contínua em $a$ quando três coisas acontecem: $f(a)$ existe, $\lim_{x\to a}f(x)$ existe, e os dois são iguais. Quando uma delas falha, o tipo da falha diz como é o gráfico.`,
          },
          {
            type: "list",
            items: [
              r`**Removível**: o limite existe, mas $f(a)$ não existe ou é diferente dele. É um "furo": dá para consertar redefinindo $f(a)$. Ex.: $\frac{x^2-4}{x-2}$ em $2$.`,
              r`**Salto**: os laterais existem e são diferentes. Ex.: $\frac{|x|}x$ em $0$.`,
              r`**Infinita**: algum lateral é $\pm\infty$ (assíntota vertical). Ex.: $\frac1{(x-1)^2}$ em $1$.`,
            ],
          },
        ],
      },
      {
        id: "tvi",
        title: "Teorema do Valor Intermediário",
        blocks: [
          {
            type: "formula",
            title: "TVI",
            text: r`Se $f$ é contínua em $[a,b]$ e $k$ está entre $f(a)$ e $f(b)$, existe $c\in[a,b]$ com $f(c)=k$. Em particular: se $f(a)$ e $f(b)$ têm sinais opostos, $f$ tem uma raiz em $(a,b)$.`,
          },
          {
            type: "example",
            statement: r`Mostre que $\cos x=x$ tem solução em $\left[0,\frac\pi2\right]$.`,
            steps: [
              r`Seja $g(x)=\cos x-x$, contínua.`,
              r`$g(0)=1>0$ e $g\left(\frac\pi2\right)=-\frac\pi2<0$.`,
            ],
            answer: r`Pelo TVI, $g$ zera em algum ponto: lá $\cos x=x$`,
          },
          {
            type: "warning",
            text: r`O TVI garante que a raiz **existe**, não diz onde está nem quantas são. E sem continuidade ele falha: $\frac1x$ troca de sinal em $[-1,1]$ e nunca zera.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Em que pontos $f(x)=\dfrac{x+1}{x^2-4}$ é descontínua?`,
          hint: r`Onde o denominador zera.`,
          steps: [r`$x^2-4=0$.`],
          answer: r`Em $x=2$ e $x=-2$`,
        },
        {
          statement: r`Seja $f(x)=\dfrac{x^2-1}{x-1}$ para $x\neq1$ e $f(1)=2$. $f$ é contínua em $1$?`,
          hint: r`Compare o limite com $f(1)$.`,
          steps: [r`$\lim=\lim(x+1)=2=f(1)$.`],
          answer: r`Sim`,
        },
        {
          statement: r`Que tipo de descontinuidade $\dfrac{|x|}{x}$ tem em $x=0$?`,
          hint: r`Olhe os laterais.`,
          steps: [r`Laterais $-1$ e $1$, diferentes.`],
          answer: r`Salto`,
        },
        {
          statement: r`Onde $f(x)=\sqrt{x-3}$ é contínua?`,
          hint: r`Raízes são contínuas no domínio.`,
          steps: [r`Domínio: $x\ge3$.`],
          answer: r`Em $[3,+\infty)$`,
        },
        {
          statement: r`A função $f(x)=x^2-3x$ é contínua em $x=2$?`,
          hint: r`Polinômios são contínuos em todo lugar.`,
          steps: [r`$\lim_{x\to2}f=f(2)=-2$.`],
          answer: r`Sim`,
        },
      ],
      [
        {
          statement: r`Ache $k$ para que $f(x)=kx+1$ ($x<2$) e $f(x)=x^2$ ($x\ge2$) seja contínua.`,
          hint: r`Laterais iguais em $2$.`,
          steps: [r`$2k+1=4$.`],
          answer: r`$k=\dfrac32$`,
        },
        {
          statement: r`Que valor dar a $f(0)$ para que $f(x)=\dfrac{\sen x}x$ fique contínua em $0$?`,
          hint: r`Limite fundamental.`,
          steps: [r`$\lim_{x\to0}\frac{\sen x}x=1$.`],
          answer: r`$f(0)=1$`,
        },
        {
          statement: r`Classifique a descontinuidade de $\dfrac{x^2-4}{x-2}$ em $x=2$ e a de $\dfrac{1}{(x-1)^2}$ em $x=1$.`,
          hint: r`O primeiro limite existe; o segundo explode.`,
          steps: [r`O primeiro tende a $4$: removível. O segundo vai a $+\infty$: infinita.`],
          answer: r`Removível e infinita`,
        },
        {
          statement: r`Use o TVI para mostrar que $x^3+x-1=0$ tem uma raiz em $(0,1)$.`,
          hint: r`Calcule $f(0)$ e $f(1)$.`,
          steps: [r`$f(0)=-1<0$ e $f(1)=1>0$; $f$ é contínua.`],
          answer: r`Há raiz em $(0,1)$`,
        },
      ],
      [
        {
          statement: r`Seja $f(x)=\dfrac{\sqrt x-1}{x-1}$ para $x\neq1$ e $f(1)=c$. Ache $c$ para que $f$ seja contínua em $1$.`,
          hint: r`$x-1=(\sqrt x-1)(\sqrt x+1)$.`,
          steps: [r`$\lim=\frac{1}{\sqrt x+1}\to\frac12$.`],
          answer: r`$c=\dfrac12$`,
        },
        {
          statement: r`Onde $f(x)=\lfloor x\rfloor$ (maior inteiro $\le x$) é contínua?`,
          hint: r`Ela salta em cada inteiro.`,
          steps: [r`Em cada inteiro os laterais diferem de $1$.`],
          answer: r`Em todos os reais que não são inteiros`,
        },
        {
          statement: r`Mostre que $\cos x=x$ tem solução em $\left[0,\frac\pi2\right]$.`,
          hint: r`$g(x)=\cos x-x$.`,
          steps: [r`$g(0)=1$ e $g\left(\frac\pi2\right)=-\frac\pi2$; TVI.`],
          answer: r`Existe solução no intervalo`,
        },
        {
          statement: r`Ache $a$ e $b$ para que $f$ seja contínua: $f(x)=e^x$ se $x<0$, $f(x)=ax+b$ se $0\le x\le1$, $f(x)=\ln x+2$ se $x>1$.`,
          hint: r`Imponha continuidade em $0$ e em $1$.`,
          steps: [r`Em $0$: $b=e^0=1$. Em $1$: $a+b=\ln1+2=2$.`],
          answer: r`$a=1$ e $b=1$`,
        },
      ],
      [
        {
          statement: r`Mostre que $2^x=3x$ tem pelo menos duas soluções reais.`,
          hint: r`$h(x)=2^x-3x$: teste $x=0,1,3,4$.`,
          steps: [r`$h(0)=1$, $h(1)=-1$: raiz em $(0,1)$.`, r`$h(3)=-1$, $h(4)=4$: outra em $(3,4)$.`],
          answer: r`Pelo menos duas: uma em $(0,1)$ e outra em $(3,4)$`,
        },
        {
          statement: r`Seja $f(x)=x\sen\frac1x$ para $x\neq0$ e $f(0)=0$. $f$ é contínua em $0$?`,
          hint: r`Confronto.`,
          steps: [r`$|f(x)|\le|x|\to0=f(0)$.`],
          answer: r`Sim`,
        },
        {
          statement: r`Dá para definir $f(0)$ de modo que $\sen\frac1x$ fique contínua em $0$?`,
          hint: r`O limite existe?`,
          steps: [r`$\sen\frac1x$ oscila entre $-1$ e $1$: não tem limite em $0$.`],
          answer: r`Não`,
        },
      ],
    ],
  },

  assintotas: {
    after: [
      {
        id: "verticais",
        title: "Assíntotas verticais",
        blocks: [
          {
            type: "text",
            text: r`A reta $x=a$ é assíntota vertical quando pelo menos um lateral em $a$ é $\pm\infty$. Os candidatos são os pontos onde o denominador zera (ou onde um logaritmo vai a $0^+$). Mas confira: se o numerador também zera, pode ser só um furo.`,
          },
          {
            type: "example",
            statement: r`Ache as assíntotas verticais de $f(x)=\dfrac{x-2}{x^2-4}$.`,
            steps: [
              r`O denominador zera em $\pm2$.`,
              r`Em $x=2$: $\frac{x-2}{(x-2)(x+2)}=\frac1{x+2}\to\frac14$. É um furo, não assíntota.`,
              r`Em $x=-2$: $\frac{1}{x+2}\to\pm\infty$.`,
            ],
            answer: r`Só $x=-2$`,
          },
        ],
      },
      {
        id: "obliquas",
        title: "Assíntotas oblíquas",
        blocks: [
          {
            type: "formula",
            title: "Oblíqua y = mx + n",
            text: r`$$m=\lim_{x\to\pm\infty}\frac{f(x)}{x},\qquad n=\lim_{x\to\pm\infty}\big(f(x)-mx\big)$$ Se os dois limites existem (e $m\neq0$), a reta $y=mx+n$ é assíntota. Calcule separadamente para $+\infty$ e $-\infty$: podem dar retas diferentes.`,
          },
          {
            type: "example",
            statement: r`Ache a assíntota oblíqua de $f(x)=\dfrac{2x^2+3x}{x-1}$.`,
            steps: [
              r`$m=\lim\dfrac{2x^2+3x}{x^2-x}=2$.`,
              r`$n=\lim\left(\dfrac{2x^2+3x}{x-1}-2x\right)=\lim\dfrac{5x}{x-1}=5$.`,
            ],
            answer: r`$y=2x+5$`,
          },
          {
            type: "text",
            text: r`Atalho para funções racionais: se o grau de cima é **um a mais** que o de baixo, divida os polinômios. O quociente é a oblíqua: $\frac{x^2+1}{x}=x+\frac1x$ tem assíntota $y=x$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\lim_{x\to\infty}\frac{3x^2+1}{x^2-5}$.`,
          hint: r`Mesmo grau: razão dos coeficientes líderes.`,
          steps: [r`$\frac31$.`],
          answer: r`$3$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to\infty}\frac{2x+1}{x^2+3}$.`,
          hint: r`Grau de baixo maior.`,
          steps: [r`Divida por $x^2$: $\frac{2/x+1/x^2}{1+3/x^2}\to0$.`],
          answer: r`$0$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to\infty}\frac{x^3}{x^2+1}$.`,
          hint: r`Grau de cima maior.`,
          steps: [r`$\approx x\to\infty$.`],
          answer: r`$+\infty$`,
        },
        {
          statement: r`Ache a assíntota vertical de $f(x)=\dfrac{x+1}{x-4}$.`,
          hint: r`Denominador zera, numerador não.`,
          steps: [r`$x=4$; em $4$ o numerador vale $5$.`],
          answer: r`$x=4$`,
        },
        {
          statement: r`Qual é a assíntota horizontal de $f(x)=e^x$?`,
          hint: r`Olhe $x\to-\infty$.`,
          steps: [r`$e^x\to0$ quando $x\to-\infty$.`],
          answer: r`$y=0$ (à esquerda)`,
        },
      ],
      [
        {
          statement: r`Ache as assíntotas de $f(x)=\dfrac{2x^2}{x^2-1}$.`,
          hint: r`Verticais nas raízes do denominador; horizontal pela razão dos líderes.`,
          steps: [r`$x=\pm1$ (numerador $2\neq0$) e $y=2$.`],
          answer: r`$x=1$, $x=-1$ e $y=2$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to-\infty}\frac{3x+2}{\sqrt{x^2+1}}$.`,
          hint: r`Para $x<0$, $\sqrt{x^2}=-x$.`,
          steps: [r`$\sqrt{x^2+1}=-x\sqrt{1+\frac1{x^2}}$, então fica $\dfrac{3+2/x}{-\sqrt{1+1/x^2}}$.`],
          answer: r`$-3$`,
          pitfalls: [r`Escrever $\sqrt{x^2}=x$ quando $x\to-\infty$: o certo é $|x|=-x$.`],
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+4x}-x\right)$.`,
          hint: r`Conjugado.`,
          steps: [r`$\dfrac{4x}{\sqrt{x^2+4x}+x}\to\dfrac42$.`],
          answer: r`$2$`,
        },
      ],
      [
        {
          statement: r`Ache a assíntota oblíqua de $f(x)=\dfrac{x^2+1}{x}$.`,
          hint: r`$\frac{x^2+1}x=x+\frac1x$.`,
          steps: [r`$\frac1x\to0$.`],
          answer: r`$y=x$`,
        },
        {
          statement: r`Ache a assíntota oblíqua de $f(x)=\dfrac{2x^2+3x}{x-1}$.`,
          hint: r`$m=\lim\frac{f}{x}$ e $n=\lim(f-mx)$.`,
          steps: [r`$m=2$ e $n=\lim\frac{5x}{x-1}=5$.`],
          answer: r`$y=2x+5$`,
        },
        {
          statement: r`Ache as assíntotas verticais de $f(x)=\dfrac{x-2}{x^2-4}$.`,
          hint: r`Em $x=2$ há cancelamento.`,
          steps: [r`$f=\frac1{x+2}$ para $x\neq2$: em $2$ é furo.`],
          answer: r`Só $x=-2$`,
        },
        {
          statement: r`Ache as assíntotas horizontais de $f(x)=\arctg x$.`,
          hint: r`Limites em $\pm\infty$.`,
          steps: [r`$\arctg x\to\frac\pi2$ e $-\frac\pi2$.`],
          answer: r`$y=\dfrac\pi2$ e $y=-\dfrac\pi2$`,
        },
      ],
      [
        {
          statement: r`Ache as assíntotas oblíquas de $f(x)=\sqrt{x^2+2x}$.`,
          hint: r`$\sqrt{x^2+2x}=|x|\sqrt{1+\frac2x}$; trate $+\infty$ e $-\infty$ separadamente.`,
          steps: [
            r`$x\to+\infty$: $m=1$ e $n=\lim(\sqrt{x^2+2x}-x)=1$.`,
            r`$x\to-\infty$: $m=-1$ e $n=\lim(\sqrt{x^2+2x}+x)=-1$.`,
          ],
          answer: r`$y=x+1$ (à direita) e $y=-x-1$ (à esquerda)`,
        },
        {
          statement: r`Ache as assíntotas de $f(x)=\dfrac{x^3}{x^2-1}$.`,
          hint: r`Divida: $x^3=x(x^2-1)+x$.`,
          steps: [r`$f=x+\frac{x}{x^2-1}$; verticais em $\pm1$.`],
          answer: r`$x=\pm1$ e a oblíqua $y=x$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{x\to+\infty}x\left(\sqrt{x^2+1}-x\right)$.`,
          hint: r`Conjugado.`,
          steps: [r`$\dfrac{x}{\sqrt{x^2+1}+x}\to\dfrac12$.`],
          answer: r`$\dfrac12$`,
        },
        {
          statement: r`Ache as assíntotas de $f(x)=\dfrac{\ln x}{x}$.`,
          hint: r`Olhe $x\to0^+$ e $x\to+\infty$.`,
          steps: [r`$x\to0^+$: $\ln x\to-\infty$ e $\frac1x\to+\infty$, então $f\to-\infty$.`, r`$x\to+\infty$: $f\to0$ (o log perde para $x$).`],
          answer: r`Vertical $x=0$ e horizontal $y=0$`,
        },
      ],
    ],
  },
};
