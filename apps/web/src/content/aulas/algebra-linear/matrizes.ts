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
          text: r`Uma matriz é uma tabela de números organizada em **linhas** e **colunas**. Uma matriz com $m$ linhas e $n$ colunas é chamada de $m\times n$ ("$m$ por $n$"). A entrada na linha $i$ e coluna $j$ é escrita $a_{ij}$: o primeiro índice é sempre a linha.`,
        },
        {
          type: "formula",
          title: "Exemplo de leitura",
          text: r`$$A=${m([1, 4, 0], [2, -1, 5])}\quad\text{é }2\times3,\quad a_{12}=4,\quad a_{23}=5.$$`,
        },
        {
          type: "list",
          items: [
            r`**Quadrada:** mesmo número de linhas e colunas ($n\times n$). A diagonal principal são as entradas $a_{11},a_{22},\dots,a_{nn}$.`,
            r`**Identidade $I$:** quadrada, com $1$ na diagonal e $0$ fora. Ela faz o papel do número $1$: $AI=IA=A$.`,
            r`**Nula $0$:** todas as entradas são zero. Faz o papel do número $0$.`,
            r`**Triangular superior/inferior:** zeros abaixo/acima da diagonal. **Diagonal:** zeros fora da diagonal.`,
            r`**Simétrica:** $a_{ij}=a_{ji}$, ou seja, $A^T=A$ (a transposta aparece mais adiante).`,
          ],
        },
        {
          type: "text",
          text: r`Uma matriz pode ser descrita por uma regra. Se $a_{ij}=i+j$ e $A$ é $2\times2$, então $A=${m([2, 3], [3, 4])}$. Isso cai muito em prova: monte a tabela entrada por entrada.`,
        },
      ],
    },
    {
      id: "soma-e-escalar",
      title: "Soma e produto por escalar",
      blocks: [
        {
          type: "text",
          text: r`Só dá para somar matrizes do **mesmo tamanho**, e a soma é feita entrada por entrada: $(A+B)_{ij}=a_{ij}+b_{ij}$. Multiplicar por um número $k$ (um "escalar") multiplica **todas** as entradas: $(kA)_{ij}=k\,a_{ij}$.`,
        },
        {
          type: "example",
          statement: r`Com $A=${m([1, 2], [3, 4])}$ e $B=${m([0, -1], [2, 5])}$, calcule $2A-B$.`,
          steps: [
            r`$2A=${m([2, 4], [6, 8])}$.`,
            r`$2A-B=${m(["2-0", "4-(-1)"], ["6-2", "8-5"])}=${m([2, 5], [4, 3])}$.`,
          ],
          answer: r`$${m([2, 5], [4, 3])}$`,
        },
        {
          type: "text",
          text: r`Essas operações têm as mesmas regras dos números: a soma é comutativa ($A+B=B+A$) e associativa, e vale a distributiva $k(A+B)=kA+kB$. Por isso dá para resolver "equações matriciais" como $2X-A=B$ isolando $X$ normalmente: $X=\frac12(A+B)$.`,
        },
      ],
    },
    {
      id: "produto",
      title: "Produto de matrizes",
      blocks: [
        {
          type: "text",
          text: r`O produto $AB$ é feito **linha de $A$ por coluna de $B$**: a entrada $(i,j)$ de $AB$ é a soma dos produtos da linha $i$ de $A$ com a coluna $j$ de $B$, termo a termo.`,
        },
        {
          type: "formula",
          title: "Regra do produto",
          text: r`$$(AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}=\sum_{k=1}^{n}a_{ik}b_{kj}$$ Só existe se o **número de colunas de $A$** for igual ao **número de linhas de $B$**: $(m\times n)\cdot(n\times p)=m\times p$.`,
        },
        {
          type: "example",
          statement: r`Calcule $AB$ com $A=${m([1, 2], [3, 4])}$ e $B=${m([2, 0], [1, 3])}$.`,
          steps: [
            r`Entrada $(1,1)$: linha 1 de $A$ com coluna 1 de $B$: $1\cdot2+2\cdot1=4$.`,
            r`Entrada $(1,2)$: $1\cdot0+2\cdot3=6$. Entrada $(2,1)$: $3\cdot2+4\cdot1=10$. Entrada $(2,2)$: $3\cdot0+4\cdot3=12$.`,
          ],
          answer: r`$AB=${m([4, 6], [10, 12])}$`,
        },
        {
          type: "warning",
          text: r`Em geral $AB\ne BA$. No exemplo, $BA=${m([2, 4], [10, 14])}$, diferente de $AB$. Por isso, em contas com matrizes, **nunca troque a ordem** de um produto. Também pode acontecer $AB=0$ com $A\ne0$ e $B\ne0$, e $A^2=0$ com $A\ne0$.`,
        },
        {
          type: "text",
          text: r`Um jeito útil de ler o produto: $A$ vezes um vetor coluna $x$ é uma **combinação das colunas de $A$**, com os números de $x$ como pesos. Por exemplo, $${m([1, 2], [3, 4])}${col(5, 6)}=5${col(1, 3)}+6${col(2, 4)}$. Essa ideia volta em sistemas, núcleo e imagem.`,
        },
      ],
    },
    {
      id: "transposta-inversa",
      title: "Transposta e inversa",
      blocks: [
        {
          type: "text",
          text: r`A **transposta** $A^T$ troca linhas por colunas: a linha $i$ de $A$ vira a coluna $i$ de $A^T$, ou seja, $(A^T)_{ij}=a_{ji}$. Uma matriz $m\times n$ vira $n\times m$.`,
        },
        {
          type: "formula",
          title: "Propriedades da transposta",
          text: r`$(A^T)^T=A,\quad (A+B)^T=A^T+B^T,\quad (kA)^T=kA^T,\quad (AB)^T=B^TA^T$ (a ordem inverte!).`,
        },
        {
          type: "text",
          text: r`Uma matriz quadrada $A$ é **inversível** se existe $A^{-1}$ com $AA^{-1}=A^{-1}A=I$. Nem toda matriz tem inversa: ela existe exatamente quando $\det A\ne0$ (assunto das aulas de determinante).`,
        },
        {
          type: "formula",
          title: "Inversa de uma 2×2",
          text: r`$$${m(["a", "b"], ["c", "d"])}^{-1}=\frac{1}{ad-bc}${m(["d", "-b"], ["-c", "a"])},\qquad\text{se }ad-bc\ne0.$$ Troque os da diagonal, troque o sinal dos de fora e divida pelo determinante.`,
        },
        {
          type: "example",
          statement: r`Calcule a inversa de $A=${m([2, 1], [5, 3])}$.`,
          steps: [
            r`$\det A=2\cdot3-1\cdot5=1\ne0$, então existe.`,
            r`$A^{-1}=\frac11${m([3, -1], [-5, 2])}$.`,
            r`Confira: $AA^{-1}=${m(["6-5", "-2+2"], ["15-15", "-5+6"])}=I$. ✓`,
          ],
          answer: r`$A^{-1}=${m([3, -1], [-5, 2])}$`,
        },
        {
          type: "text",
          text: r`Para matrizes maiores, escalone $[A\,|\,I]$ até chegar em $[I\,|\,A^{-1}]$: as mesmas operações que transformam $A$ em $I$ transformam $I$ em $A^{-1}$.`,
        },
        {
          type: "formula",
          title: "Propriedades da inversa",
          text: r`$(A^{-1})^{-1}=A,\quad (AB)^{-1}=B^{-1}A^{-1},\quad (A^T)^{-1}=(A^{-1})^T,\quad (kA)^{-1}=\tfrac1kA^{-1}.$`,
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
          text: r`Uma reta fica determinada por um **ponto** $P$ e uma **direção** $\vec v$. Todo ponto da reta se escreve como $P+t\vec v$, com $t$ real: andar a partir de $P$ um "tanto" $t$ na direção $\vec v$. O número $t$ é o **parâmetro**.`,
        },
        {
          type: "formula",
          title: "Reta e plano",
          text: r`Reta: $X=P+t\,\vec v,\ t\in\mathbb R$. Plano: $X=P+s\,\vec u+t\,\vec v,\ s,t\in\mathbb R$, com $\vec u$ e $\vec v$ não paralelos.`,
        },
        {
          type: "example",
          statement: r`Parametrize a reta que passa por $A=(1,0,2)$ e $B=(3,1,1)$.`,
          steps: [
            r`Direção: $\vec v=B-A=(2,1,-1)$.`,
            r`$X=(1,0,2)+t(2,1,-1)=(1+2t,\ t,\ 2-t)$.`,
          ],
          answer: r`$(x,y,z)=(1+2t,\ t,\ 2-t)$`,
        },
        {
          type: "text",
          text: r`A mesma reta tem infinitas parametrizações: qualquer ponto dela serve como $P$ e qualquer múltiplo não nulo de $\vec v$ serve como direção. Duas respostas diferentes podem estar ambas certas.`,
        },
      ],
    },
    {
      id: "combinacao",
      title: "Combinação linear",
      blocks: [
        {
          type: "text",
          text: r`Uma **combinação linear** de $\vec v_1,\dots,\vec v_k$ é qualquer vetor da forma $a_1\vec v_1+\dots+a_k\vec v_k$, com números $a_i$. Perguntar se $\vec w$ é combinação dos $\vec v_i$ é perguntar se o **sistema** $a_1\vec v_1+\dots+a_k\vec v_k=\vec w$ tem solução.`,
        },
        {
          type: "example",
          statement: r`$(1,2,3)$ é combinação linear de $(1,0,1)$ e $(0,1,1)$?`,
          steps: [
            r`Queremos $a(1,0,1)+b(0,1,1)=(1,2,3)$, ou seja, $(a,\ b,\ a+b)=(1,2,3)$.`,
            r`Das duas primeiras: $a=1$, $b=2$. A terceira pede $a+b=3$: confere.`,
          ],
          answer: r`Sim: $(1,2,3)=1\cdot(1,0,1)+2\cdot(0,1,1)$`,
        },
        {
          type: "warning",
          text: r`Sempre confira **todas** as equações. É comum achar $a$ e $b$ com as duas primeiras e esquecer de testar a terceira, que é justamente a que decide se existe ou não combinação.`,
        },
      ],
    },
    {
      id: "gerado",
      title: "O espaço gerado",
      blocks: [
        {
          type: "text",
          text: r`O **espaço gerado** por $\vec v_1,\dots,\vec v_k$, escrito $\operatorname{span}\{\vec v_1,\dots,\vec v_k\}$ ou $[\vec v_1,\dots,\vec v_k]$, é o conjunto de **todas** as combinações lineares deles. Ele sempre contém a origem (basta tomar todos os pesos zero).`,
        },
        {
          type: "list",
          items: [
            r`Um vetor não nulo gera uma **reta pela origem**.`,
            r`Dois vetores não paralelos geram um **plano pela origem**.`,
            r`Dois vetores paralelos geram só uma reta: o segundo não acrescenta nada.`,
            r`Três vetores em $\mathbb R^3$ que não estão num mesmo plano geram $\mathbb R^3$ inteiro.`,
          ],
        },
        {
          type: "text",
          text: r`Para mostrar que $\operatorname{span}\{\vec v_1,\dots,\vec v_k\}=\mathbb R^n$, mostre que **todo** vetor $(x_1,\dots,x_n)$ é combinação: resolva o sistema com o lado direito genérico e veja que sempre tem solução.`,
        },
      ],
    },
    {
      id: "equacao",
      title: "Da forma paramétrica para a equação",
      blocks: [
        {
          type: "text",
          text: r`Um plano pela origem em $\mathbb R^3$ pode ser descrito de dois jeitos: pelos geradores (forma paramétrica) ou por uma equação $ax+by+cz=0$. Para ir dos geradores à equação, ache um vetor normal $(a,b,c)$ perpendicular aos dois, por exemplo com o produto vetorial.`,
        },
        {
          type: "example",
          statement: r`Encontre a equação de $\operatorname{span}\{(1,1,0),(1,0,1)\}$.`,
          steps: [
            r`Normal: $(1,1,0)\times(1,0,1)=(1\cdot1-0\cdot0,\ 0\cdot1-1\cdot1,\ 1\cdot0-1\cdot1)=(1,-1,-1)$.`,
            r`Equação: $x-y-z=0$. Conferindo: $(1,1,0)$ dá $0$ ✓ e $(1,0,1)$ dá $0$ ✓.`,
          ],
          answer: r`$x-y-z=0$`,
        },
        {
          type: "text",
          text: r`No sentido contrário, isole uma variável. Em $x-2y+z=0$: $x=2y-z$, e com $y=s$, $z=t$ fica $(x,y,z)=(2s-t,\ s,\ t)=s(2,1,0)+t(-1,0,1)$. Os vetores que multiplicam os parâmetros são geradores do plano.`,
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
          text: r`Um sistema linear é um conjunto de equações do primeiro grau. Ele vira uma equação matricial $Ax=b$: $A$ guarda os coeficientes (cada linha é uma equação), $x$ as incógnitas e $b$ os termos independentes.`,
        },
        {
          type: "formula",
          title: "Exemplo",
          text: r`$$\begin{cases}2x-y+z=1\\x+3z=4\end{cases}\iff ${m([2, -1, 1], [1, 0, 3])}${col("x", "y", "z")}=${col(1, 4)}$$ A **matriz aumentada** é $[A\,|\,b]=${m([2, -1, 1, "|", 1], [1, 0, 3, "|", 4])}$.`,
        },
      ],
    },
    {
      id: "escalonamento",
      title: "Escalonamento",
      blocks: [
        {
          type: "text",
          text: r`Escalonar é transformar a matriz aumentada numa forma "em escada", em que cada linha começa (tem seu primeiro número não nulo, o **pivô**) mais à direita que a de cima. Três operações não mudam as soluções:`,
        },
        {
          type: "list",
          items: [
            r`Trocar duas linhas de lugar.`,
            r`Multiplicar uma linha por um número diferente de zero.`,
            r`Somar a uma linha um múltiplo de outra (a mais usada: zera o que está abaixo do pivô).`,
          ],
        },
        {
          type: "example",
          statement: r`Resolva $\begin{cases}x+2y+z=4\\2x+y-z=2\\x-y+2z=2\end{cases}$.`,
          steps: [
            r`$L_2\leftarrow L_2-2L_1$ e $L_3\leftarrow L_3-L_1$: $${m([1, 2, 1, "|", 4], [0, -3, -3, "|", -6], [0, -3, 1, "|", -2])}$.`,
            r`$L_3\leftarrow L_3-L_2$: $${m([1, 2, 1, "|", 4], [0, -3, -3, "|", -6], [0, 0, 4, "|", 4])}$.`,
            r`De baixo para cima: $4z=4\Rightarrow z=1$; $-3y-3=-6\Rightarrow y=1$; $x+2+1=4\Rightarrow x=1$.`,
          ],
          answer: r`$(x,y,z)=(1,1,1)$`,
        },
      ],
    },
    {
      id: "classificacao",
      title: "Classificação",
      blocks: [
        {
          type: "text",
          text: r`Depois de escalonar, o sistema cai em um de três casos. O **posto** de uma matriz é o número de pivôs (linhas não nulas) depois de escalonada.`,
        },
        {
          type: "list",
          items: [
            r`**Impossível (SI):** aparece uma linha $[0\ \cdots\ 0\,|\,c]$ com $c\ne0$, ou seja, "$0=c$". Equivale a $\operatorname{posto}(A)<\operatorname{posto}([A|b])$.`,
            r`**Possível e determinado (SPD):** posto $=$ número de incógnitas. Solução única.`,
            r`**Possível e indeterminado (SPI):** posto $<$ número de incógnitas. Infinitas soluções; sobram $n-\text{posto}$ variáveis livres.`,
          ],
        },
        {
          type: "warning",
          text: r`Um sistema linear nunca tem exatamente $2$ (ou $3$, ou $10$) soluções: ou nenhuma, ou uma, ou infinitas. Se você achou duas, achou infinitas: todo o segmento entre elas também é solução.`,
        },
        {
          type: "example",
          statement: r`Classifique, conforme $k$: $\begin{cases}x+y+z=1\\x+2y+3z=2\\x+3y+kz=3\end{cases}$.`,
          steps: [
            r`$L_2-L_1$ e $L_3-L_1$: linhas $(0,1,2\,|\,1)$ e $(0,2,k-1\,|\,2)$.`,
            r`$L_3-2L_2$: $(0,0,k-5\,|\,0)$.`,
            r`Se $k\ne5$: três pivôs, SPD (com $z=0$, $y=1$, $x=0$). Se $k=5$: a última linha some, dois pivôs para três incógnitas, SPI.`,
          ],
          answer: r`$k\ne5$: SPD; $k=5$: SPI. Nunca é SI.`,
        },
      ],
    },
    {
      id: "estrutura",
      title: "Homogêneo e solução geral",
      blocks: [
        {
          type: "text",
          text: r`Um sistema **homogêneo** $Ax=0$ sempre tem a solução $x=0$ (a "trivial"); a pergunta é se tem outras. Ele tem soluções não triviais exatamente quando o posto é menor que o número de incógnitas — em particular, sempre que há mais incógnitas do que equações.`,
        },
        {
          type: "formula",
          title: "Solução geral",
          text: r`Se $x_p$ é **uma** solução de $Ax=b$, todas as soluções são $x=x_p+x_h$, em que $x_h$ percorre as soluções de $Ax=0$. Geometricamente: o conjunto de soluções é o "conjunto do homogêneo" transladado até $x_p$.`,
        },
        {
          type: "example",
          statement: r`Resolva $\begin{cases}x+y-z=2\\x-y+z=0\end{cases}$.`,
          steps: [
            r`Somando: $2x=2\Rightarrow x=1$. Então $y-z=1$, ou seja, $y=1+z$.`,
            r`Com $z=t$: $(1,\ 1+t,\ t)=(1,1,0)+t(0,1,1)$.`,
            r`$(1,1,0)$ é uma solução particular; $t(0,1,1)$ são as soluções do homogêneo.`,
          ],
          answer: r`$(1,1,0)+t(0,1,1)$, $t\in\mathbb R$`,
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
          text: r`O **núcleo** (ou espaço nulo) de uma matriz $A$, $m\times n$, é o conjunto dos vetores que $A$ manda no zero: $N(A)=\{x\in\mathbb R^n:\ Ax=0\}$. Ou seja, é o conjunto de soluções do sistema homogêneo.`,
        },
        {
          type: "list",
          items: [
            r`Escalone $A$ (não precisa da coluna de zeros: ela não muda).`,
            r`Identifique as variáveis livres (colunas sem pivô).`,
            r`Escreva as outras em função delas e separe por parâmetro: os vetores que aparecem formam uma base do núcleo.`,
          ],
        },
        {
          type: "example",
          statement: r`Encontre $N(A)$ para $A=${m([1, 1, 1], [2, 2, 2])}$.`,
          steps: [
            r`$L_2-2L_1$ zera a segunda linha. Sobra $x+y+z=0$.`,
            r`Livres: $y=s$, $z=t$; $x=-s-t$.`,
            r`$(-s-t,\ s,\ t)=s(-1,1,0)+t(-1,0,1)$.`,
          ],
          answer: r`$N(A)=\operatorname{span}\{(-1,1,0),(-1,0,1)\}$, de dimensão $2$`,
        },
      ],
    },
    {
      id: "imagem",
      title: "Imagem (espaço coluna)",
      blocks: [
        {
          type: "text",
          text: r`A **imagem** de $A$ é o conjunto de todos os resultados $Ax$. Como $Ax$ é uma combinação das colunas de $A$, a imagem é o **espaço gerado pelas colunas**: $C(A)=\operatorname{span}\{\text{colunas de }A\}\subseteq\mathbb R^m$.`,
        },
        {
          type: "formula",
          title: "Como achar uma base",
          text: r`Escalone $A$ e veja em quais colunas ficaram os pivôs. As colunas **originais** de $A$ nessas posições formam uma base de $C(A)$. O número delas é o posto.`,
        },
        {
          type: "warning",
          text: r`Use as colunas da matriz **original**, não as da escalonada. O escalonamento preserva as relações entre as colunas, mas muda as colunas em si.`,
        },
        {
          type: "example",
          statement: r`Base e equação de $C(A)$ para $A=${m([1, 2, 1], [0, 1, 1], [1, 3, 2])}$.`,
          steps: [
            r`$L_3-L_1=(0,1,1)$, e $L_3-L_2$ zera. Pivôs nas colunas 1 e 2: base $\{(1,0,1),(2,1,3)\}$.`,
            r`Repare que a linha 3 é a soma das linhas 1 e 2. Então todo $b=Ax$ satisfaz $b_3=b_1+b_2$.`,
          ],
          answer: r`$C(A)=\operatorname{span}\{(1,0,1),(2,1,3)\}$, o plano $b_3=b_1+b_2$`,
        },
      ],
    },
    {
      id: "posto",
      title: "Teorema do posto",
      blocks: [
        {
          type: "formula",
          title: "Teorema do núcleo e da imagem",
          text: r`$$\dim N(A)+\dim C(A)=n\quad(\text{número de colunas})$$ Cada coluna ou tem pivô (conta na imagem) ou é livre (conta no núcleo).`,
        },
        {
          type: "text",
          text: r`Consequências rápidas: se $A$ é $3\times5$ com posto $3$, o núcleo tem dimensão $2$. Se $A$ é $n\times n$ e $Ax=0$ só tem a solução trivial, o posto é $n$, a imagem é $\mathbb R^n$ inteiro e $A$ é inversível.`,
        },
      ],
    },
    {
      id: "sistemas",
      title: "Ligação com sistemas",
      blocks: [
        {
          type: "list",
          items: [
            r`$Ax=b$ tem solução $\iff b\in C(A)$.`,
            r`Se tem solução, ela é única $\iff N(A)=\{0\}$.`,
            r`O conjunto de soluções é $x_p+N(A)$: uma solução particular mais o núcleo.`,
          ],
        },
        {
          type: "text",
          text: r`Para descobrir **para quais** $b$ o sistema tem solução, escalone $[A\,|\,b]$ com $b=(b_1,\dots,b_m)$ genérico: as linhas que zeram do lado de $A$ dão as condições sobre $b$ (são as equações da imagem).`,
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
