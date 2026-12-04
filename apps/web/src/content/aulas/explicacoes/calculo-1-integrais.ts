import type { LessonNotes } from "./types";

/**
 * Cálculo 1 (UFRJ), segunda metade (integrais e aplicações): explicações
 * completas dos níveis "Nível de prova" (2) e "Desafio" (3).
 */
const r = String.raw;

export const calculo1IntegraisNotes: LessonNotes = {
  "teorema-fundamental-do-calculo": {
    "2.0": {
      check: r`Qual é o valor médio de $\sen x$`,
      steps: [
        r`**Valor médio de $f$ em $[a,b]$:** $\bar f=\frac1{b-a}\int_a^bf(x)\,dx$. É a altura do retângulo com a mesma área que a curva.`,
        r`**Integral:** $\int_0^\pi\sen x\,dx=[-\cos x]_0^\pi=-(-1)-(-1)=2$.`,
        r`**Divida pelo comprimento:** $\frac2\pi\approx0{,}64$. Faz sentido: o seno vai de $0$ a $1$ e volta.`,
      ],
      pitfalls: [
        r`Esquecer de dividir pelo comprimento do intervalo.`,
        r`Errar o sinal em $[-\cos x]_0^\pi$.`,
      ],
      takeaway: r`**Valor médio:** $\frac{1}{b-a}\int_a^bf$. Confira se o resultado fica entre o mínimo e o máximo da função.`,
    },
    "2.1": {
      check: r`Para $F(x)=\displaystyle\int_1^x\ln t\,dt$`,
      steps: [
        r`**Teorema Fundamental (1ª parte):** se $F(x)=\int_a^xf(t)\,dt$, então $F'(x)=f(x)$. Não precisa integrar!`,
        r`**Então** $F'(x)=\ln x$, e $F'(e)=\ln e=1$.`,
        r`**Derive de novo:** $F''(x)=(\ln x)'=\frac1x$.`,
      ],
      pitfalls: [
        r`Calcular a integral primeiro (dá certo, mas é trabalho à toa).`,
      ],
      takeaway: r`**Derivada de uma integral com limite $x$:** é o integrando calculado em $x$. Com limite $g(x)$: $f(g(x))\,g'(x)$.`,
    },
    "2.2": {
      check: r`Calcule $\displaystyle\int_0^{\pi/2}|\cos x-\sen x|`,
      steps: [
        r`**Módulo na integral: ache onde o de dentro troca de sinal.** $\cos x=\sen x$ em $x=\frac\pi4$. Antes, $\cos>\sen$; depois, $\sen>\cos$.`,
        r`**Separe:** $\int_0^{\pi/4}(\cos x-\sen x)\,dx+\int_{\pi/4}^{\pi/2}(\sen x-\cos x)\,dx$.`,
        r`**Primeira:** $[\sen x+\cos x]_0^{\pi/4}=\sqrt2-1$.`,
        r`**Segunda:** $[-\cos x-\sen x]_{\pi/4}^{\pi/2}=-1-(-\sqrt2)=\sqrt2-1$.`,
        r`**Soma:** $2\sqrt2-2$.`,
      ],
      pitfalls: [
        r`Integrar sem o módulo: dá $\int_0^{\pi/2}(\cos x-\sen x)dx=0$.`,
      ],
      takeaway: r`**$\int|f|$:** ache os zeros de $f$, separe o intervalo e, em cada pedaço, integre $f$ ou $-f$ (o que for positivo).`,
    },
    "2.3": {
      check: r`Ache a função contínua $f$ tal que`,
      steps: [
        r`**Derive os dois lados em $x$.** À esquerda, pelo Teorema Fundamental, sobra $f(x)$.`,
        r`**À direita, regra do produto:** $(x^2\sen x)'=2x\sen x+x^2\cos x$.`,
        r`**Logo** $f(x)=2x\sen x+x^2\cos x$.`,
      ],
      pitfalls: [
        r`Tentar "integrar de volta" em vez de derivar.`,
      ],
      takeaway: r`**Equação com $\int_a^xf$:** derive os dois lados para tirar a $f$ de dentro da integral.`,
    },
    "2.4": {
      check: r`Calcule a área entre $y=x^2$ e $y=4$`,
      steps: [
        r`**Onde se cruzam:** $x^2=4\Rightarrow x=\pm2$.`,
        r`**Quem está em cima:** entre $-2$ e $2$, a reta $y=4$ está acima da parábola.`,
        r`**Área = $\int(\text{cima}-\text{baixo})$:** $\int_{-2}^2(4-x^2)\,dx=\left[4x-\frac{x^3}3\right]_{-2}^2=\left(8-\frac83\right)-\left(-8+\frac83\right)=16-\frac{16}3=\frac{32}3$.`,
      ],
      pitfalls: [
        r`Integrar $x^2$ (só a parábola): isso é a área **abaixo** dela, não entre as curvas.`,
      ],
      takeaway: r`**Área entre curvas:** cruzamentos → limites; $\int(\text{cima}-\text{baixo})$. Use simetria para dobrar metade.`,
    },
    "3.0": {
      check: r`Calcule $\displaystyle\int_{-1}^{2}|x|\,dx`,
      steps: [
        r`**$|x|$ troca de fórmula em $0$:** $-x$ para $x<0$ e $x$ para $x\ge0$.`,
        r`**Separe:** $\int_{-1}^0(-x)\,dx=\left[-\frac{x^2}2\right]_{-1}^0=\frac12$ e $\int_0^2x\,dx=2$.`,
        r`**Soma:** $\frac52$. (Geometricamente: dois triângulos, de áreas $\frac12$ e $2$.)`,
      ],
      pitfalls: [
        r`Integrar $\frac{x^2}2$ de $-1$ a $2$ sem separar: dá $\frac32$, errado.`,
      ],
      takeaway: r`**Módulo → separe no zero.** Desenhe: muitas vezes a área sai por geometria.`,
    },
    "3.1": {
      check: r`Calcule $\displaystyle\lim_{x\to0}\frac1x\int_0^x\cos(t^2)`,
      steps: [
        r`**Forma $\frac00$:** a integral de $0$ a $0$ é zero e o $x$ também.`,
        r`**$\cos(t^2)$ não tem primitiva elementar, mas não precisa:** use L'Hôpital. A derivada de cima é (Teorema Fundamental) $\cos(x^2)$; a de baixo, $1$.`,
        r`**Limite:** $\cos0=1$.`,
        r`**Intuição:** $\frac1x\int_0^x$ é o valor médio de $\cos(t^2)$ em $[0,x]$, que tende ao valor em $0$.`,
      ],
      pitfalls: [
        r`Tentar achar a primitiva de $\cos(t^2)$.`,
      ],
      takeaway: r`**Limite com integral de limite variável:** L'Hôpital + Teorema Fundamental. A derivada da integral é o integrando.`,
    },
    "3.2": {
      check: r`Onde $F(x)=\displaystyle\int_0^x(t^2-4)\,dt$ tem mínimo local`,
      steps: [
        r`**$F'(x)=x^2-4$** (Teorema Fundamental).`,
        r`**Críticos:** $x=\pm2$.`,
        r`**Classifique com $F''=2x$:** em $2$, $F''=4>0$: mínimo local. Em $-2$, $F''<0$: máximo local.`,
      ],
      pitfalls: [
        r`Confundir os papéis: mínimo de $F$ é onde $F'$ passa de negativa a positiva.`,
      ],
      takeaway: r`**Extremos de $F(x)=\int_a^xf$:** os críticos são os zeros de $f$. $F$ cresce onde $f>0$.`,
    },
    "3.3": {
      check: r`Calcule $\displaystyle\int_0^2f(x)\,dx$ para $f(x)=x$`,
      steps: [
        r`**Função por partes → separe a integral na emenda $x=1$.**`,
        r`**Primeira parte:** $\int_0^1x\,dx=\frac12$.`,
        r`**Segunda:** $\int_1^2(2-x)\,dx=\left[2x-\frac{x^2}2\right]_1^2=2-\frac32=\frac12$.`,
        r`**Total:** $1$. É a área de um triângulo de base $2$ e altura $1$.`,
      ],
      pitfalls: [
        r`Usar uma fórmula só no intervalo todo.`,
      ],
      takeaway: r`**Integral de função por partes:** uma integral por pedaço, somadas.`,
    },
    "3.4": {
      check: r`Se $\displaystyle\int_0^xf(t)\,dt=e^{2x}-1$`,
      steps: [
        r`**Derive os dois lados:** à esquerda, $f(x)$; à direita, $2e^{2x}$.`,
        r`**Então** $f(x)=2e^{2x}$ e $f(1)=2e^2$.`,
        r`**Coerência:** em $x=0$, a integral é $0$ e $e^0-1=0$ ✓.`,
      ],
      pitfalls: [
        r`Esquecer a cadeia: $(e^{2x})'=2e^{2x}$.`,
      ],
      takeaway: r`**$\int_a^xf=G(x)$ ⟹ $f=G'$.** Confira que $G(a)=0$.`,
    },
  },

  "metodos-de-integracao-parte-1": {
    "2.0": {
      check: r`Calcule $\displaystyle\int e^x\sen x\,dx`,
      steps: [
        r`**Nenhuma das duas "some" ao derivar** ($e^x$ e $\sen x$ só se repetem). Faça partes duas vezes; a integral original vai **voltar**, e aí isolamos.`,
        r`**1ª vez** ($u=\sen x$, $dv=e^x\,dx$): $I=e^x\sen x-\int e^x\cos x\,dx$.`,
        r`**2ª vez** ($u=\cos x$, $dv=e^xdx$): $\int e^x\cos x\,dx=e^x\cos x+\int e^x\sen x\,dx=e^x\cos x+I$.`,
        r`**Substitua:** $I=e^x\sen x-e^x\cos x-I\Rightarrow2I=e^x(\sen x-\cos x)$.`,
        r`**Resultado:** $I=\frac{e^x(\sen x-\cos x)}2+C$. Derive para conferir.`,
      ],
      pitfalls: [
        r`Trocar a escolha de $u$ na segunda vez (aí desfaz a primeira e volta ao começo).`,
        r`Errar o sinal na segunda integração.`,
      ],
      takeaway: r`**$e^{ax}\sen(bx)$ ou $e^{ax}\cos(bx)$:** partes duas vezes, **mantendo o mesmo tipo de escolha**, e isole a integral que volta.`,
    },
    "2.1": {
      check: r`Calcule $\displaystyle\int x^2e^x\,dx`,
      steps: [
        r`**Escolha $u=x^2$** (some ao derivar duas vezes) e $dv=e^xdx$.`,
        r`**1ª vez:** $x^2e^x-\int2xe^x\,dx$.`,
        r`**2ª vez** ($u=x$): $\int xe^x\,dx=xe^x-e^x$.`,
        r`**Junte:** $x^2e^x-2(xe^x-e^x)=e^x(x^2-2x+2)+C$.`,
      ],
      pitfalls: [
        r`Escolher $u=e^x$: o polinômio aumenta de grau.`,
        r`Esquecer de distribuir o $-2$.`,
      ],
      takeaway: r`**Polinômio $\times$ $e^x$ (ou $\sen$, $\cos$):** $u=$ polinômio. Cada partes baixa um grau. (LIATE: Log, Inversa, Algébrica, Trig, Exp.)`,
    },
    "2.2": {
      check: r`Calcule $\displaystyle\int e^{\sqrt x}\,dx`,
      steps: [
        r`**Primeiro, tire a raiz do expoente:** $w=\sqrt x$, $x=w^2$, $dx=2w\,dw$.`,
        r`**Fica** $\int e^w\cdot2w\,dw=2\int we^w\,dw$.`,
        r`**Partes** ($u=w$): $\int we^wdw=we^w-e^w$.`,
        r`**Volte:** $2(w-1)e^w=2e^{\sqrt x}(\sqrt x-1)+C$.`,
      ],
      pitfalls: [
        r`Esquecer de trocar o $dx$.`,
        r`Não voltar para $x$.`,
      ],
      takeaway: r`**Raiz atrapalhando → substitua $w=\sqrt x$** (com $dx=2w\,dw$). Muitas vezes depois aparece um partes.`,
    },
    "2.3": {
      check: r`Calcule $\displaystyle\int x^3\sqrt{1+x^2}\,dx`,
      steps: [
        r`**Substituição $u=1+x^2$:** $du=2x\,dx$. Separe $x^3=x^2\cdot x$: o $x\,dx$ vira $\frac{du}2$ e o $x^2$ vira $u-1$.`,
        r`**Fica** $\frac12\int(u-1)\sqrt u\,du=\frac12\int\left(u^{3/2}-u^{1/2}\right)du$.`,
        r`**Integre:** $\frac12\left(\frac25u^{5/2}-\frac23u^{3/2}\right)=\frac{u^{5/2}}5-\frac{u^{3/2}}3$.`,
        r`**Volte:** $\frac{(1+x^2)^{5/2}}5-\frac{(1+x^2)^{3/2}}3+C$.`,
      ],
      pitfalls: [
        r`Deixar um $x^2$ "sobrando": escreva-o como $u-1$.`,
      ],
      takeaway: r`**Sobrou $x$ depois da substituição?** Escreva-o em termos de $u$ usando a própria troca ($x^2=u-1$).`,
    },
    "2.4": {
      check: r`Calcule $\displaystyle\int_1^ex^2\ln x\,dx`,
      steps: [
        r`**$\ln x$ é ruim de integrar, ótimo de derivar:** $u=\ln x$, $dv=x^2dx$. Então $du=\frac{dx}x$, $v=\frac{x^3}3$.`,
        r`**Partes:** $\frac{x^3\ln x}3-\int\frac{x^3}3\cdot\frac1x\,dx=\frac{x^3\ln x}3-\frac{x^3}9$.`,
        r`**Limites:** em $e$: $\frac{e^3}3-\frac{e^3}9=\frac{2e^3}9$. Em $1$: $0-\frac19$.`,
        r`**Resultado:** $\frac{2e^3}9+\frac19=\frac{2e^3+1}9$.`,
      ],
      pitfalls: [
        r`Escolher $u=x^2$: aí teria que integrar $\ln x$.`,
      ],
      takeaway: r`**Tem $\ln x$? Ele é o $u$.** (O "L" do LIATE.)`,
    },
    "3.0": {
      check: r`Calcule $\displaystyle\int\operatorname{arctg}x\,dx`,
      steps: [
        r`**Truque do "$dv=dx$":** não sabemos integrar $\operatorname{arctg}$, mas sabemos derivar. $u=\operatorname{arctg}x$, $dv=dx$: $du=\frac{dx}{1+x^2}$, $v=x$.`,
        r`**Partes:** $x\operatorname{arctg}x-\int\frac{x}{1+x^2}dx$.`,
        r`**Substituição** $w=1+x^2$: $\int\frac x{1+x^2}dx=\frac12\ln(1+x^2)$.`,
        r`**Resultado:** $x\operatorname{arctg}x-\frac12\ln(1+x^2)+C$.`,
      ],
      pitfalls: [
        r`Achar que não dá para usar partes "sem produto": o outro fator é o $1$.`,
      ],
      takeaway: r`**Integrar $\ln x$, $\operatorname{arctg}x$, $\arcsen x$ sozinhos:** partes com $dv=dx$.`,
    },
    "3.1": {
      check: r`Calcule $\displaystyle\int\cos(\ln x)\,dx`,
      steps: [
        r`**Partes com $dv=dx$:** $u=\cos(\ln x)$, $du=-\frac{\sen(\ln x)}x dx$, $v=x$. Fica $x\cos(\ln x)+\int\sen(\ln x)\,dx$.`,
        r`**De novo:** $\int\sen(\ln x)\,dx=x\sen(\ln x)-\int\cos(\ln x)\,dx$.`,
        r`**A integral volta:** $I=x\cos(\ln x)+x\sen(\ln x)-I$.`,
        r`**Isole:** $I=\frac{x(\cos(\ln x)+\sen(\ln x))}2+C$.`,
      ],
      pitfalls: [
        r`Esquecer o $\frac1x$ da cadeia ao derivar $\cos(\ln x)$ (ele cancela com o $v=x$).`,
      ],
      takeaway: r`**Integral que volta:** quando partes devolve a integral original, passe-a para o outro lado e divida.`,
    },
    "3.2": {
      check: r`Calcule $\displaystyle\int x\operatorname{arctg}x\,dx`,
      steps: [
        r`**$u=\operatorname{arctg}x$, $dv=x\,dx$:** $v=\frac{x^2}2$. Fica $\frac{x^2}2\operatorname{arctg}x-\frac12\int\frac{x^2}{1+x^2}dx$.`,
        r`**Divida a fração:** $\frac{x^2}{1+x^2}=\frac{(1+x^2)-1}{1+x^2}=1-\frac1{1+x^2}$.`,
        r`**Integre:** $\int\left(1-\frac1{1+x^2}\right)dx=x-\operatorname{arctg}x$.`,
        r`**Junte:** $\frac{x^2}2\operatorname{arctg}x-\frac12x+\frac12\operatorname{arctg}x=\frac{(x^2+1)\operatorname{arctg}x-x}2+C$.`,
      ],
      pitfalls: [
        r`Não perceber a divisão $\frac{x^2}{1+x^2}=1-\frac1{1+x^2}$.`,
      ],
      takeaway: r`**Fração com grau de cima $\ge$ grau de baixo:** divida primeiro ("some e subtraia" o denominador).`,
    },
    "3.3": {
      check: r`Calcule $\displaystyle\int\sen\sqrt x\,dx`,
      steps: [
        r`**Tire a raiz:** $w=\sqrt x$, $dx=2w\,dw$. Fica $2\int w\sen w\,dw$.`,
        r`**Partes** ($u=w$, $dv=\sen w\,dw$): $\int w\sen w\,dw=-w\cos w+\sen w$.`,
        r`**Volte:** $2(\sen\sqrt x-\sqrt x\cos\sqrt x)+C$.`,
      ],
      pitfalls: [
        r`Esquecer o $2w$ do $dx$.`,
      ],
      takeaway: r`**Função de $\sqrt x$:** troque $w=\sqrt x$ e depois use partes se precisar.`,
    },
    "3.4": {
      check: r`Use partes para calcular $\displaystyle\int\sen^2x\,dx`,
      steps: [
        r`**$u=\sen x$, $dv=\sen x\,dx$:** $du=\cos x\,dx$, $v=-\cos x$. Fica $-\sen x\cos x+\int\cos^2x\,dx$.`,
        r`**Troque $\cos^2x=1-\sen^2x$:** $\int\cos^2x\,dx=x-I$.`,
        r`**A integral volta:** $I=-\sen x\cos x+x-I\Rightarrow I=\frac{x-\sen x\cos x}2+C$.`,
        r`**Confere com o arco duplo:** $\frac x2-\frac{\sen2x}4$ é a mesma coisa.`,
      ],
      pitfalls: [
        r`Achar que "a integral voltou" significa que deu errado.`,
      ],
      takeaway: r`**$\int\sen^2$ e $\int\cos^2$:** o mais rápido é o arco duplo, mas partes + "integral que volta" também resolve.`,
    },
  },

  "tecnicas-de-integracao": {
    "2.0": {
      check: r`Calcule $\displaystyle\int\frac{dx}{x^2\sqrt{x^2+4}}`,
      steps: [
        r`**$\sqrt{x^2+a^2}$ → $x=a\tg\theta$.** Aqui $x=2\tg\theta$, $dx=2\sec^2\theta\,d\theta$, e $\sqrt{4\tg^2\theta+4}=2\sec\theta$.`,
        r`**Substitua:** $\int\frac{2\sec^2\theta}{4\tg^2\theta\cdot2\sec\theta}d\theta=\frac14\int\frac{\sec\theta}{\tg^2\theta}d\theta$.`,
        r`**Em seno e cosseno:** $\frac{\sec\theta}{\tg^2\theta}=\frac{1/\cos\theta}{\sen^2\theta/\cos^2\theta}=\frac{\cos\theta}{\sen^2\theta}$. Com $w=\sen\theta$: $\frac14\int w^{-2}dw=-\frac1{4\sen\theta}$.`,
        r`**Volte pelo triângulo:** $\tg\theta=\frac x2$ (oposto $x$, adjacente $2$, hipotenusa $\sqrt{x^2+4}$). Então $\sen\theta=\frac x{\sqrt{x^2+4}}$ e o resultado é $-\frac{\sqrt{x^2+4}}{4x}+C$.`,
      ],
      pitfalls: [
        r`Esquecer o $\sec^2\theta$ do $dx$.`,
        r`Voltar para $x$ sem desenhar o triângulo.`,
      ],
      takeaway: r`**Substituição trigonométrica:** $\sqrt{a^2-x^2}$ → $x=a\sen\theta$; $\sqrt{a^2+x^2}$ → $x=a\tg\theta$; $\sqrt{x^2-a^2}$ → $x=a\sec\theta$. Volte com o triângulo retângulo.`,
    },
    "2.1": {
      check: r`Calcule $\displaystyle\int\frac{dx}{x(x-1)^2}`,
      steps: [
        r`**Frações parciais com fator repetido:** $(x-1)^2$ precisa de **dois** termos: $\frac Ax+\frac B{x-1}+\frac C{(x-1)^2}$.`,
        r`**Multiplique por $x(x-1)^2$:** $1=A(x-1)^2+Bx(x-1)+Cx$.`,
        r`**Valores espertos:** $x=0$: $1=A$. $x=1$: $1=C$. Para $B$, olhe o coeficiente de $x^2$: $0=A+B$, então $B=-1$.`,
        r`**Integre:** $\ln|x|-\ln|x-1|-\frac1{x-1}+C$ (pois $\int(x-1)^{-2}dx=-(x-1)^{-1}$).`,
      ],
      pitfalls: [
        r`Usar só $\frac Ax+\frac B{(x-1)^2}$: falta o termo $\frac{B}{x-1}$.`,
      ],
      takeaway: r`**Fator $(x-a)^n$ repetido:** um termo para cada potência, de $1$ a $n$. Ache os coeficientes com valores que zeram fatores e compare coeficientes para o resto.`,
    },
    "2.2": {
      check: r`Calcule $\displaystyle\int\tg^3x\sec x\,dx`,
      steps: [
        r`**Procure a derivada de alguém:** $(\sec x)'=\sec x\tg x$. Separe esse par: $\tg^3x\sec x=\tg^2x\cdot(\sec x\tg x)$.`,
        r`**Escreva o resto em $\sec$:** $\tg^2x=\sec^2x-1$.`,
        r`**Com $u=\sec x$:** $\int(u^2-1)du=\frac{u^3}3-u$.`,
        r`**Volte:** $\frac{\sec^3x}3-\sec x+C$.`,
      ],
      pitfalls: [
        r`Tentar $u=\tg x$: precisaria de $\sec^2x$, que não está lá.`,
      ],
      takeaway: r`**Potências de $\tg$ e $\sec$:** potência ímpar de $\tg$ → guarde $\sec x\tg x$ e use $u=\sec x$; potência par de $\sec$ → guarde $\sec^2x$ e use $u=\tg x$.`,
    },
    "2.3": {
      check: r`Calcule $\displaystyle\int\frac{2x+3}{x^2+1}\,dx`,
      steps: [
        r`**Separe em duas frações:** $\frac{2x}{x^2+1}+\frac3{x^2+1}$.`,
        r`**Primeira:** o numerador é a derivada do denominador: $\ln(x^2+1)$.`,
        r`**Segunda:** $3\operatorname{arctg}x$.`,
        r`**Total:** $\ln(x^2+1)+3\operatorname{arctg}x+C$.`,
      ],
      pitfalls: [
        r`Tentar frações parciais: $x^2+1$ não fatora nos reais.`,
      ],
      takeaway: r`**$\frac{ax+b}{x^2+c}$:** separe a parte "derivada do denominador" (vira $\ln$) da constante (vira $\operatorname{arctg}$).`,
    },
    "2.4": {
      check: r`Calcule $\displaystyle\int\sec^4x\,dx`,
      steps: [
        r`**Potência par de $\sec$:** guarde $\sec^2x$ (a derivada de $\tg x$) e escreva o resto em $\tg$: $\sec^4x=\sec^2x\cdot(1+\tg^2x)$.`,
        r`**$u=\tg x$, $du=\sec^2x\,dx$:** $\int(1+u^2)du=u+\frac{u^3}3$.`,
        r`**Volte:** $\tg x+\frac{\tg^3x}3+C$.`,
      ],
      pitfalls: [
        r`Esquecer a identidade $\sec^2=1+\tg^2$.`,
      ],
      takeaway: r`**$\sec^{2k}x$:** separe $\sec^2x$, troque o resto por $(1+\tg^2x)^{k-1}$ e use $u=\tg x$.`,
    },
    "3.0": {
      check: r`Calcule $\displaystyle\int_0^1\sqrt{1-x^2}\,dx$ de duas formas`,
      steps: [
        r`**Geometria:** $y=\sqrt{1-x^2}$ é a metade de cima do círculo de raio 1. De $0$ a $1$, é um quarto do disco: área $\frac\pi4$.`,
        r`**Cálculo:** $x=\sen\theta$, $dx=\cos\theta\,d\theta$, $\sqrt{1-\sen^2\theta}=\cos\theta$. Limites: $x=0\to\theta=0$; $x=1\to\theta=\frac\pi2$.`,
        r`**Integral:** $\int_0^{\pi/2}\cos^2\theta\,d\theta$. Com $\cos^2=\frac{1+\cos2\theta}2$: $\left[\frac\theta2+\frac{\sen2\theta}4\right]_0^{\pi/2}=\frac\pi4$ ✓.`,
      ],
      pitfalls: [
        r`Esquecer de trocar os limites ao substituir.`,
      ],
      takeaway: r`**$\sqrt{a^2-x^2}$:** pense primeiro em círculo (área conhecida); se não der, $x=a\sen\theta$.`,
    },
    "3.1": {
      check: r`Calcule $\displaystyle\int\frac{e^x}{e^{2x}+3e^x+2}`,
      steps: [
        r`**$u=e^x$, $du=e^xdx$:** fica $\int\frac{du}{u^2+3u+2}=\int\frac{du}{(u+1)(u+2)}$.`,
        r`**Frações parciais:** $\frac1{(u+1)(u+2)}=\frac1{u+1}-\frac1{u+2}$ (confira juntando).`,
        r`**Integre:** $\ln(u+1)-\ln(u+2)=\ln\frac{u+1}{u+2}$ (sem módulo, pois $u=e^x>0$).`,
        r`**Volte:** $\ln\frac{e^x+1}{e^x+2}+C$.`,
      ],
      pitfalls: [
        r`Não perceber a troca $u=e^x$ e tentar frações parciais em $x$.`,
      ],
      takeaway: r`**Racional em $e^x$:** troque $u=e^x$ e caia numa racional comum.`,
    },
    "3.2": {
      check: r`Calcule $\displaystyle\int\sec^3x\,dx`,
      steps: [
        r`**Partes:** $u=\sec x$, $dv=\sec^2x\,dx$; então $du=\sec x\tg x\,dx$, $v=\tg x$. Fica $\sec x\tg x-\int\sec x\tg^2x\,dx$.`,
        r`**Troque $\tg^2=\sec^2-1$:** $\int\sec x(\sec^2x-1)dx=I-\int\sec x\,dx$.`,
        r`**A integral volta:** $I=\sec x\tg x-I+\int\sec x\,dx$.`,
        r`**Use $\int\sec x\,dx=\ln|\sec x+\tg x|$ e isole:** $I=\frac12\left(\sec x\tg x+\ln|\sec x+\tg x|\right)+C$.`,
      ],
      pitfalls: [
        r`Errar o sinal ao abrir $-\int\sec x(\sec^2x-1)$.`,
      ],
      takeaway: r`**$\int\sec^3$ é clássica:** partes + identidade + integral que volta. Vale decorar o resultado.`,
    },
    "3.3": {
      check: r`Calcule $\displaystyle\int\frac{dx}{x^3+x}`,
      steps: [
        r`**Fatore:** $x^3+x=x(x^2+1)$. O $x^2+1$ não fatora: o termo dele tem numerador de grau 1.`,
        r`**Forma:** $\frac Ax+\frac{Bx+C}{x^2+1}$. Multiplicando: $1=A(x^2+1)+(Bx+C)x$. Em $x=0$: $A=1$. Coeficiente de $x^2$: $A+B=0$, $B=-1$. Coeficiente de $x$: $C=0$.`,
        r`**Integre:** $\ln|x|-\int\frac{x}{x^2+1}dx=\ln|x|-\frac12\ln(x^2+1)+C$.`,
      ],
      pitfalls: [
        r`Usar $\frac{B}{x^2+1}$ (só constante) para o fator quadrático.`,
      ],
      takeaway: r`**Fator quadrático irredutível:** numerador $Bx+C$. Depois separe em $\ln$ e $\operatorname{arctg}$.`,
    },
    "3.4": {
      check: r`Calcule $\displaystyle\int\frac{\sqrt{x^2-1}}{x}\,dx`,
      steps: [
        r`**$\sqrt{x^2-1}$ → $x=\sec\theta$:** $dx=\sec\theta\tg\theta\,d\theta$, $\sqrt{\sec^2\theta-1}=\tg\theta$ (positivo para $x>1$).`,
        r`**Substitua:** $\int\frac{\tg\theta}{\sec\theta}\sec\theta\tg\theta\,d\theta=\int\tg^2\theta\,d\theta$.`,
        r`**$\tg^2=\sec^2-1$:** $\int(\sec^2\theta-1)d\theta=\tg\theta-\theta$.`,
        r`**Volte:** $\tg\theta=\sqrt{x^2-1}$ e $\theta=\arccos\frac1x$ (pois $\cos\theta=\frac1x$). Resultado: $\sqrt{x^2-1}-\arccos\frac1x+C$.`,
      ],
      pitfalls: [
        r`Escrever $\theta=\operatorname{arcsec}x$ e não saber derivar para conferir: $\arccos\frac1x$ é o mesmo.`,
      ],
      takeaway: r`**$\sqrt{x^2-a^2}$ → $x=a\sec\theta$**, e $\sqrt{\ldots}=a\tg\theta$.`,
    },
  },

  "integrais-improprias": {
    "2.0": {
      check: r`Decida se $\displaystyle\int_1^\infty e^{-x^2}\,dx$ converge`,
      steps: [
        r`**Não há primitiva elementar, então não dá para calcular.** Mas dá para **comparar** com algo conhecido.`,
        r`**Para $x\ge1$:** $x^2\ge x$, logo $-x^2\le-x$ e $e^{-x^2}\le e^{-x}$.`,
        r`**A maior converge:** $\int_1^\infty e^{-x}dx=\left[-e^{-x}\right]_1^\infty=\frac1e$.`,
        r`**Teste da comparação:** se $0\le f\le g$ e $\int g$ converge, $\int f$ converge.`,
      ],
      pitfalls: [
        r`Comparar na direção errada (mostrar que é maior que algo que converge não diz nada).`,
      ],
      takeaway: r`**Convergência sem calcular:** compare com $e^{-x}$ ou $\frac1{x^p}$ ($\int_1^\infty\frac1{x^p}$ converge se, e só se, $p>1$). Menor que convergente: converge; maior que divergente: diverge.`,
    },
    "2.1": {
      check: r`Calcule $\displaystyle\int_1^\infty\frac{\ln x}{x^2}\,dx`,
      steps: [
        r`**Partes:** $u=\ln x$, $dv=x^{-2}dx$; $v=-\frac1x$. Fica $-\frac{\ln x}x+\int\frac1{x^2}dx=-\frac{\ln x}x-\frac1x=-\frac{\ln x+1}x$.`,
        r`**Imprópria = limite:** $\lim_{b\to\infty}\left[-\frac{\ln x+1}x\right]_1^b$.`,
        r`**Em $b\to\infty$:** $\frac{\ln b}b\to0$ (L'Hôpital) e $\frac1b\to0$. **Em $1$:** $-\frac{0+1}1=-1$.`,
        r`**Resultado:** $0-(-1)=1$.`,
      ],
      pitfalls: [
        r`"Substituir $\infty$" sem fazer o limite.`,
      ],
      takeaway: r`**Imprópria:** troque $\infty$ por $b$, integre e faça $b\to\infty$. $\ln$ perde para qualquer potência de $x$.`,
    },
    "2.2": {
      check: r`Decida se $\displaystyle\int_1^\infty\frac{1+e^{-x}}{x}`,
      steps: [
        r`**Para $x$ grande, $e^{-x}\to0$**, então o integrando se parece com $\frac1x$, cuja integral diverge.`,
        r`**Comparação:** $\frac{1+e^{-x}}x\ge\frac1x>0$.`,
        r`**$\int_1^\infty\frac{dx}x=\lim\ln b=\infty$**: diverge. Maior que divergente → diverge.`,
      ],
      pitfalls: [
        r`Achar que "vai a zero, então converge": $\frac1x$ vai a zero e mesmo assim diverge.`,
      ],
      takeaway: r`**Ir a zero não basta para convergir:** precisa ir rápido ($\frac1{x^p}$ com $p>1$).`,
    },
    "2.3": {
      check: r`Calcule $\displaystyle\int_1^\infty\frac{dx}{x^2+x}`,
      steps: [
        r`**Frações parciais:** $\frac1{x(x+1)}=\frac1x-\frac1{x+1}$.`,
        r`**Primitiva:** $\ln x-\ln(x+1)=\ln\frac{x}{x+1}$.`,
        r`**Limite:** $\frac b{b+1}\to1$, $\ln1=0$. Em $1$: $\ln\frac12$.`,
        r`**Resultado:** $0-\ln\frac12=\ln2$.`,
      ],
      pitfalls: [
        r`Separar em $\int\frac1x-\int\frac1{x+1}$ com cada uma "$=\infty$": $\infty-\infty$ não se calcula assim. Junte num $\ln$ só antes do limite.`,
      ],
      takeaway: r`**Junte os logaritmos antes de tomar o limite:** $\ln a-\ln b=\ln\frac ab$.`,
    },
    "2.4": {
      check: r`Calcule $\displaystyle\int_{-1}^1\frac{dx}{x^2}`,
      steps: [
        r`**Perigo escondido:** $\frac1{x^2}$ explode em $x=0$, **dentro** do intervalo. É imprópria, mesmo com limites finitos.`,
        r`**Separe em $0$:** $\int_{-1}^0+\int_0^1$. Basta uma divergir para tudo divergir.`,
        r`**$\int_s^1\frac{dx}{x^2}=\frac1s-1\to\infty$ quando $s\to0^+$.** Diverge.`,
        r`**A conta "direta"** $\left[-\frac1x\right]_{-1}^1=-2$ está errada: a área de uma função positiva não pode ser negativa.`,
      ],
      pitfalls: [
        r`Aplicar o Teorema Fundamental passando por cima da descontinuidade.`,
      ],
      takeaway: r`**Antes de integrar, procure pontos onde a função explode dentro do intervalo.** Se houver, separe ali e faça limites.`,
    },
    "3.0": {
      check: r`Calcule $\displaystyle\int_0^\infty e^{-x}\sen x\,dx`,
      steps: [
        r`**Primitiva (partes duas vezes, a integral volta):** $\int e^{-x}\sen x\,dx=-\frac{e^{-x}(\sen x+\cos x)}2$.`,
        r`**No infinito:** $e^{-b}\to0$ e $\sen b+\cos b$ é limitado: o produto vai a $0$.`,
        r`**Em $0$:** $-\frac{1\cdot(0+1)}2=-\frac12$.`,
        r`**Resultado:** $0-\left(-\frac12\right)=\frac12$.`,
      ],
      pitfalls: [
        r`Dizer que $\sen b$ "não tem limite" e parar: o fator $e^{-b}$ zera tudo.`,
      ],
      takeaway: r`**(vai a zero) $\times$ (limitado) $\to0$.** Útil sempre que aparece $e^{-x}$ com seno ou cosseno.`,
    },
    "3.1": {
      check: r`Para $p>1$, calcule $\displaystyle\int_0^\infty\frac{dx}{(1+x)^p}`,
      steps: [
        r`**Primitiva:** $\int(1+x)^{-p}dx=\frac{(1+x)^{1-p}}{1-p}$.`,
        r`**No infinito:** com $p>1$, o expoente $1-p<0$, então $(1+b)^{1-p}\to0$.`,
        r`**Em $0$:** $\frac1{1-p}$.`,
        r`**Resultado:** $0-\frac1{1-p}=\frac1{p-1}$.`,
      ],
      pitfalls: [
        r`Esquecer por que $p>1$ importa: com $p\le1$ o termo no infinito explode.`,
      ],
      takeaway: r`**$\int^\infty\frac{dx}{x^p}$ converge só para $p>1$.** Deslocar ($1+x$) não muda isso.`,
    },
    "3.2": {
      check: r`Calcule $\displaystyle\int_0^\infty x^2e^{-x}\,dx`,
      steps: [
        r`**Partes duas vezes ($u=$ polinômio):** primitiva $-e^{-x}(x^2+2x+2)$.`,
        r`**No infinito:** $b^2e^{-b}\to0$ (a exponencial ganha de qualquer polinômio).`,
        r`**Em $0$:** $-1\cdot2=-2$.`,
        r`**Resultado:** $0-(-2)=2$. (Em geral, $\int_0^\infty x^ne^{-x}dx=n!$.)`,
      ],
      pitfalls: [
        r`Errar o sinal na primitiva (derive para conferir).`,
      ],
      takeaway: r`**$\int_0^\infty x^ne^{-x}dx=n!$** (função Gama). Polinômio $\times\,e^{-x}$ sempre converge.`,
    },
    "3.3": {
      check: r`Para quais $p$ a integral $\displaystyle\int_e^\infty\frac{dx}{x(\ln x)^p}`,
      steps: [
        r`**Substituição $u=\ln x$, $du=\frac{dx}x$:** limites $x=e\to u=1$; $x\to\infty\to u\to\infty$.`,
        r`**Fica** $\int_1^\infty\frac{du}{u^p}$, a integral-modelo.`,
        r`**Converge se, e só se, $p>1$**, e vale $\left[\frac{u^{1-p}}{1-p}\right]_1^\infty=\frac1{p-1}$.`,
      ],
      pitfalls: [
        r`Esquecer de trocar os limites.`,
      ],
      takeaway: r`**Reduza à integral-modelo $\int_1^\infty u^{-p}du$** com uma substituição.`,
    },
    "3.4": {
      check: r`Calcule a área entre $y=\frac1{x^2}$ e $y=\frac1{x^3}$`,
      steps: [
        r`**Quem está em cima:** para $x\ge1$, $x^3\ge x^2$, então $\frac1{x^2}\ge\frac1{x^3}$.`,
        r`**Área:** $\int_1^\infty\left(\frac1{x^2}-\frac1{x^3}\right)dx$.`,
        r`**Cada uma converge:** $\int_1^\infty x^{-2}=1$ e $\int_1^\infty x^{-3}=\frac12$.`,
        r`**Resultado:** $1-\frac12=\frac12$.`,
      ],
      pitfalls: [
        r`Inverter quem está em cima e achar área negativa.`,
      ],
      takeaway: r`**Área infinita pode ser finita:** monte $\int(\text{cima}-\text{baixo})$ e calcule como imprópria.`,
    },
  },

  "calculo-de-volumes": {
    "2.0": {
      check: r`A região sob $y=x^2$, $0\le x\le2$, gira em torno do eixo $y$`,
      steps: [
        r`**Girando em torno do eixo $y$ com a curva dada como $y=f(x)$: cascas cilíndricas** (fatias verticais giradas viram cilindros).`,
        r`**Casca na posição $x$:** raio $x$, altura $x^2$, espessura $dx$. Volume: $2\pi\cdot\text{raio}\cdot\text{altura}\,dx$.`,
        r`**Integral:** $2\pi\int_0^2x\cdot x^2dx=2\pi\left[\frac{x^4}4\right]_0^2=2\pi\cdot4=8\pi$.`,
      ],
      pitfalls: [
        r`Usar discos com $\pi\int(x^2)^2dx$: isso é a rotação em torno do eixo $x$.`,
      ],
      takeaway: r`**Cascas:** $V=2\pi\int(\text{raio})(\text{altura})\,dx$, com raio = distância ao eixo de rotação. Ótimo para girar em torno de eixo **vertical** com $y=f(x)$.`,
    },
    "2.1": {
      check: r`A região entre $y=x$ e $y=x^2$ gira em torno da reta $y=2$`,
      steps: [
        r`**Região:** $y=x$ e $y=x^2$ se cruzam em $0$ e $1$; entre eles, a reta está acima da parábola.`,
        r`**Arruelas (discos com furo), medindo até o eixo $y=2$:** o eixo está **acima** da região. O raio externo vai até a curva mais longe do eixo (a parábola): $R=2-x^2$. O interno, até a mais perto (a reta): $r=2-x$.`,
        r`**Volume:** $\pi\int_0^1\left[(2-x^2)^2-(2-x)^2\right]dx=\pi\int_0^1(x^4-5x^2+4x)dx$.`,
        r`**Conta:** $\pi\left(\frac15-\frac53+2\right)=\pi\cdot\frac{3-25+30}{15}=\frac{8\pi}{15}$.`,
      ],
      pitfalls: [
        r`Usar $R=x$ e $r=x^2$ (raios medidos do eixo $x$, não de $y=2$).`,
        r`Calcular $(R-r)^2$ em vez de $R^2-r^2$.`,
      ],
      takeaway: r`**Eixo deslocado:** raio = **distância** da curva ao eixo. Para eixo $y=k$ acima da região, raio $=k-f(x)$.`,
    },
    "2.2": {
      check: r`A região entre $y=x$ e $y=x^2$ gira em torno do eixo $y$`,
      steps: [
        r`**Cascas:** raio $x$, altura $=$ cima $-$ baixo $=x-x^2$.`,
        r`**Integral:** $2\pi\int_0^1x(x-x^2)dx=2\pi\int_0^1(x^2-x^3)dx=2\pi\left(\frac13-\frac14\right)=\frac\pi6$.`,
      ],
      pitfalls: [
        r`Usar só $x^2$ como altura (esquecendo que a região está entre duas curvas).`,
      ],
      takeaway: r`**Cascas entre duas curvas:** altura = diferença das curvas.`,
    },
    "2.3": {
      check: r`Um sólido tem base no disco $x^2+y^2\le1$`,
      steps: [
        r`**Volume por fatias:** $V=\int A(x)\,dx$, com $A(x)$ a área da seção na posição $x$.`,
        r`**A seção é um quadrado** cujo lado é a corda do disco em $x$: de $-\sqrt{1-x^2}$ a $\sqrt{1-x^2}$, comprimento $2\sqrt{1-x^2}$.`,
        r`**Área:** $\left(2\sqrt{1-x^2}\right)^2=4(1-x^2)$.`,
        r`**Volume:** $\int_{-1}^14(1-x^2)dx=4\left(2-\frac23\right)=\frac{16}3$.`,
      ],
      pitfalls: [
        r`Usar o raio $\sqrt{1-x^2}$ como lado (é a metade da corda).`,
      ],
      takeaway: r`**Sólido com seções conhecidas:** $V=\int A(x)\,dx$. Ache a medida da seção em função de $x$ pela base.`,
    },
    "2.4": {
      check: r`Gire $y=\sen x$, $0\le x\le\pi$`,
      steps: [
        r`**Discos (eixo $x$):** raio $\sen x$. $V=\pi\int_0^\pi\sen^2x\,dx$.`,
        r`**Arco duplo:** $\sen^2x=\frac{1-\cos2x}2$. $\int_0^\pi\sen^2x\,dx=\frac\pi2$.`,
        r`**Volume:** $\pi\cdot\frac\pi2=\frac{\pi^2}2$.`,
      ],
      pitfalls: [
        r`Esquecer de elevar ao quadrado ($\pi\int\sen x$).`,
      ],
      takeaway: r`**Discos:** $V=\pi\int f(x)^2dx$. Com $\sen^2$ ou $\cos^2$, use o arco duplo.`,
    },
    "3.0": {
      check: r`O disco $(x-2)^2+y^2\le1$ gira em torno do eixo $y$`,
      steps: [
        r`**Cascas:** na posição $x$ ($1\le x\le3$), a altura do disco é $2\sqrt{1-(x-2)^2}$ e o raio é $x$.`,
        r`**Integral:** $V=2\pi\int_1^3x\cdot2\sqrt{1-(x-2)^2}dx$. Troque $u=x-2$: $4\pi\int_{-1}^1(u+2)\sqrt{1-u^2}du$.`,
        r`**Separe:** $\int_{-1}^1u\sqrt{1-u^2}du=0$ (função ímpar). $\int_{-1}^12\sqrt{1-u^2}du=2\cdot\frac\pi2=\pi$ (meio disco unitário).`,
        r`**Volume:** $4\pi\cdot\pi=4\pi^2$. Pappus confere: área $\pi$ $\times$ caminho do centro $2\pi\cdot2$.`,
      ],
      pitfalls: [
        r`Esquecer o fator $2$ da altura (a metade de cima e a de baixo).`,
      ],
      takeaway: r`**Toro:** cascas + simetria (parte ímpar some) + área de meio disco. Pappus: volume = área $\times$ distância percorrida pelo centroide.`,
    },
    "3.1": {
      check: r`Use discos para mostrar que o cone`,
      steps: [
        r`**Gere o cone girando um segmento:** a reta $y=\frac rhx$, de $x=0$ (vértice) a $x=h$ (base de raio $r$), em torno do eixo $x$.`,
        r`**Discos:** $V=\pi\int_0^h\left(\frac rhx\right)^2dx=\pi\frac{r^2}{h^2}\cdot\frac{h^3}3=\frac13\pi r^2h$.`,
      ],
      pitfalls: [
        r`Usar a reta $y=\frac hrx$ (inclinação invertida).`,
      ],
      takeaway: r`**Fórmulas de volume vêm de discos:** escreva o raio da seção em função da posição e integre $\pi r(x)^2$.`,
    },
    "3.2": {
      check: r`A região sob $y=e^{-x}$, $x\ge0$`,
      steps: [
        r`**Discos com intervalo infinito: imprópria.** $V=\pi\int_0^\infty e^{-2x}dx$.`,
        r`**Conta:** $\pi\left[-\frac{e^{-2x}}2\right]_0^\infty=\pi\left(0+\frac12\right)=\frac\pi2$.`,
        r`**Sim, é finito**, embora o sólido seja infinitamente comprido.`,
      ],
      pitfalls: [
        r`Esquecer que $(e^{-x})^2=e^{-2x}$.`,
      ],
      takeaway: r`**Sólidos infinitos podem ter volume finito:** é só uma integral imprópria.`,
    },
    "3.3": {
      check: r`Uma bola de raio $2$ tem um furo cilíndrico`,
      steps: [
        r`**Gire o círculo $x^2+y^2\le4$ em torno do eixo $y$, mas só a parte com $x\ge1$** (o furo remove $x<1$).`,
        r`**Cascas:** raio $x$, altura $2\sqrt{4-x^2}$ (de cima a baixo). $V=2\pi\int_1^2x\cdot2\sqrt{4-x^2}dx$.`,
        r`**Substituição $w=4-x^2$:** $\int x\sqrt{4-x^2}dx=-\frac{(4-x^2)^{3/2}}3$. De $1$ a $2$: $0+\frac{3^{3/2}}3=\sqrt3$.`,
        r`**Volume:** $4\pi\sqrt3$.`,
      ],
      pitfalls: [
        r`Subtrair um cilindro reto: o furo também leva as "tampas" curvas da bola.`,
      ],
      takeaway: r`**Bola furada:** cascas a partir do raio do furo. A substituição $w=R^2-x^2$ resolve na hora.`,
    },
    "3.4": {
      check: r`A região sob $y=x^2$, $0\le x\le1$, gira em torno da reta $x=1$`,
      steps: [
        r`**Cascas em torno de $x=1$:** o raio é a distância até a reta, $1-x$. A altura é $x^2$.`,
        r`**Volume:** $2\pi\int_0^1(1-x)x^2dx=2\pi\left(\frac13-\frac14\right)=\frac\pi6$.`,
      ],
      pitfalls: [
        r`Usar raio $x$ (distância ao eixo $y$).`,
      ],
      takeaway: r`**Eixo vertical deslocado $x=k$:** raio da casca $=|k-x|$.`,
    },
  },

  "comprimento-de-arco": {
    "2.0": {
      check: r`Ache o comprimento de $y=\cosh x=\dfrac{e^x+e^{-x}}2$ de $x=0$`,
      steps: [
        r`**Fórmula:** $L=\int_a^b\sqrt{1+f'(x)^2}\,dx$.`,
        r`**Derivada:** $f'=\operatorname{senh}x=\frac{e^x-e^{-x}}2$.`,
        r`**A raiz some:** $1+\operatorname{senh}^2x=\cosh^2x$, então $\sqrt{\ldots}=\cosh x$.`,
        r`**Integre:** $\int_0^1\cosh x\,dx=\operatorname{senh}1=\frac{e-e^{-1}}2\approx1{,}175$.`,
      ],
      pitfalls: [
        r`Errar a identidade: é $\cosh^2-\operatorname{senh}^2=1$ (com sinal de menos).`,
      ],
      takeaway: r`**Comprimento de arco:** as questões de prova são escolhidas para que $1+f'^2$ seja um quadrado perfeito. Procure esse quadrado.`,
    },
    "2.1": {
      check: r`Ache o comprimento de $y=\cosh x$ de $x=-1$`,
      steps: [
        r`**Mesma raiz que some:** $\sqrt{1+\operatorname{senh}^2x}=\cosh x$.`,
        r`**Simetria:** $\cosh$ é par, então $\int_{-1}^1\cosh x\,dx=2\int_0^1=2\operatorname{senh}1$.`,
        r`**Valor:** $e-\frac1e\approx2{,}35$.`,
      ],
      pitfalls: [
        r`Calcular só de $0$ a $1$.`,
      ],
      takeaway: r`**Use simetria no comprimento** quando a curva é par.`,
    },
    "2.2": {
      check: r`Ache o comprimento de $y=\dfrac{x^4}8+\dfrac1{4x^2}`,
      steps: [
        r`**Derivada:** $f'=\frac{x^3}2-\frac1{2x^3}$.`,
        r`**Quadrado perfeito:** $f'^2=\frac{x^6}4-\frac12+\frac1{4x^6}$, então $1+f'^2=\frac{x^6}4+\frac12+\frac1{4x^6}=\left(\frac{x^3}2+\frac1{2x^3}\right)^2$. Só trocou o sinal do meio!`,
        r`**Integre:** $\int_1^2\left(\frac{x^3}2+\frac1{2x^3}\right)dx=\left[\frac{x^4}8-\frac1{4x^2}\right]_1^2=\left(2-\frac1{16}\right)-\left(\frac18-\frac14\right)=\frac{33}{16}$.`,
      ],
      pitfalls: [
        r`Abrir $1+f'^2$ e não reconhecer o quadrado.`,
      ],
      takeaway: r`**Se $f'=a-b$ com $ab$ constante, $1+f'^2$ costuma ser $(a+b)^2$.** O sinal do meio troca.`,
    },
    "2.3": {
      check: r`Monte a integral do comprimento de $y=\sen x$`,
      steps: [
        r`**Fórmula:** $f'=\cos x$, $L=\int_0^\pi\sqrt{1+\cos^2x}\,dx$.`,
        r`**Não há primitiva elementar** (é uma integral elíptica). Na prova, isso significa "monte, não calcule".`,
        r`**Estimativa:** o integrando fica entre $1$ e $\sqrt2$, então $\pi<L<\sqrt2\pi$. Numericamente, $L\approx3{,}82$.`,
      ],
      pitfalls: [
        r`Tentar substituições à força.`,
      ],
      takeaway: r`**Nem todo comprimento tem conta fechada.** Montar a integral corretamente já é a resposta, e limites inferiores e superiores ajudam a conferir.`,
    },
    "2.4": {
      check: r`Ache o comprimento de $y=\sqrt{4-x^2}$`,
      steps: [
        r`**Reconheça:** $y=\sqrt{4-x^2}$ é o semicírculo de cima de raio $2$; de $x=0$ a $2$, é um quarto da circunferência.`,
        r`**Geometria:** $\frac14\cdot2\pi\cdot2=\pi$.`,
        r`**Pela fórmula (para conferir):** $1+f'^2=\frac4{4-x^2}$, e $\int_0^2\frac{2}{\sqrt{4-x^2}}dx=2\left[\arcsen\frac x2\right]_0^2=\pi$.`,
      ],
      pitfalls: [
        r`Fazer a conta longa sem reconhecer o círculo.`,
      ],
      takeaway: r`**Sempre pergunte "que curva é essa?"** antes de integrar.`,
    },
    "3.0": {
      check: r`Use a fórmula do comprimento para mostrar que a circunferência`,
      steps: [
        r`**Metade de cima:** $y=\sqrt{R^2-x^2}$, $f'=-\frac x{\sqrt{R^2-x^2}}$.`,
        r`**$1+f'^2=\frac{R^2}{R^2-x^2}$**, então $\sqrt{\ldots}=\frac R{\sqrt{R^2-x^2}}$.`,
        r`**Integral:** $\int_{-R}^R\frac R{\sqrt{R^2-x^2}}dx=R\left[\arcsen\frac xR\right]_{-R}^R=R\left(\frac\pi2+\frac\pi2\right)=\pi R$.`,
        r`**Circunferência inteira:** o dobro, $2\pi R$.`,
      ],
      pitfalls: [
        r`Esquecer de dobrar (a fórmula só cobre a metade de cima).`,
      ],
      takeaway: r`**Curvas fechadas:** calcule um pedaço que seja gráfico de função e use simetria.`,
    },
    "3.1": {
      check: r`Ache o comprimento de $y=\ln(1-x^2)$`,
      steps: [
        r`**Derivada:** $f'=\frac{-2x}{1-x^2}$.`,
        r`**Quadrado perfeito:** $1+f'^2=\frac{(1-x^2)^2+4x^2}{(1-x^2)^2}=\frac{(1+x^2)^2}{(1-x^2)^2}$. A raiz é $\frac{1+x^2}{1-x^2}$.`,
        r`**Divida:** $\frac{1+x^2}{1-x^2}=-1+\frac2{1-x^2}$, e $\frac2{1-x^2}=\frac1{1-x}+\frac1{1+x}$.`,
        r`**Integre:** $\left[-x+\ln\frac{1+x}{1-x}\right]_0^{1/2}=-\frac12+\ln3$.`,
      ],
      pitfalls: [
        r`Errar o numerador: $(1-x^2)^2+4x^2=1+2x^2+x^4=(1+x^2)^2$.`,
      ],
      takeaway: r`**$1+f'^2$ quase sempre vira um quadrado na prova.** Depois, frações parciais resolvem.`,
    },
    "3.2": {
      check: r`Ache o comprimento total do astroide`,
      steps: [
        r`**Simetria:** o astroide é igual nos 4 quadrantes. Calcule no 1º e multiplique por $4$.`,
        r`**Derivada implícita:** $\frac23x^{-1/3}+\frac23y^{-1/3}y'=0\Rightarrow y'=-\frac{y^{1/3}}{x^{1/3}}$.`,
        r`**$1+y'^2=1+\frac{y^{2/3}}{x^{2/3}}=\frac{x^{2/3}+y^{2/3}}{x^{2/3}}=\frac1{x^{2/3}}$** (usando a equação da curva). A raiz é $x^{-1/3}$.`,
        r`**Um quarto:** $\int_0^1x^{-1/3}dx=\frac32$. Total: $4\cdot\frac32=6$.`,
      ],
      pitfalls: [
        r`Esquecer de usar $x^{2/3}+y^{2/3}=1$ para simplificar.`,
      ],
      takeaway: r`**Curva implícita:** ache $y'$ implicitamente e use a própria equação para simplificar $1+y'^2$.`,
    },
    "3.3": {
      check: r`Para $y=x^2$, a função comprimento`,
      steps: [
        r`**Teorema Fundamental:** $s'(x)=\sqrt{1+4x^2}$. Em $x=1$: $\sqrt5$.`,
        r`**Significado:** perto de $x=1$, cada unidade andada em $x$ corresponde a $\sqrt5\approx2{,}24$ unidades de comprimento na curva (ela está inclinada).`,
      ],
      pitfalls: [
        r`Tentar calcular a integral: não precisa.`,
      ],
      takeaway: r`**$s'(x)=\sqrt{1+f'(x)^2}$:** a "velocidade" com que o comprimento cresce. Sempre $\ge1$.`,
    },
    "3.4": {
      check: r`Mostre que o comprimento de $y=\cosh x$ de $0$ a $a$`,
      steps: [
        r`**Comprimento:** $\int_0^a\cosh x\,dx=\operatorname{senh}a$ (a raiz some como antes).`,
        r`**Igualar a 1:** $\frac{e^a-e^{-a}}2=1\Rightarrow e^a-e^{-a}=2$.`,
        r`**Multiplique por $e^a$:** $e^{2a}-2e^a-1=0$, uma quadrática em $u=e^a$: $u=1\pm\sqrt2$.`,
        r`**Só a positiva serve** ($e^a>0$): $e^a=1+\sqrt2$, $a=\ln(1+\sqrt2)\approx0{,}88$.`,
      ],
      pitfalls: [
        r`Aceitar $u=1-\sqrt2<0$.`,
      ],
      takeaway: r`**Equações com $e^a$ e $e^{-a}$:** multiplique por $e^a$ e resolva a quadrática em $u=e^a$, descartando $u\le0$.`,
    },
  },
};
