import type { Lesson } from "../types";

const r = String.raw;

/** Lógica, primeira aula do Cálculo 1 da UFRRJ. */
export const logica: Lesson = {
  slug: "logica",
  title: "Lógica",
  summary:
    "Proposições, conectivos, tabela-verdade, implicação, quantificadores e negação: a linguagem das definições e dos teoremas.",
  goals: [
    "identificar proposições e montar tabelas-verdade com os cinco conectivos principais",
    "distinguir implicação, recíproca e contrapositiva, além de condição necessária e suficiente",
    "negar proposições compostas (leis de De Morgan) e afirmações com quantificadores",
  ],
  sections: [
    {
      id: "por-que-logica",
      title: "Por que estudar Lógica antes do Cálculo?",
      blocks: [
        {
          type: "text",
          text: r`Antes de calcular limites e derivadas, você precisa entender a **gramática** em que a matemática é escrita. Toda definição importante do Cálculo (como limite, continuidade e derivabilidade) e todo teorema têm a forma de afirmações lógicas precisas: *"para todo $\varepsilon > 0$, existe $\delta > 0$ tal que..."* ou *"se $f$ é derivável, então $f$ é contínua"*.`,
        },
        {
          type: "intuition",
          title: "Lógica é o manual de instruções das definições",
          text: r`Sem dominar os conectivos e os quantificadores, é muito fácil confundir o que um teorema **garante** com o que ele **não garante** — por exemplo, achar que toda função contínua é derivável só porque toda derivável é contínua. A Lógica também ensina exatamente o que você precisa exibir para **desmentir** uma afirmação (basta um contraexemplo) ou para **prová-la** por um caminho mais fácil (a contrapositiva).`,
        },
        {
          type: "recipe",
          title: "O que você vai dominar nesta aula",
          steps: [
            r`**Proposições e conectivos:** decidir o valor lógico de frases compostas com *não*, *e*, *ou*, *se... então* e *se e somente se*.`,
            r`**Implicação e negações:** não confundir a afirmação original com sua recíproca, usar a contrapositiva e aplicar as leis de De Morgan.`,
            r`**Quantificadores:** ler e negar frases com $\forall$ ("para todo") e $\exists$ ("existe"), exatamente como na definição de limite.`,
          ],
        },
      ],
    },
    {
      id: "conectivos",
      title: "Proposições e conectivos",
      blocks: [
        {
          type: "text",
          text: r`Uma **proposição** é uma frase declarativa à qual podemos atribuir um único valor lógico: **verdadeira (V)** ou **falsa (F)**, sem meio-termo. Por exemplo, "$2 > 1$" é verdadeira e "$\pi$ é racional" é falsa. Já perguntas (*"Que horas são?"*) ou sentenças abertas com variável livre (*"$x > 2$"*, sem dizer quem é $x$) **não** são proposições, porque não têm valor V ou F definido.`,
        },
        {
          type: "text",
          text: r`Para construir afirmações mais ricas, juntamos proposições simples $p$ e $q$ usando **conectivos lógicos**. O valor da frase composta depende apenas dos valores de $p$ e $q$, e resumimos todas as combinações na **tabela-verdade**:`,
        },
        {
          type: "formula",
          title: "Tabela-verdade dos cinco conectivos",
          text: r`$$\begin{array}{cc|ccccc}p&q&\neg p&p\wedge q&p\vee q&p\Rightarrow q&p\Leftrightarrow q\\\hline V&V&F&V&V&V&V\\V&F&F&F&V&F&F\\F&V&V&F&V&V&F\\F&F&V&F&F&V&V\end{array}$$ Lê-se: $\neg p$ (*"não $p$"*), $p\wedge q$ (*"$p$ e $q$"*), $p\vee q$ (*"$p$ ou $q$"*), $p\Rightarrow q$ (*"se $p$, então $q$"*) e $p\Leftrightarrow q$ (*"$p$ se e somente se $q$"*).`,
        },
        {
          type: "intuition",
          title: "Por que o 'ou' e o 'se... então' às vezes surpreendem?",
          text: r`Na matemática, o **"ou" ($\vee$) é inclusivo**: $p\vee q$ vale quando pelo menos uma das duas é verdadeira — inclusive quando **ambas** são verdadeiras (diferente de *"você quer café ou chá?"*). Já a **implicação ($p\Rightarrow q$)** funciona como uma **promessa**: *"Se chover ($p$), levo guarda-chuva ($q$)"*. A única maneira de quebrar essa promessa é **chover ($p$ V) e eu não levar ($q$ F)**. Em um dia de sol ($p$ F), a promessa não foi desmentida, leve eu o guarda-chuva ou não!`,
        },
        {
          type: "compare",
          title: "Quando a implicação p ⇒ q é V vs. F",
          left: {
            label: "Verdadeira (promessa mantida)",
            tone: "good",
            items: [
              r`$p$ é V e $q$ é V: a condição aconteceu e a consequência também.`,
              r`$p$ é F e $q$ é V: a condição não aconteceu; a frase não foi contrariada.`,
              r`$p$ é F e $q$ é F: hipótese falsa não derruba implicação (ex.: *"se $2=3$, então $4=5$"* é logicamente V).`,
            ],
          },
          right: {
            label: "Falsa (único caso possível)",
            tone: "bad",
            items: [
              r`$p$ é V e $q$ é F: a hipótese se cumpriu, mas a conclusão falhou.`,
              r`Erro clássico: achar que $p$ falsa torna $p\Rightarrow q$ falsa — isso vale para $p\wedge q$, não para $p\Rightarrow q$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`$p\Rightarrow q$ só é **falsa** em uma única linha da tabela: quando $p$ é verdadeira e $q$ é falsa. E atenção à equivalência $p\Leftrightarrow q$: ela só é verdadeira quando $p$ e $q$ têm o **mesmo** valor lógico (ambas V ou ambas F).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando o valor lógico passo a passo",
          open: true,
          statement: r`Sabendo que $p$ é falsa (F) e $q$ é verdadeira (V), determine o valor lógico de $(p\wedge \neg q)\Rightarrow (p\vee q)$.`,
          understand: r`Em expressões compostas, resolvemos de dentro para fora respeitando os parênteses: primeiro as negações, depois $\wedge$ e $\vee$, e por último a implicação principal $\Rightarrow$.`,
          steps: [
            r`**Calcule a negação $\neg q$:** como $q$ é V, então $\neg q$ é F.`,
            r`**Resolva os parênteses da esquerda ($p\wedge \neg q$):** temos $p$ (F) e $\neg q$ (F). Na conjunção "e", os dois precisam ser V, então $p\wedge \neg q$ é **F**.`,
            r`**Resolva os parênteses da direita ($p\vee q$):** temos $p$ (F) ou $q$ (V). Como pelo menos um deles é V, $p\vee q$ é **V**.`,
            r`**Aplique a implicação principal:** ficamos com $\text{F} \Rightarrow \text{V}$. Como a hipótese é falsa, a implicação não foi quebrada, logo o resultado é **V**.`,
          ],
          answer: r`Verdadeira (V)`,
          takeaway: r`Resolva sempre de dentro para fora e lembre que $F \Rightarrow \text{qualquer coisa}$ é sempre V.`,
        },
        {
          type: "checkpoint",
          question: r`Considere a frase: "Se $3 > 5$, então $2 + 2 = 4$". Qual é o valor lógico dessa proposição?`,
          options: [
            {
              label: r`Falsa, porque $3 > 5$ é falsa`,
              feedback: r`Cuidado! Uma implicação $p\Rightarrow q$ com hipótese falsa não é falsa — na verdade, só existe um caso em que $p\Rightarrow q$ é falsa: quando $p$ é V e $q$ é F.`,
            },
            {
              label: r`Verdadeira, porque a hipótese é falsa (e a conclusão até é verdadeira)`,
              correct: true,
              feedback: r`Exato! Temos $\text{F}\Rightarrow\text{V}$, que pela tabela-verdade resulta em V. A implicação só falha na linha $\text{V}\Rightarrow\text{F}$.`,
            },
            {
              label: r`Indeterminada, porque envolve uma conta errada`,
              feedback: r`Toda proposição matemática bem formulada tem valor V ou F, mesmo quando contém uma igualdade ou desigualdade falsa.`,
            },
          ],
        },
      ],
    },
    {
      id: "implicacao",
      title: "Implicação, recíproca e contrapositiva",
      blocks: [
        {
          type: "text",
          text: r`Em uma implicação $p\Rightarrow q$, chamamos $p$ de **hipótese** e $q$ de **tese** (ou conclusão). A partir dela, podemos formar frases parecidas trocando ou negando suas partes — mas apenas uma delas mantém o mesmo sentido lógico da original.`,
        },
        {
          type: "list",
          items: [
            r`**Recíproca** de $p\Rightarrow q$: é $q\Rightarrow p$ (inverte a seta). **Não** é equivalente à original: *"se é quadrado, então é retângulo"* é verdadeira; já a recíproca, *"se é retângulo, então é quadrado"*, é falsa.`,
            r`**Contrapositiva** de $p\Rightarrow q$: é $\neg q\Rightarrow\neg p$ (inverte a seta **e** nega as duas partes). Ela é **logicamente equivalente** à original — provar uma é provar a outra.`,
            r`**Condição suficiente vs. necessária:** em $p\Rightarrow q$, $p$ é **condição suficiente** para $q$ (basta acontecer $p$ para garantir $q$), enquanto $q$ é **condição necessária** para $p$ (se $q$ não acontecer, $p$ não pode ter acontecido).`,
          ],
        },
        {
          type: "intuition",
          title: "Macete para nunca trocar 'suficiente' e 'necessária'",
          text: r`Pense na frase verdadeira: *"Se você nasceu em Seropédica ($p$), então nasceu no estado do RJ ($q$)"*. Nascer em Seropédica **basta** (é **suficiente**) para garantir que você nasceu no RJ, mas não é obrigatório (você poderia ter nascido em Niterói). Já nascer no RJ é **obrigatório** (é **necessário**) para ter nascido em Seropédica, embora não baste sozinho.`,
        },
        {
          type: "compare",
          title: "O que equivale a p ⇒ q vs. O que NÃO equivale",
          left: {
            label: "Equivalente a p ⇒ q (mesma tabela-verdade)",
            tone: "good",
            items: [
              r`**Contrapositiva:** $\neg q \Rightarrow \neg p$. Se uma é V, a outra também é V.`,
              r`**Forma disjuntiva:** $\neg p \vee q$. Dizer *"se $p$, então $q$"* é o mesmo que *"ou $p$ falha, ou $q$ vale"*.`,
            ],
          },
          right: {
            label: "NÃO equivalente (armadilha de prova)",
            tone: "bad",
            items: [
              r`**Recíproca:** $q \Rightarrow p$. Só equivale se valer $p\Leftrightarrow q$.`,
              r`**Inversa (negação dos dois lados):** $\neg p \Rightarrow \neg q$. Ela equivale à recíproca, não à original!`,
            ],
          },
        },
        {
          type: "formula",
          title: "Negações (leis de De Morgan e negação da implicação)",
          text: r`$$\neg(p\wedge q)\equiv\neg p\vee\neg q\qquad\neg(p\vee q)\equiv\neg p\wedge\neg q\qquad\neg(p\Rightarrow q)\equiv p\wedge\neg q$$`,
        },
        {
          type: "text",
          text: r`Observe por que essas três fórmulas funcionam: negar *"gosto de matemática **e** física"* significa que pelo menos uma falha (*"não gosto de matemática **ou** não gosto de física"*), então o **e** vira **ou** e vice-versa. Já para negar a implicação *"se $p$, então $q$"*, você não escreve outra implicação: você exibe o caso que a derruba, isto é, **$p$ é verdadeira e $q$ é falsa** ($p\wedge\neg q$).`,
        },
        {
          type: "warning",
          text: r`Erro clássico de prova: negar *"se $p$, então $q$"* escrevendo *"se $\neg p$, então $\neg q$"* ou *"se $p$, então $\neg q$"*. A negação de uma implicação **não tem "se... então"** — é uma conjunção: $p\wedge\neg q$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Recíproca, contrapositiva e negação na prática",
          open: true,
          statement: r`Considere a afirmação verdadeira sobre números reais: *"Se $x > 3$, então $x^2 > 9$"*. Escreva sua **recíproca**, sua **contrapositiva** e sua **negação**, dizendo quais são verdadeiras.`,
          understand: r`Primeiro identificamos quem é $p$ e quem é $q$: aqui $p$ é "$x > 3$" e $q$ é "$x^2 > 9$". Depois aplicamos cada fórmula com cuidado nos sinais das desigualdades (lembrando que a negação de $>$ é $\le$).`,
          steps: [
            r`**Recíproca ($q\Rightarrow p$):** trocamos a ordem. Fica *"Se $x^2 > 9$, então $x > 3$"*. É **falsa**, pois para $x = -4$ temos $(-4)^2 = 16 > 9$, mas $-4 \le 3$.`,
            r`**Contrapositiva ($\neg q\Rightarrow\neg p$):** invertemos e negamos os dois lados. Como $\neg(x^2 > 9)$ é $x^2 \le 9$ e $\neg(x > 3)$ é $x \le 3$, fica *"Se $x^2 \le 9$, então $x \le 3$"*. É **verdadeira**, pois equivale à original.`,
            r`**Negação ($\neg(p\Rightarrow q)\equiv p\wedge\neg q$):** mantemos $p$ e negamos $q$, ligando com **"e"**. Fica *"$x > 3$ e $x^2 \le 9$"* (ou *"existe $x > 3$ tal que $x^2 \le 9$"*). Como a frase original é verdadeira, sua negação é **falsa**.`,
          ],
          answer: r`Recíproca: "Se $x^2>9$, então $x>3$" (F). Contrapositiva: "Se $x^2\le9$, então $x\le3$" (V). Negação: "$x>3$ e $x^2\le9$" (F).`,
          pitfalls: [
            r`Achar que a negação de $x > 3$ é $x < 3$: você esquece o caso $x = 3$! A negação correta de $>$ é $\le$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual é a negação correta da frase "Se o aluno estudou, então passou na prova"?`,
          options: [
            {
              label: r`"Se o aluno não estudou, então não passou na prova"`,
              feedback: r`Essa é a inversa ($\neg p\Rightarrow\neg q$), que nem sequer nega a original (ambas podem ser verdadeiras ao mesmo tempo).`,
            },
            {
              label: r`"O aluno estudou e não passou na prova"`,
              correct: true,
              feedback: r`Perfeito! Negar $p\Rightarrow q$ é mostrar que a promessa falhou: $p$ aconteceu ($p$ V) e $q$ não aconteceu ($\neg q$ V), ou seja, $p\wedge\neg q$.`,
            },
            {
              label: r`"Se o aluno estudou, então não passou na prova"`,
              feedback: r`A negação de uma implicação não é outra implicação! Se o aluno não tiver estudado, essa frase seria V junto com a original.`,
            },
          ],
        },
      ],
    },
    {
      id: "quantificadores",
      title: "Quantificadores",
      blocks: [
        {
          type: "text",
          text: r`Em matemática, quase nunca falamos de um número isolado: falamos de **todos** os elementos de um conjunto ou da **existência** de pelo menos um deles. Para isso servem os dois quantificadores: $\forall x$ (*"para todo $x$"* ou *"para qualquer $x$"*) e $\exists x$ (*"existe pelo menos um $x$"*).`,
        },
        {
          type: "formula",
          title: "Negação de quantificadores",
          text: r`$$\neg\big(\forall x,\ P(x)\big)\equiv\exists x,\ \neg P(x)\qquad\neg\big(\exists x,\ P(x)\big)\equiv\forall x,\ \neg P(x)$$`,
        },
        {
          type: "intuition",
          title: "Por que um único contraexemplo derruba o 'para todo'?",
          text: r`Se alguém afirma *"Todo número primo é ímpar"*, você não precisa provar que nenhum primo é ímpar para desmentir a frase — basta apontar **um único caso** em que ela falha (o número $2$, que é primo e par). Por outro lado, para desmentir *"Existe um número real cujo quadrado é negativo"*, você precisa garantir que **todos** os reais têm quadrado não negativo ($\forall x\in\mathbb R,\ x^2\ge0$).`,
        },
        {
          type: "recipe",
          title: "Roteiro para negar frases com vários quantificadores",
          steps: [
            r`Percorra os quantificadores da esquerda para a direita trocando cada $\forall$ por $\exists$ e cada $\exists$ por $\forall$.`,
            r`**Não negue as restrições de domínio** junto ao quantificador: "para todo $\varepsilon > 0$" vira "existe $\varepsilon > 0$" (e **não** $\varepsilon \le 0$), pois o universo do $\varepsilon$ continua sendo os positivos.`,
            r`Chegando à afirmação final (o "miolo" depois de *tal que*), negue-a usando De Morgan ou $\neg(p\Rightarrow q)\equiv p\wedge\neg q$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Negando a definição de limite",
          open: true,
          statement: r`Negue: "para todo $\varepsilon>0$ existe $\delta>0$ tal que, para todo $x$, $|x|<\delta\Rightarrow|f(x)|<\varepsilon$".`,
          understand: r`Essa é a estrutura exata da definição de $\lim_{x\to 0}f(x)=0$ (sem excluir $x=0$). Negá-la é o que se faz para escrever o que significa o limite **não** ser zero. Vamos aplicar o roteiro da esquerda para a direita.`,
          steps: [
            r`**Troque os quantificadores mantendo os domínios:** "para todo $\varepsilon>0$" vira *"existe $\varepsilon>0$"*; "existe $\delta>0$" vira *"para todo $\delta>0$"*; "para todo $x$" vira *"existe $x$"*.`,
            r`**Negue a implicação final** $|x|<\delta\Rightarrow|f(x)|<\varepsilon$: usando $\neg(p\Rightarrow q)\equiv p\wedge\neg q$, mantemos a hipótese $|x|<\delta$ e negamos a conclusão $|f(x)|<\varepsilon$, que vira $|f(x)|\ge\varepsilon$.`,
            r`**Junte tudo em uma frase coerente:** *"Existe $\varepsilon>0$ tal que, para todo $\delta>0$, existe $x$ com $|x|<\delta$ e $|f(x)|\ge\varepsilon$"*.`,
          ],
          answer: r`Existe $\varepsilon>0$ tal que, para todo $\delta>0$, existe $x$ com $|x|<\delta$ e $|f(x)|\ge\varepsilon$`,
          pitfalls: [
            r`Trocar $\varepsilon > 0$ por $\varepsilon \le 0$ ao negar: a restrição $>0$ define o conjunto onde $\varepsilon$ mora, não é a propriedade testada.`,
            r`Esquecer de transformar $\Rightarrow$ em **"e"** ($\wedge$) no final.`,
          ],
          takeaway: r`É exatamente assim que se mostra que um limite **não** vale: encontra-se um $\varepsilon>0$ ruim que nenhuma janela $\delta>0$ consegue segurar.`,
        },
        {
          type: "compare",
          title: "A ordem dos quantificadores muda tudo",
          left: {
            label: "∀x ∈ ℝ, ∃y ∈ ℝ tal que y > x (Verdadeira)",
            tone: "good",
            items: [
              r`Primeiro alguém fixa qualquer $x$, e **depois** você escolhe $y$ (que pode depender de $x$).`,
              r`Basta tomar $y = x + 1$: seja qual for $x$, $x + 1 > x$ é sempre verdade.`,
            ],
          },
          right: {
            label: "∃y ∈ ℝ tal que ∀x ∈ ℝ, y > x (Falsa)",
            tone: "bad",
            items: [
              r`Exige que você escolha **um único $y$ fixo antes** de conhecer $x$, e esse $y$ vença todos os reais.`,
              r`É falsa: para qualquer $y$ que você escolher, basta tomar $x = y$ (ou $x = y + 1$) para falhar.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Nunca troque a ordem de $\forall$ e $\exists$ achando que dá no mesmo! Na definição de limite, o $\delta$ aparece **depois** do $\varepsilon$ ($\forall\varepsilon>0\ \exists\delta>0$) justamente porque $\delta$ pode depender do $\varepsilon$ escolhido.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a negação da afirmação: "Existe um número inteiro $n$ tal que $n^2 = 5$"?`,
          options: [
            {
              label: r`"Existe um número inteiro $n$ tal que $n^2 \ne 5$"`,
              feedback: r`Cuidado: essa frase também é verdadeira (ex.: $n=1$), mas não nega a original! Para negar "existe um $n$ com propriedade $P$", você precisa dizer que nenhum $n$ tem a propriedade $P$.`,
            },
            {
              label: r`"Para todo número inteiro $n$, $n^2 \ne 5$"`,
              correct: true,
              feedback: r`Isso mesmo! O quantificador $\exists$ vira $\forall$, o domínio ("número inteiro $n$") se mantém e $n^2 = 5$ é negado para $n^2 \ne 5$.`,
            },
            {
              label: r`"Para todo número real $n$, $n^2 \ne 5$"`,
              feedback: r`Atenção ao universo: a frase original fala apenas de números inteiros, não podemos ampliar para os reais ao negar (até porque $\sqrt{5}$ é real e tem quadrado $5$).`,
            },
          ],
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
