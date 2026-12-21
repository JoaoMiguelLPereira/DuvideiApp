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
      id: "por-que-produto-interno",
      title: "Para que serve generalizar o produto escalar?",
      blocks: [
        {
          type: "text",
          text: r`No $\mathbb R^2$ e no $\mathbb R^3$, o produto escalar $u\cdot v$ é a ferramenta que mede comprimentos, calcula ângulos e decide quando dois vetores são perpendiculares. Mas Álgebra Linear não trata apenas de setinhas no espaço: também trabalhamos com **polinômios**, **funções** e **matrizes**. O **produto interno** generaliza o produto escalar para que toda essa geometria funcione em qualquer espaço vetorial.`,
        },
        {
          type: "intuition",
          title: "A mesma régua e o mesmo transferidor em mundos diferentes",
          text: r`Pense no produto escalar comum como uma régua padrão. Quando trocamos para um produto interno com pesos (dando mais importância a uma coordenada do que a outra) ou para uma integral entre funções, estamos apenas escolhendo outra "régua" e outro "transferidor" — mas as ideias de comprimento, ângulo reto, projeção e distância continuam valendo exatamente do mesmo jeito.`,
        },
      ],
    },
    {
      id: "definicao",
      title: "Definição e exemplos principais",
      blocks: [
        {
          type: "text",
          text: r`Um **produto interno** em um espaço vetorial real $V$ é uma regra $\langle u,v\rangle$ que recebe dois vetores $u,v\in V$ e devolve um **número real**, obedecendo a quatro axiomas que garantem que comprimentos e ângulos se comportem direito:`,
        },
        {
          type: "formula",
          title: "Axiomas do produto interno",
          text: r`1. **Simetria:** $\langle u,v\rangle=\langle v,u\rangle$ (a ordem não altera o resultado).
2. **Aditividade:** $\langle u+w,v\rangle=\langle u,v\rangle+\langle w,v\rangle$.
3. **Homogeneidade:** $\langle ku,v\rangle=k\langle u,v\rangle$ para todo $k\in\mathbb R$.
4. **Positividade:** $\langle v,v\rangle\ge 0$ sempre, e $\langle v,v\rangle=0$ **somente** quando $v=0$.`,
        },
        {
          type: "text",
          text: r`Por causa da simetria, a linearidade (aditividade + homogeneidade) também vale automaticamente no segundo vetor: $\langle u,v+kw\rangle=\langle u,v\rangle+k\langle u,w\rangle$. Os quatro exemplos abaixo aparecem o tempo todo:`,
        },
        {
          type: "list",
          items: [
            r`**Canônico em $\mathbb R^n$:** $\langle u,v\rangle=u_1v_1+u_2v_2+\dots+u_nv_n$ (o produto escalar clássico).`,
            r`**Com pesos positivos em $\mathbb R^n$:** $\langle u,v\rangle=w_1u_1v_1+\dots+w_nu_nv_n$ com todo $w_i>0$ (por exemplo, $2u_1v_1+3u_2v_2$).`,
            r`**Funções contínuas ou polinômios em $[a,b]$:** $\langle p,q\rangle=\displaystyle\int_a^b p(x)q(x)\,dx$.`,
            r`**Matrizes $M_{m\times n}$:** $\langle A,B\rangle=\operatorname{tr}(A^TB)=\displaystyle\sum_{i,j}a_{ij}b_{ij}$, isto é, a soma dos produtos das entradas na mesma posição.`,
          ],
        },
        {
          type: "recipe",
          title: "Como testar se uma fórmula é produto interno",
          steps: [
            r`**Teste a positividade primeiro:** calcule $\langle v,v\rangle$ para um vetor genérico $v$. Veja se dá sempre $\ge 0$ e se só zera quando $v=0$. É aqui que a maioria das fórmulas falsas cai.`,
            r`**Teste a simetria:** troque $u$ por $v$ e confira se a expressão fica igual (em formas matriciais $u^TMv$, isso equivale a $M^T=M$).`,
            r`**Teste a linearidade:** confira $\langle u+w,v\rangle$ e $\langle ku,v\rangle$. Se houver termo constante somado ou potências diferentes de $1$ em $u_i$, falha.`,
          ],
        },
        {
          type: "compare",
          title: "É produto interno vs. NÃO é produto interno",
          left: {
            label: "Vale (cumpre os 4 axiomas)",
            tone: "good",
            items: [
              r`$\langle u,v\rangle=2u_1v_1+5u_2v_2$ (pesos positivos).`,
              r`$\langle u,v\rangle=u_1v_1+u_1v_2+u_2v_1+2u_2v_2$, pois $\langle v,v\rangle=(v_1+v_2)^2+v_2^2>0$ para $v\ne 0$.`,
              r`$\langle p,q\rangle=\displaystyle\int_0^1 p(x)q(x)\,dx$ em $P_n$.`,
            ],
          },
          right: {
            label: "Não vale (falha em algum axioma)",
            tone: "bad",
            items: [
              r`$\langle u,v\rangle=u_1v_1-u_2v_2$: para $v=(0,1)$, dá $-1<0$ (falha positividade).`,
              r`$\langle u,v\rangle=u_1v_1$ em $\mathbb R^2$: para $v=(0,1)\ne 0$, dá $0$ (falha positividade estrita).`,
              r`$\langle u,v\rangle=u_1v_1+u_2v_2+1$: $\langle 0,v\rangle=1\ne 0$ (falha linearidade).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Não basta $\langle v,v\rangle\ge 0$: ela precisa ser **estritamente positiva** para $v\ne 0$. Se algum peso for $0$ (como $\langle u,v\rangle=3u_1v_1$ em $\mathbb R^2$), o vetor não nulo $(0,1)$ fica com $\langle v,v\rangle=0$, então não é produto interno.`,
        },
        {
          type: "checkpoint",
          question: r`A regra $\langle u,v\rangle = 3u_1v_1$ definida em $\mathbb R^2$ é um produto interno?`,
          options: [
            {
              label: r`Sim, porque $3>0$ e ela é simétrica e linear`,
              feedback: r`Quase! Ela realmente é simétrica, linear e dá $\ge 0$, mas falta o peso de $u_2v_2$: o vetor não nulo $v=(0,1)$ tem $\langle v,v\rangle=0$, quebrando a positividade estrita.`,
            },
            {
              label: r`Não, porque falha a simetria`,
              feedback: r`A simetria vale normalmente: $3u_1v_1=3v_1u_1$. O problema está na positividade para vetores do eixo $y$.`,
            },
            {
              label: r`Não, porque $\langle(0,1),(0,1)\rangle=0$ mesmo com $(0,1)\ne(0,0)$`,
              correct: true,
              feedback: r`Exato! Um vetor não nulo não pode ter comprimento zero, então $\langle v,v\rangle=0$ só pode acontecer quando $v=0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "norma-angulo",
      title: "Norma, ângulo e ortogonalidade",
      blocks: [
        {
          type: "text",
          text: r`Escolhido um produto interno, medimos o **comprimento** (norma) de um vetor, o **ângulo** entre dois vetores não nulos e a **perpendicularidade** (ortogonalidade) com as mesmas fórmulas do produto escalar:`,
        },
        {
          type: "formula",
          title: "Norma, ângulo e ortogonalidade",
          text: r`$$\|v\|=\sqrt{\langle v,v\rangle},\qquad \cos\theta=\frac{\langle u,v\rangle}{\|u\|\,\|v\|}\quad(u,v\ne 0),\qquad u\perp v\iff\langle u,v\rangle=0.$$`,
        },
        {
          type: "text",
          text: r`**Normalizar** um vetor não nulo $v$ significa dividi-lo por sua norma: $\hat v=\dfrac{v}{\|v\|}$ tem a mesma direção e sentido de $v$, mas com norma $1$. Já $u\perp v$ significa que $\cos\theta=0$, isto é, ângulo de $90^\circ$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Ângulo entre polinômios com integral",
          open: true,
          statement: r`Com o produto interno $\langle p,q\rangle=\displaystyle\int_0^1 p(x)q(x)\,dx$, calcule o ângulo $\theta$ entre os polinômios $1$ e $x$.`,
          understand: r`Para aplicar $\cos\theta=\dfrac{\langle 1,x\rangle}{\|1\|\,\|x\|}$, precisamos calcular três integrais no intervalo $[0,1]$: o produto interno $\langle 1,x\rangle$ e as duas normas $\|1\|$ e $\|x\|$.`,
          steps: [
            r`**Calcule o produto interno:** $$\langle 1,x\rangle=\int_0^1 1\cdot x\,dx=\left[\frac{x^2}{2}\right]_0^1=\frac{1}{2}.$$`,
            r`**Calcule as normas:** $$\|1\|=\sqrt{\int_0^1 1^2\,dx}=\sqrt{1}=1,\qquad \|x\|=\sqrt{\int_0^1 x^2\,dx}=\sqrt{\left[\frac{x^3}{3}\right]_0^1}=\sqrt{\frac{1}{3}}=\frac{1}{\sqrt{3}}.$$`,
            r`**Substitua na fórmula do cosseno:** $$\cos\theta=\frac{1/2}{1\cdot(1/\sqrt{3})}=\frac{\sqrt{3}}{2}.$$`,
            r`**Identifique o ângulo** (no intervalo $[0,\pi]$): $\cos\theta=\dfrac{\sqrt{3}}{2}\implies \theta=30^\circ$.`,
          ],
          answer: r`$30^\circ$ (ou $\dfrac{\pi}{6}$ rad)`,
          takeaway: r`Em espaços de funções, as integrais fazem exatamente o papel dos somatórios do produto escalar — a fórmula do ângulo não muda nada.`,
        },
        {
          type: "warning",
          text: r`**Ortogonalidade depende do produto interno escolhido!** Por exemplo, com $\displaystyle\int_{-1}^1 p(x)q(x)\,dx$, os polinômios $x$ e $x^2$ são ortogonais porque $\displaystyle\int_{-1}^1 x^3\,dx=0$ (função ímpar em intervalo simétrico). Já com $\displaystyle\int_0^1 p(x)q(x)\,dx$, a integral dá $\frac14\ne 0$, então eles deixam de ser ortogonais.`,
        },
      ],
    },
    {
      id: "desigualdades",
      title: "Cauchy–Schwarz e Pitágoras",
      blocks: [
        {
          type: "text",
          text: r`Duas propriedades clássicas da geometria euclidiana sobrevivem em **qualquer** espaço com produto interno, mesmo quando os vetores são matrizes ou polinômios:`,
        },
        {
          type: "formula",
          title: "Desigualdade de Cauchy–Schwarz",
          text: r`$$|\langle u,v\rangle|\le\|u\|\,\|v\|,$$ valendo a igualdade se, e somente se, $u$ e $v$ são linearmente dependentes (paralelos).`,
        },
        {
          type: "intuition",
          title: "Por que Cauchy–Schwarz faz a definição de ângulo funcionar?",
          text: r`Se $|\langle u,v\rangle|$ pudesse ser maior que $\|u\|\,\|v\|$, a razão $\dfrac{\langle u,v\rangle}{\|u\|\,\|v\|}$ poderia dar $2$ — e não existe ângulo cujo cosseno valha $2$! É Cauchy–Schwarz quem garante que essa razão fica sempre entre $-1$ e $1$, tornando o conceito de ângulo válido em qualquer espaço. Dela também sai a desigualdade triangular $\|u+v\|\le\|u\|+\|v\|$.`,
        },
        {
          type: "formula",
          title: "Teorema de Pitágoras generalizado",
          text: r`$$u\perp v\iff \|u+v\|^2=\|u\|^2+\|v\|^2.$$`,
        },
        {
          type: "text",
          text: r`Para ver o motivo, basta expandir o quadrado da norma pela linearidade: $$\|u+v\|^2=\langle u+v,u+v\rangle=\|u\|^2+2\langle u,v\rangle+\|v\|^2.$$ O termo do meio $2\langle u,v\rangle$ desaparece se, e somente se, $u\perp v$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Ortogonalidade e Pitágoras em matrizes",
          open: true,
          statement: r`Em $M_{2\times 2}$ com $\langle A,B\rangle=\operatorname{tr}(A^TB)$, verifique se $A=${m([1, 1], [0, -1])} e $B=${m([1, -1], [2, 0])} são ortogonais e confira o Teorema de Pitágoras.`,
          understand: r`Calculamos $\langle A,B\rangle$ multiplicando as entradas na mesma posição e somando. Se der zero, $A\perp B$, e então $\|A+B\|^2$ deve bater exatamente com $\|A\|^2+\|B\|^2$.`,
          steps: [
            r`**Calcule $\langle A,B\rangle$:** $$\langle A,B\rangle=1\cdot 1 + 1\cdot(-1) + 0\cdot 2 + (-1)\cdot 0 = 1-1+0+0=0.$$ Como deu zero, $A\perp B$.`,
            r`**Calcule $\|A\|^2$ e $\|B\|^2$:** $$\|A\|^2=1^2+1^2+0^2+(-1)^2=3,\qquad \|B\|^2=1^2+(-1)^2+2^2+0^2=6.$$`,
            r`**Calcule $A+B$ e sua norma ao quadrado:** $A+B=${m([2, 0], [2, -1])}, logo $$\|A+B\|^2=2^2+0^2+2^2+(-1)^2=4+0+4+1=9.$$ Como $3+6=9$, vale $\|A+B\|^2=\|A\|^2+\|B\|^2$ ✓.`,
          ],
          answer: r`$A$ e $B$ são ortogonais, e $\|A+B\|^2=9=3+6$ confere.`,
        },
        {
          type: "checkpoint",
          question: r`Se $u$ e $v$ são ortogonais em um espaço com produto interno, com $\|u\|=3$ e $\|v\|=4$, quanto vale $\|u-v\|$?`,
          options: [
            {
              label: r`$1$`,
              feedback: r`Cuidado! Normas não se subtraem diretamente assim ($4-3=1$ seria o menor valor possível se $u$ e $v$ fossem paralelos). Como são ortogonais, vale Pitágoras!`,
            },
            {
              label: r`$5$`,
              correct: true,
              feedback: r`Isso! Se $u\perp v$, então $u\perp(-v)$ também, logo $\|u-v\|^2=\|u\|^2+\|-v\|^2=3^2+4^2=25$, e tirando a raiz temos $\|u-v\|=5$.`,
            },
            {
              label: r`$7$`,
              feedback: r`$3+4=7$ só aconteceria se $u$ e $-v$ apontassem na mesma direção e sentido. Como formam $90^\circ$, usamos Pitágoras.`,
            },
          ],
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
      title: "Por que bases ortogonais facilitam tudo",
      blocks: [
        {
          type: "text",
          text: r`Para encontrar as coordenadas de um vetor $v$ em uma base comum $\{v_1,\dots,v_n\}$, você precisa montar e escalonar um sistema linear. Quando os vetores da base são **ortogonais** entre si, esse sistema desaparece: cada coordenada sai de forma independente com uma única conta de produto interno.`,
        },
        {
          type: "formula",
          title: "Conjunto ortogonal vs. conjunto ortonormal",
          text: r`Um conjunto $\{v_1,\dots,v_k\}$ é **ortogonal** quando $\langle v_i,v_j\rangle=0$ para todo $i\ne j$. Ele é **ortonormal** quando é ortogonal **e** todos os vetores têm norma $1$ ($\|v_i\|=1$).`,
        },
        {
          type: "intuition",
          title: "Por que todo conjunto ortogonal (sem o vetor zero) é automaticamente LI?",
          text: r`Imagine a combinação $a_1v_1+\dots+a_kv_k=0$. Se você fizer o produto interno dos dois lados com um dos vetores, digamos $v_j$, todos os termos com $i\ne j$ zeram por ortogonalidade e sobra apenas $a_j\langle v_j,v_j\rangle=0$. Como $v_j\ne 0$, temos $\|v_j\|^2>0$, o que obriga $a_j=0$!`,
        },
        {
          type: "formula",
          title: "Coordenadas numa base ortogonal",
          text: r`Se $\{v_1,\dots,v_n\}$ é base ortogonal de $V$, então qualquer $v\in V$ se escreve como $$v=\sum_{i=1}^n\frac{\langle v,v_i\rangle}{\langle v_i,v_i\rangle}v_i.$$ Se a base for **ortonormal**, o denominador $\langle v_i,v_i\rangle=\|v_i\|^2=1$ some, e o coeficiente é só $\langle v,v_i\rangle$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando coordenadas sem sistema linear",
          open: true,
          statement: r`Encontre as coordenadas de $v=(1,2,3)$ na base ortogonal $B=\{(1,1,0),\ (1,-1,0),\ (0,0,1)\}$.`,
          understand: r`Primeiro confirmamos que os três vetores são dois a dois ortogonais. Depois aplicamos a fórmula $c_i=\dfrac{\langle v,v_i\rangle}{\langle v_i,v_i\rangle}$ para cada um deles separadamente.`,
          steps: [
            r`**Confira a ortogonalidade:** $(1,1,0)\cdot(1,-1,0)=1-1+0=0$, e ambos têm $0$ na terceira entrada, logo também são ortogonais a $(0,0,1)$ ✓.`,
            r`**Primeira coordenada:** $$c_1=\frac{(1,2,3)\cdot(1,1,0)}{(1,1,0)\cdot(1,1,0)}=\frac{1+2+0}{1+1+0}=\frac{3}{2}.$$`,
            r`**Segunda coordenada:** $$c_2=\frac{(1,2,3)\cdot(1,-1,0)}{(1,-1,0)\cdot(1,-1,0)}=\frac{1-2+0}{1+1+0}=-\frac{1}{2}.$$`,
            r`**Terceira coordenada:** $$c_3=\frac{(1,2,3)\cdot(0,0,1)}{(0,0,1)\cdot(0,0,1)}=\frac{3}{1}=3.$$`,
            r`**Conferência:** $\frac32(1,1,0)-\frac12(1,-1,0)+3(0,0,1)=(1,2,3)$ ✓.`,
          ],
          answer: r`$\left(\dfrac{3}{2},\ -\dfrac{1}{2},\ 3\right)$`,
          takeaway: r`A fórmula $c_i=\dfrac{\langle v,v_i\rangle}{\langle v_i,v_i\rangle}$ só funciona porque a base é ortogonal. Se a base não for ortogonal, é preciso resolver o sistema linear.`,
        },
        {
          type: "checkpoint",
          question: r`Seja $\{v_1,v_2\}$ uma base **ortogonal** com $\|v_1\|=2$ e $\|v_2\|=3$. Se $v=4v_1+v_2$, quanto vale $\langle v,v_1\rangle$?`,
          options: [
            {
              label: r`$4$`,
              feedback: r`Cuidado! $\langle v,v_1\rangle$ só seria igual à coordenada $4$ se $v_1$ tivesse norma $1$ (base ortonormal). Aqui $\|v_1\|=2$.`,
            },
            {
              label: r`$8$`,
              feedback: r`Quase: na fórmula aparece $\|v_1\|^2=\langle v_1,v_1\rangle$, não $\|v_1\|$. Como $\|v_1\|=2$, temos $\|v_1\|^2=4$.`,
            },
            {
              label: r`$16$`,
              correct: true,
              feedback: r`Exato! Usando linearidade e $\langle v_2,v_1\rangle=0$, temos $\langle 4v_1+v_2,v_1\rangle=4\langle v_1,v_1\rangle=4\|v_1\|^2=4\cdot 4=16$.`,
            },
          ],
        },
      ],
    },
    {
      id: "gram-schmidt",
      title: "O processo de Gram–Schmidt",
      blocks: [
        {
          type: "text",
          text: r`E se a base que você recebeu não for ortogonal? O **processo de Gram–Schmidt** transforma qualquer base $\{v_1,\dots,v_k\}$ em uma base ortogonal $\{u_1,\dots,u_k\}$ que gera **exatamente o mesmo subespaço**.`,
        },
        {
          type: "intuition",
          title: "A ideia geométrica: tirar a sombra dos vetores anteriores",
          text: r`Fixe o primeiro vetor: $u_1=v_1$. Quando chega $v_2$, ele normalmente aponta meio inclinado em relação a $u_1$ — ou seja, tem uma "sombra" (projeção) na direção de $u_1$ e uma parte perpendicular. Se você **subtrair essa sombra** de $v_2$, o que sobra é puramente ortogonal a $u_1$! Para $v_3$, você tira a sombra sobre $u_1$ e também a sombra sobre $u_2$, e assim por diante.`,
        },
        {
          type: "formula",
          title: "Fórmulas de Gram–Schmidt",
          text: r`$$\begin{aligned}u_1&=v_1,\\ u_2&=v_2-\frac{\langle v_2,u_1\rangle}{\langle u_1,u_1\rangle}u_1,\\ u_3&=v_3-\frac{\langle v_3,u_1\rangle}{\langle u_1,u_1\rangle}u_1-\frac{\langle v_3,u_2\rangle}{\langle u_2,u_2\rangle}u_2,\ \dots\end{aligned}$$ No final, se quiser uma base **ortonormal**, basta normalizar cada vetor obtido: $q_i=\dfrac{u_i}{\|u_i\|}$.`,
        },
        {
          type: "recipe",
          title: "Macete para não sofrer com frações no Gram–Schmidt",
          steps: [
            r`Construa $u_1=v_1$ e vá gerando $u_2,u_3,\dots$ um por vez, sempre projetando sobre os **$u$'s já ortogonalizados** (nunca sobre os $v$'s).`,
            r`**Limpe as frações no meio do caminho:** se $u_k$ sair com frações (como $\left(\frac12,-\frac12,1\right)$), você pode multiplicá-lo por um número positivo (como $2$) antes de seguir para $u_{k+1}$. Isso mantém a direção perpendicular intacta e simplifica muito as contas.`,
            r`Deixe para dividir pelas normas (raízes quadradas) **apenas na última linha**, se o enunciado pedir base ortonormal.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Ortogonalizando em R³ sem carregar frações",
          open: true,
          statement: r`Aplique Gram–Schmidt a $\{(1,1,0),\ (1,0,1)\}$ para encontrar uma base ortogonal e uma base ortonormal do subespaço gerado por eles.`,
          understand: r`Chamamos $v_1=(1,1,0)$ e $v_2=(1,0,1)$. Começamos com $u_1=v_1$, retiramos de $v_2$ sua projeção em $u_1$ e, se aparecerem frações, reescalamos $u_2$ antes de normalizar no fim.`,
          steps: [
            r`**Primeiro vetor:** $u_1=v_1=(1,1,0)$, com $\langle u_1,u_1\rangle=1^2+1^2+0^2=2$.`,
            r`**Segundo vetor:** primeiro calculamos $\langle v_2,u_1\rangle=(1,0,1)\cdot(1,1,0)=1$. Agora subtraímos a projeção: $$u_2=v_2-\frac{1}{2}u_1=(1,0,1)-\left(\frac12,\frac12,0\right)=\left(\frac12,-\frac12,1\right).$$`,
            r`**Tire as frações (opcional):** multiplicando $u_2$ por $2$, obtemos $\tilde u_2=(1,-1,2)$. Confira: $(1,1,0)\cdot(1,-1,2)=1-1+0=0$ ✓.`,
            r`**Normalize no fim para ter a base ortonormal:** $\|u_1\|=\sqrt{2}$ e $\|\tilde u_2\|=\sqrt{1^2+(-1)^2+2^2}=\sqrt{6}$, logo $$q_1=\frac{1}{\sqrt2}(1,1,0),\qquad q_2=\frac{1}{\sqrt6}(1,-1,2).$$`,
          ],
          answer: r`Base ortogonal: $\{(1,1,0),\ (1,-1,2)\}$. Base ortonormal: $\left\{\dfrac{(1,1,0)}{\sqrt2},\ \dfrac{(1,-1,2)}{\sqrt6}\right\}$.`,
          pitfalls: [
            r`Projetar $v_3$ sobre os vetores originais $v_1,v_2$ em vez de $u_1,u_2$ — os $v$'s não são ortogonais entre si, então o resultado não fica perpendicular.`,
          ],
        },
        {
          type: "warning",
          text: r`Na fórmula de $u_3$, projete sempre sobre os vetores **$u_1$ e $u_2$** (que já são ortogonais), nunca sobre os vetores originais $v_1$ e $v_2$.`,
        },
      ],
    },
    {
      id: "matrizes-ortogonais",
      title: "Matrizes ortogonais",
      blocks: [
        {
          type: "text",
          text: r`Quando colocamos os vetores de uma base **ortonormal** do $\mathbb R^n$ como colunas de uma matriz quadrada $Q$, a multiplicação $Q^TQ$ calcula exatamente todos os produtos internos entre pares de colunas: $0$ fora da diagonal e $1$ na diagonal.`,
        },
        {
          type: "formula",
          title: "Definição de matriz ortogonal",
          text: r`Uma matriz quadrada $Q$ é **ortogonal** quando suas colunas formam uma base ortonormal, o que equivale a $$Q^TQ=I\qquad\Longleftrightarrow\qquad Q^{-1}=Q^T.$$`,
        },
        {
          type: "list",
          items: [
            r`**Inversa instantânea:** para inverter uma matriz ortogonal, basta transpor ($Q^{-1}=Q^T$).`,
            r`**Preservam produto interno e norma:** $\langle Qx,Qy\rangle=(Qx)^T(Qy)=x^TQ^TQy=x^Tx=\langle x,y\rangle$, então $\|Qx\|=\|x\|$. Geometricamente, $Q$ representa uma **rotação** ou uma **reflexão**.`,
            r`**Determinante:** como $\det(Q^TQ)=\det I=1$, temos $(\det Q)^2=1$, logo $\det Q=\pm 1$.`,
            r`**Fechamento:** produto e inversa de matrizes ortogonais também são ortogonais.`,
          ],
        },
        {
          type: "warning",
          text: r`Cuidado com a terminologia: apesar do nome, uma **matriz ortogonal** exige colunas **ortonormais** (ortogonais entre si **e de norma $1$**). Por exemplo, $${m([2, 0], [0, 2])}$ tem colunas ortogonais, mas **não** é matriz ortogonal porque $Q^TQ=4I\ne I$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual das matrizes abaixo é uma matriz ortogonal?`,
          options: [
            {
              label: r`$${m([1, 1], [1, -1])}$`,
              feedback: r`As colunas são ortogonais, mas cada uma tem norma $\sqrt{1^2+1^2}=\sqrt{2}\ne 1$, então $Q^TQ=2I\ne I$. Faltou dividir por $\sqrt{2}$.`,
            },
            {
              label: r`$\dfrac{1}{\sqrt{2}}${m([1, 1], [1, -1])}$`,
              correct: true,
              feedback: r`Perfeito! As colunas são ortogonais e têm norma $1$, logo $Q^TQ=I$ e $Q^{-1}=Q^T$.`,
            },
            {
              label: r`$${m([2, 0], [0, 1])}$`,
              feedback: r`A primeira coluna tem norma $2\ne 1$, então essa matriz estica o eixo $x$ em vez de preservar comprimentos.`,
            },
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
      title: "Definição e cálculo de W⊥",
      blocks: [
        {
          type: "text",
          text: r`Dado um subespaço $W$ (como uma reta ou um plano pela origem), muitas vezes queremos descrever o conjunto de **todos os vetores perpendiculares a ele**. Esse conjunto forma um novo subespaço chamado **complemento ortogonal** de $W$, escrito $W^\perp$.`,
        },
        {
          type: "formula",
          title: "Complemento ortogonal",
          text: r`$$W^\perp=\{v\in V:\ \langle v,w\rangle=0\text{ para todo }w\in W\}.$$ Pela linearidade do produto interno, você **não** precisa testar todos os vetores de $W$: basta que $v$ seja ortogonal aos **geradores** (ou a uma base) de $W$.`,
        },
        {
          type: "recipe",
          title: "Os dois jeitos de encontrar W⊥ em Rⁿ",
          steps: [
            r`**Quando $W=\operatorname{span}\{w_1,\dots,w_k\}$ (dado por geradores):** pegue $v=(x_1,\dots,x_n)$ e resolva o sistema $\langle v,w_1\rangle=0,\ \dots,\ \langle v,w_k\rangle=0$. Na prática, se você puser os $w_i$ como **linhas** de uma matriz $M$, $W^\perp$ é exatamente o **núcleo** $N(M)$.`,
            r`**Quando $W$ é dado por equações homogêneas** (como $a_1x_1+\dots+a_nx_n=0$): cada equação diz que $x$ é ortogonal ao vetor de coeficientes $a=(a_1,\dots,a_n)$, então os próprios vetores de coeficientes **geram $W^\perp$** sem precisar fazer conta nenhuma.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando W⊥ a partir de geradores",
          open: true,
          statement: r`Em $\mathbb R^3$ com o produto escalar canônico, determine $W^\perp$ para $W=\operatorname{span}\{(1,1,0),\ (0,1,1)\}$.`,
          understand: r`Um vetor $v=(x,y,z)$ pertence a $W^\perp$ se, e somente se, for ortogonal aos dois geradores de $W$. Isso produz um sistema linear homogêneo de duas equações.`,
          steps: [
            r`**Monte as equações de ortogonalidade:** $\langle(x,y,z),(1,1,0)\rangle=0\implies x+y=0$ (ou seja, $x=-y$) e $\langle(x,y,z),(0,1,1)\rangle=0\implies y+z=0$ (ou seja, $z=-y$).`,
            r`**Parametrize a solução:** escolhendo $y=-t$ (para evitar sinais negativos sobrando), temos $x=t$ e $z=t$, logo $$(x,y,z)=(t,-t,t)=t(1,-1,1),\qquad t\in\mathbb R.$$`,
            r`**Conferência:** $(1,-1,1)\cdot(1,1,0)=1-1+0=0$ e $(1,-1,1)\cdot(0,1,1)=0-1+1=0$ ✓.`,
          ],
          answer: r`$W^\perp=\operatorname{span}\{(1,-1,1)\}$`,
          takeaway: r`Em $\mathbb R^3$, $W$ é um plano pela origem e $W^\perp$ é a sua reta normal.`,
        },
        {
          type: "checkpoint",
          question: r`Se $W=\{(x,y,z)\in\mathbb R^3:\ 2x-y+5z=0\}$, quem é $W^\perp$ no produto escalar canônico?`,
          options: [
            {
              label: r`$\operatorname{span}\{(2,-1,5)\}$`,
              correct: true,
              feedback: r`Exato! A equação $2x-y+5z=0$ diz exatamente $(2,-1,5)\cdot(x,y,z)=0$, logo o vetor de coeficientes $(2,-1,5)$ gera o complemento ortogonal.`,
            },
            {
              label: r`$\operatorname{span}\{(1,2,0),\ (0,5,1)\}$`,
              feedback: r`Esses dois vetores satisfazem $2x-y+5z=0$, então eles formam uma base de $W$, e não de $W^\perp$.`,
            },
            {
              label: r`O plano $2x+y+5z=0$`,
              feedback: r`Em $\mathbb R^3$, o complemento de um plano (dimensão $2$) tem dimensão $3-2=1$, ou seja, é uma **reta**, e não outro plano.`,
            },
          ],
        },
      ],
    },
    {
      id: "propriedades",
      title: "Propriedades e soma direta",
      blocks: [
        {
          type: "text",
          text: r`O nome "complemento" vem do fato de que $W$ e $W^\perp$ repartem o espaço todo em duas direções perpendiculares que só se cruzam na origem:`,
        },
        {
          type: "list",
          items: [
            r`**Soma das dimensões:** em dimensão finita $n$, vale sempre $\dim W+\dim W^\perp=n$.`,
            r`**Interseção trivial:** $W\cap W^\perp=\{0\}$, pois se $v$ está nos dois, $\langle v,v\rangle=0\implies v=0$.`,
            r`**Soma direta:** combinando os dois itens anteriores, $V=W\oplus W^\perp$.`,
            r`**Duplo complemento:** $(W^\perp)^\perp=W$ (tomar o perpendicular duas vezes devolve o subespaço original em dimensão finita).`,
            r`**Inversão de inclusão:** se $U\subseteq W$, então $W^\perp\subseteq U^\perp$ (ser ortogonal a um subespaço maior é mais restritivo).`,
          ],
        },
        {
          type: "intuition",
          title: "Decomposição única de qualquer vetor",
          text: r`Como $\mathbb R^n=W\oplus W^\perp$, **todo vetor $v$** se escreve de uma única maneira como $v=w+w^\perp$, com $w\in W$ e $w^\perp\in W^\perp$. A parcela $w$ é exatamente a **projeção ortogonal** de $v$ em $W$, e $w^\perp=v-w$ é a parte perpendicular — o ponto de partida das próximas duas aulas.`,
        },
      ],
    },
    {
      id: "matrizes",
      title: "Os quatro subespaços fundamentais",
      blocks: [
        {
          type: "text",
          text: r`Toda matriz $A_{m\times n}$ conecta seus quatro subespaços fundamentais em dois pares de complementos ortogonais (no produto escalar canônico):`,
        },
        {
          type: "formula",
          title: "Núcleo e imagem são complementos ortogonais",
          text: r`$$N(A)=C(A^T)^\perp\quad(\text{em }\mathbb R^n)\qquad\text{e}\qquad N(A^T)=C(A)^\perp\quad(\text{em }\mathbb R^m).$$`,
        },
        {
          type: "intuition",
          title: "Por que Ax = 0 significa ortogonalidade às linhas?",
          text: r`Cada linha da equação $Ax=0$ faz o produto escalar de **uma linha de $A$** com $x$ e iguala a zero. Logo, $x\in N(A)$ significa exatamente "$x$ é ortogonal a todas as linhas de $A$", isto é, $x\in C(A^T)^\perp$. Trocando $A$ por $A^T$, vemos que $y\in N(A^T)$ significa "$y$ é ortogonal a todas as colunas de $A$".`,
        },
        {
          type: "text",
          text: r`**Consequência prática:** um sistema $Ax=b$ tem solução se, e somente se, $b\in C(A)$, o que equivale a **$b$ ser ortogonal a todo vetor de $N(A^T)$**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Testando se Ax = b tem solução via N(Aᵀ)",
          open: true,
          statement: r`Com $A=${m([1, 2], [2, 4], [3, 6])}$, verifique se o sistema $Ax=(1,1,-1)$ tem solução.`,
          understand: r`Queremos saber se $b=(1,1,-1)$ está em $C(A)$. Como $C(A)=N(A^T)^\perp$, basta encontrar um vetor $y\in N(A^T)$ e testar se $b\cdot y=0$. Se der diferente de zero, já sabemos que não há solução.`,
          steps: [
            r`**Monte $A^Ty=0$:** as linhas de $A^T$ são as colunas de $A$, então a primeira linha já dá $y_1+2y_2+3y_3=0$ (e a segunda é o dobro dessa).`,
            r`**Escolha um vetor em $N(A^T)$:** por exemplo, $y=(-2,1,0)$, pois $-2+2(1)+3(0)=0$.`,
            r`**Faça o produto escalar com $b$:** $$b\cdot y=(1,1,-1)\cdot(-2,1,0)=-2+1+0=-1\ne 0.$$ Como $b$ não é ortogonal a $y\in N(A^T)$, temos $b\notin C(A)$.`,
          ],
          answer: r`Não tem solução.`,
        },
        {
          type: "checkpoint",
          question: r`Se $A$ é uma matriz $4\times 6$ e $\dim C(A)=3$, quanto vale $\dim N(A^T)$?`,
          options: [
            {
              label: r`$3$`,
              feedback: r`Atenção ao espaço ambiente! $N(A^T)=C(A)^\perp$ vive em $\mathbb R^4$ (número de linhas de $A$), não em $\mathbb R^6$. Assim, $\dim N(A^T)=4-3=1$.`,
            },
            {
              label: r`$1$`,
              correct: true,
              feedback: r`Isso mesmo! $C(A)$ e $N(A^T)$ são complementos ortogonais em $\mathbb R^4$, logo $\dim N(A^T)=4-\dim C(A)=4-3=1$.`,
            },
            {
              label: r`$2$`,
              feedback: r`Cuidado: $6-3=3$ daria $\dim N(A)$ (em $\mathbb R^6$). Para $N(A^T)$, subtraímos $\dim C(A)$ do número de linhas $m=4$.`,
            },
          ],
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
          type: "text",
          text: r`Projetar ortogonalmente um vetor $v$ sobre a reta gerada por um vetor não nulo $u$ significa encontrar o múltiplo $cu$ que fica **mais próximo** de $v$ — ou seja, fazer o vetor diferença $v-cu$ ser perpendicular a $u$.`,
        },
        {
          type: "intuition",
          title: "De onde vem a fórmula (em uma linha)",
          text: r`Exigimos $\langle v-cu,u\rangle=0$. Pela linearidade, isso dá $\langle v,u\rangle - c\langle u,u\rangle=0$. Isolando $c$, sai imediatamente $c=\dfrac{\langle v,u\rangle}{\langle u,u\rangle}$: é só multiplicar esse escalar por $u$!`,
        },
        {
          type: "formula",
          title: "Projeção sobre a reta gerada por u",
          text: r`$$\operatorname{proj}_{u}v=\frac{\langle v,u\rangle}{\langle u,u\rangle}\,u,\qquad\text{e em }\mathbb R^n\text{ a matriz é}\qquad P=\frac{uu^T}{u^Tu}.$$ O resto $v-\operatorname{proj}_uv$ é sempre ortogonal a $u$.`,
        },
        {
          type: "warning",
          text: r`Não confunda $u^Tu$ com $uu^T$! No denominador, $u^Tu$ (linha $\times$ coluna) é um **número** ($\|u\|^2$). No numerador, $uu^T$ (coluna $\times$ linha) é uma **matriz** $n\times n$. Além disso, não esqueça de dividir por $u^Tu$ quando $u$ não for unitário!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Matriz de projeção na reta e aplicação",
          open: true,
          statement: r`Encontre a matriz de projeção ortogonal $P$ sobre a reta gerada por $u=(1,2)$ e calcule $\operatorname{proj}_u(3,1)$.`,
          understand: r`Tratando $u$ como vetor coluna, calculamos o escalar $u^Tu$ no denominador e a matriz $2\times 2$ dada por $uu^T$ no numerador.`,
          steps: [
            r`**Calcule o denominador (escalar):** $u^Tu=1^2+2^2=5$.`,
            r`**Calcule o numerador (matriz $2\times 2$):** $$uu^T=${m([1], [2])}${m([1, 2])}=${m([1, 2], [2, 4])}.$$`,
            r`**Monte a matriz $P$:** $P=\dfrac{1}{5}${m([1, 2], [2, 4])}$.`,
            r`**Projete $v=(3,1)$:** $$Pv=\frac15${m([1, 2], [2, 4])}${m([3], [1])}=\frac15${m([5], [10])}=${m([1], [2])}.$$ Conferindo: o erro $(3,1)-(1,2)=(2,-1)$ satisfaz $(2,-1)\cdot(1,2)=0$ ✓.`,
          ],
          answer: r`$P=\dfrac{1}{5}${m([1, 2], [2, 4])}$ e $\operatorname{proj}_u(3,1)=(1,2)$`,
        },
      ],
    },
    {
      id: "subespaco",
      title: "Projeção sobre um subespaço",
      blocks: [
        {
          type: "text",
          text: r`Para projetar $v$ sobre um subespaço $W$ de dimensão maior que $1$ (como um plano em $\mathbb R^3$), há três caminhos possíveis. Escolher o certo poupa muito trabalho:`,
        },
        {
          type: "recipe",
          title: "Qual caminho escolher para projetar em W?",
          steps: [
            r`**Com base ortogonal $\{u_1,\dots,u_k\}$ de $W$:** basta somar as projeções sobre cada vetor da base: $\operatorname{proj}_Wv=\sum_{i=1}^k\dfrac{\langle v,u_i\rangle}{\langle u_i,u_i\rangle}u_i$. *(Atenção: só pode somar assim quando a base é ortogonal!)*`,
            r`**Pelo complemento $W^\perp$:** se $W^\perp$ for simples (por exemplo, um plano em $\mathbb R^3$ tem $W^\perp$ gerado por um único vetor normal $n$), projete em $n$ e subtraia de $v$: $\operatorname{proj}_Wv=v-\operatorname{proj}_nv$.`,
            r`**Fórmula matricial geral:** se as colunas de $A$ formam uma base qualquer de $W$ (mesmo não ortogonal), a matriz de projeção em $\mathbb R^n$ é $P=A(A^TA)^{-1}A^T$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Projetando em um plano pelo vetor normal",
          open: true,
          statement: r`Projete $v=(1,2,3)$ no plano $W:\ x+y+z=0$ e calcule a distância de $v$ até $W$.`,
          understand: r`Como $W$ é um plano em $\mathbb R^3$, seu complemento ortogonal $W^\perp$ é uma reta com vetor normal $n=(1,1,1)$. É muito mais rápido achar $\operatorname{proj}_n v$ e subtrair de $v$ do que montar uma base ortogonal para o plano.`,
          steps: [
            r`**Projete $v$ sobre o vetor normal $n=(1,1,1)$:** $$\operatorname{proj}_nv=\frac{(1,2,3)\cdot(1,1,1)}{(1,1,1)\cdot(1,1,1)}(1,1,1)=\frac{6}{3}(1,1,1)=(2,2,2).$$`,
            r`**Subtraia de $v$ para cair no plano:** $$\operatorname{proj}_Wv=v-\operatorname{proj}_nv=(1,2,3)-(2,2,2)=(-1,0,1).$$ Conferindo: $-1+0+1=0$, então $(-1,0,1)\in W$ ✓.`,
            r`**Calcule a distância até $W$:** a distância é a norma do vetor-erro $v-\operatorname{proj}_Wv=\operatorname{proj}_nv=(2,2,2)$: $$d(v,W)=\|(2,2,2)\|=\sqrt{2^2+2^2+2^2}=\sqrt{12}=2\sqrt{3}.$$`,
          ],
          answer: r`Projeção: $(-1,0,1)$; distância: $2\sqrt{3}$.`,
        },
        {
          type: "formula",
          title: "Distância e propriedades da matriz de projeção",
          text: r`$$d(v,W)=\|v-\operatorname{proj}_Wv\|.$$ A projeção $\operatorname{proj}_Wv$ é o ponto de $W$ **mais próximo** de $v$. Toda matriz de projeção ortogonal satisfaz **$P^2=P$** (projetar duas vezes não muda nada) e **$P^T=P$**; seus autovalores são **$1$** (vetores de $W$) e **$0$** (vetores de $W^\perp$).`,
        },
        {
          type: "checkpoint",
          question: r`Qual afirmação sobre projeções ortogonais em $\mathbb R^n$ é **verdadeira**?`,
          options: [
            {
              label: r`Se $\{v_1,v_2\}$ é uma base qualquer de $W$, então $\operatorname{proj}_Wv=\operatorname{proj}_{v_1}v+\operatorname{proj}_{v_2}v$`,
              feedback: r`Armadilha clássica! Somar as projeções individuais só funciona quando $v_1$ e $v_2$ são **ortogonais** entre si.`,
            },
            {
              label: r`Toda matriz de projeção ortogonal satisfaz $P^2=P$ e $P^T=P$`,
              correct: true,
              feedback: r`Exato! $P^2=P$ diz que projetar de novo não altera quem já caiu em $W$, e a simetria $P^T=P$ garante que o erro é ortogonal a $W$.`,
            },
            {
              label: r`Os autovalores de uma projeção ortogonal são $1$ e $-1$`,
              feedback: r`$1$ e $-1$ são os autovalores da **reflexão**. Na projeção, vetores de $W^\perp$ vão para $0$, então os autovalores são $1$ e $0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "reflexao",
      title: "Reflexão ortogonal",
      blocks: [
        {
          type: "text",
          text: r`Se projetar é andar de $v$ até encostar no espelho $W$, **refletir** em torno de $W$ é atravessar o espelho e andar a mesma distância para o outro lado.`,
        },
        {
          type: "intuition",
          title: "Projeção é o ponto médio entre v e R(v)",
          text: r`Como $\operatorname{proj}_Wv$ fica exatamente no meio do caminho entre $v$ e seu reflexo $R(v)$, temos $\dfrac{v+R(v)}{2}=\operatorname{proj}_Wv$, o que dá $R(v)=2\operatorname{proj}_Wv-v$ — ou, olhando pelo erro perpendicular, você subtrai $\operatorname{proj}_{W^\perp}v$ **duas vezes** em vez de uma.`,
        },
        {
          type: "formula",
          title: "Reflexão em torno de W",
          text: r`$$R=2P-I,\qquad R(v)=2\operatorname{proj}_Wv-v=v-2\operatorname{proj}_{W^\perp}v.$$ A componente em $W$ fica parada (autovalor $1$) e a componente em $W^\perp$ troca de sinal (autovalor $-1$). Além disso, $R^2=I$ e $R$ é matriz ortogonal ($R^{-1}=R^T=R$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Refletindo em um plano",
          open: true,
          statement: r`Reflita $v=(1,2,3)$ no plano $W:\ x+y+z=0$.`,
          understand: r`No Exemplo 2 já vimos que $\operatorname{proj}_nv=(2,2,2)$ e $\operatorname{proj}_Wv=(-1,0,1)$. Podemos usar qualquer uma das duas expressões equivalentes para achar $R(v)$.`,
          steps: [
            r`**Pela componente normal:** $$R(v)=v-2\operatorname{proj}_nv=(1,2,3)-2(2,2,2)=(1,2,3)-(4,4,4)=(-3,-2,-1).$$`,
            r`**Conferindo pela projeção:** $2\operatorname{proj}_Wv-v=2(-1,0,1)-(1,2,3)=(-3,-2,-1)$ ✓.`,
            r`**Conferindo o comprimento:** $\|(-3,-2,-1)\|=\sqrt{9+4+1}=\sqrt{14}=\|(1,2,3)\|$ ✓.`,
          ],
          answer: r`$(-3,-2,-1)$`,
        },
        {
          type: "checkpoint",
          question: r`Se $R$ é a reflexão ortogonal em torno de um subespaço $W$, quanto vale $R(w)$ quando $w$ já pertence a $W$?`,
          options: [
            {
              label: r`$w$`,
              correct: true,
              feedback: r`Isso! Pontos sobre o espelho $W$ ficam fixos: como $Pw=w$, temos $Rw=2Pw-w=w$.`,
            },
            {
              label: r`$-w$`,
              feedback: r`Trocar de sinal acontece com vetores **ortogonais** ao espelho (em $W^\perp$), não com vetores que estão dentro de $W$.`,
            },
            {
              label: r`$0$`,
              feedback: r`Quem manda $W^\perp$ para $0$ é a **projeção** $P$. A reflexão não esmaga nenhum vetor não nulo.`,
            },
          ],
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
      title: "A melhor solução possível quando não há solução",
      blocks: [
        {
          type: "text",
          text: r`Quando um sistema $Ax=b$ tem mais equações do que incógnitas (muito comum ao coletar dados reais), quase sempre ele é incompatível: $b\notin C(A)$, então nenhum $x$ zera $b-Ax$.`,
        },
        {
          type: "intuition",
          title: "Trocar solução exata por menor erro possível",
          text: r`Se não dá para acertar $Ax=b$ em cheio, procuramos $\hat x$ que deixe $A\hat x$ **o mais perto possível** de $b$, minimizando $\|b-A\hat x\|^2$ — a soma dos quadrados dos erros (daí o nome **mínimos quadrados**). Pela aula anterior, o ponto de $C(A)$ mais perto de $b$ é a **projeção ortogonal** $\operatorname{proj}_{C(A)}b$!`,
        },
        {
          type: "text",
          text: r`Para que $A\hat x=\operatorname{proj}_{C(A)}b$, o vetor resíduo $e=b-A\hat x$ precisa ser ortogonal a $C(A)$, isto é, pertencer a $C(A)^\perp=N(A^T)$. Traduzindo em equação, $A^T(b-A\hat x)=0$, que reorganizada vira:`,
        },
        {
          type: "formula",
          title: "Equações normais",
          text: r`$$A^TA\,\hat x=A^Tb.$$ Aqui $A^TA$ é sempre quadrada ($n\times n$) e simétrica. Se as colunas de $A$ são linearmente independentes, $A^TA$ é inversível e a solução $\hat x$ é **única**.`,
        },
        {
          type: "compare",
          title: "Sistema compatível vs. Sistema incompatível",
          left: {
            label: "Quando b está em C(A)",
            tone: "neutral",
            items: [
              r`$Ax=b$ já tem solução exata (erro mínimo igual a $0$).`,
              r`As equações normais devolvem exatamente essa solução.`,
            ],
          },
          right: {
            label: "Quando b NÃO está em C(A)",
            tone: "good",
            items: [
              r`$Ax=b$ não tem solução, mas $A^TA\hat x=A^Tb$ **sempre** tem solução.`,
              r`$A\hat x$ é a projeção de $b$ sobre $C(A)$, e o resíduo $b-A\hat x$ é perpendicular às colunas de $A$.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Por que multiplicamos $Ax=b$ à esquerda por $A^T$ para obter as equações normais $A^TA\hat x=A^Tb$?`,
          options: [
            {
              label: r`Porque $A^T$ é a matriz inversa de $A$`,
              feedback: r`Em geral $A$ nem é quadrada, então não possui inversa. O papel de $A^T$ aqui é impor ortogonalidade.`,
            },
            {
              label: r`Porque o resíduo mínimo $b-A\hat x$ deve ser ortogonal às colunas de $A$, ou seja, $A^T(b-A\hat x)=0$`,
              correct: true,
              feedback: r`Exato! O ponto de $C(A)$ mais próximo de $b$ é a projeção ortogonal, e isso equivale ao resíduo estar em $C(A)^\perp=N(A^T)$.`,
            },
            {
              label: r`Para forçar o erro $b-A\hat x$ a ser igual a zero`,
              feedback: r`Se $b\notin C(A)$, nenhum $\hat x$ zera o erro: o objetivo é minimizar $\|b-A\hat x\|^2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "retas",
      title: "Ajuste de reta a pontos",
      blocks: [
        {
          type: "text",
          text: r`A aplicação mais clássica dos mínimos quadrados é ajustar uma reta $y=a+bx$ a pontos $(x_1,y_1),\dots,(x_m,y_m)$ que não estão exatamente alinhados.`,
        },
        {
          type: "recipe",
          title: "Como ajustar a reta y = a + bx passo a passo",
          steps: [
            r`Substitua cada ponto $(x_i,y_i)$ no modelo para montar as equações $a+bx_i=y_i$.`,
            r`Escreva o sistema $A\begin{bmatrix}a\\ b\end{bmatrix}=y_{\text{dados}}$: a **primeira coluna** de $A$ é toda de $1$'s (multiplica $a$) e a **segunda coluna** traz os $x_i$ (multiplica $b$).`,
            r`Calcule a matriz $2\times 2$ $A^TA$ e o vetor $A^Ty_{\text{dados}}$.`,
            r`Resolva o sistema normal $2\times 2$ para achar $a$ e $b$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Ajustando uma reta a três pontos",
          open: true,
          statement: r`Encontre a reta de mínimos quadrados $y=a+bx$ para os pontos $(0,1)$, $(1,2)$ e $(2,4)$.`,
          understand: r`Os pontos não estão alinhados (de $0$ para $1$ sobe $1$; de $1$ para $2$ sobe $2$). Montamos o sistema ideal $a+bx_i=y_i$ com os três pontos e resolvemos $A^TA\hat x=A^Ty$.`,
          steps: [
            r`**Monte $A$ e o vetor de observações $y$:** $$A=${m([1, 0], [1, 1], [1, 2])},\qquad y=${m([1], [2], [4])}.$$`,
            r`**Calcule $A^TA$ e $A^Ty$:** $$A^TA=${m([1, 1, 1], [0, 1, 2])}${m([1, 0], [1, 1], [1, 2])}=${m([3, 3], [3, 5])},\qquad A^Ty=${m([1, 1, 1], [0, 1, 2])}${m([1], [2], [4])}=${m([7], [10])}.$$`,
            r`**Resolva o sistema normal $2\times 2$:** $$\begin{cases}3a+3b=7\\ 3a+5b=10\end{cases}$$ Subtraindo a primeira da segunda, obtemos $2b=3\implies b=\dfrac{3}{2}$.`,
            r`**Ache $a$:** substituindo na primeira equação, $3a+3\cdot\dfrac{3}{2}=7\implies 3a=\dfrac{5}{2}\implies a=\dfrac{5}{6}$.`,
          ],
          answer: r`$y=\dfrac{5}{6}+\dfrac{3}{2}x$`,
          takeaway: r`Para qualquer ajuste de reta, $A^TA$ tem sempre a mesma cara: $\begin{bmatrix}m & \sum x_i\\ \sum x_i & \sum x_i^2\end{bmatrix}$.`,
        },
        {
          type: "warning",
          text: r`Não resolva só duas das equações originais: isso dá uma reta que passa exatamente por dois pontos e ignora os outros. Os mínimos quadrados usam **todos** os pontos ao mesmo tempo.`,
        },
      ],
    },
    {
      id: "conferir",
      title: "Conferindo o resultado e ajustando curvas",
      blocks: [
        {
          type: "text",
          text: r`Existe um teste rápido infalível para saber se você não errou conta no meio do caminho: o vetor resíduo $e=y-A\hat x$ tem que ser **ortogonal a cada coluna de $A$**!`,
        },
        {
          type: "formula",
          title: "Teste dos resíduos no ajuste de reta",
          text: r`Chamando os erros verticais de $e_i=y_i-(a+bx_i)$, temos obrigatoriamente $$\sum_{i=1}^m e_i = 0\qquad\text{e}\qquad \sum_{i=1}^m x_i e_i = 0.$$ A primeira soma vem da coluna de $1$'s; a segunda vem da coluna dos $x_i$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Conferindo os resíduos do Exemplo 1",
          open: true,
          statement: r`Verifique se a reta $y=\frac{5}{6}+\frac{3}{2}x$ do Exemplo 1 passa no teste de ortogonalidade dos resíduos e calcule o erro mínimo $\|e\|$.`,
          understand: r`Calculamos o valor previsto $\hat y_i=\frac{5}{6}+\frac{3}{2}x_i$ em $x=0,1,2$, depois os resíduos $e_i=y_i-\hat y_i$, e testamos as duas somas.`,
          steps: [
            r`**Calcule os resíduos $e_i=y_i-\hat y_i$:** em $(0,1)$, $\hat y_1=\frac{5}{6}\implies e_1=1-\frac{5}{6}=\frac{1}{6}$; em $(1,2)$, $\hat y_2=\frac{5}{6}+\frac{3}{2}=\frac{7}{3}\implies e_2=2-\frac{7}{3}=-\frac{1}{3}$; em $(2,4)$, $\hat y_3=\frac{5}{6}+3=\frac{23}{6}\implies e_3=4-\frac{23}{6}=\frac{1}{6}$.`,
            r`**Confira as duas somas:** a soma dos erros dá $\frac{1}{6}-\frac{1}{3}+\frac{1}{6}=0$ ✓, e a soma ponderada pelos $x_i$ dá $0\cdot\frac{1}{6}+1\cdot\left(-\frac{1}{3}\right)+2\cdot\frac{1}{6}=-\frac{1}{3}+\frac{1}{3}=0$ ✓.`,
            r`**Erro mínimo:** $\|e\|=\sqrt{\left(\frac{1}{6}\right)^2+\left(-\frac{1}{3}\right)^2+\left(\frac{1}{6}\right)^2}=\sqrt{\frac{1+4+1}{36}}=\frac{1}{\sqrt{6}}$.`,
          ],
          answer: r`As duas somas dão zero (conta certa!), e o erro mínimo é $\dfrac{1}{\sqrt{6}}$.`,
        },
        {
          type: "text",
          text: r`O mesmo método se adapta na hora para outros modelos:`,
        },
        {
          type: "list",
          items: [
            r`**Parábola ($y=a+bx+cx^2$):** acrescente uma terceira coluna com $x_i^2$ na matriz $A$ e resolva o sistema normal $3\times 3$.`,
            r`**Reta pela origem ($y=bx$):** $A$ tem só uma coluna com os $x_i$, dando direto $\hat b=\dfrac{\sum x_i y_i}{\sum x_i^2}$.`,
            r`**Exponencial ($y=Ce^{kx}$):** aplicando logaritmo natural, $\ln y=\ln C+kx$ vira um ajuste linear em $a=\ln C$ e $b=k$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para ajustar uma **parábola** $y=a+bx+cx^2$ a cinco pontos $(x_i,y_i)$ por mínimos quadrados, qual é o formato da matriz $A$?`,
          options: [
            {
              label: r`$5\times 3$, com colunas formadas por $1$, $x_i$ e $x_i^2$`,
              correct: true,
              feedback: r`Perfeito! Cada um dos $5$ pontos dá uma linha (equação $a+bx_i+cx_i^2=y_i$) e cada um dos $3$ parâmetros ($a,b,c$) dá uma coluna.`,
            },
            {
              label: r`$3\times 5$, com linhas formadas por $1$, $x_i$ e $x_i^2$`,
              feedback: r`Cuidado com a transposição: cada **equação** (ponto) é uma linha de $A$, e cada **incógnita** ($a,b,c$) é uma coluna, então $A$ é $5\times 3$.`,
            },
            {
              label: r`$5\times 2$, como na reta, elevando a solução ao quadrado`,
              feedback: r`Não se eleva uma reta ao quadrado: os parâmetros $a,b,c$ entram linearmente em $a+bx+cx^2$, então basta colocar a coluna extra de $x_i^2$ em $A$.`,
            },
          ],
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
