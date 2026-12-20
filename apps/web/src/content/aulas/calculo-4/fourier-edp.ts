import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

/** Soma parcial da série de Fourier da onda quadrada (±1 em (−π, π)). */
function squareWave(terms: number) {
  return (x: number) => {
    let sum = 0;
    for (let k = 0; k < terms; k++) {
      const n = 2 * k + 1;
      sum += Math.sin(n * x) / n;
    }
    return (4 / Math.PI) * sum;
  };
}

export const c4Fourier: Lesson = {
  slug: "serie-de-fourier",
  title: "Série de Fourier",
  summary: "Coeficientes de Fourier, funções pares e ímpares, extensões de meio período, convergência e Parseval.",
  goals: [
    "Calcular os coeficientes de Fourier de uma função periódica",
    "Usar a paridade para simplificar e montar séries de meio período",
    "Saber para onde a série converge, inclusive nos saltos",
  ],
  sections: [
    {
      id: "ideia-de-fourier",
      title: "A ideia por trás da Série de Fourier",
      blocks: [
        {
          type: "text",
          text: r`Em muitos problemas de física e engenharia — como vibração de cordas, sinais elétricos em circuitos e distribuição de temperatura — você precisa lidar com funções periódicas que **não** são senoides puras (como uma onda quadrada ou um dente de serra). A **Série de Fourier** resolve isso escrevendo praticamente qualquer função periódica como uma soma infinita de senos e cossenos.`,
        },
        {
          type: "intuition",
          title: "Pense como um acorde musical",
          text: r`Uma nota pura de diapasão é um único seno. Já o som de um violão tocando a mesma nota é uma mistura da frequência fundamental com vários harmônicos mais agudos ($2\times$, $3\times$, $4\times$ a frequência base). A Série de Fourier faz o caminho inverso de um acorde: ela descobre **quanto** de cada frequência ($\cos$ e $\sen$) precisa ser somado para reconstruir a função original $f(x)$.`,
        },
        {
          type: "formula",
          title: "Extensão periódica de período 2L",
          text: r`Se $f(x)$ é dada originalmente no intervalo $(-L, L)$, a série representa a **extensão periódica** de período $2L$, isto é, a função repetida indefinidamente com $$f(x+2L)=f(x).$$ No caso mais clássico, $L=\pi$ e o intervalo base é $(-\pi,\pi)$, de período $2\pi$.`,
        },
      ],
    },
    {
      id: "coeficientes",
      title: "Os coeficientes de Fourier e a paridade",
      blocks: [
        {
          type: "formula",
          title: "Série de Fourier de período 2L",
          text: r`$$f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left[a_n\cos\left(\frac{n\pi x}{L}\right)+b_n\sen\left(\frac{n\pi x}{L}\right)\right]$$ onde os coeficientes são dados pelas integrais de Euler-Fourier: $$a_n=\frac{1}{L}\int_{-L}^{L}f(x)\cos\left(\frac{n\pi x}{L}\right)dx\quad (n\ge 0), \qquad b_n=\frac{1}{L}\int_{-L}^{L}f(x)\sen\left(\frac{n\pi x}{L}\right)dx\quad (n\ge 1).$$`,
        },
        {
          type: "text",
          text: r`Repare em dois detalhes da fórmula: usamos o símbolo $\sim$ porque, antes de conferir a convergência, a série é apenas a expansão formal de $f$. E escrevemos $\frac{a_0}{2}$ (em vez de $a_0$) para que a mesma fórmula integral de $a_n$ funcione para $n=0$: com $n=0$, $\cos(0)=1$, logo $\frac{a_0}{2}=\frac{1}{2L}\int_{-L}^L f(x)\,dx$, que é exatamente o **valor médio** de $f$ no intervalo.`,
        },
        {
          type: "intuition",
          title: "Por que essas integrais isolam um único coeficiente?",
          text: r`Senos e cossenos de frequências diferentes são **ortogonais** em $[-L,L]$: se você multiplicar duas funções distintas da lista $\left\{1,\cos\frac{\pi x}{L},\sen\frac{\pi x}{L},\cos\frac{2\pi x}{L},\dots\right\}$ e integrar de $-L$ a $L$, o resultado é sempre **$0$**. Só não dá zero quando você multiplica uma função por ela mesma — e aí a integral vale $L$ (ou $2L$ no caso da constante $1$). Dividir por $L$ cancela esse fator e deixa apenas o coeficiente que você queria.`,
        },
        {
          type: "recipe",
          title: "Roteiro para calcular a Série de Fourier sem se perder",
          steps: [
            r`**Identifique $L$:** o intervalo dado é $(-L,L)$ (ou qualquer intervalo de comprimento $2L$). Por exemplo, em $(-1,1)$ temos $L=1$; em $(-\pi,\pi)$ temos $L=\pi$.`,
            r`**Cheque a paridade antes de integrar:** veja se $f(-x)=f(x)$ (par) ou $f(-x)=-f(x)$ (ímpar). Isso zera metade dos coeficientes na hora.`,
            r`**Calcule $a_0$ separado:** não tente jogar $n=0$ dentro de uma integral por partes com $n$ no denominador! Faça $a_0=\frac{1}{L}\int_{-L}^L f(x)\,dx$ à parte.`,
            r`**Calcule $a_n$ e $b_n$ para $n\ge 1$:** simplifique sempre usando $\sen(n\pi)=0$ e $\cos(n\pi)=(-1)^n$ para todo inteiro $n$.`,
          ],
        },
        {
          type: "compare",
          title: "Paridade e séries de meio período",
          left: {
            label: "Função dada em (−L, L) com simetria",
            tone: "good",
            items: [
              r`**$f$ par ($f(-x)=f(x)$):** $b_n=0$ para todo $n$; só aparecem cossenos e $a_n=\dfrac{2}{L}\displaystyle\int_0^L f(x)\cos\frac{n\pi x}{L}\,dx$.`,
              r`**$f$ ímpar ($f(-x)=-f(x)$):** $a_0=0$ e $a_n=0$; só aparecem senos e $b_n=\dfrac{2}{L}\displaystyle\int_0^L f(x)\sen\frac{n\pi x}{L}\,dx$.`,
              r`Lembre: $\text{par}\times\text{ímpar}=\text{ímpar}$, cuja integral em $[-L,L]$ é zero.`,
            ],
          },
          right: {
            label: "Função dada só em (0, L): meio período",
            tone: "neutral",
            items: [
              r`**Série de cossenos:** estenda $f$ para $(-L,0)$ de forma **par**; calcule apenas $a_n=\dfrac{2}{L}\displaystyle\int_0^L f(x)\cos\frac{n\pi x}{L}\,dx$ ($n\ge 0$).`,
              r`**Série de senos:** estenda $f$ para $(-L,0)$ de forma **ímpar**; calcule apenas $b_n=\dfrac{2}{L}\displaystyle\int_0^L f(x)\sen\frac{n\pi x}{L}\,dx$ ($n\ge 1$).`,
              r`É exatamente isso que usaremos nas EDPs do calor e da onda!`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Em provas, o erro mais comum ao integrar por partes é esquecer os sinais de $\cos(n\pi)=(-1)^n$ ou confundir $(-1)^n$ com $(-1)^{n+1}$. Escreva passo a passo a substituição do limite superior $x=L$ e do limite inferior $x=0$ antes de simplificar.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Série de Fourier de f(x) = x em (−π, π)",
          open: true,
          statement: r`Encontre a Série de Fourier de $f(x)=x$ no intervalo $(-\pi,\pi)$.`,
          understand: r`O intervalo é simétrico com $L=\pi$. Como $f(-x)=-x=-f(x)$, a função é **ímpar**, então todos os $a_n$ (inclusive $a_0$) zeram imediatamente e sobra apenas uma série de senos.`,
          steps: [
            r`**Use a paridade:** como $f(x)=x$ é ímpar, $a_0=0$ e $a_n=0$ para todo $n\ge 1$. Além disso, $x\sen(nx)$ é $\text{ímpar}\times\text{ímpar}=\text{par}$, então podemos dobrar a integral de $0$ a $\pi$: $$b_n=\frac{1}{\pi}\int_{-\pi}^{\pi}x\sen(nx)\,dx=\frac{2}{\pi}\int_0^{\pi}x\sen(nx)\,dx.$$`,
            r`**Integre por partes:** escolha $u=x$ ($du=dx$) e $dv=\sen(nx)\,dx$ ($v=-\frac{\cos(nx)}{n}$): $$\int_0^{\pi}x\sen(nx)\,dx=\left[-x\frac{\cos(nx)}{n}\right]_0^{\pi}+\frac{1}{n}\int_0^{\pi}\cos(nx)\,dx.$$`,
            r`**Avalie os dois pedaços:** o termo $\frac{1}{n}\int_0^\pi\cos(nx)\,dx=\left[\frac{\sen(nx)}{n^2}\right]_0^\pi=0$ porque $\sen(n\pi)=\sen(0)=0$. No primeiro termo, em $x=0$ zera e em $x=\pi$ fica: $$-\pi\frac{\cos(n\pi)}{n}=-\pi\frac{(-1)^n}{n}=\frac{\pi(-1)^{n+1}}{n}.$$`,
            r`**Multiplique por $\frac{2}{\pi}$:** $$b_n=\frac{2}{\pi}\cdot\frac{\pi(-1)^{n+1}}{n}=\frac{2(-1)^{n+1}}{n}.$$`,
          ],
          answer: r`$x\sim 2\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}\sen(nx)=2\left(\sen x-\frac{\sen 2x}{2}+\frac{\sen 3x}{3}-\cdots\right)$`,
          pitfalls: [
            r`Trocar o sinal de $-\,(-1)^n$: lembre que $-(-1)^n=(-1)^1(-1)^n=(-1)^{n+1}$. Para $n=1$ dá $+1$, para $n=2$ dá $-1$.`,
          ],
          takeaway: r`Identificar a paridade logo no início corta metade das integrais e permite trocar $\int_{-L}^L$ por $2\int_0^L$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Série de cossenos (meio período) de f(x) = x em (0, π)",
          open: true,
          statement: r`Encontre a série de cossenos de meio período para $f(x)=x$ em $(0,\pi)$.`,
          understand: r`A função só foi dada em $(0,\pi)$, então $L=\pi$. Como o enunciado pede **série de cossenos**, imaginamos a extensão par de $x$ para $(-\pi,\pi)$ (que é $|x|$), zeramos todos os $b_n$ e calculamos $a_0$ e $a_n$ usando $2\int_0^\pi$.`,
          steps: [
            r`**Calcule $a_0$ separado:** $$a_0=\frac{2}{\pi}\int_0^{\pi}x\,dx=\frac{2}{\pi}\left[\frac{x^2}{2}\right]_0^{\pi}=\frac{2}{\pi}\cdot\frac{\pi^2}{2}=\pi\quad\Longrightarrow\quad \frac{a_0}{2}=\frac{\pi}{2}.$$`,
            r`**Monte $a_n$ para $n\ge 1$ e integre por partes:** com $u=x$ ($du=dx$) e $dv=\cos(nx)\,dx$ ($v=\frac{\sen(nx)}{n}$): $$a_n=\frac{2}{\pi}\int_0^{\pi}x\cos(nx)\,dx=\frac{2}{\pi}\left(\left[x\frac{\sen(nx)}{n}\right]_0^{\pi}-\frac{1}{n}\int_0^{\pi}\sen(nx)\,dx\right).$$`,
            r`**Simplifique os limites:** o termo $\left[x\frac{\sen(nx)}{n}\right]_0^{\pi}$ é $0$ nos dois extremos. Integrando $-\sen(nx)$: $$a_n=\frac{2}{\pi}\left[\frac{\cos(nx)}{n^2}\right]_0^{\pi}=\frac{2}{\pi n^2}\left(\cos(n\pi)-\cos 0\right)=\frac{2\left((-1)^n-1\right)}{\pi n^2}.$$`,
            r`**Separe $n$ par e $n$ ímpar:** se $n$ é par, $(-1)^n-1=1-1=0$, então $a_n=0$. Se $n$ é ímpar, $(-1)^n-1=-2$, então $a_n=-\dfrac{4}{\pi n^2}$.`,
          ],
          answer: r`$x\sim\dfrac{\pi}{2}-\dfrac{4}{\pi}\displaystyle\sum_{k=0}^{\infty}\frac{\cos((2k+1)x)}{(2k+1)^2}=\dfrac{\pi}{2}-\dfrac{4}{\pi}\left(\cos x+\frac{\cos 3x}{9}+\frac{\cos 5x}{25}+\cdots\right)$`,
          takeaway: r`Na extensão par de $x$, os coeficientes dos termos pares desaparecem e o termo constante $\frac{a_0}{2}=\frac{\pi}{2}$ é a altura média de $x$ em $(0,\pi)$.`,
        },
        {
          type: "checkpoint",
          question: r`Para a função $f(x)=x^2+\cos(3x)$ definida em $(-\pi,\pi)$, o que você pode afirmar sobre os coeficientes da sua Série de Fourier?`,
          options: [
            {
              label: r`Todos os $a_n$ são zero`,
              feedback: r`Pelo contrário! Tanto $x^2$ quanto $\cos(3x)$ são funções **pares** ($f(-x)=f(x)$), então quem zera são os coeficientes dos senos ($b_n$).`,
            },
            {
              label: r`Todos os $b_n$ são zero`,
              correct: true,
              feedback: r`Exato! A soma de duas funções pares é par, logo $b_n=0$ para todo $n\ge 1$ — a série terá apenas o termo constante e cossenos.`,
            },
            {
              label: r`$a_0=0$, mas existem $a_n$ e $b_n$ não nulos`,
              feedback: r`Como $x^2\ge 0$ em $(-\pi,\pi)$ e a média de $\cos(3x)$ é zero, a integral de $f$ é positiva ($a_0>0$), e por ser par todos os $b_n$ se anulam.`,
            },
          ],
        },
      ],
    },
    {
      id: "convergencia",
      title: "Convergência, fenômeno de Gibbs e Parseval",
      blocks: [
        {
          type: "text",
          text: r`Calculamos os coeficientes, mas fica a pergunta: somando todos os infinitos senos e cossenos, a série converge exatamente para $f(x)$? E o que acontece nos pontos em que $f$ dá um "salto"? O **Teorema de Dirichlet** dá a resposta completa.`,
        },
        {
          type: "formula",
          title: "Teorema de Dirichlet (convergência pontual)",
          text: r`Se a extensão periódica de $f$ e sua derivada $f'$ são contínuas por partes, então a Série de Fourier de $f$ converge em **todo** ponto $x$ para: $$\begin{cases} f(x), & \text{se } f \text{ é contínua em } x,\\[6pt] \dfrac{f(x^+)+f(x^-)}{2}, & \text{se } f \text{ tem um salto em } x. \end{cases}$$ Nos extremos do intervalo ($x=-L$ e $x=L$), lembre de olhar para o salto da **extensão periódica**, então a série converge para $\dfrac{f(-L^+)+f(L^-)}{2}$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Somas parciais da série da onda quadrada, com 3 e com 15 termos, aproximando a função que vale −1 em (−π, 0) e 1 em (0, π), com pequenos picos perto dos saltos.",
            caption: "Onda quadrada: somas parciais com 3 e com 15 termos",
            x: [-Math.PI, Math.PI],
            y: [-1.4, 1.4],
            curves: [
              { f: squareWave(3), label: "3 termos", color: 2 },
              { f: squareWave(15), label: "15 termos", color: 1 },
            ],
          },
        },
        {
          type: "intuition",
          title: "O fenômeno de Gibbs: por que sobram aquelas pontinhas?",
          text: r`Cada soma parcial finita é uma soma de senos e cossenos, portanto é sempre uma curva **contínua e suave**. Ao tentar imitar um degrau vertical instantâneo (como na onda quadrada de $-1$ para $+1$ em $x=0$), a curva contínua "passa do ponto" em cerca de $9\%$ da altura do salto logo antes e logo depois da descontinuidade. Mesmo aumentando de $15$ para $1000$ termos, esse pico de $\sim 9\%$ **não diminui de altura** — ele apenas fica mais estreito e espremido contra o salto.`,
        },
        {
          type: "formula",
          title: "Identidade de Parseval",
          text: r`$$\frac{1}{L}\int_{-L}^{L}\left[f(x)\right]^2\,dx=\frac{a_0^2}{2}+\sum_{n=1}^{\infty}\left(a_n^2+b_n^2\right)$$ Em linguagem de sinais, o lado esquerdo mede a energia (ou potência média) da função no espaço, e o lado direito soma a energia contida em cada harmônico.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Somando 1 + 1/4 + 1/9 + ... com Parseval",
          open: true,
          statement: r`Use a Série de Fourier de $f(x)=x$ em $(-\pi,\pi)$ e a Identidade de Parseval para calcular $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2}$.`,
          understand: r`No Exemplo 1 já achamos que, para $f(x)=x$ em $(-\pi,\pi)$, temos $L=\pi$, $a_n=0$ e $b_n=\frac{2(-1)^{n+1}}{n}$. A Identidade de Parseval relaciona a integral de $x^2$ diretamente com $\sum b_n^2$.`,
          steps: [
            r`**Calcule o lado esquerdo de Parseval** ($\frac{1}{L}\int_{-L}^L f^2\,dx$ com $L=\pi$): $$\frac{1}{\pi}\int_{-\pi}^{\pi}x^2\,dx=\frac{1}{\pi}\left[\frac{x^3}{3}\right]_{-\pi}^{\pi}=\frac{1}{\pi}\cdot\frac{2\pi^3}{3}=\frac{2\pi^2}{3}.$$`,
            r`**Monte o lado direito de Parseval** usando $a_0=a_n=0$ e $b_n^2=\dfrac{4}{n^2}$: $$\frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2)=\sum_{n=1}^{\infty}\frac{4}{n^2}=4\sum_{n=1}^{\infty}\frac{1}{n^2}.$$`,
            r`**Iguale os dois lados e isole a série:** $$\frac{2\pi^2}{3}=4\sum_{n=1}^{\infty}\frac{1}{n^2}\quad\Longrightarrow\quad \sum_{n=1}^{\infty}\frac{1}{n^2}=\frac{2\pi^2}{12}=\frac{\pi^2}{6}.$$`,
          ],
          answer: r`$\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2}=\dfrac{\pi^2}{6}$`,
          takeaway: r`Para calcular somas numéricas em prova, você tem duas armas na Série de Fourier: substituir um ponto estratégico $x$ usando o Teorema de Dirichlet, ou aplicar a Identidade de Parseval.`,
        },
        {
          type: "checkpoint",
          question: r`A série do Exemplo 1 ($f(x)=x$ em $(-\pi,\pi)$, estendida periodicamente) converge para qual valor em $x=\pi$?`,
          options: [
            {
              label: r`$\pi$`,
              feedback: r`Cuidado! Logo à esquerda de $\pi$ a função tende a $\pi$, mas logo à direita começa o próximo período em $-\pi$. Há um salto em $x=\pi$, então a série não converge para $\pi$.`,
            },
            {
              label: r`$0$`,
              correct: true,
              feedback: r`Isso! Pelo Teorema de Dirichlet, no salto em $x=\pi$ a série converge para a média dos limites laterais: $\dfrac{f(\pi^-)+f(\pi^+)}{2}=\dfrac{\pi+(-\pi)}{2}=0$ (o que bate com $\sen(n\pi)=0$ em todos os termos!).`,
            },
            {
              label: r`Não converge em $x=\pi$`,
              feedback: r`A série converge sim! O Teorema de Dirichlet garante convergência mesmo nos saltos, para o ponto médio entre o limite à esquerda e o limite à direita.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual o período de $\sen3x$?`, r`$\frac{2\pi}{\omega}$.`, [r`$\omega=3$.`], r`$\dfrac{2\pi}{3}$`),
      ex(r`A série de $f(x)=x$ em $(-\pi,\pi)$ tem cossenos?`, r`Paridade.`, [r`$x$ é ímpar: $a_n=0$.`], r`Não: só senos`),
      ex(r`Série de Fourier de $f=1$ em $(-\pi,\pi)$.`, r`$a_0=\frac1\pi\int_{-\pi}^\pi1\,dx$.`, [r`$a_0=2$; os outros coeficientes são $0$.`], r`A própria constante $1$ ($\frac{a_0}{2}=1$)`),
      ex(r`Série de Fourier de $3\sen2x+\cos x$.`, r`Já está na forma de série.`, [r`$a_1=1$, $b_2=3$, demais nulos.`], r`Ela mesma: $\cos x+3\sen2x$`),
      ex(r`$|x|$ em $(-\pi,\pi)$ terá série de senos ou de cossenos?`, r`Paridade.`, [r`$|x|$ é par.`], r`Só cossenos`),
    ],
    [
      ex(r`Série de $f(x)=x$ em $(-\pi,\pi)$.`, r`Ímpar; integre por partes.`, [r`$b_n=\frac{2(-1)^{n+1}}{n}$.`], r`$x=2\sum\dfrac{(-1)^{n+1}}{n}\sen nx$`),
      ex(r`Onda quadrada: $-1$ em $(-\pi,0)$ e $1$ em $(0,\pi)$.`, r`Ímpar: $b_n=\frac2\pi\int_0^\pi\sen nx\,dx$.`, [r`$b_n=\frac{2(1-(-1)^n)}{n\pi}$: $\frac4{n\pi}$ para $n$ ímpar, $0$ para par.`], r`$\dfrac4\pi\left(\sen x+\dfrac{\sen3x}{3}+\dfrac{\sen5x}{5}+\cdots\right)$`),
      ex(r`Para quanto converge a série da onda quadrada em $x=0$?`, r`Média do salto.`, [r`$\frac{-1+1}{2}$.`], r`$0$`),
      ex(r`Série de $|x|$ em $(-\pi,\pi)$.`, r`Par: $a_n=\frac2\pi\int_0^\pi x\cos nx\,dx$.`, [r`$a_0=\pi$; $a_n=\frac{2((-1)^n-1)}{\pi n^2}$: $-\frac{4}{\pi n^2}$ para $n$ ímpar.`], r`$|x|=\dfrac\pi2-\dfrac4\pi\sum_{n\text{ ímpar}}\dfrac{\cos nx}{n^2}$`),
      ex(r`Série de $x^2$ em $(-\pi,\pi)$.`, r`Par; partes duas vezes.`, [r`$a_0=\frac{2\pi^2}{3}$; $a_n=\frac{4(-1)^n}{n^2}$.`], r`$x^2=\dfrac{\pi^2}{3}+4\sum\dfrac{(-1)^n}{n^2}\cos nx$`),
    ],
    [
      ex(r`Use a série de $x^2$ em $x=\pi$ para somar $\sum\frac1{n^2}$.`, r`$\cos n\pi=(-1)^n$.`, [r`$\pi^2=\frac{\pi^2}3+4\sum\frac1{n^2}$.`], r`$\sum\dfrac1{n^2}=\dfrac{\pi^2}{6}$`),
      ex(r`Use a onda quadrada em $x=\frac\pi2$ para somar $1-\frac13+\frac15-\cdots$.`, r`$\sen\frac{n\pi}{2}$ alterna $1,-1$ nos ímpares.`, [r`$1=\frac4\pi\left(1-\frac13+\frac15-\cdots\right)$.`], r`$\dfrac\pi4$`),
      ex(r`Série de $f(x)=x$ em $(-1,1)$ (período $2$).`, r`$L=1$, ímpar.`, [r`$b_n=2\int_0^1x\sen n\pi x\,dx=\frac{2(-1)^{n+1}}{n\pi}$.`], r`$x=\dfrac2\pi\sum\dfrac{(-1)^{n+1}}{n}\sen n\pi x$`),
      ex(r`Série de senos (meio período) de $f=1$ em $(0,\pi)$.`, r`Estenda como ímpar.`, [r`É a onda quadrada.`], r`$\dfrac4\pi\sum_{n\text{ ímpar}}\dfrac{\sen nx}{n}$`),
      ex(r`O que é o fenômeno de Gibbs?`, r`Somas parciais perto de saltos.`, [r`Ficam ultrapassando o valor em cerca de $9\%$ do salto, por mais termos que se usem.`], r`Uma ultrapassagem de cerca de $9\%$ do salto perto das descontinuidades`),
    ],
    [
      ex(r`Parseval com $f=x$ em $(-\pi,\pi)$.`, r`$\frac1\pi\int x^2dx=\sum b_n^2$.`, [r`$\frac{2\pi^2}{3}=\sum\frac{4}{n^2}$.`], r`$\sum\dfrac1{n^2}=\dfrac{\pi^2}{6}$`),
      ex(r`Série de cossenos (meio período) de $f=x$ em $(0,\pi)$.`, r`Estenda como par: é $|x|$.`, [r`Mesma série de $|x|$.`], r`$\dfrac\pi2-\dfrac4\pi\sum_{n\text{ ímpar}}\dfrac{\cos nx}{n^2}$`),
      ex(r`Forma complexa: fórmula de $c_n$ no período $2\pi$.`, r`$f=\sum c_ne^{inx}$.`, [r`Ortogonalidade de $e^{inx}$.`], r`$c_n=\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}f(x)e^{-inx}dx$`),
      ex(r`Série de $|\sen x|$.`, r`Par, período $\pi$.`, [r`$a_0=\frac4\pi$ e $a_{2k}=-\frac{4}{\pi(4k^2-1)}$.`], r`$|\sen x|=\dfrac2\pi-\dfrac4\pi\sum_{k\ge1}\dfrac{\cos2kx}{4k^2-1}$`),
      ex(r`Derive termo a termo a série de $x^2$. O que sai?`, r`$\frac{d}{dx}\cos nx=-n\sen nx$.`, [r`$-4\sum\frac{(-1)^nn\sen nx}{n^2}=4\sum\frac{(-1)^{n+1}}{n}\sen nx$.`], r`A série de $2x$ (coerente com $(x^2)'=2x$)`),
    ],
  ],
  moreTopics: [],
};

export const c4ValorContorno: Lesson = {
  slug: "problema-de-valor-de-contorno",
  title: "Problema de Valor de Contorno",
  summary: "Problemas de autovalores, condições de Dirichlet, Neumann e periódicas, e a ortogonalidade das autofunções.",
  goals: [
    "Diferenciar problema de valor inicial e de contorno",
    "Encontrar autovalores e autofunções de y'' + λy = 0",
    "Usar a ortogonalidade para expandir funções",
  ],
  sections: [
    {
      id: "pvi-vs-pvc",
      title: "PVI vs. PVC: o que muda na prática?",
      blocks: [
        {
          type: "text",
          text: r`Em EDOs anteriores, você resolvia Problemas de Valor Inicial (PVI): recebia $y(0)$ e $y'(0)$ no **mesmo ponto** $t=0$ e achava uma única solução. Num **Problema de Valor de Contorno (PVC)**, as condições são impostas em **pontos diferentes**, como as duas extremidades $x=0$ e $x=L$ de uma barra ou corda — e isso muda tudo: o problema pode ter **nenhuma**, **uma única** ou **infinitas** soluções.`,
        },
        {
          type: "compare",
          title: "Valor Inicial (PVI) vs. Valor de Contorno (PVC)",
          left: {
            label: "PVI (condições no mesmo ponto)",
            tone: "neutral",
            items: [
              r`Ex.: $y''+y=0$, com $y(0)=1$ e $y'(0)=0$.`,
              r`Com coeficientes contínuos, existe **solução única**.`,
              r`Representa evolução no tempo a partir de um estado inicial.`,
            ],
          },
          right: {
            label: "PVC (condições nas pontas do intervalo)",
            tone: "neutral",
            items: [
              r`Ex.: $y''+\lambda y=0$, com $y(0)=0$ e $y(L)=0$.`,
              r`Sempre admite a solução nula $y\equiv 0$ (trivial).`,
              r`Só existem soluções **não nulas** (autofunções) para valores especiais de $\lambda$ (autovalores).`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Pense numa corda de violão presa nas duas pontas",
          text: r`Se você prender uma corda em $x=0$ e $x=L$ e tentar fazê-la vibrar em forma de onda estacionária, ela não aceita qualquer frequência: só "encaixam" entre as pontas exatamente $1, 2, 3, \dots$ meios comprimentos de onda. Esses formatos permitidos são as **autofunções**, e os parâmetros $\lambda$ que os produzem são os **autovalores**.`,
        },
      ],
    },
    {
      id: "autovalores",
      title: "Autovalores e autofunções",
      blocks: [
        {
          type: "text",
          text: r`O PVC mais importante de Cálculo 4 é $y''+\lambda y=0$ em $[0,L]$ com condições homogêneas (iguais a zero) nas extremidades. Como o formato da solução geral da EDO muda conforme o sinal da constante $\lambda$, você **precisa analisar os três regimes**: $\lambda<0$, $\lambda=0$ e $\lambda>0$.`,
        },
        {
          type: "recipe",
          title: "Roteiro para resolver y'' + λy = 0 sem deixar escapar nenhum autovalor",
          steps: [
            r`**Teste $\lambda<0$:** escreva $\lambda=-\mu^2$ (com $\mu>0$). A EDO fica $y''-\mu^2 y=0$, cuja solução geral é $y(x)=c_1\cosh(\mu x)+c_2\senh(\mu x)$ (use $\cosh$ e $\senh$ em vez de $e^{\pm\mu x}$: em $x=0$, $\cosh 0=1$ e $\senh 0=0$ simplificam muito!).`,
            r`**Teste $\lambda=0$:** a EDO vira $y''=0$, cuja solução é a reta $y(x)=c_1+c_2x$. Aplique as condições de contorno para ver se $c_1$ e $c_2$ são forçados a zero ou se sobra alguma constante/reta não nula.`,
            r`**Teste $\lambda>0$:** escreva $\lambda=\mu^2$ (com $\mu>0$). A EDO é $y''+\mu^2 y=0$, com solução $y(x)=c_1\cos(\mu x)+c_2\sen(\mu x)$. Imponha as condições e procure os valores de $\mu>0$ que permitem $c_1$ ou $c_2$ diferente de zero.`,
          ],
        },
        {
          type: "formula",
          title: "Os três casos clássicos em [0, L]",
          text: r`$$\begin{array}{l|l|l}\text{Condições de contorno} & \text{Autovalores }\lambda_n & \text{Autofunções }y_n(x)\\\hline y(0)=0,\ y(L)=0\text{ (Dirichlet)} & \lambda_n=\left(\dfrac{n\pi}{L}\right)^2,\ n\ge 1 & \sen\left(\dfrac{n\pi x}{L}\right)\\[8pt] y'(0)=0,\ y'(L)=0\text{ (Neumann)} & \lambda_n=\left(\dfrac{n\pi}{L}\right)^2,\ n\ge 0 & \cos\left(\dfrac{n\pi x}{L}\right)\ (\text{inclui }y_0=1)\\[8pt] y(0)=0,\ y'(L)=0\text{ (Mista)} & \lambda_n=\left(\dfrac{(2n-1)\pi}{2L}\right)^2,\ n\ge 1 & \sen\left(\dfrac{(2n-1)\pi x}{2L}\right)\end{array}$$`,
        },
        {
          type: "warning",
          text: r`Nunca pule o teste de $\lambda=0$! No caso de **Neumann** ($y'(0)=y'(L)=0$), $\lambda=0$ **é** um autovalor, com autofunção constante $y_0(x)=1$. Se você esquecer dele, vai perder o termo constante nas expansões em cossenos (como a temperatura média de uma barra isolada).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Dirichlet: y'' + λy = 0, y(0) = y(π) = 0",
          open: true,
          statement: r`Determine todos os autovalores e autofunções de $y''+\lambda y=0$ com $y(0)=0$ e $y(\pi)=0$.`,
          understand: r`Temos condições de Dirichlet nas duas pontas de $[0,\pi]$. Vamos testar os três sinais de $\lambda$ para garantir que só $\lambda>0$ gera soluções não nulas.`,
          steps: [
            r`**Para $\lambda=-\mu^2<0$ ($\mu>0$):** $y(x)=c_1\cosh(\mu x)+c_2\senh(\mu x)$. De $y(0)=0$, vem $c_1\cdot 1+c_2\cdot 0=0\Rightarrow c_1=0$. De $y(\pi)=0$, vem $c_2\senh(\mu\pi)=0$. Como $\mu\pi>0$ e $\senh(z)=0\iff z=0$, temos $\senh(\mu\pi)\ne 0$, logo $c_2=0$. Só solução trivial.`,
            r`**Para $\lambda=0$:** $y(x)=c_1+c_2x$. De $y(0)=0\Rightarrow c_1=0$; de $y(\pi)=0\Rightarrow c_2\pi=0\Rightarrow c_2=0$. Só solução trivial.`,
            r`**Para $\lambda=\mu^2>0$ ($\mu>0$):** $y(x)=c_1\cos(\mu x)+c_2\sen(\mu x)$. De $y(0)=0$, obtemos $c_1=0$, sobrando $y(x)=c_2\sen(\mu x)$.`,
            r`**Aplique $y(\pi)=0$:** precisamos de $c_2\sen(\mu\pi)=0$. Para não cair na solução nula ($c_2=0$), exigimos $\sen(\mu\pi)=0$, o que ocorre para $\mu\pi=n\pi$, isto é, $\mu=n$ ($n=1,2,3,\dots$, pois $\mu>0$).`,
          ],
          answer: r`Autovalores $\lambda_n=n^2$ e autofunções $y_n(x)=\sen(nx)$, para $n=1,2,3,\dots$`,
          takeaway: r`Usar $\cosh$ e $\senh$ no caso $\lambda<0$ torna a aplicação da condição em $x=0$ imediata e evita resolver sistemas de exponenciais.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Condição mista: y(0) = 0 e y'(L) = 0",
          open: true,
          statement: r`Encontre os autovalores e autofunções de $y''+\lambda y=0$ com $y(0)=0$ e $y'(L)=0$.`,
          understand: r`Aqui fixamos o valor em $x=0$ e zeramos a derivada em $x=L$ (fisicamente, uma corda presa em $x=0$ e livre em $x=L$). O roteiro dos três casos continua idêntico.`,
          steps: [
            r`**$\lambda=-\mu^2<0$:** $y=c_1\cosh(\mu x)+c_2\senh(\mu x)$. Como $y(0)=0$, $c_1=0$ e sobra $y'(x)=c_2\mu\cosh(\mu x)$. Em $x=L$, $c_2\mu\cosh(\mu L)=0$; como $\cosh(\mu L)\ge 1>0$ e $\mu>0$, força $c_2=0$.`,
            r`**$\lambda=0$:** $y=c_1+c_2x$ com $y(0)=0\Rightarrow c_1=0$, e $y'(L)=c_2=0$. Novamente só $y\equiv 0$.`,
            r`**$\lambda=\mu^2>0$:** $y=c_1\cos(\mu x)+c_2\sen(\mu x)$. De $y(0)=0\Rightarrow c_1=0$. Derivando $y=c_2\sen(\mu x)$, temos $y'(x)=c_2\mu\cos(\mu x)$.`,
            r`**Aplique $y'(L)=0$ com $c_2\ne 0$:** exigimos $\cos(\mu L)=0$. O cosseno zera nos múltiplos ímpares de $\frac{\pi}{2}$: $$\mu L=\frac{(2n-1)\pi}{2}\quad (n=1,2,3,\dots)\quad\Longrightarrow\quad \mu_n=\frac{(2n-1)\pi}{2L}.$$`,
          ],
          answer: r`$\lambda_n=\left(\dfrac{(2n-1)\pi}{2L}\right)^2$ e $y_n(x)=\sen\left(\dfrac{(2n-1)\pi x}{2L}\right)$, para $n=1,2,3,\dots$`,
          pitfalls: [
            r`Escrever $\frac{n\pi}{2L}$ em vez de $\frac{(2n-1)\pi}{2L}$: para $n=2$, $\frac{2\pi}{2L}=\frac{\pi}{L}$ daria $\cos(\pi)=-1\ne 0$!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`No PVC $y''+\lambda y=0$ em $[0,L]$ com condições de Neumann $y'(0)=0$ e $y'(L)=0$, o valor $\lambda=0$ é autovalor?`,
          options: [
            {
              label: r`Não, porque $\lambda=0$ sempre dá apenas a solução nula $y\equiv 0$`,
              feedback: r`Isso vale quando pelo menos uma ponta tem $y=0$. Com derivada nula nas duas pontas, a constante sobrevive!`,
            },
            {
              label: r`Sim, com autofunção constante $y_0(x)=1$`,
              correct: true,
              feedback: r`Correto! Para $\lambda=0$, $y(x)=c_1+c_2x$ tem $y'(x)=c_2$. Impondo $y'(0)=y'(L)=0$, obtemos apenas $c_2=0$, deixando $c_1$ livre ($y_0=1$ é solução não nula).`,
            },
          ],
        },
      ],
    },
    {
      id: "ortogonalidade",
      title: "Ortogonalidade (Sturm-Liouville)",
      blocks: [
        {
          type: "text",
          text: r`Por que todo problema de contorno como esses gera famílias de funções que funcionam igualzinho à Série de Fourier? Porque eles são exemplos de **problemas de Sturm-Liouville**, que têm a forma geral $\big(p(x)y'\big)'+q(x)y+\lambda w(x)y=0$ com condições homogêneas nas pontas ($p,w>0$). Sempre que um PVC tem essa estrutura, os autovalores são reais e autofunções de autovalores diferentes são **ortogonais**.`,
        },
        {
          type: "formula",
          title: "Ortogonalidade e expansão em autofunções",
          text: r`Para o caso clássico dos senos em $[0,L]$: $$\int_0^L\sen\left(\frac{m\pi x}{L}\right)\sen\left(\frac{n\pi x}{L}\right)dx=\begin{cases}0,&m\ne n\\[6pt]\dfrac{L}{2},&m=n\end{cases}$$ Mais geralmente, se $\{y_n\}$ são autofunções ortogonais (com peso $w(x)=1$), expandimos $f(x)=\displaystyle\sum c_n y_n(x)$ calculando cada coeficiente por projeção: $$c_n=\frac{\displaystyle\int_0^L f(x)y_n(x)\,dx}{\displaystyle\int_0^L \left[y_n(x)\right]^2\,dx}.$$`,
        },
        {
          type: "intuition",
          title: "Pense em vetores perpendiculares",
          text: r`Imagine cada autofunção $y_n(x)$ como um eixo perpendicular aos outros no espaço das funções, onde o "produto escalar" é a integral $\langle f,g\rangle=\int_0^L f(x)g(x)\,dx$. Para descobrir quanto de $y_n$ existe dentro de $f(x)$, fazemos exatamente a projeção ortogonal $\frac{\langle f,y_n\rangle}{\langle y_n,y_n\rangle}$: todos os outros modos $m\ne n$ dão integral zero e somem!`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o valor de $\displaystyle\int_0^\pi \sen(2x)\sen(5x)\,dx$?`,
          options: [
            {
              label: r`$0$`,
              correct: true,
              feedback: r`Exato! Como $y_2=\sen(2x)$ e $y_5=\sen(5x)$ são autofunções de autovalores distintos ($\lambda_2=4\ne\lambda_5=25$) do mesmo problema de Sturm-Liouville em $[0,\pi]$, elas são ortogonais e a integral do produto é zero.`,
            },
            {
              label: r`$\dfrac{\pi}{2}$`,
              feedback: r`$\frac{\pi}{2}$ seria o resultado se as frequências fossem iguais ($m=n$, como $\int_0^\pi\sen^2(2x)\,dx$). Para $m\ne n$, a ortogonalidade dá $0$.`,
            },
            {
              label: r`$\pi$`,
              feedback: r`Não! Pelo teorema de Sturm-Liouville (ou pela identidade de produto para soma), senos de frequências inteiras diferentes integram zero em $[0,\pi]$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Autovalores de $y''+\lambda y=0$, $y(0)=y(\pi)=0$.`, r`$\sen\mu\pi=0$.`, [r`$\mu=n$.`], r`$\lambda_n=n^2$, $y_n=\sen nx$`),
      ex(r`O mesmo em $[0,L]$.`, r`$\sen\mu L=0$.`, [r`$\mu=\frac{n\pi}{L}$.`], r`$\lambda_n=\left(\frac{n\pi}{L}\right)^2$, $y_n=\sen\frac{n\pi x}{L}$`),
      ex(r`Com $\lambda=0$ e $y(0)=y(\pi)=0$, há solução não nula?`, r`$y=c_1+c_2x$.`, [r`$c_1=0$ e $c_2\pi=0$.`], r`Não: só $y=0$`),
      ex(r`$y''+4y=0$, $y(0)=0$, $y\left(\frac\pi2\right)=0$.`, r`$y=c_2\sen2x$.`, [r`$\sen\pi=0$: vale para todo $c_2$.`], r`Infinitas soluções: $y=c\sen2x$`),
      ex(r`$y''+y=0$, $y(0)=0$, $y(\pi)=1$.`, r`$y=c\sen x$.`, [r`$y(\pi)=0\ne1$.`], r`Não tem solução`),
    ],
    [
      ex(r`Autovalores com $y'(0)=y'(\pi)=0$.`, r`$y=c_1\cos\mu x$; $\sen\mu\pi=0$.`, [r`Inclui $\lambda=0$ com $y$ constante.`], r`$\lambda_n=n^2$ ($n\ge0$), $y_n=\cos nx$`),
      ex(r`Autovalores com $y(0)=0$, $y'(L)=0$.`, r`$y=\sen\mu x$, $\cos\mu L=0$.`, [r`$\mu L=\frac{(2n-1)\pi}{2}$.`], r`$\lambda_n=\left(\frac{(2n-1)\pi}{2L}\right)^2$`),
      ex(r`Com $\lambda=-\mu^2<0$ e $y(0)=y(L)=0$, o que acontece?`, r`$y=c_1\cosh\mu x+c_2\senh\mu x$.`, [r`$c_1=0$; $\senh\mu L\ne0$, então $c_2=0$.`], r`Só a solução nula`),
      ex(r`Calcule $\int_0^\pi\sen2x\sen3x\,dx$.`, r`Ortogonalidade.`, [r`$m\ne n$.`], r`$0$`),
      ex(r`Primeiro autovalor de $y''+\lambda y=0$, $y(0)=y(1)=0$.`, r`$\lambda_n=(n\pi)^2$.`, [r`$n=1$.`], r`$\lambda_1=\pi^2$, $y_1=\sen\pi x$`),
    ],
    [
      ex(r`Condições periódicas em $[-\pi,\pi]$: $y(-\pi)=y(\pi)$ e $y'(-\pi)=y'(\pi)$.`, r`Os dois, seno e cosseno, servem.`, [r`$\lambda=n^2$, e para $n\ge1$ há duas autofunções.`], r`$\lambda_n=n^2$: $1$, $\cos nx$ e $\sen nx$`),
      ex(r`Autovalores com $y'(0)=0$ e $y(\pi)=0$.`, r`$y=\cos\mu x$, $\cos\mu\pi=0$.`, [r`$\mu=\frac{2n-1}{2}$.`], r`$\lambda_n=\left(\frac{2n-1}{2}\right)^2$, $y_n=\cos\frac{(2n-1)x}{2}$`),
      ex(r`Expanda $f=1$ em $\sen nx$ no intervalo $(0,\pi)$.`, r`$c_n=\frac{2}{\pi}\int_0^\pi\sen nx\,dx$.`, [r`$c_n=\frac{4}{n\pi}$ para ímpares, $0$ para pares.`], r`$1=\dfrac4\pi\sum_{n\text{ ímpar}}\dfrac{\sen nx}{n}$`),
      ex(r`$y''+y=0$, $y(0)=0$, $y(\pi)=0$: quantas soluções?`, r`$y=c\sen x$.`, [r`Qualquer $c$ serve.`], r`Infinitas`),
      ex(r`$y''-y=0$, $y(0)=0$, $y(1)=1$.`, r`$y=c\senh x$.`, [r`$c\senh1=1$.`], r`$y=\dfrac{\senh x}{\senh1}$`),
    ],
    [
      ex(r`Condição de Robin: $y''+\lambda y=0$, $y(0)=0$, $y'(1)+y(1)=0$. Que equação dá os autovalores?`, r`$y=\sen\mu x$.`, [r`$\mu\cos\mu+\sen\mu=0$.`], r`$\tg\mu=-\mu$, com $\lambda=\mu^2$ (equação transcendente)`),
      ex(r`Coluna de comprimento $L$ biapoiada: $EIy''+Py=0$, $y(0)=y(L)=0$. Carga crítica?`, r`$\lambda=\frac{P}{EI}$.`, [r`Primeiro autovalor $\frac{\pi^2}{L^2}$.`], r`$P_{cr}=\dfrac{\pi^2EI}{L^2}$ (Euler)`),
      ex(r`Por que as autofunções de Sturm-Liouville são ortogonais?`, r`Integre por partes $y_m(py_n')'-y_n(py_m')'$.`, [r`Com as condições de contorno os termos de fronteira somem, sobrando $(\lambda_n-\lambda_m)\int y_my_n=0$.`], r`Se $\lambda_m\ne\lambda_n$, então $\int y_my_nw\,dx=0$`),
      ex(r`$x^2y''+xy'+\lambda y=0$, $y(1)=y(e)=0$.`, r`Euler: $y=x^m$ com $m^2+\lambda=0$.`, [r`$y=c_1\cos(\mu\ln x)+c_2\sen(\mu\ln x)$; $y(1)=0$ dá $c_1=0$; $\sen\mu=0$.`], r`$\lambda_n=n^2\pi^2$, $y_n=\sen(n\pi\ln x)$`),
      ex(r`$y''=1$, $y(0)=y(1)=0$.`, r`Integre duas vezes.`, [r`$y=\frac{x^2}{2}+c_1x+c_2$; $c_2=0$, $c_1=-\frac12$.`], r`$y=\dfrac{x^2-x}{2}$`),
    ],
  ],
  moreTopics: [],
};

export const c4Calor: Lesson = {
  slug: "edp-equacoes-do-calor",
  title: "EDP - Equações do Calor",
  summary: "Separação de variáveis para a equação do calor, extremidades a temperatura fixa ou isoladas, e o estado estacionário.",
  goals: [
    "Separar variáveis na equação do calor",
    "Montar a solução como série com os coeficientes de Fourier",
    "Tratar extremidades isoladas e temperaturas não nulas",
  ],
  sections: [
    {
      id: "modelo-calor",
      title: "O que a equação do calor descreve?",
      blocks: [
        {
          type: "text",
          text: r`Imagine uma barra metálica fina de comprimento $L$, com as laterais isoladas, onde a temperatura na posição $x$ e no instante $t$ é $u(x,t)$. Se uma região está mais quente que as vizinhas, o calor escoa naturalmente do quente para o frio até suavizar as diferenças — e a **equação do calor** traduz exatamente essa lei de difusão.`,
        },
        {
          type: "formula",
          title: "Problema clássico da barra com pontas a 0°C",
          text: r`$$u_t=k\,u_{xx},\qquad 0<x<L,\ t>0$$ com **condições de contorno** $u(0,t)=0$, $u(L,t)=0$ (pontas mantidas a $0$ grau) e **condição inicial** $u(x,0)=f(x)$ (perfil de temperatura em $t=0$). A constante $k>0$ é a **difusividade térmica** do material: quanto maior $k$, mais rápido o calor se espalha.`,
        },
        {
          type: "intuition",
          title: "Por que u_xx decide se o ponto esquenta ou esfria?",
          text: r`Lembre do Cálculo 1: a segunda derivada $u_{xx}$ mede a **concavidade** do gráfico de temperatura ao longo da barra. Onde o gráfico forma um "vale" ($u_{xx}>0$), aquele ponto está mais frio que os vizinhos dos dois lados, então recebe calor e esquenta ($u_t>0$). Onde forma um "pico" ($u_{xx}<0$), está mais quente que os vizinhos, então perde calor e esfria ($u_t<0$).`,
        },
      ],
    },
    {
      id: "separacao",
      title: "Separação de variáveis",
      blocks: [
        {
          type: "text",
          text: r`Não existe uma fórmula pronta para atacar derivadas em $t$ e em $x$ misturadas de uma só vez. O truque da **separação de variáveis** é procurar soluções especiais em forma de produto $u(x,t)=X(x)T(t)$ — que quebram a EDP em duas EDOs simples — e depois somar infinitos desses blocos (pelo princípio da superposição) para reproduzir a temperatura inicial $f(x)$.`,
        },
        {
          type: "recipe",
          title: "Os 4 passos da separação de variáveis na equação do calor",
          steps: [
            r`**Separe $x$ e $t$:** substitua $u(x,t)=X(x)T(t)$ em $u_t=k\,u_{xx}$, obtendo $X(x)T'(t)=k\,X''(x)T(t)$. Divida tudo por $k\,X(x)T(t)$: $$\frac{T'(t)}{k\,T(t)}=\frac{X''(x)}{X(x)}=-\lambda.$$ Como o lado esquerdo só depende de $t$ e o direito só de $x$, os dois precisam ser iguais a uma mesma constante $-\lambda$.`,
            r`**Resolva o PVC espacial:** as condições $u(0,t)=u(L,t)=0$ viram $X(0)=X(L)=0$ (senão $T(t)\equiv 0$ daria solução nula). Isso é o problema de Dirichlet da aula anterior: só há solução não nula para $\lambda_n=\left(\frac{n\pi}{L}\right)^2$, com $X_n(x)=\sen\left(\frac{n\pi x}{L}\right)$ ($n\ge 1$).`,
            r`**Resolva a EDO temporal:** para cada $\lambda_n$, temos $T_n'=-k\lambda_n T_n$, cuja solução é o decaimento exponencial $T_n(t)=e^{-k(n\pi/L)^2 t}$.`,
            r`**Superponha e ajuste $u(x,0)=f(x)$:** some todos os modos $u(x,t)=\sum_{n=1}^{\infty}b_n e^{-k(n\pi/L)^2 t}\sen\frac{n\pi x}{L}$. Em $t=0$, a exponencial vale $1$ e sobra $f(x)=\sum_{n=1}^{\infty}b_n\sen\frac{n\pi x}{L}$, que é a **série de senos de meio período** de $f(x)$!`,
          ],
        },
        {
          type: "formula",
          title: "Solução geral com pontas a 0°C",
          text: r`$$u(x,t)=\sum_{n=1}^{\infty}b_n\,e^{-k(n\pi/L)^2t}\sen\left(\frac{n\pi x}{L}\right),\qquad b_n=\frac{2}{L}\int_0^L f(x)\sen\left(\frac{n\pi x}{L}\right)dx$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Condição inicial em modos vs. temperatura constante",
          open: true,
          statement: r`Resolva $u_t=k\,u_{xx}$ com $u(0,t)=u(L,t)=0$ em dois casos: (a) $L=1$, $k=1$ e $u(x,0)=\sen(\pi x)-3\sen(2\pi x)$; (b) $u(x,0)=100$.`,
          understand: r`No item (a), $f(x)$ já está escrita como soma de autofunções $\sen\frac{n\pi x}{L}$, então não precisamos integrar — basta comparar os coeficientes! No item (b), precisamos calcular a integral dos $b_n$.`,
          steps: [
            r`**Item (a) — Leitura direta dos coeficientes:** com $L=1$, a série em $t=0$ é $\sum_{n=1}^{\infty}b_n\sen(n\pi x)$. Comparando com $\sen(\pi x)-3\sen(2\pi x)$, temos $b_1=1$, $b_2=-3$ e $b_n=0$ para $n\ge 3$. Multiplicando cada modo pelo seu decaimento $e^{-k(n\pi/L)^2 t}$ (com $k=1$, $L=1$): $$u(x,t)=e^{-\pi^2 t}\sen(\pi x)-3e^{-4\pi^2 t}\sen(2\pi x).$$`,
            r`**Item (b) — Integrando $f(x)=100$:** aplicamos a fórmula de $b_n$: $$b_n=\frac{2}{L}\int_0^L 100\sen\left(\frac{n\pi x}{L}\right)dx=\frac{200}{L}\left[-\frac{L}{n\pi}\cos\left(\frac{n\pi x}{L}\right)\right]_0^L=\frac{200}{n\pi}\left(1-\cos(n\pi)\right).$$`,
            r`**Simplifique usando $\cos(n\pi)=(-1)^n$:** se $n$ é par, $1-(-1)^n=0$. Se $n$ é ímpar, $1-(-1)^n=2$, logo $b_n=\dfrac{400}{n\pi}$.`,
          ],
          answer: r`(a) $u(x,t)=e^{-\pi^2 t}\sen(\pi x)-3e^{-4\pi^2 t}\sen(2\pi x)$;\quad (b) $u(x,t)=\dfrac{400}{\pi}\displaystyle\sum_{n\text{ ímpar}}\frac{1}{n}e^{-k(n\pi/L)^2 t}\sen\left(\frac{n\pi x}{L}\right)$`,
          takeaway: r`Sempre olhe para $u(x,0)$ antes de sair integrando: se já for uma combinação finita de $\sen\frac{n\pi x}{L}$, você lê os $b_n$ de cabeça!`,
        },
        {
          type: "checkpoint",
          question: r`Na separação $\dfrac{T'}{kT}=\dfrac{X''}{X}=-\lambda$, por que costumamos escolher $-\lambda$ (e não $+\lambda$)?`,
          options: [
            {
              label: r`Porque o sinal negativo garante que $X''+\lambda X=0$ tenha $\lambda>0$ com soluções oscilatórias ($\sen$) e $T'=-k\lambda T$ decaia no tempo`,
              correct: true,
              feedback: r`Perfeito! Com o sinal de menos, os autovalores do problema espacial ficam positivos ($\lambda_n>0$), e isso coloca $-k\lambda_n<0$ no expoente de $T_n(t)=e^{-k\lambda_n t}$, fazendo a temperatura decair fisicamente como esperado.`,
            },
            {
              label: r`Porque se usássemos $+\lambda$ a equação não teria solução alguma`,
              feedback: r`A constante é arbitrária: usar $+\lambda$ apenas trocaria o sinal de $\lambda$ (os autovalores passariam a ser negativos), mas o resultado final para $u(x,t)$ seria exatamente o mesmo. Usamos $-\lambda$ por conveniência para trabalhar com $\lambda>0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "variacoes",
      title: "Extremidades isoladas, temperaturas não nulas e decaimento",
      blocks: [
        {
          type: "text",
          text: r`Em provas, raramente fica só nas pontas a $0$ grau. Há duas variações clássicas — e você resolve as duas adaptando o mesmo método:`,
        },
        {
          type: "compare",
          title: "Pontas a temperatura zero vs. Pontas isoladas",
          left: {
            label: "Pontas fixas a 0: u(0,t) = u(L,t) = 0",
            tone: "neutral",
            items: [
              r`Autofunções: **senos** $\sen\left(\dfrac{n\pi x}{L}\right)$, $n\ge 1$.`,
              r`Não existe $\lambda=0$: todos os termos têm fator $e^{-k(n\pi/L)^2 t}$.`,
              r`Quando $t\to\infty$, todo o calor escapa pelas pontas e **$u(x,t)\to 0$**.`,
            ],
          },
          right: {
            label: "Pontas isoladas: u_x(0,t) = u_x(L,t) = 0",
            tone: "neutral",
            items: [
              r`Fluxo de calor nulo nas bordas (Neumann). Autofunções: **cossenos** $\cos\left(\dfrac{n\pi x}{L}\right)$, $n\ge 0$.`,
              r`Inclui $\lambda_0=0$ com termo constante $\dfrac{a_0}{2}$ que **não decai**.`,
              r`Quando $t\to\infty$, **$u(x,t)\to \dfrac{a_0}{2}=\dfrac{1}{L}\displaystyle\int_0^L f(x)\,dx$** (a temperatura média inicial!).`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como resolver quando as pontas têm temperaturas fixas não nulas: u(0,t) = T₁, u(L,t) = T₂",
          steps: [
            r`**Encontre o estado estacionário $w(x)$:** quando $t\to\infty$, a temperatura estabiliza ($u_t=0$), logo $w''(x)=0$ com $w(0)=T_1$ e $w(L)=T_2$. Integrando duas vezes, obtemos a reta $$w(x)=T_1+\frac{T_2-T_1}{L}x.$$`,
            r`**Separe o transitório $v(x,t)=u(x,t)-w(x)$:** como $w_t=0$ e $w_{xx}=0$, a diferença $v$ obedece à mesma equação $v_t=k\,v_{xx}$, mas agora com **pontas zeradas** $v(0,t)=v(L,t)=0$ e condição inicial $v(x,0)=f(x)-w(x)$.`,
            r`**Resolva para $v$ e some $w$:** ache $v(x,t)$ pela série de senos aplicada a $f(x)-w(x)$ e escreva $u(x,t)=w(x)+v(x,t)$.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que depois de um tempo só sobra o primeiro modo?",
          text: r`Olhe para o expoente $e^{-k(n\pi/L)^2 t}$: o número do modo aparece **ao quadrado** ($n^2$). Se o modo $n=1$ decai como $e^{-\alpha t}$, o modo $n=2$ decai como $e^{-4\alpha t}$ (quatro vezes mais rápido) e o modo $n=3$ como $e^{-9\alpha t}$ (nove vezes mais rápido)! É por isso que a condução de calor suaviza quinas e picos agudos quase imediatamente, deixando apenas uma curva suave dominada pelo primeiro modo.`,
        },
        {
          type: "warning",
          text: r`Se $u(0,t)=T_1\ne 0$ ou $u(L,t)=T_2\ne 0$, **nunca** tente separar variáveis diretamente em $u$! Se você escrever $u(x,t)=X(x)T(t)$ e igualar $X(0)T(t)=10$, o lado esquerdo varia com $t$ e o método quebra. Retire sempre o estado estacionário $w(x)$ primeiro.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Barra com pontas a 10°C e 50°C",
          open: true,
          statement: r`Monte a solução de $u_t=k\,u_{xx}$ em $0<x<L$ com $u(0,t)=10$, $u(L,t)=50$ e $u(x,0)=f(x)$.`,
          understand: r`Como as pontas não estão a $0$, não podemos separar variáveis direto. Vamos escrever $u(x,t)=w(x)+v(x,t)$ separando o perfil estacionário da parte transitória.`,
          steps: [
            r`**Calcule o estado estacionário $w(x)$:** queremos $w''=0$ com $w(0)=10$ e $w(L)=50$. A reta que liga $(0,10)$ a $(L,50)$ é: $$w(x)=10+\frac{50-10}{L}x=10+\frac{40x}{L}.$$`,
            r`**Monte o problema homogêneo para $v(x,t)=u(x,t)-w(x)$:** nas pontas, $v(0,t)=10-10=0$ e $v(L,t)=50-50=0$. Em $t=0$, $v(x,0)=f(x)-\left(10+\dfrac{40x}{L}\right)$.`,
            r`**Aplique a solução padrão de pontas nulas em $v$:** $$v(x,t)=\sum_{n=1}^{\infty}b_n\,e^{-k(n\pi/L)^2 t}\sen\left(\frac{n\pi x}{L}\right),\qquad b_n=\frac{2}{L}\int_0^L\left[f(x)-10-\frac{40x}{L}\right]\sen\left(\frac{n\pi x}{L}\right)dx.$$`,
            r`**Junte tudo em $u=w+v$:** some a reta estacionária com a série transitória.`,
          ],
          answer: r`$u(x,t)=10+\dfrac{40x}{L}+\displaystyle\sum_{n=1}^{\infty}b_n\,e^{-k(n\pi/L)^2 t}\sen\left(\frac{n\pi x}{L}\right)$, com $b_n=\dfrac{2}{L}\displaystyle\int_0^L\left[f(x)-10-\frac{40x}{L}\right]\sen\left(\frac{n\pi x}{L}\right)dx$`,
          takeaway: r`Quando $t\to\infty$, toda a série $v(x,t)$ vai a zero e a barra estabiliza exatamente na reta $10+\frac{40x}{L}$.`,
        },
        {
          type: "checkpoint",
          question: r`Uma barra de comprimento $L=\pi$ tem **pontas isoladas** ($u_x(0,t)=u_x(\pi,t)=0$) e temperatura inicial $u(x,0)=x$. Para qual temperatura a barra tende quando $t\to\infty$?`,
          options: [
            {
              label: r`$0$`,
              feedback: r`$0$ só acontece se as pontas forem mantidas a $0$ grau! Como as pontas estão isoladas, o calor não entra nem sai da barra.`,
            },
            {
              label: r`$\dfrac{\pi}{2}$`,
              correct: true,
              feedback: r`Isso! Com pontas isoladas, a energia térmica total se conserva e a temperatura se iguala na média inicial: $\dfrac{1}{\pi}\displaystyle\int_0^\pi x\,dx=\dfrac{\pi}{2}$.`,
            },
            {
              label: r`$\pi$`,
              feedback: r`$\pi$ era apenas a temperatura inicial da ponta direita. Ao longo do tempo, o lado quente esfria e o lado frio esquenta até ambos ficarem na média $\frac{\pi}{2}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Forma geral da solução com pontas a $0$ grau.`, r`Separação de variáveis.`, [r`Modos $\sen\frac{n\pi x}{L}$ com decaimento exponencial.`], r`$u=\sum b_ne^{-k(n\pi/L)^2t}\sen\frac{n\pi x}{L}$`),
      ex(r`$L=1$, $k=1$, $u(x,0)=\sen\pi x$.`, r`Só o modo $1$.`, [r`$b_1=1$.`], r`$u=e^{-\pi^2t}\sen\pi x$`),
      ex(r`Com as pontas a $0$ grau, para onde vai $u$ quando $t\to\infty$?`, r`Todos os modos decaem.`, [r`$e^{-k\lambda_nt}\to0$.`], r`$u\to0$`),
      ex(r`Estado estacionário com $u(0)=0$ e $u(L)=100$.`, r`$u_{xx}=0$: reta.`, [r`$u=\frac{100x}{L}$.`], r`$u=\dfrac{100x}{L}$`),
      ex(r`A equação do calor é elíptica, parabólica ou hiperbólica?`, r`$B^2-4AC$ com só $u_{xx}$ de 2ª ordem.`, [r`$A=k$, $B=C=0$: discriminante $0$.`], r`Parabólica`),
    ],
    [
      ex(r`$L=1$, $u(x,0)=3\sen2\pi x-\sen5\pi x$.`, r`Já está em modos.`, [r`$b_2=3$, $b_5=-1$.`], r`$u=3e^{-4\pi^2kt}\sen2\pi x-e^{-25\pi^2kt}\sen5\pi x$`),
      ex(r`Com as pontas isoladas, para onde vai a temperatura?`, r`Modo $n=0$ não decai.`, [r`$u\to\frac{a_0}{2}=\frac1L\int_0^Lf$.`], r`Para a média da temperatura inicial`),
      ex(r`Que EDOs saem de $u=X(x)T(t)$ em $u_t=ku_{xx}$?`, r`Separe.`, [r`$\frac{T'}{kT}=\frac{X''}{X}=-\lambda$.`], r`$X''+\lambda X=0$ e $T'+k\lambda T=0$`),
      ex(r`$u(x,0)=100$ com pontas a $0$: coeficientes.`, r`$b_n=\frac2L\int_0^L100\sen\frac{n\pi x}{L}dx$.`, [r`$b_n=\frac{200(1-(-1)^n)}{n\pi}$.`], r`$b_n=\dfrac{400}{n\pi}$ para $n$ ímpar e $0$ para par`),
      ex(r`Qual modo decai mais rápido?`, r`Expoente $-k(n\pi/L)^2t$.`, [r`Cresce com $n^2$.`], r`Os de $n$ maior (frequência mais alta)`),
    ],
    [
      ex(r`Pontas isoladas, $L=\pi$, $u(x,0)=1+\cos2x$.`, r`Série de cossenos: já está pronta.`, [r`O termo $1$ não decai; $\cos2x$ decai com $e^{-4kt}$.`], r`$u=1+e^{-4kt}\cos2x$`),
      ex(r`$u(0,t)=10$, $u(L,t)=50$. Como montar a solução?`, r`Tire o estado estacionário.`, [r`$w=10+40\frac xL$ e $v=u-w$ tem pontas nulas.`], r`$u=10+\dfrac{40x}{L}+\sum b_ne^{-k(n\pi/L)^2t}\sen\frac{n\pi x}{L}$`),
      ex(r`Quanto tempo até o primeiro modo cair a $1\%$?`, r`$e^{-k\pi^2t/L^2}=0{,}01$.`, [r`$t=\frac{L^2\ln100}{k\pi^2}$.`], r`$t=\dfrac{L^2\ln100}{k\pi^2}\approx0{,}47\dfrac{L^2}{k}$`),
      ex(r`Pontas isoladas, $L=\pi$, $u(x,0)=x$: limite quando $t\to\infty$.`, r`Média de $x$ em $[0,\pi]$.`, [r`$\frac1\pi\int_0^\pi x\,dx$.`], r`$\dfrac\pi2$`),
      ex(r`$u=e^{-t}\sen x$ satisfaz $u_t=u_{xx}$?`, r`Derive.`, [r`$u_t=-e^{-t}\sen x$ e $u_{xx}=-e^{-t}\sen x$.`], r`Sim`),
    ],
    [
      ex(r`Estado estacionário de $u_t=u_{xx}+2$, $u(0)=u(1)=0$.`, r`$u''=-2$.`, [r`$u=-x^2+c_1x$; $u(1)=0$ dá $c_1=1$.`], r`$u=x(1-x)$`),
      ex(r`Autofunções com $u(0,t)=0$ e $u_x(L,t)=0$.`, r`$X(0)=0$, $X'(L)=0$.`, [r`$\cos\mu L=0$.`], r`$\sen\dfrac{(2n-1)\pi x}{2L}$`),
      ex(r`Mostre que $E(t)=\int_0^Lu^2dx$ não cresce (pontas a $0$).`, r`Derive e integre por partes.`, [r`$E'=2k\int uu_{xx}=-2k\int u_x^2\le0$.`], r`$E'(t)\le0$`),
      ex(r`O que diz o princípio do máximo para o calor?`, r`Onde fica o máximo de $u$?`, [r`Não se formam picos novos no interior.`], r`O máximo é atingido em $t=0$ ou nas extremidades`),
      ex(r`Unidade da difusividade $k$ no SI.`, r`$u_t=ku_{xx}$.`, [r`$\frac{[u]}{\text{s}}=k\frac{[u]}{\text{m}^2}$.`], r`m²/s`),
    ],
  ],
  moreTopics: [],
};

export const c4Onda: Lesson = {
  slug: "edp-equacao-da-onda",
  title: "EDP - Equação da Onda",
  summary: "Corda vibrante com pontas fixas por separação de variáveis, modos normais e a solução de d'Alembert.",
  goals: [
    "Resolver a corda vibrante por separação de variáveis",
    "Interpretar modos normais e frequências",
    "Usar a fórmula de d'Alembert na corda infinita",
  ],
  sections: [
    {
      id: "modelo-onda",
      title: "Da Segunda Lei de Newton à equação da onda",
      blocks: [
        {
          type: "text",
          text: r`Enquanto o calor se difunde e apaga diferenças (primeira derivada no tempo, $u_t$), uma corda de violão esticada responde com **aceleração** ($u_{tt}$), obedecendo à Segunda Lei de Newton. Por isso, a **equação da onda** não decai para zero: ela transforma deformação em movimento e volta, oscilando indefinidamente (no modelo ideal sem atrito).`,
        },
        {
          type: "formula",
          title: "Equação da onda unidimensional",
          text: r`$$u_{tt}=c^2\,u_{xx},\qquad c=\sqrt{\frac{T}{\mu}}$$ onde $u(x,t)$ é o deslocamento vertical da corda, $T$ é a tensão, $\mu$ é a densidade linear de massa e $c$ é a **velocidade de propagação** da onda. Como a equação é de **2ª ordem em $t$**, precisamos de **duas condições iniciais**: a posição inicial $u(x,0)=f(x)$ e a velocidade inicial $u_t(x,0)=g(x)$.`,
        },
        {
          type: "compare",
          title: "Calor vs. Onda: duas físicas totalmente diferentes",
          left: {
            label: "Equação do Calor (u_t = k u_xx)",
            tone: "neutral",
            items: [
              r`1ª ordem em $t$ $\Rightarrow$ só precisa de $u(x,0)=f(x)$.`,
              r`Parte temporal: $e^{-k\lambda_n t}$ (decaimento exponencial).`,
              r`Suaviza quinas instantaneamente e perde informação do passado.`,
            ],
          },
          right: {
            label: "Equação da Onda (u_tt = c² u_xx)",
            tone: "neutral",
            items: [
              r`2ª ordem em $t$ $\Rightarrow$ precisa de $u(x,0)=f(x)$ **e** $u_t(x,0)=g(x)$.`,
              r`Parte temporal: $\cos(\omega_n t)$ e $\sen(\omega_n t)$ (oscilação pura).`,
              r`Propaga perturbações com velocidade finita $c$ preservando a energia.`,
            ],
          },
        },
      ],
    },
    {
      id: "corda",
      title: "Corda com pontas fixas e modos normais",
      blocks: [
        {
          type: "text",
          text: r`Para uma corda de comprimento $L$ presa nas extremidades ($u(0,t)=u(L,t)=0$), aplicamos a separação $u(x,t)=X(x)T(t)$ em $u_{tt}=c^2 u_{xx}$. Dividindo por $c^2 X T$, vem $$\frac{T''(t)}{c^2 T(t)}=\frac{X''(x)}{X(x)}=-\lambda.$$ O problema espacial em $x$ é exatamente o mesmo da barra ($X_n=\sen\frac{n\pi x}{L}$, $\lambda_n=\left(\frac{n\pi}{L}\right)^2$), mas no tempo surge $T_n''+\left(\frac{n\pi c}{L}\right)^2 T_n=0$ — a EDO do oscilador harmônico simples!`,
        },
        {
          type: "formula",
          title: "Solução por modos normais",
          text: r`$$u(x,t)=\sum_{n=1}^{\infty}\left[A_n\cos\left(\frac{n\pi ct}{L}\right)+B_n\sen\left(\frac{n\pi ct}{L}\right)\right]\sen\left(\frac{n\pi x}{L}\right)$$ onde os coeficientes vêm das duas condições iniciais: $$A_n=\frac{2}{L}\int_0^L f(x)\sen\left(\frac{n\pi x}{L}\right)dx,\qquad B_n=\frac{2}{n\pi c}\int_0^L g(x)\sen\left(\frac{n\pi x}{L}\right)dx.$$`,
        },
        {
          type: "intuition",
          title: "De onde sai aquele nπc no denominador de B_n?",
          text: r`Em $t=0$, $\cos(0)=1$ e $\sen(0)=0$, então $u(x,0)=\sum A_n\sen\frac{n\pi x}{L}=f(x)$ dá $A_n$ direto. Já na velocidade $u_t(x,0)$, derivar $\sen\left(\frac{n\pi ct}{L}\right)$ solta o fator $\frac{n\pi c}{L}$ pela regra da cadeia! Logo, $u_t(x,0)=\sum\left(B_n\frac{n\pi c}{L}\right)\sen\frac{n\pi x}{L}=g(x)$. Quando isolamos $B_n$, o $\frac{L}{n\pi c}$ passa multiplicando $\frac{2}{L}$ — o $L$ corta e sobra exatamente $\frac{2}{n\pi c}$!`,
        },
        {
          type: "text",
          text: r`Cada termo $n$ da soma é um **modo normal** (ou harmônico) com frequência angular $\omega_n=\frac{n\pi c}{L}$ e frequência em Hertz $f_n=\frac{\omega_n}{2\pi}=\frac{nc}{2L}$. O modo $n=1$ é o **som fundamental** ($f_1=\frac{c}{2L}$); os modos $n\ge 2$ são os harmônicos, e o modo $n$ possui $n-1$ pontos internos imóveis chamados **nós**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Corda com posição e velocidade iniciais",
          open: true,
          statement: r`Resolva a equação da onda para uma corda com $L=1$, $c=2$, pontas fixas $u(0,t)=u(1,t)=0$, posição inicial $u(x,0)=\sen(\pi x)$ e velocidade inicial $u_t(x,0)=\sen(2\pi x)$.`,
          understand: r`Tanto $f(x)=\sen(\pi x)$ quanto $g(x)=\sen(2\pi x)$ já são autofunções $\sen(n\pi x)$! Então não precisamos fazer integrais: basta ler $A_n$ de $f$ e lembrar de dividir o coeficiente de $g$ por $\frac{n\pi c}{L}$ para achar $B_n$.`,
          steps: [
            r`**Identifique os $A_n$ a partir de $u(x,0)=\sen(\pi x)$:** comparando com $\sum A_n\sen(n\pi x)$, temos $A_1=1$ e todos os outros $A_n=0$.`,
            r`**Identifique os $B_n$ a partir de $u_t(x,0)=\sen(2\pi x)$:** a série de $u_t(x,0)$ é $\sum \left(B_n\cdot\frac{n\pi c}{L}\right)\sen(n\pi x)$. Só o termo $n=2$ aparece, com coeficiente $1$: $$B_2\cdot\frac{2\pi\cdot 2}{1}=1\quad\Longrightarrow\quad 4\pi B_2=1\quad\Longrightarrow\quad B_2=\frac{1}{4\pi},$$ e todos os outros $B_n=0$.`,
            r`**Monte a solução $u(x,t)$:** substitua $L=1$, $c=2$, $A_1=1$ e $B_2=\frac{1}{4\pi}$ na fórmula dos modos: $$u(x,t)=1\cdot\cos(2\pi t)\sen(\pi x)+\frac{1}{4\pi}\sen(4\pi t)\sen(2\pi x).$$`,
          ],
          answer: r`$u(x,t)=\cos(2\pi t)\sen(\pi x)+\dfrac{1}{4\pi}\sen(4\pi t)\sen(2\pi x)$`,
          pitfalls: [
            r`Esquecer de dividir por $\frac{n\pi c}{L}=4\pi$ ao encontrar $B_2$ — é a armadilha nº 1 em prova de Equação da Onda!`,
          ],
          takeaway: r`Confira sua resposta derivando $u(x,t)$ em $t$ e jogando $t=0$: o resultado deve bater exatamente com $g(x)$.`,
        },
        {
          type: "checkpoint",
          question: r`Uma corda presa nas pontas é puxada na posição $u(x,0)=f(x)$ e **solta do repouso** ($u_t(x,0)=0$). O que acontece com os coeficientes da série?`,
          options: [
            {
              label: r`Todos os $A_n$ zeram`,
              feedback: r`Não! Os $A_n$ vêm da posição inicial $f(x)$, que não é zero. É a velocidade inicial $g(x)=0$ que zera os $B_n$.`,
            },
            {
              label: r`Todos os $B_n$ zeram`,
              correct: true,
              feedback: r`Exato! Como $g(x)=0$, todas as integrais de $B_n$ dão zero, então a solução contém apenas termos com $\cos\left(\frac{n\pi ct}{L}\right)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "dalembert",
      title: "Fórmula de d'Alembert e ondas viajantes",
      blocks: [
        {
          type: "text",
          text: r`E se a corda for tão longa que as reflexões nas pontas não importam (modelo de corda infinita, $-\infty<x<\infty$)? Nesse caso não precisamos de séries de Fourier! Fazendo a mudança de coordenadas $\xi=x-ct$ e $\eta=x+ct$, a regra da cadeia transforma $u_{tt}=c^2 u_{xx}$ na equação muito simples $u_{\xi\eta}=0$, cuja solução geral é $u(x,t)=F(x-ct)+G(x+ct)$.`,
        },
        {
          type: "formula",
          title: "Fórmula de d'Alembert (corda infinita)",
          text: r`$$u(x,t)=\frac{f(x-ct)+f(x+ct)}{2}+\frac{1}{2c}\int_{x-ct}^{x+ct}g(s)\,ds$$`,
        },
        {
          type: "intuition",
          title: "Duas metades viajando e a conexão com ondas estacionárias",
          text: r`Se você solta um pulso $f(x)$ do repouso ($g=0$), ele se divide exatamente ao meio: $\frac{1}{2}f(x-ct)$ viaja para a **direita** com velocidade $c$, e $\frac{1}{2}f(x+ct)$ viaja para a **esquerda** com velocidade $c$. E na corda finita? Pela identidade trigonométrica $\sen\alpha\cos\beta=\frac{1}{2}[\sen(\alpha-\beta)+\sen(\alpha+\beta)]$, toda onda estacionária $\cos\left(\frac{n\pi ct}{L}\right)\sen\left(\frac{n\pi x}{L}\right)$ é na verdade a soma de duas ondas idênticas viajando em sentidos opostos!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Usando d'Alembert com velocidade inicial não nula",
          open: true,
          statement: r`Resolva o problema da corda infinita $u_{tt}=9u_{xx}$ com $u(x,0)=e^{-x^2}$ e $u_t(x,0)=\cos x$.`,
          understand: r`Aqui temos $-\infty<x<\infty$, logo aplicamos a fórmula de d'Alembert. Primeiro identificamos $c$ olhando para $c^2=9$, e depois substituímos $f$ e $g$ diretamente.`,
          steps: [
            r`**Identifique a velocidade $c$:** comparando $u_{tt}=9u_{xx}$ com $u_{tt}=c^2u_{xx}$, temos $c^2=9\Rightarrow c=3$.`,
            r`**Calcule o termo da posição inicial $f(x)=e^{-x^2}$:** $$\frac{f(x-3t)+f(x+3t)}{2}=\frac{e^{-(x-3t)^2}+e^{-(x+3t)^2}}{2}.$$`,
            r`**Integre o termo da velocidade inicial $g(s)=\cos s$:** $$\frac{1}{2c}\int_{x-ct}^{x+ct}g(s)\,ds=\frac{1}{6}\int_{x-3t}^{x+3t}\cos s\,ds=\frac{1}{6}\left[\sen(x+3t)-\sen(x-3t)\right].$$ (Se quiser, pela identidade de soma de senos, $\sen(x+3t)-\sen(x-3t)=2\cos x\sen(3t)$, então esse pedaço também se escreve como $\frac{1}{3}\cos x\sen(3t)$.)`,
          ],
          answer: r`$u(x,t)=\dfrac{e^{-(x-3t)^2}+e^{-(x+3t)^2}}{2}+\dfrac{\sen(x+3t)-\sen(x-3t)}{6}$`,
          takeaway: r`Na fórmula de d'Alembert, o primeiro cuidado é extrair a raiz de $c^2$: se a EDP é $u_{tt}=9u_{xx}$, o fator é $c=3$ (não $9$!).`,
        },
        {
          type: "checkpoint",
          question: r`Na fórmula de d'Alembert, para qual direção o termo $\dfrac{1}{2}f(x-ct)$ se desloca conforme o tempo $t>0$ aumenta?`,
          options: [
            {
              label: r`Para a direita (sentido positivo de $x$)`,
              correct: true,
              feedback: r`Correto! Para manter a "altura" $f(\text{const})$ fixa enquanto $t$ cresce, $x-ct=\text{const}\implies x=ct+\text{const}$, ou seja, a crista avança para a direita com velocidade $c$.`,
            },
            {
              label: r`Para a esquerda (sentido negativo de $x$)`,
              feedback: r`Quem vai para a esquerda é $f(x+ct)$! Nele, $x+ct=\text{const}\implies x=-ct+\text{const}$, recuando conforme $t$ aumenta.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Forma geral da solução da corda de pontas fixas.`, r`Separação: $X=\sen\frac{n\pi x}{L}$.`, [r`$T''+\left(\frac{n\pi c}{L}\right)^2T=0$.`], r`$u=\sum\left[A_n\cos\frac{n\pi ct}{L}+B_n\sen\frac{n\pi ct}{L}\right]\sen\frac{n\pi x}{L}$`),
      ex(r`Frequências naturais da corda.`, r`$\omega_n=\frac{n\pi c}{L}$.`, [r`$f_n=\frac{\omega_n}{2\pi}$.`], r`$f_n=\dfrac{nc}{2L}$`),
      ex(r`Corda com $L=1$ m e $c=2$ m/s: frequência fundamental.`, r`$f_1=\frac{c}{2L}$.`, [r`$\frac22$.`], r`$1$ Hz`),
      ex(r`$L=1$, $c=1$, $u(x,0)=\sen\pi x$, $u_t(x,0)=0$.`, r`Só $A_1$.`, [r`$A_1=1$.`], r`$u=\cos\pi t\,\sen\pi x$`),
      ex(r`A equação da onda é de que tipo?`, r`$u_{tt}-c^2u_{xx}$.`, [r`Discriminante $4c^2>0$.`], r`Hiperbólica`),
    ],
    [
      ex(r`Escreva a fórmula de d'Alembert.`, r`Duas ondas viajando mais a parte da velocidade.`, [r`Soma das translações de $f$ e integral de $g$.`], r`$u=\frac{f(x-ct)+f(x+ct)}{2}+\frac1{2c}\int_{x-ct}^{x+ct}g$`),
      ex(r`$L=1$, $c=1$, $u(x,0)=0$, $u_t(x,0)=\sen\pi x$.`, r`$B_1\pi=1$.`, [r`$B_1=\frac1\pi$.`], r`$u=\dfrac{\sen\pi t\,\sen\pi x}{\pi}$`),
      ex(r`$L=\pi$, $c=1$, $u(x,0)=\sen x+2\sen3x$, $u_t=0$.`, r`Dois modos.`, [r`$A_1=1$, $A_3=2$.`], r`$u=\cos t\sen x+2\cos3t\sen3x$`),
      ex(r`Verifique que $u=\sen(x-ct)$ resolve a equação.`, r`Derive.`, [r`$u_{tt}=-c^2\sen(x-ct)$ e $u_{xx}=-\sen(x-ct)$.`], r`Sim: $u_{tt}=c^2u_{xx}$`),
      ex(r`Qual o período do movimento da corda?`, r`O modo fundamental.`, [r`$T_1=\frac{1}{f_1}$; os outros modos têm período submúltiplo.`], r`$\dfrac{2L}{c}$`),
    ],
    [
      ex(r`Corda de comprimento $L$ puxada no meio até altura $h$ e solta: coeficientes.`, r`$f$ é um triângulo; integre por partes.`, [r`$A_n=\frac{8h}{n^2\pi^2}\sen\frac{n\pi}{2}$.`], r`$A_n=\dfrac{8h}{n^2\pi^2}\sen\dfrac{n\pi}{2}$ e $B_n=0$`),
      ex(r`Corda infinita, $u(x,0)=e^{-x^2}$, $u_t(x,0)=0$.`, r`d'Alembert.`, [r`Duas metades viajando.`], r`$u=\dfrac{e^{-(x-ct)^2}+e^{-(x+ct)^2}}{2}$`),
      ex(r`Corda infinita, $u(x,0)=0$, $u_t(x,0)=1$.`, r`$\frac1{2c}\int_{x-ct}^{x+ct}1\,ds$.`, [r`$\frac{2ct}{2c}$.`], r`$u=t$`),
      ex(r`Tensão $100$ N e densidade $0{,}01$ kg/m. Velocidade da onda?`, r`$c=\sqrt{T/\mu}$.`, [r`$\sqrt{10\,000}$.`], r`$100$ m/s`),
      ex(r`Dobrando a tensão, o que acontece com as frequências?`, r`$f\propto c\propto\sqrt T$.`, [r`Fator $\sqrt2$.`], r`Ficam multiplicadas por $\sqrt2$`),
    ],
    [
      ex(r`Energia da corda e o que acontece com ela.`, r`Cinética mais potencial.`, [r`$E'=\int(u_tu_{tt}+c^2u_xu_{xt})=0$ por partes, com as pontas fixas.`], r`$E=\frac12\int_0^L\left(u_t^2+c^2u_x^2\right)dx$ é constante`),
      ex(r`Escreva $\sen\frac{n\pi x}{L}\cos\frac{n\pi ct}{L}$ como soma de ondas viajantes.`, r`$\sen a\cos b=\frac12[\sen(a-b)+\sen(a+b)]$.`, [r`$a-b=\frac{n\pi(x-ct)}{L}$, $a+b=\frac{n\pi(x+ct)}{L}$.`], r`$\frac12\left[\sen\frac{n\pi(x-ct)}{L}+\sen\frac{n\pi(x+ct)}{L}\right]$`),
      ex(r`Onde ficam os nós internos do 3º modo?`, r`$\sen\frac{3\pi x}{L}=0$.`, [r`$x=\frac L3,\frac{2L}3$.`], r`$x=\dfrac L3$ e $x=\dfrac{2L}{3}$`),
      ex(r`Corda presa em $x=0$ e livre em $x=L$ ($u_x=0$). Modos?`, r`$X(0)=0$, $X'(L)=0$.`, [r`$\cos\mu L=0$.`], r`$\sen\dfrac{(2n-1)\pi x}{2L}$`),
      ex(r`Corda puxada no meio: por que os harmônicos pares não aparecem?`, r`$\sen\frac{n\pi}{2}$.`, [r`Para $n$ par, $\sen\frac{n\pi}{2}=0$.`], r`Os modos pares têm nó no ponto em que a corda foi puxada`),
    ],
  ],
  moreTopics: [],
};

export const c4Laplace2D: Lesson = {
  slug: "edp-equacao-de-laplace",
  title: "EDP - Equação de Laplace",
  summary: "Funções harmônicas, problema de Dirichlet no retângulo e no disco, valor médio e princípio do máximo.",
  goals: [
    "Reconhecer funções harmônicas",
    "Resolver o problema de Dirichlet num retângulo por separação",
    "Resolver no disco em coordenadas polares",
  ],
  sections: [
    {
      id: "harmonicas",
      title: "O que é a equação de Laplace e onde ela aparece?",
      blocks: [
        {
          type: "text",
          text: r`Imagine uma chapa metálica plana 2D (nas variáveis $x$ e $y$) cujas bordas são mantidas a temperaturas fixas. A evolução da temperatura obedece à equação do calor em 2D, $u_t=k(u_{xx}+u_{yy})$. Depois de muito tempo, a chapa atinge o **equilíbrio térmico** (estado estacionário), quando $u_t=0$ — e o que sobra é a **equação de Laplace**. Ela também governa o potencial elétrico no vácuo e escoamentos irrotacionais de fluidos.`,
        },
        {
          type: "formula",
          title: "Equação de Laplace e funções harmônicas",
          text: r`$$\nabla^2 u=u_{xx}+u_{yy}=0$$ Toda função com derivadas segundas contínuas que satisfaz essa equação num domínio é chamada de **função harmônica**.`,
        },
        {
          type: "intuition",
          title: "Por que funções harmônicas não têm picos nem vales no interior?",
          text: r`A equação diz que $u_{xx}=-u_{yy}$: se a superfície curva para cima na direção $x$ ($u_{xx}>0$), ela **obrigatoriamente** curva na mesma intensidade para baixo na direção $y$ ($u_{yy}<0$), como uma sela ou uma película de sabão esticada numa moldura! Por isso, o valor em qualquer ponto é a média dos vizinhos — e os extremos (máximo e mínimo) sempre ficam na **borda**.`,
        },
        {
          type: "checkpoint",
          question: r`Qual das funções abaixo é **harmônica** (satisfaz $u_{xx}+u_{yy}=0$)?`,
          options: [
            {
              label: r`$u(x,y)=x^2+y^2$`,
              feedback: r`Quase! Aqui $u_{xx}=2$ e $u_{yy}=2$, então $u_{xx}+u_{yy}=4\ne 0$. Esse paraboloide tem um mínimo no interior $(0,0)$, coisa que função harmônica não pode ter!`,
            },
            {
              label: r`$u(x,y)=x^2-y^2$`,
              correct: true,
              feedback: r`Exato! Calculando as derivadas segundas, $u_{xx}=2$ e $u_{yy}=-2$, logo $u_{xx}+u_{yy}=2-2=0$. É uma sela clássica!`,
            },
          ],
        },
      ],
    },
    {
      id: "retangulo",
      title: "Problema de Dirichlet no retângulo",
      blocks: [
        {
          type: "text",
          text: r`No **problema de Dirichlet**, queremos achar uma função harmônica dentro de um retângulo $0<x<a$, $0<y<b$ conhecendo os valores de $u$ nos quatro lados da borda. Começamos pelo caso fundamental: três lados zerados ($u(0,y)=u(a,y)=u(x,0)=0$) e apenas o lado superior com um perfil dado $u(x,b)=f(x)$.`,
        },
        {
          type: "recipe",
          title: "Separação de variáveis no retângulo",
          steps: [
            r`**Separe $u(x,y)=X(x)Y(y)$:** de $X''Y+XY''=0$, divida por $XY$ para isolar as variáveis: $$\frac{X''(x)}{X(x)}=-\frac{Y''(y)}{Y(y)}=-\lambda.$$`,
            r`**Coloque os autovalores na direção com dois zeros:** como $u(0,y)=u(a,y)=0$, a direção $x$ tem duas condições homogêneas ($X(0)=X(a)=0$). Logo $X''+\lambda X=0$ exige $\lambda_n=\left(\frac{n\pi}{a}\right)^2$ e $X_n(x)=\sen\left(\frac{n\pi x}{a}\right)$ ($n\ge 1$).`,
            r`**Resolva a outra direção ($Y$):** a EDO fica $Y''-\lambda_n Y=0$ (com sinal **menos**!), cuja solução geral é hiperbólica: $Y_n(y)=A_n\cosh\left(\frac{n\pi y}{a}\right)+B_n\senh\left(\frac{n\pi y}{a}\right)$. Como o lado inferior tem $Y(0)=0$ e $\cosh 0=1$, sobra apenas $Y_n(y)=\senh\left(\frac{n\pi y}{a}\right)$.`,
            r`**Ajuste a borda não nula $u(x,b)=f(x)$:** superponha $u(x,y)=\sum_{n=1}^{\infty}c_n\sen\left(\frac{n\pi x}{a}\right)\senh\left(\frac{n\pi y}{a}\right)$. Em $y=b$, $c_n\senh\left(\frac{n\pi b}{a}\right)$ precisa ser o $n$-ésimo coeficiente da série de senos de $f(x)$.`,
          ],
        },
        {
          type: "formula",
          title: "Solução no retângulo com dado apenas em y = b",
          text: r`$$u(x,y)=\sum_{n=1}^{\infty}c_n\sen\left(\frac{n\pi x}{a}\right)\senh\left(\frac{n\pi y}{a}\right),\qquad c_n=\frac{2}{a\,\senh\left(\frac{n\pi b}{a}\right)}\int_0^a f(x)\sen\left(\frac{n\pi x}{a}\right)dx$$`,
        },
        {
          type: "warning",
          text: r`E se houver temperaturas não nulas em **dois, três ou quatro lados** do retângulo? Nunca tente resolver tudo numa única separação! Pela linearidade de $\nabla^2 u=0$, quebre o problema em subproblemas — cada um com dado em **apenas um lado** e $0$ nos outros três —, resolva cada um e **some as soluções** (princípio da superposição).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Quadrado com dado na borda superior",
          open: true,
          statement: r`Resolva $\nabla^2 u=0$ no quadrado $0<x<\pi$, $0<y<\pi$ com $u(0,y)=u(\pi,y)=u(x,0)=0$ e $u(x,\pi)=3\sen x-\sen(2x)$.`,
          understand: r`Temos $a=\pi$ e $b=\pi$, com três lados zerados e dado apenas no topo $y=\pi$. Como $f(x)=3\sen x-\sen(2x)$ já está escrita nos modos $\sen\left(\frac{n\pi x}{\pi}\right)=\sen(nx)$, basta comparar os coeficientes sem precisar integrar.`,
          steps: [
            r`**Escreva a forma geral da solução** (com $a=\pi$): $$u(x,y)=\sum_{n=1}^{\infty}c_n\sen(nx)\senh(ny).$$`,
            r`**Avalie em $y=\pi$ e iguale a $f(x)$:** $$u(x,\pi)=\sum_{n=1}^{\infty}\left[c_n\senh(n\pi)\right]\sen(nx)=3\sen x-\sen(2x).$$`,
            r`**Compare os coeficientes termo a termo:** para $n=1$, $c_1\senh(\pi)=3\implies c_1=\dfrac{3}{\senh\pi}$. Para $n=2$, $c_2\senh(2\pi)=-1\implies c_2=-\dfrac{1}{\senh(2\pi)}$. Para $n\ge 3$, $c_n=0$.`,
          ],
          answer: r`$u(x,y)=\dfrac{3\sen x\,\senh y}{\senh\pi}-\dfrac{\sen(2x)\,\senh(2y)}{\senh(2\pi)}$`,
          takeaway: r`Na direção com dois zeros aparecem $\sen$ ou $\cos$; na direção que tem um lado não nulo aparecem $\senh$ ou $\cosh$ (com $\senh(n\pi b/a)$ no denominador para normalizar a borda).`,
        },
      ],
    },
    {
      id: "disco",
      title: "No disco (polares), valor médio e princípio do máximo",
      blocks: [
        {
          type: "text",
          text: r`Quando a região é um círculo de raio $R$ (como o disco unitário $r<1$), coordenadas cartesianas não acompanham a borda curva. Passamos para **coordenadas polares** $(r,\theta)$ e separamos $u(r,\theta)=R(r)\Theta(\theta)$: como $\theta$ dá uma volta completa, $\Theta$ precisa ser **$2\pi$-periódica** (gerando $\cos(n\theta)$ e $\sen(n\theta)$), enquanto a parte radial satisfaz a equação de Cauchy-Euler $r^2 R''+r R'-n^2 R=0$, cujas soluções que não explodem na origem $r=0$ são $r^n$.`,
        },
        {
          type: "formula",
          title: "Laplace em polares e solução no disco unitário",
          text: r`$$u_{rr}+\frac{1}{r}u_r+\frac{1}{r^2}u_{\theta\theta}=0,\qquad u(r,\theta)=\frac{a_0}{2}+\sum_{n=1}^{\infty}r^n\left(a_n\cos(n\theta)+b_n\sen(n\theta)\right)$$ Na borda $r=1$, o fator $r^n$ vale $1$, então $a_n$ e $b_n$ são **exatamente os coeficientes de Fourier** da função dada na fronteira $u(1,\theta)=f(\theta)$. (Para um disco de raio $R$, basta trocar $r^n$ por $(r/R)^n$.)`,
        },
        {
          type: "list",
          items: [
            r`**Propriedade do valor médio:** fazendo $r=0$ na série, todos os termos com $r^n$ ($n\ge 1$) desaparecem e sobra $u(0,0)=\dfrac{a_0}{2}=\dfrac{1}{2\pi}\displaystyle\int_0^{2\pi}f(\theta)\,d\theta$ — a temperatura no centro do disco é exatamente a média das temperaturas na borda!`,
            r`**Princípio do máximo (e unicidade):** o máximo e o mínimo de uma função harmônica em uma região limitada sempre ocorrem na fronteira. Por isso, se duas soluções coincidem na borda, sua diferença é harmônica e vale $0$ na borda $\implies$ vale $0$ em toda parte (**solução única**!).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Disco unitário e valor no centro",
          open: true,
          statement: r`Resolva $\nabla^2 u=0$ no disco unitário $r<1$ sabendo que na borda $u(1,\theta)=1+2\cos^2\theta+\sen(3\theta)$, e diga quanto vale $u$ no centro do disco.`,
          understand: r`Para ler os coeficientes de Fourier $a_n$ e $b_n$ diretamente da borda, não podemos deixar $\cos^2\theta$: primeiro linearizamos usando $\cos^2\theta=\frac{1+\cos(2\theta)}{2}$, e depois cada harmônico de frequência $n$ ganha o fator $r^n$.`,
          steps: [
            r`**Linearize $u(1,\theta)$:** usando $2\cos^2\theta=1+\cos(2\theta)$: $$u(1,\theta)=1+\left(1+\cos(2\theta)\right)+\sen(3\theta)=2+\cos(2\theta)+\sen(3\theta).$$`,
            r`**Leia os coeficientes de Fourier e multiplique por $r^n$:** o termo constante $2$ corresponde a $\frac{a_0}{2}=2$ (ganha $r^0=1$); o termo $\cos(2\theta)$ tem $n=2$ (ganha $r^2$); e $\sen(3\theta)$ tem $n=3$ (ganha $r^3$). Portanto: $$u(r,\theta)=2+r^2\cos(2\theta)+r^3\sen(3\theta).$$`,
            r`**Calcule no centro ($r=0$):** substituindo $r=0$, os termos com $r^2$ e $r^3$ somem e obtemos $u(0,0)=2$ (que é exatamente a média de $u(1,\theta)$ na circunferência).`,
          ],
          answer: r`$u(r,\theta)=2+r^2\cos(2\theta)+r^3\sen(3\theta)$, com valor no centro $u(0,0)=2$`,
          pitfalls: [
            r`Colocar $r$ em vez de $r^2$ na frente de $\cos(2\theta)$, ou esquecer de linearizar $\cos^2\theta$ antes de multiplicar por $r^n$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Num disco unitário com temperatura na borda $u(1,\theta)=4+3\cos\theta-5\sen(2\theta)$, qual é a temperatura no centro do disco?`,
          options: [
            {
              label: r`$2$`,
              feedback: r`Atenção: não divida $4$ por $2$! Na série $u(r,\theta)=\frac{a_0}{2}+\sum r^n(\dots)$, o termo constante visível ($4$) já é $\frac{a_0}{2}$ — ou seja, a própria média da borda!`,
            },
            {
              label: r`$4$`,
              correct: true,
              feedback: r`Exato! A solução é $u(r,\theta)=4+3r\cos\theta-5r^2\sen(2\theta)$, e em $r=0$ sobra $u(0,0)=4$ (pela propriedade do valor médio, $\cos\theta$ e $\sen(2\theta)$ têm média zero no círculo).`,
            },
            {
              label: r`$0$`,
              feedback: r`Os termos trigonométricos têm média zero na volta completa, mas a constante $4$ não desaparece: a média de $4+3\cos\theta-5\sen(2\theta)$ em $[0,2\pi]$ é $4$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`A equação de Laplace é de que tipo?`, r`$u_{xx}+u_{yy}$.`, [r`$B^2-4AC=-4<0$.`], r`Elíptica`),
      ex(r`$u=x^2-y^2$ é harmônica?`, r`Some $u_{xx}+u_{yy}$.`, [r`$2-2=0$.`], r`Sim`),
      ex(r`$u=x^2+y^2$ é harmônica?`, r`Some $u_{xx}+u_{yy}$.`, [r`$2+2=4$.`], r`Não`),
      ex(r`De onde aparece a equação de Laplace no problema do calor?`, r`$u_t=k\nabla^2u$.`, [r`No regime estacionário, $u_t=0$.`], r`É o estado estacionário da equação do calor`),
      ex(r`$u=e^x\sen y$ é harmônica?`, r`Some $u_{xx}+u_{yy}$.`, [r`$e^x\sen y-e^x\sen y=0$.`], r`Sim`),
    ],
    [
      ex(r`Forma da solução no retângulo com dado só em $y=b$.`, r`Senos em $x$, $\senh$ em $y$.`, [r`$Y(0)=0$ pede $\senh$.`], r`$u=\sum c_n\sen\frac{n\pi x}{a}\senh\frac{n\pi y}{a}$`),
      ex(r`O mesmo com $f(x)=\sen\frac{\pi x}{a}$.`, r`Só $n=1$.`, [r`$c_1\senh\frac{\pi b}{a}=1$.`], r`$u=\dfrac{\sen\frac{\pi x}{a}\senh\frac{\pi y}{a}}{\senh\frac{\pi b}{a}}$`),
      ex(r`Que EDOs saem de $u=X(x)Y(y)$?`, r`$\frac{X''}{X}=-\frac{Y''}{Y}=-\lambda$.`, [r`Separe.`], r`$X''+\lambda X=0$ e $Y''-\lambda Y=0$`),
      ex(r`Onde uma função harmônica atinge o máximo numa região limitada?`, r`Princípio do máximo.`, [r`Não pode haver máximo estrito no interior.`], r`Na fronteira`),
      ex(r`Laplaciano em coordenadas polares.`, r`Mude de variáveis.`, [r`Termos em $r$ e $\theta$.`], r`$u_{rr}+\frac1ru_r+\frac1{r^2}u_{\theta\theta}$`),
    ],
    [
      ex(r`Disco unitário com $u(1,\theta)=\cos\theta$.`, r`$a_1=1$.`, [r`$u=r\cos\theta$.`], r`$u=r\cos\theta=x$`),
      ex(r`Disco unitário com $u(1,\theta)=1+\sen2\theta$.`, r`$\frac{a_0}{2}=1$, $b_2=1$.`, [r`Multiplique por $r^2$.`], r`$u=1+r^2\sen2\theta$`),
      ex(r`No exercício anterior, quanto vale $u$ no centro?`, r`Valor médio.`, [r`Média de $1+\sen2\theta$ é $1$.`], r`$1$`),
      ex(r`Quadrado unitário, $u(x,1)=\sen\pi x$, zero nos outros lados. Valor no centro?`, r`$u=\frac{\sen\pi x\senh\pi y}{\senh\pi}$.`, [r`$\frac{\senh(\pi/2)}{\senh\pi}=\frac{1}{2\cosh(\pi/2)}$.`], r`$\approx0{,}20$`),
      ex(r`Retângulo com dados não nulos em dois lados: como resolver?`, r`Linearidade.`, [r`Um problema para cada lado, com zero nos outros; some.`], r`Por superposição de dois problemas`),
    ],
    [
      ex(r`Solução radial entre $r=1$ e $r=e$, com $u(1)=0$ e $u(e)=1$.`, r`$u''+\frac{u'}{r}=0$: $u=A+B\ln r$.`, [r`$A=0$ e $B=1$.`], r`$u=\ln r$`),
      ex(r`Disco unitário com $u(1,\theta)=\cos^2\theta$.`, r`$\cos^2\theta=\frac{1+\cos2\theta}{2}$.`, [r`O termo $\cos2\theta$ ganha $r^2$.`], r`$u=\dfrac12+\dfrac{r^2\cos2\theta}{2}$`),
      ex(r`Por que o problema de Dirichlet tem solução única?`, r`Diferença de duas soluções.`, [r`$w=u_1-u_2$ é harmônica e zero na fronteira; pelo princípio do máximo, $w\equiv0$.`], r`Pelo princípio do máximo`),
      ex(r`Condição necessária para o problema de Neumann $\partial u/\partial n=g$ ter solução.`, r`Teorema da divergência.`, [r`$\oint\frac{\partial u}{\partial n}=\iint\nabla^2u=0$.`], r`$\oint g\,ds=0$`),
      ex(r`$u=\ln(x^2+y^2)$ é harmônica?`, r`Em polares, $u=2\ln r$.`, [r`$u_{rr}+\frac{u_r}{r}=-\frac{2}{r^2}+\frac{2}{r^2}=0$.`], r`Sim, fora da origem`),
    ],
  ],
  moreTopics: [],
};

export const c4EdpQuaisquer: Lesson = {
  slug: "edp-equacoes-quaisquer",
  title: "EDP - Equações Quaisquer",
  summary: "Classificação de EDPs de 2ª ordem, equações de 1ª ordem por características e separação de variáveis em outros casos.",
  goals: [
    "Classificar uma EDP de 2ª ordem pelo discriminante",
    "Resolver EDPs lineares de 1ª ordem pelas características",
    "Adaptar a separação de variáveis a outras equações",
  ],
  sections: [
    {
      id: "classificacao",
      title: "Classificação de EDPs de 2ª ordem",
      blocks: [
        {
          type: "text",
          text: r`Em provas, muitas EDPs aparecem com termos mistos ($u_{xy}$), coeficientes variáveis ou derivadas extras de 1ª ordem. Antes de tentar resolver qualquer uma, vale saber a qual das três grandes famílias ela pertence — porque cada família tem comportamento físico e método de solução próprios. A regra é idêntica à das cônicas ($Ax^2+Bxy+Cy^2$) da Geometria Analítica: olhamos só para o discriminante $\Delta=B^2-4AC$ das derivadas de **2ª ordem**.`,
        },
        {
          type: "formula",
          title: "Classificação pelo discriminante B² − 4AC",
          text: r`Para uma EDP linear de 2ª ordem $$A\,u_{xx}+B\,u_{xy}+C\,u_{yy}+D\,u_x+E\,u_y+F\,u=G,$$ calculamos $\Delta=B^2-4AC$: $$\Delta=B^2-4AC\begin{cases}<0 & \text{elíptica (família da equação de Laplace)}\\[4pt]=0 & \text{parabólica (família da equação do calor)}\\[4pt]>0 & \text{hiperbólica (família da equação da onda)}\end{cases}$$`,
        },
        {
          type: "intuition",
          title: "Por que os termos de 1ª ordem (D, E, F) não entram na conta?",
          text: r`Termos como $u_t$ em $u_{tt}+u_t-u_{xx}=0$ (equação do telégrafo) acrescentam atrito ou decaimento, mas quem manda na geometria da propagação — se perturbações viajam ao longo de frentes de onda (hiperbólica), se difundem instantaneamente (parabólica) ou se equilibram suavemente por todo o domínio (elíptica) — são sempre as derivadas de ordem mais alta ($A, B, C$). Uma troca de coordenadas adequada leva cada caso à sua **forma canônica** (como $\xi=x+y$, $\eta=x-y$ levando $u_{xx}-u_{yy}=0$ a $u_{\xi\eta}=0$).`,
        },
        {
          type: "warning",
          text: r`Dois cuidados clássicos ao identificar $A$, $B$ e $C$: (1) Se a derivada mista $u_{xy}$ não aparece, $B=0$; se uma segunda derivada falta (como na equação do calor $u_{xx}-u_t=0$, onde não há $u_{tt}$), o coeficiente correspondente é $0$! (2) Se $A, B$ ou $C$ dependem de $(x,y)$, a EDP pode ser elíptica numa região do plano e hiperbólica em outra.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Classificando com coeficientes constantes e variáveis",
          open: true,
          statement: r`Classifique as EDPs: (a) $u_{xx}+4u_{xy}+u_{yy}+3u_x-u=0$; (b) $y\,u_{xx}+u_{yy}=0$ (equação de Tricomi).`,
          understand: r`Ignoramos os termos de 1ª ordem e ordem zero, lemos $A$ (coeficiente da 2ª derivada na primeira variável), $B$ (da derivada mista) e $C$ (da 2ª derivada na segunda variável), e analisamos o sinal de $B^2-4AC$.`,
          steps: [
            r`**Item (a):** em $u_{xx}+4u_{xy}+u_{yy}+3u_x-u=0$, temos $A=1$, $B=4$ e $C=1$ (os termos $+3u_x-u$ não afetam a classificação). Calculando o discriminante: $$\Delta=B^2-4AC=4^2-4(1)(1)=16-4=12>0.$$ Logo, é **hiperbólica** em todo o plano.`,
            r`**Item (b):** em $y\,u_{xx}+u_{yy}=0$, temos $A=y$, $B=0$ e $C=1$. O discriminante depende de $y$: $$\Delta=0^2-4(y)(1)=-4y.$$`,
            r`**Analise os três sinais de $\Delta=-4y$:** para $y>0$, $-4y<0$ (**elíptica**); para $y=0$, $-4y=0$ (**parabólica**); para $y<0$, $-4y>0$ (**hiperbólica**).`,
          ],
          answer: r`(a) Hiperbólica;\quad (b) Elíptica para $y>0$, parabólica na reta $y=0$, hiperbólica para $y<0$`,
          takeaway: r`Se o enunciado der os dois termos da equação em lados opostos (ex.: $u_{tt}=4u_{xx}$), passe tudo para o mesmo lado antes de ler $A$ e $C$ com os sinais corretos!`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a classificação da equação do telégrafo $u_{tt}+2u_t-4u_{xx}=0$?`,
          options: [
            {
              label: r`Parabólica, porque aparece $2u_t$`,
              feedback: r`Cuidado! Na equação do calor falta $u_{tt}$, por isso ela é parabólica. Aqui **existe** $u_{tt}$ ($A=1$) e $u_{xx}$ ($C=-4$), e o termo $2u_t$ é de 1ª ordem, então não entra em $B^2-4AC$.`,
            },
            {
              label: r`Hiperbólica, porque $B^2-4AC=16>0$`,
              correct: true,
              feedback: r`Perfeito! Com as variáveis $(t,x)$, temos $A=1$, $B=0$ e $C=-4$, logo $B^2-4AC=0-4(1)(-4)=16>0$. Ela se comporta como uma onda amortecida!`,
            },
            {
              label: r`Elíptica, porque $B^2-4AC<0$`,
              feedback: r`Confira o sinal de $C$: em $u_{tt}+2u_t-4u_{xx}=0$, $A=1$ e $C=-4$, então $-4AC=-4(1)(-4)=+16>0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "primeira-ordem",
      title: "Primeira ordem (características) e adaptações",
      blocks: [
        {
          type: "text",
          text: r`Antes das EDPs de 2ª ordem, aparecem com frequência equações de **1ª ordem** como $a\,u_x+b\,u_y=0$ (que modelam transporte e advecção). Elas são resolvidas pelo **método das características**, sem nenhuma série infinita.`,
        },
        {
          type: "intuition",
          title: "Por que a solução é constante nas retas características?",
          text: r`Escreva $a\,u_x+b\,u_y=0$ como um produto escalar: $\nabla u\cdot (a,b)=0$. Isso diz que a derivada direcional de $u$ ao longo do vetor $(a,b)$ é zero! Ou seja, se você caminhar sobre as curvas tangentes a $(a,b)$ — dadas pela EDO $\dfrac{dy}{dx}=\dfrac{b}{a}$, que para $a,b$ constantes são as retas $bx-ay=\text{const}$ — o valor de $u$ **não muda**. Logo, $u(x,y)$ só depende de em qual reta você está: $u(x,y)=f(bx-ay)$.`,
        },
        {
          type: "formula",
          title: "Método das características (1ª ordem linear)",
          text: r`Para $a\,u_x+b\,u_y=0$ com $a,b$ constantes: $$u(x,y)=f(bx-ay)$$ Em particular, na equação do transporte $u_t+c\,u_x=0$, vale $u(x,t)=f(x-ct)$ (o perfil inicial viaja com velocidade $c$ sem mudar de forma). Se $a(x,y)$ e $b(x,y)$ variarem, integre $\dfrac{dy}{dx}=\dfrac{b(x,y)}{a(x,y)}$ para achar a constante $C(x,y)=\text{const}$ ao longo das curvas características: a solução geral é $u(x,y)=f(C(x,y))$.`,
        },
        {
          type: "recipe",
          title: "Como atacar uma EDP 'fora do padrão' na prova",
          steps: [
            r`**1ª ordem ($a\,u_x+b\,u_y=0$ ou com termo direito)?** Resolva a EDO das características $\frac{dy}{dx}=\frac{b}{a}$ para achar $C(x,y)=\text{const}$. Se o lado direito for zero, $u=f(C(x,y))$; se houver termo em $u$ (ex.: $u_t+u_x=-u$), resolva a EDO $\frac{du}{dt}=-u$ ao longo de cada característica ($u=e^{-t}f(x-t)$).`,
            r`**Tem termo $-k u$ ou fonte independente de $t$?** Faça uma **troca de função** para voltar à equação do calor/onda padrão: $u=e^{-\alpha t}v$ cancela termos proporcionais a $u$ em $u_t=u_{xx}-\alpha u$; já subtrair o estado estacionário $w(x)$ elimina termos-fonte $Q(x)$ que não dependem do tempo.`,
            r`**É linear homogênea e separável (mesmo em 2D/3D ou coordenadas polares)?** Tente produto $u=X(x)Y(y)$ (ou $X(x)Y(y)T(t)$), isole uma variável de cada vez com constantes de separação e use os autovalores das condições de contorno.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Características não constantes e redução à equação do calor",
          open: true,
          statement: r`(a) Resolva $u_x+2x\,u_y=0$ com $u(0,y)=y^2$.\quad (b) Mostre que a troca $u(x,t)=e^{-t}v(x,t)$ transforma $u_t=u_{xx}-u$ na equação do calor $v_t=v_{xx}$.`,
          understand: r`No item (a), o coeficiente de $u_y$ é $2x$ (depende de $x$), então as características são parábolas em vez de retas, mas a ideia $\frac{dy}{dx}=\frac{b}{a}$ funciona igualzinho. No item (b), aplicamos a regra do produto em $u=e^{-t}v$ para ver o termo $-u$ cancelar.`,
          steps: [
            r`**Item (a) — Ache as curvas características:** comparando $u_x+2x\,u_y=0$ com $a\,u_x+b\,u_y=0$, temos $a=1$ e $b=2x$. A EDO das características é: $$\frac{dy}{dx}=\frac{2x}{1}=2x\quad\Longrightarrow\quad y=x^2+C\quad\Longrightarrow\quad y-x^2=C.$$ Logo, a solução geral é $u(x,y)=f(y-x^2)$ para qualquer função diferenciável $f$.`,
            r`**Aplique a condição inicial $u(0,y)=y^2$:** substituindo $x=0$, temos $u(0,y)=f(y-0^2)=f(y)=y^2$. Portanto $f(\xi)=\xi^2$, o que dá $u(x,y)=(y-x^2)^2$.`,
            r`**Item (b) — Substitua $u=e^{-t}v$ em $u_t=u_{xx}-u$:** derivando em $t$ (regra do produto) e em $x$: $$u_t=-e^{-t}v+e^{-t}v_t,\qquad u_{xx}=e^{-t}v_{xx}.$$ Substituindo na EDP: $$-e^{-t}v+e^{-t}v_t=e^{-t}v_{xx}-e^{-t}v.$$ Cancelando $-e^{-t}v$ nos dois lados e dividindo por $e^{-t}>0$, resta $v_t=v_{xx}$.`,
          ],
          answer: r`(a) $u(x,y)=(y-x^2)^2$;\quad (b) $u=e^{-t}v$ reduz $u_t=u_{xx}-u$ a $v_t=v_{xx}$`,
          takeaway: r`Para conferir a resposta do método das características, basta derivar $u(x,y)$ e jogar de volta na EDP: em $(y-x^2)^2$, $u_x=2(y-x^2)(-2x)$ e $u_y=2(y-x^2)$, logo $u_x+2x\,u_y=0$ fecha na hora!`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a solução de $u_t+5u_x=0$ satisfazendo a condição inicial $u(x,0)=e^{-x^2}$?`,
          options: [
            {
              label: r`$u(x,t)=e^{-(x+5t)^2}$`,
              feedback: r`Sinal trocado! Em $u_t+c\,u_x=0$ com $c=+5$, a característica é $x-5t=\text{const}$ (a onda anda para a direita com velocidade $+5$).`,
            },
            {
              label: r`$u(x,t)=e^{-(x-5t)^2}$`,
              correct: true,
              feedback: r`Exato! A solução geral é $u(x,t)=f(x-5t)$, e em $t=0$ temos $f(x)=e^{-x^2}$, portanto $u(x,t)=e^{-(x-5t)^2}$.`,
            },
            {
              label: r`$u(x,t)=e^{-5t-x^2}$`,
              feedback: r`Não confunda transporte ($u_t+5u_x=0$) com decaimento ($u_t=-5u$). No transporte, o tempo entra deslocando a variável espacial para $x-5t$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Classifique $u_{xx}+4u_{xy}+u_{yy}=0$.`, r`$B^2-4AC$.`, [r`$16-4$.`], r`Hiperbólica`),
      ex(r`Classifique $u_{xx}+u_{xy}+u_{yy}=0$.`, r`$B^2-4AC$.`, [r`$1-4<0$.`], r`Elíptica`),
      ex(r`Classifique $u_{xx}+2u_{xy}+u_{yy}=0$.`, r`$B^2-4AC$.`, [r`$4-4=0$.`], r`Parabólica`),
      ex(r`Solução geral de $u_x+u_y=0$.`, r`Constante nas retas $x-y=$ const.`, [r`$u=f(x-y)$.`], r`$u=f(x-y)$`),
      ex(r`$u_t+u\,u_x=0$ é linear?`, r`Olhe o termo $uu_x$.`, [r`Produto de $u$ por derivada de $u$.`], r`Não: é não linear (equação de Burgers sem viscosidade)`),
    ],
    [
      ex(r`$u_t+3u_x=0$, $u(x,0)=\sen x$.`, r`$u=f(x-3t)$.`, [r`$f=\sen$.`], r`$u=\sen(x-3t)$`),
      ex(r`Separe $u_x=u_y$.`, r`$\frac{X'}{X}=\frac{Y'}{Y}=k$.`, [r`$X=e^{kx}$, $Y=e^{ky}$.`], r`$u=Ce^{k(x+y)}$`),
      ex(r`Classifique $xu_{xx}+u_{yy}=0$.`, r`$B^2-4AC=-4x$.`, [r`Depende do sinal de $x$.`], r`Elíptica para $x>0$, hiperbólica para $x<0$, parabólica em $x=0$`),
      ex(r`Solução geral de $u_{xy}=0$.`, r`Integre em $y$ e depois em $x$.`, [r`$u_x=F(x)$, então $u=f(x)+g(y)$.`], r`$u=f(x)+g(y)$`),
      ex(r`Em $u_t=u_{xx}-u$, que troca leva à equação do calor?`, r`Tente $u=e^{-t}v$.`, [r`$u_t=e^{-t}(v_t-v)$ e $u_{xx}-u=e^{-t}(v_{xx}-v)$.`], r`$u=e^{-t}v$, com $v_t=v_{xx}$`),
    ],
    [
      ex(r`Solução geral de $u_{xx}-u_{yy}=0$.`, r`Fatore o operador.`, [r`$(\partial_x-\partial_y)(\partial_x+\partial_y)u=0$.`], r`$u=f(x+y)+g(x-y)$`),
      ex(r`Resolva $u_x+2xu_y=0$.`, r`Características: $\frac{dy}{dx}=2x$.`, [r`$y-x^2=$ const.`], r`$u=f(y-x^2)$`),
      ex(r`Calor no quadrado unitário, $u_t=u_{xx}+u_{yy}$, bordas a $0$: modos.`, r`Separe em $x$, $y$ e $t$.`, [r`$\lambda=(m^2+n^2)\pi^2$.`], r`$e^{-(m^2+n^2)\pi^2t}\sen m\pi x\sen n\pi y$`),
      ex(r`Classifique a equação de Tricomi, $yu_{xx}+u_{yy}=0$.`, r`$B^2-4AC=-4y$.`, [r`Sinal de $y$.`], r`Elíptica para $y>0$ e hiperbólica para $y<0$`),
      ex(r`$u_t=u_{xx}+\sen x$ em $(0,\pi)$, bordas a $0$ e $u(x,0)=0$.`, r`Tente $u=T(t)\sen x$.`, [r`$T'=-T+1$, $T(0)=0$: $T=1-e^{-t}$.`], r`$u=(1-e^{-t})\sen x$`),
    ],
    [
      ex(r`Forma canônica de $u_{xx}-u_{yy}=0$ com $\xi=x+y$, $\eta=x-y$.`, r`Regra da cadeia.`, [r`$u_{xx}-u_{yy}=4u_{\xi\eta}$.`], r`$u_{\xi\eta}=0$`),
      ex(r`Membrana quadrada de lado $L$: frequências dos modos.`, r`$u_{tt}=c^2\nabla^2u$.`, [r`$\omega_{mn}=\frac{c\pi}{L}\sqrt{m^2+n^2}$.`], r`Proporcionais a $\sqrt{m^2+n^2}$ (não são múltiplos inteiros)`),
      ex(r`$u_t+u_x=-u$, $u(x,0)=f(x)$.`, r`Ao longo de $x-t=$ const, $\frac{du}{dt}=-u$.`, [r`$u$ decai como $e^{-t}$ enquanto translada.`], r`$u=e^{-t}f(x-t)$`),
      ex(r`Poisson no disco: $\nabla^2u=-2$, $u=0$ em $r=1$, solução radial.`, r`$u''+\frac{u'}{r}=-2$.`, [r`$u=\frac{1-r^2}{2}$: $u''+\frac{u'}{r}=-1-1$.`], r`$u=\dfrac{1-r^2}{2}$`),
      ex(r`Classifique $u_{tt}+u_t=u_{xx}$.`, r`Só a parte de 2ª ordem decide.`, [r`$u_{tt}-u_{xx}$: discriminante $>0$.`], r`Hiperbólica (equação do telégrafo)`),
    ],
  ],
  moreTopics: [],
};
