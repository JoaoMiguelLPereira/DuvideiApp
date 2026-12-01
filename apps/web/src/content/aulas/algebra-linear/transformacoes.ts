import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const transformacoesLineares: Lesson = {
  slug: "transformacoes-lineares",
  title: "Transformações Lineares",
  summary: "Funções que respeitam soma e produto por escalar, sua matriz, núcleo e imagem.",
  goals: [
    "Decidir se uma transformação é linear",
    "Montar a matriz canônica pelas imagens da base",
    "Achar uma transformação a partir das imagens de uma base",
    "Calcular núcleo, imagem e usar o teorema do núcleo e da imagem",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição e teste",
      blocks: [
        {
          type: "formula",
          title: "Transformação linear",
          text: r`$T:V\to W$ é **linear** se $$T(u+v)=T(u)+T(v)\quad\text{e}\quad T(ku)=k\,T(u)$$ para todos $u,v\in V$ e $k\in\mathbb R$.`,
        },
        {
          type: "list",
          items: [
            r`Toda transformação linear leva zero em zero: $T(0)=0$. Se $T(0)\ne0$, **não** é linear (teste rápido).`,
            r`Em $\mathbb R^n$, $T$ é linear exatamente quando cada coordenada de $T(x)$ é uma expressão do tipo $a_1x_1+\dots+a_nx_n$: sem constantes, sem produtos de variáveis, sem potências, senos ou módulos.`,
            r`Derivar polinômios, transpor matrizes e calcular o traço são exemplos lineares fora de $\mathbb R^n$.`,
          ],
        },
        {
          type: "example",
          statement: r`$T(x,y)=(x+1,\ y)$ é linear?`,
          steps: [r`$T(0,0)=(1,0)\ne(0,0)$.`],
          answer: r`Não`,
        },
      ],
    },
    {
      id: "matriz",
      title: "A matriz de uma transformação",
      blocks: [
        {
          type: "text",
          text: r`Uma transformação linear fica **totalmente determinada** pelo que faz numa base. Se $v=a_1v_1+\dots+a_nv_n$, então $T(v)=a_1T(v_1)+\dots+a_nT(v_n)$.`,
        },
        {
          type: "formula",
          title: "Matriz canônica",
          text: r`A matriz de $T:\mathbb R^n\to\mathbb R^m$ tem como **colunas** $T(e_1),\dots,T(e_n)$. Então $T(x)=Ax$. Exemplo: $T(x,y)=(2x-y,\ x+3y)$ tem matriz $${m([2, -1], [1, 3])}$.`,
        },
        {
          type: "example",
          statement: r`$T$ linear com $T(1,1)=(3,1)$ e $T(1,-1)=(1,1)$. Encontre $T(x,y)$.`,
          steps: [
            r`Escreva $(x,y)$ na base $\{(1,1),(1,-1)\}$: $(x,y)=\frac{x+y}{2}(1,1)+\frac{x-y}{2}(1,-1)$.`,
            r`$T(x,y)=\frac{x+y}{2}(3,1)+\frac{x-y}{2}(1,1)=\left(\frac{4x+2y}{2},\ \frac{2x}{2}\right)$.`,
          ],
          answer: r`$T(x,y)=(2x+y,\ x)$`,
        },
      ],
    },
    {
      id: "nucleo-imagem",
      title: "Núcleo e imagem",
      blocks: [
        {
          type: "text",
          text: r`O **núcleo** $N(T)=\{v:\ T(v)=0\}$ e a **imagem** $\operatorname{Im}(T)=\{T(v)\}$ são exatamente o núcleo e o espaço coluna da matriz de $T$, então se calculam como na aula 4.`,
        },
        {
          type: "formula",
          title: "Teorema do núcleo e da imagem",
          text: r`$$\dim N(T)+\dim\operatorname{Im}(T)=\dim V\quad(\text{dimensão do domínio}).$$`,
        },
        {
          type: "list",
          items: [
            r`$T$ é **injetora** (não leva dois vetores no mesmo) $\iff N(T)=\{0\}$.`,
            r`$T$ é **sobrejetora** $\iff\operatorname{Im}(T)=W$ inteiro.`,
            r`Se $\dim V=\dim W$, injetora $\iff$ sobrejetora $\iff$ bijetora.`,
            r`Se $\dim V>\dim W$, nunca é injetora; se $\dim V<\dim W$, nunca é sobrejetora.`,
          ],
        },
        {
          type: "example",
          statement: r`$T(x,y,z)=(x+y,\ y+z,\ x+2y+z)$: núcleo e imagem.`,
          steps: [
            r`A terceira coordenada é a soma das outras duas. Núcleo: $x+y=0$, $y+z=0$: $(t,-t,t)$.`,
            r`$\dim\operatorname{Im}=3-1=2$. Colunas: $T(e_1)=(1,0,1)$ e $T(e_2)=(1,1,2)$ são LI; a imagem é o plano $z=x+y$.`,
          ],
          answer: r`$N(T)=\operatorname{span}\{(1,-1,1)\}$; $\operatorname{Im}(T)=\{z=x+y\}$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$T(x,y)=(x+y,\ x)$ é linear?`, r`Coordenadas são combinações de $x$ e $y$.`, [r`Sem constantes nem produtos.`], r`Sim`),
      ex(r`$T(x,y)=(x+1,\ y)$ é linear?`, r`Calcule $T(0,0)$.`, [r`$T(0,0)=(1,0)\ne0$.`], r`Não`),
      ex(r`$T(x,y)=(xy,\ x)$ é linear?`, r`Teste $T(2v)$.`, [r`$T(2,2)=(4,2)$, mas $2T(1,1)=(2,2)$.`], r`Não`),
      ex(r`Matriz de $T(x,y)=(2x-y,\ x+3y)$.`, r`Colunas $T(e_1)$ e $T(e_2)$.`, [r`$T(1,0)=(2,1)$, $T(0,1)=(-1,3)$.`], r`$${m([2, -1], [1, 3])}$`),
      ex(r`$T(x,y,z)=(x+y,\ z)$. Calcule $T(1,2,3)$.`, r`Substitua.`, [r`$(1+2,\ 3)$.`], r`$(3,3)$`),
    ],
    [
      ex(r`Núcleo de $T(x,y,z)=(x+y,\ y+z)$.`, r`Resolva $T=0$.`, [r`$x=-y$, $z=-y$: $(-t,t,-t)$.`], r`$\operatorname{span}\{(1,-1,1)\}$`),
      ex(r`Imagem da mesma $T$.`, r`Teorema do núcleo e da imagem.`, [r`$\dim\operatorname{Im}=3-1=2$, dentro de $\mathbb R^2$.`], r`$\operatorname{Im}(T)=\mathbb R^2$`),
      ex(r`$T$ linear com $T(1,0)=(2,1)$ e $T(0,1)=(-1,3)$. Calcule $T(3,2)$.`, r`$(3,2)=3e_1+2e_2$.`, [r`$3(2,1)+2(-1,3)$.`], r`$(4,9)$`),
      ex(r`$T$ linear com $T(1,1)=(3,1)$ e $T(1,-1)=(1,1)$. Encontre $T(x,y)$.`, r`Escreva $(x,y)$ na base $\{(1,1),(1,-1)\}$.`, [r`$(x,y)=\frac{x+y}{2}(1,1)+\frac{x-y}{2}(1,-1)$.`, r`Aplique $T$ e simplifique.`], r`$T(x,y)=(2x+y,\ x)$`),
      ex(r`$T:P_2\to P_2$, $T(p)=p'$, é linear? Qual o núcleo?`, r`Derivada da soma é a soma das derivadas.`, [r`$(p+q)'=p'+q'$ e $(kp)'=kp'$.`, r`$p'=0\iff p$ é constante.`], r`É linear; núcleo $=$ polinômios constantes`),
    ],
    [
      ex(r`$T(x,y,z)=(x+y,\ y+z,\ x+2y+z)$: núcleo, imagem e equação da imagem.`, r`A terceira coordenada é a soma das outras.`, [r`Núcleo: $(t,-t,t)$.`, r`Imagem: gerada por $(1,0,1)$ e $(1,1,2)$; toda imagem satisfaz $z=x+y$.`], r`$N=\operatorname{span}\{(1,-1,1)\}$; $\operatorname{Im}$: plano $z=x+y$`),
      ex(r`A $T$ do exercício anterior é injetora? Sobrejetora?`, r`Olhe o núcleo e a dimensão da imagem.`, [r`Núcleo não trivial: não injetora. Imagem de dimensão $2<3$: não sobrejetora.`], r`Nem injetora nem sobrejetora`),
      ex(r`Uma $T:\mathbb R^2\to\mathbb R^3$ pode ser sobrejetora?`, r`Dimensão máxima da imagem.`, [r`$\dim\operatorname{Im}\le2<3$.`], r`Não`),
      ex(r`Núcleo de $T(x,y,z)=(x-z,\ y)$.`, r`$x=z$ e $y=0$.`, [r`$(t,0,t)$.`], r`$\operatorname{span}\{(1,0,1)\}$`),
      ex(r`Encontre $T:\mathbb R^3\to\mathbb R^3$ linear com núcleo $\operatorname{span}\{(1,1,1)\}$.`, r`Use diferenças de coordenadas.`, [r`$T(x,y,z)=(x-y,\ y-z,\ 0)$ zera exatamente quando $x=y=z$.`], r`Por exemplo, $T(x,y,z)=(x-y,\ y-z,\ 0)$`),
    ],
    [
      ex(r`Existe $T$ linear com $T(1,2)=(3,4)$ e $T(2,4)=(5,6)$?`, r`$(2,4)=2(1,2)$.`, [r`Teria que valer $T(2,4)=2T(1,2)=(6,8)\ne(5,6)$.`], r`Não existe`),
      ex(r`Mostre que $T$ é injetora $\iff N(T)=\{0\}$.`, r`$T(u)=T(v)\iff T(u-v)=0$.`, [r`Se $N=\{0\}$ e $T(u)=T(v)$, então $u-v\in N$, logo $u=v$.`, r`Se $T$ é injetora e $T(v)=0=T(0)$, então $v=0$.`], r`As duas condições são equivalentes`),
      ex(r`$T:P_2\to P_2$, $T(p)=p+p'$. Matriz na base $\{1,x,x^2\}$. $T$ é inversível?`, r`Calcule $T(1)$, $T(x)$, $T(x^2)$.`, [r`$T(1)=1$, $T(x)=x+1$, $T(x^2)=x^2+2x$.`, r`Colunas $(1,0,0)$, $(1,1,0)$, $(0,2,1)$: triangular com $\det=1$.`], r`$${m([1, 1, 0], [0, 1, 2], [0, 0, 1])}$; inversível`),
      ex(r`$T:M_{2\times2}\to M_{2\times2}$, $T(A)=A-A^T$. Núcleo e imagem.`, r`Quando $A-A^T=0$?`, [r`Núcleo: simétricas (dimensão $3$).`, r`$A-A^T$ é sempre antissimétrica; imagem: antissimétricas (dimensão $1$). Confere: $3+1=4$.`], r`$N=$ simétricas; $\operatorname{Im}=$ antissimétricas`),
      ex(r`Existe $T:\mathbb R^3\to\mathbb R^3$ linear com $N(T)=\operatorname{Im}(T)$?`, r`Teorema do núcleo e da imagem.`, [r`Teríamos $d+d=3$, impossível.`], r`Não existe`),
    ],
  ],
  moreTopics: [],
};

export const representacoesTL: Lesson = {
  slug: "representacoes-de-tl",
  title: "Representações de TL",
  summary: "A matriz de uma transformação em outras bases e a mudança de base.",
  goals: [
    "Montar a matriz de T em bases quaisquer",
    "Calcular a matriz de mudança de base",
    "Usar [T]_B = P⁻¹ A P",
    "Escolher bases que deixam a matriz simples",
  ],
  sections: [
    {
      id: "matriz-em-bases",
      title: "Matriz numa base qualquer",
      blocks: [
        {
          type: "text",
          text: r`A matriz canônica não é a única forma de representar $T$. Dadas uma base $B=\{v_1,\dots,v_n\}$ do domínio e uma base $C$ do contradomínio, a matriz $[T]_{B,C}$ tem como coluna $j$ as **coordenadas de $T(v_j)$ na base $C$**.`,
        },
        {
          type: "formula",
          title: "Como usar",
          text: r`$$[T(v)]_C=[T]_{B,C}\,[v]_B.$$ Coordenadas de entrada na base $B$, saem coordenadas na base $C$.`,
        },
        {
          type: "example",
          statement: r`Reflexão $T(x,y)=(y,x)$ na base $B=\{(1,1),(1,-1)\}$.`,
          steps: [
            r`$T(1,1)=(1,1)=1\cdot v_1+0\cdot v_2$.`,
            r`$T(1,-1)=(-1,1)=0\cdot v_1-1\cdot v_2$.`,
          ],
          answer: r`$[T]_B=${m([1, 0], [0, -1])}$`,
        },
        {
          type: "text",
          text: r`Na base certa a matriz ficou diagonal: a reflexão deixa a reta $y=x$ parada e inverte a perpendicular. Achar essa "base boa" é o tema da diagonalização.`,
        },
      ],
    },
    {
      id: "mudanca-base",
      title: "Mudança de base",
      blocks: [
        {
          type: "formula",
          title: "Matriz de mudança de base",
          text: r`Se $P$ é a matriz cujas **colunas** são os vetores de $B$ (escritos na base canônica), então $v=P\,[v]_B$ e $[v]_B=P^{-1}v$.`,
        },
        {
          type: "formula",
          title: "Mudança de base de uma transformação",
          text: r`Se $A$ é a matriz canônica de $T:\mathbb R^n\to\mathbb R^n$, então $$[T]_B=P^{-1}AP\qquad\text{e}\qquad A=P\,[T]_B\,P^{-1}.$$ Matrizes ligadas assim são chamadas **semelhantes**.`,
        },
        {
          type: "example",
          statement: r`$[T]_B=${m([2, 0], [0, 3])}$ com $B=\{(1,1),(1,-1)\}$. Ache a matriz canônica.`,
          steps: [
            r`$P=${m([1, 1], [1, -1])}$, $P^{-1}=\frac12${m([1, 1], [1, -1])}$.`,
            r`$A=PDP^{-1}=${m([2, 3], [2, -3])}\cdot\frac12${m([1, 1], [1, -1])}=${m(["\\frac52", "-\\frac12"], ["-\\frac12", "\\frac52"])}$.`,
            r`Confira: $A(1,1)=(2,2)$ ✓ e $A(1,-1)=(3,-3)$ ✓.`,
          ],
          answer: r`$A=\frac12${m([5, -1], [-1, 5])}$`,
        },
        {
          type: "text",
          text: r`Matrizes semelhantes representam a **mesma** transformação, então têm o mesmo determinante, o mesmo traço e os mesmos autovalores.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Matriz canônica de $T(x,y)=(x-y,\ 2x)$.`, r`Colunas $T(e_1)$, $T(e_2)$.`, [r`$T(1,0)=(1,2)$, $T(0,1)=(-1,0)$.`], r`$${m([1, -1], [2, 0])}$`),
      ex(r`Matriz de mudança da base $B=\{(1,1),(1,-1)\}$ para a canônica.`, r`Os vetores de $B$ viram colunas.`, [r`$P=${m([1, 1], [1, -1])}$.`], r`$${m([1, 1], [1, -1])}$`),
      ex(r`$[v]_B$ para $v=(3,1)$ e $B=\{(1,1),(1,-1)\}$.`, r`Resolva $a+b=3$, $a-b=1$.`, [r`$a=2$, $b=1$.`], r`$(2,1)$`),
      ex(r`Matriz canônica da reflexão na reta $y=x$, $T(x,y)=(y,x)$.`, r`Colunas.`, [r`$T(e_1)=(0,1)$, $T(e_2)=(1,0)$.`], r`$${m([0, 1], [1, 0])}$`),
      ex(r`Matriz canônica da rotação de $90^\circ$ no sentido anti-horário.`, r`$e_1$ vai para $e_2$ e $e_2$ vai para $-e_1$.`, [r`Colunas $(0,1)$ e $(-1,0)$.`], r`$${m([0, -1], [1, 0])}$`),
    ],
    [
      ex(r`$[T]_B$ para $T(x,y)=(y,x)$ e $B=\{(1,1),(1,-1)\}$.`, r`Escreva $T(v_1)$ e $T(v_2)$ na base $B$.`, [r`$T(1,1)=v_1$; $T(1,-1)=-v_2$.`], r`$${m([1, 0], [0, -1])}$`),
      ex(r`Matriz canônica de $T:\mathbb R^3\to\mathbb R^2$, $T(x,y,z)=(x+y,\ y-z)$.`, r`Três colunas.`, [r`$T(e_1)=(1,0)$, $T(e_2)=(1,1)$, $T(e_3)=(0,-1)$.`], r`$${m([1, 1, 0], [0, 1, -1])}$`),
      ex(r`$T(x,y)=(x+y,\ x-y)$. Calcule $[T]_{B,C}$ com $B$ canônica e $C=\{(1,1),(0,1)\}$.`, r`Escreva $T(e_1)$ e $T(e_2)$ na base $C$.`, [r`$T(e_1)=(1,1)=1\cdot(1,1)+0\cdot(0,1)$.`, r`$T(e_2)=(1,-1)=1\cdot(1,1)-2\cdot(0,1)$.`], r`$${m([1, 1], [0, -2])}$`),
      ex(r`Calcule $P^{-1}$ para $P=${m([1, 1], [1, -1])}$.`, r`Fórmula da $2\times2$.`, [r`$\det=-2$: $-\frac12${m([-1, -1], [-1, 1])}$.`], r`$\frac12${m([1, 1], [1, -1])}$`),
      ex(r`$T:P_1\to P_1$, $T(a+bx)=b$ (a derivada). Matriz na base $\{1,x\}$.`, r`$T(1)$ e $T(x)$ nas coordenadas.`, [r`$T(1)=0\to(0,0)$; $T(x)=1\to(1,0)$.`], r`$${m([0, 1], [0, 0])}$`),
    ],
    [
      ex(r`$[T]_B=${m([2, 0], [0, 3])}$ com $B=\{(1,1),(1,-1)\}$. Ache a matriz canônica.`, r`$A=P[T]_BP^{-1}$.`, [r`$PD=${m([2, 3], [2, -3])}$; vezes $P^{-1}=\frac12${m([1, 1], [1, -1])}$.`], r`$\frac12${m([5, -1], [-1, 5])}$`),
      ex(r`Matriz canônica da projeção na reta $y=x$ e sua matriz na base $\{(1,1),(1,-1)\}$.`, r`$(1,1)$ fica parado e $(1,-1)$ vai a zero.`, [r`Na base $B$: $${m([1, 0], [0, 0])}$.`, r`Canônica: $P\,\operatorname{diag}(1,0)\,P^{-1}=\frac12${m([1, 1], [1, 1])}$.`], r`Canônica $\frac12${m([1, 1], [1, 1])}$; na base $B$, $${m([1, 0], [0, 0])}$`),
      ex(r`Coordenadas de $p=3+2x$ na base $\{1+x,\ 1-x\}$.`, r`$a(1+x)+b(1-x)=3+2x$.`, [r`$a+b=3$, $a-b=2$.`], r`$\left(\frac52,\frac12\right)$`),
      ex(r`$[T]_B=${m([1, 2], [0, 1])}$ na base $B=\{(1,0),(1,1)\}$. Calcule $T(2,1)$.`, r`$[v]_B$, aplique a matriz, volte para a canônica.`, [r`$(2,1)=1\cdot(1,0)+1\cdot(1,1)$: $[v]_B=(1,1)$.`, r`$[T(v)]_B=(1+2,\ 1)=(3,1)$.`, r`$T(v)=3(1,0)+1(1,1)$.`], r`$(4,1)$`),
      ex(r`Mostre que matrizes semelhantes têm o mesmo determinante.`, r`$\det(P^{-1}AP)$.`, [r`$\det(P^{-1})\det A\det P=\frac{1}{\det P}\det A\det P=\det A$.`], r`$\det(P^{-1}AP)=\det A$`),
    ],
    [
      ex(r`Matriz canônica da reflexão na reta $y=2x$.`, r`$R=2uu^T-I$, com $u$ unitário na direção da reta.`, [r`$u=\frac{1}{\sqrt5}(1,2)$, $uu^T=\frac15${m([1, 2], [2, 4])}$.`, r`$\frac25${m([1, 2], [2, 4])}-I$.`], r`$\frac15${m([-3, 4], [4, 3])}$`),
      ex(r`Matriz de mudança da base $B=\{(1,0),(1,1)\}$ para $C=\{(1,1),(0,1)\}$, isto é, $[v]_C$ a partir de $[v]_B$.`, r`Escreva cada vetor de $B$ na base $C$.`, [r`$(1,0)=1(1,1)-1(0,1)$; $(1,1)=1(1,1)+0(0,1)$.`], r`$${m([1, 1], [-1, 0])}$`),
      ex(r`Qual a matriz da identidade $I(v)=v$ numa base $B$ qualquer (usando $B$ na entrada e na saída)?`, r`$I(v_j)=v_j$.`, [r`A coluna $j$ é o $j$-ésimo vetor da base canônica.`], r`A identidade $I$`),
      ex(r`$T:P_2\to P_2$, $T(p)=x\,p'$. Matriz na base $\{1,x,x^2\}$.`, r`Calcule $T(1)$, $T(x)$, $T(x^2)$.`, [r`$T(1)=0$, $T(x)=x$, $T(x^2)=2x^2$.`], r`$${m([0, 0, 0], [0, 1, 0], [0, 0, 2])}$`),
      ex(r`Matriz canônica da rotação de $45^\circ$.`, r`$${m(["\\cos\\theta", "-\\sin\\theta"], ["\\sin\\theta", "\\cos\\theta"])}$.`, [r`$\cos45^\circ=\sin45^\circ=\frac{\sqrt2}{2}$.`], r`$\frac{\sqrt2}{2}${m([1, -1], [1, 1])}$`),
    ],
  ],
  moreTopics: [],
};

export const compostaInversa: Lesson = {
  slug: "tl-composta-e-inversa",
  title: "TL Composta e Inversa",
  summary: "Composição como produto de matrizes e como achar a transformação inversa.",
  goals: [
    "Compor transformações e montar a matriz da composta",
    "Decidir se uma transformação é inversível",
    "Calcular a inversa resolvendo o sistema ou invertendo a matriz",
    "Usar (S∘T)⁻¹ = T⁻¹∘S⁻¹",
  ],
  sections: [
    {
      id: "composicao",
      title: "Composição",
      blocks: [
        {
          type: "text",
          text: r`A composta $S\circ T$ significa "aplique $T$ primeiro, depois $S$": $(S\circ T)(v)=S(T(v))$. Composta de lineares é linear.`,
        },
        {
          type: "formula",
          title: "Matriz da composta",
          text: r`$$[S\circ T]=[S]\,[T].$$ A matriz de quem age **primeiro** fica à **direita**, porque é ela que encosta no vetor.`,
        },
        {
          type: "example",
          statement: r`$T(x,y)=(x+y,\ y)$ e $S(x,y)=(2x,\ y)$. Calcule $S\circ T$ e $T\circ S$.`,
          steps: [
            r`$S(T(x,y))=S(x+y,\ y)=(2x+2y,\ y)$.`,
            r`$T(S(x,y))=T(2x,\ y)=(2x+y,\ y)$.`,
          ],
          answer: r`$S\circ T=(2x+2y,\ y)$, $T\circ S=(2x+y,\ y)$: a ordem importa`,
        },
      ],
    },
    {
      id: "inversa",
      title: "Transformação inversa",
      blocks: [
        {
          type: "text",
          text: r`$T:V\to V$ é **inversível** se existe $T^{-1}$ com $T\circ T^{-1}=T^{-1}\circ T=I$. Isso acontece exatamente quando $T$ é bijetora, ou seja, quando a matriz tem $\det\ne0$, ou quando o núcleo é só $\{0\}$.`,
        },
        {
          type: "list",
          items: [
            r`**Método 1 (sistema):** escreva $T(x,y)=(u,v)$ e isole $x,y$ em função de $u,v$.`,
            r`**Método 2 (matriz):** $[T^{-1}]=[T]^{-1}$. Inverta a matriz.`,
          ],
        },
        {
          type: "example",
          statement: r`Inversa de $T(x,y)=(x+2y,\ 3x+7y)$.`,
          steps: [
            r`$[T]=${m([1, 2], [3, 7])}$, com $\det=7-6=1$.`,
            r`$[T]^{-1}=${m([7, -2], [-3, 1])}$.`,
          ],
          answer: r`$T^{-1}(x,y)=(7x-2y,\ -3x+y)$`,
        },
        {
          type: "formula",
          title: "Inversa da composta",
          text: r`$(S\circ T)^{-1}=T^{-1}\circ S^{-1}$: para desfazer "primeiro $T$, depois $S$", desfaça $S$ primeiro.`,
        },
        {
          type: "warning",
          text: r`Projeções nunca são inversíveis (elas "achatam" o espaço e perdem informação). Já rotações, reflexões e cisalhamentos são.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$T(x,y)=(x+y,\ y)$, $S(x,y)=(2x,\ y)$. Calcule $S\circ T$.`, r`$S(T(x,y))$.`, [r`$S(x+y,\ y)$.`], r`$(2x+2y,\ y)$`),
      ex(r`Com as mesmas, calcule $T\circ S$.`, r`$T(S(x,y))$.`, [r`$T(2x,\ y)$.`], r`$(2x+y,\ y)$`),
      ex(r`Confira que a matriz de $S\circ T$ é $[S][T]$.`, r`$[S]=${m([2, 0], [0, 1])}$, $[T]=${m([1, 1], [0, 1])}$.`, [r`$[S][T]=${m([2, 2], [0, 1])}$, que é a matriz de $(2x+2y,\ y)$ ✓.`], r`$${m([2, 2], [0, 1])}$`),
      ex(r`$T(x,y)=(x+y,\ x-y)$ é inversível?`, r`Determinante.`, [r`$\det${m([1, 1], [1, -1])}=-2\ne0$.`], r`Sim`),
      ex(r`Inversa de $T(x,y)=(2x,\ 3y)$.`, r`Desfaça cada coordenada.`, [r`Divida por $2$ e por $3$.`], r`$T^{-1}(x,y)=\left(\frac x2,\ \frac y3\right)$`),
    ],
    [
      ex(r`Inversa de $T(x,y)=(x+y,\ x-y)$.`, r`$u=x+y$, $v=x-y$; isole.`, [r`$x=\frac{u+v}{2}$, $y=\frac{u-v}{2}$.`], r`$T^{-1}(u,v)=\left(\frac{u+v}{2},\ \frac{u-v}{2}\right)$`),
      ex(r`Inversa de $T(x,y)=(x+2y,\ 3x+7y)$.`, r`Inverta a matriz.`, [r`$\det=1$; $${m([7, -2], [-3, 1])}$.`], r`$T^{-1}(x,y)=(7x-2y,\ -3x+y)$`),
      ex(r`$R$ é a rotação de $90^\circ$. Quem é $R\circ R$?`, r`Duas rotações de $90^\circ$.`, [r`$${m([0, -1], [1, 0])}^2=${m([-1, 0], [0, -1])}$.`], r`A rotação de $180^\circ$: $-I$`),
      ex(r`$T(x,y,z)=(x+y,\ y+z,\ x+z)$ é inversível?`, r`Determinante.`, [r`$\det${m([1, 1, 0], [0, 1, 1], [1, 0, 1])}=1(1)-1(0-1)+0=2$.`], r`Sim`),
      ex(r`Encontre a inversa da $T$ do exercício anterior.`, r`Some as três coordenadas: $u+v+w=2(x+y+z)$.`, [r`$x+y+z=\frac{u+v+w}{2}$; tire $v=y+z$: $x=\frac{u-v+w}{2}$.`, r`Do mesmo jeito: $y=\frac{u+v-w}{2}$, $z=\frac{-u+v+w}{2}$.`], r`$T^{-1}(u,v,w)=\frac12(u-v+w,\ u+v-w,\ -u+v+w)$`),
    ],
    [
      ex(r`Por que a projeção $P(x,y)=(x,0)$ não é inversível?`, r`Olhe o núcleo.`, [r`$P(0,1)=(0,0)$: núcleo não trivial. E $P\circ P=P$.`], r`Ela não é injetora`),
      ex(r`$T:\mathbb R^3\to\mathbb R^2$ e $S:\mathbb R^2\to\mathbb R^3$. A composta $S\circ T:\mathbb R^3\to\mathbb R^3$ pode ser inversível?`, r`Dimensão da imagem.`, [r`A imagem de $S\circ T$ cabe na imagem de $S$, de dimensão no máximo $2$.`], r`Não`),
      ex(r`Com $S(x,y)=(2x,\ y)$ e $T(x,y)=(x+y,\ y)$, calcule $(S\circ T)^{-1}$ de dois jeitos.`, r`Direto, ou por $T^{-1}\circ S^{-1}$.`, [r`$S\circ T=(2x+2y,\ y)$: $y=v$, $x=\frac u2-v$.`, r`$S^{-1}(u,v)=\left(\frac u2,v\right)$, $T^{-1}(a,b)=(a-b,b)$: $T^{-1}(S^{-1}(u,v))=\left(\frac u2-v,\ v\right)$ ✓.`], r`$\left(\frac u2-v,\ v\right)$`),
      ex(r`$T:P_1\to P_1$, $T(a+bx)=(a+b)+(a-b)x$. É inversível? Quem é a inversa?`, r`Matriz na base $\{1,x\}$.`, [r`$${m([1, 1], [1, -1])}$, $\det=-2$.`, r`$c=a+b$, $d=a-b$: $a=\frac{c+d}{2}$, $b=\frac{c-d}{2}$.`], r`Sim: $T^{-1}(c+dx)=\frac{c+d}{2}+\frac{c-d}{2}x$`),
      ex(r`Se $T$ é inversível e $T\circ T=T$, mostre que $T=I$.`, r`Componha com $T^{-1}$.`, [r`$T^{-1}\circ T\circ T=T^{-1}\circ T\Rightarrow T=I$.`], r`$T=I$`),
    ],
    [
      ex(r`Dê um exemplo de $T\ne0$ com $T\circ T=0$.`, r`Mande $e_2$ em $e_1$ e $e_1$ em zero.`, [r`$T(x,y)=(y,0)$: $T(T(x,y))=T(y,0)=(0,0)$.`], r`$T(x,y)=(y,\ 0)$`),
      ex(r`Se $A$ e $B$ são $n\times n$ e $AB=I$, mostre que $BA=I$.`, r`$\det$ e invertibilidade.`, [r`$\det A\det B=1$, então $A$ é inversível.`, r`$B=A^{-1}AB=A^{-1}$, e $BA=A^{-1}A=I$.`], r`$BA=I$`),
      ex(r`Para quais $k$ a transformação $T(x,y,z)=(x+ky,\ y+kz,\ z+kx)$ é inversível?`, r`Determinante.`, [r`$\det${m([1, "k", 0], [0, 1, "k"], ["k", 0, 1])}=1+k^3$.`], r`$k\ne-1$`),
      ex(r`Mostre que $R_\alpha\circ R_\beta=R_{\alpha+\beta}$ (rotações).`, r`Multiplique as matrizes e use as fórmulas de soma de arcos.`, [r`A entrada $(1,1)$ é $\cos\alpha\cos\beta-\sin\alpha\sin\beta=\cos(\alpha+\beta)$.`, r`A $(2,1)$ é $\sin\alpha\cos\beta+\cos\alpha\sin\beta=\sin(\alpha+\beta)$; as outras são análogas.`], r`$R_\alpha R_\beta=R_{\alpha+\beta}$`),
      ex(r`$T(x,y)=(y,-x)$. Calcule $T^4$ e use isso para achar $T^{-1}$.`, r`$T$ é uma rotação de $-90^\circ$.`, [r`Quatro rotações de $-90^\circ$ dão a identidade: $T^4=I$.`, r`Então $T^{-1}=T^3$, a rotação de $+90^\circ$.`], r`$T^{-1}(x,y)=(-y,\ x)$`),
    ],
  ],
  moreTopics: [],
};

export const transformacoesGeometricas: Lesson = {
  slug: "transformacoes-geometricas",
  title: "Transformações Geométricas",
  summary: "Rotações, reflexões, projeções, escalas e cisalhamentos no plano e no espaço.",
  goals: [
    "Escrever as matrizes de rotação, reflexão, projeção, escala e cisalhamento",
    "Compor movimentos geométricos multiplicando matrizes",
    "Entender o efeito em áreas pelo determinante",
    "Reconhecer quais movimentos são inversíveis",
  ],
  sections: [
    {
      id: "catalogo",
      title: "As transformações básicas do plano",
      blocks: [
        {
          type: "text",
          text: r`Para achar a matriz de qualquer movimento, pergunte para onde vão $e_1=(1,0)$ e $e_2=(0,1)$: as respostas são as colunas.`,
        },
        {
          type: "formula",
          title: "Rotação de ângulo θ (anti-horário)",
          text: r`$$R_\theta=${m(["\\cos\\theta", "-\\sin\\theta"], ["\\sin\\theta", "\\cos\\theta"])},\qquad\det R_\theta=1.$$`,
        },
        {
          type: "list",
          items: [
            r`**Reflexão** no eixo $x$: $${m([1, 0], [0, -1])}$; no eixo $y$: $${m([-1, 0], [0, 1])}$; na reta $y=x$: $${m([0, 1], [1, 0])}$.`,
            r`**Reflexão** numa reta pela origem com direção unitária $u$: $2uu^T-I$.`,
            r`**Projeção** ortogonal numa reta com direção unitária $u$: $uu^T$. No eixo $x$: $${m([1, 0], [0, 0])}$.`,
            r`**Escala:** $${m(["a", 0], [0, "b"])}$ estica $a$ vezes na horizontal e $b$ na vertical.`,
            r`**Cisalhamento** horizontal: $${m([1, "k"], [0, 1])}$ empurra cada ponto para o lado proporcionalmente à altura.`,
          ],
        },
      ],
    },
    {
      id: "area",
      title: "O que acontece com as áreas",
      blocks: [
        {
          type: "text",
          text: r`Toda figura tem a área multiplicada por $|\det A|$. Rotações e reflexões preservam áreas ($|\det|=1$); cisalhamentos também ($\det=1$), mesmo deformando a figura. Projeções achatam tudo ($\det=0$). O **sinal** do determinante diz se a orientação foi preservada ($+$) ou invertida ($-$, como numa reflexão).`,
        },
        {
          type: "example",
          statement: r`Imagem do triângulo $(0,0)$, $(1,0)$, $(0,1)$ por $A=${m([2, 1], [0, 3])}$. Qual a área?`,
          steps: [
            r`$A(1,0)=(2,0)$ e $A(0,1)=(1,3)$: triângulo $(0,0)$, $(2,0)$, $(1,3)$.`,
            r`Área original $\frac12$, vezes $\det A=6$.`,
          ],
          answer: r`$3$`,
        },
      ],
    },
    {
      id: "composicoes",
      title: "Compondo movimentos",
      blocks: [
        {
          type: "text",
          text: r`Fazer um movimento depois do outro é multiplicar as matrizes, com o **primeiro movimento à direita**. Alguns resultados bonitos:`,
        },
        {
          type: "list",
          items: [
            r`Duas rotações: $R_\alpha R_\beta=R_{\alpha+\beta}$.`,
            r`Duas reflexões em retas que formam um ângulo $\alpha$ dão uma **rotação** de $2\alpha$.`,
            r`Rotação de $180^\circ$ é $-I$: cada ponto vai para o simétrico pela origem.`,
          ],
        },
        {
          type: "example",
          statement: r`Reflita no eixo $x$ e depois na reta $y=x$. Que movimento resulta?`,
          steps: [
            r`$${m([0, 1], [1, 0])}${m([1, 0], [0, -1])}=${m([0, -1], [1, 0])}$.`,
            r`É a rotação de $90^\circ$. As retas formam $45^\circ$, e $2\cdot45^\circ=90^\circ$.`,
          ],
          answer: r`Rotação de $90^\circ$`,
        },
        {
          type: "text",
          text: r`No espaço vale a mesma ideia. A rotação de $\theta$ em torno do eixo $z$ é $${m(["\\cos\\theta", "-\\sin\\theta", 0], ["\\sin\\theta", "\\cos\\theta", 0], [0, 0, 1])}$: gira $x$ e $y$ e deixa $z$ parado.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Matriz da reflexão no eixo $x$.`, r`$e_1$ fica, $e_2$ inverte.`, [r`Colunas $(1,0)$ e $(0,-1)$.`], r`$${m([1, 0], [0, -1])}$`),
      ex(r`Gire $(1,2)$ de $90^\circ$ no sentido anti-horário.`, r`$${m([0, -1], [1, 0])}$.`, [r`$(0\cdot1-1\cdot2,\ 1\cdot1+0\cdot2)$.`], r`$(-2,\ 1)$`),
      ex(r`Matriz da ampliação por $3$ e o efeito nas áreas.`, r`$3I$.`, [r`$\det(3I)=9$.`], r`$${m([3, 0], [0, 3])}$; áreas $\times9$`),
      ex(r`Matriz da projeção no eixo $y$.`, r`$e_1$ vai a zero, $e_2$ fica.`, [r`Colunas $(0,0)$ e $(0,1)$.`], r`$${m([0, 0], [0, 1])}$`),
      ex(r`Cisalhamento horizontal com $k=2$: matriz e imagem de $(1,1)$.`, r`$${m([1, 2], [0, 1])}$.`, [r`$(1+2,\ 1)$.`], r`$${m([1, 2], [0, 1])}$; $(3,1)$`),
    ],
    [
      ex(r`Matriz da rotação de $60^\circ$.`, r`$\cos60^\circ=\frac12$, $\sin60^\circ=\frac{\sqrt3}{2}$.`, [r`Substitua em $R_\theta$.`], r`$${m(["\\frac12", "-\\frac{\\sqrt3}{2}"], ["\\frac{\\sqrt3}{2}", "\\frac12"])}$`),
      ex(r`Reflita na reta $y=x$ e depois gire $90^\circ$. Que movimento resulta?`, r`$R_{90}\cdot S$.`, [r`$${m([0, -1], [1, 0])}${m([0, 1], [1, 0])}=${m([-1, 0], [0, 1])}$.`], r`Reflexão no eixo $y$`),
      ex(r`Qual a área da imagem do quadrado unitário por um cisalhamento?`, r`$\det${m([1, "k"], [0, 1])}$.`, [r`$\det=1$.`], r`$1$ (a área não muda)`),
      ex(r`Projete $(3,1)$ na reta $y=x$.`, r`$uu^T$ com $u=\frac{1}{\sqrt2}(1,1)$, ou a fórmula da projeção.`, [r`$\frac{(3,1)\cdot(1,1)}{2}(1,1)=2(1,1)$.`], r`$(2,2)$`),
      ex(r`Qual a matriz da rotação de $180^\circ$?`, r`$\cos180^\circ=-1$, $\sin180^\circ=0$.`, [r`$${m([-1, 0], [0, -1])}$.`], r`$-I$`),
    ],
    [
      ex(r`Matriz da reflexão na reta $y=-x$.`, r`$e_1$ vai para $(0,-1)$.`, [r`$e_1\mapsto(0,-1)$, $e_2\mapsto(-1,0)$.`], r`$${m([0, -1], [-1, 0])}$`),
      ex(r`Mostre que rotações preservam comprimentos.`, r`$\|R_\theta v\|^2=(R_\theta v)^T(R_\theta v)$ e $R_\theta^TR_\theta=I$.`, [r`$R_\theta^TR_\theta=I$ (as colunas são unitárias e perpendiculares).`, r`$\|R_\theta v\|^2=v^TR_\theta^TR_\theta v=v^Tv=\|v\|^2$.`], r`$\|R_\theta v\|=\|v\|$`),
      ex(r`Reflita no eixo $x$ e depois na reta $y=x$. Qual o movimento resultante?`, r`$S_{y=x}\cdot S_x$.`, [r`$${m([0, 1], [1, 0])}${m([1, 0], [0, -1])}=${m([0, -1], [1, 0])}$.`], r`Rotação de $90^\circ$`),
      ex(r`Matriz da rotação de $90^\circ$ em torno do eixo $z$ em $\mathbb R^3$.`, r`Gire $x,y$ e deixe $z$.`, [r`$e_1\mapsto e_2$, $e_2\mapsto-e_1$, $e_3\mapsto e_3$.`], r`$${m([0, -1, 0], [1, 0, 0], [0, 0, 1])}$`),
      ex(r`Imagem do triângulo $(0,0)$, $(1,0)$, $(0,1)$ por $${m([2, 1], [0, 3])}$ e sua área.`, r`Área $\times|\det|$.`, [r`Vértices $(0,0)$, $(2,0)$, $(1,3)$; área $\frac12\cdot6$.`], r`Área $3$`),
    ],
    [
      ex(r`Matriz da projeção ortogonal na reta $y=2x$.`, r`$uu^T$ com $u=\frac{1}{\sqrt5}(1,2)$.`, [r`$\frac15${m([1, 2], [2, 4])}$.`], r`$\frac15${m([1, 2], [2, 4])}$`),
      ex(r`Entre rotação, reflexão, projeção e cisalhamento, quais são inversíveis?`, r`Olhe os determinantes.`, [r`Rotação ($1$), reflexão ($-1$), cisalhamento ($1$): inversíveis. Projeção ($0$): não.`], r`Todas menos a projeção`),
      ex(r`Encontre a rotação que leva $(3,4)$ em $(5,0)$.`, r`$(3,4)$ faz ângulo $\theta$ com $\cos\theta=\frac35$, $\sin\theta=\frac45$; gire $-\theta$.`, [r`$R_{-\theta}=${m(["\\frac35", "\\frac45"], ["-\\frac45", "\\frac35"])}$.`, r`Confira: $\left(\frac{9+16}{5},\ \frac{-12+12}{5}\right)=(5,0)$ ✓.`], r`$\frac15${m([3, 4], [-4, 3])}$`),
      ex(r`Reflita no eixo $x$ e depois estique o eixo $x$ por $2$. Matriz e efeito na área.`, r`Escala vezes reflexão.`, [r`$${m([2, 0], [0, 1])}${m([1, 0], [0, -1])}=${m([2, 0], [0, -1])}$; $|\det|=2$.`], r`$${m([2, 0], [0, -1])}$; áreas $\times2$, orientação invertida`),
      ex(r`Em $\mathbb R^3$: matrizes da reflexão no plano $z=0$ e da projeção nele.`, r`$z$ troca de sinal / vira zero.`, [r`Reflexão: $\operatorname{diag}(1,1,-1)$. Projeção: $\operatorname{diag}(1,1,0)$.`], r`$${m([1, 0, 0], [0, 1, 0], [0, 0, -1])}$ e $${m([1, 0, 0], [0, 1, 0], [0, 0, 0])}$`),
    ],
  ],
  moreTopics: [],
};
