import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de circuitos escritas para a Física 3 da UERJ: Circuitos I
 * (associações e divisores), Circuitos II (Kirchhoff e RC) e Circuitos com
 * Indutores (RL, LC e RLC).
 */

export const circuitosI: Lesson = {
  slug: "circuitos-i",
  title: "Circuitos I",
  summary:
    "Resistores em série e em paralelo, resistência equivalente, divisores de tensão e de corrente e a resistência interna da bateria.",
  goals: [
    "calcular a resistência equivalente de associações",
    "achar a corrente e a tensão em cada resistor",
    "considerar a resistência interna de uma fonte",
  ],
  sections: [
    {
      id: "visao-geral",
      title: "Como ler um circuito antes de fazer conta",
      blocks: [
        {
          type: "text",
          text: r`Muitos erros em circuitos acontecem antes mesmo da primeira conta, na hora de olhar para o desenho. Fios dobrados em ângulo reto parecem complicados, mas um circuito elétrico só se importa com duas coisas: **diferença de potencial** (tensão) e **caminho para a corrente**.`,
        },
        {
          type: "intuition",
          title: "Pense em corrente como fluxo de água e tensão como desnível",
          text: r`Imagine uma bomba d'água (a bateria) elevando a água até uma caixa alta: a diferença de altura entre dois pontos é a **tensão** ($V$, em volts). A água escorrendo pelo encanamento é a **corrente elétrica** ($I$, em ampères), e qualquer estreitamento no cano que dificulta a passagem é a **resistência** ($R$, em ohms, $\Omega$).`,
        },
        {
          type: "formula",
          title: "Lei de Ohm e Potência Elétrica",
          text: r`$$V = R\,I \qquad\text{e}\qquad P = V\,I = R\,I^2 = \frac{V^2}{R}$$ Onde $V$ é a tensão nos terminais do resistor (em $\text{V}$), $I$ é a corrente que o atravessa (em $\text{A}$), $R$ é a resistência (em $\Omega$) e $P$ é a potência dissipada em calor (em $\text{W}$).`,
        },
        {
          type: "list",
          items: [
            r`**Nó:** ponto onde três ou mais fios se encontram e a corrente pode se dividir.`,
            r`**Ramo:** trecho contínuo entre dois nós consecutivos — sem desvios no meio, a corrente é a mesma ao longo do ramo inteiro.`,
            r`**Fio ideal:** todo ponto ligado por um fio sem componentes está no **mesmo potencial elétrico**. Você pode esticar, encurtar ou juntar pontos ligados por fio liso sem alterar o circuito.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Dois resistores diferentes, de $2\ \Omega$ e $8\ \Omega$, recebem exatamente a **mesma tensão** $V$ (estão em paralelo). Qual deles dissipa mais potência?`,
          options: [
            {
              label: r`O de $8\ \Omega$, porque $P = R\,I^2$ é proporcional a $R$`,
              feedback: r`Cuidado! A fórmula $P = R\,I^2$ só compara diretamente quem tem a mesma corrente $I$. Aqui a tensão $V$ é igual, mas a corrente $I$ é diferente em cada um — e passa muito mais corrente no menor resistor.`,
            },
            {
              label: r`O de $2\ \Omega$, porque com a mesma tensão vale $P = \dfrac{V^2}{R}$`,
              correct: true,
              feedback: r`Isso mesmo! Como $V$ é igual nos dois, usar $P = \dfrac{V^2}{R}$ mostra que menor resistência deixa passar muito mais corrente e dissipa mais potência ($4$ vezes mais que o de $8\ \Omega$).`,
            },
            {
              label: r`Os dois dissipam a mesma potência, pois estão na mesma tensão`,
              feedback: r`Estar na mesma tensão não iguala a potência porque a corrente muda ($I = V/R$). Quanto menor $R$, maior $I$, e portanto maior $P = V\,I$.`,
            },
          ],
        },
      ],
    },
    {
      id: "associacoes",
      title: "Série e paralelo",
      blocks: [
        {
          type: "text",
          text: r`Quando vários resistores aparecem juntos num circuito, você quase sempre quer trocá-los mentalmente por um único **resistor equivalente** ($R_{eq}$) que puxe da fonte exatamente a mesma corrente total. As duas formas básicas de combinar resistores nascem direto da geometria dos caminhos:`,
        },
        {
          type: "intuition",
          title: "Por que em série a resistência soma, e em paralelo ela cai?",
          text: r`Em **série**, a corrente não tem escolha: passa por um obstáculo *depois* do outro, então as dificuldades se somam. Em **paralelo**, você abre *várias faixas extras na avenida* entre os mesmos dois pontos — mesmo abrindo uma rua estreita ao lado de uma larga, o trânsito total escoa mais fácil, e a resistência equivalente fica **menor que a do menor resistor** do grupo.`,
        },
        {
          type: "formula",
          title: "Resistência equivalente",
          text: r`$$\text{Série: } R_{eq}=R_1+R_2+\cdots \qquad\qquad \text{Paralelo: } \frac{1}{R_{eq}}=\frac{1}{R_1}+\frac{1}{R_2}+\cdots$$ **Atalhos que economizam tempo na prova:**
- Para **dois** resistores em paralelo: $R_{eq}=\dfrac{R_1 R_2}{R_1+R_2}$ ("produto sobre soma").
- Para **$n$ resistores iguais** de valor $R$ em paralelo: $R_{eq}=\dfrac{R}{n}$.`,
        },
        {
          type: "compare",
          title: "Associação em Série vs. Associação em Paralelo",
          left: {
            label: "Em Série (caminho único)",
            tone: "neutral",
            items: [
              r`A **corrente** $I$ é exatamente a mesma em todos os resistores.`,
              r`A **tensão** total se reparte: $V = V_1 + V_2 + \cdots$.`,
              r`O maior resistor fica com a maior parcela de tensão e dissipa mais potência ($P=RI^2$).`,
            ],
          },
          right: {
            label: "Em Paralelo (mesmos dois nós)",
            tone: "neutral",
            items: [
              r`A **tensão** $V$ é exatamente a mesma em todos os resistores.`,
              r`A **corrente** total se divide: $I = I_1 + I_2 + \cdots$.`,
              r`O **menor** resistor puxa mais corrente e dissipa mais potência ($P=V^2/R$).`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como resolver qualquer circuito misto passo a passo",
          steps: [
            r`**Identifique os nós:** marque os pontos de ligação diferentes (lembrando que fio liso mantém o mesmo potencial).`,
            r`**Reduza de dentro para fora:** procure pares claramente em série (sem desvio entre eles) ou claramente em paralelo (ligados aos mesmos dois nós) e troque pelo $R_{eq}$ correspondente.`,
            r`**Ache a corrente total:** no circuito final simplificado, aplique $I_{\text{total}} = \dfrac{V_{\text{fonte}}}{R_{eq}}$.`,
            r`**Desmonte o caminho de volta:** use $V=RI$ para achar tensões e correntes nos blocos intermediários até chegar a cada resistor.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Circuito misto completo",
          open: true,
          statement: r`Um resistor de $2\ \Omega$ está em série com uma associação em paralelo de $6\ \Omega$ e $3\ \Omega$, e todo o conjunto é ligado a uma fonte ideal de $12\text{ V}$. Determine a corrente em cada resistor.`,
          understand: r`Primeiro reduzimos o paralelo ($6\ \Omega$ e $3\ \Omega$) para achar a resistência total do circuito e a corrente que sai da fonte. Depois, voltamos um passo para descobrir a tensão sobre o bloco em paralelo e dividir a corrente entre os dois ramos.`,
          steps: [
            r`**Calcule o equivalente do paralelo** usando produto sobre soma: $$R_{\text{par}} = \frac{6\cdot 3}{6+3} = \frac{18}{9} = 2\ \Omega.$$ Note que $2\ \Omega < 3\ \Omega$, conferindo a regra do paralelo.`,
            r`**Some com o resistor em série** para achar a resistência total vista pela fonte: $$R_{eq} = 2\ \Omega + 2\ \Omega = 4\ \Omega.$$`,
            r`**Calcule a corrente total** que sai da fonte e atravessa o resistor de $2\ \Omega$: $$I = \frac{V}{R_{eq}} = \frac{12}{4} = 3\text{ A}.$$`,
            r`**Ache a tensão no bloco em paralelo** aplicando $V = R\,I$ ao equivalente $R_{\text{par}} = 2\ \Omega$ (ou subtraindo a queda $2\cdot 3 = 6\text{ V}$ do primeiro resistor): $$V_{\text{par}} = R_{\text{par}}\cdot I = 2 \cdot 3 = 6\text{ V}.$$`,
            r`**Divida a corrente no paralelo** aplicando $I = V_{\text{par}}/R$ em cada ramo: $$I_6 = \frac{6}{6} = 1\text{ A}, \qquad I_3 = \frac{6}{3} = 2\text{ A}.$$ Soma: $1\text{ A} + 2\text{ A} = 3\text{ A}$, fechando a conta!`,
          ],
          answer: r`$3\text{ A}$ no resistor de $2\ \Omega$; $1\text{ A}$ no de $6\ \Omega$; $2\text{ A}$ no de $3\ \Omega$.`,
          pitfalls: [
            r`Somar $2 + 6 + 3$ direto em série — não pode, porque a corrente se divide ao chegar no nó do paralelo.`,
            r`Aplicar os $12\text{ V}$ da fonte direto nos resistores de $6\ \Omega$ e $3\ \Omega$ — parte da tensão ($6\text{ V}$) já ficou retida no primeiro resistor de $2\ \Omega$.`,
          ],
          takeaway: r`Reduza para achar a corrente total da fonte; depois volte etapa por etapa usando $V = R\,I$.`,
        },
        {
          type: "warning",
          text: r`Não confunda desenho paralelo no papel com associação elétrica em paralelo! Dois resistores só estão em paralelo se estiverem ligados aos **mesmos dois nós** nos dois lados; da mesma forma, só estão em série se **nenhum outro fio** sair do ponto entre eles.`,
        },
        {
          type: "checkpoint",
          question: r`Você tem um circuito com um resistor ligado a uma bateria ideal e conecta um segundo resistor **em paralelo** com o primeiro. O que acontece com a resistência equivalente e com a corrente total fornecida pela bateria?`,
          options: [
            {
              label: r`A resistência equivalente aumenta e a corrente total diminui`,
              feedback: r`Isso aconteceria se o novo resistor fosse ligado em série. Em paralelo, você está abrindo um novo caminho para a carga escoar.`,
            },
            {
              label: r`A resistência equivalente diminui e a corrente total aumenta`,
              correct: true,
              feedback: r`Exato! Abrir mais um ramo em paralelo reduz a resistência equivalente total, e como a tensão da bateria ideal é fixa, $I_{\text{total}} = V/R_{eq}$ aumenta.`,
            },
            {
              label: r`A resistência equivalente diminui, mas a corrente total continua igual`,
              feedback: r`A corrente no primeiro resistor continua igual (pois a tensão nele não mudou), mas agora a bateria também precisa alimentar o novo ramo — logo a corrente total que sai da bateria sobe.`,
            },
          ],
        },
      ],
    },
    {
      id: "divisores",
      title: "Divisores e resistência interna",
      blocks: [
        {
          type: "text",
          text: r`Em vez de sempre calcular a corrente para só depois achar a tensão em um resistor em série, você pode ir direto ao ponto usando a ideia de proporção. O mesmo raciocínio de circuito em série explica por que uma pilha real "perde tensão" quando alimenta um aparelho pesado.`,
        },
        {
          type: "formula",
          title: "Divisor de tensão (resistores em série)",
          text: r`Em série, a corrente $I = \dfrac{V_{\text{total}}}{R_1+R_2+\cdots+R_n}$ é igual para todos, então cada resistor fica com uma fração da tensão proporcional à sua resistência: $$V_k = V_{\text{total}}\,\frac{R_k}{R_1+R_2+\cdots+R_n}.$$ Para dois resistores: $V_2 = V_{\text{total}}\,\dfrac{R_2}{R_1+R_2}$.`,
        },
        {
          type: "intuition",
          title: "E o divisor de corrente (dois resistores em paralelo)?",
          text: r`Em dois ramos paralelos recebendo a corrente total $I_{\text{total}}$, a corrente prefere o caminho mais fácil (menor $R$). Por isso a fração aparece com a **outra** resistência no numerador: $$I_1 = I_{\text{total}}\,\frac{R_2}{R_1+R_2}.$$ Se $R_1$ é bem menor que $R_2$, $R_2$ é grande no numerador — confirmando que a maior parte da corrente passa por $R_1$.`,
        },
        {
          type: "text",
          text: r`Agora pense numa bateria real. Uma fonte ideal manteria exatamente $\varepsilon$ volts entre seus polos não importa a corrente. Uma bateria real, porém, tem reações químicas e contatos internos que oferecem uma **resistência interna** $r$, que se comporta como um resistor em série escondido dentro da própria bateria.`,
        },
        {
          type: "formula",
          title: "Fonte real (gerador)",
          text: r`Ligando uma bateria de força eletromotriz (fem) $\varepsilon$ e resistência interna $r$ a uma carga externa $R$: $$I=\frac{\varepsilon}{R+r} \qquad\text{e}\qquad V_{\text{terminais}}=\varepsilon-r\,I.$$ Onde $\varepsilon$ é a tensão nominal (de circuito aberto) da fonte e $V_{\text{terminais}}$ é a tensão que realmente chega à carga $R$ (igual a $R\,I$).`,
        },
        {
          type: "compare",
          title: "Dois extremos da fonte real",
          left: {
            label: "Circuito aberto ($R\\to\\infty$, $I=0$)",
            tone: "good",
            items: [
              r`Não há corrente circulando, logo a queda interna $rI$ vale zero.`,
              r`$V_{\text{terminais}} = \varepsilon$: é exatamente assim que se mede a fem com um voltímetro ideal.`,
            ],
          },
          right: {
            label: "Curto-circuito ($R=0$)",
            tone: "bad",
            items: [
              r`Os polos são ligados por fio sem carga; toda a fem cai dentro da própria bateria.`,
              r`Corrente máxima $I_{\text{cc}} = \dfrac{\varepsilon}{r}$ e $V_{\text{terminais}} = 0$ (risco de superaquecimento!).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Bateria real alimentando uma carga",
          open: true,
          statement: r`Uma bateria tem fem $\varepsilon = 12\text{ V}$ e resistência interna $r = 1\ \Omega$. Ao ligá-la a um resistor de carga $R = 5\ \Omega$, ache a corrente do circuito, a tensão nos terminais e quanto de potência é útil na carga versus desperdiçada na bateria.`,
          understand: r`A resistência interna $r$ está em série com a carga $R$. Então o circuito forma uma única malha com resistência total $R+r$. Depois de achar $I$, calculamos $V_{\text{terminais}} = \varepsilon - rI$ (e conferimos com $RI$).`,
          steps: [
            r`**Calcule a corrente total** dividindo a fem pela resistência total da malha: $$I = \frac{\varepsilon}{R+r} = \frac{12}{5+1} = \frac{12}{6} = 2\text{ A}.$$`,
            r`**Calcule a tensão nos terminais** descontando a perda interna $rI$: $$V_{\text{terminais}} = \varepsilon - r\,I = 12 - 1\cdot 2 = 10\text{ V}.$$ (Conferindo pela carga: $V = R\,I = 5\cdot 2 = 10\text{ V}$.)`,
            r`**Compare as potências:** a carga recebe $P_{\text{útil}} = R\,I^2 = 5\cdot 2^2 = 20\text{ W}$, enquanto a bateria esquenta internamente com $P_{\text{perdida}} = r\,I^2 = 1\cdot 2^2 = 4\text{ W}$. A potência total gerada pela química da bateria é $\varepsilon I = 12\cdot 2 = 24\text{ W} = 20\text{ W} + 4\text{ W}$.`,
          ],
          answer: r`$I = 2\text{ A}$, $V_{\text{terminais}} = 10\text{ V}$, $P_{\text{útil}} = 20\text{ W}$ e $P_{\text{perdida}} = 4\text{ W}$.`,
          takeaway: r`A tensão nos polos da bateria só é igual a $\varepsilon$ quando $I=0$; sempre que ela fornece corrente, $V_{\text{terminais}}$ cai de $rI$.`,
        },
        {
          type: "checkpoint",
          question: r`Você liga o farol de um carro (uma carga extra em paralelo na bateria) e percebe que a tensão medida nos polos da bateria cai um pouco. Por que isso acontece?`,
          options: [
            {
              label: r`Porque a fem $\varepsilon$ da bateria diminui quando ligamos mais aparelhos`,
              feedback: r`A fem $\varepsilon$ depende da química da bateria e continua praticamente a mesma. O que muda é a queda interna de tensão.`,
            },
            {
              label: r`Porque a corrente total $I$ aumentou, aumentando a perda interna $rI$ e reduzindo $V_{\text{terminais}} = \varepsilon - rI$`,
              correct: true,
              feedback: r`Perfeito! Puxar mais corrente faz a queda interna $rI$ crescer, sobrando menos tensão $\varepsilon - rI$ nos terminais.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache o equivalente de $2\ \Omega$, $3\ \Omega$ e $5\ \Omega$ em série.`,
        hint: r`Some.`,
        steps: [r`$2+3+5$.`],
        answer: r`$10\ \Omega$`,
      },
      {
        statement: r`Ache o equivalente de $6\ \Omega$ e $3\ \Omega$ em paralelo.`,
        hint: r`Produto sobre soma.`,
        steps: [r`$\frac{18}9$.`],
        answer: r`$2\ \Omega$`,
      },
      {
        statement: r`Que corrente passa num resistor de $4\ \Omega$ ligado a $12$ V?`,
        hint: r`$I=\frac VR$.`,
        steps: [r`$\frac{12}4$.`],
        answer: r`$3$ A`,
      },
    ],
    [
      {
        statement: r`Um divisor de tensão tem $1\ \text{k}\Omega$ e $4\ \text{k}\Omega$ em série com $10$ V. Qual a tensão no de $4\ \text{k}\Omega$?`,
        hint: r`$V\frac{R_2}{R_1+R_2}$.`,
        steps: [r`$10\cdot\frac45$.`],
        answer: r`$8$ V`,
      },
      {
        statement: r`Três resistores de $6\ \Omega$ em paralelo equivalem a quanto?`,
        hint: r`$n$ iguais em paralelo: $\frac Rn$.`,
        steps: [r`$\frac63$.`],
        answer: r`$2\ \Omega$`,
      },
      {
        statement: r`Uma bateria de $12$ V com resistência interna $0{,}5\ \Omega$ alimenta uma carga de $5{,}5\ \Omega$. Ache a corrente e a tensão nos terminais.`,
        hint: r`$I=\frac\varepsilon{R+r}$.`,
        steps: [r`$I=\frac{12}6=2$ A; $V=12-0{,}5\cdot2=11$ V.`],
        answer: r`$2$ A e $11$ V`,
      },
    ],
    [
      {
        statement: r`Um resistor de $4\ \Omega$ está em série com um paralelo entre $12\ \Omega$ e um ramo de $2\ \Omega+4\ \Omega$. A fonte é de $24$ V. Ache as correntes.`,
        hint: r`O ramo $2+4$ vale $6\ \Omega$; $12\parallel6=4\ \Omega$.`,
        steps: [
          r`Total $8\ \Omega$; $I=3$ A.`,
          r`Tensão no paralelo: $3\cdot4=12$ V. No de $12\ \Omega$: $1$ A; no ramo de $6\ \Omega$: $2$ A.`,
        ],
        answer: r`$3$ A, $1$ A e $2$ A`,
      },
      {
        statement: r`Resistores de $2$, $3$ e $6\ \Omega$ estão em paralelo com $6$ V. Qual a potência total?`,
        hint: r`$P=\frac{V^2}R$ em cada um.`,
        steps: [r`$18+12+6=36$ W (confere: $R_{eq}=1\ \Omega$ e $\frac{36}1=36$).`],
        answer: r`$36$ W`,
      },
      {
        statement: r`Com uma bateria de $9$ V e resistores de $1\ \text{k}\Omega$, como obter $3$ V?`,
        hint: r`Divisor: a fração da tensão é a fração da resistência.`,
        steps: [r`Dois em série com um: $V=9\cdot\frac{1}{1+2}=3$ V no resistor sozinho.`],
        answer: r`Três resistores em série: tensão de $3$ V em cada`,
      },
    ],
    [
      {
        statement: r`Numa ponte de Wheatstone equilibrada, $R_1=10\ \Omega$, $R_2=20\ \Omega$ e $R_3=15\ \Omega$. Quanto vale $R_4$?`,
        hint: r`Equilíbrio: $\frac{R_1}{R_2}=\frac{R_3}{R_4}$.`,
        steps: [r`$R_4=R_3\frac{R_2}{R_1}=15\cdot2$.`],
        answer: r`$30\ \Omega$`,
      },
      {
        statement: r`Uma bateria de $12$ V tem $r=2\ \Omega$. Que carga $R$ recebe a maior potência, e quanto?`,
        hint: r`$P=\frac{\varepsilon^2R}{(R+r)^2}$ é máxima em $R=r$.`,
        steps: [r`$R=2\ \Omega$: $I=3$ A e $P=9\cdot2=18$ W $=\frac{\varepsilon^2}{4r}$.`],
        answer: r`$R=2\ \Omega$, $P=18$ W`,
      },
      {
        statement: r`$n$ resistores iguais $R$ são ligados primeiro em série e depois em paralelo à mesma fonte. Qual a razão entre as potências?`,
        hint: r`$P=\frac{V^2}{R_{eq}}$.`,
        steps: [r`$\frac{P_{par}}{P_{ser}}=\frac{nR}{R/n}=n^2$.`],
        answer: r`Em paralelo a potência é $n^2$ vezes maior`,
      },
    ],
  ],
  moreTopics: ["Associação de resistores", "Circuitos elétricos", "Lei de Ohm"],
};

export const circuitosII: Lesson = {
  slug: "circuitos-ii",
  title: "Circuitos II",
  summary:
    "Leis de Kirchhoff para circuitos com várias fontes e circuitos RC: carga e descarga de capacitores.",
  goals: [
    "aplicar as leis de Kirchhoff (nós e malhas)",
    "resolver circuitos com mais de uma fonte",
    "descrever a carga e a descarga de um capacitor",
  ],
  sections: [
    {
      id: "kirchhoff",
      title: "Leis de Kirchhoff",
      blocks: [
        {
          type: "text",
          text: r`Quando um circuito tem duas ou mais baterias em ramos diferentes — como uma bateria carregando outra ou uma rede em ponte —, você não consegue mais reduzir tudo a combinações de série e paralelo. Para resolver **qualquer** circuito, usamos as duas **Leis de Kirchhoff**, que são na verdade duas leis fundamentais da Física traduzidas para circuitos.`,
        },
        {
          type: "intuition",
          title: "Conservação de carga e conservação de energia",
          text: r`A **Lei dos Nós** é a conservação da carga elétrica: carga não nasce nem desaparece num entroncamento de fios, então tudo o que entra num nó por segundo precisa sair dele. Já a **Lei das Malhas** é a conservação da energia: se você der uma volta completa por qualquer caminho fechado e voltar ao ponto de partida, a soma das subidas e descidas de potencial tem que dar **zero**.`,
        },
        {
          type: "formula",
          title: "As duas Leis de Kirchhoff",
          text: r`$$\text{Nós: }\sum I_{\text{entram}} = \sum I_{\text{saem}} \qquad\qquad \text{Malhas: }\sum_{\text{malha}} \Delta V = 0$$`,
        },
        {
          type: "compare",
          title: "Regra de sinais ao percorrer uma malha",
          left: {
            label: "Sobe o potencial (+)",
            tone: "good",
            items: [
              r`**Fonte** atravessada do polo $-$ para o $+$: soma $+\varepsilon$.`,
              r`**Resistor** atravessado **contra** o sentido suposto da corrente: soma $+R\,I$.`,
            ],
          },
          right: {
            label: "Cai o potencial (−)",
            tone: "bad",
            items: [
              r`**Fonte** atravessada do polo $+$ para o $-$: subtrai $-\varepsilon$.`,
              r`**Resistor** atravessado **a favor** do sentido suposto da corrente: subtrai $-R\,I$.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como resolver circuitos com várias fontes sem se enrolar",
          steps: [
            r`**Chute um sentido para a corrente de cada ramo:** não se preocupe em acertar na primeira — é apenas uma convenção para montar as equações.`,
            r`**Escreva as equações dos nós:** iguale o que entra ao que sai (ou escolha um nó de referência $V=0$ e aplique a Lei dos Nós direto com os potenciais dos nós, o que muitas vezes reduz o sistema a uma única equação!).`,
            r`**Percorra as malhas independentes** somando os $\Delta V$ com a regra de sinais acima e iguale a zero.`,
            r`**Resolva o sistema:** se alguma corrente sair negativa, o valor numérico está certo; o sinal $-$ apenas avisa que ela anda no sentido contrário ao do seu chute.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Duas fontes ligadas aos mesmos nós",
          open: true,
          statement: r`Duas fontes — uma de $12\text{ V}$ em série com $R_1=2\ \Omega$ e outra de $6\text{ V}$ em série com $R_3=2\ \Omega$ — estão ligadas em paralelo a um resistor central $R_2=4\ \Omega$ (todos os três ramos ligam o nó inferior de referência $0\text{ V}$ ao mesmo nó superior). Ache a corrente em cada ramo.`,
          understand: r`Como há apenas dois nós principais (o de baixo e o de cima), a forma mais limpa é chamar o potencial do nó de baixo de $0\text{ V}$ e o do nó de cima de $V$. Assim, em cada ramo a corrente saindo do nó superior vale $(V - V_{\text{fonte}})/R$, e a Lei dos Nós dá uma única equação para $V$.`,
          steps: [
            r`**Expresse as correntes saindo do nó superior** de potencial $V$: pelo ramo da esquerda (que tem a fonte de $12\text{ V}$ apontando para cima) sai $\dfrac{V-12}{2}$; pelo ramo central sai $\dfrac{V-0}{4}$; pelo ramo da direita (fonte de $6\text{ V}$ apontando para cima) sai $\dfrac{V-6}{2}$.`,
            r`**Aplique a Lei dos Nós** (soma das correntes saindo $= 0$): $$\frac{V-12}{2}+\frac{V}{4}+\frac{V-6}{2}=0.$$`,
            r`**Elimine os denominadores** multiplicando toda a equação por $4$: $$2(V-12)+V+2(V-6)=0 \implies 2V-24+V+2V-12=0 \implies 5V=36 \implies V=7{,}2\text{ V}.$$`,
            r`**Calcule a corrente em cada ramo** usando o potencial $V=7{,}2\text{ V}$:
- Ramo de $12\text{ V}$ (para cima, saindo do polo $+$): $I_1 = \dfrac{12-7{,}2}{2} = \dfrac{4{,}8}{2} = 2{,}4\text{ A}$.
- Resistor central de $4\ \Omega$ (para baixo): $I_2 = \dfrac{7{,}2-0}{4} = 1{,}8\text{ A}$.
- Ramo de $6\text{ V}$ (suposta para cima, saindo do polo $+$): $I_3 = \dfrac{6-7{,}2}{2} = -0{,}6\text{ A}$.`,
            r`**Interprete o sinal negativo:** $I_3 = -0{,}6\text{ A}$ significa que entram $0{,}6\text{ A}$ no polo positivo da fonte de $6\text{ V}$ — ou seja, a fonte mais forte ($12\text{ V}$) está **recarregando** a de $6\text{ V}$! Conferindo o nó superior: $2{,}4\text{ A}$ entram e $1{,}8 + 0{,}6 = 2{,}4\text{ A}$ saem.`,
          ],
          answer: r`$I_1 = 2{,}4\text{ A}$ saindo da fonte de $12\text{ V}$; $I_2 = 1{,}8\text{ A}$ descendo no resistor de $4\ \Omega$; $0{,}6\text{ A}$ **entrando** na fonte de $6\text{ V}$.`,
          pitfalls: [
            r`Mudar o sentido chutado da corrente no meio das contas — mantenha o chute original até o final para os sinais fecharem.`,
          ],
          takeaway: r`Quando vários ramos ligam os mesmos dois nós, fixar um nó em $0\text{ V}$ transforma um sistema chato de malhas numa equação de uma única incógnita $V$.`,
        },
        {
          type: "warning",
          text: r`O sentido escolhido para cada corrente é apenas um chute inicial. Se o resultado der negativo, **não refaça as contas**: o módulo está perfeito e o sinal $-$ apenas indica que a corrente real aponta no sentido contrário ao da sua seta.`,
        },
        {
          type: "checkpoint",
          question: r`Ao resolver as equações de Kirchhoff de um circuito, você arbitrou a corrente $I_2$ para a direita e encontrou $I_2 = -1{,}5\text{ A}$. O que você deve fazer?`,
          options: [
            {
              label: r`Refazer o sistema invertendo os sinais de todas as baterias`,
              feedback: r`Não precisa refazer nada! As leis de Kirchhoff já lidam automaticamente com setas invertidas por meio do sinal algébrico.`,
            },
            {
              label: r`Concluir que a corrente vale $1{,}5\text{ A}$ e aponta para a esquerda`,
              correct: true,
              feedback: r`Exato! O módulo ($1{,}5\text{ A}$) já está certo; o sinal negativo apenas diz que o sentido real é o oposto da sua seta inicial (esquerda).`,
            },
            {
              label: r`Descartar a solução porque corrente elétrica não pode ser negativa`,
              feedback: r`Uma grandeza escalar com orientação (como corrente em um ramo) pode perfeitamente resultar negativa nas equações para indicar sentido contrário ao arbitrado.`,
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
          text: r`Até aqui, todas as correntes eram constantes. Quando colocamos um **capacitor** em série com um resistor e ligamos uma bateria, a carga nas placas vai subindo aos poucos até o capacitor ficar cheio. Essa evolução suave no tempo é a base de temporizadores, flashes de câmera e filtros eletrônicos.`,
        },
        {
          type: "intuition",
          title: "Por que a carga não sobe de uma vez?",
          text: r`Imagine encher um tanque de água ligado a uma torneira por um cano fino (o resistor $R$). No instante inicial, o tanque está vazio, não faz contrapressão, e a água entra com vazão máxima ($\varepsilon/R$). Conforme o nível sobe (a tensão $V_C = q/C$ cresce), a diferença de pressão diminui, a corrente vai enfraquecendo exponencialmente e só para quando o tanque atinge a mesma tensão $\varepsilon$ da fonte.`,
        },
        {
          type: "formula",
          title: "Carga e descarga no circuito RC",
          text: r`Carregando com fonte $\varepsilon$ (partindo de capacitor descarregado):
$$q(t)=C\varepsilon\left(1-e^{-t/\tau}\right), \qquad i(t)=\frac{\varepsilon}{R}\,e^{-t/\tau}$$
Descarregando através de $R$ (partindo de carga inicial $Q_0$):
$$q(t)=Q_0\,e^{-t/\tau}, \qquad i(t)=-\frac{Q_0}{RC}\,e^{-t/\tau}$$
Em ambos os casos, $\tau = R\,C$ é a **constante de tempo** do circuito (medida em segundos, já que $\Omega\cdot\text{F} = \text{s}$) e $Q_{\text{máx}} = C\varepsilon$ é a carga final.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curvas exponenciais normalizadas da carga e da descarga de um capacitor em função de t dividido por tau.",
            caption: "Carga (1 - e^(-t/τ)) e descarga (e^(-t/τ)) normalizadas em função de t/τ. Em t = τ o capacitor atinge 63% da carga final; em 5τ já passou de 99%.",
            x: [0, 5],
            y: [0, 1.15],
            curves: [
              { f: (u) => 1 - Math.exp(-u), label: "Carga: q(t)/(Cε) = 1 - e^(-t/τ)", color: 1 },
              { f: (u) => Math.exp(-u), label: "Descarga: q(t)/Q₀ = e^(-t/τ)", color: 2, dashed: true },
            ],
            guides: [{ y: 1 }, { x: 1 }],
            points: [
              { x: 1, y: 1 - Math.exp(-1), label: "(τ; 0,63)" },
              { x: 1, y: Math.exp(-1), label: "(τ; 0,37)" },
            ],
          },
        },
        {
          type: "compare",
          title: "Comportamento extremo do capacitor ($t=0^+$ vs. $t\\to\\infty$)",
          left: {
            label: "Logo após ligar ($t=0^+$, descarregado)",
            tone: "good",
            items: [
              r`Como $q=0$, a tensão no capacitor é $V_C = q/C = 0$.`,
              r`Sem queda de tensão nele, o capacitor age como um **fio liso (curto-circuito)**.`,
              r`A corrente inicial no circuito é máxima: $i(0^+) = \varepsilon/R$.`,
            ],
          },
          right: {
            label: "Depois de muito tempo ($t\\gg\\tau$, $t\\ge 5\\tau$)",
            tone: "neutral",
            items: [
              r`O capacitor chega a $V_C = \varepsilon$ (em $t=\tau$ atinge $63\%$; em $5\tau$ passa de $99\%$).`,
              r`Sem diferença de potencial sobrando no resistor, a corrente zera.`,
              r`O ramo do capacitor age como um **circuito aberto (chave desligada)**.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Constante de tempo, corrente e energia no RC",
          open: true,
          statement: r`Um capacitor descarregado de $C = 50\ \mu\text{F}$ é ligado em série a um resistor $R = 20\ \text{k}\Omega$ e a uma bateria de $\varepsilon = 12\text{ V}$. Ache a constante de tempo $\tau$, a corrente inicial, a carga final, a carga em $t=\tau$ e a energia armazenada no fim.`,
          understand: r`Basta identificar $R$ em ohms e $C$ em farads para calcular $\tau = RC$, e aplicar as expressões de carga nos instantes pedidos ($t=0^+$, $t=\tau$ e $t\to\infty$).`,
          steps: [
            r`**Converta para o SI e ache $\tau$:** $R = 20\times 10^3\ \Omega$ e $C = 50\times 10^{-6}\text{ F}$. Logo: $$\tau = R\,C = (20\times 10^3)(50\times 10^{-6}) = 1000\times 10^{-3} = 1{,}0\text{ s}.$$`,
            r`**Corrente inicial ($t=0^+$):** com o capacitor descarregado agindo como fio, toda a tensão da bateria cai sobre $R$: $$i(0^+) = \frac{\varepsilon}{R} = \frac{12}{20\times 10^3} = 0{,}6\text{ mA}.$$`,
            r`**Carga final ($t\to\infty$):** quando a corrente zera, $V_C = \varepsilon = 12\text{ V}$: $$Q_{\text{máx}} = C\,\varepsilon = (50\times 10^{-6})\cdot 12 = 600\ \mu\text{C} = 0{,}6\text{ mC}.$$`,
            r`**Carga em $t = \tau = 1{,}0\text{ s}$:** substituindo $t/\tau = 1$: $$q(\tau) = Q_{\text{máx}}\left(1 - e^{-1}\right) \approx 0{,}6\text{ mC}\cdot (1 - 0{,}368) \approx 0{,}38\text{ mC}.$$`,
            r`**Energia final no capacitor:** $$U_E = \frac{1}{2}C\,\varepsilon^2 = \frac{1}{2}(50\times 10^{-6})(12)^2 = 3{,}6\text{ mJ}.$$ (Curiosidade clássica de prova: a bateria entregou $Q_{\text{máx}}\varepsilon = 7{,}2\text{ mJ}$, ou seja, **exatamente metade** se perdeu como calor no resistor!)`,
          ],
          answer: r`$\tau = 1{,}0\text{ s}$; $i(0^+) = 0{,}6\text{ mA}$; $Q_{\text{máx}} = 0{,}6\text{ mC}$; $q(\tau) \approx 0{,}38\text{ mC}$; $U_E = 3{,}6\text{ mJ}$.`,
          pitfalls: [
            r`Esquecer de converter $\text{k}\Omega$ ($10^3$) e $\mu\text{F}$ ($10^{-6}$) para unidades do SI ao calcular $\tau$.`,
            r`Achar que toda a energia fornecida pela bateria ($\varepsilon Q_{\text{máx}}$) vai parar no capacitor — sempre exatamente $50\%$ vira calor no resistor durante a carga a partir de uma fonte constante.`,
          ],
        },
        {
          type: "warning",
          text: r`A tensão $V_C = q/C$ em um capacitor **nunca dá salto** instantâneo — mudar $q$ em tempo zero exigiria uma corrente infinita ($i = dq/dt$). Já a corrente $i(t)$ no resistor pode sim pular no instante em que você fecha ou abre uma chave.`,
        },
        {
          type: "checkpoint",
          question: r`Num circuito com vários resistores, um capacitor inicialmente descarregado está ligado em paralelo com um resistor $R_2$. Depois de **muito tempo** com a bateria ligada, qual é a corrente que passa pelo ramo do capacitor?`,
          options: [
            {
              label: r`Zero, porque o capacitor carregado se comporta como circuito aberto`,
              correct: true,
              feedback: r`Exato! Depois de muito tempo ($t\gg\tau$), a carga do capacitor estaciona, então $i_C = dq/dt = 0$. Toda a corrente do circuito passa apenas pelos resistores (como se o capacitor fosse um fio cortado).`,
            },
            {
              label: r`A mesma que passa em $R_2$, porque os dois estão em paralelo`,
              feedback: r`Estar em paralelo garante a mesma **tensão**, não a mesma corrente. No regime estacionário, o resistor continua conduzindo normalmente enquanto o capacitor bloqueia a corrente contínua.`,
            },
            {
              label: r`Máxima, porque o capacitor já atingiu toda a tensão da fonte`,
              feedback: r`É o oposto: a corrente no capacitor é máxima em $t=0^+$ (quando ele ainda está vazio) e vai caindo até zerar quando ele termina de carregar.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Num nó entram $3$ A e $2$ A, e por um fio saem $4$ A. Quanto sai pelo último fio?`,
        hint: r`Entra $=$ sai.`,
        steps: [r`$5-4$.`],
        answer: r`$1$ A saindo`,
      },
      {
        statement: r`Qual a constante de tempo de um RC com $R=1\ \text{k}\Omega$ e $C=1\ \mu$F?`,
        hint: r`$\tau=RC$.`,
        steps: [r`$10^3\cdot10^{-6}$.`],
        answer: r`$1$ ms`,
      },
      {
        statement: r`Uma pilha de $9$ V alimenta dois resistores em série; um tem $3$ V. Quanto tem o outro?`,
        hint: r`Lei das malhas.`,
        steps: [r`$9-3$.`],
        answer: r`$6$ V`,
      },
    ],
    [
      {
        statement: r`Um capacitor de $100\ \mu$F carrega por $R=10\ \text{k}\Omega$ com $\varepsilon=10$ V. Ache $\tau$, a carga final e a carga em $t=1$ s.`,
        hint: r`$\tau=RC$ e $q=C\varepsilon(1-e^{-t/\tau})$.`,
        steps: [r`$\tau=1$ s; $C\varepsilon=10^{-3}$ C; $q(1)=10^{-3}(1-e^{-1})$.`],
        answer: r`$\tau=1$ s, $1$ mC e $\approx0{,}63$ mC`,
      },
      {
        statement: r`Em quanto tempo um capacitor descarregando perde metade da carga?`,
        hint: r`$e^{-t/\tau}=\frac12$.`,
        steps: [r`$t=\tau\ln2$.`],
        answer: r`$t=\tau\ln2\approx0{,}69\,\tau$`,
      },
      {
        statement: r`Duas baterias opostas, de $12$ V e $4$ V, estão numa malha com $4\ \Omega$ de resistência total. Qual a corrente?`,
        hint: r`As fems se subtraem.`,
        steps: [r`$\frac{12-4}4$.`],
        answer: r`$2$ A, no sentido da bateria de $12$ V`,
      },
    ],
    [
      {
        statement: r`No RC carregando ($100\ \mu$F, $10$ V), compare a energia final no capacitor com a energia que a bateria forneceu.`,
        hint: r`$U=\frac12C\varepsilon^2$ e a bateria fornece $Q\varepsilon$.`,
        steps: [
          r`$U=\frac12\cdot10^{-4}\cdot100=5$ mJ.`,
          r`A bateria fornece $Q\varepsilon=10^{-3}\cdot10=10$ mJ.`,
        ],
        answer: r`Metade ($5$ mJ) fica no capacitor e metade é dissipada no resistor`,
      },
      {
        statement: r`Duas fontes, $10$ V e $5$ V, cada uma com $1\ \Omega$ interno, estão em paralelo alimentando uma carga de $2\ \Omega$. Ache a tensão na carga e as correntes.`,
        hint: r`Lei dos nós com $V$ no nó de cima.`,
        steps: [
          r`$(V-10)+(V-5)+\frac V2=0$: $2{,}5V=15$, $V=6$ V.`,
          r`Carga: $3$ A. Fonte de $10$ V: $4$ A saindo; fonte de $5$ V: $1$ A entrando.`,
        ],
        answer: r`$6$ V; $3$ A na carga; $4$ A e $-1$ A nas fontes`,
      },
      {
        statement: r`Qual a corrente inicial num RC que começa a carregar, com $\varepsilon=10$ V e $R=10\ \text{k}\Omega$?`,
        hint: r`Descarregado, o capacitor age como fio.`,
        steps: [r`$\frac{10}{10^4}$.`],
        answer: r`$1$ mA`,
      },
    ],
    [
      {
        statement: r`Quanto tempo leva um capacitor para chegar a $99\%$ da carga final?`,
        hint: r`$1-e^{-t/\tau}=0{,}99$.`,
        steps: [r`$e^{-t/\tau}=0{,}01$: $t=\tau\ln100$.`],
        answer: r`$\approx4{,}6\,\tau$`,
      },
      {
        statement: r`Mostre que, ao descarregar, toda a energia $\frac{Q_0^2}{2C}$ é dissipada no resistor.`,
        hint: r`Integre $Ri^2$ de $0$ a $\infty$, com $i=\frac{Q_0}{RC}e^{-t/RC}$.`,
        steps: [
          r`$\displaystyle\int_0^\infty R\frac{Q_0^2}{R^2C^2}e^{-2t/RC}dt=\frac{Q_0^2}{RC^2}\cdot\frac{RC}2$.`,
        ],
        answer: r`$\dfrac{Q_0^2}{2C}$`,
      },
      {
        statement: r`No exemplo das duas fontes ($12$ V, $6$ V, resistores de $2$, $4$ e $2\ \Omega$), confira o resultado pelas malhas.`,
        hint: r`Malha da esquerda: $12-2I_1-4I_2=0$; malha da direita: $6-2I_3-4I_2=0$; nó: $I_2=I_1+I_3$.`,
        steps: [
          r`Com $I_1=2{,}4$ e $I_2=1{,}8$: $12-4{,}8-7{,}2=0$. ✓`,
          r`Com $I_3=-0{,}6$: $6+1{,}2-7{,}2=0$. ✓ E $2{,}4-0{,}6=1{,}8$. ✓`,
        ],
        answer: r`As duas leis dão as mesmas correntes`,
      },
    ],
  ],
  moreTopics: ["Leis de Kirchhoff", "Circuito RC", "Capacitores"],
};

export const circuitosComIndutores: Lesson = {
  slug: "circuitos-com-indutores",
  title: "Circuitos com Indutores",
  summary:
    "Indutor, circuito RL, energia magnética, oscilações LC e o circuito RLC.",
  goals: [
    "descrever o crescimento e o decaimento da corrente num RL",
    "calcular a energia num indutor",
    "achar a frequência das oscilações LC e RLC",
  ],
  sections: [
    {
      id: "rl",
      title: "Indutor e circuito RL",
      blocks: [
        {
          type: "text",
          text: r`Enquanto o capacitor armazena energia no campo elétrico e resiste a mudanças bruscas de **tensão**, o **indutor** (uma bobina de fio enrolado) armazena energia no campo magnético e resiste a mudanças bruscas de **corrente**.`,
        },
        {
          type: "intuition",
          title: "O indutor é a \"inércia\" elétrica do circuito",
          text: r`Pense numa roda pesada: você não consegue fazê-la girar nem freá-la instantaneamente. Da mesma forma, a corrente num indutor **nunca pula** em tempo zero. Se a corrente tenta subir rápido, o indutor cria uma fem contrária tentando segurá-la; se você tenta interromper a corrente abrindo uma chave, ele gera um pico de tensão tentando mantê-la fluindo (é daí que vêm faíscas ao desligar motores!).`,
        },
        {
          type: "formula",
          title: "Fem autoinduzida, energia e circuito RL",
          text: r`$$\varepsilon_L = -L\frac{di}{dt} \qquad\qquad U_B = \frac{1}{2}L\,i^2$$
Em um circuito **RL** em série com bateria $\varepsilon$ e constante de tempo $\tau = \dfrac{L}{R}$:
$$\text{Ligando: } i(t)=\frac{\varepsilon}{R}\left(1-e^{-t/\tau}\right) \qquad\qquad \text{Desligando: } i(t)=i_0\,e^{-t/\tau}$$
Onde $L$ é a indutância (em henrys, $\text{H}$), o sinal $-$ na fem traduz a Lei de Lenz (oposição à *variação* de $i$), e $\tau = L/R$ tem unidade de tempo ($\text{H}/\Omega = \text{s}$).`,
        },
        {
          type: "compare",
          title: "Capacitor vs. Indutor nos extremos ($t=0^+$ e $t\\to\\infty$)",
          left: {
            label: "Capacitor (partindo descarregado)",
            tone: "neutral",
            items: [
              r`**Grandeza contínua:** a tensão $V_C$ (ou carga $q$) nunca pula.`,
              r`Em $t=0^+$: $V_C=0 \implies$ age como um **fio liso**.`,
              r`Em $t\to\infty$: carregado ($i=0$) $\implies$ age como **circuito aberto**.`,
            ],
          },
          right: {
            label: "Indutor (partindo sem corrente)",
            tone: "neutral",
            items: [
              r`**Grandeza contínua:** a corrente $i_L$ nunca pula.`,
              r`Em $t=0^+$: $i_L=0 \implies$ age como um **circuito aberto**.`,
              r`Em $t\to\infty$: corrente constante ($di/dt=0 \implies \varepsilon_L=0$) $\implies$ age como um **fio ideal**.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Ligando um circuito RL",
          open: true,
          statement: r`Um circuito RL em série tem bateria $\varepsilon = 12\text{ V}$, resistor $R = 6\ \Omega$ e indutor $L = 3\text{ H}$. A chave é fechada em $t=0$ com corrente inicial nula. Determine $\tau$, a função $i(t)$, a tensão no indutor em $t=0^+$ e em $t=0{,}5\text{ s}$, e a energia magnética máxima armazenada.`,
          understand: r`Primeiro calculamos a constante de tempo $\tau = L/R$ e a corrente final $\varepsilon/R$. Depois escrevemos $i(t)$ e usamos a Lei das Malhas ($\varepsilon - R\,i - V_L = 0$) para achar a tensão no indutor sem precisar derivar na mão.`,
          steps: [
            r`**Constante de tempo e corrente final:** $$\tau = \frac{L}{R} = \frac{3}{6} = 0{,}5\text{ s}, \qquad I_{\text{final}} = \frac{\varepsilon}{R} = \frac{12}{6} = 2\text{ A}.$$`,
            r`**Expressão da corrente:** substituindo $\tau = 0{,}5\text{ s}$ (ou $1/\tau = 2\text{ s}^{-1}$): $$i(t) = 2\left(1 - e^{-2t}\right)\text{ A}.$$`,
            r`**Em $t=0^+$:** como $i(0^+) = 0$, não há queda no resistor ($R\,i = 0$). Pela Lei das Malhas, toda a tensão da fonte aparece nos terminais do indutor: $$V_L(0^+) = \varepsilon - R\cdot 0 = 12\text{ V}.$$`,
            r`**Em $t = 0{,}5\text{ s} = \tau$:** a corrente vale $i(0{,}5) = 2(1 - e^{-1}) \approx 2\cdot 0{,}632 = 1{,}26\text{ A}$. Logo, a tensão no resistor é $6 \cdot 1{,}26 = 7{,}58\text{ V}$, e sobra no indutor: $$V_L(0{,}5) = 12 - 7{,}58 \approx 4{,}42\text{ V} \quad (= 12\,e^{-1}).$$`,
            r`**Energia magnética final ($t\to\infty$, $i = 2\text{ A}$):** $$U_B = \frac{1}{2}L\,I_{\text{final}}^2 = \frac{1}{2}\cdot 3 \cdot 2^2 = 6\text{ J}.$$`,
          ],
          answer: r`$\tau = 0{,}5\text{ s}$; $i(t) = 2(1 - e^{-2t})\text{ A}$; $V_L(0^+)=12\text{ V}$; $V_L(0{,}5)\approx 4{,}42\text{ V}$; $U_B = 6\text{ J}$.`,
          takeaway: r`No RL, a tensão do indutor começa igual a $\varepsilon$ (em $t=0^+$) e cai exponencialmente até zero quando a corrente estabiliza.`,
        },
        {
          type: "warning",
          text: r`Cuidado com a fórmula de $\tau$! No circuito RC você **multiplica** ($\tau = RC$), mas no circuito RL você **divide** ($\tau = L/R$). Aumentar $R$ no RL diminui $\tau$ — ou seja, o circuito atinge a corrente final (que também é menor) *mais rápido*.`,
        },
        {
          type: "checkpoint",
          question: r`Em um circuito RL inicialmente desligado, fechamos a chave em $t=0$. Como o indutor se comporta **imediatamente após** fechar a chave ($t=0^+$) e **depois de muito tempo** ($t\to\infty$)?`,
          options: [
            {
              label: r`Em $t=0^+$ age como fio ideal; em $t\to\infty$ age como circuito aberto`,
              feedback: r`Esse é o comportamento do **capacitor** descarregado! O indutor faz exatamente o contrário porque resiste a mudanças de corrente.`,
            },
            {
              label: r`Em $t=0^+$ age como circuito aberto; em $t\to\infty$ age como fio ideal`,
              correct: true,
              feedback: r`Perfeito! Em $t=0^+$, a corrente ainda é zero (circuito aberto); em $t\to\infty$, a corrente estabiliza ($di/dt=0$), logo a fem do indutor zera e ele vira um fio ideal.`,
            },
          ],
        },
      ],
    },
    {
      id: "lc",
      title: "LC e RLC",
      blocks: [
        {
          type: "text",
          text: r`O que acontece se você ligar um capacitor já carregado com carga $Q_0$ diretamente a um indutor, sem nenhum resistor para dissipar calor? A energia não tem para onde escapar: ela sai do campo elétrico do capacitor, passa para o campo magnético do indutor quando o capacitor esvazia, e volta para o capacitor com polaridade invertida, oscilando sem parar.`,
        },
        {
          type: "intuition",
          title: "A analogia exata com o sistema massa-mola",
          text: r`O circuito **LC** tem a mesmíssima equação do movimento harmônico simples de um bloco preso a uma mola:
- Carga $q$ $\leftrightarrow$ posição $x$ (e corrente $i = dq/dt$ $\leftrightarrow$ velocidade $v$).
- Indutância $L$ $\leftrightarrow$ massa $m$ (energia magnética $\frac{1}{2}Li^2 \leftrightarrow$ cinética $\frac{1}{2}mv^2$).
- Inverso da capacitância $\frac{1}{C}$ $\leftrightarrow$ constante da mola $k$ (energia elétrica $\frac{q^2}{2C} \leftrightarrow$ potencial $\frac{1}{2}kx^2$).
- Se você colocar um resistor $R$ em série (**RLC**), ele faz o papel do **atrito viscoso**, amortecendo a oscilação!`,
        },
        {
          type: "formula",
          title: "Oscilações LC (sem resistência)",
          text: r`$$L\,q'' + \frac{q}{C} = 0 \implies q(t) = Q_0\cos(\omega t), \qquad \omega = \frac{1}{\sqrt{LC}}, \qquad f = \frac{\omega}{2\pi}$$
Por conservação de energia, em qualquer instante:
$$\frac{q(t)^2}{2C} + \frac{1}{2}L\,i(t)^2 = \frac{Q_0^2}{2C} = \frac{1}{2}L\,i_{\text{máx}}^2, \qquad\text{com } i_{\text{máx}} = \omega\,Q_0.$$`,
        },
        {
          type: "formula",
          title: "Circuito RLC em série (com amortecimento)",
          text: r`$$L\,q'' + R\,q' + \frac{q}{C} = 0$$
O regime da resposta depende de comparar a resistência $R$ com o valor crítico $R_{\text{crít}} = 2\sqrt{L/C}$:
- **Subamortecido ($R < 2\sqrt{L/C}$):** oscila com amplitude decaindo como $e^{-Rt/(2L)}$ e frequência angular reduzida:
$$\omega' = \sqrt{\frac{1}{LC} - \left(\frac{R}{2L}\right)^2}$$
- **Amortecimento crítico ($R = 2\sqrt{L/C}$):** limite exato em que deixa de oscilar e zera o mais rápido possível.
- **Superamortecido ($R > 2\sqrt{L/C}$):** atrito alto demais; volta a zero devagar, sem oscilar.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Comparação entre oscilação LC ideal de amplitude constante e oscilação RLC subamortecida decaindo dentro da envoltória exponencial.",
            caption: "No LC ideal (tracejado), a energia se conserva e a amplitude é constante. No RLC subamortecido (sólida), a amplitude cai conforme a envoltória e^(-Rt/2L).",
            x: [0, 10],
            y: [-1.15, 1.15],
            curves: [
              { f: (t) => Math.cos(2 * t), label: "LC ideal: cos(ωt)", color: 2, dashed: true },
              { f: (t) => Math.exp(-0.22 * t) * Math.cos(1.98 * t), label: "RLC subamortecido", color: 1 },
              { f: (t) => Math.exp(-0.22 * t), label: "Envoltória e^(-Rt/2L)", color: 3, dashed: true },
            ],
            guides: [{ y: 0 }],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Energia no LC e classificação de um RLC",
          open: true,
          statement: r`Considere $L = 0{,}25\text{ H}$ e $C = 4\ \mu\text{F}$, com carga inicial $Q_0 = 20\ \mu\text{C}$. (a) No circuito LC ideal, ache $\omega$, a corrente máxima e a corrente no instante em que $q = Q_0/2$. (b) Se colocarmos $R = 100\ \Omega$ em série, o circuito ainda oscila? Qual a nova frequência $\omega'$?`,
          understand: r`Na parte (a), achamos $\omega = 1/\sqrt{LC}$ e usamos a conservação de energia para descobrir quanto sobra no indutor quando $q = Q_0/2$. Na parte (b), comparamos $R$ com $2\sqrt{L/C}$ para classificar o amortecimento antes de aplicar a fórmula de $\omega'$.`,
          steps: [
            r`**Frequência angular do LC:** com $L = 0{,}25\text{ H}$ e $C = 4\times 10^{-6}\text{ F}$: $$LC = 0{,}25\cdot 4\times 10^{-6} = 10^{-6}\text{ s}^2 \implies \omega = \frac{1}{\sqrt{10^{-6}}} = 1000\text{ rad/s}.$$`,
            r`**Corrente máxima:** $$i_{\text{máx}} = \omega\,Q_0 = 1000\cdot (20\times 10^{-6}) = 0{,}02\text{ A} = 20\text{ mA}.$$`,
            r`**Corrente quando $q = Q_0/2$:** pela conservação de energia, a energia no capacitor cai para $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ da energia total $U_{\text{total}}$, então $\frac{3}{4}$ dela estão no indutor: $$\frac{1}{2}L\,i^2 = \frac{3}{4}\left(\frac{1}{2}L\,i_{\text{máx}}^2\right) \implies i = \frac{\sqrt{3}}{2}\,i_{\text{máx}} \approx 0{,}866\cdot 20\text{ mA} \approx 17{,}3\text{ mA}.$$`,
            r`**Classificação do RLC com $R = 100\ \Omega$:** calculamos a resistência crítica: $$2\sqrt{\frac{L}{C}} = 2\sqrt{\frac{0{,}25}{4\times 10^{-6}}} = 2\sqrt{62\,500} = 2\cdot 250 = 500\ \Omega.$$ Como $R = 100\ \Omega < 500\ \Omega$, o circuito é **subamortecido** (ele oscila!).`,
            r`**Nova frequência angular $\omega'$:** usando $\frac{1}{LC} = \omega^2 = 10^6$ e $\frac{R}{2L} = \frac{100}{0{,}5} = 200\text{ s}^{-1}$: $$\omega' = \sqrt{10^6 - 200^2} = \sqrt{1\,000\,000 - 40\,000} = \sqrt{960\,000} \approx 980\text{ rad/s}.$$`,
          ],
          answer: r`(a) $\omega = 1000\text{ rad/s}$, $i_{\text{máx}} = 20\text{ mA}$, $i \approx 17{,}3\text{ mA}$; (b) Sim (subamortecido), com $\omega' \approx 980\text{ rad/s}$.`,
          takeaway: r`No LC, a energia no capacitor varia com $q^2$, não linearmente com $q$: metade da carga significa apenas $1/4$ da energia elétrica e $3/4$ no indutor.`,
        },
        {
          type: "checkpoint",
          question: r`Num circuito LC oscilando livremente, quando a carga do capacitor cai para a **metade** do seu valor máximo ($q = Q_0/2$), que fração da energia total do circuito está armazenada no **indutor**?`,
          options: [
            {
              label: r`$1/2$ da energia total`,
              feedback: r`Cuidado! A energia no capacitor depende do **quadrado** da carga ($U_E = \frac{q^2}{2C}$). Cortar $q$ pela metade reduz $U_E$ a $(1/2)^2 = 1/4$, não $1/2$.`,
            },
            {
              label: r`$1/4$ da energia total`,
              feedback: r`Quase: $1/4$ é a fração que **ficou no capacitor**. A pergunta pede o que está no **indutor**, que recebe o restante para completar $100\%$.`,
            },
            {
              label: r`$3/4$ da energia total`,
              correct: true,
              feedback: r`Isso! Como $U_E \propto q^2$, em $q=Q_0/2$ o capacitor guarda $(1/2)^2 = 1/4$ do total, e os $3/4$ restantes estão no campo magnético do indutor.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual a constante de tempo de um RL com $L=2$ H e $R=4\ \Omega$?`,
        hint: r`$\tau=\frac LR$.`,
        steps: [r`$\frac24$.`],
        answer: r`$0{,}5$ s`,
      },
      {
        statement: r`Quanta energia guarda um indutor de $0{,}5$ H com $2$ A?`,
        hint: r`$\frac12Li^2$.`,
        steps: [r`$\frac12\cdot0{,}5\cdot4$.`],
        answer: r`$1$ J`,
      },
      {
        statement: r`Ache a frequência de um LC com $L=1$ H e $C=1\ \mu$F.`,
        hint: r`$\omega=\frac1{\sqrt{LC}}$ e $f=\frac\omega{2\pi}$.`,
        steps: [r`$\omega=\frac1{10^{-3}}=1000$ rad/s; $f=\frac{1000}{2\pi}$.`],
        answer: r`$\omega=1000$ rad/s, $f\approx159$ Hz`,
      },
    ],
    [
      {
        statement: r`Um RL tem $\varepsilon=12$ V, $R=6\ \Omega$ e $L=3$ H. Ache $i(t)$ e $i(0{,}5)$.`,
        hint: r`$\tau=0{,}5$ s e $\frac\varepsilon R=2$ A.`,
        steps: [r`$i=2(1-e^{-2t})$; $i(0{,}5)=2(1-e^{-1})$.`],
        answer: r`$\approx1{,}26$ A`,
      },
      {
        statement: r`A corrente num indutor de $0{,}2$ H cai $3$ A em $0{,}01$ s. Qual a fem induzida?`,
        hint: r`$|\varepsilon|=L\left|\frac{\Delta i}{\Delta t}\right|$.`,
        steps: [r`$0{,}2\cdot\frac3{0{,}01}$.`],
        answer: r`$60$ V`,
      },
      {
        statement: r`Num LC com $L=1$ H, $C=1\ \mu$F e $Q_0=10\ \mu$C, qual a corrente máxima?`,
        hint: r`$i_{max}=\omega Q_0$.`,
        steps: [r`$1000\cdot10^{-5}$.`],
        answer: r`$0{,}01$ A`,
      },
    ],
    [
      {
        statement: r`No RL com $\tau=0{,}5$ s, quando a corrente chega a $90\%$ do valor final?`,
        hint: r`$e^{-t/\tau}=0{,}1$.`,
        steps: [r`$t=0{,}5\ln10$.`],
        answer: r`$\approx1{,}15$ s`,
      },
      {
        statement: r`Num LC, quando a carga do capacitor é $\frac{Q_0}2$, que fração da energia está no indutor?`,
        hint: r`Energia no capacitor $\propto q^2$.`,
        steps: [r`No capacitor: $\left(\frac12\right)^2=\frac14$ do total. No indutor, o resto.`],
        answer: r`$\frac34$`,
      },
      {
        statement: r`Um RLC tem $R=100\ \Omega$, $L=1$ H e $C=10\ \mu$F. Ele oscila? Com que frequência angular?`,
        hint: r`Compare $R$ com $2\sqrt{L/C}$.`,
        steps: [
          r`$2\sqrt{L/C}=2\sqrt{10^5}\approx632\ \Omega>100$: subamortecido.`,
          r`$\omega'=\sqrt{10^5-50^2}=\sqrt{97\,500}$.`,
        ],
        answer: r`Sim, com $\omega'\approx312$ rad/s`,
      },
    ],
    [
      {
        statement: r`No RLC anterior ($L=1$ H, $C=10\ \mu$F), que $R$ dá amortecimento crítico?`,
        hint: r`$R=2\sqrt{L/C}$.`,
        steps: [r`$2\sqrt{10^5}$.`],
        answer: r`$\approx632\ \Omega$`,
      },
      {
        statement: r`Mostre que, quando um RL é desligado, a energia dissipada no resistor é toda a energia $\frac12Li_0^2$ do indutor.`,
        hint: r`$\int_0^\infty Ri_0^2e^{-2Rt/L}dt$.`,
        steps: [r`$Ri_0^2\cdot\dfrac L{2R}=\dfrac12Li_0^2$.`],
        answer: r`$\dfrac12Li_0^2$`,
      },
      {
        statement: r`Indutores de $2$ H e $3$ H (sem acoplamento) equivalem a quanto em série? E em paralelo?`,
        hint: r`Indutores se combinam como resistores.`,
        steps: [r`Série: $5$ H. Paralelo: $\frac{6}{5}$ H.`],
        answer: r`$5$ H e $1{,}2$ H`,
      },
    ],
  ],
  moreTopics: ["Indutância", "Circuito RL", "Circuito LC"],
};
