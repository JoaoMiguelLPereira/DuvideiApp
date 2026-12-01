import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const vetoresPlanoEspaco: Lesson = {
  slug: "vetores-no-plano-e-no-espaco",
  title: "Vetores no Plano e no Espaço",
  summary: "Operações, norma, produto escalar, projeção, produto vetorial, retas e planos.",
  goals: [
    "Operar com vetores e calcular normas",
    "Usar o produto escalar para ângulos e perpendicularidade",
    "Projetar um vetor sobre outro",
    "Escrever equações de planos e calcular distâncias",
  ],
  sections: [
    {
      id: "operacoes",
      title: "Operações e norma",
      blocks: [
        {
          type: "text",
          text: r`Um vetor em $\mathbb R^2$ ou $\mathbb R^3$ é uma seta com direção, sentido e tamanho, descrita pelas coordenadas $\vec u=(u_1,u_2,u_3)$. A soma é feita coordenada a coordenada (geometricamente, a regra do paralelogramo) e o produto por um número estica, encolhe ou inverte o vetor.`,
        },
        {
          type: "formula",
          title: "Norma (comprimento)",
          text: r`$$\|\vec u\|=\sqrt{u_1^2+u_2^2+u_3^2}.$$ Um vetor de norma $1$ é **unitário**. Para "normalizar" $\vec u\ne\vec0$, divida por sua norma: $\dfrac{\vec u}{\|\vec u\|}$.`,
        },
        {
          type: "text",
          text: r`O vetor que vai do ponto $A$ ao ponto $B$ é $\vec{AB}=B-A$. A distância entre $A$ e $B$ é $\|\vec{AB}\|$.`,
        },
      ],
    },
    {
      id: "produto-escalar",
      title: "Produto escalar",
      blocks: [
        {
          type: "formula",
          title: "Duas formas do produto escalar",
          text: r`$$\vec u\cdot\vec v=u_1v_1+u_2v_2+u_3v_3=\|\vec u\|\|\vec v\|\cos\theta,$$ em que $\theta$ é o ângulo entre eles. Note que $\vec u\cdot\vec u=\|\vec u\|^2$.`,
        },
        {
          type: "list",
          items: [
            r`$\vec u\cdot\vec v=0\iff$ são **perpendiculares** (ortogonais).`,
            r`$\vec u\cdot\vec v>0$: ângulo agudo; $<0$: ângulo obtuso.`,
            r`Ângulo: $\cos\theta=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$.`,
          ],
        },
        {
          type: "example",
          statement: r`Ângulo entre $(1,0,1)$ e $(0,1,1)$.`,
          steps: [
            r`Produto escalar: $0+0+1=1$. Normas: $\sqrt2$ e $\sqrt2$.`,
            r`$\cos\theta=\frac{1}{2}$.`,
          ],
          answer: r`$60^\circ$`,
        },
      ],
    },
    {
      id: "projecao",
      title: "Projeção",
      blocks: [
        {
          type: "formula",
          title: "Projeção de u sobre v",
          text: r`$$\operatorname{proj}_{\vec v}\vec u=\frac{\vec u\cdot\vec v}{\vec v\cdot\vec v}\,\vec v.$$ É a "sombra" de $\vec u$ na direção de $\vec v$. O que sobra, $\vec u-\operatorname{proj}_{\vec v}\vec u$, é perpendicular a $\vec v$.`,
        },
        {
          type: "example",
          statement: r`Projete $\vec u=(1,2,3)$ sobre $\vec v=(1,1,1)$.`,
          steps: [r`$\vec u\cdot\vec v=6$ e $\vec v\cdot\vec v=3$.`, r`$\frac63(1,1,1)$.`],
          answer: r`$(2,2,2)$`,
        },
        {
          type: "warning",
          text: r`No denominador vai $\vec v\cdot\vec v=\|\vec v\|^2$ (ao quadrado), não $\|\vec v\|$. É o erro mais comum nessa fórmula.`,
        },
      ],
    },
    {
      id: "retas-planos",
      title: "Produto vetorial, planos e distâncias",
      blocks: [
        {
          type: "text",
          text: r`O produto vetorial $\vec u\times\vec v$ (visto na aula de determinantes) é perpendicular aos dois. Por isso ele dá o **vetor normal** de um plano a partir de dois vetores que estão no plano.`,
        },
        {
          type: "formula",
          title: "Plano",
          text: r`O plano que passa por $P=(x_0,y_0,z_0)$ com normal $\vec n=(a,b,c)$ é $$a(x-x_0)+b(y-y_0)+c(z-z_0)=0,\quad\text{ou seja}\quad ax+by+cz=d.$$`,
        },
        {
          type: "formula",
          title: "Distância de ponto a plano",
          text: r`$$d\big(P,\ ax+by+cz=d\big)=\frac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}.$$`,
        },
        {
          type: "example",
          statement: r`Plano por $(1,0,0)$, $(0,1,0)$ e $(0,0,2)$.`,
          steps: [
            r`Vetores no plano: $(-1,1,0)$ e $(-1,0,2)$. Normal: $(-1,1,0)\times(-1,0,2)=(2,2,1)$.`,
            r`$2x+2y+z=d$; com $(1,0,0)$: $d=2$.`,
          ],
          answer: r`$2x+2y+z=2$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calcule $\|(3,4)\|$.`, r`$\sqrt{3^2+4^2}$.`, [r`$\sqrt{25}$.`], r`$5$`),
      ex(
        r`Com $\vec u=(1,2,-1)$ e $\vec v=(2,0,3)$, calcule $\vec u+\vec v$ e $2\vec u-\vec v$.`,
        r`Coordenada a coordenada.`,
        [r`$\vec u+\vec v=(3,2,2)$.`, r`$2\vec u-\vec v=(2-2,\ 4-0,\ -2-3)$.`],
        r`$(3,2,2)$ e $(0,4,-5)$`,
      ),
      ex(
        r`Com os mesmos vetores, calcule $\vec u\cdot\vec v$.`,
        r`Multiplique coordenada a coordenada e some.`,
        [r`$2+0-3$.`],
        r`$-1$`,
      ),
      ex(
        r`Normalize $(1,2,2)$.`,
        r`Divida pela norma.`,
        [r`$\|(1,2,2)\|=3$.`],
        r`$\left(\frac13,\frac23,\frac23\right)$`,
      ),
      ex(
        r`$(1,2)$ e $(-2,1)$ são perpendiculares?`,
        r`Produto escalar.`,
        [r`$-2+2=0$.`],
        r`Sim`,
      ),
    ],
    [
      ex(
        r`Ângulo entre $(1,0,1)$ e $(0,1,1)$.`,
        r`$\cos\theta=\frac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$.`,
        [r`$\cos\theta=\frac{1}{\sqrt2\sqrt2}=\frac12$.`],
        r`$60^\circ$`,
      ),
      ex(
        r`Projete $\vec u=(2,3)$ sobre $\vec v=(1,0)$.`,
        r`Fórmula da projeção.`,
        [r`$\frac{2}{1}(1,0)$.`],
        r`$(2,0)$`,
      ),
      ex(
        r`Projete $\vec u=(1,2,3)$ sobre $\vec v=(1,1,1)$.`,
        r`$\frac{\vec u\cdot\vec v}{\vec v\cdot\vec v}\vec v$.`,
        [r`$\frac63(1,1,1)$.`],
        r`$(2,2,2)$`,
      ),
      ex(
        r`Calcule $(1,0,0)\times(0,1,0)$.`,
        r`Use a fórmula ou a regra da mão direita.`,
        [r`$(0\cdot0-0\cdot1,\ 0\cdot0-1\cdot0,\ 1\cdot1-0\cdot0)$.`],
        r`$(0,0,1)$`,
      ),
      ex(
        r`Plano que passa por $(1,2,3)$ com normal $(2,-1,1)$.`,
        r`$2x-y+z=d$ e substitua o ponto.`,
        [r`$d=2-2+3=3$.`],
        r`$2x-y+z=3$`,
      ),
    ],
    [
      ex(
        r`Distância do ponto $(1,1,1)$ ao plano $x+2y+2z=2$.`,
        r`Fórmula da distância.`,
        [r`$\frac{|1+2+2-2|}{\sqrt{1+4+4}}=\frac{3}{3}$.`],
        r`$1$`,
      ),
      ex(
        r`Para qual $k$ os vetores $(1,k,2)$ e $(3,1,-1)$ são perpendiculares?`,
        r`Produto escalar zero.`,
        [r`$3+k-2=0$.`],
        r`$k=-1$`,
      ),
      ex(
        r`Ângulo entre os planos $x+y=0$ e $y+z=0$.`,
        r`É o ângulo entre as normais.`,
        [r`Normais $(1,1,0)$ e $(0,1,1)$: $\cos\theta=\frac{1}{\sqrt2\sqrt2}=\frac12$.`],
        r`$60^\circ$`,
      ),
      ex(
        r`Plano por $(1,0,0)$, $(0,1,0)$ e $(0,0,2)$.`,
        r`Normal pelo produto vetorial de dois vetores do plano.`,
        [r`$(-1,1,0)\times(-1,0,2)=(2,2,1)$.`, r`$2x+2y+z=2$.`],
        r`$2x+2y+z=2$`,
      ),
      ex(
        r`Se $\|\vec u\|=3$, $\|\vec v\|=4$ e $\vec u\cdot\vec v=2$, quanto vale $\|\vec u+\vec v\|$?`,
        r`$\|\vec u+\vec v\|^2=(\vec u+\vec v)\cdot(\vec u+\vec v)$.`,
        [r`$=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2=9+4+16=29$.`],
        r`$\sqrt{29}$`,
      ),
    ],
    [
      ex(
        r`Distância do ponto $P=(2,0,1)$ à reta que passa pela origem com direção $\vec d=(1,1,0)$.`,
        r`$d=\frac{\|\vec{OP}\times\vec d\|}{\|\vec d\|}$ (área do paralelogramo dividida pela base).`,
        [r`$(2,0,1)\times(1,1,0)=(-1,1,2)$, de norma $\sqrt6$.`, r`$\frac{\sqrt6}{\sqrt2}$.`],
        r`$\sqrt3$`,
      ),
      ex(
        r`Mostre a lei do paralelogramo: $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2\|\vec u\|^2+2\|\vec v\|^2$.`,
        r`Expanda os dois quadrados com o produto escalar.`,
        [
          r`$\|\vec u\pm\vec v\|^2=\|\vec u\|^2\pm2\,\vec u\cdot\vec v+\|\vec v\|^2$.`,
          r`Somando, os termos $\pm2\,\vec u\cdot\vec v$ se cancelam.`,
        ],
        r`Vale para quaisquer $\vec u,\vec v$`,
      ),
      ex(
        r`Encontre os vetores de norma $3$ perpendiculares a $(1,1,0)$ e a $(0,1,1)$.`,
        r`O produto vetorial dá a direção.`,
        [r`$(1,1,0)\times(0,1,1)=(1,-1,1)$, de norma $\sqrt3$.`, r`Ajuste para norma $3$: multiplique por $\pm\frac{3}{\sqrt3}=\pm\sqrt3$.`],
        r`$\pm\sqrt3\,(1,-1,1)$`,
      ),
      ex(
        r`Interseção da reta $(1+t,\ 2t,\ 3-t)$ com o plano $x+y+z=10$.`,
        r`Substitua na equação do plano e ache $t$.`,
        [r`$(1+t)+2t+(3-t)=4+2t=10\Rightarrow t=3$.`],
        r`$(4,\ 6,\ 0)$`,
      ),
      ex(
        r`Área do triângulo de vértices $A(1,0,0)$, $B(0,1,0)$ e $C(0,0,1)$.`,
        r`Metade de $\|\vec{AB}\times\vec{AC}\|$.`,
        [r`$\vec{AB}=(-1,1,0)$, $\vec{AC}=(-1,0,1)$; produto vetorial $(1,1,1)$.`, r`$\frac12\sqrt3$.`],
        r`$\frac{\sqrt3}{2}$`,
      ),
    ],
  ],
  moreTopics: [],
};

export const vetoresRn: Lesson = {
  slug: "vetores-no-rn-combinacao-linear",
  title: "Vetores no Rⁿ - Combinação Linear",
  summary: "O espaço Rⁿ, combinações lineares e dependência e independência linear.",
  goals: [
    "Operar com vetores em Rⁿ, inclusive produto escalar e norma",
    "Escrever um vetor como combinação linear de outros",
    "Decidir se um conjunto é LI ou LD",
    "Entender o que LD quer dizer geometricamente",
  ],
  sections: [
    {
      id: "rn",
      title: "O espaço Rⁿ",
      blocks: [
        {
          type: "text",
          text: r`$\mathbb R^n$ é o conjunto das listas de $n$ números $(x_1,\dots,x_n)$. Não dá para desenhar para $n>3$, mas tudo funciona igual: soma e produto por número coordenada a coordenada, e $$\vec u\cdot\vec v=u_1v_1+\dots+u_nv_n,\qquad\|\vec u\|=\sqrt{\vec u\cdot\vec u}.$$`,
        },
        {
          type: "text",
          text: r`Com o produto escalar, as noções de comprimento, ângulo e perpendicularidade passam para qualquer dimensão. Por exemplo, em $\mathbb R^4$, $(1,1,1,1)$ e $(1,-1,1,-1)$ são perpendiculares: o produto escalar dá $1-1+1-1=0$.`,
        },
      ],
    },
    {
      id: "combinacao",
      title: "Combinação linear",
      blocks: [
        {
          type: "text",
          text: r`Escrever $\vec w$ como combinação de $\vec v_1,\dots,\vec v_k$ é achar números $a_1,\dots,a_k$ com $a_1\vec v_1+\dots+a_k\vec v_k=\vec w$. Isso é um sistema linear em que **as colunas da matriz são os vetores $\vec v_i$**.`,
        },
        {
          type: "example",
          statement: r`Escreva $(3,5,7)$ como combinação de $(1,1,1)$ e $(0,1,2)$.`,
          steps: [
            r`$a(1,1,1)+b(0,1,2)=(a,\ a+b,\ a+2b)$.`,
            r`$a=3$; $a+b=5\Rightarrow b=2$; confere: $a+2b=7$ ✓.`,
          ],
          answer: r`$(3,5,7)=3(1,1,1)+2(0,1,2)$`,
        },
      ],
    },
    {
      id: "li-ld",
      title: "Dependência e independência linear",
      blocks: [
        {
          type: "formula",
          title: "Definição",
          text: r`$\{\vec v_1,\dots,\vec v_k\}$ é **linearmente independente (LI)** se a única combinação que dá zero é a trivial: $$a_1\vec v_1+\dots+a_k\vec v_k=\vec0\ \Rightarrow\ a_1=\dots=a_k=0.$$ Se existe outra combinação que dá zero, o conjunto é **linearmente dependente (LD)**.`,
        },
        {
          type: "text",
          text: r`LD quer dizer que **algum vetor é combinação dos outros**: ele é "redundante" e pode ser tirado sem mudar o espaço gerado. Dois vetores são LD exatamente quando são paralelos; três vetores em $\mathbb R^3$ são LD quando estão num mesmo plano.`,
        },
        {
          type: "list",
          items: [
            r`Monte a matriz com os vetores como colunas e escalone: LI $\iff$ toda coluna tem pivô (posto $=k$).`,
            r`Se são $n$ vetores em $\mathbb R^n$ (matriz quadrada): LI $\iff\det\ne0$.`,
            r`Mais de $n$ vetores em $\mathbb R^n$ são **sempre** LD.`,
            r`Um conjunto que contém o vetor zero é sempre LD.`,
          ],
        },
        {
          type: "example",
          statement: r`$\{(1,2,3),(4,5,6),(7,8,9)\}$ é LI?`,
          steps: [
            r`$\det${m([1, 4, 7], [2, 5, 8], [3, 6, 9])}=1(45-48)-4(18-24)+7(12-15)=-3+24-21=0$.`,
            r`É LD. De fato, $(7,8,9)=2(4,5,6)-(1,2,3)$.`,
          ],
          answer: r`LD`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(
        r`Calcule $(1,0,2,-1)+(2,1,0,3)$.`,
        r`Coordenada a coordenada.`,
        [r`$(1+2,\ 0+1,\ 2+0,\ -1+3)$.`],
        r`$(3,1,2,2)$`,
      ),
      ex(r`Calcule $\|(1,1,1,1)\|$.`, r`Raiz da soma dos quadrados.`, [r`$\sqrt4$.`], r`$2$`),
      ex(
        r`$(4,6)=2(1,1)+2(1,2)$?`,
        r`Faça a conta.`,
        [r`$2(1,1)+2(1,2)=(2+2,\ 2+4)=(4,6)$.`],
        r`Sim`,
      ),
      ex(
        r`$\{(1,2),(2,4)\}$ é LI?`,
        r`São paralelos?`,
        [r`$(2,4)=2(1,2)$.`],
        r`Não, é LD`,
      ),
      ex(
        r`$\{(1,0,0),(0,1,0)\}$ é LI?`,
        r`$a(1,0,0)+b(0,1,0)=(a,b,0)$.`,
        [r`$(a,b,0)=0\Rightarrow a=b=0$.`],
        r`Sim`,
      ),
    ],
    [
      ex(
        r`Escreva $(3,5,7)$ como combinação de $(1,1,1)$ e $(0,1,2)$.`,
        r`Resolva o sistema e confira a terceira coordenada.`,
        [r`$a=3$, $b=2$, e $3+4=7$ ✓.`],
        r`$3(1,1,1)+2(0,1,2)$`,
      ),
      ex(
        r`$\{(1,1,0),(0,1,1),(1,0,1)\}$ é LI?`,
        r`Determinante da matriz com esses vetores.`,
        [r`$\det${m([1, 0, 1], [1, 1, 0], [0, 1, 1])}=1(1-0)-0+1(1-0)=2\ne0$.`],
        r`Sim`,
      ),
      ex(
        r`$\{(1,2,3),(4,5,6),(7,8,9)\}$ é LI? Se for LD, ache uma relação.`,
        r`Calcule o determinante; depois procure $\vec v_3=a\vec v_1+b\vec v_2$.`,
        [r`$\det=0$: LD.`, r`$(7,8,9)=2(4,5,6)-(1,2,3)$.`],
        r`LD: $(7,8,9)=2(4,5,6)-(1,2,3)$`,
      ),
      ex(
        r`Em $\mathbb R^4$, $\{(1,0,1,0),(0,1,0,1),(1,1,1,1)\}$ é LI?`,
        r`Some os dois primeiros.`,
        [r`$(1,0,1,0)+(0,1,0,1)=(1,1,1,1)$.`],
        r`LD`,
      ),
      ex(
        r`Por que $4$ vetores em $\mathbb R^3$ são sempre LD?`,
        r`Quantos pivôs cabem numa matriz $3\times4$?`,
        [r`A matriz com os vetores como colunas tem no máximo $3$ pivôs, então alguma coluna fica sem pivô (variável livre).`],
        r`Há no máximo $3$ pivôs para $4$ colunas`,
      ),
    ],
    [
      ex(
        r`Para quais $k$ o conjunto $\{(1,k,1),(1,1,k),(k,1,1)\}$ é LD? (O determinante vale $-(k-1)^2(k+2)$.)`,
        r`LD quando o determinante zera.`,
        [r`$(k-1)^2(k+2)=0$.`],
        r`$k=1$ ou $k=-2$`,
      ),
      ex(
        r`Em $\mathbb R^4$, $(1,1,1,1)$ e $(1,-1,1,-1)$ são perpendiculares?`,
        r`Produto escalar.`,
        [r`$1-1+1-1=0$.`],
        r`Sim`,
      ),
      ex(
        r`$\{\vec u,\vec v\}$ é LI e $\vec w=\vec u+\vec v$. $\{\vec u,\vec v,\vec w\}$ é LI?`,
        r`Procure uma combinação não trivial que dê zero.`,
        [r`$\vec u+\vec v-\vec w=\vec0$.`],
        r`Não, é LD`,
      ),
      ex(
        r`$\{\vec u,\vec v,\vec w\}$ é LI. Mostre que $\{\vec u+\vec v,\ \vec v+\vec w,\ \vec u+\vec w\}$ também é.`,
        r`Escreva $a(\vec u+\vec v)+b(\vec v+\vec w)+c(\vec u+\vec w)=\vec0$ e agrupe.`,
        [
          r`$(a+c)\vec u+(a+b)\vec v+(b+c)\vec w=\vec0$, então $a+c=a+b=b+c=0$.`,
          r`Daí $b=c$, $a=-c$ e $b+c=2c=0$: tudo zero.`,
        ],
        r`É LI`,
      ),
      ex(
        r`$(2,3,5)$ é combinação de $(1,1,2)$ e $(1,2,3)$?`,
        r`Resolva com as duas primeiras coordenadas e teste a terceira.`,
        [r`$a+b=2$, $a+2b=3\Rightarrow b=1$, $a=1$.`, r`Terceira: $2+3=5$ ✓.`],
        r`Sim: $(1,1,2)+(1,2,3)$`,
      ),
    ],
    [
      ex(
        r`Para quais $a,b$ o vetor $(a,b,1)$ pertence a $\operatorname{span}\{(1,0,1),(0,1,1)\}$?`,
        r`$s(1,0,1)+t(0,1,1)=(s,t,s+t)$.`,
        [r`$s=a$, $t=b$, e $s+t=1$.`],
        r`Quando $a+b=1$`,
      ),
      ex(
        r`Mostre que todo conjunto que contém o vetor zero é LD.`,
        r`Dê peso $1$ ao vetor zero.`,
        [r`$1\cdot\vec0+0\cdot\vec v_2+\dots=\vec0$ é uma combinação não trivial.`],
        r`É sempre LD`,
      ),
      ex(
        r`Mostre que $\{\vec u-\vec v,\ \vec v-\vec w,\ \vec w-\vec u\}$ é sempre LD.`,
        r`Some os três.`,
        [r`$(\vec u-\vec v)+(\vec v-\vec w)+(\vec w-\vec u)=\vec0$, com pesos $1,1,1$.`],
        r`É sempre LD`,
      ),
      ex(
        r`Qual o maior valor de $x+2y+2z$ quando $x^2+y^2+z^2=1$?`,
        r`É $(1,2,2)\cdot(x,y,z)$: use $|\vec u\cdot\vec v|\le\|\vec u\|\|\vec v\|$ (Cauchy–Schwarz).`,
        [
          r`$(1,2,2)\cdot(x,y,z)\le\|(1,2,2)\|\cdot1=3$.`,
          r`A igualdade vale quando $(x,y,z)$ aponta como $(1,2,2)$: $\frac13(1,2,2)$.`,
        ],
        r`$3$, em $\left(\frac13,\frac23,\frac23\right)$`,
      ),
      ex(
        r`Os polinômios $1+x$, $1-x$ e $x^2$ são LI?`,
        r`Use as coordenadas (termo constante, coeficiente de $x$, de $x^2$).`,
        [
          r`Coordenadas: $(1,1,0)$, $(1,-1,0)$, $(0,0,1)$.`,
          r`$\det${m([1, 1, 0], [1, -1, 0], [0, 0, 1])}=-2\ne0$.`,
        ],
        r`Sim, são LI`,
      ),
    ],
  ],
  moreTopics: [],
};
