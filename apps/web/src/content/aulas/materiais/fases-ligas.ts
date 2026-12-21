import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const diagramaFases: Lesson = {
  slug: "diagrama-de-fases",
  title: "Diagrama de Fases",
  summary:
    "Fases e microestrutura, diagramas isomorfos e eutéticos, regra da alavanca, reações invariantes e o diagrama ferro-carbono.",
  goals: [
    "Ler fases e composições num diagrama binário",
    "Aplicar a regra da alavanca",
    "Identificar reações eutética, eutetoide e peritética",
    "Usar o diagrama Fe-Fe₃C para prever a microestrutura de aços",
  ],
  sections: [
    {
      id: "conceitos",
      title: "Conceitos e diagrama isomorfo",
      blocks: [
        {
          type: "text",
          text: r`Misturar dois metais não gera apenas uma "média" das propriedades deles. Dependendo da **temperatura** e da **composição**, os átomos podem formar um líquido homogêneo, um único sólido ou uma mistura de cristais diferentes — mudando drasticamente a resistência, a ductilidade e o ponto de fusão. O **diagrama de fases** é o mapa de equilíbrio (para resfriamento lento) que diz exatamente o que existe em cada ponto $(C_0, T)$.`,
        },
        {
          type: "list",
          items: [
            r`**Fase:** qualquer porção do material que seja física e quimicamente homogênea, com estrutura cristalina e composição próprias. Água líquida e gelo são duas fases; já dois grãos de cobre puro com orientações diferentes são **uma única fase**.`,
            r`**Limite de solubilidade:** concentração máxima de soluto que um solvente consegue dissolver sem formar uma segunda fase (como açúcar no café até começar a sobrar no fundo).`,
            r`**Sistema isomorfo (ex.: Cu-Ni):** os dois metais têm raios atômicos parecidos e mesma estrutura cristalina (CFC), dissolvendo-se um no outro em **qualquer proporção** ($0\%$ a $100\%$) tanto no líquido quanto no sólido $\alpha$.`,
          ],
        },
        {
          type: "intuition",
          title: "As três regiões do diagrama Cu-Ni",
          text: r`Acima da curva **liquidus**, tudo é líquido ($L$). Abaixo da curva **solidus**, tudo é solução sólida ($\alpha$). Entre as duas curvas, existe uma zona pastosa bifásica ($L+\alpha$): para saber a composição química de cada fase ali dentro, você traça uma linha horizontal na temperatura $T$ — a **isoterma (linha de amarração)** — até bater nas fronteiras liquidus ($C_L$) e solidus ($C_\alpha$).`,
        },
        {
          type: "formula",
          title: "Regra da alavanca (frações mássicas numa região bifásica)",
          text: r`Sendo $C_0$ a composição global da liga e $C_L$, $C_\alpha$ as composições lidas nas extremidades da linha de amarração à temperatura $T$: $$W_L=\frac{C_\alpha-C_0}{C_\alpha-C_L},\qquad W_\alpha=\frac{C_0-C_L}{C_\alpha-C_L}$$ onde $W_L$ e $W_\alpha$ são as frações em massa de líquido e de sólido (com $W_L+W_\alpha=1$).`,
        },
        {
          type: "intuition",
          title: "Macete da gangorra: pegue sempre o braço OPOSTO",
          text: r`Pense numa gangorra apoiada em $C_0$, com o líquido em $C_L$ e o sólido em $C_\alpha$. Quanto mais perto $C_0$ estiver de $C_\alpha$, **mais sólido $\alpha$** existe na mistura — por isso, para calcular a fração de uma fase, você divide o **braço oposto** a ela pelo comprimento total da linha de amarração ($C_\alpha - C_L$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Aplicando a regra da alavanca na liga Cu-35%Ni",
          open: true,
          statement: r`Uma liga Cu-$35\%$Ni encontra-se em equilíbrio a $1250$ °C, onde a linha de amarração corta a liquidus em $C_L=31{,}5\%$ Ni e a solidus em $C_\alpha=42{,}5\%$ Ni. Calcule as frações mássicas de líquido ($W_L$) e de sólido ($W_\alpha$).`,
          understand: r`Como $C_0=35\%$ está entre $31{,}5\%$ e $42{,}5\%$, a liga está na região bifásica $L+\alpha$. Precisamos medir o comprimento total da linha de amarração e usar o braço oposto para cada fase.`,
          steps: [
            r`**Comprimento total da linha de amarração:** $$C_\alpha - C_L = 42{,}5 - 31{,}5 = 11{,}0\%\text{ Ni}.$$`,
            r`**Fração de líquido $W_L$ (braço oposto, do lado de $\alpha$):** $$W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L} = \frac{42{,}5 - 35}{11{,}0} = \frac{7{,}5}{11{,}0} \approx 0{,}682 \;(68{,}2\%).$$`,
            r`**Fração de sólido $W_\alpha$ (braço oposto, do lado de $L$):** $$W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L} = \frac{35 - 31{,}5}{11{,}0} = \frac{3{,}5}{11{,}0} \approx 0{,}318 \;(31{,}8\%).$$ Conferindo: $0{,}682 + 0{,}318 = 1{,}000$.`,
          ],
          answer: r`$W_L \approx 0{,}68$ ($68\%$) e $W_\alpha \approx 0{,}32$ ($32\%$)`,
          pitfalls: [
            r`Inverter os numeradores e calcular $W_L$ usando $C_0 - C_L$. Repare no bom senso: $35\%$ está mais perto de $31{,}5\%$ (lado líquido) do que de $42{,}5\%$ (lado sólido), logo tem que haver **mais líquido** do que sólido!`,
          ],
          takeaway: r`Na regra da alavanca, sempre confira o resultado pelo bom senso: a fase mais próxima de $C_0$ é a que aparece em maior quantidade.`,
        },
        {
          type: "warning",
          text: r`O diagrama prevê o **equilíbrio** (resfriamento bem lento). Se uma liga Cu-Ni for resfriada rápido demais, os átomos de Ni não têm tempo de difundir no sólido para homogeneizar a fase $\alpha$, gerando grãos com núcleo rico em Ni e casca pobre em Ni — defeito chamado **zonamento** (ou segregação dendrítica).`,
        },
        {
          type: "checkpoint",
          question: r`Numa região bifásica $L+\alpha$ a uma dada temperatura, temos $C_L=20\%$ B e $C_\alpha=60\%$ B. Se a liga tem $C_0=52\%$ B, qual fase está em maior proporção?`,
          options: [
            {
              label: r`Líquido ($L$), pois $52\%$ está longe de $20\%$`,
              feedback: r`Cuidado! $52\%$ está perto de $C_\alpha=60\%$, o que significa que a composição global puxou quase tudo para o lado sólido. Pela alavanca, $W_\alpha=\frac{52-20}{60-20}=80\%$ e $W_L=20\%$.`,
            },
            {
              label: r`Sólido ($\alpha$), com $80\%$ em massa`,
              correct: true,
              feedback: r`Exato! Como $C_0=52\%$ está muito mais perto de $C_\alpha=60\%$ do que de $C_L=20\%$, o sólido domina: $W_\alpha=\frac{52-20}{60-20}=\frac{32}{40}=0{,}80$ ($80\%$).`,
            },
          ],
        },
      ],
    },
    {
      id: "eutetico",
      title: "Diagramas eutéticos e reações invariantes",
      blocks: [
        {
          type: "text",
          text: r`Diferente do par Cu-Ni, a maioria dos metais não se dissolve totalmente no estado sólido. Em sistemas como **chumbo-estanho (Pb-Sn)**, existem duas soluções sólidas terminais ($\alpha$, rica em Pb, e $\beta$, rica em Sn) e uma composição especial onde o ponto de fusão despenca: o **ponto eutético** (do grego, *"que funde facilmente"*).`,
        },
        {
          type: "text",
          text: r`Pela **regra das fases de Gibbs** a pressão constante ($F = C - P + 1$), num sistema binário ($C=2$) com três fases coexistindo ($P=3$), sobram $F = 2 - 3 + 1 = 0$ graus de liberdade. Ou seja: tanto a temperatura quanto as composições das três fases ficam travadas! Por isso chamamos esses encontros de **reações invariantes**.`,
        },
        {
          type: "formula",
          title: "As três reações invariantes clássicas (ao resfriar)",
          text: r`$$\begin{aligned}
\textbf{Eutética:}\quad & L \longrightarrow \alpha + \beta \qquad (\text{ex.: Pb-Sn a } 183\text{ °C e } 61{,}9\%\text{ Sn}) \\
\textbf{Eutetoide:}\quad & \gamma \longrightarrow \alpha + \mathrm{Fe_3C} \qquad (\text{1 sólido vira 2 sólidos}) \\
\textbf{Peritética:}\quad & L + \alpha \longrightarrow \beta \qquad (\text{líquido + sólido viram 1 novo sólido})
\end{aligned}$$`,
        },
        {
          type: "intuition",
          title: "Como gravar sem decorar",
          text: r`Na **eutética**, um líquido se divide em dois sólidos ($1 \to 2$) formando **lamelas alternadas** de $\alpha$ e $\beta$ (porque os átomos precisam caminhar curtas distâncias para os lados para se separar). O sufixo *-oide* de **eutetoide** significa "parecido com": também é $1 \to 2$, só que tudo acontece já no estado sólido. Já a **peritética** faz o caminho inverso de contagem: junta $2$ fases ($L+\alpha$) para formar $1$ novo sólido ($\beta$).`,
        },
        {
          type: "text",
          text: r`Quando a composição não cai exatamente no ponto eutético, a solidificação acontece em duas etapas. Ligas **hipoeutéticas** (à esquerda do eutético) formam primeiro cristais de **$\alpha$ primário (proeutético)** enquanto o líquido restante enriquece em soluto até atingir a composição eutética; ao cruzar a temperatura eutética, todo esse líquido restante vira **microestrutura eutética**. Ligas **hipereutéticas** (à direita) fazem o mesmo, começando com **$\beta$ primário**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Quanto vira fase primária e quanto vira eutético?",
          open: true,
          statement: r`Uma liga Pb-$40\%$Sn é resfriada lentamente até logo abaixo da temperatura eutética ($183$ °C). Sabendo que, logo acima de $183$ °C, a fase $\alpha$ tem $18{,}3\%$ Sn e o líquido tem $61{,}9\%$ Sn, calcule as frações de **$\alpha$ primário** e de **microestrutura eutética**.`,
          understand: r`Logo acima de $183$ °C temos $\alpha$ primário em equilíbrio com o líquido restante. Ao passar de $183$ °C, o $\alpha$ já formado não muda de quantidade, e **todo** o líquido restante se transforma integralmente em microestrutura eutética.`,
          steps: [
            r`**Identifique se é hipo ou hipereutética:** como $40\% < 61{,}9\%$, a liga é **hipoeutética** (forma $\alpha$ primário).`,
            r`**Aplique a alavanca logo acima de $183$ °C** entre $C_\alpha=18{,}3\%$ e $C_L=61{,}9\%$: $$W_{\alpha,\text{primário}} = \frac{C_L - C_0}{C_L - C_\alpha} = \frac{61{,}9 - 40}{61{,}9 - 18{,}3} = \frac{21{,}9}{43{,}6} \approx 0{,}502 \;(50{,}2\%).$$`,
            r`**Encontre a fração de microestrutura eutética:** ela vem toda do líquido que existia logo acima de $183$ °C: $$W_{\text{eutético}} = W_L = 1 - 0{,}502 = 0{,}498 \;(49{,}8\%).$$`,
          ],
          answer: r`$\approx 50\%$ de $\alpha$ primário e $\approx 50\%$ de microestrutura eutética`,
          pitfalls: [
            r`Confundir **microconstituintes** ($\alpha$ primário + eutético) com **fases totais** ($\alpha$ total + $\beta$ total). A microestrutura eutética já contém lamelas de $\alpha$ e de $\beta$ dentro dela!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual destas transformações ao resfriar representa uma reação **eutetoide**?`,
          options: [
            {
              label: r`$L \to \alpha + \beta$`,
              feedback: r`Essa é a reação **eutética**, pois parte de uma fase líquida ($L$).`,
            },
            {
              label: r`$\gamma \to \alpha + \mathrm{Fe_3C}$`,
              correct: true,
              feedback: r`Correto! Na eutetoide, uma fase sólida ($\gamma$) se transforma em duas novas fases sólidas ($\alpha + \mathrm{Fe_3C}$) a temperatura constante.`,
            },
            {
              label: r`$L + \alpha \to \beta$`,
              feedback: r`Essa é a reação **peritética**, na qual um líquido reage com um sólido para formar outro sólido.`,
            },
          ],
        },
      ],
    },
    {
      id: "ferro-carbono",
      title: "Diagrama ferro-carbeto de ferro",
      blocks: [
        {
          type: "text",
          text: r`O ferro puro é mole demais para a maior parte das estruturas. Ao adicionar carbono, tudo muda porque o ferro é **alotrópico** (muda de rede cristalina com a temperatura). Até $2{,}14\%$ C temos os **aços**; acima disso, os **ferros fundidos**. Como a cementita ($\mathrm{Fe_3C}$) contém $6{,}70\%$ C em massa, o diagrama mais usado na engenharia vai de $0\%$ até $6{,}70\%$ C.`,
        },
        {
          type: "list",
          items: [
            r`**Ferrita ($\alpha$, CCC):** solução sólida intersticial de C no Fe $\alpha$. Os vazios da rede CCC são bem apertados, então ela dissolve no máximo **$0{,}022\%$ C** (a $727$ °C). É mole, dúctil e magnética.`,
            r`**Austenita ($\gamma$, CFC):** os interstícios maiores da rede CFC permitem dissolver até **$2{,}14\%$ C** (a $1147$ °C). Nos aços carbono comuns, só existe em alta temperatura.`,
            r`**Cementita ($\mathrm{Fe_3C}$):** composto intermetálico com **$6{,}70\%$ C** fixos. Extremamente dura e frágil.`,
            r`**Perlita:** não é uma fase única, mas uma microestrutura de lamelas alternadas de ferrita e cementita formada na reação eutetoide a **$727$ °C** e **$0{,}76\%$ C**: $$\gamma\;(0{,}76\%\text{ C}) \longrightarrow \alpha\;(0{,}022\%\text{ C}) + \mathrm{Fe_3C}\;(6{,}70\%\text{ C}).$$`,
            r`**Ponto eutético ($4{,}30\%$ C e $1147$ °C):** explica por que ferros fundidos com $\sim 4\%$ C fundem perto de $1150$ °C (bem abaixo dos $\sim 1500$ °C do aço) e preenchem moldes com facilidade.`,
          ],
        },
        {
          type: "compare",
          title: "Resfriamento lento de aços: hipoeutetoide vs. hipereutetoide",
          left: {
            label: "Hipoeutetoide (< 0,76% C)",
            tone: "neutral",
            items: [
              r`Ao cruzar a linha $A_3$, nucleia **ferrita proeutetoide ($\alpha$)** nos contornos de grão da austenita.`,
              r`A austenita restante vai enriquecendo em carbono até chegar a $0{,}76\%$ C.`,
              r`A $727$ °C ($A_1$), essa austenita vira **perlita**. Microestrutura final: ferrita proeutetoide + perlita.`,
            ],
          },
          right: {
            label: "Hipereutetoide (0,76% a 2,14% C)",
            tone: "neutral",
            items: [
              r`Ao cruzar a linha $A_{cm}$, precipita **cementita proeutetoide ($\mathrm{Fe_3C}$)** em rede nos contornos de grão.`,
              r`A austenita restante vai empobrecendo em carbono até chegar a $0{,}76\%$ C.`,
              r`A $727$ °C ($A_1$), essa austenita vira **perlita**. Microestrutura final: cementita proeutetoide + perlita.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Atenção máxima na alavanca do aço logo abaixo de $727$ °C! Para achar **microconstituintes** (proeutetoide vs. perlita), uma das pontas da alavanca é **$0{,}76\%$ C** (a composição da perlita). Já para achar as **fases totais** ($\alpha$ total vs. $\mathrm{Fe_3C}$ total), as pontas são **$0{,}022\%$ C** e **$6{,}70\%$ C**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Microconstituintes vs. fases totais num aço 0,40% C",
          open: true,
          statement: r`Um aço com $0{,}40\%$ C é resfriado lentamente até logo abaixo de $727$ °C. Calcule: (a) as frações de **ferrita proeutetoide** e **perlita**; (b) as frações totais das fases **ferrita** e **cementita**.`,
          understand: r`Como $0{,}40\% < 0{,}76\%$, o aço é hipoeutetoide. No item (a) queremos os microconstituintes (que separam o que formou antes de $727$ °C do que virou perlita), então usamos o intervalo $[0{,}022\%,\ 0{,}76\%]$. No item (b) queremos todas as fases juntas, então usamos o intervalo completo $[0{,}022\%,\ 6{,}70\%]$.`,
          steps: [
            r`**Item (a) — Fração de perlita ($W_P$) e de ferrita proeutetoide ($W_{\alpha,\text{pro}}$):** toda a austenita que existia a $0{,}76\%$ C virou perlita, logo $$W_P = \frac{C_0 - 0{,}022}{0{,}76 - 0{,}022} = \frac{0{,}40 - 0{,}022}{0{,}738} = \frac{0{,}378}{0{,}738} \approx 0{,}512 \;(51{,}2\%).$$ A ferrita proeutetoide é o complemento: $$W_{\alpha,\text{pro}} = 1 - 0{,}512 = 0{,}488 \;(48{,}8\%).$$`,
            r`**Item (b) — Fração total de cementita ($W_{\mathrm{Fe_3C}}$) e de ferrita ($W_{\alpha,\text{total}}$):** agora usamos os extremos das fases reais ($0{,}022\%$ e $6{,}70\%$): $$W_{\mathrm{Fe_3C}} = \frac{0{,}40 - 0{,}022}{6{,}70 - 0{,}022} = \frac{0{,}378}{6{,}678} \approx 0{,}057 \;(5{,}7\%).$$ Logo, $$W_{\alpha,\text{total}} = 1 - 0{,}057 = 0{,}943 \;(94{,}3\%).$$`,
          ],
          answer: r`(a) $\approx 51{,}2\%$ perlita e $48{,}8\%$ ferrita proeutetoide; (b) $\approx 94{,}3\%$ ferrita total e $5{,}7\%$ cementita total`,
          takeaway: r`Repare que $W_{\alpha,\text{total}} = 94{,}3\%$ é bem maior que $W_{\alpha,\text{pro}} = 48{,}8\%$: os outros $45{,}5\%$ de ferrita estão justamente nas lamelas da perlita!`,
        },
        {
          type: "checkpoint",
          question: r`Para calcular a fração de **cementita proeutetoide** num aço hipereutetoide ($1{,}2\%$ C) logo abaixo de $727$ °C, quais extremos você coloca no denominador da regra da alavanca?`,
          options: [
            {
              label: r`$6{,}70 - 0{,}022$`,
              feedback: r`Esse intervalo calcula a **cementita total** (contando tanto a proeutetoide quanto a que está dentro da perlita).`,
            },
            {
              label: r`$6{,}70 - 0{,}76$`,
              correct: true,
              feedback: r`Isso mesmo! No aço hipereutetoide, os dois microconstituintes são **perlita** ($0{,}76\%$ C) e **cementita proeutetoide** ($6{,}70\%$ C), então $W_{\mathrm{Fe_3C},\text{pro}} = \frac{1{,}2 - 0{,}76}{6{,}70 - 0{,}76} \approx 7{,}4\%$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quantas fases há numa liga Cu-Ni totalmente líquida?`, r`Líquido homogêneo.`, [r`Uma fase.`], r`$1$`),
      ex(r`Qual a composição do eutetoide no sistema Fe-C?`, r`Perlita.`, [r`$0{,}76\%$ C a $727$ °C.`], r`$0{,}76\%$ C`),
      ex(r`Escreva a reação eutetoide do aço.`, r`Austenita ao resfriar.`, [r`$\gamma\to\alpha+\mathrm{Fe_3C}$.`], r`$\gamma\to\alpha+\mathrm{Fe_3C}$`),
      ex(r`Aço com $0{,}4\%$ C é hipo ou hipereutetoide?`, r`Compare com $0{,}76\%$.`, [r`$0{,}4<0{,}76$.`], r`Hipoeutetoide`),
      ex(r`Qual a estrutura cristalina da austenita?`, r`$\gamma$.`, [r`CFC.`], r`CFC`),
    ],
    [
      ex(r`Liga com $C_0=40$, $C_L=30$ e $C_\alpha=50$ (% B). Frações?`, r`Alavanca.`, [r`$W_L=\frac{50-40}{20}$.`], r`$W_L=0{,}5$ e $W_\alpha=0{,}5$`),
      ex(r`Aço $0{,}4\%$ C logo abaixo de $727$ °C. Fração de perlita?`, r`$\frac{C_0-0{,}022}{0{,}76-0{,}022}$.`, [r`$\frac{0{,}378}{0{,}738}$.`], r`$\approx51\%$ perlita`),
      ex(r`Mesmo aço: fração de ferrita proeutetoide?`, r`$1-W_P$.`, [r`$1-0{,}51$.`], r`$\approx49\%$`),
      ex(r`Pb-Sn com $40\%$ Sn é hipo ou hipereutética?`, r`Eutético a $61{,}9\%$.`, [r`$40<61{,}9$.`], r`Hipoeutética`),
      ex(r`Qual o máximo de carbono que a ferrita dissolve?`, r`Muito pouco.`, [r`$0{,}022\%$ a $727$ °C.`], r`$0{,}022\%$ C`),
    ],
    [
      ex(r`Aço com $1{,}2\%$ C logo abaixo de $727$ °C. Fração de cementita proeutetoide?`, r`$\frac{C_0-0{,}76}{6{,}70-0{,}76}$.`, [r`$\frac{0{,}44}{5{,}94}$.`], r`$\approx7{,}4\%$`),
      ex(r`Aço $0{,}4\%$ C: frações totais de ferrita e cementita abaixo de $727$ °C.`, r`Alavanca entre $0{,}022$ e $6{,}70$.`, [r`$W_{Fe_3C}=\frac{0{,}4-0{,}022}{6{,}678}=0{,}057$.`], r`Ferrita $\approx94{,}3\%$, cementita $\approx5{,}7\%$`),
      ex(r`Pb-Sn com $40\%$ Sn logo acima de $183$ °C ($\alpha$ com $18{,}3\%$, líquido com $61{,}9\%$). Fração de $\alpha$ primário?`, r`Alavanca.`, [r`$W_\alpha=\frac{61{,}9-40}{61{,}9-18{,}3}=\frac{21{,}9}{43{,}6}$.`], r`$\approx50\%$`),
      ex(r`No mesmo caso, que fração vira microestrutura eutética ao passar de $183$ °C?`, r`O líquido restante.`, [r`$W_L=1-0{,}50$.`], r`$\approx50\%$`),
      ex(r`Um aço tem $25\%$ de ferrita proeutetoide. Quanto carbono?`, r`$W_P=0{,}75=\frac{C_0-0{,}022}{0{,}738}$.`, [r`$C_0=0{,}022+0{,}75\cdot0{,}738$.`], r`$\approx0{,}58\%$ C`),
    ],
    [
      ex(r`Descreva o resfriamento lento de um aço $0{,}4\%$ C desde $900$ °C.`, r`Atravesse as linhas A3 e A1.`, [r`A $900$ °C: austenita.`, r`Ao cruzar A3 ($\sim$800 °C), forma ferrita proeutetoide nos contornos; a austenita restante enriquece em C.`, r`A $727$ °C, a austenita com $0{,}76\%$ vira perlita.`], r`Austenita → ferrita proeutetoide + austenita → ferrita + perlita`),
      ex(r`A análise mostra $10\%$ de cementita total num aço resfriado lentamente. Quanto carbono e que microestrutura?`, r`$0{,}10=\frac{C_0-0{,}022}{6{,}678}$.`, [r`$C_0=0{,}022+0{,}668=0{,}69\%$.`], r`$\approx0{,}69\%$ C: hipoeutetoide, quase toda perlita`),
      ex(r`Por que ferros fundidos são bons para peças moldadas?`, r`Ponto de fusão perto do eutético.`, [r`Com $\sim4\%$ C, fundem perto de $1150$ °C, bem abaixo do aço ($\sim1500$ °C), e escoam bem no molde.`], r`Fundem a temperatura mais baixa e têm boa fluidez`),
      ex(r`Regra das fases de Gibbs num ponto eutético binário a pressão constante: quantos graus de liberdade?`, r`$F=C-P+1$.`, [r`$C=2$, $P=3$ ($L,\alpha,\beta$).`], r`$F=0$: ponto invariante`),
      ex(r`Uma liga Cu-Ni resfriada rápido demais pode ter "zonamento" (núcleo rico em Ni). Por quê?`, r`Difusão no sólido.`, [r`O primeiro sólido é rico em Ni; para homogeneizar, o Ni precisa difundir no sólido, o que é lento.`], r`Falta tempo para a difusão homogeneizar o sólido`),
    ],
  ],
  moreTopics: [],
};

export const transformacoesFases: Lesson = {
  slug: "transformacoes-de-fases",
  title: "Transformações de Fases",
  summary:
    "Difusão, nucleação e crescimento, cinética de Avrami, diagramas TTT e de resfriamento contínuo, perlita, bainita e martensita.",
  goals: [
    "Aplicar as leis de Fick e a dependência de Arrhenius da difusão",
    "Explicar nucleação e crescimento e a equação de Avrami",
    "Ler diagramas TTT e CCT",
    "Prever microestruturas de perlita, bainita e martensita",
  ],
  sections: [
    {
      id: "difusao",
      title: "Difusão",
      blocks: [
        {
          type: "text",
          text: r`O diagrama de fases diz o que acontece se você esperar o tempo que for preciso. Na prática industrial, porém, você quase sempre corre contra o relógio (ou resfria rápido de propósito). Como quase toda transformação de fase exige que os átomos troquem de lugar na rede cristalina, a velocidade da transformação é governada pela **difusão**.`,
        },
        {
          type: "intuition",
          title: "Por que o carbono corre e o níquel engatinha?",
          text: r`Existem dois jeitos de um átomo andar num cristal. Na **difusão substitucional**, átomos grandes (como Ni no Cu) só se movem quando surge uma **lacuna** ao lado — o que exige bastante energia e é lento. Já na **difusão intersticial**, átomos pequenos (como C ou N no Fe) saltam direto pelos espaços vazios entre os átomos da rede — sendo ordens de grandeza mais rápida. Contornos de grão e superfícies também servem como "atalhos" de difusão rápida.`,
        },
        {
          type: "formula",
          title: "Primeira Lei de Fick e dependência de Arrhenius",
          text: r`$$J=-D\frac{dC}{dx},\qquad D=D_0\exp\left(-\frac{Q_d}{RT}\right)$$ onde $J$ é o fluxo de massa ($\text{kg}/(\text{m}^2\cdot\text{s})$), $\frac{dC}{dx}$ é o gradiente de concentração (o sinal negativo indica fluxo do mais concentrado para o menos concentrado), $D$ é o coeficiente de difusão ($\text{m}^2/\text{s}$), $Q_d$ é a energia de ativação ($\text{J/mol}$), $R=8{,}314\ \text{J}/(\text{mol}\cdot\text{K})$ e $T$ é a **temperatura absoluta em Kelvin**.`,
        },
        {
          type: "formula",
          title: "Segunda Lei de Fick — Sólido semi-infinito (cementação)",
          text: r`$$\frac{C_x-C_0}{C_s-C_0}=1-\mathrm{erf}\left(\frac{x}{2\sqrt{Dt}}\right)$$ Aqui $C_s$ é a concentração mantida na superfície, $C_0$ é a inicial da peça e $C_x$ é a atingida à profundidade $x$ após o tempo $t$. **Regra prática:** para uma mesma concentração-alvo $C_x$ (com $C_s$ e $C_0$ fixos), o argumento da função erro é constante, logo: $$\frac{x^2}{Dt}=\text{constante}.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando D por Arrhenius e tempo de cementação",
          open: true,
          statement: r`(a) Para carbono em Fe-$\alpha$, $D_0=2{,}3\times 10^{-5}\ \text{m}^2/\text{s}$ e $Q_d=148\ \text{kJ/mol}$. Calcule $D$ a $500$ °C. (b) Na cementação a $900$ °C, certa concentração de C atinge $0{,}5$ mm em $10$ h. Quanto tempo leva para atingir essa mesma concentração a $1{,}0$ mm, na mesma temperatura?`,
          understand: r`No item (a), o segredo é acertar as unidades antes de jogar na exponencial. No item (b), como $T$ é a mesma, $D$ é constante e podemos usar a proporção $x^2/t = \text{constante}$ sem precisar calcular $D$ nem $\mathrm{erf}$.`,
          steps: [
            r`**Converta as unidades no item (a):** $T = 500 + 273 = 773\text{ K}$ e $Q_d = 148\,000\ \text{J/mol}$ (pois $R=8{,}314\ \text{J}/(\text{mol}\cdot\text{K})$).`,
            r`**Calcule o expoente de Arrhenius:** $$\frac{Q_d}{RT} = \frac{148\,000}{8{,}314 \cdot 773} \approx 23{,}03 \implies D = 2{,}3\times 10^{-5}\cdot e^{-23{,}03} \approx 2{,}3\times 10^{-15}\ \text{m}^2/\text{s}.$$`,
            r`**Use a regra $x^2/t = \text{constante}$ no item (b):** $$\frac{x_1^2}{t_1} = \frac{x_2^2}{t_2} \implies t_2 = t_1\left(\frac{x_2}{x_1}\right)^2 = 10\cdot\left(\frac{1{,}0}{0{,}5}\right)^2 = 10\cdot 4 = 40\text{ h}.$$`,
          ],
          answer: r`(a) $D \approx 2{,}3\times 10^{-15}\ \text{m}^2/\text{s}$; (b) $40\text{ h}$`,
          pitfalls: [
            r`Usar $T=500$ em °C ou $Q_d=148$ em kJ/mol direto na fórmula de Arrhenius — isso erra o expoente por ordens de grandeza!`,
            r`Achar que dobrar a profundidade exige o dobro do tempo ($20$ h). Como a difusão escala com $\sqrt{Dt}$, dobrar $x$ exige **$4\times$ mais tempo**!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Num processo de cementação à temperatura constante, você quer triplicar a profundidade alcançada por uma mesma concentração de carbono ($3x$). O tempo necessário será:`,
          options: [
            {
              label: r`$3$ vezes maior`,
              feedback: r`Cuidado: a profundidade não cresce linearmente com o tempo, e sim com $\sqrt{t}$ (pois $x^2/(Dt)=\text{constante}$).`,
            },
            {
              label: r`$9$ vezes maior`,
              correct: true,
              feedback: r`Perfeito! Como $t \propto x^2$ à temperatura constante, multiplicar $x$ por $3$ exige multiplicar o tempo por $3^2 = 9$.`,
            },
          ],
        },
      ],
    },
    {
      id: "cinetica",
      title: "Nucleação, crescimento e cinética",
      blocks: [
        {
          type: "text",
          text: r`Toda transformação difusional ocorre em duas etapas: primeiro a **nucleação** (formação de embriões estáveis da nova fase, que precisa vencer a barreira energética de criar novas interfaces) e depois o **crescimento** desses núcleos pela chegada de átomos via difusão.`,
        },
        {
          type: "intuition",
          title: "Por que a velocidade máxima fica num 'nariz' intermediário?",
          text: r`Imagine resfriar austenita abaixo de $727$ °C. **Muito perto de $727$ °C**, os átomos se mexem rápido (alta difusão), mas quase não há força motriz termodinâmica para nuclear — então a transformação demora. **Muito abaixo de $727$ °C**, a força motriz é enorme, mas o cristal está "congelado" (difusão baixíssima) — e tudo trava de novo. Entre esses dois extremos, num ponto intermediário chamado **"nariz" do diagrama TTT**, as duas tendências se equilibram e a transformação é a mais rápida possível!`,
        },
        {
          type: "formula",
          title: "Equação de Avrami (cinética isotérmica)",
          text: r`$$y = 1 - \exp(-kt^n)$$ onde $y$ é a fração transformada (de $0$ a $1$), $t$ é o tempo à temperatura constante, e $k$, $n$ são constantes que dependem da temperatura e da geometria de nucleação/crescimento. Para achar $n$ e $k$ a partir de dois pontos experimentais, linearize aplicando $\ln$ duas vezes: $$\ln\bigl[-\ln(1-y)\bigr] = \ln k + n\ln t.$$ A taxa global costuma ser definida como $1/t_{0{,}5}$ (inverso do tempo para $50\%$ de transformação).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Fração transformada e tempo de 50% por Avrami",
          open: true,
          statement: r`Uma transformação segue a equação de Avrami com $k=0{,}01\ \text{s}^{-2}$ e $n=2$. (a) Qual a fração transformada após $t=10$ s? (b) Qual o tempo $t_{0{,}5}$ para atingir $50\%$?`,
          understand: r`No item (a) basta substituir $t=10$ s diretamente na equação. No item (b), fixamos $y=0{,}5$ e isolamos $t$ usando logaritmo natural.`,
          steps: [
            r`**Item (a) — Substituição direta para $t=10$ s:** $$kt^n = 0{,}01 \cdot 10^2 = 0{,}01 \cdot 100 = 1 \implies y = 1 - e^{-1} \approx 1 - 0{,}368 = 0{,}632 \;(63{,}2\%).$$`,
            r`**Item (b) — Isolando $t$ para $y=0{,}5$:** $$0{,}5 = 1 - e^{-kt^n} \implies e^{-kt^n} = 0{,}5 \implies -kt^n = \ln(0{,}5) = -\ln 2 \implies kt^n = \ln 2.$$`,
            r`**Substituindo os valores:** $$0{,}01\,t^2 = 0{,}693 \implies t^2 = 69{,}3 \implies t_{0{,}5} \approx 8{,}33\text{ s}.$$`,
          ],
          answer: r`(a) $\approx 63\%$ em $10$ s; (b) $t_{0{,}5} \approx 8{,}3\text{ s}$`,
          takeaway: r`Para qualquer tempo de meia-vida em Avrami, vale o atalho direto: $kt_{0{,}5}^n = \ln 2$.`,
        },
        {
          type: "checkpoint",
          question: r`Logo abaixo de $727$ °C (por exemplo, a $715$ °C), a transformação da austenita em perlita é muito lenta. Qual é o principal motivo?`,
          options: [
            {
              label: r`A difusão está lenta demais nessa temperatura`,
              feedback: r`Pelo contrário! A $715$ °C a temperatura ainda é bem alta, então a difusão é rápida. O problema ali é a falta de super-resfriamento ($\Delta T$ pequeno).`,
            },
            {
              label: r`A força motriz é pequena, tornando a nucleação lenta`,
              correct: true,
              feedback: r`Exato! Perto da temperatura de equilíbrio, $\Delta T$ é pequeno, a força motriz termodinâmica é baixa e os núcleos demoram muito para se formar.`,
            },
          ],
        },
      ],
    },
    {
      id: "aco",
      title: "Microestruturas do aço",
      blocks: [
        {
          type: "text",
          text: r`Mesmo mantendo exatamente a mesma composição ($0{,}76\%$ C), o aço eutetoide pode gerar microestruturas completamente diferentes conforme o caminho de resfriamento:`,
        },
        {
          type: "list",
          items: [
            r`**Perlita grossa** (transformação logo abaixo de $727$ °C): difusão alta permite formar lamelas espessas de $\alpha$ e $\mathrm{Fe_3C}$. Mais mole e dúctil.`,
            r`**Perlita fina** (transformação perto do nariz, $\sim 540$ °C): difusão menor cria lamelas muito próximas. Mais interfaces barram o movimento das discordâncias $\implies$ bem mais dura e resistente.`,
            r`**Bainita** (entre $\sim 540$ °C e $M_s$): agulhas finíssimas de ferrita com partículas minúsculas de cementita (sem lamelas). Combina alta dureza com excelente tenacidade.`,
            r`**Martensita** (resfriamento rápido abaixo de $M_s$ até $M_f$): transformação **sem difusão** (cisalhamento instantâneo da rede). O carbono fica preso nos interstícios e distorce a rede de CCC para **tetragonal de corpo centrado (TCC)**, travando as discordâncias. Extremamente dura e frágil.`,
            r`**Esferoidita** (manter perlita ou bainita logo abaixo de $727$ °C por muitas horas): a cementita vira glóbulos numa matriz de ferrita. É a microestrutura mais mole e dúctil do aço.`,
          ],
        },
        {
          type: "compare",
          title: "Diagrama TTT vs. Diagrama CCT",
          left: {
            label: "TTT (Isotérmico)",
            tone: "neutral",
            items: [
              r`Vale para resfriamento instantâneo até uma temperatura $T$ fixa, mantida constante.`,
              r`Usado para projetar tratamentos isotérmicos (como **austêmpera**, para obter $100\%$ bainita).`,
            ],
          },
          right: {
            label: "CCT (Resfriamento Contínuo)",
            tone: "good",
            items: [
              r`Mostra o que ocorre ao resfriar continuamente (forno, ar, óleo, água); as curvas ficam deslocadas para tempos maiores e temperaturas menores.`,
              r`Define a **taxa crítica de resfriamento**: a menor velocidade de resfriamento que desvia do nariz e forma $100\%$ martensita.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como ler um caminho no diagrama TTT sem cair em pegadinha",
          steps: [
            r`Comece com $100\%$ de austenita (acima de $727$ °C).`,
            r`Siga o caminho $(t, T)$: cada porção que cruzar início e fim de perlita (ou bainita) se transforma naquela fase — e **não volta a mudar** ao resfriar mais.`,
            r`Se o caminho **não** tocar as curvas de início de perlita/bainita e cair abaixo de $M_s$ até $M_f$, toda a austenita remanescente vira **martensita** instantaneamente.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Prevendo a microestrutura num tratamento em duas etapas",
          open: true,
          statement: r`Um aço eutetoide austenitizado é temperado rapidamente até $250$ °C ($M_s \approx 220$ °C), mantido por $100$ s — tempo que fica **antes** da curva de início da bainita no TTT — e, em seguida, resfriado em água até a temperatura ambiente. Qual é a microestrutura final?`,
          understand: r`Para formar bainita a $250$ °C, a curva no TTT precisa cruzar a linha de início de bainita. Se não cruzar, a austenita continua super-resfriada aguardando o próximo passo.`,
          steps: [
            r`**Passo 1 ($250$ °C por $100$ s):** como $250$ °C está acima de $M_s$ ($220$ °C), ainda não se formou martensita. E como $100$ s está à esquerda da curva de início da bainita, **nada transformou** — continuamos com $100\%$ de austenita.`,
            r`**Passo 2 (têmpera em água até a temperatura ambiente):** ao cair rapidamente abaixo de $M_s$ e $M_f$, toda essa austenita remanescente sofre transformação sem difusão.`,
          ],
          answer: r`$100\%$ Martensita`,
          pitfalls: [
            r`Achar que manter acima de $M_s$ sempre gera bainita: só gera bainita se você esperar cruzar as curvas de início e fim! (Esse resfriamento em dois degraus até logo acima de $M_s$ para igualar a temperatura da peça é a base da **martêmpera**).`,
          ],
        },
        {
          type: "warning",
          text: r`A **martensita não aparece no diagrama de fases Fe-$\mathrm{Fe_3C}$**: ela é uma fase **metaestável**, formada justamente porque o resfriamento rápido impediu a difusão de alcançar o equilíbrio.`,
        },
        {
          type: "checkpoint",
          question: r`Por que a martensita é extremamente dura e frágil em comparação à perlita?`,
          options: [
            {
              label: r`Porque o carbono fica preso na rede, distorcendo-a para TCC e travando as discordâncias`,
              correct: true,
              feedback: r`Exato! Sem tempo para difundir e formar $\mathrm{Fe_3C}$, o carbono supersaturado distorce a rede para TCC e bloqueia quase todos os planos de escorregamento.`,
            },
            {
              label: r`Porque forma lamelas de cementita muito grossas`,
              feedback: r`Lamelas de cementita existem na **perlita**, não na martensita! Na martensita não há difusão nem formação de cementita.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Difusão de C no Fe é intersticial ou substitucional?`, r`Tamanho do átomo.`, [r`O carbono é pequeno e anda pelos interstícios.`], r`Intersticial`),
      ex(r`Qual microestrutura se forma sem difusão?`, r`Cisalhamento da rede.`, [r`A martensita.`], r`Martensita`),
      ex(r`Qual é mais dura: perlita fina ou grossa?`, r`Espaçamento entre lamelas.`, [r`Lamelas mais finas = mais interfaces barrando discordâncias.`], r`Perlita fina`),
      ex(r`O que é o "nariz" do diagrama TTT?`, r`Onde a transformação começa mais cedo.`, [r`A temperatura onde a transformação é mais rápida.`], r`O ponto de transformação mais rápida`),
      ex(r`Fluxo de difusão com $D=10^{-11}$ m²/s e gradiente $-10^{3}$ kg/m⁴.`, r`$J=-D\,dC/dx$.`, [r`$10^{-11}\cdot10^3$.`], r`$10^{-8}$ kg/(m²·s)`),
    ],
    [
      ex(r`$D_0=2{,}3\times10^{-5}$ m²/s e $Q_d=148$ kJ/mol para C no Fe α. $D$ a $500$ °C?`, r`$D=D_0e^{-Q/RT}$ com $T=773$ K.`, [r`$\frac{148\,000}{8{,}314\cdot773}=23{,}03$; $e^{-23{,}03}=1{,}0\times10^{-10}$.`], r`$D\approx2{,}3\times10^{-15}$ m²/s`),
      ex(r`Avrami com $k=0{,}01$ e $n=2$ ($t$ em s). Fração após $10$ s?`, r`$1-e^{-kt^n}$.`, [r`$kt^2=1$; $1-e^{-1}$.`], r`$\approx63\%$`),
      ex(r`Mesmo caso: tempo para $50\%$?`, r`$kt^n=\ln2$.`, [r`$t^2=69{,}3$.`], r`$t\approx8{,}3$ s`),
      ex(r`Para obter martensita num aço eutetoide, o que é preciso?`, r`Diagrama CCT.`, [r`Resfriar mais rápido que a taxa crítica, sem cruzar o nariz, até abaixo de $M_f$.`], r`Resfriar acima da taxa crítica até abaixo de $M_f$`),
      ex(r`Por que a martensita é tão dura?`, r`O que acontece com o carbono?`, [r`O carbono fica preso na rede, que distorce para TCC; quase nenhum sistema de escorregamento funciona.`], r`Carbono supersaturado distorce a rede e trava as discordâncias`),
    ],
    [
      ex(r`Cementação: a $900$ °C, uma concentração é atingida a $0{,}5$ mm em $10$ h. Quanto tempo para $1{,}0$ mm na mesma temperatura?`, r`$x^2/t$ constante.`, [r`$t=10\cdot\left(\frac{1}{0{,}5}\right)^2$.`], r`$40$ h`),
      ex(r`$D$ vale $10^{-14}$ a $600$ °C e $10^{-12}$ m²/s a $800$ °C. Energia de ativação?`, r`$\ln\frac{D_2}{D_1}=\frac QR\left(\frac1{T_1}-\frac1{T_2}\right)$.`, [r`$\ln100=4{,}605$; $\frac1{873}-\frac1{1073}=2{,}135\times10^{-4}$.`, r`$Q=\frac{4{,}605\cdot8{,}314}{2{,}135\times10^{-4}}$.`], r`$Q\approx179$ kJ/mol`),
      ex(r`Aço eutetoide resfriado rápido até $350$ °C e mantido até transformar. Microestrutura?`, r`Abaixo do nariz e acima de $M_s$.`, [r`Região da bainita.`], r`Bainita`),
      ex(r`Aço eutetoide temperado até $250$ °C ($M_s\approx220$ °C), mantido $100$ s (fora da curva de início), depois temperado em água. Resultado?`, r`$100$ s a $250$ °C não inicia bainita.`, [r`Continua austenita; na têmpera final vira martensita.`], r`Martensita`),
      ex(r`Concentração superficial $1{,}2\%$ C, inicial $0{,}2\%$, quer-se $0{,}7\%$ a $x$. Quanto vale $\frac{x}{2\sqrt{Dt}}$? ($\mathrm{erf}(0{,}48)=0{,}50$)`, r`$\frac{0{,}7-0{,}2}{1{,}2-0{,}2}=1-\mathrm{erf}(z)$.`, [r`$0{,}5=1-\mathrm{erf}(z)$; $\mathrm{erf}(z)=0{,}5$.`], r`$z\approx0{,}48$`),
    ],
    [
      ex(r`Com $z=0{,}48$ e $D=1{,}6\times10^{-11}$ m²/s, que tempo para $x=1$ mm?`, r`$\frac{x}{2\sqrt{Dt}}=0{,}48$.`, [r`$\sqrt{Dt}=\frac{10^{-3}}{0{,}96}=1{,}042\times10^{-3}$.`, r`$t=\frac{1{,}085\times10^{-6}}{1{,}6\times10^{-11}}$.`], r`$t\approx6{,}8\times10^4$ s ($\approx19$ h)`),
      ex(r`Por que a velocidade de transformação da austenita passa por um máximo com a temperatura?`, r`Duas tendências opostas.`, [r`Mais perto de $727$ °C: pouca força motriz, nucleação lenta.`, r`Muito abaixo: força motriz alta, mas difusão lenta.`, r`O produto das duas tem um máximo no nariz.`], r`Força motriz cresce e difusão cai ao baixar a temperatura`),
      ex(r`Adicionar Cr, Mo e Ni a um aço desloca as curvas TTT para a direita. Que consequência prática?`, r`Taxa crítica.`, [r`A transformação demora mais: a taxa crítica para martensita cai.`, r`Peças grossas temperam até o núcleo e pode-se usar óleo em vez de água.`], r`Maior temperabilidade: martensita com resfriamento mais lento`),
      ex(r`Avrami: $30\%$ transformado em $20$ s e $80\%$ em $60$ s. Ache $n$.`, r`$\ln[-\ln(1-y)]=\ln k+n\ln t$.`, [r`$\ln(-\ln0{,}7)=\ln0{,}3567=-1{,}031$; $\ln(-\ln0{,}2)=\ln1{,}609=0{,}476$.`, r`$n=\frac{0{,}476+1{,}031}{\ln60-\ln20}=\frac{1{,}507}{1{,}099}$.`], r`$n\approx1{,}37$`),
      ex(r`Um aço eutetoide deve ficar com dureza intermediária e boa tenacidade, sem revenido. Que tratamento isotérmico usar?`, r`Bainita.`, [r`Austenitizar, resfriar rápido até $\sim$300 a 400 °C e manter até completar a transformação.`], r`Austêmpera: transformar isotermicamente em bainita`),
    ],
  ],
  moreTopics: [],
};

export const tratamentoTermico: Lesson = {
  slug: "tratamento-termico",
  title: "Tratamento Térmico",
  summary:
    "Recozimento, normalização, têmpera e revenido, temperabilidade e ensaio Jominy, tratamentos superficiais e endurecimento por precipitação.",
  goals: [
    "Escolher o tratamento térmico pelo objetivo",
    "Explicar a têmpera e o revenido",
    "Interpretar temperabilidade e o ensaio Jominy",
    "Descrever cementação, nitretação e endurecimento por precipitação",
  ],
  sections: [
    {
      id: "recozimentos",
      title: "Recozimentos e normalização",
      blocks: [
        {
          type: "text",
          text: r`É possível pegar duas peças com exatamente a mesma composição química — por exemplo, um aço $1045$ — e deixar uma macia para usinar e a outra dura o bastante para suportar impacto e desgaste. Quem faz essa mágica é o **tratamento térmico**: ciclos controlados de aquecimento e resfriamento que escolhem qual microestrutura vai nascer.`,
        },
        {
          type: "list",
          items: [
            r`**Recozimento pleno:** austenitizar ($\sim 50$ °C acima de $A_3$) e resfriar bem devagar **dentro do forno**. Forma perlita grossa, deixando o aço mole, dúctil, usinável e livre de tensões.`,
            r`**Normalização:** austenitizar e resfriar **ao ar parado**. O resfriamento mais rápido que o do forno gera **perlita mais fina** e **refina os grãos** grosseiros vindos de forjamento ou laminação, aumentando resistência e tenacidade.`,
            r`**Esferoidização:** manter logo abaixo de $A_1$ ($\sim 700$ °C) por muitas horas até a cementita virar glóbulos (**esferoidita**). É a condição **mais mole possível**, essencial para conformar e usinar aços de alto carbono.`,
            r`**Alívio de tensões:** aquecer a temperaturas moderadas (abaixo de $A_1$, sem mudar de fase) para relaxar tensões residuais de soldagem, usinagem ou trabalho a frio.`,
          ],
        },
        {
          type: "compare",
          title: "Recozimento pleno vs. Normalização",
          left: {
            label: "Recozimento pleno (forno)",
            tone: "neutral",
            items: [
              r`Resfriamento muito lento dentro do próprio forno.`,
              r`Gera **perlita grossa**: máxima maciez e ductilidade para usinagem ou conformação.`,
            ],
          },
          right: {
            label: "Normalização (ao ar)",
            tone: "good",
            items: [
              r`Resfriamento moderado ao ar livre (mais rápido e barato que ocupar o forno).`,
              r`Gera **perlita fina e grãos uniformes/refinados**: ótima preparação pós-forjamento.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Um aço de alto carbono ($1{,}0\%$ C) está duro demais para ser usinado com facilidade. Qual tratamento entrega a condição mais mole e usinável?`,
          options: [
            {
              label: r`Normalização ao ar`,
              feedback: r`A normalização gera perlita fina — em um aço de $1{,}0\%$ C, isso ainda fica relativamente duro e resistente.`,
            },
            {
              label: r`Esferoidização`,
              correct: true,
              feedback: r`Correto! Ao transformar a cementita em glóbulos dispersos na ferrita (esferoidita), a resistência ao corte cai ao mínimo e a usinabilidade melhora muito.`,
            },
          ],
        },
      ],
    },
    {
      id: "tempera",
      title: "Têmpera e revenido",
      blocks: [
        {
          type: "text",
          text: r`**Têmpera** significa austenitizar o aço e resfriar rápido (água, óleo ou polímero) para evitar o nariz do CCT e formar **martensita**. Como o papel dos átomos de carbono é travar a rede TCC, lembre desta regra de ouro: **a dureza máxima da martensita depende praticamente só do teor de carbono**, e não dos elementos de liga.`,
        },
        {
          type: "intuition",
          title: "Por que quase nunca usamos a peça 'só temperada'?",
          text: r`A martensita bruta de têmpera é dura como vidro — e tão frágil quanto ele! Se você bater uma ferramenta só temperada, ela lasca ou parte ao meio. Por isso fazemos logo em seguida o **revenido**: aquecemos a peça entre $250$ e $650$ °C (sempre abaixo de $A_1$). Isso dá um empurrãozinho térmico para parte do carbono sair da rede TCC e formar carbetos finíssimos (**martensita revenida**). O aço perde um pouco de dureza, mas ganha **muita tenacidade**. Quanto maior a temperatura ou o tempo de revenido, mais mole e tenaz ele fica.`,
        },
        {
          type: "warning",
          text: r`Têmpera em água de peças grossas ou com cantos vivos pode trincar: a casca esfria e vira martensita (que tem volume maior e **expande**) antes do núcleo, gerando tensões brutais. A solução é a **martêmpera** (resfriar até logo acima de $M_s$, esperar a peça toda igualar a temperatura e só então resfriar para transformar tudo junto). Evite também revenir entre $260$ e $320$ °C em aços suscetíveis à **fragilidade da martensita revenida**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Sequência de tratamento para uma mola de aço 0,6% C",
          open: true,
          statement: r`Uma mola de aço $0{,}6\%$ C precisa suportar altas cargas sem deformar permanentemente e resistir a choques sem trincar. Monte a sequência correta de tratamentos térmicos.`,
          understand: r`Um aço com $0{,}6\%$ C tempera muito bem. Para uma mola, não queremos maciez de recozimento nem fragilidade extrema de martensita bruta — queremos martensita revenida a temperatura média.`,
          steps: [
            r`**1. Austenitização:** aquecer até $\sim 830$ °C (acima de $A_3$) para obter $100\%$ de austenita homogênea.`,
            r`**2. Têmpera em óleo:** resfriar rápido o bastante para obter martensita, usando óleo em vez de água para reduzir o risco de trincas e empenamento.`,
            r`**3. Revenido a temperatura média ($\sim 400$ a $450$ °C):** alivia tensões, foge da faixa de fragilização ($\sim 260$–$320$ °C) e garante alto limite elástico com boa tenacidade a choques.`,
          ],
          answer: r`Austenitizar ($\sim 830$ °C) $\to$ temperar em óleo $\to$ revenir a temperatura média ($\sim 400$–$450$ °C)`,
          takeaway: r`Têmpera dá dureza; revenido devolve tenacidade. A temperatura do revenido é o "botão de ajuste" entre os dois.`,
        },
        {
          type: "checkpoint",
          question: r`Dois aços são temperados até $100\%$ martensita e depois revenidos por $1$ hora: a amostra A a $300$ °C e a amostra B a $600$ °C. Como fica a amostra B em relação à A?`,
          options: [
            {
              label: r`Mais dura e mais frágil`,
              feedback: r`Ao contrário: temperaturas mais altas de revenido deixam mais carbono escapar da rede TCC e engrossam os carbetos, reduzindo a dureza.`,
            },
            {
              label: r`Menos dura e mais tenaz`,
              correct: true,
              feedback: r`Exato! A $600$ °C o revenido avança bem mais, reduzindo a dureza mas aumentando fortemente a tenacidade.`,
            },
          ],
        },
      ],
    },
    {
      id: "temperabilidade",
      title: "Temperabilidade",
      blocks: [
        {
          type: "text",
          text: r`Não confunda dureza com **temperabilidade**! **Temperabilidade** é a capacidade de um aço formar martensita **em profundidade** (até o núcleo de uma peça grossa). Se você temperar um eixo de $100$ mm de aço carbono comum em água, a superfície vira martensita, mas o núcleo esfria devagar e vira perlita mole.`,
        },
        {
          type: "intuition",
          title: "Como funciona o ensaio Jominy",
          text: r`No **ensaio Jominy**, uma barra cilíndrica padronizada é austenitizada e recebe um jato de água **apenas numa das pontas**. Isso cria todas as taxas de resfriamento possíveis ao longo da barra: altíssima na ponta molhada, cada vez menor rumo à outra extremidade. Medindo a dureza ao longo do comprimento, vemos a temperabilidade: **quanto mais devagar a curva de dureza cai, maior é a temperabilidade**.`,
        },
        {
          type: "compare",
          title: "Dureza máxima vs. Temperabilidade",
          left: {
            label: "Dureza máxima da martensita",
            tone: "neutral",
            items: [
              r`Mede o quão dura a superfície $100\%$ martensítica consegue ficar.`,
              r`Controlada pelo **teor de carbono** (mais C = maior dureza).`,
            ],
          },
          right: {
            label: "Temperabilidade (profundidade)",
            tone: "good",
            items: [
              r`Mede até que profundidade a martensita se forma antes de virar perlita.`,
              r`Controlada pelos **elementos de liga** (Cr, Mo, Ni, Mn), que deslocam o TTT/CCT para a direita.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Elementos de liga (Cr, Mo, Ni, Mn):** atrasam a difusão e a formação de perlita, aumentando muito a temperabilidade (permitem usar óleo em vez de água e temperar peças grossas até o núcleo).`,
            r`**Grão austenítico maior:** reduz os contornos de grão onde a perlita nucleia — aumenta a temperabilidade, mas piora a tenacidade.`,
            r`**Meio de têmpera:** não muda a temperabilidade intrínseca do aço, mas muda a velocidade real de extração de calor (água agitada $>$ água $>$ óleo $>$ ar).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Comparamos as curvas Jominy de dois aços com $0{,}4\%$ C: um aço carbono comum (SAE 1040) e um aço ligado ao Cr-Mo (SAE 4140). Qual curva cai mais devagar ao se afastar da ponta temperada?`,
          options: [
            {
              label: r`A do SAE 1040, pois tem menos liga atrapalhando`,
              feedback: r`Sem elementos de liga, o 1040 forma perlita muito rápido assim que a taxa de resfriamento cai um pouco — sua dureza despenca logo nos primeiros milímetros.`,
            },
            {
              label: r`A do SAE 4140, pois Cr e Mo aumentam a temperabilidade`,
              correct: true,
              feedback: r`Perfeito! Cr e Mo deslocam as curvas TTT/CCT para a direita, permitindo formar martensita mesmo a distâncias maiores da ponta temperada.`,
            },
          ],
        },
      ],
    },
    {
      id: "superficie",
      title: "Tratamentos superficiais e precipitação",
      blocks: [
        {
          type: "text",
          text: r`Em engrenagens e eixos, muitas vezes queremos dois opostos na mesma peça: uma **casca duríssima** contra desgaste e um **núcleo tenaz** que absorva impactos sem quebrar. É para isso que servem os tratamentos superficiais:`,
        },
        {
          type: "list",
          items: [
            r`**Cementação:** aquecer um aço de baixo carbono ($\sim 0{,}2\%$ C) a $\sim 900$ °C em atmosfera rica em C para enriquecer só a superfície ($\sim 0{,}8$–$1{,}0\%$ C), e depois temperar e revenir. Gera casca martensítica dura e núcleo tenaz.`,
            r`**Nitretação:** difundir nitrogênio a apenas $\sim 500$ °C, formando nitretos duríssimos. Como não austenitiza nem exige têmpera, gera **mínima distorção dimensional**.`,
            r`**Têmpera superficial (indução ou chama):** em aços de médio carbono ($\sim 0{,}4$–$0{,}5\%$ C), aquece-se rapidamente apenas a camada externa acima de $A_3$ e tempera-se logo em seguida.`,
          ],
        },
        {
          type: "text",
          text: r`E nas ligas não ferrosas (como alumínio 2024, 6061 e 7075), que não têm martensita como o aço? Aí entra o **endurecimento por precipitação** (ou envelhecimento), que bloqueia discordâncias criando uma nuvem de precipitados nanométricos dentro dos grãos:`,
        },
        {
          type: "recipe",
          title: "As 3 etapas do endurecimento por precipitação",
          steps: [
            r`**Solubilização:** aquecer até a região de uma única fase ($\alpha$) para dissolver todo o soluto na matriz.`,
            r`**Têmpera:** resfriar rápido até a temperatura ambiente; os átomos ficam presos numa **solução sólida supersaturada** (ainda relativamente mole).`,
            r`**Envelhecimento (natural ou artificial):** deixar à temperatura ambiente (envelhecimento natural, como no Al 2024) ou aquecer moderadamente (artificial) para formar precipitados finos e coerentes que travam as discordâncias.`,
          ],
        },
        {
          type: "warning",
          text: r`Cuidado com o **superenvelhecimento**: se você aquecer tempo demais ou quente demais (como acontece perto de uma solda num Al 6061), os precipitados crescem e ficam distantes uns dos outros. As discordâncias passam entre eles facilmente e a resistência despenca!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Escolhendo entre cementação e nitretação",
          open: true,
          statement: r`Uma engrenagem já usinada nas tolerâncias finais precisa de altíssima dureza superficial sem empenar. É melhor usar cementação ou nitretação?`,
          understand: r`Ambas endurecem apenas a superfície, mas envolvem temperaturas e transformações de fase muito diferentes.`,
          steps: [
            r`**Analise a cementação:** ocorre a $\sim 900$ °C e exige têmpera para formar martensita — a expansão da martensita e o choque térmico provocam distorções, exigindo retífica posterior.`,
            r`**Analise a nitretação:** ocorre a $\sim 500$ °C (abaixo de $A_1$) e não precisa de têmpera; a dureza vem direto dos nitretos formados na casca, preservando as dimensões finais.`,
          ],
          answer: r`Nitretação (baixa temperatura e sem têmpera, quase sem distorção)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual tratamento deixa o aço mais mole e usinável?`, r`Glóbulos de cementita.`, [r`Esferoidização.`], r`Esferoidização`),
      ex(r`Qual a diferença entre recozimento pleno e normalização?`, r`Velocidade de resfriamento.`, [r`Recozimento: no forno (lento). Normalização: ao ar (mais rápido), perlita mais fina.`], r`O resfriamento: forno no recozimento, ar na normalização`),
      ex(r`Para que serve o revenido?`, r`Martensita é frágil.`, [r`Ganha tenacidade e alivia tensões, perdendo um pouco de dureza.`], r`Dar tenacidade à martensita`),
      ex(r`O que mede o ensaio Jominy?`, r`Dureza ao longo da barra.`, [r`A temperabilidade do aço.`], r`Temperabilidade`),
      ex(r`De que depende a dureza máxima da martensita?`, r`Elemento intersticial.`, [r`Do teor de carbono.`], r`Do teor de carbono`),
    ],
    [
      ex(r`Uma engrenagem precisa de superfície dura e núcleo tenaz. Que tratamento?`, r`Endurecimento superficial.`, [r`Cementação seguida de têmpera e revenido (ou nitretação).`], r`Cementação (ou nitretação)`),
      ex(r`Qual meio de têmpera resfria mais rápido: água ou óleo?`, r`Capacidade de extrair calor.`, [r`A água.`], r`Água`),
      ex(r`Por que adicionar Cr e Mo ao aço de uma peça grossa?`, r`Temperabilidade.`, [r`Atrasam a formação de perlita e permitem martensita até o núcleo.`], r`Para aumentar a temperabilidade`),
      ex(r`Quais as três etapas do endurecimento por precipitação?`, r`Solubilizar, temperar...`, [r`Solubilização, têmpera e envelhecimento.`], r`Solubilização, têmpera e envelhecimento`),
      ex(r`Um aço revenido a $600$ °C fica mais ou menos duro que um revenido a $300$ °C?`, r`Mais carbono sai da martensita.`, [r`Temperatura maior: mais revenido.`], r`Menos duro (e mais tenaz)`),
    ],
    [
      ex(r`O que é superenvelhecimento e por que reduz a resistência?`, r`Tamanho dos precipitados.`, [r`Os precipitados crescem e ficam distantes; as discordâncias passam entre eles com facilidade.`], r`Precipitados grossos e espaçados bloqueiam menos as discordâncias`),
      ex(r`Por que peças com cantos vivos trincam na têmpera em água?`, r`Expansão da martensita e gradientes.`, [r`A superfície e os cantos resfriam e transformam primeiro, com expansão; o núcleo transforma depois e tensiona a casca.`], r`Tensões por transformação desigual entre superfície e núcleo`),
      ex(r`Por que a nitretação causa menos distorção que a cementação?`, r`Temperatura e têmpera.`, [r`É feita a $\sim$500 °C, sem austenitizar e sem têmpera.`], r`Temperatura baixa e nenhuma têmpera`),
      ex(r`Dois aços com $0{,}4\%$ C: um comum (1040) e outro com Cr-Mo (4140). Comparando curvas Jominy, qual cai mais devagar?`, r`Elementos de liga.`, [r`O 4140 tem maior temperabilidade.`], r`O 4140`),
      ex(r`Por que se faz normalização antes da usinagem em peças forjadas?`, r`Grãos grosseiros do forjamento.`, [r`Refina e uniformiza os grãos, aliviando a estrutura irregular do forjamento.`], r`Para refinar e uniformizar a microestrutura`),
    ],
    [
      ex(r`Uma mola de aço $0{,}6\%$ C deve ser dura e resistir a choques. Escreva a sequência de tratamentos.`, r`Têmpera e revenido.`, [r`Austenitizar ($\sim$830 °C), temperar em óleo (martensita), revenir a $\sim$400 a 450 °C.`], r`Austenitizar, temperar em óleo e revenir a temperatura média`),
      ex(r`Uma liga de Al é solubilizada, temperada e deixada em temperatura ambiente. Ela endurece com o tempo?`, r`Envelhecimento natural.`, [r`Sim: ligas como 2024 envelhecem naturalmente em dias.`], r`Sim, por envelhecimento natural`),
      ex(r`Por que o revenido entre $260$ e $320$ °C é evitado em alguns aços?`, r`Fragilização.`, [r`Faixa de fragilidade da martensita revenida: a tenacidade cai em vez de subir.`], r`Fragilização da martensita revenida nessa faixa`),
      ex(r`Uma barra de $100$ mm de aço carbono comum é temperada em água. A dureza será uniforme?`, r`Temperabilidade baixa.`, [r`O núcleo resfria devagar e forma perlita ou bainita; só a casca vira martensita.`], r`Não: casca martensítica e núcleo mais mole`),
      ex(r`Explique por que a martêmpera reduz trincas.`, r`Igualar a temperatura antes de $M_s$.`, [r`Resfria-se até logo acima de $M_s$ e espera-se a peça toda igualar a temperatura.`, r`Depois, a martensita se forma quase ao mesmo tempo em toda a peça.`], r`A martensita se forma de modo uniforme, sem gradiente térmico grande`),
    ],
  ],
  moreTopics: [],
};

export const ligasMetalicas: Lesson = {
  slug: "ligas-metalicas",
  title: "Ligas Metálicas",
  summary:
    "Aços carbono e ligados, classificação SAE/AISI, aços inoxidáveis e ferramenta, ferros fundidos e ligas não ferrosas.",
  goals: [
    "Ler a designação SAE/AISI dos aços",
    "Associar aços e ferros fundidos às suas aplicações",
    "Explicar por que o inox não enferruja",
    "Conhecer as principais ligas de alumínio, cobre, titânio e níquel",
  ],
  sections: [
    {
      id: "acos",
      title: "Aços",
      blocks: [
        {
          type: "text",
          text: r`Com os diagramas, a cinética e os tratamentos térmicos na mão, fica fácil entender por que existem tantos metais diferentes no catálogo de engenharia. Cada família de ligas equilibra **resistência, tenacidade, peso, resistência à corrosão e custo**. Começamos pelos aços, separados primeiro pelo teor de carbono:`,
        },
        {
          type: "list",
          items: [
            r`**Baixo carbono** (até $\sim 0{,}25\%$ C): moles, dúcteis, fáceis de soldar e estampar, mas não endurecem muito por têmpera (pouco C para formar martensita dura). Usos: chapas, perfis e estruturas (ex.: SAE 1010, 1020).`,
            r`**Médio carbono** ($0{,}25\%$ a $0{,}60\%$ C): respondem muito bem a têmpera e revenido, especialmente quando ligados com Cr, Mo e Ni. Usos: eixos, engrenagens, virabrequins e trilhos (ex.: 1045, 4140, 4340).`,
            r`**Alto carbono** ($0{,}60\%$ a $1{,}4\%$ C): muito duros e resistentes ao desgaste após têmpera e revenido, porém menos dúcteis. Usos: molas, cabos, facas e ferramentas.`,
            r`**ARBL (alta resistência e baixa liga):** aços de baixo carbono com pequenas adições de Nb, V ou Ti que refinam o grão — ficam bem mais resistentes sem perder a soldabilidade.`,
          ],
        },
        {
          type: "formula",
          title: "Decodificando a designação SAE/AISI (4 dígitos)",
          text: r`$$\underbrace{\text{XX}}_{\text{Família / liga}}\;\underbrace{\text{YY}}_{\text{Carbono em } 0{,}01\%}$$ **10xx** = aço carbono comum; **41xx** = Cr-Mo; **43xx** = Ni-Cr-Mo. Exemplos: **1045** é aço carbono comum com $0{,}45\%$ C; **4340** é aço ao Ni-Cr-Mo com $0{,}40\%$ C.`,
        },
        {
          type: "intuition",
          title: "Por que o aço inoxidável não enferruja?",
          text: r`O segredo não é um revestimento pintado por fora, e sim adicionar **pelo menos $\sim 11\%$ de cromo (Cr)** dissolvido no aço. O cromo reage instantaneamente com o oxigênio do ar e cria uma película invisível, fina e aderente de óxido de cromo (**passivação**). Se você riscar a peça, o Cr exposto reage com o ar e refaz a película na hora!`,
        },
        {
          type: "list",
          items: [
            r`**Inox ferríticos e martensíticos:** são magnéticos (CCC / TCC). Os **martensíticos** (ex.: 420) podem ser temperados para ficar muito duros e afiados (cutelaria e bisturis).`,
            r`**Inox austeníticos (ex.: 304, com $18\%$ Cr e $8\%$ Ni):** o níquel estabiliza a austenita (CFC) mesmo à temperatura ambiente. Por isso são muito dúcteis, resistentes à corrosão e **não magnéticos**.`,
            r`**Aços ferramenta e rápidos (HSS):** alto carbono com W, Mo, V e Cr, formando carbetos duríssimos que mantêm o corte mesmo em alta temperatura.`,
          ],
        },
        {
          type: "warning",
          text: r`**Sensitização perto de soldas:** quando um inox comum é aquecido entre $\sim 500$ e $800$ °C (na zona afetada pela solda), o cromo se junta ao carbono e precipita carbetos de cromo nos contornos de grão. A vizinhança dos contornos cai abaixo de $11\%$ Cr e enferruja! Solução: usar inox de ultrabaixo carbono (**304L**) ou estabilizado com **Ti ou Nb** (que prendem o carbono antes do Cr).`,
        },
        {
          type: "checkpoint",
          question: r`Por que um ímã não gruda no aço inoxidável 304 (de pias e panelas), embora ele seja feito principalmente de ferro?`,
          options: [
            {
              label: r`Porque o cromo anula o magnetismo de qualquer liga de ferro`,
              feedback: r`Não exatamente: os aços inoxidáveis **ferríticos** e **martensíticos** também têm muito cromo e são fortemente magnéticos!`,
            },
            {
              label: r`Porque o níquel estabiliza a estrutura austenítica (CFC), que não é ferromagnética`,
              correct: true,
              feedback: r`Correto! Os $8\%$ de níquel mantêm o 304 na estrutura CFC (austenita) à temperatura ambiente, e a austenita não é ferromagnética.`,
            },
          ],
        },
      ],
    },
    {
      id: "fundidos",
      title: "Ferros fundidos",
      blocks: [
        {
          type: "text",
          text: r`Acima de $2{,}14\%$ C (normalmente entre $2{,}5\%$ e $4{,}5\%$ C), saímos dos aços e entramos nos **ferros fundidos**. Eles são os reis das peças moldadas complexas porque, perto do eutético ($4{,}3\%$ C), fundem a cerca de $1150$ °C (bem abaixo dos $\sim 1500$ °C do aço) e escoam muito bem no molde. Com ajuda de silício e resfriamento lento, o carbono costuma aparecer como **grafita** — e a **forma** dessa grafita define tudo:`,
        },
        {
          type: "list",
          items: [
            r`**Cinzento:** grafita em **veios (flocos)** pontiagudos. Em tração, os veios abrem como microtrincas (frágil!); já em compressão eles fecham e absorvem energia, garantindo ótimo **amortecimento de vibrações** e excelente usinabilidade. Usos: blocos de motor e bases de máquinas.`,
            r`**Nodular (dúctil):** pequenas adições de **Mg ou Ce** transformam os veios em **nódulos esféricos**. Sem pontas agudas concentrando tensão, o material fica bem mais dúctil e resistente. Usos: virabrequins e tubos.`,
            r`**Branco:** o carbono fica preso como **cementita ($\mathrm{Fe_3C}$)**. Extremamente duro, frágil e resistente à abrasão; também serve de matéria-prima para o maleável.`,
            r`**Maleável:** ferro fundido branco submetido a recozimento prolongado até a cementita se transformar em grafita em **rosetas**, ganhando ductilidade.`,
          ],
        },
        {
          type: "compare",
          title: "Ferro fundido cinzento vs. nodular",
          left: {
            label: "Cinzento (grafita em veios)",
            tone: "neutral",
            items: [
              r`Pontas dos veios concentram tensão $\implies$ frágil em tração, ótimo em compressão.`,
              r`Imbatível para amortecer vibrações e fácil de usinar.`,
            ],
          },
          right: {
            label: "Nodular (grafita em esferas via Mg/Ce)",
            tone: "good",
            items: [
              r`Esferas evitam concentração de tensão $\implies$ boa ductilidade e resistência em tração.`,
              r`Substitui aços em peças fundidas solicitadas, como virabrequins.`,
            ],
          },
        },
      ],
    },
    {
      id: "nao-ferrosas",
      title: "Ligas não ferrosas",
      blocks: [
        {
          type: "text",
          text: r`Quando reduzir massa, resistir à corrosão, conduzir eletricidade ou operar acima de $1000$ °C importa mais que o preço baixo do aço, entramos nas **ligas não ferrosas**. Para comparar materiais de densidades muito diferentes ($\rho$) em projetos leves, usamos propriedades **específicas**: a resistência específica ($\sigma_e/\rho$) e a rigidez específica ($E/\rho$).`,
        },
        {
          type: "list",
          items: [
            r`**Alumínio ($2{,}7\ \text{g/cm}^3$):** leve, resistente à corrosão e ótimo condutor. Séries principais: **1xxx** (puro), **2xxx** (Cu, aeronáutica como 2024), **5xxx** (Mg, naval), **6xxx** (Mg-Si, perfis estruturais como 6061/6063) e **7xxx** (Zn, a mais resistente, como 7075). As séries **2xxx, 6xxx e 7xxx** endurecem por precipitação.`,
            r`**Cobre:** excelente condutor elétrico e térmico; forma **latão** (Cu-Zn) e **bronze** (Cu-Sn). A liga **Cu-Be** chega a $1400$ MPa por precipitação.`,
            r`**Titânio ($4{,}5\ \text{g/cm}^3$):** altíssima razão resistência/peso, biocompatível e muito resistente à corrosão, porém caro. Ex.: **Ti-6Al-4V** em aeronaves e implantes.`,
            r`**Superligas de níquel:** mantêm resistência mecânica e resistem à **fluência** acima de $1000$ °C — padrão em palhetas de turbinas a gás.`,
            r`**Magnésio ($1{,}7\ \text{g/cm}^3$):** o metal estrutural mais leve da engenharia.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado — Comparando aço 4340 e alumínio 7075 pelo peso",
          open: true,
          statement: r`Um tirante de tração deve suportar uma carga com o menor peso possível. Compare a **resistência específica** ($\sigma_e/\rho$) do aço 4340 ($\sigma_e=1400$ MPa, $\rho=7{,}85\ \text{g/cm}^3$) e do alumínio 7075 ($\sigma_e=500$ MPa, $\rho=2{,}8\ \text{g/cm}^3$).`,
          understand: r`Para a mesma força de tração, a área necessária cai se $\sigma_e$ for maior, e a massa é proporcional a $\rho\cdot A \propto \rho/\sigma_e$. Logo, vence quem tiver a maior razão $\sigma_e/\rho$.`,
          steps: [
            r`**Resistência específica do aço 4340:** $$\frac{\sigma_e}{\rho} = \frac{1400}{7{,}85} \approx 178{,}3\ \frac{\text{MPa}}{\text{g/cm}^3}.$$`,
            r`**Resistência específica do alumínio 7075:** $$\frac{\sigma_e}{\rho} = \frac{500}{2{,}8} \approx 178{,}6\ \frac{\text{MPa}}{\text{g/cm}^3}.$$`,
          ],
          answer: r`Praticamente empatados ($\approx 178\ \text{MPa}\cdot\text{cm}^3/\text{g}$); a decisão final vai por custo, corrosão, espaço disponível e fabricação`,
          takeaway: r`E atenção a outra pegadinha clássica: na **rigidez específica ($E/\rho$)**, aço ($207/7{,}85 \approx 26{,}4$), alumínio ($69/2{,}7 \approx 25{,}6$) e titânio ($110/4{,}5 \approx 24{,}4$) dão quase o **mesmo** valor ($\approx 25\ \text{GPa}\cdot\text{cm}^3/\text{g}$)!`,
        },
        {
          type: "checkpoint",
          question: r`Qual destas combinações está correta?`,
          options: [
            {
              label: r`Latão é Cu-Sn, bronze é Cu-Zn, e alumínio 5xxx endurece por precipitação`,
              feedback: r`Você trocou os pares de cobre e a série do alumínio: **latão** é Cu-Zn, **bronze** é Cu-Sn, e as séries de alumínio endurecíveis por precipitação são **2xxx, 6xxx e 7xxx** (5xxx é Al-Mg, endurecida por trabalho a frio).`,
            },
            {
              label: r`Latão é Cu-Zn, bronze é Cu-Sn, e alumínio 6xxx endurece por precipitação`,
              correct: true,
              feedback: r`Perfeito! Latão (Cu-Zn), bronze (Cu-Sn) e a série 6xxx (Al-Mg-Si, junto com 2xxx e 7xxx) são tratáveis termicamente por precipitação.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quanto carbono tem o aço SAE 1020?`, r`Dois últimos dígitos.`, [r`$20$ centésimos de %.`], r`$0{,}20\%$ C`),
      ex(r`Qual elemento torna o aço inoxidável?`, r`Película passiva.`, [r`O cromo, com pelo menos $\sim11\%$.`], r`Cromo`),
      ex(r`Qual ferro fundido amortece melhor vibrações?`, r`Veios de grafita.`, [r`O cinzento.`], r`Ferro fundido cinzento`),
      ex(r`Latão é cobre com quê?`, r`Cu-Zn ou Cu-Sn?`, [r`Latão: Cu-Zn; bronze: Cu-Sn.`], r`Zinco`),
      ex(r`Qual metal estrutural é o mais leve?`, r`$1{,}7$ g/cm³.`, [r`O magnésio.`], r`Magnésio`),
    ],
    [
      ex(r`O que significa SAE 4140?`, r`41 = família.`, [r`Aço Cr-Mo com $0{,}40\%$ C.`], r`Aço ao Cr-Mo com $0{,}40\%$ C`),
      ex(r`Por que o inox 304 não é atraído por ímã?`, r`Estrutura cristalina.`, [r`O níquel estabiliza a austenita (CFC) à temperatura ambiente, que não é ferromagnética.`], r`É austenítico (CFC), não ferromagnético`),
      ex(r`Qual série de alumínio é usada em perfis de janela?`, r`Mg-Si.`, [r`6xxx (ex.: 6063).`], r`Série 6xxx`),
      ex(r`O que transforma o ferro fundido cinzento em nodular?`, r`Forma da grafita.`, [r`Adição de Mg ou Ce, que deixa a grafita em nódulos.`], r`Adição de magnésio (ou cério)`),
      ex(r`Para palhetas de turbina a $1000$ °C, que classe de liga?`, r`Fluência.`, [r`Superligas de níquel.`], r`Superligas de níquel`),
    ],
    [
      ex(r`Titânio ($\sigma_e=900$ MPa, $4{,}5$ g/cm³) contra aço ($\sigma_e=900$ MPa, $7{,}8$ g/cm³). Quanto mais leve fica uma barra de titânio com a mesma resistência à tração?`, r`Mesma área; massa proporcional à densidade.`, [r`$\frac{4{,}5}{7{,}8}=0{,}577$.`], r`$\approx42\%$ mais leve`),
      ex(r`Por que o aço 1010 não endurece muito na têmpera?`, r`Pouco carbono.`, [r`Martensita com pouco C tem dureza baixa, e a temperabilidade é mínima.`], r`Tem pouco carbono`),
      ex(r`Por que o inox perde a resistência à corrosão perto de soldas ("sensitização")?`, r`Carbetos de cromo.`, [r`Entre $\sim$500 e 800 °C, o Cr forma carbetos nos contornos de grão, deixando a região vizinha com menos de $11\%$ Cr.`], r`Precipitação de carbetos de cromo empobrece os contornos em cromo`),
      ex(r`Como se evita a sensitização?`, r`Menos carbono ou estabilizadores.`, [r`Usar inox de baixo carbono (304L) ou com Ti/Nb, que prendem o carbono.`], r`Inox de baixo carbono (L) ou estabilizado com Ti ou Nb`),
      ex(r`Por que ferro fundido cinzento é ruim em tração mas bom em compressão?`, r`Veios de grafita.`, [r`Os veios agem como trincas que abrem em tração; em compressão, fecham.`], r`Os veios de grafita concentram tensão em tração`),
    ],
    [
      ex(r`Escolha um material para um bisturi: duro, afiado e que não enferruje.`, r`Inox endurecível.`, [r`Inox martensítico (ex.: 420), temperável e resistente à corrosão.`], r`Aço inoxidável martensítico`),
      ex(r`Para uma panela que vai à máquina de lavar e ao fogão: inox 304 ou aço 1020 galvanizado? Por quê?`, r`Contato com alimento e calor.`, [r`O zinco do galvanizado não é adequado em contato com alimentos ácidos e se degrada em alta temperatura.`, r`O 304 é inerte e estável.`], r`Inox 304`),
      ex(r`Uma peça de Al 6061 foi soldada e perdeu resistência perto da solda. Por quê?`, r`Precipitados e calor.`, [r`O calor da solda solubiliza ou engrossa os precipitados (superenvelhecimento) na zona afetada.`], r`A zona afetada perdeu o endurecimento por precipitação`),
      ex(r`Compare a rigidez específica ($E/\rho$) de aço ($207$ GPa, $7{,}85$), alumínio ($69$, $2{,}7$) e titânio ($110$, $4{,}5$).`, r`Divida.`, [r`Aço $26{,}4$; Al $25{,}6$; Ti $24{,}4$ (GPa por g/cm³).`], r`Quase iguais ($\approx25$): ligas leves não ganham em rigidez específica`),
      ex(r`Um virabrequim de alto desempenho: ferro fundido nodular ou aço forjado 4340? Argumente.`, r`Fadiga e tenacidade.`, [r`O nodular é barato e bom para motores comuns.`, r`O 4340 temperado e revenido tem maior resistência à fadiga e tenacidade, essencial em alto desempenho.`], r`Aço 4340 forjado, temperado e revenido`),
    ],
  ],
  moreTopics: [],
};
