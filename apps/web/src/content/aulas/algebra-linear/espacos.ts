import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const espacosVetoriais: Lesson = {
  slug: "espacos-vetoriais",
  title: "Espaços Vetoriais",
  summary: "O que é um espaço vetorial, exemplos além de Rⁿ e como testar subespaços.",
  goals: [
    "Reconhecer espaços vetoriais: Rⁿ, matrizes, polinômios, funções",
    "Testar se um subconjunto é subespaço com os três critérios",
    "Achar contraexemplos quando não é",
    "Descrever um subespaço por geradores",
  ],
  sections: [
    {
      id: "definicao",
      title: "A ideia de espaço vetorial",
      blocks: [
        {
          type: "text",
          text: r`Um **espaço vetorial** é qualquer conjunto em que dá para somar elementos e multiplicá-los por números, com as mesmas regras de $\mathbb R^n$: a soma é comutativa e associativa, existe o zero, todo elemento tem oposto, e valem as distributivas e $1\cdot v=v$. Os elementos são chamados de "vetores", mesmo que não sejam setas.`,
        },
        {
          type: "list",
          items: [
            r`$\mathbb R^n$, com as operações coordenada a coordenada.`,
            r`$M_{m\times n}$: as matrizes $m\times n$, com soma e produto por escalar de matrizes.`,
            r`$P_n$: os polinômios de grau **no máximo** $n$, somando coeficiente a coeficiente.`,
            r`As funções $f:\mathbb R\to\mathbb R$, com $(f+g)(x)=f(x)+g(x)$ e $(kf)(x)=kf(x)$.`,
          ],
        },
        {
          type: "text",
          text: r`A vantagem: tudo o que você aprender (combinação linear, base, dimensão, transformação linear) vale de uma vez para todos esses exemplos. Um polinômio $a+bx+cx^2$ se comporta exatamente como o vetor $(a,b,c)$.`,
        },
      ],
    },
    {
      id: "subespaco",
      title: "Subespaços",
      blocks: [
        {
          type: "text",
          text: r`Um **subespaço** é um subconjunto $W$ de um espaço vetorial que é, ele mesmo, um espaço vetorial com as mesmas operações. Na prática, não precisa conferir todos os axiomas: bastam três testes.`,
        },
        {
          type: "formula",
          title: "Teste do subespaço",
          text: r`$W$ é subespaço se: **(1)** o vetor zero está em $W$; **(2)** $u,v\in W\Rightarrow u+v\in W$; **(3)** $u\in W,\ k\in\mathbb R\Rightarrow ku\in W$.`,
        },
        {
          type: "example",
          statement: r`$W=\{(x,y,z):\ x+y+z=0\}$ é subespaço de $\mathbb R^3$?`,
          steps: [
            r`(1) $0+0+0=0$ ✓.`,
            r`(2) Se $x_1+y_1+z_1=0$ e $x_2+y_2+z_2=0$, a soma das coordenadas da soma é $0+0=0$ ✓.`,
            r`(3) $kx+ky+kz=k\cdot0=0$ ✓.`,
          ],
          answer: r`Sim`,
        },
        {
          type: "text",
          text: r`Regra prática: conjuntos descritos por **equações lineares homogêneas** (igualadas a zero, sem termo constante, sem produtos ou quadrados de variáveis) são subespaços. Os subespaços de $\mathbb R^3$ são só: $\{0\}$, retas pela origem, planos pela origem e $\mathbb R^3$.`,
        },
      ],
    },
    {
      id: "contraexemplos",
      title: "Quando não é: contraexemplos",
      blocks: [
        {
          type: "text",
          text: r`Para mostrar que **não** é subespaço, basta **um** contraexemplo concreto que quebre um dos três testes. Os culpados mais comuns:`,
        },
        {
          type: "list",
          items: [
            r`**Termo constante:** $\{(x,y):\ y=x+1\}$ não contém $(0,0)$.`,
            r`**Desigualdade:** $\{(x,y):\ x\ge0\}$: $(1,0)$ está, mas $-1\cdot(1,0)$ não.`,
            r`**Produto ou quadrado:** $\{(x,y):\ xy=0\}$: $(1,0)+(0,1)=(1,1)$ sai do conjunto.`,
            r`**Determinante:** $\{A:\ \det A=0\}$: $${m([1, 0], [0, 0])}+${m([0, 0], [0, 1])}=I$, que tem $\det=1$.`,
            r`**Grau exato:** polinômios de grau exatamente $2$: $(x^2+x)+(-x^2)=x$ tem grau $1$.`,
          ],
        },
        {
          type: "warning",
          text: r`Conter o zero é **necessário**, mas não suficiente. $\{(x,y):\ xy=0\}$ contém a origem e mesmo assim não é subespaço. Sempre teste a soma e o produto por escalar.`,
        },
      ],
    },
    {
      id: "geradores",
      title: "Subespaços como espaços gerados",
      blocks: [
        {
          type: "text",
          text: r`Todo espaço gerado $\operatorname{span}\{v_1,\dots,v_k\}$ é subespaço. E o caminho inverso é a forma mais útil de descrever um subespaço: **resolva as equações e escreva o vetor genérico separado por parâmetros**.`,
        },
        {
          type: "example",
          statement: r`Descreva por geradores $W=\{(a,\ b,\ a+b,\ a-b)\}\subset\mathbb R^4$.`,
          steps: [r`$(a,b,a+b,a-b)=a(1,0,1,1)+b(0,1,1,-1)$.`],
          answer: r`$W=\operatorname{span}\{(1,0,1,1),(0,1,1,-1)\}$`,
        },
        {
          type: "text",
          text: r`A interseção de subespaços é sempre subespaço. Já a **união** geralmente não é: o eixo $x$ unido ao eixo $y$ contém $(1,0)$ e $(0,1)$, mas não a soma $(1,1)$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$W=\{(x,y):\ y=2x\}$ é subespaço de $\mathbb R^2$?`, r`Equação linear homogênea.`, [r`Contém $(0,0)$, e somas e múltiplos de pontos com $y=2x$ continuam com $y=2x$.`], r`Sim (é a reta $y=2x$)`),
      ex(r`$W=\{(x,y):\ y=x+1\}$ é subespaço?`, r`Teste o zero.`, [r`$(0,0)$: $0\ne0+1$.`], r`Não`),
      ex(r`$W=\{(x,y,z):\ x+y+z=0\}$ é subespaço de $\mathbb R^3$?`, r`Os três testes.`, [r`Zero ✓; soma e múltiplo mantêm a soma das coordenadas igual a $0$ ✓.`], r`Sim`),
      ex(r`$W=\{(x,y):\ x\ge0\}$ é subespaço?`, r`Multiplique por um número negativo.`, [r`$(1,0)\in W$, mas $-1\cdot(1,0)=(-1,0)\notin W$.`], r`Não`),
      ex(r`O conjunto das matrizes $2\times2$ simétricas é subespaço de $M_{2\times2}$?`, r`Use $A^T=A$.`, [r`$0^T=0$; $(A+B)^T=A^T+B^T=A+B$; $(kA)^T=kA$.`], r`Sim`),
    ],
    [
      ex(r`$W=\{(x,y):\ xy=0\}$ é subespaço?`, r`Some um vetor de cada eixo.`, [r`$(1,0),(0,1)\in W$, mas $(1,1)$: $1\cdot1\ne0$.`], r`Não`),
      ex(r`$W=\{p\in P_2:\ p(1)=0\}$ é subespaço de $P_2$?`, r`Avalie a soma e o múltiplo em $1$.`, [r`O zero zera em $1$; $(p+q)(1)=0+0$; $(kp)(1)=k\cdot0$.`], r`Sim`),
      ex(r`$W=\{p\in P_2:\ p(0)=1\}$ é subespaço?`, r`O polinômio zero está?`, [r`O polinômio zero vale $0$ em $x=0$, não $1$.`], r`Não`),
      ex(r`$W=\{A\in M_{2\times2}:\ \det A=0\}$ é subespaço?`, r`Some duas matrizes de determinante zero.`, [r`$${m([1, 0], [0, 0])}+${m([0, 0], [0, 1])}=I$, com $\det I=1$.`], r`Não`),
      ex(r`$W=\{(x,y,z):\ x=2y,\ z=0\}$ é subespaço? Dê um gerador.`, r`Escreva o vetor genérico.`, [r`$(2y,\ y,\ 0)=y(2,1,0)$.`], r`Sim: $W=\operatorname{span}\{(2,1,0)\}$`),
    ],
    [
      ex(r`$W=\{(x,y,z):\ x^2=y^2\}$ é subespaço?`, r`Procure dois vetores de $W$ cuja soma sai.`, [r`$(1,1,0)$ e $(1,-1,0)$ estão em $W$; a soma $(2,0,0)$: $4\ne0$.`], r`Não`),
      ex(r`As soluções de $Ax=b$ formam um subespaço?`, r`Depende de $b$: teste o zero.`, [r`Se $b=0$: é o núcleo, subespaço.`, r`Se $b\ne0$: $A\cdot0=0\ne b$, o zero não é solução.`], r`Só quando $b=0$`),
      ex(r`As funções contínuas $f$ com $f(0)=0$ formam um subespaço?`, r`Soma de contínuas é contínua.`, [r`A função zero serve; $(f+g)(0)=0$; $(kf)(0)=0$.`], r`Sim`),
      ex(r`A união de dois subespaços é subespaço? Dê um exemplo.`, r`Eixos $x$ e $y$ em $\mathbb R^2$.`, [r`$(1,0)$ e $(0,1)$ estão na união, mas $(1,1)$ não.`], r`Em geral não`),
      ex(r`As matrizes $2\times2$ antissimétricas ($A^T=-A$) formam subespaço? Qual um gerador?`, r`A diagonal de uma antissimétrica é zero.`, [r`Os três testes valem como no caso simétrico.`, r`$A=${m([0, "b"], ["-b", 0])}=b${m([0, 1], [-1, 0])}$.`], r`Sim, gerado por $${m([0, 1], [-1, 0])}$`),
    ],
    [
      ex(r`Para qual $k$ o conjunto $\{(x,y,z):\ x+y+z=k\}$ é subespaço?`, r`Ele precisa conter o zero.`, [r`$0+0+0=k\Rightarrow k=0$, e com $k=0$ funciona.`], r`$k=0$`),
      ex(r`Mostre que $W=\{(a,\ b,\ a+b,\ a-b)\}$ é subespaço de $\mathbb R^4$ e dê geradores.`, r`Escreva como combinação.`, [r`$(a,b,a+b,a-b)=a(1,0,1,1)+b(0,1,1,-1)$: é um espaço gerado.`], r`$\operatorname{span}\{(1,0,1,1),(0,1,1,-1)\}$`),
      ex(r`Os pontos de coordenadas inteiras de $\mathbb R^2$ formam subespaço?`, r`Multiplique por $\frac12$.`, [r`$(1,0)$ tem coordenadas inteiras, $\frac12(1,0)$ não.`], r`Não`),
      ex(r`Os polinômios de grau **exatamente** $2$ formam subespaço?`, r`Some dois deles com coeficientes de $x^2$ opostos.`, [r`$(x^2+x)+(-x^2)=x$, de grau $1$. E o zero não tem grau $2$.`], r`Não`),
      ex(r`Em $\mathbb R^2$, defina $(x,y)\oplus(a,b)=(x+a,y+b)$ e $k\odot(x,y)=(kx,0)$. É espaço vetorial?`, r`Teste $1\odot v=v$.`, [r`$1\odot(1,1)=(1,0)\ne(1,1)$.`], r`Não: falha o axioma $1\cdot v=v$`),
    ],
  ],
  moreTopics: [],
};

export const basesDimensao: Lesson = {
  slug: "bases-e-dimensao",
  title: "Bases e Dimensão",
  summary: "Base como conjunto gerador LI, coordenadas, dimensão e como completar uma base.",
  goals: [
    "Decidir se um conjunto é base",
    "Calcular coordenadas de um vetor numa base",
    "Achar base e dimensão de subespaços",
    "Completar um conjunto LI até virar base",
  ],
  sections: [
    {
      id: "base",
      title: "O que é uma base",
      blocks: [
        {
          type: "formula",
          title: "Definição",
          text: r`Uma **base** de um espaço $V$ é um conjunto $\{v_1,\dots,v_n\}$ que **gera** $V$ e é **LI**. Gerar garante que todo vetor é combinação; LI garante que essa combinação é **única**.`,
        },
        {
          type: "list",
          items: [
            r`Base canônica de $\mathbb R^n$: $e_1=(1,0,\dots,0),\dots,e_n=(0,\dots,0,1)$.`,
            r`Base canônica de $P_n$: $\{1,x,x^2,\dots,x^n\}$.`,
            r`Base canônica de $M_{2\times2}$: as quatro matrizes com um $1$ e o resto zero.`,
          ],
        },
        {
          type: "text",
          text: r`Uma base é um "conjunto mínimo de geradores": tirar qualquer vetor faz parar de gerar, e acrescentar qualquer vetor faz virar LD.`,
        },
      ],
    },
    {
      id: "dimensao",
      title: "Dimensão",
      blocks: [
        {
          type: "text",
          text: r`Todas as bases de um mesmo espaço têm o **mesmo número** de vetores. Esse número é a **dimensão**: $\dim\mathbb R^n=n$, $\dim P_n=n+1$, $\dim M_{m\times n}=mn$.`,
        },
        {
          type: "formula",
          title: "Atalho com a dimensão",
          text: r`Num espaço de dimensão $n$: $n$ vetores LI já formam base (geram automaticamente), e $n$ vetores que geram já formam base (são LI automaticamente). Em $\mathbb R^n$, basta $\det\ne0$.`,
        },
        {
          type: "example",
          statement: r`Base e dimensão de $W=\{(x,y,z):\ x+y-z=0\}$.`,
          steps: [
            r`$z=x+y$: $(x,\ y,\ x+y)=x(1,0,1)+y(0,1,1)$.`,
            r`Os dois geradores não são paralelos, logo são LI.`,
          ],
          answer: r`Base $\{(1,0,1),(0,1,1)\}$; $\dim W=2$`,
        },
        {
          type: "text",
          text: r`Truque para subespaços dados por equações: $\dim W=(\text{número de variáveis})-(\text{número de equações independentes})$. No exemplo: $3-1=2$.`,
        },
      ],
    },
    {
      id: "coordenadas",
      title: "Coordenadas",
      blocks: [
        {
          type: "text",
          text: r`Se $B=\{v_1,\dots,v_n\}$ é base, todo $v$ se escreve de um único jeito como $v=a_1v_1+\dots+a_nv_n$. Os números $(a_1,\dots,a_n)$ são as **coordenadas** de $v$ na base $B$, escritas $[v]_B$. A ordem dos vetores da base importa.`,
        },
        {
          type: "example",
          statement: r`Coordenadas de $(1,2,3)$ na base $B=\{(1,0,0),(1,1,0),(1,1,1)\}$.`,
          steps: [
            r`$a(1,0,0)+b(1,1,0)+c(1,1,1)=(a+b+c,\ b+c,\ c)=(1,2,3)$.`,
            r`$c=3$, $b=2-3=-1$, $a=1-(-1)-3=-1$.`,
          ],
          answer: r`$[v]_B=(-1,-1,3)$`,
        },
      ],
    },
    {
      id: "extrair-completar",
      title: "Extrair e completar bases",
      blocks: [
        {
          type: "list",
          items: [
            r`**Extrair** uma base de um conjunto gerador: ponha os vetores como colunas, escalone e fique com as colunas pivô (os vetores originais nessas posições).`,
            r`**Completar** um conjunto LI até virar base: acrescente vetores (por exemplo, da base canônica) que não sejam combinação dos que você já tem, até chegar na dimensão.`,
          ],
        },
        {
          type: "formula",
          title: "Dimensão da soma",
          text: r`$$\dim(U+W)=\dim U+\dim W-\dim(U\cap W).$$ (Ela aparece de novo na próxima aula.)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\{(1,0),(0,1)\}$ é base de $\mathbb R^2$?`, r`É a base canônica.`, [r`É LI e gera $\mathbb R^2$.`], r`Sim`),
      ex(r`Qual a dimensão de $P_2$?`, r`Base $\{1,x,x^2\}$.`, [r`Três vetores.`], r`$3$`),
      ex(r`Qual a dimensão de $M_{2\times2}$?`, r`Quantas entradas livres?`, [r`Quatro entradas, base com quatro matrizes.`], r`$4$`),
      ex(r`$\{(1,1),(2,2)\}$ é base de $\mathbb R^2$?`, r`São LI?`, [r`$(2,2)=2(1,1)$: LD.`], r`Não`),
      ex(r`Coordenadas de $(3,5)$ na base canônica.`, r`Na canônica, as coordenadas são as próprias entradas.`, [r`$(3,5)=3e_1+5e_2$.`], r`$(3,5)$`),
    ],
    [
      ex(r`Coordenadas de $(3,5)$ na base $\{(1,1),(1,-1)\}$.`, r`Resolva $a+b=3$, $a-b=5$.`, [r`$a=4$, $b=-1$.`], r`$(4,-1)$`),
      ex(r`Base e dimensão de $W=\{(x,y,z):\ x+y-z=0\}$.`, r`Isole $z$.`, [r`$(x,y,x+y)=x(1,0,1)+y(0,1,1)$.`], r`$\{(1,0,1),(0,1,1)\}$, dimensão $2$`),
      ex(r`$\{(1,1,0),(1,0,1),(0,1,1)\}$ é base de $\mathbb R^3$?`, r`Determinante.`, [r`$\det${m([1, 1, 0], [1, 0, 1], [0, 1, 1])}=1(0-1)-1(1-0)+0=-2\ne0$.`], r`Sim`),
      ex(r`Coordenadas de $p=2+3x+x^2$ na base $\{1,x,x^2\}$.`, r`Leia os coeficientes.`, [r`$p=2\cdot1+3\cdot x+1\cdot x^2$.`], r`$(2,3,1)$`),
      ex(r`Base e dimensão das matrizes $2\times2$ simétricas.`, r`$${m(["a", "b"], ["b", "c"])}$ tem três números livres.`, [r`$a${m([1, 0], [0, 0])}+b${m([0, 1], [1, 0])}+c${m([0, 0], [0, 1])}$.`], r`Dimensão $3$, com essas três matrizes como base`),
    ],
    [
      ex(r`Base e dimensão de $\operatorname{span}\{(1,2,1),(2,4,2),(1,0,1),(0,1,0)\}$.`, r`Procure relações entre os vetores.`, [r`$(2,4,2)=2(1,2,1)$ e $(1,2,1)=(1,0,1)+2(0,1,0)$.`, r`$(1,0,1)$ e $(0,1,0)$ são LI.`], r`Base $\{(1,0,1),(0,1,0)\}$, dimensão $2$`),
      ex(r`Complete $\{(1,1,0)\}$ até uma base de $\mathbb R^3$.`, r`Acrescente vetores da base canônica e teste o determinante.`, [r`$\{(1,1,0),(0,1,0),(0,0,1)\}$: $\det${m([1, 0, 0], [1, 1, 0], [0, 0, 1])}=1\ne0$.`], r`Por exemplo, $\{(1,1,0),(0,1,0),(0,0,1)\}$`),
      ex(r`Base e dimensão de $W=\{(x,y,z,w):\ x+y=0,\ z-w=0\}$.`, r`Duas equações independentes em quatro variáveis.`, [r`$y=-x$, $w=z$: $(x,-x,z,z)=x(1,-1,0,0)+z(0,0,1,1)$.`], r`$\{(1,-1,0,0),(0,0,1,1)\}$, dimensão $2$`),
      ex(r`Coordenadas de $(1,2,3)$ na base $\{(1,0,0),(1,1,0),(1,1,1)\}$.`, r`Resolva de baixo para cima.`, [r`$c=3$, $b+c=2\Rightarrow b=-1$, $a+b+c=1\Rightarrow a=-1$.`], r`$(-1,-1,3)$`),
      ex(r`$U$ é o plano $z=0$ e $W$ o plano $x=0$ em $\mathbb R^3$. Calcule $\dim(U+W)$.`, r`A interseção é o eixo $y$.`, [r`$\dim(U\cap W)=1$.`, r`$2+2-1=3$.`], r`$3$ (ou seja, $U+W=\mathbb R^3$)`),
    ],
    [
      ex(r`Base e dimensão de $\{p\in P_3:\ p(1)=p(-1)=0\}$.`, r`$p$ tem as raízes $1$ e $-1$: é múltiplo de $x^2-1$.`, [r`$p=(x^2-1)(a+bx)=a(x^2-1)+b(x^3-x)$.`], r`Base $\{x^2-1,\ x^3-x\}$, dimensão $2$`),
      ex(r`Para quais $k$ o conjunto $\{(1,k,0),(0,1,k),(k,0,1)\}$ é base de $\mathbb R^3$?`, r`Determinante não nulo.`, [r`$\det${m([1, 0, "k"], ["k", 1, 0], [0, "k", 1])}=1(1-0)-0+k(k^2-0)=1+k^3$.`], r`$k\ne-1$`),
      ex(r`Qual a dimensão das matrizes $3\times3$ triangulares superiores?`, r`Conte as entradas que podem ser não nulas.`, [r`Diagonal e acima: $3+2+1$.`], r`$6$`),
      ex(r`Por que $n$ vetores LI num espaço de dimensão $n$ formam base?`, r`Se não gerassem, dava para acrescentar um vetor fora do gerado.`, [r`Acrescentar um vetor fora do gerado manteria LI, dando $n+1$ vetores LI num espaço de dimensão $n$, o que é impossível.`], r`Porque eles automaticamente geram o espaço`),
      ex(r`$W_1=\operatorname{span}\{(1,0,1),(0,1,1)\}$ e $W_2=\operatorname{span}\{(1,1,0),(1,2,1)\}$. Calcule $\dim(W_1\cap W_2)$.`, r`Ache a equação de cada plano.`, [r`$W_1$: $x+y-z=0$. $W_2$: normal $(1,1,0)\times(1,2,1)=(1,-1,1)$, plano $x-y+z=0$.`, r`Interseção: somando, $x=0$; então $y=z$: $\operatorname{span}\{(0,1,1)\}$.`], r`$1$`),
    ],
  ],
  moreTopics: [],
};

export const operacoesSubespacos: Lesson = {
  slug: "operacoes-com-subespacos",
  title: "Operação com Subespaço Vetorial",
  summary: "Soma, interseção e soma direta de subespaços, e a fórmula da dimensão.",
  goals: [
    "Calcular a soma de dois subespaços",
    "Calcular a interseção resolvendo as equações juntas",
    "Decidir se uma soma é direta",
    "Usar dim(U + W) = dim U + dim W − dim(U ∩ W)",
  ],
  sections: [
    {
      id: "soma-intersecao",
      title: "Soma e interseção",
      blocks: [
        {
          type: "text",
          text: r`A **interseção** $U\cap W$ são os vetores que estão nos dois. A **soma** $U+W=\{u+w:\ u\in U,\ w\in W\}$ são todos os vetores que dá para montar somando um de cada. Os dois são subespaços.`,
        },
        {
          type: "list",
          items: [
            r`**Soma:** junte os geradores de $U$ com os de $W$. $U+W$ é o espaço gerado por todos eles; extraia uma base escalonando.`,
            r`**Interseção:** se $U$ e $W$ são dados por **equações**, junte as equações e resolva o sistema. Se são dados por geradores, primeiro ache as equações (ou iguale uma combinação de um com uma combinação do outro).`,
          ],
        },
        {
          type: "example",
          statement: r`$U=\{x+y-z=0\}$ e $W=\{x-y=0\}$ em $\mathbb R^3$. Ache $U\cap W$.`,
          steps: [r`$x=y$ e $z=x+y=2x$.`, r`$(x,x,2x)=x(1,1,2)$.`],
          answer: r`$U\cap W=\operatorname{span}\{(1,1,2)\}$`,
        },
      ],
    },
    {
      id: "formula",
      title: "A fórmula da dimensão",
      blocks: [
        {
          type: "formula",
          title: "Fórmula de Grassmann",
          text: r`$$\dim(U+W)=\dim U+\dim W-\dim(U\cap W).$$ Igual à contagem de elementos de uma união: o que está nos dois foi contado duas vezes.`,
        },
        {
          type: "text",
          text: r`Ela costuma poupar uma conta: se você sabe três dessas dimensões, a quarta sai de graça. Exemplo: dois planos diferentes pela origem em $\mathbb R^3$ somam $\mathbb R^3$ ($\dim=3$), então a interseção tem dimensão $2+2-3=1$: é uma reta.`,
        },
      ],
    },
    {
      id: "soma-direta",
      title: "Soma direta",
      blocks: [
        {
          type: "formula",
          title: "Definição",
          text: r`A soma é **direta**, escrita $U\oplus W$, quando $U\cap W=\{0\}$. Nesse caso, todo vetor de $U+W$ se escreve de **um único jeito** como $u+w$, e $\dim(U\oplus W)=\dim U+\dim W$.`,
        },
        {
          type: "text",
          text: r`"$V=U\oplus W$" quer dizer duas coisas: $U+W=V$ e $U\cap W=\{0\}$. Para conferir em dimensão finita, basta uma delas junto com $\dim U+\dim W=\dim V$.`,
        },
        {
          type: "example",
          statement: r`Mostre que $M_{2\times2}$ = simétricas $\oplus$ antissimétricas e decomponha $A=${m([1, 2], [4, 3])}$.`,
          steps: [
            r`Toda matriz é $A=\frac{A+A^T}{2}+\frac{A-A^T}{2}$: a primeira parte é simétrica e a segunda antissimétrica.`,
            r`Uma matriz simétrica e antissimétrica ao mesmo tempo tem $A=-A$, ou seja, $A=0$.`,
            r`$\frac{A+A^T}{2}=${m([1, 3], [3, 3])}$ e $\frac{A-A^T}{2}=${m([0, -1], [1, 0])}$.`,
          ],
          answer: r`$A=${m([1, 3], [3, 3])}+${m([0, -1], [1, 0])}$`,
        },
        {
          type: "warning",
          text: r`$U\cup W$ (união) é diferente de $U+W$ (soma). A união quase nunca é subespaço; a soma sempre é, e é o **menor** subespaço que contém $U$ e $W$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$U$ é o eixo $x$ e $W$ o eixo $y$ em $\mathbb R^2$. Quem é $U+W$? A soma é direta?`, r`$(x,y)=(x,0)+(0,y)$.`, [r`Todo vetor do plano é soma de um de cada; a interseção é só a origem.`], r`$U\oplus W=\mathbb R^2$`),
      ex(r`Com os mesmos $U$ e $W$, quem é $U\cap W$?`, r`Pontos nos dois eixos.`, [r`Só a origem.`], r`$\{0\}$`),
      ex(r`$U=\operatorname{span}\{(1,0,0)\}$ e $W=\operatorname{span}\{(0,1,0)\}$. Quem é $U+W$?`, r`Junte os geradores.`, [r`$\operatorname{span}\{(1,0,0),(0,1,0)\}$.`], r`O plano $z=0$`),
      ex(r`$\mathbb R^3=U\oplus W$, com $U$ o plano $z=0$ e $W$ o eixo $z$?`, r`Interseção e dimensões.`, [r`$U\cap W=\{0\}$ e $2+1=3$.`], r`Sim`),
      ex(r`$\dim U=2$, $\dim W=2$ em $\mathbb R^3$ e $\dim(U\cap W)=1$. Quanto vale $\dim(U+W)$?`, r`Fórmula de Grassmann.`, [r`$2+2-1$.`], r`$3$`),
    ],
    [
      ex(r`$U=\{x+y+z=0\}$ e $W=\operatorname{span}\{(1,1,1)\}$. Vale $\mathbb R^3=U\oplus W$?`, r`$(1,1,1)$ está em $U$?`, [r`$1+1+1=3\ne0$: não está, então $U\cap W=\{0\}$.`, r`$2+1=3$.`], r`Sim`),
      ex(r`$U=\{x=y\}$ e $W=\{x=-y\}$ em $\mathbb R^2$. Vale $\mathbb R^2=U\oplus W$?`, r`São duas retas diferentes pela origem.`, [r`Interseção: $x=y=-y\Rightarrow$ só a origem; $1+1=2$.`], r`Sim`),
      ex(r`$U=\operatorname{span}\{(1,0,1),(0,1,0)\}$ e $W=\operatorname{span}\{(1,1,1)\}$. Quem são $U+W$ e $U\cap W$?`, r`$(1,1,1)$ está em $U$?`, [r`$(1,1,1)=(1,0,1)+(0,1,0)\in U$, então $W\subseteq U$.`], r`$U+W=U$ e $U\cap W=W$`),
      ex(r`Decomponha $A=${m([1, 2], [4, 3])}$ em simétrica + antissimétrica.`, r`$\frac{A+A^T}{2}$ e $\frac{A-A^T}{2}$.`, [r`$A^T=${m([1, 4], [2, 3])}$.`], r`$${m([1, 3], [3, 3])}+${m([0, -1], [1, 0])}$`),
      ex(r`$U=\{x=0\}$ e $W=\{y=0\}$ em $\mathbb R^3$. Quem é $U\cap W$?`, r`Junte as equações.`, [r`$x=y=0$, $z$ livre.`], r`O eixo $z$: $\operatorname{span}\{(0,0,1)\}$`),
    ],
    [
      ex(r`$U=\operatorname{span}\{(1,1,0,0),(0,1,1,0)\}$ e $W=\operatorname{span}\{(0,0,1,1),(1,0,0,1)\}$. A soma é direta?`, r`Veja se os quatro vetores juntos são LI.`, [r`$(1,1,0,0)-(0,1,1,0)+(0,0,1,1)=(1,0,0,1)$: LD.`, r`$\dim(U+W)=3$, então $\dim(U\cap W)=2+2-3=1$; por exemplo $(1,0,-1,0)$ está nos dois.`], r`Não: $U\cap W=\operatorname{span}\{(1,0,-1,0)\}$`),
      ex(r`Decomponha $1+2x+3x^2+4x^3$ em parte par + parte ímpar.`, r`Par: potências pares de $x$.`, [r`Par: $1+3x^2$. Ímpar: $2x+4x^3$.`], r`$(1+3x^2)+(2x+4x^3)$`),
      ex(r`$U=\{x+y-z=0\}$ e $W=\{x-y=0\}$ em $\mathbb R^3$. Ache $U\cap W$.`, r`Junte as equações.`, [r`$x=y$, $z=2x$.`], r`$\operatorname{span}\{(1,1,2)\}$`),
      ex(r`$U=\operatorname{span}\{(1,0,0),(0,1,0)\}$. Encontre $W$ com $\mathbb R^3=U\oplus W$.`, r`Uma reta fora do plano $z=0$.`, [r`$W=\operatorname{span}\{(0,0,1)\}$: interseção zero e $2+1=3$.`], r`Por exemplo, $W=\operatorname{span}\{(0,0,1)\}$`),
      ex(r`$U=\operatorname{span}\{(1,2,3)\}$ e $W=\operatorname{span}\{(2,4,6)\}$. Quem são $U+W$ e $U\cap W$?`, r`Os geradores são paralelos.`, [r`$(2,4,6)=2(1,2,3)$: $U=W$.`], r`$U+W=U\cap W=U$`),
    ],
    [
      ex(r`Mostre que $U\cup W$ só é subespaço quando um contém o outro.`, r`Suponha $u\in U\setminus W$ e $w\in W\setminus U$ e olhe $u+w$.`, [r`Se $u+w\in U$, então $w=(u+w)-u\in U$, contradição. Se $u+w\in W$, então $u\in W$, contradição.`, r`Logo $u+w\notin U\cup W$.`], r`Só quando $U\subseteq W$ ou $W\subseteq U$`),
      ex(r`Em $M_{2\times2}$, $U$ são as triangulares superiores e $W$ as inferiores. Calcule $U+W$, $U\cap W$ e confira a fórmula.`, r`O que está nas duas?`, [r`$U\cap W$ são as diagonais (dimensão $2$).`, r`$\dim(U+W)=3+3-2=4$: é $M_{2\times2}$ inteiro.`], r`$U+W=M_{2\times2}$; $U\cap W=$ diagonais`),
      ex(r`$U=\{x+y=0\}$ e $W=\{z+w=0\}$ em $\mathbb R^4$. Base de $U\cap W$.`, r`Junte as duas equações.`, [r`$y=-x$, $w=-z$: $(x,-x,z,-z)$.`], r`$\{(1,-1,0,0),(0,0,1,-1)\}$`),
      ex(r`$\mathbb R^2=U\oplus W$ com $U=\operatorname{span}\{(1,1)\}$ e $W=\operatorname{span}\{(1,-1)\}$. Decomponha $(3,1)$.`, r`$(3,1)=a(1,1)+b(1,-1)$.`, [r`$a+b=3$, $a-b=1$: $a=2$, $b=1$.`], r`$(3,1)=(2,2)+(1,-1)$`),
      ex(r`Mostre que $U+W$ é o menor subespaço que contém $U$ e $W$.`, r`Qualquer subespaço que contém $U$ e $W$ contém as somas.`, [r`Se $S$ é subespaço com $U,W\subseteq S$, então $u+w\in S$ para todo $u,w$, ou seja, $U+W\subseteq S$.`], r`Todo subespaço que contém os dois contém $U+W$`),
    ],
  ],
  moreTopics: [],
};
