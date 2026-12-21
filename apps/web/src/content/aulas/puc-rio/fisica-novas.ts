import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de Física escritas para a PUC-Rio: o bloco de Estática da Física B
 * (FIS1026) e Átomo de Hidrogênio da Física 4 (FIS1061). Use g = 10 m/s².
 */

export const introducaoAoEquilibrioEstatico: Lesson = {
  slug: "introducao-ao-equilibrio-estatico",
  title: "Introdução ao Equilíbrio Estático",
  summary:
    "As duas condições de equilíbrio (força resultante e torque resultante nulos), centro de gravidade e alavancas.",
  goals: [
    "aplicar as duas condições de equilíbrio",
    "escolher o ponto que simplifica a soma dos torques",
    "achar o centro de gravidade de sistemas simples",
  ],
  sections: [
    {
      id: "ideia-estatica",
      title: "Por que a Estática importa?",
      blocks: [
        {
          type: "text",
          text: r`Até aqui na Física, quase sempre tratamos objetos como pontos sem tamanho que aceleram sob forças. Mas pontes, prédios, escadas e guindastes têm dimensões reais — e para ficarem parados em segurança, **não podem nem escorregar nem tombar**.`,
        },
        {
          type: "intuition",
          title: "Dois jeitos de um corpo sair do lugar",
          text: r`Uma força tentando arrastar o corpo em linha reta provoca **translação**; já uma força aplicada fora do centro de apoio tenta girar o corpo, provocando **rotação**. Para garantir o equilíbrio estático de verdade, precisamos travar esses dois movimentos ao mesmo tempo.`,
        },
      ],
    },
    {
      id: "condicoes",
      title: "As duas condições",
      blocks: [
        {
          type: "formula",
          title: "Equilíbrio de um corpo rígido",
          text: r`$$\sum \vec{F} = \vec{0} \qquad \text{e} \qquad \sum \tau = 0$$ A primeira condição ($\sum F_x = 0$ e $\sum F_y = 0$ no plano) impede o corpo de transladar; a segunda impede o corpo de girar.`,
        },
        {
          type: "formula",
          title: "Torque (ou momento) de uma força",
          text: r`$$\tau = \pm\, F\, d_{\perp} = \pm\, F\, r \sen\theta$$ onde $F$ é o módulo da força, $r$ é a distância do ponto de referência (**polo**) até o ponto de aplicação, $\theta$ é o ângulo entre $\vec{r}$ e $\vec{F}$, e $d_{\perp} = r\sen\theta$ é o **braço da alavanca** — a distância perpendicular do polo até a linha de ação da força. Adotamos um sinal (por exemplo, $+$ para giro anti-horário e $-$ para horário) e mantemos o mesmo padrão na equação inteira.`,
        },
        {
          type: "intuition",
          title: "Pense numa porta",
          text: r`Empurrar uma porta perto das dobradiças ($d_{\perp}$ pequeno) exige muita força; empurrar na maçaneta ($d_{\perp}$ grande) abre fácil; e empurrar *apontando* para as dobradiças ($d_{\perp} = 0$) não faz a porta girar nada.`,
        },
        {
          type: "text",
          text: r`Aqui vai o grande atalho da Estática: se $\sum \vec{F} = \vec{0}$, a soma dos torques dá o **mesmo resultado** em relação a qualquer polo que você escolher. Então escolha o polo exatamente onde atuam as forças que você **não** conhece — o braço delas vira zero e essas incógnitas somem da equação.`,
        },
        {
          type: "recipe",
          title: "Roteiro para resolver problemas de equilíbrio",
          steps: [
            r`Desenhe o diagrama de corpo livre com todas as forças externas (peso no centro de gravidade, normais dos apoios, trações e atritos).`,
            r`Escolha eixos $x$ e $y$ convenientes e escreva $\sum F_x = 0$ e $\sum F_y = 0$.`,
            r`Escolha o **polo** sobre o ponto onde atua a incógnita mais inconveniente (normalmente um apoio ou dobradiça) e monte $\sum \tau = 0$.`,
            r`Resolva primeiro a equação do torque para descobrir uma força e depois volte às somas de forças para achar as demais.`,
          ],
        },
        {
          type: "compare",
          title: "Como escolher o polo do torque",
          left: {
            label: "Estratégia esperta",
            tone: "good",
            items: [
              r`Colocar o polo no apoio ou na dobradiça onde há forças desconhecidas.`,
              r`Usar a distância perpendicular $d_{\perp}$ até a linha da força.`,
              r`Definir explicitamente qual sentido de giro é $+$ e qual é $-$.`,
            ],
          },
          right: {
            label: "Erros clássicos",
            tone: "bad",
            items: [
              r`Achar que o polo precisa ser sempre o centro da barra.`,
              r`Multiplicar $F$ pela distância até o centro quando a força está inclinada (esquecendo o $\sen\theta$).`,
              r`Esquecer de incluir o peso próprio da barra quando ela não tem massa desprezível.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Tábua apoiada nas duas pontas",
          open: true,
          statement: r`Uma tábua uniforme de $4\ \text{m}$ e $200\ \text{N}$ está apoiada horizontalmente nas duas pontas. Uma pessoa de $400\ \text{N}$ fica em pé a $1\ \text{m}$ da ponta esquerda. Ache as forças normais $N_E$ e $N_D$ dos apoios.`,
          understand: r`Se começarmos somando forças verticais, ficamos com $N_E + N_D = 600$ (duas incógnitas). Tirando o torque em relação à ponta esquerda, o braço de $N_E$ zera e encontramos $N_D$ diretamente.`,
          steps: [
            r`**Mapeie as forças e posições:** para cima atuam $N_E$ (em $x = 0$) e $N_D$ (em $x = 4\ \text{m}$). Para baixo atuam o peso da tábua $P_t = 200\ \text{N}$ no ponto médio ($x = 2\ \text{m}$) e o peso da pessoa $P_p = 400\ \text{N}$ (em $x = 1\ \text{m}$).`,
            r`**Calcule os torques em relação à ponta esquerda ($x = 0$):** $N_E$ tem braço $0$. Os dois pesos puxam para baixo tentando girar no sentido horário ($-$), enquanto $N_D$ empurra para cima tentando girar no sentido anti-horário ($+$): $$N_D \cdot 4 - 200 \cdot 2 - 400 \cdot 1 = 0 \implies 4 N_D = 400 + 400 = 800 \implies N_D = 200\ \text{N}.$$`,
            r`**Use $\sum F_y = 0$ para achar $N_E$:** $$N_E + N_D = 200 + 400 = 600\ \text{N} \implies N_E = 600 - 200 = 400\ \text{N}.$$`,
          ],
          answer: r`$400\ \text{N}$ na esquerda e $200\ \text{N}$ na direita`,
          pitfalls: [
            r`Esquecer de colocar o peso da tábua uniforme no meio ($x = 2\ \text{m}$) ou esquecer de multiplicá-lo pelo braço.`,
          ],
          takeaway: r`Como a pessoa está mais perto do apoio esquerdo, faz sentido físico que o apoio esquerdo sustente a maior parte da carga ($400\ \text{N}$ contra $200\ \text{N}$).`,
        },
        {
          type: "checkpoint",
          question: r`No exemplo da tábua acima, se você escolhesse o **meio da tábua** ($x = 2\ \text{m}$) como polo em vez da ponta esquerda, o valor de $N_D$ seria diferente?`,
          options: [
            {
              label: r`Sim, porque os braços das forças mudam`,
              feedback: r`Os braços individuais mudam, mas como $\sum \vec{F} = \vec{0}$, todos os termos da equação mudam juntos e a solução continua sendo $N_D = 200\ \text{N}$ — só dá mais trabalho algébrico porque $N_E$ não some.`,
            },
            {
              label: r`Não, a resposta física é a mesma; a ponta esquerda é só um atalho`,
              correct: true,
              feedback: r`Exato! Quando $\sum \vec{F} = \vec{0}$, o torque resultante vale zero em qualquer polo. Escolher o polo sobre $N_E$ apenas elimina uma incógnita logo na primeira linha.`,
            },
          ],
        },
      ],
    },
    {
      id: "centro",
      title: "Centro de gravidade",
      blocks: [
        {
          type: "text",
          text: r`Em um objeto real, a gravidade puxa cada pedacinho de massa para baixo. Felizmente, para fins de equilíbrio, todo esse conjunto de pesos se comporta como **uma única força peso total** aplicada em um ponto específico: o **centro de gravidade** (CG).`,
        },
        {
          type: "formula",
          title: "Onde o peso age",
          text: r`$$x_{\text{cg}} = \frac{\sum m_i x_i}{\sum m_i} \qquad \text{e} \qquad y_{\text{cg}} = \frac{\sum m_i y_i}{\sum m_i}$$ onde $m_i$ é a massa da parte $i$ e $(x_i, y_i)$ é a sua posição. Para objetos homogêneos e simétricos (como uma barra uniforme), o centro de gravidade fica exatamente no meio geométrico.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Centro de gravidade de duas massas",
          open: true,
          statement: r`Uma barra de massa desprezível com $4\ \text{m}$ de comprimento tem uma massa de $2\ \text{kg}$ em $x = 0$ e outra de $6\ \text{kg}$ em $x = 4\ \text{m}$. Onde fica o centro de gravidade do conjunto?`,
          understand: r`A fórmula do centro de gravidade é uma média ponderada pelas massas: o lado mais pesado puxa o CG para mais perto dele.`,
          steps: [
            r`**Liste os pares $(m_i, x_i)$:** $m_1 = 2\ \text{kg}$ em $x_1 = 0$, e $m_2 = 6\ \text{kg}$ em $x_2 = 4\ \text{m}$.`,
            r`**Calcule a média ponderada:** $$x_{\text{cg}} = \frac{2\cdot 0 + 6\cdot 4}{2 + 6} = \frac{24}{8} = 3\ \text{m}.$$`,
          ],
          answer: r`$x_{\text{cg}} = 3\ \text{m}$`,
          takeaway: r`Como $6\ \text{kg}$ é o triplo de $2\ \text{kg}$, o centro de gravidade fica $3$ vezes mais próximo da massa maior ($1\ \text{m}$ dela contra $3\ \text{m}$ da menor).`,
        },
        {
          type: "warning",
          text: r`Um corpo apoiado sobre uma superfície só fica em pé se a linha vertical que passa pelo centro de gravidade cair **dentro da base** de apoio. Se essa vertical sair da base, a força normal (que só atua dentro da base) não consegue compensar o torque do peso, e o corpo tomba.`,
        },
        {
          type: "checkpoint",
          question: r`Um bloco retangular alto está sobre uma rampa que vai sendo inclinada aos poucos (sem escorregar). No instante em que ele começa a tombar, qual força gera o torque que o derruba em relação à quina mais baixa da base?`,
          options: [
            {
              label: r`A força normal da rampa`,
              feedback: r`Na iminência do tombamento, o apoio inteiro se concentra na quina mais baixa, então a normal passa pelo próprio polo e tem braço zero.`,
            },
            {
              label: r`O peso aplicado no centro de gravidade`,
              correct: true,
              feedback: r`Isso mesmo! Assim que a vertical do CG ultrapassa a quina inferior, o peso passa a produzir um torque no sentido do tombamento.`,
            },
            {
              label: r`O atrito estático`,
              feedback: r`O atrito age ao longo da superfície da base, passando pela quina inferior, logo seu braço em relação à quina também é nulo.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Numa gangorra, uma criança de $30$ kg senta a $2$ m do apoio. A que distância deve sentar outra de $40$ kg para equilibrar?`,
        hint: r`Torques iguais.`,
        steps: [r`$30\cdot2=40\,d$.`],
        answer: r`$1{,}5$ m`,
      },
      {
        statement: r`Qual o torque de uma força de $10$ N aplicada perpendicularmente a $0{,}5$ m do eixo?`,
        hint: r`$\tau=Fd$.`,
        steps: [r`$10\cdot0{,}5$.`],
        answer: r`$5$ N·m`,
      },
      {
        statement: r`Massas de $2$ kg em $x=0$ e $6$ kg em $x=4$ m. Onde fica o centro de gravidade?`,
        hint: r`Média ponderada.`,
        steps: [r`$\frac{0+24}8$.`],
        answer: r`$x=3$ m`,
      },
    ],
    [
      {
        statement: r`Com uma alavanca, uma força de $50$ N a $2$ m do apoio levanta uma carga a $0{,}5$ m do outro lado. Qual a carga máxima?`,
        hint: r`$F_1d_1=F_2d_2$.`,
        steps: [r`$\frac{50\cdot2}{0{,}5}$.`],
        answer: r`$200$ N`,
      },
      {
        statement: r`Uma barra uniforme de $2$ m e $40$ N está apoiada num ponto a $0{,}6$ m da ponta esquerda. Que peso, pendurado nessa ponta, a equilibra?`,
        hint: r`O peso da barra age no meio, a $0{,}4$ m do apoio.`,
        steps: [r`$P\cdot0{,}6=40\cdot0{,}4$.`],
        answer: r`$\approx26{,}7$ N`,
      },
      {
        statement: r`Por que, na soma dos torques, é esperto escolher o ponto onde atua uma força desconhecida?`,
        hint: r`Qual o braço dessa força em relação a esse ponto?`,
        steps: [r`O braço é zero, então o torque dela é zero e ela some da equação.`],
        answer: r`A incógnita sai da equação`,
      },
    ],
    [
      {
        statement: r`Uma escada de $5$ m e $200$ N está apoiada numa parede **lisa**, com o pé a $3$ m da parede. Ache a força da parede e o atrito mínimo no chão.`,
        hint: r`O topo fica a $4$ m de altura. Torques em relação ao pé.`,
        steps: [
          r`$N_p\cdot4=200\cdot1{,}5$: $N_p=75$ N.`,
          r`Atrito $=75$ N e normal do chão $=200$ N: $\mu_{min}=\frac{75}{200}$.`,
        ],
        answer: r`$75$ N; $\mu\ge0{,}375$`,
      },
      {
        statement: r`Uma caixa de $1$ m de largura e $2$ m de altura, peso $P$, é empurrada horizontalmente no topo. Com que força ela começa a tombar (sem escorregar)?`,
        hint: r`Torques em relação à quina da frente.`,
        steps: [r`$F\cdot2=P\cdot0{,}5$.`],
        answer: r`$F=\dfrac P4$`,
      },
      {
        statement: r`Dois carregam uma tábua uniforme de $3$ m e $300$ N: um na ponta, outro a $0{,}5$ m da outra ponta. Quanto cada um sustenta?`,
        hint: r`O segundo está em $x=2{,}5$ m; o peso age em $x=1{,}5$ m.`,
        steps: [r`Torques na ponta: $F_B\cdot2{,}5=300\cdot1{,}5$, $F_B=180$ N; $F_A=120$ N.`],
        answer: r`$120$ N e $180$ N`,
      },
    ],
    [
      {
        statement: r`Na escada do exercício anterior ($5$ m, $200$ N, pé a $3$ m da parede lisa), uma pessoa de $600$ N sobe até $3$ m ao longo da escada. Ache o atrito necessário no chão.`,
        hint: r`A pessoa fica a $3\cdot\frac35=1{,}8$ m do pé da escada, na horizontal.`,
        steps: [
          r`Torques no pé: $N_p\cdot4=200\cdot1{,}5+600\cdot1{,}8=1380$, $N_p=345$ N.`,
          r`Atrito $=345$ N e normal $=800$ N: $\mu\ge0{,}43$.`,
        ],
        answer: r`$345$ N ($\mu\ge0{,}43$)`,
      },
      {
        statement: r`Um bloco de base $b$ e altura $h$ está num plano inclinado com atrito suficiente para não escorregar. A partir de que ângulo ele tomba?`,
        hint: r`A vertical do centro de gravidade sai da base.`,
        steps: [r`Tomba quando $\tg\theta>\dfrac bh$.`],
        answer: r`$\tg\theta>\dfrac bh$`,
      },
      {
        statement: r`Mostre que, se $\sum\vec F=\vec0$, o torque resultante é o mesmo em relação a qualquer ponto.`,
        hint: r`Troque o ponto $O$ por $O'$, com $\vec r_i'=\vec r_i-\vec a$.`,
        steps: [r`$\sum(\vec r_i-\vec a)\times\vec F_i=\sum\vec r_i\times\vec F_i-\vec a\times\sum\vec F_i=\sum\vec r_i\times\vec F_i$.`],
        answer: r`O termo extra é $\vec a\times\sum\vec F=\vec0$`,
      },
    ],
  ],
  moreTopics: ["Estática", "Torque", "Equilíbrio"],
};

export const equilibrioEmCordasEBarras: Lesson = {
  slug: "equilibrio-estatico-em-cordas-e-barras",
  title: "Equilíbrio Estático em Cordas e Barras",
  summary:
    "Trações em cordas inclinadas, barras presas por cabos e dobradiças, e as forças de reação.",
  goals: [
    "achar trações em cordas que sustentam pesos",
    "resolver barras presas por cabo e dobradiça",
    "achar a força numa dobradiça",
  ],
  sections: [
    {
      id: "visao-geral",
      title: "Cordas vs. barras: qual ferramenta usar?",
      blocks: [
        {
          type: "text",
          text: r`As duas condições de equilíbrio ($\sum\vec{F}=\vec{0}$ e $\sum\tau=0$) aparecem na maioria das provas em dois cenários clássicos: **nós sustentados por cordas** e **barras rígidas presas por cabo e dobradiça**. Saber reconhecer qual condição resolve cada um economiza metade do tempo de conta.`,
        },
        {
          type: "compare",
          title: "Nó com cordas vs. Barra com dobradiça",
          left: {
            label: "Nó com cordas",
            tone: "neutral",
            items: [
              r`Todas as forças se cruzam em um único ponto (o nó).`,
              r`Não há braços diferentes para calcular torque.`,
              r`Basta decompor as trações e resolver $\sum F_x = 0$ e $\sum F_y = 0$.`,
            ],
          },
          right: {
            label: "Barra com cabo e dobradiça",
            tone: "neutral",
            items: [
              r`As forças agem em pontos distintos ao longo da barra.`,
              r`A dobradiça tem duas incógnitas ($H$ e $V$), então começamos por $\sum \tau = 0$ na dobradiça.`,
              r`Com a tração do cabo encontrada, voltamos a $\sum F_x = 0$ e $\sum F_y = 0$.`,
            ],
          },
        },
      ],
    },
    {
      id: "cordas",
      title: "Cordas",
      blocks: [
        {
          type: "text",
          text: r`Uma corda ideal (de massa desprezível e que não estica) só sabe **puxar**, sempre ao longo da sua própria direção. Quando várias cordas se juntam em um nó que sustenta uma carga, o equilíbrio pede que os puxões laterais se anulem e que as componentes para cima segurem o peso.`,
        },
        {
          type: "intuition",
          title: "Cada corda inclinada faz dois papéis",
          text: r`Se uma corda faz ângulo $\theta$ com a horizontal, sua tração $T$ se divide em $T\cos\theta$ (puxando para o lado) e $T\sen\theta$ (puxando para cima). Na horizontal, uma corda só compensa a outra; na vertical, todas juntas precisam vencer o peso.`,
        },
        {
          type: "recipe",
          title: "Como resolver sistemas de cordas",
          steps: [
            r`Isole o **nó** onde as cordas se encontram e desenhe todas as trações saindo dele.`,
            r`Decomponha cada tração em $x$ e $y$ (verifique com atenção se o ângulo dado é com a horizontal ou com a vertical).`,
            r`Monte $\sum F_x = 0$ para expressar uma tração em função da outra.`,
            r`Substitua essa relação em $\sum F_y = 0$ para encontrar os valores numéricos.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Peso suspenso por duas cordas inclinadas",
          open: true,
          statement: r`Um peso de $100\ \text{N}$ pende de um nó sustentado por duas cordas: a corda $1$ faz $30^\circ$ com a horizontal (à esquerda) e a corda $2$ faz $60^\circ$ com a horizontal (à direita). Ache as trações $T_1$ e $T_2$.`,
          understand: r`Temos duas incógnitas ($T_1$ e $T_2$) e duas equações ($\sum F_x = 0$ e $\sum F_y = 0$). A equação horizontal relaciona $T_2$ com $T_1$, e a vertical fecha o sistema igualando ao peso de $100\ \text{N}$.`,
          steps: [
            r`**Equilibre a horizontal ($\sum F_x = 0$):** a componente para a direita iguala a componente para a esquerda: $$T_2\cos 60^\circ = T_1\cos 30^\circ \implies T_2 \cdot \frac{1}{2} = T_1 \cdot \frac{\sqrt{3}}{2} \implies T_2 = \sqrt{3}\,T_1.$$`,
            r`**Equilibre a vertical ($\sum F_y = 0$):** as duas componentes para cima sustentam os $100\ \text{N}$: $$T_1\sen 30^\circ + T_2\sen 60^\circ = 100.$$`,
            r`**Substitua $T_2 = \sqrt{3}\,T_1$ na equação vertical:** $$T_1\cdot\frac{1}{2} + (\sqrt{3}\,T_1)\cdot\frac{\sqrt{3}}{2} = 100 \implies \frac{T_1}{2} + \frac{3T_1}{2} = 100 \implies 2T_1 = 100 \implies T_1 = 50\ \text{N}.$$`,
            r`**Calcule $T_2$:** $$T_2 = 50\sqrt{3} \approx 86{,}6\ \text{N}.$$`,
          ],
          answer: r`$T_1 = 50\ \text{N}$ e $T_2 \approx 86{,}6\ \text{N}$`,
          pitfalls: [
            r`Trocar seno e cosseno quando o enunciado dá o ângulo com a **vertical** em vez da horizontal.`,
          ],
          takeaway: r`A corda mais em pé ($60^\circ$) assume a maior parte do peso ($75\ \text{N}$ na vertical) e fica sob maior tração.`,
        },
        {
          type: "warning",
          text: r`Corda quase horizontal exige tração enorme! Como a componente vertical é $T\sen\theta$ e $\sen\theta$ é muito pequeno para ângulos rasos, você precisa de uma tração gigante só para segurar um peso modesto — é por isso que um varal esticado demais arrebenta fácil.`,
        },
        {
          type: "checkpoint",
          question: r`Um peso de $40\ \text{N}$ pende do meio de duas cordas simétricas. Em qual caso a tração em cada corda é **maior**?`,
          options: [
            {
              label: r`Com cada corda a $75^\circ$ da horizontal (quase vertical)`,
              feedback: r`Quando $\theta$ é grande, $\sen\theta$ fica perto de $1$, então quase toda a tração ajuda a sustentar o peso e $T$ é pequena.`,
            },
            {
              label: r`Com cada corda a $10^\circ$ da horizontal (quase reta)`,
              correct: true,
              feedback: r`Correto! Como $2T\sen\theta = 40\ \text{N}$, quanto menor o ângulo $\theta$ com a horizontal, menor $\sen\theta$ e muito maior precisa ser a tração $T$.`,
            },
          ],
        },
      ],
    },
    {
      id: "barras",
      title: "Barras com cabo e dobradiça",
      blocks: [
        {
          type: "text",
          text: r`Uma **dobradiça** (ou pino) pode fazer força em qualquer direção do plano: dependendo das cargas e do cabo, ela pode empurrar a barra para fora, puxar para dentro, sustentar para cima ou até segurar para baixo. Por isso, representamos a reação da dobradiça por duas componentes desconhecidas: $H$ (horizontal) e $V$ (vertical).`,
        },
        {
          type: "intuition",
          title: "Por que tirar o torque na dobradiça?",
          text: r`Se você tentar começar somando forças, vai esbarrar em três incógnitas de uma vez ($T$, $H$ e $V$). Mas se colocar o polo bem na dobradiça, $H$ e $V$ têm braço zero e somem da equação — deixando só a tração $T$ do cabo para resolver direto.`,
        },
        {
          type: "formula",
          title: "Força resultante na dobradiça",
          text: r`$$H = \sum F_{\text{ext},x} \qquad V = \sum F_{\text{ext},y} \qquad F_{\text{dob}} = \sqrt{H^2 + V^2}$$ Depois de achar $T$ pelo torque, usamos $\sum F_x = 0$ para descobrir $H$ e $\sum F_y = 0$ para descobrir $V$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Barra horizontal com cabo e carga na ponta",
          open: true,
          statement: r`Uma barra uniforme horizontal de $2\ \text{m}$ e $100\ \text{N}$ está presa à parede por uma dobradiça na ponta esquerda. Um cabo vai da ponta direita até a parede, fazendo $30^\circ$ com a barra. Na ponta direita pende uma carga de $200\ \text{N}$. Ache a tração $T$ e as componentes da força na dobradiça.`,
          understand: r`Colocamos o polo na dobradiça para eliminar $H$ e $V$ e achar $T$. Depois aplicamos o equilíbrio horizontal e vertical para encontrar $H$ e $V$.`,
          steps: [
            r`**Identifique as forças na barra:** na dobradiça ($x=0$) agem $H$ e $V$; no meio ($x=1\ \text{m}$) age o peso da barra ($100\ \text{N}$ para baixo); na ponta ($x=2\ \text{m}$) agem a carga ($200\ \text{N}$ para baixo) e a tração $T$ do cabo a $30^\circ$ para cima e para a esquerda.`,
            r`**Calcule os torques em relação à dobradiça ($\sum \tau = 0$):** $H$ e $V$ têm braço zero. Do cabo $T$, a componente $T\cos 30^\circ$ aponta ao longo da barra e passa pela dobradiça (braço zero); apenas a componente perpendicular $T\sen 30^\circ$ gera torque anti-horário ($+$) no braço $2\ \text{m}$: $$(T\sen 30^\circ)\cdot 2 - 100\cdot 1 - 200\cdot 2 = 0.$$ Como $\sen 30^\circ = \frac{1}{2}$, temos $T\cdot 1 = 100 + 400 \implies T = 500\ \text{N}$.`,
            r`**Equilibre a horizontal ($\sum F_x = 0$):** o cabo puxa para a esquerda com $T\cos 30^\circ$, então a dobradiça empurra a barra para a direita com $$H = T\cos 30^\circ = 500 \cdot \frac{\sqrt{3}}{2} \approx 433\ \text{N}.$$`,
            r`**Equilibre a vertical ($\sum F_y = 0$):** para cima agem $V$ e $T\sen 30^\circ$; para baixo agem os pesos ($100 + 200 = 300\ \text{N}$): $$V + 500\sen 30^\circ = 300 \implies V + 250 = 300 \implies V = 50\ \text{N}\ \text{(para cima)}.$$`,
          ],
          answer: r`$T = 500\ \text{N}$; dobradiça: $433\ \text{N}$ horizontal e $50\ \text{N}$ vertical`,
          pitfalls: [
            r`Achar que a força total na dobradiça aponta na mesma direção da barra ou que vale apenas $V$.`,
            r`Esquecer que $T\cos 30^\circ$ não faz torque na dobradiça, mas precisa ser equilibrado por $H$ na soma de forças horizontais.`,
          ],
          takeaway: r`A componente perpendicular do cabo ($T\sen\theta$) sustenta o giro; a componente paralela ($T\cos\theta$) comprime a barra contra a dobradiça.`,
        },
        {
          type: "checkpoint",
          question: r`No exemplo da barra acima, por que a componente horizontal $T\cos 30^\circ$ do cabo não aparece na equação de torques em relação à dobradiça?`,
          options: [
            {
              label: r`Porque $\cos 30^\circ$ é igual a zero`,
              feedback: r`$\cos 30^\circ = \frac{\sqrt{3}}{2} \ne 0$: a componente existe e vale $433\ \text{N}$, tanto que entra no cálculo de $H$.`,
            },
            {
              label: r`Porque a linha de ação dela passa direto pela dobradiça (braço nulo)`,
              correct: true,
              feedback: r`Exato! Como a barra é horizontal e $T\cos 30^\circ$ é paralela à barra, sua linha passa pelo pino da dobradiça, dando $d_{\perp} = 0$.`,
            },
            {
              label: r`Porque a dobradiça só faz força vertical`,
              feedback: r`A dobradiça faz força horizontal $H = 433\ \text{N}$ justamente para equilibrar $T\cos 30^\circ$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Um peso de $100$ N pende de duas cordas simétricas, cada uma a $45^\circ$ da vertical. Qual a tração?`,
        hint: r`$2T\cos45^\circ=100$.`,
        steps: [r`$T=\frac{100}{\sqrt2}$.`],
        answer: r`$\approx70{,}7$ N`,
      },
      {
        statement: r`E se cada corda fizer $60^\circ$ com a vertical?`,
        hint: r`$2T\cos60^\circ=100$.`,
        steps: [r`$2T\cdot\frac12=100$.`],
        answer: r`$100$ N`,
      },
      {
        statement: r`Uma corda vertical sustenta um peso de $50$ N parado. Qual a tração?`,
        hint: r`Só duas forças.`,
        steps: [r`$T=P$.`],
        answer: r`$50$ N`,
      },
    ],
    [
      {
        statement: r`Um varal sustenta uma roupa de $2$ N no meio; cada lado desce $5^\circ$ abaixo da horizontal. Qual a tração?`,
        hint: r`$2T\sen5^\circ=2$.`,
        steps: [r`$T=\frac1{\sen5^\circ}$.`],
        answer: r`$\approx11{,}5$ N, quase seis vezes o peso`,
      },
      {
        statement: r`No exemplo da barra com cabo ($T=500$ N, $H=433$ N, $V=50$ N), qual o módulo da força na dobradiça?`,
        hint: r`$\sqrt{H^2+V^2}$.`,
        steps: [r`$\sqrt{433^2+50^2}$.`],
        answer: r`$\approx436$ N`,
      },
      {
        statement: r`Um peso de $60$ N pende de uma corda horizontal e de outra que faz $45^\circ$ com o teto. Ache as trações.`,
        hint: r`A inclinada segura todo o peso na vertical.`,
        steps: [r`$T_2\sen45^\circ=60$: $T_2\approx84{,}9$ N; $T_1=T_2\cos45^\circ=60$ N.`],
        answer: r`$60$ N (horizontal) e $\approx84{,}9$ N (inclinada)`,
      },
    ],
    [
      {
        statement: r`Uma placa de $50$ N pende da ponta de uma barra horizontal sem peso, de $1$ m, presa por dobradiça. Um cabo vai da ponta até a parede a $0{,}75$ m acima da dobradiça. Ache a tração.`,
        hint: r`O cabo mede $1{,}25$ m; $\sen\theta=\frac{0{,}75}{1{,}25}=0{,}6$.`,
        steps: [r`$T\cdot0{,}6\cdot1=50\cdot1$.`],
        answer: r`$\approx83{,}3$ N`,
      },
      {
        statement: r`Num sistema barra–cabo, como a tração depende do ângulo $\theta$ do cabo com a barra?`,
        hint: r`Só $T\sen\theta$ faz torque.`,
        steps: [r`$T=\dfrac{\text{torque das cargas}}{L\sen\theta}$: cai quando $\theta$ cresce, mínima com $\theta=90^\circ$.`],
        answer: r`$T\propto\dfrac1{\sen\theta}$`,
      },
      {
        statement: r`Três cordas se unem num nó: uma vertical segura $100$ N; as outras duas fazem $90^\circ$ entre si e $45^\circ$ com a vertical. Ache as trações delas.`,
        hint: r`Simetria.`,
        steps: [r`$2T\cos45^\circ=100$.`],
        answer: r`$\approx70{,}7$ N cada`,
      },
    ],
    [
      {
        statement: r`Uma barra uniforme de peso $W$ e comprimento $L$ é presa por dobradiça na parede e mantida horizontal por um cabo na ponta, a um ângulo $\theta$ com a barra. Uma carga $P$ pende da ponta. Mostre que $T=\dfrac{W/2+P}{\sen\theta}$.`,
        hint: r`Torques na dobradiça.`,
        steps: [r`$T\sen\theta\cdot L=W\frac L2+PL$.`],
        answer: r`$T=\dfrac{W/2+P}{\sen\theta}$`,
      },
      {
        statement: r`Por que, quando um corpo está em equilíbrio sob só três forças não paralelas, as linhas delas se cruzam num ponto?`,
        hint: r`Tome torques no cruzamento de duas delas.`,
        steps: [r`No ponto onde duas se cruzam, só a terceira faria torque; para dar zero, ela também tem que passar por lá.`],
        answer: r`As três forças são concorrentes`,
      },
      {
        statement: r`Uma corda de massa desprezível com as pontas na mesma altura sustenta um peso no meio. Ela pode ficar perfeitamente reta?`,
        hint: r`$2T\sen\theta=P$ com $\theta\to0$.`,
        steps: [r`$T=\frac P{2\sen\theta}\to\infty$ quando $\theta\to0$.`],
        answer: r`Não: precisaria de tração infinita`,
      },
    ],
  ],
  moreTopics: ["Estática", "Tração", "Equilíbrio"],
};

export const elasticidade: Lesson = {
  slug: "elasticidade",
  title: "Elasticidade",
  summary:
    "Tensão, deformação e os módulos de Young, de cisalhamento e volumétrico: quanto um material estica, torce ou se comprime.",
  goals: [
    "calcular tensão, deformação e alongamento",
    "usar os módulos de elasticidade",
    "relacionar fios e barras com molas",
  ],
  sections: [
    {
      id: "alem-do-rigido",
      title: "Quando os corpos deixam de ser rígidos",
      blocks: [
        {
          type: "text",
          text: r`Nas aulas anteriores tratamos cabos e barras como **corpos rígidos** perfeitos, que nunca esticam nem mudam de forma. Na realidade, toda estrutura se deforma sob carga: cabos de aço alongam milímetros, blocos de borracha entortam de lado e a água do fundo do mar encolhe ligeiramente sob pressão.`,
        },
        {
          type: "intuition",
          title: "Por que usar tensão e deformação em vez de força e milímetros?",
          text: r`Uma força de $500\ \text{N}$ arrebenta um fio fino de costura, mas mal faz cócegas num cabo grosso de guindaste: o que importa é a **força por unidade de área** (tensão $\sigma = F/A$). Da mesma forma, esticar $1\ \text{mm}$ em um fio de $10\ \text{cm}$ é muito mais severo do que esticar $1\ \text{mm}$ em um cabo de $100\ \text{m}$ — por isso medimos o alongamento **relativo** (deformação $\varepsilon = \Delta L/L$).`,
        },
      ],
    },
    {
      id: "young",
      title: "Tração e compressão",
      blocks: [
        {
          type: "formula",
          title: "Tensão, deformação e módulo de Young",
          text: r`$$\sigma = \frac{F}{A} \qquad \varepsilon = \frac{\Delta L}{L} \qquad Y = \frac{\sigma}{\varepsilon} \implies \Delta L = \frac{FL}{AY}$$ onde:
- $\sigma$ é a **tensão normal**, medida em pascal ($\text{Pa} = \text{N/m}^2$);
- $\varepsilon$ é a **deformação** (adimensional, razão entre comprimentos);
- $Y$ é o **módulo de Young** (em $\text{Pa}$), que mede a rigidez intrínseca do material à tração ou compressão (para o aço, $Y \approx 2\cdot 10^{11}\ \text{Pa}$).`,
        },
        {
          type: "text",
          text: r`Dentro do **limite elástico**, o material volta ao tamanho original quando a força é retirada e segue a lei de Hooke. Isolando $F$ na expressão acima, obtemos $F = \left(\dfrac{YA}{L}\right)\Delta L$: isso mostra que qualquer fio ou barra se comporta exatamente como uma mola de constante $k = \dfrac{YA}{L}$ e armazena energia elástica $U = \dfrac{1}{2}F\,\Delta L$.`,
        },
        {
          type: "compare",
          title: "O que faz um cabo esticar mais ou menos?",
          left: {
            label: "Aumenta o alongamento",
            tone: "neutral",
            items: [
              r`Aumentar a força aplicada $F$.`,
              r`Usar um cabo mais comprido $L$ (há mais material para ceder).`,
              r`Escolher um material mais flexível (menor módulo $Y$).`,
            ],
          },
          right: {
            label: "Deixa o cabo mais rígido",
            tone: "good",
            items: [
              r`Aumentar a área da seção $A$ (se dobrar o diâmetro de um fio circular, a área $A=\pi r^2$ quadruplica!).`,
              r`Usar um material com módulo $Y$ maior (como aço no lugar de alumínio ou borracha).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Alongamento e constante elástica de um fio de aço",
          open: true,
          statement: r`Um fio de aço ($Y = 2\cdot 10^{11}\ \text{Pa}$) de comprimento $L = 2\ \text{m}$ e seção transversal $A = 1\ \text{mm}^2$ sustenta um peso de $F = 200\ \text{N}$. Calcule a tensão $\sigma$, o alongamento $\Delta L$ e a constante de mola equivalente $k$.`,
          understand: r`Antes de substituir na fórmula $\Delta L = \frac{FL}{AY}$, precisamos converter todas as medidas para o Sistema Internacional ($\text{m}$, $\text{N}$, $\text{Pa}$).`,
          steps: [
            r`**Converta a área de $\text{mm}^2$ para $\text{m}^2$:** como $1\ \text{mm} = 10^{-3}\ \text{m}$, temos $$A = 1\ \text{mm}^2 = (10^{-3}\ \text{m})^2 = 10^{-6}\ \text{m}^2.$$`,
            r`**Calcule a tensão normal $\sigma = F/A$:** $$\sigma = \frac{200\ \text{N}}{10^{-6}\ \text{m}^2} = 2\cdot 10^8\ \text{Pa}.$$`,
            r`**Calcule o alongamento $\Delta L = \dfrac{FL}{AY}$:** $$\Delta L = \frac{200 \cdot 2}{10^{-6} \cdot 2\cdot 10^{11}} = \frac{400}{2\cdot 10^5} = 2\cdot 10^{-3}\ \text{m} = 2\ \text{mm}.$$`,
            r`**Ache a constante de mola equivalente $k = \dfrac{YA}{L}$:** $$k = \frac{2\cdot 10^{11} \cdot 10^{-6}}{2} = 10^5\ \text{N/m}.$$`,
          ],
          answer: r`$\sigma = 2\cdot 10^8\ \text{Pa}$, $\Delta L = 2\ \text{mm}$ e $k = 10^5\ \text{N/m}$`,
          pitfalls: [
            r`Trocar $1\ \text{mm}^2$ por $10^{-3}\ \text{m}^2$ em vez de $10^{-6}\ \text{m}^2$ — erro clássico que muda o resultado por um fator de mil.`,
          ],
          takeaway: r`Confira sempre pelo senso físico: um fio de aço de $2\ \text{m}$ segurando $20\ \text{kg}$ estica poucos milímetros, nunca metros.`,
        },
        {
          type: "checkpoint",
          question: r`Dois fios do mesmo material e mesmo comprimento têm diâmetros diferentes: o fio B tem o **dobro do diâmetro** do fio A. Sob a mesma força $F$, o alongamento do fio B é:`,
          options: [
            {
              label: r`A metade do alongamento do fio A`,
              feedback: r`Quase! O diâmetro dobrou, mas a área da seção cresce com o quadrado do diâmetro ($A = \pi d^2/4$), ficando $4$ vezes maior.`,
            },
            {
              label: r`Um quarto do alongamento do fio A`,
              correct: true,
              feedback: r`Exato! Como $A \propto d^2$, dobrar o diâmetro multiplica $A$ por $4$. Pela fórmula $\Delta L = \frac{FL}{AY}$, o alongamento cai para $\frac{1}{4}$.`,
            },
            {
              label: r`Igual ao do fio A, pois ambos têm o mesmo módulo $Y$`,
              feedback: r`O módulo $Y$ depende só do material, mas o alongamento também depende da área $A$: fios mais grossos esticam menos.`,
            },
          ],
        },
      ],
    },
    {
      id: "outros",
      title: "Cisalhamento e volume",
      blocks: [
        {
          type: "text",
          text: r`Nem toda deformação acontece esticando uma barra pela ponta. Se você empurrar a face superior de um bloco **de lado** (como ao deslizar a capa de um livro grosso sobre a mesa), ele entorta por **cisalhamento**. Já se um objeto for mergulhado fundo no mar, a água aperta **todas as faces ao mesmo tempo**, comprimindo o seu **volume**.`,
        },
        {
          type: "formula",
          title: "Módulos de cisalhamento ($S$) e volumétrico ($B$)",
          text: r`$$\text{Cisalhamento: }\ \frac{F}{A} = S\,\frac{\Delta x}{h} \qquad\qquad \text{Volumétrico: }\ \Delta p = -B\,\frac{\Delta V}{V}$$
- No **cisalhamento**, a força $F$ é **paralela** à face de área $A$, $h$ é a altura do bloco e $\Delta x$ é o deslocamento lateral do topo em relação à base ($S$ é o módulo de cisalhamento).
- Na **compressão volumétrica**, $\Delta p$ é o aumento de pressão, $V$ é o volume inicial, $\Delta V$ é a variação de volume e $B$ é o módulo volumétrico (água: $B \approx 2{,}2\cdot 10^9\ \text{Pa}$). O sinal negativo indica que quando a pressão sobe ($\Delta p > 0$), o volume **diminui** ($\Delta V < 0$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Deslizamento lateral por cisalhamento",
          open: true,
          statement: r`Um bloco de borracha ($S = 10^6\ \text{Pa}$) tem face superior de área $A = 0{,}01\ \text{m}^2$ e $h = 5\ \text{cm}$ de altura. Uma força horizontal de $F = 100\ \text{N}$ age paralelamente ao topo, enquanto a base fica presa. Quanto o topo desliza ($\Delta x$)?`,
          understand: r`A força é tangente à face, não perpendicular — logo usamos a lei do cisalhamento $\frac{F}{A} = S\frac{\Delta x}{h}$, convertendo $h$ para metros.`,
          steps: [
            r`**Converta a altura para metros:** $h = 5\ \text{cm} = 0{,}05\ \text{m}$.`,
            r`**Calcule a tensão de cisalhamento $F/A$:** $$\frac{F}{A} = \frac{100\ \text{N}}{0{,}01\ \text{m}^2} = 10^4\ \text{Pa}.$$`,
            r`**Isole $\Delta x$ na equação:** $$\Delta x = \frac{F}{A}\cdot\frac{h}{S} = 10^4 \cdot \frac{0{,}05}{10^6} = 5\cdot 10^{-4}\ \text{m} = 0{,}5\ \text{mm}.$$`,
          ],
          answer: r`$\Delta x = 0{,}5\ \text{mm}$`,
          takeaway: r`Todas as leis elásticas seguem a mesma lógica: $\text{tensão} = \text{módulo} \times \text{deformação relativa}$.`,
        },
        {
          type: "warning",
          text: r`Cuidado com áreas: $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$ e $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$. Errar aqui muda o resultado por fatores de milhares.`,
        },
        {
          type: "checkpoint",
          question: r`Um bloco cúbico é empurrado por uma força aplicada **paralelamente** à sua face superior, entortando seu perfil para um paralelogramo. Qual módulo elástico controla essa deformação?`,
          options: [
            {
              label: r`Módulo de Young ($Y$)`,
              feedback: r`O módulo de Young vale apenas para forças perpendiculares à seção (tração ou compressão axial).`,
            },
            {
              label: r`Módulo de cisalhamento ($S$)`,
              correct: true,
              feedback: r`Perfeito! Força tangencial (paralela à face) gera tensão de cisalhamento, governada pelo módulo $S$.`,
            },
            {
              label: r`Módulo volumétrico ($B$)`,
              feedback: r`O módulo volumétrico descreve variações de volume sob pressão uniforme em todas as direções.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual a tensão de uma força de $1000$ N sobre $1$ cm²?`,
        hint: r`$1\ \text{cm}^2=10^{-4}\ \text{m}^2$.`,
        steps: [r`$\frac{1000}{10^{-4}}$.`],
        answer: r`$10^7$ Pa`,
      },
      {
        statement: r`Um fio de $2$ m estica $1$ mm. Qual a deformação?`,
        hint: r`$\frac{\Delta L}L$.`,
        steps: [r`$\frac{10^{-3}}2$.`],
        answer: r`$5\cdot10^{-4}$`,
      },
      {
        statement: r`Com tensão $10^7$ Pa e deformação $5\cdot10^{-4}$, qual o módulo de Young?`,
        hint: r`$Y=\frac\sigma\varepsilon$.`,
        steps: [r`$\frac{10^7}{5\cdot10^{-4}}$.`],
        answer: r`$2\cdot10^{10}$ Pa`,
      },
    ],
    [
      {
        statement: r`Um fio de aço ($Y=2\cdot10^{11}$ Pa) de $2$ m e $1$ mm² de seção sustenta $200$ N. Quanto estica?`,
        hint: r`$\Delta L=\frac{FL}{AY}$.`,
        steps: [r`$\frac{200\cdot2}{10^{-6}\cdot2\cdot10^{11}}=\frac{400}{2\cdot10^5}$.`],
        answer: r`$2$ mm`,
      },
      {
        statement: r`Qual a "constante de mola" desse fio?`,
        hint: r`$k=\frac{YA}L$.`,
        steps: [r`$\frac{2\cdot10^{11}\cdot10^{-6}}2$.`],
        answer: r`$10^5$ N/m`,
      },
      {
        statement: r`A $1000$ m de profundidade, a pressão é cerca de $10^7$ Pa a mais. Quanto o volume da água diminui?`,
        hint: r`$\frac{\Delta V}V=-\frac{\Delta p}B$.`,
        steps: [r`$\frac{10^7}{2{,}2\cdot10^9}$.`],
        answer: r`$\approx0{,}45\%$`,
      },
    ],
    [
      {
        statement: r`Um cabo de elevador de aço tem $2$ cm² de seção e tensão de trabalho máxima de $2\cdot10^8$ Pa. Qual a carga máxima?`,
        hint: r`$F=\sigma A$.`,
        steps: [r`$2\cdot10^8\cdot2\cdot10^{-4}$.`],
        answer: r`$4\cdot10^4$ N`,
      },
      {
        statement: r`Dois fios do mesmo material: o segundo tem o dobro do comprimento e o dobro do diâmetro. Qual é mais rígido, e quanto?`,
        hint: r`$k\propto\frac AL$ e $A\propto d^2$.`,
        steps: [r`$\frac{4}{2}=2$.`],
        answer: r`O segundo, $2$ vezes mais rígido`,
      },
      {
        statement: r`Quanta energia fica armazenada no fio de aço que esticou $2$ mm com $200$ N?`,
        hint: r`Como numa mola: $\frac12F\Delta L$.`,
        steps: [r`$\frac12\cdot200\cdot0{,}002$.`],
        answer: r`$0{,}2$ J`,
      },
    ],
    [
      {
        statement: r`Um trilho de aço ($Y=2\cdot10^{11}$ Pa, $\alpha=1{,}2\cdot10^{-5}$ /°C) é preso nas pontas e aquece $50^\circ$C. Qual a tensão que aparece?`,
        hint: r`Ele "queria" dilatar $\varepsilon=\alpha\Delta T$, mas é impedido.`,
        steps: [r`$\sigma=Y\alpha\Delta T=2\cdot10^{11}\cdot6\cdot10^{-4}$.`],
        answer: r`$1{,}2\cdot10^8$ Pa (por isso trilhos têm juntas de dilatação)`,
      },
      {
        statement: r`Mostre que uma barra pendurada pela ponta, de densidade $\rho$ e comprimento $L$, estica $\dfrac{\rho gL^2}{2Y}$ sob o próprio peso.`,
        hint: r`Na altura $x$ (medida de baixo), o trecho abaixo pesa $\rho Agx$.`,
        steps: [r`$d(\Delta L)=\dfrac{\rho Agx}{AY}dx$; integrando de $0$ a $L$: $\dfrac{\rho gL^2}{2Y}$.`],
        answer: r`$\Delta L=\dfrac{\rho gL^2}{2Y}$`,
      },
      {
        statement: r`Um bloco de borracha ($S=10^6$ Pa) tem face superior de $0{,}01$ m² e $5$ cm de altura. Uma força horizontal de $100$ N age no topo. Quanto o topo desliza?`,
        hint: r`$\frac FA=S\frac{\Delta x}h$.`,
        steps: [r`$\Delta x=\frac{100}{0{,}01}\cdot\frac{0{,}05}{10^6}$.`],
        answer: r`$0{,}5$ mm`,
      },
    ],
  ],
  moreTopics: ["Elasticidade", "Módulo de Young", "Tensão e deformação"],
};

export const atomoDeHidrogenio: Lesson = {
  slug: "atomo-de-hidrogenio",
  title: "Átomo de Hidrogênio",
  summary:
    "A solução quântica do hidrogênio: níveis de energia, números quânticos, orbitais e a densidade de probabilidade radial.",
  goals: [
    "calcular níveis de energia e fótons emitidos",
    "listar os números quânticos e contar estados",
    "interpretar a probabilidade radial do estado fundamental",
  ],
  sections: [
    {
      id: "bohr-para-schrodinger",
      title: "De órbitas clássicas para nuvens quânticas",
      blocks: [
        {
          type: "text",
          text: r`No modelo de Bohr, o elétron do hidrogênio girava ao redor do próton em círculos bem definidos, como um pequeno planeta. A mecânica quântica substitui essa imagem pela **equação de Schrödinger**: o elétron deixa de ter uma trajetória fixa e passa a ser descrito por uma **função de onda** $\psi(r,\theta,\phi)$ que determina onde é mais provável encontrá-lo.`,
        },
        {
          type: "intuition",
          title: "O que continua igual e o que muda",
          text: r`Surpreendentemente, as **energias permitidas** do átomo de hidrogênio continuam exatamente iguais às previstas por Bohr ($E_n = -13{,}6\ \text{eV}/n^2$). O grande avanço da solução quântica é explicar a **geometria 3D dos orbitais**, quantos estados existem em cada nível e como o momento angular se quantiza.`,
        },
      ],
    },
    {
      id: "niveis",
      title: "Níveis e números quânticos",
      blocks: [
        {
          type: "formula",
          title: "Energias permitidas e emissão de fótons",
          text: r`$$E_n = -\frac{13{,}6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \dots$$ Como as energias são negativas, o elétron está ligado ao próton ($E = 0$ corresponde ao elétron livre, ionizado). Quando o elétron salta de um nível maior $n_i$ para um menor $n_f$, o átomo emite um fóton com energia $$E_{\text{fóton}} = E_{n_i} - E_{n_f} = 13{,}6\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)\ \text{eV}$$ e comprimento de onda $\lambda = \dfrac{hc}{E_{\text{fóton}}}$, usando o atalho prático $hc \approx 1240\ \text{eV}\cdot\text{nm}$.`,
        },
        {
          type: "text",
          text: r`Resolver a equação de Schrödinger em 3D faz surgir naturalmente **quatro números quânticos**, que rotulam cada estado possível do elétron:`,
        },
        {
          type: "list",
          items: [
            r`$n = 1, 2, 3, \dots$ (**principal**): fixa a energia $E_n$ e a escala de tamanho do orbital.`,
            r`$\ell = 0, 1, \dots, n-1$ (**orbital**): fixa o módulo do momento angular orbital, $|\vec{L}| = \sqrt{\ell(\ell+1)}\,\hbar$. Os valores $\ell = 0, 1, 2, 3$ são chamados pelas letras **s, p, d, f**.`,
            r`$m_\ell = -\ell, \dots, 0, \dots, +\ell$ (**magnético**): fixa a componente $z$ do momento angular, $L_z = m_\ell\hbar$ (há $2\ell + 1$ valores para cada $\ell$).`,
            r`$m_s = \pm\frac{1}{2}$ (**spin**): indica as duas orientações intrínsecas possíveis do spin do elétron.`,
          ],
        },
        {
          type: "text",
          text: r`Para um dado $n$, somando $2\ell + 1$ de $\ell = 0$ até $n-1$ encontramos $n^2$ combinações espaciais $(\ell, m_\ell)$. Multiplicando pelas $2$ opções de spin, o nível $n$ possui **$2n^2$ estados distintos com a mesma energia** — propriedade chamada de **degenerescência**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Contagem de estados e fóton emitido",
          open: true,
          statement: r`Considere o átomo de hidrogênio no nível $n=3$. **(a)** Quantos estados quânticos distintos (com spin) pertencem a esse nível? **(b)** Qual o comprimento de onda $\lambda$ do fóton emitido na transição de $n=3$ para $n=2$?`,
          understand: r`Na parte (a), listamos os valores permitidos de $\ell$ e $m_\ell$ e multiplicamos pelo spin (ou confirmamos com $2n^2$). Na parte (b), calculamos $E_3 - E_2$ e convertemos para $\lambda$ usando $hc \approx 1240\ \text{eV}\cdot\text{nm}$.`,
          steps: [
            r`**Liste os subníveis de $n=3$:** como $\ell$ vai de $0$ até $n-1 = 2$, temos:
- $\ell = 0$ ($3s$): $m_\ell = 0$ ($1$ orbital $\times\, 2$ spins $= 2$ estados);
- $\ell = 1$ ($3p$): $m_\ell = -1, 0, +1$ ($3$ orbitais $\times\, 2$ spins $= 6$ estados);
- $\ell = 2$ ($3d$): $m_\ell = -2, -1, 0, 1, 2$ ($5$ orbitais $\times\, 2$ spins $= 10$ estados).
Somando tudo: $2 + 6 + 10 = 18$ estados (igual a $2n^2 = 2\cdot 3^2 = 18$).`,
            r`**Calcule as energias dos níveis $n=3$ e $n=2$:** $$E_3 = -\frac{13{,}6}{9} \approx -1{,}51\ \text{eV}, \qquad E_2 = -\frac{13{,}6}{4} = -3{,}40\ \text{eV}.$$`,
            r`**Ache a energia do fóton emitido:** $$E_{\text{fóton}} = E_3 - E_2 = -1{,}51 - (-3{,}40) \approx 1{,}89\ \text{eV}.$$`,
            r`**Converta para comprimento de onda:** $$\lambda = \frac{hc}{E_{\text{fóton}}} \approx \frac{1240}{1{,}89} \approx 656\ \text{nm}\ \text{(luz vermelha, linha H-alfa)}.$$`,
          ],
          answer: r`**(a)** $18$ estados; **(b)** $\lambda \approx 656\ \text{nm}$`,
          pitfalls: [
            r`Colocar $\ell = n$ (por exemplo, $3f$ com $n=3, \ell=3$): lembre que $\ell$ para em $n-1$.`,
            r`Esquecer de multiplicar por $2$ por causa do spin na hora de contar os estados.`,
          ],
          takeaway: r`As regras de seleção de números quânticos são $0 \le \ell \le n-1$, $-\ell \le m_\ell \le +\ell$ e $m_s = \pm \frac{1}{2}$, gerando exatamente $2n^2$ estados por nível.`,
        },
        {
          type: "checkpoint",
          question: r`Qual dos conjuntos de números quânticos $(n, \ell, m_\ell, m_s)$ abaixo é **impossível** no átomo de hidrogênio?`,
          options: [
            {
              label: r`$(3, 2, -2, +\tfrac{1}{2})$`,
              feedback: r`Esse conjunto é válido: para $n=3$, $\ell=2 \le n-1$ é permitido, e $m_\ell=-2$ está dentro de $[-2, +2]$.`,
            },
            {
              label: r`$(2, 2, 0, -\tfrac{1}{2})$`,
              correct: true,
              feedback: r`Correto, esse não existe! Quando $n=2$, o maior valor possível de $\ell$ é $n-1 = 1$, portanto $\ell=2$ é proibido.`,
            },
            {
              label: r`$(4, 1, 1, -\tfrac{1}{2})$`,
              feedback: r`Esse é permitido: para $n=4$, $\ell$ pode ser $0, 1, 2$ ou $3$, e $m_\ell = 1$ está entre $-1$ e $+1$.`,
            },
          ],
        },
      ],
    },
    {
      id: "orbitais",
      title: "Onde está o elétron",
      blocks: [
        {
          type: "text",
          text: r`Na mecânica quântica, $|\psi|^2$ mede a **densidade de probabilidade por unidade de volume** em um ponto do espaço. Porém, se você quiser saber a probabilidade de achar o elétron a uma **distância $r$ do núcleo** (em qualquer direção), precisa multiplicar $|\psi|^2$ pela área da casca esférica de raio $r$, que vale $4\pi r^2$.`,
        },
        {
          type: "formula",
          title: "Estado fundamental ($1s$) e probabilidade radial",
          text: r`$$\psi_{1s}(r) = \frac{1}{\sqrt{\pi a_0^3}}\,e^{-r/a_0} \qquad\qquad P(r) = 4\pi r^2 |\psi_{1s}(r)|^2 = \frac{4}{a_0^3}\,r^2 e^{-2r/a_0}$$ onde $a_0 \approx 0{,}0529\ \text{nm}$ é o **raio de Bohr**, e $P(r)\,dr$ é a probabilidade de achar o elétron entre os raios $r$ e $r+dr$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curva que começa em zero, sobe até um máximo em r igual ao raio de Bohr e cai devagar.",
            caption: r`Probabilidade radial do estado $1s$ ($r$ em unidades de $a_0$): o máximo fica em $r=a_0$.`,
            x: [0, 5],
            y: [0, 0.6],
            curves: [{ f: (x) => 4 * x * x * Math.exp(-2 * x), label: "P(r)·a₀", color: 1 }],
            points: [{ x: 1, y: 4 * Math.exp(-2), label: "r = a₀" }],
          },
        },
        {
          type: "intuition",
          title: "A disputa entre $r^2$ e $e^{-2r/a_0}$",
          text: r`Por que a curva sobe e depois desce? Perto de $r = 0$, a densidade $|\psi|^2$ é grande, mas a casca esférica $4\pi r^2$ quase não tem volume, puxando $P(0)$ para zero. Longe do núcleo, o fator $4\pi r^2$ é enorme, mas a exponencial $e^{-2r/a_0}$ derruba a função de onda para zero. O ponto exato de equilíbrio entre esses dois efeitos é $r = a_0$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando a distância mais provável no estado $1s$",
          open: true,
          statement: r`A partir de $P(r) = \dfrac{4}{a_0^3}\,r^2 e^{-2r/a_0}$, mostre por cálculo que a distância mais provável do elétron ao núcleo no estado $1s$ é $r = a_0$.`,
          understand: r`Para encontrar o pico do gráfico para $r > 0$, derivamos $P(r)$ em relação a $r$ pela regra do produto e igualamos a zero.`,
          steps: [
            r`**Derive $P(r)$ usando a regra do produto em $r^2 \cdot e^{-2r/a_0}$:** $$\frac{dP}{dr} = \frac{4}{a_0^3}\left[2r\,e^{-2r/a_0} + r^2\left(-\frac{2}{a_0}\right)e^{-2r/a_0}\right].$$`,
            r`**Coloque os fatores comuns em evidência e iguale a zero:** $$\frac{dP}{dr} = \frac{8r}{a_0^3}\,e^{-2r/a_0}\left(1 - \frac{r}{a_0}\right) = 0.$$`,
            r`**Resolva para $r > 0$:** tanto $\frac{8r}{a_0^3}$ quanto $e^{-2r/a_0}$ são positivos para $r > 0$, então a única raiz interna vem de $1 - \frac{r}{a_0} = 0$, logo $r = a_0$. Como $P(r) > 0$ e se anula em $r=0$ e $r\to\infty$, $r = a_0$ é o máximo global.`,
          ],
          answer: r`$r = a_0$`,
          takeaway: r`O raio de Bohr $a_0$ sobrevive na mecânica quântica não como uma órbita rígida, mas como o raio da casca esférica mais provável do estado $1s$.`,
        },
        {
          type: "warning",
          text: r`$|\psi|^2$ é máximo no **centro** ($r = 0$), mas $P(r)$ é zero no centro e máximo em $r = a_0$: perto do núcleo cabe pouco volume (fator $4\pi r^2$). O elétron não tem órbita; tem uma nuvem de probabilidade.`,
        },
        {
          type: "checkpoint",
          question: r`No estado fundamental $1s$ do hidrogênio, em qual posição a **densidade de probabilidade por unidade de volume** $|\psi_{1s}|^2$ é maior?`,
          options: [
            {
              label: r`Em $r = a_0$`,
              feedback: r`Cuidado! $r = a_0$ é o máximo da probabilidade radial $P(r) = 4\pi r^2 |\psi|^2$, que inclui a área da casca esférica.`,
            },
            {
              label: r`No centro ($r = 0$)`,
              correct: true,
              feedback: r`Exato! Como $|\psi_{1s}(r)|^2 = \frac{1}{\pi a_0^3}e^{-2r/a_0}$ só decai conforme $r$ cresce, o valor máximo por unidade de volume fica exatamente em $r = 0$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual a energia do nível $n=2$?`,
        hint: r`$-\frac{13{,}6}{n^2}$.`,
        steps: [r`$-\frac{13{,}6}4$.`],
        answer: r`$-3{,}4$ eV`,
      },
      {
        statement: r`Quanta energia é preciso para ionizar o hidrogênio no estado fundamental?`,
        hint: r`Levar de $n=1$ a $n=\infty$.`,
        steps: [r`$0-(-13{,}6)$.`],
        answer: r`$13{,}6$ eV`,
      },
      {
        statement: r`Que comprimento de onda tem o fóton emitido de $n=3$ para $n=2$?`,
        hint: r`$E=13{,}6\left(\frac14-\frac19\right)$.`,
        steps: [r`$E\approx1{,}89$ eV; $\lambda=\frac{1240}{1{,}89}$.`],
        answer: r`$\approx656$ nm (vermelho, H-alfa)`,
      },
    ],
    [
      {
        statement: r`Para $n=3$, quais os valores possíveis de $\ell$? E de $m_\ell$ quando $\ell=2$?`,
        hint: r`$\ell$ vai de $0$ a $n-1$.`,
        steps: [r`$\ell=0,1,2$; para $\ell=2$, $m_\ell=-2,-1,0,1,2$.`],
        answer: r`$\ell\in\{0,1,2\}$; $m_\ell\in\{-2,\dots,2\}$`,
      },
      {
        statement: r`Quantos estados (com spin) tem o nível $n=2$?`,
        hint: r`$2n^2$.`,
        steps: [r`$2s$: $2$ estados; $2p$: $6$ estados.`],
        answer: r`$8$`,
      },
      {
        statement: r`Qual o módulo do momento angular orbital de um elétron $p$?`,
        hint: r`$\ell=1$.`,
        steps: [r`$\sqrt{1\cdot2}\,\hbar$.`],
        answer: r`$\sqrt2\,\hbar$`,
      },
    ],
    [
      {
        statement: r`Mostre que, no estado $1s$, a distância mais provável do núcleo é $a_0$.`,
        hint: r`Derive $r^2e^{-2r/a_0}$.`,
        steps: [r`$\frac{d}{dr}\left(r^2e^{-2r/a_0}\right)=e^{-2r/a_0}\left(2r-\frac{2r^2}{a_0}\right)=0$ em $r=a_0$.`],
        answer: r`$r=a_0$`,
      },
      {
        statement: r`Qual o comprimento de onda da linha Lyman-alfa ($2\to1$)?`,
        hint: r`$E=13{,}6\cdot\frac34$.`,
        steps: [r`$10{,}2$ eV; $\frac{1240}{10{,}2}$.`],
        answer: r`$\approx122$ nm (ultravioleta)`,
      },
      {
        statement: r`Qual o menor comprimento de onda da série de Balmer (transições para $n=2$)?`,
        hint: r`Vem de $n=\infty$.`,
        steps: [r`$E=3{,}4$ eV; $\frac{1240}{3{,}4}$.`],
        answer: r`$\approx365$ nm`,
      },
    ],
    [
      {
        statement: r`Qual a probabilidade de o elétron $1s$ estar a menos de $a_0$ do núcleo?`,
        hint: r`Com $x=\frac{2r}{a_0}$, fica $\frac12\int_0^2x^2e^{-x}dx$.`,
        steps: [
          r`$\int_0^2x^2e^{-x}dx=\left[-e^{-x}(x^2+2x+2)\right]_0^2=2-10e^{-2}$.`,
          r`Metade disso: $1-5e^{-2}$.`,
        ],
        answer: r`$1-5e^{-2}\approx32\%$`,
      },
      {
        statement: r`Mostre que o nível $n$ tem $2n^2$ estados.`,
        hint: r`Some $2\ell+1$ de $\ell=0$ a $n-1$.`,
        steps: [r`$\sum_{\ell=0}^{n-1}(2\ell+1)=n^2$; o spin dobra.`],
        answer: r`$2n^2$`,
      },
      {
        statement: r`No íon He⁺ (um elétron, $Z=2$), as energias escalam com $Z^2$. Qual a energia do estado fundamental?`,
        hint: r`$E_n=-13{,}6\frac{Z^2}{n^2}$.`,
        steps: [r`$-13{,}6\cdot4$.`],
        answer: r`$-54{,}4$ eV`,
      },
    ],
  ],
  moreTopics: ["Física quântica", "Átomo de hidrogênio", "Números quânticos"],
};
