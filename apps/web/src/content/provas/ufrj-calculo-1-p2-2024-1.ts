import type { Exam, ExamQuestion } from "./types";

/**
 * P2 de 2024.1 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

/** f(x) = 1/(x² − 4), da questão 5, fora das assíntotas */
const f5 = (x: number) => (Math.abs(Math.abs(x) - 2) < 0.02 ? NaN : 1 / (x * x - 4));

export const p2_2024_1: Exam = {
  slug: "p2-2024-1",
  title: "P2",
  semester: "2024.1",
  details: "Cálculo 1 (Veteranos), Segunda Prova",
  questions: [
    q(
      r`Considerando o cálculo do limite $\displaystyle\lim_{x\to+\infty}\frac{x^2+1}{x^2-1}$, determine se as seguintes justificativas são corretas ou erradas.

(A) Como $\displaystyle\lim_{x\to+\infty}(x^2+1)=\lim_{x\to+\infty}(x^2-1)=+\infty$, então $\displaystyle\lim_{x\to+\infty}\frac{x^2+1}{x^2-1}=1$, pois $\displaystyle\lim_{x\to+\infty}\frac{x^2+1}{x^2-1}=\frac{\lim_{x\to+\infty}(x^2+1)}{\lim_{x\to+\infty}(x^2-1)}$.

(B) Como $\displaystyle\lim_{x\to+\infty}(x^2+1)=\lim_{x\to+\infty}(x^2-1)=+\infty$, então $\displaystyle\lim_{x\to+\infty}\frac{x^2+1}{x^2-1}=+\infty$, pois operações envolvendo infinito resultam em infinito.

(C) Como $\displaystyle\lim_{x\to+\infty}(x^2+1)=\lim_{x\to+\infty}(x^2-1)=+\infty$, então não existe o limite $\displaystyle\lim_{x\to+\infty}\frac{x^2+1}{x^2-1}$.

(D) Reescrevendo a função, segue que $\displaystyle\lim_{x\to+\infty}\frac{x^2+1}{x^2-1}=\lim_{x\to+\infty}\frac{x^2\left(1+\frac{1}{x^2}\right)}{x^2\left(1-\frac{1}{x^2}\right)}=\lim_{x\to+\infty}\frac{1+\frac{1}{x^2}}{1-\frac{1}{x^2}}=1$.

(E) Como $\displaystyle\lim_{x\to+\infty}(x^2+1)=\lim_{x\to+\infty}(x^2-1)=+\infty$, e as funções envolvidas são deriváveis, podemos usar a Regra de L'Hospital, concluindo que $\displaystyle\lim_{x\to+\infty}\frac{x^2+1}{x^2-1}=\lim_{x\to+\infty}\frac{2x}{2x}=1$.`,
      [
        r`O limite vale mesmo $1$. A questão é se cada **justificativa** está certa.`,
        r`**(A) Errada.** O limite do quociente só é o quociente dos limites quando os dois são finitos (e o de baixo não é $0$). "$\frac{\infty}{\infty}$" não é um número: é uma indeterminação. O resultado $1$ está certo, mas a justificativa não.`,
        r`**(B) Errada.** "$\frac\infty\infty$" não dá necessariamente $\infty$: pode dar qualquer coisa. Aqui dá $1$.`,
        r`**(C) Errada.** Numerador e denominador irem a $\infty$ não impede o limite de existir; só quer dizer que é preciso trabalhar mais.`,
        r`**(D) Correta.** Pôr $x^2$ em evidência e cancelar é válido (para $x\ne0$), e depois $\frac1{x^2}\to0$, sobrando $\frac11=1$.`,
        r`**(E) Correta.** É uma indeterminação $\frac\infty\infty$ com funções deriváveis, e a derivada de baixo, $2x$, não zera para $x$ grande. L'Hôpital vale, e $\frac{2x}{2x}=1$ para $x\ne0$.`,
      ],
      r`(A), (B) e (C) são erradas; (D) e (E) são corretas`,
    ),
    q(
      r`Calcule a derivada de $f(x)=5\ln(x+e^x)+\cos\!\left(\dfrac1x\right)$.`,
      [
        r`**Primeira parcela:** regra da cadeia com $\ln u$, $u=x+e^x$: $\big(5\ln u\big)'=\dfrac{5u'}{u}=\dfrac{5(1+e^x)}{x+e^x}$.`,
        r`**Segunda parcela:** regra da cadeia com $\cos v$, $v=\frac1x$: $(\cos v)'=-\sen v\cdot v'$, e $v'=-\dfrac{1}{x^2}$. Os dois sinais de menos se cancelam: $\dfrac{\sen(1/x)}{x^2}$.`,
        r`Somando: $f'(x)=\dfrac{5(1+e^x)}{x+e^x}+\dfrac{\sen(1/x)}{x^2}$.`,
      ],
      r`$f'(x)=\dfrac{5(1+e^x)}{x+e^x}+\dfrac{1}{x^2}\sen\!\left(\dfrac1x\right)$`,
    ),
    q(
      r`Considere a função $f(x)=\sqrt{5x^2+8x-4}$.

(a) Linearize $f$ a partir do ponto $x_0=1$.

(b) Use a linearização encontrada para calcular um valor aproximado de $f(1{,}02)$.`,
      [
        r`**(a)** A linearização em $x_0=1$ é $L(x)=f(1)+f'(1)(x-1)$.`,
        r`$f(1)=\sqrt{5+8-4}=\sqrt9=3$.`,
        r`$f'(x)=\dfrac{10x+8}{2\sqrt{5x^2+8x-4}}=\dfrac{5x+4}{\sqrt{5x^2+8x-4}}$, então $f'(1)=\dfrac{9}{3}=3$.`,
        r`$L(x)=3+3(x-1)=3x$.`,
        r`**(b)** $f(1{,}02)\approx L(1{,}02)=3\cdot1{,}02=3{,}06$. (O valor exato é $\sqrt{9{,}362}\approx3{,}0597$: a aproximação é ótima.)`,
      ],
      r`(a) $L(x)=3x$; (b) $f(1{,}02)\approx3{,}06$`,
    ),
    q(
      r`Seja a função $$f(x)=\begin{cases}\log_2\!\left(\dfrac{x^2+4x-12}{x-2}\right), & 0\le x<2\\[8pt] \dfrac{9}{x+1}, & x\ge2\end{cases}$$ Verifique se $f(x)$ é contínua em $x=2$. Justifique.`,
      [
        r`Contínua em $2$ exige: $f(2)$ definido, os limites laterais iguais e iguais a $f(2)$.`,
        r`**Valor:** $x=2$ cai no segundo pedaço, então $f(2)=\dfrac{9}{3}=3$.`,
        r`**Pela direita:** $\displaystyle\lim_{x\to2^+}\frac{9}{x+1}=3$.`,
        r`**Pela esquerda:** o argumento do log é $\frac00$ em $x=2$, mas fatora: $x^2+4x-12=(x+6)(x-2)$. Para $x\ne2$, $\dfrac{(x+6)(x-2)}{x-2}=x+6$. Então $\displaystyle\lim_{x\to2^-}\log_2(x+6)=\log_2 8=3$ (o log é contínuo).`,
        r`Os três valores são $3$: $f$ é contínua em $x=2$.`,
      ],
      r`Sim: $\displaystyle\lim_{x\to2^-}f=\lim_{x\to2^+}f=f(2)=3$`,
    ),
    q(
      r`Considere a função $$f(x)=\frac{1}{x^2-4}.$$ Então $f'(x)=-\dfrac{2x}{(x^2-4)^2}$ e $f''(x)=\dfrac{6x^2+8}{(x^2-4)^3}$.

(a) Descreva o domínio da função $f$.

(b) Encontre as raízes da função e o ponto de interseção com o eixo $y$.

(c) Encontre as assíntotas horizontais e verticais, caso existam.

(d) Encontre os pontos de máximo, mínimo e de inflexão, caso existam.

(e) Use as informações acima para fazer um esboço do gráfico de $f$.`,
      [
        r`**(a)** O denominador zera em $x=\pm2$: o domínio é $\mathbb R\setminus\{-2,\,2\}$.`,
        r`**(b)** O numerador é $1$, que nunca zera: **não há raízes**. Eixo $y$: $f(0)=-\frac14$, ponto $\left(0,-\frac14\right)$.`,
        r`**(c)** **Verticais** em $x=-2$ e $x=2$: o denominador vai a $0$ e o numerador não. Os lados: $x\to2^+$ dá $+\infty$, $x\to2^-$ dá $-\infty$; $x\to-2^-$ dá $+\infty$, $x\to-2^+$ dá $-\infty$. **Horizontal** $y=0$, porque $f(x)\to0$ quando $x\to\pm\infty$.`,
        r`**(d)** $f'$ tem o sinal de $-2x$ (o denominador é positivo): $f$ cresce para $x<0$ e decresce para $x>0$. Então há **máximo local** em $\left(0,-\frac14\right)$ e **nenhum mínimo**.`,
        r`$f''$ tem o sinal de $(x^2-4)^3$, porque $6x^2+8>0$: côncava para cima em $|x|>2$ e para baixo em $|x|<2$. A concavidade só troca em $x=\pm2$, que **não estão no domínio**: **não há ponto de inflexão**.`,
        r`**(e)** Três ramos. Os de fora ficam acima do eixo: vêm de $y=0$ e sobem para $+\infty$ perto das assíntotas. O do meio é um "$\cap$" abaixo do eixo, com máximo $\left(0,-\frac14\right)$, descendo para $-\infty$ nas duas assíntotas.`,
      ],
      r`(a) $\mathbb R\setminus\{\pm2\}$; (b) sem raízes, corta o eixo $y$ em $\left(0,-\frac14\right)$; (c) verticais $x=\pm2$, horizontal $y=0$; (d) máximo local $\left(0,-\frac14\right)$, sem mínimo e sem inflexão`,
      {
        solutionPlot: {
          alt: "Gráfico de f(x) = 1/(x² − 4): dois ramos de fora acima do eixo, que sobem para +∞ perto de x = −2 e x = 2, e um ramo do meio em forma de arco abaixo do eixo, com máximo em (0, −1/4).",
          caption: "Esboço de $f(x)=\\dfrac{1}{x^2-4}$, com as assíntotas $x=\\pm2$ tracejadas.",
          x: [-6, 6],
          y: [-3, 3],
          curves: [{ f: f5, label: "f(x)", color: 1 }],
          guides: [{ x: -2 }, { x: 2 }],
          points: [{ x: 0, y: -0.25, label: "máx" }],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Os proprietários de uma locadora de automóveis determinaram que, se cobrarem dos clientes $x$ reais por dia para alugar um carro, onde $50\le x\le200$, o número de carros que eles alugam por dia pode ser modelado pela função linear $n(x)=1000-5x$. Supondo que os proprietários planejem cobrar dos clientes entre $50$ e $200$ reais por dia para alugar um carro, quanto eles deveriam cobrar para maximizar sua receita? Nota: Receita = Quantidade $\times$ Preço.`,
      [
        r`Receita: $R(x)=x\cdot n(x)=x(1000-5x)=1000x-5x^2$, em $[50,200]$.`,
        r`$R'(x)=1000-10x=0\Rightarrow x=100$, que está no intervalo. $R''=-10<0$: é máximo.`,
        r`Conferindo as pontas: $R(50)=37\,500$, $R(200)=0$ e $R(100)=100\,000-50\,000=50\,000$. O maior é em $x=100$.`,
      ],
      r`$100$ reais por dia, com receita de $50\,000$ reais por dia`,
    ),
  ],
};
