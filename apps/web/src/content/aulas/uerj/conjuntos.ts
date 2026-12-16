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
      id: "por-que-conjuntos",
      title: "Por que estudar conjuntos antes de tudo?",
      blocks: [
        {
          type: "text",
          text: r`Na Matemática — e principalmente quando você chega a funções, inequações, Cálculo e problemas interpretativos como os da UERJ — quase tudo começa definindo **onde** as contas valem. Um conjunto é a forma exata de dizer com quais objetos ou números estamos trabalhando. Sem essa linguagem, fica impossível escrever o domínio de uma função, dar a resposta de uma inequação ou organizar quantas pessoas cumprem duas condições ao mesmo tempo.`,
        },
        {
          type: "intuition",
          title: "Pense em conjuntos como caixas com etiqueta",
          text: r`Em vez de listar caso por caso ("o $1$ serve, o $2$ também, o $3$ também..."), você cria uma caixa com uma regra clara do que pode entrar nela. A partir daí, consegue juntar duas caixas, separar o que há em comum entre elas ou olhar só para o que ficou de fora.`,
        },
        {
          type: "recipe",
          title: "O que você vai dominar nesta aula",
          steps: [
            r`**Descrever conjuntos:** escrever por listagem ou por propriedade e nunca confundir elemento ($\in$) com subconjunto ($\subset$).`,
            r`**Operar e contar:** fazer união, interseção, diferença e complementar, além de contar elementos sem duplicar ninguém.`,
            r`**Classificar números:** reconhecer $\mathbb N$, $\mathbb Z$, $\mathbb Q$, irracionais e $\mathbb R$.`,
            r`**Trabalhar com intervalos:** ler colchetes e parênteses na reta real e resolver uniões, interseções e complementares sem errar as pontas.`,
          ],
        },
      ],
    },
    {
      id: "notacao",
      title: "O que é um conjunto",
      blocks: [
        {
          type: "text",
          text: r`Um **conjunto** é uma coleção bem definida de objetos, chamados **elementos**. Costumamos usar letras maiúsculas ($A, B, C$) para nomear conjuntos e minúsculas ($x, a, b$) para os elementos. Para dizer que $x$ faz parte de $A$, escrevemos $x\in A$ (*"$x$ pertence a $A$"*); para dizer que não faz parte, escrevemos $x\notin A$.`,
        },
        {
          type: "text",
          text: r`Existem duas formas de apresentar um conjunto:
- **Por listagem (extensão):** escrevemos os elementos entre chaves, como $A=\{1,2,3\}$. É ótima para conjuntos pequenos ou com padrão óbvio.
- **Por propriedade (compreensão):** damos a regra que seleciona os elementos, na forma $\{x\in U \mid \text{condição}\}$. A barra vertical $\mid$ se lê *"tal que"*. Por exemplo, $A=\{x\in\mathbb Z\mid 0<x<4\}$ significa *"todos os inteiros $x$ tais que $0<x<4$"* — que descreve exatamente o mesmo $\{1,2,3\}$.`,
        },
        {
          type: "intuition",
          title: "Conjunto não tem fila nem repetição",
          text: r`Pense num conjunto como uma lista de presença, não como uma fila em ordem de chegada. Trocar a ordem não cria outro conjunto ($\{1,2\}=\{2,1\}$) e repetir um nome também não muda nada ($\{1,2,1,2\}=\{1,2\}$): o que importa é apenas **quem está dentro** e **quem está fora**.`,
        },
        {
          type: "formula",
          title: "Vazio, subconjunto, igualdade e número de subconjuntos",
          text: r`$$\varnothing=\{\}\qquad\qquad A\subset B\iff (\text{todo }x\in A\text{ também está em }B)$$
- **Conjunto vazio ($\varnothing$):** é o conjunto sem nenhum elemento. Cuidado: $\{\varnothing\}$ **não** é vazio — é um conjunto que tem um elemento dentro (o próprio $\varnothing$).
- **Subconjunto ($A\subset B$):** significa "$A$ está contido em $B$". Todo conjunto contém o vazio ($\varnothing\subset A$) e a si mesmo ($A\subset A$).
- **Igualdade ($A=B$):** acontece quando $A\subset B$ e $B\subset A$ ao mesmo tempo.
- **Quantos subconjuntos existem?** Se $A$ tem $n$ elementos, ele possui exatamente $2^n$ subconjuntos (pois, ao montar um subconjunto, cada um dos $n$ elementos tem $2$ opções: entrar ou ficar de fora).`,
        },
        {
          type: "compare",
          title: "Pertence (∈) vs. Está contido (⊂)",
          left: {
            label: "Use ∈ (elemento → conjunto)",
            tone: "good",
            items: [
              r`Liga um **item listado** ao conjunto que o contém.`,
              r`Com $A=\{1,2\}$: $1\in A$ e $2\in A$ são verdadeiras.`,
              r`Com $A=\{1,2\}$: $3\notin A$ (não pertence).`,
            ],
          },
          right: {
            label: "Use ⊂ (conjunto → conjunto)",
            tone: "bad",
            items: [
              r`Liga uma **subcoleção** (entre chaves!) ao conjunto maior.`,
              r`Com $A=\{1,2\}$: $\{1\}\subset A$ é verdadeira, mas **$1\subset A$ é erro!**`,
              r`$\{1,2\}\subset A$ é verdadeira, mas $\{1,2\}\in A$ é falsa (pois $\{1,2\}$ não aparece como item listado dentro de $A$).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Essa é uma das pegadinhas mais clássicas de prova: antes de julgar se algo é verdadeiro, olhe para o lado esquerdo. Se for um elemento puro de $A$, o símbolo é $\in$. Se for um conjunto montado com elementos de $A$ (entre chaves, ou $\varnothing$), o símbolo é $\subset$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Listando por propriedade, subconjuntos e ∈ vs. ⊂",
          open: true,
          statement: r`Seja $A=\{x\in\mathbb Z\mid -1\le x<3\}$. Escreva $A$ listando seus elementos, diga quantos subconjuntos ele tem e julgue as afirmações: (a) $0\in A$, (b) $\{0,1\}\subset A$, (c) $2\subset A$ e (d) $3\in A$.`,
          understand: r`Precisamos aplicar dois filtros para descobrir os elementos de $A$: o número deve ser inteiro ($\mathbb Z$) e satisfazer $-1\le x<3$. Depois, usamos $2^n$ para contar os subconjuntos e verificamos os tipos em cada afirmação.`,
          steps: [
            r`**Liste os inteiros de $-1$ até antes de $3$:** o sinal $\le$ inclui o $-1$, enquanto o sinal $<$ deixa o $3$ de fora. Os inteiros entre eles são $-1, 0, 1, 2$. Portanto, $$A=\{-1,0,1,2\}.$$`,
            r`**Conte os subconjuntos:** como $A$ tem $n=4$ elementos, o total de subconjuntos é $$2^4=16$$ (incluindo $\varnothing$ e o próprio $A$).`,
            r`**Julgue item por item:**
- (a) $0\in A$ é **verdadeira**, pois $0$ é um dos elementos de $A$.
- (b) $\{0,1\}\subset A$ é **verdadeira**, porque tanto $0$ quanto $1$ pertencem a $A$.
- (c) $2\subset A$ é **falsa**: $2$ é um elemento, não um conjunto. O correto seria $2\in A$ ou $\{2\}\subset A$.
- (d) $3\in A$ é **falsa**, porque a condição $x<3$ exclui o extremo $3$.`,
          ],
          answer: r`$A=\{-1,0,1,2\}$, tem $16$ subconjuntos; (a) V, (b) V, (c) F, (d) F`,
          pitfalls: [
            r`Esquecer os negativos quando o conjunto universo é $\mathbb Z$ (se fosse $\mathbb N$, começaria em $0$).`,
            r`Incluir o $3$ por desatenção ao símbolo estrito $<$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Dado $A=\{2,4,6\}$, qual afirmação está escrita corretamente?`,
          options: [
            {
              label: r`$2\subset A$`,
              feedback: r`$2$ é um elemento de $A$, e o símbolo $\subset$ só liga conjunto com conjunto. O correto seria $2\in A$ ou $\{2\}\subset A$.`,
            },
            {
              label: r`$\{2,4\}\subset A$`,
              correct: true,
              feedback: r`Exato! $\{2,4\}$ é um conjunto formado por elementos que estão todos em $A$, então a relação correta é de inclusão ($\subset$).`,
            },
            {
              label: r`$\{4\}\in A$`,
              feedback: r`Quase lá, mas dentro das chaves de $A$ estão os números $2$, $4$ e $6$ — não o conjunto $\{4\}$. Portanto, $\{4\}\subset A$, mas $\{4\}\notin A$.`,
            },
          ],
        },
      ],
    },
    {
      id: "operacoes",
      title: "Operações entre conjuntos",
      blocks: [
        {
          type: "text",
          text: r`Assim como somamos ou subtraímos números, também combinamos conjuntos para responder perguntas como *"quem faz pelo menos uma dessas provas?"*, *"quem está nas duas turmas?"* ou *"quem ficou de fora?"*. Fazemos isso com quatro operações fundamentais.`,
        },
        {
          type: "formula",
          title: "As quatro operações",
          text: r`$$A\cup B=\{x\mid x\in A\ \text{ou}\ x\in B\}\qquad A\cap B=\{x\mid x\in A\ \text{e}\ x\in B\}$$ $$A-B=\{x\mid x\in A\ \text{e}\ x\notin B\}\qquad A^c=U-A$$
Aqui, $U$ é o **conjunto universo** (o total de casos em estudo — em Cálculo quase sempre $\mathbb R$, e em pesquisas costuma ser o total de entrevistados). Quando $A\cap B=\varnothing$, dizemos que $A$ e $B$ são **disjuntos** (não têm nada em comum).`,
        },
        {
          type: "intuition",
          title: "Traduzindo para o português do dia a dia",
          text: r`- **União ($A\cup B$):** é o **"ou"** inclusivo — junta todo mundo que está em $A$, em $B$, ou nos dois (sem repetir).
- **Interseção ($A\cap B$):** é o **"e"** exigente — só entra quem está nos dois conjuntos ao mesmo tempo.
- **Diferença ($A-B$):** comece com $A$ e arranque tudo o que também pertence a $B$. Atenção: a ordem importa ($A-B$ em geral é diferente de $B-A$).
- **Complementar ($A^c$):** é tudo o que falta no universo $U$ para completar $A$ (também aparece escrito como $\overline{A}$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Aplicando as quatro operações",
          open: true,
          statement: r`Com $A=\{1,2,3,4\}$ e $B=\{3,4,5,6\}$ dentro do universo $U=\{1,2,3,4,5,6,7\}$, determine $A\cup B$, $A\cap B$, $A-B$, $B-A$ e $A^c$.`,
          understand: r`Repare primeiro no que $A$ e $B$ têm em comum: os elementos $3$ e $4$. Eles serão a interseção e também exatamente o que precisaremos remover nas diferenças.`,
          steps: [
            r`**União ($A\cup B$):** juntamos todos os elementos que aparecem em $A$ ou em $B$, escrevendo $3$ e $4$ uma única vez: $\{1,2,3,4,5,6\}$.`,
            r`**Interseção ($A\cap B$):** ficamos apenas com os elementos repetidos nos dois conjuntos: $\{3,4\}$.`,
            r`**Diferença $A-B$:** partimos de $A=\{1,2,3,4\}$ e tiramos os elementos que pertencem a $B$ (isto é, $3$ e $4$): sobra $\{1,2\}$.`,
            r`**Diferença $B-A$:** partimos de $B=\{3,4,5,6\}$ e tiramos os elementos que pertencem a $A$ ($3$ e $4$): sobra $\{5,6\}$.`,
            r`**Complementar $A^c=U-A$:** olhamos para $U=\{1,2,3,4,5,6,7\}$ e tiramos todo mundo que está em $A$: sobra $\{5,6,7\}$.`,
          ],
          answer: r`$A\cup B=\{1,2,3,4,5,6\}$, $A\cap B=\{3,4\}$, $A-B=\{1,2\}$, $B-A=\{5,6\}$ e $A^c=\{5,6,7\}$`,
        },
        {
          type: "text",
          text: r`Em questões contextualizadas (como as de vestibulares), muitas vezes não sabemos *quais* são os elementos, mas apenas *quantos* elementos existem em cada conjunto. Para não errar a contagem da união, usamos o **Princípio da Inclusão-Exclusão**.`,
        },
        {
          type: "formula",
          title: "Quantos elementos tem a união",
          text: r`$$n(A\cup B)=n(A)+n(B)-n(A\cap B)$$
Onde $n(X)$ representa a quantidade de elementos de $X$. Se $A$ e $B$ forem disjuntos, $n(A\cap B)=0$, e a conta vira apenas $n(A)+n(B)$.`,
        },
        {
          type: "intuition",
          title: "Por que subtrair n(A∩B)?",
          text: r`Imagine que você somou a lista de inscritos em Cálculo com a lista de inscritos em Física. Quem faz as duas matérias está nas **duas** listas, então foi contado duas vezes! Subtrair $n(A\cap B)$ retira exatamente essa cópia extra.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Pesquisa com duas opções",
          open: true,
          statement: r`Numa pesquisa com $50$ estudantes, $30$ gostam de Matemática, $24$ gostam de Física e $10$ gostam das duas. Quantos gostam de pelo menos uma? E quantos não gostam de nenhuma?`,
          understand: r`"Pelo menos uma" significa gostar de Matemática **ou** Física (inclusive ambas), que é exatamente a união $M\cup F$. Quem não gosta de nenhuma forma o complementar $(M\cup F)^c$ dentro dos $50$ entrevistados.`,
          steps: [
            r`**Calcule a união pelo Princípio da Inclusão-Exclusão:** $$n(M\cup F)=n(M)+n(F)-n(M\cap F)=30+24-10=44.$$ Portanto, $44$ estudantes gostam de pelo menos uma das duas matérias.`,
            r`**Conferindo por regiões separadas (diagrama):** quem gosta *só* de Matemática são $30-10=20$; quem gosta *só* de Física são $24-10=14$. Somando as três fatias sem sobreposição ($20\text{ só Mat}+10\text{ ambas}+14\text{ só Fís}$), obtemos os mesmos $44$.`,
            r`**Ache quem não gosta de nenhuma:** subtraímos do universo de $50$ estudantes: $$50-44=6.$$`,
          ],
          answer: r`$44$ gostam de pelo menos uma e $6$ não gostam de nenhuma`,
          pitfalls: [
            r`Somar $30+24=54$ e ignorar que passou do total da pesquisa ($50$), esquecendo de descontar os $10$ da interseção.`,
          ],
          takeaway: r`Em qualquer problema de pesquisa, a interseção entra no meio primeiro: depois basta subtrair para achar quem faz "só $A$" e "só $B$".`,
        },
        {
          type: "checkpoint",
          question: r`Sabendo que $n(A)=12$, $n(B)=9$ e $n(A\cup B)=17$, quanto vale $n(A\cap B)$?`,
          options: [
            {
              label: r`$4$`,
              correct: true,
              feedback: r`Isso! Substituindo em $n(A\cup B)=n(A)+n(B)-n(A\cap B)$, vem $17=12+9-n(A\cap B)=21-n(A\cap B)$, logo $n(A\cap B)=21-17=4$.`,
            },
            {
              label: r`$3$`,
              feedback: r`Quase: $12+9=21$, e a diferença para $17$ é $21-17=4$ (não $3$).`,
            },
            {
              label: r`$21$`,
              feedback: r`$21$ é apenas a soma $n(A)+n(B)$. Como a união só tem $17$ elementos, esses $4$ que sobraram foram contados nos dois conjuntos — ou seja, estão na interseção.`,
            },
          ],
        },
      ],
    },
    {
      id: "numericos",
      title: "Conjuntos numéricos e intervalos",
      blocks: [
        {
          type: "text",
          text: r`Os números que usamos todos os dias se organizam em conjuntos encaixados uns dentro dos outros, construídos historicamente conforme precisávamos medir ou resolver novas equações.`,
        },
        {
          type: "formula",
          title: "Do menor para o maior",
          text: r`$$\mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R$$`,
        },
        {
          type: "list",
          items: [
            r`**Naturais ($\mathbb N=\{0,1,2,3,\dots\}$):** os números de contagem. Quando queremos excluir o zero, escrevemos $\mathbb N^*=\{1,2,3,\dots\}$ (o asterisco sempre remove o $0$).`,
            r`**Inteiros ($\mathbb Z=\{\dots,-2,-1,0,1,2,\dots\}$):** acrescentam os números negativos aos naturais.`,
            r`**Racionais ($\mathbb Q=\left\{\frac pq \mid p,q\in\mathbb Z,\ q\neq0\right\}$):** todo número que pode ser escrito como fração de inteiros. Isso inclui os inteiros (ex.: $-3=\frac{-3}{1}$), os decimais finitos (ex.: $0{,}5=\frac{1}{2}$) e **todas as dízimas periódicas** (ex.: $0{,}333\dots=\frac{1}{3}$).`,
            r`**Irracionais ($\mathbb R-\mathbb Q$):** números reais que **não** podem virar fração de inteiros (suas casas decimais são infinitas e nunca entram em repetição periódica), como $\sqrt2$, $\sqrt3$, $\pi$ e $e$.`,
            r`**Reais ($\mathbb R$):** a união dos racionais com os irracionais, $\mathbb R=\mathbb Q\cup(\mathbb R-\mathbb Q)$. Eles preenchem a reta numérica por completo, sem buracos.`,
          ],
        },
        {
          type: "compare",
          title: "Racionais (ℚ) vs. Irracionais (ℝ − ℚ)",
          left: {
            label: "Está em ℚ (vira fração p/q)",
            tone: "good",
            items: [
              r`Inteiros: $-5=\frac{-5}{1}$, $0=\frac{0}{1}$.`,
              r`Decimais exatos: $0{,}75=\frac{3}{4}$.`,
              r`Dízimas periódicas: $0{,}222\dots=\frac{2}{9}$, $0{,}999\dots=1$.`,
              r`Raízes exatas: $\sqrt{16}=4$.`,
            ],
          },
          right: {
            label: "É Irracional (não vira fração)",
            tone: "neutral",
            items: [
              r`Raízes não exatas: $\sqrt{2}\approx 1{,}41421\dots$, $\sqrt{5}$.`,
              r`Constantes: $\pi\approx 3{,}14159\dots$, $e\approx 2{,}71828\dots$`,
              r`Decimais infinitos sem período: $0{,}1010010001\dots$`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Cuidado com duas armadilhas clássicas: (1) $\mathbb Q$ e os irracionais são **disjuntos** — nenhum número é racional e irracional ao mesmo tempo; (2) $\pi$ **não** é igual a $3{,}14$ nem a $\frac{22}{7}$ (essas são apenas aproximações racionais), então $\pi$ continua sendo irracional!`,
        },
        {
          type: "text",
          text: r`Para trabalhar com subconjuntos contínuos de $\mathbb R$, listar elementos entre chaves é impossível (entre $1$ e $2$ já existem infinitos números reais). Por isso usamos a notação de **intervalos**, que marca apenas as duas pontas do trecho na reta.`,
        },
        {
          type: "formula",
          title: "Intervalos na reta real",
          text: r`$$[a,b]=\{x\in\mathbb R\mid a\le x\le b\}\qquad (a,b)=\{x\in\mathbb R\mid a<x<b\}\qquad [a,b)=\{x\in\mathbb R\mid a\le x<b\}$$ $$[a,+\infty)=\{x\in\mathbb R\mid x\ge a\}\qquad (-\infty,b)=\{x\in\mathbb R\mid x<b\}$$
**Regra das pontas:** colchete ($[$ ou $]$) quer dizer **fechado** (a ponta entra no conjunto). Parêntese ($($ ou $)$) — às vezes também escrito como colchete virado para fora, $]a,b[$ — quer dizer **aberto** (a ponta fica de fora). No $+\infty$ e no $-\infty$ é **sempre** parêntese, pois infinito não é um número real.`,
        },
        {
          type: "recipe",
          title: "Como operar com intervalos sem errar as pontas",
          steps: [
            r`**Alinhe duas retas** uma embaixo da outra e marque todos os números extremos em ordem crescente.`,
            r`**Desenhe cada intervalo** usando bolinha fechada ($\bullet$) para $[$ ou $]$ e bolinha aberta ($\circ$) para $($ ou $)$.`,
            r`**Para a interseção ($A\cap B$):** pegue só a faixa onde **os dois trechos se sobrepõem**. Na ponta, ela só fica fechada ($\bullet$) se estiver nos **dois** intervalos.`,
            r`**Para a união ($A\cup B$):** pegue tudo onde **pelo menos um trecho passa**. Se eles se sobrepõem (ou se encostam com pelo menos uma bolinha fechada), viram um intervalo contínuo único.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Interseção, união e complementar de intervalos",
          open: true,
          statement: r`Com $A=[-1,3)$ e $B=(0,5]$, ache $A\cap B$, $A\cup B$ e o complementar $A^c$ em $\mathbb R$.`,
          understand: r`Colocando os extremos em ordem ($-1 < 0 < 3 < 5$), vemos que o trecho de $A$ vai de $-1$ (fechado) a $3$ (aberto) e o de $B$ vai de $0$ (aberto) a $5$ (fechado). Como há sobreposição entre $0$ e $3$, basta analisar com cuidado se cada ponta entra ou não.`,
          steps: [
            r`**Interseção $A\cap B$:** os dois intervalos se sobrepõem entre $0$ e $3$. Testamos as pontas: $0$ está em $A$, mas **não** está em $B$ $\implies$ fica de fora (parêntese); $3$ está em $B$, mas **não** está em $A$ $\implies$ fica de fora (parêntese). Logo, $$A\cap B=(0,3).$$`,
            r`**União $A\cup B$:** como os dois se sobrepõem entre $0$ e $3$, não existe nenhum buraco entre $-1$ e $5$. O $-1$ entra porque está em $A$, e o $5$ entra porque está em $B$. Logo, $$A\cup B=[-1,5].$$`,
            r`**Complementar $A^c=\mathbb R-A$:** é tudo o que falta na reta fora de $[-1,3)$. À esquerda de $-1$, vem de $-\infty$ até $-1$ — como $-1$ já estava em $A$, ele **não** entra em $A^c$: $(-\infty,-1)$. À direita de $3$, vai de $3$ até $+\infty$ — como $3$ estava fora de $A$, ele **entra** em $A^c$: $[3,+\infty)$. Portanto, $$A^c=(-\infty,-1)\cup[3,+\infty).$$`,
          ],
          answer: r`$A\cap B=(0,3)$, $A\cup B=[-1,5]$ e $A^c=(-\infty,-1)\cup[3,+\infty)$`,
          pitfalls: [
            r`No complementar, manter a ponta igual à do conjunto original: se a ponta estava fechada em $A$, ela abre em $A^c$; se estava aberta em $A$, ela fecha em $A^c$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual é o resultado da interseção $[1,4)\cap(2,4]$?`,
          options: [
            {
              label: r`$(2,4)$`,
              correct: true,
              feedback: r`Perfeito! A faixa comum vai de $2$ a $4$. O $2$ fica de fora porque não pertence a $(2,4]$, e o $4$ também fica de fora porque não pertence a $[1,4)$.`,
            },
            {
              label: r`$[2,4]$`,
              feedback: r`Para uma ponta entrar na interseção, ela precisa estar nos DOIS intervalos ao mesmo tempo. Mas $2\notin(2,4]$ e $4\notin[1,4)$.`,
            },
            {
              label: r`$(2,4]$`,
              feedback: r`Cuidado com o $4$: ele está em $(2,4]$, mas o parêntese em $[1,4)$ mostra que ele NÃO está no primeiro intervalo, logo não entra na interseção.`,
            },
          ],
        },
        {
          type: "text",
          text: r`É exatamente assim que você vai escrever o **domínio** de uma função e o conjunto solução de uma inequação em Cálculo: quase sempre como um intervalo ou uma união de intervalos.`,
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
