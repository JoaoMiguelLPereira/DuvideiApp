import type { Lesson } from "../types";

const r = String.raw;

export const teoremaDoValorMedio: Lesson = {
  slug: "teorema-do-valor-medio",
  title: "Teorema do Valor Médio",
  summary:
    "Do radar de velocidade média ao Teorema de Rolle e ao Teorema do Valor Médio: como conferir hipóteses, achar o ponto c e usar o TVM para provar desigualdades e contar raízes.",
  goals: [
    "Entender a ligação entre taxa média (secante) e taxa instantânea (tangente)",
    "Conferir as hipóteses de continuidade e derivabilidade antes de aplicar Rolle ou o TVM",
    "Calcular o ponto c garantido pelos teoremas dentro do intervalo aberto",
    "Usar o TVM e Rolle para provar desigualdades, garantir funções constantes e contar raízes",
  ],
  sections: [
    {
      id: "ideia-central",
      title: "Da velocidade média ao velocímetro",
      blocks: [
        {
          type: "text",
          text: r`Imagine uma viagem de carro de $200\text{ km}$ feita em exatamente $2\text{ horas}$. Sua velocidade média foi de $100\text{ km/h}$. Pergunta rápida: em algum instante do trajeto o velocímetro precisou marcar **exatamente** $100\text{ km/h}$? Se o movimento é contínuo e suave (sem teletransporte nem saltos bruscos de velocidade), sim — não dá para viajar o tempo todo abaixo da média nem o tempo todo acima dela e fechar a conta em $100\text{ km/h}$.`,
        },
        {
          type: "intuition",
          title: "O que o TVM realmente faz",
          text: r`O **Teorema do Valor Médio (TVM)** transforma uma informação **global** sobre o intervalo — o quanto a função variou de $a$ até $b$ — em uma informação **local**: a derivada $f'(c)$ em algum ponto $c$ lá no meio. É essa ponte entre variação total e derivada que permite provar desigualdades, garantir que duas primitivas diferem por uma constante e até contar raízes de equações que você não sabe resolver.`,
        },
        {
          type: "recipe",
          title: "O caminho desta aula",
          steps: [
            r`**Caso especial (Rolle):** quando a função começa e termina na mesma altura ($f(a)=f(b)$), a taxa média é zero e existe uma tangente horizontal.`,
            r`**Caso geral (TVM):** para quaisquer alturas $f(a)$ e $f(b)$, existe uma tangente paralela à reta secante que liga as pontas.`,
            r`**Aplicações de prova:** usar $f(b)-f(a)=f'(c)(b-a)$ e Rolle para deduzir comportamento de funções sem precisar resolvê-las explicitamente.`,
          ],
        },
      ],
    },
    {
      id: "rolle",
      title: "Teorema de Rolle",
      blocks: [
        {
          type: "text",
          text: r`Antes de lidar com qualquer inclinação, vale olhar para o caso mais simples: uma função que sai de uma altura e volta exatamente para a mesma altura. Se você sobe uma montanha e volta para a mesma altitude sem quebrar a trilha nem passar por quinas pontudas, em algum lugar lá em cima (ou num vale) você parou de subir para começar a descer — ali a inclinação é zero.`,
        },
        {
          type: "formula",
          title: "Teorema de Rolle",
          text: r`Se $f$ é **contínua** no intervalo fechado $[a,b]$, **derivável** no intervalo aberto $(a,b)$ e $f(a)=f(b)$, então existe pelo menos um $c\in(a,b)$ tal que $$f'(c)=0.$$`,
        },
        {
          type: "list",
          items: [
            r`**Contínua em $[a,b]$:** o gráfico não tem saltos nem buracos em nenhum ponto, inclusive nos extremos $a$ e $b$.`,
            r`**Derivável em $(a,b)$:** o gráfico é suave por dentro do intervalo — sem bicos nem tangentes verticais.`,
            r`**$f(a)=f(b)$:** as pontas estão na mesma altura (não precisa ser altura zero; basta que sejam iguais!).`,
          ],
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola que sai de zero em x igual a 0, sobe até 4 em x igual a 2 e volta a zero em x igual a 4.",
            caption: r`$f(x)=4x-x^2$ em $[0,4]$: $f(0)=f(4)=0$ e a tangente é horizontal em $c=2$.`,
            x: [-0.5, 4.5],
            y: [-1, 5],
            curves: [
              { f: (x) => 4 * x - x * x, label: "f(x) = 4x − x²", color: 1 },
              { f: () => 4, label: "tangente em c = 2", color: 2, dashed: true },
            ],
            points: [
              { x: 0, y: 0, label: "a" },
              { x: 4, y: 0, label: "b" },
              { x: 2, y: 4, label: "c" },
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Conferindo Rolle e achando c",
          open: true,
          statement: r`Verifique se $f(x)=x^3-4x$ satisfaz as hipóteses do Teorema de Rolle no intervalo $[0,2]$ e encontre todos os valores de $c\in(0,2)$ garantidos pelo teorema.`,
          understand: r`Não basta derivar e igualar a zero: primeiro precisamos checar as três hipóteses (continuidade, derivabilidade e $f(a)=f(b)$) e, no fim, manter apenas as soluções que caem dentro do intervalo aberto $(0,2)$.`,
          steps: [
            r`**Continuidade e derivabilidade:** como $f(x)=x^3-4x$ é um polinômio, ela é contínua e derivável em todo $\mathbb R$. Em particular, é contínua em $[0,2]$ e derivável em $(0,2)$.`,
            r`**Mesma altura nos extremos:** calculamos $f(0)=0^3-4\cdot0=0$ e $f(2)=2^3-4\cdot2=8-8=0$. Logo $f(0)=f(2)$ e as três hipóteses estão satisfeitas.`,
            r`**Resolva $f'(c)=0$:** derivando, $f'(x)=3x^2-4$. Igualando a zero: $$3c^2-4=0 \implies c^2=\frac{4}{3} \implies c=\pm\frac{2}{\sqrt{3}}.$$`,
            r`**Filtre pelo intervalo aberto $(0,2)$:** como $\dfrac{2}{\sqrt{3}}\approx 1{,}15$ está entre $0$ e $2$, enquanto $-\dfrac{2}{\sqrt{3}}<0$ fica fora do intervalo, ficamos apenas com $c=\dfrac{2}{\sqrt{3}}$.`,
          ],
          answer: r`As hipóteses valem e $c=\dfrac{2}{\sqrt{3}}\in(0,2)$`,
          pitfalls: [
            r`Entregar as duas raízes ($\pm\frac{2}{\sqrt{3}}$) sem testar se ambas pertencem ao intervalo aberto $(0,2)$.`,
            r`Achar que $f(a)$ e $f(b)$ precisam valer $0$: qualquer altura igual serve (ex.: $f(a)=f(b)=5$).`,
          ],
          takeaway: r`Em questões de Rolle, confira as três hipóteses na ordem e só aceite $c$ que esteja estritamente dentro de $(a,b)$.`,
        },
        {
          type: "warning",
          text: r`As hipóteses importam de verdade. A função $f(x)=|x|$ em $[-1,1]$ é contínua e tem $f(-1)=1=f(1)$, mas nunca tem $f'=0$ ($f'=-1$ à esquerda e $+1$ à direita): ela não é derivável em $x=0$ (tem um bico), então Rolle não se aplica.`,
        },
        {
          type: "checkpoint",
          question: r`A função $f(x)=|x|$ em $[-1,1]$ satisfaz $f(-1)=f(1)=1$, mas não existe $c\in(-1,1)$ com $f'(c)=0$. Por que isso não contradiz o Teorema de Rolle?`,
          options: [
            {
              label: r`Porque $f$ não é contínua em $x=0$`,
              feedback: r`A função módulo é contínua em $x=0$ (o gráfico não tem salto nem buraco nesse ponto). O que falha lá é a suavidade: existe um bico.`,
            },
            {
              label: r`Porque $f$ não é derivável em $x=0$`,
              correct: true,
              feedback: r`Exato! Em $x=0$, a derivada à esquerda vale $-1$ e à direita vale $+1$. Como $f$ falha na derivabilidade dentro de $(-1,1)$, o Teorema de Rolle não se aplica.`,
            },
            {
              label: r`Porque $f(-1)$ e $f(1)$ valem $1$ em vez de $0$`,
              feedback: r`Rolle não exige que as extremidades valham zero — basta que sejam iguais entre si ($f(a)=f(b)$). O problema aqui é o bico em $x=0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "tvm",
      title: "O Teorema do Valor Médio",
      blocks: [
        {
          type: "text",
          text: r`E quando $f(a)$ e $f(b)$ estão em alturas diferentes? Se você inclinar o desenho do Teorema de Rolle, a ideia continua idêntica: em vez de uma tangente horizontal, você ganha uma tangente **paralela** à linha reta que liga o ponto inicial ao ponto final.`,
        },
        {
          type: "formula",
          title: "Teorema do Valor Médio (Lagrange)",
          text: r`Se $f$ é **contínua** em $[a,b]$ e **derivável** em $(a,b)$, então existe pelo menos um $c\in(a,b)$ tal que $$f'(c)=\frac{f(b)-f(a)}{b-a}.$$`,
        },
        {
          type: "intuition",
          title: "Secante vs. Tangente",
          text: r`O quociente $\dfrac{f(b)-f(a)}{b-a}$ é a inclinação da **reta secante** que liga $(a,f(a))$ a $(b,f(b))$ — a taxa média de variação no intervalo. Já $f'(c)$ é a inclinação da **reta tangente** no ponto $(c,f(c))$. O TVM garante que em algum ponto do caminho a tangente tem a mesma inclinação da secante. Quando $f(a)=f(b)$, a secante tem inclinação $0$ e voltamos exatamente ao Teorema de Rolle.`,
        },
        {
          type: "recipe",
          title: "Passo a passo para achar o c do TVM",
          steps: [
            r`**Confira as hipóteses:** $f$ é contínua em $[a,b]$ e derivável em $(a,b)$? Fique atento a divisões por zero, raízes pares no zero e bicos (módulos).`,
            r`**Calcule a inclinação da secante:** encontre o número $m=\dfrac{f(b)-f(a)}{b-a}$.`,
            r`**Iguale à derivada:** monte a equação $f'(c)=m$ e resolva para $c$.`,
            r`**Filtre pelo intervalo aberto:** aceite somente os valores de $c$ que pertencem a $(a,b)$ (descarte raízes fora do intervalo ou iguais às pontas $a$ e $b$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando c em um polinômio",
          open: true,
          statement: r`Verifique as hipóteses do TVM para $f(x)=x^2$ em $[1,3]$ e encontre o ponto $c\in(1,3)$.`,
          understand: r`Queremos descobrir em qual ponto do intervalo $(1,3)$ a reta tangente à parábola $y=x^2$ fica paralela à reta secante que liga $(1,1)$ a $(3,9)$.`,
          steps: [
            r`**Confira as hipóteses:** $f(x)=x^2$ é um polinômio, logo é contínua em $[1,3]$ e derivável em $(1,3)$.`,
            r`**Calcule a inclinação da secante:** com $f(1)=1^2=1$ e $f(3)=3^2=9$, temos $$\frac{f(3)-f(1)}{3-1}=\frac{9-1}{2}=\frac{8}{2}=4.$$`,
            r`**Iguale $f'(c)$ à secante:** como $f'(x)=2x$, resolvemos $$f'(c)=4 \implies 2c=4 \implies c=2.$$`,
            r`**Confira o intervalo:** $2\in(1,3)$, então $c=2$ é o ponto garantido pelo teorema.`,
          ],
          answer: r`$c=2$`,
          takeaway: r`Para toda função quadrática, o ponto $c$ do TVM cai exatamente no ponto médio $\dfrac{a+b}{2}$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola y igual a x ao quadrado, com a reta secante de x igual a 1 a x igual a 3 e a tangente paralela em x igual a 2.",
            caption: r`A secante de $(1,1)$ a $(3,9)$ e a tangente em $c=2$ têm a mesma inclinação, $4$.`,
            x: [0, 3.5],
            y: [-1, 12],
            curves: [
              { f: (x) => x * x, label: "f(x) = x²", color: 1 },
              { f: (x) => 4 * x - 3, label: "secante", color: 2, dashed: true },
              { f: (x) => 4 * x - 4, label: "tangente em c = 2", color: 3, dashed: true },
            ],
            points: [
              { x: 1, y: 1 },
              { x: 3, y: 9 },
              { x: 2, y: 4, label: "c" },
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — TVM com raiz quadrada (checando domínio)",
          open: true,
          statement: r`Ache o valor de $c$ garantido pelo TVM para $f(x)=\sqrt{x+3}$ no intervalo $[1,6]$.`,
          understand: r`Quando há raiz quadrada, precisamos garantir que o radicando não fica negativo no intervalo fechado e não zera no intervalo aberto (onde a derivada explode).`,
          steps: [
            r`**Confira as hipóteses:** em $[1,6]$, temos $x+3\ge 4>0$, então $f$ é contínua em $[1,6]$ e derivável em $(1,6)$, com $f'(x)=\dfrac{1}{2\sqrt{x+3}}$.`,
            r`**Calcule a secante:** $f(1)=\sqrt{4}=2$ e $f(6)=\sqrt{9}=3$. Logo $$\frac{f(6)-f(1)}{6-1}=\frac{3-2}{5}=\frac{1}{5}.$$`,
            r`**Resolva $f'(c)=\dfrac{1}{5}$:** $$\frac{1}{2\sqrt{c+3}}=\frac{1}{5} \implies 2\sqrt{c+3}=5 \implies \sqrt{c+3}=\frac{5}{2}.$$ Elevando ao quadrado: $$c+3=\frac{25}{4} \implies c=\frac{25}{4}-3=\frac{13}{4}=3{,}25.$$`,
            r`**Confira o intervalo:** $3{,}25\in(1,6)$, logo o valor é válido.`,
          ],
          answer: r`$c=\dfrac{13}{4}$`,
        },
        {
          type: "compare",
          title: "Hipóteses do TVM: quando vale vs. quando falha",
          left: {
            label: "O TVM se aplica",
            tone: "good",
            items: [
              r`Polinômios, $\sen x$, $\cos x$ e $e^x$ em qualquer intervalo $[a,b]$.`,
              r`$f(x)=\sqrt{x}$ em $[0,4]$: é contínua em $[0,4]$ e derivável em $(0,4)$ — a ponta $x=0$ não precisa ter derivada!`,
              r`$f(x)=\dfrac{1}{x}$ em $[1,3]$: a descontinuidade em $x=0$ está fora do intervalo.`,
            ],
          },
          right: {
            label: "O TVM NÃO garante o ponto c",
            tone: "bad",
            items: [
              r`$f(x)=\dfrac{1}{x}$ em $[-1,1]$: não é contínua em $x=0\in[-1,1]$.`,
              r`$f(x)=x^{2/3}$ em $[-1,1]$: é contínua em $[-1,1]$, mas $f'(x)=\dfrac{2}{3x^{1/3}}$ não existe em $x=0\in(-1,1)$.`,
              r`$f(x)=|x-2|$ em $[0,5]$: tem um bico em $x=2\in(0,5)$.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Para $f(x)=\sqrt{x}$ no intervalo $[0,4]$, o Teorema do Valor Médio pode ser aplicado?`,
          options: [
            {
              label: r`Não, porque $f'(0)$ não existe`,
              feedback: r`Cuidado com essa pegadinha! O TVM só exige derivabilidade no intervalo **aberto** $(0,4)$. Na ponta $x=0$, basta que a função seja contínua, e $\sqrt{x}$ é contínua em $[0,4]$.`,
            },
            {
              label: r`Sim, porque $f$ é contínua em $[0,4]$ e derivável em $(0,4)$`,
              correct: true,
              feedback: r`Perfeito! A derivabilidade só é cobrada nos pontos internos $(0,4)$, onde $f'(x)=\dfrac{1}{2\sqrt{x}}$ existe normalmente. Inclusive, $c=1\in(0,4)$ satisfaz $f'(1)=\frac{1}{2}=\frac{2-0}{4-0}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "consequencias",
      title: "O que o TVM garante",
      blocks: [
        {
          type: "text",
          text: r`Na hora da prova, muitas questões **não** pedem para você calcular o número $c$. Em vez disso, elas usam o TVM e o Teorema de Rolle como ferramentas para provar propriedades gerais de uma função. Para isso, vale escrever a equação do TVM sem fração:`,
        },
        {
          type: "formula",
          title: "TVM na forma de variação (a mais usada em demonstrações)",
          text: r`$$f(b)-f(a)=f'(c)\,(b-a), \quad \text{para algum } c \text{ entre } a \text{ e } b.$$`,
        },
        {
          type: "list",
          items: [
            r`**Derivada zero $\implies$ função constante:** se $f'(x)=0$ em todo um intervalo, então para quaisquer $a<b$ vale $f(b)-f(a)=0\cdot(b-a)=0$, logo $f(b)=f(a)$. É daqui que nasce a constante "$+C$" das integrais: se $F'(x)=G'(x)$, então $(F-G)'=0$, logo $F$ e $G$ diferem por uma constante.`,
            r`**Sinal da derivada $\implies$ crescimento e decrescimento:** se $f'(x)>0$ no intervalo, então para $x_1<x_2$ temos $f(x_2)-f(x_1)=f'(c)(x_2-x_1)>0$, logo $f$ é crescente (e se $f'<0$, decrescente).`,
            r`**Estimativas e desigualdades:** se a derivada é limitada ($|f'(x)|\le M$), a variação da função também é: $|f(b)-f(a)|\le M\,|b-a|$.`,
            r`**Contar raízes (TVI + Rolle):** entre duas raízes quaisquer de $f$ existe pelo menos uma raiz de $f'$ (pelo Teorema de Rolle). Logo, se $f'$ nunca zera, $f$ tem **no máximo uma** raiz; se $f'$ tem $k$ raízes, $f$ tem no máximo $k+1$ raízes.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Provando uma desigualdade com o TVM",
          open: true,
          statement: r`Mostre que $|\sen a-\sen b|\le|a-b|$ para quaisquer números reais $a$ e $b$.`,
          understand: r`A expressão $\sen a-\sen b$ é a diferença dos valores da função $f(x)=\sen x$ em dois pontos. Isso é a cara do TVM na forma $f(a)-f(b)=f'(c)(a-b)$.`,
          steps: [
            r`**Trate o caso trivial $a=b$:** se $a=b$, os dois lados valem $0$ e a desigualdade $0\le 0$ é verdadeira.`,
            r`**Aplique o TVM quando $a\ne b$:** a função $f(x)=\sen x$ é contínua e derivável em todo $\mathbb R$, com $f'(x)=\cos x$. Pelo TVM no intervalo entre $a$ e $b$, existe $c$ entre $a$ e $b$ tal que $$\sen a-\sen b=\cos c\,(a-b).$$`,
            r`**Tire o módulo e limite a derivada:** aplicando o módulo dos dois lados e usando que $|\cos c|\le 1$ para qualquer real $c$, temos $$|\sen a-\sen b|=|\cos c|\,|a-b|\le 1\cdot|a-b|=|a-b|.$$`,
          ],
          answer: r`$|\sen a-\sen b|\le|a-b|$ para todos $a,b\in\mathbb R$`,
          takeaway: r`Viu $|f(a)-f(b)|$ limitado por algo vezes $|a-b|$? Aplique o TVM a $f$ e limite $|f'(c)|$.`,
        },
        {
          type: "recipe",
          title: "Receita de prova: mostrar que uma equação tem exatamente 1 raiz",
          steps: [
            r`**Existência (TVI):** encontre dois pontos $a$ e $b$ onde $f(a)$ e $f(b)$ têm sinais opostos. Como $f$ é contínua, o Teorema do Valor Intermediário garante **pelo menos uma** raiz em $(a,b)$.`,
            r`**Unicidade (Rolle):** suponha por absurdo que existam duas raízes $r_1<r_2$. Pelo Teorema de Rolle em $[r_1,r_2]$, existiria $c$ com $f'(c)=0$. Mostre que $f'(x)$ nunca zera (ex.: $f'(x)>0$ sempre) e conclua que há **no máximo uma** raiz.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Contando raízes com TVI + Rolle",
          open: true,
          statement: r`Mostre que a equação $x^5+2x-1=0$ possui exatamente uma raiz real.`,
          understand: r`Provar "exatamente uma raiz" exige duas partes: garantir que existe pelo menos uma (com o TVI) e garantir que não pode haver duas ou mais (com Rolle).`,
          steps: [
            r`**Defina a função:** seja $f(x)=x^5+2x-1$, que é polinômio, logo contínua e derivável em todo $\mathbb R$.`,
            r`**Existência pelo TVI:** calculamos $f(0)=0+0-1=-1<0$ e $f(1)=1+2-1=2>0$. Como $f$ é contínua e muda de sinal entre $0$ e $1$, pelo Teorema do Valor Intermediário existe pelo menos uma raiz real em $(0,1)$.`,
            r`**Unicidade por Rolle:** suponha que existissem duas raízes reais $r_1<r_2$, isto é, $f(r_1)=f(r_2)=0$. Como $f$ satisfaz Rolle em $[r_1,r_2]$, existiria $c\in(r_1,r_2)$ com $f'(c)=0$.`,
            r`**Contradição:** derivando, $f'(x)=5x^4+2$. Como $x^4\ge 0$, temos $f'(x)\ge 2>0$ para todo $x\in\mathbb R$, então $f'(c)$ nunca pode ser zero. Logo é impossível haver duas raízes.`,
          ],
          answer: r`A equação tem exatamente uma raiz real (situada em $(0,1)$)`,
          pitfalls: [
            r`Mostrar apenas que $f'(x)>0$ e concluir que existe uma raiz: derivada positiva só prova que a função é crescente (**no máximo** uma raiz), mas não prova que ela cruza o eixo $x$ (pense em $e^x$, que tem $f'>0$ e zero raízes). O TVI é obrigatório.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se $f$ é derivável em todo $\mathbb R$ e $f'(x)>0$ para todo $x$, quantas raízes reais $f$ pode ter?`,
          options: [
            {
              label: r`Sempre exatamente uma raiz`,
              feedback: r`Quase! $f'(x)>0$ garante que a função só cresce (então não volta para cortar o eixo $x$ uma segunda vez), mas não garante que ela chegue a cortar o eixo alguma vez — por exemplo, $f(x)=e^x$ tem $f'(x)>0$ e nenhuma raiz.`,
            },
            {
              label: r`No máximo uma raiz (zero ou uma)`,
              correct: true,
              feedback: r`Isso mesmo! Pelo Teorema de Rolle, se existissem duas raízes, haveria algum ponto onde $f'(c)=0$, o que é impossível com $f'(x)>0$. Para saber se há uma ou zero, precisaríamos checar sinais (TVI).`,
            },
            {
              label: r`Pode ter duas raízes se mudar de concavidade`,
              feedback: r`Mudar de concavidade não permite cortar o eixo $x$ duas vezes: pelo Teorema de Rolle, entre quaisquer duas raízes de $f$ teria de existir um ponto com $f'(c)=0$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Verifique as hipóteses de Rolle para $f(x)=x^2-4x+3$ em $[1,3]$ e ache o $c$.`,
        hint: r`Calcule $f(1)$ e $f(3)$ e resolva $f'(c)=0$.`,
        steps: [
          r`Polinômio: contínuo e derivável. $f(1)=0$ e $f(3)=0$.`,
          r`$f'(x)=2x-4=0$ dá $c=2\in(1,3)$.`,
        ],
        answer: r`$c=2$`,
      },
      {
        statement: r`Ache o $c$ do TVM para $f(x)=x^3$ em $[0,2]$.`,
        hint: r`Secante: $\frac{f(2)-f(0)}{2}$.`,
        steps: [
          r`Secante: $\dfrac{8-0}{2}=4$.`,
          r`$3c^2=4$, então $c=\dfrac{2}{\sqrt3}\approx1{,}15$ (o $-\frac2{\sqrt3}$ fica fora do intervalo).`,
        ],
        answer: r`$c=\dfrac{2}{\sqrt3}$`,
      },
      {
        statement: r`Para $f(x)=3x+1$ em $[0,5]$, quais pontos $c$ satisfazem o TVM?`,
        hint: r`Uma reta é a própria secante.`,
        steps: [
          r`Secante: $\dfrac{16-1}{5}=3$ e $f'(x)=3$ em todo ponto.`,
        ],
        answer: r`Todo $c\in(0,5)$`,
      },
      {
        statement: r`Por que Rolle não se aplica a $f(x)=\dfrac1x$ em $[-1,1]$?`,
        hint: r`Olhe o que acontece em $x=0$.`,
        steps: [
          r`$f$ não está definida em $x=0$, então não é contínua em $[-1,1]$.`,
          r`Além disso, $f(-1)=-1\ne1=f(1)$.`,
        ],
        answer: r`$f$ não é contínua em $[-1,1]$ (e $f(-1)\ne f(1)$)`,
      },
    ],
    [
      {
        statement: r`Ache o $c$ do TVM para $f(x)=\sqrt x$ em $[1,4]$.`,
        hint: r`$f'(x)=\dfrac{1}{2\sqrt x}$.`,
        steps: [
          r`Secante: $\dfrac{2-1}{4-1}=\dfrac13$.`,
          r`$\dfrac1{2\sqrt c}=\dfrac13$ dá $\sqrt c=\dfrac32$, ou seja, $c=\dfrac94$.`,
        ],
        answer: r`$c=\dfrac94$`,
      },
      {
        statement: r`Aplique Rolle a $f(x)=\sen x$ em $[0,\pi]$.`,
        hint: r`$\sen0=\sen\pi$.`,
        steps: [
          r`$f(0)=f(\pi)=0$, e o seno é contínuo e derivável.`,
          r`$f'(c)=\cos c=0$ em $(0,\pi)$ dá $c=\dfrac\pi2$.`,
        ],
        answer: r`$c=\dfrac\pi2$`,
      },
      {
        statement: r`Aplique Rolle a $f(x)=x^2+2x$ em $[-2,0]$.`,
        hint: r`Confira $f(-2)$ e $f(0)$.`,
        steps: [
          r`$f(-2)=4-4=0$ e $f(0)=0$.`,
          r`$f'(x)=2x+2=0$ dá $c=-1$.`,
        ],
        answer: r`$c=-1$`,
      },
      {
        statement: r`Ache o $c$ do TVM para $f(x)=\ln x$ em $[1,e]$.`,
        hint: r`$\ln1=0$ e $\ln e=1$.`,
        steps: [
          r`Secante: $\dfrac{1-0}{e-1}=\dfrac1{e-1}$.`,
          r`$\dfrac1c=\dfrac1{e-1}$ dá $c=e-1\approx1{,}72$, que está em $(1,e)$.`,
        ],
        answer: r`$c=e-1$`,
      },
    ],
    [
      {
        statement: r`Um carro percorre $200$ km em $2$ horas. Mostre que, em algum instante, o velocímetro marcou exatamente $100$ km/h.`,
        understand: r`A velocidade média é a inclinação da secante do gráfico da posição; a do velocímetro é a derivada.`,
        hint: r`Aplique o TVM à posição $s(t)$ em $[0,2]$.`,
        steps: [
          r`A posição $s(t)$ é contínua e derivável (o carro não teleporta).`,
          r`Pelo TVM, existe $c\in(0,2)$ com $s'(c)=\dfrac{s(2)-s(0)}{2-0}=\dfrac{200}{2}=100$.`,
        ],
        answer: r`Em algum $c\in(0,2)$, $s'(c)=100$ km/h`,
      },
      {
        statement: r`Mostre que $x^3+x-1=0$ tem exatamente uma raiz real.`,
        hint: r`Existência com o Teorema do Valor Intermediário; unicidade com Rolle.`,
        steps: [
          r`$f(x)=x^3+x-1$ tem $f(0)=-1<0$ e $f(1)=1>0$: pelo TVI, há uma raiz em $(0,1)$.`,
          r`Se houvesse duas raízes $r_1<r_2$, Rolle daria $c$ com $f'(c)=0$.`,
          r`Mas $f'(x)=3x^2+1>0$ sempre. Contradição: a raiz é única.`,
        ],
        answer: r`Exatamente uma raiz, e ela está em $(0,1)$`,
        takeaway: r`Para contar raízes: o TVI garante que existe; Rolle limita quantas podem existir.`,
      },
      {
        statement: r`Sabe-se que $f(1)=3$ e que $f'(x)\le2$ para todo $x$. Qual o maior valor possível de $f(4)$?`,
        hint: r`$f(4)-f(1)=f'(c)\cdot(4-1)$.`,
        steps: [
          r`Pelo TVM, $f(4)-f(1)=3f'(c)\le3\cdot2=6$.`,
          r`Logo $f(4)\le9$, e $f(x)=2x+1$ mostra que $9$ é atingido.`,
        ],
        answer: r`$f(4)\le9$`,
      },
      {
        statement: r`Use o TVM para mostrar que $|\cos a-\cos b|\le|a-b|$.`,
        hint: r`A derivada do cosseno é $-\sen x$, e $|\sen x|\le1$.`,
        steps: [
          r`$\cos a-\cos b=-\sen c\,(a-b)$ para algum $c$ entre $a$ e $b$.`,
          r`$|\cos a-\cos b|=|\sen c|\,|a-b|\le|a-b|$.`,
        ],
        answer: r`$|\cos a-\cos b|\le|a-b|$`,
      },
    ],
    [
      {
        statement: r`Mostre que, se $f'(x)=g'(x)$ em todo um intervalo, então $f-g$ é constante nele. Use isso para achar $f$ com $f'(x)=\cos x$ e $f(0)=2$.`,
        hint: r`Aplique o TVM a $h=f-g$.`,
        steps: [
          r`$h'=f'-g'=0$. Para $x_1<x_2$ no intervalo, o TVM dá $h(x_2)-h(x_1)=h'(c)(x_2-x_1)=0$: $h$ é constante.`,
          r`$\sen x$ tem a mesma derivada, então $f(x)=\sen x+C$.`,
          r`$f(0)=C=2$.`,
        ],
        answer: r`$f(x)=\sen x+2$`,
      },
      {
        statement: r`Mostre que $e^x>1+x$ para todo $x>0$.`,
        hint: r`Aplique o TVM a $e^t$ em $[0,x]$.`,
        steps: [
          r`Existe $c\in(0,x)$ com $e^x-e^0=e^c\,(x-0)$.`,
          r`Como $c>0$, $e^c>1$, então $e^x-1=e^c\,x>x$.`,
        ],
        answer: r`$e^x>1+x$ para $x>0$`,
      },
      {
        statement: r`Vale o TVM para $f(x)=|x-1|$ em $[0,3]$? Confira procurando o $c$.`,
        hint: r`Calcule a secante e veja quais valores $f'$ assume.`,
        steps: [
          r`Secante: $\dfrac{f(3)-f(0)}{3}=\dfrac{2-1}{3}=\dfrac13$.`,
          r`$f'(x)=-1$ para $x<1$ e $f'(x)=1$ para $x>1$; em $x=1$ não existe.`,
          r`Nenhum ponto tem $f'(c)=\frac13$. A hipótese que falha é a derivabilidade em $x=1$.`,
        ],
        answer: r`Não: $f$ não é derivável em $x=1$ e nenhum $c$ funciona`,
        pitfalls: [r`Achar que o TVM "falhou": ele só garante o $c$ quando as hipóteses valem.`],
      },
      {
        statement: r`Mostre que $x^4+4x+k=0$ tem no máximo duas raízes reais, qualquer que seja a constante $k$.`,
        hint: r`Quantas raízes tem a derivada?`,
        steps: [
          r`$f'(x)=4x^3+4=0$ só em $x=-1$.`,
          r`Se houvesse três raízes $r_1<r_2<r_3$, Rolle daria um zero de $f'$ em $(r_1,r_2)$ e outro em $(r_2,r_3)$: dois zeros diferentes.`,
          r`Como $f'$ só tem um zero, isso é impossível.`,
        ],
        answer: r`No máximo duas raízes reais`,
      },
    ],
  ],
  moreTopics: ["Teorema do Valor Médio", "Teorema de Rolle", "Aplicações de derivadas"],
};
