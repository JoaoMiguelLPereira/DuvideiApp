import type { Lesson } from "../types";

const r = String.raw;

export const funcoesBasicas: Lesson = {
  slug: "funcoes",
  title: "Funções e gráficos",
  summary: "Retas e parábolas, domínio, composição e inversa.",
  goals: [
    "Achar a reta que passa por dois pontos",
    "Encontrar vértice e raízes de uma parábola",
    "Calcular domínio, composição e inversa",
    "Reconhecer funções pares e ímpares",
  ],
  sections: [
    {
      id: "ideia-de-funcao",
      title: "O que uma função faz na prática",
      blocks: [
        {
          type: "text",
          text: r`Sempre que uma grandeza depende de outra por uma regra bem definida — como o preço da corrida dependendo da distância, ou a altura de uma bola dependendo do tempo — você está lidando com uma **função**. Escrever $y=f(x)$ significa: você entrega uma entrada $x$, e a função devolve **uma única** saída $y$.`,
        },
        {
          type: "intuition",
          title: "Como enxergar no gráfico",
          text: r`Cada ponto $(x,y)$ no plano cartesiano junta a entrada (no eixo horizontal) com a saída correspondente (no eixo vertical). Como cada $x$ permitido só pode gerar **uma** saída, nenhuma reta vertical pode cortar o gráfico de uma função em dois pontos diferentes.`,
        },
      ],
    },
    {
      id: "funcao-afim",
      title: "Função afim: retas",
      blocks: [
        {
          type: "text",
          text: r`Quando uma grandeza muda sempre no mesmo ritmo — por exemplo, um plano de celular com mensalidade fixa mais um valor fixo por gigabyte extra — o modelo é uma **função afim** $f(x)=mx+b$, cujo gráfico é uma reta.`,
        },
        {
          type: "list",
          items: [
            r`**$m$ é a inclinação (taxa de variação):** diz quanto $y$ aumenta (se $m>0$) ou diminui (se $m<0$) cada vez que $x$ avança $1$ unidade. Se $m=0$, a reta é horizontal.`,
            r`**$b$ é o valor inicial:** fazendo $x=0$, sobra $f(0)=b$. No gráfico, $(0,b)$ é exatamente onde a reta corta o eixo $y$.`,
          ],
        },
        {
          type: "formula",
          title: "Reta por dois pontos",
          text: r`$$\text{Inclinação: } m=\frac{y_2-y_1}{x_2-x_1}\qquad\qquad\text{Equação: } y-y_1=m(x-x_1)$$ Dados dois pontos distintos $(x_1,y_1)$ e $(x_2,y_2)$ com $x_1\ne x_2$, primeiro achamos $m$ dividindo a variação vertical pela horizontal e depois montamos a equação usando um dos pontos.`,
        },
        {
          type: "recipe",
          title: "Como achar a equação da reta sem errar sinal",
          steps: [
            r`Calcule a inclinação $m=\dfrac{y_2-y_1}{x_2-x_1}$, respeitando a **mesma ordem** de subtração no numerador e no denominador.`,
            r`Escolha um dos dois pontos para ser $(x_1,y_1)$ e substitua na forma ponto-inclinação $y-y_1=m(x-x_1)$.`,
            r`Distribua $m$ e isole $y$ para obter $y=mx+b$. Por fim, teste o **outro** ponto na equação encontrada para ter certeza de que não houve erro de conta.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando a reta por dois pontos",
          open: true,
          statement: r`Ache a reta que passa por $(1,2)$ e $(3,8)$.`,
          understand: r`Temos dois pontos da reta, então precisamos primeiro descobrir a inclinação $m$ e, em seguida, usar a fórmula ponto-inclinação para escrever $y$ em função de $x$.`,
          steps: [
            r`**Calcule a inclinação $m$** indo de $(1,2)$ até $(3,8)$: $$m=\frac{8-2}{3-1}=\frac{6}{2}=3.$$ Isso quer dizer que, a cada $1$ unidade que $x$ anda para a direita, $y$ sobe $3$.`,
            r`**Substitua na forma ponto-inclinação** usando $(x_1,y_1)=(1,2)$ e $m=3$: $$y-2=3(x-1).$$`,
            r`**Isole $y$:** $$y-2=3x-3 \implies y=3x-3+2 \implies y=3x-1.$$ Conferindo com o outro ponto $(3,8)$: $3(3)-1=8$. Bateu!`,
          ],
          answer: r`$y=3x-1$`,
          pitfalls: [
            r`Trocar $\Delta x$ com $\Delta y$ na fração: lembre que inclinação é sempre "quanto sobe" dividido por "quanto anda" ($\Delta y/\Delta x$).`,
            r`Subtrair $y_2-y_1$ em cima e $x_1-x_2$ embaixo: isso inverte o sinal de $m$.`,
          ],
          takeaway: r`Achou $y=mx+b$? Substitua o segundo ponto na resposta final — leva 3 segundos e garante que a conta está certa.`,
        },
      ],
    },
    {
      id: "quadratica",
      title: "Função quadrática: parábolas",
      blocks: [
        {
          type: "text",
          text: r`Nem todo fenômeno varia em ritmo constante. Quando aparece um termo $x^2$, como em $f(x)=ax^2+bx+c$ (com $a\ne 0$), o gráfico vira uma **parábola** — uma curva em formato de "U" simétrica em torno de um eixo vertical.`,
        },
        {
          type: "intuition",
          title: "O que cada coeficiente controla",
          text: r`O sinal de **$a$** decide a concavidade: se $a>0$, a parábola abre para cima e tem um ponto mais baixo (**mínimo**); se $a<0$, abre para baixo e tem um ponto mais alto (**máximo**). Já **$c=f(0)$** continua sendo onde o gráfico corta o eixo $y$, e **$b$** desloca o eixo de simetria da curva para a esquerda ou direita.`,
        },
        {
          type: "formula",
          title: "Vértice e simetria da parábola",
          text: r`$$x_v=-\frac{b}{2a}\qquad\qquad y_v=f(x_v)$$ O ponto $(x_v,y_v)$ é o **vértice** (onde a curva muda de sentido). Sempre que a parábola tiver raízes reais $r_1$ e $r_2$ (resolvendo $ax^2+bx+c=0$), a simetria garante que o vértice fica bem no meio delas: $x_v=\dfrac{r_1+r_2}{2}$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola x ao quadrado menos 6x mais 5 com vértice em (3, -4) e raízes 1 e 5.",
            caption: "Vértice em (3, −4), exatamente na metade entre as raízes 1 e 5.",
            x: [-1, 7],
            y: [-5, 6],
            curves: [{ f: (x) => x * x - 6 * x + 5, label: "y = x² − 6x + 5", color: 1 }],
            points: [
              { x: 3, y: -4, label: "vértice" },
              { x: 1, y: 0 },
              { x: 5, y: 0 },
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Encontrando o vértice da parábola",
          open: true,
          statement: r`Ache o vértice de $y=x^2-6x+5$ e diga se ele é um ponto de máximo ou de mínimo.`,
          understand: r`Para localizar o vértice, identificamos os coeficientes $a$ e $b$, calculamos $x_v=-\frac{b}{2a}$ e depois jogamos esse valor na função para achar a altura $y_v$.`,
          steps: [
            r`**Leia os coeficientes** de $ax^2+bx+c$: aqui $a=1$, $b=-6$ e $c=5$. Como $a=1>0$, a concavidade é para cima e o vértice é um ponto de **mínimo**.`,
            r`**Calcule $x_v$** tomando cuidado com o sinal negativo de $b$: $$x_v=-\frac{-6}{2\cdot 1}=\frac{6}{2}=3.$$`,
            r`**Calcule $y_v=f(3)$** substituindo $x=3$ na fórmula: $$y_v=3^2-6\cdot 3+5=9-18+5=-4.$$`,
          ],
          answer: r`$(3,-4)$, um ponto de mínimo`,
          pitfalls: [
            r`Esquecer o sinal de menos da fórmula $x_v=-\dfrac{b}{2a}$ quando $b$ já é negativo: $-(-6)=+6$, e não $-6$.`,
          ],
          takeaway: r`Em problemas de "maior área", "menor custo" ou "lucro máximo" com função quadrática, a resposta está sempre no vértice $(x_v,y_v)$: $x_v$ diz **onde** ocorre e $y_v$ diz **quanto** vale.`,
        },
        {
          type: "checkpoint",
          question: r`Para a parábola $f(x)=-2x^2+8x+1$, qual é o vértice e o que ele representa?`,
          options: [
            {
              label: r`$(2,9)$, um ponto de máximo`,
              correct: true,
              feedback: r`Perfeito! Aqui $a=-2<0$ (boca para baixo, logo máximo), $x_v=-\dfrac{8}{2(-2)}=2$ e $y_v=-2(4)+8(2)+1=9$.`,
            },
            {
              label: r`$(-2,-23)$, um ponto de máximo`,
              feedback: r`Quase: a concavidade está certa, mas atenção ao sinal de $x_v$: como $a=-2$, temos $-\dfrac{8}{2(-2)}=\dfrac{-8}{-4}=+2$.`,
            },
            {
              label: r`$(2,9)$, um ponto de mínimo`,
              feedback: r`As coordenadas $(2,9)$ estão certas, mas como $a=-2<0$, a parábola abre para baixo, então $(2,9)$ é o ponto mais alto (**máximo**).`,
            },
          ],
        },
      ],
    },
    {
      id: "composicao-e-inversa",
      title: "Domínio, composição e inversa",
      blocks: [
        {
          type: "text",
          text: r`Além de trabalhar com uma função isolada, no Pré-Cálculo você precisa saber **onde** ela pode ser calculada (domínio), como **encadear** duas funções (composição) e como **desfazer** uma função (inversa).`,
        },
        {
          type: "recipe",
          title: "1. Domínio: quem pode entrar na função",
          steps: [
            r`**Denominadores:** não podemos dividir por zero, então exija $\text{denominador}\ne 0$.`,
            r`**Raízes de índice par** ($\sqrt{\phantom{x}}, \sqrt[4]{\phantom{x}}$): dentro dos reais não existe raiz par de número negativo, então exija $\text{radicando}\ge 0$.`,
            r`**Logaritmos** ($\log_a(\dots)$): o argumento precisa ser estritamente positivo, então exija $\text{argumento}>0$.`,
          ],
        },
        {
          type: "text",
          text: r`**2. Composição de funções:** escrever $f(g(x))$ (também denotado $(f\circ g)(x)$) significa usar a saída de $g$ como entrada de $f$. A regra é simples: **calcule sempre de dentro para fora** — primeiro $g(x)$, depois aplique $f$ nesse resultado.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — A ordem na composição importa",
          open: true,
          statement: r`Com $f(x)=2x+1$ e $g(x)=x^2$, calcule $f(g(2))$ e $g(f(2))$.`,
          understand: r`Embora as funções sejam as mesmas, a ordem de aplicação muda: em $f(g(2))$, $g$ age primeiro sobre o $2$; em $g(f(2))$, quem age primeiro é $f$.`,
          steps: [
            r`**Para $f(g(2))$:** comece pelo miolo $g(2)=2^2=4$. Agora jogue esse $4$ dentro de $f$: $$f(g(2))=f(4)=2\cdot 4+1=9.$$`,
            r`**Para $g(f(2))$:** comece pelo miolo $f(2)=2\cdot 2+1=5$. Agora jogue esse $5$ dentro de $g$: $$g(f(2))=g(5)=5^2=25.$$`,
          ],
          answer: r`$f(g(2))=9$ e $g(f(2))=25$`,
          takeaway: r`Em geral, $f(g(x))\ne g(f(x))$ — nunca inverta a ordem de dentro para fora.`,
        },
        {
          type: "intuition",
          title: "3. Função inversa: fazendo o caminho de volta",
          text: r`A inversa $f^{-1}$ desfaz o que $f$ fez: se $f(2)=9$, então $f^{-1}(9)=2$. Para essa volta não ficar ambígua (com dois $x$ diferentes levando ao mesmo $y$), $f$ precisa ser **injetora** — cada saída vem de uma única entrada. Quando não é o caso, como em $x^2$, restringimos o domínio (por exemplo, $x\ge 0$) para garantir a volta única.`,
        },
        {
          type: "recipe",
          title: "Como encontrar a fórmula de f⁻¹(x)",
          steps: [
            r`Escreva $y=f(x)$.`,
            r`Isole $x$ em função de $y$. Se aparecer uma raiz ($\pm\sqrt{\phantom{x}}$), use o domínio de $f$ para decidir o sinal certo.`,
            r`Troque as letras ($x$ por $f^{-1}(x)$ e $y$ por $x$).`,
          ],
        },
        {
          type: "warning",
          text: r`Não confunda $f^{-1}(x)$ (**função inversa**, que desfaz a regra de $f$) com $(f(x))^{-1}=\dfrac{1}{f(x)}$ (**inverso multiplicativo**)! Por exemplo, para $f(x)=2x$, $f^{-1}(x)=\dfrac{x}{2}$, e não $\dfrac{1}{2x}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Achando a inversa com restrição de domínio",
          open: true,
          statement: r`Encontre a inversa de $f(x)=x^2+1$, considerando o domínio restrito $x\ge 0$.`,
          understand: r`Sem restrição, $x^2+1$ daria o mesmo resultado para $x=2$ e $x=-2$. Com $x\ge 0$, ela fica injetora e podemos isolar $x$ escolhendo o sinal positivo da raiz.`,
          steps: [
            r`**Troque $f(x)$ por $y$:** $y=x^2+1$. Como $x^2\ge 0$, as saídas $y$ satisfazem $y\ge 1$.`,
            r`**Isole $x$:** $$x^2=y-1 \implies x=\pm\sqrt{y-1}.$$ Como o domínio original exige $x\ge 0$, ficamos apenas com $x=\sqrt{y-1}$.`,
            r`**Troque as variáveis:** $$f^{-1}(x)=\sqrt{x-1}, \quad\text{para } x\ge 1.$$`,
          ],
          answer: r`$f^{-1}(x)=\sqrt{x-1}$, com $x\ge 1$`,
          takeaway: r`O domínio da inversa $f^{-1}$ é exatamente a imagem (o conjunto das saídas) da função original $f$.`,
        },
      ],
    },
    {
      id: "simetrias",
      title: "Funções pares e ímpares",
      blocks: [
        {
          type: "text",
          text: r`Antes de esboçar um gráfico ou fazer contas longas, vale checar o que acontece quando você troca $x$ por $-x$. Algumas funções têm simetrias bem limpas que reduzem o trabalho pela metade.`,
        },
        {
          type: "compare",
          title: "Função par vs. Função ímpar",
          left: {
            label: "Função par: f(−x) = f(x)",
            tone: "neutral",
            items: [
              r`Trocar $x$ por $-x$ devolve **exatamente a mesma saída**.`,
              r`O gráfico é espelhado em relação ao **eixo $y$**.`,
              r`Exemplos clássicos: $x^2$, $x^4$, $|x|$, $\cos x$.`,
            ],
          },
          right: {
            label: "Função ímpar: f(−x) = −f(x)",
            tone: "neutral",
            items: [
              r`Trocar $x$ por $-x$ **inverte o sinal** da saída.`,
              r`O gráfico é simétrico em relação à **origem** (gire $180^\circ$ e ele coincide consigo mesmo).`,
              r`Exemplos clássicos: $x$, $x^3$, $x^3-x$, $\sen x$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`A maioria das funções **não é par nem ímpar**! Basta que $f(-x)$ seja diferente tanto de $f(x)$ quanto de $-f(x)$ (como em $f(x)=x^2+x$ ou $f(x)=2x+1$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Testando paridade passo a passo",
          open: true,
          statement: r`$f(x)=x^3-x$ é par, ímpar ou nenhuma?`,
          understand: r`O teste é sempre algébrico: substituímos todo $x$ por $(-x)$ (com parênteses!) e comparamos o resultado com $f(x)$ e com $-f(x)$.`,
          steps: [
            r`**Calcule $f(-x)$ usando parênteses:** $$f(-x)=(-x)^3-(-x).$$`,
            r`**Simplifique os sinais:** como potência ímpar mantém o sinal negativo, $(-x)^3=-x^3$; e $-(-x)=+x$. Logo: $$f(-x)=-x^3+x.$$`,
            r`**Compare com $f(x)$ e $-f(x)$:** colocando $-1$ em evidência, vemos que $$-x^3+x=-(x^3-x)=-f(x).$$`,
          ],
          answer: r`Ímpar`,
          pitfalls: [
            r`Esquecer os parênteses em $(-x)^2$: sem parênteses, muita gente escreve $-x^2$ por engano, quando o correto é $(-x)^2=+x^2$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`A função $h(x)=x^2+3x$ é par, ímpar ou nenhuma das duas?`,
          options: [
            {
              label: r`Par, porque o termo de maior grau é $x^2$`,
              feedback: r`Cuidado! Não basta olhar só o maior expoente: calculando $h(-x)=(-x)^2+3(-x)=x^2-3x$, o resultado é diferente de $h(x)=x^2+3x$.`,
            },
            {
              label: r`Ímpar, porque aparece o termo $3x$`,
              feedback: r`Também não: para ser ímpar precisaria dar $-h(x)=-x^2-3x$, mas $h(-x)=x^2-3x$ tem sinal diferente no $x^2$.`,
            },
            {
              label: r`Nenhuma das duas`,
              correct: true,
              feedback: r`Exato! Como $h(-x)=x^2-3x$ não é igual a $h(x)=x^2+3x$ nem a $-h(x)=-x^2-3x$, a função não tem nenhuma das duas simetrias.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a reta que passa por $(-1,5)$ e $(2,-1)$.`,
        hint: r`Comece pela inclinação.`,
        steps: [
          r`$m=\dfrac{-1-5}{2-(-1)}=-2$.`,
          r`$y-5=-2(x+1)$.`,
        ],
        answer: r`$y=-2x+3$`,
      },
      {
        statement: r`Ache o vértice de $y=-x^2+4x+1$.`,
        hint: r`$x_v=-\frac{b}{2a}$.`,
        steps: [
          r`$x_v=-\dfrac{4}{-2}=2$.`,
          r`$y_v=-4+8+1=5$.`,
        ],
        answer: r`$(2,5)$, um máximo`,
      },
      {
        statement: r`Com $f(x)=3x-2$, resolva $f(x)=10$ e calcule $f(f(1))$.`,
        hint: r`Para a segunda parte, calcule $f(1)$ primeiro.`,
        steps: [
          r`$3x-2=10$ dá $x=4$.`,
          r`$f(1)=1$, e $f(1)=1$ de novo.`,
        ],
        answer: r`$x=4$; $f(f(1))=1$`,
      },
      {
        statement: r`Qual é o domínio de $f(x)=\dfrac{1}{x^2-4}$?`,
        hint: r`O denominador não pode zerar.`,
        steps: [r`$x^2-4=0$ em $x=\pm2$.`],
        answer: r`Todos os reais menos $-2$ e $2$`,
      },
    ],
    [
      {
        statement: r`Encontre a inversa de $f(x)=\dfrac{x+3}{2}$.`,
        hint: r`Isole $x$ em $y=\frac{x+3}{2}$.`,
        steps: [r`$2y=x+3$, logo $x=2y-3$.`],
        answer: r`$f^{-1}(x)=2x-3$`,
      },
      {
        statement: r`Qual é o domínio de $f(x)=\sqrt{x^2-9}$?`,
        hint: r`É preciso $x^2\ge 9$.`,
        steps: [r`$x^2\ge9$ quando $x\le-3$ ou $x\ge3$.`],
        answer: r`$(-\infty,-3]\cup[3,+\infty)$`,
      },
      {
        statement: r`Ache a função quadrática com raízes $1$ e $5$ que passa por $(0,10)$.`,
        hint: r`Escreva $f(x)=a(x-1)(x-5)$.`,
        steps: [
          r`$f(0)=a\cdot5=10$, logo $a=2$.`,
          r`$2(x-1)(x-5)=2x^2-12x+10$.`,
        ],
        answer: r`$f(x)=2x^2-12x+10$`,
      },
    ],
    [
      {
        statement: r`Entre os retângulos de perímetro $40$, qual tem a maior área?`,
        hint: r`Com lados $x$ e $20-x$, a área é uma parábola.`,
        steps: [
          r`$A(x)=x(20-x)=-x^2+20x$.`,
          r`Vértice em $x=10$: $A=10\cdot10$.`,
        ],
        answer: r`O quadrado de lado $10$, com área $100$`,
      },
      {
        statement: r`Ache a inversa de $f(x)=x^2-2x$, com $x\ge1$.`,
        hint: r`Complete o quadrado: $x^2-2x=(x-1)^2-1$.`,
        steps: [
          r`$y=(x-1)^2-1$, logo $(x-1)^2=y+1$.`,
          r`Como $x\ge1$, $x-1=\sqrt{y+1}$.`,
        ],
        answer: r`$f^{-1}(x)=1+\sqrt{x+1}$, com $x\ge-1$`,
      },
      {
        statement: r`Classifique como par, ímpar ou nenhuma: $f(x)=x^3-x$, $g(x)=x^4+x^2$ e $h(x)=x^2+x$.`,
        hint: r`Calcule cada uma em $-x$.`,
        steps: [
          r`$f(-x)=-x^3+x=-f(x)$.`,
          r`$g(-x)=x^4+x^2=g(x)$.`,
          r`$h(-x)=x^2-x$, que não é $h(x)$ nem $-h(x)$.`,
        ],
        answer: r`$f$ é ímpar, $g$ é par e $h$ não é nenhuma`,
      },
    ],
    [
      {
        statement: r`Para quais $m$ a reta $y=mx$ toca a parábola $y=x^2+1$ em um único ponto?`,
        hint: r`Iguale e exija $\Delta=0$.`,
        steps: [
          r`$x^2+1=mx$, isto é, $x^2-mx+1=0$.`,
          r`Um único ponto quando $\Delta=m^2-4=0$.`,
        ],
        answer: r`$m=2$ ou $m=-2$`,
      },
      {
        statement: r`Sabendo que $f(x+1)=x^2+3x$ para todo $x$, ache $f(x)$.`,
        hint: r`Chame $t=x+1$, ou seja, $x=t-1$.`,
        steps: [
          r`$f(t)=(t-1)^2+3(t-1)=t^2-2t+1+3t-3$.`,
          r`$f(t)=t^2+t-2$. Troque $t$ por $x$.`,
        ],
        answer: r`$f(x)=x^2+x-2$`,
      },
      {
        statement: r`Uma loja vende $100-2p$ unidades por dia ao preço $p$, e cada unidade custa $10$. Qual preço dá o maior lucro, e quanto é esse lucro?`,
        hint: r`Lucro é $(p-10)$ vezes a quantidade vendida.`,
        steps: [
          r`$L(p)=(p-10)(100-2p)$, uma parábola para baixo com raízes $10$ e $50$.`,
          r`O vértice fica no meio: $p=30$.`,
          r`$L(30)=20\cdot40$.`,
        ],
        answer: r`Preço $30$, com lucro $800$`,
      },
    ],
  ],
  moreTopics: [],
};
