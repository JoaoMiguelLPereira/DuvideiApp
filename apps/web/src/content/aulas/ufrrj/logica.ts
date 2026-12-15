import type { Lesson } from "../types";

const r = String.raw;

/** Lógica, primeira aula do Cálculo 1 da UFRRJ. */
export const logica: Lesson = {
  slug: "logica",
  title: "Lógica",
  summary:
    "Proposições, conectivos, tabela-verdade, implicação, quantificadores e negação: a linguagem das definições e dos teoremas.",
  goals: [
    "montar tabelas-verdade com e, ou, não, se...então e se e somente se",
    "negar proposições, inclusive com quantificadores",
    "reconhecer recíproca e contrapositiva",
  ],
  sections: [
    {
      id: "conectivos",
      title: "Proposições e conectivos",
      blocks: [
        {
          type: "text",
          text: r`Uma **proposição** é uma frase que é verdadeira (V) ou falsa (F), sem meio-termo: "$2>1$" é verdadeira, "$\pi$ é racional" é falsa. Os **conectivos** juntam proposições.`,
        },
        {
          type: "formula",
          title: "Tabela-verdade",
          text: r`$$\begin{array}{cc|ccccc}p&q&\neg p&p\wedge q&p\vee q&p\Rightarrow q&p\Leftrightarrow q\\\hline V&V&F&V&V&V&V\\V&F&F&F&V&F&F\\F&V&V&F&V&V&F\\F&F&V&F&F&V&V\end{array}$$ $\neg$ "não", $\wedge$ "e", $\vee$ "ou" (inclusivo: vale se pelo menos uma vale), $\Rightarrow$ "se... então", $\Leftrightarrow$ "se e somente se".`,
        },
        {
          type: "warning",
          text: r`$p\Rightarrow q$ só é **falsa** quando $p$ é verdadeira e $q$ é falsa. "Se chover, levo guarda-chuva" não é desmentida num dia de sol, leve eu o guarda-chuva ou não.`,
        },
      ],
    },
    {
      id: "implicacao",
      title: "Implicação, recíproca e contrapositiva",
      blocks: [
        {
          type: "list",
          items: [
            r`**Recíproca** de $p\Rightarrow q$: $q\Rightarrow p$. **Não** é equivalente: "se é quadrado, é retângulo" é verdadeira; a recíproca, falsa.`,
            r`**Contrapositiva**: $\neg q\Rightarrow\neg p$. É **equivalente** à original, e muitas provas usam isso.`,
            r`Em $p\Rightarrow q$, $p$ é **condição suficiente** para $q$, e $q$ é **condição necessária** para $p$.`,
          ],
        },
        {
          type: "formula",
          title: "Negações (leis de De Morgan)",
          text: r`$$\neg(p\wedge q)\equiv\neg p\vee\neg q\qquad\neg(p\vee q)\equiv\neg p\wedge\neg q\qquad\neg(p\Rightarrow q)\equiv p\wedge\neg q$$`,
        },
      ],
    },
    {
      id: "quantificadores",
      title: "Quantificadores",
      blocks: [
        {
          type: "text",
          text: r`$\forall x$ ("para todo $x$") e $\exists x$ ("existe $x$"). Para negar, troque um pelo outro e negue o resto: $$\neg\big(\forall x,\ P(x)\big)\equiv\exists x,\ \neg P(x)\qquad\neg\big(\exists x,\ P(x)\big)\equiv\forall x,\ \neg P(x)$$ Para mostrar que "todo $x$ satisfaz $P$" é falsa, basta **um contraexemplo**.`,
        },
        {
          type: "example",
          statement: r`Negue: "para todo $\varepsilon>0$ existe $\delta>0$ tal que $|x|<\delta\Rightarrow|f(x)|<\varepsilon$".`,
          steps: [
            r`Troque os quantificadores: "existe $\varepsilon>0$ tal que, para todo $\delta>0$, ..."`,
            r`Negue a implicação: "$|x|<\delta$ e $|f(x)|\ge\varepsilon$" para algum $x$.`,
          ],
          answer: r`Existe $\varepsilon>0$ tal que, para todo $\delta>0$, existe $x$ com $|x|<\delta$ e $|f(x)|\ge\varepsilon$`,
        },
        {
          type: "text",
          text: r`É exatamente assim que se mostra que um limite **não** vale. A ordem dos quantificadores importa: "$\forall x\ \exists y,\ y>x$" é verdadeira nos reais; "$\exists y\ \forall x,\ y>x$" é falsa.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Com $p$ verdadeira e $q$ falsa, qual o valor de $p\wedge q$, $p\vee q$ e $p\Rightarrow q$?`,
        hint: r`Linha V, F da tabela.`,
        steps: [r`$p\wedge q$: F. $p\vee q$: V. $p\Rightarrow q$: F.`],
        answer: r`F, V e F`,
      },
      {
        statement: r`Negue: "$x>2$ e $y\le5$".`,
        hint: r`$\neg(p\wedge q)\equiv\neg p\vee\neg q$.`,
        steps: [r`"$x\le2$ ou $y>5$".`],
        answer: r`$x\le2$ ou $y>5$`,
      },
      {
        statement: r`"Se $x=2$, então $x^2=4$." Escreva a recíproca e diga se é verdadeira.`,
        hint: r`Troque hipótese e conclusão.`,
        steps: [r`"Se $x^2=4$, então $x=2$": falsa, porque $x=-2$ também.`],
        answer: r`A recíproca é falsa ($x=-2$)`,
      },
    ],
    [
      {
        statement: r`Escreva a contrapositiva de "se $n^2$ é par, então $n$ é par".`,
        hint: r`$\neg q\Rightarrow\neg p$.`,
        steps: [r`"Se $n$ é ímpar, então $n^2$ é ímpar".`],
        answer: r`Se $n$ é ímpar, então $n^2$ é ímpar`,
      },
      {
        statement: r`Negue: "todo número primo é ímpar". A frase original é verdadeira?`,
        hint: r`Troque $\forall$ por $\exists$.`,
        steps: [r`"Existe um primo que é par". Ele existe: $2$. Então a original é falsa.`],
        answer: r`"Existe primo par" (o $2$): a original é falsa`,
      },
      {
        statement: r`Monte a tabela-verdade de $\neg p\vee q$ e compare com $p\Rightarrow q$.`,
        hint: r`Quatro linhas.`,
        steps: [r`VV: V; VF: F; FV: V; FF: V. É igual à de $p\Rightarrow q$.`],
        answer: r`$\neg p\vee q\equiv p\Rightarrow q$`,
      },
    ],
    [
      {
        statement: r`Negue: "se $f$ é derivável, então $f$ é contínua".`,
        hint: r`$\neg(p\Rightarrow q)\equiv p\wedge\neg q$.`,
        steps: [r`"$f$ é derivável e não é contínua".`],
        answer: r`$f$ é derivável e não é contínua`,
      },
      {
        statement: r`Na frase "se $f$ é derivável em $a$, então é contínua em $a$", o que é condição necessária e o que é suficiente?`,
        hint: r`Em $p\Rightarrow q$: $p$ suficiente, $q$ necessária.`,
        steps: [r`Ser derivável basta para ser contínua; ser contínua é obrigatório para ser derivável.`],
        answer: r`Derivável é suficiente; contínua é necessária`,
      },
      {
        statement: r`Decida o valor: (a) $\forall x\in\mathbb R,\ x^2\ge0$; (b) $\exists x\in\mathbb R,\ x^2=-1$; (c) $\forall x\in\mathbb R,\ \exists y\in\mathbb R,\ x+y=0$.`,
        hint: r`Em (c), pense em $y=-x$.`,
        steps: [r`(a) V. (b) F. (c) V, com $y=-x$.`],
        answer: r`V, F e V`,
      },
    ],
    [
      {
        statement: r`Prove por contrapositiva: se $n^2$ é par, então $n$ é par.`,
        hint: r`Suponha $n$ ímpar, $n=2k+1$.`,
        steps: [
          r`$n^2=4k^2+4k+1=2(2k^2+2k)+1$: ímpar.`,
          r`Mostramos "ímpar $\Rightarrow$ quadrado ímpar", que é a contrapositiva.`,
        ],
        answer: r`Provado`,
      },
      {
        statement: r`Mostre que $p\Rightarrow q$ e $\neg q\Rightarrow\neg p$ têm a mesma tabela-verdade.`,
        hint: r`Calcule $\neg q\Rightarrow\neg p$ nas quatro linhas.`,
        steps: [r`VV: F$\Rightarrow$F, V. VF: V$\Rightarrow$F, F. FV: F$\Rightarrow$V, V. FF: V$\Rightarrow$V, V. Igual a $p\Rightarrow q$.`],
        answer: r`São equivalentes`,
      },
      {
        statement: r`Compare "$\forall x\ \exists y,\ y>x$" e "$\exists y\ \forall x,\ y>x$" nos reais.`,
        hint: r`A segunda diz que existe um número maior que todos.`,
        steps: [
          r`A primeira é verdadeira: para cada $x$, $y=x+1$ serve.`,
          r`A segunda é falsa: nenhum $y$ é maior que $x=y$.`,
        ],
        answer: r`A primeira é verdadeira e a segunda, falsa`,
        takeaway: r`Trocar a ordem dos quantificadores muda o sentido. Na definição de limite, o $\delta$ vem depois do $\varepsilon$ e pode depender dele.`,
      },
    ],
  ],
  moreTopics: ["Lógica", "Conjuntos", "Demonstrações"],
};
