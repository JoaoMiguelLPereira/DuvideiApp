import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

/** Aulas de circuitos escritas para a Física 2 da UFF. */

export const uffCircuitos1: Lesson = {
  slug: "circuitos-1",
  title: "Circuitos I",
  summary: "Associação de resistores, divisores de tensão e de corrente e medidores.",
  goals: [
    "Achar a resistência equivalente de associações em série, paralelo e mistas",
    "Usar divisores de tensão e de corrente",
    "Entender como ligar amperímetros e voltímetros",
  ],
  sections: [
    {
      id: "fundamentos-cc",
      title: "O que move a corrente: tensão, resistência e potência",
      blocks: [
        {
          type: "text",
          text: r`Antes de combinar dezenas de resistores, vale ter clara a imagem física do que está acontecendo dentro dos fios. A fonte cria uma **diferença de potencial** $V$ (tensão), que funciona como a "pressão elétrica" que empurra as cargas; a **corrente** $i$ mede quanta carga passa por segundo; e o **resistor** $R$ mede o quanto o componente freia essa passagem, transformando energia elétrica em calor.`,
        },
        {
          type: "formula",
          title: "Lei de Ohm e potência dissipada",
          text: r`$$V = R i, \qquad P = V i = i^2 R = \frac{V^2}{R}$$ Aqui, $V$ é medido em volts ($\text{V}$), $i$ em amperes ($\text{A}$), $R$ em ohms ($\Omega$) e a potência $P$ em watts ($\text{W}$).`,
        },
        {
          type: "intuition",
          title: "Qual fórmula de potência escolher na hora da conta?",
          text: r`As três formas de $P$ são equivalentes, mas cada uma brilha num caso: se vários resistores têm a **mesma corrente** (em série), use $P = i^2 R$ — o resistor **maior** dissipa mais potência. Se têm a **mesma tensão** (em paralelo), use $P = \dfrac{V^2}{R}$ — o resistor **menor** puxa mais corrente e dissipa mais potência!`,
        },
      ],
    },
    {
      id: "associacoes",
      title: "Associação de resistores",
      blocks: [
        {
          type: "text",
          text: r`Na prática, circuitos misturam vários resistores ligados entre si. A ideia da **resistência equivalente** $R_{eq}$ é substituir um bloco inteiro de resistores por um único resistor que exija da fonte exatamente a mesma corrente total.`,
        },
        {
          type: "intuition",
          title: "Um caminho estreito vs. vários desvios",
          text: r`Em **série**, só existe um caminho: toda carga é obrigada a vencer um obstáculo depois do outro, então a dificuldade total só aumenta ($R_{eq}$ fica **maior** que o maior resistor). Em **paralelo**, você abre pistas extras ligando os mesmos dois pontos: mesmo um caminho ruim ajuda a escoar carga, então a resistência total **cai** ($R_{eq}$ fica **menor** que o menor resistor).`,
        },
        {
          type: "formula",
          title: "Fórmulas de série e paralelo",
          text: r`**Série** (mesma corrente $i$ em todos): $$R_{eq} = R_1 + R_2 + \dots$$ **Paralelo** (mesma tensão $V$ em todos): $$\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$$ Dois atalhos que economizam tempo na prova: para **dois** resistores em paralelo, $R_{eq} = \dfrac{R_1 R_2}{R_1 + R_2}$ ("produto pela soma"); para **$n$ resistores iguais** $R$ em paralelo, $R_{eq} = \dfrac{R}{n}$.`,
        },
        {
          type: "compare",
          title: "Série vs. Paralelo: o que fica igual e o que se divide",
          left: {
            label: "Em série (mesmo ramo)",
            tone: "neutral",
            items: [
              r`**Corrente** é igual em todos os resistores ($i_1 = i_2 = i$).`,
              r`**Tensão** se divide: $V = V_1 + V_2 + \dots$`,
              r`$R_{eq}$ é sempre **maior** que o maior resistor do grupo.`,
            ],
          },
          right: {
            label: "Em paralelo (mesmos dois nós)",
            tone: "neutral",
            items: [
              r`**Tensão** é igual em todos os resistores ($V_1 = V_2 = V$).`,
              r`**Corrente** se divide: $i = i_1 + i_2 + \dots$`,
              r`$R_{eq}$ é sempre **menor** que o menor resistor do grupo.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como resolver associações mistas sem errar",
          steps: [
            r`Procure um par que esteja **puramente em série** (ligados ponta a ponta, sem nenhum fio derivando do meio) ou **puramente em paralelo** (conectados exatamente aos mesmos dois nós).`,
            r`Substitua esse bloquinho pelo seu $R_{eq}$ e **redesene** o circuito mais simples.`,
            r`Repita "de dentro para fora" até sobrar um único resistor equivalente na fonte e calcule a corrente total $I = V / R_{eq}$.`,
            r`Faça o caminho de volta abrindo os blocos para descobrir a tensão e a corrente em cada resistor original.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Circuito misto de dentro para fora",
          open: true,
          statement: r`Um resistor de $4$ Ω está em série com o paralelo de $6$ Ω e $3$ Ω, tudo ligado a uma fonte ideal de $12$ V. Ache a corrente em cada resistor.`,
          understand: r`Não podemos somar $4$ Ω com $6$ Ω direto porque o ponto entre eles se divide para o resistor de $3$ Ω. Primeiro reduzimos o paralelo interno, achamos a corrente total na fonte e depois voltamos abrindo o paralelo.`,
          steps: [
            r`**Resolva o paralelo mais interno ($6$ Ω e $3$ Ω):** usando produto pela soma, $$R_p = \frac{6 \cdot 3}{6 + 3} = \frac{18}{9} = 2\text{ }\Omega.$$`,
            r`**Combine com o resistor em série:** agora o circuito equivale a $4$ Ω em série com $R_p = 2$ Ω, logo $$R_{eq} = 4 + 2 = 6\text{ }\Omega.$$`,
            r`**Calcule a corrente total na fonte:** $$I = \frac{V}{R_{eq}} = \frac{12}{6} = 2\text{ A}.$$ Como o resistor de $4$ Ω está no ramo principal, passa por ele toda essa corrente: $I_4 = 2$ A.`,
            r`**Ache a tensão no bloco paralelo:** a queda de tensão no grupo paralelo vale $V_p = I \cdot R_p = 2 \cdot 2 = 4$ V. (Note que no de $4$ Ω ficam $2 \cdot 4 = 8$ V, e $8 + 4 = 12$ V fecham a fonte.)`,
            r`**Divida pelos resistores do paralelo:** como $6$ Ω e $3$ Ω estão sob a mesma tensão $V_p = 4$ V, $$I_6 = \frac{4}{6} = \frac{2}{3}\text{ A}, \qquad I_3 = \frac{4}{3}\text{ A}.$$ Conferindo pela soma: $\frac{2}{3} + \frac{4}{3} = 2$ A.`,
          ],
          answer: r`$2$ A no de $4$ Ω; $\frac{2}{3}$ A no de $6$ Ω; $\frac{4}{3}$ A no de $3$ Ω`,
          pitfalls: [
            r`Somar $4 + 6 = 10$ Ω logo no começo: entre o de $4$ Ω e o de $6$ Ω há uma bifurcação para o de $3$ Ω, então eles **não** estão em série.`,
          ],
          takeaway: r`Reduza o circuito de dentro para fora até achar a corrente da fonte; depois volte um passo de cada vez usando $V = iR$.`,
        },
        {
          type: "checkpoint",
          question: r`Se você ligar um resistor de $100$ Ω em paralelo com um resistor de $1$ Ω, quanto vai valer aproximadamente a resistência equivalente?`,
          options: [
            {
              label: r`Cerca de $50{,}5$ Ω (a média dos dois)`,
              feedback: r`Isso aconteceria se a resistência ficasse entre as duas, mas em paralelo a corrente ganha mais um caminho de passagem, então a resistência total sempre cai abaixo da menor.`,
            },
            {
              label: r`Um pouco menor que $1$ Ω`,
              correct: true,
              feedback: r`Exato! Pela fórmula $\frac{100 \cdot 1}{100 + 1} = \frac{100}{101} \approx 0{,}99$ Ω. Como quase toda a corrente passa pelo caminho fácil de $1$ Ω, $R_{eq}$ fica sempre menor que a menor resistência.`,
            },
            {
              label: r`$101$ Ω`,
              feedback: r`$101$ Ω seria a associação em **série** ($100 + 1$). Em paralelo, somamos os inversos ($\frac{1}{R_{eq}} = \frac{1}{100} + \frac{1}{1}$).`,
            },
          ],
        },
      ],
    },
    {
      id: "divisores",
      title: "Divisores e medidores",
      blocks: [
        {
          type: "text",
          text: r`Muitas vezes você só precisa saber que fração da tensão ou da corrente vai para um resistor específico, sem calcular o circuito inteiro passo a passo. Os **divisores** dão essa resposta direta — e também explicam como amperímetros, voltímetros e fontes reais afetam o circuito.`,
        },
        {
          type: "formula",
          title: "Divisores de tensão e de corrente",
          text: r`**Divisor de tensão** (dois resistores em série sob tensão total $V$): $$V_1 = V\frac{R_1}{R_1 + R_2}, \qquad V_2 = V\frac{R_2}{R_1 + R_2}$$ **Divisor de corrente** (dois resistores em paralelo recebendo corrente total $I$): $$I_1 = I\frac{R_2}{R_1 + R_2}, \qquad I_2 = I\frac{R_1}{R_1 + R_2}$$`,
        },
        {
          type: "intuition",
          title: "Por que as frações parecem trocadas entre os dois divisores?",
          text: r`Em **série**, passa a mesma corrente nos dois: quem oferece mais resistência ($R_1$) precisa de uma fatia **maior** da tensão ($V_1 \propto R_1$). Já em **paralelo**, a tensão é igual: a corrente prefere o caminho mais livre, então o resistor **menor** leva a corrente **maior** — é por isso que na fórmula de $I_1$ aparece $R_2$ no numerador!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Fonte real como divisor de tensão",
          open: true,
          statement: r`Uma bateria tem força eletromotriz $\varepsilon = 12$ V e resistência interna $r = 1$ Ω. Ela alimenta um resistor externo $R = 5$ Ω. Calcule a corrente no circuito e a tensão nos terminais da bateria.`,
          understand: r`Uma bateria real equivale a uma fonte ideal $\varepsilon$ em série com sua resistência interna $r$. Assim, $r$ e $R$ formam um divisor de tensão: parte dos $12$ V fica "presa" dentro da própria bateria.`,
          steps: [
            r`**Some as resistências da malha:** $R$ e $r$ estão em série, então $R_{total} = R + r = 5 + 1 = 6$ Ω.`,
            r`**Ache a corrente:** $$I = \frac{\varepsilon}{R + r} = \frac{12}{6} = 2\text{ A}.$$`,
            r`**Calcule a tensão nos terminais:** descontando a queda interna $Ir$, temos $$V = \varepsilon - Ir = 12 - 2 \cdot 1 = 10\text{ V}.$$ (Pelo divisor de tensão direto: $V = 12 \cdot \frac{5}{5 + 1} = 10$ V.)`,
          ],
          answer: r`$I = 2$ A e $V = 10$ V nos terminais`,
          takeaway: r`A fem $\varepsilon$ é a tensão "em aberto" (quando $I = 0$). Assim que o circuito puxa corrente, a tensão nos terminais cai para $V = \varepsilon - Ir$.`,
        },
        {
          type: "compare",
          title: "Como ligar amperímetro e voltímetro sem distorcer a medida",
          left: {
            label: "Amperímetro (mede corrente)",
            tone: "neutral",
            items: [
              r`Ligado **em série** no ramo medido, para que toda a corrente passe por ele.`,
              r`Resistência interna ideal: **quase zero** ($R_A \approx 0$), para não diminuir a corrente que quer medir.`,
              r`Cuidado: se ligado em paralelo com uma fonte, provoca um **curto-circuito**!`,
            ],
          },
          right: {
            label: "Voltímetro (mede tensão)",
            tone: "neutral",
            items: [
              r`Ligado **em paralelo** com o trecho medido, para sentir a mesma diferença de potencial.`,
              r`Resistência interna ideal: **enorme** ($R_V \to \infty$), para não desviar corrente do circuito.`,
              r`Se $R_V$ for comparável ao resistor medido, ele altera o circuito e lê um valor menor que o real.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Em provas, um **voltímetro real** (com $R_V$ finita) não é invisível: ao colocá-lo em paralelo com um resistor $R$, a resistência daquele trecho cai para $R \parallel R_V < R$. Como o trecho ficou com menos resistência, o divisor de tensão entrega menos tensão para ele — logo, o voltímetro "rouba" corrente e marca **menos** que a tensão original. Além disso, lembre-se da **fonte real**: $V = \varepsilon - Ir$, sempre menor que $\varepsilon$ quando há corrente saindo do polo $+$.`,
        },
        {
          type: "checkpoint",
          question: r`Um divisor tem dois resistores de $10$ kΩ em série ligados a $20$ V (cada um deveria ficar com $10$ V). Se você encostar um voltímetro real de resistência interna $10$ kΩ em paralelo com um deles, quanto o voltímetro vai marcar?`,
          options: [
            {
              label: r`Exatamente $10$ V`,
              feedback: r`Só marcaria $10$ V se o voltímetro fosse ideal ($R_V \to \infty$). Com $R_V = 10$ kΩ, ele altera o paralelo do trecho.`,
            },
            {
              label: r`Cerca de $6{,}7$ V (menos que $10$ V)`,
              correct: true,
              feedback: r`Isso mesmo! O voltímetro em paralelo com o resistor de $10$ kΩ reduz aquele trecho para $10 \parallel 10 = 5$ kΩ. Pelo divisor de tensão, $V = 20 \cdot \frac{5}{10 + 5} = \frac{20}{3} \approx 6{,}7$ V.`,
            },
            {
              label: r`Cerca de $13{,}3$ V (mais que $10$ V)`,
              feedback: r`O voltímetro diminui a resistência do trecho medido (de $10$ kΩ para $5$ kΩ), então quem fica com $13{,}3$ V é o *outro* resistor do divisor, não o trecho medido.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resistores de $2$, $3$ e $5$ Ω em série. $R_{eq}$?`, r`Some.`, [r`$2+3+5$.`], r`$10$ Ω`),
      ex(r`$6$ Ω em paralelo com $3$ Ω. $R_{eq}$?`, r`Produto sobre soma.`, [r`$\frac{18}{9}$.`], r`$2$ Ω`),
      ex(r`Três resistores de $6$ Ω em paralelo. $R_{eq}$?`, r`$n$ iguais em paralelo: $\frac Rn$.`, [r`$\frac63$.`], r`$2$ Ω`),
      ex(r`Como se liga um amperímetro, e qual deve ser a resistência dele?`, r`Ele precisa ser atravessado pela corrente.`, [r`Em série; resistência quase zero para não mudar a corrente.`], r`Em série, com resistência quase nula`),
      ex(r`Numa associação em série, que grandeza é igual em todos os resistores?`, r`Só há um caminho.`, [r`A mesma carga passa por todos.`], r`A corrente`),
    ],
    [
      ex(r`$12$ V em série com $2$ Ω e $4$ Ω. Corrente e tensão no de $4$ Ω?`, r`$I=\frac{V}{R_{eq}}$.`, [r`$I=\frac{12}6=2$ A.`, r`$V_4=2\cdot4$.`], r`$2$ A e $8$ V`),
      ex(r`$6$ A se dividem entre $3$ Ω e $6$ Ω em paralelo. Corrente em cada?`, r`Divisor de corrente.`, [r`$I_3=6\cdot\frac{6}{9}=4$ A.`, r`$I_6=6-4$.`], r`$4$ A no de $3$ Ω e $2$ A no de $6$ Ω`),
      ex(r`$4$ Ω em série com ($6$ Ω $\parallel$ $3$ Ω). $R_{eq}$?`, r`Resolva o paralelo primeiro.`, [r`$4+2$.`], r`$6$ Ω`),
      ex(r`Duas lâmpadas iguais em paralelo numa fonte ideal. Se uma queima, o brilho da outra muda?`, r`O que fica igual num paralelo?`, [r`A tensão na lâmpada que sobra continua igual à da fonte; a corrente e a potência dela não mudam.`], r`Não muda`),
      ex(r`$10$ Ω e $40$ Ω em paralelo ligados a $20$ V. Correntes e $R_{eq}$?`, r`Mesma tensão nos dois.`, [r`$I_{10}=2$ A, $I_{40}=0{,}5$ A, total $2{,}5$ A.`, r`$R_{eq}=\frac{20}{2{,}5}$.`], r`$2$ A, $0{,}5$ A e $R_{eq}=8$ Ω`),
    ],
    [
      ex(r`Entre $A$ e $B$ há dois ramos em paralelo: um com $2$ Ω e $4$ Ω em série e outro com $3$ Ω e $3$ Ω em série. Ache $R_{AB}$ e a corrente total com $9$ V.`, r`Cada ramo vale $6$ Ω.`, [r`$6\parallel6=3$ Ω.`, r`$I=\frac93$.`], r`$R_{AB}=3$ Ω e $I=3$ A`),
      ex(r`Duas lâmpadas de $60$ W/$120$ V são ligadas em série a $120$ V. Potência de cada?`, r`Ache a resistência de cada uma.`, [r`$R=\frac{120^2}{60}=240$ Ω; $I=\frac{120}{480}=0{,}25$ A.`, r`$P=I^2R=0{,}0625\cdot240$.`], r`$15$ W cada (um quarto)`),
      ex(r`Um divisor tem $10$ kΩ e $10$ kΩ em série com $20$ V. Um voltímetro de $10$ kΩ mede a tensão em um deles. Quanto ele marca?`, r`O voltímetro fica em paralelo com o resistor.`, [r`$10\parallel10=5$ kΩ.`, r`$V=20\cdot\frac{5}{15}$.`], r`$\approx6{,}7$ V, em vez de $10$ V`),
      ex(r`Uma fonte de $12$ V com resistência interna de $1$ Ω alimenta $5$ Ω. Corrente e tensão nos terminais?`, r`$I=\frac{\varepsilon}{R+r}$.`, [r`$I=\frac{12}6=2$ A.`, r`$V=12-2\cdot1$.`], r`$2$ A e $10$ V`),
      ex(r`Lâmpadas iguais: $A$ em série com o paralelo de $B$ e $C$. Qual brilha mais, e quantas vezes mais?`, r`Por $A$ passa a corrente total.`, [r`$B$ e $C$ levam $\frac I2$ cada.`, r`$P=I^2R$: $P_A=4P_B$.`], r`$A$, com $4$ vezes a potência de $B$ (ou de $C$)`),
    ],
    [
      ex(r`Doze resistores $R$ formam as arestas de um cubo. Ache a resistência entre vértices opostos.`, r`Use a simetria: os três vizinhos de cada ponta estão no mesmo potencial.`, [r`A corrente $I$ se divide em $3$, depois em $6$, depois se junta em $3$.`, r`$V=\frac I3R+\frac I6R+\frac I3R=\frac56IR$.`], r`$R_{eq}=\dfrac56R$`),
      ex(r`Uma escada infinita tem, em cada degrau, um $R$ em série e um $R$ em paralelo. Ache a resistência de entrada.`, r`Adicionar um degrau não muda $R_{eq}$.`, [r`$x=R+\frac{Rx}{R+x}\Rightarrow x^2-Rx-R^2=0$.`], r`$R_{eq}=\dfrac{1+\sqrt5}{2}R\approx1{,}62R$`),
      ex(r`Numa ponte de Wheatstone equilibrada, $R_1=10$, $R_2=20$ e $R_3=30$ Ω. Quanto vale $R_4$, com $R_1R_4=R_2R_3$?`, r`Equilíbrio: o galvanômetro não acusa corrente.`, [r`$R_4=\frac{20\cdot30}{10}$.`], r`$60$ Ω`),
      ex(r`$N$ resistores iguais $R$. Qual é a razão entre a $R_{eq}$ em série e em paralelo?`, r`Série: $NR$; paralelo: $\frac RN$.`, [r`$\frac{NR}{R/N}$.`], r`$N^2$`),
      ex(r`Com três resistores de $6$ Ω, quais resistências equivalentes dá para montar usando os três?`, r`Teste série, paralelo e as mistas.`, [r`Série: $18$. Paralelo: $2$.`, r`$6+(6\parallel6)=9$. $(6+6)\parallel6=4$.`], r`$18$, $9$, $4$ e $2$ Ω`),
    ],
  ],
  moreTopics: [],
};

export const uffCircuitos2: Lesson = {
  slug: "circuitos-2",
  title: "Circuitos II",
  summary: "Leis de Kirchhoff em circuitos com várias malhas e o circuito RC.",
  goals: [
    "Resolver circuitos com várias malhas pelas leis de Kirchhoff",
    "Descrever a carga e a descarga de um capacitor",
    "Usar a constante de tempo RC",
  ],
  sections: [
    {
      id: "kirchhoff",
      title: "Leis de Kirchhoff",
      blocks: [
        {
          type: "text",
          text: r`Quando um circuito tem duas ou mais fontes em ramos diferentes (ou pontes que não formam série nem paralelo simples), não dá mais para reduzi-lo a um único resistor equivalente. Para resolver **qualquer** circuito de corrente contínua, usamos as duas Leis de Kirchhoff.`,
        },
        {
          type: "intuition",
          title: "Contabilidade de carga e de energia",
          text: r`As duas leis traduzem princípios físicos básicos. Num cruzamento de fios (**nó**), carga elétrica não se acumula nem desaparece: toda corrente que chega precisa sair. Já numa volta fechada (**malha**), se você sai de um ponto e volta ao mesmo ponto, as subidas e descidas de potencial elétrico precisam se cancelar, senão uma carga ganharia energia do nada ao dar voltas.`,
        },
        {
          type: "formula",
          title: "As duas Leis de Kirchhoff e a regra dos sinais",
          text: r`**Lei dos nós** (conservação da carga): $$\sum I_{\text{entra}} = \sum I_{\text{sai}}$$ **Lei das malhas** (conservação da energia): $$\sum_{\text{malha}} \Delta V = 0$$ Ao percorrer a malha em um sentido escolhido: atravessar um resistor **no sentido da corrente** faz o potencial cair ($\Delta V = -iR$); atravessar **contra a corrente** faz subir ($+iR$). Atravessar uma fonte do polo $-$ para o $+$ faz subir ($+\varepsilon$); do $+$ para o $-$, faz cair ($-\varepsilon$).`,
        },
        {
          type: "compare",
          title: "Chutei o sentido da corrente errado — e agora?",
          left: {
            label: "Sentido chutado igual ao real",
            tone: "good",
            items: [
              r`A corrente encontrada no sistema sai **positiva** ($I > 0$).`,
              r`A carga realmente se move no sentido da seta que você desenhou.`,
            ],
          },
          right: {
            label: "Sentido chutado oposto ao real",
            tone: "neutral",
            items: [
              r`As contas continuam **100% válidas** — não precisa refazer o sistema!`,
              r`A corrente sai **negativa** (ex.: $I = -1{,}2$ A quer dizer $1{,}2$ A no sentido contrário).`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Quando usar nós (método rápido) vs. malhas",
          steps: [
            r`Se todos os ramos conectam os **mesmos dois nós**, chame o nó de baixo de $0$ V e o de cima de $V$: uma única equação da Lei dos Nós resolve o circuito inteiro.`,
            r`Se houver várias malhas encadeadas, desenhe uma corrente em cada ramo, escreva a Lei dos Nós nos cruzamentos e monte a Lei das Malhas seguindo a regra dos sinais.`,
            r`Confira sempre os resultados testando se a soma das correntes em cada nó fecha zero.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Três ramos entre dois nós pelo método nodal",
          open: true,
          statement: r`Entre dois nós há três ramos: $12$ V com $2$ Ω, $4$ V com $2$ Ω (as duas fontes com o $+$ para cima) e um resistor de $4$ Ω. Ache as correntes.`,
          understand: r`Como os três ramos ligam exatamente os mesmos dois nós (inferior e superior), usar o potencial $V$ do nó de cima evita montar um sistema $3\times 3$ de malhas e resolve tudo numa única equação.`,
          steps: [
            r`**Defina a referência:** coloque o nó de baixo em $0$ V e chame o potencial do nó de cima de $V$.`,
            r`**Escreva a corrente de cada ramo em função de $V$:** no ramo da esquerda, a fonte de $12$ V eleva o potencial para $12$ V antes do resistor de $2$ Ω, então entra no nó superior uma corrente $I_1 = \dfrac{12 - V}{2}$. Da mesma forma, pelo ramo da fonte de $4$ V entra $I_2 = \dfrac{4 - V}{2}$. Pelo resistor central de $4$ Ω, sai do nó para o chão uma corrente $I_3 = \dfrac{V - 0}{4} = \dfrac{V}{4}$.`,
            r`**Aplique a Lei dos Nós no nó de cima ($\text{entra} = \text{sai}$):** $$\frac{12 - V}{2} + \frac{4 - V}{2} = \frac{V}{4}.$$`,
            r`**Resolva para $V$:** somando os termos à esquerda, $\dfrac{16 - 2V}{2} = 8 - V = \dfrac{V}{4}$. Passando $V$ para o lado direito: $8 = \dfrac{5V}{4} \implies V = \dfrac{32}{5} = 6{,}4$ V.`,
            r`**Calcule as correntes:** $$I_1 = \frac{12 - 6{,}4}{2} = 2{,}8\text{ A}, \qquad I_2 = \frac{4 - 6{,}4}{2} = -1{,}2\text{ A}, \qquad I_3 = \frac{6{,}4}{4} = 1{,}6\text{ A}.$$ O sinal negativo em $I_2$ mostra que entram $1{,}2$ A pelo polo $+$ da fonte de $4$ V.`,
          ],
          answer: r`$2{,}8$ A saindo da fonte de $12$ V; $1{,}2$ A **entrando** na de $4$ V (ela está sendo carregada); $1{,}6$ A no resistor de $4$ Ω`,
          pitfalls: [
            r`Assumir que toda bateria sempre *fornece* corrente: quando duas fontes competem, a maior pode forçar corrente para dentro da menor, recarregando-a.`,
          ],
          takeaway: r`Com dois nós ligando vários ramos em paralelo, o método nodal ($\text{potencial } V$) corta o trabalho algébrico pela metade.`,
        },
        {
          type: "checkpoint",
          question: r`Ao percorrer uma malha no sentido horário, você passa por um resistor de $3$ Ω no sentido **contrário** ao da corrente $i$ desenhada, e depois atravessa uma fonte de $9$ V do polo $+$ para o polo $-$. Qual expressão entra na soma da malha?`,
          options: [
            {
              label: r`$-3i - 9$`,
              feedback: r`Atenção ao resistor: se você caminha *contra* a corrente, está subindo o potencial (do menos para o mais), então o termo do resistor é $+3i$.`,
            },
            {
              label: r`$+3i - 9$`,
              correct: true,
              feedback: r`Perfeito! Contra a corrente no resistor o potencial sobe ($+3i$), e indo do $+$ para o $-$ na fonte o potencial cai ($-9$).`,
            },
            {
              label: r`$+3i + 9$`,
              feedback: r`O sinal do resistor está certo ($+3i$), mas indo do terminal $+$ para o $-$ da fonte você desce $\varepsilon$, logo entra $-9$.`,
            },
          ],
        },
      ],
    },
    {
      id: "rc",
      title: "Circuito RC",
      blocks: [
        {
          type: "text",
          text: r`Quando colocamos um capacitor em série com um resistor, a corrente deixa de ser constante e passa a variar no tempo: o capacitor precisa acumular carga nas placas antes de atingir a tensão da fonte.`,
        },
        {
          type: "intuition",
          title: "Enchendo uma caixa d'água por um cano fino",
          text: r`No instante em que você liga a fonte, o capacitor está vazio ($V_C = q/C = 0$) e não oferece oposição nenhuma: a corrente dispara com valor máximo $\varepsilon/R$. Conforme a carga $q$ se acumula, a tensão no capacitor sobe e passa a empurrar contra a fonte, reduzindo a corrente exponencialmente até zerar quando $V_C = \varepsilon$.`,
        },
        {
          type: "formula",
          title: "Constante de tempo, carga e descarga",
          text: r`$$\tau = RC$$ **Carga** (fonte $\varepsilon$, capacitor inicialmente vazio $q(0) = 0$): $$q(t) = C\varepsilon\left(1 - e^{-t/\tau}\right), \qquad i(t) = \frac{\varepsilon}{R}e^{-t/\tau}$$ **Descarga** (sem fonte, partindo da carga inicial $q_0$): $$q(t) = q_0 e^{-t/\tau}, \qquad |i(t)| = \frac{q_0}{RC}e^{-t/\tau}$$ Aqui, $\tau = RC$ (em segundos) define a rapidez do processo: em $t = \tau$, a carga chega a $1 - e^{-1} \approx 63{,}2\%$ do valor final (ou cai a $36{,}8\%$ na descarga). Após cerca de $5\tau$, o transitório praticamente acabou ($e^{-5} < 0{,}007$).`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curvas normalizadas de carga q(t)/Q_max = 1 - e^(-t/tau) e corrente i(t)/I_0 = e^(-t/tau) em um circuito RC.",
            caption: "Durante a carga do capacitor, a carga sobe até 100% enquanto a corrente cai a zero na mesma escala de tempo τ = RC (em t = τ, q = 63,2% e i = 36,8%).",
            x: [0, 5],
            y: [0, 1.1],
            guides: [{ x: 1 }],
            curves: [
              { f: (t) => 1 - Math.exp(-t), label: "Carga q(t)/Q_max = 1 - e^(-t/tau)", color: 1 },
              { f: (t) => Math.exp(-t), label: "Corrente i(t)/I_0 = e^(-t/tau)", color: 2, dashed: true },
            ],
          },
        },
        {
          type: "compare",
          title: "Atalho de prova: o capacitor nos dois extremos do tempo",
          left: {
            label: "Logo após ligar (t = 0+, capacitor vazio)",
            tone: "good",
            items: [
              r`Como $q = 0$, a tensão nele é $V_C = 0$.`,
              r`O capacitor age como um **fio ideal (curto-circuito)**.`,
              r`Toda a tensão fica sobre os resistores.`,
            ],
          },
          right: {
            label: "Muito tempo depois (t → ∞, regime permanente)",
            tone: "neutral",
            items: [
              r`O capacitor atingiu sua carga final e não aceita mais carga ($i_C = 0$).`,
              r`O capacitor age como um **circuito aberto (fio cortado)**.`,
              r`A tensão nele iguala a do trecho ao qual está em paralelo.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Analisando um RC sem precisar resolver EDO",
          open: true,
          statement: r`Uma fonte de $12$ V está em série com $R_1 = 2$ Ω, seguida de $R_2 = 4$ Ω em paralelo com um capacitor inicialmente vazio de $C = 10\,\mu$F. Calcule a corrente na fonte logo após fechar a chave ($t = 0^+$), a corrente muito tempo depois ($t \to \infty$) e a carga final do capacitor.`,
          understand: r`Para os instantes extremos $t=0^+$ e $t\to\infty$, não precisamos da exponencial: basta trocar o capacitor por um fio em $t=0^+$ e por um ramo aberto em $t\to\infty$.`,
          steps: [
            r`**Em $t = 0^+$ (capacitor vazio = fio):** como o capacitor funciona como um fio ideal em paralelo com $R_2 = 4$ Ω, ele coloca $R_2$ em curto-circuito — toda a corrente desvia pelo capacitor e nenhuma passa por $R_2$. Sobra só $R_1$ no caminho: $$I(0^+) = \frac{12}{R_1} = \frac{12}{2} = 6\text{ A}.$$`,
            r`**Em $t \to \infty$ (capacitor cheio = circuito aberto):** não entra mais corrente no ramo do capacitor. O circuito vira uma série simples de $R_1$ e $R_2$ ($R_{eq} = 2 + 4 = 6$ Ω), então a corrente na fonte cai para $$I(\infty) = \frac{12}{6} = 2\text{ A}.$$`,
            r`**Carga final no capacitor:** estando em paralelo com $R_2$, a tensão final no capacitor é a tensão em $R_2$: $$V_C = V_{R_2} = I(\infty) \cdot R_2 = 2 \cdot 4 = 8\text{ V}.$$ Logo, $q_f = C V_C = (10 \times 10^{-6}\text{ F}) \cdot 8\text{ V} = 80\,\mu\text{C}$.`,
          ],
          answer: r`$I(0^+) = 6$ A; $I(\infty) = 2$ A; $q_f = 80\,\mu$C`,
          pitfalls: [
            r`Achar que a tensão final do capacitor é sempre a da fonte ($12$ V). Aqui há corrente contínua passando por $R_1$ e $R_2$, então o capacitor enxerga apenas a tensão de $R_2$ ($8$ V).`,
          ],
          takeaway: r`Capacitor vazio é fio; capacitor carregado em CC é circuito aberto. Com essa dupla, você resolve qualquer questão de extremos de RC.`,
        },
        {
          type: "warning",
          text: r`Ao carregar um capacitor até a tensão $\varepsilon$ através de um resistor $R$, a fonte entrega uma energia total $Q\varepsilon = C\varepsilon^2$, mas o capacitor armazena apenas $U_C = \frac{1}{2}C\varepsilon^2$. **Exatamente metade da energia vira calor no resistor**, qualquer que seja o valor de $R$! (Diminuir $R$ faz carregar mais rápido com corrente maior, mas o total dissipado em joules é o mesmo.)`,
        },
        {
          type: "checkpoint",
          question: r`Um capacitor carregado descarrega por um resistor com constante de tempo $\tau = 2$ s. Em quanto tempo a tensão nele cai exatamente à metade do valor inicial?`,
          options: [
            {
              label: r`Em $1$ s ($\tau/2$)`,
              feedback: r`Cuidado: o decaimento é exponencial, não linear. Em $t = \tau/2$, $e^{-0{,}5} \approx 0{,}61$ (ainda restam $61\%$).`,
            },
            {
              label: r`Em $2\ln 2 \approx 1{,}39$ s`,
              correct: true,
              feedback: r`Exato! Queremos $e^{-t/\tau} = \frac{1}{2}$. Aplicando logaritmo natural dos dois lados, $-\frac{t}{\tau} = -\ln 2 \implies t = \tau \ln 2 \approx 2 \cdot 0{,}693 \approx 1{,}39$ s.`,
            },
            {
              label: r`Em $2$ s ($\tau$)`,
              feedback: r`Em $t = \tau$, a tensão cai para $e^{-1} \approx 36{,}8\%$ do inicial, ou seja, já perdeu mais da metade.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Enuncie a lei dos nós. Que conservação ela expressa?`, r`Carga não se acumula num nó.`, [r`Soma das correntes que entram = soma das que saem.`], r`Conservação da carga`),
      ex(r`Enuncie a lei das malhas. Que conservação ela expressa?`, r`Volta fechada.`, [r`A soma das variações de potencial numa malha é zero.`], r`Conservação da energia`),
      ex(r`Atravessando um resistor no sentido da corrente, o potencial sobe ou cai? Quanto?`, r`A corrente vai do potencial maior para o menor.`, [r`Cai $iR$.`], r`Cai $iR$`),
      ex(r`Constante de tempo de um RC com $R=10$ kΩ e $C=100\,\mu$F.`, r`$\tau=RC$.`, [r`$10^4\cdot10^{-4}$.`], r`$1$ s`),
      ex(r`Num nó entram $3$ A e $2$ A. Por um fio saem $1$ A. Quanto sai pelo outro fio?`, r`Lei dos nós.`, [r`$3+2=1+x$.`], r`$4$ A`),
    ],
    [
      ex(r`Uma malha tem uma bateria de $9$ V e outra de $3$ V em oposição, além de $2$ Ω e $4$ Ω. Corrente?`, r`As fem opostas se subtraem.`, [r`$I=\frac{9-3}{2+4}$.`], r`$1$ A, no sentido imposto pela de $9$ V`),
      ex(r`Uma malha tem baterias de $6$ V e $3$ V no mesmo sentido e $3$ Ω. Corrente?`, r`As fem se somam.`, [r`$\frac{9}{3}$.`], r`$3$ A`),
      ex(r`Um capacitor de $100\,\mu$F carrega por $10$ kΩ ligado a $10$ V. Carga final e carga em $t=\tau$?`, r`$Q=C\varepsilon$; em $\tau$, $63\%$.`, [r`$Q=10^{-4}\cdot10=1$ mC.`, r`$0{,}632\cdot1$ mC.`], r`$1$ mC e $\approx0{,}63$ mC`),
      ex(r`No mesmo circuito, qual é a corrente logo após ligar e muito tempo depois?`, r`Capacitor vazio é fio; cheio é aberto.`, [r`$i_0=\frac{10}{10^4}$.`], r`$1$ mA no início e zero no fim`),
      ex(r`Um capacitor descarrega com $\tau=1$ s. Em quanto tempo a tensão cai à metade?`, r`$e^{-t/\tau}=\frac12$.`, [r`$t=\tau\ln2$.`], r`$\approx0{,}69$ s`),
    ],
    [
      ex(r`Três ramos entre dois nós: $10$ V com $1$ Ω, $5$ V com $1$ Ω (fontes com o $+$ para cima) e $2$ Ω. Ache as correntes.`, r`Chame de $V$ o nó de cima.`, [r`$(10-V)+(5-V)=\frac V2\Rightarrow V=6$ V.`, r`$I_1=4$ A; $I_2=-1$ A; $I_3=3$ A.`], r`$4$ A da fonte de $10$ V, $1$ A entrando na de $5$ V e $3$ A no de $2$ Ω`),
      ex(r`Uma bateria de $12$ V ($r=0{,}5$ Ω) carrega uma de $9$ V ($r=0{,}5$ Ω) por um fio de $2$ Ω (+ com +). Corrente e potência que vira energia química na de $9$ V?`, r`As fem se opõem na malha.`, [r`$I=\frac{12-9}{0{,}5+0{,}5+2}=1$ A.`, r`$P=\varepsilon I=9\cdot1$.`], r`$1$ A e $9$ W`),
      ex(r`Fonte de $12$ V, $R_1=2$ Ω em série e, depois, $R_2=4$ Ω em paralelo com $C=10\,\mu$F. Muito tempo depois, quanto vale a carga do capacitor?`, r`No regime, não passa corrente pelo capacitor.`, [r`$I=\frac{12}{6}=2$ A; $V_C=V_{R_2}=8$ V.`, r`$q=CV$.`], r`$80\,\mu$C`),
      ex(r`Num RC carregando, com $\tau=2$ s, quanto tempo leva para a corrente cair a $10\%$ do valor inicial?`, r`$e^{-t/\tau}=0{,}1$.`, [r`$t=\tau\ln10=2\cdot2{,}30$.`], r`$\approx4{,}6$ s`),
      ex(r`Um capacitor de $100\,\mu$F é carregado até $10$ V por um resistor. Quanta energia fica nele e quanta vira calor?`, r`A fonte entrega $C\varepsilon^2$.`, [r`$U_C=\frac12C\varepsilon^2=\frac12\cdot10^{-4}\cdot100$.`], r`$5$ mJ no capacitor e $5$ mJ no resistor`),
    ],
    [
      ex(r`Escreva a lei das malhas para um RC carregando e resolva a equação para $q(t)$.`, r`$\varepsilon-iR-\frac qC=0$ com $i=\frac{dq}{dt}$.`, [r`$\frac{dq}{dt}=\frac{C\varepsilon-q}{RC}$: separe e integre de $0$ a $q$.`, r`$-\ln\frac{C\varepsilon-q}{C\varepsilon}=\frac t{RC}$.`], r`$q=C\varepsilon\left(1-e^{-t/RC}\right)$`),
      ex(r`Mostre que, na descarga de $C$ a partir de $V_0$ por $R$, a energia dissipada é $\frac12CV_0^2$.`, r`Integre $Ri^2$ de $0$ a $\infty$.`, [r`$i=\frac{V_0}Re^{-t/RC}$.`, r`$\int_0^\infty\frac{V_0^2}{R}e^{-2t/RC}dt=\frac{V_0^2}{R}\cdot\frac{RC}2$.`], r`$\dfrac12CV_0^2$: toda a energia guardada`),
      ex(r`Um capacitor de $2\,\mu$F a $100$ V é ligado, por um resistor, a outro de $2\,\mu$F vazio. Tensão final e energia perdida?`, r`A carga se conserva e se divide.`, [r`$Q=200\,\mu$C; no fim, $V=\frac{200}{4}=50$ V.`, r`Antes: $\frac12\cdot2\times10^{-6}\cdot10^4=10$ mJ. Depois: $2\cdot\frac12\cdot2\times10^{-6}\cdot2500=5$ mJ.`], r`$50$ V em cada; $5$ mJ viram calor, qualquer que seja o resistor`),
      ex(r`Fonte de $12$ V com $R_1=4$ Ω e $R_2=4$ Ω em série, e $C=2\,\mu$F em paralelo com $R_2$, ligada há muito tempo. Tira-se a fonte (o ramo de $R_1$ fica aberto). Tensão inicial do capacitor e $\tau$ da descarga?`, r`Ele descarrega só por $R_2$.`, [r`$V_C=6$ V (metade dos $12$).`, r`$\tau=R_2C=4\cdot2\times10^{-6}$.`], r`$6$ V e $\tau=8\,\mu$s`),
      ex(r`Quanto tempo, em constantes de tempo, um capacitor leva para chegar a $99\%$ da carga final?`, r`$1-e^{-t/\tau}=0{,}99$.`, [r`$t=\tau\ln100$.`], r`$\approx4{,}6\,\tau$`),
    ],
  ],
  moreTopics: [],
};

export const uffCircuitosIndutores: Lesson = {
  slug: "circuitos-com-indutores",
  title: "Circuitos com Indutores",
  summary: "Circuitos RL, energia no indutor, oscilações LC e o RLC amortecido.",
  goals: [
    "Descrever o crescimento e o decaimento da corrente num RL",
    "Calcular a energia no indutor",
    "Analisar as oscilações LC e o amortecimento no RLC",
  ],
  sections: [
    {
      id: "rl",
      title: "Circuito RL",
      blocks: [
        {
          type: "text",
          text: r`Enquanto o capacitor guarda energia no campo elétrico e resiste a saltos na **tensão**, o indutor (uma bobina de indutância $L$, medida em henrys, $\text{H}$) guarda energia no campo magnético e resiste a saltos na **corrente**.`,
        },
        {
          type: "intuition",
          title: "O indutor como inércia elétrica",
          text: r`Pela lei de Faraday-Lenz, qualquer tentativa de alterar a corrente numa bobina gera uma força contraeletromotriz $\varepsilon_L = -L\frac{di}{dt}$ que se opõe à mudança. Se a corrente era zero, ela não consegue pular instantaneamente para um valor alto; se já estava circulando, ela não consegue zerar de repente sem produzir uma tensão gigantesca.`,
        },
        {
          type: "formula",
          title: "Constante de tempo, crescimento, decaimento e energia",
          text: r`$$\tau = \frac{L}{R}, \qquad \varepsilon_L = -L\frac{di}{dt}, \qquad U = \frac{1}{2}Li^2$$ **Ligando** uma fonte $\varepsilon$ (com $i(0) = 0$): $$i(t) = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau}\right)$$ **Desligando** (decaimento num resistor $R$ a partir de $I_0$): $$i(t) = I_0 e^{-t/\tau}$$ Note que em $t = 0^+$, como $i = 0$, toda a tensão da fonte fica sobre o indutor, fazendo a taxa inicial de subida ser $\left.\dfrac{di}{dt}\right|_0 = \dfrac{\varepsilon}{L}$.`,
        },
        {
          type: "compare",
          title: "Capacitor vs. Indutor: papéis exatamente invertidos",
          left: {
            label: "Capacitor (guarda energia elétrica)",
            tone: "neutral",
            items: [
              r`Resiste a variações bruscas de **tensão** ($V_C$).`,
              r`Em $t = 0^+$ (vazio): age como um **fio** ($V_C = 0$).`,
              r`Em $t \to \infty$ (CC): age como **circuito aberto** ($i_C = 0$).`,
              r`Constante $\tau = RC$; energia $U = \frac{1}{2}CV^2$.`,
            ],
          },
          right: {
            label: "Indutor (guarda energia magnética)",
            tone: "neutral",
            items: [
              r`Resiste a variações bruscas de **corrente** ($i_L$).`,
              r`Em $t = 0^+$ (sem corrente): age como **circuito aberto** ($i_L = 0$).`,
              r`Em $t \to \infty$ (CC): age como um **fio** ($V_L = 0$, pois $di/dt = 0$).`,
              r`Constante $\tau = L/R$; energia $U = \frac{1}{2}Li^2$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Ligando um circuito RL passo a passo",
          open: true,
          statement: r`Um indutor de $0{,}2$ H e um resistor de $4$ Ω são ligados em série a $12$ V. Ache $\tau$, a taxa inicial de subida da corrente, a corrente final, a corrente em $t = \tau$ e a energia final no indutor.`,
          understand: r`Usamos $\tau = L/R$ para a escala de tempo e aplicamos a lei das malhas $\varepsilon = iR + L\frac{di}{dt}$ nos instantes $t=0^+$ e $t\to\infty$.`,
          steps: [
            r`**Calcule a constante de tempo:** $$\tau = \frac{L}{R} = \frac{0{,}2}{4} = 0{,}05\text{ s} = 50\text{ ms}.$$`,
            r`**Taxa inicial ($t = 0^+$):** a corrente começa em zero ($i(0^+) = 0$), então $12 = 0\cdot 4 + 0{,}2\left.\dfrac{di}{dt}\right|_0 \implies \left.\dfrac{di}{dt}\right|_0 = \dfrac{12}{0{,}2} = 60\text{ A/s}$.`,
            r`**Corrente final ($t \to \infty$):** quando a corrente estabiliza ($di/dt = 0$), o indutor vira um fio ideal: $$I_f = \frac{\varepsilon}{R} = \frac{12}{4} = 3\text{ A}.$$`,
            r`**Corrente em $t = \tau$:** substituindo $t = \tau$ na exponencial, $$i(\tau) = 3\left(1 - e^{-1}\right) \approx 3 \cdot 0{,}632 \approx 1{,}9\text{ A}.$$`,
            r`**Energia final armazenada no campo magnético:** $$U = \frac{1}{2}L I_f^2 = \frac{1}{2} \cdot 0{,}2 \cdot 3^2 = 0{,}9\text{ J}.$$`,
          ],
          answer: r`$\tau = 50$ ms; $\left.\frac{di}{dt}\right|_0 = 60$ A/s; $I_f = 3$ A; $i(\tau) \approx 1{,}9$ A; $U = 0{,}9$ J`,
          pitfalls: [
            r`Trocar $\tau = L/R$ por $R/L$ (sempre confira as unidades: $\text{H}/\Omega = \text{s}$!).`,
          ],
          takeaway: r`Em $t=0^+$ o indutor bloqueia a corrente ($i=0$); em $t\to\infty$ ele libera o caminho como um fio ($V_L=0$).`,
        },
        {
          type: "warning",
          text: r`Abrir de repente a chave de um circuito com indutor levando corrente faz $\dfrac{di}{dt}$ ficar enorme e gera uma tensão altíssima ($V_L = -L\frac{di}{dt}$) — é a **faísca** na chave! Por isso, em circuitos práticos, coloca-se um resistor ou um diodo em paralelo com bobinas para oferecer um caminho seguro à corrente quando a chave abre.`,
        },
        {
          type: "checkpoint",
          question: r`Um indutor de $2$ H em série com um resistor de $8$ Ω é ligado a uma fonte de $24$ V. Quanto vale a corrente logo após fechar a chave ($t = 0^+$) e muito tempo depois ($t \to \infty$)?`,
          options: [
            {
              label: r`$3$ A no início e $0$ A no fim`,
              feedback: r`Você inverteu com o comportamento de um capacitor! O indutor impede a corrente de pular no início, então ela começa em zero.`,
            },
            {
              label: r`$0$ A no início e $3$ A no fim`,
              correct: true,
              feedback: r`Isso mesmo! Em $t = 0^+$ o indutor funciona como circuito aberto ($i = 0$); em $t \to \infty$, vira um fio ideal e sobra só o resistor: $I_f = \frac{24}{8} = 3$ A.`,
            },
            {
              label: r`$0$ A no início e $12$ A no fim`,
              feedback: r`Em $t \to \infty$, a corrente final depende apenas de $\varepsilon/R = 24/8 = 3$ A (o valor de $L = 2$ H só afeta a rapidez com que ela chega lá).`,
            },
          ],
        },
      ],
    },
    {
      id: "lc",
      title: "Circuitos LC e RLC",
      blocks: [
        {
          type: "text",
          text: r`Ligando um capacitor carregado diretamente a um indutor ideal (sem resistor), a energia não se dissipa em calor: o capacitor se descarrega gerando corrente no indutor; quando o capacitor zera, o indutor continua empurrando corrente e recarrega o capacitor com polaridade invertida, repetindo o ciclo sem parar.`,
        },
        {
          type: "intuition",
          title: "Analogia perfeita com o sistema massa-mola",
          text: r`A equação do circuito LC é idêntica à de um bloco na mola sem atrito: a carga $q$ faz o papel da posição $x$; a corrente $i = dq/dt$ faz o papel da velocidade $v$; a indutância $L$ é a massa $m$ (inércia); e $1/C$ é a constante da mola $k$. Assim, a energia elétrica no capacitor ($\frac{q^2}{2C}$) e a magnética no indutor ($\frac{1}{2}Li^2$) ficam trocando de mão o tempo todo.`,
        },
        {
          type: "formula",
          title: "Oscilações no circuito LC ideal",
          text: r`$$\omega = \frac{1}{\sqrt{LC}}, \qquad T = 2\pi\sqrt{LC}, \qquad f = \frac{1}{2\pi\sqrt{LC}}$$ Partindo do capacitor carregado com carga máxima $q_0$ ($i(0) = 0$): $$q(t) = q_0\cos(\omega t), \qquad i(t) = -I_{\max}\sen(\omega t) \quad\text{com}\quad I_{\max} = \omega q_0$$ Conservação da energia em qualquer instante: $$\frac{q^2}{2C} + \frac{1}{2}Li^2 = \frac{q_0^2}{2C} = \frac{1}{2}L I_{\max}^2$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — LC por período e conservação de energia",
          open: true,
          statement: r`Um capacitor de $C = 4\,\mu$F é carregado a $50$ V e depois conectado a um indutor ideal de $L = 1$ mH. Calcule a frequência angular $\omega$, o tempo até toda a energia passar para o indutor e a corrente máxima $I_{\max}$.`,
          understand: r`Podemos achar o tempo usando $\omega = 1/\sqrt{LC}$ (um quarto de ciclo separa a energia 100% no capacitor da energia 100% no indutor) e achar $I_{\max}$ direto igualando as energias máxima do capacitor e máxima do indutor.`,
          steps: [
            r`**Calcule $\sqrt{LC}$ e $\omega$:** $$LC = (10^{-3}\text{ H})(4 \times 10^{-6}\text{ F}) = 4 \times 10^{-9}\text{ s}^2 = 40 \times 10^{-10}\text{ s}^2,$$ logo $\sqrt{LC} = 2\sqrt{10}\times 10^{-5} \approx 6{,}32 \times 10^{-5}$ s, e $$\omega = \frac{1}{\sqrt{LC}} \approx 1{,}58 \times 10^4\text{ rad/s}.$$`,
            r`**Tempo até a energia ir toda para o indutor:** partindo do capacitor cheio ($t = 0$, $q = q_0$), o capacitor zera pela primeira vez em um quarto de período: $$t = \frac{T}{4} = \frac{\pi}{2}\sqrt{LC} \approx 1{,}57 \cdot 6{,}32 \times 10^{-5} \approx 1{,}0 \times 10^{-4}\text{ s} = 0{,}1\text{ ms}.$$`,
            r`**Corrente máxima pela energia:** igualando $\frac{1}{2}CV_0^2 = \frac{1}{2}LI_{\max}^2$, temos $$I_{\max} = V_0\sqrt{\frac{C}{L}} = 50\sqrt{\frac{4 \times 10^{-6}}{10^{-3}}} = 50\sqrt{4 \times 10^{-3}} \approx 3{,}16\text{ A}.$$`,
          ],
          answer: r`$\omega \approx 1{,}58 \times 10^4$ rad/s; $t \approx 0{,}1$ ms; $I_{\max} \approx 3{,}16$ A`,
          takeaway: r`Em circuitos LC, sempre que pedirem corrente máxima ou a corrente para certa carga $q$, a conservação de energia resolve em uma linha.`,
        },
        {
          type: "text",
          text: r`Na vida real, os fios sempre têm alguma resistência $R$, formando um **circuito RLC série**. O resistor age como o atrito no massa-mola: vai drenando a energia eletromagnética em calor ($P = i^2 R$) até a corrente morrer.`,
        },
        {
          type: "formula",
          title: "Amortecimento no circuito RLC série",
          text: r`O divisor de águas entre oscilar ou não oscilar é a resistência crítica $R_c = 2\sqrt{\dfrac{L}{C}}$. No regime **subamortecido** ($R < 2\sqrt{L/C}$), a carga oscila com amplitude decaindo exponencialmente: $$q(t) = q_0 e^{-Rt/(2L)}\cos(\omega' t + \phi), \qquad \omega' = \sqrt{\frac{1}{LC} - \left(\frac{R}{2L}\right)^2}$$`,
        },
        {
          type: "compare",
          title: "Os três regimes do circuito RLC",
          left: {
            label: "Subamortecido (pouco atrito)",
            tone: "neutral",
            items: [
              r`Ocorre quando $R < 2\sqrt{L/C}$.`,
              r`A carga **oscila** trocando de sinal, mas a envoltória $e^{-Rt/(2L)}$ vai comprimindo a amplitude até zerar.`,
            ],
          },
          right: {
            label: "Crítico e Superamortecido (sem oscilação)",
            tone: "neutral",
            items: [
              r`**Crítico** ($R = 2\sqrt{L/C}$): não oscila e é o retorno mais rápido possível ao repouso sem passar do zero.`,
              r`**Superamortecido** ($R > 2\sqrt{L/C}$): a resistência é tão alta que a carga apenas escoa devagar até zero, sem oscilar.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Num circuito LC ideal, se você dobrar tanto a indutância $L$ quanto a capacitância $C$, o que acontece com a frequência de oscilação?`,
          options: [
            {
              label: r`Não muda, porque os dois fatores $2$ se cancelam`,
              feedback: r`Eles estariam se cancelando se fosse uma razão $L/C$, mas na frequência aparece o produto $LC$.`,
            },
            {
              label: r`Cai à metade`,
              correct: true,
              feedback: r`Correto! Em $\omega = \frac{1}{\sqrt{LC}}$, dobrar $L$ e $C$ multiplica o produto por $4$, e $\sqrt{4} = 2$ no denominador divide a frequência por $2$.`,
            },
            {
              label: r`Cai para um quarto`,
              feedback: r`O produto $LC$ fica $4$ vezes maior, mas ele está dentro da raiz quadrada ($\sqrt{4} = 2$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Constante de tempo de um RL com $L=3$ H e $R=6$ Ω.`, r`$\tau=\frac LR$.`, [r`$\frac36$.`], r`$0{,}5$ s`),
      ex(r`Logo depois de fechar a chave num RL, quanto vale a corrente?`, r`O indutor se opõe à mudança.`, [r`A corrente não pula: começa em zero.`], r`Zero`),
      ex(r`Muito tempo depois de ligado em CC, como o indutor se comporta?`, r`$\frac{di}{dt}=0$.`, [r`Sem variação de corrente, não há fem induzida.`], r`Como um fio (curto-circuito)`),
      ex(r`Energia num indutor de $0{,}5$ H com $2$ A.`, r`$U=\frac12Li^2$.`, [r`$\frac12\cdot0{,}5\cdot4$.`], r`$1$ J`),
      ex(r`Frequência angular de um LC com $L=4$ mH e $C=25\,\mu$F.`, r`$\omega=\frac1{\sqrt{LC}}$.`, [r`$LC=10^{-7}$; $\frac1{\sqrt{10^{-7}}}$.`], r`$\approx3{,}2\times10^3$ rad/s`),
    ],
    [
      ex(r`RL com $12$ V, $R=3$ Ω e $L=0{,}6$ H. Corrente final, $\tau$ e corrente em $t=0{,}2$ s?`, r`$t=0{,}2$ s é exatamente $\tau$.`, [r`$I_f=4$ A; $\tau=0{,}2$ s.`, r`$i=4(1-e^{-1})$.`], r`$4$ A, $0{,}2$ s e $\approx2{,}5$ A`),
      ex(r`No mesmo circuito, qual é a taxa de crescimento da corrente logo após ligar?`, r`Em $t=0$, $i=0$: toda a fem fica no indutor.`, [r`$\frac{di}{dt}=\frac\varepsilon L=\frac{12}{0{,}6}$.`], r`$20$ A/s`),
      ex(r`Uma corrente de $2$ A decai num RL com $L=2$ H e $R=4$ Ω. Em quanto tempo cai a $1$ A?`, r`$t=\tau\ln2$.`, [r`$\tau=0{,}5$ s; $0{,}5\cdot0{,}693$.`], r`$\approx0{,}35$ s`),
      ex(r`Um capacitor de $4\,\mu$F carregado a $50$ V é ligado a $L=1$ mH. Corrente máxima?`, r`Energia: $\frac12CV^2=\frac12LI^2$.`, [r`$I=V\sqrt{C/L}=50\sqrt{4\times10^{-3}}$.`], r`$\approx3{,}2$ A`),
      ex(r`Frequência (em Hz) desse circuito LC.`, r`$f=\frac{1}{2\pi\sqrt{LC}}$.`, [r`$\sqrt{LC}=\sqrt{4\times10^{-9}}=6{,}3\times10^{-5}$ s.`], r`$\approx2{,}5$ kHz`),
    ],
    [
      ex(r`Num RL ligado a $12$ V, qual é a tensão no indutor no instante em que a corrente é metade da final?`, r`Malha: $\varepsilon=iR+V_L$.`, [r`$iR=\frac\varepsilon2=6$ V.`], r`$6$ V`),
      ex(r`Um indutor de $2$ H com $3$ A é ligado só a um resistor. Quanta energia o resistor dissipa até a corrente zerar?`, r`Toda a energia magnética vira calor.`, [r`$\frac12\cdot2\cdot9$.`], r`$9$ J`),
      ex(r`Num LC com $L=1$ mH e $C=4\,\mu$F, quanto tempo depois do capacitor estar carregado toda a energia está no indutor?`, r`Um quarto de período.`, [r`$\frac T4=\frac\pi2\sqrt{LC}=\frac\pi2\cdot6{,}3\times10^{-5}$.`], r`$\approx0{,}1$ ms`),
      ex(r`RLC série com $L=10$ mH e $C=1\,\mu$F. Que $R$ dá amortecimento crítico?`, r`$R=2\sqrt{L/C}$.`, [r`$\frac LC=10^4$; $2\cdot100$.`], r`$200$ Ω`),
      ex(r`Num RL sendo ligado, em que instante a energia no indutor é metade da final?`, r`Energia $\propto i^2$: $i=\frac{I_f}{\sqrt2}$.`, [r`$1-e^{-t/\tau}=0{,}707\Rightarrow e^{-t/\tau}=0{,}293$.`], r`$t\approx1{,}23\,\tau$`),
    ],
    [
      ex(r`Escreva a lei das malhas para um RL sendo ligado e resolva para $i(t)$.`, r`$\varepsilon-iR-L\frac{di}{dt}=0$.`, [r`$\frac{di}{\varepsilon/R-i}=\frac RL\,dt$; integre com $i(0)=0$.`], r`$i=\dfrac\varepsilon R\left(1-e^{-Rt/L}\right)$`),
      ex(r`Fonte de $10$ V em série com $R_1=10$ Ω, alimentando $R_2=10$ Ω em paralelo com um indutor ideal. Corrente na fonte logo após ligar e muito tempo depois?`, r`No início o indutor é aberto; no fim, um fio.`, [r`$t=0^+$: $\frac{10}{20}=0{,}5$ A.`, r`$t\to\infty$: o indutor curta $R_2$; $\frac{10}{10}=1$ A, toda pelo indutor.`], r`$0{,}5$ A no início e $1$ A no fim`),
      ex(r`Num LC, em que instante a energia está dividida igualmente entre capacitor e indutor (partindo do capacitor cheio)?`, r`$q^2=\frac{q_0^2}2$.`, [r`$\cos^2\omega t=\frac12\Rightarrow\omega t=\frac\pi4$.`], r`$t=\dfrac T8$`),
      ex(r`Um indutor de $1$ H leva $2$ A quando a chave é aberta; um resistor de $1$ kΩ em paralelo dá caminho à corrente. Qual é a tensão no indutor logo após abrir?`, r`A corrente no indutor não pula: os $2$ A passam pelo resistor.`, [r`$V=2\cdot1000$.`], r`$2000$ V (sem o resistor, seria ainda maior: faísca)`),
      ex(r`RLC série com $R=20$ Ω, $L=0{,}1$ H e $C=10\,\mu$F. Em quanto tempo a amplitude da oscilação cai à metade?`, r`Amplitude $\propto e^{-Rt/2L}$.`, [r`$\frac R{2L}=100$ s⁻¹.`, r`$t=\frac{\ln2}{100}$.`], r`$\approx6{,}9$ ms`),
    ],
  ],
  moreTopics: [],
};
