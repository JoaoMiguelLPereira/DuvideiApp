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
      title: "Grandezas básicas e convenção passiva",
      blocks: [
        {
          type: "text",
          text: r`Antes de calcular qualquer resistor ou circuito, você precisa ter nitidez sobre cinco grandezas que sempre aparecem juntas: **carga**, **corrente**, **tensão**, **potência** e **energia**. Elas respondem a perguntas diferentes sobre o mesmo circuito — quanto passa, o que empurra e quanto trabalho é feito.`,
        },
        {
          type: "intuition",
          title: "Analogia hidráulica para nunca mais confundir",
          text: r`Imagine água correndo por uma tubulação fechada. A **carga elétrica ($q$)** é a quantidade de água (medida em coulombs, C). A **corrente ($i$)** é a vazão, ou seja, quanta carga atravessa uma seção do fio por segundo. A **tensão ($v$)** é o desnível ou diferença de pressão entre dois pontos: é ela que dá energia para a carga se mover.`,
        },
        {
          type: "list",
          items: [
            r`**Carga ($q$, em C):** cada elétron tem módulo de carga $e = 1{,}6\times 10^{-19}$ C. Portanto, $1$ C reúne $\dfrac{1}{1{,}6\times 10^{-19}} = 6{,}25\times 10^{18}$ elétrons.`,
            r`**Corrente ($i$, em A):** taxa de variação da carga no tempo, $i = \dfrac{dq}{dt}$ ($1\text{ A} = 1\text{ C/s}$). Se a corrente for constante, $q = i\cdot t$.`,
            r`**Tensão ($v$, em V):** diferença de potencial entre dois pontos, isto é, energia por unidade de carga ($1\text{ V} = 1\text{ J/C}$).`,
          ],
        },
        {
          type: "formula",
          title: "Potência e energia elétrica",
          text: r`$$p = v\,i \quad (\text{em W = J/s}), \qquad W = P\cdot t.$$ A potência mede a rapidez com que a energia é entregue ou consumida. Na conta de luz, mede-se energia em quilowatt-hora: $1\text{ kWh} = 1000\text{ W}\times 3600\text{ s} = 3{,}6\text{ MJ}$, e o custo é simplesmente $\text{energia (kWh)} \times \text{tarifa}$.`,
        },
        {
          type: "text",
          text: r`Para saber se um componente está **consumindo** energia (como um resistor) ou **fornecendo** energia ao circuito (como uma bateria carregada), usamos a **convenção passiva de sinais**: adotamos como referência a corrente $i$ **entrando pelo terminal $+$** da tensão $v$.`,
        },
        {
          type: "compare",
          title: "Na convenção passiva (corrente entrando no terminal +)",
          left: {
            label: "p = v·i > 0 (Absorve potência)",
            tone: "neutral",
            items: [
              r`A carga entra no potencial maior ($+$) e sai no menor ($-$), entregando energia ao elemento.`,
              r`É o comportamento típico de resistores, lâmpadas e motores em operação.`,
            ],
          },
          right: {
            label: "p = v·i < 0 (Fornece potência)",
            tone: "good",
            items: [
              r`Na prática, a corrente está **saindo** pelo terminal $+$ (ou a tensão tem sinal oposto).`,
              r`Significa que o elemento está injetando energia no restante do circuito (ex.: bateria ou gerador).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Energia, conta de luz e convenção passiva",
          open: true,
          statement: r`Um chuveiro de $5{,}5$ kW funciona $30$ minutos por dia durante $30$ dias, com tarifa de $0{,}80$ reais por kWh. Qual o consumo mensal e o custo? Além disso, se um elemento tem $v = 10$ V e uma corrente de $2$ A entra pelo terminal $+$, ele absorve ou fornece potência?`,
          understand: r`Para a conta de luz, convertemos o tempo total para horas e multiplicamos pela potência em kW. Para o segundo item, aplicamos diretamente $p = v\,i$ respeitando a convenção passiva.`,
          steps: [
            r`**Calcule o tempo total em horas:** $30$ min equivalem a $0{,}5$ h por dia. Em $30$ dias, temos $t = 0{,}5\times 30 = 15$ h.`,
            r`**Calcule a energia em kWh:** multiplicando potência em kW pelo tempo em horas, $$W = P\cdot t = 5{,}5\text{ kW}\times 15\text{ h} = 82{,}5\text{ kWh}.$$`,
            r`**Calcule o custo:** $\text{custo} = 82{,}5 \times 0{,}80 = 66$ reais.`,
            r`**Verifique a convenção passiva:** como a corrente de $+2$ A **entra pelo terminal $+$** com $v = +10$ V, temos $p = v\,i = 10\cdot 2 = +20$ W $> 0$. Logo, o elemento **absorve** $20$ W.`,
          ],
          answer: r`$82{,}5$ kWh, custo de $66$ reais; o elemento absorve $20$ W.`,
          takeaway: r`Para energia na conta de luz, deixe a potência em **kW** e o tempo em **h**: o produto já sai direto em **kWh**.`,
        },
        {
          type: "checkpoint",
          question: r`Um componente tem tensão $v = 12$ V marcada com $+$ em cima e $-$ embaixo, e uma corrente de $3$ A **sai** pelo terminal $+$. Esse componente está:`,
          options: [
            {
              label: r`Absorvendo $36$ W`,
              feedback: r`Cuidado! Na convenção passiva, $p = v\,i$ usa a corrente que **entra** no terminal $+$. Como $3$ A estão **saindo** do $+$, a corrente que entra vale $i = -3$ A.`,
            },
            {
              label: r`Fornecendo $36$ W ao circuito`,
              correct: true,
              feedback: r`Exato! Se $3$ A saem pelo terminal $+$, a corrente que entra pelo $+$ é $i = -3$ A. Logo $p = 12\cdot(-3) = -36$ W, indicando que ele fornece $36$ W.`,
            },
          ],
        },
      ],
    },
    {
      id: "ohm",
      title: "Lei de Ohm, potência dissipada e resistividade",
      blocks: [
        {
          type: "text",
          text: r`Nos resistores, a tensão aplicada e a corrente que atravessa o material são diretamente proporcionais. Essa relação simples permite descobrir qualquer uma das grandezas conhecendo as outras duas — e também calcular quanto calor o componente dissipa.`,
        },
        {
          type: "formula",
          title: "Lei de Ohm e potência no resistor",
          text: r`$$v = R\,i, \qquad p = v\,i = R\,i^2 = \frac{v^2}{R}.$$ Aqui $R$ é a resistência elétrica, medida em ohms (Ω). As três expressões para a potência são equivalentes, mas cada uma brilha num contexto: use $R\,i^2$ quando a **corrente** é conhecida (como em fios ou elementos em série) e $\dfrac{v^2}{R}$ quando a **tensão** é fixa (como aparelhos ligados na tomada).`,
        },
        {
          type: "warning",
          text: r`A potência depende do **quadrado** da tensão e da corrente! Se você reduz a tensão à metade no mesmo resistor, a potência cai para $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ (e não metade). Da mesma forma, como as perdas num cabo valem $R\,i^2$, aparelhos potentes puxam muita corrente e precisam de fios mais grossos (menor $R$) para não superaquecer.`,
        },
        {
          type: "text",
          text: r`Mas o que define a resistência $R$ de um fio antes mesmo de ligá-lo na tomada? Ela depende do material (resistividade $\rho$), do comprimento $L$, da área de corte $A$ e da temperatura.`,
        },
        {
          type: "formula",
          title: "Segunda Lei de Ohm (resistividade) e temperatura",
          text: r`$$R = \frac{\rho\,L}{A}, \qquad R = R_0\,(1 + \alpha\,\Delta T).$$ Para o cobre, $\rho \approx 1{,}7\times 10^{-8}$ Ω·m e $\alpha \approx 0{,}0039$/°C. O comprimento $L$ entra em metros e a área $A$ em $\text{m}^2$ (lembre que $1\text{ mm}^2 = 10^{-6}\text{ m}^2$).`,
        },
        {
          type: "intuition",
          title: "Por que L está em cima e A está embaixo?",
          text: r`Pense num corredor cheio de gente: quanto **mais comprido** o corredor ($L$ maior), mais difícil atravessar — a resistência sobe. Quanto **mais largo** o corredor ($A$ maior), mais gente passa lado a lado — a resistência cai. E num fio cilíndrico de diâmetro $d$, a área é $A = \pi d^2/4 \propto d^2$: cortar o diâmetro pela metade reduz a área a $\frac{1}{4}$ e multiplica a resistência por **$4$**!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Resistência de um fio de cobre e efeito térmico",
          open: true,
          statement: r`Um fio de cobre ($\rho = 1{,}7\times 10^{-8}$ Ω·m, $\alpha = 0{,}0039$/°C) tem $100$ m de comprimento e seção transversal de $1\text{ mm}^2$. Calcule sua resistência à temperatura ambiente e o aumento percentual de resistência se ele aquecer $50$ °C.`,
          understand: r`O ponto que mais derruba nessa conta é a conversão de $\text{mm}^2$ para $\text{m}^2$: como $1\text{ mm} = 10^{-3}\text{ m}$, então $1\text{ mm}^2 = (10^{-3}\text{ m})^2 = 10^{-6}\text{ m}^2$. Depois, aplicamos $R = R_0(1+\alpha\Delta T)$.`,
          steps: [
            r`**Converta a área para $\text{m}^2$:** $A = 1\text{ mm}^2 = 10^{-6}\text{ m}^2$.`,
            r`**Calcule a resistência inicial $R_0$:** $$R_0 = \frac{\rho\,L}{A} = \frac{1{,}7\times 10^{-8}\cdot 100}{10^{-6}} = \frac{1{,}7\times 10^{-6}}{10^{-6}} = 1{,}7\,\Omega.$$`,
            r`**Calcule o fator térmico $1 + \alpha\,\Delta T$:** $$\alpha\,\Delta T = 0{,}0039\cdot 50 = 0{,}195.$$ Logo, $R = R_0(1 + 0{,}195) = 1{,}195\,R_0$, o que representa um aumento de $19{,}5\%$.`,
          ],
          answer: r`$R_0 = 1{,}7$ Ω; aquecendo $50$ °C, a resistência aumenta cerca de $19{,}5\%$.`,
          pitfalls: [
            r`Usar $1\text{ mm}^2 = 10^{-3}\text{ m}^2$ em vez de $10^{-6}\text{ m}^2$ (erro de fator $1000$!).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se substituirmos um fio por outro do mesmo material e mesmo comprimento, mas com **metade do diâmetro**, a nova resistência será:`,
          options: [
            {
              label: r`O dobro ($2R$)`,
              feedback: r`Atenção: a resistência é inversamente proporcional à **área**, e não ao diâmetro! Como $A = \pi d^2/4$, o diâmetro entra ao quadrado.`,
            },
            {
              label: r`$4$ vezes maior ($4R$)`,
              correct: true,
              feedback: r`Perfeito! Com metade do diâmetro, a área cai para $(1/2)^2 = 1/4$ do valor original. Como $R \propto 1/A$, a resistência fica $4$ vezes maior.`,
            },
            {
              label: r`A metade ($R/2$)`,
              feedback: r`Fio mais fino dificulta mais a passagem da corrente, então a resistência aumenta — e, pela área $A \propto d^2$, aumenta $4$ vezes.`,
            },
          ],
        },
      ],
    },
    {
      id: "fontes",
      title: "Fontes ideais, fontes reais e rendimento",
      blocks: [
        {
          type: "text",
          text: r`Em circuitos desenhados no papel, começamos supondo que as fontes são perfeitas. Mas qualquer bateria real esquenta por dentro e perde tensão quando você exige muita corrente dela (como o farol do carro dando uma leve enfraquecida na hora da partida).`,
        },
        {
          type: "compare",
          title: "Fonte ideal vs. Fonte real",
          left: {
            label: "Modelos ideais",
            tone: "neutral",
            items: [
              r`**Fonte de tensão ideal:** mantém exatamente a mesma tensão $E$ nos terminais para qualquer corrente que o circuito pedir.`,
              r`**Fonte de corrente ideal:** entrega exatamente a mesma corrente $I_s$ qualquer que seja a tensão nos terminais.`,
            ],
          },
          right: {
            label: "Bateria / fonte real",
            tone: "good",
            items: [
              r`Modelada como uma fonte de tensão ideal $E$ (força eletromotriz) em **série** com uma resistência interna $r$.`,
              r`Quando há corrente $i$, parte da tensão fica "presa" dentro da bateria ($r\,i$), reduzindo a tensão externa.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Tensão terminal, rendimento e capacidade",
          text: r`$$V = E - r\,i, \qquad \eta = \frac{P_s}{P_e}.$$ Aqui $V$ é a tensão medida nos terminais externos quando sai uma corrente $i$, e $\eta$ é o rendimento (razão entre a potência útil entregue $P_s$ e a potência total fornecida $P_e$). Em baterias, a capacidade vem em $\text{Ah}$ (ampère-hora), dando a energia armazenada em $\text{Wh}$ por $E \times (\text{capacidade em Ah})$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Bateria real alimentando uma carga",
          open: true,
          statement: r`Uma bateria de $E = 12$ V com resistência interna $r = 0{,}5$ Ω é ligada a um resistor de carga $R = 5{,}5$ Ω. Calcule a corrente no circuito, a tensão nos terminais da bateria e o rendimento dessa transferência.`,
          understand: r`A resistência interna $r$ está em série com a carga $R$, formando uma única malha com a fonte ideal $E$. Primeiro achamos a corrente total; depois subtraímos a queda interna $r\,i$ para achar $V$ nos terminais.`,
          steps: [
            r`**Calcule a resistência total e a corrente:** como $r$ e $R$ estão em série, $R_{\text{total}} = r + R = 0{,}5 + 5{,}5 = 6$ Ω. Pela Lei de Ohm, $$i = \frac{E}{r + R} = \frac{12}{6} = 2\text{ A}.$$`,
            r`**Ache a tensão nos terminais:** descontando a queda na resistência interna, $$V = E - r\,i = 12 - 0{,}5\cdot 2 = 11\text{ V}.$$ (Você também pode conferir pela carga: $V = R\,i = 5{,}5\cdot 2 = 11$ V.)`,
            r`**Calcule o rendimento:** a fonte ideal gera $P_e = E\,i = 12\cdot 2 = 24$ W, e a carga recebe $P_s = V\,i = 11\cdot 2 = 22$ W. Logo, $$\eta = \frac{P_s}{P_e} = \frac{22}{24} \approx 0{,}917 = 91{,}7\%.$$`,
          ],
          answer: r`$i = 2$ A, $V = 11$ V e rendimento $\eta \approx 91{,}7\%$.`,
          takeaway: r`Quanto menor a resistência da carga $R$ em relação a $r$, maior a corrente e maior a queda $r\,i$ nos terminais da bateria.`,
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
      title: "Associações, divisores e ponte de Wheatstone",
      blocks: [
        {
          type: "text",
          text: r`Resolver um circuito não significa montar sistemas enormes logo de cara. Sempre que você reconhecer resistores em **série** ou em **paralelo**, consegue simplificar a rede em segundos e usar os atalhos de **divisor de tensão** e **divisor de corrente**.`,
        },
        {
          type: "intuition",
          title: "Mesma corrente (série) vs. mesma tensão (paralelo)",
          text: r`Em **série**, não há bifurcação: a mesma corrente atravessa todos os resistores, mas a tensão total vai sendo "gasta" em cada um. Em **paralelo**, todos os ramos estão ligados nos mesmos dois nós: todos têm exatamente a mesma tensão, e a corrente total se divide entre os caminhos (passando mais corrente por onde a resistência é menor).`,
        },
        {
          type: "formula",
          title: "Associações série, paralelo e Y-Δ",
          text: r`**Série:** $$R_{\text{eq}} = R_1 + R_2 + \dots$$ **Paralelo:** $$\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$$ Para apenas dois resistores em paralelo, vale o atalho "produto sobre soma": $R_1 \parallel R_2 = \dfrac{R_1 R_2}{R_1 + R_2}$. Quando três resistores iguais formam um triângulo ($\Delta$), a estrela ($\text{Y}$) equivalente tem três resistores de $R_Y = \dfrac{R_\Delta}{3}$.`,
        },
        {
          type: "formula",
          title: "Divisor de tensão, divisor de corrente e ponte de Wheatstone",
          text: r`**Divisor de tensão (série):** $$v_1 = v\,\frac{R_1}{R_1+R_2}$$ **Divisor de corrente (paralelo):** $$i_1 = i\,\frac{R_2}{R_1+R_2}$$ Na **ponte de Wheatstone** (quatro resistores em losango com um ramo detector no meio), o equilíbrio ocorre quando a tensão no meio é zero: $\dfrac{R_1}{R_2} = \dfrac{R_3}{R_x}$.`,
        },
        {
          type: "warning",
          text: r`Atenção ao numerador trocado no divisor de corrente! Para achar $i_1$ (a corrente em $R_1$), vai **$R_2$** no numerador: quanto menor $R_1$ em comparação com $R_2$, maior a fração de corrente que escolhe o ramo $1$. Além disso, a fórmula "produto sobre soma" $\frac{R_1R_2}{R_1+R_2}$ só vale para **dois** resistores; para três ou mais, use $\frac{1}{R_{\text{eq}}} = \sum \frac{1}{R_k}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Circuito misto e divisor de corrente",
          open: true,
          statement: r`Uma fonte de $12$ V alimenta um resistor de $4$ Ω em série com a associação em paralelo de $6$ Ω e $3$ Ω. Calcule a resistência equivalente, a corrente total da fonte e a corrente que passa pelo resistor de $3$ Ω.`,
          understand: r`Simplificamos de dentro para fora: primeiro resolvemos o paralelo $6\parallel 3$, depois somamos com o resistor de $4$ Ω em série. Com a corrente total em mãos, aplicamos o divisor de corrente no bloco paralelo.`,
          steps: [
            r`**Resolva o paralelo primeiro:** usando produto sobre soma, $$R_p = 6\parallel 3 = \frac{6\cdot 3}{6+3} = \frac{18}{9} = 2\,\Omega.$$`,
            r`**Some com o resistor em série:** $R_{\text{eq}} = 4 + R_p = 4 + 2 = 6$ Ω.`,
            r`**Calcule a corrente total da fonte:** $i_{\text{total}} = \dfrac{12}{6} = 2$ A.`,
            r`**Aplique o divisor de corrente** no paralelo ($R_1 = 3$ Ω, $R_2 = 6$ Ω): para achar a corrente em $3$ Ω, colocamos o outro resistor ($6$ Ω) no numerador: $$i_{3\,\Omega} = 2\cdot\frac{6}{3+6} = 2\cdot\frac{6}{9} = \frac{4}{3}\text{ A} \approx 1{,}33\text{ A}.$$ (Os $0{,}67$ A restantes passam pelo de $6$ Ω — faz sentido, pois o ramo de $3$ Ω tem metade da resistência e leva o dobro da corrente!)`,
          ],
          answer: r`$R_{\text{eq}} = 6$ Ω, $i_{\text{total}} = 2$ A e $i_{3\,\Omega} = \frac{4}{3}$ A.`,
        },
        {
          type: "checkpoint",
          question: r`Uma corrente total de $6$ A entra em dois resistores em paralelo: $R_1 = 3$ Ω e $R_2 = 6$ Ω. Quanto passa pelo resistor de $3$ Ω?`,
          options: [
            {
              label: r`$2$ A`,
              feedback: r`Você colocou $R_1 = 3$ Ω no numerador! Lembre que a corrente prefere o caminho mais fácil (menor resistência): $2$ A é a corrente que vai para o resistor de $6$ Ω.`,
            },
            {
              label: r`$4$ A`,
              correct: true,
              feedback: r`Isso! Pelo divisor de corrente, $i_1 = 6\cdot\dfrac{6}{3+6} = 4$ A. Como $3$ Ω é a metade de $6$ Ω, ele recebe o dobro da corrente ($4$ A contra $2$ A).`,
            },
          ],
        },
      ],
    },
    {
      id: "kirchhoff",
      title: "Leis de Kirchhoff, análise nodal e de malhas",
      blocks: [
        {
          type: "text",
          text: r`Quando o circuito tem múltiplas fontes em ramos diferentes ou pontes desequilibradas, associações em série e paralelo não bastam. Nessa hora usamos dois métodos sistemáticos baseados nas **Leis de Kirchhoff**, que funcionam para qualquer circuito.`,
        },
        {
          type: "formula",
          title: "Leis de Kirchhoff (LKC e LKT)",
          text: r`**Lei dos Nós (LKC):** $$\sum i_{\text{saindo}} = 0$$ **Lei das Malhas (LKT):** $$\sum v = 0$$ A **LKC** expressa conservação de carga (toda corrente que entra num nó precisa sair). A **LKT** expressa conservação de energia (somando subidas e quedas de tensão numa volta fechada, o saldo é zero).`,
        },
        {
          type: "recipe",
          title: "Como aplicar Análise Nodal (encontrando tensões dos nós)",
          steps: [
            r`Escolha um nó como **referência (terra, $0$ V)** — em geral, o nó com mais ligações ou o negativo das fontes.`,
            r`Dê nomes às tensões desconhecidas dos outros nós ($V_A, V_B, \dots$) em relação à referência.`,
            r`Em cada nó não-referência, escreva a LKC somando as correntes que **saem** do nó pelos resistores usando $i = \dfrac{V_{\text{atual}} - V_{\text{vizinho}}}{R}$. Se uma fonte de corrente injeta $I_s$ no nó, ela entra com $-I_s$ do lado que sai (ou $+I_s$ do outro lado da igualdade).`,
          ],
        },
        {
          type: "recipe",
          title: "Como aplicar Análise de Malhas (encontrando correntes de malha)",
          steps: [
            r`Em circuitos planos, atribua uma corrente circulante ($I_1, I_2, \dots$) no sentido horário para cada janela (malha simples).`,
            r`Percorra cada malha aplicando a LKT: fontes que levam de $-$ para $+$ somam tensão; resistores dão queda de tensão $R\cdot i$.`,
            r`Num resistor **compartilhado** entre as malhas $1$ e $2$, ao escrever a equação da malha $1$, a corrente líquida no sentido de $I_1$ é $(I_1 - I_2)$ — e na malha $2$ é $(I_2 - I_1)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Análise nodal passo a passo",
          open: true,
          statement: r`Uma fonte de $10$ V está ligada por um resistor de $2$ Ω ao nó $A$. Do nó $A$ para o terra há outro resistor de $2$ Ω, e uma fonte de corrente injeta $2$ A diretamente no nó $A$. Calcule a tensão $V_A$.`,
          understand: r`Como temos apenas um nó desconhecido ($A$) e uma fonte de corrente chegando nele, a **análise nodal** resolve o problema com uma única equação.`,
          steps: [
            r`**Escreva as correntes que saem de $A$ pelos resistores:** pelo resistor à esquerda (ligado à fonte de $10$ V), sai $\dfrac{V_A - 10}{2}$; pelo resistor até o terra ($0$ V), sai $\dfrac{V_A - 0}{2} = \dfrac{V_A}{2}$.`,
            r`**Aplique LKC em $A$** (soma do que sai pelos resistores igual ao que a fonte injeta no nó): $$\frac{V_A - 10}{2} + \frac{V_A}{2} = 2.$$`,
            r`**Elimine o denominador** multiplicando os dois lados por $2$: $$(V_A - 10) + V_A = 4 \implies 2V_A - 10 = 4 \implies 2V_A = 14.$$`,
          ],
          answer: r`$V_A = 7$ V`,
          pitfalls: [
            r`Escrever $\frac{10 - V_A}{2}$ em vez de $\frac{V_A - 10}{2}$ ao somar correntes que *saem* de $A$ — mantenha sempre $V_{\text{atual}} - V_{\text{vizinho}}$ para nunca trocar o sinal.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Análise de malhas com resistor compartilhado",
          open: true,
          statement: r`Na malha $1$, uma fonte de $10$ V alimenta $R_1 = 2$ Ω (só na malha $1$) e $R_2 = 4$ Ω (compartilhado com a malha $2$). Na malha $2$, além de $R_2 = 4$ Ω, há apenas $R_3 = 4$ Ω. Calcule $I_1$ e $I_2$ (no sentido horário).`,
          understand: r`São duas malhas com correntes $I_1$ e $I_2$ no sentido horário. No resistor central $R_2$, a corrente que desce vale $I_1 - I_2$ (vista da malha $1$) e a que sobe vale $I_2 - I_1$ (vista da malha $2$).`,
          steps: [
            r`**Escreva LKT na malha 1** (subindo pela fonte de $10$ V e caindo nos resistores): $$10 = 2I_1 + 4(I_1 - I_2) \implies 6I_1 - 4I_2 = 10.$$`,
            r`**Escreva LKT na malha 2** (sem fontes, só quedas nos resistores): $$0 = 4(I_2 - I_1) + 4I_2 \implies 8I_2 - 4I_1 = 0 \implies I_1 = 2I_2.$$`,
            r`**Substitua $I_1 = 2I_2$ na primeira equação:** $$6(2I_2) - 4I_2 = 10 \implies 8I_2 = 10 \implies I_2 = 1{,}25\text{ A}, \qquad I_1 = 2\cdot 1{,}25 = 2{,}5\text{ A}.$$`,
          ],
          answer: r`$I_1 = 2{,}5$ A e $I_2 = 1{,}25$ A`,
          takeaway: r`Na malha $k$, os resistores da própria malha entram positivos multiplicando $I_k$, e o resistor compartilhado entra subtraindo a corrente da malha vizinha.`,
        },
      ],
    },
    {
      id: "thevenin",
      title: "Superposição, Thévenin, Norton e máxima potência",
      blocks: [
        {
          type: "text",
          text: r`Se você quiser testar diferentes resistores de carga na saída de um circuito complexo, não precisa recalcular tudo a cada troca. Os teoremas de circuitos lineares permitem decompor fontes ou resumir todo o circuito a apenas **dois componentes**.`,
        },
        {
          type: "text",
          text: r`**Teorema da Superposição:** num circuito linear com várias fontes independentes, qualquer tensão ou corrente é a soma das respostas obtidas considerando **uma fonte por vez** e desligando as outras. Para desligar uma fonte independente: **fonte de tensão vira curto-circuito** ($v = 0$) e **fonte de corrente vira circuito aberto** ($i = 0$).`,
        },
        {
          type: "warning",
          text: r`A superposição vale para **tensões e correntes**, mas **NUNCA para potências**! Como $p = R\,i^2$ é quadrática, $(i_1 + i_2)^2 \ne i_1^2 + i_2^2$. Sempre some as correntes (ou tensões) primeiro e calcule a potência só no final.`,
        },
        {
          type: "formula",
          title: "Equivalentes de Thévenin e de Norton",
          text: r`Visto por dois terminais $A$ e $B$, qualquer circuito linear equivale a uma fonte de tensão $V_{\text{th}}$ em **série** com $R_{\text{th}}$ (**Thévenin**) ou a uma fonte de corrente $I_N$ em **paralelo** com $R_{\text{th}}$ (**Norton**): $$V_{\text{th}} = V_{\text{oc}}, \qquad I_N = \frac{V_{\text{th}}}{R_{\text{th}}} = I_{\text{sc}}.$$ Aqui $V_{\text{oc}}$ é a tensão nos terminais em **circuito aberto** e $I_{\text{sc}}$ é a corrente ao fechar os terminais em **curto-circuito**.`,
        },
        {
          type: "recipe",
          title: "Como calcular R_th em qualquer caso",
          steps: [
            r`**Só fontes independentes:** desligue todas as fontes independentes (tensão em curto, corrente em aberto) e calcule a resistência equivalente vista pelos terminais $A$ e $B$.`,
            r`**Com fontes dependentes (controladas):** você **não** pode desligar fontes dependentes! Desligue apenas as independentes, aplique uma fonte de teste $v_t$ nos terminais e calcule $i_t$ para obter $R_{\text{th}} = \dfrac{v_t}{i_t}$ (ou calcule $V_{\text{oc}}$ e $I_{\text{sc}}$ e faça $R_{\text{th}} = \dfrac{V_{\text{oc}}}{I_{\text{sc}}}$).`,
          ],
        },
        {
          type: "formula",
          title: "Máxima transferência de potência",
          text: r`Ao ligar uma carga $R_L$ aos terminais de um circuito equivalente $(V_{\text{th}}, R_{\text{th}})$, a potência entregue à carga é máxima quando **$R_L = R_{\text{th}}$**: $$P_{\max} = \frac{V_{\text{th}}^2}{4R_{\text{th}}}.$$ Nesse ponto, exatamente metade da potência se dissipa na resistência interna $R_{\text{th}}$, logo o rendimento é de **$50\%$**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Thévenin, Norton e potência máxima",
          open: true,
          statement: r`Uma fonte de $12$ V está em série com um resistor de $4$ Ω, ligado a um resistor de $12$ Ω em paralelo com os terminais de saída $A$-$B$. Ache os equivalentes de Thévenin e Norton e a potência máxima que esse circuito entrega a uma carga $R_L$.`,
          understand: r`Para $V_{\text{th}}$, deixamos $A$-$B$ abertos e lemos a tensão no resistor de $12$ Ω por divisor de tensão. Para $R_{\text{th}}$, transformamos a fonte de $12$ V num curto e olhamos pelos terminais $A$-$B$.`,
          steps: [
            r`**Calcule $V_{\text{th}}$ (terminais abertos):** com $A$-$B$ abertos, os resistores de $4$ Ω e $12$ Ω formam um divisor de tensão simples: $$V_{\text{th}} = 12\cdot\frac{12}{4+12} = 12\cdot\frac{12}{16} = 9\text{ V}.$$`,
            r`**Calcule $R_{\text{th}}$:** desligando a fonte de $12$ V (ela vira um curto-circuito para o terra), o resistor de $4$ Ω fica em paralelo com o de $12$ Ω vistos de $A$-$B$: $$R_{\text{th}} = 4\parallel 12 = \frac{4\cdot 12}{4+12} = \frac{48}{16} = 3\,\Omega.$$`,
            r`**Converta para Norton:** $I_N = \dfrac{V_{\text{th}}}{R_{\text{th}}} = \dfrac{9}{3} = 3$ A, em paralelo com $R_{\text{th}} = 3$ Ω.`,
            r`**Ache a potência máxima na carga:** ocorre para $R_L = R_{\text{th}} = 3$ Ω e vale $$P_{\max} = \frac{V_{\text{th}}^2}{4R_{\text{th}}} = \frac{9^2}{4\cdot 3} = \frac{81}{12} = 6{,}75\text{ W}.$$`,
          ],
          answer: r`Thévenin: $9$ V em série com $3$ Ω; Norton: $3$ A em paralelo com $3$ Ω; $P_{\max} = 6{,}75$ W.`,
        },
        {
          type: "checkpoint",
          question: r`Num resistor de $5$ Ω, a fonte A sozinha produz $1$ A para a direita, e a fonte B sozinha produz $0{,}5$ A também para a direita. Qual a potência dissipada no resistor quando as duas fontes atuam juntas?`,
          options: [
            {
              label: r`$6{,}25$ W (somando $5\cdot 1^2 + 5\cdot 0{,}5^2$)`,
              feedback: r`Armadilha clássica! Você aplicou superposição diretamente nas potências, o que é proibido porque potência é quadrática na corrente ($R\,i^2$).`,
            },
            {
              label: r`$11{,}25$ W (somando as correntes primeiro: $5\cdot 1{,}5^2$)`,
              correct: true,
              feedback: r`Perfeito! A superposição soma as **correntes** ($1 + 0{,}5 = 1{,}5$ A), e só então calculamos a potência total: $p = 5\cdot (1{,}5)^2 = 11{,}25$ W.`,
            },
          ],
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
      title: "Capacitor e indutor: por que existe o transitório",
      blocks: [
        {
          type: "text",
          text: r`Num circuito apenas com resistores, se você liga ou desliga uma chave, todas as tensões e correntes mudam na mesma hora. Já **capacitores** e **indutores** armazenam energia (no campo elétrico e no campo magnético), e energia armazenada não pode saltar instantaneamente de valor — essa transição suave entre um estado e outro é o **regime transitório**.`,
        },
        {
          type: "formula",
          title: "Relações fundamentais de capacitor e indutor",
          text: r`$$\text{Capacitor: } i_C = C\frac{dv_C}{dt}, \quad W_C = \frac{1}{2}Cv_C^2 \qquad \text{Indutor: } v_L = L\frac{di_L}{dt}, \quad W_L = \frac{1}{2}Li_L^2$$ Como a energia depende de $v_C^2$ no capacitor e de $i_L^2$ no indutor, uma mudança instantânea exigiria derivada infinita (corrente ou tensão infinita). Por isso, **a tensão no capacitor** e **a corrente no indutor** são sempre contínuas através de um chaveamento ($0^- \to 0^+$).`,
        },
        {
          type: "compare",
          title: "Capacitor vs. Indutor em circuitos CC",
          left: {
            label: "Capacitor (C, em farads F)",
            tone: "neutral",
            items: [
              r`**Não muda instantaneamente:** a tensão $v_C$ ($v_C(0^+) = v_C(0^-)$).`,
              r`A corrente $i_C$ *pode* saltar de repente quando uma chave muda.`,
              r`**Em regime permanente CC** ($v_C$ constante $\Rightarrow dv_C/dt = 0$): $i_C = 0$, logo se comporta como **circuito aberto**.`,
            ],
          },
          right: {
            label: "Indutor (L, em henrys H)",
            tone: "neutral",
            items: [
              r`**Não muda instantaneamente:** a corrente $i_L$ ($i_L(0^+) = i_L(0^-)$).`,
              r`A tensão $v_L$ *pode* saltar de repente quando uma chave muda.`,
              r`**Em regime permanente CC** ($i_L$ constante $\Rightarrow di_L/dt = 0$): $v_L = 0$, logo se comporta como **curto-circuito**.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Ao abrir bruscamente um circuito com corrente passando por um indutor, a corrente tenta cair a zero num tempo minúsculo, gerando um $\frac{di}{dt}$ enorme — e portanto uma **sobretensão** gigantesca ($v_L = L\,di/dt$) capaz de soltar faísca e queimar chaves ou transistores. Por isso bobinas de relés e motores usam um **diodo de roda livre** em paralelo, oferecendo um caminho fechado seguro para a corrente descarregar.`,
        },
        {
          type: "checkpoint",
          question: r`Um capacitor inicialmente descarregado ($v_C(0^-) = 0$ V) é ligado em $t = 0$ a uma fonte de $10$ V em série com um resistor de $1$ kΩ. Qual é a corrente logo após fechar a chave ($t = 0^+$)?`,
          options: [
            {
              label: r`$0$ mA, porque o capacitor ainda está em circuito aberto`,
              feedback: r`Ele só se comporta como circuito aberto no **regime permanente** ($t \to \infty$), depois de carregado. Em $t = 0^+$, vale a continuidade da tensão: $v_C(0^+) = 0$ V.`,
            },
            {
              label: r`$10$ mA, porque $v_C(0^+) = 0$ e toda a tensão cai no resistor`,
              correct: true,
              feedback: r`Exato! Como a tensão no capacitor não salta, $v_C(0^+) = 0$ V (ele age momentaneamente como um curto). Assim, os $10$ V ficam todos sobre o resistor de $1$ kΩ: $i(0^+) = 10/1000 = 10$ mA.`,
            },
          ],
        },
      ],
    },
    {
      id: "primeira-ordem",
      title: "Circuitos de primeira ordem (RC e RL)",
      blocks: [
        {
          type: "text",
          text: r`Todo circuito que contém apenas um elemento armazenador (um capacitor ou um indutor, ou vários redutíveis a um só) é descrito por uma equação diferencial de primeira ordem. O melhor de tudo é que a solução sempre tem a **mesma cara exponencial** — você só precisa encontrar três números: onde começa ($x_0$), onde termina ($x_\infty$) e quão rápido vai ($\tau$).`,
        },
        {
          type: "formula",
          title: "Resposta geral de primeira ordem",
          text: r`$$x(t) = x_\infty + (x_0 - x_\infty)\,e^{-t/\tau} \qquad (t \ge 0),$$ sendo $x(t)$ a variável de estado ($v_C(t)$ no RC ou $i_L(t)$ no RL). A **constante de tempo $\tau$** (em segundos) é dada por $$\tau = R_{\text{th}}\,C \quad \text{(circuito RC)} \qquad\text{ou}\qquad \tau = \frac{L}{R_{\text{th}}} \quad \text{(circuito RL)},$$ onde $R_{\text{th}}$ é a resistência equivalente de Thévenin vista pelos terminais do capacitor ou do indutor após o chaveamento.`,
        },
        {
          type: "intuition",
          title: "O que significa uma constante de tempo τ?",
          text: r`Pense em $\tau$ como o "relógio natural" do circuito. Em $t = \tau$, o fator exponencial cai para $e^{-1} \approx 0{,}368$: isso significa que já se completaram **$63{,}2\%$** da transição (falta $36{,}8\%$). Em $t = 5\tau$, $e^{-5} \approx 0{,}0067$ — resta menos de **$1\%$** de diferença até o valor final, então na prática dizemos que o transitório acabou!`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curvas normalizadas de carga (1 - e^(-t/τ)) e descarga (e^(-t/τ)) em função de t/τ.",
            caption: "Em t = τ, a carga atinge 63,2% do valor final e a descarga cai para 36,8%. Em t = 5τ, restam menos de 0,7%.",
            x: [0, 5.2],
            y: [0, 1.1],
            curves: [
              { f: (u) => 1 - Math.exp(-u), label: "Carga: 1 - e^(-t/τ)", color: 1 },
              { f: (u) => Math.exp(-u), label: "Descarga: e^(-t/τ)", color: 2, dashed: true },
            ],
            guides: [{ x: 1 }, { x: 5 }, { y: 1 }],
          },
        },
        {
          type: "recipe",
          title: "Roteiro em 3 passos para resolver qualquer RC ou RL",
          steps: [
            r`**Ache $x_0$ (antes da chave):** analise o circuito para $t < 0$ em regime (C aberto, L em curto) para encontrar $v_C(0^-)$ ou $i_L(0^-)$. Pela continuidade, $x_0 = x(0^+) = x(0^-)$.`,
            r`**Ache $x_\infty$ (depois da chave, no regime):** desenhe o circuito na configuração para $t > 0$, já em regime permanente ($t \to \infty$, C aberto e L em curto), e calcule o valor final $x_\infty$.`,
            r`**Ache $\tau$ (fontes desligadas):** no circuito para $t > 0$, desligue todas as fontes independentes (tensão $\to$ curto, corrente $\to$ aberto), calcule $R_{\text{th}}$ vista pelo elemento e faça $\tau = R_{\text{th}}C$ ou $\tau = L/R_{\text{th}}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Chaveamento num circuito RC",
          open: true,
          statement: r`Antes de $t=0$, uma fonte de $12$ V alimenta $2$ Ω em série com $4$ Ω, e um capacitor de $0{,}5$ F está em paralelo com o resistor de $4$ Ω. Em $t=0$, uma chave desconecta a fonte e o resistor de $2$ Ω, deixando o capacitor ligado apenas ao resistor de $4$ Ω. Determine $v_C(t)$ para $t \ge 0$.`,
          understand: r`Aplicamos exatamente o roteiro em 3 passos: $v_0$ vem do divisor de tensão antes da chave abrir; depois da chave abrir, o capacitor descarrega no resistor de $4$ Ω até zerar ($v_\infty = 0$).`,
          steps: [
            r`**Passo 1 — Valor inicial $v_0$:** para $t < 0$, em regime CC, o capacitor age como circuito aberto. A fonte de $12$ V divide-se entre $2$ Ω e $4$ Ω, então a tensão no de $4$ Ω (e no capacitor) é $$v_C(0^-) = 12\cdot\frac{4}{2+4} = 8\text{ V} \implies v_0 = v_C(0^+) = 8\text{ V}.$$`,
            r`**Passo 2 — Valor final $v_\infty$:** para $t > 0$, não há mais fonte conectada ao capacitor, então toda a energia se dissipa no resistor de $4$ Ω e $v_\infty = 0$ V.`,
            r`**Passo 3 — Constante de tempo $\tau$:** o único resistor ligado ao capacitor para $t > 0$ é $R_{\text{th}} = 4$ Ω. Logo, $$\tau = R_{\text{th}}\,C = 4\cdot 0{,}5 = 2\text{ s}.$$`,
            r`**Monte a resposta geral:** $$v_C(t) = 0 + (8 - 0)\,e^{-t/2} = 8\,e^{-t/2}\text{ V}.$$`,
          ],
          answer: r`$v_C(t) = 8e^{-t/2}$ V para $t \ge 0$.`,
          takeaway: r`Curiosidade clássica de prova: ao carregar um capacitor de $0$ até $V$ por um resistor usando uma fonte constante $V$, a fonte entrega $CV^2$ de energia — exatamente metade ($\frac{1}{2}CV^2$) fica armazenada no capacitor e a outra metade ($\frac{1}{2}CV^2$) se perde como calor no resistor, não importa o valor de $R$!`,
        },
      ],
    },
    {
      id: "rlc",
      title: "Circuitos de segunda ordem (RLC)",
      blocks: [
        {
          type: "text",
          text: r`Quando colocamos um capacitor **e** um indutor no mesmo circuito, a energia pode ficar trocando de lugar entre o campo elétrico de $C$ e o campo magnético de $L$, criando oscilações — exatamente como um sistema massa-mola com atrito. O resistor $R$ faz o papel do atrito, amortecendo o movimento até o repouso.`,
        },
        {
          type: "formula",
          title: "Frequência natural e fator de amortecimento",
          text: r`$$\omega_0 = \frac{1}{\sqrt{LC}}, \qquad \alpha = \frac{R}{2L}$$ (para RLC série) ou $\alpha = \dfrac{1}{2RC}$ (para RLC paralelo). Aqui $\omega_0$ (em rad/s) é a **frequência natural** do circuito sem perdas, e $\alpha$ (em $\text{s}^{-1}$) é o **fator de amortecimento**, que mede a velocidade com que o resistor drena energia.`,
        },
        {
          type: "compare",
          title: "Cuidado com o papel oposto de R no série e no paralelo",
          left: {
            label: "RLC Série (α = R / 2L)",
            tone: "neutral",
            items: [
              r`Aumentar $R$ **aumenta** o amortecimento $\alpha$ (corrente única passa por $R$ maior e dissipa mais).`,
              r`Para ter $0$ amortecimento, seria preciso $R = 0$ (curto).`,
            ],
          },
          right: {
            label: "RLC Paralelo (α = 1 / 2RC)",
            tone: "neutral",
            items: [
              r`Aumentar $R$ **diminui** o amortecimento $\alpha$ (um resistor muito grande quase não rouba corrente do LC!).`,
              r`Para ter $0$ amortecimento, $R \to \infty$ (circuito aberto).`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Superamortecido ($\alpha > \omega_0$):** as raízes características são reais e distintas; a resposta é soma de duas exponenciais que decaem devagar, sem oscilar.`,
            r`**Criticamente amortecido ($\alpha = \omega_0$):** caso de fronteira; é o retorno **mais rápido possível** ao regime permanente **sem** oscilar nem ultrapassar o valor final.`,
            r`**Subamortecido ($\alpha < \omega_0$):** o circuito oscila dentro de um envelope exponencial que decai como $e^{-\alpha t}$, com **frequência amortecida** $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Classificando um circuito RLC série",
          open: true,
          statement: r`Um circuito RLC série tem $R = 2$ Ω, $L = 1$ H e $C = 0{,}25$ F. Classifique a resposta e calcule a frequência de oscilação, se houver. Em seguida, diga qual valor de $R$ tornaria esse circuito criticamente amortecido.`,
          understand: r`Calculamos $\omega_0$ e $\alpha$ pelas fórmulas do RLC série e os comparamos. Para o caso crítico, impomos $\alpha = \omega_0$ e isolamos $R$.`,
          steps: [
            r`**Calcule a frequência natural $\omega_0$:** $$\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{1\cdot 0{,}25}} = \frac{1}{0{,}5} = 2\text{ rad/s}.$$`,
            r`**Calcule o fator de amortecimento $\alpha$ (série):** $$\alpha = \frac{R}{2L} = \frac{2}{2\cdot 1} = 1\text{ s}^{-1}.$$`,
            r`**Compare $\alpha$ e $\omega_0$:** como $\alpha = 1 < \omega_0 = 2$, o circuito é **subamortecido**. Sua frequência de oscilação amortecida é $$\omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{2^2 - 1^2} = \sqrt{3}\text{ rad/s}.$$`,
            r`**Ache $R$ para o amortecimento crítico ($\alpha = \omega_0$):** $$\frac{R}{2L} = 2 \implies \frac{R}{2\cdot 1} = 2 \implies R = 4\,\Omega.$$`,
          ],
          answer: r`Subamortecido com $\omega_d = \sqrt{3}$ rad/s; torna-se criticamente amortecido com $R = 4$ Ω.`,
        },
        {
          type: "checkpoint",
          question: r`Num circuito **RLC paralelo** que está subamortecido, o que você deve fazer com $R$ para aumentar o amortecimento $\alpha$ e evitar oscilações?`,
          options: [
            {
              label: r`Aumentar $R$`,
              feedback: r`Isso vale para o RLC **série** ($\alpha = R/2L$). No RLC **paralelo**, $\alpha = \frac{1}{2RC}$: aumentar $R$ faz passar menos corrente pelo resistor e deixa o circuito oscilar ainda mais!`,
            },
            {
              label: r`Diminuir $R$`,
              correct: true,
              feedback: r`Correto! No RLC paralelo, $\alpha = \frac{1}{2RC}$ é inversamente proporcional a $R$. Diminuir $R$ desvia mais corrente para o resistor, aumentando a dissipação e o amortecimento.`,
            },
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
