import type { LessonNotes } from "./types";

/** Cálculo 4 (UFRJ), séries de potências, Taylor e EDOs: explicações de todos os níveis. */
const r = String.raw;

export const calculo4PotenciasEdoNotes: LessonNotes = {
  "series-de-potencia": {
    "0.0": {
      check: r`Raio e intervalo de $\sum\dfrac{x^n}{2^n}`,
      steps: [
        r`**É geométrica:** $\sum\left(\frac x2\right)^n$, razão $\frac x2$.`,
        r`**Converge se $\left|\frac x2\right|<1$:** $|x|<2$, $R=2$.`,
        r`**Pontas:** em $x=\pm2$ o termo é $(\pm1)^n$, que não vai a $0$. Divergem. Intervalo $(-2,2)$.`,
      ],
      pitfalls: [r`Incluir as pontas sem testar.`],
      takeaway: r`**Geométrica disfarçada:** reconheça a razão e exija $|r|<1$.`,
    },
    "0.1": {
      check: r`Raio de $\sum nx^n$.`,
      steps: [
        r`**Razão dos coeficientes:** $R=\lim\left|\frac{c_n}{c_{n+1}}\right|=\lim\frac n{n+1}=1$.`,
      ],
      pitfalls: [r`Inverter a razão (o raio é $\frac{c_n}{c_{n+1}}$, não o contrário).`],
      takeaway: r`**Fatores polinomiais em $n$ não mudam o raio.**`,
    },
    "0.2": {
      check: r`Raio de $\sum\dfrac{x^n}{n!}`,
      steps: [
        r`**Teste da razão:** $\left|\frac{x^{n+1}}{(n+1)!}\cdot\frac{n!}{x^n}\right|=\frac{|x|}{n+1}\to0<1$ para todo $x$.`,
        r`**$R=\infty$:** converge em toda a reta (é a série de $e^x$).`,
      ],
      pitfalls: [r`Achar que $R=0$ porque o limite deu $0$ (é o limite da **razão**, não o raio).`],
      takeaway: r`**$n!$ no denominador ⟹ $R=\infty$.**`,
    },
    "0.3": {
      check: r`Raio de $\sum n!\,x^n$.`,
      steps: [
        r`**Razão:** $(n+1)|x|\to\infty$ para qualquer $x\ne0$.`,
        r`**$R=0$:** só converge em $x=0$.`,
      ],
      pitfalls: [r`Confundir com o exercício anterior.`],
      takeaway: r`**$n!$ no numerador ⟹ $R=0$.**`,
    },
    "0.4": {
      check: r`Escreva $\dfrac{1}{1-x}$ como série de potências.`,
      steps: [
        r`**Soma geométrica ao contrário:** $1+x+x^2+\dots=\frac1{1-x}$ para $|x|<1$.`,
      ],
      pitfalls: [r`Esquecer a condição $|x|<1$.`],
      takeaway: r`**$\frac1{1-x}=\sum x^n$:** a série-mãe. Quase todas as outras saem dela.`,
    },
    "1.0": {
      check: r`Intervalo de $\sum_{n\ge1}\dfrac{(x-3)^n}{n}`,
      steps: [
        r`**Centro $3$, razão dá $|x-3|<1$:** $R=1$, de $2$ a $4$.`,
        r`**$x=2$:** $\sum\frac{(-1)^n}n$, alternada, converge.`,
        r`**$x=4$:** $\sum\frac1n$, harmônica, diverge.`,
        r`**Intervalo $[2,4)$.**`,
      ],
      pitfalls: [r`Achar que o intervalo é centrado em $0$.`],
      takeaway: r`**Série em $(x-a)^n$:** intervalo centrado em $a$.`,
    },
    "1.1": {
      check: r`Intervalo de $\sum_{n\ge1}\dfrac{x^n}{n^2}`,
      steps: [
        r`**$R=1$** (razão $\frac{n^2}{(n+1)^2}\to1$).`,
        r`**Pontas:** $\left|\frac{(\pm1)^n}{n^2}\right|=\frac1{n^2}$, converge absolutamente nas duas.`,
        r`**Intervalo $[-1,1]$.**`,
      ],
      pitfalls: [r`Assumir que as pontas sempre têm o mesmo comportamento do exercício anterior.`],
      takeaway: r`**Nas pontas, cada série é um caso:** $\frac1n$ dá meio intervalo; $\frac1{n^2}$ dá fechado.`,
    },
    "1.2": {
      check: r`Série de $\dfrac{1}{1+x^2}`,
      steps: [
        r`**Encaixe na geométrica:** $\frac1{1+x^2}=\frac1{1-(-x^2)}$.`,
        r`**Troque $x$ por $-x^2$:** $\sum(-x^2)^n=\sum(-1)^nx^{2n}$.`,
        r`**Validade:** $x^2<1$, ou seja, $|x|<1$.`,
      ],
      pitfalls: [r`Escrever $x^n$ em vez de $x^{2n}$.`],
      takeaway: r`**Substituição na geométrica:** troque $x$ pela expressão e ajuste a condição.`,
    },
    "1.3": {
      check: r`Série de $\dfrac{x}{1-2x}`,
      steps: [
        r`**Separe o $x$:** $x\cdot\frac1{1-2x}$.`,
        r`**Geométrica com $2x$:** $\frac1{1-2x}=\sum(2x)^n$, para $|2x|<1$.`,
        r`**Multiplique por $x$:** $\sum2^nx^{n+1}$, $|x|<\frac12$.`,
      ],
      pitfalls: [r`Esquecer o $2^n$.`],
      takeaway: r`**Fator $x^k$ na frente:** só desloca os expoentes.`,
    },
    "1.4": {
      check: r`Intervalo de $\sum_{n\ge1}\dfrac{(-1)^nx^n}{n\,3^n}`,
      steps: [
        r`**Razão:** $\frac{|x|}3\cdot\frac n{n+1}\to\frac{|x|}3$. $R=3$.`,
        r`**$x=3$:** $\sum\frac{(-1)^n}n$, converge (alternada).`,
        r`**$x=-3$:** $\sum\frac{(-1)^n(-1)^n}n=\sum\frac1n$, diverge.`,
        r`**Intervalo $(-3,3]$.**`,
      ],
      pitfalls: [r`Errar o sinal em $x=-3$: $(-1)^n(-3)^n=3^n$.`],
      takeaway: r`**Nas pontas, substitua com cuidado os sinais.**`,
    },
    "2.0": {
      check: r`Obtenha a série de $\ln(1+x)`,
      steps: [
        r`**Derivada de $\ln(1+x)$ é $\frac1{1+x}=\sum(-1)^nx^n$** ($|x|<1$).`,
        r`**Integre termo a termo de $0$ a $x$:** $\sum\frac{(-1)^nx^{n+1}}{n+1}=x-\frac{x^2}2+\frac{x^3}3-\dots$ (a constante é $\ln1=0$).`,
        r`**Pontas:** em $x=1$ vira a alternada harmônica (converge); em $x=-1$, $-\sum\frac1n$ (diverge). Vale em $(-1,1]$.`,
      ],
      pitfalls: [r`Esquecer de conferir a constante de integração.`],
      takeaway: r`**Integrar ou derivar termo a termo** preserva o raio; as pontas podem mudar.`,
    },
    "2.1": {
      check: r`Obtenha a série de $\arctg x$.`,
      steps: [
        r`**$(\operatorname{arctg}x)'=\frac1{1+x^2}=\sum(-1)^nx^{2n}$.**`,
        r`**Integre de $0$ a $x$:** $\sum\frac{(-1)^nx^{2n+1}}{2n+1}=x-\frac{x^3}3+\frac{x^5}5-\dots$`,
        r`**Pontas $\pm1$:** alternadas que convergem. Vale em $[-1,1]$.`,
      ],
      pitfalls: [r`Expoente errado: integrar $x^{2n}$ dá $\frac{x^{2n+1}}{2n+1}$.`],
      takeaway: r`**Série de função "difícil":** derive, encontre uma série conhecida, integre de volta.`,
    },
    "2.2": {
      check: r`Série de $\dfrac{1}{(1-x)^2}`,
      steps: [
        r`**$\frac1{(1-x)^2}$ é a derivada de $\frac1{1-x}$.**`,
        r`**Derive termo a termo:** $\sum_{n\ge1}nx^{n-1}=\sum_{n\ge0}(n+1)x^n$.`,
      ],
      pitfalls: [r`Esquecer de reindexar.`],
      takeaway: r`**Potências de $\frac1{1-x}$:** derive a geométrica.`,
    },
    "2.3": {
      check: r`Intervalo de $\sum_{n\ge1}\dfrac{(2x-1)^n}{n}`,
      steps: [
        r`**Razão:** $|2x-1|<1\iff0<x<1$.`,
        r`**$x=0$:** $\sum\frac{(-1)^n}n$, converge. **$x=1$:** $\sum\frac1n$, diverge.`,
        r`**Intervalo $[0,1)$.** (Centro $\frac12$, raio $\frac12$.)`,
      ],
      pitfalls: [r`Dizer $R=1$ olhando só para "$(2x-1)$".`],
      takeaway: r`**$(ax-b)^n$:** resolva $|ax-b|<1$ para achar o intervalo.`,
    },
    "2.4": {
      check: r`Use $\sum_{n\ge1}nx^n=\dfrac{x}{(1-x)^2}`,
      steps: [
        r`**$\frac n{2^n}=n\left(\frac12\right)^n$:** é a série com $x=\frac12$.`,
        r`**Substitua:** $\frac{1/2}{(1/2)^2}=2$.`,
      ],
      pitfalls: [r`Usar $x=2$.`],
      takeaway: r`**Somar série numérica:** reconheça uma série de potências conhecida num valor de $x$.`,
    },
    "3.0": {
      check: r`Intervalo e soma de $\sum\dfrac{x^{2n}}{4^n}`,
      steps: [
        r`**Geométrica de razão $\frac{x^2}4$:** converge se $x^2<4$, ou seja, $|x|<2$.`,
        r`**Pontas:** termo $1$, diverge.`,
        r`**Soma:** $\frac1{1-x^2/4}=\frac4{4-x^2}$.`,
      ],
      pitfalls: [r`Achar $R=4$.`],
      takeaway: r`**Só potências pares:** a razão é $x^2$; tire a raiz no fim.`,
    },
    "3.1": {
      check: r`Quanto vale $1-\frac12+\frac13-\frac14+\cdots$?`,
      steps: [
        r`**É a série de $\ln(1+x)$ em $x=1$:** $1-\frac12+\frac13-\dots$`,
        r`**$x=1$ está no intervalo** (a série converge lá, e pelo teorema de Abel a soma é o valor da função).`,
        r`**Soma:** $\ln2$.`,
      ],
      pitfalls: [r`Achar que diverge por lembrar da harmônica.`],
      takeaway: r`**Alternada harmônica $=\ln2$.**`,
    },
    "3.2": {
      check: r`Mostre que $1-\frac13+\frac15-\cdots=\frac\pi4$.`,
      steps: [
        r`**Série de $\operatorname{arctg}$ em $x=1$:** $1-\frac13+\frac15-\dots$`,
        r`**$\operatorname{arctg}1=\frac\pi4$.**`,
      ],
      pitfalls: [r`Esquecer de verificar que $x=1$ está no intervalo.`],
      takeaway: r`**Série de Leibniz para $\pi$:** vem da série do $\operatorname{arctg}$.`,
    },
    "3.3": {
      check: r`Raio de $\sum n^2x^n`,
      steps: [
        r`**Razão dos coeficientes:** $\frac{n^2}{(n+1)^2}\to1$. $R=1$.`,
      ],
      pitfalls: [r`Achar que $n^2$ reduz o raio.`],
      takeaway: r`**Polinômio em $n$ nos coeficientes não muda o raio.**`,
    },
    "3.4": {
      check: r`Raio de $\sum\dfrac{n!}{n^n}x^n`,
      steps: [
        r`**Razão:** $\frac{c_{n+1}}{c_n}=\left(\frac n{n+1}\right)^n=\left(1+\frac1n\right)^{-n}\to\frac1e$.`,
        r`**$R=\frac1{1/e}=e$.**`,
      ],
      pitfalls: [r`Confundir $\frac{c_{n+1}}{c_n}$ com o raio (o raio é o inverso).`],
      takeaway: r`**$R=\frac1L$, com $L=\lim\left|\frac{c_{n+1}}{c_n}\right|$.**`,
    },
  },

  "serie-de-taylor-e-de-maclaurin": {
    "0.0": {
      check: r`Maclaurin de $e^x$ até $x^3$.`,
      steps: [
        r`**Fórmula:** $\sum\frac{f^{(n)}(0)}{n!}x^n$.`,
        r`**Todas as derivadas de $e^x$ valem $1$ em $0$.**`,
        r`**Resultado:** $1+x+\frac{x^2}2+\frac{x^3}6$.`,
      ],
      pitfalls: [r`Esquecer o $n!$.`],
      takeaway: r`**$e^x=\sum\frac{x^n}{n!}$.**`,
    },
    "0.1": {
      check: r`Maclaurin de $\sen x$ até $x^5$.`,
      steps: [
        r`**Derivadas em $0$ formam o ciclo** $0,1,0,-1,0,1$.`,
        r`**Só ímpares sobrevivem, com sinais alternados:** $x-\frac{x^3}{3!}+\frac{x^5}{5!}$.`,
      ],
      pitfalls: [r`Incluir termos pares (são zero: seno é ímpar).`],
      takeaway: r`**$\sen x=\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}$.**`,
    },
    "0.2": {
      check: r`Maclaurin de $\cos x$ até $x^4$.`,
      steps: [
        r`**Derivadas em $0$:** $1,0,-1,0,1$.`,
        r`**Só pares:** $1-\frac{x^2}2+\frac{x^4}{24}$.`,
      ],
      pitfalls: [r`Começar com $x$ em vez de $1$.`],
      takeaway: r`**$\cos x=\sum\frac{(-1)^nx^{2n}}{(2n)!}$** (e é a derivada da série do seno).`,
    },
    "0.3": {
      check: r`Série de $e^{2x}`,
      steps: [
        r`**Troque $x$ por $2x$ na série de $e^x$:** $\sum\frac{(2x)^n}{n!}=\sum\frac{2^nx^n}{n!}$.`,
      ],
      pitfalls: [r`Calcular derivadas uma a uma (funciona, mas é lento).`],
      takeaway: r`**Substituição em série conhecida é mais rápido que derivar.**`,
    },
    "0.4": {
      check: r`Taylor de $\dfrac1x$ em $a=1$`,
      steps: [
        r`**Derivadas:** $f=\frac1x$, $f'=-\frac1{x^2}$, $f''=\frac2{x^3}$. Em $1$: $1,-1,2$.`,
        r`**Polinômio:** $1-(x-1)+\frac22(x-1)^2=1-(x-1)+(x-1)^2$.`,
      ],
      pitfalls: [r`Usar potências de $x$ em vez de $(x-1)$.`],
      takeaway: r`**Taylor em $a$:** $\sum\frac{f^{(n)}(a)}{n!}(x-a)^n$.`,
    },
    "1.0": {
      check: r`Série de $e^{-x^2}`,
      steps: [
        r`**Troque $x$ por $-x^2$ em $e^x$:** $\sum\frac{(-x^2)^n}{n!}=\sum\frac{(-1)^nx^{2n}}{n!}$.`,
        r`**Primeiros termos:** $1-x^2+\frac{x^4}2-\dots$`,
      ],
      pitfalls: [r`Escrever $(-x)^{2n}$ (perde o sinal).`],
      takeaway: r`**$e^{-x^2}$ não tem primitiva elementar, mas tem série** — que se integra termo a termo.`,
    },
    "1.1": {
      check: r`Série de $x\sen x$ até $x^6$.`,
      steps: [
        r`**Multiplique a série do seno por $x$:** $x\left(x-\frac{x^3}6+\frac{x^5}{120}\right)=x^2-\frac{x^4}6+\frac{x^6}{120}$.`,
      ],
      pitfalls: [r`Parar em $x^5$ do seno e esquecer que o $x$ sobe um grau.`],
      takeaway: r`**Multiplicar por $x^k$:** desloca todos os expoentes.`,
    },
    "1.2": {
      check: r`$\sqrt{1+x}$ até $x^2$.`,
      steps: [
        r`**Binomial:** $(1+x)^k=1+kx+\frac{k(k-1)}2x^2+\dots$, com $k=\frac12$.`,
        r`**Coeficientes:** $\frac12$ e $\frac{\frac12\cdot(-\frac12)}2=-\frac18$.`,
        r`**Resultado:** $1+\frac x2-\frac{x^2}8$.`,
      ],
      pitfalls: [r`Errar $k-1=-\frac12$.`],
      takeaway: r`**Binomial:** $(1+x)^k\approx1+kx+\frac{k(k-1)}2x^2$, para qualquer $k$ real.`,
    },
    "1.3": {
      check: r`Taylor de $\ln x$ em $a=1$`,
      steps: [
        r`**Escreva $\ln x=\ln(1+u)$, com $u=x-1$.**`,
        r`**Série conhecida:** $u-\frac{u^2}2+\frac{u^3}3$.`,
        r`**Volte:** $(x-1)-\frac{(x-1)^2}2+\frac{(x-1)^3}3$.`,
      ],
      pitfalls: [r`Tentar Maclaurin ($\ln0$ não existe).`],
      takeaway: r`**Taylor em $a$:** troque $u=x-a$ e use uma série conhecida em $u$.`,
    },
    "1.4": {
      check: r`Estime $e^{0{,}1}$ com três termos.`,
      steps: [
        r`**$1+x+\frac{x^2}2$ com $x=0{,}1$:** $1+0{,}1+0{,}005=1{,}105$.`,
        r`**O próximo termo** $\frac{x^3}6\approx0{,}00017$ dá ideia do erro.`,
      ],
      pitfalls: [r`Esquecer o $\frac12$ do termo quadrático.`],
      takeaway: r`**Perto do centro, poucos termos dão ótima precisão.**`,
    },
    "2.0": {
      check: r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen x-x}{x^3}`,
      steps: [
        r`**Expanda:** $\sen x-x=-\frac{x^3}6+\frac{x^5}{120}-\dots$`,
        r`**Divida por $x^3$:** $-\frac16+O(x^2)\to-\frac16$.`,
      ],
      pitfalls: [r`Parar em $\sen x\approx x$ (cancela tudo).`],
      takeaway: r`**Limite com Taylor:** expanda até o primeiro termo que não cancela.`,
    },
    "2.1": {
      check: r`Calcule $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}`,
      steps: [
        r`**Expanda:** $1-\cos x=\frac{x^2}2-\frac{x^4}{24}+\dots$`,
        r`**Divida por $x^2$:** $\to\frac12$.`,
      ],
      pitfalls: [r`Errar o sinal de $1-\cos x$.`],
      takeaway: r`**$1-\cos x\approx\frac{x^2}2$.**`,
    },
    "2.2": {
      check: r`Taylor de $\cos x$ em $a=\frac\pi2$`,
      steps: [
        r`**Derivadas em $\frac\pi2$:** $\cos=0$, $-\sen=-1$, $-\cos=0$, $\sen=1$.`,
        r`**Polinômio:** $0-1\cdot\left(x-\frac\pi2\right)+0+\frac16\left(x-\frac\pi2\right)^3$.`,
        r`**Conferência:** $\cos x=-\sen\left(x-\frac\pi2\right)$, e a série do seno dá exatamente isso.`,
      ],
      pitfalls: [r`Errar os sinais das derivadas.`],
      takeaway: r`**Use identidades:** $\cos x=-\sen(x-\frac\pi2)$ dá a série na hora.`,
    },
    "2.3": {
      check: r`Coeficiente de $x^5$ em $\sen(2x)`,
      steps: [
        r`**Termo de grau 5 do seno:** $\frac{u^5}{5!}$, com $u=2x$: $\frac{32x^5}{120}$.`,
        r`**Coeficiente:** $\frac{32}{120}=\frac4{15}$.`,
      ],
      pitfalls: [r`Esquecer de elevar o $2$ à quinta.`],
      takeaway: r`**Coeficiente de $x^n$ após substituição:** substitua e expanda só o termo necessário.`,
    },
    "2.4": {
      check: r`Se $f(x)=x^2e^x$, quanto vale $f^{(10)}(0)$?`,
      steps: [
        r`**Série:** $x^2\sum\frac{x^n}{n!}=\sum\frac{x^{n+2}}{n!}$. O termo $x^{10}$ vem de $n=8$: coeficiente $\frac1{8!}$.`,
        r`**Ligação com a derivada:** coeficiente de $x^{10}$ $=\frac{f^{(10)}(0)}{10!}$.`,
        r`**Então** $f^{(10)}(0)=\frac{10!}{8!}=90$.`,
      ],
      pitfalls: [r`Derivar dez vezes à mão.`],
      takeaway: r`**$f^{(n)}(0)=n!\times$(coeficiente de $x^n$).** Série é a forma rápida de achar derivadas altas.`,
    },
    "3.0": {
      check: r`Aproxime $\int_0^1e^{-x^2}dx$`,
      steps: [
        r`**Série:** $e^{-x^2}=1-x^2+\frac{x^4}2-\frac{x^6}6+\dots$`,
        r`**Integre termo a termo de $0$ a $1$:** $1-\frac13+\frac1{10}-\frac1{42}\approx0{,}743$.`,
        r`**Erro (alternada):** menor que o próximo termo, $\frac1{9\cdot24}=\frac1{216}\approx0{,}005$.`,
      ],
      pitfalls: [r`Integrar $\frac{x^{2n}}{n!}$ sem dividir por $2n+1$.`],
      takeaway: r`**Integral sem primitiva elementar:** expanda em série e integre termo a termo.`,
    },
    "3.1": {
      check: r`Erro máximo ao usar $\sen(0{,}1)\approx0{,}1$.`,
      steps: [
        r`**A série do seno é alternada** (para $x$ pequeno, os termos decrescem).`,
        r`**Erro $\le$ primeiro termo desprezado:** $\frac{0{,}1^3}6\approx1{,}7\times10^{-4}$.`,
      ],
      pitfalls: [r`Usar o termo $x^2$ (que é zero para o seno).`],
      takeaway: r`**Série alternada: erro $\le$ próximo termo.**`,
    },
    "3.2": {
      check: r`Mostre, por séries, que $e^{i\theta}`,
      steps: [
        r`**Substitua $x=i\theta$ em $e^x$:** $\sum\frac{(i\theta)^n}{n!}$.`,
        r`**Potências de $i$:** $1,i,-1,-i,\dots$ Os termos pares são reais: $1-\frac{\theta^2}2+\frac{\theta^4}{24}-\dots=\cos\theta$.`,
        r`**Os ímpares têm $i$:** $i\left(\theta-\frac{\theta^3}6+\dots\right)=i\sen\theta$.`,
      ],
      pitfalls: [r`Errar o ciclo das potências de $i$.`],
      takeaway: r`**Fórmula de Euler:** $e^{i\theta}=\cos\theta+i\sen\theta$. Base de EDOs com raízes complexas.`,
    },
    "3.3": {
      check: r`Estime $\sqrt[3]{1{,}1}` ,
      steps: [
        r`**Binomial com $k=\frac13$, $x=0{,}1$:** $1+\frac x3+\frac{\frac13(-\frac23)}2x^2=1+\frac x3-\frac{x^2}9$.`,
        r`**Conta:** $1+0{,}0333-0{,}0011\approx1{,}0322$.`,
      ],
      pitfalls: [r`Errar o coeficiente $\frac{k(k-1)}2=-\frac19$.`],
      takeaway: r`**Raízes perto de $1$:** binomial com poucos termos.`,
    },
    "3.4": {
      check: r`Calcule $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}`,
      steps: [
        r`**Expanda:** $e^x-1-x=\frac{x^2}2+\frac{x^3}6+\dots$`,
        r`**Divida por $x^2$:** $\to\frac12$.`,
      ],
      pitfalls: [r`Parar em $e^x\approx1+x$ (zera o numerador).`],
      takeaway: r`**Taylor substitui várias aplicações de L'Hôpital.**`,
    },
  },

  "solucoes-de-edos-por-series": {
    "0.0": {
      check: r`Resolva $y'=y$ por séries.`,
      steps: [
        r`**Suponha $y=\sum a_nx^n$:** então $y'=\sum(n+1)a_{n+1}x^n$.`,
        r`**Iguale coeficientes de $x^n$:** $(n+1)a_{n+1}=a_n$.`,
        r`**Resolva a recorrência:** $a_n=\frac{a_0}{n!}$. A série é $a_0\sum\frac{x^n}{n!}=a_0e^x$.`,
      ],
      pitfalls: [r`Não reindexar $y'$ antes de comparar.`],
      takeaway: r`**Método das séries:** substitua, alinhe as potências, iguale coeficientes, resolva a recorrência.`,
    },
    "0.1": {
      check: r`Resolva $y'=2y$ por séries.`,
      steps: [
        r`**Recorrência:** $(n+1)a_{n+1}=2a_n$.`,
        r`**Desenrolando:** $a_n=\frac{2^na_0}{n!}$.`,
        r`**Reconheça:** $a_0\sum\frac{(2x)^n}{n!}=a_0e^{2x}$.`,
      ],
      pitfalls: [r`Esquecer o $2^n$ acumulado.`],
      takeaway: r`**Reconheça séries conhecidas no fim para dar a resposta fechada.**`,
    },
    "0.2": {
      check: r`Escreva $y'$ e $y''$ para $y=\sum a_nx^n`,
      steps: [
        r`**Derive termo a termo:** $y'=\sum na_nx^{n-1}$. O termo $n=0$ é constante e some: começa em $n=1$.`,
        r`**De novo:** $y''=\sum n(n-1)a_nx^{n-2}$, a partir de $n=2$.`,
      ],
      pitfalls: [r`Manter os índices em $n=0$ (os termos são nulos, mas confunde a reindexação).`],
      takeaway: r`**Cada derivada "come" um termo do começo.**`,
    },
    "0.3": {
      check: r`Reindexe $\sum_{n\ge2}n(n-1)a_nx^{n-2}`,
      steps: [
        r`**Quero $x^n$:** troque $n\to n+2$. Então $x^{n-2}\to x^n$, $n(n-1)a_n\to(n+2)(n+1)a_{n+2}$.`,
        r`**Índice:** $n\ge2$ vira $n+2\ge2$, ou seja, $n\ge0$.`,
      ],
      pitfalls: [r`Trocar só o expoente e esquecer os coeficientes.`],
      takeaway: r`**Reindexar:** troque $n$ em **tudo** (coeficientes, potência e limite inferior).`,
    },
    "0.4": {
      check: r`Recorrência de $y''+y=0`,
      steps: [
        r`**Substitua:** $\sum(n+2)(n+1)a_{n+2}x^n+\sum a_nx^n=0$.`,
        r`**Coeficiente de $x^n$:** $(n+2)(n+1)a_{n+2}+a_n=0$.`,
        r`**Recorrência:** $a_{n+2}=-\frac{a_n}{(n+2)(n+1)}$.`,
      ],
      pitfalls: [r`Esquecer o sinal de menos.`],
      takeaway: r`**Recorrência de dois em dois:** pares dependem de $a_0$; ímpares, de $a_1$.`,
    },
    "1.0": {
      check: r`$y''+y=0$ com $y(0)=1$, $y'(0)=0$.`,
      steps: [
        r`**Condições iniciais dão os primeiros coeficientes:** $a_0=y(0)=1$, $a_1=y'(0)=0$.`,
        r`**Ímpares:** todos zero (dependem de $a_1$).`,
        r`**Pares:** $a_2=-\frac12$, $a_4=\frac1{24}$, ... A série é $1-\frac{x^2}2+\frac{x^4}{24}-\dots=\cos x$.`,
      ],
      pitfalls: [r`Esquecer que $a_1=y'(0)$.`],
      takeaway: r`**$a_0=y(0)$ e $a_1=y'(0)$.**`,
    },
    "1.1": {
      check: r`Resolva $y''-y=0$ por séries.`,
      steps: [
        r`**Recorrência:** $a_{n+2}=\frac{a_n}{(n+2)(n+1)}$ (sem sinal alternado).`,
        r`**Pares:** $a_0\left(1+\frac{x^2}2+\frac{x^4}{24}+\dots\right)=a_0\cosh x$.`,
        r`**Ímpares:** $a_1\left(x+\frac{x^3}6+\dots\right)=a_1\operatorname{senh}x$.`,
      ],
      pitfalls: [r`Esperar $e^x$ e $e^{-x}$: é a mesma família, escrita com $\cosh$ e $\operatorname{senh}$.`],
      takeaway: r`**$\cosh$ e $\operatorname{senh}$ são as "versões sem sinal" de $\cos$ e $\sen$.**`,
    },
    "1.2": {
      check: r`Resolva $y'=xy$ por séries.`,
      steps: [
        r`**$xy=\sum a_{n-1}x^n$.** Coeficiente de $x^0$: $a_1=0$. De $x^n$: $(n+1)a_{n+1}=a_{n-1}$.`,
        r`**Ímpares:** todos zero (partem de $a_1=0$).`,
        r`**Pares:** $a_2=\frac{a_0}2$, $a_4=\frac{a_0}8$, ..., $a_{2k}=\frac{a_0}{2^kk!}$.`,
        r`**Reconheça:** $a_0\sum\frac{(x^2/2)^k}{k!}=a_0e^{x^2/2}$.`,
      ],
      pitfalls: [r`Esquecer o termo de $x^0$, que dá $a_1=0$.`],
      takeaway: r`**Multiplicar por $x$ desloca o índice:** trate o primeiro coeficiente à parte.`,
    },
    "1.3": {
      check: r`Recorrência da equação de Airy`,
      steps: [
        r`**$y''=\sum(n+2)(n+1)a_{n+2}x^n$ e $xy=\sum_{n\ge1}a_{n-1}x^n$.**`,
        r`**$x^0$:** só há termo à esquerda: $2a_2=0$.`,
        r`**$x^n$ ($n\ge1$):** $(n+2)(n+1)a_{n+2}=a_{n-1}$. Os coeficientes andam de três em três.`,
      ],
      pitfalls: [r`Esquecer o caso $n=0$.`],
      takeaway: r`**Coeficiente $x^k$ na EDO ⟹ recorrência que pula $k+2$ índices.**`,
    },
    "1.4": {
      check: r`$x=0$ é ponto ordinário de $y''+xy'+y=0`,
      steps: [
        r`**Forma padrão $y''+P(x)y'+Q(x)y=0$:** $P=x$, $Q=1$.`,
        r`**Ponto ordinário:** $P$ e $Q$ analíticas lá. Polinômios são analíticos em todo lugar.`,
        r`**Sim** (todos os pontos são ordinários).`,
      ],
      pitfalls: [r`Não dividir pelo coeficiente de $y''$ antes de olhar $P$ e $Q$.`],
      takeaway: r`**Ordinário:** coeficientes (após normalizar $y''$) analíticos. Aí $y=\sum a_nx^n$ funciona.`,
    },
    "2.0": {
      check: r`$y''+xy'+y=0$, $y(0)=1$, $y'(0)=0$.`,
      steps: [
        r`**$xy'=\sum na_nx^n$.** Recorrência: $(n+2)(n+1)a_{n+2}+(n+1)a_n=0\Rightarrow a_{n+2}=-\frac{a_n}{n+2}$.`,
        r`**$a_1=0$:** ímpares nulos.`,
        r`**Pares:** $a_2=-\frac12$, $a_4=\frac18$, $a_6=-\frac1{48}$: $a_{2k}=\frac{(-1)^k}{2^kk!}$.`,
        r`**Reconheça:** $\sum\frac{(-x^2/2)^k}{k!}=e^{-x^2/2}$.`,
      ],
      pitfalls: [r`Não cancelar o fator $(n+1)$ comum.`],
      takeaway: r`**Simplifique a recorrência antes de calcular termos.**`,
    },
    "2.1": {
      check: r`Airy com $y(0)=1$, $y'(0)=0`,
      steps: [
        r`**$a_0=1$, $a_1=0$, $a_2=0$.** Recorrência $a_{n+2}=\frac{a_{n-1}}{(n+2)(n+1)}$.`,
        r`**Só os múltiplos de $3$ sobrevivem:** $a_3=\frac{a_0}6$, $a_6=\frac{a_3}{30}=\frac1{180}$.`,
        r`**Série:** $1+\frac{x^3}6+\frac{x^6}{180}+\dots$`,
      ],
      pitfalls: [r`Calcular $a_4$ a partir de $a_2$ (a recorrência pula de três em três).`],
      takeaway: r`**Airy:** três "trilhas" de coeficientes, iniciadas por $a_0$, $a_1$ e $a_2=0$.`,
    },
    "2.2": {
      check: r`$y'-y=x$, $y(0)=0$, por séries.`,
      steps: [
        r`**Coeficientes:** $x^0$: $a_1-a_0=0$. $x^1$: $2a_2-a_1=1$. $x^n$ ($n\ge2$): $(n+1)a_{n+1}=a_n$.`,
        r`**Com $a_0=0$:** $a_1=0$, $a_2=\frac12$, $a_3=\frac16$, $a_4=\frac1{24}$...`,
        r`**Reconheça:** $\frac{x^2}2+\frac{x^3}6+\dots=e^x-1-x$.`,
      ],
      pitfalls: [r`Esquecer o termo forçante no coeficiente de $x^1$.`],
      takeaway: r`**EDO não homogênea por séries:** o lado direito entra só nos coeficientes das potências que ele tem.`,
    },
    "2.3": {
      check: r`Verifique que $y=x$ resolve`,
      steps: [
        r`**$y'=1$, $y''=0$.**`,
        r`**Substitua:** $0-2x\cdot1+2x=0$ ✓.`,
      ],
      pitfalls: [r`Esquecer o coeficiente $(1-x^2)$ (aqui multiplica zero).`],
      takeaway: r`**Legendre com $n$ inteiro tem solução polinomial:** $P_1=x$.`,
    },
    "2.4": {
      check: r`Raio mínimo da série em torno de $0$`,
      steps: [
        r`**Teorema:** o raio é pelo menos a distância do centro à singularidade mais próxima dos coeficientes, **inclusive complexas**.`,
        r`**$\frac1{1+x^2}$ é singular em $x=\pm i$**, a distância $1$ de $0$.`,
        r`**$R\ge1$.**`,
      ],
      pitfalls: [r`Dizer $R=\infty$ porque não há singularidade real.`],
      takeaway: r`**Singularidades complexas também limitam o raio.**`,
    },
    "3.0": {
      check: r`$y''-2xy'+4y=0$, $y(0)=1$, $y'(0)=0$.`,
      steps: [
        r`**Recorrência:** $(n+2)(n+1)a_{n+2}-2na_n+4a_n=0\Rightarrow a_{n+2}=\frac{(2n-4)a_n}{(n+2)(n+1)}$.`,
        r`**Pares:** $a_2=\frac{-4}{2}=-2$; $a_4=\frac{0\cdot a_2}{12}=0$. A partir daí, tudo zero!`,
        r`**Ímpares nulos ($a_1=0$).** Solução: $1-2x^2$.`,
      ],
      pitfalls: [r`Continuar calculando sem perceber que o fator $(2n-4)$ zerou em $n=2$.`],
      takeaway: r`**Quando a recorrência tem um fator que zera, a série vira polinômio** (Hermite, Legendre...).`,
    },
    "3.1": {
      check: r`$y''+y=0$ com $y(0)=0$, $y'(0)=1$.`,
      steps: [
        r`**$a_0=0$, $a_1=1$:** pares nulos.`,
        r`**Ímpares:** $a_3=-\frac16$, $a_5=\frac1{120}$... A série é $x-\frac{x^3}6+\dots=\sen x$.`,
      ],
      pitfalls: [r`Trocar $a_0$ e $a_1$.`],
      takeaway: r`**$y''+y=0$:** $a_0$ gera o cosseno, $a_1$ gera o seno.`,
    },
    "3.2": {
      check: r`$y'=1+y^2$, $y(0)=0$`,
      steps: [
        r`**Não linear: compare potência a potência.** $y(0)=0$ e a simetria sugerem só ímpares: $y=a_1x+a_3x^3+a_5x^5$.`,
        r`**$x^0$:** $a_1=1$. **$x^2$:** $3a_3=a_1^2=1$, $a_3=\frac13$.`,
        r`**$x^4$:** $5a_5=2a_1a_3=\frac23$, $a_5=\frac2{15}$.`,
        r`**Série:** $x+\frac{x^3}3+\frac{2x^5}{15}$, que é a de $\tg x$ (de fato, $\tg'=1+\tg^2$).`,
      ],
      pitfalls: [r`Errar a expansão de $y^2$ (o coeficiente de $x^4$ é $2a_1a_3$).`],
      takeaway: r`**Não linear por séries:** só dá para achar os primeiros termos, um grau de cada vez.`,
    },
    "3.3": {
      check: r`Recorrência de $y''+x^2y=0`,
      steps: [
        r`**$x^2y=\sum_{n\ge2}a_{n-2}x^n$.**`,
        r`**$x^0$ e $x^1$:** só o $y''$: $a_2=a_3=0$.`,
        r`**$x^n$ ($n\ge2$):** $(n+2)(n+1)a_{n+2}+a_{n-2}=0$.`,
      ],
      pitfalls: [r`Esquecer os dois primeiros coeficientes especiais.`],
      takeaway: r`**$x^ky$ desloca $k$ índices:** os primeiros $k$ coeficientes saem à parte.`,
    },
    "3.4": {
      check: r`Por que $y=\sum a_nx^n$ falha em $x^2y''+y=0`,
      steps: [
        r`**Normalize:** $y''+\frac1{x^2}y=0$. $Q=\frac1{x^2}$ explode em $0$: **ponto singular**.`,
        r`**Substituindo a série:** coeficiente de $x^n$ dá $n(n-1)a_n+a_n=0$, ou seja, $(n^2-n+1)a_n=0$. Como $n^2-n+1\ne0$, todo $a_n=0$.`,
        r`**Só a solução nula aparece:** é preciso o método de Frobenius ($y=x^r\sum a_nx^n$).`,
      ],
      pitfalls: [r`Achar que "deu tudo zero" significa erro de conta.`],
      takeaway: r`**Ponto singular ⟹ a série de potências comum pode falhar; use Frobenius.**`,
    },
  },

  "edo-de-segunda-ordem-homogenea": {
    "0.0": {
      check: r`Resolva $y''-5y'+6y=0`,
      steps: [
        r`**Tente $y=e^{rx}$:** dá a equação característica $r^2-5r+6=0$.`,
        r`**Raízes:** $2$ e $3$ (reais distintas).`,
        r`**Solução:** $c_1e^{2x}+c_2e^{3x}$.`,
      ],
      pitfalls: [r`Errar os sinais das raízes.`],
      takeaway: r`**$ay''+by'+cy=0$:** resolva $ar^2+br+c=0$. Reais distintas → $c_1e^{r_1x}+c_2e^{r_2x}$.`,
    },
    "0.1": {
      check: r`Resolva $y''-4y=0`,
      steps: [
        r`**$r^2=4$:** $r=\pm2$.`,
        r`**Solução:** $c_1e^{2x}+c_2e^{-2x}$ (ou $c_1\cosh2x+c_2\operatorname{senh}2x$).`,
      ],
      pitfalls: [r`Confundir com $y''+4y=0$ (que oscila).`],
      takeaway: r`**$y''-k^2y=0$:** exponenciais; **$y''+k^2y=0$:** senos e cossenos.`,
    },
    "0.2": {
      check: r`Resolva $y''+9y=0`,
      steps: [
        r`**$r^2=-9$:** $r=\pm3i$, $\alpha=0$, $\beta=3$.`,
        r`**Solução:** $c_1\cos3x+c_2\sen3x$.`,
      ],
      pitfalls: [r`Escrever $\cos9x$.`],
      takeaway: r`**$y''+\omega^2y=0$:** frequência $\omega$ (raiz do coeficiente).`,
    },
    "0.3": {
      check: r`Resolva $y''-2y'+y=0`,
      steps: [
        r`**$(r-1)^2=0$:** raiz dupla $1$.`,
        r`**Duas soluções independentes:** $e^x$ e $xe^x$. Solução: $(c_1+c_2x)e^x$.`,
      ],
      pitfalls: [r`Escrever $c_1e^x+c_2e^x$ (é uma só função).`],
      takeaway: r`**Raiz dupla:** multiplique a segunda por $x$.`,
    },
    "0.4": {
      check: r`Resolva $y''+4y'=0`,
      steps: [
        r`**$r^2+4r=r(r+4)=0$:** $r=0$ e $r=-4$.`,
        r`**$e^{0x}=1$:** solução $c_1+c_2e^{-4x}$.`,
      ],
      pitfalls: [r`Esquecer a raiz $r=0$.`],
      takeaway: r`**Raiz zero dá a solução constante.**`,
    },
    "1.0": {
      check: r`Resolva $y''+2y'+5y=0`,
      steps: [
        r`**$r=\frac{-2\pm\sqrt{4-20}}2=-1\pm2i$.**`,
        r`**$\alpha=-1$, $\beta=2$:** $e^{-x}(c_1\cos2x+c_2\sen2x)$.`,
      ],
      pitfalls: [r`Usar $\beta=4$ (esquecer de dividir $\sqrt{-16}$ por $2$).`],
      takeaway: r`**Complexas $\alpha\pm\beta i$:** $e^{\alpha x}(c_1\cos\beta x+c_2\sen\beta x)$. Aqui, oscilação amortecida.`,
    },
    "1.1": {
      check: r`$y''-y=0$, $y(0)=2$, $y'(0)=0$.`,
      steps: [
        r`**Geral:** $c_1e^x+c_2e^{-x}$; $y'=c_1e^x-c_2e^{-x}$.`,
        r`**Condições:** $c_1+c_2=2$ e $c_1-c_2=0$. Então $c_1=c_2=1$.`,
        r`**Solução:** $e^x+e^{-x}=2\cosh x$.`,
      ],
      pitfalls: [r`Errar o sinal na derivada de $e^{-x}$.`],
      takeaway: r`**PVI:** geral → derive → aplique as condições → sistema linear.`,
    },
    "1.2": {
      check: r`$y''+y=0$, $y(0)=1$, $y'(0)=2$.`,
      steps: [
        r`**Geral:** $c_1\cos x+c_2\sen x$. $y(0)=c_1=1$.`,
        r`**$y'=-c_1\sen x+c_2\cos x$:** $y'(0)=c_2=2$.`,
        r`**Solução:** $\cos x+2\sen x$.`,
      ],
      pitfalls: [r`Trocar quem é $c_1$ e $c_2$.`],
      takeaway: r`**Com $\cos$ e $\sen$:** $c_1=y(0)$ e $c_2=\frac{y'(0)}\beta$.`,
    },
    "1.3": {
      check: r`$y''+6y'+9y=0$, $y(0)=1$, $y'(0)=0$.`,
      steps: [
        r`**$(r+3)^2=0$:** $y=(c_1+c_2x)e^{-3x}$. $y(0)=c_1=1$.`,
        r`**$y'=(c_2-3c_1-3c_2x)e^{-3x}$:** $y'(0)=c_2-3=0$, $c_2=3$.`,
        r`**Solução:** $(1+3x)e^{-3x}$.`,
      ],
      pitfalls: [r`Esquecer a regra do produto ao derivar $(c_1+c_2x)e^{-3x}$.`],
      takeaway: r`**Raiz dupla $r$:** $y'(0)=c_2+rc_1$.`,
    },
    "1.4": {
      check: r`Wronskiano de $e^{2x}$ e $e^{3x}`,
      steps: [
        r`**$W=y_1y_2'-y_2y_1'=e^{2x}\cdot3e^{3x}-e^{3x}\cdot2e^{2x}=e^{5x}$.**`,
        r`**$W\ne0$:** soluções linearmente independentes, formam base.`,
      ],
      pitfalls: [r`Inverter a ordem e achar $-e^{5x}$ (o sinal não importa para a independência).`],
      takeaway: r`**$W\ne0$ ⟹ independentes.**`,
    },
    "2.0": {
      check: r`Ache a EDO com soluções $e^x$ e $e^{-2x}`,
      steps: [
        r`**As raízes da característica são $1$ e $-2$:** $(r-1)(r+2)=r^2+r-2$.`,
        r`**EDO:** $y''+y'-2y=0$.`,
      ],
      pitfalls: [r`Errar o sinal das raízes no fator.`],
      takeaway: r`**Caminho inverso:** soluções → raízes → polinômio característico → EDO.`,
    },
    "2.1": {
      check: r`$y''-4y'+13y=0$, $y(0)=0$, $y'(0)=3$.`,
      steps: [
        r`**$r=2\pm3i$:** $y=e^{2x}(c_1\cos3x+c_2\sen3x)$.`,
        r`**$y(0)=c_1=0$.** Fica $c_2e^{2x}\sen3x$.`,
        r`**$y'(0)$:** derivada de $e^{2x}\sen3x$ em $0$ é $3$. Então $3c_2=3$, $c_2=1$.`,
      ],
      pitfalls: [r`Derivar só o seno e esquecer a exponencial (aqui o termo extra se anula em $0$).`],
      takeaway: r`**Aplique $y(0)$ primeiro: simplifica a derivada.**`,
    },
    "2.2": {
      check: r`Resolva $4y''+4y'+y=0`,
      steps: [
        r`**$4r^2+4r+1=(2r+1)^2$:** raiz dupla $-\frac12$.`,
        r`**Solução:** $(c_1+c_2x)e^{-x/2}$.`,
      ],
      pitfalls: [r`Esquecer que o coeficiente de $y''$ não é $1$ ao usar Bhaskara.`],
      takeaway: r`**$\Delta=0$ ⟹ raiz dupla.**`,
    },
    "2.3": {
      check: r`Resolva $y'''-y'=0`,
      steps: [
        r`**Ordem 3, característica cúbica:** $r^3-r=r(r-1)(r+1)$.`,
        r`**Raízes $0,1,-1$:** $c_1+c_2e^x+c_3e^{-x}$.`,
      ],
      pitfalls: [r`Esquecer a terceira constante.`],
      takeaway: r`**Ordem $n$ ⟹ $n$ constantes.** O método vale para qualquer ordem.`,
    },
    "2.4": {
      check: r`Resolva $x^2y''-2y=0` ,
      steps: [
        r`**Equação de Euler** (coeficientes $x^2$, $x$, $1$): tente $y=x^m$.`,
        r`**Substitua:** $m(m-1)x^m-2x^m=0\Rightarrow m^2-m-2=0$, $m=2$ ou $m=-1$.`,
        r`**Solução:** $c_1x^2+\frac{c_2}x$.`,
      ],
      pitfalls: [r`Tentar $e^{rx}$ (não funciona com coeficientes variáveis).`],
      takeaway: r`**Euler-Cauchy:** $y=x^m$, com $m(m-1)+bm+c=0$.`,
    },
    "3.0": {
      check: r`Qual o período das soluções de $y''+4y=0`,
      steps: [
        r`**Soluções:** $\cos2x$ e $\sen2x$, frequência $\omega=2$.`,
        r`**Período:** $\frac{2\pi}\omega=\pi$.`,
      ],
      pitfalls: [r`Usar $\omega=4$.`],
      takeaway: r`**$y''+\omega^2y=0$:** período $\frac{2\pi}\omega$.`,
    },
    "3.1": {
      check: r`Para quais $k$ o problema $y''+ky=0`,
      steps: [
        r`**$k<0$:** exponenciais; $k=0$: reta. Com $y(0)=y(\pi)=0$, ambas forçam $y=0$.`,
        r`**$k>0$:** $y=c_1\cos\sqrt kx+c_2\sen\sqrt kx$. $y(0)=0$ dá $c_1=0$.`,
        r`**$y(\pi)=c_2\sen(\sqrt k\pi)=0$** com $c_2\ne0$ exige $\sqrt k=n$ inteiro: $k=n^2$.`,
      ],
      pitfalls: [r`Esquecer de analisar $k\le0$.`],
      takeaway: r`**Autovalores:** só valores especiais de $k$ permitem solução não nula com condições de contorno.`,
    },
    "3.2": {
      check: r`Como se comportam as soluções de $y''+2y'+2y=0`,
      steps: [
        r`**$r=-1\pm i$:** $y=e^{-x}(c_1\cos x+c_2\sen x)$.`,
        r`**$e^{-x}\to0$ e o resto é limitado:** oscilam com amplitude decaindo a $0$.`,
      ],
      pitfalls: [r`Dizer que oscilam "para sempre" sem considerar o fator $e^{-x}$.`],
      takeaway: r`**Parte real $\alpha<0$:** solução amortecida (vai a zero).`,
    },
    "3.3": {
      check: r`$x^2y''-xy'+y=0$ tem $y_1=x`,
      steps: [
        r`**Euler:** $m(m-1)-m+1=m^2-2m+1=(m-1)^2$. Raiz dupla $m=1$.`,
        r`**Raiz dupla em Euler:** a segunda solução é $x^m\ln x=x\ln x$.`,
        r`**Geral:** $c_1x+c_2x\ln x$.`,
      ],
      pitfalls: [r`Usar $x\cdot x$ como segunda solução (padrão das constantes, não de Euler).`],
      takeaway: r`**Euler com raiz dupla:** multiplique por $\ln x$ (não por $x$).`,
    },
    "3.4": {
      check: r`Resolva $y''''-y=0`,
      steps: [
        r`**$r^4=1$:** $(r^2-1)(r^2+1)=0$, raízes $\pm1$ e $\pm i$.`,
        r`**Cada par dá sua parte:** $c_1e^x+c_2e^{-x}+c_3\cos x+c_4\sen x$.`,
      ],
      pitfalls: [r`Achar só as raízes reais.`],
      takeaway: r`**Fatore o polinômio característico e junte as contribuições de cada raiz.**`,
    },
  },
};
