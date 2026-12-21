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
          type: "text",
          text: r`A Termodinâmica estuda como a energia se transforma e para onde ela prefere ir. Antes de fazer qualquer conta, definimos o **sistema** (o que estamos observando, como um gás dentro de um cilindro) e a **vizinhança** (todo o resto). Um sistema pode ser **aberto** (troca energia e matéria), **fechado** (troca só energia) ou **isolado** (não troca nem energia nem matéria).`,
        },
        {
          type: "intuition",
          title: "Energia interna como saldo bancário",
          text: r`Pense na **energia interna** $U$ como o saldo da conta do sistema. Só existem dois jeitos de mudar esse saldo: entrando ou saindo **calor** ($q$) por diferença de temperatura, ou entrando ou saindo **trabalho** ($w$) por movimento mecânico (como um pistão subindo ou descendo). A energia total do universo não se cria nem se perde: apenas muda de conta.`,
        },
        {
          type: "formula",
          title: "Primeira lei da Termodinâmica (convenção da química)",
          text: r`$$\Delta U = q + w \qquad\text{e}\qquad w = -P_{\text{ext}}\Delta V \text{ (pressão externa constante)}$$ Aqui, $q$ é o calor **recebido** pelo sistema e $w$ é o trabalho **feito sobre** o sistema. Quando o gás se expande ($\Delta V > 0$) empurrando o ambiente, ele gasta energia própria: por isso $w$ fica negativo.`,
        },
        {
          type: "compare",
          title: "Convenção da Química vs. Convenção da Física",
          left: {
            label: "Química (tudo do ponto de vista do sistema)",
            tone: "good",
            items: [
              r`$\Delta U = q + w$.`,
              r`Trabalho **feito sobre** o sistema: $w > 0$ (compressão).`,
              r`Trabalho **realizado pelo** sistema: $w < 0$ (expansão).`,
            ],
          },
          right: {
            label: "Física (foco em trabalho útil retirado)",
            tone: "neutral",
            items: [
              r`$\Delta U = Q - W$.`,
              r`Trabalho **realizado pelo** sistema: $W > 0$ (expansão).`,
              r`O valor físico de $\Delta U$ é idêntico — basta ser coerente.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Volume constante ($\Delta V = 0$):** não há trabalho de expansão ($w=0$), logo $\Delta U = q_V$.`,
            r`**Pressão constante:** definimos a **entalpia** $H = U + PV$, e o calor trocado a pressão constante mede diretamente $\Delta H = q_P$. Para reações com gases ideais, $\Delta H = \Delta U + \Delta n_{\text{gás}}\,RT$.`,
            r`**Gás ideal em expansão isotérmica reversível:** como a energia interna de um gás ideal depende apenas da temperatura, em processo isotérmico $\Delta U = 0$, e $w = -nRT\ln\dfrac{V_2}{V_1}$ (logo $q = -w$). Use $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$ para obter energia em joules.`,
            r`**Conversão de unidades essencial:** $1\text{ L}\cdot\text{atm} = 101{,}3\text{ J}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Trabalho de expansão e Primeira Lei",
          open: true,
          statement: r`Um gás expande de $2{,}0\text{ L}$ para $5{,}0\text{ L}$ contra uma pressão externa constante de $1{,}0\text{ atm}$, enquanto recebe $500\text{ J}$ de calor. Calcule $w$ e $\Delta U$ em joules.`,
          understand: r`Como a pressão externa é constante, usamos $w = -P_{\text{ext}}\Delta V$, convertemos $\text{L}\cdot\text{atm}$ para joules e só então somamos com $q$ na Primeira Lei.`,
          steps: [
            r`**Calcule a variação de volume:** $$\Delta V = V_2 - V_1 = 5{,}0 - 2{,}0 = +3{,}0\text{ L}.$$`,
            r`**Calcule o trabalho em $\text{L}\cdot\text{atm}$ e converta para joules:** $$w = -P_{\text{ext}}\Delta V = -(1{,}0\text{ atm})(3{,}0\text{ L}) = -3{,}0\text{ L}\cdot\text{atm}.$$ Multiplicando por $101{,}3\text{ J}/(\text{L}\cdot\text{atm})$: $$w = -3{,}0 \cdot 101{,}3 \approx -304\text{ J}.$$`,
            r`**Aplique a Primeira Lei ($\Delta U = q + w$):** o gás recebeu $q = +500\text{ J}$, então $$\Delta U = 500 + (-304) = +196\text{ J}.$$`,
          ],
          answer: r`$w \approx -304\text{ J}$ e $\Delta U \approx +196\text{ J}$`,
          pitfalls: [
            r`Somar $q$ em joules diretamente com $w$ em $\text{L}\cdot\text{atm}$ sem multiplicar por $101{,}3$.`,
            r`Esquecer o sinal negativo na expansão: expandir custa energia ao gás, então $w < 0$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um gás recebe $100\text{ J}$ de calor e realiza $40\text{ J}$ de trabalho ao expandir um pistão. Qual é o valor de $\Delta U$?`,
          options: [
            {
              label: r`$+140\text{ J}$`,
              feedback: r`Atenção ao sinal do trabalho! Se o gás **realizou** $40\text{ J}$ de trabalho ao expandir, ele perdeu essa energia, logo $w = -40\text{ J}$ na convenção da química.`,
            },
            {
              label: r`$+60\text{ J}$`,
              correct: true,
              feedback: r`Isso mesmo! Recebeu calor ($q = +100\text{ J}$) e realizou trabalho sobre o ambiente ($w = -40\text{ J}$), então $\Delta U = 100 + (-40) = +60\text{ J}$.`,
            },
            {
              label: r`$-60\text{ J}$`,
              feedback: r`Sinais invertidos: o gás ganhou $100\text{ J}$ na forma de calor e gastou apenas $40\text{ J}$ realizando trabalho, então o saldo $\Delta U$ ainda é positivo.`,
            },
          ],
        },
      ],
    },
    {
      id: "entropia",
      title: "Entropia e segunda lei",
      blocks: [
        {
          type: "text",
          text: r`A Primeira Lei diz que a energia se conserva, mas não explica por que um café quente esfria sozinho e nunca esquenta puxando calor do ar ao redor. Quem dá essa direção aos fenômenos é a **Segunda Lei**, por meio de uma grandeza chamada **entropia** ($S$).`,
        },
        {
          type: "intuition",
          title: "Entropia não é apenas 'bagunça': é probabilidade",
          text: r`A entropia $S$ mede **de quantas maneiras microscópicas diferentes** as partículas e a energia de um sistema podem se distribuir. Quando você abre um frasco de perfume num canto da sala, existem milhões de vezes mais arranjos possíveis com o gás espalhado pela sala do que todo preso no frasco. Por isso os processos espontâneos evoluem para estados com mais possibilidades: **num processo espontâneo, a entropia do universo aumenta** ($\Delta S_{\text{univ}} = \Delta S_{\text{sist}} + \Delta S_{\text{viz}} > 0$).`,
        },
        {
          type: "list",
          items: [
            r`**Quando $\Delta S > 0$ no sistema:** quando um sólido funde, um líquido evapora, a reação produz mais mols de gás ($\Delta n_{\text{gás}} > 0$), um gás se expande ou a temperatura aumenta (partículas mais agitadas ocupam mais níveis de energia).`,
            r`**Terceira lei:** um cristal perfeito a $0\text{ K}$ (zero absoluto) tem apenas um arranjo possível, logo $S = 0$. Isso permite medir entropias absolutas de substâncias em tabelas.`,
          ],
        },
        {
          type: "formula",
          title: "Como calcular ΔS nos casos clássicos",
          text: r`$$\Delta S_{\text{fase}} = \frac{\Delta H_{\text{fase}}}{T_{\text{fase}}} \qquad \Delta S_{\text{aquecimento}} = nC\ln\frac{T_2}{T_1} \qquad \Delta S_{\text{gás ideal, }T\text{ cte}} = nR\ln\frac{V_2}{V_1}$$`,
        },
        {
          type: "formula",
          title: "Máquina térmica e ciclo de Carnot",
          text: r`Nenhuma máquina térmica converte $100\%$ de calor em trabalho, pois parte da energia precisa ser rejeitada para a fonte fria para que a entropia do universo não diminua. Entre uma fonte quente ($T_{\text{quente}}$) e uma fria ($T_{\text{fria}}$), a eficiência máxima teórica é: $$\eta = 1 - \frac{T_{\text{fria}}}{T_{\text{quente}}}$$`,
        },
        {
          type: "warning",
          text: r`Em todas as fórmulas de entropia e na eficiência de Carnot, a temperatura $T$ **precisa estar em kelvin** ($T(\text{K}) = T(^\circ\mathrm{C}) + 273{,}15$). Usar graus Celsius invalida o cálculo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Entropia na mudança de fase e ciclo de Carnot",
          open: true,
          statement: r`Calcule a variação de entropia na vaporização de $1{,}0\text{ mol}$ de água a $100\,^\circ\mathrm{C}$ ($\Delta H_{\text{vap}} = 40{,}7\text{ kJ/mol}$) e a eficiência máxima de uma máquina operando entre $500\text{ K}$ e $300\text{ K}$.`,
          understand: r`Na mudança de fase a temperatura é constante, então dividimos $\Delta H$ por $T$ em kelvin. Na máquina térmica, aplicamos diretamente Carnot.`,
          steps: [
            r`**Converta os dados para unidades compatíveis:** $T = 100 + 273 = 373\text{ K}$ e $\Delta H_{\text{vap}} = 40\,700\text{ J/mol}$.`,
            r`**Calcule $\Delta S_{\text{vap}}$:** $$\Delta S = \frac{\Delta H}{T} = \frac{40\,700\text{ J/mol}}{373\text{ K}} \approx +109{,}1\text{ J/(mol}\cdot\text{K)}.$$ O sinal positivo faz sentido: passar de líquido para gás aumenta muito a liberdade das moléculas.`,
            r`**Calcule a eficiência de Carnot:** $$\eta = 1 - \frac{T_{\text{fria}}}{T_{\text{quente}}} = 1 - \frac{300}{500} = 1 - 0{,}60 = 0{,}40 = 40\%.$$`,
          ],
          answer: r`$\Delta S \approx 109{,}1\text{ J/(mol}\cdot\text{K)}$ e $\eta = 40\%$`,
          takeaway: r`Entropia costuma ser expressa em $\text{J/K}$ (e não $\text{kJ/K}$): converta $\Delta H$ para joules antes de dividir por $T$.`,
        },
      ],
    },
    {
      id: "gibbs",
      title: "Energia livre de Gibbs",
      blocks: [
        {
          type: "text",
          text: r`Para prever se uma reação ocorre usando a Segunda Lei diretamente, você precisaria calcular $\Delta S$ do sistema **e** da vizinhança. A **energia livre de Gibbs** ($G$) resolve esse incômodo combinando entalpia e entropia numa única grandeza do próprio sistema.`,
        },
        {
          type: "intuition",
          title: "De onde vem ΔG = ΔH − TΔS?",
          text: r`A pressão e temperatura constantes, o calor trocado com a vizinhança é $-\Delta H$, então $\Delta S_{\text{viz}} = -\dfrac{\Delta H}{T}$. Substituindo na Segunda Lei ($\Delta S_{\text{univ}} = \Delta S - \dfrac{\Delta H}{T} > 0$) e multiplicando tudo por $-T$, o sinal da desigualdade inverte e nasce $\Delta G = \Delta H - T\Delta S < 0$.`,
        },
        {
          type: "formula",
          title: "Critério de espontaneidade a T e P constantes",
          text: r`$$\Delta G = \Delta H - T\Delta S$$ A temperatura e pressão constantes: $\Delta G < 0$ indica processo **espontâneo**; $\Delta G = 0$ indica **equilíbrio**; $\Delta G > 0$ indica processo **não espontâneo** (o sentido inverso é que é espontâneo).`,
        },
        {
          type: "list",
          items: [
            r`**$\Delta H < 0$ e $\Delta S > 0$:** os dois termos ajudam ($\Delta G < 0$ sempre) $\implies$ **espontâneo em qualquer temperatura**.`,
            r`**$\Delta H > 0$ e $\Delta S < 0$:** os dois termos atrapalham ($\Delta G > 0$ sempre) $\implies$ **nunca é espontâneo**.`,
            r`**$\Delta H < 0$ e $\Delta S < 0$:** a entalpia ajuda, mas $-T\Delta S > 0$ atrapalha $\implies$ **espontâneo a baixa temperatura** (abaixo de $T = \Delta H / \Delta S$).`,
            r`**$\Delta H > 0$ e $\Delta S > 0$:** a entalpia atrapalha, mas $-T\Delta S < 0$ ajuda $\implies$ **espontâneo a alta temperatura** (acima da temperatura de inversão $T = \dfrac{\Delta H}{\Delta S}$).`,
          ],
        },
        {
          type: "warning",
          text: r`Armadilha clássica de prova: em tabelas, $\Delta H$ quase sempre vem em **kJ** e $\Delta S$ em **J/K**. Antes de fazer $\Delta H - T\Delta S$, passe os dois para a **mesma unidade** (ambos em kJ ou ambos em J)!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Espontaneidade e temperatura de inversão",
          open: true,
          statement: r`Uma reação tem $\Delta H = -100\text{ kJ}$ e $\Delta S = -200\text{ J/K}$. Ela é espontânea a $300\text{ K}$? Acima de que temperatura deixa de ser espontânea?`,
          understand: r`Como $\Delta H < 0$ e $\Delta S < 0$, a reação só é espontânea em temperaturas baixas. Precisamos igualar as unidades de $\Delta H$ e $\Delta S$, calcular $\Delta G$ a $300\text{ K}$ e achar o $T$ em que $\Delta G = 0$.`,
          steps: [
            r`**Uniformize as unidades:** passando $\Delta S$ para $\text{kJ/K}$ (dividindo por $1000$), temos $\Delta S = -0{,}200\text{ kJ/K}$.`,
            r`**Calcule $\Delta G$ a $300\text{ K}$:** $$\Delta G = -100 - 300\cdot(-0{,}200) = -100 + 60 = -40\text{ kJ}.$$ Como $\Delta G < 0$, a reação **é espontânea** a $300\text{ K}$.`,
            r`**Encontre a temperatura de inversão ($\Delta G = 0$):** $$0 = \Delta H - T\Delta S \implies T = \frac{\Delta H}{\Delta S} = \frac{-100\text{ kJ}}{-0{,}200\text{ kJ/K}} = 500\text{ K}.$$ Acima de $500\text{ K}$, o termo $+T|\Delta S|$ supera $|\Delta H|$, tornando $\Delta G > 0$.`,
          ],
          answer: r`É espontânea a $300\text{ K}$ ($\Delta G = -40\text{ kJ}$); deixa de ser espontânea acima de $500\text{ K}$`,
        },
        {
          type: "formula",
          title: "Ligação entre ΔG° e a constante de equilíbrio K",
          text: r`$$\Delta G^\circ = -RT\ln K \quad\Longleftrightarrow\quad K = e^{-\Delta G^\circ/(RT)} \qquad\text{e}\qquad \ln K = -\frac{\Delta H^\circ}{RT} + \frac{\Delta S^\circ}{R}\text{ (van 't Hoff)}$$ Use $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$ e $\Delta G^\circ$ em $\text{J/mol}$. Quando $\Delta G^\circ < 0$, temos $\ln K > 0$, ou seja, $K > 1$ (produtos favorecidos no equilíbrio). Pela equação de van 't Hoff, numa reação exotérmica ($\Delta H^\circ < 0$), aumentar $T$ diminui $K$.`,
        },
        {
          type: "checkpoint",
          question: r`Se uma reação tem constante de equilíbrio $K = 10^{-5}$ a $298\text{ K}$, o que podemos afirmar sobre $\Delta G^\circ$?`,
          options: [
            {
              label: r`$\Delta G^\circ < 0$, porque $K$ é positivo`,
              feedback: r`Cuidado: $K$ é **sempre** positivo, mas aqui $K < 1$, então $\ln K < 0$. Como $\Delta G^\circ = -RT\ln K$, o sinal de menos com o negativo de $\ln K$ dá $\Delta G^\circ > 0$.`,
            },
            {
              label: r`$\Delta G^\circ > 0$, porque $K < 1$`,
              correct: true,
              feedback: r`Exato! Como $K = 10^{-5} < 1$, temos $\ln K < 0$, e portanto $\Delta G^\circ = -RT\ln K > 0$ (os reagentes predominam nas condições padrão).`,
            },
          ],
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
          text: r`Em quase toda reação química, pensamos no volume inteiro do frasco; porém, na interface entre líquido e ar — ou entre um gás e um sólido — as moléculas vivem um ambiente assimétrico que controla fenômenos como gotas esféricas, insetos andando na água, filtros e catalisadores.`,
        },
        {
          type: "intuition",
          title: "Por que a superfície se comporta como uma película esticada?",
          text: r`Uma molécula no interior de um líquido é puxada com a mesma força para todos os lados pelas vizinhas. Já uma molécula na **superfície** não tem líquido acima dela, então sente uma puxada líquida para dentro. Para trazer moléculas do interior até a superfície (aumentando a área), é preciso gastar energia. Essa energia por unidade de área é a **tensão superficial** $\gamma$ (em $\text{N/m}$ ou $\text{J/m}^2$).`,
        },
        {
          type: "formula",
          title: "Ascensão capilar e pressão de Laplace",
          text: r`$$h = \frac{2\gamma\cos\theta}{\rho g r} \qquad\text{e}\qquad \Delta P = \frac{2\gamma}{r}\text{ (gota ou bolha esférica)}$$ Aqui, $\rho$ é a densidade do líquido, $g$ é a gravidade, $r$ é o raio (do tubo ou da gota) e $\theta$ é o ângulo de contato entre o líquido e a parede.`,
        },
        {
          type: "compare",
          title: "Quando o líquido sobe vs. Quando desce no capilar",
          left: {
            label: "Molha o vidro (θ < 90°)",
            tone: "good",
            items: [
              r`Ex.: água em vidro limpo ($\theta \approx 0^\circ$).`,
              r`Adesão líquido–vidro é forte; $\cos\theta > 0 \implies h > 0$ (o líquido **sobe**).`,
              r`Menisco côncavo (bordas sobem pela parede).`,
            ],
          },
          right: {
            label: "Não molha o vidro (θ > 90°)",
            tone: "neutral",
            items: [
              r`Ex.: mercúrio no vidro ($\theta \approx 140^\circ$).`,
              r`Coesão do líquido vence a adesão; $\cos\theta < 0 \implies h < 0$ (o líquido **desce**).`,
              r`Menisco convexo (curvado para cima no centro).`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**O que reduz $\gamma$:** aumentar a temperatura (agitação térmica enfraquece a atração entre moléculas) ou adicionar **surfactantes** (detergentes se acumulam na superfície e quebram a coesão).`,
            r`**Consequência da pressão de Laplace:** quanto menor o raio $r$ de uma gota, maior a pressão interna ($\Delta P = 2\gamma/r$), o que eleva sua pressão de vapor (equação de Kelvin). Por isso **gotas muito pequenas evaporam mais rápido** que gotas grandes.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Ascensão capilar e pressão interna",
          open: true,
          statement: r`Calcule quanto a água ($\gamma = 0{,}072\text{ N/m}$, $\rho = 1000\text{ kg/m}^3$, $\theta = 0^\circ$) sobe em um tubo capilar de vidro com raio $r = 0{,}5\text{ mm}$ ($g = 9{,}8\text{ m/s}^2$).`,
          understand: r`É uma aplicação direta de $h = \frac{2\gamma\cos\theta}{\rho g r}$, mas exigindo cuidado com o Sistema Internacional: o raio dado em milímetros deve ser passado para metros.`,
          steps: [
            r`**Converta o raio para metros:** $$r = 0{,}5\text{ mm} = 0{,}5\times 10^{-3}\text{ m} = 5\times 10^{-4}\text{ m}.$$ Como $\theta = 0^\circ$, temos $\cos 0^\circ = 1$.`,
            r`**Substitua na fórmula de Jurin:** $$h = \frac{2\cdot 0{,}072\cdot 1}{1000 \cdot 9{,}8 \cdot 5\times 10^{-4}} = \frac{0{,}144}{4{,}9} \approx 0{,}0294\text{ m}.$$`,
            r`**Passe para centímetros:** $0{,}0294\text{ m} \approx 2{,}9\text{ cm}$.`,
          ],
          answer: r`$h \approx 2{,}9\text{ cm}$`,
          pitfalls: [
            r`Deixar o raio em milímetros ($0{,}5$) ou usar $\rho = 1\text{ g/cm}^3$ misturado com $\gamma$ em $\text{N/m}$: no SI, a densidade da água é $1000\text{ kg/m}^3$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se trocarmos o capilar do exemplo por outro de vidro com a **metade do raio** ($r/2$), o que acontece com a altura $h$ da coluna de água?`,
          options: [
            {
              label: r`Cai pela metade`,
              feedback: r`Olhe para onde $r$ está na fórmula $h = \frac{2\gamma\cos\theta}{\rho g r}$: o raio fica no **denominador**, então $h$ e $r$ são inversamente proporcionais.`,
            },
            {
              label: r`Dobra`,
              correct: true,
              feedback: r`Perfeito! Como $h \propto 1/r$, dividir o raio por $2$ multiplica a altura por $2$ (tubos mais finos puxam a água mais alto).`,
            },
          ],
        },
      ],
    },
    {
      id: "adsorcao",
      title: "Adsorção",
      blocks: [
        {
          type: "text",
          text: r`**Adsorção** é a fixação de moléculas de um gás ou líquido apenas na **superfície** de um sólido (o *adsorvente*). Não confunda com **absorção**, em que a substância penetra por todo o volume interno (como água numa esponja). Materiais como o **carvão ativado** são excelentes adsorventes porque têm poros microscópicos que geram centenas de $\text{m}^2$ de área por grama.`,
        },
        {
          type: "compare",
          title: "Fisissorção vs. Quimissorção",
          left: {
            label: "Fisissorção (física)",
            tone: "neutral",
            items: [
              r`Forças fracas de van der Waals (baixo calor envolvido).`,
              r`Reversível com facilidade e pouco específica.`,
              r`Pode formar **várias camadas** (multicamadas).`,
            ],
          },
          right: {
            label: "Quimissorção (química)",
            tone: "good",
            items: [
              r`Forma ligação química real com a superfície (alta energia).`,
              r`Específica e geralmente difícil de reverter.`,
              r`Limita-se a **uma única camada** (monocamada).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Isoterma de Langmuir (e forma linear)",
          text: r`Para adsorção em **monocamada** com sítios equivalentes e sem interação entre moléculas vizinhas, a fração da superfície coberta ($\theta$, entre $0$ e $1$) à pressão $P$ é: $$\theta = \frac{KP}{1+KP} \qquad\Longleftrightarrow\qquad \frac{1}{\theta} = 1 + \frac{1}{K}\cdot\frac{1}{P}$$ Aqui, $K$ é a constante de equilíbrio de adsorção (quanto maior $K$, mais fortemente o gás se prende). Na forma linear, plotar $\frac{1}{\theta}$ contra $\frac{1}{P}$ dá uma reta de inclinação $\frac{1}{K}$. *(Quando há multicamadas ou superfície heterogênea, costuma-se usar a isoterma empírica de Freundlich: $q = K_F P^{1/n}$.)*`,
        },
        {
          type: "intuition",
          title: "Por que a curva de Langmuir estabiliza num platô?",
          text: r`Em pressões baixas ($KP \ll 1$), quase todos os sítios da superfície estão vazios, então $\theta \approx KP$ cresce proporcionalmente à pressão. Já em pressões muito altas ($KP \gg 1$), o termo $1$ do denominador fica desprezível e $\theta \approx \frac{KP}{KP} = 1$: a monocamada saturou e não há mais onde adsorver.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Usando a isoterma de Langmuir",
          open: true,
          statement: r`Um gás adsorve sobre um sólido segundo Langmuir com $K = 2{,}0\text{ atm}^{-1}$. Qual é a fração coberta a $P = 0{,}5\text{ atm}$? E que pressão é necessária para atingir $90\%$ de cobertura?`,
          understand: r`Na primeira pergunta substituímos $K$ e $P$ direto na fórmula; na segunda, fixamos $\theta = 0{,}90$ e isolamos $P$.`,
          steps: [
            r`**Fração coberta a $P = 0{,}5\text{ atm}$:** $$\theta = \frac{KP}{1+KP} = \frac{2{,}0\cdot 0{,}5}{1 + 2{,}0\cdot 0{,}5} = \frac{1}{1+1} = 0{,}50\text{ }(50\%).$$`,
            r`**Pressão para $\theta = 0{,}90$:** substitua $\theta = 0{,}90$ e $K = 2{,}0$: $$0{,}90 = \frac{2P}{1+2P} \implies 0{,}90(1+2P) = 2P.$$`,
            r`**Isole $P$:** $$0{,}90 + 1{,}8P = 2P \implies 0{,}90 = 0{,}2P \implies P = \frac{0{,}90}{0{,}2} = 4{,}5\text{ atm}.$$`,
          ],
          answer: r`$\theta = 0{,}50$ a $0{,}5\text{ atm}$; e $P = 4{,}5\text{ atm}$ para $90\%$ de cobertura`,
          takeaway: r`Note que dobrar ou triplicar a cobertura perto da saturação exige pressões bem maiores, porque os sítios livres vão ficando raros.`,
        },
      ],
    },
    {
      id: "coloides",
      title: "Coloides e surfactantes",
      blocks: [
        {
          type: "text",
          text: r`Entre uma **solução verdadeira** (partículas menores que $1\text{ nm}$, invisíveis até a luz) e uma suspensão grosseira (partículas $> 1000\text{ nm}$ que decantam rápido), ficam os **coloides**: dispersões com partículas entre $1\text{ nm}$ e $1000\text{ nm}$. Por terem tamanho comparável ao comprimento de onda da luz visível, os coloides espalham um feixe de luz tornando o caminho luminoso visível — é o **efeito Tyndall**, que as soluções verdadeiras não apresentam.`,
        },
        {
          type: "compare",
          title: "Solução verdadeira vs. Coloide vs. Suspensão",
          left: {
            label: "Solução verdadeira (< 1 nm)",
            tone: "good",
            items: [
              r`Homogênea em qualquer escala (íons ou moléculas isoladas).`,
              r`Não espalha luz (sem efeito Tyndall) e não decanta.`,
              r`Ex.: sal ou açúcar dissolvido em água.`,
            ],
          },
          right: {
            label: "Coloide (1–1000 nm) vs. Suspensão (> 1000 nm)",
            tone: "neutral",
            items: [
              r`Coloide exibe **efeito Tyndall**, não sedimenta espontaneamente e passa por papel de filtro comum.`,
              r`Suspensão (ex.: areia na água) é turva, sedimenta pela gravidade e fica retida em filtro comum.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Emulsões** (líquido em líquido): leite, maionese.`,
            r`**Géis** (líquido preso em rede sólida): gelatina.`,
            r`**Aerossóis** (sólido ou líquido em gás): fumaça, neblina.`,
          ],
        },
        {
          type: "intuition",
          title: "Como funcionam surfactantes e micelas",
          text: r`Um **surfactante** (sabão, detergente, lecitina da gema) é uma molécula anfifílica: tem uma cabeça **polar** (ama água) e uma cauda **apolar** (ama óleo e foge da água). Em baixa concentração, eles vão para a superfície e reduzem $\gamma$. Acima da **concentração micelar crítica (CMC)**, passam a se organizar no meio do líquido em bolinhas chamadas **micelas**, com as caudas apolares escondidas por dentro e as cabeças polares voltadas para a água — é assim que o detergente encapsula gordura e estabiliza emulsões como a maionese.`,
        },
        {
          type: "text",
          text: r`Muitos coloides são estáveis porque suas partículas têm cargas elétricas de mesmo sinal na superfície e se repelem. Para **coagular** (desestabilizar) um coloide carregado, adicionamos um eletrólito com íons de carga oposta: pela **regra de Schulze-Hardy**, quanto maior a carga do contraíon, muito mais eficaz ele é para provocar a coagulação.`,
        },
        {
          type: "checkpoint",
          question: r`Para coagular um coloide com partículas de carga negativa, qual sal fornece o contraíon mais eficaz segundo a regra de Schulze-Hardy?`,
          options: [
            {
              label: r`$\mathrm{NaCl}$ (fornece $\mathrm{Na^+}$)`,
              feedback: r`$\mathrm{Na^+}$ tem carga apenas $+1$, sendo bem menos eficiente para neutralizar a repulsão entre as partículas coloidais do que íons multivalentes.`,
            },
            {
              label: r`$\mathrm{CaCl_2}$ (fornece $\mathrm{Ca^{2+}}$)`,
              feedback: r`$\mathrm{Ca^{2+}}$ é bem melhor que $\mathrm{Na^+}$, mas ainda perde para um cátion trivalente.`,
            },
            {
              label: r`$\mathrm{AlCl_3}$ (fornece $\mathrm{Al^{3+}}$)`,
              correct: true,
              feedback: r`Correto! Como o coloide é negativo, o contraíon é o cátion; pela regra de Schulze-Hardy, $\mathrm{Al^{3+}}$ (carga $+3$) é drasticamente mais eficaz que $\mathrm{Ca^{2+}}$ e $\mathrm{Na^+}$.`,
            },
          ],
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
          type: "text",
          text: r`Reações de **oxirredução** (redox) são aquelas em que há transferência de elétrons entre espécies químicas — da queima de combustíveis à bateria do seu celular e à ferrugem. Para acompanhar para onde os elétrons foram, usamos o **número de oxidação (Nox)**, a carga aparente de cada átomo na fórmula.`,
        },
        {
          type: "list",
          items: [
            r`**Oxidação:** perda de elétrons; o Nox **aumenta**. Quem se oxida provoca a redução do outro, por isso é o **agente redutor**.`,
            r`**Redução:** ganho de elétrons; o Nox **diminui** ("reduz"). Quem se reduz é o **agente oxidante**.`,
            r`**Regras rápidas de Nox:** substância simples vale $0$ ($\mathrm{O_2}$, $\mathrm{Fe}$); $\mathrm{O}$ quase sempre $-2$ (em peróxidos como $\mathrm{H_2O_2}$ vale $-1$); $\mathrm{H}$ quase sempre $+1$ (em hidretos metálicos vale $-1$); metais alcalinos $+1$, alcalino-terrosos $+2$; a soma de todos os Nox é igual à carga total da espécie.`,
          ],
        },
        {
          type: "warning",
          text: r`Não inverta o papel do agente: o **agente redutor** é quem **sofre oxidação** (ele doa elétrons para reduzir o outro), e o **agente oxidante** é quem **sofre redução** (ele puxa elétrons para oxidar o outro).`,
        },
        {
          type: "recipe",
          title: "Como balancear qualquer equação redox em meio ácido",
          steps: [
            r`Calcule os Nox e identifique quem oxidou e quem reduziu (ou separe em duas semirreações).`,
            r`Balanceie primeiro os átomos diferentes de $\mathrm{O}$ e $\mathrm{H}$, e **iguale o número de elétrons** perdidos e ganhos.`,
            r`Para cada oxigênio faltando, adicione $\mathrm{H_2O}$ do lado oposto; depois, complete os hidrogênios faltantes com $\mathrm{H^+}$.`,
            r`Confira no final se **tanto os átomos quanto a carga elétrica total** bateram nos dois lados.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Nox e balanceamento redox em meio ácido",
          open: true,
          statement: r`(a) Determine o Nox do enxofre no $\mathrm{H_2SO_4}$. (b) Balanceie em meio ácido: $\mathrm{MnO_4^- + Fe^{2+} \rightarrow Mn^{2+} + Fe^{3+}}$.`,
          understand: r`No item (a), a molécula é neutra, então a soma dos Nox é zero. No item (b), o manganês reduz e o ferro oxida; igualamos os elétrons e ajustamos $\mathrm{O}$ e $\mathrm{H}$ com $\mathrm{H_2O}$ e $\mathrm{H^+}$.`,
          steps: [
            r`**(a) Nox do $\mathrm{S}$ no $\mathrm{H_2SO_4}$:** usando $\mathrm{H} = +1$ e $\mathrm{O} = -2$: $$2(+1) + x + 4(-2) = 0 \implies 2 + x - 8 = 0 \implies x = +6.$$`,
            r`**(b) Variação do Nox:** no $\mathrm{MnO_4^-}$, $\mathrm{Mn}$ tem Nox $+7$ (pois $x + 4(-2) = -1$) e vai para $+2$ (ganha **$5\,e^-$**). Já $\mathrm{Fe^{2+}}$ vai para $\mathrm{Fe^{3+}}$ (perde **$1\,e^-$**).`,
            r`**Iguale os elétrons:** multiplicamos o ferro por $5$: $$\mathrm{MnO_4^- + 5Fe^{2+} \rightarrow Mn^{2+} + 5Fe^{3+}}.$$`,
            r`**Complete $\mathrm{O}$ e $\mathrm{H}$:** há $4$ oxigênios à esquerda e nenhum à direita, então colocamos $4\,\mathrm{H_2O}$ à direita; para compensar os $8$ hidrogênios criados, colocamos $8\,\mathrm{H^+}$ à esquerda: $$\mathrm{MnO_4^- + 5Fe^{2+} + 8H^+ \rightarrow Mn^{2+} + 5Fe^{3+} + 4H_2O}.$$ Confira a carga: $(-1) + 5(+2) + 8(+1) = +17$ à esquerda; $(+2) + 5(+3) = +17$ à direita.`,
          ],
          answer: r`(a) $+6$; (b) $\mathrm{MnO_4^- + 5Fe^{2+} + 8H^+ \rightarrow Mn^{2+} + 5Fe^{3+} + 4H_2O}$`,
        },
        {
          type: "checkpoint",
          question: r`Na reação $\mathrm{Zn(s) + Cu^{2+}(aq) \rightarrow Zn^{2+}(aq) + Cu(s)}$, quem é o agente redutor?`,
          options: [
            {
              label: r`$\mathrm{Cu^{2+}}$`,
              feedback: r`$\mathrm{Cu^{2+}}$ vai de $+2$ para $0$: ele **ganhou** elétrons (sofreu redução), portanto é o agente **oxidante** (ele oxidou o zinco).`,
            },
            {
              label: r`$\mathrm{Zn}$`,
              correct: true,
              feedback: r`Exato! O $\mathrm{Zn}$ vai de $0$ para $+2$ (perdeu elétrons, sofreu oxidação). Ao doar esses elétrons, ele promoveu a redução do $\mathrm{Cu^{2+}}$, logo é o **agente redutor**.`,
            },
          ],
        },
      ],
    },
    {
      id: "pilhas",
      title: "Pilhas",
      blocks: [
        {
          type: "text",
          text: r`Se você colocar zinco metálico dentro de uma solução de $\mathrm{Cu^{2+}}$, os elétrons passam direto de um para o outro e viram só calor. Numa **pilha** (célula galvânica), separamos a oxidação e a redução em dois recipientes ligados por um fio externo: assim a reação redox **espontânea** é obrigada a empurrar os elétrons pelo fio, gerando corrente elétrica.`,
        },
        {
          type: "intuition",
          title: "Cabo de guerra por elétrons e papel da ponte salina",
          text: r`O **potencial padrão de redução** ($E^\circ$) mede o quanto cada espécie "puxa" elétrons. Quem tem $E^\circ$ maior vence o cabo de guerra e se **reduz** no **cátodo** (polo $+$ da pilha); quem tem $E^\circ$ menor perde elétrons e se **oxida** no **ânodo** (polo $-$ da pilha). Os elétrons saem sempre do ânodo para o cátodo pelo fio, enquanto a **ponte salina** permite o fluxo de íons entre os compartimentos para manter as soluções eletricamente neutras (fechando o circuito).`,
        },
        {
          type: "formula",
          title: "Potencial padrão da pilha (ddp)",
          text: r`$$\Delta E^\circ = E^\circ_{\text{cátodo}} - E^\circ_{\text{ânodo}}$$ Use **sempre os potenciais de redução** dos dois eletrodos nessa fórmula! A pilha é espontânea quando $\Delta E^\circ > 0$. Valores clássicos ($25\,^\circ\mathrm{C}$): $\mathrm{Zn^{2+}/Zn} = -0{,}76\text{ V}$; $\mathrm{Fe^{2+}/Fe} = -0{,}44\text{ V}$; $\mathrm{Cu^{2+}/Cu} = +0{,}34\text{ V}$; $\mathrm{Ag^+/Ag} = +0{,}80\text{ V}$.`,
        },
        {
          type: "text",
          text: r`Essa mesma escala explica a **proteção catódica (ânodo de sacrifício)**: prendemos blocos de $\mathrm{Zn}$ ou $\mathrm{Mg}$ em cascos de navio ou tubulações de ferro porque eles têm $E^\circ$ menor que o ferro, oxidando-se no lugar dele. A própria **ferrugem** nada mais é do que uma micropilha formada na superfície do ferro: uma região age como ânodo ($\mathrm{Fe \rightarrow Fe^{2+} + 2e^-}$) e outra como cátodo ($\mathrm{O_2}$ + água se reduzindo).`,
        },
        {
          type: "warning",
          text: r`Ao multiplicar uma semirreação por $2$ ou $3$ para igualar elétrons (como na pilha de $\mathrm{Cu}$ e $\mathrm{Ag}$), **NUNCA multiplique o valor de $E^\circ$**! O potencial elétrico é uma propriedade intensiva (não depende da quantidade de matéria).`,
        },
        {
          type: "formula",
          title: "Equação de Nernst, ΔG° e equilíbrio",
          text: r`Fora das condições padrão ($[\text{íons}] \ne 1\text{ mol/L}$), o potencial varia conforme o quociente reacional $Q$ (a $25\,^\circ\mathrm{C}$): $$E = E^\circ - \frac{0{,}0592}{n}\log Q \qquad \Delta G^\circ = -nFE^\circ \qquad \log K = \frac{nE^\circ}{0{,}0592}$$ em que $n$ é o número de mols de elétrons trocados na equação balanceada e $F = 96\,500\text{ C/mol}$ é a constante de Faraday. Note que, mesmo numa **pilha de concentração** (dois eletrodos iguais, onde $E^\circ = 0$), uma diferença de concentração ($Q \ne 1$) já gera $E > 0$: a solução mais diluída se oxida e a mais concentrada se reduz até igualarem.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Pilha de Daniell padrão e fora do padrão (Nernst)",
          open: true,
          statement: r`Considere a pilha de Daniell $\mathrm{Zn(s)\,|\,Zn^{2+}(1{,}0\text{ M})\,\|\,Cu^{2+}(0{,}01\text{ M})\,|\,Cu(s)}$ a $25\,^\circ\mathrm{C}$. Calcule $\Delta E^\circ$, $\Delta G^\circ$ e o potencial real $E$ nessas concentrações.`,
          understand: r`Primeiro decidimos quem é cátodo e ânodo pelos $E^\circ$, calculamos $\Delta E^\circ$ e $\Delta G^\circ$, e depois ajustamos pela equação de Nernst com $Q = [\mathrm{Zn^{2+}}]/[\mathrm{Cu^{2+}}]$.`,
          steps: [
            r`**Identifique cátodo e ânodo:** como $+0{,}34\text{ V} > -0{,}76\text{ V}$, o $\mathrm{Cu^{2+}}$ se reduz (cátodo) e o $\mathrm{Zn}$ se oxida (ânodo): $$\mathrm{Zn + Cu^{2+} \rightarrow Zn^{2+} + Cu}\quad (n = 2\text{ elétrons}).$$`,
            r`**Calcule $\Delta E^\circ$ e $\Delta G^\circ$:** $$\Delta E^\circ = E^\circ_{\text{cátodo}} - E^\circ_{\text{ânodo}} = 0{,}34 - (-0{,}76) = 1{,}10\text{ V}.$$ $$\Delta G^\circ = -nF\Delta E^\circ = -2 \cdot 96\,500 \cdot 1{,}10 = -212\,300\text{ J} \approx -212\text{ kJ}.$$`,
            r`**Aplique a equação de Nernst:** os sólidos $\mathrm{Zn}$ e $\mathrm{Cu}$ não entram em $Q$, então $Q = \dfrac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]} = \dfrac{1{,}0}{0{,}01} = 100$. Logo: $$E = 1{,}10 - \frac{0{,}0592}{2}\log 100 = 1{,}10 - 0{,}0296\cdot 2 \approx 1{,}04\text{ V}.$$`,
          ],
          answer: r`$\Delta E^\circ = 1{,}10\text{ V}$, $\Delta G^\circ \approx -212\text{ kJ}$ e $E \approx 1{,}04\text{ V}$`,
          takeaway: r`Repare no bom senso físico: diminuímos a concentração de um reagente ($\mathrm{Cu^{2+}}$), então o empurrão para a frente enfraqueceu e $E$ caiu de $1{,}10\text{ V}$ para $1{,}04\text{ V}$.`,
        },
        {
          type: "checkpoint",
          question: r`Dados $E^\circ(\mathrm{Cu^{2+}/Cu}) = +0{,}34\text{ V}$ e $E^\circ(\mathrm{Ag^+/Ag}) = +0{,}80\text{ V}$, quanto vale $\Delta E^\circ$ da pilha $\mathrm{Cu + 2Ag^+ \rightarrow Cu^{2+} + 2Ag}$?`,
          options: [
            {
              label: r`$2(0{,}80) - 0{,}34 = 1{,}26\text{ V}$`,
              feedback: r`Opa, essa é a armadilha! Mesmo tendo $2\,\mathrm{Ag^+}$ na equação balanceada, você **nunca** multiplica $E^\circ$ por $2$.`,
            },
            {
              label: r`$0{,}80 - 0{,}34 = 0{,}46\text{ V}$`,
              correct: true,
              feedback: r`Isso mesmo! A prata tem $E^\circ$ maior, logo é o cátodo; como $E^\circ$ é intensivo, fazemos direto $0{,}80 - 0{,}34 = 0{,}46\text{ V}$.`,
            },
            {
              label: r`$0{,}34 - 0{,}80 = -0{,}46\text{ V}$`,
              feedback: r`Aqui o cátodo e o ânodo foram invertidos: numa pilha espontânea, quem tem maior $E^\circ$ vai na frente ($\Delta E^\circ > 0$).`,
            },
          ],
        },
      ],
    },
    {
      id: "eletrolise",
      title: "Eletrólise",
      blocks: [
        {
          type: "text",
          text: r`A **eletrólise** é o processo oposto ao da pilha: usamos uma fonte elétrica externa para **forçar** uma reação redox não espontânea ($\Delta G > 0$, $\Delta E < 0$), como produzir alumínio metálico, sódio ou gás cloro a partir de sais.`,
        },
        {
          type: "compare",
          title: "Pilha vs. Eletrólise (o que muda e o que NÃO muda)",
          left: {
            label: "Pilha (espontânea, ΔG < 0)",
            tone: "good",
            items: [
              r`Gera corrente elétrica a partir da reação.`,
              r`**Ânodo** = oxidação (polo **$-$**).`,
              r`**Cátodo** = redução (polo **$+$**).`,
            ],
          },
          right: {
            label: "Eletrólise (forçada, ΔG > 0)",
            tone: "neutral",
            items: [
              r`Consome corrente elétrica para ocorrer.`,
              r`**Ânodo** = oxidação (polo **$+$**, ligado ao $+$ da bateria).`,
              r`**Cátodo** = redução (polo **$-$**, ligado ao $-$ da bateria).`,
            ],
          },
        },
        {
          type: "text",
          text: r`Em **meio fundido (ígneo)** só existem os íons do sal: no $\mathrm{NaCl}$ fundido, $\mathrm{Na^+}$ reduz a $\mathrm{Na}$ metálico no cátodo e $\mathrm{Cl^-}$ oxida a $\mathrm{Cl_2}$ no ânodo. Já em **solução aquosa**, a água entra na disputa: como ela se reduz mais facilmente que $\mathrm{Na^+}$, na eletrólise de $\mathrm{NaCl(aq)}$ sai gás $\mathrm{H_2}$ (e sobra $\mathrm{OH^-}$, formando $\mathrm{NaOH}$) no cátodo, junto com $\mathrm{Cl_2}$ no ânodo.`,
        },
        {
          type: "formula",
          title: "Leis de Faraday (estequiometria da eletrólise)",
          text: r`$$Q = i\cdot t \qquad\text{e}\qquad n_{e^-} = \frac{Q}{96\,500\text{ C/mol}}$$ com a corrente $i$ em ampères ($\text{A}$) e o tempo $t$ em segundos ($\text{s}$).`,
        },
        {
          type: "recipe",
          title: "Roteiro em 3 passos para qualquer conta de eletrólise",
          steps: [
            r`Calcule a carga total $Q = i\cdot t$ (lembre de passar minutos ou horas para **segundos**!).`,
            r`Divida por $96\,500$ para descobrir quantos **mols de elétrons** ($n_{e^-}$) circularam.`,
            r`Olhe a estequiometria da semirreação (ex.: $\mathrm{Cu^{2+} + 2e^- \rightarrow Cu}$ exige $2\text{ mol de }e^-$ para cada $1\text{ mol de }\mathrm{Cu}$) e converta para massa ou volume.`,
          ],
        },
        {
          type: "warning",
          text: r`Dois erros frequentes em eletrólise: esquecer de converter o tempo para **segundos** ($1\text{ min} = 60\text{ s}$, $1\text{ h} = 3600\text{ s}$) e achar que ânodo/cátodo trocam de reação — na pilha e na eletrólise, **ânodo é sempre oxidação** e **cátodo é sempre redução**; o que inverte é apenas o sinal ($+$ ou $-$) dos polos.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Massa depositada pela Lei de Faraday",
          open: true,
          statement: r`Que massa de cobre metálico ($M = 63{,}5\text{ g/mol}$) é depositada no cátodo a partir de $\mathrm{CuSO_4(aq)}$ quando passa uma corrente de $2{,}0\text{ A}$ durante $9650\text{ s}$?`,
          understand: r`Seguimos o roteiro de Faraday: carga $\to$ mols de elétrons $\to$ mols de cobre pela semirreação $\mathrm{Cu^{2+} + 2e^- \rightarrow Cu}$ $\to$ massa.`,
          steps: [
            r`**Calcule a carga elétrica:** $$Q = i\cdot t = 2{,}0\text{ A}\cdot 9650\text{ s} = 19\,300\text{ C}.$$`,
            r`**Converta para mols de elétrons:** $$n_{e^-} = \frac{19\,300}{96\,500} = 0{,}20\text{ mol de }e^-.$$`,
            r`**Use a semirreação do cobre:** cada $1\text{ mol de Cu}$ consome $2\text{ mol de }e^-$, então $$n_{\mathrm{Cu}} = \frac{0{,}20}{2} = 0{,}10\text{ mol de Cu}.$$`,
            r`**Converta para massa:** $$m_{\mathrm{Cu}} = 0{,}10\text{ mol}\cdot 63{,}5\text{ g/mol} = 6{,}35\text{ g}.$$`,
          ],
          answer: r`$6{,}35\text{ g}$ de cobre`,
          pitfalls: [
            r`Esquecer de dividir $n_{e^-}$ pela carga do íon ($2$ para $\mathrm{Cu^{2+}}$, $3$ para $\mathrm{Al^{3+}}$, $1$ para $\mathrm{Ag^+}$).`,
          ],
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
          type: "text",
          text: r`A lei diferencial de velocidade ($v = k[A]^n$) diz quão rápida a reação está **agora**, mas no laboratório costumamos medir a concentração $[A]$ ao longo do tempo $t$. Integrando a lei de velocidade para cada ordem, ganhamos uma equação direta ligando $[A]$ e $t$ — e ainda descobrimos como identificar a ordem da reação por gráficos de reta ou pelo comportamento da meia-vida ($t_{1/2}$, o tempo para $[A]$ cair pela metade).`,
        },
        {
          type: "formula",
          title: "Leis integradas e meias-vidas (ordens 0, 1 e 2)",
          text: r`$$\begin{array}{c|c|c|c}\text{Ordem} & \text{Lei integrada} & \text{Meia-vida }(t_{1/2}) & \text{Gráfico que dá reta}\\\hline 0 & [A] = [A]_0 - kt & \dfrac{[A]_0}{2k} & [A]\text{ contra }t\\[8pt] 1 & \ln[A] = \ln[A]_0 - kt \;\;([A]=[A]_0 e^{-kt}) & \dfrac{\ln 2}{k} & \ln[A]\text{ contra }t\\[8pt] 2 & \dfrac{1}{[A]} = \dfrac{1}{[A]_0} + kt & \dfrac{1}{k[A]_0} & \dfrac{1}{[A]}\text{ contra }t\end{array}$$`,
        },
        {
          type: "intuition",
          title: "O teste rápido da meia-vida",
          text: r`Olhe para a tabela acima: só na **primeira ordem** a concentração inicial $[A]_0$ desaparece da fórmula de $t_{1/2}$. Isso significa que, se a reação gasta $10\text{ min}$ para cair de $1{,}0\text{ M}$ para $0{,}5\text{ M}$ e também gasta $10\text{ min}$ para cair de $0{,}5\text{ M}$ para $0{,}25\text{ M}$, ela é garantidamente de **primeira ordem** (como o decaimento radioativo). Já na ordem $2$, quanto menor fica a concentração, mais difícil fica das moléculas se encontrarem e **maior** fica a meia-vida.`,
        },
        {
          type: "formula",
          title: "Dependência da temperatura: equação de Arrhenius",
          text: r`$$k = A\,e^{-E_a/(RT)} \qquad\Longrightarrow\qquad \ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1}-\frac{1}{T_2}\right)$$ Aqui, $A$ é o fator pré-exponencial (frequência de colisões com orientação favorável) e $E_a$ é a **energia de ativação** (barreira energética mínima para a reação ocorrer).`,
        },
        {
          type: "warning",
          text: r`Na equação de Arrhenius com dois pontos, $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$ está em **joules** e $T$ deve estar em **kelvin**. Se $E_a$ vier em $\text{kJ/mol}$, multiplique por $1000$ antes de dividir por $R$!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Lei integrada de 2ª ordem e Arrhenius",
          open: true,
          statement: r`(a) Uma reação de segunda ordem tem $k = 0{,}50\text{ M}^{-1}\text{s}^{-1}$ e $[A]_0 = 1{,}0\text{ M}$. Qual é a primeira meia-vida e quanto resta em $t = 6{,}0\text{ s}$? (b) Se uma reação tem $E_a = 50\text{ kJ/mol}$, por que fator $k$ aumenta ao aquecer de $300\text{ K}$ para $320\text{ K}$?`,
          understand: r`No item (a) aplicamos as fórmulas da última linha da tabela (ordem 2). No item (b) usamos Arrhenius com dois pontos, lembrando de converter $E_a$ para $\text{J/mol}$.`,
          steps: [
            r`**(a) Meia-vida de segunda ordem:** $$t_{1/2} = \frac{1}{k[A]_0} = \frac{1}{0{,}50 \cdot 1{,}0} = 2{,}0\text{ s}.$$`,
            r`**Concentração em $t = 6{,}0\text{ s}$:** usando $\dfrac{1}{[A]} = \dfrac{1}{[A]_0} + kt$: $$\frac{1}{[A]} = \frac{1}{1{,}0} + 0{,}50\cdot 6{,}0 = 1 + 3 = 4{,}0\text{ M}^{-1} \implies [A] = \frac{1}{4{,}0} = 0{,}25\text{ M}.$$ *(Veja que a segunda meia-vida levou $4{,}0\text{ s}$, o dobro da primeira!)*`,
            r`**(b) Arrhenius de $300\text{ K}$ para $320\text{ K}$:** com $E_a = 50\,000\text{ J/mol}$: $$\ln\frac{k_2}{k_1} = \frac{50\,000}{8{,}314}\left(\frac{1}{300} - \frac{1}{320}\right) \approx 6014 \cdot 2{,}083\times 10^{-4} \approx 1{,}253.$$ Logo $\dfrac{k_2}{k_1} = e^{1{,}253} \approx 3{,}5$.`,
          ],
          answer: r`(a) $t_{1/2} = 2{,}0\text{ s}$ e $[A] = 0{,}25\text{ M}$; (b) $k$ aumenta cerca de $3{,}5$ vezes`,
        },
        {
          type: "checkpoint",
          question: r`Em um experimento, os dados de $\dfrac{1}{[A]}$ em função do tempo $t$ formam uma linha reta crescente. Qual é a ordem dessa reação?`,
          options: [
            {
              label: r`Ordem zero`,
              feedback: r`Na ordem zero, a reta aparece quando plotamos $[A]$ (sem inverter) contra $t$, e ela é decrescente.`,
            },
            {
              label: r`Primeira ordem`,
              feedback: r`Na primeira ordem, o gráfico linear é $\ln[A]$ contra $t$.`,
            },
            {
              label: r`Segunda ordem`,
              correct: true,
              feedback: r`Exato! Pela lei $\frac{1}{[A]} = \frac{1}{[A]_0} + kt$, o gráfico de $\frac{1}{[A]}$ contra $t$ é uma reta de inclinação $+k$.`,
            },
          ],
        },
      ],
    },
    {
      id: "mecanismos",
      title: "Mecanismos",
      blocks: [
        {
          type: "text",
          text: r`A equação global balanceada mostra apenas quem entra e quem sai, mas não mostra o caminho real das colisões. Um **mecanismo** descreve a sequência de **etapas elementares** (colisões individuais). Só em uma etapa elementar você pode ler os expoentes da lei de velocidade diretamente nos coeficientes estequiométricos — e o número de partículas que colidem na etapa é chamado de **molecularidade** (unimolecular, bimolecular etc.).`,
        },
        {
          type: "warning",
          text: r`Armadilha clássica: **nunca** use os coeficientes da equação global balanceada como expoentes na lei de velocidade! Isso só é válido para uma **etapa elementar** isolada (ou quando dados experimentais confirmam).`,
        },
        {
          type: "compare",
          title: "Como achar a lei de velocidade a partir do mecanismo",
          left: {
            label: "1ª etapa é a lenta (caso direto)",
            tone: "good",
            items: [
              r`A etapa lenta é o gargalo da reação.`,
              r`A lei de velocidade global é simplesmente a lei dessa primeira etapa lenta.`,
              r`Etapas rápidas seguintes não aparecem na lei.`,
            ],
          },
          right: {
            label: "Etapa rápida antes da lenta (pré-equilíbrio)",
            tone: "neutral",
            items: [
              r`A etapa lenta depende de um **intermediário** instável (que não existe na equação global).`,
              r`Escrevemos a constante de equilíbrio $K$ da etapa rápida anterior.`,
              r`Substituímos o intermediário na lei da etapa lenta para deixar só reagentes.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Passo a passo do pré-equilíbrio",
          steps: [
            r`Escreva a lei de velocidade da **etapa lenta** usando os coeficientes dela.`,
            r`Se aparecer algum **intermediário** (espécie produzida e depois consumida, ausente na equação global), não pare aí: intermediários não podem ficar na resposta final.`,
            r`Use a relação de equilíbrio da etapa rápida anterior ($v_{\text{dir}} = v_{\text{inv}}$, ou $K = \frac{[\text{produtos}]}{[\text{reagentes}]}$) para isolar o intermediário e substituir na etapa lenta.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Mecanismo com pré-equilíbrio",
          open: true,
          statement: r`Para a reação $\mathrm{2NO + O_2 \rightarrow 2NO_2}$, propõe-se o mecanismo: (1) $\mathrm{2NO \rightleftharpoons N_2O_2}$ (rápida, constante $K$) e (2) $\mathrm{N_2O_2 + O_2 \rightarrow 2NO_2}$ (lenta, constante $k$). Deduza a lei de velocidade.`,
          understand: r`A etapa (2) é a lenta, mas ela contém o intermediário $\mathrm{N_2O_2}$. Vamos escrevê-lo em função de $[\mathrm{NO}]$ usando o equilíbrio da etapa (1).`,
          steps: [
            r`**Escreva a velocidade da etapa lenta:** como a etapa (2) é elementar, $$v = k[\mathrm{N_2O_2}][\mathrm{O_2}].$$`,
            r`**Expresse o intermediário pelo pré-equilíbrio da etapa (1):** $$K = \frac{[\mathrm{N_2O_2}]}{[\mathrm{NO}]^2} \implies [\mathrm{N_2O_2}] = K[\mathrm{NO}]^2.$$`,
            r`**Substitua na etapa lenta:** $$v = k\left(K[\mathrm{NO}]^2\right)[\mathrm{O_2}] = kK[\mathrm{NO}]^2[\mathrm{O_2}].$$ Agora só aparecem reagentes globais!`,
          ],
          answer: r`$v = kK[\mathrm{NO}]^2[\mathrm{O_2}]$`,
          takeaway: r`Se o mecanismo fosse uma colisão trimolecular direta, seria raro; em duas etapas bimoleculares, explica perfeitamente a ordem $2$ em $\mathrm{NO}$ e $1$ em $\mathrm{O_2}$.`,
        },
        {
          type: "text",
          text: r`Quando a etapa anterior não está em equilíbrio claro, usamos a **aproximação do estado estacionário**: para um intermediário muito reativo $I$, sua velocidade de formação quase empata com a de consumo, logo $\dfrac{d[I]}{dt} \approx 0$. Em reações consecutivas $\mathrm{A \rightarrow I \rightarrow P}$, a concentração do intermediário $[I]$ parte de zero, sobe até um valor máximo e depois cai à medida que é convertido no produto $\mathrm{P}$.`,
        },
      ],
    },
    {
      id: "enzimas",
      title: "Cinética enzimática",
      blocks: [
        {
          type: "text",
          text: r`Enzimas são catalisadores biológicos muito eficientes, mas têm uma característica marcante: para uma quantidade fixa de enzima, aumentar muito a concentração de substrato $[S]$ faz a velocidade subir até bater em um **teto** ($V_{\max}$), porque todos os sítios ativos ficam ocupados (saturação).`,
        },
        {
          type: "formula",
          title: "Equação de Michaelis-Menten e linearização de Lineweaver-Burk",
          text: r`$$v = \frac{V_{\max}[S]}{K_M + [S]} \qquad\Longleftrightarrow\qquad \frac{1}{v} = \frac{K_M}{V_{\max}}\cdot\frac{1}{[S]} + \frac{1}{V_{\max}}$$`,
        },
        {
          type: "intuition",
          title: "O que significam V_max e K_M na prática?",
          text: r`Quando $[S] \ll K_M$, a reação cresce quase linearmente com $[S]$ (ordem $1$). Quando $[S] \gg K_M$, o denominador vira $[S]$ e $v \approx V_{\max}$ (ordem $0$, enzima saturada). E o ponto-chave de prova: quando $[S] = K_M$, temos $v = \dfrac{V_{\max}K_M}{K_M+K_M} = \dfrac{V_{\max}}{2}$ — ou seja, **$K_M$ é exatamente a concentração de substrato que leva à metade da velocidade máxima**! Quanto menor $K_M$, maior a afinidade da enzima pelo substrato.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Encontrando velocidade e parâmetros gráficos",
          open: true,
          statement: r`Uma enzima segue Michaelis-Menten com $V_{\max} = 120\text{ }\mu\text{M/min}$ e $K_M = 4{,}0\text{ mM}$. Calcule $v$ quando $[S] = 4{,}0\text{ mM}$ e quando $[S] = 12{,}0\text{ mM}$, e diga quais são os coeficientes da reta no gráfico de Lineweaver-Burk.`,
          understand: r`Para $[S] = K_M$, já sabemos que dá metade de $V_{\max}$. Para $[S] = 12\text{ mM}$, substituímos na fórmula; para Lineweaver-Burk, identificamos inclinação e intercepto em $\frac{1}{v}$ contra $\frac{1}{[S]}$.`,
          steps: [
            r`**Para $[S] = 4{,}0\text{ mM} = K_M$:** $$v = \frac{120 \cdot 4{,}0}{4{,}0 + 4{,}0} = \frac{120}{2} = 60\text{ }\mu\text{M/min}.$$`,
            r`**Para $[S] = 12{,}0\text{ mM}$:** $$v = \frac{120 \cdot 12{,}0}{4{,}0 + 12{,}0} = \frac{1440}{16} = 90\text{ }\mu\text{M/min}\text{ }(75\%\text{ de }V_{\max}).$$`,
            r`**No gráfico duplo-recíproco (Lineweaver-Burk, $\frac{1}{v}$ contra $\frac{1}{[S]}$):** o intercepto no eixo vertical é $\dfrac{1}{V_{\max}}$ e a inclinação da reta é $\dfrac{K_M}{V_{\max}}$.`,
          ],
          answer: r`$v = 60\text{ }\mu\text{M/min}$ em $[S] = K_M$; $v = 90\text{ }\mu\text{M/min}$ em $[S] = 12\text{ mM}$; intercepto $1/V_{\max}$ e inclinação $K_M/V_{\max}$`,
        },
        {
          type: "checkpoint",
          question: r`Numa reação enzimática de Michaelis-Menten com $V_{\max} = 80\text{ }\mu\text{M/s}$, medimos $v = 40\text{ }\mu\text{M/s}$ quando $[S] = 2{,}5\text{ mM}$. Quanto vale $K_M$?`,
          options: [
            {
              label: r`$2{,}5\text{ mM}$`,
              correct: true,
              feedback: r`Na mosca! Como $40\text{ }\mu\text{M/s}$ é exatamente a metade de $V_{\max} = 80\text{ }\mu\text{M/s}$, a concentração usada nesse ponto é o próprio $K_M = 2{,}5\text{ mM}$.`,
            },
            {
              label: r`$5{,}0\text{ mM}$`,
              feedback: r`Lembre-se da propriedade central: quando $v = V_{\max}/2$, temos $[S] = K_M$ diretamente (não é o dobro).`,
            },
          ],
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
          type: "text",
          text: r`Na Química Inorgânica, agrupamos as substâncias em quatro grandes funções — **ácidos, bases, sais e óxidos** — porque compostos da mesma função compartilham comportamento parecido em água e nas reações. O conceito de ácido e base foi se ampliando ao longo do tempo para explicar desde soluções aquosas até reações sem água nenhuma:`,
        },
        {
          type: "list",
          items: [
            r`**Arrhenius (em água):** ácido libera $\mathrm{H^+}$ (que na água vira $\mathrm{H_3O^+}$); base libera $\mathrm{OH^-}$.`,
            r`**Brønsted-Lowry (transferência de próton):** ácido **doa** $\mathrm{H^+}$; base **recebe** $\mathrm{H^+}$. Todo ácido, ao perder $\mathrm{H^+}$, vira sua **base conjugada** (ex.: $\mathrm{HSO_4^-}$ doa $\mathrm{H^+}$ e vira $\mathrm{SO_4^{2-}}$). Assim explicamos a amônia ($\mathrm{NH_3 + H_2O \rightleftharpoons NH_4^+ + OH^-}$): aqui a água doa $\mathrm{H^+}$ (ácido) e o $\mathrm{NH_3}$ recebe (base).`,
            r`**Lewis (pares de elétrons):** ácido **recebe** um par de elétrons (como o $\mathrm{BF_3}$, cujo boro tem só $6$ elétrons); base **doa** um par de elétrons (como $\mathrm{NH_3}$). É a definição mais geral.`,
          ],
        },
        {
          type: "intuition",
          title: "Três lentes cada vez mais amplas",
          text: r`Arrhenius só funciona em solução aquosa; Brønsted-Lowry amplia a ideia para qualquer transferência de $\mathrm{H^+}$ (mesmo sem $\mathrm{OH^-}$); e Lewis generaliza ainda mais para qualquer par de elétrons compartilhado. Assim, todo ácido de Arrhenius é de Brønsted-Lowry, e todo ácido de Brønsted-Lowry é de Lewis — mas a recíproca nem sempre vale.`,
        },
        {
          type: "compare",
          title: "Hidrácidos vs. Oxiácidos (nome e força)",
          left: {
            label: "Hidrácidos (sem oxigênio)",
            tone: "neutral",
            items: [
              r`Nome termina em **"-ídrico"**: $\mathrm{HCl}$ (clorídrico), $\mathrm{HBr}$ (bromídrico), $\mathrm{HI}$ (iodídrico).`,
              r`**Fortes:** apenas $\mathrm{HCl}$, $\mathrm{HBr}$ e $\mathrm{HI}$.`,
              r`**Moderado:** $\mathrm{HF}$. Demais ($\mathrm{H_2S}$, $\mathrm{HCN}$): **fracos**.`,
            ],
          },
          right: {
            label: "Oxiácidos (com oxigênio)",
            tone: "good",
            items: [
              r`Mais oxigênio: **"-ico"** ($\mathrm{HNO_3}$ nítrico); menos: **"-oso"** ($\mathrm{HNO_2}$ nitroso).`,
              r`Regra prática de força: calcule $\Delta = (\text{nº de }\mathrm{O}) - (\text{nº de }\mathrm{H})$.`,
              r`$\Delta \ge 2$: **forte** ($\mathrm{HClO_4}$, $\mathrm{H_2SO_4}$); $\Delta = 1$: **moderado** ($\mathrm{H_3PO_4}$); $\Delta = 0$: **fraco** ($\mathrm{HClO}$).`,
            ],
          },
        },
        {
          type: "text",
          text: r`Para as **bases**, o nome é *"hidróxido de [metal]"* — quando o metal tem mais de um Nox possível, indicamos a carga, como em $\mathrm{Fe(OH)_3}$, **hidróxido de ferro(III)** (ou férrico). São **bases fortes** os hidróxidos dos grupos $1$ e $2$ (exceto $\mathrm{Be}$ e $\mathrm{Mg}$); o $\mathrm{NH_3}$ (amônia) forma solução fracamente básica ($\mathrm{NH_4OH}$) e é a principal **base fraca** de prova.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Ordenando força de oxiácidos",
          open: true,
          statement: r`Coloque em ordem crescente de força ácida: $\mathrm{HClO}$, $\mathrm{H_3PO_4}$ e $\mathrm{HClO_4}$.`,
          understand: r`Todos os três têm oxigênio (são oxiácidos). Aplicamos a regra $\Delta = \text{nº de O} - \text{nº de H}$ em cada fórmula — quanto maior $\Delta$, mais átomos de oxigênio puxam elétrons e facilitam a saída do $\mathrm{H^+}$.`,
          steps: [
            r`**$\mathrm{HClO}$:** $1\text{ O} - 1\text{ H} = 0 \implies$ **fraco**.`,
            r`**$\mathrm{H_3PO_4}$:** $4\text{ O} - 3\text{ H} = 1 \implies$ **moderado**.`,
            r`**$\mathrm{HClO_4}$:** $4\text{ O} - 1\text{ H} = 3 \implies$ **muito forte** (um dos ácidos mais fortes que existem).`,
          ],
          answer: r`$\mathrm{HClO} < \mathrm{H_3PO_4} < \mathrm{HClO_4}$`,
          pitfalls: [
            r`Atenção à única exceção famosa da regra $\mathrm{O} - \mathrm{H}$: o ácido carbônico ($\mathrm{H_2CO_3}$, $3-2=1$) é **fraco** porque se decompõe em $\mathrm{H_2O + CO_2}$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Na reação $\mathrm{BF_3 + :NH_3 \rightarrow F_3B-NH_3}$, o $\mathrm{BF_3}$ não tem nenhum $\mathrm{H^+}$ para doar. Como ele é classificado?`,
          options: [
            {
              label: r`Ácido de Lewis`,
              correct: true,
              feedback: r`Perfeito! O boro no $\mathrm{BF_3}$ tem apenas $6$ elétrons na camada de valência (octeto incompleto) e **recebe** o par de elétrons do nitrogênio da amônia.`,
            },
            {
              label: r`Base de Lewis`,
              feedback: r`Cuidado com a direção do par de elétrons: quem **doa** o par ($\mathrm{NH_3}$) é a base de Lewis; quem **recebe** o par ($\mathrm{BF_3}$) é o ácido de Lewis.`,
            },
          ],
        },
      ],
    },
    {
      id: "sais",
      title: "Sais",
      blocks: [
        {
          type: "text",
          text: r`Quando um ácido e uma base reagem, o $\mathrm{H^+}$ do ácido se junta ao $\mathrm{OH^-}$ da base formando água, e o que sobra — o cátion da base com o ânion do ácido — forma um **sal**. É a **reação de neutralização**.`,
        },
        {
          type: "formula",
          title: "Neutralização e troca de terminação nos nomes",
          text: r`$$\text{Ácido} + \text{Base} \longrightarrow \text{Sal} + \text{Água}$$ $$\mathrm{H_2SO_4 + 2NaOH \rightarrow Na_2SO_4 + 2H_2O}$$ Para nomear o sal a partir do ácido de origem, use a troca clássica: **"-ídrico" $\to$ "-eto"** ($\mathrm{KCl}$, cloreto de potássio); **"-ico" $\to$ "-ato"** ($\mathrm{Na_2SO_4}$, sulfato de sódio); **"-oso" $\to$ "-ito"** ($\mathrm{NaNO_2}$, nitrito de sódio).`,
        },
        {
          type: "recipe",
          title: "Como montar a fórmula de qualquer sal sem errar cargas",
          steps: [
            r`Escreva o cátion com sua carga (ex.: $\mathrm{Al^{3+}}$) e o ânion com a dele (ex.: $\mathrm{SO_4^{2-}}$).`,
            r`"Cruze" os valores numéricos das cargas para virarem os índices de baixo, simplificando se possível: $\mathrm{Al^{3+}}$ com $\mathrm{SO_4^{2-}}$ dá $\mathrm{Al_2(SO_4)_3}$ (**sulfato de alumínio**).`,
            r`Se a neutralização for **parcial** (nem todos os $\mathrm{H^+}$ do ácido reagem), o hidrogênio restante permanece no ânion: $\mathrm{H_3PO_4 + NaOH \rightarrow NaH_2PO_4 + H_2O}$ (di-hidrogenofosfato de sódio).`,
          ],
        },
        {
          type: "intuition",
          title: "Hidrólise salina: por que nem todo sal dá pH 7 na água?",
          text: r`Ao dissolver um sal em água, pense nos "pais" dele (o ácido e a base que o formam): **quem for o mais forte vence o pH**! Sal de ácido forte + base forte ($\mathrm{NaCl}$) dá solução **neutra**. Sal de ácido forte + base fraca ($\mathrm{NH_4Cl}$) dá solução **ácida** (porque o $\mathrm{NH_4^+}$ devolve $\mathrm{H^+}$ à água). Sal de ácido fraco + base forte ($\mathrm{Na_2CO_3}$) dá solução **básica** (o $\mathrm{CO_3^{2-}}$ puxa $\mathrm{H^+}$ da água e gera $\mathrm{OH^-}$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Neutralização parcial e caráter do sal",
          open: true,
          statement: r`Escreva a reação entre $\mathrm{H_3PO_4}$ e $\mathrm{NaOH}$ na proporção $1:1$, e preveja se uma solução aquosa de $\mathrm{Na_2CO_3}$ é ácida, básica ou neutra.`,
          understand: r`Na proporção $1:1$, apenas um dos três $\mathrm{H^+}$ do ácido fosfórico reage com o único $\mathrm{OH^-}$ disponível. Para o $\mathrm{Na_2CO_3}$, identificamos o ácido e a base de origem.`,
          steps: [
            r`**Neutralização $1:1$:** $1\,\mathrm{H^+}$ do $\mathrm{H_3PO_4}$ junta-se a $1\,\mathrm{OH^-}$ formando $1\,\mathrm{H_2O}$. Sobra o ânion $\mathrm{H_2PO_4^-}$ com $\mathrm{Na^+}$: $$\mathrm{H_3PO_4 + NaOH \rightarrow NaH_2PO_4 + H_2O}\quad\text{(di-hidrogenofosfato de sódio)}.$$`,
            r`**Caráter do $\mathrm{Na_2CO_3}$:** ele vem da base $\mathrm{NaOH}$ (grupo $1$, **base forte**) e do ácido $\mathrm{H_2CO_3}$ (**ácido fraco**).`,
            r`**Conclusão da hidrólise:** como a base de origem é forte e o ácido é fraco, a solução é **básica** ($\mathrm{pH} > 7$).`,
          ],
          answer: r`$\mathrm{H_3PO_4 + NaOH \rightarrow NaH_2PO_4 + H_2O}$; solução de $\mathrm{Na_2CO_3}$ é básica`,
        },
      ],
    },
    {
      id: "oxidos",
      title: "Óxidos",
      blocks: [
        {
          type: "text",
          text: r`**Óxidos** são compostos binários (apenas dois elementos químicos) em que o oxigênio é o elemento mais eletronegativo — quase sempre com Nox $-2$. Dependendo de quem acompanha o oxigênio, o óxido pode reagir gerando um ácido, uma base ou até os dois:`,
        },
        {
          type: "compare",
          title: "Óxidos ácidos vs. Óxidos básicos",
          left: {
            label: "Óxidos ácidos (não metais)",
            tone: "neutral",
            items: [
              r`Formados por não metais ($\mathrm{CO_2}$, $\mathrm{SO_2}$, $\mathrm{SO_3}$).`,
              r`Com água, formam um **ácido**: $\mathrm{CO_2 + H_2O \rightarrow H_2CO_3}$; $\mathrm{SO_3 + H_2O \rightarrow H_2SO_4}$ (**chuva ácida** pela queima de carvão com enxofre).`,
              r`Reagem com bases formando sal e água.`,
            ],
          },
          right: {
            label: "Óxidos básicos (metais alcalinos e alcalino-terrosos)",
            tone: "good",
            items: [
              r`Formados por metais dos grupos $1$ e $2$ ($\mathrm{Na_2O}$, $\mathrm{CaO}$).`,
              r`Com água, formam uma **base**: $\mathrm{CaO + H_2O \rightarrow Ca(OH)_2}$.`,
              r`Reagem com ácidos formando sal e água.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Óxidos anfóteros:** têm comportamento duplo — reagem tanto com ácido quanto com base ($\mathrm{Al_2O_3}$, $\mathrm{ZnO}$).`,
            r`**Óxidos neutros (indiferentes):** não reagem com água, ácido nem base. Decorar estes três resolve quase toda questão: $\mathrm{CO}$, $\mathrm{NO}$ e $\mathrm{N_2O}$.`,
            r`**Peróxidos:** o oxigênio tem Nox **$-1$** (ligação $\mathrm{O-O}$), como em $\mathrm{H_2O_2}$ e $\mathrm{Na_2O_2}$.`,
          ],
        },
        {
          type: "warning",
          text: r`Não caia na pegadinha do $\mathrm{CO}$ e do $\mathrm{NO}$! Apesar de serem de não metais, $\mathrm{CO}$, $\mathrm{NO}$ e $\mathrm{N_2O}$ **não** são óxidos ácidos — eles são óxidos **neutros**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Classificação e reação de óxidos",
          open: true,
          statement: r`Classifique os óxidos $\mathrm{SO_2}$, $\mathrm{Na_2O}$, $\mathrm{ZnO}$ e $\mathrm{NO}$, e escreva a reação de $\mathrm{Na_2O}$ com água e de $\mathrm{SO_2}$ com $\mathrm{NaOH}$.`,
          understand: r`Olhamos quem está ligado ao oxigênio (metal alcalino/alcalino-terroso, não metal, metal anfótero ou exceção neutra) e aplicamos o comportamento típico de cada classe.`,
          steps: [
            r`**Classificação:** $\mathrm{SO_2}$ é de não metal $\implies$ **óxido ácido**; $\mathrm{Na_2O}$ é de metal alcalino $\implies$ **óxido básico**; $\mathrm{ZnO}$ é **anfótero**; $\mathrm{NO}$ é um dos três **óxidos neutros**.`,
            r`**$\mathrm{Na_2O}$ com água:** óxido básico em água forma a base correspondente ($\mathrm{NaOH}$): $$\mathrm{Na_2O + H_2O \rightarrow 2NaOH}.$$`,
            r`**$\mathrm{SO_2}$ com $\mathrm{NaOH}$:** óxido ácido + base forma sal e água (o ácido correspondente ao $\mathrm{SO_2}$ é $\mathrm{H_2SO_3}$, gerando o ânion sulfito $\mathrm{SO_3^{2-}}$): $$\mathrm{SO_2 + 2NaOH \rightarrow Na_2SO_3 + H_2O}.$$`,
          ],
          answer: r`$\mathrm{SO_2}$ (ácido), $\mathrm{Na_2O}$ (básico), $\mathrm{ZnO}$ (anfótero), $\mathrm{NO}$ (neutro); $\mathrm{Na_2O + H_2O \rightarrow 2NaOH}$ e $\mathrm{SO_2 + 2NaOH \rightarrow Na_2SO_3 + H_2O}$`,
        },
        {
          type: "checkpoint",
          question: r`Qual dos óxidos abaixo forma $\mathrm{H_2SO_4}$ ao reagir com a água da atmosfera, sendo um dos principais responsáveis pela chuva ácida?`,
          options: [
            {
              label: r`$\mathrm{CaO}$`,
              feedback: r`$\mathrm{CaO}$ é um óxido de metal alcalino-terroso (óxido **básico**): com água ele forma uma base, $\mathrm{Ca(OH)_2}$.`,
            },
            {
              label: r`$\mathrm{SO_3}$`,
              correct: true,
              feedback: r`Exato! $\mathrm{SO_3}$ é um óxido ácido de não metal que se combina diretamente com a água: $\mathrm{SO_3 + H_2O \rightarrow H_2SO_4}$.`,
            },
            {
              label: r`$\mathrm{CO}$`,
              feedback: r`O monóxido de carbono ($\mathrm{CO}$) é um óxido **neutro** e não reage com a água para formar ácido.`,
            },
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
          type: "text",
          text: r`Nas reações químicas comuns, apenas os elétrons da eletrosfera mudam de lugar — os átomos continuam sendo os mesmos elementos. Na **Química Nuclear**, quem se transforma é o próprio **núcleo** do átomo! Núcleos muito pesados ou com desequilíbrio entre prótons e nêutrons ficam instáveis e liberam energia e partículas para se estabilizar: é a **radioatividade**.`,
        },
        {
          type: "list",
          items: [
            r`**Partícula alfa ($\alpha$):** núcleo de hélio, $^{4}_{2}\alpha$ (ou $^{4}_{2}\mathrm{He}$). O núcleo perde $2$ prótons e $2$ nêutrons: o número de massa cai $4$ ($A-4$) e o número atômico cai $2$ ($Z-2$). É pesada e pouco penetrante (para em uma folha de papel).`,
            r`**Partícula beta ($\beta^-$):** um elétron rápido, $^{0}_{-1}\beta$, criado quando um nêutron se transforma em próton. A massa quase não muda ($A$ igual) e ganha-se um próton ($Z+1$). Para em uma placa fina de alumínio.`,
            r`**Pósitron ($\beta^+$):** antipartícula do elétron, $^{0}_{+1}\beta$, gerada quando um próton vira nêutron ($A$ igual, $Z-1$).`,
            r`**Radiação gama ($\gamma$):** onda eletromagnética pura ($^{0}_{0}\gamma$), sem massa nem carga. Não muda $A$ nem $Z$, mas é altamente penetrante (exige blocos espessos de chumbo ou concreto).`,
          ],
        },
        {
          type: "compare",
          title: "Poder de penetração vs. Poder de ionização",
          left: {
            label: "Alfa (α): grande e lenta",
            tone: "neutral",
            items: [
              r`Carga $+2$ e massa $4\text{ u}$: esbarra facilmente nos elétrons ao redor.`,
              r`**Menor penetração** ($\alpha < \beta < \gamma$), mas **maior ionização** se entrar no corpo.`,
            ],
          },
          right: {
            label: "Gama (γ): sem massa nem carga",
            tone: "neutral",
            items: [
              r`Atravessa materiais com muita facilidade.`,
              r`**Maior penetração** ($\gamma > \beta > \alpha$). Em exames de imagem, usa-se o emissor $\gamma$ puro tecnécio-99m ($t_{1/2} \approx 6\text{ h}$), pois sai do corpo para o detector causando pouco dano.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Lei do balanceamento nuclear",
          text: r`Em toda equação nuclear, conservam-se a soma dos números de massa ($A$, em cima) e a soma das cargas ($Z$, embaixo): $$ {}^{238}_{92}\mathrm{U} \longrightarrow {}^{234}_{90}\mathrm{Th} + {}^{4}_{2}\alpha $$ Confira: $238 = 234 + 4$ e $92 = 90 + 2$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Série radioativa do urânio ao chumbo",
          open: true,
          statement: r`Em uma série radioativa natural, o $^{238}_{92}\mathrm{U}$ decai até o núcleo estável $^{206}_{82}\mathrm{Pb}$ emitindo apenas partículas $\alpha$ e $\beta^-$. Quantas partículas $\alpha$ e quantas $\beta^-$ são emitidas no processo?`,
          understand: r`Como só a partícula $\alpha$ altera o número de massa $A$ (cada $\beta^-$ tem $A=0$), descobrimos primeiro quantas $\alpha$ saíram pela queda em $A$, e só depois ajustamos o número atômico $Z$ usando $\beta^-$.`,
          steps: [
            r`**Calcule o número de emissões $\alpha$ pela variação de $A$:** $$\Delta A = 238 - 206 = 32.$$ Como cada $\alpha$ leva $4$ unidades de massa: $$n_\alpha = \frac{32}{4} = 8\text{ partículas }\alpha.$$`,
            r`**Veja como ficaria $Z$ só com essas $8\,\alpha$:** cada $\alpha$ tira $2$ prótons, então $Z$ cairia de $92$ para $92 - 8\cdot 2 = 76$.`,
            r`**Ajuste $Z$ com emissões $\beta^-$:** queremos chegar a $Z = 82$, e cada $\beta^-$ sobe $Z$ em $+1$. Logo: $$n_\beta = 82 - 76 = 6\text{ partículas }\beta^-.$$ Conferindo a equação global: $^{238}_{92}\mathrm{U} \rightarrow {}^{206}_{82}\mathrm{Pb} + 8\,{}^{4}_{2}\alpha + 6\,{}^{0}_{-1}\beta$ ($92 = 82 + 16 - 6$).`,
          ],
          answer: r`$8$ partículas $\alpha$ e $6$ partículas $\beta^-$`,
          takeaway: r`Sempre comece pelo número de massa $A$ (de cima): só a emissão $\alpha$ muda $A$!`,
        },
        {
          type: "checkpoint",
          question: r`Quando um núcleo de carbono-14 ($^{14}_{6}\mathrm{C}$) emite uma partícula $\beta^-$ ($^{0}_{-1}\beta$), qual novo núcleo se forma?`,
          options: [
            {
              label: r`$^{14}_{5}\mathrm{B}$ (boro-14)`,
              feedback: r`Atenção ao sinal na conservação de $Z$: $6 = Z_{\text{novo}} + (-1)$, então $Z_{\text{novo}} = 6 + 1 = 7$ (aumenta, não diminui).`,
            },
            {
              label: r`$^{14}_{7}\mathrm{N}$ (nitrogênio-14)`,
              correct: true,
              feedback: r`Correto! Na emissão $\beta^-$, um nêutron vira próton: $A$ continua $14$ e $Z$ sobe de $6$ para $7$ ($7 + (-1) = 6$).`,
            },
          ],
        },
      ],
    },
    {
      id: "meia-vida",
      title: "Meia-vida",
      blocks: [
        {
          type: "text",
          text: r`É impossível saber quando um único núcleo radioativo vai decair, mas em uma amostra com trilhões de núcleos o decaimento segue exatamente uma cinética de **primeira ordem**: a fração que decai em um dado intervalo é sempre a mesma, sem depender da quantidade inicial, da temperatura ou de ligações químicas.`,
        },
        {
          type: "intuition",
          title: "Meia-vida não é 'metade da vida total'",
          text: r`A **meia-vida** ($t_{1/2}$) é o tempo necessário para que **metade dos núcleos restantes** decaia. Se você começa com $80\text{ g}$ e $t_{1/2} = 5\text{ dias}$, depois de $5\text{ dias}$ sobram $40\text{ g}$; depois de mais $5\text{ dias}$ ($10\text{ dias}$), sobram $20\text{ g}$ — e não zero! A cada meia-vida, a quantidade e a **atividade** (decaimentos por segundo, medida em bequerel, $\text{Bq}$) caem pela metade.`,
        },
        {
          type: "formula",
          title: "Equações do decaimento radioativo",
          text: r`$$m = m_0\left(\frac{1}{2}\right)^n \qquad\text{e}\qquad N = N_0 e^{-\lambda t} \quad\text{com}\quad \lambda = \frac{\ln 2}{t_{1/2}} \approx \frac{0{,}693}{t_{1/2}}$$ onde $n = \dfrac{t}{t_{1/2}}$ é o número de meias-vidas decorridas e $\lambda$ é a constante de decaimento.`,
        },
        {
          type: "text",
          text: r`Uma aplicação famosa é a **datação por carbono-14** ($t_{1/2} = 5730\text{ anos}$): enquanto está vivo, um organismo troca carbono com a atmosfera e mantém uma proporção constante de $^{14}\mathrm{C}$. Quando morre, a reposição para e o $^{14}\mathrm{C}$ vai decaindo; medindo que fração restou, descobrimos há quantos anos o organismo morreu.`,
        },
        {
          type: "warning",
          text: r`Nunca some ou subtraia quantidades lineares entre meias-vidas: após $4$ meias-vidas, não sobra $0$ — sobra $\left(\frac{1}{2}\right)^4 = \frac{1}{16}$ ($6{,}25\%$) do material original.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Datação com carbono-14 e atividade",
          open: true,
          statement: r`Um fóssil de madeira apresenta apenas $\frac{1}{8}$ da atividade original de $^{14}\mathrm{C}$ ($t_{1/2} = 5730\text{ anos}$). Qual é a idade aproximada desse fóssil?`,
          understand: r`Como a atividade é proporcional à quantidade de núcleos ativos, queremos saber quantas meias-vidas $n$ reduzem a amostra a $\frac{1}{8}$.`,
          steps: [
            r`**Iguale a fração restante a $\left(\frac{1}{2}\right)^n$:** $$\left(\frac{1}{2}\right)^n = \frac{1}{8} = \left(\frac{1}{2}\right)^3 \implies n = 3\text{ meias-vidas}.$$`,
            r`**Multiplique pelo tempo de uma meia-vida:** $$t = n \cdot t_{1/2} = 3 \cdot 5730\text{ anos} = 17\,190\text{ anos}.$$`,
          ],
          answer: r`$17\,190\text{ anos}$`,
        },
        {
          type: "checkpoint",
          question: r`Uma amostra médica tem atividade inicial de $800\text{ Bq}$ e meia-vida de $6\text{ h}$. Qual será sua atividade após $18\text{ h}$?`,
          options: [
            {
              label: r`$200\text{ Bq}$`,
              feedback: r`Conte quantas meias-vidas cabem em $18\text{ h}$: $18 / 6 = 3$ meias-vidas (e não $2$). Em $2$ meias-vidas ($12\text{ h}$) seria $200\text{ Bq}$.`,
            },
            {
              label: r`$100\text{ Bq}$`,
              correct: true,
              feedback: r`Isso! $18\text{ h} = 3$ meias-vidas, então dividimos por $2$ três vezes: $800 \rightarrow 400 \rightarrow 200 \rightarrow 100\text{ Bq}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "energia",
      title: "Fissão, fusão e energia",
      blocks: [
        {
          type: "text",
          text: r`Reações nucleares liberam milhões de vezes mais energia por grama do que qualquer reação química. Essa energia vem da conversão direta de uma pequena fração de massa em energia, descrita pela equação de Einstein.`,
        },
        {
          type: "compare",
          title: "Fissão nuclear vs. Fusão nuclear",
          left: {
            label: "Fissão (quebra de núcleo pesado)",
            tone: "neutral",
            items: [
              r`Um núcleo pesado absorve um nêutron e se parte em dois menores, liberando mais nêutrons: $$ {}^{235}_{92}\mathrm{U} + {}^{1}_{0}n \rightarrow {}^{141}_{56}\mathrm{Ba} + {}^{92}_{36}\mathrm{Kr} + 3\,{}^{1}_{0}n. $$`,
              r`Os $3$ nêutrons liberados podem quebrar outros núcleos (**reação em cadeia**).`,
              r`Usada em usinas nucleares atuais e bombas de fissão.`,
            ],
          },
          right: {
            label: "Fusão (união de núcleos leves)",
            tone: "good",
            items: [
              r`Dois núcleos muito leves se fundem formando um núcleo mais estável: $$ {}^{2}_{1}\mathrm{H} + {}^{3}_{1}\mathrm{H} \rightarrow {}^{4}_{2}\mathrm{He} + {}^{1}_{0}n. $$`,
              r`Exige temperaturas altíssimas (milhões de kelvin) para vencer a repulsão elétrica entre prótons.`,
              r`É a fonte de energia do Sol e das estrelas.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "De onde vem a energia? O defeito de massa",
          text: r`Se você pesar um núcleo de hélio ($^{4}_{2}\mathrm{He}$) montado e comparar com a soma dos pesos de $2$ prótons e $2$ nêutrons separados, vai notar que o núcleo montado é **mais leve**! Essa diferença desaparecida chama-se **defeito de massa** ($\Delta m$): é exatamente a massa que foi convertida em **energia de ligação** para manter o núcleo unido.`,
        },
        {
          type: "formula",
          title: "Equivalência massa-energia",
          text: r`$$E = \Delta m\,c^2 \qquad\text{e, em escala atômica:}\qquad 1\text{ u} \longleftrightarrow 931{,}5\text{ MeV}$$ onde $c = 3{,}0\times 10^8\text{ m/s}$ é a velocidade da luz no vácuo (com $\Delta m$ em $\text{kg}$, $E$ sai em joules).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Energia a partir do defeito de massa",
          open: true,
          statement: r`(a) Quanta energia equivale a $1{,}0\text{ g}$ de massa? (b) Sabendo que o defeito de massa do $^{4}\mathrm{He}$ é $0{,}0304\text{ u}$, calcule sua energia de ligação em $\text{MeV}$.`,
          understand: r`No item (a) precisamos passar $1{,}0\text{ g}$ para quilogramas antes de multiplicar por $c^2$. No item (b), multiplicamos o defeito de massa em unidades atômicas ($\text{u}$) pelo fator de conversão $931{,}5\text{ MeV/u}$.`,
          steps: [
            r`**(a) Converta $1{,}0\text{ g}$ para $\text{kg}$ e aplique $E = mc^2$:** $$m = 1{,}0\times 10^{-3}\text{ kg}, \qquad E = (1{,}0\times 10^{-3})(3{,}0\times 10^8)^2 = 10^{-3}\cdot 9\times 10^{16} = 9{,}0\times 10^{13}\text{ J}.$$`,
            r`**(b) Energia de ligação do $^{4}\mathrm{He}$:** $$E_{\text{lig}} = 0{,}0304\text{ u} \cdot 931{,}5\text{ MeV/u} \approx 28{,}3\text{ MeV}.$$`,
          ],
          answer: r`(a) $9{,}0\times 10^{13}\text{ J}$; (b) $\approx 28{,}3\text{ MeV}$`,
          pitfalls: [
            r`Usar a massa em gramas dentro de $E = mc^2$: no SI, $1\text{ J} = 1\text{ kg}\cdot\text{m}^2/\text{s}^2$, então a massa tem que entrar em **quilogramas**.`,
          ],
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
