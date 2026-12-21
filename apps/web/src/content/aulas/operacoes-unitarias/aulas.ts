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
      title: "Bombas: altura manométrica, potência e escolha",
      blocks: [
        {
          type: "text",
          text: r`Mover líquidos de um tanque mais baixo para outro mais alto — ou vencer longos trechos de tubulação cheia de válvulas e curvas — exige fornecer energia ao fluido. Em operações unitárias, medimos essa energia não em joules, mas como **altura manométrica ($H$)**, que representa a energia entregue pela bomba por unidade de peso de fluido (em metros de coluna do próprio líquido).`,
        },
        {
          type: "intuition",
          title: "Por que a energia vem em metros?",
          text: r`Dizer que uma bomba fornece $H = 20\text{ m}$ significa que ela consegue empurrar o líquido a uma coluna equivalente a $20\text{ m}$ de altura, somando três tarefas: subir o desnível ($\Delta z$), vencer a diferença de pressão ($\Delta p$) e compensar o atrito nas tubulações ($h_L$).`,
        },
        {
          type: "formula",
          title: "Altura manométrica e potência de eixo",
          text: r`$$H = \Delta z + \frac{\Delta p}{\rho g} + \frac{\Delta V^2}{2g} + h_L, \qquad P = \frac{\rho g Q H}{\eta}$$ onde $\rho$ é a massa específica do líquido ($\text{kg/m}^3$), $g \approx 9{,}81\text{ m/s}^2$, $Q$ é a vazão volumétrica ($\text{m}^3/\text{s}$), $h_L$ é a perda de carga total ($\text{m}$) e $\eta$ ($0<\eta<1$) é a eficiência global da bomba.`,
        },
        {
          type: "text",
          text: r`Repare que a eficiência $\eta$ entra no **denominador**: como há atrito mecânico e hidráulico na bomba, o motor precisa entregar uma potência elétrica/mecânica $P$ **maior** que a potência hidráulica útil $\rho g Q H$. Quando os dois tanques são grandes e abertos à atmosfera, $\Delta p = 0$ e $\Delta V \approx 0$, restando simplesmente $H = \Delta z + h_L$.`,
        },
        {
          type: "compare",
          title: "Qual bomba escolher: Centrífuga vs. Deslocamento positivo",
          left: {
            label: "Centrífuga",
            tone: "neutral",
            items: [
              r`Usa um rotor giratório que acelera o líquido: entrega **vazão alta e contínua**.`,
              r`A vazão **cai** quando a pressão/altura de descarga sobe (segue uma curva $H \times Q$).`,
              r`Controlada por válvula na descarga ou por **inversor de frequência** (variando a rotação $N$, vale $Q \propto N$, $H \propto N^2$ e **$P \propto N^3$**).`,
            ],
          },
          right: {
            label: "Deslocamento positivo (pistão, engrenagem, diafragma)",
            tone: "neutral",
            items: [
              r`Aprisiona e empurra um volume fixo a cada ciclo: **vazão quase fixa**, independente da pressão.`,
              r`Ideal para **fluidos muito viscosos** e **dosagem precisa**.`,
              r`Não depende de válvula estranguladora; a vazão se ajusta pela rotação/curso.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Nunca feche a descarga de uma bomba de deslocamento positivo!** Como ela força sempre o mesmo volume a sair, a pressão sobe indefinidamente até romper a tubulação ou a carcaça. Por isso, ela exige obrigatoriamente uma **válvula de alívio** na saída.`,
        },
        {
          type: "text",
          text: r`Em instalações reais, o **ponto de operação** é o cruzamento entre a curva da bomba e a curva do sistema (onde a perda de carga cresce com $Q^2$). Se precisar de mais pressão ou mais vazão, você pode associar bombas: em **série**, somam-se as alturas ($H$) para a mesma vazão; em **paralelo**, somam-se as vazões ($Q$) para a mesma altura — mas cuidado, em um sistema com atrito, duas bombas iguais em paralelo entregam **menos que o dobro da vazão**, pois dobrar $Q$ quadruplica a perda de carga!`,
        },
        {
          type: "text",
          text: r`Por fim, fique atento à **cavitação**: se a pressão na entrada (sucção) cair abaixo da pressão de vapor do líquido, formam-se bolhas de vapor que implodem violentamente dentro do rotor, corroendo o metal. Para evitar isso, garanta sempre que o NPSH disponível no sistema supere o exigido pelo fabricante: $NPSH_{\text{disp}} > NPSH_{\text{req}}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Altura, potência e inversor de frequência",
          open: true,
          statement: r`Deseja-se bombear água ($\rho = 1000\text{ kg/m}^3$) a uma vazão de $Q = 0{,}01\text{ m}^3/\text{s}$ entre dois tanques abertos com desnível de $15\text{ m}$ e $5\text{ m}$ de perda de carga na linha. A eficiência da bomba centrífuga é $\eta = 0{,}70$. Calcule $H$, a potência necessária e a nova potência se um inversor reduzir a rotação em $20\%$.`,
          understand: r`Como os dois tanques são abertos à atmosfera e grandes, $\Delta p = 0$ e $\Delta V \approx 0$. Depois de achar $P$, aplicamos a lei de afinidade $P \propto N^3$.`,
          steps: [
            r`**Calcule a altura manométrica $H$:** $$H = \Delta z + h_L = 15 + 5 = 20\text{ m}.$$`,
            r`**Calcule a potência de eixo $P$:** $$P = \frac{\rho g Q H}{\eta} = \frac{1000 \cdot 9{,}81 \cdot 0{,}01 \cdot 20}{0{,}70} = \frac{1962}{0{,}70} \approx 2803\text{ W} \approx 2{,}8\text{ kW}.$$`,
            r`**Aplique a redução de $20\%$ na rotação ($N_2 = 0{,}8\,N_1$):** como $P \propto N^3$, a nova potência cai para $(0{,}8)^3 = 0{,}512$ da original (cerca de $51\%$), ou seja, $P_2 \approx 0{,}512 \cdot 2{,}8 \approx 1{,}43\text{ kW}$.`,
          ],
          answer: r`$H = 20\text{ m}$, $P \approx 2{,}8\text{ kW}$, e com $-20\%$ na rotação cai para $\approx 51\%$ ($\approx 1{,}43\text{ kW}$)`,
          takeaway: r`Reduzir um pouco a rotação no inversor gera uma economia enorme de energia por causa do expoente cúbico ($N^3$).`,
        },
        {
          type: "checkpoint",
          question: r`Ao colocar duas bombas centrífugas idênticas em paralelo em uma tubulação com bastante perda de carga, o que acontece com a vazão do sistema?`,
          options: [
            {
              label: r`A vazão dobra exatamente`,
              feedback: r`A soma exata das vazões só vale para uma mesma altura fixa. Como a perda de carga do sistema cresce com $Q^2$, a altura necessária sobe e o novo cruzamento das curvas ocorre abaixo do dobro da vazão.`,
            },
            {
              label: r`A vazão aumenta, mas fica abaixo do dobro`,
              correct: true,
              feedback: r`Exato! Maior vazão gera mais atrito ($h_L \propto Q^2$), empurrando o ponto de operação para cima na curva das bombas — logo, cada bomba entrega menos vazão do que sozinha.`,
            },
            {
              label: r`A altura manométrica dobra e a vazão fica igual`,
              feedback: r`Somar alturas mantendo a vazão é o efeito da associação em **série**, não em paralelo.`,
            },
          ],
        },
      ],
    },
    {
      id: "compressores",
      title: "Compressores: aquecimento, trabalho e múltiplos estágios",
      blocks: [
        {
          type: "text",
          text: r`Diferentemente dos líquidos, gases são compressíveis: ao empurrar um gás de uma pressão baixa $p_1$ para uma pressão alta $p_2$, você não apenas aumenta a pressão — o trabalho realizado sobre o gás também eleva sua **temperatura**. A **razão de compressão** é definida sempre com pressões absolutas: $r = \dfrac{p_2}{p_1}$.`,
        },
        {
          type: "text",
          text: r`Os principais tipos industriais são os **alternativos** (pistão, ideais para altas razões de compressão; possuem um *espaço morto* no fim do curso onde o gás retido reexpande e reduz a eficiência volumétrica), **de parafuso**, **centrífugos** e **axiais** (para grandes vazões; os centrífugos podem sofrer *surge*, uma instabilidade com refluxo periódico quando a vazão cai abaixo de um limite mínimo).`,
        },
        {
          type: "formula",
          title: "Compressão isentrópica e real de gás ideal",
          text: r`$$T_2 = T_1\,r^{(k-1)/k}, \qquad w_s = c_p(T_2 - T_1), \qquad w_{\text{real}} = \frac{w_s}{\eta_s}$$ onde $T_1$ e $T_2$ estão em **Kelvin**, $k = c_p/c_v$ ($k = 1{,}4$ e $c_p \approx 1005\text{ J/(kg}\cdot\text{K)}$ para o ar) e $\eta_s$ é a eficiência isentrópica. A potência real é $\dot{W}_{\text{real}} = \dot{m}\,w_{\text{real}}$.`,
        },
        {
          type: "intuition",
          title: "Por que comprimir em estágios com resfriamento intermediário?",
          text: r`Comprimir um gás já quente gasta muito mais trabalho do que comprimir o mesmo gás frio, porque o gás quente ocupa mais volume. Além disso, razões $r$ muito altas em um único estágio geram temperaturas de descarga perigosas, que degradam o óleo lubrificante e podem provocar ignição. Se pudéssemos resfriar o gás continuamente durante toda a compressão (**isotérmica**, $w_T = R T_1 \ln r$), gastaríamos o mínimo possível de energia. Na prática, aproximamos esse ideal dividindo em $n$ estágios com um trocador de calor (*intercooler*) entre eles.`,
        },
        {
          type: "formula",
          title: "Razão ótima em n estágios",
          text: r`Resfriando o gás de volta à temperatura inicial $T_1$ entre os estágios, o trabalho total é mínimo quando todos os estágios têm a mesma razão de compressão: $$r_{\text{estágio}} = r^{1/n}.$$`,
        },
        {
          type: "warning",
          text: r`Em problemas de compressores, converta **todas** as pressões para absolutas e **todas** as temperaturas para Kelvin antes de aplicar $T_2 = T_1 r^{(k-1)/k}$. Usar °C nessa conta é erro garantido.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Comparando 1 estágio vs. 2 estágios",
          open: true,
          statement: r`Ar a $T_1 = 300\text{ K}$ ($k = 1{,}4$, $c_p = 1005\text{ J/(kg}\cdot\text{K)}$) é comprimido isentropicamente com razão total $r = 9$. Compare a temperatura de descarga e o trabalho específico em $1$ estágio e em $2$ estágios ótimos com resfriamento intermediário de volta a $300\text{ K}$.`,
          understand: r`Calculamos $(k-1)/k = 0{,}4/1{,}4 \approx 0{,}2857$. Em $2$ estágios, dividimos a razão total igualmente com $r_{\text{estágio}} = \sqrt{9} = 3$ e somamos os trabalhos dos dois estágios.`,
          steps: [
            r`**Em $1$ estágio ($r = 9$):** $$T_2 = 300 \cdot 9^{0{,}2857} \approx 300 \cdot 1{,}873 \approx 562\text{ K}.$$ O trabalho isentrópico é: $$w_s = 1005 \cdot (562 - 300) \approx 263\,310\text{ J/kg} \approx 263\text{ kJ/kg}.$$`,
            r`**Em $2$ estágios ótimos ($r_{\text{estágio}} = 9^{1/2} = 3$):** em cada estágio, o gás entra a $300\text{ K}$ e sai a $$T_2 = 300 \cdot 3^{0{,}2857} \approx 300 \cdot 1{,}369 \approx 411\text{ K}.$$`,
            r`**Trabalho total nos $2$ estágios:** cada estágio gasta $w_{s,1} = 1005 \cdot (411 - 300) \approx 111{,}5\text{ kJ/kg}$, totalizando $$w_{s,\text{total}} = 2 \cdot 111{,}5 \approx 223\text{ kJ/kg}.$$`,
          ],
          answer: r`$1$ estágio: $562\text{ K}$ e $\approx 263\text{ kJ/kg}$; $2$ estágios: $411\text{ K}$ e $\approx 223\text{ kJ/kg}$`,
          takeaway: r`Dividir em $2$ estágios com resfriamento derrubou a temperatura máxima em $151\text{ K}$ e economizou $\approx 15\%$ de energia (aproximando o limite isotérmico $RT\ln 9 \approx 189\text{ kJ/kg}$).`,
        },
        {
          type: "checkpoint",
          question: r`Para atingir uma razão de compressão total $r = 27$ com $3$ estágios iguais e resfriamento intermediário até $T_1$, qual deve ser a razão em cada estágio?`,
          options: [
            {
              label: r`$9$`,
              feedback: r`Cuidado! Os estágios multiplicam suas razões ($r_1 \cdot r_2 \cdot r_3 = r$), não somam nem dividem por $3$. Com $9$ em cada estágio, a razão final seria $9^3 = 729$.`,
            },
            {
              label: r`$3$`,
              correct: true,
              feedback: r`Perfeito! Pela regra $r_{\text{estágio}} = r^{1/n} = 27^{1/3} = 3$, pois $3 \times 3 \times 3 = 27$.`,
            },
          ],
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
      title: "Caracterização de partículas: tamanho, forma e Sauter",
      blocks: [
        {
          type: "text",
          text: r`Grãos de areia, pós farmacêuticos e pelotas de catalisador raramente são esferas perfeitas. Para projetar reatores, filtros e leitos porosos, precisamos resumir uma amostra irregular em números práticos de tamanho, forma e área superficial.`,
        },
        {
          type: "list",
          items: [
            r`**Diâmetro equivalente:** pode ser medido pela abertura da peneira que retém o grão, pelo diâmetro da esfera de mesmo volume ($d_v$) ou pela velocidade de queda (diâmetro de Stokes).`,
            r`**Esfericidade ($\phi$):** $\phi = \dfrac{\text{área da esfera de mesmo volume}}{\text{área da partícula}}$ ($0 < \phi \le 1$). Vale $1$ para esferas perfeitas, $\approx 0{,}81$ para cubos e cai bastante para lascas ou agulhas, pois elas têm muita superfície para o mesmo volume.`,
            r`**Área específica ($a$):** área superficial por unidade de volume de sólido: $a = \dfrac{6}{\phi d}$. Para esferas de $1\text{ mm}$ ($\phi=1$), $a = 6000\text{ m}^2/\text{m}^3$.`,
          ],
        },
        {
          type: "text",
          text: r`No laboratório, separamos tamanhos por **peneiramento** em séries padronizadas (Tyler, ASTM). As peneiras vão da mais grossa no topo até a mais fina embaixo. Cuidado com a escala: o número de **"mesh"** conta quantos fios existem por polegada, então **quanto maior o mesh, menor a abertura**. Os dados viram curvas de fração retida e acumulada passante, ajustadas por modelos como Rosin-Rammler.`,
        },
        {
          type: "formula",
          title: "Diâmetro médio de Sauter",
          text: r`$$d_{32} = \frac{1}{\sum \dfrac{x_i}{d_i}}$$ onde $x_i$ é a fração mássica retida na faixa de diâmetro médio $d_i$.`,
        },
        {
          type: "intuition",
          title: "Por que usar Sauter e não a média comum?",
          text: r`Partículas pequenas têm muito mais área externa por quilo do que partículas grandes. O diâmetro de Sauter ($d_{32}$) é uma média harmônica ponderada pela massa que garante que uma amostra uniforme de esferas de tamanho $d_{32}$ tenha exatamente a **mesma razão volume/área** da mistura real — por isso ele é o padrão em leitos porosos e reações heterogêneas.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando o diâmetro de Sauter",
          open: true,
          statement: r`Uma amostra tem $50\%$ de sua massa composta por esferas de $1\text{ mm}$ e $50\%$ por esferas de $2\text{ mm}$. Calcule o diâmetro médio de Sauter $d_{32}$.`,
          understand: r`As frações mássicas são $x_1 = 0{,}5$ ($d_1 = 1\text{ mm}$) e $x_2 = 0{,}5$ ($d_2 = 2\text{ mm}$). Substituímos diretamente na média harmônica ponderada.`,
          steps: [
            r`**Calcule o somatório $\sum x_i / d_i$:** $$\frac{0{,}5}{1} + \frac{0{,}5}{2} = 0{,}5 + 0{,}25 = 0{,}75\text{ mm}^{-1}.$$`,
            r`**Inverta o resultado:** $$d_{32} = \frac{1}{0{,}75} \approx 1{,}33\text{ mm}.$$`,
          ],
          answer: r`$d_{32} \approx 1{,}33\text{ mm}$`,
          takeaway: r`Repare que $1{,}33\text{ mm}$ é menor que a média aritmética ($1{,}5\text{ mm}$): as partículas menores puxam o Sauter para baixo porque dominam a área superficial.`,
        },
        {
          type: "checkpoint",
          question: r`Ao comparar uma peneira de $100$ mesh com uma de $20$ mesh, qual delas tem os furos menores?`,
          options: [
            {
              label: r`A de $20$ mesh, pois o número é menor`,
              feedback: r`Ao contrário! O mesh mede fios por polegada: $20$ fios por polegada deixam furos grandes; $100$ fios comprimidos na mesma polegada deixam furos bem menores.`,
            },
            {
              label: r`A de $100$ mesh, pois há mais fios por polegada`,
              correct: true,
              feedback: r`Correto! Mais fios por polegada significa aberturas menores, retendo partículas mais finas.`,
            },
          ],
        },
      ],
    },
    {
      id: "leitos",
      title: "Leitos porosos e equação de Ergun",
      blocks: [
        {
          type: "text",
          text: r`Quando um fluido atravessa uma coluna recheada com sólidos (um leito fixo de areia ou catalisador), ele precisa serpentear pelos espaços vazios entre os grãos. Descrevemos essa geometria com dois parâmetros:`,
        },
        {
          type: "list",
          items: [
            r`**Porosidade ($\varepsilon$):** fração do volume total ocupada pelos vazios ($\varepsilon = V_{\text{vazios}}/V_{\text{total}}$). Logo, $1 - \varepsilon$ é a fração de sólidos. Para esferas soltas jogadas ao acaso, $\varepsilon \approx 0{,}4$.`,
            r`**Velocidade superficial ($V$):** vazão volumétrica dividida pela área da coluna vazia ($V = Q / A_{\text{coluna}}$). É mais prática que a velocidade real dentro dos poros ($V/\varepsilon$), pois você mede $Q$ e o diâmetro da coluna diretamente.`,
          ],
        },
        {
          type: "formula",
          title: "Equação de Ergun",
          text: r`$$\frac{\Delta p}{L} = 150\,\frac{\mu V(1-\varepsilon)^2}{\varepsilon^3(\phi d)^2} + 1{,}75\,\frac{\rho V^2(1-\varepsilon)}{\varepsilon^3\phi d}$$ onde $L$ é a altura do leito, $\mu$ a viscosidade e $\rho$ a densidade do fluido.`,
        },
        {
          type: "intuition",
          title: "Os dois termos de Ergun têm significados físicos distintos",
          text: r`O primeiro termo (**Kozeny-Carman**, linear em $\mu V$ e proporcional a $1/d^2$) mede o atrito **viscoso** nas paredes dos microporos e domina em **velocidades baixas** (regime laminar). O segundo termo (**Burke-Plummer**, proporcional a $\rho V^2$ e $1/d$) mede as perdas **inerciais** e turbulência nas curvas entre partículas e domina em **velocidades altas**.`,
        },
        {
          type: "warning",
          text: r`Note o $\varepsilon^3$ no denominador! Se o leito compactar um pouco e a porosidade cair de $0{,}5$ para $0{,}4$, o fator $\dfrac{(1-\varepsilon)^2}{\varepsilon^3}$ salta de $2{,}0$ para $5{,}6$ — quase triplicando a perda de carga! Do mesmo modo, dobrar o diâmetro das partículas ($d$) no regime viscoso reduz $\Delta p$ a $\dfrac{1}{4}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Comparando os dois termos da equação de Ergun",
          open: true,
          statement: r`Água ($\mu = 10^{-3}\text{ Pa}\cdot\text{s}$, $\rho = 1000\text{ kg/m}^3$) escoa a $V = 10^{-3}\text{ m/s}$ por um leito de esferas ($\phi = 1$) de $d = 1\text{ mm} = 10^{-3}\text{ m}$ com porosidade $\varepsilon = 0{,}4$. Calcule o termo viscoso e o termo inercial de $\Delta p/L$.`,
          understand: r`Aplicamos os dados separadamente em cada parcela da equação de Ergun para ver qual regime controla o escoamento.`,
          steps: [
            r`**Termo viscoso (Kozeny-Carman):** $$\left(\frac{\Delta p}{L}\right)_{\text{visc}} = 150\,\frac{10^{-3} \cdot 10^{-3} \cdot (1 - 0{,}4)^2}{0{,}4^3 \cdot (10^{-3})^2} = 150\,\frac{10^{-6} \cdot 0{,}36}{0{,}064 \cdot 10^{-6}} \approx 844\text{ Pa/m}.$$`,
            r`**Termo inercial (Burke-Plummer):** $$\left(\frac{\Delta p}{L}\right)_{\text{iner}} = 1{,}75\,\frac{1000 \cdot (10^{-3})^2 \cdot 0{,}6}{0{,}4^3 \cdot 10^{-3}} = 1{,}75\,\frac{10^{-3} \cdot 0{,}6}{0{,}064 \cdot 10^{-3}} \approx 16{,}4\text{ Pa/m}.$$`,
          ],
          answer: r`Termo viscoso $\approx 844\text{ Pa/m}$; termo inercial $\approx 16\text{ Pa/m}$ (total $\approx 860\text{ Pa/m}$)`,
          takeaway: r`Em baixa velocidade ($1\text{ mm/s}$), o termo inercial é menor que $2\%$ do total e pode ser desprezado.`,
        },
      ],
    },
    {
      id: "fluidizacao",
      title: "Fluidização: o leito em suspensão",
      blocks: [
        {
          type: "text",
          text: r`Imagine agora injetar o fluido **de baixo para cima** no leito e ir abrindo a válvula aos poucos. No início o leito permanece fixo e $\Delta p$ sobe com $V$. Mas chega um instante crítico em que o arraste para cima iguala o peso aparente (peso menos empuxo) de todas as partículas: os grãos se descolam, ficam suspensos e o leito passa a se comportar como um líquido fervente (**fluidização**).`,
        },
        {
          type: "formula",
          title: "Queda de pressão e velocidade mínima de fluidização",
          text: r`No ponto de fluidização, a queda de pressão iguala o peso aparente por área: $$\frac{\Delta p}{L} = (1-\varepsilon)(\rho_p - \rho)g.$$ Igualando isso ao termo viscoso de Ergun (para partículas pequenas), obtemos a **velocidade mínima de fluidização**: $$V_{mf} \approx \frac{(\rho_p - \rho)g\,(\phi d)^2\,\varepsilon_{mf}^3}{150\,\mu\,(1-\varepsilon_{mf})}.$$`,
        },
        {
          type: "text",
          text: r`Repare no que acontece **depois** que você ultrapassa $V_{mf}$: ao aumentar ainda mais a vazão, o leito se expande (a porosidade $\varepsilon$ aumenta e a altura $L$ cresce), mas **a queda de pressão $\Delta p$ permanece praticamente constante**, pois continua sustentando exatamente a mesma massa de sólidos! Em leitos fluidizados com gás surgem bolhas que agitam intensamente o reator — garantindo temperatura uniforme, excelente troca térmica e fácil retirada contínua de sólidos. Se a velocidade subir ainda mais até atingir a velocidade terminal das partículas, elas são arrastadas para fora do equipamento.`,
        },
        {
          type: "checkpoint",
          question: r`Um leito já está fluidizado. Se você aumentar a vazão ascendente de fluido em $30\%$ (sem atingir o arraste), o que acontece com a queda de pressão $\Delta p$ através do leito?`,
          options: [
            {
              label: r`Cresce fortemente, proporcional a $V$ ou $V^2$`,
              feedback: r`Isso só acontece enquanto o leito está **fixo** (antes de $V_{mf}$). Depois de fluidizar, as partículas ficam livres para se afastar umas das outras.`,
            },
            {
              label: r`Fica praticamente constante, pois o leito expande`,
              correct: true,
              feedback: r`Exato! A queda de pressão no leito fluidizado equivale ao peso aparente total das partículas dividido pela área — como a massa de sólidos não mudou, $\Delta p$ estabiliza e o leito apenas aumenta de altura.`,
            },
          ],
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
      title: "Sedimentação por gravidade e centrifugação",
      blocks: [
        {
          type: "text",
          text: r`Separar sólidos suspensos em um líquido ou gás depende de criar uma força que puxe a partícula contra o fluido mais rápido do que a corrente consegue carregá-la. Quando o peso aparente (ou a força centrífuga) se equilibra com o arraste do fluido, a partícula passa a cair em **velocidade terminal** constante $v_t$.`,
        },
        {
          type: "formula",
          title: "Velocidade terminal (Lei de Stokes)",
          text: r`$$v_t = \frac{(\rho_p - \rho)\,g\,d^2}{18\,\mu}, \qquad \text{válida para } Re_p = \frac{\rho v_t d}{\mu} < 1$$ onde $\rho_p$ e $d$ são a densidade e o diâmetro da partícula, e $\rho$ e $\mu$ são a densidade e a viscosidade do fluido.`,
        },
        {
          type: "intuition",
          title: "Por que a área do decantador não depende da altura?",
          text: r`Num **decantador contínuo (teoria de Hazen)** com vazão $Q$ e área de piso $A$, o fluido atravessa o tanque enquanto a partícula cai. A razão $Q/A$ é chamada de **taxa de aplicação superficial**: uma partícula só chega ao fundo antes de sair se $v_t \ge \dfrac{Q}{A}$, logo a área necessária é $$A = \frac{Q}{v_t}.$$ Se você dobrar a profundidade do tanque mantendo $A$, a partícula leva o dobro do tempo para cair até o fundo, mas o fluido também demora o dobro do tempo para atravessar o tanque — os dois efeitos se cancelam! É exatamente por isso que **decantadores lamelares** empilham placas inclinadas: multiplicam a área projetada de sedimentação sem ocupar mais espaço no piso.`,
        },
        {
          type: "formula",
          title: "Centrífugas e fator G",
          text: r`Como $v_t \propto d^2$, partículas muito finas sedimentam em milímetros por minuto sob gravidade. Numa **centrífuga**, trocamos $g$ pela aceleração centrífuga $\omega^2 r$: $$G = \frac{\omega^2 r}{g}, \qquad v_{t,\text{cent}} = G \cdot v_t$$ onde $\omega = \dfrac{2\pi \cdot \text{rpm}}{60}$ (em $\text{rad/s}$) e $r$ é o raio de rotação.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Stokes, verificação de Reynolds e centrífuga",
          open: true,
          statement: r`Uma partícula de $d = 50\text{ }\mu\text{m}$ ($5 \times 10^{-5}\text{ m}$) e $\rho_p = 2000\text{ kg/m}^3$ está suspensa em água ($\rho = 1000\text{ kg/m}^3$, $\mu = 10^{-3}\text{ Pa}\cdot\text{s}$). Calcule sua velocidade terminal pela gravidade, confirme se Stokes é válido e ache a velocidade em uma centrífuga a $3000\text{ rpm}$ com $r = 0{,}1\text{ m}$.`,
          understand: r`Primeiro aplicamos Stokes com $g = 9{,}81\text{ m/s}^2$, depois checamos se $Re_p < 1$, e por fim multiplicamos $v_t$ pelo fator $G$ da centrífuga.`,
          steps: [
            r`**Calcule $v_t$ pela Lei de Stokes:** $$v_t = \frac{(2000 - 1000) \cdot 9{,}81 \cdot (5 \times 10^{-5})^2}{18 \cdot 10^{-3}} = \frac{9810 \cdot 2{,}5 \times 10^{-9}}{0{,}018} \approx 1{,}36 \times 10^{-3}\text{ m/s} \approx 1{,}4\text{ mm/s}.$$`,
            r`**Verifique a validade ($Re_p < 1$):** $$Re_p = \frac{1000 \cdot 0{,}00136 \cdot 5 \times 10^{-5}}{10^{-3}} \approx 0{,}068 < 1 \quad\text{(Stokes vale!).}$$`,
            r`**Calcule o fator $G$ a $3000\text{ rpm}$:** $$\omega = \frac{2\pi \cdot 3000}{60} \approx 314{,}2\text{ rad/s} \implies G = \frac{314{,}2^2 \cdot 0{,}1}{9{,}81} \approx 1006.$$`,
            r`**Multiplique $v_t$ por $G$:** $$v_{t,\text{cent}} \approx 1006 \cdot 1{,}4\text{ mm/s} \approx 1{,}4\text{ m/s}.$$`,
          ],
          answer: r`$v_t \approx 1{,}4\text{ mm/s}$ ($Re_p \approx 0{,}07 < 1$); na centrífuga, $G \approx 1000$ e $v_{t,\text{cent}} \approx 1{,}4\text{ m/s}$`,
          takeaway: r`A centrífuga acelera a separação mil vezes sem mudar a partícula — basta lembrar de converter $\text{rpm}$ para $\text{rad/s}$ antes de elevar ao quadrado.`,
        },
      ],
    },
    {
      id: "ciclones",
      title: "Ciclones e eficiência de coleta",
      blocks: [
        {
          type: "text",
          text: r`Para remover pó de um gás sem partes móveis nem manutenção pesada, usa-se o **ciclone**. O gás sujo entra tangencialmente no topo e desce em espiral: a força centrífuga arremessa as partículas contra a parede do cone, onde elas escorregam para o fundo, enquanto o gás limpo inverte o sentido e sobe pelo vórtice central. É ótimo e barato para partículas acima de $\sim 5\text{ }\mu\text{m}$.`,
        },
        {
          type: "formula",
          title: "Diâmetro de corte (Lapple) e eficiência global",
          text: r`$$d_{50} = \sqrt{\frac{9\,\mu\,b}{2\pi\,N_e\,V_i\,(\rho_p - \rho)}}, \qquad \eta = \sum x_i\,\eta_i$$ onde $d_{50}$ é o tamanho de partícula coletado com $50\%$ de eficiência, $b$ é a largura do duto de entrada, $N_e$ é o número efetivo de voltas do gás e $V_i$ é a velocidade de entrada.`,
        },
        {
          type: "text",
          text: r`Como $d_{50} \propto \dfrac{1}{\sqrt{V_i}}$, aumentar a velocidade de entrada reduz $d_{50}$ (ou seja, melhora a coleta de partículas menores, ao custo de mais perda de carga). Quando a mistura tem vários tamanhos, a **eficiência global** $\eta$ pondera a eficiência $\eta_i$ de cada faixa pela sua fração mássica $x_i$ (ou diretamente $\eta = \dot{m}_{\text{retido}}/\dot{m}_{\text{entrada}}$). Para partículas submicrométricas ($< 1\text{ }\mu\text{m}$), ciclones não dão conta: recorre-se a **filtros de mangas**, **precipitadores eletrostáticos** ou **lavadores (*scrubbers*)**.`,
        },
        {
          type: "checkpoint",
          question: r`Se você dobrar a profundidade de um decantador contínuo ideal mantendo a mesma área superficial $A$ e a mesma vazão $Q$, o que ocorre com a menor partícula que ele consegue remover?`,
          options: [
            {
              label: r`Passa a remover partículas menores porque o tanque tem o dobro do volume`,
              feedback: r`Apesar de o tempo de residência dobrar, a altura que a partícula precisa cair até o fundo também dobra — um efeito cancela o outro.`,
            },
            {
              label: r`Nada muda: a remoção depende apenas da taxa $Q/A$`,
              correct: true,
              feedback: r`Correto! Pela teoria de Hazen, a condição de coleta é $v_t \ge Q/A$, independente da profundidade.`,
            },
          ],
        },
      ],
    },
    {
      id: "filtracao",
      title: "Filtração a pressão constante (equação de Ruth)",
      blocks: [
        {
          type: "text",
          text: r`Na filtração em torta, uma suspensão é pressionada contra um tecido ou tela (**meio filtrante**). Os sólidos ficam retidos formando uma camada chamada **torta**, que fica mais espessa a cada segundo. Por isso, mesmo mantendo a queda de pressão $\Delta p$ constante, a vazão de filtrado vai caindo ao longo do tempo.`,
        },
        {
          type: "formula",
          title: "Equação de Ruth (pressão constante)",
          text: r`$$\frac{t}{V} = \frac{K}{2}V + B, \qquad K = \frac{\mu\,\alpha\,c}{A^2\,\Delta p}, \qquad B = \frac{\mu\,R_m}{A\,\Delta p}$$ onde $t$ é o tempo, $V$ o volume acumulado de filtrado, $A$ a área de filtração, $c$ a massa de sólidos secos por volume de filtrado, $\alpha$ a resistência específica da torta e $R_m$ a resistência do meio filtrante.`,
        },
        {
          type: "recipe",
          title: "Como analisar dados de laboratório com a equação de Ruth",
          steps: [
            r`Meça vários pares $(t, V)$ em pressão constante $\Delta p$ e calcule $t/V$ para cada ponto.`,
            r`Plote $\dfrac{t}{V}$ (eixo vertical) contra $V$ (eixo horizontal): a curva vira uma **reta**.`,
            r`Use a **inclinação** ($\dfrac{K}{2}$) para determinar a resistência da torta ($\alpha$) e o **intercepto** ($B$) para achar a resistência do meio filtrante ($R_m$).`,
          ],
        },
        {
          type: "warning",
          text: r`**Armadilha das tortas compressíveis!** Em muitas tortas biológicas ou gelatinosas, aumentar a pressão esmaga os poros: $\alpha = \alpha_0\,\Delta p^s$ ($0 < s < 1$). Enquanto numa torta incompressível ($s=0$) dobrar $\Delta p$ faz $K$ e o tempo caírem à metade, numa torta compressível com $s = 0{,}5$ temos $K \propto \dfrac{\Delta p^{0{,}5}}{\Delta p} = \Delta p^{-0{,}5}$, então dobrar $\Delta p$ reduz o termo da torta apenas para $2^{-0{,}5} \approx 71\%$!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando tempo de filtração pela equação de Ruth",
          open: true,
          statement: r`Um ensaio de filtração a pressão constante forneceu a reta $\dfrac{t}{V} = 2000\,V + 500$, com $t$ em segundos e $V$ em $\text{m}^3$. Quanto tempo leva para coletar $V = 0{,}5\text{ m}^3$ de filtrado?`,
          understand: r`A equação dá $t/V$ em função de $V$; multiplicando ambos os lados por $V$, obtemos $t = 2000V^2 + 500V$ diretamente.`,
          steps: [
            r`**Isole $t$ multiplicando por $V$:** $$t = 2000\,V^2 + 500\,V.$$`,
            r`**Substitua $V = 0{,}5\text{ m}^3$:** $$t = 2000\cdot(0{,}5)^2 + 500\cdot(0{,}5) = 2000\cdot 0{,}25 + 250 = 500 + 250 = 750\text{ s}.$$`,
          ],
          answer: r`$t = 750\text{ s}$ ($12\text{ min e }30\text{ s}$)`,
          takeaway: r`Na reta $\frac{t}{V} = \frac{K}{2}V + B$, a inclinação $2000$ já é $\frac{K}{2}$ (e não $K$!) — atenção se precisar isolar $K$ para achar $\alpha$.`,
        },
        {
          type: "checkpoint",
          question: r`Ao plotar $\dfrac{t}{V}$ contra $V$ em um teste a pressão constante, o que você obtém diretamente a partir da inclinação e do intercepto da reta?`,
          options: [
            {
              label: r`Inclinação dá a resistência do meio ($R_m$) e intercepto dá a da torta ($\alpha$)`,
              feedback: r`É exatamente o inverso! O termo que cresce com o volume filtrado $V$ vem do acúmulo da torta ($K/2$), enquanto a resistência fixa do tecido ($R_m$) aparece no termo constante $B$.`,
            },
            {
              label: r`Inclinação dá a resistência da torta ($\alpha$) e intercepto dá a do meio ($R_m$)`,
              correct: true,
              feedback: r`Isso mesmo! A inclinação vale $K/2$ (proporcional a $\alpha$) e o intercepto vale $B$ (proporcional a $R_m$).`,
            },
          ],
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
      title: "Equilíbrio líquido-vapor (ELV), Raoult e volatilidade relativa",
      blocks: [
        {
          type: "text",
          text: r`Destilação, absorção e *stripping* funcionam porque duas fases em contato não dividem os componentes por igual: a substância mais volátil tende a se concentrar no vapor. Medimos essa tendência pelo **coeficiente de distribuição** $K_i = \dfrac{y_i}{x_i}$, em que $y_i$ é a fração molar no vapor e $x_i$ no líquido.`,
        },
        {
          type: "formula",
          title: "Lei de Raoult, ponto de bolha e ponto de orvalho",
          text: r`Para soluções ideais: $$y_i P = x_i P_i^{\text{sat}}, \qquad K_i = \frac{y_i}{x_i} = \frac{P_i^{\text{sat}}}{P}.$$ **Ponto de bolha** (dado $x_i$, soma $\sum y_i = 1$): $$P = \sum x_i P_i^{\text{sat}}.$$ **Ponto de orvalho** (dado $y_i$, soma $\sum x_i = 1$): $$\frac{1}{P} = \sum \frac{y_i}{P_i^{\text{sat}}}.$$`,
        },
        {
          type: "text",
          text: r`Aqui, $P$ é a pressão total do sistema e $P_i^{\text{sat}}(T)$ é a pressão de vapor do componente puro na temperatura $T$. No **ponto de bolha**, você parte do líquido conhecido ($x_i$) e acha em que pressão aparece a primeira bolha de vapor; no **ponto de orvalho**, parte do vapor conhecido ($y_i$) e acha em que pressão condensa a primeira gota de líquido.`,
        },
        {
          type: "formula",
          title: "Volatilidade relativa",
          text: r`$$\alpha = \frac{K_A}{K_B} = \frac{P_A^{\text{sat}}}{P_B^{\text{sat}}} \quad\implies\quad y = \frac{\alpha x}{1 + (\alpha - 1)x}\quad\text{(mistura binária)}$$ onde $A$ é o componente mais volátil ($\alpha \ge 1$).`,
        },
        {
          type: "intuition",
          title: "O que α diz sobre o equipamento?",
          text: r`Quanto maior $\alpha$, mais a curva de equilíbrio $y(x)$ se afasta da diagonal $y = x$, e mais fácil (e barata) é a separação. Se $\alpha = 1$, temos $y = x$: líquido e vapor têm a mesma composição e a destilação comum não separa nada.`,
        },
        {
          type: "warning",
          text: r`**Cuidado com os azeótropos!** Em misturas reais não-ideais (como etanol-água a $\approx 95\%$ em massa), existe uma composição específica onde $y = x$, isto é, a mistura ferve mantendo exatamente a mesma composição nas duas fases. A destilação simples trava nesse ponto — para ir além, é preciso mudar a pressão ou usar destilação extrativa/azeotrópica.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Pontos de bolha e orvalho para benzeno-tolueno",
          open: true,
          statement: r`A certa temperatura, benzeno ($B$) tem $P_B^{\text{sat}} = 100\text{ kPa}$ e tolueno ($T$) tem $P_T^{\text{sat}} = 40\text{ kPa}$. Calcule: (a) a pressão de bolha e $y_B$ para um líquido com $x_B = 0{,}5$; (b) a volatilidade relativa $\alpha$; (c) a pressão de orvalho para um vapor com $y_B = 0{,}5$.`,
          understand: r`Para a bolha, ponderamos $P_i^{\text{sat}}$ por $x_i$ e depois achamos $y_B = x_B P_B^{\text{sat}}/P$. Para o orvalho, somamos os inversos ponderados por $y_i$.`,
          steps: [
            r`**Pressão de bolha ($x_B = 0{,}5$, $x_T = 0{,}5$):** $$P_{\text{bolha}} = 0{,}5 \cdot 100 + 0{,}5 \cdot 40 = 50 + 20 = 70\text{ kPa}.$$ A composição da primeira bolha de vapor é: $$y_B = \frac{x_B P_B^{\text{sat}}}{P_{\text{bolha}}} = \frac{50}{70} \approx 0{,}714.$$`,
            r`**Volatilidade relativa:** $$\alpha = \frac{P_B^{\text{sat}}}{P_T^{\text{sat}}} = \frac{100}{40} = 2{,}5.$$`,
            r`**Pressão de orvalho ($y_B = 0{,}5$, $y_T = 0{,}5$):** $$\frac{1}{P_{\text{orv}}} = \frac{0{,}5}{100} + \frac{0{,}5}{40} = 0{,}005 + 0{,}0125 = 0{,}0175\text{ kPa}^{-1} \implies P_{\text{orv}} = \frac{1}{0{,}0175} \approx 57{,}1\text{ kPa}.$$`,
          ],
          answer: r`$P_{\text{bolha}} = 70\text{ kPa}$ ($y_B \approx 0{,}71$), $\alpha = 2{,}5$, $P_{\text{orv}} \approx 57{,}1\text{ kPa}$`,
          takeaway: r`Note que, na mesma temperatura, $P_{\text{bolha}} > P_{\text{orv}}$: acima de $70\text{ kPa}$ tudo é líquido; abaixo de $57{,}1\text{ kPa}$ tudo é vapor; entre as duas pressões coexistem líquido e vapor.`,
        },
      ],
    },
    {
      id: "estagios",
      title: "Estágios de equilíbrio, pratos reais e recheio",
      blocks: [
        {
          type: "text",
          text: r`Um **estágio de equilíbrio** (ou estágio teórico) é um modelo ideal em que as correntes de vapor e líquido que saem do prato atingiram exatamente o equilíbrio térmico e de fases. Como um estágio só dá um enriquecimento limitado, colunas empilham vários estágios em **contracorrente**: o vapor sobe trocando massa com o líquido que desce.`,
        },
        {
          type: "compare",
          title: "Da teoria para o equipamento real: Pratos vs. Recheio",
          left: {
            label: "Coluna de pratos",
            tone: "neutral",
            items: [
              r`O contato nos pratos não atinge $100\%$ do equilíbrio, então corrigimos com a **eficiência global** $E_O$ ($0 < E_O < 1$): $$N_{\text{real}} = \frac{N_{\text{teórico}}}{E_O}$$ (sempre arredondado para o inteiro acima).`,
              r`Preferida em colunas de grande diâmetro, altas pressões ou fluidos que formam incrustações (mais fácil de limpar).`,
            ],
          },
          right: {
            label: "Coluna recheada",
            tone: "neutral",
            items: [
              r`O contato é contínuo ao longo de um leito de anéis/selas. A altura do leito é dada pelo **HETP** (altura equivalente a um prato teórico): $$Z = N_{\text{teórico}} \cdot HETP.$$`,
              r`Ideal para diâmetros pequenos, baixa queda de pressão (vácuo) e **fluidos corrosivos** (recheio cerâmico ou plástico sai muito mais barato).`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Um projeto pediu $10$ estágios teóricos para uma coluna de pratos com eficiência global $E_O = 70\%$. Quantos pratos reais você deve construir?`,
          options: [
            {
              label: r`$7$ pratos`,
              feedback: r`Cuidado! Se cada prato real é *menos* eficiente que um prato teórico, você precisa de **mais** pratos reais, não menos — divida por $E_O$, não multiplique.`,
            },
            {
              label: r`$15$ pratos`,
              correct: true,
              feedback: r`Exato! $N_{\text{real}} = \frac{10}{0{,}70} \approx 14{,}29$, que arredondamos para cima para garantir a pureza: $15$ pratos reais.`,
            },
          ],
        },
      ],
    },
    {
      id: "absorcao",
      title: "Absorção gasosa: Lei de Henry, vazão mínima e Kremser",
      blocks: [
        {
          type: "text",
          text: r`Na **absorção**, um gás carregando um soluto indesejado (como $\text{CO}_2$ em gás natural) sobe por uma coluna enquanto um solvente líquido desce lavando e dissolvendo o soluto. O processo inverso — usar um gás limpo ou vapor para arrastar um soluto do líquido — é o **esgotamento (*stripping*)**.`,
        },
        {
          type: "text",
          text: r`Para gases diluídos, o equilíbrio obedece à **Lei de Henry**: $y = m x$, onde $m$ é a inclinação da linha de equilíbrio. Pense numa garrafa de refrigerante fechada e gelada: quanto **maior a pressão** e **menor a temperatura**, menor é $m$ e mais fácil é dissolver o gás no líquido — exatamente as condições que favorecem a absorção!`,
        },
        {
          type: "formula",
          title: "Vazão mínima, fator de absorção e equação de Kremser",
          text: r`$$\left(\frac{L}{V}\right)_{\min} = \frac{y_{\text{ent}} - y_{\text{saí}}}{x^*_{\text{saí}} - x_{\text{ent}}}, \qquad x^*_{\text{saí}} = \frac{y_{\text{ent}}}{m}, \qquad A = \frac{L}{mV}$$ Para líquido entrando limpo ($x_{\text{ent}} = 0$) em $N$ estágios teóricos (com $A \ne 1$): $$\text{Fração absorvida} = \frac{y_{\text{ent}} - y_{\text{saí}}}{y_{\text{ent}}} = \frac{A^{N+1} - A}{A^{N+1} - 1}.$$`,
        },
        {
          type: "intuition",
          title: "Por que operar com fator de absorção A entre 1,2 e 2?",
          text: r`O fator de absorção $A = \dfrac{L}{mV}$ compara a inclinação da linha de operação ($L/V$) com a da curva de equilíbrio ($m$). Se $A \le 1$, falta solvente e mesmo infinitos pratos não atingem separação total; se $A$ ficar próximo de $1$, você precisa de uma torre altíssima (muitos estágios). Por outro lado, se $A$ for enorme, você gasta solvente demais e encarece a recuperação dele depois. Na prática, **$A \approx 1{,}2\text{ a }2$** é o equilíbrio econômico ideal. (No *stripping*, usa-se o inverso: o fator de esgotamento $S = \dfrac{mV}{L} = \dfrac{1}{A}$.)`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Razão mínima e fração absorvida por Kremser",
          open: true,
          statement: r`Um gás com $y_{\text{ent}} = 0{,}02$ deve sair com $y_{\text{saí}} = 0{,}002$ usando um solvente limpo ($x_{\text{ent}} = 0$) com constante de equilíbrio $m = 2$. Calcule $(L/V)_{\min}$ e, se operarmos com $L/V = 3$ em $N = 3$ estágios teóricos, qual a fração absorvida?`,
          understand: r`Primeiro achamos a concentração máxima possível no líquido de saída ($x^*_{\text{saí}}$ em equilíbrio com $y_{\text{ent}}$) para obter $(L/V)_{\min}$. Depois calculamos $A = L/(mV)$ e substituímos em Kremser.`,
          steps: [
            r`**Concentração de equilíbrio na saída e vazão mínima:** $$x^*_{\text{saí}} = \frac{y_{\text{ent}}}{m} = \frac{0{,}02}{2} = 0{,}01 \implies \left(\frac{L}{V}\right)_{\min} = \frac{0{,}02 - 0{,}002}{0{,}01 - 0} = \frac{0{,}018}{0{,}01} = 1{,}8.$$`,
            r`**Fator de absorção com $L/V = 3$:** $$A = \frac{L}{mV} = \frac{3}{2} = 1{,}5.$$`,
            r`**Fração absorvida em $N = 3$ estágios (Kremser):** $$\frac{A^{3+1} - A}{A^{3+1} - 1} = \frac{1{,}5^4 - 1{,}5}{1{,}5^4 - 1} = \frac{5{,}0625 - 1{,}5}{5{,}0625 - 1} = \frac{3{,}5625}{4{,}0625} \approx 0{,}877 \approx 88\%.$$`,
          ],
          answer: r`$(L/V)_{\min} = 1{,}8$; com $A = 1{,}5$ e $N = 3$, absorve $\approx 88\%$ do soluto`,
          takeaway: r`Note que $L/V = 3$ é cerca de $1{,}67$ vezes $(L/V)_{\min}$, bem dentro da faixa prática ($A = 1{,}5$).`,
        },
        {
          type: "checkpoint",
          question: r`Quais condições de operação favorecem a **absorção** de um gás em um solvente líquido?`,
          options: [
            {
              label: r`Pressão baixa e temperatura alta`,
              feedback: r`Isso favorece o processo oposto (*stripping*/desgaseificação), pois expulsa o gás do líquido — pense num refrigerante quente e aberto perdendo o gás.`,
            },
            {
              label: r`Pressão alta e temperatura baixa`,
              correct: true,
              feedback: r`Exato! Pressão alta empurra o gás para a fase líquida e temperatura baixa aumenta a solubilidade (reduz $m$ na Lei de Henry).`,
            },
          ],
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
      title: "Vaporização flash: um estágio de equilíbrio",
      blocks: [
        {
          type: "text",
          text: r`Imagine uma corrente líquida quente sob pressão que passa por uma válvula e entra em um tambor de pressão mais baixa. Parte dela vaporiza instantaneamente (*flash*), separando a alimentação $F$ (composição $z_i$) em um vapor $V$ ($y_i$) e um líquido $L$ ($x_i$) que saem em **equilíbrio** ($y_i = K_i x_i$). É o equipamento mais simples de separação: exatamente **um estágio de equilíbrio**.`,
        },
        {
          type: "formula",
          title: "Equação de Rachford-Rice",
          text: r`Definindo a fração molar vaporizada $\psi = \dfrac{V}{F}$ ($0 < \psi < 1$): $$\sum_i \frac{z_i(K_i - 1)}{1 + \psi(K_i - 1)} = 0, \qquad x_i = \frac{z_i}{1 + \psi(K_i - 1)}, \qquad y_i = K_i x_i.$$ Num **binário** ($A, B$) com $K_A, K_B$ conhecidos, sai direto sem tentativa e erro: $$x_A = \frac{1 - K_B}{K_A - K_B}, \qquad y_A = K_A x_A, \qquad \psi = \frac{z_A - x_A}{y_A - x_A}.$$`,
        },
        {
          type: "intuition",
          title: "De onde vem a equação de Rachford-Rice?",
          text: r`Do balanço de massa ($z_i = \psi y_i + (1-\psi)x_i$) com $y_i = K_i x_i$, isolamos $x_i$ e $y_i$. Em vez de resolver $\sum x_i = 1$, impomos $\sum (y_i - x_i) = 0$ — isso gera uma função estritamente decrescente em $\psi$, fácil de resolver. E um truque valioso de prova: **qualquer componente com $K_i = 1$ zera seu termo e desaparece da soma!**`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Flash binário e flash multicomponente",
          open: true,
          statement: r`(a) Um flash binário opera com $K_A = 2$, $K_B = 0{,}5$ e alimentação $z_A = 0{,}5$. Ache $x_A$, $y_A$ e $\psi$. (b) Em um flash ternário com $z = (0{,}3;\,0{,}4;\,0{,}3)$ e $K = (3;\,1;\,0{,}3)$, ache $\psi$.`,
          understand: r`No binário, achamos $x_A$ e $y_A$ diretamente de $K_A, K_B$ e depois $\psi$ pelo balanço. No ternário, o componente do meio tem $K_2 = 1$, sumindo da soma e reduzindo Rachford-Rice a uma equação de $1^{\circ}$ grau!`,
          steps: [
            r`**Item (a) — Composições no binário:** $$x_A = \frac{1 - 0{,}5}{2 - 0{,}5} = \frac{0{,}5}{1{,}5} = \frac{1}{3} \approx 0{,}333, \qquad y_A = 2 \cdot \frac{1}{3} = \frac{2}{3} \approx 0{,}667.$$`,
            r`**Item (a) — Fração vaporizada $\psi$:** $$\psi = \frac{z_A - x_A}{y_A - x_A} = \frac{0{,}5 - 1/3}{2/3 - 1/3} = \frac{1/6}{1/3} = 0{,}5.$$`,
            r`**Item (b) — Rachford-Rice no ternário ($K_2 - 1 = 0$):** $$\frac{0{,}3(3-1)}{1+2\psi} + 0 + \frac{0{,}3(0{,}3-1)}{1-0{,}7\psi} = 0 \implies \frac{0{,}6}{1+2\psi} = \frac{0{,}21}{1-0{,}7\psi}.$$`,
            r`**Resolva para $\psi$:** $$0{,}6(1 - 0{,}7\psi) = 0{,}21(1 + 2\psi) \implies 0{,}6 - 0{,}42\psi = 0{,}21 + 0{,}42\psi \implies 0{,}39 = 0{,}84\psi \implies \psi \approx 0{,}464.$$`,
          ],
          answer: r`(a) $x_A \approx 0{,}333$, $y_A \approx 0{,}667$, $\psi = 0{,}5$; (b) $\psi \approx 0{,}46$`,
          takeaway: r`Se um componente tiver $K = 1$, risque o termo dele da soma na hora — isso costuma transformar um problema aparentemente numérico em conta de cabeça.`,
        },
      ],
    },
    {
      id: "coluna",
      title: "Coluna de destilação e método de McCabe-Thiele",
      blocks: [
        {
          type: "text",
          text: r`Quando um único flash não atinge a pureza desejada, empilhamos vários estágios em uma **coluna de destilação**. No topo, um **condensador** liquefaz o vapor que sai: uma fração sai como produto **destilado ($D$, fração $x_D$)** e o restante volta para dentro como **refluxo ($L$)**, definido pela **razão de refluxo** $R = \dfrac{L}{D}$. No fundo, um **refervedor** vaporiza parte do líquido para manter o vapor subindo e retira o **produto de fundo ($B$, fração $x_B$)**.`,
        },
        {
          type: "formula",
          title: "Balanços globais e linhas de operação (McCabe-Thiele)",
          text: r`$$F = D + B, \qquad F z_F = D x_D + B x_B \implies D = F\,\frac{z_F - x_B}{x_D - x_B}$$ Sob a hipótese de **transbordamento molar constante** (vazões molares de líquido e vapor constantes em cada seção), a **retificação** segue $y = \dfrac{R}{R+1}x + \dfrac{x_D}{R+1}$ (carga do condensador $V = (R+1)D$) e a **linha $q$** segue $y = \dfrac{q}{q-1}x - \dfrac{z_F}{q-1}$.`,
        },
        {
          type: "list",
          items: [
            r`**Linha de esgotamento (abaixo da alimentação):** reta de inclinação $\dfrac{L'}{V'} > 1$ que liga $(x_B, x_B)$ ao cruzamento entre a retificação e a linha $q$.`,
            r`**Líquido saturado ($q = 1$):** linha $q$ **vertical** em $x = z_F$.`,
            r`**Vapor saturado ($q = 0$):** linha $q$ **horizontal** em $y = z_F$.`,
            r`**Líquido sub-resfriado / frio ($q > 1$):** ao entrar na coluna, condensa parte do vapor para se aquecer até o ponto de bolha (inclinação positiva $> 1$).`,
          ],
        },
        {
          type: "recipe",
          title: "Roteiro do método gráfico de McCabe-Thiele",
          steps: [
            r`Desenhe a curva de equilíbrio $y(x)$ e a diagonal auxiliar $y = x$.`,
            r`Trace a reta de **retificação** passando por $(x_D, x_D)$ com inclinação $\dfrac{R}{R+1}$ (intercepto $\dfrac{x_D}{R+1}$), e a **linha $q$** partindo de $(z_F, z_F)$.`,
            r`Ligue $(x_B, x_B)$ ao ponto onde a retificação e a linha $q$ se cruzam para traçar a reta de **esgotamento**.`,
            r`Comece em $(x_D, x_D)$ e vá descendo em degraus (horizontal até a curva de equilíbrio, vertical até a linha de operação) até passar de $x_B$. Cada degrau é um estágio teórico; o **prato ótimo de alimentação** é aquele em que o degrau cruza a interseção das linhas de operação.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Uma coluna recebe alimentação como **líquido saturado** ($q = 1$) com fração $z_F = 0{,}5$. Como é a linha $q$ no diagrama de McCabe-Thiele?`,
          options: [
            {
              label: r`Uma reta horizontal em $y = 0{,}5$`,
              feedback: r`Reta horizontal em $y = z_F$ ocorre para **vapor saturado** ($q = 0$).`,
            },
            {
              label: r`Uma reta vertical em $x = 0{,}5$`,
              correct: true,
              feedback: r`Exato! Quando $q = 1$, o denominador $q - 1$ zera na forma explícita, indicando uma reta vertical passando por $(0{,}5;\,0{,}5)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "limites",
      title: "Refluxo total, refluxo mínimo e compromisso de projeto",
      blocks: [
        {
          type: "text",
          text: r`Ao projetar uma coluna para atingir $x_D$ e $x_B$, você escolhe a razão de refluxo $R$. Essa escolha fica presa entre dois extremos físicos impossíveis de operar comercialmente:`,
        },
        {
          type: "compare",
          title: "Os dois limites de operação",
          left: {
            label: "Refluxo total (R → ∞, D = 0)",
            tone: "neutral",
            items: [
              r`Todo o condensado volta ($D = 0$): as linhas de operação colam na diagonal $y = x$.`,
              r`Exige o **número mínimo de estágios ($N_{\min}$)** possível — mas não entrega produto e consome energia infinita por mol destilado.`,
            ],
          },
          right: {
            label: "Refluxo mínimo (R = R_min)",
            tone: "neutral",
            items: [
              r`O cruzamento das linhas toca a curva de equilíbrio (ponto de *pinch*).`,
              r`Consome o **mínimo de energia**, mas exigiria **infinitos pratos** para vencer o estrangulamento.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Fenske (refluxo total) e R_min",
          text: r`$$N_{\min} = \frac{\ln\!\left[\dfrac{x_D}{1-x_D}\cdot\dfrac{1-x_B}{x_B}\right]}{\ln\alpha}, \qquad R_{\min} = \frac{x_D - y^*}{y^* - x^*}\;\;\text{(liq. saturado, } x^*=z_F,\; y^*=y(z_F)\text{)}.$$`,
        },
        {
          type: "text",
          text: r`Na indústria, escolhe-se um meio-termo econômico: **$R \approx 1{,}2\text{ a }1{,}5\,R_{\min}$**. Mais refluxo reduz o número de pratos (menos investimento na torre), mas exige um refervedor e condensador maiores (mais gasto contínuo de vapor e água de resfriamento). Definido $R$, estima-se o número real de estágios $N$ a partir de $N_{\min}$ e $R_{\min}$ pela **correlação de Gilliland**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando N_min, R_min e carga do condensador",
          open: true,
          statement: r`Para uma mistura com $\alpha = 2{,}5$, alimentação líquida saturada $z_F = 0{,}5$, $x_D = 0{,}95$ e $x_B = 0{,}05$, calcule $N_{\min}$ (Fenske) e $R_{\min}$. Se escolhermos $R = 1{,}3\,R_{\min}$, qual será o refluxo de operação?`,
          understand: r`Aplicamos Fenske diretamente para $N_{\min}$. Para $R_{\min}$, achamos primeiro $y^*$ em equilíbrio com $x^* = z_F = 0{,}5$ usando a fórmula da volatilidade relativa.`,
          steps: [
            r`**Calcule $N_{\min}$ por Fenske:** $$N_{\min} = \frac{\ln\!\left(\dfrac{0{,}95}{0{,}05}\cdot\dfrac{0{,}95}{0{,}05}\right)}{\ln 2{,}5} = \frac{\ln(19 \cdot 19)}{\ln 2{,}5} = \frac{\ln 361}{\ln 2{,}5} \approx \frac{5{,}889}{0{,}916} \approx 6{,}4\text{ estágios.}$$`,
            r`**Ache $y^*$ em equilíbrio com $x^* = 0{,}5$:** $$y^* = \frac{\alpha x^*}{1 + (\alpha - 1)x^*} = \frac{2{,}5 \cdot 0{,}5}{1 + 1{,}5 \cdot 0{,}5} = \frac{1{,}25}{1{,}75} \approx 0{,}714.$$`,
            r`**Calcule $R_{\min}$ e $R$ de operação:** $$R_{\min} = \frac{0{,}95 - 0{,}714}{0{,}714 - 0{,}5} = \frac{0{,}236}{0{,}214} \approx 1{,}10 \implies R = 1{,}3 \cdot 1{,}10 \approx 1{,}43.$$`,
          ],
          answer: r`$N_{\min} \approx 6{,}4$ estágios, $R_{\min} \approx 1{,}1$, e $R_{\text{op}} \approx 1{,}43$`,
          takeaway: r`Lembre que Fenske inclui o refervedor parcial no total de estágios quando aplicável, e que $R_{\min}$ depende fortemente da condição térmica $q$ da carga.`,
        },
        {
          type: "checkpoint",
          question: r`Se o engenheiro aumentar muito a razão de refluxo $R$ de uma coluna de destilação (mantendo $x_D$ e $x_B$), o que acontece com o projeto?`,
          options: [
            {
              label: r`Precisa de menos pratos, mas gasta mais energia no condensador e no refervedor`,
              correct: true,
              feedback: r`Perfeito! Aumentar $R$ afasta as linhas de operação da curva de equilíbrio (menos degraus), mas faz mais vapor circular ($V = (R+1)D$), aumentando a carga térmica.`,
            },
            {
              label: r`Precisa de mais pratos e gasta menos energia`,
              feedback: r`É o contrário! Isso ocorre quando você *reduz* $R$ em direção a $R_{\min}$.`,
            },
          ],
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
      title: "Tanques agitados, impelidores e chicanas",
      blocks: [
        {
          type: "text",
          text: r`Agitar um tanque não é apenas fazer o líquido girar em círculos. Se o fluido rodar todo junto como um bloco sólido em volta do eixo, quase não há troca entre as camadas — forma-se um **vórtice** fundo no centro que desperdiça potência, mistura mal e ainda pode sugar ar para dentro do processo.`,
        },
        {
          type: "text",
          text: r`Para evitar isso, instalam-se **chicanas** (em geral $4$ placas verticais presas à parede do tanque): elas quebram o giro puro e convertem rotação em circulação vertical e turbulência. Além delas, escolhemos o **impelidor** certo para cada tarefa:`,
        },
        {
          type: "compare",
          title: "Escolha do impelidor pelo objetivo",
          left: {
            label: "Fluxo radial e viscosos",
            tone: "neutral",
            items: [
              r`**Turbina Rushton (pás retas, radial):** joga o fluido para a parede com **alto cisalhamento**; excelente para dispersar bolhas de gás e gotículas em emulsões.`,
              r`**Âncora e fita helicoidal:** para líquidos muito viscosos (mel, pastas, polímeros); giram raspando a parede para evitar zonas mortas.`,
            ],
          },
          right: {
            label: "Fluxo axial (bombeamento)",
            tone: "neutral",
            items: [
              r`**Hélice e turbina de pás inclinadas (axial):** empurram o fluido para cima e para baixo gerando **muito bombeamento com pouca potência**.`,
              r`Ideais para homogeneizar líquidos miscíveis e manter **sólidos em suspensão** (na *rotação de suspensão completa* de Zwietering, nenhuma partícula fica parada no fundo por mais de $1\text{ a }2\text{ s}$).`,
            ],
          },
        },
      ],
    },
    {
      id: "potencia",
      title: "Reynolds de agitação, regimes e potência",
      blocks: [
        {
          type: "text",
          text: r`Para prever a potência exigida pelo motor, caracterizamos o escoamento no tanque com o **número de Reynolds de agitação** e o **número de potência ($N_p$)**.`,
        },
        {
          type: "formula",
          title: "Números adimensionais, bombeamento e velocidade de ponta",
          text: r`$$Re = \frac{\rho N D^2}{\mu}, \qquad N_p = \frac{P}{\rho N^3 D^5}, \qquad Q = N_Q N D^3, \qquad v_{\text{ponta}} = \pi N D$$ onde $N$ é a rotação em **rps** (rotações por segundo, $\text{s}^{-1}$), $D$ é o diâmetro do impelidor ($\text{m}$) e $N_Q$ é o número de bombeamento.`,
        },
        {
          type: "compare",
          title: "Regime laminar vs. Regime turbulento",
          left: {
            label: "Laminar (Re < 10)",
            tone: "neutral",
            items: [
              r`$N_p \cdot Re = K_L$ (constante da geometria do impelidor).`,
              r`Substituindo $N_p$ e $Re$: **$P = K_L\,\mu N^2 D^3$**.`,
              r`A potência **não depende da densidade $\rho$**, apenas da viscosidade $\mu$!`,
            ],
          },
          right: {
            label: "Turbulento com chicanas (Re > 10⁴)",
            tone: "neutral",
            items: [
              r`$N_p$ torna-se constante (Rushton $\approx 5$; hélice $\approx 0{,}3\text{ a }0{,}5$).`,
              r`Logo: **$P = N_p\,\rho N^3 D^5$**.`,
              r`Não depende da viscosidade, mas explode com **$N^3$** e **$D^5$** (dobrar $N$ multiplica $P$ por $8$; dobrar $D$ multiplica $P$ por $32$!).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Nunca jogue a rotação em **rpm** diretamente nas fórmulas! Divida sempre por $60$ para converter em **rps** antes de calcular $Re$ ou $N^3$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Potência no regime turbulento vs. laminar",
          open: true,
          statement: r`(a) Água ($\rho = 1000\text{ kg/m}^3$, $\mu = 10^{-3}\text{ Pa}\cdot\text{s}$) é agitada por uma turbina Rushton ($N_p = 5$) de $D = 0{,}3\text{ m}$ a $N = 2\text{ rps}$. Calcule $Re$, $P$ e $v_{\text{ponta}}$. (b) Se o tanque tiver mel ($\mu = 10\text{ Pa}\cdot\text{s}$, $\rho = 1400\text{ kg/m}^3$) com $N = 1\text{ rps}$ e $K_L = 65$, qual é a potência?`,
          understand: r`Primeiro calculamos $Re$ para descobrir o regime. Na água, $Re$ será alto (turbulento, usa $P = N_p\rho N^3 D^5$). No mel, $Re$ será baixo (laminar, usa $P = K_L\mu N^2 D^3$).`,
          steps: [
            r`**Item (a) — Reynolds na água:** $$Re = \frac{1000 \cdot 2 \cdot (0{,}3)^2}{10^{-3}} = \frac{180}{10^{-3}} = 1{,}8 \times 10^5 > 10^4 \quad\text{(turbulento).}$$`,
            r`**Item (a) — Potência e velocidade de ponta:** $$P = 5 \cdot 1000 \cdot 2^3 \cdot (0{,}3)^5 = 5 \cdot 1000 \cdot 8 \cdot 0{,}00243 \approx 97{,}2\text{ W}, \qquad v_{\text{ponta}} = \pi \cdot 2 \cdot 0{,}3 \approx 1{,}9\text{ m/s}.$$`,
            r`**Item (b) — Reynolds e potência no mel:** $$Re = \frac{1400 \cdot 1 \cdot (0{,}3)^2}{10} = 12{,}6 \quad\text{(regime laminar/transição)}.$$ Usando a lei laminar: $$P = K_L\mu N^2 D^3 = 65 \cdot 10 \cdot 1^2 \cdot (0{,}3)^3 = 650 \cdot 0{,}027 \approx 17{,}6\text{ W}.$$`,
          ],
          answer: r`(a) $Re = 1{,}8 \times 10^5$, $P \approx 97\text{ W}$, $v_{\text{ponta}} \approx 1{,}9\text{ m/s}$; (b) $Re \approx 13$, $P \approx 17{,}6\text{ W}$`,
          takeaway: r`Repare no efeito de $D^5$: mesmo um impelidor de $30\text{ cm}$ exige quase $100\text{ W}$ na água; se você dobrasse $D$ para $60\text{ cm}$ mantendo $2\text{ rps}$, a potência saltaria $32$ vezes para mais de $3\text{ kW}$!`,
        },
        {
          type: "checkpoint",
          question: r`Em um tanque agitado no regime **laminar** ($Re < 10$), se o fluido for trocado por outro de mesma viscosidade $\mu$, mas com o dobro da densidade $\rho$, o que acontece com a potência $P$?`,
          options: [
            {
              label: r`Dobra, porque $P = N_p \rho N^3 D^5$`,
              feedback: r`Cuidado! No regime laminar $N_p = K_L / Re$ é inversamente proporcional a $\rho$, então $\rho$ corta da equação da potência.`,
            },
            {
              label: r`Permanece igual, pois no laminar $P = K_L\mu N^2 D^3$ não depende de $\rho$`,
              correct: true,
              feedback: r`Correto! No regime laminar as forças viscosas dominam completamente a inércia, e $\rho$ desaparece da fórmula de $P$.`,
            },
          ],
        },
      ],
    },
    {
      id: "escala",
      title: "Ampliação de escala (scale-up)",
      blocks: [
        {
          type: "text",
          text: r`Passar um processo de um tanque piloto de laboratório ($D_1$) para um reator industrial ($D_2$) mantendo **semelhança geométrica** (todas as proporções do tanque iguais) traz um dilema clássico: é matematicamente impossível manter $Re$, $P/V$, $v_{\text{ponta}}$ e tempo de mistura iguais ao mesmo tempo. Por isso, você precisa escolher qual critério físico comanda o seu processo:`,
        },
        {
          type: "recipe",
          title: "Critérios de ampliação de escala (regime turbulento)",
          steps: [
            r`**Potência por unidade de volume ($P/V$) constante** (ideal para mistura, dispersão e transferência de massa $k_L a$): como $P \propto N^3 D^5$ e $V \propto D^3$, temos $P/V \propto N^3 D^2$, logo $$N_2 = N_1\left(\frac{D_1}{D_2}\right)^{2/3}.$$ A potência total cresce na mesma proporção do volume ($D^3$).`,
            r`**Velocidade de ponta ($\pi N D$) constante** (ideal quando há limite de cisalhamento máximo, como células vivas ou flocos frágeis): $$N_2 = N_1\,\frac{D_1}{D_2}.$$`,
            r`**Tempo de mistura constante** ($N$ constante): exige $N_2 = N_1$, mas então $P/V \propto D^2$ e $P \propto D^5$ — o custo energético explode na escala grande e raramente é viável.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Dobrando a escala do tanque",
          open: true,
          statement: r`Um tanque piloto com $N_1 = 2\text{ rps}$ terá suas dimensões lineares dobradas ($D_2 = 2\,D_1$) mantendo semelhança geométrica no regime turbulento. Calcule a nova rotação $N_2$ e o aumento da potência total pelos critérios de (a) $P/V$ constante e (b) velocidade de ponta constante.`,
          understand: r`Como $D_1/D_2 = 0{,}5$ e o volume aumenta $2^3 = 8$ vezes, aplicamos os dois expoentes de ampliação de escala.`,
          steps: [
            r`**Com $P/V$ constante:** $$N_2 = 2 \cdot (0{,}5)^{2/3} \approx 2 \cdot 0{,}630 = 1{,}26\text{ rps}.$$ Como $P/V$ é fixo e o volume cresceu $8$ vezes, a potência total $P$ aumenta **$8$ vezes**.`,
            r`**Com velocidade de ponta constante:** $$N_2 = 2 \cdot 0{,}5 = 1{,}0\text{ rps}.$$ Nesse caso $P \propto N^3 D^5 \propto (0{,}5)^3 \cdot 2^5 = 4\text{ vezes}$.`,
          ],
          answer: r`(a) $N_2 \approx 1{,}26\text{ rps}$ e $P_2 = 8\,P_1$; (b) $N_2 = 1{,}0\text{ rps}$ e $P_2 = 4\,P_1$`,
          takeaway: r`Na ampliação de escala industrial, a rotação quase sempre **diminui** ($N_2 < N_1$), enquanto a velocidade de ponta pode subir (no critério de $P/V$ constante) ou ficar igual.`,
        },
        {
          type: "checkpoint",
          question: r`Por que quase nunca ampliamos um tanque industrial mantendo o mesmo tempo de mistura ($N$ constante)?`,
          options: [
            {
              label: r`Porque o volume cai com $D^3$`,
              feedback: r`O volume *cresce* com $D^3$, não cai.`,
            },
            {
              label: r`Porque $P/V$ cresce com $D^2$ e a potência total explode com $D^5$`,
              correct: true,
              feedback: r`Exato! Se $N$ fica fixo e $D$ dobra, $P/V$ quadruplica e a potência total aumenta $32$ vezes — um motor gigantesco e cisalhamento excessivo.`,
            },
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
