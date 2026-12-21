import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const defeitosDeformacao: Lesson = {
  slug: "defeitos-e-deformacao-plastica",
  title: "Defeitos e Deformação Plástica",
  summary:
    "Lacunas, intersticiais e soluções sólidas, discordâncias, sistemas de escorregamento, lei de Schmid, mecanismos de aumento de resistência, recuperação e recristalização.",
  goals: [
    "Classificar defeitos pontuais, lineares e de superfície",
    "Calcular a concentração de lacunas em equilíbrio",
    "Relacionar deformação plástica com o movimento de discordâncias",
    "Aplicar a lei de Schmid",
    "Explicar os mecanismos de aumento de resistência e o recozimento",
  ],
  sections: [
    {
      id: "visao-geral-defeitos",
      title: "Por que cristais reais são cheios de imperfeições?",
      blocks: [
        {
          type: "text",
          text: r`Se você calcular a força necessária para deslizar dois planos inteiros de átomos num cristal metálico perfeito, vai encontrar valores gigantescos — dezenas ou centenas de vezes maiores do que o metal realmente suporta antes de entortar. Mesmo assim, você dobra um clipe de aço facilmente com os dedos. O motivo dessa diferença está nas **imperfeições da rede cristalina**.`,
        },
        {
          type: "intuition",
          title: "Defeito não significa defeito de fábrica",
          text: r`Em Ciência dos Materiais, "defeito" é simplesmente qualquer desvio na organização periódica perfeita dos átomos. Longe de serem apenas falhas indesejáveis, os defeitos são a principal ferramenta da engenharia: sem eles não haveria ligas metálicas (como o aço e o latão), não seria possível conformar chapas e fios, nem controlar a dureza de uma peça.`,
        },
        {
          type: "list",
          items: [
            r`**Defeitos pontuais (0D):** afetam um único sítio ou poucos vizinhos — **lacunas**, **autointersticiais** e átomos de soluto em **soluções sólidas**.`,
            r`**Defeitos lineares (1D):** estendem-se ao longo de uma linha no cristal — as **discordâncias**, responsáveis pela deformação plástica.`,
            r`**Defeitos de superfície (2D):** fronteiras entre regiões, como **contornos de grão**, superfícies externas e contornos de macla.`,
            r`**Defeitos volumétricos (3D):** poros, trincas, inclusões e **precipitados** de segunda fase.`,
          ],
        },
      ],
    },
    {
      id: "pontuais",
      title: "Defeitos pontuais e soluções sólidas",
      blocks: [
        {
          type: "text",
          text: r`Começamos na escala de um único átomo. Mesmo no metal mais puro possível, nem todas as posições da rede estão perfeitamente preenchidas.`,
        },
        {
          type: "list",
          items: [
            r`**Lacuna (ou vaga):** é uma posição normal da rede onde falta um átomo. Por razões termodinâmicas (aumento de entropia), **todo cristal acima de $0\text{ K}$ possui lacunas em equilíbrio**, e sua quantidade cresce rapidamente com a temperatura.`,
            r`**Autointersticial:** é um átomo do próprio metal espremido num vão (interstício) entre as posições normais. Como ele tem o mesmo tamanho dos vizinhos, causa uma distorção enorme e custa muita energia — por isso é muito mais raro que uma lacuna.`,
            r`**Solução sólida substitucional:** átomos de soluto ocupam os sítios normais do solvente (ex.: níquel no cobre, formando a liga $\text{Cu-Ni}$).`,
            r`**Solução sólida intersticial:** átomos bem pequenos (como carbono, nitrogênio ou hidrogênio) se acomodam nos vãos entre átomos maiores (ex.: carbono no ferro para fazer aço).`,
          ],
        },
        {
          type: "compare",
          title: "Solução sólida substitucional vs. intersticial",
          left: {
            label: "Substitucional (ex.: Cu-Ni)",
            tone: "neutral",
            items: [
              r`Soluto troca de lugar com o átomo da rede hospedeira.`,
              r`Para ter **solubilidade total** (misturar em qualquer proporção), precisa cumprir as **4 regras de Hume-Rothery**:`,
              r`1) Diferença de raio atômico menor que $\approx 15\%$; 2) mesma estrutura cristalina; 3) eletronegatividades parecidas; 4) mesma valência (ou próxima).`,
            ],
          },
          right: {
            label: "Intersticial (ex.: C no Fe)",
            tone: "neutral",
            items: [
              r`Soluto cabe nos espaços vazios entre os átomos da matriz.`,
              r`Exige átomo de soluto muito menor que o do solvente (em geral elementos leves como $\text{C}$, $\text{N}$, $\text{H}$, $\text{B}$).`,
              r`Mesmo sendo pequeno, o átomo ainda força os vizinhos — por isso a solubilidade máxima costuma ser baixa (no ferro-$\alpha$, o $\text{C}$ mal chega a $0{,}022\%$ em massa).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Concentração de lacunas em equilíbrio",
          text: r`$$N_l = N\exp\!\left(-\frac{Q_l}{kT}\right), \qquad N = \frac{N_A\,\rho}{A}$$ onde $N_l$ é o número de lacunas por unidade de volume, $N$ é o número total de sítios atômicos por unidade de volume, $N_A = 6{,}022\times10^{23}\text{ mol}^{-1}$ é o número de Avogadro, $\rho$ é a densidade, $A$ é a massa molar, $Q_l$ é a energia de formação de uma lacuna ($\text{eV}$ por átomo), $k = 8{,}62\times10^{-5}\text{ eV/K}$ é a constante de Boltzmann e $T$ é a **temperatura absoluta em kelvin**.`,
        },
        {
          type: "warning",
          text: r`Duas pegadinhas derrubam quase todo mundo nessa conta: (1) esquecer de converter $T$ para **kelvin** ($T_{\text{K}} = T_{^\circ\text{C}} + 273$) antes de pôr na exponencial; e (2) calcular $N$ com $\rho$ em $\text{g/cm}^3$ e esquecer que $1\text{ cm}^{-3} = 10^6\text{ m}^{-3}$ se a questão pedir lacunas por $\text{m}^3$. (E se $Q_l$ vier em $\text{J/mol}$, troque $k$ por $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$.)`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Concentração de lacunas no cobre a 1000 °C",
          open: true,
          statement: r`Calcule o número de lacunas por metro cúbico ($N_l$) no cobre a $1000\,^\circ\text{C}$, sabendo que $\rho = 8{,}4\text{ g/cm}^3$, $A = 63{,}5\text{ g/mol}$ e $Q_l = 0{,}90\text{ eV}$.`,
          understand: r`A fórmula tem duas partes: primeiro contamos quantos átomos (sítios) cabem em $1\text{ m}^3$ de cobre ($N$); depois multiplicamos pelo fator exponencial de Boltzmann, que dá a fração desses sítios que está vazia a $1000\,^\circ\text{C}$.`,
          steps: [
            r`**Converta a temperatura para kelvin:** $$T = 1000 + 273 = 1273\text{ K}.$$`,
            r`**Calcule o número de sítios $N$ e passe para $\text{m}^{-3}$:** $$N = \frac{N_A\,\rho}{A} = \frac{6{,}022\times10^{23}\cdot 8{,}4}{63{,}5} \approx 7{,}97\times10^{22}\text{ cm}^{-3}.$$ Multiplicando por $10^6$ (pois $1\text{ m}^3 = 10^6\text{ cm}^3$): $$N = 7{,}97\times10^{28}\text{ m}^{-3}.$$`,
            r`**Calcule a fração de lacunas $\exp(-Q_l/kT)$:** $$\frac{Q_l}{kT} = \frac{0{,}90}{8{,}62\times10^{-5}\cdot 1273} \approx 8{,}20 \implies \exp(-8{,}20) \approx 2{,}74\times10^{-4}.$$`,
            r`**Multiplique para achar $N_l$:** $$N_l = (7{,}97\times10^{28})\cdot(2{,}74\times10^{-4}) \approx 2{,}2\times10^{25}\text{ m}^{-3}.$$`,
          ],
          answer: r`$N_l \approx 2{,}2\times10^{25}\text{ m}^{-3}$`,
          takeaway: r`A $1000\,^\circ\text{C}$, cerca de $1$ em cada $3650$ sítios está vazio — e esse número cai em várias ordens de grandeza quando o metal esfria até a temperatura ambiente.`,
        },
        {
          type: "checkpoint",
          question: r`Por que o carbono ($\text{C}$) forma solução sólida intersticial no ferro ($\text{Fe}$), enquanto o níquel ($\text{Ni}$) forma solução sólida substitucional no cobre ($\text{Cu}$)?`,
          options: [
            {
              label: r`Porque o $\text{C}$ tem raio atômico bem menor que o do $\text{Fe}$ e cabe nos vãos da rede, enquanto $\text{Ni}$ e $\text{Cu}$ têm raios parecidos`,
              correct: true,
              feedback: r`Exato! Átomos muito pequenos entram nos interstícios sem expulsar o solvente; átomos de tamanho semelhante (diferença $<15\%$, como $\text{Cu}$ e $\text{Ni}$) substituem os átomos da própria rede.`,
            },
            {
              label: r`Porque o $\text{C}$ é um não metal e não metálicos nunca ocupam posições substitucionais`,
              feedback: r`O fator determinante aqui é o tamanho atômico relativo em relação aos vãos da rede cristalina, não apenas ser metal ou não metal.`,
            },
            {
              label: r`Porque o $\text{Fe}$ possui muito mais lacunas que o $\text{Cu}$ à temperatura ambiente`,
              feedback: r`Átomos intersticiais não ocupam lacunas (sítios vazios da rede), e sim os vãos naturais (interstícios) que existem entre os átomos mesmo num cristal sem lacunas.`,
            },
          ],
        },
      ],
    },
    {
      id: "discordancias",
      title: "Discordâncias e escorregamento",
      blocks: [
        {
          type: "text",
          text: r`Quando um metal sofre **deformação plástica** (entorta e não volta mais), planos atômicos escorregam uns sobre os outros. Mas eles não escorregam todos de uma vez: o movimento ocorre graças às **discordâncias**, que são defeitos lineares (1D).`,
        },
        {
          type: "intuition",
          title: "A analogia da dobra no tapete",
          text: r`Puxar um tapete grande e pesado inteiro pelo chão exige uma força enorme por causa do atrito. Em vez disso, você faz uma pequena onda numa ponta e empurra essa onda até a outra extremidade: o tapete anda o mesmo tanto gastando uma fração mínima de força. Uma **discordância** funciona exatamente assim no cristal: ela rompe e refaz apenas uma fileira de ligações atômicas por vez.`,
        },
        {
          type: "list",
          items: [
            r`**Discordância em aresta (ou cunha):** imagine um semiplano extra de átomos encaixado na metade superior do cristal; a linha da discordância é a borda inferior desse semiplano, e ela anda **perpendicularmente** à sua linha.`,
            r`**Discordância em espiral (ou hélice):** os planos atômicos ficam torcidos em rampa helicoidal ao redor da linha da discordância, e o movimento avança **paralelamente** à linha.`,
            r`**Vetor de Burgers ($\vec b$):** indica a direção e o tamanho do degrau (distorção) que a discordância produz ao passar. Na aresta, $\vec b$ é perpendicular à linha; na espiral, $\vec b$ é paralelo à linha.`,
          ],
        },
        {
          type: "text",
          text: r`Discordâncias não deslizam em qualquer direção aleatória: elas escolhem o caminho de menor resistência atômica — o plano de átomos mais compacto junto com uma direção mais compacta contida nele. Esse par forma um **sistema de escorregamento**:`,
        },
        {
          type: "list",
          items: [
            r`**CFC** (Al, Cu, Au, Ni): família $\{111\}\langle110\rangle$ — são $4$ planos distintos com $3$ direções cada, totalizando **$12$ sistemas** muito favoráveis. Resultado: metais CFC costumam ser bem dúcteis.`,
            r`**CCC** (Fe-$\alpha$, W, Mo): não têm plano tão compacto quanto o $\{111\}$ da CFC; escorregam em $\{110\}\langle111\rangle$ (e também em $\{112\}$ e $\{123\}$) com atrito atômico maior.`,
            r`**HC** (Mg, Zn, Ti): o escorregamento fácil fica concentrado quase só no plano basal $\{0001\}\langle11\bar{2}0\rangle$ — apenas **$3$ sistemas**. Com poucas direções disponíveis, grãos mal orientados travam e o metal tende a ser pouco dúctil à temperatura ambiente.`,
          ],
        },
        {
          type: "formula",
          title: "Lei de Schmid (tensão cisalhante resolvida)",
          text: r`$$\tau_R = \sigma\cos\phi\cos\lambda$$ Quando você aplica uma tensão normal $\sigma$ (tração ou compressão) num monocristal, o que empurra a discordância é apenas a componente de cisalhamento projetada sobre o sistema de escorregamento: $\phi$ é o ângulo entre o eixo da carga e a **normal ao plano**, e $\lambda$ é o ângulo entre a carga e a **direção de escorregamento**. O escoamento começa quando $\tau_R$ atinge a tensão crítica $\tau_{\text{crss}}$: $$\sigma_e = \frac{\tau_{\text{crss}}}{(\cos\phi\cos\lambda)_{\max}}$$`,
        },
        {
          type: "warning",
          text: r`Cuidado com os extremos da Lei de Schmid: se a carga for paralela ao plano ($\phi = 90^\circ$) ou perpendicular à direção de escorregamento ($\lambda = 90^\circ$), $\tau_R = 0$ e esse sistema não escorrega por mais que você puxe! Já a orientação **mais favorável** possível é $\phi = \lambda = 45^\circ$, que dá o fator de Schmid máximo $\cos 45^\circ\cos 45^\circ = 0{,}5$ — logo, o menor limite de escoamento possível de um monocristal é $\sigma_e = 2\tau_{\text{crss}}$. (E note que $\phi + \lambda$ não precisa dar $90^\circ$, porque os três vetores nem sempre estão no mesmo plano.)`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando a tensão de escoamento pela Lei de Schmid",
          open: true,
          statement: r`Um monocristal com tensão cisalhante resolvida crítica $\tau_{\text{crss}} = 20\text{ MPa}$ é tracionado segundo um eixo que faz $\phi = 60^\circ$ com a normal ao plano de escorregamento e $\lambda = 35^\circ$ com a direção de escorregamento. Qual tensão normal $\sigma_e$ inicia o escoamento?`,
          understand: r`O escoamento inicia no exato instante em que a tensão cisalhante resolvida $\tau_R$ iguala o valor crítico $\tau_{\text{crss}}$ do material.`,
          steps: [
            r`**Calcule o fator de Schmid $\cos\phi\cos\lambda$:** $$\cos 60^\circ\cos 35^\circ = 0{,}5\cdot 0{,}8192 \approx 0{,}4096.$$`,
            r`**Isole $\sigma_e$ na Lei de Schmid:** $$\sigma_e = \frac{\tau_{\text{crss}}}{\cos\phi\cos\lambda} = \frac{20}{0{,}4096} \approx 48{,}8\text{ MPa}.$$`,
          ],
          answer: r`$\sigma_e \approx 48{,}8\text{ MPa}$`,
          takeaway: r`Conferindo a coerência: como o fator de Schmid nunca passa de $0{,}5$, a resposta tem de ser sempre $\ge 2\tau_{\text{crss}} = 40\text{ MPa}$ — e $48{,}8\text{ MPa}$ passa no teste.`,
        },
      ],
    },
    {
      id: "resistencia",
      title: "Como aumentar a resistência (e como reverter com recozimento)",
      blocks: [
        {
          type: "intuition",
          title: "A regra de ouro do endurecimento",
          text: r`Se a deformação plástica acontece porque discordâncias andam pelo cristal, então **qualquer obstáculo que atrapalhe o caminho das discordâncias deixa o metal mais resistente e duro** — geralmente com alguma perda de ductilidade.`,
        },
        {
          type: "list",
          items: [
            r`**Refino de grão:** cada contorno de grão separa cristais com orientações diferentes; a discordância precisa mudar de plano e cruzar uma região desordenada. Grão menor significa mais barreiras no caminho.`,
            r`**Solução sólida:** átomos de soluto maiores ou menores que os da matriz criam campos locais de compressão ou tração que "prendem" as discordâncias.`,
            r`**Encruamento (trabalho a frio):** deformar o metal abaixo da recristalização multiplica drasticamente o número de discordâncias. Como há tantas no mesmo espaço, elas se cruzam, se emaranham e bloqueiam umas às outras.`,
            r`**Precipitação (segunda fase):** partículas finas e duras dispersas na matriz forçam as discordâncias a cortá-las ou contorná-las, exigindo tensão maior.`,
          ],
        },
        {
          type: "formula",
          title: "Equação de Hall-Petch e percentual de trabalho a frio",
          text: r`$$\sigma_e = \sigma_0 + k_e\,d^{-1/2}, \qquad \%TF = \frac{A_0 - A_d}{A_0}\times 100$$ Na equação de Hall-Petch, $\sigma_0$ e $k_e$ são constantes do material e $d$ é o diâmetro médio do grão. No trabalho a frio, $A_0$ e $A_d$ são as áreas da seção transversal antes e depois da deformação. Para fios cilíndricos ($A\propto D^2$), vale $\%TF = \left[1-\left(\dfrac{D_d}{D_0}\right)^2\right]\times 100$; para chapas com largura constante ($A\propto e$), vale $\%TF = \dfrac{e_0-e_d}{e_0}\times 100$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Hall-Petch e trefilação de fio",
          open: true,
          statement: r`Um metal tem $\sigma_0 = 70\text{ MPa}$ e $k_e = 0{,}74\text{ MPa}\cdot\text{m}^{1/2}$. Calcule $\sigma_e$ para grão de $d = 25\,\mu\text{m}$. Depois, calcule o $\%TF$ ao trefilar um fio de $10\text{ mm}$ de diâmetro até $7{,}5\text{ mm}$.`,
          understand: r`Na primeira conta, o segredo é deixar $d$ na mesma unidade de comprimento que $k_e$ (metros). Na segunda, usamos a razão dos diâmetros ao quadrado porque o trabalho a frio compara áreas, não diâmetros.`,
          steps: [
            r`**Converta $d$ para metros:** $$d = 25\,\mu\text{m} = 25\times10^{-6}\text{ m}.$$`,
            r`**Calcule $d^{-1/2}$ e substitua em Hall-Petch:** $$d^{-1/2} = \frac{1}{\sqrt{25\times10^{-6}}} = \frac{1}{5\times10^{-3}} = 200\text{ m}^{-1/2},$$ $$\sigma_e = 70 + 0{,}74\cdot 200 = 70 + 148 = 218\text{ MPa}.$$`,
            r`**Calcule o $\%TF$ do fio trefilado usando $A \propto D^2$:** $$\%TF = \left[1 - \left(\frac{7{,}5}{10}\right)^2\right]\times 100 = (1 - 0{,}5625)\times 100 = 43{,}75\% \approx 43{,}8\%.$$`,
          ],
          answer: r`$\sigma_e = 218\text{ MPa}$ e $\%TF \approx 43{,}8\%$`,
          pitfalls: [
            r`Jogar $d=25$ direto sem converter de $\mu\text{m}$ para $\text{m}$ quando $k_e$ está em $\text{MPa}\cdot\text{m}^{1/2}$.`,
            r`Calcular $(10 - 7{,}5)/10 = 25\%$ no fio cilíndrico — sem elevar ao quadrado você mede redução de diâmetro, não redução de área.`,
          ],
        },
        {
          type: "text",
          text: r`Quando uma peça já encruou demais e ficaria quebradiça se continuasse sendo deformada, aplicamos um tratamento térmico chamado **recozimento** para devolver a ductilidade em três etapas:`,
        },
        {
          type: "recipe",
          title: "As 3 etapas do recozimento (e trabalho a frio vs. a quente)",
          steps: [
            r`**1. Recuperação:** alívio de tensões internas; discordâncias se rearranjam e parte delas se aniquila, quase sem baixar a resistência mecânica.`,
            r`**2. Recristalização:** ao aquecer até cerca de $0{,}3\text{ a }0{,}5\,T_f$ (**sempre usando $T_f$ em kelvin!**), nascem **novos grãos livres de deformação** no lugar dos antigos grãos encruados. A resistência cai e a ductilidade volta. *(Por isso, deformar abaixo dessa temperatura de recristalização é **trabalho a frio**; deformar acima é **trabalho a quente**, onde o metal recristaliza durante o processo e não encrua.)*`,
            r`**3. Crescimento de grão:** mantendo o calor após recristalizar tudo, grãos maiores consomem os menores para diminuir a energia dos contornos — reduzindo ainda mais $\sigma_e$ por Hall-Petch.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`O ouro funde a $1064\,^\circ\text{C}$ ($1337\text{ K}$). Martelar ouro à temperatura ambiente ($25\,^\circ\text{C} = 298\text{ K}$) caracteriza trabalho a frio ou trabalho a quente?`,
          options: [
            {
              label: r`Trabalho a frio, porque $298\text{ K}$ fica bem abaixo da faixa de recristalização ($\approx 0{,}4\cdot 1337 \approx 535\text{ K}$)`,
              correct: true,
              feedback: r`Perfeito! Como a temperatura em kelvin está bem abaixo de $0{,}3\text{ a }0{,}5\,T_f$, o metal não recristaliza durante a deformação e sofre encruamento.`,
            },
            {
              label: r`Trabalho a quente, porque o ouro é um metal CFC muito macio e dúctil`,
              feedback: r`Ser macio ou dúctil não define trabalho a quente: o critério é a temperatura de trabalho em relação à temperatura de recristalização (em kelvin).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Que tipo de defeito é uma posição da rede sem átomo?`, r`Defeito pontual.`, [r`É uma lacuna.`], r`Lacuna`),
      ex(r`Carbono no ferro forma solução sólida de que tipo?`, r`O C é pequeno.`, [r`Ocupa os vãos entre os átomos de Fe.`], r`Intersticial`),
      ex(r`Qual defeito, ao se mover, produz a deformação plástica dos metais?`, r`Defeito em linha.`, [r`As discordâncias.`], r`Discordâncias`),
      ex(r`Grão menor deixa o metal mais ou menos resistente?`, r`Hall-Petch.`, [r`Mais contornos bloqueiam discordâncias.`], r`Mais resistente`),
      ex(r`Uma chapa de $10$ mm é laminada a frio até $7$ mm (mesma largura). Trabalho a frio?`, r`Redução de área.`, [r`$\frac{10-7}{10}\cdot100$.`], r`$30\%$`),
    ],
    [
      ex(r`$\sigma=100$ MPa, $\phi=45°$ e $\lambda=45°$. Tensão cisalhante resolvida?`, r`$\sigma\cos\phi\cos\lambda$.`, [r`$100\cdot0{,}707\cdot0{,}707$.`], r`$50$ MPa`),
      ex(r`O que diz a regra de Hume-Rothery sobre os raios atômicos para solubilidade total?`, r`Diferença máxima.`, [r`Os raios devem diferir em menos de cerca de $15\%$.`], r`Diferença menor que $\approx15\%$`),
      ex(r`Por que o encruamento aumenta a resistência?`, r`O que acontece com a densidade de discordâncias?`, [r`A deformação multiplica as discordâncias; elas se emaranham e se bloqueiam.`], r`As discordâncias se multiplicam e se travam`),
      ex(r`Quantos sistemas de escorregamento $\{111\}\langle110\rangle$ tem a CFC?`, r`$4$ planos × $3$ direções.`, [r`$4\cdot3$.`], r`$12$`),
      ex(r`Hall-Petch: $\sigma_0=70$ MPa, $k_e=0{,}74$ MPa·m$^{1/2}$, $d=25\,\mu$m. $\sigma_e$?`, r`$d^{-1/2}=1/\sqrt{25\times10^{-6}}=200$.`, [r`$70+0{,}74\cdot200$.`], r`$218$ MPa`),
    ],
    [
      ex(r`Cobre ($\rho=8{,}4$ g/cm³ a $1000$ °C, $A=63{,}5$, $Q_l=0{,}9$ eV). Lacunas por m³ a $1000$ °C?`, r`$N=\frac{N_A\rho}{A}$, depois $\exp(-Q/kT)$.`, [r`$N=\frac{6{,}022\times10^{23}\cdot8{,}4}{63{,}5}=7{,}97\times10^{22}$ cm⁻³ $=7{,}97\times10^{28}$ m⁻³.`, r`$\frac{0{,}9}{8{,}62\times10^{-5}\cdot1273}=8{,}20$; $e^{-8{,}20}=2{,}74\times10^{-4}$.`], r`$N_l\approx2{,}2\times10^{25}$ m⁻³`),
      ex(r`Monocristal com $\tau_{crss}=20$ MPa, $\phi=60°$, $\lambda=35°$. Tensão de tração para escoar?`, r`$\sigma=\frac{\tau}{\cos\phi\cos\lambda}$.`, [r`$\cos60°\cos35°=0{,}5\cdot0{,}819=0{,}410$.`], r`$\approx48{,}8$ MPa`),
      ex(r`Qual o menor valor possível de tensão de escoamento de um monocristal em função de $\tau_{crss}$?`, r`Máximo de $\cos\phi\cos\lambda$.`, [r`O máximo é $0{,}5$, com $\phi=\lambda=45°$.`], r`$\sigma_e=2\tau_{crss}$`),
      ex(r`Hall-Petch: $\sigma_e=150$ MPa com $d=0{,}05$ mm e $250$ MPa com $d=0{,}008$ mm. Ache $\sigma_0$ e $k_e$.`, r`$d^{-1/2}$ em mm⁻¹ᐟ²: $4{,}47$ e $11{,}18$.`, [r`$k_e=\frac{100}{11{,}18-4{,}47}=14{,}9$ MPa·mm$^{1/2}$.`, r`$\sigma_0=150-14{,}9\cdot4{,}47$.`], r`$\sigma_0\approx83$ MPa e $k_e\approx14{,}9$ MPa·mm$^{1/2}$`),
      ex(r`Fio de $10$ mm é trefilado para $7{,}5$ mm. Trabalho a frio?`, r`Área com $d^2$.`, [r`$1-\left(\frac{7{,}5}{10}\right)^2=1-0{,}5625$.`], r`$\approx43{,}8\%$`),
    ],
    [
      ex(r`Quer-se um fio de cobre de $5$ mm com pelo menos $20\%$ e no máximo $30\%$ de trabalho a frio, partindo de $10$ mm. Como fazer?`, r`Direto daria $75\%$. Use recozimento intermediário.`, [r`Final com $25\%$ de TF: $d_i^2=\frac{25}{0{,}75}$, $d_i=5{,}77$ mm.`, r`Trefile de $10$ para $5{,}77$ mm, recoza, e trefile até $5$ mm.`], r`Trefilar até $\approx5{,}8$ mm, recozer e trefilar até $5$ mm`),
      ex(r`Razão de lacunas entre $1000$ K e $500$ K para $Q_l=1$ eV.`, r`$\exp\left[-\frac Qk\left(\frac1{1000}-\frac1{500}\right)\right]$.`, [r`$\frac{1}{8{,}62\times10^{-5}}\cdot0{,}001=11{,}6$.`, r`$e^{11{,}6}$.`], r`$\approx1{,}1\times10^5$ vezes mais a $1000$ K`),
      ex(r`Por que metais HC (como Mg e Zn) são pouco dúcteis à temperatura ambiente?`, r`Quantos sistemas independentes?`, [r`Têm escorregamento fácil quase só no plano basal: poucos sistemas.`, r`Grãos em orientações desfavoráveis não conseguem deformar, e o material trinca.`], r`Poucos sistemas de escorregamento ativos`),
      ex(r`Uma peça encruada perde resistência ao ser aquecida a $0{,}5\,T_f$ por uma hora. Que fenômenos ocorreram?`, r`Etapas do recozimento.`, [r`Recuperação (alívio de tensões) e recristalização: novos grãos sem deformação.`, r`A densidade de discordâncias cai muito; a resistência volta ao nível recozido.`], r`Recuperação e recristalização`),
      ex(r`O ouro ($T_f=1064$ °C) é trabalhado a $25$ °C. É trabalho a frio ou a quente?`, r`Compare com $\approx0{,}4\,T_f$ em kelvin.`, [r`$0{,}4\cdot1337=535$ K $\approx262$ °C.`, r`$25$ °C fica bem abaixo: não recristaliza.`], r`Trabalho a frio`),
    ],
  ],
  moreTopics: [],
};

export const falhas: Lesson = {
  slug: "falhas",
  title: "Falhas",
  summary:
    "Fratura dúctil e frágil, mecânica da fratura, transição dúctil-frágil, fadiga e fluência.",
  goals: [
    "Distinguir fratura dúctil e frágil",
    "Aplicar o fator de intensidade de tensão e a tenacidade à fratura",
    "Interpretar a transição dúctil-frágil e o ensaio Charpy",
    "Usar curvas S-N e a regra de Miner em fadiga",
    "Estimar vida em fluência com Larson-Miller",
  ],
  sections: [
    {
      id: "visao-geral-falhas",
      title: "Por que peças quebram abaixo do limite de projeto?",
      blocks: [
        {
          type: "text",
          text: r`No ensaio de tração simples, uma peça só rompe quando passa do limite de resistência. Na vida real, porém, navios já partiram ao meio no frio, eixos quebram após meses girando sob carga moderada e pás de turbina esticam até romper em alta temperatura. Isso acontece porque existem **três grandes mecanismos de falha em serviço** — e cada um tem sua própria física e equação de projeto.`,
        },
        {
          type: "compare",
          title: "Mapa rápido dos 3 modos de falha",
          left: {
            label: "Carga estática ou crescente",
            tone: "neutral",
            items: [
              r`**Fratura dúctil/frágil:** governada por concentradores de tensão (trincas), tenacidade à fratura ($K_{Ic}$) e temperatura (transição dúctil-frágil).`,
              r`**Fluência:** carga constante abaixo do escoamento, mas em **alta temperatura** ($\sim 0{,}4\,T_f$ em kelvin ou mais) durante muito tempo.`,
            ],
          },
          right: {
            label: "Carga repetida (cíclica)",
            tone: "neutral",
            items: [
              r`**Fadiga:** tensão varia ciclicamente bem abaixo do escoamento; responde por cerca de $90\%$ das falhas metálicas em serviço.`,
            ],
          },
        },
      ],
    },
    {
      id: "fratura",
      title: "Fratura dúctil, frágil e concentração de tensão",
      blocks: [
        {
          type: "compare",
          title: "Fratura dúctil vs. Fratura frágil",
          left: {
            label: "Fratura dúctil (avisa antes)",
            tone: "good",
            items: [
              r`Grande deformação plástica visível (empescoçamento) antes de romper.`,
              r`A trinca cresce de forma lenta e estável, absorvendo muita energia.`,
              r`Superfície fosca e fibrosa, em **"taça e cone"**, cheia de microcavidades (*dimples*) ao microscópio.`,
            ],
          },
          right: {
            label: "Fratura frágil (sem aviso)",
            tone: "bad",
            items: [
              r`Pouquíssima ou nenhuma deformação plástica macroscópica.`,
              r`A trinca avança de repente e de modo instável, quase sem absorver energia.`,
              r`Superfície plana e brilhante, por **clivagem** através dos grãos (*transgranular*) ou ao longo dos contornos de grão (*intergranular*).`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Por que defeitos derrubam tanto a resistência?",
          text: r`Pelas ligações atômicas, vidro e aço deveriam resistir a dezenas de $\text{GPa}$. Na prática, rompem bem abaixo disso porque qualquer microtrinca ou canto vivo funciona como um **concentrador de tensão**: as linhas de força que passam pela peça se espremem ao contornar a ponta aguda da trinca, multiplicando localmente a tensão aplicada.`,
        },
        {
          type: "formula",
          title: "Tensão na ponta de uma trinca elíptica",
          text: r`$$\sigma_m \approx 2\sigma_0\sqrt{\frac{a}{\rho_t}}$$ onde $\sigma_0$ é a tensão nominal aplicada longe do defeito, $\rho_t$ é o raio de curvatura da ponta da trinca e $a$ é a **metade** do comprimento de uma trinca interna (comprimento total $2a$) ou o comprimento inteiro de uma trinca de borda. Quanto menor $\rho_t$ (ponta mais afiada), maior o pico $\sigma_m$!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Amplificação de tensão numa trinca microscópica",
          open: true,
          statement: r`Uma trinca interna de comprimento total $2a = 2\,\mu\text{m}$ e raio de ponta $\rho_t = 0{,}5\text{ nm}$ sofre uma tensão nominal $\sigma_0 = 50\text{ MPa}$. Estime a tensão máxima $\sigma_m$ na ponta da trinca.`,
          understand: r`A fórmula pede a semilargura $a$ (metade de $2a$) e exige que $a$ e $\rho_t$ estejam na mesma unidade dentro da raiz quadrada.`,
          steps: [
            r`**Encontre $a$ e iguale as unidades:** como $2a = 2\,\mu\text{m}$, temos $a = 1\,\mu\text{m} = 1000\text{ nm}$.`,
            r`**Calcule o fator de amplificação $2\sqrt{a/\rho_t}$:** $$2\sqrt{\frac{1000\text{ nm}}{0{,}5\text{ nm}}} = 2\sqrt{2000} \approx 2\cdot 44{,}72 = 89{,}44.$$`,
            r`**Multiplique pela tensão nominal $\sigma_0$:** $$\sigma_m \approx 89{,}44 \cdot 50\text{ MPa} \approx 4472\text{ MPa} \approx 4{,}5\text{ GPa}.$$`,
          ],
          answer: r`$\sigma_m \approx 4{,}5\text{ GPa}$`,
          takeaway: r`Uma tensão inofensiva de $50\text{ MPa}$ virou $4{,}5\text{ GPa}$ na ponta da trinca — quase $90$ vezes maior!`,
        },
      ],
    },
    {
      id: "mecanica-fratura",
      title: "Mecânica da fratura e transição dúctil-frágil",
      blocks: [
        {
          type: "text",
          text: r`Em trincas reais bem agudas, medir o raio atômico $\rho_t$ é impraticável. A **Mecânica da Fratura** resolve isso juntando geometria, tensão aplicada e tamanho da trinca num único parâmetro: o **fator de intensidade de tensão** $K_I$.`,
        },
        {
          type: "formula",
          title: "Tenacidade à fratura e critérios de falha",
          text: r`$$K_I = Y\sigma\sqrt{\pi a}$$ A trinca se propaga de modo catastrófico quando $K_I$ atinge a **tenacidade à fratura** do material, **$K_{Ic}$** (em $\text{MPa}\cdot\text{m}^{1/2}$). Isolando cada variável, obtemos os dois critérios de projeto: $$\sigma_c = \frac{K_{Ic}}{Y\sqrt{\pi a}}, \qquad a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2$$ onde $Y$ é o fator geométrico ($Y \approx 1$ para trinca central em placa larga; $Y \approx 1{,}12$ para trinca de borda) e **$a$ deve sempre entrar em metros**. *(Referência típica de $K_{Ic}$: aços $50\text{ a }150$; ligas de Al $\sim 25$; vidros e cerâmicas $0{,}7\text{ a }5\text{ MPa}\cdot\text{m}^{1/2}$.)*`,
        },
        {
          type: "warning",
          text: r`Duas armadilhas clássicas: (1) deixar $a$ em milímetros dentro de $\sqrt{\pi a}$ — converta sempre para **metros** ($1\text{ mm} = 10^{-3}\text{ m}$); (2) esquecer de dividir por $2$ quando o enunciado der o comprimento total $2a$ de uma trinca **interna** (em trinca **de borda**, o comprimento informado já é $a$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — A inspeção por ultrassom garante segurança?",
          open: true,
          statement: r`Uma placa de aço ($K_{Ic} = 60\text{ MPa}\cdot\text{m}^{1/2}$, $Y = 1{,}12$) trabalha a $250\text{ MPa}$. O ensaio de inspeção detecta trincas de borda a partir de $2\text{ mm}$. Essa operação é segura?`,
          understand: r`Para saber se a peça está segura, calculamos a maior trinca tolerável $a_c$ sob $250\text{ MPa}$ e comparamos com o limite de detecção ($2\text{ mm}$): precisamos que a trinca crítica seja maior do que a menor trinca que conseguimos enxergar.`,
          steps: [
            r`**Aplique a fórmula de $a_c$:** $$a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2 = \frac{1}{\pi}\left(\frac{60}{1{,}12\cdot 250}\right)^2.$$`,
            r`**Resolva os parênteses e eleve ao quadrado:** $$\frac{60}{280} \approx 0{,}2143 \implies (0{,}2143)^2 \approx 0{,}04592.$$`,
            r`**Divida por $\pi$ (o resultado sai em metros porque $K_{Ic}$ está em $\text{MPa}\cdot\text{m}^{1/2}$):** $$a_c = \frac{0{,}04592}{\pi} \approx 0{,}0146\text{ m} = 14{,}6\text{ mm}.$$`,
            r`**Compare com o limite de detecção:** como $14{,}6\text{ mm} > 2\text{ mm}$, uma trinca ainda tem folga para ser detectada em inspeção antes de atingir o tamanho crítico.`,
          ],
          answer: r`Sim: $a_c \approx 14{,}6\text{ mm}$, bem acima do limite de $2\text{ mm}$`,
          takeaway: r`Ao comparar materiais sob tração, lembre também de confrontar $\sigma_c$ com $\sigma_e$: se $\sigma_c < \sigma_e$, o material fratura fragilmente *antes* de escoar; se $\sigma_c > \sigma_e$, ele escoa primeiro.`,
        },
        {
          type: "text",
          text: r`Além de trincas, a temperatura influencia muito a tenacidade. No **ensaio Charpy**, um pêndulo quebra um corpo de prova entalhado e mede a energia absorvida no impacto em várias temperaturas:`,
        },
        {
          type: "compare",
          title: "Transição dúctil-frágil: aços CCC vs. metais CFC",
          left: {
            label: "Aços CCC (têm transição)",
            tone: "bad",
            items: [
              r`Abaixo de uma **temperatura de transição**, a energia Charpy cai bruscamente e o aço passa a quebrar de forma frágil.`,
              r`Caso clássico: navios *Liberty* na 2ª Guerra partiram ao meio em mares gelados por causa do aço CCC abaixo da transição aliado a defeitos de solda e cantos vivos.`,
            ],
          },
          right: {
            label: "Metais CFC como Al e Cu (sem transição)",
            tone: "good",
            items: [
              r`Mantêm alta absorção de energia e comportamento dúctil mesmo em temperaturas criogênicas muito baixas.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Duas ligas têm uma trinca onde os cálculos dão: Liga A ($\sigma_e = 1200\text{ MPa}$, $\sigma_c = 412\text{ MPa}$) e Liga B ($\sigma_e = 800\text{ MPa}$, $\sigma_c = 1030\text{ MPa}$). Aumentando a tensão a partir de zero, o que acontece primeiro em cada liga?`,
          options: [
            {
              label: r`Ambas escoam primeiro, porque a tensão de escoamento é uma propriedade intrínseca e sempre vence a trinca`,
              feedback: r`Não! Na presença de uma trinca, a falha ocorre pelo menor valor entre $\sigma_e$ (escoar) e $\sigma_c$ (fratura frágil). Na Liga A, $\sigma_c = 412\text{ MPa}$ chega muito antes de $1200\text{ MPa}$.`,
            },
            {
              label: r`A Liga A fratura de modo frágil a $412\text{ MPa}$, enquanto a Liga B escoa a $800\text{ MPa}$`,
              correct: true,
              feedback: r`Exato! A peça falha pelo fenômeno que exigir menor tensão primeiro: na A, a trinca propaga antes do escoamento ($412 < 1200$); na B, o metal escoa antes da fratura frágil ($800 < 1030$).`,
            },
          ],
        },
      ],
    },
    {
      id: "fadiga",
      title: "Fadiga",
      blocks: [
        {
          type: "text",
          text: r`**Fadiga** é a falha progressiva sob carregamento cíclico (repetido), mesmo quando a tensão máxima fica bem abaixo do limite de escoamento. Responde por cerca de $90\%$ das falhas de componentes metálicos em serviço.`,
        },
        {
          type: "intuition",
          title: "A anatomia de uma falha por fadiga",
          text: r`A trinca quase sempre nasce na **superfície** (em um risco, filete ou canto vivo), avança um pouquinho a cada ciclo deixando **marcas de praia** (visíveis a olho nu, quando a carga varia ou para) e **estrias** (microscópicas, uma por ciclo), até que a seção sã restante não aguenta mais a carga e rompe subitamente.`,
        },
        {
          type: "formula",
          title: "Parâmetros do ciclo de tensões",
          text: r`$$\sigma_m = \frac{\sigma_{\max} + \sigma_{\min}}{2}, \qquad \sigma_a = \frac{\sigma_{\max} - \sigma_{\min}}{2}, \qquad R = \frac{\sigma_{\min}}{\sigma_{\max}}$$ onde $\sigma_m$ é a **tensão média**, $\sigma_a$ é a **amplitude de tensão** (metade da variação total) e $R$ é a **razão de tensão**. Num ciclo totalmente reverso ($\sigma_{\min} = -\sigma_{\max}$), temos $\sigma_m = 0$ e $R = -1$.`,
        },
        {
          type: "compare",
          title: "Curva S-N: Aço vs. Alumínio",
          left: {
            label: "Aços (têm limite de fadiga)",
            tone: "good",
            items: [
              r`A curva $\sigma_a \times \log N$ vira um patamar horizontal para alto $N$: é o **limite de fadiga** (em geral $0{,}35$ a $0{,}5$ do LRT).`,
              r`Operando abaixo desse patamar, a peça aguenta vida infinita sem romper por fadiga.`,
            ],
          },
          right: {
            label: "Alumínio e não ferrosos (sem patamar)",
            tone: "neutral",
            items: [
              r`A curva continua caindo indefinidamente: **não existe limite de fadiga**.`,
              r`O projeto usa a **resistência à fadiga** — tensão máxima para suportar um número-alvo de ciclos (ex.: $10^7$ ciclos).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Regra de Palmgren-Miner (dano acumulado)",
          text: r`$$\sum_i \frac{n_i}{N_i} = 1$$ Se a peça opera $n_1$ ciclos numa amplitude cuja vida na curva $S\text{-}N$ é $N_1$, depois $n_2$ ciclos onde a vida é $N_2$, e assim por diante, cada etapa consome uma fração $n_i/N_i$ da vida. A falha é prevista quando a soma chega a $1$ ($100\%$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Parâmetros do ciclo e Regra de Miner",
          open: true,
          statement: r`Um eixo oscila entre $\sigma_{\max} = 300\text{ MPa}$ e $\sigma_{\min} = 100\text{ MPa}$: ache $\sigma_m$, $\sigma_a$ e $R$. Em seguida, sabendo que outra peça já fez $10^5$ ciclos num nível com vida $N_1 = 4\times10^5$, quantos ciclos ela ainda suporta num segundo nível onde $N_2 = 10^5$?`,
          understand: r`Na primeira parte usamos as definições médias/semidiferença do ciclo; na segunda, calculamos a fração de vida gasta e deixamos o restante até completar $1$ pela regra de Miner.`,
          steps: [
            r`**Calcule $\sigma_m$, $\sigma_a$ e $R$:** $$\sigma_m = \frac{300+100}{2} = 200\text{ MPa}, \quad \sigma_a = \frac{300-100}{2} = 100\text{ MPa}, \quad R = \frac{100}{300} \approx 0{,}33.$$`,
            r`**Calcule a fração consumida na etapa 1:** $$\frac{n_1}{N_1} = \frac{10^5}{4\times10^5} = 0{,}25 \quad (25\%).$$`,
            r`**Aplique Miner para achar os ciclos restantes $n_2$:** $$0{,}25 + \frac{n_2}{10^5} = 1 \implies \frac{n_2}{10^5} = 0{,}75 \implies n_2 = 7{,}5\times10^4\text{ ciclos}.$$`,
          ],
          answer: r`$\sigma_m = 200\text{ MPa}$, $\sigma_a = 100\text{ MPa}$, $R \approx 0{,}33$; restam $7{,}5\times10^4\text{ ciclos}$`,
          pitfalls: [
            r`Confundir a amplitude $\sigma_a = \frac{\sigma_{\max}-\sigma_{\min}}{2}$ com a faixa inteira $\Delta\sigma = \sigma_{\max}-\sigma_{\min}$.`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Como melhorar a vida em fadiga:** polir a superfície (menos riscos iniciais), usar raios de concordância suaves em degraus e furos, e criar **tensões residuais de compressão na superfície** por **jateamento com granalha** ou **cementação** — assim como no vidro temperado, a compressão superficial segura as trincas fechadas.`,
          ],
        },
      ],
    },
    {
      id: "fluencia",
      title: "Fluência",
      blocks: [
        {
          type: "text",
          text: r`**Fluência** é a deformação plástica lenta, dependente do tempo, que ocorre sob carga constante em **alta temperatura** — tipicamente acima de $\sim 0{,}4\,T_f$ (com $T_f$ em **kelvin**). No calor, os átomos difundem facilmente e as discordâncias conseguem "escalar" obstáculos, fazendo a peça esticar aos poucos até romper.`,
        },
        {
          type: "recipe",
          title: "Os 3 estágios da curva de fluência (deformação × tempo)",
          steps: [
            r`**1. Primário:** após a deformação elástica imediata, a taxa de deformação vai **diminuindo** porque o material encrua.`,
            r`**2. Secundário (estacionário):** encruamento e recuperação térmica se equilibram; a taxa $\dot\varepsilon_s$ é **constante** (trecho reto e mais longo da curva, usado no projeto).`,
            r`**3. Terciário:** surgem vazios internos e empescoçamento; a taxa **acelera** rapidamente até a ruptura.`,
          ],
        },
        {
          type: "formula",
          title: "Taxa estacionária e parâmetro de Larson-Miller",
          text: r`$$\dot\varepsilon_s = K\sigma^n\exp\!\left(-\frac{Q_c}{RT}\right), \qquad P_{LM} = T\,(C + \log_{10} t_r)$$ onde $\sigma$ é a tensão aplicada, $n$ é o expoente de tensão (geralmente entre $3$ e $8$ nos metais), $Q_c$ é a energia de ativação da fluência, $R$ é a constante dos gases, $T$ é a temperatura em **kelvin**, $t_r$ é o tempo até a ruptura em **horas** e $C \approx 20$. Para uma mesma tensão, $P_{LM}$ permanece constante — permitindo estimar vidas de anos a partir de ensaios curtos em temperatura mais alta.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Sensibilidade extrema da vida em fluência com Larson-Miller",
          open: true,
          statement: r`Uma liga sob certa carga tem parâmetro de Larson-Miller $P_{LM} = 24\,000$ ($T$ em $\text{K}$, $t_r$ em horas, $C = 20$). Calcule o tempo de ruptura $t_r$ a $800\text{ K}$ e compare com $1000\text{ K}$.`,
          understand: r`Com a tensão fixa, $P_{LM}$ não muda. Isolamos $\log_{10} t_r = \dfrac{P_{LM}}{T} - C$ para achar $t_r = 10^{\log_{10} t_r}$ nas duas temperaturas.`,
          steps: [
            r`**A $T = 800\text{ K}$:** $$\log_{10} t_r = \frac{24\,000}{800} - 20 = 30 - 20 = 10 \implies t_r = 10^{10}\text{ h}\ (\text{vida praticamente infinita}).$$`,
            r`**A $T = 1000\text{ K}$:** $$\log_{10} t_r = \frac{24\,000}{1000} - 20 = 24 - 20 = 4 \implies t_r = 10^4\text{ h} \approx 1{,}1\text{ ano}.$$`,
          ],
          answer: r`$10^{10}\text{ h}$ a $800\text{ K}$ e $10^4\text{ h}$ ($\approx 1{,}1\text{ ano}$) a $1000\text{ K}$`,
          takeaway: r`Apenas $200\text{ K}$ a mais reduziram a vida útil em **um milhão de vezes** — em fluência, temperatura e tensão não perdoam excessos.`,
        },
        {
          type: "checkpoint",
          question: r`Na equação $\dot\varepsilon_s = K\sigma^n\exp(-Q_c/RT)$ com $n = 5$, se a tensão aplicada $\sigma$ aumentar $20\%$ mantendo a mesma temperatura, o que acontece com a taxa de fluência estacionária $\dot\varepsilon_s$?`,
          options: [
            {
              label: r`Aumenta cerca de $20\%$ também`,
              feedback: r`Isso só valeria se $\dot\varepsilon_s$ fosse proporcional a $\sigma^1$. Como a tensão está elevada a $n=5$, o efeito é exponencialmente amplificado pela potência.`,
            },
            {
              label: r`Aumenta para cerca de $2{,}5$ vezes o valor original`,
              correct: true,
              feedback: r`Isso mesmo! Multiplicar $\sigma$ por $1{,}2$ multiplica $\dot\varepsilon_s$ por $(1{,}2)^5 \approx 2{,}49$ — um aumento de $20\%$ na tensão mais que dobra a velocidade de deformação.`,
            },
            {
              label: r`Diminui, porque o expoente negativo na exponencial domina`,
              feedback: r`A exponencial depende apenas de $T$ e $Q_c$, que ficaram constantes; ao subir $\sigma$, $\sigma^5$ sobe muito.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fratura com muita deformação, superfície em taça e cone. Dúctil ou frágil?`, r`Aspecto da superfície.`, [r`Taça e cone com microcavidades é dúctil.`], r`Dúctil`),
      ex(r`O que mede o ensaio Charpy?`, r`Martelo pendular.`, [r`A energia absorvida no impacto de um corpo entalhado.`], r`Energia de impacto (tenacidade ao entalhe)`),
      ex(r`Ciclo entre $\sigma_{max}=200$ e $\sigma_{min}=-200$ MPa. Amplitude e razão $R$?`, r`$\sigma_a=\frac{\sigma_{max}-\sigma_{min}}2$.`, [r`$\sigma_a=200$; $R=-1$.`], r`$\sigma_a=200$ MPa e $R=-1$`),
      ex(r`Falha sob carga constante, a alta temperatura, ao longo de anos. Que mecanismo?`, r`Tempo + temperatura.`, [r`Deformação lenta a quente: fluência.`], r`Fluência`),
      ex(r`O alumínio tem limite de fadiga?`, r`Curva S-N.`, [r`A curva do alumínio continua caindo; não há patamar.`], r`Não`),
    ],
    [
      ex(r`Placa com trinca central de $2a=20$ mm sob $200$ MPa, $Y=1$. $K_I$?`, r`$a=10$ mm.`, [r`$200\sqrt{\pi\cdot0{,}01}=200\cdot0{,}1772$.`], r`$\approx35{,}4$ MPa·m$^{1/2}$`),
      ex(r`Aço com $K_{Ic}=50$ MPa·m$^{1/2}$ e trinca de borda $a=5$ mm ($Y=1{,}1$). Tensão crítica?`, r`$\frac{K_{Ic}}{Y\sqrt{\pi a}}$.`, [r`$\sqrt{\pi\cdot0{,}005}=0{,}1253$.`, r`$\frac{50}{1{,}1\cdot0{,}1253}$.`], r`$\approx363$ MPa`),
      ex(r`Ciclo com $\sigma_{max}=300$ e $\sigma_{min}=100$ MPa. Tensão média e amplitude?`, r`Média e meia-diferença.`, [r`$\sigma_m=200$; $\sigma_a=100$.`], r`$\sigma_m=200$ MPa e $\sigma_a=100$ MPa`),
      ex(r`Miner: $10^4$ ciclos onde $N=5\times10^4$ e $2\times10^5$ ciclos onde $N=10^6$. Fração de vida consumida?`, r`$\sum n/N$.`, [r`$0{,}2+0{,}2$.`], r`$40\%$`),
      ex(r`Por que jateamento com granalha melhora a vida em fadiga?`, r`Tipo de tensão residual.`, [r`Cria tensões residuais de compressão na superfície, que dificultam abrir e crescer trincas.`], r`Introduz compressão na superfície`),
    ],
    [
      ex(r`Cerâmica com $K_{Ic}=3$ MPa·m$^{1/2}$ sob $100$ MPa ($Y=1$). Maior trinca interna tolerada (comprimento total)?`, r`$a_c=\frac1\pi(K/\sigma)^2$ é a metade.`, [r`$\frac1\pi\cdot0{,}03^2=2{,}86\times10^{-4}$ m.`, r`Total $2a=0{,}57$ mm.`], r`$\approx0{,}57$ mm`),
      ex(r`Trinca de $2a=2$ μm com raio de ponta $0{,}5$ nm sob $50$ MPa. Tensão na ponta?`, r`$2\sigma_0\sqrt{a/\rho_t}$, $a=1$ μm.`, [r`$\sqrt{\frac{1000}{0{,}5}}=44{,}7$.`, r`$2\cdot50\cdot44{,}7$.`], r`$\approx4{,}5$ GPa`),
      ex(r`Larson-Miller: $P=24\,000$ (K, h, $C=20$) a $800$ K. Tempo de ruptura?`, r`$\log t=P/T-C$.`, [r`$\frac{24\,000}{800}=30$; $\log t=10$.`], r`$10^{10}$ h (vida praticamente infinita)`),
      ex(r`Mesma peça, mesmo $P=24\,000$, a $1000$ K. Tempo de ruptura?`, r`$\log t=24-20$.`, [r`$\log t=4$.`], r`$10^4$ h ($\approx1{,}1$ ano)`),
      ex(r`Por que navios Liberty romperam ao meio em mares gelados na Segunda Guerra?`, r`Aço CCC e temperatura.`, [r`O aço abaixo da temperatura de transição dúctil-frágil se comportou de forma frágil.`, r`Somam-se soldas com defeitos e cantos vivos (concentradores).`], r`Transição dúctil-frágil do aço no frio, com concentradores de tensão`),
    ],
    [
      ex(r`Uma placa de aço ($K_{Ic}=60$ MPa·m$^{1/2}$, $Y=1{,}12$) trabalha a $250$ MPa. A inspeção detecta trincas de borda a partir de $2$ mm. É seguro?`, r`Ache $a_c$ e compare.`, [r`$a_c=\frac1\pi\left(\frac{60}{1{,}12\cdot250}\right)^2=\frac{0{,}0459}{\pi}$.`, r`$a_c=14{,}6$ mm $>2$ mm.`], r`Sim: a trinca crítica é $\approx14{,}6$ mm, bem acima do limite de detecção`),
      ex(r`Duas ligas: A com $\sigma_e=1200$ e $K_{Ic}=40$; B com $\sigma_e=800$ e $K_{Ic}=100$ MPa·m$^{1/2}$. Com trinca de $3$ mm ($Y=1$), qual falha primeiro sob tensão crescente?`, r`Compare $\sigma_c$ com $\sigma_e$.`, [r`$\sqrt{\pi\cdot0{,}003}=0{,}0971$.`, r`A: $\sigma_c=412$ MPa, fratura antes de escoar. B: $\sigma_c=1030>800$, escoa primeiro.`], r`A fratura de forma frágil a $\approx412$ MPa; B escoa antes de fraturar`),
      ex(r`Uma peça faz $10^5$ ciclos a $\sigma_a$ com $N=4\times10^5$. Quantos ciclos ainda aguenta a outra amplitude com $N=10^5$?`, r`Miner.`, [r`Consumido: $0{,}25$; resta $0{,}75$.`, r`$0{,}75\cdot10^5$.`], r`$7{,}5\times10^4$ ciclos`),
      ex(r`Fluência: $\dot\varepsilon_s=K\sigma^n$ com $n=5$. Se a tensão aumenta $20\%$, quanto aumenta a taxa?`, r`$(1{,}2)^5$.`, [r`$1{,}2^5=2{,}49$.`], r`Aumenta $\approx2{,}5$ vezes`),
      ex(r`Por que vidros temperados são mais resistentes que vidros comuns?`, r`Compressão superficial.`, [r`O resfriamento rápido da superfície a deixa em compressão; a trinca precisa vencer essa compressão para abrir.`], r`A superfície fica em compressão, o que fecha as trincas superficiais`),
    ],
  ],
  moreTopics: [],
};
