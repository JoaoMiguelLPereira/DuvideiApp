import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f2IntroFluidos: Lesson = {
  slug: "introducao-aos-fluidos",
  title: "Introdução aos Fluidos",
  summary: "Densidade, pressão, unidades de pressão e pressão atmosférica.",
  goals: [
    "Calcular densidade e pressão",
    "Converter unidades de pressão",
    "Distinguir pressão absoluta e manométrica",
  ],
  sections: [
    {
      id: "conceitos",
      title: "Densidade e pressão",
      blocks: [
        {
          type: "formula",
          title: "Definições",
          text: r`$$\rho=\frac{m}{V},\qquad p=\frac{F_\perp}{A}$$ Água: $\rho=1000$ kg/m³ $=1$ g/cm³. Pressão em pascal ($1$ Pa $=1$ N/m²).`,
        },
        {
          type: "list",
          items: [
            r`$1$ atm $=1{,}013\times10^5$ Pa $=760$ mmHg $\approx10{,}3$ m de coluna de água.`,
            r`**Pressão manométrica** = absoluta − atmosférica. O calibrador de pneu mede a manométrica.`,
            r`Num fluido em repouso, a pressão age igualmente em todas as direções e sempre perpendicular às superfícies.`,
          ],
        },
        {
          type: "example",
          statement: r`Uma pessoa de $60$ kg apoiada num salto de $1$ cm² ($g=10$). Pressão?`,
          steps: [r`$p=\frac{600}{10^{-4}}$.`],
          answer: r`$6\times10^6$ Pa (cerca de $60$ atm)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$200$ g ocupando $250$ cm³. Densidade?`, r`$m/V$.`, [r`$0{,}8$ g/cm³.`], r`$0{,}8$ g/cm³ ($800$ kg/m³)`),
      ex(r`Força de $100$ N em $0{,}5$ m². Pressão?`, r`$F/A$.`, [r`$200$.`], r`$200$ Pa`),
      ex(r`Massa de $2$ m³ de água.`, r`$\rho V$.`, [r`$1000\cdot2$.`], r`$2000$ kg`),
      ex(r`Converta $2$ atm em Pa.`, r`$1{,}013\times10^5$.`, [r`$2{,}026\times10^5$.`], r`$\approx2{,}03\times10^5$ Pa`),
      ex(r`Pneu a $30$ psi manométrica: a pressão absoluta é maior ou menor?`, r`Some a atmosférica.`, [r`$30+14{,}7$ psi.`], r`Maior ($\approx44{,}7$ psi)`),
    ],
    [
      ex(r`Força do ar sobre uma mesa de $1$ m² ($p_{atm}=10^5$ Pa). Por que a mesa não quebra?`, r`$pA$; e embaixo?`, [r`$10^5$ N em cima; o ar embaixo empurra igual.`], r`$10^5$ N, equilibrados pelo ar de baixo`),
      ex(r`Mistura de $1$ L de água com $1$ L de óleo ($0{,}8$ g/cm³). Densidade média?`, r`Massa total/volume.`, [r`$\frac{1000+800}{2000}$.`], r`$0{,}9$ g/cm³`),
      ex(r`Prego com ponta de $0{,}1$ mm² empurrado com $20$ N. Pressão?`, r`$0{,}1$ mm² $=10^{-7}$ m².`, [r`$\frac{20}{10^{-7}}$.`], r`$2\times10^8$ Pa`),
      ex(r`Cubo de $10$ cm de aresta e $2{,}7$ kg. Densidade? Que material pode ser?`, r`$V=1000$ cm³.`, [r`$2{,}7$ g/cm³.`], r`$2{,}7$ g/cm³ (alumínio)`),
      ex(r`Pressão de $760$ mmHg em Pa ($\rho_{Hg}=13\,600$, $g=9{,}8$).`, r`$\rho gh$.`, [r`$13\,600\cdot9{,}8\cdot0{,}76$.`], r`$\approx1{,}013\times10^5$ Pa`),
    ],
    [
      ex(r`Hemisférios de Magdeburgo com raio $0{,}3$ m e vácuo interno. Força para separá-los ($p=10^5$)?`, r`Área projetada $\pi R^2$.`, [r`$10^5\cdot\pi\cdot0{,}09$.`], r`$\approx28$ kN`),
      ex(r`Liga de ouro ($19{,}3$) e prata ($10{,}5$ g/cm³) com $1000$ g e densidade $14$. Massa de ouro?`, r`Volumes somam.`, [r`$\frac{m}{19{,}3}+\frac{1000-m}{10{,}5}=\frac{1000}{14}$.`, r`$-0{,}0434m=71{,}43-95{,}24$; $m=548$.`], r`$\approx548$ g`),
      ex(r`Por que facas afiadas cortam melhor?`, r`Área.`, [r`Mesma força em área menor dá pressão maior.`], r`Área menor, pressão maior`),
      ex(r`Força do ar sobre uma janela de $1\times2$ m num furacão em que a pressão fora cai $5\%$ ($p=10^5$).`, r`Diferença de pressão.`, [r`$5000\cdot2$.`], r`$10$ kN para fora`),
      ex(r`Massa do ar numa sala de $5\times4\times3$ m ($\rho=1{,}2$ kg/m³).`, r`$\rho V$.`, [r`$1{,}2\cdot60$.`], r`$72$ kg`),
    ],
    [
      ex(r`Massa total da atmosfera ($p=10^5$ Pa, $R=6{,}4\times10^6$ m, $g=10$).`, r`$pA=Mg$.`, [r`$A=4\pi R^2=5{,}15\times10^{14}$ m².`], r`$\approx5{,}1\times10^{18}$ kg`),
      ex(r`Por que um canudinho não funciona com mais de $10$ m de altura?`, r`A atmosfera sustenta no máximo...`, [r`Mesmo com vácuo perfeito, a pressão atmosférica sustenta só $\sim10{,}3$ m de água.`], r`A atmosfera só equilibra $\approx10{,}3$ m de água`),
      ex(r`Bolha de ar sobe do fundo de um lago de $20$ m até a superfície (temperatura constante). Quanto cresce o volume?`, r`$pV$ constante; fundo a $3$ atm.`, [r`$3\cdot V=1\cdot V'$.`], r`Triplica`),
      ex(r`Compressibilidade: a água tem módulo $B=2{,}2\times10^9$ Pa. Quanto o volume diminui a $100$ atm?`, r`$\frac{\Delta V}V=-\frac{\Delta p}B$.`, [r`$\frac{10^7}{2{,}2\times10^9}$.`], r`$\approx0{,}45\%$`),
      ex(r`Densidade da água a $4$ km de profundidade com a compressão ($\Delta p\approx4\times10^7$ Pa, $B=2{,}2\times10^9$).`, r`$\rho'=\rho(1+\Delta p/B)$.`, [r`$1000(1+0{,}018)$.`], r`$\approx1018$ kg/m³`),
    ],
  ],
  moreTopics: [],
};

export const f2Hidrostatica: Lesson = {
  slug: "pressao-hidrostatica-e-empuxo",
  title: "Pressão Hidrostática e Empuxo",
  summary: "Lei de Stevin, vasos comunicantes, princípio de Pascal, prensa hidráulica e princípio de Arquimedes.",
  goals: [
    "Calcular pressão em profundidade e em manômetros",
    "Aplicar Pascal na prensa hidráulica",
    "Calcular empuxo, peso aparente e fração submersa",
  ],
  sections: [
    {
      id: "stevin",
      title: "Stevin e Pascal",
      blocks: [
        {
          type: "formula",
          title: "Lei de Stevin",
          text: r`$$p=p_0+\rho gh$$ Pontos na mesma altura do mesmo líquido em repouso têm a mesma pressão (vasos comunicantes).`,
        },
        {
          type: "formula",
          title: "Prensa hidráulica",
          text: r`$$\frac{F_1}{A_1}=\frac{F_2}{A_2},\qquad F_1d_1=F_2d_2$$ Pascal: uma variação de pressão se transmite a todo o fluido. Ganha-se força, perde-se deslocamento.`,
        },
      ],
    },
    {
      id: "empuxo",
      title: "Empuxo",
      blocks: [
        {
          type: "formula",
          title: "Princípio de Arquimedes",
          text: r`$$E=\rho_{fluido}\,V_{sub}\,g,\qquad P_{ap}=P-E,\qquad \text{flutuando: }\frac{V_{sub}}{V}=\frac{\rho_{corpo}}{\rho_{fluido}}$$`,
        },
        {
          type: "example",
          statement: r`Bloco de madeira ($600$ kg/m³) flutua na água. Que fração fica submersa? Que massa colocar em cima de um bloco de $0{,}1$ m³ para afundá-lo inteiro?`,
          steps: [r`Fração: $\frac{600}{1000}=0{,}6$.`, r`Inteiro: $E=1000\cdot0{,}1g=100g$; peso do bloco $60g$; falta $40$ kg.`],
          answer: r`$60\%$ submerso; $40$ kg em cima`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Pressão manométrica a $10$ m de água ($g=10$).`, r`$\rho gh$.`, [r`$1000\cdot10\cdot10$.`], r`$10^5$ Pa ($\approx1$ atm)`),
      ex(r`Pressão absoluta no mesmo ponto ($p_0=10^5$).`, r`Some.`, [r`$2\times10^5$.`], r`$2\times10^5$ Pa`),
      ex(r`Prensa com áreas $10$ cm² e $500$ cm². Força de $100$ N na menor ergue quanto?`, r`Razão das áreas.`, [r`$100\cdot50$.`], r`$5000$ N`),
      ex(r`Empuxo num corpo de $2$ L totalmente imerso em água ($g=10$).`, r`$\rho Vg$.`, [r`$1000\cdot0{,}002\cdot10$.`], r`$20$ N`),
      ex(r`Gelo ($0{,}92$) na água: fração submersa?`, r`Razão das densidades.`, [r`$0{,}92$.`], r`$92\%$`),
    ],
    [
      ex(r`Corpo pesa $50$ N no ar e $30$ N na água ($g=10$). Volume e densidade?`, r`$E=20$ N.`, [r`$V=\frac{20}{10^4}=0{,}002$ m³; $m=5$ kg.`], r`$V=2$ L e $\rho=2500$ kg/m³`),
      ex(r`Tubo em U com água e óleo: $10$ cm de óleo ($800$) equilibram quanto de água?`, r`Pressões iguais na interface.`, [r`$800\cdot10=1000h$.`], r`$8$ cm`),
      ex(r`Mergulhador a $30$ m no mar ($1030$ kg/m³, $g=10$). Pressão absoluta?`, r`$p_0+\rho gh$.`, [r`$10^5+309\,000$.`], r`$\approx4{,}1\times10^5$ Pa ($\approx4$ atm)`),
      ex(r`Prensa: pistão pequeno desce $20$ cm, áreas na razão $1:40$. Quanto sobe o grande?`, r`Volume igual.`, [r`$20/40$.`], r`$0{,}5$ cm`),
      ex(r`Balão de $1000$ m³ com hélio ($0{,}18$) no ar ($1{,}2$ kg/m³, $g=10$). Carga máxima?`, r`$E-P_{He}$.`, [r`$(1{,}2-0{,}18)\cdot1000$.`], r`$1020$ kg`),
    ],
    [
      ex(r`Força da água sobre uma comporta vertical de $2$ m de largura e $3$ m de altura (topo na superfície, $g=10$).`, r`Pressão média no meio.`, [r`$\bar p=1000\cdot10\cdot1{,}5$; $F=\bar pA=15\,000\cdot6$.`], r`$90$ kN`),
      ex(r`Ponto de aplicação dessa força (abaixo da superfície).`, r`Centro de pressão: $\frac23$ da altura.`, [r`$\frac23\cdot3$.`], r`$2$ m de profundidade`),
      ex(r`Cubo de $10$ cm e $0{,}8$ g/cm³ flutua numa camada de óleo ($0{,}6$) sobre água. Quanto do cubo fica na água?`, r`$E_{óleo}+E_{água}=P$, cubo atravessando as duas camadas.`, [r`$0{,}6(10-x)+1\cdot x=8$.`], r`$5$ cm na água e $5$ cm no óleo`),
      ex(r`Iceberg: que fração fica fora da água do mar ($\rho_{gelo}=917$, $\rho_{mar}=1025$)?`, r`$1-\frac{917}{1025}$.`, [r`$1-0{,}895$.`], r`$\approx10{,}5\%$`),
      ex(r`Um barco com uma pedra num lago. A pedra é jogada na água. O nível do lago sobe, desce ou fica?`, r`No barco, a pedra desloca seu peso; no fundo, só seu volume.`, [r`Densidade da pedra > água: desloca menos água no fundo.`], r`Desce`),
    ],
    [
      ex(r`Barômetro de água: que altura marcaria $1$ atm?`, r`$\rho gh=p_0$.`, [r`$\frac{1{,}013\times10^5}{1000\cdot9{,}8}$.`], r`$\approx10{,}3$ m`),
      ex(r`Recipiente com água acelera para cima a $a$. Pressão a uma profundidade $h$?`, r`$g$ efetivo.`, [r`$p=p_0+\rho(g+a)h$.`], r`$p_0+\rho(g+a)h$`),
      ex(r`Recipiente com água acelera horizontalmente a $a$. Inclinação da superfície?`, r`Gravidade efetiva.`, [r`$\tan\theta=\frac ag$.`], r`$\tan\theta=a/g$`),
      ex(r`Gelo flutuando num copo derrete. O nível sobe?`, r`O gelo desloca exatamente sua massa em água.`, [r`Derretido, vira o mesmo volume de água que deslocava.`], r`Não muda`),
      ex(r`Uma bola de densidade $\rho_b<\rho_a$ presa no fundo por um fio é solta. Aceleração inicial (ignore viscosidade e massa adicional)?`, r`$(E-P)/m$.`, [r`$a=g\left(\frac{\rho_a}{\rho_b}-1\right)$.`], r`$a=g(\rho_a/\rho_b-1)$ para cima`),
    ],
  ],
  moreTopics: [],
};

export const f2Hidrodinamica: Lesson = {
  slug: "hidrodinamica",
  title: "Hidrodinâmica",
  summary: "Vazão, equação da continuidade, equação de Bernoulli, Torricelli, Venturi e sustentação.",
  goals: [
    "Usar vazão e a equação da continuidade",
    "Aplicar Bernoulli em tubos, tanques e medidores",
    "Explicar fenômenos como sustentação e o efeito Venturi",
  ],
  sections: [
    {
      id: "continuidade",
      title: "Continuidade e Bernoulli",
      blocks: [
        {
          type: "formula",
          title: "Vazão e continuidade",
          text: r`$$Q=Av,\qquad A_1v_1=A_2v_2$$ Fluido incompressível: onde o tubo afina, a velocidade aumenta.`,
        },
        {
          type: "formula",
          title: "Equação de Bernoulli",
          text: r`$$p+\tfrac12\rho v^2+\rho gy=\text{constante ao longo de uma linha de corrente}$$ Vale para fluido ideal (sem viscosidade), incompressível e escoamento estacionário.`,
        },
        {
          type: "list",
          items: [
            r`**Torricelli:** água saindo de um furo a $h$ abaixo da superfície: $v=\sqrt{2gh}$.`,
            r`**Venturi:** na garganta mais estreita a velocidade sobe e a pressão cai.`,
            r`**Sustentação:** o ar mais rápido sobre a asa tem pressão menor que o de baixo.`,
          ],
        },
        {
          type: "example",
          statement: r`Água a $2$ m/s num cano de $4$ cm² passa para $1$ cm². Nova velocidade e queda de pressão (mesma altura)?`,
          steps: [r`$v_2=2\cdot4=8$ m/s.`, r`$\Delta p=\frac12\cdot1000(64-4)$.`],
          answer: r`$8$ m/s e a pressão cai $30$ kPa`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Torneira enche um balde de $10$ L em $20$ s. Vazão?`, r`$V/t$.`, [r`$0{,}5$ L/s.`], r`$5\times10^{-4}$ m³/s`),
      ex(r`Cano de $2$ cm² com água a $3$ m/s. Vazão?`, r`$Av$.`, [r`$2\times10^{-4}\cdot3$.`], r`$6\times10^{-4}$ m³/s`),
      ex(r`Área cai pela metade. O que acontece com a velocidade?`, r`Continuidade.`, [r`Dobra.`], r`Dobra`),
      ex(r`Furo a $5$ m abaixo da superfície de um tanque ($g=10$). Velocidade de saída?`, r`$\sqrt{2gh}$.`, [r`$\sqrt{100}$.`], r`$10$ m/s`),
      ex(r`Por que dois navios lado a lado tendem a se aproximar?`, r`Bernoulli.`, [r`A água entre eles corre mais rápido; a pressão ali cai.`], r`Pressão menor na água entre eles`),
    ],
    [
      ex(r`Mangueira de $2$ cm de diâmetro a $1$ m/s com bico de $0{,}5$ cm. Velocidade no bico?`, r`$A\propto d^2$.`, [r`$1\cdot16$.`], r`$16$ m/s`),
      ex(r`Água a $3$ m/s e $2\times10^5$ Pa sobe $5$ m num cano de mesma seção ($g=10$). Pressão em cima?`, r`Mesma velocidade.`, [r`$2\times10^5-1000\cdot10\cdot5$.`], r`$1{,}5\times10^5$ Pa`),
      ex(r`Venturi: $v_1=2$ m/s, $v_2=6$ m/s, água. Diferença de pressão?`, r`$\frac12\rho(v_2^2-v_1^2)$.`, [r`$500\cdot32$.`], r`$16$ kPa`),
      ex(r`Vento a $30$ m/s sobre um telhado de $100$ m² (ar parado embaixo, $\rho=1{,}2$). Força para cima?`, r`$\Delta p=\frac12\rho v^2$.`, [r`$540\cdot100$.`], r`$54$ kN`),
      ex(r`Tanque com furo a $1{,}25$ m do chão e $5$ m abaixo da superfície ($g=10$). A que distância o jato chega ao chão?`, r`$v=10$; queda de $1{,}25$ m em $0{,}5$ s.`, [r`$10\cdot0{,}5$.`], r`$5$ m`),
    ],
    [
      ex(r`Medidor de Venturi: $A_1=4A_2$, diferença de pressão de $15$ kPa, água. Velocidade na entrada?`, r`$\Delta p=\frac12\rho v_1^2(16-1)$.`, [r`$15\,000=7500v_1^2$.`], r`$v_1\approx1{,}41$ m/s`),
      ex(r`Tubo de Pitot no ar ($1{,}2$) marca diferença de $600$ Pa. Velocidade do avião?`, r`$\Delta p=\frac12\rho v^2$.`, [r`$v^2=1000$.`], r`$\approx31{,}6$ m/s`),
      ex(r`Sifão: água sai a $2$ m abaixo da superfície do reservatório ($g=10$). Velocidade?`, r`Torricelli.`, [r`$\sqrt{40}$.`], r`$\approx6{,}3$ m/s`),
      ex(r`No sifão anterior, o topo do tubo está $1$ m acima da superfície. Pressão no topo ($p_0=10^5$)?`, r`Bernoulli entre a superfície e o topo.`, [r`$p=10^5-\frac12\cdot1000\cdot40-1000\cdot10\cdot1$.`], r`$7\times10^4$ Pa`),
      ex(r`Tanque cilíndrico de seção $A$ esvazia por um furo de área $a$. Mostre que $\frac{dh}{dt}=-\frac aA\sqrt{2gh}$.`, r`Volume que sai = queda do nível.`, [r`$A\,dh=-a v\,dt$ com $v=\sqrt{2gh}$.`], r`$\frac{dh}{dt}=-\frac aA\sqrt{2gh}$`),
    ],
    [
      ex(r`Tempo para esvaziar o tanque anterior a partir de $h_0$.`, r`Separe: $\frac{dh}{\sqrt h}=-\frac aA\sqrt{2g}\,dt$.`, [r`$2\sqrt{h_0}=\frac aA\sqrt{2g}\,t$.`], r`$t=\frac Aa\sqrt{\frac{2h_0}{g}}$`),
      ex(r`Por que a água que cai de uma torneira afina?`, r`Continuidade.`, [r`Ao cair, acelera; vazão constante exige área menor.`], r`Acelera e, com vazão constante, a área diminui`),
      ex(r`Avião de $10^5$ kg com asas de $200$ m² voa nivelado. Diferença de pressão entre as faces ($g=10$)?`, r`$\Delta p\,A=mg$.`, [r`$\frac{10^6}{200}$.`], r`$5$ kPa`),
      ex(r`Lei de Poiseuille: num tubo viscoso, se o raio cai pela metade (mesma pressão), a vazão cai quanto?`, r`$Q\propto r^4$.`, [r`$\frac1{16}$.`], r`Cai para $1/16$`),
      ex(r`Jato de água vertical sai a $10$ m/s de um bico de $1$ cm². Área do jato a $3$ m de altura ($g=10$)?`, r`$v^2=100-60=40$.`, [r`$A_2=A_1\frac{10}{6{,}32}$.`], r`$\approx1{,}58$ cm²`),
    ],
  ],
  moreTopics: [],
};

export const f2Temperatura: Lesson = {
  slug: "escalas-de-temperatura-e-dilatacao-termica",
  title: "Escalas de Temperatura e Dilatação Térmica",
  summary: "Equilíbrio térmico, escalas Celsius, Fahrenheit e Kelvin, dilatação linear, superficial e volumétrica.",
  goals: [
    "Converter entre escalas de temperatura",
    "Calcular dilatações linear, superficial e volumétrica",
    "Resolver problemas de lâminas bimetálicas e líquidos",
  ],
  sections: [
    {
      id: "escalas",
      title: "Escalas",
      blocks: [
        {
          type: "text",
          text: r`**Lei zero:** se A e B estão em equilíbrio térmico com C, estão em equilíbrio entre si. Isso permite usar termômetros.`,
        },
        {
          type: "formula",
          title: "Conversões",
          text: r`$$T_K=T_C+273{,}15,\qquad \frac{T_C}{5}=\frac{T_F-32}{9}$$ Variações: $\Delta T_K=\Delta T_C$ e $\Delta T_F=1{,}8\,\Delta T_C$.`,
        },
      ],
    },
    {
      id: "dilatacao",
      title: "Dilatação",
      blocks: [
        {
          type: "formula",
          title: "Dilatação térmica",
          text: r`$$\Delta L=\alpha L_0\Delta T,\qquad \Delta A=2\alpha A_0\Delta T,\qquad \Delta V=\beta V_0\Delta T,\ \beta=3\alpha$$`,
        },
        {
          type: "list",
          items: [
            r`Um furo numa chapa dilata como se fosse feito do próprio material.`,
            r`**Dilatação aparente** de um líquido num recipiente: $\beta_{ap}=\beta_{liq}-\beta_{rec}$.`,
            r`A água se contrai de $0$ a $4$ °C (densidade máxima a $4$ °C): por isso lagos congelam de cima para baixo.`,
            r`Tensão térmica numa barra presa nas pontas: $\sigma=E\alpha\Delta T$.`,
          ],
        },
        {
          type: "example",
          statement: r`Trilho de aço ($\alpha=1{,}2\times10^{-5}$/°C) de $10$ m aquece de $10$ °C para $40$ °C. Quanto dilata?`,
          steps: [r`$\Delta L=1{,}2\times10^{-5}\cdot10\cdot30$.`],
          answer: r`$3{,}6$ mm`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$25$ °C em kelvin.`, r`Some $273$.`, [r`$298$.`], r`$298$ K`),
      ex(r`$100$ °F em Celsius.`, r`$\frac{5}{9}(F-32)$.`, [r`$\frac59\cdot68$.`], r`$\approx37{,}8$ °C`),
      ex(r`$20$ °C em Fahrenheit.`, r`$1{,}8C+32$.`, [r`$36+32$.`], r`$68$ °F`),
      ex(r`Variação de $10$ °C equivale a quanto em K e em °F?`, r`Variações.`, [r`$10$ K e $18$ °F.`], r`$10$ K e $18$ °F`),
      ex(r`Barra de $2$ m com $\alpha=2\times10^{-5}$/°C aquece $50$ °C. Dilatação?`, r`$\alpha L\Delta T$.`, [r`$2\times10^{-5}\cdot2\cdot50$.`], r`$2$ mm`),
    ],
    [
      ex(r`Temperatura em que Celsius e Fahrenheit marcam o mesmo número.`, r`$C=F$.`, [r`$\frac C5=\frac{C-32}9$: $9C=5C-160$.`], r`$-40$`),
      ex(r`Chapa de $1$ m² de alumínio ($\alpha=2{,}4\times10^{-5}$) aquece $100$ °C. Aumento de área?`, r`$2\alpha A\Delta T$.`, [r`$4{,}8\times10^{-3}$.`], r`$48$ cm²`),
      ex(r`Recipiente de $1$ L de vidro ($\beta=2{,}7\times10^{-5}$) cheio de mercúrio ($1{,}8\times10^{-4}$) aquece $50$ °C. Quanto transborda?`, r`$\beta_{ap}V\Delta T$.`, [r`$(1{,}53\times10^{-4})\cdot1000\cdot50$ cm³.`], r`$\approx7{,}7$ cm³`),
      ex(r`Escala X marca $10$ no gelo e $60$ na água fervendo. Quanto marca a $40$ °C?`, r`Proporção.`, [r`$10+40\cdot0{,}5$.`], r`$30$ X`),
      ex(r`Furo de $2$ cm numa placa de aço ($1{,}2\times10^{-5}$) aquecida $200$ °C. Novo diâmetro?`, r`Dilata como o aço.`, [r`$2(1+0{,}0024)$.`], r`$2{,}0048$ cm`),
    ],
    [
      ex(r`Barras de aço ($1{,}2\times10^{-5}$) e latão ($1{,}9\times10^{-5}$): que comprimentos dão diferença constante de $10$ cm em qualquer temperatura?`, r`$\alpha_aL_a=\alpha_lL_l$ e $L_a-L_l=10$.`, [r`$1{,}2L_a=1{,}9L_l$; $L_a=1{,}583L_l$.`, r`$0{,}583L_l=10$.`], r`$L_l\approx17{,}1$ cm e $L_a\approx27{,}1$ cm`),
      ex(r`Barra de aço presa entre paredes aquece $40$ °C. Tensão ($E=200$ GPa, $\alpha=1{,}2\times10^{-5}$)?`, r`$E\alpha\Delta T$.`, [r`$2\times10^{11}\cdot4{,}8\times10^{-4}$.`], r`$96$ MPa`),
      ex(r`Relógio de pêndulo de latão ($1{,}9\times10^{-5}$) acerta a $20$ °C. A $30$ °C, adianta ou atrasa e quanto por dia?`, r`$T\propto\sqrt L$: $\frac{\Delta T}T=\frac12\alpha\Delta\theta$.`, [r`$\frac12\cdot1{,}9\times10^{-4}=9{,}5\times10^{-5}$; $\cdot86\,400$.`], r`Atrasa $\approx8{,}2$ s por dia`),
      ex(r`Lâmina bimetálica aquecida: para que lado curva?`, r`Qual dilata mais?`, [r`O metal de maior $\alpha$ fica no lado de fora da curva.`], r`Curva para o lado do metal de menor $\alpha$`),
      ex(r`Densidade de um líquido a $\Delta T$: mostre que $\rho\approx\rho_0(1-\beta\Delta T)$.`, r`$\rho=m/V$.`, [r`$\rho=\frac{m}{V_0(1+\beta\Delta T)}\approx\rho_0(1-\beta\Delta T)$.`], r`$\rho\approx\rho_0(1-\beta\Delta T)$`),
    ],
    [
      ex(r`Anel de aço de diâmetro interno $4{,}98$ cm a $20$ °C deve encaixar num eixo de $5{,}00$ cm. A que temperatura aquecê-lo ($\alpha=1{,}2\times10^{-5}$)?`, r`$\Delta D=\alpha D\Delta T$.`, [r`$0{,}02=1{,}2\times10^{-5}\cdot4{,}98\cdot\Delta T$.`], r`$\approx355$ °C`),
      ex(r`Mostre que $\beta=3\alpha$ para pequenas variações.`, r`Cubo de lado $L$.`, [r`$V=L_0^3(1+\alpha\Delta T)^3\approx V_0(1+3\alpha\Delta T)$.`], r`$\beta=3\alpha$`),
      ex(r`Termômetro de mercúrio: bulbo de $0{,}2$ cm³, capilar de $0{,}01$ mm². Quanto sobe a coluna por °C ($\beta_{ap}=1{,}6\times10^{-4}$)?`, r`$\Delta V/A$.`, [r`Por grau: $\Delta V=0{,}2\cdot1{,}6\times10^{-4}=3{,}2\times10^{-5}$ cm³ $=0{,}032$ mm³.`, r`$\frac{0{,}032}{0{,}01}$.`], r`$3{,}2$ mm/°C`),
      ex(r`Por que pontes têm juntas de dilatação?`, r`Tensão térmica.`, [r`Sem folga, a dilatação geraria tensões enormes ($E\alpha\Delta T$) e trincas.`], r`Para permitir a dilatação sem tensões`),
      ex(r`Escala Rankine: zero absoluto e graus do tamanho do Fahrenheit. Quanto é $0$ °C?`, r`$0$ °C $=32$ °F $=273{,}15$ K.`, [r`$273{,}15\cdot1{,}8$.`], r`$\approx491{,}7$ °R`),
    ],
  ],
  moreTopics: [],
};

export const f2Calor: Lesson = {
  slug: "transferencia-de-calor",
  title: "Transferência de Calor",
  summary: "Calor sensível e latente, calorimetria, condução, convecção e radiação.",
  goals: [
    "Calcular calor sensível e latente",
    "Resolver problemas de equilíbrio térmico",
    "Calcular fluxo de calor por condução e radiação",
  ],
  sections: [
    {
      id: "calorimetria",
      title: "Calorimetria",
      blocks: [
        {
          type: "formula",
          title: "Calor sensível e latente",
          text: r`$$Q=mc\Delta T,\qquad Q=mL$$ Água: $c=1$ cal/(g·°C) $=4186$ J/(kg·K); gelo: $c=0{,}5$ cal/(g·°C); fusão $L_f=80$ cal/g; vaporização $L_v=540$ cal/g.`,
        },
        {
          type: "text",
          text: r`Num sistema isolado, $\sum Q=0$: o calor que uns cedem é o que os outros recebem. Durante a mudança de fase, a temperatura fica constante.`,
        },
      ],
    },
    {
      id: "transporte",
      title: "Condução, convecção e radiação",
      blocks: [
        {
          type: "formula",
          title: "Condução e radiação",
          text: r`$$H=\frac{kA\,\Delta T}{L},\qquad P=e\sigma AT^4$$ com $\sigma=5{,}67\times10^{-8}$ W/(m²·K⁴). Camadas em série somam resistências $R=\frac{L}{kA}$. A radiação líquida trocada com o ambiente é $e\sigma A(T^4-T_{amb}^4)$.`,
        },
        {
          type: "text",
          text: r`**Convecção** é o transporte pelo movimento do fluido (ar quente sobe). A **radiação** não precisa de meio: é assim que o Sol aquece a Terra.`,
        },
        {
          type: "example",
          statement: r`$200$ g de água a $80$ °C misturados com $300$ g a $20$ °C. Temperatura final?`,
          steps: [r`$200(T-80)+300(T-20)=0$.`, r`$500T=16\,000+6000$.`],
          answer: r`$44$ °C`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calor para aquecer $500$ g de água de $20$ a $70$ °C (em cal).`, r`$mc\Delta T$.`, [r`$500\cdot1\cdot50$.`], r`$25\,000$ cal`),
      ex(r`Calor para fundir $100$ g de gelo a $0$ °C.`, r`$mL_f$.`, [r`$100\cdot80$.`], r`$8000$ cal`),
      ex(r`Converta $1000$ cal em joules.`, r`$4{,}186$.`, [r`$4186$.`], r`$\approx4186$ J`),
      ex(r`Como o calor do Sol chega à Terra?`, r`Há vácuo no caminho.`, [r`Radiação.`], r`Por radiação`),
      ex(r`Capacidade térmica de $2$ kg de água ($c=4186$).`, r`$C=mc$.`, [r`$8372$.`], r`$8372$ J/K`),
    ],
    [
      ex(r`$100$ g de ferro ($c=0{,}11$) a $200$ °C em $500$ g de água a $20$ °C. Temperatura final?`, r`$\sum Q=0$.`, [r`$11(T-200)+500(T-20)=0$; $511T=12\,200$.`], r`$\approx23{,}9$ °C`),
      ex(r`Parede de tijolo de $10$ m², $20$ cm, $k=0{,}6$ W/(m·K), com $25$ °C de diferença. Fluxo?`, r`$kA\Delta T/L$.`, [r`$\frac{0{,}6\cdot10\cdot25}{0{,}2}$.`], r`$750$ W`),
      ex(r`Calor para transformar $10$ g de gelo a $-10$ °C em água a $20$ °C.`, r`Três etapas.`, [r`$10\cdot0{,}5\cdot10+10\cdot80+10\cdot20=50+800+200$.`], r`$1050$ cal`),
      ex(r`Potência irradiada por um corpo humano ($A=1{,}8$ m², $T=306$ K, $e=1$).`, r`$\sigma AT^4$.`, [r`$5{,}67\times10^{-8}\cdot1{,}8\cdot8{,}77\times10^9$.`], r`$\approx895$ W (o ambiente devolve boa parte)`),
      ex(r`Aquecedor de $1000$ W aquece $2$ L de água de $20$ a $100$ °C em quanto tempo (sem perdas)?`, r`$Q=mc\Delta T$.`, [r`$2\cdot4186\cdot80=669\,760$ J.`], r`$\approx670$ s ($\approx11$ min)`),
    ],
    [
      ex(r`$50$ g de gelo a $0$ °C em $200$ g de água a $30$ °C. Estado final?`, r`O gelo derrete todo?`, [r`Fundir tudo: $4000$ cal; água esfriando até $0$: $6000$ cal: derrete tudo.`, r`$4000+50T=200(30-T)$: $250T=2000$.`], r`Tudo água a $8$ °C`),
      ex(r`$100$ g de gelo a $0$ °C em $100$ g de água a $40$ °C. Estado final?`, r`Compare os calores.`, [r`Água até $0$: $4000$ cal; derrete $\frac{4000}{80}=50$ g.`], r`$0$ °C com $50$ g de gelo e $150$ g de água`),
      ex(r`Parede de duas camadas: $10$ cm de tijolo ($k=0{,}6$) e $5$ cm de isopor ($k=0{,}03$), $1$ m², $\Delta T=20$ K. Fluxo?`, r`Some resistências.`, [r`$R=\frac{0{,}1}{0{,}6}+\frac{0{,}05}{0{,}03}=0{,}167+1{,}667=1{,}833$.`], r`$\approx10{,}9$ W`),
      ex(r`Se a temperatura absoluta de uma estrela dobra, a potência irradiada...`, r`$T^4$.`, [r`$2^4$.`], r`Fica $16$ vezes maior`),
      ex(r`Bala de chumbo ($c=128$ J/kg·K) a $300$ m/s para num alvo; metade da energia aquece a bala. Aumento de temperatura?`, r`$\frac12\cdot\frac12v^2=c\Delta T$.`, [r`$\frac{22\,500}{128}$.`], r`$\approx176$ K`),
    ],
    [
      ex(r`Lei de resfriamento de Newton: café a $90$ °C numa sala a $20$ °C cai para $60$ °C em $10$ min. Quando chega a $40$ °C?`, r`$T-T_a=(T_0-T_a)e^{-kt}$.`, [r`$\frac{40}{70}=e^{-10k}$; $\frac{20}{70}=e^{-kt}$.`, r`$t=10\frac{\ln3{,}5}{\ln1{,}75}=10\cdot\frac{1{,}253}{0{,}560}$.`], r`$\approx22{,}4$ min`),
      ex(r`Lago com camada de gelo de espessura $x$: mostre que $x$ cresce como $\sqrt t$ (ar a $-T$, água a $0$).`, r`Calor latente sai por condução: $\rho L\frac{dx}{dt}=\frac{kT}{x}$.`, [r`$x\,dx=\frac{kT}{\rho L}dt$: $x^2=\frac{2kT}{\rho L}t$.`], r`$x=\sqrt{2kTt/(\rho L)}$`),
      ex(r`Temperatura de equilíbrio da Terra sem atmosfera ($1360$ W/m², albedo $0{,}3$).`, r`Absorve em $\pi R^2$, irradia em $4\pi R^2$.`, [r`$T^4=\frac{0{,}7\cdot1360}{4\sigma}=4{,}2\times10^9$.`], r`$\approx255$ K ($-18$ °C)`),
      ex(r`Por que um piso de cerâmica parece mais frio que um tapete na mesma temperatura?`, r`Condutividade.`, [r`A cerâmica conduz melhor e tira calor do pé mais rápido.`], r`A cerâmica conduz mais calor para fora do pé`),
      ex(r`Barra de comprimento $L$ entre $T_1$ e $T_2$ com $k$ variando como $k_0(1+ax)$. Fluxo de calor?`, r`$H=-kA\frac{dT}{dx}$ constante.`, [r`$\int_0^L\frac{dx}{k_0(1+ax)}=\frac{\ln(1+aL)}{ak_0}$.`], r`$H=\frac{k_0aA(T_1-T_2)}{\ln(1+aL)}$`),
    ],
  ],
  moreTopics: [],
};

export const f2GasesIdeais: Lesson = {
  slug: "gases-ideais",
  title: "Gases Ideais",
  summary: "Equação de estado, transformações gasosas, teoria cinética, energia interna e distribuição de velocidades.",
  goals: [
    "Usar a equação de Clapeyron em transformações",
    "Relacionar temperatura com energia cinética molecular",
    "Calcular velocidade quadrática média e energia interna",
  ],
  sections: [
    {
      id: "estado",
      title: "Equação de estado",
      blocks: [
        {
          type: "formula",
          title: "Gás ideal",
          text: r`$$pV=nRT=Nk_BT,\qquad R=8{,}31\ \text{J/(mol·K)},\quad k_B=1{,}38\times10^{-23}\ \text{J/K}$$ Para a mesma massa: $\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}$.`,
        },
        {
          type: "list",
          items: [
            r`Isotérmica (Boyle): $pV$ constante.`,
            r`Isobárica (Charles): $V/T$ constante.`,
            r`Isocórica (Gay-Lussac): $p/T$ constante.`,
            r`CNTP: $1$ mol ocupa $22{,}4$ L a $0$ °C e $1$ atm.`,
          ],
        },
      ],
    },
    {
      id: "cinetica",
      title: "Teoria cinética",
      blocks: [
        {
          type: "formula",
          title: "Energia e velocidades",
          text: r`$$\bar K=\tfrac32k_BT,\qquad v_{rms}=\sqrt{\frac{3RT}{M}},\qquad pV=\tfrac13Nm\overline{v^2}$$ Gás monoatômico: $U=\frac32nRT$; diatômico (temperatura ambiente): $U=\frac52nRT$.`,
        },
        {
          type: "text",
          text: r`A temperatura mede a energia cinética média das moléculas. **Equipartição:** cada grau de liberdade quadrático contribui com $\frac12k_BT$ por molécula.`,
        },
        {
          type: "example",
          statement: r`$v_{rms}$ das moléculas de $\mathrm{N_2}$ ($M=0{,}028$ kg/mol) a $300$ K.`,
          steps: [r`$\sqrt{\frac{3\cdot8{,}31\cdot300}{0{,}028}}=\sqrt{267\,000}$.`],
          answer: r`$\approx517$ m/s`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$2$ mol a $300$ K em $0{,}05$ m³. Pressão?`, r`$nRT/V$.`, [r`$\frac{2\cdot8{,}31\cdot300}{0{,}05}$.`], r`$\approx99{,}7$ kPa`),
      ex(r`Gás a $T$ constante tem o volume reduzido à metade. Pressão?`, r`Boyle.`, [r`Dobra.`], r`Dobra`),
      ex(r`Gás a $p$ constante de $300$ K para $600$ K. Volume?`, r`Charles.`, [r`Dobra.`], r`Dobra`),
      ex(r`Energia cinética média de uma molécula a $300$ K.`, r`$\frac32k_BT$.`, [r`$1{,}5\cdot1{,}38\times10^{-23}\cdot300$.`], r`$\approx6{,}2\times10^{-21}$ J`),
      ex(r`Quantos mols em $44$ g de $\mathrm{CO_2}$?`, r`$M=44$ g/mol.`, [r`$1$.`], r`$1$ mol`),
    ],
    [
      ex(r`Pneu a $27$ °C e $3$ atm aquece a $57$ °C (volume constante). Pressão?`, r`$p/T$.`, [r`$3\cdot\frac{330}{300}$.`], r`$3{,}3$ atm`),
      ex(r`Gás vai de $(1$ atm, $10$ L, $300$ K$)$ a $(2$ atm, $8$ L$)$. Temperatura final?`, r`$\frac{pV}T$.`, [r`$300\cdot\frac{16}{10}$.`], r`$480$ K`),
      ex(r`Razão $v_{rms}$ do $\mathrm{H_2}$ e do $\mathrm{O_2}$ na mesma temperatura.`, r`$\sqrt{M_O/M_H}$.`, [r`$\sqrt{16}$.`], r`$4$`),
      ex(r`Energia interna de $3$ mol de gás monoatômico a $400$ K.`, r`$\frac32nRT$.`, [r`$1{,}5\cdot3\cdot8{,}31\cdot400$.`], r`$\approx15$ kJ`),
      ex(r`Número de moléculas em $1$ m³ a $1$ atm e $273$ K.`, r`$N=\frac{pV}{k_BT}$.`, [r`$\frac{1{,}013\times10^5}{1{,}38\times10^{-23}\cdot273}$.`], r`$\approx2{,}7\times10^{25}$`),
    ],
    [
      ex(r`A que temperatura o $v_{rms}$ do hélio ($0{,}004$ kg/mol) é $1000$ m/s?`, r`$T=\frac{Mv^2}{3R}$.`, [r`$\frac{0{,}004\cdot10^6}{24{,}93}$.`], r`$\approx160$ K`),
      ex(r`Dois recipientes de $1$ L e $2$ L, a $300$ K, com $2$ atm e $5$ atm, são ligados. Pressão final?`, r`Mols somam.`, [r`$\frac{2\cdot1+5\cdot2}{3}$.`], r`$4$ atm`),
      ex(r`Massa de ar ($M=0{,}029$) numa sala de $60$ m³ a $27$ °C e $1$ atm.`, r`$m=\frac{pVM}{RT}$.`, [r`$\frac{1{,}013\times10^5\cdot60\cdot0{,}029}{8{,}31\cdot300}$.`], r`$\approx70{,}7$ kg`),
      ex(r`Velocidade de escape da Terra é $11{,}2$ km/s. Por que a Terra perdeu o hidrogênio e não o nitrogênio?`, r`$v_{rms}$ e cauda da distribuição.`, [r`O $\mathrm{H_2}$ tem $v_{rms}\approx1{,}9$ km/s a $300$ K; a cauda rápida escapa ao longo de bilhões de anos.`, r`O $\mathrm{N_2}$ é $3{,}7$ vezes mais lento.`], r`Moléculas leves são rápidas e a fração que escapa é relevante`),
      ex(r`Energia interna de $1$ mol de $\mathrm{O_2}$ a $300$ K (diatômico).`, r`$\frac52RT$.`, [r`$2{,}5\cdot8{,}31\cdot300$.`], r`$\approx6{,}2$ kJ`),
    ],
    [
      ex(r`Deduza $p=\frac13\rho\overline{v^2}$ pensando em moléculas batendo numa parede.`, r`Cada choque transfere $2mv_x$.`, [r`Taxa de choques numa área $A$: $\frac12n v_xA$; força $=nmv_x^2A$.`, r`Média: $\overline{v_x^2}=\frac13\overline{v^2}$.`], r`$p=\frac13nm\overline{v^2}=\frac13\rho\overline{v^2}$`),
      ex(r`Atmosfera isotérmica: mostre que $p(h)=p_0e^{-Mgh/RT}$.`, r`$dp=-\rho g\,dh$ com $\rho=\frac{pM}{RT}$.`, [r`$\frac{dp}p=-\frac{Mg}{RT}dh$.`], r`$p=p_0e^{-Mgh/RT}$`),
      ex(r`Altura de escala da atmosfera ($M=0{,}029$, $T=280$ K, $g=9{,}8$).`, r`$H=\frac{RT}{Mg}$.`, [r`$\frac{8{,}31\cdot280}{0{,}029\cdot9{,}8}$.`], r`$\approx8{,}2$ km`),
      ex(r`Livre caminho médio do ar ($d=3\times10^{-10}$ m, $n=2{,}5\times10^{25}$/m³).`, r`$\lambda=\frac{1}{\sqrt2\pi d^2n}$.`, [r`$\frac{1}{1{,}414\cdot3{,}14\cdot9\times10^{-20}\cdot2{,}5\times10^{25}}$.`], r`$\approx1\times10^{-7}$ m ($0{,}1\,\mu$m)`),
      ex(r`Van der Waals: $(p+\frac{an^2}{V^2})(V-nb)=nRT$. O que corrigem $a$ e $b$?`, r`Atração e volume próprio.`, [r`$a$: atração entre moléculas (reduz a pressão na parede); $b$: volume ocupado pelas moléculas.`], r`$a$ corrige a atração; $b$, o volume das moléculas`),
    ],
  ],
  moreTopics: [],
};

export const f2PrimeiraLei: Lesson = {
  slug: "primeira-lei-da-termodinamica",
  title: "Primeira Lei da Termodinâmica",
  summary: "Trabalho de um gás, primeira lei, processos isobárico, isocórico, isotérmico e adiabático, calores específicos molares.",
  goals: [
    "Calcular o trabalho de um gás pelo diagrama pV",
    "Aplicar a primeira lei aos quatro processos",
    "Usar Cv, Cp e o expoente adiabático",
  ],
  sections: [
    {
      id: "primeira-lei",
      title: "Primeira lei",
      blocks: [
        {
          type: "formula",
          title: "Energia",
          text: r`$$\Delta U=Q-W,\qquad W=\int p\,dV$$ $Q>0$ entra calor; $W>0$ o gás realiza trabalho (expande). No diagrama $pV$, $W$ é a área sob a curva; num ciclo, a área interna.`,
        },
        {
          type: "list",
          items: [
            r`**Isocórico:** $W=0$; $Q=\Delta U=nC_v\Delta T$.`,
            r`**Isobárico:** $W=p\Delta V$; $Q=nC_p\Delta T$.`,
            r`**Isotérmico:** $\Delta U=0$; $Q=W=nRT\ln\frac{V_f}{V_i}$.`,
            r`**Adiabático:** $Q=0$; $W=-\Delta U$; $pV^\gamma$ constante e $TV^{\gamma-1}$ constante.`,
          ],
        },
        {
          type: "formula",
          title: "Calores específicos molares",
          text: r`$$C_p-C_v=R,\qquad \gamma=\frac{C_p}{C_v}$$ Monoatômico: $C_v=\frac32R$, $\gamma=\frac53$. Diatômico: $C_v=\frac52R$, $\gamma=\frac75$.`,
        },
        {
          type: "example",
          statement: r`$2$ mol de gás monoatômico aquecidos a pressão constante de $300$ K a $400$ K. $Q$, $W$ e $\Delta U$?`,
          steps: [r`$\Delta U=2\cdot\frac32\cdot8{,}31\cdot100=2493$ J.`, r`$W=nR\Delta T=1662$ J.`, r`$Q=\Delta U+W=4155$ J.`],
          answer: r`$Q\approx4{,}16$ kJ, $W\approx1{,}66$ kJ, $\Delta U\approx2{,}49$ kJ`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Gás recebe $500$ J e realiza $200$ J. $\Delta U$?`, r`$Q-W$.`, [r`$300$.`], r`$300$ J`),
      ex(r`Expansão a $10^5$ Pa de $1$ L para $3$ L. Trabalho?`, r`$p\Delta V$.`, [r`$10^5\cdot2\times10^{-3}$.`], r`$200$ J`),
      ex(r`Num processo isocórico, quanto vale o trabalho?`, r`$\Delta V=0$.`, [r`Zero.`], r`Zero`),
      ex(r`Num processo isotérmico de gás ideal, quanto vale $\Delta U$?`, r`$U$ depende só de $T$.`, [r`Zero.`], r`Zero`),
      ex(r`Compressão adiabática: a temperatura sobe ou desce?`, r`$W<0$, $Q=0$.`, [r`$\Delta U=-W>0$.`], r`Sobe`),
    ],
    [
      ex(r`$1$ mol isotérmico a $300$ K dobra o volume. Calor recebido?`, r`$nRT\ln2$.`, [r`$8{,}31\cdot300\cdot0{,}693$.`], r`$\approx1728$ J`),
      ex(r`Ciclo retangular no $pV$ entre $1$ e $3$ atm e $1$ e $2$ L. Trabalho por ciclo?`, r`Área.`, [r`$2\text{ atm}\cdot1\text{ L}=2\cdot101{,}3$ J.`], r`$\approx203$ J`),
      ex(r`$3$ mol de diatômico aquecidos a volume constante em $50$ K. Calor?`, r`$nC_v\Delta T$.`, [r`$3\cdot\frac52\cdot8{,}31\cdot50$.`], r`$\approx3{,}1$ kJ`),
      ex(r`Ar ($\gamma=1{,}4$) comprimido adiabaticamente a $1/10$ do volume a partir de $300$ K. Temperatura final?`, r`$TV^{\gamma-1}$.`, [r`$300\cdot10^{0{,}4}$.`], r`$\approx754$ K`),
      ex(r`Mesmo caso: pressão final a partir de $1$ atm.`, r`$pV^\gamma$.`, [r`$10^{1{,}4}$.`], r`$\approx25$ atm`),
    ],
    [
      ex(r`Trabalho na compressão adiabática de $1$ mol de ar de $300$ K a $754$ K.`, r`$W=-nC_v\Delta T$.`, [r`$-\frac52\cdot8{,}31\cdot454$.`], r`$\approx-9{,}4$ kJ (recebido)`),
      ex(r`Expansão livre de um gás ideal (para o vácuo, isolado). $Q$, $W$, $\Delta U$ e $\Delta T$?`, r`Não empurra nada.`, [r`$W=0$, $Q=0$, $\Delta U=0$, $\Delta T=0$.`], r`Todos zero`),
      ex(r`Gás vai de A a B por dois caminhos: $Q_1=100$ J, $W_1=40$ J; no caminho 2, $W_2=20$ J. $Q_2$?`, r`$\Delta U$ igual.`, [r`$\Delta U=60$; $Q_2=60+20$.`], r`$80$ J`),
      ex(r`Mostre que $W=\frac{p_iV_i-p_fV_f}{\gamma-1}$ numa adiabática.`, r`$W=-\Delta U=-nC_v\Delta T$.`, [r`$nC_v\Delta T=\frac{C_v}{R}(p_fV_f-p_iV_i)=\frac{p_fV_f-p_iV_i}{\gamma-1}$.`], r`$W=\frac{p_iV_i-p_fV_f}{\gamma-1}$`),
      ex(r`Água: $1$ g vira vapor a $100$ °C e $1$ atm ($L=2256$ J/g; volume vai de $1$ cm³ a $1671$ cm³). $W$ e $\Delta U$?`, r`$W=p\Delta V$.`, [r`$W=1{,}013\times10^5\cdot1670\times10^{-6}=169$ J.`, r`$\Delta U=2256-169$.`], r`$W\approx169$ J e $\Delta U\approx2087$ J`),
    ],
    [
      ex(r`Por que $C_p>C_v$?`, r`O que acontece a mais a pressão constante?`, [r`A pressão constante o gás expande e realiza trabalho; parte do calor vai para isso.`], r`Parte do calor vira trabalho de expansão`),
      ex(r`Velocidade do som num gás: $v=\sqrt{\gamma RT/M}$. Ar a $300$ K?`, r`$\gamma=1{,}4$, $M=0{,}029$.`, [r`$\sqrt{\frac{1{,}4\cdot8{,}31\cdot300}{0{,}029}}$.`], r`$\approx347$ m/s`),
      ex(r`Por que o ar esfria ao subir na atmosfera? Estime a taxa (gradiente adiabático seco).`, r`Expansão adiabática: $\frac{dT}{dh}=-\frac{g}{c_p}$.`, [r`$\frac{9{,}8}{1005}$ K/m.`], r`Cerca de $9{,}8$ °C por km`),
      ex(r`Mostre que a adiabática é mais inclinada que a isotérmica no diagrama $pV$.`, r`Compare $\frac{dp}{dV}$.`, [r`Isotérmica: $\frac{dp}{dV}=-\frac pV$. Adiabática: $-\gamma\frac pV$.`], r`A adiabática tem inclinação $\gamma$ vezes maior`),
      ex(r`$1$ mol monoatômico: $(1$ atm, $22{,}4$ L$)$ → isobárico até $44{,}8$ L → isocórico até $0{,}5$ atm. Calor total?`, r`Calcule as temperaturas: $273$, $546$, $273$ K.`, [r`Isobárico: $\frac52R\cdot273=5672$ J. Isocórico: $\frac32R(-273)=-3403$ J.`], r`$\approx2269$ J (igual ao trabalho, pois $\Delta U=0$)`),
    ],
  ],
  moreTopics: [],
};

export const f2Maquinas: Lesson = {
  slug: "maquinas-termicas",
  title: "Máquinas Térmicas",
  summary: "Máquinas térmicas, refrigeradores, rendimento, COP, ciclo de Carnot e ciclos Otto.",
  goals: [
    "Calcular rendimento de máquinas e COP de refrigeradores",
    "Aplicar o limite de Carnot",
    "Analisar ciclos simples no diagrama pV",
  ],
  sections: [
    {
      id: "maquinas",
      title: "Máquinas e refrigeradores",
      blocks: [
        {
          type: "formula",
          title: "Rendimento e COP",
          text: r`$$e=\frac{W}{Q_Q}=1-\frac{|Q_F|}{Q_Q},\qquad K=\frac{Q_F}{W}$$ $Q_Q$ vem da fonte quente; $Q_F$ vai para a fria.`,
        },
        {
          type: "formula",
          title: "Ciclo de Carnot",
          text: r`$$e_C=1-\frac{T_F}{T_Q},\qquad K_C=\frac{T_F}{T_Q-T_F}$$ Duas isotermas e duas adiabáticas. Nenhuma máquina entre as mesmas temperaturas supera esse valor.`,
        },
        {
          type: "formula",
          title: "Ciclo Otto",
          text: r`$$e=1-\frac{1}{r^{\gamma-1}}$$ $r$ é a taxa de compressão do motor a gasolina.`,
        },
        {
          type: "example",
          statement: r`Máquina de Carnot entre $500$ K e $300$ K recebe $1000$ J por ciclo. Trabalho e calor rejeitado?`,
          steps: [r`$e=1-0{,}6=0{,}4$.`, r`$W=400$ J; $Q_F=600$ J.`],
          answer: r`$W=400$ J e $Q_F=600$ J`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Máquina recebe $2000$ J e realiza $500$ J. Rendimento?`, r`$W/Q_Q$.`, [r`$0{,}25$.`], r`$25\%$`),
      ex(r`Carnot entre $400$ K e $300$ K.`, r`$1-T_F/T_Q$.`, [r`$0{,}25$.`], r`$25\%$`),
      ex(r`Geladeira retira $600$ J com $200$ J de trabalho. COP?`, r`$Q_F/W$.`, [r`$3$.`], r`$3$`),
      ex(r`Calor rejeitado pela geladeira anterior.`, r`$Q_Q=Q_F+W$.`, [r`$800$.`], r`$800$ J`),
      ex(r`É possível rendimento $100\%$?`, r`Segunda lei.`, [r`Exigiria $T_F=0$ K.`], r`Não`),
    ],
    [
      ex(r`Usina de $1000$ MW com rendimento $35\%$. Calor rejeitado por segundo?`, r`$Q_Q=W/e$.`, [r`$Q_Q=2857$ MW; $Q_F=1857$ MW.`], r`$\approx1857$ MW`),
      ex(r`Otto com $r=8$ e $\gamma=1{,}4$.`, r`$1-8^{-0{,}4}$.`, [r`$1-0{,}435$.`], r`$\approx56{,}5\%$`),
      ex(r`COP máximo de uma geladeira com interior a $-3$ °C e cozinha a $27$ °C.`, r`$\frac{T_F}{T_Q-T_F}$.`, [r`$\frac{270}{30}$.`], r`$9$`),
      ex(r`Máquina com $30\%$ de rendimento e $1500$ W de potência útil. Calor consumido por segundo?`, r`$P/e$.`, [r`$5000$.`], r`$5000$ W`),
      ex(r`Uma bomba de calor entre $0$ °C e $20$ °C (Carnot). Quanto calor entrega por joule de trabalho?`, r`$\frac{T_Q}{T_Q-T_F}$.`, [r`$\frac{293}{20}$.`], r`$\approx14{,}7$ J`),
    ],
    [
      ex(r`Duas máquinas de Carnot em série: $800\to500$ K e $500\to300$ K. Rendimento total?`, r`Igual a uma entre $800$ e $300$.`, [r`$1-\frac{300}{800}$.`], r`$62{,}5\%$`),
      ex(r`Para aumentar o rendimento de Carnot, é melhor subir $T_Q$ em $10$ K ou baixar $T_F$ em $10$ K ($T_Q=500$, $T_F=300$)?`, r`Compare.`, [r`Subir: $1-\frac{300}{510}=41{,}2\%$. Baixar: $1-\frac{290}{500}=42\%$.`], r`Baixar $T_F$`),
      ex(r`Ciclo: $1$ mol monoatômico, isobárico a $2$ atm de $10$ para $20$ L, isocórico até $1$ atm, isobárico até $10$ L, isocórico de volta. Rendimento?`, r`$W$ = área; $Q_Q$ = calor nas etapas que recebem.`, [r`$W=1$ atm·$10$ L $=1013$ J.`, r`Recebe: isocórico de $1$ a $2$ atm a $10$ L ($\frac32\cdot1013=1520$) e isobárico a $2$ atm ($\frac52\cdot2026=5065$).`], r`$e=\frac{1013}{6585}\approx15{,}4\%$`),
      ex(r`Ar-condicionado com COP $3$ retira $9000$ W de uma sala. Potência elétrica e calor jogado fora?`, r`$W=Q_F/K$.`, [r`$3000$ W; $12\,000$ W.`], r`$3$ kW e $12$ kW`),
      ex(r`Por que deixar a geladeira aberta não resfria a cozinha?`, r`Balanço de energia.`, [r`O calor retirado de dentro é jogado de volta atrás da geladeira, somado ao trabalho do motor.`], r`A cozinha até esquenta: recebe $Q_F+W$`),
    ],
    [
      ex(r`Mostre que o rendimento do ciclo de Carnot com gás ideal é $1-T_F/T_Q$.`, r`Isotermas: $Q=nRT\ln\frac{V_f}{V_i}$; adiabáticas ligam os volumes.`, [r`$TV^{\gamma-1}$ constante dá $\frac{V_2}{V_1}=\frac{V_3}{V_4}$.`, r`$\frac{|Q_F|}{Q_Q}=\frac{T_F\ln(V_3/V_4)}{T_Q\ln(V_2/V_1)}=\frac{T_F}{T_Q}$.`], r`$e=1-T_F/T_Q$`),
      ex(r`Motor Diesel ideal: por que pode ter rendimento maior que o Otto na prática?`, r`Taxa de compressão.`, [r`O Diesel não tem combustível na compressão, então não detona: usa $r$ de $15$ a $22$ contra $8$ a $12$ no Otto.`], r`Trabalha com taxa de compressão bem maior`),
      ex(r`Uma máquina real entre $600$ e $300$ K com $40\%$ de rendimento. Entropia gerada por joule de calor recebido?`, r`$S_{ger}=\frac{Q_F}{T_F}-\frac{Q_Q}{T_Q}$.`, [r`Por $Q_Q=1$ J: $\frac{0{,}6}{300}-\frac1{600}=0{,}002-0{,}00167$.`], r`$\approx3{,}3\times10^{-4}$ J/K`),
      ex(r`Geladeira de Carnot congela $1$ kg de água a $0$ °C num ambiente a $27$ °C. Trabalho mínimo ($L=334$ kJ/kg)?`, r`$W=Q_F\frac{T_Q-T_F}{T_F}$.`, [r`$334\cdot\frac{27}{273}$.`], r`$\approx33$ kJ`),
      ex(r`Com qual eficiência máxima uma usina pode usar a diferença de temperatura do oceano ($25$ °C na superfície e $5$ °C no fundo)?`, r`Carnot.`, [r`$1-\frac{278}{298}$.`], r`$\approx6{,}7\%$`),
    ],
  ],
  moreTopics: [],
};

export const f2SegundaLei: Lesson = {
  slug: "segunda-lei-da-termodinamica",
  title: "Segunda Lei da Termodinâmica",
  summary: "Enunciados de Kelvin e Clausius, entropia, processos reversíveis e irreversíveis e interpretação estatística.",
  goals: [
    "Enunciar a segunda lei e suas consequências",
    "Calcular variações de entropia",
    "Relacionar entropia e número de microestados",
  ],
  sections: [
    {
      id: "entropia",
      title: "Entropia",
      blocks: [
        {
          type: "list",
          items: [
            r`**Kelvin-Planck:** nenhuma máquina cíclica transforma todo calor em trabalho.`,
            r`**Clausius:** calor não flui sozinho do frio para o quente.`,
            r`Em todo processo num sistema isolado, a entropia total **não diminui**: $\Delta S\ge0$, com igualdade só se reversível.`,
          ],
        },
        {
          type: "formula",
          title: "Variações de entropia",
          text: r`$$\Delta S=\int\frac{dQ_{rev}}{T},\quad \text{fase: }\frac{mL}{T},\quad \text{aquecimento: }mc\ln\frac{T_f}{T_i},\quad \text{gás ideal: }nC_v\ln\frac{T_f}{T_i}+nR\ln\frac{V_f}{V_i}$$`,
        },
        {
          type: "formula",
          title: "Visão estatística",
          text: r`$$S=k_B\ln\Omega$$ $\Omega$ é o número de microestados compatíveis com o estado macroscópico. Estados desordenados têm muito mais microestados: por isso são os prováveis.`,
        },
        {
          type: "example",
          statement: r`$1$ kg de gelo derrete a $0$ °C ($L=334$ kJ/kg). Variação de entropia?`,
          steps: [r`$\Delta S=\frac{334\,000}{273}$.`],
          answer: r`$\approx1223$ J/K`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$1000$ J entram reversivelmente a $250$ K. $\Delta S$?`, r`$Q/T$.`, [r`$4$.`], r`$4$ J/K`),
      ex(r`A entropia de um sistema isolado pode diminuir?`, r`Segunda lei.`, [r`Não.`], r`Não`),
      ex(r`Num processo adiabático reversível, $\Delta S$?`, r`$dQ=0$.`, [r`Zero.`], r`Zero`),
      ex(r`Unidade de entropia.`, r`$Q/T$.`, [r`J/K.`], r`J/K`),
      ex(r`O que diz o enunciado de Clausius?`, r`Direção do calor.`, [r`Calor não passa espontaneamente do frio para o quente.`], r`Calor não flui sozinho do frio para o quente`),
    ],
    [
      ex(r`$1$ mol de gás ideal dobra o volume isotermicamente. $\Delta S$?`, r`$R\ln2$.`, [r`$8{,}31\cdot0{,}693$.`], r`$\approx5{,}76$ J/K`),
      ex(r`$1$ kg de água aquecido de $20$ a $80$ °C. $\Delta S$ ($c=4186$)?`, r`$mc\ln\frac{T_f}{T_i}$.`, [r`$4186\ln\frac{353}{293}=4186\cdot0{,}186$.`], r`$\approx779$ J/K`),
      ex(r`$1000$ J passam de um reservatório a $500$ K para um a $250$ K. $\Delta S$ total?`, r`Some as duas.`, [r`$-2+4$.`], r`$+2$ J/K`),
      ex(r`Vaporização de $1$ kg de água a $100$ °C ($2256$ kJ/kg). $\Delta S$?`, r`$mL/T$.`, [r`$\frac{2{,}256\times10^6}{373}$.`], r`$\approx6048$ J/K`),
      ex(r`Expansão livre de $1$ mol que dobra o volume. $\Delta S$?`, r`Use um caminho reversível equivalente.`, [r`$R\ln2$, mesmo sem calor trocado.`], r`$\approx5{,}76$ J/K`),
    ],
    [
      ex(r`$1$ kg de água a $90$ °C misturado com $1$ kg a $10$ °C. Entropia gerada?`, r`$T_f=50$ °C.`, [r`$4186\left(\ln\frac{323}{363}+\ln\frac{323}{283}\right)=4186(-0{,}1168+0{,}1322)$.`], r`$\approx64$ J/K`),
      ex(r`Quatro moedas: quantos microestados têm "2 caras"? E "4 caras"?`, r`Combinações.`, [r`$\binom42=6$ e $\binom44=1$.`], r`$6$ e $1$`),
      ex(r`$\Delta S$ ao levar $2$ mol de monoatômico de $(300$ K, $10$ L$)$ a $(600$ K, $20$ L$)$.`, r`$nC_v\ln\frac{T_f}{T_i}+nR\ln\frac{V_f}{V_i}$.`, [r`$2\cdot12{,}47\cdot0{,}693+2\cdot8{,}31\cdot0{,}693=17{,}3+11{,}5$.`], r`$\approx28{,}8$ J/K`),
      ex(r`Por que um ovo quebrado não se reconstrói sozinho, se as leis de Newton são reversíveis?`, r`Microestados.`, [r`Há muitíssimos mais microestados "quebrado" do que "inteiro"; voltar é possível, mas improvável ao extremo.`], r`É estatisticamente improvável demais`),
      ex(r`Mostre que uma máquina que violasse Kelvin-Planck, acoplada a uma geladeira, violaria Clausius.`, r`Use o trabalho dela para mover a geladeira.`, [r`A máquina converte $Q$ em $W$ inteiro; a geladeira usa $W$ para levar $Q_F$ do frio ao quente.`, r`Saldo: só calor passando do frio para o quente.`], r`O conjunto transferiria calor do frio ao quente sem trabalho externo`),
    ],
    [
      ex(r`Entropia de mistura de $1$ mol de $\mathrm{N_2}$ com $1$ mol de $\mathrm{O_2}$ (mesma $T$ e $p$).`, r`Cada um dobra o volume.`, [r`$2R\ln2$.`], r`$\approx11{,}5$ J/K`),
      ex(r`Bloco de $1$ kg de cobre ($c=385$) a $400$ K jogado num lago a $300$ K. Entropia total gerada?`, r`Bloco + lago.`, [r`Bloco: $385\ln0{,}75=-110{,}8$. Lago: $\frac{385\cdot100}{300}=128{,}3$.`], r`$\approx17{,}5$ J/K`),
      ex(r`Gás com $N$ moléculas: probabilidade de todas estarem na metade esquerda da caixa.`, r`Cada uma tem $\frac12$.`, [r`$\left(\frac12\right)^N$; para $N=100$, $\approx8\times10^{-31}$.`], r`$2^{-N}$`),
      ex(r`Mostre que $S=k_B\ln\Omega$ dá $\Delta S=Nk_B\ln2$ quando $N$ moléculas passam a ocupar o dobro do volume.`, r`Cada molécula tem o dobro de posições.`, [r`$\Omega_f=2^N\Omega_i$.`, r`$\Delta S=k_B\ln2^N$.`], r`$Nk_B\ln2=nR\ln2$, igual ao resultado termodinâmico`),
      ex(r`Trabalho perdido ao deixar $1000$ J fluírem direto de $600$ K para $300$ K, num ambiente a $300$ K.`, r`$W_{perdido}=T_0S_{ger}$.`, [r`$S_{ger}=\frac{1000}{300}-\frac{1000}{600}=1{,}667$.`], r`$500$ J (o que uma máquina de Carnot teria produzido)`),
    ],
  ],
  moreTopics: [],
};
