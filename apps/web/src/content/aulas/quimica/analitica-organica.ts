import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const equilibrioQuimico: Lesson = {
  slug: "equilibrio-quimico",
  title: "Equilíbrio Químico",
  summary: "Constante de equilíbrio, Le Chatelier, pH, ácidos e bases fracos, tampão e Kps.",
  goals: [
    "Escrever e calcular Kc e Kp",
    "Prever deslocamentos pelo princípio de Le Chatelier",
    "Calcular pH de ácidos e bases fortes, fracos e de tampões",
    "Usar o Kps para solubilidade e precipitação",
  ],
  sections: [
    {
      id: "constante",
      title: "Constante de equilíbrio",
      blocks: [
        {
          type: "text",
          text: r`Numa reação reversível, a ida e a volta acontecem ao mesmo tempo. No **equilíbrio**, as duas velocidades se igualam e as concentrações param de mudar (mas a reação continua, nos dois sentidos).`,
        },
        {
          type: "formula",
          title: "Kc",
          text: r`Para $a\mathrm{A}+b\mathrm{B}\rightleftharpoons c\mathrm{C}+d\mathrm{D}$: $$K_c=\frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}.$$ Sólidos e líquidos puros **não entram**. Para gases, também $K_p=K_c(RT)^{\Delta n}$.`,
        },
        {
          type: "list",
          items: [
            r`$K\gg1$: no equilíbrio predominam os produtos. $K\ll1$: predominam os reagentes.`,
            r`**Quociente** $Q$ (mesma fórmula, fora do equilíbrio): $Q<K$, a reação anda para a direita; $Q>K$, para a esquerda.`,
          ],
        },
        {
          type: "example",
          statement: r`$\mathrm{H_2+I_2\rightleftharpoons2HI}$, $K=64$, começando com $1$ mol/L de $\mathrm{H_2}$ e de $\mathrm{I_2}$. Concentrações no equilíbrio?`,
          steps: [
            r`Tabela: reagem $x$ de cada; formam $2x$. $\frac{(2x)^2}{(1-x)^2}=64\Rightarrow\frac{2x}{1-x}=8$.`,
            r`$2x=8-8x\Rightarrow x=0{,}8$.`,
          ],
          answer: r`$[\mathrm{HI}]=1{,}6$; $[\mathrm{H_2}]=[\mathrm{I_2}]=0{,}2$ mol/L`,
        },
      ],
    },
    {
      id: "le-chatelier",
      title: "Le Chatelier",
      blocks: [
        {
          type: "text",
          text: r`Perturbado, o equilíbrio se desloca para **compensar** a perturbação:`,
        },
        {
          type: "list",
          items: [
            r`Adicionar um participante desloca para consumi-lo; retirar, para repô-lo.`,
            r`Aumentar a pressão desloca para o lado com **menos mols de gás**.`,
            r`Aquecer favorece o sentido **endotérmico** (e é a única perturbação que muda o valor de $K$).`,
            r`Catalisador não desloca nada: só faz chegar mais rápido.`,
          ],
        },
      ],
    },
    {
      id: "acido-base",
      title: "pH, ácidos e bases",
      blocks: [
        {
          type: "formula",
          title: "pH",
          text: r`$\mathrm{pH}=-\log[\mathrm{H^+}]$, $\mathrm{pOH}=-\log[\mathrm{OH^-}]$ e, a $25\,^\circ\mathrm{C}$, $\mathrm{pH}+\mathrm{pOH}=14$ ($K_w=10^{-14}$).`,
        },
        {
          type: "list",
          items: [
            r`**Ácido forte** ($\mathrm{HCl}$, $\mathrm{HNO_3}$): ioniza todo; $[\mathrm{H^+}]=$ concentração do ácido.`,
            r`**Ácido fraco:** $[\mathrm{H^+}]\approx\sqrt{K_a\,C}$ (quando ioniza pouco). Do mesmo jeito, base fraca: $[\mathrm{OH^-}]\approx\sqrt{K_bC}$.`,
            r`**Par conjugado:** $K_a\cdot K_b=K_w$.`,
          ],
        },
        {
          type: "formula",
          title: "Tampão (Henderson-Hasselbalch)",
          text: r`Um ácido fraco com seu sal resiste a mudanças de pH: $$\mathrm{pH}=\mathrm{p}K_a+\log\frac{[\text{base conjugada}]}{[\text{ácido}]}.$$`,
        },
      ],
    },
    {
      id: "kps",
      title: "Produto de solubilidade",
      blocks: [
        {
          type: "formula",
          title: "Kps",
          text: r`Para $\mathrm{AgCl(s)\rightleftharpoons Ag^++Cl^-}$: $K_{ps}=[\mathrm{Ag^+}][\mathrm{Cl^-}]=s^2$. Para $\mathrm{Ag_2CrO_4}$: $K_{ps}=(2s)^2s=4s^3$.`,
        },
        {
          type: "text",
          text: r`Se o produto das concentrações na mistura ($Q$) passa do $K_{ps}$, **precipita**. Um **íon comum** já presente diminui a solubilidade.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Escreva $K_c$ de $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$.`, r`Produtos sobre reagentes, com expoentes.`, [r`$\frac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3}$.`], r`$K_c=\frac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3}$`),
      ex(r`pH de $\mathrm{HCl}$ $0{,}01$ mol/L.`, r`Ácido forte.`, [r`$-\log10^{-2}$.`], r`$2$`),
      ex(r`pH de $\mathrm{NaOH}$ $0{,}001$ mol/L.`, r`pOH primeiro.`, [r`$\mathrm{pOH}=3$.`], r`$11$`),
      ex(r`Sólidos entram na expressão de $K$?`, r`Concentração constante.`, [r`Não.`], r`Não`),
      ex(r`$K=10^{10}$: o que predomina no equilíbrio?`, r`$K$ grande.`, [r`Produtos.`], r`Os produtos`),
    ],
    [
      ex(r`$\mathrm{H_2+I_2\rightleftharpoons2HI}$ com $[\mathrm{H_2}]=[\mathrm{I_2}]=0{,}1$ e $[\mathrm{HI}]=0{,}8$. Calcule $K_c$.`, r`Expressão.`, [r`$\frac{0{,}64}{0{,}01}$.`], r`$64$`),
      ex(r`No equilíbrio $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$, para onde desloca ao adicionar $\mathrm{N_2}$? E ao aumentar a pressão?`, r`Le Chatelier.`, [r`Consome o $\mathrm{N_2}$: direita. Pressão: lado com menos mols de gás ($2<4$): direita.`], r`Para a direita nos dois casos`),
      ex(r`pH de ácido acético $0{,}1$ mol/L, $K_a=1{,}8\times10^{-5}$.`, r`$[\mathrm{H^+}]\approx\sqrt{K_aC}$.`, [r`$\sqrt{1{,}8\times10^{-6}}\approx1{,}34\times10^{-3}$.`], r`$\approx2{,}87$`),
      ex(r`Solubilidade do $\mathrm{AgCl}$ ($K_{ps}=1{,}8\times10^{-10}$).`, r`$s^2=K_{ps}$.`, [r`$\sqrt{1{,}8\times10^{-10}}$.`], r`$\approx1{,}34\times10^{-5}$ mol/L`),
      ex(r`Numa reação exotérmica em equilíbrio, o que acontece ao aquecer?`, r`Favorece o endotérmico.`, [r`Desloca para os reagentes e $K$ diminui.`], r`Desloca para a esquerda; $K$ diminui`),
    ],
    [
      ex(r`$\mathrm{H_2+I_2\rightleftharpoons2HI}$, $K=64$, partindo de $1$ mol/L de cada reagente. Concentrações no equilíbrio?`, r`$\frac{2x}{1-x}=8$.`, [r`$x=0{,}8$.`], r`$[\mathrm{HI}]=1{,}6$; $[\mathrm{H_2}]=[\mathrm{I_2}]=0{,}2$`),
      ex(r`Tampão com ácido acético e acetato, ambos $0{,}1$ mol/L ($\mathrm{p}K_a=4{,}74$). pH? E com o acetato a $0{,}2$?`, r`Henderson-Hasselbalch.`, [r`$\log1=0$; $\log2\approx0{,}30$.`], r`$4{,}74$ e $5{,}04$`),
      ex(r`Como se relacionam $K_p$ e $K_c$?`, r`Mols de gás.`, [r`$K_p=K_c(RT)^{\Delta n}$, com $\Delta n$ = mols de gás dos produtos menos dos reagentes.`], r`$K_p=K_c(RT)^{\Delta n}$`),
      ex(r`Solubilidade do $\mathrm{AgCl}$ em $\mathrm{NaCl}$ $0{,}1$ mol/L.`, r`Íon comum: $[\mathrm{Cl^-}]\approx0{,}1$.`, [r`$s=\frac{1{,}8\times10^{-10}}{0{,}1}$.`], r`$1{,}8\times10^{-9}$ mol/L (bem menor que em água)`),
      ex(r`$K_b$ do acetato, sabendo $K_a=1{,}8\times10^{-5}$.`, r`$K_aK_b=K_w$.`, [r`$\frac{10^{-14}}{1{,}8\times10^{-5}}$.`], r`$\approx5{,}6\times10^{-10}$`),
    ],
    [
      ex(r`Misturam-se soluções que ficam com $[\mathrm{Ag^+}]=[\mathrm{Cl^-}]=10^{-4}$ mol/L. Precipita $\mathrm{AgCl}$?`, r`Compare $Q$ com $K_{ps}$.`, [r`$Q=10^{-8}>1{,}8\times10^{-10}$.`], r`Sim`),
      ex(r`Grau de ionização do ácido acético $0{,}1$ mol/L.`, r`$\alpha=\frac{[\mathrm{H^+}]}{C}$.`, [r`$\frac{1{,}34\times10^{-3}}{0{,}1}$.`], r`$\approx1{,}3\%$`),
      ex(r`A solubilidade do $\mathrm{Ag_2CrO_4}$ é $6{,}5\times10^{-5}$ mol/L. Calcule o $K_{ps}$.`, r`$K_{ps}=4s^3$.`, [r`$4\cdot(6{,}5\times10^{-5})^3=4\cdot2{,}75\times10^{-13}$.`], r`$\approx1{,}1\times10^{-12}$`),
      ex(r`pH de $\mathrm{NH_3}$ $0{,}1$ mol/L, $K_b=1{,}8\times10^{-5}$.`, r`$[\mathrm{OH^-}]\approx\sqrt{K_bC}$.`, [r`$1{,}34\times10^{-3}$; $\mathrm{pOH}\approx2{,}87$.`], r`$\approx11{,}13$`),
      ex(r`$Q>K$: para que lado a reação anda?`, r`Excesso de produtos.`, [r`Precisa consumir produtos.`], r`Para a esquerda`),
    ],
  ],
  moreTopics: [],
};

export const analises: Lesson = {
  slug: "analises",
  title: "Análises",
  summary: "Volumetria (titulações) e gravimetria: padrões, indicadores e cálculos.",
  goals: [
    "Fazer cálculos de titulação ácido-base",
    "Escolher indicadores e entender o ponto de equivalência",
    "Padronizar soluções com padrão primário",
    "Fazer cálculos gravimétricos e de outras volumetrias",
  ],
  sections: [
    {
      id: "volumetria",
      title: "Volumetria",
      blocks: [
        {
          type: "text",
          text: r`Na **titulação**, uma solução de concentração conhecida (o **titulante**, na bureta) é adicionada até reagir completamente com a amostra (o **titulado**). O **ponto de equivalência** é quando as quantidades estão na proporção da reação; o **ponto final** é quando o indicador muda de cor (idealmente, os dois quase coincidem).`,
        },
        {
          type: "formula",
          title: "Cálculo básico",
          text: r`No ponto de equivalência, os mols reagem na proporção da equação. Para $1:1$: $M_aV_a=M_bV_b$. Para $\mathrm{H_2SO_4+2NaOH}$: $n_{NaOH}=2\,n_{H_2SO_4}$.`,
        },
        {
          type: "example",
          statement: r`$10$ mL de vinagre gastam $20$ mL de $\mathrm{NaOH}$ $0{,}5$ mol/L. Concentração de ácido acético ($60$ g/mol)?`,
          steps: [
            r`$n_{NaOH}=0{,}02\cdot0{,}5=0{,}01$ mol, que reagem com $0{,}01$ mol de ácido.`,
            r`$\frac{0{,}01}{0{,}01\text{ L}}=1$ mol/L $=60$ g/L.`,
          ],
          answer: r`$1$ mol/L ($6\%$ em massa/volume)`,
        },
        {
          type: "list",
          items: [
            r`**Padrão primário:** substância pura, estável, não higroscópica e de massa molar alta, usada para **padronizar** soluções (ex.: biftalato de potássio para $\mathrm{NaOH}$, $\mathrm{Na_2CO_3}$ para ácidos).`,
            r`**Indicador:** escolha um que mude de cor perto do pH do ponto de equivalência. Ácido forte com base forte: pH $7$. Ácido fraco com base forte: pH $>7$ (fenolftaleína). Base fraca com ácido forte: pH $<7$ (alaranjado de metila).`,
            r`Na **meia-equivalência** de um ácido fraco, $\mathrm{pH}=\mathrm{p}K_a$.`,
          ],
        },
        {
          type: "text",
          text: r`Outras volumetrias seguem a mesma lógica: **complexometria** com EDTA ($1:1$ com o metal, usada para dureza da água), **redox** (permanganometria: $\mathrm{MnO_4^-+5Fe^{2+}}$) e **precipitação** (método de Mohr, com $\mathrm{Ag^+}$ e cromato como indicador).`,
        },
      ],
    },
    {
      id: "gravimetria",
      title: "Gravimetria",
      blocks: [
        {
          type: "text",
          text: r`Na gravimetria, o analito é transformado num **precipitado** puro e de composição conhecida, que é filtrado, seco e pesado.`,
        },
        {
          type: "formula",
          title: "Fator gravimétrico",
          text: r`$m_{analito}=m_{precipitado}\times\dfrac{(\text{n. de átomos})\cdot M_{analito}}{M_{precipitado}}$. Ex.: ferro pesado como $\mathrm{Fe_2O_3}$: fator $\frac{2\cdot56}{160}=0{,}7$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`No ponto de equivalência de $\mathrm{HCl+NaOH}$, o que se iguala?`, r`Proporção $1:1$.`, [r`Mols de ácido e de base.`], r`$n_{ácido}=n_{base}$`),
      ex(r`De que cor fica a fenolftaleína em meio básico?`, r`Incolor no ácido.`, [r`Rosa.`], r`Rosa`),
      ex(r`Que volume de $\mathrm{HCl}$ $0{,}1$ mol/L neutraliza $25$ mL de $\mathrm{NaOH}$ $0{,}1$ mol/L?`, r`$M_aV_a=M_bV_b$.`, [r`Mesmas concentrações.`], r`$25$ mL`),
      ex(r`Cite características de um padrão primário.`, r`Para pesar com confiança.`, [r`Alta pureza, estável, não absorve umidade, massa molar alta.`], r`Puro, estável, não higroscópico`),
      ex(r`O que se mede na gravimetria?`, r`Balança.`, [r`A massa de um precipitado.`], r`Massa`),
    ],
    [
      ex(r`$20$ mL de $\mathrm{HCl}$ gastam $15$ mL de $\mathrm{NaOH}$ $0{,}2$ mol/L. Concentração do $\mathrm{HCl}$?`, r`Mols de base.`, [r`$0{,}015\cdot0{,}2=0{,}003$ mol em $0{,}02$ L.`], r`$0{,}15$ mol/L`),
      ex(r`$10$ mL de $\mathrm{H_2SO_4}$ gastam $20$ mL de $\mathrm{NaOH}$ $0{,}1$ mol/L. Concentração do ácido?`, r`Diprótico: $1:2$.`, [r`$n_{NaOH}=0{,}002$; ácido $0{,}001$ mol em $0{,}01$ L.`], r`$0{,}1$ mol/L`),
      ex(r`$0{,}287$ g de $\mathrm{AgCl}$ ($143{,}5$ g/mol) foram obtidos. Massa de cloro na amostra? ($\mathrm{Cl}=35{,}5$)`, r`Fator $\frac{35{,}5}{143{,}5}$.`, [r`$0{,}287\cdot0{,}2474$.`], r`$0{,}071$ g`),
      ex(r`O que é uma titulação de retorno?`, r`Excesso conhecido.`, [r`Adiciona-se excesso conhecido de um reagente e titula-se o que sobrou.`], r`Titula-se o excesso que sobrou`),
      ex(r`Que indicador usar na titulação de ácido acético com $\mathrm{NaOH}$?`, r`O pH de equivalência é básico.`, [r`O acetato deixa o meio básico (pH $\approx8{,}7$).`], r`Fenolftaleína`),
    ],
    [
      ex(r`$10$ mL de vinagre gastam $20$ mL de $\mathrm{NaOH}$ $0{,}5$ mol/L. Concentração em g/L de ácido acético?`, r`$0{,}01$ mol em $10$ mL.`, [r`$1$ mol/L $\cdot60$ g/mol.`], r`$60$ g/L`),
      ex(r`$0{,}53$ g de amostra de $\mathrm{Na_2CO_3}$ gastam $80$ mL de $\mathrm{HCl}$ $0{,}1$ mol/L (até $\mathrm{CO_2}$). Pureza? ($106$ g/mol)`, r`$\mathrm{Na_2CO_3+2HCl}$.`, [r`$\mathrm{HCl}$: $0{,}008$ mol; carbonato: $0{,}004$ mol $=0{,}424$ g.`], r`$80\%$`),
      ex(r`$0{,}4$ g de $\mathrm{Fe_2O_3}$ foram pesados. Massa de ferro? ($\mathrm{Fe}=56$, $\mathrm{Fe_2O_3}=160$)`, r`Fator $0{,}7$.`, [r`$0{,}4\cdot0{,}7$.`], r`$0{,}28$ g`),
      ex(r`$0{,}4084$ g de biftalato ($204{,}2$ g/mol, $1:1$ com $\mathrm{NaOH}$) gastam $20$ mL de $\mathrm{NaOH}$. Concentração da base?`, r`Mols de biftalato.`, [r`$\frac{0{,}4084}{204{,}2}=0{,}002$ mol em $0{,}02$ L.`], r`$0{,}1$ mol/L`),
      ex(r`$20$ mL de $\mathrm{KMnO_4}$ $0{,}02$ mol/L oxidam quanto $\mathrm{Fe^{2+}}$? ($\mathrm{MnO_4^-+5Fe^{2+}}$)`, r`Proporção $1:5$.`, [r`$\mathrm{MnO_4^-}$: $4\times10^{-4}$ mol.`], r`$2\times10^{-3}$ mol de $\mathrm{Fe^{2+}}$`),
    ],
    [
      ex(r`$50$ mL de água gastam $10$ mL de EDTA $0{,}01$ mol/L. Dureza em mg/L de $\mathrm{CaCO_3}$?`, r`EDTA reage $1:1$ com $\mathrm{Ca^{2+}}$.`, [r`$10^{-4}$ mol em $0{,}05$ L $=0{,}002$ mol/L; vezes $100$ g/mol $=0{,}2$ g/L.`], r`$200$ mg/L`),
      ex(r`Por que o pH no ponto de equivalência de ácido fraco com base forte é maior que $7$?`, r`O que sobra em solução.`, [r`Sobra o sal do ácido fraco, cujo ânion hidrolisa liberando $\mathrm{OH^-}$.`], r`Hidrólise da base conjugada`),
      ex(r`Na titulação de ácido fraco, quanto vale o pH na meia-equivalência?`, r`Henderson com $[A^-]=[HA]$.`, [r`$\log1=0$.`], r`$\mathrm{pH}=\mathrm{p}K_a$`),
      ex(r`O que acontece se o indicador vira longe do pH de equivalência?`, r`Ponto final $\ne$ equivalência.`, [r`Lê-se um volume errado: erro sistemático da titulação.`], r`Erro de titulação`),
      ex(r`Como funciona o método de Mohr para cloreto?`, r`Precipitação com indicador.`, [r`Titula-se com $\mathrm{Ag^+}$; o $\mathrm{AgCl}$ precipita primeiro e, no fim, o excesso de $\mathrm{Ag^+}$ forma $\mathrm{Ag_2CrO_4}$, vermelho-tijolo.`], r`O cromato de prata sinaliza o fim`),
    ],
  ],
  moreTopics: [],
};

export const estatisticaAnalitica: Lesson = {
  slug: "estatistica-quimica-analitica",
  title: "Estatística",
  summary: "Tratamento de dados em química analítica: erros, desvio padrão, intervalo de confiança, testes e calibração.",
  goals: [
    "Distinguir exatidão, precisão e os tipos de erro",
    "Calcular média, desvio padrão e desvio padrão relativo",
    "Montar intervalos de confiança e aplicar testes t e Q",
    "Usar curvas de calibração e algarismos significativos",
  ],
  sections: [
    {
      id: "erros",
      title: "Exatidão, precisão e erros",
      blocks: [
        {
          type: "list",
          items: [
            r`**Exatidão:** proximidade do valor verdadeiro. **Precisão:** proximidade das medidas entre si.`,
            r`**Erro sistemático (determinado):** sempre no mesmo sentido (vidraria descalibrada, indicador errado). Afeta a exatidão e se corrige com padrões certificados e brancos.`,
            r`**Erro aleatório (indeterminado):** flutuações dos dois lados. Afeta a precisão e diminui fazendo **mais replicatas**.`,
          ],
        },
        {
          type: "formula",
          title: "Medidas",
          text: r`Média $\bar x$; desvio padrão $s=\sqrt{\frac{\sum(x_i-\bar x)^2}{n-1}}$; desvio padrão relativo $\mathrm{DPR}=\frac{s}{\bar x}\times100\%$; erro relativo $\frac{\bar x-x_{verdadeiro}}{x_{verdadeiro}}$.`,
        },
      ],
    },
    {
      id: "inferencia",
      title: "Intervalos e testes",
      blocks: [
        {
          type: "formula",
          title: "Intervalo de confiança",
          text: r`$$\mu=\bar x\pm\frac{t\,s}{\sqrt n},$$ com $t$ de Student para $n-1$ graus de liberdade ($95\%$: $t=4{,}30$ para $n=3$; $3{,}18$ para $n=4$; $2{,}78$ para $n=5$).`,
        },
        {
          type: "formula",
          title: "Teste t contra valor de referência",
          text: r`$t_{calc}=\dfrac{|\bar x-\mu|\sqrt n}{s}$. Se $t_{calc}>t_{tabela}$, a diferença é significativa (há erro sistemático).`,
        },
        {
          type: "formula",
          title: "Teste Q (Dixon) para valores suspeitos",
          text: r`$Q=\dfrac{|\text{suspeito}-\text{vizinho mais próximo}|}{\text{amplitude}}$. Se $Q>Q_{crítico}$, descarte. ($95\%$: $Q_{crít}=0{,}970$ para $n=3$; $0{,}829$ para $n=4$; $0{,}710$ para $n=5$.)`,
        },
      ],
    },
    {
      id: "calibracao",
      title: "Calibração e algarismos significativos",
      blocks: [
        {
          type: "text",
          text: r`Numa **curva de calibração**, medem-se padrões de concentração conhecida e ajusta-se uma reta $y=a+bx$ (mínimos quadrados). A concentração da amostra é $x=\frac{y-a}{b}$. O **limite de detecção** costuma ser estimado por $\frac{3s_{branco}}{b}$.`,
        },
        {
          type: "list",
          items: [
            r`Na **soma e subtração**, o resultado tem tantas **casas decimais** quanto o termo com menos casas: $12{,}11+0{,}3=12{,}4$.`,
            r`Na **multiplicação e divisão**, tantos **algarismos significativos** quanto o termo com menos: $2{,}05\times3{,}1=6{,}4$.`,
            r`Propagação: em somas, $s_y=\sqrt{s_1^2+s_2^2}$; em produtos e divisões, somam-se os quadrados dos desvios **relativos**.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Diferencie exatidão e precisão.`, r`Valor verdadeiro x entre si.`, [r`Exatidão: perto do verdadeiro. Precisão: medidas concordam entre si.`], r`Exatidão: verdade; precisão: repetibilidade`),
      ex(r`Uma pipeta descalibrada causa que tipo de erro?`, r`Sempre no mesmo sentido.`, [r`Sistemático.`], r`Sistemático`),
      ex(r`Média de $10{,}1$; $10{,}3$; $10{,}2$.`, r`Some e divida.`, [r`$\frac{30{,}6}{3}$.`], r`$10{,}2$`),
      ex(r`Valor verdadeiro $10{,}0$ e média $10{,}2$. Erro absoluto?`, r`Diferença.`, [r`$10{,}2-10{,}0$.`], r`$0{,}2$`),
      ex(r`E o erro relativo?`, r`Divida pelo verdadeiro.`, [r`$\frac{0{,}2}{10}$.`], r`$2\%$`),
    ],
    [
      ex(r`Desvio padrão de $10{,}1$; $10{,}3$; $10{,}2$.`, r`Desvios $-0{,}1$; $0{,}1$; $0$.`, [r`$\sqrt{\frac{0{,}02}{2}}$.`], r`$0{,}1$`),
      ex(r`Desvio padrão relativo dos mesmos dados.`, r`$\frac{s}{\bar x}$.`, [r`$\frac{0{,}1}{10{,}2}$.`], r`$\approx0{,}98\%$`),
      ex(r`Quanto é $2{,}05\times3{,}1$ com os algarismos certos?`, r`O menor tem $2$ significativos.`, [r`$6{,}355$.`], r`$6{,}4$`),
      ex(r`Quanto é $12{,}11+0{,}3$?`, r`Menos casas decimais: uma.`, [r`$12{,}41$.`], r`$12{,}4$`),
      ex(r`IC de $95\%$ para os dados $10{,}1$; $10{,}3$; $10{,}2$ ($t=4{,}30$).`, r`$\bar x\pm\frac{ts}{\sqrt n}$.`, [r`$\frac{4{,}30\cdot0{,}1}{\sqrt3}\approx0{,}25$.`], r`$10{,}2\pm0{,}25$`),
    ],
    [
      ex(r`Dados $10{,}1$; $10{,}2$; $10{,}3$; $10{,}9$. O $10{,}9$ pode ser descartado? ($Q_{crít}=0{,}829$)`, r`Teste Q.`, [r`$Q=\frac{10{,}9-10{,}3}{10{,}9-10{,}1}=0{,}75$.`], r`Não ($0{,}75<0{,}829$): fica`),
      ex(r`Média $10{,}2$, $s=0{,}1$, $n=3$, valor certificado $10{,}0$. Há erro sistemático a $95\%$? ($t=4{,}30$)`, r`$t_{calc}=\frac{|\bar x-\mu|\sqrt n}{s}$.`, [r`$\frac{0{,}2\sqrt3}{0{,}1}\approx3{,}46$.`], r`Não: $3{,}46<4{,}30$`),
      ex(r`Duas massas com desvios $0{,}03$ e $0{,}04$ g são somadas. Desvio da soma?`, r`$\sqrt{s_1^2+s_2^2}$.`, [r`$\sqrt{0{,}0009+0{,}0016}$.`], r`$0{,}05$ g`),
      ex(r`Calibração $A=0{,}1c+0{,}02$. A amostra deu $A=0{,}32$. Concentração?`, r`Isole $c$.`, [r`$\frac{0{,}32-0{,}02}{0{,}1}$.`], r`$3$`),
      ex(r`Limite de detecção com $s_{branco}=0{,}002$ e inclinação $0{,}1$.`, r`$\frac{3s}{b}$.`, [r`$\frac{0{,}006}{0{,}1}$.`], r`$0{,}06$`),
    ],
    [
      ex(r`Uma razão tem numerador com desvio relativo $0{,}5\%$ e denominador com $1\%$. Desvio relativo da razão?`, r`Some os quadrados dos relativos.`, [r`$\sqrt{0{,}25+1}\%$.`], r`$\approx1{,}1\%$`),
      ex(r`Pontos de calibração $(0;0{,}01)$, $(1;0{,}11)$, $(2;0{,}21)$. Equação da reta?`, r`Estão alinhados.`, [r`Inclinação $0{,}1$, intercepto $0{,}01$.`], r`$y=0{,}01+0{,}1x$`),
      ex(r`$[\mathrm{H^+}]=1{,}34\times10^{-3}$ (três significativos). Como escrever o pH?`, r`No pH, o número de **casas decimais** é o de significativos de $[\mathrm{H^+}]$.`, [r`$-\log(1{,}34\times10^{-3})=2{,}873$.`], r`$2{,}873$`),
      ex(r`Por que mais replicatas estreitam o intervalo de confiança?`, r`Dois efeitos.`, [r`$\sqrt n$ cresce no denominador e $t$ diminui com mais graus de liberdade.`], r`Por $\sqrt n$ e por $t$ menor`),
      ex(r`Como detectar um erro sistemático do método?`, r`Material de referência.`, [r`Analise um padrão certificado e compare com o valor certificado (teste t).`], r`Com padrão certificado e teste t`),
    ],
  ],
  moreTopics: [],
};

export const introducaoOrganica: Lesson = {
  slug: "introducao-a-quimica-organica",
  title: "Introdução à Química Orgânica",
  summary: "O carbono, cadeias, funções orgânicas, nomenclatura e isomeria.",
  goals: [
    "Entender as características do carbono e classificar cadeias",
    "Reconhecer as principais funções orgânicas",
    "Nomear compostos simples pela IUPAC",
    "Identificar isomeria plana e espacial",
  ],
  sections: [
    {
      id: "carbono",
      title: "O carbono e as cadeias",
      blocks: [
        {
          type: "list",
          items: [
            r`O carbono é **tetravalente** (faz $4$ ligações) e forma cadeias longas consigo mesmo.`,
            r`Hibridização: só ligações simples, $sp^3$; uma dupla, $sp^2$; uma tripla ou duas duplas, $sp$.`,
            r`Classificação dos carbonos: **primário** (ligado a $1$ carbono), **secundário** ($2$), **terciário** ($3$), **quaternário** ($4$).`,
            r`Cadeias: aberta ou fechada; normal ou ramificada; saturada (só simples) ou insaturada; homogênea ou heterogênea (com heteroátomo entre carbonos); aromática (com anel benzênico).`,
          ],
        },
      ],
    },
    {
      id: "funcoes",
      title: "Funções orgânicas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Hidrocarbonetos:** só C e H. Alcanos (simples, $-\text{ano}$), alcenos (dupla, $-\text{eno}$), alcinos (tripla, $-\text{ino}$), aromáticos.`,
            r`**Álcool:** $-\mathrm{OH}$ em carbono saturado ($-\text{ol}$). **Fenol:** $-\mathrm{OH}$ no anel aromático.`,
            r`**Aldeído:** $-\mathrm{CHO}$ na ponta ($-\text{al}$). **Cetona:** $\mathrm{C=O}$ no meio ($-\text{ona}$).`,
            r`**Ácido carboxílico:** $-\mathrm{COOH}$ ($\text{ácido}\dots-\text{oico}$). **Éster:** $-\mathrm{COO}-$ ($-\text{ato de}\ -\text{ila}$). **Éter:** $-\mathrm{O}-$ entre carbonos.`,
            r`**Amina:** derivada da amônia ($-\mathrm{NH_2}$). **Amida:** $-\mathrm{CONH_2}$.`,
          ],
        },
        {
          type: "formula",
          title: "Nomenclatura IUPAC",
          text: r`**Prefixo** (número de carbonos da cadeia principal: met, et, prop, but, pent, hex...) + **infixo** (an, en, in) + **sufixo** (função). Numere a cadeia dando o menor número à função, depois às insaturações e ramificações. Ex.: $\mathrm{CH_3CH=CHCH_3}$ é but-2-eno.`,
        },
      ],
    },
    {
      id: "isomeria",
      title: "Isomeria",
      blocks: [
        {
          type: "text",
          text: r`**Isômeros** têm a mesma fórmula molecular e estruturas diferentes.`,
        },
        {
          type: "list",
          items: [
            r`**Plana:** de cadeia (butano e metilpropano), de posição (propan-1-ol e propan-2-ol), de função (etanol e éter dimetílico), de compensação e tautomeria.`,
            r`**Geométrica (cis/trans):** precisa de dupla (ou anel) e de **dois ligantes diferentes em cada carbono** da dupla. O but-2-eno tem; o but-1-eno não.`,
            r`**Óptica:** precisa de **carbono quiral** (ligado a quatro grupos diferentes). Com $n$ carbonos quirais diferentes, até $2^n$ estereoisômeros.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quantas ligações o carbono faz?`, r`Tetravalente.`, [r`Quatro.`], r`$4$`),
      ex(r`Hibridização do carbono no eteno.`, r`Uma dupla.`, [r`Três regiões.`], r`$sp^2$`),
      ex(r`Função do $\mathrm{CH_3OH}$.`, r`$-\mathrm{OH}$ em carbono saturado.`, [r`Metanol.`], r`Álcool`),
      ex(r`Função do $\mathrm{CH_3COOH}$.`, r`$-\mathrm{COOH}$.`, [r`Ácido acético (etanoico).`], r`Ácido carboxílico`),
      ex(r`Nome de $\mathrm{CH_3CH_2CH_3}$.`, r`Três carbonos, só simples.`, [r`prop + an + o.`], r`Propano`),
    ],
    [
      ex(r`Nome de $\mathrm{CH_3CH=CHCH_3}$.`, r`Quatro carbonos, dupla no C2.`, [r`but + en, posição 2.`], r`But-2-eno`),
      ex(r`No 2-metilbutano, quantos carbonos primários, secundários e terciários?`, r`$\mathrm{CH_3-CH(CH_3)-CH_2-CH_3}$.`, [r`Três $\mathrm{CH_3}$ primários; o $\mathrm{CH_2}$ é secundário; o $\mathrm{CH}$ é terciário.`], r`$3$ primários, $1$ secundário, $1$ terciário`),
      ex(r`Função do $\mathrm{CH_3COCH_3}$.`, r`$\mathrm{C=O}$ no meio.`, [r`Propanona (acetona).`], r`Cetona`),
      ex(r`Função do $\mathrm{CH_3CHO}$.`, r`$-\mathrm{CHO}$ na ponta.`, [r`Etanal.`], r`Aldeído`),
      ex(r`Fórmulas moleculares do cicloexano e do benzeno.`, r`Anel de $6$ carbonos.`, [r`Cicloexano: saturado. Benzeno: três duplas alternadas.`], r`$\mathrm{C_6H_{12}}$ e $\mathrm{C_6H_6}$`),
    ],
    [
      ex(r`Quais os isômeros de $\mathrm{C_4H_{10}}$ e que isomeria é?`, r`Cadeia normal ou ramificada.`, [r`Butano e metilpropano.`], r`Isomeria de cadeia`),
      ex(r`Etanol e éter dimetílico ($\mathrm{C_2H_6O}$): que isomeria?`, r`Funções diferentes.`, [r`Álcool e éter.`], r`De função`),
      ex(r`But-2-eno tem isomeria cis/trans? E o but-1-eno?`, r`Ligantes em cada carbono da dupla.`, [r`But-2-eno: cada C da dupla tem $\mathrm{H}$ e $\mathrm{CH_3}$: sim. But-1-eno: o C1 tem dois H: não.`], r`Só o but-2-eno`),
      ex(r`O butan-2-ol tem carbono quiral?`, r`$\mathrm{CH_3-CH(OH)-CH_2-CH_3}$.`, [r`O C2 tem $\mathrm{H}$, $\mathrm{OH}$, $\mathrm{CH_3}$ e $\mathrm{C_2H_5}$: quatro diferentes.`], r`Sim (o C2)`),
      ex(r`Nome de $\mathrm{CH_3CH(CH_3)CH_2CH_3}$.`, r`Cadeia principal de $4$ carbonos com metila.`, [r`Metil no C2.`], r`2-metilbutano`),
    ],
    [
      ex(r`Uma molécula tem $2$ carbonos quirais diferentes (sem forma meso). Quantos estereoisômeros?`, r`$2^n$.`, [r`$2^2$.`], r`$4$`),
      ex(r`Nome de $\mathrm{CH_2=CH-CH_2OH}$.`, r`A função $-\mathrm{OH}$ manda na numeração.`, [r`OH no C1, dupla no C2.`], r`Prop-2-en-1-ol`),
      ex(r`Qual o éster formado por ácido acético e etanol?`, r`$-\text{ato de}\ -\text{ila}$.`, [r`Etanoato de etila.`], r`Etanoato de etila (acetato de etila)`),
      ex(r`Grau de insaturação do benzeno ($\mathrm{C_6H_6}$).`, r`$\frac{2C+2-H}{2}$.`, [r`$\frac{12+2-6}{2}$.`], r`$4$ (um anel e três duplas)`),
      ex(r`Classifique a amina $\mathrm{(CH_3)_2NH}$.`, r`Quantos carbonos ligados ao N.`, [r`Dois grupos metila.`], r`Secundária`),
    ],
  ],
  moreTopics: [],
};

export const reatividadeOrganica: Lesson = {
  slug: "reatividade-dos-compostos-organicos",
  title: "Reatividade dos Compostos Orgânicos",
  summary: "Efeitos eletrônicos, acidez e basicidade, e as reações de substituição, adição, eliminação e oxidação.",
  goals: [
    "Usar efeitos indutivo e de ressonância para comparar acidez e basicidade",
    "Reconhecer nucleófilos, eletrófilos e intermediários",
    "Prever produtos de adição (Markovnikov), substituição e eliminação",
    "Prever produtos de oxidação de álcoois",
  ],
  sections: [
    {
      id: "efeitos",
      title: "Efeitos eletrônicos e acidez",
      blocks: [
        {
          type: "list",
          items: [
            r`**Efeito indutivo:** átomos eletronegativos (Cl, O, N) puxam elétrons pelas ligações $\sigma$. Grupos alquila doam um pouco.`,
            r`**Ressonância:** elétrons espalhados por várias posições estabilizam a molécula ou o íon.`,
            r`Um ácido é mais forte quanto mais **estável** for sua base conjugada. O carboxilato é estabilizado por ressonância; por isso, ácido carboxílico $>$ fenol $>$ álcool.`,
            r`Grupos que puxam elétrons aumentam a acidez: ácido cloroacético é mais forte que o acético.`,
            r`Aminas são básicas (par livre no N); amidas quase não (o par está em ressonância com o $\mathrm{C=O}$).`,
          ],
        },
      ],
    },
    {
      id: "reacoes",
      title: "Tipos de reação",
      blocks: [
        {
          type: "text",
          text: r`**Nucleófilo:** rico em elétrons (doa um par: $\mathrm{OH^-}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$). **Eletrófilo:** pobre em elétrons ($\mathrm{H^+}$, carbocátion, $\mathrm{NO_2^+}$).`,
        },
        {
          type: "list",
          items: [
            r`**Adição** (alcenos, alcinos): a dupla abre. Regra de **Markovnikov**: o $\mathrm{H}$ vai para o carbono da dupla que já tem mais H (passa pelo carbocátion mais estável). Com peróxidos, o $\mathrm{HBr}$ adiciona ao contrário (anti-Markovnikov).`,
            r`**Substituição:** troca de um átomo ou grupo. Alcanos: halogenação radicalar. Aromáticos: substituição **eletrofílica** (nitração, halogenação), mantendo o anel. Haletos de alquila: substituição **nucleofílica** ($S_N1$ ou $S_N2$).`,
            r`**Eliminação:** sai uma molécula pequena e forma-se uma dupla. Regra de **Zaitsev**: forma-se preferencialmente o alceno mais substituído.`,
            r`**Oxidação de álcoois:** primário $\to$ aldeído $\to$ ácido carboxílico; secundário $\to$ cetona; terciário não oxida.`,
          ],
        },
        {
          type: "formula",
          title: "Estabilidade de carbocátions",
          text: r`terciário $>$ secundário $>$ primário $>$ metila. Grupos alquila doam elétrons e estabilizam a carga positiva.`,
        },
        {
          type: "list",
          items: [
            r`$S_N2$: uma etapa, ataque por trás, **inversão** de configuração; favorecido em carbonos **pouco impedidos** (metila $>$ primário $>$ secundário).`,
            r`$S_N1$: passa por **carbocátion**; favorecido em carbonos **terciários**; leva a mistura racêmica.`,
            r`No anel aromático, grupos doadores ($-\mathrm{OH}$, $-\mathrm{NH_2}$, $-\mathrm{CH_3}$) dirigem para **orto/para**; grupos que retiram ($-\mathrm{NO_2}$, $-\mathrm{COOH}$) dirigem para **meta**.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Diferencie nucleófilo e eletrófilo.`, r`Quem doa e quem recebe elétrons.`, [r`Nucleófilo doa um par; eletrófilo recebe.`], r`Nucleófilo: rico em elétrons; eletrófilo: pobre`),
      ex(r`Qual reação é típica dos alcenos?`, r`A dupla abre.`, [r`Adição.`], r`Adição`),
      ex(r`Qual reação é típica do benzeno?`, r`O anel se mantém.`, [r`Substituição eletrofílica.`], r`Substituição`),
      ex(r`Ordene a estabilidade dos carbocátions.`, r`Mais grupos alquila, mais estável.`, [r`Terciário $>$ secundário $>$ primário.`], r`$3^\circ>2^\circ>1^\circ$`),
      ex(r`Produto principal de $\mathrm{HBr}$ + propeno.`, r`Markovnikov.`, [r`O H vai para o $\mathrm{CH_2}$; o Br, para o carbono do meio.`], r`2-bromopropano`),
    ],
    [
      ex(r`Características do mecanismo $S_N2$.`, r`Uma etapa.`, [r`Ataque e saída simultâneos, pelo lado oposto.`], r`Uma etapa, inversão, prefere carbono pouco impedido`),
      ex(r`Características do $S_N1$.`, r`Intermediário.`, [r`Forma carbocátion; prefere carbono terciário; racemiza.`], r`Duas etapas, carbocátion, terciário`),
      ex(r`2-bromobutano com base forte: qual alceno predomina?`, r`Zaitsev.`, [r`O mais substituído.`], r`But-2-eno`),
      ex(r`Ordene a acidez: ácido acético, fenol, etanol.`, r`Estabilidade da base conjugada.`, [r`Carboxilato (ressonância com dois O) $>$ fenóxido (ressonância no anel) $>$ etóxido.`], r`Ácido acético $>$ fenol $>$ etanol`),
      ex(r`Por que o ácido cloroacético é mais forte que o acético?`, r`Efeito indutivo.`, [r`O Cl puxa elétrons e estabiliza o carboxilato.`], r`Efeito indutivo retirador do Cl`),
    ],
    [
      ex(r`Hidratação do propeno em meio ácido: produto?`, r`Markovnikov.`, [r`O OH vai para o carbono do meio.`], r`Propan-2-ol`),
      ex(r`Na nitração do benzeno, quem é o eletrófilo?`, r`$\mathrm{HNO_3+H_2SO_4}$.`, [r`Íon nitrônio.`], r`$\mathrm{NO_2^+}$`),
      ex(r`O $-\mathrm{OH}$ do fenol dirige para onde? E o $-\mathrm{NO_2}$?`, r`Doador ou retirador.`, [r`$-\mathrm{OH}$ doa por ressonância; $-\mathrm{NO_2}$ retira.`], r`$-\mathrm{OH}$: orto/para; $-\mathrm{NO_2}$: meta`),
      ex(r`Por que aminas são básicas e amidas quase não?`, r`O par livre do N.`, [r`Na amida, o par livre do N fica em ressonância com o $\mathrm{C=O}$ e não está disponível.`], r`Ressonância na amida`),
      ex(r`O que dá a oxidação de etanol, propan-2-ol e metilpropan-2-ol?`, r`Primário, secundário, terciário.`, [r`Etanol: etanal e depois ácido acético. Propan-2-ol: propanona. Terciário: não oxida.`], r`Ácido (via aldeído); cetona; nada`),
    ],
    [
      ex(r`$\mathrm{HBr}$ + propeno na presença de peróxidos: produto?`, r`Anti-Markovnikov (radicalar).`, [r`O Br vai para o carbono da ponta.`], r`1-bromopropano`),
      ex(r`Ordene a reatividade em $S_N2$: $\mathrm{CH_3Br}$, brometo primário, secundário, terciário.`, r`Impedimento estérico.`, [r`Quanto menos grupos em volta, mais fácil o ataque por trás.`], r`$\mathrm{CH_3Br}>1^\circ>2^\circ>3^\circ$`),
      ex(r`Produtos da ozonólise (com redução) do but-2-eno.`, r`A dupla é cortada e vira $\mathrm{C=O}$ dos dois lados.`, [r`$\mathrm{CH_3CH=CHCH_3}\to2\,\mathrm{CH_3CHO}$.`], r`Duas moléculas de etanal`),
      ex(r`A esterificação é reversível. Como aumentar o rendimento do éster?`, r`Le Chatelier.`, [r`Usar excesso de um reagente ou retirar a água formada.`], r`Excesso de reagente ou retirar água`),
      ex(r`Por que o ânion carboxilato é tão estável?`, r`Onde fica a carga negativa.`, [r`A carga se divide igualmente entre os dois oxigênios por ressonância.`], r`Ressonância entre dois oxigênios`),
    ],
  ],
  moreTopics: [],
};
