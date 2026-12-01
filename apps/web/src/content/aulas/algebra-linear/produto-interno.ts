import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const produtoInterno: Lesson = {
  slug: "produto-interno",
  title: "Produto Interno",
  summary: "A generalização do produto escalar: norma, ângulo e ortogonalidade em qualquer espaço.",
  goals: [
    "Conhecer os axiomas e os exemplos principais de produto interno",
    "Calcular normas e ângulos com produtos internos diferentes",
    "Testar ortogonalidade em espaços de polinômios e matrizes",
    "Usar a desigualdade de Cauchy–Schwarz",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição",
      blocks: [
        {
          type: "text",
          text: r`O produto escalar de $\mathbb R^n$ permite medir comprimentos e ângulos. Um **produto interno** é qualquer regra $\langle u,v\rangle$ que dá um número e se comporta como o produto escalar.`,
        },
        {
          type: "formula",
          title: "Axiomas",
          text: r`**Simetria:** $\langle u,v\rangle=\langle v,u\rangle$. **Linearidade:** $\langle u+w,v\rangle=\langle u,v\rangle+\langle w,v\rangle$ e $\langle ku,v\rangle=k\langle u,v\rangle$. **Positividade:** $\langle v,v\rangle>0$ para todo $v\ne0$.`,
        },
        {
          type: "list",
          items: [
            r`**Canônico** em $\mathbb R^n$: $\langle u,v\rangle=u_1v_1+\dots+u_nv_n$.`,
            r`**Com pesos:** $\langle u,v\rangle=2u_1v_1+3u_2v_2$ (pesos positivos).`,
            r`**Funções ou polinômios:** $\langle p,q\rangle=\displaystyle\int_a^bp(x)q(x)\,dx$.`,
            r`**Matrizes:** $\langle A,B\rangle=\operatorname{tr}(A^TB)$, que é a soma dos produtos das entradas na mesma posição.`,
          ],
        },
        {
          type: "warning",
          text: r`A positividade é a que mais falha. $\langle u,v\rangle=u_1v_1-u_2v_2$ não é produto interno: $\langle(0,1),(0,1)\rangle=-1<0$.`,
        },
      ],
    },
    {
      id: "norma-angulo",
      title: "Norma, ângulo e ortogonalidade",
      blocks: [
        {
          type: "formula",
          title: "Definições",
          text: r`$$\|v\|=\sqrt{\langle v,v\rangle},\qquad\cos\theta=\frac{\langle u,v\rangle}{\|u\|\,\|v\|},\qquad u\perp v\iff\langle u,v\rangle=0.$$`,
        },
        {
          type: "example",
          statement: r`Com $\langle p,q\rangle=\int_0^1pq\,dx$, calcule o ângulo entre $1$ e $x$.`,
          steps: [
            r`$\langle1,x\rangle=\int_0^1x\,dx=\frac12$.`,
            r`$\|1\|=1$ e $\|x\|=\sqrt{\int_0^1x^2dx}=\frac{1}{\sqrt3}$.`,
            r`$\cos\theta=\frac{1/2}{1/\sqrt3}=\frac{\sqrt3}{2}$.`,
          ],
          answer: r`$30^\circ$`,
        },
        {
          type: "text",
          text: r`Ortogonalidade depende do produto interno. Com $\int_{-1}^1$, $x$ e $x^2$ são ortogonais ($\int_{-1}^1x^3dx=0$); com $\int_0^1$, não são.`,
        },
      ],
    },
    {
      id: "desigualdades",
      title: "Cauchy–Schwarz e Pitágoras",
      blocks: [
        {
          type: "formula",
          title: "Cauchy–Schwarz",
          text: r`$$|\langle u,v\rangle|\le\|u\|\,\|v\|,$$ com igualdade só quando $u$ e $v$ são paralelos. É ela que garante que o "$\cos\theta$" acima fica entre $-1$ e $1$.`,
        },
        {
          type: "formula",
          title: "Pitágoras",
          text: r`$$u\perp v\iff\|u+v\|^2=\|u\|^2+\|v\|^2.$$ (Expanda $\langle u+v,u+v\rangle$: sobra o termo $2\langle u,v\rangle$.)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\langle(1,2),(3,4)\rangle$ no produto canônico.`, r`$u_1v_1+u_2v_2$.`, [r`$3+8$.`], r`$11$`),
      ex(r`$\|(1,2,2)\|$ no produto canônico.`, r`$\sqrt{1+4+4}$.`, [r`$\sqrt9$.`], r`$3$`),
      ex(r`$(1,1,0)$ e $(1,-1,5)$ são ortogonais?`, r`Produto interno.`, [r`$1-1+0=0$.`], r`Sim`),
      ex(r`Com $\langle p,q\rangle=\int_0^1pq\,dx$, calcule $\langle1,x\rangle$.`, r`$\int_0^1x\,dx$.`, [r`$\frac12$.`], r`$\frac12$`),
      ex(r`No mesmo produto, calcule $\|x\|$.`, r`$\sqrt{\int_0^1x^2dx}$.`, [r`$\sqrt{\frac13}$.`], r`$\frac{1}{\sqrt3}$`),
    ],
    [
      ex(r`Com $\langle u,v\rangle=2u_1v_1+3u_2v_2$, calcule $\langle(1,1),(2,-1)\rangle$.`, r`Use os pesos.`, [r`$2\cdot1\cdot2+3\cdot1\cdot(-1)$.`], r`$1$`),
      ex(r`No mesmo produto, calcule $\|(1,1)\|$.`, r`$\sqrt{2+3}$.`, [r`$\langle(1,1),(1,1)\rangle=5$.`], r`$\sqrt5$`),
      ex(r`Ângulo entre $1$ e $x$ com $\int_0^1$.`, r`$\cos\theta=\frac{\langle1,x\rangle}{\|1\|\|x\|}$.`, [r`$\frac{1/2}{1\cdot1/\sqrt3}=\frac{\sqrt3}{2}$.`], r`$30^\circ$`),
      ex(r`Com $\langle A,B\rangle=\operatorname{tr}(A^TB)$, calcule $\langle${m([1, 2], [0, 1])},${m([1, 0], [1, 1])}\rangle$.`, r`Soma dos produtos das entradas na mesma posição.`, [r`$1\cdot1+2\cdot0+0\cdot1+1\cdot1$.`], r`$2$`),
      ex(r`$\langle u,v\rangle=u_1v_1-u_2v_2$ é produto interno?`, r`Positividade.`, [r`$\langle(0,1),(0,1)\rangle=-1$.`], r`Não`),
    ],
    [
      ex(r`Com $\langle u,v\rangle=2u_1v_1+u_2v_2$, para qual $k$ os vetores $(1,k)$ e $(k,4)$ são ortogonais?`, r`Produto interno com pesos.`, [r`$2k+4k=6k=0$.`], r`$k=0$`),
      ex(r`Com $\int_{-1}^1$, mostre que $x$ e $x^2$ são ortogonais.`, r`Função ímpar num intervalo simétrico.`, [r`$\int_{-1}^1x^3dx=0$.`], r`São ortogonais`),
      ex(r`Com $\int_0^1$, ache $c$ tal que $x-c$ seja ortogonal a $1$.`, r`$\int_0^1(x-c)\,dx=0$.`, [r`$\frac12-c=0$.`], r`$c=\frac12$`),
      ex(r`Confira Cauchy–Schwarz para $(1,2,3)$ e $(4,5,6)$.`, r`Compare $|u\cdot v|$ com $\|u\|\|v\|$.`, [r`$u\cdot v=32$; $\|u\|\|v\|=\sqrt{14}\sqrt{77}=\sqrt{1078}\approx32{,}8$.`], r`$32\le32{,}8$ ✓`),
      ex(r`$\langle u,v\rangle=u_1v_1+u_1v_2+u_2v_1+2u_2v_2$ é produto interno?`, r`É $u^TMv$ com $M=${m([1, 1], [1, 2])}$; veja se $\langle v,v\rangle>0$.`, [r`$\langle v,v\rangle=v_1^2+2v_1v_2+2v_2^2=(v_1+v_2)^2+v_2^2>0$ para $v\ne0$.`, r`Simetria e linearidade valem porque $M$ é simétrica.`], r`Sim`),
    ],
    [
      ex(r`Mostre: $\|u+v\|^2=\|u\|^2+\|v\|^2\iff u\perp v$.`, r`Expanda $\langle u+v,u+v\rangle$.`, [r`$\|u+v\|^2=\|u\|^2+2\langle u,v\rangle+\|v\|^2$.`], r`Igualdade $\iff\langle u,v\rangle=0$`),
      ex(r`Mostre a identidade de polarização: $\langle u,v\rangle=\frac14\left(\|u+v\|^2-\|u-v\|^2\right)$.`, r`Expanda os dois quadrados.`, [r`A diferença é $4\langle u,v\rangle$.`], r`Vale em qualquer produto interno`),
      ex(r`Para quais $a$ a regra $\langle u,v\rangle=u_1v_1+a\,u_2v_2$ é produto interno?`, r`Positividade com $v=(0,1)$.`, [r`$\langle(0,1),(0,1)\rangle=a$ precisa ser $>0$; com $a>0$ todos os axiomas valem.`], r`$a>0$`),
      ex(r`Normalize $x$ com $\langle p,q\rangle=\int_0^1pq\,dx$.`, r`Divida pela norma $\frac{1}{\sqrt3}$.`, [r`$\frac{x}{1/\sqrt3}$.`], r`$\sqrt3\,x$`),
      ex(r`Ache todos os vetores ortogonais a $(1,1,1)$ e a $(1,-1,0)$.`, r`Produto vetorial.`, [r`$(1,1,1)\times(1,-1,0)=(1,1,-2)$.`], r`$\operatorname{span}\{(1,1,-2)\}$`),
    ],
  ],
  moreTopics: [],
};

export const basesOrtogonais: Lesson = {
  slug: "bases-ortogonais-e-ortonormais",
  title: "Bases Ortogonais e Ortonormais",
  summary: "Coordenadas sem sistema, o processo de Gram–Schmidt e matrizes ortogonais.",
  goals: [
    "Reconhecer conjuntos ortogonais e ortonormais",
    "Calcular coordenadas com produtos internos",
    "Aplicar Gram–Schmidt",
    "Usar as propriedades das matrizes ortogonais",
  ],
  sections: [
    {
      id: "definicao",
      title: "Por que bases ortogonais",
      blocks: [
        {
          type: "text",
          text: r`Uma base é **ortogonal** se seus vetores são dois a dois ortogonais, e **ortonormal** se, além disso, todos têm norma $1$. Todo conjunto ortogonal de vetores não nulos é automaticamente LI.`,
        },
        {
          type: "formula",
          title: "Coordenadas numa base ortogonal",
          text: r`Se $\{v_1,\dots,v_n\}$ é base ortogonal, $$v=\sum_i\frac{\langle v,v_i\rangle}{\langle v_i,v_i\rangle}v_i.$$ Numa ortonormal, o coeficiente é só $\langle v,v_i\rangle$. **Não precisa resolver sistema.**`,
        },
        {
          type: "example",
          statement: r`Coordenadas de $(1,2,3)$ na base ortogonal $\{(1,1,0),(1,-1,0),(0,0,1)\}$.`,
          steps: [
            r`$\frac{3}{2}$, $\frac{-1}{2}$ e $\frac31$.`,
          ],
          answer: r`$\left(\frac32,-\frac12,3\right)$`,
        },
      ],
    },
    {
      id: "gram-schmidt",
      title: "Gram–Schmidt",
      blocks: [
        {
          type: "text",
          text: r`Gram–Schmidt transforma qualquer base numa base ortogonal **do mesmo espaço**. A ideia: de cada vetor novo, tire a "sombra" (projeção) nos que já foram ortogonalizados.`,
        },
        {
          type: "formula",
          title: "Processo",
          text: r`$$u_1=v_1,\qquad u_2=v_2-\frac{\langle v_2,u_1\rangle}{\langle u_1,u_1\rangle}u_1,\qquad u_3=v_3-\frac{\langle v_3,u_1\rangle}{\langle u_1,u_1\rangle}u_1-\frac{\langle v_3,u_2\rangle}{\langle u_2,u_2\rangle}u_2,\ \dots$$ No fim, divida cada $u_i$ pela norma para ter uma base ortonormal.`,
        },
        {
          type: "example",
          statement: r`Ortogonalize $\{(1,1,0),(1,0,1)\}$.`,
          steps: [
            r`$u_1=(1,1,0)$.`,
            r`$\langle v_2,u_1\rangle=1$, $\langle u_1,u_1\rangle=2$: $u_2=(1,0,1)-\frac12(1,1,0)=\left(\frac12,-\frac12,1\right)$.`,
            r`Pode multiplicar por $2$ para tirar frações: $(1,-1,2)$. Confira: $(1,1,0)\cdot(1,-1,2)=0$ ✓.`,
          ],
          answer: r`$\{(1,1,0),\ (1,-1,2)\}$`,
        },
        {
          type: "warning",
          text: r`Na fórmula de $u_3$, projete sobre os $u$'s (já ortogonais), não sobre os $v$'s originais.`,
        },
      ],
    },
    {
      id: "matrizes-ortogonais",
      title: "Matrizes ortogonais",
      blocks: [
        {
          type: "formula",
          title: "Definição",
          text: r`$Q$ é **ortogonal** se suas colunas formam uma base ortonormal, o que é o mesmo que $Q^TQ=I$, ou $Q^{-1}=Q^T$.`,
        },
        {
          type: "list",
          items: [
            r`Preservam produto interno e norma: $\|Qx\|=\|x\|$. Rotações e reflexões são ortogonais.`,
            r`$\det Q=\pm1$.`,
            r`Produto e inversa de ortogonais são ortogonais.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\{(1,1),(1,-1)\}$ é ortogonal? E a versão ortonormal?`, r`Produto escalar e normas.`, [r`$1-1=0$; normas $\sqrt2$.`], r`Sim; $\left\{\frac{(1,1)}{\sqrt2},\frac{(1,-1)}{\sqrt2}\right\}$`),
      ex(r`Coordenadas de $(3,1)$ na base ortonormal $\left\{\frac{(1,1)}{\sqrt2},\frac{(1,-1)}{\sqrt2}\right\}$.`, r`$\langle v,u_i\rangle$.`, [r`$\frac{4}{\sqrt2}=2\sqrt2$ e $\frac{2}{\sqrt2}=\sqrt2$.`], r`$(2\sqrt2,\ \sqrt2)$`),
      ex(r`$${m([0, 1], [1, 0])}$ é ortogonal?`, r`$Q^TQ$.`, [r`$Q^TQ=Q^2=I$.`], r`Sim`),
      ex(r`Normalize $(2,2,1)$.`, r`Norma $3$.`, [r`$\sqrt{4+4+1}=3$.`], r`$\frac13(2,2,1)$`),
      ex(r`Um conjunto ortogonal de vetores não nulos é sempre LI?`, r`Faça o produto interno de $\sum a_iv_i=0$ com $v_j$.`, [r`$\langle\sum a_iv_i,v_j\rangle=a_j\|v_j\|^2=0\Rightarrow a_j=0$.`], r`Sim`),
    ],
    [
      ex(r`Coordenadas de $(1,2,3)$ na base $\{(1,1,0),(1,-1,0),(0,0,1)\}$.`, r`Base ortogonal: $\frac{\langle v,v_i\rangle}{\langle v_i,v_i\rangle}$.`, [r`$\frac32$, $-\frac12$, $3$.`], r`$\left(\frac32,-\frac12,3\right)$`),
      ex(r`Gram–Schmidt em $\{(1,1),(1,0)\}$; dê a base ortonormal.`, r`$u_2=v_2-\frac{\langle v_2,u_1\rangle}{\langle u_1,u_1\rangle}u_1$.`, [r`$u_2=(1,0)-\frac12(1,1)=\left(\frac12,-\frac12\right)$.`], r`$\left\{\frac{(1,1)}{\sqrt2},\frac{(1,-1)}{\sqrt2}\right\}$`),
      ex(r`Gram–Schmidt em $\{(1,1,0),(1,0,1)\}$.`, r`Igual ao exemplo.`, [r`$u_2=\left(\frac12,-\frac12,1\right)\sim(1,-1,2)$.`], r`$\{(1,1,0),(1,-1,2)\}$`),
      ex(r`Confira que $Q=\frac{1}{\sqrt2}${m([1, 1], [1, -1])}$ é ortogonal.`, r`$Q^TQ$.`, [r`$Q^T=Q$ e $Q^2=\frac12${m([2, 0], [0, 2])}=I$.`], r`É ortogonal`),
      ex(r`Se $Q$ é ortogonal, quem é $Q^{-1}$?`, r`$Q^TQ=I$.`, [r`$Q^T$ é a inversa.`], r`$Q^{-1}=Q^T$`),
    ],
    [
      ex(r`Gram–Schmidt em $\{(1,1,1),(1,1,0),(1,0,0)\}$.`, r`Três passos.`, [r`$u_1=(1,1,1)$; $u_2=(1,1,0)-\frac23(1,1,1)=\frac13(1,1,-2)\sim(1,1,-2)$.`, r`$u_3=(1,0,0)-\frac13(1,1,1)-\frac16(1,1,-2)=\left(\frac12,-\frac12,0\right)\sim(1,-1,0)$.`], r`$\{(1,1,1),(1,1,-2),(1,-1,0)\}$`),
      ex(r`Base ortonormal do plano $x+y+z=0$.`, r`Dois vetores do plano, ortogonalize, normalize.`, [r`$(1,-1,0)$ está no plano; outro perpendicular a ele no plano: $(1,1,-2)$.`], r`$\left\{\frac{(1,-1,0)}{\sqrt2},\frac{(1,1,-2)}{\sqrt6}\right\}$`),
      ex(r`Gram–Schmidt em $\{1,x\}$ com $\int_0^1$.`, r`$u_2=x-\frac{\langle x,1\rangle}{\langle1,1\rangle}1$.`, [r`$\langle x,1\rangle=\frac12$, $\langle1,1\rangle=1$.`], r`$\left\{1,\ x-\frac12\right\}$`),
      ex(r`Mostre que o determinante de uma matriz ortogonal é $\pm1$.`, r`$\det(Q^TQ)=\det I$.`, [r`$(\det Q)^2=1$.`], r`$\det Q=\pm1$`),
      ex(r`Ache $a,b$ para que $\frac13${m([1, 2, 2], [2, "a", -2], [2, -2, "b"])}$ seja ortogonal.`, r`Colunas ortogonais entre si.`, [r`$c_1\cdot c_2=2+2a-4=0\Rightarrow a=1$; $c_1\cdot c_3=2-4+2b=0\Rightarrow b=1$.`, r`Confira: $c_2\cdot c_3=4-2-2=0$ e todas as colunas têm norma $1$.`], r`$a=1$, $b=1$`),
    ],
    [
      ex(r`Mostre que matrizes ortogonais preservam normas.`, r`$\|Qx\|^2=(Qx)^T(Qx)$.`, [r`$x^TQ^TQx=x^Tx$.`], r`$\|Qx\|=\|x\|$`),
      ex(r`Com $\langle f,g\rangle=\int_{-\pi}^{\pi}fg\,dx$, mostre que $\sin x$ e $\cos x$ são ortogonais.`, r`$\sin x\cos x=\frac12\sin2x$.`, [r`$\frac12\int_{-\pi}^{\pi}\sin2x\,dx=0$ (função ímpar).`], r`São ortogonais`),
      ex(r`Se $\{u_1,\dots,u_n\}$ é ortonormal, mostre que $\left\|\sum c_iu_i\right\|^2=\sum c_i^2$.`, r`Expanda; os termos cruzados zeram.`, [r`$\langle\sum c_iu_i,\sum c_ju_j\rangle=\sum c_ic_j\langle u_i,u_j\rangle=\sum c_i^2$.`], r`Vale (identidade de Parseval)`),
      ex(r`Gram–Schmidt em $\{1,x,x^2\}$ com $\int_{-1}^1$.`, r`$1$ e $x$ já são ortogonais.`, [r`$\langle x^2,1\rangle=\frac23$, $\langle1,1\rangle=2$, $\langle x^2,x\rangle=0$.`, r`$u_3=x^2-\frac{2/3}{2}\cdot1=x^2-\frac13$.`], r`$\left\{1,\ x,\ x^2-\frac13\right\}$`),
      ex(r`Mostre que o produto de duas matrizes ortogonais é ortogonal.`, r`$(Q_1Q_2)^T(Q_1Q_2)$.`, [r`$Q_2^TQ_1^TQ_1Q_2=Q_2^TQ_2=I$.`], r`É ortogonal`),
    ],
  ],
  moreTopics: [],
};

export const complementoOrtogonal: Lesson = {
  slug: "complemento-ortogonal",
  title: "Complemento Ortogonal",
  summary: "O subespaço de tudo que é perpendicular a W, e a ligação com núcleo e imagem.",
  goals: [
    "Calcular W⊥ a partir de geradores ou equações",
    "Usar dim W + dim W⊥ = n",
    "Decompor um vetor em parte de W mais parte de W⊥",
    "Relacionar N(A) e C(Aᵀ)",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição e cálculo",
      blocks: [
        {
          type: "formula",
          title: "Complemento ortogonal",
          text: r`$$W^\perp=\{v:\ \langle v,w\rangle=0\text{ para todo }w\in W\}.$$ Basta ser ortogonal aos **geradores** de $W$.`,
        },
        {
          type: "text",
          text: r`Na prática: se $W=\operatorname{span}\{w_1,\dots,w_k\}$, monte a matriz cujas **linhas** são os $w_i$. Então $W^\perp$ é o **núcleo** dessa matriz. No sentido contrário, se $W$ é dado por equações $a\cdot x=0$, os vetores de coeficientes $a$ geram $W^\perp$.`,
        },
        {
          type: "example",
          statement: r`$W^\perp$ para $W=\operatorname{span}\{(1,1,0),(0,1,1)\}$.`,
          steps: [r`$x+y=0$ e $y+z=0$: $(t,-t,t)$.`],
          answer: r`$W^\perp=\operatorname{span}\{(1,-1,1)\}$`,
        },
      ],
    },
    {
      id: "propriedades",
      title: "Propriedades",
      blocks: [
        {
          type: "list",
          items: [
            r`$\dim W+\dim W^\perp=n$ e $W\cap W^\perp=\{0\}$: então $\mathbb R^n=W\oplus W^\perp$.`,
            r`$(W^\perp)^\perp=W$.`,
            r`Se $U\subseteq W$, então $W^\perp\subseteq U^\perp$.`,
            r`Em $\mathbb R^3$: o complemento de um plano pela origem é a reta normal, e vice-versa.`,
          ],
        },
        {
          type: "text",
          text: r`Como $\mathbb R^n=W\oplus W^\perp$, todo vetor se escreve de forma única como $v=w+w^\perp$. A parte $w$ é a **projeção ortogonal** de $v$ em $W$ (assunto da próxima aula).`,
        },
      ],
    },
    {
      id: "matrizes",
      title: "Os quatro subespaços",
      blocks: [
        {
          type: "formula",
          title: "Núcleo e imagem são complementos",
          text: r`$$N(A)=C(A^T)^\perp\qquad\text{e}\qquad N(A^T)=C(A)^\perp.$$ O núcleo de $A$ é ortogonal às linhas de $A$ (cada equação de $Ax=0$ diz "$x$ é ortogonal a uma linha").`,
        },
        {
          type: "text",
          text: r`Consequência prática: $Ax=b$ tem solução $\iff b\in C(A)\iff b$ é ortogonal a todo vetor de $N(A^T)$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$W=\operatorname{span}\{(1,0)\}$ em $\mathbb R^2$. Quem é $W^\perp$?`, r`Perpendicular ao eixo $x$.`, [r`$x=0$.`], r`$\operatorname{span}\{(0,1)\}$`),
      ex(r`$W$ é o eixo $z$ em $\mathbb R^3$. Quem é $W^\perp$?`, r`$z=0$.`, [r`Ortogonal a $(0,0,1)$: $z=0$.`], r`O plano $z=0$`),
      ex(r`$W$ é o plano $x+y+z=0$. Quem é $W^\perp$?`, r`O vetor normal.`, [r`Gerado pelos coeficientes da equação.`], r`$\operatorname{span}\{(1,1,1)\}$`),
      ex(r`$\dim W=2$ em $\mathbb R^5$. Quanto vale $\dim W^\perp$?`, r`$\dim W+\dim W^\perp=n$.`, [r`$5-2$.`], r`$3$`),
      ex(r`Quem é $\{0\}^\perp$?`, r`Todo vetor é ortogonal ao zero.`, [r`$\langle v,0\rangle=0$.`], r`O espaço inteiro`),
    ],
    [
      ex(r`$W^\perp$ para $W=\operatorname{span}\{(1,2,3)\}$.`, r`$x+2y+3z=0$.`, [r`$x=-2y-3z$: $y(-2,1,0)+z(-3,0,1)$.`], r`Plano $x+2y+3z=0$, base $\{(-2,1,0),(-3,0,1)\}$`),
      ex(r`$W^\perp$ para $W=\operatorname{span}\{(1,1,0),(0,1,1)\}$.`, r`Núcleo da matriz com essas linhas.`, [r`$x+y=0$, $y+z=0$.`], r`$\operatorname{span}\{(1,-1,1)\}$`),
      ex(r`$W^\perp$ para $W=\operatorname{span}\{(1,0,1,0),(0,1,0,1)\}$ em $\mathbb R^4$.`, r`$x+z=0$, $y+w=0$.`, [r`$(a,b,-a,-b)$.`], r`$\operatorname{span}\{(1,0,-1,0),(0,1,0,-1)\}$`),
      ex(r`Confira que $N(A)\perp C(A^T)$ para $A=${m([1, 2], [2, 4])}$.`, r`Núcleo e linhas.`, [r`$N(A)=\operatorname{span}\{(-2,1)\}$, linhas geram $\operatorname{span}\{(1,2)\}$; $(-2,1)\cdot(1,2)=0$ ✓.`], r`Confere`),
      ex(r`$W=\{(x,y,z):\ x=y\}$. Quem é $W^\perp$?`, r`Equação $x-y=0$.`, [r`Coeficientes $(1,-1,0)$.`], r`$\operatorname{span}\{(1,-1,0)\}$`),
    ],
    [
      ex(r`$W^\perp$ para $W=\operatorname{span}\{(1,1,1,1),(1,-1,1,-1)\}$.`, r`Some e subtraia as equações.`, [r`$x+z=0$ e $y+w=0$.`], r`$\operatorname{span}\{(1,0,-1,0),(0,1,0,-1)\}$`),
      ex(r`Decomponha $v=(1,2,3)$ como $w+w^\perp$, com $W=\operatorname{span}\{(1,1,1)\}$.`, r`$w$ é a projeção sobre $(1,1,1)$.`, [r`$w=\frac63(1,1,1)=(2,2,2)$; $w^\perp=v-w$.`], r`$(2,2,2)+(-1,0,1)$`),
      ex(r`Em $P_2$ com $\int_0^1$, $W=\operatorname{span}\{1\}$. Dê uma base de $W^\perp$.`, r`$W^\perp=\{p:\ \int_0^1p=0\}$.`, [r`$\int_0^1\left(x-\frac12\right)=0$ e $\int_0^1\left(x^2-\frac13\right)=0$; $\dim W^\perp=3-1=2$.`], r`$\left\{x-\frac12,\ x^2-\frac13\right\}$`),
      ex(r`Confira $(W^\perp)^\perp=W$ para $W=\operatorname{span}\{(1,2)\}$.`, r`Calcule os dois complementos.`, [r`$W^\perp=\operatorname{span}\{(-2,1)\}$; o perpendicular a ele é $\operatorname{span}\{(1,2)\}$.`], r`Confere`),
      ex(r`$W=\{x+y=0,\ y-z=0\}$. Encontre $W^\perp$.`, r`É gerado pelos vetores de coeficientes.`, [r`$W^\perp=\operatorname{span}\{(1,1,0),(0,1,-1)\}$, que é o plano $x-y-z=0$.`], r`$\operatorname{span}\{(1,1,0),(0,1,-1)\}$`),
    ],
    [
      ex(r`Mostre que $W\cap W^\perp=\{0\}$.`, r`Um vetor nos dois é ortogonal a si mesmo.`, [r`$\langle v,v\rangle=0\Rightarrow v=0$.`], r`Só o zero`),
      ex(r`Se $U\subseteq W$, mostre que $W^\perp\subseteq U^\perp$.`, r`Ser ortogonal a tudo de $W$ inclui $U$.`, [r`$v\perp W\Rightarrow v\perp U$.`], r`Vale`),
      ex(r`Em $M_{2\times2}$ com $\operatorname{tr}(A^TB)$, mostre que o complemento das simétricas são as antissimétricas.`, r`Calcule $\langle S,K\rangle$ com $S$ simétrica e $K$ antissimétrica.`, [r`$\operatorname{tr}(S^TK)=\operatorname{tr}(SK)$; e $\operatorname{tr}(SK)=\operatorname{tr}((SK)^T)=\operatorname{tr}(K^TS)=-\operatorname{tr}(KS)=-\operatorname{tr}(SK)$, logo é $0$.`, r`Dimensões: $3+1=4$.`], r`Antissimétricas`),
      ex(r`Mostre que $N(A^T)=C(A)^\perp$.`, r`$A^Ty=0$ diz que $y$ é ortogonal a cada coluna de $A$.`, [r`$y\in N(A^T)\iff$ $y\cdot(\text{coluna }j)=0$ para todo $j\iff y\perp C(A)$.`], r`Vale`),
      ex(r`Com $A=${m([1, 2], [2, 4], [3, 6])}$, o sistema $Ax=(1,1,-1)$ tem solução?`, r`$b$ precisa ser ortogonal a $N(A^T)$.`, [r`$N(A^T)$: $x+2y+3z=0$, com base $(-2,1,0)$, $(-3,0,1)$.`, r`$b\cdot(-2,1,0)=-2+1=-1\ne0$.`], r`Não`),
    ],
  ],
  moreTopics: [],
};

export const projecaoReflexao: Lesson = {
  slug: "projecao-e-reflexao-ortogonais",
  title: "Projeção e Reflexão Ortogonais",
  summary: "Projetar em retas e subespaços, a matriz de projeção, distâncias e reflexões.",
  goals: [
    "Projetar sobre retas e sobre subespaços",
    "Montar a matriz de projeção",
    "Calcular distâncias a subespaços",
    "Obter reflexões a partir de projeções",
  ],
  sections: [
    {
      id: "reta",
      title: "Projeção sobre uma reta",
      blocks: [
        {
          type: "formula",
          title: "Fórmula",
          text: r`$$\operatorname{proj}_{u}v=\frac{\langle v,u\rangle}{\langle u,u\rangle}u,\qquad P=\frac{uu^T}{u^Tu}\ \ \text{(matriz)}.$$ O resto $v-\operatorname{proj}_uv$ é ortogonal a $u$.`,
        },
        {
          type: "example",
          statement: r`Matriz de projeção na reta gerada por $(1,2)$.`,
          steps: [r`$uu^T=${m([1, 2], [2, 4])}$, $u^Tu=5$.`],
          answer: r`$\frac15${m([1, 2], [2, 4])}$`,
        },
      ],
    },
    {
      id: "subespaco",
      title: "Projeção sobre um subespaço",
      blocks: [
        {
          type: "list",
          items: [
            r`**Com base ortogonal** $\{u_1,\dots,u_k\}$ de $W$: some as projeções em cada $u_i$.`,
            r`**Com o complemento:** se $W^\perp$ é uma reta (como um plano em $\mathbb R^3$), $\operatorname{proj}_Wv=v-\operatorname{proj}_nv$, com $n$ normal.`,
            r`**Fórmula geral:** se as colunas de $A$ formam uma base de $W$, $P=A(A^TA)^{-1}A^T$.`,
          ],
        },
        {
          type: "example",
          statement: r`Projete $v=(1,2,3)$ no plano $x+y+z=0$.`,
          steps: [
            r`Normal $n=(1,1,1)$; $\operatorname{proj}_nv=\frac63(1,1,1)=(2,2,2)$.`,
            r`$\operatorname{proj}_Wv=(1,2,3)-(2,2,2)$.`,
          ],
          answer: r`$(-1,0,1)$`,
        },
        {
          type: "formula",
          title: "Distância",
          text: r`$d(v,W)=\|v-\operatorname{proj}_Wv\|$: a projeção é o ponto de $W$ **mais próximo** de $v$.`,
        },
        {
          type: "text",
          text: r`Toda matriz de projeção ortogonal satisfaz $P^2=P$ (projetar duas vezes não muda nada) e $P^T=P$. Seus autovalores são $1$ (vetores de $W$) e $0$ (vetores de $W^\perp$).`,
        },
      ],
    },
    {
      id: "reflexao",
      title: "Reflexão",
      blocks: [
        {
          type: "formula",
          title: "Reflexão em W",
          text: r`$$R=2P-I,\qquad R(v)=v-2\operatorname{proj}_{W^\perp}v.$$ A parte em $W$ fica, a parte em $W^\perp$ troca de sinal. $R^2=I$ e os autovalores são $\pm1$.`,
        },
        {
          type: "example",
          statement: r`Reflita $(1,2,3)$ no plano $x+y+z=0$.`,
          steps: [r`$\operatorname{proj}_nv=(2,2,2)$; $v-2(2,2,2)$.`],
          answer: r`$(-3,-2,-1)$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Projete $(3,4)$ no eixo $x$.`, r`Zere a segunda coordenada.`, [r`$\frac{3}{1}(1,0)$.`], r`$(3,0)$`),
      ex(r`Projete $(1,2)$ na reta gerada por $(1,1)$.`, r`$\frac{v\cdot u}{u\cdot u}u$.`, [r`$\frac32(1,1)$.`], r`$\left(\frac32,\frac32\right)$`),
      ex(r`Reflita $(1,2)$ no eixo $x$.`, r`Troca o sinal de $y$.`, [r`$(1,-2)$.`], r`$(1,-2)$`),
      ex(r`Matriz de projeção no eixo $x$.`, r`$uu^T$ com $u=(1,0)$.`, [r`$${m([1, 0], [0, 0])}$.`], r`$${m([1, 0], [0, 0])}$`),
      ex(r`Distância de $(3,4)$ ao eixo $x$.`, r`$\|v-\operatorname{proj}v\|$.`, [r`$\|(0,4)\|$.`], r`$4$`),
    ],
    [
      ex(r`Matriz de projeção na reta gerada por $(1,2)$.`, r`$\frac{uu^T}{u^Tu}$.`, [r`$\frac15${m([1, 2], [2, 4])}$.`], r`$\frac15${m([1, 2], [2, 4])}$`),
      ex(r`Matriz de reflexão na mesma reta.`, r`$2P-I$.`, [r`$\frac25${m([1, 2], [2, 4])}-I$.`], r`$\frac15${m([-3, 4], [4, 3])}$`),
      ex(r`Projete $(1,2,3)$ no plano $z=0$.`, r`Zere $z$.`, [r`$(1,2,0)$.`], r`$(1,2,0)$`),
      ex(r`Projete $(1,2,3)$ no plano $x+y+z=0$.`, r`Tire a componente normal.`, [r`$(1,2,3)-(2,2,2)$.`], r`$(-1,0,1)$`),
      ex(r`Reflita $(1,2,3)$ no plano $x+y+z=0$.`, r`$v-2\operatorname{proj}_nv$.`, [r`$(1,2,3)-(4,4,4)$.`], r`$(-3,-2,-1)$`),
    ],
    [
      ex(r`Matriz de projeção no plano $x+y+z=0$.`, r`$I-\frac{nn^T}{n^Tn}$.`, [r`$I-\frac13${m([1, 1, 1], [1, 1, 1], [1, 1, 1])}$.`], r`$\frac13${m([2, -1, -1], [-1, 2, -1], [-1, -1, 2])}$`),
      ex(r`Distância de $(1,2,3)$ ao plano $x+y+z=0$.`, r`$\|\operatorname{proj}_nv\|$.`, [r`$\|(2,2,2)\|=2\sqrt3$. (Pela fórmula de ponto a plano: $\frac{6}{\sqrt3}$, igual.)`], r`$2\sqrt3$`),
      ex(r`Projete $(1,2,3)$ em $W=\operatorname{span}\{(1,0,1),(0,1,0)\}$.`, r`A base já é ortogonal: some as projeções.`, [r`Em $(1,0,1)$: $\frac42(1,0,1)=(2,0,2)$. Em $(0,1,0)$: $(0,2,0)$.`], r`$(2,2,2)$`),
      ex(r`Confira $P^2=P$ para $P=\frac15${m([1, 2], [2, 4])}$.`, r`Multiplique.`, [r`$\frac{1}{25}${m([5, 10], [10, 20])}=\frac15${m([1, 2], [2, 4])}$.`], r`$P^2=P$ ✓`),
      ex(r`Distância de $(1,2,3)$ ao $W$ do exercício 13.`, r`$\|v-\operatorname{proj}_Wv\|$.`, [r`$\|(-1,0,1)\|$.`], r`$\sqrt2$`),
    ],
    [
      ex(r`Mostre que $R=2P-I$ satisfaz $R^2=I$ (com $P^2=P$).`, r`Expanda.`, [r`$(2P-I)^2=4P^2-4P+I=4P-4P+I$.`], r`$R^2=I$`),
      ex(r`Com $\int_0^1$, projete $x^2$ em $\operatorname{span}\{1,x\}$.`, r`Use a base ortogonal $\{1,\ x-\frac12\}$.`, [r`Coeficiente de $1$: $\frac{\langle x^2,1\rangle}{\langle1,1\rangle}=\frac13$.`, r`Coeficiente de $x-\frac12$: $\frac{1/4-1/6}{1/12}=1$.`, r`$\frac13+x-\frac12$.`], r`$x-\frac16$`),
      ex(r`Quais os autovalores de uma projeção ortogonal? E de uma reflexão?`, r`O que acontece com vetores de $W$ e de $W^\perp$?`, [r`Projeção: $W\mapsto$ ele mesmo ($1$), $W^\perp\mapsto0$ ($0$).`, r`Reflexão: $W\mapsto$ ele mesmo ($1$), $W^\perp\mapsto$ oposto ($-1$).`], r`Projeção: $0$ e $1$. Reflexão: $1$ e $-1$`),
      ex(r`Matriz de projeção em $C(A)$, com $A=${m([1, 0], [1, 1], [0, 1])}$.`, r`$A(A^TA)^{-1}A^T$.`, [r`$A^TA=${m([2, 1], [1, 2])}$, inversa $\frac13${m([2, -1], [-1, 2])}$.`, r`$C(A)$ é o plano $x-y+z=0$, então também $P=I-\frac13nn^T$ com $n=(1,-1,1)$.`], r`$\frac13${m([2, 1, -1], [1, 2, 1], [-1, 1, 2])}$`),
      ex(r`Reflita o ponto $(2,0)$ na reta $y=x$.`, r`A reflexão em $y=x$ troca as coordenadas.`, [r`$${m([0, 1], [1, 0])}(2,0)$.`], r`$(0,2)$`),
    ],
  ],
  moreTopics: [],
};

export const minimosQuadrados: Lesson = {
  slug: "minimos-quadrados",
  title: "Mínimos Quadrados",
  summary: "A melhor solução de um sistema sem solução e o ajuste de retas a dados.",
  goals: [
    "Entender o que é a solução de mínimos quadrados",
    "Resolver as equações normais AᵀAx̂ = Aᵀb",
    "Ajustar retas e parábolas a pontos",
    "Calcular o erro e conferir que o resíduo é ortogonal",
  ],
  sections: [
    {
      id: "ideia",
      title: "A melhor solução possível",
      blocks: [
        {
          type: "text",
          text: r`Quando $Ax=b$ não tem solução ($b\notin C(A)$), dá para procurar o $\hat x$ que deixa $A\hat x$ **o mais perto possível** de $b$, ou seja, que minimiza $\|b-A\hat x\|^2$ (a soma dos quadrados dos erros, daí o nome).`,
        },
        {
          type: "text",
          text: r`Pela aula anterior, o ponto de $C(A)$ mais perto de $b$ é a projeção de $b$. Então $A\hat x=\operatorname{proj}_{C(A)}b$, e o resíduo $b-A\hat x$ é ortogonal a $C(A)$, isto é, $A^T(b-A\hat x)=0$.`,
        },
        {
          type: "formula",
          title: "Equações normais",
          text: r`$$A^TA\,\hat x=A^Tb.$$ Se as colunas de $A$ são LI, $A^TA$ é inversível e $\hat x$ é único.`,
        },
      ],
    },
    {
      id: "retas",
      title: "Ajuste de reta",
      blocks: [
        {
          type: "text",
          text: r`Para ajustar $y=a+bx$ a pontos $(x_1,y_1),\dots,(x_m,y_m)$, cada ponto dá uma equação $a+bx_i=y_i$. A matriz tem uma coluna de $1$'s e uma coluna com os $x_i$.`,
        },
        {
          type: "example",
          statement: r`Reta de mínimos quadrados por $(0,1)$, $(1,2)$, $(2,4)$.`,
          steps: [
            r`$A=${m([1, 0], [1, 1], [1, 2])}$, $b=(1,2,4)$.`,
            r`$A^TA=${m([3, 3], [3, 5])}$, $A^Tb=(7,10)$.`,
            r`$3a+3b=7$ e $3a+5b=10$: $b=\frac32$, $a=\frac56$.`,
          ],
          answer: r`$y=\frac56+\frac32x$`,
        },
        {
          type: "warning",
          text: r`Não resolva só duas das equações originais: isso dá uma reta que passa exatamente por dois pontos e ignora os outros. Os mínimos quadrados usam **todos** os pontos ao mesmo tempo.`,
        },
      ],
    },
    {
      id: "conferir",
      title: "Conferindo o resultado",
      blocks: [
        {
          type: "text",
          text: r`O resíduo $e=b-A\hat x$ tem que ser ortogonal a cada coluna de $A$. Num ajuste de reta, isso quer dizer que **a soma dos erros é zero** e que a soma dos erros vezes $x_i$ também é zero. É um ótimo teste para achar erros de conta.`,
        },
        {
          type: "text",
          text: r`O mesmo método ajusta parábolas ($y=a+bx+cx^2$, com uma coluna de $x_i^2$) e, tomando logaritmos, exponenciais ($y=Ce^{kx}\Rightarrow\ln y=\ln C+kx$).`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quais são as equações normais de $Ax=b$?`, r`Resíduo ortogonal às colunas.`, [r`$A^T(b-A\hat x)=0$.`], r`$A^TA\hat x=A^Tb$`),
      ex(r`Solução de mínimos quadrados de $x=1$, $x=3$.`, r`$A=(1,1)^T$.`, [r`$A^TA=2$, $A^Tb=4$.`], r`$\hat x=2$ (a média)`),
      ex(r`Calcule $A^TA$ para $A=${m([1, 1], [1, 2], [1, 3])}$.`, r`Produtos das colunas.`, [r`$(1,1,1)\cdot(1,1,1)=3$, $(1,1,1)\cdot(1,2,3)=6$, $(1,2,3)\cdot(1,2,3)=14$.`], r`$${m([3, 6], [6, 14])}$`),
      ex(r`O sistema $x=1$, $x=3$ tem solução exata?`, r`Duas exigências diferentes.`, [r`Não dá para $x$ ser $1$ e $3$.`], r`Não; a melhor aproximação é $2$`),
      ex(r`Resíduo e erro do exercício 2.`, r`$b-A\hat x$.`, [r`$(1,3)-(2,2)=(-1,1)$.`], r`Resíduo $(-1,1)$, erro $\sqrt2$`),
    ],
    [
      ex(r`Ajuste $y=a+bx$ a $(0,1)$, $(1,2)$, $(2,4)$.`, r`$A^TA=${m([3, 3], [3, 5])}$, $A^Tb=(7,10)$.`, [r`$2b=3$, $b=\frac32$; $a=\frac{7-9/2}{3}=\frac56$.`], r`$y=\frac56+\frac32x$`),
      ex(r`Ajuste $y=a+bx$ a $(1,1)$, $(2,2)$, $(3,2)$.`, r`$A^TA=${m([3, 6], [6, 14])}$, $A^Tb=(5,11)$.`, [r`$3a+6b=5$, $6a+14b=11$: $2b=1$, $b=\frac12$, $a=\frac23$.`], r`$y=\frac23+\frac12x$`),
      ex(r`Mínimos quadrados de $x+y=1$, $x-y=1$, $x=3$.`, r`$A=${m([1, 1], [1, -1], [1, 0])}$.`, [r`$A^TA=${m([3, 0], [0, 2])}$, $A^Tb=(5,0)$.`], r`$\hat x=\frac53$, $\hat y=0$`),
      ex(r`No exercício anterior, quem é a projeção de $b$ em $C(A)$?`, r`$A\hat x$.`, [r`$\left(\frac53,\frac53,\frac53\right)$.`], r`$\left(\frac53,\frac53,\frac53\right)$`),
      ex(r`E o erro $\|b-A\hat x\|$?`, r`$b=(1,1,3)$.`, [r`$\left(-\frac23,-\frac23,\frac43\right)$, de norma $\sqrt{\frac{24}{9}}$.`], r`$\frac{2\sqrt6}{3}$`),
    ],
    [
      ex(r`Ajuste $y=bx$ (passando pela origem) a $(1,2)$, $(2,3)$, $(3,7)$.`, r`Uma coluna só: $b=\frac{\sum x_iy_i}{\sum x_i^2}$.`, [r`$\frac{2+6+21}{1+4+9}$.`], r`$b=\frac{29}{14}$`),
      ex(r`Ajuste $y=a+bx$ a $(-1,0)$, $(0,1)$, $(1,3)$.`, r`Os $x$ somam zero: $A^TA$ fica diagonal.`, [r`$A^TA=${m([3, 0], [0, 2])}$, $A^Tb=(4,3)$.`], r`$y=\frac43+\frac32x$`),
      ex(r`Confira que o resíduo do exercício anterior é ortogonal às colunas.`, r`Calcule os erros.`, [r`Erros: $\frac16$, $-\frac13$, $\frac16$. Soma $0$ ✓; soma dos erros vezes $x$: $-\frac16+0+\frac16=0$ ✓.`], r`Confere`),
      ex(r`Ajuste $y=a+bx+cx^2$ a $(-1,1)$, $(0,0)$, $(1,1)$, $(2,4)$.`, r`Os pontos estão exatamente numa parábola?`, [r`Todos satisfazem $y=x^2$, então o erro mínimo é zero.`], r`$y=x^2$ ($a=b=0$, $c=1$)`),
      ex(r`Quando a solução de mínimos quadrados é única?`, r`$A^TA$ inversível.`, [r`$N(A^TA)=N(A)$, então $A^TA$ é inversível $\iff$ as colunas de $A$ são LI.`], r`Quando as colunas de $A$ são LI`),
    ],
    [
      ex(r`Deduza as equações normais.`, r`O resíduo mínimo é ortogonal a $C(A)$.`, [r`$b-A\hat x\perp C(A)\iff b-A\hat x\in N(A^T)\iff A^T(b-A\hat x)=0$.`], r`$A^TA\hat x=A^Tb$`),
      ex(r`Mostre que, se os $x_i$ somam zero, a reta de mínimos quadrados tem $a=\bar y$ (a média dos $y$).`, r`$A^TA$ fica diagonal.`, [r`$A^TA=\operatorname{diag}(m,\ \sum x_i^2)$ e a primeira equação é $ma=\sum y_i$.`], r`$a=\frac{\sum y_i}{m}=\bar y$`),
      ex(r`Ajuste $y=Ce^{kx}$ a $(0,2)$, $(1,2e)$, $(2,2e^2)$.`, r`Tome $\ln$: $\ln y=\ln C+kx$.`, [r`$\ln y$: $\ln2$, $\ln2+1$, $\ln2+2$: estão exatamente na reta $\ln2+x$.`], r`$C=2$, $k=1$`),
      ex(r`Se $b\in C(A)$, o que dá a solução de mínimos quadrados?`, r`A projeção de $b$ é ele mesmo.`, [r`$A\hat x=b$: erro zero.`], r`Uma solução exata de $Ax=b$`),
      ex(r`Mínimos quadrados de $${m([1, 1], [1, 1])}x=${m([1], [3])}$.`, r`As colunas são iguais: não há unicidade.`, [r`$A^TA=${m([2, 2], [2, 2])}$, $A^Tb=(4,4)$: $2x+2y=4$.`], r`Infinitas: todos os $(x,y)$ com $x+y=2$`),
    ],
  ],
  moreTopics: [],
};
