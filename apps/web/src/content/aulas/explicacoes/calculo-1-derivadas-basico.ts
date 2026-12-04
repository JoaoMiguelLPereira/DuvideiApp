import type { LessonNotes } from "./types";

/**
 * Cálculo 1 (UFRJ), primeira metade (limites e derivadas): explicações
 * completas dos níveis "Aquecimento" (0) e "Fixação" (1).
 */
const r = String.raw;

export const calculo1DerivadasBasicoNotes: LessonNotes = {
  limites: {
    "0.0": {
      check: r`Calcule $\displaystyle\lim_{x\to -1}\left(2x^3-x+4\right)`,
      steps: [
        r`**Polinômios são contínuos:** o limite é simplesmente o valor da função no ponto. Substitua.`,
        r`**Com parênteses:** $2(-1)^3-(-1)+4=-2+1+4=3$.`,
      ],
      pitfalls: [r`Errar o sinal de $-(-1)$: vira $+1$.`],
      takeaway: r`**Primeiro passo de todo limite: substitua.** Se der um número, acabou.`,
    },
    "0.1": {
      check: r`Calcule $\displaystyle\lim_{x\to 3}\frac{x^2-9}{x-3}`,
      steps: [
        r`**Substituir dá $\frac00$:** indeterminação. Isso avisa que $x-3$ é fator escondido do numerador.`,
        r`**Fatore:** $x^2-9=(x-3)(x+3)$.`,
        r`**Cancele (pode, porque $x\ne3$ no limite):** sobra $x+3$.`,
        r`**Agora substitua:** $3+3=6$.`,
      ],
      pitfalls: [r`Responder "não existe" por causa do $\frac00$: $\frac00$ significa "ainda há trabalho".`],
      takeaway: r`**$\frac00$ com polinômios:** fatore, cancele o fator comum e substitua de novo.`,
    },
    "0.2": {
      check: r`Seja $f(x)=x+1$ se $x<1$, e $f(x)=4-x$ se $x\ge 1$`,
      steps: [
        r`**Função por partes no ponto de troca: calcule os limites laterais separados.**`,
        r`**Pela esquerda** ($x<1$, usa $x+1$): $\to2$.`,
        r`**Pela direita** ($x\ge1$, usa $4-x$): $\to3$.`,
        r`**Laterais diferentes ⟹ o limite não existe** (o gráfico dá um salto).`,
      ],
      pitfalls: [r`Calcular só $f(1)=3$ e dizer que o limite é $3$.`],
      takeaway: r`**O limite existe se, e só se, os dois laterais existem e são iguais.**`,
    },
    "1.0": {
      check: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sqrt{x+9}-3}{x}`,
      steps: [
        r`**Substituir dá $\frac00$**, e há uma raiz: use o **conjugado** $\sqrt{x+9}+3$.`,
        r`**Em cima:** $(\sqrt{x+9}-3)(\sqrt{x+9}+3)=(x+9)-9=x$.`,
        r`**Cancele o $x$:** fica $\frac1{\sqrt{x+9}+3}$.`,
        r`**Substitua:** $\frac1{3+3}=\frac16$.`,
      ],
      pitfalls: [r`Multiplicar só em cima pelo conjugado (precisa ser em cima e embaixo).`],
      takeaway: r`**$\frac00$ com raiz:** multiplique pelo conjugado; a diferença de quadrados tira a raiz.`,
    },
    "1.1": {
      check: r`Calcule $\displaystyle\lim_{x\to+\infty}\frac{5x^3-2x}{2x^3+x^2+1}`,
      steps: [
        r`**No infinito, quem manda é a maior potência.** Divida tudo por $x^3$.`,
        r`**Fica:** $\frac{5-\frac2{x^2}}{2+\frac1x+\frac1{x^3}}$. Os termos com $x$ embaixo vão a zero.`,
        r`**Limite:** $\frac52$, a razão dos coeficientes líderes.`,
        r`**Interpretação:** o gráfico se aproxima de $y=\frac52$ para $x$ grande: **assíntota horizontal**.`,
      ],
      pitfalls: [r`Dizer que é $\frac\infty\infty=1$.`],
      takeaway: r`**Racional no infinito, mesmo grau:** razão dos coeficientes líderes. Grau de cima menor: $0$. Maior: $\pm\infty$.`,
    },
    "1.2": {
      check: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sen 4x}{\tg 7x}`,
      steps: [
        r`**Ferramenta:** o limite fundamental $\frac{\sen u}u\to1$ quando $u\to0$.`,
        r`**Troque a tangente:** $\frac{\sen4x}{\tg7x}=\frac{\sen4x}{\sen7x}\cdot\cos7x$.`,
        r`**Fabrique os limites fundamentais:** $\frac{\sen4x}{\sen7x}=\frac{\sen4x}{4x}\cdot\frac{7x}{\sen7x}\cdot\frac{4x}{7x}$. Os dois primeiros vão a $1$; o último é $\frac47$.`,
        r`**$\cos7x\to1$.** Resultado: $\frac47$.`,
      ],
      pitfalls: [r`"Cancelar" o $\sen$ com o $\tg$ ou o $4$ com o $7$ sem justificar.`],
      takeaway: r`**$\frac{\sen(ax)}{\sen(bx)}\to\frac ab$** (e o mesmo com $\tg$) quando $x\to0$.`,
    },
    "1.3": {
      check: r`Calcule $\displaystyle\lim_{x\to+\infty}\frac{2x+1}{\sqrt{4x^2+x}}`,
      steps: [
        r`**A raiz tem "grau 1"** ($\sqrt{x^2}=|x|$). Divida em cima e embaixo por $x$.`,
        r`**Para colocar $x$ dentro da raiz,** use $x=\sqrt{x^2}$ (vale porque $x>0$): $\frac{\sqrt{4x^2+x}}x=\sqrt{4+\frac1x}$.`,
        r`**Fica:** $\frac{2+\frac1x}{\sqrt{4+\frac1x}}\to\frac2{\sqrt4}=1$.`,
      ],
      pitfalls: [r`Com $x\to-\infty$ seria $x=-\sqrt{x^2}$ e o resultado mudaria de sinal; aqui não é o caso, mas fique atento.`],
      takeaway: r`**Raiz no infinito:** $\sqrt{ax^2+\ldots}\approx\sqrt a\,|x|$. Cuidado com o sinal se $x\to-\infty$.`,
    },
  },

  "derivadas-de-funcoes": {
    "0.0": {
      check: r`Derive $f(x)=5x^4-3x^2+7$.`,
      steps: [
        r`**Regra da potência:** $(x^n)'=nx^{n-1}$; constante multiplicando fica; constante sozinha some.`,
        r`**Termo a termo:** $(5x^4)'=20x^3$; $(-3x^2)'=-6x$; $(7)'=0$.`,
        r`**Resultado:** $20x^3-6x$.`,
      ],
      pitfalls: [r`Esquecer de baixar o expoente ou de diminuir um.`],
      takeaway: r`**$(x^n)'=nx^{n-1}$:** "desce o expoente e diminui um".`,
    },
    "0.1": {
      check: r`Use a definição para derivar $f(x)=\sqrt x$.`,
      steps: [
        r`**Definição:** $f'(x)=\lim_{h\to0}\frac{\sqrt{x+h}-\sqrt x}h$. Substituir $h=0$ dá $\frac00$.`,
        r`**Conjugado:** multiplique em cima e embaixo por $\sqrt{x+h}+\sqrt x$. Em cima: $(x+h)-x=h$.`,
        r`**Cancele o $h$:** $\frac1{\sqrt{x+h}+\sqrt x}$.`,
        r`**Faça $h\to0$:** $\frac1{2\sqrt x}$. Bate com a regra da potência para $x^{1/2}$.`,
      ],
      pitfalls: [r`Usar a regra da potência quando o enunciado pede **pela definição**.`],
      takeaway: r`**Derivada pela definição com raiz:** conjugado para cancelar o $h$.`,
    },
    "0.2": {
      check: r`Derive $f(x)=3x^4-\dfrac2x+6\sqrt x`,
      steps: [
        r`**Reescreva como potências:** $\frac2x=2x^{-1}$ e $6\sqrt x=6x^{1/2}$.`,
        r`**Derive:** $12x^3-2(-1)x^{-2}+6\cdot\frac12x^{-1/2}=12x^3+2x^{-2}+3x^{-1/2}$.`,
        r`**Volte à forma de fração:** $12x^3+\frac2{x^2}+\frac3{\sqrt x}$.`,
      ],
      pitfalls: [r`Errar o sinal: $-2\cdot(-1)=+2$.`],
      takeaway: r`**Antes de derivar, transforme raízes e frações em potências.**`,
    },
    "0.3": {
      check: r`Para $f(x)=e^x+2\sen x$, calcule $f'(0)$.`,
      steps: [
        r`**Derivadas básicas:** $(e^x)'=e^x$ e $(\sen x)'=\cos x$.`,
        r`**$f'(x)=e^x+2\cos x$.**`,
        r`**Em $0$:** $1+2=3$.`,
      ],
      pitfalls: [r`Calcular $f(0)$ em vez de $f'(0)$.`],
      takeaway: r`**Derive primeiro, substitua depois.**`,
    },
    "0.4": {
      check: r`Qual é a inclinação da tangente a $y=x^2-3x$ em $x=4$?`,
      steps: [
        r`**A inclinação da tangente é a derivada no ponto.**`,
        r`**$y'=2x-3$**; em $x=4$: $8-3=5$.`,
      ],
      pitfalls: [r`Dar o valor de $y$ (que é $4$) em vez de $y'$.`],
      takeaway: r`**Inclinação da tangente em $a$ $=f'(a)$.**`,
    },
    "1.0": {
      check: r`Ache a reta tangente a $y=\dfrac1x$ em $x=2$.`,
      steps: [
        r`**Precisa de ponto e inclinação.** Ponto: $\left(2,\frac12\right)$.`,
        r`**Inclinação:** $f'(x)=-\frac1{x^2}$, então $f'(2)=-\frac14$.`,
        r`**Reta:** $y-\frac12=-\frac14(x-2)\Rightarrow y=-\frac x4+1$.`,
      ],
      pitfalls: [r`Usar a derivada geral $-\frac1{x^2}$ como inclinação, sem substituir $x=2$.`],
      takeaway: r`**Tangente:** $y=f(a)+f'(a)(x-a)$.`,
    },
    "1.1": {
      check: r`Use a definição para derivar $f(x)=x^2-3x$.`,
      steps: [
        r`**Monte o quociente:** $\frac{f(x+h)-f(x)}h=\frac{(x+h)^2-3(x+h)-x^2+3x}h$.`,
        r`**Expanda e cancele:** $(x+h)^2=x^2+2xh+h^2$. Sobra $\frac{2xh+h^2-3h}h$.`,
        r`**Cancele o $h$:** $2x+h-3$.`,
        r`**$h\to0$:** $2x-3$.`,
      ],
      pitfalls: [r`Esquecer de distribuir o sinal em $-f(x)=-x^2+3x$.`],
      takeaway: r`**Pela definição:** expanda $f(x+h)$, subtraia $f(x)$, tudo deve ter $h$; cancele e faça $h\to0$.`,
    },
    "1.2": {
      check: r`Ache a reta tangente a $y=e^x$ em $x=0$.`,
      steps: [
        r`**Ponto:** $(0,e^0)=(0,1)$.`,
        r`**Inclinação:** $(e^x)'=e^x$, então $e^0=1$.`,
        r`**Reta:** $y=1+1\cdot x=x+1$. (Ótima aproximação: $e^x\approx1+x$ perto de $0$.)`,
      ],
      pitfalls: [r`Achar que o ponto é $(0,0)$.`],
      takeaway: r`**$e^x\approx1+x$ perto de zero:** é a reta tangente.`,
    },
    "1.3": {
      check: r`Em que ponto a tangente a $y=x^2$ é paralela`,
      steps: [
        r`**Paralelas têm a mesma inclinação.** A reta dada tem inclinação $6$.`,
        r`**Iguale à derivada:** $2x=6\Rightarrow x=3$.`,
        r`**Ponto na curva:** $y=9$. Resposta $(3,9)$.`,
      ],
      pitfalls: [r`Igualar a função ($x^2=6x-1$) em vez da derivada.`],
      takeaway: r`**"Tangente paralela a uma reta" ⟹ $f'(x)=$ inclinação da reta.**`,
    },
    "1.4": {
      check: r`Ache a reta normal a $y=x^3$ no ponto $(1,1)$.`,
      steps: [
        r`**Normal = perpendicular à tangente.** Inclinações perpendiculares: $m_1m_2=-1$.`,
        r`**Tangente:** $y'=3x^2$, em $1$ vale $3$.`,
        r`**Normal:** inclinação $-\frac13$. Reta: $y-1=-\frac13(x-1)\Rightarrow y=-\frac x3+\frac43$.`,
      ],
      pitfalls: [r`Usar $-3$ ou $\frac13$: o certo é o inverso com sinal trocado.`],
      takeaway: r`**Normal:** inclinação $-\frac1{f'(a)}$.`,
    },
  },

  "tecnicas-de-derivacao": {
    "0.0": {
      check: r`Derive $y=x^2\sen x$.`,
      steps: [
        r`**Produto:** $(uv)'=u'v+uv'$, com $u=x^2$ e $v=\sen x$.`,
        r`**$u'=2x$, $v'=\cos x$.** Resultado: $2x\sen x+x^2\cos x$.`,
      ],
      pitfalls: [r`Fazer $(uv)'=u'v'=2x\cos x$: a derivada do produto não é o produto das derivadas.`],
      takeaway: r`**Produto:** "deriva o primeiro e mantém o segundo, mais mantém o primeiro e deriva o segundo".`,
    },
    "0.1": {
      check: r`Derive $y=\ln(3x^2+1)$.`,
      steps: [
        r`**Cadeia com $\ln$:** $(\ln u)'=\frac{u'}u$.`,
        r`**$u=3x^2+1$, $u'=6x$.** Resultado: $\frac{6x}{3x^2+1}$.`,
      ],
      pitfalls: [r`Responder $\frac1{3x^2+1}$, esquecendo o $u'$.`],
      takeaway: r`**$(\ln u)'=\frac{u'}{u}$:** "a derivada do de dentro sobre o de dentro".`,
    },
    "0.2": {
      check: r`Derive $y=(2x+1)^5$.`,
      steps: [
        r`**Cadeia:** derive a "casca" ($u^5\to5u^4$) e multiplique pela derivada do "recheio" ($u=2x+1$, $u'=2$).`,
        r`**Resultado:** $5(2x+1)^4\cdot2=10(2x+1)^4$.`,
      ],
      pitfalls: [r`Esquecer o fator $2$ da derivada de dentro.`],
      takeaway: r`**Regra da cadeia:** $(f(g(x)))'=f'(g(x))\cdot g'(x)$. Sempre multiplique pela derivada de dentro.`,
    },
    "0.3": {
      check: r`Derive $y=\dfrac{x}{x+1}`,
      steps: [
        r`**Quociente:** $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$, com $u=x$, $v=x+1$.`,
        r`**Substitua:** $\frac{1\cdot(x+1)-x\cdot1}{(x+1)^2}=\frac1{(x+1)^2}$.`,
      ],
      pitfalls: [r`Inverter a ordem no numerador ($uv'-u'v$) e trocar o sinal.`],
      takeaway: r`**Quociente:** "baixo vezes derivada de cima, menos cima vezes derivada de baixo, sobre baixo ao quadrado".`,
    },
    "0.4": {
      check: r`Derive $y=e^{-3x}\cos x$.`,
      steps: [
        r`**Produto, e cada parte com cadeia.** $(e^{-3x})'=-3e^{-3x}$; $(\cos x)'=-\sen x$.`,
        r`**Produto:** $-3e^{-3x}\cos x+e^{-3x}(-\sen x)$.`,
        r`**Evidência:** $-e^{-3x}(3\cos x+\sen x)$.`,
      ],
      pitfalls: [r`Esquecer que $(\cos x)'=-\sen x$ (com sinal de menos).`],
      takeaway: r`**Exponencial $\times$ trigonométrica:** produto + cadeia, e coloque a exponencial em evidência.`,
    },
    "1.0": {
      check: r`Derive $y=\operatorname{arctg}(2x)$.`,
      steps: [
        r`**Fórmula:** $(\operatorname{arctg}u)'=\frac{u'}{1+u^2}$.`,
        r`**$u=2x$, $u'=2$:** $\frac2{1+4x^2}$.`,
      ],
      pitfalls: [r`Escrever $1+2x^2$: é $(2x)^2=4x^2$.`],
      takeaway: r`**$(\operatorname{arctg}u)'=\frac{u'}{1+u^2}$.**`,
    },
    "1.1": {
      check: r`Derive $y=\sqrt{x^2+4}$.`,
      steps: [
        r`**Raiz é potência $\frac12$:** $(\sqrt u)'=\frac{u'}{2\sqrt u}$.`,
        r`**$u'=2x$:** $\frac{2x}{2\sqrt{x^2+4}}=\frac x{\sqrt{x^2+4}}$.`,
      ],
      pitfalls: [r`Esquecer de multiplicar pela derivada de dentro.`],
      takeaway: r`**$(\sqrt u)'=\frac{u'}{2\sqrt u}$.**`,
    },
    "1.2": {
      check: r`Derive $y=\sen^2(3x)$.`,
      steps: [
        r`**Três camadas, de fora para dentro:** quadrado → seno → $3x$.`,
        r`**Derive cada uma e multiplique:** $2\sen(3x)\cdot\cos(3x)\cdot3$.`,
        r`**Simplifique:** $6\sen3x\cos3x=3\sen6x$ (pelo arco duplo).`,
      ],
      pitfalls: [r`Parar na segunda camada e esquecer o $3$.`],
      takeaway: r`**Cadeia com várias camadas:** derive de fora para dentro, multiplicando tudo.`,
    },
    "1.3": {
      check: r`Derive $y=\operatorname{arcsen}(x^2)$.`,
      steps: [
        r`**Fórmula:** $(\arcsen u)'=\frac{u'}{\sqrt{1-u^2}}$.`,
        r`**$u=x^2$:** $u^2=x^4$ e $u'=2x$. Resultado: $\frac{2x}{\sqrt{1-x^4}}$.`,
      ],
      pitfalls: [r`Escrever $\sqrt{1-x^2}$: é $u^2=x^4$.`],
      takeaway: r`**$(\arcsen u)'=\frac{u'}{\sqrt{1-u^2}}$.**`,
    },
    "1.4": {
      check: r`Derive $y=2^{x^2}$.`,
      steps: [
        r`**Exponencial de base $a$:** $(a^u)'=a^u\ln a\cdot u'$.`,
        r`**$u=x^2$, $u'=2x$:** $2^{x^2}\ln2\cdot2x$.`,
      ],
      pitfalls: [r`Usar a regra da potência: $x^2\cdot2^{x^2-1}$ está errado (a variável está no expoente).`],
      takeaway: r`**Variável no expoente → regra da exponencial** ($a^u\ln a\cdot u'$), nunca regra da potência.`,
    },
  },

  "regra-de-lhopital": {
    "0.0": {
      check: r`Calcule $\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{x}`,
      steps: [
        r`**Confira a forma:** $\frac{1-1}0=\frac00$ ✓. L'Hôpital vale.`,
        r`**Derive em cima e embaixo separadamente:** $\frac{2e^{2x}}1$.`,
        r`**Substitua:** $2$.`,
      ],
      pitfalls: [r`Usar a regra do quociente: L'Hôpital deriva cima e baixo **separados**.`],
      takeaway: r`**L'Hôpital:** só em $\frac00$ ou $\frac\infty\infty$; derive numerador e denominador separadamente.`,
    },
    "0.1": {
      check: r`Calcule $\displaystyle\lim_{x\to\infty}\frac{\ln x}{x}`,
      steps: [
        r`**Forma $\frac\infty\infty$** ✓.`,
        r`**Derive:** $\frac{1/x}1=\frac1x\to0$.`,
        r`**Leitura:** $\ln x$ cresce muito mais devagar que $x$.`,
      ],
      pitfalls: [r`Achar que $\frac\infty\infty=1$.`],
      takeaway: r`**Hierarquia no infinito:** $\ln x\ll x^p\ll e^x$.`,
    },
    "0.2": {
      check: r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen3x}{x}`,
      steps: [
        r`**$\frac00$** ✓. Derive: $\frac{3\cos3x}1$.`,
        r`**Em $0$:** $3\cos0=3$. (Também sai pelo limite fundamental: $3\cdot\frac{\sen3x}{3x}\to3$.)`,
      ],
      pitfalls: [r`Esquecer o $3$ da cadeia ao derivar $\sen3x$.`],
      takeaway: r`**$\frac{\sen(ax)}x\to a$.**`,
    },
    "0.3": {
      check: r`Calcule $\displaystyle\lim_{x\to1}\frac{\ln x}{x-1}`,
      steps: [
        r`**$\frac{\ln1}0=\frac00$** ✓. Derive: $\frac{1/x}1$.`,
        r`**Em $1$:** $1$.`,
      ],
      pitfalls: [r`Substituir de novo sem derivar.`],
      takeaway: r`**$\frac{\ln x}{x-1}\to1$ quando $x\to1$:** perto de $1$, $\ln x\approx x-1$.`,
    },
    "0.4": {
      check: r`Calcule $\displaystyle\lim_{x\to\infty}\frac{x^2}{e^x}`,
      steps: [
        r`**$\frac\infty\infty$**: derive. $\frac{2x}{e^x}$, ainda $\frac\infty\infty$.`,
        r`**De novo:** $\frac2{e^x}\to0$.`,
      ],
      pitfalls: [r`Parar depois da primeira vez.`],
      takeaway: r`**Pode aplicar L'Hôpital várias vezes**, conferindo a forma a cada passo. $e^x$ ganha de qualquer polinômio.`,
    },
    "1.0": {
      check: r`Calcule $\displaystyle\lim_{x\to0^+}x\ln x`,
      steps: [
        r`**Forma $0\cdot(-\infty)$:** L'Hôpital não se aplica direto. Reescreva como fração: $\frac{\ln x}{1/x}$, que é $\frac{-\infty}{\infty}$.`,
        r`**Derive:** $\frac{1/x}{-1/x^2}=-x$.`,
        r`**Limite:** $-x\to0$.`,
      ],
      pitfalls: [r`Escrever como $\frac{x}{1/\ln x}$: as derivadas ficam piores. Deixe o $\ln$ em cima.`],
      takeaway: r`**$0\cdot\infty$:** passe um dos fatores para baixo como $\frac1{\ldots}$. Prefira deixar o $\ln$ no numerador.`,
    },
    "1.1": {
      check: r`Calcule $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}`,
      steps: [
        r`**$\frac00$**: derive. $\frac{\sen x}{2x}$, ainda $\frac00$.`,
        r`**De novo:** $\frac{\cos x}2\to\frac12$.`,
        r`**Consequência útil:** perto de $0$, $\cos x\approx1-\frac{x^2}2$.`,
      ],
      pitfalls: [r`Errar o sinal: $(1-\cos x)'=+\sen x$.`],
      takeaway: r`**$\frac{1-\cos x}{x^2}\to\frac12$:** vale memorizar.`,
    },
    "1.2": {
      check: r`Calcule $\displaystyle\lim_{x\to0}\frac{\tg x-x}{x^3}`,
      steps: [
        r`**$\frac00$**: derive. $\frac{\sec^2x-1}{3x^2}$.`,
        r`**Em vez de derivar mais, simplifique:** $\sec^2x-1=\tg^2x$. Fica $\frac13\left(\frac{\tg x}x\right)^2$.`,
        r`**$\frac{\tg x}x\to1$**, então o limite é $\frac13$.`,
      ],
      pitfalls: [r`Continuar derivando às cegas: as contas ficam enormes.`],
      takeaway: r`**Depois de cada L'Hôpital, simplifique.** Às vezes um limite fundamental resolve antes.`,
    },
    "1.3": {
      check: r`Calcule $\displaystyle\lim_{x\to0^+}\sen x\ln x`,
      steps: [
        r`**$0\cdot(-\infty)$:** escreva $\frac{\ln x}{1/\sen x}$.`,
        r`**Derive:** $\frac{1/x}{-\cos x/\sen^2x}=-\frac{\sen^2x}{x\cos x}$.`,
        r`**Separe:** $-\frac{\sen x}x\cdot\frac{\sen x}{\cos x}\to-1\cdot0=0$.`,
      ],
      pitfalls: [r`Errar a derivada de $\frac1{\sen x}$: é $-\frac{\cos x}{\sen^2x}$.`],
      takeaway: r`**Perto de $0$, $\sen x\approx x$**, então $\sen x\ln x$ se comporta como $x\ln x\to0$.`,
    },
    "1.4": {
      check: r`Calcule $\displaystyle\lim_{x\to\infty}\frac{(\ln x)^2}{x}`,
      steps: [
        r`**$\frac\infty\infty$**: derive. Em cima, cadeia: $2\ln x\cdot\frac1x$. Fica $\frac{2\ln x}x$.`,
        r`**De novo:** $\frac{2/x}1\to0$.`,
      ],
      pitfalls: [r`Esquecer o $\frac1x$ da cadeia.`],
      takeaway: r`**Qualquer potência de $\ln x$ perde para $x$.**`,
    },
  },

  "taxa-de-variacao-e-taxas-relacionadas": {
    "0.0": {
      check: r`Uma partícula tem posição $s(t)=t^3-6t^2+9t`,
      steps: [
        r`**Velocidade é a derivada da posição:** $v=s'=3t^2-12t+9=3(t-1)(t-3)$.`,
        r`**Parada quando $v=0$:** $t=1$ e $t=3$.`,
        r`**Aceleração é a derivada da velocidade:** $a=v'=6t-12$; $a(2)=0$.`,
      ],
      pitfalls: [r`Achar que "parada" é $s=0$: parada é velocidade zero.`],
      takeaway: r`**$v=s'$, $a=v'=s''$.** Parada ⟺ $v=0$.`,
    },
    "0.1": {
      check: r`O lado de um quadrado cresce $2$ cm/s`,
      steps: [
        r`**Relação entre as grandezas:** $A=\ell^2$.`,
        r`**Derive em relação ao tempo (cadeia):** $\frac{dA}{dt}=2\ell\frac{d\ell}{dt}$.`,
        r`**Substitua só agora:** $2\cdot5\cdot2=20$ cm²/s.`,
      ],
      pitfalls: [r`Substituir $\ell=5$ antes de derivar: aí $A=25$ é constante e a derivada daria $0$.`],
      takeaway: r`**Taxas relacionadas:** equação → derive em $t$ → só então substitua os valores do instante.`,
    },
    "0.2": {
      check: r`Uma bola lançada para cima tem altura $s(t)=-5t^2+20t`,
      steps: [
        r`**Velocidade:** $v=-10t+20$. Em $t=1$: $10$ m/s.`,
        r`**No topo a bola para por um instante:** $v=0\Rightarrow t=2$.`,
        r`**Altura máxima:** $s(2)=-20+40=20$ m.`,
      ],
      pitfalls: [r`Calcular $s(1)$ achando que é a altura máxima.`],
      takeaway: r`**Altura máxima ⟺ velocidade zero.**`,
    },
    "0.3": {
      check: r`O raio de um círculo cresce $3$ cm/s`,
      steps: [
        r`**$A=\pi r^2$.** Derive em $t$: $\frac{dA}{dt}=2\pi r\frac{dr}{dt}$.`,
        r`**Substitua:** $2\pi\cdot10\cdot3=60\pi$ cm²/s.`,
      ],
      pitfalls: [r`Esquecer de multiplicar por $\frac{dr}{dt}$.`],
      takeaway: r`**$\frac{dA}{dt}=(\text{perímetro})\cdot\frac{dr}{dt}$** para o círculo: a área cresce pela borda.`,
    },
    "0.4": {
      check: r`O custo de produzir $x$ unidades`,
      steps: [
        r`**Custo marginal é a derivada do custo:** aproxima quanto custa produzir uma unidade a mais.`,
        r`**$C'(x)=20-0{,}02x$**; em $100$: $20-2=18$.`,
      ],
      pitfalls: [r`Calcular $C(100)$ (custo total).`],
      takeaway: r`**"Marginal" em economia = derivada.**`,
    },
    "1.0": {
      check: r`Uma escada de $10$ m está apoiada numa parede`,
      steps: [
        r`**Desenhe:** pé a $x$ da parede, topo a altura $y$; a escada é a hipotenusa: $x^2+y^2=100$.`,
        r`**No instante:** $x=6$, então $y=8$. E $x'=1$.`,
        r`**Derive em $t$:** $2xx'+2yy'=0\Rightarrow6\cdot1+8y'=0\Rightarrow y'=-0{,}75$.`,
        r`**Sinal negativo:** $y$ diminui. O topo desce a $0{,}75$ m/s.`,
      ],
      pitfalls: [r`Esquecer de achar $y$ no instante com Pitágoras.`],
      takeaway: r`**Escada:** $x^2+y^2=L^2$, derive e use Pitágoras para os valores do instante.`,
    },
    "1.1": {
      check: r`A aresta de um cubo cresce $0{,}5$ cm/s`,
      steps: [
        r`**$V=a^3$.** Derive: $V'=3a^2a'$.`,
        r`**Substitua:** $3\cdot16\cdot0{,}5=24$ cm³/s.`,
      ],
      pitfalls: [r`Fazer $3a\cdot a'$ (esquecer o quadrado).`],
      takeaway: r`**Volume do cubo cresce com a área das faces:** $V'=3a^2a'$.`,
    },
    "1.2": {
      check: r`Dois carros saem do mesmo ponto`,
      steps: [
        r`**Posições:** depois de $t$ horas, $x=80t$ (leste) e $y=60t$ (norte). As direções formam ângulo reto.`,
        r`**Distância:** $D=\sqrt{(80t)^2+(60t)^2}=\sqrt{10000t^2}=100t$.`,
        r`**Taxa:** $D'=100$ km/h, constante.`,
      ],
      pitfalls: [r`Somar as velocidades ($140$): só valeria se fossem em sentidos opostos.`],
      takeaway: r`**Direções perpendiculares → Pitágoras.** Aqui é o terno $3$-$4$-$5$ ($60$-$80$-$100$).`,
    },
    "1.3": {
      check: r`Um balão sobe a $3$ m/s, a $40$ m de um observador`,
      steps: [
        r`**Relação:** $\tg\theta=\frac h{40}$.`,
        r`**Derive em $t$:** $\sec^2\theta\cdot\theta'=\frac{h'}{40}=\frac3{40}$.`,
        r`**No instante ($h=30$):** $\tg\theta=\frac34$, então $\sec^2\theta=1+\frac9{16}=\frac{25}{16}$.`,
        r`**Isole:** $\theta'=\frac3{40}\cdot\frac{16}{25}=0{,}048$ rad/s.`,
      ],
      pitfalls: [r`Esquecer o $\sec^2\theta$ (derivada da tangente).`],
      takeaway: r`**Ângulo variando:** relacione com $\tg$ (dois catetos) e use $\sec^2=1+\tg^2$.`,
    },
    "1.4": {
      check: r`O volume de uma bola de neve diminui`,
      steps: [
        r`**$V=\frac43\pi r^3$.** Derive: $V'=4\pi r^2r'$.`,
        r`**Diminui → sinal negativo:** $V'=-2$. Com $r=4$: $-2=64\pi r'$.`,
        r`**Isole:** $r'=-\frac1{32\pi}$. O raio diminui $\frac1{32\pi}$ cm/min.`,
      ],
      pitfalls: [r`Usar $V'=+2$ quando o volume está diminuindo.`],
      takeaway: r`**"Diminui" ⟹ taxa negativa.** E $V'=4\pi r^2r'$: área da superfície vezes $r'$.`,
    },
  },

  "esboco-de-grafico": {
    "0.0": {
      check: r`Onde $f(x)=x^2-4x$ cresce e decresce?`,
      steps: [
        r`**Sinal de $f'$:** cresce onde $f'>0$, decresce onde $f'<0$.`,
        r`**$f'=2x-4$:** negativa para $x<2$, positiva para $x>2$.`,
        r`**Desce e depois sobe:** mínimo em $x=2$, $f(2)=-4$.`,
      ],
      pitfalls: [r`Dar só o $x$ do mínimo; a pergunta pede o valor.`],
      takeaway: r`**Crescimento:** estude o sinal de $f'$. Troca de $-$ para $+$: mínimo.`,
    },
    "0.1": {
      check: r`Ache as assíntotas de $f(x)=\dfrac{3x-1}{x+2}`,
      steps: [
        r`**Vertical:** onde o denominador zera (e o numerador não): $x=-2$.`,
        r`**Horizontal:** limite no infinito. Mesmo grau → razão dos líderes: $\frac31=3$.`,
        r`**Assíntotas:** $x=-2$ e $y=3$.`,
      ],
      pitfalls: [r`Confundir os papéis: vertical é $x=$ constante; horizontal é $y=$ constante.`],
      takeaway: r`**Vertical:** zeros do denominador. **Horizontal:** $\lim_{x\to\pm\infty}f$.`,
    },
    "0.2": {
      check: r`Ache os extremos locais de $f(x)=x^3-12x$.`,
      steps: [
        r`**Críticos:** $f'=3x^2-12=0\Rightarrow x=\pm2$.`,
        r`**Teste da 2ª derivada:** $f''=6x$. Em $-2$: $f''<0$ (concavidade para baixo) → máximo. Em $2$: $f''>0$ → mínimo.`,
        r`**Valores:** $f(-2)=-8+24=16$; $f(2)=8-24=-16$.`,
      ],
      pitfalls: [r`Inverter: $f''>0$ é "sorriso", que tem **mínimo**.`],
      takeaway: r`**Teste da 2ª derivada:** $f''>0$ → mínimo; $f''<0$ → máximo.`,
    },
    "0.3": {
      check: r`Estude a concavidade de $f(x)=x^4-6x^2$.`,
      steps: [
        r`**Concavidade é o sinal de $f''$:** $f''=12x^2-12=12(x^2-1)$.`,
        r`**Sinal:** positivo para $|x|>1$ (para cima), negativo para $|x|<1$ (para baixo).`,
        r`**Inflexão onde troca:** $x=\pm1$.`,
      ],
      pitfalls: [r`Achar a inflexão onde $f'=0$.`],
      takeaway: r`**Inflexão:** onde $f''$ **troca de sinal** (não basta $f''=0$).`,
    },
    "0.4": {
      check: r`Ache as assíntotas de $f(x)=\dfrac1{x^2-1}`,
      steps: [
        r`**Verticais:** $x^2-1=0\Rightarrow x=\pm1$.`,
        r`**Horizontal:** grau de cima ($0$) menor que o de baixo ($2$) → $f\to0$. Assíntota $y=0$.`,
      ],
      pitfalls: [r`Esquecer a assíntota em $x=-1$.`],
      takeaway: r`**Racional com grau de cima menor:** assíntota horizontal $y=0$.`,
    },
    "1.0": {
      check: r`Estude $f(x)=xe^{-x}$: extremos e inflexão.`,
      steps: [
        r`**$f'$ (produto):** $e^{-x}-xe^{-x}=(1-x)e^{-x}$. Como $e^{-x}>0$, o sinal é o de $1-x$: positiva antes de $1$, negativa depois → **máximo** em $x=1$, $f(1)=\frac1e$.`,
        r`**$f''$:** derive $(1-x)e^{-x}$: $-e^{-x}-(1-x)e^{-x}=(x-2)e^{-x}$.`,
        r`**Inflexão:** $f''$ troca de sinal em $x=2$.`,
      ],
      pitfalls: [r`Esquecer o sinal de menos ao derivar $e^{-x}$.`],
      takeaway: r`**Com $e^{\pm x}$ como fator:** ela é sempre positiva, então o sinal vem só do outro fator.`,
    },
    "1.1": {
      check: r`Estude $f(x)=x+\dfrac4x$: extremos e assíntotas.`,
      steps: [
        r`**Críticos:** $f'=1-\frac4{x^2}=0\Rightarrow x=\pm2$. Valores: $f(2)=4$ e $f(-2)=-4$.`,
        r`**Classifique:** $f''=\frac8{x^3}$: positiva em $2$ (mínimo local), negativa em $-2$ (máximo local).`,
        r`**Assíntota vertical:** $x=0$ (o $\frac4x$ explode).`,
        r`**Oblíqua:** $f(x)-x=\frac4x\to0$, então o gráfico gruda em $y=x$.`,
      ],
      pitfalls: [r`Estranhar que o "máximo" $-4$ seja menor que o "mínimo" $4$: são extremos **locais**, em ramos diferentes.`],
      takeaway: r`**Assíntota oblíqua $y=mx+b$:** se $f(x)-(mx+b)\to0$. Aqui, $y=x$.`,
    },
    "1.2": {
      check: r`Estude $f(x)=\ln(x^2+1)$: mínimo e inflexões.`,
      steps: [
        r`**$f'=\frac{2x}{x^2+1}$:** negativa para $x<0$, positiva para $x>0$ → mínimo em $0$, $f(0)=\ln1=0$.`,
        r`**$f''$ (quociente):** $\frac{2(x^2+1)-2x\cdot2x}{(x^2+1)^2}=\frac{2(1-x^2)}{(x^2+1)^2}$.`,
        r`**Inflexões:** o sinal de $f''$ é o de $1-x^2$, que troca em $x=\pm1$.`,
      ],
      pitfalls: [r`Errar a regra do quociente na $f''$.`],
      takeaway: r`**Para o sinal de uma fração com denominador sempre positivo,** olhe só o numerador.`,
    },
    "1.3": {
      check: r`Estude $f(x)=xe^x$: mínimo e inflexão.`,
      steps: [
        r`**$f'=(x+1)e^x$:** sinal de $x+1$. Negativa antes de $-1$, positiva depois → mínimo em $-1$, $f(-1)=-\frac1e$.`,
        r`**$f''=(x+2)e^x$:** troca de sinal em $-2$ → inflexão.`,
      ],
      pitfalls: [r`Errar o sinal de $f(-1)=-1\cdot e^{-1}$.`],
      takeaway: r`**Padrão:** as derivadas de $xe^x$ são $(x+n)e^x$.`,
    },
    "1.4": {
      check: r`Ache o máximo e o mínimo absolutos de $f(x)=x^3-3x$ em $[0,2]$.`,
      steps: [
        r`**Intervalo fechado: os candidatos são os críticos dentro dele e as pontas.**`,
        r`**Críticos:** $3x^2-3=0\Rightarrow x=\pm1$. Só $x=1$ está em $[0,2]$.`,
        r`**Tabela:** $f(0)=0$, $f(1)=-2$, $f(2)=8-6=2$.`,
        r`**Compare:** máximo $2$ (em $x=2$), mínimo $-2$ (em $x=1$).`,
      ],
      pitfalls: [r`Esquecer de testar as pontas: aqui o máximo está numa delas.`],
      takeaway: r`**Extremos absolutos em $[a,b]$:** calcule $f$ nos críticos internos e nas pontas; o maior e o menor vencem.`,
    },
  },
};
