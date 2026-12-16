import type { Lesson } from "../types";

const r = String.raw;

export const expLogTrig: Lesson = {
  slug: "exponencial-log-trigonometria",
  title: "Exponencial, logaritmo e trigonometria",
  summary: "As funções que aparecem em todo o Cálculo, e as equações com elas.",
  goals: [
    "Resolver equações exponenciais e logarítmicas",
    "Usar as propriedades do logaritmo",
    "Usar o círculo trigonométrico e os valores notáveis",
    "Resolver equações trigonométricas simples",
  ],
  sections: [
    {
      id: "visao-geral",
      title: "Por que essas três funções mandam no Cálculo?",
      blocks: [
        {
          type: "text",
          text: r`Quase todo problema de Cálculo envolve pelo menos uma destas três famílias de funções: **exponenciais**, **logaritmos** e **trigonométricas**. Dominá-las antes de começar limites e derivadas evita que você trave na álgebra quando o exercício já é de Cálculo.`,
        },
        {
          type: "intuition",
          title: "O papel de cada uma no mundo real",
          text: r`Pense assim: a **exponencial** modela tudo que cresce ou decai em porcentagem fixa (juros compostos, população, meia-vida radioativa). O **logaritmo** é a operação inversa que "desce" o expoente quando queremos descobrir o tempo $t$. Já **seno e cosseno** modelam tudo que oscila e se repete em ciclos (ondas, molas, corrente alternada, movimentos circulares).`,
        },
        {
          type: "list",
          items: [
            r`**Exponencial ($a^x$):** a variável está no expoente; nunca zera e cresce/decai muito rápido.`,
            r`**Logaritmo ($\log_a b$):** pergunta qual expoente gera $b$; transforma produtos em somas e potências em multiplicações.`,
            r`**Trigonometria ($\sen x, \cos x$):** coordenadas no círculo de raio $1$; conecta ângulos, triângulos e ondas periódicas.`,
          ],
        },
      ],
    },
    {
      id: "exponencial",
      title: "Função exponencial e equações",
      blocks: [
        {
          type: "text",
          text: r`Na função potência $x^2$, a base varia e o expoente é fixo. Na **função exponencial** $f(x)=a^x$, acontece o contrário: a base $a$ é fixa (com $a>0$ e $a\ne 1$) e a variável $x$ está no **expoente**. Exigimos $a>0$ para evitar raízes de números negativos (como $(-2)^{1/2}$), e $a\ne 1$ porque $1^x=1$ seria apenas uma função constante.`,
        },
        {
          type: "intuition",
          title: "Cresce ou decresce? E por que nunca encosta no zero?",
          text: r`Quando **$a>1$** (como $2^x$), multiplicar por $a$ repetidamente faz o valor disparar para cima. Quando **$0<a<1$** (como $(1/2)^x$), multiplicar por uma fração repetidamente vai cortando o valor pela metade, aproximando-o de $0$ sem nunca alcançá-lo. Em ambos os casos, $a^0=1$, então o gráfico sempre passa por $(0,1)$ e **nunca é zero nem negativo**: $a^x>0$ para todo $x\in\mathbb R$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráficos de y = 2^x (crescente) e y = (1/2)^x (decrescente), ambos passando por (0, 1) e sempre acima do eixo x.",
            caption: "Base a > 1 cresce rápido; base 0 < a < 1 decai para zero. Nenhuma das duas cruza y = 0.",
            x: [-2.5, 2.5],
            y: [-0.4, 5],
            curves: [
              { f: (x) => Math.pow(2, x), label: "y = 2^x (a > 1)", color: 1 },
              { f: (x) => Math.pow(0.5, x), label: "y = (1/2)^x (0 < a < 1)", color: 2, dashed: true },
            ],
            guides: [{ y: 0 }],
            points: [{ x: 0, y: 1, label: "(0, 1)" }],
          },
        },
        {
          type: "recipe",
          title: "Como resolver uma equação exponencial",
          steps: [
            r`**Tente igualar as bases:** reescreva os dois lados como potências de uma mesma base $a$. Como $a^x$ é injetora, $a^{u}=a^{v}\iff u=v$.`,
            r`**Se houver soma/subtração de potências:** procure uma base comum e faça uma substituição (por exemplo, $u=2^x$, lembrando que $4^x=(2^2)^x=u^2$).`,
            r`**Se as bases não combinam:** quando não dá para igualar as bases (como $2^x=5$), aplique o logaritmo dos dois lados para derrubar o expoente.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Igualando as bases",
          open: true,
          statement: r`Resolva $2^{x+1}=32$.`,
          understand: r`A incógnita $x$ está presa no expoente de base $2$. Se conseguirmos escrever $32$ também como potência de $2$, basta igualar os expoentes.`,
          steps: [
            r`**Fatore o lado direito na base $2$:** multiplicando $2$ por ele mesmo, temos $2^1=2$, $2^2=4$, $2^3=8$, $2^4=16$ e $2^5=32$. Portanto, a equação vira $$2^{x+1}=2^5.$$`,
            r`**Iguale os expoentes:** como as bases são iguais e positivas ($\ne 1$), os expoentes precisam ser iguais: $$x+1=5.$$`,
            r`**Isole $x$:** subtraindo $1$ dos dois lados, obtemos $x=4$.`,
          ],
          answer: r`$x=4$`,
          takeaway: r`Antes de pensar em logaritmo, veja se os dois lados podem virar potências da mesma base ($2, 3, 5\dots$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Equação exponencial com substituição",
          open: true,
          statement: r`Resolva $9^x-2\cdot 3^x-3=0$.`,
          understand: r`Aqui há uma subtração de potências, então não podemos igualar bases diretamente. Mas $9=3^2$, logo $9^x=(3^2)^x=(3^x)^2$: se chamarmos $3^x$ de $u$, a equação vira uma quadrática comum.`,
          steps: [
            r`**Reescreva $9^x$ em função de $3^x$:** $$9^x=(3^2)^x=3^{2x}=(3^x)^2.$$`,
            r`**Faça a substituição $u=3^x$** (lembrando que $u>0$ sempre): $$u^2-2u-3=0.$$`,
            r`**Resolva a equação do 2º grau:** fatorando (ou usando Bhaskara), $(u-3)(u+1)=0$, o que dá $u=3$ ou $u=-1$.`,
            r`**Volte para $x$ e teste o sinal:** $3^x=-1$ **não tem solução real**, pois uma exponencial nunca é negativa. Resta apenas $3^x=3=3^1$, donde $x=1$.`,
          ],
          answer: r`$x=1$`,
          pitfalls: [
            r`Tentar manter $u=-1$ ou achar que $3^x=-1$ dá $x=-1$ (cuidado: $3^{-1}=\frac{1}{3}>0$, não $-1$!).`,
          ],
          takeaway: r`Sempre que vir $4^x$ com $2^x$, ou $9^x$ com $3^x$, pense em substituição $u=a^x$ — e descarte qualquer raiz $u\le 0$.`,
        },
        {
          type: "warning",
          text: r`Nunca confunda expoente negativo com número negativo: $2^{-3}=\dfrac{1}{2^3}=\dfrac{1}{8}>0$. A função $a^x$ ($a>0$) **nunca** muda de sinal.`,
        },
      ],
    },
    {
      id: "logaritmo",
      title: "Logaritmo: a operação inversa e suas regras",
      blocks: [
        {
          type: "text",
          text: r`Se você sabe que $2^x=8$, descobre de cabeça que $x=3$. Mas e se for $2^x=5$? Precisamos de uma operação que isole o expoente. O **logaritmo** $\log_a b$ faz exatamente isso: ele é a função inversa da exponencial de base $a$.`,
        },
        {
          type: "formula",
          title: "Definição e condição de existência",
          text: r`$$\log_a b = x \iff a^x = b$$ válido apenas para **base $a>0$, $a\ne 1$** e **logaritmando $b>0$**. O **logaritmo natural** $\ln b$ é simplesmente $\log_e b$, usando a base irracional $e\approx 2{,}718$.`,
        },
        {
          type: "intuition",
          title: "Traduza para português claro",
          text: r`Sempre que ler $\log_a b$, pergunte: *"a que expoente eu elevo a base $a$ para chegar em $b$?"*. Por isso $\log_2 8=3$ (porque $2^3=8$), $\log_5 1=0$ (porque $5^0=1$) e $\log_3(-9)$ **não existe** nos reais (porque $3^x$ nunca dá $-9$).`,
        },
        {
          type: "formula",
          title: "Propriedades operatórias (para a, b, c > 0 e a ≠ 1)",
          text: r`$$\log_a(bc)=\log_a b+\log_a c\qquad \log_a\!\left(\frac{b}{c}\right)=\log_a b-\log_a c\qquad \log_a(b^p)=p\log_a b$$ $$\log_a b=\frac{\log_c b}{\log_c a}\quad\text{(mudança de base)}$$`,
        },
        {
          type: "compare",
          title: "O que PODE vs. o que é PROIBIDO nos logaritmos",
          left: {
            label: "Verdadeiro (pode usar sem medo)",
            tone: "good",
            items: [
              r`Log do **produto** vira **soma**: $\log_a(bc)=\log_a b+\log_a c$.`,
              r`Log do **quociente** vira **subtração**: $\log_a(b/c)=\log_a b-\log_a c$.`,
              r`Expoente no argumento **tomba** para a frente: $\log_a(b^p)=p\log_a b$.`,
              r`Se $\log_a A = \log_a B$, então $A=B$ (conferindo $A>0$ e $B>0$).`,
            ],
          },
          right: {
            label: "Falso (armadilha clássica)",
            tone: "bad",
            items: [
              r`**NÃO** distribua em soma: $\log_a(b+c)\ne \log_a b+\log_a c$.`,
              r`**NÃO** confunda quociente de logs com log do quociente: $\dfrac{\log_a b}{\log_a c}\ne \log_a\!\left(\dfrac{b}{c}\right)$.`,
              r`**NÃO** deixe de testar o domínio: juntar $\log_a A+\log_a B$ em $\log_a(AB)$ pode esconder soluções que deixam $A\le 0$ ou $B\le 0$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Equação logarítmica e checagem de domínio",
          open: true,
          statement: r`Resolva $\log_2(x-1)+\log_2(x+1)=3$.`,
          understand: r`Queremos juntar os dois logaritmos de mesma base em um só e depois aplicar a definição de logaritmo. Mas atenção: cada logaritmo original exige argumento estritamente positivo.`,
          steps: [
            r`**Anote a condição de existência:** precisamos de $x-1>0$ (logo $x>1$) **e** $x+1>0$ (logo $x>-1$). As duas juntas exigem **$x>1$**.`,
            r`**Junte os logaritmos** usando $\log_2 A+\log_2 B=\log_2(AB)$: $$\log_2\big((x-1)(x+1)\big)=3 \implies \log_2(x^2-1)=3.$$`,
            r`**Passe para a forma exponencial** ($\log_2 b=3\iff b=2^3$): $$x^2-1=2^3=8 \implies x^2=9 \implies x=3\text{ ou }x=-3.$$`,
            r`**Confira no domínio original:** $x=3$ satisfaz $x>1$ ($\log_2 2+\log_2 4=1+2=3$, confere!). Já $x=-3$ torna $x-1=-4<0$, então não existe na equação original e deve ser descartado.`,
          ],
          answer: r`$x=3$`,
          pitfalls: [
            r`Testar $x=-3$ apenas dentro de $\log_2(x^2-1)$! Lá daria $\log_2(8)$, parecendo válido, mas na equação original $\log_2(-4)$ não existe.`,
          ],
          takeaway: r`Em equações com logaritmos, sempre confira cada candidato na **equação original** do enunciado.`,
        },
        {
          type: "checkpoint",
          question: r`Resolvendo $\ln(x-2)+\ln(x+2)=\ln 5$, você junta os logs, chega a $x^2-4=5$ e encontra $x=3$ e $x=-3$. Quais valores são solução da equação original?`,
          options: [
            {
              label: r`Apenas $x=3$`,
              correct: true,
              feedback: r`Perfeito! Para $x=3$, temos $x-2=1>0$ e $x+2=5>0$, tudo válido. Para $x=-3$, o argumento $x-2=-5$ é negativo, então $x=-3$ não pertence ao domínio de $\ln(x-2)$.`,
            },
            {
              label: r`$x=3$ e $x=-3$`,
              feedback: r`Cuidado com a armadilha! Embora $(-3)^2-4=5>0$ na forma agrupada, na equação original aparece $\ln(x-2)$, que para $x=-3$ vira $\ln(-5)$ — indefinido nos reais.`,
            },
            {
              label: r`Nenhum dos dois`,
              feedback: r`Substitua $x=3$ na equação original: $\ln(3-2)+\ln(3+2)=\ln 1+\ln 5=0+\ln 5=\ln 5$. Logo $x=3$ funciona perfeitamente.`,
            },
          ],
        },
      ],
    },
    {
      id: "trigonometria",
      title: "Círculo trigonométrico, identidades e equações",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo, ângulos são medidos em **radianos** (com $\pi\text{ rad}=180^\circ$, ou seja, uma volta inteira vale $2\pi$). Imagine um círculo de raio $1$ centrado na origem: partindo de $(1,0)$ e andando um ângulo $x$ no sentido anti-horário, você chega ao ponto cujas coordenadas são exatamente $(\cos x, \sen x)$.`,
        },
        {
          type: "intuition",
          title: "Sinais nos quadrantes sem decorar tabela",
          text: r`Como o ponto do círculo é $(\cos x, \sen x)$: o **cosseno é a coordenada horizontal** (positivo à direita — 1º e 4º quadrantes; negativo à esquerda — 2º e 3º), e o **seno é a altura vertical** (positivo em cima — 1º e 2º quadrantes; negativo embaixo — 3º e 4º). E pelo teorema de Pitágoras no triângulo de hipotenusa $1$, sai direto que $\sen^2 x+\cos^2 x=1$.`,
        },
        {
          type: "formula",
          title: "Valores notáveis e identidades essenciais",
          text: r`$$\begin{array}{c|ccccc}\theta & 0 & \frac{\pi}{6}\ (30^\circ) & \frac{\pi}{4}\ (45^\circ) & \frac{\pi}{3}\ (60^\circ) & \frac{\pi}{2}\ (90^\circ)\\\hline \sen\theta & 0 & \frac{1}{2} & \frac{\sqrt{2}}{2} & \frac{\sqrt{3}}{2} & 1\\[4pt] \cos\theta & 1 & \frac{\sqrt{3}}{2} & \frac{\sqrt{2}}{2} & \frac{1}{2} & 0\end{array}$$ $$\sen^2 x+\cos^2 x=1 \qquad \tg x=\frac{\sen x}{\cos x} \qquad \sen(2x)=2\sen x\cos x$$`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráficos de seno e cosseno entre -pi e 2 pi, ondas de altura 1.",
            caption: "Seno e cosseno: a mesma onda, deslocada de π/2.",
            x: [-3.5, 7],
            y: [-1.6, 1.6],
            curves: [
              { f: Math.sin, label: "y = sen x", color: 1 },
              { f: Math.cos, label: "y = cos x", color: 2, dashed: true },
            ],
          },
        },
        {
          type: "recipe",
          title: "Como resolver sen x = k ou cos x = k em [0, 2π]",
          steps: [
            r`**Ache o ângulo de referência $\alpha$:** ignore o sinal de $k$ e encontre o ângulo no 1º quadrante $[0,\pi/2]$ que dá $|k|$.`,
            r`**Escolha os quadrantes pelo sinal:** veja onde a função (seno ou cosseno) tem o mesmo sinal de $k$.`,
            r`**Traduza para $[0,2\pi]$:** 1º quad é $\alpha$; 2º quad é $\pi-\alpha$; 3º quad é $\pi+\alpha$; 4º quad é $2\pi-\alpha$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Equação trigonométrica no círculo",
          open: true,
          statement: r`Resolva $\cos x=-\dfrac{1}{2}$ no intervalo $[0,2\pi]$.`,
          understand: r`Queremos todos os ângulos entre $0$ e uma volta inteira ($2\pi$) cuja coordenada horizontal no círculo unitário seja $-\frac{1}{2}$.`,
          steps: [
            r`**Ângulo de referência no 1º quadrante:** ignorando o sinal negativo, sabemos da tabela que $\cos\left(\frac{\pi}{3}\right)=\frac{1}{2}$. Logo, $\alpha=\frac{\pi}{3}$.`,
            r`**Identifique os quadrantes:** queremos cosseno **negativo**, o que acontece à esquerda do eixo vertical, isto é, no **2º** e no **3º quadrantes**.`,
            r`**Monte as soluções:** no 2º quadrante temos $\pi-\alpha=\pi-\frac{\pi}{3}=\frac{2\pi}{3}$; no 3º quadrante temos $\pi+\alpha=\pi+\frac{\pi}{3}=\frac{4\pi}{3}$.`,
          ],
          answer: r`$x=\dfrac{2\pi}{3}$ ou $x=\dfrac{4\pi}{3}$`,
          pitfalls: [
            r`Escrever $-\frac{\pi}{3}$ como resposta: além de estar fora de $[0,2\pi]$, $\cos(-\pi/3)=+\frac{1}{2}$ (fica no 4º quadrante, onde o cosseno é positivo!).`,
          ],
          takeaway: r`Referência no 1º quadrante + sinais dos quadrantes resolve qualquer equação trigonométrica básica sem decoreba.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Achando outras razões pela identidade fundamental",
          open: true,
          statement: r`Sabendo que $\cos x=-\dfrac{5}{13}$ e que $x$ está no 3º quadrante, calcule $\sen x$ e $\tg x$.`,
          understand: r`A relação $\sen^2 x+\cos^2 x=1$ encontra o valor absoluto de $\sen x$, mas gera duas possibilidades ($\pm$). Quem decide o sinal certo é o quadrante informado no enunciado.`,
          steps: [
            r`**Use a identidade fundamental** $\sen^2 x+\cos^2 x=1$: $$\sen^2 x+\left(-\frac{5}{13}\right)^2=1 \implies \sen^2 x=1-\frac{25}{169}=\frac{144}{169}.$$`,
            r`**Extraia a raiz e aplique o sinal do quadrante:** $\sen x=\pm\frac{12}{13}$. Como $x$ está no **3º quadrante** (abaixo do eixo horizontal), o seno é **negativo**, portanto $\sen x=-\dfrac{12}{13}$.`,
            r`**Calcule a tangente** dividindo seno por cosseno: $$\tg x=\frac{\sen x}{\cos x}=\frac{-12/13}{-5/13}=\frac{12}{5}.$$`,
          ],
          answer: r`$\sen x=-\dfrac{12}{13}$ e $\tg x=\dfrac{12}{5}$`,
          takeaway: r`Tirou a raiz quadrada em $\sen^2 x+\cos^2 x=1$? Pare e olhe o quadrante antes de escolher entre $+$ e $-$.`,
        },
        {
          type: "checkpoint",
          question: r`Se $\sen x=\dfrac{4}{5}$ e $x$ está no **2º quadrante**, quanto vale $\cos x$?`,
          options: [
            {
              label: r`$\dfrac{3}{5}$`,
              feedback: r`O módulo está certo ($\sqrt{1-16/25}=3/5$), mas faltou checar o quadrante! No 2º quadrante (esquerda do eixo vertical), o cosseno é negativo.`,
            },
            {
              label: r`$-\dfrac{3}{5}$`,
              correct: true,
              feedback: r`Exato! Pela identidade fundamental, $\cos^2 x=1-\frac{16}{25}=\frac{9}{25}$. Como o 2º quadrante fica à esquerda da origem, $\cos x=-\frac{3}{5}$.`,
            },
            {
              label: r`$-\dfrac{1}{5}$`,
              feedback: r`Lembre que a identidade fundamental tem quadrados: $\sen^2 x+\cos^2 x=1$, e não $\sen x+\cos x=1$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $3^{x-2}=81$.`,
        hint: r`$81=3^4$.`,
        steps: [r`$x-2=4$.`],
        answer: r`$x=6$`,
      },
      {
        statement: r`Calcule $\log_3 81$.`,
        hint: r`$3$ elevado a quanto dá $81$?`,
        steps: [r`$3^4=81$.`],
        answer: r`$4$`,
      },
      {
        statement: r`Calcule $\log_2 8+\log_5 25$.`,
        hint: r`Um de cada vez.`,
        steps: [r`$\log_2 8=3$ e $\log_5 25=2$.`],
        answer: r`$5$`,
      },
      {
        statement: r`Calcule $\sen\dfrac\pi6+\cos\dfrac\pi3$.`,
        hint: r`Os dois valem o mesmo.`,
        steps: [r`$\dfrac12+\dfrac12$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Resolva $9^x=27$.`,
        hint: r`Escreva os dois lados na base $3$.`,
        steps: [r`$3^{2x}=3^3$, logo $2x=3$.`],
        answer: r`$x=\dfrac32$`,
      },
      {
        statement: r`Resolva $\ln(2x-1)=\ln(x+3)$.`,
        hint: r`O logaritmo é injetor: iguale os argumentos e confira o domínio.`,
        steps: [
          r`$2x-1=x+3$ dá $x=4$.`,
          r`Em $x=4$, os dois argumentos valem $7>0$.`,
        ],
        answer: r`$x=4$`,
      },
      {
        statement: r`Resolva $\sen x=\dfrac{\sqrt2}{2}$ em $[0,2\pi]$.`,
        hint: r`O seno é positivo no 1º e no 2º quadrantes.`,
        steps: [r`$x=\frac\pi4$ ou $x=\pi-\frac\pi4$.`],
        answer: r`$x=\dfrac\pi4$ ou $x=\dfrac{3\pi}4$`,
      },
    ],
    [
      {
        statement: r`Resolva $4^x-3\cdot2^x-4=0$.`,
        hint: r`Com $u=2^x$, vira uma equação do 2º grau.`,
        steps: [
          r`$u^2-3u-4=0$ dá $u=4$ ou $u=-1$.`,
          r`$2^x$ nunca é negativo, então $2^x=4$.`,
        ],
        answer: r`$x=2$`,
      },
      {
        statement: r`Sabendo que $\sen x=\dfrac35$ e que $x$ está no 2º quadrante, calcule $\cos x$ e $\tg x$.`,
        hint: r`Use $\sen^2x+\cos^2x=1$ e o sinal do cosseno no 2º quadrante.`,
        steps: [
          r`$\cos^2x=1-\frac9{25}=\frac{16}{25}$. No 2º quadrante o cosseno é negativo: $\cos x=-\frac45$.`,
          r`$\tg x=\dfrac{3/5}{-4/5}$.`,
        ],
        answer: r`$\cos x=-\dfrac45$ e $\tg x=-\dfrac34$`,
      },
      {
        statement: r`Uma substância tem meia-vida de $5$ anos. Uma amostra de $80$ g fica com quantos gramas depois de $t$ anos? Quando restarão $10$ g?`,
        hint: r`A cada $5$ anos, a massa cai pela metade.`,
        steps: [
          r`$m(t)=80\left(\frac12\right)^{t/5}$.`,
          r`$80\left(\frac12\right)^{t/5}=10$ dá $\left(\frac12\right)^{t/5}=\frac18=\left(\frac12\right)^3$, logo $\frac t5=3$.`,
        ],
        answer: r`$m(t)=80\cdot\left(\frac12\right)^{t/5}$; restam $10$ g em $t=15$ anos`,
      },
    ],
    [
      {
        statement: r`Resolva $2\sen^2x-\sen x-1=0$ em $[0,2\pi]$.`,
        hint: r`Com $u=\sen x$, fatore $2u^2-u-1$.`,
        steps: [
          r`$2u^2-u-1=(2u+1)(u-1)$, então $\sen x=1$ ou $\sen x=-\frac12$.`,
          r`$\sen x=1$ em $\frac\pi2$. $\sen x=-\frac12$ no 3º e no 4º quadrantes: $\pi+\frac\pi6$ e $2\pi-\frac\pi6$.`,
        ],
        answer: r`$x=\dfrac\pi2$, $x=\dfrac{7\pi}6$ ou $x=\dfrac{11\pi}6$`,
      },
      {
        statement: r`Resolva $\log_2 x+\log_4 x=6$.`,
        hint: r`Passe $\log_4 x$ para a base $2$.`,
        steps: [
          r`$\log_4x=\dfrac{\log_2x}{\log_2 4}=\dfrac{\log_2 x}{2}$.`,
          r`$\frac32\log_2x=6$, logo $\log_2x=4$.`,
        ],
        answer: r`$x=16$`,
      },
      {
        statement: r`Mostre que $(\sen x+\cos x)^2=1+\sen 2x$ e use isso para achar $\sen 2x$ quando $\sen x+\cos x=\dfrac12$.`,
        hint: r`Desenvolva o quadrado e use as duas identidades da aula.`,
        steps: [
          r`$(\sen x+\cos x)^2=\sen^2x+\cos^2x+2\sen x\cos x=1+\sen 2x$.`,
          r`Com $\sen x+\cos x=\frac12$: $\frac14=1+\sen 2x$.`,
        ],
        answer: r`$\sen 2x=-\dfrac34$`,
      },
    ],
  ],
  moreTopics: [],
};
