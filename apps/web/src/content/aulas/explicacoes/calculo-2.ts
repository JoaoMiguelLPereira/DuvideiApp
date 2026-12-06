import { calculo1IntegraisNotes } from "./calculo-1-integrais";
import { calculo1IntegraisBasicoNotes } from "./calculo-1-integrais-basico";
import type { ExerciseNotes, LessonNotes } from "./types";

/** Cálculo 2 (UFRJ): explicações completas de todos os níveis. */
const r = String.raw;

/** Mesmos exercícios, nas mesmas posições, que "tecnicas-de-integracao" de Cálculo 1. */
const SHARED_TECNICAS = ["0.0", "0.1", "0.2", "0.3", "1.0", "1.1", "1.2", "2.0", "2.1", "2.2", "3.0", "3.1", "3.2"];
const calculo1Tecnicas: Record<string, ExerciseNotes> = {
  ...calculo1IntegraisBasicoNotes["tecnicas-de-integracao"],
  ...calculo1IntegraisNotes["tecnicas-de-integracao"],
};

export const calculo2Notes: LessonNotes = {
  "tecnicas-de-integracao": Object.fromEntries(SHARED_TECNICAS.map((position) => [position, calculo1Tecnicas[position]])),

  "integrais-improprias-e-aplicacoes": {
    "0.0": {
      check: r`Calcule $\displaystyle\int_1^\infty\frac{dx}{x^3}`,
      steps: [
        r`**Integral imprópria = limite.** Troque $\infty$ por $t$: $\int_1^tx^{-3}dx$.`,
        r`**Primitiva:** $\frac{x^{-2}}{-2}=-\frac1{2x^2}$. Avalie: $-\frac1{2t^2}+\frac12$.`,
        r`**$t\to\infty$:** $\frac1{2t^2}\to0$, então a integral vale $\frac12$.`,
      ],
      pitfalls: [r`"Substituir $\infty$" direto, sem escrever o limite.`],
      takeaway: r`**$\int_1^\infty\frac{dx}{x^p}=\frac1{p-1}$** quando $p>1$.`,
    },
    "0.1": {
      check: r`Calcule $\displaystyle\int_0^\infty e^{-2x}\,dx`,
      steps: [
        r`**Primitiva:** $-\frac12e^{-2x}$ (o $\frac12$ desfaz a cadeia).`,
        r`**Limite:** $\left[-\frac12e^{-2x}\right]_0^t=\frac12-\frac12e^{-2t}$. Como $e^{-2t}\to0$, fica $\frac12$.`,
      ],
      pitfalls: [r`Esquecer o fator $\frac12$.`],
      takeaway: r`**$\int_0^\infty e^{-ax}dx=\frac1a$** ($a>0$).`,
    },
    "0.2": {
      check: r`Calcule $\displaystyle\int_0^1\frac{dx}{\sqrt[3]{x}}`,
      steps: [
        r`**O problema está em $x=0$** (a função explode). Troque $0$ por $s$ e faça $s\to0^+$.`,
        r`**Primitiva de $x^{-1/3}$:** $\frac{x^{2/3}}{2/3}=\frac32x^{2/3}$.`,
        r`**Avalie:** $\frac32-\frac32s^{2/3}\to\frac32$.`,
      ],
      pitfalls: [r`Não perceber que é imprópria (o limite de baixo é finito, mas a função explode lá).`],
      takeaway: r`**Perto de zero, $\int_0^1\frac{dx}{x^p}$ converge para $p<1$.** Aqui $p=\frac13$.`,
    },
    "0.3": {
      check: r`Decida se $\displaystyle\int_1^\infty\frac{dx}{x}$ converge.`,
      steps: [
        r`**Primitiva:** $\ln x$. $\int_1^t\frac{dx}x=\ln t$.`,
        r`**$\ln t\to\infty$:** diverge.`,
        r`**É o caso de fronteira $p=1$:** ainda diverge, bem devagar.`,
      ],
      pitfalls: [r`Achar que converge porque $\frac1x\to0$.`],
      takeaway: r`**$\int_1^\infty\frac{dx}x$ diverge.** É a referência para comparações.`,
    },
    "1.0": {
      check: r`Calcule $\displaystyle\int_0^\infty xe^{-x}\,dx`,
      steps: [
        r`**Partes ($u=x$, $dv=e^{-x}dx$):** primitiva $-xe^{-x}-e^{-x}$.`,
        r`**Avalie de $0$ a $t$:** $(-te^{-t}-e^{-t})-(0-1)=1-te^{-t}-e^{-t}$.`,
        r`**Limites:** $te^{-t}=\frac t{e^t}\to0$ (L'Hôpital: $\frac1{e^t}$) e $e^{-t}\to0$. Resultado: $1$.`,
      ],
      pitfalls: [r`Achar que $te^{-t}$ é "$\infty\cdot0$, não dá para saber": a exponencial ganha.`],
      takeaway: r`**$\int_0^\infty x^ne^{-x}dx=n!$.** Polinômio $\times\,e^{-x}$ sempre converge.`,
    },
    "1.1": {
      check: r`Calcule $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1+x^2}`,
      steps: [
        r`**Dois infinitos: separe num ponto qualquer** (o $0$) e trate cada lado como um limite.`,
        r`**Lado direito:** $\operatorname{arctg}t\to\frac\pi2$.`,
        r`**Lado esquerdo:** a função é par, então também $\frac\pi2$.`,
        r`**Total:** $\pi$.`,
      ],
      pitfalls: [r`Usar um único limite $\int_{-t}^t$: funciona aqui, mas não é a definição e pode enganar em outros casos.`],
      takeaway: r`**$\int_{-\infty}^\infty$:** separe em duas impróprias; as duas precisam convergir.`,
    },
    "1.2": {
      check: r`Calcule $\displaystyle\int_0^2\frac{dx}{(x-1)^2}`,
      steps: [
        r`**Perigo escondido:** em $x=1$, **dentro** do intervalo, a função explode.`,
        r`**Separe:** $\int_0^1+\int_1^2$. Basta uma divergir.`,
        r`**$\int_0^s\frac{dx}{(x-1)^2}=-\frac1{s-1}-1\to+\infty$** quando $s\to1^-$. Diverge.`,
        r`**A conta "direta"** $\left[-\frac1{x-1}\right]_0^2=-2$ é absurda: a função é positiva, a integral não pode ser negativa.`,
      ],
      pitfalls: [r`Aplicar o Teorema Fundamental passando por cima da descontinuidade.`],
      takeaway: r`**Antes de integrar, procure onde a função explode dentro do intervalo.**`,
    },
    "2.0": {
      check: r`Decida se $\displaystyle\int_1^\infty\frac{\sen^2x}{x^2}`,
      steps: [
        r`**Não há primitiva simples; use comparação.**`,
        r`**Limite superior:** $0\le\sen^2x\le1$, então $0\le\frac{\sen^2x}{x^2}\le\frac1{x^2}$.`,
        r`**A maior converge** ($p=2>1$). Logo a menor converge.`,
      ],
      pitfalls: [r`Comparar com algo maior que **diverge**: isso não conclui nada.`],
      takeaway: r`**Seno e cosseno são limitados por $1$:** troque por $1$ para ter uma comparação por cima.`,
    },
    "2.1": {
      check: r`A região sob $y=x^2$, de $0$ a $1$, gira em torno do eixo $x$`,
      steps: [
        r`**Discos em torno do eixo $x$:** raio $f(x)=x^2$, área $\pi x^4$.`,
        r`**$V=\pi\int_0^1x^4dx=\frac\pi5$.**`,
        r`**Comparação:** $\frac\pi5<\frac\pi2$. Girando em torno do eixo $y$, a região fica mais longe do eixo (raio até $1$ na maior parte), por isso dá mais.`,
      ],
      pitfalls: [r`Usar $\pi\int x^2dx$ (sem elevar ao quadrado).`],
      takeaway: r`**O mesmo pedaço girado em eixos diferentes dá volumes diferentes:** depende da distância ao eixo.`,
    },
    "2.2": {
      check: r`Calcule o comprimento de $y=\frac23x^{3/2}$`,
      steps: [
        r`**$f'=\sqrt x$**, então $1+f'^2=1+x$.`,
        r`**$L=\int_0^3\sqrt{1+x}\,dx=\left[\frac23(1+x)^{3/2}\right]_0^3=\frac23(8-1)=\frac{14}3$.**`,
      ],
      pitfalls: [r`Esquecer o "$1+$" dentro da raiz.`],
      takeaway: r`**$L=\int\sqrt{1+f'^2}\,dx$.** Curvas $x^{3/2}$ dão raízes fáceis.`,
    },
    "3.0": {
      check: r`Para quais $p>0$ a integral $\displaystyle\int_0^1\frac{dx}{x^p}`,
      steps: [
        r`**Caso $p\ne1$:** $\int_s^1x^{-p}dx=\frac{1-s^{1-p}}{1-p}$.`,
        r`**Quando $s\to0^+$:** $s^{1-p}\to0$ se $1-p>0$ (ou seja, $p<1$); explode se $p>1$.`,
        r`**Caso $p=1$:** $\int_s^1\frac{dx}x=-\ln s\to\infty$.`,
        r`**Conclusão:** converge só para $p<1$, com valor $\frac1{1-p}$.`,
      ],
      pitfalls: [r`Trocar com a regra do infinito ($p>1$). Perto de zero é o contrário.`],
      takeaway: r`**$\frac1{x^p}$:** perto de $0$ converge com $p<1$; no infinito, com $p>1$. Com $p=1$, nunca.`,
    },
    "3.1": {
      check: r`Calcule $\displaystyle\int_2^\infty\frac{dx}{x(\ln x)^2}`,
      steps: [
        r`**$u=\ln x$, $du=\frac{dx}x$.** Limites: $x=2\to u=\ln2$; $x\to\infty\to u\to\infty$.`,
        r`**Fica** $\int_{\ln2}^\infty\frac{du}{u^2}=\left[-\frac1u\right]_{\ln2}^\infty=0+\frac1{\ln2}$.`,
      ],
      pitfalls: [r`Não trocar os limites ao substituir.`],
      takeaway: r`**$\frac{dx}{x}$ junto com $\ln x$:** substituição $u=\ln x$ cai numa integral $p$.`,
    },
    "3.2": {
      check: r`A região sob $y=\frac1x$, para $x\ge1$, gira em torno do eixo $x$`,
      steps: [
        r`**Área:** $\int_1^\infty\frac{dx}x$ diverge (é $p=1$).`,
        r`**Volume (discos):** raio $\frac1x$, área $\frac\pi{x^2}$. $V=\pi\int_1^\infty\frac{dx}{x^2}=\pi$.`,
        r`**Por que não é contradição:** ao girar, o raio $\frac1x$ entra **ao quadrado**, e $\frac1{x^2}$ decai rápido o bastante ($p=2>1$).`,
      ],
      pitfalls: [r`Achar que "área infinita implica volume infinito".`],
      takeaway: r`**Trombeta de Gabriel:** área infinita, volume finito. O quadrado no disco faz a diferença.`,
    },
  },

  "sequencias-e-series": {
    "0.0": {
      check: r`Calcule $\displaystyle\lim_{n\to\infty}\frac{2n-1}{5n+4}`,
      steps: [
        r`**Divida em cima e embaixo pela maior potência ($n$):** $\frac{2-\frac1n}{5+\frac4n}$.`,
        r`**$\frac1n\to0$:** limite $\frac25$.`,
      ],
      pitfalls: [r`Responder $\frac\infty\infty$ ou $1$.`],
      takeaway: r`**Razão de polinômios em $n$, mesmo grau:** razão dos coeficientes líderes.`,
    },
    "0.1": {
      check: r`Calcule $\displaystyle\sum_{n=0}^\infty\left(\frac13\right)^n`,
      steps: [
        r`**Série geométrica:** $\sum_{n=0}^\infty r^n=\frac1{1-r}$ se $|r|<1$.`,
        r`**$r=\frac13$:** $\frac1{1-\frac13}=\frac32$.`,
      ],
      pitfalls: [r`Esquecer que a fórmula $\frac1{1-r}$ é para a soma começando em $n=0$ (primeiro termo $1$).`],
      takeaway: r`**Geométrica:** $\frac{\text{primeiro termo}}{1-r}$, só se $|r|<1$.`,
    },
    "0.2": {
      check: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{n}{n+1}`,
      steps: [
        r`**Teste da divergência (primeiro teste sempre):** se $a_n\not\to0$, a série diverge.`,
        r`**$\frac n{n+1}\to1\ne0$.** Somar infinitos termos perto de $1$ dá infinito. Diverge.`,
      ],
      pitfalls: [r`Achar que $a_n\to0$ garante convergência (não garante: veja $\sum\frac1n$).`],
      takeaway: r`**$a_n\not\to0$ ⟹ diverge.** A recíproca é falsa.`,
    },
    "0.3": {
      check: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac1{n^2}$ e`,
      steps: [
        r`**Série $p$:** $\sum\frac1{n^p}$ converge se, e só se, $p>1$ (vem do teste da integral).`,
        r`**$\frac1{n^2}$:** $p=2>1$, converge (a soma é $\frac{\pi^2}6$).`,
        r`**$\frac1{\sqrt n}$:** $p=\frac12\le1$, diverge.`,
      ],
      pitfalls: [r`Confundir com a regra da geométrica (que usa a razão, não o expoente).`],
      takeaway: r`**Série $p$:** converge para $p>1$. É a régua para comparar outras séries.`,
    },
    "1.0": {
      check: r`Calcule $\displaystyle\sum_{n=1}^\infty\frac{1}{n(n+1)}`,
      steps: [
        r`**Frações parciais:** $\frac1{n(n+1)}=\frac1n-\frac1{n+1}$.`,
        r`**Soma parcial telescópica:** $S_N=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac1N-\frac1{N+1}\right)$. Tudo do meio cancela.`,
        r`**Sobra:** $S_N=1-\frac1{N+1}\to1$.`,
      ],
      pitfalls: [r`Somar os termos "de cabeça" sem escrever a soma parcial.`],
      takeaway: r`**Telescópica:** escreva $S_N$, cancele o meio, e faça $N\to\infty$.`,
    },
    "1.1": {
      check: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{2^n}{n!}`,
      steps: [
        r`**Fatorial ou potência $\to$ teste da razão:** $L=\lim\left|\frac{a_{n+1}}{a_n}\right|$; converge se $L<1$.`,
        r`**Razão:** $\frac{2^{n+1}}{(n+1)!}\cdot\frac{n!}{2^n}=\frac2{n+1}$, porque $\frac{n!}{(n+1)!}=\frac1{n+1}$.`,
        r`**$\frac2{n+1}\to0<1$:** converge. (A soma é $e^2-1$, da série de $e^x$.)`,
      ],
      pitfalls: [r`Errar a simplificação $\frac{(n+1)!}{n!}=n+1$.`],
      takeaway: r`**Viu $n!$ ou $c^n$? Teste da razão.** O fatorial vence qualquer exponencial.`,
    },
    "1.2": {
      check: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}`,
      steps: [
        r`**Série alternada (Leibniz):** se $b_n$ decresce e $b_n\to0$, $\sum(-1)^nb_n$ converge. Aqui $b_n=\frac1n$ ✓.`,
        r`**Convergência absoluta?** $\sum\left|\frac{(-1)^{n+1}}n\right|=\sum\frac1n$ diverge.`,
        r`**Conclusão:** converge **condicionalmente** (só graças aos sinais). Soma $\ln2$.`,
      ],
      pitfalls: [r`Dizer só "converge" sem classificar: a prova costuma pedir absoluta ou condicional.`],
      takeaway: r`**Alternada:** teste de Leibniz para convergir; teste o módulo para saber se é absoluta.`,
    },
    "2.0": {
      check: r`Ache o raio e o intervalo de convergência de $\displaystyle\sum_{n=1}^\infty\frac{x^n}{n}`,
      steps: [
        r`**Teste da razão com $x$:** $\left|\frac{x^{n+1}}{n+1}\cdot\frac n{x^n}\right|=|x|\frac n{n+1}\to|x|$. Converge se $|x|<1$: $R=1$.`,
        r`**As pontas precisam ser testadas à parte** (a razão dá $1$ lá, inconclusivo).`,
        r`**$x=1$:** $\sum\frac1n$, harmônica, diverge.`,
        r`**$x=-1$:** $\sum\frac{(-1)^n}n$, alternada, converge.`,
        r`**Intervalo:** $[-1,1)$.`,
      ],
      pitfalls: [r`Esquecer de testar as pontas e responder $(-1,1)$.`],
      takeaway: r`**Série de potências:** razão dá o raio; cada ponta se testa separadamente com séries conhecidas.`,
    },
    "2.1": {
      check: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{n}{n^3+1}`,
      steps: [
        r`**Para $n$ grande:** $\frac n{n^3+1}\approx\frac n{n^3}=\frac1{n^2}$.`,
        r`**Comparação direta:** $n^3+1>n^3$, então $\frac n{n^3+1}<\frac1{n^2}$.`,
        r`**$\sum\frac1{n^2}$ converge**, logo a nossa também.`,
      ],
      pitfalls: [r`Comparar na direção errada.`],
      takeaway: r`**Racional em $n$:** compare com $\frac1{n^{\,\text{grau de baixo}-\text{grau de cima}}}$. Aqui $3-1=2>1$.`,
    },
    "2.2": {
      check: r`Ache a série de $\dfrac1{1+x^2}$ em torno de $0$`,
      steps: [
        r`**Parta da geométrica:** $\frac1{1-u}=\sum u^n$ para $|u|<1$.`,
        r`**Troque $u=-x^2$:** $\frac1{1+x^2}=\sum(-x^2)^n=\sum(-1)^nx^{2n}=1-x^2+x^4-\dots$`,
        r`**Validade:** $|-x^2|<1\iff|x|<1$.`,
      ],
      pitfalls: [r`Escrever $(-1)^nx^n$ (esquecer que $(x^2)^n=x^{2n}$).`],
      takeaway: r`**Muitas séries saem da geométrica por substituição.** Integrando esta, sai a série de $\operatorname{arctg}x$.`,
    },
    "3.0": {
      check: r`Calcule $\displaystyle\sum_{n=1}^\infty\frac{n}{2^n}`,
      steps: [
        r`**Não é geométrica (tem o $n$),** mas sai dela derivando: $\sum x^n=\frac1{1-x}$.`,
        r`**Derive:** $\sum nx^{n-1}=\frac1{(1-x)^2}$. **Multiplique por $x$:** $\sum nx^n=\frac x{(1-x)^2}$.`,
        r`**$x=\frac12$:** $\frac{1/2}{1/4}=2$.`,
      ],
      pitfalls: [r`Tentar usar a fórmula geométrica direto.`],
      takeaway: r`**$\sum nx^n=\frac x{(1-x)^2}$:** derivar a geométrica "puxa" um fator $n$.`,
    },
    "3.1": {
      check: r`Use a série de Taylor para calcular $\displaystyle\lim_{x\to0}\frac{\sen x-x}{x^3}`,
      steps: [
        r`**Série do seno:** $\sen x=x-\frac{x^3}6+\frac{x^5}{120}-\dots$`,
        r`**Numerador:** $\sen x-x=-\frac{x^3}6+\frac{x^5}{120}-\dots$`,
        r`**Divida por $x^3$:** $-\frac16+\frac{x^2}{120}-\dots\to-\frac16$.`,
      ],
      pitfalls: [r`Truncar a série cedo demais (só $\sen x\approx x$ dá $\frac00$ de novo).`],
      takeaway: r`**Limites com Taylor:** expanda até o primeiro termo que não cancela.`,
    },
    "3.2": {
      check: r`Ache o raio de convergência de $\displaystyle\sum_{n=1}^\infty\frac{n!}{n^n}x^n`,
      steps: [
        r`**Razão dos coeficientes:** $\frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!}=\frac{(n+1)\,n^n}{(n+1)^{n+1}}=\left(\frac n{n+1}\right)^n$.`,
        r`**Limite clássico:** $\left(\frac n{n+1}\right)^n=\left(1+\frac1n\right)^{-n}\to\frac1e$.`,
        r`**Converge se $\frac{|x|}e<1$:** $R=e$.`,
      ],
      pitfalls: [r`Errar a simplificação de $(n+1)^{n+1}=(n+1)(n+1)^n$.`],
      takeaway: r`**$\left(1+\frac1n\right)^n\to e$:** aparece sempre que há $n^n$ no teste da razão.`,
    },
  },

  "equacoes-diferenciais": {
    "0.0": {
      check: r`Resolva $y'=3y$ com $y(0)=2$.`,
      steps: [
        r`**"A taxa de variação é proporcional ao valor":** crescimento exponencial. $y=Ce^{3x}$ (confira: $y'=3Ce^{3x}=3y$ ✓).`,
        r`**Condição inicial:** $y(0)=C=2$. Resposta: $y=2e^{3x}$.`,
      ],
      pitfalls: [r`Escrever $y=e^{3x}+2$: a constante multiplica, não soma.`],
      takeaway: r`**$y'=ky\Rightarrow y=y(0)e^{kx}$.**`,
    },
    "0.1": {
      check: r`Resolva $y'=x^2$ com $y(0)=1$.`,
      steps: [
        r`**O lado direito só depende de $x$:** integre. $y=\frac{x^3}3+C$.`,
        r`**$y(0)=C=1$.** Resposta: $\frac{x^3}3+1$.`,
      ],
      pitfalls: [r`Esquecer a constante de integração.`],
      takeaway: r`**$y'=f(x)$:** basta integrar e usar a condição inicial.`,
    },
    "0.2": {
      check: r`Verifique que $y=e^{2x}$ é solução de $y''-4y=0$.`,
      steps: [
        r`**Derive:** $y'=2e^{2x}$, $y''=4e^{2x}$.`,
        r`**Substitua:** $4e^{2x}-4e^{2x}=0$ ✓.`,
      ],
      pitfalls: [r`Substituir só a $y$ e esquecer a $y''$.`],
      takeaway: r`**Verificar solução:** derive e substitua tudo na equação.`,
    },
    "0.3": {
      check: r`Ache a solução geral de $y''+y=0$.`,
      steps: [
        r`**Tente $y=e^{rx}$:** dá a equação característica $r^2+1=0$, $r=\pm i$.`,
        r`**Raízes complexas $\alpha\pm\beta i$ → $e^{\alpha x}(C_1\cos\beta x+C_2\sen\beta x)$.** Aqui $\alpha=0$, $\beta=1$.`,
        r`**Solução:** $C_1\cos x+C_2\sen x$ (oscilação pura).`,
      ],
      pitfalls: [r`Escrever $C_1e^{ix}+C_2e^{-ix}$ e não converter para senos e cossenos reais.`],
      takeaway: r`**$y''+\omega^2y=0$ ⟹ $y=C_1\cos\omega x+C_2\sen\omega x$.**`,
    },
    "1.0": {
      check: r`Resolva $y'=\dfrac{x}{y}$ com $y(0)=3$.`,
      steps: [
        r`**Separável:** passe tudo com $y$ para um lado: $y\,dy=x\,dx$.`,
        r`**Integre:** $\frac{y^2}2=\frac{x^2}2+C\Rightarrow y^2=x^2+K$.`,
        r`**Condição:** $9=0+K$, $K=9$. E como $y(0)=3>0$, pega-se a raiz positiva: $y=\sqrt{x^2+9}$.`,
      ],
      pitfalls: [r`Deixar $y=\pm\sqrt{\ldots}$: a condição inicial escolhe o sinal.`],
      takeaway: r`**Separável:** $g(y)\,dy=f(x)\,dx$, integre os dois lados e use a condição inicial.`,
    },
    "1.1": {
      check: r`Resolva $y'-2y=4$ com $y(0)=1$.`,
      steps: [
        r`**Linear de 1ª ordem $y'+p\,y=q$:** fator integrante $\mu=e^{\int p}=e^{-2x}$.`,
        r`**Multiplique:** o lado esquerdo vira $(e^{-2x}y)'=4e^{-2x}$.`,
        r`**Integre:** $e^{-2x}y=-2e^{-2x}+C\Rightarrow y=-2+Ce^{2x}$.`,
        r`**Condição:** $-2+C=1$, $C=3$. Resposta: $3e^{2x}-2$.`,
      ],
      pitfalls: [r`Usar $e^{2x}$ como fator (sinal de $p$ errado).`],
      takeaway: r`**Linear:** $\mu=e^{\int p\,dx}$, e então $(\mu y)'=\mu q$.`,
    },
    "1.2": {
      check: r`Ache a solução geral de $y''+2y'-3y=0$.`,
      steps: [
        r`**Característica:** $r^2+2r-3=0=(r+3)(r-1)$.`,
        r`**Duas raízes reais distintas:** $y=C_1e^x+C_2e^{-3x}$.`,
      ],
      pitfalls: [r`Errar os sinais das raízes na fatoração.`],
      takeaway: r`**Raízes reais distintas $r_1,r_2$:** $y=C_1e^{r_1x}+C_2e^{r_2x}$.`,
    },
    "2.0": {
      check: r`Resolva $y'=y^2$ com $y(0)=1$`,
      steps: [
        r`**Separe:** $y^{-2}dy=dx$. Integre: $-\frac1y=x+C$.`,
        r`**Condição:** $-1=C$. Então $-\frac1y=x-1\Rightarrow y=\frac1{1-x}$.`,
        r`**Explosão:** em $x=1$ o denominador zera. A solução que passa por $(0,1)$ só existe em $x<1$.`,
      ],
      pitfalls: [r`Achar que a solução vale para todo $x$ (a parte $x>1$ é outra curva, desconectada).`],
      takeaway: r`**EDOs não lineares podem explodir em tempo finito.** O intervalo de existência é o que contém o ponto inicial.`,
    },
    "2.1": {
      check: r`Resolva $y''+4y'+4y=0$ com $y(0)=1$`,
      steps: [
        r`**Característica:** $(r+2)^2=0$, raiz dupla $-2$. Com raiz dupla, a segunda solução ganha um $x$: $y=(C_1+C_2x)e^{-2x}$.`,
        r`**$y(0)=C_1=1$.**`,
        r`**Derive:** $y'=(C_2-2C_1-2C_2x)e^{-2x}$, então $y'(0)=C_2-2=0$, $C_2=2$.`,
        r`**Resposta:** $(1+2x)e^{-2x}$.`,
      ],
      pitfalls: [r`Escrever $C_1e^{-2x}+C_2e^{-2x}$: é a mesma função, só uma constante. Falta o $x$.`],
      takeaway: r`**Raiz dupla $r$:** $y=(C_1+C_2x)e^{rx}$.`,
    },
    "2.2": {
      check: r`Um café a $90\,^\circ$C esfria numa sala`,
      steps: [
        r`**A diferença $D=T-20$ satisfaz $D'=-kD$:** decai exponencialmente. $T=20+70e^{-kt}$.`,
        r`**Em $t=10$:** $20+70e^{-10k}=55\Rightarrow e^{-10k}=\frac12$. A diferença cai à metade a cada $10$ min.`,
        r`**Em $t=20$:** duas "meias-vidas": $70\cdot\frac14=17{,}5$. $T=37{,}5\,^\circ$C.`,
        r`**Nem precisa achar $k$:** basta usar $e^{-20k}=(e^{-10k})^2$.`,
      ],
      pitfalls: [r`Fazer a temperatura cair à metade ($45\,^\circ$C, depois $22{,}5$): o que cai à metade é a **diferença** para a sala.`],
      takeaway: r`**Lei do resfriamento:** $T=T_{amb}+(T_0-T_{amb})e^{-kt}$. Pense em meias-vidas da diferença.`,
    },
    "3.0": {
      check: r`Ache a solução geral de $y''+y=x$.`,
      steps: [
        r`**Não homogênea:** $y=y_h+y_p$. A homogênea é $C_1\cos x+C_2\sen x$.`,
        r`**Particular (coeficientes a determinar):** lado direito é polinômio de grau 1, tente $y_p=Ax+B$.`,
        r`**Substitua:** $y_p''=0$, então $Ax+B=x$: $A=1$, $B=0$. $y_p=x$.`,
        r`**Geral:** $C_1\cos x+C_2\sen x+x$.`,
      ],
      pitfalls: [r`Esquecer de somar a homogênea.`],
      takeaway: r`**Solução geral = homogênea + uma particular.** Para particular, tente algo "do mesmo tipo" do lado direito.`,
    },
    "3.1": {
      check: r`Ache a solução geral de $y''-2y'+5y=0$.`,
      steps: [
        r`**Característica:** $r^2-2r+5=0$, $\Delta=4-20=-16$. $r=\frac{2\pm4i}2=1\pm2i$.`,
        r`**$\alpha=1$, $\beta=2$:** $y=e^x(C_1\cos2x+C_2\sen2x)$.`,
        r`**Comportamento:** oscilação com amplitude crescendo ($\alpha>0$).`,
      ],
      pitfalls: [r`Usar $\beta=4$ (esquecer de dividir por $2$).`],
      takeaway: r`**Raízes $\alpha\pm\beta i$:** $e^{\alpha x}(C_1\cos\beta x+C_2\sen\beta x)$.`,
    },
    "3.2": {
      check: r`Resolva $xy'+2y=x^2$ com $y(1)=1$`,
      steps: [
        r`**Coloque na forma padrão (divida por $x$):** $y'+\frac2xy=x$.`,
        r`**Fator integrante:** $\mu=e^{\int\frac2x}=e^{2\ln x}=x^2$.`,
        r`**Multiplique:** $(x^2y)'=x^3$. Integre: $x^2y=\frac{x^4}4+C$.`,
        r`**Condição:** $1=\frac14+C$, $C=\frac34$. Resposta: $y=\frac{x^2}4+\frac3{4x^2}$.`,
      ],
      pitfalls: [r`Calcular o fator integrante sem dividir por $x$ antes (o $p$ seria errado).`],
      takeaway: r`**Linear de 1ª ordem:** primeiro deixe $y'$ com coeficiente $1$; só então $\mu=e^{\int p}$.`,
    },
  },
};
