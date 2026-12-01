import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const classificacaoMateriais: Lesson = {
  slug: "classificacao-e-propriedades-dos-materiais",
  title: "Classificação e Propriedades dos Materiais",
  summary:
    "Metais, cerâmicos, polímeros e compósitos; ensaio de tração, módulo de elasticidade, escoamento, ductilidade, tenacidade e dureza.",
  goals: [
    "Classificar materiais pelas ligações e pelas propriedades típicas",
    "Ler a curva tensão-deformação de um ensaio de tração",
    "Calcular tensão, deformação, módulo de elasticidade e ductilidade",
    "Diferenciar resiliência, tenacidade e dureza",
  ],
  sections: [
    {
      id: "classes",
      title: "As classes de materiais",
      blocks: [
        {
          type: "list",
          items: [
            r`**Metais:** ligação metálica, elétrons livres. Bons condutores, dúcteis, opacos, resistentes. Ex.: aço, alumínio, cobre.`,
            r`**Cerâmicos:** compostos de metais e não metais (óxidos, carbetos, nitretos), ligações iônicas e covalentes. Duros, frágeis, isolantes, resistem a altas temperaturas. Ex.: alumina, vidro, concreto.`,
            r`**Polímeros:** cadeias longas de carbono com ligações covalentes, presas entre si por forças fracas. Leves, flexíveis, baixa temperatura de uso. Ex.: polietileno, PVC, náilon.`,
            r`**Compósitos:** dois ou mais materiais combinados para somar qualidades. Ex.: fibra de vidro em resina, concreto armado.`,
          ],
        },
        {
          type: "text",
          text: r`Também se fala em **semicondutores** (silício), **biomateriais** e **materiais avançados**. O ciclo central da disciplina é: **processamento** muda a **estrutura**, que define as **propriedades**, que definem o **desempenho**.`,
        },
      ],
    },
    {
      id: "tracao",
      title: "Ensaio de tração",
      blocks: [
        {
          type: "formula",
          title: "Tensão e deformação de engenharia",
          text: r`$$\sigma=\frac{F}{A_0},\qquad \varepsilon=\frac{\Delta l}{l_0},\qquad \sigma=E\,\varepsilon\ \text{(regime elástico)}$$`,
        },
        {
          type: "list",
          items: [
            r`**Módulo de elasticidade** $E$: inclinação da parte reta. Aço $\approx207$ GPa, alumínio $\approx69$ GPa, cobre $\approx110$ GPa.`,
            r`**Limite de escoamento** $\sigma_e$: onde começa a deformação plástica. Sem patamar nítido, usa-se a interseção com uma reta paralela deslocada de $0{,}002$ (pré-deformação de $0{,}2\%$).`,
            r`**Limite de resistência à tração** $LRT$: tensão máxima da curva; depois dela começa a estricção (empescoçamento).`,
            r`**Ductilidade:** alongamento percentual $\frac{l_f-l_0}{l_0}\cdot100$ ou redução de área $\frac{A_0-A_f}{A_0}\cdot100$.`,
          ],
        },
        {
          type: "formula",
          title: "Coeficiente de Poisson",
          text: r`$$\nu=-\frac{\varepsilon_{lateral}}{\varepsilon_{axial}},\qquad E=2G(1+\nu)$$ Para metais, $\nu\approx0{,}3$.`,
        },
        {
          type: "example",
          statement: r`Barra de aço de $10$ mm × $10$ mm e $100$ mm de comprimento com $E=200$ GPa recebe $10$ kN. Quanto ela alonga?`,
          steps: [
            r`$\sigma=\frac{10\,000}{100\times10^{-6}}=100$ MPa (elástico).`,
            r`$\varepsilon=\frac{100}{200\,000}=5\times10^{-4}$.`,
            r`$\Delta l=5\times10^{-4}\cdot100$ mm.`,
          ],
          answer: r`$\Delta l=0{,}05$ mm`,
        },
      ],
    },
    {
      id: "outras",
      title: "Resiliência, tenacidade e dureza",
      blocks: [
        {
          type: "formula",
          title: "Módulo de resiliência",
          text: r`$$U_r=\frac{\sigma_e^2}{2E}$$ Energia por volume absorvida até o escoamento (área sob a parte elástica).`,
        },
        {
          type: "text",
          text: r`**Tenacidade** é a energia absorvida até a fratura: a área total sob a curva. Um material tenaz combina resistência e ductilidade. **Dureza** é a resistência à penetração localizada (Brinell, Rockwell, Vickers). Para aços, $LRT\,(\text{MPa})\approx3{,}45\,HB$.`,
        },
        {
          type: "warning",
          text: r`Tensão e deformação **verdadeiras** usam a área e o comprimento instantâneos: $\sigma_V=\sigma(1+\varepsilon)$ e $\varepsilon_V=\ln(1+\varepsilon)$, válidas até o início da estricção.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Força de $20$ kN numa barra de $50$ mm². Tensão?`, r`$F/A_0$.`, [r`$\frac{20\,000}{50}$ N/mm².`], r`$400$ MPa`),
      ex(r`Barra de $200$ mm alonga $0{,}4$ mm. Deformação?`, r`$\Delta l/l_0$.`, [r`$\frac{0{,}4}{200}$.`], r`$0{,}002$`),
      ex(r`Qual classe de material é tipicamente dura, frágil e isolante?`, r`Ligações iônicas e covalentes.`, [r`Óxidos, carbetos: cerâmicos.`], r`Cerâmicos`),
      ex(r`Corpo de prova de $50$ mm rompe com $60$ mm. Alongamento percentual?`, r`$\frac{l_f-l_0}{l_0}$.`, [r`$\frac{10}{50}\cdot100$.`], r`$20\%$`),
      ex(r`Qual propriedade mede a energia absorvida até a fratura?`, r`Área sob toda a curva.`, [r`É a tenacidade.`], r`Tenacidade`),
    ],
    [
      ex(r`Alumínio ($E=69$ GPa) sob $138$ MPa no regime elástico. Deformação?`, r`$\sigma/E$.`, [r`$\frac{138}{69\,000}$.`], r`$0{,}002$`),
      ex(r`Aço com $\sigma_e=400$ MPa e $E=200$ GPa. Módulo de resiliência?`, r`$\sigma_e^2/2E$.`, [r`$\frac{400^2}{2\cdot200\,000}=\frac{160\,000}{400\,000}$ MPa.`], r`$0{,}4$ MJ/m³`),
      ex(r`Uma barra tem deformação axial $0{,}001$ e lateral $-0{,}0003$. Poisson?`, r`$-\varepsilon_{lat}/\varepsilon_{ax}$.`, [r`$\frac{0{,}0003}{0{,}001}$.`], r`$\nu=0{,}3$`),
      ex(r`Aço com dureza Brinell $200$. Estime o LRT.`, r`$LRT\approx3{,}45\,HB$.`, [r`$3{,}45\cdot200$.`], r`$\approx690$ MPa`),
      ex(r`Corpo de prova de $10$ mm de diâmetro termina com $6$ mm na fratura. Redução de área?`, r`$\frac{A_0-A_f}{A_0}$; área com $d^2$.`, [r`$1-\left(\frac{6}{10}\right)^2=1-0{,}36$.`], r`$64\%$`),
    ],
    [
      ex(r`Cilindro de aço ($E=207$ GPa, $\sigma_e=300$ MPa) de $10$ mm de diâmetro e $1$ m. Que força faz alongar $0{,}5$ mm? Fica elástico?`, r`$\sigma=E\varepsilon$.`, [r`$\varepsilon=5\times10^{-4}$; $\sigma=103{,}5$ MPa $<300$: elástico.`, r`$F=103{,}5\cdot78{,}54$ mm².`], r`$F\approx8{,}13$ kN, regime elástico`),
      ex(r`Engenharia: $\sigma=400$ MPa com $\varepsilon=0{,}10$ (antes da estricção). Tensão e deformação verdadeiras?`, r`$\sigma(1+\varepsilon)$ e $\ln(1+\varepsilon)$.`, [r`$400\cdot1{,}1$; $\ln1{,}1$.`], r`$\sigma_V=440$ MPa e $\varepsilon_V\approx0{,}0953$`),
      ex(r`Latão com $E=97$ GPa e $\nu=0{,}34$. Módulo de cisalhamento?`, r`$G=\frac{E}{2(1+\nu)}$.`, [r`$\frac{97}{2{,}68}$.`], r`$\approx36{,}2$ GPa`),
      ex(r`Barra de cobre ($E=110$ GPa, $\nu=0{,}34$) de $10$ mm de diâmetro sob tração reduz o diâmetro em $2{,}5\,\mu$m. Que força?`, r`$\varepsilon_{lat}=\Delta d/d$, depois $\varepsilon_{ax}$.`, [r`$\varepsilon_{lat}=-2{,}5\times10^{-4}$; $\varepsilon_{ax}=7{,}35\times10^{-4}$.`, r`$\sigma=80{,}9$ MPa; $F=80{,}9\cdot78{,}54$.`], r`$F\approx6{,}35$ kN`),
      ex(r`Por que vidro e aço podem ter $E$ parecidos, mas tenacidades muito diferentes?`, r`$E$ é só a parte elástica.`, [r`$E$ depende da rigidez das ligações; a tenacidade depende da capacidade de deformar plasticamente antes de romper.`, r`O vidro quase não tem deformação plástica; o aço tem bastante.`], r`$E$ mede rigidez elástica; tenacidade exige deformação plástica, que o vidro não tem`),
    ],
    [
      ex(r`Material A: $\sigma_e=1000$ MPa, $E=200$ GPa. Material B: $\sigma_e=300$ MPa, $E=70$ GPa. Qual é melhor para uma mola (mais energia elástica por volume)?`, r`Compare $U_r=\sigma_e^2/2E$.`, [r`A: $\frac{10^6}{4\times10^5}=2{,}5$ MJ/m³. B: $\frac{9\times10^4}{1{,}4\times10^5}=0{,}64$.`], r`A, com $U_r=2{,}5$ MJ/m³ contra $0{,}64$`),
      ex(r`Uma barra deve suportar $50$ kN sem escoar, com $\sigma_e=250$ MPa e fator de segurança $2$. Diâmetro mínimo?`, r`$\sigma_{adm}=\sigma_e/2$.`, [r`$\sigma_{adm}=125$ MPa; $A=\frac{50\,000}{125}=400$ mm².`, r`$d=\sqrt{4A/\pi}$.`], r`$d\approx22{,}6$ mm`),
      ex(r`Escolha entre alumínio ($\rho=2{,}7$, $\sigma_e=270$ MPa) e aço ($\rho=7{,}8$, $\sigma_e=500$ MPa) para uma barra leve sob tração. Qual tem melhor razão resistência/peso?`, r`Compare $\sigma_e/\rho$.`, [r`Al: $100$; aço: $64$ (MPa por g/cm³).`], r`Alumínio`),
      ex(r`Um cabo de $2$ m deve alongar no máximo $1$ mm com $5$ kN, usando aço ($E=200$ GPa). Área mínima?`, r`$\Delta l=\frac{FL}{EA}$.`, [r`$A=\frac{5000\cdot2000}{200\,000\cdot1}$ mm².`], r`$50$ mm²`),
      ex(r`Explique por que se usa a pré-deformação de $0{,}2\%$ para definir o escoamento.`, r`Nem todo metal tem patamar.`, [r`Em muitos metais a transição elástico-plástica é gradual, sem ponto nítido.`, r`A convenção dá um valor reproduzível: a tensão que deixa $0{,}2\%$ de deformação permanente.`], r`Para ter um critério reproduzível quando não há patamar de escoamento`),
    ],
  ],
  moreTopics: [],
};

export const estruturaAtomica: Lesson = {
  slug: "estrutura-atomica-e-ligacoes-quimicas",
  title: "Estrutura Atômica e Ligações Químicas",
  summary:
    "Elétrons e configuração, tabela periódica, ligações iônica, covalente, metálica e secundárias, e a curva de energia de ligação.",
  goals: [
    "Escrever configurações eletrônicas e relacionar com a tabela periódica",
    "Classificar ligações primárias e secundárias",
    "Estimar o caráter iônico pela eletronegatividade",
    "Relacionar a curva força-distância com módulo, ponto de fusão e dilatação",
  ],
  sections: [
    {
      id: "atomo",
      title: "O átomo e a tabela",
      blocks: [
        {
          type: "text",
          text: r`O átomo tem núcleo (prótons e nêutrons) e elétrons em camadas. Número atômico $Z$ = prótons; massa atômica ≈ prótons + nêutrons, em uma (g/mol). Os elétrons ocupam subníveis $s, p, d, f$ em ordem de energia: $1s\,2s\,2p\,3s\,3p\,4s\,3d\,4p\ldots$`,
        },
        {
          type: "list",
          items: [
            r`**Elétrons de valência** (os da camada externa) decidem as ligações.`,
            r`**Eletropositivos** (metais, à esquerda da tabela) doam elétrons; **eletronegativos** (à direita) recebem.`,
            r`A eletronegatividade cresce para a direita e para cima: o flúor é o mais eletronegativo ($4{,}0$ na escala de Pauling).`,
          ],
        },
      ],
    },
    {
      id: "ligacoes",
      title: "Ligações primárias e secundárias",
      blocks: [
        {
          type: "list",
          items: [
            r`**Iônica:** transferência de elétrons entre metal e não metal; não direcional; forte. Ex.: NaCl, MgO. Cerâmicos duros e frágeis.`,
            r`**Covalente:** compartilhamento de elétrons; direcional. Ex.: diamante, silício, polímeros (dentro da cadeia).`,
            r`**Metálica:** íons positivos num mar de elétrons livres; não direcional. Explica condutividade e ductilidade dos metais.`,
            r`**Secundárias (van der Waals):** dipolos flutuantes, dipolos permanentes e **ligações de hidrogênio**. Fracas (até $\sim$0,5 eV), mas decidem o comportamento entre as cadeias dos polímeros e o ponto de ebulição da água.`,
          ],
        },
        {
          type: "formula",
          title: "Caráter iônico",
          text: r`$$\%CI=\left[1-e^{-0{,}25(X_A-X_B)^2}\right]\times100$$ $X$ é a eletronegatividade de cada elemento.`,
        },
      ],
    },
    {
      id: "energia",
      title: "Força e energia de ligação",
      blocks: [
        {
          type: "formula",
          title: "Energia de ligação",
          text: r`$$E_L=E_A+E_R=-\frac{A}{r}+\frac{B}{r^n},\qquad F=-\frac{dE}{dr}$$ No equilíbrio ($r_0$, tipicamente $\sim0{,}3$ nm), $F=0$ e $E$ é mínima: o fundo do poço é a energia de ligação $E_0$.`,
        },
        {
          type: "list",
          items: [
            r`**Poço profundo** (alta $E_0$) → alto ponto de fusão.`,
            r`**Curva** $F(r)$ **íngreme em** $r_0$ → alto módulo de elasticidade.`,
            r`**Poço estreito e simétrico** → pequena dilatação térmica.`,
          ],
        },
        {
          type: "example",
          statement: r`Estime o caráter iônico do MgO ($X_{Mg}=1{,}3$, $X_O=3{,}5$).`,
          steps: [r`$\Delta X=2{,}2$; $\Delta X^2=4{,}84$.`, r`$e^{-1{,}21}=0{,}298$.`, r`$\%CI=(1-0{,}298)\cdot100$.`],
          answer: r`$\approx70\%$ iônico`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Configuração eletrônica do sódio ($Z=11$).`, r`Preencha $1s\,2s\,2p\,3s$.`, [r`$1s^2\,2s^2\,2p^6\,3s^1$.`], r`$1s^2\,2s^2\,2p^6\,3s^1$`),
      ex(r`Que tipo de ligação há no NaCl?`, r`Metal com não metal.`, [r`O Na doa um elétron ao Cl.`], r`Iônica`),
      ex(r`Por que metais conduzem eletricidade?`, r`O que se move?`, [r`Na ligação metálica, elétrons de valência ficam livres para se mover.`], r`Pelos elétrons livres da ligação metálica`),
      ex(r`Qual ligação mantém as cadeias de polietileno presas umas às outras?`, r`Entre cadeias, não dentro delas.`, [r`Dentro da cadeia: covalente; entre cadeias: forças fracas.`], r`Secundárias (van der Waals)`),
      ex(r`Quantos elétrons de valência tem o silício ($Z=14$)?`, r`$1s^2\,2s^2\,2p^6\,3s^2\,3p^2$.`, [r`Camada 3: $3s^2\,3p^2$.`], r`$4$`),
    ],
    [
      ex(r`Configuração do ferro ($Z=26$).`, r`O $4s$ enche antes do $3d$.`, [r`$1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^6$.`], r`$[\mathrm{Ar}]\,4s^2\,3d^6$`),
      ex(r`Caráter iônico de uma ligação com $\Delta X=1{,}0$.`, r`$1-e^{-0{,}25}$.`, [r`$e^{-0{,}25}=0{,}779$.`], r`$\approx22\%$`),
      ex(r`Material A tem poço de energia mais profundo que B. Qual deve ter maior ponto de fusão?`, r`Mais energia para separar os átomos.`, [r`$E_0$ maior exige mais energia térmica para romper.`], r`A`),
      ex(r`Por que a água tem ponto de ebulição alto para uma molécula tão pequena?`, r`Ligação secundária forte.`, [r`Ligações de hidrogênio entre as moléculas.`], r`Pelas ligações de hidrogênio`),
      ex(r`Por que cerâmicos iônicos são frágeis e metais são dúcteis?`, r`O que acontece ao deslizar planos?`, [r`No metal, a ligação não direcional se refaz após o deslizamento.`, r`No cerâmico iônico, deslizar aproxima íons de mesmo sinal, que se repelem e a peça trinca.`], r`Deslizamento no iônico aproxima cargas iguais; no metálico a ligação se refaz`),
    ],
    [
      ex(r`$E=-\frac Ar+\frac B{r^{n}}$. Mostre que no equilíbrio $r_0=\left(\frac{nB}{A}\right)^{1/(n-1)}$.`, r`$\frac{dE}{dr}=0$.`, [r`$\frac{A}{r^2}-\frac{nB}{r^{n+1}}=0$.`, r`$r^{n-1}=\frac{nB}{A}$.`], r`$r_0=(nB/A)^{1/(n-1)}$`),
      ex(r`Caráter iônico do SiO₂ ($X_{Si}=1{,}8$, $X_O=3{,}5$).`, r`$\Delta X=1{,}7$.`, [r`$0{,}25\cdot2{,}89=0{,}7225$; $e^{-0{,}7225}=0{,}486$.`], r`$\approx51\%$`),
      ex(r`Massa de um átomo de ferro ($55{,}85$ g/mol).`, r`Divida por Avogadro.`, [r`$\frac{55{,}85}{6{,}022\times10^{23}}$.`], r`$\approx9{,}27\times10^{-23}$ g`),
      ex(r`Ordene por ponto de fusão provável: tungstênio (metálica forte), polietileno (secundárias entre cadeias), diamante (covalente em rede).`, r`Pense no que precisa romper para fundir.`, [r`Polietileno funde rompendo forças secundárias: baixo.`, r`W ($3410$ °C) e diamante (acima de $3500$ °C) rompem ligações primárias.`], r`Polietileno < tungstênio < diamante`),
      ex(r`O que acontece com a dilatação térmica se o poço de energia for muito assimétrico?`, r`Ao vibrar mais, onde fica a posição média?`, [r`Com a temperatura, a amplitude aumenta; num poço assimétrico a média se desloca para $r$ maior.`], r`A dilatação é maior`),
    ],
    [
      ex(r`Com $A=1{,}44$ (eV·nm) e $B=7{,}32\times10^{-6}$ (eV·nm⁸), $n=8$, calcule $r_0$.`, r`$r_0=(nB/A)^{1/7}$.`, [r`$\frac{8\cdot7{,}32\times10^{-6}}{1{,}44}=4{,}07\times10^{-5}$.`, r`Raiz sétima: $e^{\ln(4{,}07\times10^{-5})/7}=e^{-10{,}11/7}=e^{-1{,}444}$.`], r`$r_0\approx0{,}236$ nm`),
      ex(r`Com o $r_0$ anterior, calcule $E_0$.`, r`$E_0=-\frac A{r_0}+\frac B{r_0^8}$.`, [r`$-\frac{1{,}44}{0{,}236}=-6{,}10$ eV.`, r`No equilíbrio, $\frac B{r_0^8}=\frac A{n\,r_0}=0{,}763$ eV.`], r`$E_0\approx-5{,}34$ eV`),
      ex(r`Por que o grafite conduz eletricidade e o diamante não, sendo ambos carbono?`, r`Hibridização e elétrons livres.`, [r`No diamante, os $4$ elétrons formam ligações $sp^3$ localizadas.`, r`No grafite ($sp^2$), sobra um elétron por átomo deslocalizado nas camadas.`], r`O grafite tem elétrons deslocalizados entre as camadas`),
      ex(r`Explique por que o módulo de elasticidade dos polímeros é muito menor que o dos metais.`, r`O que deforma primeiro?`, [r`Sob carga, o polímero deforma principalmente esticando e deslizando cadeias presas por ligações secundárias, fracas.`], r`A deformação ocorre nas ligações secundárias entre cadeias`),
      ex(r`Um elemento tem configuração $[\mathrm{Ne}]\,3s^2\,3p^5$. Grupo, tipo e ligação com o sódio?`, r`$7$ elétrons de valência.`, [r`É o cloro, halogênio (grupo 17), não metal.`, r`Com o Na forma NaCl, iônica.`], r`Cloro, halogênio; ligação iônica com o sódio`),
    ],
  ],
  moreTopics: [],
};

export const solidosCristalinos: Lesson = {
  slug: "estrutura-de-solidos-cristalinos",
  title: "Estrutura de Sólidos Cristalinos",
  summary:
    "Células unitárias CS, CCC, CFC e HC, fator de empacotamento, densidade teórica, índices de Miller e difração de raios X.",
  goals: [
    "Relacionar raio atômico e parâmetro de rede nas estruturas CCC e CFC",
    "Calcular fator de empacotamento e densidade teórica",
    "Escrever índices de Miller de direções e planos",
    "Usar a lei de Bragg para achar distâncias interplanares",
  ],
  sections: [
    {
      id: "celulas",
      title: "Células unitárias",
      blocks: [
        {
          type: "text",
          text: r`Num **sólido cristalino**, os átomos se repetem em padrão periódico; num **amorfo** (vidro), não. A **célula unitária** é o menor bloco que, repetido, gera o cristal.`,
        },
        {
          type: "list",
          items: [
            r`**Cúbica simples (CS):** $1$ átomo por célula, $a=2R$, coordenação $6$, FEA $0{,}52$.`,
            r`**Cúbica de corpo centrado (CCC):** $2$ átomos, $a=\frac{4R}{\sqrt3}$, coordenação $8$, FEA $0{,}68$. Ex.: Fe α, Cr, W.`,
            r`**Cúbica de face centrada (CFC):** $4$ átomos, $a=2R\sqrt2$, coordenação $12$, FEA $0{,}74$. Ex.: Al, Cu, Au, Fe γ.`,
            r`**Hexagonal compacta (HC):** $6$ átomos, $c/a\approx1{,}633$, coordenação $12$, FEA $0{,}74$. Ex.: Ti, Zn, Mg.`,
          ],
        },
        {
          type: "formula",
          title: "Fator de empacotamento e densidade",
          text: r`$$FEA=\frac{n\cdot\frac43\pi R^3}{V_C},\qquad \rho=\frac{n\,A}{V_C\,N_A}$$ $n$ átomos por célula, $A$ massa atômica, $V_C=a^3$ na cúbica, $N_A=6{,}022\times10^{23}$.`,
        },
        {
          type: "example",
          statement: r`O cobre é CFC com $R=0{,}128$ nm e $A=63{,}5$ g/mol. Densidade teórica?`,
          steps: [
            r`$a=2\sqrt2\cdot0{,}128=0{,}362$ nm $=3{,}62\times10^{-8}$ cm.`,
            r`$V_C=4{,}74\times10^{-23}$ cm³.`,
            r`$\rho=\frac{4\cdot63{,}5}{4{,}74\times10^{-23}\cdot6{,}022\times10^{23}}=\frac{254}{28{,}5}$.`,
          ],
          answer: r`$\rho\approx8{,}9$ g/cm³ (medido: $8{,}94$)`,
        },
      ],
    },
    {
      id: "miller",
      title: "Direções e planos: índices de Miller",
      blocks: [
        {
          type: "list",
          items: [
            r`**Direção** $[uvw]$: vetor da origem até o ponto, em unidades de $a$, reduzido a inteiros. Negativo com barra: $[\bar110]$. Família: $\langle110\rangle$.`,
            r`**Plano** $(hkl)$: ache as interseções com os eixos (em unidades de $a$), tome os inversos e reduza a inteiros. Paralelo a um eixo: interseção $\infty$, índice $0$. Família: $\{111\}$.`,
            r`Em cúbicos, a direção $[hkl]$ é perpendicular ao plano $(hkl)$.`,
          ],
        },
        {
          type: "text",
          text: r`Os planos mais compactos são os que deslizam: $\{111\}$ na CFC e $\{110\}$ na CCC. A densidade linear é átomos por comprimento de direção; a planar, átomos por área de plano.`,
        },
      ],
    },
    {
      id: "difracao",
      title: "Difração de raios X",
      blocks: [
        {
          type: "formula",
          title: "Lei de Bragg e distância interplanar",
          text: r`$$n\lambda=2d_{hkl}\sin\theta,\qquad d_{hkl}=\frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cúbicos)}$$`,
        },
        {
          type: "text",
          text: r`Nem todo plano aparece: na CCC só há picos com $h+k+l$ par; na CFC, com $h,k,l$ todos pares ou todos ímpares. O primeiro pico da CCC é o $(110)$; o da CFC, o $(111)$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quantos átomos há numa célula CFC?`, r`$8$ cantos × $\frac18$ + $6$ faces × $\frac12$.`, [r`$1+3$.`], r`$4$`),
      ex(r`Quantos átomos há numa célula CCC?`, r`Cantos e centro.`, [r`$8\cdot\frac18+1$.`], r`$2$`),
      ex(r`Número de coordenação da CFC.`, r`Vizinhos mais próximos.`, [r`Cada átomo toca $12$ vizinhos.`], r`$12$`),
      ex(r`Índices de Miller do plano que corta os eixos em $x=1$, $y=\infty$, $z=\infty$.`, r`Inversos.`, [r`$\frac11,\frac1\infty,\frac1\infty=1,0,0$.`], r`$(100)$`),
      ex(r`Qual estrutura tem maior FEA: CCC ou CFC?`, r`$0{,}68$ contra $0{,}74$.`, [r`CFC é compacta.`], r`CFC ($0{,}74$)`),
    ],
    [
      ex(r`Ferro α (CCC) com $R=0{,}124$ nm. Parâmetro de rede?`, r`$a=4R/\sqrt3$.`, [r`$\frac{0{,}496}{1{,}732}$.`], r`$a\approx0{,}286$ nm`),
      ex(r`Alumínio CFC com $a=0{,}405$ nm. Raio atômico?`, r`$R=\frac{a}{2\sqrt2}$.`, [r`$\frac{0{,}405}{2{,}828}$.`], r`$R\approx0{,}143$ nm`),
      ex(r`Plano com interseções $x=\frac12$, $y=1$, $z=\infty$.`, r`Inversos.`, [r`$2,1,0$.`], r`$(210)$`),
      ex(r`Direção do ponto $(0,0,0)$ ao ponto $(1,\frac12,0)$.`, r`Multiplique para inteiros.`, [r`$(1,\frac12,0)\times2=(2,1,0)$.`], r`$[210]$`),
      ex(r`Distância interplanar $d_{110}$ num cúbico com $a=0{,}3$ nm.`, r`$a/\sqrt{h^2+k^2+l^2}$.`, [r`$\frac{0{,}3}{\sqrt2}$.`], r`$\approx0{,}212$ nm`),
    ],
    [
      ex(r`Mostre que o FEA da CCC é $0{,}68$.`, r`$2$ átomos, $a=4R/\sqrt3$.`, [r`$V_{at}=2\cdot\frac43\pi R^3=8{,}38R^3$.`, r`$V_C=\left(\frac{4R}{\sqrt3}\right)^3=12{,}32R^3$.`, r`$\frac{8{,}38}{12{,}32}$.`], r`$FEA\approx0{,}68$`),
      ex(r`Ferro α: CCC, $a=0{,}2866$ nm, $A=55{,}85$. Densidade?`, r`$\rho=\frac{nA}{a^3N_A}$.`, [r`$a^3=2{,}354\times10^{-23}$ cm³.`, r`$\frac{2\cdot55{,}85}{2{,}354\times10^{-23}\cdot6{,}022\times10^{23}}=\frac{111{,}7}{14{,}18}$.`], r`$\rho\approx7{,}88$ g/cm³`),
      ex(r`Raios X com $\lambda=0{,}1542$ nm difratam no plano com $d=0{,}2$ nm (primeira ordem). Ângulo $2\theta$?`, r`$\sin\theta=\frac{\lambda}{2d}$.`, [r`$\sin\theta=0{,}3855$; $\theta=22{,}7°$.`], r`$2\theta\approx45{,}4°$`),
      ex(r`Um metal tem densidade $8{,}57$ g/cm³, $A=92{,}9$ e $a=0{,}330$ nm, cúbico. É CCC ou CFC?`, r`Ache $n$ pela densidade.`, [r`$n=\frac{\rho a^3N_A}{A}=\frac{8{,}57\cdot3{,}594\times10^{-23}\cdot6{,}022\times10^{23}}{92{,}9}=\frac{185{,}5}{92{,}9}$.`], r`$n\approx2$: CCC (é o nióbio)`),
      ex(r`Densidade planar do plano $(100)$ na CFC em função de $R$.`, r`Átomos no quadrado de lado $a$.`, [r`$4$ cantos × $\frac14$ + $1$ centro = $2$ átomos; área $a^2=8R^2$.`], r`$\frac{2}{8R^2}=\frac{1}{4R^2}$`),
    ],
    [
      ex(r`Na difração do Fe α (CCC, $a=0{,}2866$ nm, $\lambda=0{,}1790$ nm), em que $2\theta$ aparece o pico $(110)$?`, r`$d_{110}=a/\sqrt2$.`, [r`$d=0{,}2027$ nm; $\sin\theta=\frac{0{,}179}{0{,}4054}=0{,}4416$.`, r`$\theta=26{,}2°$.`], r`$2\theta\approx52{,}4°$`),
      ex(r`Ao aquecer, o ferro passa de CCC ($a=0{,}293$ nm a $912$ °C) para CFC ($a=0{,}365$ nm). Variação percentual de volume?`, r`Compare volume por átomo.`, [r`CCC: $\frac{0{,}293^3}{2}=0{,}01258$ nm³; CFC: $\frac{0{,}365^3}{4}=0{,}01216$.`, r`$\frac{0{,}01216-0{,}01258}{0{,}01258}$.`], r`Contração de $\approx3{,}3\%$`),
      ex(r`Por que metais CFC costumam ser mais dúcteis que CCC e HC?`, r`Sistemas de escorregamento compactos.`, [r`A CFC tem $12$ sistemas $\{111\}\langle110\rangle$ muito compactos, ativos mesmo a baixa temperatura.`, r`A HC tem poucos sistemas; a CCC exige mais tensão e fica frágil no frio.`], r`A CFC tem muitos sistemas de escorregamento compactos`),
      ex(r`Primeiros três picos de um cúbico têm $\sin^2\theta$ na razão $2:4:6$. Qual estrutura?`, r`$\sin^2\theta\propto h^2+k^2+l^2$.`, [r`$2,4,6$ correspondem a $(110),(200),(211)$: soma par.`], r`CCC`),
      ex(r`Mostre que, na HC ideal, $c/a=\sqrt{8/3}$.`, r`O átomo do meio fica sobre o buraco de três átomos que se tocam.`, [r`Os três formam triângulo de lado $a$; o centroide fica a $\frac{a}{\sqrt3}$ de cada.`, r`O átomo do meio toca os três: $a^2=\frac{a^2}3+\left(\frac c2\right)^2$, então $\frac{c^2}4=\frac{2a^2}3$.`], r`$c/a=\sqrt{8/3}\approx1{,}633$`),
    ],
  ],
  moreTopics: [],
};
