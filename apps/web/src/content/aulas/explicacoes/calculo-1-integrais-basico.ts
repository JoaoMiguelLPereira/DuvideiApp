import type { LessonNotes } from "./types";

/**
 * Cálculo 1 (UFRJ), segunda metade (integrais e aplicações): explicações
 * completas dos níveis "Aquecimento" (0) e "Fixação" (1).
 */
const r = String.raw;

export const calculo1IntegraisBasicoNotes: LessonNotes = {
  "teorema-fundamental-do-calculo": {
    "0.0": {
      check: r`Calcule $\displaystyle\int_0^2(3x^2-2x)\,dx$.`,
      steps: [
        r`**Teorema Fundamental (2ª parte):** $\int_a^bf=F(b)-F(a)$, com $F$ uma primitiva.`,
        r`**Primitiva termo a termo:** $\int x^n=\frac{x^{n+1}}{n+1}$. Então $F=x^3-x^2$.`,
        r`**Avalie:** $F(2)-F(0)=(8-4)-0=4$.`,
      ],
      pitfalls: [r`Esquecer de subtrair $F(0)$ (aqui é zero, mas nem sempre).`],
      takeaway: r`**Integral definida:** ache a primitiva e faça "valor em cima menos valor embaixo".`,
    },
    "0.1": {
      check: r`Derive $F(x)=\displaystyle\int_1^x\sqrt{1+t^2}`,
      steps: [
        r`**Teorema Fundamental (1ª parte):** $\frac d{dx}\int_a^xf(t)\,dt=f(x)$.`,
        r`**É só trocar $t$ por $x$:** $F'(x)=\sqrt{1+x^2}$. Não precisa (nem dá fácil) calcular a integral.`,
      ],
      pitfalls: [r`Tentar integrar $\sqrt{1+t^2}$ primeiro.`],
      takeaway: r`**Derivar e integrar se desfazem:** a derivada de $\int_a^xf$ é $f(x)$.`,
    },
    "0.2": {
      check: r`Calcule $\displaystyle\int_1^4\sqrt x\,dx$.`,
      steps: [
        r`**Potência:** $\sqrt x=x^{1/2}$, primitiva $\frac{x^{3/2}}{3/2}=\frac23x^{3/2}$.`,
        r`**Avalie:** $4^{3/2}=(\sqrt4)^3=8$ e $1^{3/2}=1$.`,
        r`**Resultado:** $\frac23(8-1)=\frac{14}3$.`,
      ],
      pitfalls: [r`Dividir por $\frac12$ em vez de por $\frac32$.`],
      takeaway: r`**Raízes como potências fracionárias**, e a regra $\frac{x^{n+1}}{n+1}$ continua valendo.`,
    },
    "0.3": {
      check: r`Calcule $\displaystyle\int_0^\pi\cos x\,dx$.`,
      steps: [
        r`**Primitiva:** $\sen x$. Avalie: $\sen\pi-\sen0=0$.`,
        r`**Por que zero?** De $0$ a $\frac\pi2$ o cosseno é positivo; de $\frac\pi2$ a $\pi$, negativo, com a mesma área. Elas se cancelam.`,
      ],
      pitfalls: [r`Confundir integral com área: a integral conta área abaixo do eixo como negativa.`],
      takeaway: r`**Integral = área com sinal.** Para área total, separe onde a função troca de sinal.`,
    },
    "0.4": {
      check: r`Calcule $\displaystyle\int_1^e\frac2x\,dx$.`,
      steps: [
        r`**Primitiva de $\frac1x$ é $\ln|x|$**, então de $\frac2x$ é $2\ln x$.`,
        r`**Avalie:** $2\ln e-2\ln1=2-0=2$.`,
      ],
      pitfalls: [r`Usar $\frac{x^0}0$: a regra da potência não vale para $n=-1$.`],
      takeaway: r`**$\int\frac{dx}x=\ln|x|$:** a exceção da regra da potência.`,
    },
    "1.0": {
      check: r`Derive $F(x)=\displaystyle\int_0^{\sen x}\frac{dt}{1+t^2}`,
      steps: [
        r`**O limite de cima é $g(x)=\sen x$, não $x$:** precisa de cadeia. $\frac d{dx}\int_a^{g(x)}f=f(g(x))\cdot g'(x)$.`,
        r`**Aplique:** $\frac1{1+\sen^2x}\cdot\cos x$.`,
      ],
      pitfalls: [r`Esquecer o $\cos x$ (derivada do limite).`],
      takeaway: r`**Limite variável $g(x)$:** integrando em $g(x)$, vezes $g'(x)$.`,
    },
    "1.1": {
      check: r`Derive $F(x)=\displaystyle\int_0^{x^3}\cos t\,dt$.`,
      steps: [
        r`**Limite $g(x)=x^3$**, $g'=3x^2$.`,
        r`**Resultado:** $\cos(x^3)\cdot3x^2$.`,
        r`**Conferência:** $F=\sen(x^3)$, cuja derivada é $3x^2\cos(x^3)$ ✓.`,
      ],
      pitfalls: [r`Escrever $\cos x$ em vez de $\cos(x^3)$.`],
      takeaway: r`**Teorema Fundamental + cadeia:** $f(g(x))\,g'(x)$.`,
    },
    "1.2": {
      check: r`Calcule $\displaystyle\int_0^1(e^x+x)\,dx$.`,
      steps: [
        r`**Termo a termo:** primitiva $e^x+\frac{x^2}2$.`,
        r`**Avalie:** $\left(e+\frac12\right)-(1+0)=e-\frac12$.`,
      ],
      pitfalls: [r`Esquecer que $e^0=1$ (não $0$).`],
      takeaway: r`**Integral da soma é a soma das integrais.**`,
    },
    "1.3": {
      check: r`Calcule $\displaystyle\int_{-2}^2x^3\,dx$.`,
      steps: [
        r`**$x^3$ é ímpar** ($f(-x)=-f(x)$): a área à esquerda é o negativo da área à direita.`,
        r`**Intervalo simétrico → integral zero.** Pela conta: $\left[\frac{x^4}4\right]_{-2}^2=4-4=0$.`,
      ],
      pitfalls: [r`Fazer uma conta longa sem notar a simetria.`],
      takeaway: r`**Função ímpar em $[-a,a]$:** integral $0$. Função par: o dobro de $\int_0^a$.`,
    },
    "1.4": {
      check: r`Qual é o valor médio de $x^2$ em $[0,3]$?`,
      steps: [
        r`**Fórmula:** $\bar f=\frac1{b-a}\int_a^bf$.`,
        r`**Integral:** $\int_0^3x^2=\frac{27}3=9$.`,
        r`**Divida por $3$:** $3$. Fica entre $0$ e $9$ ✓.`,
      ],
      pitfalls: [r`Fazer a média das pontas $\frac{0+9}2$: isso só vale para funções lineares.`],
      takeaway: r`**Valor médio $=\frac{1}{b-a}\int_a^bf$.**`,
    },
  },

  "metodos-de-integracao-parte-1": {
    "0.0": {
      check: r`Calcule $\displaystyle\int\frac{\ln x}{x}\,dx`,
      steps: [
        r`**Procure uma função e sua derivada:** $\ln x$ e $\frac1x$.`,
        r`**$u=\ln x$, $du=\frac{dx}x$:** a integral vira $\int u\,du=\frac{u^2}2$.`,
        r`**Volte:** $\frac{(\ln x)^2}2+C$.`,
      ],
      pitfalls: [r`Esquecer de voltar para $x$.`],
      takeaway: r`**Substituição:** quando aparece $g(x)$ e $g'(x)$, faça $u=g(x)$.`,
    },
    "0.1": {
      check: r`Calcule $\displaystyle\int_0^{\pi/2}x\sen x\,dx`,
      steps: [
        r`**Produto de polinômio com trigonométrica → partes**, com $u=x$ (que some ao derivar) e $dv=\sen x\,dx$, $v=-\cos x$.`,
        r`**Fórmula $\int u\,dv=uv-\int v\,du$:** $\left[-x\cos x\right]_0^{\pi/2}+\int_0^{\pi/2}\cos x\,dx$.`,
        r`**Avalie:** o primeiro termo dá $0-0=0$; o segundo, $[\sen x]_0^{\pi/2}=1$.`,
      ],
      pitfalls: [r`Errar o sinal: $-\int v\,du=-\int(-\cos x)dx=+\int\cos x\,dx$.`],
      takeaway: r`**Partes:** $\int u\,dv=uv-\int v\,du$. Escolha $u$ = o que simplifica ao derivar.`,
    },
    "0.2": {
      check: r`Calcule $\displaystyle\int(2x+1)^4\,dx$.`,
      steps: [
        r`**$u=2x+1$, $du=2\,dx$**, então $dx=\frac{du}2$.`,
        r`**Integral:** $\frac12\int u^4du=\frac{u^5}{10}$.`,
        r`**Volte:** $\frac{(2x+1)^5}{10}+C$.`,
      ],
      pitfalls: [r`Esquecer o $\frac12$ (é o "inverso da cadeia").`],
      takeaway: r`**$\int f(ax+b)\,dx=\frac1aF(ax+b)$.**`,
    },
    "0.3": {
      check: r`Calcule $\displaystyle\int xe^{x^2}\,dx`,
      steps: [
        r`**O $x$ é (quase) a derivada de $x^2$:** $u=x^2$, $du=2x\,dx$, então $x\,dx=\frac{du}2$.`,
        r`**Integral:** $\frac12\int e^udu=\frac{e^u}2$.`,
        r`**Volte:** $\frac{e^{x^2}}2+C$.`,
      ],
      pitfalls: [r`Tentar partes: aqui a substituição resolve em uma linha.`],
      takeaway: r`**Viu $e^{g(x)}$ com $g'(x)$ multiplicando?** Substituição $u=g(x)$.`,
    },
    "0.4": {
      check: r`Calcule $\displaystyle\int\sen x\cos x\,dx`,
      steps: [
        r`**$u=\sen x$, $du=\cos x\,dx$:** $\int u\,du=\frac{u^2}2$.`,
        r`**Resultado:** $\frac{\sen^2x}2+C$.`,
        r`**Curiosidade:** com $u=\cos x$ sai $-\frac{\cos^2x}2$. Também está certo: as duas diferem por uma constante.`,
      ],
      pitfalls: [r`Achar que uma das duas respostas está errada.`],
      takeaway: r`**Primitivas podem parecer diferentes e diferir só pela constante $C$.**`,
    },
    "1.0": {
      check: r`Calcule $\displaystyle\int\frac{x}{\sqrt{1+x^2}}`,
      steps: [
        r`**$u=1+x^2$, $du=2x\,dx$:** $\frac12\int u^{-1/2}du$.`,
        r`**Integre:** $\frac12\cdot\frac{u^{1/2}}{1/2}=u^{1/2}$.`,
        r`**Volte:** $\sqrt{1+x^2}+C$.`,
      ],
      pitfalls: [r`Errar a primitiva de $u^{-1/2}$: é $2u^{1/2}$.`],
      takeaway: r`**$\int\frac{g'}{\sqrt g}=2\sqrt g$** (com o ajuste de constante).`,
    },
    "1.1": {
      check: r`Calcule $\displaystyle\int\tg x\,dx`,
      steps: [
        r`**Reescreva:** $\tg x=\frac{\sen x}{\cos x}$.`,
        r`**$u=\cos x$, $du=-\sen x\,dx$:** $-\int\frac{du}u=-\ln|u|$.`,
        r`**Resultado:** $-\ln|\cos x|+C=\ln|\sec x|+C$.`,
      ],
      pitfalls: [r`Esquecer o sinal de menos de $du=-\sen x\,dx$.`],
      takeaway: r`**$\int\frac{g'}{g}=\ln|g|$.** Tangente é seno sobre cosseno.`,
    },
    "1.2": {
      check: r`Calcule $\displaystyle\int x\cos x\,dx`,
      steps: [
        r`**Partes:** $u=x$, $dv=\cos x\,dx$; $du=dx$, $v=\sen x$.`,
        r`**Fórmula:** $x\sen x-\int\sen x\,dx=x\sen x+\cos x+C$.`,
        r`**Confira derivando:** $\sen x+x\cos x-\sen x=x\cos x$ ✓.`,
      ],
      pitfalls: [r`Errar $-\int\sen x=+\cos x$.`],
      takeaway: r`**Sempre dá para conferir uma primitiva derivando.**`,
    },
    "1.3": {
      check: r`Calcule $\displaystyle\int_0^1x^2e^{x^3}\,dx`,
      steps: [
        r`**$u=x^3$, $du=3x^2dx$:** o $x^2\,dx$ vira $\frac{du}3$.`,
        r`**Troque os limites também:** $x=0\to u=0$; $x=1\to u=1$.`,
        r`**Integral:** $\frac13\int_0^1e^udu=\frac{e-1}3$.`,
      ],
      pitfalls: [r`Trocar a variável e não os limites (aqui coincidem, mas em geral não).`],
      takeaway: r`**Substituição em integral definida:** troque os limites junto e não precisa voltar para $x$.`,
    },
    "1.4": {
      check: r`Calcule $\displaystyle\int\ln x\,dx`,
      steps: [
        r`**Truque:** $\ln x=\ln x\cdot1$. Partes com $u=\ln x$, $dv=dx$: $du=\frac{dx}x$, $v=x$.`,
        r`**Fórmula:** $x\ln x-\int x\cdot\frac1x\,dx=x\ln x-x+C$.`,
      ],
      pitfalls: [r`Achar que a primitiva de $\ln x$ é $\frac1x$ (essa é a derivada).`],
      takeaway: r`**$\int\ln x\,dx=x\ln x-x+C$:** vale memorizar.`,
    },
  },

  "tecnicas-de-integracao": {
    "0.0": {
      check: r`Calcule $\displaystyle\int\sen^2x\cos x\,dx`,
      steps: [
        r`**O $\cos x\,dx$ é a derivada de $\sen x$:** $u=\sen x$.`,
        r`**Integral:** $\int u^2du=\frac{u^3}3$.`,
        r`**Volte:** $\frac{\sen^3x}3+C$.`,
      ],
      pitfalls: [r`Tentar o arco duplo no $\sen^2$ (complica sem necessidade).`],
      takeaway: r`**$\sen^m x\cos x$:** substituição $u=\sen x$.`,
    },
    "0.1": {
      check: r`Calcule $\displaystyle\int xe^x\,dx`,
      steps: [
        r`**Partes:** $u=x$, $dv=e^xdx$; $v=e^x$.`,
        r`**Fórmula:** $xe^x-\int e^xdx=xe^x-e^x=(x-1)e^x+C$.`,
      ],
      pitfalls: [r`Escolher $u=e^x$: o polinômio sobe de grau.`],
      takeaway: r`**$\int xe^x=(x-1)e^x$:** padrão clássico de partes.`,
    },
    "0.2": {
      check: r`Calcule $\displaystyle\int\frac{dx}{x^2-4}`,
      steps: [
        r`**Fatore e separe:** $\frac1{(x-2)(x+2)}=\frac A{x-2}+\frac B{x+2}$.`,
        r`**Multiplique:** $1=A(x+2)+B(x-2)$. Em $x=2$: $A=\frac14$. Em $x=-2$: $B=-\frac14$.`,
        r`**Integre:** $\frac14\ln|x-2|-\frac14\ln|x+2|=\frac14\ln\left|\frac{x-2}{x+2}\right|+C$.`,
      ],
      pitfalls: [r`Confundir com $\operatorname{arctg}$: isso é para $x^2+a^2$ (com sinal de mais).`],
      takeaway: r`**$x^2-a^2$ → frações parciais (dá $\ln$). $x^2+a^2$ → $\operatorname{arctg}$.**`,
    },
    "0.3": {
      check: r`Calcule $\displaystyle\int\cos^2x\,dx`,
      steps: [
        r`**Potência par: reduza com o arco duplo.** $\cos^2x=\frac{1+\cos2x}2$.`,
        r`**Integre:** $\frac x2+\frac{\sen2x}4+C$.`,
      ],
      pitfalls: [r`Fazer $\frac{\cos^3x}3$ (só valeria com $-\sen x$ multiplicando).`],
      takeaway: r`**$\sen^2$ e $\cos^2$ sozinhos:** arco duplo.`,
    },
    "0.4": {
      check: r`Calcule $\displaystyle\int\cos^3x\,dx`,
      steps: [
        r`**Potência ímpar: separe um fator** para ser o $du$: $\cos^3x=\cos^2x\cdot\cos x$.`,
        r`**Troque o resto:** $\cos^2x=1-\sen^2x$. Com $u=\sen x$: $\int(1-u^2)du$.`,
        r`**Resultado:** $\sen x-\frac{\sen^3x}3+C$.`,
      ],
      pitfalls: [r`Usar arco duplo numa potência ímpar (não simplifica).`],
      takeaway: r`**Potência ímpar de seno ou cosseno:** separe um, troque o resto pela identidade e substitua.`,
    },
    "1.0": {
      check: r`Calcule $\displaystyle\int\sen^3x\cos^2x\,dx`,
      steps: [
        r`**O seno tem expoente ímpar:** separe um $\sen x$ para o $du$. $\sen^3x\cos^2x=(1-\cos^2x)\cos^2x\sen x$.`,
        r`**$u=\cos x$, $du=-\sen x\,dx$:** $-\int(1-u^2)u^2du=-\int(u^2-u^4)du$.`,
        r`**Integre:** $-\frac{u^3}3+\frac{u^5}5$.`,
        r`**Volte:** $-\frac{\cos^3x}3+\frac{\cos^5x}5+C$.`,
      ],
      pitfalls: [r`Esquecer o sinal de $du=-\sen x\,dx$.`],
      takeaway: r`**$\sen^m\cos^n$ com um expoente ímpar:** separe um fator desse e substitua pela outra função.`,
    },
    "1.1": {
      check: r`Calcule $\displaystyle\int x^2\ln x\,dx`,
      steps: [
        r`**Tem $\ln$: ele é o $u$.** $u=\ln x$, $dv=x^2dx$; $du=\frac{dx}x$, $v=\frac{x^3}3$.`,
        r`**Fórmula:** $\frac{x^3\ln x}3-\int\frac{x^3}3\cdot\frac1x\,dx=\frac{x^3\ln x}3-\int\frac{x^2}3dx$.`,
        r`**Resultado:** $\frac{x^3\ln x}3-\frac{x^3}9+C$.`,
      ],
      pitfalls: [r`Escolher $u=x^2$ e ter que integrar $\ln x$.`],
      takeaway: r`**LIATE:** $\ln$ vem primeiro na escolha do $u$.`,
    },
    "1.2": {
      check: r`Calcule $\displaystyle\int\frac{3x+1}{(x-1)(x+2)}`,
      steps: [
        r`**Separe:** $\frac{3x+1}{(x-1)(x+2)}=\frac A{x-1}+\frac B{x+2}$, ou seja, $3x+1=A(x+2)+B(x-1)$.`,
        r`**Zere cada fator:** $x=1$: $4=3A$, $A=\frac43$. $x=-2$: $-5=-3B$, $B=\frac53$.`,
        r`**Integre:** $\frac43\ln|x-1|+\frac53\ln|x+2|+C$.`,
      ],
      pitfalls: [r`Errar o sinal de $B$: $-5=-3B$ dá $B=+\frac53$.`],
      takeaway: r`**Frações parciais com fatores lineares distintos:** substitua as raízes para achar cada coeficiente direto.`,
    },
    "1.3": {
      check: r`Calcule $\displaystyle\int\frac{dx}{x^2+2x+5}`,
      steps: [
        r`**O denominador não tem raízes reais** ($\Delta=4-20<0$). Complete o quadrado: $x^2+2x+5=(x+1)^2+4$.`,
        r`**$u=x+1$:** $\int\frac{du}{u^2+4}$.`,
        r`**Fórmula $\int\frac{du}{u^2+a^2}=\frac1a\operatorname{arctg}\frac ua$:** $\frac12\operatorname{arctg}\frac{x+1}2+C$.`,
      ],
      pitfalls: [r`Tentar frações parciais com raízes complexas.`],
      takeaway: r`**Quadrática irredutível embaixo:** complete o quadrado e use $\operatorname{arctg}$.`,
    },
    "1.4": {
      check: r`Calcule $\displaystyle\int\frac{x^2}{\sqrt{9-x^2}}`,
      steps: [
        r`**$\sqrt{9-x^2}$ → $x=3\sen\theta$:** $dx=3\cos\theta\,d\theta$, $\sqrt{9-9\sen^2\theta}=3\cos\theta$.`,
        r`**Substitua:** $\int\frac{9\sen^2\theta}{3\cos\theta}3\cos\theta\,d\theta=9\int\sen^2\theta\,d\theta$.`,
        r`**Arco duplo:** $9\cdot\frac{\theta-\sen\theta\cos\theta}2$.`,
        r`**Volte pelo triângulo:** $\sen\theta=\frac x3$, $\cos\theta=\frac{\sqrt{9-x^2}}3$, $\theta=\arcsen\frac x3$. Resultado: $\frac92\arcsen\frac x3-\frac{x\sqrt{9-x^2}}2+C$.`,
      ],
      pitfalls: [r`Esquecer de voltar $\sen\theta\cos\theta$ para $x$.`],
      takeaway: r`**$\sqrt{a^2-x^2}$ → $x=a\sen\theta$**, e volte com o triângulo de hipotenusa $a$.`,
    },
  },

  "integrais-improprias": {
    "0.0": {
      check: r`Calcule $\displaystyle\int_1^\infty\frac{dx}{x^2}`,
      steps: [
        r`**Imprópria: troque $\infty$ por $t$ e faça o limite.** $\int_1^t\frac{dx}{x^2}=\left[-\frac1x\right]_1^t=1-\frac1t$.`,
        r`**$t\to\infty$:** $\frac1t\to0$, então a integral vale $1$.`,
      ],
      pitfalls: [r`"Substituir $\infty$" diretamente sem escrever o limite.`],
      takeaway: r`**$\int_1^\infty\frac{dx}{x^p}$ converge para $p>1$** e vale $\frac1{p-1}$.`,
    },
    "0.1": {
      check: r`Calcule $\displaystyle\int_0^1\ln x\,dx`,
      steps: [
        r`**$\ln x\to-\infty$ em $0$:** é imprópria. Troque $0$ por $s$ e faça $s\to0^+$.`,
        r`**Primitiva:** $x\ln x-x$. Avalie: $(0-1)-(s\ln s-s)$.`,
        r`**$s\ln s\to0$** (L'Hôpital) e $s\to0$. Resultado: $-1$.`,
        r`**Sinal:** negativo porque $\ln x<0$ em $(0,1)$.`,
      ],
      pitfalls: [r`Achar que $0\cdot\ln0$ "não existe" e parar: é limite, e vale $0$.`],
      takeaway: r`**Função explode numa ponta:** imprópria do 2º tipo. Troque a ponta por $s$ e faça o limite.`,
    },
    "0.2": {
      check: r`Calcule $\displaystyle\int_0^\infty e^{-3x}\,dx`,
      steps: [
        r`**Primitiva:** $-\frac13e^{-3x}$.`,
        r`**Limite:** em $t\to\infty$, $e^{-3t}\to0$. Em $0$: $-\frac13$.`,
        r`**Resultado:** $0-\left(-\frac13\right)=\frac13$.`,
      ],
      pitfalls: [r`Esquecer o $\frac13$ (cadeia ao contrário).`],
      takeaway: r`**$\int_0^\infty e^{-ax}dx=\frac1a$** para $a>0$.`,
    },
    "0.3": {
      check: r`Decida se $\displaystyle\int_1^\infty\frac{dx}{\sqrt x}`,
      steps: [
        r`**É $\frac1{x^p}$ com $p=\frac12\le1$:** a regra diz que diverge.`,
        r`**Pela conta:** $\int_1^tx^{-1/2}dx=2\sqrt t-2\to\infty$.`,
      ],
      pitfalls: [r`Achar que converge porque $\frac1{\sqrt x}\to0$.`],
      takeaway: r`**No infinito, $\frac1{x^p}$ só converge se $p>1$.**`,
    },
    "0.4": {
      check: r`Calcule $\displaystyle\int_0^1\frac{dx}{\sqrt x}`,
      steps: [
        r`**Explode em $0$:** imprópria. Perto de zero a regra se inverte: $\int_0^1\frac{dx}{x^p}$ converge para $p<1$.`,
        r`**Conta:** $\left[2\sqrt x\right]_s^1=2-2\sqrt s\to2$.`,
      ],
      pitfalls: [r`Aplicar a regra do infinito ($p>1$) perto de zero.`],
      takeaway: r`**$\frac1{x^p}$:** no infinito converge com $p>1$; perto de zero, com $p<1$.`,
    },
    "1.0": {
      check: r`Calcule $\displaystyle\int_0^\infty\frac{dx}{1+x^2}`,
      steps: [
        r`**Primitiva:** $\operatorname{arctg}x$.`,
        r`**Limite:** $\operatorname{arctg}t\to\frac\pi2$ quando $t\to\infty$. Em $0$: $0$.`,
        r`**Resultado:** $\frac\pi2$.`,
      ],
      pitfalls: [r`Esquecer que $\operatorname{arctg}$ tem assíntota em $\frac\pi2$.`],
      takeaway: r`**$\operatorname{arctg}(\pm\infty)=\pm\frac\pi2$.**`,
    },
    "1.1": {
      check: r`Calcule $\displaystyle\int_2^\infty\frac{dx}{x^2-1}`,
      steps: [
        r`**Frações parciais:** $\frac1{x^2-1}=\frac12\left(\frac1{x-1}-\frac1{x+1}\right)$, primitiva $\frac12\ln\left|\frac{x-1}{x+1}\right|$.`,
        r`**No infinito:** $\frac{t-1}{t+1}\to1$, $\ln1=0$.`,
        r`**Em $2$:** $\frac12\ln\frac13=-\frac{\ln3}2$.`,
        r`**Resultado:** $0-\left(-\frac{\ln3}2\right)=\frac{\ln3}2$.`,
      ],
      pitfalls: [r`Separar em dois $\ln$ que vão a infinito cada um: junte num $\ln$ só antes do limite.`],
      takeaway: r`**Junte os logaritmos num quociente antes de mandar ao infinito.**`,
    },
    "1.2": {
      check: r`Calcule $\displaystyle\int_0^\infty xe^{-x^2}\,dx`,
      steps: [
        r`**Substituição $u=x^2$:** primitiva $-\frac12e^{-x^2}$.`,
        r`**No infinito:** $e^{-t^2}\to0$. Em $0$: $-\frac12$.`,
        r`**Resultado:** $\frac12$.`,
      ],
      pitfalls: [r`Esquecer o $\frac12$ da substituição.`],
      takeaway: r`**Imprópria com substituição:** ache a primitiva normalmente e depois faça o limite.`,
    },
    "1.3": {
      check: r`Calcule $\displaystyle\int_{-\infty}^0e^x\,dx`,
      steps: [
        r`**Troque $-\infty$ por $s$:** $\int_s^0e^xdx=1-e^s$.`,
        r`**$s\to-\infty$:** $e^s\to0$. Resultado: $1$.`,
      ],
      pitfalls: [r`Achar que $e^{-\infty}$ é $-\infty$: é $0$.`],
      takeaway: r`**$e^x\to0$ quando $x\to-\infty$.**`,
    },
    "1.4": {
      check: r`Calcule $\displaystyle\int_0^3\frac{dx}{(x-1)^{2/3}}`,
      steps: [
        r`**Perigo no meio:** em $x=1$ o denominador zera. Separe: $\int_0^1+\int_1^3$, cada uma como limite.`,
        r`**Primitiva:** $3(x-1)^{1/3}$, que é **contínua** em $1$ (vale $0$ lá). Então os dois limites existem.`,
        r`**Some:** $[3(x-1)^{1/3}]_0^1+[\ldots]_1^3=(0-3(-1))+(3\sqrt[3]2-0)=3+3\sqrt[3]2$.`,
      ],
      pitfalls: [r`Esquecer que $(-1)^{1/3}=-1$ (raiz cúbica de negativo existe).`],
      takeaway: r`**Ponto ruim dentro do intervalo:** separe ali. Expoente $\frac23<1$ perto do ponto → converge.`,
    },
  },

  "calculo-de-volumes": {
    "0.0": {
      check: r`Gire $y=x$, $0\le x\le2$, em torno do eixo $x$.`,
      steps: [
        r`**Discos:** cada fatia vertical girada é um disco de raio $f(x)$ e área $\pi f(x)^2$. $V=\pi\int f^2dx$.`,
        r`**Aqui $f=x$:** $\pi\int_0^2x^2dx=\pi\cdot\frac83$.`,
        r`**Confira:** é um cone de raio $2$ e altura $2$: $\frac13\pi\cdot4\cdot2=\frac{8\pi}3$ ✓.`,
      ],
      pitfalls: [r`Esquecer de elevar ao quadrado.`],
      takeaway: r`**Discos em torno do eixo $x$:** $V=\pi\int_a^bf(x)^2dx$.`,
    },
    "0.1": {
      check: r`Gire $y=\sqrt x$, $0\le x\le4$, em torno do eixo $x$.`,
      steps: [
        r`**$f^2=x$:** $V=\pi\int_0^4x\,dx=\pi\cdot8=8\pi$.`,
      ],
      pitfalls: [r`Integrar $\sqrt x$ em vez de $(\sqrt x)^2$.`],
      takeaway: r`**Raiz ao quadrado simplifica:** discos com $\sqrt{\ldots}$ costumam dar contas fáceis.`,
    },
    "0.2": {
      check: r`Gire $y=x^2$, $0\le x\le1$, em torno do eixo $x$.`,
      steps: [
        r`**$f^2=x^4$:** $V=\pi\int_0^1x^4dx=\frac\pi5$.`,
      ],
      pitfalls: [r`Usar $x^2$ (sem elevar).`],
      takeaway: r`**Discos:** raio $=f(x)$, área $=\pi f(x)^2$.`,
    },
    "0.3": {
      check: r`Gire $y=e^x$, $0\le x\le1$, em torno do eixo $x$.`,
      steps: [
        r`**$f^2=(e^x)^2=e^{2x}$.**`,
        r`**$V=\pi\int_0^1e^{2x}dx=\pi\left[\frac{e^{2x}}2\right]_0^1=\frac{\pi(e^2-1)}2$.**`,
      ],
      pitfalls: [r`Escrever $(e^x)^2=e^{x^2}$.`],
      takeaway: r`**$(e^x)^2=e^{2x}$**, não $e^{x^2}$.`,
    },
    "0.4": {
      check: r`Gire $y=\frac1x$, $1\le x\le2$, em torno do eixo $x$.`,
      steps: [
        r`**$f^2=\frac1{x^2}$:** $V=\pi\int_1^2x^{-2}dx=\pi\left[-\frac1x\right]_1^2=\pi\left(-\frac12+1\right)=\frac\pi2$.`,
      ],
      pitfalls: [r`Integrar $\frac1x$ (dá $\ln$) em vez de $\frac1{x^2}$.`],
      takeaway: r`**Eleve ao quadrado antes de integrar:** muda tudo.`,
    },
    "1.0": {
      check: r`A região entre $y=x$ e $y=x^2$ gira em torno do eixo $x$.`,
      steps: [
        r`**Região com buraco → arruelas:** raio externo $R$ (curva mais longe do eixo) e interno $r$ (mais perto). Em $[0,1]$, $x\ge x^2$: $R=x$, $r=x^2$.`,
        r`**Área da arruela:** $\pi(R^2-r^2)$. $V=\pi\int_0^1(x^2-x^4)dx$.`,
        r`**Conta:** $\pi\left(\frac13-\frac15\right)=\frac{2\pi}{15}$.`,
      ],
      pitfalls: [r`Fazer $\pi\int(R-r)^2$: é $R^2-r^2$, não $(R-r)^2$.`],
      takeaway: r`**Arruelas:** $V=\pi\int(R^2-r^2)\,dx$.`,
    },
    "1.1": {
      check: r`A região entre $y=\sqrt x$ e $y=x^2$ gira em torno do eixo $x$.`,
      steps: [
        r`**Cruzamentos:** $\sqrt x=x^2$ em $0$ e $1$. Entre eles, $\sqrt x\ge x^2$: $R=\sqrt x$, $r=x^2$.`,
        r`**$V=\pi\int_0^1(x-x^4)dx=\pi\left(\frac12-\frac15\right)=\frac{3\pi}{10}$.**`,
      ],
      pitfalls: [r`Trocar $R$ e $r$ e achar volume negativo.`],
      takeaway: r`**Ache os cruzamentos e veja qual curva está mais longe do eixo.**`,
    },
    "1.2": {
      check: r`A região sob $y=x$, $0\le x\le1$, gira em torno do eixo $y$.`,
      steps: [
        r`**Eixo vertical com $y=f(x)$ → cascas:** raio $x$, altura $f(x)=x$.`,
        r`**$V=2\pi\int_0^1x\cdot x\,dx=\frac{2\pi}3$.**`,
        r`**Confira:** é um cilindro ($\pi$) menos um cone ($\frac\pi3$) ✓.`,
      ],
      pitfalls: [r`Usar discos com $\pi\int x^2dx$: isso é a rotação em torno do eixo $x$.`],
      takeaway: r`**Cascas:** $V=2\pi\int(\text{raio})(\text{altura})\,dx$.`,
    },
    "1.3": {
      check: r`Use discos para mostrar que a bola de raio $R$`,
      steps: [
        r`**A bola é o semicírculo $y=\sqrt{R^2-x^2}$ girado em torno do eixo $x$.**`,
        r`**Discos:** $f^2=R^2-x^2$. $V=\pi\int_{-R}^R(R^2-x^2)dx$.`,
        r`**Conta:** $\pi\left[R^2x-\frac{x^3}3\right]_{-R}^R=\pi\left(2R^3-\frac{2R^3}3\right)=\frac43\pi R^3$.`,
      ],
      pitfalls: [r`Integrar só de $0$ a $R$ (é meia bola).`],
      takeaway: r`**Bola = semicírculo girado.** Fórmulas de geometria saem de integrais de discos.`,
    },
    "1.4": {
      check: r`A região sob $y=4-x^2$, acima do eixo $x$`,
      steps: [
        r`**Limites:** $4-x^2\ge0$ para $-2\le x\le2$.`,
        r`**Discos:** $V=\pi\int_{-2}^2(4-x^2)^2dx=\pi\int_{-2}^2(16-8x^2+x^4)dx$.`,
        r`**Simetria (par):** $2\pi\int_0^2(\ldots)=2\pi\left(32-\frac{64}3+\frac{32}5\right)=\frac{512\pi}{15}$.`,
      ],
      pitfalls: [r`Esquecer de expandir $(4-x^2)^2$ corretamente.`],
      takeaway: r`**Integrando par em intervalo simétrico:** $2\int_0^a$, contas mais limpas.`,
    },
  },

  "comprimento-de-arco": {
    "0.0": {
      check: r`Ache o comprimento de $y=2x+1$ de $x=0$ a $x=3$.`,
      steps: [
        r`**Fórmula:** $L=\int_a^b\sqrt{1+f'^2}\,dx$. Aqui $f'=2$: $\sqrt{1+4}=\sqrt5$, constante.`,
        r`**$L=\int_0^3\sqrt5\,dx=3\sqrt5$.**`,
        r`**Confira com Pitágoras:** vai de $(0,1)$ a $(3,7)$: $\sqrt{9+36}=\sqrt{45}=3\sqrt5$ ✓.`,
      ],
      pitfalls: [r`Esquecer o $1+$ dentro da raiz.`],
      takeaway: r`**$L=\int\sqrt{1+f'^2}\,dx$.** Para retas, bate com a distância entre pontos.`,
    },
    "0.1": {
      check: r`Ache o comprimento de $y=x^{3/2}$ de $x=0$ a $x=4$.`,
      steps: [
        r`**$f'=\frac32x^{1/2}$**, $f'^2=\frac94x$.`,
        r`**$L=\int_0^4\sqrt{1+\frac94x}\,dx$.** Substituição $u=1+\frac94x$, $du=\frac94dx$.`,
        r`**Integral:** $\frac49\cdot\frac23u^{3/2}=\frac8{27}u^{3/2}$, de $u=1$ a $u=10$.`,
        r`**Resultado:** $\frac8{27}(10\sqrt{10}-1)\approx9{,}07$.`,
      ],
      pitfalls: [r`Esquecer o $\frac49$ da substituição.`],
      takeaway: r`**$y=x^{3/2}$ é a curva "boa" de comprimento:** $1+f'^2$ fica linear e a raiz se integra fácil.`,
    },
    "0.2": {
      check: r`Ache o comprimento de $y=3x-2$ de $x=1$ a $x=5$.`,
      steps: [
        r`**$f'=3$:** $\sqrt{1+9}=\sqrt{10}$.`,
        r`**$L=4\sqrt{10}$** (comprimento do intervalo vezes $\sqrt{10}$).`,
      ],
      pitfalls: [r`Usar $5$ como comprimento do intervalo: é $5-1=4$.`],
      takeaway: r`**Reta de inclinação $m$:** $L=(b-a)\sqrt{1+m^2}$.`,
    },
    "0.3": {
      check: r`Use a fórmula do comprimento no segmento de $(0,0)$ a $(3,4)$.`,
      steps: [
        r`**A reta é $y=\frac43x$**, $f'=\frac43$.`,
        r`**$\sqrt{1+\frac{16}9}=\sqrt{\frac{25}9}=\frac53$.**`,
        r`**$L=3\cdot\frac53=5$**, exatamente o que Pitágoras dá.`,
      ],
      pitfalls: [r`Achar que a fórmula da integral e Pitágoras "competem": a integral generaliza Pitágoras.`],
      takeaway: r`**A fórmula do comprimento é Pitágoras em pedacinhos:** $ds=\sqrt{dx^2+dy^2}$.`,
    },
    "0.4": {
      check: r`Qual é o comprimento do arco de raio $2$`,
      steps: [
        r`**Definição de radiano:** comprimento do arco $=R\theta$.`,
        r`**Conta:** $2\cdot\frac\pi3=\frac{2\pi}3$.`,
      ],
      pitfalls: [r`Usar o ângulo em graus ($60$).`],
      takeaway: r`**Arco de círculo:** $s=R\theta$, com $\theta$ em radianos.`,
    },
    "1.0": {
      check: r`Ache o comprimento de $y=\dfrac{x^2}4-\dfrac{\ln x}2`,
      steps: [
        r`**$f'=\frac x2-\frac1{2x}$.** Produto dos dois termos: $\frac14$, constante.`,
        r`**Quadrado perfeito:** $1+f'^2=\frac{x^2}4+\frac12+\frac1{4x^2}=\left(\frac x2+\frac1{2x}\right)^2$.`,
        r`**$L=\int_1^e\left(\frac x2+\frac1{2x}\right)dx=\left[\frac{x^2}4+\frac{\ln x}2\right]_1^e=\frac{e^2-1}4+\frac12=\frac{e^2+1}4$.**`,
      ],
      pitfalls: [r`Expandir e não reconhecer o quadrado.`],
      takeaway: r`**$f'=a-b$ com $ab$ constante ⟹ $1+f'^2=(a+b)^2$**: o sinal do meio troca.`,
    },
    "1.1": {
      check: r`Ache o comprimento de $y=\frac23(x-1)^{3/2}$`,
      steps: [
        r`**$f'=\frac23\cdot\frac32(x-1)^{1/2}=\sqrt{x-1}$.**`,
        r`**$1+f'^2=1+(x-1)=x$.** A raiz é $\sqrt x$.`,
        r`**$L=\int_1^4\sqrt x\,dx=\frac23(8-1)=\frac{14}3$.**`,
      ],
      pitfalls: [r`Errar a derivada (o $\frac23$ e o $\frac32$ se cancelam).`],
      takeaway: r`**Muitas curvas de prova são escolhidas para que $1+f'^2$ simplifique.** Procure isso.`,
    },
    "1.2": {
      check: r`Ache o comprimento de $y=\dfrac{x^2}2-\dfrac{\ln x}4`,
      steps: [
        r`**$f'=x-\frac1{4x}$**, e $x\cdot\frac1{4x}=\frac14$.`,
        r`**Quadrado perfeito:** $1+f'^2=\left(x+\frac1{4x}\right)^2$.`,
        r`**$L=\int_1^2\left(x+\frac1{4x}\right)dx=\left[\frac{x^2}2+\frac{\ln x}4\right]_1^2=\frac32+\frac{\ln2}4$.**`,
      ],
      pitfalls: [r`Esquecer o termo com $\ln$ na primitiva.`],
      takeaway: r`**Mesmo truque:** troque o sinal do meio e tire a raiz.`,
    },
    "1.3": {
      check: r`Ache o comprimento de $y=\dfrac{x^3}6+\dfrac1{2x}`,
      steps: [
        r`**$f'=\frac{x^2}2-\frac1{2x^2}$**; o produto $\frac{x^2}2\cdot\frac1{2x^2}=\frac14$.`,
        r`**$1+f'^2=\left(\frac{x^2}2+\frac1{2x^2}\right)^2$.**`,
        r`**$L=\left[\frac{x^3}6-\frac1{2x}\right]_1^2=\left(\frac43-\frac14\right)-\left(\frac16-\frac12\right)=\frac{13}{12}+\frac13=\frac{17}{12}$.**`,
      ],
      pitfalls: [r`Errar o sinal da primitiva de $\frac1{2x^2}$: é $-\frac1{2x}$.`],
      takeaway: r`**Quadrado perfeito de novo:** é o padrão das questões de comprimento.`,
    },
    "1.4": {
      check: r`Ache o comprimento de $y=\ln(\sec x)$`,
      steps: [
        r`**$f'=\frac{\sec x\tg x}{\sec x}=\tg x$.**`,
        r`**$1+\tg^2x=\sec^2x$**, raiz $\sec x$ (positivo em $[0,\frac\pi3]$).`,
        r`**$L=\int_0^{\pi/3}\sec x\,dx=\ln|\sec x+\tg x|\Big|_0^{\pi/3}=\ln(2+\sqrt3)-\ln1$.**`,
      ],
      pitfalls: [r`Não lembrar $\int\sec x\,dx=\ln|\sec x+\tg x|$.`],
      takeaway: r`**$1+\tg^2=\sec^2$:** a raiz some com curvas como $\ln(\sec x)$.`,
    },
  },
};
