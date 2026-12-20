import type { Lesson } from "../types";

import { col, ex, m, r } from "./helpers";

export const matrizesOperacoes: Lesson = {
  slug: "matrizes-e-operacoes",
  title: "Matrizes e suas Operações",
  summary: "Soma, produto por escalar, produto de matrizes, transposta e inversa.",
  goals: [
    "Ler a posição de cada entrada e o tamanho de uma matriz",
    "Somar, multiplicar por escalar e multiplicar matrizes",
    "Saber quando o produto existe e por que a ordem importa",
    "Calcular transposta e inversa, e usar as propriedades",
  ],
  sections: [
    {
      id: "o-que-e",
      title: "O que é uma matriz",
      blocks: [
        {
          type: "text",
          text: r`Quando um problema envolve várias equações, várias variáveis ou tabelas de dados ao mesmo tempo, lidar com dezenas de números soltos vira bagunça rápido. Uma **matriz** resolve isso guardando todos esses números numa tabela retangular organizada em **linhas** e **colunas**, permitindo operar a tabela inteira de uma vez só.`,
        },
        {
          type: "intuition",
          title: "Linha primeiro, coluna depois",
          text: r`Pense numa matriz como uma planta de cinema: você primeiro escolhe a **fileira** (linha $i$, de cima para baixo) e depois a **poltrona** (coluna $j$, da esquerda para a direita). O tamanho $m\times n$ segue a mesma regra: $m$ linhas por $n$ colunas — **nunca** o contrário.`,
        },
        {
          type: "formula",
          title: "Notação de tamanho e entradas",
          text: r`$$A=${m([1, 4, 0], [2, -1, 5])}\quad\text{tem tamanho }2\times 3\text{ (2 linhas e 3 colunas)}$$ Escrevemos $a_{ij}$ para a entrada da **linha $i$** e **coluna $j$**: aqui $a_{12}=4$ (1ª linha, 2ª coluna), $a_{21}=2$ (2ª linha, 1ª coluna) e $a_{23}=5$.`,
        },
        {
          type: "text",
          text: r`Algumas matrizes aparecem o tempo todo com nomes próprios por causa do papel que cumprem nas contas:`,
        },
        {
          type: "list",
          items: [
            r`**Quadrada ($n\times n$):** tem o mesmo número de linhas e colunas. As entradas $a_{11}, a_{22}, \dots, a_{nn}$ formam a **diagonal principal**.`,
            r`**Identidade $I$:** é quadrada, com $1$ na diagonal principal e $0$ fora dela. Faz o papel do número $1$ na multiplicação: $AI = IA = A$.`,
            r`**Nula $0$:** todas as entradas são $0$. Faz o papel do número zero na soma: $A + 0 = A$.`,
            r`**Triangular superior / inferior:** tem apenas zeros abaixo (superior) ou acima (inferior) da diagonal principal. Se tiver zeros dos dois lados, é **diagonal**.`,
            r`**Simétrica:** espelhada em torno da diagonal principal, ou seja, $a_{ij} = a_{ji}$ (equivale a $A^T = A$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Montando uma matriz a partir de uma regra",
          open: true,
          statement: r`Construa a matriz $A=(a_{ij})$ de tamanho $2\times 3$ definida por $a_{ij}=2i-j$.`,
          understand: r`Uma matriz $2\times 3$ tem $2$ linhas ($i=1,2$) e $3$ colunas ($j=1,2,3$). Precisamos calcular cada uma das $6$ entradas substituindo os índices na fórmula.`,
          steps: [
            r`**Monte o molde da matriz $2\times 3$** para não trocar linha por coluna: $$A=${m(["a_{11}", "a_{12}", "a_{13}"], ["a_{21}", "a_{22}", "a_{23}"])}.$$`,
            r`**Calcule a 1ª linha ($i=1$):** $$a_{11}=2(1)-1=1,\qquad a_{12}=2(1)-2=0,\qquad a_{13}=2(1)-3=-1.$$`,
            r`**Calcule a 2ª linha ($i=2$):** $$a_{21}=2(2)-1=3,\qquad a_{22}=2(2)-2=2,\qquad a_{23}=2(2)-3=1.$$`,
          ],
          answer: r`$A=${m([1, 0, -1], [3, 2, 1])}$`,
          pitfalls: [
            r`Inverter $i$ e $j$ na leitura: em $a_{21}$, é $i=2$ e $j=1$ (2ª linha, 1ª coluna), não o contrário.`,
          ],
          takeaway: r`Antes de fazer conta, desenhe o molde com os índices $a_{ij}$: isso evita 90% dos erros de troca de posição.`,
        },
        {
          type: "checkpoint",
          question: r`Na matriz $B=${m([3, -2, 7], [0, 5, 1])}$, qual é o tamanho de $B$ e quanto vale $b_{21}$?`,
          options: [
            {
              label: r`Tamanho $3\times 2$ e $b_{21}=-2$`,
              feedback: r`Cuidado! $B$ tem $2$ linhas e $3$ colunas, então o tamanho é $2\times 3$. Além disso, $-2$ está na 1ª linha, 2ª coluna ($b_{12}$), não em $b_{21}$.`,
            },
            {
              label: r`Tamanho $2\times 3$ e $b_{21}=0$`,
              correct: true,
              feedback: r`Isso mesmo! São $2$ linhas por $3$ colunas, e $b_{21}$ fica na 2ª linha, 1ª coluna, onde está o $0$.`,
            },
            {
              label: r`Tamanho $2\times 3$ e $b_{21}=-2$`,
              feedback: r`O tamanho $2\times 3$ está certo, mas em $b_{21}$ o primeiro índice ($2$) é a linha e o segundo ($1$) é a coluna: é o $0$, não o $-2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "soma-e-escalar",
      title: "Soma e produto por escalar",
      blocks: [
        {
          type: "text",
          text: r`Somar matrizes e multiplicar por um número (chamado de **escalar**) funcionam exatamente como a intuição espera: tudo acontece posição por posição. Por isso, **só existe soma $A+B$ quando $A$ e $B$ têm exatamente o mesmo tamanho**.`,
        },
        {
          type: "intuition",
          title: "Planilhas gêmeas",
          text: r`Imagine duas tabelas com o estoque de uma loja em janeiro ($A$) e fevereiro ($B$). Só faz sentido somar as duas tabelas se ambas tiverem as mesmas linhas e colunas — aí você soma célula com célula correspondente. Se quiser dobrar todo o estoque ($2A$), multiplica todas as células por $2$.`,
        },
        {
          type: "formula",
          title: "Soma e multiplicação por escalar",
          text: r`Para $A, B$ de tamanho $m\times n$ e $k\in\mathbb R$: $$(A+B)_{ij}=a_{ij}+b_{ij}, \qquad (kA)_{ij}=k\,a_{ij}.$$ A subtração $A-B$ é simplesmente $A+(-1)B$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Combinando soma e escalar",
          open: true,
          statement: r`Com $A=${m([1, 2], [3, 4])}$ e $B=${m([0, -1], [2, 5])}$, calcule $2A-B$.`,
          understand: r`Primeiro aplicamos o escalar $2$ em cada entrada de $A$ e depois subtraímos $B$ entrada por entrada (como ambas são $2\times 2$, a operação existe).`,
          steps: [
            r`**Multiplique todas as entradas de $A$ por $2$:** $$2A=${m(["2\\cdot1", "2\\cdot2"], ["2\\cdot3", "2\\cdot4"])}=${m([2, 4], [6, 8])}.$$`,
            r`**Subtraia $B$ entrada por entrada** (atenção ao sinal duplo em $4-(-1)$): $$2A-B=${m(["2-0", "4-(-1)"], ["6-2", "8-5"])}=${m([2, 5], [4, 3])}.$$`,
          ],
          answer: r`$${m([2, 5], [4, 3])}$`,
          pitfalls: [
            r`Multiplicar só a primeira linha (ou só uma entrada) pelo escalar $2$. Diferente do determinante, na matriz o escalar multiplica **todas** as entradas.`,
          ],
        },
        {
          type: "text",
          text: r`Como soma e produto por escalar obedecem às mesmas regras dos números reais — comutatividade ($A+B=B+A$), associatividade e distributividade $k(A+B)=kA+kB$ —, você pode resolver equações do tipo $2X-A=B$ isolando a matriz $X$ normalmente: $2X=A+B \implies X=\frac{1}{2}(A+B)$.`,
        },
      ],
    },
    {
      id: "produto",
      title: "Produto de matrizes",
      blocks: [
        {
          type: "text",
          text: r`Aqui mora a maior surpresa para quem vê matrizes pela primeira vez: **o produto $AB$ NÃO é feito entrada por entrada**. Ele foi definido para representar sistemas lineares e composição de transformações — e, por isso, segue a regra de **linha de $A$ por coluna de $B$**.`,
        },
        {
          type: "intuition",
          title: "Por que linha por coluna?",
          text: r`Imagine que cada **linha** de $A$ traz as quantidades de ingredientes de uma receita, e cada **coluna** de $B$ traz os preços desses ingredientes em um mercado diferente. Para saber o custo da receita $i$ no mercado $j$, você multiplica cada ingrediente pelo seu preço naquele mercado e soma tudo — exatamente o produto da linha $i$ de $A$ pela coluna $j$ de $B$.`,
        },
        {
          type: "formula",
          title: "Regra do produto e condição de existência",
          text: r`$$(AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}=\sum_{k=1}^{n}a_{ik}b_{kj}$$ **Regra do dominó para os tamanhos:** $(m\times n)\cdot(n\times p)=m\times p$. Os números "de dentro" ($n$) precisam ser **iguais**; os "de fora" ($m$ e $p$) dão o tamanho do resultado.`,
        },
        {
          type: "recipe",
          title: "Como multiplicar duas matrizes sem se perder",
          steps: [
            r`Confira os tamanhos: se $A$ é $m\times n$ e $B$ é $n\times p$, o produto existe e terá tamanho $m\times p$.`,
            r`Para calcular a entrada $(i,j)$ do resultado, isole a **linha $i$ de $A$** e a **coluna $j$ de $B$**.`,
            r`Multiplique o 1º com o 1º, o 2º com o 2º, ..., e some esses produtos.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Calculando AB e comparando com BA",
          open: true,
          statement: r`Com $A=${m([1, 2], [3, 4])}$ e $B=${m([2, 0], [1, 3])}$, calcule $AB$ e verifique se $AB=BA$.`,
          understand: r`Ambas são $2\times 2$, então tanto $AB$ quanto $BA$ existem e são $2\times 2$. Vamos calcular cada entrada de $AB$ usando linha de $A$ por coluna de $B$, e depois fazer o mesmo na ordem inversa para $BA$.`,
          steps: [
            r`**1ª linha de $AB$** (usando a linha 1 de $A$, $[1\ \ 2]$):
- Entrada $(1,1)$ com a coluna 1 de $B$: $1\cdot 2 + 2\cdot 1 = 2+2 = 4$.
- Entrada $(1,2)$ com a coluna 2 de $B$: $1\cdot 0 + 2\cdot 3 = 0+6 = 6$.`,
            r`**2ª linha de $AB$** (usando a linha 2 de $A$, $[3\ \ 4]$):
- Entrada $(2,1)$ com a coluna 1 de $B$: $3\cdot 2 + 4\cdot 1 = 6+4 = 10$.
- Entrada $(2,2)$ com a coluna 2 de $B$: $3\cdot 0 + 4\cdot 3 = 0+12 = 12$.
Assim, $AB=${m([4, 6], [10, 12])}$.`,
            r`**Agora inverta a ordem ($BA$)** — linha de $B$ por coluna de $A$:
- $(1,1)$: $2\cdot 1 + 0\cdot 3 = 2$, $\quad (1,2)$: $2\cdot 2 + 0\cdot 4 = 4$.
- $(2,1)$: $1\cdot 1 + 3\cdot 3 = 10$, $\quad (2,2)$: $1\cdot 2 + 3\cdot 4 = 14$.
Assim, $BA=${m([2, 4], [10, 14])}\ne AB$.`,
          ],
          answer: r`$AB=${m([4, 6], [10, 12])}$ e $BA=${m([2, 4], [10, 14])}$; logo $AB\ne BA$.`,
          takeaway: r`Na álgebra de matrizes, **a ordem importa**. Multiplicar pela esquerda não é a mesma coisa que multiplicar pela direita.`,
        },
        {
          type: "compare",
          title: "Álgebra dos números vs. Álgebra das matrizes",
          left: {
            label: "Vale igual aos números",
            tone: "good",
            items: [
              r`Associatividade: $(AB)C = A(BC)$.`,
              r`Distributividade: $A(B+C) = AB+AC$ e $(A+B)C = AC+BC$.`,
              r`Elemento neutro: $AI = IA = A$ (com tamanhos compatíveis).`,
            ],
          },
          right: {
            label: "PROIBIDO assumir em matrizes",
            tone: "bad",
            items: [
              r`Comutatividade: em geral **$AB \ne BA$** (e às vezes só um deles existe!).`,
              r`Anulamento: pode existir $AB = 0$ (ou $A^2=0$) com $A\ne 0$ e $B\ne 0$.`,
              r`Cancelamento: $AB = AC$ com $A\ne 0$ **não** garante $B=C$ (só se $A$ tiver inversa).`,
            ],
          },
        },
        {
          type: "text",
          text: r`Existe outra leitura poderosíssima do produto: quando você multiplica uma matriz $A$ por um vetor coluna $x$, o resultado $Ax$ é uma **combinação linear das colunas de $A$**, usando as entradas de $x$ como pesos. Por exemplo: $${m([1, 2], [3, 4])}${col(5, 6)}=5${col(1, 3)}+6${col(2, 4)}.$$ Guarde essa imagem na cabeça: ela é a chave para entender sistemas lineares, espaço gerado e imagem.`,
        },
        {
          type: "checkpoint",
          question: r`Se $A$ é uma matriz $2\times 3$ e $B$ é $3\times 4$, o que podemos afirmar sobre $AB$ e $BA$?`,
          options: [
            {
              label: r`$AB$ é $2\times 4$, e $BA$ não existe`,
              correct: true,
              feedback: r`Perfeito! Em $AB$ temos $(2\times 3)\cdot(3\times 4)$: os números do meio ($3$ e $3$) batem, sobrando $2\times 4$. Já em $BA$ teríamos $(3\times 4)\cdot(2\times 3)$: $4\ne 2$, então $BA$ não está definido.`,
            },
            {
              label: r`$AB$ é $3\times 3$, e $BA$ é $4\times 2$`,
              feedback: r`Atenção à regra do dominó: os números de dentro ($3$ e $3$) precisam ser iguais para o produto existir, e o tamanho final vem dos números **de fora** ($2\times 4$).`,
            },
            {
              label: r`Ambos $AB$ e $BA$ existem e têm tamanho $2\times 4$`,
              feedback: r`Em $BA$, a primeira matriz tem $4$ colunas e a segunda tem $2$ linhas ($4\ne 2$), então não dá nem para encaixar linha por coluna.`,
            },
          ],
        },
      ],
    },
    {
      id: "transposta-inversa",
      title: "Transposta e inversa",
      blocks: [
        {
          type: "text",
          text: r`A **transposta** $A^T$ simplesmente vira a matriz de lado, trocando linhas por colunas: a linha $i$ de $A$ vira a coluna $i$ de $A^T$, ou seja, $(A^T)_{ij}=a_{ji}$. Se $A$ tem tamanho $m\times n$, então $A^T$ tem tamanho $n\times m$.`,
        },
        {
          type: "formula",
          title: "Propriedades da transposta",
          text: r`$$(A^T)^T=A, \qquad (A+B)^T=A^T+B^T, \qquad (kA)^T=kA^T, \qquad (AB)^T=B^TA^T$$`,
        },
        {
          type: "text",
          text: r`Já a **inversa** faz o papel do recíproco $1/a$ dos números: uma matriz quadrada $A$ é **inversível** se existe uma matriz $A^{-1}$ tal que $AA^{-1}=A^{-1}A=I$. Nem toda matriz quadrada tem inversa: ela existe exatamente quando $\det A \ne 0$ (como veremos nas aulas de determinante).`,
        },
        {
          type: "intuition",
          title: "Por que a ordem inverte em (AB)^T e (AB)^{-1}?",
          text: r`Pense em calçar meia ($B$) e depois sapato ($A$): para desfazer o processo $(AB)^{-1}$, você não tira a meia primeiro! Precisa tirar o sapato ($A^{-1}$) e só depois a meia ($B^{-1}$), ficando $B^{-1}A^{-1}$. Na transposta $(AB)^T = B^TA^T$ a ordem também inverte para os tamanhos baterem: se $A$ é $2\times 3$ e $B$ é $3\times 4$, $AB$ é $2\times 4$, $(AB)^T$ é $4\times 2$, e só $B^TA^T$ ($4\times 3$ vezes $3\times 2$) consegue ter tamanho $4\times 2$.`,
        },
        {
          type: "formula",
          title: "Fórmula rápida da inversa 2×2",
          text: r`$$${m(["a", "b"], ["c", "d"])}^{-1}=\frac{1}{ad-bc}${m(["d", "-b"], ["-c", "a"])},\qquad\text{desde que }ad-bc\ne 0.$$ Troque os dois elementos da diagonal principal de lugar, troque o sinal dos dois de fora e divida tudo pelo determinante $ad-bc$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Calculando a inversa 2×2 e conferindo",
          open: true,
          statement: r`Calcule a matriz inversa de $A=${m([2, 1], [5, 3])}$.`,
          understand: r`Como $A$ é $2\times 2$, verificamos primeiro se o determinante $ad-bc$ é diferente de zero; se for, aplicamos a fórmula e conferimos multiplicando $AA^{-1}$.`,
          steps: [
            r`**Calcule o determinante:** $$\det A = 2\cdot 3 - 1\cdot 5 = 6 - 5 = 1 \ne 0.$$ Como não deu zero, $A^{-1}$ existe.`,
            r`**Aplique a fórmula:** troque $2$ e $3$ de lugar na diagonal principal, e troque o sinal de $1$ e $5$: $$A^{-1}=\frac{1}{1}${m([3, -1], [-5, 2])}=${m([3, -1], [-5, 2])}.$$`,
            r`**Confira multiplicando $AA^{-1}$:** $${m([2, 1], [5, 3])}${m([3, -1], [-5, 2])}=${m(["6-5", "-2+2"], ["15-15", "-5+6"])}=${m([1, 0], [0, 1])}=I.$$`,
          ],
          answer: r`$A^{-1}=${m([3, -1], [-5, 2])}$`,
          pitfalls: [
            r`Esquecer de dividir por $ad-bc$ quando o determinante não é $1$ (por exemplo, se $\det A = -2$, cada entrada precisa ser multiplicada por $-1/2$).`,
          ],
        },
        {
          type: "text",
          text: r`Para matrizes maiores ($3\times 3$, $4\times 4$, ...), o jeito padrão é o método de Gauss-Jordan: monte a matriz estendida $[A\,|\,I]$ e aplique operações de linha até transformar o lado esquerdo em $I$. Quando chegar em $[I\,|\,B]$, a matriz $B$ do lado direito será exatamente $A^{-1}$.`,
        },
        {
          type: "formula",
          title: "Propriedades da inversa",
          text: r`$$(A^{-1})^{-1}=A, \qquad (AB)^{-1}=B^{-1}A^{-1}, \qquad (A^T)^{-1}=(A^{-1})^T, \qquad (kA)^{-1}=\frac{1}{k}A^{-1}\ (k\ne 0).$$`,
        },
        {
          type: "warning",
          text: r`Dois erros clássicos de prova: **1)** escrever $(AB)^{-1}=A^{-1}B^{-1}$ sem inverter a ordem; **2)** achar que $(A+B)^{-1}=A^{-1}+B^{-1}$ (a inversa **não** distribui na soma, assim como $\frac{1}{a+b}\ne\frac{1}{a}+\frac{1}{b}$!).`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(
        r`Calcule $A+B$, com $A=${m([1, 2], [3, 4])}$ e $B=${m([0, 1], [-1, 2])}$.`,
        r`Some entrada por entrada, na mesma posição.`,
        [r`$${m(["1+0", "2+1"], ["3-1", "4+2"])}$.`],
        r`$${m([1, 3], [2, 6])}$`,
      ),
      ex(
        r`Calcule $3A$, com $A=${m([2, -1], [0, 4])}$.`,
        r`Multiplique cada entrada por $3$.`,
        [r`$${m(["3\\cdot2", "3\\cdot(-1)"], ["3\\cdot0", "3\\cdot4"])}$.`],
        r`$${m([6, -3], [0, 12])}$`,
      ),
      ex(
        r`Se $A$ é $2\times3$ e $B$ é $3\times4$, o produto $AB$ existe? Qual o tamanho? E $BA$?`,
        r`Colunas da primeira = linhas da segunda.`,
        [
          r`$AB$: $3$ colunas de $A$ e $3$ linhas de $B$. Existe, e é $2\times4$.`,
          r`$BA$: $4$ colunas de $B$ e $2$ linhas de $A$. Não existe.`,
        ],
        r`$AB$ é $2\times4$; $BA$ não existe`,
      ),
      ex(
        r`Calcule a transposta de $${m([1, 2, 3], [4, 5, 6])}$.`,
        r`A linha 1 vira a coluna 1.`,
        [r`A primeira linha $(1,2,3)$ vira a primeira coluna, e $(4,5,6)$ vira a segunda.`],
        r`$${m([1, 4], [2, 5], [3, 6])}$`,
      ),
      ex(
        r`Seja $A=(a_{ij})$ a matriz $3\times3$ com $a_{ij}=i+2j$. Quanto vale $a_{23}$? Escreva $A$.`,
        r`$i$ é a linha e $j$ a coluna.`,
        [
          r`$a_{23}=2+2\cdot3=8$.`,
          r`Linha 1: $3,5,7$. Linha 2: $4,6,8$. Linha 3: $5,7,9$.`,
        ],
        r`$a_{23}=8$; $A=${m([3, 5, 7], [4, 6, 8], [5, 7, 9])}$`,
      ),
    ],
    [
      ex(
        r`Calcule $AB$, com $A=${m([1, 2], [3, 4])}$ e $B=${m([2, 0], [1, 3])}$.`,
        r`Linha de $A$ vezes coluna de $B$.`,
        [
          r`$(1,1)$: $1\cdot2+2\cdot1=4$; $(1,2)$: $1\cdot0+2\cdot3=6$.`,
          r`$(2,1)$: $3\cdot2+4\cdot1=10$; $(2,2)$: $3\cdot0+4\cdot3=12$.`,
        ],
        r`$${m([4, 6], [10, 12])}$`,
      ),
      ex(
        r`Com as mesmas matrizes do exercício anterior, calcule $BA$ e compare com $AB$.`,
        r`Agora é linha de $B$ vezes coluna de $A$.`,
        [
          r`$(1,1)$: $2\cdot1+0\cdot3=2$; $(1,2)$: $2\cdot2+0\cdot4=4$.`,
          r`$(2,1)$: $1\cdot1+3\cdot3=10$; $(2,2)$: $1\cdot2+3\cdot4=14$.`,
          r`$BA\ne AB$: o produto de matrizes não é comutativo.`,
        ],
        r`$BA=${m([2, 4], [10, 14])}\ne AB$`,
      ),
      ex(
        r`Calcule a inversa de $${m([2, 1], [5, 3])}$.`,
        r`Use a fórmula da $2\times2$: troque a diagonal, troque o sinal de fora, divida pelo determinante.`,
        [
          r`$\det=2\cdot3-1\cdot5=1$.`,
          r`Inversa: $\frac11${m([3, -1], [-5, 2])}$.`,
        ],
        r`$${m([3, -1], [-5, 2])}$`,
      ),
      ex(
        r`Encontre $X$ tal que $2X-A=B$, com $A=${m([1, 1], [0, 2])}$ e $B=${m([3, -1], [4, 0])}$.`,
        r`Isole $X$ como numa equação de números.`,
        [
          r`$2X=A+B=${m([4, 0], [4, 2])}$.`,
          r`$X=\frac12(A+B)$.`,
        ],
        r`$X=${m([2, 0], [2, 1])}$`,
      ),
      ex(
        r`Calcule $A^TA$, com $A=${m([1, 2], [0, 1], [1, 0])}$.`,
        r`$A^T$ é $2\times3$, então $A^TA$ é $2\times2$. A entrada $(i,j)$ é o produto da coluna $i$ de $A$ com a coluna $j$.`,
        [
          r`Colunas de $A$: $c_1=(1,0,1)$ e $c_2=(2,1,0)$.`,
          r`$c_1\cdot c_1=2$, $c_1\cdot c_2=2$, $c_2\cdot c_2=5$.`,
        ],
        r`$A^TA=${m([2, 2], [2, 5])}$`,
      ),
    ],
    [
      ex(
        r`Encontre $x$ e $y$ tais que $${m([1, "x"], ["y", 2])}${col(1, 1)}=${col(3, 5)}$.`,
        r`Faça o produto e iguale entrada por entrada.`,
        [r`O produto dá $${col("1+x", "y+2")}$.`, r`$1+x=3$ e $y+2=5$.`],
        r`$x=2$, $y=3$`,
      ),
      ex(
        r`Seja $A=${m([0, 1], [0, 0])}$. Calcule $A^2$. O que isso mostra?`,
        r`Faça $A\cdot A$.`,
        [
          r`$A^2=${m(["0\\cdot0+1\\cdot0", "0\\cdot1+1\\cdot0"], ["0", "0"])}=${m([0, 0], [0, 0])}$.`,
          r`$A\ne0$, mas $A^2=0$: com matrizes, "$A^2=0$" não implica "$A=0$", diferente dos números.`,
        ],
        r`$A^2=0$, mesmo com $A\ne0$`,
      ),
      ex(
        r`Seja $A$ inversível com $A^2=A$. Mostre que $A=I$.`,
        r`Multiplique os dois lados por $A^{-1}$.`,
        [
          r`$A^{-1}A^2=A^{-1}A$.`,
          r`O lado esquerdo é $(A^{-1}A)A=IA=A$; o direito é $I$.`,
        ],
        r`$A=I$`,
      ),
      ex(
        r`Calcule a inversa de $${m([1, 2], [3, 4])}$.`,
        r`Determinante primeiro.`,
        [
          r`$\det=4-6=-2$.`,
          r`$A^{-1}=-\frac12${m([4, -2], [-3, 1])}$.`,
        ],
        r`$${m([-2, 1], ["\\frac32", "-\\frac12"])}$`,
      ),
      ex(
        r`Para quais valores de $k$ a matriz $${m(["k", 2], [2, "k"])}$ é inversível?`,
        r`Uma $2\times2$ é inversível quando $ad-bc\ne0$.`,
        [r`$\det=k^2-4$.`, r`$k^2-4\ne0\iff k\ne\pm2$.`],
        r`$k\ne2$ e $k\ne-2$`,
      ),
    ],
    [
      ex(
        r`Encontre todas as matrizes $X$, $2\times2$, que comutam com $A=${m([1, 1], [0, 1])}$, isto é, $AX=XA$.`,
        r`Escreva $X=${m(["a", "b"], ["c", "d"])}$ e compare $AX$ com $XA$.`,
        [
          r`$AX=${m(["a+c", "b+d"], ["c", "d"])}$ e $XA=${m(["a", "a+b"], ["c", "c+d"])}$.`,
          r`Igualando: $a+c=a\Rightarrow c=0$; $b+d=a+b\Rightarrow d=a$; $d=c+d\Rightarrow c=0$.`,
        ],
        r`$X=${m(["a", "b"], [0, "a"])}$, com $a,b$ quaisquer`,
      ),
      ex(
        r`Se $A^3=0$, mostre que $I-A$ é inversível e que $(I-A)^{-1}=I+A+A^2$.`,
        r`Multiplique $(I-A)(I+A+A^2)$ e veja o que sobra.`,
        [
          r`$(I-A)(I+A+A^2)=I+A+A^2-A-A^2-A^3=I-A^3$.`,
          r`Como $A^3=0$, o produto é $I$. (Na outra ordem a conta é igual.)`,
        ],
        r`$(I-A)^{-1}=I+A+A^2$`,
      ),
      ex(
        r`Calcule $A^n$ para $A=${m([1, 1], [0, 1])}$.`,
        r`Calcule $A^2$ e $A^3$ e procure o padrão.`,
        [
          r`$A^2=${m([1, 2], [0, 1])}$, $A^3=${m([1, 3], [0, 1])}$.`,
          r`Por indução: se $A^n=${m([1, "n"], [0, 1])}$, então $A^{n+1}=A^nA=${m([1, "n+1"], [0, 1])}$.`,
        ],
        r`$A^n=${m([1, "n"], [0, 1])}$`,
      ),
      ex(
        r`Mostre que $(AB)^{-1}=B^{-1}A^{-1}$, para $A$ e $B$ inversíveis.`,
        r`Mostre que o produto dá $I$.`,
        [
          r`$(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I$.`,
          r`Na outra ordem: $(B^{-1}A^{-1})(AB)=B^{-1}IB=I$.`,
        ],
        r`$(AB)^{-1}=B^{-1}A^{-1}$ (a ordem inverte)`,
      ),
      ex(
        r`O **traço** $\operatorname{tr}(A)$ é a soma da diagonal, e vale $\operatorname{tr}(AB)=\operatorname{tr}(BA)$. Mostre que não existem matrizes $A,B$ ($n\times n$) com $AB-BA=I$.`,
        r`Tome o traço dos dois lados.`,
        [
          r`$\operatorname{tr}(AB-BA)=\operatorname{tr}(AB)-\operatorname{tr}(BA)=0$.`,
          r`Mas $\operatorname{tr}(I)=n\ne0$. Contradição.`,
        ],
        r`Impossível: o traço do lado esquerdo é $0$ e o de $I$ é $n$`,
      ),
    ],
  ],
  moreTopics: [],
};

export const parametrizacao: Lesson = {
  slug: "parametrizacao-e-espacos-gerados",
  title: "Parametrização e Espaços Gerados",
  summary: "Retas e planos em forma paramétrica, combinação linear e o espaço gerado.",
  goals: [
    "Escrever retas e planos em forma paramétrica",
    "Decidir se um vetor é combinação linear de outros",
    "Descrever o espaço gerado por alguns vetores",
    "Passar da forma paramétrica para a equação e vice-versa",
  ],
  sections: [
    {
      id: "retas-planos",
      title: "Retas e planos em forma paramétrica",
      blocks: [
        {
          type: "text",
          text: r`No plano $\mathbb R^2$, você estava acostumado a escrever uma reta como $y=ax+b$. Mas no espaço $\mathbb R^3$, uma única equação linear define um **plano**, não uma reta! Para descrever retas e planos em qualquer dimensão de um jeito uniforme, usamos a **forma paramétrica**.`,
        },
        {
          type: "intuition",
          title: "Pense como um GPS",
          text: r`Para descrever uma reta, você só precisa de um **ponto de partida** $P$ e de uma **direção** $\vec v$. O parâmetro $t\in\mathbb R$ funciona como um controle deslizante: para $t=0$ você está em $P$; para $t=1$, deu um passo $\vec v$ para frente; para $t=-2$, andou dois passos para trás. Já num **plano**, você precisa de **duas direções não paralelas** $\vec u$ e $\vec v$, com dois controles independentes $s$ e $t$.`,
        },
        {
          type: "formula",
          title: "Equação paramétrica de reta e plano",
          text: r`$$\text{Reta: } X = P + t\,\vec v \quad (t\in\mathbb R)$$ $$\text{Plano: } X = P + s\,\vec u + t\,\vec v \quad (s,t\in\mathbb R,\ \text{com }\vec u\text{ e }\vec v\text{ não paralelos})$$ Aqui $X=(x,y,z)$ representa um ponto genérico da reta ou do plano.`,
        },
        {
          type: "recipe",
          title: "Como parametrizar uma reta que passa por dois pontos A e B",
          steps: [
            r`Escolha um dos pontos como ponto inicial $P$ (por exemplo, $P=A$).`,
            r`Calcule o vetor direção indo de $A$ até $B$: $\vec v = B - A$.`,
            r`Monte $X = A + t\,\vec v$ e junte coordenada por coordenada.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Parametrizando a reta por dois pontos",
          open: true,
          statement: r`Parametrize a reta que passa por $A=(1,0,2)$ e $B=(3,1,1)$.`,
          understand: r`Temos dois pontos da reta, mas ainda falta o vetor direção. Subtraindo $B-A$ obtemos o deslocamento entre eles, que serve perfeitamente como direção $\vec v$.`,
          steps: [
            r`**Encontre a direção $\vec v$:** $$\vec v = B - A = (3-1,\ 1-0,\ 1-2) = (2,1,-1).$$`,
            r`**Escreva $X = A + t\,\vec v$:** $$(x,y,z) = (1,0,2) + t(2,1,-1) = (1+2t,\ t,\ 2-t).$$`,
            r`**Teste rápido:** para $t=0$ dá $(1,0,2)=A$; para $t=1$ dá $(3,1,1)=B$. Tudo certo!`,
          ],
          answer: r`$(x,y,z)=(1+2t,\ t,\ 2-t)$, com $t\in\mathbb R$`,
          takeaway: r`A mesma reta tem **infinitas** parametrizações: você pode escolher $B$ como ponto inicial ou trocar $\vec v$ por qualquer múltiplo não nulo como $(4,2,-2)$ — o conjunto de pontos gerado é exatamente o mesmo.`,
        },
        {
          type: "warning",
          text: r`Para um plano, os dois vetores direção $\vec u$ e $\vec v$ **não podem ser paralelos** (múltiplos um do outro). Se $\vec v = 2\vec u$, então $P+s\vec u+t(2\vec u)=P+(s+2t)\vec u$, o que gera apenas uma **reta**, e não um plano.`,
        },
      ],
    },
    {
      id: "combinacao",
      title: "Combinação linear",
      blocks: [
        {
          type: "text",
          text: r`Dados vetores $\vec v_1,\dots,\vec v_k$, uma **combinação linear** deles é qualquer vetor montado somando múltiplos desses vetores: $a_1\vec v_1+\dots+a_k\vec v_k$, onde os números $a_1,\dots,a_k\in\mathbb R$ são chamados de **pesos** ou coeficientes.`,
        },
        {
          type: "intuition",
          title: "Receita com ingredientes vetoriais",
          text: r`Pense nos vetores $\vec v_1,\dots,\vec v_k$ como ingredientes básicos e em $\vec w$ como o prato pronto. Perguntar se $\vec w$ é combinação linear dos $\vec v_i$ é exatamente perguntar: *"existem quantidades $a_1,\dots,a_k$ que, misturadas, dão $\vec w$?"* Na prática, isso sempre vira um **sistema linear** nas incógnitas $a_1,\dots,a_k$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Testando se um vetor é combinação linear",
          open: true,
          statement: r`O vetor $\vec w=(1,2,3)$ é combinação linear de $\vec v_1=(1,0,1)$ e $\vec v_2=(0,1,1)$?`,
          understand: r`Queremos saber se existem números reais $a$ e $b$ tais que $a(1,0,1)+b(0,1,1)=(1,2,3)$. Se o sistema tiver solução, a resposta é sim.`,
          steps: [
            r`**Monte a equação vetorial e agrupe as coordenadas:** $$a(1,0,1)+b(0,1,1) = (a,\ 0,\ a) + (0,\ b,\ b) = (a,\ b,\ a+b).$$`,
            r`**Iguale ao vetor $\vec w=(1,2,3)$ coordenada por coordenada:** $$\begin{cases} a = 1 \\ b = 2 \\ a + b = 3 \end{cases}$$`,
            r`**Resolva e confira TODAS as equações:** das duas primeiras já sai $a=1$ e $b=2$. Substituindo na terceira: $a+b = 1+2 = 3$. Bateu!`,
          ],
          answer: r`Sim: $(1,2,3) = 1\cdot(1,0,1) + 2\cdot(0,1,1)$.`,
          pitfalls: [
            r`Achar $a$ e $b$ usando só as duas primeiras coordenadas e **esquecer de testar a terceira**. Se o alvo fosse $(1,2,5)$, também sairia $a=1$ e $b=2$, mas $1+2=3\ne 5$ mostraria que **não** é combinação linear.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Com os mesmos vetores $\vec v_1=(1,0,1)$ e $\vec v_2=(0,1,1)$, o vetor $(1,1,1)$ é combinação linear deles?`,
          options: [
            {
              label: r`Sim, com $a=1$ e $b=1$`,
              feedback: r`Olhe para a 3ª coordenada! Com $a=1$ e $b=1$, obtemos $(1,1,1+1)=(1,1,2)\ne (1,1,1)$.`,
            },
            {
              label: r`Não, pois as duas primeiras coordenadas forçam $a=1$ e $b=1$, mas a terceira exigiria $a+b=1$`,
              correct: true,
              feedback: r`Exato! O sistema fica impossível ($1+1=1$ é falso), então $(1,1,1)$ está fora das combinações de $\vec v_1$ e $\vec v_2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "gerado",
      title: "O espaço gerado",
      blocks: [
        {
          type: "text",
          text: r`O **espaço gerado** por $\vec v_1,\dots,\vec v_k$ — escrito como $\operatorname{span}\{\vec v_1,\dots,\vec v_k\}$ ou $[\vec v_1,\dots,\vec v_k]$ — é a coleção de **todas** as combinações lineares possíveis desses vetores. Repare que ele **sempre passa pela origem** $\vec 0$, pois basta escolher todos os pesos iguais a zero ($0\vec v_1+\dots+0\vec v_k=\vec 0$).`,
        },
        {
          type: "intuition",
          title: "Tudo o que você consegue alcançar a partir da origem",
          text: r`Se você está parado na origem e tem permissão de andar quanto quiser nas direções $\vec v_1,\dots,\vec v_k$, o $\operatorname{span}$ é o mapa completo de todos os lugares que você consegue visitar.`,
        },
        {
          type: "list",
          items: [
            r`**1 vetor não nulo:** gera uma **reta pela origem**.`,
            r`**2 vetores não paralelos:** geram um **plano pela origem**.`,
            r`**2 vetores paralelos:** o segundo é múltiplo do primeiro, então não traz direção nova — continuam gerando só uma **reta**.`,
            r`**3 vetores em $\mathbb R^3$ fora de um mesmo plano:** permitem alcançar qualquer ponto, gerando $\mathbb R^3$ inteiro.`,
          ],
        },
        {
          type: "recipe",
          title: "Como provar que os vetores geram todo o R^n",
          steps: [
            r`Escreva um vetor **genérico** do espaço — por exemplo, $(x,y)$ em $\mathbb R^2$ ou $(x,y,z)$ em $\mathbb R^3$.`,
            r`Monte o sistema $a_1\vec v_1+\dots+a_k\vec v_k = (x,y,\dots)$ nas incógnitas $a_1,\dots,a_k$.`,
            r`Mostre que existe fórmula para $a_1,\dots,a_k$ **para qualquer** escolha de $x,y,\dots$ (sem nenhuma restrição).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Provando que dois vetores geram todo o R^2",
          open: true,
          statement: r`Mostre que $\operatorname{span}\{(1,1),(1,-1)\}=\mathbb R^2$.`,
          understand: r`Para provar que o espaço gerado é o $\mathbb R^2$ inteiro, pegamos um ponto qualquer $(x,y)\in\mathbb R^2$ e mostramos que sempre dá para achar pesos $a$ e $b$ tais que $a(1,1)+b(1,-1)=(x,y)$.`,
          steps: [
            r`**Monte o sistema para $(x,y)$ genérico:** $$(a+b,\ a-b) = (x,\ y) \iff \begin{cases} a+b = x \\ a-b = y \end{cases}$$`,
            r`**Some as duas equações** para eliminar $b$: $$2a = x+y \implies a = \frac{x+y}{2}.$$`,
            r`**Substitua $a$** (ou subtraia as equações) para achar $b$: $$2b = x-y \implies b = \frac{x-y}{2}.$$`,
            r`**Conclua:** para qualquer $(x,y)$ que alguém escolher, existem pesos $a$ e $b$ bem definidos — nenhuma divisão por zero aparece.`,
          ],
          answer: r`Todo $(x,y)\in\mathbb R^2$ se escreve como $\dfrac{x+y}{2}(1,1)+\dfrac{x-y}{2}(1,-1)$, logo o espaço gerado é $\mathbb R^2$.`,
        },
        {
          type: "checkpoint",
          question: r`O plano de equação $x+y+z=2$ em $\mathbb R^3$ pode ser o espaço gerado $\operatorname{span}\{\vec u,\vec v\}$ de dois vetores?`,
          options: [
            {
              label: r`Sim, porque todo plano tem dimensão $2$ e pode ser gerado por dois vetores`,
              feedback: r`Cuidado! Dois vetores geram um plano **que passa pela origem**, pois $0\vec u+0\vec v=(0,0,0)$. Mas $(0,0,0)$ não satisfaz $0+0+0=2$.`,
            },
            {
              label: r`Não, porque todo espaço gerado contém a origem $(0,0,0)$ e esse plano não passa por ela`,
              correct: true,
              feedback: r`Na mosca! Todo $\operatorname{span}$ contém o vetor nulo (basta usar pesos zero). Planos que não passam pela origem são planos "transladados", da forma $P+\operatorname{span}\{\vec u,\vec v\}$ com $P\ne \vec 0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "equacao",
      title: "Da forma paramétrica para a equação",
      blocks: [
        {
          type: "text",
          text: r`Um plano pela origem em $\mathbb R^3$ pode ser descrito de duas maneiras complementares: pela **lista de geradores** (forma paramétrica) ou por **uma equação cartesiana** do tipo $ax+by+cz=0$. Saber traduzir de uma para a outra é essencial.`,
        },
        {
          type: "compare",
          title: "Forma paramétrica vs. Equação cartesiana",
          left: {
            label: "Forma paramétrica (geradores)",
            tone: "neutral",
            items: [
              r`Ótima para **fabricar pontos** do plano: basta escolher valores de $s$ e $t$.`,
              r`Mostra diretamente as **direções** que vivem dentro do plano.`,
              r`Mais trabalhosa para testar se um ponto dado pertence ao plano (exige resolver sistema).`,
            ],
          },
          right: {
            label: "Equação cartesiana (ax+by+cz=0)",
            tone: "neutral",
            items: [
              r`Ótima para **testar pertencimento**: substitua $(x,y,z)$ e veja se dá zero.`,
              r`O vetor $(a,b,c)$ dos coeficientes é o **vetor normal** (perpendicular ao plano).`,
              r`Um pouco mais escondida para listar pontos sem isolar uma variável antes.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como converter nos dois sentidos (em R^3)",
          steps: [
            r`**Geradores $\to$ Equação:** calcule um vetor normal $\vec n=(a,b,c)$ perpendicular a ambos os geradores (por exemplo, via produto vetorial $\vec n=\vec u\times\vec v$). A equação do plano pela origem será $ax+by+cz=0$.`,
            r`**Equação $\to$ Geradores:** isole uma variável na equação, chame as outras duas de parâmetros $s$ e $t$, e separe o vetor em $s(\dots)+t(\dots)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Passando dos geradores para a equação e de volta",
          open: true,
          statement: r`**(a)** Encontre a equação do plano $\operatorname{span}\{(1,1,0),(1,0,1)\}$. **(b)** Encontre dois geradores para o plano $x-2y+z=0$.`,
          understand: r`Em (a), queremos achar a relação entre $x,y,z$ usando um vetor normal perpendicular aos dois geradores. Em (b), fazemos o caminho inverso isolando $x$ e parametrizando as variáveis livres.`,
          steps: [
            r`**Parte (a) — Calcule o vetor normal pelo produto vetorial:** $$\vec n = (1,1,0)\times(1,0,1) = (1\cdot 1 - 0\cdot 0,\ 0\cdot 1 - 1\cdot 1,\ 1\cdot 0 - 1\cdot 1) = (1,-1,-1).$$`,
            r`**Monte e confira a equação:** como o plano passa pela origem, a equação é $1x - 1y - 1z = 0$, isto é, $x-y-z=0$. Conferindo nos geradores: $(1,1,0)\mapsto 1-1-0=0$ ✓ e $(1,0,1)\mapsto 1-0-1=0$ ✓.`,
            r`**Parte (b) — Isole uma variável em $x-2y+z=0$:** $$x = 2y - z.$$`,
            r`**Chame as variáveis livres de $y=s$ e $z=t$ e separe os parâmetros:** $$(x,y,z) = (2s-t,\ s,\ t) = s(2,1,0) + t(-1,0,1).$$`,
          ],
          answer: r`**(a)** $x-y-z=0$. **(b)** $\operatorname{span}\{(2,1,0),(-1,0,1)\}$.`,
          takeaway: r`Na volta (equação $\to$ paramétrica), os vetores que multiplicam cada parâmetro são automaticamente os geradores do plano.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(
        r`Parametrize a reta que passa por $P=(1,2)$ com direção $\vec v=(3,-1)$.`,
        r`$X=P+t\vec v$.`,
        [r`$(x,y)=(1,2)+t(3,-1)$.`],
        r`$(x,y)=(1+3t,\ 2-t)$`,
      ),
      ex(
        r`Parametrize a reta que passa por $A=(1,0,2)$ e $B=(3,1,1)$.`,
        r`A direção é $B-A$.`,
        [r`$\vec v=(2,1,-1)$.`, r`$X=(1,0,2)+t(2,1,-1)$.`],
        r`$(1+2t,\ t,\ 2-t)$`,
      ),
      ex(
        r`$(5,1)$ é combinação linear de $(1,1)$ e $(1,-1)$?`,
        r`Resolva $a(1,1)+b(1,-1)=(5,1)$.`,
        [r`$a+b=5$ e $a-b=1$.`, r`Somando: $a=3$; então $b=2$.`],
        r`Sim: $(5,1)=3(1,1)+2(1,-1)$`,
      ),
      ex(
        r`Parametrize o plano gerado por $\vec u=(1,0,1)$ e $\vec v=(0,1,1)$.`,
        r`É um plano pela origem: $X=s\vec u+t\vec v$.`,
        [r`$s(1,0,1)+t(0,1,1)=(s,\ t,\ s+t)$.`],
        r`$(x,y,z)=(s,\ t,\ s+t)$`,
      ),
      ex(
        r`$(2,4,6)$ pertence a $\operatorname{span}\{(1,2,3)\}$?`,
        r`É um múltiplo?`,
        [r`$(2,4,6)=2(1,2,3)$.`],
        r`Sim`,
      ),
    ],
    [
      ex(
        r`$(1,2,3)$ pertence a $\operatorname{span}\{(1,0,1),(0,1,1)\}$?`,
        r`Resolva $a(1,0,1)+b(0,1,1)=(1,2,3)$ e confira as três coordenadas.`,
        [r`$(a,b,a+b)=(1,2,3)$: $a=1$, $b=2$, e $a+b=3$ ✓.`],
        r`Sim`,
      ),
      ex(
        r`$(1,1,1)$ pertence a $\operatorname{span}\{(1,0,1),(0,1,1)\}$?`,
        r`Mesmo sistema, outro lado direito.`,
        [r`$a=1$, $b=1$, mas a terceira pede $a+b=1$, e dá $2$.`],
        r`Não`,
      ),
      ex(
        r`Encontre a equação do plano $\operatorname{span}\{(1,0,1),(0,1,1)\}$.`,
        r`Os vetores do plano são $(s,t,s+t)$: veja que relação as coordenadas obedecem.`,
        [r`$z=s+t=x+y$.`],
        r`$x+y-z=0$`,
      ),
      ex(
        r`Parametrize o plano $x-2y+z=0$ e dê dois geradores.`,
        r`Isole $x$ e chame as outras de parâmetros.`,
        [r`$x=2y-z$; com $y=s$, $z=t$: $(2s-t,\ s,\ t)$.`, r`$=s(2,1,0)+t(-1,0,1)$.`],
        r`$(2s-t,\ s,\ t)$; geradores $(2,1,0)$ e $(-1,0,1)$`,
      ),
      ex(
        r`Parametrize a reta interseção dos planos $x+y+z=0$ e $x-y=0$.`,
        r`Resolva o sistema com as duas equações e deixe uma variável livre.`,
        [r`$x=y$; então $z=-x-y=-2x$.`, r`Com $x=t$: $(t,\ t,\ -2t)$.`],
        r`$(t,\ t,\ -2t)$, direção $(1,1,-2)$`,
      ),
    ],
    [
      ex(
        r`Para qual $k$ o vetor $(1,k,5)$ pertence a $\operatorname{span}\{(1,1,1),(0,1,2)\}$?`,
        r`Use a primeira e a terceira coordenada para achar os pesos.`,
        [
          r`$a(1,1,1)+b(0,1,2)=(a,\ a+b,\ a+2b)$.`,
          r`$a=1$ e $a+2b=5\Rightarrow b=2$.`,
          r`A segunda coordenada é $a+b=3$, então $k=3$.`,
        ],
        r`$k=3$`,
      ),
      ex(
        r`$\operatorname{span}\{(1,2),(2,4)\}=\mathbb R^2$?`,
        r`Os vetores são paralelos?`,
        [r`$(2,4)=2(1,2)$: o segundo não acrescenta direção nova.`, r`O gerado é a reta $y=2x$.`],
        r`Não: é a reta $y=2x$`,
      ),
      ex(
        r`Mostre que $\operatorname{span}\{(1,1),(1,-1)\}=\mathbb R^2$.`,
        r`Escreva um $(x,y)$ qualquer como combinação.`,
        [
          r`$a+b=x$ e $a-b=y$.`,
          r`$a=\frac{x+y}{2}$ e $b=\frac{x-y}{2}$, que existem para qualquer $(x,y)$.`,
        ],
        r`Todo $(x,y)=\frac{x+y}{2}(1,1)+\frac{x-y}{2}(1,-1)$`,
      ),
      ex(
        r`Encontre a equação de $\operatorname{span}\{(1,1,0),(1,0,1)\}$.`,
        r`Produto vetorial para achar a normal.`,
        [
          r`$(1,1,0)\times(1,0,1)=(1,-1,-1)$.`,
          r`Equação $x-y-z=0$; os dois geradores satisfazem.`,
        ],
        r`$x-y-z=0$`,
      ),
      ex(
        r`Parametrize o plano $x+y+z=1$. Ele é um espaço gerado?`,
        r`Isole $x$. O plano passa pela origem?`,
        [
          r`$x=1-y-z$: $(1-s-t,\ s,\ t)=(1,0,0)+s(-1,1,0)+t(-1,0,1)$.`,
          r`A origem não satisfaz $0+0+0=1$: não é um espaço gerado (todo gerado contém a origem). É um plano "transladado".`,
        ],
        r`$(1,0,0)+s(-1,1,0)+t(-1,0,1)$; não é gerado, porque não passa pela origem`,
      ),
    ],
    [
      ex(
        r`Para quais $a,b$ o vetor $(1,0,0)$ pertence a $\operatorname{span}\{(1,a,0),(0,1,b)\}$?`,
        r`Escreva o sistema e veja quando ele tem solução.`,
        [
          r`$\alpha(1,a,0)+\beta(0,1,b)=(\alpha,\ \alpha a+\beta,\ \beta b)=(1,0,0)$.`,
          r`$\alpha=1$, então $\beta=-a$, e a terceira pede $-ab=0$.`,
        ],
        r`Quando $a=0$ ou $b=0$`,
      ),
      ex(
        r`Mostre que, se $\vec w\in\operatorname{span}\{\vec u,\vec v\}$, então $\operatorname{span}\{\vec u,\vec v,\vec w\}=\operatorname{span}\{\vec u,\vec v\}$.`,
        r`Escreva $\vec w=\alpha\vec u+\beta\vec v$ e substitua numa combinação dos três.`,
        [
          r`Uma combinação $a\vec u+b\vec v+c\vec w=(a+c\alpha)\vec u+(b+c\beta)\vec v$ é combinação só de $\vec u,\vec v$.`,
          r`E toda combinação de $\vec u,\vec v$ já é dos três (com $c=0$).`,
        ],
        r`Os dois conjuntos são iguais: $\vec w$ não acrescenta nada`,
      ),
      ex(
        r`A reta $(1,2,3)+t(1,0,-1)$ e o plano $x+y+z=6$: qual a posição relativa?`,
        r`Substitua a reta na equação do plano.`,
        [r`$(1+t)+2+(3-t)=6$ para todo $t$.`],
        r`A reta está contida no plano`,
      ),
      ex(
        r`As retas $(t,\ 2t,\ 3t)$ e $(1+s,\ 1+2s,\ 3s)$ são concorrentes, paralelas ou reversas?`,
        r`Compare as direções e veja se um ponto de uma está na outra.`,
        [
          r`As duas têm direção $(1,2,3)$: são paralelas.`,
          r`O ponto $(1,1,0)$ da segunda é múltiplo de $(1,2,3)$? Não. Logo não são a mesma reta.`,
        ],
        r`Paralelas distintas`,
      ),
      ex(
        r`Mostre que $\operatorname{span}\{(1,0,0),(1,1,0),(1,1,1)\}=\mathbb R^3$.`,
        r`Escreva $(x,y,z)$ genérico e resolva de baixo para cima.`,
        [
          r`$a(1,0,0)+b(1,1,0)+c(1,1,1)=(a+b+c,\ b+c,\ c)$.`,
          r`$c=z$, $b=y-z$, $a=x-y$: sempre existe solução.`,
        ],
        r`$(x,y,z)=(x-y)(1,0,0)+(y-z)(1,1,0)+z(1,1,1)$`,
      ),
    ],
  ],
  moreTopics: [],
};

export const sistemas: Lesson = {
  slug: "sistemas-lineares",
  title: "Sistemas Lineares",
  summary: "Escalonamento, classificação (SPD, SPI, SI) e a estrutura das soluções.",
  goals: [
    "Escrever um sistema na forma $Ax=b$",
    "Escalonar com as operações elementares",
    "Classificar o sistema pelo posto",
    "Escrever a solução geral (particular + homogênea)",
  ],
  sections: [
    {
      id: "forma-matricial",
      title: "Forma matricial",
      blocks: [
        {
          type: "text",
          text: r`Resolver um sistema de $2$ equações por substituição é rápido, mas com $4$ ou $5$ equações sair isolando letras vira um campo minado de erros de sinal. Para sistematizar, traduzimos qualquer sistema linear para a forma matricial $Ax=b$: assim deixamos de carregar letras repetidas e operamos apenas com os números que importam.`,
        },
        {
          type: "formula",
          title: "Do sistema para Ax = b e matriz aumentada [A | b]",
          text: r`$$\begin{cases}2x-y+z=1\\x+3z=4\end{cases}\iff ${m([2, -1, 1], [1, 0, 3])}${col("x", "y", "z")}=${col(1, 4)}$$ A **matriz aumentada** junta $A$ e $b$ numa única tabela: $$[A\,|\,b]=${m([2, -1, 1, "|", 1], [1, 0, 3, "|", 4])}.$$`,
        },
        {
          type: "list",
          items: [
            r`Cada **linha** de $A$ representa uma equação do sistema.`,
            r`Cada **coluna** de $A$ corresponde a uma incógnita ($x$, $y$, $z$, nessa ordem).`,
            r`O vetor $b$ à direita da barra vertical guarda os termos independentes.`,
          ],
        },
        {
          type: "warning",
          text: r`Se uma variável não aparece numa equação (como o $y$ em $x+3z=4$), você **precisa colocar $0$** na coluna dela! Também alinhe todas as incógnitas na mesma ordem à esquerda do sinal de igual antes de montar a matriz.`,
        },
      ],
    },
    {
      id: "escalonamento",
      title: "Escalonamento",
      blocks: [
        {
          type: "text",
          text: r`**Escalonar** significa transformar a matriz aumentada numa forma "em escada", onde o primeiro número não nulo de cada linha — chamado de **pivô** — aparece sempre **mais à direita** do que o pivô da linha de cima (e eventuais linhas inteiras de zeros ficam lá embaixo).`,
        },
        {
          type: "intuition",
          title: "Por que as operações elementares não mudam a resposta?",
          text: r`Existem três operações permitidas sobre as linhas da matriz: **1)** trocar duas linhas de lugar; **2)** multiplicar uma linha por um número diferente de zero; **3)** somar a uma linha um múltiplo de outra. Cada uma delas apenas reescreve as mesmas equações de outro jeito — nenhuma solução é criada nem perdida no caminho.`,
        },
        {
          type: "recipe",
          title: "Passo a passo do escalonamento (eliminação gaussiana)",
          steps: [
            r`Escolha o pivô da 1ª linha na 1ª coluna (se for $0$, troque com uma linha de baixo que tenha número não nulo ali).`,
            r`Use operações do tipo $L_i \leftarrow L_i - m\,L_{\text{pivô}}$ para **zerar tudo o que estiver abaixo** desse pivô.`,
            r`Desça um degrau (próxima linha, próxima coluna com entradas não nulas) e repita até terminar a escada.`,
            r`Quando chegar à forma em escada, resolva as variáveis **de baixo para cima** (substituição regressiva).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Resolvendo um sistema 3×3 por escalonamento",
          open: true,
          statement: r`Resolva o sistema $\begin{cases}x+2y+z=4\\2x+y-z=2\\x-y+2z=2\end{cases}$.`,
          understand: r`Montamos a matriz aumentada $[A\,|\,b]$ e zeramos os coeficientes abaixo do primeiro pivô ($1$) na coluna 1; depois zeramos abaixo do pivô da linha 2 na coluna 2.`,
          steps: [
            r`**Escreva a matriz aumentada:** $$[A\,|\,b]=${m([1, 2, 1, "|", 4], [2, 1, -1, "|", 2], [1, -1, 2, "|", 2])}.$$`,
            r`**Zere a 1ª coluna abaixo do pivô $1$** fazendo $L_2\leftarrow L_2-2L_1$ e $L_3\leftarrow L_3-L_1$:
- Em $L_2$: $(2-2,\ 1-4,\ -1-2\mid 2-8) = (0,-3,-3\mid -6)$.
- Em $L_3$: $(1-1,\ -1-2,\ 2-1\mid 2-4) = (0,-3,1\mid -2)$.
$${m([1, 2, 1, "|", 4], [0, -3, -3, "|", -6], [0, -3, 1, "|", -2])}.$$`,
            r`**Zere a 2ª coluna abaixo do pivô $-3$** fazendo $L_3\leftarrow L_3-L_2$:
- Em $L_3$: $(0-0,\ -3-(-3),\ 1-(-3)\mid -2-(-6)) = (0,0,4\mid 4)$.
$${m([1, 2, 1, "|", 4], [0, -3, -3, "|", -6], [0, 0, 4, "|", 4])}.$$`,
            r`**Resolva de baixo para cima:**
- Da 3ª linha: $4z=4 \implies z=1$.
- Da 2ª linha: $-3y - 3(1) = -6 \implies -3y=-3 \implies y=1$.
- Da 1ª linha: $x + 2(1) + 1 = 4 \implies x=1$.`,
          ],
          answer: r`$(x,y,z)=(1,1,1)$`,
          pitfalls: [
            r`Esquecer de aplicar a operação na coluna depois da barra $|b$! A linha inteira, inclusive o termo independente, precisa ser alterada.`,
            r`Errar sinal ao subtrair números negativos (como $1-(-3)=4$ em $L_3-L_2$).`,
          ],
        },
      ],
    },
    {
      id: "classificacao",
      title: "Classificação",
      blocks: [
        {
          type: "text",
          text: r`Depois de escalonar, basta olhar para os **pivôs** e para a última coluna para saber tudo sobre o sistema. Chamamos de **posto** de uma matriz o número total de pivôs (isto é, de linhas não nulas) após o escalonamento.`,
        },
        {
          type: "list",
          items: [
            r`**Sistema Impossível (SI) — nenhuma solução:** aparece uma linha absurda do tipo $[0\ \cdots\ 0\,|\,c]$ com $c\ne 0$, que significa "$0=c$". Em termos de posto: $\operatorname{posto}(A) < \operatorname{posto}([A|b])$.`,
            r`**Possível e Determinado (SPD) — solução única:** não há linha absurda e $\operatorname{posto}(A) = n$ (todas as $n$ incógnitas têm pivô).`,
            r`**Possível e Indeterminado (SPI) — infinitas soluções:** não há linha absurda e $\operatorname{posto}(A) < n$. Sobram exatamente $n - \operatorname{posto}(A)$ variáveis livres (parâmetros).`,
          ],
        },
        {
          type: "compare",
          title: "Variáveis pivô vs. Variáveis livres (num sistema possível)",
          left: {
            label: "Variável com pivô",
            tone: "good",
            items: [
              r`Sua coluna tem um pivô na matriz escalonada.`,
              r`Fica **presa** (determinada) em função das variáveis livres na substituição de baixo para cima.`,
              r`Se todas as variáveis têm pivô, a solução é **única** (SPD).`,
            ],
          },
          right: {
            label: "Variável livre (parâmetro)",
            tone: "neutral",
            items: [
              r`Sua coluna **não** tem pivô.`,
              r`Pode assumir **qualquer valor real** ($s, t, \dots$), gerando infinitas soluções (SPI).`,
              r`Quantidade de variáveis livres = $n - \operatorname{posto}(A)$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Um sistema linear **nunca** tem exatamente $2$, $3$ ou $10$ soluções: sempre são $0$, $1$ ou $\infty$. Se você encontrou duas soluções distintas $x_1$ e $x_2$, toda a reta que passa por elas também resolve o sistema.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Classificando um sistema com parâmetro k",
          open: true,
          statement: r`Classifique conforme o valor de $k$: $\begin{cases}x+y+z=1\\x+2y+3z=2\\x+3y+kz=3\end{cases}$.`,
          understand: r`Não tente adivinhar valores de $k$ antes da hora: escalone normalmente tratando $k$ como um número qualquer até isolá-lo na última linha.`,
          steps: [
            r`**Monte a aumentada e zere a 1ª coluna** ($L_2\leftarrow L_2-L_1$ e $L_3\leftarrow L_3-L_1$): $${m([1, 1, 1, "|", 1], [0, 1, 2, "|", 1], [0, 2, "k-1", "|", 2])}.$$`,
            r`**Zere a 2ª coluna** fazendo $L_3\leftarrow L_3-2L_2$:
- Na coluna de $z$: $(k-1)-2(2) = k-5$.
- No termo independente: $2-2(1) = 0$.
$${m([1, 1, 1, "|", 1], [0, 1, 2, "|", 1], [0, 0, "k-5", "|", 0])}.$$`,
            r`**Analise a última linha $(0,0,k-5\mid 0)$:**
- Se $k\ne 5$: então $k-5\ne 0$, há $3$ pivôs para $3$ incógnitas — **SPD** (solução única: $z=0, y=1, x=0$).
- Se $k=5$: a última linha vira $(0,0,0\mid 0)$, que é $0=0$ (sem contradição!). Ficam $2$ pivôs para $3$ incógnitas — **SPI** (infinitas soluções com $1$ variável livre).`,
          ],
          answer: r`$k\ne 5$: SPD; $k=5$: SPI. Nunca é SI.`,
          takeaway: r`Na última linha $(0,0,\text{expressão}_1\mid \text{expressão}_2)$, o caso SI só aparece quando o lado esquerdo zera e o direito **não** zera. Aqui o direito já é $0$, então nunca fica impossível.`,
        },
        {
          type: "checkpoint",
          question: r`Ao escalonar um sistema de $3$ equações e $3$ incógnitas, você chega na matriz $${m([1, 2, -1, "|", 3], [0, 1, 4, "|", 2], [0, 0, 0, "|", 5])}$. Como esse sistema se classifica?`,
          options: [
            {
              label: r`SI (Sistema Impossível)`,
              correct: true,
              feedback: r`Certo! A última linha traduz para $0x+0y+0z=5$, isto é, $0=5$, o que é impossível para quaisquer $x,y,z$.`,
            },
            {
              label: r`SPI (Possível e Indeterminado)`,
              feedback: r`Cuidado! Só seria SPI se a última linha fosse $[0\ 0\ 0\mid 0]$. Como do lado direito há um $5\ne 0$, a equação exige $0=5$.`,
            },
            {
              label: r`SPD (Possível e Determinado)`,
              feedback: r`Para ser SPD, todas as $3$ colunas da esquerda precisariam de pivô (sem linha nula na esquerda). Além disso, $0=5$ inviabiliza qualquer solução.`,
            },
          ],
        },
      ],
    },
    {
      id: "estrutura",
      title: "Homogêneo e solução geral",
      blocks: [
        {
          type: "text",
          text: r`Um sistema **homogêneo** tem a forma $Ax=0$ (todos os termos independentes são zero). Ele **nunca é impossível**, pois $x=0$ sempre funciona — é a chamada **solução trivial**. A pergunta interessante é: *quando existem soluções além do zero?* Exatamente quando sobra alguma variável livre ($\operatorname{posto}(A) < n$), o que sempre acontece se houver mais incógnitas do que equações ($n > m$).`,
        },
        {
          type: "intuition",
          title: "Por que a solução geral é 'particular + homogênea'?",
          text: r`As soluções de $Ax=0$ formam uma reta ou um plano passando pela origem. Quando trocamos $0$ por $b$, não mudamos a matriz $A$ — logo a inclinação da reta ou do plano de soluções continua idêntica! A única diferença é que todo o conjunto é deslocado (transladado) da origem até passar por uma solução particular $x_p$.`,
        },
        {
          type: "formula",
          title: "Estrutura da solução geral de Ax = b",
          text: r`$$x = x_p + x_h$$ onde $x_p$ é **uma** solução particular qualquer de $Ax=b$, e $x_h$ percorre todas as soluções do sistema homogêneo associado $Ax=0$. De fato: $A(x_p+x_h) = Ax_p + Ax_h = b + 0 = b$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Separando particular e homogênea",
          open: true,
          statement: r`Resolva $\begin{cases}x+y-z=2\\x-y+z=0\end{cases}$ e escreva a solução na forma $x_p+x_h$.`,
          understand: r`Temos $2$ equações e $3$ incógnitas, então haverá pelo menos uma variável livre. Resolvemos normalmente escolhendo um parâmetro e depois separamos o pedaço constante ($x_p$) do pedaço que multiplica o parâmetro ($x_h$).`,
          steps: [
            r`**Some as duas equações** para eliminar $y$ e $z$ de uma vez: $$2x = 2 \implies x = 1.$$`,
            r`**Substitua $x=1$ na primeira equação** para relacionar $y$ e $z$: $$1+y-z=2 \implies y = 1 + z.$$`,
            r`**Escolha $z=t$ como variável livre** e separe constante e parâmetro: $$(x,y,z) = (1,\ 1+t,\ t) = (1,1,0) + t(0,1,1).$$`,
            r`**Identifique as partes:** $x_p=(1,1,0)$ (testando: $1+1-0=2$ e $1-1+0=0$ ✓) e $x_h=t(0,1,1)$ (testando no homogêneo: $0+t-t=0$ e $0-t+t=0$ ✓).`,
          ],
          answer: r`$(1,1,0)+t(0,1,1)$, $t\in\mathbb R$`,
        },
        {
          type: "checkpoint",
          question: r`Um sistema linear homogêneo $Ax=0$ tem $3$ equações e $5$ incógnitas. Ele pode ter como única solução o vetor $x=0$?`,
          options: [
            {
              label: r`Sim, se os coeficientes das equações forem todos diferentes`,
              feedback: r`Mesmo que os coeficientes sejam todos diferentes, o posto de uma matriz $3\times 5$ é no máximo $3$ (só há $3$ linhas!). Logo sobram pelo menos $5-3=2$ variáveis livres.`,
            },
            {
              label: r`Não, pois o posto é no máximo $3<5$, então sempre há pelo menos $2$ variáveis livres`,
              correct: true,
              feedback: r`Exato! Um sistema homogêneo com mais incógnitas do que equações sempre tem infinitas soluções não triviais.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(
        r`Resolva $\begin{cases}x+y=5\\x-y=1\end{cases}$.`,
        r`Some as equações.`,
        [r`$2x=6\Rightarrow x=3$; $y=5-3=2$.`],
        r`$(3,\ 2)$`,
      ),
      ex(
        r`Escreva na forma $Ax=b$: $\begin{cases}2x-y+z=1\\x+3z=4\end{cases}$.`,
        r`Cada linha de $A$ são os coeficientes de uma equação; coloque $0$ onde a variável não aparece.`,
        [r`Na segunda equação, o coeficiente de $y$ é $0$.`],
        r`$A=${m([2, -1, 1], [1, 0, 3])}$, $b=${col(1, 4)}$`,
      ),
      ex(
        r`Classifique $\begin{cases}x+y=2\\2x+2y=4\end{cases}$.`,
        r`A segunda é múltiplo da primeira?`,
        [r`A segunda é o dobro da primeira: sobra uma equação para duas incógnitas.`],
        r`SPI (infinitas soluções: $y=2-x$)`,
      ),
      ex(
        r`Classifique $\begin{cases}x+y=2\\x+y=3\end{cases}$.`,
        r`Subtraia uma da outra.`,
        [r`Dá $0=1$.`],
        r`SI (impossível)`,
      ),
      ex(
        r`Resolva $\begin{cases}x+2y=4\\3x-y=5\end{cases}$.`,
        r`Isole $y$ na segunda e substitua.`,
        [r`$y=3x-5$; $x+6x-10=4\Rightarrow x=2$; $y=1$.`],
        r`$(2,\ 1)$`,
      ),
    ],
    [
      ex(
        r`Resolva $\begin{cases}x+y+z=6\\y+z=5\\z=3\end{cases}$.`,
        r`Já está escalonado: de baixo para cima.`,
        [r`$z=3$; $y=5-3=2$; $x=6-2-3=1$.`],
        r`$(1,\ 2,\ 3)$`,
      ),
      ex(
        r`Resolva $\begin{cases}x+y+z=6\\2x-y+z=3\\x+2y-z=2\end{cases}$.`,
        r`Escalone usando a primeira linha para zerar o $x$ das outras.`,
        [
          r`$L_2-2L_1$: $-3y-z=-9$. $L_3-L_1$: $y-2z=-4$.`,
          r`Da última: $y=2z-4$. Na outra: $-3(2z-4)-z=-9\Rightarrow-7z=-21\Rightarrow z=3$.`,
          r`$y=2$, $x=6-2-3=1$.`,
        ],
        r`$(1,\ 2,\ 3)$`,
      ),
      ex(
        r`Resolva o sistema homogêneo $\begin{cases}x+2y-z=0\\2x+4y-2z=0\end{cases}$.`,
        r`A segunda é o dobro da primeira.`,
        [r`Sobra $x=-2y+z$. Com $y=s$, $z=t$: $(-2s+t,\ s,\ t)$.`],
        r`$s(-2,1,0)+t(1,0,1)$`,
      ),
      ex(
        r`Resolva $\begin{cases}x-y+2z=1\\2x-2y+4z=2\end{cases}$.`,
        r`Uma equação é múltiplo da outra.`,
        [r`Sobra $x=1+y-2z$: $(1+s-2t,\ s,\ t)$.`],
        r`$(1,0,0)+s(1,1,0)+t(-2,0,1)$`,
      ),
      ex(
        r`Qual o posto de $${m([1, 2, 3], [2, 4, 6], [1, 0, 1])}$?`,
        r`Escalone e conte as linhas não nulas.`,
        [
          r`$L_2-2L_1$ zera a segunda linha. $L_3-L_1=(0,-2,-2)$.`,
          r`Sobram duas linhas não nulas.`,
        ],
        r`Posto $2$`,
      ),
    ],
    [
      ex(
        r`Para que valores de $k$ o sistema $\begin{cases}x+y=1\\2x+ky=3\end{cases}$ tem solução única? E nos outros casos?`,
        r`Escalone: $L_2-2L_1$.`,
        [
          r`$L_2-2L_1$: $(k-2)y=1$.`,
          r`Se $k\ne2$: $y=\frac{1}{k-2}$, solução única. Se $k=2$: $0=1$, impossível.`,
        ],
        r`$k\ne2$: SPD; $k=2$: SI`,
      ),
      ex(
        r`Classifique, conforme $k$: $\begin{cases}x+y+z=1\\x+2y+3z=2\\x+3y+kz=3\end{cases}$.`,
        r`Escalone até a última linha depender só de $k$.`,
        [
          r`Depois de escalonar, a última linha fica $(0,0,k-5\,|\,0)$.`,
          r`$k\ne5$: três pivôs. $k=5$: a linha some.`,
        ],
        r`$k\ne5$: SPD; $k=5$: SPI`,
      ),
      ex(
        r`Resolva por escalonamento $\begin{cases}x+2y+z=4\\2x+y-z=2\\x-y+2z=2\end{cases}$.`,
        r`Zere a primeira coluna abaixo do pivô, depois a segunda.`,
        [
          r`$L_2-2L_1$ e $L_3-L_1$: $(0,-3,-3\,|\,-6)$ e $(0,-3,1\,|\,-2)$.`,
          r`$L_3-L_2$: $(0,0,4\,|\,4)$, então $z=1$, $y=1$, $x=1$.`,
        ],
        r`$(1,\ 1,\ 1)$`,
      ),
      ex(
        r`Escreva a solução geral de $\begin{cases}x+y-z=2\\x-y+z=0\end{cases}$ como "particular + homogênea".`,
        r`Some as equações para achar $x$.`,
        [
          r`$2x=2\Rightarrow x=1$, e $y=1+z$.`,
          r`$(1,1+t,t)=(1,1,0)+t(0,1,1)$.`,
        ],
        r`$(1,1,0)+t(0,1,1)$`,
      ),
      ex(
        r`Para quais $a,b$ o sistema $\begin{cases}x+y=a\\x-y=b\\2x+y=3\end{cases}$ tem solução?`,
        r`Resolva com as duas primeiras e imponha a terceira.`,
        [
          r`$x=\frac{a+b}{2}$, $y=\frac{a-b}{2}$.`,
          r`$2x+y=a+b+\frac{a-b}{2}=\frac{3a+b}{2}=3$.`,
        ],
        r`Quando $3a+b=6$`,
      ),
    ],
    [
      ex(
        r`Encontre a parábola $p(x)=ax^2+bx+c$ que passa por $(0,1)$, $(1,2)$ e $(2,5)$.`,
        r`Cada ponto dá uma equação nas incógnitas $a,b,c$.`,
        [
          r`$p(0)=c=1$; $p(1)=a+b+1=2$; $p(2)=4a+2b+1=5$.`,
          r`$a+b=1$ e $2a+b=2\Rightarrow a=1$, $b=0$.`,
        ],
        r`$p(x)=x^2+1$`,
      ),
      ex(
        r`Sejam $x_1$ e $x_2$ soluções de $Ax=b$. Mostre que $x_1-x_2$ resolve $Ax=0$ e que $\frac{x_1+x_2}{2}$ resolve $Ax=b$.`,
        r`Use que $A$ "passa" por somas e números.`,
        [
          r`$A(x_1-x_2)=Ax_1-Ax_2=b-b=0$.`,
          r`$A\frac{x_1+x_2}{2}=\frac{b+b}{2}=b$.`,
        ],
        r`As duas afirmações valem`,
      ),
      ex(
        r`Um sistema com $2$ equações e $3$ incógnitas pode ter solução única?`,
        r`Quantos pivôs cabem em $2$ linhas?`,
        [
          r`O posto é no máximo $2<3$.`,
          r`Se tiver solução, sobra pelo menos uma variável livre.`,
        ],
        r`Não: ou é impossível, ou tem infinitas soluções`,
      ),
      ex(
        r`Encontre $x,y,z$ com $x+y+z=10$, $x-y=2$ e $y-z=1$.`,
        r`Escreva $x$ e $z$ em função de $y$.`,
        [r`$x=y+2$, $z=y-1$.`, r`$(y+2)+y+(y-1)=10\Rightarrow y=3$.`],
        r`$(5,\ 3,\ 2)$`,
      ),
      ex(
        r`Classifique, conforme $a$: $\begin{cases}ax+y+z=1\\x+ay+z=1\\x+y+az=1\end{cases}$. (Dica: o determinante dos coeficientes é $(a-1)^2(a+2)$.)`,
        r`Separe os casos em que o determinante zera.`,
        [
          r`$a\ne1$ e $a\ne-2$: determinante $\ne0$, SPD. Por simetria, $x=y=z=\frac{1}{a+2}$.`,
          r`$a=1$: as três equações são $x+y+z=1$. SPI.`,
          r`$a=-2$: somando as três, $0=3$. SI.`,
        ],
        r`$a\ne1,-2$: SPD; $a=1$: SPI; $a=-2$: SI`,
      ),
    ],
  ],
  moreTopics: [],
};

export const nucleoImagem: Lesson = {
  slug: "nucleo-e-imagem",
  title: "Núcleo e Imagem de uma Matriz",
  summary: "O espaço das soluções de Ax = 0, o espaço coluna e o teorema do posto.",
  goals: [
    "Calcular o núcleo de uma matriz e dar uma base",
    "Calcular a imagem (espaço coluna) e sua equação",
    "Usar o teorema do posto: dim N(A) + posto = n",
    "Decidir para quais b o sistema Ax = b tem solução",
  ],
  sections: [
    {
      id: "nucleo",
      title: "Núcleo",
      blocks: [
        {
          type: "text",
          text: r`Toda matriz $A$ de tamanho $m\times n$ funciona como uma máquina que recebe um vetor $x\in\mathbb R^n$ e devolve o vetor $Ax\in\mathbb R^m$. Duas perguntas naturais surgem sobre essa máquina: *"o que ela esmaga para o zero?"* (o **núcleo**) e *"quais saídas ela consegue produzir?"* (a **imagem**).`,
        },
        {
          type: "formula",
          title: "Definição de núcleo (espaço nulo)",
          text: r`$$N(A)=\{x\in\mathbb R^n:\ Ax=0\}$$ Ou seja, o núcleo de $A$ é exatamente o conjunto de soluções do sistema homogêneo $Ax=0$. Ele vive no espaço de **entrada** $\mathbb R^n$.`,
        },
        {
          type: "intuition",
          title: "O que o núcleo mede?",
          text: r`Se $N(A)=\{0\}$, nenhum vetor não nulo se perde no caminho — entradas diferentes sempre dão saídas diferentes. Já se $N(A)$ é uma reta ou um plano, significa que $A$ "colapsa" essa direção inteira no zero.`,
        },
        {
          type: "recipe",
          title: "Como achar uma base do núcleo N(A)",
          steps: [
            r`Escalone $A$ (não precisa escrever a coluna $|0$, pois ela não muda com operações de linha).`,
            r`Identifique quais colunas têm pivô (variáveis presas) e quais não têm (variáveis livres).`,
            r`Escreva cada variável presa em função das livres e dê nomes de parâmetros ($s,t,\dots$) às livres.`,
            r`Separe o vetor solução por parâmetro: os vetores que multiplicam cada parâmetro formam uma base de $N(A)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando base e dimensão de N(A)",
          open: true,
          statement: r`Encontre uma base e a dimensão de $N(A)$ para $A=${m([1, 1, 1], [2, 2, 2])}$.`,
          understand: r`Como $A$ é $2\times 3$, o núcleo está em $\mathbb R^3$. Vamos escalonar $A$ para descobrir as variáveis livres e escrever a solução geral de $Ax=0$.`,
          steps: [
            r`**Escalone $A$** fazendo $L_2\leftarrow L_2-2L_1$: $${m([1, 1, 1], [0, 0, 0])}.$$`,
            r`**Leia as variáveis:** há apenas $1$ pivô (na coluna 1, de $x$). A única equação é $x+y+z=0$, e $y,z$ são variáveis livres.`,
            r`**Isole $x$ e parametrize com $y=s$, $z=t$:** $$x = -y-z = -s-t \implies (x,y,z) = (-s-t,\ s,\ t).$$`,
            r`**Separe por parâmetro:** $$(-s-t,\ s,\ t) = s(-1,1,0) + t(-1,0,1).$$`,
          ],
          answer: r`$N(A)=\operatorname{span}\{(-1,1,0),(-1,0,1)\}$, de dimensão $2$.`,
          takeaway: r`A dimensão de $N(A)$ é sempre igual ao número de **variáveis livres** (colunas sem pivô).`,
        },
      ],
    },
    {
      id: "imagem",
      title: "Imagem (espaço coluna)",
      blocks: [
        {
          type: "text",
          text: r`A **imagem** de $A$ é o conjunto de todos os resultados possíveis $Ax$. Como já vimos que $Ax$ é uma combinação linear das colunas de $A$ com pesos dados pelas entradas de $x$, a imagem nada mais é do que o **espaço gerado pelas colunas de $A$**: $$C(A)=\operatorname{span}\{\text{colunas de }A\}\subseteq\mathbb R^m.$$`,
        },
        {
          type: "formula",
          title: "Como achar uma base da imagem C(A)",
          text: r`Escalone $A$ e identifique **quais colunas ficaram com pivô**. As colunas **da matriz original $A$** nessas mesmas posições formam uma base de $C(A)$, e o número delas é $\dim C(A) = \operatorname{posto}(A)$.`,
        },
        {
          type: "warning",
          text: r`Armadilha clássica: **use as colunas da matriz ORIGINAL $A$**, e **nunca** as da matriz escalonada! As operações de linha preservam quais colunas são independentes entre si, mas mudam completamente os vetores coluna.`,
        },
        {
          type: "compare",
          title: "Núcleo N(A) vs. Imagem C(A)",
          left: {
            label: "Núcleo N(A)",
            tone: "neutral",
            items: [
              r`Vive no espaço de **entrada** ($\mathbb R^n$, número de colunas).`,
              r`Lido direto das equações da **matriz escalonada**.`,
              r`Dimensão = número de colunas **sem pivô** (livres).`,
            ],
          },
          right: {
            label: "Imagem C(A)",
            tone: "neutral",
            items: [
              r`Vive no espaço de **saída** ($\mathbb R^m$, número de linhas).`,
              r`Base formada pelas colunas pivô da **matriz original** $A$.`,
              r`Dimensão = número de colunas **com pivô** (posto).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Base e equação cartesiana de C(A)",
          open: true,
          statement: r`Encontre uma base e a equação de $C(A)$ para $A=${m([1, 2, 1], [0, 1, 1], [1, 3, 2])}$.`,
          understand: r`Vamos escalonar $A$ para localizar as colunas com pivô (que apontam os vetores da base na $A$ original) e também descobrir a relação linear que todo $b=(b_1,b_2,b_3)$ na imagem precisa obedecer.`,
          steps: [
            r`**Escalone $A$:** primeiro $L_3\leftarrow L_3-L_1$ dá $(0,1,1)$; depois $L_3\leftarrow L_3-L_2$ zera a 3ª linha: $${m([1, 2, 1], [0, 1, 1], [0, 0, 0])}.$$`,
            r`**Identifique as colunas com pivô:** os pivôs ficaram nas colunas **1 e 2**. Voltando para a **matriz original $A$**, pegamos a 1ª e a 2ª colunas: $(1,0,1)$ e $(2,1,3)$. (Note que a 3ª coluna original $(1,1,2)$ é igual a $(2,1,3)-(1,0,1)$, então é redundante.)`,
            r`**Ache a equação do plano $C(A)$:** olhando para $A$, a 3ª linha é exatamente a soma da 1ª com a 2ª. Logo, para qualquer $b=Ax$, teremos $b_3 = b_1 + b_2$.`,
          ],
          answer: r`$C(A)=\operatorname{span}\{(1,0,1),(2,1,3)\}$, que é o plano $b_3=b_1+b_2$.`,
        },
        {
          type: "checkpoint",
          question: r`Para a matriz $A=${m([1, 2], [2, 4])}$, a escalonada é ${m([1, 2], [0, 0])}$. Qual é uma base correta para a imagem $C(A)$?`,
          options: [
            {
              label: r`$\{(1,0)\}$ (a 1ª coluna da escalonada)`,
              feedback: r`Opa! Essa é a armadilha clássica: a escalonada diz que o pivô está na coluna $1$, mas você deve pegar a 1ª coluna da matriz **original** $A$.`,
            },
            {
              label: r`$\{(1,2)\}$ (a 1ª coluna da matriz original $A$)`,
              correct: true,
              feedback: r`Exato! A escalonada indica pivô na coluna $1$, então pegamos a coluna $1$ da $A$ original: $(1,2)$. Note que $(2,4)=2(1,2)$, então todas as saídas são múltiplos de $(1,2)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "posto",
      title: "Teorema do posto",
      blocks: [
        {
          type: "formula",
          title: "Teorema do núcleo e da imagem (Teorema do Posto)",
          text: r`$$\dim N(A)+\dim C(A)=n\qquad\text{(onde }n\text{ é o número de colunas de }A\text{)}$$ Como $\dim C(A)=\operatorname{posto}(A)$, também escrevemos $\dim N(A)+\operatorname{posto}(A)=n$.`,
        },
        {
          type: "intuition",
          title: "Nenhuma coluna fica sem destino",
          text: r`Depois de escalonar uma matriz com $n$ colunas, cada coluna cai em exatamente um de dois grupos: **ou ela tem pivô** (e entra na contagem de $\dim C(A)$), **ou ela não tem pivô** (e vira uma variável livre em $\dim N(A)$). Somando os dois grupos, você inevitavelmente recupera todas as $n$ colunas!`,
        },
        {
          type: "text",
          text: r`Esse teorema dá atalhos imediatos de prova:
- Se $A$ é $3\times 5$ com posto $3$, então sem fazer nenhuma conta do núcleo já sabemos que $\dim N(A)=5-3=2$.
- Se $A$ é **quadrada** ($n\times n$) e $Ax=0$ só tem a solução trivial ($N(A)=\{0\}$, dimensão $0$), então $\operatorname{posto}(A)=n$: a imagem preenche $\mathbb R^n$ inteiro ($C(A)=\mathbb R^n$) e $A$ é **inversível**.`,
        },
        {
          type: "checkpoint",
          question: r`Uma matriz $A$ tem tamanho $4\times 6$ e $\dim N(A)=2$. Qual é o posto de $A$ e $C(A)$ é igual a $\mathbb R^4$?`,
          options: [
            {
              label: r`Posto $2$; não é igual a $\mathbb R^4$`,
              feedback: r`Lembre do Teorema do Posto: $\dim N(A) + \operatorname{posto}(A) = n$ (número de **colunas**, que é $6$, não o número de linhas $4$).`,
            },
            {
              label: r`Posto $4$; sim, $C(A)=\mathbb R^4$`,
              correct: true,
              feedback: r`Perfeito! $\operatorname{posto}(A) = 6 - 2 = 4$. Como $C(A)$ é um subespaço de $\mathbb R^4$ com dimensão $4$, ele precisa ser todo o $\mathbb R^4$.`,
            },
            {
              label: r`Posto $4$; não, pois $C(A)\subseteq \mathbb R^6$`,
              feedback: r`O posto $4$ está certo, mas cuidado com o espaço ambiente: como $A$ tem $4$ linhas, as colunas têm $4$ coordenadas, logo $C(A)\subseteq \mathbb R^4$.`,
            },
          ],
        },
      ],
    },
    {
      id: "sistemas",
      title: "Ligação com sistemas",
      blocks: [
        {
          type: "text",
          text: r`Núcleo e imagem reúnem tudo o que vimos sobre sistemas lineares $Ax=b$ em três frases curtas:`,
        },
        {
          type: "list",
          items: [
            r`**Existência:** $Ax=b$ tem solução $\iff b\in C(A)$ (ou seja, $b$ consegue ser escrito como combinação das colunas de $A$).`,
            r`**Unicidade:** quando tem solução, ela é única $\iff N(A)=\{0\}$ (não existem direções livres para somar sem alterar $Ax$).`,
            r`**Formato completo:** quando existe ao menos uma solução particular $x_p$, o conjunto de todas as soluções é $x_p + N(A)$.`,
          ],
        },
        {
          type: "recipe",
          title: "Como achar as equações que b precisa satisfazer para Ax = b ter solução",
          steps: [
            r`Monte a matriz aumentada $[A\,|\,b]$ com um vetor genérico $b=(b_1,\dots,b_m)^T$.`,
            r`Escalone usando exatamente as operações de linha que zeram $A$.`,
            r`Toda linha que ficar com apenas zeros do lado de $A$ dá $[0\ \cdots\ 0\mid \text{expressão em }b]$: imponha essa expressão igual a $0$ para que não haja contradição. Essas igualdades são as equações de $C(A)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Descobrindo para quais b o sistema tem solução",
          open: true,
          statement: r`Para quais vetores $b=(b_1,b_2,b_3)$ o sistema $Ax=b$ tem solução, sendo $A=${m([1, 2, 1], [0, 1, 1], [1, 3, 2])}$?`,
          understand: r`É a mesma matriz do Exemplo 2! Agora vamos escalonar $[A\,|\,b]$ carregando $b_1, b_2, b_3$ do lado direito para ver exatamente qual condição evita uma linha absurda $[0\ 0\ 0\mid c\ne 0]$.`,
          steps: [
            r`**Monte $[A\,|\,b]$:** $${m([1, 2, 1, "|", "b_1"], [0, 1, 1, "|", "b_2"], [1, 3, 2, "|", "b_3"])}.$$`,
            r`**Faça $L_3\leftarrow L_3-L_1$:** $${m([1, 2, 1, "|", "b_1"], [0, 1, 1, "|", "b_2"], [0, 1, 1, "|", "b_3-b_1"])}.$$`,
            r`**Faça $L_3\leftarrow L_3-L_2$:** $${m([1, 2, 1, "|", "b_1"], [0, 1, 1, "|", "b_2"], [0, 0, 0, "|", "b_3-b_1-b_2"])}.$$`,
            r`**Imponha consistência:** para a última linha não virar $0=\text{algo}\ne 0$, precisamos de $b_3-b_1-b_2=0$.`,
          ],
          answer: r`$Ax=b$ tem solução se, e somente se, $b_3=b_1+b_2$.`,
          takeaway: r`Repare na conexão: a condição $b_3=b_1+b_2$ encontrada no escalonamento de $[A\,|\,b]$ é exatamente a equação do plano $C(A)$!`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(
        r`Encontre $N(A)$ para $A=${m([1, 2], [2, 4])}$.`,
        r`A segunda linha é o dobro da primeira.`,
        [r`Sobra $x+2y=0$: $x=-2y$. Com $y=t$: $t(-2,1)$.`],
        r`$\operatorname{span}\{(-2,1)\}$`,
      ),
      ex(
        r`O vetor $(1,1)$ está no núcleo de $${m([1, -1], [2, -2])}$?`,
        r`Multiplique e veja se dá zero.`,
        [r`$(1-1,\ 2-2)=(0,0)$.`],
        r`Sim`,
      ),
      ex(
        r`Descreva $C(A)$ para $A=${m([1, 2], [2, 4])}$.`,
        r`As colunas são paralelas?`,
        [r`$(2,4)=2(1,2)$.`],
        r`$C(A)=\operatorname{span}\{(1,2)\}$, a reta $y=2x$`,
      ),
      ex(
        r`$A$ é $3\times5$ com posto $3$. Qual a dimensão do núcleo?`,
        r`Teorema do posto.`,
        [r`$\dim N=5-3$.`],
        r`$2$`,
      ),
      ex(
        r`Qual o núcleo da identidade $I$?`,
        r`$Ix=x$.`,
        [r`$Ix=0\Rightarrow x=0$.`],
        r`$\{0\}$`,
      ),
    ],
    [
      ex(
        r`Encontre $N(A)$ para $A=${m([1, 0, -1], [0, 1, 2])}$.`,
        r`Já está escalonada; $z$ é livre.`,
        [r`$x=z$, $y=-2z$. Com $z=t$: $t(1,-2,1)$.`],
        r`$\operatorname{span}\{(1,-2,1)\}$`,
      ),
      ex(
        r`Para a mesma $A$ do exercício anterior, descreva $C(A)$.`,
        r`Quantos pivôs? A imagem fica em $\mathbb R^2$.`,
        [r`Posto $2$, e a imagem está dentro de $\mathbb R^2$, que tem dimensão $2$.`],
        r`$C(A)=\mathbb R^2$`,
      ),
      ex(
        r`Base e dimensão de $N(A)$ para $A=${m([1, 1, 1], [2, 2, 2])}$.`,
        r`Sobra uma equação com três incógnitas.`,
        [r`$x=-y-z$: $(-s-t,\ s,\ t)$.`],
        r`Base $\{(-1,1,0),(-1,0,1)\}$, dimensão $2$`,
      ),
      ex(
        r`$b=(3,6)$ pertence à imagem de $${m([1, 2], [2, 4])}$?`,
        r`A imagem é $\operatorname{span}\{(1,2)\}$.`,
        [r`$(3,6)=3(1,2)$.`],
        r`Sim`,
      ),
      ex(
        r`Bases de $C(A)$ e $N(A)$ para $A=${m([1, 2, 0], [2, 4, 1], [3, 6, 1])}$.`,
        r`Escalone e ache as colunas pivô.`,
        [
          r`$L_2-2L_1=(0,0,1)$ e $L_3-3L_1=(0,0,1)$; depois $L_3-L_2=0$.`,
          r`Pivôs nas colunas 1 e 3: base de $C(A)$: $(1,2,3)$ e $(0,1,1)$.`,
          r`Núcleo: $z=0$ e $x=-2y$: $t(-2,1,0)$.`,
        ],
        r`$C(A)=\operatorname{span}\{(1,2,3),(0,1,1)\}$; $N(A)=\operatorname{span}\{(-2,1,0)\}$`,
      ),
    ],
    [
      ex(
        r`Para $A=${m([1, 2, 1], [0, 1, 1], [1, 3, 2])}$, encontre o posto e uma base do núcleo.`,
        r`A terceira linha é a soma das outras duas.`,
        [
          r`Escalonada: linhas $(1,2,1)$ e $(0,1,1)$. Posto $2$.`,
          r`$y=-z$ e $x=-2y-z=2z-z=z$. Com $z=t$: $t(1,-1,1)$.`,
        ],
        r`Posto $2$; $N(A)=\operatorname{span}\{(1,-1,1)\}$`,
      ),
      ex(
        r`Com a mesma $A$, para quais $b=(b_1,b_2,b_3)$ o sistema $Ax=b$ tem solução?`,
        r`Escalone $[A\,|\,b]$ com $b$ genérico.`,
        [
          r`$L_3-L_1-L_2$ dá $(0,0,0\,|\,b_3-b_1-b_2)$.`,
          r`Tem solução quando esse último número é zero.`,
        ],
        r`Quando $b_3=b_1+b_2$`,
      ),
      ex(
        r`Confira o teorema do posto para a matriz do exercício 11.`,
        r`Some as dimensões.`,
        [r`$\dim N+\operatorname{posto}=1+2=3$, que é o número de colunas.`],
        r`$1+2=3$ ✓`,
      ),
      ex(
        r`Encontre uma matriz cujo núcleo seja $\operatorname{span}\{(1,1)\}$.`,
        r`Uma linha $(a,b)$ zera $(1,1)$ quando $a+b=0$.`,
        [r`$A=${m([1, -1])}$: $A(1,1)=0$, e o posto é $1$, então o núcleo tem dimensão $2-1=1$.`],
        r`Por exemplo, $${m([1, -1])}$`,
      ),
      ex(
        r`$A$ é $4\times4$ e $Ax=0$ só tem a solução trivial. O que se pode dizer da imagem e da inversibilidade?`,
        r`Teorema do posto.`,
        [r`$\dim N=0\Rightarrow\operatorname{posto}=4$.`, r`$C(A)=\mathbb R^4$ e $A$ é inversível.`],
        r`$C(A)=\mathbb R^4$ e $A$ é inversível`,
      ),
    ],
    [
      ex(
        r`Existe uma matriz $3\times3$ com $C(A)=N(A)$?`,
        r`Compare as dimensões com o teorema do posto.`,
        [r`Teríamos $\dim N=\dim C=d$ e $d+d=3$, mas $3$ é ímpar.`],
        r`Não existe`,
      ),
      ex(
        r`Encontre uma matriz $2\times2$ com $C(A)=N(A)$.`,
        r`Tente dimensões $1$ e $1$, com uma matriz "que zera depois de aplicar duas vezes".`,
        [
          r`$A=${m([0, 1], [0, 0])}$: $C(A)=\operatorname{span}\{(1,0)\}$.`,
          r`$Ax=(y,0)=0\iff y=0$: $N(A)=\operatorname{span}\{(1,0)\}$.`,
        ],
        r`$A=${m([0, 1], [0, 0])}$`,
      ),
      ex(
        r`Mostre que $N(A)\subseteq N(BA)$ (quando o produto existe).`,
        r`Pegue $x$ no núcleo de $A$.`,
        [r`Se $Ax=0$, então $BAx=B0=0$.`],
        r`Todo $x$ de $N(A)$ está em $N(BA)$`,
      ),
      ex(
        r`$A$ é $5\times3$. O sistema $Ax=b$ pode ter solução para **todo** $b\in\mathbb R^5$?`,
        r`Qual a maior dimensão possível da imagem?`,
        [r`$\dim C(A)\le3<5$: a imagem não é $\mathbb R^5$.`],
        r`Não: sempre existe $b$ fora da imagem`,
      ),
      ex(
        r`Mostre que $N(A^TA)=N(A)$.`,
        r`Uma inclusão é fácil. Para a outra, use $x^T(A^TA)x=\|Ax\|^2$.`,
        [
          r`Se $Ax=0$, então $A^TAx=0$.`,
          r`Se $A^TAx=0$, então $0=x^TA^TAx=(Ax)^T(Ax)=\|Ax\|^2$, logo $Ax=0$.`,
        ],
        r`Os dois núcleos são iguais`,
      ),
    ],
  ],
  moreTopics: [],
};
