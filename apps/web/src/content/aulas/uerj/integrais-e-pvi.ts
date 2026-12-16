import type { Lesson } from "../types";

const r = String.raw;

export const integraisEPvi: Lesson = {
  slug: "integrais-e-problema-do-valor-inicial",
  title: "Integrais e Problema do Valor Inicial",
  summary:
    "Achar a função a partir da derivada e de um valor conhecido: o +C deixa de ser qualquer e vira um número.",
  goals: [
    "achar uma função a partir da derivada e de um valor dela",
    "resolver quando o dado é a segunda derivada",
    "achar posição e velocidade a partir da aceleração",
  ],
  sections: [
    {
      id: "pvi",
      title: "O problema do valor inicial",
      blocks: [
        {
          type: "text",
          text: r`Quando você integra uma derivada $y'=f(x)$, o resultado nunca é uma única função: aparecem infinitas respostas da forma $y=F(x)+C$, porque derivar qualquer constante $C$ dá zero. Em problemas reais e de prova, saber só a taxa de variação não basta — precisamos descobrir **qual** dessas infinitas curvas é a do problema.`,
        },
        {
          type: "intuition",
          title: "A família de curvas e a âncora",
          text: r`Pense em $y'=f(x)$ como um molde que fixa a **inclinação** do gráfico em cada $x$: todas as soluções têm exatamente a mesma forma, apenas empurradas para cima ou para baixo pelo número $+C$. A condição $y(x_0)=y_0$ funciona como uma **âncora**: ela obriga a curva a passar por um ponto específico $(x_0, y_0)$, travando $C$ em um único valor.`,
        },
        {
          type: "formula",
          title: "Estrutura de um PVI de 1ª ordem",
          text: r`$$y'(x)=f(x), \qquad y(x_0)=y_0$$ Aqui, $y'(x)=f(x)$ é a **equação diferencial** (a derivada conhecida) e $y(x_0)=y_0$ é a **condição inicial** (um ponto conhecido da função $y$).`,
        },
        {
          type: "plot",
          plot: {
            alt: "Várias parábolas y igual a x ao quadrado mais C, deslocadas na vertical; a de C igual a 4 passa pelo ponto (1, 5).",
            caption: r`Algumas soluções de $y'=2x$. Todas têm a mesma inclinação em cada $x$, mas só $y=x^2+4$ passa por $(1,5)$.`,
            x: [-2.5, 2.5],
            y: [-2, 10],
            curves: [
              { f: (x) => x * x, label: "C = 0", color: 2, dashed: true },
              { f: (x) => x * x + 4, label: "C = 4", color: 1 },
              { f: (x) => x * x - 1, label: "C = −1", color: 3, dashed: true },
            ],
            points: [{ x: 1, y: 5, label: "(1, 5)" }],
          },
        },
        {
          type: "recipe",
          title: "Passo a passo para resolver um PVI de 1ª ordem",
          steps: [
            r`**Integre** os dois lados para achar a solução geral $y(x)=F(x)+C$ (sem esquecer o $+C$).`,
            r`**Substitua** $x=x_0$ e iguale a expressão a $y_0$, usando a condição inicial $y(x_0)=y_0$.`,
            r`**Isole $C$** resolvendo a equação numérica que apareceu.`,
            r`**Reescreva a função final** trocando $C$ pelo número encontrado.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando a curva pelo ponto",
          open: true,
          statement: r`Resolva o PVI $y'=2x$ com $y(1)=5$.`,
          understand: r`A derivada $y'=2x$ nos dá todas as parábolas do tipo $x^2+C$. Queremos escolher o valor de $C$ que faz o gráfico passar exatamente pelo ponto $(1,5)$.`,
          steps: [
            r`**Integre $y'=2x$** para achar a família de primitivas: $$y(x)=\int 2x\,dx=x^2+C.$$`,
            r`**Use a condição inicial $y(1)=5$:** troque $x$ por $1$ na fórmula e iguale a $5$: $$y(1)=1^2+C=5 \implies 1+C=5 \implies C=4.$$`,
            r`**Monte a resposta final** substituindo $C=4$ na solução geral: $$y(x)=x^2+4.$$`,
          ],
          answer: r`$y=x^2+4$`,
          pitfalls: [
            r`Achar que $C$ é sempre igual a $y_0$: aqui $y(1)=5$, mas $C=4$ (e não $5$), porque $1^2=1$ já entra na conta.`,
            r`Parar depois de encontrar $C=4$ e esquecer de escrever a função $y=x^2+4$.`,
          ],
          takeaway: r`O número $y_0$ raramente é o próprio $C$: você sempre precisa substituir $x_0$ na primitiva para descobrir $C$.`,
        },
        {
          type: "formula",
          title: "Atalho pelo Teorema Fundamental do Cálculo",
          text: r`$$y(x)=y_0+\int_{x_0}^{x} f(t)\,dt$$ Essa forma já nasce com a condição inicial embutida: quando $x=x_0$, a integral $\int_{x_0}^{x_0} f(t)\,dt$ vale $0$ e sobra exatamente $y(x_0)=y_0$. Derivando os dois lados, obtemos $y'(x)=f(x)$.`,
        },
        {
          type: "checkpoint",
          question: r`Ao resolver $y'=e^x$ com $y(0)=3$, qual é o valor de $C$ na solução geral $y(x)=e^x+C$?`,
          options: [
            {
              label: r`$C=3$`,
              feedback: r`Armadilha clássica! Em $x=0$, $e^0$ vale $1$ (e não $0$). Então $y(0)=1+C=3$, o que dá $C=2$.`,
            },
            {
              label: r`$C=2$`,
              correct: true,
              feedback: r`Exato! Substituindo $x=0$, temos $e^0+C=3 \implies 1+C=3 \implies C=2$, logo $y(x)=e^x+2$.`,
            },
            {
              label: r`$C=0$`,
              feedback: r`Se $C=0$, teríamos $y(x)=e^x$ e $y(0)=e^0=1\ne 3$.`,
            },
          ],
        },
      ],
    },
    {
      id: "segunda-ordem",
      title: "Quando é a segunda derivada",
      blocks: [
        {
          type: "text",
          text: r`Se o problema entrega a **segunda derivada** $y''=f(x)$, uma única integração só nos devolve $y'$. Para chegar até $y$, precisamos integrar **duas vezes**: primeiro descemos de $y''$ para $y'$, e depois de $y'$ para $y$. Como cada integral traz uma constante nova ($C_1$ e $C_2$), são necessárias **duas condições** para determinar uma única solução.`,
        },
        {
          type: "compare",
          title: "Como lidar com as duas constantes sem errar",
          left: {
            label: "Quando dão y'(x₀) e y(x₀) (mais comum)",
            tone: "good",
            items: [
              r`Integre $y''$ para achar $y'=\dots+C_1$ e **descubra $C_1$ na hora** usando $y'(x_0)$.`,
              r`Integre $y'$ já com o número no lugar de $C_1$, achando $y=\dots+C_2$.`,
              r`Use $y(x_0)$ para descobrir $C_2$.`,
            ],
          },
          right: {
            label: "Quando dão dois valores de y (ex.: y(0) e y(1))",
            tone: "neutral",
            items: [
              r`Não há dado de $y'$, então integre as duas vezes carregando $C_1$ e $C_2$.`,
              r`Lembre que integrar a constante $C_1$ em $x$ gera o termo **$C_1 x$**.`,
              r`Substitua os dois pontos em $y$ para montar um sistema de 2 equações e achar $C_1$ e $C_2$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Integrando duas vezes com PVI",
          open: true,
          statement: r`Resolva $y''=6x$ com $y(0)=1$ e $y'(0)=2$.`,
          understand: r`Temos $y''$ e duas informações em $x=0$: uma sobre a inclinação $y'(0)$ e outra sobre o valor $y(0)$. Vamos integrar um degrau por vez e travar cada constante logo que ela aparecer.`,
          steps: [
            r`**1ª integração (de $y''$ para $y'$):** $$y'(x)=\int 6x\,dx=3x^2+C_1.$$`,
            r`**Ache $C_1$ usando $y'(0)=2$:** substituindo $x=0$ em $y'(x)$, obtemos $$y'(0)=3\cdot 0^2+C_1=2 \implies C_1=2.$$ Portanto, $y'(x)=3x^2+2$.`,
            r`**2ª integração (de $y'$ para $y$):** integramos a expressão já completa de $y'$: $$y(x)=\int (3x^2+2)\,dx=x^3+2x+C_2.$$`,
            r`**Ache $C_2$ usando $y(0)=1$:** substituindo $x=0$ em $y(x)$, temos $$y(0)=0^3+2\cdot 0+C_2=1 \implies C_2=1.$$`,
          ],
          answer: r`$y=x^3+2x+1$`,
          pitfalls: [
            r`Trocar as condições e usar $y(0)=1$ dentro de $y'$ em vez de usar $y'(0)=2$.`,
            r`Carregar $C_1$ até o final sem necessidade e acabar esquecendo o $x$ quando integra $C_1$.`,
          ],
        },
        {
          type: "warning",
          text: r`Ache cada constante **assim que ela aparece** sempre que você tiver um valor de $y'$. Deixar $C_1$ para depois e integrar de novo faz surgir um $C_1x$ que muita gente esquece — ou pior, acaba confundindo $C_1$ com $C_2$.`,
        },
      ],
    },
    {
      id: "movimento",
      title: "Movimento: aceleração, velocidade e posição",
      blocks: [
        {
          type: "text",
          text: r`Na Física, problemas de movimento retilíneo são exatamente PVIs de 1ª ou 2ª ordem disfarçados em texto. Em vez de decorar fórmulas prontas para cada situação, você pode deduzir tudo integrando a partir da aceleração.`,
        },
        {
          type: "intuition",
          title: "Subindo e descendo a escada das derivadas",
          text: r`Derivar leva da posição para a velocidade e depois para a aceleração ($s \to v \to a$). Integrar faz a viagem de volta ($a \to v \to s$). Em cada etapa da volta aparece uma constante, e quem trava essas duas constantes são a **velocidade inicial** $v(0)$ e a **posição inicial** $s(0)$.`,
        },
        {
          type: "formula",
          title: "As três grandezas ligadas pela derivada e pela integral",
          text: r`$$v(t)=s'(t)\qquad\text{e}\qquad a(t)=v'(t)=s''(t)$$ Fazendo o caminho inverso: $$v(t)=\int a(t)\,dt \qquad\text{e}\qquad s(t)=\int v(t)\,dt$$`,
        },
        {
          type: "recipe",
          title: "Roteiro para problemas de movimento",
          steps: [
            r`**Fixe um sentido positivo** (em lançamentos verticais, o mais natural é adotar *para cima* como positivo e $s=0$ no chão).`,
            r`**Escreva $a(t)$, $v(0)$ e $s(0)$ com os sinais certos:** se o movimento positivo é para cima, a gravidade aponta para baixo, então $a(t)=-g$; se um carro está freando, a aceleração tem sinal contrário ao da velocidade.`,
            r`**Integre $a(t)$** para achar $v(t)$ e use $v(0)$ para determinar $C_1$.`,
            r`**Integre $v(t)$** para achar $s(t)$ e use $s(0)$ para determinar $C_2$.`,
            r`**Traduza a pergunta:** *"altura máxima"* ou *"quando para"* significa **$v(t)=0$**; *"chega ao chão"* significa **$s(t)=0$**.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Lançamento vertical como PVI",
          open: true,
          statement: r`Uma bola é lançada para cima a $20$ m/s, de $5$ m de altura. Use $g=10$ m/s². Qual a altura máxima e em que instante ela ocorre?`,
          understand: r`Adotando o eixo vertical orientado para cima com origem no chão, temos altura inicial $s(0)=5$, velocidade inicial positiva $v(0)=20$ e aceleração da gravidade negativa $a(t)=-10$. No ponto mais alto, a bola para por um instante antes de cair, logo $v(t)=0$.`,
          steps: [
            r`**Integre a aceleração $a(t)=-10$ para achar $v(t)$:** $$v(t)=\int (-10)\,dt=-10t+C_1.$$ Usando $v(0)=20$: $-10(0)+C_1=20 \implies C_1=20$. Logo, $$v(t)=-10t+20.$$`,
            r`**Integre a velocidade para achar $s(t)$:** $$s(t)=\int (-10t+20)\,dt=-5t^2+20t+C_2.$$ Usando $s(0)=5$: $-5(0)^2+20(0)+C_2=5 \implies C_2=5$. Logo, $$s(t)=-5t^2+20t+5.$$`,
            r`**Ache o instante da altura máxima fazendo $v(t)=0$:** $$-10t+20=0 \implies 10t=20 \implies t=2\text{ s}.$$`,
            r`**Calcule a altura em $t=2$ s:** $$s(2)=-5(2)^2+20(2)+5=-20+40+5=25\text{ m}.$$`,
          ],
          answer: r`$25$ m, em $t=2$ s`,
          pitfalls: [
            r`Colocar $a=+10$ com $v(0)=+20$: os dois teriam o mesmo sinal e a bola aceleraria para cima sem nunca parar.`,
            r`Parar a conta em $t=2$ s e esquecer de jogar $t=2$ dentro de $s(t)$ para achar a altura em metros.`,
          ],
          takeaway: r`As equações do MUV ($v=v_0+at$ e $s=s_0+v_0t+\frac{1}{2}at^2$) não são mágica: são exatamente o resultado de integrar duas vezes uma aceleração constante.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráficos da posição s(t) = -5t^2 + 20t + 5 e da velocidade v(t) = -10t + 20 entre t = 0 e t = 4,24. Em t = 2, v(2) = 0 e s(2) = 25 é o ponto máximo.",
            caption: r`Posição $s(t)$ e velocidade $v(t)$ da bola: a altura máxima $(2, 25)$ acontece exatamente quando $v(t)$ cruza o zero.`,
            x: [0, 4.3],
            y: [-22, 28],
            curves: [
              { f: (t) => -5 * t * t + 20 * t + 5, label: "s(t) em m", color: 1 },
              { f: (t) => -10 * t + 20, label: "v(t) em m/s", color: 2, dashed: true },
            ],
            points: [
              { x: 2, y: 25, label: "máx (2, 25)" },
              { x: 2, y: 0, label: "v(2) = 0" },
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Um carro anda a $24$ m/s (sentido positivo) e freia com desaceleração constante de $6$ m/s². Como você monta $a(t)$ e qual equação determina quando ele para?`,
          options: [
            {
              label: r`$a(t)=6$ e $s(t)=0$`,
              feedback: r`Dois cuidados aqui: frear significa acelerar contra o movimento, então $a(t)=-6$; e parar significa zerar a velocidade ($v(t)=0$), não a posição.`,
            },
            {
              label: r`$a(t)=-6$ e $v(t)=0$`,
              correct: true,
              feedback: r`Perfeito! Como a velocidade inicial é positiva ($v(0)=24$), frear exige $a(t)=-6$, e o carro para quando $v(t)=24-6t=0$ (em $t=4$ s).`,
            },
            {
              label: r`$a(t)=-6$ e $s(t)=0$`,
              feedback: r`O sinal de $a(t)=-6$ está ótimo, mas $s(t)=0$ indica quando o carro passa pela origem — para saber quando ele para, iguale $v(t)=0$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $y'=3x^2$ com $y(0)=2$.`,
        hint: r`Integre e use $x=0$.`,
        steps: [r`$y=x^3+C$; $y(0)=C=2$.`],
        answer: r`$y=x^3+2$`,
      },
      {
        statement: r`Resolva $y'=\cos x$ com $y(0)=1$.`,
        hint: r`Uma primitiva de $\cos x$ é $\sen x$.`,
        steps: [r`$y=\sen x+C$; $y(0)=0+C=1$.`],
        answer: r`$y=\sen x+1$`,
      },
      {
        statement: r`Resolva $y'=e^x$ com $y(0)=3$.`,
        hint: r`$e^0=1$.`,
        steps: [r`$y=e^x+C$; $y(0)=1+C=3$, então $C=2$.`],
        answer: r`$y=e^x+2$`,
      },
      {
        statement: r`Resolva $y'=\dfrac1x$ ($x>0$) com $y(1)=0$.`,
        hint: r`$\ln1=0$.`,
        steps: [r`$y=\ln x+C$; $y(1)=0+C=0$.`],
        answer: r`$y=\ln x$`,
      },
    ],
    [
      {
        statement: r`Resolva $y'=4x^3-2x+1$ com $y(1)=3$.`,
        hint: r`Integre termo a termo.`,
        steps: [
          r`$y=x^4-x^2+x+C$.`,
          r`$y(1)=1-1+1+C=3$, então $C=2$.`,
        ],
        answer: r`$y=x^4-x^2+x+2$`,
      },
      {
        statement: r`Resolva $y'=\sqrt x$ com $y(4)=0$.`,
        hint: r`$\int x^{1/2}\,dx=\frac23x^{3/2}$, e $4^{3/2}=8$.`,
        steps: [
          r`$y=\dfrac23x^{3/2}+C$.`,
          r`$y(4)=\dfrac{16}3+C=0$, então $C=-\dfrac{16}3$.`,
        ],
        answer: r`$y=\dfrac23x^{3/2}-\dfrac{16}3$`,
      },
      {
        statement: r`Resolva $y''=2$ com $y(0)=1$ e $y'(0)=-3$.`,
        hint: r`Integre duas vezes, achando cada constante na hora.`,
        steps: [
          r`$y'=2x+C_1$ e $y'(0)=-3$: $y'=2x-3$.`,
          r`$y=x^2-3x+C_2$ e $y(0)=1$: $C_2=1$.`,
        ],
        answer: r`$y=x^2-3x+1$`,
      },
      {
        statement: r`A velocidade de uma partícula é $v(t)=3t^2+2$ m/s e ela parte de $s(0)=4$ m. Onde ela está em $t=2$ s?`,
        hint: r`$s=\int v\,dt$.`,
        steps: [
          r`$s(t)=t^3+2t+C$ e $s(0)=4$: $s(t)=t^3+2t+4$.`,
          r`$s(2)=8+4+4=16$.`,
        ],
        answer: r`$16$ m`,
      },
    ],
    [
      {
        statement: r`Resolva $y'=\sec^2x$ com $y\!\left(\frac\pi4\right)=3$, para $-\frac\pi2<x<\frac\pi2$.`,
        hint: r`A derivada de $\tg x$ é $\sec^2x$, e $\tg\frac\pi4=1$.`,
        steps: [r`$y=\tg x+C$; $1+C=3$, então $C=2$.`],
        answer: r`$y=\tg x+2$`,
      },
      {
        statement: r`Resolva $y''=12x^2-6$ com $y(0)=1$ e $y(1)=2$.`,
        understand: r`Aqui as duas condições são valores de $y$, não de $y'$: as constantes saem de um sistema.`,
        hint: r`Integre duas vezes deixando $C_1$ e $C_2$ e depois use as duas condições.`,
        steps: [
          r`$y'=4x^3-6x+C_1$ e $y=x^4-3x^2+C_1x+C_2$.`,
          r`$y(0)=C_2=1$.`,
          r`$y(1)=1-3+C_1+1=C_1-1=2$, então $C_1=3$.`,
        ],
        answer: r`$y=x^4-3x^2+3x+1$`,
      },
      {
        statement: r`Um carro a $30$ m/s freia com desaceleração constante de $6$ m/s². Quanto tempo leva para parar e quantos metros anda freando?`,
        hint: r`$a=-6$, $v(0)=30$, $s(0)=0$.`,
        steps: [
          r`$v(t)=30-6t$, que zera em $t=5$ s.`,
          r`$s(t)=30t-3t^2$, e $s(5)=150-75=75$.`,
        ],
        answer: r`Para em $5$ s, depois de $75$ m`,
        pitfalls: [r`Usar a desaceleração com sinal positivo: o carro nunca pararia.`],
      },
      {
        statement: r`Resolva $y'=x\,e^{x^2}$ com $y(0)=2$.`,
        hint: r`Substituição $u=x^2$, $du=2x\,dx$.`,
        steps: [
          r`$\displaystyle\int x\,e^{x^2}dx=\frac12e^{x^2}+C$.`,
          r`$y(0)=\dfrac12+C=2$, então $C=\dfrac32$.`,
        ],
        answer: r`$y=\dfrac{e^{x^2}+3}{2}$`,
      },
    ],
    [
      {
        statement: r`A inclinação da reta tangente a uma curva no ponto $(x,y)$ é $2x+1$, e a curva passa por $(1,4)$. Ache a curva e o ponto em que a tangente é horizontal.`,
        hint: r`"Inclinação da tangente" é $y'$.`,
        steps: [
          r`$y'=2x+1$ dá $y=x^2+x+C$; $y(1)=2+C=4$, então $C=2$.`,
          r`Tangente horizontal: $2x+1=0$, $x=-\frac12$, e $y=\frac14-\frac12+2=\frac74$.`,
        ],
        answer: r`$y=x^2+x+2$; tangente horizontal em $\left(-\frac12,\frac74\right)$`,
      },
      {
        statement: r`Resolva $y''=\sen x$ com $y(0)=0$ e $y'(0)=0$.`,
        hint: r`Cuidado com os sinais: $\int\sen x\,dx=-\cos x$.`,
        steps: [
          r`$y'=-\cos x+C_1$ e $y'(0)=-1+C_1=0$: $y'=1-\cos x$.`,
          r`$y=x-\sen x+C_2$ e $y(0)=C_2=0$.`,
        ],
        answer: r`$y=x-\sen x$`,
        pitfalls: [r`Achar que $C_1=0$ porque $y'(0)=0$: o $-\cos0$ vale $-1$.`],
      },
      {
        statement: r`Uma pedra é solta (sem velocidade inicial) do alto de uma torre de $80$ m. Com $g=10$ m/s², quando ela chega ao chão e com que velocidade?`,
        hint: r`$a=-10$, $v(0)=0$, $s(0)=80$.`,
        steps: [
          r`$v(t)=-10t$ e $s(t)=80-5t^2$.`,
          r`$s(t)=0$ dá $t^2=16$, $t=4$ s.`,
          r`$v(4)=-40$: $40$ m/s para baixo.`,
        ],
        answer: r`Em $t=4$ s, a $40$ m/s`,
      },
      {
        statement: r`Resolva $y'=\dfrac{1}{1+x^2}$ com $y(1)=0$ e calcule $y(0)$.`,
        hint: r`$\int\frac{dx}{1+x^2}=\arctg x$, e $\arctg1=\frac\pi4$.`,
        steps: [
          r`$y=\arctg x+C$; $y(1)=\dfrac\pi4+C=0$, então $C=-\dfrac\pi4$.`,
          r`$y(0)=0-\dfrac\pi4$.`,
        ],
        answer: r`$y=\arctg x-\dfrac\pi4$ e $y(0)=-\dfrac\pi4$`,
      },
    ],
  ],
  moreTopics: ["Problema de valor inicial", "Primitivas", "Integral indefinida"],
};
