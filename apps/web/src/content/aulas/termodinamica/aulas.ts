import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const sistemasVolumesControle: Lesson = {
  slug: "estudos-de-sistemas-e-volumes-de-controle",
  title: "Estudos de Sistemas e Volumes de Controle",
  summary:
    "Sistema e volume de controle, propriedades e estado, substância pura e tabelas, título, gás ideal e balanço de massa.",
  goals: [
    "Escolher entre sistema fechado e volume de controle",
    "Distinguir propriedades intensivas e extensivas e usar o postulado de estado",
    "Ler as tabelas de vapor e calcular o título de uma mistura líquido-vapor",
    "Usar a equação do gás ideal e o fator de compressibilidade",
    "Escrever o balanço de massa num volume de controle",
  ],
  sections: [
    {
      id: "sistema",
      title: "Sistema, volume de controle e propriedades",
      blocks: [
        {
          type: "text",
          text: r`Antes de aplicar qualquer lei da Termodinâmica, você precisa tomar uma decisão prática: **onde está a fronteira do seu problema?** Escolher bem essa fronteira separa uma conta fácil de uma dor de cabeça. Acompanhar um gás preso dentro de um cilindro é simples, mas acompanhar um pedaço específico de vapor passando por uma turbina a $300$ m/s seria inviável — nesse caso, olhamos para uma região fixa do espaço.`,
        },
        {
          type: "compare",
          title: "Sistema fechado vs. Volume de controle",
          left: {
            label: "Sistema fechado (massa de controle)",
            tone: "neutral",
            items: [
              r`A fronteira **não deixa massa atravessar**; apenas energia (calor e trabalho) pode entrar ou sair.`,
              r`A massa interna é sempre a mesma ($m = \text{cte}$), mesmo que o volume mude.`,
              r`Exemplos: gás num cilindro com pistão móvel, pneu aquecendo, tanque fechado.`,
            ],
          },
          right: {
            label: "Volume de controle (sistema aberto)",
            tone: "neutral",
            items: [
              r`Você escolhe uma **região fixa no espaço** cercada por uma superfície de controle.`,
              r`**Massa e energia** atravessam a fronteira continuamente.`,
              r`Exemplos: turbina, compressor, bocal, bomba, trocador de calor.`,
            ],
          },
        },
        {
          type: "text",
          text: r`Existe ainda um caso extremo: o **sistema isolado**, em que nem massa nem energia cruzam a fronteira (como uma garrafa térmica ideal ou o universo inteiro).`,
        },
        {
          type: "intuition",
          title: "Como distinguir propriedades intensivas e extensivas",
          text: r`Faça um teste mental: imagine dividir o sistema ao meio por uma parede imaginária. O que **não muda** de valor em cada metade é **intensivo** — temperatura $T$, pressão $P$ e massa específica $\rho$. O que **cai pela metade** porque depende do tamanho é **extensivo** — massa $m$, volume $V$ e energia interna $U$. Para trabalhar com números independentes do tamanho do equipamento, dividimos a propriedade extensiva pela massa e criamos a propriedade **específica** (em letra minúscula): $v = V/m$, $u = U/m$, $h = H/m$.`,
        },
        {
          type: "formula",
          title: "Postulado de estado",
          text: r`O estado de uma substância simples compressível fica completamente determinado por **duas propriedades intensivas independentes**.`,
        },
        {
          type: "warning",
          text: r`Durante uma mudança de fase (água fervendo numa panela, por exemplo), **$T$ e $P$ NÃO são independentes**: fixada a pressão, a temperatura de ebulição já fica travada ($T = T_{sat}(P)$). Por isso, saber apenas $T$ e $P$ de uma mistura líquido-vapor não basta para achar $v$ ou $h$ — você precisa de uma terceira informação, como o título $x$ ou o próprio $v$.`,
        },
        {
          type: "text",
          text: r`Quando o sistema sai de um estado e vai a outro, dizemos que ele passou por um **processo**: **isotérmico** ($T$ constante), **isobárico** ($P$ constante), **isocórico** ($v$ constante) ou **adiabático** (sem troca de calor, $Q = 0$). Se o processo é lento o bastante para o sistema ficar praticamente uniforme a cada instante, chamamos de **processo de quase-equilíbrio**. E quando ele retorna ao estado inicial, completou um **ciclo** — no qual a variação líquida de qualquer propriedade ($U, H, S, T, P$) é zero.`,
        },
        {
          type: "checkpoint",
          question: r`Num tanque há água em equilíbrio líquido-vapor a $150$ °C e $476$ kPa. Apenas com $T$ e $P$, é possível determinar a entalpia específica $h$ do tanque pela tabela?`,
          options: [
            {
              label: r`Sim, porque o postulado de estado pede duas propriedades intensivas`,
              feedback: r`Quase! O postulado exige duas propriedades intensivas **independentes**. Na região de saturação, $476$ kPa já implica $150$ °C — elas dizem a mesma coisa.`,
            },
            {
              label: r`Não, porque na mudança de fase $T$ e $P$ são dependentes entre si`,
              correct: true,
              feedback: r`Exato! Como $T$ e $P$ estão amarradas pela curva de saturação, você precisa de uma propriedade independente (como $v$ ou o título $x$) para saber quanto é líquido e quanto é vapor.`,
            },
          ],
        },
      ],
    },
    {
      id: "substancia-pura",
      title: "Substância pura e tabelas",
      blocks: [
        {
          type: "text",
          text: r`Diferente de um gás ideal, substâncias que mudam de fase — como água em caldeiras ou fluido refrigerante em geladeiras — têm comportamento complexo demais para caber numa única equação simples. Por isso, usamos **tabelas termodinâmicas** para ler $v$, $u$, $h$ e $s$.`,
        },
        {
          type: "intuition",
          title: "Acompanhando a água ferver a pressão constante",
          text: r`Imagine aquecer água líquida a $1$ atm ($101{,}3$ kPa): abaixo de $100$ °C ela é **líquido comprimido** (ainda longe de ferver). Ao chegar em $100$ °C, está prestes a soltar a primeira bolha: é **líquido saturado** (índice $f$, com propriedades $v_f, u_f, h_f$). Enquanto ferve, temos uma **mistura saturada** de líquido e vapor convivendo na mesma $T_{sat}(P)$ — o calor entra apenas para romper ligações e aumentar a fração de vapor. Quando a última gota evapora, temos **vapor saturado** (índice $g$). Se continuar aquecendo, a temperatura volta a subir e entramos no **vapor superaquecido**.`,
        },
        {
          type: "formula",
          title: "Título da mistura saturada",
          text: r`$$x=\frac{m_{vapor}}{m_{total}},\qquad y=y_f+x\,(y_g-y_f)=y_f+x\,y_{fg}$$ válido dentro da região de mistura ($0\le x\le 1$) para qualquer propriedade específica $y \in \{v, u, h, s\}$, onde $y_f$ é o valor do líquido saturado, $y_g$ o do vapor saturado e $y_{fg} = y_g - y_f$.`,
        },
        {
          type: "recipe",
          title: "Como identificar a região na tabela sem chutar",
          steps: [
            r`**Entre na tabela de saturação** pela propriedade dada ($P$ ou $T$) e anote $T_{sat}$ (ou $P_{sat}$) junto com os limites $v_f$ e $v_g$ (ou $h_f$ e $h_g$).`,
            r`**Compare a segunda propriedade:** se você tem $T$ e $P$, $T < T_{sat}$ indica **líquido comprimido** e $T > T_{sat}$ indica **vapor superaquecido**. Se você tem $v$ (ou $u, h, s$), compare com os limites: $v < v_f$ é líquido comprimido, $v_f \le v \le v_g$ é **mistura saturada**, e $v > v_g$ é vapor superaquecido.`,
            r`**Calcule ou leia na tabela certa:** se for mistura, encontre $x = \dfrac{y - y_f}{y_{fg}}$ (e lembre que $T = T_{sat}$); se for superaquecido, abra a tabela de vapor superaquecido; se for líquido comprimido sem tabela, aproxime pelo líquido saturado na **mesma temperatura**: $y \approx y_f(T)$.`,
          ],
        },
        {
          type: "warning",
          text: r`Quando não houver tabela de líquido comprimido, **nunca** aproxime por $y_f(P)$! Propriedades de líquido quase não mudam com a pressão, mas variam bastante com a temperatura — a aproximação correta é sempre $v \approx v_f(T)$, $u \approx u_f(T)$ e $h \approx h_f(T)$ na temperatura dada.`,
        },
        {
          type: "text",
          text: r`Se você subir muito a pressão e a temperatura, chega ao **ponto crítico** (na água: $374$ °C e $22{,}06$ MPa). Acima dele, não existe mais mudança de fase brusca nem diferença entre líquido e vapor.`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Achando o estado e o título num tanque",
          open: true,
          statement: r`Um tanque rígido de $0{,}5$ m³ contém $2$ kg de água a $100$ kPa. Pela tabela de saturação a $100$ kPa, temos $T_{sat}=99{,}6$ °C, $v_f=0{,}001043$ m³/kg e $v_g=1{,}694$ m³/kg. Qual é o estado da água e o seu título?`,
          understand: r`Para localizar o estado na tabela, precisamos de duas propriedades intensivas independentes. Já temos a pressão ($100$ kPa); podemos calcular a segunda dividindo o volume total do tanque pela massa total.`,
          steps: [
            r`**Calcule o volume específico $v$:** $$v = \frac{V}{m} = \frac{0{,}5}{2} = 0{,}25\text{ m}^3/\text{kg}.$$`,
            r`**Compare $v$ com $v_f$ e $v_g$ a $100$ kPa:** como $0{,}001043 < 0{,}25 < 1{,}694$, ou seja, $v_f < v < v_g$, a água está dentro da região de **mistura saturada**, e sua temperatura é obrigatoriamente $T = T_{sat} = 99{,}6$ °C.`,
            r`**Isole o título $x$ na fórmula $v = v_f + x(v_g - v_f)$:** $$x = \frac{v - v_f}{v_g - v_f} = \frac{0{,}25 - 0{,}001043}{1{,}694 - 0{,}001043} = \frac{0{,}249}{1{,}693} \approx 0{,}147.$$`,
          ],
          answer: r`Mistura saturada a $99{,}6$ °C com título $x \approx 0{,}147$ ($14{,}7\%$ de vapor em massa).`,
          pitfalls: [
            r`Achar que $x$ é fração em *volume* ($V_{vapor}/V_{total}$). Não é! O título é sempre fração em **massa** — embora $14{,}7\%$ da massa seja vapor, esse vapor ocupa mais de $99\%$ do volume do tanque.`,
          ],
          takeaway: r`Em tanques rígidos com massa conhecida, o primeiro passo é sempre calcular $v = V/m$ para poder entrar na tabela.`,
        },
      ],
    },
    {
      id: "gas-ideal",
      title: "Gás ideal",
      blocks: [
        {
          type: "text",
          text: r`Quando um gás está a **pressão baixa** e **temperatura alta** em relação ao seu ponto crítico, suas moléculas ficam bem afastadas e quase não interagem. Nesse regime, não precisamos de tabelas: uma equação simples amarra pressão, volume específico e temperatura.`,
        },
        {
          type: "formula",
          title: "Equação de estado do gás ideal",
          text: r`$$Pv=RT,\qquad PV=mRT=n\bar R T,\qquad R=\frac{\bar R}{M}$$ onde $\bar R = 8{,}314\text{ kJ/(kmol}\cdot\text{K)}$ é a constante universal dos gases, $M$ é a massa molar (kg/kmol) e $R$ é a constante particular do gás. Para o ar, $R = 0{,}287\text{ kJ/(kg}\cdot\text{K)}$.`,
        },
        {
          type: "warning",
          text: r`**Duas regras de ouro nas unidades:** $T$ precisa estar sempre em **kelvin** ($T(\text{K}) = T(°\text{C}) + 273{,}15$), nunca em °C; e $P$ deve ser a **pressão absoluta** ($P_{abs} = P_{man} + P_{atm}$), nunca a manométrica. Quando $P$ está em kPa e $v$ em m³/kg, o produto $Pv$ já sai em kJ/kg, batendo com $R$ em kJ/(kg·K).`,
        },
        {
          type: "text",
          text: r`Mas e se o gás estiver a pressão alta ou perto de condensar? Aí o comportamento real se afasta do gás ideal, e medimos esse desvio com o **fator de compressibilidade $Z$**.`,
        },
        {
          type: "formula",
          title: "Fator de compressibilidade",
          text: r`$$Z=\frac{Pv}{RT},\qquad P_R=\frac{P}{P_{cr}},\quad T_R=\frac{T}{T_{cr}}$$ $Z=1$ representa o gás ideal exato; usando as coordenadas reduzidas $(P_R, T_R)$, o diagrama de compressibilidade generalizado estima $Z$ para qualquer gás.`,
        },
        {
          type: "checkpoint",
          question: r`Um cilindro de volume fixo contém gás ideal a $27$ °C e $200$ kPa absolutos. Se aquecermos até $327$ °C, qual será a nova pressão?`,
          options: [
            {
              label: r`$400$ kPa`,
              correct: true,
              feedback: r`Perfeito! Convertendo para kelvin: $T_1 = 300{,}15$ K e $T_2 = 600{,}15$ K (praticamente o dobro). Como $V$ e $m$ são constantes, $P_2 = P_1(T_2/T_1) \approx 400$ kPa.`,
            },
            {
              label: r`Mais de $2400$ kPa`,
              feedback: r`Atenção! Esse número vem de dividir $327/27 \approx 12{,}1$ em Celsius. Na equação do gás ideal, a temperatura absoluta em kelvin é obrigatória.`,
            },
          ],
        },
      ],
    },
    {
      id: "massa",
      title: "Balanço de massa no volume de controle",
      blocks: [
        {
          type: "text",
          text: r`Num volume de controle — como um chuveiro, um bocal ou uma turbina — o fluido entra e sai continuamente. O princípio da conservação da massa diz que a massa dentro do equipamento só aumenta se entrar mais massa por segundo do que sai.`,
        },
        {
          type: "formula",
          title: "Conservação da massa e vazão mássica",
          text: r`$$\frac{dm_{VC}}{dt}=\sum \dot m_e-\sum \dot m_s,\qquad \dot m=\rho A V=\frac{AV}{v}$$ onde $\dot m$ é a vazão mássica (kg/s), $\rho$ é a massa específica (kg/m³), $A$ é a área da seção transversal (m²), $V$ é a velocidade média do escoamento (m/s) e $v = 1/\rho$ é o volume específico (m³/kg).`,
        },
        {
          type: "intuition",
          title: "O que significa regime permanente?",
          text: r`Imagine uma caixa d'água onde entram $2$ kg/s e saem $2$ kg/s: há movimento o tempo todo, mas o nível lá dentro não muda com o tempo ($\frac{dm_{VC}}{dt} = 0$). Em **regime permanente** (estacionário), nada acumula dentro do volume de controle, então $\sum\dot m_e = \sum\dot m_s$. Com apenas uma entrada e uma saída, $\dot m_1 = \dot m_2$, ou seja: $\rho_1 A_1 V_1 = \rho_2 A_2 V_2$.`,
        },
        {
          type: "warning",
          text: r`Cuidado para não trocar letras parecidas: na fórmula $\dot m = AV/v$, o **$V$ maiúsculo** é a **velocidade** (m/s), enquanto o **$v$ minúsculo** é o **volume específico** (m³/kg). Conferir as unidades na hora evita qualquer confusão.`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Continuidade num duto que se estreita",
          open: true,
          statement: r`Ar entra em regime permanente num bocal com área $A_1 = 0{,}04$ m², velocidade $V_1 = 15$ m/s, pressão $P_1 = 200$ kPa e temperatura $T_1 = 300$ K ($R = 0{,}287$ kJ/(kg·K)). Na saída, a área é $A_2 = 0{,}01$ m² e o volume específico é $v_2 = 0{,}5$ m³/kg. Calcule a vazão mássica e a velocidade de saída $V_2$.`,
          understand: r`Como o bocal opera em regime permanente com uma entrada e uma saída, a vazão mássica $\dot m$ que entra é exatamente igual à que sai. Precisamos achar o volume específico na entrada pelo gás ideal para descobrir $\dot m$, e depois usar essa mesma $\dot m$ na saída.`,
          steps: [
            r`**Ache o volume específico na entrada** pela equação do gás ideal: $$v_1 = \frac{RT_1}{P_1} = \frac{0{,}287 \cdot 300}{200} = 0{,}4305\text{ m}^3/\text{kg}.$$`,
            r`**Calcule a vazão mássica $\dot m$** na entrada: $$\dot m = \frac{A_1 V_1}{v_1} = \frac{0{,}04 \cdot 15}{0{,}4305} \approx 1{,}394\text{ kg/s}.$$`,
            r`**Isole $V_2$ na saída** usando $\dot m = \dfrac{A_2 V_2}{v_2}$: $$V_2 = \frac{\dot m\,v_2}{A_2} = \frac{1{,}394 \cdot 0{,}5}{0{,}01} \approx 69{,}7\text{ m/s}.$$`,
          ],
          answer: r`$\dot m \approx 1{,}39$ kg/s e $V_2 \approx 69{,}7$ m/s`,
          takeaway: r`Em regime permanente com uma entrada e uma saída, $\dot m$ é o elo de ligação entre os dois lados do equipamento.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Pressão, massa e temperatura: quais são intensivas?`, r`Dependem do tamanho?`, [r`$P$ e $T$ não dependem da quantidade; a massa depende.`], r`Pressão e temperatura`),
      ex(r`Uma turbina a vapor deve ser analisada como sistema fechado ou volume de controle?`, r`Massa atravessa a fronteira?`, [r`O vapor entra e sai continuamente.`], r`Volume de controle`),
      ex(r`$3$ kg ocupam $1{,}5$ m³. Volume específico?`, r`$v=V/m$.`, [r`$\frac{1{,}5}{3}$.`], r`$0{,}5$ m³/kg`),
      ex(r`Mistura com $0{,}4$ kg de vapor e $1{,}6$ kg de líquido. Título?`, r`$x=m_v/m$.`, [r`$\frac{0{,}4}{2}$.`], r`$x=0{,}2$`),
      ex(r`Converta $27$ °C para kelvin.`, r`Some $273{,}15$.`, [r`$27+273{,}15$.`], r`$300{,}15$ K`),
    ],
    [
      ex(r`Ar ($R=0{,}287$ kJ/kg·K) a $100$ kPa e $300$ K. Volume específico?`, r`$v=RT/P$.`, [r`$\frac{0{,}287\cdot300}{100}=0{,}861$.`], r`$0{,}861$ m³/kg`),
      ex(r`Massa de ar num tanque de $2$ m³ a $500$ kPa e $27$ °C.`, r`$m=\frac{PV}{RT}$ com $T=300$ K.`, [r`$\frac{500\cdot2}{0{,}287\cdot300}=\frac{1000}{86{,}1}$.`], r`$\approx11{,}6$ kg`),
      ex(r`Água a $200$ kPa com $x=0{,}6$ ($v_f=0{,}001061$, $v_g=0{,}8857$). Volume específico?`, r`$v=v_f+x(v_g-v_f)$.`, [r`$0{,}001061+0{,}6\cdot0{,}8846=0{,}001061+0{,}5308$.`], r`$\approx0{,}532$ m³/kg`),
      ex(r`Água a $100$ °C com $h=1500$ kJ/kg ($h_f=419$, $h_{fg}=2257$). Título?`, r`$x=\frac{h-h_f}{h_{fg}}$.`, [r`$\frac{1081}{2257}$.`], r`$x\approx0{,}479$`),
      ex(r`Água escoa a $2$ m/s num tubo de $0{,}01$ m² ($v=0{,}001$ m³/kg). Vazão mássica?`, r`$\dot m=AV/v$.`, [r`$\frac{0{,}01\cdot2}{0{,}001}$.`], r`$20$ kg/s`),
    ],
    [
      ex(r`Água a $1$ MPa e $v=0{,}3$ m³/kg ($v_g=0{,}1944$ m³/kg). Estado?`, r`Compare com $v_g$.`, [r`$v>v_g$: além do vapor saturado.`], r`Vapor superaquecido`),
      ex(r`Água a $50$ °C e $5$ MPa, sem tabela de líquido comprimido. Estime $v$ ($v_f(50\,°C)=0{,}001012$).`, r`Líquido comprimido ≈ líquido saturado na mesma $T$.`, [r`$T_{sat}(5\text{ MPa})\approx264$ °C $>50$ °C: líquido comprimido.`, r`$v\approx v_f(50\,°C)$.`], r`$v\approx0{,}001012$ m³/kg`),
      ex(r`Ar a $200$ kPa entra num bocal de $0{,}02$ m² a $30$ m/s e $300$ K. Vazão mássica?`, r`$\rho=P/RT$.`, [r`$\rho=\frac{200}{0{,}287\cdot300}=2{,}323$ kg/m³.`, r`$\dot m=2{,}323\cdot0{,}02\cdot30$.`], r`$\approx1{,}39$ kg/s`),
      ex(r`Bocal em regime permanente: entrada $0{,}05$ m² a $10$ m/s, $\rho_1=2$ kg/m³; saída $0{,}01$ m² com $\rho_2=1{,}6$ kg/m³. Velocidade de saída?`, r`$\rho_1A_1V_1=\rho_2A_2V_2$.`, [r`$\dot m=2\cdot0{,}05\cdot10=1$ kg/s.`, r`$V_2=\frac{1}{1{,}6\cdot0{,}01}$.`], r`$62{,}5$ m/s`),
      ex(r`Gás com $P_R=1{,}5$ e $T_R=1{,}1$ tem $Z\approx0{,}4$. O volume real é maior ou menor que o previsto pelo gás ideal?`, r`$v=ZRT/P$.`, [r`$Z<1$: $v_{real}=0{,}4\,v_{ideal}$.`], r`Menor: $40\%$ do valor de gás ideal`),
    ],
    [
      ex(r`Tanque rígido de $1$ m³ com água saturada a $150$ °C: $10$ kg de líquido e o resto vapor ($v_f=0{,}001091$, $v_g=0{,}3928$). Massa de vapor e título?`, r`Volume do líquido primeiro.`, [r`$V_l=10\cdot0{,}001091=0{,}0109$ m³.`, r`$V_v=0{,}9891$ m³, $m_v=\frac{0{,}9891}{0{,}3928}=2{,}518$ kg.`, r`$x=\frac{2{,}518}{12{,}518}$.`], r`$m_v\approx2{,}52$ kg e $x\approx0{,}201$`),
      ex(r`Um tanque de $0{,}5$ m³ recebe ar a $0{,}2$ kg/s e perde $0{,}05$ kg/s. Quanto a massa interna aumenta em $1$ min?`, r`$\frac{dm}{dt}=\dot m_e-\dot m_s$.`, [r`$0{,}15$ kg/s $\times60$ s.`], r`$9$ kg`),
      ex(r`Tanque rígido com ar a $300$ K e $400$ kPa é aquecido até $450$ K. Nova pressão?`, r`$m$ e $V$ constantes: $P/T$ constante.`, [r`$400\cdot\frac{450}{300}$.`], r`$600$ kPa`),
      ex(r`Duas correntes de água se misturam em regime permanente: $2$ kg/s e $3$ kg/s. Na saída, o tubo tem $0{,}004$ m² e $v=0{,}001$ m³/kg. Velocidade de saída?`, r`$\dot m_s=5$ kg/s.`, [r`$V=\frac{\dot m\,v}{A}=\frac{5\cdot0{,}001}{0{,}004}$.`], r`$1{,}25$ m/s`),
      ex(r`Pneu de $0{,}025$ m³ calibrado a $210$ kPa manométrica a $25$ °C ($P_{atm}=100$ kPa). Após rodar, chega a $50$ °C. Nova pressão manométrica (volume constante)?`, r`Use pressão absoluta.`, [r`$P_1=310$ kPa; $P_2=310\cdot\frac{323}{298}=336$ kPa.`, r`Manométrica: $336-100$.`], r`$\approx236$ kPa manométrica`),
    ],
  ],
  moreTopics: [],
};

export const primeiraLei: Lesson = {
  slug: "trabalho-calor-e-primeira-lei",
  title: "Trabalho, Calor e Primeira Lei da Termodinâmica",
  summary:
    "Trabalho de fronteira e politrópico, calor, primeira lei para sistemas fechados e para volumes de controle em regime permanente.",
  goals: [
    "Calcular trabalho de fronteira em processos isobáricos, isotérmicos e politrópicos",
    "Aplicar a primeira lei a sistemas fechados",
    "Usar os calores específicos cv e cp para gases ideais, sólidos e líquidos",
    "Aplicar a primeira lei a bocais, turbinas, compressores, válvulas e trocadores",
  ],
  sections: [
    {
      id: "trabalho",
      title: "Trabalho e calor",
      blocks: [
        {
          type: "text",
          text: r`A Primeira Lei da Termodinâmica é o balanço de conservação da energia. Antes de escrevê-la, precisamos distinguir os dois modos pelos quais a energia atravessa a fronteira de um sistema: **calor ($Q$)**, que só acontece por causa de uma diferença de temperatura, e **trabalho ($W$)**, que engloba toda outra transferência de energia na fronteira (um pistão se movendo, um eixo girando, energia elétrica).`,
        },
        {
          type: "text",
          text: r`Adotamos a convenção clássica das máquinas térmicas: **$Q > 0$** quando o calor **entra** no sistema ($Q < 0$ se sai), e **$W > 0$** quando o trabalho **sai**, isto é, é realizado *pelo* sistema ($W < 0$ se o ambiente comprime ou realiza trabalho sobre o sistema).`,
        },
        {
          type: "intuition",
          title: "Por que calor e trabalho dependem do caminho?",
          text: r`Num diagrama $P \times V$, o trabalho de fronteira $W_b = \int_1^2 P\,dV$ é literalmente a **área sob a curva** do processo. Dois caminhos diferentes ligando os mesmos estados 1 e 2 delimitam áreas diferentes — por isso $Q$ e $W$ **não são propriedades** do estado (escrevemos $\delta Q$ e $\delta W$, e não $\Delta Q$ ou $\Delta W$). Já a energia interna $U$ depende só dos extremos ($\Delta U = U_2 - U_1$).`,
        },
        {
          type: "compare",
          title: "Propriedade de estado vs. Transferência na fronteira",
          left: {
            label: "Propriedade (ex.: U, H, T, P)",
            tone: "neutral",
            items: [
              r`Depende apenas dos estados inicial e final ($\Delta U = U_2 - U_1$).`,
              r`Num ciclo fechado (estado final = inicial), a variação é sempre zero: $\oint dU = 0$.`,
            ],
          },
          right: {
            label: "Energia em trânsito (Q e W)",
            tone: "neutral",
            items: [
              r`Só existe enquanto atravessa a fronteira; depende do caminho percorrido.`,
              r`Num ciclo fechado, não se anula: $\sum Q = \sum W \ne 0$ (é assim que um motor produz trabalho líquido!).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Trabalho de fronteira móvel",
          text: r`$$W_b=\int_1^2 P\,dV$$ Casos mais comuns: **isocórico** ($dV=0 \implies W_b=0$); **isobárico** ($W_b=P(V_2-V_1)$); e **isotérmico de gás ideal** ($P=mRT/V \implies W_b=mRT\ln\dfrac{V_2}{V_1}=P_1V_1\ln\dfrac{V_2}{V_1}$).`,
        },
        {
          type: "formula",
          title: "Processo politrópico",
          text: r`$$PV^n=\text{cte},\qquad W_b=\frac{P_2V_2-P_1V_1}{1-n}\quad(n\neq1)$$ onde o expoente $n$ resume vários processos num só modelo: $n=0$ é isobárico, $n=1$ é isotérmico de gás ideal (onde cai no caso do $\ln$), $n=k$ é adiabático reversível e $n\to\infty$ é isocórico.`,
        },
        {
          type: "checkpoint",
          question: r`Um gás dentro de um tanque rígido (volume constante) é aquecido por uma chama, fazendo sua pressão dobrar. Quanto vale o trabalho de fronteira $W_b$?`,
          options: [
            {
              label: r`$W_b = 0$, porque o volume não varia`,
              correct: true,
              feedback: r`Isso mesmo! Sem deslocamento da fronteira ($dV = 0$), a integral $\int P\,dV$ é zero, mesmo que a pressão suba bastante.`,
            },
            {
              label: r`$W_b = V\,(P_2 - P_1)$, porque a pressão variou`,
              feedback: r`Cuidado! A área no diagrama $P\times V$ é $\int P\,dV$, não $\int V\,dP$. Numa parede rígida não há movimento, então não há trabalho de fronteira.`,
            },
          ],
        },
      ],
    },
    {
      id: "fechado",
      title: "Primeira lei para sistema fechado",
      blocks: [
        {
          type: "text",
          text: r`Com calor e trabalho definidos, o balanço de energia num sistema fechado diz que a diferença entre o calor que entra e o trabalho que sai fica armazenada como variação da energia total do sistema.`,
        },
        {
          type: "formula",
          title: "Balanço de energia (sistema fechado)",
          text: r`$$Q-W=\Delta U+\Delta EC+\Delta EP$$ Na grande maioria dos problemas, o sistema está parado ($\Delta EC=0$, $\Delta EP=0$), restando $Q-W=\Delta U=m(u_2-u_1)$.`,
        },
        {
          type: "text",
          text: r`Para água ou refrigerantes, lemos $u_1$ e $u_2$ nas tabelas. Mas para **gases ideais**, há um atalho enorme: $u$ e $h$ dependem **exclusivamente da temperatura $T$**. Com calores específicos aproximadamente constantes:`,
        },
        {
          type: "formula",
          title: "Calores específicos e relação de Mayer",
          text: r`$$\Delta u=c_v\Delta T,\qquad \Delta h=c_p\Delta T,\qquad c_p-c_v=R,\qquad k=\frac{c_p}{c_v}$$ Para o ar perto de $300$ K: $c_p=1{,}005\text{ kJ/(kg}\cdot\text{K)}$, $c_v=0{,}718\text{ kJ/(kg}\cdot\text{K)}$ e $k=1{,}4$. Para sólidos e líquidos (incompressíveis): $c_p\approx c_v=c$, logo $\Delta u\approx c\Delta T$.`,
        },
        {
          type: "intuition",
          title: "Por que $c_p$ é sempre maior que $c_v$?",
          text: r`Imagine aquecer $1$ kg de gás em $1$ K dentro de um **tanque rígido** ($v$ constante): como não há expansão, toda a energia vai só para aumentar a energia interna ($\Delta u = c_v\Delta T$). Agora faça o mesmo aquecimento num **cilindro a pressão constante**: ao esquentar, o gás se expande e empurra o pistão, realizando trabalho $P\Delta v = R\Delta T$. Para pagar a energia interna *mais* esse trabalho de expansão, você precisa fornecer mais calor — exatamente $c_p = c_v + R$!`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Aquecimento isobárico de ar",
          open: true,
          statement: r`$1$ kg de ar a $100$ kPa e $300$ K é aquecido a pressão constante até $600$ K ($R=0{,}287$, $c_v=0{,}718$, $c_p=1{,}005$ kJ/(kg·K)). Calcule o trabalho de fronteira $W_b$ e o calor fornecido $Q$.`,
          understand: r`Como o ar é tratado como gás ideal e o processo é isobárico ($P$ constante), podemos expressar $P\Delta V$ usando $PV = mRT$ sem nem precisar achar os volumes $V_1$ e $V_2$ separados.`,
          steps: [
            r`**Calcule o trabalho de fronteira $W_b$:** a pressão é constante, então $$W_b = P(V_2 - V_1) = mR(T_2 - T_1) = 1 \cdot 0{,}287 \cdot (600 - 300) = 86{,}1\text{ kJ}.$$`,
            r`**Calcule a variação de energia interna $\Delta U$:** para gás ideal, $$\Delta U = m c_v \Delta T = 1 \cdot 0{,}718 \cdot 300 = 215{,}4\text{ kJ}.$$`,
            r`**Aplique a Primeira Lei** ($Q - W_b = \Delta U$) para achar o calor: $$Q = \Delta U + W_b = 215{,}4 + 86{,}1 = 301{,}5\text{ kJ}.$$ Note que o atalho $Q = \Delta H = mc_p\Delta T = 1\cdot 1{,}005\cdot 300 = 301{,}5\text{ kJ}$ dá exatamente o mesmo valor porque $Q = \Delta U + P\Delta V = \Delta H$ em processos isobáricos!`,
          ],
          answer: r`$W_b \approx 86{,}1$ kJ e $Q \approx 301{,}5$ kJ`,
          takeaway: r`Num sistema fechado a pressão constante (sem outro trabalho além de fronteira), o calor trocado é igual à variação de entalpia: $Q = \Delta H$.`,
        },
        {
          type: "checkpoint",
          question: r`Um gás ideal passa por uma expansão **isotérmica** ($T$ constante) realizando $45$ kJ de trabalho de fronteira. Quanto vale o calor trocado $Q$?`,
          options: [
            {
              label: r`$Q = 0$, pois a temperatura não mudou`,
              feedback: r`Armadilha clássica! $\Delta T = 0$ zera a variação de energia interna ($\Delta U = mc_v\Delta T = 0$), mas pela Primeira Lei $Q - W = \Delta U \implies Q = W$.`,
            },
            {
              label: r`$Q = +45$ kJ (entra calor no sistema)`,
              correct: true,
              feedback: r`Exato! Como $u$ do gás ideal só depende de $T$, $\Delta U = 0$, então toda a energia que sai como trabalho ($W = +45$ kJ) precisa entrar como calor ($Q = +45$ kJ).`,
            },
            {
              label: r`$Q = -45$ kJ (sai calor do sistema)`,
              feedback: r`Verifique os sinais em $Q - W = \Delta U$: com $\Delta U = 0$ e $W = +45$ kJ, temos $Q = W = +45$ kJ.`,
            },
          ],
        },
      ],
    },
    {
      id: "volume-controle",
      title: "Primeira lei para volume de controle",
      blocks: [
        {
          type: "text",
          text: r`Num volume de controle onde entra e sai fluido continuamente, aparece uma parcela nova de energia: para entrar no equipamento, o fluido de fora precisa empurrar a massa vencendo a pressão local (trabalho de escoamento $P_1 v_1$); na saída, o sistema empurra o fluido para fora ($P_2 v_2$). Juntando essa energia de escoamento $Pv$ com a energia interna $u$, nasce a **entalpia $h = u + Pv$** — por isso volumes de controle usam $h$, e não $u$.`,
        },
        {
          type: "formula",
          title: "Regime permanente, uma entrada e uma saída",
          text: r`$$\dot Q-\dot W=\dot m\left[(h_2-h_1)+\frac{V_2^2-V_1^2}{2}+g(z_2-z_1)\right]$$ onde $\dot Q$ e $\dot W$ são potências/taxas (em kW = kJ/s) e $\dot m$ é a vazão mássica (em kg/s).`,
        },
        {
          type: "recipe",
          title: "Como simplificar a equação para cada equipamento clássico",
          steps: [
            r`**Bocal e difusor:** sem eixo ($\dot W=0$), quase adiabáticos ($\dot Q\approx0$) e variação de altura desprezível → $h_1+\frac{V_1^2}{2}=h_2+\frac{V_2^2}{2}$. O bocal acelera o fluido trocando entalpia por energia cinética; o difusor faz o inverso.`,
            r`**Turbina:** gera potência ($\dot W > 0$), em geral adiabática e com $\Delta EC \approx 0$ → $\dot W=\dot m(h_1-h_2)$.`,
            r`**Compressor e bomba:** consomem potência ($\dot W < 0$, ou escrevemos $\dot W_{in}=\dot m(h_2-h_1)$). Para uma bomba ideal de líquido incompressível, $\dot W_{in}\approx\dot m\,v\,(P_2-P_1)$.`,
            r`**Válvula de estrangulamento:** queda brusca de pressão sem trabalho ($\dot W=0$) nem tempo para trocar calor ($\dot Q\approx0$) → $h_2=h_1$ (processo **isentálpico**).`,
            r`**Trocador de calor:** sem trabalho ($\dot W=0$) e isolado do ambiente externo → a energia cedida pelo fluido quente vai para o frio: $\dot m_q(h_{q1}-h_{q2})=\dot m_f(h_{f2}-h_{f1})$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Atenção máxima às unidades!** $h$ vem da tabela em **kJ/kg**, mas $\frac{V^2}{2}$ (com $V$ em m/s) e $g\Delta z$ saem em **J/kg** ($\text{m}^2/\text{s}^2 = \text{J/kg}$). Sempre divida $\frac{V^2}{2}$ e $g\Delta z$ por **$1000$** para passar para kJ/kg! Por exemplo, $V = 100$ m/s equivale a $\frac{100^2}{2\cdot 1000} = 5$ kJ/kg.`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Conversão de unidades num bocal",
          open: true,
          statement: r`Ar entra num bocal adiabático a $V_1 = 50$ m/s com $h_1 = 300$ kJ/kg e sai com $h_2 = 280$ kJ/kg. Qual é a velocidade de saída $V_2$?`,
          understand: r`Num bocal adiabático horizontal, $\dot Q = 0$, $\dot W = 0$ e $\Delta z \approx 0$. A queda de entalpia se converte diretamente em ganho de energia cinética, mas precisamos colocar tudo na mesma unidade (J/kg ou kJ/kg).`,
          steps: [
            r`**Escreva o balanço de energia por unidade de massa:** $$h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2} \implies \frac{V_2^2}{2} = \frac{V_1^2}{2} + (h_1 - h_2).$$`,
            r`**Converta $\Delta h$ para J/kg** (multiplicando kJ/kg por $1000$): $$h_1 - h_2 = 300 - 280 = 20\text{ kJ/kg} = 20\,000\text{ J/kg}.$$`,
            r`**Resolva para $V_2$:** $$V_2^2 = V_1^2 + 2(h_1 - h_2) = 50^2 + 2 \cdot 20\,000 = 2500 + 40\,000 = 42\,500\text{ m}^2/\text{s}^2.$$ Logo, $V_2 = \sqrt{42\,500} \approx 206{,}2$ m/s.`,
          ],
          answer: r`$V_2 \approx 206$ m/s`,
          pitfalls: [
            r`Esquecer de multiplicar $20$ kJ/kg por $1000$: daria $\sqrt{2500 + 40} \approx 50{,}4$ m/s, errando por falta de conversão de kJ para J.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Gás expande a $200$ kPa constante de $0{,}1$ para $0{,}3$ m³. Trabalho de fronteira?`, r`$P\Delta V$.`, [r`$200\cdot0{,}2$.`], r`$40$ kJ`),
      ex(r`Sistema recebe $50$ kJ de calor e realiza $20$ kJ de trabalho. $\Delta U$?`, r`$\Delta U=Q-W$.`, [r`$50-20$.`], r`$30$ kJ`),
      ex(r`Aquecer $2$ kg de água ($c=4{,}18$ kJ/kg·K) em $10$ K exige quanto calor?`, r`$mc\Delta T$.`, [r`$2\cdot4{,}18\cdot10$.`], r`$83{,}6$ kJ`),
      ex(r`Válvula de estrangulamento: o que se conserva?`, r`Sem trabalho, sem calor, $\Delta EC$ desprezível.`, [r`$h_2=h_1$.`], r`A entalpia`),
      ex(r`Ar: $c_p=1{,}005$ e $c_v=0{,}718$. Calcule $R$ e $k$.`, r`$R=c_p-c_v$.`, [r`$R=0{,}287$; $k=\frac{1{,}005}{0{,}718}$.`], r`$R=0{,}287$ kJ/kg·K e $k\approx1{,}4$`),
    ],
    [
      ex(r`$0{,}5$ kg de ar comprimido isotermicamente a $300$ K de $0{,}4$ para $0{,}1$ m³. Trabalho?`, r`$mRT\ln(V_2/V_1)$.`, [r`$0{,}5\cdot0{,}287\cdot300\cdot\ln0{,}25=43{,}05\cdot(-1{,}386)$.`], r`$W\approx-59{,}7$ kJ (trabalho recebido)`),
      ex(r`Politrópico com $n=1{,}3$: de $100$ kPa e $0{,}5$ m³ até $0{,}1$ m³. Pressão final e trabalho?`, r`$P_2=P_1(V_1/V_2)^n$.`, [r`$P_2=100\cdot5^{1{,}3}=100\cdot8{,}10=810$ kPa.`, r`$W=\frac{810\cdot0{,}1-100\cdot0{,}5}{1-1{,}3}=\frac{31}{-0{,}3}$.`], r`$P_2\approx810$ kPa e $W\approx-103$ kJ`),
      ex(r`Turbina adiabática: $5$ kg/s, $h_1=3200$ e $h_2=2500$ kJ/kg. Potência?`, r`$\dot m(h_1-h_2)$.`, [r`$5\cdot700$.`], r`$3500$ kW`),
      ex(r`Bocal: ar entra a $50$ m/s com $h_1=300$ kJ/kg e sai com $h_2=280$ kJ/kg. Velocidade de saída?`, r`$V_2^2=V_1^2+2(h_1-h_2)$ em J/kg.`, [r`$V_2^2=2500+2\cdot20000=42500$.`], r`$\approx206$ m/s`),
      ex(r`Bomba eleva $10$ kg/s de água ($v=0{,}001$) de $100$ kPa a $5$ MPa. Potência mínima?`, r`$\dot m v\Delta P$.`, [r`$10\cdot0{,}001\cdot4900$.`], r`$49$ kW`),
    ],
    [
      ex(r`Tanque rígido com $2$ kg de ar a $300$ K recebe $100$ kJ de calor. Temperatura final?`, r`$W=0$: $Q=mc_v\Delta T$.`, [r`$\Delta T=\frac{100}{2\cdot0{,}718}=69{,}6$ K.`], r`$\approx369{,}6$ K`),
      ex(r`Compressor de ar adiabático: $0{,}5$ kg/s de $300$ K para $450$ K. Potência consumida?`, r`$\dot mc_p\Delta T$.`, [r`$0{,}5\cdot1{,}005\cdot150$.`], r`$\approx75{,}4$ kW`),
      ex(r`Trocador: $2$ kg/s de óleo ($c=2{,}0$) esfria de $150$ °C para $90$ °C aquecendo água ($c=4{,}18$) de $20$ °C para $50$ °C. Vazão de água?`, r`Calor perdido = calor ganho.`, [r`Óleo: $2\cdot2\cdot60=240$ kW.`, r`$\dot m_a=\frac{240}{4{,}18\cdot30}$.`], r`$\approx1{,}91$ kg/s`),
      ex(r`Pistão: $1$ kg de ar a $300$ K expande adiabaticamente e a temperatura cai para $250$ K. Trabalho realizado?`, r`$Q=0$: $W=-\Delta U$.`, [r`$W=mc_v(T_1-T_2)=0{,}718\cdot50$.`], r`$\approx35{,}9$ kJ`),
      ex(r`Turbina com $\dot m=2$ kg/s, $h_1=3000$, $h_2=2400$ kJ/kg perde $50$ kW de calor. Potência?`, r`$\dot W=\dot Q+\dot m(h_1-h_2)$ com $\dot Q=-50$.`, [r`$-50+2\cdot600$.`], r`$1150$ kW`),
    ],
    [
      ex(r`Ciclo de $3$ processos: $Q_{12}=+100$, $W_{12}=+40$; $Q_{23}=-30$, $W_{23}=0$; $W_{31}=-10$ kJ. Quanto vale $Q_{31}$?`, r`Num ciclo, $\Delta U=0$: $\sum Q=\sum W$.`, [r`$\sum W=30$.`, r`$100-30+Q_{31}=30$.`], r`$Q_{31}=-40$ kJ`),
      ex(r`Vapor a $h=2800$ kJ/kg passa por uma válvula para $100$ kPa ($h_f=417$, $h_{fg}=2258$). Estado de saída?`, r`$h_2=h_1$.`, [r`$h_2=2800>h_g=2675$.`], r`Vapor superaquecido a $100$ kPa`),
      ex(r`Difusor de avião: ar a $250$ m/s e $230$ K sai a $20$ m/s. Temperatura de saída?`, r`$c_p\Delta T=\frac{V_1^2-V_2^2}{2}$.`, [r`$\frac{62500-400}{2}=31050$ J/kg $=31{,}05$ kJ/kg.`, r`$\Delta T=\frac{31{,}05}{1{,}005}=30{,}9$ K.`], r`$\approx260{,}9$ K`),
      ex(r`$0{,}2$ kg de ar a $100$ kPa e $300$ K comprimido politropicamente ($n=1{,}25$) até $500$ kPa. Temperatura final e trabalho?`, r`$T_2=T_1(P_2/P_1)^{(n-1)/n}$; $W=\frac{mR(T_2-T_1)}{1-n}$.`, [r`$T_2=300\cdot5^{0{,}2}=300\cdot1{,}380=414$ K.`, r`$W=\frac{0{,}2\cdot0{,}287\cdot114}{-0{,}25}$.`], r`$T_2\approx414$ K e $W\approx-26{,}2$ kJ`),
      ex(r`Do mesmo processo anterior ($\Delta T=114$ K, $W=-26{,}2$ kJ), calcule o calor trocado.`, r`$Q=\Delta U+W$.`, [r`$\Delta U=0{,}2\cdot0{,}718\cdot114=16{,}4$ kJ.`, r`$Q=16{,}4-26{,}2$.`], r`$Q\approx-9{,}8$ kJ (calor sai)`),
    ],
  ],
  moreTopics: [],
};

export const ciclosSegundaLei: Lesson = {
  slug: "ciclos-de-potencia-segunda-lei-e-relacoes-termodinamicas",
  title: "Ciclos de Potência, Segunda Lei e Relações Termodinâmicas",
  summary:
    "Enunciados da segunda lei, Carnot, entropia, eficiência isentrópica, ciclos Rankine, Brayton, Otto e Diesel e relações de Maxwell.",
  goals: [
    "Calcular eficiências de máquinas térmicas e COP de refrigeradores",
    "Calcular variação de entropia de gases ideais e substâncias incompressíveis",
    "Usar eficiências isentrópicas de turbinas e compressores",
    "Analisar os ciclos Rankine, Brayton, Otto e Diesel",
    "Reconhecer as relações de Maxwell e a equação de Clapeyron",
  ],
  sections: [
    {
      id: "segunda-lei",
      title: "Segunda lei e Carnot",
      blocks: [
        {
          type: "text",
          text: r`A Primeira Lei garante que a energia se conserva, mas não diz nada sobre o *sentido* em que os processos acontecem. Uma xícara de café quente esfria sobre a mesa, mas o café nunca esquenta sozinho roubando calor do ar da sala — mesmo que isso não violasse o balanço de energia. A **Segunda Lei da Termodinâmica** impõe essa direção natural e fixa o limite máximo de desempenho de qualquer máquina.`,
        },
        {
          type: "compare",
          title: "Os dois enunciados clássicos da Segunda Lei",
          left: {
            label: "Kelvin-Planck (máquinas térmicas)",
            tone: "neutral",
            items: [
              r`Nenhuma máquina operando em ciclo consegue converter $100\%$ do calor recebido de uma única fonte em trabalho.`,
              r`Todo motor precisa rejeitar uma parcela $Q_L > 0$ para um reservatório frio.`,
            ],
          },
          right: {
            label: "Clausius (refrigeradores)",
            tone: "neutral",
            items: [
              r`O calor não passa espontaneamente de um corpo frio para um corpo quente.`,
              r`Para bombear calor do frio para o quente (geladeira, ar-condicionado), é obrigatório fornecer trabalho $W$.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Eficiência térmica e Coeficiente de Desempenho (COP)",
          text: r`$$\eta=\frac{W_{liq}}{Q_H}=1-\frac{Q_L}{Q_H},\qquad COP_R=\frac{Q_L}{W_{liq}},\qquad COP_{BC}=\frac{Q_H}{W_{liq}}=COP_R+1$$ onde $Q_H$ é o calor trocado com a fonte quente (a $T_H$), $Q_L$ é o calor trocado com a fonte fria (a $T_L$) e $W_{liq}$ é o trabalho líquido do ciclo (todos tomados em módulo nessas definições).`,
        },
        {
          type: "intuition",
          title: "Por que a eficiência nunca passa de 100%, mas o COP passa de 1?",
          text: r`Em um **motor térmico**, você paga $Q_H$ e colhe uma parte disso como trabalho $W_{liq}$; como sempre sobra $Q_L > 0$, a eficiência é menor que $1$ ($100\%$). Já em uma **geladeira** ou **bomba de calor**, você não fabrica calor a partir da eletricidade: você apenas *transporta* calor que já estava no ambiente frio ($Q_L$) para o lado quente ($Q_H = Q_L + W$). Por isso é comum mover $3$ ou $4$ kJ de calor gastando apenas $1$ kJ de trabalho ($COP = 3$ ou $4$). E como o lado quente recebe os dois juntos, $COP_{BC}$ é sempre igual a $COP_R + 1$.`,
        },
        {
          type: "formula",
          title: "Limites reversíveis de Carnot",
          text: r`$$\eta_{Carnot}=1-\frac{T_L}{T_H},\qquad COP_{R,Carnot}=\frac{T_L}{T_H-T_L},\qquad COP_{BC,Carnot}=\frac{T_H}{T_H-T_L}$$ com **$T_L$ e $T_H$ obrigatoriamente em kelvin**. Nenhuma máquina real operando entre os mesmos dois reservatórios pode superar o valor de Carnot.`,
        },
        {
          type: "warning",
          text: r`**Dois erros clássicos em questões de Carnot:** usar temperaturas em °C (em $1 - T_L/T_H$, esquecer de somar $273{,}15$ destrói a razão) e achar que aumentar $T_H - T_L$ melhora tudo. Afastar $T_H$ de $T_L$ sobe a eficiência de um motor, mas **reduz** o COP de uma geladeira (fica mais difícil bombear calor através de uma diferença maior de temperatura).`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Testando a afirmação de um inventor",
          open: true,
          statement: r`Um inventor afirma ter construído uma máquina térmica que recebe $1000$ kJ de calor de uma fornalha a $727$ °C, rejeita calor para o ambiente a $27$ °C e entrega $750$ kJ de trabalho líquido. Essa máquina é possível? Qual é o trabalho máximo teórico entre essas temperaturas?`,
          understand: r`Para julgar se um ciclo viola a Segunda Lei, comparamos a eficiência alegada com o teto máximo permitido pelo ciclo de Carnot entre as mesmas temperaturas absolutas.`,
          steps: [
            r`**Converta as temperaturas para kelvin:** $T_H = 727 + 273{,}15 = 1000{,}15\text{ K}\approx 1000\text{ K}$ e $T_L = 27 + 273{,}15 = 300{,}15\text{ K}\approx 300\text{ K}$.`,
            r`**Calcule o limite de Carnot:** $$\eta_{Carnot} = 1 - \frac{T_L}{T_H} = 1 - \frac{300}{1000} = 0{,}70 = 70\%.$$`,
            r`**Compare com a máquina proposta:** a eficiência alegada é $\eta = \dfrac{W}{Q_H} = \dfrac{750}{1000} = 75\%$. Como $\eta > \eta_{Carnot}$, a máquina é **impossível** (viola a Segunda Lei).`,
            r`**Calcule o máximo teórico para $Q_H = 1000$ kJ:** $$W_{max} = \eta_{Carnot}\,Q_H = 0{,}70 \cdot 1000 = 700\text{ kJ},$$ o que exige rejeitar pelo menos $Q_{L,min} = 1000 - 700 = 300$ kJ ao ambiente.`,
          ],
          answer: r`Impossível ($75\% > 70\%$ de Carnot); o máximo teórico é $700$ kJ de trabalho.`,
          takeaway: r`Toda alegação de desempenho se testa da mesma forma: converta para kelvin, calcule o limite de Carnot e compare ($\eta \le \eta_{Carnot}$ ou $COP \le COP_{Carnot}$).`,
        },
        {
          type: "checkpoint",
          question: r`Uma bomba de calor reversível opera entre os mesmos reservatórios de um refrigerador que possui $COP_R = 3{,}2$. Quanto vale o $COP_{BC}$ dessa bomba de calor?`,
          options: [
            {
              label: r`$2{,}2$`,
              feedback: r`Cuidado com o sinal: a bomba de calor entrega $Q_H = Q_L + W$, que é maior que $Q_L$, então seu COP é sempre maior que o do refrigerador.`,
            },
            {
              label: r`$3{,}2$`,
              feedback: r`Quase: esse é o $COP_R$ (que mede o calor retirado da fonte fria, $Q_L/W$). Na bomba de calor, o efeito útil é o calor entregue à fonte quente, $Q_H/W$.`,
            },
            {
              label: r`$4{,}2$`,
              correct: true,
              feedback: r`Exato! Como $Q_H = Q_L + W$, dividindo tudo por $W$ temos $COP_{BC} = COP_R + 1 = 3{,}2 + 1 = 4{,}2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "entropia",
      title: "Entropia",
      blocks: [
        {
          type: "text",
          text: r`Enquanto Carnot analisa ciclos inteiros, a **entropia ($S$)** permite medir o grau de irreversibilidade de *qualquer* processo individual. Atrito mecânico, expansão brusca e transferência de calor através de uma diferença finita de temperatura degradam a qualidade da energia — e cada uma dessas perdas cria uma quantidade positiva chamada **geração de entropia ($S_{ger}$)**.`,
        },
        {
          type: "formula",
          title: "Definição e princípio do aumento de entropia",
          text: r`$$dS=\left(\frac{\delta Q}{T}\right)_{rev},\qquad \Delta S = S_2-S_1=\int_1^2\frac{\delta Q}{T}+S_{ger},\qquad S_{ger}\ge0$$ onde $S$ é uma propriedade de estado (depende só dos extremos 1 e 2), o termo integral é a transferência de entropia junto com o calor na fronteira, e $S_{ger}$ é a entropia gerada internamente ($S_{ger} = 0$ no processo reversível, $S_{ger} > 0$ no processo real e $S_{ger} < 0$ é impossível).`,
        },
        {
          type: "intuition",
          title: "Adiabático nem sempre significa isentrópico",
          text: r`Se um processo é adiabático ($\delta Q = 0$), nenhuma entropia atravessa a fronteira com o calor, mas atritos internos ainda geram entropia: $\Delta S = S_{ger} \ge 0$. Por isso, um processo só é **isentrópico** ($\Delta S = 0$, ou $s_2 = s_1$) quando for **adiabático e reversível** ao mesmo tempo.`,
        },
        {
          type: "formula",
          title: "Variação de entropia e processo isentrópico (calores específicos constantes)",
          text: r`Para **gás ideal**: $$\Delta s=c_p\ln\frac{T_2}{T_1}-R\ln\frac{P_2}{P_1}=c_v\ln\frac{T_2}{T_1}+R\ln\frac{v_2}{v_1}$$ Para **sólidos e líquidos** (incompressíveis): $\Delta s = c\ln\dfrac{T_2}{T_1}$. Quando o gás ideal passa por um processo **isentrópico** ($\Delta s = 0$): $$\frac{T_2}{T_1}=\left(\frac{P_2}{P_1}\right)^{(k-1)/k}=\left(\frac{v_1}{v_2}\right)^{k-1},\qquad Pv^k=\text{cte}$$`,
        },
        {
          type: "formula",
          title: "Eficiências isentrópicas de turbinas e compressores",
          text: r`$$\eta_T=\frac{w_T}{w_{Ts}}=\frac{h_1-h_2}{h_1-h_{2s}},\qquad \eta_C=\frac{w_{Cs}}{w_C}=\frac{h_{2s}-h_1}{h_2-h_1}$$ onde o estado $2s$ representa a saída ideal (mantendo $s_{2s} = s_1$ até a mesma pressão final $P_2$), e o estado $2$ representa a saída real.`,
        },
        {
          type: "warning",
          text: r`Para nunca inverter a fração da eficiência isentrópica, lembre que $\eta$ é sempre $\le 1$, ou seja, **o menor fica em cima**: a turbina real produz *menos* trabalho que a ideal ($\eta_T = w_{real}/w_s$), enquanto o compressor real consome *mais* trabalho que o ideal ($\eta_C = w_s/w_{real}$). Para gás ideal com $c_p$ constante, troque $\Delta h$ por $c_p\Delta T$ e o $c_p$ cancela na fração.`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Temperatura real na saída de um compressor",
          open: true,
          statement: r`Ar ($k = 1{,}4$) entra em um compressor adiabático a $100$ kPa e $300$ K e é comprimido até $800$ kPa. Sabendo que a eficiência isentrópica do compressor é $\eta_C = 0{,}80$, qual é a temperatura real de saída $T_2$?`,
          understand: r`A eficiência isentrópica sempre compara o equipamento real com um modelo ideal de mesma entrada e mesma pressão de saída, mas com entropia constante. Portanto, calculamos primeiro a temperatura ideal $T_{2s}$ e depois usamos $\eta_C$ para achar a temperatura real $T_2$.`,
          steps: [
            r`**Calcule a temperatura isentrópica $T_{2s}$** com $(k-1)/k = 0{,}4/1{,}4 \approx 0{,}2857$: $$T_{2s} = T_1\left(\frac{P_2}{P_1}\right)^{(k-1)/k} = 300\cdot\left(\frac{800}{100}\right)^{0{,}2857} = 300\cdot 8^{0{,}2857} \approx 300\cdot 1{,}811 = 543{,}4\text{ K}.$$`,
            r`**Escreva a eficiência isentrópica do compressor** em termos de temperatura (pois $\Delta h = c_p\Delta T$ para gás ideal): $$\eta_C = \frac{h_{2s} - h_1}{h_2 - h_1} = \frac{T_{2s} - T_1}{T_2 - T_1}.$$`,
            r`**Isole a temperatura real $T_2$:** $$T_2 - T_1 = \frac{T_{2s} - T_1}{\eta_C} = \frac{543{,}4 - 300}{0{,}80} = \frac{243{,}4}{0{,}80} = 304{,}3\text{ K} \implies T_2 = 300 + 304{,}3 \approx 604\text{ K}.$$`,
          ],
          answer: r`$T_2 \approx 604$ K`,
          pitfalls: [
            r`Multiplicar $T_{2s} - T_1$ por $0{,}80$ em vez de dividir: isso daria $T_2 < T_{2s}$, o que significaria que o compressor real gastou *menos* energia que o ideal — impossível.`,
          ],
          takeaway: r`Irreversibilidades em máquinas de escoamento sempre jogam a entalpia (e a temperatura, em gases ideais) da saída real *para cima* em relação ao estado $2s$.`,
        },
        {
          type: "checkpoint",
          question: r`Um gás dentro de um cilindro perfeitamente isolado ($\delta Q = 0$) expande rapidamente contra um pistão com atrito. O que podemos afirmar sobre $\Delta S$ do gás?`,
          options: [
            {
              label: r`$\Delta S = 0$, porque o processo é adiabático`,
              feedback: r`Armadilha clássica! Adiabático zera apenas o fluxo $\int \delta Q/T$, mas o atrito interno cria entropia ($S_{ger} > 0$).`,
            },
            {
              label: r`$\Delta S > 0$, porque há geração de entropia pelas irreversibilidades`,
              correct: true,
              feedback: r`Correto! Pelo balanço $\Delta S = \int \delta Q/T + S_{ger}$, como $\delta Q = 0$ e o processo real tem atrito ($S_{ger} > 0$), resulta $\Delta S = S_{ger} > 0$.`,
            },
            {
              label: r`$\Delta S < 0$, porque a temperatura do gás cai na expansão`,
              feedback: r`Cuidado: numa expansão adiabática a temperatura cai, mas o volume cresce — e num processo real adiabático com atrito, o balanço de entropia garante $\Delta S = S_{ger} > 0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "ciclos",
      title: "Ciclos de potência",
      blocks: [
        {
          type: "text",
          text: r`Usinas termelétricas, turbinas de aviões e motores de automóveis aplicam a Primeira e a Segunda Leis em sequência fechada: o fluido é comprimido, recebe calor em alta temperatura, expande produzindo trabalho e rejeita calor para recomeçar. O que diferencia os quatro ciclos clássicos é o **fluido** (vapor que muda de fase ou gás) e a forma como o calor entra.`,
        },
        {
          type: "recipe",
          title: "Os quatro ciclos clássicos passo a passo",
          steps: [
            r`**Rankine (usinas a vapor):** usa água mudando de fase em 4 equipamentos: bomba ($1\to2$), caldeira a pressão constante ($2\to3$), turbina ($3\to4$) e condensador ($4\to1$). A eficiência é $\eta=\dfrac{w_T-w_B}{q_{cald}}$ e aumenta quando elevamos a pressão da caldeira, superaquecemos o vapor, usamos reaquecimento ou baixamos a pressão do condensador.`,
            r`**Brayton (turbinas a gás e propulsão):** opera apenas com gás em escoamento: compressor isentrópico ($1\to2$), câmara de combustão a pressão constante ($2\to3$), turbina isentrópica ($3\to4$) e rejeição a pressão constante ($4\to1$). Para o ciclo ideal com razão de pressões $r_p = P_2/P_1$, $\eta = 1 - r_p^{-(k-1)/k}$.`,
            r`**Otto (motores a gasolina / ignição por centelha):** a faísca queima a mistura tão rápido que o calor entra a **volume constante** ($2\to3$), entre uma compressão ($1\to2$) e uma expansão ($3\to4$) isentrópicas. Com a taxa de compressão $r = V_{max}/V_{min}$, $\eta = 1 - r^{1-k}$.`,
            r`**Diesel (ignição por compressão):** o ar é comprimido sozinho até aquecer o combustível injetado gradualmente, fazendo o calor entrar a **pressão constante** ($2\to3$). Com taxa de compressão $r = V_{max}/V_{min}$ e razão de corte $r_c = V_3/V_2$, $\eta = 1 - r^{1-k}\left[\dfrac{r_c^k-1}{k(r_c-1)}\right]$.`,
          ],
        },
        {
          type: "compare",
          title: "Não confunda nas fórmulas dos ciclos a ar",
          left: {
            label: "Brayton vs. Otto nos expoentes",
            tone: "neutral",
            items: [
              r`**Brayton** usa razão de **pressões** ($r_p = P_2/P_1$), por isso o expoente é $-\dfrac{k-1}{k}$ (para $k=1{,}4$, dá $-0{,}2857$).`,
              r`**Otto e Diesel** usam razão de **volumes** ($r = V_{max}/V_{min}$), por isso o expoente é $1-k$ (para $k=1{,}4$, dá $-0{,}4$).`,
            ],
          },
          right: {
            label: "Por que o Diesel rende mais na rua?",
            tone: "neutral",
            items: [
              r`Para uma **mesma** taxa de compressão $r$, o fator entre colchetes do Diesel é maior que $1$, então $\eta_{Diesel} < \eta_{Otto}$.`,
              r`Mas no motor Otto $r$ é limitado ($\approx 8\text{ a }11$) para evitar autoignição. O Diesel comprime só ar, permitindo $r \approx 15\text{ a }22$ e eficiência prática maior.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado — Eficiência e trabalho líquido no ciclo Otto",
          open: true,
          statement: r`Um ciclo Otto ideal operando com ar ($k=1{,}4$) tem taxa de compressão $r=8$ e recebe $q_{in}=1200$ kJ/kg durante a combustão. Calcule a eficiência térmica $\eta$ e o trabalho líquido produzido por kg de ar.`,
          understand: r`No ciclo Otto ideal com calores específicos constantes, a eficiência depende exclusivamente da taxa de compressão $r$ e da razão $k = c_p/c_v$. Achada a eficiência, o trabalho líquido sai direto da definição $\eta = w_{liq}/q_{in}$.`,
          steps: [
            r`**Aplique a expressão da eficiência do ciclo Otto** com $r=8$ e $k=1{,}4$: $$\eta = 1 - r^{1-k} = 1 - 8^{1-1{,}4} = 1 - 8^{-0{,}4}.$$`,
            r`**Calcule a potência:** como $8^{0{,}4} \approx 2{,}297$, temos $8^{-0{,}4} = \dfrac{1}{2{,}297} \approx 0{,}4353$, logo $$\eta = 1 - 0{,}4353 = 0{,}5647 \approx 56{,}5\%.$$`,
            r`**Determine o trabalho líquido por massa de ar:** $$w_{liq} = \eta \cdot q_{in} = 0{,}5647 \cdot 1200 \approx 678\text{ kJ/kg}.$$`,
          ],
          answer: r`$\eta\approx 56{,}5\%$ e $w_{liq} \approx 678$ kJ/kg`,
          takeaway: r`Antes de escolher a fórmula, confira se o enunciado deu razão de volumes ($r$) ou razão de pressões ($r_p$).`,
        },
      ],
    },
    {
      id: "relacoes",
      title: "Relações termodinâmicas",
      blocks: [
        {
          type: "text",
          text: r`Não existe um aparelho capaz de medir diretamente a entropia $s$ ou a energia interna $u$ dentro de um tubo. Em laboratório, medimos apenas grandezas acessíveis — pressão $P$, volume específico $v$, temperatura $T$ e calores específicos. As **relações termodinâmicas** são a ponte matemática que permite calcular $u$, $h$ e $s$ a partir dessas medidas diretas.`,
        },
        {
          type: "formula",
          title: "Equações de Gibbs e potenciais termodinâmicos",
          text: r`$$du=T\,ds-P\,dv,\qquad dh=T\,ds+v\,dP$$ Com a energia de Helmholtz $a=u-Ts$ e a energia de Gibbs $g=h-Ts$: $$da=-s\,dT-P\,dv,\qquad dg=-s\,dT+v\,dP$$ Apesar de deduzidas a partir de um processo reversível ($\delta q_{rev}=T\,ds$ e $\delta w_{rev}=P\,dv$), essas equações ligam apenas **propriedades de estado**, portanto valem entre quaisquer dois estados de equilíbrio.`,
        },
        {
          type: "intuition",
          title: "Como obter as Relações de Maxwell sem decorar às cegas",
          text: r`Toda diferencial exata $dz = M\,dx + N\,dy$ satisfaz a igualdade das derivadas parciais mistas: $\left(\dfrac{\partial M}{\partial y}\right)_x = \left(\dfrac{\partial N}{\partial x}\right)_y$. Aplicando exatamente essa regra às quatro equações acima ($du, dh, da, dg$), transformamos derivadas parciais da entropia $s$ em derivadas envolvendo só $P$, $v$ e $T$! Um macete para conferir o sinal: quando a equação geradora tem um termo $+$ e outro $-$ ($du$ e $dg$), a relação de Maxwell ganha sinal negativo; quando os dois termos têm o mesmo sinal ($dh$ e $da$), os dois lados ficam com sinal $+$.`,
        },
        {
          type: "formula",
          title: "Relações de Maxwell",
          text: r`$$\left(\frac{\partial T}{\partial v}\right)_s=-\left(\frac{\partial P}{\partial s}\right)_v,\qquad \left(\frac{\partial T}{\partial P}\right)_s=\left(\frac{\partial v}{\partial s}\right)_P$$ $$\left(\frac{\partial s}{\partial v}\right)_T=\left(\frac{\partial P}{\partial T}\right)_v,\qquad \left(\frac{\partial s}{\partial P}\right)_T=-\left(\frac{\partial v}{\partial T}\right)_P$$`,
        },
        {
          type: "formula",
          title: "Equação de Clapeyron e aproximação de Clausius-Clapeyron",
          text: r`$$\left(\frac{dP}{dT}\right)_{sat}=\frac{h_{fg}}{T\,v_{fg}}$$ Aplicando a terceira relação de Maxwell numa mudança de fase (onde $P$ e $T$ permanecem constantes), obtemos a inclinação exata da curva de saturação. Em pressões baixas, desprezando $v_f$ frente a $v_g$ e modelando o vapor como gás ideal ($v_g = RT/P$), a integração com $h_{fg}$ constante leva à equação de **Clausius-Clapeyron**: $$\ln\frac{P_2}{P_1}\approx\frac{h_{fg}}{R}\left(\frac{1}{T_1}-\frac{1}{T_2}\right)$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Estimando pressão de saturação por Clausius-Clapeyron",
          open: true,
          statement: r`Sabendo que a água ferve a $100$ °C ($373{,}15$ K) sob $P_1 = 101{,}3$ kPa com $h_{fg} = 2257$ kJ/kg, estime a pressão de saturação a $120$ °C ($393{,}15$ K). Dado para o vapor d'água: $R = 0{,}4615$ kJ/(kg·K).`,
          understand: r`Queremos ligar duas pressões e duas temperaturas ao longo da curva de saturação líquido-vapor usando a equação de Clausius-Clapeyron. Como $h_{fg}$ e $R$ estão ambos por quilograma, a razão $h_{fg}/R$ tem unidade de kelvin e combina diretamente com $1/T_1 - 1/T_2$.`,
          steps: [
            r`**Calcule a diferença dos inversos das temperaturas absolutas:** $$\frac{1}{T_1} - \frac{1}{T_2} = \frac{1}{373{,}15} - \frac{1}{393{,}15} \approx 0{,}0026799 - 0{,}0025436 = 0{,}0001363\text{ K}^{-1}.$$`,
            r`**Calcule o termo $\ln(P_2/P_1)$:** $$\ln\frac{P_2}{P_1} = \frac{2257}{0{,}4615} \cdot 0{,}0001363 \approx 4890{,}6 \cdot 0{,}0001363 \approx 0{,}6667.$$`,
            r`**Exponencie os dois lados e ache $P_2$:** $$\frac{P_2}{P_1} = e^{0{,}6667} \approx 1{,}948 \implies P_2 \approx 101{,}3 \cdot 1{,}948 \approx 197{,}3\text{ kPa}.$$`,
          ],
          answer: r`$P_2 \approx 197$ kPa (valor real de tabela: $198{,}5$ kPa)`,
          pitfalls: [
            r`Usar $\bar R = 8{,}314$ kJ/(kmol·K) com $h_{fg}$ em kJ/kg: misturar base molar com base mássica gera um erro de fator $M = 18{,}015$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Na equação de Clausius-Clapeyron, $\ln\dfrac{P_2}{P_1} = \dfrac{h_{fg}}{R}\left(\dfrac{1}{T_1}-\dfrac{1}{T_2}\right)$, quais unidades devem ser usadas?`,
          options: [
            {
              label: r`$T$ em kelvin, com $h_{fg}$ e $R$ na mesma base (ambos mássicos ou ambos molares)`,
              correct: true,
              feedback: r`Perfeito! Assim $h_{fg}/R$ fica em kelvin e cancela exatamente com $\text{K}^{-1}$ vindo de $(1/T_1 - 1/T_2)$, deixando o argumento de $\ln(P_2/P_1)$ adimensional.`,
            },
            {
              label: r`$T$ em °C, desde que $P_1$ e $P_2$ estejam em kPa`,
              feedback: r`Não! A integração de $dT/T^2$ só dá $1/T_1 - 1/T_2$ com $T$ na escala absoluta em kelvin.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Máquina recebe $500$ kJ e rejeita $300$ kJ. Eficiência?`, r`$1-Q_L/Q_H$.`, [r`$1-0{,}6$.`], r`$40\%$`),
      ex(r`Eficiência de Carnot entre $600$ K e $300$ K.`, r`$1-T_L/T_H$.`, [r`$1-0{,}5$.`], r`$50\%$`),
      ex(r`Geladeira retira $300$ kJ consumindo $100$ kJ. COP?`, r`$Q_L/W$.`, [r`$300/100$.`], r`$3$`),
      ex(r`Uma máquina entre $1000$ K e $300$ K diz ter eficiência de $75\%$. É possível?`, r`Compare com Carnot.`, [r`$\eta_{Carnot}=1-0{,}3=70\%$.`], r`Não: passa do limite de Carnot ($70\%$)`),
      ex(r`Num processo adiabático reversível, quanto vale $\Delta S$?`, r`$\delta Q=0$ e $S_{ger}=0$.`, [r`Nada entra nem é gerado.`], r`$\Delta S=0$ (isentrópico)`),
    ],
    [
      ex(r`$2$ kg de água aquecidos de $300$ K a $350$ K ($c=4{,}18$). $\Delta S$?`, r`$mc\ln(T_2/T_1)$.`, [r`$8{,}36\ln(1{,}1667)=8{,}36\cdot0{,}1542$.`], r`$\approx1{,}29$ kJ/K`),
      ex(r`Ar comprimido isentropicamente de $100$ kPa e $300$ K até $800$ kPa. Temperatura final?`, r`$T_2=T_1(P_2/P_1)^{0{,}2857}$.`, [r`$8^{0{,}2857}=1{,}811$.`], r`$\approx543$ K`),
      ex(r`Brayton ideal com $r_p=10$ e $k=1{,}4$. Eficiência?`, r`$1-r_p^{-(k-1)/k}$.`, [r`$10^{0{,}2857}=1{,}931$.`, r`$1-\frac1{1{,}931}$.`], r`$\approx48\%$`),
      ex(r`Bomba de calor de Carnot entre $5$ °C e $35$ °C. COP de aquecimento?`, r`$\frac{T_H}{T_H-T_L}$ em kelvin.`, [r`$\frac{308}{30}$.`], r`$\approx10{,}3$`),
      ex(r`Turbina: $h_1=3400$, $h_{2s}=2400$ kJ/kg, $\eta_T=0{,}85$. Entalpia real de saída?`, r`$h_1-h_2=\eta_T(h_1-h_{2s})$.`, [r`$h_1-h_2=850$.`], r`$h_2=2550$ kJ/kg`),
    ],
    [
      ex(r`Ar de $100$ kPa e $300$ K para $200$ kPa e $400$ K. $\Delta s$?`, r`$c_p\ln\frac{T_2}{T_1}-R\ln\frac{P_2}{P_1}$.`, [r`$1{,}005\ln1{,}333=0{,}289$; $0{,}287\ln2=0{,}199$.`], r`$\Delta s\approx0{,}090$ kJ/kg·K`),
      ex(r`Rankine: turbina produz $1000$ kJ/kg, bomba consome $10$ kJ/kg, caldeira fornece $2900$ kJ/kg. Eficiência?`, r`$\frac{W_T-W_B}{Q_{in}}$.`, [r`$\frac{990}{2900}$.`], r`$\approx34\%$`),
      ex(r`Compressor: $T_1=300$ K, $T_{2s}=543$ K, $\eta_C=0{,}8$ (ar, $c_p$ constante). Temperatura real de saída?`, r`$T_2-T_1=\frac{T_{2s}-T_1}{\eta_C}$.`, [r`$\frac{243}{0{,}8}=303{,}8$.`], r`$\approx604$ K`),
      ex(r`$1$ kg de água a $90$ °C se mistura com $1$ kg a $10$ °C num recipiente isolado. Entropia gerada? ($c=4{,}18$)`, r`$T_f=50$ °C. Some os $\Delta S$.`, [r`$\Delta S_q=4{,}18\ln\frac{323}{363}=-0{,}488$; $\Delta S_f=4{,}18\ln\frac{323}{283}=0{,}553$.`], r`$S_{ger}\approx0{,}065$ kJ/K`),
      ex(r`Otto com $r=10$, $k=1{,}4$, recebe $800$ kJ/kg. Trabalho líquido?`, r`$\eta=1-r^{-0{,}4}$.`, [r`$\eta=1-\frac1{2{,}512}=0{,}602$.`, r`$W=0{,}602\cdot800$.`], r`$\approx482$ kJ/kg`),
    ],
    [
      ex(r`Mostre que, para um gás ideal, $\left(\frac{\partial s}{\partial v}\right)_T=\frac Rv$.`, r`Use Maxwell: $\left(\frac{\partial s}{\partial v}\right)_T=\left(\frac{\partial P}{\partial T}\right)_v$.`, [r`$P=RT/v$, então $\left(\frac{\partial P}{\partial T}\right)_v=\frac Rv$.`], r`$\left(\frac{\partial s}{\partial v}\right)_T=\frac Rv$`),
      ex(r`Água: a $100$ °C, $h_{fg}=2257$ kJ/kg. Estime a pressão de saturação a $110$ °C por Clausius-Clapeyron ($R=0{,}4615$, $P_1=101{,}3$ kPa).`, r`$\ln\frac{P_2}{P_1}=\frac{h_{fg}}R\left(\frac1{T_1}-\frac1{T_2}\right)$.`, [r`$\frac1{373}-\frac1{383}=7{,}0\times10^{-5}$.`, r`$\frac{2257}{0{,}4615}\cdot7{,}0\times10^{-5}=0{,}342$; $e^{0{,}342}=1{,}408$.`], r`$P_2\approx143$ kPa (tabela: $143{,}4$ kPa)`),
      ex(r`Uma usina rejeita $300$ MW num rio a $300$ K e recebe calor a $800$ K com eficiência $40\%$. Qual seria o calor rejeitado se fosse Carnot, para a mesma potência?`, r`Ache $W$ e $\eta_{Carnot}$.`, [r`$Q_H=500$ MW, $W=200$ MW.`, r`$\eta_C=0{,}625$; $Q_H'=\frac{200}{0{,}625}=320$; $Q_L'=120$ MW.`], r`$120$ MW`),
      ex(r`Brayton: $T_1=300$ K, $r_p=8$, $T_3=1300$ K, ideal ($c_p=1{,}005$, $k=1{,}4$). Trabalho líquido por kg?`, r`$T_2=T_1r_p^{0{,}2857}$, $T_4=T_3/r_p^{0{,}2857}$.`, [r`$r_p^{0{,}2857}=1{,}811$: $T_2=543$, $T_4=718$ K.`, r`$W=c_p[(1300-718)-(543-300)]=1{,}005\cdot339$.`], r`$\approx341$ kJ/kg`),
      ex(r`Prove que nenhuma máquina pode ter $\eta>\eta_{Carnot}$ usando entropia.`, r`Balanço de entropia no ciclo.`, [r`No ciclo, $\Delta S=0$: $-\frac{Q_H}{T_H}+\frac{Q_L}{T_L}=S_{ger}\ge0$ (visto pelos reservatórios).`, r`Então $\frac{Q_L}{Q_H}\ge\frac{T_L}{T_H}$ e $\eta=1-\frac{Q_L}{Q_H}\le1-\frac{T_L}{T_H}$.`], r`$\eta\le1-T_L/T_H$, com igualdade só se reversível`),
    ],
  ],
  moreTopics: [],
};

export const misturasPsicrometria: Lesson = {
  slug: "misturas-reacoes-e-psicrometria",
  title: "Misturas, Reações e Psicrometria",
  summary:
    "Misturas de gases ideais, ar úmido e carta psicrométrica, combustão, ar teórico e poder calorífico.",
  goals: [
    "Usar frações molares, pressões parciais e propriedades de misturas",
    "Calcular umidade absoluta, umidade relativa e ponto de orvalho",
    "Analisar processos de condicionamento de ar",
    "Balancear reações de combustão com ar teórico e em excesso",
    "Calcular o calor de combustão a partir das entalpias de formação",
  ],
  sections: [
    {
      id: "misturas",
      title: "Misturas de gases ideais",
      blocks: [
        {
          type: "text",
          text: r`Na engenharia, quase sempre lidamos com misturas de gases em vez de um gás puro — do ar que entra num motor aos gases que saem pelo escapamento. Quando a pressão é baixa o suficiente para cada componente se comportar como gás ideal, podemos descrever a mistura inteira apenas pela sua composição e pelas propriedades individuais de cada gás.`,
        },
        {
          type: "formula",
          title: "Frações molares, frações mássicas e massa molar aparente",
          text: r`$$y_i=\frac{n_i}{n_{total}},\qquad mf_i=\frac{m_i}{m_{total}},\qquad M_{mist}=\sum y_iM_i,\qquad mf_i=\frac{y_iM_i}{M_{mist}}$$ onde $y_i$ é a fração molar, $mf_i$ é a fração mássica e $M_i$ é a massa molar do componente $i$ (com $\sum y_i = 1$ e $\sum mf_i = 1$). A constante do gás da mistura vale $R_{mist} = \dfrac{\bar R}{M_{mist}}$. Para o ar seco, $M \approx 28{,}97$ kg/kmol.`,
        },
        {
          type: "compare",
          title: "Lei de Dalton vs. Lei de Amagat",
          left: {
            label: "Dalton (pressões parciais)",
            tone: "neutral",
            items: [
              r`Cada gás é imaginado ocupando sozinho o **volume total $V$** na temperatura $T$ da mistura.`,
              r`As pressões parciais somam a pressão total: $P = \sum P_i$.`,
              r`Para gases ideais, a pressão parcial é proporcional à fração molar: $P_i = y_i P$.`,
            ],
          },
          right: {
            label: "Amagat (volumes parciais)",
            tone: "neutral",
            items: [
              r`Cada gás é imaginado na **pressão total $P$** e temperatura $T$ da mistura.`,
              r`Os volumes parciais somam o volume total: $V = \sum V_i$.`,
              r`Para gases ideais, a fração volumétrica coincide com a molar: $V_i/V = y_i$.`,
            ],
          },
        },
        {
          type: "text",
          text: r`As propriedades da mistura são médias ponderadas dos componentes, respeitando a base de cada grandeza: propriedades **por quilograma** ($u, h, c_p, c_v$) usam a **fração mássica** ($c_{p,mist} = \sum mf_i\,c_{p,i}$), enquanto propriedades **por kmol** ($\bar u, \bar h, \bar c_p$) usam a **fração molar** ($\bar c_{p,mist} = \sum y_i\,\bar c_{p,i}$).`,
        },
        {
          type: "warning",
          text: r`**Nunca misture as bases!** Um erro clássico de prova é multiplicar $c_{p,i}$ em kJ/(kg·K) pela fração molar $y_i$. Se o enunciado deu porcentagens em *volume* ou *mols* ($y_i$), converta primeiro para frações mássicas ($mf_i = y_i M_i / M_{mist}$) antes de calcular o $c_p$ mássico da mistura.`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Convertendo fração molar em mássica e achando cp",
          open: true,
          statement: r`Uma mistura de gases ideais a $200$ kPa tem $75\%$ de $\mathrm{N_2}$ ($M=28$ kg/kmol, $c_p=1{,}039$ kJ/(kg·K)) e $25\%$ de $\mathrm{CO_2}$ ($M=44$ kg/kmol, $c_p=0{,}846$ kJ/(kg·K)) em base molar. Calcule a pressão parcial do $\mathrm{CO_2}$, a massa molar da mistura e o $c_p$ em base mássica.`,
          understand: r`A pressão parcial sai direto da fração molar pela Lei de Dalton. Porém, como os valores de $c_p$ são por quilograma, precisamos achar primeiro as frações mássicas $mf_i$ usando a massa molar aparente da mistura.`,
          steps: [
            r`**Pressão parcial do $\mathrm{CO_2}$ (Dalton):** $$P_{\mathrm{CO_2}} = y_{\mathrm{CO_2}}\,P = 0{,}25 \cdot 200 = 50\text{ kPa}.$$`,
            r`**Massa molar da mistura:** $$M_{mist} = y_{\mathrm{N_2}}M_{\mathrm{N_2}} + y_{\mathrm{CO_2}}M_{\mathrm{CO_2}} = 0{,}75 \cdot 28 + 0{,}25 \cdot 44 = 21 + 11 = 32\text{ kg/kmol}.$$`,
            r`**Converta para frações mássicas:** $$mf_{\mathrm{N_2}} = \frac{21}{32} = 0{,}65625,\qquad mf_{\mathrm{CO_2}} = \frac{11}{32} = 0{,}34375.$$`,
            r`**Calcule o $c_p$ ponderado pela massa:** $$c_{p,mist} = 0{,}65625 \cdot 1{,}039 + 0{,}34375 \cdot 0{,}846 \approx 0{,}682 + 0{,}291 = 0{,}973\text{ kJ/(kg}\cdot\text{K)}.$$`,
          ],
          answer: r`$P_{\mathrm{CO_2}} = 50$ kPa, $M_{mist} = 32$ kg/kmol e $c_{p,mist} \approx 0{,}973$ kJ/(kg·K)`,
          takeaway: r`Na fórmula $M_{mist} = \sum y_i M_i$, cada parcela $y_i M_i$ já é a massa daquele gás em $1$ kmol da mistura — dividir pelo total $M_{mist}$ dá $mf_i$ na hora.`,
        },
        {
          type: "checkpoint",
          question: r`Um tanque contém $50\%$ de $\mathrm{H_2}$ ($M=2$ kg/kmol) e $50\%$ de $\mathrm{O_2}$ ($M=32$ kg/kmol) em **base molar**. A fração mássica de $\mathrm{O_2}$ também vale $50\%$?`,
          options: [
            {
              label: r`Sim, porque metade das moléculas são de cada gás`,
              feedback: r`Mesmo havendo o mesmo número de moléculas de cada tipo, as moléculas têm massas muito diferentes!`,
            },
            {
              label: r`Não: cada molécula de $\mathrm{O_2}$ pesa $16$ vezes mais que uma de $\mathrm{H_2}$, então a massa é quase toda de $\mathrm{O_2}$`,
              correct: true,
              feedback: r`Exato! $M_{mist} = 0{,}5\cdot 2 + 0{,}5\cdot 32 = 17$ kg/kmol, logo $mf_{\mathrm{O_2}} = 16/17 \approx 94{,}1\%$, enquanto $mf_{\mathrm{H_2}} \approx 5{,}9\%$.`,
            },
          ],
        },
      ],
    },
    {
      id: "psicrometria",
      title: "Ar úmido e psicrometria",
      blocks: [
        {
          type: "text",
          text: r`O ar atmosférico é uma mistura de **ar seco** e **vapor d'água**. Embora os dois possam ser tratados como gases ideais na pressão ambiente, há uma diferença essencial em relação à seção anterior: o vapor d'água pode **condensar** quando o ar esfria ou recebe umidade demais. A **psicrometria** estuda exatamente esse equilíbrio em sistemas de climatização e torres de resfriamento.`,
        },
        {
          type: "formula",
          title: "Umidade absoluta (ω) e umidade relativa (φ)",
          text: r`$$\omega=\frac{m_v}{m_a}=0{,}622\,\frac{P_v}{P-P_v},\qquad \phi=\frac{P_v}{P_g(T)}$$ onde $P = P_a + P_v$ é a pressão total do ar úmido, $P_v$ é a pressão parcial do vapor d'água, $P_g(T) = P_{sat}(T)$ é a pressão de saturação da água na temperatura do ar, e o fator $0{,}622$ vem da razão $M_{\mathrm{H_2O}}/M_{ar} = 18{,}015/28{,}97$.`,
        },
        {
          type: "compare",
          title: "Umidade absoluta (ω) vs. Umidade relativa (φ)",
          left: {
            label: "Umidade absoluta ω",
            tone: "neutral",
            items: [
              r`Mede a **massa real de vapor** ($m_v$) por kg de ar seco.`,
              r`Só muda se água entrar no ar (evaporação) ou sair dele (condensação).`,
              r`Aquecer ou esfriar o ar sem condensar mantém $\omega$ **constante**.`,
            ],
          },
          right: {
            label: "Umidade relativa φ",
            tone: "neutral",
            items: [
              r`Mede o quão perto o ar está de saturar ($\phi = 100\%$ quando $P_v = P_g$).`,
              r`Depende fortemente da temperatura porque $P_g(T)$ sobe rápido quando esquenta.`,
              r`Aquecer o ar sem tirar água faz $P_g(T)$ subir e **$\phi$ cair**.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Entalpia do ar úmido (por kg de ar seco)",
          text: r`$$h=h_a+\omega\,h_v\approx c_{p,a}T+\omega\,h_g(T)\approx1{,}005\,T+\omega(2501+1{,}82\,T)$$ em **kJ por kg de ar seco**, com $T$ em °C. Todas as propriedades na psicrometria são referenciadas a $1$ kg de ar seco ($\dot m_a$), porque a massa de ar seco se conserva do começo ao fim do equipamento enquanto a água varia.`,
        },
        {
          type: "intuition",
          title: "Ponto de orvalho, bulbo úmido e carta psicrométrica",
          text: r`Se você esfriar o ar mantendo $\omega$ e $P$ constantes, $P_v$ não muda, mas $P_g(T)$ vai caindo até encontrar $P_v$: essa temperatura limite em que surge a primeira gota de condensação é o **ponto de orvalho** $T_{orv} = T_{sat}(P_v)$ (é por isso que uma lata gelada abaixo de $T_{orv}$ fica molhada por fora). Já a **temperatura de bulbo úmido** ($T_{bu}$) é lida por um termômetro envolvido em pano molhado: quanto mais seco está o ar, mais água evapora do pano e mais $T_{bu}$ cai abaixo da temperatura normal (**bulbo seco** $T_{bs}$). Na **carta psicrométrica**, basta conhecer duas propriedades (por exemplo $T_{bs}$ e $\phi$) para ler todas as outras diretamente no gráfico.`,
        },
        {
          type: "recipe",
          title: "Os quatro processos clássicos de condicionamento de ar",
          steps: [
            r`**Aquecimento ou resfriamento simples:** sem adição nem remoção de água, $\omega$ é constante (linha horizontal na carta). Aquecer reduz $\phi$; resfriar eleva $\phi$ até chegar a $100\%$ no ponto de orvalho.`,
            r`**Resfriamento com desumidificação:** ao passar por uma serpentina abaixo de $T_{orv}$, parte do vapor condensa e sai como líquido ($\dot m_{cond} = \dot m_a(\omega_1 - \omega_2)$), deixando o ar mais frio e com menor $\omega$.`,
            r`**Resfriamento evaporativo:** borrifar água num ar quente e seco sem trocar calor com o exterior segue praticamente uma linha de $T_{bu}$ constante — a temperatura $T_{bs}$ cai enquanto $\omega$ sobe.`,
            r`**Mistura adiabática de duas correntes:** na carta psicrométrica, o estado final fica sobre o **segmento de reta** entre os dois estados de entrada, mais próximo da corrente com maior vazão mássica de ar seco $\dot m_a$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado — Umidade absoluta e entalpia do ar ambiente",
          open: true,
          statement: r`Ar atmosférico a $25$ °C e $100$ kPa possui umidade relativa $\phi=60\%$ (dado: $P_g(25^\circ\text{C})=3{,}17$ kPa). Calcule a umidade absoluta $\omega$ e a entalpia específica $h$ por kg de ar seco.`,
          understand: r`Com a temperatura e a umidade relativa $\phi$, achamos primeiro a pressão parcial do vapor $P_v$. A partir de $P_v$ e da pressão total $P$, calculamos $\omega$ e então substituímos na expressão de entalpia.`,
          steps: [
            r`**Calcule a pressão parcial do vapor $P_v$:** $$P_v = \phi\,P_g(25^\circ\text{C}) = 0{,}60 \cdot 3{,}17 = 1{,}902\text{ kPa}.$$`,
            r`**Determine a umidade absoluta $\omega$** (note que a pressão do ar seco é $P_a = P - P_v = 100 - 1{,}902 = 98{,}10$ kPa): $$\omega = 0{,}622 \cdot \frac{P_v}{P - P_v} = 0{,}622 \cdot \frac{1{,}902}{98{,}10} \approx 0{,}0121\text{ kg de vapor / kg de ar seco}.$$`,
            r`**Calcule a entalpia $h$** usando $T = 25$ °C: $$h \approx 1{,}005 \cdot 25 + 0{,}0121 \cdot (2501 + 1{,}82 \cdot 25) = 25{,}13 + 0{,}0121 \cdot 2546{,}5 \approx 55{,}9\text{ kJ/kg de ar seco}.$$`,
          ],
          answer: r`$\omega \approx 0{,}0121$ kg/kg ar seco e $h \approx 55{,}9$ kJ/kg ar seco`,
          pitfalls: [
            r`Colocar $P_g$ em vez de $P_v$ na fórmula de $\omega$, ou esquecer de subtrair $P_v$ da pressão total no denominador ($P - P_v$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Num dia frio, ar externo a $10$ °C e $\phi = 80\%$ é captado e aquecido até $25$ °C dentro de uma sala, sem umidificador nem condensação. O que acontece com $\omega$ e $\phi$?`,
          options: [
            {
              label: r`$\omega$ permanece constante e $\phi$ diminui`,
              correct: true,
              feedback: r`Isso mesmo! Como nenhuma água entrou ou saiu, a umidade absoluta $\omega$ (e $P_v$) não muda; mas ao aquecer, $P_g(T)$ aumenta bastante, derrubando $\phi = P_v/P_g$ e deixando o ar interno bem mais seco.`,
            },
            {
              label: r`$\omega$ diminui e $\phi$ diminui`,
              feedback: r`Atenção: $\omega$ só diminui se houver condensação (retirada de água), o que não acontece ao aquecer o ar.`,
            },
            {
              label: r`$\omega$ permanece constante e $\phi$ aumenta`,
              feedback: r`Ao contrário: ar mais quente comporta mais vapor ($P_g$ cresce), então a mesma quantidade de água representa uma fração menor da saturação ($\phi$ cai).`,
            },
          ],
        },
      ],
    },
    {
      id: "combustao",
      title: "Reações de combustão",
      blocks: [
        {
          type: "text",
          text: r`Em motores, turbinas a gás e caldeiras, a energia térmica vem de uma reação química de **combustão**. Na **combustão completa**, todo carbono do combustível vira $\mathrm{CO_2}$, todo hidrogênio vira $\mathrm{H_2O}$ e todo enxofre vira $\mathrm{SO_2}$ (se faltar oxigênio, aparecem $\mathrm{CO}$ ou fuligem — combustão incompleta). Como o ar atmosférico seco tem aproximadamente $21\%$ de $\mathrm{O_2}$ e $79\%$ de $\mathrm{N_2}$ em base molar, cada $1$ kmol de $\mathrm{O_2}$ vem acompanhado de $79/21 \approx 3{,}76$ kmol de $\mathrm{N_2}$, formando o modelo $\mathrm{O_2} + 3{,}76\,\mathrm{N_2}$ ($4{,}76$ kmol de ar no total, com $M_{ar} \approx 28{,}97$ kg/kmol).`,
        },
        {
          type: "formula",
          title: "Ar teórico e relação ar-combustível (AC)",
          text: r`$$\mathrm{C_xH_y}+a\,(\mathrm{O_2}+3{,}76\,\mathrm{N_2})\to x\,\mathrm{CO_2}+\tfrac y2\,\mathrm{H_2O}+3{,}76a\,\mathrm{N_2},\qquad a=x+\tfrac y4$$ $$AC=\frac{m_{ar}}{m_{comb}},\qquad m_{ar}=4{,}76\,a_{\text{real}}\cdot 28{,}97\text{ kg (por kmol de combustível)}$$ onde $a$ é a quantidade mínima (teórica ou estequiométrica) de $\mathrm{O_2}$ para queimar $1$ kmol de combustível sem sobras.`,
        },
        {
          type: "text",
          text: r`Na prática, queimadores usam **excesso de ar** para evitar que falte oxigênio em alguma região da câmara. O nitrogênio não reage (em primeira aproximação), mas entra e sai levando energia e reduzindo a temperatura de chama; já o excesso de $\mathrm{O_2}$ aparece intacto nos produtos.`,
        },
        {
          type: "warning",
          text: r`**Atenção à diferença entre "% de ar teórico" e "% de excesso de ar":** usar **$150\%$ de ar teórico** significa fornecer $1{,}5\,a$ de oxigênio (ou seja, **$50\%$ de excesso**, sobrando $0{,}5\,a$ de $\mathrm{O_2}$ nos produtos). Já **$150\%$ de excesso de ar** equivaleria a $250\%$ de ar teórico ($2{,}5\,a$)!`,
        },
        {
          type: "formula",
          title: "Calor de reação e Poder Calorífico (PCS e PCI)",
          text: r`$$Q=\sum_{prod}n\,(\bar h_f^\circ+\Delta\bar h)-\sum_{reag}n\,(\bar h_f^\circ+\Delta\bar h)$$ onde $\bar h_f^\circ$ é a entalpia de formação padrão ($0$ para elementos puros estáveis como $\mathrm{O_2}$ e $\mathrm{N_2}$ a $25$ °C e $1$ atm) e $\Delta\bar h = \bar h(T) - \bar h(25^\circ\text{C})$. Para o calor liberado a $25$ °C por kg de combustível: no **PCS** (Poder Calorífico Superior), a $\mathrm{H_2O}$ dos produtos está **líquida**; no **PCI** (Inferior), sai como **vapor**, e a diferença é o calor latente da água formada: $PCS - PCI = \dfrac{m_{\mathrm{H_2O}}}{m_{comb}}\,h_{fg}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Combustão do propano com 120% de ar teórico",
          open: true,
          statement: r`Propano ($\mathrm{C_3H_8}$, $M=44$ kg/kmol) sofre combustão completa com $120\%$ de ar teórico ($20\%$ de excesso de ar). Escreva a reação balanceada para $1$ kmol de propano e calcule a relação ar-combustível ($AC$) em base mássica.`,
          understand: r`Balanceamos primeiro os produtos de carbono e hidrogênio para achar o ar teórico $a = x + y/4$. Depois multiplicamos a entrada de ar por $1{,}20$ e colocamos o oxigênio não consumido do lado dos produtos.`,
          steps: [
            r`**Calcule o oxigênio teórico $a$** para $x=3$ e $y=8$: $$a = 3 + \frac{8}{4} = 5\text{ kmol de }\mathrm{O_2}.$$`,
            r`**Aplique $120\%$ de ar teórico:** entram $1{,}2 \cdot 5 = 6$ kmol de $\mathrm{O_2}$ (trazendo $6 \cdot 3{,}76 = 22{,}56$ kmol de $\mathrm{N_2}$). Como a queima consome $5$ kmol de $\mathrm{O_2}$, sobra $6 - 5 = 1$ kmol de $\mathrm{O_2}$ nos produtos: $$\mathrm{C_3H_8} + 6\,(\mathrm{O_2} + 3{,}76\,\mathrm{N_2}) \to 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O} + 1\,\mathrm{O_2} + 22{,}56\,\mathrm{N_2}.$$`,
            r`**Calcule a massa de ar e a razão $AC$** (total de mols de ar $= 6 \cdot 4{,}76 = 28{,}56$ kmol): $$m_{ar} = 28{,}56 \cdot 28{,}97 \approx 827{,}4\text{ kg},\qquad AC = \frac{m_{ar}}{m_{comb}} = \frac{827{,}4}{1 \cdot 44} \approx 18{,}8\text{ kg ar/kg propano}.$$`,
          ],
          answer: r`$\mathrm{C_3H_8}+6(\mathrm{O_2}+3{,}76\mathrm{N_2})\to 3\mathrm{CO_2}+4\mathrm{H_2O}+\mathrm{O_2}+22{,}56\mathrm{N_2}$ e $AC \approx 18{,}8$ kg ar/kg comb.`,
          takeaway: r`Balanceie sempre o combustível primeiro para achar $a$, multiplique pelo fator de ar ($1{,}2$ para $120\%$) e lance o $\mathrm{O_2}$ que sobrar nos produtos.`,
        },
        {
          type: "checkpoint",
          question: r`Por que o Poder Calorífico Superior (PCS) de um hidrocarboneto é sempre maior que o Poder Calorífico Inferior (PCI)?`,
          options: [
            {
              label: r`Porque no PCS o combustível é queimado com oxigênio puro`,
              feedback: r`Não — ambos se referem à combustão completa com o mesmo combustível e reagentes. A diferença está no estado físico da água nos produtos.`,
            },
            {
              label: r`Porque no PCS a água formada nos produtos condensa para líquido, liberando o calor latente $h_{fg}$ extra`,
              correct: true,
              feedback: r`Exato! Quando o vapor d'água nos gases de exaustão condensa até $25$ °C, ele devolve sua entalpia de vaporização $h_{fg}$, aumentando o calor total liberado.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Mistura com $2$ kmol de $\mathrm{N_2}$ e $1$ kmol de $\mathrm{O_2}$ a $300$ kPa. Pressão parcial do $\mathrm{O_2}$?`, r`$P_i=y_iP$.`, [r`$y=\frac13$.`], r`$100$ kPa`),
      ex(r`Massa molar de uma mistura com $y_{N_2}=0{,}8$ e $y_{O_2}=0{,}2$.`, r`$\sum y_iM_i$.`, [r`$0{,}8\cdot28+0{,}2\cdot32=22{,}4+6{,}4$.`], r`$28{,}8$ kg/kmol`),
      ex(r`Ar a $30$ °C com $P_v=2{,}12$ kPa e $P_g=4{,}25$ kPa. Umidade relativa?`, r`$\phi=P_v/P_g$.`, [r`$\frac{2{,}12}{4{,}25}$.`], r`$\approx50\%$`),
      ex(r`Ao aquecer ar úmido sem adicionar água, o que acontece com $\omega$ e $\phi$?`, r`A massa de vapor não muda; $P_g$ sobe.`, [r`$\omega$ constante; $P_g(T)$ aumenta, então $\phi$ cai.`], r`$\omega$ fica igual e $\phi$ diminui`),
      ex(r`Balanceie a combustão completa do metano com oxigênio puro.`, r`C → CO₂, H → H₂O.`, [r`$\mathrm{CH_4}+2\mathrm{O_2}\to\mathrm{CO_2}+2\mathrm{H_2O}$.`], r`$\mathrm{CH_4}+2\mathrm{O_2}\to\mathrm{CO_2}+2\mathrm{H_2O}$`),
    ],
    [
      ex(r`Ar a $100$ kPa com $P_v=2$ kPa. Umidade absoluta?`, r`$0{,}622\frac{P_v}{P-P_v}$.`, [r`$0{,}622\cdot\frac2{98}$.`], r`$\approx0{,}0127$ kg/kg ar seco`),
      ex(r`Ar com $P_v=1{,}7$ kPa. Ponto de orvalho? ($P_{sat}=1{,}7$ kPa a $15$ °C)`, r`$T_{orv}=T_{sat}(P_v)$.`, [r`Tabela: $1{,}7$ kPa corresponde a $15$ °C.`], r`$\approx15$ °C`),
      ex(r`Combustão do metano com ar teórico: quantos kmol de $\mathrm{N_2}$ por kmol de combustível?`, r`$a=2$; $\mathrm{N_2}=3{,}76a$.`, [r`$3{,}76\cdot2$.`], r`$7{,}52$ kmol`),
      ex(r`Relação ar-combustível teórica do metano (massa).`, r`$m_{ar}=4{,}76\cdot a\cdot28{,}97$; $M_{CH_4}=16$.`, [r`$4{,}76\cdot2\cdot28{,}97=275{,}8$ kg.`, r`$\frac{275{,}8}{16}$.`], r`$\approx17{,}2$ kg ar/kg combustível`),
      ex(r`Entalpia de ar úmido a $25$ °C com $\omega=0{,}01$.`, r`$1{,}005T+\omega(2501+1{,}82T)$.`, [r`$25{,}1+0{,}01\cdot2546{,}5=25{,}1+25{,}5$.`], r`$\approx50{,}6$ kJ/kg ar seco`),
    ],
    [
      ex(r`Propano $\mathrm{C_3H_8}$ queima com $150\%$ de ar teórico. Quantos kmol de $\mathrm{O_2}$ sobram por kmol de combustível?`, r`$a=x+\frac y4$.`, [r`$a=3+2=5$.`, r`$1{,}5a=7{,}5$; consome $5$; sobram $2{,}5$.`], r`$2{,}5$ kmol de $\mathrm{O_2}$`),
      ex(r`Calor de combustão do metano a $25$ °C com água como vapor: $\bar h_f^\circ$: $\mathrm{CH_4}=-74{,}85$, $\mathrm{CO_2}=-393{,}52$, $\mathrm{H_2O}(g)=-241{,}82$ MJ/kmol.`, r`$\sum$ produtos $-\sum$ reagentes.`, [r`Produtos: $-393{,}52-2\cdot241{,}82=-877{,}16$.`, r`$-877{,}16+74{,}85$.`], r`$-802{,}3$ MJ/kmol (PCI $\approx50$ MJ/kg)`),
      ex(r`Duas correntes de ar se misturam: $1$ kg/s com $\omega=0{,}005$ e $3$ kg/s com $\omega=0{,}013$ (vazões de ar seco). $\omega$ final?`, r`Média ponderada pelo ar seco.`, [r`$\frac{0{,}005+3\cdot0{,}013}{4}=\frac{0{,}044}{4}$.`], r`$0{,}011$ kg/kg ar seco`),
      ex(r`Ar a $30$ °C, $\omega=0{,}018$, é resfriado até $\omega=0{,}010$. Quanta água condensa por kg de ar seco, para $2$ kg/s de ar seco?`, r`$\dot m_{agua}=\dot m_a(\omega_1-\omega_2)$.`, [r`$2\cdot0{,}008$.`], r`$0{,}016$ kg/s`),
      ex(r`Mistura de $1$ kg de $\mathrm{CO_2}$ ($c_p=0{,}846$) e $3$ kg de $\mathrm{N_2}$ ($c_p=1{,}039$). $c_p$ da mistura?`, r`Média ponderada por massa.`, [r`$\frac{0{,}846+3\cdot1{,}039}{4}=\frac{3{,}963}{4}$.`], r`$\approx0{,}991$ kJ/kg·K`),
    ],
    [
      ex(r`PCS e PCI do metano diferem por quê? Calcule a diferença por kmol ($h_{fg}\approx44$ MJ/kmol de água a $25$ °C).`, r`Quantos kmol de água por kmol de $\mathrm{CH_4}$?`, [r`$2$ kmol de água; cada uma libera $44$ MJ ao condensar.`], r`A condensação da água: diferença de $88$ MJ/kmol`),
      ex(r`Octano $\mathrm{C_8H_{18}}$ com ar teórico: relação ar-combustível em massa ($M=114$).`, r`$a=8+\frac{18}4$.`, [r`$a=12{,}5$; $m_{ar}=4{,}76\cdot12{,}5\cdot28{,}97=1724$ kg.`, r`$\frac{1724}{114}$.`], r`$\approx15{,}1$ kg ar/kg combustível`),
      ex(r`Gases de combustão do metano com ar teórico a $100$ kPa: qual o ponto de orvalho? ($P_{sat}=15{,}8$ kPa a $55$ °C e $19{,}9$ kPa a $60$ °C)`, r`Produtos: $1\,\mathrm{CO_2}+2\,\mathrm{H_2O}+7{,}52\,\mathrm{N_2}$.`, [r`$y_{H_2O}=\frac2{10{,}52}=0{,}190$; $P_v=19{,}0$ kPa.`, r`Pela tabela, $P_{sat}=19{,}9$ kPa a $60$ °C, então pouco abaixo de $60$ °C.`], r`$\approx59$ °C`),
      ex(r`Resfriador evaporativo: ar a $40$ °C sai a $25$ °C sem trocar calor. Que temperatura mínima poderia atingir?`, r`O limite é saturar o ar.`, [r`O processo segue a linha de bulbo úmido constante; o mínimo é a $T$ de bulbo úmido da entrada.`], r`A temperatura de bulbo úmido do ar de entrada`),
      ex(r`Ar a $35$ °C e $\phi=40\%$ ($P_g=5{,}63$ kPa) é resfriado a pressão constante ($100$ kPa). Ele condensa ao chegar a $20$ °C ($P_g=2{,}34$ kPa)?`, r`Compare $P_v$ com $P_g(20\,°C)$.`, [r`$P_v=0{,}4\cdot5{,}63=2{,}25$ kPa.`, r`$2{,}25<2{,}34$: ainda não satura ($\phi\approx96\%$).`], r`Não: chega a $\phi\approx96\%$, ainda sem condensar`),
    ],
  ],
  moreTopics: [],
};
