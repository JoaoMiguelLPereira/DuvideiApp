import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const autovalores: Lesson = {
  slug: "autovalores-e-autovetores",
  title: "Autovalores e Autovetores",
  summary: "Vetores que a matriz só estica: polinômio característico e autoespaços.",
  goals: [
    "Testar se um vetor é autovetor",
    "Calcular autovalores pelo polinômio característico",
    "Achar os autoespaços resolvendo (A − λI)v = 0",
    "Usar traço e determinante para conferir",
  ],
  sections: [
    {
      id: "ideia",
      title: "A ideia",
      blocks: [
        {
          type: "formula",
          title: "Definição",
          text: r`Um vetor $v\ne0$ é **autovetor** de $A$ com **autovalor** $\lambda$ se $$Av=\lambda v.$$ Ou seja, $A$ não muda a direção de $v$: só estica, encolhe ou inverte.`,
        },
        {
          type: "text",
          text: r`Exemplo: para $A=${m([2, 1], [1, 2])}$, $A(1,1)=(3,3)=3(1,1)$. Então $(1,1)$ é autovetor com autovalor $3$. Já $(1,0)$ vai para $(2,1)$, que não é múltiplo de $(1,0)$: não é autovetor.`,
        },
        {
          type: "warning",
          text: r`O vetor zero **nunca** é autovetor (senão todo número seria autovalor). Mas o autovalor pode ser zero: $\lambda=0$ quer dizer $Av=0$ com $v\ne0$.`,
        },
      ],
    },
    {
      id: "calculo",
      title: "Polinômio característico",
      blocks: [
        {
          type: "text",
          text: r`$Av=\lambda v\iff(A-\lambda I)v=0$. Para existir $v\ne0$, a matriz $A-\lambda I$ não pode ser inversível, ou seja, $\det(A-\lambda I)=0$.`,
        },
        {
          type: "formula",
          title: "Receita",
          text: r`**1.** Resolva $\det(A-\lambda I)=0$ (o **polinômio característico**): as raízes são os autovalores. **2.** Para cada $\lambda$, resolva $(A-\lambda I)v=0$: as soluções não nulas são os autovetores, e junto com o zero formam o **autoespaço** $E_\lambda$.`,
        },
        {
          type: "example",
          statement: r`Autovalores e autovetores de $A=${m([4, 1], [2, 3])}$.`,
          steps: [
            r`$\det${m(["4-\\lambda", 1], [2, "3-\\lambda"])}=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=0$: $\lambda=5$ e $\lambda=2$.`,
            r`$\lambda=5$: $A-5I=${m([-1, 1], [2, -2])}$, então $-x+y=0$: $v=(1,1)$.`,
            r`$\lambda=2$: $A-2I=${m([2, 1], [2, 1])}$, então $2x+y=0$: $v=(1,-2)$.`,
          ],
          answer: r`$\lambda=5$ com $(1,1)$; $\lambda=2$ com $(1,-2)$`,
        },
        {
          type: "formula",
          title: "Atalho 2×2",
          text: r`$\det(A-\lambda I)=\lambda^2-(\operatorname{tr}A)\lambda+\det A$.`,
        },
      ],
    },
    {
      id: "propriedades",
      title: "Propriedades úteis",
      blocks: [
        {
          type: "list",
          items: [
            r`**Triangular:** os autovalores são os números da diagonal.`,
            r`**Soma** dos autovalores $=$ traço; **produto** $=$ determinante (contando repetições). Ótimo para conferir.`,
            r`$0$ é autovalor $\iff A$ não é inversível.`,
            r`Se $Av=\lambda v$: $A^kv=\lambda^kv$ e, se $A$ é inversível, $A^{-1}v=\frac1\lambda v$.`,
            r`$A$ e $A^T$ têm os mesmos autovalores (o mesmo polinômio característico).`,
          ],
        },
        {
          type: "text",
          text: r`Nem toda matriz real tem autovalor real: a rotação de $90^\circ$, $${m([0, -1], [1, 0])}$, tem $\lambda^2+1=0$. Faz sentido: ela gira todos os vetores, nenhum fica na mesma direção.`,
        },
        {
          type: "text",
          text: r`A **multiplicidade algébrica** de $\lambda$ é quantas vezes ele é raiz do polinômio; a **geométrica** é $\dim E_\lambda$. A geométrica é sempre $\ge1$ e $\le$ a algébrica. Essa diferença decide a diagonalização (próxima aula).`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$(1,1)$ é autovetor de $${m([2, 1], [1, 2])}$?`, r`Calcule $Av$.`, [r`$A(1,1)=(3,3)=3(1,1)$.`], r`Sim, com $\lambda=3$`),
      ex(r`Autovalores de $${m([3, 0], [0, 5])}$.`, r`Diagonal.`, [r`São os números da diagonal.`], r`$3$ e $5$`),
      ex(r`Autovalores de $${m([1, 2], [0, 4])}$.`, r`Triangular.`, [r`Diagonal $1$ e $4$.`], r`$1$ e $4$`),
      ex(r`Polinômio característico de $${m([2, 1], [1, 2])}$.`, r`$\lambda^2-\operatorname{tr}\lambda+\det$.`, [r`$\operatorname{tr}=4$, $\det=3$.`], r`$\lambda^2-4\lambda+3$`),
      ex(r`$(1,0)$ é autovetor de $${m([1, 2], [0, 4])}$?`, r`$Av$.`, [r`$A(1,0)=(1,0)$.`], r`Sim, com $\lambda=1$`),
    ],
    [
      ex(r`Autovalores e autovetores de $${m([2, 1], [1, 2])}$.`, r`Raízes de $\lambda^2-4\lambda+3$.`, [r`$\lambda=1$: $A-I=${m([1, 1], [1, 1])}$, $v=(1,-1)$.`, r`$\lambda=3$: $A-3I=${m([-1, 1], [1, -1])}$, $v=(1,1)$.`], r`$1$ com $(1,-1)$; $3$ com $(1,1)$`),
      ex(r`Autovalores e autovetores de $${m([4, 1], [2, 3])}$.`, r`$\lambda^2-7\lambda+10$.`, [r`$\lambda=5$: $(1,1)$. $\lambda=2$: $2x+y=0$, $(1,-2)$.`], r`$5$ com $(1,1)$; $2$ com $(1,-2)$`),
      ex(r`Autovalores reais de $${m([0, 1], [-1, 0])}$.`, r`$\lambda^2+1$.`, [r`$\lambda^2+1=0$ não tem raiz real.`], r`Não tem (é uma rotação)`),
      ex(r`Uma $2\times2$ tem traço $5$ e determinante $6$. Quais os autovalores?`, r`$\lambda^2-5\lambda+6$.`, [r`Raízes $2$ e $3$.`], r`$2$ e $3$`),
      ex(r`Autovalores de $${m([2, 0, 0], [1, 3, 0], [4, 5, 1])}$.`, r`Triangular inferior.`, [r`Diagonal.`], r`$2$, $3$ e $1$`),
    ],
    [
      ex(r`Autovalores e autoespaços de $${m([1, 1, 0], [1, 1, 0], [0, 0, 2])}$.`, r`O bloco $${m([1, 1], [1, 1])}$ tem autovalores $0$ e $2$; o $2$ de baixo é outro.`, [r`Autovalores: $0$ e $2$ (duplo).`, r`$\lambda=0$: $x+y=0$, $z=0$: $(1,-1,0)$.`, r`$\lambda=2$: $A-2I$ dá $x=y$, $z$ livre: $(1,1,0)$ e $(0,0,1)$.`], r`$E_0=\operatorname{span}\{(1,-1,0)\}$; $E_2=\operatorname{span}\{(1,1,0),(0,0,1)\}$`),
      ex(r`Se $\lambda$ é autovalor de $A$ (inversível), mostre que $\lambda^2$ é autovalor de $A^2$ e $\frac1\lambda$ de $A^{-1}$.`, r`Aplique $A$ ou $A^{-1}$ em $Av=\lambda v$.`, [r`$A^2v=A(\lambda v)=\lambda^2v$.`, r`$v=A^{-1}\lambda v\Rightarrow A^{-1}v=\frac1\lambda v$ ($\lambda\ne0$ porque $A$ é inversível).`], r`Ambos valem, com o mesmo autovetor`),
      ex(r`$A$ é $3\times3$ com autovalores $1$, $2$ e $3$. Calcule $\det A$, $\operatorname{tr}A$ e $\det(A-I)$.`, r`Produto, soma e "$1$ é autovalor".`, [r`$\det=6$, $\operatorname{tr}=6$; $\det(A-I)=0$ porque $1$ é autovalor.`], r`$6$, $6$ e $0$`),
      ex(r`Autovalores e autoespaço de $${m([2, 1], [0, 2])}$.`, r`Triangular; resolva $(A-2I)v=0$.`, [r`$\lambda=2$ (duplo). $A-2I=${m([0, 1], [0, 0])}$: $y=0$.`], r`$\lambda=2$, $E_2=\operatorname{span}\{(1,0)\}$ (dimensão $1$)`),
      ex(r`Para quais $k$ a matriz $${m([1, "k"], [1, 1])}$ tem dois autovalores reais distintos?`, r`$(1-\lambda)^2=k$.`, [r`$\lambda=1\pm\sqrt k$: reais e distintos quando $k>0$.`], r`$k>0$`),
    ],
    [
      ex(r`Mostre que $0$ é autovalor de $A\iff A$ não é inversível.`, r`$\det(A-0I)=\det A$.`, [r`$0$ é raiz do polinômio $\iff\det A=0$.`], r`As duas coisas são equivalentes`),
      ex(r`Se $A^2=A$, quais podem ser os autovalores?`, r`Aplique $A$ duas vezes num autovetor.`, [r`$\lambda v=Av=A^2v=\lambda^2v\Rightarrow\lambda^2=\lambda$.`], r`$0$ ou $1$`),
      ex(r`Autovalores de $${m([1, 2, 0], [2, 1, 0], [0, 0, 3])}$.`, r`Bloco $2\times2$ mais o $3$.`, [r`O bloco tem $\operatorname{tr}=2$, $\det=-3$: $\lambda^2-2\lambda-3=0$, $\lambda=3$ ou $-1$.`], r`$-1$, $3$ e $3$`),
      ex(r`Encontre $A$ ($2\times2$) com autovalores $1$ e $2$ e autovetores $(1,0)$ e $(1,1)$.`, r`$A=PDP^{-1}$.`, [r`$P=${m([1, 1], [0, 1])}$, $D=\operatorname{diag}(1,2)$, $P^{-1}=${m([1, -1], [0, 1])}$.`, r`$PDP^{-1}=${m([1, 2], [0, 2])}${m([1, -1], [0, 1])}$.`], r`$${m([1, 1], [0, 2])}$`),
      ex(r`Mostre que $A$ e $A^T$ têm os mesmos autovalores.`, r`$\det M=\det M^T$.`, [r`$\det(A^T-\lambda I)=\det\big((A-\lambda I)^T\big)=\det(A-\lambda I)$.`], r`Mesmo polinômio característico`),
    ],
  ],
  moreTopics: [],
};

export const diagonalizacao: Lesson = {
  slug: "diagonalizacao",
  title: "Diagonalização",
  summary: "Quando A = PDP⁻¹, como montar P e D e o caso das simétricas.",
  goals: [
    "Saber quando uma matriz é diagonalizável",
    "Montar P (autovetores) e D (autovalores)",
    "Usar as multiplicidades para decidir",
    "Diagonalizar matrizes simétricas com P ortogonal",
  ],
  sections: [
    {
      id: "ideia",
      title: "O que é diagonalizar",
      blocks: [
        {
          type: "formula",
          title: "Definição",
          text: r`$A$ ($n\times n$) é **diagonalizável** se existem $P$ inversível e $D$ diagonal com $$A=PDP^{-1}\quad(\text{ou }P^{-1}AP=D).$$ As colunas de $P$ são autovetores LI, e a diagonal de $D$ traz os autovalores **na mesma ordem**.`,
        },
        {
          type: "text",
          text: r`Em outras palavras: existe uma base de $\mathbb R^n$ formada por autovetores. Nessa base, $A$ age só esticando cada direção, e a matriz fica diagonal. Isso torna simples calcular potências, exponenciais e entender o comportamento de $A$.`,
        },
      ],
    },
    {
      id: "criterio",
      title: "Quando dá",
      blocks: [
        {
          type: "list",
          items: [
            r`$A$ é diagonalizável $\iff$ tem $n$ autovetores LI.`,
            r`Se tem $n$ autovalores **distintos**, é diagonalizável (autovetores de autovalores diferentes são LI).`,
            r`Com autovalores repetidos: é diagonalizável $\iff$ para cada $\lambda$, a multiplicidade **geométrica** ($\dim E_\lambda$) é igual à **algébrica**.`,
            r`Toda matriz **simétrica** real é diagonalizável, e com autovetores ortogonais.`,
          ],
        },
        {
          type: "example",
          statement: r`$${m([2, 1, 0], [0, 2, 0], [0, 0, 3])}$ é diagonalizável?`,
          steps: [
            r`Autovalores: $2$ (algébrica $2$) e $3$.`,
            r`$A-2I=${m([0, 1, 0], [0, 0, 0], [0, 0, 1])}$ tem posto $2$, então $\dim E_2=3-2=1<2$.`,
          ],
          answer: r`Não`,
        },
        {
          type: "warning",
          text: r`Autovalor repetido **não** quer dizer automaticamente "não diagonalizável". A identidade tem $\lambda=1$ repetido e já é diagonal. Sempre calcule a dimensão do autoespaço.`,
        },
      ],
    },
    {
      id: "como",
      title: "Como montar P e D",
      blocks: [
        {
          type: "example",
          statement: r`Diagonalize $A=${m([1, 2], [0, 3])}$.`,
          steps: [
            r`Autovalores (triangular): $1$ e $3$.`,
            r`$\lambda=1$: $A-I=${m([0, 2], [0, 2])}$, $y=0$: $(1,0)$.`,
            r`$\lambda=3$: $A-3I=${m([-2, 2], [0, 0])}$, $x=y$: $(1,1)$.`,
          ],
          answer: r`$P=${m([1, 1], [0, 1])}$, $D=${m([1, 0], [0, 3])}$`,
        },
        {
          type: "formula",
          title: "Simétricas: diagonalização ortogonal",
          text: r`Se $A=A^T$, dá para escolher autovetores **ortonormais**. Então $P=Q$ é ortogonal ($Q^{-1}=Q^T$) e $A=QDQ^T$. Para isso, normalize os autovetores (e, se um autoespaço tiver dimensão maior que $1$, use Gram–Schmidt dentro dele).`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\operatorname{diag}(1,2)$ é diagonalizável?`, r`Já é diagonal.`, [r`$P=I$.`], r`Sim`),
      ex(r`$${m([2, 1], [0, 3])}$ é diagonalizável?`, r`Autovalores distintos?`, [r`$2\ne3$.`], r`Sim`),
      ex(r`$${m([1, 1], [0, 1])}$ é diagonalizável?`, r`$\dim E_1$.`, [r`$A-I=${m([0, 1], [0, 0])}$: $E_1=\operatorname{span}\{(1,0)\}$, dimensão $1<2$.`], r`Não`),
      ex(r`$${m([1, 2], [2, 1])}$ é diagonalizável?`, r`É simétrica.`, [r`Toda simétrica real é diagonalizável.`], r`Sim`),
      ex(r`Se $A=PDP^{-1}$, mostre que $\det A=\det D$.`, r`$\det P\det P^{-1}=1$.`, [r`$\det A=\det P\det D\det P^{-1}=\det D$.`], r`$\det A=\det D$ (produto dos autovalores)`),
    ],
    [
      ex(r`Diagonalize $${m([2, 1], [1, 2])}$.`, r`Autovalores $3$ e $1$.`, [r`$\lambda=3$: $(1,1)$; $\lambda=1$: $(1,-1)$.`], r`$P=${m([1, 1], [1, -1])}$, $D=${m([3, 0], [0, 1])}$`),
      ex(r`Diagonalize $${m([4, 1], [2, 3])}$.`, r`Autovalores $5$ e $2$.`, [r`$(1,1)$ e $(1,-2)$.`], r`$P=${m([1, 1], [1, -2])}$, $D=${m([5, 0], [0, 2])}$`),
      ex(r`Diagonalize $${m([1, 2], [0, 3])}$.`, r`Triangular: $1$ e $3$.`, [r`$\lambda=1$: $(1,0)$; $\lambda=3$: $(1,1)$.`], r`$P=${m([1, 1], [0, 1])}$, $D=${m([1, 0], [0, 3])}$`),
      ex(r`$${m([3, 0, 0], [0, 3, 0], [0, 0, 2])}$ é diagonalizável?`, r`Já é diagonal.`, [r`Sim, com $P=I$.`], r`Sim`),
      ex(r`$${m([2, 1, 0], [0, 2, 0], [0, 0, 3])}$ é diagonalizável?`, r`$\dim E_2$.`, [r`$A-2I$ tem posto $2$: $\dim E_2=1$, mas a multiplicidade algébrica é $2$.`], r`Não`),
    ],
    [
      ex(r`Para quais $k$ a matriz $${m([1, "k"], [0, 1])}$ é diagonalizável?`, r`$\dim E_1$ precisa ser $2$.`, [r`$A-I=${m([0, "k"], [0, 0])}$: posto $0$ só se $k=0$.`], r`Só $k=0$`),
      ex(r`Para quais $a$ a matriz $${m([2, "a"], [0, 3])}$ é diagonalizável?`, r`Autovalores distintos.`, [r`$2\ne3$ sempre.`], r`Para todo $a$`),
      ex(r`Diagonalize $${m([1, 1, 0], [1, 1, 0], [0, 0, 2])}$.`, r`Autovalores $0$, $2$, $2$; $\dim E_2=2$.`, [r`$E_0$: $(1,-1,0)$; $E_2$: $(1,1,0)$ e $(0,0,1)$.`], r`$P=${m([1, 1, 0], [-1, 1, 0], [0, 0, 1])}$, $D=\operatorname{diag}(0,2,2)$`),
      ex(r`Diagonalize ortogonalmente $${m([1, 2], [2, 1])}$.`, r`Autovalores $3$ e $-1$; normalize os autovetores.`, [r`$\lambda=3$: $(1,1)$; $\lambda=-1$: $(1,-1)$. São ortogonais.`, r`Divida por $\sqrt2$.`], r`$Q=\frac{1}{\sqrt2}${m([1, 1], [1, -1])}$, $D=\operatorname{diag}(3,-1)$`),
      ex(r`Confira a diagonalização de $${m([4, 1], [2, 3])}$ pelo traço e pelo determinante.`, r`$\operatorname{tr}D$ e $\det D$.`, [r`$5+2=7=4+3$ ✓; $5\cdot2=10=12-2$ ✓.`], r`Confere`),
    ],
    [
      ex(r`Para quais $a,b$ a matriz $${m([1, "a", "b"], [0, 1, 0], [0, 0, 2])}$ é diagonalizável?`, r`Precisa de $\dim E_1=2$, ou seja, $\operatorname{posto}(A-I)=1$.`, [r`$A-I=${m([0, "a", "b"], [0, 0, 0], [0, 0, 1])}$.`, r`Se $a\ne0$, as linhas $(0,a,b)$ e $(0,0,1)$ são LI: posto $2$. Se $a=0$: $(0,0,b)$ e $(0,0,1)$ são paralelas: posto $1$.`], r`Quando $a=0$ ($b$ qualquer)`),
      ex(r`Se $A$ é diagonalizável e inversível, mostre que $A^{-1}$ é diagonalizável.`, r`Inverta $PDP^{-1}$.`, [r`$A^{-1}=PD^{-1}P^{-1}$, e $D^{-1}$ é diagonal (os autovalores são não nulos).`], r`$A^{-1}=PD^{-1}P^{-1}$`),
      ex(r`$A$ é $3\times3$ com autovalores $1$, $2$, $2$ e $\dim E_2=1$. É diagonalizável?`, r`Conte os autovetores LI.`, [r`$\dim E_1+\dim E_2=1+1=2<3$.`], r`Não`),
      ex(r`Mostre que, numa matriz simétrica, autovetores de autovalores diferentes são ortogonais.`, r`Calcule $\lambda_1(v_1\cdot v_2)$ de dois jeitos.`, [r`$\lambda_1v_1\cdot v_2=(Av_1)\cdot v_2=v_1\cdot(A^Tv_2)=v_1\cdot(Av_2)=\lambda_2v_1\cdot v_2$.`, r`$(\lambda_1-\lambda_2)\,v_1\cdot v_2=0$ e $\lambda_1\ne\lambda_2$.`], r`$v_1\cdot v_2=0$`),
      ex(r`Se $A=PDP^{-1}$, mostre que $A+I=P(D+I)P^{-1}$.`, r`Escreva $I=PIP^{-1}$.`, [r`$PDP^{-1}+PIP^{-1}=P(D+I)P^{-1}$.`], r`Os autovalores de $A+I$ são os de $A$ mais $1$`),
    ],
  ],
  moreTopics: [],
};

export const diagonalizacaoAplicacoes: Lesson = {
  slug: "diagonalizacao-aplicacoes",
  title: "Diagonalização: Aplicações",
  summary: "Potências de matrizes, recorrências, cadeias de Markov, cônicas e sistemas de EDO.",
  goals: [
    "Calcular Aⁿ por diagonalização",
    "Resolver recorrências lineares",
    "Achar o estado de equilíbrio de uma cadeia de Markov",
    "Classificar cônicas pela matriz da forma quadrática",
  ],
  sections: [
    {
      id: "potencias",
      title: "Potências e recorrências",
      blocks: [
        {
          type: "formula",
          title: "Potência",
          text: r`Se $A=PDP^{-1}$, então $$A^n=PD^nP^{-1},$$ e $D^n$ é só elevar cada número da diagonal a $n$. Os $P^{-1}P$ do meio se cancelam.`,
        },
        {
          type: "example",
          statement: r`Calcule $A^n$ para $A=${m([2, 1], [1, 2])}$.`,
          steps: [
            r`$P=${m([1, 1], [1, -1])}$, $D=\operatorname{diag}(3,1)$, $P^{-1}=\frac12${m([1, 1], [1, -1])}$.`,
            r`$PD^n=${m(["3^n", 1], ["3^n", -1])}$; vezes $P^{-1}$: $\frac12${m(["3^n+1", "3^n-1"], ["3^n-1", "3^n+1"])}$.`,
          ],
          answer: r`$A^n=\frac12${m(["3^n+1", "3^n-1"], ["3^n-1", "3^n+1"])}$`,
        },
        {
          type: "text",
          text: r`Uma recorrência como $x_{n+1}=2x_n+y_n$, $y_{n+1}=x_n+2y_n$ é $v_{n+1}=Av_n$, então $v_n=A^nv_0$. O maior autovalor (em módulo) domina o crescimento: aqui, tudo cresce como $3^n$, na direção do autovetor $(1,1)$.`,
        },
      ],
    },
    {
      id: "markov",
      title: "Cadeias de Markov",
      blocks: [
        {
          type: "text",
          text: r`Uma **matriz de transição** tem entradas $\ge0$ e cada coluna somando $1$: a entrada $(i,j)$ é a probabilidade de passar do estado $j$ para o $i$. Ela sempre tem o autovalor $1$, e o **estado de equilíbrio** é o autovetor de $\lambda=1$ com coordenadas somando $1$.`,
        },
        {
          type: "example",
          statement: r`Equilíbrio de $${m([0.9, 0.2], [0.1, 0.8])}$.`,
          steps: [
            r`$A-I=${m([-0.1, 0.2], [0.1, -0.2])}$: $-0.1x+0.2y=0$, então $x=2y$.`,
            r`Com $x+y=1$: $y=\frac13$, $x=\frac23$.`,
          ],
          answer: r`$\left(\frac23,\ \frac13\right)$`,
        },
      ],
    },
    {
      id: "conicas",
      title: "Formas quadráticas e cônicas",
      blocks: [
        {
          type: "formula",
          title: "Matriz de uma forma quadrática",
          text: r`$ax^2+bxy+cy^2=${m(["x", "y"])}${m(["a", "\\frac b2"], ["\\frac b2", "c"])}${m(["x"], ["y"])}.$ A matriz é **simétrica**: o coeficiente de $xy$ é dividido ao meio entre as duas posições.`,
        },
        {
          type: "text",
          text: r`Diagonalizando ortogonalmente essa matriz, uma rotação de eixos elimina o termo $xy$: a equação vira $\lambda_1x'^2+\lambda_2y'^2=k$. Daí: autovalores de mesmo sinal $\Rightarrow$ **elipse**; sinais opostos $\Rightarrow$ **hipérbole**; um autovalor zero $\Rightarrow$ caso parabólico ou degenerado.`,
        },
        {
          type: "example",
          statement: r`Classifique $5x^2-4xy+8y^2=36$.`,
          steps: [
            r`Matriz $${m([5, -2], [-2, 8])}$: $\lambda^2-13\lambda+36=0$, $\lambda=4$ e $9$.`,
            r`$4x'^2+9y'^2=36$, ou seja, $\frac{x'^2}{9}+\frac{y'^2}{4}=1$.`,
          ],
          answer: r`Elipse de semieixos $3$ e $2$ (nos eixos girados)`,
        },
      ],
    },
    {
      id: "edo",
      title: "Sistemas de equações diferenciais",
      blocks: [
        {
          type: "text",
          text: r`O sistema $x'=Ax$ (com $x(t)$ um vetor) tem, para cada autovalor $\lambda$ com autovetor $v$, a solução $e^{\lambda t}v$. Se $A$ é diagonalizável, a solução geral é a soma: $$x(t)=c_1e^{\lambda_1t}v_1+\dots+c_ne^{\lambda_nt}v_n.$$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calcule $D^5$ para $D=\operatorname{diag}(2,3)$.`, r`Eleve cada entrada.`, [r`$2^5=32$, $3^5=243$.`], r`$\operatorname{diag}(32,\ 243)$`),
      ex(r`Se $A=PDP^{-1}$, quanto vale $A^3$?`, r`Os $P^{-1}P$ do meio somem.`, [r`$PDP^{-1}PDP^{-1}PDP^{-1}=PD^3P^{-1}$.`], r`$PD^3P^{-1}$`),
      ex(r`Estado de equilíbrio de $${m([0.9, 0.2], [0.1, 0.8])}$.`, r`Autovetor de $\lambda=1$ com soma $1$.`, [r`$x=2y$ e $x+y=1$.`], r`$\left(\frac23,\frac13\right)$`),
      ex(r`Classifique a forma $x^2+y^2$.`, r`Matriz $I$.`, [r`Autovalores $1$ e $1$, positivos.`], r`Positiva definida ($x^2+y^2=1$ é um círculo)`),
      ex(r`Matriz da forma $3x^2+4xy+5y^2$.`, r`Divida o $4$ ao meio.`, [r`$\frac42=2$ fora da diagonal.`], r`$${m([3, 2], [2, 5])}$`),
    ],
    [
      ex(r`Calcule $A^n$ para $A=${m([2, 1], [1, 2])}$.`, r`$P=${m([1, 1], [1, -1])}$, $D=\operatorname{diag}(3,1)$.`, [r`$PD^nP^{-1}$.`], r`$\frac12${m(["3^n+1", "3^n-1"], ["3^n-1", "3^n+1"])}$`),
      ex(r`Calcule $A^{10}$ para $A=${m([1, 0], [0, -1])}$.`, r`Diagonal.`, [r`$1^{10}=1$, $(-1)^{10}=1$.`], r`$I$`),
      ex(r`Classifique $2xy=1$.`, r`Matriz $${m([0, 1], [1, 0])}$.`, [r`Autovalores $1$ e $-1$: $x'^2-y'^2=1$.`], r`Hipérbole`),
      ex(r`Classifique $x^2+4xy+y^2=1$.`, r`Matriz $${m([1, 2], [2, 1])}$.`, [r`Autovalores $3$ e $-1$: $3x'^2-y'^2=1$.`], r`Hipérbole`),
      ex(r`$x_{n+1}=2x_n+y_n$, $y_{n+1}=x_n+2y_n$, com $(x_0,y_0)=(1,0)$. Ache $(x_n,y_n)$.`, r`$A^n(1,0)$ é a primeira coluna de $A^n$.`, [r`Primeira coluna de $\frac12${m(["3^n+1", "3^n-1"], ["3^n-1", "3^n+1"])}$.`], r`$\left(\frac{3^n+1}{2},\ \frac{3^n-1}{2}\right)$`),
    ],
    [
      ex(r`A sequência de Fibonacci satisfaz $${m(["F_{n+1}"], ["F_n"])}=${m([1, 1], [1, 0])}${m(["F_n"], ["F_{n-1}"])}$. Quais os autovalores dessa matriz?`, r`$\lambda^2-\lambda-1=0$.`, [r`$\lambda=\frac{1\pm\sqrt5}{2}$.`], r`$\frac{1+\sqrt5}{2}$ (a razão áurea) e $\frac{1-\sqrt5}{2}$`),
      ex(r`Equilíbrio de $${m([0.8, 0.3], [0.2, 0.7])}$.`, r`$(A-I)v=0$ e soma $1$.`, [r`$-0.2x+0.3y=0\Rightarrow x=1.5y$.`, r`$2.5y=1$: $y=0.4$, $x=0.6$.`], r`$(0.6,\ 0.4)$`),
      ex(r`Classifique $5x^2-4xy+8y^2=36$.`, r`Autovalores de $${m([5, -2], [-2, 8])}$.`, [r`$\lambda=4,9$: $\frac{x'^2}{9}+\frac{y'^2}{4}=1$.`], r`Elipse`),
      ex(r`Calcule $A^{100}$ para $A=${m([1, 1], [0, 2])}$.`, r`$P=${m([1, 1], [0, 1])}$, $D=\operatorname{diag}(1,2)$.`, [r`$A^n=${m([1, "2^n"], [0, "2^n"])}${m([1, -1], [0, 1])}=${m([1, "2^n-1"], [0, "2^n"])}$.`], r`$${m([1, "2^{100}-1"], [0, "2^{100}"])}$`),
      ex(r`Uma matriz diagonalizável tem autovalores $1$ e $0.5$. O que acontece com $A^nx_0$ quando $n\to\infty$?`, r`$0.5^n\to0$.`, [r`$A^nx_0=c_1v_1+c_2(0.5)^nv_2\to c_1v_1$.`], r`Converge para a componente na direção do autovetor de $\lambda=1$`),
    ],
    [
      ex(r`Deduza a fórmula de Binet: $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$, com $\varphi,\psi=\frac{1\pm\sqrt5}{2}$.`, r`$F_n=a\varphi^n+b\psi^n$; use $F_0=0$ e $F_1=1$.`, [r`$a+b=0$ e $a\varphi+b\psi=1$.`, r`$a(\varphi-\psi)=1$ e $\varphi-\psi=\sqrt5$: $a=\frac1{\sqrt5}$, $b=-\frac1{\sqrt5}$.`], r`$F_n=\frac{\varphi^n-\psi^n}{\sqrt5}$`),
      ex(r`Encontre $B$ com $B^2=A=${m([5, 4], [4, 5])}$ e autovalores positivos.`, r`Diagonalize e tire a raiz dos autovalores.`, [r`Autovalores $9$ (com $(1,1)$) e $1$ (com $(1,-1)$).`, r`$B=P\operatorname{diag}(3,1)P^{-1}=\frac12${m([4, 2], [2, 4])}$.`], r`$B=${m([2, 1], [1, 2])}$`),
      ex(r`Resolva $x'=2x$, $y'=-y$.`, r`A matriz já é diagonal.`, [r`Cada equação se resolve sozinha.`], r`$x=c_1e^{2t}$, $y=c_2e^{-t}$`),
      ex(r`Resolva $x'=Ax$ com $A=${m([1, 2], [2, 1])}$.`, r`Autovalores $3$ e $-1$.`, [r`$\lambda=3$: $(1,1)$; $\lambda=-1$: $(1,-1)$.`], r`$x(t)=c_1e^{3t}(1,1)+c_2e^{-t}(1,-1)$`),
      ex(r`Classifique $x^2-2xy+y^2=0$.`, r`É um quadrado perfeito.`, [r`$(x-y)^2=0\Rightarrow y=x$. A matriz $${m([1, -1], [-1, 1])}$ tem autovalores $0$ e $2$.`], r`Degenerada: a reta $y=x$`),
    ],
  ],
  moreTopics: [],
};
