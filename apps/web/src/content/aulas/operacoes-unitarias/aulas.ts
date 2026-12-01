import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const bombasCompressores: Lesson = {
  slug: "bombas-e-compressores",
  title: "Bombas e Compressores",
  summary: "Sistemas de bombeamento, potência, NPSH, associação de bombas e compressão de gases em um ou mais estágios.",
  goals: [
    "Calcular altura manométrica e potência de bombas",
    "Escolher entre bombas centrífugas e de deslocamento positivo",
    "Calcular temperatura de descarga e trabalho de compressão",
    "Entender a compressão em estágios com resfriamento intermediário",
  ],
  sections: [
    {
      id: "bombas",
      title: "Bombas",
      blocks: [
        {
          type: "formula",
          title: "Altura manométrica e potência",
          text: r`$$H=\Delta z+\frac{\Delta p}{\rho g}+\frac{\Delta V^2}{2g}+h_L,\qquad P=\frac{\rho gQH}{\eta}.$$`,
        },
        {
          type: "list",
          items: [
            r`**Centrífugas:** vazão alta e contínua; a vazão cai quando a pressão de descarga sobe. Controladas por válvula ou inversor de frequência.`,
            r`**Deslocamento positivo** (pistão, engrenagem, diafragma): vazão quase fixa, qualquer que seja a pressão; boas para fluidos viscosos e dosagem. Nunca opere com a descarga fechada: precisam de válvula de alívio.`,
            r`O ponto de operação é o cruzamento das curvas da bomba e do sistema. Em **série** somam-se as alturas; em **paralelo**, as vazões.`,
            r`Evite cavitação garantindo $NPSH_{disp}>NPSH_{req}$.`,
          ],
        },
      ],
    },
    {
      id: "compressores",
      title: "Compressores",
      blocks: [
        {
          type: "text",
          text: r`Gases são compressíveis: comprimir aumenta a pressão **e** a temperatura. A **razão de compressão** é $r=\frac{p_2}{p_1}$ (pressões absolutas). Tipos: alternativos (altas razões), parafuso, centrífugos e axiais (grandes vazões).`,
        },
        {
          type: "formula",
          title: "Compressão isentrópica de gás ideal",
          text: r`$$T_2=T_1\,r^{(k-1)/k},\qquad w_s=c_p(T_2-T_1),$$ com $k=1{,}4$ para o ar ($c_p\approx1005$ J/(kg·K)). O trabalho real é $\frac{w_s}{\eta_s}$.`,
        },
        {
          type: "text",
          text: r`Em **múltiplos estágios** com resfriamento intermediário até a temperatura inicial, o trabalho total é mínimo quando todos os estágios têm a mesma razão: $r_{estágio}=r^{1/n}$. Isso economiza energia e evita temperaturas de descarga perigosas.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O que é altura manométrica?`, r`Energia por peso.`, [r`Energia que a bomba dá a cada unidade de peso de fluido, em metros.`], r`Energia fornecida por peso de fluido`),
      ex(r`Bomba para fluido muito viscoso em dosagem precisa: centrífuga ou de deslocamento positivo?`, r`Vazão fixa.`, [r`Deslocamento positivo.`], r`Deslocamento positivo`),
      ex(r`Defina razão de compressão.`, r`Pressões absolutas.`, [r`$\frac{p_2}{p_1}$.`], r`$r=p_2/p_1$`),
      ex(r`Por que usar resfriamento entre estágios?`, r`Temperatura e trabalho.`, [r`Gás mais frio é mais denso e exige menos trabalho; limita a temperatura.`], r`Reduz trabalho e temperatura`),
      ex(r`Por que uma bomba de deslocamento positivo precisa de válvula de alívio?`, r`Descarga fechada.`, [r`A pressão subiria até romper algo.`], r`Para não romper com a descarga bloqueada`),
    ],
    [
      ex(r`Elevar água $15$ m com $5$ m de perdas, entre tanques abertos. Altura?`, r`$\Delta z+h_L$.`, [r`$15+5$.`], r`$20$ m`),
      ex(r`$Q=0{,}01$ m³/s de água, $H=20$ m, $\eta=0{,}7$. Potência?`, r`$\frac{\rho gQH}{\eta}$.`, [r`$\frac{9810\cdot0{,}2}{0{,}7}$.`], r`$\approx2{,}8$ kW`),
      ex(r`Ar a $300$ K comprimido isentropicamente com $r=4$. $T_2$?`, r`$r^{0{,}2857}$.`, [r`$300\cdot1{,}486$.`], r`$\approx446$ K`),
      ex(r`Razão total $9$ em dois estágios ótimos. Razão por estágio?`, r`$\sqrt9$.`, [r`$3$.`], r`$3$`),
      ex(r`O que acontece com a vazão de uma centrífuga se a pressão de descarga sobe?`, r`Curva da bomba.`, [r`Cai.`], r`Diminui`),
    ],
    [
      ex(r`Trabalho isentrópico para comprimir ar de $300$ a $446$ K.`, r`$c_p\Delta T$.`, [r`$1005\cdot146$.`], r`$\approx147$ kJ/kg`),
      ex(r`Com $\eta_s=0{,}8$ e $0{,}5$ kg/s, potência real?`, r`$\frac{w_s}{\eta}\dot m$.`, [r`$\frac{147}{0{,}8}\cdot0{,}5$.`], r`$\approx92$ kW`),
      ex(r`Ar de $300$ K com $r=9$: trabalho em um estágio e em dois (resfriando a $300$ K).`, r`$T_2=300\cdot9^{0{,}2857}$ e $300\cdot3^{0{,}2857}$.`, [r`Um estágio: $T_2\approx562$ K, $w\approx263$ kJ/kg.`, r`Dois: $T_2\approx411$ K cada, $w\approx2\cdot111$.`], r`$\approx263$ contra $\approx222$ kJ/kg`),
      ex(r`Duas bombas iguais em paralelo num sistema com muita perda. A vazão dobra?`, r`Curva do sistema.`, [r`Não: a perda cresce com $Q^2$ e o novo ponto tem menos que o dobro.`], r`Não, aumenta menos que o dobro`),
      ex(r`Por que a temperatura de descarga limita a razão num estágio?`, r`Óleo e materiais.`, [r`Temperaturas altas degradam o lubrificante e podem causar ignição.`], r`Segurança e lubrificação`),
    ],
    [
      ex(r`O que é o espaço morto num compressor alternativo?`, r`Eficiência volumétrica.`, [r`Volume que sobra no fim do curso; o gás nele reexpande e reduz a aspiração.`], r`Reduz a eficiência volumétrica`),
      ex(r`O que é o surge num compressor centrífugo?`, r`Vazão baixa.`, [r`Instabilidade com refluxo periódico quando a vazão cai abaixo de um limite.`], r`Instabilidade em vazão baixa`),
      ex(r`Com o inversor, a rotação da bomba cai $20\%$. Potência?`, r`$P\propto N^3$.`, [r`$0{,}8^3$.`], r`Cai para $\approx51\%$`),
      ex(r`Compressão isotérmica gasta mais ou menos que isentrópica?`, r`Gás mais frio.`, [r`Menos: é o limite ideal que o resfriamento busca.`], r`Menos`),
      ex(r`Trabalho isotérmico ideal por kg de ar de $300$ K com $r=9$ ($R=287$).`, r`$RT\ln r$.`, [r`$287\cdot300\cdot2{,}197$.`], r`$\approx189$ kJ/kg`),
    ],
  ],
  moreTopics: [],
};

export const sistemasParticulados: Lesson = {
  slug: "sistemas-particulados",
  title: "Sistemas Particulados",
  summary: "Tamanho e forma de partículas, distribuições, peneiramento, leitos porosos (Ergun) e fluidização.",
  goals: [
    "Caracterizar partículas por tamanho e esfericidade",
    "Calcular diâmetros médios e área específica",
    "Calcular a perda de carga em leitos com Ergun",
    "Determinar as condições de fluidização",
  ],
  sections: [
    {
      id: "caracterizacao",
      title: "Caracterização",
      blocks: [
        {
          type: "list",
          items: [
            r`**Diâmetro equivalente:** de peneira, de volume (esfera de mesmo volume) ou de Stokes.`,
            r`**Esfericidade** $\phi=\frac{\text{área da esfera de mesmo volume}}{\text{área da partícula}}$: $1$ para esferas, $\approx0{,}81$ para cubos, menor para lascas.`,
            r`**Área específica** (por volume de sólido): $a=\frac{6}{\phi d}$.`,
          ],
        },
        {
          type: "formula",
          title: "Diâmetro médio de Sauter",
          text: r`$$d_{32}=\frac{1}{\sum x_i/d_i},$$ com $x_i$ a fração mássica de cada faixa. Tem a mesma razão volume/área da amostra e é o usado em leitos e reações.`,
        },
        {
          type: "text",
          text: r`No **peneiramento**, a amostra passa por uma série de peneiras (Tyler, ASTM). Quanto maior o número de "mesh", menor a abertura. Os dados viram curvas de fração retida e acumulada passante, ajustadas por modelos como Rosin-Rammler.`,
        },
      ],
    },
    {
      id: "leitos",
      title: "Leitos porosos",
      blocks: [
        {
          type: "text",
          text: r`A **porosidade** $\varepsilon$ é a fração de vazios do leito (esferas soltas: $\approx0{,}4$). A velocidade superficial $V$ é a vazão dividida pela área da coluna vazia.`,
        },
        {
          type: "formula",
          title: "Equação de Ergun",
          text: r`$$\frac{\Delta p}{L}=150\frac{\mu V(1-\varepsilon)^2}{\varepsilon^3(\phi d)^2}+1{,}75\frac{\rho V^2(1-\varepsilon)}{\varepsilon^3\phi d}.$$ O primeiro termo (viscoso, Kozeny-Carman) domina em velocidades baixas; o segundo, em altas.`,
        },
      ],
    },
    {
      id: "fluidizacao",
      title: "Fluidização",
      blocks: [
        {
          type: "text",
          text: r`Aumentando a vazão de fluido para cima, chega-se a um ponto em que a queda de pressão iguala o peso aparente do leito: as partículas ficam suspensas e o leito se comporta como um líquido.`,
        },
        {
          type: "formula",
          title: "Condição de fluidização",
          text: r`$\frac{\Delta p}{L}=(1-\varepsilon)(\rho_p-\rho)g$. Para partículas pequenas (regime viscoso): $$V_{mf}\approx\frac{(\rho_p-\rho)g\,(\phi d)^2\,\varepsilon_{mf}^3}{150\,\mu\,(1-\varepsilon_{mf})}.$$ Acima de $V_{mf}$ a queda de pressão fica constante; aumentando ainda mais, surgem bolhas e, no limite, arraste.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Esfericidade de uma esfera.`, r`Definição.`, [r`Ela mesma.`], r`$1$`),
      ex(r`O que é porosidade de um leito?`, r`Vazios.`, [r`Volume de vazios sobre volume total.`], r`Fração de vazios`),
      ex(r`Maior número de mesh significa abertura maior ou menor?`, r`Fios por polegada.`, [r`Mais fios, furos menores.`], r`Menor`),
      ex(r`Defina o diâmetro de Sauter.`, r`Volume/área.`, [r`$\frac{1}{\sum x_i/d_i}$.`], r`$d_{32}=1/\sum(x_i/d_i)$`),
      ex(r`O que é fluidização?`, r`Partículas suspensas.`, [r`Estado em que o fluido ascendente sustenta o peso das partículas.`], r`Leito suspenso pelo fluido`),
    ],
    [
      ex(r`Esfericidade de um cubo.`, r`Esfera de mesmo volume: $d=1{,}241a$.`, [r`$\frac{\pi(1{,}241a)^2}{6a^2}=\frac{4{,}84}{6}$.`], r`$\approx0{,}81$`),
      ex(r`Metade da massa com $1$ mm e metade com $2$ mm. $d_{32}$?`, r`$\frac{1}{0{,}5/1+0{,}5/2}$.`, [r`$\frac{1}{0{,}75}$.`], r`$\approx1{,}33$ mm`),
      ex(r`Área específica de esferas de $1$ mm.`, r`$\frac6d$.`, [r`$\frac{6}{10^{-3}}$.`], r`$6000$ m²/m³`),
      ex(r`Leito de $1$ L com $0{,}6$ L de sólidos. Porosidade?`, r`Vazios.`, [r`$0{,}4$.`], r`$0{,}4$`),
      ex(r`Leito de $1$ m, $\varepsilon=0{,}4$, $\rho_p=2500$, fluidizado com água. $\Delta p$?`, r`$(1-\varepsilon)(\rho_p-\rho)gL$.`, [r`$0{,}6\cdot1500\cdot9{,}81$.`], r`$\approx8{,}8$ kPa`),
    ],
    [
      ex(r`Ergun, termo viscoso: $\mu=10^{-3}$, $V=10^{-3}$ m/s, $\varepsilon=0{,}4$, $d=1$ mm, $\phi=1$. $\frac{\Delta p}{L}$?`, r`$150\frac{\mu V(1-\varepsilon)^2}{\varepsilon^3d^2}$.`, [r`$150\cdot\frac{10^{-6}\cdot0{,}36}{0{,}064\cdot10^{-6}}$.`], r`$\approx844$ Pa/m`),
      ex(r`E o termo inercial nessas condições ($\rho=1000$)?`, r`$1{,}75\frac{\rho V^2(1-\varepsilon)}{\varepsilon^3d}$.`, [r`$1{,}75\cdot\frac{10^{-3}\cdot0{,}6}{0{,}064\cdot10^{-3}}$.`], r`$\approx16$ Pa/m (desprezível)`),
      ex(r`O que acontece com $\Delta p$ ao aumentar a vazão depois de fluidizar?`, r`Peso do leito.`, [r`Fica constante: o leito expande.`], r`Fica constante`),
      ex(r`Por que lascas têm baixa esfericidade?`, r`Área.`, [r`Para o mesmo volume, têm muito mais área que uma esfera.`], r`Muita área para o volume`),
      ex(r`Qual termo de Ergun domina em velocidades altas?`, r`$V^2$.`, [r`O inercial.`], r`O de Burke-Plummer ($V^2$)`),
    ],
    [
      ex(r`$V_{mf}$ para areia de $0{,}1$ mm ($\rho_p=2500$) com ar ($\mu=1{,}8\times10^{-5}$), $\varepsilon_{mf}=0{,}45$.`, r`Regime viscoso.`, [r`$\frac{2499\cdot9{,}81\cdot10^{-8}\cdot0{,}091}{150\cdot1{,}8\times10^{-5}\cdot0{,}55}$.`], r`$\approx1{,}5$ cm/s`),
      ex(r`Dobrando o diâmetro das partículas (regime viscoso), $V_{mf}$...`, r`$d^2$.`, [r`$4$ vezes.`], r`Quadruplica`),
      ex(r`Dobrando o diâmetro das partículas num leito fixo (regime viscoso), $\Delta p$...`, r`$\frac{1}{d^2}$.`, [r`Cai a $\frac14$.`], r`Cai a $\frac14$`),
      ex(r`Vantagens de leitos fluidizados em reatores.`, r`Mistura.`, [r`Temperatura uniforme, ótima troca de calor e fácil retirada de sólidos.`], r`Boa mistura e troca de calor`),
      ex(r`Como a porosidade afeta $\Delta p$ no regime viscoso?`, r`$\frac{(1-\varepsilon)^2}{\varepsilon^3}$.`, [r`De $0{,}4$ para $0{,}5$: fator cai de $5{,}6$ para $2$.`], r`Cai muito com $\varepsilon$ maior`),
    ],
  ],
  moreTopics: [],
};

export const separacaoParticulas: Lesson = {
  slug: "equipamentos-de-separacao-de-particulas",
  title: "Equipamentos de Separação de Partículas",
  summary: "Sedimentação, centrífugas, ciclones e filtração, com eficiência de coleta e dimensionamento.",
  goals: [
    "Calcular velocidades terminais e dimensionar decantadores",
    "Usar o fator G de centrífugas",
    "Estimar o diâmetro de corte e a eficiência de ciclones",
    "Analisar filtração com a equação de Ruth",
  ],
  sections: [
    {
      id: "sedimentacao",
      title: "Sedimentação e centrifugação",
      blocks: [
        {
          type: "formula",
          title: "Velocidade terminal (Stokes)",
          text: r`$v_t=\frac{(\rho_p-\rho)gd^2}{18\mu}$, válida para $Re<1$. Partículas finas caem muito devagar.`,
        },
        {
          type: "text",
          text: r`**Decantador contínuo (Hazen):** uma partícula é removida se $v_t\ge\frac{Q}{A}$, a taxa de aplicação superficial. A área necessária é $A=\frac{Q}{v_t}$ e não depende da profundidade.`,
        },
        {
          type: "formula",
          title: "Centrífugas",
          text: r`A gravidade vira $\omega^2r$. Fator $G=\frac{\omega^2r}{g}$; a velocidade de sedimentação fica multiplicada por $G$.`,
        },
      ],
    },
    {
      id: "ciclones",
      title: "Ciclones e eficiência",
      blocks: [
        {
          type: "text",
          text: r`No **ciclone**, o gás entra tangencialmente e gira; as partículas são jogadas contra a parede e descem. Não tem peças móveis e é bom para partículas acima de $\sim5$ μm.`,
        },
        {
          type: "formula",
          title: "Diâmetro de corte (Lapple)",
          text: r`$$d_{50}=\sqrt{\frac{9\mu b}{2\pi N_eV_i(\rho_p-\rho)}},$$ o tamanho coletado com $50\%$ de eficiência ($b$: largura da entrada; $N_e$: voltas; $V_i$: velocidade de entrada).`,
        },
        {
          type: "text",
          text: r`**Eficiência global:** $\eta=\sum x_i\eta_i$, ponderando a eficiência de cada faixa de tamanho pela fração mássica. Para partículas finas: filtros de manga, precipitadores eletrostáticos e lavadores.`,
        },
      ],
    },
    {
      id: "filtracao",
      title: "Filtração",
      blocks: [
        {
          type: "formula",
          title: "Equação de Ruth (pressão constante)",
          text: r`$$\frac{t}{V}=\frac{K}{2}V+B,\quad K=\frac{\mu\alpha c}{A^2\Delta p},\quad B=\frac{\mu R_m}{A\Delta p}.$$ Com dados de laboratório, $\frac tV$ contra $V$ é uma reta: a inclinação dá a resistência da torta ($\alpha$) e o intercepto, a do meio filtrante ($R_m$).`,
        },
        {
          type: "text",
          text: r`Tortas **compressíveis** têm $\alpha=\alpha_0\Delta p^s$: aumentar a pressão ajuda menos do que o esperado.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Velocidade terminal pela lei de Stokes.`, r`Fórmula.`, [r`$\frac{(\rho_p-\rho)gd^2}{18\mu}$.`], r`$v_t=(\rho_p-\rho)gd^2/(18\mu)$`),
      ex(r`O que é o fator $G$ de uma centrífuga?`, r`Aceleração relativa.`, [r`$\frac{\omega^2r}{g}$.`], r`$\omega^2r/g$`),
      ex(r`A área de um decantador depende da profundidade?`, r`Hazen.`, [r`Não: só de $Q$ e $v_t$.`], r`Não`),
      ex(r`O que é o diâmetro de corte de um ciclone?`, r`$50\%$.`, [r`Tamanho coletado com $50\%$ de eficiência.`], r`$d_{50}$: coletado pela metade`),
      ex(r`Entra $100$ g/min de pó e saem $5$ g/min. Eficiência?`, r`Retido sobre entrada.`, [r`$\frac{95}{100}$.`], r`$95\%$`),
    ],
    [
      ex(r`Partícula de $50$ μm, $\rho_p=2000$, na água. $v_t$?`, r`Stokes.`, [r`$\frac{1000\cdot9{,}81\cdot2{,}5\times10^{-9}}{0{,}018}$.`], r`$\approx1{,}4$ mm/s`),
      ex(r`Decantador para $0{,}01$ m³/s com $v_t=1$ mm/s. Área?`, r`$\frac{Q}{v_t}$.`, [r`$\frac{0{,}01}{0{,}001}$.`], r`$10$ m²`),
      ex(r`Centrífuga a $3000$ rpm com $r=0{,}1$ m. Fator $G$?`, r`$\omega\approx314$ rad/s.`, [r`$\frac{314^2\cdot0{,}1}{9{,}81}$.`], r`$\approx1000$`),
      ex(r`Nessa centrífuga, a partícula de $1{,}4$ mm/s sedimenta a que velocidade?`, r`Multiplique por $G$.`, [r`$1{,}4\cdot1000$.`], r`$\approx1{,}4$ m/s`),
      ex(r`Metade da massa com $\eta=0{,}9$ e metade com $\eta=0{,}5$. Eficiência global?`, r`Média ponderada.`, [r`$0{,}45+0{,}25$.`], r`$70\%$`),
    ],
    [
      ex(r`Filtração com $\frac tV=2000V+500$ (s/m³). Tempo para $0{,}5$ m³?`, r`$t=2000V^2+500V$.`, [r`$500+250$.`], r`$750$ s`),
      ex(r`Dobrando $\Delta p$ (torta incompressível), o tempo...`, r`$K$ e $B$ caem à metade.`, [r`Metade.`], r`Cai à metade`),
      ex(r`Aumentar a velocidade de entrada do ciclone faz $d_{50}$...`, r`$\frac{1}{\sqrt{V_i}}$.`, [r`Diminui.`], r`Diminuir (coleta melhor)`),
      ex(r`O que a inclinação e o intercepto do gráfico $\frac tV$ contra $V$ dão?`, r`Ruth.`, [r`Inclinação: resistência da torta. Intercepto: resistência do meio.`], r`$\alpha$ e $R_m$`),
      ex(r`Que equipamento usar para partículas de $0{,}5$ μm num gás?`, r`Muito finas.`, [r`Filtro de manga ou precipitador eletrostático.`], r`Filtro de manga ou eletrostático`),
    ],
    [
      ex(r`Ciclone: $b=5$ cm, $N_e=5$, $V_i=15$ m/s, $\rho_p=2000$, ar ($\mu=1{,}8\times10^{-5}$). $d_{50}$?`, r`Lapple.`, [r`$\sqrt{\frac{9\cdot1{,}8\times10^{-5}\cdot0{,}05}{2\pi\cdot5\cdot15\cdot2000}}=\sqrt{8{,}6\times10^{-12}}$.`], r`$\approx2{,}9$ μm`),
      ex(r`Torta compressível com $s=0{,}5$. Dobrando $\Delta p$, o termo da torta...`, r`$K\propto\frac{\alpha}{\Delta p}=\alpha_0\Delta p^{-0{,}5}$.`, [r`$2^{-0{,}5}$.`], r`Cai só a $\approx71\%$`),
      ex(r`Por que decantadores lamelares ocupam pouco espaço?`, r`Hazen.`, [r`Placas inclinadas multiplicam a área de sedimentação sem aumentar a área de piso.`], r`Mais área de sedimentação no mesmo espaço`),
      ex(r`Por que o filtrado sai mais devagar ao longo da filtração a pressão constante?`, r`Torta.`, [r`A torta engrossa e a resistência aumenta.`], r`A torta cresce`),
      ex(r`Como confirmar que Stokes vale para a partícula de $50$ μm?`, r`Calcule $Re$.`, [r`$Re=\frac{1000\cdot0{,}0014\cdot5\times10^{-5}}{10^{-3}}\approx0{,}07$.`], r`$Re\approx0{,}07<1$: vale`),
    ],
  ],
  moreTopics: [],
};

export const colunasSeparacao: Lesson = {
  slug: "principios-de-colunas-de-separacao",
  title: "Princípios de Colunas de Separação",
  summary: "Equilíbrio líquido-vapor, lei de Raoult, volatilidade relativa, estágios de equilíbrio e absorção.",
  goals: [
    "Calcular pontos de bolha e de orvalho com Raoult",
    "Usar a volatilidade relativa",
    "Entender estágio de equilíbrio, eficiência e HETP",
    "Dimensionar absorvedoras com Henry e o fator de absorção",
  ],
  sections: [
    {
      id: "elv",
      title: "Equilíbrio líquido-vapor",
      blocks: [
        {
          type: "formula",
          title: "Lei de Raoult (soluções ideais)",
          text: r`$$y_iP=x_iP_i^{sat},\qquad K_i=\frac{y_i}{x_i}=\frac{P_i^{sat}}{P}.$$ **Ponto de bolha:** $P=\sum x_iP_i^{sat}$. **Ponto de orvalho:** $\frac1P=\sum\frac{y_i}{P_i^{sat}}$.`,
        },
        {
          type: "formula",
          title: "Volatilidade relativa",
          text: r`$\alpha=\frac{K_A}{K_B}=\frac{P_A^{sat}}{P_B^{sat}}$. Num binário: $$y=\frac{\alpha x}{1+(\alpha-1)x}.$$ Quanto maior $\alpha$, mais fácil a separação; com $\alpha=1$ ela é impossível.`,
        },
        {
          type: "text",
          text: r`**Azeótropos** (como etanol-água a $\approx95\%$) têm $y=x$ num ponto: a destilação comum não passa dali.`,
        },
      ],
    },
    {
      id: "estagios",
      title: "Estágios",
      blocks: [
        {
          type: "text",
          text: r`Num **estágio de equilíbrio** (teórico), o vapor e o líquido que saem estão em equilíbrio. Colunas empilham estágios em contracorrente para multiplicar o efeito de cada um.`,
        },
        {
          type: "list",
          items: [
            r`**Pratos reais:** $N_{real}=\frac{N_{teórico}}{E_O}$ (eficiência global).`,
            r`**Recheio:** altura $Z=N\cdot HETP$ (altura equivalente a um prato teórico).`,
          ],
        },
      ],
    },
    {
      id: "absorcao",
      title: "Absorção",
      blocks: [
        {
          type: "text",
          text: r`Na **absorção**, um gás solúvel passa para um líquido (lavar $\mathrm{CO_2}$ com aminas). O inverso é o **esgotamento** ("stripping"). Para gases diluídos vale a lei de **Henry**: $y=mx$.`,
        },
        {
          type: "formula",
          title: "Vazão mínima e fator de absorção",
          text: r`$\left(\frac LV\right)_{min}=\frac{y_{ent}-y_{saí}}{x^*_{saí}-x_{ent}}$, com $x^*_{saí}=\frac{y_{ent}}{m}$. Fator de absorção $A=\frac{L}{mV}$; na prática $A\approx1{,}2$ a $2$. Fração absorvida com $N$ estágios (Kremser, líquido limpo): $\frac{A^{N+1}-A}{A^{N+1}-1}$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Enuncie a lei de Raoult.`, r`Pressão parcial.`, [r`$y_iP=x_iP_i^{sat}$.`], r`$y_iP=x_iP_i^{sat}$`),
      ex(r`O que mede a volatilidade relativa?`, r`Facilidade de separar.`, [r`Quanto mais volátil $A$ é do que $B$.`], r`$\alpha=K_A/K_B$`),
      ex(r`O que é um estágio teórico?`, r`Equilíbrio.`, [r`Correntes de saída em equilíbrio.`], r`Saídas em equilíbrio`),
      ex(r`O que é um azeótropo?`, r`$y=x$.`, [r`Mistura que ferve sem mudar de composição.`], r`Ponto em que $y=x$`),
      ex(r`Enuncie a lei de Henry.`, r`Gás diluído.`, [r`$y=mx$ (ou $p=Hx$).`], r`$y=mx$`),
    ],
    [
      ex(r`Benzeno ($P^{sat}=100$ kPa) e tolueno ($40$ kPa), $x_B=0{,}5$. Pressão de bolha e $y_B$?`, r`$\sum x_iP_i^{sat}$.`, [r`$P=50+20=70$ kPa; $y_B=\frac{50}{70}$.`], r`$70$ kPa e $y_B\approx0{,}71$`),
      ex(r`Volatilidade relativa desse par.`, r`$\frac{100}{40}$.`, [r`$2{,}5$.`], r`$2{,}5$`),
      ex(r`$x=0{,}4$ com $\alpha=2{,}5$. $y$ de equilíbrio?`, r`$\frac{\alpha x}{1+(\alpha-1)x}$.`, [r`$\frac{1}{1{,}6}$.`], r`$0{,}625$`),
      ex(r`Henry com $m=2$ e $x=0{,}01$. $y$?`, r`$mx$.`, [r`$0{,}02$.`], r`$0{,}02$`),
      ex(r`$10$ estágios teóricos e eficiência de $70\%$. Pratos reais?`, r`$\frac{10}{0{,}7}$.`, [r`$14{,}3$, arredonda para cima.`], r`$15$ pratos`),
    ],
    [
      ex(r`$L/V=3$ e $m=2$. Fator de absorção?`, r`$\frac{L}{mV}$.`, [r`$\frac32$.`], r`$1{,}5$`),
      ex(r`Gás com $y=0{,}02$ deve sair com $0{,}002$, líquido limpo, $m=2$. $(L/V)_{min}$?`, r`$x^*=\frac{0{,}02}{2}$.`, [r`$\frac{0{,}018}{0{,}01}$.`], r`$1{,}8$`),
      ex(r`$10$ estágios teóricos e HETP de $0{,}5$ m. Altura de recheio?`, r`$N\cdot HETP$.`, [r`$5$.`], r`$5$ m`),
      ex(r`Ponto de orvalho do vapor com $y_B=0{,}5$ (benzeno-tolueno).`, r`$\frac1P=\sum\frac{y_i}{P_i^{sat}}$.`, [r`$\frac{0{,}5}{100}+\frac{0{,}5}{40}=0{,}0175$.`], r`$\approx57$ kPa`),
      ex(r`Por que não se obtém etanol puro por destilação simples?`, r`Azeótropo.`, [r`O azeótropo a $\approx95\%$ tem $y=x$.`], r`Por causa do azeótropo`),
    ],
    [
      ex(r`Kremser com $A=1{,}5$ e $N=3$. Fração absorvida?`, r`$\frac{A^4-A}{A^4-1}$.`, [r`$\frac{5{,}06-1{,}5}{4{,}06}$.`], r`$\approx88\%$`),
      ex(r`Por que operar a absorção com $A$ entre $1{,}2$ e $2$?`, r`Compromisso.`, [r`$A$ pequeno pede muitos estágios; grande, muito líquido (e regeneração cara).`], r`Equilíbrio entre estágios e solvente`),
      ex(r`Absorção é favorecida por pressão alta ou baixa? E temperatura?`, r`Henry.`, [r`Pressão alta e temperatura baixa aumentam a solubilidade.`], r`Pressão alta, temperatura baixa`),
      ex(r`Defina o fator de esgotamento.`, r`Inverso.`, [r`$S=\frac{mV}{L}=\frac1A$.`], r`$S=mV/L$`),
      ex(r`Pratos ou recheio para uma coluna pequena com fluido corrosivo?`, r`Material e diâmetro.`, [r`Recheio cerâmico ou plástico: barato em diâmetros pequenos e resistente.`], r`Recheio`),
    ],
  ],
  moreTopics: [],
};

export const flashDestilacao: Lesson = {
  slug: "flash-e-coluna-de-destilacao",
  title: "Flash e Coluna de Destilação",
  summary: "Vaporização flash, balanços de colunas, McCabe-Thiele, refluxo mínimo e total, Fenske.",
  goals: [
    "Resolver flashes binários e multicomponentes (Rachford-Rice)",
    "Fazer os balanços globais de uma coluna",
    "Traçar linhas de operação e usar McCabe-Thiele",
    "Calcular refluxo mínimo e número mínimo de estágios",
  ],
  sections: [
    {
      id: "flash",
      title: "Flash",
      blocks: [
        {
          type: "text",
          text: r`No **flash**, a alimentação passa por uma válvula ou é aquecida e se separa num tambor em vapor $V$ e líquido $L$ em equilíbrio: é um único estágio.`,
        },
        {
          type: "formula",
          title: "Rachford-Rice",
          text: r`Com $\psi=\frac VF$: $$\sum_i\frac{z_i(K_i-1)}{1+\psi(K_i-1)}=0,$$ e depois $x_i=\frac{z_i}{1+\psi(K_i-1)}$, $y_i=K_ix_i$. Num binário com $K_A$ e $K_B$ conhecidos: $x_A=\frac{1-K_B}{K_A-K_B}$.`,
        },
      ],
    },
    {
      id: "coluna",
      title: "Coluna e McCabe-Thiele",
      blocks: [
        {
          type: "formula",
          title: "Balanços globais",
          text: r`$F=D+B$ e $Fz_F=Dx_D+Bx_B$, logo $D=F\frac{z_F-x_B}{x_D-x_B}$.`,
        },
        {
          type: "list",
          items: [
            r`**Retificação** (acima da alimentação): $y=\frac{R}{R+1}x+\frac{x_D}{R+1}$, com $R=\frac LD$ a razão de refluxo.`,
            r`**Linha** $q$ da alimentação: $y=\frac{q}{q-1}x-\frac{z_F}{q-1}$. Líquido saturado: $q=1$ (vertical); vapor saturado: $q=0$ (horizontal).`,
            r`**Esgotamento:** liga o ponto $(x_B,x_B)$ ao cruzamento das outras duas.`,
            r`**McCabe-Thiele** (vazões molares constantes): degraus entre a curva de equilíbrio e as linhas de operação contam os estágios. O prato ótimo de alimentação é onde as linhas se cruzam.`,
          ],
        },
        {
          type: "text",
          text: r`Condensador: $V=(R+1)D$ precisa ser condensado; refervedor, parecido. Mais refluxo significa menos pratos e mais energia.`,
        },
      ],
    },
    {
      id: "limites",
      title: "Refluxo total e mínimo",
      blocks: [
        {
          type: "formula",
          title: "Fenske (refluxo total)",
          text: r`$$N_{min}=\frac{\ln\left[\frac{x_D}{1-x_D}\cdot\frac{1-x_B}{x_B}\right]}{\ln\alpha}.$$`,
        },
        {
          type: "formula",
          title: "Refluxo mínimo",
          text: r`Seriam precisos infinitos pratos ("pinch"). Para alimentação líquida saturada num binário: $R_{min}=\frac{x_D-y^*}{y^*-x^*}$, com $x^*=z_F$ e $y^*$ o equilíbrio de $z_F$. Opera-se com $R\approx1{,}2$ a $1{,}5\,R_{min}$; o número de pratos real se estima pela correlação de Gilliland.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O que é uma vaporização flash?`, r`Um estágio.`, [r`Separação parcial da alimentação em vapor e líquido em equilíbrio num tambor.`], r`Um estágio de equilíbrio`),
      ex(r`Defina razão de refluxo.`, r`Topo.`, [r`$R=\frac LD$.`], r`$R=L/D$`),
      ex(r`Que alimentação tem $q=1$?`, r`Linha vertical.`, [r`Líquido saturado.`], r`Líquido saturado`),
      ex(r`O que é refluxo total?`, r`Nada sai.`, [r`Todo o condensado volta: $D=0$; dá o número mínimo de estágios.`], r`$D=0$, $N$ mínimo`),
      ex(r`Hipótese principal de McCabe-Thiele.`, r`Vazões.`, [r`Vazões molares de líquido e vapor constantes em cada seção.`], r`Transbordamento molar constante`),
    ],
    [
      ex(r`$F=100$ kmol/h, $z_F=0{,}5$, $x_D=0{,}95$, $x_B=0{,}05$. $D$ e $B$?`, r`$D=F\frac{z_F-x_B}{x_D-x_B}$.`, [r`$100\cdot\frac{0{,}45}{0{,}9}$.`], r`$D=B=50$ kmol/h`),
      ex(r`Linha de retificação com $R=2$ e $x_D=0{,}95$.`, r`$\frac{R}{R+1}$ e $\frac{x_D}{R+1}$.`, [r`$\frac23x+\frac{0{,}95}{3}$.`], r`$y\approx0{,}667x+0{,}317$`),
      ex(r`Flash binário com $K_A=2$ e $K_B=0{,}5$. Composições?`, r`$x_A=\frac{1-K_B}{K_A-K_B}$.`, [r`$x_A=\frac{0{,}5}{1{,}5}$; $y_A=2x_A$.`], r`$x_A\approx0{,}333$ e $y_A\approx0{,}667$`),
      ex(r`Nesse flash, $z_A=0{,}5$. Fração vaporizada?`, r`$z=\psi y+(1-\psi)x$.`, [r`$0{,}5=0{,}333+0{,}333\psi$.`], r`$\psi=0{,}5$`),
      ex(r`Fenske com $\alpha=2{,}5$, $x_D=0{,}95$, $x_B=0{,}05$.`, r`$\frac{\ln(19\cdot19)}{\ln2{,}5}$.`, [r`$\frac{5{,}89}{0{,}916}$.`], r`$\approx6{,}4$ estágios`),
    ],
    [
      ex(r`Refluxo mínimo: alimentação líquida saturada com $z_F=0{,}5$, $\alpha=2{,}5$, $x_D=0{,}95$.`, r`$y^*=\frac{1{,}25}{1{,}75}\approx0{,}714$.`, [r`$\frac{0{,}95-0{,}714}{0{,}714-0{,}5}$.`], r`$R_{min}\approx1{,}1$`),
      ex(r`Refluxo de operação com $1{,}3R_{min}$.`, r`Multiplique.`, [r`$1{,}3\cdot1{,}1$.`], r`$\approx1{,}43$`),
      ex(r`$R=2$, $D=50$ kmol/h, $\lambda=30$ MJ/kmol. Carga do condensador?`, r`$V=(R+1)D$.`, [r`$150\cdot30=4500$ MJ/h.`], r`$\approx1{,}25$ MW`),
      ex(r`Linha $q$ de uma alimentação vapor saturado.`, r`$q=0$.`, [r`Horizontal em $y=z_F$.`], r`Horizontal`),
      ex(r`Onde fica o prato ótimo de alimentação?`, r`Linhas de operação.`, [r`No degrau que cruza a interseção das duas linhas.`], r`No cruzamento das linhas`),
    ],
    [
      ex(r`Flash com $z=(0{,}3;0{,}4;0{,}3)$ e $K=(3;1;0{,}3)$. $\psi$?`, r`O componente com $K=1$ some da soma.`, [r`$\frac{0{,}6}{1+2\psi}=\frac{0{,}21}{1-0{,}7\psi}$.`, r`$0{,}6-0{,}42\psi=0{,}21+0{,}42\psi$.`], r`$\psi\approx0{,}46$`),
      ex(r`O que significa $q>1$?`, r`Alimentação fria.`, [r`Líquido sub-resfriado: condensa parte do vapor ao entrar.`], r`Líquido sub-resfriado`),
      ex(r`Qual o compromisso na escolha de $R$?`, r`Custo.`, [r`$R$ alto: menos pratos, mais energia. $R$ baixo: muitos pratos, menos energia.`], r`Investimento contra energia`),
      ex(r`Inclinação da linha de esgotamento.`, r`Fundo.`, [r`$\frac{L'}{V'}>1$.`], r`$L'/V'$ (maior que $1$)`),
      ex(r`Para que serve a correlação de Gilliland?`, r`$N_{min}$ e $R_{min}$.`, [r`Estima o número de estágios para um $R$ dado a partir de $N_{min}$ e $R_{min}$.`], r`Estimar $N$ para um refluxo real`),
    ],
  ],
  moreTopics: [],
};

export const agitacao: Lesson = {
  slug: "agitacao",
  title: "Agitação",
  summary: "Impelidores, chicanas, Reynolds de agitação, número de potência, bombeamento e ampliação de escala.",
  goals: [
    "Escolher impelidores para cada tarefa",
    "Calcular o Reynolds de agitação e o regime",
    "Calcular a potência com o número de potência",
    "Ampliar a escala com critérios de semelhança",
  ],
  sections: [
    {
      id: "equipamentos",
      title: "Tanques e impelidores",
      blocks: [
        {
          type: "list",
          items: [
            r`**Fluxo radial** (turbina Rushton, pás retas): cisalhamento alto; bom para dispersar gás e líquidos.`,
            r`**Fluxo axial** (hélice, pás inclinadas): muito bombeamento com pouca potência; bom para misturar e suspender sólidos.`,
            r`**Âncora e fita helicoidal:** para fluidos muito viscosos, raspando a parede.`,
            r`**Chicanas** (em geral $4$ placas na parede) evitam o vórtice e transformam rotação em mistura.`,
          ],
        },
      ],
    },
    {
      id: "potencia",
      title: "Reynolds e potência",
      blocks: [
        {
          type: "formula",
          title: "Números adimensionais",
          text: r`$$Re=\frac{\rho ND^2}{\mu},\qquad N_p=\frac{P}{\rho N^3D^5},$$ com $N$ em rotações por segundo e $D$ o diâmetro do impelidor. Laminar abaixo de $\sim10$; turbulento acima de $\sim10^4$.`,
        },
        {
          type: "list",
          items: [
            r`**Laminar:** $N_pRe=K_L$, ou seja, $P=K_L\mu N^2D^3$ (não depende de $\rho$).`,
            r`**Turbulento com chicanas:** $N_p$ constante (Rushton $\approx5$; hélice $\approx0{,}3$ a $0{,}5$), logo $P\propto N^3D^5$.`,
            r`Vazão bombeada: $Q=N_QND^3$. Velocidade de ponta: $\pi ND$.`,
          ],
        },
      ],
    },
    {
      id: "escala",
      title: "Ampliação de escala",
      blocks: [
        {
          type: "text",
          text: r`Com semelhança geométrica (todas as dimensões na mesma proporção), escolhe-se o que manter constante:`,
        },
        {
          type: "list",
          items: [
            r`**Potência por volume** (mistura, transferência de massa): $N_2=N_1\left(\frac{D_1}{D_2}\right)^{2/3}$.`,
            r`**Velocidade de ponta** (cisalhamento): $N_2=N_1\frac{D_1}{D_2}$.`,
            r`**Tempo de mistura** igual: $N$ constante, o que custa muita potência na escala grande.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Reynolds de agitação.`, r`Rotação e diâmetro do impelidor.`, [r`$\frac{\rho ND^2}{\mu}$.`], r`$Re=\rho ND^2/\mu$`),
      ex(r`Para que servem as chicanas?`, r`Vórtice.`, [r`Evitam o vórtice e melhoram a mistura.`], r`Evitar vórtice`),
      ex(r`Impelidor radial ou axial para suspender sólidos?`, r`Bombeamento.`, [r`Axial.`], r`Axial`),
      ex(r`Defina o número de potência.`, r`Adimensional.`, [r`$\frac{P}{\rho N^3D^5}$.`], r`$N_p=P/(\rho N^3D^5)$`),
      ex(r`Impelidor para mel ou pasta muito viscosa.`, r`Raspa a parede.`, [r`Âncora ou fita helicoidal.`], r`Âncora ou fita helicoidal`),
    ],
    [
      ex(r`Água, $N=2$ rps, $D=0{,}3$ m. $Re$?`, r`$\frac{1000\cdot2\cdot0{,}09}{0{,}001}$.`, [r`$180\,000$.`], r`$1{,}8\times10^5$ (turbulento)`),
      ex(r`Rushton ($N_p=5$) nesse caso. Potência?`, r`$N_p\rho N^3D^5$.`, [r`$5\cdot1000\cdot8\cdot0{,}00243$.`], r`$\approx97$ W`),
      ex(r`Velocidade de ponta desse impelidor.`, r`$\pi ND$.`, [r`$\pi\cdot2\cdot0{,}3$.`], r`$\approx1{,}9$ m/s`),
      ex(r`Mel ($\mu=10$ Pa·s, $\rho=1400$) com $N=1$ rps e $D=0{,}3$ m. $Re$?`, r`$\frac{1400\cdot0{,}09}{10}$.`, [r`$12{,}6$.`], r`$\approx13$ (laminar/transição)`),
      ex(r`Turbulento: dobrando a rotação, a potência...`, r`$N^3$.`, [r`$8$ vezes.`], r`$\times8$`),
    ],
    [
      ex(r`Escala com $P/V$ constante: diâmetro dobra, $N_1=2$ rps. $N_2$?`, r`$N_1\left(\frac{D_1}{D_2}\right)^{2/3}$.`, [r`$2\cdot0{,}63$.`], r`$\approx1{,}26$ rps`),
      ex(r`Nessa ampliação, quanto cresce a potência total?`, r`Volume $\times8$.`, [r`$P/V$ fixo.`], r`$8$ vezes`),
      ex(r`E mantendo a velocidade de ponta?`, r`$N\propto\frac1D$.`, [r`$\frac22$.`], r`$N_2=1$ rps`),
      ex(r`Vazão bombeada com $N_Q=0{,}75$, $N=2$ rps, $D=0{,}3$ m.`, r`$N_QND^3$.`, [r`$0{,}75\cdot2\cdot0{,}027$.`], r`$\approx0{,}04$ m³/s`),
      ex(r`O que acontece num tanque sem chicanas em alta rotação?`, r`Froude.`, [r`Forma-se vórtice, o líquido gira como um bloco e pode puxar ar.`], r`Vórtice e mistura ruim`),
    ],
    [
      ex(r`Laminar com $K_L=65$, $\mu=10$ Pa·s, $N=1$ rps, $D=0{,}3$ m. Potência?`, r`$K_L\mu N^2D^3$.`, [r`$65\cdot10\cdot0{,}027$.`], r`$\approx17{,}6$ W`),
      ex(r`Turbulento: mesmo $N$, dobrando $D$. Potência?`, r`$D^5$.`, [r`$32$.`], r`$32$ vezes`),
      ex(r`Por que manter o tempo de mistura na escala grande é caro?`, r`$N$ constante.`, [r`Com $N$ fixo e $D$ maior, $P\propto D^5$: $P/V\propto D^2$ cresce muito.`], r`$P/V$ cresce com $D^2$`),
      ex(r`O que é a rotação de suspensão completa (Zwietering)?`, r`Sólidos.`, [r`A menor rotação em que nenhuma partícula fica parada no fundo por mais de $1$ a $2$ s.`], r`Mínima rotação para nada ficar no fundo`),
      ex(r`No laminar, a potência depende da densidade?`, r`$P=K_L\mu N^2D^3$.`, [r`Não.`], r`Não, só da viscosidade`),
    ],
  ],
  moreTopics: [],
};
