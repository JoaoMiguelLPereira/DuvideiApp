import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const termodinamica: Lesson = {
  slug: "termodinamica",
  title: "Termodinâmica",
  summary: "Primeira e segunda leis, trabalho, entropia, energia livre de Gibbs e equilíbrio.",
  goals: [
    "Aplicar a primeira lei e calcular trabalho de expansão",
    "Calcular variações de entropia",
    "Decidir a espontaneidade pela energia de Gibbs",
    "Relacionar ΔG° com a constante de equilíbrio",
  ],
  sections: [
    {
      id: "primeira-lei",
      title: "Primeira lei",
      blocks: [
        {
          type: "formula",
          title: "Conservação da energia",
          text: r`$$\Delta U=q+w,$$ com $q$ o calor **recebido** pelo sistema e $w$ o trabalho **feito sobre** ele. Na expansão contra pressão externa constante, $w=-P_{ext}\Delta V$ (o sistema gasta energia ao empurrar).`,
        },
        {
          type: "list",
          items: [
            r`A volume constante, $\Delta U=q_V$. A pressão constante, $\Delta H=q_P$, com $H=U+PV$.`,
            r`Para gás ideal **isotérmico** reversível: $\Delta U=0$ e $w=-nRT\ln\frac{V_2}{V_1}$.`,
            r`Conversão útil: $1$ L·atm $=101{,}3$ J.`,
          ],
        },
        {
          type: "warning",
          text: r`Cuidado com a convenção de sinal: em física é comum $\Delta U=Q-W$ (trabalho feito **pelo** sistema). As duas dão o mesmo resultado se forem usadas com coerência.`,
        },
      ],
    },
    {
      id: "entropia",
      title: "Entropia e segunda lei",
      blocks: [
        {
          type: "text",
          text: r`A **entropia** $S$ mede quantas formas microscópicas o sistema tem de se arranjar (de forma simplificada, a "desordem"). **Segunda lei:** num processo espontâneo, a entropia do universo aumenta.`,
        },
        {
          type: "formula",
          title: "Cálculos de ΔS",
          text: r`Mudança de fase: $\Delta S=\frac{\Delta H}{T}$. Aquecimento: $\Delta S=nC\ln\frac{T_2}{T_1}$. Expansão isotérmica de gás ideal: $\Delta S=nR\ln\frac{V_2}{V_1}$.`,
        },
        {
          type: "text",
          text: r`$\Delta S>0$ quando: um sólido funde, um líquido evapora, aumenta o número de mols de gás, um gás expande, a temperatura sobe. **Terceira lei:** um cristal perfeito a $0$ K tem $S=0$.`,
        },
        {
          type: "formula",
          title: "Máquina térmica (Carnot)",
          text: r`Eficiência máxima: $\eta=1-\dfrac{T_{fria}}{T_{quente}}$ (temperaturas em kelvin).`,
        },
      ],
    },
    {
      id: "gibbs",
      title: "Energia livre de Gibbs",
      blocks: [
        {
          type: "formula",
          title: "Espontaneidade",
          text: r`$$\Delta G=\Delta H-T\Delta S.$$ A $T$ e $P$ constantes: $\Delta G<0$ espontâneo; $\Delta G=0$ equilíbrio; $\Delta G>0$ não espontâneo.`,
        },
        {
          type: "list",
          items: [
            r`$\Delta H<0$ e $\Delta S>0$: espontâneo sempre.`,
            r`$\Delta H>0$ e $\Delta S<0$: nunca.`,
            r`$\Delta H<0$ e $\Delta S<0$: espontâneo a **baixa** temperatura.`,
            r`$\Delta H>0$ e $\Delta S>0$: espontâneo a **alta** temperatura. A temperatura de inversão é $T=\frac{\Delta H}{\Delta S}$.`,
          ],
        },
        {
          type: "formula",
          title: "Ligação com o equilíbrio",
          text: r`$$\Delta G^\circ=-RT\ln K.$$ $K>1\iff\Delta G^\circ<0$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Enuncie a primeira lei com a convenção da química.`, r`$q$ recebido, $w$ feito sobre.`, [r`A energia interna varia pelo calor e pelo trabalho trocados.`], r`$\Delta U=q+w$`),
      ex(r`O que é um sistema isolado?`, r`Nada atravessa a fronteira.`, [r`Não troca energia nem matéria.`], r`Não troca energia nem matéria`),
      ex(r`Trabalho de expansão contra pressão constante.`, r`O sistema perde energia ao expandir.`, [r`$w=-P\Delta V$.`], r`$w=-P_{ext}\Delta V$`),
      ex(r`Qual o sinal de $\Delta G$ num processo espontâneo?`, r`$T$ e $P$ constantes.`, [r`Negativo.`], r`$\Delta G<0$`),
      ex(r`A entropia aumenta ou diminui quando o gelo derrete?`, r`Sólido para líquido.`, [r`Mais formas de arranjo.`], r`Aumenta`),
    ],
    [
      ex(r`Um gás recebe $100$ J de calor e realiza $40$ J de trabalho. $\Delta U$?`, r`Trabalho feito pelo gás: $w=-40$.`, [r`$100-40$.`], r`$60$ J`),
      ex(r`Trabalho na expansão de $2$ L para $5$ L contra $1$ atm.`, r`$w=-P\Delta V$.`, [r`$-3$ L·atm $\cdot101{,}3$.`], r`$\approx-304$ J`),
      ex(r`$\Delta H=-100$ kJ e $\Delta S=-0{,}2$ kJ/K a $300$ K. Espontâneo?`, r`$\Delta G=\Delta H-T\Delta S$.`, [r`$-100-300(-0{,}2)=-100+60$.`], r`$\Delta G=-40$ kJ: espontâneo`),
      ex(r`Acima de que temperatura a reação anterior deixa de ser espontânea?`, r`$T=\frac{\Delta H}{\Delta S}$.`, [r`$\frac{-100}{-0{,}2}$.`], r`$500$ K`),
      ex(r`$\Delta S$ da vaporização da água ($\Delta H=40{,}7$ kJ/mol a $373$ K).`, r`$\frac{\Delta H}{T}$.`, [r`$\frac{40\,700}{373}$.`], r`$\approx109$ J/(mol·K)`),
    ],
    [
      ex(r`$\Delta G^\circ$ para $K=10$ a $298$ K. ($R=8{,}314$)`, r`$-RT\ln K$.`, [r`$-8{,}314\cdot298\cdot2{,}303$.`], r`$\approx-5{,}7$ kJ/mol`),
      ex(r`$\Delta G^\circ=-11{,}4$ kJ/mol a $298$ K. Quanto vale $K$?`, r`$\ln K=\frac{-\Delta G^\circ}{RT}$.`, [r`$\frac{11\,400}{2478}\approx4{,}6$; $e^{4{,}6}$.`], r`$K\approx100$`),
      ex(r`$1$ mol de gás ideal dobra de volume isotermicamente a $300$ K (reversível). $w$, $q$ e $\Delta U$?`, r`Isotérmico: $\Delta U=0$.`, [r`$w=-RT\ln2=-8{,}314\cdot300\cdot0{,}693\approx-1729$ J; $q=+1729$ J.`], r`$w\approx-1{,}73$ kJ, $q\approx+1{,}73$ kJ, $\Delta U=0$`),
      ex(r`$\Delta H>0$ e $\Delta S>0$: quando é espontâneo?`, r`$-T\Delta S$ precisa vencer $\Delta H$.`, [r`Em temperaturas altas.`], r`Acima de $T=\Delta H/\Delta S$`),
      ex(r`Eficiência máxima de uma máquina entre $500$ K e $300$ K.`, r`Carnot.`, [r`$1-\frac{300}{500}$.`], r`$40\%$`),
    ],
    [
      ex(r`$\Delta S$ quando $1$ mol de gás ideal dobra de volume isotermicamente.`, r`$nR\ln\frac{V_2}{V_1}$.`, [r`$8{,}314\cdot0{,}693$.`], r`$\approx5{,}76$ J/K`),
      ex(r`$\Delta S$ ao aquecer $1$ mol de água líquida de $300$ para $350$ K ($C_p=75{,}3$ J/(mol·K)).`, r`$nC_p\ln\frac{T_2}{T_1}$.`, [r`$75{,}3\ln\frac{350}{300}=75{,}3\cdot0{,}154$.`], r`$\approx11{,}6$ J/K`),
      ex(r`O que diz a terceira lei?`, r`Zero absoluto.`, [r`Um cristal perfeito a $0$ K tem entropia zero: dá para medir entropias absolutas.`], r`$S=0$ para cristal perfeito a $0$ K`),
      ex(r`Na combustão do metano formando água líquida, $\Delta H$ ou $\Delta U$ é mais negativo?`, r`$\Delta H=\Delta U+\Delta n\,RT$, com $\Delta n=-2$.`, [r`$\Delta H=\Delta U-2RT$.`], r`$\Delta H$ é mais negativo`),
      ex(r`Numa reação exotérmica, o que acontece com $K$ ao aquecer?`, r`$\ln K=-\frac{\Delta H^\circ}{RT}+\frac{\Delta S^\circ}{R}$ (van 't Hoff).`, [r`Com $\Delta H^\circ<0$, $\ln K$ diminui quando $T$ aumenta.`], r`$K$ diminui`),
    ],
  ],
  moreTopics: [],
};

export const fenomenosSuperficie: Lesson = {
  slug: "fenomenos-de-superficie",
  title: "Fenômenos de Superfície",
  summary: "Tensão superficial, capilaridade, adsorção (Langmuir), coloides e surfactantes.",
  goals: [
    "Explicar a tensão superficial e a capilaridade",
    "Calcular ascensão capilar e pressão de Laplace",
    "Usar a isoterma de Langmuir",
    "Reconhecer coloides, surfactantes e micelas",
  ],
  sections: [
    {
      id: "tensao",
      title: "Tensão superficial e capilaridade",
      blocks: [
        {
          type: "text",
          text: r`Uma molécula no meio do líquido é puxada igualmente para todos os lados; uma na **superfície** é puxada só para dentro. Por isso, aumentar a área da superfície custa energia: a **tensão superficial** $\gamma$ (em N/m ou J/m²). Ela diminui com a temperatura e com **surfactantes**.`,
        },
        {
          type: "formula",
          title: "Ascensão capilar e pressão de Laplace",
          text: r`$$h=\frac{2\gamma\cos\theta}{\rho g r},\qquad\Delta P=\frac{2\gamma}{r}\ (\text{gota ou bolha esférica}).$$ $\theta$ é o ângulo de contato: menor que $90^\circ$ (molha, como água no vidro) o líquido sobe; maior (mercúrio no vidro), desce.`,
        },
      ],
    },
    {
      id: "adsorcao",
      title: "Adsorção",
      blocks: [
        {
          type: "text",
          text: r`**Adsorção** é o acúmulo de moléculas na **superfície** de um sólido (absorção é entrar no volume). É a base de filtros de carvão ativado e de catalisadores.`,
        },
        {
          type: "list",
          items: [
            r`**Fisissorção:** forças de van der Waals, fraca, reversível, pode formar várias camadas.`,
            r`**Quimissorção:** ligação química, forte, específica, uma camada só.`,
          ],
        },
        {
          type: "formula",
          title: "Isoterma de Langmuir",
          text: r`Fração da superfície coberta: $$\theta=\frac{KP}{1+KP}.$$ Supõe monocamada e sítios equivalentes. Forma linear: $\frac1\theta=1+\frac{1}{KP}$.`,
        },
      ],
    },
    {
      id: "coloides",
      title: "Coloides e surfactantes",
      blocks: [
        {
          type: "text",
          text: r`**Coloides** têm partículas de $1$ a $1000$ nm dispersas em outro meio: leite e maionese (emulsões), gelatina (gel), fumaça e neblina (aerossóis). Espalham a luz (**efeito Tyndall**), o que as soluções verdadeiras não fazem.`,
        },
        {
          type: "text",
          text: r`**Surfactantes** têm uma parte polar e uma apolar. Acima da **concentração micelar crítica (CMC)**, se agrupam em **micelas**. Coloides carregados podem ser coagulados com eletrólitos, e íons de carga maior são muito mais eficazes (regra de Schulze-Hardy).`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O que é tensão superficial?`, r`Moléculas da superfície.`, [r`Energia necessária para aumentar a área da superfície.`], r`Energia por unidade de área de superfície`),
      ex(r`O que um detergente faz com a tensão superficial da água?`, r`Surfactante.`, [r`Se acumula na superfície e reduz $\gamma$.`], r`Diminui`),
      ex(r`Diferencie adsorção de absorção.`, r`Superfície x volume.`, [r`Adsorção na superfície; absorção no interior.`], r`Adsorção é na superfície`),
      ex(r`Fisissorção ou quimissorção: qual é mais forte?`, r`Tipo de interação.`, [r`Quimissorção forma ligação química.`], r`Quimissorção`),
      ex(r`Dê dois exemplos de coloide.`, r`Partículas de $1$ a $1000$ nm.`, [r`Leite, maionese, gelatina, neblina.`], r`Leite e gelatina (por exemplo)`),
    ],
    [
      ex(r`Quanto a água sobe num capilar de raio $0{,}5$ mm? ($\gamma=0{,}072$ N/m, $\theta=0$, $\rho=1000$, $g=9{,}8$)`, r`$h=\frac{2\gamma}{\rho gr}$.`, [r`$\frac{0{,}144}{1000\cdot9{,}8\cdot0{,}0005}=\frac{0{,}144}{4{,}9}$.`], r`$\approx2{,}9$ cm`),
      ex(r`Pressão de Laplace numa gota de água de raio $1$ μm.`, r`$\frac{2\gamma}{r}$.`, [r`$\frac{0{,}144}{10^{-6}}$.`], r`$1{,}44\times10^5$ Pa ($\approx1{,}4$ atm)`),
      ex(r`Langmuir com $K=2$ atm$^{-1}$ e $P=0{,}5$ atm. Fração coberta?`, r`$\frac{KP}{1+KP}$.`, [r`$\frac{1}{2}$.`], r`$\theta=0{,}5$`),
      ex(r`O que é a concentração micelar crítica?`, r`Micelas.`, [r`Concentração de surfactante acima da qual se formam micelas.`], r`Início da formação de micelas`),
      ex(r`Como distinguir um coloide de uma solução verdadeira?`, r`Um feixe de luz.`, [r`O coloide espalha a luz e o feixe fica visível.`], r`Efeito Tyndall`),
    ],
    [
      ex(r`Com $K=2$ atm$^{-1}$, que pressão dá $90\%$ de cobertura?`, r`$0{,}9=\frac{2P}{1+2P}$.`, [r`$0{,}9+1{,}8P=2P$.`], r`$4{,}5$ atm`),
      ex(r`Por que o mercúrio desce num tubo capilar de vidro?`, r`Ângulo de contato.`, [r`Não molha o vidro: $\theta>90^\circ$, $\cos\theta<0$.`], r`$\theta>90^\circ$`),
      ex(r`O que acontece com $\gamma$ ao aquecer o líquido?`, r`Interações enfraquecem.`, [r`As moléculas se agitam mais e se atraem menos.`], r`Diminui`),
      ex(r`Por que o carvão ativado é tão bom adsorvente?`, r`Área.`, [r`Tem área superficial enorme (centenas de m² por grama).`], r`Área superficial enorme`),
      ex(r`O que estabiliza uma emulsão como a maionese?`, r`Emulsificante.`, [r`A lecitina da gema age como surfactante entre o óleo e a água.`], r`Um emulsificante (surfactante)`),
    ],
    [
      ex(r`Como linearizar a isoterma de Langmuir para achar $K$?`, r`Inverta.`, [r`$\frac1\theta=1+\frac1K\cdot\frac1P$: o gráfico de $\frac1\theta$ contra $\frac1P$ é uma reta de inclinação $\frac1K$.`], r`$1/\theta$ contra $1/P$`),
      ex(r`Quanto sobe a água num tubo com metade do raio?`, r`$h\propto\frac1r$.`, [r`Raio pela metade, altura em dobro.`], r`O dobro`),
      ex(r`Para coagular um coloide negativo, qual é mais eficaz: $\mathrm{Na^+}$, $\mathrm{Ca^{2+}}$ ou $\mathrm{Al^{3+}}$?`, r`Schulze-Hardy.`, [r`A eficácia cresce muito com a carga do contraíon.`], r`$\mathrm{Al^{3+}}$`),
      ex(r`Qual a forma da isoterma de Freundlich?`, r`Empírica.`, [r`$q=K_FP^{1/n}$ (ou $C^{1/n}$), sem limite de monocamada.`], r`$q=K_FP^{1/n}$`),
      ex(r`Por que gotas pequenas evaporam mais rápido que grandes?`, r`Pressão de Laplace.`, [r`A pressão dentro de uma gota pequena é maior, o que aumenta sua pressão de vapor (equação de Kelvin).`], r`Pressão de vapor maior em gotas pequenas`),
    ],
  ],
  moreTopics: [],
};

export const eletroquimica: Lesson = {
  slug: "eletroquimica",
  title: "Eletroquímica",
  summary: "Oxirredução, pilhas, potenciais padrão, equação de Nernst e eletrólise.",
  goals: [
    "Calcular números de oxidação e balancear reações redox",
    "Montar pilhas e calcular o potencial",
    "Usar a equação de Nernst e ΔG = −nFE",
    "Fazer cálculos de eletrólise com as leis de Faraday",
  ],
  sections: [
    {
      id: "redox",
      title: "Oxirredução",
      blocks: [
        {
          type: "list",
          items: [
            r`**Oxidação:** perda de elétrons, o Nox aumenta. **Redução:** ganho de elétrons, o Nox diminui.`,
            r`Quem se oxida é o **agente redutor**; quem se reduz, o **agente oxidante**.`,
            r`Regras de Nox: substância simples, $0$; $\mathrm{O}$ quase sempre $-2$ (peróxidos, $-1$); $\mathrm{H}$, $+1$ (hidretos metálicos, $-1$); a soma é a carga total.`,
          ],
        },
        {
          type: "example",
          statement: r`Nox do S no $\mathrm{H_2SO_4}$.`,
          steps: [r`$2(+1)+x+4(-2)=0$.`],
          answer: r`$+6$`,
        },
        {
          type: "text",
          text: r`Para balancear redox, iguale os elétrons perdidos e ganhos. Em meio ácido, complete os oxigênios com $\mathrm{H_2O}$ e os hidrogênios com $\mathrm{H^+}$: $\mathrm{MnO_4^-+5Fe^{2+}+8H^+\rightarrow Mn^{2+}+5Fe^{3+}+4H_2O}$.`,
        },
      ],
    },
    {
      id: "pilhas",
      title: "Pilhas",
      blocks: [
        {
          type: "text",
          text: r`Numa **pilha**, uma reação redox espontânea gera corrente. No **ânodo** ocorre a oxidação (polo $-$); no **cátodo**, a redução (polo $+$). Os elétrons vão do ânodo para o cátodo pelo fio; a **ponte salina** mantém as soluções neutras.`,
        },
        {
          type: "formula",
          title: "Potencial da pilha",
          text: r`$$\Delta E^\circ=E^\circ_{cátodo}-E^\circ_{ânodo}$$ (com os potenciais **de redução**). Quem tem $E^\circ$ maior se reduz. Valores: $\mathrm{Zn^{2+}/Zn}$ $-0{,}76$ V; $\mathrm{Fe^{2+}/Fe}$ $-0{,}44$ V; $\mathrm{Cu^{2+}/Cu}$ $+0{,}34$ V; $\mathrm{Ag^+/Ag}$ $+0{,}80$ V.`,
        },
        {
          type: "warning",
          text: r`Multiplicar a semirreação para igualar elétrons **não** multiplica o potencial: $E^\circ$ é uma propriedade intensiva.`,
        },
        {
          type: "formula",
          title: "Nernst e energia livre",
          text: r`$$E=E^\circ-\frac{0{,}0592}{n}\log Q\ \ (25\,^\circ\mathrm{C}),\qquad\Delta G^\circ=-nFE^\circ,\qquad\log K=\frac{nE^\circ}{0{,}0592}.$$ $F=96\,500$ C/mol.`,
        },
      ],
    },
    {
      id: "eletrolise",
      title: "Eletrólise",
      blocks: [
        {
          type: "text",
          text: r`A **eletrólise** força uma reação não espontânea com corrente externa. Aqui o cátodo é o polo $-$ (redução) e o ânodo o $+$ (oxidação). Fundido, o $\mathrm{NaCl}$ dá $\mathrm{Na}$ e $\mathrm{Cl_2}$; em solução aquosa, a água se reduz primeiro e sai $\mathrm{H_2}$, além de $\mathrm{Cl_2}$ e $\mathrm{NaOH}$.`,
        },
        {
          type: "formula",
          title: "Leis de Faraday",
          text: r`Carga $Q=i\,t$. Mols de elétrons $=\frac{Q}{96\,500}$. Depois, use a semirreação: $\mathrm{Cu^{2+}+2e^-\rightarrow Cu}$ precisa de $2$ mol de elétrons por mol de cobre.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Nox do S no $\mathrm{H_2SO_4}$.`, r`Soma zero.`, [r`$2+x-8=0$.`], r`$+6$`),
      ex(r`Oxidação é ganho ou perda de elétrons?`, r`O Nox sobe.`, [r`Perda.`], r`Perda`),
      ex(r`Numa pilha, onde ocorre a oxidação?`, r`Polo negativo.`, [r`Ânodo.`], r`No ânodo`),
      ex(r`$\Delta E^\circ$ da pilha de Daniell (Zn/Cu).`, r`Cátodo menos ânodo.`, [r`$0{,}34-(-0{,}76)$.`], r`$1{,}10$ V`),
      ex(r`Para que serve a ponte salina?`, r`Cargas nas soluções.`, [r`Permite o fluxo de íons e mantém as soluções eletricamente neutras.`], r`Fecha o circuito iônico`),
    ],
    [
      ex(r`Quantos elétrons troca $\mathrm{Zn+Cu^{2+}\rightarrow Zn^{2+}+Cu}$?`, r`Variação do Nox.`, [r`$0\to+2$ e $+2\to0$.`], r`$2$`),
      ex(r`Pilha de $\mathrm{Cu}$ e $\mathrm{Ag}$: potencial e reação.`, r`A prata tem $E^\circ$ maior.`, [r`$0{,}80-0{,}34$; a prata se reduz.`], r`$0{,}46$ V; $\mathrm{Cu+2Ag^+\rightarrow Cu^{2+}+2Ag}$`),
      ex(r`O cobre reduz espontaneamente o $\mathrm{Zn^{2+}}$?`, r`Calcule $\Delta E^\circ$.`, [r`$-0{,}76-0{,}34=-1{,}10$ V.`], r`Não ($\Delta E^\circ<0$)`),
      ex(r`Por que se prende zinco ou magnésio a cascos de navio?`, r`Quem se oxida primeiro.`, [r`São mais redutores que o ferro e se oxidam no lugar dele.`], r`Ânodo de sacrifício`),
      ex(r`$\Delta G^\circ$ da pilha de Daniell.`, r`$-nFE^\circ$.`, [r`$-2\cdot96\,500\cdot1{,}10$.`], r`$\approx-212$ kJ`),
    ],
    [
      ex(r`Potencial da pilha de Daniell com $[\mathrm{Zn^{2+}}]=1$ e $[\mathrm{Cu^{2+}}]=0{,}01$ mol/L.`, r`Nernst com $Q=\frac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]}$.`, [r`$1{,}10-\frac{0{,}0592}{2}\log100=1{,}10-0{,}0592$.`], r`$\approx1{,}04$ V`),
      ex(r`Massa de cobre depositada com $2$ A durante $9650$ s. ($\mathrm{Cu}=63{,}5$)`, r`$Q=it$.`, [r`$19\,300$ C $=0{,}2$ mol de $e^-$, que dão $0{,}1$ mol de Cu.`], r`$6{,}35$ g`),
      ex(r`Produtos da eletrólise do $\mathrm{NaCl}$ fundido.`, r`Só íons $\mathrm{Na^+}$ e $\mathrm{Cl^-}$.`, [r`Cátodo: $\mathrm{Na^++e^-\rightarrow Na}$. Ânodo: $\mathrm{2Cl^-\rightarrow Cl_2+2e^-}$.`], r`$\mathrm{Na}$ no cátodo e $\mathrm{Cl_2}$ no ânodo`),
      ex(r`Balanceie em meio ácido: $\mathrm{MnO_4^-+Fe^{2+}\rightarrow Mn^{2+}+Fe^{3+}}$.`, r`O Mn ganha $5$ elétrons; cada Fe perde $1$.`, [r`$5\,\mathrm{Fe^{2+}}$ por $\mathrm{MnO_4^-}$; $4\,\mathrm{H_2O}$ para os oxigênios e $8\,\mathrm{H^+}$.`], r`$\mathrm{MnO_4^-+5Fe^{2+}+8H^+\rightarrow Mn^{2+}+5Fe^{3+}+4H_2O}$`),
      ex(r`Constante de equilíbrio da reação da pilha de Daniell.`, r`$\log K=\frac{nE^\circ}{0{,}0592}$.`, [r`$\frac{2\cdot1{,}10}{0{,}0592}\approx37$.`], r`$K\approx10^{37}$`),
    ],
    [
      ex(r`Quanto tempo leva para depositar $10{,}8$ g de prata com $5$ A? ($\mathrm{Ag}=108$)`, r`$0{,}1$ mol de Ag precisa de $0{,}1$ mol de $e^-$.`, [r`$Q=9650$ C; $t=\frac{9650}{5}$.`], r`$1930$ s ($\approx32$ min)`),
      ex(r`Potencial da pilha de concentração $\mathrm{Cu|Cu^{2+}(0{,}01)\,||\,Cu^{2+}(1)|Cu}$.`, r`$E^\circ=0$.`, [r`$E=-\frac{0{,}0592}{2}\log\frac{0{,}01}{1}$.`], r`$\approx0{,}059$ V`),
      ex(r`Produtos da eletrólise de $\mathrm{NaCl}$ em água.`, r`A água se reduz antes do $\mathrm{Na^+}$.`, [r`Cátodo: $\mathrm{H_2}$ e $\mathrm{OH^-}$. Ânodo: $\mathrm{Cl_2}$.`], r`$\mathrm{H_2}$, $\mathrm{Cl_2}$ e $\mathrm{NaOH}$ em solução`),
      ex(r`Explique a ferrugem como processo eletroquímico.`, r`Ânodo e cátodo na mesma peça.`, [r`O ferro se oxida ($\mathrm{Fe\rightarrow Fe^{2+}+2e^-}$) e o $\mathrm{O_2}$ com água se reduz em outra região, formando óxidos hidratados.`], r`Uma pilha formada na própria superfície`),
      ex(r`Entre $\mathrm{Zn}$, $\mathrm{Fe}$, $\mathrm{Cu}$ e $\mathrm{Ag}$, qual é o melhor redutor?`, r`Menor $E^\circ$ de redução.`, [r`$-0{,}76$ V.`], r`$\mathrm{Zn}$`),
    ],
  ],
  moreTopics: [],
};

export const cineticaAvancada: Lesson = {
  slug: "cinetica-quimica-avancada",
  title: "Cinética Química Avançada",
  summary: "Leis integradas, meia-vida, Arrhenius, mecanismos e cinética enzimática.",
  goals: [
    "Usar as leis integradas de ordem 0, 1 e 2",
    "Identificar a ordem por gráficos lineares e pela meia-vida",
    "Calcular energia de ativação com dois pontos",
    "Deduzir leis de velocidade de mecanismos e usar Michaelis-Menten",
  ],
  sections: [
    {
      id: "integradas",
      title: "Leis integradas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Ordem 0:** $[A]=[A]_0-kt$; $t_{1/2}=\frac{[A]_0}{2k}$. Reta: $[A]$ contra $t$.`,
            r`**Ordem 1:** $\ln[A]=\ln[A]_0-kt$; $t_{1/2}=\frac{\ln2}{k}$ (não depende de $[A]_0$). Reta: $\ln[A]$ contra $t$.`,
            r`**Ordem 2:** $\frac1{[A]}=\frac1{[A]_0}+kt$; $t_{1/2}=\frac{1}{k[A]_0}$. Reta: $\frac1{[A]}$ contra $t$.`,
          ],
        },
        {
          type: "text",
          text: r`Para descobrir a ordem por dados de concentração e tempo, veja qual dos três gráficos dá uma reta. Outra pista: se a meia-vida não muda ao longo da reação, é primeira ordem.`,
        },
        {
          type: "formula",
          title: "Arrhenius com dois pontos",
          text: r`$$\ln\frac{k_2}{k_1}=\frac{E_a}{R}\left(\frac1{T_1}-\frac1{T_2}\right).$$`,
        },
      ],
    },
    {
      id: "mecanismos",
      title: "Mecanismos",
      blocks: [
        {
          type: "list",
          items: [
            r`Cada **etapa elementar** tem lei de velocidade dada pelos coeficientes; a **molecularidade** é o número de partículas que colidem nela.`,
            r`Se a **primeira** etapa é lenta, ela dá a lei de velocidade.`,
            r`**Pré-equilíbrio:** se uma etapa rápida e reversível vem antes da lenta, escreva o intermediário com a constante de equilíbrio e substitua na lei da etapa lenta.`,
            r`**Estado estacionário:** a concentração de um intermediário reativo fica aproximadamente constante: $\frac{d[I]}{dt}\approx0$.`,
          ],
        },
        {
          type: "example",
          statement: r`$\mathrm{2NO\rightleftharpoons N_2O_2}$ (rápida, $K$) e $\mathrm{N_2O_2+O_2\rightarrow2NO_2}$ (lenta, $k$). Lei de velocidade?`,
          steps: [r`$v=k[\mathrm{N_2O_2}][\mathrm{O_2}]$ e $[\mathrm{N_2O_2}]=K[\mathrm{NO}]^2$.`],
          answer: r`$v=kK[\mathrm{NO}]^2[\mathrm{O_2}]$`,
        },
      ],
    },
    {
      id: "enzimas",
      title: "Cinética enzimática",
      blocks: [
        {
          type: "formula",
          title: "Michaelis-Menten",
          text: r`$$v=\frac{V_{max}[S]}{K_M+[S]}.$$ Quando $[S]=K_M$, $v=\frac{V_{max}}{2}$. Forma linear (Lineweaver-Burk): $\frac1v=\frac{K_M}{V_{max}}\cdot\frac{1}{[S]}+\frac1{V_{max}}$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Lei integrada de primeira ordem.`, r`Logaritmo.`, [r`$\ln[A]=\ln[A]_0-kt$.`], r`$\ln[A]=\ln[A]_0-kt$`),
      ex(r`Lei integrada e meia-vida de ordem zero.`, r`Queda linear.`, [r`$[A]=[A]_0-kt$; metade em $\frac{[A]_0}{2k}$.`], r`$[A]=[A]_0-kt$; $t_{1/2}=[A]_0/2k$`),
      ex(r`Lei integrada e meia-vida de segunda ordem.`, r`Inverso.`, [r`$\frac1{[A]}=\frac1{[A]_0}+kt$.`], r`$t_{1/2}=1/(k[A]_0)$`),
      ex(r`O gráfico de $\ln[A]$ contra $t$ deu uma reta. Qual a ordem?`, r`Forma da lei integrada.`, [r`É a de primeira ordem.`], r`Primeira ordem`),
      ex(r`O que é molecularidade?`, r`Só para etapas elementares.`, [r`Número de partículas que colidem na etapa.`], r`Número de espécies na etapa elementar`),
    ],
    [
      ex(r`Segunda ordem com $k=0{,}5$ M$^{-1}$s$^{-1}$ e $[A]_0=1$ M. Meia-vida?`, r`$\frac1{k[A]_0}$.`, [r`$\frac{1}{0{,}5}$.`], r`$2$ s`),
      ex(r`Mesma reação: concentração em $t=6$ s.`, r`$\frac1{[A]}=1+0{,}5\cdot6$.`, [r`$\frac1{[A]}=4$.`], r`$0{,}25$ M`),
      ex(r`Ordem zero com $k=0{,}01$ M/s e $[A]_0=0{,}5$ M. Quando acaba?`, r`$[A]=0$.`, [r`$\frac{0{,}5}{0{,}01}$.`], r`$50$ s`),
      ex(r`$E_a=50$ kJ/mol. Quanto $k$ aumenta de $300$ para $320$ K?`, r`Arrhenius com dois pontos.`, [r`$\ln\frac{k_2}{k_1}=\frac{50\,000}{8{,}314}\left(\frac1{300}-\frac1{320}\right)\approx6014\cdot2{,}08\times10^{-4}\approx1{,}25$.`], r`Cerca de $3{,}5$ vezes`),
      ex(r`O que representa o fator $A$ de Arrhenius?`, r`$k=Ae^{-E_a/RT}$.`, [r`Frequência de colisões com orientação adequada.`], r`Frequência de colisões efetivas`),
    ],
    [
      ex(r`Mecanismo: $\mathrm{A+B\rightarrow C}$ (lenta) e $\mathrm{C+B\rightarrow D}$ (rápida). Lei de velocidade?`, r`A etapa lenta manda.`, [r`$v=k[\mathrm{A}][\mathrm{B}]$.`], r`$v=k[\mathrm{A}][\mathrm{B}]$`),
      ex(r`$\mathrm{2NO\rightleftharpoons N_2O_2}$ (rápida) e $\mathrm{N_2O_2+O_2\rightarrow2NO_2}$ (lenta). Lei?`, r`Pré-equilíbrio.`, [r`$[\mathrm{N_2O_2}]=K[\mathrm{NO}]^2$.`], r`$v=kK[\mathrm{NO}]^2[\mathrm{O_2}]$`),
      ex(r`A meia-vida de uma reação é a mesma do começo ao fim. Qual a ordem?`, r`Qual $t_{1/2}$ não depende de $[A]$?`, [r`Só a de primeira ordem.`], r`Primeira ordem`),
      ex(r`Michaelis-Menten: quanto vale $v$ quando $[S]=K_M$?`, r`Substitua.`, [r`$\frac{V_{max}K_M}{2K_M}$.`], r`$\frac{V_{max}}{2}$`),
      ex(r`Primeira ordem com $k=0{,}2$ min$^{-1}$: que fração resta após $5$ min?`, r`$e^{-kt}$.`, [r`$e^{-1}$.`], r`$\approx36{,}8\%$`),
    ],
    [
      ex(r`Uma amostra tem $25\%$ do carbono-14 original ($t_{1/2}=5730$ anos). Idade?`, r`Quantas meias-vidas.`, [r`$25\%=\left(\frac12\right)^2$.`], r`$11\,460$ anos`),
      ex(r`$k$ triplica de $300$ para $320$ K. Estime $E_a$.`, r`$\ln3=\frac{E_a}{R}\cdot2{,}08\times10^{-4}$.`, [r`$E_a=\frac{1{,}099\cdot8{,}314}{2{,}08\times10^{-4}}$.`], r`$\approx44$ kJ/mol`),
      ex(r`O que é a aproximação do estado estacionário?`, r`Intermediários reativos.`, [r`Supõe que a concentração do intermediário fica quase constante: sua velocidade de formação iguala a de consumo.`], r`$d[I]/dt\approx0$`),
      ex(r`Como obter $K_M$ e $V_{max}$ num gráfico linear?`, r`Lineweaver-Burk.`, [r`Gráfico de $\frac1v$ contra $\frac1{[S]}$: intercepto $\frac1{V_{max}}$, inclinação $\frac{K_M}{V_{max}}$.`], r`Pelos inversos (duplo-recíproco)`),
      ex(r`Em reações consecutivas $\mathrm{A\rightarrow I\rightarrow P}$, como varia $[\mathrm{I}]$ com o tempo?`, r`Forma e é consumido.`, [r`Começa em zero, passa por um máximo e depois cai.`], r`Sobe até um máximo e depois cai`),
    ],
  ],
  moreTopics: [],
};

export const funcoesInorganicas: Lesson = {
  slug: "funcoes-inorganicas",
  title: "Funções Inorgânicas",
  summary: "Ácidos, bases, sais e óxidos: conceitos, força, nomenclatura e reações.",
  goals: [
    "Reconhecer ácidos, bases, sais e óxidos",
    "Dar nomes e fórmulas",
    "Comparar força de ácidos e bases",
    "Prever produtos de neutralização e o caráter de sais e óxidos",
  ],
  sections: [
    {
      id: "acidos-bases",
      title: "Ácidos e bases",
      blocks: [
        {
          type: "list",
          items: [
            r`**Arrhenius:** ácido libera $\mathrm{H^+}$ (na verdade $\mathrm{H_3O^+}$) em água; base libera $\mathrm{OH^-}$.`,
            r`**Brønsted-Lowry:** ácido **doa** $\mathrm{H^+}$; base **recebe**. Cada ácido tem sua base conjugada ($\mathrm{HSO_4^-/SO_4^{2-}}$).`,
            r`**Lewis:** ácido recebe par de elétrons ($\mathrm{BF_3}$); base doa ($\mathrm{NH_3}$).`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Hidrácidos** (sem O): nome em "-ídrico". $\mathrm{HCl}$, $\mathrm{HBr}$ e $\mathrm{HI}$ são fortes; $\mathrm{HF}$ é moderado.`,
            r`**Oxiácidos:** "-ico" (mais O) e "-oso" (menos O): $\mathrm{HNO_3}$ nítrico, $\mathrm{HNO_2}$ nitroso. Força: subtraia o número de H do número de O: $\ge2$ forte ($\mathrm{HClO_4}$, $\mathrm{H_2SO_4}$), $1$ moderado ($\mathrm{H_3PO_4}$), $0$ fraco ($\mathrm{HClO}$).`,
            r`**Bases:** "hidróxido de ...". Fortes: as dos grupos $1$ e $2$ (exceto $\mathrm{Be}$ e $\mathrm{Mg}$). O $\mathrm{NH_3}$ (amônia) é base fraca.`,
          ],
        },
      ],
    },
    {
      id: "sais",
      title: "Sais",
      blocks: [
        {
          type: "formula",
          title: "Neutralização",
          text: r`Ácido + base $\rightarrow$ sal + água. $\mathrm{H_2SO_4+2NaOH\rightarrow Na_2SO_4+2H_2O}$.`,
        },
        {
          type: "list",
          items: [
            r`**Nomenclatura:** o ânion muda a terminação do ácido: "-ídrico" vira "-eto"; "-ico" vira "-ato"; "-oso" vira "-ito". $\mathrm{NaCl}$ cloreto de sódio; $\mathrm{Na_2SO_4}$ sulfato de sódio; $\mathrm{NaNO_2}$ nitrito de sódio.`,
            r`**Neutralização parcial:** $\mathrm{H_3PO_4+NaOH\rightarrow NaH_2PO_4+H_2O}$ (di-hidrogenofosfato de sódio).`,
            r`**Hidrólise:** sal de ácido forte e base fraca é ácido ($\mathrm{NH_4Cl}$); de ácido fraco e base forte, básico ($\mathrm{Na_2CO_3}$); de forte com forte, neutro ($\mathrm{NaCl}$).`,
          ],
        },
      ],
    },
    {
      id: "oxidos",
      title: "Óxidos",
      blocks: [
        {
          type: "list",
          items: [
            r`**Ácidos** (de não metais): com água formam ácido. $\mathrm{CO_2+H_2O\rightarrow H_2CO_3}$; $\mathrm{SO_3+H_2O\rightarrow H_2SO_4}$ (chuva ácida).`,
            r`**Básicos** (de metais alcalinos e alcalino-terrosos): com água formam base. $\mathrm{CaO+H_2O\rightarrow Ca(OH)_2}$.`,
            r`**Anfóteros:** reagem com ácido e com base ($\mathrm{Al_2O_3}$, $\mathrm{ZnO}$). **Neutros:** $\mathrm{CO}$, $\mathrm{NO}$, $\mathrm{N_2O}$.`,
            r`**Peróxidos:** oxigênio com Nox $-1$ ($\mathrm{H_2O_2}$, $\mathrm{Na_2O_2}$).`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Pela definição de Arrhenius, o que é um ácido?`, r`Íon liberado em água.`, [r`Libera $\mathrm{H^+}$.`], r`Libera $\mathrm{H^+}$ em água`),
      ex(r`Nomes de $\mathrm{HCl}$ e $\mathrm{H_2SO_4}$.`, r`Hidrácido e oxiácido.`, [r`Clorídrico; sulfúrico.`], r`Ácido clorídrico e ácido sulfúrico`),
      ex(r`Nome do $\mathrm{NaOH}$.`, r`Hidróxido de...`, [r`Sódio.`], r`Hidróxido de sódio`),
      ex(r`Que sal se forma de $\mathrm{HCl}$ com $\mathrm{NaOH}$?`, r`Cátion da base, ânion do ácido.`, [r`$\mathrm{Na^+}$ e $\mathrm{Cl^-}$.`], r`$\mathrm{NaCl}$`),
      ex(r`Classifique $\mathrm{CO_2}$ e $\mathrm{CaO}$.`, r`Não metal ou metal.`, [r`$\mathrm{CO_2}$ forma ácido com água; $\mathrm{CaO}$ forma base.`], r`$\mathrm{CO_2}$ ácido; $\mathrm{CaO}$ básico`),
    ],
    [
      ex(r`Equação da neutralização total de $\mathrm{H_2SO_4}$ com $\mathrm{NaOH}$.`, r`Dois $\mathrm{H^+}$.`, [r`Duas bases por ácido.`], r`$\mathrm{H_2SO_4+2NaOH\rightarrow Na_2SO_4+2H_2O}$`),
      ex(r`Nomes de $\mathrm{HNO_3}$ e $\mathrm{HNO_2}$.`, r`Mais O: "-ico".`, [r`Nítrico e nitroso.`], r`Ácido nítrico e ácido nitroso`),
      ex(r`Nomes de $\mathrm{Na_2SO_4}$, $\mathrm{NaNO_2}$ e $\mathrm{KCl}$.`, r`"-ico" vira "-ato", "-oso" vira "-ito", "-ídrico" vira "-eto".`, [r`Sulfato de sódio, nitrito de sódio, cloreto de potássio.`], r`Sulfato de sódio; nitrito de sódio; cloreto de potássio`),
      ex(r`Ordene a força: $\mathrm{HClO_4}$, $\mathrm{H_3PO_4}$, $\mathrm{HClO}$.`, r`O menos H.`, [r`$4-1=3$; $4-3=1$; $1-1=0$.`], r`$\mathrm{HClO_4>H_3PO_4>HClO}$`),
      ex(r`Em $\mathrm{NH_3+H_2O\rightleftharpoons NH_4^++OH^-}$, quem é o ácido e quem é a base de Brønsted?`, r`Quem doa e quem recebe $\mathrm{H^+}$.`, [r`A água doa; a amônia recebe.`], r`Base: $\mathrm{NH_3}$; ácido: $\mathrm{H_2O}$`),
    ],
    [
      ex(r`Fórmula do sulfato de alumínio.`, r`$\mathrm{Al^{3+}}$ e $\mathrm{SO_4^{2-}}$.`, [r`Cruze as cargas.`], r`$\mathrm{Al_2(SO_4)_3}$`),
      ex(r`Quais hidrácidos são fortes?`, r`Halogênios.`, [r`$\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HI}$; o $\mathrm{HF}$ é moderado.`], r`$\mathrm{HCl}$, $\mathrm{HBr}$ e $\mathrm{HI}$`),
      ex(r`Cite um óxido anfótero.`, r`Reage com ácido e com base.`, [r`Óxido de alumínio ou de zinco.`], r`$\mathrm{Al_2O_3}$ (ou $\mathrm{ZnO}$)`),
      ex(r`Classifique as soluções de $\mathrm{NH_4Cl}$, $\mathrm{Na_2CO_3}$ e $\mathrm{NaCl}$.`, r`Ácido e base de origem.`, [r`$\mathrm{NH_4Cl}$: ácido forte e base fraca. $\mathrm{Na_2CO_3}$: ácido fraco e base forte. $\mathrm{NaCl}$: forte com forte.`], r`Ácida; básica; neutra`),
      ex(r`Nox do oxigênio no $\mathrm{H_2O_2}$.`, r`Peróxido.`, [r`$2(+1)+2x=0$.`], r`$-1$`),
    ],
    [
      ex(r`O $\mathrm{BF_3}$ é ácido ou base de Lewis?`, r`O B tem só $6$ elétrons.`, [r`Pode receber um par.`], r`Ácido de Lewis`),
      ex(r`Produto de $\mathrm{H_3PO_4}$ com $\mathrm{NaOH}$ na proporção $1:1$.`, r`Só um H é neutralizado.`, [r`Sobra $\mathrm{H_2PO_4^-}$.`], r`$\mathrm{NaH_2PO_4}$ (di-hidrogenofosfato de sódio)`),
      ex(r`Por que a queima de carvão com enxofre causa chuva ácida?`, r`Óxidos ácidos.`, [r`$\mathrm{S\to SO_2\to SO_3}$, e $\mathrm{SO_3+H_2O\rightarrow H_2SO_4}$.`], r`Formação de óxidos ácidos de enxofre`),
      ex(r`Qual a base conjugada do $\mathrm{HSO_4^-}$?`, r`Tire um $\mathrm{H^+}$.`, [r`$\mathrm{SO_4^{2-}}$.`], r`$\mathrm{SO_4^{2-}}$`),
      ex(r`Fórmula e nome do hidróxido formado pelo $\mathrm{Fe^{3+}}$.`, r`Três $\mathrm{OH^-}$.`, [r`$\mathrm{Fe(OH)_3}$.`], r`$\mathrm{Fe(OH)_3}$, hidróxido de ferro(III) (férrico)`),
    ],
  ],
  moreTopics: [],
};

export const quimicaNuclear: Lesson = {
  slug: "quimica-nuclear",
  title: "Química Nuclear",
  summary: "Radiações, equações nucleares, decaimento, meia-vida, fissão, fusão e energia nuclear.",
  goals: [
    "Reconhecer as emissões α, β e γ",
    "Balancear equações nucleares",
    "Fazer cálculos de meia-vida e datação",
    "Entender fissão, fusão e defeito de massa",
  ],
  sections: [
    {
      id: "emissoes",
      title: "Emissões radioativas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Alfa** ($\alpha$): núcleo de hélio, $^4_2\alpha$. O núcleo perde $2$ prótons e $2$ nêutrons: $A-4$, $Z-2$. Pouco penetrante (para numa folha de papel).`,
            r`**Beta** ($\beta^-$): elétron, $^{0}_{-1}\beta$, que vem de um nêutron virando próton: $A$ igual, $Z+1$. Para numa placa de alumínio.`,
            r`**Pósitron** ($\beta^+$): $^{0}_{+1}\beta$: $Z-1$.`,
            r`**Gama** ($\gamma$): radiação eletromagnética, sem massa nem carga. Muito penetrante (chumbo ou concreto).`,
          ],
        },
        {
          type: "formula",
          title: "Balanceamento",
          text: r`Numa equação nuclear, a soma dos números de massa ($A$) e a soma das cargas ($Z$) se conservam: $^{238}_{92}\mathrm{U}\rightarrow{}^{234}_{90}\mathrm{Th}+{}^4_2\alpha$.`,
        },
      ],
    },
    {
      id: "meia-vida",
      title: "Meia-vida",
      blocks: [
        {
          type: "formula",
          title: "Decaimento",
          text: r`Depois de $n$ meias-vidas, sobra $m=m_0\left(\frac12\right)^n$. Em geral, $N=N_0e^{-\lambda t}$ com $\lambda=\frac{\ln2}{t_{1/2}}$. A **atividade** (decaimentos por segundo, em Bq) é proporcional à quantidade.`,
        },
        {
          type: "text",
          text: r`**Datação por carbono-14** ($t_{1/2}=5730$ anos): seres vivos mantêm uma proporção fixa de $^{14}\mathrm{C}$; depois da morte, ele decai. Medindo quanto sobrou, estima-se a idade.`,
        },
      ],
    },
    {
      id: "energia",
      title: "Fissão, fusão e energia",
      blocks: [
        {
          type: "list",
          items: [
            r`**Fissão:** núcleo pesado se parte em dois menores, liberando nêutrons que podem quebrar outros núcleos (reação em cadeia). Usinas e bomba atômica: $^{235}\mathrm{U}+n\rightarrow{}^{141}\mathrm{Ba}+{}^{92}\mathrm{Kr}+3n$.`,
            r`**Fusão:** núcleos leves se unem ($\,{}^2\mathrm{H}+{}^3\mathrm{H}\rightarrow{}^4\mathrm{He}+n$). É a energia do Sol.`,
          ],
        },
        {
          type: "formula",
          title: "Equivalência massa-energia",
          text: r`$E=mc^2$. O **defeito de massa** (o núcleo pesa menos que a soma de seus prótons e nêutrons) corresponde à energia de ligação: $1$ u equivale a $931{,}5$ MeV.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O que são as radiações $\alpha$, $\beta$ e $\gamma$?`, r`Partícula, partícula, onda.`, [r`$\alpha$: núcleo de He; $\beta$: elétron; $\gamma$: onda eletromagnética.`], r`Núcleo de hélio, elétron e radiação eletromagnética`),
      ex(r`Ordene pelo poder de penetração.`, r`A menor e sem carga passa mais.`, [r`$\gamma>\beta>\alpha$.`], r`$\gamma>\beta>\alpha$`),
      ex(r`O $^{238}_{92}\mathrm{U}$ emite uma partícula $\alpha$. Que núcleo se forma?`, r`$A-4$, $Z-2$.`, [r`$^{234}_{90}$: tório.`], r`$^{234}_{90}\mathrm{Th}$`),
      ex(r`O $^{14}_6\mathrm{C}$ emite $\beta^-$. Que núcleo se forma?`, r`$Z+1$.`, [r`$^{14}_{7}$: nitrogênio.`], r`$^{14}_7\mathrm{N}$`),
      ex(r`O que é meia-vida?`, r`Metade.`, [r`Tempo para metade dos núcleos decair.`], r`Tempo para a amostra cair à metade`),
    ],
    [
      ex(r`$80$ g de um isótopo com $t_{1/2}=5$ dias. Quanto resta após $15$ dias?`, r`$3$ meias-vidas.`, [r`$80\to40\to20\to10$.`], r`$10$ g`),
      ex(r`Que fração resta depois de $4$ meias-vidas?`, r`$\left(\frac12\right)^4$.`, [r`$\frac1{16}$.`], r`$\frac1{16}$`),
      ex(r`Diferencie fissão e fusão.`, r`Quebrar x juntar.`, [r`Fissão divide núcleos pesados; fusão une núcleos leves.`], r`Fissão divide; fusão une`),
      ex(r`Quantas emissões $\alpha$ e $\beta$ levam o $^{238}_{92}\mathrm{U}$ até o $^{206}_{82}\mathrm{Pb}$?`, r`A massa só muda com $\alpha$.`, [r`$\Delta A=32$: $8\,\alpha$, que baixam $Z$ em $16$ (para $76$).`, r`Para chegar a $82$: $6\,\beta$.`], r`$8\,\alpha$ e $6\,\beta$`),
      ex(r`Confira o balanceamento: $^{235}_{92}\mathrm{U}+{}^1_0n\rightarrow{}^{141}_{56}\mathrm{Ba}+{}^{92}_{36}\mathrm{Kr}+3\,{}^1_0n$.`, r`Some $A$ e $Z$ dos dois lados.`, [r`$A$: $236=141+92+3$. $Z$: $92=56+36$.`], r`Está balanceada`),
    ],
    [
      ex(r`Um fóssil tem $\frac18$ do $^{14}\mathrm{C}$ original. Idade? ($t_{1/2}=5730$ anos)`, r`$3$ meias-vidas.`, [r`$3\cdot5730$.`], r`$17\,190$ anos`),
      ex(r`Quanta energia equivale a $1$ g de massa? ($c=3\times10^8$ m/s)`, r`$E=mc^2$.`, [r`$10^{-3}\cdot9\times10^{16}$.`], r`$9\times10^{13}$ J`),
      ex(r`Constante de decaimento do iodo-131 ($t_{1/2}=8$ dias).`, r`$\lambda=\frac{\ln2}{t_{1/2}}$.`, [r`$\frac{0{,}693}{8}$.`], r`$\approx0{,}087$ dia$^{-1}$`),
      ex(r`O que acontece com $Z$ na emissão de pósitron?`, r`Próton vira nêutron.`, [r`$Z$ diminui $1$, $A$ não muda.`], r`$Z-1$`),
      ex(r`Escreva a fusão de deutério com trítio.`, r`Forma hélio e um nêutron.`, [r`$^2_1\mathrm{H}+{}^3_1\mathrm{H}\rightarrow{}^4_2\mathrm{He}+{}^1_0n$.`], r`$^2\mathrm{H}+{}^3\mathrm{H}\rightarrow{}^4\mathrm{He}+n$`),
    ],
    [
      ex(r`Uma amostra tem atividade de $800$ Bq. Quanto após $3$ meias-vidas?`, r`A atividade cai como a quantidade.`, [r`$\frac{800}{8}$.`], r`$100$ Bq`),
      ex(r`Quanto tempo para a atividade cair a $\frac1{10}$, com $t_{1/2}=6$ h?`, r`$\left(\frac12\right)^n=\frac1{10}$.`, [r`$n=\log_210\approx3{,}32$; $3{,}32\cdot6$.`], r`$\approx20$ h`),
      ex(r`O defeito de massa do $^4\mathrm{He}$ é $0{,}0304$ u. Energia de ligação?`, r`$1$ u $=931{,}5$ MeV.`, [r`$0{,}0304\cdot931{,}5$.`], r`$\approx28{,}3$ MeV`),
      ex(r`Por que o tecnécio-99m é usado em exames de imagem?`, r`Tipo de emissão e meia-vida.`, [r`Emite só $\gamma$ (fácil de detectar, pouco dano) e tem meia-vida curta, de cerca de $6$ h.`], r`Emissor $\gamma$ de meia-vida curta`),
      ex(r`O que é uma série radioativa?`, r`Decaimentos sucessivos.`, [r`Sequência de decaimentos de um núcleo pesado até um isótopo estável (como do urânio-238 ao chumbo-206).`], r`Cadeia de decaimentos até um núcleo estável`),
    ],
  ],
  moreTopics: [],
};
