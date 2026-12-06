import type { LessonNotes } from "./types";

/** Cálculo 4 (UFRJ), EDOs com Laplace, Fourier, contorno e EDPs: explicações de todos os níveis. */
const r = String.raw;

export const calculo4FourierEdpNotes: LessonNotes = {
  "edo-com-transformada-de-laplace": {
    "0.0": {
      check: r`$y'-2y=0$, $y(0)=3$.`,
      steps: [
        r`**Transforme a EDO:** $\mathcal L\{y'\}=sY-y(0)=sY-3$. Fica $sY-3-2Y=0$.`,
        r`**Isole $Y$:** $Y=\frac3{s-2}$.`,
        r`**Inverta:** $y=3e^{2t}$.`,
      ],
      pitfalls: [r`Esquecer o $-y(0)$ na transformada da derivada.`],
      takeaway: r`**Roteiro de Laplace:** transforme (com condições iniciais), isole $Y$, inverta.`,
    },
    "0.1": {
      check: r`$y'+y=1$, $y(0)=0$.`,
      steps: [
        r`**Transforme:** $sY+Y=\frac1s$, $Y=\frac1{s(s+1)}$.`,
        r`**Frações parciais:** $\frac1s-\frac1{s+1}$. Inversa: $1-e^{-t}$.`,
      ],
      pitfalls: [r`Esquecer de transformar o lado direito ($1\to\frac1s$).`],
      takeaway: r`**O forçamento entra como uma transformada a mais no lado direito.**`,
    },
    "0.2": {
      check: r`$y''+y=0$, $y(0)=0$, $y'(0)=1$.`,
      steps: [
        r`**$\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)=s^2Y-1$.** Fica $(s^2+1)Y=1$.`,
        r`**$Y=\frac1{s^2+1}$:** $y=\sen t$.`,
      ],
      pitfalls: [r`Errar quem multiplica $s$: é $y(0)$, não $y'(0)$.`],
      takeaway: r`**$\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.**`,
    },
    "0.3": {
      check: r`$y''-y=0$, $y(0)=1$, $y'(0)=0$.`,
      steps: [
        r`**Transforme:** $s^2Y-s-Y=0$, $Y=\frac s{s^2-1}$.`,
        r`**Tabela:** $\frac s{s^2-a^2}\to\cosh at$. Então $y=\cosh t$.`,
      ],
      pitfalls: [r`Confundir com $\cos t$ ($s^2+1$).`],
      takeaway: r`**$s^2-a^2$ embaixo → hiperbólicas.**`,
    },
    "0.4": {
      check: r`$y'=e^t$, $y(0)=0$.`,
      steps: [
        r`**Transforme:** $sY=\frac1{s-1}$, $Y=\frac1{s(s-1)}=\frac1{s-1}-\frac1s$.`,
        r`**Inversa:** $e^t-1$. (Conferência: integrar $e^t$ com $y(0)=0$.)`,
      ],
      pitfalls: [r`Errar o sinal nas frações parciais.`],
      takeaway: r`**Laplace também resolve EDOs triviais:** bom para treinar o roteiro.`,
    },
    "1.0": {
      check: r`$y''+4y=0$, $y(0)=1$, $y'(0)=2$.`,
      steps: [
        r`**Transforme:** $s^2Y-s-2+4Y=0$, $Y=\frac{s+2}{s^2+4}$.`,
        r`**Separe:** $\frac s{s^2+4}+\frac2{s^2+4}\to\cos2t+\sen2t$.`,
      ],
      pitfalls: [r`Esquecer de ajustar a constante do seno (aqui já é $2$).`],
      takeaway: r`**As condições iniciais aparecem no numerador de $Y$.**`,
    },
    "1.1": {
      check: r`$y''-3y'+2y=0$, $y(0)=0$, $y'(0)=1$.`,
      steps: [
        r`**Transforme:** $s^2Y-1-3sY+2Y=0$, $Y=\frac1{(s-1)(s-2)}$.`,
        r`**Frações parciais:** $\frac1{s-2}-\frac1{s-1}$. $y=e^{2t}-e^t$.`,
      ],
      pitfalls: [r`Esquecer os termos de condição inicial em $\mathcal L\{y'\}$ (aqui $y(0)=0$).`],
      takeaway: r`**O denominador de $Y$ é o polinômio característico.**`,
    },
    "1.2": {
      check: r`$y'+2y=e^{-t}$, $y(0)=0$.`,
      steps: [
        r`**Transforme:** $(s+2)Y=\frac1{s+1}$, $Y=\frac1{(s+1)(s+2)}$.`,
        r`**Frações parciais:** $\frac1{s+1}-\frac1{s+2}\to e^{-t}-e^{-2t}$.`,
      ],
      pitfalls: [r`Esquecer de transformar o forçamento.`],
      takeaway: r`**Laplace dá homogênea + particular de uma vez.**`,
    },
    "1.3": {
      check: r`$y''+2y'+y=0$, $y(0)=1$, $y'(0)=0$.`,
      steps: [
        r`**Transforme:** $s^2Y-s+2(sY-1)+Y=0$, então $(s+1)^2Y=s+2$.`,
        r`**Escreva $s+2=(s+1)+1$:** $Y=\frac1{s+1}+\frac1{(s+1)^2}$.`,
        r`**Inversa:** $e^{-t}+te^{-t}=(1+t)e^{-t}$.`,
      ],
      pitfalls: [r`Esquecer o $-2y(0)$ vindo de $2\mathcal L\{y'\}$.`],
      takeaway: r`**Polo duplo:** ajuste o numerador ao deslocamento para separar.`,
    },
    "1.4": {
      check: r`$y''=6t$, $y(0)=y'(0)=0$.`,
      steps: [
        r`**Transforme:** $s^2Y=\frac6{s^2}$, $Y=\frac6{s^4}$.`,
        r`**$\frac{3!}{s^4}\to t^3$.**`,
      ],
      pitfalls: [r`Esquecer que $\mathcal L\{t\}=\frac1{s^2}$.`],
      takeaway: r`**Laplace de polinômios é imediato pela tabela.**`,
    },
    "2.0": {
      check: r`$y''+y=t$, $y(0)=y'(0)=0$.`,
      steps: [
        r`**Transforme:** $(s^2+1)Y=\frac1{s^2}$, $Y=\frac1{s^2(s^2+1)}$.`,
        r`**Frações parciais:** $\frac1{s^2}-\frac1{s^2+1}\to t-\sen t$.`,
      ],
      pitfalls: [r`Errar o sinal da decomposição.`],
      takeaway: r`**$\frac1{s^2(s^2+1)}=\frac1{s^2}-\frac1{s^2+1}$:** decomposição clássica.`,
    },
    "2.1": {
      check: r`$y''+4y=u(t-1)`,
      steps: [
        r`**Transforme:** $(s^2+4)Y=\frac{e^{-s}}s$, $Y=e^{-s}\cdot\frac1{s(s^2+4)}$.`,
        r`**Sem o $e^{-s}$:** $\frac{1-\cos2t}4$.`,
        r`**Atrase:** $\frac{1-\cos2(t-1)}4u(t-1)$.`,
      ],
      pitfalls: [r`Esquecer de deslocar dentro do cosseno.`],
      takeaway: r`**Forçamento que liga em $t=a$:** solução zero antes, deslocada depois.`,
    },
    "2.2": {
      check: r`$y'+y=\sen t$, $y(0)=0$.`,
      steps: [
        r`**Transforme:** $Y=\frac1{(s+1)(s^2+1)}$.`,
        r`**Frações parciais:** $\frac A{s+1}+\frac{Bs+C}{s^2+1}$. Em $s=-1$: $A=\frac12$. Comparando: $B=-\frac12$, $C=\frac12$.`,
        r`**Inversa:** $\frac12e^{-t}-\frac12\cos t+\frac12\sen t$.`,
      ],
      pitfalls: [r`Numerador constante para o fator quadrático.`],
      takeaway: r`**Transiente ($e^{-t}$) + regime permanente (seno e cosseno).**`,
    },
    "2.3": {
      check: r`Sistema $x'=y$, $y'=-x$`,
      steps: [
        r`**Transforme as duas:** $sX-1=Y$ e $sY=-X$.`,
        r`**Resolva o sistema algébrico:** $Y=-\frac Xs$; então $sX-1=-\frac Xs$, $X=\frac s{s^2+1}$, $Y=-\frac1{s^2+1}$.`,
        r`**Inverta:** $x=\cos t$, $y=-\sen t$.`,
      ],
      pitfalls: [r`Esquecer a condição inicial de uma das equações.`],
      takeaway: r`**Sistema de EDOs vira sistema linear em $X,Y$.**`,
    },
    "2.4": {
      check: r`$y''-y=e^t$, $y(0)=y'(0)=0$.`,
      steps: [
        r`**$Y=\frac1{(s-1)(s^2-1)}=\frac1{(s-1)^2(s+1)}$.**`,
        r`**Frações parciais:** $-\frac1{4(s-1)}+\frac1{2(s-1)^2}+\frac1{4(s+1)}$.`,
        r`**Inversa:** $\frac{te^t}2-\frac{e^t-e^{-t}}4$. O $te^t$ é a ressonância ($e^t$ é solução da homogênea).`,
      ],
      pitfalls: [r`Esquecer que $s^2-1=(s-1)(s+1)$, gerando polo duplo.`],
      takeaway: r`**Polo duplo em $Y$ ⟹ termo $te^{at}$:** sinal de ressonância.`,
    },
    "3.0": {
      check: r`$y''+y=\sen t$, $y(0)=y'(0)=0$ (ressonância).`,
      steps: [
        r`**$Y=\frac1{(s^2+1)^2}$**, inversa conhecida: $\frac{\sen t-t\cos t}2$.`,
        r`**O termo $-\frac t2\cos t$ cresce sem limite:** ressonância.`,
      ],
      pitfalls: [r`Achar que a resposta é periódica.`],
      takeaway: r`**Forçamento na frequência natural:** amplitude cresce linearmente com $t$.`,
    },
    "3.1": {
      check: r`$y''+2y'+5y=0$, $y(0)=1$, $y'(0)=1$.`,
      steps: [
        r`**Transforme:** $s^2Y-s-1+2(sY-1)+5Y=0$, $Y=\frac{s+3}{s^2+2s+5}$.`,
        r`**Complete o quadrado:** $(s+1)^2+4$; numerador $(s+1)+2$.`,
        r`**Inversa:** $e^{-t}(\cos2t+\sen2t)$.`,
      ],
      pitfalls: [r`Esquecer o $-2y(0)$.`],
      takeaway: r`**Raízes complexas:** complete o quadrado e desloque.`,
    },
    "3.2": {
      check: r`Massa-mola $x''+x=\delta(t)`,
      steps: [
        r`**Transforme (repouso):** $(s^2+1)X=1$, $X=\frac1{s^2+1}$, $x=\sen t$.`,
        r`**Interpretação:** é a solução de $x''+x=0$ com $x(0)=0$, $x'(0)=1$. O impulso equivale a dar velocidade inicial.`,
      ],
      pitfalls: [r`Achar que a martelada desloca a posição instantaneamente.`],
      takeaway: r`**Impulso ⟺ salto na velocidade** (não na posição).`,
    },
    "3.3": {
      check: r`$y'+y=u(t-2)$, $y(0)=0$.`,
      steps: [
        r`**$Y=\frac{e^{-2s}}{s(s+1)}$.** Sem o deslocamento: $1-e^{-t}$.`,
        r`**Atrase de $2$:** $\left(1-e^{-(t-2)}\right)u(t-2)$.`,
      ],
      pitfalls: [r`Deslocar só a exponencial e esquecer o $u(t-2)$.`],
      takeaway: r`**Resposta ao degrau atrasado:** mesma forma, ligada no instante do degrau.`,
    },
    "3.4": {
      check: r`$y'''+y'=0$, $y(0)=0$, $y'(0)=1$`,
      steps: [
        r`**$\mathcal L\{y'''\}=s^3Y-s^2y(0)-sy'(0)-y''(0)=s^3Y-s$.**`,
        r`**$\mathcal L\{y'\}=sY$.** Fica $s^3Y-s+sY=0$, $Y=\frac{s}{s(s^2+1)}=\frac1{s^2+1}$.`,
        r`**$y=\sen t$.**`,
      ],
      pitfalls: [r`Errar a fórmula da terceira derivada.`],
      takeaway: r`**$\mathcal L\{y^{(n)}\}=s^nY-s^{n-1}y(0)-\dots-y^{(n-1)}(0)$.**`,
    },
  },

  "serie-de-fourier": {
    "0.0": {
      check: r`Qual o período de $\sen3x$?`,
      steps: [
        r`**$\sen(\omega x)$ repete quando $\omega x$ anda $2\pi$:** $T=\frac{2\pi}3$.`,
      ],
      pitfalls: [r`Responder $6\pi$.`],
      takeaway: r`**Período $=\frac{2\pi}\omega$.**`,
    },
    "0.1": {
      check: r`A série de $f(x)=x$ em $(-\pi,\pi)$ tem cossenos?`,
      steps: [
        r`**$x$ é ímpar.** Cosseno é par; ímpar $\times$ par é ímpar, e a integral de ímpar em intervalo simétrico é $0$.`,
        r`**$a_n=0$:** só senos.`,
      ],
      pitfalls: [r`Calcular as integrais sem usar a paridade.`],
      takeaway: r`**Ímpar → só senos. Par → só cossenos (e $a_0$).**`,
    },
    "0.2": {
      check: r`Série de Fourier de $f=1$ em $(-\pi,\pi)`,
      steps: [
        r`**$a_0=\frac1\pi\int_{-\pi}^\pi1\,dx=2$**, e o termo constante da série é $\frac{a_0}2=1$.`,
        r`**Os demais:** $\int\cos nx=\int\sen nx=0$ num período. A série é a própria constante.`,
      ],
      pitfalls: [r`Usar $a_0$ como o termo constante (é $\frac{a_0}2$).`],
      takeaway: r`**Termo constante da série $=\frac{a_0}2=$ média de $f$.**`,
    },
    "0.3": {
      check: r`Série de Fourier de $3\sen2x+\cos x`,
      steps: [
        r`**Já é uma combinação de senos e cossenos:** a série é ela mesma (unicidade).`,
        r`**Coeficientes:** $a_1=1$, $b_2=3$, demais $0$.`,
      ],
      pitfalls: [r`Calcular integrais à toa.`],
      takeaway: r`**Se $f$ já é trigonométrica, leia os coeficientes direto.**`,
    },
    "0.4": {
      check: r`$|x|$ em $(-\pi,\pi)$ terá série`,
      steps: [
        r`**$|x|$ é par:** só cossenos.`,
      ],
      pitfalls: [r`Achar que tem senos por causa do "bico" em $0$.`],
      takeaway: r`**Paridade decide quais coeficientes zeram.**`,
    },
    "1.0": {
      check: r`Série de $f(x)=x$ em $(-\pi,\pi)$.`,
      steps: [
        r`**Ímpar:** $b_n=\frac2\pi\int_0^\pi x\sen nx\,dx$.`,
        r`**Partes:** $\int_0^\pi x\sen nx=\left[-\frac{x\cos nx}n\right]_0^\pi+\frac1n\int\cos nx=-\frac{\pi(-1)^n}n$.`,
        r`**$b_n=\frac{2(-1)^{n+1}}n$.** Série: $2\sum\frac{(-1)^{n+1}}n\sen nx$.`,
      ],
      pitfalls: [r`Errar $\cos n\pi=(-1)^n$.`],
      takeaway: r`**$\cos n\pi=(-1)^n$ e $\sen n\pi=0$:** simplificações de toda série de Fourier.`,
    },
    "1.1": {
      check: r`Onda quadrada: $-1$ em $(-\pi,0)$`,
      steps: [
        r`**Ímpar:** $b_n=\frac2\pi\int_0^\pi\sen nx\,dx=\frac2\pi\cdot\frac{1-(-1)^n}n$.`,
        r`**$n$ par:** $0$. **$n$ ímpar:** $\frac4{n\pi}$.`,
        r`**Série:** $\frac4\pi\left(\sen x+\frac{\sen3x}3+\dots\right)$.`,
      ],
      pitfalls: [r`Esquecer que os pares zeram.`],
      takeaway: r`**Onda quadrada:** só harmônicos ímpares, decaindo como $\frac1n$.`,
    },
    "1.2": {
      check: r`Para quanto converge a série da onda quadrada em $x=0$?`,
      steps: [
        r`**Teorema de Dirichlet:** num salto, a série converge para a **média** dos limites laterais.`,
        r`**$\frac{-1+1}2=0$.** (Confere: todos os $\sen0=0$.)`,
      ],
      pitfalls: [r`Responder $1$ ou $-1$.`],
      takeaway: r`**Nos saltos, a série dá a média dos lados.**`,
    },
    "1.3": {
      check: r`Série de $|x|$ em $(-\pi,\pi)$.`,
      steps: [
        r`**Par:** $a_0=\frac2\pi\int_0^\pi x\,dx=\pi$.`,
        r`**$a_n=\frac2\pi\int_0^\pi x\cos nx\,dx=\frac2\pi\cdot\frac{(-1)^n-1}{n^2}$:** $-\frac4{\pi n^2}$ para ímpar, $0$ para par.`,
        r`**Série:** $\frac\pi2-\frac4\pi\sum_{\text{ímpar}}\frac{\cos nx}{n^2}$.`,
      ],
      pitfalls: [r`Esquecer o $\frac{a_0}2=\frac\pi2$.`],
      takeaway: r`**Função contínua ⟹ coeficientes decaem como $\frac1{n^2}$** (mais rápido que com saltos).`,
    },
    "1.4": {
      check: r`Série de $x^2$ em $(-\pi,\pi)`,
      steps: [
        r`**Par:** $a_0=\frac2\pi\int_0^\pi x^2=\frac{2\pi^2}3$.`,
        r`**$a_n$:** partes duas vezes dá $\frac{4(-1)^n}{n^2}$.`,
        r`**Série:** $\frac{\pi^2}3+4\sum\frac{(-1)^n}{n^2}\cos nx$.`,
      ],
      pitfalls: [r`Errar sinais nas duas integrações por partes.`],
      takeaway: r`**Partes repetidas:** use a "tabela" (derivando $x^2$, integrando $\cos nx$).`,
    },
    "2.0": {
      check: r`Use a série de $x^2$ em $x=\pi`,
      steps: [
        r`**Em $x=\pi$:** $\cos n\pi=(-1)^n$, então $(-1)^n(-1)^n=1$. A série dá $\frac{\pi^2}3+4\sum\frac1{n^2}$.`,
        r`**A função é contínua lá (periódica):** vale $\pi^2$.`,
        r`**$\pi^2=\frac{\pi^2}3+4\sum\frac1{n^2}\Rightarrow\sum\frac1{n^2}=\frac{\pi^2}6$.**`,
      ],
      pitfalls: [r`Avaliar num ponto de salto sem usar a média.`],
      takeaway: r`**Séries de Fourier em pontos especiais somam séries numéricas.**`,
    },
    "2.1": {
      check: r`Use a onda quadrada em $x=\frac\pi2`,
      steps: [
        r`**Em $\frac\pi2$:** $\sen\frac{n\pi}2$ vale $1,-1,1,\dots$ nos ímpares.`,
        r`**$1=\frac4\pi\left(1-\frac13+\frac15-\dots\right)$**, então a soma é $\frac\pi4$.`,
      ],
      pitfalls: [r`Esquecer que $f\left(\frac\pi2\right)=1$.`],
      takeaway: r`**Leibniz para $\pi$ também sai de Fourier.**`,
    },
    "2.2": {
      check: r`Série de $f(x)=x$ em $(-1,1)`,
      steps: [
        r`**Período $2L$ com $L=1$:** use $\sen\frac{n\pi x}L=\sen n\pi x$.`,
        r`**Ímpar:** $b_n=\frac2L\int_0^Lx\sen\frac{n\pi x}L=\frac{2(-1)^{n+1}}{n\pi}$.`,
      ],
      pitfalls: [r`Usar $\sen nx$ (período $2\pi$).`],
      takeaway: r`**Período $2L$:** troque $nx$ por $\frac{n\pi x}L$ e $\frac1\pi$ por $\frac1L$.`,
    },
    "2.3": {
      check: r`Série de senos (meio período) de $f=1$`,
      steps: [
        r`**Meio período:** estenda $f$ como ímpar em $(-\pi,0)$. Vira a onda quadrada.`,
        r`**Série:** $\frac4\pi\sum_{\text{ímpar}}\frac{\sen nx}n$.`,
      ],
      pitfalls: [r`Calcular a série completa em $(0,\pi)$.`],
      takeaway: r`**Série de senos ↔ extensão ímpar. Série de cossenos ↔ extensão par.**`,
    },
    "2.4": {
      check: r`O que é o fenômeno de Gibbs?`,
      steps: [
        r`**Perto de um salto, as somas parciais "passam do ponto".**`,
        r`**A ultrapassagem não diminui com mais termos:** fica em cerca de $9\%$ do salto, só fica mais estreita.`,
      ],
      pitfalls: [r`Achar que somar mais termos elimina o pico.`],
      takeaway: r`**Gibbs:** convergência pontual sim, mas não uniforme perto de saltos.`,
    },
    "3.0": {
      check: r`Parseval com $f=x` ,
      steps: [
        r`**Parseval:** $\frac1\pi\int_{-\pi}^\pi f^2=\frac{a_0^2}2+\sum(a_n^2+b_n^2)$.`,
        r`**Esquerda:** $\frac1\pi\cdot\frac{2\pi^3}3=\frac{2\pi^2}3$. **Direita:** $\sum\frac4{n^2}$.`,
        r`**$\sum\frac1{n^2}=\frac{\pi^2}6$** de novo.`,
      ],
      pitfalls: [r`Esquecer o $\frac1\pi$.`],
      takeaway: r`**Parseval:** energia no tempo = soma das energias dos harmônicos.`,
    },
    "3.1": {
      check: r`Série de cossenos (meio período) de $f=x`,
      steps: [
        r`**Extensão par de $x$ em $(-\pi,\pi)$ é $|x|$.**`,
        r`**Mesma série:** $\frac\pi2-\frac4\pi\sum_{\text{ímpar}}\frac{\cos nx}{n^2}$.`,
      ],
      pitfalls: [r`Achar que a série de cossenos de $x$ é a de senos.`],
      takeaway: r`**Reaproveite séries conhecidas reconhecendo a extensão.**`,
    },
    "3.2": {
      check: r`Forma complexa: fórmula de $c_n`,
      steps: [
        r`**$e^{inx}$ são ortogonais:** $\int_{-\pi}^\pi e^{inx}e^{-imx}dx=2\pi$ se $n=m$, $0$ caso contrário.`,
        r`**Multiplique $f=\sum c_ne^{inx}$ por $e^{-imx}$ e integre:** $c_m=\frac1{2\pi}\int f e^{-imx}dx$.`,
      ],
      pitfalls: [r`Usar $e^{+inx}$ na fórmula do coeficiente.`],
      takeaway: r`**Forma complexa:** mais compacta; $c_n=\frac{a_n-ib_n}2$.`,
    },
    "3.3": {
      check: r`Série de $|\sen x|`,
      steps: [
        r`**Par e de período $\pi$:** só cossenos pares $\cos2kx$.`,
        r`**$a_0=\frac2\pi\int_0^\pi\sen x=\frac4\pi$.** Com produto em soma, $a_{2k}=-\frac4{\pi(4k^2-1)}$.`,
        r`**Série:** $\frac2\pi-\frac4\pi\sum\frac{\cos2kx}{4k^2-1}$.`,
      ],
      pitfalls: [r`Esperar harmônicos ímpares.`],
      takeaway: r`**Período menor ⟹ só aparecem harmônicos múltiplos da nova frequência.**`,
    },
    "3.4": {
      check: r`Derive termo a termo a série de $x^2`,
      steps: [
        r`**$\frac d{dx}\cos nx=-n\sen nx$:** $4\sum\frac{(-1)^n}{n^2}(-n\sen nx)=4\sum\frac{(-1)^{n+1}}n\sen nx$.`,
        r`**É o dobro da série de $x$:** coerente com $(x^2)'=2x$.`,
      ],
      pitfalls: [r`Derivar termo a termo séries de funções com saltos (pode falhar).`],
      takeaway: r`**Derivar termo a termo funciona quando a extensão periódica é contínua** (como $x^2$).`,
    },
  },

  "problema-de-valor-de-contorno": {
    "0.0": {
      check: r`Autovalores de $y''+\lambda y=0$, $y(0)=y(\pi)=0`,
      steps: [
        r`**$\lambda=\mu^2>0$:** $y=c_1\cos\mu x+c_2\sen\mu x$. $y(0)=0$ dá $c_1=0$.`,
        r`**$y(\pi)=c_2\sen\mu\pi=0$** com $c_2\ne0$: $\mu=n$.`,
        r`**$\lambda_n=n^2$, $y_n=\sen nx$.** ($\lambda\le0$ só dá a nula.)`,
      ],
      pitfalls: [r`Incluir $n=0$ (dá $y=0$).`],
      takeaway: r`**Dirichlet em $[0,L]$:** $\lambda_n=\left(\frac{n\pi}L\right)^2$, $\sen\frac{n\pi x}L$.`,
    },
    "0.1": {
      check: r`O mesmo em $[0,L]`,
      steps: [
        r`**$\sen\mu L=0$:** $\mu=\frac{n\pi}L$.`,
        r`**$\lambda_n=\left(\frac{n\pi}L\right)^2$, $y_n=\sen\frac{n\pi x}L$.**`,
      ],
      pitfalls: [r`Esquecer o $\pi$.`],
      takeaway: r`**Cabem $\frac n2$ comprimentos de onda no intervalo.**`,
    },
    "0.2": {
      check: r`Com $\lambda=0$ e $y(0)=y(\pi)=0`,
      steps: [
        r`**$y''=0$:** $y=c_1+c_2x$.`,
        r`**$y(0)=c_1=0$; $y(\pi)=c_2\pi=0$:** só $y=0$. Não é autovalor.`,
      ],
      pitfalls: [r`Esquecer de testar $\lambda=0$ separadamente.`],
      takeaway: r`**Teste sempre os três casos: $\lambda<0$, $=0$, $>0$.**`,
    },
    "0.3": {
      check: r`$y''+4y=0$, $y(0)=0$, $y\left(\frac\pi2\right)=0`,
      steps: [
        r`**$y=c_1\cos2x+c_2\sen2x$; $y(0)=0$ dá $c_1=0$.**`,
        r`**$y\left(\frac\pi2\right)=c_2\sen\pi=0$:** vale para qualquer $c_2$. Infinitas soluções.`,
      ],
      pitfalls: [r`Achar que PVC sempre tem solução única (diferente de PVI).`],
      takeaway: r`**PVC pode ter nenhuma, uma ou infinitas soluções.**`,
    },
    "0.4": {
      check: r`$y''+y=0$, $y(0)=0$, $y(\pi)=1`,
      steps: [
        r`**$y=c\sen x$** (após $y(0)=0$).`,
        r`**$y(\pi)=0$ sempre:** impossível valer $1$. Sem solução.`,
      ],
      pitfalls: [r`Forçar uma constante que não existe.`],
      takeaway: r`**Quando $\lambda$ é autovalor, o problema não homogêneo pode não ter solução.**`,
    },
    "1.0": {
      check: r`Autovalores com $y'(0)=y'(\pi)=0`,
      steps: [
        r`**Neumann:** $y'(0)=0$ dá $y=c_1\cos\mu x$. $y'(\pi)=-c_1\mu\sen\mu\pi=0$: $\mu=n$.`,
        r`**$\lambda=0$ também serve** ($y$ constante).`,
        r`**$\lambda_n=n^2$, $n\ge0$; $y_n=\cos nx$.**`,
      ],
      pitfalls: [r`Esquecer $\lambda_0=0$.`],
      takeaway: r`**Neumann:** cossenos, incluindo a constante.`,
    },
    "1.1": {
      check: r`Autovalores com $y(0)=0$, $y'(L)=0`,
      steps: [
        r`**$y(0)=0$ ⟹ $y=\sen\mu x$.** $y'(L)=\mu\cos\mu L=0$.`,
        r`**$\mu L=\frac{(2n-1)\pi}2$:** $\lambda_n=\left(\frac{(2n-1)\pi}{2L}\right)^2$.`,
      ],
      pitfalls: [r`Usar $\mu L=n\pi$.`],
      takeaway: r`**Condições mistas:** quartos de onda; múltiplos ímpares de $\frac\pi2$.`,
    },
    "1.2": {
      check: r`Com $\lambda=-\mu^2<0$ e $y(0)=y(L)=0`,
      steps: [
        r`**$y=c_1\cosh\mu x+c_2\operatorname{senh}\mu x$.** $y(0)=c_1=0$.`,
        r`**$\operatorname{senh}\mu L\ne0$:** $c_2=0$. Só a nula.`,
      ],
      pitfalls: [r`Esquecer que $\operatorname{senh}$ só zera em $0$.`],
      takeaway: r`**Com Dirichlet, não há autovalores negativos.**`,
    },
    "1.3": {
      check: r`Calcule $\int_0^\pi\sen2x\sen3x\,dx`,
      steps: [
        r`**Ortogonalidade:** $\int_0^\pi\sen mx\sen nx=0$ para $m\ne n$.`,
        r`**Resultado $0$.**`,
      ],
      pitfalls: [r`Calcular a integral à mão sem perceber.`],
      takeaway: r`**Autofunções diferentes são ortogonais.**`,
    },
    "1.4": {
      check: r`Primeiro autovalor de $y''+\lambda y=0$, $y(0)=y(1)=0`,
      steps: [
        r`**$\lambda_n=(n\pi)^2$; $n=1$:** $\pi^2$, $y_1=\sen\pi x$.`,
      ],
      pitfalls: [r`Responder $\pi$.`],
      takeaway: r`**Menor autovalor = modo fundamental** (sem nós internos).`,
    },
    "2.0": {
      check: r`Condições periódicas em $[-\pi,\pi]`,
      steps: [
        r`**Condições periódicas não matam nem seno nem cosseno:** ambos com $\mu=n$ funcionam.`,
        r`**$\lambda_0=0$ com $y=1$; $\lambda_n=n^2$ com duas autofunções** $\cos nx$ e $\sen nx$.`,
      ],
      pitfalls: [r`Achar que cada autovalor tem uma só autofunção.`],
      takeaway: r`**Periódicas ⟹ série de Fourier completa.**`,
    },
    "2.1": {
      check: r`Autovalores com $y'(0)=0$ e $y(\pi)=0`,
      steps: [
        r`**$y'(0)=0$ ⟹ $y=\cos\mu x$.** $y(\pi)=\cos\mu\pi=0$: $\mu=\frac{2n-1}2$.`,
        r`**$\lambda_n=\left(\frac{2n-1}2\right)^2$, $y_n=\cos\frac{(2n-1)x}2$.**`,
      ],
      pitfalls: [r`Trocar seno e cosseno.`],
      takeaway: r`**Derivada nula numa ponta ⟹ cosseno a partir dela.**`,
    },
    "2.2": {
      check: r`Expanda $f=1$ em $\sen nx$`,
      steps: [
        r`**Coeficiente:** $c_n=\frac{\int f y_n}{\int y_n^2}=\frac2\pi\int_0^\pi\sen nx\,dx=\frac{2(1-(-1)^n)}{n\pi}$.`,
        r`**$\frac4{n\pi}$ para ímpares.**`,
      ],
      pitfalls: [r`Esquecer de dividir por $\int y_n^2=\frac\pi2$.`],
      takeaway: r`**Expansão em autofunções:** $c_n=\frac{\langle f,y_n\rangle}{\langle y_n,y_n\rangle}$.`,
    },
    "2.3": {
      check: r`$y''+y=0$, $y(0)=0$, $y(\pi)=0$: quantas soluções?`,
      steps: [
        r`**$y=c\sen x$ satisfaz as duas condições para qualquer $c$.** Infinitas.`,
      ],
      pitfalls: [r`Dizer "só a nula".`],
      takeaway: r`**$\lambda=1$ é autovalor: infinitas soluções.**`,
    },
    "2.4": {
      check: r`$y''-y=0$, $y(0)=0$, $y(1)=1`,
      steps: [
        r`**$y(0)=0$ ⟹ $y=c\operatorname{senh}x$** (o $\cosh$ não zera em $0$).`,
        r`**$c\operatorname{senh}1=1$:** $y=\frac{\operatorname{senh}x}{\operatorname{senh}1}$.`,
      ],
      pitfalls: [r`Usar $e^x$ e $e^{-x}$ (funciona, mas as contas ficam maiores).`],
      takeaway: r`**Com uma condição em $0$, $\cosh$ e $\operatorname{senh}$ simplificam.**`,
    },
    "3.0": {
      check: r`Condição de Robin`,
      steps: [
        r`**$y(0)=0$ ⟹ $y=\sen\mu x$.**`,
        r`**$y'(1)+y(1)=\mu\cos\mu+\sen\mu=0\Rightarrow\tg\mu=-\mu$.**`,
        r`**Equação transcendente:** raízes só numericamente (interseções de $\tg\mu$ com $-\mu$).`,
      ],
      pitfalls: [r`Esperar fórmula fechada.`],
      takeaway: r`**Robin:** autovalores por equação transcendente; resolva graficamente.`,
    },
    "3.1": {
      check: r`Coluna de comprimento $L$ biapoiada`,
      steps: [
        r`**$y''+\frac P{EI}y=0$:** problema de autovalor com $\lambda=\frac P{EI}$.`,
        r`**Menor autovalor:** $\frac{\pi^2}{L^2}$. Abaixo dele, só $y=0$ (coluna reta).`,
        r`**Carga crítica:** $P_{cr}=\frac{\pi^2EI}{L^2}$.`,
      ],
      pitfalls: [r`Usar $n=2$.`],
      takeaway: r`**Flambagem de Euler:** a coluna entorta no primeiro autovalor.`,
    },
    "3.2": {
      check: r`Por que as autofunções de Sturm-Liouville são ortogonais?`,
      steps: [
        r`**Escreva as duas equações:** $(py_n')'+\lambda_nwy_n=0$ e $(py_m')'+\lambda_mwy_m=0$.`,
        r`**Multiplique cruzado, subtraia e integre:** a esquerda vira termos de fronteira que as condições de contorno anulam.`,
        r`**Sobra** $(\lambda_n-\lambda_m)\int wy_my_n=0$; com $\lambda_n\ne\lambda_m$, a integral é $0$.`,
      ],
      pitfalls: [r`Esquecer o peso $w$.`],
      takeaway: r`**Ortogonalidade vem da simetria do operador (identidade de Green).**`,
    },
    "3.3": {
      check: r`$x^2y''+xy'+\lambda y=0$, $y(1)=y(e)=0`,
      steps: [
        r`**Euler:** $y=x^m$, $m^2+\lambda=0$, $m=\pm i\mu$. Então $y=c_1\cos(\mu\ln x)+c_2\sen(\mu\ln x)$.`,
        r`**$y(1)=c_1=0$; $y(e)=c_2\sen\mu=0$:** $\mu=n\pi$.`,
        r`**$\lambda_n=n^2\pi^2$, $y_n=\sen(n\pi\ln x)$.**`,
      ],
      pitfalls: [r`Esquecer que $x^{i\mu}=e^{i\mu\ln x}$.`],
      takeaway: r`**Euler com raízes imaginárias:** senos e cossenos de $\ln x$.`,
    },
    "3.4": {
      check: r`$y''=1$, $y(0)=y(1)=0`,
      steps: [
        r`**Integre duas vezes:** $y=\frac{x^2}2+c_1x+c_2$.`,
        r`**$y(0)=0$:** $c_2=0$. **$y(1)=0$:** $\frac12+c_1=0$, $c_1=-\frac12$.`,
        r`**$y=\frac{x^2-x}2$.**`,
      ],
      pitfalls: [r`Esquecer uma das constantes.`],
      takeaway: r`**PVC simples: integre e aplique as duas condições.**`,
    },
  },

  "edp-equacoes-do-calor": {
    "0.0": {
      check: r`Forma geral da solução com pontas a $0$ grau.`,
      steps: [
        r`**Separação $u=X(x)T(t)$:** $X''+\lambda X=0$ com $X(0)=X(L)=0$ dá $\sen\frac{n\pi x}L$.`,
        r`**$T'+k\lambda_nT=0$:** $T=e^{-k(n\pi/L)^2t}$.`,
        r`**Superposição:** $u=\sum b_ne^{-k(n\pi/L)^2t}\sen\frac{n\pi x}L$, com $b_n$ da série de senos de $u(x,0)$.`,
      ],
      pitfalls: [r`Esquecer o $k$ no expoente.`],
      takeaway: r`**Calor:** cada modo senoidal decai exponencialmente, mais rápido quanto maior $n$.`,
    },
    "0.1": {
      check: r`$L=1$, $k=1$, $u(x,0)=\sen\pi x`,
      steps: [
        r`**A condição inicial já é um modo ($n=1$):** $b_1=1$, demais $0$.`,
        r`**$u=e^{-\pi^2t}\sen\pi x$.**`,
      ],
      pitfalls: [r`Calcular coeficientes por integral sem necessidade.`],
      takeaway: r`**Condição inicial em modos: leia os coeficientes direto.**`,
    },
    "0.2": {
      check: r`Com as pontas a $0$ grau, para onde vai $u`,
      steps: [
        r`**Todos os modos têm $e^{-k\lambda_nt}\to0$.** Então $u\to0$, a temperatura das pontas.`,
      ],
      pitfalls: [r`Achar que tende à média inicial (isso é com pontas isoladas).`],
      takeaway: r`**A barra tende ao estado estacionário imposto pela fronteira.**`,
    },
    "0.3": {
      check: r`Estado estacionário com $u(0)=0$ e $u(L)=100`,
      steps: [
        r`**Estacionário: $u_t=0$, então $u_{xx}=0$:** reta.`,
        r`**Pelas pontas:** $u=\frac{100x}L$.`,
      ],
      pitfalls: [r`Tentar série de Fourier.`],
      takeaway: r`**Estado estacionário em 1D: linear entre as temperaturas das pontas.**`,
    },
    "0.4": {
      check: r`A equação do calor é elíptica, parabólica ou hiperbólica?`,
      steps: [
        r`**Parte de 2ª ordem:** $Au_{xx}+Bu_{xt}+Cu_{tt}$ com $A=k$, $B=C=0$.`,
        r`**$B^2-4AC=0$:** parabólica.`,
      ],
      pitfalls: [r`Contar $u_t$ (1ª ordem) na classificação.`],
      takeaway: r`**Calor: parabólica. Onda: hiperbólica. Laplace: elíptica.**`,
    },
    "1.0": {
      check: r`$L=1$, $u(x,0)=3\sen2\pi x-\sen5\pi x`,
      steps: [
        r`**Dois modos:** $b_2=3$, $b_5=-1$.`,
        r`**Cada um com seu decaimento:** $3e^{-4\pi^2kt}\sen2\pi x-e^{-25\pi^2kt}\sen5\pi x$.`,
      ],
      pitfalls: [r`Usar o mesmo expoente para os dois.`],
      takeaway: r`**Expoente $-k(n\pi/L)^2t$:** depende de $n^2$.`,
    },
    "1.1": {
      check: r`Com as pontas isoladas, para onde vai a temperatura?`,
      steps: [
        r`**Isolado (Neumann):** modos $\cos\frac{n\pi x}L$, incluindo $n=0$ (constante), que não decai.`,
        r`**$u\to\frac{a_0}2$**, a média da temperatura inicial (o calor não sai, só se espalha).`,
      ],
      pitfalls: [r`Dizer que vai a zero.`],
      takeaway: r`**Pontas isoladas conservam a energia térmica:** tende à média.`,
    },
    "1.2": {
      check: r`Que EDOs saem de $u=X(x)T(t)`,
      steps: [
        r`**Substitua:** $XT'=kX''T$. Divida por $kXT$: $\frac{T'}{kT}=\frac{X''}X$.`,
        r`**Um lado só depende de $t$, o outro só de $x$:** ambos são uma constante $-\lambda$.`,
        r`**EDOs:** $X''+\lambda X=0$ e $T'+k\lambda T=0$.`,
      ],
      pitfalls: [r`Esquecer o $k$ (ou colocá-lo na equação de $X$).`],
      takeaway: r`**Separação de variáveis:** cada lado igual a uma constante.`,
    },
    "1.3": {
      check: r`$u(x,0)=100$ com pontas a $0$: coeficientes.`,
      steps: [
        r`**Série de senos de $100$:** $b_n=\frac2L\int_0^L100\sen\frac{n\pi x}Ldx=\frac{200(1-(-1)^n)}{n\pi}$.`,
        r`**$\frac{400}{n\pi}$ para ímpares, $0$ para pares.**`,
      ],
      pitfalls: [r`Achar que a solução é $100$ constante (não satisfaz as pontas).`],
      takeaway: r`**Temperatura inicial constante:** série da onda quadrada (só ímpares).`,
    },
    "1.4": {
      check: r`Qual modo decai mais rápido?`,
      steps: [
        r`**Expoente $-k\left(\frac{n\pi}L\right)^2t$:** cresce com $n^2$.`,
        r`**Modos de $n$ alto somem primeiro:** a solução fica "lisa" rapidamente.`,
      ],
      pitfalls: [r`Achar que o fundamental some primeiro.`],
      takeaway: r`**O calor suaviza:** detalhes finos (altas frequências) desaparecem primeiro.`,
    },
    "2.0": {
      check: r`Pontas isoladas, $L=\pi$, $u(x,0)=1+\cos2x`,
      steps: [
        r`**Já está em cossenos:** $a_0/2=1$ e $a_2=1$.`,
        r`**O modo $0$ não decai; $\cos2x$ decai com $e^{-4kt}$.** $u=1+e^{-4kt}\cos2x$.`,
      ],
      pitfalls: [r`Fazer o termo constante decair.`],
      takeaway: r`**Neumann: modo constante permanece.**`,
    },
    "2.1": {
      check: r`$u(0,t)=10$, $u(L,t)=50`,
      steps: [
        r`**Pontas não nulas: separe o estacionário** $w=10+40\frac xL$ (reta entre $10$ e $50$).`,
        r`**$v=u-w$ tem pontas nulas** e satisfaz a mesma equação: resolva com a série de senos.`,
        r`**$u=w+v$.**`,
      ],
      pitfalls: [r`Aplicar separação direto com pontas não nulas.`],
      takeaway: r`**Fronteira não homogênea:** subtraia o estado estacionário.`,
    },
    "2.2": {
      check: r`Quanto tempo até o primeiro modo cair a $1\%$?`,
      steps: [
        r`**$e^{-k\pi^2t/L^2}=0{,}01\Rightarrow t=\frac{L^2\ln100}{k\pi^2}$.**`,
        r`**Número:** $\ln100\approx4{,}6$, $\frac{4{,}6}{9{,}87}\approx0{,}47$.`,
      ],
      pitfalls: [r`Esquecer o $\pi^2$.`],
      takeaway: r`**Tempo de difusão $\sim\frac{L^2}k$:** dobrar a barra quadruplica o tempo.`,
    },
    "2.3": {
      check: r`Pontas isoladas, $L=\pi$, $u(x,0)=x`,
      steps: [
        r`**Tende à média:** $\frac1\pi\int_0^\pi x\,dx=\frac\pi2$.`,
      ],
      pitfalls: [r`Calcular toda a série.`],
      takeaway: r`**Pontas isoladas: limite = média da condição inicial.**`,
    },
    "2.4": {
      check: r`$u=e^{-t}\sen x$ satisfaz $u_t=u_{xx}`,
      steps: [
        r`**$u_t=-e^{-t}\sen x$; $u_{xx}=-e^{-t}\sen x$.** Iguais.`,
      ],
      pitfalls: [r`Derivar só uma vez em $x$.`],
      takeaway: r`**$e^{-n^2t}\sen nx$ resolve o calor com $k=1$.**`,
    },
    "3.0": {
      check: r`Estado estacionário de $u_t=u_{xx}+2`,
      steps: [
        r`**$u_t=0$:** $u''=-2$, $u=-x^2+c_1x+c_2$.`,
        r`**$u(0)=0$:** $c_2=0$; $u(1)=0$: $c_1=1$. $u=x(1-x)$.`,
      ],
      pitfalls: [r`Esquecer a fonte e responder $u=0$.`],
      takeaway: r`**Com fonte de calor, o estacionário é uma parábola** (mais quente no meio).`,
    },
    "3.1": {
      check: r`Autofunções com $u(0,t)=0$ e $u_x(L,t)=0`,
      steps: [
        r`**$X(0)=0$ ⟹ $\sen\mu x$; $X'(L)=0$ ⟹ $\cos\mu L=0$.**`,
        r`**$\mu=\frac{(2n-1)\pi}{2L}$:** autofunções $\sen\frac{(2n-1)\pi x}{2L}$.`,
      ],
      pitfalls: [r`Usar $\frac{n\pi}L$.`],
      takeaway: r`**Uma ponta fixa e outra isolada:** quartos de onda.`,
    },
    "3.2": {
      check: r`Mostre que $E(t)=\int_0^Lu^2dx$ não cresce`,
      steps: [
        r`**Derive:** $E'=2\int uu_t=2k\int uu_{xx}$.`,
        r`**Partes:** $\int uu_{xx}=[uu_x]_0^L-\int u_x^2$. O termo de fronteira é $0$ (pontas a $0$).`,
        r`**$E'=-2k\int u_x^2\le0$.**`,
      ],
      pitfalls: [r`Esquecer de justificar o termo de fronteira.`],
      takeaway: r`**Método da energia:** prova decaimento e unicidade.`,
    },
    "3.3": {
      check: r`O que diz o princípio do máximo para o calor?`,
      steps: [
        r`**O máximo de $u$ ocorre no instante inicial ou nas fronteiras.**`,
        r`**Interpretação:** o calor só espalha; não cria um ponto mais quente no interior.`,
      ],
      pitfalls: [r`Achar que o máximo pode aparecer no meio depois de um tempo.`],
      takeaway: r`**Princípio do máximo:** sem fontes, não surgem picos novos.`,
    },
    "3.4": {
      check: r`Unidade da difusividade $k`,
      steps: [
        r`**Analise dimensões:** $\frac{[u]}{\text s}=k\frac{[u]}{\text m^2}$.`,
        r`**$k$ em m²/s.**`,
      ],
      pitfalls: [r`Responder m/s.`],
      takeaway: r`**Análise dimensional confere fórmulas:** tempo de difusão $\sim\frac{L^2}k$.`,
    },
  },

  "edp-equacao-da-onda": {
    "0.0": {
      check: r`Forma geral da solução da corda de pontas fixas.`,
      steps: [
        r`**Separação:** $X=\sen\frac{n\pi x}L$ (pontas fixas).`,
        r`**$T''+\omega_n^2T=0$, $\omega_n=\frac{n\pi c}L$:** $T=A_n\cos\omega_nt+B_n\sen\omega_nt$.`,
        r`**Soma:** $\sum[A_n\cos\omega_nt+B_n\sen\omega_nt]\sen\frac{n\pi x}L$.`,
      ],
      pitfalls: [r`Usar exponencial em $t$ (isso é do calor).`],
      takeaway: r`**Onda: modos oscilam no tempo (não decaem).**`,
    },
    "0.1": {
      check: r`Frequências naturais da corda.`,
      steps: [
        r`**$\omega_n=\frac{n\pi c}L$**, $f_n=\frac{\omega_n}{2\pi}=\frac{nc}{2L}$.`,
        r`**Harmônicos:** múltiplos inteiros da fundamental.`,
      ],
      pitfalls: [r`Confundir $\omega$ (rad/s) com $f$ (Hz).`],
      takeaway: r`**$f_n=\frac{nc}{2L}$:** por isso cordas soam "afinadas".`,
    },
    "0.2": {
      check: r`Corda com $L=1$ m e $c=2$ m/s`,
      steps: [
        r`**$f_1=\frac c{2L}=1$ Hz.**`,
      ],
      pitfalls: [r`Esquecer o $2$ no denominador.`],
      takeaway: r`**Fundamental $=\frac c{2L}$.**`,
    },
    "0.3": {
      check: r`$L=1$, $c=1$, $u(x,0)=\sen\pi x$, $u_t(x,0)=0`,
      steps: [
        r`**Velocidade inicial nula:** $B_n=0$.`,
        r`**Posição é o modo 1:** $A_1=1$. $u=\cos\pi t\sen\pi x$ (onda estacionária).`,
      ],
      pitfalls: [r`Usar seno em $t$.`],
      takeaway: r`**Posição inicial → $A_n$ (cosseno em $t$); velocidade inicial → $B_n$ (seno em $t$).**`,
    },
    "0.4": {
      check: r`A equação da onda é de que tipo?`,
      steps: [
        r`**$u_{tt}-c^2u_{xx}=0$:** $A=-c^2$, $C=1$, $B=0$. $B^2-4AC=4c^2>0$: hiperbólica.`,
      ],
      pitfalls: [r`Errar o sinal de $A$.`],
      takeaway: r`**Hiperbólica ⟹ propagação com velocidade finita.**`,
    },
    "1.0": {
      check: r`Escreva a fórmula de d'Alembert.`,
      steps: [
        r`**Solução geral:** $u=F(x-ct)+G(x+ct)$, ondas viajando para a direita e para a esquerda.`,
        r`**Com $u(x,0)=f$ e $u_t(x,0)=g$:** $u=\frac{f(x-ct)+f(x+ct)}2+\frac1{2c}\int_{x-ct}^{x+ct}g$.`,
      ],
      pitfalls: [r`Esquecer o $\frac1{2c}$.`],
      takeaway: r`**d'Alembert: o perfil inicial se divide em dois e viaja nos dois sentidos.**`,
    },
    "1.1": {
      check: r`$L=1$, $c=1$, $u(x,0)=0$, $u_t(x,0)=\sen\pi x`,
      steps: [
        r`**Posição nula:** $A_n=0$.`,
        r`**$u_t(x,0)=\sum B_n\omega_n\sen n\pi x$:** só $n=1$, $B_1\pi=1$, $B_1=\frac1\pi$.`,
        r`**$u=\frac{\sen\pi t\sen\pi x}\pi$.**`,
      ],
      pitfalls: [r`Esquecer de dividir por $\omega_n$.`],
      takeaway: r`**$B_n=\frac{\text{coeficiente da velocidade}}{\omega_n}$.**`,
    },
    "1.2": {
      check: r`$L=\pi$, $c=1$, $u(x,0)=\sen x+2\sen3x`,
      steps: [
        r`**$A_1=1$, $A_3=2$, $B_n=0$.** $\omega_n=n$.`,
        r`**$u=\cos t\sen x+2\cos3t\sen3x$.**`,
      ],
      pitfalls: [r`Usar $\cos t$ para os dois modos.`],
      takeaway: r`**Cada modo oscila com sua própria frequência $\omega_n$.**`,
    },
    "1.3": {
      check: r`Verifique que $u=\sen(x-ct)` ,
      steps: [
        r`**$u_{tt}=-c^2\sen(x-ct)$; $u_{xx}=-\sen(x-ct)$.**`,
        r`**$u_{tt}=c^2u_{xx}$** ✓. Qualquer $F(x-ct)$ funciona.`,
      ],
      pitfalls: [r`Esquecer o $c^2$ da cadeia.`],
      takeaway: r`**$F(x-ct)$:** onda viajando para a direita com velocidade $c$.`,
    },
    "1.4": {
      check: r`Qual o período do movimento da corda?`,
      steps: [
        r`**Fundamental:** $T_1=\frac1{f_1}=\frac{2L}c$.`,
        r`**Os outros modos têm períodos $\frac{T_1}n$:** completam ciclos inteiros dentro de $T_1$.`,
      ],
      pitfalls: [r`Dar o período de um harmônico.`],
      takeaway: r`**A corda inteira repete com o período do fundamental.**`,
    },
    "2.0": {
      check: r`Corda de comprimento $L$ puxada no meio`,
      steps: [
        r`**Posição inicial triangular, velocidade nula:** $B_n=0$.`,
        r`**$A_n=\frac2L\int_0^Lf\sen\frac{n\pi x}L$:** separando no meio e integrando por partes, $A_n=\frac{8h}{n^2\pi^2}\sen\frac{n\pi}2$.`,
      ],
      pitfalls: [r`Integrar com uma fórmula só (o triângulo tem duas retas).`],
      takeaway: r`**Corda dedilhada: coeficientes $\sim\frac1{n^2}$** (bico, sem salto).`,
    },
    "2.1": {
      check: r`Corda infinita, $u(x,0)=e^{-x^2}`,
      steps: [
        r`**d'Alembert com $g=0$:** $u=\frac{f(x-ct)+f(x+ct)}2$.`,
        r`**$u=\frac{e^{-(x-ct)^2}+e^{-(x+ct)^2}}2$:** o pulso se divide em dois de metade da altura.`,
      ],
      pitfalls: [r`Esquecer o $\frac12$.`],
      takeaway: r`**Pulso inicial parado ⟹ dois pulsos viajando em sentidos opostos.**`,
    },
    "2.2": {
      check: r`Corda infinita, $u(x,0)=0$, $u_t(x,0)=1`,
      steps: [
        r`**Só a parte da velocidade:** $\frac1{2c}\int_{x-ct}^{x+ct}1\,ds=\frac{2ct}{2c}=t$.`,
      ],
      pitfalls: [r`Esquecer o comprimento do intervalo ($2ct$).`],
      takeaway: r`**Velocidade inicial uniforme ⟹ a corda inteira sobe com velocidade constante.**`,
    },
    "2.3": {
      check: r`Tensão $100$ N e densidade $0{,}01` ,
      steps: [
        r`**$c=\sqrt{T/\mu}=\sqrt{10000}=100$ m/s.**`,
      ],
      pitfalls: [r`Dividir ao contrário.`],
      takeaway: r`**Velocidade da onda numa corda: $c=\sqrt{T/\mu}$.**`,
    },
    "2.4": {
      check: r`Dobrando a tensão`,
      steps: [
        r`**$f_n=\frac{nc}{2L}$ e $c\propto\sqrt T$:** frequências $\times\sqrt2$.`,
      ],
      pitfalls: [r`Achar que dobram.`],
      takeaway: r`**Afinar uma corda: frequência $\propto\sqrt{\text{tensão}}$.**`,
    },
    "3.0": {
      check: r`Energia da corda e o que acontece com ela.`,
      steps: [
        r`**Energia:** $E=\frac12\int(u_t^2+c^2u_x^2)$ (cinética + potencial elástica).`,
        r`**Derive:** $E'=\int(u_tu_{tt}+c^2u_xu_{xt})$. Use $u_{tt}=c^2u_{xx}$ e partes no segundo termo.`,
        r`**Com pontas fixas ($u_t=0$ lá), os termos se cancelam:** $E'=0$.`,
      ],
      pitfalls: [r`Esquecer o termo de fronteira.`],
      takeaway: r`**Onda sem amortecimento conserva energia** (diferente do calor).`,
    },
    "3.1": {
      check: r`Escreva $\sen\frac{n\pi x}{L}\cos\frac{n\pi ct}{L}$`,
      steps: [
        r`**Produto em soma:** $\sen a\cos b=\frac12[\sen(a-b)+\sen(a+b)]$.`,
        r`**$a\pm b=\frac{n\pi(x\pm ct)}L$:** duas ondas viajantes em sentidos opostos.`,
      ],
      pitfalls: [r`Errar a identidade.`],
      takeaway: r`**Onda estacionária = soma de duas ondas viajantes.**`,
    },
    "3.2": {
      check: r`Onde ficam os nós internos do 3º modo?`,
      steps: [
        r`**$\sen\frac{3\pi x}L=0$ em $x=0,\frac L3,\frac{2L}3,L$.** Internos: $\frac L3$ e $\frac{2L}3$.`,
      ],
      pitfalls: [r`Contar as pontas como nós internos.`],
      takeaway: r`**Modo $n$ tem $n-1$ nós internos.**`,
    },
    "3.3": {
      check: r`Corda presa em $x=0$ e livre`,
      steps: [
        r`**$X(0)=0$, $X'(L)=0$:** $\sen\mu x$ com $\cos\mu L=0$.`,
        r`**Modos:** $\sen\frac{(2n-1)\pi x}{2L}$ (frequências só ímpares).`,
      ],
      pitfalls: [r`Usar $\sen\frac{n\pi x}L$.`],
      takeaway: r`**Ponta livre: derivada nula.** Tubos fechados numa ponta só têm harmônicos ímpares.`,
    },
    "3.4": {
      check: r`Corda puxada no meio: por que os harmônicos pares`,
      steps: [
        r`**$A_n\propto\sen\frac{n\pi}2$, que é $0$ para $n$ par.**`,
        r`**Física:** os modos pares têm nó exatamente no meio; puxar ali não os excita.`,
      ],
      pitfalls: [r`Achar que é coincidência numérica.`],
      takeaway: r`**Excitar num ponto não excita os modos que têm nó naquele ponto.**`,
    },
  },

  "edp-equacao-de-laplace": {
    "0.0": {
      check: r`A equação de Laplace é de que tipo?`,
      steps: [
        r`**$u_{xx}+u_{yy}$:** $A=C=1$, $B=0$. $B^2-4AC=-4<0$: elíptica.`,
      ],
      pitfalls: [r`Classificar pelo número de variáveis.`],
      takeaway: r`**Elíptica ⟹ equilíbrio, sem tempo; a solução depende de toda a fronteira.**`,
    },
    "0.1": {
      check: r`$u=x^2-y^2$ é harmônica?`,
      steps: [
        r`**$u_{xx}=2$, $u_{yy}=-2$:** soma $0$. Sim.`,
      ],
      pitfalls: [r`Esquecer o sinal de $-y^2$.`],
      takeaway: r`**Harmônica: $\nabla^2u=0$.** Partes reais de funções complexas analíticas ($z^2$) são harmônicas.`,
    },
    "0.2": {
      check: r`$u=x^2+y^2$ é harmônica?`,
      steps: [
        r`**$2+2=4\ne0$:** não.`,
      ],
      pitfalls: [r`Achar que toda função "simétrica" é harmônica.`],
      takeaway: r`**$\nabla^2(x^2+y^2)=4$:** é solução de Poisson, não de Laplace.`,
    },
    "0.3": {
      check: r`De onde aparece a equação de Laplace no problema do calor?`,
      steps: [
        r`**$u_t=k\nabla^2u$; no regime estacionário $u_t=0$:** $\nabla^2u=0$.`,
      ],
      pitfalls: [r`Achar que é outra física completamente.`],
      takeaway: r`**Laplace = temperatura de equilíbrio** (também potencial elétrico, escoamento ideal).`,
    },
    "0.4": {
      check: r`$u=e^x\sen y$ é harmônica?`,
      steps: [
        r`**$u_{xx}=e^x\sen y$, $u_{yy}=-e^x\sen y$:** soma $0$. Sim.`,
      ],
      pitfalls: [r`Errar a derivada segunda do seno.`],
      takeaway: r`**$e^x\sen y$ é a parte imaginária de $e^z$:** harmônica.`,
    },
    "1.0": {
      check: r`Forma da solução no retângulo com dado só em $y=b`,
      steps: [
        r`**Lados $x=0$ e $x=a$ nulos:** $X=\sen\frac{n\pi x}a$.`,
        r`**$Y''-\lambda Y=0$ com $Y(0)=0$:** $Y=\operatorname{senh}\frac{n\pi y}a$.`,
        r`**$u=\sum c_n\sen\frac{n\pi x}a\operatorname{senh}\frac{n\pi y}a$**, com $c_n$ do dado em $y=b$.`,
      ],
      pitfalls: [r`Usar seno em $y$ também.`],
      takeaway: r`**Laplace no retângulo: oscilatório numa direção, hiperbólico na outra.**`,
    },
    "1.1": {
      check: r`O mesmo com $f(x)=\sen\frac{\pi x}{a}`,
      steps: [
        r`**Só $n=1$:** $c_1\operatorname{senh}\frac{\pi b}a=1$.`,
        r`**$u=\frac{\sen\frac{\pi x}a\operatorname{senh}\frac{\pi y}a}{\operatorname{senh}\frac{\pi b}a}$.**`,
      ],
      pitfalls: [r`Esquecer de normalizar pelo $\operatorname{senh}$ em $y=b$.`],
      takeaway: r`**$c_n=\frac{b_n(f)}{\operatorname{senh}(n\pi b/a)}$.**`,
    },
    "1.2": {
      check: r`Que EDOs saem de $u=X(x)Y(y)`,
      steps: [
        r`**$X''Y+XY''=0$:** $\frac{X''}X=-\frac{Y''}Y=-\lambda$.`,
        r`**$X''+\lambda X=0$ e $Y''-\lambda Y=0$** (sinais opostos).`,
      ],
      pitfalls: [r`Mesmo sinal nas duas.`],
      takeaway: r`**Em Laplace, os sinais se opõem:** uma direção oscila, a outra cresce/decai.`,
    },
    "1.3": {
      check: r`Onde uma função harmônica atinge o máximo`,
      steps: [
        r`**Princípio do máximo:** em região limitada, o máximo (e o mínimo) ficam na fronteira.`,
      ],
      pitfalls: [r`Achar que pode haver um pico no interior.`],
      takeaway: r`**Harmônicas não têm máximos nem mínimos internos.**`,
    },
    "1.4": {
      check: r`Laplaciano em coordenadas polares.`,
      steps: [
        r`**Mudança de variáveis $x=r\cos\theta$, $y=r\sen\theta$** (regra da cadeia duas vezes).`,
        r`**$\nabla^2u=u_{rr}+\frac1ru_r+\frac1{r^2}u_{\theta\theta}$.**`,
      ],
      pitfalls: [r`Esquecer o termo $\frac1ru_r$.`],
      takeaway: r`**Use polares em discos e anéis.**`,
    },
    "2.0": {
      check: r`Disco unitário com $u(1,\theta)=\cos\theta`,
      steps: [
        r`**Solução no disco:** $\frac{a_0}2+\sum r^n(a_n\cos n\theta+b_n\sen n\theta)$.`,
        r`**$a_1=1$:** $u=r\cos\theta=x$.`,
      ],
      pitfalls: [r`Esquecer o fator $r^n$.`],
      takeaway: r`**Disco: cada harmônico de ordem $n$ ganha $r^n$.**`,
    },
    "2.1": {
      check: r`Disco unitário com $u(1,\theta)=1+\sen2\theta`,
      steps: [
        r`**$\frac{a_0}2=1$, $b_2=1$:** $u=1+r^2\sen2\theta$.`,
      ],
      pitfalls: [r`Usar $r$ em vez de $r^2$.`],
      takeaway: r`**Leia os coeficientes da fronteira e multiplique por $r^n$.**`,
    },
    "2.2": {
      check: r`No exercício anterior, quanto vale $u$ no centro?`,
      steps: [
        r`**Propriedade do valor médio:** valor no centro = média na circunferência.`,
        r`**Média de $1+\sen2\theta$:** $1$. (Confere: $r=0$ dá $1$.)`,
      ],
      pitfalls: [r`Calcular em $\theta=0$.`],
      takeaway: r`**Harmônica: valor no centro = média na borda.**`,
    },
    "2.3": {
      check: r`Quadrado unitário, $u(x,1)=\sen\pi x`,
      steps: [
        r`**$u=\frac{\sen\pi x\operatorname{senh}\pi y}{\operatorname{senh}\pi}$.**`,
        r`**Centro $(\frac12,\frac12)$:** $\frac{\operatorname{senh}(\pi/2)}{\operatorname{senh}\pi}=\frac1{2\cosh(\pi/2)}\approx0{,}20$.`,
      ],
      pitfalls: [r`Achar que é $\frac12$ (média simples).`],
      takeaway: r`**$\operatorname{senh}2a=2\operatorname{senh}a\cosh a$** simplifica.`,
    },
    "2.4": {
      check: r`Retângulo com dados não nulos em dois lados`,
      steps: [
        r`**Linearidade:** resolva um problema para cada lado (zero nos outros) e some.`,
      ],
      pitfalls: [r`Tentar separar com dois lados não nulos de uma vez.`],
      takeaway: r`**Superposição:** um lado não nulo por vez.`,
    },
    "3.0": {
      check: r`Solução radial entre $r=1$ e $r=e`,
      steps: [
        r`**Radial:** $u''+\frac{u'}r=0\Rightarrow(ru')'=0\Rightarrow u=A+B\ln r$.`,
        r`**$u(1)=A=0$; $u(e)=B=1$:** $u=\ln r$.`,
      ],
      pitfalls: [r`Usar $u=A+Br$ (solução 1D).`],
      takeaway: r`**Em 2D, a solução radial é $A+B\ln r$.**`,
    },
    "3.1": {
      check: r`Disco unitário com $u(1,\theta)=\cos^2\theta`,
      steps: [
        r`**$\cos^2\theta=\frac12+\frac{\cos2\theta}2$.**`,
        r`**$u=\frac12+\frac{r^2\cos2\theta}2$.**`,
      ],
      pitfalls: [r`Aplicar $r^2$ ao termo constante.`],
      takeaway: r`**Fronteira com potências trigonométricas:** reduza a harmônicos simples.`,
    },
    "3.2": {
      check: r`Por que o problema de Dirichlet tem solução única?`,
      steps: [
        r`**Duas soluções $u_1,u_2$:** $w=u_1-u_2$ é harmônica e zero na fronteira.`,
        r`**Princípio do máximo:** máximo e mínimo de $w$ são $0$. Logo $w\equiv0$.`,
      ],
      pitfalls: [r`Achar que é necessário calcular a solução.`],
      takeaway: r`**Unicidade pelo princípio do máximo.**`,
    },
    "3.3": {
      check: r`Condição necessária para o problema de Neumann`,
      steps: [
        r`**Divergência:** $\oint\frac{\partial u}{\partial n}ds=\iint\nabla^2u\,dA=0$.`,
        r`**Então $\oint g\,ds=0$:** o fluxo total pela fronteira precisa ser nulo.`,
      ],
      pitfalls: [r`Esquecer que, se houver solução, ela é única só a menos de constante.`],
      takeaway: r`**Neumann: o que entra tem que sair** (equilíbrio).`,
    },
    "3.4": {
      check: r`$u=\ln(x^2+y^2)$ é harmônica?`,
      steps: [
        r`**Em polares:** $u=2\ln r$, radial. $u_{rr}+\frac{u_r}r=-\frac2{r^2}+\frac2{r^2}=0$.`,
        r`**Sim, fora da origem** (onde não está definida).`,
      ],
      pitfalls: [r`Esquecer a restrição $r\ne0$.`],
      takeaway: r`**$\ln r$ é a solução fundamental do Laplaciano em 2D.**`,
    },
  },

  "edp-equacoes-quaisquer": {
    "0.0": {
      check: r`Classifique $u_{xx}+4u_{xy}+u_{yy}=0`,
      steps: [
        r`**$A=1$, $B=4$, $C=1$:** $B^2-4AC=16-4=12>0$. Hiperbólica.`,
      ],
      pitfalls: [r`Usar $B=2$ (é o coeficiente inteiro de $u_{xy}$ na convenção $B^2-4AC$).`],
      takeaway: r`**$Au_{xx}+Bu_{xy}+Cu_{yy}$:** $>0$ hiperbólica, $=0$ parabólica, $<0$ elíptica.`,
    },
    "0.1": {
      check: r`Classifique $u_{xx}+u_{xy}+u_{yy}=0`,
      steps: [
        r`**$1-4=-3<0$:** elíptica.`,
      ],
      pitfalls: [r`Errar a conta do discriminante.`],
      takeaway: r`**Discriminante negativo ⟹ elíptica.**`,
    },
    "0.2": {
      check: r`Classifique $u_{xx}+2u_{xy}+u_{yy}=0`,
      steps: [
        r`**$4-4=0$:** parabólica.`,
      ],
      pitfalls: [r`Achar que precisa ter $u_t$ para ser parabólica.`],
      takeaway: r`**Discriminante zero ⟹ parabólica.**`,
    },
    "0.3": {
      check: r`Solução geral de $u_x+u_y=0`,
      steps: [
        r`**Derivada direcional na direção $(1,1)$ é zero:** $u$ é constante nas retas $x-y=$ const.`,
        r`**$u=f(x-y)$** com $f$ qualquer.`,
      ],
      pitfalls: [r`Achar que $u$ é constante em todo o plano.`],
      takeaway: r`**$au_x+bu_y=0$ ⟹ $u=f(bx-ay)$** (constante nas características).`,
    },
    "0.4": {
      check: r`$u_t+u\,u_x=0$ é linear?`,
      steps: [
        r`**O termo $uu_x$ multiplica $u$ por sua derivada:** não linear.`,
      ],
      pitfalls: [r`Achar que "primeira ordem" significa linear.`],
      takeaway: r`**Linear: $u$ e derivadas aparecem só multiplicados por funções de $x,t$.**`,
    },
    "1.0": {
      check: r`$u_t+3u_x=0$, $u(x,0)=\sen x`,
      steps: [
        r`**Transporte com velocidade $3$:** $u=f(x-3t)$.`,
        r`**$f=\sen$:** $u=\sen(x-3t)$.`,
      ],
      pitfalls: [r`Escrever $\sen(x+3t)$.`],
      takeaway: r`**$u_t+cu_x=0$:** o perfil viaja para a direita com velocidade $c$.`,
    },
    "1.1": {
      check: r`Separe $u_x=u_y`,
      steps: [
        r`**$X'Y=XY'$:** $\frac{X'}X=\frac{Y'}Y=k$.`,
        r`**$X=e^{kx}$, $Y=e^{ky}$:** $u=Ce^{k(x+y)}$ (casos particulares de $f(x+y)$).`,
      ],
      pitfalls: [r`Achar que separação dá a solução geral (dá uma família).`],
      takeaway: r`**Separação de variáveis dá soluções produto; a geral vem por superposição.**`,
    },
    "1.2": {
      check: r`Classifique $xu_{xx}+u_{yy}=0`,
      steps: [
        r`**$A=x$, $C=1$:** $B^2-4AC=-4x$.`,
        r`**Depende de $x$:** elíptica ($x>0$), hiperbólica ($x<0$), parabólica ($x=0$).`,
      ],
      pitfalls: [r`Dar uma classificação só.`],
      takeaway: r`**Coeficientes variáveis: a classificação pode mudar de região para região.**`,
    },
    "1.3": {
      check: r`Solução geral de $u_{xy}=0`,
      steps: [
        r`**Integre em $y$:** $u_x=F(x)$ (a "constante" depende de $x$).`,
        r`**Integre em $x$:** $u=f(x)+g(y)$.`,
      ],
      pitfalls: [r`Usar constantes numéricas em vez de funções.`],
      takeaway: r`**Integrando EDPs, as constantes viram funções da outra variável.**`,
    },
    "1.4": {
      check: r`Em $u_t=u_{xx}-u$, que troca`,
      steps: [
        r`**Tente $u=e^{-t}v$:** $u_t=e^{-t}(v_t-v)$; $u_{xx}-u=e^{-t}(v_{xx}-v)$.`,
        r`**Iguale:** $v_t=v_{xx}$, a equação do calor.`,
      ],
      pitfalls: [r`Tentar $e^tv$ (sinal errado).`],
      takeaway: r`**Termo $-u$ (perda) sai com um fator $e^{-t}$.**`,
    },
    "2.0": {
      check: r`Solução geral de $u_{xx}-u_{yy}=0`,
      steps: [
        r`**Fatore o operador:** $(\partial_x-\partial_y)(\partial_x+\partial_y)u=0$.`,
        r`**Cada fator gera uma família:** $u=f(x+y)+g(x-y)$.`,
      ],
      pitfalls: [r`Esquecer uma das famílias.`],
      takeaway: r`**Equação da onda: solução geral = duas ondas viajantes.**`,
    },
    "2.1": {
      check: r`Resolva $u_x+2xu_y=0`,
      steps: [
        r`**Características:** $\frac{dy}{dx}=\frac{2x}1\Rightarrow y=x^2+C$.`,
        r`**$u$ constante em cada curva $y-x^2=C$:** $u=f(y-x^2)$.`,
      ],
      pitfalls: [r`Usar retas como características.`],
      takeaway: r`**$au_x+bu_y=0$ com coeficientes variáveis:** resolva $\frac{dy}{dx}=\frac ba$.`,
    },
    "2.2": {
      check: r`Calor no quadrado unitário`,
      steps: [
        r`**Separe em três:** $X=\sen m\pi x$, $Y=\sen n\pi y$.`,
        r`**$T'=-(m^2+n^2)\pi^2T$:** modos $e^{-(m^2+n^2)\pi^2t}\sen m\pi x\sen n\pi y$.`,
      ],
      pitfalls: [r`Usar só um índice.`],
      takeaway: r`**2D: dois índices, autovalor $=\lambda_m+\lambda_n$.**`,
    },
    "2.3": {
      check: r`Classifique a equação de Tricomi`,
      steps: [
        r`**$B^2-4AC=-4y$:** elíptica para $y>0$, hiperbólica para $y<0$.`,
      ],
      pitfalls: [r`Esquecer a linha $y=0$ (parabólica).`],
      takeaway: r`**Tricomi: modelo de escoamento transônico (muda de tipo).**`,
    },
    "2.4": {
      check: r`$u_t=u_{xx}+\sen x$ em $(0,\pi)`,
      steps: [
        r`**A fonte é um modo:** tente $u=T(t)\sen x$.`,
        r`**Substitua:** $T'\sen x=-T\sen x+\sen x\Rightarrow T'=-T+1$, $T(0)=0$.`,
        r`**$T=1-e^{-t}$:** $u=(1-e^{-t})\sen x$.`,
      ],
      pitfalls: [r`Esquecer a condição inicial de $T$.`],
      takeaway: r`**Fonte num único modo:** a solução fica nesse modo; reduz a uma EDO.`,
    },
    "3.0": {
      check: r`Forma canônica de $u_{xx}-u_{yy}=0`,
      steps: [
        r`**Cadeia:** $u_x=u_\xi+u_\eta$, $u_y=u_\xi-u_\eta$.`,
        r`**Segundas:** $u_{xx}=u_{\xi\xi}+2u_{\xi\eta}+u_{\eta\eta}$; $u_{yy}=u_{\xi\xi}-2u_{\xi\eta}+u_{\eta\eta}$.`,
        r`**Diferença:** $4u_{\xi\eta}=0$, ou seja, $u_{\xi\eta}=0$.`,
      ],
      pitfalls: [r`Errar o sinal em $u_y$.`],
      takeaway: r`**Forma canônica hiperbólica:** $u_{\xi\eta}=0$ nas variáveis características.`,
    },
    "3.1": {
      check: r`Membrana quadrada de lado $L`,
      steps: [
        r`**Modos $\sen\frac{m\pi x}L\sen\frac{n\pi y}L$ com $\omega_{mn}=\frac{c\pi}L\sqrt{m^2+n^2}$.**`,
        r`**Não são múltiplos inteiros da fundamental** ($\sqrt2$, $\sqrt5$...): por isso tambores soam menos "afinados" que cordas.`,
      ],
      pitfalls: [r`Achar que $\omega_{mn}\propto m+n$.`],
      takeaway: r`**Membrana: frequências $\propto\sqrt{m^2+n^2}$.**`,
    },
    "3.2": {
      check: r`$u_t+u_x=-u$, $u(x,0)=f(x)`,
      steps: [
        r`**Características $x-t=$ const:** ao longo delas, $\frac{du}{dt}=-u$.`,
        r`**$u$ decai como $e^{-t}$ enquanto viaja:** $u=e^{-t}f(x-t)$.`,
      ],
      pitfalls: [r`Esquecer o decaimento.`],
      takeaway: r`**Transporte com perda:** desloca e amortece.`,
    },
    "3.3": {
      check: r`Poisson no disco`,
      steps: [
        r`**Radial:** $u''+\frac{u'}r=-2$, ou $(ru')'=-2r$.`,
        r`**Integre:** $ru'=-r^2+C$; regularidade em $0$ exige $C=0$. $u=-\frac{r^2}2+D$.`,
        r`**$u(1)=0$:** $D=\frac12$. $u=\frac{1-r^2}2$.`,
      ],
      pitfalls: [r`Manter o termo $\ln r$ (explode no centro).`],
      takeaway: r`**No disco cheio, descarte soluções singulares em $r=0$.**`,
    },
    "3.4": {
      check: r`Classifique $u_{tt}+u_t=u_{xx}`,
      steps: [
        r`**Só os termos de 2ª ordem contam:** $u_{tt}-u_{xx}$, discriminante $>0$.`,
        r`**Hiperbólica** (equação do telégrafo: onda com amortecimento).`,
      ],
      pitfalls: [r`Achar que $u_t$ a torna parabólica.`],
      takeaway: r`**Termos de ordem menor não mudam o tipo.**`,
    },
  },
};
