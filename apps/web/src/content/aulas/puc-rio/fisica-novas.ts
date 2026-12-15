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
      id: "condicoes",
      title: "As duas condições",
      blocks: [
        {
          type: "formula",
          title: "Corpo rígido em equilíbrio",
          text: r`$$\sum\vec F=\vec0\qquad\sum\tau=0$$ A primeira impede o corpo de transladar; a segunda, de girar. O torque de uma força é $\tau=F\,d$, onde $d$ é o **braço**: a distância do ponto até a linha da força.`,
        },
        {
          type: "text",
          text: r`Se $\sum\vec F=\vec0$, a soma dos torques dá o mesmo valor em relação a **qualquer** ponto. Então escolha o ponto onde atuam as forças que você **não** conhece: elas somem da equação.`,
        },
        {
          type: "example",
          statement: r`Uma tábua de $4$ m e $200$ N está apoiada nas pontas. Uma pessoa de $400$ N fica a $1$ m da ponta esquerda. Ache as forças dos apoios.`,
          steps: [
            r`Torques em relação à ponta esquerda: $N_D\cdot4=200\cdot2+400\cdot1=800$, então $N_D=200$ N.`,
            r`Forças: $N_E+N_D=600$, então $N_E=400$ N.`,
          ],
          answer: r`$400$ N na esquerda e $200$ N na direita`,
        },
      ],
    },
    {
      id: "centro",
      title: "Centro de gravidade",
      blocks: [
        {
          type: "formula",
          title: "Onde o peso age",
          text: r`$$x_{cg}=\frac{\sum m_ix_i}{\sum m_i}$$ O peso de um corpo extenso age como se estivesse todo no centro de gravidade. Numa barra uniforme, ele fica no meio.`,
        },
        {
          type: "warning",
          text: r`Um corpo apoiado só fica em pé se a vertical do centro de gravidade cair **dentro da base** de apoio. Se sair, o peso faz um torque que o derruba.`,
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
      id: "cordas",
      title: "Cordas",
      blocks: [
        {
          type: "text",
          text: r`Uma corda ideal só **puxa**, na sua própria direção. Num nó em equilíbrio, decomponha cada tração em $x$ e $y$ e zere as duas somas.`,
        },
        {
          type: "example",
          statement: r`Um peso de $100$ N pende de duas cordas que fazem $30^\circ$ e $60^\circ$ com a horizontal. Ache as trações.`,
          steps: [
            r`$x$: $T_1\cos30^\circ=T_2\cos60^\circ$, então $T_2=\sqrt3\,T_1$.`,
            r`$y$: $T_1\sen30^\circ+T_2\sen60^\circ=100$: $\frac{T_1}2+\frac{3T_1}2=100$.`,
          ],
          answer: r`$T_1=50$ N e $T_2\approx86{,}6$ N`,
        },
        {
          type: "warning",
          text: r`Corda quase horizontal exige tração enorme: a componente vertical $T\sen\theta$ tem que segurar o peso, e $\sen\theta$ é pequeno.`,
        },
      ],
    },
    {
      id: "barras",
      title: "Barras com cabo e dobradiça",
      blocks: [
        {
          type: "text",
          text: r`Uma **dobradiça** pode fazer força em qualquer direção: trate suas componentes horizontal e vertical como incógnitas. Tire o torque em relação à dobradiça para achar primeiro a tração do cabo.`,
        },
        {
          type: "example",
          statement: r`Uma barra horizontal de $2$ m e $100$ N está presa à parede por uma dobradiça. Um cabo vai da ponta até a parede, fazendo $30^\circ$ com a barra. Na ponta pende uma carga de $200$ N. Ache a tração e a força na dobradiça.`,
          steps: [
            r`Torques na dobradiça: $T\sen30^\circ\cdot2=100\cdot1+200\cdot2$: $T=500$ N.`,
            r`Horizontal: $H=T\cos30^\circ\approx433$ N (empurrando a barra contra a parede).`,
            r`Vertical: $V+T\sen30^\circ=300$: $V=50$ N, para cima.`,
          ],
          answer: r`$T=500$ N; dobradiça: $433$ N horizontal e $50$ N vertical`,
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
      id: "young",
      title: "Tração e compressão",
      blocks: [
        {
          type: "formula",
          title: "Tensão, deformação e módulo de Young",
          text: r`$$\sigma=\frac FA\qquad\varepsilon=\frac{\Delta L}{L}\qquad Y=\frac\sigma\varepsilon\ \Rightarrow\ \Delta L=\frac{FL}{AY}$$ $\sigma$ em pascal (N/m²); $\varepsilon$ não tem unidade. Aço: $Y\approx2\cdot10^{11}$ Pa.`,
        },
        {
          type: "text",
          text: r`Dentro do **limite elástico**, o material volta ao tamanho original e vale a lei de Hooke: o fio se comporta como uma mola de constante $k=\dfrac{YA}{L}$.`,
        },
      ],
    },
    {
      id: "outros",
      title: "Cisalhamento e volume",
      blocks: [
        {
          type: "formula",
          title: "Outros módulos",
          text: r`**Cisalhamento:** $\dfrac FA=S\,\dfrac{\Delta x}{h}$ (a força é paralela à face). **Volumétrico:** $\Delta p=-B\,\dfrac{\Delta V}V$ (pressão em todas as direções). Água: $B\approx2{,}2\cdot10^9$ Pa.`,
        },
        {
          type: "warning",
          text: r`Cuidado com áreas: $1\ \text{mm}^2=10^{-6}\ \text{m}^2$ e $1\ \text{cm}^2=10^{-4}\ \text{m}^2$. Errar aqui muda o resultado por fatores de milhares.`,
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
      id: "niveis",
      title: "Níveis e números quânticos",
      blocks: [
        {
          type: "formula",
          title: "Energias permitidas",
          text: r`$$E_n=-\frac{13{,}6\ \text{eV}}{n^2},\qquad n=1,2,3,\dots$$ São as mesmas energias do modelo de Bohr, mas agora saem da equação de Schrödinger. Um fóton emitido de $n_i$ para $n_f$ tem $E=E_{n_i}-E_{n_f}$ e $\lambda=\dfrac{hc}E$, com $hc\approx1240$ eV·nm.`,
        },
        {
          type: "list",
          items: [
            r`$n=1,2,\dots$ (principal): fixa a energia.`,
            r`$\ell=0,\dots,n-1$ (orbital): $|\vec L|=\sqrt{\ell(\ell+1)}\,\hbar$. Letras s, p, d, f para $\ell=0,1,2,3$.`,
            r`$m_\ell=-\ell,\dots,\ell$ (magnético): $L_z=m_\ell\hbar$.`,
            r`$m_s=\pm\frac12$ (spin).`,
          ],
        },
        {
          type: "text",
          text: r`Para cada $n$ há $n^2$ combinações de $(\ell,m_\ell)$ e, com o spin, $2n^2$ estados com a **mesma energia** (degenerescência).`,
        },
      ],
    },
    {
      id: "orbitais",
      title: "Onde está o elétron",
      blocks: [
        {
          type: "formula",
          title: "Estado fundamental",
          text: r`$$\psi_{1s}=\frac1{\sqrt{\pi a_0^3}}\,e^{-r/a_0}\qquad P(r)=4\pi r^2|\psi|^2=\frac4{a_0^3}\,r^2e^{-2r/a_0}$$ $a_0\approx0{,}0529$ nm é o raio de Bohr. $P(r)\,dr$ é a probabilidade de achar o elétron entre $r$ e $r+dr$.`,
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
          type: "warning",
          text: r`$|\psi|^2$ é máximo no **centro**, mas $P(r)$ é máximo em $a_0$: perto do núcleo cabe pouco volume (fator $4\pi r^2$). O elétron não tem órbita; tem uma nuvem de probabilidade.`,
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
