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
      id: "pontuais",
      title: "Defeitos pontuais e soluções sólidas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Lacuna:** posição da rede sem átomo. Sempre existe em equilíbrio, e aumenta com a temperatura.`,
            r`**Autointersticial:** átomo do próprio metal fora da posição de rede; raro, porque distorce muito.`,
            r`**Solução sólida substitucional:** o soluto ocupa o lugar do solvente (Cu-Ni). Regras de Hume-Rothery: raios diferentes em menos de $15\%$, mesma estrutura cristalina, eletronegatividades e valências parecidas.`,
            r`**Solução sólida intersticial:** átomos pequenos (C, N, H) nos vãos entre os átomos (C no ferro).`,
          ],
        },
        {
          type: "formula",
          title: "Lacunas em equilíbrio",
          text: r`$$N_l=N\exp\left(-\frac{Q_l}{kT}\right),\qquad N=\frac{N_A\,\rho}{A}$$ $k=8{,}62\times10^{-5}$ eV/K; $Q_l$ é a energia de formação de uma lacuna.`,
        },
      ],
    },
    {
      id: "discordancias",
      title: "Discordâncias e escorregamento",
      blocks: [
        {
          type: "text",
          text: r`Uma **discordância** é um defeito em linha. Na **aresta**, há um semiplano extra de átomos; na **espiral**, os planos se ligam em hélice. O **vetor de Burgers** $\vec b$ mede a distorção. A deformação plástica dos metais acontece porque discordâncias se movem, rompendo poucas ligações de cada vez, e não planos inteiros de uma só vez.`,
        },
        {
          type: "text",
          text: r`Um **sistema de escorregamento** é um plano compacto mais uma direção compacta nele: na CFC, $\{111\}\langle110\rangle$ ($12$ sistemas); na CCC, $\{110\}\langle111\rangle$ (e outros); na HC, poucos sistemas no plano basal.`,
        },
        {
          type: "formula",
          title: "Lei de Schmid",
          text: r`$$\tau_R=\sigma\cos\phi\cos\lambda$$ $\phi$: ângulo entre a carga e a normal ao plano; $\lambda$: entre a carga e a direção de escorregamento. O escoamento começa quando $\tau_R$ atinge a tensão crítica $\tau_{crss}$: $\sigma_e=\frac{\tau_{crss}}{(\cos\phi\cos\lambda)_{max}}$.`,
        },
      ],
    },
    {
      id: "resistencia",
      title: "Como aumentar a resistência",
      blocks: [
        {
          type: "text",
          text: r`Tudo que **atrapalha o movimento das discordâncias** aumenta a resistência (e geralmente diminui a ductilidade).`,
        },
        {
          type: "list",
          items: [
            r`**Refino de grão:** contornos de grão bloqueiam discordâncias.`,
            r`**Solução sólida:** átomos de soluto distorcem a rede e prendem as discordâncias.`,
            r`**Encruamento** (trabalho a frio): deformar multiplica discordâncias, que se emaranham.`,
            r`**Precipitação:** partículas finas de segunda fase no caminho das discordâncias.`,
          ],
        },
        {
          type: "formula",
          title: "Hall-Petch e trabalho a frio",
          text: r`$$\sigma_e=\sigma_0+k_e\,d^{-1/2},\qquad \%TF=\frac{A_0-A_d}{A_0}\times100$$`,
        },
        {
          type: "text",
          text: r`**Recozimento** desfaz o encruamento: **recuperação** (alívio de tensões, rearranjo de discordâncias), **recristalização** (novos grãos sem deformação, em geral a $0{,}3$ a $0{,}5$ de $T_{fusão}$ em kelvin) e **crescimento de grão**.`,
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
      id: "fratura",
      title: "Fratura dúctil e frágil",
      blocks: [
        {
          type: "list",
          items: [
            r`**Dúctil:** grande deformação plástica antes de romper, trinca lenta e estável, superfície em "taça e cone" com microcavidades (dimples). Avisa antes de falhar.`,
            r`**Frágil:** pouca ou nenhuma deformação, trinca rápida e instável. Superfície plana, com marcas de clivagem (transgranular) ou contornos de grão visíveis (intergranular).`,
          ],
        },
        {
          type: "text",
          text: r`A resistência real dos materiais é muito menor que a teórica porque **defeitos concentram tensão**. Numa trinca elíptica de comprimento $2a$ e raio de ponta $\rho_t$, a tensão na ponta é $\sigma_m\approx2\sigma_0\sqrt{a/\rho_t}$.`,
        },
      ],
    },
    {
      id: "mecanica-fratura",
      title: "Mecânica da fratura",
      blocks: [
        {
          type: "formula",
          title: "Tenacidade à fratura",
          text: r`$$K_I=Y\sigma\sqrt{\pi a}$$ A trinca cresce quando $K_I$ atinge $K_{Ic}$ (tenacidade à fratura em deformação plana). $Y\approx1$ para trinca central numa placa larga; $a$ é o comprimento da trinca de borda ou metade da trinca interna.`,
        },
        {
          type: "list",
          items: [
            r`Tensão crítica para uma trinca $a$: $\sigma_c=\frac{K_{Ic}}{Y\sqrt{\pi a}}$.`,
            r`Maior trinca tolerada sob $\sigma$: $a_c=\frac1\pi\left(\frac{K_{Ic}}{Y\sigma}\right)^2$.`,
            r`Valores típicos: aços $50$ a $150$ MPa·m$^{1/2}$; alumínio $\sim25$; vidro e cerâmicos $0{,}7$ a $5$.`,
          ],
        },
        {
          type: "text",
          text: r`**Transição dúctil-frágil:** aços CCC perdem tenacidade abaixo de uma certa temperatura. O ensaio **Charpy** mede a energia de impacto em função da temperatura. Metais CFC (Al, Cu) não têm essa transição.`,
        },
      ],
    },
    {
      id: "fadiga",
      title: "Fadiga",
      blocks: [
        {
          type: "text",
          text: r`**Fadiga** é a falha sob tensão cíclica, abaixo do escoamento. A trinca nasce na superfície (riscos, cantos), cresce a cada ciclo (deixa **marcas de praia** e **estrias**) e rompe de repente. Responde por cerca de $90\%$ das falhas de metais em serviço.`,
        },
        {
          type: "formula",
          title: "Parâmetros do ciclo",
          text: r`$$\sigma_m=\frac{\sigma_{max}+\sigma_{min}}2,\quad \sigma_a=\frac{\sigma_{max}-\sigma_{min}}2,\quad R=\frac{\sigma_{min}}{\sigma_{max}}$$`,
        },
        {
          type: "list",
          items: [
            r`**Curva S-N:** amplitude contra número de ciclos até a falha. Aços têm **limite de fadiga** (abaixo dele, vida infinita), em torno de $0{,}35$ a $0{,}5$ do LRT; o alumínio não tem.`,
            r`**Regra de Miner:** falha quando $\sum\frac{n_i}{N_i}=1$.`,
            r`Melhora a vida em fadiga: bom acabamento, raios de concordância, jateamento com granalha (tensões residuais de compressão), cementação.`,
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
          text: r`**Fluência** é a deformação lenta sob carga constante a alta temperatura (acima de $\sim0{,}4\,T_f$). A curva tem estágio primário (taxa cai), secundário (taxa constante, o mais longo) e terciário (taxa sobe até a ruptura).`,
        },
        {
          type: "formula",
          title: "Taxa de fluência e Larson-Miller",
          text: r`$$\dot\varepsilon_s=K\sigma^n\exp\left(-\frac{Q_c}{RT}\right),\qquad P_{LM}=T\,(C+\log t_r)$$ com $T$ em kelvin, $t_r$ em horas e $C\approx20$.`,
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
