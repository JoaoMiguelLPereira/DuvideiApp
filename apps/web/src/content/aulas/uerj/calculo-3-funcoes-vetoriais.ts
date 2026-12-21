import type { Lesson } from "../types";

const r = String.raw;

/**
 * Bloco de Funções Vetoriais do Cálculo III da UERJ (funções de várias
 * variáveis com valores vetoriais) e a aula de aplicações de integrais de
 * superfície.
 */

export const introducaoAsFuncoesVetoriais: Lesson = {
  slug: "introducao-as-funcoes-vetoriais",
  title: "Introdução às Funções Vetoriais",
  summary:
    "Funções F(x, y) = (f1, f2, ...) que levam pontos em pontos: componentes, domínio, imagem, limite e continuidade.",
  goals: [
    "trabalhar com funções de várias variáveis com valores vetoriais",
    "achar domínio e imagem de regiões simples",
    "calcular limites e decidir continuidade pelas componentes",
  ],
  sections: [
    {
      id: "ideia-geral",
      title: "O que muda quando a saída também é um vetor?",
      blocks: [
        {
          type: "text",
          text: r`Até agora no Cálculo, você viu funções escalares $f(x,y)$ que devolvem um único número (como temperatura ou altitude) e curvas $r(t)$ que recebem $1$ número e devolvem um ponto no espaço. As **funções vetoriais de várias variáveis** unem esses dois mundos: uma função $F:\mathbb R^n\to\mathbb R^m$ recebe $n$ números (um ponto em $\mathbb R^n$) e devolve $m$ números (um ponto ou vetor em $\mathbb R^m$).`,
        },
        {
          type: "intuition",
          title: "Pense numa folha de borracha sendo deformada",
          text: r`Imagine pegar uma região do plano $(x,y)$ — como um quadrado de borracha — e esticar, girar ou dobrar essa folha para colocá-la em outro plano $(u,v)$. A regra que diz para onde vai cada ponto $(x,y)$ é uma função vetorial $F(x,y)=\big(u(x,y),\,v(x,y)\big)$.`,
        },
        {
          type: "list",
          items: [
            r`**Curvas ($n=1$, $m=2$ ou $3$):** $r(t)=(x(t),y(t),z(t))$ leva cada instante $t$ em uma posição no espaço.`,
            r`**Mudanças de coordenadas ($n=m=2$ ou $3$):** as coordenadas polares $T(r,\theta)=(r\cos\theta,\,r\sen\theta)$ transformam um retângulo no plano $(r,\theta)$ num disco no plano $(x,y)$.`,
            r`**Superfícies parametrizadas ($n=2$, $m=3$):** $r(u,v)=(x(u,v),y(u,v),z(u,v))$ dobra um pedaço plano $(u,v)$ numa casca em $\mathbb R^3$.`,
            r`**Transformações lineares:** $F(x,y)=(ax+by,\,cx+dy)$, que equivalem a multiplicar pela matriz $\begin{pmatrix}a&b\\c&d\end{pmatrix}$.`,
          ],
        },
      ],
    },
    {
      id: "definicao",
      title: "Componentes, domínio, limite e continuidade",
      blocks: [
        {
          type: "text",
          text: r`Toda função vetorial trabalha em paralelo: ela é simplesmente um pacote com $m$ funções escalares comuns, chamadas de **funções componentes**. Por isso, quase tudo aqui se resolve olhando **uma componente de cada vez**.`,
        },
        {
          type: "formula",
          title: "Componentes e limite",
          text: r`$$F(x,y)=\big(f_1(x,y),\,f_2(x,y)\big)\qquad\text{e}\qquad\lim_{P\to P_0}F(P)=\Big(\lim_{P\to P_0}f_1(P),\ \lim_{P\to P_0}f_2(P)\Big)$$ Aqui $P=(x,y)$ é o ponto de entrada e $f_1,f_2$ são as componentes escalares. O **domínio** de $F$ é a interseção dos domínios de todas as componentes; o **limite** em $P_0$ existe se, e somente se, o limite de **cada** componente existir; e $F$ é **contínua** em $P_0$ quando **todas** as componentes são contínuas em $P_0$.`,
        },
        {
          type: "compare",
          title: "Domínio e continuidade: o que vale vs. o que falha",
          left: {
            label: "Funciona para F inteira",
            tone: "good",
            items: [
              r`**Domínio:** o ponto precisa satisfazer as restrições de $f_1$ **e** de $f_2$ ao mesmo tempo (interseção).`,
              r`**Limite:** cada componente tem limite finito em $P_0$.`,
              r`**Continuidade:** todas as componentes são contínuas em $P_0$.`,
            ],
          },
          right: {
            label: "Basta falhar em UMA componente",
            tone: "bad",
            items: [
              r`Se $f_1$ está definida em $(x,y)$ mas $f_2$ não está, o ponto fica **fora** do domínio de $F$.`,
              r`Se $\lim_{P\to P_0} f_1(P)$ não existe (ou não bate com $f_1(P_0)$), $F$ inteira **não tem limite** (ou é **descontínua**) em $P_0$, mesmo que $f_2$ seja perfeita.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Domínio e continuidade na origem",
          open: true,
          statement: r`Considere $F(x,y)=\left(\dfrac{xy}{x^2+y^2},\ \sqrt{x+y}\right)$ para $(x,y)\ne(0,0)$, com $F(0,0)=(0,0)$. Ache o domínio de $F$ e decida se $F$ é contínua na origem.`,
          understand: r`Para o domínio, precisamos encontrar onde as duas expressões fazem sentido ao mesmo tempo. Para a continuidade em $(0,0)$, verificamos se o limite de cada componente coincide com $(0,0)$.`,
          steps: [
            r`**Analise o domínio de cada componente:** fora da origem, $x^2+y^2>0$, então a 1ª componente está definida em $\mathbb R^2\setminus\{(0,0)\}$; e em $(0,0)$ o enunciado já definiu $F(0,0)=(0,0)$. A 2ª componente $\sqrt{x+y}$ exige $x+y\ge 0$ (e $(0,0)$ satisfaz $0+0\ge 0$). Fazendo a interseção, o domínio é $\{(x,y)\in\mathbb R^2\mid x+y\ge 0\}$.`,
            r`**Teste a 2ª componente na origem:** $\lim_{(x,y)\to(0,0)}\sqrt{x+y}=\sqrt{0}=0=f_2(0,0)$. Até aqui, tudo certo.`,
            r`**Teste a 1ª componente na origem por caminhos diferentes:** pelo eixo $x$ ($y=0$, $x>0$), temos $\dfrac{x\cdot 0}{x^2+0}=0$. Mas aproximando-se pela reta $y=x$ ($x>0$, que pertence ao domínio): $$\lim_{x\to 0^+}\frac{x\cdot x}{x^2+x^2}=\lim_{x\to 0^+}\frac{x^2}{2x^2}=\frac{1}{2}\ne 0.$$`,
            r`**Conclua:** como os limites por dois caminhos dão valores diferentes ($0$ e $\frac12$), o limite da 1ª componente na origem não existe — logo $F$ não é contínua em $(0,0)$.`,
          ],
          answer: r`Domínio: $\{(x,y)\in\mathbb R^2\mid x+y\ge 0\}$; $F$ **não é contínua** em $(0,0)$.`,
          takeaway: r`Para provar que $F$ é descontínua em $P_0$, basta encontrar **uma** componente cujo limite falhe ou dê diferente do valor em $P_0$.`,
        },
        {
          type: "checkpoint",
          question: r`Seja $F(x,y)=\big(\ln(x),\ \sqrt{4-y^2}\big)$. Qual destes pontos pertence ao domínio de $F$?`,
          options: [
            {
              label: r`$(0,\ 1)$`,
              feedback: r`Quase: $y=1$ serve na raiz ($\sqrt{3}$), mas $\ln(x)$ exige $x>0$ estrito ($\ln 0$ não existe).`,
            },
            {
              label: r`$(2,\ -1)$`,
              correct: true,
              feedback: r`Perfeito! Para $x=2>0$, $\ln(2)$ existe; para $y=-1$, temos $4-(-1)^2=3\ge 0$, então $\sqrt{3}$ também existe.`,
            },
            {
              label: r`$(1,\ 3)$`,
              feedback: r`Cuidado! Embora $x=1>0$ sirva em $\ln(x)$, para $y=3$ temos $4-3^2=-5<0$, fora do domínio da raiz quadrada.`,
            },
          ],
        },
      ],
    },
    {
      id: "imagem",
      title: "Imagem de uma região e injetividade",
      blocks: [
        {
          type: "text",
          text: r`Achar a **imagem** de uma região $D$ por $F$ é descobrir que figura aparece no espaço de chegada quando aplicamos $F$ a todos os pontos de $D$. Em vez de testar ponto por ponto, usamos duas estratégias conforme a cara de $F$.`,
        },
        {
          type: "recipe",
          title: "Como achar a imagem de uma região D",
          steps: [
            r`**Se $F$ for linear** ($F(x,y)=(ax+by,\,cx+dy)$): retas vão em retas e polígonos vão em paralelogramos (ou colapsam num segmento/ponto). Calcule $F$ nos **vértices** de $D$ e ligue na ordem!`,
            r`**Se $F$ não for linear:** chame $(u,v)=F(x,y)$, mapeie as **bordas** de $D$ (por exemplo, $x=0$, $x=1$, ou $x=\cos\theta, y=\sen\theta$) e procure uma relação direta entre $u$ e $v$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Imagem do quadrado por transformação linear",
          open: true,
          statement: r`Qual é a imagem do quadrado $D=[0,1]\times[0,1]$ por $F(x,y)=(x+y,\ x-y)$?`,
          understand: r`As duas componentes são lineares em $x$ e $y$. Logo $F$ transforma lados retos em lados retos, e basta descobrir onde vão parar os quatro vértices do quadrado.`,
          steps: [
            r`**Calcule $F$ nos quatro vértices de $D$:** $F(0,0)=(0,0)$, $F(1,0)=(1,1)$, $F(1,1)=(2,0)$ e $F(0,1)=(1,-1)$.`,
            r`**Acompanhe a borda na ordem:** o lado de $(0,0)$ a $(1,0)$ vira o segmento de $(0,0)$ a $(1,1)$; o de $(1,0)$ a $(1,1)$ vai para o segmento de $(1,1)$ a $(2,0)$; seguindo até $(1,-1)$ e fechando em $(0,0)$, formamos o contorno de um novo quadrado.`,
            r`**Confira as medidas:** os lados ligando $(0,0)$ a $(1,1)$ e $(1,-1)$ são perpendiculares e têm comprimento $\sqrt{1^2+1^2}=\sqrt2$. O quadrado foi girado $45^\circ$ (no sentido horário, no caso do eixo $(1,0)\mapsto(1,1)$) e esticado por $\sqrt2$.`,
          ],
          answer: r`O quadrado de vértices $(0,0)$, $(1,1)$, $(2,0)$, $(1,-1)$ (girado $45^\circ$ e com lado $\sqrt2$).`,
        },
        {
          type: "warning",
          text: r`$F$ pode levar pontos diferentes no mesmo ponto — ou seja, **não ser injetora**. Por exemplo, $F(x,y)=(x+y,\,2x+2y)$ leva tanto $(1,0)$ quanto $(0,1)$ em $(1,2)$. Mais ainda: todo ponto da imagem tem a forma $(u,2u)$, então $F$ esmaga o plano $\mathbb R^2$ inteiro na reta $v=2u$.`,
        },
        {
          type: "checkpoint",
          question: r`As coordenadas polares $T(r,\theta)=(r\cos\theta,\,r\sen\theta)$ levam o retângulo $[1,2]\times[0,\pi]$ em qual região do plano $(x,y)$?`,
          options: [
            {
              label: r`No anel completo $1\le x^2+y^2\le 4$`,
              feedback: r`Quase! A distância à origem $r$ fica mesmo entre $1$ e $2$ (logo $1\le x^2+y^2\le 4$), mas $\theta$ varia só de $0$ até $\pi$ (meia volta), não até $2\pi$.`,
            },
            {
              label: r`No semianel superior $1\le x^2+y^2\le 4$ com $y\ge 0$`,
              correct: true,
              feedback: r`Isso mesmo! Como $r\in[1,2]$ e $\theta\in[0,\pi]$, o ângulo percorre exatamente o semiplano superior ($y=r\sen\theta\ge 0$).`,
            },
            {
              label: r`Num retângulo de lados $1$ e $\pi$`,
              feedback: r`Cuidado: $T$ não é linear! Em polares, $r$ é o raio e $\theta$ é o ângulo, então retângulos em $(r,\theta)$ viram setores de anel em $(x,y)$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $F(2,3)$ para $F(x,y)=(x+y,\ xy)$.`,
        hint: r`Cada componente separadamente.`,
        steps: [r`$(5,6)$.`],
        answer: r`$(5,6)$`,
      },
      {
        statement: r`Ache o domínio de $F(x,y)=(\sqrt x,\ \ln y)$.`,
        hint: r`Vale o que as duas componentes exigem.`,
        steps: [r`$x\ge0$ e $y>0$.`],
        answer: r`$\{(x,y)\mid x\ge0,\ y>0\}$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(1,1)}\left(x^2,\ x+y,\ e^{x-y}\right)$.`,
        hint: r`Componentes contínuas: substitua.`,
        steps: [r`$(1,2,e^0)$.`],
        answer: r`$(1,2,1)$`,
      },
    ],
    [
      {
        statement: r`Qual é a imagem do quadrado $[0,1]^2$ por $F(x,y)=(2x,\ 3y)$?`,
        hint: r`Cada coordenada é esticada separadamente.`,
        steps: [r`$x$ vai de $0$ a $2$ e $y$ de $0$ a $3$.`],
        answer: r`O retângulo $[0,2]\times[0,3]$`,
      },
      {
        statement: r`Qual é a imagem de $[0,1]\times[0,2\pi]$ pelas coordenadas polares $T(r,\theta)=(r\cos\theta,r\sin\theta)$?`,
        hint: r`$r$ é a distância à origem e $\theta$ dá a volta inteira.`,
        steps: [r`Todos os pontos a distância no máximo $1$ da origem.`],
        answer: r`O disco $x^2+y^2\le1$`,
      },
      {
        statement: r`Escreva $F(x,y)=(x-y,\ x+y)$ como multiplicação por uma matriz.`,
        hint: r`Os coeficientes de cada componente formam uma linha.`,
        steps: [r`$\begin{pmatrix}1&-1\\1&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$.`],
        answer: r`$\begin{pmatrix}1&-1\\1&1\end{pmatrix}$`,
      },
    ],
    [
      {
        statement: r`$F(x,y)=\left(\dfrac{xy}{x^2+y^2},\ x\right)$ fora da origem e $F(0,0)=(0,0)$. $F$ é contínua na origem?`,
        hint: r`Basta uma componente falhar.`,
        steps: [r`A primeira componente não tem limite na origem ($\frac12$ pela reta $y=x$, $0$ pelo eixo).`],
        answer: r`Não`,
      },
      {
        statement: r`$F(x,y)=(x+y,\ 2x+2y)$ é injetora? Qual é a imagem?`,
        hint: r`A segunda componente é o dobro da primeira.`,
        steps: [
          r`$F(1,0)=F(0,1)=(1,2)$: não é injetora.`,
          r`Toda imagem tem a forma $(u,2u)$: é a reta $v=2u$.`,
        ],
        answer: r`Não é injetora; a imagem é a reta $v=2u$`,
      },
      {
        statement: r`Ache a imagem da reta $y=x$ por $F(x,y)=(x^2,\ y^2)$.`,
        hint: r`Na reta, $F(t,t)=(t^2,t^2)$.`,
        steps: [r`Pontos $(s,s)$ com $s=t^2\ge0$.`],
        answer: r`A semirreta $\{(s,s)\mid s\ge0\}$`,
      },
    ],
    [
      {
        statement: r`Ache a imagem da circunferência unitária por $F(x,y)=(x^2-y^2,\ 2xy)$.`,
        hint: r`Com $x=\cos\theta$, $y=\sin\theta$, use as fórmulas do ângulo duplo.`,
        steps: [
          r`$F=(\cos2\theta,\ \sin2\theta)$.`,
          r`Quando $\theta$ dá uma volta, $2\theta$ dá duas.`,
        ],
        answer: r`A própria circunferência unitária, percorrida duas vezes`,
      },
      {
        statement: r`Ache a inversa de $F(x,y)=(x+y,\ x-y)$.`,
        hint: r`Resolva $u=x+y$, $v=x-y$ para $x$ e $y$.`,
        steps: [r`Somando, $x=\frac{u+v}2$; subtraindo, $y=\frac{u-v}2$.`],
        answer: r`$F^{-1}(u,v)=\left(\dfrac{u+v}2,\ \dfrac{u-v}2\right)$`,
      },
      {
        statement: r`Com $G(t)=(t,t^2)$ e $F(x,y)=(xy,\ x+y)$, ache $F\circ G$.`,
        hint: r`Substitua $x=t$, $y=t^2$ em $F$.`,
        steps: [r`$F(t,t^2)=(t^3,\ t+t^2)$.`],
        answer: r`$(F\circ G)(t)=(t^3,\ t+t^2)$`,
      },
    ],
  ],
  moreTopics: ["Funções vetoriais", "Transformações", "Coordenadas polares"],
};

export const derivadasDeFuncoesVetoriais: Lesson = {
  slug: "derivadas-de-funcoes-vetoriais",
  title: "Derivadas de Funções Vetoriais",
  summary:
    "A matriz jacobiana, o jacobiano, a aproximação linear e a regra da cadeia em forma de matriz.",
  goals: [
    "montar a matriz jacobiana",
    "usar a jacobiana para aproximar valores",
    "aplicar a regra da cadeia como produto de matrizes",
  ],
  sections: [
    {
      id: "ideia-jacobiana",
      title: "Por que a derivada aqui é uma matriz?",
      blocks: [
        {
          type: "text",
          text: r`Em Cálculo I, a derivada $f'(a)$ é um número porque só há $1$ entrada e $1$ saída. Para uma função escalar $f(x,y)$, a derivada vira um vetor linha com as parciais — o gradiente $\nabla f$. Agora, $F:\mathbb R^n\to\mathbb R^m$ tem **$m$ saídas** e **$n$ entradas**. Para guardar a taxa de variação de cada saída em relação a cada entrada, organizamos todas as parciais numa **matriz $m\times n$**: a **matriz jacobiana**.`,
        },
        {
          type: "intuition",
          title: "O 'zoom linear' perto de um ponto",
          text: r`Se você der um zoom muito forte numa transformação curva $F(x,y)$ perto de um ponto $P$, a distorção fica praticamente linear (quadradinhos minúsculos viram paralelogramozinhos). A matriz jacobiana $DF(P)$ é exatamente a transformação linear que melhor imita $F$ perto de $P$ — e, quando a matriz é quadrada, o determinante dela mede o **fator de escala** de área ou volume!`,
        },
      ],
    },
    {
      id: "jacobiana",
      title: "A matriz jacobiana e o jacobiano",
      blocks: [
        {
          type: "formula",
          title: "Uma linha por componente, uma coluna por variável",
          text: r`$$DF(x,y)=\begin{pmatrix}\dfrac{\partial f_1}{\partial x}&\dfrac{\partial f_1}{\partial y}\\[2mm]\dfrac{\partial f_2}{\partial x}&\dfrac{\partial f_2}{\partial y}\end{pmatrix}$$ A linha $i$ é o gradiente da componente $f_i$, e a coluna $j$ reúne as derivadas em relação à $j$-ésima variável. Em geral, se $F:\mathbb R^n\to\mathbb R^m$, a matriz $DF$ tem tamanho **$m\times n$** ($m$ linhas, $n$ colunas). Quando $m=n$ (matriz quadrada), $\det DF(P)$ é chamado de **jacobiano** de $F$ em $P$: $|\det DF(P)|$ mede quanto $F$ estica áreas (ou volumes) perto de $P$.`,
        },
        {
          type: "compare",
          title: "Ordem certa vs. Erro clássico de montagem",
          left: {
            label: "Ordem certa (m linhas × n colunas)",
            tone: "good",
            items: [
              r`**Linha 1:** todas as parciais da 1ª componente $f_1$.`,
              r`**Linha 2:** todas as parciais da 2ª componente $f_2$.`,
              r`Ex.: $F:\mathbb R^3\to\mathbb R^2$ gera uma matriz **$2\times 3$** ($2$ linhas, $3$ colunas).`,
            ],
          },
          right: {
            label: "Erro clássico (transposta!)",
            tone: "bad",
            items: [
              r`Colocar o gradiente de $f_1$ em pé na 1ª coluna.`,
              r`Se você transpuser $DF$, a multiplicação na aproximação linear $DF(P)\,h$ e na regra da cadeia nem fecha os tamanhos!`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Jacobiana e jacobiano das coordenadas polares",
          open: true,
          statement: r`Ache a matriz jacobiana $DT(r,\theta)$ e o jacobiano das coordenadas polares $T(r,\theta)=(r\cos\theta,\ r\sen\theta)$.`,
          understand: r`Temos duas componentes ($f_1=r\cos\theta$, $f_2=r\sen\theta$) e duas variáveis de entrada ($r$ e $\theta$, nessa ordem). Montamos a matriz $2\times 2$ linha a linha e calculamos seu determinante.`,
          steps: [
            r`**Monte a 1ª linha** derivando $f_1=r\cos\theta$ em $r$ e em $\theta$: $\dfrac{\partial f_1}{\partial r}=\cos\theta$ e $\dfrac{\partial f_1}{\partial\theta}=-r\sen\theta$.`,
            r`**Monte a 2ª linha** derivando $f_2=r\sen\theta$ em $r$ e em $\theta$: $\dfrac{\partial f_2}{\partial r}=\sen\theta$ e $\dfrac{\partial f_2}{\partial\theta}=r\cos\theta$.`,
            r`**Escreva a matriz jacobiana:** $$DT(r,\theta)=\begin{pmatrix}\cos\theta&-r\sen\theta\\\sen\theta&r\cos\theta\end{pmatrix}.$$`,
            r`**Calcule o jacobiano ($\det DT$):** $$\det DT = (\cos\theta)(r\cos\theta)-(-r\sen\theta)(\sen\theta)=r\cos^2\theta+r\sen^2\theta=r(\cos^2\theta+\sen^2\theta)=r.$$`,
          ],
          answer: r`$DT(r,\theta)=\begin{pmatrix}\cos\theta&-r\sen\theta\\\sen\theta&r\cos\theta\end{pmatrix}$ e o jacobiano é $r$`,
          takeaway: r`É exatamente daqui que sai o fator $r$ em $dA=r\,dr\,d\theta$: perto de um ponto a distância $r$ da origem, o retângulo $dr\times d\theta$ é esticado por um fator $r$.`,
        },
        {
          type: "checkpoint",
          question: r`Para $F(x,y,z)=(xy,\ x+z^2)$, qual é o tamanho (linhas $\times$ colunas) da matriz jacobiana $DF$?`,
          options: [
            {
              label: r`$3\times 2$`,
              feedback: r`Cuidado: você inverteu linhas e colunas! Cada componente gera uma linha ($2$ linhas) e cada variável gera uma coluna ($3$ colunas).`,
            },
            {
              label: r`$2\times 3$`,
              correct: true,
              feedback: r`Correto! São $2$ componentes ($xy$ e $x+z^2$), logo $2$ linhas, e $3$ variáveis ($x,y,z$), logo $3$ colunas.`,
            },
            {
              label: r`$2\times 2$`,
              feedback: r`Faltou uma coluna para $z$: mesmo que $z$ não apareça na 1ª componente, ele conta ($\partial f_1/\partial z=0$).`,
            },
          ],
        },
      ],
    },
    {
      id: "usos",
      title: "Aproximação linear e regra da cadeia",
      blocks: [
        {
          type: "text",
          text: r`Com a jacobiana em mãos, você ganha duas ferramentas práticas: estimar valores perto de um ponto conhecido e derivar funções compostas sem precisar expandir toda a composição antes.`,
        },
        {
          type: "formula",
          title: "Aproximação linear",
          text: r`$$F(P+h)\approx F(P)+DF(P)\,h$$ Aqui $P$ é o ponto base e $h$ é o pequeno deslocamento escrito como **vetor coluna** (por exemplo, $h=\begin{pmatrix}\Delta x\\\Delta y\end{pmatrix}$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Estimando um valor com aproximação linear",
          open: true,
          statement: r`Use a aproximação linear de $F(x,y)=(x^2+y,\ xy)$ em $P=(1,2)$ para estimar $F(1{,}1;\ 1{,}9)$.`,
          understand: r`Em vez de calcular direto com decimais, partimos do ponto fácil $P=(1,2)$ com deslocamento $h=(1{,}1-1;\ 1{,}9-2)=(0{,}1;\ -0{,}1)$.`,
          steps: [
            r`**Calcule $F(1,2)$:** $F(1,2)=(1^2+2,\ 1\cdot 2)=(3,2)$.`,
            r`**Monte $DF(x,y)$ e avalie em $(1,2)$:** $$DF(x,y)=\begin{pmatrix}2x&1\\y&x\end{pmatrix}\implies DF(1,2)=\begin{pmatrix}2&1\\2&1\end{pmatrix}.$$`,
            r`**Multiplique $DF(1,2)$ pelo vetor coluna $h=\begin{pmatrix}0{,}1\\-0{,}1\end{pmatrix}$:** $$DF(1,2)\,h=\begin{pmatrix}2&1\\2&1\end{pmatrix}\begin{pmatrix}0{,}1\\-0{,}1\end{pmatrix}=\begin{pmatrix}0{,}2-0{,}1\\0{,}2-0{,}1\end{pmatrix}=\begin{pmatrix}0{,}1\\0{,}1\end{pmatrix}.$$`,
            r`**Some ao valor base $F(1,2)$:** $(3,2)+(0{,}1;\ 0{,}1)=(3{,}1;\ 2{,}1)$. (O valor exato é $(3{,}11;\ 2{,}09)$, bem próximo!)`,
          ],
          answer: r`$F(1{,}1;\ 1{,}9)\approx(3{,}1;\ 2{,}1)$`,
        },
        {
          type: "formula",
          title: "Regra da cadeia matricial",
          text: r`$$D(F\circ G)(P)=DF\big(G(P)\big)\cdot DG(P)$$ A derivada da composta é o **produto das matrizes jacobianas**, na mesma ordem da composição ($F$ à esquerda, $G$ à direita). Quando as matrizes são quadradas, tirar o determinante dá $\det D(F\circ G)(P)=\det DF\big(G(P)\big)\cdot\det DG(P)$.`,
        },
        {
          type: "warning",
          text: r`Dois erros clássicos: **1)** avaliar $DF$ em $P$ em vez de avaliar em **$G(P)$** ($G(P)$ é a entrada que vai dentro de $F$); **2)** inverter a ordem da multiplicação — produto de matrizes **não comuta** ($DG\cdot DF$ está errado).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Regra da cadeia na prática",
          open: true,
          statement: r`Com $G(u,v)=(u+v,\ uv)$ e $F(x,y)=(x^2,\ x-y)$, calcule $D(F\circ G)(1,2)$ pela regra da cadeia.`,
          understand: r`Primeiro achamos $Q=G(1,2)$ porque precisamos avaliar $DF$ em $Q$. Depois calculamos $DF(Q)$ e $DG(1,2)$ e multiplicamos na ordem $DF(Q)\cdot DG(1,2)$.`,
          steps: [
            r`**Ache o ponto intermediário $Q=G(1,2)$:** $G(1,2)=(1+2,\ 1\cdot 2)=(3,2)$.`,
            r`**Calcule $DF$ no ponto $Q=(3,2)$:** $$DF(x,y)=\begin{pmatrix}2x&0\\1&-1\end{pmatrix}\implies DF(3,2)=\begin{pmatrix}6&0\\1&-1\end{pmatrix}.$$`,
            r`**Calcule $DG$ no ponto $P=(1,2)$:** $$DG(u,v)=\begin{pmatrix}1&1\\v&u\end{pmatrix}\implies DG(1,2)=\begin{pmatrix}1&1\\2&1\end{pmatrix}.$$`,
            r`**Multiplique as matrizes na ordem $DF\cdot DG$:** $$\begin{pmatrix}6&0\\1&-1\end{pmatrix}\begin{pmatrix}1&1\\2&1\end{pmatrix}=\begin{pmatrix}6\cdot 1+0\cdot 2 & 6\cdot 1+0\cdot 1\\1\cdot 1+(-1)\cdot 2 & 1\cdot 1+(-1)\cdot 1\end{pmatrix}=\begin{pmatrix}6&6\\-1&0\end{pmatrix}.$$`,
          ],
          answer: r`$D(F\circ G)(1,2)=\begin{pmatrix}6&6\\-1&0\end{pmatrix}$`,
          takeaway: r`Você pode conferir compondo direto: $(F\circ G)(u,v)=\big((u+v)^2,\ u+v-uv\big)$, cuja jacobiana em $(1,2)$ dá exatamente $\begin{pmatrix}6&6\\-1&0\end{pmatrix}$.`,
        },
        {
          type: "checkpoint",
          question: r`Para calcular $D(F\circ G)(2)$ pela regra da cadeia, sabendo que $G(2)=(5,-1)$, em qual ponto você deve avaliar a matriz $DF$?`,
          options: [
            {
              label: r`Em $t=2$`,
              feedback: r`Não: $t=2$ é o ponto de entrada de $G$ (onde calculamos $DG$), mas quem entra em $F$ é a saída $G(2)$.`,
            },
            {
              label: r`Em $(5,-1)$`,
              correct: true,
              feedback: r`Exato! Pela fórmula $D(F\circ G)(2)=DF(G(2))\cdot DG(2)$, calculamos $DG$ em $2$ e $DF$ em $G(2)=(5,-1)$.`,
            },
            {
              label: r`Tanto faz, o resultado é igual`,
              feedback: r`Só seria igual se $F$ fosse linear (jacobiana constante). Em geral, $DF$ depende do ponto e precisa ser avaliada em $G(2)$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a jacobiana de $F(x,y)=(x+y,\ xy)$.`,
        hint: r`Linha 1: gradiente de $x+y$. Linha 2: gradiente de $xy$.`,
        steps: [r`$\begin{pmatrix}1&1\\y&x\end{pmatrix}$.`],
        answer: r`$DF=\begin{pmatrix}1&1\\y&x\end{pmatrix}$`,
      },
      {
        statement: r`Calcule o jacobiano de $F(x,y)=(x+y,\ xy)$ em $(2,3)$.`,
        hint: r`$\det\begin{pmatrix}1&1\\3&2\end{pmatrix}$.`,
        steps: [r`$1\cdot2-1\cdot3=-1$.`],
        answer: r`$-1$`,
      },
      {
        statement: r`Ache a jacobiana de $F(x,y)=(2x-y,\ x+3y)$.`,
        hint: r`Para uma função linear, é a própria matriz.`,
        steps: [r`$\begin{pmatrix}2&-1\\1&3\end{pmatrix}$, constante.`],
        answer: r`$\begin{pmatrix}2&-1\\1&3\end{pmatrix}$`,
      },
    ],
    [
      {
        statement: r`Ache a jacobiana de $F(x,y,z)=(xyz,\ x+z)$.`,
        hint: r`Duas linhas, três colunas.`,
        steps: [r`$\begin{pmatrix}yz&xz&xy\\1&0&1\end{pmatrix}$.`],
        answer: r`$\begin{pmatrix}yz&xz&xy\\1&0&1\end{pmatrix}$`,
      },
      {
        statement: r`Use a aproximação linear de $F(x,y)=(x^2,\ y^2)$ em $(1,2)$ para estimar $F(1{,}1;\ 1{,}9)$.`,
        hint: r`$DF(1,2)=\begin{pmatrix}2&0\\0&4\end{pmatrix}$ e $h=(0{,}1;\ -0{,}1)$.`,
        steps: [r`$(1,4)+(0{,}2;\ -0{,}4)=(1{,}2;\ 3{,}6)$.`],
        answer: r`$\approx(1{,}2;\ 3{,}6)$ (exato: $(1{,}21;\ 3{,}61)$)`,
      },
      {
        statement: r`Ache o jacobiano das coordenadas cilíndricas $(r\cos\theta,\ r\sin\theta,\ z)$.`,
        hint: r`É a jacobiana das polares com uma linha e uma coluna a mais.`,
        steps: [r`$\det\begin{pmatrix}\cos\theta&-r\sin\theta&0\\\sin\theta&r\cos\theta&0\\0&0&1\end{pmatrix}=r$.`],
        answer: r`$r$`,
      },
    ],
    [
      {
        statement: r`Com $G(t)=(t,t^2)$ e $F(x,y)=(xy,\ x+y)$, calcule $D(F\circ G)(1)$ pela regra da cadeia e confira derivando direto.`,
        hint: r`$G(1)=(1,1)$, $DF(1,1)=\begin{pmatrix}1&1\\1&1\end{pmatrix}$, $G'(1)=(1,2)$.`,
        steps: [
          r`$\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}3\\3\end{pmatrix}$.`,
          r`Direto: $F\circ G=(t^3,t+t^2)$, derivada $(3t^2,1+2t)=(3,3)$ em $t=1$.`,
        ],
        answer: r`$(3,3)$`,
      },
      {
        statement: r`$F(u,v)=(u+v,\ u-v)$ leva o quadrado unitário numa região de que área?`,
        hint: r`Para uma função linear, área da imagem $=|\det|\cdot$ área original.`,
        steps: [r`$\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2$: área $|-2|\cdot1$.`],
        answer: r`$2$`,
      },
      {
        statement: r`Onde o jacobiano de $F(x,y)=(x^2-y^2,\ 2xy)$ se anula?`,
        hint: r`$DF=\begin{pmatrix}2x&-2y\\2y&2x\end{pmatrix}$.`,
        steps: [r`$\det=4x^2+4y^2$, que só zera na origem.`],
        answer: r`Só em $(0,0)$`,
      },
    ],
    [
      {
        statement: r`Com $G(u,v)=(u+v,\ uv)$ e $F(x,y)=(x^2,\ y)$, ache $D(F\circ G)(1,2)$ pela regra da cadeia e confira.`,
        hint: r`$G(1,2)=(3,2)$.`,
        steps: [
          r`$DF(3,2)=\begin{pmatrix}6&0\\0&1\end{pmatrix}$ e $DG(1,2)=\begin{pmatrix}1&1\\v&u\end{pmatrix}=\begin{pmatrix}1&1\\2&1\end{pmatrix}$.`,
          r`Produto: $\begin{pmatrix}6&6\\2&1\end{pmatrix}$.`,
          r`Direto: $F\circ G=((u+v)^2,\ uv)$, jacobiana $\begin{pmatrix}2(u+v)&2(u+v)\\v&u\end{pmatrix}$, que em $(1,2)$ dá o mesmo.`,
        ],
        answer: r`$\begin{pmatrix}6&6\\2&1\end{pmatrix}$`,
      },
      {
        statement: r`Calcule o jacobiano das coordenadas esféricas $(\rho\sin\varphi\cos\theta,\ \rho\sin\varphi\sin\theta,\ \rho\cos\varphi)$ em relação a $(\rho,\varphi,\theta)$.`,
        hint: r`Expanda o determinante pela terceira linha, $(\cos\varphi,\ -\rho\sin\varphi,\ 0)$.`,
        steps: [
          r`Colunas: $\partial_\rho=(\sin\varphi\cos\theta,\sin\varphi\sin\theta,\cos\varphi)$, $\partial_\varphi=(\rho\cos\varphi\cos\theta,\rho\cos\varphi\sin\theta,-\rho\sin\varphi)$, $\partial_\theta=(-\rho\sin\varphi\sin\theta,\rho\sin\varphi\cos\theta,0)$.`,
          r`Pela 3ª linha: $\cos\varphi\cdot(\rho^2\sin\varphi\cos\varphi)+\rho\sin\varphi\cdot(\rho\sin^2\varphi)=\rho^2\sin\varphi$.`,
        ],
        answer: r`$\rho^2\sin\varphi$`,
      },
      {
        statement: r`Mostre que, para $F$ e $G$ de $\mathbb R^2$ em $\mathbb R^2$, o jacobiano da composta é o produto dos jacobianos.`,
        hint: r`Regra da cadeia e $\det(AB)=\det A\det B$.`,
        steps: [r`$\det D(F\circ G)=\det\big(DF(G)\,DG\big)=\det DF(G)\cdot\det DG$.`],
        answer: r`$\det D(F\circ G)=\det DF\cdot\det DG$`,
      },
    ],
  ],
  moreTopics: ["Matriz jacobiana", "Regra da cadeia", "Mudança de variáveis"],
};

export const teoremaDaFuncaoInversa: Lesson = {
  slug: "teorema-da-funcao-inversa",
  title: "Teorema da Função Inversa",
  summary:
    "Quando uma função vetorial pode ser invertida perto de um ponto, e como achar a derivada da inversa sem conhecê-la.",
  goals: [
    "aplicar o teorema da função inversa",
    "calcular a jacobiana da inversa pela inversa da matriz",
    "distinguir inversa local de inversa global",
  ],
  sections: [
    {
      id: "ideia-inversa",
      title: "Como inverter sem isolar as variáveis?",
      blocks: [
        {
          type: "text",
          text: r`Se você tem um sistema linear $u=2x+y$, $v=x+y$, isolar $x$ e $y$ é imediato. Mas em sistemas não lineares como $u=x^3+xy$, $v=\sen x+e^y$, quase nunca existe uma fórmula fechada para $F^{-1}(u,v)$. O **Teorema da Função Inversa** resolve as duas perguntas mais importantes mesmo sem isolar nada: **1)** perto de um ponto $P$, $F$ admite inversa? **2)** qual é a matriz jacobiana dessa inversa?`,
        },
        {
          type: "intuition",
          title: "Da reta para várias variáveis",
          text: r`No Cálculo I, se $f'(a)\ne 0$, o gráfico não fica horizontal em $a$: perto de $a$, $f$ é estritamente crescente ou decrescente e tem inversa, com $(f^{-1})'\big(f(a)\big)=\dfrac{1}{f'(a)}$. Em $\mathbb R^n$, a versão disso é que a aproximação linear $DF(P)$ não pode esmagar nenhuma direção a zero — ou seja, a matriz $DF(P)$ precisa ser invertível, o que equivale a $\det DF(P)\ne 0$.`,
        },
      ],
    },
    {
      id: "teorema",
      title: "O Teorema da Função Inversa na prática",
      blocks: [
        {
          type: "formula",
          title: "Teorema da Função Inversa",
          text: r`Se $F:\mathbb R^n\to\mathbb R^n$ tem derivadas parciais contínuas (classe $C^1$) perto de $P$ e $\det DF(P)\ne 0$, então $F$ é **inversível perto de $P$**: existe uma inversa $F^{-1}$ definida numa vizinhança de $Q=F(P)$, também de classe $C^1$, com $$D(F^{-1})(Q)=\big[DF(P)\big]^{-1}.$$`,
        },
        {
          type: "text",
          text: r`Repare no endereço de cada ponto: você calcula $DF$ no ponto de partida $P$, inverte essa matriz, e o resultado é a jacobiana de $F^{-1}$ no ponto de chegada $Q=F(P)$ — **sem** precisar descobrir a fórmula de $F^{-1}$.`,
        },
        {
          type: "formula",
          title: "Atalho para inverter uma matriz 2 × 2",
          text: r`$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$ Troque os elementos da diagonal principal ($a\leftrightarrow d$), troque o sinal da diagonal secundária ($-b,-c$) e divida tudo pelo determinante $ad-bc$.`,
        },
        {
          type: "recipe",
          title: "Roteiro de resolução",
          steps: [
            r`**Amarre o par $(P,Q)$:** confira que $Q=F(P)$. Se o enunciado deu apenas $Q$, encontre o $P$ correspondente.`,
            r`**Monte $DF(P)$ e calcule $\det DF(P)$:** se $\det DF(P)\ne 0$ (e $F$ for $C^1$), já está provado que existe inversa local.`,
            r`**Inverta a matriz $DF(P)$:** o resultado já é $D(F^{-1})(Q)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando a jacobiana da inversa sem conhecer a inversa",
          open: true,
          statement: r`Seja $F(x,y)=(x^2-y,\ x+y^2)$. Mostre que $F$ é localmente inversível perto de $P=(1,1)$ e calcule $D(F^{-1})(0,2)$.`,
          understand: r`Note que $F(1,1)=(1^2-1,\ 1+1^2)=(0,2)=Q$. Tentar isolar $x$ e $y$ daria uma equação de grau $4$, mas o teorema entrega $D(F^{-1})(0,2)$ só invertendo $DF(1,1)$.`,
          steps: [
            r`**Verifique $C^1$ e monte $DF(x,y)$:** as componentes são polinômios, logo têm parciais contínuas em todo $\mathbb R^2$. Derivando linha a linha: $$DF(x,y)=\begin{pmatrix}2x&-1\\1&2y\end{pmatrix}.$$`,
            r`**Avalie em $P=(1,1)$:** $$DF(1,1)=\begin{pmatrix}2&-1\\1&2\end{pmatrix}.$$`,
            r`**Calcule o determinante:** $\det DF(1,1)=2\cdot 2-(-1)\cdot 1=5\ne 0$. Pelo Teorema da Função Inversa, $F$ é inversível perto de $(1,1)$ com inversa $C^1$ perto de $(0,2)$.`,
            r`**Inverta $DF(1,1)$ pela fórmula $2\times 2$:** $$D(F^{-1})(0,2)=\big[DF(1,1)\big]^{-1}=\frac{1}{5}\begin{pmatrix}2&1\\-1&2\end{pmatrix}=\begin{pmatrix}2/5&1/5\\-1/5&2/5\end{pmatrix}.$$`,
          ],
          answer: r`$F$ é inversível perto de $(1,1)$ e $D(F^{-1})(0,2)=\begin{pmatrix}2/5&1/5\\-1/5&2/5\end{pmatrix}$`,
          pitfalls: [
            r`Substituir $(0,2)$ dentro de $DF$: $DF$ é sempre avaliada no ponto $P=(1,1)$ do domínio de $F$, nunca no ponto $Q=(0,2)$ da imagem.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Sabendo que $F(2,1)=(3,4)$ e $DF(2,1)=\begin{pmatrix}3&1\\2&1\end{pmatrix}$, quanto vale $D(F^{-1})(3,4)$?`,
          options: [
            {
              label: r`$\begin{pmatrix}1&-1\\-2&3\end{pmatrix}$`,
              correct: true,
              feedback: r`Exato! Como $\det DF(2,1)=3\cdot 1-1\cdot 2=1$, inverter a matriz $2\times 2$ troca $3$ com $1$ na diagonal principal e muda o sinal de $1$ e $2$.`,
            },
            {
              label: r`$\begin{pmatrix}1/3&1\\1/2&1\end{pmatrix}$`,
              feedback: r`Cuidado! A inversa de uma matriz não é o inverso de cada entrada; use $\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`,
            },
            {
              label: r`Não é possível calcular sem achar a fórmula de $F^{-1}$`,
              feedback: r`É justamente isso que o teorema evita: $D(F^{-1})(3,4)=[DF(2,1)]^{-1}$ sem precisar isolar $F^{-1}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "local",
      title: "Local não significa global (e o caso det = 0)",
      blocks: [
        {
          type: "text",
          text: r`O teorema é estritamente **local**: $\det DF(P)\ne 0$ garante que $F$ é inversível numa **vizinhança pequena** de $P$, mas não impede que pontos distantes caiam no mesmo lugar. Além disso, a condição $\det DF(P)\ne 0$ é **suficiente**, não necessária.`,
        },
        {
          type: "compare",
          title: "O que o teorema garante vs. Armadilhas comuns",
          left: {
            label: "Verdadeiro pelo teorema",
            tone: "good",
            items: [
              r`Se $F$ é $C^1$ e $\det DF(P)\ne 0$, existe uma bola aberta ao redor de $P$ onde $F$ é bijetora sobre uma vizinhança de $F(P)$.`,
              r`Nessa vizinhança, $F^{-1}$ também é $C^1$ e sua jacobiana é $[DF(P)]^{-1}$.`,
            ],
          },
          right: {
            label: "Conclusões FALSAS",
            tone: "bad",
            items: [
              r`"$\det DF\ne 0$ em todo $\mathbb R^2\implies F$ é injetora no plano todo" (**Falso** — pode repetir valores longe!).`,
              r`"$\det DF(P)=0\implies F$ não é inversível" (**Falso** — $f(x)=x^3$ tem $f'(0)=0$ e é inversível!).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Inversível em todo ponto, mas não no plano todo",
          open: true,
          statement: r`Analise se $F(x,y)=(e^x\cos y,\ e^x\sen y)$ é localmente inversível e se é globalmente inversível.`,
          understand: r`Testamos $\det DF(x,y)$ num ponto genérico para ver a inversibilidade local, e depois procuramos dois pontos distintos com a mesma imagem para testar a injetividade global.`,
          steps: [
            r`**Calcule $DF$ e o jacobiano:** $$DF(x,y)=\begin{pmatrix}e^x\cos y&-e^x\sen y\\e^x\sen y&e^x\cos y\end{pmatrix}\implies \det DF=e^{2x}\cos^2 y+e^{2x}\sen^2 y=e^{2x}.$$`,
            r`**Conclua sobre a parte local:** como $e^{2x}>0$ para todo $(x,y)\in\mathbb R^2$, o determinante nunca zera. Logo $F$ é **localmente inversível** perto de qualquer ponto!`,
            r`**Teste a parte global:** como $\cos$ e $\sen$ têm período $2\pi$, vale $F(x,y+2\pi)=F(x,y)$. Por exemplo, $F(0,0)=(1,0)$ e $F(0,2\pi)=(1,0)$: dois pontos diferentes caem no mesmo lugar.`,
          ],
          answer: r`Inversível perto de cada ponto (localmente), mas não globalmente`,
          takeaway: r`Numa região pequena em volta de $(0,0)$, $F$ não se dobra sobre si mesma; só quando você anda $2\pi$ na vertical é que ela dá uma volta completa e repete pontos.`,
        },
        {
          type: "warning",
          text: r`Quando $\det DF(P)=0$, o teorema simplesmente **não se pronuncia**: $F(x,y)=(x^3,y)$ tem $\det DF=0$ na origem e mesmo assim é inversível no plano todo, com $F^{-1}(u,v)=(\sqrt[3]u,v)$ — só que essa inversa não é derivável em $u=0$ (pois $\frac{d}{du}\sqrt[3]u$ explode ali).`,
        },
        {
          type: "checkpoint",
          question: r`Uma função $F:\mathbb R^2\to\mathbb R^2$ de classe $C^1$ satisfaz $\det DF(x,y)=1+x^2+y^2$ em todo o plano. O que é garantido?`,
          options: [
            {
              label: r`Que $F$ é injetora em todo $\mathbb R^2$`,
              feedback: r`Não dá para garantir isso só pelo jacobiano: mesmo com $\det DF\ge 1>0$ em todo ponto, $F$ pode repetir valores para pontos distantes.`,
            },
            {
              label: r`Que $F$ é localmente inversível perto de qualquer ponto de $\mathbb R^2$`,
              correct: true,
              feedback: r`Certo! Como $1+x^2+y^2\ge 1\ne 0$ em todo ponto, a hipótese do teorema vale em toda parte — garantindo inversa local ao redor de cada ponto.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Inverta a matriz $\begin{pmatrix}2&1\\1&1\end{pmatrix}$.`,
        hint: r`O determinante é $1$.`,
        steps: [r`$\frac11\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$.`],
        answer: r`$\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`,
      },
      {
        statement: r`$F(x,y)=(x+y,\ x-y)$ é localmente inversível em todo ponto?`,
        hint: r`Calcule o jacobiano.`,
        steps: [r`$\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2\ne0$.`],
        answer: r`Sim (e é até globalmente inversível)`,
      },
      {
        statement: r`O teorema se aplica a $f(x)=x^3$ em $x=0$?`,
        hint: r`Calcule $f'(0)$.`,
        steps: [r`$f'(0)=0$: a hipótese falha, então o teorema não diz nada ali.`],
        answer: r`Não (mesmo $f$ sendo inversível)`,
      },
    ],
    [
      {
        statement: r`Onde $F(x,y)=(x^2-y^2,\ 2xy)$ deixa de cumprir a hipótese do teorema?`,
        hint: r`O jacobiano é $4(x^2+y^2)$.`,
        steps: [r`Só zera em $(0,0)$.`],
        answer: r`Apenas na origem`,
      },
      {
        statement: r`$F(x,y)=(x+y^2,\ y)$. Ache $D(F^{-1})$ no ponto $F(1,1)=(2,1)$.`,
        hint: r`$DF(1,1)=\begin{pmatrix}1&2\\0&1\end{pmatrix}$.`,
        steps: [r`$\det=1$; inversa $\begin{pmatrix}1&-2\\0&1\end{pmatrix}$.`],
        answer: r`$\begin{pmatrix}1&-2\\0&1\end{pmatrix}$`,
      },
      {
        statement: r`Mostre que $F(x,y)=(x-y^2,\ y)$ é inversível no plano todo e ache a inversa.`,
        hint: r`Resolva $u=x-y^2$, $v=y$.`,
        steps: [r`$y=v$ e $x=u+v^2$.`],
        answer: r`$F^{-1}(u,v)=(u+v^2,\ v)$`,
      },
    ],
    [
      {
        statement: r`$F(x,y)=(x+y,\ xy)$. Mostre que $F$ é inversível perto de $(1,2)$ e ache $D(F^{-1})(3,2)$.`,
        hint: r`$DF=\begin{pmatrix}1&1\\y&x\end{pmatrix}$.`,
        steps: [
          r`$DF(1,2)=\begin{pmatrix}1&1\\2&1\end{pmatrix}$, $\det=-1\ne0$.`,
          r`Inversa: $\frac1{-1}\begin{pmatrix}1&-1\\-2&1\end{pmatrix}=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}$.`,
        ],
        answer: r`$D(F^{-1})(3,2)=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}$`,
      },
      {
        statement: r`Com as polares $T(r,\theta)=(r\cos\theta,r\sin\theta)$, use o teorema em $(r,\theta)=\left(2,\frac\pi2\right)$ para achar $\frac{\partial r}{\partial y}$ e $\frac{\partial\theta}{\partial x}$ no ponto $(x,y)=(0,2)$.`,
        hint: r`$DT=\begin{pmatrix}0&-2\\1&0\end{pmatrix}$ nesse ponto.`,
        steps: [
          r`$\det=2$. Inversa: $\frac12\begin{pmatrix}0&2\\-1&0\end{pmatrix}=\begin{pmatrix}0&1\\-\frac12&0\end{pmatrix}$.`,
          r`Linha 1 é $\left(\frac{\partial r}{\partial x},\frac{\partial r}{\partial y}\right)=(0,1)$; linha 2 é $\left(\frac{\partial\theta}{\partial x},\frac{\partial\theta}{\partial y}\right)=\left(-\frac12,0\right)$.`,
        ],
        answer: r`$\dfrac{\partial r}{\partial y}=1$ e $\dfrac{\partial\theta}{\partial x}=-\dfrac12$`,
        takeaway: r`Confere com $r=\sqrt{x^2+y^2}$ ($\frac yr=1$) e $\frac{\partial\theta}{\partial x}=-\frac y{r^2}=-\frac12$.`,
      },
      {
        statement: r`Mostre que $F(x,y)=(e^x\cos y,\ e^x\sin y)$ não é injetora, embora o jacobiano nunca se anule.`,
        hint: r`Compare $F(0,0)$ e $F(0,2\pi)$.`,
        steps: [r`$F(0,0)=F(0,2\pi)=(1,0)$, e $\det DF=e^{2x}>0$.`],
        answer: r`Inversível só localmente`,
      },
    ],
    [
      {
        statement: r`Sabe-se que $F(1,0)=(2,3)$ e $DF(1,0)=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Estime $F^{-1}(2{,}1;\ 3{,}2)$.`,
        hint: r`$F^{-1}(Q+k)\approx F^{-1}(Q)+[DF(P)]^{-1}k$.`,
        steps: [
          r`$\det=-2$; inversa $\frac1{-2}\begin{pmatrix}4&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$.`,
          r`$k=(0{,}1;\ 0{,}2)$: produto $(-0{,}2+0{,}2;\ 0{,}15-0{,}1)=(0;\ 0{,}05)$.`,
          r`$F^{-1}(2{,}1;\ 3{,}2)\approx(1,0)+(0;\ 0{,}05)$.`,
        ],
        answer: r`$\approx(1;\ 0{,}05)$`,
      },
      {
        statement: r`$F(x,y)=(x^3,\ y)$ tem jacobiano $0$ na origem. Ela é inversível? A inversa é derivável em $(0,0)$?`,
        hint: r`Ache a inversa e derive.`,
        steps: [
          r`$F^{-1}(u,v)=(\sqrt[3]u,\ v)$: inversível no plano todo.`,
          r`$\frac{d}{du}\sqrt[3]u=\frac1{3u^{2/3}}$ explode em $u=0$: a inversa não é derivável ali.`,
        ],
        answer: r`Inversível, mas com inversa não derivável na origem`,
      },
      {
        statement: r`Mostre que, se $F$ tem inversa derivável perto de $Q=F(P)$, então $\det DF(P)\ne0$.`,
        hint: r`Derive $F^{-1}(F(x))=x$.`,
        steps: [
          r`Pela regra da cadeia, $D(F^{-1})(Q)\cdot DF(P)=I$.`,
          r`Tomando determinantes, $\det D(F^{-1})(Q)\cdot\det DF(P)=1$, então $\det DF(P)\ne0$.`,
        ],
        answer: r`$\det DF(P)\ne0$`,
      },
    ],
  ],
  moreTopics: ["Teorema da função inversa", "Matriz jacobiana"],
};

export const teoremaDaFuncaoImplicita: Lesson = {
  slug: "teorema-da-funcao-implicita",
  title: "Teorema da Função Implícita",
  summary:
    "Quando uma equação F(x, y) = 0 define y como função de x, e como derivar sem isolar.",
  goals: [
    "verificar a hipótese do teorema da função implícita",
    "derivar implicitamente com as fórmulas do teorema",
    "aplicar a duas e a três variáveis",
  ],
  sections: [
    {
      id: "ideia-implicita",
      title: "Quando uma equação define uma função?",
      blocks: [
        {
          type: "text",
          text: r`Uma equação como $x^2+y^2=1$ desenha uma circunferência no plano, que **não** é o gráfico de uma função $y=g(x)$ (para $x=0$, há dois valores: $y=1$ e $y=-1$). Mas se você escolher um ponto específico — por exemplo $(0,1)$ — e olhar só num pedacinho em volta dele, o arco de cima passa no teste da reta vertical e define perfeitamente $y=g(x)=\sqrt{1-x^2}$.`,
        },
        {
          type: "intuition",
          title: "Por que a condição é F_y ≠ 0?",
          text: r`A curva $F(x,y)=0$ é uma curva de nível de $F$, então o gradiente $\nabla F=(F_x,F_y)$ é perpendicular à curva. Se **$F_y=0$**, o gradiente fica horizontal — o que significa que a reta tangente à curva é **vertical**! E onde a tangente é vertical (como em $(1,0)$ na circunferência), a curva "dobra para trás" e impede que $y$ seja função de $x$ ali.`,
        },
      ],
    },
    {
      id: "teorema",
      title: "O teorema em 2 e 3 variáveis",
      blocks: [
        {
          type: "formula",
          title: "Duas variáveis: F(x, y) = 0 definindo y = g(x)",
          text: r`Se $F(a,b)=0$, $F$ tem parciais contínuas ($C^1$) perto de $(a,b)$ e $F_y(a,b)\ne 0$, então perto de $(a,b)$ a equação $F(x,y)=0$ define uma única função derivável $y=g(x)$ (com $g(a)=b$), e sua derivada é $$g'(x)=\frac{dy}{dx}=-\frac{F_x}{F_y}.$$`,
        },
        {
          type: "formula",
          title: "Três variáveis: F(x, y, z) = 0 definindo z = g(x, y)",
          text: r`Se $F(a,b,c)=0$, $F$ é $C^1$ perto de $(a,b,c)$ e $F_z(a,b,c)\ne 0$, então $F(x,y,z)=0$ define $z=g(x,y)$ perto de $(a,b)$ (com $g(a,b)=c$), e valem $$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}\qquad\text{e}\qquad\frac{\partial z}{\partial y}=-\frac{F_y}{F_z}.$$`,
        },
        {
          type: "text",
          text: r`Repare no padrão: a variável que você quer **isolar** ($y$ no primeiro caso, $z$ no segundo) é sempre a que tem a parcial testada ($\ne 0$) e a que vai para o **denominador**. A fórmula vem direto da regra da cadeia: derivando $F(x,g(x))=0$ em $x$, temos $F_x+F_y g'(x)=0\implies g'(x)=-F_x/F_y$.`,
        },
        {
          type: "recipe",
          title: "Como resolver questões de função implícita",
          steps: [
            r`**Passe tudo para um lado só:** se a equação veio como $x^3+y^3=6xy$, defina $F(x,y)=x^3+y^3-6xy=0$.`,
            r`**Faça as duas checagens no ponto:** confira se $F(\text{ponto})=0$ e se a parcial da variável dependente ($F_y$ ou $F_z$) é $\ne 0$ no ponto.`,
            r`**Aplique a fórmula com o sinal de menos:** $-\dfrac{F_{\text{independente}}}{F_{\text{dependente}}}$, calculada no ponto dado.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Conferindo os dois pontos da circunferência",
          open: true,
          statement: r`A circunferência $x^2+y^2=1$ define $y=g(x)$ perto de $(0,1)$? E perto de $(1,0)$? Onde definir, ache $g'$.`,
          understand: r`Primeiro reescrevemos na forma $F(x,y)=0$. Depois verificamos $F_y$ em cada ponto para saber se a tangente é não vertical.`,
          steps: [
            r`**Escreva $F(x,y)=0$ e calcule as parciais:** $F(x,y)=x^2+y^2-1$, logo $F_x=2x$ e $F_y=2y$.`,
            r`**Analise $(0,1)$:** $F(0,1)=0^2+1^2-1=0$ e $F_y(0,1)=2\cdot 1=2\ne 0$. Pelo teorema, define $y=g(x)$ perto de $(0,1)$ (é o ramo superior $y=\sqrt{1-x^2}$), com $$g'(x)=-\frac{F_x}{F_y}=-\frac{2x}{2y}=-\frac{x}{y}\implies g'(0)=0.$$`,
            r`**Analise $(1,0)$:** $F(1,0)=0$, mas $F_y(1,0)=2\cdot 0=0$. A hipótese falha porque a tangente em $(1,0)$ é vertical! De fato, para todo $x<1$ perto de $1$, existem dois valores de $y$ ($\pm\sqrt{1-x^2}$), então não existe função $y=g(x)$ numa vizinhança de $(1,0)$.`,
          ],
          answer: r`Perto de $(0,1)$ sim, com $g'(x)=-\dfrac{x}{y}$ ($g'(0)=0$); perto de $(1,0)$ não`,
          takeaway: r`Se a pergunta fosse sobre isolar $x=h(y)$ em $(1,0)$, aí funcionaria! Porque $F_x(1,0)=2\ne 0$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Três variáveis sem isolar z",
          open: true,
          statement: r`A equação $xyz+x^2+z=3$ define $z=g(x,y)$ perto de $(1,1,1)$? Calcule $\dfrac{\partial z}{\partial x}$ e $\dfrac{\partial z}{\partial y}$ nesse ponto.`,
          understand: r`Juntamos tudo em $F(x,y,z)=0$, conferimos $F(1,1,1)=0$ e $F_z(1,1,1)\ne 0$, e usamos as duas fórmulas do teorema.`,
          steps: [
            r`**Defina $F$ e confira o ponto:** $F(x,y,z)=xyz+x^2+z-3$. Em $(1,1,1)$, $F(1,1,1)=1+1+1-3=0$.`,
            r`**Calcule as três parciais em $(1,1,1)$:**
$F_x=yz+2x \implies F_x(1,1,1)=1+2=3$;
$F_y=xz \implies F_y(1,1,1)=1$;
$F_z=xy+1 \implies F_z(1,1,1)=2\ne 0$.`,
            r`**Aplique as fórmulas:** como $F_z(1,1,1)=2\ne 0$, o teorema garante $z=g(x,y)$ perto do ponto, com $$\frac{\partial z}{\partial x}(1,1)=-\frac{F_x}{F_z}=-\frac{3}{2}\qquad\text{e}\qquad\frac{\partial z}{\partial y}(1,1)=-\frac{F_y}{F_z}=-\frac{1}{2}.$$`,
          ],
          answer: r`Sim; $\dfrac{\partial z}{\partial x}=-\dfrac{3}{2}$ e $\dfrac{\partial z}{\partial y}=-\dfrac{1}{2}$`,
        },
        {
          type: "checkpoint",
          question: r`Na equação $e^y+xy=e$, queremos achar $\dfrac{dy}{dx}$ no ponto $(0,1)$. Com $F(x,y)=e^y+xy-e$, qual é o valor correto de $\dfrac{dy}{dx}$ em $(0,1)$?`,
          options: [
            {
              label: r`$\dfrac{1}{e}$`,
              feedback: r`Quase! Você calculou $F_x(0,1)=1$ e $F_y(0,1)=e$ certinho, mas esqueceu o **sinal de menos** da fórmula $g'=-F_x/F_y$.`,
            },
            {
              label: r`$-\dfrac{1}{e}$`,
              correct: true,
              feedback: r`Perfeito! Temos $F_x=y\implies F_x(0,1)=1$ e $F_y=e^y+x\implies F_y(0,1)=e\ne 0$, logo $y'(0)=-\dfrac{F_x}{F_y}=-\dfrac{1}{e}$.`,
            },
            {
              label: r`$-e$`,
              feedback: r`Cuidado: você inverteu a fração! Quem vai no denominador é sempre $F_y$ (a parcial da variável dependente $y$).`,
            },
          ],
        },
      ],
    },
    {
      id: "sistemas",
      title: "Sistemas implícitos e armadilhas",
      blocks: [
        {
          type: "text",
          text: r`Quando temos **duas equações** e três incógnitas, $F(x,y,z)=0$ e $G(x,y,z)=0$ (a interseção de duas superfícies, formando uma curva), podemos tentar escrever $y$ e $z$ como funções de $x$.`,
        },
        {
          type: "formula",
          title: "Critério para sistemas de duas equações",
          text: r`$$\det\begin{pmatrix}F_y&F_z\\G_y&G_z\end{pmatrix}\ne 0 \quad\text{no ponto }(a,b,c)$$ Se esse determinante das parciais em relação às variáveis dependentes $(y,z)$ for diferente de zero (e $F,G$ forem $C^1$ zerando no ponto), existem $y=y(x)$ e $z=z(x)$ perto de $x=a$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Derivando um sistema implícito em x",
          open: true,
          statement: r`O sistema $x+y+z=0$ e $x^2+y^2+z^2=2$ define $y(x)$ e $z(x)$ perto de $(1,0,-1)$? Ache $y'(1)$ e $z'(1)$.`,
          understand: r`Depois de checar o determinante em $(y,z)$, o jeito mais rápido e limpo de achar $y'$ e $z'$ é derivar as duas equações diretamente em $x$ pela regra da cadeia e resolver o sistema linear resultante.`,
          steps: [
            r`**Confira o ponto:** $1+0+(-1)=0$ e $1^2+0^2+(-1)^2=2$. Está nas duas superfícies.`,
            r`**Teste o determinante em $(y,z)$** com $F=x+y+z$ e $G=x^2+y^2+z^2-2$: $$\det\begin{pmatrix}F_y&F_z\\G_y&G_z\end{pmatrix}=\det\begin{pmatrix}1&1\\2y&2z\end{pmatrix}=2z-2y.$$ Em $(1,0,-1)$, vale $2(-1)-2(0)=-2\ne 0$: logo define $y(x)$ e $z(x)$!`,
            r`**Derive as duas equações em $x$** (tratando $y=y(x)$ e $z=z(x)$): $$1+y'+z'=0\qquad\text{e}\qquad 2x+2yy'+2zz'=0.$$`,
            r`**Substitua $(x,y,z)=(1,0,-1)$:** da segunda equação vem $2(1)+2(0)y'+2(-1)z'=0 \implies 2-2z'=0 \implies z'=1$. Substituindo na primeira: $1+y'+1=0 \implies y'=-2$.`,
          ],
          answer: r`Sim; $y'(1)=-2$ e $z'(1)=1$`,
        },
        {
          type: "warning",
          text: r`O **sinal de menos** em $g'=-F_x/F_y$ é o campeão de erros de prova. Faça sempre um teste mental de 2 segundos com a reta $x+y=0$ ($y=-x$): aqui $F_x=1, F_y=1$, e a fórmula dá $y'=-1/1=-1$, confirmando o sinal de menos! E cuidado também ao calcular $y''$: derive $y'=-F_x/F_y$ lembrando que $y$ depende de $x$.`,
        },
        {
          type: "checkpoint",
          question: r`Para a superfície $F(x,y,z)=0$, queremos testar se é possível isolar $x=h(y,z)$ perto de um ponto $(a,b,c)$. Qual derivada parcial precisa ser diferente de zero?`,
          options: [
            {
              label: r`$F_x(a,b,c)\ne 0$`,
              correct: true,
              feedback: r`Isso mesmo! Testamos sempre a derivada parcial da variável que queremos isolar ($x$), que também será o denominador de $\partial x/\partial y$ e $\partial x/\partial z$.`,
            },
            {
              label: r`$F_z(a,b,c)\ne 0$`,
              feedback: r`$F_z\ne 0$ é a condição para isolar $z=g(x,y)$. Como aqui queremos isolar $x$ em função de $(y,z)$, precisamos de $F_x\ne 0$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\dfrac{dy}{dx}$ em $x^2+y^2=25$ no ponto $(3,4)$.`,
        hint: r`$-\frac{F_x}{F_y}=-\frac xy$.`,
        steps: [r`$-\dfrac34$.`],
        answer: r`$-\dfrac34$`,
      },
      {
        statement: r`Calcule $\dfrac{dy}{dx}$ em $xy=6$ no ponto $(2,3)$.`,
        hint: r`$F_x=y$ e $F_y=x$.`,
        steps: [r`$-\dfrac32$.`],
        answer: r`$-\dfrac32$`,
      },
      {
        statement: r`$x^2+y^2+z^2=9$ define $z=g(x,y)$ perto de $(1,2,2)$? Calcule $\frac{\partial z}{\partial x}$ e $\frac{\partial z}{\partial y}$.`,
        hint: r`$F_z=2z=4\ne0$.`,
        steps: [r`$\dfrac{\partial z}{\partial x}=-\dfrac xz=-\dfrac12$ e $\dfrac{\partial z}{\partial y}=-\dfrac yz=-1$.`],
        answer: r`Sim; $-\frac12$ e $-1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\dfrac{dy}{dx}$ no fólio $x^3+y^3=6xy$ no ponto $(3,3)$.`,
        hint: r`$F=x^3+y^3-6xy$.`,
        steps: [r`$F_x=3x^2-6y=9$ e $F_y=3y^2-6x=9$: $-\frac99$.`],
        answer: r`$-1$`,
      },
      {
        statement: r`Calcule $\dfrac{dy}{dx}$ em $e^y+xy=e$ no ponto $(0,1)$.`,
        hint: r`$F_x=y$ e $F_y=e^y+x$.`,
        steps: [r`$F_x=1$ e $F_y=e$: $-\dfrac1e$.`],
        answer: r`$-\dfrac1e$`,
      },
      {
        statement: r`$xyz+x^2+z=3$ define $z=g(x,y)$ perto de $(1,1,1)$? Ache as parciais.`,
        hint: r`$F_x=yz+2x$, $F_y=xz$, $F_z=xy+1$.`,
        steps: [r`No ponto: $F_x=3$, $F_y=1$, $F_z=2\ne0$.`],
        answer: r`Sim; $\dfrac{\partial z}{\partial x}=-\dfrac32$ e $\dfrac{\partial z}{\partial y}=-\dfrac12$`,
      },
    ],
    [
      {
        statement: r`Ache a reta tangente ao fólio $x^3+y^3=6xy$ em $(3,3)$.`,
        hint: r`A inclinação é $-1$.`,
        steps: [r`$y-3=-(x-3)$.`],
        answer: r`$y=6-x$`,
      },
      {
        statement: r`$\sen(xy)=y$ define $y=g(x)$ perto de $(0,0)$? Quanto vale $g'(0)$?`,
        hint: r`$F=\sen(xy)-y$.`,
        steps: [
          r`$F_y=x\cos(xy)-1=-1\ne0$: sim.`,
          r`$F_x=y\cos(xy)=0$ no ponto: $g'(0)=0$.`,
        ],
        answer: r`Sim; $g'(0)=0$`,
      },
      {
        statement: r`Mostre que $x^2+y^2=1$ não define $x$ como função de $y$ perto de $(0,1)$, mas define $y$ como função de $x$.`,
        hint: r`Compare $F_x$ e $F_y$ no ponto.`,
        steps: [
          r`$F_x=2x=0$: o teorema não garante $x=h(y)$ (e de fato há dois valores de $x$ para cada $y<1$).`,
          r`$F_y=2\ne0$: $y=\sqrt{1-x^2}$.`,
        ],
        answer: r`$F_x=0$ e $F_y\ne0$ no ponto`,
      },
    ],
    [
      {
        statement: r`Em $x^2+y^2=25$, calcule $\dfrac{d^2y}{dx^2}$ em $(3,4)$.`,
        hint: r`Derive $y'=-\frac xy$ em $x$, lembrando que $y$ depende de $x$.`,
        steps: [
          r`$y''=-\dfrac{y-xy'}{y^2}=-\dfrac{y+\frac{x^2}y}{y^2}=-\dfrac{x^2+y^2}{y^3}$.`,
          r`Em $(3,4)$: $-\dfrac{25}{64}$.`,
        ],
        answer: r`$-\dfrac{25}{64}$`,
      },
      {
        statement: r`O sistema $x+y+z=0$, $x^2+y^2+z^2=2$ define $y$ e $z$ como funções de $x$ perto de $(1,0,-1)$? Ache $y'$ e $z'$.`,
        hint: r`Derive as duas equações em $x$.`,
        steps: [
          r`$\det\begin{pmatrix}1&1\\2y&2z\end{pmatrix}=2z-2y=-2\ne0$: sim.`,
          r`$1+y'+z'=0$ e $2x+2yy'+2zz'=0$. No ponto: $1+y'+z'=0$ e $2-2z'=0$.`,
          r`$z'=1$ e $y'=-2$.`,
        ],
        answer: r`$y'=-2$ e $z'=1$`,
      },
      {
        statement: r`Se $F(P,V,T)=0$ define cada variável em função das outras duas, mostre que $\dfrac{\partial P}{\partial V}\cdot\dfrac{\partial V}{\partial T}\cdot\dfrac{\partial T}{\partial P}=-1$.`,
        hint: r`Cada derivada é $-$(parcial de cima)/(parcial de baixo).`,
        steps: [
          r`$\dfrac{\partial P}{\partial V}=-\dfrac{F_V}{F_P}$, $\dfrac{\partial V}{\partial T}=-\dfrac{F_T}{F_V}$, $\dfrac{\partial T}{\partial P}=-\dfrac{F_P}{F_T}$.`,
          r`O produto é $(-1)^3\cdot\dfrac{F_VF_TF_P}{F_PF_VF_T}=-1$.`,
        ],
        answer: r`O produto vale $-1$ (e não $1$, como a "regra da cadeia ingênua" sugeriria)`,
      },
    ],
  ],
  moreTopics: ["Teorema da função implícita", "Derivação implícita"],
};

export const aplicacaoDeIntegraisDeSuperficie: Lesson = {
  slug: "aplicacao-de-integrais-de-superficie",
  title: "Aplicação de Integrais de Superfície",
  summary:
    "Área de superfícies, massa e centro de massa de cascas finas e fluxo de um campo através de uma superfície.",
  goals: [
    "calcular áreas de superfícies",
    "calcular massa e centro de massa de cascas",
    "calcular fluxos e conferir com o Teorema de Gauss",
  ],
  sections: [
    {
      id: "ideia-superficie",
      title: "Por que precisamos do elemento dS?",
      blocks: [
        {
          type: "text",
          text: r`Na integral dupla comum $\iint_D f(x,y)\,dA$, somamos pedacinhos planos $dA=dx\,dy$ no chão. Mas e quando queremos medir a área de uma cúpula curva, a massa de uma casca fina metálica ou quanto fluido atravessa uma superfície inclinada no espaço? Aí precisamos trocar o pedacinho plano $dA$ pelo pedacinho de área **da própria superfície**: o elemento de área $dS$.`,
        },
        {
          type: "intuition",
          title: "Pense numa folha de papel dobrada no espaço",
          text: r`Desenhe uma grade de quadradinhos $du\times dv$ numa folha plana e depois dobre a folha segundo uma parametrização $r(u,v)$. Cada quadradinho vira um paralelogramozinho curvo no espaço, com lados dados pelos vetores tangentes $r_u\,du$ e $r_v\,dv$. A área desse paralelogramo é o módulo do produto vetorial: $|r_u\times r_v|\,du\,dv$!`,
        },
      ],
    },
    {
      id: "escalar",
      title: "Área, massa e centro de massa de cascas",
      blocks: [
        {
          type: "text",
          text: r`Quando integramos uma grandeza escalar (como $1$ para área, ou a densidade $\rho$ para massa), não importa qual lado da superfície é "dentro" ou "fora" — só importa a área real de cada pedacinho $dS$.`,
        },
        {
          type: "formula",
          title: "Elemento de área dS e fórmulas escalares",
          text: r`$$dS=|r_u\times r_v|\,du\,dv\qquad\text{ou, para gráfico }z=f(x,y):\quad dS=\sqrt{1+f_x^2+f_y^2}\,dA$$ $$A=\iint_S dS\qquad M=\iint_S\rho\,dS\qquad \bar z=\frac{1}{M}\iint_S z\,\rho\,dS$$ Aqui $r(u,v)$ parametriza a superfície $S$ sobre o domínio $D$, $r_u=\frac{\partial r}{\partial u}$, $r_v=\frac{\partial r}{\partial v}$, $\rho(x,y,z)$ é a densidade superficial de massa e $M$ é a massa total. (Para $\bar x$ e $\bar y$, troque $z$ por $x$ ou $y$.)`,
        },
        {
          type: "recipe",
          title: "Qual fórmula de dS escolher?",
          steps: [
            r`**A superfície é um gráfico $z=f(x,y)$** (plano inclinado, paraboloide, cone, semiesfera superior)? Use direto $dS=\sqrt{1+f_x^2+f_y^2}\,dA$ sobre a sombra $D$ no plano $xy$.`,
            r`**A superfície não é gráfico de $z$** (cilindro vertical, esfera completa)? Parametrize como $r(u,v)$ (coordenadas cilíndricas ou esféricas) e calcule $|r_u\times r_v|$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Área do paraboloide",
          open: true,
          statement: r`Ache a área do paraboloide $z=x^2+y^2$ abaixo do plano $z=1$.`,
          understand: r`A superfície é o gráfico $z=f(x,y)=x^2+y^2$. A condição $z\le 1$ vira $x^2+y^2\le 1$, então a sombra $D$ no plano $xy$ é o disco unitário — ideal para coordenadas polares.`,
          steps: [
            r`**Calcule as parciais de $f(x,y)=x^2+y^2$:** $f_x=2x$ e $f_y=2y$.`,
            r`**Monte $dS$:** $$dS=\sqrt{1+f_x^2+f_y^2}\,dA=\sqrt{1+4x^2+4y^2}\,dA.$$`,
            r`**Passe para coordenadas polares** ($x^2+y^2=r^2$, $dA=r\,dr\,d\theta$, $0\le r\le 1$, $0\le\theta\le 2\pi$): $$A=\int_0^{2\pi}\!\int_0^1 \sqrt{1+4r^2}\,r\,dr\,d\theta.$$`,
            r`**Integre em $\theta$ e faça $u=1+4r^2$** ($du=8r\,dr \implies r\,dr=\frac{du}{8}$; de $r=0\to u=1$ até $r=1\to u=5$): $$A=2\pi\int_1^5 u^{1/2}\,\frac{du}{8}=\frac{\pi}{4}\left[\frac{2}{3}u^{3/2}\right]_1^5=\frac{\pi}{6}\left(5\sqrt{5}-1\right).$$`,
          ],
          answer: r`$\dfrac{\pi}{6}\left(5\sqrt{5}-1\right)$`,
          pitfalls: [
            r`Esquecer o fator $r$ de $dA=r\,dr\,d\theta$: além de obrigatório, é ele que viabiliza a substituição $u=1+4r^2$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para calcular a área da parte do plano $z=2x-2y+5$ acima do quadrado $[0,1]^2$, quanto vale o fator $\sqrt{1+f_x^2+f_y^2}$ em $dS$?`,
          options: [
            {
              label: r`$\sqrt{1+2-2}=1$`,
              feedback: r`Cuidado! Na fórmula $dS=\sqrt{1+f_x^2+f_y^2}\,dA$, as parciais entram ao **quadrado** ($2^2$ e $(-2)^2$).`,
            },
            {
              label: r`$\sqrt{1+2^2+(-2)^2}=3$`,
              correct: true,
              feedback: r`Exato! Como $f_x=2$ e $f_y=-2$, temos $\sqrt{1+4+4}=3$, e a área sobre o quadrado de área $1$ dá $3$.`,
            },
            {
              label: r`$\sqrt{1+4+4+25}=\sqrt{34}$`,
              feedback: r`O termo constante $+5$ zera nas derivadas parciais ($f_x=2, f_y=-2$); subir um plano não muda a sua área.`,
            },
          ],
        },
      ],
    },
    {
      id: "fluxo",
      title: "Fluxo de um campo e Teorema de Gauss",
      blocks: [
        {
          type: "text",
          text: r`Agora mudamos de pergunta: dado um campo vetorial $F(x,y,z)$ (como velocidade de um fluido ou campo elétrico) e uma superfície $S$ com uma orientação escolhida (vetor normal unitário $n$), quanto do campo **atravessa** $S$ na direção de $n$? Essa medida é o **fluxo** $\Phi$.`,
        },
        {
          type: "intuition",
          title: "Por que entra o produto escalar F · n?",
          text: r`Se o vento sopra paralelo à vidraça, nada atravessa o vidro ($F\perp n\implies F\cdot n=0$). Quanto mais alinhado com a normal $n$ o campo estiver, maior o fluxo. O produto escalar $F\cdot n$ extrai exatamente a componente de $F$ que fura a superfície.`,
        },
        {
          type: "formula",
          title: "Fluxo através de S (parametrizada e gráfico)",
          text: r`$$\Phi=\iint_S F\cdot n\,dS=\iint_D F\big(r(u,v)\big)\cdot(r_u\times r_v)\,du\,dv$$ Para um gráfico $z=f(x,y)$ com normal **para cima** e $F=(P,Q,R)$: $$\Phi=\iint_D\big(-Pf_x-Qf_y+R\big)\,dA.$$ Repare que na forma parametrizada o módulo $|r_u\times r_v|$ do $dS$ **cancela** com a normalização de $n=\pm\dfrac{r_u\times r_v}{|r_u\times r_v|}$! Só confira sempre se $r_u\times r_v$ aponta no sentido pedido pelo enunciado (se apontar ao contrário, troque o sinal). No gráfico $z=f(x,y)$, o vetor $(-f_x,-f_y,1)$ já tem coordenada $z=+1>0$, logo aponta para cima.`,
        },
        {
          type: "compare",
          title: "Integral escalar vs. Fluxo (não misture!)",
          left: {
            label: "Integral escalar (área, massa)",
            tone: "neutral",
            items: [
              r`Integrando é uma função escalar ($1$, $\rho$, $z\rho$).`,
              r`Usa o **módulo** $|r_u\times r_v|\,du\,dv$.`,
              r`Não depende de orientação.`,
            ],
          },
          right: {
            label: "Fluxo (integral vetorial)",
            tone: "neutral",
            items: [
              r`Integrando é um campo vetorial $F=(P,Q,R)$.`,
              r`Usa o **vetor** $(r_u\times r_v)\,du\,dv$ (sem módulo!).`,
              r`**Depende da orientação:** inverter $n$ troca o sinal de $\Phi$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Fluxo direto na esfera e conferência por Gauss",
          open: true,
          statement: r`Calcule o fluxo de $F(x,y,z)=(x,y,z)$ para fora da esfera $S$ de raio $a$ centrada na origem.`,
          understand: r`Na esfera, conhecemos a normal unitária para fora de cabeça, sem precisar parametrizar! E como a esfera é uma superfície fechada, podemos conferir o resultado pelo Teorema de Gauss.`,
          steps: [
            r`**Ache a normal unitária para fora:** na esfera $x^2+y^2+z^2=a^2$, o vetor $(x,y,z)$ aponta radialmente para fora e tem comprimento $a$. Logo $n=\dfrac{(x,y,z)}{a}$.`,
            r`**Calcule $F\cdot n$ sobre a esfera:** $$F\cdot n=(x,y,z)\cdot\frac{(x,y,z)}{a}=\frac{x^2+y^2+z^2}{a}=\frac{a^2}{a}=a.$$`,
            r`**Integre sobre $S$:** como $F\cdot n=a$ é constante, ele sai da integral e resta a área da esfera ($4\pi a^2$): $$\Phi=\iint_S a\,dS=a\cdot 4\pi a^2=4\pi a^3.$$`,
            r`**Confira pelo Teorema de Gauss:** como $S$ é fechada (borda da bola sólida $B$ de raio $a$) e orientada para fora, $\Phi=\iiint_B\operatorname{div}F\,dV$. Como $\operatorname{div}F=1+1+1=3$, temos $\Phi=3\cdot\frac{4}{3}\pi a^3=4\pi a^3$. Confere!`,
          ],
          answer: r`$4\pi a^3$`,
          takeaway: r`Se a superfície for **fechada** e $F$ for suave lá dentro, o Teorema de Gauss ($\iiint_B\operatorname{div}F\,dV$) costuma ser bem mais rápido — ou serve como prova real do seu cálculo direto.`,
        },
        {
          type: "warning",
          text: r`O sinal do fluxo depende inteiramente da **orientação** escolhida. Diga sempre se a normal é para fora, para dentro, para cima ou para baixo. Se um gráfico $z=f(x,y)$ pedir normal **para baixo**, use $(f_x,f_y,-1)$, o que troca os sinais para $\iint_D(Pf_x+Qf_y-R)\,dA$.`,
        },
        {
          type: "checkpoint",
          question: r`Para calcular o fluxo de $F=(x,y,z)$ **para cima** através da calota $z=1-x^2-y^2$ ($z\ge 0$), qual integral dupla sobre o disco $D=\{x^2+y^2\le 1\}$ está montada corretamente?`,
          options: [
            {
              label: r`$\displaystyle\iint_D \big(-x(-2x)-y(-2y)+(1-x^2-y^2)\big)\,dA$`,
              correct: true,
              feedback: r`Perfeito! Com $f(x,y)=1-x^2-y^2$, temos $f_x=-2x$, $f_y=-2y$, normal para cima $(-f_x,-f_y,1)=(2x,2y,1)$ e $z$ substituído por $1-x^2-y^2$.`,
            },
            {
              label: r`$\displaystyle\iint_D \big(x(-2x)+y(-2y)+(1-x^2-y^2)\big)\,dA$`,
              feedback: r`Faltaram os sinais de menos em $-Pf_x-Qf_y+R$: a normal para cima de $z=f(x,y)$ é $(-f_x,-f_y,1)$, e não $(f_x,f_y,1)$.`,
            },
            {
              label: r`$\displaystyle\iint_D (x+y+z)\sqrt{1+4x^2+4y^2}\,dA$`,
              feedback: r`Cuidado: no fluxo em gráfico, o termo $\sqrt{1+f_x^2+f_y^2}$ de $dS$ cancela com o módulo da normal, e fazemos o produto escalar $F\cdot(-f_x,-f_y,1)$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual é a massa de uma casca esférica de raio $2$ com densidade constante $3$?`,
        hint: r`Área da esfera: $4\pi R^2$.`,
        steps: [r`$3\cdot16\pi$.`],
        answer: r`$48\pi$`,
      },
      {
        statement: r`Calcule o fluxo de $F=(0,0,1)$ através do quadrado $[0,1]^2$ no plano $z=0$, com normal $(0,0,1)$.`,
        hint: r`$F\cdot n=1$.`,
        steps: [r`$1\cdot$ área $=1$.`],
        answer: r`$1$`,
      },
      {
        statement: r`Ache a área lateral do cilindro $x^2+y^2=1$, $0\le z\le2$.`,
        hint: r`É um retângulo enrolado: $2\pi R\cdot h$.`,
        steps: [r`$2\pi\cdot1\cdot2$.`],
        answer: r`$4\pi$`,
      },
    ],
    [
      {
        statement: r`Ache a área da parte do plano $z=2x+2y$ acima do quadrado $[0,1]^2$.`,
        hint: r`$dS=\sqrt{1+4+4}\,dA$.`,
        steps: [r`$3\cdot1$.`],
        answer: r`$3$`,
      },
      {
        statement: r`Ache a massa da superfície lateral do cilindro $x^2+y^2=1$, $0\le z\le1$, com densidade $\rho=z$.`,
        hint: r`Com $r(\theta,z)=(\cos\theta,\sin\theta,z)$, $dS=d\theta\,dz$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\int_0^1 z\,dz\,d\theta=2\pi\cdot\frac12$.`],
        answer: r`$\pi$`,
      },
      {
        statement: r`Mostre que o fluxo de $F=(y,-x,0)$ através de qualquer esfera centrada na origem é $0$.`,
        hint: r`Calcule $F\cdot n$ com $n=\frac{(x,y,z)}a$.`,
        steps: [r`$F\cdot n=\dfrac{yx-xy}{a}=0$ em todo ponto.`],
        answer: r`$\Phi=0$: o campo gira em volta do eixo $z$ sem atravessar a esfera`,
      },
    ],
    [
      {
        statement: r`Calcule o fluxo de $F=(0,0,z)$ para cima através da semiesfera $z=\sqrt{1-x^2-y^2}$.`,
        hint: r`Gráfico com normal para cima: integrando $R=z$.`,
        steps: [
          r`$\Phi=\displaystyle\iint_D\sqrt{1-x^2-y^2}\,dA=\int_0^{2\pi}\!\int_0^1\sqrt{1-r^2}\,r\,dr\,d\theta$.`,
          r`$=2\pi\cdot\frac13$. Confere com Gauss: $\operatorname{div}F=1$, volume da semiesfera $\frac{2\pi}3$, e a base $z=0$ não tem fluxo.`,
        ],
        answer: r`$\dfrac{2\pi}3$`,
      },
      {
        statement: r`Ache a área do cone $z=\sqrt{x^2+y^2}$ com $0\le z\le2$.`,
        hint: r`$f_x^2+f_y^2=1$, então $dS=\sqrt2\,dA$.`,
        steps: [r`$\sqrt2\cdot$ área do disco de raio $2$ $=\sqrt2\cdot4\pi$.`],
        answer: r`$4\sqrt2\,\pi$`,
      },
      {
        statement: r`Calcule a área da esfera de raio $a$ pela parametrização esférica.`,
        hint: r`$|r_\varphi\times r_\theta|=a^2\sin\varphi$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\int_0^\pi a^2\sin\varphi\,d\varphi\,d\theta=2\pi\cdot2a^2$.`],
        answer: r`$4\pi a^2$`,
      },
    ],
    [
      {
        statement: r`Ache o centro de massa da casca hemisférica $x^2+y^2+z^2=a^2$, $z\ge0$, com densidade constante.`,
        hint: r`Por simetria, $\bar x=\bar y=0$. Use $z=a\cos\varphi$ e $dS=a^2\sin\varphi\,d\varphi\,d\theta$.`,
        steps: [
          r`$\displaystyle\iint z\,dS=\int_0^{2\pi}\!\int_0^{\pi/2}a^3\cos\varphi\sin\varphi\,d\varphi\,d\theta=2\pi a^3\cdot\frac12=\pi a^3$.`,
          r`Área $2\pi a^2$: $\bar z=\dfrac{\pi a^3}{2\pi a^2}=\dfrac a2$.`,
        ],
        answer: r`$\left(0,0,\frac a2\right)$`,
        pitfalls: [r`Confundir com a semiesfera **sólida**, cujo centro é $\frac{3a}8$: a casca tem a massa toda longe da base.`],
      },
      {
        statement: r`Calcule o fluxo de $F=(x,y,z)$ para fora do cubo $[0,1]^3$ de dois jeitos: face a face e pelo Teorema de Gauss.`,
        hint: r`Nas faces $x=0$, $y=0$, $z=0$, $F\cdot n=0$.`,
        steps: [
          r`Face $x=1$, normal $(1,0,0)$: $F\cdot n=1$, fluxo $1$. Mesmo para $y=1$ e $z=1$. As outras três dão $0$.`,
          r`Total $3$. Gauss: $\operatorname{div}F=3$ vezes o volume $1$.`,
        ],
        answer: r`$3$`,
      },
      {
        statement: r`Uma placa ocupa a parte do plano $x+y+z=1$ no primeiro octante, com densidade $\rho=x$. Ache a massa.`,
        hint: r`$z=1-x-y$, $dS=\sqrt3\,dA$, sobre o triângulo $x,y\ge0$, $x+y\le1$.`,
        steps: [
          r`$M=\sqrt3\displaystyle\int_0^1\!\int_0^{1-x}x\,dy\,dx=\sqrt3\int_0^1x(1-x)\,dx$.`,
          r`$=\sqrt3\left(\frac12-\frac13\right)=\dfrac{\sqrt3}6$.`,
        ],
        answer: r`$\dfrac{\sqrt3}6$`,
      },
    ],
  ],
  moreTopics: ["Integral de superfície", "Fluxo", "Teorema de Gauss"],
};
