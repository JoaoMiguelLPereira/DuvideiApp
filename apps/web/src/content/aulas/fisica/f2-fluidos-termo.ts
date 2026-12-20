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
          text: r`Na mecânica de partículas, você acompanha forças aplicadas num ponto específico de um bloco rígido. Num fluido (líquido ou gás), isso não funciona: a água de uma piscina não empurra um único ponto da parede, ela empurra a superfície inteira ao mesmo tempo. Para descrever como massa e força se distribuem no espaço, você precisa de duas grandezas: **densidade** e **pressão**.`,
        },
        {
          type: "intuition",
          title: "Concentração de massa e concentração de força",
          text: r`Pense na **densidade** como "quanta massa cabe em cada pedacinho de espaço" (1 litro de chumbo pesa muito mais que 1 litro de isopor). Já a **pressão** é "quanta força está apertando cada pedacinho de área": um elefante com patas largas pode afundar menos na lama do que uma pessoa de salto fino, porque o salto concentra o peso inteiro numa área minúscula.`,
        },
        {
          type: "formula",
          title: "Definições de densidade e pressão",
          text: r`$$\rho=\frac{m}{V},\qquad p=\frac{F_\perp}{A}$$ em que $\rho$ é a densidade (massa específica), $m$ é a massa, $V$ é o volume, $F_\perp$ é o módulo da força **perpendicular** à superfície e $A$ é a área de contato. No SI, $\rho$ vem em $\text{kg/m}^3$ e $p$ em pascal ($1\text{ Pa}=1\text{ N/m}^2$). Para a água: $\rho = 1000\text{ kg/m}^3 = 1\text{ g/cm}^3$.`,
        },
        {
          type: "compare",
          title: "Conversões que salvam (ou derrubam) na prova",
          left: {
            label: "Conversão certa",
            tone: "good",
            items: [
              r`**Área:** como $1\text{ m}=100\text{ cm}$, ao elevar ao quadrado fica $1\text{ m}^2 = 10^4\text{ cm}^2$, logo $1\text{ cm}^2 = 10^{-4}\text{ m}^2$ e $1\text{ mm}^2 = 10^{-6}\text{ m}^2$.`,
              r`**Volume:** $1\text{ L} = 1\text{ dm}^3 = 10^{-3}\text{ m}^3$ ($1\text{ m}^3 = 1000\text{ L}$).`,
              r`**Densidade:** de $\text{g/cm}^3$ para $\text{kg/m}^3$, multiplique por $1000$ (ex.: $0{,}8\text{ g/cm}^3 = 800\text{ kg/m}^3$).`,
            ],
          },
          right: {
            label: "Armadilha clássica",
            tone: "bad",
            items: [
              r`Trocar $1\text{ cm}^2$ por $10^{-2}\text{ m}^2$ (esqueceu de elevar o $10^{-2}$ ao quadrado!).`,
              r`Dividir por $1000$ ao passar de $\text{g/cm}^3$ para $\text{kg/m}^3$ — pense: $1\text{ m}^3$ tem um milhão de $\text{cm}^3$, então cabe muito mais massa.`,
              r`Usar a força total quando a força está inclinada: na fórmula entra apenas $F_\perp$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Por que o salto fino afunda na grama",
          open: true,
          statement: r`Uma pessoa de $60\text{ kg}$ apoia todo o peso em um único salto fino de área $1\text{ cm}^2$ (use $g=10\text{ m/s}^2$). Qual é a pressão exercida no chão?`,
          understand: r`Queremos $p = F_\perp/A$. A força perpendicular ao chão é o peso $P = mg$, e a área precisa estar em $\text{m}^2$ para sair em pascal.`,
          steps: [
            r`**Calcule a força perpendicular (peso):** $F_\perp = mg = 60 \cdot 10 = 600\text{ N}$.`,
            r`**Converta a área para o SI:** $A = 1\text{ cm}^2 = 1 \cdot (10^{-2}\text{ m})^2 = 10^{-4}\text{ m}^2$.`,
            r`**Divida força por área:** $$p = \frac{600}{10^{-4}} = 600 \cdot 10^4 = 6\times 10^6\text{ Pa}.$$`,
          ],
          answer: r`$6\times 10^6\text{ Pa}$ (cerca de $60\text{ atm}$)`,
          pitfalls: [
            r`Colocar $A = 10^{-2}\text{ m}^2$ daria $6\times 10^4\text{ Pa}$, errando por um fator de $100$.`,
          ],
          takeaway: r`Força moderada dividida por área minúscula gera pressão gigante — é exatamente assim que facas cortam e pregos perfuram.`,
        },
        {
          type: "checkpoint",
          question: r`Um tijolo retangular tem faces de áreas diferentes. Se você o coloca em pé sobre uma face com **metade** da área da face anterior, o que acontece com a força no chão e com a pressão?`,
          options: [
            {
              label: r`A força cai pela metade e a pressão fica igual`,
              feedback: r`A força normal sobre o chão sustenta o peso inteiro do tijolo, que não mudou só porque você o girou.`,
            },
            {
              label: r`A força fica igual e a pressão dobra`,
              correct: true,
              feedback: r`Isso! O peso $F_\perp = mg$ é o mesmo, mas como $p = F_\perp / A$, dividir a área por $2$ multiplica a pressão por $2$.`,
            },
            {
              label: r`A força e a pressão dobram`,
              feedback: r`A pressão realmente dobra porque a área caiu pela metade, mas a massa (e o peso) do tijolo continua exatamente a mesma.`,
            },
          ],
        },
      ],
    },
    {
      id: "atmosfera",
      title: "Pressão atmosférica e unidades",
      blocks: [
        {
          type: "text",
          text: r`Mesmo sem perceber, você vive no fundo de um "oceano" de ar com dezenas de quilômetros de altura. A coluna de ar acima de cada metro quadrado do chão pesa cerca de $10^5\text{ N}$ — equivalente a uma massa de $10$ toneladas! Não somos esmagados porque o fluido em repouso empurra em todas as direções ao mesmo tempo, e os fluidos internos do nosso corpo empurram de volta com a mesma pressão.`,
        },
        {
          type: "formula",
          title: "Unidades e pressão absoluta vs. manométrica",
          text: r`$$1\text{ atm} = 1{,}013\times 10^5\text{ Pa} = 760\text{ mmHg} \approx 10{,}3\text{ m de coluna de água}$$ $$p_{\text{abs}} = p_{\text{atm}} + p_{\text{man}}$$ em que $p_{\text{abs}}$ é a pressão real total (absoluta), $p_{\text{atm}}$ é a pressão atmosférica local e $p_{\text{man}}$ é a **pressão manométrica** (o excesso acima da atmosfera).`,
        },
        {
          type: "compare",
          title: "Pressão absoluta vs. Pressão manométrica",
          left: {
            label: "Pressão manométrica (p_man)",
            tone: "neutral",
            items: [
              r`É a diferença em relação ao ar de fora ($p_{\text{abs}} - p_{\text{atm}}$).`,
              r`Um pneu vazio marca $0$ no calibrador, mesmo estando cheio de ar a $1\text{ atm}$.`,
              r`Útil para saber o esforço nas paredes do recipiente.`,
            ],
          },
          right: {
            label: "Pressão absoluta (p_abs)",
            tone: "good",
            items: [
              r`É a pressão total medida a partir do vácuo perfeito ($0$ no vácuo).`,
              r`Obrigatória na equação dos gases ideais ($pV = nRT$) e em compressões isotérmicas ($p_1V_1 = p_2V_2$).`,
              r`No fundo de um lago, soma a atmosfera com a coluna de água.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "O que realmente empurra uma parede é a diferença de pressão",
          text: r`Num fluido em repouso, a pressão atua igualmente em todas as direções e sempre **perpendicular** às superfícies. Uma janela fechada suporta toneladas de força do ar de fora sem quebrar porque o ar de dentro faz exatamente a mesma força ao contrário. Só surge uma força resultante quando existe **diferença de pressão** ($\Delta p$) entre os dois lados.`,
        },
        {
          type: "warning",
          text: r`Num furacão, se o vento faz a pressão externa cair apenas $5\%$ abaixo da interna, a janela sofre $\Delta p = 0{,}05\times 10^5 = 5000\text{ Pa}$ para fora. Em $2\text{ m}^2$ de vidro, isso já dá $10\,000\text{ N}$ (cerca de $1$ tonelada-força)!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calibrador de pneu e força da atmosfera",
          open: true,
          statement: r`Um calibrador marca $2{,}0\text{ atm}$ de pressão manométrica num pneu, ao nível do mar ($p_{\text{atm}} = 1{,}0\text{ atm} = 1{,}0\times 10^5\text{ Pa}$). Qual é a pressão absoluta dentro do pneu? E qual força resultante o ar de dentro exerce numa válvula circular de área $0{,}5\text{ cm}^2$ que dá para o exterior?`,
          understand: r`O calibrador mede apenas o quanto a pressão interna passa da atmosférica. Para a pressão absoluta, somamos $p_{\text{atm}}$; para a força resultante na válvula, usamos a diferença $\Delta p = p_{\text{abs}} - p_{\text{atm}} = p_{\text{man}}$.`,
          steps: [
            r`**Calcule a pressão absoluta:** $$p_{\text{abs}} = p_{\text{atm}} + p_{\text{man}} = 1{,}0 + 2{,}0 = 3{,}0\text{ atm} = 3{,}0\times 10^5\text{ Pa}.$$`,
            r`**Identifique a diferença de pressão na válvula:** por dentro empurra $3{,}0\text{ atm}$ e por fora o ar empurra $1{,}0\text{ atm}$, logo $\Delta p = 2{,}0\text{ atm} = 2{,}0\times 10^5\text{ Pa}$.`,
            r`**Converta a área e ache a força:** $A = 0{,}5\text{ cm}^2 = 0{,}5\times 10^{-4}\text{ m}^2$. Portanto, $$F = \Delta p \cdot A = (2{,}0\times 10^5)\cdot(0{,}5\times 10^{-4}) = 10\text{ N}.$$`,
          ],
          answer: r`$p_{\text{abs}} = 3{,}0\text{ atm}$ ($3{,}0\times 10^5\text{ Pa}$); força resultante de $10\text{ N}$ para fora`,
          takeaway: r`Use $p_{\text{abs}}$ em leis de gases; use $\Delta p$ para calcular a força líquida numa parede entre dois meios.`,
        },
        {
          type: "checkpoint",
          question: r`Quando você toma suco de canudinho, o que faz o líquido subir até a sua boca?`,
          options: [
            {
              label: r`O vácuo "puxa" o líquido para cima por atração`,
              feedback: r`Vácuo é ausência de matéria — ele não tem como puxar nada! O líquido sobe porque há uma diferença de pressão.`,
            },
            {
              label: r`Você reduz a pressão dentro do canudo, e a pressão atmosférica fora empurra o líquido para cima`,
              correct: true,
              feedback: r`Exato! Ao sugar, você baixa a pressão no topo do canudo; a atmosfera, empurrando a superfície do copo a $1\text{ atm}$, força o líquido para cima (até o limite máximo de $\approx 10{,}3\text{ m}$ de água).`,
            },
          ],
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
          text: r`Quando você mergulha fundo numa piscina, o ouvido começa a doer quase na hora. O motivo é simples: quanto mais fundo você vai, maior é a coluna de água acima de você sendo sustentada pelo fluido embaixo. Esse peso extra por unidade de área faz a pressão crescer linearmente com a profundidade.`,
        },
        {
          type: "intuition",
          title: "Por que a largura da piscina não muda a pressão",
          text: r`Imagine uma coluna cilíndrica vertical de água de área $A$ e altura $h$ em repouso. O peso dela é $mg = (\rho A h)g$. Dividindo pela área $A$ da base, a área corta e sobra $\rho g h$. Por isso a pressão depende apenas da **profundidade vertical $h$** e da densidade $\rho$, nunca do formato ou da largura do recipiente (o chamado paradoxo hidrostático).`,
        },
        {
          type: "formula",
          title: "Lei de Stevin",
          text: r`$$p = p_0 + \rho g h$$ em que $p_0$ é a pressão na superfície livre (em geral $p_{\text{atm}}$), $\rho$ é a densidade do líquido (constante), $g$ é a gravidade e $h$ é a profundidade vertical medida **de cima para baixo**. Na água, cada $10\text{ m}$ de profundidade somam cerca de $1\text{ atm}$.`,
        },
        {
          type: "recipe",
          title: "Como resolver tubos em U e vasos comunicantes",
          steps: [
            r`Escolha uma **linha horizontal de referência** no nível da interface (separação) entre os dois líquidos, de modo que os dois pontos estejam no **mesmo líquido contínuo**.`,
            r`Pelo princípio dos vasos comunicantes, pontos na mesma altura de um mesmo líquido em repouso têm **pressão igual** ($p_{\text{esq}} = p_{\text{dir}}$).`,
            r`Escreva $p_0 + \rho_1 g h_1 = p_0 + \rho_2 g h_2$; se os dois ramos estiverem abertos para o ar, $p_0$ e $g$ cancelam, sobrando $\rho_1 h_1 = \rho_2 h_2$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Tubo em U com água e óleo",
          open: true,
          statement: r`Um tubo em U aberto nas duas extremidades contém água ($\rho_a = 1000\text{ kg/m}^3$). Em um dos ramos, despeja-se óleo ($\rho_o = 800\text{ kg/m}^3$) até formar uma coluna de $10\text{ cm}$. Qual é a altura da coluna de água acima da interface óleo–água no outro ramo?`,
          understand: r`Os dois ramos estão abertos para a atmosfera ($p_0$). Escolhemos a linha horizontal na interface entre o óleo e a água: a partir dali para baixo, só há água contínua ligando os dois lados.`,
          steps: [
            r`**Iguale as pressões no nível da interface:** do lado esquerdo há ar + $10\text{ cm}$ de óleo; do lado direito há ar + altura $h_a$ de água: $$p_0 + \rho_o g h_o = p_0 + \rho_a g h_a.$$`,
            r`**Simplifique $p_0$ e $g$:** $$\rho_o h_o = \rho_a h_a.$$`,
            r`**Substitua os valores** (como temos $h_o$ e $h_a$ dos dois lados, podemos deixar ambos em centímetros): $$800 \cdot 10 = 1000 \cdot h_a \implies h_a = \frac{8000}{1000} = 8\text{ cm}.$$`,
          ],
          answer: r`$8\text{ cm}$ de água (o óleo fica $2\text{ cm}$ mais alto que a água)`,
          pitfalls: [
            r`Igualar as alturas no topo das colunas em vez da interface: em equilíbrio, o líquido menos denso precisa de uma coluna mais alta para dar a mesma pressão.`,
          ],
          takeaway: r`Em tubos em U: trace o nível na interface mais baixa entre os líquidos e iguale $\rho_1 h_1 = \rho_2 h_2$.`,
        },
        {
          type: "checkpoint",
          question: r`Dois vasos de formatos diferentes (um cone estreito e um cilindro largo) contêm água até a mesma altura $h = 2\text{ m}$. Em qual fundo a pressão da água é maior?`,
          options: [
            {
              label: r`No cilindro largo, porque tem maior volume e maior peso de água`,
              feedback: r`O peso total é maior, mas se distribui por uma área de fundo também maior. Além disso, paredes inclinadas sustentam parte do peso.`,
            },
            {
              label: r`É exatamente igual nos dois fundos`,
              correct: true,
              feedback: r`Perfeito! Pela Lei de Stevin ($p = p_0 + \rho gh$), a pressão só depende da densidade, de $g$ e da profundidade vertical $h$.`,
            },
            {
              label: r`No cone estreito, porque a água fica mais comprimida`,
              feedback: r`Líquidos são praticamente incompressíveis; a pressão hidrostática depende apenas da altura da coluna vertical acima do ponto.`,
            },
          ],
        },
      ],
    },
    {
      id: "pascal",
      title: "Pascal e a prensa hidráulica",
      blocks: [
        {
          type: "text",
          text: r`Se um líquido está confinado num recipiente fechado e você aperta um ponto dele (por exemplo, empurrando um êmbolo), o líquido não "guarda" esse aperto num canto só: o acréscimo de pressão $\Delta p$ chega integralmente a todos os pontos do fluido e às paredes.`,
        },
        {
          type: "formula",
          title: "Princípio de Pascal e prensa hidráulica",
          text: r`$$\Delta p_1 = \Delta p_2 \implies \frac{F_1}{A_1} = \frac{F_2}{A_2},\qquad A_1 d_1 = A_2 d_2 \implies F_1 d_1 = F_2 d_2$$ em que $F_1, A_1, d_1$ são força, área e deslocamento no pistão menor, e $F_2, A_2, d_2$ no pistão maior.`,
        },
        {
          type: "intuition",
          title: "A prensa hidráulica não cria energia do nada",
          text: r`A prensa funciona como uma alavanca feita de líquido: se o pistão grande tem $50$ vezes a área do pequeno, sua força é multiplicada por $50$. O preço a pagar é o **deslocamento**: o volume de óleo empurrado de um lado ($A_1 d_1$) é o mesmo que entra no outro ($A_2 d_2$), então você precisa empurrar o pistão pequeno $50\text{ cm}$ para o carro subir apenas $1\text{ cm}$. O trabalho $F \cdot d$ é idêntico!`,
        },
        {
          type: "warning",
          text: r`A fórmula $F_1/A_1 = F_2/A_2$ vale diretamente quando os dois pistões estão na **mesma altura**. Se houver um desnível $h$ entre eles, lembre de somar o termo de Stevin $\rho g h$ do lado mais baixo.`,
        },
      ],
    },
    {
      id: "empuxo",
      title: "Empuxo",
      blocks: [
        {
          type: "text",
          text: r`Todo mundo já notou que fica muito mais fácil levantar alguém dentro da piscina do que fora dela. Por quê? Pela Lei de Stevin, a água embaixo do corpo está mais funda do que a água em cima dele, então empurra para cima com mais força do que empurra para baixo. Essa força resultante vertical para cima é o **empuxo**.`,
        },
        {
          type: "formula",
          title: "Princípio de Arquimedes",
          text: r`$$E = \rho_{\text{fluido}}\,V_{\text{sub}}\,g,\qquad P_{\text{ap}} = P - E$$ para um corpo **flutuando** em equilíbrio ($E = P$): $$\frac{V_{\text{sub}}}{V} = \frac{\rho_{\text{corpo}}}{\rho_{\text{fluido}}}$$ em que $\rho_{\text{fluido}}$ é a densidade do fluido, $V_{\text{sub}}$ é apenas o volume **submerso** do corpo e $P_{\text{ap}}$ é o peso aparente (leitura da balança dentro do fluido).`,
        },
        {
          type: "compare",
          title: "Os dois erros mais comuns em empuxo",
          left: {
            label: "O que entra na fórmula de E",
            tone: "good",
            items: [
              r`**Densidade do FLUIDO** ($\rho_{\text{fluido}}$), porque o empuxo é o peso do fluido deslocado.`,
              r`**Volume SUBMERSO** ($V_{\text{sub}}$): se só metade está na água, só metade desloca água.`,
              r`Corpo flutuando parado: $E = P_{\text{corpo}}$ diretamente!`,
            ],
          },
          right: {
            label: "Não caia nisso",
            tone: "bad",
            items: [
              r`Usar a densidade do **corpo** na fórmula $E = \rho V g$ (ela só entra quando você calcula o peso $P = \rho_{\text{corpo}} V g$).`,
              r`Achar que um navio de aço afunda porque $\rho_{\text{aço}} > \rho_{\text{água}}$: o casco é oco, então a densidade **média** do conjunto é menor que a da água.`,
              r`Confundir flutuando com totalmente imerso: se afundou até o fundo, $V_{\text{sub}} = V$ e $E < P$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Madeira flutuando e carga para afundar",
          open: true,
          statement: r`Um bloco homogêneo de madeira ($\rho_m = 600\text{ kg/m}^3$) com volume total $V = 0{,}1\text{ m}^3$ flutua em equilíbrio na água ($\rho_a = 1000\text{ kg/m}^3$, $g = 10\text{ m/s}^2$). (a) Que fração do volume fica submersa? (b) Que massa máxima podemos colocar em cima dele sem que a água cubra o topo?`,
          understand: r`Em (a), o bloco flutua sozinho, então o empuxo equilibra apenas o peso da madeira. Em (b), queremos que o bloco fique $100\%$ submerso ($V_{\text{sub}} = V$) exatamente na iminência de afundar: o empuxo máximo iguala o peso da madeira mais o peso extra.`,
          steps: [
            r`**Item (a) — Fração submersa:** iguale $E = P$: $$\rho_a V_{\text{sub}} g = \rho_m V g \implies \frac{V_{\text{sub}}}{V} = \frac{\rho_m}{\rho_a} = \frac{600}{1000} = 0{,}60 = 60\%.$$`,
            r`**Item (b) — Empuxo máximo (bloco inteiro submerso):** $$E_{\text{máx}} = \rho_a V g = 1000 \cdot 0{,}1 \cdot 10 = 1000\text{ N}.$$`,
            r`**Peso do bloco:** $m_b = \rho_m V = 600 \cdot 0{,}1 = 60\text{ kg}$, logo $P_b = 60 \cdot 10 = 600\text{ N}$.`,
            r`**Equilibre com a massa extra $m$:** $E_{\text{máx}} = P_b + mg \implies 1000 = 600 + 10m \implies m = 40\text{ kg}$.`,
          ],
          answer: r`$60\%$ submerso; massa máxima de $40\text{ kg}$ em cima`,
          takeaway: r`Quando um corpo flutua, a fração submersa é $\rho_{\text{corpo}}/\rho_{\text{fluido}}$. O empuxo "de reserva" para carregar peso extra vem da fração que ainda está fora d'água.`,
        },
        {
          type: "checkpoint",
          question: r`Duas esferas de mesmo volume ($V = 1\text{ L}$), uma de ferro e outra de alumínio, são totalmente submersas na água (presas por fios). Qual delas sofre maior empuxo?`,
          options: [
            {
              label: r`A de ferro, porque é mais pesada`,
              feedback: r`O peso depende da densidade da esfera, mas o empuxo é o peso da **água deslocada** ($E = \rho_{\text{água}} V_{\text{sub}} g$).`,
            },
            {
              label: r`A de alumínio, porque afunda mais devagar`,
              feedback: r`Estando ambas totalmente submersas e com o mesmo volume $V$, ambas deslocam exatamente $1\text{ L}$ de água.`,
            },
            {
              label: r`As duas sofrem exatamente o mesmo empuxo`,
              correct: true,
              feedback: r`Correto! Como $E = \rho_{\text{fluido}} V_{\text{sub}} g$ e ambas têm o mesmo volume submerso no mesmo fluido, o empuxo é idêntico ($10\text{ N}$).`,
            },
          ],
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
          text: r`Saindo da água parada (hidrostática) para a água em movimento (hidrodinâmica), o primeiro princípio é pura conservação de massa: se você aperta a ponta de uma mangueira, a água sai muito mais rápido. Como um líquido incompressível não pode se amontoar nem desaparecer no meio do cano, o mesmo volume que entra por segundo numa ponta precisa sair na outra.`,
        },
        {
          type: "formula",
          title: "Vazão volumétrica e equação da continuidade",
          text: r`$$Q = \frac{\Delta V}{\Delta t} = A v,\qquad A_1 v_1 = A_2 v_2$$ em que $Q$ é a vazão ($\text{m}^3/\text{s}$), $A$ é a área da seção transversal do tubo e $v$ é a velocidade do escoamento. Para fluido incompressível sem vazamentos: **tubo mais estreito $\implies$ velocidade maior**.`,
        },
        {
          type: "warning",
          text: r`**Armadilha do diâmetro:** em canos circulares, $A = \pi r^2 = \frac{\pi d^2}{4}$, então a área varia com o **quadrado** do raio ou do diâmetro! Se o diâmetro cai pela metade ($d_2 = d_1/2$), a área cai por $4$, logo a velocidade fica **$4$ vezes maior** (não apenas $2$ vezes).`,
        },
        {
          type: "checkpoint",
          question: r`A água escoa por um cano cujo raio interno cai para $1/3$ do valor inicial. O que acontece com a velocidade da água?`,
          options: [
            {
              label: r`Fica $3$ vezes maior`,
              feedback: r`Você usou o raio diretamente, mas na continuidade entra a **área** ($A = \pi r^2$), não o raio.`,
            },
            {
              label: r`Fica $9$ vezes maior`,
              correct: true,
              feedback: r`Exato! Reduzir o raio a $1/3$ reduz a área a $(1/3)^2 = 1/9$; pela continuidade ($A_1 v_1 = A_2 v_2$), a velocidade multiplica por $9$.`,
            },
            {
              label: r`Cai para $1/9$ do valor inicial`,
              feedback: r`É o inverso: passagem mais estreita obriga o fluido a acelerar para manter a vazão constante.`,
            },
          ],
        },
      ],
    },
    {
      id: "bernoulli",
      title: "Equação de Bernoulli",
      blocks: [
        {
          type: "text",
          text: r`A **Equação de Bernoulli** não é uma lei nova da natureza — ela é simplesmente a **conservação da energia mecânica** aplicada a um pequeno volume de fluido ideal (sem atrito viscoso, incompressível e em escoamento estacionário) ao longo de uma linha de corrente.`,
        },
        {
          type: "intuition",
          title: "Três contas de energia por unidade de volume",
          text: r`Olhe para os três termos de Bernoulli como três formas de energia em cada metro cúbico de fluido: $p$ é a energia de pressão (o trabalho do fluido vizinho empurrando), $\frac{1}{2}\rho v^2$ é a energia cinética e $\rho g y$ é a energia potencial gravitacional. Como a soma é constante, se o fluido acelera (ganha $\frac{1}{2}\rho v^2$) na mesma altura, esse ganho tem que sair de algum lugar — então a pressão $p$ cai!`,
        },
        {
          type: "formula",
          title: "Equação de Bernoulli",
          text: r`$$p_1 + \tfrac{1}{2}\rho v_1^2 + \rho g y_1 = p_2 + \tfrac{1}{2}\rho v_2^2 + \rho g y_2$$ em que $\rho$ é a densidade do fluido, $p$ a pressão absoluta, $v$ a velocidade e $y$ a altura em relação a um referencial horizontal comum.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 3 passos para problemas de Bernoulli",
          steps: [
            r`**Escolha dois pontos estratégicos** na mesma linha de corrente onde você conhece (ou quer) $p$, $v$ e $y$. Dica: na superfície de um tanque largo aberto, $p = p_{\text{atm}}$ e $v \approx 0$; num jato livre no ar, $p = p_{\text{atm}}$.`,
            r`**Use a continuidade** ($A_1 v_1 = A_2 v_2$) para relacionar $v_1$ e $v_2$ caso as áreas sejam diferentes.`,
            r`**Aplique Bernoulli** cortando termos iguais (se $y_1 = y_2$, corta $\rho g y$; se $p_1 = p_2 = p_{\text{atm}}$, corta $p$) e isole a incógnita.`,
          ],
        },
        {
          type: "compare",
          title: "Aplicações clássicas (e a inversão que confunde todo mundo)",
          left: {
            label: "O que realmente acontece",
            tone: "good",
            items: [
              r`**Mesma altura:** onde o fluido corre **mais rápido**, a pressão é **menor** (efeito Venturi).`,
              r`**Teorema de Torricelli:** furo a uma profundidade $h$ abaixo da superfície livre dá $v = \sqrt{2gh}$ (mesma velocidade de queda livre).`,
              r`**Sustentação / Telhado no vendaval:** ar passando rápido por cima tem pressão menor que o ar parado por baixo — a força resultante aponta para cima.`,
            ],
          },
          right: {
            label: "Mito intuitivo errado",
            tone: "bad",
            items: [
              r`Achar que "água rápida faz mais pressão nas paredes do cano": essa é a pressão dinâmica de impacto frontal, não a pressão estática $p$ da equação de Bernoulli!`,
              r`Esquecer de converter $\text{cm}^2$ ou usar pressão manométrica quando um lado está aberto para a atmosfera ($p_{\text{atm}}$ não cancela se o outro lado for fechado).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Efeito Venturi na prática",
          open: true,
          statement: r`Água ($\rho = 1000\text{ kg/m}^3$) escoa na horizontal a $v_1 = 2\text{ m/s}$ por um cano de área $A_1 = 4\text{ cm}^2$, que se estreita para $A_2 = 1\text{ cm}^2$. Qual é a nova velocidade $v_2$ e de quanto cai a pressão do trecho largo para o estreito?`,
          understand: r`Como o cano é horizontal, $y_1 = y_2$ e o termo $\rho g y$ desaparece. Primeiro usamos a continuidade para descobrir $v_2$, depois usamos Bernoulli para achar $p_1 - p_2$.`,
          steps: [
            r`**Ache $v_2$ pela continuidade:** $$A_1 v_1 = A_2 v_2 \implies 4 \cdot 2 = 1 \cdot v_2 \implies v_2 = 8\text{ m/s}.$$`,
            r`**Escreva Bernoulli sem o termo de altura ($y_1 = y_2$):** $$p_1 + \tfrac{1}{2}\rho v_1^2 = p_2 + \tfrac{1}{2}\rho v_2^2.$$`,
            r`**Isole a queda de pressão $p_1 - p_2$:** $$p_1 - p_2 = \tfrac{1}{2}\rho(v_2^2 - v_1^2) = \tfrac{1}{2}\cdot 1000\cdot(8^2 - 2^2) = 500\cdot(64 - 4) = 30\,000\text{ Pa}.$$`,
          ],
          answer: r`$v_2 = 8\text{ m/s}$; a pressão cai $30\text{ kPa}$`,
          pitfalls: [
            r`Calcular $(v_2 - v_1)^2$ em vez de $(v_2^2 - v_1^2)$ — cuidado: $8^2 - 2^2 = 60$, enquanto $(8-2)^2 = 36$!`,
          ],
          takeaway: r`Na horizontal, $\Delta p = \frac{1}{2}\rho(v_2^2 - v_1^2)$: a pressão sempre cai onde o tubo afina.`,
        },
        {
          type: "checkpoint",
          question: r`Um tanque largo aberto no topo tem água até uma altura de $5\text{ m}$ acima de um pequeno furo na lateral ($g = 10\text{ m/s}^2$). Qual é a velocidade do jato que sai pelo furo?`,
          options: [
            {
              label: r`$5\text{ m/s}$`,
              feedback: r`Faltou multiplicar por $2$ e tirar a raiz: da conservação de energia vem $\frac{1}{2}\rho v^2 = \rho g h$.`,
            },
            {
              label: r`$10\text{ m/s}$`,
              correct: true,
              feedback: r`Isso! Tanto o topo quanto o jato estão a $p_{\text{atm}}$ e o topo desce quase parado ($v_1 \approx 0$), dando $v = \sqrt{2gh} = \sqrt{2\cdot 10\cdot 5} = 10\text{ m/s}$.`,
            },
            {
              label: r`$100\text{ m/s}$`,
              feedback: r`Você calculou $v^2 = 2gh = 100$, mas esqueceu de extrair a raiz quadrada!`,
            },
          ],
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
          text: r`Antes de falar de calor ou energia, você precisa saber o que um termômetro realmente mede. Quando você encosta dois corpos em temperaturas diferentes, eles trocam energia até pararem no mesmo estado térmico — o **equilíbrio térmico**. A **Lei Zero da Termodinâmica** garante que, se A e B estão em equilíbrio térmico com um terceiro corpo C (o termômetro), então A e B estão na mesma temperatura.`,
        },
        {
          type: "intuition",
          title: "Por que existem escalas diferentes (e por que Kelvin é especial)",
          text: r`Celsius e Fahrenheit são escalas históricas baseadas em escolhas arbitrárias: na Celsius, $0$ e $100$ são gelo e água fervendo; na Fahrenheit, $32$ e $212$. Já o **Kelvin** parte do único zero que a natureza impõe: o **zero absoluto** ($-273{,}15\text{ °C}$), onde a agitação térmica é mínima. Por isso, sempre que uma fórmula multiplica ou divide pela temperatura (como $pV=nRT$ ou radiação $T^4$), **tem que ser em kelvin**.`,
        },
        {
          type: "formula",
          title: "Conversões de temperatura e de variações",
          text: r`$$T_K = T_C + 273{,}15,\qquad \frac{T_C}{5} = \frac{T_F - 32}{9}$$ Para **variações** de temperatura ($\Delta T$): $$\Delta T_K = \Delta T_C,\qquad \Delta T_F = 1{,}8\,\Delta T_C$$ e para qualquer escala linear arbitrária $X$ entre os pontos de gelo e vapor: $$\frac{X - X_{\text{gelo}}}{X_{\text{vapor}} - X_{\text{gelo}}} = \frac{T_C - 0}{100 - 0}.$$`,
        },
        {
          type: "compare",
          title: "Converter uma temperatura vs. Converter uma variação (ΔT)",
          left: {
            label: "Temperatura fixa (leitura no termômetro)",
            tone: "neutral",
            items: [
              r`Use o deslocamento ($+273{,}15$ ou $-32$): $T_C = \frac{5}{9}(T_F - 32)$.`,
              r`Exemplo: $20\text{ °C}$ corresponde a $293{,}15\text{ K}$ e $68\text{ °F}$.`,
            ],
          },
          right: {
            label: "Variação ΔT (quanto esquentou ou esfriou)",
            tone: "good",
            items: [
              r`**NUNCA** some $273$ nem subtraia $32$! As constantes cancelam na subtração $T_f - T_i$.`,
              r`Subir $10\text{ °C}$ é subir exatamente $10\text{ K}$, ou $1{,}8\cdot 10 = 18\text{ °F}$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Termômetro com escala arbitrária",
          open: true,
          statement: r`Um termômetro desregulado (escala $X$) marca $10\text{ °X}$ no ponto de fusão do gelo e $60\text{ °X}$ no ponto de ebulição da água (ao nível do mar). Qual é a leitura correspondente a $40\text{ °C}$?`,
          understand: r`Como todas as escalas termométricas usuais variam linearmente com a grandeza física medida, a fração do intervalo entre gelo e vapor é a mesma em qualquer escala.`,
          steps: [
            r`**Monte a proporção entre os dois intervalos:** $$\frac{X - X_{\text{gelo}}}{X_{\text{vapor}} - X_{\text{gelo}}} = \frac{T_C - 0}{100 - 0}.$$`,
            r`**Substitua os pontos fixos ($10$ e $60$) e $T_C = 40$:** $$\frac{X - 10}{60 - 10} = \frac{40}{100} \implies \frac{X - 10}{50} = 0{,}4.$$`,
            r`**Isole $X$:** $X - 10 = 50 \cdot 0{,}4 = 20 \implies X = 30\text{ °X}$.`,
          ],
          answer: r`$30\text{ °X}$`,
          takeaway: r`Não precisa decorar fórmula para escala inventada na prova: basta fazer regra de três entre $(T - T_{\text{gelo}})$ e $(T_{\text{vapor}} - T_{\text{gelo}})$.`,
        },
        {
          type: "checkpoint",
          question: r`Um forno aquece uma peça de $25\text{ °C}$ até $125\text{ °C}$. Qual foi a variação de temperatura $\Delta T$ em kelvin e em graus Fahrenheit?`,
          options: [
            {
              label: r`$373\text{ K}$ e $212\text{ °F}$`,
              feedback: r`Você somou $273$ e $32$ na variação! Lembre que $\Delta T = T_f - T_i$: o termo constante some quando subtraímos.`,
            },
            {
              label: r`$100\text{ K}$ e $180\text{ °F}$`,
              correct: true,
              feedback: r`Exato! $\Delta T_C = 125 - 25 = 100\text{ °C}$. Como o grau Kelvin tem o mesmo tamanho do Celsius, $\Delta T_K = 100\text{ K}$; em Fahrenheit, $\Delta T_F = 1{,}8 \cdot 100 = 180\text{ °F}$.`,
            },
            {
              label: r`$100\text{ K}$ e $212\text{ °F}$`,
              feedback: r`Em kelvin está certo ($100\text{ K}$), mas em Fahrenheit você somou $+32$ sem necessidade numa variação.`,
            },
          ],
        },
      ],
    },
    {
      id: "dilatacao",
      title: "Dilatação",
      blocks: [
        {
          type: "text",
          text: r`Quando um sólido ou líquido esquenta, seus átomos vibram com maior amplitude ao redor das posições de equilíbrio. Como a força que os mantém ligados é assimétrica (é mais difícil comprimir dois átomos do que afastá-los), a distância média entre eles aumenta — e o corpo inteiro cresce em todas as direções.`,
        },
        {
          type: "intuition",
          title: "Por que um furo numa chapa AUMENTA quando esquenta",
          text: r`Muita gente acha que o metal em volta vai "inchar para dentro" e fechar o furo. Pense no oposto: imagine que você desenhou um círculo de tinta numa chapa maciça e aqueceu a chapa. Todos os átomos se afastam uns dos outros na mesma proporção, como se você desse um **zoom fotográfico** na peça inteira! Logo, a circunferência do círculo cresce exatamente igual se você recortar o miolo fora — o furo dilata como se fosse feito do material da chapa.`,
        },
        {
          type: "formula",
          title: "Dilatação linear, superficial e volumétrica",
          text: r`$$\Delta L = \alpha L_0 \Delta T,\qquad \Delta A = \gamma A_0 \Delta T\ (\gamma = 2\alpha),\qquad \Delta V = \beta V_0 \Delta T\ (\beta = 3\alpha)$$ em que $L_0, A_0, V_0$ são comprimento, área e volume iniciais, $\Delta T$ é a variação de temperatura (em °C ou K, tanto faz!) e $\alpha$ é o coeficiente de dilatação linear (em $\text{°C}^{-1}$).`,
        },
        {
          type: "list",
          items: [
            r`**Dilatação aparente de líquidos:** ao aquecer um copo cheio de líquido, os dois crescem. O volume que transborda é só a diferença: $\Delta V_{\text{ap}} = (\beta_{\text{líq}} - \beta_{\text{rec}}) V_0 \Delta T$.`,
            r`**Anomalia da água:** entre $0\text{ °C}$ e $4\text{ °C}$, a água **contrai** ao aquecer (densidade máxima a $4\text{ °C}$). Por isso o gelo flutua e lagos congelam de cima para baixo, protegendo a vida aquática.`,
            r`**Tensão térmica:** se uma barra de módulo de Young $E$ for impedida de dilatar entre duas paredes rígidas, surge uma tensão de compressão $\sigma = E \alpha \Delta T$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Trilho de aço no sol",
          open: true,
          statement: r`Um trilho de aço ($\alpha = 1{,}2\times 10^{-5}\text{ °C}^{-1}$) tem comprimento $L_0 = 10\text{ m}$ às $6\text{ h}$ da manhã ($10\text{ °C}$). Ao meio-dia, chega a $40\text{ °C}$. Quanto o trilho aumenta de comprimento?`,
          understand: r`Trata-se de dilatação linear direta. Basta achar $\Delta T$ e multiplicar $\alpha \cdot L_0 \cdot \Delta T$; a unidade final de $\Delta L$ será a mesma de $L_0$.`,
          steps: [
            r`**Calcule a variação de temperatura:** $\Delta T = 40 - 10 = 30\text{ °C}$.`,
            r`**Aplique $\Delta L = \alpha L_0 \Delta T$:** $$\Delta L = (1{,}2\times 10^{-5}) \cdot 10 \cdot 30 = 360\times 10^{-5} = 3{,}6\times 10^{-3}\text{ m}.$$`,
            r`**Converta para milímetros** para visualizar melhor: $3{,}6\times 10^{-3}\text{ m} = 3{,}6\text{ mm}$.`,
          ],
          answer: r`$3{,}6\text{ mm}$`,
          takeaway: r`Parece pouco em $10\text{ m}$, mas em $1\text{ km}$ de trilho são $36\text{ cm}$ — por isso pontes e trilhos precisam de juntas de dilatação.`,
        },
        {
          type: "checkpoint",
          question: r`Uma lâmina bimetálica é feita colando uma tira de latão ($\alpha = 1{,}9\times 10^{-5}\text{ °C}^{-1}$) sobre uma tira de aço ($\alpha = 1{,}2\times 10^{-5}\text{ °C}^{-1}$) de mesmo comprimento. Ao aquecer o conjunto, para que lado a lâmina se curva?`,
          options: [
            {
              label: r`Para o lado do latão, pois ele dilata mais e puxa a lâmina`,
              feedback: r`Pense numa pista de corrida curva: quem percorre a raia **de fora** anda uma distância maior! Como o latão fica mais comprido, ele precisa ficar por fora da curva.`,
            },
            {
              label: r`Para o lado do aço (menor α), ficando o latão do lado externo da curva`,
              correct: true,
              feedback: r`Exato! Como o latão dilata mais, ele ocupa o arco externo (maior raio) e empurra a lâmina curvando-a para o lado do aço.`,
            },
          ],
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
          text: r`Na linguagem do dia a dia falamos "que calor faz hoje" ou "esse casaco guarda calor", mas em Física **calor** não é algo que um corpo *possui* — é **energia em trânsito** espontâneo de um corpo mais quente para um mais frio por causa da diferença de temperatura. O que fica guardado dentro do corpo é sua **energia interna**.`,
        },
        {
          type: "intuition",
          title: "Por que a temperatura trava durante a mudança de fase",
          text: r`Quando você aquece gelo a $-10\text{ °C}$, a energia que entra acelera as moléculas até chegar a $0\text{ °C}$. A partir daí, mesmo com a chama acesa, o termômetro estaciona em $0\text{ °C}$ até o último pedaço derreter: toda a energia está sendo gasta para quebrar as ligações rígidas do cristal sólido (**calor latente**), sem aumentar a agitação cinética média (**calor sensível**).`,
        },
        {
          type: "formula",
          title: "Calor sensível e calor latente",
          text: r`$$Q_{\text{sensível}} = m c \Delta T,\qquad Q_{\text{latente}} = \pm m L$$ em que $m$ é a massa, $c$ é o **calor específico** do material, $\Delta T = T_f - T_i$ e $L$ é o calor latente de mudança de fase ($+$ para fundir/vaporizar, $-$ para solidificar/condensar). Para a água: $c_{\text{água}} = 1\text{ cal/(g}\cdot\text{°C)} = 4186\text{ J/(kg}\cdot\text{K)}$, $c_{\text{gelo}} = 0{,}5\text{ cal/(g}\cdot\text{°C)}$, $L_f = 80\text{ cal/g}$ e $L_v = 540\text{ cal/g}$.`,
        },
        {
          type: "recipe",
          title: "Como resolver misturas e equilíbrio térmico sem errar sinal",
          steps: [
            r`Num sistema termicamente isolado (calorímetro ideal), toda energia cedida é absorvida: escreva sempre $\sum Q = 0$ com $\Delta T = T_f - T_i$ em todos os termos (os sinais $+$ e $-$ saem automaticamente!).`,
            r`**Atenção se houver gelo ou vapor:** nunca suponha de cara que tudo derreteu. Calcule primeiro quanto calor é preciso para derreter todo o gelo ($Q_{\text{nec}} = m_{\text{gelo}} L_f$) e compare com quanto calor a água morna libera ao esfriar até $0\text{ °C}$.`,
            r`Se o calor disponível for **menor** que $Q_{\text{nec}}$, sobra gelo e a temperatura final fica travada em $0\text{ °C}$. Se for **maior**, o gelo derrete inteiro e a água resultante esquenta até $T_f > 0\text{ °C}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Equilíbrio térmico entre duas porções de água",
          open: true,
          statement: r`Misturam-se $200\text{ g}$ de água a $80\text{ °C}$ com $300\text{ g}$ de água a $20\text{ °C}$ dentro de um recipiente isolado de capacidade térmica desprezível. Qual é a temperatura final de equilíbrio?`,
          understand: r`Não há mudança de fase (ambas estão líquidas entre $20\text{ °C}$ e $80\text{ °C}$). Basta impor conservação de energia: $\sum Q = 0$ usando $Q = mc(T_f - T_i)$ para cada porção.`,
          steps: [
            r`**Monte o balanço $\sum Q = 0$:** $$m_1 c (T_f - 80) + m_2 c (T_f - 20) = 0.$$`,
            r`**Simplifique $c = 1\text{ cal/(g}\cdot\text{°C)}$ e substitua as massas:** $$200(T_f - 80) + 300(T_f - 20) = 0.$$`,
            r`**Resolva a equação do 1º grau:** $$200T_f - 16\,000 + 300T_f - 6000 = 0 \implies 500T_f = 22\,000 \implies T_f = 44\text{ °C}.$$`,
          ],
          answer: r`$44\text{ °C}$`,
          takeaway: r`Note que $44\text{ °C}$ está mais perto de $20\text{ °C}$ do que de $80\text{ °C}$ — a porção com maior capacidade térmica ($mc$) "puxa" a temperatura final para o seu lado.`,
        },
        {
          type: "checkpoint",
          question: r`Você mistura $100\text{ g}$ de gelo a $0\text{ °C}$ com $100\text{ g}$ de água a $40\text{ °C}$ num calorímetro ideal ($L_f = 80\text{ cal/g}$, $c_{\text{água}} = 1\text{ cal/(g}\cdot\text{°C)}$). Qual será a temperatura final?`,
          options: [
            {
              label: r`$-20\text{ °C}$, pois a equação $100\cdot 80 + 100(T-0) + 100(T-40) = 0$ dá $T = -20$`,
              feedback: r`Cuidado! Achar $T = -20\text{ °C}$ é justamente o aviso de que a suposição "todo o gelo derrete" é falsa — a água a $40\text{ °C}$ não tem calor suficiente para fundir $100\text{ g}$ de gelo.`,
            },
            {
              label: r`$0\text{ °C}$, com $50\text{ g}$ de gelo ainda sem derreter`,
              correct: true,
              feedback: r`Perfeito! A água até $0\text{ °C}$ libera só $100\cdot 40 = 4000\text{ cal}$, enquanto derreter todo o gelo exigiria $100\cdot 80 = 8000\text{ cal}$. Então derretem apenas $4000/80 = 50\text{ g}$ e o sistema para em $0\text{ °C}$.`,
            },
            {
              label: r`$20\text{ °C}$, média simples das temperaturas`,
              feedback: r`Fazer média simples ignora o calor latente de fusão ($80\text{ cal/g}$), que consome energia antes de qualquer aquecimento da água derretida.`,
            },
          ],
        },
      ],
    },
    {
      id: "transporte",
      title: "Condução, convecção e radiação",
      blocks: [
        {
          type: "text",
          text: r`Sabendo quanto calor é trocado, falta responder *com que rapidez* ele viaja de um lugar para outro. A taxa de transferência de energia por segundo é o **fluxo de calor** $H = Q/\Delta t$ (medido em watts, $1\text{ W} = 1\text{ J/s}$), que acontece por três mecanismos distintos.`,
        },
        {
          type: "compare",
          title: "Os três mecanismos de transporte de calor",
          left: {
            label: "Precisam de matéria",
            tone: "neutral",
            items: [
              r`**Condução (Lei de Fourier):** os átomos vibram e passam energia aos vizinhos sem sair do lugar. Domina em sólidos (metais têm elétrons livres que conduzem muito bem).`,
              r`**Convecção:** o próprio fluido aquecido se dilata, fica menos denso e sobe, criando correntes que carregam o calor junto (ar-condicionado no alto, congelador em cima).`,
            ],
          },
          right: {
            label: "Atravessa até o vácuo",
            tone: "good",
            items: [
              r`**Radiação (Stefan-Boltzmann):** todo corpo acima de $0\text{ K}$ emite ondas eletromagnéticas. É o único jeito de o calor do Sol atravessar o vácuo até a Terra.`,
              r`Garrafa térmica bloqueia os três: vácuo entre paredes (barra condução e convecção) e espelhamento interno (barra radiação).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Fluxo de calor por condução e por radiação",
          text: r`$$H_{\text{cond}} = \frac{k A\,\Delta T}{L} = \frac{\Delta T}{R_{\text{térm}}},\qquad P_{\text{rad}} = e \sigma A T^4$$ em que $k$ é a condutividade térmica do material, $A$ a área transversal, $L$ a espessura, $R_{\text{térm}} = \frac{L}{kA}$ é a resistência térmica (camadas em série **somam** $R_{\text{térm}}$!), $e \in [0,1]$ é a emissividade e $\sigma = 5{,}67\times 10^{-8}\text{ W/(m}^2\cdot\text{K}^4)$. A potência líquida trocada com um ambiente a $T_{\text{amb}}$ é $P_{\text{líq}} = e\sigma A(T^4 - T_{\text{amb}}^4)$.`,
        },
        {
          type: "warning",
          text: r`**Atenção à quarta potência na radiação:** em $P = e\sigma A T^4$, a temperatura $T$ **tem** que estar em **kelvin**! Como aparece elevada à $4^{\text{a}}$ potência, dobrar a temperatura absoluta multiplica a potência irradiada por $2^4 = 16$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Parede composta em série (tijolo + isopor)",
          open: true,
          statement: r`Uma parede de $A = 1\text{ m}^2$ é feita de $10\text{ cm}$ de tijolo ($k_1 = 0{,}6\text{ W/(m}\cdot\text{K)}$) colados em $5\text{ cm}$ de isopor ($k_2 = 0{,}03\text{ W/(m}\cdot\text{K)}$), com diferença total de $\Delta T = 20\text{ K}$ entre os dois lados. Qual é o fluxo de calor através da parede?`,
          understand: r`Em regime estacionário, o mesmo fluxo $H$ que atravessa o tijolo precisa atravessar o isopor — exatamente como corrente elétrica em dois resistores em série. Calculamos a resistência térmica de cada camada e somamos.`,
          steps: [
            r`**Converta as espessuras para metros:** $L_1 = 0{,}10\text{ m}$ (tijolo) e $L_2 = 0{,}05\text{ m}$ (isopor).`,
            r`**Calcule cada resistência térmica $R = \frac{L}{kA}$:** $$R_1 = \frac{0{,}10}{0{,}6 \cdot 1} \approx 0{,}167\text{ K/W},\qquad R_2 = \frac{0{,}05}{0{,}03 \cdot 1} \approx 1{,}667\text{ K/W}.$$`,
            r`**Some em série e ache $H = \frac{\Delta T}{R_{\text{total}}}$:** $$R_{\text{total}} = 0{,}167 + 1{,}667 = 1{,}834\text{ K/W} \implies H = \frac{20}{1{,}834} \approx 10{,}9\text{ W}.$$`,
          ],
          answer: r`$\approx 10{,}9\text{ W}$`,
          takeaway: r`Repare que $5\text{ cm}$ de isopor têm $10$ vezes mais resistência térmica que $10\text{ cm}$ de tijolo — num isolante em série, a camada de menor $k$ domina o isolamento.`,
        },
        {
          type: "checkpoint",
          question: r`Numa mesma sala a $22\text{ °C}$, você pisa descalço num piso de cerâmica e num tapete de lã. Por que a cerâmica parece muito mais fria?`,
          options: [
            {
              label: r`Porque a cerâmica está a uma temperatura menor que o tapete`,
              feedback: r`Ambos estão na mesma sala há horas, portanto em equilíbrio térmico com o ar ($22\text{ °C}$)!`,
            },
            {
              label: r`Porque a cerâmica tem condutividade térmica maior e rouba calor do seu pé mais depressa`,
              correct: true,
              feedback: r`Isso mesmo! A pele humana não é um termômetro absoluto: ela sente a **taxa de perda de calor** ($H$). Como $k_{\text{cerâmica}} \gg k_{\text{lã}}$, a cerâmica drena energia do seu pé muito mais rápido.`,
            },
          ],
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
          text: r`Descrever individualmente $10^{23}$ moléculas de ar numa sala seria impossível. Felizmente, quando um gás está rarefeito (pressão baixa e temperatura longe da liquefação), o comportamento médio obedece ao modelo de **gás ideal**: moléculas pontuais em movimento desordenado que só interagem em colisões elásticas rápidas.`,
        },
        {
          type: "formula",
          title: "Equação de Clapeyron (gás ideal)",
          text: r`$$pV = nRT = N k_B T$$ com $R = 8{,}31\text{ J/(mol}\cdot\text{K)}$ e $k_B = 1{,}38\times 10^{-23}\text{ J/K}$. Aqui $n = m/M$ é o número de mols e $N = n N_A$ é o número de moléculas. Se a quantidade de gás não muda ($n$ fixo): $$\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}.$$`,
        },
        {
          type: "list",
          items: [
            r`**Isotérmica (Lei de Boyle, $T$ fixa):** $p_1 V_1 = p_2 V_2$ — apertar o volume à metade dobra a pressão.`,
            r`**Isobárica (Lei de Charles, $p$ fixa):** $\frac{V_1}{T_1} = \frac{V_2}{T_2}$ — volume cresce proporcionalmente à temperatura absoluta.`,
            r`**Isocórica / Isovolumétrica ($V$ fixo):** $\frac{p_1}{T_1} = \frac{p_2}{T_2}$ — aquecer um botijão fechado aumenta a pressão.`,
            r`**CNTP:** $1\text{ mol}$ a $0\text{ °C}$ ($273{,}15\text{ K}$) e $1\text{ atm}$ ocupa $22{,}4\text{ L}$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Duas armadilhas fatais em gases:** (1) **$T$ sempre em kelvin!** Aquecer de $20\text{ °C}$ para $40\text{ °C}$ **não** dobra a pressão: vai de $293\text{ K}$ para $313\text{ K}$ (aumenta só $\sim 7\%$). (2) Em $pV = nRT$, $p$ precisa ser **pressão absoluta** e em SI ($p$ em Pa, $V$ em $\text{m}^3$, $1\text{ L} = 10^{-3}\text{ m}^3$). Na forma $\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$, você pode deixar $p$ em atm e $V$ em L, mas $T$ continua obrigatoriamente em K!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Lei geral e armadilha do Celsius",
          open: true,
          statement: r`Um pneu de volume constante contém ar a $27\text{ °C}$ e pressão absoluta de $3{,}0\text{ atm}$. Após rodar na estrada, o ar interno chega a $57\text{ °C}$. Qual é a nova pressão absoluta?`,
          understand: r`Como o pneu não vaza ($n$ constante) e praticamente não muda de volume ($V$ constante), temos uma transformação isocórica: $p/T$ é constante, desde que $T$ esteja em kelvin.`,
          steps: [
            r`**Converta as temperaturas para kelvin:** $$T_1 = 27 + 273 = 300\text{ K},\qquad T_2 = 57 + 273 = 330\text{ K}.$$`,
            r`**Aplique a lei isocórica ($\frac{p_1}{T_1} = \frac{p_2}{T_2}$):** $$\frac{3{,}0}{300} = \frac{p_2}{330}.$$`,
            r`**Isole $p_2$:** $$p_2 = 3{,}0 \cdot \frac{330}{300} = 3{,}0 \cdot 1{,}1 = 3{,}3\text{ atm}.$$`,
          ],
          answer: r`$3{,}3\text{ atm}$`,
          pitfalls: [
            r`Fazer $3{,}0 \cdot \frac{57}{27} \approx 6{,}3\text{ atm}$ — erro clássico por dividir temperaturas em °C.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Dois tanques rígidos a $300\text{ K}$ são ligados por uma válvula: o tanque A tem $1\text{ L}$ a $2\text{ atm}$ e o tanque B tem $2\text{ L}$ a $5\text{ atm}$. Abrindo a válvula (mantendo $T = 300\text{ K}$), qual é a pressão final de equilíbrio?`,
          options: [
            {
              label: r`$3{,}5\text{ atm}$ (média das pressões)`,
              feedback: r`Média simples só funcionaria se os volumes fossem iguais! O que se soma ao abrir a válvula é o número de mols ($n = pV/RT$).`,
            },
            {
              label: r`$4{,}0\text{ atm}$`,
              correct: true,
              feedback: r`Exato! Como $T$ é igual em tudo, $n_1 + n_2 = n_f \implies p_1 V_1 + p_2 V_2 = p_f (V_1 + V_2) \implies 2\cdot 1 + 5\cdot 2 = p_f \cdot 3 \implies p_f = 12/3 = 4{,}0\text{ atm}$.`,
            },
            {
              label: r`$7{,}0\text{ atm}$ (soma das pressões)`,
              feedback: r`Pressões não se somam diretamente quando o volume total também muda para $3\text{ L}$. Conserve o número de mols!`,
            },
          ],
        },
      ],
    },
    {
      id: "cinetica",
      title: "Teoria cinética",
      blocks: [
        {
          type: "text",
          text: r`A equação $pV = nRT$ foi descoberta no laboratório medindo volumes e termômetros. A **teoria cinética dos gases** explica *por que* ela funciona olhando para as moléculas: pressão é o bombardeio contínuo de bilhões de moléculas batendo na parede, e **temperatura** é uma medida direta da energia cinética média de translação dessas moléculas.`,
        },
        {
          type: "intuition",
          title: "Mesma temperatura, velocidades diferentes",
          text: r`Se você colocar gás hidrogênio ($\mathrm{H_2}$, bem leve) e oxigênio ($\mathrm{O_2}$, $16$ vezes mais pesado) na mesma sala a $300\text{ K}$, todas as moléculas têm **a mesma energia cinética média** $\bar K = \frac{1}{2}m\overline{v^2} = \frac{3}{2}k_B T$. Para compensar a massa menor e empatar na energia, as moléculas leves precisam correr muito mais rápido ($v_{\text{rms}} \propto 1/\sqrt{M}$)!`,
        },
        {
          type: "formula",
          title: "Energia cinética média, velocidade rms e energia interna",
          text: r`$$\bar K = \tfrac{3}{2}k_B T,\qquad v_{\text{rms}} = \sqrt{\frac{3RT}{M}},\qquad pV = \tfrac{1}{3}N m \overline{v^2}$$ Pelo **teorema da equipartição**, cada grau de liberdade quadrático contribui com $\frac{1}{2}RT$ por mol na energia interna $U$ de um gás ideal: $$U_{\text{mono}} = \tfrac{3}{2}nRT\quad (3\text{ translações}),\qquad U_{\text{di}} = \tfrac{5}{2}nRT\quad (3\text{ translações} + 2\text{ rotações}).$$`,
        },
        {
          type: "warning",
          text: r`**Cuidado com a unidade de $M$ em $v_{\text{rms}}$:** como $R = 8{,}31\text{ J/(mol}\cdot\text{K)}$ está no SI, a massa molar $M$ **tem** que entrar em **kg/mol**, e não em g/mol! Para o $\mathrm{N_2}$, use $M = 0{,}028\text{ kg/mol}$ (não $28$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Velocidade típica das moléculas do ar",
          open: true,
          statement: r`Calcule a velocidade quadrática média ($v_{\text{rms}}$) das moléculas de nitrogênio ($\mathrm{N_2}$, $M = 28\text{ g/mol}$) a temperatura ambiente de $300\text{ K}$.`,
          understand: r`Aplicamos diretamente $v_{\text{rms}} = \sqrt{3RT/M}$, lembrando de converter a massa molar de gramas por mol para quilogramas por mol.`,
          steps: [
            r`**Converta a massa molar para o SI:** $M = 28\text{ g/mol} = 0{,}028\text{ kg/mol}$.`,
            r`**Substitua na expressão de $v_{\text{rms}}$:** $$v_{\text{rms}} = \sqrt{\frac{3 \cdot 8{,}31 \cdot 300}{0{,}028}} = \sqrt{\frac{7479}{0{,}028}} \approx \sqrt{267\,107}.$$`,
            r`**Extraia a raiz:** $v_{\text{rms}} \approx 517\text{ m/s}$ (mais rápido que um avião comercial!).`,
          ],
          answer: r`$\approx 517\text{ m/s}$`,
          pitfalls: [
            r`Usar $M = 28$ em vez de $0{,}028$ daria $\approx 16{,}3\text{ m/s}$ — um valor absurdo para moléculas de ar (que precisam ser mais rápidas que a velocidade do som, $\sim 340\text{ m/s}$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`A $300\text{ K}$, $1\text{ mol}$ de hélio (gás nobre monoatômico, $\mathrm{He}$) e $1\text{ mol}$ de oxigênio (diatômico, $\mathrm{O_2}$) estão no mesmo ambiente. Qual afirmação está correta?`,
          options: [
            {
              label: r`Os dois têm a mesma energia cinética média de translação por molécula, mas o $\mathrm{O_2}$ tem energia interna total $U$ maior`,
              correct: true,
              feedback: r`Perfeito! A translação média depende só de $T$ ($\frac{3}{2}k_B T$ para ambos), mas o $\mathrm{O_2}$ também armazena energia em $2$ rotações ($U = \frac{5}{2}nRT$ contra $\frac{3}{2}nRT$ do $\mathrm{He}$).`,
            },
            {
              label: r`O hélio tem energia interna $U$ maior porque suas moléculas são mais rápidas`,
              feedback: r`As moléculas de hélio são mais rápidas justamente porque têm massa menor, mantendo $\bar K$ de translação igual. Além disso, o $\mathrm{He}$ não armazena energia em rotação significativa.`,
            },
            {
              label: r`Ambos têm exatamente a mesma energia interna $U = \frac{3}{2}RT$`,
              feedback: r`$\frac{3}{2}nRT$ vale apenas para gases monoatômicos. Gases diatômicos como o $\mathrm{O_2}$ têm $U = \frac{5}{2}nRT$ à temperatura ambiente.`,
            },
          ],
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
          text: r`A **Primeira Lei da Termodinâmica** é a conservação de energia aplicada a sistemas térmicos. Um gás preso num cilindro com pistão pode mudar sua energia interna $U$ de dois jeitos: trocando **calor** ($Q$) com o ambiente ou trocando **trabalho mecânico** ($W$) ao expandir ou ser comprimido.`,
        },
        {
          type: "intuition",
          title: "A conta bancária de energia do gás",
          text: r`Pense na energia interna $U$ como o saldo da conta bancária do gás: o calor $Q > 0$ que entra é um **depósito**, e o trabalho $W > 0$ que o gás realiza empurrando o pistão para fora é um **saque**. O que sobra no saldo é a variação $\Delta U = Q - W$. Se você comprime o gás ($W < 0$), está injetando energia nele como numa bomba de bicicleta — por isso ela esquenta!`,
        },
        {
          type: "formula",
          title: "Primeira lei e trabalho no diagrama pV",
          text: r`$$\Delta U = Q - W,\qquad W = \int_{V_i}^{V_f} p\,dV$$ em que $Q > 0$ significa calor **recebido** pelo gás e $W > 0$ significa trabalho **realizado pelo gás** (expansão). Geometricamente, $W$ é a **área sob a curva** no diagrama $p \times V$ ($+$ se vai da esquerda para a direita, $-$ se volta para a esquerda); num **ciclo fechado**, o trabalho líquido é a área interna ($+$ no sentido horário, $-$ no anti-horário).`,
        },
        {
          type: "compare",
          title: "Convenção de sinais e funções de estado",
          left: {
            label: "Física (W feito PELO gás)",
            tone: "good",
            items: [
              r`$\Delta U = Q - W$: expandir gasta energia interna ($W > 0$), comprimir fornece energia ($W < 0$).`,
              r`**$\Delta U$ é função de estado:** só depende dos pontos inicial e final (para gás ideal, depende **só de $\Delta T$**!).`,
              r`**$Q$ e $W$ dependem do caminho** no diagrama $pV$.`,
            ],
          },
          right: {
            label: "Cuidado com a Química",
            tone: "neutral",
            items: [
              r`Muitos textos de Química definem $W$ como o trabalho feito **sobre** o gás e escrevem $\Delta U = Q + W$.`,
              r`Antes de usar o sinal de $W$ na prova, sempre confira se o enunciado diz "trabalho realizado **pelo** gás" ou "**sobre** o gás".`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Um gás ideal vai do estado A para o estado B por dois caminhos diferentes no diagrama $pV$. No caminho 1, absorve $Q_1 = 100\text{ J}$ e realiza $W_1 = 40\text{ J}$. No caminho 2, realiza apenas $W_2 = 20\text{ J}$. Quanto calor $Q_2$ ele troca no caminho 2?`,
          options: [
            {
              label: r`$100\text{ J}$, pois o calor trocado entre A e B é fixo`,
              feedback: r`O calor $Q$ depende do caminho (da área sob a curva!). Quem é igual nos dois caminhos é $\Delta U = U_B - U_A$.`,
            },
            {
              label: r`$80\text{ J}$`,
              correct: true,
              feedback: r`Isso! No caminho 1 achamos $\Delta U = Q_1 - W_1 = 100 - 40 = 60\text{ J}$. Como $\Delta U$ só depende de A e B, no caminho 2 temos $Q_2 = \Delta U + W_2 = 60 + 20 = 80\text{ J}$.`,
            },
            {
              label: r`$40\text{ J}$`,
              feedback: r`Você fez $60 - 20$, mas da Primeira Lei $\Delta U = Q - W$ isolamos $Q = \Delta U + W$.`,
            },
          ],
        },
      ],
    },
    {
      id: "processos",
      title: "Os quatro processos",
      blocks: [
        {
          type: "text",
          text: r`Na maioria dos problemas de termodinâmica, as transformações de um gás ideal acontecem mantendo alguma grandeza constante (ou impedindo troca de calor). Saber identificar imediatamente o que zera em cada processo transforma problemas longos em contas de três linhas.`,
        },
        {
          type: "formula",
          title: "Calores específicos molares e relação de Mayer",
          text: r`$$\Delta U = n C_v \Delta T\quad(\text{sempre para gás ideal!}),\qquad C_p - C_v = R,\qquad \gamma = \frac{C_p}{C_v}$$ Monoatômico: $C_v = \tfrac{3}{2}R,\; C_p = \tfrac{5}{2}R,\; \gamma = \tfrac{5}{3}$. Diatômico (ambiente): $C_v = \tfrac{5}{2}R,\; C_p = \tfrac{7}{2}R,\; \gamma = \tfrac{7}{5}$.`,
        },
        {
          type: "intuition",
          title: "Por que Cp é sempre maior que Cv?",
          text: r`Se você aquece $1\text{ mol}$ de gás com o pistão travado (volume constante), $100\%$ do calor vai para aumentar a temperatura ($\Delta U = n C_v \Delta T$). Se você libera o pistão (pressão constante), o gás **expande** enquanto esquenta e empurra o ambiente ($W = p\Delta V = nR\Delta T$). Logo, você precisa pagar $\Delta U$ **mais** o trabalho $nR\Delta T$ para obter o mesmo $\Delta T$ — daí $C_p = C_v + R$.`,
        },
        {
          type: "list",
          items: [
            r`**Isocórico ($V$ constante):** o pistão não se move, então $W = 0$. Todo calor vira energia interna: $Q = \Delta U = n C_v \Delta T$.`,
            r`**Isobárico ($p$ constante):** $W = p\Delta V = nR\Delta T$, $Q = n C_p \Delta T$ e $\Delta U = n C_v \Delta T$.`,
            r`**Isotérmico ($T$ constante):** para gás ideal, $\Delta U = 0$, então todo calor vira trabalho: $Q = W = nRT\ln\left(\frac{V_f}{V_i}\right)$.`,
            r`**Adiabático ($Q = 0$, isolado ou muito rápido):** sem calor entrando ou saindo, o trabalho sai direto da energia interna ($W = -\Delta U = -n C_v \Delta T$). Vale $p V^\gamma = \text{cte}$ e $T V^{\gamma-1} = \text{cte}$.`,
          ],
        },
        {
          type: "recipe",
          title: "Roteiro universal para qualquer processo com gás ideal",
          steps: [
            r`Identifique o tipo de processo e marque imediatamente quem é zero ($W=0$ no isocórico, $\Delta U=0$ no isotérmico, $Q=0$ no adiabático).`,
            r`Calcule $\Delta U = n C_v \Delta T$ (essa fórmula vale em **qualquer** processo de gás ideal, até no isobárico e no adiabático!).`,
            r`Calcule $W$ (ou $Q$) pela fórmula específica do processo e feche o terceiro valor com $\Delta U = Q - W$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Aquecimento isobárico passo a passo",
          open: true,
          statement: r`Aquecem-se $n = 2\text{ mol}$ de um gás ideal monoatômico à pressão constante, elevando sua temperatura de $300\text{ K}$ para $400\text{ K}$ ($R = 8{,}31\text{ J/(mol}\cdot\text{K)}$). Calcule $\Delta U$, $W$ e $Q$.`,
          understand: r`O processo é isobárico ($p$ constante) e o gás é monoatômico ($C_v = \frac{3}{2}R$, $C_p = \frac{5}{2}R$). Como $\Delta T = 100\text{ K}$ é conhecida, calculamos $\Delta U$ primeiro, depois $W = p\Delta V = nR\Delta T$ e somamos para achar $Q$.`,
          steps: [
            r`**Calcule $\Delta U$ (vale sempre para gás ideal):** $$\Delta U = n C_v \Delta T = 2 \cdot \left(\frac{3}{2}\cdot 8{,}31\right)\cdot 100 = 3 \cdot 8{,}31 \cdot 100 = 2493\text{ J}.$$`,
            r`**Calcule o trabalho isobárico $W = p\Delta V = nR\Delta T$:** $$W = 2 \cdot 8{,}31 \cdot 100 = 1662\text{ J}.$$`,
            r`**Feche com a Primeira Lei ($\Delta U = Q - W$):** $$Q = \Delta U + W = 2493 + 1662 = 4155\text{ J}.$$ (Conferindo via $n C_p \Delta T$: $2 \cdot \frac{5}{2} \cdot 8{,}31 \cdot 100 = 4155\text{ J}$ — bate certinho!)`,
          ],
          answer: r`$\Delta U \approx 2{,}49\text{ kJ}$, $W \approx 1{,}66\text{ kJ}$, $Q \approx 4{,}16\text{ kJ}$`,
          pitfalls: [
            r`Achar que $\Delta U = n C_p \Delta T$ só porque o processo é a pressão constante! $\Delta U$ usa **sempre** $C_v$; quem usa $C_p$ é o calor $Q$ isobárico.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Você comprime rapidamente o ar dentro de uma seringa tampada (sem tempo para trocar calor com o ambiente). O que acontece com $W$, $\Delta U$ e a temperatura $T$ do ar?`,
          options: [
            {
              label: r`$W > 0$, $\Delta U < 0$ e a temperatura diminui`,
              feedback: r`Na compressão, o volume **diminui** ($\Delta V < 0$), logo o trabalho feito **pelo** gás é negativo ($W < 0$).`,
            },
            {
              label: r`$W < 0$, $\Delta U > 0$ e a temperatura aumenta`,
              correct: true,
              feedback: r`Exato! O processo rápido é adiabático ($Q \approx 0$). Como é compressão, $W < 0$; pela Primeira Lei, $\Delta U = 0 - W = -W > 0$, então a energia interna e a temperatura sobem!`,
            },
            {
              label: r`$Q = 0$, portanto $\Delta U = 0$ e a temperatura não muda`,
              feedback: r`$Q = 0$ significa que não entra calor, mas entra energia em forma de trabalho mecânico de compressão ($W < 0$).`,
            },
          ],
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
          text: r`Na prática, queremos transformar energia térmica (queima de combustível, vapor) em movimento contínuo. Como um pistão não pode expandir para sempre, o gás precisa trabalhar em **ciclos**, voltando sempre ao estado inicial ($\Delta U_{\text{ciclo}} = 0$). Uma **máquina térmica** absorve calor $Q_Q$ de uma fonte quente, transforma parte em trabalho líquido $W$ e obrigatoriamente rejeita o restante $|Q_F|$ numa fonte fria. Um **refrigerador** (ou ar-condicionado) roda esse filme ao contrário: gasta trabalho $W$ da tomada para bombear calor $|Q_F|$ de dentro do congelador frio e jogar $Q_Q$ na cozinha quente.`,
        },
        {
          type: "intuition",
          title: "Eficiência é sempre: o que você ganha / o que você paga",
          text: r`Em qualquer dispositivo cíclico, a conservação de energia ($\Delta U_{\text{ciclo}} = 0$) diz que $Q_Q = W + |Q_F|$. A diferença entre rendimento ($e$) e coeficiente de desempenho ($K$ ou COP) está só no que você considera "útil": na máquina térmica, você paga $Q_Q$ para obter trabalho $W$; na geladeira, você paga trabalho elétrico $W$ para retirar calor $|Q_F|$ do interior frio.`,
        },
        {
          type: "formula",
          title: "Balanço de energia, rendimento e COP",
          text: r`$$Q_Q = W + |Q_F|,\qquad e = \frac{W}{Q_Q} = 1 - \frac{|Q_F|}{Q_Q},\qquad K_{\text{refrig}} = \frac{|Q_F|}{W} = \frac{|Q_F|}{Q_Q - |Q_F|}$$ em que $Q_Q > 0$ é o calor trocado com a fonte quente, $|Q_F|$ é o calor trocado com a fonte fria e $W$ é o trabalho líquido por ciclo. Note que $e < 1$ sempre, mas o COP ($K_{\text{refrig}}$) normalmente é **maior que $1$**!`,
        },
        {
          type: "compare",
          title: "Máquina Térmica vs. Refrigerador",
          left: {
            label: "Máquina Térmica (motor, usina)",
            tone: "neutral",
            items: [
              r`Fluxo natural: quente $\to$ trabalho + frio.`,
              r`Mede-se pelo **rendimento** $e = W/Q_Q$ (sempre entre $0$ e $1$, ou $0\%$ a $100\%$).`,
              r`Se um motor a combustão tem $e = 30\%$, $70\%$ do calor da queima vai para o escapamento e radiador.`,
            ],
          },
          right: {
            label: "Refrigerador / Bomba de Calor",
            tone: "good",
            items: [
              r`Fluxo forçado: frio + trabalho $\to$ quente.`,
              r`Mede-se pelo **COP**: $K = |Q_F|/W$ (geladeira) ou $K_{\text{bomba}} = Q_Q/W$ (aquecedor).`,
              r`Deixar a geladeira aberta **esquenta** a cozinha, porque ela joga fora $Q_Q = |Q_F| + W$!`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Um ar-condicionado com $\text{COP} = 3$ retira $9000\text{ J}$ por segundo ($9\text{ kW}$) de calor de uma sala fechada. Quanto calor ele joga para fora da sala por segundo?`,
          options: [
            {
              label: r`$3000\text{ W}$`,
              feedback: r`$3000\text{ W}$ é a potência elétrica $W = |Q_F|/\text{COP} = 9000/3$ consumida da tomada, mas a unidade externa joga fora o calor da sala **mais** esse trabalho!`,
            },
            {
              label: r`$6000\text{ W}$`,
              feedback: r`Você subtraiu $W$ de $|Q_F|$, mas $Q_Q = |Q_F| + W$ é sempre maior que $|Q_F|$ e maior que $W$.`,
            },
            {
              label: r`$12\,000\text{ W}$`,
              correct: true,
              feedback: r`Perfeito! Primeiro achamos o trabalho elétrico $W = 9000/3 = 3000\text{ W}$. Pelo balanço de energia, o condensador lá fora libera $Q_Q = |Q_F| + W = 9000 + 3000 = 12\,000\text{ W}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "carnot",
      title: "O limite de Carnot",
      blocks: [
        {
          type: "text",
          text: r`Mesmo que você construa um motor sem nenhum atrito, com o melhor gás possível, ainda existe um teto máximo de rendimento imposto pelas leis da natureza entre duas temperaturas $T_Q$ e $T_F$. Esse teto é alcançado apenas por uma máquina ideal totalmente reversível — o **Ciclo de Carnot**, formado por duas isotermas (a $T_Q$ e $T_F$) ligadas por duas adiabáticas.`,
        },
        {
          type: "formula",
          title: "Rendimento de Carnot e Ciclo Otto",
          text: r`$$e_C = 1 - \frac{T_F}{T_Q},\qquad K_C = \frac{T_F}{T_Q - T_F},\qquad e_{\text{Otto}} = 1 - \frac{1}{r^{\gamma - 1}}$$ em que $T_Q$ e $T_F$ são as temperaturas das fontes quente e fria **obrigatoriamente em kelvin**, e $r = V_{\text{máx}}/V_{\text{mín}}$ é a taxa de compressão no ciclo Otto (motor a gasolina). Nenhuma máquina real entre $T_Q$ e $T_F$ pode ter $e > e_C$.`,
        },
        {
          type: "warning",
          text: r`**Erro clássico em Carnot:** usar °C na fração! Entre $127\text{ °C}$ e $27\text{ °C}$, $1 - \frac{27}{127} = 78{,}7\%$ está completamente errado. O certo é converter primeiro para kelvin ($T_Q = 400\text{ K}$, $T_F = 300\text{ K}$): $e_C = 1 - \frac{300}{400} = 25\%$.`,
        },
        {
          type: "recipe",
          title: "Como achar o rendimento de um ciclo qualquer no diagrama pV",
          steps: [
            r`Calcule o trabalho líquido $W$ usando a **área interna** da figura fechada no diagrama $p \times V$.`,
            r`Calcule o calor $Q$ de cada etapa (isocórica com $n C_v \Delta T$, isobárica com $n C_p \Delta T$, isotérmica com $nRT\ln(V_f/V_i)$).`,
            r`Para achar $Q_Q$ (o denominador de $e = W/Q_Q$), **some APENAS os calores positivos** (etapas em que o gás absorve calor). Nunca coloque o calor líquido total no denominador!`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Máquina de Carnot operando entre 500 K e 300 K",
          open: true,
          statement: r`Uma máquina de Carnot opera entre uma fonte quente a $T_Q = 500\text{ K}$ e uma fonte fria a $T_F = 300\text{ K}$, absorvendo $Q_Q = 1000\text{ J}$ da fonte quente por ciclo. Qual é o rendimento máximo, o trabalho realizado e o calor rejeitado para a fonte fria?`,
          understand: r`Como é uma máquina de Carnot com temperaturas já dadas em kelvin, calculamos $e_C$ direto pela razão $T_F/T_Q$, obtemos $W = e_C Q_Q$ e usamos a conservação de energia para achar $|Q_F|$.`,
          steps: [
            r`**Calcule o rendimento de Carnot:** $$e_C = 1 - \frac{T_F}{T_Q} = 1 - \frac{300}{500} = 1 - 0{,}60 = 0{,}40\ (40\%).$$`,
            r`**Ache o trabalho útil por ciclo:** $$W = e_C \cdot Q_Q = 0{,}40 \cdot 1000 = 400\text{ J}.$$`,
            r`**Ache o calor rejeitado na fonte fria:** $$|Q_F| = Q_Q - W = 1000 - 400 = 600\text{ J}.$$`,
          ],
          answer: r`$e_C = 40\%$, $W = 400\text{ J}$ e $|Q_F| = 600\text{ J}$`,
          takeaway: r`Num ciclo de Carnot, a razão dos calores é igual à razão das temperaturas absolutas: $\frac{|Q_F|}{Q_Q} = \frac{T_F}{T_Q}$.`,
        },
        {
          type: "checkpoint",
          question: r`Um inventor afirma ter construído uma máquina térmica que opera entre $27\text{ °C}$ e $327\text{ °C}$, recebendo $1000\text{ J}$ de calor e produzindo $600\text{ J}$ de trabalho por ciclo. Esse projeto é viável?`,
          options: [
            {
              label: r`Sim, porque $600\text{ J} < 1000\text{ J}$ e não viola a conservação de energia`,
              feedback: r`Não viola a 1ª Lei, mas viola a **2ª Lei**! Calcule o teto de Carnot em kelvin ($300\text{ K}$ e $600\text{ K}$).`,
            },
            {
              label: r`Não, porque o rendimento pretendido ($60\%$) ultrapassa o limite de Carnot ($50\%$)`,
              correct: true,
              feedback: r`Exato! Em kelvin, $T_F = 300\text{ K}$ e $T_Q = 600\text{ K}$, logo o rendimento máximo possível é $e_C = 1 - 300/600 = 50\%$. Produzir $600\text{ J}$ ($60\%$) com $1000\text{ J}$ é impossível!`,
            },
          ],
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
          text: r`Pela Primeira Lei, nada impediria um copo de água morna sobre a mesa de esfriar até congelar enquanto devolve calor para a mesa esquentar, ou os cacos de um prato quebrado se juntarem sozinhos. A energia total seria a mesma! Mas esses eventos nunca ocorrem: a natureza tem uma "seta do tempo", descrita pela **Segunda Lei da Termodinâmica** e quantificada pela **entropia** ($S$).`,
        },
        {
          type: "list",
          items: [
            r`**Enunciado de Kelvin-Planck:** nenhuma máquina operando em ciclos consegue converter todo o calor retirado de uma única fonte em trabalho (toda máquina precisa rejeitar calor numa fonte fria).`,
            r`**Enunciado de Clausius:** o calor nunca flui espontaneamente de um corpo mais frio para um corpo mais quente (sem gasto de trabalho externo, como numa geladeira).`,
            r`**Princípio do aumento da entropia:** em qualquer processo num **sistema isolado**, a entropia total nunca diminui: $$\Delta S_{\text{total}} \ge 0$$ sendo $= 0$ apenas em processos ideais **reversíveis** e $> 0$ em todo processo real **irreversível**.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que os dois enunciados dizem a mesma coisa",
          text: r`Kelvin-Planck proíbe transformar $100\%$ de calor em trabalho; Clausius proíbe calor subir de temperatura sozinho. Se você tivesse uma máquina mágica que violasse Kelvin-Planck ($100\%$ de rendimento), bastaria acoplar o trabalho dela ao motor de uma geladeira comum — e o resultado líquido seria calor passando do frio para o quente sem nenhum trabalho vindo de fora, violando Clausius!`,
        },
      ],
    },
    {
      id: "entropia",
      title: "Calculando entropia",
      blocks: [
        {
          type: "text",
          text: r`A entropia $S$ é uma **função de estado** (como a temperatura $T$ e a energia interna $U$): sua variação $\Delta S = S_f - S_i$ depende apenas dos estados inicial e final, nunca do caminho percorrido entre eles. Isso nos dá um truque poderoso: mesmo que o processo real seja irreversível (como uma expansão livre no vácuo ou misturar água quente com fria), basta imaginar qualquer caminho **reversível** que ligue os mesmos estados inicial e final e integrar $\frac{dQ_{\text{rev}}}{T}$.`,
        },
        {
          type: "formula",
          title: "Principais fórmulas de variação de entropia",
          text: r`$$\Delta S = \int \frac{dQ_{\text{rev}}}{T}$$ Casos mais cobrados em prova (sempre com **$T$ em kelvin**!):
$$\text{Reservatório ou mudança de fase (}T\text{ fixa): } \Delta S = \frac{Q}{T} = \frac{\pm mL}{T}$$
$$\text{Aquecimento/resfriamento (}c\text{ cte): } \Delta S = m c \ln\left(\frac{T_f}{T_i}\right)$$
$$\text{Gás ideal entre }(T_i,V_i)\text{ e }(T_f,V_f)\text{: } \Delta S = n C_v \ln\left(\frac{T_f}{T_i}\right) + n R \ln\left(\frac{V_f}{V_i}\right)$$`,
        },
        {
          type: "recipe",
          title: "Como calcular a entropia gerada (ΔS total)",
          steps: [
            r`Identifique todas as partes que trocam calor no sistema isolado (ex.: bloco + lago, água quente + água fria, fonte quente + fonte fria).`,
            r`Calcule $\Delta S$ de **cada parte** separadamente, usando o sinal correto ($+$ se recebeu calor, $-$ se perdeu calor) e sempre em **kelvin**.`,
            r`Some tudo: $\Delta S_{\text{total}} = \Delta S_{\text{sistema}} + \Delta S_{\text{vizinhança}}$. Se der $> 0$, o processo é irreversível e espontâneo; se der $< 0$, o processo é impossível sem ajuda externa.`,
          ],
        },
        {
          type: "warning",
          text: r`**Armadilha clássica:** a entropia de **um corpo** pode diminuir! Quando você congela água no freezer, a água perde calor ($Q < 0$), então $\Delta S_{\text{água}} < 0$. O que **nunca** pode diminuir é a entropia **total** do conjunto isolado (o quarto ganha mais entropia com o calor jogado atrás da geladeira do que a água perdeu).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Fusão do gelo e fluxo de calor entre reservatórios",
          open: true,
          statement: r`(a) Um bloco de $1\text{ kg}$ de gelo a $0\text{ °C}$ ($273\text{ K}$) derrete totalmente mantendo a temperatura constante ($L_f = 334\text{ kJ/kg}$). Qual é $\Delta S$ do gelo? (b) Em seguida, imagine $1000\text{ J}$ fluindo diretamente de um reservatório a $500\text{ K}$ para outro a $250\text{ K}$. Qual é a entropia total gerada?`,
          understand: r`Nos dois casos a temperatura de cada parte fica constante durante a troca de calor, então usamos diretamente $\Delta S = Q/T$ com $T$ em kelvin e respeitando o sinal de $Q$.`,
          steps: [
            r`**Item (a) — Fusão do gelo a $T = 273\text{ K}$:** o gelo recebe $Q = +m L_f = 1 \cdot 334\,000\text{ J}$. Logo, $$\Delta S_{\text{gelo}} = \frac{334\,000}{273} \approx +1223\text{ J/K}.$$`,
            r`**Item (b) — Reservatório quente ($500\text{ K}$):** perde $1000\text{ J}$ ($Q = -1000\text{ J}$), então $$\Delta S_Q = \frac{-1000}{500} = -2{,}0\text{ J/K}.$$`,
            r`**Reservatório frio ($250\text{ K}$):** recebe $1000\text{ J}$ ($Q = +1000\text{ J}$), então $$\Delta S_F = \frac{+1000}{250} = +4{,}0\text{ J/K}.$$`,
            r`**Some para achar a entropia gerada:** $$\Delta S_{\text{total}} = -2{,}0 + 4{,}0 = +2{,}0\text{ J/K} > 0.$$`,
          ],
          answer: r`(a) $\approx +1223\text{ J/K}$; (b) $\Delta S_{\text{total}} = +2{,}0\text{ J/K}$`,
          takeaway: r`Quando calor sai de um corpo quente (divisor grande) para um frio (divisor pequeno), o ganho de entropia do frio sempre supera a perda do quente.`,
        },
        {
          type: "checkpoint",
          question: r`Um mol de gás ideal sofre uma **expansão livre** (para o vácuo, num recipiente isolado com $Q = 0$ e $W = 0$), dobrando de volume ($V_f = 2V_i$) sem mudar a temperatura final. Qual é $\Delta S$ do gás?`,
          options: [
            {
              label: r`Zero, porque $Q = 0$`,
              feedback: r`Cuidado! $\Delta S = \int \frac{dQ_{\text{rev}}}{T}$ só usa $Q = 0$ se o processo for **reversível**. A expansão livre é altamente irreversível!`,
            },
            {
              label: r`$R \ln 2 \approx 5{,}76\text{ J/K}$`,
              correct: true,
              feedback: r`Excelente! Como $S$ é função de estado, calculamos por uma **isotérmica reversível** entre os mesmos estados $(T, V_i) \to (T, 2V_i)$: $\Delta S = nR\ln(2V_i/V_i) = R\ln 2 > 0$.`,
            },
            {
              label: r`$-R \ln 2$, pois o gás fica mais espalhado`,
              feedback: r`Como o processo é espontâneo num sistema isolado, a entropia obrigatoriamente aumenta ($\Delta S > 0$).`,
            },
          ],
        },
      ],
    },
    {
      id: "estatistica",
      title: "Visão estatística",
      blocks: [
        {
          type: "text",
          text: r`Até aqui a entropia parecia apenas uma razão $Q/T$. Ludwig Boltzmann revelou o seu significado microscópico profundo: a natureza tende para estados de maior entropia simplesmente porque esses estados podem ser realizados de um número estupendamente maior de maneiras microscópicas.`,
        },
        {
          type: "formula",
          title: "Fórmula de Boltzmann",
          text: r`$$S = k_B \ln \Omega$$ em que $k_B = 1{,}38\times 10^{-23}\text{ J/K}$ é a constante de Boltzmann e $\Omega$ é a **multiplicidade** (o número de microestados distintos compatíveis com o mesmo estado macroscópico).`,
        },
        {
          type: "intuition",
          title: "Não é proibição — é probabilidade esmagadora",
          text: r`Imagine $4$ moedas jogadas sobre a mesa: só há $\Omega = 1$ jeito de dar "todas caras", mas $\binom{4}{2} = 6$ jeitos de dar "metade cara, metade coroa". Agora troque $4$ moedas por $10^{23}$ moléculas de ar numa sala: o número de microestados em que o ar se distribui por igual pela sala é tão absurdamente maior do que o de todas as moléculas irem juntas para a metade esquerda ($\left(\frac{1}{2}\right)^{10^{23}}$) que você nunca observará o ar se juntando num canto — não porque alguma lei de Newton impeça, mas por estatística pura.`,
        },
        {
          type: "checkpoint",
          question: r`Se um gás ideal de $N$ moléculas passa a ocupar o **dobro** do volume ($V_f = 2V_i$) à mesma temperatura, cada molécula passa a ter o dobro de posições possíveis ($\Omega_f = 2^N \Omega_i$). Usando $S = k_B \ln \Omega$, quanto vale $\Delta S$?`,
          options: [
            {
              label: r`$k_B \ln 2$`,
              feedback: r`Você considerou apenas $1$ molécula! Com $N$ moléculas independentes, $\Omega$ multiplica por $2^N$, não por $2$.`,
            },
            {
              label: r`$N k_B \ln 2 = n R \ln 2$`,
              correct: true,
              feedback: r`Exato! $\Delta S = k_B \ln(\Omega_f/\Omega_i) = k_B \ln(2^N) = N k_B \ln 2$. Como $N k_B = nR$, a fórmula estatística de Boltzmann reproduz exatamente o resultado termodinâmico!`,
            },
          ],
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
