import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const diagramaFases: Lesson = {
  slug: "diagrama-de-fases",
  title: "Diagrama de Fases",
  summary:
    "Fases e microestrutura, diagramas isomorfos e eutéticos, regra da alavanca, reações invariantes e o diagrama ferro-carbono.",
  goals: [
    "Ler fases e composições num diagrama binário",
    "Aplicar a regra da alavanca",
    "Identificar reações eutética, eutetoide e peritética",
    "Usar o diagrama Fe-Fe₃C para prever a microestrutura de aços",
  ],
  sections: [
    {
      id: "conceitos",
      title: "Conceitos e diagrama isomorfo",
      blocks: [
        {
          type: "text",
          text: r`Uma **fase** é uma região homogênea com estrutura e composição próprias. O **limite de solubilidade** é o máximo de soluto que dissolve numa fase. O diagrama de fases mostra, para cada temperatura e composição, que fases existem em equilíbrio.`,
        },
        {
          type: "text",
          text: r`No sistema **isomorfo** (Cu-Ni), os dois metais se dissolvem em qualquer proporção no sólido. Há três regiões: líquido $L$, sólido $\alpha$ e $L+\alpha$, separadas pelas curvas **liquidus** e **solidus**.`,
        },
        {
          type: "formula",
          title: "Regra da alavanca",
          text: r`Numa região bifásica, trace a isoterma (linha de amarração) até as fronteiras: $C_L$ e $C_\alpha$ são as composições das fases. $$W_L=\frac{C_\alpha-C_0}{C_\alpha-C_L},\qquad W_\alpha=\frac{C_0-C_L}{C_\alpha-C_L}$$`,
        },
        {
          type: "example",
          statement: r`Liga Cu-35%Ni a $1250$ °C: $C_L=31{,}5\%$ Ni e $C_\alpha=42{,}5\%$ Ni. Frações das fases?`,
          steps: [r`$W_L=\frac{42{,}5-35}{42{,}5-31{,}5}=\frac{7{,}5}{11}$.`, r`$W_\alpha=1-W_L$.`],
          answer: r`$W_L\approx0{,}68$ e $W_\alpha\approx0{,}32$`,
        },
      ],
    },
    {
      id: "eutetico",
      title: "Diagramas eutéticos e reações invariantes",
      blocks: [
        {
          type: "list",
          items: [
            r`**Eutética:** $L\to\alpha+\beta$ ao resfriar, numa temperatura e composição fixas (Pb-Sn: $183$ °C, $61{,}9\%$ Sn). A microestrutura eutética são lamelas alternadas de $\alpha$ e $\beta$.`,
            r`**Eutetoide:** um sólido vira dois sólidos: $\gamma\to\alpha+\mathrm{Fe_3C}$.`,
            r`**Peritética:** $L+\alpha\to\beta$.`,
          ],
        },
        {
          type: "text",
          text: r`Ligas **hipoeutéticas** (à esquerda do eutético) formam primeiro $\alpha$ primário (proeutético), e o líquido restante vira eutético. **Hipereutéticas** começam com $\beta$ primário.`,
        },
      ],
    },
    {
      id: "ferro-carbono",
      title: "Diagrama ferro-carbeto de ferro",
      blocks: [
        {
          type: "list",
          items: [
            r`**Ferrita** ($\alpha$, CCC): dissolve no máximo $0{,}022\%$ C (a $727$ °C). Mole e dúctil.`,
            r`**Austenita** ($\gamma$, CFC): até $2{,}14\%$ C (a $1147$ °C). Não estável à temperatura ambiente nos aços comuns.`,
            r`**Cementita** ($\mathrm{Fe_3C}$): $6{,}70\%$ C, dura e frágil.`,
            r`**Perlita:** lamelas de ferrita e cementita, formada no eutetoide ($0{,}76\%$ C, $727$ °C).`,
            r`Eutético a $4{,}30\%$ C e $1147$ °C. Aços: até $2{,}14\%$ C; ferros fundidos: acima.`,
          ],
        },
        {
          type: "text",
          text: r`Aço **hipoeutetoide** ($<0{,}76\%$ C): ferrita proeutetoide + perlita. **Hipereutetoide** ($>0{,}76\%$): cementita proeutetoide (nos contornos) + perlita.`,
        },
        {
          type: "warning",
          text: r`Na alavanca do aço logo abaixo de $727$ °C, use $0{,}022\%$ (ferrita) e $0{,}76\%$ (perlita) para separar proeutetoide de perlita, e $0{,}022\%$ e $6{,}70\%$ para as fases ferrita e cementita totais.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quantas fases há numa liga Cu-Ni totalmente líquida?`, r`Líquido homogêneo.`, [r`Uma fase.`], r`$1$`),
      ex(r`Qual a composição do eutetoide no sistema Fe-C?`, r`Perlita.`, [r`$0{,}76\%$ C a $727$ °C.`], r`$0{,}76\%$ C`),
      ex(r`Escreva a reação eutetoide do aço.`, r`Austenita ao resfriar.`, [r`$\gamma\to\alpha+\mathrm{Fe_3C}$.`], r`$\gamma\to\alpha+\mathrm{Fe_3C}$`),
      ex(r`Aço com $0{,}4\%$ C é hipo ou hipereutetoide?`, r`Compare com $0{,}76\%$.`, [r`$0{,}4<0{,}76$.`], r`Hipoeutetoide`),
      ex(r`Qual a estrutura cristalina da austenita?`, r`$\gamma$.`, [r`CFC.`], r`CFC`),
    ],
    [
      ex(r`Liga com $C_0=40$, $C_L=30$ e $C_\alpha=50$ (% B). Frações?`, r`Alavanca.`, [r`$W_L=\frac{50-40}{20}$.`], r`$W_L=0{,}5$ e $W_\alpha=0{,}5$`),
      ex(r`Aço $0{,}4\%$ C logo abaixo de $727$ °C. Fração de perlita?`, r`$\frac{C_0-0{,}022}{0{,}76-0{,}022}$.`, [r`$\frac{0{,}378}{0{,}738}$.`], r`$\approx51\%$ perlita`),
      ex(r`Mesmo aço: fração de ferrita proeutetoide?`, r`$1-W_P$.`, [r`$1-0{,}51$.`], r`$\approx49\%$`),
      ex(r`Pb-Sn com $40\%$ Sn é hipo ou hipereutética?`, r`Eutético a $61{,}9\%$.`, [r`$40<61{,}9$.`], r`Hipoeutética`),
      ex(r`Qual o máximo de carbono que a ferrita dissolve?`, r`Muito pouco.`, [r`$0{,}022\%$ a $727$ °C.`], r`$0{,}022\%$ C`),
    ],
    [
      ex(r`Aço com $1{,}2\%$ C logo abaixo de $727$ °C. Fração de cementita proeutetoide?`, r`$\frac{C_0-0{,}76}{6{,}70-0{,}76}$.`, [r`$\frac{0{,}44}{5{,}94}$.`], r`$\approx7{,}4\%$`),
      ex(r`Aço $0{,}4\%$ C: frações totais de ferrita e cementita abaixo de $727$ °C.`, r`Alavanca entre $0{,}022$ e $6{,}70$.`, [r`$W_{Fe_3C}=\frac{0{,}4-0{,}022}{6{,}678}=0{,}057$.`], r`Ferrita $\approx94{,}3\%$, cementita $\approx5{,}7\%$`),
      ex(r`Pb-Sn com $40\%$ Sn logo acima de $183$ °C ($\alpha$ com $18{,}3\%$, líquido com $61{,}9\%$). Fração de $\alpha$ primário?`, r`Alavanca.`, [r`$W_\alpha=\frac{61{,}9-40}{61{,}9-18{,}3}=\frac{21{,}9}{43{,}6}$.`], r`$\approx50\%$`),
      ex(r`No mesmo caso, que fração vira microestrutura eutética ao passar de $183$ °C?`, r`O líquido restante.`, [r`$W_L=1-0{,}50$.`], r`$\approx50\%$`),
      ex(r`Um aço tem $25\%$ de ferrita proeutetoide. Quanto carbono?`, r`$W_P=0{,}75=\frac{C_0-0{,}022}{0{,}738}$.`, [r`$C_0=0{,}022+0{,}75\cdot0{,}738$.`], r`$\approx0{,}58\%$ C`),
    ],
    [
      ex(r`Descreva o resfriamento lento de um aço $0{,}4\%$ C desde $900$ °C.`, r`Atravesse as linhas A3 e A1.`, [r`A $900$ °C: austenita.`, r`Ao cruzar A3 ($\sim$800 °C), forma ferrita proeutetoide nos contornos; a austenita restante enriquece em C.`, r`A $727$ °C, a austenita com $0{,}76\%$ vira perlita.`], r`Austenita → ferrita proeutetoide + austenita → ferrita + perlita`),
      ex(r`A análise mostra $10\%$ de cementita total num aço resfriado lentamente. Quanto carbono e que microestrutura?`, r`$0{,}10=\frac{C_0-0{,}022}{6{,}678}$.`, [r`$C_0=0{,}022+0{,}668=0{,}69\%$.`], r`$\approx0{,}69\%$ C: hipoeutetoide, quase toda perlita`),
      ex(r`Por que ferros fundidos são bons para peças moldadas?`, r`Ponto de fusão perto do eutético.`, [r`Com $\sim4\%$ C, fundem perto de $1150$ °C, bem abaixo do aço ($\sim1500$ °C), e escoam bem no molde.`], r`Fundem a temperatura mais baixa e têm boa fluidez`),
      ex(r`Regra das fases de Gibbs num ponto eutético binário a pressão constante: quantos graus de liberdade?`, r`$F=C-P+1$.`, [r`$C=2$, $P=3$ ($L,\alpha,\beta$).`], r`$F=0$: ponto invariante`),
      ex(r`Uma liga Cu-Ni resfriada rápido demais pode ter "zonamento" (núcleo rico em Ni). Por quê?`, r`Difusão no sólido.`, [r`O primeiro sólido é rico em Ni; para homogeneizar, o Ni precisa difundir no sólido, o que é lento.`], r`Falta tempo para a difusão homogeneizar o sólido`),
    ],
  ],
  moreTopics: [],
};

export const transformacoesFases: Lesson = {
  slug: "transformacoes-de-fases",
  title: "Transformações de Fases",
  summary:
    "Difusão, nucleação e crescimento, cinética de Avrami, diagramas TTT e de resfriamento contínuo, perlita, bainita e martensita.",
  goals: [
    "Aplicar as leis de Fick e a dependência de Arrhenius da difusão",
    "Explicar nucleação e crescimento e a equação de Avrami",
    "Ler diagramas TTT e CCT",
    "Prever microestruturas de perlita, bainita e martensita",
  ],
  sections: [
    {
      id: "difusao",
      title: "Difusão",
      blocks: [
        {
          type: "formula",
          title: "Leis de Fick e coeficiente de difusão",
          text: r`$$J=-D\frac{dC}{dx},\qquad D=D_0\exp\left(-\frac{Q_d}{RT}\right)$$`,
        },
        {
          type: "formula",
          title: "Sólido semi-infinito",
          text: r`$$\frac{C_x-C_0}{C_s-C_0}=1-\mathrm{erf}\left(\frac{x}{2\sqrt{Dt}}\right)$$ Usado na cementação. Regra prática: para a mesma concentração, $\frac{x^2}{Dt}$ é constante.`,
        },
        {
          type: "text",
          text: r`Difusão **intersticial** (C no Fe) é bem mais rápida que a **substitucional** (precisa de lacunas). Contornos de grão e superfícies também são caminhos rápidos.`,
        },
      ],
    },
    {
      id: "cinetica",
      title: "Nucleação, crescimento e cinética",
      blocks: [
        {
          type: "text",
          text: r`Uma transformação precisa de **nucleação** (formar pequenas partículas da nova fase) e **crescimento**. Perto da temperatura de equilíbrio, a força motriz é pequena e a nucleação lenta; muito abaixo, a difusão fica lenta. Por isso a velocidade passa por um máximo: o "nariz" do diagrama TTT.`,
        },
        {
          type: "formula",
          title: "Equação de Avrami",
          text: r`$$y=1-\exp(-kt^n)$$ $y$ é a fração transformada. A taxa costuma ser dada por $1/t_{0,5}$.`,
        },
      ],
    },
    {
      id: "aco",
      title: "Microestruturas do aço",
      blocks: [
        {
          type: "list",
          items: [
            r`**Perlita grossa** (logo abaixo de $727$ °C) e **perlita fina** (perto do nariz, $\sim$540 °C): mais fina, mais dura.`,
            r`**Bainita** (entre $\sim$540 °C e $M_s$): agulhas de ferrita com cementita fina; dura e tenaz.`,
            r`**Martensita** (resfriamento rápido abaixo de $M_s$): transformação **sem difusão**; o carbono fica preso e a rede vira tetragonal de corpo centrado (TCC). Muito dura e frágil.`,
            r`**Esferoidita:** aquecer perlita ou bainita logo abaixo de $727$ °C por horas: cementita em glóbulos. A mais mole e dúctil.`,
          ],
        },
        {
          type: "text",
          text: r`O **diagrama TTT** vale para tratamentos isotérmicos (resfria rápido até uma temperatura e mantém). O **diagrama CCT** (resfriamento contínuo) é o mais útil na prática: mostra a **taxa crítica de resfriamento** para obter martensita.`,
        },
        {
          type: "warning",
          text: r`A martensita não aparece no diagrama de fases: ela é metaestável. O diagrama de fases só mostra o equilíbrio.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Difusão de C no Fe é intersticial ou substitucional?`, r`Tamanho do átomo.`, [r`O carbono é pequeno e anda pelos interstícios.`], r`Intersticial`),
      ex(r`Qual microestrutura se forma sem difusão?`, r`Cisalhamento da rede.`, [r`A martensita.`], r`Martensita`),
      ex(r`Qual é mais dura: perlita fina ou grossa?`, r`Espaçamento entre lamelas.`, [r`Lamelas mais finas = mais interfaces barrando discordâncias.`], r`Perlita fina`),
      ex(r`O que é o "nariz" do diagrama TTT?`, r`Onde a transformação começa mais cedo.`, [r`A temperatura onde a transformação é mais rápida.`], r`O ponto de transformação mais rápida`),
      ex(r`Fluxo de difusão com $D=10^{-11}$ m²/s e gradiente $-10^{3}$ kg/m⁴.`, r`$J=-D\,dC/dx$.`, [r`$10^{-11}\cdot10^3$.`], r`$10^{-8}$ kg/(m²·s)`),
    ],
    [
      ex(r`$D_0=2{,}3\times10^{-5}$ m²/s e $Q_d=148$ kJ/mol para C no Fe α. $D$ a $500$ °C?`, r`$D=D_0e^{-Q/RT}$ com $T=773$ K.`, [r`$\frac{148\,000}{8{,}314\cdot773}=23{,}03$; $e^{-23{,}03}=1{,}0\times10^{-10}$.`], r`$D\approx2{,}3\times10^{-15}$ m²/s`),
      ex(r`Avrami com $k=0{,}01$ e $n=2$ ($t$ em s). Fração após $10$ s?`, r`$1-e^{-kt^n}$.`, [r`$kt^2=1$; $1-e^{-1}$.`], r`$\approx63\%$`),
      ex(r`Mesmo caso: tempo para $50\%$?`, r`$kt^n=\ln2$.`, [r`$t^2=69{,}3$.`], r`$t\approx8{,}3$ s`),
      ex(r`Para obter martensita num aço eutetoide, o que é preciso?`, r`Diagrama CCT.`, [r`Resfriar mais rápido que a taxa crítica, sem cruzar o nariz, até abaixo de $M_f$.`], r`Resfriar acima da taxa crítica até abaixo de $M_f$`),
      ex(r`Por que a martensita é tão dura?`, r`O que acontece com o carbono?`, [r`O carbono fica preso na rede, que distorce para TCC; quase nenhum sistema de escorregamento funciona.`], r`Carbono supersaturado distorce a rede e trava as discordâncias`),
    ],
    [
      ex(r`Cementação: a $900$ °C, uma concentração é atingida a $0{,}5$ mm em $10$ h. Quanto tempo para $1{,}0$ mm na mesma temperatura?`, r`$x^2/t$ constante.`, [r`$t=10\cdot\left(\frac{1}{0{,}5}\right)^2$.`], r`$40$ h`),
      ex(r`$D$ vale $10^{-14}$ a $600$ °C e $10^{-12}$ m²/s a $800$ °C. Energia de ativação?`, r`$\ln\frac{D_2}{D_1}=\frac QR\left(\frac1{T_1}-\frac1{T_2}\right)$.`, [r`$\ln100=4{,}605$; $\frac1{873}-\frac1{1073}=2{,}135\times10^{-4}$.`, r`$Q=\frac{4{,}605\cdot8{,}314}{2{,}135\times10^{-4}}$.`], r`$Q\approx179$ kJ/mol`),
      ex(r`Aço eutetoide resfriado rápido até $350$ °C e mantido até transformar. Microestrutura?`, r`Abaixo do nariz e acima de $M_s$.`, [r`Região da bainita.`], r`Bainita`),
      ex(r`Aço eutetoide temperado até $250$ °C ($M_s\approx220$ °C), mantido $100$ s (fora da curva de início), depois temperado em água. Resultado?`, r`$100$ s a $250$ °C não inicia bainita.`, [r`Continua austenita; na têmpera final vira martensita.`], r`Martensita`),
      ex(r`Concentração superficial $1{,}2\%$ C, inicial $0{,}2\%$, quer-se $0{,}7\%$ a $x$. Quanto vale $\frac{x}{2\sqrt{Dt}}$? ($\mathrm{erf}(0{,}48)=0{,}50$)`, r`$\frac{0{,}7-0{,}2}{1{,}2-0{,}2}=1-\mathrm{erf}(z)$.`, [r`$0{,}5=1-\mathrm{erf}(z)$; $\mathrm{erf}(z)=0{,}5$.`], r`$z\approx0{,}48$`),
    ],
    [
      ex(r`Com $z=0{,}48$ e $D=1{,}6\times10^{-11}$ m²/s, que tempo para $x=1$ mm?`, r`$\frac{x}{2\sqrt{Dt}}=0{,}48$.`, [r`$\sqrt{Dt}=\frac{10^{-3}}{0{,}96}=1{,}042\times10^{-3}$.`, r`$t=\frac{1{,}085\times10^{-6}}{1{,}6\times10^{-11}}$.`], r`$t\approx6{,}8\times10^4$ s ($\approx19$ h)`),
      ex(r`Por que a velocidade de transformação da austenita passa por um máximo com a temperatura?`, r`Duas tendências opostas.`, [r`Mais perto de $727$ °C: pouca força motriz, nucleação lenta.`, r`Muito abaixo: força motriz alta, mas difusão lenta.`, r`O produto das duas tem um máximo no nariz.`], r`Força motriz cresce e difusão cai ao baixar a temperatura`),
      ex(r`Adicionar Cr, Mo e Ni a um aço desloca as curvas TTT para a direita. Que consequência prática?`, r`Taxa crítica.`, [r`A transformação demora mais: a taxa crítica para martensita cai.`, r`Peças grossas temperam até o núcleo e pode-se usar óleo em vez de água.`], r`Maior temperabilidade: martensita com resfriamento mais lento`),
      ex(r`Avrami: $30\%$ transformado em $20$ s e $80\%$ em $60$ s. Ache $n$.`, r`$\ln[-\ln(1-y)]=\ln k+n\ln t$.`, [r`$\ln(-\ln0{,}7)=\ln0{,}3567=-1{,}031$; $\ln(-\ln0{,}2)=\ln1{,}609=0{,}476$.`, r`$n=\frac{0{,}476+1{,}031}{\ln60-\ln20}=\frac{1{,}507}{1{,}099}$.`], r`$n\approx1{,}37$`),
      ex(r`Um aço eutetoide deve ficar com dureza intermediária e boa tenacidade, sem revenido. Que tratamento isotérmico usar?`, r`Bainita.`, [r`Austenitizar, resfriar rápido até $\sim$300 a 400 °C e manter até completar a transformação.`], r`Austêmpera: transformar isotermicamente em bainita`),
    ],
  ],
  moreTopics: [],
};

export const tratamentoTermico: Lesson = {
  slug: "tratamento-termico",
  title: "Tratamento Térmico",
  summary:
    "Recozimento, normalização, têmpera e revenido, temperabilidade e ensaio Jominy, tratamentos superficiais e endurecimento por precipitação.",
  goals: [
    "Escolher o tratamento térmico pelo objetivo",
    "Explicar a têmpera e o revenido",
    "Interpretar temperabilidade e o ensaio Jominy",
    "Descrever cementação, nitretação e endurecimento por precipitação",
  ],
  sections: [
    {
      id: "recozimentos",
      title: "Recozimentos e normalização",
      blocks: [
        {
          type: "list",
          items: [
            r`**Recozimento pleno:** austenitizar ($\sim$50 °C acima de A3) e resfriar no forno, bem devagar: perlita grossa, mole e usinável.`,
            r`**Normalização:** austenitizar e resfriar ao ar: perlita mais fina, grãos refinados, um pouco mais resistente que o recozido.`,
            r`**Esferoidização:** manter logo abaixo de A1 por horas: esferoidita, a condição mais mole (boa para conformar e usinar aços de alto carbono).`,
            r`**Alívio de tensões:** aquecer moderadamente para reduzir tensões residuais de soldagem ou usinagem.`,
          ],
        },
      ],
    },
    {
      id: "tempera",
      title: "Têmpera e revenido",
      blocks: [
        {
          type: "text",
          text: r`**Têmpera:** austenitizar e resfriar rápido (água, óleo, polímero) para obter martensita. A dureza da martensita depende do **teor de carbono**, não da liga.`,
        },
        {
          type: "text",
          text: r`**Revenido:** aquecer a martensita a $250$ a $650$ °C. O carbono sai e forma carbetos finos (martensita revenida): perde um pouco de dureza e ganha muita tenacidade. Quanto maior a temperatura e o tempo, mais mole e tenaz.`,
        },
        {
          type: "warning",
          text: r`Têmpera em água de peças grossas ou com cantos vivos pode trincar: a superfície vira martensita (que expande) antes do núcleo. **Martêmpera** (resfriar até logo acima de $M_s$, igualar a temperatura e só então resfriar) reduz esse risco.`,
        },
      ],
    },
    {
      id: "temperabilidade",
      title: "Temperabilidade",
      blocks: [
        {
          type: "text",
          text: r`**Temperabilidade** é a capacidade de formar martensita em profundidade. O **ensaio Jominy** tempera só a ponta de uma barra com jato de água e mede a dureza ao longo do comprimento: quanto mais devagar a dureza cai, maior a temperabilidade.`,
        },
        {
          type: "list",
          items: [
            r`Cr, Mo, Ni e Mn aumentam a temperabilidade (deslocam o TTT para a direita).`,
            r`Grão austenítico maior também aumenta a temperabilidade (menos locais para nuclear perlita), mas piora a tenacidade.`,
            r`O meio de têmpera manda: água resfria mais rápido que óleo; agitação ajuda.`,
          ],
        },
      ],
    },
    {
      id: "superficie",
      title: "Tratamentos superficiais e precipitação",
      blocks: [
        {
          type: "list",
          items: [
            r`**Cementação:** enriquecer a superfície com carbono (a $\sim$900 °C) e temperar: superfície dura, núcleo tenaz. Engrenagens.`,
            r`**Nitretação:** difundir nitrogênio a $\sim$500 °C, formando nitretos duros; sem têmpera, pouca distorção.`,
            r`**Têmpera superficial** por indução ou chama: só a casca austenitiza e é temperada.`,
          ],
        },
        {
          type: "text",
          text: r`**Endurecimento por precipitação** (ligas de Al, como 2024 e 6061): (1) **solubilização** na região de uma fase; (2) **têmpera** para manter a solução supersaturada; (3) **envelhecimento**, natural ou artificial, que forma precipitados finos. Envelhecer demais (**superenvelhecimento**) engrossa os precipitados e a resistência cai.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual tratamento deixa o aço mais mole e usinável?`, r`Glóbulos de cementita.`, [r`Esferoidização.`], r`Esferoidização`),
      ex(r`Qual a diferença entre recozimento pleno e normalização?`, r`Velocidade de resfriamento.`, [r`Recozimento: no forno (lento). Normalização: ao ar (mais rápido), perlita mais fina.`], r`O resfriamento: forno no recozimento, ar na normalização`),
      ex(r`Para que serve o revenido?`, r`Martensita é frágil.`, [r`Ganha tenacidade e alivia tensões, perdendo um pouco de dureza.`], r`Dar tenacidade à martensita`),
      ex(r`O que mede o ensaio Jominy?`, r`Dureza ao longo da barra.`, [r`A temperabilidade do aço.`], r`Temperabilidade`),
      ex(r`De que depende a dureza máxima da martensita?`, r`Elemento intersticial.`, [r`Do teor de carbono.`], r`Do teor de carbono`),
    ],
    [
      ex(r`Uma engrenagem precisa de superfície dura e núcleo tenaz. Que tratamento?`, r`Endurecimento superficial.`, [r`Cementação seguida de têmpera e revenido (ou nitretação).`], r`Cementação (ou nitretação)`),
      ex(r`Qual meio de têmpera resfria mais rápido: água ou óleo?`, r`Capacidade de extrair calor.`, [r`A água.`], r`Água`),
      ex(r`Por que adicionar Cr e Mo ao aço de uma peça grossa?`, r`Temperabilidade.`, [r`Atrasam a formação de perlita e permitem martensita até o núcleo.`], r`Para aumentar a temperabilidade`),
      ex(r`Quais as três etapas do endurecimento por precipitação?`, r`Solubilizar, temperar...`, [r`Solubilização, têmpera e envelhecimento.`], r`Solubilização, têmpera e envelhecimento`),
      ex(r`Um aço revenido a $600$ °C fica mais ou menos duro que um revenido a $300$ °C?`, r`Mais carbono sai da martensita.`, [r`Temperatura maior: mais revenido.`], r`Menos duro (e mais tenaz)`),
    ],
    [
      ex(r`O que é superenvelhecimento e por que reduz a resistência?`, r`Tamanho dos precipitados.`, [r`Os precipitados crescem e ficam distantes; as discordâncias passam entre eles com facilidade.`], r`Precipitados grossos e espaçados bloqueiam menos as discordâncias`),
      ex(r`Por que peças com cantos vivos trincam na têmpera em água?`, r`Expansão da martensita e gradientes.`, [r`A superfície e os cantos resfriam e transformam primeiro, com expansão; o núcleo transforma depois e tensiona a casca.`], r`Tensões por transformação desigual entre superfície e núcleo`),
      ex(r`Por que a nitretação causa menos distorção que a cementação?`, r`Temperatura e têmpera.`, [r`É feita a $\sim$500 °C, sem austenitizar e sem têmpera.`], r`Temperatura baixa e nenhuma têmpera`),
      ex(r`Dois aços com $0{,}4\%$ C: um comum (1040) e outro com Cr-Mo (4140). Comparando curvas Jominy, qual cai mais devagar?`, r`Elementos de liga.`, [r`O 4140 tem maior temperabilidade.`], r`O 4140`),
      ex(r`Por que se faz normalização antes da usinagem em peças forjadas?`, r`Grãos grosseiros do forjamento.`, [r`Refina e uniformiza os grãos, aliviando a estrutura irregular do forjamento.`], r`Para refinar e uniformizar a microestrutura`),
    ],
    [
      ex(r`Uma mola de aço $0{,}6\%$ C deve ser dura e resistir a choques. Escreva a sequência de tratamentos.`, r`Têmpera e revenido.`, [r`Austenitizar ($\sim$830 °C), temperar em óleo (martensita), revenir a $\sim$400 a 450 °C.`], r`Austenitizar, temperar em óleo e revenir a temperatura média`),
      ex(r`Uma liga de Al é solubilizada, temperada e deixada em temperatura ambiente. Ela endurece com o tempo?`, r`Envelhecimento natural.`, [r`Sim: ligas como 2024 envelhecem naturalmente em dias.`], r`Sim, por envelhecimento natural`),
      ex(r`Por que o revenido entre $260$ e $320$ °C é evitado em alguns aços?`, r`Fragilização.`, [r`Faixa de fragilidade da martensita revenida: a tenacidade cai em vez de subir.`], r`Fragilização da martensita revenida nessa faixa`),
      ex(r`Uma barra de $100$ mm de aço carbono comum é temperada em água. A dureza será uniforme?`, r`Temperabilidade baixa.`, [r`O núcleo resfria devagar e forma perlita ou bainita; só a casca vira martensita.`], r`Não: casca martensítica e núcleo mais mole`),
      ex(r`Explique por que a martêmpera reduz trincas.`, r`Igualar a temperatura antes de $M_s$.`, [r`Resfria-se até logo acima de $M_s$ e espera-se a peça toda igualar a temperatura.`, r`Depois, a martensita se forma quase ao mesmo tempo em toda a peça.`], r`A martensita se forma de modo uniforme, sem gradiente térmico grande`),
    ],
  ],
  moreTopics: [],
};

export const ligasMetalicas: Lesson = {
  slug: "ligas-metalicas",
  title: "Ligas Metálicas",
  summary:
    "Aços carbono e ligados, classificação SAE/AISI, aços inoxidáveis e ferramenta, ferros fundidos e ligas não ferrosas.",
  goals: [
    "Ler a designação SAE/AISI dos aços",
    "Associar aços e ferros fundidos às suas aplicações",
    "Explicar por que o inox não enferruja",
    "Conhecer as principais ligas de alumínio, cobre, titânio e níquel",
  ],
  sections: [
    {
      id: "acos",
      title: "Aços",
      blocks: [
        {
          type: "list",
          items: [
            r`**Baixo carbono** (até $\sim0{,}25\%$): moles, soldáveis, não temperam bem. Chapas, perfis, estruturas.`,
            r`**Médio carbono** ($0{,}25$ a $0{,}6\%$): temperam e revenem. Eixos, engrenagens, trilhos.`,
            r`**Alto carbono** ($0{,}6$ a $1{,}4\%$): duros, resistentes ao desgaste. Molas, facas, ferramentas.`,
            r`**ARBL** (alta resistência e baixa liga): pequenas adições de Nb, V, Ti com grão fino.`,
          ],
        },
        {
          type: "text",
          text: r`**Designação SAE/AISI:** quatro dígitos. Os dois primeiros dizem a liga (10 = carbono comum, 41 = Cr-Mo, 43 = Ni-Cr-Mo); os dois últimos, o carbono em centésimos de %. Ex.: 1045 tem $0{,}45\%$ C; 4340 é Ni-Cr-Mo com $0{,}40\%$ C.`,
        },
        {
          type: "list",
          items: [
            r`**Inoxidáveis:** pelo menos $\sim11\%$ Cr, que forma uma película fina e aderente de óxido de cromo (passivação). Ferríticos, martensíticos (cutelaria) e austeníticos (304, com $18\%$ Cr e $8\%$ Ni; não magnéticos).`,
            r`**Aços ferramenta:** muito carbono e W, Mo, V, Cr, que formam carbetos duros. Rápidos (HSS) mantêm a dureza em alta temperatura.`,
          ],
        },
      ],
    },
    {
      id: "fundidos",
      title: "Ferros fundidos",
      blocks: [
        {
          type: "list",
          items: [
            r`**Cinzento:** grafita em veios; bom amortecimento de vibrações, frágil em tração. Blocos de motor, bases de máquinas.`,
            r`**Nodular (dúctil):** grafita em nódulos (Mg ou Ce); bem mais dúctil. Virabrequins, tubos.`,
            r`**Branco:** carbono como cementita; muito duro e frágil. Resistência ao desgaste, e base para o maleável.`,
            r`**Maleável:** branco recozido; a cementita vira grafita em rosetas.`,
          ],
        },
      ],
    },
    {
      id: "nao-ferrosas",
      title: "Ligas não ferrosas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Alumínio** ($2{,}7$ g/cm³): leve, resiste à corrosão, conduz bem. Séries: 1xxx (puro), 2xxx (Cu, aeronáutica), 5xxx (Mg, naval), 6xxx (Mg-Si, perfis), 7xxx (Zn, a mais resistente). As 2xxx, 6xxx e 7xxx endurecem por precipitação.`,
            r`**Cobre:** condutor; **latão** (Cu-Zn) e **bronze** (Cu-Sn). Cu-Be pode chegar a $1400$ MPa por precipitação.`,
            r`**Titânio** ($4{,}5$ g/cm³): ótima razão resistência/peso, biocompatível, resiste à corrosão; caro. Ti-6Al-4V em aviões e implantes.`,
            r`**Superligas de níquel:** mantêm resistência e resistem à fluência acima de $1000$ °C. Palhetas de turbinas.`,
            r`**Magnésio** ($1{,}7$ g/cm³): o metal estrutural mais leve.`,
          ],
        },
        {
          type: "example",
          statement: r`Um suporte deve pesar o mínimo para uma dada resistência à tração. Compare aço 4340 ($\sigma_e=1400$ MPa, $7{,}85$ g/cm³) e alumínio 7075 ($\sigma_e=500$ MPa, $2{,}8$ g/cm³) pela resistência específica.`,
          steps: [r`Aço: $\frac{1400}{7{,}85}=178$.`, r`Al: $\frac{500}{2{,}8}=179$.`],
          answer: r`Praticamente iguais ($\approx178$ MPa por g/cm³); a escolha vai por custo, rigidez e fabricação`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quanto carbono tem o aço SAE 1020?`, r`Dois últimos dígitos.`, [r`$20$ centésimos de %.`], r`$0{,}20\%$ C`),
      ex(r`Qual elemento torna o aço inoxidável?`, r`Película passiva.`, [r`O cromo, com pelo menos $\sim11\%$.`], r`Cromo`),
      ex(r`Qual ferro fundido amortece melhor vibrações?`, r`Veios de grafita.`, [r`O cinzento.`], r`Ferro fundido cinzento`),
      ex(r`Latão é cobre com quê?`, r`Cu-Zn ou Cu-Sn?`, [r`Latão: Cu-Zn; bronze: Cu-Sn.`], r`Zinco`),
      ex(r`Qual metal estrutural é o mais leve?`, r`$1{,}7$ g/cm³.`, [r`O magnésio.`], r`Magnésio`),
    ],
    [
      ex(r`O que significa SAE 4140?`, r`41 = família.`, [r`Aço Cr-Mo com $0{,}40\%$ C.`], r`Aço ao Cr-Mo com $0{,}40\%$ C`),
      ex(r`Por que o inox 304 não é atraído por ímã?`, r`Estrutura cristalina.`, [r`O níquel estabiliza a austenita (CFC) à temperatura ambiente, que não é ferromagnética.`], r`É austenítico (CFC), não ferromagnético`),
      ex(r`Qual série de alumínio é usada em perfis de janela?`, r`Mg-Si.`, [r`6xxx (ex.: 6063).`], r`Série 6xxx`),
      ex(r`O que transforma o ferro fundido cinzento em nodular?`, r`Forma da grafita.`, [r`Adição de Mg ou Ce, que deixa a grafita em nódulos.`], r`Adição de magnésio (ou cério)`),
      ex(r`Para palhetas de turbina a $1000$ °C, que classe de liga?`, r`Fluência.`, [r`Superligas de níquel.`], r`Superligas de níquel`),
    ],
    [
      ex(r`Titânio ($\sigma_e=900$ MPa, $4{,}5$ g/cm³) contra aço ($\sigma_e=900$ MPa, $7{,}8$ g/cm³). Quanto mais leve fica uma barra de titânio com a mesma resistência à tração?`, r`Mesma área; massa proporcional à densidade.`, [r`$\frac{4{,}5}{7{,}8}=0{,}577$.`], r`$\approx42\%$ mais leve`),
      ex(r`Por que o aço 1010 não endurece muito na têmpera?`, r`Pouco carbono.`, [r`Martensita com pouco C tem dureza baixa, e a temperabilidade é mínima.`], r`Tem pouco carbono`),
      ex(r`Por que o inox perde a resistência à corrosão perto de soldas ("sensitização")?`, r`Carbetos de cromo.`, [r`Entre $\sim$500 e 800 °C, o Cr forma carbetos nos contornos de grão, deixando a região vizinha com menos de $11\%$ Cr.`], r`Precipitação de carbetos de cromo empobrece os contornos em cromo`),
      ex(r`Como se evita a sensitização?`, r`Menos carbono ou estabilizadores.`, [r`Usar inox de baixo carbono (304L) ou com Ti/Nb, que prendem o carbono.`], r`Inox de baixo carbono (L) ou estabilizado com Ti ou Nb`),
      ex(r`Por que ferro fundido cinzento é ruim em tração mas bom em compressão?`, r`Veios de grafita.`, [r`Os veios agem como trincas que abrem em tração; em compressão, fecham.`], r`Os veios de grafita concentram tensão em tração`),
    ],
    [
      ex(r`Escolha um material para um bisturi: duro, afiado e que não enferruje.`, r`Inox endurecível.`, [r`Inox martensítico (ex.: 420), temperável e resistente à corrosão.`], r`Aço inoxidável martensítico`),
      ex(r`Para uma panela que vai à máquina de lavar e ao fogão: inox 304 ou aço 1020 galvanizado? Por quê?`, r`Contato com alimento e calor.`, [r`O zinco do galvanizado não é adequado em contato com alimentos ácidos e se degrada em alta temperatura.`, r`O 304 é inerte e estável.`], r`Inox 304`),
      ex(r`Uma peça de Al 6061 foi soldada e perdeu resistência perto da solda. Por quê?`, r`Precipitados e calor.`, [r`O calor da solda solubiliza ou engrossa os precipitados (superenvelhecimento) na zona afetada.`], r`A zona afetada perdeu o endurecimento por precipitação`),
      ex(r`Compare a rigidez específica ($E/\rho$) de aço ($207$ GPa, $7{,}85$), alumínio ($69$, $2{,}7$) e titânio ($110$, $4{,}5$).`, r`Divida.`, [r`Aço $26{,}4$; Al $25{,}6$; Ti $24{,}4$ (GPa por g/cm³).`], r`Quase iguais ($\approx25$): ligas leves não ganham em rigidez específica`),
      ex(r`Um virabrequim de alto desempenho: ferro fundido nodular ou aço forjado 4340? Argumente.`, r`Fadiga e tenacidade.`, [r`O nodular é barato e bom para motores comuns.`, r`O 4340 temperado e revenido tem maior resistência à fadiga e tenacidade, essencial em alto desempenho.`], r`Aço 4340 forjado, temperado e revenido`),
    ],
  ],
  moreTopics: [],
};
