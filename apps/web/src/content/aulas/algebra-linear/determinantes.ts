import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const determinantes: Lesson = {
  slug: "determinantes",
  title: "Determinantes",
  summary: "Como calcular (Sarrus, Laplace, escalonamento) e as propriedades que economizam conta.",
  goals: [
    "Calcular determinantes 2×2 e 3×3",
    "Expandir por Laplace usando linhas ou colunas com zeros",
    "Usar o escalonamento e as propriedades para simplificar",
    "Aplicar det(AB) = det A · det B e det(kA) = kⁿ det A",
  ],
  sections: [
    {
      id: "o-que-e-determinante",
      title: "O que o determinante mede (e para que ele serve)",
      blocks: [
        {
          type: "text",
          text: r`Uma matriz quadrada parece apenas uma tabela de números, mas o **determinante** ($\det A$) resume a matriz inteira em um **único número real**. Esse número responde de imediato a duas perguntas centrais da Álgebra Linear: a matriz tem inversa ($\det A\ne 0$)? E quanto ela amplia ou encolhe o espaço?`,
        },
        {
          type: "intuition",
          title: "Pense em esticar, virar ou amassar um quadrado",
          text: r`No plano ($\mathbb R^2$), uma matriz $2\times2$ transforma o quadrado unitário de área $1$ em um paralelogramo. O valor absoluto $|\det A|$ é exatamente o **fator de escala da área**: se $\det A=3$, áreas triplicam; se $\det A=-2$, áreas dobram e a orientação é invertida (como virar uma folha pelo avesso). E se $\det A=0$? A matriz **achata** o quadrado numa linha ou num ponto — a área vira $0$, e como não dá para "desamassar" uma linha de volta para um quadrado, a matriz **não é inversível**.`,
        },
        {
          type: "list",
          items: [
            r`**Matrizes $2\times2$ e $3\times3$:** calculamos direto pela definição ou pela **Regra de Sarrus**.`,
            r`**Matrizes com muitos zeros em alguma fila:** usamos a **Expansão de Laplace** (cofatores) para derrubar a ordem da matriz.`,
            r`**Matrizes grandes ($4\times4$ ou mais) e cheias:** combinamos **escalonamento** e propriedades até virar uma matriz triangular.`,
          ],
        },
      ],
    },
    {
      id: "pequenos",
      title: "Calculando 2×2 e 3×3 sem errar sinais",
      blocks: [
        {
          type: "text",
          text: r`Antes de partir para matrizes grandes, você precisa dominar os casos $2\times2$ e $3\times3$ no automático, porque quase todo método maior termina reduzido a eles.`,
        },
        {
          type: "formula",
          title: "Determinante 2×2",
          text: r`$$\det${m(["a", "b"], ["c", "d"])}=ad-bc$$ Multiplique a diagonal principal ($a\cdot d$, de cima à esquerda para baixo à direita) e subtraia o produto da diagonal secundária ($b\cdot c$).`,
        },
        {
          type: "text",
          text: r`No caso $3\times3$, o determinante soma $3$ produtos de diagonais descendo e subtrai $3$ produtos de diagonais subindo. A **Regra de Sarrus** organiza essas $6$ parcelas visualmente.`,
        },
        {
          type: "formula",
          title: "Determinante 3×3 (Regra de Sarrus)",
          text: r`$$\det${m(["a_{11}", "a_{12}", "a_{13}"], ["a_{21}", "a_{22}", "a_{23}"], ["a_{31}", "a_{32}", "a_{33}"])}=(a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32})-(a_{31}a_{22}a_{13}+a_{32}a_{23}a_{11}+a_{33}a_{21}a_{12}).$$`,
        },
        {
          type: "recipe",
          title: "Passo a passo da Regra de Sarrus",
          steps: [
            r`Copie a **1ª e a 2ª coluna** ao lado direito da matriz $3\times3$.`,
            r`Multiplique os $3$ elementos de cada uma das **3 diagonais que descem para a direita** e some os três resultados (sinal $+$).`,
            r`Multiplique os $3$ elementos de cada uma das **3 diagonais que sobem para a direita**, some esses três resultados e **subtraia** o bloco todo do anterior (sinal $-$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando um determinante 3×3 por Sarrus",
          open: true,
          statement: r`Calcule $\det${m([1, 2, 0], [0, 1, 3], [2, 0, 1])}$.`,
          understand: r`É uma matriz $3\times3$, então a Regra de Sarrus resolve direto. Como há vários zeros, grande parte dos produtos vai se anular.`,
          steps: [
            r`**Repita as duas primeiras colunas à direita:** ficamos com as linhas $(1,\ 2,\ 0 \mid 1,\ 2)$, $(0,\ 1,\ 3 \mid 0,\ 1)$ e $(2,\ 0,\ 1 \mid 2,\ 0)$.`,
            r`**Diagonais que descem ($+$):** $(1\cdot1\cdot1) + (2\cdot3\cdot2) + (0\cdot0\cdot0) = 1 + 12 + 0 = 13$.`,
            r`**Diagonais que sobem ($-$):** $(2\cdot1\cdot0) + (0\cdot3\cdot1) + (1\cdot0\cdot2) = 0 + 0 + 0 = 0$.`,
            r`**Subtraia o bloco de subida do bloco de descida:** $13 - 0 = 13$.`,
          ],
          answer: r`$13$`,
          pitfalls: [
            r`Esquecer os parênteses ao subtrair as três diagonais que sobem: o sinal de menos vale para todas as três.`,
          ],
          takeaway: r`Se houver zeros, marque cada uma das $6$ diagonais com calma antes de somar para não trocar um produto de lugar.`,
        },
        {
          type: "warning",
          text: r`A Regra de Sarrus vale **exclusivamente para matrizes $3\times3$**. Em uma matriz $4\times4$, repetir colunas gera apenas $8$ produtos, quando o determinante verdadeiro tem $4!=24$ parcelas — o resultado sai completamente errado.`,
        },
      ],
    },
    {
      id: "laplace",
      title: "Expansão de Laplace (cofatores)",
      blocks: [
        {
          type: "text",
          text: r`Para matrizes $4\times4$ ou maiores — ou para matrizes $3\times3$ com vários zeros — usamos a **Expansão de Laplace** (ou Teorema de Laplace). A ideia é quebrar um determinante de ordem $n$ em determinantes menores, de ordem $n-1$.`,
        },
        {
          type: "intuition",
          title: "Como funcionam menor complementar e cofator",
          text: r`Escolha uma linha (ou coluna) qualquer para "caminhar" por ela. Para cada entrada $a_{ij}$ dessa fila, apague mentalmente a linha $i$ e a coluna $j$ onde ela mora: o determinante do que sobra é o **menor complementar** $M_{ij}$. Juntando a isso um sinal de posição $(-1)^{i+j}$, você obtém o **cofator** $C_{ij}$.`,
        },
        {
          type: "formula",
          title: "Cofator e Expansão de Laplace",
          text: r`$$C_{ij}=(-1)^{i+j}M_{ij}, \qquad \det A = a_{i1}C_{i1}+a_{i2}C_{i2}+\dots+a_{in}C_{in}$$ (ou expandindo por qualquer **coluna** $j$: $\det A=a_{1j}C_{1j}+a_{2j}C_{2j}+\dots+a_{nj}C_{nj}$). Os sinais $(-1)^{i+j}$ alternam como um tabuleiro de xadrez, sempre começando com $+$ no canto superior esquerdo: $${m(["+", "-", "+", "\\cdots"], ["-", "+", "-", "\\cdots"], ["+", "-", "+", "\\cdots"])}$.`,
        },
        {
          type: "recipe",
          title: "Como escolher a fila e aplicar Laplace rápido",
          steps: [
            r`**Procure a linha ou coluna com mais zeros:** cada entrada nula elimina um cofator inteiro da conta (porque $0\cdot C_{ij}=0$).`,
            r`**Determine o sinal de posição** $(-1)^{i+j}$ só para os elementos não nulos dessa fila ($i+j$ par dá $+$; $i+j$ ímpar dá $-$).`,
            r`**Calcule o menor $M_{ij}$** apagando a linha $i$ e a coluna $j$ do elemento $a_{ij}$ e tirando o determinante da submatriz restante.`,
            r`**Multiplique e some** os termos $a_{ij}\cdot C_{ij}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Laplace em uma matriz 4×4 com zeros",
          open: true,
          statement: r`Calcule $\det${m([2, 3, 1, 0], [0, 1, 0, 2], [1, 0, 0, 1], [0, 2, 0, 1])}$.`,
          understand: r`É uma matriz $4\times4$, então Sarrus não se aplica. Olhando para todas as linhas e colunas, a **3ª coluna** tem três zeros e um único elemento diferente de zero ($a_{13}=1$), o que derruba a conta para um único determinante $3\times3$.`,
          steps: [
            r`**Expanda pela coluna 3:** como $a_{23}=a_{33}=a_{43}=0$, sobra apenas um termo: $$\det A = 1\cdot C_{13} + 0\cdot C_{23} + 0\cdot C_{33} + 0\cdot C_{43} = C_{13}.$$`,
            r`**Verifique o sinal do cofator $C_{13}$:** a entrada está na linha $1$, coluna $3$, então $(-1)^{1+3}=(-1)^4=+1$.`,
            r`**Monte o menor $M_{13}$** apagando a linha $1$ e a coluna $3$: $$M_{13}=\det${m([0, 1, 2], [1, 0, 1], [0, 2, 1])}.$$`,
            r`**Calcule $M_{13}$:** expandindo agora pela 1ª coluna (que tem dois zeros), só $a_{21}=1$ é não nulo, com sinal $(-1)^{2+1}=-1$: $$M_{13} = -1\cdot\det${m([1, 2], [2, 1])} = -1\cdot(1\cdot1 - 2\cdot2) = -1\cdot(-3) = 3.$$`,
            r`**Junte tudo:** $\det A = (+1)\cdot 3 = 3$.`,
          ],
          answer: r`$3$`,
          pitfalls: [
            r`Esquecer o sinal de posição $(-1)^{i+j}$ quando expande por uma fila que não começa com $+$ (como a 2ª linha ou a 2ª coluna).`,
          ],
          takeaway: r`Antes de começar qualquer cálculo de determinante, varra as linhas e colunas com o olho atrás de zeros.`,
        },
        {
          type: "text",
          text: r`Quando a matriz é **triangular** (todos os elementos abaixo ou acima da diagonal principal são zero) ou **diagonal**, aplicar Laplace repetidamente na fila com apenas um elemento não nulo mostra que tudo colapsa para um único produto:`,
        },
        {
          type: "formula",
          title: "Determinante de matriz triangular ou diagonal",
          text: r`Se $A$ é triangular superior, triangular inferior ou diagonal, então $$\det A = a_{11}\cdot a_{22}\cdots a_{nn}$$ Basta multiplicar os elementos da diagonal principal.`,
        },
        {
          type: "checkpoint",
          question: r`Ao expandir um determinante por Laplace na **2ª linha**, qual sinal do tabuleiro $(-1)^{i+j}$ acompanha o menor $M_{23}$ (linha $2$, coluna $3$)?`,
          options: [
            {
              label: r`Positivo ($+$)`,
              feedback: r`Quase! Some os índices da posição: linha $2$ + coluna $3$ dá $2+3=5$, que é **ímpar**, então $(-1)^5=-1$.`,
            },
            {
              label: r`Negativo ($-$)`,
              correct: true,
              feedback: r`Exato! Como $2+3=5$ é ímpar, $(-1)^{2+3}=-1$, e o sinal da posição $(2,3)$ no tabuleiro é negativo.`,
            },
            {
              label: r`Depende se a entrada $a_{23}$ é positiva ou negativa`,
              feedback: r`Não confunda: o sinal $(-1)^{i+j}$ depende apenas da **posição** $(i,j)$ na matriz; o valor (com seu próprio sinal) de $a_{23}$ entra depois multiplicando o cofator.`,
            },
          ],
        },
      ],
    },
    {
      id: "propriedades",
      title: "Propriedades, escalonamento e erros clássicos",
      blocks: [
        {
          type: "text",
          text: r`Se a matriz é grande e não tem zeros, Laplace vira uma árvore enorme de contas. A saída mais rápida é usar as **operações elementares do escalonamento** para criar zeros abaixo da diagonal até obter uma matriz triangular — anotando como cada operação afeta o determinante.`,
        },
        {
          type: "list",
          items: [
            r`**Trocar duas linhas ($L_i \leftrightarrow L_j$):** **inverte o sinal** do determinante (multiplica por $-1$).`,
            r`**Multiplicar uma linha por $k$ ($L_i \leftarrow kL_i$):** **multiplica** o determinante por $k$ (ou, visto ao contrário, um fator comum $k$ de uma linha pode ser "puxado" para fora do $\det$).`,
            r`**Somar a uma linha um múltiplo de outra ($L_i \leftarrow L_i + cL_j$):** **não altera** o determinante! É a operação que você usa à vontade para zerar colunas.`,
            r`**Casos de $\det=0$ imediato:** linha (ou coluna) inteira de zeros, ou duas linhas (ou colunas) iguais ou proporcionais dão $\det A=0$ sem conta alguma.`,
            r`**Transposta:** $\det(A^T)=\det A$, portanto **tudo o que vale para linhas vale exatamente igual para colunas**.`,
          ],
        },
        {
          type: "recipe",
          title: "Calculando determinantes por escalonamento",
          steps: [
            r`Zere os elementos abaixo de cada pivô usando $L_i \leftarrow L_i + cL_j$ — isso preserva o determinante exatamente igual.`,
            r`Se precisar trocar duas linhas de lugar para evitar um pivô nulo, coloque um sinal **$-$** na frente do determinante para cada troca.`,
            r`Quando chegar a uma **matriz triangular superior**, multiplique os elementos da diagonal principal (junto com eventuais sinais/fatores anotados fora).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Escalonando até uma matriz triangular",
          open: true,
          statement: r`Calcule $\det${m([1, 2, 3], [2, 5, 7], [3, 7, 11])}$ por escalonamento.`,
          understand: r`Como o primeiro pivô já é $1$, conseguimos zerar abaixo dele com operações do tipo $L_i \leftarrow L_i + cL_j$, que não mudam o determinante.`,
          steps: [
            r`**Zere a 1ª coluna abaixo do pivô $1$** fazendo $L_2\leftarrow L_2-2L_1$ e $L_3\leftarrow L_3-3L_1$ (não alteram o $\det$): $$\det${m([1, 2, 3], [2, 5, 7], [3, 7, 11])}=\det${m([1, 2, 3], [0, 1, 1], [0, 1, 2])}.$$`,
            r`**Zere a 2ª coluna abaixo do pivô $1$** fazendo $L_3\leftarrow L_3-L_2$ (também não altera o $\det$): $$=\det${m([1, 2, 3], [0, 1, 1], [0, 0, 1])}.$$`,
            r`**Multiplique a diagonal:** a matriz ficou triangular superior com diagonal $1, 1, 1$, então $\det A = 1\cdot1\cdot1 = 1$.`,
          ],
          answer: r`$1$`,
          takeaway: r`Usar apenas $L_i \leftarrow L_i + cL_j$ deixa o escalonamento "gratuito": o determinante do início é idêntico ao da triangular final.`,
        },
        {
          type: "text",
          text: r`Além do escalonamento, três propriedades algébricas economizam contas gigantes quando trabalhamos com produtos, inversas ou múltiplos escalares de matrizes:`,
        },
        {
          type: "formula",
          title: "Produto, inversa e múltiplo escalar",
          text: r`Para matrizes quadradas $A, B$ de ordem $n\times n$ e um escalar $k\in\mathbb R$: $$\det(AB)=\det A\cdot\det B,\qquad \det(A^{-1})=\frac{1}{\det A}\ (\det A\ne0),\qquad \det(kA)=k^n\det A.$$`,
        },
        {
          type: "intuition",
          title: "Por que em det(kA) aparece kⁿ?",
          text: r`Quando você calcula $kA$, não multiplica apenas uma linha por $k$ — você multiplica **todas as $n$ linhas** da matriz por $k$. Como cada linha multiplicada por $k$ puxa um fator $k$ para fora do determinante, puxando das $n$ linhas aparecem $k\cdot k\cdots k = k^n$ multiplicando $\det A$.`,
        },
        {
          type: "compare",
          title: "Pode fazer vs. Armadilha proibida",
          left: {
            label: "Vale sempre",
            tone: "good",
            items: [
              r`Separar produtos: $\det(AB) = \det A \cdot \det B$.`,
              r`Passar potência para fora: $\det(A^m) = (\det A)^m$.`,
              r`Elevar $k$ à ordem da matriz: $\det(kA) = k^n\det A$ (para $A$ $n\times n$).`,
              r`Trocar pela transposta: $\det(A^T) = \det A$.`,
            ],
          },
          right: {
            label: "PROIBIDO (erro clássico de prova)",
            tone: "bad",
            items: [
              r`**NÃO** distribua na soma: $\det(A+B) \ne \det A + \det B$ em geral!`,
              r`**NÃO** tire $k$ sem expoente: $\det(kA) \ne k\det A$ (a menos que $n=1$).`,
              r`**NÃO** confunda multiplicar **uma linha** por $k$ (multiplica $\det$ por $k$) com multiplicar a **matriz toda** por $k$ (multiplica por $k^n$).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Nunca escreva $\det(A+B)=\det A+\det B$. Para ver por que falha, pegue $A=I_2$ e $B=-I_2$: $\det A=1$ e $\det B=1$, mas $A+B=0$, cujo determinante é $0 \ne 1+1$.`,
        },
        {
          type: "checkpoint",
          question: r`Seja $A$ uma matriz $3\times3$ com $\det A = 4$. Quanto vale $\det(-2A)$?`,
          options: [
            {
              label: r`$-8$`,
              feedback: r`Cuidado! Você fez $(-2)\cdot 4 = -8$, esquecendo que o fator $-2$ multiplica todas as **3** linhas da matriz $3\times3$.`,
            },
            {
              label: r`$-32$`,
              correct: true,
              feedback: r`Isso! Como $A$ é $3\times3$, temos $\det(-2A)=(-2)^3\det A=(-8)\cdot 4 = -32$.`,
            },
            {
              label: r`$32$`,
              feedback: r`Atenção ao sinal: como a ordem $n=3$ é ímpar, $(-2)^3=-8$ (continua negativo), logo $(-8)\cdot 4 = -32$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calcule $\det${m([3, 1], [4, 2])}$.`, r`$ad-bc$.`, [r`$3\cdot2-1\cdot4$.`], r`$2$`),
      ex(
        r`Calcule $\det${m([1, 2, 3], [0, 4, 5], [0, 0, 6])}$.`,
        r`É triangular.`,
        [r`Produto da diagonal: $1\cdot4\cdot6$.`],
        r`$24$`,
      ),
      ex(
        r`Calcule $\det${m([1, 2], [2, 4])}$. O que isso indica?`,
        r`As linhas são proporcionais.`,
        [r`$4-4=0$.`, r`A matriz não é inversível.`],
        r`$0$: não é inversível`,
      ),
      ex(
        r`Calcule $\det${m([1, 2, 0], [0, 1, 3], [2, 0, 1])}$.`,
        r`Sarrus ou Laplace pela primeira linha.`,
        [r`$1(1-0)-2(0-6)+0=1+12$.`],
        r`$13$`,
      ),
      ex(
        r`Se $A$ é $3\times3$ com $\det A=3$, quanto vale $\det(2A)$?`,
        r`$\det(kA)=k^n\det A$.`,
        [r`$2^3\cdot3$.`],
        r`$24$`,
      ),
    ],
    [
      ex(
        r`Calcule $\det${m([2, 1, 3], [1, 0, 2], [1, 1, 1])}$.`,
        r`Laplace pela primeira linha (ou Sarrus).`,
        [
          r`$2(0\cdot1-2\cdot1)-1(1\cdot1-2\cdot1)+3(1\cdot1-0\cdot1)$.`,
          r`$=2(-2)-1(-1)+3(1)=-4+1+3$.`,
        ],
        r`$0$`,
      ),
      ex(
        r`Calcule $\det${m([1, 0, 0, 0], [2, 3, 0, 0], [4, 5, 6, 0], [7, 8, 9, 10])}$.`,
        r`Triangular inferior.`,
        [r`$1\cdot3\cdot6\cdot10$.`],
        r`$180$`,
      ),
      ex(
        r`$A$ e $B$ são $3\times3$, com $\det A=2$ e $\det B=-3$. Calcule $\det(AB)$, $\det(A^{-1})$ e $\det(A^TB^2)$.`,
        r`Use as propriedades do produto, da inversa e da transposta.`,
        [
          r`$\det(AB)=2\cdot(-3)=-6$.`,
          r`$\det(A^{-1})=\frac12$.`,
          r`$\det(A^TB^2)=\det A\cdot(\det B)^2=2\cdot9=18$.`,
        ],
        r`$-6$, $\frac12$ e $18$`,
      ),
      ex(
        r`Uma matriz tem $\det=5$. Trocando duas linhas de lugar, qual o novo determinante?`,
        r`Troca de linhas troca o sinal.`,
        [r`$-5$.`],
        r`$-5$`,
      ),
      ex(
        r`Calcule $\det${m([1, 1, 1], [1, 2, 3], [1, 4, 9])}$.`,
        r`Escalone: subtraia a primeira linha das outras.`,
        [
          r`$L_2-L_1=(0,1,2)$, $L_3-L_1=(0,3,8)$.`,
          r`$L_3-3L_2=(0,0,2)$. Diagonal $1,1,2$.`,
        ],
        r`$2$`,
      ),
    ],
    [
      ex(
        r`Para quais $x$ vale $\det${m([1, 1, 1], [1, "x", 1], [1, 1, "x"])}=0$?`,
        r`Subtraia a primeira linha das outras.`,
        [
          r`$L_2-L_1=(0,x-1,0)$ e $L_3-L_1=(0,0,x-1)$.`,
          r`Triangular: $\det=(x-1)^2$.`,
        ],
        r`$x=1$`,
      ),
      ex(
        r`Calcule $\det${m([2, 3, 1, 0], [0, 1, 0, 2], [1, 0, 0, 1], [0, 2, 0, 1])}$.`,
        r`A terceira coluna tem um único número não nulo.`,
        [
          r`Laplace pela coluna 3: só sobra $a_{13}=1$, com sinal $(-1)^{1+3}=+$.`,
          r`Menor: apague linha 1 e coluna 3: $\det${m([0, 1, 2], [1, 0, 1], [0, 2, 1])}=0(0-2)-1(1-0)+2(2-0)=3$.`,
        ],
        r`$3$`,
      ),
      ex(
        r`Mostre que, se $A$ é $3\times3$ e **antissimétrica** ($A^T=-A$), então $\det A=0$.`,
        r`Compare $\det(A^T)$ com $\det(-A)$.`,
        [
          r`$\det A=\det(A^T)=\det(-A)=(-1)^3\det A=-\det A$.`,
          r`$\det A=-\det A\Rightarrow\det A=0$.`,
        ],
        r`$\det A=0$`,
      ),
      ex(
        r`Calcule $\det${m([1, 2, 3], [2, 5, 7], [3, 7, 11])}$ por escalonamento.`,
        r`Zere abaixo do primeiro pivô.`,
        [
          r`$L_2-2L_1=(0,1,1)$, $L_3-3L_1=(0,1,2)$, $L_3-L_2=(0,0,1)$.`,
          r`Diagonal $1\cdot1\cdot1$.`,
        ],
        r`$1$`,
      ),
      ex(
        r`Se $A^2=A$, quais valores $\det A$ pode ter?`,
        r`Tome o determinante dos dois lados.`,
        [r`$(\det A)^2=\det A\Rightarrow\det A(\det A-1)=0$.`],
        r`$0$ ou $1$`,
      ),
    ],
    [
      ex(
        r`Mostre que $\det${m(["a", "b", "b"], ["b", "a", "b"], ["b", "b", "a"])}=(a-b)^2(a+2b)$.`,
        r`Some todas as colunas na primeira: aparece o fator $a+2b$.`,
        [
          r`$C_1\leftarrow C_1+C_2+C_3$: a primeira coluna vira $(a+2b,\ a+2b,\ a+2b)$. Tire $a+2b$ para fora.`,
          r`Fica $(a+2b)\det${m([1, "b", "b"], [1, "a", "b"], [1, "b", "a"])}$. Faça $L_2-L_1$ e $L_3-L_1$: $(0,a-b,0)$ e $(0,0,a-b)$.`,
          r`Triangular: $(a+2b)(a-b)^2$.`,
        ],
        r`$(a-b)^2(a+2b)$`,
      ),
      ex(
        r`Mostre que $\det(A^{-1})=\dfrac{1}{\det A}$.`,
        r`Use $\det(AA^{-1})=\det I$.`,
        [r`$\det A\cdot\det(A^{-1})=\det I=1$.`],
        r`$\det(A^{-1})=1/\det A$`,
      ),
      ex(
        r`A **adjunta** satisfaz $\operatorname{adj}(A)=\det(A)\,A^{-1}$. Se $A$ é $3\times3$ com $\det A=2$, quanto vale $\det(\operatorname{adj}A)$?`,
        r`$\det(kM)=k^3\det M$ e $\det(A^{-1})=\frac12$.`,
        [r`$\det(2A^{-1})=2^3\cdot\frac12$.`],
        r`$4$`,
      ),
      ex(
        r`Mostre que, se $A^TA=I$ (matriz ortogonal), então $\det A=\pm1$.`,
        r`Determinante dos dois lados.`,
        [r`$\det(A^T)\det A=1\Rightarrow(\det A)^2=1$.`],
        r`$\det A=1$ ou $-1$`,
      ),
      ex(
        r`Para quais $x$ vale $\det${m(["x", 1, 1], [1, "x", 1], [1, 1, "x"])}=0$?`,
        r`É o caso $a=x$, $b=1$ do primeiro desafio.`,
        [r`$\det=(x-1)^2(x+2)$.`],
        r`$x=1$ ou $x=-2$`,
      ),
    ],
  ],
  moreTopics: [],
};

export const determinantesAplicacoes: Lesson = {
  slug: "determinantes-aplicacoes",
  title: "Determinantes: Aplicações",
  summary: "Inversibilidade, regra de Cramer, áreas, volumes e produto vetorial.",
  goals: [
    "Usar o determinante para decidir se uma matriz é inversível",
    "Resolver sistemas pela regra de Cramer",
    "Calcular áreas e volumes com determinantes",
    "Testar colinearidade e coplanaridade",
  ],
  sections: [
    {
      id: "inversibilidade",
      title: "Inversibilidade e a matriz adjunta",
      blocks: [
        {
          type: "text",
          text: r`Depois de aprender a calcular determinantes, a pergunta natural é: onde esse número aparece de verdade? A primeira e mais importante aplicação é decidir num instante se uma matriz quadrada $A$ possui inversa $A^{-1}$ — e conectar isso com sistemas lineares e independência linear.`,
        },
        {
          type: "formula",
          title: "Critério de inversibilidade",
          text: r`$$A\text{ é inversível}\iff\det A\ne 0$$ Quando $\det A\ne 0$, todas as propriedades abaixo valem **ao mesmo tempo**:`,
        },
        {
          type: "list",
          items: [
            r`As colunas (e as linhas) de $A$ são **linearmente independentes** (LI).`,
            r`O sistema homogêneo $Ax=0$ tem **apenas a solução trivial** ($x=0$).`,
            r`O sistema $Ax=b$ tem **solução única** (é SPD) para qualquer vetor $b$.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que det A = 0 impede a volta?",
          text: r`Se $\det A=0$, a matriz achata o espaço em uma dimensão menor (um plano vira reta, um volume vira plano). Vetores diferentes acabam esmagados no mesmo lugar, então é impossível construir uma matriz $A^{-1}$ que desfaça a transformação.`,
        },
        {
          type: "text",
          text: r`Quando $\det A\ne 0$, existe até uma fórmula explícita para $A^{-1}$ usando os cofatores de $A$. Para matrizes grandes, escalonar $[A\mid I]$ costuma dar menos conta; mas para matrizes $2\times2$ ou questões com letras/parâmetros, a fórmula pela **matriz adjunta** é direta.`,
        },
        {
          type: "formula",
          title: "Inversa pela matriz adjunta",
          text: r`$$A^{-1}=\frac{1}{\det A}\operatorname{adj}(A),$$ em que $\operatorname{adj}(A)=C^T$ é a **transposta da matriz dos cofatores** $C_{ij}=(-1)^{i+j}M_{ij}$. Para $2\times2$, isso vira o atalho "troca a diagonal principal, troca o sinal da secundária": $${m(["a", "b"], ["c", "d"])}^{-1}=\frac{1}{ad-bc}${m(["d", "-b"], ["-c", "a"])}.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Testando inversibilidade e invertendo pela adjunta",
          open: true,
          statement: r`Para quais valores de $k$ a matriz $A=${m([1, "k"], ["k", 4])}$ é inversível? E qual é a inversa de $B=${m([1, 2], [3, 4])}$ pela adjunta?`,
          understand: r`Na primeira pergunta, impomos $\det A\ne0$. Na segunda, aplicamos a fórmula da adjunta $2\times2$ e dividimos por $\det B$.`,
          steps: [
            r`**Inversibilidade de $A$:** calculamos $\det A = 1\cdot4 - k\cdot k = 4-k^2$. Exigindo $\det A\ne0$: $$4-k^2\ne0 \iff k^2\ne4 \iff k\ne 2 \text{ e } k\ne -2.$$`,
            r`**Determinante de $B$:** $\det B = 1\cdot4 - 2\cdot3 = 4-6 = -2 \ne 0$, logo $B$ tem inversa.`,
            r`**Adjunta de $B$:** trocamos $1$ e $4$ na diagonal principal e invertemos os sinais de $2$ e $3$: $$\operatorname{adj}(B)=${m([4, -2], [-3, 1])}.$$`,
            r`**Divida por $\det B=-2$:** $$B^{-1}=\frac{1}{-2}${m([4, -2], [-3, 1])}=${m([-2, 1], ["\\frac{3}{2}", "-\\frac{1}{2}"])}.$$`,
          ],
          answer: r`$A$ é inversível para $k\ne\pm2$; $\;B^{-1}=${m([-2, 1], ["\\frac{3}{2}", "-\\frac{1}{2}"])}$`,
          pitfalls: [
            r`Em matrizes $3\times3$, calcular a matriz dos cofatores e **esquecer de transpor** no final para obter $\operatorname{adj}(A)$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se o sistema homogêneo $Ax=0$ (com $A$ quadrada) possui uma solução não nula $x\ne0$, o que você pode afirmar com certeza sobre $\det A$?`,
          options: [
            {
              label: r`$\det A = 0$`,
              correct: true,
              feedback: r`Perfeito! Se $Ax=0$ admite solução além da trivial, $A$ não é inversível (as colunas são LD), o que é equivalente a $\det A=0$.`,
            },
            {
              label: r`$\det A \ne 0$`,
              feedback: r`Cuidado: se $\det A\ne0$, $A$ seria inversível e multiplicar $Ax=0$ por $A^{-1}$ forçaria $x=A^{-1}0=0$ (só a solução trivial).`,
            },
            {
              label: r`Não dá para saber sem conhecer as entradas de $A$`,
              feedback: r`O critério de inversibilidade vale para qualquer matriz quadrada: $Ax=0$ tem solução não trivial se, e somente se, $\det A=0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "cramer",
      title: "Regra de Cramer",
      blocks: [
        {
          type: "text",
          text: r`Quando um sistema linear quadrado $Ax=b$ ($n$ equações e $n$ incógnitas) tem $\det A\ne 0$, ele possui uma única solução. A **Regra de Cramer** dá uma fórmula fechada para encontrar **cada incógnita separadamente** usando apenas determinantes.`,
        },
        {
          type: "formula",
          title: "Regra de Cramer",
          text: r`Seja $D=\det A \ne 0$ o determinante da matriz dos coeficientes. Para cada incógnita $x_i$, forme $D_i$ substituindo a **$i$-ésima coluna** de $A$ pelo vetor $b$ dos termos independentes. Então: $$x_i=\frac{D_i}{D}.$$`,
        },
        {
          type: "recipe",
          title: "Como aplicar Cramer sem errar",
          steps: [
            r`Organize o sistema com as incógnitas na mesma ordem à esquerda e os termos independentes à direita do $=$.`,
            r`Calcule $D=\det A$. Se $D=0$, **pare**: Cramer não pode ser usada.`,
            r`Para achar a 1ª incógnita ($x$), troque a **1ª coluna** de $A$ por $b$ e calcule $D_x$; para a 2ª ($y$), troque a **2ª coluna**, e assim por diante.`,
            r`Divida cada determinante encontrado por $D$: $x_i=D_i/D$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Resolvendo um sistema por Cramer",
          open: true,
          statement: r`Resolva o sistema $\begin{cases}x+y=3\\x-y=1\end{cases}$ pela Regra de Cramer.`,
          understand: r`Extraímos a matriz $A$ dos coeficientes e o vetor $b=(3,1)^T$. Calculamos $D=\det A$ e depois trocamos cada coluna por $b$ para achar $D_x$ e $D_y$.`,
          steps: [
            r`**Calcule o determinante principal $D$:** $$D=\det${m([1, 1], [1, -1])}=1\cdot(-1)-1\cdot1=-2.$$ Como $D\ne0$, o sistema tem solução única.`,
            r`**Calcule $D_x$** trocando a 1ª coluna por $(3,1)^T$: $$D_x=\det${m([3, 1], [1, -1])}=3\cdot(-1)-1\cdot1=-4.$$`,
            r`**Calcule $D_y$** trocando a 2ª coluna por $(3,1)^T$: $$D_y=\det${m([1, 3], [1, 1])}=1\cdot1-3\cdot1=-2.$$`,
            r`**Divida por $D$:** $$x=\frac{D_x}{D}=\frac{-4}{-2}=2,\qquad y=\frac{D_y}{D}=\frac{-2}{-2}=1.$$`,
          ],
          answer: r`$(2,\ 1)$`,
          takeaway: r`Se a questão pedir apenas uma incógnita (ex.: "ache só o valor de $y$"), Cramer calcula só $D$ e $D_y$, sem precisar resolver o sistema inteiro.`,
        },
        {
          type: "compare",
          title: "Quando usar Cramer vs. Escalonamento",
          left: {
            label: "Use Cramer quando...",
            tone: "good",
            items: [
              r`O sistema é $2\times2$ ou $3\times3$ e o enunciado pede **só uma** das incógnitas.`,
              r`O sistema traz parâmetros (como $k$ ou $m$) e você quer expressar a solução em função deles.`,
            ],
          },
          right: {
            label: "Prefira escalonar quando...",
            tone: "neutral",
            items: [
              r`Você precisa achar **todas** as incógnitas de um sistema $3\times3$ ou maior (escalonar dá bem menos conta).`,
              r`O determinante deu $D=0$: Cramer não funciona e não diferencia SI de SPI.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Se $D=0$, **não conclua** que o sistema é impossível! Quando $D=0$, o sistema pode ser impossível (SI) **ou** ter infinitas soluções (SPI). Mesmo que $D=0$ e todos os $D_i=0$ em um sistema $3\times3$, ele ainda pode ser SI — só o escalonamento decide.`,
        },
      ],
    },
    {
      id: "areas",
      title: "Áreas, volumes, colinearidade e coplanaridade",
      blocks: [
        {
          type: "text",
          text: r`Como o determinante mede quanto uma matriz estica o espaço, ele nos dá fórmulas imediatas para **áreas no plano** e **volumes no espaço** diretamente a partir das coordenadas dos vetores.`,
        },
        {
          type: "formula",
          title: "Paralelogramo e triângulo no plano",
          text: r`Para dois vetores $\vec u=(a,b)$ e $\vec v=(c,d)$ em $\mathbb R^2$: $$\text{Área do paralelogramo}=\left|\det${m(["a", "b"], ["c", "d"])}\right|,\qquad \text{Área do triângulo}=\frac{1}{2}\left|\det${m(["a", "b"], ["c", "d"])}\right|.$$ (Tanto faz colocar os vetores nas linhas ou nas colunas, pois $\det(A^T)=\det A$.)`,
        },
        {
          type: "formula",
          title: "Paralelepípedo e tetraedro no espaço",
          text: r`Para três vetores $\vec u,\vec v,\vec w\in\mathbb R^3$, o determinante $\det[\vec u\ \vec v\ \vec w]$ é o **produto misto** e dá o volume com sinal: $$\text{Volume do paralelepípedo}=\left|\det[\vec u\ \vec v\ \vec w]\right|,\qquad \text{Volume do tetraedro}=\frac{1}{6}\left|\det[\vec u\ \vec v\ \vec w]\right|.$$`,
        },
        {
          type: "intuition",
          title: "Por que 1/2 no triângulo e 1/6 no tetraedro?",
          text: r`No plano, a diagonal divide o paralelogramo em $2$ triângulos iguais, daí o fator $\frac{1}{2}$. No espaço, um paralelepípedo se divide em $2$ prismas triangulares, e cada prisma se divide em $3$ tetraedros de mesmo volume ($2\cdot3=6$), daí o fator $\frac{1}{6}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Área de triângulo dado por 3 vértices",
          open: true,
          statement: r`Calcule a área do triângulo de vértices $A(1,1)$, $B(4,2)$ e $C(2,5)$.`,
          understand: r`Atenção: a fórmula $2\times2$ usa **vetores**, e não as coordenadas soltas dos pontos! Primeiro formamos dois vetores saindo do mesmo vértice $A$.`,
          steps: [
            r`**Forme dois vetores a partir de $A$:** $$\vec{AB}=B-A=(4-1,\ 2-1)=(3,1),\qquad \vec{AC}=C-A=(2-1,\ 5-1)=(1,4).$$`,
            r`**Calcule o determinante dos dois vetores:** $$\det${m([3, 1], [1, 4])}=3\cdot4-1\cdot1=12-1=11.$$`,
            r`**Aplique o módulo e divida por $2$** (por ser um triângulo): $$\text{Área}=\frac{1}{2}|11|=\frac{11}{2}.$$`,
          ],
          answer: r`$\dfrac{11}{2}$`,
          pitfalls: [
            r`Esquecer o módulo $|\det|$ quando o determinante sai negativo e acabar respondendo área negativa.`,
            r`Esquecer o fator $\frac{1}{2}$ no triângulo (ou $\frac{1}{6}$ no tetraedro).`,
          ],
        },
        {
          type: "text",
          text: r`Quando o determinante dá **zero**, a área ou o volume vale zero — ou seja, os vetores estão completamente "achatados" em uma dimensão menor:`,
        },
        {
          type: "list",
          items: [
            r`**Colinearidade no plano:** três pontos $A, B, C$ estão na mesma reta $\iff$ a área do triângulo é zero $\iff\det[\vec{AB}\ \ \vec{AC}]=0$ (ou $\det${m(["x_A", "y_A", 1], ["x_B", "y_B", 1], ["x_C", "y_C", 1])}$=0$).`,
            r`**Coplanaridade no espaço:** três vetores $\vec u,\vec v,\vec w\in\mathbb R^3$ estão no mesmo plano $\iff$ o volume do paralelepípedo é zero $\iff\det[\vec u\ \vec v\ \vec w]=0$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se o módulo do produto misto de três vetores em $\mathbb R^3$ vale $\left|\det[\vec u\ \vec v\ \vec w]\right| = 12$, qual é o volume do **tetraedro** formado por esses vetores a partir da origem?`,
          options: [
            {
              label: r`$12$`,
              feedback: r`$12$ é o volume do **paralelepípedo** inteiro gerado por $\vec u, \vec v, \vec w$.`,
            },
            {
              label: r`$6$`,
              feedback: r`Cuidado: dividir por $2$ vale para a área do triângulo no plano. No espaço, o tetraedro é $\frac{1}{6}$ do paralelepípedo.`,
            },
            {
              label: r`$2$`,
              correct: true,
              feedback: r`Correto! O volume do tetraedro é $\frac{1}{6}$ do volume do paralelepípedo: $\frac{12}{6}=2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "produto-vetorial",
      title: "Produto vetorial",
      blocks: [
        {
          type: "text",
          text: r`Em $\mathbb R^3$, o **produto vetorial** $\vec u\times\vec v$ recebe dois vetores e devolve **um terceiro vetor** perpendicular a ambos. O determinante $3\times3$ funciona como um dispositivo prático para lembrar a fórmula de cada coordenada sem decorar nada.`,
        },
        {
          type: "formula",
          title: "Produto vetorial como determinante",
          text: r`$$\vec u\times\vec v=\det${m(["\\vec i", "\\vec j", "\\vec k"], ["u_1", "u_2", "u_3"], ["v_1", "v_2", "v_3"])}=(u_2v_3-u_3v_2)\vec i-(u_1v_3-u_3v_1)\vec j+(u_1v_2-u_2v_1)\vec k$$ Em forma de vetor: $\vec u\times\vec v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$, onde $\vec i=(1,0,0)$, $\vec j=(0,1,0)$ e $\vec k=(0,0,1)$.`,
        },
        {
          type: "intuition",
          title: "Duas informações de uma tacada só",
          text: r`O vetor resultante $\vec u\times\vec v$ é **ortogonal** a $\vec u$ e a $\vec v$ (ótimo para achar o vetor normal de um plano) e seu **comprimento** $\|\vec u\times\vec v\|$ é exatamente a **área do paralelogramo** gerado por $\vec u$ e $\vec v$ no espaço (logo, $\frac12\|\vec u\times\vec v\|$ dá a área do triângulo em $\mathbb R^3$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Calculando produto vetorial e área no espaço",
          open: true,
          statement: r`Calcule $(1,2,3)\times(0,1,1)$ e a área do paralelogramo gerado por esses dois vetores.`,
          understand: r`Montamos o determinante simbólico com $\vec i, \vec j, \vec k$ na 1ª linha e expandimos por Laplace nessa linha, cuidando do sinal negativo do cofator de $\vec j$.`,
          steps: [
            r`**Expanda pela 1ª linha:** $$\vec u\times\vec v=\det${m(["\\vec i", "\\vec j", "\\vec k"], [1, 2, 3], [0, 1, 1])}=\vec i\,\det${m([2, 3], [1, 1])}-\vec j\,\det${m([1, 3], [0, 1])}+\vec k\,\det${m([1, 2], [0, 1])}.$$`,
            r`**Calcule os três determinantes $2\times2$:** componente $\vec i$: $2\cdot1-3\cdot1=-1$; componente $\vec j$: $-(1\cdot1-3\cdot0)=-1$ (lembre do sinal $-$ do cofator!); e componente $\vec k$: $1\cdot1-2\cdot0=1$.`,
            r`**Monte o vetor e confira:** $\vec u\times\vec v=(-1,\ -1,\ 1)$. (Note que $(-1,-1,1)\cdot(1,2,3)=0$ e $(-1,-1,1)\cdot(0,1,1)=0$, confirmando a perpendicularidade.)`,
            r`**Área do paralelogramo:** é o módulo do vetor encontrado: $$\|\vec u\times\vec v\|=\sqrt{(-1)^2+(-1)^2+1^2}=\sqrt3.$$`,
          ],
          answer: r`$(-1,\ -1,\ 1)\;$ e área $\;\sqrt3$`,
          pitfalls: [
            r`Esquecer o sinal de menos na componente $\vec j$ (posição $(1,2)$, cofator com sinal $(-1)^{1+2}=-1$).`,
          ],
        },
        {
          type: "warning",
          text: r`O produto vetorial **não é comutativo**: $\vec v\times\vec u = -(\vec u\times\vec v)$, porque inverter a ordem dos vetores troca duas linhas do determinante e inverte o sinal. Além disso, se $\vec u\times\vec v=\vec 0$, os vetores são paralelos.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(
        r`$${m([2, 4], [1, 2])}$ é inversível?`,
        r`Calcule o determinante.`,
        [r`$4-4=0$.`],
        r`Não`,
      ),
      ex(
        r`Área do paralelogramo gerado por $(3,1)$ e $(1,2)$.`,
        r`Módulo do determinante.`,
        [r`$|3\cdot2-1\cdot1|=5$.`],
        r`$5$`,
      ),
      ex(
        r`Resolva $\begin{cases}x+y=3\\x-y=1\end{cases}$ por Cramer.`,
        r`$D$, $D_x$ e $D_y$.`,
        [r`$D=-2$, $D_x=-4$, $D_y=-2$.`],
        r`$x=2$, $y=1$`,
      ),
      ex(
        r`Área do triângulo de vértices $(0,0)$, $(4,0)$ e $(0,3)$ por determinante.`,
        r`Metade do módulo do determinante.`,
        [r`$\frac12\left|\det${m([4, 0], [0, 3])}\right|=\frac12\cdot12$.`],
        r`$6$`,
      ),
      ex(
        r`Volume do paralelepípedo gerado por $(1,0,0)$, $(0,2,0)$ e $(0,0,3)$.`,
        r`Determinante da matriz com esses vetores.`,
        [r`É diagonal: $1\cdot2\cdot3$.`],
        r`$6$`,
      ),
    ],
    [
      ex(
        r`Use a adjunta para inverter $${m([1, 2], [3, 4])}$.`,
        r`Para $2\times2$, a adjunta é $${m(["d", "-b"], ["-c", "a"])}$.`,
        [r`$\det=-2$; $\operatorname{adj}=${m([4, -2], [-3, 1])}$.`],
        r`$${m([-2, 1], ["\\frac32", "-\\frac12"])}$`,
      ),
      ex(
        r`Resolva por Cramer: $\begin{cases}x+y+z=6\\x-y=-1\\y-z=-1\end{cases}$. Calcule pelo menos $x$ por determinantes.`,
        r`$D$ e $D_x$ (troque a primeira coluna por $(6,-1,-1)$).`,
        [
          r`$D=\det${m([1, 1, 1], [1, -1, 0], [0, 1, -1])}=1(1-0)-1(-1-0)+1(1-0)=3$.`,
          r`$D_x=\det${m([6, 1, 1], [-1, -1, 0], [-1, 1, -1])}=6(1)-1(1)+1(-2)=3$, então $x=1$.`,
          r`Das equações: $y=x+1=2$, $z=y+1=3$.`,
        ],
        r`$(1,\ 2,\ 3)$`,
      ),
      ex(
        r`Os pontos $(1,2)$, $(2,4)$ e $(3,6)$ são colineares?`,
        r`Área do triângulo.`,
        [r`Vetores $(1,2)$ e $(2,4)$: $\det=4-4=0$.`],
        r`Sim (estão na reta $y=2x$)`,
      ),
      ex(
        r`Calcule $(1,2,3)\times(0,1,1)$.`,
        r`Use a fórmula componente a componente.`,
        [r`$(2\cdot1-3\cdot1,\ 3\cdot0-1\cdot1,\ 1\cdot1-2\cdot0)$.`],
        r`$(-1,\ -1,\ 1)$`,
      ),
      ex(
        r`Área do triângulo de vértices $A(1,1)$, $B(4,2)$ e $C(2,5)$.`,
        r`Use $\vec{AB}$ e $\vec{AC}$.`,
        [r`$\vec{AB}=(3,1)$, $\vec{AC}=(1,4)$; $\det=11$.`],
        r`$\frac{11}{2}$`,
      ),
    ],
    [
      ex(
        r`Volume do tetraedro de vértices $O$, $(1,0,0)$, $(0,2,0)$ e $(0,0,3)$.`,
        r`$\frac16$ do volume do paralelepípedo.`,
        [r`$\frac16\cdot6$.`],
        r`$1$`,
      ),
      ex(
        r`Os vetores $(1,2,3)$, $(2,3,4)$ e $(3,4,5)$ são coplanares?`,
        r`Produto misto.`,
        [r`$\det=1(15-16)-2(10-12)+3(8-9)=-1+4-3=0$.`],
        r`Sim`,
      ),
      ex(
        r`Para quais $k$ a matriz $${m([1, "k"], ["k", 4])}$ é inversível?`,
        r`$\det\ne0$.`,
        [r`$4-k^2\ne0$.`],
        r`$k\ne\pm2$`,
      ),
      ex(
        r`Área do paralelogramo gerado por $\vec u=(1,1,0)$ e $\vec v=(0,1,1)$.`,
        r`Comprimento do produto vetorial.`,
        [r`$\vec u\times\vec v=(1,-1,1)$, de comprimento $\sqrt3$.`],
        r`$\sqrt3$`,
      ),
      ex(
        r`Use Cramer para achar **só** $y$: $\begin{cases}2x+y-z=1\\x+y+z=6\\x-y+2z=5\end{cases}$.`,
        r`$y=D_y/D$.`,
        [
          r`$D=2(2+1)-1(2-1)+(-1)(-1-1)=7$.`,
          r`$D_y=\det${m([2, 1, -1], [1, 6, 1], [1, 5, 2])}=2(12-5)-1(2-1)+(-1)(5-6)=14$.`,
        ],
        r`$y=2$`,
      ),
    ],
    [
      ex(
        r`Encontre a equação da reta por $(1,2)$ e $(3,5)$ usando $\det${m(["x", "y", 1], [1, 2, 1], [3, 5, 1])}=0$.`,
        r`Expanda pela primeira linha.`,
        [r`$x(2-5)-y(1-3)+1(5-6)=-3x+2y-1=0$.`],
        r`$3x-2y+1=0$`,
      ),
      ex(
        r`Encontre a equação do plano por $(1,0,0)$, $(0,1,0)$ e $(0,0,1)$.`,
        r`Normal: produto vetorial de dois vetores do plano.`,
        [
          r`$(-1,1,0)\times(-1,0,1)=(1,1,1)$.`,
          r`$x+y+z=d$, e $(1,0,0)$ dá $d=1$.`,
        ],
        r`$x+y+z=1$`,
      ),
      ex(
        r`A matriz $${m([2, 1], [1, 3])}$ transforma o quadrado unitário em quê? Qual a área da imagem?`,
        r`A área é multiplicada por $|\det|$.`,
        [r`Vira o paralelogramo gerado por $(2,1)$ e $(1,3)$; $\det=5$.`],
        r`Área $5$`,
      ),
      ex(
        r`Explique por que a regra de Cramer não funciona quando $D=0$.`,
        r`O que aconteceria com $x_i=D_i/D$?`,
        [
          r`Haveria divisão por zero.`,
          r`E de fato $D=0$ quer dizer que $A$ não é inversível: o sistema ou não tem solução ou tem infinitas.`,
        ],
        r`Com $D=0$, o sistema não é SPD`,
      ),
      ex(
        r`Para quais $k$ o triângulo de vértices $(0,0)$, $(2,k)$ e $(k,2)$ tem área $2$?`,
        r`$\frac12|\det|=2$.`,
        [r`$\det${m([2, "k"], ["k", 2])}=4-k^2$; $|4-k^2|=4$.`, r`$k^2=0$ ou $k^2=8$.`],
        r`$k=0$ ou $k=\pm2\sqrt2$`,
      ),
    ],
  ],
  moreTopics: [],
};
