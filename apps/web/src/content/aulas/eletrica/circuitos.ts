import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const introEletricidade: Lesson = {
  slug: "introducao-a-eletricidade",
  title: "Introdução à Eletricidade",
  summary: "Carga, corrente, tensão, potência, energia, lei de Ohm, resistividade e fontes.",
  goals: [
    "Relacionar carga, corrente, tensão e potência",
    "Aplicar a lei de Ohm e calcular resistências pela resistividade",
    "Calcular energia consumida e custo",
    "Usar a convenção passiva e modelar fontes reais",
  ],
  sections: [
    {
      id: "grandezas",
      title: "Grandezas básicas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Carga** $q$ em coulombs (C). Um elétron tem $1{,}6\times10^{-19}$ C, então $1$ C são $6{,}25\times10^{18}$ elétrons.`,
            r`**Corrente** $i=\frac{dq}{dt}$, em ampères (A): carga que passa por segundo.`,
            r`**Tensão** $v$, em volts (V): energia por unidade de carga entre dois pontos.`,
            r`**Potência** $p=v\,i$, em watts (W). **Energia** $W=Pt$; na conta de luz, em kWh ($1$ kWh $=3{,}6$ MJ).`,
          ],
        },
        {
          type: "text",
          text: r`**Convenção passiva:** se a corrente entra pelo terminal $+$, $p=vi>0$ significa que o elemento **absorve** potência; $p<0$, que **fornece**.`,
        },
      ],
    },
    {
      id: "ohm",
      title: "Lei de Ohm e resistividade",
      blocks: [
        {
          type: "formula",
          title: "Lei de Ohm",
          text: r`$$v=Ri,\qquad p=Ri^2=\frac{v^2}{R}.$$`,
        },
        {
          type: "formula",
          title: "Resistividade",
          text: r`$R=\frac{\rho L}{A}$ (cobre: $\rho\approx1{,}7\times10^{-8}$ Ω·m). Com a temperatura, $R=R_0(1+\alpha\Delta T)$.`,
        },
      ],
    },
    {
      id: "fontes",
      title: "Fontes",
      blocks: [
        {
          type: "text",
          text: r`Uma **fonte de tensão ideal** mantém a tensão qualquer que seja a corrente; uma **fonte de corrente ideal**, a corrente. Uma bateria real é uma fonte ideal $E$ em série com uma resistência interna $r$: a tensão nos terminais é $V=E-ri$, e cai quando a corrente aumenta.`,
        },
        {
          type: "text",
          text: r`**Rendimento:** $\eta=\frac{P_{saída}}{P_{entrada}}$. A capacidade de baterias vem em Ah; a energia é $E\cdot$Ah, em Wh.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resistor de $4$ Ω com $12$ V. Corrente?`, r`$i=\frac vR$.`, [r`$\frac{12}{4}$.`], r`$3$ A`),
      ex(r`Potência com $12$ V e $3$ A.`, r`$vi$.`, [r`$36$.`], r`$36$ W`),
      ex(r`Carga que passa em $10$ s com $2$ A.`, r`$q=it$.`, [r`$2\cdot10$.`], r`$20$ C`),
      ex(r`Energia de um aparelho de $1000$ W ligado $3$ h.`, r`kWh.`, [r`$1\cdot3$.`], r`$3$ kWh`),
      ex(r`O que é tensão elétrica?`, r`Energia por carga.`, [r`Diferença de potencial: energia por unidade de carga entre dois pontos.`], r`Energia por unidade de carga`),
    ],
    [
      ex(r`Lâmpada de $60$ W em $120$ V. Corrente e resistência?`, r`$i=\frac Pv$, $R=\frac vi$.`, [r`$0{,}5$ A; $\frac{120}{0{,}5}$.`], r`$0{,}5$ A e $240$ Ω`),
      ex(r`Fio de cobre de $100$ m e $1$ mm². Resistência?`, r`$\frac{\rho L}{A}$.`, [r`$\frac{1{,}7\times10^{-8}\cdot100}{10^{-6}}$.`], r`$1{,}7$ Ω`),
      ex(r`Chuveiro de $5{,}5$ kW usado $30$ min por dia por $30$ dias. Energia?`, r`$P\cdot t$.`, [r`$5{,}5\cdot0{,}5\cdot30$.`], r`$82{,}5$ kWh`),
      ex(r`Dobrando o comprimento de um fio, a resistência...`, r`$R\propto L$.`, [r`Dobra.`], r`Dobra`),
      ex(r`Quantos elétrons há em $1$ C?`, r`$\frac{1}{1{,}6\times10^{-19}}$.`, [r`$6{,}25\times10^{18}$.`], r`$6{,}25\times10^{18}$`),
    ],
    [
      ex(r`Elemento com $10$ V e $2$ A entrando pelo $+$. Absorve ou fornece?`, r`Convenção passiva.`, [r`$p=+20$ W.`], r`Absorve $20$ W`),
      ex(r`Bateria de $12$ V e $50$ Ah. Energia armazenada?`, r`V vezes Ah.`, [r`$600$ Wh.`], r`$600$ Wh`),
      ex(r`Mesma resistência com metade da tensão. Potência?`, r`$\frac{v^2}{R}$.`, [r`$\frac14$.`], r`Cai a $\frac14$`),
      ex(r`Fio de cobre ($\alpha=0{,}0039$/°C) aquece $50$ °C. Quanto aumenta $R$?`, r`$1+\alpha\Delta T$.`, [r`$1+0{,}195$.`], r`Cerca de $19{,}5\%$`),
      ex(r`Motor recebe $1$ kW e entrega $850$ W. Rendimento?`, r`$\frac{P_s}{P_e}$.`, [r`$0{,}85$.`], r`$85\%$`),
    ],
    [
      ex(r`Fio com metade do diâmetro. Resistência?`, r`$A\propto d^2$.`, [r`Área $\frac14$.`], r`$4$ vezes maior`),
      ex(r`Bateria de $12$ V com $r=0{,}5$ Ω ligada a $5{,}5$ Ω. Corrente e tensão nos terminais?`, r`$i=\frac{E}{r+R}$.`, [r`$\frac{12}{6}=2$ A; $V=12-0{,}5\cdot2$.`], r`$2$ A e $11$ V`),
      ex(r`Aparelho em standby de $5$ W ligado o ano todo. Energia?`, r`$8760$ h por ano.`, [r`$5\cdot8760$ Wh.`], r`$\approx43{,}8$ kWh`),
      ex(r`Por que aparelhos potentes usam fios mais grossos?`, r`$Ri^2$.`, [r`Corrente maior exige resistência menor para não aquecer o fio.`], r`Para reduzir perdas e aquecimento`),
      ex(r`Quanto custa usar $82{,}5$ kWh com tarifa de $0{,}80$ reais por kWh?`, r`Multiplique.`, [r`$82{,}5\cdot0{,}8$.`], r`$66$ reais`),
    ],
  ],
  moreTopics: [],
};

export const circuitosCC: Lesson = {
  slug: "circuitos-cc",
  title: "Circuitos CC",
  summary: "Associações, divisores, leis de Kirchhoff, análise nodal e de malhas, superposição, Thévenin e Norton.",
  goals: [
    "Simplificar associações em série, paralelo e Y-Δ",
    "Usar divisores de tensão e de corrente",
    "Resolver circuitos por nós e por malhas",
    "Achar equivalentes de Thévenin e Norton e a máxima transferência de potência",
  ],
  sections: [
    {
      id: "associacoes",
      title: "Associações e divisores",
      blocks: [
        {
          type: "list",
          items: [
            r`**Série** (mesma corrente): $R_{eq}=R_1+R_2+\dots$`,
            r`**Paralelo** (mesma tensão): $\frac{1}{R_{eq}}=\frac1{R_1}+\frac1{R_2}+\dots$; para dois, $\frac{R_1R_2}{R_1+R_2}$.`,
            r`**Divisor de tensão:** $v_1=v\frac{R_1}{R_1+R_2}$. **Divisor de corrente:** $i_1=i\frac{R_2}{R_1+R_2}$ (a corrente prefere o caminho de menor resistência).`,
            r`**Y-Δ:** três resistores iguais $R_\Delta$ equivalem a três de $\frac{R_\Delta}{3}$ em estrela.`,
          ],
        },
      ],
    },
    {
      id: "kirchhoff",
      title: "Kirchhoff, nós e malhas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Lei dos nós (LKC):** a soma das correntes que saem de um nó é zero.`,
            r`**Lei das malhas (LKT):** a soma das tensões numa malha fechada é zero.`,
            r`**Análise nodal:** escolha um nó de referência, escreva LKC em cada outro nó usando $i=\frac{v_a-v_b}{R}$.`,
            r`**Análise de malhas:** atribua uma corrente a cada malha e escreva LKT; num resistor comum a duas malhas, a corrente é a diferença delas.`,
          ],
        },
        {
          type: "example",
          statement: r`Fonte de $10$ V ligada por $2$ Ω ao nó $A$; de $A$ para a terra há $2$ Ω, e uma fonte de corrente injeta $2$ A em $A$. Tensão em $A$?`,
          steps: [r`LKC em $A$: $\frac{V-10}{2}+\frac{V}{2}=2$.`, r`$2V-10=4$.`],
          answer: r`$V_A=7$ V`,
        },
      ],
    },
    {
      id: "thevenin",
      title: "Teoremas",
      blocks: [
        {
          type: "text",
          text: r`**Superposição:** num circuito linear, a resposta é a soma das respostas a cada fonte sozinha (fontes de tensão desligadas viram curto; de corrente, circuito aberto). Vale para tensões e correntes, **não** para potências.`,
        },
        {
          type: "formula",
          title: "Thévenin e Norton",
          text: r`Visto de dois terminais, todo circuito linear equivale a $V_{th}$ (tensão em aberto) em série com $R_{th}$ (resistência vista com as fontes independentes desligadas). Norton: $I_N=\frac{V_{th}}{R_{th}}$ em paralelo com $R_{th}$.`,
        },
        {
          type: "formula",
          title: "Máxima transferência de potência",
          text: r`Com $R_L=R_{th}$: $P_{max}=\frac{V_{th}^2}{4R_{th}}$, com rendimento de $50\%$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resistores de $2$, $3$ e $5$ Ω em série.`, r`Some.`, [r`$10$.`], r`$10$ Ω`),
      ex(r`$6$ Ω em paralelo com $3$ Ω.`, r`Produto sobre soma.`, [r`$\frac{18}{9}$.`], r`$2$ Ω`),
      ex(r`Enuncie a lei dos nós.`, r`Conservação de carga.`, [r`A soma das correntes num nó é zero.`], r`$\sum i=0$ em cada nó`),
      ex(r`Enuncie a lei das malhas.`, r`Conservação de energia.`, [r`A soma das tensões numa malha é zero.`], r`$\sum v=0$ em cada malha`),
      ex(r`Fórmula do divisor de tensão.`, r`Proporção.`, [r`$v_1=v\frac{R_1}{R_1+R_2}$.`], r`$v_1=v\,R_1/(R_1+R_2)$`),
    ],
    [
      ex(r`$12$ V em série com $2$ Ω e $4$ Ω. Corrente e tensão no de $4$ Ω?`, r`$R_{eq}=6$.`, [r`$i=2$ A; $4\cdot2$.`], r`$2$ A e $8$ V`),
      ex(r`$6$ A se dividem entre $3$ Ω e $6$ Ω em paralelo. Corrente no de $3$ Ω?`, r`$i_1=i\frac{R_2}{R_1+R_2}$.`, [r`$6\cdot\frac69$.`], r`$4$ A`),
      ex(r`$4$ Ω em série com ($6$ Ω $\parallel$ $3$ Ω).`, r`Paralelo primeiro.`, [r`$4+2$.`], r`$6$ Ω`),
      ex(r`$12$ V com $4$ Ω em série e $12$ Ω nos terminais. Thévenin?`, r`$V_{th}$ pelo divisor; $R_{th}=4\parallel12$.`, [r`$12\cdot\frac{12}{16}=9$ V; $\frac{48}{16}=3$ Ω.`], r`$V_{th}=9$ V e $R_{th}=3$ Ω`),
      ex(r`Potência máxima que esse circuito entrega a uma carga.`, r`$\frac{V_{th}^2}{4R_{th}}$.`, [r`$\frac{81}{12}$.`], r`$6{,}75$ W (com $R_L=3$ Ω)`),
    ],
    [
      ex(r`Resolva o exemplo da aula: $\frac{V-10}{2}+\frac V2=2$.`, r`Multiplique por $2$.`, [r`$2V-10=4$.`], r`$7$ V`),
      ex(r`Malhas: fonte de $10$ V, $R_1=2$ Ω só na malha 1, $R_2=4$ Ω comum, $R_3=4$ Ω só na malha 2. Correntes?`, r`$10=2I_1+4(I_1-I_2)$ e $0=4(I_2-I_1)+4I_2$.`, [r`$I_1=2I_2$; $10=8I_2$.`], r`$I_1=2{,}5$ A e $I_2=1{,}25$ A`),
      ex(r`Norton do circuito com $V_{th}=9$ V e $R_{th}=3$ Ω.`, r`$I_N=\frac{V_{th}}{R_{th}}$.`, [r`$3$ A.`], r`$3$ A em paralelo com $3$ Ω`),
      ex(r`Condição de equilíbrio da ponte de Wheatstone.`, r`Galvanômetro zero.`, [r`Razões iguais.`], r`$\frac{R_1}{R_2}=\frac{R_3}{R_x}$`),
      ex(r`Como desligar fontes na superposição?`, r`Tensão e corrente.`, [r`Fonte de tensão vira curto; de corrente, circuito aberto.`], r`Tensão em curto, corrente em aberto`),
    ],
    [
      ex(r`Ponte equilibrada com $R_1=100$, $R_2=200$, $R_3=150$ Ω. $R_x$?`, r`$R_x=R_3\frac{R_2}{R_1}$.`, [r`$150\cdot2$.`], r`$300$ Ω`),
      ex(r`Triângulo de três resistores de $30$ Ω. Estrela equivalente?`, r`$\frac{R_\Delta}{3}$.`, [r`$10$.`], r`Três de $10$ Ω`),
      ex(r`Um resistor de $5$ Ω recebe $1$ A de uma fonte e $0{,}5$ A de outra, no mesmo sentido. Potência?`, r`Some as correntes, não as potências.`, [r`$5\cdot1{,}5^2$.`], r`$11{,}25$ W (e não $6{,}25$ W)`),
      ex(r`Rendimento na máxima transferência de potência.`, r`Metade fica em $R_{th}$.`, [r`$50\%$.`], r`$50\%$`),
      ex(r`Como achar $R_{th}$ com fontes dependentes?`, r`Fonte de teste.`, [r`Desligue só as independentes, aplique $v_t$ e meça $i_t$: $R_{th}=\frac{v_t}{i_t}$. Ou $R_{th}=\frac{V_{oc}}{I_{sc}}$.`], r`Por fonte de teste ou $V_{oc}/I_{sc}$`),
    ],
  ],
  moreTopics: [],
};

export const transitorio: Lesson = {
  slug: "circuitos-em-regime-transitorio",
  title: "Circuitos em Regime Transitório",
  summary: "Capacitores e indutores, circuitos RC e RL de primeira ordem e circuitos RLC de segunda ordem.",
  goals: [
    "Usar as relações tensão-corrente de capacitores e indutores",
    "Achar condições iniciais e finais",
    "Resolver circuitos RC e RL de primeira ordem",
    "Classificar a resposta de circuitos RLC",
  ],
  sections: [
    {
      id: "elementos",
      title: "Capacitor e indutor",
      blocks: [
        {
          type: "list",
          items: [
            r`**Capacitor:** $i=C\frac{dv}{dt}$, energia $\frac12Cv^2$. A **tensão** não muda instantaneamente. Em CC, no regime, é um **circuito aberto**.`,
            r`**Indutor:** $v=L\frac{di}{dt}$, energia $\frac12Li^2$. A **corrente** não muda instantaneamente. Em CC, no regime, é um **curto-circuito**.`,
          ],
        },
        {
          type: "warning",
          text: r`Ao abrir bruscamente um circuito com indutor, $\frac{di}{dt}$ enorme gera uma sobretensão. Por isso relés e bobinas usam um diodo de roda livre.`,
        },
      ],
    },
    {
      id: "primeira-ordem",
      title: "Circuitos de primeira ordem",
      blocks: [
        {
          type: "formula",
          title: "Resposta geral",
          text: r`$$x(t)=x_\infty+\left(x_0-x_\infty\right)e^{-t/\tau},$$ com $\tau=RC$ ou $\tau=\frac{L}{R}$ ($R$ é a resistência vista pelo elemento). Depois de $\tau$, falta $36{,}8\%$; depois de $5\tau$, menos de $1\%$.`,
        },
        {
          type: "list",
          items: [
            r`Ache $x_0$ pelo circuito **antes** da chave (C aberto, L curto) e use a continuidade.`,
            r`Ache $x_\infty$ pelo circuito **depois**, em regime.`,
            r`Ache $\tau$ com as fontes desligadas.`,
          ],
        },
      ],
    },
    {
      id: "rlc",
      title: "Circuitos RLC",
      blocks: [
        {
          type: "formula",
          title: "Segunda ordem",
          text: r`$\omega_0=\frac{1}{\sqrt{LC}}$; amortecimento $\alpha=\frac{R}{2L}$ (série) ou $\frac{1}{2RC}$ (paralelo).`,
        },
        {
          type: "list",
          items: [
            r`$\alpha>\omega_0$: **superamortecido** (duas exponenciais).`,
            r`$\alpha=\omega_0$: **criticamente amortecido** (o mais rápido sem oscilar).`,
            r`$\alpha<\omega_0$: **subamortecido**, oscila com $\omega_d=\sqrt{\omega_0^2-\alpha^2}$.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Constante de tempo com $R=1$ kΩ e $C=1000$ μF.`, r`$RC$.`, [r`$10^3\cdot10^{-3}$.`], r`$1$ s`),
      ex(r`Constante de tempo de um RL.`, r`$L$ e $R$.`, [r`$\frac LR$.`], r`$\tau=L/R$`),
      ex(r`Em CC, no regime, como se comporta o capacitor?`, r`$i=Cdv/dt$.`, [r`$v$ constante, $i=0$.`], r`Circuito aberto`),
      ex(r`Que grandeza não muda instantaneamente no indutor?`, r`$v=Ldi/dt$.`, [r`A corrente.`], r`A corrente`),
      ex(r`Depois de quantas constantes de tempo o transitório praticamente acaba?`, r`Menos de $1\%$.`, [r`$5\tau$.`], r`$\approx5\tau$`),
    ],
    [
      ex(r`Capacitor de $100$ μF carrega por $1$ kΩ a partir de $10$ V. Tensão em $t=0{,}1$ s?`, r`$\tau=0{,}1$ s.`, [r`$10(1-e^{-1})$.`], r`$\approx6{,}32$ V`),
      ex(r`Energia num capacitor de $100$ μF a $10$ V.`, r`$\frac12Cv^2$.`, [r`$\frac12\cdot10^{-4}\cdot100$.`], r`$5$ mJ`),
      ex(r`RL com $L=2$ H, $R=4$ Ω e $12$ V. $\tau$ e corrente final?`, r`$\frac LR$; indutor vira curto.`, [r`$0{,}5$ s; $\frac{12}{4}$.`], r`$\tau=0{,}5$ s e $3$ A`),
      ex(r`Capacitor a $10$ V descarrega. Tensão após $2\tau$?`, r`$10e^{-2}$.`, [r`$\approx1{,}35$.`], r`$\approx1{,}35$ V`),
      ex(r`Energia no indutor de $2$ H com $3$ A.`, r`$\frac12Li^2$.`, [r`$\frac12\cdot2\cdot9$.`], r`$9$ J`),
    ],
    [
      ex(r`$12$ V em série com $2$ Ω e $4$ Ω, capacitor ($0{,}5$ F) em paralelo com o de $4$ Ω. Em $t=0$ a fonte e o de $2$ Ω são desligados. $v(t)$?`, r`$v_0$ pelo divisor; descarga pelo de $4$ Ω.`, [r`$v_0=8$ V; $\tau=4\cdot0{,}5=2$ s.`], r`$v(t)=8e^{-t/2}$ V`),
      ex(r`RLC série com $R=4$ Ω, $L=1$ H, $C=0{,}25$ F. Tipo de resposta?`, r`$\alpha=\frac R{2L}$, $\omega_0=\frac1{\sqrt{LC}}$.`, [r`$\alpha=2$ e $\omega_0=2$.`], r`Criticamente amortecido`),
      ex(r`Quanto tempo para chegar a $99\%$ do valor final?`, r`$e^{-t/\tau}=0{,}01$.`, [r`$t=\tau\ln100$.`], r`$\approx4{,}6\tau$`),
      ex(r`Corrente no capacitor logo após ligar uma fonte de $10$ V por $1$ kΩ (capacitor descarregado).`, r`$v_C(0^+)=0$.`, [r`Toda a tensão no resistor.`], r`$10$ mA`),
      ex(r`Para que serve o diodo em paralelo com uma bobina de relé?`, r`Sobretensão.`, [r`Dá caminho à corrente do indutor quando a chave abre, evitando o pico de tensão.`], r`Proteção contra sobretensão`),
    ],
    [
      ex(r`RLC série com $R=2$ Ω, $L=1$ H, $C=0{,}25$ F. Tipo e frequência de oscilação?`, r`$\alpha=1$, $\omega_0=2$.`, [r`$\omega_d=\sqrt{4-1}$.`], r`Subamortecido, $\omega_d=\sqrt3$ rad/s`),
      ex(r`Carga a $10$ V com $\tau=0{,}1$ s. Quando chega a $5$ V?`, r`$1-e^{-t/\tau}=0{,}5$.`, [r`$t=\tau\ln2$.`], r`$\approx0{,}069$ s`),
      ex(r`Ao carregar um capacitor por um resistor a partir de uma fonte $V$, quanta energia o resistor dissipa?`, r`Fonte entrega $CV^2$.`, [r`Metade fica no capacitor.`], r`$\frac12CV^2$ (igual à armazenada)`),
      ex(r`Amortecimento de um RLC paralelo.`, r`Fórmula.`, [r`$\frac{1}{2RC}$.`], r`$\alpha=1/(2RC)$`),
      ex(r`Que $R$ torna crítico um RLC série com $L=1$ H e $C=0{,}25$ F?`, r`$\frac{R}{2L}=\omega_0=2$.`, [r`$R=4$.`], r`$4$ Ω`),
    ],
  ],
  moreTopics: [],
};
