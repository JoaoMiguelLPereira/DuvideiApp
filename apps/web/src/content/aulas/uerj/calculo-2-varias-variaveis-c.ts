import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas escritas para o Cálculo II da UERJ: máximos e mínimos globais,
 * aproximação de funções de várias variáveis e aplicações de integrais triplas.
 */

export const maximoEMinimoGlobais: Lesson = {
  slug: "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
  title: "Máximo e Mínimo Globais de Funções de Várias Variáveis",
  summary:
    "O maior e o menor valor de f(x, y) numa região fechada e limitada: pontos críticos dentro, fronteira e comparação.",
  goals: [
    "saber quando o máximo e o mínimo globais existem",
    "seguir o roteiro: pontos críticos, fronteira e comparação",
    "analisar a fronteira parametrizando cada pedaço",
  ],
  sections: [
    {
      id: "ideia-central",
      title: "O que significa extremo global em várias variáveis?",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo I, para achar o maior e o menor valor de $f(x)$ num intervalo fechado $[a,b]$, você olhava para os pontos críticos dentro de $(a,b)$ e depois testava as duas pontas $a$ e $b$. Em várias variáveis, o domínio $D$ não é mais um segmento com duas pontas — é uma **região no plano**, como um disco, um retângulo ou um triângulo, cercada por uma curva inteira de fronteira.`,
        },
        {
          type: "intuition",
          title: "Pense numa paisagem cercada",
          text: r`Imagine $z=f(x,y)$ como a altitude de um terreno dentro de um parque cercado $D$. O ponto mais alto (máximo global) e o ponto mais baixo (mínimo global) só podem estar em dois lugares: ou num **pico/vale interno**, onde o chão fica plano ($\nabla f=(0,0)$), ou **encostados na cerca** (a fronteira de $D$), onde o terreno ainda estava subindo ou descendo quando a cerca o interrompeu.`,
        },
      ],
    },
    {
      id: "existencia",
      title: "Quando garantimos que existem? (Teorema de Weierstrass)",
      blocks: [
        {
          type: "text",
          text: r`Antes de sair procurando candidatos, precisamos saber se o máximo e o mínimo globais realmente existem. O **Teorema de Weierstrass** resolve isso com duas checagens geométricas simples sobre a região $D$:`,
        },
        {
          type: "formula",
          title: "Teorema de Weierstrass",
          text: r`Se $f(x,y)$ é **contínua** numa região $D$ **fechada** (inclui toda a sua fronteira) e **limitada** (cabe inteira dentro de algum disco de raio finito), então $f$ certamente atinge um **máximo global** e um **mínimo global** em $D$.`,
        },
        {
          type: "compare",
          title: "Quando há garantia vs. Quando pode falhar",
          left: {
            label: "Garantido (fechada e limitada)",
            tone: "good",
            items: [
              r`Disco fechado $x^2+y^2\le 4$: inclui o interior e a circunferência da borda.`,
              r`Retângulo $[0,3]\times[0,3]$ ou triângulo com suas arestas e vértices incluídos.`,
              r`Qualquer função contínua (polinômios, exponenciais, senos e cossenos) nessas regiões.`,
            ],
          },
          right: {
            label: "Pode não existir extremo global",
            tone: "bad",
            items: [
              r`Disco **aberto** $x^2+y^2<1$: com $f(x,y)=x$, você chega perto de $1$ em $(0{,}999;\,0)$, mas $(1,0)$ está fora de $D$ — não há máximo.`,
              r`Todo o plano $\mathbb R^2$ (não limitado): $f(x,y)=x+y$ cresce sem parar quando $(x,y)=(t,t)$ vai para $+\infty$.`,
              r`Função descontínua que explode num ponto de $D$, como $f(x,y)=\dfrac{1}{x^2+y^2}$ perto da origem.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`A função $f(x,y)=x+2y$ definida na região aberta $D=\{(x,y)\in\mathbb R^2 : x^2+y^2<9\}$ atinge um máximo global em $D$?`,
          options: [
            {
              label: r`Sim, porque o disco de raio $3$ é limitado`,
              feedback: r`Quase: $D$ é limitado, mas é **aberto** (usa $<$ em vez de $\le$). Como $f(x,y)=x+2y$ cresce na direção $(1,2)$, o maior valor tentaria acontecer na borda $x^2+y^2=9$, que não pertence a $D$.`,
            },
            {
              label: r`Não, porque falta a fronteira (a região não é fechada)`,
              correct: true,
              feedback: r`Exato! Você pode chegar arbitrariamente perto do ponto da borda onde $x+2y$ seria máximo, mas nunca alcança esse ponto dentro de $D$. Sem ser fechada e limitada, Weierstrass não garante extremo.`,
            },
            {
              label: r`Não, porque $f_x$ e $f_y$ nunca são zero`,
              feedback: r`Derivadas não nulas indicam apenas que não há ponto crítico no interior. Se o disco fosse fechado ($x^2+y^2\le 9$), o máximo existiria normalmente na fronteira.`,
            },
          ],
        },
      ],
    },
    {
      id: "roteiro",
      title: "O roteiro completo: interior, fronteira e comparação",
      blocks: [
        {
          type: "text",
          text: r`Uma ótima notícia de prova: para achar extremos **globais**, você **não precisa** usar o teste da segunda derivada ($f_{xx}f_{yy}-f_{xy}^2$) para classificar os pontos críticos! Como você vai calcular o valor de $f(x,y)$ em todos os candidatos e comparar os números no fim, o próprio resultado mostra quem é o maior e quem é o menor.`,
        },
        {
          type: "recipe",
          title: "Passo a passo para regiões fechadas e limitadas",
          steps: [
            r`**1. Analise o interior de $D$:** resolva $f_x(x,y)=0$ e $f_y(x,y)=0$ (e cheque pontos onde as derivadas não existem, se houver). **Descarte** quem cair fora de $D$ e calcule $f(x,y)$ nos que ficarem dentro.`,
            r`**2. Analise a fronteira de $D$:** quebre a borda em pedaços simples (cada lado de um polígono, ou a curva de um disco/elipse). Em cada pedaço, substitua a equação da curva em $f$ (ou parametrize) para transformar o problema em **uma função de 1 variável** num intervalo fechado $[a,b]$. Ache os pontos críticos dessa função de 1 variável e **inclua sempre as pontas** (os vértices ou extremos do intervalo).`,
            r`**3. Compare todos os candidatos:** junte os valores de $f$ obtidos no interior e em cada pedaço da fronteira. O maior valor da lista é o **máximo global** e o menor é o **mínimo global**.`,
          ],
        },
        {
          type: "warning",
          text: r`Dois erros clássicos de prova: **(1)** esquecer de verificar se o ponto crítico achado realmente pertence a $D$ (se cair fora, ele não entra na comparação!); **(2)** na fronteira de um quadrado ou triângulo, derivar cada lado e esquecer de testar os **vértices** (as pontas do intervalo).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Disco fechado com ponto crítico no interior",
          open: true,
          statement: r`Ache os valores máximo e mínimo globais de $f(x,y)=x^2+y^2-2x$ no disco fechado $D=\{(x,y):x^2+y^2\le 4\}$.`,
          understand: r`A função é um polinômio (contínua) e o disco $x^2+y^2\le 4$ é fechado e limitado, então o Teorema de Weierstrass garante que os dois extremos existem. Vamos buscar candidatos no interior ($x^2+y^2<4$) e na circunferência da borda ($x^2+y^2=4$).`,
          steps: [
            r`**Interior de $D$:** iguale as duas derivadas parciais a zero: $$f_x=2x-2=0 \implies x=1, \qquad f_y=2y=0 \implies y=0.$$ Checando se $(1,0)$ está dentro do disco: $1^2+0^2=1 < 4$, sim! O valor da função aí é $f(1,0)=1^2+0^2-2(1)=-1$.`,
            r`**Fronteira ($x^2+y^2=4$):** antes de parametrizar com seno e cosseno, repare que $x^2+y^2$ já aparece pronto na expressão de $f$! Substituindo $x^2+y^2=4$, a função na borda vira uma expressão de **uma variável só**: $$g(x)=4-2x, \qquad \text{com } x\in[-2,2]$$ (pois no círculo de raio $2$, $x$ varia de $-2$ até $2$).`,
            r`**Críticos e pontas na fronteira:** derivando, $g'(x)=-2\ne 0$, então não há ponto crítico no interior de $(-2,2)$. Testamos as duas pontas do intervalo: em $x=2$ ($y=0$), temos $f(2,0)=4-2(2)=0$; em $x=-2$ ($y=0$), temos $f(-2,0)=4-2(-2)=8$.`,
            r`**Comparação final:** os valores candidatos são $f(1,0)=-1$, $f(2,0)=0$ e $f(-2,0)=8$.`,
          ],
          answer: r`Máximo global $8$ em $(-2,0)$; mínimo global $-1$ em $(1,0)$`,
          takeaway: r`Na circunferência $x^2+y^2=R^2$, sempre olhe primeiro se dá para trocar $x^2+y^2$ ou $y^2=R^2-x^2$ direto na fórmula — costuma ser bem mais rápido que usar $\cos t$ e $\sen t$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Triângulo fechado (lados e vértices)",
          open: true,
          statement: r`Ache os extremos globais de $f(x,y)=x^2-2xy+2y$ no triângulo fechado $T$ de vértices $(0,0)$, $(2,0)$ e $(0,2)$.`,
          understand: r`O triângulo $T$ é dado por $x\ge 0$, $y\ge 0$ e $x+y\le 2$. Como é fechado e limitado, existem máximo e mínimo globais. Vamos procurar candidatos no interior e em cada um dos três lados, sem esquecer os três vértices.`,
          steps: [
            r`**Interior de $T$:** resolvemos $f_x=2x-2y=0 \implies y=x$, e $f_y=-2x+2=0 \implies x=1$. O único ponto crítico é $(1,1)$. Mas note que $1+1=2$, logo $(1,1)$ cai **em cima da hipotenusa** (na fronteira), e não estritamente no interior.`,
            r`**Lado 1 (base $y=0$, com $0\le x\le 2$):** $g_1(x)=f(x,0)=x^2$. Como $g_1'(x)=2x=0$ dá $x=0$ (que já é vértice), olhamos as pontas: $f(0,0)=0$ e $f(2,0)=4$.`,
            r`**Lado 2 (altura $x=0$, com $0\le y\le 2$):** $g_2(y)=f(0,y)=2y$. É linear ($g_2'(y)=2\ne 0$), então só olhamos as pontas: $f(0,0)=0$ e $f(0,2)=4$.`,
            r`**Lado 3 (hipotenusa $y=2-x$, com $0\le x\le 2$):** substituindo $y=2-x$ em $f$: $$g_3(x)=x^2-2x(2-x)+2(2-x)=3x^2-6x+4.$$ Derivando: $g_3'(x)=6x-6=0 \implies x=1$ (e $y=2-1=1$, reencontrando $(1,1)$). Calculando no crítico e nas pontas: $f(1,1)=g_3(1)=3-6+4=1$, $g_3(0)=4$ e $g_3(2)=4$.`,
            r`**Comparação final:** os valores obtidos são $f(0,0)=0$, $f(2,0)=4$, $f(0,2)=4$ e $f(1,1)=1$.`,
          ],
          answer: r`Máximo global $4$ em $(2,0)$ e $(0,2)$; mínimo global $0$ em $(0,0)$`,
          pitfalls: [
            r`Achar que $(1,1)$ é o mínimo só porque foi ponto crítico — ele vale $1$, enquanto o vértice $(0,0)$ atinge um valor menor ($0$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Ao analisar o lado $y=3$ de um quadrado ($0\le x\le 2$), você encontrou a função de uma variável $g(x)=f(x,3)=x^2-4x+5$. Quais pontos desse lado devem ir para a comparação final?`,
          options: [
            {
              label: r`Apenas $(2,3)$, onde $g'(x)=2x-4=0$`,
              feedback: r`Você encontrou o ponto crítico $x=2$ (que já é uma das pontas), mas deixou de fora a outra extremidade do segmento: $x=0$, ou seja, $(0,3)$.`,
            },
            {
              label: r`Os pontos $(0,3)$ e $(2,3)$`,
              correct: true,
              feedback: r`Isso mesmo! O crítico de $g(x)$ é $x=2$, que coincide com a ponta direita do intervalo $[0,2]$. Juntando com a ponta esquerda $x=0$, os candidatos desse lado são $(0,3)$ e $(2,3)$.`,
            },
            {
              label: r`Nenhum, pois extremos globais só acontecem no interior`,
              feedback: r`Pelo contrário: na maioria dos problemas de prova, pelo menos um dos extremos globais cai justamente na fronteira (muitas vezes num vértice!).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache os extremos globais de $f=x+y$ no quadrado $[0,1]\times[0,1]$.`,
        hint: r`Não há pontos críticos; olhe os cantos.`,
        steps: [
          r`$f_x=f_y=1$: nenhum ponto crítico.`,
          r`Na fronteira, $f$ cresce com $x$ e com $y$: mínimo em $(0,0)$ e máximo em $(1,1)$.`,
        ],
        answer: r`Máximo $2$ em $(1,1)$; mínimo $0$ em $(0,0)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=x^2+y^2$ no disco $x^2+y^2\le1$.`,
        hint: r`$f$ é o quadrado da distância à origem.`,
        steps: [r`Crítico: $(0,0)$ com $f=0$. Na fronteira, $f=1$ em todo ponto.`],
        answer: r`Mínimo $0$ na origem; máximo $1$ em toda a circunferência`,
      },
      {
        statement: r`Por que $f=x+y$ não tem máximo global em $\mathbb R^2$?`,
        hint: r`Qual hipótese de Weierstrass falha?`,
        steps: [r`$f(t,t)=2t$ cresce sem limite. O plano é fechado, mas não é limitado.`],
        answer: r`$f$ é ilimitada; o plano não é limitado`,
      },
    ],
    [
      {
        statement: r`Ache os extremos globais de $f=xy$ no quadrado $[-1,1]\times[-1,1]$.`,
        hint: r`Nos lados $x=\pm1$, $f=\pm y$.`,
        steps: [
          r`Crítico: $(0,0)$, com $f=0$.`,
          r`Lados $x=\pm1$: $f=\pm y\in[-1,1]$. Lados $y=\pm1$: $f=\pm x\in[-1,1]$.`,
        ],
        answer: r`Máximo $1$ em $(1,1)$ e $(-1,-1)$; mínimo $-1$ em $(1,-1)$ e $(-1,1)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=x^2-y^2$ no disco $x^2+y^2\le1$.`,
        hint: r`Na fronteira, $x=\cos t$, $y=\sen t$.`,
        steps: [
          r`Crítico: $(0,0)$, com $f=0$.`,
          r`Fronteira: $f=\cos^2t-\sen^2t=\cos2t\in[-1,1]$.`,
        ],
        answer: r`Máximo $1$ em $(\pm1,0)$; mínimo $-1$ em $(0,\pm1)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=3x+4y$ no disco $x^2+y^2\le1$.`,
        hint: r`Sem críticos. Na fronteira, $3\cos t+4\sen t$.`,
        steps: [
          r`$f_x=3$, $f_y=4$: nenhum crítico.`,
          r`$3\cos t+4\sen t$ tem máximo $\sqrt{9+16}=5$, em $(\cos t,\sen t)=\left(\frac35,\frac45\right)$, e mínimo $-5$ no ponto oposto.`,
        ],
        answer: r`Máximo $5$ em $\left(\frac35,\frac45\right)$; mínimo $-5$ em $\left(-\frac35,-\frac45\right)$`,
      },
    ],
    [
      {
        statement: r`Ache os extremos globais de $f=x^2+2y^2-x$ no disco $x^2+y^2\le1$.`,
        hint: r`Na fronteira, troque $y^2=1-x^2$.`,
        steps: [
          r`Dentro: $2x-1=0$, $4y=0$: $\left(\frac12,0\right)$, com $f=-\frac14$.`,
          r`Fronteira: $f=x^2+2(1-x^2)-x=2-x^2-x$, $x\in[-1,1]$. Derivada $-2x-1=0$ em $x=-\frac12$: $f=\frac94$. Pontas: $f(1)=0$, $f(-1)=2$.`,
          r`Candidatos: $-\frac14$, $\frac94$, $0$ e $2$.`,
        ],
        answer: r`Máximo $\frac94$ em $\left(-\frac12,\pm\frac{\sqrt3}2\right)$; mínimo $-\frac14$ em $\left(\frac12,0\right)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=x^2+y^2-2x-4y$ no quadrado $[0,3]\times[0,3]$.`,
        hint: r`Um crítico dentro e quatro lados.`,
        steps: [
          r`Dentro: $(1,2)$, com $f=1+4-2-8=-5$.`,
          r`$x=0$: $y^2-4y$ em $[0,3]$, de $-4$ a $0$. $x=3$: $3+y^2-4y$, de $-1$ a $3$.`,
          r`$y=0$: $x^2-2x$ em $[0,3]$, de $-1$ a $3$. $y=3$: $x^2-2x-3$, de $-4$ a $0$.`,
        ],
        answer: r`Máximo $3$ em $(3,0)$; mínimo $-5$ em $(1,2)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=x-y$ no triângulo de vértices $(0,0)$, $(2,0)$ e $(0,2)$.`,
        hint: r`Função linear: os extremos ficam nos vértices.`,
        steps: [
          r`Sem críticos. Em cada lado $f$ é linear, então os extremos estão nas pontas.`,
          r`$f(0,0)=0$, $f(2,0)=2$, $f(0,2)=-2$.`,
        ],
        answer: r`Máximo $2$ em $(2,0)$; mínimo $-2$ em $(0,2)$`,
      },
    ],
    [
      {
        statement: r`Ache os extremos globais de $f=x^2+y^2$ na região $\dfrac{x^2}4+y^2\le1$.`,
        hint: r`Na elipse, $x=2\cos t$, $y=\sen t$.`,
        steps: [
          r`Crítico: $(0,0)$, com $f=0$.`,
          r`Fronteira: $4\cos^2t+\sen^2t=1+3\cos^2t\in[1,4]$.`,
        ],
        answer: r`Mínimo $0$ na origem; máximo $4$ em $(\pm2,0)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=xy-x-y+3$ no triângulo de vértices $(0,0)$, $(2,0)$ e $(0,2)$.`,
        hint: r`O ponto crítico cai na fronteira. Na hipotenusa, $y=2-x$.`,
        steps: [
          r`$f_x=y-1$, $f_y=x-1$: crítico $(1,1)$, que está na hipotenusa (não no interior).`,
          r`$y=0$: $f=3-x$, de $3$ a $1$. $x=0$: $f=3-y$, de $3$ a $1$.`,
          r`$y=2-x$: $f=x(2-x)-2+3=-x^2+2x+1$, com máximo $2$ em $x=1$ e $1$ nas pontas.`,
        ],
        answer: r`Máximo $3$ em $(0,0)$; mínimo $1$ em $(2,0)$ e $(0,2)$`,
      },
      {
        statement: r`Uma placa ocupa o disco $x^2+y^2\le1$ e a temperatura é $T=2x^2+y^2-y$. Ache o ponto mais quente e o mais frio.`,
        hint: r`Fronteira: $T=2(1-y^2)+y^2-y=2-y^2-y$, $y\in[-1,1]$.`,
        steps: [
          r`Dentro: $4x=0$, $2y-1=0$: $\left(0,\frac12\right)$, com $T=-\frac14$.`,
          r`Fronteira: $2-y^2-y$ tem derivada zero em $y=-\frac12$, com $T=\frac94$; nas pontas, $T(1)=0$ e $T(-1)=2$.`,
        ],
        answer: r`Mais quente: $\frac94$ em $\left(\pm\frac{\sqrt3}2,-\frac12\right)$; mais frio: $-\frac14$ em $\left(0,\frac12\right)$`,
      },
    ],
  ],
  moreTopics: ["Máximos e mínimos", "Pontos críticos", "Teorema de Weierstrass"],
};

export const aproximacaoDeVariasVariaveis: Lesson = {
  slug: "aproximacao-de-funcoes-de-varias-variaveis",
  title: "Aproximação de Funções de Várias Variáveis",
  summary:
    "Linearização pelo plano tangente e o polinômio de Taylor de segunda ordem em duas variáveis.",
  goals: [
    "montar a linearização de f(x, y) num ponto",
    "estimar valores com a linearização",
    "montar o polinômio de Taylor de ordem 2",
  ],
  sections: [
    {
      id: "por-que-aproximar",
      title: "A ideia: trocar uma superfície curva por algo simples",
      blocks: [
        {
          type: "text",
          text: r`Calcular raízes, logaritmos ou produtos com números decimais como $\sqrt{(3{,}02)^2+(3{,}97)^2}$ à mão é trabalhoso — e, em modelos físicos ou experimentais, muitas vezes você só conhece o valor da grandeza e suas taxas de variação num ponto de referência $(a,b)$. A ideia da **aproximação local** é substituir uma superfície curva $z=f(x,y)$ perto de $(a,b)$ por um polinômio simples de calcular.`,
        },
        {
          type: "intuition",
          title: "Do Cálculo I para o Cálculo II",
          text: r`Em uma variável, dar zoom numa curva suave faz ela parecer uma **reta tangente** (grau 1) ou, para capturar melhor a curva, uma **parábola** (Taylor de grau 2). Em duas variáveis, dar zoom numa superfície diferenciável faz ela parecer um **plano tangente** — a linearização $L(x,y)$ — e, quando queremos incluir a curvatura da superfície, subimos para o **polinômio de Taylor de ordem 2**, $P_2(x,y)$.`,
        },
      ],
    },
    {
      id: "linear",
      title: "Linearização pelo plano tangente (ordem 1)",
      blocks: [
        {
          type: "text",
          text: r`A linearização usa apenas o valor da função e as duas derivadas parciais calculadas num ponto "redondo" $(a,b)$ bem próximo do ponto que queremos estimar:`,
        },
        {
          type: "formula",
          title: "Linearização em (a, b)",
          text: r`$$L(x,y)=f(a,b)+f_x(a,b)\,(x-a)+f_y(a,b)\,(y-b)$$ Quando $f$ é diferenciável em $(a,b)$, vale $f(x,y)\approx L(x,y)$ para $(x,y)$ próximo de $(a,b)$.`,
        },
        {
          type: "list",
          items: [
            r`**$f(a,b)$:** é o valor de partida no ponto fácil $(a,b)$.`,
            r`**$f_x(a,b)(x-a)$:** é a correção pelo passo $\Delta x = x-a$ na direção $x$ (taxa $\times$ deslocamento).`,
            r`**$f_y(a,b)(y-b)$:** é a correção pelo passo $\Delta y = y-b$ na direção $y$.`,
            r`**Forma de diferencial:** chamando $\Delta x=x-a$ e $\Delta y=y-b$, a variação aproximada é $\Delta f \approx df = f_x(a,b)\,\Delta x + f_y(a,b)\,\Delta y$.`,
          ],
        },
        {
          type: "recipe",
          title: "Como estimar um valor numérico usando linearização",
          steps: [
            r`Identifique a função $f(x,y)$ e escolha um ponto $(a,b)$ bem próximo onde $f$, $f_x$ e $f_y$ sejam fáceis de calcular.`,
            r`Calcule as expressões de $f_x$ e $f_y$, e **só depois** substitua $(a,b)$ para achar os números $f_x(a,b)$ e $f_y(a,b)$.`,
            r`Monte $L(x,y)$ e troque $(x,y)$ pelo ponto pedido — os fatores $(x-a)$ e $(y-b)$ serão desvios pequenos (atenção aos sinais negativo e positivo!).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Estimando uma raiz com o plano tangente",
          open: true,
          statement: r`Estime $\sqrt{(3{,}02)^2+(3{,}97)^2}$ usando linearização.`,
          understand: r`Os valores $3{,}02$ e $3{,}97$ estão colados em $3$ e $4$ — e $(3,4)$ forma o famoso triângulo pitagórico $\sqrt{3^2+4^2}=5$! Vamos usar $f(x,y)=\sqrt{x^2+y^2}$ centrada em $(a,b)=(3,4)$.`,
          steps: [
            r`**Calcule o ponto base e as derivadas parciais:** temos $f(3,4)=\sqrt{3^2+4^2}=5$. Derivando $f(x,y)=(x^2+y^2)^{1/2}$ pela regra da cadeia: $$f_x(x,y)=\frac{2x}{2\sqrt{x^2+y^2}}=\frac{x}{\sqrt{x^2+y^2}}, \qquad f_y(x,y)=\frac{y}{\sqrt{x^2+y^2}}.$$`,
            r`**Avalie as derivadas em $(3,4)$:** $$f_x(3,4)=\frac{3}{5}=0{,}6, \qquad f_y(3,4)=\frac{4}{5}=0{,}8.$$`,
            r`**Monte a linearização $L(x,y)$:** $$L(x,y)=5+0{,}6(x-3)+0{,}8(y-4).$$`,
            r`**Substitua $(x,y)=(3{,}02;\,3{,}97)$:** note que $x-3=+0{,}02$ e $y-4=-0{,}03$. Fazendo a conta: $$L(3{,}02;\,3{,}97)=5+0{,}6\cdot(0{,}02)+0{,}8\cdot(-0{,}03)=5+0{,}012-0{,}024=4{,}988.$$`,
          ],
          answer: r`$\sqrt{(3{,}02)^2+(3{,}97)^2}\approx 4{,}988$ (o valor exato é $4{,}98812\ldots$)`,
          pitfalls: [
            r`Trocar o sinal de $(y-4)$: como $3{,}97 < 4$, o deslocamento em $y$ é $-0{,}03$, e não $+0{,}03$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para estimar $e^{0{,}04}\cos(0{,}1)$ linearizando $f(x,y)=e^x\cos y$ em $(0,0)$, quanto valem $f_x(0,0)$ e $f_y(0,0)$?`,
          options: [
            {
              label: r`$f_x(0,0)=1$ e $f_y(0,0)=1$`,
              feedback: r`Atenção à derivada de $\cos y$: $f_y(x,y)=-e^x\sen y$. Em $(0,0)$, como $\sen 0=0$, temos $f_y(0,0)=0$.`,
            },
            {
              label: r`$f_x(0,0)=1$ e $f_y(0,0)=0$`,
              correct: true,
              feedback: r`Perfeito! $f_x(0,0)=e^0\cos 0=1$ e $f_y(0,0)=-e^0\sen 0=0$. Por isso $L(x,y)=1+x$: em ordem 1, o $\cos y$ nem contribui perto de $y=0$.`,
            },
            {
              label: r`$f_x(0,0)=0$ e $f_y(0,0)=0$`,
              feedback: r`Cuidado: $f_x=e^x\cos y$ vale $e^0\cdot\cos 0=1\cdot 1=1$ na origem, não zero.`,
            },
          ],
        },
      ],
    },
    {
      id: "taylor",
      title: "Polinômio de Taylor de ordem 2 (incluindo curvatura)",
      blocks: [
        {
          type: "text",
          text: r`No checkpoint acima vimos que a linearização de $e^x\cos y$ em $(0,0)$ é $L(x,y)=1+x$, que ignora completamente mudanças em $y$. Quando queremos uma precisão maior — ou quando $f_x$ e $f_y$ zeram num ponto crítico — precisamos incluir os termos de **2º grau**, que enxergam a curvatura da superfície.`,
        },
        {
          type: "formula",
          title: "Polinômio de Taylor de ordem 2 em (a, b)",
          text: r`$$P_2(x,y)=L(x,y)+\frac{1}{2}\Big[f_{xx}(a,b)\,(x-a)^2+2f_{xy}(a,b)\,(x-a)(y-b)+f_{yy}(a,b)\,(y-b)^2\Big]$$ Todas as derivadas segundas são calculadas no ponto base $(a,b)$.`,
        },
        {
          type: "intuition",
          title: "Por que existe um 2 no termo misto?",
          text: r`Lembra de $(u+v)^2=u^2+2uv+v^2$? Ao somar todas as segundas variações, aparecem as duas ordens mistas: $f_{xy}(x-a)(y-b)$ e $f_{yx}(y-b)(x-a)$. Como para funções suaves $f_{xy}=f_{yx}$, esses dois termos são idênticos e viram $2f_{xy}(x-a)(y-b)$ dentro do colchete.`,
        },
        {
          type: "warning",
          text: r`O fator $2$ do termo misto dentro do colchete **cancela** com o $\frac{1}{2}$ de fora! Assim, quando você distribui o $\frac{1}{2}$, os termos puros ficam com $\frac{1}{2}f_{xx}(x-a)^2$ e $\frac{1}{2}f_{yy}(y-b)^2$, mas o termo misto fica como $f_{xy}(x-a)(y-b)$, **sem $\frac{1}{2}$**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Taylor de ordem 2 de e^x cos y na origem",
          open: true,
          statement: r`Ache o polinômio de Taylor de ordem 2 de $f(x,y)=e^x\cos y$ em $(0,0)$.`,
          understand: r`Centrar em $(0,0)$ significa $a=0$ e $b=0$, logo $(x-a)=x$ e $(y-b)=y$. Precisamos calcular $f$, as duas derivadas primeiras e as três derivadas segundas ($f_{xx}$, $f_{xy}$, $f_{yy}$) avaliadas em $(0,0)$.`,
          steps: [
            r`**Valor e derivadas de 1ª ordem em $(0,0)$:** $f(0,0)=e^0\cos 0=1$. Derivando: $$f_x=e^x\cos y \implies f_x(0,0)=1, \qquad f_y=-e^x\sen y \implies f_y(0,0)=0.$$`,
            r`**Derivadas de 2ª ordem:** derivando $f_x$ e $f_y$ novamente: $$f_{xx}=e^x\cos y, \qquad f_{xy}=-e^x\sen y, \qquad f_{yy}=-e^x\cos y.$$`,
            r`**Avalie em $(0,0)$:** $$f_{xx}(0,0)=1, \qquad f_{xy}(0,0)=0, \qquad f_{yy}(0,0)=-1.$$`,
            r`**Monte $P_2(x,y)$:** $$P_2(x,y)=1 + 1\cdot x + 0\cdot y + \frac{1}{2}\Big[1\cdot x^2 + 2(0)\,xy + (-1)\cdot y^2\Big]=1+x+\frac{x^2-y^2}{2}.$$`,
          ],
          answer: r`$P_2(x,y)=1+x+\dfrac{x^2-y^2}{2}$`,
          takeaway: r`Bate certinho com o Cálculo I: fazendo $y=0$, sobra $1+x+\frac{x^2}{2}$ (Taylor de $e^x$); fazendo $x=0$, sobra $1-\frac{y^2}{2}$ (Taylor de $\cos y$).`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Taylor fora da origem",
          open: false,
          statement: r`Ache o polinômio de Taylor de ordem 2 de $f(x,y)=\ln(x+2y)$ em $(1,0)$.`,
          understand: r`Agora $(a,b)=(1,0)$, então o polinômio será escrito em potências de $(x-1)$ e $y$.`,
          steps: [
            r`**Valor e derivadas primeiras:** $f(1,0)=\ln 1=0$. Como $f_x=\dfrac{1}{x+2y}$ e $f_y=\dfrac{2}{x+2y}$, em $(1,0)$ temos $f_x(1,0)=1$ e $f_y(1,0)=2$.`,
            r`**Derivadas segundas:** $$f_{xx}=-\frac{1}{(x+2y)^2}, \qquad f_{xy}=-\frac{2}{(x+2y)^2}, \qquad f_{yy}=-\frac{4}{(x+2y)^2}.$$ Avaliando em $(1,0)$ (onde $x+2y=1$): $f_{xx}(1,0)=-1$, $f_{xy}(1,0)=-2$ e $f_{yy}(1,0)=-4$.`,
            r`**Substitua na fórmula:** $$P_2(x,y)=(x-1)+2y+\frac{1}{2}\Big[-(x-1)^2+2(-2)(x-1)y-4y^2\Big].$$`,
          ],
          answer: r`$(x-1)+2y-\dfrac{(x-1)^2}{2}-2(x-1)y-2y^2$`,
          takeaway: r`Mantenha em termos de $(x-1)$ e $y$ — não precisa expandir $(x-1)^2$, pois essa forma mostra exatamente a proximidade do ponto $(1,0)$.`,
        },
        {
          type: "checkpoint",
          question: r`Num ponto $(0,0)$ onde $f=f_x=f_y=0$, um aluno encontrou $f_{xx}(0,0)=4$, $f_{xy}(0,0)=3$ e $f_{yy}(0,0)=2$. Qual é o $P_2(x,y)$ correto?`,
          options: [
            {
              label: r`$4x^2+3xy+2y^2$`,
              feedback: r`Faltou multiplicar o colchete por $\frac{1}{2}$! Os termos puros $x^2$ e $y^2$ precisam ser divididos por $2$.`,
            },
            {
              label: r`$2x^2+\frac{3}{2}xy+y^2$`,
              feedback: r`Quase: você acertou $2x^2$ e $y^2$, mas dividiu $f_{xy}$ por $2$ sem lembrar do fator $2$ que já multiplica o termo misto dentro do colchete.`,
            },
            {
              label: r`$2x^2+3xy+y^2$`,
              correct: true,
              feedback: r`Exato! $\frac{1}{2}\big(4x^2+2\cdot 3xy+2y^2\big)=2x^2+3xy+y^2$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a linearização de $f=x^2+y^2$ em $(1,2)$.`,
        hint: r`$f(1,2)=5$, $\nabla f=(2,4)$.`,
        steps: [r`$L=5+2(x-1)+4(y-2)$.`],
        answer: r`$L=5+2(x-1)+4(y-2)$`,
      },
      {
        statement: r`Ache a linearização de $f=xy$ em $(2,3)$ e use-a para estimar $2{,}1\cdot2{,}9$.`,
        hint: r`$f_x=y=3$ e $f_y=x=2$.`,
        steps: [
          r`$L=6+3(x-2)+2(y-3)$.`,
          r`$L(2{,}1;\ 2{,}9)=6+0{,}3-0{,}2=6{,}1$ (exato: $6{,}09$).`,
        ],
        answer: r`$L=6+3(x-2)+2(y-3)$; $\approx6{,}1$`,
      },
      {
        statement: r`Ache a linearização de $f=e^{x+2y}$ em $(0,0)$.`,
        hint: r`$f_x=e^{x+2y}$ e $f_y=2e^{x+2y}$.`,
        steps: [r`$f=1$, $f_x=1$, $f_y=2$.`],
        answer: r`$L=1+x+2y$`,
      },
    ],
    [
      {
        statement: r`Use a linearização de $f=\ln(x+y)$ em $(1,0)$ para estimar $\ln(1{,}02+0{,}01)$.`,
        hint: r`$f_x=f_y=\frac1{x+y}=1$ no ponto.`,
        steps: [
          r`$L=0+(x-1)+y$.`,
          r`$L(1{,}02;\ 0{,}01)=0{,}03$ (exato: $0{,}02956$).`,
        ],
        answer: r`$\approx0{,}03$`,
      },
      {
        statement: r`Estime $1{,}98\cdot\sqrt{4{,}05}$ com a linearização de $f=x\sqrt y$ em $(2,4)$.`,
        hint: r`$f_x=\sqrt y=2$ e $f_y=\frac{x}{2\sqrt y}=\frac12$.`,
        steps: [
          r`$L=4+2(x-2)+\frac12(y-4)$.`,
          r`$L=4-0{,}04+0{,}025=3{,}985$ (exato: $3{,}9847$).`,
        ],
        answer: r`$\approx3{,}985$`,
      },
      {
        statement: r`Ache o Taylor de ordem 2 de $f=x^2y+3y$ em $(1,1)$.`,
        hint: r`$f_{xx}=2y$, $f_{xy}=2x$, $f_{yy}=0$.`,
        steps: [
          r`$f=4$, $f_x=2xy=2$, $f_y=x^2+3=4$.`,
          r`$f_{xx}=2$, $f_{xy}=2$, $f_{yy}=0$.`,
          r`$P_2=4+2(x-1)+4(y-1)+\frac12\big[2(x-1)^2+4(x-1)(y-1)\big]$.`,
        ],
        answer: r`$4+2(x-1)+4(y-1)+(x-1)^2+2(x-1)(y-1)$`,
      },
    ],
    [
      {
        statement: r`Ache o Taylor de ordem 2 de $f=\ln(1+x+y)$ em $(0,0)$.`,
        hint: r`Todas as derivadas segundas são $-\frac1{(1+x+y)^2}$.`,
        steps: [
          r`$f=0$, $f_x=f_y=1$; $f_{xx}=f_{xy}=f_{yy}=-1$.`,
          r`$P_2=x+y+\frac12\big[-x^2-2xy-y^2\big]$.`,
        ],
        answer: r`$x+y-\dfrac{(x+y)^2}2$`,
      },
      {
        statement: r`Ache o Taylor de ordem 2 de $f=\sen x\,\sen y$ em $(0,0)$.`,
        hint: r`Só a derivada mista sobrevive na origem.`,
        steps: [
          r`$f=f_x=f_y=0$ e $f_{xx}=f_{yy}=0$ na origem.`,
          r`$f_{xy}=\cos x\cos y=1$.`,
        ],
        answer: r`$P_2=xy$`,
      },
      {
        statement: r`Compare $f=e^x\cos y$ em $(0{,}1;\ 0{,}2)$ com a linearização e com o Taylor de ordem 2 em $(0,0)$.`,
        hint: r`$L=1+x$ e $P_2=1+x+\frac{x^2-y^2}2$.`,
        steps: [
          r`$L=1{,}1$.`,
          r`$P_2=1{,}1+\frac{0{,}01-0{,}04}2=1{,}085$.`,
          r`Exato: $e^{0{,}1}\cos0{,}2\approx1{,}0832$. O Taylor de ordem 2 chegou bem mais perto.`,
        ],
        answer: r`$L=1{,}1$; $P_2=1{,}085$; exato $\approx1{,}083$`,
      },
    ],
    [
      {
        statement: r`Ache o Taylor de ordem 2 de $f=\dfrac1{1-x-y}$ em $(0,0)$.`,
        hint: r`Com $u=x+y$, $\frac1{1-u}\approx1+u+u^2$.`,
        steps: [
          r`$f_x=f_y=\frac1{(1-x-y)^2}=1$ e $f_{xx}=f_{xy}=f_{yy}=\frac2{(1-x-y)^3}=2$ na origem.`,
          r`$P_2=1+x+y+\frac12\big[2x^2+4xy+2y^2\big]$.`,
        ],
        answer: r`$1+(x+y)+(x+y)^2$`,
      },
      {
        statement: r`Mostre que, num ponto crítico, o Taylor de ordem 2 é $f(a,b)+\frac12\big[f_{xx}h^2+2f_{xy}hk+f_{yy}k^2\big]$ e explique por que isso justifica o teste da segunda derivada.`,
        hint: r`No ponto crítico, $f_x=f_y=0$.`,
        steps: [
          r`A parte linear some, e o que decide se $f$ sobe ou desce em volta é a forma quadrática.`,
          r`Se $f_{xx}f_{yy}-f_{xy}^2>0$ e $f_{xx}>0$, a forma é positiva em toda direção: mínimo local. Com $f_{xx}<0$, máximo. Se o determinante é negativo, ela muda de sinal: sela.`,
        ],
        answer: r`O sinal da forma quadrática decide o tipo do ponto crítico`,
      },
      {
        statement: r`A resistência equivalente de dois resistores em paralelo é $R=\dfrac{R_1R_2}{R_1+R_2}$. Com $R_1=10\ \Omega$ e $R_2=40\ \Omega$, estime $R$ quando $R_1$ sobe $0{,}5$ e $R_2$ desce $1$.`,
        hint: r`$\frac{\partial R}{\partial R_1}=\frac{R_2^2}{(R_1+R_2)^2}$ e $\frac{\partial R}{\partial R_2}=\frac{R_1^2}{(R_1+R_2)^2}$.`,
        steps: [
          r`$R=\frac{400}{50}=8$. As parciais valem $\frac{1600}{2500}=0{,}64$ e $\frac{100}{2500}=0{,}04$.`,
          r`$\Delta R\approx0{,}64\cdot0{,}5+0{,}04\cdot(-1)=0{,}32-0{,}04=0{,}28$.`,
        ],
        answer: r`$R\approx8{,}28\ \Omega$`,
      },
    ],
  ],
  moreTopics: ["Linearização", "Polinômio de Taylor", "Plano tangente"],
};

export const aplicacaoDeIntegraisTriplas: Lesson = {
  slug: "aplicacao-de-integrais-triplas",
  title: "Aplicação de Integrais Triplas",
  summary:
    "Volume, massa, centro de massa, valor médio e momento de inércia de sólidos com integrais triplas.",
  goals: [
    "calcular volumes e massas com integrais triplas",
    "achar o centro de massa de um sólido",
    "calcular valor médio e momento de inércia",
  ],
  sections: [
    {
      id: "ideia-integral-tripla",
      title: "Por que somar pedacinhos no espaço 3D?",
      blocks: [
        {
          type: "text",
          text: r`Quando um sólido $E$ tem formato irregular ou uma densidade $\rho(x,y,z)$ que muda de ponto para ponto (por exemplo, uma peça mais pesada na base do que no topo), você não consegue calcular a massa multiplicando "densidade $\times$ volume" de uma vez só. A **integral tripla** resolve isso fatiando $E$ em cubinhos minúsculos de volume $dV$, calculando a contribuição de cada cubinho e somando tudo.`,
        },
        {
          type: "intuition",
          title: "Uma lógica única para todas as fórmulas",
          text: r`Em vez de decorar seis integrais isoladas, enxergue o que cada cubinho $dV$ carrega: somando **$1\cdot dV$**, você obtém o **volume** $V$; somando **$\rho\,dV$** (densidade $\times$ volume = massinha $dm$), obtém a **massa** $M$; e tirando a média ponderada das posições $(x,y,z)$ com peso $dm=\rho\,dV$, você encontra o ponto de equilíbrio — o **centro de massa**.`,
        },
      ],
    },
    {
      id: "formulas",
      title: "Fórmulas, significados e o atalho da simetria",
      blocks: [
        {
          type: "formula",
          title: "Volume, massa total e valor médio",
          text: r`$$V=\iiint_E 1\,dV \qquad M=\iiint_E \rho(x,y,z)\,dV \qquad \bar f=\frac{1}{V}\iiint_E f(x,y,z)\,dV$$`,
        },
        {
          type: "text",
          text: r`Aqui, $\rho(x,y,z)$ é a **densidade volumétrica** (massa por unidade de volume). Se $\rho$ for constante, ela sai da integral e $M=\rho\cdot V$. Já o **valor médio** $\bar f$ de uma grandeza (como temperatura) divide a integral de $f$ pelo volume $V$ do sólido.`,
        },
        {
          type: "formula",
          title: "Centro de massa e momento de inércia",
          text: r`$$\bar x=\frac{1}{M}\iiint_E x\,\rho\,dV\quad \bar y=\frac{1}{M}\iiint_E y\,\rho\,dV\quad \bar z=\frac{1}{M}\iiint_E z\,\rho\,dV$$ $$I_x=\iiint_E (y^2+z^2)\,\rho\,dV \qquad I_y=\iiint_E (x^2+z^2)\,\rho\,dV \qquad I_z=\iiint_E (x^2+y^2)\,\rho\,dV$$`,
        },
        {
          type: "list",
          items: [
            r`**Centroide:** quando a densidade $\rho$ é constante, ela se cancela entre o numerador e $M=\rho V$; o centro de massa depende só da forma geométrica e recebe o nome de **centroide**.`,
            r`**Momento de inércia ($I_x, I_y, I_z$):** mede o quanto o sólido resiste a girar em torno daquele eixo. Dentro da integral vai sempre $(\text{distância ao eixo})^2$: para o eixo $z$, a distância do ponto $(x,y,z)$ até o eixo $z$ é $\sqrt{x^2+y^2}$, então o quadrado é $x^2+y^2$ (note que $z$ não entra!).`,
          ],
        },
        {
          type: "compare",
          title: "Não confunda: Centro de massa vs. Momento de inércia",
          left: {
            label: "Centro de massa (x̄, ȳ, z̄)",
            tone: "neutral",
            items: [
              r`Divide pela massa total $M$.`,
              r`O integrando tem grau 1 na coordenada ($x\rho$, $y\rho$, $z\rho$).`,
              r`Se $E$ e $\rho$ são simétricos em torno do plano $x=0$, então $\bar x=0$ sem fazer conta!`,
            ],
          },
          right: {
            label: "Momento de inércia (ex.: I_z)",
            tone: "neutral",
            items: [
              r`**Não** divide por $M$ (cresce com a massa e com o raio ao quadrado).`,
              r`O integrando tem grau 2 ($x^2+y^2$, sempre $\ge 0$).`,
              r`**Nunca** zera por simetria, porque valores positivos nunca se cancelam.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Para a **simetria** zerar uma coordenada do centro de massa (por exemplo, $\bar x=0$), **duas** condições precisam valer juntas: o sólido $E$ deve ser simétrico em relação ao plano $x=0$ **e** a densidade também ($\rho(-x,y,z)=\rho(x,y,z)$). Se $\rho=1+x$, o sólido é mais pesado no lado $x>0$, logo $\bar x>0$.`,
        },
        {
          type: "checkpoint",
          question: r`Um cilindro sólido homogêneo ($\rho$ constante) ocupa $x^2+y^2\le 4$, $0\le z\le 6$. Sem calcular nenhuma integral, o que é verdade sobre $\bar x$, $\bar y$ e $I_z$?`,
          options: [
            {
              label: r`$\bar x=\bar y=0$ e $I_z=0$, por simetria em relação ao eixo $z$`,
              feedback: r`A simetria realmente zera $\bar x$ e $\bar y$, mas $I_z$ **nunca** é zero: você integra $(x^2+y^2)\rho\ge 0$, então não há termos negativos para cancelar os positivos.`,
            },
            {
              label: r`$\bar x=\bar y=0$ e $I_z>0$`,
              correct: true,
              feedback: r`Exato! O cilindro e a densidade constante são simétricos em relação aos planos $x=0$ e $y=0$ (dando $\bar x=\bar y=0$), enquanto $I_z$ soma distâncias ao quadrado multiplicadas por massa, sendo sempre positivo.`,
            },
            {
              label: r`$\bar x=\bar y=\bar z=0$`,
              feedback: r`Atenção aos limites em $z$: $0\le z\le 6$ não é simétrico em torno de $z=0$! Como o cilindro é homogêneo, o centroide está na metade da altura: $\bar z=3$.`,
            },
          ],
        },
      ],
    },
    {
      id: "exemplos",
      title: "Exemplos guiados: cartesianas, cilíndricas e esféricas",
      blocks: [
        {
          type: "recipe",
          title: "Qual sistema de coordenadas escolher?",
          steps: [
            r`**Cartesianas ($dV=dz\,dy\,dx$):** caixas, planos inclinados e tetraedros (como $x+y+z\le 1$).`,
            r`**Cilíndricas ($dV=r\,dz\,dr\,d\theta$):** cilindros, cones, paraboloides ($z=x^2+y^2=r^2$) e cálculos de $I_z$ (onde $x^2+y^2=r^2$).`,
            r`**Esféricas ($dV=\varrho^2\sen\varphi\,d\varrho\,d\varphi\,d\theta$):** bolas, semiesferas e regiões com $x^2+y^2+z^2=\varrho^2$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Volume de um tetraedro em cartesianas",
          open: true,
          statement: r`Ache o volume do tetraedro $E$ definido por $x\ge 0$, $y\ge 0$, $z\ge 0$ e $x+y+z\le 1$.`,
          understand: r`O sólido é limitado apenas por planos, então coordenadas cartesianas são a escolha direta. Vamos fixar a ordem $dz\,dy\,dx$ e integrar $1\,dV$.`,
          steps: [
            r`**Limites de $z$ (teto e chão):** para um $(x,y)$ na base, $z$ vai do plano $z=0$ até o plano inclinado $z=1-x-y$.`,
            r`**Sombra no plano $xy$ (limites de $y$ e $x$):** fazendo $z=0$ em $x+y+z\le 1$, sobra o triângulo $x\ge 0$, $y\ge 0$ e $x+y\le 1$. Assim, $x$ varia de $0$ a $1$ e, para cada $x$, $y$ varia de $0$ a $1-x$.`,
            r`**Integre primeiro em $z$:** $$V=\int_0^1\int_0^{1-x}\int_0^{1-x-y}1\,dz\,dy\,dx=\int_0^1\int_0^{1-x}(1-x-y)\,dy\,dx.$$`,
            r`**Integre em $y$:** tratando $1-x$ como constante em $y$, uma primitiva de $(1-x-y)$ é $-\dfrac{(1-x-y)^2}{2}$. Aplicando de $y=0$ até $y=1-x$: $$0-\left(-\frac{(1-x)^2}{2}\right)=\frac{(1-x)^2}{2}.$$`,
            r`**Integre em $x$:** $$\int_0^1\frac{(1-x)^2}{2}\,dx=\left[-\frac{(1-x)^3}{6}\right]_0^1=0-\left(-\frac{1}{6}\right)=\frac{1}{6}.$$`,
          ],
          answer: r`$V=\dfrac{1}{6}$`,
          takeaway: r`Conferência rápida de geometria: uma pirâmide de base triangular de área $\frac{1\cdot 1}{2}$ e altura $1$ tem volume $\frac{1}{3}\cdot\frac{1}{2}\cdot 1=\frac{1}{6}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Massa de uma semiesfera em esféricas",
          open: true,
          statement: r`Ache a massa da semiesfera sólida $x^2+y^2+z^2\le a^2$, $z\ge 0$, com densidade $\rho(x,y,z)=z$.`,
          understand: r`Como o sólido é a metade superior de uma bola centrada na origem, coordenadas esféricas deixam todos os limites constantes. Precisamos lembrar de converter $\rho=z$ para esféricas e incluir o jacobiano $\varrho^2\sen\varphi$.`,
          steps: [
            r`**Limites em esféricas:** o raio vai de $\varrho=0$ a $\varrho=a$; como queremos apenas $z\ge 0$, o ângulo $\varphi$ vai do eixo $+z$ ($\varphi=0$) até o plano $xy$ ($\varphi=\pi/2$); e $\theta$ dá a volta completa de $0$ a $2\pi$.`,
            r`**Converta o integrando e $dV$:** em esféricas, $z=\varrho\cos\varphi$ e $dV=\varrho^2\sen\varphi\,d\varrho\,d\varphi\,d\theta$. Logo: $$\rho\,dV=(\varrho\cos\varphi)(\varrho^2\sen\varphi)\,d\varrho\,d\varphi\,d\theta=\varrho^3\cos\varphi\sen\varphi\,d\varrho\,d\varphi\,d\theta.$$`,
            r`**Separe o produto em três integrais simples** (porque os limites são todos constantes): $$M=\left(\int_0^{2\pi}d\theta\right)\left(\int_0^{\pi/2}\sen\varphi\cos\varphi\,d\varphi\right)\left(\int_0^a\varrho^3\,d\varrho\right).$$`,
            r`**Calcule cada integral:** $\int_0^{2\pi}d\theta=2\pi$; usando $u=\sen\varphi$, $\int_0^{\pi/2}\sen\varphi\cos\varphi\,d\varphi=\left[\frac{\sen^2\varphi}{2}\right]_0^{\pi/2}=\frac{1}{2}$; e $\int_0^a\varrho^3\,d\varrho=\frac{a^4}{4}$.`,
            r`**Multiplique os resultados:** $$M=2\pi\cdot\frac{1}{2}\cdot\frac{a^4}{4}=\frac{\pi a^4}{4}.$$`,
          ],
          answer: r`$M=\dfrac{\pi a^4}{4}$`,
          pitfalls: [
            r`Esquecer o $\varrho^2\sen\varphi$ do jacobiano ou deixar $z$ sem converter para $\varrho\cos\varphi$.`,
          ],
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Momento de inércia em cilíndricas",
          open: false,
          statement: r`Calcule o momento de inércia $I_z$ de um cilindro sólido de raio $R$, altura $h$ ($x^2+y^2\le R^2$, $0\le z\le h$) e densidade constante $\rho=k$.`,
          understand: r`Queremos $I_z=\iiint_E (x^2+y^2)\,k\,dV$. Em cilíndricas, $x^2+y^2=r^2$ e $dV=r\,dz\,dr\,d\theta$, com limites constantes.`,
          steps: [
            r`**Monte a integral e separe as variáveis:** $$I_z=\int_0^{2\pi}\int_0^R\int_0^h r^2\cdot k\cdot r\,dz\,dr\,d\theta = k\left(\int_0^{2\pi}d\theta\right)\left(\int_0^h dz\right)\left(\int_0^R r^3\,dr\right).$$`,
            r`**Calcule cada fator:** $$I_z=k\cdot 2\pi\cdot h\cdot\frac{R^4}{4}=\frac{k\pi hR^4}{2}.$$`,
            r`**Em função da massa $M$:** como a massa do cilindro é $M=k\cdot\pi R^2h$, podemos reescrever $I_z=\frac{1}{2}MR^2$.`,
          ],
          answer: r`$I_z=\dfrac{k\pi hR^4}{2}=\dfrac{MR^2}{2}$`,
          takeaway: r`Repare no expoente de $r$: o $r^2$ de $(x^2+y^2)$ junta com o $r$ do jacobiano e vira $r^3$!`,
        },
        {
          type: "checkpoint",
          question: r`Para calcular a massa da bola $x^2+y^2+z^2\le 9$ com densidade $\rho=x^2+y^2+z^2$, qual integral em coordenadas esféricas está correta?`,
          options: [
            {
              label: r`$\displaystyle\int_0^{2\pi}\!\int_0^{\pi}\!\int_0^3 \varrho^2\cdot\varrho^2\sen\varphi\,d\varrho\,d\varphi\,d\theta$`,
              correct: true,
              feedback: r`Perfeito! Como $x^2+y^2+z^2=\varrho^2$ e $dV=\varrho^2\sen\varphi\,d\varrho\,d\varphi\,d\theta$, o integrando vira $\varrho^4\sen\varphi$, com $\varrho\in[0,3]$ e $\varphi\in[0,\pi]$ (bola inteira).`,
            },
            {
              label: r`$\displaystyle\int_0^{2\pi}\!\int_0^{\pi/2}\!\int_0^3 \varrho^2\cdot\varrho^2\sen\varphi\,d\varrho\,d\varphi\,d\theta$`,
              feedback: r`Cuidado com os limites de $\varphi$: de $0$ a $\pi/2$ você integra só a metade superior ($z\ge 0$). A bola completa vai de $\varphi=0$ até $\varphi=\pi$.`,
            },
            {
              label: r`$\displaystyle\int_0^{2\pi}\!\int_0^{\pi}\!\int_0^9 \varrho^2\cdot\varrho^2\sen\varphi\,d\varrho\,d\varphi\,d\theta$`,
              feedback: r`Olhe o raio da esfera: $x^2+y^2+z^2\le 9$ significa $\varrho^2\le 9$, então o raio máximo é $\varrho=3$, não $9$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule o volume da caixa $[0,2]\times[0,3]\times[0,1]$ com uma integral tripla.`,
        hint: r`Integre $1$; os limites são constantes.`,
        steps: [r`$\displaystyle\int_0^2\!\int_0^3\!\int_0^1dz\,dy\,dx=2\cdot3\cdot1$.`],
        answer: r`$6$`,
      },
      {
        statement: r`Qual a massa do cubo $[0,1]^3$ com densidade constante $\rho=2$?`,
        hint: r`Densidade constante: massa $=\rho\cdot V$.`,
        steps: [r`$2\cdot1=2$.`],
        answer: r`$2$`,
      },
      {
        statement: r`Calcule $\displaystyle\iiint_{[0,1]^3}x\,dV$.`,
        hint: r`Separa em três integrais simples.`,
        steps: [r`$\displaystyle\int_0^1x\,dx\cdot\int_0^1dy\cdot\int_0^1dz=\frac12$.`],
        answer: r`$\dfrac12$`,
      },
    ],
    [
      {
        statement: r`Ache a massa do cubo $[0,1]^3$ com densidade $\rho=x+y+z$.`,
        hint: r`Cada parcela dá $\frac12$.`,
        steps: [r`$\iiint x\,dV=\iiint y\,dV=\iiint z\,dV=\frac12$: soma $\frac32$.`],
        answer: r`$\dfrac32$`,
      },
      {
        statement: r`Ache o valor médio de $f=x^2+y^2+z^2$ no cubo $[0,1]^3$.`,
        hint: r`$\iiint x^2\,dV=\frac13$.`,
        steps: [r`$\iiint f\,dV=3\cdot\frac13=1$ e $V=1$.`],
        answer: r`$1$`,
      },
      {
        statement: r`Ache o volume da região entre o paraboloide $z=x^2+y^2$ e o plano $z=4$.`,
        hint: r`Cilíndricas: $r$ de $0$ a $2$ e $z$ de $r^2$ a $4$.`,
        steps: [
          r`$\displaystyle V=\int_0^{2\pi}\!\int_0^2(4-r^2)\,r\,dr\,d\theta$.`,
          r`$=2\pi\left[2r^2-\frac{r^4}4\right]_0^2=2\pi(8-4)$.`,
        ],
        answer: r`$8\pi$`,
      },
    ],
    [
      {
        statement: r`Ache o centro de massa do cubo $[0,1]^3$ com densidade $\rho=x+y+z$.`,
        hint: r`Por simetria, $\bar x=\bar y=\bar z$. Calcule $\iiint x(x+y+z)\,dV$.`,
        steps: [
          r`$\iiint x(x+y+z)\,dV=\frac13+\frac14+\frac14=\frac56$.`,
          r`$\bar x=\dfrac{5/6}{3/2}=\dfrac59$, e o mesmo para $\bar y$ e $\bar z$.`,
        ],
        answer: r`$\left(\frac59,\frac59,\frac59\right)$`,
        pitfalls: [r`Achar que o centro é $(\frac12,\frac12,\frac12)$: a densidade é maior perto de $(1,1,1)$ e puxa o centro para lá.`],
      },
      {
        statement: r`Calcule o volume da bola de raio $a$ em coordenadas esféricas.`,
        hint: r`$dV=\varrho^2\sin\varphi\,d\varrho\,d\varphi\,d\theta$.`,
        steps: [
          r`$\displaystyle\int_0^{2\pi}d\theta\cdot\int_0^{\pi}\sin\varphi\,d\varphi\cdot\int_0^a\varrho^2\,d\varrho=2\pi\cdot2\cdot\frac{a^3}3$.`,
        ],
        answer: r`$\dfrac{4\pi a^3}3$`,
      },
      {
        statement: r`Ache a massa do cilindro $x^2+y^2\le1$, $0\le z\le2$, com densidade $\rho=z$.`,
        hint: r`Cilíndricas.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\int_0^1\!\int_0^2 z\,r\,dz\,dr\,d\theta=2\pi\cdot\frac12\cdot2$.`],
        answer: r`$2\pi$`,
      },
    ],
    [
      {
        statement: r`Ache o centroide (densidade constante) da semiesfera sólida $x^2+y^2+z^2\le a^2$, $z\ge0$.`,
        hint: r`Por simetria $\bar x=\bar y=0$. Use $\iiint z\,dV=\frac{\pi a^4}4$ (exemplo da aula).`,
        steps: [
          r`$V=\frac12\cdot\frac{4\pi a^3}3=\frac{2\pi a^3}3$.`,
          r`$\bar z=\dfrac{\pi a^4/4}{2\pi a^3/3}=\dfrac{3a}8$.`,
        ],
        answer: r`$\left(0,0,\frac{3a}8\right)$`,
      },
      {
        statement: r`Calcule o momento de inércia em relação ao eixo $z$ de um cilindro sólido de raio $R$, altura $h$ e densidade $1$. Escreva o resultado em função da massa $M$.`,
        hint: r`$x^2+y^2=r^2$ em cilíndricas.`,
        steps: [
          r`$\displaystyle I_z=\int_0^{2\pi}\!\int_0^R\!\int_0^h r^2\cdot r\,dz\,dr\,d\theta=2\pi\cdot\frac{R^4}4\cdot h=\frac{\pi hR^4}2$.`,
          r`Como $M=\pi R^2h$, $I_z=\dfrac{MR^2}2$.`,
        ],
        answer: r`$I_z=\dfrac{\pi hR^4}2=\dfrac{MR^2}2$`,
      },
      {
        statement: r`Ache o volume do sólido dentro da esfera $x^2+y^2+z^2\le4$ e acima do cone $z=\sqrt{x^2+y^2}$.`,
        hint: r`Em esféricas, o cone é $\varphi=\frac\pi4$.`,
        steps: [
          r`$\displaystyle V=\int_0^{2\pi}\!\int_0^{\pi/4}\!\int_0^2\varrho^2\sin\varphi\,d\varrho\,d\varphi\,d\theta=2\pi\left(1-\frac{\sqrt2}2\right)\frac83$.`,
        ],
        answer: r`$\dfrac{16\pi}3\left(1-\dfrac{\sqrt2}2\right)=\dfrac{8\pi}{3}\left(2-\sqrt2\right)$`,
      },
    ],
  ],
  moreTopics: ["Integrais triplas", "Centro de massa", "Coordenadas esféricas"],
};
