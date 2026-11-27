import type { Lesson } from "../types";

const r = String.raw;

export const numeros: Lesson = {
  slug: "numeros-decimais-e-fracoes",
  title: "Números decimais e frações",
  summary: "Operar com frações, transformar dízimas em fração e comparar números.",
  goals: [
    "Somar, multiplicar e dividir frações",
    "Achar a fração geratriz de uma dízima",
    "Comparar frações e decimais",
  ],
  sections: [
    {
      id: "fracoes",
      title: "Operações com frações",
      blocks: [
        {
          type: "formula",
          title: "As quatro operações",
          text: r`$$\frac ab+\frac cd=\frac{ad+bc}{bd}\qquad \frac ab\cdot\frac cd=\frac{ac}{bd}\qquad \frac ab\div\frac cd=\frac ab\cdot\frac dc$$ Para somar, o caminho mais curto é usar o MMC dos denominadores.`,
        },
        {
          type: "example",
          statement: r`Calcule $\dfrac23+\dfrac54$.`,
          steps: [r`MMC de $3$ e $4$ é $12$: $\dfrac{8}{12}+\dfrac{15}{12}$.`],
          answer: r`$\dfrac{23}{12}$`,
        },
        {
          type: "warning",
          text: r`Dividir por uma fração é multiplicar pela inversa. E nunca some numeradores e denominadores separadamente: $\frac12+\frac13$ não é $\frac25$.`,
        },
      ],
    },
    {
      id: "dizimas",
      title: "Decimais e dízimas periódicas",
      blocks: [
        {
          type: "text",
          text: r`Todo decimal finito ou periódico é uma fração. Para achar a **geratriz**, chame a dízima de $x$, multiplique por potências de $10$ até alinhar o período e subtraia.`,
        },
        {
          type: "example",
          statement: r`Escreva $0{,}363636\ldots$ como fração.`,
          steps: [
            r`$x=0{,}3636\ldots$ e $100x=36{,}3636\ldots$`,
            r`Subtraindo: $99x=36$, logo $x=\frac{36}{99}$.`,
          ],
          answer: r`$\dfrac{4}{11}$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\dfrac34-\dfrac25$.`,
        hint: r`MMC $20$.`,
        steps: [r`$\dfrac{15}{20}-\dfrac{8}{20}$.`],
        answer: r`$\dfrac{7}{20}$`,
      },
      {
        statement: r`Calcule $\dfrac23\cdot\dfrac98\div\dfrac34$.`,
        hint: r`Faça a multiplicação e depois multiplique pela inversa de $\frac34$.`,
        steps: [r`$\dfrac23\cdot\dfrac98=\dfrac34$, e $\dfrac34\cdot\dfrac43=1$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Escreva $0{,}1666\ldots$ como fração.`,
        hint: r`O $6$ se repete a partir da 2ª casa: use $10x$ e $100x$.`,
        steps: [
          r`$10x=1{,}666\ldots$ e $100x=16{,}666\ldots$`,
          r`$90x=15$, logo $x=\frac{15}{90}$.`,
        ],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Coloque em ordem crescente: $\dfrac35$, $0{,}58$ e $\dfrac7{12}$.`,
        hint: r`Passe tudo para decimal.`,
        steps: [r`$\frac35=0{,}6$ e $\frac7{12}=0{,}58333\ldots$`],
        answer: r`$0{,}58<\dfrac7{12}<\dfrac35$`,
      },
    ],
    [
      {
        statement: r`Simplifique $\dfrac{\frac12+\frac13}{1-\frac16}$.`,
        hint: r`Resolva em cima e embaixo antes de dividir.`,
        steps: [r`Em cima: $\frac56$. Embaixo: $\frac56$.`],
        answer: r`$1$`,
      },
      {
        statement: r`Escreva $2{,}0333\ldots$ como fração.`,
        hint: r`Separe a parte inteira: $2+0{,}0333\ldots$`,
        steps: [
          r`$x=0{,}0333\ldots$: $100x-10x=3{,}333\ldots-0{,}333\ldots=3$, então $x=\frac3{90}=\frac1{30}$.`,
          r`$2+\frac1{30}$.`,
        ],
        answer: r`$\dfrac{61}{30}$`,
      },
    ],
    [
      {
        statement: r`Mostre que $0{,}999\ldots=1$.`,
        hint: r`Ache a geratriz.`,
        steps: [
          r`$x=0{,}999\ldots$ e $10x=9{,}999\ldots$`,
          r`$9x=9$, logo $x=1$. São duas formas de escrever o mesmo número.`,
        ],
        answer: r`$0{,}999\ldots=1$`,
      },
    ],
  ],
  moreTopics: [],
};

export const porcentagem: Lesson = {
  slug: "porcentagem-e-juros",
  title: "Porcentagem e juros",
  summary: "Fator multiplicativo, aumentos e descontos sucessivos, juros simples e compostos.",
  goals: [
    "Usar porcentagem como fator multiplicativo",
    "Combinar aumentos e descontos",
    "Calcular juros simples e compostos",
  ],
  sections: [
    {
      id: "fator",
      title: "Porcentagem como fator",
      blocks: [
        {
          type: "text",
          text: r`$p\%$ é $\frac p{100}$. Aumentar $p\%$ é multiplicar por $1+\frac p{100}$; descontar $p\%$ é multiplicar por $1-\frac p{100}$. Com isso, variações seguidas viram uma multiplicação de fatores.`,
        },
        {
          type: "example",
          statement: r`Um preço sobe $20\%$ e depois cai $20\%$. Voltou ao original?`,
          steps: [r`Fator total: $1{,}2\cdot0{,}8=0{,}96$.`],
          answer: r`Não: ficou $4\%$ mais barato`,
        },
      ],
    },
    {
      id: "juros",
      title: "Juros simples e compostos",
      blocks: [
        {
          type: "formula",
          title: "Capital C, taxa i por período, n períodos",
          text: r`$$\text{Simples: }M=C(1+in)\qquad\qquad \text{Compostos: }M=C(1+i)^n$$ Nos compostos, os juros de cada período entram na base do próximo.`,
        },
        {
          type: "example",
          statement: r`Quanto rendem $1000$ reais a $10\%$ ao ano, por $2$ anos, em juros compostos?`,
          steps: [r`$M=1000\cdot1{,}1^2=1210$.`],
          answer: r`Montante de $1210$ reais, ou seja, $210$ de juros`,
        },
        {
          type: "warning",
          text: r`A taxa e o tempo precisam estar na mesma unidade: taxa ao mês com tempo em meses.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Quanto é $15\%$ de $240$?`,
        hint: r`$0{,}15\cdot240$.`,
        steps: [r`$0{,}15\cdot240$.`],
        answer: r`$36$`,
      },
      {
        statement: r`Um produto passou de $80$ para $92$ reais. Qual foi o aumento percentual?`,
        hint: r`Fator $\frac{92}{80}$.`,
        steps: [r`$\frac{92}{80}=1{,}15$.`],
        answer: r`$15\%$`,
      },
    ],
    [
      {
        statement: r`$2000$ reais a juros simples de $3\%$ ao mês, por $5$ meses. Quais são os juros e o montante?`,
        hint: r`$J=Cin$.`,
        steps: [r`$J=2000\cdot0{,}03\cdot5=300$.`],
        answer: r`Juros de $300$ e montante de $2300$ reais`,
      },
      {
        statement: r`Qual é o montante de $5000$ reais a $2\%$ ao mês, em juros compostos, depois de $3$ meses?`,
        hint: r`$5000\cdot1{,}02^3$.`,
        steps: [r`$1{,}02^3=1{,}061208$.`],
        answer: r`$5306{,}04$ reais`,
      },
    ],
    [
      {
        statement: r`Dois descontos seguidos, de $10\%$ e de $20\%$, equivalem a um desconto único de quanto?`,
        hint: r`Multiplique os fatores.`,
        steps: [r`$0{,}9\cdot0{,}8=0{,}72$.`],
        answer: r`$28\%$`,
      },
      {
        statement: r`A juros compostos de $10\%$ ao mês, em quantos meses inteiros um capital passa a valer mais que o dobro?`,
        hint: r`$1{,}1^n>2$; use logaritmo.`,
        steps: [
          r`$n>\dfrac{\ln2}{\ln1{,}1}\approx7{,}27$.`,
          r`Conferindo: $1{,}1^7\approx1{,}95$ e $1{,}1^8\approx2{,}14$.`,
        ],
        answer: r`$8$ meses`,
      },
    ],
    [
      {
        statement: r`Um salário subiu $10\%$ num ano em que a inflação foi de $5\%$. Qual foi o ganho real?`,
        hint: r`Divida os fatores.`,
        steps: [r`$\dfrac{1{,}10}{1{,}05}\approx1{,}0476$.`],
        answer: r`Cerca de $4{,}76\%$ (e não $5\%$)`,
      },
    ],
  ],
  moreTopics: [],
};

export const vetoresMatrizes: Lesson = {
  slug: "vetores-matrizes-e-sistemas",
  title: "Vetores, matrizes e sistemas lineares",
  summary: "Operações com vetores, produto e determinante de matrizes, e sistemas lineares.",
  goals: [
    "Operar com vetores e calcular ângulos",
    "Multiplicar matrizes e calcular determinantes",
    "Resolver e classificar sistemas lineares",
  ],
  sections: [
    {
      id: "vetores",
      title: "Vetores no plano",
      blocks: [
        {
          type: "formula",
          title: "Com u = (a, b) e v = (c, d)",
          text: r`$$u+v=(a+c,b+d)\qquad |u|=\sqrt{a^2+b^2}\qquad u\cdot v=ac+bd=|u||v|\cos\theta$$ $u\cdot v=0$ quer dizer que os vetores são perpendiculares.`,
        },
        {
          type: "example",
          statement: r`Ache o ângulo entre $u=(1,0)$ e $v=(1,1)$.`,
          steps: [r`$\cos\theta=\dfrac{1}{1\cdot\sqrt2}=\dfrac{\sqrt2}2$.`],
          answer: r`$45^\circ$, ou $\dfrac\pi4$`,
        },
      ],
    },
    {
      id: "matrizes",
      title: "Matrizes e determinantes",
      blocks: [
        {
          type: "text",
          text: r`No produto $AB$, o elemento da linha $i$ e coluna $j$ é a linha $i$ de $A$ "vezes" a coluna $j$ de $B$, como num produto escalar. Em geral, $AB\ne BA$.`,
        },
        {
          type: "formula",
          title: "Determinantes",
          text: r`$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$$ No $3\times3$, use a regra de Sarrus ou abra pela primeira linha.`,
        },
      ],
    },
    {
      id: "sistemas",
      title: "Sistemas lineares",
      blocks: [
        {
          type: "text",
          text: r`Para resolver, **escalone**: combine as equações para zerar uma variável de cada vez. Um sistema pode ter solução única (possível e determinado), infinitas (possível e indeterminado) ou nenhuma (impossível).`,
        },
        {
          type: "formula",
          title: "Sistema quadrado",
          text: r`Se o determinante dos coeficientes é diferente de $0$, a solução é única. Se é $0$, o sistema tem infinitas soluções ou nenhuma.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Com $u=(1,2)$ e $v=(3,-1)$, calcule $u+v$, $2u-v$ e $u\cdot v$.`,
        hint: r`Coordenada a coordenada.`,
        steps: [r`$u+v=(4,1)$, $2u-v=(2-3,4+1)$ e $u\cdot v=3-2$.`],
        answer: r`$(4,1)$, $(-1,5)$ e $1$`,
      },
      {
        statement: r`Calcule $\det\begin{pmatrix}2&3\\1&4\end{pmatrix}$.`,
        hint: r`$ad-bc$.`,
        steps: [r`$8-3$.`],
        answer: r`$5$`,
      },
    ],
    [
      {
        statement: r`Calcule $AB$ para $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ e $B=\begin{pmatrix}3&0\\1&2\end{pmatrix}$.`,
        hint: r`Linha de $A$ vezes coluna de $B$.`,
        steps: [r`$\begin{pmatrix}1\cdot3+2\cdot1&1\cdot0+2\cdot2\\0\cdot3+1\cdot1&0\cdot0+1\cdot2\end{pmatrix}$.`],
        answer: r`$\begin{pmatrix}5&4\\1&2\end{pmatrix}$`,
      },
      {
        statement: r`Resolva $x+y+z=6$, $2x-y+z=3$ e $x+2y-z=2$.`,
        hint: r`Some a 1ª com a 3ª para eliminar $z$.`,
        steps: [
          r`1ª + 3ª: $2x+3y=8$. 2ª + 3ª: $3x+y=5$.`,
          r`Da segunda, $y=5-3x$; então $2x+15-9x=8$, logo $x=1$, $y=2$ e $z=3$.`,
        ],
        answer: r`$(x,y,z)=(1,2,3)$`,
      },
    ],
    [
      {
        statement: r`Para que valor de $k$ os vetores $(2,k)$ e $(3,-6)$ são perpendiculares?`,
        hint: r`Produto escalar zero.`,
        steps: [r`$6-6k=0$.`],
        answer: r`$k=1$`,
      },
      {
        statement: r`Calcule $\det\begin{pmatrix}1&2&3\\0&1&4\\5&6&0\end{pmatrix}$.`,
        hint: r`Abra pela primeira linha.`,
        steps: [r`$1(0-24)-2(0-20)+3(0-5)=-24+40-15$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Classifique o sistema $x+ky=1$, $kx+y=1$ conforme o valor de $k$.`,
        hint: r`Determinante $1-k^2$; depois teste $k=1$ e $k=-1$.`,
        steps: [
          r`Se $k\ne\pm1$, o determinante não é $0$: solução única.`,
          r`$k=1$: as duas equações são $x+y=1$, com infinitas soluções. $k=-1$: $x-y=1$ e $-x+y=1$ se contradizem.`,
        ],
        answer: r`Única se $k\ne\pm1$; infinitas se $k=1$; nenhuma se $k=-1$`,
      },
    ],
  ],
  moreTopics: [],
};
