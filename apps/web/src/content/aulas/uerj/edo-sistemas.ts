import type { Lesson } from "../types";

const r = String.raw;

/**
 * Bloco de Sistemas de EDO de Equações Diferenciais Ordinárias da UERJ:
 * introdução, sistema não homogêneo, pontos críticos e retrato de fase e
 * equação de diferença.
 */

export const introducaoAosSistemas: Lesson = {
  slug: "introducao-aos-sistemas-de-edos",
  title: "Introdução aos Sistemas de EDO's",
  summary:
    "Várias funções que mudam ao mesmo tempo e dependem umas das outras: notação matricial, plano de fase e a conversão de EDOs de ordem alta.",
  goals: [
    "escrever um sistema linear na forma x' = Ax",
    "transformar uma EDO de ordem n num sistema de 1ª ordem",
    "conferir soluções e resolver sistemas simples por eliminação",
  ],
  sections: [
    {
      id: "notacao",
      title: "O que é um sistema de EDOs e como lê-lo no plano de fase",
      blocks: [
        {
          type: "text",
          text: r`Até aqui você resolveu EDOs com uma única função incógnita $y(t)$. Na prática, porém, quase tudo varia em conjunto: dois tanques de mistura ligados entre si, populações de predadores e presas, circuitos acoplados ou até posição e velocidade de um mesmo corpo. Um **sistema de EDOs** descreve essas várias quantidades variando ao mesmo tempo, em que a derivada de uma depende do valor das outras.`,
        },
        {
          type: "intuition",
          title: "Pense em duas contas bancárias interligadas",
          text: r`Se a conta $x(t)$ transfere dinheiro continuamente para a conta $y(t)$ e vice-versa, não dá para descobrir o saldo de $x$ olhando só para $x$: você precisa acompanhar o par $\mathbf x(t)=\begin{pmatrix}x(t)\\y(t)\end{pmatrix}$ como um único estado que evolui junto no tempo.`,
        },
        {
          type: "formula",
          title: "Forma matricial de um sistema linear 2 × 2",
          text: r`$$\begin{cases}x'=ax+by\\y'=cx+dy\end{cases}\quad\Longleftrightarrow\quad \mathbf x'(t)=A\mathbf x(t),\quad \mathbf x=\begin{pmatrix}x\\y\end{pmatrix},\quad A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$$ Aqui $t$ é a variável independente (em geral o tempo), $x'=dx/dt$ e $y'=dy/dt$ são as derivadas de cada componente, e a matriz $A$ guarda os coeficientes constantes: a primeira linha vem da equação de $x'$ e a segunda, da equação de $y'$.`,
        },
        {
          type: "text",
          text: r`Em vez de desenhar gráficos separados de $x(t)$ e $y(t)$ contra $t$, costumamos marcar o ponto $(x(t),y(t))$ no **plano de fase** $xy$. Conforme $t$ cresce, esse ponto traça uma curva orientada chamada **órbita** (ou trajetória), e o conjunto dessas curvas forma o **retrato de fase**. Os pontos onde $x'=0$ e $y'=0$ ao mesmo tempo são os **pontos de equilíbrio**: se o sistema começa neles, não sai mais do lugar.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Montando a matriz e conferindo uma solução",
          open: true,
          statement: r`Considere o sistema $x'=2x-y$, $y'=x$. (a) Escreva-o na forma $\mathbf x'=A\mathbf x$. (b) Verifique se $\mathbf x(t)=e^t\begin{pmatrix}1\\1\end{pmatrix}$ é solução.`,
          understand: r`Para montar $A$, alinhamos os coeficientes de $x$ na 1ª coluna e os de $y$ na 2ª coluna. Para conferir uma candidata $\mathbf x(t)$, calculamos $\mathbf x'(t)$ de um lado, $A\mathbf x(t)$ do outro, e comparamos.`,
          steps: [
            r`**Monte a matriz $A$ linha por linha:** escrevendo $x'=2x+(-1)y$ e $y'=1x+0y$, temos $$A=\begin{pmatrix}2&-1\\1&0\end{pmatrix}.$$`,
            r`**Derive a candidata componente a componente:** como $\mathbf x(t)=\begin{pmatrix}e^t\\e^t\end{pmatrix}$, derivar em $t$ dá $$\mathbf x'(t)=\begin{pmatrix}e^t\\e^t\end{pmatrix}=e^t\begin{pmatrix}1\\1\end{pmatrix}.$$`,
            r`**Calcule $A\mathbf x(t)$:** $$A\mathbf x(t)=e^t\begin{pmatrix}2&-1\\1&0\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=e^t\begin{pmatrix}2\cdot 1-1\cdot 1\\1\cdot 1+0\cdot 1\end{pmatrix}=e^t\begin{pmatrix}1\\1\end{pmatrix}.$$`,
            r`**Compare os dois lados:** como $\mathbf x'(t)=A\mathbf x(t)$ para todo $t$, a função dada satisfaz o sistema.`,
          ],
          answer: r`$A=\begin{pmatrix}2&-1\\1&0\end{pmatrix}$; sim, $\mathbf x(t)=e^t(1,1)$ é solução`,
          takeaway: r`Para conferir qualquer solução de sistema linear, basta derivar cada entrada e checar se $\mathbf x'=A\mathbf x$.`,
        },
        {
          type: "checkpoint",
          question: r`No sistema $x'=3y-x$ e $y'=4x$, qual é a matriz $A$ em $\mathbf x'=A\mathbf x$?`,
          options: [
            {
              label: r`$A=\begin{pmatrix}3&-1\\4&0\end{pmatrix}$`,
              feedback: r`Atenção à ordem das variáveis! Em $3y-x=-1x+3y$, o coeficiente de $x$ (1ª coluna) é $-1$ e o de $y$ (2ª coluna) é $3$.`,
            },
            {
              label: r`$A=\begin{pmatrix}-1&3\\4&0\end{pmatrix}$`,
              correct: true,
              feedback: r`Exato! Organizando sempre como $ax+by$, a 1ª linha é $(-1,\;3)$ e a 2ª linha, de $4x+0y$, é $(4,\;0)$.`,
            },
            {
              label: r`$A=\begin{pmatrix}-1&4\\3&0\end{pmatrix}$`,
              feedback: r`Você colocou as equações nas colunas em vez das linhas. Cada equação do sistema forma uma linha da matriz $A$.`,
            },
          ],
        },
      ],
    },
    {
      id: "conversao",
      title: "EDO de ordem alta vira sistema (e como resolver por eliminação)",
      blocks: [
        {
          type: "text",
          text: r`Existe uma ponte direta nos dois sentidos entre EDOs de ordem alta e sistemas de 1ª ordem. Por um lado, **toda EDO de ordem $n$ pode virar um sistema de $n$ equações de 1ª ordem** — é assim que algoritmos numéricos no computador resolvem EDOs de 2ª ou 3ª ordem. Por outro, sistemas $2\times 2$ simples podem ser resolvidos **por eliminação**, voltando para uma única EDO de 2ª ordem.`,
        },
        {
          type: "formula",
          title: "Convertendo EDO de ordem n em sistema de 1ª ordem",
          text: r`Para $y''+p\,y'+q\,y=g(t)$, defina as novas variáveis $x_1=y$ e $x_2=y'$. Derivando cada uma: $$x_1'=x_2,\qquad x_2'=-q\,x_1-p\,x_2+g(t).$$ Em geral, para ordem $n$, chame $x_1=y,\; x_2=y',\;\dots,\;x_n=y^{(n-1)}$: as $n-1$ primeiras equações são sempre $x_k'=x_{k+1}$, e a última sai isolando $y^{(n)}$ na EDO original.`,
        },
        {
          type: "recipe",
          title: "Como resolver um sistema 2 × 2 simples na prática",
          steps: [
            r`**Veja se já está desacoplado ou triangular:** se uma equação tem só $y$ (ou só $x$), resolva essa primeiro e substitua na outra.`,
            r`**Se estiver acoplado, use eliminação:** isole uma variável (por exemplo, $y$ em função de $x$ e $x'$), derive os dois lados e substitua na outra equação para cair numa EDO de 2ª ordem só em $x$.`,
            r`**Use a superposição em sistemas homogêneos ($\mathbf x'=A\mathbf x$):** se $\mathbf x_1$ e $\mathbf x_2$ são soluções linearmente independentes, a solução geral é $\mathbf x=c_1\mathbf x_1+c_2\mathbf x_2$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Resolvendo um PVI por eliminação",
          open: true,
          statement: r`Resolva $x'=y$, $y'=x$ com $x(0)=1$, $y(0)=0$ e identifique a órbita no plano de fase.`,
          understand: r`As duas equações dependem uma da outra. Como a primeira já entrega $y=x'$, derivá-la e usar $y'=x$ elimina $y$ na hora e deixa uma EDO de 2ª ordem só para $x(t)$.`,
          steps: [
            r`**Elimine $y$:** derivando $x'=y$, obtemos $x''=y'$. Trocando $y'$ por $x$ (da segunda equação), vem $x''=x$, isto é, $x''-x=0$.`,
            r`**Resolva a EDO em $x$:** a equação característica $r^2-1=0$ tem raízes $r=\pm 1$, logo $$x(t)=c_1e^t+c_2e^{-t}.$$`,
            r`**Recupere $y(t)$ pela 1ª equação ($y=x'$):** derivando $x(t)$, encontramos $$y(t)=c_1e^t-c_2e^{-t}.$$`,
            r`**Aplique as condições iniciais em $t=0$:** $x(0)=c_1+c_2=1$ e $y(0)=c_1-c_2=0$. Somando as duas equações, $2c_1=1\implies c_1=\frac12$ e $c_2=\frac12$.`,
            r`**Reconheça as funções hiperbólicas:** $x(t)=\dfrac{e^t+e^{-t}}{2}=\cosh t$ e $y(t)=\dfrac{e^t-e^{-t}}{2}=\senh t$.`,
          ],
          answer: r`$x(t)=\cosh t$, $y(t)=\senh t$ (como $\cosh^2 t-\senh^2 t=1$, a órbita percorre a hipérbole $x^2-y^2=1$)`,
          pitfalls: [
            r`Não crie constantes novas para $y(t)$ depois de achar $x(t)$! Como $y$ e $x$ estão ligados por $y=x'$, as constantes $c_1,c_2$ são as mesmas nos dois componentes.`,
          ],
        },
        {
          type: "warning",
          text: r`Soluções de um sistema homogêneo $\mathbf x'=A\mathbf x$ se combinam linearmente: se $\mathbf x_1$ e $\mathbf x_2$ são soluções, $c_1\mathbf x_1+c_2\mathbf x_2$ também é. Num sistema $2\times 2$, duas soluções linearmente independentes geram todas as soluções.`,
        },
        {
          type: "compare",
          title: "Sistema homogêneo vs. Não homogêneo",
          left: {
            label: "Vale somar soluções (x' = Ax)",
            tone: "good",
            items: [
              r`Se $\mathbf x_1$ e $\mathbf x_2$ resolvem $\mathbf x'=A\mathbf x$, qualquer combinação $c_1\mathbf x_1+c_2\mathbf x_2$ também resolve.`,
              r`A função nula $\mathbf x(t)\equiv\mathbf 0$ é sempre ponto de equilíbrio.`,
            ],
          },
          right: {
            label: "Não vale somar direto se houver termo + g(t)",
            tone: "bad",
            items: [
              r`Se $\mathbf x_1$ e $\mathbf x_2$ resolvem $\mathbf x'=A\mathbf x+\mathbf g(t)$, a soma $\mathbf x_1+\mathbf x_2$ resolve o sistema com $2\mathbf g(t)$, e não com $\mathbf g(t)$.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Ao converter a EDO $y''-5y'+6y=0$ usando $x_1=y$ e $x_2=y'$, qual é a segunda equação do sistema?`,
          options: [
            {
              label: r`$x_2'=5x_2-6x_1$`,
              correct: true,
              feedback: r`Isso! Isolando $y''=5y'-6y$ e trocando $y$ por $x_1$ e $y'$ por $x_2$, obtemos $x_2'=-6x_1+5x_2$.`,
            },
            {
              label: r`$x_2'=-5x_2+6x_1$`,
              feedback: r`Você esqueceu de inverter os sinais ao passar $-5y'+6y$ para o outro lado da igualdade.`,
            },
            {
              label: r`$x_2'=5x_1-6x_2$`,
              feedback: r`Atenção às variáveis: $5$ multiplica $y'=x_2$ e $6$ multiplica $y=x_1$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Escreva $y''+3y'+2y=0$ como sistema de 1ª ordem.`,
        hint: r`$x_1=y$, $x_2=y'$.`,
        steps: [r`$x_1'=x_2$ e $x_2'=-2x_1-3x_2$.`],
        answer: r`$\mathbf x'=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}\mathbf x$`,
      },
      {
        statement: r`Escreva $x'=2x-y$, $y'=x+3y$ na forma matricial.`,
        hint: r`Os coeficientes formam as linhas.`,
        steps: [r`$A=\begin{pmatrix}2&-1\\1&3\end{pmatrix}$.`],
        answer: r`$\mathbf x'=\begin{pmatrix}2&-1\\1&3\end{pmatrix}\mathbf x$`,
      },
      {
        statement: r`Resolva o sistema desacoplado $x'=2x$, $y'=-y$.`,
        hint: r`Cada equação sozinha.`,
        steps: [r`$x=c_1e^{2t}$ e $y=c_2e^{-t}$.`],
        answer: r`$(c_1e^{2t},\ c_2e^{-t})$`,
      },
    ],
    [
      {
        statement: r`Confira que $(\cos t,\ -\sen t)$ resolve $x'=y$, $y'=-x$. Que órbita é essa?`,
        hint: r`Derive e compare.`,
        steps: [
          r`$x'=-\sen t=y$ e $y'=-\cos t=-x$.`,
          r`$x^2+y^2=1$: circunferência, no sentido horário.`,
        ],
        answer: r`É solução; órbita na circunferência unitária`,
      },
      {
        statement: r`Escreva $y'''+y=0$ como sistema.`,
        hint: r`$x_1=y$, $x_2=y'$, $x_3=y''$.`,
        steps: [r`$x_1'=x_2$, $x_2'=x_3$, $x_3'=-x_1$.`],
        answer: r`$\mathbf x'=\begin{pmatrix}0&1&0\\0&0&1\\-1&0&0\end{pmatrix}\mathbf x$`,
      },
      {
        statement: r`Confira que $\mathbf x=e^t(1,1)$ resolve $\mathbf x'=\begin{pmatrix}2&-1\\1&0\end{pmatrix}\mathbf x$.`,
        hint: r`$A\mathbf x$ deve ser igual a $\mathbf x'$.`,
        steps: [r`$A(1,1)=(2-1,\ 1+0)=(1,1)$, e $\mathbf x'=e^t(1,1)$.`],
        answer: r`É solução`,
      },
    ],
    [
      {
        statement: r`Num modelo predador-presa, $x'=x(2-y)$ e $y'=y(x-1)$. Ache os pontos de equilíbrio.`,
        hint: r`$x'=0$ e $y'=0$ ao mesmo tempo.`,
        steps: [r`$x=0$ obriga $y=0$; $y=2$ obriga $x=1$.`],
        answer: r`$(0,0)$ e $(1,2)$`,
      },
      {
        statement: r`Resolva $x'=x+y$, $y'=y$ com $x(0)=0$, $y(0)=1$.`,
        hint: r`Resolva a segunda primeiro.`,
        steps: [
          r`$y=e^t$. Então $x'-x=e^t$, cuja solução é $x=(t+C)e^t$.`,
          r`$x(0)=0$: $C=0$.`,
        ],
        answer: r`$x=te^t$, $y=e^t$`,
      },
      {
        statement: r`Mostre que soluções de $\mathbf x'=A\mathbf x$ podem ser somadas e multiplicadas por constantes.`,
        hint: r`Linearidade da derivada e do produto por matriz.`,
        steps: [r`$(c_1\mathbf x_1+c_2\mathbf x_2)'=c_1A\mathbf x_1+c_2A\mathbf x_2=A(c_1\mathbf x_1+c_2\mathbf x_2)$.`],
        answer: r`O conjunto das soluções é um espaço vetorial`,
      },
    ],
    [
      {
        statement: r`Dois tanques de $100$ L com água salgada: entra água pura em A a $10$ L/min, A passa para B a $10$ L/min e B escoa a $10$ L/min. Com $Q_A(0)=20$ kg e $Q_B(0)=0$, quando B tem mais sal?`,
        hint: r`$Q_A'=-\frac{Q_A}{10}$ e $Q_B'=\frac{Q_A}{10}-\frac{Q_B}{10}$.`,
        steps: [
          r`$Q_A=20e^{-t/10}$. Então $Q_B'+\frac{Q_B}{10}=2e^{-t/10}$, e $Q_B=2t\,e^{-t/10}$.`,
          r`$Q_B'=2e^{-t/10}\left(1-\frac t{10}\right)=0$ em $t=10$.`,
        ],
        answer: r`Em $t=10$ min, com $\frac{20}e\approx7{,}4$ kg`,
      },
      {
        statement: r`Escreva $m\,x''+k\,x=0$ como sistema e mostre que $E=\frac12m\,v^2+\frac12k\,x^2$ é constante nas soluções.`,
        hint: r`$x'=v$, $v'=-\frac kmx$.`,
        steps: [r`$E'=mvv'+kxx'=mv\left(-\frac kmx\right)+kxv=0$.`],
        answer: r`$E'=0$: a energia se conserva e as órbitas são elipses`,
      },
      {
        statement: r`Resolva $x'=3x-y$, $y'=x+y$ por eliminação.`,
        hint: r`Da primeira, $y=3x-x'$; substitua na segunda.`,
        steps: [
          r`$y'=3x'-x''=x+3x-x'$, então $x''-4x'+4x=0$.`,
          r`Raiz dupla $2$: $x=(c_1+c_2t)e^{2t}$, e $y=3x-x'=(c_1-c_2+c_2t)e^{2t}$.`,
        ],
        answer: r`$x=(c_1+c_2t)e^{2t}$, $y=(c_1-c_2+c_2t)e^{2t}$`,
      },
    ],
  ],
  moreTopics: ["Sistemas de EDO", "Plano de fase"],
};

export const sistemaNaoHomogeneo: Lesson = {
  slug: "sistema-de-edo-nao-homogeneo",
  title: "Sistema de EDO - Não Homogêneo",
  summary:
    "Resolver x' = Ax + g(t): solução da homogênea mais uma particular, por coeficientes a determinar ou variação dos parâmetros.",
  goals: [
    "montar a solução geral como homogênea mais particular",
    "achar a solução particular quando g é constante ou simples",
    "usar a variação dos parâmetros",
  ],
  sections: [
    {
      id: "estrutura",
      title: "A estrutura da solução: homogênea mais particular",
      blocks: [
        {
          type: "text",
          text: r`Quando um sistema sofre uma ação externa que não depende do estado atual $\mathbf x$ — como uma bomba injetando salmoura a taxa fixa num tanque ou uma fonte de tensão variando no tempo — surge um termo $\mathbf g(t)$ somado à equação. O sistema passa a ser **não homogêneo**: $\mathbf x'=A\mathbf x+\mathbf g(t)$.`,
        },
        {
          type: "intuition",
          title: "Por que basta achar UMA solução particular?",
          text: r`Imagine duas soluções quaisquer $\mathbf x$ e $\mathbf x_p$ do sistema não homogêneo. Ao subtrair uma da outra, o termo externo $\mathbf g(t)$ cancela na hora: $(\mathbf x-\mathbf x_p)'=A(\mathbf x-\mathbf x_p)$. Ou seja, a diferença entre qualquer solução e uma particular $\mathbf x_p$ resolve o sistema homogêneo! Por isso, achando uma única $\mathbf x_p$ e somando a solução geral da homogênea $\mathbf x_h$, você já obtém todas as soluções.`,
        },
        {
          type: "formula",
          title: "Solução geral do sistema não homogêneo",
          text: r`$$\mathbf x'=A\mathbf x+\mathbf g(t) \quad\Longrightarrow\quad \mathbf x(t)=\underbrace{c_1\mathbf x_1(t)+c_2\mathbf x_2(t)}_{\mathbf x_h(t)\text{ (homogênea)}}+\mathbf x_p(t)$$ Aqui $\mathbf x_h(t)$ é a solução geral do sistema homogêneo $\mathbf x'=A\mathbf x$ (com as constantes $c_1,c_2$) e $\mathbf x_p(t)$ é **uma** solução específica do sistema completo (sem constantes arbitrárias).`,
        },
        {
          type: "formula",
          title: "Caso mais cobrado: termo externo constante",
          text: r`Se $\mathbf g(t)=\mathbf b$ é um vetor constante e $A$ é inversível ($\det A\ne 0$), tente $\mathbf x_p$ constante ($\mathbf x_p'=\mathbf 0$): $$\mathbf 0=A\mathbf x_p+\mathbf b \quad\Longleftrightarrow\quad A\mathbf x_p=-\mathbf b \quad\Longleftrightarrow\quad \mathbf x_p=-A^{-1}\mathbf b.$$ Esse vetor é o **ponto de equilíbrio** do sistema: se todos os autovalores de $A$ têm parte real negativa, $\mathbf x_h(t)\to\mathbf 0$ e toda solução tende a $\mathbf x_p$ quando $t\to\infty$.`,
        },
        {
          type: "warning",
          text: r`Em um PVI, só substitua as condições iniciais $\mathbf x(t_0)=\mathbf x_0$ **depois** de montar a soma completa $\mathbf x(t)=\mathbf x_h(t)+\mathbf x_p(t)$. Calcular $c_1,c_2$ usando apenas $\mathbf x_h(t_0)=\mathbf x_0$ e somar $\mathbf x_p$ no final é erro clássico.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a solução particular constante $\mathbf x_p$ do sistema $\mathbf x'=\begin{pmatrix}2&0\\0&-3\end{pmatrix}\mathbf x+\begin{pmatrix}4\\6\end{pmatrix}$?`,
          options: [
            {
              label: r`$\mathbf x_p=(-2,\;2)$`,
              correct: true,
              feedback: r`Certo! Fazendo $\mathbf x'=\mathbf 0$, temos $2x+4=0\implies x=-2$ e $-3y+6=0\implies y=2$.`,
            },
            {
              label: r`$\mathbf x_p=(2,\;-2)$`,
              feedback: r`Cuidado com o sinal: em $A\mathbf x_p+\mathbf b=\mathbf 0$, precisamos de $\mathbf x_p=-A^{-1}\mathbf b$, e você usou $+A^{-1}\mathbf b$.`,
            },
            {
              label: r`$\mathbf x_p=(-4,\;-6)$`,
              feedback: r`Você igualou a $-\mathbf b$, mas esqueceu de resolver o sistema dividindo pelos coeficientes $2$ e $-3$ da matriz $A$.`,
            },
          ],
        },
      ],
    },
    {
      id: "metodos",
      title: "Como encontrar a particular: equilíbrio, chute e variação dos parâmetros",
      blocks: [
        {
          type: "text",
          text: r`Para encontrar $\mathbf x_p(t)$ na prática, você tem dois caminhos: para termos simples (constantes, polinômios, exponenciais, senos e cossenos) usamos um chute organizado (**coeficientes a determinar**); para casos gerais ou quando há **ressonância** com a homogênea, usamos a **variação dos parâmetros**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Sistema completo com entrada constante",
          open: true,
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}-2&1\\1&-2\end{pmatrix}\mathbf x+\begin{pmatrix}3\\0\end{pmatrix}$ e diga para onde a solução vai quando $t\to\infty$.`,
          understand: r`Primeiro resolvemos a parte homogênea $\mathbf x'=A\mathbf x$ achando autovalores e autovetores. Depois encontramos a particular constante resolvendo $A\mathbf x_p=-\mathbf b$ e somamos as duas partes.`,
          steps: [
            r`**Ache os autovalores da homogênea:** $\det(A-\lambda I)=(-2-\lambda)^2-1=\lambda^2+4\lambda+3=(\lambda+1)(\lambda+3)=0$, então $\lambda_1=-1$ e $\lambda_2=-3$.`,
            r`**Ache os autovetores:** para $\lambda_1=-1$, $(A+I)\mathbf v=\begin{pmatrix}-1&1\\1&-1\end{pmatrix}\mathbf v=\mathbf 0\implies\mathbf v_1=\begin{pmatrix}1\\1\end{pmatrix}$. Para $\lambda_2=-3$, $(A+3I)\mathbf v=\begin{pmatrix}1&1\\1&1\end{pmatrix}\mathbf v=\mathbf 0\implies\mathbf v_2=\begin{pmatrix}1\\-1\end{pmatrix}$. Logo $\mathbf x_h(t)=c_1e^{-t}\begin{pmatrix}1\\1\end{pmatrix}+c_2e^{-3t}\begin{pmatrix}1\\-1\end{pmatrix}$.`,
            r`**Ache a particular constante ($A\mathbf x_p=-\mathbf b$):** montando o sistema $\begin{cases}-2x+y=-3\\x-2y=0\end{cases}$, da segunda vem $x=2y$; substituindo na primeira, $-4y+y=-3\implies y=1$ e $x=2$. Assim $\mathbf x_p=\begin{pmatrix}2\\1\end{pmatrix}$. (O mesmo resultado sai por $\mathbf x_p=-A^{-1}\mathbf b$ com $A^{-1}=\frac13\begin{pmatrix}-2&-1\\-1&-2\end{pmatrix}$.)`,
            r`**Junte e analise $t\to\infty$:** somando $\mathbf x_h+\mathbf x_p$, como $-1<0$ e $-3<0$, os termos $e^{-t}$ e $e^{-3t}$ vão a zero e sobra o equilíbrio $(2,1)$.`,
          ],
          answer: r`$\mathbf x(t)=c_1e^{-t}\begin{pmatrix}1\\1\end{pmatrix}+c_2e^{-3t}\begin{pmatrix}1\\-1\end{pmatrix}+\begin{pmatrix}2\\1\end{pmatrix}$; tende a $(2,1)$ quando $t\to\infty$`,
          takeaway: r`Para entrada constante $\mathbf b$, resolver o sistema linear $A\mathbf x_p=-\mathbf b$ diretamente costuma ser mais rápido e seguro do que calcular $A^{-1}$.`,
        },
        {
          type: "formula",
          title: "Variação dos parâmetros",
          text: r`Monte a **matriz fundamental** $\Phi(t)=\begin{pmatrix}\mathbf x_1(t)&\mathbf x_2(t)\end{pmatrix}$, cujas colunas são duas soluções independentes da homogênea. Trocando as constantes $\mathbf c$ por funções $\mathbf u(t)$, procuramos $\mathbf x_p(t)=\Phi(t)\,\mathbf u(t)$: $$\Phi(t)\,\mathbf u'(t)=\mathbf g(t)\quad\Longrightarrow\quad\mathbf u(t)=\int\Phi(t)^{-1}\mathbf g(t)\,dt\quad\Longrightarrow\quad\mathbf x_p(t)=\Phi(t)\,\mathbf u(t).$$ Como cada coluna de $\Phi$ já resolve a homogênea ($\Phi'=A\Phi$), ao derivar $\Phi\mathbf u$ o termo $\Phi'\mathbf u=A\Phi\mathbf u$ cancela com $A\mathbf x_p$, restando só $\Phi\mathbf u'=\mathbf g$.`,
        },
        {
          type: "compare",
          title: "Coeficientes a determinar vs. Variação dos parâmetros",
          left: {
            label: "Coeficientes a determinar (chute)",
            tone: "neutral",
            items: [
              r`Muito rápido para $\mathbf g(t)$ constante, polinômio, $e^{kt}$ ou $\sen/\cos$.`,
              r`**Cuidado na ressonância:** se $e^{kt}$ já é autovalor de $A$, o chute $\mathbf a e^{kt}$ falha — em sistemas é preciso tentar $(\mathbf a t+\mathbf b)e^{kt}$ (incluindo o vetor constante $\mathbf b$!).`,
            ],
          },
          right: {
            label: "Variação dos parâmetros",
            tone: "good",
            items: [
              r`Funciona para **qualquer** $\mathbf g(t)$ contínua (ex.: $\tg t$, $1/t$, etc.).`,
              r`Resolve casos de **ressonância automaticamente**, produzindo o fator $t$ pela própria integral.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Variação dos parâmetros vencendo a ressonância",
          open: true,
          statement: r`Encontre uma solução particular $\mathbf x_p(t)$ de $x'=x+e^t$, $y'=-y$.`,
          understand: r`Aqui $\mathbf g(t)=\begin{pmatrix}e^t\\0\end{pmatrix}$ repete o fator $e^t$ da solução homogênea (ressonância). Com variação dos parâmetros, resolvemos $\Phi(t)\mathbf u'(t)=\mathbf g(t)$ e integramos diretamente.`,
          steps: [
            r`**Monte a matriz fundamental $\Phi(t)$:** a homogênea $x'=x$, $y'=-y$ é desacoplada e tem soluções $\mathbf x_1=\begin{pmatrix}e^t\\0\end{pmatrix}$ e $\mathbf x_2=\begin{pmatrix}0\\e^{-t}\end{pmatrix}$, logo $$\Phi(t)=\begin{pmatrix}e^t&0\\0&e^{-t}\end{pmatrix}.$$`,
            r`**Resolva $\Phi(t)\mathbf u'(t)=\mathbf g(t)$:** $$\begin{pmatrix}e^t&0\\0&e^{-t}\end{pmatrix}\begin{pmatrix}u_1'\\u_2'\end{pmatrix}=\begin{pmatrix}e^t\\0\end{pmatrix}\implies \begin{cases}e^t u_1'=e^t\implies u_1'=1\\e^{-t}u_2'=0\implies u_2'=0.\end{cases}$$`,
            r`**Integre para achar $\mathbf u(t)$** (escolhendo constantes de integração nulas, pois queremos apenas *uma* particular): $u_1(t)=t$ e $u_2(t)=0$.`,
            r`**Multiplique $\mathbf x_p(t)=\Phi(t)\mathbf u(t)$:** $$\mathbf x_p(t)=\begin{pmatrix}e^t&0\\0&e^{-t}\end{pmatrix}\begin{pmatrix}t\\0\end{pmatrix}=\begin{pmatrix}t\,e^t\\0\end{pmatrix}.$$`,
          ],
          answer: r`$\mathbf x_p(t)=\begin{pmatrix}t\,e^t\\0\end{pmatrix}$`,
          pitfalls: [
            r`Não pare em $\mathbf u(t)$! Depois de integrar $\mathbf u'(t)$, você ainda precisa fazer a multiplicação final $\mathbf x_p(t)=\Phi(t)\mathbf u(t)$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Na variação dos parâmetros para $\mathbf x'=A\mathbf x+\mathbf g(t)$ com matriz fundamental $\Phi(t)$, qual equação determina $\mathbf u'(t)$?`,
          options: [
            {
              label: r`$\Phi(t)\,\mathbf u'(t)=\mathbf g(t)$`,
              correct: true,
              feedback: r`Exato! Depois de achar $\mathbf u'(t)=\Phi(t)^{-1}\mathbf g(t)$ e integrar para obter $\mathbf u(t)$, você monta $\mathbf x_p(t)=\Phi(t)\mathbf u(t)$.`,
            },
            {
              label: r`$\Phi(t)\,\mathbf u(t)=\mathbf g(t)$`,
              feedback: r`Faltou a derivada em $\mathbf u$: a regra do produto em $(\Phi\mathbf u)'=\Phi'\mathbf u+\Phi\mathbf u'$ deixa $\Phi\mathbf u'$ igual a $\mathbf g(t)$.`,
            },
            {
              label: r`$A\Phi(t)\,\mathbf u'(t)=\mathbf g(t)$`,
              feedback: r`A matriz $A$ já se cancelou usando $\Phi'=A\Phi$. A equação que sobra é apenas $\Phi(t)\mathbf u'(t)=\mathbf g(t)$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a solução particular constante de $\mathbf x'=\begin{pmatrix}2&0\\0&3\end{pmatrix}\mathbf x+\begin{pmatrix}4\\6\end{pmatrix}$.`,
        hint: r`$2x+4=0$ e $3y+6=0$.`,
        steps: [r`$x=-2$, $y=-2$.`],
        answer: r`$\mathbf x_p=(-2,-2)$`,
      },
      {
        statement: r`Resolva $x'=-x+1$, $y'=-2y$.`,
        hint: r`Desacoplado.`,
        steps: [r`$x=1+c_1e^{-t}$ e $y=c_2e^{-2t}$.`],
        answer: r`$(1+c_1e^{-t},\ c_2e^{-2t})$`,
      },
      {
        statement: r`Se $\mathbf x_p$ é uma solução de $\mathbf x'=A\mathbf x+\mathbf g$ e $\mathbf x_h$ resolve a homogênea, mostre que $\mathbf x_h+\mathbf x_p$ resolve a não homogênea.`,
        hint: r`Derive a soma.`,
        steps: [r`$(\mathbf x_h+\mathbf x_p)'=A\mathbf x_h+A\mathbf x_p+\mathbf g=A(\mathbf x_h+\mathbf x_p)+\mathbf g$.`],
        answer: r`A soma também é solução`,
      },
    ],
    [
      {
        statement: r`Ache $\mathbf x_p$ constante para $\mathbf x'=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\mathbf x+\begin{pmatrix}1\\0\end{pmatrix}$.`,
        hint: r`$y+1=0$ e $-x=0$.`,
        steps: [r`$x=0$, $y=-1$.`],
        answer: r`$\mathbf x_p=(0,-1)$`,
      },
      {
        statement: r`Ache uma solução particular de $x'=x+y$, $y'=2y+e^{3t}$.`,
        hint: r`Resolva a de $y$ primeiro com $y_p=Ae^{3t}$.`,
        steps: [
          r`$3A=2A+1$: $y_p=e^{3t}$.`,
          r`$x'-x=e^{3t}$: $x_p=\frac12e^{3t}$.`,
        ],
        answer: r`$\mathbf x_p=e^{3t}\left(\frac12,\ 1\right)$`,
      },
      {
        statement: r`Ache o equilíbrio de $\mathbf x'=\begin{pmatrix}-2&1\\1&-2\end{pmatrix}\mathbf x+\begin{pmatrix}3\\0\end{pmatrix}$.`,
        hint: r`Resolva $A\mathbf x=-\mathbf b$.`,
        steps: [r`$-2x+y=-3$ e $x-2y=0$: $x=2$, $y=1$.`],
        answer: r`$(2,1)$`,
      },
    ],
    [
      {
        statement: r`Resolva o problema do exemplo, $\mathbf x'=\begin{pmatrix}-2&1\\1&-2\end{pmatrix}\mathbf x+\begin{pmatrix}3\\0\end{pmatrix}$, com $\mathbf x(0)=(0,0)$.`,
        hint: r`$c_1(1,1)+c_2(1,-1)+(2,1)=(0,0)$.`,
        steps: [r`$c_1+c_2=-2$ e $c_1-c_2=-1$: $c_1=-\frac32$, $c_2=-\frac12$.`],
        answer: r`$\mathbf x=-\frac32e^{-t}(1,1)-\frac12e^{-3t}(1,-1)+(2,1)$`,
      },
      {
        statement: r`Ache uma solução particular de $x'=y$, $y'=-x+t$.`,
        hint: r`Equivale a $x''+x=t$.`,
        steps: [
          r`$x_p=t$ resolve $x''+x=t$, e então $y_p=x_p'=1$.`,
          r`Confere: $\mathbf x_p'=(1,0)$ e $A\mathbf x_p+\mathbf g=(1,\ -t+t)=(1,0)$.`,
        ],
        answer: r`$\mathbf x_p=(t,\ 1)$`,
      },
      {
        statement: r`No exemplo da aula, para onde vão todas as soluções quando $t\to\infty$? Por quê?`,
        hint: r`Olhe os autovalores.`,
        steps: [r`Os autovalores $-1$ e $-3$ são negativos: a parte homogênea some e sobra $\mathbf x_p$.`],
        answer: r`Todas tendem ao equilíbrio $(2,1)$`,
      },
    ],
    [
      {
        statement: r`Dois tanques de $10$ L: entra salmoura com $0{,}1$ kg/L em A a $10$ L/min, A passa para B a $10$ L/min e B escoa a $10$ L/min. Escreva o sistema e ache o equilíbrio.`,
        hint: r`$Q_A'=1-Q_A$ e $Q_B'=Q_A-Q_B$.`,
        steps: [
          r`Entra $0{,}1\cdot10=1$ kg/min em A; as saídas são $\frac{Q}{10}\cdot10=Q$.`,
          r`Equilíbrio: $Q_A=1$ e $Q_B=Q_A=1$.`,
        ],
        answer: r`$Q_A'=1-Q_A$, $Q_B'=Q_A-Q_B$; equilíbrio $(1,1)$ kg`,
      },
      {
        statement: r`Use variação dos parâmetros para achar $\mathbf x_p$ de $x'=x+e^t$, $y'=-y$.`,
        hint: r`$\Phi=\begin{pmatrix}e^t&0\\0&e^{-t}\end{pmatrix}$ e $\mathbf g=(e^t,0)$.`,
        steps: [
          r`$\Phi\mathbf u'=\mathbf g$: $e^tu_1'=e^t$ e $e^{-t}u_2'=0$, então $u_1=t$, $u_2=0$.`,
          r`$\mathbf x_p=\Phi\mathbf u=(te^t,\ 0)$.`,
        ],
        answer: r`$\mathbf x_p=(t\,e^t,\ 0)$`,
        takeaway: r`O chute $Ae^t$ falharia (ressonância com a homogênea); a variação dos parâmetros acha o fator $t$ sozinha.`,
      },
      {
        statement: r`Mostre que, se $A$ tem autovalores com parte real negativa e $\mathbf b$ é constante, toda solução de $\mathbf x'=A\mathbf x+\mathbf b$ tende a $-A^{-1}\mathbf b$.`,
        hint: r`Troque $\mathbf y=\mathbf x+A^{-1}\mathbf b$.`,
        steps: [
          r`$\mathbf y'=\mathbf x'=A\mathbf x+\mathbf b=A(\mathbf y-A^{-1}\mathbf b)+\mathbf b=A\mathbf y$.`,
          r`Com autovalores de parte real negativa, $\mathbf y\to\mathbf 0$, então $\mathbf x\to-A^{-1}\mathbf b$.`,
        ],
        answer: r`$\mathbf x(t)\to-A^{-1}\mathbf b$`,
      },
    ],
  ],
  moreTopics: ["Sistemas de EDO", "Variação dos parâmetros"],
};

export const pontosCriticosERetratoDeFase: Lesson = {
  slug: "pontos-criticos-e-retrato-de-fase",
  title: "Pontos Críticos e Retrato de Fase",
  summary:
    "Classificar o equilíbrio de x' = Ax pelos autovalores (nó, sela, espiral, centro) e linearizar sistemas não lineares.",
  goals: [
    "classificar pontos críticos de sistemas lineares 2 × 2",
    "decidir a estabilidade",
    "linearizar um sistema não linear com a jacobiana",
  ],
  sections: [
    {
      id: "linear",
      title: "Sistemas lineares: o que os autovalores contam sobre o retrato de fase",
      blocks: [
        {
          type: "text",
          text: r`Muitas vezes você não precisa da fórmula exata de $x(t)$ e $y(t)$: o que importa é saber **o destino das órbitas** perto de um ponto de equilíbrio. Se o sistema sofrer um pequeno empurrão a partir do equilíbrio, ele volta (estável) ou foge (instável)? Ele gira ou segue em frente? Num sistema linear $\mathbf x'=A\mathbf x$ com $\det A\ne 0$ (onde a origem $(0,0)$ é o único equilíbrio), quem decide tudo são os **autovalores** $\lambda_1,\lambda_2$ de $A$.`,
        },
        {
          type: "intuition",
          title: "Por que parte real e parte imaginária separam os papéis?",
          text: r`Cada autovalor $\lambda=\alpha+\beta i$ gera termos com $e^{\lambda t}=e^{\alpha t}(\cos\beta t+i\sen\beta t)$. O número **$\alpha$ (parte real) controla o tamanho**: se $\alpha<0$, $e^{\alpha t}\to 0$ e tudo encolhe rumo à origem; se $\alpha>0$, $e^{\alpha t}\to\infty$ e tudo foge; se $\alpha=0$, o raio nem cresce nem encolhe. Já **$\beta$ (parte imaginária) controla o giro**: sempre que $\beta\ne 0$, o seno e o cosseno fazem as órbitas girarem em volta da origem.`,
        },
        {
          type: "list",
          items: [
            r`**Autovalores reais, mesmo sinal → Nó:** sem giro ($\beta=0$), as órbitas entram ou saem direto. Se ambos são negativos: **nó estável** (tudo converge para a origem). Se ambos são positivos: **nó instável** (tudo foge da origem).`,
            r`**Autovalores reais, sinais opostos ($\lambda_1<0<\lambda_2$) → Sela:** numa direção as órbitas entram, na outra elas fogem. Como quase toda perturbação tem componente na direção que foge, a **sela é sempre instável**.`,
            r`**Complexos conjugados $\alpha\pm\beta i$ ($\alpha\ne 0,\;\beta\ne 0$) → Espiral (ou foco):** há giro e variação de raio ao mesmo tempo. Se $\alpha<0$: **espiral estável** (gira caindo na origem). Se $\alpha>0$: **espiral instável** (gira se afastando).`,
            r`**Imaginários puros $\pm\beta i$ ($\alpha=0$) → Centro:** sem fator exponencial crescendo ou caindo, as órbitas são **elipses fechadas** que circulam a origem indefinidamente.`,
          ],
        },
        {
          type: "plot",
          plot: {
            alt: "Espiral que gira em volta da origem e se aproxima dela.",
            caption: r`Uma órbita de $x'=-x-y$, $y'=x-y$ (autovalores $-1\pm i$): espiral estável.`,
            x: [-1.2, 1.2],
            y: [-1.2, 1.2],
            curves: [],
            paths: [{ at: (t) => [Math.exp(-t) * Math.cos(t), Math.exp(-t) * Math.sin(t)], t: [0, 8], color: 1 }],
            points: [{ x: 0, y: 0 }],
          },
        },
        {
          type: "formula",
          title: "Atalho rápido pelo traço e pelo determinante",
          text: r`Para toda matriz $2\times 2$, a equação característica é: $$\lambda^2-(\operatorname{tr} A)\,\lambda+\det A=0, \qquad \operatorname{tr} A=a_{11}+a_{22}=\lambda_1+\lambda_2,\quad \det A=\lambda_1\lambda_2.$$ Sem resolver Bhaskara, você já classifica quase tudo: **$\det A<0$** significa autovalores reais de sinais opostos (**sela**). Para **$\det A>0$**, o sinal de **$\operatorname{tr} A$** dá a estabilidade (**$\operatorname{tr} A<0$**: estável; **$\operatorname{tr} A>0$**: instável; **$\operatorname{tr} A=0$**: centro), e o discriminante $\Delta=(\operatorname{tr} A)^2-4\det A$ separa **nó** ($\Delta\ge 0$) de **espiral** ($\Delta<0$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Classificando a origem pelo atalho de traço e determinante",
          open: true,
          statement: r`Classifique o ponto crítico $(0,0)$ de $\mathbf x'=\begin{pmatrix}-1&-2\\2&-1\end{pmatrix}\mathbf x$ e de $\mathbf x'=\begin{pmatrix}1&3\\2&1\end{pmatrix}\mathbf x$.`,
          understand: r`Em vez de expandir $\det(A-\lambda I)$ do zero, calculamos apenas $\operatorname{tr} A$ (soma da diagonal principal) e $\det A$ para ler o tipo e a estabilidade.`,
          steps: [
            r`**1ª matriz $A_1=\begin{pmatrix}-1&-2\\2&-1\end{pmatrix}$:** $\operatorname{tr} A_1=-1+(-1)=-2$ e $\det A_1=(-1)(-1)-(-2)(2)=1+4=5>0$.`,
            r`**Leia o discriminante de $A_1$:** como $\det A_1>0$ e $\operatorname{tr} A_1<0$, a origem é estável. Além disso, $\Delta=(\operatorname{tr} A_1)^2-4\det A_1=(-2)^2-4(5)=-16<0$ indica raízes complexas ($\lambda=-1\pm 2i$): **espiral estável**.`,
            r`**2ª matriz $A_2=\begin{pmatrix}1&3\\2&1\end{pmatrix}$:** calcule primeiro o determinante: $\det A_2=1\cdot 1-3\cdot 2=-5<0$.`,
            r`**Conclua imediatamente:** produto negativo $\lambda_1\lambda_2<0$ obriga os autovalores a serem reais de sinais opostos, logo é **sela (instável)**.`,
          ],
          answer: r`1ª matriz: **espiral estável**; 2ª matriz: **sela (instável)**`,
          takeaway: r`Sempre calcule $\det A$ primeiro! Se der negativo, você nem precisa do traço: já é sela.`,
        },
        {
          type: "checkpoint",
          question: r`Uma matriz $A$ de ordem $2\times 2$ tem $\operatorname{tr} A=0$ e $\det A=9$. Qual é a classificação da origem?`,
          options: [
            {
              label: r`Centro`,
              correct: true,
              feedback: r`Perfeito! A equação característica é $\lambda^2+9=0$, dando $\lambda=\pm 3i$ (imaginários puros): órbitas fechadas em torno da origem.`,
            },
            {
              label: r`Sela`,
              feedback: r`Sela só ocorre quando $\det A<0$. Aqui $\det A=9>0$.`,
            },
            {
              label: r`Espiral estável`,
              feedback: r`Espiral estável exige parte real negativa ($\operatorname{tr} A<0$). Com $\operatorname{tr} A=0$, não há amortecimento nem explosão.`,
            },
          ],
        },
      ],
    },
    {
      id: "nao-linear",
      title: "Sistemas não lineares: linearização pela jacobiana",
      blocks: [
        {
          type: "text",
          text: r`Na maioria dos modelos reais — pêndulos, competição entre espécies, reações químicas — o sistema é **não linear**: $x'=f(x,y)$, $y'=g(x,y)$. Não existe uma única matriz $A$ para o plano inteiro, mas se você der um zoom bem perto de um ponto de equilíbrio, uma curva suave parece uma reta, e o sistema não linear se comporta como o sistema linear dado pela **matriz jacobiana**.`,
        },
        {
          type: "recipe",
          title: "Roteiro para classificar equilíbrios de um sistema não linear",
          steps: [
            r`**1. Ache todos os equilíbrios:** resolva $f(x,y)=0$ e $g(x,y)=0$ ao mesmo tempo (cuidado ao fatorar para não esquecer soluções nos eixos!).`,
            r`**2. Calcule a matriz jacobiana geral:** $$J(x,y)=\begin{pmatrix}f_x & f_y\\ g_x & g_y\end{pmatrix}.$$`,
            r`**3. Avalie $J$ em cada equilíbrio $(x_0,y_0)$:** substitua $(x_0,y_0)$ em $J(x,y)$ e classifique a matriz numérica resultante pelos autovalores (ou por $\operatorname{tr}$ e $\det$).`,
          ],
        },
        {
          type: "compare",
          title: "Quando a linearização acerta vs. Quando é duvidosa",
          left: {
            label: "Vale perto do equilíbrio (pode cravar)",
            tone: "good",
            items: [
              r`**Nó, sela e espiral** (todos os autovalores têm parte real $\ne 0$).`,
              r`O retrato de fase não linear perto do ponto tem o mesmo tipo qualitativo que a linearização.`,
            ],
          },
          right: {
            label: "Caso duvidoso (parte real zero)",
            tone: "bad",
            items: [
              r`**Centro** na linearização ($\lambda=\pm\beta i$) ou autovalor nulo ($\lambda=0$).`,
              r`Os termos não lineares desprezados podem transformar um centro linearizado numa **espiral** estável ou instável!`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Centro** na linearização não garante centro no sistema não linear: os termos de ordem mais alta podem fazer as órbitas espiralarem para dentro ou para fora. Além disso, um sistema não linear costuma ter **vários** equilíbrios, e você precisa testar a jacobiana em cada um deles separadamente.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Linearizando o pêndulo sem atrito",
          open: true,
          statement: r`O pêndulo sem atrito obedece a $x'=y$, $y'=-\sen x$ ($x$ é o ângulo e $y$ a velocidade angular). Ache os equilíbrios para $x\in[0,2\pi)$ e classifique $(0,0)$ e $(\pi,0)$ pela linearização.`,
          understand: r`Igualamos $x'=0$ e $y'=0$ para achar as posições de repouso do pêndulo, calculamos a jacobiana $J(x,y)$ e depois substituímos cada equilíbrio na matriz.`,
          steps: [
            r`**Ache os equilíbrios ($x'=0$ e $y'=0$):** $y=0$ e $-\sen x=0$. No intervalo $[0,2\pi)$, $\sen x=0$ dá $x=0$ (pêndulo pendurado para baixo) e $x=\pi$ (equilibrado de cabeça para cima). Os pontos são $(0,0)$ e $(\pi,0)$.`,
            r`**Monte a jacobiana $J(x,y)$:** para $f(x,y)=y$ e $g(x,y)=-\sen x$, temos $f_x=0$, $f_y=1$, $g_x=-\cos x$ e $g_y=0$: $$J(x,y)=\begin{pmatrix}0&1\\-\cos x&0\end{pmatrix}.$$`,
            r`**Classifique $(0,0)$:** como $\cos 0=1$, $J(0,0)=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$. Aqui $\operatorname{tr}=0$ e $\det=1$, logo $\lambda^2+1=0\implies\lambda=\pm i$: **centro** na linearização (pequenas oscilações embaixo).`,
            r`**Classifique $(\pi,0)$:** como $\cos\pi=-1$, $J(\pi,0)=\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Aqui $\det=-1<0$ ($\lambda=\pm 1$): **sela (instável)** — qualquer toque derruba o pêndulo de cabeça para cima.`,
          ],
          answer: r`$(0,0)$ centro (na linearização); $(\pi,0)$ sela`,
          pitfalls: [
            r`Não troque as linhas da jacobiana: a 1ª linha tem as derivadas de $f$ (equação de $x'$), e a 2ª linha tem as derivadas de $g$ (equação de $y'$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Ao linearizar um sistema não linear num ponto de equilíbrio, a jacobiana tem autovalores $\lambda=\pm 2i$. O que você pode afirmar com certeza sobre o sistema original perto desse ponto?`,
          options: [
            {
              label: r`Que ele certamente tem um centro perto do equilíbrio`,
              feedback: r`Cuidado! Autovalores imaginários puros são o caso fronteiriço. Os termos não lineares ignorados pela jacobiana podem transformar o centro em espiral.`,
            },
            {
              label: r`Apenas que a linearização dá um centro, mas o sistema não linear é duvidoso (pode ser centro ou espiral)`,
              correct: true,
              feedback: r`Exato! Quando a parte real é zero, a linearização sozinha não decide se a órbita fecha ou espirala.`,
            },
            {
              label: r`Que o ponto é uma sela instável`,
              feedback: r`Sela exige autovalores reais de sinais opostos ($\det J<0$), e aqui $\lambda=\pm 2i$ são imaginários puros.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}-1&0\\0&-2\end{pmatrix}\mathbf x$.`,
        hint: r`Autovalores na diagonal.`,
        steps: [r`$-1$ e $-2$: reais, negativos.`],
        answer: r`Nó estável`,
      },
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\mathbf x$.`,
        hint: r`Sinais opostos.`,
        steps: [r`$1$ e $-1$.`],
        answer: r`Sela (instável)`,
      },
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\mathbf x$.`,
        hint: r`$\lambda^2+1=0$.`,
        steps: [r`$\lambda=\pm i$.`],
        answer: r`Centro`,
      },
    ],
    [
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}1&2\\2&1\end{pmatrix}\mathbf x$.`,
        hint: r`$\det A=-3<0$.`,
        steps: [r`Autovalores $3$ e $-1$.`],
        answer: r`Sela`,
      },
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}-1&-1\\1&-1\end{pmatrix}\mathbf x$.`,
        hint: r`$\operatorname{tr}=-2$, $\det=2$.`,
        steps: [r`$\lambda^2+2\lambda+2=0$: $\lambda=-1\pm i$.`],
        answer: r`Espiral estável`,
      },
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}2&1\\0&3\end{pmatrix}\mathbf x$.`,
        hint: r`Triangular: autovalores na diagonal.`,
        steps: [r`$2$ e $3$, positivos.`],
        answer: r`Nó instável`,
      },
    ],
    [
      {
        statement: r`Para $A=\begin{pmatrix}a&1\\-1&a\end{pmatrix}$, classifique a origem conforme $a$.`,
        hint: r`$\lambda=a\pm i$.`,
        steps: [r`Parte real $a$.`],
        answer: r`$a<0$: espiral estável; $a=0$: centro; $a>0$: espiral instável`,
      },
      {
        statement: r`O pêndulo sem atrito é $x'=y$, $y'=-\sen x$. Classifique os equilíbrios $(0,0)$ e $(\pi,0)$ pela linearização.`,
        hint: r`$J=\begin{pmatrix}0&1\\-\cos x&0\end{pmatrix}$.`,
        steps: [
          r`$(0,0)$: $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $\lambda=\pm i$: centro (pêndulo oscilando embaixo).`,
          r`$(\pi,0)$: $J=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\lambda=\pm1$: sela (pêndulo de cabeça para cima, instável).`,
        ],
        answer: r`$(0,0)$ centro; $(\pi,0)$ sela`,
      },
      {
        statement: r`No predador-presa $x'=x(2-y)$, $y'=y(x-1)$, classifique os equilíbrios.`,
        hint: r`$J=\begin{pmatrix}2-y&-x\\y&x-1\end{pmatrix}$.`,
        steps: [
          r`$(0,0)$: $J=\begin{pmatrix}2&0\\0&-1\end{pmatrix}$: sela.`,
          r`$(1,2)$: $J=\begin{pmatrix}0&-1\\2&0\end{pmatrix}$, $\lambda=\pm i\sqrt2$: centro na linearização (as populações oscilam).`,
        ],
        answer: r`$(0,0)$ sela; $(1,2)$ centro (linearizado)`,
      },
    ],
    [
      {
        statement: r`Duas espécies competem: $x'=x(3-x-y)$, $y'=y(2-x-y)$. Ache e classifique os equilíbrios. Quem sobrevive?`,
        hint: r`As retas $3-x-y=0$ e $2-x-y=0$ são paralelas.`,
        steps: [
          r`Equilíbrios: $(0,0)$, $(3,0)$, $(0,2)$. $J=\begin{pmatrix}3-2x-y&-x\\-y&2-x-2y\end{pmatrix}$.`,
          r`$(0,0)$: autovalores $3$, $2$: nó instável. $(3,0)$: $\begin{pmatrix}-3&-3\\0&-1\end{pmatrix}$, autovalores $-3$, $-1$: nó estável.`,
          r`$(0,2)$: $\begin{pmatrix}1&0\\-2&-2\end{pmatrix}$, autovalores $1$, $-2$: sela.`,
        ],
        answer: r`A espécie $x$ vence: as soluções vão para $(3,0)$`,
      },
      {
        statement: r`Classifique a origem do oscilador amortecido $x''+bx'+x=0$ ($b\ge0$) conforme $b$.`,
        hint: r`Sistema $x'=y$, $y'=-x-by$: $\lambda^2+b\lambda+1=0$.`,
        steps: [
          r`$b=0$: $\pm i$, centro.`,
          r`$0<b<2$: complexos com parte real $-\frac b2$: espiral estável (oscila amortecendo).`,
          r`$b\ge2$: reais negativos: nó estável (volta sem oscilar).`,
        ],
        answer: r`Centro, espiral estável ou nó estável`,
      },
      {
        statement: r`Mostre que, se $\det A<0$, a origem é sela.`,
        hint: r`O produto dos autovalores é $\det A$.`,
        steps: [r`$\lambda_1\lambda_2=\det A<0$: os autovalores são reais (complexos conjugados teriam produto $\ge0$) e de sinais opostos.`],
        answer: r`Autovalores reais de sinais opostos: sela`,
      },
    ],
  ],
  moreTopics: ["Retrato de fase", "Estabilidade", "Autovalores"],
};

export const equacaoDeDiferenca: Lesson = {
  slug: "equacao-de-diferenca",
  title: "Equação de Diferença",
  summary:
    "O primo discreto da EDO: sequências definidas por recorrência, equilíbrio, estabilidade e equações lineares de 2ª ordem.",
  goals: [
    "resolver recorrências lineares de 1ª ordem",
    "decidir a estabilidade de um equilíbrio",
    "resolver recorrências lineares de 2ª ordem pela equação característica",
  ],
  sections: [
    {
      id: "primeira",
      title: "O primo discreto da EDO: recorrências de 1ª ordem",
      blocks: [
        {
          type: "text",
          text: r`Nem tudo muda de forma contínua a cada instante. O saldo mensal de uma aplicação, o tamanho de uma população medido a cada geração ou os passos de um algoritmo no computador avançam em **etapas discretas** ($n=0,1,2,\dots$). Uma **equação de diferença** liga cada termo $y_{n+1}$ da sequência aos termos anteriores.`,
        },
        {
          type: "intuition",
          title: "Como ler y_{n+1} = a y_n + b sem decorar",
          text: r`Imagine uma conta bancária ou um reservatório: a cada passo $n\to n+1$, o valor atual $y_n$ é multiplicado por um fator $a$ (por exemplo, $1{,}01$ para juros de $1\%$, ou $0{,}5$ se metade se perde) e entra um valor fixo $b$. Se existir um valor mágico $y^*$ em que o novo valor fica igual ao anterior ($y^*=a y^*+b$), o sistema para de mudar ali: esse é o **equilíbrio**.`,
        },
        {
          type: "formula",
          title: "Equação de diferença linear de 1ª ordem (a ≠ 1)",
          text: r`$$y_{n+1}=a\,y_n+b \quad\Longrightarrow\quad y^*=\frac{b}{1-a},\qquad y_n=y^*+a^n\,(y_0-y^*)$$ *(Se $a=1$, cada passo apenas soma $b$: é uma progressão aritmética $y_n=y_0+nb$.)* Note o significado da fórmula: $y_0-y^*$ é o desvio inicial em relação ao equilíbrio, e a cada passo esse desvio é multiplicado por $a$, pois $y_{n+1}-y^*=a(y_n-y^*)$.`,
        },
        {
          type: "compare",
          title: "Estabilidade e comportamento pelo valor de a",
          left: {
            label: "Estável: converge para y* (|a| < 1)",
            tone: "good",
            items: [
              r`Como $|a|<1$, $a^n\to 0$ quando $n\to\infty$, logo $y_n\to y^*$.`,
              r`Se $0<a<1$: aproxima-se de $y^*$ sempre pelo mesmo lado.`,
              r`Se $-1<a<0$: $a^n$ troca de sinal a cada passo, então $y_n$ converge **oscilando** em zigue-zague em torno de $y^*$.`,
            ],
          },
          right: {
            label: "Instável: foge de y* (|a| > 1)",
            tone: "bad",
            items: [
              r`Como $|a|>1$, $|a|^n\to\infty$, então todo $y_0\ne y^*$ se afasta.`,
              r`Se $a>1$: dispara direto para $+\infty$ ou $-\infty$.`,
              r`Se $a<-1$: salta de um lado para o outro de $y^*$ com saltos cada vez maiores!`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Equilíbrio, fórmula fechada e comportamento no infinito",
          open: true,
          statement: r`Resolva $y_{n+1}=0{,}5\,y_n+3$ com $y_0=0$ e descreva o que acontece quando $n\to\infty$.`,
          understand: r`Aqui $a=0{,}5\ne 1$ e $b=3$. Primeiro encontramos o equilíbrio $y^*$ trocando $y_{n+1}$ e $y_n$ por $y^*$, e depois aplicamos $y_n=y^*+a^n(y_0-y^*)$.`,
          steps: [
            r`**Ache o equilíbrio ($y_{n+1}=y_n=y^*$):** $$y^*=0{,}5\,y^*+3\implies 0{,}5\,y^*=3\implies y^*=\frac{3}{0{,}5}=6.$$`,
            r`**Monte a fórmula fechada:** com $y^*=6$, $a=0{,}5$ e $y_0=0$, temos $$y_n=6+0{,}5^n(0-6)=6-6\cdot 0{,}5^n.$$`,
            r`**Confira os primeiros termos:** $y_0=6-6=0$; $y_1=6-3=3$ (bate com $0{,}5\cdot 0+3=3$); $y_2=6-1{,}5=4{,}5$ (bate com $0{,}5\cdot 3+3=4{,}5$).`,
            r`**Analise $n\to\infty$:** como $|0{,}5|<1$, $0{,}5^n\to 0$, então $y_n\to 6$ monotonicamente (sem oscilar, pois $a>0$).`,
          ],
          answer: r`$y_n=6-6\cdot 0{,}5^n\to 6$ (equilíbrio estável)`,
          takeaway: r`Se esquecer $y^*=\frac{b}{1-a}$, não chute: iguale $y_{n+1}=y_n=y^*$ direto na recorrência e isole $y^*$.`,
        },
        {
          type: "checkpoint",
          question: r`Considere $y_{n+1}=-0{,}8\,y_n+9$ com $y_0=1$. Qual é o comportamento de $y_n$ quando $n\to\infty$?`,
          options: [
            {
              label: r`Converge para $5$ sem oscilar`,
              feedback: r`O equilíbrio de fato é $y^*=\frac{9}{1-(-0{,}8)}=\frac{9}{1{,}8}=5$ e $|-0{,}8|<1$, mas como $a=-0{,}8$ é negativo, $(-0{,}8)^n$ troca de sinal a cada passo!`,
            },
            {
              label: r`Converge para $5$ oscilando em torno de $5$`,
              correct: true,
              feedback: r`Perfeito! Temos $y^*=\frac{9}{1{,}8}=5$. Como $|-0{,}8|<1$, a distância até $5$ cai a zero; como $a<0$, ela alterna de sinal a cada passo.`,
            },
            {
              label: r`Diverge oscilando porque $a<0$`,
              feedback: r`O sinal de $a$ decide se oscila, mas quem decide se converge ou diverge é o módulo $|a|$. Como $|-0{,}8|=0{,}8<1$, converge.`,
            },
          ],
        },
      ],
    },
    {
      id: "segunda",
      title: "2ª ordem: mesma lógica da EDO, trocando e^(λt) por r^n",
      blocks: [
        {
          type: "text",
          text: r`Quando o termo $y_{n+2}$ depende dos dois termos anteriores — como na sequência de Fibonacci $F_{n+2}=F_{n+1}+F_n$ — temos uma **equação de diferença linear homogênea de 2ª ordem**: $y_{n+2}+p\,y_{n+1}+q\,y_n=0$.`,
        },
        {
          type: "intuition",
          title: "Por que tentar y_n = r^n em vez de e^(λt)?",
          text: r`Na EDO contínua, derivar $e^{\lambda t}$ multiplica a função por $\lambda$. No caso discreto, avançar um passo em $r^n$ dá $r^{n+1}=r\cdot r^n$ — ou seja, **multiplica por $r$**! Por isso, o chute $y_n=r^n$ transforma os deslocamentos de índice em potências de $r$ e gera a mesma equação característica quadrática que você já conhece das EDOs.`,
        },
        {
          type: "formula",
          title: "Equação característica de y_{n+2} + p y_{n+1} + q y_n = 0",
          text: r`Substituindo $y_n=r^n$ ($r\ne 0$) e dividindo por $r^n$, obtemos $$r^2+p\,r+q=0.$$ Conforme as raízes $r_1,r_2$:
- **Reais distintas ($r_1\ne r_2$):** $y_n=c_1r_1^n+c_2r_2^n$.
- **Raiz real dupla ($r_1=r_2=r$):** $y_n=(c_1+c_2n)\,r^n$.
- **Complexas conjugadas** na forma polar $r=\rho\,e^{\pm i\theta}$ (onde $\rho=\sqrt{a^2+b^2}$, $\cos\theta=\frac{a}{\rho}$, $\sen\theta=\frac{b}{\rho}$): $y_n=\rho^n\big(c_1\cos(n\theta)+c_2\sen(n\theta)\big)$.`,
        },
        {
          type: "warning",
          text: r`O método é idêntico ao da EDO de 2ª ordem, mas **não confunda a condição de crescimento**: na EDO contínua, quem manda é o sinal de $\operatorname{Re}(\lambda)$ ($<0$ decai, $>0$ cresce). Aqui, quem decide se $r^n$ cresce ou vai a zero é **o módulo $|r|$** ($|r|<1$ decai para zero, $|r|>1$ explode).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Recorrência de 2ª ordem com condições iniciais",
          open: true,
          statement: r`Ache a fórmula fechada para $y_{n+2}-5y_{n+1}+6y_n=0$ com $y_0=0$ e $y_1=1$.`,
          understand: r`Trocamos $y_{n+k}$ por $r^k$ para montar a equação característica, escrevemos a solução geral e usamos $y_0$ e $y_1$ para determinar $c_1$ e $c_2$.`,
          steps: [
            r`**Monte e resolva a equação característica:** $r^2-5r+6=0\implies(r-2)(r-3)=0$, logo $r_1=2$ e $r_2=3$.`,
            r`**Escreva a solução geral:** como as raízes são reais e distintas, $$y_n=c_1\,2^n+c_2\,3^n.$$`,
            r`**Aplique $y_0=0$ e $y_1=1$:** $$\begin{cases}n=0:\; c_1\cdot 2^0+c_2\cdot 3^0=c_1+c_2=0\\n=1:\; c_1\cdot 2^1+c_2\cdot 3^1=2c_1+3c_2=1.\end{cases}$$`,
            r`**Resolva o sistema:** da primeira vem $c_1=-c_2$. Substituindo na segunda, $-2c_2+3c_2=1\implies c_2=1$, e portanto $c_1=-1$.`,
          ],
          answer: r`$y_n=3^n-2^n$`,
          pitfalls: [
            r`No caso de raízes complexas $a\pm bi$, lembre de passar para a forma polar $\rho(\cos\theta\pm i\sen\theta)$ antes de montar $\rho^n(c_1\cos n\theta+c_2\sen n\theta)$ — nunca coloque a parte imaginária $b$ direto dentro do seno/cosseno sem dividir por $\rho$!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para $y_{n+2}-4y_{n+1}+4y_n=0$, qual é a forma da solução geral e seu comportamento quando $n\to\infty$?`,
          options: [
            {
              label: r`$y_n=(c_1+c_2n)\,2^n$, que explode quando $n\to\infty$ (para constantes não nulas)`,
              correct: true,
              feedback: r`Exato! A equação característica $(r-2)^2=0$ tem raiz dupla $r=2$. Como $|2|>1$, $2^n$ cresce sem limite.`,
            },
            {
              label: r`$y_n=(c_1+c_2t)\,e^{2t}$, que explode quando $t\to\infty$`,
              feedback: r`Atenção: essa é a solução da EDO contínua! Em equação de diferença o passo é discreto $n$ e a base é $r^n=2^n$, não $e^{2t}$.`,
            },
            {
              label: r`$y_n=c_1\,2^n+c_2\,(-2)^n$, que oscila quando $n\to\infty$`,
              feedback: r`Confira a fatoração: $r^2-4r+4=(r-2)^2=0$ tem raiz dupla $r=2$, e não raízes $\pm 2$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $y_{n+1}=2y_n$ com $y_0=3$.`,
        hint: r`Cada passo dobra.`,
        steps: [r`$y_n=3\cdot2^n$.`],
        answer: r`$y_n=3\cdot2^n$`,
      },
      {
        statement: r`Resolva $y_{n+1}=y_n+5$ com $y_0=1$.`,
        hint: r`Progressão aritmética.`,
        steps: [r`$y_n=1+5n$.`],
        answer: r`$y_n=1+5n$`,
      },
      {
        statement: r`Ache o equilíbrio de $y_{n+1}=0{,}5\,y_n+3$. Ele é estável?`,
        hint: r`$y^*=\frac b{1-a}$.`,
        steps: [r`$y^*=6$, e $|0{,}5|<1$.`],
        answer: r`$y^*=6$, estável`,
      },
    ],
    [
      {
        statement: r`Você deposita $100$ reais por mês numa aplicação que rende $1\%$ ao mês, começando do zero. Quanto tem depois de $12$ depósitos?`,
        hint: r`$S_{n+1}=1{,}01S_n+100$; equilíbrio $-10\,000$.`,
        steps: [
          r`$S_n=-10\,000+1{,}01^n(0+10\,000)=10\,000(1{,}01^n-1)$.`,
          r`$S_{12}=10\,000(1{,}1268-1)$.`,
        ],
        answer: r`$\approx1268$ reais`,
      },
      {
        statement: r`Resolva $y_{n+2}-5y_{n+1}+6y_n=0$.`,
        hint: r`$r^2-5r+6=0$.`,
        steps: [r`$r=2$ e $r=3$.`],
        answer: r`$y_n=c_12^n+c_23^n$`,
      },
      {
        statement: r`Descreva o comportamento de $y_{n+1}=-1{,}5\,y_n+5$ começando em $y_0=0$.`,
        hint: r`$a=-1{,}5$: $|a|>1$ e negativo.`,
        steps: [
          r`$y^*=\frac5{2{,}5}=2$; $y_n=2-2(-1{,}5)^n$.`,
          r`Os termos pulam de um lado para o outro do $2$, cada vez mais longe: $0,\ 5,\ -2{,}5,\ 8{,}75,\dots$`,
        ],
        answer: r`Oscila em volta de $2$ e diverge`,
      },
    ],
    [
      {
        statement: r`Resolva $y_{n+2}-5y_{n+1}+6y_n=0$ com $y_0=0$ e $y_1=1$.`,
        hint: r`$c_1+c_2=0$ e $2c_1+3c_2=1$.`,
        steps: [r`$c_2=1$, $c_1=-1$.`],
        answer: r`$y_n=3^n-2^n$`,
      },
      {
        statement: r`Ache a fórmula fechada de Fibonacci: $F_{n+2}=F_{n+1}+F_n$, $F_0=0$, $F_1=1$.`,
        hint: r`$r^2=r+1$: $\varphi=\frac{1+\sqrt5}2$ e $\psi=\frac{1-\sqrt5}2$.`,
        steps: [
          r`$F_n=c_1\varphi^n+c_2\psi^n$, com $c_1+c_2=0$ e $c_1\varphi+c_2\psi=1$.`,
          r`$c_1(\varphi-\psi)=1$, e $\varphi-\psi=\sqrt5$.`,
        ],
        answer: r`$F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$`,
      },
      {
        statement: r`Resolva $y_{n+2}-4y_{n+1}+4y_n=0$.`,
        hint: r`Raiz dupla.`,
        steps: [r`$(r-2)^2=0$.`],
        answer: r`$y_n=(c_1+c_2n)\,2^n$`,
      },
    ],
    [
      {
        statement: r`Resolva $y_{n+2}+y_n=0$ com $y_0=1$, $y_1=0$. Qual é o período?`,
        hint: r`$r=\pm i=e^{\pm i\pi/2}$.`,
        steps: [
          r`$y_n=c_1\cos\frac{n\pi}2+c_2\sin\frac{n\pi}2$; $c_1=1$, $c_2=0$.`,
          r`Sequência $1,0,-1,0,1,\dots$`,
        ],
        answer: r`$y_n=\cos\frac{n\pi}2$, período $4$`,
      },
      {
        statement: r`O método de Euler para $y'=ky$ com passo $h$ dá $y_{n+1}=(1+kh)\,y_n$. Resolva e mostre que, com $h=\frac tn$ e $n\to\infty$, recupera $y_0e^{kt}$.`,
        hint: r`$\left(1+\frac{kt}n\right)^n\to e^{kt}$.`,
        steps: [r`$y_n=(1+kh)^ny_0=\left(1+\frac{kt}n\right)^ny_0\to e^{kt}y_0$.`],
        answer: r`$y_n=(1+kh)^ny_0\to y_0e^{kt}$`,
      },
      {
        statement: r`Para que valores de $h>0$ o método de Euler aplicado a $y'=-10y$ não explode?`,
        hint: r`$y_{n+1}=(1-10h)y_n$; precisa de $|1-10h|\le1$.`,
        steps: [r`$-1\le1-10h\le1$: $0<h\le0{,}2$ (e só para $h<0{,}1$ não oscila).`],
        answer: r`$h\le0{,}2$`,
      },
    ],
  ],
  moreTopics: ["Equações de diferença", "Recorrências", "Sequências"],
};
