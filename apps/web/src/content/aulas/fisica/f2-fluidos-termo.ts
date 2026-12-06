import { exm, r } from "../algebra-linear/helpers";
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
          type: "text",
          text: r`Em fluidos, não faz sentido falar de "força num ponto": a água empurra a parede inteira. Por isso trabalhamos com **pressão** (força espalhada por área) e **densidade** (massa espalhada por volume).`,
        },
        {
          type: "formula",
          title: "Definições",
          text: r`$$\rho=\frac{m}{V},\qquad p=\frac{F_\perp}{A}$$ Água: $\rho=1000$ kg/m³ $=1$ g/cm³. Pressão em pascal ($1$ Pa $=1$ N/m²).`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** mesma força, área menor ⟹ pressão **maior**. Por isso salto fino afunda na grama e faca afiada corta. E cuidado com áreas: $1$ cm² $=10^{-4}$ m² e $1$ mm² $=10^{-6}$ m².`,
        },
        {
          type: "example",
          statement: r`Uma pessoa de $60$ kg apoiada num salto de $1$ cm² ($g=10$). Pressão?`,
          steps: [r`$p=\frac{600}{10^{-4}}$.`],
          answer: r`$6\times10^6$ Pa (cerca de $60$ atm)`,
        },
      ],
    },
    {
      id: "atmosfera",
      title: "Pressão atmosférica e unidades",
      blocks: [
        {
          type: "text",
          text: r`Vivemos no fundo de um "oceano" de ar. A coluna de ar acima de cada m² pesa cerca de $10^5$ N. Não sentimos porque o ar empurra igual de todos os lados (e o corpo empurra de volta por dentro).`,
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
          type: "warning",
          text: r`O que gera força numa parede é a **diferença** de pressão entre os dois lados. Uma janela fechada não explode porque há ar dos dois lados; num furacão, a pressão de fora cai e a de dentro empurra a janela para fora.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$200$ g ocupando $250$ cm³. Densidade?`, r`$m/V$.`, [r`$\rho=\frac{200}{250}=0{,}8$ g/cm³.`, r`Em SI, multiplique por $1000$: $800$ kg/m³.`], r`$0{,}8$ g/cm³ ($800$ kg/m³)`, {
        takeaway: r`g/cm³ × $1000$ = kg/m³.`,
      }),
      exm(r`Força de $100$ N em $0{,}5$ m². Pressão?`, r`$F/A$.`, [r`$p=\frac{100}{0{,}5}=200$ Pa.`], r`$200$ Pa`, {
        takeaway: r`$p=F/A$.`,
      }),
      exm(r`Massa de $2$ m³ de água.`, r`$\rho V$.`, [r`$m=\rho V=1000\cdot2=2000$ kg.`], r`$2000$ kg`, {
        takeaway: r`$1$ m³ de água = $1$ tonelada.`,
      }),
      exm(r`Converta $2$ atm em Pa.`, r`$1{,}013\times10^5$.`, [r`$2\cdot1{,}013\times10^5=2{,}026\times10^5$ Pa.`], r`$\approx2{,}03\times10^5$ Pa`, {
        takeaway: r`$1$ atm $\approx10^5$ Pa.`,
      }),
      exm(r`Pneu a $30$ psi manométrica: a pressão absoluta é maior ou menor?`, r`Some a atmosférica.`, [r`O calibrador mede quanto a pressão passa da atmosférica.`, r`Absoluta = manométrica + atmosférica $=30+14{,}7\approx44{,}7$ psi.`], r`Maior ($\approx44{,}7$ psi)`, {
        takeaway: r`Absoluta = manométrica + atmosférica.`,
      }),
    ],
    [
      exm(r`Força do ar sobre uma mesa de $1$ m² ($p_{atm}=10^5$ Pa). Por que a mesa não quebra?`, r`$pA$; e embaixo?`, [r`Em cima: $F=pA=10^5\cdot1=10^5$ N, o peso de uns $10$ t.`, r`Mas o ar também está embaixo da mesa, empurrando para cima com a mesma força.`], r`$10^5$ N, equilibrados pelo ar de baixo`, {
        takeaway: r`O que importa é a diferença de pressão entre os lados.`,
      }),
      exm(r`Mistura de $1$ L de água com $1$ L de óleo ($0{,}8$ g/cm³). Densidade média?`, r`Massa total/volume.`, [r`Massas: $1000$ g de água e $800$ g de óleo.`, r`$\rho=\frac{1000+800}{2000}=0{,}9$ g/cm³.`], r`$0{,}9$ g/cm³`, {
        pitfalls: [r`Fazer média das densidades sem pensar: só funciona aqui porque os volumes são iguais.`],
        takeaway: r`Densidade média = massa total / volume total.`,
      }),
      exm(r`Prego com ponta de $0{,}1$ mm² empurrado com $20$ N. Pressão?`, r`$0{,}1$ mm² $=10^{-7}$ m².`, [r`$1$ mm² $=10^{-6}$ m², então $0{,}1$ mm² $=10^{-7}$ m².`, r`$p=\frac{20}{10^{-7}}=2\times10^8$ Pa.`], r`$2\times10^8$ Pa`, {
        takeaway: r`Área minúscula, pressão gigante: é por isso que o prego entra.`,
      }),
      exm(r`Cubo de $10$ cm de aresta e $2{,}7$ kg. Densidade? Que material pode ser?`, r`$V=1000$ cm³.`, [r`$V=10^3=1000$ cm³; $m=2700$ g.`, r`$\rho=2{,}7$ g/cm³: é a densidade do alumínio.`], r`$2{,}7$ g/cm³ (alumínio)`, {
        takeaway: r`Densidade identifica materiais.`,
      }),
      exm(r`Pressão de $760$ mmHg em Pa ($\rho_{Hg}=13\,600$, $g=9{,}8$).`, r`$\rho gh$.`, [r`Uma coluna de $0{,}76$ m de mercúrio exerce $p=\rho gh$.`, r`$13\,600\cdot9{,}8\cdot0{,}76\approx1{,}013\times10^5$ Pa.`], r`$\approx1{,}013\times10^5$ Pa`, {
        takeaway: r`"mmHg" é literalmente a altura de uma coluna de mercúrio.`,
      }),
    ],
    [
      exm(r`Hemisférios de Magdeburgo com raio $0{,}3$ m e vácuo interno. Força para separá-los ($p=10^5$)?`, r`Área projetada $\pi R^2$.`, [r`A força resultante numa direção é a pressão vezes a área **projetada** naquela direção: um disco de raio $R$.`, r`$F=10^5\cdot\pi\cdot0{,}09\approx2{,}8\times10^4$ N.`], r`$\approx28$ kN`, {
        pitfalls: [r`Usar a área da semiesfera ($2\pi R^2$): as componentes laterais se cancelam.`],
        takeaway: r`Força de pressão numa superfície curva: use a área projetada.`,
      }),
      exm(r`Liga de ouro ($19{,}3$) e prata ($10{,}5$ g/cm³) com $1000$ g e densidade $14$. Massa de ouro?`, r`Volumes somam.`, [r`Com $m$ gramas de ouro: volume total $\frac{m}{19{,}3}+\frac{1000-m}{10{,}5}=\frac{1000}{14}$.`, r`$0{,}0518m+95{,}24-0{,}0952m=71{,}43\Rightarrow-0{,}0434m=71{,}43-95{,}24$.`, r`$m\approx548$ g.`], r`$\approx548$ g`, {
        takeaway: r`Em misturas, somam as massas e somam os volumes, não as densidades.`,
      }),
      exm(r`Por que facas afiadas cortam melhor?`, r`Área.`, [r`A força da mão é a mesma, mas o fio afiado tem área de contato muito menor.`, r`$p=F/A$: área menor dá pressão maior.`], r`Área menor, pressão maior`, {
        takeaway: r`Pressão, não força, é o que corta e fura.`,
      }),
      exm(r`Força do ar sobre uma janela de $1\times2$ m num furacão em que a pressão fora cai $5\%$ ($p=10^5$).`, r`Diferença de pressão.`, [r`Dentro: $10^5$ Pa. Fora: $0{,}95\times10^5$. Diferença: $5000$ Pa.`, r`$F=\Delta p\cdot A=5000\cdot2=10^4$ N, de dentro para fora.`], r`$10$ kN para fora`, {
        takeaway: r`Pequena diferença de pressão × área grande = força enorme.`,
      }),
      exm(r`Massa do ar numa sala de $5\times4\times3$ m ($\rho=1{,}2$ kg/m³).`, r`$\rho V$.`, [r`$V=60$ m³; $m=1{,}2\cdot60=72$ kg.`], r`$72$ kg`, {
        takeaway: r`O ar de uma sala pesa tanto quanto uma pessoa.`,
      }),
    ],
    [
      exm(r`Massa total da atmosfera ($p=10^5$ Pa, $R=6{,}4\times10^6$ m, $g=10$).`, r`$pA=Mg$.`, [r`A pressão no chão é o peso de todo o ar dividido pela área da Terra: $pA=Mg$.`, r`$A=4\pi R^2=5{,}15\times10^{14}$ m².`, r`$M=\frac{pA}{g}=\frac{10^5\cdot5{,}15\times10^{14}}{10}\approx5{,}1\times10^{18}$ kg.`], r`$\approx5{,}1\times10^{18}$ kg`, {
        takeaway: r`Pressão atmosférica = peso do ar por área.`,
      }),
      exm(r`Por que um canudinho não funciona com mais de $10$ m de altura?`, r`A atmosfera sustenta no máximo...`, [r`Chupar não "puxa" a água: tira ar de dentro, e a atmosfera empurra a água para cima.`, r`Mesmo com vácuo perfeito, a pressão atmosférica sustenta só $\sim10{,}3$ m de água.`], r`A atmosfera só equilibra $\approx10{,}3$ m de água`, {
        takeaway: r`Sucção é a atmosfera empurrando.`,
      }),
      exm(r`Bolha de ar sobe do fundo de um lago de $20$ m até a superfície (temperatura constante). Quanto cresce o volume?`, r`$pV$ constante; fundo a $3$ atm.`, [r`Cada $10$ m de água somam cerca de $1$ atm: no fundo, $1+2=3$ atm.`, r`Temperatura constante: $p_1V_1=p_2V_2\Rightarrow3V=1\cdot V'$.`], r`Triplica`, {
        pitfalls: [r`Esquecer a atmosfera e achar só $2$ atm no fundo.`],
        takeaway: r`Use pressão **absoluta** em $pV$.`,
      }),
      exm(r`Compressibilidade: a água tem módulo $B=2{,}2\times10^9$ Pa. Quanto o volume diminui a $100$ atm?`, r`$\frac{\Delta V}V=-\frac{\Delta p}B$.`, [r`$\Delta p=100$ atm $\approx10^7$ Pa.`, r`$\frac{\Delta V}V=\frac{10^7}{2{,}2\times10^9}\approx4{,}5\times10^{-3}$.`], r`$\approx0{,}45\%$`, {
        takeaway: r`Líquidos são quase incompressíveis.`,
      }),
      exm(r`Densidade da água a $4$ km de profundidade com a compressão ($\Delta p\approx4\times10^7$ Pa, $B=2{,}2\times10^9$).`, r`$\rho'=\rho(1+\Delta p/B)$.`, [r`O volume diminui na fração $\frac{\Delta p}B=0{,}018$, e a densidade aumenta na mesma fração.`, r`$\rho'=1000(1+0{,}018)\approx1018$ kg/m³.`], r`$\approx1018$ kg/m³`, {
        takeaway: r`Mesmo no fundo do mar, a água muda menos de $2\%$.`,
      }),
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
      title: "Stevin: pressão aumenta com a profundidade",
      blocks: [
        {
          type: "text",
          text: r`Mergulhando, o ouvido dói: cada metro a mais significa mais água em cima de você. A pressão num ponto é a pressão da superfície **mais** o peso da coluna de líquido acima, por área.`,
        },
        {
          type: "formula",
          title: "Lei de Stevin",
          text: r`$$p=p_0+\rho gh$$ Pontos na mesma altura do mesmo líquido em repouso têm a mesma pressão (vasos comunicantes).`,
        },
        {
          type: "list",
          items: [
            r`Na água, cada $10$ m somam cerca de $1$ atm.`,
            r`A pressão **não** depende da forma do recipiente, só da profundidade.`,
            r`**Tubo em U com dois líquidos:** iguale as pressões no nível da interface entre eles: $\rho_1h_1=\rho_2h_2$.`,
          ],
        },
      ],
    },
    {
      id: "pascal",
      title: "Pascal e a prensa hidráulica",
      blocks: [
        {
          type: "formula",
          title: "Prensa hidráulica",
          text: r`$$\frac{F_1}{A_1}=\frac{F_2}{A_2},\qquad F_1d_1=F_2d_2$$ Pascal: uma variação de pressão se transmite a todo o fluido. Ganha-se força, perde-se deslocamento.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** a prensa "cria" energia? Não. O pistão pequeno desce muito; o grande sobe pouco. O trabalho $F\cdot d$ é o mesmo dos dois lados (como uma alavanca).`,
        },
      ],
    },
    {
      id: "empuxo",
      title: "Empuxo",
      blocks: [
        {
          type: "text",
          text: r`Um corpo submerso tem água em volta toda; embaixo, mais fundo, a pressão é maior que em cima. Essa diferença dá uma força para cima: o **empuxo**. Ele é igual ao peso da água que o corpo "tirou do lugar".`,
        },
        {
          type: "formula",
          title: "Princípio de Arquimedes",
          text: r`$$E=\rho_{\text{fluido}}\,V_{\text{sub}}\,g,\qquad P_{ap}=P-E,\qquad \text{flutuando: }\frac{V_{\text{sub}}}{V}=\frac{\rho_{\text{corpo}}}{\rho_{\text{fluido}}}$$`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** no empuxo vai a densidade do **fluido**, não a do corpo, e o volume **submerso**, não o total. Um corpo flutuando tem empuxo igual ao próprio peso.`,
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
      exm(r`Pressão manométrica a $10$ m de água ($g=10$).`, r`$\rho gh$.`, [r`Manométrica é só a parte da água: $\rho gh=1000\cdot10\cdot10=10^5$ Pa.`], r`$10^5$ Pa ($\approx1$ atm)`, {
        takeaway: r`$10$ m de água ≈ $1$ atm.`,
      }),
      exm(r`Pressão absoluta no mesmo ponto ($p_0=10^5$).`, r`Some.`, [r`$p=p_0+\rho gh=10^5+10^5=2\times10^5$ Pa.`], r`$2\times10^5$ Pa`, {
        takeaway: r`Absoluta inclui a atmosfera na superfície.`,
      }),
      exm(r`Prensa com áreas $10$ cm² e $500$ cm². Força de $100$ N na menor ergue quanto?`, r`Razão das áreas.`, [r`Mesma pressão: $F_2=F_1\frac{A_2}{A_1}=100\cdot\frac{500}{10}=5000$ N.`], r`$5000$ N`, {
        takeaway: r`Prensa multiplica a força pela razão das áreas.`,
      }),
      exm(r`Empuxo num corpo de $2$ L totalmente imerso em água ($g=10$).`, r`$\rho Vg$.`, [r`$V=2$ L $=0{,}002$ m³.`, r`$E=1000\cdot0{,}002\cdot10=20$ N.`], r`$20$ N`, {
        takeaway: r`Empuxo = peso do fluido deslocado. $1$ L de água deslocada ≈ $10$ N.`,
      }),
      exm(r`Gelo ($0{,}92$) na água: fração submersa?`, r`Razão das densidades.`, [r`Flutuando: $E=P\Rightarrow\rho_aV_{sub}g=\rho_gVg$.`, r`$\frac{V_{sub}}V=\frac{0{,}92}{1}=92\%$.`], r`$92\%$`, {
        takeaway: r`Flutuando: fração submersa = $\rho_{corpo}/\rho_{fluido}$.`,
      }),
    ],
    [
      exm(r`Corpo pesa $50$ N no ar e $30$ N na água ($g=10$). Volume e densidade?`, r`$E=20$ N.`, [r`A "perda de peso" é o empuxo: $E=50-30=20$ N.`, r`$V=\frac{E}{\rho g}=\frac{20}{10^4}=0{,}002$ m³; $m=\frac{50}{10}=5$ kg.`, r`$\rho=\frac{5}{0{,}002}=2500$ kg/m³.`], r`$V=2$ L e $\rho=2500$ kg/m³`, {
        takeaway: r`Pesar no ar e na água dá volume e densidade.`,
      }),
      exm(r`Tubo em U com água e óleo: $10$ cm de óleo ($800$) equilibram quanto de água?`, r`Pressões iguais na interface.`, [r`No nível da interface óleo–água, os dois ramos têm a mesma pressão.`, r`$\rho_og\cdot10=\rho_agh\Rightarrow800\cdot10=1000h\Rightarrow h=8$ cm.`], r`$8$ cm`, {
        takeaway: r`Tubo em U: líquido menos denso fica mais alto.`,
      }),
      exm(r`Mergulhador a $30$ m no mar ($1030$ kg/m³, $g=10$). Pressão absoluta?`, r`$p_0+\rho gh$.`, [r`$\rho gh=1030\cdot10\cdot30=309\,000$ Pa.`, r`$p=10^5+3{,}09\times10^5\approx4{,}1\times10^5$ Pa.`], r`$\approx4{,}1\times10^5$ Pa ($\approx4$ atm)`, {
        takeaway: r`$30$ m de mar ≈ $3$ atm a mais.`,
      }),
      exm(r`Prensa: pistão pequeno desce $20$ cm, áreas na razão $1:40$. Quanto sobe o grande?`, r`Volume igual.`, [r`O líquido que sai de um lado entra no outro: $A_1d_1=A_2d_2$.`, r`$d_2=\frac{20}{40}=0{,}5$ cm.`], r`$0{,}5$ cm`, {
        takeaway: r`Ganha força, perde deslocamento na mesma razão.`,
      }),
      exm(r`Balão de $1000$ m³ com hélio ($0{,}18$) no ar ($1{,}2$ kg/m³, $g=10$). Carga máxima?`, r`$E-P_{He}$.`, [r`Empuxo do ar: equivale a $1{,}2\cdot1000=1200$ kg. Hélio dentro: $180$ kg.`, r`Sobra para carga: $1200-180=1020$ kg.`], r`$1020$ kg`, {
        takeaway: r`Arquimedes vale para gases também.`,
      }),
    ],
    [
      exm(r`Força da água sobre uma comporta vertical de $2$ m de largura e $3$ m de altura (topo na superfície, $g=10$).`, r`Pressão média no meio.`, [r`A pressão cresce linearmente de $0$ no topo a $\rho g\cdot3$ embaixo; a média é a do meio, $1{,}5$ m.`, r`$\bar p=1000\cdot10\cdot1{,}5=15\,000$ Pa; $F=\bar pA=15\,000\cdot6=90\,000$ N.`], r`$90$ kN`, {
        takeaway: r`Pressão linear: use a pressão no centroide.`,
      }),
      exm(r`Ponto de aplicação dessa força (abaixo da superfície).`, r`Centro de pressão: $\frac23$ da altura.`, [r`A distribuição de pressão é um triângulo (zero em cima, máxima embaixo).`, r`A resultante passa pelo centroide do triângulo: $\frac23$ da altura a partir do topo, $\frac23\cdot3=2$ m.`], r`$2$ m de profundidade`, {
        takeaway: r`Centro de pressão fica abaixo do centro geométrico.`,
      }),
      exm(r`Cubo de $10$ cm e $0{,}8$ g/cm³ flutua numa camada de óleo ($0{,}6$) sobre água. Quanto do cubo fica na água?`, r`$E_{\text{óleo}}+E_{\text{água}}=P$, cubo atravessando as duas camadas.`, [r`Seja $x$ cm na água e $10-x$ no óleo. Empuxo total = peso (por cm² de base, em g): $0{,}6(10-x)+1\cdot x=0{,}8\cdot10=8$.`, r`$6+0{,}4x=8\Rightarrow x=5$ cm.`], r`$5$ cm na água e $5$ cm no óleo`, {
        takeaway: r`Corpo em duas camadas: some os empuxos de cada uma.`,
      }),
      exm(r`Iceberg: que fração fica fora da água do mar ($\rho_{gelo}=917$, $\rho_{mar}=1025$)?`, r`$1-\frac{917}{1025}$.`, [r`Submersa: $\frac{917}{1025}\approx0{,}895$.`, r`Fora: $1-0{,}895\approx10{,}5\%$.`], r`$\approx10{,}5\%$`, {
        takeaway: r`"Ponta do iceberg": só uns $10\%$ aparecem.`,
      }),
      exm(r`Um barco com uma pedra num lago. A pedra é jogada na água. O nível do lago sobe, desce ou fica?`, r`No barco, a pedra desloca seu peso; no fundo, só seu volume.`, [r`No barco: o barco afunda o suficiente para deslocar água com o **peso** da pedra, que é mais que o volume dela (pedra mais densa que a água).`, r`No fundo: a pedra desloca só o **volume** dela, que é menos água.`], r`Desce`, {
        takeaway: r`Flutuando desloca o peso; afundado desloca o volume.`,
      }),
    ],
    [
      exm(r`Barômetro de água: que altura marcaria $1$ atm?`, r`$\rho gh=p_0$.`, [r`$h=\frac{p_0}{\rho g}=\frac{1{,}013\times10^5}{1000\cdot9{,}8}\approx10{,}3$ m.`], r`$\approx10{,}3$ m`, {
        takeaway: r`Por isso barômetros usam mercúrio ($76$ cm).`,
      }),
      exm(r`Recipiente com água acelera para cima a $a$. Pressão a uma profundidade $h$?`, r`$g$ efetivo.`, [r`A coluna acima do ponto precisa ser acelerada para cima, além de sustentada: força extra $\rho Aha$.`, r`Tudo se passa como se a gravidade fosse $g+a$: $p=p_0+\rho(g+a)h$.`], r`$p_0+\rho(g+a)h$`, {
        takeaway: r`Referencial acelerado: troque $g$ pelo $g$ efetivo.`,
      }),
      exm(r`Recipiente com água acelera horizontalmente a $a$. Inclinação da superfície?`, r`Gravidade efetiva.`, [r`No referencial do recipiente, a "gravidade" efetiva tem componente $g$ para baixo e $a$ para trás.`, r`A superfície fica perpendicular a ela: $\tan\theta=\frac ag$.`], r`$\tan\theta=a/g$`, {
        takeaway: r`Superfície livre é sempre perpendicular à gravidade efetiva.`,
      }),
      exm(r`Gelo flutuando num copo derrete. O nível sobe?`, r`O gelo desloca exatamente sua massa em água.`, [r`Flutuando, o gelo desloca um volume de água com a mesma **massa** que ele.`, r`Derretido, vira exatamente essa massa de água, ocupando o mesmo volume que deslocava.`], r`Não muda`, {
        takeaway: r`Gelo flutuando derretendo não muda o nível (de água pura).`,
      }),
      exm(r`Uma bola de densidade $\rho_b<\rho_a$ presa no fundo por um fio é solta. Aceleração inicial (ignore viscosidade e massa adicional)?`, r`$(E-P)/m$.`, [r`Forças: empuxo $\rho_aVg$ para cima, peso $\rho_bVg$ para baixo.`, r`$a=\frac{(\rho_a-\rho_b)Vg}{\rho_bV}=g\left(\frac{\rho_a}{\rho_b}-1\right)$.`], r`$a=g(\rho_a/\rho_b-1)$ para cima`, {
        takeaway: r`Empuxo maior que o peso: acelera para cima.`,
      }),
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
      title: "Vazão e continuidade",
      blocks: [
        {
          type: "text",
          text: r`Aperte a ponta da mangueira e a água sai mais rápido. A água não pode se acumular nem sumir no meio do cano: o mesmo volume que entra por segundo tem que sair. Se a passagem fica estreita, ela precisa andar mais rápido.`,
        },
        {
          type: "formula",
          title: "Vazão e continuidade",
          text: r`$$Q=Av,\qquad A_1v_1=A_2v_2$$ Fluido incompressível: onde o tubo afina, a velocidade aumenta.`,
        },
        {
          type: "warning",
          text: r`Área de tubo circular vai com o **quadrado** do diâmetro: diâmetro pela metade, área $\div4$, velocidade $\times4$.`,
        },
      ],
    },
    {
      id: "bernoulli",
      title: "Equação de Bernoulli",
      blocks: [
        {
          type: "text",
          text: r`Bernoulli é a **conservação de energia** para fluidos, por unidade de volume: pressão ($p$) é energia de "empurrar", $\frac12\rho v^2$ é cinética e $\rho gy$ é potencial. O que uma ganha, as outras perdem.`,
        },
        {
          type: "formula",
          title: "Equação de Bernoulli",
          text: r`$$p+\tfrac12\rho v^2+\rho gy=\text{constante ao longo de uma linha de corrente}$$ Vale para fluido ideal (sem viscosidade), incompressível e escoamento estacionário.`,
        },
        {
          type: "list",
          items: [
            r`**Roteiro:** (1) escolha dois pontos; (2) continuidade para ligar as velocidades; (3) Bernoulli entre os dois pontos.`,
            r`**Torricelli:** água saindo de um furo a $h$ abaixo da superfície: $v=\sqrt{2gh}$ (como uma pedra caindo de $h$).`,
            r`**Venturi:** na garganta mais estreita a velocidade sobe e a pressão cai.`,
            r`**Sustentação:** o ar mais rápido sobre a asa tem pressão menor que o de baixo.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "fluido mais rápido tem mais pressão" é o contrário. Na mesma altura, **onde a velocidade é maior, a pressão é menor**. Superfície de tanque aberto e jato livre estão na pressão atmosférica.`,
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
      exm(r`Torneira enche um balde de $10$ L em $20$ s. Vazão?`, r`$V/t$.`, [r`$Q=\frac{10}{20}=0{,}5$ L/s.`, r`Em SI: $0{,}5\times10^{-3}=5\times10^{-4}$ m³/s.`], r`$5\times10^{-4}$ m³/s`, {
        takeaway: r`$1$ L $=10^{-3}$ m³.`,
      }),
      exm(r`Cano de $2$ cm² com água a $3$ m/s. Vazão?`, r`$Av$.`, [r`$Q=Av=2\times10^{-4}\cdot3=6\times10^{-4}$ m³/s.`], r`$6\times10^{-4}$ m³/s`, {
        takeaway: r`$Q=Av$.`,
      }),
      exm(r`Área cai pela metade. O que acontece com a velocidade?`, r`Continuidade.`, [r`$A_1v_1=A_2v_2$ com $A_2=\frac{A_1}2$: $v_2=2v_1$.`], r`Dobra`, {
        takeaway: r`Velocidade inversamente proporcional à área.`,
      }),
      exm(r`Furo a $5$ m abaixo da superfície de um tanque ($g=10$). Velocidade de saída?`, r`$\sqrt{2gh}$.`, [r`Bernoulli entre a superfície (parada, $p_0$) e o furo ($p_0$): $\rho gh=\frac12\rho v^2$.`, r`$v=\sqrt{2\cdot10\cdot5}=10$ m/s.`], r`$10$ m/s`, {
        takeaway: r`Torricelli: mesma velocidade de uma queda livre de $h$.`,
      }),
      exm(r`Por que dois navios lado a lado tendem a se aproximar?`, r`Bernoulli.`, [r`A água entre eles passa por um canal estreito e corre mais rápido.`, r`Velocidade maior, pressão menor: a água de fora empurra os navios um contra o outro.`], r`Pressão menor na água entre eles`, {
        takeaway: r`Corrente rápida = pressão baixa.`,
      }),
    ],
    [
      exm(r`Mangueira de $2$ cm de diâmetro a $1$ m/s com bico de $0{,}5$ cm. Velocidade no bico?`, r`$A\propto d^2$.`, [r`Razão dos diâmetros: $\frac{2}{0{,}5}=4$; razão das áreas: $16$.`, r`$v_2=1\cdot16=16$ m/s.`], r`$16$ m/s`, {
        pitfalls: [r`Usar a razão dos diâmetros ($4$) em vez da das áreas.`],
        takeaway: r`Área ∝ diâmetro²: velocidade cresce com o quadrado.`,
      }),
      exm(r`Água a $3$ m/s e $2\times10^5$ Pa sobe $5$ m num cano de mesma seção ($g=10$). Pressão em cima?`, r`Mesma velocidade.`, [r`Mesma seção ⟹ mesma velocidade: o termo $\frac12\rho v^2$ cancela.`, r`$p_2=p_1-\rho g\Delta y=2\times10^5-1000\cdot10\cdot5=1{,}5\times10^5$ Pa.`], r`$1{,}5\times10^5$ Pa`, {
        takeaway: r`Subir custa pressão: $\rho g\Delta y$.`,
      }),
      exm(r`Venturi: $v_1=2$ m/s, $v_2=6$ m/s, água. Diferença de pressão?`, r`$\frac12\rho(v_2^2-v_1^2)$.`, [r`Mesma altura: $p_1-p_2=\frac12\rho(v_2^2-v_1^2)=500\cdot(36-4)=16\,000$ Pa.`], r`$16$ kPa`, {
        takeaway: r`Diferença de pressão vem da diferença de $v^2$.`,
      }),
      exm(r`Vento a $30$ m/s sobre um telhado de $100$ m² (ar parado embaixo, $\rho=1{,}2$). Força para cima?`, r`$\Delta p=\frac12\rho v^2$.`, [r`Em cima, ar rápido, pressão menor em $\frac12\rho v^2=\frac12\cdot1{,}2\cdot900=540$ Pa.`, r`$F=540\cdot100=54\,000$ N, para cima.`], r`$54$ kN`, {
        takeaway: r`É assim que vendavais arrancam telhados.`,
      }),
      exm(r`Tanque com furo a $1{,}25$ m do chão e $5$ m abaixo da superfície ($g=10$). A que distância o jato chega ao chão?`, r`$v=10$; queda de $1{,}25$ m em $0{,}5$ s.`, [r`Torricelli: $v=\sqrt{2\cdot10\cdot5}=10$ m/s, horizontal.`, r`Queda de $1{,}25$ m: $t=\sqrt{\frac{2\cdot1{,}25}{10}}=0{,}5$ s.`, r`Alcance: $10\cdot0{,}5=5$ m.`], r`$5$ m`, {
        takeaway: r`Torricelli + lançamento horizontal.`,
      }),
    ],
    [
      exm(r`Medidor de Venturi: $A_1=4A_2$, diferença de pressão de $15$ kPa, água. Velocidade na entrada?`, r`$\Delta p=\frac12\rho v_1^2(16-1)$.`, [r`Continuidade: $v_2=4v_1$.`, r`Bernoulli: $\Delta p=\frac12\rho(16v_1^2-v_1^2)=7500v_1^2$.`, r`$15\,000=7500v_1^2\Rightarrow v_1=\sqrt2\approx1{,}41$ m/s.`], r`$v_1\approx1{,}41$ m/s`, {
        takeaway: r`Venturi: continuidade + Bernoulli dão a vazão pela diferença de pressão.`,
      }),
      exm(r`Tubo de Pitot no ar ($1{,}2$) marca diferença de $600$ Pa. Velocidade do avião?`, r`$\Delta p=\frac12\rho v^2$.`, [r`Na boca do Pitot o ar para; a diferença para a pressão estática é $\frac12\rho v^2$.`, r`$v^2=\frac{2\cdot600}{1{,}2}=1000\Rightarrow v\approx31{,}6$ m/s.`], r`$\approx31{,}6$ m/s`, {
        takeaway: r`Pitot mede a velocidade pela pressão de estagnação.`,
      }),
      exm(r`Sifão: água sai a $2$ m abaixo da superfície do reservatório ($g=10$). Velocidade?`, r`Torricelli.`, [r`Bernoulli entre a superfície e a saída (ambas a $p_0$): $v=\sqrt{2gh}=\sqrt{40}\approx6{,}3$ m/s.`], r`$\approx6{,}3$ m/s`, {
        takeaway: r`O que importa é o desnível entre superfície e saída.`,
      }),
      exm(r`No sifão anterior, o topo do tubo está $1$ m acima da superfície. Pressão no topo ($p_0=10^5$)?`, r`Bernoulli entre a superfície e o topo.`, [r`No topo a velocidade é a mesma da saída ($v^2=40$), e a altura é $1$ m acima da superfície.`, r`$p=10^5-\frac12\cdot1000\cdot40-1000\cdot10\cdot1=10^5-20\,000-10\,000=7\times10^4$ Pa.`], r`$7\times10^4$ Pa`, {
        takeaway: r`Topo do sifão tem pressão abaixo da atmosférica; se cair a zero, o sifão para.`,
      }),
      exm(r`Tanque cilíndrico de seção $A$ esvazia por um furo de área $a$. Mostre que $\frac{dh}{dt}=-\frac aA\sqrt{2gh}$.`, r`Volume que sai = queda do nível.`, [r`Em $dt$, sai pelo furo o volume $av\,dt$; o nível cai $dh$, perdendo $A\,|dh|$.`, r`$A\,dh=-av\,dt$ com $v=\sqrt{2gh}$.`], r`$\frac{dh}{dt}=-\frac aA\sqrt{2gh}$`, {
        takeaway: r`Continuidade entre a superfície e o furo.`,
      }),
    ],
    [
      exm(r`Tempo para esvaziar o tanque anterior a partir de $h_0$.`, r`Separe: $\frac{dh}{\sqrt h}=-\frac aA\sqrt{2g}\,dt$.`, [r`Separe variáveis e integre de $h_0$ a $0$: $\int_0^{h_0}\frac{dh}{\sqrt h}=2\sqrt{h_0}$.`, r`$2\sqrt{h_0}=\frac aA\sqrt{2g}\,t\Rightarrow t=\frac Aa\cdot\frac{2\sqrt{h_0}}{\sqrt{2g}}$.`], r`$t=\frac Aa\sqrt{\frac{2h_0}{g}}$`, {
        takeaway: r`O tanque esvazia cada vez mais devagar ($v\propto\sqrt h$).`,
      }),
      exm(r`Por que a água que cai de uma torneira afina?`, r`Continuidade.`, [r`Caindo, a água acelera.`, r`Vazão constante ($Av$) com $v$ maior exige área menor.`], r`Acelera e, com vazão constante, a área diminui`, {
        takeaway: r`Continuidade explica o filete afinando.`,
      }),
      exm(r`Avião de $10^5$ kg com asas de $200$ m² voa nivelado. Diferença de pressão entre as faces ($g=10$)?`, r`$\Delta p\,A=mg$.`, [r`Voo nivelado: a sustentação equilibra o peso, $\Delta p\cdot A=mg=10^6$ N.`, r`$\Delta p=\frac{10^6}{200}=5000$ Pa.`], r`$5$ kPa`, {
        takeaway: r`Só $5\%$ de diferença na pressão atmosférica sustenta um avião.`,
      }),
      exm(r`Lei de Poiseuille: num tubo viscoso, se o raio cai pela metade (mesma pressão), a vazão cai quanto?`, r`$Q\propto r^4$.`, [r`$Q\propto r^4$: $\left(\frac12\right)^4=\frac1{16}$.`], r`Cai para $1/16$`, {
        takeaway: r`Com viscosidade, o raio pesa muito: é por isso que artérias entupidas são perigosas.`,
      }),
      exm(r`Jato de água vertical sai a $10$ m/s de um bico de $1$ cm². Área do jato a $3$ m de altura ($g=10$)?`, r`$v^2=100-60=40$.`, [r`Subindo, o jato freia: $v^2=v_0^2-2gh=100-60=40\Rightarrow v\approx6{,}32$ m/s.`, r`Continuidade: $A_2=A_1\frac{v_1}{v_2}=1\cdot\frac{10}{6{,}32}\approx1{,}58$ cm².`], r`$\approx1{,}58$ cm²`, {
        takeaway: r`Jato subindo engrossa; descendo, afina.`,
      }),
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
          text: r`**Lei zero:** se A e B estão em equilíbrio térmico com C, estão em equilíbrio entre si. Isso permite usar termômetros: o termômetro é o "C".`,
        },
        {
          type: "formula",
          title: "Conversões",
          text: r`$$T_K=T_C+273{,}15,\qquad \frac{T_C}{5}=\frac{T_F-32}{9}$$ Variações: $\Delta T_K=\Delta T_C$ e $\Delta T_F=1{,}8\,\Delta T_C$.`,
        },
        {
          type: "list",
          items: [
            r`**Qualquer escala linear:** monte a proporção com dois pontos fixos, $\frac{X-X_{gelo}}{X_{vapor}-X_{gelo}}=\frac{T_C-0}{100-0}$.`,
            r`**Kelvin** começa no zero absoluto: é a escala que entra em $pV=nRT$ e na radiação.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** para converter uma **temperatura** de °F para °C, desconte o $32$. Para converter uma **variação**, não: $\Delta T_F=1{,}8\,\Delta T_C$. E uma variação de $1$ °C é igual a $1$ K.`,
        },
      ],
    },
    {
      id: "dilatacao",
      title: "Dilatação",
      blocks: [
        {
          type: "text",
          text: r`Aquecido, os átomos vibram mais e ficam, em média, mais afastados: o corpo cresce. Cresce **proporcionalmente** ao tamanho inicial e à variação de temperatura.`,
        },
        {
          type: "formula",
          title: "Dilatação térmica",
          text: r`$$\Delta L=\alpha L_0\Delta T,\qquad \Delta A=2\alpha A_0\Delta T,\qquad \Delta V=\beta V_0\Delta T,\ \beta=3\alpha$$`,
        },
        {
          type: "list",
          items: [
            r`Um furo numa chapa dilata como se fosse feito do próprio material (não encolhe!).`,
            r`**Dilatação aparente** de um líquido num recipiente: $\beta_{ap}=\beta_{liq}-\beta_{rec}$. O que transborda é a diferença.`,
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
      exm(r`$25$ °C em kelvin.`, r`Some $273$.`, [r`$T_K=25+273=298$ K.`], r`$298$ K`, {
        takeaway: r`K = °C + $273$.`,
      }),
      exm(r`$100$ °F em Celsius.`, r`$\frac{5}{9}(F-32)$.`, [r`$T_C=\frac59(100-32)=\frac59\cdot68\approx37{,}8$ °C.`], r`$\approx37{,}8$ °C`, {
        pitfalls: [r`Esquecer de subtrair $32$ antes de multiplicar.`],
        takeaway: r`°C $=\frac59$(°F $-32$).`,
      }),
      exm(r`$20$ °C em Fahrenheit.`, r`$1{,}8C+32$.`, [r`$T_F=1{,}8\cdot20+32=36+32=68$ °F.`], r`$68$ °F`, {
        takeaway: r`°F $=1{,}8\cdot$°C $+32$.`,
      }),
      exm(r`Variação de $10$ °C equivale a quanto em K e em °F?`, r`Variações.`, [r`Kelvin e Celsius têm graus do mesmo tamanho: $10$ K.`, r`Fahrenheit tem graus menores: $1{,}8\cdot10=18$ °F (sem o $32$).`], r`$10$ K e $18$ °F`, {
        takeaway: r`Variação não usa o $32$ nem o $273$.`,
      }),
      exm(r`Barra de $2$ m com $\alpha=2\times10^{-5}$/°C aquece $50$ °C. Dilatação?`, r`$\alpha L\Delta T$.`, [r`$\Delta L=2\times10^{-5}\cdot2\cdot50=2\times10^{-3}$ m.`], r`$2$ mm`, {
        takeaway: r`$\Delta L=\alpha L_0\Delta T$.`,
      }),
    ],
    [
      exm(r`Temperatura em que Celsius e Fahrenheit marcam o mesmo número.`, r`$C=F$.`, [r`Faça $T_C=T_F=x$: $\frac x5=\frac{x-32}9$.`, r`$9x=5x-160\Rightarrow x=-40$.`], r`$-40$`, {
        takeaway: r`$-40$ °C $=-40$ °F.`,
      }),
      exm(r`Chapa de $1$ m² de alumínio ($\alpha=2{,}4\times10^{-5}$) aquece $100$ °C. Aumento de área?`, r`$2\alpha A\Delta T$.`, [r`Área dilata com coeficiente $2\alpha$ (duas dimensões).`, r`$\Delta A=2\cdot2{,}4\times10^{-5}\cdot1\cdot100=4{,}8\times10^{-3}$ m² $=48$ cm².`], r`$48$ cm²`, {
        takeaway: r`Superficial: $2\alpha$. Volumétrica: $3\alpha$.`,
      }),
      exm(r`Recipiente de $1$ L de vidro ($\beta=2{,}7\times10^{-5}$) cheio de mercúrio ($1{,}8\times10^{-4}$) aquece $50$ °C. Quanto transborda?`, r`$\beta_{ap}V\Delta T$.`, [r`O vidro também dilata e "abre espaço". Transborda só a diferença: $\beta_{ap}=1{,}8\times10^{-4}-0{,}27\times10^{-4}=1{,}53\times10^{-4}$.`, r`$\Delta V=1{,}53\times10^{-4}\cdot1000\cdot50\approx7{,}7$ cm³.`], r`$\approx7{,}7$ cm³`, {
        pitfalls: [r`Esquecer que o recipiente dilata.`],
        takeaway: r`Transborda = dilatação do líquido − dilatação do recipiente.`,
      }),
      exm(r`Escala X marca $10$ no gelo e $60$ na água fervendo. Quanto marca a $40$ °C?`, r`Proporção.`, [r`$100$ °C correspondem a $60-10=50$ X: cada °C vale $0{,}5$ X.`, r`$X=10+40\cdot0{,}5=30$.`], r`$30$ X`, {
        takeaway: r`Escalas lineares: proporção entre os pontos fixos.`,
      }),
      exm(r`Furo de $2$ cm numa placa de aço ($1{,}2\times10^{-5}$) aquecida $200$ °C. Novo diâmetro?`, r`Dilata como o aço.`, [r`O furo aumenta como se fosse um disco de aço.`, r`$D=2(1+1{,}2\times10^{-5}\cdot200)=2(1+0{,}0024)=2{,}0048$ cm.`], r`$2{,}0048$ cm`, {
        pitfalls: [r`Achar que o furo diminui porque o metal "ocupa" o espaço.`],
        takeaway: r`Furo dilata junto com a peça.`,
      }),
    ],
    [
      exm(r`Barras de aço ($1{,}2\times10^{-5}$) e latão ($1{,}9\times10^{-5}$): que comprimentos dão diferença constante de $10$ cm em qualquer temperatura?`, r`$\alpha_aL_a=\alpha_lL_l$ e $L_a-L_l=10$.`, [r`Para a diferença não mudar, as duas precisam dilatar o mesmo: $\alpha_aL_a=\alpha_lL_l\Rightarrow1{,}2L_a=1{,}9L_l\Rightarrow L_a=1{,}583L_l$.`, r`$L_a-L_l=0{,}583L_l=10$ cm.`], r`$L_l\approx17{,}1$ cm e $L_a\approx27{,}1$ cm`, {
        takeaway: r`Diferença constante ⟹ dilatações iguais.`,
      }),
      exm(r`Barra de aço presa entre paredes aquece $40$ °C. Tensão ($E=200$ GPa, $\alpha=1{,}2\times10^{-5}$)?`, r`$E\alpha\Delta T$.`, [r`A barra "quer" dilatar $\alpha\Delta T=4{,}8\times10^{-4}$, mas as paredes a comprimem de volta.`, r`$\sigma=E\alpha\Delta T=2\times10^{11}\cdot4{,}8\times10^{-4}=9{,}6\times10^7$ Pa.`], r`$96$ MPa`, {
        takeaway: r`Dilatação impedida vira tensão enorme.`,
      }),
      exm(r`Relógio de pêndulo de latão ($1{,}9\times10^{-5}$) acerta a $20$ °C. A $30$ °C, adianta ou atrasa e quanto por dia?`, r`$T\propto\sqrt L$: $\frac{\Delta T}T=\frac12\alpha\Delta\theta$.`, [r`O pêndulo fica mais comprido; $T\propto\sqrt L$: $\frac{\Delta T}{T}=\frac12\alpha\Delta\theta=\frac12\cdot1{,}9\times10^{-4}=9{,}5\times10^{-5}$.`, r`Período maior ⟹ atrasa: $9{,}5\times10^{-5}\cdot86\,400\approx8{,}2$ s por dia.`], r`Atrasa $\approx8{,}2$ s por dia`, {
        takeaway: r`Calor alonga o pêndulo e o relógio atrasa.`,
      }),
      exm(r`Lâmina bimetálica aquecida: para que lado curva?`, r`Qual dilata mais?`, [r`O metal de maior $\alpha$ fica mais comprido; para caber, ele vai para o lado de fora da curva.`, r`A lâmina se curva para o lado do metal de menor $\alpha$.`], r`Curva para o lado do metal de menor $\alpha$`, {
        takeaway: r`Quem dilata mais fica por fora.`,
      }),
      exm(r`Densidade de um líquido a $\Delta T$: mostre que $\rho\approx\rho_0(1-\beta\Delta T)$.`, r`$\rho=m/V$.`, [r`A massa não muda; o volume vira $V_0(1+\beta\Delta T)$.`, r`$\rho=\frac{m}{V_0(1+\beta\Delta T)}\approx\rho_0(1-\beta\Delta T)$, usando $\frac1{1+x}\approx1-x$.`], r`$\rho\approx\rho_0(1-\beta\Delta T)$`, {
        takeaway: r`Aquecer diminui a densidade.`,
      }),
    ],
    [
      exm(r`Anel de aço de diâmetro interno $4{,}98$ cm a $20$ °C deve encaixar num eixo de $5{,}00$ cm. A que temperatura aquecê-lo ($\alpha=1{,}2\times10^{-5}$)?`, r`$\Delta D=\alpha D\Delta T$.`, [r`O furo precisa crescer $0{,}02$ cm: $0{,}02=1{,}2\times10^{-5}\cdot4{,}98\cdot\Delta T$.`, r`$\Delta T\approx335$ °C; temperatura final $20+335\approx355$ °C.`], r`$\approx355$ °C`, {
        pitfalls: [r`Responder só o $\Delta T$.`],
        takeaway: r`Encaixe a quente: aquece a peça com furo.`,
      }),
      exm(r`Mostre que $\beta=3\alpha$ para pequenas variações.`, r`Cubo de lado $L$.`, [r`$V=L^3=L_0^3(1+\alpha\Delta T)^3$.`, r`Expandindo e desprezando $(\alpha\Delta T)^2$ e $(\alpha\Delta T)^3$: $V\approx V_0(1+3\alpha\Delta T)$.`], r`$\beta=3\alpha$`, {
        takeaway: r`Três dimensões, três vezes $\alpha$.`,
      }),
      exm(r`Termômetro de mercúrio: bulbo de $0{,}2$ cm³, capilar de $0{,}01$ mm². Quanto sobe a coluna por °C ($\beta_{ap}=1{,}6\times10^{-4}$)?`, r`$\Delta V/A$.`, [r`Por grau: $\Delta V=0{,}2\cdot1{,}6\times10^{-4}=3{,}2\times10^{-5}$ cm³ $=0{,}032$ mm³.`, r`Altura: $\frac{\Delta V}A=\frac{0{,}032}{0{,}01}=3{,}2$ mm.`], r`$3{,}2$ mm/°C`, {
        takeaway: r`Capilar fino transforma pequeno volume em grande altura.`,
      }),
      exm(r`Por que pontes têm juntas de dilatação?`, r`Tensão térmica.`, [r`Uma ponte de centenas de metros muda vários cm entre inverno e verão.`, r`Sem folga, a dilatação geraria tensões enormes ($E\alpha\Delta T$) e trincas.`], r`Para permitir a dilatação sem tensões`, {
        takeaway: r`Deixar folga é mais barato que resistir à dilatação.`,
      }),
      exm(r`Escala Rankine: zero absoluto e graus do tamanho do Fahrenheit. Quanto é $0$ °C?`, r`$0$ °C $=32$ °F $=273{,}15$ K.`, [r`Rankine é "o Kelvin do Fahrenheit": $T_R=1{,}8\,T_K$.`, r`$273{,}15\cdot1{,}8\approx491{,}7$ °R.`], r`$\approx491{,}7$ °R`, {
        takeaway: r`Escala absoluta: zero no zero absoluto.`,
      }),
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
          type: "text",
          text: r`**Calor** é energia em trânsito por causa de diferença de temperatura. Um corpo não "tem" calor; ele tem energia interna, e o calor é o que passa do quente para o frio.`,
        },
        {
          type: "formula",
          title: "Calor sensível e latente",
          text: r`$$Q=mc\Delta T,\qquad Q=mL$$ Água: $c=1$ cal/(g·°C) $=4186$ J/(kg·K); gelo: $c=0{,}5$ cal/(g·°C); fusão $L_f=80$ cal/g; vaporização $L_v=540$ cal/g.`,
        },
        {
          type: "list",
          items: [
            r`**Sensível:** muda a temperatura. **Latente:** muda a fase, com temperatura constante.`,
            r`**Equilíbrio:** num sistema isolado, $\sum Q=0$, com $Q>0$ para quem recebe e $Q<0$ para quem cede. Escrevendo sempre $\Delta T=T_f-T_i$, os sinais saem sozinhos.`,
            r`**Com gelo, teste antes:** calcule se o calor disponível derrete todo o gelo. Se não derreter, a temperatura final é $0$ °C.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** durante a fusão a temperatura fica parada em $0$ °C mesmo recebendo calor. Esse calor está quebrando a estrutura do gelo, não aquecendo. Se esquecer o $mL$, a conta sai muito errada.`,
        },
        {
          type: "example",
          statement: r`$200$ g de água a $80$ °C misturados com $300$ g a $20$ °C. Temperatura final?`,
          steps: [r`$200(T-80)+300(T-20)=0$.`, r`$500T=16\,000+6000$.`],
          answer: r`$44$ °C`,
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
          type: "list",
          items: [
            r`**Condução:** o calor passa de átomo em átomo, sem o material se mover. Metal conduz bem; ar e isopor, mal.`,
            r`**Convecção:** o fluido aquecido se move e leva o calor junto (ar quente sobe).`,
            r`**Radiação:** ondas eletromagnéticas; não precisa de meio. É assim que o Sol aquece a Terra.`,
          ],
        },
        {
          type: "warning",
          text: r`Na radiação, a temperatura **tem** que estar em kelvin, e entra na quarta potência: dobrar $T$ multiplica a potência por $16$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Calor para aquecer $500$ g de água de $20$ a $70$ °C (em cal).`, r`$mc\Delta T$.`, [r`$Q=500\cdot1\cdot(70-20)=25\,000$ cal.`], r`$25\,000$ cal`, {
        takeaway: r`Em cal, com $c_{\text{água}}=1$, a conta é só massa × $\Delta T$.`,
      }),
      exm(r`Calor para fundir $100$ g de gelo a $0$ °C.`, r`$mL_f$.`, [r`Já está a $0$ °C: só a fusão. $Q=100\cdot80=8000$ cal.`], r`$8000$ cal`, {
        takeaway: r`Mudança de fase: $Q=mL$.`,
      }),
      exm(r`Converta $1000$ cal em joules.`, r`$4{,}186$.`, [r`$1$ cal $=4{,}186$ J: $1000\cdot4{,}186\approx4186$ J.`], r`$\approx4186$ J`, {
        takeaway: r`$1$ cal ≈ $4{,}2$ J.`,
      }),
      exm(r`Como o calor do Sol chega à Terra?`, r`Há vácuo no caminho.`, [r`Condução e convecção precisam de matéria; entre o Sol e a Terra há vácuo.`, r`Sobra a radiação.`], r`Por radiação`, {
        takeaway: r`Só a radiação atravessa o vácuo.`,
      }),
      exm(r`Capacidade térmica de $2$ kg de água ($c=4186$).`, r`$C=mc$.`, [r`$C=2\cdot4186=8372$ J/K: é o calor para subir $1$ K.`], r`$8372$ J/K`, {
        takeaway: r`Capacidade térmica = $mc$ (do corpo); calor específico = $c$ (do material).`,
      }),
    ],
    [
      exm(r`$100$ g de ferro ($c=0{,}11$) a $200$ °C em $500$ g de água a $20$ °C. Temperatura final?`, r`$\sum Q=0$.`, [r`$\sum Q=0$: $100\cdot0{,}11(T-200)+500\cdot1(T-20)=0$.`, r`$11T-2200+500T-10\,000=0\Rightarrow511T=12\,200$.`, r`$T\approx23{,}9$ °C.`], r`$\approx23{,}9$ °C`, {
        takeaway: r`A água, com $c$ alto, "manda" na temperatura final.`,
      }),
      exm(r`Parede de tijolo de $10$ m², $20$ cm, $k=0{,}6$ W/(m·K), com $25$ °C de diferença. Fluxo?`, r`$kA\Delta T/L$.`, [r`$H=\frac{0{,}6\cdot10\cdot25}{0{,}2}=750$ W.`], r`$750$ W`, {
        takeaway: r`Mais área ou parede mais fina ⟹ mais calor passa.`,
      }),
      exm(r`Calor para transformar $10$ g de gelo a $-10$ °C em água a $20$ °C.`, r`Três etapas.`, [r`(1) Aquecer o gelo até $0$ °C: $10\cdot0{,}5\cdot10=50$ cal.`, r`(2) Derreter: $10\cdot80=800$ cal.`, r`(3) Aquecer a água até $20$ °C: $10\cdot1\cdot20=200$ cal. Total: $1050$ cal.`], r`$1050$ cal`, {
        pitfalls: [r`Usar o $c$ da água para o gelo, ou pular a fusão.`],
        takeaway: r`Desenhe as etapas: aquece, muda de fase, aquece.`,
      }),
      exm(r`Potência irradiada por um corpo humano ($A=1{,}8$ m², $T=306$ K, $e=1$).`, r`$\sigma AT^4$.`, [r`$T^4=306^4\approx8{,}77\times10^9$ K⁴.`, r`$P=5{,}67\times10^{-8}\cdot1{,}8\cdot8{,}77\times10^9\approx895$ W.`], r`$\approx895$ W (o ambiente devolve boa parte)`, {
        takeaway: r`O líquido é $\sigma A(T^4-T_{amb}^4)$, bem menor.`,
      }),
      exm(r`Aquecedor de $1000$ W aquece $2$ L de água de $20$ a $100$ °C em quanto tempo (sem perdas)?`, r`$Q=mc\Delta T$.`, [r`$Q=2\cdot4186\cdot80=669\,760$ J.`, r`$t=\frac Q P=\frac{669\,760}{1000}\approx670$ s.`], r`$\approx670$ s ($\approx11$ min)`, {
        takeaway: r`Tempo = energia / potência.`,
      }),
    ],
    [
      exm(r`$50$ g de gelo a $0$ °C em $200$ g de água a $30$ °C. Estado final?`, r`O gelo derrete todo?`, [r`Teste: fundir todo o gelo pede $50\cdot80=4000$ cal; a água esfriando até $0$ °C libera $200\cdot30=6000$ cal. Sobra calor: derrete tudo.`, r`Equilíbrio: $4000+50(T-0)=200(30-T)\Rightarrow250T=2000$.`, r`$T=8$ °C.`], r`Tudo água a $8$ °C`, {
        takeaway: r`Sempre teste se o gelo derrete todo antes de montar a equação.`,
      }),
      exm(r`$100$ g de gelo a $0$ °C em $100$ g de água a $40$ °C. Estado final?`, r`Compare os calores.`, [r`Fundir tudo pede $100\cdot80=8000$ cal; a água até $0$ °C só libera $100\cdot40=4000$ cal.`, r`Não dá: o calor derrete $\frac{4000}{80}=50$ g e tudo para em $0$ °C.`], r`$0$ °C com $50$ g de gelo e $150$ g de água`, {
        pitfalls: [r`Montar a equação com $T$ e achar temperatura negativa.`],
        takeaway: r`Se o calor não basta, o equilíbrio é $0$ °C com gelo e água.`,
      }),
      exm(r`Parede de duas camadas: $10$ cm de tijolo ($k=0{,}6$) e $5$ cm de isopor ($k=0{,}03$), $1$ m², $\Delta T=20$ K. Fluxo?`, r`Some resistências.`, [r`Camadas em série: some $R=\frac{L}{kA}$. $R=\frac{0{,}1}{0{,}6}+\frac{0{,}05}{0{,}03}=0{,}167+1{,}667=1{,}833$ K/W.`, r`$H=\frac{\Delta T}{R}=\frac{20}{1{,}833}\approx10{,}9$ W.`], r`$\approx10{,}9$ W`, {
        takeaway: r`Isolamento térmico funciona como resistores em série; a camada ruim de conduzir domina.`,
      }),
      exm(r`Se a temperatura absoluta de uma estrela dobra, a potência irradiada...`, r`$T^4$.`, [r`$P\propto T^4$: $2^4=16$.`], r`Fica $16$ vezes maior`, {
        takeaway: r`Radiação: quarta potência da temperatura em kelvin.`,
      }),
      exm(r`Bala de chumbo ($c=128$ J/kg·K) a $300$ m/s para num alvo; metade da energia aquece a bala. Aumento de temperatura?`, r`$\frac12\cdot\frac12v^2=c\Delta T$.`, [r`Por kg: energia cinética $\frac12v^2=45\,000$ J; metade: $22\,500$ J.`, r`$\Delta T=\frac{22\,500}{128}\approx176$ K.`], r`$\approx176$ K`, {
        takeaway: r`Energia mecânica pode virar calor: a massa cancela.`,
      }),
    ],
    [
      exm(r`Lei de resfriamento de Newton: café a $90$ °C numa sala a $20$ °C cai para $60$ °C em $10$ min. Quando chega a $40$ °C?`, r`$T-T_a=(T_0-T_a)e^{-kt}$.`, [r`O que decai exponencialmente é a **diferença** para o ambiente: $70\to40$ em $10$ min, ou seja $\frac{40}{70}=e^{-10k}$.`, r`Queremos diferença $20$: $\frac{20}{70}=e^{-kt}$.`, r`Dividindo os logaritmos: $t=10\frac{\ln3{,}5}{\ln1{,}75}=10\cdot\frac{1{,}253}{0{,}560}\approx22{,}4$ min.`], r`$\approx22{,}4$ min`, {
        takeaway: r`Resfriamento de Newton: a diferença para o ambiente cai exponencialmente.`,
      }),
      exm(r`Lago com camada de gelo de espessura $x$: mostre que $x$ cresce como $\sqrt t$ (ar a $-T$, água a $0$).`, r`Calor latente sai por condução: $\rho L\frac{dx}{dt}=\frac{kT}{x}$.`, [r`Para engrossar $dx$, a água precisa perder $\rho L\,dx$ por área; esse calor atravessa o gelo por condução, $\frac{kT}{x}$ por área.`, r`$x\,dx=\frac{kT}{\rho L}dt\Rightarrow x^2=\frac{2kT}{\rho L}t$.`], r`$x=\sqrt{2kTt/(\rho L)}$`, {
        takeaway: r`Gelo mais grosso isola mais e cresce mais devagar.`,
      }),
      exm(r`Temperatura de equilíbrio da Terra sem atmosfera ($1360$ W/m², albedo $0{,}3$).`, r`Absorve em $\pi R^2$, irradia em $4\pi R^2$.`, [r`Absorve: $0{,}7\cdot1360\cdot\pi R^2$ (a "sombra" da Terra). Emite: $\sigma T^4\cdot4\pi R^2$ (toda a superfície).`, r`$T^4=\frac{0{,}7\cdot1360}{4\sigma}\approx4{,}2\times10^9$ K⁴.`], r`$\approx255$ K ($-18$ °C)`, {
        takeaway: r`A diferença para os $15$ °C reais é o efeito estufa.`,
      }),
      exm(r`Por que um piso de cerâmica parece mais frio que um tapete na mesma temperatura?`, r`Condutividade.`, [r`Os dois estão na mesma temperatura.`, r`A cerâmica conduz melhor e tira calor do pé mais rápido; a pele sente o fluxo de calor, não a temperatura.`], r`A cerâmica conduz mais calor para fora do pé`, {
        takeaway: r`"Frio ao toque" é fluxo de calor alto.`,
      }),
      exm(r`Barra de comprimento $L$ entre $T_1$ e $T_2$ com $k$ variando como $k_0(1+ax)$. Fluxo de calor?`, r`$H=-kA\frac{dT}{dx}$ constante.`, [r`Em regime estacionário, $H$ é o mesmo em toda a barra: $dT=-\frac{H\,dx}{k(x)A}$.`, r`Integrando: $T_1-T_2=\frac HA\int_0^L\frac{dx}{k_0(1+ax)}=\frac HA\cdot\frac{\ln(1+aL)}{ak_0}$.`], r`$H=\frac{k_0aA(T_1-T_2)}{\ln(1+aL)}$`, {
        takeaway: r`$k$ variável: integre a resistência $dx/(kA)$.`,
      }),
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
          type: "text",
          text: r`Um gás ideal é um monte de moléculas minúsculas que só interagem quando batem. Funciona bem para gases reais a baixa pressão e temperatura não muito baixa. Toda a informação cabe numa equação.`,
        },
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
        {
          type: "warning",
          text: r`**Dúvida clássica:** $T$ **sempre em kelvin** em $pV=nRT$. Aquecer de $20$ °C para $40$ °C **não** dobra a pressão: vai de $293$ K para $313$ K, só $7\%$. Em SI: $p$ em Pa, $V$ em m³ ($1$ L $=10^{-3}$ m³).`,
        },
      ],
    },
    {
      id: "cinetica",
      title: "Teoria cinética",
      blocks: [
        {
          type: "text",
          text: r`A pressão é o efeito médio de bilhões de moléculas batendo nas paredes. E a **temperatura mede a energia cinética média** das moléculas: gás quente = moléculas rápidas.`,
        },
        {
          type: "formula",
          title: "Energia e velocidades",
          text: r`$$\bar K=\tfrac32k_BT,\qquad v_{rms}=\sqrt{\frac{3RT}{M}},\qquad pV=\tfrac13Nm\overline{v^2}$$ Gás monoatômico: $U=\frac32nRT$; diatômico (temperatura ambiente): $U=\frac52nRT$.`,
        },
        {
          type: "list",
          items: [
            r`Na mesma temperatura, **todos** os gases têm a mesma energia cinética média por molécula; os leves compensam sendo mais rápidos: $v_{rms}\propto\frac1{\sqrt M}$.`,
            r`**Equipartição:** cada grau de liberdade quadrático contribui com $\frac12k_BT$ por molécula. Monoatômico: $3$ (translação). Diatômico: $5$ (translação + $2$ rotações).`,
            r`$M$ em $v_{rms}$ é a massa molar em **kg/mol** ($0{,}028$ para N₂, não $28$).`,
          ],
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
      exm(r`$2$ mol a $300$ K em $0{,}05$ m³. Pressão?`, r`$nRT/V$.`, [r`$p=\frac{nRT}{V}=\frac{2\cdot8{,}31\cdot300}{0{,}05}\approx99\,700$ Pa.`], r`$\approx99{,}7$ kPa`, {
        takeaway: r`$pV=nRT$ em SI dá pressão em Pa.`,
      }),
      exm(r`Gás a $T$ constante tem o volume reduzido à metade. Pressão?`, r`Boyle.`, [r`$pV$ constante: $V\div2\Rightarrow p\times2$.`], r`Dobra`, {
        takeaway: r`Isotérmica: $p$ e $V$ inversamente proporcionais.`,
      }),
      exm(r`Gás a $p$ constante de $300$ K para $600$ K. Volume?`, r`Charles.`, [r`$V/T$ constante: $T$ dobra (em kelvin) ⟹ $V$ dobra.`], r`Dobra`, {
        takeaway: r`Isobárica: $V\propto T$ (em kelvin).`,
      }),
      exm(r`Energia cinética média de uma molécula a $300$ K.`, r`$\frac32k_BT$.`, [r`$\bar K=1{,}5\cdot1{,}38\times10^{-23}\cdot300\approx6{,}2\times10^{-21}$ J.`], r`$\approx6{,}2\times10^{-21}$ J`, {
        takeaway: r`Por molécula usa $k_B$; por mol usa $R$.`,
      }),
      exm(r`Quantos mols em $44$ g de $\mathrm{CO_2}$?`, r`$M=44$ g/mol.`, [r`$M=12+2\cdot16=44$ g/mol.`, r`$n=\frac{44}{44}=1$ mol.`], r`$1$ mol`, {
        takeaway: r`$n=m/M$.`,
      }),
    ],
    [
      exm(r`Pneu a $27$ °C e $3$ atm aquece a $57$ °C (volume constante). Pressão?`, r`$p/T$.`, [r`Em kelvin: $300$ K → $330$ K.`, r`$p_2=3\cdot\frac{330}{300}=3{,}3$ atm.`], r`$3{,}3$ atm`, {
        pitfalls: [r`Usar $\frac{57}{27}$ em °C e achar mais que o dobro.`],
        takeaway: r`Razões de temperatura: sempre em kelvin.`,
      }),
      exm(r`Gás vai de $(1$ atm, $10$ L, $300$ K$)$ a $(2$ atm, $8$ L$)$. Temperatura final?`, r`$\frac{pV}T$.`, [r`$\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}\Rightarrow T_2=300\cdot\frac{2\cdot8}{1\cdot10}=300\cdot1{,}6=480$ K.`], r`$480$ K`, {
        takeaway: r`Mesma quantidade de gás: $pV/T$ constante; unidades de $p$ e $V$ cancelam.`,
      }),
      exm(r`Razão $v_{rms}$ do $\mathrm{H_2}$ e do $\mathrm{O_2}$ na mesma temperatura.`, r`$\sqrt{M_O/M_H}$.`, [r`$v_{rms}\propto\frac1{\sqrt M}$: $\frac{v_H}{v_O}=\sqrt{\frac{32}{2}}=\sqrt{16}=4$.`], r`$4$`, {
        takeaway: r`Molécula $16$ vezes mais leve: $4$ vezes mais rápida.`,
      }),
      exm(r`Energia interna de $3$ mol de gás monoatômico a $400$ K.`, r`$\frac32nRT$.`, [r`$U=\frac32\cdot3\cdot8{,}31\cdot400\approx15\,000$ J.`], r`$\approx15$ kJ`, {
        takeaway: r`Gás ideal: $U$ depende só de $T$.`,
      }),
      exm(r`Número de moléculas em $1$ m³ a $1$ atm e $273$ K.`, r`$N=\frac{pV}{k_BT}$.`, [r`$N=\frac{1{,}013\times10^5\cdot1}{1{,}38\times10^{-23}\cdot273}\approx2{,}7\times10^{25}$.`], r`$\approx2{,}7\times10^{25}$`, {
        takeaway: r`$pV=Nk_BT$ conta moléculas direto.`,
      }),
    ],
    [
      exm(r`A que temperatura o $v_{rms}$ do hélio ($0{,}004$ kg/mol) é $1000$ m/s?`, r`$T=\frac{Mv^2}{3R}$.`, [r`Isole: $T=\frac{Mv_{rms}^2}{3R}=\frac{0{,}004\cdot10^6}{3\cdot8{,}31}=\frac{4000}{24{,}93}\approx160$ K.`], r`$\approx160$ K`, {
        takeaway: r`Eleve ao quadrado e isole $T$.`,
      }),
      exm(r`Dois recipientes de $1$ L e $2$ L, a $300$ K, com $2$ atm e $5$ atm, são ligados. Pressão final?`, r`Mols somam.`, [r`A mesma $T$, o número de mols é proporcional a $pV$: $n\propto2\cdot1+5\cdot2=12$ atm·L.`, r`Volume total $3$ L: $p=\frac{12}{3}=4$ atm.`], r`$4$ atm`, {
        takeaway: r`O que se conserva é o número de mols, não a pressão.`,
      }),
      exm(r`Massa de ar ($M=0{,}029$) numa sala de $60$ m³ a $27$ °C e $1$ atm.`, r`$m=\frac{pVM}{RT}$.`, [r`$n=\frac{pV}{RT}=\frac{1{,}013\times10^5\cdot60}{8{,}31\cdot300}\approx2438$ mol.`, r`$m=nM=2438\cdot0{,}029\approx70{,}7$ kg.`], r`$\approx70{,}7$ kg`, {
        takeaway: r`Ache $n$ por $pV=nRT$ e multiplique pela massa molar.`,
      }),
      exm(r`Velocidade de escape da Terra é $11{,}2$ km/s. Por que a Terra perdeu o hidrogênio e não o nitrogênio?`, r`$v_{rms}$ e cauda da distribuição.`, [r`O $\mathrm{H_2}$ tem $v_{rms}\approx1{,}9$ km/s a $300$ K; a cauda rápida escapa ao longo de bilhões de anos.`, r`O $\mathrm{N_2}$ é $3{,}7$ vezes mais lento.`], r`Moléculas leves são rápidas e a fração que escapa é relevante`, {
        takeaway: r`Não é a média que escapa, é a cauda da distribuição.`,
      }),
      exm(r`Energia interna de $1$ mol de $\mathrm{O_2}$ a $300$ K (diatômico).`, r`$\frac52RT$.`, [r`Diatômico tem $5$ graus de liberdade: $U=\frac52nRT=2{,}5\cdot8{,}31\cdot300\approx6230$ J.`], r`$\approx6{,}2$ kJ`, {
        pitfalls: [r`Usar $\frac32$ para gás diatômico.`],
        takeaway: r`Mono: $\frac32nRT$. Di: $\frac52nRT$.`,
      }),
    ],
    [
      exm(r`Deduza $p=\frac13\rho\overline{v^2}$ pensando em moléculas batendo numa parede.`, r`Cada choque transfere $2mv_x$.`, [r`Uma molécula com $v_x$ bate e volta: momento transferido $2mv_x$.`, r`Em $dt$, batem numa área $A$ as que estão a menos de $v_x\,dt$ indo para a parede: $\frac12nv_xA\,dt$. Força: $nmv_x^2A$, pressão $nm\overline{v_x^2}$.`, r`Por simetria, $\overline{v_x^2}=\frac13\overline{v^2}$.`], r`$p=\frac13nm\overline{v^2}=\frac13\rho\overline{v^2}$`, {
        takeaway: r`Pressão = transferência de momento por área por tempo.`,
      }),
      exm(r`Atmosfera isotérmica: mostre que $p(h)=p_0e^{-Mgh/RT}$.`, r`$dp=-\rho g\,dh$ com $\rho=\frac{pM}{RT}$.`, [r`Stevin em forma diferencial: $dp=-\rho g\,dh$.`, r`Gás ideal: $\rho=\frac{pM}{RT}$, então $\frac{dp}p=-\frac{Mg}{RT}dh$.`, r`Integrando: $\ln\frac p{p_0}=-\frac{Mgh}{RT}$.`], r`$p=p_0e^{-Mgh/RT}$`, {
        takeaway: r`Gás compressível: a pressão cai exponencialmente com a altura.`,
      }),
      exm(r`Altura de escala da atmosfera ($M=0{,}029$, $T=280$ K, $g=9{,}8$).`, r`$H=\frac{RT}{Mg}$.`, [r`É a altura em que a pressão cai por $e$: $H=\frac{8{,}31\cdot280}{0{,}029\cdot9{,}8}\approx8200$ m.`], r`$\approx8{,}2$ km`, {
        takeaway: r`A cada $\sim8$ km, a pressão cai para $37\%$.`,
      }),
      exm(r`Livre caminho médio do ar ($d=3\times10^{-10}$ m, $n=2{,}5\times10^{25}$/m³).`, r`$\lambda=\frac{1}{\sqrt2\pi d^2n}$.`, [r`$\lambda=\frac{1}{1{,}414\cdot3{,}14\cdot9\times10^{-20}\cdot2{,}5\times10^{25}}\approx10^{-7}$ m.`], r`$\approx1\times10^{-7}$ m ($0{,}1\,\mu$m)`, {
        takeaway: r`Uma molécula de ar anda uns $300$ diâmetros entre colisões.`,
      }),
      exm(r`Van der Waals: $(p+\frac{an^2}{V^2})(V-nb)=nRT$. O que corrigem $a$ e $b$?`, r`Atração e volume próprio.`, [r`$a$: as moléculas se atraem; perto da parede, são puxadas para dentro e batem mais fraco, reduzindo a pressão.`, r`$b$: as moléculas ocupam espaço, então o volume "livre" é menor que $V$.`], r`$a$ corrige a atração; $b$, o volume das moléculas`, {
        takeaway: r`Gás real: atração entre moléculas + volume das moléculas.`,
      }),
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
          type: "text",
          text: r`É a conservação de energia para gases. A energia interna $U$ é como uma conta bancária: o calor $Q$ que entra é depósito, o trabalho $W$ que o gás faz (empurrando um pistão) é saque.`,
        },
        {
          type: "formula",
          title: "Energia",
          text: r`$$\Delta U=Q-W,\qquad W=\int p\,dV$$ $Q>0$ entra calor; $W>0$ o gás realiza trabalho (expande). No diagrama $pV$, $W$ é a área sob a curva; num ciclo, a área interna.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** sinais. Aqui $W$ é o trabalho **feito pelo gás**: expandindo, $W>0$; comprimido, $W<0$. Alguns livros usam $\Delta U=Q+W$ com $W$ feito **sobre** o gás: confira a convenção da sua prova. E $\Delta U$ de gás ideal depende **só** de $\Delta T$.`,
        },
      ],
    },
    {
      id: "processos",
      title: "Os quatro processos",
      blocks: [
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
          type: "text",
          text: r`**Roteiro:** identifique o processo, anote o que é zero ($W$, $Q$ ou $\Delta U$), calcule $\Delta U=nC_v\Delta T$ (vale **sempre** para gás ideal) e feche com $\Delta U=Q-W$.`,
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
      exm(r`Gás recebe $500$ J e realiza $200$ J. $\Delta U$?`, r`$Q-W$.`, [r`$\Delta U=Q-W=500-200=300$ J.`], r`$300$ J`, {
        takeaway: r`$\Delta U=Q-W$.`,
      }),
      exm(r`Expansão a $10^5$ Pa de $1$ L para $3$ L. Trabalho?`, r`$p\Delta V$.`, [r`$\Delta V=2$ L $=2\times10^{-3}$ m³.`, r`$W=10^5\cdot2\times10^{-3}=200$ J.`], r`$200$ J`, {
        takeaway: r`Pressão constante: $W=p\Delta V$ (em SI).`,
      }),
      exm(r`Num processo isocórico, quanto vale o trabalho?`, r`$\Delta V=0$.`, [r`O volume não muda, o gás não empurra nada: $W=\int p\,dV=0$.`], r`Zero`, {
        takeaway: r`Isocórico: todo o calor vira energia interna.`,
      }),
      exm(r`Num processo isotérmico de gás ideal, quanto vale $\Delta U$?`, r`$U$ depende só de $T$.`, [r`Para gás ideal, $U$ depende só da temperatura; $T$ constante ⟹ $\Delta U=0$.`], r`Zero`, {
        takeaway: r`Isotérmico: $Q=W$.`,
      }),
      exm(r`Compressão adiabática: a temperatura sobe ou desce?`, r`$W<0$, $Q=0$.`, [r`Comprimindo, o gás recebe trabalho: $W<0$. Sem calor: $\Delta U=-W>0$.`, r`Energia interna sobe ⟹ temperatura sobe (bomba de bicicleta esquenta).`], r`Sobe`, {
        takeaway: r`Comprimir sem trocar calor esquenta; expandir esfria.`,
      }),
    ],
    [
      exm(r`$1$ mol isotérmico a $300$ K dobra o volume. Calor recebido?`, r`$nRT\ln2$.`, [r`Isotérmico: $Q=W=nRT\ln\frac{V_f}{V_i}=8{,}31\cdot300\cdot\ln2\approx1728$ J.`], r`$\approx1728$ J`, {
        takeaway: r`Isotérmico: o calor que entra sai como trabalho.`,
      }),
      exm(r`Ciclo retangular no $pV$ entre $1$ e $3$ atm e $1$ e $2$ L. Trabalho por ciclo?`, r`Área.`, [r`Trabalho líquido do ciclo = área interna = $\Delta p\cdot\Delta V=2$ atm $\cdot1$ L.`, r`$1$ atm·L $\approx101{,}3$ J: $W\approx203$ J.`], r`$\approx203$ J`, {
        takeaway: r`Ciclo: trabalho = área dentro da curva. $1$ atm·L ≈ $101$ J.`,
      }),
      exm(r`$3$ mol de diatômico aquecidos a volume constante em $50$ K. Calor?`, r`$nC_v\Delta T$.`, [r`$Q=nC_v\Delta T=3\cdot\frac52\cdot8{,}31\cdot50\approx3116$ J.`], r`$\approx3{,}1$ kJ`, {
        takeaway: r`Volume constante: $C_v$. Pressão constante: $C_p$.`,
      }),
      exm(r`Ar ($\gamma=1{,}4$) comprimido adiabaticamente a $1/10$ do volume a partir de $300$ K. Temperatura final?`, r`$TV^{\gamma-1}$.`, [r`$T_1V_1^{\gamma-1}=T_2V_2^{\gamma-1}\Rightarrow T_2=T_1\left(\frac{V_1}{V_2}\right)^{0{,}4}=300\cdot10^{0{,}4}$.`, r`$10^{0{,}4}\approx2{,}51$: $T_2\approx754$ K.`], r`$\approx754$ K`, {
        takeaway: r`É assim que o motor Diesel inflama o combustível sem faísca.`,
      }),
      exm(r`Mesmo caso: pressão final a partir de $1$ atm.`, r`$pV^\gamma$.`, [r`$p_2=p_1\left(\frac{V_1}{V_2}\right)^\gamma=10^{1{,}4}\approx25$ atm.`], r`$\approx25$ atm`, {
        pitfalls: [r`Usar Boyle ($10$ atm): na adiabática a temperatura sobe, e a pressão sobe mais.`],
        takeaway: r`Adiabática: $pV^\gamma$ constante.`,
      }),
    ],
    [
      exm(r`Trabalho na compressão adiabática de $1$ mol de ar de $300$ K a $754$ K.`, r`$W=-nC_v\Delta T$.`, [r`$Q=0$, então $W=-\Delta U=-nC_v\Delta T=-\frac52\cdot8{,}31\cdot454\approx-9{,}4$ kJ.`], r`$\approx-9{,}4$ kJ (recebido)`, {
        takeaway: r`Adiabático: $W=-\Delta U$.`,
      }),
      exm(r`Expansão livre de um gás ideal (para o vácuo, isolado). $Q$, $W$, $\Delta U$ e $\Delta T$?`, r`Não empurra nada.`, [r`Isolado: $Q=0$. Expandindo para o vácuo, não há nada para empurrar: $W=0$.`, r`$\Delta U=0$ e, para gás ideal, $\Delta T=0$.`], r`Todos zero`, {
        takeaway: r`Expansão livre não é isotérmica reversível, mas termina na mesma $T$.`,
      }),
      exm(r`Gás vai de A a B por dois caminhos: $Q_1=100$ J, $W_1=40$ J; no caminho 2, $W_2=20$ J. $Q_2$?`, r`$\Delta U$ igual.`, [r`$\Delta U$ só depende dos estados inicial e final: $\Delta U=100-40=60$ J pelos dois caminhos.`, r`$Q_2=\Delta U+W_2=60+20=80$ J.`], r`$80$ J`, {
        takeaway: r`$\Delta U$ é função de estado; $Q$ e $W$ dependem do caminho.`,
      }),
      exm(r`Mostre que $W=\frac{p_iV_i-p_fV_f}{\gamma-1}$ numa adiabática.`, r`$W=-\Delta U=-nC_v\Delta T$.`, [r`$n\Delta T=\frac{p_fV_f-p_iV_i}{R}$ e $\frac{C_v}{R}=\frac1{\gamma-1}$ (porque $C_p-C_v=R$).`, r`$W=-nC_v\Delta T=-\frac{p_fV_f-p_iV_i}{\gamma-1}$.`], r`$W=\frac{p_iV_i-p_fV_f}{\gamma-1}$`, {
        takeaway: r`Fórmula útil quando você tem $p$ e $V$, mas não $T$.`,
      }),
      exm(r`Água: $1$ g vira vapor a $100$ °C e $1$ atm ($L=2256$ J/g; volume vai de $1$ cm³ a $1671$ cm³). $W$ e $\Delta U$?`, r`$W=p\Delta V$.`, [r`$W=p\Delta V=1{,}013\times10^5\cdot1670\times10^{-6}\approx169$ J.`, r`$\Delta U=Q-W=2256-169\approx2087$ J.`], r`$W\approx169$ J e $\Delta U\approx2087$ J`, {
        takeaway: r`Na vaporização, a maior parte do calor vai para separar as moléculas.`,
      }),
    ],
    [
      exm(r`Por que $C_p>C_v$?`, r`O que acontece a mais a pressão constante?`, [r`A volume constante, todo o calor vira energia interna.`, r`A pressão constante, o gás expande e realiza trabalho; parte do calor vai para isso, e é preciso mais calor para o mesmo $\Delta T$.`], r`Parte do calor vira trabalho de expansão`, {
        takeaway: r`$C_p-C_v=R$: o "custo" do trabalho de expansão.`,
      }),
      exm(r`Velocidade do som num gás: $v=\sqrt{\gamma RT/M}$. Ar a $300$ K?`, r`$\gamma=1{,}4$, $M=0{,}029$.`, [r`$v=\sqrt{\frac{1{,}4\cdot8{,}31\cdot300}{0{,}029}}\approx347$ m/s.`], r`$\approx347$ m/s`, {
        takeaway: r`O som é uma sequência de compressões adiabáticas: por isso aparece $\gamma$.`,
      }),
      exm(r`Por que o ar esfria ao subir na atmosfera? Estime a taxa (gradiente adiabático seco).`, r`Expansão adiabática: $\frac{dT}{dh}=-\frac{g}{c_p}$.`, [r`Subindo, a pressão cai, o ar expande quase sem trocar calor (adiabático) e esfria.`, r`$\frac{dT}{dh}=-\frac{9{,}8}{1005}\approx-0{,}0098$ K/m.`], r`Cerca de $9{,}8$ °C por km`, {
        takeaway: r`Topo de montanha é frio por expansão adiabática.`,
      }),
      exm(r`Mostre que a adiabática é mais inclinada que a isotérmica no diagrama $pV$.`, r`Compare $\frac{dp}{dV}$.`, [r`Isotérmica: $pV=C\Rightarrow\frac{dp}{dV}=-\frac pV$.`, r`Adiabática: $pV^\gamma=C\Rightarrow\frac{dp}{dV}=-\gamma\frac pV$.`], r`A adiabática tem inclinação $\gamma$ vezes maior`, {
        takeaway: r`Comprimindo, a adiabática sobe mais rápido porque o gás também esquenta.`,
      }),
      exm(r`$1$ mol monoatômico: $(1$ atm, $22{,}4$ L$)$ → isobárico até $44{,}8$ L → isocórico até $0{,}5$ atm. Calor total?`, r`Calcule as temperaturas: $273$, $546$, $273$ K.`, [r`Temperaturas por $pV=nRT$: $273$ K, $546$ K e $273$ K. Começa e termina igual: $\Delta U=0$.`, r`Isobárico: $Q=nC_p\Delta T=\frac52R\cdot273=5672$ J. Isocórico: $Q=nC_v\Delta T=\frac32R(-273)=-3403$ J.`, r`Total: $5672-3403\approx2269$ J.`], r`$\approx2269$ J (igual ao trabalho, pois $\Delta U=0$)`, {
        takeaway: r`Mesma temperatura no início e no fim ⟹ $Q=W$.`,
      }),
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
          type: "text",
          text: r`Uma máquina térmica pega calor de uma fonte quente, transforma **parte** em trabalho e joga o resto numa fonte fria. Um refrigerador faz o contrário: gasta trabalho para tirar calor do frio e jogar no quente.`,
        },
        {
          type: "formula",
          title: "Rendimento e COP",
          text: r`$$e=\frac{W}{Q_Q}=1-\frac{|Q_F|}{Q_Q},\qquad K=\frac{Q_F}{W}$$ $Q_Q$ vem da fonte quente; $Q_F$ vai para a fria.`,
        },
        {
          type: "list",
          items: [
            r`**Balanço de energia** (vale para os dois): $Q_Q=W+|Q_F|$.`,
            r`**Rendimento** é "o que você quer / o que você paga": trabalho / calor da fonte quente.`,
            r`**COP** de geladeira também: calor tirado de dentro / trabalho. Pode passar de $1$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** em Carnot, as temperaturas vão **em kelvin**. $1-\frac{27}{127}$ em °C dá errado; o certo é $1-\frac{300}{400}$.`,
        },
      ],
    },
    {
      id: "carnot",
      title: "O limite de Carnot",
      blocks: [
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
          type: "text",
          text: r`**Ciclo qualquer no $pV$:** o trabalho é a área do ciclo; $Q_Q$ é a soma dos calores só das etapas em que o gás **recebe** calor (calcule cada uma com $C_v$ ou $C_p$).`,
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
      exm(r`Máquina recebe $2000$ J e realiza $500$ J. Rendimento?`, r`$W/Q_Q$.`, [r`$e=\frac{500}{2000}=0{,}25$.`], r`$25\%$`, {
        takeaway: r`$e=W/Q_Q$.`,
      }),
      exm(r`Carnot entre $400$ K e $300$ K.`, r`$1-T_F/T_Q$.`, [r`$e_C=1-\frac{300}{400}=0{,}25$.`], r`$25\%$`, {
        takeaway: r`Carnot: só depende das temperaturas (em kelvin).`,
      }),
      exm(r`Geladeira retira $600$ J com $200$ J de trabalho. COP?`, r`$Q_F/W$.`, [r`$K=\frac{600}{200}=3$.`], r`$3$`, {
        takeaway: r`COP de geladeira = calor tirado / trabalho.`,
      }),
      exm(r`Calor rejeitado pela geladeira anterior.`, r`$Q_Q=Q_F+W$.`, [r`Tudo que entra sai: $Q_Q=600+200=800$ J, jogados na cozinha.`], r`$800$ J`, {
        takeaway: r`Geladeira joga fora mais calor do que retira.`,
      }),
      exm(r`É possível rendimento $100\%$?`, r`Segunda lei.`, [r`Mesmo a máquina ideal (Carnot) tem $e=1-\frac{T_F}{T_Q}$.`, r`Para $e=1$, precisaria $T_F=0$ K, inatingível.`], r`Não`, {
        takeaway: r`Toda máquina térmica rejeita calor.`,
      }),
    ],
    [
      exm(r`Usina de $1000$ MW com rendimento $35\%$. Calor rejeitado por segundo?`, r`$Q_Q=W/e$.`, [r`Calor consumido: $\frac{1000}{0{,}35}\approx2857$ MW.`, r`Rejeitado: $2857-1000\approx1857$ MW.`], r`$\approx1857$ MW`, {
        takeaway: r`Usinas jogam fora mais energia do que produzem.`,
      }),
      exm(r`Otto com $r=8$ e $\gamma=1{,}4$.`, r`$1-8^{-0{,}4}$.`, [r`$8^{0{,}4}\approx2{,}30$, então $8^{-0{,}4}\approx0{,}435$.`, r`$e=1-0{,}435\approx56{,}5\%$.`], r`$\approx56{,}5\%$`, {
        takeaway: r`Maior taxa de compressão, maior rendimento.`,
      }),
      exm(r`COP máximo de uma geladeira com interior a $-3$ °C e cozinha a $27$ °C.`, r`$\frac{T_F}{T_Q-T_F}$.`, [r`Em kelvin: $T_F=270$ K e $T_Q=300$ K.`, r`$K_C=\frac{270}{30}=9$.`], r`$9$`, {
        takeaway: r`Diferença pequena de temperatura ⟹ COP alto.`,
      }),
      exm(r`Máquina com $30\%$ de rendimento e $1500$ W de potência útil. Calor consumido por segundo?`, r`$P/e$.`, [r`$P_Q=\frac{1500}{0{,}3}=5000$ W.`], r`$5000$ W`, {
        takeaway: r`Rendimento vale para potências também.`,
      }),
      exm(r`Uma bomba de calor entre $0$ °C e $20$ °C (Carnot). Quanto calor entrega por joule de trabalho?`, r`$\frac{T_Q}{T_Q-T_F}$.`, [r`Bomba de calor: o que interessa é o calor entregue no quente, $\frac{Q_Q}{W}=\frac{T_Q}{T_Q-T_F}$.`, r`$\frac{293}{20}\approx14{,}7$.`], r`$\approx14{,}7$ J`, {
        takeaway: r`Bomba de calor entrega mais calor do que gasta de energia.`,
      }),
    ],
    [
      exm(r`Duas máquinas de Carnot em série: $800\to500$ K e $500\to300$ K. Rendimento total?`, r`Igual a uma entre $800$ e $300$.`, [r`A segunda usa todo o calor rejeitado pela primeira; juntas equivalem a uma Carnot entre $800$ K e $300$ K.`, r`$e=1-\frac{300}{800}=62{,}5\%$.`], r`$62{,}5\%$`, {
        pitfalls: [r`Somar os rendimentos.`],
        takeaway: r`Carnots em série = uma Carnot entre os extremos.`,
      }),
      exm(r`Para aumentar o rendimento de Carnot, é melhor subir $T_Q$ em $10$ K ou baixar $T_F$ em $10$ K ($T_Q=500$, $T_F=300$)?`, r`Compare.`, [r`Subir: $1-\frac{300}{510}=41{,}2\%$.`, r`Baixar: $1-\frac{290}{500}=42\%$.`], r`Baixar $T_F$`, {
        takeaway: r`$T_F$ está no numerador: mexer nela pesa mais.`,
      }),
      exm(r`Ciclo: $1$ mol monoatômico, isobárico a $2$ atm de $10$ para $20$ L, isocórico até $1$ atm, isobárico até $10$ L, isocórico de volta. Rendimento?`, r`$W$ = área; $Q_Q$ = calor nas etapas que recebem.`, [r`$W$ = área do retângulo $=1$ atm·$10$ L $=1013$ J.`, r`Recebem calor: o isocórico de volta (de $1$ a $2$ atm a $10$ L): $nC_v\Delta T=\frac32V\Delta p=\frac32\cdot1013=1520$ J; e o isobárico a $2$ atm: $nC_p\Delta T=\frac52p\Delta V=\frac52\cdot2026=5065$ J.`, r`$e=\frac{1013}{1520+5065}$.`], r`$e=\frac{1013}{6585}\approx15{,}4\%$`, {
        takeaway: r`No denominador só entra o calor **recebido**.`,
      }),
      exm(r`Ar-condicionado com COP $3$ retira $9000$ W de uma sala. Potência elétrica e calor jogado fora?`, r`$W=Q_F/K$.`, [r`$P=\frac{9000}{3}=3000$ W.`, r`Lá fora: $9000+3000=12\,000$ W.`], r`$3$ kW e $12$ kW`, {
        takeaway: r`Lado de fora recebe calor retirado + trabalho.`,
      }),
      exm(r`Por que deixar a geladeira aberta não resfria a cozinha?`, r`Balanço de energia.`, [r`O calor retirado de dentro é jogado de volta atrás da geladeira.`, r`Somado ao trabalho do motor, a cozinha recebe mais calor do que perde.`], r`A cozinha até esquenta: recebe $Q_F+W$`, {
        takeaway: r`Geladeira só move calor; o motor ainda soma energia.`,
      }),
    ],
    [
      exm(r`Mostre que o rendimento do ciclo de Carnot com gás ideal é $1-T_F/T_Q$.`, r`Isotermas: $Q=nRT\ln\frac{V_f}{V_i}$; adiabáticas ligam os volumes.`, [r`Isoterma quente ($1\to2$): $Q_Q=nRT_Q\ln\frac{V_2}{V_1}$. Isoterma fria ($3\to4$): $|Q_F|=nRT_F\ln\frac{V_3}{V_4}$.`, r`$TV^{\gamma-1}$ constante nas duas adiabáticas dá $\frac{V_2}{V_1}=\frac{V_3}{V_4}$.`, r`$\frac{|Q_F|}{Q_Q}=\frac{T_F\ln(V_3/V_4)}{T_Q\ln(V_2/V_1)}=\frac{T_F}{T_Q}$.`], r`$e=1-T_F/T_Q$`, {
        takeaway: r`Os logaritmos cancelam graças às adiabáticas.`,
      }),
      exm(r`Motor Diesel ideal: por que pode ter rendimento maior que o Otto na prática?`, r`Taxa de compressão.`, [r`No Otto, a mistura ar+gasolina é comprimida e pode detonar antes da hora se $r$ for alto.`, r`O Diesel comprime só ar e injeta o combustível depois: usa $r$ de $15$ a $22$ contra $8$ a $12$ no Otto.`], r`Trabalha com taxa de compressão bem maior`, {
        takeaway: r`Rendimento sobe com a taxa de compressão.`,
      }),
      exm(r`Uma máquina real entre $600$ e $300$ K com $40\%$ de rendimento. Entropia gerada por joule de calor recebido?`, r`$S_{ger}=\frac{Q_F}{T_F}-\frac{Q_Q}{T_Q}$.`, [r`Por $Q_Q=1$ J: $W=0{,}4$ J e $Q_F=0{,}6$ J.`, r`$S_{ger}=\frac{0{,}6}{300}-\frac1{600}=0{,}002-0{,}00167\approx3{,}3\times10^{-4}$ J/K.`], r`$\approx3{,}3\times10^{-4}$ J/K`, {
        takeaway: r`Máquina real (abaixo de Carnot) gera entropia.`,
      }),
      exm(r`Geladeira de Carnot congela $1$ kg de água a $0$ °C num ambiente a $27$ °C. Trabalho mínimo ($L=334$ kJ/kg)?`, r`$W=Q_F\frac{T_Q-T_F}{T_F}$.`, [r`Precisa tirar $Q_F=334$ kJ a $273$ K.`, r`$W=\frac{Q_F}{K_C}=334\cdot\frac{300-273}{273}\approx33$ kJ.`], r`$\approx33$ kJ`, {
        takeaway: r`Trabalho mínimo = calor / COP de Carnot.`,
      }),
      exm(r`Com qual eficiência máxima uma usina pode usar a diferença de temperatura do oceano ($25$ °C na superfície e $5$ °C no fundo)?`, r`Carnot.`, [r`Em kelvin: $298$ K e $278$ K.`, r`$e_C=1-\frac{278}{298}\approx6{,}7\%$.`], r`$\approx6{,}7\%$`, {
        takeaway: r`Diferença pequena de temperatura ⟹ rendimento baixo.`,
      }),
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
      id: "enunciados",
      title: "Por que as coisas têm direção",
      blocks: [
        {
          type: "text",
          text: r`A primeira lei permitiria um café frio esquentar sozinho tirando calor da mesa. Nunca acontece. A **segunda lei** diz que processos espontâneos têm um sentido, e a grandeza que mede isso é a **entropia**.`,
        },
        {
          type: "list",
          items: [
            r`**Kelvin-Planck:** nenhuma máquina cíclica transforma todo calor em trabalho.`,
            r`**Clausius:** calor não flui sozinho do frio para o quente.`,
            r`Em todo processo num sistema isolado, a entropia total **não diminui**: $\Delta S\ge0$, com igualdade só se reversível.`,
          ],
        },
      ],
    },
    {
      id: "entropia",
      title: "Calculando entropia",
      blocks: [
        {
          type: "formula",
          title: "Variações de entropia",
          text: r`$$\Delta S=\int\frac{dQ_{rev}}{T},\quad \text{fase: }\frac{mL}{T},\quad \text{aquecimento: }mc\ln\frac{T_f}{T_i},\quad \text{gás ideal: }nC_v\ln\frac{T_f}{T_i}+nR\ln\frac{V_f}{V_i}$$`,
        },
        {
          type: "list",
          items: [
            r`**Entropia é função de estado:** para um processo irreversível, invente um caminho **reversível** entre os mesmos estados e calcule por ele.`,
            r`**Reservatório** (temperatura fixa): $\Delta S=\frac{Q}{T}$, com o sinal de $Q$ do ponto de vista dele.`,
            r`**Entropia gerada** = soma de todos os $\Delta S$ (sistema + vizinhança). É zero só se reversível.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** a entropia de um **corpo** pode diminuir (o café esfriando perde entropia). O que não pode diminuir é a entropia **total** de um sistema isolado: a sala ganha mais do que o café perde.`,
        },
        {
          type: "example",
          statement: r`$1$ kg de gelo derrete a $0$ °C ($L=334$ kJ/kg). Variação de entropia?`,
          steps: [r`$\Delta S=\frac{334\,000}{273}$.`],
          answer: r`$\approx1223$ J/K`,
        },
      ],
    },
    {
      id: "estatistica",
      title: "Visão estatística",
      blocks: [
        {
          type: "formula",
          title: "Boltzmann",
          text: r`$$S=k_B\ln\Omega$$ $\Omega$ é o número de microestados compatíveis com o estado macroscópico. Estados desordenados têm muito mais microestados: por isso são os prováveis.`,
        },
        {
          type: "text",
          text: r`A segunda lei não é "proibição": é probabilidade esmagadora. Com $10^{23}$ moléculas, o estado "misturado" tem tantos mais microestados que voltar ao "separado" nunca é observado.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$1000$ J entram reversivelmente a $250$ K. $\Delta S$?`, r`$Q/T$.`, [r`Temperatura constante: $\Delta S=\frac{Q}{T}=\frac{1000}{250}=4$ J/K.`], r`$4$ J/K`, {
        takeaway: r`Temperatura fixa: $\Delta S=Q/T$.`,
      }),
      exm(r`A entropia de um sistema isolado pode diminuir?`, r`Segunda lei.`, [r`Pela segunda lei, $\Delta S\ge0$ para sistema isolado.`], r`Não`, {
        takeaway: r`Isolado: entropia só aumenta ou fica igual.`,
      }),
      exm(r`Num processo adiabático reversível, $\Delta S$?`, r`$dQ=0$.`, [r`$\Delta S=\int\frac{dQ_{rev}}T$ com $dQ=0$ em todo o caminho: zero.`], r`Zero`, {
        takeaway: r`Adiabática reversível = isentrópica.`,
      }),
      exm(r`Unidade de entropia.`, r`$Q/T$.`, [r`Energia dividida por temperatura: J/K.`], r`J/K`, {
        takeaway: r`Entropia: J/K.`,
      }),
      exm(r`O que diz o enunciado de Clausius?`, r`Direção do calor.`, [r`Calor passa espontaneamente do quente para o frio. Para ir ao contrário, é preciso gastar trabalho (geladeira).`], r`Calor não flui sozinho do frio para o quente`, {
        takeaway: r`Geladeira precisa de motor por causa de Clausius.`,
      }),
    ],
    [
      exm(r`$1$ mol de gás ideal dobra o volume isotermicamente. $\Delta S$?`, r`$R\ln2$.`, [r`Isotérmico: $\Delta S=nR\ln\frac{V_f}{V_i}=8{,}31\cdot\ln2\approx5{,}76$ J/K.`], r`$\approx5{,}76$ J/K`, {
        takeaway: r`Mais volume, mais entropia.`,
      }),
      exm(r`$1$ kg de água aquecido de $20$ a $80$ °C. $\Delta S$ ($c=4186$)?`, r`$mc\ln\frac{T_f}{T_i}$.`, [r`A temperatura muda: integre $\frac{mc\,dT}{T}$, que dá $mc\ln\frac{T_f}{T_i}$ (em kelvin).`, r`$4186\ln\frac{353}{293}=4186\cdot0{,}186\approx779$ J/K.`], r`$\approx779$ J/K`, {
        pitfalls: [r`Usar $\frac{Q}{T}$ com uma temperatura só, ou temperaturas em °C.`],
        takeaway: r`Aquecimento: $mc\ln(T_f/T_i)$.`,
      }),
      exm(r`$1000$ J passam de um reservatório a $500$ K para um a $250$ K. $\Delta S$ total?`, r`Some as duas.`, [r`Quente perde: $-\frac{1000}{500}=-2$ J/K. Frio ganha: $+\frac{1000}{250}=+4$ J/K.`, r`Total: $+2$ J/K.`], r`$+2$ J/K`, {
        takeaway: r`Calor do quente para o frio sempre gera entropia.`,
      }),
      exm(r`Vaporização de $1$ kg de água a $100$ °C ($2256$ kJ/kg). $\Delta S$?`, r`$mL/T$.`, [r`Temperatura constante em $373$ K: $\Delta S=\frac{2{,}256\times10^6}{373}\approx6048$ J/K.`], r`$\approx6048$ J/K`, {
        takeaway: r`Líquido → vapor é o maior salto de entropia.`,
      }),
      exm(r`Expansão livre de $1$ mol que dobra o volume. $\Delta S$?`, r`Use um caminho reversível equivalente.`, [r`Não há calor trocado, mas o processo é irreversível: $\frac{Q}{T}$ não serve.`, r`Mesmo estado final de uma isotérmica reversível que dobra o volume: $\Delta S=R\ln2\approx5{,}76$ J/K.`], r`$\approx5{,}76$ J/K`, {
        takeaway: r`Irreversível: calcule por um caminho reversível com os mesmos estados.`,
      }),
    ],
    [
      exm(r`$1$ kg de água a $90$ °C misturado com $1$ kg a $10$ °C. Entropia gerada?`, r`$T_f=50$ °C.`, [r`Massas iguais: $T_f=50$ °C $=323$ K.`, r`Quente: $4186\ln\frac{323}{363}$; fria: $4186\ln\frac{323}{283}$.`, r`$4186(-0{,}1168+0{,}1322)\approx64$ J/K.`], r`$\approx64$ J/K`, {
        takeaway: r`A fria ganha mais entropia do que a quente perde.`,
      }),
      exm(r`Quatro moedas: quantos microestados têm "2 caras"? E "4 caras"?`, r`Combinações.`, [r`Escolher quais $2$ das $4$ são cara: $\binom42=6$.`, r`Todas cara: só $1$ jeito.`], r`$6$ e $1$`, {
        takeaway: r`Estados "misturados" têm mais microestados.`,
      }),
      exm(r`$\Delta S$ ao levar $2$ mol de monoatômico de $(300$ K, $10$ L$)$ a $(600$ K, $20$ L$)$.`, r`$nC_v\ln\frac{T_f}{T_i}+nR\ln\frac{V_f}{V_i}$.`, [r`Parte térmica: $nC_v\ln2=2\cdot12{,}47\cdot0{,}693\approx17{,}3$ J/K.`, r`Parte de volume: $nR\ln2=2\cdot8{,}31\cdot0{,}693\approx11{,}5$ J/K.`], r`$\approx28{,}8$ J/K`, {
        takeaway: r`Gás ideal: some a parte da temperatura e a do volume.`,
      }),
      exm(r`Por que um ovo quebrado não se reconstrói sozinho, se as leis de Newton são reversíveis?`, r`Microestados.`, [r`Há muitíssimos mais microestados "quebrado" do que "inteiro".`, r`Voltar é possível pelas leis de Newton, mas tão improvável que nunca se observa.`], r`É estatisticamente improvável demais`, {
        takeaway: r`A "flecha do tempo" é estatística.`,
      }),
      exm(r`Mostre que uma máquina que violasse Kelvin-Planck, acoplada a uma geladeira, violaria Clausius.`, r`Use o trabalho dela para mover a geladeira.`, [r`A máquina converte $Q$ em $W$ inteiro; a geladeira usa $W$ para levar $Q_F$ do frio ao quente.`, r`Saldo: só calor passando do frio para o quente.`], r`O conjunto transferiria calor do frio ao quente sem trabalho externo`, {
        takeaway: r`Os dois enunciados são equivalentes.`,
      }),
    ],
    [
      exm(r`Entropia de mistura de $1$ mol de $\mathrm{N_2}$ com $1$ mol de $\mathrm{O_2}$ (mesma $T$ e $p$).`, r`Cada um dobra o volume.`, [r`Depois de misturar, cada gás se espalha pelo dobro do volume: $\Delta S=R\ln2$ para cada.`, r`Total: $2R\ln2\approx11{,}5$ J/K.`], r`$\approx11{,}5$ J/K`, {
        takeaway: r`Misturar gases diferentes gera entropia.`,
      }),
      exm(r`Bloco de $1$ kg de cobre ($c=385$) a $400$ K jogado num lago a $300$ K. Entropia total gerada?`, r`Bloco + lago.`, [r`Bloco esfria até $300$ K: $\Delta S=385\ln\frac{300}{400}=385\ln0{,}75\approx-110{,}8$ J/K.`, r`Lago (reservatório) recebe $385\cdot100=38\,500$ J a $300$ K: $+128{,}3$ J/K.`], r`$\approx17{,}5$ J/K`, {
        takeaway: r`Corpo: $mc\ln$; reservatório: $Q/T$.`,
      }),
      exm(r`Gás com $N$ moléculas: probabilidade de todas estarem na metade esquerda da caixa.`, r`Cada uma tem $\frac12$.`, [r`Independentes, cada uma com chance $\frac12$: $\left(\frac12\right)^N$.`, r`Para $N=100$: $\approx8\times10^{-31}$. Para $10^{23}$: impossível na prática.`], r`$2^{-N}$`, {
        takeaway: r`Com muitas moléculas, a improbabilidade vira lei.`,
      }),
      exm(r`Mostre que $S=k_B\ln\Omega$ dá $\Delta S=Nk_B\ln2$ quando $N$ moléculas passam a ocupar o dobro do volume.`, r`Cada molécula tem o dobro de posições.`, [r`Cada molécula tem o dobro de posições possíveis: $\Omega_f=2^N\Omega_i$.`, r`$\Delta S=k_B\ln2^N=Nk_B\ln2$.`], r`$Nk_B\ln2=nR\ln2$, igual ao resultado termodinâmico`, {
        takeaway: r`A visão estatística reproduz a termodinâmica.`,
      }),
      exm(r`Trabalho perdido ao deixar $1000$ J fluírem direto de $600$ K para $300$ K, num ambiente a $300$ K.`, r`$W_{perdido}=T_0S_{ger}$.`, [r`$S_{ger}=\frac{1000}{300}-\frac{1000}{600}\approx1{,}667$ J/K.`, r`$W_{perdido}=T_0S_{ger}=300\cdot1{,}667=500$ J.`], r`$500$ J (o que uma máquina de Carnot teria produzido)`, {
        takeaway: r`Entropia gerada × temperatura ambiente = trabalho desperdiçado.`,
      }),
    ],
  ],
  moreTopics: [],
};
