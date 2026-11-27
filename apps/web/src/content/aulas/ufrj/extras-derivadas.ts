import type { LessonExercise } from "../types";

/**
 * Questões extras do Cálculo 1 da UFRJ, para chegar a 20 por tópico. Cada
 * lista tem os quatro níveis, na ordem das aulas.
 */
type Extra = [LessonExercise[], LessonExercise[], LessonExercise[], LessonExercise[]];

const r = String.raw;
const q = (
  statement: string,
  hint: string,
  steps: string[],
  answer: string,
): LessonExercise => ({ statement, hint, steps, answer });

export const extraDerivadasDeFuncoes: Extra = [
  [
    q(r`Derive $f(x)=3x^4-\dfrac2x+6\sqrt x$.`, r`Escreva $\frac2x=2x^{-1}$ e $\sqrt x=x^{1/2}$.`, [r`$12x^3+2x^{-2}+3x^{-1/2}$.`], r`$f'(x)=12x^3+\dfrac{2}{x^2}+\dfrac{3}{\sqrt x}$`),
    q(r`Para $f(x)=e^x+2\sen x$, calcule $f'(0)$.`, r`$(\sen x)'=\cos x$.`, [r`$f'(x)=e^x+2\cos x$, e $f'(0)=1+2$.`], r`$3$`),
    q(r`Qual é a inclinação da tangente a $y=x^2-3x$ em $x=4$?`, r`$y'=2x-3$.`, [r`$2\cdot4-3$.`], r`$5$`),
  ],
  [
    q(r`Use a definição para derivar $f(x)=x^2-3x$.`, r`Expanda $f(x+h)$ e simplifique antes do limite.`, [r`$\dfrac{(x+h)^2-3(x+h)-x^2+3x}{h}=\dfrac{2xh+h^2-3h}{h}=2x+h-3\to2x-3$.`], r`$f'(x)=2x-3$`),
    q(r`Ache a reta tangente a $y=e^x$ em $x=0$.`, r`Ponto $(0,1)$ e inclinação $e^0$.`, [r`$y=1+1\cdot(x-0)$.`], r`$y=x+1$`),
    q(r`Em que ponto a tangente a $y=x^2$ é paralela à reta $y=6x-1$?`, r`Retas paralelas têm a mesma inclinação.`, [r`$2x=6$ dá $x=3$, e $y=9$.`], r`$(3,9)$`),
    q(r`Ache a reta normal a $y=x^3$ no ponto $(1,1)$.`, r`A normal é perpendicular à tangente: inclinação $-\frac1{m}$.`, [r`Tangente com inclinação $3$; normal com $-\frac13$: $y=1-\frac13(x-1)$.`], r`$y=-\dfrac x3+\dfrac43$`),
  ],
  [
    q(r`Use a definição para derivar $f(x)=\dfrac1{x^2}$.`, r`Junte as frações: o numerador vira $x^2-(x+h)^2$.`, [r`$\dfrac{x^2-(x+h)^2}{h\,x^2(x+h)^2}=\dfrac{-2x-h}{x^2(x+h)^2}\to\dfrac{-2x}{x^4}$.`], r`$f'(x)=-\dfrac{2}{x^3}$`),
    q(r`Ache as retas tangentes a $y=x^2$ que passam pelo ponto $(0,-4)$.`, r`A tangente em $x=a$ é $y=2ax-a^2$; exija que passe por $(0,-4)$.`, [r`$-a^2=-4$, logo $a=\pm2$.`], r`$y=4x-4$ e $y=-4x-4$`),
    q(r`$f(x)=x|x|$ é derivável em $x=0$?`, r`Use a definição: $\frac{f(h)-f(0)}{h}=|h|$.`, [r`$\dfrac{h|h|}{h}=|h|\to0$ pelos dois lados.`], r`Sim, e $f'(0)=0$`),
    q(r`Onde a curva $y=x^3-3x$ tem tangente horizontal?`, r`$y'=0$.`, [r`$3x^2-3=0$: $x=\pm1$.`], r`Em $(1,-2)$ e $(-1,2)$`),
  ],
  [
    q(r`Seja $f(x)=x^2\sen\frac1x$ para $x\ne0$ e $f(0)=0$. Mostre que $f$ é derivável em $0$.`, r`Pela definição, $\frac{f(h)}{h}=h\sen\frac1h$; use o confronto.`, [r`$\left|h\sen\frac1h\right|\le|h|\to0$.`], r`$f'(0)=0$`),
    q(r`Ache $a$, $b$ e $c$ para que $y=ax^2+bx+c$ passe por $(1,4)$ e seja tangente a $y=2x+1$ em $x=0$.`, r`Tangência em $0$: mesmo valor e mesma inclinação.`, [r`$y(0)=c=1$ e $y'(0)=b=2$. Depois, $a+2+1=4$.`], r`$a=1$, $b=2$, $c=1$`),
    q(r`Para que $k$ a reta $y=kx$ é tangente à curva $y=e^x$?`, r`No ponto de tangência $a$: $e^a=ka$ e $e^a=k$.`, [r`Dividindo: $a=1$, logo $k=e$.`], r`$k=e$`),
    q(r`Se $f(2)=3$ e $f'(2)=-1$, ache a reta tangente a $g(x)=x\,f(x)$ em $x=2$.`, r`Regra do produto.`, [r`$g(2)=6$ e $g'(2)=f(2)+2f'(2)=1$: $y=6+(x-2)$.`], r`$y=x+4$`),
  ],
];

export const extraTecnicasDeDerivacao: Extra = [
  [
    q(r`Derive $y=(2x+1)^5$.`, r`Cadeia.`, [r`$5(2x+1)^4\cdot2$.`], r`$y'=10(2x+1)^4$`),
    q(r`Derive $y=\dfrac{x}{x+1}$.`, r`Quociente.`, [r`$\dfrac{(x+1)-x}{(x+1)^2}$.`], r`$y'=\dfrac{1}{(x+1)^2}$`),
    q(r`Derive $y=e^{-3x}\cos x$.`, r`Produto e cadeia.`, [r`$-3e^{-3x}\cos x-e^{-3x}\sen x$.`], r`$y'=-e^{-3x}(3\cos x+\sen x)$`),
  ],
  [
    q(r`Derive $y=\sqrt{x^2+4}$.`, r`$\frac{u'}{2\sqrt u}$.`, [r`$\dfrac{2x}{2\sqrt{x^2+4}}$.`], r`$y'=\dfrac{x}{\sqrt{x^2+4}}$`),
    q(r`Derive $y=\sen^2(3x)$.`, r`Três camadas.`, [r`$2\sen(3x)\cos(3x)\cdot3$.`], r`$y'=6\sen 3x\cos 3x=3\sen 6x$`),
    q(r`Derive $y=\operatorname{arcsen}(x^2)$.`, r`$\frac{u'}{\sqrt{1-u^2}}$.`, [r`$\dfrac{2x}{\sqrt{1-x^4}}$.`], r`$y'=\dfrac{2x}{\sqrt{1-x^4}}$`),
    q(r`Derive $y=2^{x^2}$.`, r`$(a^u)'=a^u\ln a\cdot u'$.`, [r`$2^{x^2}\ln2\cdot2x$.`], r`$y'=2x\ln2\cdot2^{x^2}$`),
  ],
  [
    q(r`No círculo $x^2+y^2=25$, calcule $y'$ e $y''$ no ponto $(3,4)$.`, r`$y'=-\frac xy$; derive de novo e use $x^2+y^2=25$.`, [r`$y'=-\frac34$. $y''=-\dfrac{y-xy'}{y^2}=-\dfrac{x^2+y^2}{y^3}=-\dfrac{25}{y^3}$.`], r`$y'=-\dfrac34$ e $y''=-\dfrac{25}{64}$`),
    q(r`Em $e^{xy}=x+y$, ache $y'$ no ponto $(0,1)$.`, r`Derive os dois lados.`, [r`$e^{xy}(y+xy')=1+y'$. Em $(0,1)$: $1=1+y'$.`], r`$y'=0$`),
    q(r`Derive $y=\ln(\sec x+\tg x)$.`, r`$(\sec x)'=\sec x\tg x$ e $(\tg x)'=\sec^2x$.`, [r`$\dfrac{\sec x\tg x+\sec^2x}{\sec x+\tg x}=\dfrac{\sec x(\tg x+\sec x)}{\sec x+\tg x}$.`], r`$y'=\sec x$`),
    q(r`Derive $y=(\sen x)^x$, para $0<x<\pi$.`, r`Derivação logarítmica.`, [r`$\ln y=x\ln\sen x$, e $\dfrac{y'}y=\ln\sen x+x\dfrac{\cos x}{\sen x}$.`], r`$y'=(\sen x)^x\left(\ln\sen x+x\operatorname{cotg}x\right)$`),
  ],
  [
    q(r`Sabendo que $g(1)=3$, $g'(1)=5$ e $f'(3)=2$, calcule $(f\circ g)'(1)$.`, r`Cadeia: $f'(g(1))\,g'(1)$.`, [r`$2\cdot5$.`], r`$10$`),
    q(r`Use derivação implícita em $\tg y=x$ para mostrar que $(\operatorname{arctg}x)'=\dfrac1{1+x^2}$.`, r`$1+\tg^2y=\sec^2y$.`, [r`$\sec^2y\cdot y'=1$, logo $y'=\dfrac1{1+\tg^2y}=\dfrac1{1+x^2}$.`], r`$(\operatorname{arctg}x)'=\dfrac1{1+x^2}$`),
    q(r`Ache a reta tangente à curva $x^3+y^3=6xy$ no ponto $(3,3)$.`, r`Derive implicitamente.`, [r`$3x^2+3y^2y'=6y+6xy'$. Em $(3,3)$: $27+27y'=18+18y'$, logo $y'=-1$.`], r`$y=-x+6$`),
    q(r`Derive $y=x^{\ln x}$, para $x>0$.`, r`$\ln y=(\ln x)^2$.`, [r`$\dfrac{y'}y=\dfrac{2\ln x}{x}$.`], r`$y'=\dfrac{2\ln x}{x}\,x^{\ln x}$`),
  ],
];

export const extraLhopital: Extra = [
  [
    q(r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen3x}{x}$.`, r`$\frac00$.`, [r`$\dfrac{3\cos3x}{1}\to3$.`], r`$3$`),
    q(r`Calcule $\displaystyle\lim_{x\to1}\frac{\ln x}{x-1}$.`, r`$\frac00$.`, [r`$\dfrac{1/x}{1}\to1$.`], r`$1$`),
    q(r`Calcule $\displaystyle\lim_{x\to\infty}\frac{x^2}{e^x}$.`, r`Duas vezes.`, [r`$\dfrac{2x}{e^x}$ e depois $\dfrac{2}{e^x}\to0$.`], r`$0$`),
  ],
  [
    q(r`Calcule $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$.`, r`Duas vezes.`, [r`$\dfrac{\sen x}{2x}$ e depois $\dfrac{\cos x}{2}\to\dfrac12$.`], r`$\dfrac12$`),
    q(r`Calcule $\displaystyle\lim_{x\to0}\frac{\tg x-x}{x^3}$.`, r`$\sec^2x-1=\tg^2x$.`, [r`$\dfrac{\sec^2x-1}{3x^2}=\dfrac{\tg^2x}{3x^2}=\dfrac13\left(\dfrac{\tg x}x\right)^2\to\dfrac13$.`], r`$\dfrac13$`),
    q(r`Calcule $\displaystyle\lim_{x\to0^+}\sen x\ln x$.`, r`$0\cdot\infty$: $\frac{\ln x}{1/\sen x}$.`, [r`$\dfrac{1/x}{-\cos x/\sen^2x}=-\dfrac{\sen x}{x}\cdot\dfrac{\sen x}{\cos x}\to-1\cdot0$.`], r`$0$`),
    q(r`Calcule $\displaystyle\lim_{x\to\infty}\frac{(\ln x)^2}{x}$.`, r`Duas vezes.`, [r`$\dfrac{2\ln x/x}{1}=\dfrac{2\ln x}{x}$, e depois $\dfrac{2/x}{1}\to0$.`], r`$0$`),
  ],
  [
    q(r`Calcule $\displaystyle\lim_{x\to0^+}x^x$.`, r`$0^0$: estude $x\ln x$.`, [r`$x\ln x\to0$, então $x^x=e^{x\ln x}\to e^0$.`], r`$1$`),
    q(r`Calcule $\displaystyle\lim_{x\to\infty}x\left(e^{1/x}-1\right)$.`, r`$\frac{e^{1/x}-1}{1/x}$, com $t=\frac1x\to0$.`, [r`$\dfrac{e^t-1}{t}\to\dfrac{e^t}{1}=1$.`], r`$1$`),
    q(r`Calcule $\displaystyle\lim_{x\to0}\frac{e^x-1-x-\frac{x^2}2}{x^3}$.`, r`Três vezes.`, [r`$\dfrac{e^x-1-x}{3x^2}\to\dfrac{e^x-1}{6x}\to\dfrac{e^x}{6}$.`], r`$\dfrac16$`),
    q(r`Calcule $\displaystyle\lim_{x\to1}\left(\frac1{\ln x}-\frac1{x-1}\right)$.`, r`Junte: $\frac{x-1-\ln x}{(x-1)\ln x}$.`, [r`$\dfrac{1-\frac1x}{\ln x+\frac{x-1}{x}}=\dfrac{x-1}{x\ln x+x-1}$, ainda $\frac00$: $\dfrac{1}{\ln x+2}\to\dfrac12$.`], r`$\dfrac12$`),
  ],
  [
    q(r`Calcule $\displaystyle\lim_{x\to0^+}(1+\sen x)^{1/x}$.`, r`$1^\infty$: estude $\frac{\ln(1+\sen x)}{x}$.`, [r`$\dfrac{\cos x/(1+\sen x)}{1}\to1$.`], r`$e$`),
    q(r`Calcule $\displaystyle\lim_{x\to\infty}\left(\frac{x}{x+1}\right)^x$.`, r`$\ln$ dá $x\ln\frac{x}{x+1}=\frac{\ln x-\ln(x+1)}{1/x}$.`, [r`$\dfrac{\frac1x-\frac1{x+1}}{-1/x^2}=-\dfrac{x^2}{x(x+1)}\to-1$.`], r`$\dfrac1e$`),
    q(r`Calcule $\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+x}-x\right)$.`, r`Racionalize: vira $\frac{x}{\sqrt{x^2+x}+x}$.`, [r`Dividindo por $x$: $\dfrac{1}{\sqrt{1+1/x}+1}\to\dfrac12$.`], r`$\dfrac12$`),
    q(r`Mostre que $\displaystyle\lim_{x\to\infty}\frac{x+\sen x}{x}=1$, embora a regra de L'Hôpital não ajude aqui.`, r`O quociente das derivadas é $1+\cos x$.`, [r`$1+\cos x$ oscila e não tem limite, então a regra não se aplica.`, r`Direto: $1+\dfrac{\sen x}{x}$, e $\left|\frac{\sen x}x\right|\le\frac1x\to0$.`], r`O limite é $1$`),
  ],
];

export const extraTaxas: Extra = [
  [
    q(r`Uma bola lançada para cima tem altura $s(t)=-5t^2+20t$ (m). Qual é a velocidade em $t=1$ e a altura máxima?`, r`No topo, $v=0$.`, [r`$v=-10t+20$: $v(1)=10$ m/s. $v=0$ em $t=2$, com $s(2)=20$.`], r`$10$ m/s; altura máxima $20$ m`),
    q(r`O raio de um círculo cresce $3$ cm/s. Com que rapidez cresce a área quando $r=10$ cm?`, r`$A=\pi r^2$.`, [r`$2\pi\cdot10\cdot3$.`], r`$60\pi\ \text{cm}^2/\text{s}$`),
    q(r`O custo de produzir $x$ unidades é $C(x)=500+20x-0{,}01x^2$. Qual é o custo marginal em $x=100$?`, r`É $C'(100)$.`, [r`$C'(x)=20-0{,}02x$.`], r`$18$ por unidade`),
  ],
  [
    q(r`A aresta de um cubo cresce $0{,}5$ cm/s. Com que rapidez cresce o volume quando a aresta mede $4$ cm?`, r`$V=a^3$.`, [r`$3\cdot16\cdot0{,}5$.`], r`$24\ \text{cm}^3/\text{s}$`),
    q(r`Dois carros saem do mesmo ponto: um para o norte a $60$ km/h e outro para o leste a $80$ km/h. Com que rapidez a distância entre eles aumenta?`, r`$D^2=x^2+y^2$ com $x=80t$ e $y=60t$.`, [r`$D=100t$ o tempo todo.`], r`$100$ km/h`),
    q(r`Um balão sobe a $3$ m/s, a $40$ m de um observador no chão. Com que rapidez cresce o ângulo de elevação quando o balão está a $30$ m de altura?`, r`$\tg\theta=\frac h{40}$.`, [r`$\sec^2\theta\,\theta'=\frac{3}{40}$, com $\sec^2\theta=1+\left(\frac{30}{40}\right)^2=\frac{25}{16}$.`], r`$\theta'=0{,}048$ rad/s`),
    q(r`O volume de uma bola de neve diminui $2\text{ cm}^3/\text{min}$. Com que rapidez o raio diminui quando ele mede $4$ cm?`, r`$V'=4\pi r^2r'$.`, [r`$-2=64\pi r'$.`], r`O raio diminui $\dfrac1{32\pi}$ cm/min`),
  ],
  [
    q(r`Um ponto anda sobre $y=x^2$ com $\frac{dx}{dt}=2$. Com que rapidez varia sua distância à origem quando $x=3$?`, r`$D=\sqrt{x^2+x^4}$.`, [r`$D'=\dfrac{(x+2x^3)x'}{D}=\dfrac{57\cdot2}{\sqrt{90}}$.`], r`$\dfrac{38}{\sqrt{10}}\approx12{,}0$`),
    q(r`Um cocho de $5$ m tem seção em triângulo isósceles com $2$ m no topo e $1$ m de altura. Entra água a $0{,}5\ \text{m}^3/\text{min}$. Com que rapidez o nível sobe quando está a $0{,}5$ m?`, r`Com água a altura $h$, a largura é $2h$ e $V=5h^2$.`, [r`$V'=10hh'$: $0{,}5=5h'$.`], r`$0{,}1$ m/min`),
    q(r`Um avião voa a $6$ km de altura, em linha reta e a $600$ km/h, e passa sobre um radar. Com que rapidez a distância ao radar cresce quando ela é $10$ km?`, r`A distância horizontal nesse instante é $8$ km.`, [r`$D^2=x^2+36$, então $DD'=xx'$: $10D'=8\cdot600$.`], r`$480$ km/h`),
    q(r`Uma escada de $5$ m escorrega com o topo descendo a $0{,}2$ m/s. Com que rapidez varia o ângulo com o chão quando o topo está a $3$ m?`, r`$\sen\theta=\frac y5$.`, [r`$\cos\theta\,\theta'=\frac{y'}5$, com $\cos\theta=\frac45$: $\frac45\theta'=-0{,}04$.`], r`$\theta'=-0{,}05$ rad/s`),
  ],
  [
    q(r`Areia cai a $10\ \text{m}^3/\text{min}$ formando um cone com altura igual ao diâmetro. Com que rapidez a altura cresce quando $h=5$ m?`, r`$r=\frac h2$, então $V=\frac{\pi h^3}{12}$.`, [r`$10=\dfrac{\pi\cdot25}{4}h'$.`], r`$\dfrac{8}{5\pi}\approx0{,}51$ m/min`),
    q(r`Um ponto percorre $x^2+y^2=25$ com $\frac{dx}{dt}=3$. Ache $\frac{dy}{dt}$ no ponto $(3,4)$.`, r`$xx'+yy'=0$.`, [r`$9+4y'=0$.`], r`$-\dfrac94$`),
    q(r`Dois resistores em paralelo satisfazem $\frac1R=\frac1{R_1}+\frac1{R_2}$. Se $R_1=80\,\Omega$ cresce $0{,}3\,\Omega$/s e $R_2=100\,\Omega$ diminui $0{,}2\,\Omega$/s, como varia $R$?`, r`$R'=R^2\left(\frac{R_1'}{R_1^2}+\frac{R_2'}{R_2^2}\right)$, com $R=\frac{400}9$.`, [r`$\left(\frac{400}9\right)^2\left(\frac{0{,}3}{6400}-\frac{0{,}2}{10000}\right)=\frac{160000}{81}\cdot0{,}000026875$.`], r`$R'=\dfrac{43}{810}\approx0{,}053\,\Omega/\text{s}$`),
    q(r`Entra água a $9\ \text{m}^3/\text{min}$ num tanque cilíndrico de raio $3$ m. Com que rapidez o nível sobe?`, r`$V=9\pi h$.`, [r`$9=9\pi h'$.`], r`$\dfrac1\pi$ m/min, constante`),
  ],
];

export const extraEsboco: Extra = [
  [
    q(r`Ache os extremos locais de $f(x)=x^3-12x$.`, r`$f'=3x^2-12$.`, [r`Críticos $\pm2$. $f''=6x$: em $-2$ é máximo, em $2$ é mínimo.`], r`Máximo $16$ em $x=-2$ e mínimo $-16$ em $x=2$`),
    q(r`Estude a concavidade de $f(x)=x^4-6x^2$.`, r`$f''=12x^2-12$.`, [r`$f''>0$ para $|x|>1$ e $f''<0$ para $|x|<1$.`], r`Inflexões em $x=\pm1$; côncava para baixo em $(-1,1)$`),
    q(r`Ache as assíntotas de $f(x)=\dfrac1{x^2-1}$.`, r`Zeros do denominador e limite no infinito.`, [r`O denominador zera em $\pm1$; no infinito, $f\to0$.`], r`Verticais $x=\pm1$ e horizontal $y=0$`),
  ],
  [
    q(r`Estude $f(x)=x+\dfrac4x$: extremos e assíntotas.`, r`$f'=1-\frac4{x^2}$.`, [r`Críticos $\pm2$: mínimo local $f(2)=4$ e máximo local $f(-2)=-4$.`, r`Em $0$ ela explode, e para $|x|$ grande, $f-x=\frac4x\to0$.`], r`Mín. local $(2,4)$, máx. local $(-2,-4)$, assíntotas $x=0$ e $y=x$`),
    q(r`Estude $f(x)=\ln(x^2+1)$: mínimo e inflexões.`, r`$f'=\frac{2x}{x^2+1}$ e $f''=\frac{2(1-x^2)}{(x^2+1)^2}$.`, [r`Mínimo em $0$, com $f(0)=0$. $f''$ troca de sinal em $\pm1$.`], r`Mínimo $(0,0)$ e inflexões em $x=\pm1$`),
    q(r`Estude $f(x)=xe^x$: mínimo e inflexão.`, r`$f'=(x+1)e^x$ e $f''=(x+2)e^x$.`, [r`Mínimo em $x=-1$, com $f=-\frac1e$; inflexão em $x=-2$.`], r`Mínimo $\left(-1,-\frac1e\right)$ e inflexão em $x=-2$`),
    q(r`Ache o máximo e o mínimo absolutos de $f(x)=x^3-3x$ em $[0,2]$.`, r`Compare os críticos com as pontas.`, [r`Crítico em $x=1$: $f(1)=-2$. Pontas: $f(0)=0$ e $f(2)=2$.`], r`Máximo $2$ em $x=2$ e mínimo $-2$ em $x=1$`),
  ],
  [
    q(r`Estude $f(x)=\dfrac{x^2}{x-1}$: extremos e assíntotas.`, r`$f'=\frac{x(x-2)}{(x-1)^2}$; e $\frac{x^2}{x-1}=x+1+\frac1{x-1}$.`, [r`Máximo local em $0$ ($f=0$) e mínimo local em $2$ ($f=4$).`, r`Vertical em $x=1$; oblíqua $y=x+1$.`], r`Máx. $(0,0)$, mín. $(2,4)$, assíntotas $x=1$ e $y=x+1$`),
    q(r`Estude $f(x)=e^{-x^2}$.`, r`$f''=(4x^2-2)e^{-x^2}$.`, [r`Máximo em $0$, com $f=1$. Inflexões onde $4x^2=2$. No infinito, $f\to0$.`], r`Máximo $(0,1)$, inflexões em $x=\pm\frac1{\sqrt2}$, assíntota $y=0$`),
    q(r`Ache os extremos de $f(x)=\sen x+\cos x$ em $[0,2\pi]$.`, r`$f'=\cos x-\sen x$.`, [r`Críticos em $\frac\pi4$ e $\frac{5\pi}4$; nas pontas, $f=1$.`], r`Máximo $\sqrt2$ em $\frac\pi4$ e mínimo $-\sqrt2$ em $\frac{5\pi}4$`),
    q(r`Ache os extremos absolutos de $f(x)=x-2\sen x$ em $[0,\pi]$.`, r`$f'=1-2\cos x$.`, [r`Crítico em $\frac\pi3$: $f=\frac\pi3-\sqrt3\approx-0{,}69$. Pontas: $f(0)=0$ e $f(\pi)=\pi$.`], r`Máximo $\pi$ em $x=\pi$ e mínimo $\frac\pi3-\sqrt3$ em $x=\frac\pi3$`),
  ],
  [
    q(r`Estude $f(x)=x^{1/3}(x-4)$ e seus pontos críticos.`, r`$f'=\frac43x^{-2/3}(x-1)$.`, [r`$f'=0$ em $x=1$, com $f(1)=-3$; $f'$ não existe em $0$, mas não troca de sinal ali.`], r`Mínimo $-3$ em $x=1$; em $x=0$, tangente vertical, sem extremo`),
    q(r`Quantas raízes reais tem $x^3-3x+1=0$?`, r`Olhe os valores no máximo e no mínimo locais.`, [r`Máximo local $f(-1)=3>0$ e mínimo local $f(1)=-1<0$.`], r`Três raízes reais`),
    q(r`Para quais $k$ a função $f(x)=x^3+kx$ tem extremos locais?`, r`$f'=3x^2+k$ precisa trocar de sinal.`, [r`Só há duas raízes de $f'$ se $k<0$.`], r`$k<0$`),
    q(r`Estude $f(x)=\dfrac{\ln x}{x}$.`, r`$f'=\frac{1-\ln x}{x^2}$ e $f''=\frac{2\ln x-3}{x^3}$.`, [r`Máximo em $x=e$, com $f=\frac1e$; inflexão em $x=e^{3/2}$; $f\to-\infty$ em $0^+$ e $f\to0$ no infinito.`], r`Máx. $\left(e,\frac1e\right)$, inflexão em $x=e^{3/2}$, assíntotas $x=0$ e $y=0$`),
  ],
];
