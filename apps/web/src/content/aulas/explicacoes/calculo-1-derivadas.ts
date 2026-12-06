import type { LessonNotes } from "./types";

/**
 * Cálculo 1 (UFRJ), primeira metade (limites e derivadas): explicações
 * completas dos níveis "Nível de prova" (2) e "Desafio" (3).
 */
const r = String.raw;

export const calculo1DerivadasNotes: LessonNotes = {
  limites: {
    "2.0": {
      check: r`Calcule $\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2+6x}+x\right)$`,
      steps: [
        r`**Que indeterminação é essa:** com $x\to-\infty$, $\sqrt{x^2+6x}\to+\infty$ e $x\to-\infty$. É "$\infty-\infty$": não dá para concluir nada sem mexer.`,
        r`**Diferença com raiz → conjugado.** Multiplique e divida por $\sqrt{x^2+6x}-x$: em cima aparece $(\sqrt{x^2+6x})^2-x^2=6x$. Fica $\dfrac{6x}{\sqrt{x^2+6x}-x}$.`,
        r`**O cuidado do $-\infty$:** $\sqrt{x^2}=|x|$, e para $x<0$ isso é $-x$. Então $\sqrt{x^2+6x}=\sqrt{x^2}\sqrt{1+\frac6x}=-x\sqrt{1+\frac6x}$.`,
        r`**Substitua e ponha $-x$ em evidência embaixo:** $\dfrac{6x}{-x\sqrt{1+\frac6x}-x}=\dfrac{6x}{-x\left(\sqrt{1+\frac6x}+1\right)}=\dfrac{-6}{\sqrt{1+\frac6x}+1}$.`,
        r`**Limite:** $\frac6x\to0$, então fica $\frac{-6}{1+1}=-3$.`,
      ],
      pitfalls: [
        r`Escrever $\sqrt{x^2}=x$ com $x\to-\infty$: dá o sinal errado (resposta $+3$ ou "$\frac{6}{0}$").`,
        r`Achar que $\infty-\infty=0$.`,
      ],
      takeaway: r`**$\infty-\infty$ com raiz:** multiplique pelo conjugado e depois ponha a maior potência em evidência. Se $x\to-\infty$, lembre que $\sqrt{x^2}=-x$.`,
    },
    "2.1": {
      check: r`Ache $a$ e $b$ para que seja contínua`,
      steps: [
        r`**Contínua = sem "saltos" nas emendas.** Cada pedaço é polinômio (já contínuo); só preciso garantir que os pedaços se encontram em $x=1$ e em $x=3$.`,
        r`**Em $x=1$:** pela esquerda vale $1^2+a=1+a$; pela direita, $b\cdot1+1=b+1$. Iguale: $1+a=b+1\Rightarrow a=b$.`,
        r`**Em $x=3$:** pela esquerda, $3b+1$; pela direita, $3+2a$. Iguale: $3b+1=3+2a$.`,
        r`**Resolva o sistema:** com $a=b$, $3b+1=3+2b\Rightarrow b=2$, e $a=2$.`,
        r`**Conferência:** $f$ fica $x^2+2$, $2x+1$, $x+4$. Em $1$: $3=3$ ✓. Em $3$: $7=7$ ✓.`,
      ],
      pitfalls: [
        r`Esquecer uma das emendas.`,
        r`Igualar as derivadas (isso seria para derivabilidade, não continuidade).`,
      ],
      takeaway: r`**Função por partes contínua:** em cada ponto de troca, iguale o valor da fórmula da esquerda com o da direita. Cada emenda dá uma equação.`,
    },
    "2.2": {
      check: r`Calcule $\displaystyle\lim_{x\to 0}\frac{1-\cos 3x}{x^2}$`,
      steps: [
        r`**Indeterminação $\frac00$.** O que conhecemos é o limite fundamental $\frac{\sen u}u\to1$. A ideia é transformar $1-\cos$ em seno.`,
        r`**Multiplique pelo "conjugado" $1+\cos3x$:** em cima, $(1-\cos3x)(1+\cos3x)=1-\cos^23x=\sen^23x$. Fica $\dfrac{\sen^23x}{x^2(1+\cos3x)}$.`,
        r`**Arrume o limite fundamental:** o seno é de $3x$, então preciso de $3x$ embaixo. $\dfrac{\sen^23x}{x^2}=9\cdot\left(\dfrac{\sen3x}{3x}\right)^2\to9\cdot1=9$.`,
        r`**O resto:** $\dfrac1{1+\cos3x}\to\dfrac1{1+1}=\dfrac12$.`,
        r`**Produto:** $9\cdot\frac12=\frac92$.`,
      ],
      pitfalls: [
        r`Usar $\frac{\sen3x}{x}\to1$: o certo é $\frac{\sen3x}{3x}\to1$, então $\frac{\sen3x}x\to3$.`,
        r`Esquecer o fator $\frac12$ do $1+\cos3x$.`,
      ],
      takeaway: r`**Limite com $1-\cos(kx)$:** multiplique por $1+\cos(kx)$ para virar $\sen^2$. Guarde: $\dfrac{1-\cos u}{u^2}\to\dfrac12$.`,
    },
    "3.0": {
      check: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sqrt[3]{8+x}-2}`,
      steps: [
        r`**Indeterminação $\frac00$, com raiz cúbica em cima e quadrada embaixo.** Cada uma precisa do seu "conjugado".`,
        r`**Em cima:** chame $u=\sqrt[3]{8+x}$. Então $u^3=8+x$, ou seja, $u^3-8=x$. Como $u^3-8=(u-2)(u^2+2u+4)$, temos $u-2=\dfrac{x}{u^2+2u+4}$.`,
        r`**Embaixo:** pelo conjugado, $\sqrt{1+x}-1=\dfrac{(1+x)-1}{\sqrt{1+x}+1}=\dfrac{x}{\sqrt{1+x}+1}$.`,
        r`**Divida:** $\dfrac{x/(u^2+2u+4)}{x/(\sqrt{1+x}+1)}=\dfrac{\sqrt{1+x}+1}{u^2+2u+4}$. O $x$, que causava o $\frac00$, sumiu.`,
        r`**Agora substitua:** $x\to0$, $u\to2$: $\dfrac{1+1}{4+4+4}=\dfrac2{12}=\dfrac16$.`,
      ],
      pitfalls: [
        r`Usar o conjugado de raiz quadrada ($\sqrt[3]{8+x}+2$) em cima: não elimina a raiz cúbica.`,
      ],
      takeaway: r`**Raiz cúbica em limite $\frac00$:** use $a^3-b^3=(a-b)(a^2+ab+b^2)$ para "racionalizar". (Com derivadas, L'Hôpital também resolve.)`,
    },
    "3.1": {
      check: r`Ache $a$ e $b$ tais que $\displaystyle\lim_{x\to 2}`,
      steps: [
        r`**O denominador zera em $x=2$** ($4-2-2=0$). Se o numerador **não** zerasse lá, teríamos "número $\ne0$ sobre $0$", que explode. Como o limite é $5$ (finito), o numerador **tem** que zerar em $2$.`,
        r`**Primeira condição:** $4+2a+b=0$, ou seja, $b=-4-2a$.`,
        r`**Fatore os dois:** $x^2-x-2=(x-2)(x+1)$. O numerador tem raiz $2$, então tem o fator $(x-2)$: $x^2+ax-4-2a=(x-2)(x+2+a)$ (abra para conferir).`,
        r`**Cancele e calcule o limite:** $\dfrac{x+2+a}{x+1}\to\dfrac{4+a}{3}$. Igualando a $5$: $4+a=15$, $a=11$; e $b=-4-22=-26$.`,
      ],
      pitfalls: [
        r`Substituir $x=2$ direto e igualar a $5$: dá "$\frac{\ldots}{0}$".`,
        r`Esquecer que precisa de duas condições para duas incógnitas.`,
      ],
      takeaway: r`**Limite finito com denominador indo a zero ⟹ o numerador também vai a zero.** Isso dá a primeira equação; fatorar e calcular o limite dá a segunda.`,
    },
    "3.2": {
      check: r`Seja $f$ contínua em $[0,2]$`,
      steps: [
        r`**Transforme o "existe $c$ com $f(c)=f(c+1)$" em "existe raiz".** Defina $g(x)=f(x+1)-f(x)$ em $[0,1]$. Queremos $c$ com $g(c)=0$.`,
        r`**$g$ é contínua:** é diferença de funções contínuas ($x+1$ fica em $[1,2]$, onde $f$ é contínua).`,
        r`**Valores nas pontas:** $g(0)=f(1)-f(0)$ e $g(1)=f(2)-f(1)=f(0)-f(1)$ (usando $f(2)=f(0)$). Ou seja, $g(1)=-g(0)$.`,
        r`**Dois casos.** Se $g(0)=0$, pronto: $c=0$. Se não, $g(0)$ e $g(1)$ têm sinais opostos.`,
        r`**Teorema do Valor Intermediário:** uma função contínua que troca de sinal num intervalo passa por zero. Então existe $c\in(0,1)$ com $g(c)=0$.`,
      ],
      pitfalls: [
        r`Esquecer o caso $g(0)=0$ (aí não há troca de sinal, mas a conclusão vale).`,
        r`Aplicar o TVI sem dizer que $g$ é contínua.`,
      ],
      takeaway: r`**"Prove que existe $c$ com $A(c)=B(c)$":** defina $g=A-B$, mostre que é contínua e que troca de sinal, e use o Teorema do Valor Intermediário.`,
    },
  },

  "derivadas-de-funcoes": {
    "2.0": {
      check: r`$f(x)=|x-1|$ é derivável`,
      steps: [
        r`**Derivável num ponto = as derivadas pela esquerda e pela direita existem e são iguais.** Num "bico", elas diferem.`,
        r`**Pela direita ($x>1$):** $|x-1|=x-1$, cuja derivada é $1$.`,
        r`**Pela esquerda ($x<1$):** $|x-1|=1-x$, cuja derivada é $-1$.`,
        r`**Conclusão:** $1\ne-1$, então não é derivável em $x=1$. No gráfico, é o bico do "V".`,
      ],
      pitfalls: [
        r`Confundir contínua com derivável: $|x-1|$ é contínua em $1$, mas não é derivável.`,
      ],
      takeaway: r`**Módulo e funções por partes:** calcule as derivadas laterais na emenda. Iguais → derivável; diferentes → bico.`,
    },
    "2.1": {
      check: r`Use a definição para derivar $f(x)=\dfrac1{x^2}$`,
      steps: [
        r`**Definição:** $f'(x)=\lim_{h\to0}\dfrac{f(x+h)-f(x)}h=\lim\dfrac{\frac1{(x+h)^2}-\frac1{x^2}}h$.`,
        r`**Junte as frações de cima:** $\dfrac{x^2-(x+h)^2}{x^2(x+h)^2}$. Abrindo, $x^2-(x^2+2xh+h^2)=-2xh-h^2=-h(2x+h)$.`,
        r`**Divida por $h$ (o $h$ cancela):** $\dfrac{-(2x+h)}{x^2(x+h)^2}$.`,
        r`**Faça $h\to0$:** $\dfrac{-2x}{x^2\cdot x^2}=-\dfrac2{x^3}$. Confere com a regra da potência: $(x^{-2})'=-2x^{-3}$ ✓.`,
      ],
      pitfalls: [
        r`Fazer $h=0$ antes de cancelar: dá $\frac00$.`,
        r`Errar o sinal ao abrir $-(x+h)^2$.`,
      ],
      takeaway: r`**Derivada pela definição:** monte o quociente, simplifique até **cancelar o $h$ de baixo**, e só então faça $h\to0$. Com frações, junte tudo num denominador só.`,
    },
    "2.2": {
      check: r`Ache as retas tangentes a $y=x^2$ que passam`,
      steps: [
        r`**O ponto $(0,-4)$ não está na parábola**, então não dá para usar a derivada nele. Chame de $a$ o ponto de tangência (desconhecido).`,
        r`**Tangente em $x=a$:** passa por $(a,a^2)$ com inclinação $2a$: $y=a^2+2a(x-a)=2ax-a^2$.`,
        r`**Exija que passe por $(0,-4)$:** $-4=2a\cdot0-a^2\Rightarrow a^2=4\Rightarrow a=\pm2$.`,
        r`**As retas:** $a=2$: $y=4x-4$. $a=-2$: $y=-4x-4$.`,
      ],
      pitfalls: [
        r`Calcular a derivada em $x=0$ (o ponto dado), que não é o de tangência.`,
      ],
      takeaway: r`**Tangente que passa por um ponto fora da curva:** use um ponto de tangência genérico $a$, escreva a tangente em função de $a$ e imponha que ela passe pelo ponto dado.`,
    },
    "2.3": {
      check: r`$f(x)=x|x|$ é derivável em $x=0$`,
      steps: [
        r`**Na emenda, use a definição:** $f'(0)=\lim_{h\to0}\dfrac{f(h)-f(0)}h=\lim\dfrac{h|h|}{h}=\lim|h|$.`,
        r`**$|h|\to0$ pelos dois lados.** Então o limite existe e $f'(0)=0$.`,
        r`**Por que aqui não tem bico:** $f=x^2$ para $x\ge0$ e $f=-x^2$ para $x<0$. As duas metades chegam em $0$ com inclinação $0$.`,
      ],
      pitfalls: [
        r`Achar que "tem módulo, logo não é derivável": o fator $x$ "amacia" o bico.`,
      ],
      takeaway: r`**Módulo nem sempre gera bico.** Na dúvida, calcule o limite da definição no ponto.`,
    },
    "2.4": {
      check: r`Onde a curva $y=x^3-3x$ tem tangente horizontal`,
      steps: [
        r`**Tangente horizontal = inclinação zero = derivada zero.**`,
        r`**Derive e iguale:** $y'=3x^2-3=0\Rightarrow x^2=1\Rightarrow x=\pm1$.`,
        r`**Os pontos (com o $y$!):** $y(1)=1-3=-2$ e $y(-1)=-1+3=2$. Pontos $(1,-2)$ e $(-1,2)$.`,
      ],
      pitfalls: [
        r`Responder só $x=\pm1$ quando o enunciado pede os pontos.`,
      ],
      takeaway: r`**Tangente horizontal:** $f'(x)=0$. **Tangente paralela a uma reta de inclinação $m$:** $f'(x)=m$.`,
    },
    "3.0": {
      check: r`Ache $a$ e $b$ para que $f(x)=x^2$`,
      steps: [
        r`**Derivável exige duas coisas na emenda:** (1) contínua (os pedaços se encontram); (2) mesmas derivadas laterais (sem bico).`,
        r`**Continuidade em $x=1$:** $1^2=a\cdot1+b$, ou seja, $a+b=1$.`,
        r`**Derivadas laterais em $x=1$:** à esquerda, $(x^2)'=2x=2$; à direita, $(ax+b)'=a$. Então $a=2$.`,
        r`**Logo $b=1-2=-1$.** A reta $y=2x-1$ é justamente a tangente à parábola em $x=1$.`,
      ],
      pitfalls: [
        r`Igualar só as derivadas e esquecer a continuidade (ou o contrário).`,
      ],
      takeaway: r`**Função por partes derivável:** na emenda, iguale os **valores** e as **derivadas**. Duas condições, duas incógnitas.`,
    },
    "3.1": {
      check: r`Seja $f(x)=x^2\sen\frac1x$`,
      steps: [
        r`**Em $x=0$ a fórmula não vale, então use a definição:** $f'(0)=\lim_{h\to0}\dfrac{f(h)-f(0)}h=\lim\dfrac{h^2\sen\frac1h}{h}=\lim h\sen\frac1h$.`,
        r`**O $\sen\frac1h$ oscila sem parar, mas é limitado:** $-1\le\sen\frac1h\le1$. Então $-|h|\le h\sen\frac1h\le|h|$.`,
        r`**Teorema do confronto:** os dois lados vão a $0$, então o meio também. $f'(0)=0$.`,
      ],
      pitfalls: [
        r`Derivar a fórmula $x^2\sen\frac1x$ e substituir $x=0$: ela não vale em $0$ (e a derivada da fórmula nem tem limite lá).`,
        r`Dizer que $\sen\frac1h$ "vai a zero".`,
      ],
      takeaway: r`**(algo que vai a $0$) $\times$ (algo limitado) $\to0$.** Use o confronto. E em pontos onde a função é definida à parte, derive pela definição.`,
    },
    "3.2": {
      check: r`Ache $a$, $b$ e $c$ para que $y=ax^2+bx+c$`,
      steps: [
        r`**Tangente a $y=2x+1$ em $x=0$** significa duas coisas: mesmo valor ($y(0)=2\cdot0+1=1$) e mesma inclinação ($y'(0)=2$).`,
        r`**Valor:** $y(0)=c=1$.`,
        r`**Inclinação:** $y'=2ax+b$, então $y'(0)=b=2$.`,
        r`**Passa por $(1,4)$:** $a+b+c=4\Rightarrow a+2+1=4\Rightarrow a=1$.`,
      ],
      pitfalls: [
        r`Usar só a inclinação na condição de tangência.`,
      ],
      takeaway: r`**Tangência em $x_0$:** $f(x_0)=g(x_0)$ **e** $f'(x_0)=g'(x_0)$.`,
    },
    "3.3": {
      check: r`Para que $k$ a reta $y=kx$ é tangente`,
      steps: [
        r`**Ponto de tangência desconhecido:** chame de $x=a$.`,
        r`**Duas condições:** mesmo valor, $e^a=ka$; mesma inclinação, $e^a=k$ (a derivada de $e^x$ é $e^x$).`,
        r`**Divida uma pela outra:** $\frac{ka}{k}=1\Rightarrow a=1$.`,
        r`**Então** $k=e^1=e$. A reta $y=ex$ toca $e^x$ no ponto $(1,e)$.`,
      ],
      pitfalls: [
        r`Usar só uma condição e ficar com uma equação de duas incógnitas.`,
      ],
      takeaway: r`**"Para que valor a reta é tangente?":** ponto de tangência genérico $a$ + as duas condições (valor e derivada) → sistema.`,
    },
    "3.4": {
      check: r`Se $f(2)=3$ e $f'(2)=-1$`,
      steps: [
        r`**Precisamos de um ponto e de uma inclinação da curva $g$ em $x=2$.**`,
        r`**Ponto:** $g(2)=2f(2)=6$. O ponto é $(2,6)$.`,
        r`**Inclinação pela regra do produto:** $g'(x)=f(x)+xf'(x)$, então $g'(2)=3+2\cdot(-1)=1$.`,
        r`**Reta:** $y=6+1\cdot(x-2)=x+4$.`,
      ],
      pitfalls: [
        r`Escrever $g'=f'$ (esquecendo a regra do produto).`,
      ],
      takeaway: r`**Reta tangente:** $y=g(x_0)+g'(x_0)(x-x_0)$. Mesmo sem saber $f$, as regras de derivação com os valores dados resolvem.`,
    },
  },

  "tecnicas-de-derivacao": {
    "2.0": {
      check: r`Em $x^2+xy+y^3=3$, ache $y'$`,
      steps: [
        r`**Derivação implícita:** derive os dois lados em relação a $x$, lembrando que $y$ é função de $x$. Todo termo com $y$ ganha um $y'$ (regra da cadeia).`,
        r`**Termo a termo:** $(x^2)'=2x$; $(xy)'=y+xy'$ (produto); $(y^3)'=3y^2y'$; $(3)'=0$.`,
        r`**Equação:** $2x+y+xy'+3y^2y'=0$.`,
        r`**Substitua o ponto antes de isolar (fica mais fácil):** em $(1,1)$: $2+1+y'+3y'=0\Rightarrow4y'=-3\Rightarrow y'=-\frac34$.`,
      ],
      pitfalls: [
        r`Derivar $y^3$ como $3y^2$ (sem o $y'$).`,
        r`Derivar $xy$ como $y'$ ou $xy'$ (esquecendo a regra do produto).`,
      ],
      takeaway: r`**Implícita:** derive tudo em $x$, cada $y$ ganha $y'$, junte os termos com $y'$ e isole. Com ponto dado, substitua antes de isolar.`,
    },
    "2.1": {
      check: r`No círculo $x^2+y^2=25$, calcule $y'$ e $y''$`,
      steps: [
        r`**Primeira derivada:** $2x+2yy'=0\Rightarrow y'=-\frac xy$. Em $(3,4)$: $y'=-\frac34$.`,
        r`**Segunda derivada: derive $y'=-\frac xy$ (quociente), lembrando que $y$ depende de $x$:** $y''=-\dfrac{1\cdot y-x\cdot y'}{y^2}$.`,
        r`**Troque $y'=-\frac xy$:** $y''=-\dfrac{y+\frac{x^2}y}{y^2}=-\dfrac{y^2+x^2}{y^3}$.`,
        r`**Use a equação do círculo:** $x^2+y^2=25$, então $y''=-\frac{25}{y^3}$. Em $y=4$: $-\frac{25}{64}$.`,
      ],
      pitfalls: [
        r`Derivar $\frac xy$ tratando $y$ como constante.`,
      ],
      takeaway: r`**$y''$ implícita:** derive a expressão de $y'$, troque $y'$ pela fórmula dele e simplifique usando a equação original.`,
    },
    "2.2": {
      check: r`Em $e^{xy}=x+y$, ache $y'$`,
      steps: [
        r`**Lado esquerdo, regra da cadeia:** $(e^{xy})'=e^{xy}\cdot(xy)'=e^{xy}(y+xy')$.`,
        r`**Lado direito:** $1+y'$.`,
        r`**No ponto $(0,1)$:** $e^0(1+0)=1+y'\Rightarrow1=1+y'\Rightarrow y'=0$.`,
      ],
      pitfalls: [
        r`Derivar $e^{xy}$ como $e^{xy}$ (sem a derivada de dentro).`,
      ],
      takeaway: r`**$e^{\text{algo}}$:** derivada é $e^{\text{algo}}\cdot(\text{algo})'$. Se o "algo" tem $y$, aparece $y'$.`,
    },
    "2.3": {
      check: r`Derive $y=\ln(\sec x+\tg x)$`,
      steps: [
        r`**Derivada do ln:** $(\ln u)'=\frac{u'}u$, com $u=\sec x+\tg x$.`,
        r`**Derivada de dentro:** $u'=\sec x\tg x+\sec^2x$.`,
        r`**Fatore $\sec x$ em cima:** $u'=\sec x(\tg x+\sec x)$, que é $\sec x\cdot u$.`,
        r`**Cancele:** $\frac{\sec x\cdot u}{u}=\sec x$. (Por isso $\int\sec x\,dx=\ln|\sec x+\tg x|+C$.)`,
      ],
      pitfalls: [
        r`Errar $(\sec x)'=\sec x\tg x$.`,
      ],
      takeaway: r`**$\ln(u)$:** derivada $\frac{u'}{u}$. Depois de derivar, sempre tente fatorar: muitas vezes algo cancela.`,
    },
    "2.4": {
      check: r`Derive $y=(\sen x)^x`,
      steps: [
        r`**Variável na base e no expoente:** nem regra da potência nem da exponencial servem. Use **derivação logarítmica**.`,
        r`**Aplique $\ln$:** $\ln y=x\ln(\sen x)$.`,
        r`**Derive os dois lados:** $\frac{y'}y=\ln(\sen x)+x\cdot\frac{\cos x}{\sen x}$ (regra do produto e da cadeia).`,
        r`**Isole $y'$:** $y'=(\sen x)^x\left(\ln\sen x+x\cotg x\right)$.`,
      ],
      pitfalls: [
        r`Usar $(u^n)'=nu^{n-1}u'$ com $n=x$: só vale para expoente constante.`,
        r`Esquecer de multiplicar por $y$ no fim.`,
      ],
      takeaway: r`**$f(x)^{g(x)}$:** tire $\ln$, derive e multiplique por $y$. Ou escreva $e^{g\ln f}$.`,
    },
    "3.0": {
      check: r`Derive $y=\dfrac{(x^2+1)^3\sqrt{x}}{x+2}`,
      steps: [
        r`**Produto e quociente juntos dão uma conta enorme.** A derivação logarítmica transforma produto em soma e quociente em diferença.`,
        r`**$\ln$ dos dois lados (pode, pois tudo é positivo com $x>0$):** $\ln y=3\ln(x^2+1)+\frac12\ln x-\ln(x+2)$.`,
        r`**Derive termo a termo:** $\frac{y'}y=\frac{3\cdot2x}{x^2+1}+\frac1{2x}-\frac1{x+2}$.`,
        r`**Multiplique por $y$:** $y'=\dfrac{(x^2+1)^3\sqrt x}{x+2}\left(\dfrac{6x}{x^2+1}+\dfrac1{2x}-\dfrac1{x+2}\right)$.`,
      ],
      pitfalls: [
        r`Esquecer a cadeia em $\ln(x^2+1)$: a derivada é $\frac{2x}{x^2+1}$.`,
      ],
      takeaway: r`**Muitos produtos, quocientes e potências:** derivação logarítmica. As propriedades do $\ln$ separam tudo em parcelas simples.`,
    },
    "3.1": {
      check: r`Sabendo que $g(1)=3$, $g'(1)=5$`,
      steps: [
        r`**Regra da cadeia:** $(f\circ g)'(x)=f'(g(x))\cdot g'(x)$.`,
        r`**Em $x=1$:** $f'(g(1))\cdot g'(1)=f'(3)\cdot5=2\cdot5=10$.`,
      ],
      pitfalls: [
        r`Calcular $f'(1)$ em vez de $f'(g(1))=f'(3)$.`,
      ],
      takeaway: r`**Cadeia:** a derivada de fora é calculada **no valor de dentro**. Atenção para qual ponto usar em cada derivada.`,
    },
    "3.2": {
      check: r`Use derivação implícita em $\tg y=x$`,
      steps: [
        r`**$y=\operatorname{arctg}x$ é o mesmo que $\tg y=x$.** Derive implicitamente: $\sec^2y\cdot y'=1$.`,
        r`**Isole:** $y'=\frac1{\sec^2y}$.`,
        r`**Volte para $x$:** $\sec^2y=1+\tg^2y=1+x^2$. Então $y'=\frac1{1+x^2}$.`,
      ],
      pitfalls: [
        r`Deixar a resposta em função de $y$.`,
      ],
      takeaway: r`**Derivada de inversa:** escreva $f(y)=x$, derive implicitamente e use uma identidade para escrever o resultado em $x$.`,
    },
    "3.3": {
      check: r`Ache a reta tangente à curva $x^3+y^3=6xy$`,
      steps: [
        r`**Implícita:** $3x^2+3y^2y'=6y+6xy'$ (do lado direito, regra do produto).`,
        r`**Substitua $(3,3)$:** $27+27y'=18+18y'\Rightarrow9y'=-9\Rightarrow y'=-1$.`,
        r`**Reta:** $y=3-1\cdot(x-3)=-x+6$.`,
      ],
      pitfalls: [
        r`Esquecer a regra do produto em $6xy$.`,
      ],
      takeaway: r`**Tangente a curva implícita:** derive implicitamente, ache $y'$ no ponto e use $y=y_0+y'(x-x_0)$.`,
    },
    "3.4": {
      check: r`Derive $y=x^{\ln x}`,
      steps: [
        r`**$x$ na base e no expoente → derivação logarítmica.** $\ln y=\ln x\cdot\ln x=(\ln x)^2$.`,
        r`**Derive:** $\frac{y'}y=2\ln x\cdot\frac1x$ (cadeia).`,
        r`**Isole:** $y'=\frac{2\ln x}{x}\,x^{\ln x}$.`,
      ],
      pitfalls: [
        r`Tratar $\ln x$ como constante no expoente.`,
      ],
      takeaway: r`**Expoente variável:** derivação logarítmica sempre funciona.`,
    },
  },

  "regra-de-lhopital": {
    "2.0": {
      check: r`Calcule $\displaystyle\lim_{x\to\infty}\left(1+\frac3x\right)^x$`,
      steps: [
        r`**Que forma é essa:** a base vai a $1$ e o expoente a $\infty$: "$1^\infty$", indeterminado (não é $1$!).`,
        r`**Tire o expoente com $\ln$:** $L=\lim y$, $\ln y=x\ln\left(1+\frac3x\right)$. Isso é "$\infty\cdot0$".`,
        r`**Transforme em quociente:** $\dfrac{\ln(1+3/x)}{1/x}$, que é $\frac00$. Agora L'Hôpital.`,
        r`**Derivadas:** em cima, $\frac{-3/x^2}{1+3/x}$; embaixo, $-\frac1{x^2}$. Quociente: $\frac3{1+3/x}\to3$.`,
        r`**Volte da log:** $\ln y\to3$, então $y\to e^3$.`,
      ],
      pitfalls: [
        r`Dizer que $1^\infty=1$.`,
        r`Esquecer de voltar: a resposta não é $3$, é $e^3$.`,
      ],
      takeaway: r`**Formas $1^\infty$, $0^0$, $\infty^0$:** tome $\ln$, transforme em $\frac00$ ou $\frac\infty\infty$, use L'Hôpital e volte com $e^{(\ldots)}$. Guarde: $\left(1+\frac ax\right)^x\to e^a$.`,
    },
    "2.1": {
      check: r`Calcule $\displaystyle\lim_{x\to0^+}x^x$`,
      steps: [
        r`**Forma $0^0$:** indeterminada. Escreva $x^x=e^{x\ln x}$.`,
        r`**Estude o expoente:** $x\ln x$ é "$0\cdot(-\infty)$". Como quociente: $\frac{\ln x}{1/x}$, forma $\frac{-\infty}{\infty}$.`,
        r`**L'Hôpital:** $\frac{1/x}{-1/x^2}=-x\to0$.`,
        r`**Volte:** $x^x=e^{x\ln x}\to e^0=1$.`,
      ],
      pitfalls: [
        r`Dizer $0^0=0$ ou $0^0$ "não existe".`,
      ],
      takeaway: r`**Potência com variável no expoente:** $f^g=e^{g\ln f}$. Calcule o limite do expoente e aplique $e$.`,
    },
    "2.2": {
      check: r`Calcule $\displaystyle\lim_{x\to\infty}x\left(e^{1/x}-1\right)`,
      steps: [
        r`**Forma $\infty\cdot0$.** Troque $t=\frac1x$: quando $x\to\infty$, $t\to0^+$.`,
        r`**Fica:** $\dfrac{e^t-1}t$, forma $\frac00$.`,
        r`**L'Hôpital:** $\frac{e^t}1\to1$.`,
      ],
      pitfalls: [
        r`Aplicar L'Hôpital num produto: primeiro transforme em quociente.`,
      ],
      takeaway: r`**$\infty\cdot0$:** reescreva como quociente ($\frac{0}{1/\infty}$). A troca $t=\frac1x$ costuma simplificar.`,
    },
    "2.3": {
      check: r`Calcule $\displaystyle\lim_{x\to0}\frac{e^x-1-x-\frac{x^2}2}{x^3}`,
      steps: [
        r`**$\frac00$ em $x=0$.** Derive em cima e embaixo: $\frac{e^x-1-x}{3x^2}$, ainda $\frac00$.`,
        r`**De novo:** $\frac{e^x-1}{6x}$, ainda $\frac00$.`,
        r`**Terceira vez:** $\frac{e^x}6\to\frac16$.`,
        r`**Por que $\frac16$:** o numerador é $e^x$ menos o começo da série de Taylor ($1+x+\frac{x^2}2$); sobra $\frac{x^3}6+\ldots$.`,
      ],
      pitfalls: [
        r`Aplicar L'Hôpital quando a forma já não é indeterminada (confira a cada vez).`,
      ],
      takeaway: r`**L'Hôpital pode ser repetido**, desde que a forma continue $\frac00$ ou $\frac\infty\infty$. Confira antes de cada aplicação.`,
    },
    "2.4": {
      check: r`Calcule $\displaystyle\lim_{x\to1}\left(\frac1{\ln x}-\frac1{x-1}\right)`,
      steps: [
        r`**Forma $\infty-\infty$:** junte numa fração só: $\dfrac{x-1-\ln x}{(x-1)\ln x}$, forma $\frac00$.`,
        r`**L'Hôpital:** em cima, $1-\frac1x$; embaixo (produto), $\ln x+(x-1)\frac1x$. Multiplicando tudo por $x$: $\dfrac{x-1}{x\ln x+x-1}$, ainda $\frac00$.`,
        r`**De novo:** em cima $1$; embaixo $\ln x+1+1=\ln x+2$. Em $x=1$: $\frac12$.`,
      ],
      pitfalls: [
        r`Derivar cada fração separadamente: L'Hôpital é só para um quociente.`,
      ],
      takeaway: r`**$\infty-\infty$ com frações:** junte num denominador comum para virar $\frac00$, depois L'Hôpital.`,
    },
    "3.0": {
      check: r`Calcule $\displaystyle\lim_{x\to0}\left(\frac1x-\frac1{\sen x}\right)`,
      steps: [
        r`**$\infty-\infty$ → uma fração:** $\dfrac{\sen x-x}{x\sen x}$, forma $\frac00$.`,
        r`**L'Hôpital:** $\dfrac{\cos x-1}{\sen x+x\cos x}$, ainda $\frac00$.`,
        r`**De novo:** em cima $-\sen x$; embaixo $\cos x+\cos x-x\sen x=2\cos x-x\sen x$.`,
        r`**Em $x=0$:** $\frac{0}{2}=0$.`,
      ],
      pitfalls: [
        r`Errar a derivada de $x\sen x$ (produto): $\sen x+x\cos x$.`,
      ],
      takeaway: r`**Junte, derive, confira a forma, derive de novo.** Em zero, lembre que $\sen x-x$ é "pequeno de ordem 3".`,
    },
    "3.1": {
      check: r`Calcule $\displaystyle\lim_{x\to0^+}(1+\sen x)^{1/x}`,
      steps: [
        r`**Forma $1^\infty$.** $\ln y=\frac{\ln(1+\sen x)}{x}$, forma $\frac00$.`,
        r`**L'Hôpital:** $\dfrac{\frac{\cos x}{1+\sen x}}{1}\to\frac11=1$.`,
        r`**Volte:** $y\to e^1=e$.`,
      ],
      pitfalls: [
        r`Esquecer a cadeia: $(\ln(1+\sen x))'=\frac{\cos x}{1+\sen x}$.`,
      ],
      takeaway: r`**$1^\infty$:** $\lim(1+u)^{1/v}=e^{\lim u/v}$ quando $u,v\to0$. Aqui $\frac{\sen x}x\to1$.`,
    },
    "3.2": {
      check: r`Calcule $\displaystyle\lim_{x\to\infty}\left(\frac{x}{x+1}\right)^x`,
      steps: [
        r`**Forma $1^\infty$.** $\ln y=x\ln\frac x{x+1}=\dfrac{\ln x-\ln(x+1)}{1/x}$, forma $\frac00$.`,
        r`**L'Hôpital:** em cima, $\frac1x-\frac1{x+1}=\frac1{x(x+1)}$; embaixo, $-\frac1{x^2}$.`,
        r`**Quociente:** $\frac1{x(x+1)}\cdot(-x^2)=-\frac{x}{x+1}\to-1$.`,
        r`**Volte:** $y\to e^{-1}=\frac1e$. (Também sai de $\left(1-\frac1{x+1}\right)^x\approx e^{-1}$.)`,
      ],
      pitfalls: [
        r`Achar que $\frac x{x+1}\to1$ resolve tudo e responder $1$.`,
      ],
      takeaway: r`**$\left(1+\frac ax\right)^x\to e^a$** vale também com $a$ negativo. Reconhecer essa forma economiza o L'Hôpital.`,
    },
    "3.3": {
      check: r`Calcule $\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+x}-x\right)`,
      steps: [
        r`**$\infty-\infty$ com raiz → conjugado:** $\dfrac{(x^2+x)-x^2}{\sqrt{x^2+x}+x}=\dfrac{x}{\sqrt{x^2+x}+x}$.`,
        r`**Divida em cima e embaixo por $x$ (positivo aqui):** $\dfrac1{\sqrt{1+\frac1x}+1}$.`,
        r`**Limite:** $\frac1{1+1}=\frac12$.`,
      ],
      pitfalls: [
        r`Achar que dá $0$ porque "$\sqrt{x^2+x}\approx x$".`,
      ],
      takeaway: r`**$\sqrt{x^2+bx}-x\to\frac b2$** quando $x\to+\infty$. O conjugado mostra de onde vem isso.`,
    },
    "3.4": {
      check: r`Mostre que $\displaystyle\lim_{x\to\infty}\frac{x+\sen x}{x}=1`,
      steps: [
        r`**L'Hôpital daria $\frac{1+\cos x}{1}$**, que oscila entre $0$ e $2$ e não tem limite. A regra só garante algo quando o limite das derivadas **existe**; quando não existe, ela não diz nada.`,
        r`**Direto:** $\frac{x+\sen x}x=1+\frac{\sen x}x$.`,
        r`**Confronto:** $\left|\frac{\sen x}x\right|\le\frac1x\to0$. Então o limite é $1$.`,
      ],
      pitfalls: [
        r`Concluir "o limite não existe" porque o L'Hôpital não deu.`,
      ],
      takeaway: r`**L'Hôpital é uma ferramenta, não uma definição.** Se o quociente das derivadas não tem limite, tente outro caminho (simplificar, confronto).`,
    },
  },

  "taxa-de-variacao-e-taxas-relacionadas": {
    "2.0": {
      check: r`Uma pessoa de $2$ m se afasta de um poste`,
      steps: [
        r`**Desenhe e nomeie:** $x$ = distância da pessoa ao poste; $s$ = comprimento da sombra. A ponta da sombra fica a $x+s$ do poste. Sabemos $\frac{dx}{dt}=1{,}5$.`,
        r`**Relação fixa (semelhança de triângulos):** o triângulo grande (poste, altura $6$, base $x+s$) e o pequeno (pessoa, altura $2$, base $s$): $\frac6{x+s}=\frac2s$.`,
        r`**Simplifique:** $6s=2x+2s\Rightarrow s=\frac x2$. A ponta está em $x+s=\frac32x$.`,
        r`**Derive em $t$:** velocidade da ponta $=\frac32\frac{dx}{dt}=\frac32\cdot1{,}5=2{,}25$ m/s.`,
      ],
      pitfalls: [
        r`Calcular a velocidade com que a **sombra cresce** ($0{,}75$ m/s) em vez da velocidade da **ponta**.`,
      ],
      takeaway: r`**Taxas relacionadas:** (1) desenhe e nomeie as variáveis; (2) ache uma relação que vale **sempre** (Pitágoras, semelhança, volume); (3) derive em $t$; (4) só no fim substitua os valores do instante.`,
    },
    "2.1": {
      check: r`Um ponto anda sobre $y=x^2$`,
      steps: [
        r`**Distância à origem:** $D=\sqrt{x^2+y^2}=\sqrt{x^2+x^4}$ (na curva, $y=x^2$).`,
        r`**Derive em $t$ (cadeia):** $D'=\dfrac{(2x+4x^3)x'}{2\sqrt{x^2+x^4}}=\dfrac{(x+2x^3)x'}{D}$.`,
        r`**Em $x=3$:** $D=\sqrt{9+81}=\sqrt{90}$; $x+2x^3=3+54=57$; $x'=2$. $D'=\frac{114}{\sqrt{90}}=\frac{38}{\sqrt{10}}\approx12{,}0$.`,
      ],
      pitfalls: [
        r`Substituir $x=3$ antes de derivar (aí $D$ vira constante e a derivada dá $0$).`,
      ],
      takeaway: r`**Nunca substitua os valores do instante antes de derivar.** Primeiro a relação geral, depois a derivada, depois os números.`,
    },
    "2.2": {
      check: r`Um cocho de $5$ m tem seção`,
      steps: [
        r`**Volume em função do nível $h$:** a seção é um triângulo. Por semelhança, com altura total $1$ e topo $2$, a largura da água no nível $h$ é $2h$. Área da seção: $\frac{2h\cdot h}2=h^2$. Volume: $V=5h^2$.`,
        r`**Derive:** $\frac{dV}{dt}=10h\frac{dh}{dt}$.`,
        r`**No instante:** $0{,}5=10\cdot0{,}5\cdot\frac{dh}{dt}\Rightarrow\frac{dh}{dt}=0{,}1$ m/min.`,
      ],
      pitfalls: [
        r`Usar a largura total ($2$ m) em vez da largura no nível $h$.`,
      ],
      takeaway: r`**Recipiente com forma:** escreva o volume em função **só** do nível (use semelhança para eliminar a largura ou o raio), derive e substitua.`,
    },
    "2.3": {
      check: r`Um avião voa a $6$ km de altura`,
      steps: [
        r`**Variáveis:** $x$ = distância horizontal ao radar ($x'=600$); $D$ = distância ao radar. Pitágoras: $D^2=x^2+36$.`,
        r`**Derive:** $2DD'=2xx'\Rightarrow DD'=xx'$.`,
        r`**Instante:** $D=10\Rightarrow x=\sqrt{100-36}=8$. $10D'=8\cdot600\Rightarrow D'=480$ km/h.`,
      ],
      pitfalls: [
        r`Achar que $D'=600$: só a parte horizontal cresce a $600$.`,
      ],
      takeaway: r`**Pitágoras com um lado fixo:** $DD'=xx'$. A taxa da hipotenusa é a da perna vezes o cosseno do ângulo ($\frac xD$).`,
    },
    "2.4": {
      check: r`Uma escada de $5$ m escorrega`,
      steps: [
        r`**Relação com o ângulo:** com $\theta$ o ângulo com o chão e $y$ a altura do topo, $\sen\theta=\frac y5$.`,
        r`**Derive:** $\cos\theta\,\theta'=\frac{y'}5$.`,
        r`**Instante:** $y=3$, então o pé está a $4$ e $\cos\theta=\frac45$. Com $y'=-0{,}2$: $\frac45\theta'=-0{,}04\Rightarrow\theta'=-0{,}05$ rad/s.`,
      ],
      pitfalls: [
        r`Esquecer o sinal negativo (o topo desce).`,
        r`Responder em graus: a derivada sai em radianos por segundo.`,
      ],
      takeaway: r`**Taxas com ângulo:** use a função trigonométrica que liga o ângulo às variáveis conhecidas. Derive com a cadeia ($(\sen\theta)'=\cos\theta\,\theta'$).`,
    },
    "3.0": {
      check: r`Um tanque cônico de ponta para baixo`,
      steps: [
        r`**Volume do cone de água:** $V=\frac13\pi r^2h$, mas o raio $r$ da superfície da água muda com $h$.`,
        r`**Elimine $r$ por semelhança:** o tanque tem raio $3$ e altura $6$, então $\frac rh=\frac36\Rightarrow r=\frac h2$. $V=\frac13\pi\frac{h^2}4h=\frac{\pi h^3}{12}$.`,
        r`**Derive:** $V'=\frac{\pi h^2}4h'$.`,
        r`**Instante:** $h=4$, $V'=-2$ (sai água): $-2=4\pi h'\Rightarrow h'=-\frac1{2\pi}\approx-0{,}16$ m/min. O nível baixa a $\frac1{2\pi}$ m/min.`,
      ],
      pitfalls: [
        r`Derivar $V=\frac13\pi r^2h$ com $r$ constante.`,
        r`Esquecer que "sai" significa $V'<0$.`,
      ],
      takeaway: r`**Tanque cônico:** semelhança para escrever $r$ em função de $h$; depois $V=\frac13\pi r(h)^2h$, uma variável só.`,
    },
    "3.1": {
      check: r`Areia cai a $10\ \text{m}^3/\text{min}$`,
      steps: [
        r`**Altura igual ao diâmetro:** $h=2r$, então $r=\frac h2$.`,
        r`**Volume em $h$:** $V=\frac13\pi\left(\frac h2\right)^2h=\frac{\pi h^3}{12}$.`,
        r`**Derive:** $V'=\frac{\pi h^2}4h'$. Com $h=5$ e $V'=10$: $10=\frac{25\pi}4h'\Rightarrow h'=\frac{40}{25\pi}=\frac8{5\pi}\approx0{,}51$ m/min.`,
      ],
      pitfalls: [
        r`Usar $r=h$ (confundir diâmetro com raio).`,
      ],
      takeaway: r`**Relação geométrica fixa** (aqui $h=2r$) serve para deixar o volume com uma variável só.`,
    },
    "3.2": {
      check: r`Um ponto percorre $x^2+y^2=25$`,
      steps: [
        r`**Derive a equação em $t$:** $2xx'+2yy'=0\Rightarrow xx'+yy'=0$.`,
        r`**Instante $(3,4)$, $x'=3$:** $9+4y'=0\Rightarrow y'=-\frac94$.`,
        r`**Faz sentido:** em $(3,4)$, andando para a direita no círculo, o ponto desce.`,
      ],
      pitfalls: [
        r`Esquecer que $y$ também depende de $t$.`,
      ],
      takeaway: r`**Curva fixa + ponto andando:** derive a equação da curva em $t$ e substitua.`,
    },
    "3.3": {
      check: r`Dois resistores em paralelo`,
      steps: [
        r`**Derive a relação em $t$:** $-\frac{R'}{R^2}=-\frac{R_1'}{R_1^2}-\frac{R_2'}{R_2^2}$, ou seja, $R'=R^2\left(\frac{R_1'}{R_1^2}+\frac{R_2'}{R_2^2}\right)$.`,
        r`**Valor de $R$ no instante:** $\frac1R=\frac1{80}+\frac1{100}=\frac{9}{400}\Rightarrow R=\frac{400}9$.`,
        r`**Taxas:** $R_1'=0{,}3$, $R_2'=-0{,}2$ (diminui). $\frac{0{,}3}{6400}-\frac{0{,}2}{10000}=0{,}000046875-0{,}00002=0{,}000026875$.`,
        r`**Conta:** $R'=\frac{160000}{81}\cdot0{,}000026875=\frac{43}{810}\approx0{,}053\,\Omega/\text{s}$.`,
      ],
      pitfalls: [
        r`Errar a derivada de $\frac1R$: é $-\frac{R'}{R^2}$.`,
        r`Esquecer o sinal negativo de $R_2'$.`,
      ],
      takeaway: r`**Relação com inversos:** $(\frac1u)'=-\frac{u'}{u^2}$. Derive a relação inteira e só depois substitua.`,
    },
    "3.4": {
      check: r`Entra água a $9\ \text{m}^3/\text{min}$ num tanque cilíndrico`,
      steps: [
        r`**Volume do cilindro de água:** $V=\pi r^2h=9\pi h$ (o raio é fixo).`,
        r`**Derive:** $V'=9\pi h'$. Com $V'=9$: $h'=\frac1\pi$ m/min.`,
        r`**Constante:** como a seção não muda com a altura, o nível sobe sempre no mesmo ritmo (diferente do cone).`,
      ],
      pitfalls: [
        r`Procurar um "instante" que o enunciado não dá: aqui não precisa.`,
      ],
      takeaway: r`**Seção constante → nível sobe a taxa constante:** $h'=\frac{V'}{\text{área da seção}}$.`,
    },
  },

  "esboco-de-grafico": {
    "2.0": {
      check: r`Estude $f(x)=\dfrac{x}{x^2+1}$`,
      steps: [
        r`**Domínio:** todos os reais ($x^2+1$ nunca zera). Então não há assíntota vertical.`,
        r`**Derivada (quociente):** $f'=\frac{(x^2+1)-x\cdot2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}$. Zera em $x=\pm1$.`,
        r`**Sinal de $f'$:** o denominador é positivo; o sinal é o de $1-x^2$: positivo entre $-1$ e $1$, negativo fora. Então $f$ desce, sobe, desce: mínimo em $-1$ e máximo em $1$.`,
        r`**Valores:** $f(1)=\frac12$, $f(-1)=-\frac12$.`,
        r`**Infinito:** grau de cima ($1$) menor que o de baixo ($2$): $f\to0$. Assíntota horizontal $y=0$.`,
      ],
      pitfalls: [
        r`Classificar máximo e mínimo sem olhar o sinal de $f'$.`,
      ],
      takeaway: r`**Roteiro de esboço:** domínio → assíntotas → $f'$ (crescimento e extremos) → $f''$ (concavidade) → valores importantes.`,
    },
    "2.1": {
      check: r`Estude $f(x)=\dfrac{x^2}{x-1}$`,
      steps: [
        r`**Domínio:** $x\ne1$. Em $x\to1$ o denominador zera e o numerador não: **assíntota vertical** $x=1$.`,
        r`**Derivada:** $f'=\frac{2x(x-1)-x^2}{(x-1)^2}=\frac{x^2-2x}{(x-1)^2}=\frac{x(x-2)}{(x-1)^2}$. Zera em $0$ e $2$.`,
        r`**Sinais:** $f'>0$ para $x<0$, $f'<0$ entre $0$ e $2$ (exceto em $1$), $f'>0$ para $x>2$. Máximo local em $0$ ($f=0$), mínimo local em $2$ ($f=4$).`,
        r`**Assíntota oblíqua:** dividindo, $\frac{x^2}{x-1}=x+1+\frac1{x-1}$. O último termo vai a $0$: $y=x+1$.`,
      ],
      pitfalls: [
        r`Achar que o máximo local ($0$) deveria ser maior que o mínimo local ($4$): são locais, em ramos diferentes.`,
      ],
      takeaway: r`**Grau de cima = grau de baixo + 1 → assíntota oblíqua.** Faça a divisão de polinômios: o quociente é a reta.`,
    },
    "2.2": {
      check: r`Estude $f(x)=e^{-x^2}$`,
      steps: [
        r`**Simetria:** $f(-x)=f(x)$, é par. Basta estudar $x\ge0$ e espelhar.`,
        r`**$f'=-2xe^{-x^2}$:** zera só em $0$; positiva antes, negativa depois. Máximo em $0$, $f(0)=1$.`,
        r`**$f''=(4x^2-2)e^{-x^2}$:** zera em $x=\pm\frac1{\sqrt2}$ e troca de sinal: pontos de inflexão.`,
        r`**Infinito:** $e^{-x^2}\to0$: assíntota $y=0$. É a "curva do sino".`,
      ],
      pitfalls: [
        r`Esquecer o fator $-2x$ da cadeia na derivada.`,
      ],
      takeaway: r`**Inflexão:** onde $f''$ **troca de sinal** (não basta zerar). Simetria economiza metade do trabalho.`,
    },
    "2.3": {
      check: r`Ache os extremos de $f(x)=\sen x+\cos x$`,
      steps: [
        r`**Intervalo fechado → extremos absolutos estão nos críticos ou nas pontas.**`,
        r`**Críticos:** $f'=\cos x-\sen x=0\iff\tg x=1$: $x=\frac\pi4$ e $\frac{5\pi}4$.`,
        r`**Valores:** $f\left(\frac\pi4\right)=\sqrt2$; $f\left(\frac{5\pi}4\right)=-\sqrt2$; nas pontas, $f(0)=f(2\pi)=1$.`,
        r`**Compare:** máximo $\sqrt2$ e mínimo $-\sqrt2$.`,
      ],
      pitfalls: [
        r`Esquecer de comparar com as pontas.`,
      ],
      takeaway: r`**Extremos absolutos em $[a,b]$:** lista = críticos + pontas. Calcule $f$ em todos e pegue o maior e o menor.`,
    },
    "2.4": {
      check: r`Ache os extremos absolutos de $f(x)=x-2\sen x$`,
      steps: [
        r`**Críticos:** $f'=1-2\cos x=0\iff\cos x=\frac12$: em $[0,\pi]$, só $x=\frac\pi3$.`,
        r`**Candidatos:** $f(0)=0$; $f\left(\frac\pi3\right)=\frac\pi3-\sqrt3\approx-0{,}69$; $f(\pi)=\pi$.`,
        r`**Compare:** máximo $\pi$ (em $x=\pi$) e mínimo $\frac\pi3-\sqrt3$ (em $\frac\pi3$).`,
      ],
      pitfalls: [
        r`Achar que o crítico é sempre o máximo: aqui o máximo está na ponta.`,
      ],
      takeaway: r`**Intervalo fechado:** o extremo pode estar na ponta. Sempre compare.`,
    },
    "3.0": {
      check: r`Estude $f(x)=x^{2/3}$ em torno`,
      steps: [
        r`**Derivada:** $f'=\frac23x^{-1/3}=\frac2{3\sqrt[3]x}$, que **não existe** em $x=0$. Ponto crítico também é onde a derivada não existe.`,
        r`**Sinal:** para $x<0$, $\sqrt[3]x<0$ e $f'<0$ (desce); para $x>0$, $f'>0$ (sobe). Mínimo em $0$, com $f(0)=0$.`,
        r`**Forma:** perto de $0$, $|f'|\to\infty$: as tangentes ficam verticais dos dois lados. É um bico pontudo (cúspide).`,
        r`**Concavidade:** $f''=-\frac29x^{-4/3}<0$ para $x\ne0$: côncava para baixo nos dois lados.`,
      ],
      pitfalls: [
        r`Procurar críticos só onde $f'=0$ e perder o $x=0$.`,
      ],
      takeaway: r`**Pontos críticos = $f'=0$ ou $f'$ não existe** (dentro do domínio). O sinal de $f'$ dos dois lados decide se é extremo.`,
    },
    "3.1": {
      check: r`Estude $f(x)=x^{1/3}(x-4)$`,
      steps: [
        r`**Abra:** $f=x^{4/3}-4x^{1/3}$. Derivada: $f'=\frac43x^{1/3}-\frac43x^{-2/3}=\frac43x^{-2/3}(x-1)$.`,
        r`**Críticos:** $f'=0$ em $x=1$; $f'$ não existe em $x=0$.`,
        r`**Sinal:** $x^{-2/3}>0$ sempre (fora do $0$), então o sinal é o de $x-1$: negativo antes de $1$, positivo depois. Mínimo em $1$: $f(1)=-3$.`,
        r`**Em $x=0$:** $f'$ não troca de sinal (é negativa dos dois lados): não há extremo, só tangente vertical.`,
      ],
      pitfalls: [
        r`Achar que todo ponto crítico é extremo: em $0$ não é.`,
      ],
      takeaway: r`**Crítico sem troca de sinal de $f'$ não é extremo.** Fatore $f'$ para ler o sinal fácil.`,
    },
    "3.2": {
      check: r`Quantas raízes reais tem $x^3-3x+1=0$`,
      steps: [
        r`**Ideia:** contar quantas vezes o gráfico corta o eixo $x$, olhando os extremos locais.`,
        r`**Extremos:** $f'=3x^2-3=0$ em $x=\pm1$. Máximo local em $-1$: $f(-1)=-1+3+1=3$. Mínimo local em $1$: $f(1)=1-3+1=-1$.`,
        r`**Raciocínio:** $f$ vem de $-\infty$, sobe até $3$ (corta uma vez), desce até $-1$ (corta de novo), sobe para $+\infty$ (corta a terceira).`,
      ],
      pitfalls: [
        r`Tentar achar as raízes exatas: não é preciso (nem são bonitas).`,
      ],
      takeaway: r`**Cúbica com máximo local $>0$ e mínimo local $<0$ tem 3 raízes reais.** Se os dois têm o mesmo sinal, só 1.`,
    },
    "3.3": {
      check: r`Para quais $k$ a função $f(x)=x^3+kx$`,
      steps: [
        r`**Extremo local exige que $f'$ troque de sinal.** $f'=3x^2+k$.`,
        r`**Se $k>0$:** $f'>0$ sempre: estritamente crescente, sem extremos.`,
        r`**Se $k=0$:** $f'=3x^2\ge0$, zera em $0$ mas não troca de sinal: sem extremos.`,
        r`**Se $k<0$:** $f'=0$ em $x=\pm\sqrt{-k/3}$, com troca de sinal: máximo e mínimo locais.`,
      ],
      pitfalls: [
        r`Incluir $k=0$: $x^3$ tem $f'(0)=0$, mas não tem extremo.`,
      ],
      takeaway: r`**$f'=0$ não basta para extremo:** precisa trocar de sinal. Discuta os casos do parâmetro.`,
    },
    "3.4": {
      check: r`Estude $f(x)=\dfrac{\ln x}{x}`,
      steps: [
        r`**Domínio:** $x>0$.`,
        r`**$f'=\frac{\frac1x\cdot x-\ln x}{x^2}=\frac{1-\ln x}{x^2}$.** Zera em $\ln x=1$, ou seja, $x=e$. Positiva antes, negativa depois: máximo $f(e)=\frac1e$.`,
        r`**$f''=\frac{2\ln x-3}{x^3}$:** troca de sinal em $\ln x=\frac32$, isto é, $x=e^{3/2}$: inflexão.`,
        r`**Pontas:** em $0^+$, $\ln x\to-\infty$ e $\frac1x\to\infty$: $f\to-\infty$ (assíntota $x=0$). No infinito, o $x$ cresce mais que o $\ln$: $f\to0$ (assíntota $y=0$).`,
      ],
      pitfalls: [
        r`Errar a derivada do quociente.`,
      ],
      takeaway: r`**$\frac{\ln x}{x}$ é clássico:** máximo em $e$. Para comparar crescimentos: $\ln x\ll x^p\ll e^x$ no infinito.`,
    },
  },
};
