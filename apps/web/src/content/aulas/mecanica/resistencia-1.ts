import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const tensaoDeformacao: Lesson = {
  slug: "tensao-e-deformacao",
  title: "Tensão e Deformação",
  summary: "Tensão normal e de cisalhamento, deformação, lei de Hooke, Poisson e o diagrama tensão-deformação.",
  goals: [
    "Calcular tensões normais, de cisalhamento e de esmagamento",
    "Calcular deformações e usar a lei de Hooke",
    "Usar o coeficiente de Poisson e o módulo de cisalhamento",
    "Ler o diagrama tensão-deformação e dimensionar com coeficiente de segurança",
  ],
  sections: [
    {
      id: "por-que-tensao",
      title: "Por que falar em tensão, e não só em força?",
      blocks: [
        {
          type: "text",
          text: r`Imagine apoiar um bloco de $100$ kg sobre uma tábua larga de madeira ou sobre a ponta de uma agulha. A força é exatamente a mesma, mas a agulha afunda e a tábua aguenta. O que decide se um material entorta ou quebra não é a força isolada, e sim **quanta força passa por cada milímetro quadrado** da peça. É exatamente isso que chamamos de **tensão**.`,
        },
        {
          type: "intuition",
          title: "O segredo das unidades que evita 90% dos erros",
          text: r`Em Resistência dos Materiais, quase toda conta mistura força em kN, medidas em mm ou m, e tensão em MPa. A regra de ouro é: **passe tudo para newtons (N) e milímetros (mm)**. Como $1\text{ MPa} = 10^6\text{ N/m}^2$ e $1\text{ m}^2 = 10^6\text{ mm}^2$, os fatores $10^6$ se cancelam e sobra a equivalência mágica: $$1\text{ MPa} = 1\text{ N/mm}^2.$$ E para módulos de elasticidade em GPa, lembre-se de que $1\text{ GPa} = 1000\text{ MPa} = 1000\text{ N/mm}^2$.`,
        },
      ],
    },
    {
      id: "tensao",
      title: "Tensões médias e dimensionamento",
      blocks: [
        {
          type: "text",
          text: r`Dependendo de como uma força atua sobre a superfície de corte ou contato, ela recebe um nome e uma fórmula própria. O segredo é sempre identificar **qual área** está resistindo àquela força.`,
        },
        {
          type: "formula",
          title: "Tensões médias: normal, cisalhamento e esmagamento",
          text: r`$$\sigma=\frac{N}{A},\qquad \tau=\frac{V}{A}\ \text{(ou }\frac{V}{2A}\text{ no corte duplo)},\qquad \sigma_e=\frac{P}{d\,t}.$$`,
        },
        {
          type: "list",
          items: [
            r`**Tensão normal ($\sigma$):** a força interna $N$ é **perpendicular** à seção de área $A$ (puxando ou empurrando). Por convenção, **tração é positiva** ($\sigma>0$) e **compressão é negativa** ($\sigma<0$).`,
            r`**Tensão de cisalhamento ($\tau$):** a força cortante $V$ atua **paralela** à seção, tentando "fatiar" a peça (como acontece em parafusos, pinos e rebites).`,
            r`**Tensão de esmagamento ($\sigma_e$):** ocorre no contato lateral entre um pino de diâmetro $d$ e uma chapa de espessura $t$. Usa-se a **área retangular projetada** $A_e = d\,t$.`,
          ],
        },
        {
          type: "compare",
          title: "Cisalhamento simples vs. Cisalhamento duplo",
          left: {
            label: "Cisalhamento simples (1 plano de corte)",
            tone: "neutral",
            items: [
              r`Duas chapas sobrepostas presas por um parafuso: para separar, o parafuso precisa romper em **uma** única seção.`,
              r`Toda a força $V$ passa por uma área $A$: $\tau = \dfrac{V}{A}$.`,
            ],
          },
          right: {
            label: "Cisalhamento duplo (2 planos de corte)",
            tone: "good",
            items: [
              r`Uma chapa central puxada entre duas chapas externas (garfo): para soltar, o pino precisa ser cortado em **dois** lugares ao mesmo tempo.`,
              r`A força divide entre as duas seções: $\tau = \dfrac{V}{2A}$ (metade da tensão!).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Dimensionamento com coeficiente de segurança",
          text: r`$$\sigma_{adm}=\frac{\sigma_{esc}}{FS},\qquad A\ge\frac{N}{\sigma_{adm}},$$ onde $\sigma_{esc}$ é a tensão de escoamento (ou de ruptura, em materiais frágeis) e $FS>1$ é o **coeficiente de segurança**. O mesmo vale para cisalhamento ($\tau_{adm}=\tau_{esc}/FS$).`,
        },
        {
          type: "text",
          text: r`Na prática, nunca projetamos uma peça para trabalhar exatamente no limite em que o material falha: o fator $FS>1$ cria uma margem de segurança para cobrir cargas inesperadas, imperfeições de fabricação e desgaste ao longo do tempo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Pino em cisalhamento duplo e esmagamento",
          open: true,
          statement: r`Uma chapa central de espessura $t=10$ mm é puxada por $P=24$ kN e está ligada a um garfo externo por um pino de diâmetro $d=12$ mm. Calcule a tensão de cisalhamento no pino e a tensão de esmagamento na chapa central.`,
          understand: r`Como a chapa central está entre as duas abas do garfo, o pino trabalha em **cisalhamento duplo** (duas seções circulares cortadas). Já o esmagamento acontece na parede do furo da chapa central, sobre a área projetada $d\cdot t$.`,
          steps: [
            r`**Converta para N e mm:** $P = 24\text{ kN} = 24\,000\text{ N}$, $d = 12\text{ mm}$ e $t = 10\text{ mm}$.`,
            r`**Calcule a área transversal do pino:** $$A = \frac{\pi d^2}{4} = \frac{\pi \cdot 12^2}{4} = 36\pi \approx 113{,}10\text{ mm}^2.$$`,
            r`**Calcule $\tau$ no cisalhamento duplo** (duas seções resistindo à carga $P$): $$\tau = \frac{P}{2A} = \frac{24\,000}{2\cdot 113{,}10} \approx 106{,}1\text{ N/mm}^2 = 106{,}1\text{ MPa}.$$`,
            r`**Calcule a tensão de esmagamento** usando a área projetada $A_e = d\cdot t = 12\cdot 10 = 120\text{ mm}^2$: $$\sigma_e = \frac{P}{d\,t} = \frac{24\,000}{120} = 200\text{ MPa}.$$`,
          ],
          answer: r`$\tau \approx 106{,}1$ MPa e $\sigma_e = 200$ MPa`,
          pitfalls: [
            r`Usar $A = \pi d^2$ esquecendo o $/4$, ou confundir diâmetro com raio.`,
            r`Calcular o esmagamento usando a área circular do pino em vez da área retangular $d\cdot t$.`,
          ],
          takeaway: r`Em ligações com pinos e chapas, verifique sempre os dois modos de falha: o corte no pino ($\tau$) e o amassamento do furo ($\sigma_e$).`,
        },
        {
          type: "checkpoint",
          question: r`Um parafuso suporta uma força de corte $V$ em cisalhamento simples com tensão $\tau = 80$ MPa. Se mudarmos a montagem para cisalhamento duplo mantendo a mesma força $V$ e o mesmo parafuso, qual passa a ser a tensão de cisalhamento?`,
          options: [
            {
              label: r`$160$ MPa`,
              feedback: r`Ao contrário: em cisalhamento duplo existem **duas** seções dividindo a força, então a tensão diminui em vez de dobrar.`,
            },
            {
              label: r`$40$ MPa`,
              correct: true,
              feedback: r`Isso mesmo! Como duas seções transversais resistem juntas à mesma força $V$, $\tau = \frac{V}{2A} = \frac{80}{2} = 40$ MPa.`,
            },
            {
              label: r`$80$ MPa`,
              feedback: r`A força no parafuso continua sendo $V$, mas agora ela se reparte por duas seções de área $A$, reduzindo a tensão pela metade.`,
            },
          ],
        },
      ],
    },
    {
      id: "deformacao",
      title: "Deformação, lei de Hooke e efeito Poisson",
      blocks: [
        {
          type: "text",
          text: r`Todo material real muda de forma quando recebe carga. Mas esticar $1$ mm significa coisas bem diferentes num cabo de $10$ m e num fio de $10$ mm. Para comparar materiais independentemente do tamanho da peça, medimos a mudança **relativa**: a **deformação específica**.`,
        },
        {
          type: "formula",
          title: "Deformações específicas",
          text: r`$$\varepsilon=\frac{\delta}{L},\qquad \gamma=\text{variação do ângulo reto (em radianos)}.$$ Aqui, $\delta$ é o alongamento (ou encurtamento) total e $L$ é o comprimento inicial; $\varepsilon$ é **adimensional** (mm/mm). Já $\gamma$ mede a **distorção** angular causada pelo cisalhamento.`,
        },
        {
          type: "formula",
          title: "Lei de Hooke e constantes elásticas",
          text: r`$$\sigma=E\,\varepsilon,\qquad \tau=G\,\gamma,\qquad G=\frac{E}{2(1+\nu)}.$$`,
        },
        {
          type: "text",
          text: r`Na região elástica (pequenas deformações), tensão e deformação são proporcionais. O **módulo de elasticidade** $E$ (módulo de Young) mede a rigidez à tração/compressão — quanto maior $E$, menos o material estica para a mesma tensão (aço: $E\approx 200$ GPa; alumínio: $E\approx 70$ GPa). Já $G$ é o **módulo de cisalhamento**, ligado a $E$ pelo coeficiente de Poisson $\nu$.`,
        },
        {
          type: "intuition",
          title: "O efeito Poisson: esticar afina, comprimir engrossa",
          text: r`Pegue um elástico e puxe: além de ficar mais comprido, ele fica visivelmente mais fino. Se você apertar uma borracha, ela "esparrama" para os lados. Esse acoplamento lateral é quantificado pelo **coeficiente de Poisson** $\nu$ (entre $0$ e $0{,}5$; no aço vale cerca de $0{,}3$).`,
        },
        {
          type: "formula",
          title: "Deformação transversal",
          text: r`$$\varepsilon_{trans}=-\nu\,\varepsilon_{long},$$ onde o sinal negativo indica que uma tração longitudinal ($\varepsilon_{long}>0$) provoca **contração** transversal ($\varepsilon_{trans}<0$), reduzindo a largura ou o diâmetro em $\Delta d = \varepsilon_{trans}\,d$.`,
        },
        {
          type: "warning",
          text: r`Atenção redobrada com $E$ e $G$: os enunciados quase sempre dão $E = 200$ GPa, mas você precisa de MPa para combinar com $\sigma$. Converta antes: $200\text{ GPa} = 200\,000\text{ MPa}$. Esquecer esses três zeros é o erro de unidade mais comum da prova.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Deformação, tensão e variação de diâmetro",
          open: true,
          statement: r`Uma barra cilíndrica de aço ($E=200$ GPa, $\nu=0{,}3$) com comprimento $L=1{,}5$ m e diâmetro $d=20$ mm sofre um alongamento axial $\delta=1{,}2$ mm sob tração. Calcule $\varepsilon_{long}$, a tensão normal $\sigma$, a carga $N$ aplicada e a variação do diâmetro $\Delta d$.`,
          understand: r`Primeiro achamos a deformação longitudinal $\varepsilon_{long}$ com $\delta$ e $L$ na mesma unidade. Daí tiramos a tensão pela Lei de Hooke, a força pela área e o afinamento lateral pelo coeficiente de Poisson.`,
          steps: [
            r`**Calcule $\varepsilon_{long}$** (tudo em mm, com $L=1500$ mm): $$\varepsilon_{long} = \frac{\delta}{L} = \frac{1{,}2}{1500} = 8\times 10^{-4}.$$`,
            r`**Aplique a Lei de Hooke** (usando $E = 200\,000$ MPa): $$\sigma = E\,\varepsilon_{long} = 200\,000\cdot 8\times 10^{-4} = 160\text{ MPa}.$$`,
            r`**Ache a carga $N$** com a área $A = \frac{\pi\cdot 20^2}{4} = 100\pi \approx 314{,}16\text{ mm}^2$: $$N = \sigma\,A = 160\cdot 314{,}16 \approx 50\,265\text{ N} \approx 50{,}3\text{ kN}.$$`,
            r`**Calcule a contração lateral** com Poisson: $$\varepsilon_{trans} = -\nu\,\varepsilon_{long} = -0{,}3\cdot 8\times 10^{-4} = -2{,}4\times 10^{-4},$$ $$\Delta d = \varepsilon_{trans}\cdot d = -2{,}4\times 10^{-4}\cdot 20 = -0{,}0048\text{ mm}.$$`,
          ],
          answer: r`$\varepsilon_{long}=8\times 10^{-4}$, $\sigma=160$ MPa, $N\approx 50{,}3$ kN e $\Delta d=-0{,}0048$ mm`,
          takeaway: r`Repare na ordem das escalas: o alongamento foi de $1{,}2$ mm, enquanto o diâmetro encolheu apenas $0{,}0048$ mm — bem pequeno, mas real!`,
        },
        {
          type: "checkpoint",
          question: r`Uma barra é comprimida longitudinalmente, sofrendo $\varepsilon_{long} = -0{,}002$. Se $\nu = 0{,}3$, o que acontece com sua largura (deformação transversal $\varepsilon_{trans}$)?`,
          options: [
            {
              label: r`$\varepsilon_{trans} = -0{,}0006$ (afina)`,
              feedback: r`Faltou o sinal negativo da fórmula $\varepsilon_{trans} = -\nu\,\varepsilon_{long}$. Como $\varepsilon_{long}$ já é negativo (compressão), o produto com $-\nu$ fica positivo!`,
            },
            {
              label: r`$\varepsilon_{trans} = +0{,}0006$ (engrossa)`,
              correct: true,
              feedback: r`Exato! $\varepsilon_{trans} = -0{,}3\cdot(-0{,}002) = +0{,}0006$: ao comprimir no comprimento, a barra expande para os lados.`,
            },
          ],
        },
      ],
    },
    {
      id: "diagrama",
      title: "Diagrama tensão-deformação",
      blocks: [
        {
          type: "text",
          text: r`Como sabemos valores como $E$ e $\sigma_{esc}$ na prática? Levamos um corpo de prova do material para uma máquina de ensaio de tração, vamos puxando até ele arrebentar e desenhamos o gráfico de $\sigma$ em função de $\varepsilon$. Cada trecho dessa curva conta uma etapa do comportamento do material:`,
        },
        {
          type: "list",
          items: [
            r`**Região elástica:** uma reta inicial de inclinação $E$ até o limite de proporcionalidade. Se você soltar a carga aqui, a peça volta exatamente ao tamanho original (como uma mola).`,
            r`**Escoamento:** a partir de $\sigma_{esc}$, o material começa a deformar bastante quase sem aumento de força. Daqui em diante surge **deformação permanente** (plástica).`,
            r`**Endurecimento (encruamento):** a curva volta a subir até atingir o ponto mais alto do gráfico, a **tensão última** (ou limite de resistência) $\sigma_u$.`,
            r`**Estricção e ruptura:** a peça começa a afinar visivelmente num ponto específico ("pescoço") e logo em seguida se rompe.`,
          ],
        },
        {
          type: "compare",
          title: "Material dúctil vs. Material frágil",
          left: {
            label: "Dúctil (aço, alumínio, cobre)",
            tone: "good",
            items: [
              r`Deforma muito antes de quebrar (avisa antes de cair!).`,
              r`Tem região plástica longa e escoamento bem definido.`,
              r`Dimensionado pela **tensão de escoamento** ($\sigma_{esc}$).`,
            ],
          },
          right: {
            label: "Frágil (ferro fundido, vidro, concreto)",
            tone: "neutral",
            items: [
              r`Rompe quase sem deformação plástica prévia (quebra de repente).`,
              r`Não apresenta escoamento claro.`,
              r`Dimensionado diretamente pela **tensão última** ($\sigma_u$).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Resiliência e tenacidade (energia por volume)",
          text: r`$$u_r=\frac{\sigma_{esc}^2}{2E}\quad\text{(módulo de resiliência)},\qquad u_t=\int_0^{\varepsilon_f}\sigma\,d\varepsilon\quad\text{(tenacidade)}.$$`,
        },
        {
          type: "text",
          text: r`Geometricamente, a **resiliência** é a área do triângulo sob a parte elástica da curva (ou $u=\frac{\sigma^2}{2E}$ até um nível elástico $\sigma$): ela mede quanta energia por volume o material consegue absorver e devolver sem deformação permanente. Já a **tenacidade** é a área **total** sob a curva até a ruptura — mede quanta energia o material absorve antes de quebrar (materiais dúcteis são muito mais tenazes que os frágeis).`,
        },
        {
          type: "warning",
          text: r`O que acontece se você passar do escoamento e depois **descarregar** a barra? Ela não volta pela mesma curva nem volta ao zero: o retorno ocorre numa reta **paralela à reta elástica inicial** (inclinação $E$), deixando uma deformação plástica permanente no eixo horizontal.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Força de $10$ kN numa área de $100$ mm². Tensão?`, r`N/mm² = MPa.`, [r`$\frac{10\,000}{100}$.`], r`$100$ MPa`),
      ex(r`Barra de $2$ m alonga $1$ mm. Deformação?`, r`$\frac{\delta}{L}$ nas mesmas unidades.`, [r`$\frac{1}{2000}$.`], r`$5\times10^{-4}$`),
      ex(r`Aço ($E=200$ GPa) com $\varepsilon=0{,}001$. Tensão?`, r`$\sigma=E\varepsilon$.`, [r`$200\,000\cdot0{,}001$ MPa.`], r`$200$ MPa`),
      ex(r`$\sigma_{esc}=250$ MPa e $FS=2$. Tensão admissível?`, r`Divida.`, [r`$\frac{250}{2}$.`], r`$125$ MPa`),
      ex(r`Diferencie tensão normal e de cisalhamento.`, r`Direção da força em relação à área.`, [r`Normal: força perpendicular à seção. Cisalhamento: força paralela.`], r`Perpendicular x paralela à seção`),
    ],
    [
      ex(r`Parafuso de $10$ mm em cisalhamento simples com $V=10$ kN. $\tau$?`, r`$A=\frac{\pi d^2}{4}$.`, [r`$A\approx78{,}5$ mm²; $\frac{10\,000}{78{,}5}$.`], r`$\approx127$ MPa`),
      ex(r`$\varepsilon_{long}=0{,}001$ e $\nu=0{,}3$. Deformação transversal?`, r`$-\nu\varepsilon$.`, [r`$-0{,}3\cdot0{,}001$.`], r`$-3\times10^{-4}$`),
      ex(r`$G$ para $E=200$ GPa e $\nu=0{,}25$.`, r`$\frac{E}{2(1+\nu)}$.`, [r`$\frac{200}{2{,}5}$.`], r`$80$ GPa`),
      ex(r`Diâmetro mínimo de uma barra com $50$ kN e $\sigma_{adm}=100$ MPa.`, r`$A=\frac{N}{\sigma}$.`, [r`$A=500$ mm²; $d=\sqrt{\frac{4\cdot500}{\pi}}$.`], r`$\approx25{,}2$ mm`),
      ex(r`Mesmo parafuso em cisalhamento duplo: o que muda?`, r`Duas seções resistem.`, [r`$\tau=\frac{V}{2A}$.`], r`A tensão cai à metade`),
    ],
    [
      ex(r`Barra de $d=20$ mm com $\varepsilon_{long}=0{,}0015$ e $\nu=0{,}3$. Variação do diâmetro?`, r`$\Delta d=\varepsilon_{trans}d$.`, [r`$-0{,}3\cdot0{,}0015\cdot20$.`], r`$-0{,}009$ mm`),
      ex(r`Pino de $10$ mm numa chapa de $8$ mm com $12$ kN. Tensão de esmagamento?`, r`$\frac{P}{dt}$.`, [r`$\frac{12\,000}{80}$.`], r`$150$ MPa`),
      ex(r`Módulo de resiliência com $\sigma=200$ MPa e $E=200$ GPa.`, r`$\frac{\sigma^2}{2E}$.`, [r`$\frac{40\,000}{400\,000}$ MPa.`], r`$0{,}1$ MJ/m³`),
      ex(r`Distorção de $0{,}002$ rad com $G=80$ GPa. Tensão de cisalhamento?`, r`$\tau=G\gamma$.`, [r`$80\,000\cdot0{,}002$.`], r`$160$ MPa`),
      ex(r`Cite as regiões do diagrama tensão-deformação do aço.`, r`Do início à ruptura.`, [r`Elástica, escoamento, endurecimento, estricção.`], r`Elástica, escoamento, endurecimento e estricção`),
    ],
    [
      ex(r`Barra com $\sigma=100$ MPa axial. Tensões num plano a $45^\circ$?`, r`$\sigma_\theta=\sigma\cos^2\theta$, $\tau_\theta=\sigma\sin\theta\cos\theta$.`, [r`$100\cdot0{,}5$ e $100\cdot0{,}5$.`], r`$\sigma=50$ MPa e $\tau=50$ MPa`),
      ex(r`Qual a maior tensão de cisalhamento numa barra tracionada com $\sigma$?`, r`Ocorre a $45^\circ$.`, [r`$\tau_{max}=\frac{\sigma}{2}$.`], r`$\sigma/2$, em planos a $45^\circ$`),
      ex(r`Variação relativa de volume com $\varepsilon=0{,}001$ e $\nu=0{,}3$ (tração simples).`, r`$\varepsilon_V=\varepsilon(1-2\nu)$.`, [r`$0{,}001\cdot0{,}4$.`], r`$4\times10^{-4}$`),
      ex(r`O que significa deformação permanente após o escoamento?`, r`Descarga.`, [r`Ao retirar a carga, a barra volta paralela à reta elástica e não ao zero.`], r`Sobra deformação plástica`),
      ex(r`O que representa a área total sob a curva tensão-deformação?`, r`Energia até romper.`, [r`Energia absorvida por volume até a ruptura.`], r`A tenacidade`),
    ],
  ],
  moreTopics: [],
};

export const cargasAxiais: Lesson = {
  slug: "cargas-axiais",
  title: "Cargas Axiais",
  summary: "Alongamento de barras, efeitos térmicos e barras estaticamente indeterminadas.",
  goals: [
    "Calcular alongamentos com δ = NL/(EA), inclusive por trechos",
    "Calcular deformações e tensões térmicas",
    "Resolver barras hiperestáticas com compatibilidade",
    "Usar concentração de tensões e energia de deformação",
  ],
  sections: [
    {
      id: "alongamento",
      title: "Alongamento axial",
      blocks: [
        {
          type: "text",
          text: r`Quando um tirante de ponte ou um pilar de edifício recebe cargas ao longo do seu eixo, quanto ele estica ou encurta? Para descobrir, não precisamos de nenhuma lei física nova — basta juntar as três relações da aula passada.`,
        },
        {
          type: "intuition",
          title: "De onde sai a fórmula (não é mágica, é só Hooke!)",
          text: r`Pegue a Lei de Hooke $\sigma = E\varepsilon$, substitua $\sigma = \dfrac{N}{A}$ e $\varepsilon = \dfrac{\delta}{L}$: $$\frac{N}{A} = E\,\frac{\delta}{L} \implies \delta = \frac{NL}{EA}.$$ Pronto! Quanto maior a força $N$ ou o comprimento $L$, mais a barra estica; quanto maior a área $A$ ou a rigidez do material $E$, menos ela estica.`,
        },
        {
          type: "formula",
          title: "Alongamento axial e rigidez",
          text: r`$$\delta=\frac{NL}{EA},\qquad \delta_{\text{trechos}}=\sum_i \frac{N_i L_i}{E_i A_i},\qquad k=\frac{EA}{L}.$$`,
        },
        {
          type: "text",
          text: r`Se a barra muda de área, material ou força interna ao longo do comprimento, você **divide em trechos** onde $N_i$, $E_i$ e $A_i$ sejam constantes e soma algebricamente cada $\delta_i$ (se a força ou a área variarem de forma contínua, como num cone ou sob o peso próprio, a soma vira integral: $\delta=\int_0^L\frac{N(x)}{E(x)A(x)}\,dx$). O termo $k=\frac{EA}{L}$ é a **rigidez axial** da barra — exatamente como a constante de uma mola ($N = k\delta$).`,
        },
        {
          type: "recipe",
          title: "Como calcular o alongamento em barras com vários trechos",
          steps: [
            r`**Divida a barra** nos pontos onde muda a área $A$, o material $E$ ou onde há uma força externa aplicada.`,
            r`**Corte cada trecho** por dentro e faça o equilíbrio de **apenas um dos lados** do corte (escolha o lado da ponta livre para não precisar nem achar a reação no apoio!).`,
            r`**Respeite os sinais:** força saindo da seção = **tração** ($N_i > 0$, alonga); força entrando na seção = **compressão** ($N_i < 0$, encurta).`,
            r`**Converta tudo para N e mm** (com $E$ em MPa = N/mm²), calcule cada $\delta_i = \dfrac{N_i L_i}{E_i A_i}$ com seu sinal e some tudo.`,
          ],
        },
        {
          type: "text",
          text: r`**Princípio de Saint-Venant:** a fórmula $\sigma = N/A$ assume que a tensão se espalha igualmente por toda a seção. Bem em cima do ponto onde um parafuso ou pino aplica a carga, as tensões ficam concentradas localmente; mas, a uma distância da ordem da largura da barra, a distribuição já fica uniforme.`,
        },
        {
          type: "formula",
          title: "Concentração de tensões e energia de deformação",
          text: r`$$\sigma_{max}=K\,\sigma_{med},\qquad U=\frac{N^2L}{2EA}=\frac{N\delta}{2}.$$ Em furos, rasgos ou mudanças bruscas de diâmetro, o fator geométrico $K>1$ multiplica a tensão média da seção reduzida. Já $U$ é a energia elástica armazenada na barra (área do triângulo força $\times$ deslocamento).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Barra escalonada com duas cargas",
          open: true,
          statement: r`Uma barra vertical de aço ($E=200$ GPa) está engastada no teto e tem dois trechos: o superior (1) com $L_1=1{,}0$ m e $A_1=400$ mm², e o inferior (2) com $L_2=0{,}8$ m e $A_2=200$ mm². Uma carga de $20$ kN puxa para baixo na emenda entre os trechos e outra de $10$ kN puxa para baixo na ponta livre. Qual é o deslocamento total da ponta livre?`,
          understand: r`O erro clássico aqui é achar que no trecho superior passa só $20$ kN. Na verdade, o trecho superior segura tanto a carga da emenda quanto a carga da ponta! Cortando a barra de baixo para cima (olhando sempre o pedaço abaixo do corte), achamos $N_2$ e $N_1$ sem nem precisar da reação no teto.`,
          steps: [
            r`**Força normal no trecho inferior (2):** cortando no meio do trecho 2 e equilibrando a ponta de baixo, só há a carga de $10$ kN puxando para baixo, logo $N_2 = +10\,000\text{ N}$ (tração).`,
            r`**Força normal no trecho superior (1):** cortando no meio do trecho 1 e equilibrando tudo o que está abaixo do corte, atuam $20$ kN na emenda e $10$ kN na ponta: $$N_1 = +20\,000 + 10\,000 = +30\,000\text{ N}\ \text{(tração)}.$$`,
            r`**Calcule o alongamento de cada trecho** (usando $E = 200\,000$ MPa, $L_1 = 1000$ mm e $L_2 = 800$ mm): $$\delta_1 = \frac{30\,000\cdot 1000}{200\,000\cdot 400} = 0{,}375\text{ mm},\qquad \delta_2 = \frac{10\,000\cdot 800}{200\,000\cdot 200} = 0{,}200\text{ mm}.$$`,
            r`**Some os dois trechos:** $$\delta_{total} = \delta_1 + \delta_2 = 0{,}375 + 0{,}200 = 0{,}575\text{ mm}.$$`,
          ],
          answer: r`$\delta_{total} = 0{,}575$ mm (para baixo)`,
          pitfalls: [
            r`Usar $N_1 = 20$ kN esquecendo que a força da ponta de $10$ kN também precisa subir até o teto pelo trecho 1.`,
          ],
          takeaway: r`Sempre faça o corte imaginário no meio do trecho e some **todas** as forças que estão de um mesmo lado do corte.`,
        },
        {
          type: "checkpoint",
          question: r`Na mesma barra vertical do exemplo, se a força na emenda continuasse puxando $20$ kN para baixo, mas a força na ponta livre fosse de $10$ kN **empurrando para cima**, qual seria a força normal $N_1$ no trecho superior?`,
          options: [
            {
              label: r`$30$ kN de tração`,
              feedback: r`Agora as duas forças apontam em sentidos opostos! Fazendo o equilíbrio abaixo do corte no trecho 1, uma ajuda a cancelar parte da outra.`,
            },
            {
              label: r`$10$ kN de tração`,
              correct: true,
              feedback: r`Perfeito! $20$ kN para baixo com $10$ kN para cima dão resultante de $10$ kN para baixo puxando o trecho superior (tração).`,
            },
            {
              label: r`$10$ kN de compressão`,
              feedback: r`Como $20$ kN para baixo vence $10$ kN para cima, a resultante abaixo do corte puxa para baixo, esticando o trecho superior (tração, e não compressão).`,
            },
          ],
        },
      ],
    },
    {
      id: "termica",
      title: "Efeitos térmicos",
      blocks: [
        {
          type: "text",
          text: r`Quando a temperatura muda em $\Delta T = T_f - T_0$, os materiais dilatam (se aquecem) ou contraem (se esfriam). Mas atenção à diferença fundamental: **variação de temperatura só gera tensão se a barra estiver impedida de deformar**.`,
        },
        {
          type: "formula",
          title: "Dilatação térmica livre",
          text: r`$$\delta_T=\alpha\,\Delta T\,L,\qquad \varepsilon_T=\alpha\,\Delta T,$$ onde $\alpha$ é o coeficiente de dilatação térmica linear (para o aço, $\alpha\approx 12\times 10^{-6}\text{ }^\circ\text{C}^{-1}$). Se a barra estiver livre para expandir, a tensão é **zero** ($\sigma = 0$).`,
        },
        {
          type: "intuition",
          title: "Pense em dois tempos quando a barra está presa",
          text: r`Imagine uma barra encostada entre duas paredes rígidas quando é aquecida. Como calcular a compressão que aparece? Solte mentalmente uma parede: a barra gostaria de crescer $\delta_T = \alpha\Delta T L$. Agora empurre a barra de volta esse mesmo $\delta_T$ até ela caber de novo entre as paredes! Essa força de empurrão é exatamente a força normal térmica.`,
        },
        {
          type: "compare",
          title: "Barra livre vs. Barra presa entre paredes rígidas",
          left: {
            label: "Livre ou com folga suficiente",
            tone: "good",
            items: [
              r`Sem apoio bloqueando, ou quando $\alpha\Delta T L \le g$ (folga $g$).`,
              r`A barra estica livremente e **não gera tensão nenhuma** ($\sigma = 0$).`,
            ],
          },
          right: {
            label: "Presa sem folga (ou passa da folga $g$)",
            tone: "bad",
            items: [
              r`Sem folga: toda a dilatação é impedida, gerando compressão $\sigma = E\alpha\Delta T$ (repare que não depende do comprimento $L$!).`,
              r`Com folga $g$: fecha a folga sem força; só a sobra $\delta_{imp} = \alpha\Delta T L - g$ gera tensão $\sigma = \dfrac{E(\alpha\Delta T L - g)}{L}$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Aquecimento com folga inicial",
          open: true,
          statement: r`Uma barra de aço ($E=200$ GPa, $\alpha=12\times 10^{-6}\text{ }^\circ\text{C}^{-1}$) de comprimento $L=1{,}2$ m tem uma folga $g=0{,}36$ mm até uma parede rígida. A temperatura sobe de $20^\circ\text{C}$ para $70^\circ\text{C}$. Qual a tensão final na barra?`,
          understand: r`Primeiro verificamos quanto a barra dilataria se estivesse totalmente livre. Só se essa dilatação livre for **maior** que a folga $g$ é que a barra encosta na parede e começa a ser comprimida.`,
          steps: [
            r`**Calcule a variação de temperatura:** $\Delta T = 70 - 20 = 50^\circ\text{C}$.`,
            r`**Calcule a dilatação térmica livre** (com $L = 1200$ mm): $$\delta_T = \alpha\,\Delta T\,L = 12\times 10^{-6}\cdot 50\cdot 1200 = 0{,}72\text{ mm}.$$`,
            r`**Desconte a folga:** como $\delta_T = 0{,}72\text{ mm} > g = 0{,}36\text{ mm}$, a barra fecha a folga e fica impedida de expandir: $$\delta_{imp} = \delta_T - g = 0{,}72 - 0{,}36 = 0{,}36\text{ mm}.$$`,
            r`**Converta o encurtamento impedido em tensão de compressão** ($E = 200\,000$ MPa): $$\sigma = E\,\frac{\delta_{imp}}{L} = 200\,000\cdot\frac{0{,}36}{1200} = 60\text{ MPa (compressão)}.$$`,
          ],
          answer: r`$60$ MPa de compressão`,
          pitfalls: [
            r`Aplicar direto $\sigma = E\alpha\Delta T$ ignorando a folga $g$ (daria o dobro: $120$ MPa).`,
            r`Esquecer de verificar se $\delta_T > g$: se o aquecimento fosse menor e $\delta_T \le g$, a tensão seria zero!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se uma barra de aço presa perfeitamente entre duas paredes rígidas (sem folga) for **resfriada** em $30^\circ\text{C}$, o que acontece com ela?`,
          options: [
            {
              label: r`Fica comprimida, porque o aço sempre gera compressão por temperatura`,
              feedback: r`Ao resfriar, a barra tenta encolher! Como as paredes a seguram no lugar e não a deixam encurtar, elas acabam **puxando** a barra.`,
            },
            {
              label: r`Fica tracionada com $\sigma = E\alpha|\Delta T|$`,
              correct: true,
              feedback: r`Exato! Como ela tenta encurtar e os engastes impedem, surge tração para manter o comprimento fixo.`,
            },
          ],
        },
      ],
    },
    {
      id: "hiperestaticas",
      title: "Barras estaticamente indeterminadas",
      blocks: [
        {
          type: "text",
          text: r`Quando uma barra está presa nas duas pontas ou sustentada por vários cabos ao mesmo tempo, as equações da estática ($\sum F=0$, $\sum M=0$) dão **menos equações do que reações desconhecidas**. Chamamos esses problemas de **hiperestáticos** (ou estaticamente indeterminados). Para resolvê-los, precisamos olhar para a **geometria da deformação**.`,
        },
        {
          type: "recipe",
          title: "Método da compatibilidade em 4 passos",
          steps: [
            r`**Equilíbrio:** desenhe o diagrama de corpo livre e escreva $\sum F = 0$ (e $\sum M = 0$, se houver barra rígida girando).`,
            r`**Compatibilidade geométrica:** escreva uma equação ligando as deformações $\delta_i$ dos trechos (ex.: entre dois engastes fixos, $\delta_{total} = 0$; em barras paralelas ligadas a um bloco rígido, $\delta_1 = \delta_2$).`,
            r`**Lei constitutiva:** troque cada $\delta_i$ por $\dfrac{N_i L_i}{E_i A_i}$ (somando $+\alpha\Delta T L_i$ se houver mudança de temperatura).`,
            r`**Resolva o sistema:** agora você tem o mesmo número de equações e incógnitas!`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Barra bi-engastada com carga intermediária",
          open: true,
          statement: r`Uma barra prismática de comprimento $L$, área $A$ e módulo $E$ está engastada nas duas extremidades ($A$ e $B$) e recebe uma carga axial $P$ (apontando para a direita) aplicada no ponto $C$, a uma distância $a$ de $A$ e $b=L-a$ de $B$. Determine as reações $R_A$ e $R_B$.`,
          understand: r`Só na horizontal temos uma equação de equilíbrio ($\sum F_x = 0$) para duas reações ($R_A$ e $R_B$, ambas apontando para a esquerda para segurar $P$). A segunda equação vem do fato de as paredes não se moverem: o que o trecho esquerdo $AC$ alonga precisa ser exatamente igual ao que o trecho direito $CB$ encurta.`,
          steps: [
            r`**Equação de equilíbrio:** $$R_A + R_B = P.$$`,
            r`**Forças internas em cada trecho:** cortando $AC$ e olhando para a esquerda, o trecho está puxado por $R_A$ ($N_{AC} = +R_A$, tração). Cortando $CB$ e olhando para a direita, o trecho está empurrado por $R_B$ ($N_{CB} = -R_B$, compressão).`,
            r`**Compatibilidade entre paredes fixas:** a soma dos deslocamentos vale zero ($\delta_{AC} + \delta_{CB} = 0$): $$\frac{R_A\,a}{EA} - \frac{R_B\,b}{EA} = 0 \implies R_A\,a = R_B\,b.$$`,
            r`**Resolva o sistema:** substituindo $R_B = R_A\,\dfrac{a}{b}$ na equação de equilíbrio (e lembrando que $a+b=L$): $$R_A\left(1 + \frac{a}{b}\right) = P \implies R_A\,\frac{b+a}{b} = P \implies R_A = \frac{Pb}{L},\qquad R_B = \frac{Pa}{L}.$$`,
          ],
          answer: r`$R_A=\dfrac{Pb}{L}$ e $R_B=\dfrac{Pa}{L}$`,
          pitfalls: [
            r`Trocar $a$ por $b$ na hora de escrever a resposta pronta: pense na física! Se a carga $P$ está bem perto de $A$ ($a$ pequeno e $b$ grande), o lado $A$ é mais curto e mais rígido, então **$R_A$ fica com a maior fatia da força** (por isso $R_A$ leva $b$ no numerador).`,
          ],
          takeaway: r`Em barras hiperestáticas, o trecho mais rígido ($k = EA/L$ maior) sempre absorve a maior fração da carga!`,
        },
        {
          type: "intuition",
          title: "Barras em paralelo e vigas rígidas articuladas",
          text: r`Dois casos aparecem direto em prova: (1) **Barras em paralelo** que esticam o mesmo $\delta$ dividem a carga total na proporção direta de suas rigidezes $k_i = \frac{E_i A_i}{L_i}$ (se tiverem o mesmo comprimento $L$, dividem proporcionalmente a $E_i A_i$). (2) Quando cabos seguram uma **viga rígida articulada**, a viga gira em torno do pino formando triângulos semelhantes — então o cabo que está ao dobro da distância do pino sofre o **dobro do alongamento** ($\delta_2 = 2\delta_1$).`,
        },
        {
          type: "checkpoint",
          question: r`Duas barras de mesmo comprimento $L$ sustentam juntas, em paralelo (mesmo alongamento $\delta$), uma carga de $80$ kN. Se a barra 1 tem rigidez $EA_1 = 3\,EA_2$, quanto de carga cada barra suporta?`,
          options: [
            {
              label: r`$40$ kN na barra 1 e $40$ kN na barra 2`,
              feedback: r`Elas só dividiriam meio a meio se tivessem a mesma rigidez $EA$. Como sofrem o mesmo $\delta$, a barra mais rígida precisa de mais força para esticar igual.`,
            },
            {
              label: r`$60$ kN na barra 1 e $20$ kN na barra 2`,
              correct: true,
              feedback: r`Exato! Como $\delta = \frac{N_1 L}{EA_1} = \frac{N_2 L}{EA_2}$, temos $N_1 = 3N_2$. Com $3N_2 + N_2 = 80$, sai $N_2 = 20$ kN e $N_1 = 60$ kN.`,
            },
            {
              label: r`$20$ kN na barra 1 e $60$ kN na barra 2`,
              feedback: r`A proporção é $3:1$, mas quem leva a parte maior é a barra mais rígida (barra 1), não a mais flexível!`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$N=20$ kN, $L=2$ m, $A=200$ mm², $E=200$ GPa. Alongamento?`, r`Tudo em N e mm.`, [r`$\frac{20\,000\cdot2000}{200\cdot200\,000}$.`], r`$1$ mm`),
      ex(r`Trilho de aço de $10$ m aquecido $50$ °C, livre. Dilatação?`, r`$\alpha\Delta TL$.`, [r`$12\times10^{-6}\cdot50\cdot10\,000$ mm.`], r`$6$ mm`),
      ex(r`Rigidez axial de uma barra.`, r`Força por alongamento.`, [r`$k=\frac{EA}{L}$.`], r`$k=EA/L$`),
      ex(r`O que diz o princípio de Saint-Venant?`, r`Longe da carga.`, [r`O efeito localizado da aplicação da carga some a uma distância da ordem da largura da peça.`], r`Longe da carga, a tensão fica uniforme`),
      ex(r`Área $400$ mm² e $\sigma_{adm}=150$ MPa. Carga máxima?`, r`$N=\sigma A$.`, [r`$150\cdot400$ N.`], r`$60$ kN`),
    ],
    [
      ex(r`Trecho 1: $30$ kN, $1$ m, $300$ mm². Trecho 2: $10$ kN, $1$ m, $100$ mm². $E=200$ GPa. Alongamento total?`, r`Some os trechos.`, [r`$\frac{30\,000\cdot1000}{300\cdot200\,000}=0{,}5$ e $\frac{10\,000\cdot1000}{100\cdot200\,000}=0{,}5$.`], r`$1$ mm`),
      ex(r`Barra de aço presa entre paredes e aquecida $40$ °C. Tensão?`, r`$E\alpha\Delta T$.`, [r`$200\,000\cdot12\times10^{-6}\cdot40$.`], r`$96$ MPa de compressão`),
      ex(r`Barra vertical com $20$ kN no meio e $10$ kN na ponta, ambas puxando para baixo. Força normal em cada metade?`, r`Corte e faça equilíbrio abaixo do corte.`, [r`Metade de baixo: $10$ kN. Metade de cima: $30$ kN.`], r`$30$ kN em cima e $10$ kN embaixo (tração)`),
      ex(r`Furo com $K=2$ e tensão média de $50$ MPa. Tensão máxima?`, r`$K\sigma_{med}$.`, [r`$2\cdot50$.`], r`$100$ MPa`),
      ex(r`Energia de deformação de uma barra com $N=20$ kN e $\delta=1$ mm.`, r`$\frac{N\delta}{2}$.`, [r`$\frac{20\,000\cdot1}{2}$ N·mm.`], r`$10$ J`),
    ],
    [
      ex(r`Barra bi-engastada de $3$ m com $30$ kN a $1$ m de $A$. Reações?`, r`$R_A=\frac{Pb}{L}$.`, [r`$R_A=\frac{30\cdot2}{3}$; $R_B=\frac{30\cdot1}{3}$.`], r`$R_A=20$ kN, $R_B=10$ kN`),
      ex(r`Duas barras em paralelo com $EA_1=2EA_2$ sustentam $90$ kN. Quanto cada uma leva?`, r`Mesmo alongamento.`, [r`Força proporcional a $EA$: $2:1$.`], r`$60$ kN e $30$ kN`),
      ex(r`Barra de aço de $1$ m com folga de $0{,}3$ mm até a parede. Que aquecimento fecha a folga?`, r`$\alpha\Delta TL=g$.`, [r`$\Delta T=\frac{0{,}3}{12\times10^{-6}\cdot1000}$.`], r`$25$ °C`),
      ex(r`Por que barras hiperestáticas precisam de equações de compatibilidade?`, r`Conte incógnitas.`, [r`O equilíbrio dá menos equações do que reações desconhecidas.`], r`Faltam equações de equilíbrio`),
      ex(r`Alongamento de uma barra pendurada sob o próprio peso.`, r`$N$ cresce linearmente até o topo.`, [r`$\delta=\int_0^L\frac{\rho gAx}{EA}dx$.`], r`$\delta=\frac{\rho gL^2}{2E}$`),
    ],
    [
      ex(r`Barra de aço de $1$ m com folga de $0{,}2$ mm, aquecida $40$ °C. Tensão?`, r`Dilatação livre $0{,}48$ mm.`, [r`Impedidos $0{,}28$ mm; $\sigma=\frac{200\,000\cdot0{,}28}{1000}$.`], r`$56$ MPa de compressão`),
      ex(r`Barra rígida articulada em $O$, presa por dois cabos iguais a $1$ m e $2$ m de $O$, com $30$ kN a $2$ m. Forças nos cabos?`, r`O cabo mais longe alonga o dobro.`, [r`$F_2=2F_1$ e $F_1\cdot1+F_2\cdot2=60$.`, r`$5F_1=60$.`], r`$F_1=12$ kN e $F_2=24$ kN`),
      ex(r`Tensão máxima numa barra de aço de $100$ m pendurada ($\rho=7850$ kg/m³, $g=9{,}8$).`, r`No topo: $\rho gL$.`, [r`$7850\cdot9{,}8\cdot100$ Pa.`], r`$\approx7{,}7$ MPa`),
      ex(r`Pilar de concreto ($A=10\,000$ mm², $E=25$ GPa) com tubo de aço ($A=1000$ mm², $E=200$ GPa) e $450$ kN. Tensão em cada um?`, r`Rigidezes $EA$: $250$ e $200$ (em MN).`, [r`Aço leva $\frac{200}{450}\cdot450=200$ kN; concreto $250$ kN.`], r`Aço $200$ MPa; concreto $25$ MPa`),
      ex(r`Na barra bi-engastada com carga $P$ no ponto $C$, como achar o deslocamento de $C$?`, r`Pelo trecho $AC$.`, [r`$\delta_C=\frac{R_Aa}{EA}=\frac{Pab}{EAL}$.`], r`$\delta_C=\frac{Pab}{EAL}$`),
    ],
  ],
  moreTopics: [],
};

export const torcao: Lesson = {
  slug: "torcao",
  title: "Torção",
  summary: "Eixos circulares: tensão de cisalhamento, ângulo de torção, potência e eixos hiperestáticos.",
  goals: [
    "Calcular a tensão de cisalhamento em eixos maciços e vazados",
    "Calcular o ângulo de torção",
    "Relacionar torque, potência e rotação",
    "Resolver eixos bi-engastados e tubos de parede fina",
  ],
  sections: [
    {
      id: "tensao",
      title: "Tensão de cisalhamento na torção",
      blocks: [
        {
          type: "text",
          text: r`Eixos de motores, transmissões de carros, brocas e chaves de fenda transmitem giro sob a ação de um **torque** (momento torsor) $T$. Diferente da carga axial, que puxa a seção, o torque faz uma fatia do eixo tentar **escorregar em rotação** sobre a fatia vizinha — gerando tensões de cisalhamento $\tau$ no plano da seção.`,
        },
        {
          type: "intuition",
          title: "Por que a tensão é zero no centro e máxima na casca?",
          text: r`Imagine torcer um cilindro de borracha com uma grade desenhada por fora: as seções circulares giram como discos rígidos. Um ponto bem no eixo central não sai do lugar ($\gamma = 0$), enquanto um ponto na superfície externa percorre o maior arco possível ($\gamma_{max}$). Pela Lei de Hooke ($\tau = G\gamma$), a tensão de cisalhamento cresce **em linha reta** do centro até a superfície!`,
        },
        {
          type: "formula",
          title: "Fórmula da torção",
          text: r`$$\tau=\frac{T\rho}{J},\qquad\tau_{max}=\frac{Tc}{J}.$$ Aqui, $T$ é o torque interno na seção, $\rho$ é a distância radial do centro até o ponto desejado ($0\le\rho\le c$), $c$ é o raio externo do eixo e $J$ é o **momento polar de inércia** da seção.`,
        },
        {
          type: "formula",
          title: "Momento polar de inércia (J)",
          text: r`$$\text{Eixo maciço: }\ J=\frac{\pi c^4}{2}=\frac{\pi d^4}{32}\quad\Longrightarrow\quad \tau_{max}=\frac{16T}{\pi d^3}.$$ $$\text{Eixo vazado (tubo): }\ J=\frac{\pi(c_e^4-c_i^4)}{2}=\frac{\pi(d_e^4-d_i^4)}{32}.$$`,
        },
        {
          type: "compare",
          title: "Eixo maciço vs. Eixo vazado (tubo)",
          left: {
            label: "Eixo maciço",
            tone: "neutral",
            items: [
              r`Mais simples de fabricar e tem menor diâmetro externo para o mesmo $J$.`,
              r`Porém, o material perto do centro ($\rho\approx 0$) tem tensão quase nula — fica ali só fazendo peso.`,
            ],
          },
          right: {
            label: "Eixo vazado",
            tone: "good",
            items: [
              r`Retira o miolo pouco solicitado, economizando muito peso ($A\propto r^2$) com perda mínima de resistência ($J\propto r^4$).`,
              r`Na face interna ($\rho=c_i$), a tensão não é zero: vale $\tau_{min} = \dfrac{c_i}{c_e}\,\tau_{max}$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Armadilha clássica no eixo vazado: na fórmula de $J$, é a **diferença das quartas potências** ($c_e^4 - c_i^4$), e **NUNCA** $(c_e - c_i)^4$! Além disso, confira sempre se você está usando raio ($c^4/2$) ou diâmetro ($d^4/32$).`,
        },
        {
          type: "text",
          text: r`**Como rompem os materiais na torção?** Um estado de cisalhamento puro equivale a tração e compressão inclinadas a $45^\circ$. Por isso, materiais **dúcteis** (aço) falham por cisalhamento num plano reto perpendicular ao eixo, enquanto materiais **frágeis** (giz, ferro fundido) rompem por tração ao longo de uma superfície em **hélice a $45^\circ$**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Tensões em um eixo tubular",
          open: true,
          statement: r`Um eixo circular vazado com diâmetro externo $d_e=60$ mm e diâmetro interno $d_i=40$ mm transmite um torque constante $T=2$ kN·m. Calcule o momento polar de inércia $J$, a tensão máxima $\tau_{max}$ (face externa) e a tensão $\tau_{min}$ (face interna).`,
          understand: r`Como $\tau = T\rho/J$ cresce linearmente com o raio $\rho$, a tensão máxima está no raio externo $c_e=30$ mm e a mínima do tubo está no raio interno $c_i=20$ mm. Basta achar $J$ e manter todas as unidades em N e mm.`,
          steps: [
            r`**Converta os dados para N e mm:** $T = 2\text{ kN}\cdot\text{m} = 2\times 10^6\text{ N}\cdot\text{mm}$, $c_e = \frac{60}{2} = 30\text{ mm}$ e $c_i = \frac{40}{2} = 20\text{ mm}$.`,
            r`**Calcule o momento polar de inércia $J$:** $$J = \frac{\pi(c_e^4 - c_i^4)}{2} = \frac{\pi(30^4 - 20^4)}{2} = \frac{\pi(810\,000 - 160\,000)}{2} = 325\,000\pi \approx 1{,}021\times 10^6\text{ mm}^4.$$`,
            r`**Calcule $\tau_{max}$ na superfície externa ($\rho = c_e = 30$ mm):** $$\tau_{max} = \frac{T\,c_e}{J} = \frac{2\times 10^6 \cdot 30}{1{,}021\times 10^6} \approx 58{,}8\text{ MPa}.$$`,
            r`**Calcule $\tau_{min}$ na parede interna ($\rho = c_i = 20$ mm)** usando a proporcionalidade linear: $$\tau_{min} = \tau_{max}\,\frac{c_i}{c_e} = 58{,}8\cdot\frac{20}{30} \approx 39{,}2\text{ MPa}.$$`,
          ],
          answer: r`$J\approx 1{,}021\times 10^6$ mm⁴, $\tau_{max}\approx 58{,}8$ MPa e $\tau_{min}\approx 39{,}2$ MPa`,
          pitfalls: [
            r`Converter $2\text{ kN}\cdot\text{m}$ multiplicando apenas por $10^3$: lembre que $\text{kN}\to\text{N}$ é $10^3$ e $\text{m}\to\text{mm}$ é mais $10^3$, totalizando $10^6\text{ N}\cdot\text{mm}$!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se você dobrar o diâmetro de um eixo circular maciço mantendo o mesmo torque $T$, o que acontece com a tensão máxima $\tau_{max}$?`,
          options: [
            {
              label: r`Cai pela metade ($\frac{1}{2}$)`,
              feedback: r`Isso valeria se $\tau_{max}$ dependesse de $1/d$, mas na torção maciça $\tau_{max} = \frac{16T}{\pi d^3}$ — o diâmetro entra ao **cubo**!`,
            },
            {
              label: r`Cai a $\frac{1}{4}$`,
              feedback: r`Quase: $1/4$ acontece na área ($d^2$), mas o momento polar $J$ cresce com $d^4$ e o raio $c$ cresce com $d$, deixando $d^3$ no denominador.`,
            },
            {
              label: r`Cai a $\frac{1}{8}$`,
              correct: true,
              feedback: r`Exato! Como $\tau_{max} = \frac{16T}{\pi d^3}$, dobrar o diâmetro multiplica o denominador por $2^3 = 8$, reduzindo a tensão a um oitavo!`,
            },
          ],
        },
      ],
    },
    {
      id: "angulo",
      title: "Ângulo de torção e potência",
      blocks: [
        {
          type: "text",
          text: r`Em muitos projetos, um eixo não falha por quebrar ($\tau_{max} \le \tau_{adm}$), mas por **torcer demais** e desalinhar engrenagens ou gerar vibração. Por isso precisamos controlar o quanto uma ponta gira em relação à outra: o **ângulo de torção** $\phi$.`,
        },
        {
          type: "formula",
          title: "Ângulo de torção",
          text: r`$$\phi=\frac{TL}{GJ}\ \text{(em radianos)},\qquad \phi_{\text{trechos}}=\sum_i \frac{T_i L_i}{G_i J_i}.$$ Repare na semelhança exata com $\delta = \dfrac{NL}{EA}$: trocou $N\to T$, $E\to G$ e $A\to J$. Na superfície externa, a distorção angular vale $\gamma_{max} = \dfrac{c\,\phi}{L}$.`,
        },
        {
          type: "warning",
          text: r`A fórmula $\phi = \frac{TL}{GJ}$ devolve o resultado sempre em **radianos**, nunca em graus! Se a questão pedir em graus, multiplique no final por $\frac{180^\circ}{\pi}$. E quando houver vários torques aplicados ao longo do eixo, faça o corte em cada trecho (usando a regra da mão direita para os sinais) exatamente como fazemos na barra axial.`,
        },
        {
          type: "formula",
          title: "Potência e rotação em eixos",
          text: r`$$P=T\,\omega,\qquad \omega=2\pi f=\frac{2\pi n}{60},$$ onde $P$ é a potência em watts ($\text{W}=\text{N}\cdot\text{m/s}$), $T$ é o torque em $\text{N}\cdot\text{m}$, $\omega$ é a velocidade angular em $\text{rad/s}$, $f$ é a frequência em $\text{Hz}$ (rotações por segundo) e $n$ é a rotação em $\text{rpm}$.`,
        },
        {
          type: "intuition",
          title: "Por que motores de alta rotação têm torque menor para a mesma potência?",
          text: r`Como $P = T\omega$, uma mesma potência pode ser entregue girando devagar com muita força ($T$ alto, $\omega$ baixo — como na 1ª marcha de um carro) ou girando rápido com menos força ($T$ baixo, $\omega$ alto — como na 5ª marcha). É por isso que redutores de velocidade **multiplicam o torque** na saída!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Da potência do motor ao ângulo de torção",
          open: true,
          statement: r`Um motor elétrico transmite $P=15$ kW a $n=1200$ rpm através de um eixo maciço de aço ($G=80$ GPa) com diâmetro $d=40$ mm e comprimento $L=1{,}5$ m. Determine o torque $T$ no eixo, a tensão máxima $\tau_{max}$ e o ângulo de torção $\phi$ em graus.`,
          understand: r`É uma cadeia de 3 passos clássicos de prova: (1) converter $P$ e $n$ em torque $T$; (2) calcular $J$ do eixo maciço; (3) aplicar $\tau_{max}=Tc/J$ e $\phi=TL/(GJ)$ lembrando de converter $\phi$ de radianos para graus.`,
          steps: [
            r`**Calcule a velocidade angular $\omega$ e o torque $T$:** $$\omega = \frac{2\pi n}{60} = \frac{2\pi\cdot 1200}{60} = 40\pi \approx 125{,}66\text{ rad/s},$$ $$T = \frac{P}{\omega} = \frac{15\,000}{125{,}66} \approx 119{,}4\text{ N}\cdot\text{m} = 119\,400\text{ N}\cdot\text{mm}.$$`,
            r`**Calcule $J$ do eixo maciço** ($c = 20$ mm): $$J = \frac{\pi c^4}{2} = \frac{\pi\cdot 20^4}{2} = 80\,000\pi \approx 251\,327\text{ mm}^4.$$`,
            r`**Calcule $\tau_{max}$:** $$\tau_{max} = \frac{T\,c}{J} = \frac{119\,400\cdot 20}{251\,327} \approx 9{,}5\text{ MPa}.$$`,
            r`**Calcule $\phi$ em radianos e converta para graus** ($G = 80\,000$ MPa, $L = 1500$ mm): $$\phi = \frac{T\,L}{G\,J} = \frac{119\,400\cdot 1500}{80\,000\cdot 251\,327} \approx 0{,}00891\text{ rad},$$ $$\phi_{\text{graus}} = 0{,}00891\cdot\frac{180^\circ}{\pi} \approx 0{,}51^\circ.$$`,
          ],
          answer: r`$T\approx 119{,}4$ N·m, $\tau_{max}\approx 9{,}5$ MPa e $\phi\approx 0{,}51^\circ$`,
          pitfalls: [
            r`Jogar $n = 1200$ rpm direto em $P = T n$ sem passar para rad/s via $\frac{2\pi n}{60}$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Dois eixos transmitem exatamente a mesma potência $P$: o eixo A gira a $600$ rpm e o eixo B gira a $1800$ rpm. Qual deles sofre o maior torque?`,
          options: [
            {
              label: r`O eixo A, com o triplo do torque do eixo B`,
              correct: true,
              feedback: r`Isso! Como $T = \frac{P}{\omega}$ e $\omega_A$ é um terço de $\omega_B$, o eixo mais lento (A) precisa suportar o triplo do torque.`,
            },
            {
              label: r`O eixo B, porque gira três vezes mais rápido`,
              feedback: r`Como $P = T\omega$ é constante, velocidade maior significa torque **menor**, e não maior.`,
            },
          ],
        },
      ],
    },
    {
      id: "hiperestaticos",
      title: "Eixos hiperestáticos e tubos de parede fina",
      blocks: [
        {
          type: "text",
          text: r`Assim como nas barras axiais, um eixo preso nas duas extremidades tem duas reações ($T_A$ e $T_B$) e apenas uma equação de equilíbrio ($\sum T = 0$). Resolvemos usando a **compatibilidade dos ângulos de torção**: como as pontas estão engastadas, o giro relativo de uma parede até a outra é zero!`,
        },
        {
          type: "recipe",
          title: "Como resolver um eixo bi-engastado",
          steps: [
            r`**Equilíbrio de torques:** se um torque $T$ é aplicado entre os engastes $A$ e $B$, então $T_A + T_B = T$.`,
            r`**Compatibilidade de giros:** a soma algébrica dos ângulos dos trechos é zero ($\phi_{AC} + \phi_{CB} = 0$), ou seja, o giro de $A$ até $C$ iguala o giro de $B$ até $C$: $\dfrac{T_A L_1}{G_1 J_1} = \dfrac{T_B L_2}{G_2 J_2}$.`,
            r`**Caso particular (mesmo $G$ e mesmo $J$):** só quando a seção e o material são constantes vale o atalho $T_A = \dfrac{Tb}{L}$ e $T_B = \dfrac{Ta}{L}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Eixo bi-engastado com mudança de diâmetro",
          open: true,
          statement: r`Um eixo de mesmo material $G$ está engastado em $A$ e $B$, com comprimento total $L=1{,}2$ m. O trecho $AC$ tem comprimento $L_1=0{,}4$ m e momento polar $J_1=2J$, enquanto o trecho $CB$ tem $L_2=0{,}8$ m e $J_2=J$. Um torque $T=900$ N·m é aplicado no ponto $C$. Determine os torques de reação $T_A$ e $T_B$.`,
          understand: r`Aqui o $J$ muda de um trecho para o outro, então **não** podemos aplicar o atalho $T_A = Tb/L$ diretamente! Precisamos montar o equilíbrio e a equação de compatibilidade com cada $L_i$ e $J_i$.`,
          steps: [
            r`**Equilíbrio:** $$T_A + T_B = 900.$$`,
            r`**Compatibilidade de giro em $C$** ($\phi_{AC} = \phi_{CB}$): $$\frac{T_A \cdot 0{,}4}{G\,(2J)} = \frac{T_B \cdot 0{,}8}{G\,J}.$$`,
            r`**Simplifique $G$ e $J$** dos dois lados: $$0{,}2\,T_A = 0{,}8\,T_B \implies T_A = 4\,T_B.$$`,
            r`**Substitua no equilíbrio:** $$4T_B + T_B = 900 \implies 5T_B = 900 \implies T_B = 180\text{ N}\cdot\text{m},\qquad T_A = 720\text{ N}\cdot\text{m}.$$`,
          ],
          answer: r`$T_A = 720$ N·m e $T_B = 180$ N·m`,
          takeaway: r`O trecho $AC$ é mais curto e tem o dobro de $J$ (é $4$ vezes mais rígido à torção), por isso ele absorve $4$ vezes mais torque que o trecho $CB$.`,
        },
        {
          type: "intuition",
          title: "E se o tubo não for circular? Tubos de parede fina",
          text: r`A fórmula $\tau = T\rho/J$ só vale para seções **circulares** (em seções quadradas ou retangulares maciças, a seção empena e o cálculo é outro). Mas existe um caso não circular super comum na engenharia que tem fórmula simples: **tubos fechados de parede fina** (como perfil quadrado vazado ou asa de avião). Como a espessura $t$ é pequena, a tensão $\tau$ fica praticamente uniforme ao longo da espessura!`,
        },
        {
          type: "formula",
          title: "Fórmula de Bredt para tubo fechado de parede fina",
          text: r`$$\tau=\frac{T}{2\,t\,A_m},\qquad \phi=\frac{T\,L}{4\,G\,A_m^2}\oint\frac{ds}{t},$$ onde $t$ é a espessura da parede e $A_m$ é a área delimitada pela **linha média** da parede ao redor do furo.`,
        },
        {
          type: "warning",
          text: r`Erro clássico em parede fina: confundir $A_m$ com a área do material da parede! $A_m$ é toda a área interna cercada pela linha média do tubo (ex.: num tubo quadrado de lado médio $a$, $A_m = a^2$; num tubo circular de raio médio $r_m$, $A_m = \pi r_m^2$).`,
        },
        {
          type: "checkpoint",
          question: r`Para calcular a tensão de cisalhamento num tubo quadrado de parede fina com espessura $t=2$ mm e lado médio $a=40$ mm usando $\tau=\frac{T}{2tA_m}$, quanto vale $A_m$?`,
          options: [
            {
              label: r`$4\cdot 40\cdot 2 = 320$ mm² (área do material da parede)`,
              feedback: r`Cuidado! $320$ mm² é a área metálica das 4 paredes. A fórmula de Bredt usa a área **englobada** no centro pela linha média.`,
            },
            {
              label: r`$40^2 = 1600$ mm² (área delimitada pela linha média)`,
              correct: true,
              feedback: r`Perfeito! $A_m$ é a área cercada pela linha média do contorno fechado: para um quadrado de lado médio $40$ mm, $A_m = 40\cdot 40 = 1600$ mm².`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fórmula da tensão máxima de torção.`, r`Na superfície.`, [r`$\tau_{max}=\frac{Tc}{J}$.`], r`$\tau=Tc/J$`),
      ex(r`$J$ de um eixo maciço de raio $c$.`, r`Polar.`, [r`$\frac{\pi c^4}{2}$.`], r`$\frac{\pi c^4}{2}$`),
      ex(r`Onde a tensão de torção é nula?`, r`Varia linearmente com $\rho$.`, [r`No centro.`], r`No eixo (centro)`),
      ex(r`Fórmula do ângulo de torção.`, r`Parecida com $\delta=NL/EA$.`, [r`$\phi=\frac{TL}{GJ}$.`], r`$\phi=TL/(GJ)$`),
      ex(r`Relação entre potência e torque.`, r`Velocidade angular.`, [r`$P=T\omega$.`], r`$P=T\omega$`),
    ],
    [
      ex(r`Eixo maciço de $40$ mm com $T=1$ kN·m. $\tau_{max}$?`, r`$J=\frac{\pi\cdot20^4}{2}$.`, [r`$J\approx251\,327$ mm⁴; $\frac{10^6\cdot20}{251\,327}$.`], r`$\approx79{,}6$ MPa`),
      ex(r`Mesmo eixo com $L=1$ m e $G=80$ GPa. Ângulo de torção?`, r`$\frac{TL}{GJ}$.`, [r`$\frac{10^6\cdot1000}{80\,000\cdot251\,327}$.`], r`$\approx0{,}050$ rad ($2{,}85^\circ$)`),
      ex(r`Motor de $10$ kW a $1800$ rpm. Torque?`, r`$\omega=\frac{2\pi\cdot1800}{60}$.`, [r`$\omega\approx188{,}5$ rad/s; $T=\frac{10\,000}{188{,}5}$.`], r`$\approx53$ N·m`),
      ex(r`$J$ de um tubo com diâmetros $60$ e $40$ mm.`, r`$\frac{\pi(c_e^4-c_i^4)}{2}$.`, [r`$\frac{\pi(30^4-20^4)}{2}=\frac{\pi\cdot650\,000}{2}$.`], r`$\approx1{,}02\times10^6$ mm⁴`),
      ex(r`Diâmetro mínimo de um eixo maciço com $T=500$ N·m e $\tau_{adm}=50$ MPa.`, r`$c^3=\frac{2T}{\pi\tau}$.`, [r`$c^3=\frac{10^6}{50\pi}\approx6366$; $c\approx18{,}5$ mm.`], r`$d\approx37$ mm`),
    ],
    [
      ex(r`Trecho $AB$: $300$ N·m em $0{,}5$ m; trecho $BC$: $100$ N·m em $0{,}5$ m. $J=10^5$ mm⁴, $G=80$ GPa. Ângulo total?`, r`Some.`, [r`$\frac{(3\times10^5+10^5)\cdot500}{80\,000\cdot10^5}$.`], r`$0{,}025$ rad`),
      ex(r`Tubo com raios $30$ e $20$ mm e $\tau_{max}=60$ MPa. Tensão na face interna?`, r`Linear em $\rho$.`, [r`$60\cdot\frac{20}{30}$.`], r`$40$ MPa`),
      ex(r`Por que um eixo vazado economiza material?`, r`Distribuição da tensão.`, [r`O material perto do centro quase não trabalha; tirá-lo reduz pouco o $J$ e muito o peso.`], r`O centro trabalha pouco`),
      ex(r`Eixo bi-engastado com torque no meio (mesma seção). Torque em cada engaste?`, r`Simetria.`, [r`$\frac{T}{2}$ cada.`], r`$T/2$ em cada`),
      ex(r`Eixo de $50$ kW girando a $25$ Hz. Torque?`, r`$\omega=2\pi f$.`, [r`$\omega\approx157$ rad/s; $\frac{50\,000}{157}$.`], r`$\approx318$ N·m`),
    ],
    [
      ex(r`Eixo bi-engastado de $1{,}2$ m com $600$ N·m a $0{,}4$ m de $A$. Torques nos engastes?`, r`$T_A=\frac{Tb}{L}$.`, [r`$T_A=\frac{600\cdot0{,}8}{1{,}2}$; $T_B=\frac{600\cdot0{,}4}{1{,}2}$.`], r`$T_A=400$ N·m e $T_B=200$ N·m`),
      ex(r`Tubo de parede fina: $T=1$ kN·m, $t=2$ mm, raio médio $50$ mm. $\tau$?`, r`$A_m=\pi\cdot50^2$.`, [r`$\frac{10^6}{2\cdot2\cdot7854}$.`], r`$\approx31{,}8$ MPa`),
      ex(r`Deformação de cisalhamento na superfície de um eixo de raio $c$ com ângulo $\phi$ em $L$.`, r`Geometria.`, [r`$\gamma=\frac{c\,\phi}{L}$.`], r`$\gamma=c\phi/L$`),
      ex(r`Como rompe à torção um giz (frágil)?`, r`Tração máxima a $45^\circ$.`, [r`Fratura em hélice a $45^\circ$ do eixo.`], r`Superfície helicoidal a $45^\circ$`),
      ex(r`Dobrando o diâmetro de um eixo maciço, o que acontece com $\tau_{max}$ para o mesmo torque?`, r`$\tau\propto\frac{1}{d^3}$.`, [r`$2^3=8$.`], r`Cai a $\frac18$`),
    ],
  ],
  moreTopics: [],
};

export const flexao: Lesson = {
  slug: "flexao",
  title: "Flexão",
  summary: "Diagramas de esforço cortante e momento fletor, tensões de flexão e de cisalhamento em vigas.",
  goals: [
    "Traçar diagramas de cortante e momento",
    "Calcular a tensão de flexão com σ = My/I",
    "Calcular momentos de inércia de seções compostas",
    "Calcular cisalhamento em vigas e dimensionar perfis",
  ],
  sections: [
    {
      id: "diagramas",
      title: "Esforços internos e diagramas de V e M",
      blocks: [
        {
          type: "text",
          text: r`Quando uma viga sustenta cargas transversais (como o peso de um piso ou de carros sobre uma ponte), ela enverga e tende a escorregar verticalmente. Se cortarmos a viga numa posição $x$, o pedaço precisa ficar em equilíbrio graças a dois esforços internos: o **esforço cortante** $V(x)$ e o **momento fletor** $M(x)$.`,
        },
        {
          type: "intuition",
          title: "A regra do sorriso para nunca errar os sinais",
          text: r`**Momento fletor positivo ($M>0$)** curva a viga com a barriga para baixo (fazendo um "sorriso": comprime as fibras de cima e estica as de baixo). **Momento negativo ($M<0$)** faz "cara feia" (com a barriga para cima, típico perto de engastes em balanço). Já o **cortante positivo ($V>0$)** tende a girar o pedaço no sentido horário (empurrando o lado esquerdo do corte para cima e o lado direito para baixo).`,
        },
        {
          type: "formula",
          title: "Relações diferenciais entre q, V e M",
          text: r`$$\frac{dV}{dx}=-q(x),\qquad \frac{dM}{dx}=V(x),$$ onde $q(x)$ é a carga distribuída apontando para baixo. Integrando de $x_1$ até $x_2$: $$\Delta V = -\text{(área de }q\text{)},\qquad \Delta M = \text{(área do diagrama de }V\text{)}.$$`,
        },
        {
          type: "text",
          text: r`Essas duas equações contam toda a geometria dos diagramas: como a derivada de $M$ é $V$, o momento fletor atinge um **máximo ou mínimo local onde $V=0$** (ou onde $V$ cruza o eixo trocando de sinal)! Além disso, sob carga distribuída constante $q$, $V(x)$ é uma **reta** e $M(x)$ é uma **parábola**; sob cargas concentradas, $V(x)$ dá um **salto vertical** e $M(x)$ forma um **bico**.`,
        },
        {
          type: "recipe",
          title: "Roteiro rápido para traçar V(x) e M(x)",
          steps: [
            r`**Calcule as reações nos apoios** usando $\sum F_y = 0$ e $\sum M = 0$.`,
            r`**Trace $V(x)$ da esquerda para a direita:** forças concentradas para cima sobem o gráfico; forças para baixo descem; carga distribuída $q$ para baixo faz $V$ cair em reta com inclinação $-q$.`,
            r`**Ache os pontos em que $V(x)=0$:** ali estarão os candidatos a $M_{max}$.`,
            r`**Trace $M(x)$ somando as áreas de $V$:** área positiva de $V$ faz $M$ subir; área negativa faz $M$ descer. (Momentos concentrados aplicados na viga dão saltos em $M$.)`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Biapoiada com $P$ no centro:** $M_{max}=\dfrac{PL}{4}$ no meio do vão.`,
            r`**Biapoiada com $q$ uniforme:** $M_{max}=\dfrac{qL^2}{8}$ no meio do vão.`,
            r`**Balanço com $P$ na ponta:** $|M_{max}|=PL$ junto ao engaste (negativo se $P$ aponta para baixo).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Diagramas pelo método das áreas",
          open: true,
          statement: r`Uma viga biapoiada de vão $L=4$ m suporta uma carga distribuída uniforme $q=10$ kN/m para baixo ao longo de todo o vão. Determine as reações, a equação de $V(x)$, onde ocorre $M_{max}$ e qual é o seu valor.`,
          understand: r`Em vez de fazer vários cortes algébricos, podemos achar as reações por simetria e construir $M(x)$ direto pela área do gráfico de $V(x)$.`,
          steps: [
            r`**Reações de apoio:** a carga total é $qL = 10\cdot 4 = 40$ kN. Por simetria, cada apoio recebe metade: $$R_A = R_B = 20\text{ kN (para cima)}.$$`,
            r`**Diagrama de cortante $V(x)$:** em $x=0$, o apoio $A$ joga $V$ para $+20$ kN. Ao caminhar $x$ metros, a carga $q$ desce $10x$: $$V(x) = 20 - 10x\text{ (kN)},$$ chegando a $-20$ kN antes do apoio $B$ (que fecha no zero).`,
            r`**Onde $V(x)=0$:** $$20 - 10x = 0 \implies x = 2\text{ m (no centro da viga)}.$$`,
            r`**Momento máximo pela área de $V$:** de $x=0$ até $x=2$ m, o diagrama de $V$ é um triângulo de base $2$ m e altura $20$ kN. Como $M(0)=0$: $$M_{max} = M(2) = \frac{2\cdot 20}{2} = 20\text{ kN}\cdot\text{m}.$$ (Conferindo com a fórmula clássica: $\frac{qL^2}{8} = \frac{10\cdot 4^2}{8} = 20\text{ kN}\cdot\text{m}$.)`,
          ],
          answer: r`$R_A=R_B=20$ kN, $V(x)=20-10x$ kN e $M_{max}=20$ kN·m em $x=2$ m`,
        },
        {
          type: "checkpoint",
          question: r`Numa viga sob carga distribuída para baixo, em uma região onde o diagrama de esforço cortante $V(x)$ cruza o zero indo de valores positivos para negativos, o que acontece com o momento fletor $M(x)$?`,
          options: [
            {
              label: r`$M(x)$ também vale zero nesse ponto`,
              feedback: r`Não! $V$ é a **derivada** de $M$ ($\frac{dM}{dx}=V$). Quando a derivada zera indo de $+$ para $-$, a função $M$ atinge um pico (máximo), e não zero.`,
            },
            {
              label: r`$M(x)$ atinge um máximo local`,
              correct: true,
              feedback: r`Exato! Como $\frac{dM}{dx}=V$, antes do cruzamento $M$ está subindo ($V>0$) e depois passa a descer ($V<0$), formando um máximo local.`,
            },
          ],
        },
      ],
    },
    {
      id: "tensoes",
      title: "Tensões de flexão e momento de inércia",
      blocks: [
        {
          type: "text",
          text: r`Quando uma viga dobra sob momento positivo $M>0$, a face de cima é comprimida, a face de baixo é esticada e, no meio, existe uma superfície que não muda de comprimento: a **linha neutra**, onde a tensão normal é zero (e que passa sempre pelo **centroide** da seção transversal).`,
        },
        {
          type: "intuition",
          title: "Por que vigas de aço têm formato de I?",
          text: r`A tensão de flexão cresce em linha reta com a distância $y$ até a linha neutra ($\sigma = -My/I$). Isso significa que o material bem no meio da altura quase não trabalha! Os perfis I concentram bastante área bem longe da linha neutra (nas mesas superior e inferior), multiplicando o momento de inércia $I$ sem desperdiçar aço no centro.`,
        },
        {
          type: "formula",
          title: "Fórmula da flexão e módulo resistente",
          text: r`$$\sigma=-\frac{My}{I},\qquad \sigma_{max}=\frac{|M|\,c}{I}=\frac{|M|}{W},\qquad W=\frac{I}{c}.$$ Aqui, $y$ é a distância vertical medida a partir da linha neutra (positiva para cima: com $M>0$ e $y>0$, $\sigma<0$, indicando compressão em cima!), $c$ é a distância da linha neutra até a fibra mais afastada, $I$ é o momento de inércia centroidal e $W$ é o **módulo resistente**.`,
        },
        {
          type: "formula",
          title: "Momentos de inércia e Teorema de Steiner",
          text: r`$$\text{Retângulo: }\ I=\frac{bh^3}{12},\quad W=\frac{bh^2}{6}.\qquad \text{Círculo: }\ I=\frac{\pi d^4}{64}.$$ $$\text{Seções compostas (Steiner): }\ y_{CG}=\frac{\sum A_i y_i}{\sum A_i},\qquad I=\sum\left(I_i+A_i d_i^2\right),$$ onde $d_i=|y_i-y_{CG}|$ é a distância do centroide da parte $i$ ao centroide total da seção.`,
        },
        {
          type: "warning",
          text: r`Dois erros fatais em prova: (1) em seções compostas (T, L, C), **nunca** some só os $I_i$ das partes esquecendo o termo de transporte $A_i d_i^2$ de Steiner; (2) no retângulo $bh^3/12$, a dimensão elevada ao **cubo** é sempre a altura $h$ perpendicular ao eixo de flexão (uma régua aguenta muito mais peso em pé do que deitada!).`,
        },
        {
          type: "text",
          text: r`**Flexão composta e curvatura:** se além do momento $M$ houver uma força axial $N$, somamos os dois efeitos por superposição: $\sigma=\dfrac{N}{A}\pm\dfrac{My}{I}$ (nos extremos de uma seção simétrica: $\sigma=\dfrac{N}{A}\pm\dfrac{M}{W}$). A curvatura da viga é dada por $\dfrac{1}{\rho}=\dfrac{M}{EI}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Centroide, Steiner e tensões extremas numa seção T",
          open: true,
          statement: r`Uma viga de seção T tem mesa superior de $100\times 20$ mm e alma inferior de $20\times 100$ mm, e sofre um momento fletor positivo $M=+4$ kN·m (comprime em cima, traciona embaixo). Calcule a altura do centroide $y_{CG}$ a partir da base, o momento de inércia $I$ e as tensões no topo e na base.`,
          understand: r`Como a seção T não é simétrica na vertical, a linha neutra não fica na metade da altura! Primeiro localizamos $y_{CG}$, depois transportamos cada retângulo com Steiner até $y_{CG}$, e por fim aplicamos $\sigma = -My/I$ para os dois extremos ($y_{topo}$ e $y_{base}$ têm distâncias diferentes!).`,
          steps: [
            r`**Localize o centroide a partir da base ($y=0$):** a alma (1) tem $A_1 = 20\cdot 100 = 2000\text{ mm}^2$ com centro em $y_1 = 50\text{ mm}$; a mesa (2) tem $A_2 = 100\cdot 20 = 2000\text{ mm}^2$ com centro em $y_2 = 100 + 10 = 110\text{ mm}$. $$y_{CG} = \frac{2000\cdot 50 + 2000\cdot 110}{2000 + 2000} = 80\text{ mm}.$$`,
            r`**Calcule $I$ pelo Teorema de Steiner:** as distâncias ao $y_{CG}$ valem $d_1 = |50 - 80| = 30\text{ mm}$ e $d_2 = |110 - 80| = 30\text{ mm}$. $$I_{\text{alma}} = \frac{20\cdot 100^3}{12} + 2000\cdot 30^2 \approx 1{,}667\times 10^6 + 1{,}800\times 10^6 = 3{,}467\times 10^6\text{ mm}^4,$$ $$I_{\text{mesa}} = \frac{100\cdot 20^3}{12} + 2000\cdot 30^2 \approx 0{,}067\times 10^6 + 1{,}800\times 10^6 = 1{,}867\times 10^6\text{ mm}^4,$$ $$I = 3{,}467\times 10^6 + 1{,}867\times 10^6 \approx 5{,}333\times 10^6\text{ mm}^4.$$`,
            r`**Calcule as tensões no topo e na base** (com $M = 4\times 10^6\text{ N}\cdot\text{mm}$): do centroide ($80$ mm) até o topo ($120$ mm) temos $y_{topo} = +40\text{ mm}$, e até a base ($0$ mm) temos $y_{base} = -80\text{ mm}$. $$\sigma_{topo} = -\frac{4\times 10^6\cdot 40}{5{,}333\times 10^6} = -30\text{ MPa (compressão)},$$ $$\sigma_{base} = -\frac{4\times 10^6\cdot(-80)}{5{,}333\times 10^6} = +60\text{ MPa (tração)}.$$`,
          ],
          answer: r`$y_{CG}=80$ mm, $I\approx 5{,}33\times 10^6$ mm⁴, $\sigma_{topo}=-30$ MPa e $\sigma_{base}=+60$ MPa`,
          takeaway: r`Em seções assimétricas, a maior tensão acontece sempre na fibra **mais distante** da linha neutra (neste caso, a base a $80$ mm, que sofre o dobro da tensão do topo a $40$ mm).`,
        },
        {
          type: "checkpoint",
          question: r`Uma viga de madeira de seção retangular $50\times 150$ mm é usada primeiro "em pé" ($b=50$ mm, $h=150$ mm) e depois "deitada" ($b=150$ mm, $h=50$ mm) sob o mesmo momento $M$. O que acontece com a tensão máxima $\sigma_{max}$ quando ela é deitada?`,
          options: [
            {
              label: r`Fica $3$ vezes maior`,
              correct: true,
              feedback: r`Exato! Como $\sigma_{max} = \frac{M}{W}$ e $W = \frac{bh^2}{6}$: em pé $W_1 = \frac{50\cdot 150^2}{6}$, deitada $W_2 = \frac{150\cdot 50^2}{6} = \frac{W_1}{3}$. Com $W$ caindo a um terço, a tensão triplica!`,
            },
            {
              label: r`Fica igual, porque a área da seção é a mesma`,
              feedback: r`A área não muda, mas a resistência à flexão depende da altura ao quadrado em $W=\frac{bh^2}{6}$ (e ao cubo em $I=\frac{bh^3}{12}$).`,
            },
            {
              label: r`Fica $9$ vezes maior`,
              feedback: r`Cuidado: $I = \frac{bh^3}{12}$ cai $9$ vezes, mas a distância até a borda $c = h/2$ também cai $3$ vezes, então $W = I/c$ cai $3$ vezes (e $\sigma_{max}$ triplica).`,
            },
          ],
        },
      ],
    },
    {
      id: "cisalhamento",
      title: "Cisalhamento na flexão",
      blocks: [
        {
          type: "text",
          text: r`Imagine dobrar um baralho de cartas: as cartas escorregam horizontalmente umas sobre as outras. Se você colar ou pregar essas cartas para impedir o escorregamento, a cola sofre uma força de cisalhamento. Dentro de uma viga real acontece a mesma coisa: sempre que há esforço cortante $V$, surgem tensões de cisalhamento horizontais (e, por equilíbrio de um cubinho, também verticais de mesmo valor) tentando fazer as camadas da viga deslizarem.`,
        },
        {
          type: "formula",
          title: "Fórmula de Jourawski e fluxo de cisalhamento",
          text: r`$$\tau=\frac{V\,Q}{I\,t},\qquad q=\frac{V\,Q}{I},$$ onde $V$ é o esforço cortante na seção, $I$ é o momento de inércia da seção inteira, $t$ é a **largura da seção na altura onde você quer calcular $\tau$**, e $Q = A'\,\bar{y}'$ é o **momento estático** da área $A'$ acima (ou abaixo) daquela linha em relação à linha neutra ($\bar{y}'$ é a distância do centroide de $A'$ até a linha neutra).`,
        },
        {
          type: "intuition",
          title: "Onde o cisalhamento na flexão é zero e onde é máximo?",
          text: r`Ao contrário da tensão normal $\sigma$ (que é zero no centro e máxima nas bordas), $\tau$ faz o oposto! Nas superfícies externas de cima e de baixo da viga não há mais material para além da borda ($A'=0 \implies Q=0$), então **$\tau = 0$ nas bordas**. Já na **linha neutra**, acumulamos metade inteira da seção ($Q$ é máximo), então é ali que $\tau$ atinge o pico! Para uma seção retangular de área $A$, a distribuição é parabólica com pico $\tau_{max}=\dfrac{3V}{2A}$.`,
        },
        {
          type: "text",
          text: r`Quando construímos uma viga composta pregando, parafusando ou soldando tábuas ou chapas, o **fluxo de cisalhamento** $q = \dfrac{VQ}{I}$ indica diretamente a força de escorregamento por unidade de comprimento (em $\text{N/mm}$). Se cada prego ou parafuso suporta uma força cortante $F_{prego}$, o espaçamento máximo permitido entre eles ao longo da viga é: $$s = \frac{F_{prego}}{q} = \frac{F_{prego}\,I}{V\,Q}.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Espaçamento de pregos numa viga T",
          open: true,
          statement: r`A viga de seção T do Exemplo 2 ($y_{CG}=80$ mm da base, $I\approx 5{,}333\times 10^6$ mm⁴) é montada pregando a mesa superior ($100\times 20$ mm) no topo da alma ($20\times 100$ mm). Para um esforço cortante $V=2$ kN e pregos que suportam $F_{prego}=1{,}8$ kN cada, qual o espaçamento máximo $s$ entre os pregos?`,
          understand: r`Os pregos estão exatamente na emenda entre a mesa e a alma ($y=100$ mm). Então calculamos o momento estático $Q$ apenas da peça que os pregos precisam "segurar" para não escorregar (a mesa superior), achamos o fluxo $q=VQ/I$ e dividimos $F_{prego}$ por $q$.`,
          steps: [
            r`**Calcule $Q$ da mesa superior** em relação à linha neutra ($y_{CG}=80$ mm): a mesa tem área $A' = 100\cdot 20 = 2000\text{ mm}^2$ e seu centroide está em $y'=110$ mm, portanto $\bar{y}' = 110 - 80 = 30\text{ mm}$. $$Q = A'\,\bar{y}' = 2000\cdot 30 = 60\,000\text{ mm}^3.$$`,
            r`**Calcule o fluxo de cisalhamento $q$** na emenda (com $V = 2000$ N): $$q = \frac{V\,Q}{I} = \frac{2000\cdot 60\,000}{5{,}333\times 10^6} = 22{,}5\text{ N/mm}.$$`,
            r`**Calcule o espaçamento máximo $s$** ($F_{prego} = 1800$ N): $$s = \frac{F_{prego}}{q} = \frac{1800}{22{,}5} = 80\text{ mm}.$$`,
          ],
          answer: r`$s = 80$ mm`,
          pitfalls: [
            r`Calcular $Q$ na linha neutra em vez de calcular na **linha exata da emenda/prego**. Para dimensionar os pregos, $A'$ é sempre o pedaço isolado pelos pregos!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Em uma viga de seção retangular submetida à flexão com esforço cortante $V \ne 0$, em que altura da seção transversal ocorrem $\sigma_{max}$ e $\tau_{max}$, respectivamente?`,
          options: [
            {
              label: r`Ambas ocorrem nas bordas superior e inferior`,
              feedback: r`Nas bordas $\sigma$ é máxima, mas $Q=0$, então $\tau$ vale zero nas bordas!`,
            },
            {
              label: r`$\sigma_{max}$ nas bordas extremas e $\tau_{max}$ na linha neutra`,
              correct: true,
              feedback: r`Isso mesmo! A tensão normal $\sigma$ cresce com a distância $y$ até a linha neutra (máxima nas bordas), enquanto o cisalhamento $\tau$ é zero nas bordas e máximo na linha neutra ($\frac{3V}{2A}$).`,
            },
            {
              label: r`$\sigma_{max}$ na linha neutra e $\tau_{max}$ nas bordas`,
              feedback: r`É exatamente o inverso: na linha neutra, $y=0$, então $\sigma = 0$; já $Q$ é máximo na linha neutra, dando $\tau_{max}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fórmula da tensão de flexão.`, r`Momento, distância, inércia.`, [r`$\sigma=\frac{My}{I}$.`], r`$\sigma=My/I$`),
      ex(r`$I$ de um retângulo de base $b$ e altura $h$ (eixo horizontal pelo centro).`, r`Altura ao cubo.`, [r`$\frac{bh^3}{12}$.`], r`$bh^3/12$`),
      ex(r`O que é a linha neutra?`, r`Tensão zero.`, [r`Fibras sem tensão normal; passa pelo centroide.`], r`Onde $\sigma=0$`),
      ex(r`Momento máximo de uma biapoiada com $P$ no meio.`, r`Reações $\frac P2$.`, [r`$\frac P2\cdot\frac L2$.`], r`$PL/4$`),
      ex(r`Relação entre $V$ e $M$.`, r`Derivada.`, [r`$\frac{dM}{dx}=V$.`], r`$dM/dx=V$`),
    ],
    [
      ex(r`Biapoiada de $4$ m com $q=10$ kN/m. $M_{max}$?`, r`$\frac{qL^2}{8}$.`, [r`$\frac{10\cdot16}{8}$.`], r`$20$ kN·m`),
      ex(r`Seção $100\times200$ mm com $M=20$ kN·m. $\sigma_{max}$?`, r`$I=\frac{100\cdot200^3}{12}$.`, [r`$I\approx6{,}67\times10^7$ mm⁴; $\frac{20\times10^6\cdot100}{6{,}67\times10^7}$.`], r`$30$ MPa`),
      ex(r`Balanço de $2$ m com $5$ kN na ponta. Momento no engaste?`, r`$PL$.`, [r`$5\cdot2$.`], r`$10$ kN·m`),
      ex(r`Módulo resistente da seção $100\times200$ mm.`, r`$\frac{bh^2}{6}$.`, [r`$\frac{100\cdot40\,000}{6}$.`], r`$\approx6{,}67\times10^5$ mm³`),
      ex(r`Cortante numa biapoiada com $P$ no meio.`, r`Reações.`, [r`$+\frac P2$ à esquerda e $-\frac P2$ à direita.`], r`$\pm P/2$`),
    ],
    [
      ex(r`Seção retangular de $20\,000$ mm² com $V=30$ kN. $\tau_{max}$?`, r`$\frac{3V}{2A}$.`, [r`$\frac{3\cdot30\,000}{2\cdot20\,000}$.`], r`$2{,}25$ MPa`),
      ex(r`Seção T: mesa $100\times20$ em cima, alma $20\times100$ embaixo. Altura do centroide (da base)?`, r`Áreas $2000$ e $2000$; centros $110$ e $50$.`, [r`$\frac{2000\cdot110+2000\cdot50}{4000}$.`], r`$80$ mm`),
      ex(r`Momento de inércia dessa seção T.`, r`Steiner com $d=30$ mm para as duas partes.`, [r`Mesa: $\frac{100\cdot20^3}{12}+2000\cdot30^2\approx1{,}867\times10^6$.`, r`Alma: $\frac{20\cdot100^3}{12}+2000\cdot30^2\approx3{,}467\times10^6$.`], r`$\approx5{,}33\times10^6$ mm⁴`),
      ex(r`Onde fica o momento máximo numa viga?`, r`Derivada nula.`, [r`Onde o cortante troca de sinal ($V=0$).`], r`Onde $V=0$`),
      ex(r`$M=40$ kN·m e $\sigma_{adm}=160$ MPa. Módulo resistente mínimo?`, r`$W=\frac{M}{\sigma}$.`, [r`$\frac{40\times10^6}{160}$ mm³.`], r`$250$ cm³`),
    ],
    [
      ex(r`Biapoiada de $6$ m com $12$ kN a $2$ m de $A$. $M_{max}$?`, r`Sob a carga.`, [r`$R_A=8$ kN; $8\cdot2$.`], r`$16$ kN·m`),
      ex(r`$N=100$ kN de compressão e $M=10$ kN·m numa seção de $A=20\,000$ mm² e $W=6{,}67\times10^5$ mm³. Tensões extremas?`, r`$-\frac NA\pm\frac MW$.`, [r`$-5\pm15$.`], r`$-20$ MPa e $+10$ MPa`),
      ex(r`Raio de curvatura com $M=20$ kN·m e $EI=2\times10^{13}$ N·mm².`, r`$\rho=\frac{EI}{M}$.`, [r`$\frac{2\times10^{13}}{2\times10^7}$ mm.`], r`$10^6$ mm $=1$ km`),
      ex(r`Como tratar uma viga de madeira reforçada com chapa de aço?`, r`Seção transformada.`, [r`Multiplica-se a largura do aço por $n=\frac{E_{aço}}{E_{madeira}}$ e calcula-se como um único material.`], r`Seção transformada com $n=E_2/E_1$`),
      ex(r`Pregos ligam duas tábuas de uma viga. O que define o espaçamento?`, r`Fluxo de cisalhamento.`, [r`$s=\frac{F_{prego}}{q}$, com $q=\frac{VQ}{I}$.`], r`$s=F_{prego}\,I/(VQ)$`),
    ],
  ],
  moreTopics: [],
};
