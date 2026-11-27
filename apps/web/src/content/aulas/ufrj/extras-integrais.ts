import type { LessonExercise } from "../types";

/** Questões extras das aulas de integrais do Cálculo 1 da UFRJ. */
type Extra = [LessonExercise[], LessonExercise[], LessonExercise[], LessonExercise[]];

const r = String.raw;
const q = (
  statement: string,
  hint: string,
  steps: string[],
  answer: string,
): LessonExercise => ({ statement, hint, steps, answer });

export const extraTfc: Extra = [
  [
    q(r`Calcule $\displaystyle\int_1^4\sqrt x\,dx$.`, r`Primitiva $\frac23x^{3/2}$.`, [r`$\frac23(8-1)$.`], r`$\dfrac{14}3$`),
    q(r`Calcule $\displaystyle\int_0^\pi\cos x\,dx$.`, r`Primitiva $\sen x$.`, [r`$\sen\pi-\sen0$.`], r`$0$`),
    q(r`Calcule $\displaystyle\int_1^e\frac2x\,dx$.`, r`Primitiva $2\ln x$.`, [r`$2\ln e-2\ln1$.`], r`$2$`),
  ],
  [
    q(r`Derive $F(x)=\displaystyle\int_0^{x^3}\cos t\,dt$.`, r`Cadeia com $x^3$.`, [r`$\cos(x^3)\cdot3x^2$.`], r`$F'(x)=3x^2\cos(x^3)$`),
    q(r`Calcule $\displaystyle\int_0^1(e^x+x)\,dx$.`, r`Termo a termo.`, [r`$(e-1)+\frac12$.`], r`$e-\dfrac12$`),
    q(r`Calcule $\displaystyle\int_{-2}^2x^3\,dx$.`, r`Função ímpar em intervalo simétrico.`, [r`$\left[\frac{x^4}4\right]_{-2}^2=4-4$.`], r`$0$`),
    q(r`Qual é o valor médio de $x^2$ em $[0,3]$?`, r`$\frac13\int_0^3x^2\,dx$.`, [r`$\frac13\cdot9$.`], r`$3$`),
  ],
  [
    q(r`Para $F(x)=\displaystyle\int_1^x\ln t\,dt$, calcule $F'(e)$ e $F''(x)$.`, r`$F'(x)=\ln x$.`, [r`$F'(e)=1$ e $F''(x)=\frac1x$.`], r`$F'(e)=1$ e $F''(x)=\dfrac1x$`),
    q(r`Calcule $\displaystyle\int_0^{\pi/2}|\cos x-\sen x|\,dx$.`, r`O sinal troca em $\frac\pi4$.`, [r`$\displaystyle\int_0^{\pi/4}(\cos x-\sen x)\,dx=\sqrt2-1$ e $\displaystyle\int_{\pi/4}^{\pi/2}(\sen x-\cos x)\,dx=\sqrt2-1$.`], r`$2\sqrt2-2$`),
    q(r`Ache a função contínua $f$ tal que $\displaystyle\int_0^xf(t)\,dt=x^2\sen x$.`, r`Derive os dois lados.`, [r`$f(x)=\left(x^2\sen x\right)'$.`], r`$f(x)=2x\sen x+x^2\cos x$`),
    q(r`Calcule a área entre $y=x^2$ e $y=4$.`, r`Elas se cruzam em $\pm2$.`, [r`$\displaystyle\int_{-2}^2(4-x^2)\,dx=16-\frac{16}3$.`], r`$\dfrac{32}3$`),
  ],
  [
    q(r`Calcule $\displaystyle\lim_{x\to0}\frac1x\int_0^x\cos(t^2)\,dt$.`, r`L'Hôpital e o teorema fundamental.`, [r`$\dfrac{\cos(x^2)}{1}\to1$.`], r`$1$`),
    q(r`Onde $F(x)=\displaystyle\int_0^x(t^2-4)\,dt$ tem mínimo local?`, r`$F'(x)=x^2-4$.`, [r`Críticos $\pm2$; $F''=2x$ é positiva em $2$.`], r`Em $x=2$ (e máximo local em $x=-2$)`),
    q(r`Calcule $\displaystyle\int_0^2f(x)\,dx$ para $f(x)=x$ se $x\le1$ e $f(x)=2-x$ se $x>1$.`, r`Separe em $1$.`, [r`$\frac12+\frac12$.`], r`$1$`),
    q(r`Se $\displaystyle\int_0^xf(t)\,dt=e^{2x}-1$, quanto vale $f(1)$?`, r`Derive.`, [r`$f(x)=2e^{2x}$.`], r`$f(1)=2e^2$`),
  ],
];

export const extraMetodos1: Extra = [
  [
    q(r`Calcule $\displaystyle\int(2x+1)^4\,dx$.`, r`$u=2x+1$.`, [r`$\frac12\displaystyle\int u^4\,du=\frac{u^5}{10}$.`], r`$\dfrac{(2x+1)^5}{10}+C$`),
    q(r`Calcule $\displaystyle\int xe^{x^2}\,dx$.`, r`$u=x^2$.`, [r`$\frac12\displaystyle\int e^u\,du$.`], r`$\dfrac{e^{x^2}}2+C$`),
    q(r`Calcule $\displaystyle\int\sen x\cos x\,dx$.`, r`$u=\sen x$.`, [r`$\displaystyle\int u\,du$.`], r`$\dfrac{\sen^2x}{2}+C$`),
  ],
  [
    q(r`Calcule $\displaystyle\int\tg x\,dx$.`, r`$\tg x=\frac{\sen x}{\cos x}$ e $u=\cos x$.`, [r`$-\displaystyle\int\frac{du}u$.`], r`$-\ln|\cos x|+C$`),
    q(r`Calcule $\displaystyle\int x\cos x\,dx$.`, r`Por partes com $u=x$.`, [r`$x\sen x-\displaystyle\int\sen x\,dx$.`], r`$x\sen x+\cos x+C$`),
    q(r`Calcule $\displaystyle\int_0^1x^2e^{x^3}\,dx$.`, r`$u=x^3$, com limites $0$ e $1$.`, [r`$\frac13\displaystyle\int_0^1e^u\,du$.`], r`$\dfrac{e-1}3$`),
    q(r`Calcule $\displaystyle\int\ln x\,dx$.`, r`Por partes com $dv=dx$.`, [r`$x\ln x-\displaystyle\int x\cdot\frac1x\,dx$.`], r`$x\ln x-x+C$`),
  ],
  [
    q(r`Calcule $\displaystyle\int x^2e^x\,dx$.`, r`Por partes duas vezes.`, [r`$x^2e^x-2\displaystyle\int xe^x\,dx=x^2e^x-2(x-1)e^x$.`], r`$e^x(x^2-2x+2)+C$`),
    q(r`Calcule $\displaystyle\int e^{\sqrt x}\,dx$.`, r`$w=\sqrt x$, $dx=2w\,dw$, e depois partes.`, [r`$2\displaystyle\int we^w\,dw=2(w-1)e^w$.`], r`$2e^{\sqrt x}(\sqrt x-1)+C$`),
    q(r`Calcule $\displaystyle\int x^3\sqrt{1+x^2}\,dx$.`, r`$u=1+x^2$ e $x^2=u-1$.`, [r`$\frac12\displaystyle\int(u-1)\sqrt u\,du=\frac{u^{5/2}}5-\frac{u^{3/2}}3$.`], r`$\dfrac{(1+x^2)^{5/2}}5-\dfrac{(1+x^2)^{3/2}}3+C$`),
    q(r`Calcule $\displaystyle\int_1^ex^2\ln x\,dx$.`, r`Por partes com $u=\ln x$.`, [r`$\left[\frac{x^3\ln x}3-\frac{x^3}9\right]_1^e=\frac{e^3}3-\frac{e^3}9+\frac19$.`], r`$\dfrac{2e^3+1}{9}$`),
  ],
  [
    q(r`Calcule $\displaystyle\int\cos(\ln x)\,dx$.`, r`Por partes duas vezes; a integral volta.`, [r`$I=x\cos(\ln x)+\displaystyle\int\sen(\ln x)\,dx=x\cos(\ln x)+x\sen(\ln x)-I$.`], r`$\dfrac{x\left(\cos(\ln x)+\sen(\ln x)\right)}2+C$`),
    q(r`Calcule $\displaystyle\int x\operatorname{arctg}x\,dx$.`, r`Partes com $u=\operatorname{arctg}x$; depois, $\frac{x^2}{1+x^2}=1-\frac1{1+x^2}$.`, [r`$\dfrac{x^2}2\operatorname{arctg}x-\dfrac12\displaystyle\int\frac{x^2}{1+x^2}\,dx=\dfrac{x^2}2\operatorname{arctg}x-\dfrac12(x-\operatorname{arctg}x)$.`], r`$\dfrac{(x^2+1)\operatorname{arctg}x-x}{2}+C$`),
    q(r`Calcule $\displaystyle\int\sen\sqrt x\,dx$.`, r`$w=\sqrt x$ e depois partes.`, [r`$2\displaystyle\int w\sen w\,dw=2(\sen w-w\cos w)$.`], r`$2\sen\sqrt x-2\sqrt x\cos\sqrt x+C$`),
    q(r`Use partes para calcular $\displaystyle\int\sen^2x\,dx$, sem a fórmula do arco duplo.`, r`$u=\sen x$, $dv=\sen x\,dx$; depois troque $\cos^2x=1-\sen^2x$.`, [r`$I=-\sen x\cos x+\displaystyle\int\cos^2x\,dx=-\sen x\cos x+x-I$.`], r`$\dfrac{x-\sen x\cos x}{2}+C$`),
  ],
];

/** Para a aula reaproveitada do Cálculo 2, que já tem 13. */
export const extraMetodos2: Extra = [
  [
    q(r`Calcule $\displaystyle\int\cos^3x\,dx$.`, r`Separe um $\cos x$ e use $u=\sen x$.`, [r`$\displaystyle\int(1-\sen^2x)\cos x\,dx=\int(1-u^2)\,du$.`], r`$\sen x-\dfrac{\sen^3x}3+C$`),
  ],
  [
    q(r`Calcule $\displaystyle\int\frac{dx}{x^2+2x+5}$.`, r`Complete o quadrado: $(x+1)^2+4$.`, [r`$\displaystyle\int\frac{du}{u^2+4}=\frac12\operatorname{arctg}\frac u2$.`], r`$\dfrac12\operatorname{arctg}\dfrac{x+1}2+C$`),
    q(r`Calcule $\displaystyle\int\frac{x^2}{\sqrt{9-x^2}}\,dx$.`, r`$x=3\sen\theta$.`, [r`$9\displaystyle\int\sen^2\theta\,d\theta=\frac92(\theta-\sen\theta\cos\theta)$, com $\sen\theta=\frac x3$ e $\cos\theta=\frac{\sqrt{9-x^2}}3$.`], r`$\dfrac92\operatorname{arcsen}\dfrac x3-\dfrac{x\sqrt{9-x^2}}2+C$`),
  ],
  [
    q(r`Calcule $\displaystyle\int\frac{2x+3}{x^2+1}\,dx$.`, r`Separe em duas frações.`, [r`$\displaystyle\int\frac{2x}{x^2+1}\,dx+3\int\frac{dx}{x^2+1}$.`], r`$\ln(x^2+1)+3\operatorname{arctg}x+C$`),
    q(r`Calcule $\displaystyle\int\sec^4x\,dx$.`, r`Separe $\sec^2x$ e use $u=\tg x$.`, [r`$\displaystyle\int(1+\tg^2x)\sec^2x\,dx=\int(1+u^2)\,du$.`], r`$\tg x+\dfrac{\tg^3x}3+C$`),
  ],
  [
    q(r`Calcule $\displaystyle\int\frac{dx}{x^3+x}$.`, r`$x^3+x=x(x^2+1)$.`, [r`$\dfrac1{x(x^2+1)}=\dfrac1x-\dfrac{x}{x^2+1}$.`], r`$\ln|x|-\dfrac12\ln(x^2+1)+C$`),
    q(r`Calcule $\displaystyle\int\frac{\sqrt{x^2-1}}{x}\,dx$, para $x>1$.`, r`$x=\sec\theta$.`, [r`$\displaystyle\int\frac{\tg\theta}{\sec\theta}\sec\theta\tg\theta\,d\theta=\int\tg^2\theta\,d\theta=\tg\theta-\theta$, com $\tg\theta=\sqrt{x^2-1}$ e $\theta=\arccos\frac1x$.`], r`$\sqrt{x^2-1}-\arccos\dfrac1x+C$`),
  ],
];

export const extraImproprias: Extra = [
  [
    q(r`Calcule $\displaystyle\int_0^\infty e^{-3x}\,dx$.`, r`Primitiva $-\frac13e^{-3x}$.`, [r`$0-\left(-\frac13\right)$.`], r`$\dfrac13$`),
    q(r`Decida se $\displaystyle\int_1^\infty\frac{dx}{\sqrt x}$ converge.`, r`$p=\frac12$.`, [r`$2\sqrt t-2\to\infty$.`], r`Diverge`),
    q(r`Calcule $\displaystyle\int_0^1\frac{dx}{\sqrt x}$.`, r`$p=\frac12<1$.`, [r`$2-2\sqrt s\to2$.`], r`$2$`),
  ],
  [
    q(r`Calcule $\displaystyle\int_2^\infty\frac{dx}{x^2-1}$.`, r`Frações parciais: $\frac12\ln\left|\frac{x-1}{x+1}\right|$.`, [r`No infinito, o logaritmo vai a $0$. Em $2$: $\frac12\ln\frac13$.`], r`$\dfrac{\ln3}2$`),
    q(r`Calcule $\displaystyle\int_0^\infty xe^{-x^2}\,dx$.`, r`$u=x^2$.`, [r`$\left[-\frac12e^{-x^2}\right]_0^\infty$.`], r`$\dfrac12$`),
    q(r`Calcule $\displaystyle\int_{-\infty}^0e^x\,dx$.`, r`$e^s\to0$ quando $s\to-\infty$.`, [r`$1-e^s\to1$.`], r`$1$`),
    q(r`Calcule $\displaystyle\int_0^3\frac{dx}{(x-1)^{2/3}}$.`, r`A função explode em $x=1$: separe.`, [r`Primitiva $3(x-1)^{1/3}$, que é contínua: $3\sqrt[3]2-3(-1)$.`], r`$3\left(\sqrt[3]2+1\right)$`),
  ],
  [
    q(r`Calcule $\displaystyle\int_1^\infty\frac{\ln x}{x^2}\,dx$.`, r`Por partes: primitiva $-\frac{\ln x+1}{x}$.`, [r`No infinito vai a $0$; em $1$, vale $-1$.`], r`$1$`),
    q(r`Decida se $\displaystyle\int_1^\infty\frac{1+e^{-x}}{x}\,dx$ converge.`, r`Compare com $\frac1x$.`, [r`$\dfrac{1+e^{-x}}x\ge\dfrac1x$, e $\int_1^\infty\frac{dx}x$ diverge.`], r`Diverge`),
    q(r`Calcule $\displaystyle\int_1^\infty\frac{dx}{x^2+x}$.`, r`$\frac1{x(x+1)}=\frac1x-\frac1{x+1}$.`, [r`$\left[\ln\frac{x}{x+1}\right]_1^\infty=0-\ln\frac12$.`], r`$\ln2$`),
    q(r`Calcule $\displaystyle\int_{-1}^1\frac{dx}{x^2}$.`, r`A função explode em $0$, dentro do intervalo.`, [r`$\displaystyle\int_s^1\frac{dx}{x^2}=\frac1s-1\to\infty$ quando $s\to0^+$.`], r`Diverge (a conta direta, que daria $-2$, está errada)`),
  ],
  [
    q(r`Para $p>1$, calcule $\displaystyle\int_0^\infty\frac{dx}{(1+x)^p}$.`, r`Primitiva $\frac{(1+x)^{1-p}}{1-p}$.`, [r`No infinito vai a $0$; em $0$, vale $\frac1{1-p}$.`], r`$\dfrac1{p-1}$`),
    q(r`Calcule $\displaystyle\int_0^\infty x^2e^{-x}\,dx$.`, r`Partes duas vezes; termos como $t^2e^{-t}$ vão a $0$.`, [r`Primitiva $-e^{-x}(x^2+2x+2)$; em $0$, vale $-2$.`], r`$2$`),
    q(r`Para quais $p$ a integral $\displaystyle\int_e^\infty\frac{dx}{x(\ln x)^p}$ converge, e quanto vale?`, r`$u=\ln x$ leva a $\int_1^\infty\frac{du}{u^p}$.`, [r`Converge se e só se $p>1$, e vale $\dfrac1{p-1}$.`], r`Converge para $p>1$, com valor $\dfrac1{p-1}$`),
    q(r`Calcule a área entre $y=\frac1{x^2}$ e $y=\frac1{x^3}$ para $x\ge1$.`, r`$\frac1{x^2}\ge\frac1{x^3}$ quando $x\ge1$.`, [r`$\displaystyle\int_1^\infty\left(\frac1{x^2}-\frac1{x^3}\right)dx=1-\frac12$.`], r`$\dfrac12$`),
  ],
];

export const extraVolumes: Extra = [
  [
    q(r`Gire $y=x^2$, $0\le x\le1$, em torno do eixo $x$.`, r`Discos.`, [r`$\pi\displaystyle\int_0^1x^4\,dx$.`], r`$\dfrac\pi5$`),
    q(r`Gire $y=e^x$, $0\le x\le1$, em torno do eixo $x$.`, r`$f^2=e^{2x}$.`, [r`$\pi\left[\frac{e^{2x}}2\right]_0^1$.`], r`$\dfrac{\pi(e^2-1)}2$`),
    q(r`Gire $y=\frac1x$, $1\le x\le2$, em torno do eixo $x$.`, r`$f^2=\frac1{x^2}$.`, [r`$\pi\left(1-\frac12\right)$.`], r`$\dfrac\pi2$`),
  ],
  [
    q(r`A região entre $y=\sqrt x$ e $y=x^2$ gira em torno do eixo $x$. Qual é o volume?`, r`Arruelas: $R=\sqrt x$ e $r=x^2$.`, [r`$\pi\displaystyle\int_0^1(x-x^4)\,dx=\pi\left(\frac12-\frac15\right)$.`], r`$\dfrac{3\pi}{10}$`),
    q(r`A região sob $y=x$, $0\le x\le1$, gira em torno do eixo $y$. Qual é o volume?`, r`Cascas.`, [r`$2\pi\displaystyle\int_0^1x\cdot x\,dx$.`], r`$\dfrac{2\pi}3$`),
    q(r`Use discos para mostrar que a bola de raio $R$ tem volume $\frac43\pi R^3$.`, r`Gire $y=\sqrt{R^2-x^2}$.`, [r`$\pi\displaystyle\int_{-R}^R(R^2-x^2)\,dx=\pi\left(2R^3-\frac{2R^3}3\right)$.`], r`$\dfrac43\pi R^3$`),
    q(r`A região sob $y=4-x^2$, acima do eixo $x$, gira em torno do eixo $x$. Qual é o volume?`, r`$\pi\int_{-2}^2(4-x^2)^2\,dx$.`, [r`$\displaystyle\int_{-2}^2(16-8x^2+x^4)\,dx=64-\frac{128}3+\frac{64}5$.`], r`$\dfrac{512\pi}{15}$`),
  ],
  [
    q(r`A região entre $y=x$ e $y=x^2$ gira em torno da reta $y=2$. Qual é o volume?`, r`Raios medidos a partir de $y=2$: $R=2-x^2$ e $r=2-x$.`, [r`$\pi\displaystyle\int_0^1\left((2-x^2)^2-(2-x)^2\right)dx=\pi\int_0^1(x^4-5x^2+4x)\,dx$.`], r`$\dfrac{8\pi}{15}$`),
    q(r`A região entre $y=x$ e $y=x^2$ gira em torno do eixo $y$. Qual é o volume?`, r`Cascas com altura $x-x^2$.`, [r`$2\pi\displaystyle\int_0^1x(x-x^2)\,dx=2\pi\left(\frac13-\frac14\right)$.`], r`$\dfrac\pi6$`),
    q(r`Um sólido tem base no disco $x^2+y^2\le1$ e seções perpendiculares ao eixo $x$ que são quadrados. Qual é o volume?`, r`O lado do quadrado em $x$ é $2\sqrt{1-x^2}$.`, [r`$\displaystyle\int_{-1}^14(1-x^2)\,dx$.`], r`$\dfrac{16}3$`),
    q(r`Gire $y=\sen x$, $0\le x\le\pi$, em torno do eixo $x$.`, r`$\sen^2x=\frac{1-\cos2x}2$.`, [r`$\pi\displaystyle\int_0^\pi\sen^2x\,dx=\pi\cdot\frac\pi2$.`], r`$\dfrac{\pi^2}2$`),
  ],
  [
    q(r`Use discos para mostrar que o cone de raio $r$ e altura $h$ tem volume $\frac13\pi r^2h$.`, r`Gire $y=\frac rhx$, $0\le x\le h$.`, [r`$\pi\displaystyle\int_0^h\frac{r^2}{h^2}x^2\,dx=\pi\frac{r^2}{h^2}\cdot\frac{h^3}3$.`], r`$\dfrac13\pi r^2h$`),
    q(r`A região sob $y=e^{-x}$, $x\ge0$, gira em torno do eixo $x$. O volume é finito?`, r`Integral imprópria.`, [r`$\pi\displaystyle\int_0^\infty e^{-2x}\,dx=\frac\pi2$.`], r`Sim, vale $\dfrac\pi2$`),
    q(r`Uma bola de raio $2$ tem um furo cilíndrico de raio $1$ pelo centro. Qual é o volume que sobra?`, r`Cascas de $x=1$ a $2$, com altura $2\sqrt{4-x^2}$.`, [r`$2\pi\displaystyle\int_1^2x\cdot2\sqrt{4-x^2}\,dx=4\pi\left[-\frac{(4-x^2)^{3/2}}3\right]_1^2$.`], r`$4\sqrt3\,\pi$`),
    q(r`A região sob $y=x^2$, $0\le x\le1$, gira em torno da reta $x=1$. Qual é o volume?`, r`Cascas com raio $1-x$.`, [r`$2\pi\displaystyle\int_0^1(1-x)x^2\,dx=2\pi\left(\frac13-\frac14\right)$.`], r`$\dfrac\pi6$`),
  ],
];

export const extraArco: Extra = [
  [
    q(r`Ache o comprimento de $y=3x-2$ de $x=1$ a $x=5$.`, r`$\sqrt{1+9}$ constante.`, [r`$4\sqrt{10}$.`], r`$4\sqrt{10}$`),
    q(r`Use a fórmula do comprimento no segmento de $(0,0)$ a $(3,4)$.`, r`É $y=\frac43x$, $0\le x\le3$.`, [r`$\displaystyle\int_0^3\sqrt{1+\tfrac{16}9}\,dx=3\cdot\frac53$.`], r`$5$, como dá Pitágoras`),
    q(r`Qual é o comprimento do arco de raio $2$ que enxerga um ângulo de $\frac\pi3$?`, r`$s=R\theta$ (é o que a fórmula da integral dá num círculo).`, [r`$2\cdot\frac\pi3$.`], r`$\dfrac{2\pi}3$`),
  ],
  [
    q(r`Ache o comprimento de $y=\frac23(x-1)^{3/2}$ de $x=1$ a $x=4$.`, r`$f'=\sqrt{x-1}$.`, [r`$1+f'^2=x$: $\displaystyle\int_1^4\sqrt x\,dx$.`], r`$\dfrac{14}3$`),
    q(r`Ache o comprimento de $y=\dfrac{x^2}2-\dfrac{\ln x}4$ de $x=1$ a $x=2$.`, r`$1+f'^2=\left(x+\frac1{4x}\right)^2$.`, [r`$\displaystyle\int_1^2\left(x+\frac1{4x}\right)dx=\frac32+\frac{\ln2}4$.`], r`$\dfrac32+\dfrac{\ln2}4$`),
    q(r`Ache o comprimento de $y=\dfrac{x^3}6+\dfrac1{2x}$ de $x=1$ a $x=2$.`, r`$1+f'^2=\left(\frac{x^2}2+\frac1{2x^2}\right)^2$.`, [r`$\left[\frac{x^3}6-\frac1{2x}\right]_1^2=\left(\frac43-\frac14\right)-\left(\frac16-\frac12\right)$.`], r`$\dfrac{17}{12}$`),
    q(r`Ache o comprimento de $y=\ln(\sec x)$ de $0$ a $\frac\pi3$.`, r`$f'=\tg x$.`, [r`$\displaystyle\int_0^{\pi/3}\sec x\,dx=\ln(\sec x+\tg x)\Big|_0^{\pi/3}=\ln(2+\sqrt3)$.`], r`$\ln\left(2+\sqrt3\right)$`),
  ],
  [
    q(r`Ache o comprimento de $y=\cosh x$ de $x=-1$ a $x=1$.`, r`$1+\operatorname{senh}^2x=\cosh^2x$.`, [r`$\displaystyle\int_{-1}^1\cosh x\,dx=2\operatorname{senh}1$.`], r`$e-\dfrac1e$`),
    q(r`Ache o comprimento de $y=\dfrac{x^4}8+\dfrac1{4x^2}$ de $x=1$ a $x=2$.`, r`$1+f'^2=\left(\frac{x^3}2+\frac1{2x^3}\right)^2$.`, [r`$\left[\frac{x^4}8-\frac1{4x^2}\right]_1^2=\left(2-\frac1{16}\right)-\left(\frac18-\frac14\right)$.`], r`$\dfrac{33}{16}$`),
    q(r`Monte a integral do comprimento de $y=\sen x$ de $0$ a $\pi$. Ela tem primitiva elementar?`, r`$f'=\cos x$.`, [r`$L=\displaystyle\int_0^\pi\sqrt{1+\cos^2x}\,dx$, que não tem primitiva elementar; numericamente, $\approx3{,}82$.`], r`$L=\displaystyle\int_0^\pi\sqrt{1+\cos^2x}\,dx\approx3{,}82$`),
    q(r`Ache o comprimento de $y=\sqrt{4-x^2}$ de $x=0$ a $x=2$.`, r`É um quarto da circunferência de raio $2$.`, [r`$\frac14\cdot2\pi\cdot2$.`], r`$\pi$`),
  ],
  [
    q(r`Ache o comprimento de $y=\ln(1-x^2)$ de $x=0$ a $x=\frac12$.`, r`$1+f'^2=\left(\frac{1+x^2}{1-x^2}\right)^2$, e $\frac{1+x^2}{1-x^2}=-1+\frac{2}{1-x^2}$.`, [r`$\displaystyle\int_0^{1/2}\left(-1+\frac2{1-x^2}\right)dx=\left[-x+\ln\frac{1+x}{1-x}\right]_0^{1/2}$.`], r`$\ln3-\dfrac12$`),
    q(r`Ache o comprimento total do astroide $x^{2/3}+y^{2/3}=1$.`, r`No 1º quadrante, $1+y'^2=x^{-2/3}$.`, [r`Um quarto: $\displaystyle\int_0^1x^{-1/3}\,dx=\frac32$.`], r`$6$`),
    q(r`Para $y=x^2$, a função comprimento é $s(x)=\displaystyle\int_0^x\sqrt{1+4t^2}\,dt$. Quanto vale $s'(1)$, e o que ele significa?`, r`Teorema fundamental.`, [r`$s'(x)=\sqrt{1+4x^2}$.`], r`$s'(1)=\sqrt5$: a curva avança $\sqrt5$ por unidade de $x$ ali`),
    q(r`Mostre que o comprimento de $y=\cosh x$ de $0$ a $a$ é $\operatorname{senh}a$, e ache $a$ para que ele valha $1$.`, r`$\operatorname{senh}a=1$ dá $e^a-e^{-a}=2$.`, [r`$e^{2a}-2e^a-1=0$, logo $e^a=1+\sqrt2$.`], r`$a=\ln\left(1+\sqrt2\right)$`),
  ],
];
