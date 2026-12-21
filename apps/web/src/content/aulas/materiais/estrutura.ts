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
          type: "text",
          text: r`Por que um avião usa ligas de alumínio e titânio na fuselagem, cerâmica no escudo térmico de um foguete e polímeros nos acabamentos internos? Porque cada família de materiais responde de um jeito muito específico a esforços mecânicos, calor e eletricidade. Na Ciência e Engenharia dos Materiais, tudo gira em torno da cadeia: **processamento** altera a **estrutura interna**, que define as **propriedades**, que determinam o **desempenho** em serviço.`,
        },
        {
          type: "intuition",
          title: "O segredo está nas ligações químicas",
          text: r`Você não precisa decorar tabelas gigantes para prever o comportamento básico de um material. Se os átomos dividem um "mar" de elétrons livres, o material conduz e dobra (metal). Se os átomos prendem os elétrons com força em ligações iônicas ou covalentes, o material resiste ao calor e a riscos, mas estilhaça se for dobrado (cerâmico). Se são longas cadeias presas por forças fracas entre si, o material é leve e flexível (polímero).`,
        },
        {
          type: "list",
          items: [
            r`**Metais:** ligação metálica com elétrons livres. São bons condutores elétricos e térmicos, opacos, resistentes e em geral **dúcteis** (deformam bastante antes de romper). Ex.: aço, alumínio, cobre, titânio.`,
            r`**Cerâmicos:** compostos de metais e não metais (óxidos, carbetos, nitretos) com ligações iônicas e covalentes. São duros, **frágeis** (quase não têm deformação plástica), isolantes e aguentam altíssimas temperaturas. Ex.: alumina ($\text{Al}_2\text{O}_3$), vidro, porcelana, concreto.`,
            r`**Polímeros:** macromoléculas em longas cadeias de carbono (ligações covalentes fortes *dentro* da cadeia), presas umas às outras por forças secundárias fracas. São leves, flexíveis, isolantes e têm baixa temperatura máxima de uso. Ex.: polietileno, PVC, náilon.`,
            r`**Compósitos:** combinação planejada de dois ou mais materiais distintos para somar qualidades que nenhum deles teria sozinho (por exemplo, rigidez da fibra + tenacidade da matriz). Ex.: fibra de vidro em resina epóxi, fibra de carbono, concreto armado.`,
          ],
        },
        {
          type: "compare",
          title: "Metais vs. Cerâmicos na prática de engenharia",
          left: {
            label: "Metais (ligação metálica)",
            tone: "neutral",
            items: [
              r`Elétrons livres $\rightarrow$ alta condutividade elétrica e térmica.`,
              r`Ligações não direcionais $\rightarrow$ planos atômicos deslizam sem repulsão, gerando ductilidade.`,
              r`Resistem bem a impactos sem estilhaçar.`,
            ],
          },
          right: {
            label: "Cerâmicos (iônica / covalente)",
            tone: "neutral",
            items: [
              r`Elétrons presos $\rightarrow$ isolantes elétricos e térmicos.`,
              r`Ligações fortes e rígidas $\rightarrow$ altíssima dureza e ponto de fusão elevado.`,
              r`Deslizamento difícil ou repulsivo $\rightarrow$ comportamento frágil sob tração ou impacto.`,
            ],
          },
        },
        {
          type: "text",
          text: r`Além das quatro classes tradicionais, na tecnologia moderna destacam-se os **semicondutores** (como silício e germânio, cuja condutividade é ajustada com precisão por dopagem), os **biomateriais** (compatíveis com o corpo humano, como próteses de titânio ou polímeros reabsorvíveis) e os **materiais avançados** (ligas com memória de forma, nanomateriais e superligas).`,
        },
        {
          type: "checkpoint",
          question: r`Um componente precisa operar a $1300\,^\circ\text{C}$, ser isolante elétrico e resistir ao desgaste superficial, embora não vá sofrer impactos severos. Qual classe é a mais indicada?`,
          options: [
            {
              label: r`Polímeros`,
              feedback: r`Embora polímeros sejam isolantes elétricos, suas ligações secundárias entre cadeias não suportam $1300\,^\circ\text{C}$ — eles derreteriam ou carbonizariam muito antes.`,
            },
            {
              label: r`Cerâmicos`,
              correct: true,
              feedback: r`Correto! Cerâmicos têm ligações iônicas/covalentes muito fortes, o que garante isolamento elétrico, alta dureza ao desgaste e estabilidade a altíssimas temperaturas.`,
            },
            {
              label: r`Metais`,
              feedback: r`Metais são condutores elétricos (não isolantes) e a maioria perde resistência ou funde bem abaixo de $1300\,^\circ\text{C}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "tracao",
      title: "Ensaio de tração",
      blocks: [
        {
          type: "text",
          text: r`Se uma barra grossa aguenta mais força que um arame fino do mesmo aço, como saber a resistência do *aço em si*, independentemente do tamanho da peça? Fazemos um **ensaio de tração**: puxamos um corpo de prova padronizado até a ruptura medindo a força $F$ e o alongamento $\Delta l$, e dividimos esses valores pela área inicial $A_0$ e pelo comprimento inicial $l_0$.`,
        },
        {
          type: "formula",
          title: "Tensão, deformação de engenharia e Lei de Hooke",
          text: r`$$\sigma=\frac{F}{A_0},\qquad \varepsilon=\frac{\Delta l}{l_0},\qquad \sigma=E\,\varepsilon\quad (\text{regime elástico})$$ Aqui, $\sigma$ é a **tensão de engenharia** (em $\text{Pa}$ ou $\text{MPa}$, onde $1\text{ MPa}=1\text{ N/mm}^2$), $\varepsilon$ é a **deformação de engenharia** (adimensional, ou em $\text{mm/mm}$) e $E$ é o **módulo de elasticidade** (ou módulo de Young, em $\text{GPa}$), que mede a **rigidez** do material.`,
        },
        {
          type: "intuition",
          title: "Elástico (vai e volta) vs. Plástico (entortou de vez)",
          text: r`No início da curva $\sigma \times \varepsilon$, o gráfico é uma linha reta: se você soltar a carga, os átomos apenas se afastaram um pouco da posição de equilíbrio e voltam exatamente ao lugar (**deformação elástica**). Passando de certo limite, planos de átomos escorregam uns sobre os outros de forma permanente (**deformação plástica**) — é a diferença entre esticar um elástico e entortar um clipe de papel.`,
        },
        {
          type: "list",
          items: [
            r`**Módulo de elasticidade ($E$):** é a inclinação da parte reta inicial. Quanto maior $E$, menos o material estica para a mesma tensão. Valores típicos: aço $\approx 207\text{ GPa}$, cobre $\approx 110\text{ GPa}$, alumínio $\approx 69\text{ GPa}$.`,
            r`**Limite de escoamento ($\sigma_e$):** tensão em que começa a deformação plástica. Quando o metal não tem um patamar nítido na curva, usa-se a convenção de $0{,}2\%$: traça-se uma reta paralela à parte elástica partindo de $\varepsilon=0{,}002$; o cruzamento define $\sigma_e$.`,
            r`**Limite de resistência à tração ($LRT$):** é a tensão máxima da curva de engenharia. A partir desse pico começa a **estricção** (o corpo de prova afina localmente formando um "pescoço").`,
            r`**Ductilidade:** mede quanto o material deforma plasticamente antes de quebrar, expressa pelo alongamento percentual $\dfrac{l_f-l_0}{l_0}\cdot 100\%$ ou pela redução de área $\dfrac{A_0-A_f}{A_0}\cdot 100\%$.`,
          ],
        },
        {
          type: "formula",
          title: "Coeficiente de Poisson e módulo de cisalhamento",
          text: r`$$\nu=-\frac{\varepsilon_{\text{lateral}}}{\varepsilon_{\text{axial}}},\qquad E=2G(1+\nu)$$`,
        },
        {
          type: "text",
          text: r`Quando você puxa uma barra no eixo axial ($\varepsilon_{\text{axial}}>0$), ela afina nas laterais ($\varepsilon_{\text{lateral}}<0$). O sinal negativo na fórmula faz o **coeficiente de Poisson** $\nu$ ser positivo (para a maioria dos metais, $\nu \approx 0{,}3$). Já $G$ é o **módulo de cisalhamento**, que mede a rigidez à torção ou corte.`,
        },
        {
          type: "recipe",
          title: "Roteiro sem erro de unidades no ensaio de tração",
          steps: [
            r`Converta a força para $\text{N}$ e a área $A_0$ para $\text{mm}^2$: como $1\text{ N/mm}^2 = 1\text{ MPa}$, $\sigma = F/A_0$ já sai direto em $\text{MPa}$.`,
            r`Converta $E$ de $\text{GPa}$ para $\text{MPa}$ multiplicando por $1000$ ($1\text{ GPa}=10^3\text{ MPa}$).`,
            r`Confirme que $\sigma < \sigma_e$ (regime elástico) para poder aplicar a Lei de Hooke $\varepsilon = \sigma/E$.`,
            r`Calcule o alongamento com $\Delta l = \varepsilon\,l_0$ na mesma unidade de comprimento de $l_0$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando o alongamento elástico",
          open: true,
          statement: r`Uma barra de aço de seção quadrada $10\text{ mm}\times 10\text{ mm}$ e $100\text{ mm}$ de comprimento, com $E=200\text{ GPa}$ e $\sigma_e=250\text{ MPa}$, recebe uma carga axial de $10\text{ kN}$. Quanto ela alonga?`,
          understand: r`Precisamos passar da força para a tensão ($\sigma$), verificar se estamos no regime elástico para usar a Lei de Hooke ($\varepsilon = \sigma/E$) e, por fim, achar $\Delta l = \varepsilon\,l_0$.`,
          steps: [
            r`**Calcule a área inicial e converta a força:** $A_0 = 10\cdot 10 = 100\text{ mm}^2$ e $F = 10\text{ kN} = 10\,000\text{ N}$.`,
            r`**Calcule a tensão de engenharia:** $$\sigma = \frac{F}{A_0} = \frac{10\,000\text{ N}}{100\text{ mm}^2} = 100\text{ N/mm}^2 = 100\text{ MPa}.$$ Como $100\text{ MPa} < \sigma_e = 250\text{ MPa}$, a barra está no **regime elástico** e a Lei de Hooke é válida.`,
            r`**Ache a deformação usando $E = 200\text{ GPa} = 200\,000\text{ MPa}$:** $$\varepsilon = \frac{\sigma}{E} = \frac{100\text{ MPa}}{200\,000\text{ MPa}} = 5\times 10^{-4}.$$`,
            r`**Converta deformação em alongamento:** $$\Delta l = \varepsilon\,l_0 = (5\times 10^{-4})\cdot 100\text{ mm} = 0{,}05\text{ mm}.$$`,
          ],
          answer: r`$\Delta l = 0{,}05\text{ mm}$`,
          pitfalls: [
            r`Dividir $\text{MPa}$ por $\text{GPa}$ sem multiplicar $E$ por $1000$: isso erra o resultado por um fator de $1000$.`,
            r`Aplicar $\sigma = E\varepsilon$ quando $\sigma > \sigma_e$: depois do escoamento, a relação deixa de ser linear.`,
          ],
          takeaway: r`Trabalhar com $\text{N}$, $\text{mm}^2$ e $\text{MPa}$ elimina quase todas as potências de $10$ da conta.`,
        },
        {
          type: "warning",
          text: r`Não confunda **rigidez** ($E$) com **resistência** ($\sigma_e$ ou $LRT$). Dois aços podem ter exatamente o mesmo $E \approx 207\text{ GPa}$ (esticam igual no elástico), mas um aço temperado tem $\sigma_e$ muito maior que um aço recozido (demora muito mais para entortar de vez).`,
        },
      ],
    },
    {
      id: "outras",
      title: "Resiliência, tenacidade e dureza",
      blocks: [
        {
          type: "text",
          text: r`Na engenharia, não basta saber que força quebra uma peça: muitas vezes precisamos saber quanta **energia** ela absorve sem deformar permanentemente (caso de uma mola), quanta energia ela absorve até romper (caso de um para-choque) ou quanto sua superfície resiste a riscos e amassamentos (caso de uma engrenagem).`,
        },
        {
          type: "formula",
          title: "Módulo de resiliência",
          text: r`$$U_r=\int_0^{\varepsilon_e}\sigma\,d\varepsilon = \frac{1}{2}\sigma_e\varepsilon_e = \frac{\sigma_e^2}{2E}$$`,
        },
        {
          type: "intuition",
          title: "Por que a área sob a curva é energia por volume?",
          text: r`O produto força $\times$ deslocamento dá trabalho (energia, em $\text{J}$). Quando dividimos a força por $A_0$ ($\sigma$) e o deslocamento por $l_0$ ($\varepsilon$), o produto $\sigma\cdot\varepsilon$ passa a ser energia dividida por $A_0 l_0$ — isto é, **energia por unidade de volume** ($\text{J/m}^3$). Como a parte elástica é um triângulo de altura $\sigma_e$ e base $\varepsilon_e = \sigma_e/E$, sua área é exatamente $\frac{\sigma_e^2}{2E}$.`,
        },
        {
          type: "compare",
          title: "Resiliência vs. Tenacidade",
          left: {
            label: "Resiliência (Ur)",
            tone: "neutral",
            items: [
              r`Energia absorvida **apenas até o escoamento** (devolvida ao descarregar).`,
              r`Área do triângulo elástico sob a curva.`,
              r`Exige alta $\sigma_e$ e baixo $E$ (muito usada para escolher molas).`,
            ],
          },
          right: {
            label: "Tenacidade",
            tone: "neutral",
            items: [
              r`Energia total absorvida **até a fratura**.`,
              r`Área inteira sob a curva $\sigma \times \varepsilon$.`,
              r`Exige **resistência + ductilidade**: um vidro pode ser rígido e forte, mas como quase não tem deformação plástica, sua área total é minúscula (baixa tenacidade).`,
            ],
          },
        },
        {
          type: "text",
          text: r`Já a **dureza** mede a resistência do material à penetração plástica localizada (como um risco ou identação). Os ensaios mais comuns pressionam uma esfera ou diamante contra a superfície (**Brinell**, **Rockwell** e **Vickers**). Em aços, existe uma correlação prática muito útil entre a dureza Brinell ($HB$) e o limite de resistência à tração: $LRT\,(\text{MPa})\approx 3{,}45\,HB$.`,
        },
        {
          type: "warning",
          text: r`Por que a curva de engenharia cai depois do $LRT$? Não é porque o material ficou mais fraco, mas porque continuamos dividindo a força pela área **inicial** $A_0$ enquanto o pescoço afina! Se usarmos a área instantânea $A$ e o comprimento instantâneo $l$, obtemos a **tensão verdadeira** $\sigma_V = \sigma(1+\varepsilon)$ e a **deformação verdadeira** $\varepsilon_V = \ln(1+\varepsilon)$ (válidas até o início da estricção, usando volume constante $A_0 l_0 = A l$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Resiliência e conversão para valores verdadeiros",
          open: true,
          statement: r`Um aço tem $E = 200\text{ GPa}$ e $\sigma_e = 360\text{ MPa}$. Em um ponto plástico antes da estricção, mede-se tensão de engenharia $\sigma = 450\text{ MPa}$ com deformação $\varepsilon = 0{,}12$. Calcule: (a) o módulo de resiliência $U_r$; (b) a tensão verdadeira $\sigma_V$ e a deformação verdadeira $\varepsilon_V$ nesse ponto.`,
          understand: r`No item (a) queremos a área da região elástica usando $\sigma_e$ e $E$ em $\text{MPa}$ (pois $1\text{ MPa} = 1\text{ MJ/m}^3$). No item (b), como ainda não começou a estricção, valem diretamente as relações com $(1+\varepsilon)$.`,
          steps: [
            r`**Calcule $U_r$ convertendo $E = 200\text{ GPa} = 200\,000\text{ MPa}$:** $$U_r = \frac{\sigma_e^2}{2E} = \frac{360^2}{2\cdot 200\,000} = \frac{129\,600}{400\,000} = 0{,}324\text{ MPa} = 0{,}324\text{ MJ/m}^3.$$`,
            r`**Calcule a tensão verdadeira $\sigma_V$:** $$\sigma_V = \sigma(1+\varepsilon) = 450\cdot(1 + 0{,}12) = 450\cdot 1{,}12 = 504\text{ MPa}.$$ Note que $\sigma_V > \sigma$ porque a seção transversal já diminuiu durante o alongamento.`,
            r`**Calcule a deformação verdadeira $\varepsilon_V$:** $$\varepsilon_V = \ln(1+\varepsilon) = \ln(1{,}12) \approx 0{,}1133.$$`,
          ],
          answer: r`(a) $U_r = 0{,}324\text{ MJ/m}^3$; (b) $\sigma_V = 504\text{ MPa}$ e $\varepsilon_V \approx 0{,}1133$`,
          takeaway: r`Lembre da equivalência direta de unidade: $\text{MPa}$ no cálculo de $U_r$ já equivale a $\text{MJ/m}^3$.`,
        },
        {
          type: "checkpoint",
          question: r`Uma cerâmica tem $E = 300\text{ GPa}$ e $LRT = 400\text{ MPa}$, mas rompe com $\varepsilon = 0{,}0013$ (sem deformação plástica). Um aço estrutural tem $E = 207\text{ GPa}$, $LRT = 450\text{ MPa}$ e rompe com $\varepsilon = 0{,}25$. Qual tem maior tenacidade?`,
          options: [
            {
              label: r`A cerâmica, porque tem módulo $E$ maior`,
              feedback: r`O módulo $E$ mede apenas a inclinação elástica (rigidez), não a área total sob a curva até a fratura.`,
            },
            {
              label: r`O aço estrutural, porque a área sob toda a curva até a fratura é muito maior`,
              correct: true,
              feedback: r`Isso mesmo! Tenacidade é a área total sob $\sigma \times \varepsilon$. Como o aço alcança $\varepsilon = 0{,}25$ antes de romper, ele absorve ordens de grandeza mais energia que a cerâmica frágil.`,
            },
          ],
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
          text: r`Todas as propriedades de um sólido — se ele conduz eletricidade, se derrete a $100\,^\circ\text{C}$ ou a $3000\,^\circ\text{C}$, se estilhaça ou dobra — nascem de como os átomos se ligam. E o que decide como um átomo se liga é a distribuição dos seus elétrons ao redor do núcleo.`,
        },
        {
          type: "text",
          text: r`O átomo possui um núcleo pequeno com **prótons** (carga $+$) e **nêutrons** (neutros), cercado por **elétrons** (carga $-$). O **número atômico** $Z$ conta os prótons (e, no átomo neutro, os elétrons), enquanto a **massa atômica** ($\approx$ prótons + nêutrons) é expressa em $\text{u}$ ou $\text{g/mol}$. Os elétrons ocupam subníveis $s, p, d, f$ seguindo o diagrama de energia:`,
        },
        {
          type: "formula",
          title: "Ordem de preenchimento eletrônico",
          text: r`$$1s \;\to\; 2s \;\to\; 2p \;\to\; 3s \;\to\; 3p \;\to\; 4s \;\to\; 3d \;\to\; 4p \;\to\; 5s \;\to\; 4d \ldots$$ Capacidade máxima de cada subnível: $s=2$, $p=6$, $d=10$, $f=14$. Note que o $4s$ tem energia menor que o $3d$ e enche antes dele.`,
        },
        {
          type: "intuition",
          title: "Só a camada externa faz química",
          text: r`Os elétrons das camadas internas ficam fortemente presos ao núcleo e raramente participam das ligações. Quem decide o comportamento do átomo são os **elétrons de valência** (os da última camada): átomos com poucos elétrons na última camada preferem doá-los para ficar estáveis; átomos quase completos preferem capturá-los ou compartilhá-los.`,
        },
        {
          type: "list",
          items: [
            r`**Eletropositivos (metais, à esquerda da tabela):** seguram fracamente seus elétrons de valência e tendem a doá-los, formando cátions ($+$).`,
            r`**Eletronegativos (não metais, à direita da tabela):** atraem fortemente elétrons externos para completar a camada, formando ânions ($-$) ou ligações covalentes.`,
            r`**Tendência periódica:** a eletronegatividade cresce da esquerda para a direita e de baixo para cima — o elemento mais eletronegativo é o flúor ($X = 4{,}0$ na escala de Pauling).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Configuração eletrônica e valência",
          open: true,
          statement: r`Escreva a configuração eletrônica do alumínio ($Z=13$) e do enxofre ($Z=16$), indique quantos elétrons de valência cada um possui e diga qual é eletropositivo e qual é eletronegativo.`,
          understand: r`Vamos distribuir $13$ e $16$ elétrons nos subníveis em ordem crescente de energia e depois olhar apenas para a camada de maior número quântico principal ($n=3$).`,
          steps: [
            r`**Alumínio ($Z=13$):** preenchendo $1s^2\,(2) \to 2s^2\,(4) \to 2p^6\,(10) \to 3s^2\,(12) \to 3p^1\,(13)$: $$[\mathrm{Ne}]\,3s^2\,3p^1.$$ A camada externa ($n=3$) tem $2+1=3$ elétrons de valência. Como é mais fácil doar $3$ elétrons do que ganhar $5$, o $\text{Al}$ é **eletropositivo** (metal).`,
            r`**Enxofre ($Z=16$):** seguindo a mesma ordem até $16$ elétrons: $$1s^2\,2s^2\,2p^6\,3s^2\,3p^4 = [\mathrm{Ne}]\,3s^2\,3p^4.$$ A camada externa ($n=3$) tem $2+4=6$ elétrons de valência. Faltam apenas $2$ elétrons para completar o octeto ($3s^2\,3p^6$), logo o $\text{S}$ é **eletronegativo** (não metal).`,
          ],
          answer: r`$\text{Al}$: $1s^2\,2s^2\,2p^6\,3s^2\,3p^1$ ($3$ de valência, eletropositivo); $\text{S}$: $1s^2\,2s^2\,2p^6\,3s^2\,3p^4$ ($6$ de valência, eletronegativo)`,
          pitfalls: [
            r`No caso de metais de transição (como o ferro, $Z=26$), lembre que o $4s^2$ preenche antes do $3d^6$, dando $[\mathrm{Ar}]\,4s^2\,3d^6$.`,
          ],
        },
      ],
    },
    {
      id: "ligacoes",
      title: "Ligações primárias e secundárias",
      blocks: [
        {
          type: "text",
          text: r`As ligações entre átomos dividem-se em dois grupos pela ordem de grandeza da sua força: **ligações primárias** (fortes, $100$ a $1000\text{ kJ/mol}$, que mantêm os átomos unidos na rede cristalina ou dentro de uma molécula) e **ligações secundárias** (fracas, até $\sim 50\text{ kJ/mol}$ ou $\sim 0{,}5\text{ eV}$, que atuam entre moléculas ou cadeias vizinhas).`,
        },
        {
          type: "list",
          items: [
            r`**Iônica (primária):** transferência de elétrons de um metal para um não metal, gerando íons positivos e negativos que se atraem em todas as direções (**não direcional**). Ex.: $\text{NaCl}$, $\text{MgO}$. Forma cerâmicos duros, isolantes e de alto ponto de fusão.`,
            r`**Covalente (primária):** compartilhamento de pares de elétrons entre átomos com eletronegatividade parecida. É **altamente direcional** (ângulos fixos entre ligações). Ex.: diamante, silício, e as ligações $\text{C–C}$ ao longo das cadeias de polímeros.`,
            r`**Metálica (primária):** íons positivos organizados numa rede e mergulhados num "mar" de elétrons de valência deslocalizados (**não direcional**). Explica a alta condutividade elétrica/térmica e a ductilidade dos metais.`,
            r`**Secundárias — van der Waals e ligações de hidrogênio:** nascem da atração entre dipolos elétricos (temporários ou permanentes). São muito mais fracas que as primárias, mas controlam o amolecimento/fusão da maioria dos plásticos e o ponto de ebulição elevado da água.`,
          ],
        },
        {
          type: "compare",
          title: "Por que metais dobram enquanto cerâmicos iônicos estilhaçam?",
          left: {
            label: "Ligação metálica (não direcional)",
            tone: "good",
            items: [
              r`Todos os íons têm carga positiva e o "mar de elétrons" se ajusta livremente.`,
              r`Quando um plano de átomos desliza sob tensão, a ligação continua intacta na nova posição.`,
              r`Resultado: **ductilidade** (o metal deforma sem trincar).`,
            ],
          },
          right: {
            label: "Ligação iônica (cargas alternadas)",
            tone: "bad",
            items: [
              r`Na rede cristalina, cada cátion ($+$) fica cercado de ânions ($-$).`,
              r`Se um plano desliza meio passo, íons de **mesmo sinal** ficam frente a frente e se repelem violentamente.`,
              r`Resultado: **fragilidade** (o cristal cliva e rompe de repente).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Caráter iônico percentual de Pauling",
          text: r`$$\%CI=\left[1-e^{-0{,}25(X_A-X_B)^2}\right]\times 100$$ Na natureza, poucas ligações são $100\%$ iônicas ou $100\%$ covalentes: quanto maior a diferença de eletronegatividade $\Delta X = |X_A-X_B|$, maior o caráter iônico.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando o caráter iônico do MgO",
          open: true,
          statement: r`Estime o caráter iônico da ligação no óxido de magnésio ($\text{MgO}$), sabendo que $X_{\text{Mg}}=1{,}3$ e $X_{\text{O}}=3{,}5$.`,
          understand: r`Substituímos a diferença de eletronegatividade $\Delta X = |X_{\text{Mg}}-X_{\text{O}}|$ na fórmula exponencial de Pauling.`,
          steps: [
            r`**Calcule a diferença de eletronegatividade e eleve ao quadrado:** $$\Delta X = 3{,}5 - 1{,}3 = 2{,}2 \implies \Delta X^2 = 2{,}2^2 = 4{,}84.$$`,
            r`**Calcule o expoente e a exponencial:** $$-0{,}25\cdot 4{,}84 = -1{,}21 \implies e^{-1{,}21} \approx 0{,}298.$$`,
            r`**Determine o percentual iônico:** $$\%CI = (1 - 0{,}298)\times 100 = 70{,}2\%.$$`,
          ],
          answer: r`$\approx 70\%$ iônico (e $\approx 30\%$ covalente)`,
          takeaway: r`Quanto mais distantes os dois elementos estão na tabela periódica, maior $\Delta X$ e mais próximo de $100\%$ fica o caráter iônico.`,
        },
        {
          type: "checkpoint",
          question: r`As ligações $\text{C–C}$ dentro da cadeia do polietileno são covalentes muito fortes. Mesmo assim, o polietileno derrete perto de $130\,^\circ\text{C}$. Por quê?`,
          options: [
            {
              label: r`Porque na fusão rompem-se as ligações covalentes $\text{C–C}$`,
              feedback: r`Se rompesse as ligações $\text{C–C}$, o polímero estaria sofrendo degradação química (queimando), não apenas fundindo. Ligações covalentes $\text{C–C}$ exigem muito mais energia para quebrar.`,
            },
            {
              label: r`Porque na fusão basta vencer as ligações secundárias (van der Waals) entre as cadeias`,
              correct: true,
              feedback: r`Exato! Para o polímero fundir, as cadeias inteiras apenas se soltam umas das outras, o que exige vencer apenas as forças secundárias fracas entre elas.`,
            },
          ],
        },
      ],
    },
    {
      id: "energia",
      title: "Força e energia de ligação",
      blocks: [
        {
          type: "text",
          text: r`Imagine aproximar dois átomos isolados. Longe demais, eles quase não interagem; conforme chegam perto, eles se atraem até atingir uma distância ideal. Se você tentar empurrá-los ainda mais perto, suas nuvens eletrônicas se sobrepõem e surge uma repulsão violentíssima. Esse cabo de guerra entre atração e repulsão explica **ponto de fusão**, **módulo de elasticidade** e **dilatação térmica** de uma só vez.`,
        },
        {
          type: "formula",
          title: "Energia potencial e força de ligação",
          text: r`$$E_L(r)=E_A+E_R=-\frac{A}{r}+\frac{B}{r^n},\qquad F(r)=-\frac{dE_L}{dr}$$ Aqui $r$ é a distância entre os centros atômicos, $E_A=-A/r$ é a energia atrativa (negativa), $E_R=+B/r^n$ é a energia repulsiva de curto alcance (com $n$ típico entre $7$ e $12$). No **espaçamento de equilíbrio** $r_0$ (tipicamente $\sim 0{,}3\text{ nm}$), a força resultante é nula ($F(r_0)=0$) e a energia atinge o fundo do poço: $E_L(r_0) = -E_0$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curva da energia de ligação E_L(r) = E_A + E_R mostrando o poço de potencial com mínimo em r_0 = 0,236 nm e E_0 = 5,34 eV.",
            caption: "A soma da energia atrativa (-A/r) com a repulsiva (+B/r^8) forma um poço de potencial. O fundo do poço define a distância de equilíbrio r0 e a energia de ligação E0.",
            x: [0.18, 0.65],
            y: [-9, 7],
            guides: [{ y: 0 }],
            curves: [
              { f: (r) => -1.44 / r, label: "Atração E_A(r)", color: 2, dashed: true },
              { f: (r) => 7.32e-6 / Math.pow(r, 8), label: "Repulsão E_R(r)", color: 3, dashed: true },
              { f: (r) => -1.44 / r + 7.32e-6 / Math.pow(r, 8), label: "Energia total E_L(r)", color: 1 },
            ],
            points: [
              { x: 0.236, y: -5.34, label: "(r0, -E0)" },
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Poço profundo (alta energia de ligação $E_0$)** $\rightarrow$ **maior ponto de fusão**, pois é necessária mais energia térmica para separar os átomos.`,
            r`**Curva $F(r)$ mais íngreme em $r_0$** (poço mais estreito e fechado) $\rightarrow$ **maior módulo de elasticidade $E$**, pois qualquer pequeno afastamento $\Delta r$ exige grande força restauradora.`,
            r`**Poço mais assimétrico** $\rightarrow$ **maior dilatação térmica**, pois ao aumentar a temperatura os átomos vibram com maior amplitude e a distância média se desloca para $r$ maiores.`,
          ],
        },
        {
          type: "warning",
          text: r`Não confunda $E_0$ com $E$! A **profundidade** do poço ($E_0$) controla o **ponto de fusão**, enquanto a **curvatura** no fundo do poço (ou a inclinação de $F(r)$ em $r_0$) controla o **módulo de elasticidade $E$**.`,
        },
        {
          type: "checkpoint",
          question: r`Comparando dois sólidos no equilíbrio, o sólido A tem um poço de energia mais profundo e mais estreito (curvatura maior em $r_0$) que o sólido B. O que esperamos na prática?`,
          options: [
            {
              label: r`A terá maior ponto de fusão e maior módulo de elasticidade que B`,
              correct: true,
              feedback: r`Perfeito! Poço mais profundo implica maior $E_0$ (maior ponto de fusão), e poço mais estreito/íngreme em $r_0$ implica maior rigidez (maior $E$).`,
            },
            {
              label: r`A terá menor ponto de fusão, mas maior dilatação térmica`,
              feedback: r`É o oposto: poço mais profundo aumenta o ponto de fusão, e poço mais estreito e simétrico costuma reduzir a dilatação térmica.`,
            },
          ],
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
          text: r`Quando metais e a maioria das cerâmicas solidificam, os átomos não ficam jogados ao acaso: eles se organizam em um padrão periódico tridimensional chamado **sólido cristalino** (ao contrário de um sólido **amorfo**, como o vidro, que congela sem ordem de longo alcance). Para estudar um cristal inteiro, basta analisar seu menor bloco repetitivo: a **célula unitária**.`,
        },
        {
          type: "intuition",
          title: "Como contar átomos dentro de um cubo",
          text: r`Imagine o cristal como uma pilha infinita de caixas cúbicas idênticas. Um átomo no **canto** do cubo pertence a $8$ caixas vizinhas ao mesmo tempo (vale $\frac{1}{8}$ para cada célula). Um átomo no centro de uma **face** é dividido entre $2$ caixas (vale $\frac{1}{2}$). Já um átomo bem no **centro do corpo** pertence exclusivamente àquela célula (vale $1$).`,
        },
        {
          type: "list",
          items: [
            r`**Cúbica simples (CS):** $n=1$ átomo ($8\times\frac{1}{8}$), tocam-se na aresta ($a=2R$), número de coordenação $NC=6$, $FEA=0{,}52$. Rara em metais (ex.: polônio) por deixar muito espaço vazio.`,
            r`**Cúbica de corpo centrado (CCC):** $n=2$ átomos ($8\times\frac{1}{8}+1$), tocam-se na diagonal do **cubo** ($\sqrt{3}\,a=4R \implies a=\dfrac{4R}{\sqrt{3}}$), $NC=8$, $FEA=0{,}68$. Ex.: $\text{Fe-}\alpha$, $\text{Cr}$, $\text{W}$.`,
            r`**Cúbica de face centrada (CFC):** $n=4$ átomos ($8\times\frac{1}{8}+6\times\frac{1}{2}$), tocam-se na diagonal da **face** ($\sqrt{2}\,a=4R \implies a=2R\sqrt{2}$), $NC=12$, $FEA=0{,}74$. Ex.: $\text{Al}$, $\text{Cu}$, $\text{Au}$, $\text{Fe-}\gamma$.`,
            r`**Hexagonal compacta (HC):** $n=6$ átomos na célula hexagonal completa, razão ideal $c/a\approx 1{,}633$, $NC=12$, $FEA=0{,}74$ (mesmo empacotamento máximo da CFC). Ex.: $\text{Ti}$, $\text{Zn}$, $\text{Mg}$.`,
          ],
        },
        {
          type: "formula",
          title: "Fator de empacotamento atômico e densidade teórica",
          text: r`$$FEA=\frac{n\cdot\frac{4}{3}\pi R^3}{V_C},\qquad \rho=\frac{n\,A}{V_C\,N_A}$$ Onde $n$ é o número de átomos por célula, $R$ é o raio atômico, $V_C$ é o volume da célula ($V_C=a^3$ nas cúbicas), $A$ é a massa atômica ($\text{g/mol}$) e $N_A=6{,}022\times 10^{23}\text{ átomos/mol}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Densidade teórica do cobre CFC",
          open: true,
          statement: r`O cobre cristaliza na estrutura CFC com raio atômico $R=0{,}128\text{ nm}$ e massa atômica $A=63{,}5\text{ g/mol}$. Calcule sua densidade teórica $\rho$.`,
          understand: r`Para achar $\rho = \frac{nA}{V_C N_A}$ em $\text{g/cm}^3$, precisamos saber $n=4$ (CFC), achar o parâmetro de rede $a$ em $\text{cm}$ usando a geometria da face ($\sqrt{2}\,a = 4R$) e calcular $V_C = a^3$.`,
          steps: [
            r`**Ache $a$ e converta logo para $\text{cm}$** ($1\text{ nm} = 10^{-7}\text{ cm}$): $$a = 2R\sqrt{2} = 2\sqrt{2}\cdot 0{,}128\text{ nm} \approx 0{,}3620\text{ nm} = 3{,}620\times 10^{-8}\text{ cm}.$$`,
            r`**Calcule o volume da célula cúbica $V_C = a^3$:** $$V_C = (3{,}620\times 10^{-8}\text{ cm})^3 \approx 4{,}744\times 10^{-23}\text{ cm}^3.$$`,
            r`**Substitua na fórmula da densidade com $n=4$:** $$\rho = \frac{4\cdot 63{,}5}{(4{,}744\times 10^{-23})\cdot(6{,}022\times 10^{23})} = \frac{254}{28{,}57} \approx 8{,}89\text{ g/cm}^3.$$`,
          ],
          answer: r`$\rho \approx 8{,}9\text{ g/cm}^3$ (o valor experimental medido é $8{,}94\text{ g/cm}^3$)`,
          pitfalls: [
            r`Esquecer de converter $a$ de $\text{nm}$ para $\text{cm}$ antes de elevar ao cubo — lembre que $1\text{ nm}^3 = 10^{-21}\text{ cm}^3$.`,
            r`Trocar a relação de contato: na **CCC** os átomos tocam-se na diagonal do **cubo** ($a=4R/\sqrt{3}$); na **CFC**, na diagonal da **face** ($a=2R\sqrt{2}$).`,
          ],
          takeaway: r`Converter $a$ para $\text{cm}$ logo no primeiro passo evita errar a potência de $10$ ao calcular $V_C = a^3$.`,
        },
      ],
    },
    {
      id: "miller",
      title: "Direções e planos: índices de Miller",
      blocks: [
        {
          type: "text",
          text: r`Em um cristal, as propriedades dependem da orientação: um metal resiste mais ou desliza mais facilmente ao longo de certas direções e planos densos de átomos. Os **índices de Miller** dão uma notação padrão para localizar qualquer direção ou plano dentro da célula unitária.`,
        },
        {
          type: "recipe",
          title: "Passo a passo para escrever índices de Miller",
          steps: [
            r`**Direção $[uvw]$:** parta da origem (ou translade o vetor até a origem), leia as projeções $(\Delta x, \Delta y, \Delta z)$ em frações de $a$, multiplique pelo menor inteiro para zerar frações e escreva entre **colchetes** sem vírgulas: $[120]$. Números negativos levam barra em cima: $[\bar{1}10]$. Direções simetricamente equivalentes formam a família $\langle uvw \rangle$.`,
            r`**Plano $(hkl)$:** encontre onde o plano corta os eixos $x, y, z$ em unidades de $a$ (se passar pela origem, desloque a origem por uma aresta; se for paralelo a um eixo, a interseção é $\infty$). Calcule os **inversos** $(1/x, 1/y, 1/z)$, onde $1/\infty = 0$, reduza aos menores inteiros e escreva entre **parênteses**: $(111)$. Planos equivalentes formam a família $\{hkl\}$.`,
          ],
        },
        {
          type: "compare",
          title: "Direções [uvw] vs. Planos (hkl) — Não misture as regras!",
          left: {
            label: "Direção [uvw]",
            tone: "neutral",
            items: [
              r`**NÃO** se toma inverso das coordenadas.`,
              r`Notação de colchetes $[uvw]$ e família $\langle uvw \rangle$.`,
              r`Ex.: vetor $(1, \frac{1}{2}, 0) \xrightarrow{\times 2} [210]$.`,
            ],
          },
          right: {
            label: "Plano (hkl)",
            tone: "neutral",
            items: [
              r`**SEMPRE** se toma o inverso das interseções com os eixos.`,
              r`Notação de parênteses $(hkl)$ e família $\{hkl\}$.`,
              r`Ex.: cortes $(1, \frac{1}{2}, \infty) \xrightarrow{\text{inverso}} (120)$.`,
            ],
          },
        },
        {
          type: "text",
          text: r`Em cristais cúbicos, vale uma propriedade geométrica muito prática: a direção $[hkl]$ é **sempre perpendicular** ao plano $(hkl)$. Além disso, o escorregamento plástico acontece nos planos e direções de maior empacotamento atômico — medidos pela **densidade planar** (átomos por área do plano) e **densidade linear** (átomos por comprimento da direção). Por isso a CFC escorrega facilmente nos $12$ sistemas $\{111\}\langle 110\rangle$ e costuma ser muito dúctil, enquanto a CCC escorrega em $\{110\}\langle 111\rangle$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Índices de uma direção e de um plano",
          open: true,
          statement: r`Numa célula cúbica, determine: (a) os índices da direção que vai de $(0,0,0)$ até $(\frac{1}{2}, 1, 0)$; (b) os índices do plano que corta os eixos em $x=1$, $y=\frac{1}{2}$ e é paralelo ao eixo $z$.`,
          understand: r`Aplicamos a regra direta de multiplicação na direção e a regra dos inversos no plano.`,
          steps: [
            r`**Item (a) — Direção:** o vetor saindo da origem já tem projeções $\left(\frac{1}{2}, 1, 0\right)$. Multiplicamos tudo por $2$ para eliminar a fração: $(1, 2, 0) \implies [120]$.`,
            r`**Item (b) — Plano:** as interseções são $x=1$, $y=\frac{1}{2}$ e $z=\infty$ (por ser paralelo ao eixo $z$). Tomando os inversos: $$\frac{1}{1}=1,\qquad \frac{1}{1/2}=2,\qquad \frac{1}{\infty}=0 \implies (120).$$`,
          ],
          answer: r`(a) $[120]$; (b) $(120)$ (em um cristal cúbico, essa direção é perpendicular a esse plano)`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o índice de Miller do plano paralelo aos eixos $x$ e $y$ que corta o eixo $z$ em $z = \frac{1}{2}$?`,
          options: [
            {
              label: r`$(002)$`,
              correct: true,
              feedback: r`Certo! As interseções são $(\infty, \infty, \frac{1}{2})$. Tomando os inversos: $(1/\infty, 1/\infty, 1/\frac{1}{2}) = (0, 0, 2)$, logo $(002)$.`,
            },
            {
              label: r`$(112)$`,
              feedback: r`Cuidado: paralelo a um eixo significa interseção no $\infty$, cujo inverso é $0$ (não $1$).`,
            },
            {
              label: r`$[002]$`,
              feedback: r`Os índices numéricos são $0, 0, 2$, mas planos usam **parênteses** $(002)$ — colchetes são reservados para direções.`,
            },
          ],
        },
      ],
    },
    {
      id: "difracao",
      title: "Difração de raios X",
      blocks: [
        {
          type: "text",
          text: r`Como sabemos, na prática, se um metal desconhecido é CCC ou CFC e quanto mede seu parâmetro de rede $a$? Fazemos um ensaio de **difração de raios X (DRX)**. Como o comprimento de onda $\lambda$ dos raios X é da mesma ordem de grandeza das distâncias entre átomos ($\sim 0{,}1\text{ nm}$), os planos atômicos paralelos funcionam como espelhos semitransparentes que produzem picos de interferência construtiva apenas em ângulos bem definidos.`,
        },
        {
          type: "formula",
          title: "Lei de Bragg e distância interplanar",
          text: r`$$n\lambda = 2d_{hkl}\sen\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\quad (\text{cristais cúbicos})$$ Onde $n$ é a ordem da difração (em geral $n=1$), $\lambda$ é o comprimento de onda do feixe, $d_{hkl}$ é o espaçamento entre planos adjacentes $(hkl)$ e $\theta$ é o ângulo de incidência em relação ao plano.`,
        },
        {
          type: "intuition",
          title: "Regras de seleção: a impressão digital de cada rede",
          text: r`Nem todo plano $(hkl)$ produz um pico no difratograma: em certas famílias de planos, os átomos extras do centro do cubo (CCC) ou das faces (CFC) ficam exatamente no meio do caminho entre dois planos e causam **interferência destrutiva**, apagando o pico. Na **CCC**, só aparecem picos com $h+k+l$ **par** (primeiro pico: $(110)$). Na **CFC**, só aparecem picos com $h, k, l$ **todos pares ou todos ímpares** (primeiro pico: $(111)$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Prevendo o primeiro pico do alumínio CFC",
          open: true,
          statement: r`O alumínio é CFC com parâmetro de rede $a=0{,}405\text{ nm}$. Usando raios X de $\lambda=0{,}1542\text{ nm}$, em que ângulo $2\theta$ aparece o primeiro pico de difração ($n=1$)?`,
          understand: r`Primeiro identificamos qual plano gera o primeiro pico da estrutura CFC (menor $h^2+k^2+l^2$ permitido pelas regras da CFC). Depois calculamos $d_{hkl}$ e usamos a Lei de Bragg para achar $\theta$ e dobrar para $2\theta$.`,
          steps: [
            r`**Identifique o primeiro plano da CFC:** na CFC, $h, k, l$ devem ser todos ímpares ou todos pares. O menor conjunto não nulo é $(111)$ (pois $1^2+1^2+1^2 = 3$).`,
            r`**Calcule a distância interplanar $d_{111}$:** $$d_{111} = \frac{a}{\sqrt{1^2+1^2+1^2}} = \frac{0{,}405\text{ nm}}{\sqrt{3}} \approx 0{,}2338\text{ nm}.$$`,
            r`**Aplique a Lei de Bragg para $n=1$:** $$\sen\theta = \frac{\lambda}{2d_{111}} = \frac{0{,}1542}{2\cdot 0{,}2338} = \frac{0{,}1542}{0{,}4676} \approx 0{,}3298 \implies \theta \approx 19{,}26^\circ.$$`,
            r`**Converta $\theta$ para o ângulo medido no difratômetro ($2\theta$):** $$2\theta = 2\cdot 19{,}26^\circ \approx 38{,}5^\circ.$$`,
          ],
          answer: r`$2\theta \approx 38{,}5^\circ$`,
          pitfalls: [
            r`Responder $\theta$ em vez de $2\theta$: a Lei de Bragg calcula $\theta$, mas os difratômetros sempre registram o ângulo entre o feixe incidente e o difratado, que é $2\theta$.`,
          ],
        },
        {
          type: "warning",
          text: r`Fique atento à diferença entre **$\theta$** (na equação $n\lambda = 2d\sen\theta$) e **$2\theta$** (no gráfico ou enunciado do difratômetro). Dividir o ângulo lido por $2$ antes de jogar no $\sen\theta$ é o cuidado nº 1 em questões de DRX.`,
        },
        {
          type: "checkpoint",
          question: r`Em um difratograma de um metal cúbico, aparece um pico intenso indexado como $(100)$. Esse metal pode ser CCC ou CFC?`,
          options: [
            {
              label: r`Pode ser CCC, pois tem apenas um índice ímpar`,
              feedback: r`Na CCC, a soma $h+k+l$ precisa ser **par**. Para $(100)$, $1+0+0=1$ (ímpar), então esse pico é extinto na CCC.`,
            },
            {
              label: r`Não pode ser nem CCC nem CFC; trata-se de cúbica simples (CS)`,
              correct: true,
              feedback: r`Correto! Na CCC ($h+k+l=1$ é ímpar) e na CFC ($1, 0, 0$ mistura ímpar e par), o plano $(100)$ sofre interferência destrutiva e não aparece.`,
            },
          ],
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
