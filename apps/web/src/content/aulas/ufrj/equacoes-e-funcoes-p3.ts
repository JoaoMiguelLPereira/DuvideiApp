import type { Lesson } from "../types";

const r = String.raw;

export const equacoesP3: Lesson = {
  slug: "equacoes",
  title: "Equações",
  summary: "Equações trigonométricas, exponenciais e logarítmicas.",
  goals: [
    "Resolver equações trigonométricas num intervalo e em geral",
    "Resolver equações exponenciais e logarítmicas",
    "Reconhecer equações que viram 2º grau com uma troca de variável",
  ],
  sections: [
    {
      id: "trigonometricas",
      title: "Equações trigonométricas",
      blocks: [
        {
          type: "text",
          text: r`Diferente de uma equação comum do 1º ou 2º grau, que costuma ter apenas uma ou duas respostas, funções trigonométricas se repetem a cada volta completa ($2\pi$). Por isso, uma equação como $\sen x = \frac{1}{2}$ tem infinitas soluções na reta real — e na prova você precisa saber tanto listar as que caem em um intervalo (como $[0, 2\pi]$) quanto escrever a solução geral.`,
        },
        {
          type: "intuition",
          title: "Pense no círculo trigonométrico",
          text: r`Imagine o círculo de raio $1$. O **cosseno** é a coordenada horizontal, o **seno** é a altura vertical e a **tangente** é a inclinação da reta que passa pela origem. Quando você resolve $\sen x = \frac{1}{2}$, está perguntando: *"em quais pontos do círculo a altura vale $\frac{1}{2}$?"* Uma reta horizontal corta o círculo em **dois** pontos simétricos (1º e 2º quadrantes). Depois de achar esses dois ângulos na primeira volta, somar qualquer número inteiro $k$ de voltas ($+2k\pi$) cai exatamente nos mesmos dois pontos.`,
        },
        {
          type: "formula",
          title: "Soluções gerais (com $k \in \mathbb{Z}$)",
          text: r`$$\sen x=\sen a\iff x=a+2k\pi\ \text{ou}\ x=\pi-a+2k\pi$$ $$\cos x=\cos a\iff x=\pm a+2k\pi\qquad \tg x=\tg a\iff x=a+k\pi$$ Aqui, $a$ é um ângulo conhecido que resolve a equação na primeira volta e $k$ é qualquer inteiro (positivo, negativo ou zero). Note que na tangente somamos **$k\pi$** (meia-volta), pois pontos opostos do círculo têm a mesma inclinação.`,
        },
        {
          type: "recipe",
          title: "Roteiro para resolver qualquer equação trigonométrica",
          steps: [
            r`**Deixe tudo na mesma função:** se $\sen x$ e $\cos x$ aparecerem juntos, use uma identidade (como $\sen^2 x = 1 - \cos^2 x$ ou $\sen 2x = 2\sen x\cos x$) ou fatore colocando um termo em evidência.`,
            r`**Isole ou troque a variável:** isole $\sen x$, $\cos x$ ou $\tg x$. Se houver termo ao quadrado junto com termo de 1º grau, chame $u = \cos x$ (ou $\sen x$) e resolva o 2º grau primeiro.`,
            r`**Ache o ângulo de referência $\alpha$ no 1º quadrante:** ignore o sinal por um segundo e use a tabela de ângulos notáveis ($\frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}$) para descobrir a referência $\alpha$.`,
            r`**Posicione nos quadrantes certos e ajuste ao pedido:** coloque $\alpha$ nos quadrantes onde o sinal bate ($\sen > 0$ em I e II; $\cos > 0$ em I e IV; $\tg > 0$ em I e III) e verifique se o enunciado quer um intervalo fechado/aberto ou a solução geral.`,
          ],
        },
        {
          type: "warning",
          text: r`**Nunca divida os dois lados por $\sen x$ ou $\cos x$** para simplificar a equação (por exemplo, em $\sen 2x = \cos x$, passar $\cos x$ dividindo). Ao fazer isso, você joga fora as soluções onde aquele fator vale zero ($\cos x = 0$). Passe tudo para um lado e **coloque em evidência**. Atenção também às pontas do intervalo: $[0, 2\pi]$ inclui $2\pi$, mas $[0, 2\pi)$ exclui.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Equação com quadrado e quatro quadrantes",
          open: true,
          statement: r`Resolva $2\cos^2 x - 1 = 0$ em $[0, 2\pi]$.`,
          understand: r`Como só aparece $\cos x$, o caminho direto é isolar $\cos^2 x$ e tirar a raiz quadrada — lembrando dos dois sinais ($\pm$).`,
          steps: [
            r`**Isole $\cos^2 x$:** passe o $1$ e divida por $2$: $$2\cos^2 x = 1 \implies \cos^2 x = \frac{1}{2}.$$`,
            r`**Tire a raiz quadrada com $\pm$:** $$\cos x = \pm\frac{1}{\sqrt{2}} = \pm\frac{\sqrt{2}}{2}.$$`,
            r`**Ache a referência no 1º quadrante:** como $\cos\left(\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2}}{2}$, o ângulo de referência é $\alpha = \dfrac{\pi}{4}$.`,
            r`**Encontre as soluções em $[0, 2\pi]$:** valem tanto o sinal $+$ (1º e 4º quadrantes) quanto o sinal $-$ (2º e 3º quadrantes), então temos um ângulo em cada quadrante: $\dfrac{\pi}{4}$, $\;\pi - \dfrac{\pi}{4} = \dfrac{3\pi}{4}$, $\;\pi + \dfrac{\pi}{4} = \dfrac{5\pi}{4}\;$ e $\;2\pi - \dfrac{\pi}{4} = \dfrac{7\pi}{4}$.`,
          ],
          answer: r`$\dfrac{\pi}{4}$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$ e $\dfrac{7\pi}{4}$`,
          pitfalls: [
            r`Esquecer o $\pm$ ao tirar a raiz de $\cos^2 x = \frac{1}{2}$ e entregar só duas respostas em vez de quatro.`,
          ],
          takeaway: r`Toda vez que isolar $f^2 = c$ ($c>0$), abra nos dois casos $f = +\sqrt{c}$ e $f = -\sqrt{c}$ antes de olhar o círculo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Trocando para a mesma função e caindo no 2º grau",
          open: true,
          statement: r`Resolva $2\sen^2 x + 3\cos x - 3 = 0$ no intervalo $[0, 2\pi)$.`,
          understand: r`Temos $\sen^2 x$ e $\cos x$ misturados. Usando a identidade fundamental $\sen^2 x = 1 - \cos^2 x$, transformamos tudo em $\cos x$ para resolver uma equação do 2º grau.`,
          steps: [
            r`**Substitua $\sen^2 x = 1 - \cos^2 x$:** $$2(1 - \cos^2 x) + 3\cos x - 3 = 0 \implies -2\cos^2 x + 3\cos x - 1 = 0.$$`,
            r`**Multiplique por $-1$ e chame $u = \cos x$:** $$2u^2 - 3u + 1 = 0 \implies (2u - 1)(u - 1) = 0,$$ o que dá $u = \dfrac{1}{2}$ ou $u = 1$ (ambos dentro de $[-1, 1]$).`,
            r`**Volte para $x$ em $[0, 2\pi)$:** para $\cos x = 1$, obtemos $x = 0$ ($2\pi$ fica de fora pelo parêntese aberto). Para $\cos x = \dfrac{1}{2}$ (1º e 4º quadrantes, referência $\dfrac{\pi}{3}$), obtemos $x = \dfrac{\pi}{3}$ e $x = 2\pi - \dfrac{\pi}{3} = \dfrac{5\pi}{3}$.`,
          ],
          answer: r`$x = 0$, $\dfrac{\pi}{3}$ ou $\dfrac{5\pi}{3}$`,
          pitfalls: [
            r`Incluir $x = 2\pi$ quando o intervalo é $[0, 2\pi)$, ou esquecer de descartar uma raiz $u$ se ela der maior que $1$ ou menor que $-1$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Por que a solução geral de $\tg x = 1$ soma $+k\pi$, e não $+2k\pi$ como no seno e no cosseno?`,
          options: [
            {
              label: r`Porque a tangente se repete a cada meia-volta ($\pi$), em pontos opostos do círculo`,
              correct: true,
              feedback: r`Isso mesmo! Como $\tg(x + \pi) = \tg x$, o ângulo do 1º quadrante ($\frac{\pi}{4}$) e o do 3º ($\frac{5\pi}{4}$) diferem exatamente de $\pi$, então $x = \frac{\pi}{4} + k\pi$ já cobre todos os casos.`,
            },
            {
              label: r`Porque o período da tangente é $2\pi$, mas só queremos metade das respostas`,
              feedback: r`Na verdade não descartamos nada: o período da tangente é mesmo $\pi$, pois inclinações opostas no círculo formam a mesma reta.`,
            },
            {
              label: r`Porque toda função trigonométrica com quociente tem período $\frac{\pi}{2}$`,
              feedback: r`Cuidado: em $\frac{\pi}{2}$ a tangente muda de sinal (de $+$ para $-$). Ela só volta ao mesmo valor após $\pi$.`,
            },
          ],
        },
      ],
    },
    {
      id: "exp-log",
      title: "Equações exponenciais e logarítmicas",
      blocks: [
        {
          type: "text",
          text: r`Quando a incógnita $x$ aparece presa no expoente ($a^x$) ou dentro de um logaritmo ($\log_b(\dots)$), você não resolve isolando $x$ por soma e divisão comuns: é preciso usar o fato de que **exponencial e logaritmo são operações inversas**, escolhendo a ferramenta certa conforme a cara da equação.`,
        },
        {
          type: "intuition",
          title: "Por que logaritmos exigem conferência no fim?",
          text: r`Em $a^x$ (com $a > 0$ e $a \ne 1$), qualquer $x$ real pode entrar no expoente. Já no logaritmo $\log_b(M)$, **só entram números estritamente positivos ($M > 0$)**. Quando você junta $\log A + \log B$ em $\log(AB)$, dois números negativos viram um produto positivo ($AB > 0$) e criam "raízes falsas" que não existiam na equação original. Conferir o domínio no final é o filtro que limpa essas intrusas.`,
        },
        {
          type: "recipe",
          title: "Qual estratégia usar em cada tipo de equação",
          steps: [
            r`**Mesma base ($a^{f(x)} = a^{g(x)}$):** reduza os dois lados à mesma base e iguale os expoentes: $f(x) = g(x)$.`,
            r`**Bases diferentes que não combinam ($3^x = 2^{x+1}$):** aplique $\ln$ (ou $\log$) dos dois lados e use $\ln(a^u) = u\ln a$ para derrubar o $x$ do expoente.`,
            r`**Soma ou diferença de potências parecidas:** se forem múltiplos do mesmo termo (como $2^x + 2^{x+1} = 24$), reescreva $2^{x+1} = 2\cdot 2^x$ e coloque $2^x$ em evidência. Se aparecerem $a^{2x}$ e $a^x$ juntos, faça $u = a^x$ (com $u > 0$) para cair no 2º grau.`,
            r`**Logaritmos:** anote as condições de domínio ($>0$), junte os logs da mesma base pelas propriedades, converta para potência ($\log_b M = k \iff M = b^k$) ou iguale argumentos, e **teste as raízes no domínio original**.`,
          ],
        },
        {
          type: "compare",
          title: "Propriedades que funcionam vs. Armadilhas algébricas",
          left: {
            label: "Pode usar sem medo",
            tone: "good",
            items: [
              r`$\log_b(AB) = \log_b A + \log_b B$ (para $A > 0, B > 0$).`,
              r`$\log_b(A^k) = k\log_b A$ (derruba expoente do argumento).`,
              r`$a^{x+1} = a\cdot a^x$ e $a^{2x} = (a^x)^2$.`,
              r`$\log_b M = \log_b N \implies M = N$ (desde que $M, N > 0$).`,
            ],
          },
          right: {
            label: "Proibido (erro clássico)",
            tone: "bad",
            items: [
              r`$\log(A + B) \ne \log A + \log B$ — soma dentro do log nunca separa!`,
              r`$(\log_2 x)^2 \ne 2\log_2 x$ — só cai expoente de $x$, não do log inteiro!`,
              r`Aceitar raiz que zera ou deixa negativo algum logaritmo da equação original.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Logaritmos e o filtro do domínio",
          open: true,
          statement: r`Resolva $\log x + \log(x - 3) = 1$ (lembrando que $\log$ sem base escrita significa base $10$).`,
          understand: r`Vamos primeiro anotar onde os logaritmos existem, depois juntar a soma em um único logaritmo usando a propriedade do produto e, por fim, testar as raízes na condição de existência.`,
          steps: [
            r`**Restrição de domínio:** precisamos de $x > 0$ e $x - 3 > 0$, ou seja, **$x > 3$**.`,
            r`**Junte os logaritmos:** usando $\log A + \log B = \log(AB)$, temos $$\log[x(x - 3)] = 1.$$`,
            r`**Converta para potência de $10$:** como $\log_{10} M = 1 \iff M = 10^1$, fica $$x(x - 3) = 10 \implies x^2 - 3x - 10 = 0.$$`,
            r`**Resolva o 2º grau:** fatorando $(x - 5)(x + 2) = 0$, achamos $x = 5$ ou $x = -2$.`,
            r`**Filtre pelo domínio ($x > 3$):** $x = -2$ não serve (deixaria $\log(-2)$ indefinido). Apenas $x = 5$ passa no teste ($5 > 3$).`,
          ],
          answer: r`$x = 5$`,
          pitfalls: [
            r`Responder "$x = 5$ ou $x = -2$" por esquecer de testar a raiz negativa nos logaritmos do enunciado.`,
          ],
          takeaway: r`Escreva as restrições ($>0$) logo na primeira linha: assim você nunca esquece de filtrar no final.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Troca $u = e^x$ e equação com bases diferentes",
          open: true,
          statement: r`Resolva: (a) $e^{2x} - 3e^x + 2 = 0$ e (b) $3^x = 2^{x+1}$.`,
          understand: r`No item (a) há uma soma envolvendo $e^{2x} = (e^x)^2$ e $e^x$, então fazemos $u = e^x$. No item (b) há apenas uma potência de cada lado com bases $3$ e $2$, então aplicamos $\ln$ nos dois lados.`,
          steps: [
            r`**Item (a) — Faça $u = e^x$ (com $u > 0$):** como $e^{2x} = (e^x)^2 = u^2$, a equação vira $$u^2 - 3u + 2 = 0 \implies (u - 1)(u - 2) = 0.$$`,
            r`**Volte para $x$:** como $u = 1$ e $u = 2$ são ambos positivos, resolvemos $e^x = 1 \implies x = \ln 1 = 0$ e $e^x = 2 \implies x = \ln 2$.`,
            r`**Item (b) — Aplique $\ln$ nos dois lados:** $$\ln(3^x) = \ln(2^{x+1}) \implies x\ln 3 = (x + 1)\ln 2.$$`,
            r`**Isole $x$ como no 1º grau:** distribua $\ln 2$ e junte os termos com $x$: $$x\ln 3 - x\ln 2 = \ln 2 \implies x(\ln 3 - \ln 2) = \ln 2 \implies x = \frac{\ln 2}{\ln 3 - \ln 2} = \frac{\ln 2}{\ln\left(\frac{3}{2}\right)}.$$`,
          ],
          answer: r`(a) $x = 0$ ou $x = \ln 2$; (b) $x = \dfrac{\ln 2}{\ln(3/2)}$`,
          takeaway: r`Se tiver soma de termos com $a^{2x}$ e $a^x$, substitua $u = a^x$. Se tiver uma única potência de cada lado em bases diferentes, use $\ln$ para derrubar os expoentes.`,
        },
        {
          type: "checkpoint",
          question: r`Qual substituição transforma a equação $4^x - 5\cdot 2^x + 4 = 0$ em uma equação do 2º grau?`,
          options: [
            {
              label: r`$u = 4^x$, ficando $u - 5u + 4 = 0$`,
              feedback: r`Atenção: $2^x$ não é igual a $4^x$. O caminho é reescrever $4^x = (2^2)^x = (2^x)^2$.`,
            },
            {
              label: r`$u = 2^x$, ficando $u^2 - 5u + 4 = 0$`,
              correct: true,
              feedback: r`Perfeito! Como $4^x = (2^x)^2 = u^2$, a equação vira $u^2 - 5u + 4 = 0$, com raízes $u = 1$ ($x = 0$) e $u = 4$ ($x = 2$).`,
            },
            {
              label: r`Aplicar $\log$ em cada parcela: $\log(4^x) - \log(5\cdot 2^x) + \log 4 = 0$`,
              feedback: r`Não se pode distribuir $\log$ sobre soma ou subtração! $\log(A - B + C)$ não é $\log A - \log B + \log C$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $\sen x=\dfrac{\sqrt3}2$ em $[0,2\pi]$.`,
        hint: r`1º e 2º quadrantes.`,
        steps: [r`$x=\frac\pi3$ ou $x=\pi-\frac\pi3$.`],
        answer: r`$\dfrac\pi3$ e $\dfrac{2\pi}3$`,
      },
      {
        statement: r`Resolva $5^{2x-1}=125$.`,
        hint: r`$125=5^3$.`,
        steps: [r`$2x-1=3$.`],
        answer: r`$x=2$`,
      },
      {
        statement: r`Resolva $\log_3(x+1)=2$.`,
        hint: r`$x+1=3^2$.`,
        steps: [r`$x+1=9$.`],
        answer: r`$x=8$`,
      },
      {
        statement: r`Dê a solução geral de $\cos x=0$.`,
        hint: r`Os pontos do círculo com $\cos=0$ estão no topo e na base.`,
        steps: [r`$x=\frac\pi2$ e $x=\frac{3\pi}2$, que diferem de $\pi$.`],
        answer: r`$x=\dfrac\pi2+k\pi$, com $k$ inteiro`,
      },
    ],
    [
      {
        statement: r`Resolva $2^x+2^{x+1}=24$.`,
        hint: r`$2^{x+1}=2\cdot2^x$.`,
        steps: [r`$3\cdot2^x=24$, logo $2^x=8$.`],
        answer: r`$x=3$`,
      },
      {
        statement: r`Resolva $\tg x=-1$ em $[0,2\pi]$.`,
        hint: r`A tangente é negativa no 2º e no 4º quadrantes.`,
        steps: [r`$\pi-\frac\pi4$ e $2\pi-\frac\pi4$.`],
        answer: r`$\dfrac{3\pi}4$ e $\dfrac{7\pi}4$`,
      },
      {
        statement: r`Resolva $\log_2(3x-2)=\log_2(x+4)$.`,
        hint: r`Iguale os argumentos e confira o domínio.`,
        steps: [r`$3x-2=x+4$ dá $x=3$; os dois argumentos valem $7$.`],
        answer: r`$x=3$`,
      },
    ],
    [
      {
        statement: r`Resolva $e^{2x}-3e^x+2=0$.`,
        hint: r`$u=e^x$.`,
        steps: [r`$u^2-3u+2=0$: $u=1$ ou $u=2$.`],
        answer: r`$x=0$ ou $x=\ln2$`,
      },
      {
        statement: r`Resolva $(\log_2x)^2-3\log_2x+2=0$.`,
        hint: r`$u=\log_2x$.`,
        steps: [r`$u=1$ ou $u=2$.`],
        answer: r`$x=2$ ou $x=4$`,
      },
      {
        statement: r`Resolva $2\sen^2x+3\cos x-3=0$ em $[0,2\pi]$.`,
        hint: r`Troque $\sen^2x=1-\cos^2x$.`,
        steps: [
          r`$2-2\cos^2x+3\cos x-3=0$, isto é, $2\cos^2x-3\cos x+1=0$: $\cos x=1$ ou $\cos x=\frac12$.`,
        ],
        answer: r`$x=0$, $\dfrac\pi3$, $\dfrac{5\pi}3$ ou $2\pi$`,
      },
    ],
    [
      {
        statement: r`Resolva $\sen2x=\cos x$ em $[0,2\pi)$.`,
        hint: r`$\sen 2x=2\sen x\cos x$; coloque $\cos x$ em evidência.`,
        steps: [r`$\cos x(2\sen x-1)=0$: $\cos x=0$ ou $\sen x=\frac12$.`],
        answer: r`$\dfrac\pi6$, $\dfrac\pi2$, $\dfrac{5\pi}6$ e $\dfrac{3\pi}2$`,
      },
      {
        statement: r`Resolva $3^x=2^{x+1}$.`,
        hint: r`Aplique $\ln$ dos dois lados.`,
        steps: [r`$x\ln3=(x+1)\ln2$, logo $x(\ln3-\ln2)=\ln2$.`],
        answer: r`$x=\dfrac{\ln2}{\ln\frac32}\approx1{,}71$`,
      },
      {
        statement: r`Resolva $\sen x+\cos x=1$ em $[0,2\pi)$.`,
        hint: r`$\sen x+\cos x=\sqrt2\sen\left(x+\frac\pi4\right)$.`,
        steps: [
          r`$\sen\left(x+\frac\pi4\right)=\frac{\sqrt2}2$: $x+\frac\pi4=\frac\pi4$ ou $x+\frac\pi4=\frac{3\pi}4$ (somando voltas, nada mais cai no intervalo).`,
        ],
        answer: r`$x=0$ ou $x=\dfrac\pi2$`,
      },
    ],
  ],
  moreTopics: [],
};

export const funcoesP3: Lesson = {
  slug: "funcoes-trigonometricas",
  title: "Funções",
  summary: "Funções trigonométricas: gráficos, período, amplitude e inversas.",
  goals: [
    "Achar período, amplitude, imagem e deslocamento",
    "Ler gráficos de seno, cosseno e tangente",
    "Calcular valores das inversas arcsen, arccos e arctg",
  ],
  sections: [
    {
      id: "graficos",
      title: "Gráficos de seno, cosseno e tangente",
      blocks: [
        {
          type: "text",
          text: r`Funções trigonométricas modelam fenômenos que se repetem em ciclos — como a altura das marés, vibrações mecânicas ou ondas sonoras. Entender como cada constante modifica os gráficos de $\sen x$, $\cos x$ e $\tg x$ permite descrever a altura, a velocidade de repetição e a posição da onda sem precisar montar tabela de pontos toda vez.`,
        },
        {
          type: "intuition",
          title: "O papel de cada letra em f(x) = A sen(Bx + C) + D",
          text: r`Pense numa onda senoidal como uma corda oscilando: **$D$** desloca o "eixo central" para cima ou para baixo; **$|A|$** diz quanto a onda sobe e desce a partir desse eixo (se $A < 0$, ela vira de ponta-cabeça, mas a amplitude continua positiva); **$B$** acelera ou desacelera os ciclos (multiplicar $x$ por $2$ faz a onda girar duas vezes mais rápido, cortando o período pela metade); e **$C$** empurra o gráfico para os lados.`,
        },
        {
          type: "formula",
          title: "Parâmetros de f(x) = A sen(Bx + C) + D e A cos(Bx + C) + D",
          text: r`Para $f(x) = A\sen(Bx + C) + D$ (ou com $\cos$, com $A, B \ne 0$):
- **Amplitude:** $|A|$
- **Linha média:** $y = D$
- **Imagem:** $[D - |A|,\, D + |A|]$ (porque $\sen$ e $\cos$ variam entre $-1$ e $1$)
- **Período:** $P = \dfrac{2\pi}{|B|}$ (para a **tangente** $A\tg(Bx+C)+D$, o período é $P = \dfrac{\pi}{|B|}$ e a imagem é $\mathbb{R}$)
- **Deslocamento horizontal:** $-\dfrac{C}{B}$, visto mais fácil ao fatorar $B$: $Bx + C = B\left(x + \dfrac{C}{B}\right)$`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráficos de seno de x e de 2 vezes seno de 2x: a segunda tem o dobro da altura e metade do período.",
            caption: "2 sen(2x): amplitude dobra (2) e o período cai pela metade (π).",
            x: [-0.5, 6.8],
            y: [-2.4, 2.4],
            curves: [
              { f: Math.sin, label: "y = sen x", color: 1, dashed: true },
              { f: (x) => 2 * Math.sin(2 * x), label: "y = 2 sen(2x)", color: 2 },
            ],
          },
        },
        {
          type: "warning",
          text: r`Duas pegadinhas de prova muito frequentes: primeiro, o deslocamento horizontal de $\sen\left(2x - \frac{\pi}{2}\right)$ **não é** $\frac{\pi}{2}$! É obrigatório colocar o $2$ em evidência: $2\left(x - \frac{\pi}{4}\right)$, logo o gráfico anda $\frac{\pi}{4}$ para a direita. Segundo, para a tangente, o período usa $\pi$ no numerador ($\frac{\pi}{|B|}$), não $2\pi$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Lendo parâmetros e descobrindo o máximo",
          open: true,
          statement: r`Para $f(x) = 5 - 3\sen\left(2x - \dfrac{\pi}{2}\right)$, determine amplitude, período, deslocamento horizontal, imagem e um valor de $x \in [0, 2\pi)$ onde $f(x)$ é máximo.`,
          understand: r`Antes de ler qualquer parâmetro, reescrevemos a função na ordem padrão $A\sen\big(B(x - x_0)\big) + D$, fatorando $B$ dentro dos parênteses.`,
          steps: [
            r`**Reorganize e fatore $B = 2$:** $$f(x) = -3\sen\left(2\left(x - \frac{\pi}{4}\right)\right) + 5.$$ Assim identificamos $A = -3$, $B = 2$, $x_0 = \frac{\pi}{4}$ e $D = 5$.`,
            r`**Amplitude e imagem:** a amplitude vale $|A| = |-3| = 3$. Como $\sen(\dots)$ varia de $-1$ a $1$, $f(x)$ varia de $5 - 3 = 2$ até $5 + 3 = 8$. Logo, $\operatorname{Im}(f) = [2, 8]$.`,
            r`**Período e deslocamento:** $P = \dfrac{2\pi}{|2|} = \pi$. Por causa de $x - \dfrac{\pi}{4}$, a onda é deslocada $\dfrac{\pi}{4}$ para a **direita**.`,
            r`**Onde ocorre o máximo $8$:** como existe um sinal negativo em $-3\sen(\dots)$, o valor máximo acontece quando $\sen\left(2x - \dfrac{\pi}{2}\right) = -1$. Isso vale, por exemplo, quando $2x - \dfrac{\pi}{2} = -\dfrac{\pi}{2} \implies x = 0$ (ou quando $2x - \dfrac{\pi}{2} = \dfrac{3\pi}{2} \implies x = \pi$).`,
          ],
          answer: r`Amplitude $3$, período $\pi$, deslocamento $\dfrac{\pi}{4}$ para a direita, imagem $[2, 8]$, e máximo $8$ em $x = 0$ (e também em $x = \pi$)`,
          pitfalls: [
            r`Achar que o máximo acontece quando $\sen(\dots) = +1$: como $A = -3 < 0$, quando o seno vale $+1$ a função atinge o **mínimo** ($5 - 3 = 2$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual é o período e o deslocamento horizontal de $g(x) = 4\cos(3x + \pi) - 1$?`,
          options: [
            {
              label: r`Período $\dfrac{2\pi}{3}$ e deslocamento $\pi$ para a esquerda`,
              feedback: r`O período $\frac{2\pi}{3}$ está certo, mas faltou fatorar o $3$ antes de ler o deslocamento: $3x + \pi = 3\left(x + \frac{\pi}{3}\right)$.`,
            },
            {
              label: r`Período $\dfrac{2\pi}{3}$ e deslocamento $\dfrac{\pi}{3}$ para a esquerda`,
              correct: true,
              feedback: r`Exato! Fatorando $3x + \pi = 3\left(x + \frac{\pi}{3}\right)$, vemos $B = 3 \implies P = \frac{2\pi}{3}$ e o sinal $+$ indica deslocamento de $\frac{\pi}{3}$ para a esquerda.`,
            },
            {
              label: r`Período $\dfrac{\pi}{3}$ e deslocamento $\dfrac{\pi}{3}$ para a direita`,
              feedback: r`Atenção em duas coisas: o cosseno tem período $\frac{2\pi}{|B|}$ (só a tangente usa $\pi$), e $x + \frac{\pi}{3}$ puxa o gráfico para a esquerda, não para a direita.`,
            },
          ],
        },
      ],
    },
    {
      id: "inversas",
      title: "Funções trigonométricas inversas",
      blocks: [
        {
          type: "text",
          text: r`Para uma função ter inversa, cada saída $y$ pode vir de **apenas uma** entrada $x$. O problema é que $\sen x$, $\cos x$ e $\tg x$ repetem valores infinitas vezes (há infinitos ângulos com $\sen x = \frac{1}{2}$). Para definir $\operatorname{arcsen}$, $\arccos$ e $\operatorname{arctg}$ sem ambiguidade, restringimos cada função a um único trecho oficial onde ela passa por todos os seus valores uma única vez.`,
        },
        {
          type: "intuition",
          title: "Qual metade do círculo cada inversa escolhe?",
          text: r`Leia $\operatorname{arcsen}(y)$ como: *"qual é o único ângulo oficial cujo seno vale $y$?"* No círculo trigonométrico:
- **$\operatorname{arcsen}$ e $\operatorname{arctg}$** escolhem a **metade direita** do círculo, de $-\frac{\pi}{2}$ a $+\frac{\pi}{2}$ (4º e 1º quadrantes), onde o seno sobe de $-1$ a $+1$ sem repetir.
- **$\arccos$** não pode usar a metade direita (lá o cosseno é sempre positivo!), então escolhe a **metade de cima** do círculo, de $0$ a $\pi$ (1º e 2º quadrantes), onde o cosseno desce de $+1$ a $-1$.`,
        },
        {
          type: "formula",
          title: "Domínios e imagens oficiais das inversas",
          text: r`$$\operatorname{arcsen}x\in\left[-\tfrac\pi2,\tfrac\pi2\right]\ (x\in[-1,1])\qquad \arccos x\in[0,\pi]\ (x\in[-1,1])\qquad \operatorname{arctg}x\in\left(-\tfrac\pi2,\tfrac\pi2\right)\ (x\in\mathbb R)$$`,
        },
        {
          type: "compare",
          title: "Quando pode cancelar direto vs. Quando é armadilha",
          left: {
            label: "Cancela sempre (no domínio)",
            tone: "good",
            items: [
              r`$\sen(\operatorname{arcsen} x) = x$ para todo $x \in [-1, 1]$.`,
              r`$\cos(\arccos x) = x$ para todo $x \in [-1, 1]$.`,
              r`$\tg(\operatorname{arctg} x) = x$ para todo $x \in \mathbb{R}$.`,
            ],
          },
          right: {
            label: "Cuidado! Nem sempre dá x",
            tone: "bad",
            items: [
              r`$\operatorname{arcsen}(\sen x) \ne x$ se $x$ estiver **fora** de $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.`,
              r`Ex.: $\operatorname{arcsen}\left(\sen\frac{5\pi}{6}\right) = \operatorname{arcsen}\left(\frac{1}{2}\right) = \frac{\pi}{6}$ (e não $\frac{5\pi}{6}$!).`,
              r`Ex.: $\arccos\left(\cos\left(-\frac{\pi}{3}\right)\right) = \frac{\pi}{3}$ (pois $-\frac{\pi}{3} \notin [0, \pi]$).`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como calcular expressões como cos(arcsen x) ou tg(arccos x)",
          steps: [
            r`**Batize o ângulo de $\theta$:** escreva $\theta = \operatorname{arcsen} x$ (ou a inversa de dentro). Isso já te dá uma razão trigonométrica de $\theta$ **e** o intervalo oficial onde $\theta$ mora.`,
            r`**Use a relação fundamental $\sen^2\theta + \cos^2\theta = 1$** (ou monte um triângulo retângulo auxiliar) para descobrir a outra razão trigonométrica.`,
            r`**Garanta o sinal pelo intervalo oficial:** em $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\cos\theta \ge 0$ sempre; em $[0, \pi]$, $\sen\theta \ge 0$ sempre.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Composta sem precisar descobrir o ângulo",
          open: true,
          statement: r`Calcule $\cos\left(\operatorname{arcsen}\dfrac{3}{5}\right)$ e $\sen\left(\arccos\left(-\dfrac{1}{3}\right)\right)$.`,
          understand: r`Não sabemos esses ângulos em radianos de cabeça — e não precisamos! Chamando a inversa de $\theta$, usamos $\sen^2\theta + \cos^2\theta = 1$ e escolhemos o sinal usando a imagem oficial da inversa.`,
          steps: [
            r`**Para $\cos\left(\operatorname{arcsen}\dfrac{3}{5}\right)$:** seja $\theta = \operatorname{arcsen}\dfrac{3}{5}$. Então $\sen\theta = \dfrac{3}{5}$ e $\theta \in \left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$.`,
            r`**Ache $\cos\theta$:** $$\cos^2\theta = 1 - \left(\frac{3}{5}\right)^2 = 1 - \frac{9}{25} = \frac{16}{25}.$$ Como $\theta \in \left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ (1º ou 4º quadrante), $\cos\theta \ge 0$, logo $\cos\theta = \dfrac{4}{5}$.`,
            r`**Para $\sen\left(\arccos\left(-\dfrac{1}{3}\right)\right)$:** seja $\phi = \arccos\left(-\dfrac{1}{3}\right)$. Então $\cos\phi = -\dfrac{1}{3}$ e $\phi \in [0, \pi]$.`,
            r`**Ache $\sen\phi$:** $$\sen^2\phi = 1 - \left(-\frac{1}{3}\right)^2 = 1 - \frac{1}{9} = \frac{8}{9}.$$ Como $\phi \in [0, \pi]$ (1º ou 2º quadrante), $\sen\phi \ge 0$, logo $\sen\phi = \dfrac{\sqrt{8}}{3} = \dfrac{2\sqrt{2}}{3}$.`,
          ],
          answer: r`$\dfrac{4}{5}$ e $\dfrac{2\sqrt{2}}{3}$`,
          takeaway: r`Tanto $\cos(\operatorname{arcsen} x)$ quanto $\sen(\arccos x)$ são **sempre positivos** (ou zero), exatamente por causa dos intervalos escolhidos na definição.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Armadilha do cancelamento fora do ramo",
          open: true,
          statement: r`Calcule $\operatorname{arcsen}\left(\sen\dfrac{5\pi}{6}\right)$ e $\arccos\left(-\dfrac{1}{2}\right)$.`,
          understand: r`Na primeira expressão, $\frac{5\pi}{6}$ está fora de $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, então não podemos cancelar direto: calculamos de dentro para fora. Na segunda, procuramos no intervalo $[0, \pi]$ o ângulo com cosseno $-\frac{1}{2}$.`,
          steps: [
            r`**Calcule o seno de dentro:** no 2º quadrante, $\sen\dfrac{5\pi}{6} = \sen\left(\pi - \dfrac{\pi}{6}\right) = \dfrac{1}{2}$.`,
            r`**Traga para o intervalo oficial $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$:** o único ângulo nesse intervalo com seno $\dfrac{1}{2}$ é $\dfrac{\pi}{6}$.`,
            r`**Calcule $\arccos\left(-\dfrac{1}{2}\right)$:** queremos $\theta \in [0, \pi]$ com $\cos\theta = -\dfrac{1}{2}$. Como $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, no 2º quadrante temos $\theta = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$.`,
          ],
          answer: r`$\dfrac{\pi}{6}$ e $\dfrac{2\pi}{3}$`,
          pitfalls: [
            r`Responder $\frac{5\pi}{6}$ na primeira por cancelar $\operatorname{arcsen}$ com $\sen$ no automático.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Quanto vale $\operatorname{arctg}\left(\tg\dfrac{3\pi}{4}\right)$?`,
          options: [
            {
              label: r`$\dfrac{3\pi}{4}$, porque $\operatorname{arctg}$ desfaz $\tg$`,
              feedback: r`Atenção: a imagem de $\operatorname{arctg}$ é $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, e $\frac{3\pi}{4}$ está no 2º quadrante, fora desse intervalo.`,
            },
            {
              label: r`$-\dfrac{\pi}{4}$, porque $\tg\dfrac{3\pi}{4} = -1$ e $-\dfrac{\pi}{4} \in \left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$`,
              correct: true,
              feedback: r`Perfeito! Calculando de dentro para fora, $\tg\frac{3\pi}{4} = -1$, e o único ângulo no intervalo oficial $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ com tangente $-1$ é $-\frac{\pi}{4}$.`,
            },
            {
              label: r`$\dfrac{\pi}{4}$, usando a referência do 1º quadrante`,
              feedback: r`Quase: $\tg\frac{\pi}{4} = +1$, mas no 2º quadrante a tangente é negativa ($\tg\frac{3\pi}{4} = -1$), então o resultado correto é $-\frac{\pi}{4}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual é o período de $f(x)=\sen(3x)$?`,
        hint: r`$\frac{2\pi}{B}$.`,
        steps: [r`$B=3$.`],
        answer: r`$\dfrac{2\pi}3$`,
      },
      {
        statement: r`Qual é a imagem de $f(x)=2\cos x+1$?`,
        hint: r`$\cos x$ vai de $-1$ a $1$.`,
        steps: [r`$2\cdot(-1)+1$ até $2\cdot1+1$.`],
        answer: r`$[-1,3]$`,
      },
      {
        statement: r`Calcule $\operatorname{arcsen}\dfrac12$.`,
        hint: r`Ângulo entre $-\frac\pi2$ e $\frac\pi2$ com seno $\frac12$.`,
        steps: [r`$\sen\frac\pi6=\frac12$.`],
        answer: r`$\dfrac\pi6$`,
      },
      {
        statement: r`Qual é o período de $f(x)=\tg(2x)$?`,
        hint: r`Para a tangente, $\frac{\pi}{B}$.`,
        steps: [r`$\frac\pi2$.`],
        answer: r`$\dfrac\pi2$`,
      },
    ],
    [
      {
        statement: r`Para $f(x)=3\sen\left(2x-\dfrac\pi2\right)$, dê amplitude, período e deslocamento horizontal.`,
        hint: r`$2x-\frac\pi2=2\left(x-\frac\pi4\right)$.`,
        steps: [r`$A=3$, $B=2$ e o gráfico de $3\sen 2x$ vai $\frac\pi4$ para a direita.`],
        answer: r`Amplitude $3$, período $\pi$, deslocamento $\dfrac\pi4$ para a direita`,
      },
      {
        statement: r`Calcule $\arccos\left(-\dfrac12\right)$.`,
        hint: r`A resposta fica em $[0,\pi]$.`,
        steps: [r`$\cos\frac{2\pi}3=-\frac12$.`],
        answer: r`$\dfrac{2\pi}3$`,
      },
      {
        statement: r`Qual é o valor máximo de $f(x)=5-2\sen x$, e onde acontece em $[0,2\pi]$?`,
        hint: r`O máximo vem quando $\sen x$ é mínimo.`,
        steps: [r`$\sen x=-1$ em $x=\frac{3\pi}2$: $5+2$.`],
        answer: r`Máximo $7$, em $x=\dfrac{3\pi}2$`,
      },
    ],
    [
      {
        statement: r`Qual é o domínio de $f(x)=\sqrt{\sen x}$ em $[0,2\pi]$?`,
        hint: r`É preciso $\sen x\ge0$.`,
        steps: [r`O seno não é negativo de $0$ a $\pi$, e de novo em $2\pi$.`],
        answer: r`$[0,\pi]\cup\{2\pi\}$`,
      },
      {
        statement: r`Calcule $\tg\left(\arccos\dfrac13\right)$.`,
        hint: r`Com $\cos\theta=\frac13$ no 1º quadrante, ache $\sen\theta$.`,
        steps: [r`$\sen\theta=\sqrt{1-\frac19}=\frac{2\sqrt2}3$, e $\tg\theta=\dfrac{2\sqrt2/3}{1/3}$.`],
        answer: r`$2\sqrt2$`,
      },
      {
        statement: r`Qual é a imagem de $f(x)=\sen x+\cos x$?`,
        hint: r`$\sen x+\cos x=\sqrt2\sen\left(x+\frac\pi4\right)$.`,
        steps: [r`A amplitude é $\sqrt2$.`],
        answer: r`$\left[-\sqrt2,\sqrt2\right]$`,
      },
    ],
    [
      {
        statement: r`A altura da maré num porto é $h(t)=2+1{,}5\cos\left(\dfrac{\pi t}6\right)$ metros, com $t$ em horas. Qual é o período, a maré alta, a baixa, e a primeira vez que $h=2{,}75$ m?`,
        hint: r`Período $\frac{2\pi}{\pi/6}$.`,
        steps: [
          r`Período $12$ h. Alta: $3{,}5$ m em $t=0$; baixa: $0{,}5$ m em $t=6$.`,
          r`$1{,}5\cos\left(\frac{\pi t}6\right)=0{,}75$ dá $\cos\left(\frac{\pi t}6\right)=\frac12$, e o primeiro $t$ é com $\frac{\pi t}6=\frac\pi3$.`,
        ],
        answer: r`Período $12$ h; máxima $3{,}5$ m e mínima $0{,}5$ m; $h=2{,}75$ m pela primeira vez em $t=2$ h`,
      },
      {
        statement: r`Calcule $\operatorname{arcsen}\left(\sen\dfrac{5\pi}6\right)$.`,
        hint: r`A resposta precisa estar em $\left[-\frac\pi2,\frac\pi2\right]$.`,
        steps: [r`$\sen\frac{5\pi}6=\frac12$, e o ângulo do intervalo com esse seno é $\frac\pi6$.`],
        answer: r`$\dfrac\pi6$ (e não $\dfrac{5\pi}6$)`,
      },
      {
        statement: r`Mostre que $\operatorname{arctg}\dfrac12+\operatorname{arctg}\dfrac13=\dfrac\pi4$.`,
        hint: r`Calcule a tangente da soma.`,
        steps: [
          r`$\tg(a+b)=\dfrac{\frac12+\frac13}{1-\frac16}=\dfrac{5/6}{5/6}=1$.`,
          r`Como $a$ e $b$ estão entre $0$ e $\frac\pi4$, a soma está entre $0$ e $\frac\pi2$, onde a tangente só vale $1$ em $\frac\pi4$.`,
        ],
        answer: r`A soma vale $\dfrac\pi4$`,
      },
    ],
  ],
  moreTopics: [],
};
