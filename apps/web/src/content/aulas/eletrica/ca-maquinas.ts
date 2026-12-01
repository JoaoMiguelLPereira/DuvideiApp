import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const caMonofasico: Lesson = {
  slug: "circuitos-ca-monofasicos",
  title: "Circuitos CA Monofásicos",
  summary: "Senoides, valor eficaz, fasores, impedância, potências ativa, reativa e aparente, fator de potência e ressonância.",
  goals: [
    "Representar senoides por fasores e usar valores eficazes",
    "Calcular impedâncias de R, L e C e associá-las",
    "Calcular potências e o fator de potência",
    "Corrigir o fator de potência e analisar ressonância",
  ],
  sections: [
    {
      id: "fasores",
      title: "Senoides e fasores",
      blocks: [
        {
          type: "text",
          text: r`Em CA, $v(t)=V_m\cos(\omega t+\phi)$, com $\omega=2\pi f$ ($60$ Hz no Brasil). O **valor eficaz** (RMS) é $V=\frac{V_m}{\sqrt2}$: uma tomada de $127$ V tem pico de $\approx180$ V.`,
        },
        {
          type: "text",
          text: r`O **fasor** $V\angle\phi$ guarda amplitude e fase. Derivar vira multiplicar por $j\omega$, e o circuito se resolve com as mesmas regras de CC usando números complexos.`,
        },
        {
          type: "formula",
          title: "Impedâncias",
          text: r`$$Z_R=R,\qquad Z_L=j\omega L=jX_L,\qquad Z_C=\frac{1}{j\omega C}=-jX_C.$$ No indutor a corrente fica $90^\circ$ **atrasada** da tensão; no capacitor, **adiantada**.`,
        },
      ],
    },
    {
      id: "potencia",
      title: "Potência",
      blocks: [
        {
          type: "formula",
          title: "Triângulo de potências",
          text: r`$$S=VI^*=P+jQ,\quad P=VI\cos\phi\ (\text{W}),\quad Q=VI\sin\phi\ (\text{var}),\quad|S|=VI\ (\text{VA}).$$ $\phi$ é o ângulo da impedância. **Fator de potência:** $FP=\cos\phi$.`,
        },
        {
          type: "text",
          text: r`Cargas indutivas (motores) têm $Q>0$ e FP atrasado. FP baixo exige mais corrente para a mesma potência útil, o que aumenta perdas e é multado pelas concessionárias.`,
        },
        {
          type: "formula",
          title: "Correção com capacitores",
          text: r`$Q_C=P(\tan\phi_1-\tan\phi_2)$ e $C=\frac{Q_C}{\omega V^2}$.`,
        },
      ],
    },
    {
      id: "ressonancia",
      title: "Ressonância",
      blocks: [
        {
          type: "text",
          text: r`Num RLC, as reatâncias se cancelam em $\omega_0=\frac{1}{\sqrt{LC}}$. No série, a impedância fica mínima ($Z=R$) e a corrente máxima; no paralelo, o contrário. Fator de qualidade do série: $Q=\frac{\omega_0L}{R}$. Máxima transferência em CA: $Z_L=Z_{th}^*$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Valor eficaz de uma senoide de pico $311$ V.`, r`$\frac{V_m}{\sqrt2}$.`, [r`$\frac{311}{1{,}414}$.`], r`$\approx220$ V`),
      ex(r`Reatância de $0{,}1$ H a $60$ Hz.`, r`$\omega L$.`, [r`$377\cdot0{,}1$.`], r`$\approx37{,}7$ Ω`),
      ex(r`Reatância de $100$ μF a $60$ Hz.`, r`$\frac{1}{\omega C}$.`, [r`$\frac{1}{377\cdot10^{-4}}$.`], r`$\approx26{,}5$ Ω`),
      ex(r`Defina fator de potência.`, r`Cosseno.`, [r`$\cos\phi=\frac{P}{|S|}$.`], r`$FP=\cos\phi=P/S$`),
      ex(r`No capacitor, a corrente está adiantada ou atrasada?`, r`$i=C\,dv/dt$.`, [r`Adiantada $90^\circ$.`], r`Adiantada`),
    ],
    [
      ex(r`$Z=3+j4$ Ω. Módulo, ângulo e FP.`, r`$\sqrt{9+16}$; $\arctan\frac43$.`, [r`$5$ Ω, $53{,}1^\circ$, $\cos=0{,}6$.`], r`$5\angle53{,}1^\circ$ Ω, FP $0{,}6$ indutivo`),
      ex(r`Essa carga em $100$ V. Corrente e potências?`, r`$I=\frac{V}{|Z|}$.`, [r`$I=20$ A; $P=I^2R=1200$ W; $Q=I^2X=1600$ var.`], r`$P=1{,}2$ kW, $Q=1{,}6$ kvar, $S=2$ kVA`),
      ex(r`Frequência de ressonância de $L=0{,}1$ H e $C=100$ μF.`, r`$\frac{1}{\sqrt{LC}}$.`, [r`$\omega_0=\frac{1}{\sqrt{10^{-5}}}\approx316$ rad/s.`], r`$\approx50$ Hz`),
      ex(r`Some os fasores $3\angle0^\circ$ e $4\angle90^\circ$.`, r`Forma retangular.`, [r`$3+j4$.`], r`$5\angle53{,}1^\circ$`),
      ex(r`Unidade de potência reativa.`, r`Volt-ampère reativo.`, [r`var.`], r`var`),
    ],
    [
      ex(r`Carga de $10$ kW com FP $0{,}6$. Quantos kvar para chegar a $0{,}95$?`, r`$\tan\phi_1=1{,}333$; $\tan\phi_2\approx0{,}329$.`, [r`$10(1{,}333-0{,}329)$.`], r`$\approx10$ kvar`),
      ex(r`Capacitância para $10$ kvar em $220$ V, $60$ Hz.`, r`$\frac{Q}{\omega V^2}$.`, [r`$\frac{10\,050}{377\cdot48\,400}$.`], r`$\approx551$ μF`),
      ex(r`Por que FP baixo é ruim?`, r`Mesma potência útil.`, [r`Exige mais corrente, aumentando perdas e a capacidade necessária dos cabos e transformadores.`], r`Mais corrente para a mesma potência`),
      ex(r`Impedância de $R=10$ Ω em paralelo com $X_C=10$ Ω.`, r`$\frac{Z_1Z_2}{Z_1+Z_2}$.`, [r`$\frac{-j100}{10-j10}=\frac{-j100(10+j10)}{200}$.`], r`$5-j5$ Ω`),
      ex(r`Num RLC série em ressonância, a impedância vale...`, r`Reatâncias se cancelam.`, [r`Só $R$.`], r`$R$ (mínima)`),
    ],
    [
      ex(r`Motor de $5$ kW com FP $0{,}8$ e resistência de $3$ kW. FP total?`, r`Some $P$ e $Q$.`, [r`$Q_{motor}=5\tan(36{,}9^\circ)=3{,}75$ kvar; $P=8$ kW.`, r`$S=\sqrt{64+14{,}1}\approx8{,}84$.`], r`$\approx0{,}905$`),
      ex(r`Condição de máxima transferência de potência em CA.`, r`Conjugado.`, [r`$Z_L=Z_{th}^*$.`], r`$Z_L=Z_{th}^*$`),
      ex(r`Fator de qualidade de um RLC série com $\omega_0L=50$ Ω e $R=5$ Ω.`, r`$\frac{\omega_0L}{R}$.`, [r`$10$.`], r`$Q=10$`),
      ex(r`O que é a potência aparente?`, r`Módulo de $S$.`, [r`Produto $VI$ dos valores eficazes, em VA; dimensiona equipamentos.`], r`$|S|=VI$`),
      ex(r`Carga com corrente atrasada $30^\circ$ da tensão. Indutiva ou capacitiva?`, r`Atraso.`, [r`Corrente atrasada é característica de indutores.`], r`Indutiva`),
    ],
  ],
  moreTopics: [],
};

export const caTrifasico: Lesson = {
  slug: "circuitos-ca-trifasicos",
  title: "Circuitos CA Trifásicos",
  summary: "Sistemas trifásicos, ligações estrela e triângulo, relações de linha e fase, potência e medição.",
  goals: [
    "Relacionar grandezas de linha e de fase em estrela e triângulo",
    "Calcular correntes e potências em cargas equilibradas",
    "Converter entre estrela e triângulo",
    "Medir potência pelo método dos dois wattímetros",
  ],
  sections: [
    {
      id: "sistema",
      title: "Sistema trifásico",
      blocks: [
        {
          type: "text",
          text: r`Três tensões de mesma amplitude defasadas de $120^\circ$. A soma delas é zero a cada instante; por isso, numa carga **equilibrada**, a corrente no neutro é nula. Transmitir em trifásico gasta menos condutor que em monofásico para a mesma potência, e cria campo girante nos motores.`,
        },
        {
          type: "list",
          items: [
            r`**Estrela (Y):** $V_L=\sqrt3\,V_f$ e $I_L=I_f$. Ex.: $127/220$ V, $220/380$ V.`,
            r`**Triângulo (Δ):** $V_L=V_f$ e $I_L=\sqrt3\,I_f$.`,
            r`Conversão: uma carga $Z_\Delta$ equivale a $Z_Y=\frac{Z_\Delta}{3}$.`,
          ],
        },
      ],
    },
    {
      id: "potencia",
      title: "Potência trifásica",
      blocks: [
        {
          type: "formula",
          title: "Carga equilibrada",
          text: r`$$P=\sqrt3\,V_LI_L\cos\phi,\qquad Q=\sqrt3\,V_LI_L\sin\phi,\qquad S=\sqrt3\,V_LI_L.$$ $\phi$ é o ângulo da impedância de fase. Também $P=3V_fI_f\cos\phi$.`,
        },
        {
          type: "text",
          text: r`A mesma impedância ligada em Δ consome **três vezes** mais que em Y, porque recebe tensão $\sqrt3$ vezes maior. É a ideia da partida estrela-triângulo de motores.`,
        },
      ],
    },
    {
      id: "medicao",
      title: "Medição e sequência",
      blocks: [
        {
          type: "formula",
          title: "Dois wattímetros",
          text: r`Em sistemas a três fios: $P=W_1+W_2$ e $Q=\sqrt3\,(W_2-W_1)$ (o sinal depende da sequência e da ligação).`,
        },
        {
          type: "text",
          text: r`A **sequência de fases** (ABC ou ACB) define o sentido do campo girante: trocar duas fases inverte o sentido de rotação de um motor de indução.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Tensão de linha em estrela com $127$ V de fase.`, r`$\sqrt3V_f$.`, [r`$127\cdot1{,}732$.`], r`$\approx220$ V`),
      ex(r`Relação de correntes em triângulo.`, r`Linha e fase.`, [r`$I_L=\sqrt3I_f$.`], r`$I_L=\sqrt3\,I_f$`),
      ex(r`Potência ativa trifásica equilibrada.`, r`Grandezas de linha.`, [r`$\sqrt3V_LI_L\cos\phi$.`], r`$P=\sqrt3\,V_LI_L\cos\phi$`),
      ex(r`Corrente no neutro com carga equilibrada.`, r`Soma de três fasores defasados de $120^\circ$.`, [r`Zero.`], r`Zero`),
      ex(r`Defasagem entre as fases.`, r`Três partes de $360^\circ$.`, [r`$120^\circ$.`], r`$120^\circ$`),
    ],
    [
      ex(r`Motor em $380$ V, $10$ A, FP $0{,}85$. Potência?`, r`$\sqrt3V_LI_L\cos\phi$.`, [r`$1{,}732\cdot380\cdot10\cdot0{,}85$.`], r`$\approx5{,}6$ kW`),
      ex(r`Carga Y com $10$ Ω resistivos por fase em $380$ V. Corrente e potência?`, r`$V_f=\frac{380}{\sqrt3}\approx219$ V.`, [r`$I=21{,}9$ A; $P=3\cdot\frac{219^2}{10}$.`], r`$21{,}9$ A e $\approx14{,}4$ kW`),
      ex(r`A mesma carga ligada em Δ. Correntes e potência?`, r`$V_f=380$ V.`, [r`$I_f=38$ A; $I_L=65{,}8$ A; $P=3\cdot\frac{380^2}{10}$.`], r`$I_L\approx65{,}8$ A e $P\approx43{,}3$ kW`),
      ex(r`Triângulo de $30$ Ω por fase. Estrela equivalente?`, r`$\frac{Z_\Delta}{3}$.`, [r`$10$.`], r`$10$ Ω por fase`),
      ex(r`Corrente de linha de uma carga de $15$ kVA em $220$ V trifásico.`, r`$\frac{S}{\sqrt3V_L}$.`, [r`$\frac{15\,000}{381}$.`], r`$\approx39{,}4$ A`),
    ],
    [
      ex(r`Dois wattímetros leem $4$ kW e $2$ kW. $P$ e $|Q|$?`, r`$W_1+W_2$ e $\sqrt3(W_2-W_1)$.`, [r`$6$ kW; $\sqrt3\cdot2$.`], r`$P=6$ kW, $|Q|\approx3{,}46$ kvar`),
      ex(r`Carga Y de $6+j8$ Ω por fase em $380$ V. Potência ativa?`, r`$|Z|=10$, $I=21{,}9$ A.`, [r`$3\cdot21{,}9^2\cdot6$.`], r`$\approx8{,}6$ kW`),
      ex(r`Por que a mesma impedância em Δ consome $3$ vezes mais que em Y?`, r`Tensão na fase.`, [r`Recebe $\sqrt3$ vezes a tensão: potência $(\sqrt3)^2=3$ vezes.`], r`Tensão de fase $\sqrt3$ maior`),
      ex(r`Como inverter o sentido de um motor trifásico?`, r`Sequência.`, [r`Trocando duas fases.`], r`Trocando duas fases`),
      ex(r`O que acontece com o neutro numa carga desequilibrada?`, r`Soma não nula.`, [r`Passa corrente pelo neutro; sem ele, as tensões de fase se desequilibram.`], r`Passa corrente no neutro`),
    ],
    [
      ex(r`Carga Δ com corrente de linha $34{,}6$ A. Corrente de fase?`, r`$\frac{I_L}{\sqrt3}$.`, [r`$\frac{34{,}6}{1{,}732}$.`], r`$20$ A`),
      ex(r`Motor de $380$ V, $20$ A, FP $0{,}8$. Potência reativa?`, r`$\sqrt3V_LI_L\sin\phi$.`, [r`$1{,}732\cdot380\cdot20\cdot0{,}6$.`], r`$\approx7{,}9$ kvar`),
      ex(r`Por que a partida estrela-triângulo reduz a corrente de partida?`, r`Fator $3$.`, [r`Em Y, cada enrolamento recebe $\frac{1}{\sqrt3}$ da tensão e a corrente de linha cai a $\frac13$.`], r`A corrente de partida cai a um terço`),
      ex(r`Por que o trifásico economiza condutor?`, r`Retorno.`, [r`As correntes se anulam no neutro, que pode ser fino ou dispensado; três fios levam o triplo da potência de um monofásico.`], r`Os retornos se cancelam`),
      ex(r`Uma fase de um motor queima (falta de fase). Consequência?`, r`Duas fases.`, [r`O motor passa a operar como monofásico, com corrente alta e aquecimento; pode não partir.`], r`Sobrecorrente e aquecimento`),
    ],
  ],
  moreTopics: [],
};

export const circuitosMagneticos: Lesson = {
  slug: "circuitos-magneticos",
  title: "Circuitos Magnéticos",
  summary: "Campo magnético, lei de Ampère, relutância, entreferros, indutância, lei de Faraday e perdas no núcleo.",
  goals: [
    "Relacionar H, B, fluxo e força magnetomotriz",
    "Resolver circuitos magnéticos com relutâncias e entreferro",
    "Calcular indutância e tensões induzidas",
    "Entender saturação, histerese e correntes parasitas",
  ],
  sections: [
    {
      id: "grandezas",
      title: "Grandezas e lei de Ampère",
      blocks: [
        {
          type: "list",
          items: [
            r`Intensidade de campo $H$ (A/m) e densidade de fluxo $B=\mu H$ (T), com $\mu=\mu_r\mu_0$ e $\mu_0=4\pi\times10^{-7}$ H/m.`,
            r`Fluxo $\Phi=BA$ (Wb). Ferro tem $\mu_r$ de milhares; o ar, $1$.`,
            r`**Ampère:** $\oint H\,dl=NI$. O produto $NI$ é a **força magnetomotriz** (fmm, em A·espira).`,
          ],
        },
      ],
    },
    {
      id: "circuito",
      title: "Circuito magnético",
      blocks: [
        {
          type: "formula",
          title: "Analogia com a lei de Ohm",
          text: r`$$\Phi=\frac{NI}{\mathcal R},\qquad\mathcal R=\frac{l}{\mu A}.$$ Relutâncias em série somam. Um **entreferro** de ar, mesmo de $1$ mm, costuma ter relutância maior que o núcleo inteiro.`,
        },
        {
          type: "formula",
          title: "Indutância",
          text: r`$L=\frac{N\Phi}{I}=\frac{N^2}{\mathcal R}$.`,
        },
        {
          type: "text",
          text: r`O ferro **satura**: acima de $\approx1{,}5$ T, $\mu$ cai e mais corrente quase não aumenta $B$. A indutância deixa de ser constante.`,
        },
      ],
    },
    {
      id: "faraday",
      title: "Indução e perdas",
      blocks: [
        {
          type: "formula",
          title: "Lei de Faraday",
          text: r`$$e=-N\frac{d\Phi}{dt}.$$ Com fluxo senoidal: $E_{rms}=4{,}44\,f\,N\,\Phi_{max}$.`,
        },
        {
          type: "list",
          items: [
            r`**Histerese:** energia gasta a cada ciclo para reorientar os domínios; proporcional à área do laço $B$-$H$ e à frequência.`,
            r`**Correntes parasitas (Foucault):** correntes induzidas no próprio núcleo; reduzidas com chapas **laminadas** e isoladas.`,
            r`Força de um eletroímã: $F=\frac{B^2A}{2\mu_0}$ por face do entreferro.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O que é a força magnetomotriz?`, r`Bobina.`, [r`$NI$, em A·espira.`], r`$\mathcal F=NI$`),
      ex(r`Fórmula da relutância.`, r`Como a resistência.`, [r`$\frac{l}{\mu A}$.`], r`$\mathcal R=l/(\mu A)$`),
      ex(r`Valor de $\mu_0$.`, r`Permeabilidade do vácuo.`, [r`$4\pi\times10^{-7}$ H/m.`], r`$4\pi\times10^{-7}$ H/m`),
      ex(r`Enuncie a lei de Faraday.`, r`Variação de fluxo.`, [r`$e=-N\frac{d\Phi}{dt}$.`], r`$e=-N\,d\Phi/dt$`),
      ex(r`Analogia entre circuito magnético e elétrico.`, r`Correspondências.`, [r`fmm $\leftrightarrow$ tensão; fluxo $\leftrightarrow$ corrente; relutância $\leftrightarrow$ resistência.`], r`$\mathcal F\to V$, $\Phi\to I$, $\mathcal R\to R$`),
    ],
    [
      ex(r`Núcleo com $l=0{,}4$ m, $A=4$ cm², $\mu_r=2000$. Relutância?`, r`$\frac{l}{\mu_r\mu_0A}$.`, [r`$\frac{0{,}4}{2000\cdot4\pi\times10^{-7}\cdot4\times10^{-4}}$.`], r`$\approx4\times10^5$ A/Wb`),
      ex(r`Com $200$ espiras e $1$ A nesse núcleo, fluxo e $B$?`, r`$\Phi=\frac{NI}{\mathcal R}$.`, [r`$\frac{200}{3{,}98\times10^5}\approx5\times10^{-4}$ Wb; $B=\frac{\Phi}{A}$.`], r`$\Phi\approx0{,}5$ mWb e $B\approx1{,}26$ T`),
      ex(r`Indutância dessa bobina.`, r`$\frac{N^2}{\mathcal R}$.`, [r`$\frac{40\,000}{3{,}98\times10^5}$.`], r`$\approx0{,}1$ H`),
      ex(r`Relutância de um entreferro de $1$ mm com a mesma área.`, r`$\mu_r=1$.`, [r`$\frac{10^{-3}}{4\pi\times10^{-7}\cdot4\times10^{-4}}$.`], r`$\approx2\times10^6$ A/Wb (cinco vezes o núcleo)`),
      ex(r`Bobina de $100$ espiras com fluxo variando $0{,}01$ Wb em $0{,}1$ s. Tensão?`, r`$N\frac{\Delta\Phi}{\Delta t}$.`, [r`$100\cdot0{,}1$.`], r`$10$ V`),
    ],
    [
      ex(r`O núcleo anterior com o entreferro de $1$ mm. Novo fluxo com $200$ A·espira?`, r`Some as relutâncias: $\approx2{,}39\times10^6$.`, [r`$\frac{200}{2{,}39\times10^6}$.`], r`$\approx8{,}4\times10^{-5}$ Wb ($B\approx0{,}21$ T)`),
      ex(r`Que corrente dá $1$ T nesse núcleo com entreferro ($N=200$)?`, r`$\Phi=BA=4\times10^{-4}$ Wb.`, [r`$\mathcal F=4\times10^{-4}\cdot2{,}39\times10^6\approx956$ A·esp.`], r`$\approx4{,}8$ A`),
      ex(r`Por que núcleos de transformador são laminados?`, r`Correntes parasitas.`, [r`Chapas isoladas cortam os caminhos das correntes induzidas no núcleo.`], r`Reduzir correntes parasitas`),
      ex(r`O que é saturação?`, r`Curva $B$-$H$.`, [r`Região em que $B$ quase não cresce com $H$ porque os domínios já estão alinhados.`], r`$B$ deixa de crescer com $H$`),
      ex(r`De que dependem as perdas por histerese?`, r`Laço.`, [r`Da área do laço $B$-$H$, do volume do núcleo e da frequência.`], r`Área do laço e frequência`),
    ],
    [
      ex(r`$f=60$ Hz, $N=200$, $\Phi_{max}=5$ mWb. Tensão eficaz induzida?`, r`$4{,}44fN\Phi_{max}$.`, [r`$4{,}44\cdot60\cdot200\cdot0{,}005$.`], r`$\approx266$ V`),
      ex(r`Força de um eletroímã com $B=1$ T e $10$ cm² de face.`, r`$\frac{B^2A}{2\mu_0}$.`, [r`$\frac{10^{-3}}{8\pi\times10^{-7}}$.`], r`$\approx400$ N`),
      ex(r`Por que se coloca entreferro em indutores de filtro?`, r`Saturação.`, [r`A relutância do ar torna a indutância quase independente do ferro e evita saturar com corrente contínua.`], r`Indutância estável, sem saturar`),
      ex(r`O que acontece com $L$ quando o núcleo satura?`, r`$\mu$ diminui.`, [r`$\mathcal R$ aumenta e $L=\frac{N^2}{\mathcal R}$ cai.`], r`A indutância cai`),
      ex(r`Onde fica a maior parte da energia magnética num núcleo com entreferro?`, r`Densidade $\frac{B^2}{2\mu}$.`, [r`$\mu$ do ar é muito menor.`], r`No entreferro`),
    ],
  ],
  moreTopics: [],
};

export const transformadores: Lesson = {
  slug: "transformadores",
  title: "Transformadores",
  summary: "Transformador ideal, impedância refletida, circuito equivalente, ensaios, rendimento e regulação.",
  goals: [
    "Usar as relações do transformador ideal",
    "Refletir impedâncias entre primário e secundário",
    "Obter parâmetros pelos ensaios em vazio e em curto",
    "Calcular rendimento e regulação de tensão",
  ],
  sections: [
    {
      id: "ideal",
      title: "Transformador ideal",
      blocks: [
        {
          type: "formula",
          title: "Relações",
          text: r`$$\frac{V_1}{V_2}=\frac{N_1}{N_2}=a,\qquad\frac{I_1}{I_2}=\frac1a,\qquad V_1I_1=V_2I_2.$$ Só funciona em CA, porque precisa de fluxo variável.`,
        },
        {
          type: "formula",
          title: "Impedância refletida",
          text: r`Uma carga $Z_2$ no secundário é vista no primário como $Z'=a^2Z_2$. Isso permite **casar impedâncias** (amplificador e alto-falante, por exemplo).`,
        },
        {
          type: "text",
          text: r`Transmitir em alta tensão reduz a corrente para a mesma potência, e as perdas $RI^2$ caem com o quadrado. Os transformadores elevam e depois abaixam a tensão.`,
        },
      ],
    },
    {
      id: "real",
      title: "Transformador real e ensaios",
      blocks: [
        {
          type: "list",
          items: [
            r`**Perdas no cobre** ($RI^2$ nos enrolamentos): variam com o quadrado da carga.`,
            r`**Perdas no núcleo** (histerese e parasitas): praticamente constantes com a tensão nominal.`,
            r`**Ensaio em vazio:** secundário aberto, tensão nominal; mede as perdas no núcleo e o ramo magnetizante.`,
            r`**Ensaio em curto:** secundário em curto, corrente nominal com tensão reduzida; mede as perdas no cobre e a impedância série $R_{eq}+jX_{eq}$.`,
          ],
        },
      ],
    },
    {
      id: "desempenho",
      title: "Rendimento e regulação",
      blocks: [
        {
          type: "formula",
          title: "Rendimento",
          text: r`$$\eta=\frac{P_{saída}}{P_{saída}+P_{núcleo}+P_{cobre}}.$$ É máximo quando perdas no cobre $=$ perdas no núcleo, ou seja, na fração de carga $x=\sqrt{P_{núcleo}/P_{cobre,nominal}}$.`,
        },
        {
          type: "formula",
          title: "Regulação",
          text: r`$RT=\frac{V_{vazio}-V_{plena\ carga}}{V_{plena\ carga}}$.`,
        },
        {
          type: "text",
          text: r`O **autotransformador** usa um único enrolamento com derivação: é menor e mais barato, mas não isola primário e secundário.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Relação de tensões num transformador ideal.`, r`Espiras.`, [r`$\frac{V_1}{V_2}=\frac{N_1}{N_2}$.`], r`$V_1/V_2=N_1/N_2$`),
      ex(r`No ideal, como se relacionam as potências?`, r`Sem perdas.`, [r`Iguais.`], r`$P_1=P_2$`),
      ex(r`Por que o transformador não funciona em CC?`, r`Faraday.`, [r`Fluxo constante não induz tensão.`], r`Precisa de fluxo variável`),
      ex(r`Quais as perdas de um transformador real?`, r`Duas.`, [r`No cobre (enrolamentos) e no núcleo.`], r`Cobre e núcleo`),
      ex(r`O que mede o ensaio em vazio?`, r`Secundário aberto.`, [r`Perdas no núcleo.`], r`Perdas no núcleo`),
    ],
    [
      ex(r`$N_1=1000$, $N_2=50$, $V_1=220$ V. $V_2$?`, r`Razão $20$.`, [r`$\frac{220}{20}$.`], r`$11$ V`),
      ex(r`Nesse transformador, $I_2=10$ A. $I_1$?`, r`$I_1=\frac{I_2}{a}$.`, [r`$\frac{10}{20}$.`], r`$0{,}5$ A`),
      ex(r`Carga de $2$ Ω no secundário com $a=20$. Impedância vista no primário?`, r`$a^2Z$.`, [r`$400\cdot2$.`], r`$800$ Ω`),
      ex(r`Transformador de $10$ kVA, $2200/220$ V. Correntes nominais?`, r`$\frac SV$.`, [r`$\frac{10\,000}{2200}$ e $\frac{10\,000}{220}$.`], r`$\approx4{,}55$ A e $\approx45{,}5$ A`),
      ex(r`Quantas espiras para $220\to12$ V com $0{,}5$ V por espira?`, r`Divida.`, [r`$\frac{220}{0{,}5}$ e $\frac{12}{0{,}5}$.`], r`$440$ e $24$ espiras`),
    ],
    [
      ex(r`$10$ kVA, FP $0{,}8$, plena carga, núcleo $100$ W e cobre $200$ W. Rendimento?`, r`$\frac{8000}{8300}$.`, [r`$0{,}964$.`], r`$\approx96{,}4\%$`),
      ex(r`O mesmo a meia carga.`, r`Cobre cai a $\frac14$.`, [r`$\frac{4000}{4000+100+50}$.`], r`$\approx96{,}4\%$`),
      ex(r`$230$ V em vazio e $220$ V em plena carga. Regulação?`, r`$\frac{230-220}{220}$.`, [r`$0{,}045$.`], r`$\approx4{,}5\%$`),
      ex(r`Casar um alto-falante de $8$ Ω com um amplificador que pede $800$ Ω. Relação de espiras?`, r`$a^2=\frac{800}{8}$.`, [r`$a=10$.`], r`$10:1$`),
      ex(r`O que mede o ensaio em curto-circuito?`, r`Corrente nominal, tensão baixa.`, [r`Perdas no cobre e a impedância série equivalente.`], r`Perdas no cobre e $Z_{eq}$`),
    ],
    [
      ex(r`Ensaio em curto: $200$ W com $45{,}5$ A no lado de baixa. $R_{eq}$ referida a esse lado?`, r`$\frac{P}{I^2}$.`, [r`$\frac{200}{2070}$.`], r`$\approx0{,}097$ Ω`),
      ex(r`Com núcleo de $100$ W e cobre nominal de $200$ W, em que carga o rendimento é máximo?`, r`$\sqrt{100/200}$.`, [r`$\approx0{,}707$.`], r`$\approx71\%$ da carga nominal`),
      ex(r`Dobrando a tensão de transmissão para a mesma potência, as perdas na linha...`, r`$I$ cai à metade.`, [r`$RI^2$: $\frac14$.`], r`Caem a $\frac14$`),
      ex(r`Vantagem e desvantagem do autotransformador.`, r`Um enrolamento.`, [r`Mais barato e compacto; não tem isolação elétrica.`], r`Menor custo, sem isolação`),
      ex(r`Por que o transformador em vazio puxa uma pequena corrente?`, r`Ramo magnetizante.`, [r`Para magnetizar o núcleo e suprir as perdas no núcleo.`], r`Corrente de magnetização`),
    ],
  ],
  moreTopics: [],
};
