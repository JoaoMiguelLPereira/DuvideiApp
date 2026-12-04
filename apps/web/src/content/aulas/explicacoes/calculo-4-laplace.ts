import type { LessonNotes } from "./types";

/** Cálculo 4 (UFRJ), aplicações de EDOs e transformada de Laplace: explicações de todos os níveis. */
const r = String.raw;

export const calculo4LaplaceNotes: LessonNotes = {
  "aplicacao-de-edo-de-segunda-ordem": {
    "0.0": {
      check: r`Massa de $1$ kg, mola com $k=4$ N/m`,
      steps: [
        r`**Modelo:** $mx''+kx=0\Rightarrow x''+\frac kmx=0$. Frequência natural $\omega_0=\sqrt{\frac km}=2$ rad/s.`,
        r`**Período:** $T=\frac{2\pi}{\omega_0}=\pi$ s.`,
      ],
      pitfalls: [r`Usar $\omega_0=\frac km=4$ (falta a raiz).`],
      takeaway: r`**Massa-mola:** $\omega_0=\sqrt{k/m}$, $T=2\pi\sqrt{m/k}$.`,
    },
    "0.1": {
      check: r`$x''+9x=0$, $x(0)=0{,}1$, $x'(0)=0$.`,
      steps: [
        r`**Geral:** $x=A\cos3t+B\sen3t$.`,
        r`**$x(0)=A=0{,}1$; $x'(0)=3B=0$.**`,
        r`**Solução:** $0{,}1\cos3t$ (solto do repouso a $0{,}1$ m).`,
      ],
      pitfalls: [r`Esquecer o fator $3$ ao derivar.`],
      takeaway: r`**Soltar do repouso** ($x'(0)=0$) dá só cosseno.`,
    },
    "0.2": {
      check: r`Classifique $x''+2x'+x=0`,
      steps: [
        r`**Discriminante $c^2-4mk$:** $>0$ super, $=0$ crítico, $<0$ sub.`,
        r`**$4-4=0$:** criticamente amortecido (volta ao repouso o mais rápido possível, sem oscilar).`,
      ],
      pitfalls: [r`Confundir os nomes das três situações.`],
      takeaway: r`**Classificação pelo sinal de $c^2-4mk$** (o $\Delta$ da característica).`,
    },
    "0.3": {
      check: r`Classifique $x''+x'+x=0`,
      steps: [
        r`**$1-4=-3<0$:** raízes complexas. Subamortecido: oscila com amplitude decaindo.`,
      ],
      pitfalls: [r`Achar que "amortecido" significa que não oscila.`],
      takeaway: r`**Sub:** oscila e decai. **Crítico:** não oscila, retorno mais rápido. **Super:** não oscila, retorno lento.`,
    },
    "0.4": {
      check: r`Classifique $x''+5x'+4x=0`,
      steps: [
        r`**$25-16=9>0$:** raízes reais $-1$ e $-4$. Superamortecido.`,
      ],
      pitfalls: [r`Errar $4mk$ (aqui $m=1$, $k=4$).`],
      takeaway: r`**$\Delta>0$ ⟹ superamortecido.**`,
    },
    "1.0": {
      check: r`Solução particular de $y''+y=3`,
      steps: [
        r`**Lado direito constante → tente $y_p=A$.** Então $y_p''=0$ e $A=3$.`,
      ],
      pitfalls: [r`Somar a homogênea quando pediram só a particular.`],
      takeaway: r`**Coeficientes a determinar:** chute com a mesma forma do lado direito.`,
    },
    "1.1": {
      check: r`Solução particular de $y''-y=e^{2x}`,
      steps: [
        r`**Tente $Ae^{2x}$** ($2$ não é raiz da característica $r^2-1$).`,
        r`**Substitua:** $4Ae^{2x}-Ae^{2x}=e^{2x}\Rightarrow A=\frac13$.`,
      ],
      pitfalls: [r`Tentar $Axe^{2x}$ sem necessidade.`],
      takeaway: r`**$e^{ax}$ à direita:** tente $Ae^{ax}$, se $a$ não for raiz.`,
    },
    "1.2": {
      check: r`Solução particular de $y''+y=x`,
      steps: [
        r`**Polinômio de grau 1 → tente $Ax+B$.** $y_p''=0$.`,
        r`**$Ax+B=x$:** $A=1$, $B=0$. $y_p=x$.`,
      ],
      pitfalls: [r`Tentar só $Ax$ (às vezes falta o termo constante).`],
      takeaway: r`**Polinômio à direita:** tente polinômio completo do mesmo grau.`,
    },
    "1.3": {
      check: r`Massa de $2$ kg, mola $k=8$ N/m. Que amortecimento`,
      steps: [
        r`**Crítico:** $c^2=4mk=64$, $c=8$ N·s/m.`,
      ],
      pitfalls: [r`Esquecer a raiz.`],
      takeaway: r`**Amortecimento crítico:** $c=2\sqrt{mk}$.`,
    },
    "1.4": {
      check: r`Circuito RLC com $L=1$ H`,
      steps: [
        r`**Analogia:** $Lq''+Rq'+\frac1Cq=0$ é como massa-mola com $m=L$, $c=R$, $k=\frac1C$.`,
        r`**$R^2-\frac{4L}C=4-4=0$:** criticamente amortecido.`,
      ],
      pitfalls: [r`Usar $C$ no lugar de $\frac1C$.`],
      takeaway: r`**RLC ↔ massa-mola:** $L\leftrightarrow m$, $R\leftrightarrow c$, $\frac1C\leftrightarrow k$.`,
    },
    "2.0": {
      check: r`Solução particular de $y''+4y=\cos x`,
      steps: [
        r`**Tente $A\cos x$** (sem termo em seno porque não há $y'$; e $\pm i$ não são raízes de $r^2+4$).`,
        r`**$-A\cos x+4A\cos x=\cos x$:** $A=\frac13$.`,
      ],
      pitfalls: [r`Tentar $A\cos2x$ (a frequência da particular é a do lado direito).`],
      takeaway: r`**Forçamento senoidal:** particular com a frequência do forçamento.`,
    },
    "2.1": {
      check: r`Solução geral de $y''-3y'+2y=4`,
      steps: [
        r`**Homogênea:** $r^2-3r+2=(r-1)(r-2)$: $c_1e^x+c_2e^{2x}$.`,
        r`**Particular constante:** $2A=4$, $A=2$.`,
        r`**Geral:** $c_1e^x+c_2e^{2x}+2$.`,
      ],
      pitfalls: [r`Esquecer de somar a particular.`],
      takeaway: r`**Geral = homogênea + particular.**`,
    },
    "2.2": {
      check: r`Solução particular de $y''+4y=\sen2t`,
      steps: [
        r`**Ressonância:** $\sen2t$ já é solução da homogênea ($r=\pm2i$). O chute normal dá $0=\sen2t$.`,
        r`**Multiplique por $t$:** $y_p=t(A\cos2t+B\sen2t)$. Substituindo: $A=-\frac14$, $B=0$.`,
        r`**$y_p=-\frac t4\cos2t$:** amplitude cresce sem limite.`,
      ],
      pitfalls: [r`Usar $A\sen2t$ e achar contradição.`],
      takeaway: r`**Forçamento na frequência natural ⟹ ressonância:** multiplique o chute por $t$.`,
    },
    "2.3": {
      check: r`Em $x''+2x'+5x=0$, qual a frequência`,
      steps: [
        r`**$r=-1\pm2i$:** $x=e^{-t}(\ldots\cos2t+\ldots\sen2t)$.`,
        r`**Leitura:** a parte imaginária é a frequência ($2$ rad/s); a real, a taxa de decaimento ($e^{-t}$).`,
      ],
      pitfalls: [r`Dizer que a frequência é $\sqrt5$ (essa é a natural, sem amortecimento).`],
      takeaway: r`**Raízes $\alpha\pm\beta i$:** $\beta$ = frequência amortecida, $\alpha$ = decaimento.`,
    },
    "2.4": {
      check: r`Solução particular de $y''+y=e^x`,
      steps: [
        r`**Tente $Ae^x$:** $Ae^x+Ae^x=e^x$, $A=\frac12$.`,
      ],
      pitfalls: [r`Esquecer que $(e^x)''=e^x$.`],
      takeaway: r`**$e^{ax}$ à direita:** $y_p=\frac{e^{ax}}{p(a)}$, com $p$ o polinômio característico (se $p(a)\ne0$).`,
    },
    "3.0": {
      check: r`Solução particular de $y''-y=e^x`,
      steps: [
        r`**$1$ é raiz de $r^2-1$:** $Ae^x$ não serve (dá $0$). Tente $Axe^x$.`,
        r`**$(xe^x)''=(x+2)e^x$:** $A(x+2)e^x-Axe^x=2Ae^x=e^x$, $A=\frac12$.`,
      ],
      pitfalls: [r`Insistir em $Ae^x$.`],
      takeaway: r`**Chute coincide com a homogênea? Multiplique por $x$** (ou $x^2$ se a raiz for dupla).`,
    },
    "3.1": {
      check: r`Pêndulo simples de $1$ m`,
      steps: [
        r`**Pequenas oscilações:** $\sen\theta\approx\theta$, então $\theta''+\frac gL\theta=0$.`,
        r`**$\omega=\sqrt{g/L}$, $T=2\pi\sqrt{L/g}=2\pi\sqrt{1/9{,}8}\approx2{,}0$ s.**`,
      ],
      pitfalls: [r`Achar que a massa influencia (não aparece).`],
      takeaway: r`**Pêndulo:** $T=2\pi\sqrt{L/g}$, independe da massa e da amplitude (se pequena).`,
    },
    "3.2": {
      check: r`Amplitude da resposta permanente de $x''+4x=3\cos t`,
      steps: [
        r`**Tente $A\cos t$:** $-A+4A=3$, $A=1$.`,
        r`**Em geral:** com forçamento $F_0\cos\omega t$, a amplitude é $\frac{F_0}{|\omega_0^2-\omega^2|}$; cresce quando $\omega\to\omega_0$.`,
      ],
      pitfalls: [r`Confundir com a amplitude da homogênea (que depende das condições iniciais).`],
      takeaway: r`**Amplitude forçada:** $\frac{F_0}{|\omega_0^2-\omega^2|}$ (sem amortecimento).`,
    },
    "3.3": {
      check: r`$y''+y=1$, $y(0)=0$, $y'(0)=0$.`,
      steps: [
        r`**Geral:** $c_1\cos x+c_2\sen x+1$.`,
        r`**Condições:** $c_1+1=0$, $c_2=0$.`,
        r`**Solução:** $1-\cos x$.`,
      ],
      pitfalls: [r`Aplicar as condições só na homogênea, antes de somar a particular.`],
      takeaway: r`**Condições iniciais sempre na solução geral completa.**`,
    },
    "3.4": {
      check: r`Variação de parâmetros: $y''+y=\sec x`,
      steps: [
        r`**$\sec x$ não tem chute de coeficientes a determinar.** Variação de parâmetros: $y_p=-y_1\int\frac{y_2g}W+y_2\int\frac{y_1g}W$.`,
        r`**$y_1=\cos x$, $y_2=\sen x$, $W=1$.**`,
        r`**Integrais:** $\int\sen x\sec x=\int\tg x=-\ln|\cos x|$; $\int\cos x\sec x=x$.`,
        r`**$y_p=\cos x\ln|\cos x|+x\sen x$.**`,
      ],
      pitfalls: [r`Errar os sinais da fórmula.`],
      takeaway: r`**Variação de parâmetros:** funciona para qualquer $g$, mas exige integrar.`,
    },
  },

  "calculo-de-transformadas-de-funcoes-1": {
    "0.0": {
      check: r`$\mathcal L\{1\}$.`,
      steps: [
        r`**Definição:** $\mathcal L\{f\}=\int_0^\infty e^{-st}f(t)dt$.`,
        r`**$\int_0^\infty e^{-st}dt=\left[-\frac{e^{-st}}s\right]_0^\infty=\frac1s$** (para $s>0$).`,
      ],
      pitfalls: [r`Esquecer a condição $s>0$.`],
      takeaway: r`**$\mathcal L\{1\}=\frac1s$.**`,
    },
    "0.1": {
      check: r`$\mathcal L\{t\}$.`,
      steps: [
        r`**Tabela:** $\mathcal L\{t^n\}=\frac{n!}{s^{n+1}}$. Com $n=1$: $\frac1{s^2}$.`,
      ],
      pitfalls: [r`Escrever $\frac1s$.`],
      takeaway: r`**$\mathcal L\{t^n\}=\frac{n!}{s^{n+1}}$.**`,
    },
    "0.2": {
      check: r`$\mathcal L\{e^{3t}\}$.`,
      steps: [
        r`**$\int_0^\infty e^{-(s-3)t}dt=\frac1{s-3}$**, se $s>3$.`,
      ],
      pitfalls: [r`Escrever $\frac1{s+3}$.`],
      takeaway: r`**$\mathcal L\{e^{at}\}=\frac1{s-a}$**, $s>a$.`,
    },
    "0.3": {
      check: r`$\mathcal L\{\sen2t\}$.`,
      steps: [
        r`**Tabela:** $\mathcal L\{\sen bt\}=\frac b{s^2+b^2}$. Com $b=2$: $\frac2{s^2+4}$.`,
      ],
      pitfalls: [r`Trocar com a do cosseno (que tem $s$ no numerador).`],
      takeaway: r`**Seno: $b$ em cima. Cosseno: $s$ em cima.**`,
    },
    "0.4": {
      check: r`$\mathcal L\{\cos5t\}$.`,
      steps: [
        r`**$\frac s{s^2+b^2}$ com $b=5$:** $\frac s{s^2+25}$.`,
      ],
      pitfalls: [r`Escrever $s^2+5$.`],
      takeaway: r`**$\mathcal L\{\cos bt\}=\frac s{s^2+b^2}$.**`,
    },
    "1.0": {
      check: r`$\mathcal L\{3+2t^2\}$.`,
      steps: [
        r`**Linearidade:** $3\mathcal L\{1\}+2\mathcal L\{t^2\}=\frac3s+2\cdot\frac2{s^3}=\frac3s+\frac4{s^3}$.`,
      ],
      pitfalls: [r`Esquecer o $2!$ de $t^2$.`],
      takeaway: r`**Laplace é linear.**`,
    },
    "1.1": {
      check: r`$\mathcal L\{e^{-t}+4\}$.`,
      steps: [
        r`**Linearidade:** $\frac1{s+1}+\frac4s$.`,
      ],
      pitfalls: [r`Errar o sinal: $a=-1$ dá $s+1$.`],
      takeaway: r`**$e^{-at}\to\frac1{s+a}$.**`,
    },
    "1.2": {
      check: r`$\mathcal L\{\senh2t\}$.`,
      steps: [
        r`**$\operatorname{senh}2t=\frac{e^{2t}-e^{-2t}}2$.**`,
        r`**Transforme:** $\frac12\left(\frac1{s-2}-\frac1{s+2}\right)=\frac12\cdot\frac4{s^2-4}=\frac2{s^2-4}$.`,
      ],
      pitfalls: [r`Usar $s^2+4$ (isso é o seno).`],
      takeaway: r`**$\mathcal L\{\operatorname{senh}bt\}=\frac b{s^2-b^2}$, $\mathcal L\{\cosh bt\}=\frac s{s^2-b^2}$.**`,
    },
    "1.3": {
      check: r`$\mathcal L\{\cos^2t\}$.`,
      steps: [
        r`**Reduza a potência:** $\cos^2t=\frac{1+\cos2t}2$.`,
        r`**Transforme:** $\frac1{2s}+\frac s{2(s^2+4)}$.`,
      ],
      pitfalls: [r`Elevar a transformada ao quadrado (não vale).`],
      takeaway: r`**$\mathcal L\{f^2\}\ne(\mathcal L\{f\})^2$:** use identidades primeiro.`,
    },
    "1.4": {
      check: r`Pela definição, para quais $s$ existe`,
      steps: [
        r`**$\int_0^\infty e^{-(s-a)t}dt$:** converge só se o expoente for negativo, $s-a>0$.`,
        r`**$s>a$.**`,
      ],
      pitfalls: [r`Esquecer que a transformada pode não existir para todo $s$.`],
      takeaway: r`**A transformada vive num semiplano $s>a$.**`,
    },
    "2.0": {
      check: r`$\mathcal L\{t^3-4t+1\}$.`,
      steps: [
        r`**Termo a termo:** $\frac{3!}{s^4}-4\cdot\frac1{s^2}+\frac1s=\frac6{s^4}-\frac4{s^2}+\frac1s$.`,
      ],
      pitfalls: [r`Esquecer o fatorial em $t^3$.`],
      takeaway: r`**Polinômios:** linearidade + tabela de $t^n$.`,
    },
    "2.1": {
      check: r`$\mathcal L\{\sen t\cos t\}$.`,
      steps: [
        r`**Arco duplo:** $\sen t\cos t=\frac12\sen2t$.`,
        r`**$\frac12\cdot\frac2{s^2+4}=\frac1{s^2+4}$.**`,
      ],
      pitfalls: [r`Multiplicar as transformadas de seno e cosseno.`],
      takeaway: r`**Produto de trigonométricas:** transforme em soma antes.`,
    },
    "2.2": {
      check: r`$\mathcal L\{(t+1)^2\}$.`,
      steps: [
        r`**Expanda:** $t^2+2t+1$.`,
        r`**$\frac2{s^3}+\frac2{s^2}+\frac1s$.**`,
      ],
      pitfalls: [r`Usar deslocamento ($t+1$ não é deslocamento em $t$ de Laplace).`],
      takeaway: r`**Expanda polinômios antes de transformar.**`,
    },
    "2.3": {
      check: r`Calcule $\mathcal L\{t\}$ pela definição.`,
      steps: [
        r`**$\int_0^\infty te^{-st}dt$, partes:** $u=t$, $dv=e^{-st}dt$, $v=-\frac{e^{-st}}s$.`,
        r`**$\left[-\frac{te^{-st}}s\right]_0^\infty+\frac1s\int_0^\infty e^{-st}dt$.** O primeiro termo é $0$ (exponencial vence); o segundo, $\frac1s\cdot\frac1s$.`,
        r`**Resultado:** $\frac1{s^2}$.`,
      ],
      pitfalls: [r`Achar que $te^{-st}$ no infinito "não dá para saber".`],
      takeaway: r`**Pela definição:** integral imprópria com partes; termos de fronteira no infinito somem para $s>0$.`,
    },
    "2.4": {
      check: r`$\mathcal L\{e^{t^2}\}$ existe?`,
      steps: [
        r`**Precisa de ordem exponencial:** $|f|\le Me^{at}$ para algum $a$.`,
        r`**$e^{t^2}$ cresce mais rápido que qualquer $e^{at}$:** o integrando $e^{t^2-st}\to\infty$. Não existe.`,
      ],
      pitfalls: [r`Achar que toda função tem transformada.`],
      takeaway: r`**Laplace existe para funções de ordem exponencial** (e contínuas por partes).`,
    },
    "3.0": {
      check: r`Mostre que $\mathcal L\{\sen at\}`,
      steps: [
        r`**Euler:** $\sen at=\frac{e^{iat}-e^{-iat}}{2i}$.`,
        r`**Transforme cada exponencial:** $\frac1{2i}\left(\frac1{s-ia}-\frac1{s+ia}\right)$.`,
        r`**Junte:** $\frac1{2i}\cdot\frac{2ia}{s^2+a^2}=\frac a{s^2+a^2}$.`,
      ],
      pitfalls: [r`Errar $(s-ia)(s+ia)=s^2+a^2$.`],
      takeaway: r`**Seno e cosseno via exponenciais complexas:** evita duas integrações por partes.`,
    },
    "3.1": {
      check: r`$\mathcal L\{\sqrt t\}$.`,
      steps: [
        r`**Generalização com Gama:** $\mathcal L\{t^\nu\}=\frac{\Gamma(\nu+1)}{s^{\nu+1}}$.`,
        r`**$\nu=\frac12$:** $\Gamma\left(\frac32\right)=\frac{\sqrt\pi}2$. Resultado $\frac{\sqrt\pi}{2s^{3/2}}$.`,
      ],
      pitfalls: [r`Tentar usar $n!$ com $n$ fracionário.`],
      takeaway: r`**$\Gamma(n+1)=n!$** generaliza o fatorial; $\Gamma\left(\frac12\right)=\sqrt\pi$.`,
    },
    "3.2": {
      check: r`$\mathcal L\{\cosh at\}`,
      steps: [
        r`**$\cosh at=\frac{e^{at}+e^{-at}}2$.**`,
        r`**$\frac12\left(\frac1{s-a}+\frac1{s+a}\right)=\frac12\cdot\frac{2s}{s^2-a^2}=\frac s{s^2-a^2}$.**`,
      ],
      pitfalls: [r`Confundir com o cosseno ($s^2+a^2$).`],
      takeaway: r`**Hiperbólicas:** sinal de menos no denominador.`,
    },
    "3.3": {
      check: r`$\mathcal L\{\sen^2t\}`,
      steps: [
        r`**$\sen^2t=\frac{1-\cos2t}2$.**`,
        r`**$\frac12\left(\frac1s-\frac s{s^2+4}\right)=\frac12\cdot\frac{s^2+4-s^2}{s(s^2+4)}=\frac2{s(s^2+4)}$.**`,
      ],
      pitfalls: [r`Errar o MMC na hora de juntar.`],
      takeaway: r`**Potências de seno/cosseno:** reduza com arco duplo.`,
    },
    "3.4": {
      check: r`$f(t)=1$ para $0\le t<2$ e $0$ depois`,
      steps: [
        r`**A função zera depois de $2$:** a integral vai só até $2$.`,
        r`**$\int_0^2e^{-st}dt=\frac{1-e^{-2s}}s$.**`,
        r`**Outra forma:** $f=1-u(t-2)$, e $\frac1s-\frac{e^{-2s}}s$ dá o mesmo.`,
      ],
      pitfalls: [r`Integrar até $\infty$.`],
      takeaway: r`**Funções por partes:** integre só onde não são zero, ou escreva com degraus $u(t-a)$.`,
    },
  },

  "calculo-de-transformadas-de-funcoes-2": {
    "0.0": {
      check: r`$\mathcal L\{e^{2t}\sen3t\}`,
      steps: [
        r`**1º deslocamento:** $\mathcal L\{e^{at}f\}=F(s-a)$.`,
        r`**$F=\frac3{s^2+9}$, troque $s$ por $s-2$:** $\frac3{(s-2)^2+9}$.`,
      ],
      pitfalls: [r`Trocar por $s+2$.`],
      takeaway: r`**Multiplicar por $e^{at}$ ⟺ trocar $s$ por $s-a$.**`,
    },
    "0.1": {
      check: r`$\mathcal L\{te^t\}`,
      steps: [
        r`**$\mathcal L\{t\}=\frac1{s^2}$; desloque com $a=1$:** $\frac1{(s-1)^2}$.`,
      ],
      pitfalls: [r`Multiplicar as transformadas $\frac1{s^2}\cdot\frac1{s-1}$.`],
      takeaway: r`**Exponencial multiplicando: desloque, não multiplique.**`,
    },
    "0.2": {
      check: r`$\mathcal L\{u(t-3)\}`,
      steps: [
        r`**Degrau ligando em $t=3$:** $\int_3^\infty e^{-st}dt=\frac{e^{-3s}}s$.`,
      ],
      pitfalls: [r`Esquecer o $\frac1s$.`],
      takeaway: r`**$\mathcal L\{u(t-a)\}=\frac{e^{-as}}s$.**`,
    },
    "0.3": {
      check: r`$\mathcal L\{f'\}$ em termos de $F`,
      steps: [
        r`**Partes:** $\int_0^\infty e^{-st}f'dt=\left[e^{-st}f\right]_0^\infty+s\int_0^\infty e^{-st}f\,dt$.`,
        r`**O termo no infinito some; em $0$ fica $-f(0)$.** Resultado: $sF-f(0)$.`,
      ],
      pitfalls: [r`Esquecer o $-f(0)$.`],
      takeaway: r`**Derivada vira multiplicação por $s$** (menos o valor inicial). É por isso que Laplace resolve EDOs.`,
    },
    "0.4": {
      check: r`$\mathcal L\{e^{-t}\cos2t\}`,
      steps: [
        r`**$\frac s{s^2+4}$ com $s\to s+1$:** $\frac{s+1}{(s+1)^2+4}$.`,
      ],
      pitfalls: [r`Trocar só o $s$ do denominador e esquecer o do numerador.`],
      takeaway: r`**Desloque todo $s$, inclusive o do numerador.**`,
    },
    "1.0": {
      check: r`$\mathcal L\{t\sen t\}`,
      steps: [
        r`**Multiplicar por $t$ ⟺ $-\frac d{ds}$:** $\mathcal L\{tf\}=-F'(s)$.`,
        r`**$-\frac d{ds}\frac1{s^2+1}=\frac{2s}{(s^2+1)^2}$.**`,
      ],
      pitfalls: [r`Esquecer o sinal de menos.`],
      takeaway: r`**$\mathcal L\{t^nf\}=(-1)^nF^{(n)}(s)$.**`,
    },
    "1.1": {
      check: r`$\mathcal L\{t^2e^{3t}\}`,
      steps: [
        r`**$\mathcal L\{t^2\}=\frac2{s^3}$, desloque $a=3$:** $\frac2{(s-3)^3}$.`,
      ],
      pitfalls: [r`Derivar duas vezes (funciona, mas é mais longo).`],
      takeaway: r`**$t^ne^{at}\to\frac{n!}{(s-a)^{n+1}}$.**`,
    },
    "1.2": {
      check: r`$\mathcal L\{(t-2)u(t-2)\}`,
      steps: [
        r`**2º deslocamento:** $\mathcal L\{f(t-a)u(t-a)\}=e^{-as}F(s)$.`,
        r`**$f(t)=t$, $a=2$:** $e^{-2s}\cdot\frac1{s^2}$.`,
      ],
      pitfalls: [r`Achar que é $\mathcal L\{t\}$ deslocado em $s$.`],
      takeaway: r`**Atrasar no tempo ⟺ multiplicar por $e^{-as}$.**`,
    },
    "1.3": {
      check: r`$\mathcal L\{y''\}$ em termos de $Y`,
      steps: [
        r`**Aplique $\mathcal L\{f'\}=sF-f(0)$ a $f=y'$:** $s\mathcal L\{y'\}-y'(0)$.`,
        r`**E $\mathcal L\{y'\}=sY-y(0)$:** $s^2Y-sy(0)-y'(0)$.`,
      ],
      pitfalls: [r`Esquecer o $s$ multiplicando $y(0)$.`],
      takeaway: r`**$\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.**`,
    },
    "1.4": {
      check: r`$\mathcal L\{t\cos2t\}`,
      steps: [
        r`**$-\frac d{ds}\frac s{s^2+4}$:** quociente: $-\frac{(s^2+4)-s\cdot2s}{(s^2+4)^2}=\frac{s^2-4}{(s^2+4)^2}$.`,
      ],
      pitfalls: [r`Errar o sinal final.`],
      takeaway: r`**$t\cdot f$:** derive $F$ e troque o sinal.`,
    },
    "2.0": {
      check: r`$\mathcal L\{u(t-1)e^t\}`,
      steps: [
        r`**Para usar o 2º deslocamento, escreva em $t-1$:** $e^t=e\cdot e^{t-1}$.`,
        r`**$e\cdot e^{-s}\cdot\frac1{s-1}=\frac{e^{-(s-1)}}{s-1}$.**`,
      ],
      pitfalls: [r`Usar $e^{-s}\mathcal L\{e^t\}$ sem ajustar ($f$ precisa estar em $t-a$).`],
      takeaway: r`**$\mathcal L\{g(t)u(t-a)\}=e^{-as}\mathcal L\{g(t+a)\}$.**`,
    },
    "2.1": {
      check: r`$f(t)=t$ para $0\le t<2$ e $0$ depois. Calcule $F`,
      steps: [
        r`**Com degraus:** $f=t-t\,u(t-2)$.`,
        r`**Escreva o segundo em $t-2$:** $t=(t-2)+2$, então $t\,u(t-2)=(t-2)u(t-2)+2u(t-2)$.`,
        r`**Transforme:** $\frac1{s^2}-e^{-2s}\left(\frac1{s^2}+\frac2s\right)$.`,
      ],
      pitfalls: [r`Transformar $t\,u(t-2)$ como $e^{-2s}\frac1{s^2}$ (falta o $+2$).`],
      takeaway: r`**Desligar uma função em $t=a$:** subtraia $f\cdot u(t-a)$ e reescreva em $t-a$.`,
    },
    "2.2": {
      check: r`$\mathcal L\{e^t\,t\sen t\}`,
      steps: [
        r`**Sem a exponencial:** $\mathcal L\{t\sen t\}=\frac{2s}{(s^2+1)^2}$.`,
        r`**Desloque $s\to s-1$:** $\frac{2(s-1)}{((s-1)^2+1)^2}$.`,
      ],
      pitfalls: [r`Fazer o deslocamento antes da derivada e confundir as contas.`],
      takeaway: r`**Combine regras:** primeiro a parte sem $e^{at}$, depois desloque.`,
    },
    "2.3": {
      check: r`$\mathcal L\left\{\int_0^t\sen\tau\,d\tau\right\}`,
      steps: [
        r`**Integral no tempo ⟺ dividir por $s$:** $\mathcal L\left\{\int_0^tf\right\}=\frac{F}s$.`,
        r`**$\frac1{s(s^2+1)}$.**`,
      ],
      pitfalls: [r`Multiplicar por $s$ (isso é derivada).`],
      takeaway: r`**Derivar: $\times s$. Integrar: $\div s$.**`,
    },
    "2.4": {
      check: r`$\mathcal L\{\sen t\cdot u(t-\pi)\}`,
      steps: [
        r`**Escreva em $t-\pi$:** $\sen t=-\sen(t-\pi)$.`,
        r`**2º deslocamento:** $-e^{-\pi s}\cdot\frac1{s^2+1}$.`,
      ],
      pitfalls: [r`Esquecer o sinal de menos da identidade.`],
      takeaway: r`**Use identidades trigonométricas para escrever em $t-a$.**`,
    },
    "3.0": {
      check: r`$\mathcal L\left\{\dfrac{\sen t}{t}\right\}`,
      steps: [
        r`**Dividir por $t$ ⟺ integrar em $s$:** $\mathcal L\left\{\frac ft\right\}=\int_s^\infty F(\sigma)d\sigma$.`,
        r`**$\int_s^\infty\frac{d\sigma}{\sigma^2+1}=\frac\pi2-\operatorname{arctg}s=\operatorname{arctg}\frac1s$.**`,
      ],
      pitfalls: [r`Dividir $F$ por $s$.`],
      takeaway: r`**$\frac ft\to\int_s^\infty F$.** (Em $s=0$: $\int_0^\infty\frac{\sen t}t=\frac\pi2$.)`,
    },
    "3.1": {
      check: r`Onda quadrada de período $2`,
      steps: [
        r`**Periódica de período $T$:** $F=\frac1{1-e^{-Ts}}\int_0^Te^{-st}f\,dt$.`,
        r`**Um período:** $\int_0^1e^{-st}dt=\frac{1-e^{-s}}s$.`,
        r`**Simplifique:** $1-e^{-2s}=(1-e^{-s})(1+e^{-s})$, então $F=\frac1{s(1+e^{-s})}$.`,
      ],
      pitfalls: [r`Integrar até $\infty$ em vez de um período.`],
      takeaway: r`**Periódicas:** transforme só um período e divida por $1-e^{-Ts}$.`,
    },
    "3.2": {
      check: r`$\mathcal L\{\delta(t-a)\}`,
      steps: [
        r`**Propriedade da delta:** $\int g(t)\delta(t-a)dt=g(a)$.`,
        r`**Com $g=e^{-st}$:** $e^{-as}$.`,
      ],
      pitfalls: [r`Esquecer que a delta "seleciona" o valor em $a$.`],
      takeaway: r`**$\mathcal L\{\delta(t-a)\}=e^{-as}$**; $\mathcal L\{\delta\}=1$.`,
    },
    "3.3": {
      check: r`$\mathcal L\{te^{-2t}\cos t\}`,
      steps: [
        r`**$\mathcal L\{e^{-2t}\cos t\}=\frac{s+2}{(s+2)^2+1}$.**`,
        r`**Multiplicar por $t$:** $-\frac d{ds}$. Com $w=s+2$: $-\frac d{dw}\frac w{w^2+1}=\frac{w^2-1}{(w^2+1)^2}$.`,
        r`**Volte:** $\frac{(s+2)^2-1}{((s+2)^2+1)^2}$.`,
      ],
      pitfalls: [r`Esquecer que $\frac{dw}{ds}=1$ (então derivar em $w$ é o mesmo).`],
      takeaway: r`**Use uma variável auxiliar ($w=s+2$) para não se perder nas contas.**`,
    },
    "3.4": {
      check: r`$\mathcal L\left\{\int_0^t(t-\tau)e^\tau d\tau\right\}`,
      steps: [
        r`**Convolução:** $(f*g)(t)=\int_0^tf(t-\tau)g(\tau)d\tau$. Aqui $f=t$, $g=e^t$.`,
        r`**Teorema:** $\mathcal L\{f*g\}=FG=\frac1{s^2}\cdot\frac1{s-1}$.`,
      ],
      pitfalls: [r`Tentar calcular a integral primeiro.`],
      takeaway: r`**Convolução no tempo ⟺ produto em $s$.**`,
    },
  },

  "transformadas-inversas": {
    "0.0": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{s^3}\right\}`,
      steps: [
        r`**Tabela:** $\frac{n!}{s^{n+1}}\leftrightarrow t^n$. Com $s^3$, $n=2$: precisa de $2!$ em cima.`,
        r`**Ajuste:** $\frac1{s^3}=\frac12\cdot\frac{2}{s^3}\to\frac{t^2}2$.`,
      ],
      pitfalls: [r`Responder $t^2$ (esquecer o $\frac12$).`],
      takeaway: r`**Inversa:** ajuste constantes para casar com a tabela.`,
    },
    "0.1": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{s+4}\right\}`,
      steps: [
        r`**$\frac1{s-a}\leftrightarrow e^{at}$, com $a=-4$:** $e^{-4t}$.`,
      ],
      pitfalls: [r`Responder $e^{4t}$.`],
      takeaway: r`**Polo em $s=a$ ⟹ $e^{at}$.**`,
    },
    "0.2": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{5}{s^2+25}\right\}`,
      steps: [
        r`**$\frac b{s^2+b^2}\leftrightarrow\sen bt$, com $b=5$:** $\sen5t$.`,
      ],
      pitfalls: [r`Achar que é cosseno.`],
      takeaway: r`**Constante em cima → seno.**`,
    },
    "0.3": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{s}{s^2+9}\right\}`,
      steps: [
        r`**$\frac s{s^2+b^2}\leftrightarrow\cos bt$, $b=3$:** $\cos3t$.`,
      ],
      pitfalls: [r`Usar $b=9$.`],
      takeaway: r`**$s$ em cima → cosseno.**`,
    },
    "0.4": {
      check: r`$\mathcal L^{-1}\left\{\dfrac2s-\dfrac3{s^2}\right\}`,
      steps: [
        r`**Linearidade:** $2\cdot1-3\cdot t=2-3t$.`,
      ],
      pitfalls: [r`Esquecer que $\frac1{s^2}\to t$.`],
      takeaway: r`**A inversa também é linear.**`,
    },
    "1.0": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{s(s+1)}\right\}`,
      steps: [
        r`**Frações parciais:** $\frac1s-\frac1{s+1}$.`,
        r`**Inversa:** $1-e^{-t}$.`,
      ],
      pitfalls: [r`Inverter cada fator e multiplicar.`],
      takeaway: r`**Produto de fatores em $s$:** frações parciais e depois tabela.`,
    },
    "1.1": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{(s-1)(s-2)}\right\}`,
      steps: [
        r`**$\frac A{s-1}+\frac B{s-2}$:** em $s=1$, $A=-1$; em $s=2$, $B=1$.`,
        r`**Inversa:** $e^{2t}-e^t$.`,
      ],
      pitfalls: [r`Trocar os sinais de $A$ e $B$.`],
      takeaway: r`**"Cover-up":** para achar $A$ de $\frac A{s-a}$, cubra $(s-a)$ e substitua $s=a$.`,
    },
    "1.2": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{s+1}{s^2+4}\right\}`,
      steps: [
        r`**Separe:** $\frac s{s^2+4}+\frac1{s^2+4}$.`,
        r`**Ajuste a segunda:** $\frac12\cdot\frac2{s^2+4}$.`,
        r`**Inversa:** $\cos2t+\frac12\sen2t$.`,
      ],
      pitfalls: [r`Esquecer o $\frac12$ no seno.`],
      takeaway: r`**$\frac{as+b}{s^2+\omega^2}$:** parte com $s$ → cosseno; constante → seno (ajuste $\omega$).`,
    },
    "1.3": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{(s-2)^2+1}\right\}`,
      steps: [
        r`**É $\frac1{s^2+1}$ com $s\to s-2$:** sen $t$ vezes $e^{2t}$.`,
        r`**Inversa:** $e^{2t}\sen t$.`,
      ],
      pitfalls: [r`Esquecer a exponencial.`],
      takeaway: r`**$(s-a)$ no lugar de $s$ ⟹ multiplique a inversa por $e^{at}$.**`,
    },
    "1.4": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{(s-3)^2}\right\}`,
      steps: [
        r`**$\frac1{s^2}\leftrightarrow t$; deslocado:** $te^{3t}$.`,
      ],
      pitfalls: [r`Responder $e^{3t}$ (isso é $\frac1{s-3}$).`],
      takeaway: r`**Polo duplo ⟹ fator $t$.**`,
    },
    "2.0": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{s+3}{s^2+2s+5}\right\}`,
      steps: [
        r`**Complete o quadrado:** $s^2+2s+5=(s+1)^2+4$.`,
        r`**Escreva o numerador em $s+1$:** $s+3=(s+1)+2$.`,
        r`**Separe:** $\frac{s+1}{(s+1)^2+4}+\frac2{(s+1)^2+4}\to e^{-t}\cos2t+e^{-t}\sen2t$.`,
      ],
      pitfalls: [r`Não ajustar o numerador para $s+1$.`],
      takeaway: r`**Denominador sem raízes reais:** complete o quadrado e ajuste o numerador ao mesmo deslocamento.`,
    },
    "2.1": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{s^2(s+1)}\right\}`,
      steps: [
        r`**Fator repetido $s^2$:** $\frac As+\frac B{s^2}+\frac C{s+1}$.`,
        r`**$1=As(s+1)+B(s+1)+Cs^2$.** $s=0$: $B=1$. $s=-1$: $C=1$. Coeficiente de $s^2$: $A+C=0$, $A=-1$.`,
        r`**Inversa:** $-1+t+e^{-t}$.`,
      ],
      pitfalls: [r`Esquecer o termo $\frac As$.`],
      takeaway: r`**Polo repetido:** um termo para cada potência.`,
    },
    "2.2": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{e^{-2s}}{s^2}\right\}`,
      steps: [
        r`**$e^{-as}F$ ⟺ $f(t-a)u(t-a)$.**`,
        r`**$F=\frac1{s^2}\to t$:** $(t-2)u(t-2)$.`,
      ],
      pitfalls: [r`Escrever $t\,u(t-2)$ (não deslocar o $t$).`],
      takeaway: r`**$e^{-as}$ ⟹ atrase a função inteira e ligue em $t=a$.**`,
    },
    "2.3": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{s}{(s^2+1)(s^2+4)}\right\}`,
      steps: [
        r`**Frações parciais em $s^2$:** $\frac s{(s^2+1)(s^2+4)}=\frac13\left(\frac s{s^2+1}-\frac s{s^2+4}\right)$.`,
        r`**Confira:** juntando, o numerador é $\frac13\cdot3s=s$ ✓.`,
        r`**Inversa:** $\frac{\cos t-\cos2t}3$.`,
      ],
      pitfalls: [r`Usar numeradores constantes nos fatores quadráticos.`],
      takeaway: r`**Dois fatores $s^2+a^2$, $s^2+b^2$:** truque $\frac1{(s^2+a^2)(s^2+b^2)}=\frac1{b^2-a^2}\left(\frac1{s^2+a^2}-\frac1{s^2+b^2}\right)$.`,
    },
    "2.4": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{2s-1}{s^2-s-6}\right\}`,
      steps: [
        r`**Fatore:** $(s-3)(s+2)$.`,
        r`**Cover-up:** $A=\frac{2\cdot3-1}{3+2}=1$; $B=\frac{2(-2)-1}{-2-3}=1$.`,
        r`**Inversa:** $e^{3t}+e^{-2t}$.`,
      ],
      pitfalls: [r`Errar os sinais no cover-up.`],
      takeaway: r`**Raízes reais distintas → soma de exponenciais.**`,
    },
    "3.0": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{(s^2+1)^2}\right\}`,
      steps: [
        r`**$\frac1{(s^2+1)^2}=\frac1{s^2+1}\cdot\frac1{s^2+1}$:** inversa é a convolução $\sen t*\sen t$.`,
        r`**$\int_0^t\sen\tau\sen(t-\tau)d\tau$:** com produto em soma, $\frac12\int_0^t[\cos(2\tau-t)-\cos t]d\tau=\frac{\sen t-t\cos t}2$.`,
      ],
      pitfalls: [r`Achar que é $\sen^2t$.`],
      takeaway: r`**Produto em $s$ ⟹ convolução no tempo.**`,
    },
    "3.1": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{e^{-s}}{s(s+1)}\right\}`,
      steps: [
        r`**Sem o $e^{-s}$:** $1-e^{-t}$.`,
        r`**Com o $e^{-s}$:** troque $t$ por $t-1$ e ligue em $1$: $\left(1-e^{-(t-1)}\right)u(t-1)$.`,
      ],
      pitfalls: [r`Esquecer de deslocar dentro da exponencial.`],
      takeaway: r`**Inverta sem o $e^{-as}$, depois atrase.**`,
    },
    "3.2": {
      check: r`$\mathcal L^{-1}\left\{\ln\dfrac{s+1}{s-1}\right\}`,
      steps: [
        r`**$\ln$ não está na tabela, mas sua derivada sim:** $\mathcal L\{tf\}=-F'$.`,
        r`**$F'=\frac1{s+1}-\frac1{s-1}$**, então $tf=\mathcal L^{-1}\{-F'\}=e^t-e^{-t}$.`,
        r`**$f=\frac{e^t-e^{-t}}t=\frac{2\operatorname{senh}t}t$.**`,
      ],
      pitfalls: [r`Errar o sinal de $-F'$.`],
      takeaway: r`**$F$ com $\ln$ ou $\operatorname{arctg}$:** derive e use $\mathcal L\{tf\}=-F'$.`,
    },
    "3.3": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{s(s^2+4)}\right\}`,
      steps: [
        r`**Frações parciais:** $\frac14\left(\frac1s-\frac s{s^2+4}\right)$.`,
        r`**Inversa:** $\frac{1-\cos2t}4$.`,
        r`**Ou:** divisão por $s$ = integrar $\frac12\sen2t$ de $0$ a $t$.`,
      ],
      pitfalls: [r`Esquecer o $\frac14$.`],
      takeaway: r`**$\frac Fs$ ⟹ $\int_0^tf$:** alternativa às frações parciais.`,
    },
    "3.4": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{s^2+1}{s^3}\right\}`,
      steps: [
        r`**Divida termo a termo:** $\frac1s+\frac1{s^3}$.`,
        r`**Inversa:** $1+\frac{t^2}2$.`,
      ],
      pitfalls: [r`Tentar frações parciais desnecessárias.`],
      takeaway: r`**Denominador monômio: divida termo a termo.**`,
    },
  },

  "transformadas-topicos-adicionais": {
    "0.0": {
      check: r`$\mathcal L\{\delta(t)\}`,
      steps: [
        r`**$\mathcal L\{\delta(t-a)\}=e^{-as}$ com $a=0$:** $1$.`,
      ],
      pitfalls: [r`Responder $0$.`],
      takeaway: r`**$\mathcal L\{\delta\}=1$:** o impulso contém "todas as frequências" igualmente.`,
    },
    "0.1": {
      check: r`Calcule $1*1$.`,
      steps: [
        r`**Definição:** $\int_0^t1\cdot1\,d\tau=t$.`,
        r`**Confere:** $\frac1s\cdot\frac1s=\frac1{s^2}\to t$.`,
      ],
      pitfalls: [r`Achar que $1*1=1$ (convolução não é produto).`],
      takeaway: r`**Convolução ≠ produto comum.**`,
    },
    "0.2": {
      check: r`Quanto vale $\mathcal L\{f*g\}`,
      steps: [
        r`**Teorema da convolução:** $\mathcal L\{f*g\}=F(s)G(s)$.`,
      ],
      pitfalls: [r`Confundir com $\mathcal L\{fg\}$ (não é $FG$).`],
      takeaway: r`**Convolução no tempo = produto em $s$.**`,
    },
    "0.3": {
      check: r`Se $F=\dfrac{1}{s(s+2)}$, quanto vale $\lim_{t\to\infty}f(t)`,
      steps: [
        r`**Valor final:** $\lim_{t\to\infty}f=\lim_{s\to0}sF$ (se o limite existe).`,
        r`**$sF=\frac1{s+2}\to\frac12$.**`,
        r`**Confere:** $f=\frac12(1-e^{-2t})\to\frac12$.`,
      ],
      pitfalls: [r`Fazer $s\to\infty$.`],
      takeaway: r`**Final: $s\to0$. Inicial: $s\to\infty$.** Sempre de $sF$.`,
    },
    "0.4": {
      check: r`Se $F=\dfrac{3s+1}{s^2+4}$, quanto vale $f(0^+)`,
      steps: [
        r`**Valor inicial:** $f(0^+)=\lim_{s\to\infty}sF=\lim\frac{3s^2+s}{s^2+4}=3$.`,
        r`**Confere:** $f=3\cos2t+\frac12\sen2t$, $f(0)=3$.`,
      ],
      pitfalls: [r`Esquecer de multiplicar por $s$.`],
      takeaway: r`**Valor inicial:** $\lim_{s\to\infty}sF(s)$.`,
    },
    "1.0": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{s(s-1)}\right\}$ por convolução.`,
      steps: [
        r`**$\frac1s\cdot\frac1{s-1}$:** inversa $1*e^t=\int_0^te^\tau d\tau=e^t-1$.`,
      ],
      pitfalls: [r`Errar a ordem da integral (aqui não importa: convolução é comutativa).`],
      takeaway: r`**$1*f=\int_0^tf$.**`,
    },
    "1.1": {
      check: r`Calcule $t*\sen t`,
      steps: [
        r`**Passe para $s$:** $\frac1{s^2}\cdot\frac1{s^2+1}$.`,
        r`**Frações parciais:** $\frac1{s^2}-\frac1{s^2+1}\to t-\sen t$.`,
      ],
      pitfalls: [r`Integrar por partes direto (funciona, mas é mais longo).`],
      takeaway: r`**Convolução difícil? Transforme, multiplique e inverta.**`,
    },
    "1.2": {
      check: r`$\mathcal L\{\delta(t-2)\}`,
      steps: [
        r`**$e^{-as}$ com $a=2$:** $e^{-2s}$.`,
      ],
      pitfalls: [r`Colocar um $\frac1s$ (isso é do degrau).`],
      takeaway: r`**Delta: $e^{-as}$. Degrau: $\frac{e^{-as}}s$.**`,
    },
    "1.3": {
      check: r`Dente de serra de período $1`,
      steps: [
        r`**Um período:** $\int_0^1te^{-st}dt$, por partes: $\frac{1-e^{-s}}{s^2}-\frac{e^{-s}}s$.`,
        r`**Fórmula das periódicas:** divida por $1-e^{-s}$.`,
      ],
      pitfalls: [r`Esquecer o termo de fronteira na integração por partes.`],
      takeaway: r`**Periódica:** $F=\frac{1}{1-e^{-Ts}}\int_0^Te^{-st}f\,dt$.`,
    },
    "1.4": {
      check: r`Calcule $\sen t*\cos t`,
      steps: [
        r`**Em $s$:** $\frac1{s^2+1}\cdot\frac s{s^2+1}=\frac s{(s^2+1)^2}$.`,
        r`**Reconheça:** $\mathcal L\{t\sen t\}=\frac{2s}{(s^2+1)^2}$, então a inversa é $\frac{t\sen t}2$.`,
      ],
      pitfalls: [r`Achar que é $\sen t\cos t$.`],
      takeaway: r`**Lembre-se das transformadas de $t\sen t$ e $t\cos t$:** aparecem muito em ressonância.`,
    },
    "2.0": {
      check: r`$y'+y=\delta(t-1)$, $y(0)=0`,
      steps: [
        r`**Transforme:** $sY+Y=e^{-s}$, $Y=\frac{e^{-s}}{s+1}$.`,
        r`**Inversa:** $\frac1{s+1}\to e^{-t}$, atrasado: $e^{-(t-1)}u(t-1)$.`,
        r`**Leitura:** nada até $t=1$; o impulso dá um salto a $1$ e depois decai.`,
      ],
      pitfalls: [r`Esquecer o $u(t-1)$.`],
      takeaway: r`**Impulso em $t=a$:** a resposta "liga" em $a$.`,
    },
    "2.1": {
      check: r`Resolva $y(t)=1+\int_0^ty(\tau)d\tau`,
      steps: [
        r`**Equação integral:** transforme. $Y=\frac1s+\frac Ys$.`,
        r`**Isole:** $Y\left(1-\frac1s\right)=\frac1s\Rightarrow Y=\frac1{s-1}$.`,
        r`**$y=e^t$.** (Confere: $1+(e^t-1)=e^t$.)`,
      ],
      pitfalls: [r`Esquecer que a integral vira $\frac Ys$.`],
      takeaway: r`**Laplace resolve equações integrais de convolução.**`,
    },
    "2.2": {
      check: r`$\mathcal L^{-1}\left\{\dfrac{1}{(s^2+1)^2}\right\}$ por convolução.`,
      steps: [
        r`**$\sen t*\sen t=\int_0^t\sen\tau\sen(t-\tau)d\tau$.**`,
        r`**Produto em soma:** $\sen A\sen B=\frac12[\cos(A-B)-\cos(A+B)]$. Integrando: $\frac{\sen t-t\cos t}2$.`,
      ],
      pitfalls: [r`Errar a identidade de produto em soma.`],
      takeaway: r`**Convolução de senos: use produto em soma.**`,
    },
    "2.3": {
      check: r`O teorema do valor final vale para $F=\dfrac{1}{s^2+1}`,
      steps: [
        r`**Condição:** os polos de $sF$ devem estar no semiplano esquerdo.`,
        r`**$sF=\frac s{s^2+1}$ tem polos em $\pm i$** (eixo imaginário): não vale.`,
        r`**De fato:** $f=\sen t$ não tem limite. A fórmula daria $0$, errado.`,
      ],
      pitfalls: [r`Aplicar a fórmula sem verificar a condição.`],
      takeaway: r`**Valor final só vale se $f$ realmente converge** (polos de $sF$ com parte real negativa).`,
    },
    "2.4": {
      check: r`Resolva $y(t)=t-\int_0^t(t-\tau)y(\tau)d\tau`,
      steps: [
        r`**A integral é $t*y$:** transforma em $\frac Y{s^2}$.`,
        r`**$Y=\frac1{s^2}-\frac Y{s^2}\Rightarrow Y\frac{s^2+1}{s^2}=\frac1{s^2}\Rightarrow Y=\frac1{s^2+1}$.**`,
        r`**$y=\sen t$.**`,
      ],
      pitfalls: [r`Não reconhecer a convolução.`],
      takeaway: r`**$\int_0^tk(t-\tau)y(\tau)d\tau$ é convolução:** vira $KY$.`,
    },
    "3.0": {
      check: r`$y''+y=\delta(t-\pi)$`,
      steps: [
        r`**Transforme:** $(s^2+1)Y=e^{-\pi s}$, $Y=\frac{e^{-\pi s}}{s^2+1}$.`,
        r`**Inversa:** $\sen(t-\pi)u(t-\pi)$, e $\sen(t-\pi)=-\sen t$.`,
        r`**$y=-\sen t\,u(t-\pi)$:** parado até $\pi$, depois oscila (o "martelo" dá a partida).`,
      ],
      pitfalls: [r`Não simplificar $\sen(t-\pi)$.`],
      takeaway: r`**Impulso num oscilador em repouso:** gera oscilação a partir do instante do impulso.`,
    },
    "3.1": {
      check: r`Resposta ao impulso de $y''+3y'+2y=\delta(t)`,
      steps: [
        r`**Transforme:** $(s^2+3s+2)Y=1$, $Y=\frac1{(s+1)(s+2)}$. Essa é a **função de transferência** $H$.`,
        r`**Frações parciais:** $\frac1{s+1}-\frac1{s+2}$.`,
        r`**$h(t)=e^{-t}-e^{-2t}$.**`,
      ],
      pitfalls: [r`Esquecer que as condições são nulas.`],
      takeaway: r`**Resposta ao impulso $h=\mathcal L^{-1}\{H\}$**, com $H=\frac1{\text{polinômio característico}}$.`,
    },
    "3.2": {
      check: r`Transformada de $|\sen t|$`,
      steps: [
        r`**Periódica de período $\pi$** (em $[0,\pi]$ coincide com $\sen t$).`,
        r`**Um período:** $\int_0^\pi e^{-st}\sen t\,dt=\frac{1+e^{-\pi s}}{s^2+1}$.`,
        r`**Divida por $1-e^{-\pi s}$:** $\frac1{s^2+1}\cdot\frac{1+e^{-\pi s}}{1-e^{-\pi s}}=\frac1{s^2+1}\coth\frac{\pi s}2$.`,
      ],
      pitfalls: [r`Usar período $2\pi$.`],
      takeaway: r`**$\frac{1+e^{-x}}{1-e^{-x}}=\coth\frac x2$:** simplificação comum em periódicas.`,
    },
    "3.3": {
      check: r`Sabendo a resposta ao impulso $h$`,
      steps: [
        r`**Em $s$:** $Y=H\cdot F$.`,
        r`**Produto vira convolução:** $y=h*f=\int_0^th(\tau)f(t-\tau)d\tau$.`,
      ],
      pitfalls: [r`Escrever $y=h\cdot f$.`],
      takeaway: r`**Sistema linear:** conhecendo $h$, a resposta a qualquer entrada é $h*f$.`,
    },
    "3.4": {
      check: r`Calcule $\int_0^\infty e^{-2t}\sen t\,dt`,
      steps: [
        r`**Reconheça:** é a definição de $\mathcal L\{\sen t\}$ em $s=2$.`,
        r`**$\frac1{s^2+1}$ em $s=2$:** $\frac15$.`,
      ],
      pitfalls: [r`Fazer partes duas vezes (funciona, mas é lento).`],
      takeaway: r`**Integrais $\int_0^\infty e^{-st}f$ saem da tabela de Laplace.**`,
    },
  },
};
