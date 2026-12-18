import type { Lesson } from "../types";

const r = String.raw;

export const somaDeRiemann: Lesson = {
  slug: "soma-de-riemann",
  title: "Soma de Riemann",
  summary:
    "Aproximar a área debaixo de uma curva com retângulos e chegar à integral definida pelo limite.",
  goals: [
    "montar somas pela esquerda, pela direita e pelo ponto médio",
    "dizer se a soma passa ou fica abaixo da área",
    "calcular integrais simples como limite de somas",
    "reconhecer uma integral escondida num limite de somatório",
  ],
  sections: [
    {
      id: "ideia",
      title: "Retângulos debaixo da curva",
      blocks: [
        {
          type: "text",
          text: r`Você já sabe calcular a área de um retângulo ($\text{base}\times\text{altura}$), de um triângulo ou de um trapézio. Mas e quando o teto da região é uma curva, como a parábola $f(x)=x^2$? Não existe fórmula pronta da geometria básica para isso. A ideia de Riemann é direta: **fatiar a região em tiras verticais e trocar a curva por retângulos**, somando áreas que você já sabe calcular.`,
        },
        {
          type: "intuition",
          title: "A lógica das fatias cada vez mais finas",
          text: r`Imagine medir a área de um terreno com borda curva usando placas retangulares da mesma largura. Com $4$ placas largas, sobram pontas vazias ou pedaços para fora da curva, então o valor é só uma aproximação grosseira. Se você usar $40$ placas bem fininhas, o "serrilhado" quase some; com $4000$, o erro fica minúsculo. Quando o número de retângulos vai para o infinito, essa soma vira exatamente a **integral definida**.`,
        },
        {
          type: "formula",
          title: "Soma de Riemann",
          text: r`$$\Delta x=\frac{b-a}{n}\qquad x_i=a+i\,\Delta x\qquad S_n=\sum_{i=1}^{n} f(x_i^*)\,\Delta x$$`,
        },
        {
          type: "list",
          items: [
            r`**$\Delta x = \dfrac{b-a}{n}$ é a largura da base** de cada retângulo: dividimos o comprimento total do intervalo $[a,b]$ em $n$ pedaços iguais.`,
            r`**$x_0, x_1, \dots, x_n$ são as marcas da divisão** no eixo $x$: começando em $x_0=a$, somamos $\Delta x$ a cada passo até chegar em $x_n=b$, usando $x_i = a + i\,\Delta x$.`,
            r`**$x_i^*$ é o ponto onde medimos a altura** no $i$-ésimo pedaço $[x_{i-1},x_i]$: pode ser a ponta **esquerda** ($x_{i-1}$), a ponta **direita** ($x_i$) ou o **ponto médio** $\dfrac{x_{i-1}+x_i}{2}$.`,
            r`**$f(x_i^*)\,\Delta x$ é a área de um retângulo** ($\text{altura}\times\text{base}$), e o somatório $\displaystyle\sum_{i=1}^{n}$ soma as áreas dos $n$ retângulos.`,
          ],
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola y igual a x ao quadrado de 0 a 2, com quatro retângulos cujas alturas são medidas no ponto médio de cada pedaço.",
            caption: r`$f(x)=x^2$ em $[0,2]$ com $n=4$ retângulos (altura no ponto médio).`,
            x: [-0.2, 2.3],
            y: [-0.3, 4.5],
            curves: [{ f: (x) => x * x, label: "f(x) = x²", color: 1 }],
            rectangles: { f: (x) => x * x, from: 0, to: 2, count: 4 },
          },
        },
        {
          type: "compare",
          title: "A soma passa ou fica abaixo da área exata?",
          left: {
            label: "Quando f é crescente no intervalo",
            tone: "neutral",
            items: [
              r`**Pela esquerda ($x_{i-1}$):** a altura é o menor valor do pedaço $\implies$ os retângulos ficam **abaixo** da curva.`,
              r`**Pela direita ($x_i$):** a altura é o maior valor do pedaço $\implies$ os retângulos **passam** da curva.`,
            ],
          },
          right: {
            label: "Quando f é decrescente no intervalo",
            tone: "neutral",
            items: [
              r`**Pela esquerda ($x_{i-1}$):** a altura agora é o maior valor do pedaço $\implies$ os retângulos **passam** da curva.`,
              r`**Pela direita ($x_i$):** a altura é o menor valor do pedaço $\implies$ os retângulos ficam **abaixo** da curva.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Não decore que "esquerda sempre fica abaixo"! Isso só vale quando $f$ é **crescente** (e $f\ge 0$). Se $f$ for decrescente, o comportamento se inverte. Na dúvida, esboce um único retângulo num pedaço para ver se ele ultrapassa ou não a curva.`,
        },
        {
          type: "checkpoint",
          question: r`Você aproxima $\displaystyle\int_1^4 \frac{1}{x}\,dx$ pela **direita** com $n=3$ retângulos. Como $\frac{1}{x}$ é decrescente em $[1,4]$, a soma obtida fica acima ou abaixo da área exata?`,
          options: [
            {
              label: r`Acima da área exata`,
              feedback: r`Cuidado: como $\frac1x$ está diminuindo, a ponta direita de cada fatia tem a **menor** altura daquele pedaço. Por isso, todos os retângulos ficam por baixo da curva.`,
            },
            {
              label: r`Abaixo da área exata`,
              correct: true,
              feedback: r`Exato! Em função decrescente, medir a altura na ponta direita pega o menor valor de cada intervalo $[x_{i-1},x_i]$, deixando a soma menor que a integral.`,
            },
            {
              label: r`Exatamente igual, porque os retângulos têm a mesma largura`,
              feedback: r`Ter a mesma base ($\Delta x=1$) não elimina o erro: dentro de cada pedaço a curva desce, enquanto o topo do retângulo fica plano na altura da ponta direita.`,
            },
          ],
        },
      ],
    },
    {
      id: "exemplo",
      title: "Um exemplo com as três somas",
      blocks: [
        {
          type: "recipe",
          title: "Passo a passo para montar uma Soma de Riemann com n fixo",
          steps: [
            r`**Calcule a largura $\Delta x$:** faça $\Delta x=\dfrac{b-a}{n}$.`,
            r`**Liste as marcas da divisão:** parta de $a$ e vá somando $\Delta x$ até chegar em $b$. Para $n$ retângulos, você obtém $n+1$ marcas ($x_0, x_1, \dots, x_n$).`,
            r`**Escolha exatamente $n$ pontos de altura $x_i^*$:** pela **esquerda**, use as $n$ primeiras marcas ($x_0$ a $x_{n-1}$); pela **direita**, use as $n$ últimas ($x_1$ a $x_n$); pelo **ponto médio**, tire a média de cada par consecutivo.`,
            r`**Deixe $\Delta x$ em evidência:** calcule $f(x_i^*)$ em cada um dos $n$ pontos, some todas as alturas e só multiplique por $\Delta x$ no final.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Comparando direita, esquerda e ponto médio",
          open: true,
          statement: r`Aproxime a área sob $f(x)=x^2$ em $[0,2]$ com $n=4$, pela direita, pela esquerda e pelo ponto médio.`,
          understand: r`Com $n=4$, vamos dividir o intervalo $[0,2]$ em $4$ fatias iguais e testar as três escolhas de altura para comparar qual aproxima melhor a área exata.`,
          steps: [
            r`**Ache $\Delta x$ e as marcas do intervalo:** $$\Delta x=\frac{2-0}{4}=0{,}5.$$ Começando em $x_0=0$ e somando $0{,}5$ a cada passo, temos $5$ marcas: $0;\ 0{,}5;\ 1;\ 1{,}5;\ 2$.`,
            r`**Soma pela direita ($R_4$):** descartamos a primeira marca ($0$) e medimos $f(x)=x^2$ em $0{,}5;\ 1;\ 1{,}5;\ 2$: $$R_4=\big(0{,}5^2+1^2+1{,}5^2+2^2\big)\cdot 0{,}5=(0{,}25+1+2{,}25+4)\cdot 0{,}5=7{,}5\cdot 0{,}5=3{,}75.$$`,
            r`**Soma pela esquerda ($L_4$):** descartamos a última marca ($2$) e medimos em $0;\ 0{,}5;\ 1;\ 1{,}5$: $$L_4=\big(0^2+0{,}5^2+1^2+1{,}5^2\big)\cdot 0{,}5=(0+0{,}25+1+2{,}25)\cdot 0{,}5=3{,}5\cdot 0{,}5=1{,}75.$$`,
            r`**Soma pelo ponto médio ($M_4$):** pegamos o meio de cada fatia ($0{,}25;\ 0{,}75;\ 1{,}25;\ 1{,}75$): $$M_4=\big(0{,}25^2+0{,}75^2+1{,}25^2+1{,}75^2\big)\cdot 0{,}5=(0{,}0625+0{,}5625+1{,}5625+3{,}0625)\cdot 0{,}5=2{,}625.$$`,
            r`**Compare com o valor exato:** a área exata é $\dfrac{8}{3}\approx 2{,}667$. Como $x^2$ é crescente em $[0,2]$, $L_4=1{,}75$ ficou abaixo, $R_4=3{,}75$ passou acima e o ponto médio $M_4=2{,}625$ chegou bem perto.`,
          ],
          answer: r`$3{,}75$, $1{,}75$ e $2{,}625$ (exata: $\frac83$)`,
          pitfalls: [
            r`Colocar $5$ alturas na conta só porque existem $5$ marcas ($0;\ 0{,}5;\ 1;\ 1{,}5;\ 2$): para $n=4$, são sempre exatamente $4$ retângulos.`,
            r`Somar os valores de $f(x_i^*)$ e esquecer de multiplicar o resultado por $\Delta x=0{,}5$.`,
          ],
          takeaway: r`O ponto médio costuma ser bem mais preciso para o mesmo $n$ porque, em cada fatia, parte do erro acima da curva compensa a parte abaixo.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Intervalo que não começa em 0",
          open: false,
          statement: r`Calcule a soma pela esquerda de $f(x)=x+1$ em $[1,5]$ com $n=4$.`,
          understand: r`Aqui o intervalo começa em $a=1$, e não em $0$. Precisamos listar as marcas a partir de $1$ e escolher as $4$ pontas esquerdas.`,
          steps: [
            r`**Calcule $\Delta x$ e as marcas:** $\Delta x=\dfrac{5-1}{4}=1$, então as marcas em $[1,5]$ são $1;\ 2;\ 3;\ 4;\ 5$.`,
            r`**Escolha as $4$ pontas esquerdas:** $1;\ 2;\ 3;\ 4$ (o extremo final $5$ fica de fora).`,
            r`**Calcule $f(x)=x+1$ e multiplique por $\Delta x$:** $$L_4=\big(f(1)+f(2)+f(3)+f(4)\big)\cdot 1=(2+3+4+5)\cdot 1=14.$$`,
          ],
          answer: r`$14$`,
          takeaway: r`Antes de fazer a conta, confira se a quantidade de alturas na soma é exatamente igual a $n$.`,
        },
      ],
    },
    {
      id: "limite",
      title: "Do somatório à integral",
      blocks: [
        {
          type: "text",
          text: r`Com $n$ finito, os retângulos sempre deixam alguma diferença em relação à curva. Para obter a área exata, aumentamos $n$ sem parar ($n\to\infty$): a largura $\Delta x=\frac{b-a}{n}$ encolhe para zero e o erro desaparece.`,
        },
        {
          type: "formula",
          title: "Integral definida",
          text: r`$$\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n} f(x_i)\,\Delta x$$ Quando $f$ é contínua em $[a,b]$, o limite existe e dá o **mesmo resultado** qualquer que seja a escolha de ponto dentro de cada fatia. Por isso, nas contas algébricas, usamos a ponta direita $x_i=a+i\,\Delta x$.`,
        },
        {
          type: "intuition",
          title: "O que muda nos símbolos quando n → ∞",
          text: r`Olhe para a passagem do limite como uma tradução direta: o somatório discreto $\sum_{i=1}^{n}$ vira o "S" alongado da integral $\int_a^b$, os pontos $x_i$ viram a variável contínua $x$, e a largura finita $\Delta x$ vira o diferencial $dx$.`,
        },
        {
          type: "formula",
          title: "Somas que aparecem nas contas",
          text: r`$$\sum_{i=1}^{n}1=n\qquad\sum_{i=1}^{n}i=\frac{n(n+1)}{2}\qquad\sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}{6}$$ Como não dá para aplicar $\lim_{n\to\infty}$ diretamente com $\sum_{i=1}^{n}$ aberto, usamos essas fórmulas para fechar o somatório em função de $n$.`,
        },
        {
          type: "recipe",
          title: "Como calcular uma integral pela definição",
          steps: [
            r`**Escreva $\Delta x$ e $x_i$:** use $\Delta x=\dfrac{b-a}{n}$ e $x_i=a+i\,\Delta x$.`,
            r`**Monte e expanda $f(x_i)\,\Delta x$:** desenvolva produtos e potências até separar termos com $1$, $i$ e $i^2$.`,
            r`**Tire fatores de $n$ para fora do $\sum$:** dentro de $\sum_{i=1}^{n}$, só o índice $i$ varia; tudo o que depende apenas de $n$ funciona como constante.`,
            r`**Substitua as somas notáveis e faça $n\to\infty$:** compare os termos de maior grau em $n$ (dividindo numerador e denominador pela maior potência de $n$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando uma integral pelo limite de somas",
          open: true,
          statement: r`Calcule $\displaystyle\int_0^2 x^2\,dx$ pelo limite das somas pela direita.`,
          understand: r`Vamos montar a soma de Riemann para um $n$ genérico em $[0,2]$, eliminar o somatório usando a fórmula de $\sum i^2$ e só depois passar o limite $n\to\infty$.`,
          steps: [
            r`**Monte $\Delta x$ e $x_i$ em $[0,2]$:** $$\Delta x=\frac{2-0}{n}=\frac{2}{n},\qquad x_i=0+i\cdot\frac{2}{n}=\frac{2i}{n}.$$`,
            r`**Calcule o termo geral $f(x_i)\,\Delta x$:** como $f(x)=x^2$, substituímos $x_i=\dfrac{2i}{n}$: $$f(x_i)\,\Delta x=\left(\frac{2i}{n}\right)^2\cdot\frac{2}{n}=\frac{4i^2}{n^2}\cdot\frac{2}{n}=\frac{8i^2}{n^3}.$$`,
            r`**Aplique o somatório e use a fórmula de $\sum i^2$:** como $n$ não depende do índice $i$, $\dfrac{8}{n^3}$ sai para fora da soma: $$\sum_{i=1}^{n}\frac{8i^2}{n^3}=\frac{8}{n^3}\sum_{i=1}^{n}i^2=\frac{8}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}.$$`,
            r`**Simplifique e tome $n\to\infty$:** cancelando um $n$ e dividindo os dois fatores por $n$, $$\frac{8}{6}\cdot\frac{(n+1)(2n+1)}{n^2}=\frac{4}{3}\left(1+\frac{1}{n}\right)\left(2+\frac{1}{n}\right).$$ Quando $n\to\infty$, $\dfrac{1}{n}\to 0$, e o limite fica $\dfrac{4}{3}\cdot 1\cdot 2=\dfrac{8}{3}$.`,
          ],
          answer: r`$\dfrac83$`,
          pitfalls: [
            r`Usar $x_i=\dfrac{i}{n}$ por hábito quando o intervalo não começa em $0$ ou tem comprimento diferente de $1$: a fórmula geral é sempre $x_i=a+i\,\Delta x$.`,
            r`Tentar tirar o índice $i$ para fora de $\sum_{i=1}^{n}$ — apenas constantes e expressões com $n$ podem sair do somatório.`,
          ],
        },
        {
          type: "text",
          text: r`Na prática, a integral se calcula rápido pelo Teorema Fundamental do Cálculo. A soma de Riemann é o que dá sentido a ela e aparece nas provas de duas formas: pedindo *"calcule pela definição"* ou dando um limite pronto para você **"enxergar" a integral escondida** nele.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Enxergando uma integral num limite de somatório",
          open: true,
          statement: r`Escreva como integral definida e calcule: $\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\frac{2}{n}\left(1+\frac{2i}{n}\right)^2$.`,
          understand: r`Para reconhecer a integral $\int_a^b f(x)\,dx$, procuramos duas peças no termo geral: quem faz o papel de $\Delta x=\frac{b-a}{n}$ e quem faz o papel de $x_i=a+i\,\Delta x$.`,
          steps: [
            r`**Identifique $\Delta x$:** o fator $\dfrac{2}{n}$ fora dos parênteses corresponde a $\Delta x=\dfrac{b-a}{n}$, logo o intervalo tem comprimento $b-a=2$.`,
            r`**Leia $x_i$ e descubra $[a,b]$:** dentro dos parênteses temos $1+i\cdot\dfrac{2}{n}=1+i\,\Delta x$. Comparando com $a+i\,\Delta x$, vemos $a=1$, e como $b-a=2$, concluímos $b=3$.`,
            r`**Monte a integral e calcule:** a função aplicada em $x_i$ é $f(x)=x^2$ no intervalo $[1,3]$. Portanto, $$\lim_{n\to\infty}\sum_{i=1}^{n}\frac{2}{n}\left(1+\frac{2i}{n}\right)^2=\int_1^3 x^2\,dx=\left.\frac{x^3}{3}\right|_1^3=\frac{27}{3}-\frac{1}{3}=\frac{26}{3}.$$`,
          ],
          answer: r`$\displaystyle\int_1^3 x^2\,dx=\frac{26}{3}$`,
          takeaway: r`Você também poderia ler $x_i=\frac{2i}{n}$ em $[0,2]$ com $f(x)=(1+x)^2$: a integral $\int_0^2(1+x)^2\,dx$ dá exatamente os mesmos $\frac{26}{3}$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual integral definida equivale ao limite $\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\frac{3}{n}\cos\!\left(\frac{3i}{n}\right)$?`,
          options: [
            {
              label: r`$\displaystyle\int_0^1 \cos(3x)\,dx$`,
              feedback: r`Quase! No intervalo $[0,1]$, o $\Delta x$ vale $\frac{1}{n}$, e não $\frac{3}{n}$. Sem um fator $3$ multiplicando a integral, $\int_0^1\cos(3x)\,dx$ daria apenas um terço do limite.`,
            },
            {
              label: r`$\displaystyle\int_0^3 \cos(x)\,dx$`,
              correct: true,
              feedback: r`Perfeito! Com $\Delta x=\frac{3}{n}$ e $x_i=0+\frac{3i}{n}$, o intervalo é $[0,3]$ e a função aplicada em $x_i$ é simplesmente $f(x)=\cos(x)$.`,
            },
            {
              label: r`$\displaystyle\int_1^3 \cos(x)\,dx$`,
              feedback: r`Atenção ao comprimento: $[1,3]$ tem tamanho $2$ (pediria $\Delta x=\frac{2}{n}$) e $x_i$ teria a forma $1+\frac{2i}{n}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Dividindo $[1,3]$ em $n=4$ pedaços iguais, quanto vale $\Delta x$ e quais são as pontas direitas dos pedaços?`,
        hint: r`$\Delta x=\frac{b-a}{n}$.`,
        steps: [r`$\Delta x=\dfrac{3-1}{4}=0{,}5$; pontas direitas: $1{,}5;\ 2;\ 2{,}5;\ 3$.`],
        answer: r`$\Delta x=0{,}5$; pontos $1{,}5;\ 2;\ 2{,}5;\ 3$`,
      },
      {
        statement: r`Calcule a soma pela direita de $f(x)=2x$ em $[0,2]$ com $n=2$.`,
        hint: r`$\Delta x=1$, alturas em $x=1$ e $x=2$.`,
        steps: [r`$(f(1)+f(2))\cdot1=2+4=6$.`],
        answer: r`$6$ (a área exata é $4$)`,
      },
      {
        statement: r`Calcule a soma pela esquerda de $f(x)=2x$ em $[0,2]$ com $n=2$.`,
        hint: r`Alturas em $x=0$ e $x=1$.`,
        steps: [r`$(f(0)+f(1))\cdot1=0+2=2$.`],
        answer: r`$2$`,
      },
      {
        statement: r`Calcule $\displaystyle\sum_{i=1}^{4} i^2$.`,
        hint: r`Some direto ou use $\frac{n(n+1)(2n+1)}6$.`,
        steps: [r`$1+4+9+16=30$, e a fórmula dá $\frac{4\cdot5\cdot9}{6}=30$.`],
        answer: r`$30$`,
      },
    ],
    [
      {
        statement: r`Aproxime $\displaystyle\int_0^2 x^2\,dx$ pelo ponto médio com $n=2$.`,
        hint: r`Os pontos médios são $0{,}5$ e $1{,}5$.`,
        steps: [r`$\Delta x=1$: $(0{,}25+2{,}25)\cdot1=2{,}5$.`],
        answer: r`$2{,}5$`,
      },
      {
        statement: r`Aproxime $\displaystyle\int_1^3 \frac1x\,dx$ pela direita com $n=2$. A aproximação fica acima ou abaixo do valor exato?`,
        hint: r`$\frac1x$ é decrescente.`,
        steps: [
          r`$\Delta x=1$, alturas em $2$ e $3$: $\frac12+\frac13=\frac56\approx0{,}83$.`,
          r`Função decrescente medida pela direita: os retângulos ficam por baixo da curva. O valor exato é $\ln3\approx1{,}10$.`,
        ],
        answer: r`$\frac56$, abaixo do valor exato`,
      },
      {
        statement: r`Calcule $\displaystyle\sum_{i=1}^{n}(2i+1)$ em função de $n$.`,
        hint: r`Separe: $2\sum i+\sum1$.`,
        steps: [r`$2\cdot\dfrac{n(n+1)}{2}+n=n^2+n+n=n^2+2n$.`],
        answer: r`$n^2+2n$`,
      },
      {
        statement: r`Calcule a soma pela direita de $f(x)=x^3$ em $[0,1]$ com $n=2$.`,
        hint: r`$\Delta x=0{,}5$, alturas em $0{,}5$ e $1$.`,
        steps: [r`$(0{,}125+1)\cdot0{,}5=0{,}5625$.`],
        answer: r`$0{,}5625$ (a área exata é $0{,}25$)`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^3 2x\,dx$ pelo limite das somas pela direita.`,
        hint: r`$\Delta x=\frac3n$ e $x_i=\frac{3i}n$.`,
        steps: [
          r`$f(x_i)\,\Delta x=\dfrac{6i}{n}\cdot\dfrac3n=\dfrac{18i}{n^2}$.`,
          r`$\displaystyle\sum_{i=1}^n\frac{18i}{n^2}=\frac{18}{n^2}\cdot\frac{n(n+1)}2=\frac{9(n+1)}{n}$.`,
          r`Quando $n\to\infty$, isso tende a $9$.`,
        ],
        answer: r`$9$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1 x^2\,dx$ pela definição.`,
        hint: r`$\Delta x=\frac1n$ e $x_i=\frac in$.`,
        steps: [
          r`$\displaystyle\sum_{i=1}^n\frac{i^2}{n^2}\cdot\frac1n=\frac1{n^3}\cdot\frac{n(n+1)(2n+1)}6=\frac{(n+1)(2n+1)}{6n^2}$.`,
          r`O limite é $\dfrac26=\dfrac13$.`,
        ],
        answer: r`$\dfrac13$`,
      },
      {
        statement: r`Escreva como integral e calcule: $\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\frac1n\sqrt{\frac in}$.`,
        understand: r`Procure o $\Delta x$ e o $x_i$ escondidos no somatório.`,
        hint: r`$\Delta x=\frac1n$ e $x_i=\frac in$ em $[0,1]$.`,
        steps: [
          r`É a soma pela direita de $f(x)=\sqrt x$ em $[0,1]$.`,
          r`$\displaystyle\int_0^1\sqrt x\,dx=\frac23x^{3/2}\Big|_0^1=\frac23$.`,
        ],
        answer: r`$\displaystyle\int_0^1\sqrt x\,dx=\frac23$`,
      },
      {
        statement: r`Aproxime $\displaystyle\int_0^2(4-x^2)\,dx$ pela esquerda com $n=4$ e diga se passou ou ficou abaixo do valor exato.`,
        hint: r`Em $[0,2]$, $4-x^2$ é decrescente.`,
        steps: [
          r`$\Delta x=0{,}5$, alturas em $0;\ 0{,}5;\ 1;\ 1{,}5$: $4+3{,}75+3+1{,}75=12{,}5$.`,
          r`$12{,}5\cdot0{,}5=6{,}25$.`,
          r`Decrescente medida pela esquerda: os retângulos passam da curva. O exato é $8-\frac83=\frac{16}3\approx5{,}33$.`,
        ],
        answer: r`$6{,}25$, acima do valor exato $\frac{16}3$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_1^2 x^2\,dx$ pela definição.`,
        hint: r`$\Delta x=\frac1n$ e $x_i=1+\frac in$. Expanda $x_i^2$.`,
        steps: [
          r`$x_i^2=1+\dfrac{2i}n+\dfrac{i^2}{n^2}$.`,
          r`$\displaystyle\sum_{i=1}^n x_i^2\cdot\frac1n=\frac1n\left[n+\frac2n\cdot\frac{n(n+1)}2+\frac1{n^2}\cdot\frac{n(n+1)(2n+1)}6\right]$.`,
          r`$=1+\dfrac{n+1}{n}+\dfrac{(n+1)(2n+1)}{6n^2}\ \to\ 1+1+\dfrac13=\dfrac73$.`,
        ],
        answer: r`$\dfrac73$`,
        pitfalls: [r`Usar $x_i=\frac in$ quando o intervalo não começa em $0$: o ponto é $a+i\Delta x$.`],
      },
      {
        statement: r`Calcule $\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\frac{n}{n^2+i^2}$.`,
        hint: r`Divida em cima e embaixo por $n^2$ para aparecer $\frac in$.`,
        steps: [
          r`$\dfrac{n}{n^2+i^2}=\dfrac1n\cdot\dfrac{1}{1+(i/n)^2}$.`,
          r`É a soma de Riemann de $\frac1{1+x^2}$ em $[0,1]$.`,
          r`$\displaystyle\int_0^1\frac{dx}{1+x^2}=\arctg1-\arctg0=\frac\pi4$.`,
        ],
        answer: r`$\dfrac\pi4$`,
      },
      {
        statement: r`Para $f(x)=x^2$ em $[0,1]$, mostre que a diferença entre a soma pela direita e a pela esquerda é $\frac1n$. Quantos retângulos garantem erro de no máximo $0{,}01$?`,
        hint: r`Na diferença, quase tudo se cancela: sobra $f(b)\Delta x-f(a)\Delta x$.`,
        steps: [
          r`$R_n-L_n=\big(f(x_n)-f(x_0)\big)\Delta x=(1-0)\cdot\dfrac1n=\dfrac1n$.`,
          r`Como $f$ é crescente, a integral está entre $L_n$ e $R_n$: o erro de qualquer uma delas é no máximo $\frac1n$.`,
          r`$\dfrac1n\le0{,}01$ pede $n\ge100$.`,
        ],
        answer: r`$R_n-L_n=\frac1n$; $n\ge100$`,
      },
      {
        statement: r`Mostre pela definição que $\displaystyle\int_0^b x\,dx=\frac{b^2}2$ para $b>0$.`,
        hint: r`$\Delta x=\frac bn$ e $x_i=\frac{bi}n$.`,
        steps: [
          r`$\displaystyle\sum_{i=1}^n\frac{bi}{n}\cdot\frac bn=\frac{b^2}{n^2}\cdot\frac{n(n+1)}2$.`,
          r`O limite é $\dfrac{b^2}2$: a área do triângulo de base $b$ e altura $b$.`,
        ],
        answer: r`$\dfrac{b^2}2$`,
      },
    ],
  ],
  moreTopics: ["Soma de Riemann", "Integral definida"],
};
