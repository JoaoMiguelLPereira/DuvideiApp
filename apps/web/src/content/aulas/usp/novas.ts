import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas escritas para o Cálculo da USP: Polinômio de Taylor de Três
 * Variáveis (Cálculo 2) e Série de Fourier - Tópicos Avançados (Cálculo 4).
 */

export const taylorTresVariaveis: Lesson = {
  slug: "polinomio-de-taylor-de-tres-variaveis",
  title: "Polinômio de Taylor de Três Variáveis",
  summary:
    "Aproximação linear e de segunda ordem de f(x, y, z) com o gradiente e a matriz hessiana, e o uso da hessiana para classificar pontos críticos.",
  goals: [
    "montar a aproximação linear e o Taylor de ordem 2 em três variáveis",
    "calcular a matriz hessiana",
    "classificar pontos críticos pela hessiana",
  ],
  sections: [
    {
      id: "para-que-serve",
      title: "Para que serve o Taylor em três variáveis?",
      blocks: [
        {
          type: "text",
          text: r`Em Cálculo 1, você usava a reta tangente (ordem 1) ou uma parábola (ordem 2) para aproximar uma função $f(x)$ perto de um ponto. Quando passamos para três variáveis — como uma temperatura $T(x,y,z)$ ou um potencial elétrico $V(x,y,z)$ —, o gráfico vive em quatro dimensões e não dá para enxergá-lo diretamente. O **Polinômio de Taylor** funciona como uma lupa local: ele troca uma função complicada perto de $P=(a,b,c)$ por um polinômio simples de grau 1 ou 2.`,
        },
        {
          type: "intuition",
          title: "Ordem 1 dá a inclinação; ordem 2 dá a curvatura",
          text: r`A **aproximação linear** $L(x,y,z)$ usa só as derivadas primeiras (o gradiente) e diz como a função varia em cada direção ao sair de $P$. Mas, num **ponto crítico** onde $\nabla f(P)=\mathbf 0$, o termo linear zera e a aproximação de ordem 1 fica constante — ela não consegue distinguir um vale (mínimo), um pico (máximo) ou uma sela. É aí que entra a **ordem 2**, trazendo a matriz hessiana para medir a concavidade.`,
        },
        {
          type: "recipe",
          title: "Qual ordem usar em cada tipo de questão?",
          steps: [
            r`**Estimativa numérica rápida ou erro relativo pequeno:** use a **aproximação linear $L$** (só precisa de $f(P)$ e $\nabla f(P)$).`,
            r`**Aproximação mais precisa ou variação perto de $\nabla f(P)=\mathbf 0$:** monte o **Taylor de ordem 2 ($P_2$)** com a matriz hessiana $H(P)$.`,
            r`**Classificar um ponto crítico $P$:** calcule $H(P)$ e teste os sinais dos seus **menores principais** $D_1, D_2, D_3$.`,
          ],
        },
      ],
    },
    {
      id: "formula",
      title: "Gradiente e hessiana",
      blocks: [
        {
          type: "text",
          text: r`Para não carregar $(x-a)$, $(y-b)$ e $(z-c)$ o tempo todo, definimos o vetor deslocamento $\mathbf h = (h,k,l) = (x-a,\,y-b,\,z-c)$ a partir do ponto base $P=(a,b,c)$.`,
        },
        {
          type: "formula",
          title: "Taylor de ordens 1 e 2 em P = (a, b, c)",
          text: r`Com $\mathbf h=\begin{pmatrix}x-a\\y-b\\z-c\end{pmatrix}=\begin{pmatrix}h\\k\\l\end{pmatrix}$: $$L(x,y,z)=f(P)+\nabla f(P)\cdot\mathbf h$$ $$P_2(x,y,z)=f(P)+\nabla f(P)\cdot\mathbf h+\frac12\,\mathbf h^{T}H(P)\,\mathbf h$$ onde $\nabla f(P)=\big(f_x(P),\,f_y(P),\,f_z(P)\big)$ é o gradiente e a **matriz hessiana** $H(P)$ reúne as nove derivadas parciais de segunda ordem: $$H(P)=\begin{pmatrix}f_{xx}(P)&f_{xy}(P)&f_{xz}(P)\\f_{yx}(P)&f_{yy}(P)&f_{yz}(P)\\f_{zx}(P)&f_{zy}(P)&f_{zz}(P)\end{pmatrix}.$$`,
        },
        {
          type: "text",
          text: r`Quando as derivadas segundas são contínuas, o Teorema de Schwarz garante que a ordem de derivação não importa ($f_{xy}=f_{yx}$, $f_{xz}=f_{zx}$ e $f_{yz}=f_{zy}$), ou seja, **$H$ é simétrica**. Por isso, ao multiplicar $\mathbf h^T H\mathbf h$, cada derivada pura ($f_{xx}h^2$) aparece **1 vez**, enquanto cada derivada mista aparece **2 vezes** ($f_{xy}hk+f_{yx}kh=2f_{xy}hk$). Ao multiplicar tudo por $\frac12$, o fator $2$ cancela nos termos mistos!`,
        },
        {
          type: "formula",
          title: "Forma expandida do termo quadrático (pronta para usar)",
          text: r`$$\frac12\,\mathbf h^TH(P)\,\mathbf h=\frac12\Big(f_{xx}(P)h^2+f_{yy}(P)k^2+f_{zz}(P)l^2\Big)+f_{xy}(P)hk+f_{xz}(P)hl+f_{yz}(P)kl$$`,
        },
        {
          type: "warning",
          text: r`Dois erros clássicos de prova: **(1)** deixar o $\frac12$ nos termos mistos (ele só fica nos termos puros $h^2, k^2, l^2$); **(2)** escrever $x,y,z$ puros quando o ponto não é a origem — lembre sempre de usar $h=x-a$, $k=y-b$ e $l=z-c$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Taylor de ordem 2 na origem",
          open: true,
          statement: r`Ache o polinômio de Taylor de ordem 2 de $f(x,y,z)=e^{x+y+z}$ na origem $P=(0,0,0)$.`,
          understand: r`Como o ponto é a origem, temos $h=x$, $k=y$ e $l=z$. Precisamos calcular $f$, as derivadas primeiras (gradiente) e as derivadas segundas (hessiana) em $(0,0,0)$, e depois encaixar na fórmula expandida de $P_2$.`,
          steps: [
            r`**Valor no ponto:** $f(0,0,0)=e^{0+0+0}=1$.`,
            r`**Gradiente:** pela regra da cadeia, $f_x=e^{x+y+z}\cdot 1$, $f_y=e^{x+y+z}$ e $f_z=e^{x+y+z}$. Na origem, todas valem $1$, logo $\nabla f(0,0,0)=(1,1,1)$ e a parte linear é $1+x+y+z$.`,
            r`**Matriz hessiana:** derivando mais uma vez, todas as 9 derivadas segundas ainda valem $e^{x+y+z}=1$ em $(0,0,0)$, então $H(0,0,0)=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$.`,
            r`**Termo quadrático:** pela forma expandida (com $\frac12$ apenas nos quadrados puros): $$\frac12(1\cdot x^2+1\cdot y^2+1\cdot z^2)+1\cdot xy+1\cdot xz+1\cdot yz=\frac12(x^2+y^2+z^2+2xy+2xz+2yz).$$`,
            r`**Simplificação final:** note que $x^2+y^2+z^2+2xy+2xz+2yz=(x+y+z)^2$.`,
          ],
          answer: r`$P_2(x,y,z)=1+(x+y+z)+\dfrac{(x+y+z)^2}{2}$`,
          takeaway: r`Sempre que $f$ depender de uma combinação linear $u=ax+by+cz$ (como $e^u$, $\cos u$ ou $\ln(1+u)$), você pode conferir a resposta substituindo $u$ no Taylor de 1 variável!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Estimativa numérica com a aproximação linear",
          open: true,
          statement: r`Estime $\sqrt{(1{,}1)^2+(1{,}9)^2+(2{,}1)^2}$ usando a aproximação linear de $f(x,y,z)=\sqrt{x^2+y^2+z^2}$ em $P=(1,2,2)$.`,
          understand: r`Escolhemos $P=(1,2,2)$ porque $1^2+2^2+2^2=9$ tem raiz exata e o ponto desejado $Q=(1{,}1;\,1{,}9;\,2{,}1)$ está bem perto de $P$. Calculamos $f(P)$ e $\nabla f(P)$, e aplicamos direto no pequeno deslocamento $\mathbf h=Q-P$.`,
          steps: [
            r`**Valor no ponto base:** $f(1,2,2)=\sqrt{1+4+4}=\sqrt{9}=3$.`,
            r`**Gradiente:** derivando $f=(x^2+y^2+z^2)^{1/2}$ pela regra da cadeia, $$f_x=\frac{2x}{2\sqrt{x^2+y^2+z^2}}=\frac{x}{f(x,y,z)},$$ e da mesma forma $f_y=\dfrac{y}{f}$ e $f_z=\dfrac{z}{f}$. Logo $\nabla f(1,2,2)=\left(\dfrac13,\,\dfrac23,\,\dfrac23\right)$.`,
            r`**Deslocamento até $Q$:** $$\mathbf h=(1{,}1-1,\;1{,}9-2,\;2{,}1-2)=(0{,}1;\,-0{,}1;\,0{,}1).$$`,
            r`**Aproximação linear:** $$L(Q)=3+\frac13(0{,}1)+\frac23(-0{,}1)+\frac23(0{,}1)=3+\frac{0{,}1-0{,}2+0{,}2}{3}=3+\frac{0{,}1}{3}\approx 3{,}033.$$`,
          ],
          answer: r`$\approx 3{,}033$`,
          pitfalls: [
            r`Errar o sinal de $\mathbf h$ em coordenadas menores que o ponto base: como $1{,}9<2$, o deslocamento em $y$ é $-0{,}1$.`,
          ],
          takeaway: r`Para estimativas numéricas, nunca expanda $(x-a)$ simbolicamente antes: calcule $\mathbf h=Q-P$ primeiro e faça direto o produto escalar $\nabla f(P)\cdot\mathbf h$.`,
        },
        {
          type: "checkpoint",
          question: r`Num ponto $P=(0,0,0)$, uma função tem $f_{xx}(P)=4$, $f_{yy}(P)=2$, $f_{zz}(P)=0$ e $f_{xy}(P)=3$ (demais derivadas mistas nulas). Qual é a parte quadrática correta de $P_2$?`,
          options: [
            {
              label: r`$2x^2+y^2+3xy$`,
              correct: true,
              feedback: r`Exato! Os termos puros dividem por $2$ ($\frac42x^2+\frac22y^2=2x^2+y^2$), enquanto o termo misto aparece duas vezes na matriz simétrica e cancela o $\frac12$, ficando $3xy$.`,
            },
            {
              label: r`$2x^2+y^2+\frac32xy$`,
              feedback: r`Cuidado: você manteve o $\frac12$ no termo misto $xy$, esquecendo que tanto $f_{xy}$ quanto $f_{yx}$ contribuem para ele.`,
            },
            {
              label: r`$4x^2+2y^2+6xy$`,
              feedback: r`Faltou multiplicar a forma quadrática inteira pelo fator $\frac12$ da fórmula de Taylor.`,
            },
          ],
        },
      ],
    },
    {
      id: "criticos",
      title: "Pontos críticos e classificação pela hessiana",
      blocks: [
        {
          type: "text",
          text: r`Quando $P$ é um ponto crítico ($\nabla f(P)=\mathbf 0$), o termo linear desaparece e, perto de $P$, o comportamento da função é comandado pelo termo quadrático: $$f(P+\mathbf h)-f(P)\approx \frac12\,\mathbf h^TH(P)\,\mathbf h.$$ Se essa forma quadrática for sempre positiva ($\mathbf h\ne\mathbf 0$), temos um **mínimo local**; se for sempre negativa, um **máximo local**; se mudar de sinal conforme a direção $\mathbf h$, um **ponto de sela**.`,
        },
        {
          type: "intuition",
          title: "O que são os menores principais?",
          text: r`Em 2 variáveis, você testava só $f_{xx}$ e $\det H$ ($2\times2$). Em 3 variáveis, é a mesma ideia em três degraus: olhamos a matriz "crescendo" pelo canto superior esquerdo — primeiro o elemento $1\times1$, depois o bloco $2\times2$ e por fim o determinante $3\times3$ inteiro.`,
        },
        {
          type: "formula",
          title: "Critério de Sylvester (menores principais de H)",
          text: r`Dada a hessiana $H(P)=\begin{pmatrix}f_{xx}&f_{xy}&f_{xz}\\f_{xy}&f_{yy}&f_{yz}\\f_{xz}&f_{yz}&f_{zz}\end{pmatrix}$ no ponto crítico $P$, calculamos: $$D_1=f_{xx},\qquad D_2=\det\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix},\qquad D_3=\det H(P).$$`,
        },
        {
          type: "list",
          items: [
            r`**$D_1>0$, $D_2>0$, $D_3>0$:** $H$ é **positiva definida** $\implies$ **mínimo local**.`,
            r`**$D_1<0$, $D_2>0$, $D_3<0$** (sinais alternando $-,+,-$): $H$ é **negativa definida** $\implies$ **máximo local**.`,
            r`**Fora desses dois padrões, com $D_3\ne 0$:** $H$ é **indefinida** $\implies$ **ponto de sela**.`,
            r`**$D_3=0$:** o teste da segunda ordem **não decide** (é preciso analisar a função diretamente perto de $P$).`,
          ],
        },
        {
          type: "compare",
          title: "Sinais de (D₁, D₂, D₃) — não confunda!",
          left: {
            label: "Extremos locais (definida)",
            tone: "good",
            items: [
              r`**Mínimo local:** $(+,+,+)$ — todos os três positivos.`,
              r`**Máximo local:** $(-,+,-)$ — começa negativo e alterna (repare que **$D_2>0$ nos dois casos**!).`,
            ],
          },
          right: {
            label: "Sela ou inconclusivo",
            tone: "bad",
            items: [
              r`**Sela (com $D_3\ne 0$):** qualquer outra combinação, como $(+,+,-)$, $(+,-,+)$ ou $(-,-,-)$.`,
              r`**Inconclusivo:** $D_3=0$ (ou algum menor nulo que impeça de ler o padrão sem testar direções).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Cuidado se aparecer $D_1=0$ ou $D_2=0$ mesmo com $D_3\ne 0$: se algum menor nulo quebrar a leitura dos sinais (por exemplo, $D_1=0$, $D_2=-1$, $D_3=-1$), **não** conclua máximo ou mínimo — teste diretamente o sinal de $\mathbf h^TH\mathbf h$ ao longo de direções simples (como os eixos coordenados).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Classificando um ponto crítico em 3D",
          open: true,
          statement: r`Verifique que a origem é ponto crítico de $f(x,y,z)=x^2+y^2+z^2-xy$ e classifique-a pela matriz hessiana.`,
          understand: r`Primeiro confirmamos $\nabla f(0,0,0)=\mathbf 0$. Depois montamos a hessiana, calculamos $D_1$, $D_2$ e $D_3$ em sequência e comparamos os sinais com os padrões de Sylvester.`,
          steps: [
            r`**Confirme o ponto crítico:** $f_x=2x-y$, $f_y=2y-x$ e $f_z=2z$. Na origem $(0,0,0)$, as três valem $0$, logo $\nabla f(0,0,0)=\mathbf 0$.`,
            r`**Monte a hessiana:** $f_{xx}=2$, $f_{yy}=2$, $f_{zz}=2$, $f_{xy}=-1$, $f_{xz}=0$ e $f_{yz}=0$: $$H(0,0,0)=\begin{pmatrix}2&-1&0\\-1&2&0\\0&0&2\end{pmatrix}.$$`,
            r`**Calcule os menores principais:** $D_1=f_{xx}=2>0$; $D_2=\det\begin{pmatrix}2&-1\\-1&2\end{pmatrix}=2\cdot2-(-1)^2=3>0$; e, expandindo $\det H$ pela última linha (que só tem o $2$ na diagonal), $D_3=2\cdot D_2=2\cdot 3=6>0$.`,
            r`**Classifique pelos sinais:** como $(D_1,D_2,D_3)=(+,+,+)$, $H$ é positiva definida.`,
          ],
          answer: r`A origem é um **mínimo local**.`,
          takeaway: r`Quando uma variável (como $z$) não se mistura com as outras na fórmula, sua linha e coluna ficam diagonais e $D_3$ sai imediatamente multiplicando esse termo da diagonal por $D_2$.`,
        },
        {
          type: "checkpoint",
          question: r`Num ponto crítico $P$, os menores principais da hessiana são $D_1=-2$, $D_2=7$ e $D_3=-42$. O que é $P$?`,
          options: [
            {
              label: r`Máximo local`,
              correct: true,
              feedback: r`Isso mesmo! Os sinais $(-,+,-)$ — $D_1<0$, $D_2>0$ e $D_3<0$ — indicam matriz negativa definida, ou seja, máximo local.`,
            },
            {
              label: r`Mínimo local`,
              feedback: r`No mínimo local, os três menores são positivos $(+,+,+)$. Aqui $D_1$ e $D_3$ são negativos.`,
            },
            {
              label: r`Ponto de sela`,
              feedback: r`Atenção: o padrão alternado $(-,+,-)$ é exatamente o do máximo local (lembre que $D_2>0$ também acontece no máximo!).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a aproximação linear de $f=xyz$ em $(1,1,1)$.`,
        hint: r`$\nabla f=(yz,xz,xy)$.`,
        steps: [r`$f=1$, $\nabla f=(1,1,1)$.`],
        answer: r`$L=1+(x-1)+(y-1)+(z-1)$`,
      },
      {
        statement: r`Ache a aproximação linear de $f=x^2+y^2+z^2$ em $(1,0,0)$.`,
        hint: r`$\nabla f=(2x,2y,2z)$.`,
        steps: [r`$f=1$, $\nabla f=(2,0,0)$.`],
        answer: r`$L=1+2(x-1)$`,
      },
      {
        statement: r`Calcule a hessiana de $f=xyz$.`,
        hint: r`As derivadas segundas puras são zero.`,
        steps: [r`$f_{xy}=z$, $f_{xz}=y$, $f_{yz}=x$.`],
        answer: r`$\begin{pmatrix}0&z&y\\z&0&x\\y&x&0\end{pmatrix}$`,
      },
    ],
    [
      {
        statement: r`Estime $\sqrt{(1{,}1)^2+(1{,}9)^2+(2{,}1)^2}$ com a aproximação linear em $(1,2,2)$.`,
        hint: r`$f=3$ e $\nabla f=\frac{(x,y,z)}f=\frac{(1,2,2)}3$.`,
        steps: [r`$3+\frac{0{,}1-0{,}2+0{,}2}3=3+\frac{0{,}1}3$.`],
        answer: r`$\approx3{,}033$ (exato: $3{,}038$)`,
      },
      {
        statement: r`Ache o Taylor de ordem 2 de $f=\cos(x+y+z)$ na origem.`,
        hint: r`Com $u=x+y+z$, $\cos u\approx1-\frac{u^2}2$.`,
        steps: [r`$\nabla f=\mathbf 0$ na origem e todas as derivadas segundas valem $-1$.`],
        answer: r`$1-\dfrac{(x+y+z)^2}2$`,
      },
      {
        statement: r`O volume de uma caixa é $V=xyz$. Se cada lado tem erro relativo de $1\%$, qual o erro relativo de $V$?`,
        hint: r`$\frac{dV}V=\frac{dx}x+\frac{dy}y+\frac{dz}z$.`,
        steps: [r`$1\%+1\%+1\%$.`],
        answer: r`$\approx3\%$`,
      },
    ],
    [
      {
        statement: r`Ache o Taylor de ordem 2 de $f=xyz$ em $(1,1,1)$ e compare com o produto exato.`,
        hint: r`Com $h=x-1$, $k=y-1$, $l=z-1$.`,
        steps: [
          r`$P_2=1+(h+k+l)+(hk+hl+kl)$.`,
          r`Exato: $(1+h)(1+k)(1+l)=1+h+k+l+hk+hl+kl+hkl$. Só falta o termo de ordem $3$.`,
        ],
        answer: r`$1+(h+k+l)+(hk+hl+kl)$`,
      },
      {
        statement: r`Ache o Taylor de ordem 2 de $f=\ln(1+x+2y+3z)$ na origem.`,
        hint: r`Com $u=x+2y+3z$, $\ln(1+u)\approx u-\frac{u^2}2$.`,
        steps: [r`Linear: $u$. Quadrático: $-\frac{u^2}2$.`],
        answer: r`$(x+2y+3z)-\dfrac{(x+2y+3z)^2}2$`,
      },
      {
        statement: r`Classifique o ponto crítico na origem de $f=x^2+y^2+z^2-xy$.`,
        hint: r`$H=\begin{pmatrix}2&-1&0\\-1&2&0\\0&0&2\end{pmatrix}$.`,
        steps: [r`$D_1=2$, $D_2=4-1=3$, $D_3=2\cdot3=6$: todos positivos.`],
        answer: r`Mínimo local`,
      },
    ],
    [
      {
        statement: r`Classifique a origem para $f=x^2+y^2-z^2$.`,
        hint: r`$H=\operatorname{diag}(2,2,-2)$.`,
        steps: [r`$D_1=2$, $D_2=4$, $D_3=-8$: não é o padrão de mínimo nem o de máximo.`],
        answer: r`Sela (cresce em $x$ e $y$, decresce em $z$)`,
      },
      {
        statement: r`Classifique a origem para $f=-x^2-2y^2-3z^2+xy$.`,
        hint: r`$H=\begin{pmatrix}-2&1&0\\1&-4&0\\0&0&-6\end{pmatrix}$.`,
        steps: [r`$D_1=-2<0$, $D_2=8-1=7>0$, $D_3=-6\cdot7=-42<0$: sinais alternando.`],
        answer: r`Máximo local`,
      },
      {
        statement: r`Mostre que, num ponto crítico, se a hessiana é positiva definida, então $f$ tem mínimo local.`,
        hint: r`Use $P_2$ e o fato de o resto ser de ordem $|\mathbf h|^3$.`,
        steps: [
          r`$f(P+\mathbf h)-f(P)=\frac12\mathbf h^TH\mathbf h+O(|\mathbf h|^3)$.`,
          r`Positiva definida: $\mathbf h^TH\mathbf h\ge m|\mathbf h|^2$ com $m>0$, que domina o resto para $\mathbf h$ pequeno.`,
        ],
        answer: r`$f(P+\mathbf h)>f(P)$ perto de $P$`,
      },
    ],
  ],
  moreTopics: ["Polinômio de Taylor", "Matriz hessiana", "Máximos e mínimos"],
};

export const fourierTopicosAvancados: Lesson = {
  slug: "serie-de-fourier-topicos-avancados",
  title: "Série de Fourier - Tópicos Avançados",
  summary:
    "Forma complexa, fenômeno de Gibbs, derivação e integração termo a termo, somas de séries numéricas e EDOs com forçamento periódico.",
  goals: [
    "escrever a série de Fourier na forma complexa",
    "integrar séries termo a termo e usar Parseval para somar séries",
    "resolver EDOs com forçamento periódico e reconhecer ressonância",
  ],
  sections: [
    {
      id: "visao-geral",
      title: "Para além de senos e cossenos",
      blocks: [
        {
          type: "text",
          text: r`Você já sabe decompor uma função periódica em senos e cossenos usando os coeficientes reais $a_n$ e $b_n$. Nesta aula, vamos transformar essa ferramenta em uma máquina de resolver problemas: condensar as integrais numa forma complexa única, extrair o valor exato de séries numéricas difíceis (como $\sum 1/n^2$ e $\sum 1/n^4$) e resolver EDOs quando a força externa é periódica.`,
        },
        {
          type: "recipe",
          title: "Os três blocos desta aula",
          steps: [
            r`**Forma complexa e Gibbs:** trocar $\cos$ e $\sen$ por exponenciais complexas $e^{in\pi x/L}$ e entender o excesso inevitável perto de saltos.`,
            r`**Termo a termo e Parseval:** saber quando é permitido derivar ou integrar a série e usar avaliação pontual ou Parseval para somar séries numéricas.`,
            r`**EDOs com forçamento periódico:** resolver harmônico por harmônico e identificar quando o sistema entra em ressonância.`,
          ],
        },
      ],
    },
    {
      id: "complexa",
      title: "Forma complexa e fenômeno de Gibbs",
      blocks: [
        {
          type: "text",
          text: r`Na forma real, cada harmônico exige duas integrais ($a_n$ com cosseno e $b_n$ com seno). Usando a fórmula de Euler ($\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$ e $\sen\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$), podemos juntar as duas famílias numa única série de exponenciais complexas, pagando apenas o preço de somar sobre inteiros positivos **e** negativos.`,
        },
        {
          type: "formula",
          title: "Série complexa no intervalo (−L, L)",
          text: r`$$f(x)=\sum_{n=-\infty}^{\infty}c_n\,e^{in\pi x/L},\qquad c_n=\frac{1}{2L}\int_{-L}^{L}f(x)\,e^{-in\pi x/L}\,dx\quad(n\in\mathbb Z).$$ Repare nos sinais: a série usa $+in\pi x/L$ e a integral do coeficiente usa $-in\pi x/L$.`,
        },
        {
          type: "intuition",
          title: "Ligação direta com os coeficientes reais aₙ e bₙ",
          text: r`Se $f$ é real e você já conhece $a_n$ e $b_n$, **não precisa integrar de novo**! Para $n\ge 1$, vale $c_n=\dfrac{a_n-ib_n}{2}$ e $c_{-n}=\dfrac{a_n+ib_n}{2}=\overline{c_n}$; para o termo constante, $c_0=\dfrac{a_0}{2}$. O fato de $c_{-n}$ ser o conjugado de $c_n$ é exatamente o que faz as partes imaginárias se cancelarem quando somamos $+n$ e $-n$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando coeficientes complexos pela forma real",
          open: true,
          statement: r`Sabendo que a série real de $f(x)=x$ em $(-\pi,\pi)$ é $x=2\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}\sen(nx)$, encontre os coeficientes complexos $c_n$.`,
          understand: r`Como $f$ é ímpar, $a_0=0$ e $a_n=0$ para todo $n\ge 1$, enquanto $b_n=\dfrac{2(-1)^{n+1}}{n}$. Em vez de fazer integração por partes com $e^{-inx}$, convertemos direto usando $c_n=\dfrac{a_n-ib_n}{2}$.`,
          steps: [
            r`**Para $n=0$:** como $a_0=0$, temos $c_0=\dfrac{a_0}{2}=0$.`,
            r`**Para $n\ge 1$:** substituindo $a_n=0$ e $b_n=\dfrac{2(-1)^{n+1}}{n}$: $$c_n=\frac{0-ib_n}{2}=-\frac{i}{2}\cdot\frac{2(-1)^{n+1}}{n}=-\frac{i(-1)^{n+1}}{n}=\frac{i(-1)^n}{n},$$ usando que $-(-1)^{n+1}=(-1)^n$.`,
            r`**Para $n<0$:** escrevendo $n=-k$ com $k\ge 1$, usamos $c_{-k}=\overline{c_k}$: $$c_{-k}=\overline{\left(\frac{i(-1)^k}{k}\right)}=\frac{-i(-1)^k}{k}=\frac{i(-1)^{-k}}{-k},$$ que coincide com a mesma fórmula $\dfrac{i(-1)^n}{n}$ para todo $n\ne 0$!`,
          ],
          answer: r`$c_0=0$ e $c_n=\dfrac{i(-1)^n}{n}$ para $n\ne 0$`,
          pitfalls: [
            r`Errar o sinal de $i$ na fórmula de conversão: lembre que $c_n=\frac{a_n-ib_n}{2}$ tem sinal de **menos** para $n\ge 1$.`,
          ],
          takeaway: r`Se $f$ já vem como combinação de exponenciais (ex.: $e^{ix}$), nem integre: leia os $c_n$ por comparação direta com $\sum c_n e^{inx}$!`,
        },
        {
          type: "text",
          text: r`Quando uma função periódica tem uma **descontinuidade de salto** (como a onda quadrada ou a extensão periódica de $f(x)=x$ nas pontas $\pm\pi$), a série de Fourier converge para o ponto médio do salto, mas as somas parciais $S_N(x)$ apresentam um comportamento famoso ao redor dele:`,
        },
        {
          type: "intuition",
          title: "Fenômeno de Gibbs: o excesso de 9% que não some",
          text: r`Perto de um salto de altura $\Delta$, as somas parciais $S_N(x)$ sempre **ultrapassam** o valor da função por cerca de **$9\%$ da altura do salto** ($\approx 0{,}09\,\Delta$). Ao aumentar o número de termos $N$, esse pico **não abaixa** — ele apenas fica mais estreito e se aproxima do ponto de salto.`,
        },
        {
          type: "checkpoint",
          question: r`Uma onda periódica dá um salto de altura $2$ em $x=0$ (vai de $-1$ à esquerda para $+1$ à direita). O que ocorre com as somas parciais $S_N(x)$ perto de $x=0$ quando somamos muitos termos?`,
          options: [
            {
              label: r`Elas passam do valor da função por cerca de $0{,}18$, e esse excesso não diminui quando $N$ cresce.`,
              correct: true,
              feedback: r`Correto! Pelo fenômeno de Gibbs, a ultrapassagem fica em cerca de $9\%$ do salto ($0{,}09\cdot 2\approx 0{,}18$); aumentar $N$ só deixa o pico mais fino.`,
            },
            {
              label: r`O pico de erro vai diminuindo até desaparecer quando $N\to\infty$.`,
              feedback: r`Cuidado: essa é a pegadinha clássica! Como há um salto, a convergência não é uniforme e o pico de $\approx 9\%$ permanece para qualquer $N$.`,
            },
            {
              label: r`A série diverge no intervalo inteiro.`,
              feedback: r`Não diverge no intervalo todo: fora do salto ela converge normalmente para $f(x)$, e no salto converge para o ponto médio ($0$).`,
            },
          ],
        },
      ],
    },
    {
      id: "termo-a-termo",
      title: "Termo a termo, Parseval e somas famosas",
      blocks: [
        {
          type: "text",
          text: r`Além de gerar novas séries sem integrar tudo do zero, as séries de Fourier servem para calcular somas infinitas numéricas. Para manipular uma série com segurança, você precisa saber a diferença entre **integrar** e **derivar** termo a termo:`,
        },
        {
          type: "compare",
          title: "Integrar termo a termo vs. Derivar termo a termo",
          left: {
            label: "Integrar termo a termo (pode sempre)",
            tone: "good",
            items: [
              r`Vale para **toda** função integrável, mesmo com saltos.`,
              r`Melhora a convergência: cada coeficiente ganha um fator $\dfrac{1}{n}$ no denominador.`,
              r`Não esqueça a **constante de integração $C$**: ela vale $\dfrac{a_0}{2}$ da nova função (sua média no intervalo).`,
            ],
          },
          right: {
            label: "Derivar termo a termo (exigente!)",
            tone: "bad",
            items: [
              r`Exige que a **extensão periódica** de $f$ seja **contínua em toda parte** (inclusive nas pontas: $f(-L)=f(L)$!) e que $f'$ seja seccionalmente suave.`,
              r`Piora a convergência: multiplica os termos por $n$.`,
              r`Se houver salto nas pontas (como $f(x)=x$ em $(-\pi,\pi)$), derivar gera uma série **divergente**!`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Cheque **sempre** se $f(-L)=f(L)$ antes de derivar uma série termo a termo! Para $f(x)=x$ em $(-\pi,\pi)$, temos $f(-\pi)=-\pi\ne \pi=f(\pi)$. Se você derivar $2\sum\frac{(-1)^{n+1}}{n}\sen(nx)$, obtém $2\sum(-1)^{n+1}\cos(nx)$, cujo termo geral nem tende a zero — portanto diverge e **não** representa $f'(x)=1$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Integrando para achar a série de x² e ∑ 1/n²",
          open: true,
          statement: r`Partindo de $x=2\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}\sen(nx)$ em $(-\pi,\pi)$, integre termo a termo para achar a série de $x^2$ e calcule $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2}$.`,
          understand: r`Integrar termo a termo é sempre permitido. Integramos cada $\sen(nx)$ para obter cossenos, achamos a constante $C$ pela média de $\frac{x^2}{2}$ em $[-\pi,\pi]$ e depois avaliamos a série num ponto estratégico ($x=\pi$) para eliminar o sinal alternado.`,
          steps: [
            r`**Integre termo a termo:** usando $\int\sen(nx)\,dx=-\dfrac{\cos(nx)}{n}$ e notando que $-(-1)^{n+1}=(-1)^n$: $$\frac{x^2}{2}=C+2\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos(nx).$$`,
            r`**Calcule a constante $C$ (valor médio em $(-\pi,\pi)$):** como cada $\cos(nx)$ tem integral nula no período, sobra apenas a média de $\frac{x^2}{2}$: $$C=\frac{1}{2\pi}\int_{-\pi}^{\pi}\frac{x^2}{2}\,dx=\frac{1}{2\pi}\left[\frac{x^3}{6}\right]_{-\pi}^{\pi}=\frac{1}{2\pi}\cdot\frac{2\pi^3}{6}=\frac{\pi^2}{6}.$$`,
            r`**Multiplique tudo por $2$** para isolar $x^2$: $$x^2=\frac{\pi^2}{3}+4\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos(nx),\qquad x\in[-\pi,\pi].$$ (Como $(-\pi)^2=\pi^2$, não há salto nas pontas e a igualdade vale até nos extremos!)`,
            r`**Avalie em $x=\pi$:** como $\cos(n\pi)=(-1)^n$, o fator $(-1)^n\cos(n\pi)=(-1)^{2n}=1$ some com a alternância de sinais: $$\pi^2=\frac{\pi^2}{3}+4\sum_{n=1}^{\infty}\frac{1}{n^2}\implies 4\sum_{n=1}^{\infty}\frac{1}{n^2}=\frac{2\pi^2}{3}\implies \sum_{n=1}^{\infty}\frac{1}{n^2}=\frac{\pi^2}{6}.$$`,
          ],
          answer: r`$x^2=\dfrac{\pi^2}{3}+4\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos(nx)$ e $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2}=\frac{\pi^2}{6}$`,
          takeaway: r`Para somar séries numéricas por avaliação: use $x=\pi$ quando quiser cancelar um $(-1)^n$ (pois $\cos n\pi=(-1)^n$), e use $x=0$ quando quiser manter a série como está (pois $\cos 0=1$).`,
        },
        {
          type: "text",
          text: r`A outra grande ferramenta para calcular somas de séries numéricas — especialmente quando queremos quadrados dos coeficientes, como $\sum\frac{1}{n^2}$ ou $\sum\frac{1}{n^4}$ — é a **Identidade de Parseval**, que iguala a energia média do sinal no tempo à soma das energias de cada harmônico.`,
        },
        {
          type: "formula",
          title: "Identidade de Parseval em (−L, L)",
          text: r`Para a série real $f(x)\sim\dfrac{a_0}{2}+\displaystyle\sum_{n=1}^{\infty}\big(a_n\cos\tfrac{n\pi x}{L}+b_n\sen\tfrac{n\pi x}{L}\big)$: $$\frac{1}{L}\int_{-L}^{L}\big(f(x)\big)^2\,dx=\frac{a_0^2}{2}+\sum_{n=1}^{\infty}\big(a_n^2+b_n^2\big).$$ E na forma complexa: $$\frac{1}{2L}\int_{-L}^{L}|f(x)|^2\,dx=\sum_{n=-\infty}^{\infty}|c_n|^2.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Somando séries com Parseval",
          open: true,
          statement: r`A onda quadrada ($f(x)=1$ em $(0,\pi)$ e $f(x)=-1$ em $(-\pi,0)$) tem $a_n=0$ e $b_n=\dfrac{4}{n\pi}$ para $n$ ímpar ($b_n=0$ para $n$ par). Use Parseval para calcular $\displaystyle\sum_{n\text{ ímpar}}\frac{1}{n^2}$.`,
          understand: r`Queremos $\frac{1}{n^2}$, que aparece naturalmente quando elevamos $b_n=\frac{4}{n\pi}$ ao quadrado na Identidade de Parseval com $L=\pi$.`,
          steps: [
            r`**Calcule o lado esquerdo (com $L=\pi$):** em todo o intervalo $(-\pi,\pi)$ (exceto $x=0$), temos $(f(x))^2=(\pm 1)^2=1$: $$\frac{1}{\pi}\int_{-\pi}^{\pi}1\,dx=\frac{2\pi}{\pi}=2.$$`,
            r`**Monte o lado direito:** como $a_0=0$ e $a_n=0$, sobram apenas os $b_n^2$ para $n$ ímpar: $$\sum_{n\text{ ímpar}}\left(\frac{4}{n\pi}\right)^2=\frac{16}{\pi^2}\sum_{n\text{ ímpar}}\frac{1}{n^2}.$$`,
            r`**Iguale os dois lados e isole a soma:** $$2=\frac{16}{\pi^2}\sum_{n\text{ ímpar}}\frac{1}{n^2}\implies \sum_{n\text{ ímpar}}\frac{1}{n^2}=\frac{2\pi^2}{16}=\frac{\pi^2}{8}.$$`,
          ],
          answer: r`$\displaystyle\sum_{n\text{ ímpar}}\frac{1}{n^2}=\frac{\pi^2}{8}$`,
          pitfalls: [
            r`Na forma real, o fator da frente é $\frac{1}{L}$ (em $(-\pi,\pi)$, é $\frac{1}{\pi}$, e não $\frac{1}{2\pi}$) — e não esqueça do $\frac{1}{2}$ em $\frac{a_0^2}{2}$ quando $a_0\ne 0$.`,
          ],
        },
      ],
    },
    {
      id: "edo",
      title: "EDO com forçamento periódico e ressonância",
      blocks: [
        {
          type: "text",
          text: r`Considere um oscilador massa-mola sem atrito sob ação de uma força externa $2\pi$-periódica $f(x)$: $$y''+\omega_0^2y=f(x),$$ onde $\omega_0>0$ é a **frequência natural** do sistema. Como a EDO é linear, podemos expandir $f(x)$ em série de Fourier e resolver o problema **harmônico por harmônico**, somando as respostas no final (princípio da superposição).`,
        },
        {
          type: "formula",
          title: "Solução periódica harmônico por harmônico",
          text: r`Se $f(x)=\dfrac{a_0}{2}+\displaystyle\sum_{n=1}^{\infty}\big(a_n\cos(nx)+b_n\sen(nx)\big)$ e nenhum harmônico presente em $f$ tem $n=\omega_0$, procuramos $y_p(x)=\dfrac{A_0}{2}+\displaystyle\sum_{n=1}^{\infty}\big(A_n\cos(nx)+B_n\sen(nx)\big)$. Substituindo na EDO: $$A_0=\frac{a_0}{\omega_0^2},\qquad A_n=\frac{a_n}{\omega_0^2-n^2},\qquad B_n=\frac{b_n}{\omega_0^2-n^2}.$$`,
        },
        {
          type: "intuition",
          title: "Por que aparece ω₀² − n² no denominador?",
          text: r`Ao derivar $\cos(nx)$ ou $\sen(nx)$ duas vezes, sai um fator $-n^2$. Assim, $y_p''+\omega_0^2y_p$ transforma $B_n\sen(nx)$ em $(\omega_0^2-n^2)B_n\sen(nx)$. Igualando ao termo $b_n\sen(nx)$ de $f(x)$, basta dividir por $\omega_0^2-n^2$!`,
        },
        {
          type: "recipe",
          title: "Roteiro rápido para EDO + ressonância",
          steps: [
            r`Leia $\omega_0$ com atenção a partir de $\omega_0^2$ na EDO (ex.: em $y''+9y=f$, temos $\omega_0^2=9\implies \omega_0=3$).`,
            r`Olhe quais harmônicos $n$ realmente aparecem na série de $f$ (isto é, têm $a_n\ne 0$ ou $b_n\ne 0$).`,
            r`Se o harmônico $n=\omega_0$ aparecer em $f$, ocorre **ressonância**: o denominador zera e **não existe solução periódica**.`,
            r`Caso contrário, cada termo de $y_p$ sai direto dividindo o coeficiente correspondente de $f$ por $\omega_0^2-n^2$.`,
          ],
        },
        {
          type: "warning",
          text: r`Na ressonância, não basta $\omega_0$ ser um número inteiro: é preciso que o harmônico $n=\omega_0$ **apareça** na série de $f$! A onda quadrada, por exemplo, só tem harmônicos **ímpares** ($n=1,3,5,\dots$): com $\omega_0=2$ ($y''+4y=f$) **não** há ressonância e existe solução periódica; já com $\omega_0=3$ ($y''+9y=f$) há ressonância.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Encontrando a solução periódica",
          open: true,
          statement: r`Ache uma solução periódica de $y''+4y=\sen(x)+\sen(3x)$.`,
          understand: r`Aqui $\omega_0^2=4$ ($\omega_0=2$). A força $f(x)$ já está escrita como soma de senos com $n=1$ e $n=3$. Como nenhum dos dois é igual a $\omega_0=2$, não há ressonância e podemos calcular $B_1$ e $B_3$ direto pela fórmula.`,
          steps: [
            r`**Identifique os coeficientes da força:** $b_1=1$ (de $\sen x$) e $b_3=1$ (de $\sen 3x$); todos os demais coeficientes são zero.`,
            r`**Calcule $B_n=\dfrac{b_n}{\omega_0^2-n^2}$ com $\omega_0^2=4$:** para $n=1$, fica $B_1=\dfrac{1}{4-1^2}=\dfrac13$; para $n=3$, fica $B_3=\dfrac{1}{4-3^2}=\dfrac{1}{4-9}=-\dfrac15$.`,
            r`**Monte a solução periódica:** junte os dois termos obtidos.`,
          ],
          answer: r`$y_p(x)=\dfrac{\sen x}{3}-\dfrac{\sen(3x)}{5}$`,
          takeaway: r`Quando $n>\omega_0$, o denominador $\omega_0^2-n^2$ fica negativo e inverte o sinal do harmônico na resposta — isso significa apenas que aquele modo oscila em oposição de fase com a força.`,
        },
        {
          type: "checkpoint",
          question: r`Seja $f(x)$ a onda quadrada ímpar em $(-\pi,\pi)$, cuja série tem apenas harmônicos ímpares ($n=1,3,5,\dots$). Qual das EDOs abaixo entra em **ressonância** (não tem solução periódica)?`,
          options: [
            {
              label: r`$y''+4y=f(x)$`,
              feedback: r`Aqui $\omega_0=2$ (par). Como a onda quadrada só possui harmônicos ímpares, $b_2=0$ — então o modo $n=2$ não é excitado e há solução periódica!`,
            },
            {
              label: r`$y''+9y=f(x)$`,
              correct: true,
              feedback: r`Exato! Aqui $\omega_0=3$ (ímpar), que aparece na série da onda quadrada com $b_3=\frac{4}{3\pi}\ne 0$. Esse termo zera $9-3^2$ e gera ressonância.`,
            },
            {
              label: r`$y''+5y=f(x)$`,
              feedback: r`Aqui $\omega_0=\sqrt{5}$, que não é inteiro — logo $5-n^2$ nunca zera para nenhum $n\in\mathbb N$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Se $a_n$ e $b_n$ são os coeficientes reais, quanto vale $c_n$ ($n\ge1$)? E $c_{-n}$?`,
        hint: r`$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2$, $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$.`,
        steps: [r`$c_n=\frac{a_n-ib_n}2$ e $c_{-n}=\frac{a_n+ib_n}2=\overline{c_n}$.`],
        answer: r`$c_n=\dfrac{a_n-ib_n}2$, $c_{-n}=\overline{c_n}$`,
      },
      {
        statement: r`Qual a série complexa de $f(x)=e^{ix}$ em $(-\pi,\pi)$?`,
        hint: r`Ela já é um termo da série.`,
        steps: [r`$c_1=1$ e todos os outros $c_n=0$.`],
        answer: r`$c_1=1$, os demais zero`,
      },
      {
        statement: r`Perto de um salto de altura $2$, de quanto as somas parciais passam do valor da função?`,
        hint: r`Gibbs: cerca de $9\%$ do salto.`,
        steps: [r`$0{,}09\cdot2$.`],
        answer: r`$\approx0{,}18$, por mais termos que se somem`,
      },
    ],
    [
      {
        statement: r`Ache os coeficientes complexos de $f(x)=x$ em $(-\pi,\pi)$.`,
        hint: r`A série real é $x=2\sum\frac{(-1)^{n+1}}n\sin nx$; use $c_n=-\frac{ib_n}2$.`,
        steps: [r`$c_n=-\dfrac i2\cdot\dfrac{2(-1)^{n+1}}n=\dfrac{i(-1)^n}n$ para $n\ne0$; $c_0=0$.`],
        answer: r`$c_n=\dfrac{i(-1)^n}{n}$ ($n\ne0$), $c_0=0$`,
      },
      {
        statement: r`Use a série de $x^2$ em $x=0$ para calcular $\sum\frac{(-1)^{n+1}}{n^2}$.`,
        hint: r`$0=\frac{\pi^2}3+4\sum\frac{(-1)^n}{n^2}$.`,
        steps: [r`$\sum\frac{(-1)^{n+1}}{n^2}=\frac{\pi^2}{12}$.`],
        answer: r`$\dfrac{\pi^2}{12}$`,
      },
      {
        statement: r`Ache uma solução periódica de $y''+4y=\sin x+\sin3x$.`,
        hint: r`$B_n=\frac{b_n}{4-n^2}$.`,
        steps: [r`$B_1=\frac13$ e $B_3=\frac1{4-9}=-\frac15$.`],
        answer: r`$y_p=\dfrac{\sin x}3-\dfrac{\sin3x}5$`,
      },
    ],
    [
      {
        statement: r`Use Parseval na série de $f(x)=x$ em $(-\pi,\pi)$ para achar $\sum\frac1{n^2}$.`,
        hint: r`$\frac1\pi\int_{-\pi}^\pi x^2\,dx=\sum b_n^2$, com $b_n=\frac{2(-1)^{n+1}}n$.`,
        steps: [r`$\frac{2\pi^2}3=\sum\frac4{n^2}$.`],
        answer: r`$\dfrac{\pi^2}6$`,
      },
      {
        statement: r`Integre termo a termo $x=2\sum\frac{(-1)^{n+1}}n\sin nx$ para obter a série de $x^2$.`,
        hint: r`A constante de integração é a média de $\frac{x^2}2$ em $(-\pi,\pi)$.`,
        steps: [
          r`$\frac{x^2}2=C-2\sum\frac{(-1)^{n+1}}{n^2}\cos nx$.`,
          r`$C=\frac1{2\pi}\int_{-\pi}^\pi\frac{x^2}2dx=\frac{\pi^2}6$.`,
        ],
        answer: r`$x^2=\dfrac{\pi^2}3+4\displaystyle\sum\frac{(-1)^n}{n^2}\cos nx$`,
      },
      {
        statement: r`A onda quadrada ($1$ em $(0,\pi)$, $-1$ em $(-\pi,0)$) tem $b_n=\frac4{n\pi}$ para $n$ ímpar. Use Parseval para achar $\sum_{n\text{ ímpar}}\frac1{n^2}$.`,
        hint: r`$\frac1\pi\int f^2=2$.`,
        steps: [r`$2=\sum_{\text{ímpar}}\frac{16}{n^2\pi^2}$.`],
        answer: r`$\dfrac{\pi^2}8$`,
      },
    ],
    [
      {
        statement: r`Use Parseval na série de $x^2$ para mostrar que $\sum\frac1{n^4}=\frac{\pi^4}{90}$.`,
        hint: r`$a_0=\frac{2\pi^2}3$ e $a_n=\frac{4(-1)^n}{n^2}$; $\frac1\pi\int f^2=\frac{a_0^2}2+\sum a_n^2$.`,
        steps: [
          r`$\frac1\pi\int_{-\pi}^\pi x^4dx=\frac{2\pi^4}5$ e $\frac{a_0^2}2=\frac{2\pi^4}9$.`,
          r`$\sum\frac{16}{n^4}=\frac{2\pi^4}5-\frac{2\pi^4}9=\frac{8\pi^4}{45}$.`,
        ],
        answer: r`$\displaystyle\sum\frac1{n^4}=\frac{\pi^4}{90}$`,
      },
      {
        statement: r`A equação $y''+4y=f$, com $f$ a onda quadrada, tem solução periódica? E $y''+9y=f$?`,
        hint: r`A onda quadrada só tem harmônicos ímpares.`,
        steps: [
          r`$\omega_0=2$: o harmônico $2$ não aparece, então há solução periódica $y_p=\sum_{\text{ímpar}}\frac{4}{n\pi(4-n^2)}\sin nx$.`,
          r`$\omega_0=3$: o harmônico $3$ aparece ($b_3=\frac4{3\pi}$): ressonância, sem solução periódica.`,
        ],
        answer: r`Com $4y$ sim; com $9y$ não (ressonância em $n=3$)`,
      },
      {
        statement: r`Por que não dá para derivar termo a termo a série de $f(x)=x$ em $(-\pi,\pi)$?`,
        hint: r`Derive e veja se a série resultante converge.`,
        steps: [
          r`A extensão periódica de $x$ salta nas pontas.`,
          r`Derivando, daria $2\sum(-1)^{n+1}\cos nx$, cujos termos nem tendem a zero: diverge (e não representa $f'=1$).`,
        ],
        answer: r`A extensão periódica tem salto; a série derivada diverge`,
      },
    ],
  ],
  moreTopics: ["Série de Fourier", "Identidade de Parseval", "Ressonância"],
};
