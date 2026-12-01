import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const conducao: Lesson = {
  slug: "conducao",
  title: "Condução",
  summary: "Lei de Fourier, resistências térmicas, cilindros, isolamento, aletas, geração interna e regime transiente.",
  goals: [
    "Aplicar a lei de Fourier em paredes planas e cilíndricas",
    "Montar circuitos de resistências térmicas",
    "Usar o raio crítico, aletas e geração interna",
    "Resolver transientes pela capacitância concentrada",
  ],
  sections: [
    {
      id: "fourier",
      title: "Lei de Fourier e resistências",
      blocks: [
        {
          type: "formula",
          title: "Lei de Fourier",
          text: r`$$q=-kA\frac{dT}{dx}.$$ Numa parede plana em regime permanente: $q=\frac{kA\,\Delta T}{L}$. $k$ é a condutividade térmica (metais: dezenas a centenas de W/(m·K); isolantes: $\approx0{,}03$ a $0{,}1$).`,
        },
        {
          type: "formula",
          title: "Analogia elétrica",
          text: r`$q=\frac{\Delta T}{R_{tot}}$, como $I=\frac{V}{R}$. Condução plana: $R=\frac{L}{kA}$. Convecção: $R=\frac{1}{hA}$. Cilindro: $R=\frac{\ln(r_2/r_1)}{2\pi kL}$. Em série as resistências somam; em paralelo, somam os inversos.`,
        },
        {
          type: "example",
          statement: r`Parede de $1$ m² com tijolo ($L=0{,}2$ m, $k=0{,}8$) e isolante ($L=0{,}05$ m, $k=0{,}04$), com $30$ °C de diferença. Fluxo?`,
          steps: [r`$R=\frac{0{,}2}{0{,}8}+\frac{0{,}05}{0{,}04}=0{,}25+1{,}25=1{,}5$ K/W.`],
          answer: r`$q=\frac{30}{1{,}5}=20$ W`,
        },
      ],
    },
    {
      id: "isolamento",
      title: "Isolamento, aletas e geração",
      blocks: [
        {
          type: "text",
          text: r`**Raio crítico:** isolar um tubo fino pode **aumentar** a perda de calor, porque a área externa cresce. Até $r_c=\frac kh$ a perda aumenta; acima, diminui.`,
        },
        {
          type: "text",
          text: r`**Aletas** aumentam a área de troca. Aleta muito longa: $q=\sqrt{hPkA_c}\,(T_b-T_\infty)$. A eficiência compara com o caso ideal em que a aleta toda estivesse na temperatura da base.`,
        },
        {
          type: "formula",
          title: "Geração interna",
          text: r`Parede de meia espessura $L$ com geração $\dot q$ (W/m³) e faces a $T_s$: $T_{max}=T_s+\frac{\dot qL^2}{2k}$.`,
        },
      ],
    },
    {
      id: "transiente",
      title: "Regime transiente",
      blocks: [
        {
          type: "formula",
          title: "Número de Biot",
          text: r`$Bi=\frac{hL_c}{k}$, com $L_c=\frac VA$ (esfera: $\frac r3$). Se $Bi<0{,}1$, a temperatura dentro do corpo é praticamente uniforme.`,
        },
        {
          type: "formula",
          title: "Capacitância concentrada",
          text: r`$$\frac{T-T_\infty}{T_i-T_\infty}=e^{-t/\tau},\qquad\tau=\frac{\rho Vc}{hA}.$$ Para $Bi>0{,}1$, use soluções em série ou cartas de Heisler.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Enuncie a lei de Fourier.`, r`Gradiente.`, [r`$q=-kA\frac{dT}{dx}$.`], r`$q=-kA\,dT/dx$`),
      ex(r`Parede com $k=1$, $A=10$ m², $\Delta T=20$ °C, $L=0{,}2$ m. Calor?`, r`$\frac{kA\Delta T}{L}$.`, [r`$\frac{1\cdot10\cdot20}{0{,}2}$.`], r`$1000$ W`),
      ex(r`Resistência térmica de condução numa parede plana.`, r`Analogia.`, [r`$\frac{L}{kA}$.`], r`$L/(kA)$`),
      ex(r`Resistência de convecção.`, r`Newton.`, [r`$\frac{1}{hA}$.`], r`$1/(hA)$`),
      ex(r`Por que o sinal negativo na lei de Fourier?`, r`Sentido do fluxo.`, [r`O calor flui do quente para o frio, contra o gradiente.`], r`O calor desce o gradiente`),
    ],
    [
      ex(r`Parede de tijolo e isolante (exemplo da aula) com convecção $h=10$ dos dois lados. Fluxo?`, r`Some $2\cdot\frac{1}{10}$.`, [r`$R=1{,}5+0{,}2=1{,}7$; $\frac{30}{1{,}7}$.`], r`$\approx17{,}6$ W`),
      ex(r`Tubo com $r_1=0{,}05$, $r_2=0{,}06$ m, $k=50$, $L=1$ m. Resistência?`, r`$\frac{\ln(r_2/r_1)}{2\pi kL}$.`, [r`$\frac{0{,}182}{314}$.`], r`$\approx5{,}8\times10^{-4}$ K/W`),
      ex(r`$20$ W atravessam o tijolo ($R=0{,}25$ K/W). Queda de temperatura nele?`, r`$q R$.`, [r`$20\cdot0{,}25$.`], r`$5$ °C`),
      ex(r`Fluxo de $1000$ W por $10$ m².`, r`$q''=\frac qA$.`, [r`$100$.`], r`$100$ W/m²`),
      ex(r`Duas camadas em paralelo com $R_1=2$ e $R_2=2$ K/W. Equivalente?`, r`Inversos.`, [r`$\frac12+\frac12=1$.`], r`$1$ K/W`),
    ],
    [
      ex(r`Raio crítico com isolante de $k=0{,}1$ e $h=10$.`, r`$\frac kh$.`, [r`$0{,}01$ m.`], r`$1$ cm`),
      ex(r`Esfera de aço ($k=200$) de raio $1$ cm com $h=20$. Biot?`, r`$L_c=\frac r3$.`, [r`$\frac{20\cdot0{,}00333}{200}$.`], r`$\approx3{,}3\times10^{-4}$: concentrada vale`),
      ex(r`Constante de tempo dessa esfera ($\rho=8000$, $c=500$).`, r`$\frac{\rho cL_c}{h}$.`, [r`$\frac{8000\cdot500\cdot0{,}00333}{20}$.`], r`$\approx667$ s`),
      ex(r`Parede com $\dot q=10^6$ W/m³, meia espessura $1$ cm, $k=20$. Quanto o centro fica acima da superfície?`, r`$\frac{\dot qL^2}{2k}$.`, [r`$\frac{10^6\cdot10^{-4}}{40}$.`], r`$2{,}5$ °C`),
      ex(r`O que é resistência de contato?`, r`Interface.`, [r`Queda de temperatura numa junta por causa da rugosidade e do ar preso entre as superfícies.`], r`Resistência na interface entre sólidos`),
    ],
    [
      ex(r`Quanto tempo a esfera leva para a diferença de temperatura cair a $10\%$?`, r`$e^{-t/\tau}=0{,}1$.`, [r`$t=\tau\ln10=667\cdot2{,}303$.`], r`$\approx1540$ s ($\approx26$ min)`),
      ex(r`Isolar um fio fino com raio menor que o crítico aumenta ou diminui a perda?`, r`Abaixo de $r_c$.`, [r`A área externa cresce mais do que a resistência.`], r`Aumenta`),
      ex(r`Calor de uma aleta muito longa.`, r`Fórmula.`, [r`$\sqrt{hPkA_c}\,\theta_b$.`], r`$q=\sqrt{hPkA_c}(T_b-T_\infty)$`),
      ex(r`Quando a capacitância concentrada não vale?`, r`Biot.`, [r`$Bi>0{,}1$: gradientes internos importantes.`], r`$Bi>0{,}1$`),
      ex(r`Por que aletas de cobre são melhores que de aço?`, r`Condutividade.`, [r`$k$ maior leva o calor até a ponta com pouca queda de temperatura: eficiência maior.`], r`Maior condutividade, maior eficiência`),
    ],
  ],
  moreTopics: [],
};

export const conveccao: Lesson = {
  slug: "conveccao",
  title: "Convecção",
  summary: "Lei de Newton, números de Nusselt, Reynolds e Prandtl, correlações, convecção natural e trocadores de calor.",
  goals: [
    "Usar a lei de resfriamento de Newton",
    "Calcular h com correlações de convecção forçada",
    "Reconhecer a convecção natural pelo número de Rayleigh",
    "Dimensionar trocadores pela média logarítmica",
  ],
  sections: [
    {
      id: "newton",
      title: "Lei de Newton e números adimensionais",
      blocks: [
        {
          type: "formula",
          title: "Lei de Newton",
          text: r`$$q=hA(T_s-T_\infty).$$ Ordens de $h$ (W/(m²·K)): ar natural $5$ a $25$; ar forçado $25$ a $250$; água forçada $100$ a $20\,000$; ebulição e condensação, milhares a centenas de milhares.`,
        },
        {
          type: "list",
          items: [
            r`**Nusselt** $Nu=\frac{hL}{k}$: o quanto a convecção melhora a condução no fluido.`,
            r`**Prandtl** $Pr=\frac{\nu}{\alpha}$: difusão de quantidade de movimento sobre a de calor (ar $\approx0{,}7$, água $\approx7$, óleos $\gg1$).`,
            r`**Reynolds** (forçada) e **Rayleigh** $Ra=Gr\,Pr=\frac{g\beta\Delta TL^3}{\nu\alpha}$ (natural).`,
          ],
        },
      ],
    },
    {
      id: "correlacoes",
      title: "Correlações",
      blocks: [
        {
          type: "list",
          items: [
            r`**Placa plana laminar:** $\overline{Nu}_L=0{,}664\,Re_L^{1/2}Pr^{1/3}$.`,
            r`**Tubo laminar desenvolvido:** $Nu=3{,}66$ (parede a $T$ constante) ou $4{,}36$ (fluxo constante).`,
            r`**Tubo turbulento (Dittus-Boelter):** $Nu=0{,}023\,Re^{0{,}8}Pr^{n}$, $n=0{,}4$ aquecendo o fluido e $0{,}3$ resfriando.`,
            r`**Natural:** $Nu=C\,Ra^m$; a transição para turbulento numa placa vertical ocorre em $Ra\approx10^9$.`,
          ],
        },
        {
          type: "text",
          text: r`Analogia de Chilton-Colburn: $St\,Pr^{2/3}=\frac{C_f}{2}$, com $St=\frac{Nu}{Re\,Pr}$. Conhecendo o atrito, estima-se a troca de calor.`,
        },
      ],
    },
    {
      id: "trocadores",
      title: "Trocadores de calor",
      blocks: [
        {
          type: "formula",
          title: "Média logarítmica",
          text: r`$$q=UA\,\Delta T_{ml},\qquad\Delta T_{ml}=\frac{\Delta T_1-\Delta T_2}{\ln(\Delta T_1/\Delta T_2)},$$ com $\Delta T_1$ e $\Delta T_2$ as diferenças nas duas pontas. Balanço: $q=\dot mc_p\Delta T$ em cada fluido.`,
        },
        {
          type: "text",
          text: r`O arranjo em **contracorrente** dá $\Delta T_{ml}$ maior que o paralelo e permite que a saída fria passe da saída quente. Incrustações aumentam a resistência (fator de incrustação). O método $\varepsilon$-NTU é útil quando as saídas são desconhecidas.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Lei de resfriamento de Newton.`, r`$h$.`, [r`$q=hA\Delta T$.`], r`$q=hA(T_s-T_\infty)$`),
      ex(r`Defina o número de Nusselt.`, r`$h$, comprimento, $k$ do fluido.`, [r`$\frac{hL}{k}$.`], r`$Nu=hL/k$`),
      ex(r`Diferença entre convecção forçada e natural.`, r`O que move o fluido.`, [r`Forçada: bomba ou ventilador. Natural: empuxo por diferença de densidade.`], r`Movimento imposto x empuxo`),
      ex(r`O que o número de Prandtl compara?`, r`Duas difusividades.`, [r`Viscosidade cinemática e difusividade térmica.`], r`$\nu/\alpha$`),
      ex(r`Que arranjo de trocador é mais eficiente?`, r`Diferença média.`, [r`Contracorrente.`], r`Contracorrente`),
    ],
    [
      ex(r`$h=25$, $A=2$ m², $\Delta T=40$ °C. Calor?`, r`$hA\Delta T$.`, [r`$25\cdot2\cdot40$.`], r`$2000$ W`),
      ex(r`$Nu=100$ num tubo de $0{,}05$ m com água ($k=0{,}6$). $h$?`, r`$\frac{Nu\,k}{D}$.`, [r`$\frac{60}{0{,}05}$.`], r`$1200$ W/(m²·K)`),
      ex(r`Tubo laminar de $1$ cm, parede a temperatura constante, água ($k=0{,}6$). $h$?`, r`$Nu=3{,}66$.`, [r`$\frac{3{,}66\cdot0{,}6}{0{,}01}$.`], r`$\approx220$ W/(m²·K)`),
      ex(r`Dittus-Boelter com $Re=10^4$ e $Pr=5$ (aquecimento).`, r`$Re^{0{,}8}\approx1585$; $Pr^{0{,}4}\approx1{,}90$.`, [r`$0{,}023\cdot1585\cdot1{,}90$.`], r`$Nu\approx69$`),
      ex(r`Placa com $Re_L=10^5$ e $Pr=0{,}7$. $\overline{Nu}$?`, r`$0{,}664Re^{1/2}Pr^{1/3}$.`, [r`$0{,}664\cdot316\cdot0{,}888$.`], r`$\approx186$`),
    ],
    [
      ex(r`Contracorrente: quente $100\to60$ °C, frio $20\to50$ °C. $\Delta T_{ml}$?`, r`Pontas: $50$ e $40$.`, [r`$\frac{10}{\ln1{,}25}$.`], r`$\approx44{,}8$ °C`),
      ex(r`Com $U=500$ e $A=2$ m², quanto calor esse trocador troca?`, r`$UA\Delta T_{ml}$.`, [r`$1000\cdot44{,}8$.`], r`$\approx44{,}8$ kW`),
      ex(r`Água a $0{,}5$ kg/s aquecida $30$ °C ($c_p=4180$). Calor?`, r`$\dot mc_p\Delta T$.`, [r`$0{,}5\cdot4180\cdot30$.`], r`$\approx62{,}7$ kW`),
      ex(r`Defina o número de Rayleigh.`, r`Natural.`, [r`$Ra=\frac{g\beta\Delta TL^3}{\nu\alpha}$.`], r`$Ra=Gr\,Pr$`),
      ex(r`Por que, em contracorrente, a saída fria pode ficar mais quente que a saída quente?`, r`Onde cada saída está.`, [r`A saída fria encontra a entrada quente.`], r`A saída fria troca com a entrada quente`),
    ],
    [
      ex(r`$Nu=69$ num tubo de $2$ cm com água ($k=0{,}6$). $h$?`, r`$\frac{Nu\,k}{D}$.`, [r`$\frac{41{,}4}{0{,}02}$.`], r`$\approx2070$ W/(m²·K)`),
      ex(r`Em que Rayleigh a convecção natural numa placa vertical fica turbulenta?`, r`Valor típico.`, [r`$\approx10^9$.`], r`$Ra\approx10^9$`),
      ex(r`O que é um fator de incrustação?`, r`Sujeira.`, [r`Resistência térmica extra causada por depósitos nas superfícies.`], r`Resistência de depósitos`),
      ex(r`Escreva a analogia de Chilton-Colburn.`, r`Atrito e calor.`, [r`$St\,Pr^{2/3}=\frac{C_f}{2}$.`], r`$St\,Pr^{2/3}=C_f/2$`),
      ex(r`Quando preferir o método $\varepsilon$-NTU à média logarítmica?`, r`O que se conhece.`, [r`Quando as temperaturas de saída não são conhecidas (verificação de um trocador existente).`], r`Saídas desconhecidas`),
    ],
  ],
  moreTopics: [],
};

export const radiacao: Lesson = {
  slug: "radiacao",
  title: "Radiação",
  summary: "Corpo negro, Stefan-Boltzmann, Wien, emissividade, Kirchhoff, fatores de forma e troca entre superfícies.",
  goals: [
    "Usar Stefan-Boltzmann e a lei de Wien",
    "Entender emissividade, absortividade e Kirchhoff",
    "Usar fatores de forma e suas regras",
    "Calcular trocas entre superfícies e o efeito de escudos",
  ],
  sections: [
    {
      id: "corpo-negro",
      title: "Corpo negro",
      blocks: [
        {
          type: "text",
          text: r`Todo corpo acima do zero absoluto emite radiação eletromagnética, mesmo no vácuo. O **corpo negro** é o emissor e absorvedor ideal.`,
        },
        {
          type: "formula",
          title: "Stefan-Boltzmann e Wien",
          text: r`$E_b=\sigma T^4$, com $\sigma=5{,}67\times10^{-8}$ W/(m²·K⁴) e $T$ em kelvin. O pico do espectro fica em $\lambda_{max}T=2898$ μm·K: o Sol ($\approx5800$ K) emite em torno de $0{,}5$ μm (visível) e objetos a $300$ K em torno de $10$ μm (infravermelho).`,
        },
      ],
    },
    {
      id: "superficies-reais",
      title: "Superfícies reais",
      blocks: [
        {
          type: "list",
          items: [
            r`**Emissividade** $\varepsilon=\frac{E}{E_b}$, entre $0$ e $1$ (metal polido baixo; tinta e pele perto de $1$).`,
            r`Absortividade $\alpha$, refletividade $\rho$ e transmissividade $\tau$: $\alpha+\rho+\tau=1$.`,
            r`**Kirchhoff:** para superfícies cinzentas, $\alpha=\varepsilon$.`,
          ],
        },
        {
          type: "formula",
          title: "Corpo pequeno num ambiente grande",
          text: r`$$q=\varepsilon\sigma A(T_s^4-T_{viz}^4).$$ Linearizando: $h_{rad}\approx4\varepsilon\sigma T^3$.`,
        },
      ],
    },
    {
      id: "fatores",
      title: "Fatores de forma e troca",
      blocks: [
        {
          type: "text",
          text: r`O **fator de forma** $F_{ij}$ é a fração da radiação que sai de $i$ e chega a $j$. Regras: reciprocidade $A_iF_{ij}=A_jF_{ji}$; soma $\sum_jF_{ij}=1$; superfície plana ou convexa tem $F_{ii}=0$.`,
        },
        {
          type: "formula",
          title: "Placas paralelas infinitas",
          text: r`$$q''=\frac{\sigma(T_1^4-T_2^4)}{\frac{1}{\varepsilon_1}+\frac{1}{\varepsilon_2}-1}.$$ Um **escudo** com a mesma emissividade entre as placas corta a troca pela metade.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Lei de Stefan-Boltzmann.`, r`Quarta potência.`, [r`$E_b=\sigma T^4$.`], r`$E_b=\sigma T^4$`),
      ex(r`O que é um corpo negro?`, r`Ideal.`, [r`Absorve toda a radiação e emite o máximo possível em cada temperatura.`], r`Absorvedor e emissor ideal`),
      ex(r`Enuncie a lei de Kirchhoff (superfície cinzenta).`, r`Emissão e absorção.`, [r`$\alpha=\varepsilon$.`], r`$\alpha=\varepsilon$`),
      ex(r`Pico de emissão do Sol ($5800$ K).`, r`Wien.`, [r`$\frac{2898}{5800}$.`], r`$\approx0{,}5$ μm`),
      ex(r`A radiação precisa de um meio?`, r`Ondas eletromagnéticas.`, [r`Não: atravessa o vácuo.`], r`Não`),
    ],
    [
      ex(r`Poder emissivo de um corpo negro a $1000$ K.`, r`$\sigma T^4$.`, [r`$5{,}67\times10^{-8}\cdot10^{12}$.`], r`$56{,}7$ kW/m²`),
      ex(r`Superfície de $1$ m², $\varepsilon=0{,}8$, a $500$ K num ambiente a $300$ K. Perda?`, r`$\varepsilon\sigma A(T_s^4-T^4)$.`, [r`$0{,}8\cdot5{,}67\times10^{-8}(6{,}25-0{,}81)\times10^{10}$.`], r`$\approx2{,}47$ kW`),
      ex(r`Pico de emissão de um corpo a $300$ K.`, r`$\frac{2898}{300}$.`, [r`$\approx9{,}7$.`], r`$\approx9{,}7$ μm (infravermelho)`),
      ex(r`$A_1=1$, $A_2=4$ m² e $F_{12}=1$. $F_{21}$?`, r`Reciprocidade.`, [r`$\frac{1\cdot1}{4}$.`], r`$0{,}25$`),
      ex(r`Uma esfera dentro de outra. $F_{11}$ da esfera interna?`, r`Convexa.`, [r`Não se vê.`], r`$0$`),
    ],
    [
      ex(r`Placas paralelas com $\varepsilon=0{,}8$, a $600$ K e $400$ K. Fluxo?`, r`Denominador $1{,}25+1{,}25-1$.`, [r`$\frac{5{,}67\times10^{-8}(1{,}296-0{,}256)\times10^{11}}{1{,}5}$.`], r`$\approx3{,}9$ kW/m²`),
      ex(r`Com um escudo de mesma emissividade entre elas?`, r`Duas resistências iguais em série.`, [r`Metade.`], r`$\approx2{,}0$ kW/m²`),
      ex(r`Coeficiente de radiação linearizado com $\varepsilon=1$ a $300$ K.`, r`$4\sigma T^3$.`, [r`$4\cdot5{,}67\times10^{-8}\cdot2{,}7\times10^7$.`], r`$\approx6{,}1$ W/(m²·K)`),
      ex(r`Dobrando a temperatura absoluta, quanto aumenta a emissão?`, r`$T^4$.`, [r`$2^4$.`], r`$16$ vezes`),
      ex(r`Por que o vidro causa efeito estufa?`, r`Transmissividade espectral.`, [r`Deixa passar o visível do Sol, mas é opaco ao infravermelho emitido pelo interior.`], r`Transparente ao visível, opaco ao infravermelho`),
    ],
    [
      ex(r`Placa a $400$ K em ar e paredes a $300$ K, $h=10$, $\varepsilon=0{,}9$, $A=1$ m². Perda total?`, r`Some convecção e radiação.`, [r`Convecção: $1000$ W. Radiação: $0{,}9\cdot5{,}67\times10^{-8}(2{,}56-0{,}81)\times10^{10}\approx893$ W.`], r`$\approx1{,}9$ kW`),
      ex(r`Por que um termopar num gás quente pode marcar menos que a temperatura real?`, r`Paredes frias.`, [r`Ele perde calor por radiação para as paredes e fica abaixo da temperatura do gás.`], r`Perde calor por radiação`),
      ex(r`Duas superfícies formam um recinto fechado e $F_{12}=0{,}3$. $F_{11}$?`, r`Regra da soma.`, [r`$1-0{,}3$.`], r`$0{,}7$`),
      ex(r`Por que garrafas térmicas são espelhadas por dentro?`, r`Emissividade.`, [r`Baixa emissividade reduz a troca por radiação.`], r`Reduzir a radiação`),
      ex(r`Uma superfície cinzenta com $\varepsilon=0{,}3$ recebe $1000$ W/m² e é opaca. Quanto absorve e reflete?`, r`$\alpha=\varepsilon$; $\rho=1-\alpha$.`, [r`$300$ e $700$ W/m².`], r`Absorve $300$ e reflete $700$ W/m²`),
    ],
  ],
  moreTopics: [],
};

export const fundamentosMassa: Lesson = {
  slug: "fundamentos-de-transferencia-de-massa",
  title: "Fundamentos de Transferência de Massa",
  summary: "Concentrações, frações, fluxos difusivo e total, lei de Fick, difusividades e analogias com o calor.",
  goals: [
    "Converter concentrações e frações mássicas e molares",
    "Aplicar a lei de Fick",
    "Separar fluxo difusivo e fluxo total",
    "Usar Schmidt, Sherwood e Lewis e a analogia com o calor",
  ],
  sections: [
    {
      id: "concentracoes",
      title: "Concentrações",
      blocks: [
        {
          type: "list",
          items: [
            r`Concentração mássica $\rho_A$ (kg/m³) e molar $C_A$ (mol/m³), com $\rho_A=M_AC_A$.`,
            r`Fração mássica $w_A=\frac{\rho_A}{\rho}$ e molar $x_A=\frac{C_A}{C}$ (em gases, $y_A$).`,
            r`Gás ideal: $C=\frac{p}{RT}$ e $y_A=\frac{p_A}{p}$. Massa molar da mistura: $M=\sum x_iM_i$.`,
          ],
        },
        {
          type: "example",
          statement: r`Ar com $21\%$ de $\mathrm{O_2}$ e $79\%$ de $\mathrm{N_2}$ em mol. Fração mássica de $\mathrm{O_2}$?`,
          steps: [r`$w=\frac{0{,}21\cdot32}{0{,}21\cdot32+0{,}79\cdot28}=\frac{6{,}72}{28{,}84}$.`],
          answer: r`$w_{O_2}\approx0{,}233$`,
        },
      ],
    },
    {
      id: "fick",
      title: "Lei de Fick e fluxos",
      blocks: [
        {
          type: "formula",
          title: "Lei de Fick",
          text: r`$$J_A=-D_{AB}\frac{dC_A}{dz}.$$ A espécie vai da região mais concentrada para a menos concentrada. $D_{AB}$ em m²/s: gases $\sim10^{-5}$, líquidos $\sim10^{-9}$, sólidos bem menos.`,
        },
        {
          type: "formula",
          title: "Fluxo total",
          text: r`$N_A=x_A(N_A+N_B)+J_A$: difusão mais o arraste pelo movimento global da mistura. Na **contradifusão equimolar** ($N_A=-N_B$), $N_A=J_A$.`,
        },
        {
          type: "text",
          text: r`Em gases, $D\propto\frac{T^{3/2}}{p}$. O tempo para difundir uma distância $L$ é da ordem de $\frac{L^2}{D}$: segundos em gases, horas ou dias em líquidos.`,
        },
      ],
    },
    {
      id: "analogias",
      title: "Analogia com o calor",
      blocks: [
        {
          type: "list",
          items: [
            r`Fourier ($q=-k\nabla T$) corresponde a Fick ($J=-D\nabla C$).`,
            r`**Schmidt** $Sc=\frac{\nu}{D}$ faz o papel do Prandtl.`,
            r`**Sherwood** $Sh=\frac{h_mL}{D}$ faz o papel do Nusselt.`,
            r`**Lewis** $Le=\frac{\alpha}{D}$ compara as difusões de calor e de massa.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Enuncie a lei de Fick.`, r`Gradiente de concentração.`, [r`$J_A=-D_{AB}\frac{dC_A}{dz}$.`], r`$J=-D\,dC/dz$`),
      ex(r`Unidade de difusividade.`, r`Como a térmica.`, [r`m²/s.`], r`m²/s`),
      ex(r`Onde a difusão é mais rápida: gás ou líquido?`, r`Ordens de grandeza.`, [r`Gás: $10^{-5}$ contra $10^{-9}$ m²/s.`], r`No gás`),
      ex(r`Defina fração molar.`, r`Mols.`, [r`Mols de $A$ sobre mols totais.`], r`$x_A=C_A/C$`),
      ex(r`Qual número de calor corresponde ao Sherwood?`, r`Analogia.`, [r`Nusselt.`], r`Nusselt`),
    ],
    [
      ex(r`Concentração molar total de um gás ideal a $1$ atm e $298$ K.`, r`$\frac{p}{RT}$.`, [r`$\frac{101\,325}{8{,}314\cdot298}$.`], r`$\approx40{,}9$ mol/m³`),
      ex(r`Mistura de $2$ kg de $A$ e $3$ kg de $B$. Fração mássica de $A$?`, r`Massa sobre total.`, [r`$\frac25$.`], r`$0{,}4$`),
      ex(r`Fração mássica de $\mathrm{O_2}$ no ar ($21\%$ em mol).`, r`Ponderar pelas massas molares.`, [r`$\frac{6{,}72}{28{,}84}$.`], r`$\approx0{,}233$`),
      ex(r`$D=2\times10^{-5}$ m²/s, $\Delta C=0{,}5$ mol/m³ em $1$ cm. Fluxo difusivo?`, r`$D\frac{\Delta C}{L}$.`, [r`$2\times10^{-5}\cdot50$.`], r`$10^{-3}$ mol/(m²·s)`),
      ex(r`Schmidt do ar com $\nu=1{,}5\times10^{-5}$ e $D=2\times10^{-5}$ m²/s.`, r`$\frac\nu D$.`, [r`$0{,}75$.`], r`$0{,}75$`),
    ],
    [
      ex(r`De $300$ para $400$ K, quanto aumenta a difusividade de um gás?`, r`$T^{3/2}$.`, [r`$\left(\frac43\right)^{1{,}5}$.`], r`$\approx1{,}54$ vezes`),
      ex(r`O que mede o número de Lewis?`, r`$\frac{\alpha}{D}$.`, [r`Rapidez da difusão de calor frente à de massa.`], r`Difusão térmica/mássica`),
      ex(r`Quando o fluxo total é igual ao difusivo?`, r`Sem movimento global.`, [r`Na contradifusão equimolar, ou com $A$ muito diluído.`], r`Contradifusão equimolar (ou $A$ diluído)`),
      ex(r`Massa molar média do ar.`, r`$\sum x_iM_i$.`, [r`$0{,}21\cdot32+0{,}79\cdot28$.`], r`$\approx28{,}8$ g/mol`),
      ex(r`O que acontece com $D$ de um gás ao dobrar a pressão?`, r`$D\propto\frac1p$.`, [r`Cai à metade.`], r`Cai à metade`),
    ],
    [
      ex(r`Tempo para difundir $1$ cm na água ($D=10^{-9}$ m²/s).`, r`$\frac{L^2}{D}$.`, [r`$\frac{10^{-4}}{10^{-9}}$.`], r`$\sim10^5$ s (cerca de um dia)`),
      ex(r`E no ar ($D=10^{-5}$ m²/s)?`, r`$\frac{10^{-4}}{10^{-5}}$.`, [r`$10$ s.`], r`$\sim10$ s`),
      ex(r`Por que um perfume se espalha numa sala em segundos, e não em horas?`, r`Difusão pura seria lenta para metros.`, [r`$\frac{L^2}{D}$ para $3$ m daria horas; quem espalha são as correntes de convecção.`], r`Por convecção, não só difusão`),
      ex(r`Pressão parcial de $\mathrm{O_2}$ no ar a $1$ atm.`, r`$y_Ap$.`, [r`$0{,}21\cdot101{,}3$.`], r`$\approx21{,}3$ kPa`),
      ex(r`Escreva o fluxo total de $A$ numa mistura binária.`, r`Difusão mais arraste.`, [r`$N_A=x_A(N_A+N_B)-CD_{AB}\frac{dx_A}{dz}$.`], r`$N_A=x_A(N_A+N_B)+J_A$`),
    ],
  ],
  moreTopics: [],
};

export const difusaoMassica: Lesson = {
  slug: "difusao-massica",
  title: "Difusão Mássica",
  summary: "Difusão em regime permanente, através de gás estagnado, em membranas e transiente em meio semi-infinito.",
  goals: [
    "Calcular fluxos difusivos em paredes e membranas",
    "Tratar difusão através de gás estagnado (tubo de Stefan)",
    "Usar solubilidade e permeabilidade",
    "Resolver difusão transiente com a função erro",
  ],
  sections: [
    {
      id: "permanente",
      title: "Regime permanente",
      blocks: [
        {
          type: "formula",
          title: "Parede plana",
          text: r`$N_A=\frac{D_{AB}(C_{A1}-C_{A2})}{L}$. Analogia com resistências: $R_m=\frac{L}{D_{AB}A}$. Para cilindro, $R_m=\frac{\ln(r_2/r_1)}{2\pi D_{AB}L}$.`,
        },
        {
          type: "text",
          text: r`Em membranas sólidas, a concentração na face depende da **solubilidade** $S$ do gás no material: $C=S\,p$. O produto $P_m=D\,S$ é a **permeabilidade**, e $N_A=\frac{P_m(p_1-p_2)}{L}$.`,
        },
      ],
    },
    {
      id: "estagnado",
      title: "Difusão através de gás estagnado",
      blocks: [
        {
          type: "text",
          text: r`No **tubo de Stefan**, um líquido evapora no fundo e o vapor $A$ difunde pelo ar $B$, que não se move ($N_B=0$). O movimento global ajuda o transporte de $A$.`,
        },
        {
          type: "formula",
          title: "Fluxo",
          text: r`$$N_A=\frac{CD_{AB}}{L}\ln\frac{1-x_{A2}}{1-x_{A1}}.$$ Para $x_A$ pequeno, volta à lei de Fick simples.`,
        },
      ],
    },
    {
      id: "transiente",
      title: "Difusão transiente",
      blocks: [
        {
          type: "formula",
          title: "Meio semi-infinito",
          text: r`Superfície mantida em $C_s$ e meio inicialmente em $C_i$: $$\frac{C-C_s}{C_i-C_s}=\operatorname{erf}\left(\frac{z}{2\sqrt{Dt}}\right).$$ A profundidade de penetração é da ordem de $\sqrt{Dt}$.`,
        },
        {
          type: "text",
          text: r`É o modelo da **cementação** do aço (carbono entrando na superfície) e da dopagem de semicondutores. Como a profundidade cresce com $\sqrt t$, dobrar a profundidade exige quatro vezes o tempo. Valores úteis: $\operatorname{erf}(0{,}5)\approx0{,}52$; $\operatorname{erf}(1)\approx0{,}84$; $\operatorname{erf}(2)\approx0{,}995$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fluxo difusivo numa parede plana.`, r`Diferença de concentração.`, [r`$\frac{D(C_1-C_2)}{L}$.`], r`$N_A=D\Delta C/L$`),
      ex(r`O que é um gás estagnado?`, r`$N_B$.`, [r`Espécie que não tem fluxo líquido ($N_B=0$).`], r`Espécie com fluxo nulo`),
      ex(r`Defina permeabilidade.`, r`$D$ e $S$.`, [r`$P_m=DS$.`], r`Difusividade vezes solubilidade`),
      ex(r`Profundidade de penetração na difusão transiente.`, r`Raiz.`, [r`$\sim\sqrt{Dt}$.`], r`$\sim\sqrt{Dt}$`),
      ex(r`Que função aparece na difusão em meio semi-infinito?`, r`Gauss.`, [r`Função erro.`], r`$\operatorname{erf}$`),
    ],
    [
      ex(r`Membrana com $D=10^{-9}$ m²/s, $1$ mm de espessura, concentrações $2$ e $0{,}5$ mol/m³. Fluxo?`, r`$\frac{D\Delta C}{L}$.`, [r`$\frac{10^{-9}\cdot1{,}5}{10^{-3}}$.`], r`$1{,}5\times10^{-6}$ mol/(m²·s)`),
      ex(r`Penetração em $1$ h com $D=10^{-9}$ m²/s.`, r`$\sqrt{Dt}$.`, [r`$\sqrt{3{,}6\times10^{-6}}$.`], r`$\approx1{,}9$ mm`),
      ex(r`Tubo de Stefan: $x_{A1}=0{,}1$, $x_{A2}=0$, $C=40{,}9$ mol/m³, $D=2{,}6\times10^{-5}$, $L=0{,}1$ m. $N_A$?`, r`Fórmula com $\ln$.`, [r`$\frac{40{,}9\cdot2{,}6\times10^{-5}}{0{,}1}\ln\frac{1}{0{,}9}=0{,}0106\cdot0{,}105$.`], r`$\approx1{,}12\times10^{-3}$ mol/(m²·s)`),
      ex(r`Pela lei de Fick simples, quanto daria? Qual a diferença?`, r`$\frac{CD\Delta x}{L}$.`, [r`$0{,}0106\cdot0{,}1\approx1{,}06\times10^{-3}$.`], r`Cerca de $5\%$ menor`),
      ex(r`Resistência difusiva de uma parede cilíndrica.`, r`Como a térmica.`, [r`$\frac{\ln(r_2/r_1)}{2\pi DL}$.`], r`$\ln(r_2/r_1)/(2\pi DL)$`),
    ],
    [
      ex(r`Para dobrar a profundidade de cementação, quanto tempo a mais?`, r`$z\propto\sqrt t$.`, [r`$2^2$.`], r`$4$ vezes`),
      ex(r`No meio semi-infinito, quanto vale $\frac{C-C_s}{C_i-C_s}$ onde $\frac{z}{2\sqrt{Dt}}=0{,}5$?`, r`$\operatorname{erf}(0{,}5)$.`, [r`$\approx0{,}52$.`], r`$\approx0{,}52$`),
      ex(r`Membrana: $P_m=10^{-12}$ mol/(m·s·Pa), $L=0{,}1$ mm, $\Delta p=10^5$ Pa. Fluxo?`, r`$\frac{P_m\Delta p}{L}$.`, [r`$\frac{10^{-12}\cdot10^5}{10^{-4}}$.`], r`$10^{-3}$ mol/(m²·s)`),
      ex(r`Por que o fluxo no tubo de Stefan é maior que pelo Fick simples?`, r`Movimento global.`, [r`O ar estagnado obriga uma velocidade média em direção à saída, que arrasta o vapor.`], r`O arraste global ajuda`),
      ex(r`Por que a evaporação acelera conforme o nível do líquido sobe no tubo de Stefan?`, r`$L$ no denominador.`, [r`Caminho difusivo menor.`], r`O caminho $L$ diminui`),
    ],
    [
      ex(r`Aço com $0{,}2\%$ de C; superfície a $1{,}2\%$. Tempo para ter $0{,}8\%$ a $0{,}5$ mm com $D=10^{-11}$ m²/s ($\operatorname{erf}(0{,}37)\approx0{,}4$)?`, r`$\frac{0{,}8-1{,}2}{0{,}2-1{,}2}=0{,}4$.`, [r`$\frac{z}{2\sqrt{Dt}}=0{,}37$, $\sqrt{Dt}\approx6{,}76\times10^{-4}$.`, r`$t=\frac{4{,}57\times10^{-7}}{10^{-11}}$.`], r`$\approx4{,}6\times10^4$ s ($\approx13$ h)`),
      ex(r`Em que profundidade a concentração praticamente não mudou?`, r`$\operatorname{erf}(2)\approx1$.`, [r`$z\approx4\sqrt{Dt}$.`], r`Além de $\approx4\sqrt{Dt}$`),
      ex(r`O que é difusão com reação química e o módulo de Thiele?`, r`Catalisador poroso.`, [r`Compara a velocidade de reação com a de difusão: Thiele grande significa que só a casca do grão reage.`], r`Reação contra difusão no grão`),
      ex(r`Duas membranas em série. Como combinar?`, r`Resistências.`, [r`Some $\frac{L_i}{P_iA}$.`], r`Somando as resistências`),
      ex(r`Hidrogênio atravessa uma parede de aço proporcional a $\sqrt p$. Por quê?`, r`Dissolução dissociativa.`, [r`O $\mathrm{H_2}$ se dissocia em átomos ao se dissolver (lei de Sieverts): $C\propto\sqrt p$.`], r`Lei de Sieverts`),
    ],
  ],
  moreTopics: [],
};

export const conveccaoMassica: Lesson = {
  slug: "conveccao-massica",
  title: "Convecção Mássica",
  summary: "Coeficiente de transferência de massa, correlações de Sherwood, analogia calor-massa e evaporação.",
  goals: [
    "Calcular fluxos com o coeficiente de transferência de massa",
    "Usar correlações de Sherwood",
    "Aplicar a analogia de Chilton-Colburn",
    "Resolver problemas de evaporação e resfriamento evaporativo",
  ],
  sections: [
    {
      id: "coeficiente",
      title: "Coeficiente de transferência de massa",
      blocks: [
        {
          type: "formula",
          title: "Análogo da lei de Newton",
          text: r`$$N_A=h_mA\,(C_{A,s}-C_{A,\infty})\quad\text{ou}\quad\dot m_A=h_mA\,(\rho_{A,s}-\rho_{A,\infty}),$$ com $h_m$ em m/s. Na superfície de um líquido, a concentração do vapor é a de saturação.`,
        },
        {
          type: "text",
          text: r`Entre duas fases, as resistências se somam (**teoria dos dois filmes**): $\frac{1}{K}=\frac{1}{k_1}+\frac{m}{k_2}$, com $m$ a constante de equilíbrio.`,
        },
      ],
    },
    {
      id: "correlacoes",
      title: "Correlações",
      blocks: [
        {
          type: "list",
          items: [
            r`Basta trocar $Nu\to Sh$ e $Pr\to Sc$ nas correlações de calor.`,
            r`Placa laminar: $\overline{Sh}=0{,}664\,Re_L^{1/2}Sc^{1/3}$.`,
            r`Esfera (Ranz-Marshall): $Sh=2+0{,}6\,Re^{1/2}Sc^{1/3}$. Parada num fluido em repouso, $Sh=2$.`,
            r`Tubo turbulento: $Sh=0{,}023\,Re^{0{,}8}Sc^{1/3}$.`,
          ],
        },
        {
          type: "formula",
          title: "Analogia de Chilton-Colburn",
          text: r`$$\frac{h}{h_m}=\rho c_p\,Le^{2/3}.$$ Medindo a troca de calor, estima-se a de massa (e vice-versa).`,
        },
      ],
    },
    {
      id: "evaporacao",
      title: "Evaporação",
      blocks: [
        {
          type: "text",
          text: r`Ao evaporar, o líquido perde calor latente $\dot m\,h_{fg}$. Em regime permanente, esse calor vem da convecção do ar: $h(T_\infty-T_s)=h_m(\rho_{v,s}-\rho_{v,\infty})h_{fg}$. É o princípio do **termômetro de bulbo úmido**, das torres de resfriamento e do suor.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Equação do fluxo por convecção mássica.`, r`Análoga a Newton.`, [r`$N_A=h_mA\Delta C$.`], r`$N=h_mA(C_s-C_\infty)$`),
      ex(r`Defina o número de Sherwood.`, r`Análogo de Nusselt.`, [r`$\frac{h_mL}{D}$.`], r`$Sh=h_mL/D$`),
      ex(r`Unidade de $h_m$.`, r`$\frac{\text{mol/(m}^2\text{s)}}{\text{mol/m}^3}$.`, [r`m/s.`], r`m/s`),
      ex(r`$Sh$ de uma esfera parada num fluido em repouso.`, r`Só difusão.`, [r`$2$.`], r`$2$`),
      ex(r`Como adaptar uma correlação de calor para massa?`, r`Troque os números.`, [r`$Nu\to Sh$ e $Pr\to Sc$.`], r`$Nu\to Sh$, $Pr\to Sc$`),
    ],
    [
      ex(r`$h_m=0{,}02$ m/s, $A=1$ m², vapor a $0{,}023$ kg/m³ na superfície e $0{,}010$ no ar. Taxa de evaporação?`, r`$h_mA\Delta\rho$.`, [r`$0{,}02\cdot0{,}013$.`], r`$2{,}6\times10^{-4}$ kg/s`),
      ex(r`Placa com $Re_L=10^5$ e $Sc=0{,}6$. $\overline{Sh}$?`, r`$0{,}664Re^{1/2}Sc^{1/3}$.`, [r`$0{,}664\cdot316\cdot0{,}843$.`], r`$\approx177$`),
      ex(r`Com $D=2{,}5\times10^{-5}$ e $L=0{,}5$ m, quanto vale $h_m$?`, r`$\frac{Sh\,D}{L}$.`, [r`$\frac{177\cdot2{,}5\times10^{-5}}{0{,}5}$.`], r`$\approx8{,}9\times10^{-3}$ m/s`),
      ex(r`Gota com $Re=100$ e $Sc=0{,}6$. $Sh$ por Ranz-Marshall?`, r`$2+0{,}6Re^{1/2}Sc^{1/3}$.`, [r`$2+0{,}6\cdot10\cdot0{,}843$.`], r`$\approx7{,}1$`),
      ex(r`Uma esfera de diâmetro $d$ parada no ar. $h_m$?`, r`$Sh=2$.`, [r`$h_m=\frac{2D}{d}$.`], r`$2D/d$`),
    ],
    [
      ex(r`$h=20$ W/(m²·K), ar com $\rho=1{,}2$, $c_p=1007$ e $Le^{2/3}\approx0{,}9$. $h_m$?`, r`Chilton-Colburn.`, [r`$\frac{20}{1{,}2\cdot1007\cdot0{,}9}$.`], r`$\approx0{,}018$ m/s`),
      ex(r`Calor retirado ao evaporar $2{,}6\times10^{-4}$ kg/s de água ($h_{fg}=2{,}44$ MJ/kg).`, r`$\dot mh_{fg}$.`, [r`$2{,}6\times10^{-4}\cdot2{,}44\times10^6$.`], r`$\approx634$ W`),
      ex(r`Placa laminar: dobrando a velocidade, quanto muda $h_m$?`, r`$Sh\propto Re^{1/2}$.`, [r`$\sqrt2$.`], r`Aumenta $\approx41\%$`),
      ex(r`Por que o bulbo úmido marca menos que o seco?`, r`Evaporação.`, [r`A evaporação retira calor latente até que a convecção equilibre.`], r`A evaporação resfria`),
      ex(r`Por que o suor refresca pouco em dias úmidos?`, r`Força motriz.`, [r`O ar já tem muito vapor, $\Delta\rho_v$ é pequeno e pouca água evapora.`], r`Diferença de concentração pequena`),
    ],
    [
      ex(r`Teoria dos dois filmes: $k_1=0{,}01$ e $k_2=0{,}001$ m/s, $m=1$. Coeficiente global?`, r`$\frac1K=\frac1{k_1}+\frac{m}{k_2}$.`, [r`$100+1000=1100$.`], r`$K\approx9{,}1\times10^{-4}$ m/s (o filme 2 controla)`),
      ex(r`Como medir $h_m$ com naftalina?`, r`Sublimação.`, [r`Mede-se a massa perdida por uma peça de naftalina num escoamento e a pressão de vapor conhecida dá a força motriz.`], r`Pela perda de massa por sublimação`),
      ex(r`Escreva o balanço de energia de uma superfície molhada em regime permanente.`, r`Convecção supre a evaporação.`, [r`$h(T_\infty-T_s)=h_m(\rho_{v,s}-\rho_{v,\infty})h_{fg}$.`], r`Calor sensível recebido $=$ calor latente perdido`),
      ex(r`Uma bolinha de açúcar dissolve na água parada. Fluxo depende de quê?`, r`$Sh=2$.`, [r`$h_m=\frac{2D}{d}$: dissolve mais rápido quanto menor.`], r`De $D$, do diâmetro e da solubilidade`),
      ex(r`Escreva o Sherwood para um tubo turbulento.`, r`Análogo de Dittus-Boelter.`, [r`$0{,}023Re^{0{,}8}Sc^{1/3}$.`], r`$Sh=0{,}023\,Re^{0{,}8}Sc^{1/3}$`),
    ],
  ],
  moreTopics: [],
};
