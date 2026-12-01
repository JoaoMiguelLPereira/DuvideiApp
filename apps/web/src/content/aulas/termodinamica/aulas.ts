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
          type: "list",
          items: [
            r`**Sistema fechado** (massa de controle): quantidade fixa de matéria. Energia atravessa a fronteira, massa não. Exemplo: o gás num cilindro com pistão.`,
            r`**Volume de controle** (sistema aberto): uma região do espaço; massa e energia atravessam a superfície de controle. Exemplos: turbina, bocal, compressor.`,
            r`**Sistema isolado:** nem massa nem energia atravessam a fronteira.`,
          ],
        },
        {
          type: "text",
          text: r`**Propriedades intensivas** não dependem do tamanho ($T$, $P$, $\rho$); **extensivas** dependem ($m$, $V$, $U$). Dividindo uma extensiva pela massa obtém-se uma **específica**: $v=V/m$, $u=U/m$, $h=H/m$.`,
        },
        {
          type: "text",
          text: r`**Postulado de estado:** o estado de uma substância simples compressível fica definido por **duas** propriedades intensivas independentes. Atenção: na região de mudança de fase, $T$ e $P$ **não** são independentes (uma fixa a outra).`,
        },
        {
          type: "text",
          text: r`Um **processo** leva de um estado a outro: isotérmico ($T$ constante), isobárico ($P$), isocórico ($v$), adiabático (sem calor). Um **ciclo** volta ao estado inicial. Processo de **quase-equilíbrio** é lento o bastante para o sistema passar só por estados de equilíbrio.`,
        },
      ],
    },
    {
      id: "substancia-pura",
      title: "Substância pura e tabelas",
      blocks: [
        {
          type: "text",
          text: r`Aquecendo água a pressão constante: **líquido comprimido** → **líquido saturado** (f) → **mistura saturada** → **vapor saturado** (g) → **vapor superaquecido**. Na mistura, a temperatura fica na $T_{sat}(P)$ até tudo evaporar.`,
        },
        {
          type: "formula",
          title: "Título da mistura saturada",
          text: r`$$x=\frac{m_{vapor}}{m_{total}},\qquad y=y_f+x\,(y_g-y_f)=y_f+x\,y_{fg}$$ para $y=v,u,h,s$.`,
        },
        {
          type: "list",
          items: [
            r`Dado $P$ (ou $T$) e $v$: se $v<v_f$, líquido comprimido; se $v_f<v<v_g$, mistura; se $v>v_g$, superaquecido.`,
            r`Para **líquido comprimido** sem tabela, aproxime pelo líquido saturado na mesma temperatura: $v\approx v_f(T)$, $u\approx u_f(T)$.`,
            r`Ponto crítico da água: $374$ °C e $22{,}06$ MPa. Acima dele, não há distinção entre líquido e vapor.`,
          ],
        },
        {
          type: "example",
          statement: r`Um tanque rígido de $0{,}5$ m³ contém $2$ kg de água a $100$ kPa ($v_f=0{,}001043$, $v_g=1{,}694$ m³/kg). Qual o estado e o título?`,
          steps: [
            r`$v=\frac{0{,}5}{2}=0{,}25$ m³/kg.`,
            r`$v_f<v<v_g$: mistura saturada.`,
            r`$x=\frac{0{,}25-0{,}001043}{1{,}694-0{,}001043}=\frac{0{,}249}{1{,}693}$.`,
          ],
          answer: r`Mistura saturada a $99{,}6$ °C com $x\approx0{,}147$`,
        },
      ],
    },
    {
      id: "gas-ideal",
      title: "Gás ideal",
      blocks: [
        {
          type: "formula",
          title: "Equação do gás ideal",
          text: r`$$Pv=RT,\qquad PV=mRT=n\bar R T,\qquad R=\frac{\bar R}{M},\quad \bar R=8{,}314\ \text{kJ/(kmol·K)}$$`,
        },
        {
          type: "text",
          text: r`Ar: $R=0{,}287$ kJ/(kg·K). A temperatura sempre em **kelvin**. O gás ideal funciona bem a pressão baixa e temperatura alta em relação ao ponto crítico.`,
        },
        {
          type: "formula",
          title: "Fator de compressibilidade",
          text: r`$$Z=\frac{Pv}{RT},\qquad P_R=\frac{P}{P_{cr}},\quad T_R=\frac{T}{T_{cr}}$$ $Z=1$ é gás ideal; o diagrama generalizado dá $Z(P_R,T_R)$ para qualquer gás.`,
        },
      ],
    },
    {
      id: "massa",
      title: "Balanço de massa no volume de controle",
      blocks: [
        {
          type: "formula",
          title: "Conservação da massa",
          text: r`$$\frac{dm_{VC}}{dt}=\sum \dot m_e-\sum \dot m_s,\qquad \dot m=\rho A V=\frac{AV}{v}$$`,
        },
        {
          type: "text",
          text: r`Em **regime permanente**, nada muda dentro do VC com o tempo: $\sum\dot m_e=\sum\dot m_s$. Com uma entrada e uma saída, $\rho_1A_1V_1=\rho_2A_2V_2$.`,
        },
        {
          type: "warning",
          text: r`O volume específico $v$ e a velocidade $V$ usam letras parecidas. Em $\dot m=AV/v$, $V$ é velocidade (m/s) e $v$ é volume específico (m³/kg).`,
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
          text: r`**Calor** é energia transferida por diferença de temperatura; **trabalho** é qualquer outra transferência de energia na fronteira (eixo, fronteira móvel, elétrico). Nenhum dos dois é propriedade: dependem do caminho. Convenção usada aqui: $Q>0$ entrando no sistema, $W>0$ saindo (trabalho feito pelo sistema).`,
        },
        {
          type: "formula",
          title: "Trabalho de fronteira",
          text: r`$$W_b=\int_1^2 P\,dV$$ Isobárico: $W_b=P(V_2-V_1)$. Isotérmico de gás ideal: $W_b=mRT\ln\frac{V_2}{V_1}$.`,
        },
        {
          type: "formula",
          title: "Processo politrópico",
          text: r`$$PV^n=\text{cte},\qquad W_b=\frac{P_2V_2-P_1V_1}{1-n}\quad(n\neq1)$$ $n=0$ isobárico, $n=1$ isotérmico (gás ideal), $n=k$ adiabático reversível.`,
        },
      ],
    },
    {
      id: "fechado",
      title: "Primeira lei para sistema fechado",
      blocks: [
        {
          type: "formula",
          title: "Balanço de energia",
          text: r`$$Q-W=\Delta U+\Delta EC+\Delta EP$$ Em geral, sistemas fechados parados: $Q-W=m(u_2-u_1)$.`,
        },
        {
          type: "formula",
          title: "Calores específicos",
          text: r`$$\Delta u=c_v\Delta T,\qquad \Delta h=c_p\Delta T,\qquad c_p-c_v=R,\qquad k=\frac{c_p}{c_v}$$ Ar: $c_p=1{,}005$, $c_v=0{,}718$ kJ/(kg·K), $k=1{,}4$. Sólidos e líquidos: $c_p\approx c_v=c$.`,
        },
        {
          type: "text",
          text: r`Para gás ideal, $u$ e $h$ dependem só de $T$. Por isso, num processo isotérmico de gás ideal, $\Delta U=0$ e $Q=W$.`,
        },
        {
          type: "example",
          statement: r`$1$ kg de ar a $100$ kPa e $300$ K é aquecido a pressão constante até $600$ K. Calcule $W_b$ e $Q$.`,
          steps: [
            r`$W_b=P\Delta V=mR\Delta T=1\cdot0{,}287\cdot300=86{,}1$ kJ.`,
            r`$\Delta U=mc_v\Delta T=0{,}718\cdot300=215{,}4$ kJ.`,
            r`$Q=\Delta U+W_b=301{,}5$ kJ (igual a $mc_p\Delta T$).`,
          ],
          answer: r`$W_b\approx86$ kJ e $Q\approx301{,}5$ kJ`,
        },
      ],
    },
    {
      id: "volume-controle",
      title: "Primeira lei para volume de controle",
      blocks: [
        {
          type: "formula",
          title: "Regime permanente, uma entrada e uma saída",
          text: r`$$\dot Q-\dot W=\dot m\left[(h_2-h_1)+\frac{V_2^2-V_1^2}{2}+g(z_2-z_1)\right]$$ A entalpia $h=u+Pv$ já inclui o trabalho de empurrar o fluido para dentro e para fora.`,
        },
        {
          type: "list",
          items: [
            r`**Bocal e difusor:** $\dot Q\approx0$, $\dot W=0$: $h_1+\frac{V_1^2}{2}=h_2+\frac{V_2^2}{2}$.`,
            r`**Turbina:** $\dot W=\dot m(h_1-h_2)$ (adiabática, variações de velocidade pequenas).`,
            r`**Compressor e bomba:** $\dot W_{in}=\dot m(h_2-h_1)$. Bomba de líquido: $\dot W\approx\dot m\,v\,\Delta P$.`,
            r`**Válvula de estrangulamento:** $h_2=h_1$ (isentálpica).`,
            r`**Trocador de calor:** a energia que um fluido perde, o outro ganha: $\dot m_q(h_{q1}-h_{q2})=\dot m_f(h_{f2}-h_{f1})$.`,
          ],
        },
        {
          type: "warning",
          text: r`Energia cinética em m²/s² vira J/kg. Para somar com $h$ em kJ/kg, divida por $1000$: $\frac{V^2}{2}$ com $V=100$ m/s dá $5$ kJ/kg.`,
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
          type: "list",
          items: [
            r`**Kelvin-Planck:** nenhuma máquina operando em ciclo converte todo o calor recebido de um reservatório em trabalho.`,
            r`**Clausius:** calor não passa sozinho do corpo frio para o quente; é preciso trabalho.`,
          ],
        },
        {
          type: "formula",
          title: "Eficiência e COP",
          text: r`$$\eta=\frac{W}{Q_H}=1-\frac{Q_L}{Q_H},\qquad COP_R=\frac{Q_L}{W},\qquad COP_{BC}=\frac{Q_H}{W}=COP_R+1$$`,
        },
        {
          type: "formula",
          title: "Limites de Carnot",
          text: r`$$\eta_{Carnot}=1-\frac{T_L}{T_H},\qquad COP_{R,Carnot}=\frac{T_L}{T_H-T_L}$$ com temperaturas em kelvin. Nenhuma máquina real entre os mesmos reservatórios passa desses valores.`,
        },
      ],
    },
    {
      id: "entropia",
      title: "Entropia",
      blocks: [
        {
          type: "formula",
          title: "Definição e desigualdade",
          text: r`$$dS=\left(\frac{\delta Q}{T}\right)_{rev},\qquad S_2-S_1=\int\frac{\delta Q}{T}+S_{ger},\quad S_{ger}\ge0$$`,
        },
        {
          type: "formula",
          title: "Variação de entropia",
          text: r`Gás ideal: $$\Delta s=c_p\ln\frac{T_2}{T_1}-R\ln\frac{P_2}{P_1}$$ Sólidos e líquidos: $\Delta s=c\ln\frac{T_2}{T_1}$. Isentrópico de gás ideal: $\frac{T_2}{T_1}=\left(\frac{P_2}{P_1}\right)^{(k-1)/k}$.`,
        },
        {
          type: "formula",
          title: "Eficiências isentrópicas",
          text: r`$$\eta_T=\frac{h_1-h_2}{h_1-h_{2s}},\qquad \eta_C=\frac{h_{2s}-h_1}{h_2-h_1}$$ A turbina real produz menos que a ideal; o compressor real consome mais.`,
        },
      ],
    },
    {
      id: "ciclos",
      title: "Ciclos de potência",
      blocks: [
        {
          type: "list",
          items: [
            r`**Rankine** (vapor): bomba → caldeira → turbina → condensador. $\eta=\frac{W_T-W_B}{Q_{cald}}$. Sobe com maior pressão na caldeira, superaquecimento, reaquecimento e menor pressão no condensador.`,
            r`**Brayton** (turbina a gás): compressor → câmara de combustão → turbina. Ideal: $\eta=1-r_p^{-(k-1)/k}$, com $r_p=P_2/P_1$.`,
            r`**Otto** (ignição por centelha): $\eta=1-r^{1-k}$, com $r=V_{max}/V_{min}$.`,
            r`**Diesel** (ignição por compressão): calor entra a pressão constante; para a mesma taxa de compressão, $\eta_{Diesel}<\eta_{Otto}$, mas o Diesel trabalha com $r$ maior.`,
          ],
        },
        {
          type: "example",
          statement: r`Ciclo Otto ideal com $r=8$ e $k=1{,}4$. Eficiência?`,
          steps: [r`$\eta=1-8^{-0{,}4}$.`, r`$8^{0{,}4}=2{,}297$.`, r`$\eta=1-0{,}435$.`],
          answer: r`$\eta\approx56{,}5\%$`,
        },
      ],
    },
    {
      id: "relacoes",
      title: "Relações termodinâmicas",
      blocks: [
        {
          type: "formula",
          title: "Equações de Gibbs",
          text: r`$$du=T\,ds-P\,dv,\qquad dh=T\,ds+v\,dP$$ Com $a=u-Ts$ (Helmholtz) e $g=h-Ts$ (Gibbs): $da=-s\,dT-P\,dv$, $dg=-s\,dT+v\,dP$.`,
        },
        {
          type: "formula",
          title: "Relações de Maxwell",
          text: r`$$\left(\frac{\partial T}{\partial v}\right)_s=-\left(\frac{\partial P}{\partial s}\right)_v,\quad \left(\frac{\partial T}{\partial P}\right)_s=\left(\frac{\partial v}{\partial s}\right)_P$$ $$\left(\frac{\partial s}{\partial v}\right)_T=\left(\frac{\partial P}{\partial T}\right)_v,\quad \left(\frac{\partial s}{\partial P}\right)_T=-\left(\frac{\partial v}{\partial T}\right)_P$$`,
        },
        {
          type: "formula",
          title: "Equação de Clapeyron",
          text: r`$$\left(\frac{dP}{dT}\right)_{sat}=\frac{h_{fg}}{T\,v_{fg}}$$ Com vapor como gás ideal e $v_f$ desprezível, vira Clausius-Clapeyron: $\ln\frac{P_2}{P_1}=\frac{h_{fg}}{R}\left(\frac1{T_1}-\frac1{T_2}\right)$.`,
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
          type: "formula",
          title: "Frações e lei de Dalton",
          text: r`$$y_i=\frac{n_i}{n},\qquad P_i=y_iP,\qquad M=\sum y_iM_i,\qquad mf_i=\frac{y_iM_i}{M}$$`,
        },
        {
          type: "text",
          text: r`**Dalton:** cada gás age como se estivesse sozinho no volume total; as pressões parciais somam a pressão total. **Amagat:** os volumes parciais (cada gás na $T$ e $P$ da mistura) somam o volume total. Para gases ideais, as duas visões coincidem.`,
        },
        {
          type: "text",
          text: r`Propriedades da mistura são médias ponderadas: $c_{p,mist}=\sum mf_i\,c_{p,i}$ (base mássica). O ar seco tem $M\approx28{,}97$ kg/kmol.`,
        },
      ],
    },
    {
      id: "psicrometria",
      title: "Ar úmido e psicrometria",
      blocks: [
        {
          type: "formula",
          title: "Umidades",
          text: r`$$\omega=\frac{m_v}{m_a}=0{,}622\frac{P_v}{P-P_v},\qquad \phi=\frac{P_v}{P_g(T)}$$ $\omega$ é a umidade absoluta (kg de vapor por kg de ar seco); $\phi$ a umidade relativa.`,
        },
        {
          type: "formula",
          title: "Entalpia do ar úmido",
          text: r`$$h=c_{p,a}T+\omega\,h_g\approx1{,}005\,T+\omega(2501+1{,}82\,T)$$ em kJ por kg de ar seco, com $T$ em °C.`,
        },
        {
          type: "list",
          items: [
            r`**Ponto de orvalho:** temperatura em que o ar, resfriado a pressão constante, satura: $T_{orv}=T_{sat}(P_v)$.`,
            r`**Temperatura de bulbo úmido:** medida com o bulbo envolto em pano molhado; quanto mais seco o ar, maior a diferença para o bulbo seco.`,
            r`**Carta psicrométrica:** com duas propriedades (por exemplo bulbo seco e $\phi$) lê-se o resto.`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Aquecimento simples:** $\omega$ constante, $\phi$ cai.`,
            r`**Resfriamento com desumidificação:** resfria abaixo do orvalho, a água condensa, $\omega$ cai.`,
            r`**Resfriamento evaporativo:** bulbo úmido quase constante; $T$ cai e $\omega$ sobe.`,
            r`**Mistura adiabática de duas correntes:** o estado final fica na reta entre os dois estados na carta.`,
          ],
        },
        {
          type: "example",
          statement: r`Ar a $25$ °C e $100$ kPa com $\phi=60\%$ ($P_g(25\,°C)=3{,}17$ kPa). Calcule $\omega$.`,
          steps: [r`$P_v=0{,}6\cdot3{,}17=1{,}90$ kPa.`, r`$\omega=0{,}622\cdot\frac{1{,}90}{98{,}1}$.`],
          answer: r`$\omega\approx0{,}0121$ kg de vapor por kg de ar seco`,
        },
      ],
    },
    {
      id: "combustao",
      title: "Reações de combustão",
      blocks: [
        {
          type: "text",
          text: r`Na combustão completa, C vira $\mathrm{CO_2}$, H vira $\mathrm{H_2O}$ e S vira $\mathrm{SO_2}$. O ar é modelado como $\mathrm{O_2}+3{,}76\,\mathrm{N_2}$ (21% de oxigênio em mols).`,
        },
        {
          type: "formula",
          title: "Ar teórico e relação ar-combustível",
          text: r`$$\mathrm{C_xH_y}+a\,(\mathrm{O_2}+3{,}76\mathrm{N_2})\to x\,\mathrm{CO_2}+\tfrac y2\mathrm{H_2O}+3{,}76a\,\mathrm{N_2},\quad a=x+\tfrac y4$$ $AC=\frac{m_{ar}}{m_{comb}}$, com $m_{ar}=4{,}76\,a\cdot28{,}97$. Com $150\%$ de ar teórico, sobra $0{,}5a$ de $\mathrm{O_2}$ nos produtos.`,
        },
        {
          type: "formula",
          title: "Calor de reação",
          text: r`$$Q=\sum_{prod}n\,(\bar h_f^\circ+\Delta\bar h)-\sum_{reag}n\,(\bar h_f^\circ+\Delta\bar h)$$ Poder calorífico superior (PCS): água dos produtos líquida; inferior (PCI): água como vapor. $PCS-PCI=m_{H_2O}\,h_{fg}$.`,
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
