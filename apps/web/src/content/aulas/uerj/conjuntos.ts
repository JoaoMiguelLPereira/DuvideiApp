import type { Lesson } from "../types";

const r = String.raw;

export const conjuntos: Lesson = {
  slug: "conjuntos",
  title: "Conjuntos",
  summary:
    "Notação, operações entre conjuntos, conjuntos numéricos e intervalos: a linguagem que o Cálculo usa o tempo todo.",
  goals: [
    "ler e escrever conjuntos por lista e por propriedade",
    "fazer união, interseção, diferença e complementar",
    "reconhecer naturais, inteiros, racionais, irracionais e reais",
    "operar com intervalos da reta",
  ],
  sections: [
    {
      id: "notacao",
      title: "O que é um conjunto",
      blocks: [
        {
          type: "text",
          text: r`Um **conjunto** é uma coleção de objetos, chamados **elementos**. Escrevemos $x\in A$ ("$x$ pertence a $A$") ou $x\notin A$. Um conjunto pode ser dado **listando** os elementos, $A=\{1,2,3\}$, ou por uma **propriedade**, $A=\{x\in\mathbb Z \mid 0<x<4\}$ (lê-se "os inteiros $x$ tais que $0<x<4$"). As duas formas descrevem o mesmo conjunto.`,
        },
        {
          type: "list",
          items: [
            r`**Vazio:** $\varnothing=\{\}$, o conjunto sem elementos.`,
            r`**Subconjunto:** $A\subset B$ quando todo elemento de $A$ também está em $B$. Todo conjunto contém $\varnothing$ e a si mesmo.`,
            r`**Igualdade:** $A=B$ quando $A\subset B$ e $B\subset A$. A ordem e a repetição dos elementos não importam: $\{1,2\}=\{2,1,1\}$.`,
            r`Um conjunto com $n$ elementos tem $2^n$ subconjuntos.`,
          ],
        },
        {
          type: "warning",
          text: r`$\in$ liga **elemento** a conjunto; $\subset$ liga **conjunto** a conjunto. Com $A=\{1,2\}$: $1\in A$ e $\{1\}\subset A$, mas "$1\subset A$" não faz sentido.`,
        },
      ],
    },
    {
      id: "operacoes",
      title: "Operações entre conjuntos",
      blocks: [
        {
          type: "formula",
          title: "As quatro operações",
          text: r`$$A\cup B=\{x\mid x\in A\ \text{ou}\ x\in B\}\qquad A\cap B=\{x\mid x\in A\ \text{e}\ x\in B\}$$ $$A-B=\{x\mid x\in A\ \text{e}\ x\notin B\}\qquad A^c=U-A$$ $U$ é o conjunto universo (em Cálculo, quase sempre $\mathbb R$). Quando $A\cap B=\varnothing$, os conjuntos são **disjuntos**.`,
        },
        {
          type: "formula",
          title: "Quantos elementos tem a união",
          text: r`$$n(A\cup B)=n(A)+n(B)-n(A\cap B)$$ Quem está nos dois foi contado duas vezes, por isso se tira uma.`,
        },
        {
          type: "example",
          statement: r`Com $A=\{1,2,3,4\}$ e $B=\{3,4,5,6\}$, ache $A\cup B$, $A\cap B$, $A-B$ e $B-A$.`,
          steps: [
            r`União: tudo o que aparece em algum dos dois, $\{1,2,3,4,5,6\}$.`,
            r`Interseção: o que aparece nos dois, $\{3,4\}$.`,
            r`$A-B$: o que é de $A$ e não de $B$, $\{1,2\}$. E $B-A=\{5,6\}$.`,
          ],
          answer: r`$A\cup B=\{1,\dots,6\}$, $A\cap B=\{3,4\}$, $A-B=\{1,2\}$, $B-A=\{5,6\}$`,
        },
      ],
    },
    {
      id: "numericos",
      title: "Conjuntos numéricos e intervalos",
      blocks: [
        {
          type: "formula",
          title: "Do menor para o maior",
          text: r`$$\mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R$$ $\mathbb N=\{0,1,2,\dots\}$, $\mathbb Z=\{\dots,-2,-1,0,1,2,\dots\}$, $\mathbb Q=\left\{\frac pq \mid p,q\in\mathbb Z,\ q\neq0\right\}$ (inclui toda dízima periódica). Os **irracionais** ($\sqrt2$, $\pi$, $e$) são os reais que não são frações: $\mathbb R=\mathbb Q\cup(\mathbb R-\mathbb Q)$.`,
        },
        {
          type: "formula",
          title: "Intervalos",
          text: r`$$[a,b]=\{x\mid a\le x\le b\}\qquad (a,b)=\{x\mid a<x<b\}\qquad [a,b)=\{x\mid a\le x<b\}$$ $$[a,+\infty)=\{x\mid x\ge a\}\qquad (-\infty,b)=\{x\mid x<b\}$$ Colchete: a ponta entra. Parêntese: a ponta fica de fora. No $\infty$ é sempre parêntese.`,
        },
        {
          type: "example",
          statement: r`Ache $[-1,3)\cap(0,5]$ e $[-1,3)\cup(0,5]$.`,
          steps: [
            r`Desenhe os dois na reta. Os dois cobrem juntos de $0$ (fora) até $3$ (fora): a interseção é $(0,3)$.`,
            r`Juntos, vão de $-1$ (dentro) até $5$ (dentro), sem buraco no meio: a união é $[-1,5]$.`,
          ],
          answer: r`$(0,3)$ e $[-1,5]$`,
        },
        {
          type: "text",
          text: r`É assim que se escreve o **domínio** de uma função e a solução de uma inequação: quase sempre como união de intervalos.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Com $A=\{1,2,3,4\}$ e $B=\{3,4,5\}$, ache $A\cup B$ e $A\cap B$.`,
        hint: r`União junta; interseção fica só com o que se repete.`,
        steps: [r`$A\cup B=\{1,2,3,4,5\}$ e $A\cap B=\{3,4\}$.`],
        answer: r`$\{1,2,3,4,5\}$ e $\{3,4\}$`,
      },
      {
        statement: r`Com os mesmos $A=\{1,2,3,4\}$ e $B=\{3,4,5\}$, ache $A-B$.`,
        hint: r`Tire de $A$ tudo o que também está em $B$.`,
        steps: [r`Saem $3$ e $4$: sobram $1$ e $2$.`],
        answer: r`$\{1,2\}$`,
      },
      {
        statement: r`Diga o menor conjunto numérico ($\mathbb N$, $\mathbb Z$, $\mathbb Q$ ou $\mathbb R$) a que pertence cada número: $-3$, $0{,}5$, $\sqrt2$ e $\pi$.`,
        hint: r`Fração vai para $\mathbb Q$; o que não é fração, mas é real, só cabe em $\mathbb R$.`,
        steps: [
          r`$-3$ é inteiro negativo: $\mathbb Z$.`,
          r`$0{,}5=\frac12$: $\mathbb Q$.`,
          r`$\sqrt2$ e $\pi$ não são frações (são irracionais): $\mathbb R$.`,
        ],
        answer: r`$-3\in\mathbb Z$, $0{,}5\in\mathbb Q$, $\sqrt2\in\mathbb R$, $\pi\in\mathbb R$`,
      },
      {
        statement: r`Escreva listando os elementos: $A=\{x\in\mathbb N\mid x<4\}$.`,
        hint: r`Aqui $0\in\mathbb N$.`,
        steps: [r`Os naturais menores que $4$ são $0,1,2,3$.`],
        answer: r`$\{0,1,2,3\}$`,
      },
    ],
    [
      {
        statement: r`Ache $[-1,3)\cap(0,5]$.`,
        hint: r`Desenhe os dois intervalos na mesma reta.`,
        steps: [
          r`A parte comum começa em $0$ (que não está no segundo) e termina em $3$ (que não está no primeiro).`,
        ],
        answer: r`$(0,3)$`,
      },
      {
        statement: r`Ache $(-\infty,2]\cup(1,4)$.`,
        hint: r`Os dois se sobrepõem entre $1$ e $2$, então a união não tem buraco.`,
        steps: [r`Vai de $-\infty$ até $4$, e o $4$ fica de fora.`],
        answer: r`$(-\infty,4)$`,
      },
      {
        statement: r`Quantos subconjuntos tem $\{a,b,c\}$? Liste todos.`,
        hint: r`São $2^n$, contando o vazio e o próprio conjunto.`,
        steps: [
          r`$2^3=8$.`,
          r`$\varnothing$, $\{a\}$, $\{b\}$, $\{c\}$, $\{a,b\}$, $\{a,c\}$, $\{b,c\}$, $\{a,b,c\}$.`,
        ],
        answer: r`$8$ subconjuntos`,
      },
      {
        statement: r`Em $\mathbb R$, qual é o complementar de $A=(-\infty,2]$?`,
        hint: r`É tudo o que falta para completar a reta.`,
        steps: [r`Falta o que é maior que $2$; o $2$ já está em $A$.`],
        answer: r`$A^c=(2,+\infty)$`,
      },
    ],
    [
      {
        statement: r`Numa turma de $40$ alunos, $25$ fazem Cálculo, $18$ fazem Física e $8$ fazem as duas. Quantos fazem pelo menos uma? E quantos não fazem nenhuma?`,
        understand: r`"Pelo menos uma" é a união. Quem faz as duas está nos $25$ e nos $18$.`,
        hint: r`$n(A\cup B)=n(A)+n(B)-n(A\cap B)$.`,
        steps: [
          r`$n(C\cup F)=25+18-8=35$.`,
          r`Nenhuma: $40-35=5$.`,
        ],
        answer: r`$35$ fazem pelo menos uma e $5$ não fazem nenhuma`,
        pitfalls: [r`Somar $25+18=43$ e passar do total da turma: quem faz as duas foi contado duas vezes.`],
      },
      {
        statement: r`Escreva como intervalo: $\{x\in\mathbb R\mid x^2<4\}\cap\{x\in\mathbb R\mid x\ge1\}$.`,
        hint: r`$x^2<4$ quer dizer $-2<x<2$.`,
        steps: [
          r`O primeiro conjunto é $(-2,2)$ e o segundo, $[1,+\infty)$.`,
          r`A parte comum começa em $1$ (dentro) e vai até $2$ (fora).`,
        ],
        answer: r`$[1,2)$`,
      },
      {
        statement: r`Com $A=\{x\in\mathbb Z\mid -2\le x<3\}$ e $B=\{x\in\mathbb N\mid x\le4\}$, ache $A-B$ e $B-A$.`,
        hint: r`Liste os dois primeiro.`,
        steps: [
          r`$A=\{-2,-1,0,1,2\}$ e $B=\{0,1,2,3,4\}$.`,
          r`$A-B=\{-2,-1\}$ e $B-A=\{3,4\}$.`,
        ],
        answer: r`$A-B=\{-2,-1\}$ e $B-A=\{3,4\}$`,
      },
      {
        statement: r`Escreva o domínio de $f(x)=\dfrac{\sqrt{x-1}}{x-3}$ como união de intervalos.`,
        hint: r`Raiz quadrada pede $x-1\ge0$; denominador pede $x\neq3$.`,
        steps: [
          r`$x-1\ge0$ dá $[1,+\infty)$.`,
          r`Tirando o $3$: $[1,3)\cup(3,+\infty)$.`,
        ],
        answer: r`$[1,3)\cup(3,+\infty)$`,
      },
    ],
    [
      {
        statement: r`Mostre que $A\cap B=A$ acontece exatamente quando $A\subset B$.`,
        hint: r`Mostre as duas direções separadamente.`,
        steps: [
          r`Se $A\subset B$: todo $x\in A$ também está em $B$, então está em $A\cap B$. Logo $A\subset A\cap B$, e como $A\cap B\subset A$ sempre, vale a igualdade.`,
          r`Se $A\cap B=A$: todo $x\in A$ está em $A\cap B$, logo está em $B$. Isso é $A\subset B$.`,
        ],
        answer: r`As duas afirmações são equivalentes`,
        takeaway: r`Para provar igualdade de conjuntos, prove as duas inclusões.`,
      },
      {
        statement: r`Sabe-se que $n(A)=10$, $n(B)=15$, $n(C)=12$, $n(A\cap B)=4$, $n(A\cap C)=3$, $n(B\cap C)=5$ e $n(A\cap B\cap C)=2$. Quanto é $n(A\cup B\cup C)$?`,
        hint: r`Soma os três, tira as interseções duas a duas e devolve a tripla.`,
        steps: [
          r`$n(A\cup B\cup C)=10+15+12-4-3-5+2$.`,
          r`$=37-12+2=27$.`,
        ],
        answer: r`$27$`,
        pitfalls: [r`Esquecer de somar de volta a interseção tripla: ela foi tirada três vezes depois de ser somada três vezes.`],
      },
      {
        statement: r`Mostre que $0{,}999\ldots=1$. Isso diz algo sobre dízimas periódicas e $\mathbb Q$?`,
        hint: r`Chame $x=0{,}999\ldots$ e calcule $10x-x$.`,
        steps: [
          r`$10x=9{,}999\ldots$, então $10x-x=9$, ou seja, $9x=9$ e $x=1$.`,
          r`O mesmo truque escreve qualquer dízima periódica como fração: toda dízima periódica é racional.`,
        ],
        answer: r`$0{,}999\ldots=1$; dízimas periódicas estão em $\mathbb Q$`,
      },
      {
        statement: r`Com $A=\{x\in\mathbb R\mid |x-1|<2\}$ e $B=\{x\in\mathbb R\mid x^2-x-6\ge0\}$, ache $A\cap B$ e $A\cup B$.`,
        hint: r`$|x-1|<2$ vira $-1<x<3$. Fatore $x^2-x-6$.`,
        steps: [
          r`$A=(-1,3)$.`,
          r`$x^2-x-6=(x-3)(x+2)\ge0$ fora das raízes: $B=(-\infty,-2]\cup[3,+\infty)$.`,
          r`$A$ fica entre $-1$ e $3$ sem tocar o $3$: não encosta em $B$, então $A\cap B=\varnothing$.`,
          r`$A\cup B=(-\infty,-2]\cup(-1,+\infty)$: o buraco $(-2,-1]$ fica de fora.`,
        ],
        answer: r`$A\cap B=\varnothing$ e $A\cup B=(-\infty,-2]\cup(-1,+\infty)$`,
      },
    ],
  ],
  moreTopics: ["Conjuntos", "Intervalos", "Conjuntos numéricos"],
};
