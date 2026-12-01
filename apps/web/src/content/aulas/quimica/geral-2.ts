import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const solucoes: Lesson = {
  slug: "solucoes-e-separacao-de-misturas",
  title: "Soluções e Separação de Misturas",
  summary: "Concentrações, diluição, mistura de soluções, solubilidade e métodos de separação.",
  goals: [
    "Calcular concentração comum, molar, porcentagem e ppm",
    "Resolver diluições e misturas de soluções",
    "Interpretar solubilidade e soluções saturadas",
    "Escolher o método certo para separar uma mistura",
  ],
  sections: [
    {
      id: "concentracoes",
      title: "Concentrações",
      blocks: [
        {
          type: "text",
          text: r`Uma **solução** é uma mistura homogênea de um **soluto** (o que está dissolvido) num **solvente** (em geral a água). A concentração diz quanto soluto há em quanto de solução.`,
        },
        {
          type: "list",
          items: [
            r`**Comum:** $C=\frac{m_{soluto}}{V}$ (g/L).`,
            r`**Molar:** $M=\frac{n_{soluto}}{V}$ (mol/L). Relação: $C=M\cdot\text{massa molar}$.`,
            r`**Título / porcentagem em massa:** $\frac{m_{soluto}}{m_{solução}}\times100\%$.`,
            r`**ppm:** gramas de soluto por milhão de gramas de solução ($1$ ppm $=1$ mg/kg $\approx1$ mg/L em água).`,
            r`**Molalidade:** $\frac{n_{soluto}}{m_{solvente}\ (\text{kg})}$ (mol/kg). **Fração molar:** $x=\frac{n_i}{n_{total}}$.`,
          ],
        },
        {
          type: "example",
          statement: r`$\mathrm{HCl}$ concentrado tem $36{,}5\%$ em massa e densidade $1{,}18$ g/mL. Qual a concentração em mol/L? ($M=36{,}5$ g/mol)`,
          steps: [
            r`$1$ L pesa $1180$ g, dos quais $36{,}5\%$ é $\mathrm{HCl}$: $430{,}7$ g.`,
            r`$\frac{430{,}7}{36{,}5}=11{,}8$ mol em $1$ L.`,
          ],
          answer: r`$\approx11{,}8$ mol/L`,
        },
      ],
    },
    {
      id: "diluicao",
      title: "Diluição e mistura",
      blocks: [
        {
          type: "formula",
          title: "Diluição",
          text: r`Acrescentar solvente não muda a quantidade de soluto: $$M_1V_1=M_2V_2.$$`,
        },
        {
          type: "formula",
          title: "Mistura do mesmo soluto",
          text: r`Some os mols e divida pelo volume total: $M_f=\dfrac{M_1V_1+M_2V_2}{V_1+V_2}$.`,
        },
        {
          type: "warning",
          text: r`Se os solutos **reagem** (ácido com base), não basta somar: calcule quantos mols sobram de cada um depois da reação e só então divida pelo volume total.`,
        },
      ],
    },
    {
      id: "solubilidade",
      title: "Solubilidade",
      blocks: [
        {
          type: "text",
          text: r`O **coeficiente de solubilidade** é a quantidade máxima de soluto que dissolve numa quantidade de solvente, numa dada temperatura. Abaixo dele, a solução é **insaturada**; no limite, **saturada**; o que passa disso fica sem dissolver (**corpo de fundo**). Uma solução **supersaturada** tem mais que o limite, é instável e precipita ao menor distúrbio.`,
        },
      ],
    },
    {
      id: "separacao",
      title: "Separação de misturas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Sólido + líquido:** filtração (areia e água), decantação, centrifugação.`,
            r`**Sólido dissolvido + líquido:** evaporação (sal da água do mar) ou destilação simples (para recuperar o líquido).`,
            r`**Líquidos miscíveis:** destilação fracionada (água e etanol; petróleo).`,
            r`**Líquidos imiscíveis:** funil de separação (água e óleo).`,
            r`**Sólidos:** separação magnética (ferro), dissolução fracionada, peneiração, levigação.`,
            r`**Componentes de uma solução em pequena escala:** cromatografia (cada substância é arrastada com velocidade diferente).`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$20$ g de açúcar em $500$ mL de solução. Concentração em g/L?`, r`$\frac{m}{V}$ com $V$ em litros.`, [r`$\frac{20}{0{,}5}$.`], r`$40$ g/L`),
      ex(r`$0{,}5$ mol de $\mathrm{NaCl}$ em $2$ L. Concentração molar?`, r`$\frac nV$.`, [r`$\frac{0{,}5}{2}$.`], r`$0{,}25$ mol/L`),
      ex(r`Massa de $\mathrm{NaOH}$ ($40$ g/mol) para $1$ L de solução $0{,}1$ mol/L.`, r`$n=MV$.`, [r`$0{,}1$ mol $\cdot40$.`], r`$4$ g`),
      ex(r`Como separar areia de água?`, r`Sólido insolúvel.`, [r`Passe por um filtro.`], r`Filtração`),
      ex(r`Como separar água de óleo?`, r`Líquidos que não se misturam.`, [r`Deixe separar em camadas e escoe a de baixo.`], r`Decantação (funil de separação)`),
    ],
    [
      ex(r`$100$ mL de solução $2$ mol/L são diluídos até $0{,}5$ mol/L. Volume final?`, r`$M_1V_1=M_2V_2$.`, [r`$2\cdot100=0{,}5\cdot V_2$.`], r`$400$ mL`),
      ex(r`$10$ g de sal em $90$ g de água. Porcentagem em massa?`, r`Massa da solução: $100$ g.`, [r`$\frac{10}{100}$.`], r`$10\%$`),
      ex(r`$0{,}002$ g de chumbo em $1$ kg de água. Concentração em ppm?`, r`mg por kg.`, [r`$2$ mg/kg.`], r`$2$ ppm`),
      ex(r`Misturam-se $100$ mL de $\mathrm{NaCl}$ $1$ mol/L com $300$ mL de $\mathrm{NaCl}$ $3$ mol/L. Concentração final?`, r`Some os mols.`, [r`$\frac{0{,}1+0{,}9}{0{,}4}$.`], r`$2{,}5$ mol/L`),
      ex(r`Como obter sal da água do mar? E separar água de etanol?`, r`Sólido dissolvido; líquidos miscíveis.`, [r`Evaporar a água; destilar aproveitando os pontos de ebulição diferentes.`], r`Evaporação; destilação fracionada`),
    ],
    [
      ex(r`$\mathrm{HCl}$ com $36{,}5\%$ em massa e densidade $1{,}18$ g/mL: concentração em mol/L?`, r`Trabalhe com $1$ L.`, [r`$1180\cdot0{,}365=430{,}7$ g $=11{,}8$ mol.`], r`$\approx11{,}8$ mol/L`),
      ex(r`A solubilidade do $\mathrm{NaCl}$ é $36$ g/$100$ g de água. Colocam-se $50$ g em $100$ g de água. O que acontece?`, r`Compare com o limite.`, [r`Dissolvem $36$ g; sobram $14$ g.`], r`Solução saturada com $14$ g de corpo de fundo`),
      ex(r`Misturam-se $100$ mL de $\mathrm{HCl}$ $0{,}2$ mol/L com $100$ mL de $\mathrm{NaOH}$ $0{,}1$ mol/L. Concentração de $\mathrm{HCl}$ que sobra?`, r`Eles reagem $1:1$.`, [r`$0{,}02-0{,}01=0{,}01$ mol de $\mathrm{HCl}$ em $0{,}2$ L.`], r`$0{,}05$ mol/L`),
      ex(r`$58{,}5$ g de $\mathrm{NaCl}$ em $500$ g de água. Molalidade?`, r`mol de soluto por kg de solvente.`, [r`$1$ mol / $0{,}5$ kg.`], r`$2$ mol/kg`),
      ex(r`Como o petróleo é separado em gasolina, querosene, diesel...?`, r`Faixas de ebulição.`, [r`Numa torre, cada fração condensa numa altura diferente.`], r`Destilação fracionada`),
    ],
    [
      ex(r`Que volume de $\mathrm{HCl}$ $12$ mol/L prepara $500$ mL de $\mathrm{HCl}$ $0{,}6$ mol/L?`, r`$M_1V_1=M_2V_2$.`, [r`$12V_1=0{,}6\cdot500$.`], r`$25$ mL`),
      ex(r`$1$ mol de etanol com $4$ mol de água. Fração molar do etanol?`, r`$\frac{n_i}{n_{total}}$.`, [r`$\frac15$.`], r`$0{,}2$`),
      ex(r`Misturam-se $100$ mL de $\mathrm{NaCl}$ $0{,}2$ mol/L com $100$ mL de $\mathrm{CaCl_2}$ $0{,}2$ mol/L. Concentração de $\mathrm{Cl^-}$?`, r`Cada $\mathrm{CaCl_2}$ dá dois $\mathrm{Cl^-}$.`, [r`$\mathrm{Cl^-}$: $0{,}02+0{,}04=0{,}06$ mol em $0{,}2$ L.`], r`$0{,}3$ mol/L`),
      ex(r`Como separar limalha de ferro de enxofre em pó?`, r`Propriedade especial do ferro.`, [r`Passe um ímã.`], r`Separação magnética`),
      ex(r`Explique a cromatografia em papel.`, r`Duas fases.`, [r`Um solvente sobe pelo papel e arrasta as substâncias com velocidades diferentes, conforme a afinidade com o papel e com o solvente.`], r`Separação por diferença de afinidade`),
    ],
  ],
  moreTopics: [],
};

export const termoquimica: Lesson = {
  slug: "termoquimica",
  title: "Termoquímica",
  summary: "Entalpia, reações exo e endotérmicas, lei de Hess, entalpias de formação e de ligação.",
  goals: [
    "Distinguir processos exotérmicos e endotérmicos",
    "Aplicar a lei de Hess",
    "Calcular ΔH com entalpias de formação",
    "Calcular ΔH com energias de ligação e por calorimetria",
  ],
  sections: [
    {
      id: "entalpia",
      title: "Entalpia",
      blocks: [
        {
          type: "text",
          text: r`A **entalpia** $H$ é o "conteúdo de calor" de um sistema a pressão constante. Numa reação, o que se mede é a variação $\Delta H=H_{produtos}-H_{reagentes}$.`,
        },
        {
          type: "list",
          items: [
            r`**Exotérmica:** libera calor, $\Delta H<0$ (combustão, neutralização, condensação, solidificação).`,
            r`**Endotérmica:** absorve calor, $\Delta H>0$ (fusão, vaporização, fotossíntese, dissolver $\mathrm{NH_4NO_3}$ em água, usado em compressas frias).`,
            r`Invertendo a reação, o sinal de $\Delta H$ troca. Multiplicando a reação, $\Delta H$ é multiplicado.`,
            r`O $\Delta H$ depende dos estados físicos: formar $\mathrm{H_2O(l)}$ libera mais que formar $\mathrm{H_2O(g)}$.`,
          ],
        },
      ],
    },
    {
      id: "hess",
      title: "Lei de Hess",
      blocks: [
        {
          type: "formula",
          title: "Lei de Hess",
          text: r`O $\Delta H$ de uma reação só depende dos estados inicial e final. Então dá para somar equações conhecidas (invertendo ou multiplicando se preciso) até chegar na desejada, e somar os $\Delta H$ do mesmo jeito.`,
        },
        {
          type: "example",
          statement: r`$\mathrm{C+O_2\rightarrow CO_2}$ ($-394$ kJ) e $\mathrm{CO+\tfrac12O_2\rightarrow CO_2}$ ($-283$ kJ). Ache $\Delta H$ de $\mathrm{C+\tfrac12O_2\rightarrow CO}$.`,
          steps: [
            r`Mantenha a primeira e inverta a segunda ($+283$).`,
            r`Somando, o $\mathrm{CO_2}$ se cancela: $-394+283$.`,
          ],
          answer: r`$-111$ kJ`,
        },
      ],
    },
    {
      id: "formacao-ligacao",
      title: "Formação, ligação e calorimetria",
      blocks: [
        {
          type: "formula",
          title: "Por entalpias de formação",
          text: r`$$\Delta H=\sum\Delta H_f(\text{produtos})-\sum\Delta H_f(\text{reagentes}).$$ Substâncias simples no estado padrão ($\mathrm{O_2(g)}$, $\mathrm{H_2(g)}$, $\mathrm{C}$ grafite) têm $\Delta H_f=0$.`,
        },
        {
          type: "formula",
          title: "Por energias de ligação",
          text: r`Quebrar ligação **absorve** energia; formar **libera**. $$\Delta H=\sum E(\text{ligações quebradas})-\sum E(\text{ligações formadas}).$$`,
        },
        {
          type: "formula",
          title: "Calorimetria",
          text: r`$q=m\,c\,\Delta T$. Para a água, $c=4{,}18$ J/(g·°C) $\approx1$ cal/(g·°C).`,
        },
        {
          type: "warning",
          text: r`Atenção à ordem das contas: formação é "produtos menos reagentes"; ligação é "quebradas menos formadas" (reagentes menos produtos).`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Uma reação exotérmica tem $\Delta H$ positivo ou negativo?`, r`Libera calor.`, [r`$H$ final menor que o inicial.`], r`Negativo`),
      ex(r`A combustão é exo ou endotérmica?`, r`Esquenta o ambiente.`, [r`Libera calor.`], r`Exotérmica`),
      ex(r`O gelo derretendo é exo ou endotérmico?`, r`Precisa receber calor.`, [r`Absorve calor.`], r`Endotérmico`),
      ex(r`Quanto vale $\Delta H_f$ do $\mathrm{O_2(g)}$?`, r`Substância simples padrão.`, [r`Por definição, zero.`], r`$0$`),
      ex(r`Se $A\rightarrow B$ tem $\Delta H=-50$ kJ, quanto vale para $B\rightarrow A$?`, r`Inverta o sinal.`, [r`$+50$.`], r`$+50$ kJ`),
    ],
    [
      ex(r`$\mathrm{C+O_2\rightarrow CO_2}$ ($-394$) e $\mathrm{CO+\tfrac12O_2\rightarrow CO_2}$ ($-283$). $\Delta H$ de $\mathrm{C+\tfrac12O_2\rightarrow CO}$?`, r`Inverta a segunda.`, [r`$-394+283$.`], r`$-111$ kJ`),
      ex(r`$\Delta H$ de $\mathrm{CH_4+2O_2\rightarrow CO_2+2H_2O(l)}$, com $\Delta H_f$: $\mathrm{CH_4}=-75$, $\mathrm{CO_2}=-394$, $\mathrm{H_2O(l)}=-286$ kJ/mol.`, r`Produtos menos reagentes.`, [r`$(-394-572)-(-75)$.`], r`$-891$ kJ`),
      ex(r`Quanto calor liberam $32$ g de $\mathrm{CH_4}$ queimando ($-891$ kJ/mol)?`, r`$32$ g $=2$ mol.`, [r`$2\cdot891$.`], r`$1782$ kJ`),
      ex(r`$\Delta H$ de $\mathrm{H_2+Cl_2\rightarrow2HCl}$, com energias H–H $436$, Cl–Cl $243$ e H–Cl $432$ kJ/mol.`, r`Quebradas menos formadas.`, [r`$436+243-2\cdot432$.`], r`$-185$ kJ`),
      ex(r`O que acontece com $\Delta H$ ao multiplicar a reação por $2$?`, r`Quantidade em dobro.`, [r`Duas vezes mais reagentes, duas vezes mais calor.`], r`Dobra`),
    ],
    [
      ex(r`$\Delta H$ da combustão do etanol: $\mathrm{C_2H_5OH+3O_2\rightarrow2CO_2+3H_2O(l)}$. ($\Delta H_f$: etanol $-278$, $\mathrm{CO_2}$ $-394$, $\mathrm{H_2O}$ $-286$)`, r`Produtos menos reagentes.`, [r`$(-788-858)-(-278)$.`], r`$-1368$ kJ/mol`),
      ex(r`$200$ g de água aquecem $5\,^\circ\mathrm{C}$. Quanto calor recebeu? ($c=4{,}18$ J/(g·°C))`, r`$q=mc\Delta T$.`, [r`$200\cdot4{,}18\cdot5$.`], r`$4180$ J $=4{,}18$ kJ`),
      ex(r`$\mathrm{N_2+O_2\rightarrow2NO}$ ($+181$) e $\mathrm{2NO+O_2\rightarrow2NO_2}$ ($-114$). $\Delta H$ de $\mathrm{N_2+2O_2\rightarrow2NO_2}$?`, r`Some as duas.`, [r`$181-114$.`], r`$+67$ kJ`),
      ex(r`$\Delta H$ de $\mathrm{CH_4+2O_2\rightarrow CO_2+2H_2O(g)}$ por energias de ligação: C–H $413$, O=O $498$, C=O $799$, O–H $463$.`, r`Conte as ligações.`, [r`Quebradas: $4\cdot413+2\cdot498=2648$. Formadas: $2\cdot799+4\cdot463=3450$.`], r`$-802$ kJ`),
      ex(r`Por que dissolver $\mathrm{NH_4NO_3}$ em água deixa a mistura gelada?`, r`Sinal de $\Delta H$.`, [r`O processo é endotérmico: tira calor da água.`], r`A dissolução é endotérmica`),
    ],
    [
      ex(r`Que massa de etanol ($-1368$ kJ/mol, $46$ g/mol) aquece $1$ kg de água em $50\,^\circ\mathrm{C}$?`, r`Calor necessário primeiro.`, [r`$q=1000\cdot4{,}18\cdot50=209$ kJ.`, r`$\frac{209}{1368}=0{,}153$ mol $\cdot46$.`], r`$\approx7{,}0$ g`),
      ex(r`$\Delta H_f$ do $\mathrm{NH_3}$ por energias de ligação: N≡N $945$, H–H $436$, N–H $391$.`, r`$\tfrac12\mathrm{N_2}+\tfrac32\mathrm{H_2}\rightarrow\mathrm{NH_3}$.`, [r`Quebradas: $472{,}5+654=1126{,}5$. Formadas: $3\cdot391=1173$.`], r`$\approx-46$ kJ/mol`),
      ex(r`Um catalisador muda o $\Delta H$ da reação?`, r`Estado inicial e final.`, [r`Ele só baixa a energia de ativação; os estados inicial e final são os mesmos.`], r`Não`),
      ex(r`Para gases, $\Delta H=\Delta U+\Delta n\,RT$. Na combustão do metano formando água líquida, quanto vale $\Delta n$?`, r`Conte só os mols de gás.`, [r`Gases: reagentes $1+2=3$; produtos $1$ ($\mathrm{CO_2}$).`], r`$\Delta n=-2$`),
      ex(r`Por que lagos e o mar mudam de temperatura mais devagar que a areia?`, r`Calor específico.`, [r`A água tem calor específico alto: precisa de muito calor para variar pouco a temperatura.`], r`Alto calor específico da água`),
    ],
  ],
  moreTopics: [],
};

export const equilibriosFisicos: Lesson = {
  slug: "equilibrios-fisicos",
  title: "Equilíbrios Físicos",
  summary: "Mudanças de estado, pressão de vapor, diagramas de fase e propriedades coligativas.",
  goals: [
    "Relacionar pressão de vapor, ebulição e altitude",
    "Ler diagramas de fase",
    "Usar a lei de Raoult",
    "Calcular efeitos coligativos (ebulioscopia, crioscopia e osmose)",
  ],
  sections: [
    {
      id: "pressao-vapor",
      title: "Pressão de vapor e ebulição",
      blocks: [
        {
          type: "text",
          text: r`Num recipiente fechado, um líquido evapora até que a velocidade de evaporação iguale a de condensação: é um **equilíbrio físico**. A pressão do vapor nesse ponto é a **pressão de vapor**, que cresce com a temperatura e é menor quanto mais fortes as interações intermoleculares.`,
        },
        {
          type: "formula",
          title: "Ebulição",
          text: r`Um líquido ferve quando sua pressão de vapor **iguala a pressão externa**. Por isso a água ferve abaixo de $100\,^\circ\mathrm{C}$ na montanha e acima disso na panela de pressão.`,
        },
        {
          type: "formula",
          title: "Clausius-Clapeyron",
          text: r`$$\ln\frac{P_2}{P_1}=-\frac{\Delta H_{vap}}{R}\left(\frac1{T_2}-\frac1{T_1}\right).$$`,
        },
      ],
    },
    {
      id: "diagramas",
      title: "Diagramas de fase",
      blocks: [
        {
          type: "text",
          text: r`O diagrama $P\times T$ mostra qual estado é estável em cada condição. As curvas são os equilíbrios entre duas fases; o **ponto triplo** é onde as três coexistem; acima do **ponto crítico**, líquido e gás não se distinguem (fluido supercrítico).`,
        },
        {
          type: "text",
          text: r`A água é especial: a linha sólido-líquido inclina para a esquerda, porque o gelo é menos denso. Aumentar a pressão favorece o líquido. Já o $\mathrm{CO_2}$ sólido (gelo-seco) **sublima** à pressão ambiente, porque seu ponto triplo fica acima de $1$ atm.`,
        },
      ],
    },
    {
      id: "coligativas",
      title: "Propriedades coligativas",
      blocks: [
        {
          type: "text",
          text: r`Dissolver um soluto não volátil muda propriedades do solvente, e o efeito depende só do **número de partículas** dissolvidas, não de quais são.`,
        },
        {
          type: "list",
          items: [
            r`**Tonoscopia (Raoult):** $P=x_{solvente}\,P^\circ$: a pressão de vapor cai.`,
            r`**Ebulioscopia:** $\Delta T_e=K_e\,W\,i$ (a ebulição sobe).`,
            r`**Crioscopia:** $\Delta T_c=K_c\,W\,i$ (o congelamento desce). Para a água, $K_e=0{,}52$ e $K_c=1{,}86$ °C·kg/mol.`,
            r`**Osmose:** $\pi=M\,R\,T\,i$. A água atravessa a membrana do lado diluído para o concentrado.`,
          ],
        },
        {
          type: "formula",
          title: "Fator de van 't Hoff",
          text: r`$i$ = número de partículas por fórmula dissolvida: glicose $1$; $\mathrm{NaCl}$ $2$; $\mathrm{CaCl_2}$ $3$; $\mathrm{Al_2(SO_4)_3}$ $5$ (para dissociação completa). $W$ é a molalidade.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quando um líquido ferve?`, r`Compare duas pressões.`, [r`Pressão de vapor igual à pressão externa.`], r`Quando a pressão de vapor iguala a externa`),
      ex(r`Na montanha, a água ferve acima ou abaixo de $100\,^\circ\mathrm{C}$?`, r`Pressão atmosférica menor.`, [r`Atinge a pressão externa com menos temperatura.`], r`Abaixo`),
      ex(r`Por que a panela de pressão cozinha mais rápido?`, r`Pressão maior.`, [r`A água ferve acima de $100\,^\circ\mathrm{C}$.`], r`A temperatura de ebulição sobe`),
      ex(r`O que é o ponto triplo?`, r`Três fases.`, [r`Condição de $P$ e $T$ em que sólido, líquido e vapor coexistem.`], r`Coexistência das três fases`),
      ex(r`Dê um exemplo de sublimação no dia a dia.`, r`Sólido virando gás.`, [r`Gelo-seco ou naftalina.`], r`Gelo-seco ($\mathrm{CO_2}$ sólido)`),
    ],
    [
      ex(r`Solvente com fração molar $0{,}9$ e $P^\circ=100$ mmHg. Pressão de vapor da solução?`, r`Raoult.`, [r`$0{,}9\cdot100$.`], r`$90$ mmHg`),
      ex(r`Onde congela uma solução $1$ mol/kg de $\mathrm{NaCl}$? ($K_c=1{,}86$)`, r`$i=2$.`, [r`$\Delta T=1{,}86\cdot1\cdot2=3{,}72$.`], r`$-3{,}72\,^\circ\mathrm{C}$`),
      ex(r`Onde ferve uma solução $0{,}5$ mol/kg de glicose? ($K_e=0{,}52$)`, r`$i=1$.`, [r`$\Delta T=0{,}26$.`], r`$100{,}26\,^\circ\mathrm{C}$`),
      ex(r`Pressão osmótica da glicose $0{,}1$ mol/L a $300$ K. ($R=0{,}082$)`, r`$\pi=MRTi$.`, [r`$0{,}1\cdot0{,}082\cdot300$.`], r`$2{,}46$ atm`),
      ex(r`Qual abaixa mais o ponto de congelamento: $\mathrm{NaCl}$ ou $\mathrm{CaCl_2}$, ambos $1$ mol/kg?`, r`Número de partículas.`, [r`$i=2$ contra $i=3$.`], r`$\mathrm{CaCl_2}$`),
    ],
    [
      ex(r`A água ferve a $373$ K a $1$ atm, com $\Delta H_{vap}=40{,}7$ kJ/mol. Pressão de vapor a $363$ K?`, r`Clausius-Clapeyron.`, [r`$\ln P_2=-\frac{40\,700}{8{,}314}\left(\frac1{363}-\frac1{373}\right)\approx-4895\cdot7{,}39\times10^{-5}\approx-0{,}36$.`], r`$\approx0{,}70$ atm`),
      ex(r`Por que, para a água, aumentar a pressão pode derreter o gelo?`, r`Densidades.`, [r`O líquido é mais denso; pressão favorece a fase que ocupa menos volume.`], r`A linha sólido-líquido tem inclinação negativa`),
      ex(r`$10$ g de um soluto em $100$ g de água abaixam o congelamento em $0{,}93\,^\circ\mathrm{C}$ ($i=1$). Massa molar?`, r`Ache a molalidade primeiro.`, [r`$W=\frac{0{,}93}{1{,}86}=0{,}5$ mol/kg: $0{,}05$ mol em $0{,}1$ kg.`, r`$\frac{10}{0{,}05}$.`], r`$200$ g/mol`),
      ex(r`O soro fisiológico tem $0{,}9\%$ de $\mathrm{NaCl}$ ($\approx0{,}154$ mol/L). Qual a concentração de partículas?`, r`$i=2$.`, [r`$2\cdot0{,}154$.`], r`$\approx0{,}31$ mol/L de partículas (isotônico com o sangue)`),
      ex(r`Entre água, etanol e éter, qual evapora mais rápido? Por quê?`, r`Interações mais fracas, maior pressão de vapor.`, [r`O éter não faz ligação de hidrogênio entre suas moléculas.`], r`Éter`),
    ],
    [
      ex(r`Como funciona a dessalinização por osmose reversa?`, r`Pressão maior que $\pi$.`, [r`Aplica-se do lado salgado uma pressão maior que a osmótica: a água pura atravessa no sentido contrário.`], r`Pressão maior que a pressão osmótica`),
      ex(r`Mistura ideal de benzeno ($P^\circ=100$) e tolueno ($P^\circ=30$), com $x_{benzeno}=0{,}5$. Pressão total e fração de benzeno no vapor?`, r`Raoult para cada um.`, [r`$P=50+15=65$.`, r`$y=\frac{50}{65}$.`], r`$65$; $y\approx0{,}77$ (o vapor é mais rico no mais volátil)`),
      ex(r`O que é um fluido supercrítico?`, r`Além do ponto crítico.`, [r`Acima da temperatura e pressão críticas, não há distinção entre líquido e gás.`], r`Fase única além do ponto crítico (ex.: $\mathrm{CO_2}$ supercrítico para descafeinar)`),
      ex(r`Qual o fator $i$ do $\mathrm{Al_2(SO_4)_3}$?`, r`Conte os íons.`, [r`$2\,\mathrm{Al^{3+}}+3\,\mathrm{SO_4^{2-}}$.`], r`$5$`),
      ex(r`Por que se joga sal nas estradas no inverno?`, r`Crioscopia.`, [r`A água salgada congela abaixo de $0\,^\circ\mathrm{C}$.`], r`O sal abaixa o ponto de congelamento`),
    ],
  ],
  moreTopics: [],
};

export const cineticaQuimica: Lesson = {
  slug: "cinetica-quimica",
  title: "Cinética Química",
  summary: "Velocidade de reação, fatores que a afetam, lei de velocidade, meia-vida e Arrhenius.",
  goals: [
    "Calcular velocidades médias",
    "Explicar os fatores que aceleram uma reação",
    "Determinar a lei de velocidade a partir de dados",
    "Usar a meia-vida e a equação de Arrhenius",
  ],
  sections: [
    {
      id: "velocidade",
      title: "Velocidade e fatores",
      blocks: [
        {
          type: "formula",
          title: "Velocidade média",
          text: r`$v=\dfrac{|\Delta[\ ]|}{\Delta t}$, em mol/(L·s). Para comparar substâncias, divida pelo coeficiente da equação.`,
        },
        {
          type: "text",
          text: r`**Teoria das colisões:** para reagir, as moléculas precisam colidir com **orientação adequada** e com energia mínima, a **energia de ativação** $E_a$.`,
        },
        {
          type: "list",
          items: [
            r`**Temperatura:** mais moléculas passam de $E_a$. Regra prática: $+10\,^\circ\mathrm{C}$ costuma dobrar a velocidade.`,
            r`**Concentração (ou pressão):** mais colisões.`,
            r`**Superfície de contato:** sólido em pó reage mais rápido que em pedaço.`,
            r`**Catalisador:** abre um caminho com $E_a$ menor, sem ser consumido e sem mudar o $\Delta H$ nem o equilíbrio.`,
          ],
        },
      ],
    },
    {
      id: "lei",
      title: "Lei de velocidade",
      blocks: [
        {
          type: "formula",
          title: "Lei de velocidade",
          text: r`$v=k[A]^a[B]^b$. Os expoentes (ordens) são **experimentais**; só numa reação **elementar** (uma etapa) eles coincidem com os coeficientes. A ordem global é $a+b$.`,
        },
        {
          type: "example",
          statement: r`Dobrando $[A]$ a velocidade dobra; dobrando $[B]$ ela quadruplica. Qual a lei?`,
          steps: [r`$2^a=2\Rightarrow a=1$; $2^b=4\Rightarrow b=2$.`],
          answer: r`$v=k[A][B]^2$ (ordem global $3$)`,
        },
        {
          type: "text",
          text: r`Num **mecanismo** com várias etapas, quem manda na velocidade é a **etapa lenta** (a determinante).`,
        },
      ],
    },
    {
      id: "meia-vida",
      title: "Meia-vida e Arrhenius",
      blocks: [
        {
          type: "formula",
          title: "Primeira ordem",
          text: r`$[A]=[A]_0e^{-kt}$ e a **meia-vida** é constante: $t_{1/2}=\dfrac{\ln2}{k}\approx\dfrac{0{,}693}{k}$. Depois de $n$ meias-vidas, sobra $\left(\frac12\right)^n$.`,
        },
        {
          type: "formula",
          title: "Arrhenius",
          text: r`$$k=A\,e^{-E_a/RT},\qquad\ln\frac{k_2}{k_1}=\frac{E_a}{R}\left(\frac1{T_1}-\frac1{T_2}\right).$$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual a unidade de velocidade de reação?`, r`Concentração por tempo.`, [r`mol/L por segundo.`], r`mol/(L·s)`),
      ex(r`Cite quatro fatores que aceleram uma reação.`, r`Colisões e energia.`, [r`Temperatura, concentração, superfície de contato e catalisador.`], r`Temperatura, concentração, superfície, catalisador`),
      ex(r`Como age um catalisador?`, r`Caminho alternativo.`, [r`Diminui a energia de ativação.`], r`Baixa a $E_a$`),
      ex(r`Em $v=k[A]^2$, qual a ordem?`, r`Expoente.`, [r`$2$.`], r`Segunda ordem`),
      ex(r`O que significa uma reação de ordem zero?`, r`$v=k$.`, [r`A velocidade não depende da concentração.`], r`Velocidade constante`),
    ],
    [
      ex(r`$[A]$ cai de $1{,}0$ para $0{,}6$ mol/L em $20$ s. Velocidade média?`, r`$\frac{|\Delta[A]|}{\Delta t}$.`, [r`$\frac{0{,}4}{20}$.`], r`$0{,}02$ mol/(L·s)`),
      ex(r`Reação de $2^a$ ordem em $A$: dobrando $[A]$, o que acontece com $v$?`, r`$2^2$.`, [r`$4$.`], r`Quadruplica`),
      ex(r`Dobrar $[A]$ dobra $v$; dobrar $[B]$ quadruplica. Lei de velocidade?`, r`Expoentes.`, [r`$a=1$, $b=2$.`], r`$v=k[A][B]^2$`),
      ex(r`Primeira ordem com $k=0{,}0693$ s$^{-1}$. Meia-vida?`, r`$\frac{0{,}693}{k}$.`, [r`$\frac{0{,}693}{0{,}0693}$.`], r`$10$ s`),
      ex(r`Que fração sobra depois de $3$ meias-vidas?`, r`$\left(\frac12\right)^3$.`, [r`$\frac18$.`], r`$\frac18$`),
    ],
    [
      ex(r`$v=k[A][B]^2$, com $v=0{,}004$ mol/(L·s) quando $[A]=0{,}2$ e $[B]=0{,}1$. Calcule $k$.`, r`Isole $k$.`, [r`$k=\frac{0{,}004}{0{,}2\cdot0{,}01}$.`], r`$2$ L²/(mol²·s)`),
      ex(r`Primeira ordem, $[A]_0=1$ mol/L, $k=0{,}1$ min$^{-1}$. Quanto resta em $10$ min?`, r`$[A]_0e^{-kt}$.`, [r`$e^{-1}$.`], r`$\approx0{,}368$ mol/L`),
      ex(r`Pela regra de "$+10\,^\circ\mathrm{C}$ dobra", quanto mais rápida fica uma reação de $20$ para $50\,^\circ\mathrm{C}$?`, r`Três aumentos de $10$.`, [r`$2^3$.`], r`$8$ vezes`),
      ex(r`Lei de velocidade da reação elementar $\mathrm{2NO+O_2\rightarrow2NO_2}$.`, r`Elementar: ordens = coeficientes.`, [r`Expoentes $2$ e $1$.`], r`$v=k[\mathrm{NO}]^2[\mathrm{O_2}]$`),
      ex(r`Num mecanismo, qual etapa determina a velocidade?`, r`Gargalo.`, [r`A mais lenta.`], r`A etapa lenta`),
    ],
    [
      ex(r`$k$ dobra de $300$ para $310$ K. Estime $E_a$. ($R=8{,}314$)`, r`Arrhenius com dois pontos.`, [r`$\ln2=\frac{E_a}{8{,}314}\left(\frac1{300}-\frac1{310}\right)=\frac{E_a}{8{,}314}\cdot1{,}075\times10^{-4}$.`], r`$\approx53{,}6$ kJ/mol`),
      ex(r`Primeira ordem com $t_{1/2}=10$ min. Quanto tempo até restar $10\%$?`, r`$\left(\frac12\right)^n=0{,}1$.`, [r`$n=\log_210\approx3{,}32$ meias-vidas.`], r`$\approx33$ min`),
      ex(r`O catalisador muda o rendimento no equilíbrio?`, r`Acelera ida e volta.`, [r`Diminui a $E_a$ dos dois sentidos igualmente: só chega mais rápido ao mesmo equilíbrio.`], r`Não`),
      ex(r`Dados: exp. 1 $[A]=0{,}1$, $[B]=0{,}1$, $v=0{,}01$; exp. 2 $[A]=0{,}2$, $[B]=0{,}1$, $v=0{,}04$; exp. 3 $[A]=0{,}1$, $[B]=0{,}2$, $v=0{,}01$. Lei de velocidade?`, r`Varie um de cada vez.`, [r`$A$ dobra e $v$ quadruplica: ordem $2$. $B$ dobra e $v$ não muda: ordem $0$.`], r`$v=k[A]^2$`),
      ex(r`Por que nem toda colisão gera reação?`, r`Duas exigências.`, [r`É preciso energia mínima ($E_a$) e orientação adequada.`], r`Falta energia ou orientação`),
    ],
  ],
  moreTopics: [],
};
