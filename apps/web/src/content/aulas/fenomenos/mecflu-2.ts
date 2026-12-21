import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const escoamentoInterno: Lesson = {
  slug: "escoamento-interno-viscoso-e-incompressivel",
  title: "Escoamento Interno Viscoso e Incompressível",
  summary: "Laminar e turbulento, perda de carga distribuída (Darcy, Moody) e localizada, sistemas de tubulação.",
  goals: [
    "Classificar o regime pelo número de Reynolds",
    "Calcular perdas distribuídas com Darcy-Weisbach",
    "Usar o diagrama de Moody e correlações para o fator de atrito",
    "Somar perdas localizadas e dimensionar bombas em sistemas",
  ],
  sections: [
    {
      id: "regimes",
      title: "Regimes de escoamento e entrada no tubo",
      blocks: [
        {
          type: "text",
          text: r`Na equação de Bernoulli ideal, o fluido desliza sem atrito e não perde pressão ao longo de um tubo horizontal. Na vida real, porém, a viscosidade faz o fluido "grudar" na parede (condição de não deslizamento) e freia o escoamento. A forma como a energia se perde muda radicalmente conforme o movimento interno é organizado (**laminar**) ou cheio de redemoinhos (**turbulento**).`,
        },
        {
          type: "intuition",
          title: "O cabo de guerra do número de Reynolds",
          text: r`Pense no número de Reynolds ($Re$) como uma disputa entre duas forças: no numerador estão as **forças de inércia** ($\rho V D$), que querem empurrar o fluido e gerar bagunça; no denominador está a **viscosidade** ($\mu$), que tenta manter as camadas deslizando em fila organizada. Quando $Re$ é baixo, a viscosidade vence e o escoamento é laminar; quando $Re$ é alto, a inércia vence e surgem turbilhões por todo o tubo.`,
        },
        {
          type: "formula",
          title: "Número de Reynolds e diâmetro hidráulico",
          text: r`$$Re = \frac{\rho V D}{\mu} = \frac{V D}{\nu}$$ Em tubos circulares: **laminar** para $Re \lesssim 2300$, **transição** entre $2300$ e $4000$, e **turbulento** para $Re \gtrsim 4000$. Para dutos **não circulares** (quadrados, retangulares, anulares), troque $D$ pelo **diâmetro hidráulico**: $$D_h = \frac{4A}{P},$$ onde $A$ é a área da seção transversal e $P$ é o perímetro molhado (quadrado de lado $a$: $D_h = a$; retângulo $a\times b$: $D_h = \frac{2ab}{a+b}$).`,
        },
        {
          type: "text",
          text: r`Logo na entrada de um tubo (por exemplo, saindo de um reservatório), a velocidade entra praticamente uniforme e vai sendo freada pelas paredes até formar o perfil definitivo (**escoamento plenamente desenvolvido**). A distância necessária para isso é o **comprimento de entrada** $L_e$: no regime laminar, $L_e \approx 0{,}06\,Re\,D$; no turbulento, a mistura intensa acelera esse ajuste e $L_e \approx 10D\text{ a }60D$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Regime e comprimento de entrada em duto retangular",
          open: true,
          statement: r`Um óleo ($\rho = 900\text{ kg/m}^3$, $\mu = 0{,}18\text{ Pa}\cdot\text{s}$) escoa com velocidade média $V = 1{,}0\text{ m/s}$ por um duto retangular de $0{,}20\text{ m}$ por $0{,}30\text{ m}$. Calcule o diâmetro hidráulico $D_h$, classifique o regime de escoamento e estime o comprimento de entrada $L_e$.`,
          understand: r`Como o duto não é circular, o primeiro passo obrigatório é converter sua seção em um diâmetro hidráulico equivalente $D_h$. Só depois calculamos $Re$ e verificamos se está abaixo de $2300$ (laminar) ou acima de $4000$ (turbulento).`,
          steps: [
            r`**Calcule o diâmetro hidráulico $D_h$:** para um retângulo de lados $a = 0{,}20\text{ m}$ e $b = 0{,}30\text{ m}$, a área é $A = 0{,}20 \cdot 0{,}30 = 0{,}060\text{ m}^2$ e o perímetro é $P = 2(0{,}20 + 0{,}30) = 1{,}00\text{ m}$. Logo: $$D_h = \frac{4A}{P} = \frac{4 \cdot 0{,}060}{1{,}00} = 0{,}24\text{ m}.$$ (Pela fórmula pronta $\frac{2ab}{a+b} = \frac{2\cdot 0{,}20\cdot 0{,}30}{0{,}50} = 0{,}24\text{ m}$, dá exatamente o mesmo.)`,
            r`**Calcule o número de Reynolds usando $D_h$:** $$Re = \frac{\rho V D_h}{\mu} = \frac{900 \cdot 1{,}0 \cdot 0{,}24}{0{,}18} = \frac{216}{0{,}18} = 1200.$$`,
            r`**Classifique o regime e ache $L_e$:** como $1200 < 2300$, o escoamento é **laminar**. Aplicando a estimativa de entrada laminar: $$L_e \approx 0{,}06\,Re\,D_h = 0{,}06 \cdot 1200 \cdot 0{,}24 = 17{,}28\text{ m}.$$`,
          ],
          answer: r`$D_h = 0{,}24\text{ m}$, regime laminar ($Re = 1200$) e $L_e \approx 17{,}3\text{ m}$`,
          pitfalls: [
            r`Usar apenas a largura ou a altura do retângulo no lugar de $D_h$.`,
            r`Esquecer de converter $\mu$ para $\text{Pa}\cdot\text{s}$ (ou $\nu$ para $\text{m}^2/\text{s}$) antes de jogar na fórmula.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um fluido escoa com $Re = 1500$ num tubo circular. Se a velocidade média dobrar (mantendo tubo e fluido iguais), o que acontece com o regime?`,
          options: [
            {
              label: r`Continua laminar, porque o tubo não mudou de diâmetro`,
              feedback: r`O Reynolds é proporcional à velocidade ($Re = \rho V D / \mu$). Ao dobrar $V$, o Reynolds dobra para $3000$.`,
            },
            {
              label: r`Vai para a faixa de transição ($Re = 3000$), entre $2300$ e $4000$`,
              correct: true,
              feedback: r`Exato! Dobrando $V$, $Re$ passa de $1500$ para $3000$, saindo do regime laminar e entrando na zona de transição.`,
            },
            {
              label: r`Passa para turbulento pleno imediatamente ($Re > 4000$)`,
              feedback: r`Calma: $2 \times 1500 = 3000$, que ainda está abaixo do patamar típico de escoamento plenamente turbulento ($\approx 4000$).`,
            },
          ],
        },
      ],
    },
    {
      id: "distribuida",
      title: "Perda de carga distribuída",
      blocks: [
        {
          type: "text",
          text: r`Ao longo de trechos retos de tubulação, o atrito viscoso transforma energia mecânica do fluido em calor. Em hidráulica e mecânica dos fluidos, medimos essa energia perdida em **metros de coluna de fluido** — a chamada **perda de carga distribuída** $h_L$.`,
        },
        {
          type: "formula",
          title: "Equação de Darcy-Weisbach",
          text: r`$$h_L = f\,\frac{L}{D}\,\frac{V^2}{2g}, \qquad \Delta p = \rho g\,h_L = \gamma h_L$$ onde $f$ é o **fator de atrito de Darcy** (adimensional), $L$ é o comprimento do trecho, $D$ é o diâmetro interno (ou $D_h$), $V$ é a velocidade média e $\Delta p$ é a queda de pressão correspondente num tubo horizontal de seção constante.`,
        },
        {
          type: "compare",
          title: "Como achar o fator de atrito f: Laminar vs. Turbulento",
          left: {
            label: "Regime laminar (Re < 2300)",
            tone: "good",
            items: [
              r`**Fórmula exata:** $f = \dfrac{64}{Re}$.`,
              r`**Não depende da rugosidade $\varepsilon$:** as camadas lentas junto à parede "escondem" os pequenos defeitos do tubo.`,
              r`**Dependência com $V$:** como $f \propto 1/V$, a perda cresce **linearmente** com a velocidade ($h_L \propto V$).`,
              r`Equivale à lei de **Hagen-Poiseuille**: $Q = \dfrac{\pi D^4 \Delta p}{128\mu L}$.`,
            ],
          },
          right: {
            label: "Regime turbulento (Re > 4000)",
            tone: "neutral",
            items: [
              r`**Depende de $Re$ e de $\varepsilon/D$** (rugosidade relativa): leia no **diagrama de Moody** ou resolva a equação de Colebrook.`,
              r`**Tubo liso ($Re < 10^5$):** correlação de **Blasius**, $f \approx 0{,}316\,Re^{-1/4}$.`,
              r`**Turbulência plena** (zona totalmente rugosa à direita no Moody): $f$ deixa de depender de $Re$, depende só de $\varepsilon/D$, e então $h_L \propto V^2$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Cuidado com duas armadilhas clássicas: (1) alguns livros de fenômenos de transporte usam o **fator de atrito de Fanning** ($f_F = f/4 = 16/Re$ no laminar), que traz um fator $4$ na fórmula de $h_L$ — confira sempre qual definição o diagrama de Moody da sua prova usa; (2) na lei de Hagen-Poiseuille o diâmetro aparece elevado à **quarta potência** ($D^4$), então reduzir o diâmetro pela metade multiplica a queda de pressão por $16$ para a mesma vazão!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Perda de carga em tubo liso com Blasius",
          open: true,
          statement: r`Água ($\rho = 1000\text{ kg/m}^3$, $\nu = 1{,}0\times 10^{-6}\text{ m}^2/\text{s}$) escoa a $V = 0{,}50\text{ m/s}$ por um tubo liso de comprimento $L = 50\text{ m}$ e diâmetro $D = 0{,}020\text{ m}$. Determine a perda de carga $h_L$ e a queda de pressão $\Delta p$ ao longo desse trecho horizontal.`,
          understand: r`Para usar Darcy-Weisbach precisamos primeiro de $f$. E para saber qual fórmula de $f$ usar, precisamos calcular $Re$ e descobrir o regime.`,
          steps: [
            r`**Calcule o número de Reynolds:** $$Re = \frac{V D}{\nu} = \frac{0{,}50 \cdot 0{,}020}{1{,}0\times 10^{-6}} = 10\,000 = 10^4.$$ Como $10^4 > 4000$, o escoamento é **turbulento**.`,
            r`**Calcule o fator de atrito $f$:** como o tubo é liso e $Re = 10^4 < 10^5$, a correlação de Blasius se aplica: $$f = 0{,}316\,Re^{-1/4} = \frac{0{,}316}{(10^4)^{1/4}} = \frac{0{,}316}{10} = 0{,}0316.$$`,
            r`**Substitua na equação de Darcy-Weisbach** (com $g = 9{,}81\text{ m/s}^2$): $$h_L = f\,\frac{L}{D}\,\frac{V^2}{2g} = 0{,}0316 \cdot \frac{50}{0{,}020} \cdot \frac{0{,}50^2}{2 \cdot 9{,}81} = 0{,}0316 \cdot 2500 \cdot \frac{0{,}25}{19{,}62} \approx 1{,}01\text{ m}.$$`,
            r`**Converta a perda de carga em queda de pressão:** $$\Delta p = \rho g\,h_L = 1000 \cdot 9{,}81 \cdot 1{,}007 \approx 9{,}88\times 10^3\text{ Pa} \approx 9{,}9\text{ kPa}.$$`,
          ],
          answer: r`$h_L \approx 1{,}01\text{ m}$ e $\Delta p \approx 9{,}9\text{ kPa}$`,
          takeaway: r`Fluxo padrão de prova: Vazão/Velocidade $\to$ $Re$ $\to$ $f$ (laminar, Blasius ou Moody) $\to$ Darcy-Weisbach $\to$ $\Delta p = \rho g h_L$.`,
        },
      ],
    },
    {
      id: "sistemas",
      title: "Perdas localizadas e sistemas",
      blocks: [
        {
          type: "text",
          text: r`Além do atrito contínuo ao longo dos trechos retos, cada acessório — válvula, joelho, curva, entrada ou saída de tanque — perturba o escoamento, gera vórtices e dissipa energia localmente.`,
        },
        {
          type: "formula",
          title: "Perdas localizadas e comprimento equivalente",
          text: r`$$h_{L,\text{loc}} = K\,\frac{V^2}{2g}, \qquad L_{eq} = \frac{K D}{f}$$ onde $K$ é o coeficiente de perda do acessório (tabelado). Se preferir, $L_{eq}$ converte o acessório em um "comprimento extra" de tubo reto com o mesmo $f$ e $D$. Na **saída submersa para um reservatório** grande, toda a energia cinética se dissipa, logo $K = 1$.`,
        },
        {
          type: "formula",
          title: "Altura manométrica da bomba entre dois pontos",
          text: r`$$H_B = (z_2 - z_1) + \frac{p_2 - p_1}{\gamma} + \frac{V_2^2 - V_1^2}{2g} + \sum h_L$$ Quando os pontos $1$ e $2$ estão na superfície livre de grandes reservatórios abertos ($p_1 = p_2 = p_{\text{atm}}$ e $V_1 \approx V_2 \approx 0$), sobra apenas $H_B = \Delta z + \sum h_L$.`,
        },
        {
          type: "compare",
          title: "Redes de tubulação: Série vs. Paralelo",
          left: {
            label: "Tubos em série (um após o outro)",
            tone: "neutral",
            items: [
              r`**Mesma vazão** em todos os trechos: $Q_{\text{total}} = Q_1 = Q_2$.`,
              r`**Perdas somam:** $h_{L,\text{total}} = h_{L,1} + h_{L,2}$.`,
            ],
          },
          right: {
            label: "Tubos em paralelo (mesmos nós de entrada e saída)",
            tone: "neutral",
            items: [
              r`**Mesma perda de carga** entre os nós: $h_{L,1} = h_{L,2}$.`,
              r`**Vazões somam:** $Q_{\text{total}} = Q_1 + Q_2$.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Os 3 tipos de problema em sistemas de tubulação",
          steps: [
            r`**Tipo 1 — Achar a perda $h_L$ ou altura da bomba $H_B$ (dados $Q, D, L$):** conta **direta**. Calcule $V$, ache $Re$, leia $f$ e some todas as perdas.`,
            r`**Tipo 2 — Achar a vazão $Q$ (dados $h_L, D, L$):** no turbulento é **iterativo**, pois você não conhece $V$ para achar $Re$ e $f$. Chute um $f$ (por exemplo, o valor de turbulência plena para $\varepsilon/D$), ache $V$, recalcule $Re$ e $f$ no Moody e repita até estabilizar.`,
            r`**Tipo 3 — Achar o diâmetro $D$ (dados $Q, h_L, L$):** também **iterativo** no turbulento; teste um diâmetro comercial, calcule $h_L$ e ajuste para mais ou para menos.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Altura da bomba somando perdas distribuída e localizada",
          open: true,
          statement: r`Uma bomba eleva água de um reservatório aberto ($z_1 = 0$) para outro reservatório aberto ($z_2 = 15\text{ m}$) através de uma tubulação de $L = 80\text{ m}$, $D = 0{,}10\text{ m}$ e $f = 0{,}025$. No trajeto há uma válvula ($K_v = 4{,}0$), duas curvas ($K_c = 0{,}9$ cada) e a saída no reservatório superior ($K_s = 1{,}0$). Se a velocidade no tubo é $V = 2{,}0\text{ m/s}$, qual a altura manométrica $H_B$ da bomba?`,
          understand: r`Como os dois reservatórios são abertos e grandes, a pressão na superfície de ambos é atmosférica e as velocidades nos tanques são desprezíveis. Basta somar o desnível geométrico $\Delta z$ com todas as perdas (distribuída + localizadas).`,
          steps: [
            r`**Calcule a carga cinética $\frac{V^2}{2g}$** (que aparece em todas as perdas): $$\frac{V^2}{2g} = \frac{2{,}0^2}{2 \cdot 9{,}81} = \frac{4}{19{,}62} \approx 0{,}204\text{ m}.$$`,
            r`**Calcule a perda distribuída:** $$h_{L,\text{dist}} = f\,\frac{L}{D}\,\frac{V^2}{2g} = 0{,}025 \cdot \frac{80}{0{,}10} \cdot 0{,}204 = 20 \cdot 0{,}204 = 4{,}08\text{ m}.$$`,
            r`**Some os coeficientes $K$ e calcule as perdas localizadas:** como todos os acessórios estão no mesmo tubo de diâmetro $D$, podemos somar os $K$ antes de multiplicar: $$\sum K = 4{,}0 + 2(0{,}9) + 1{,}0 = 6{,}8 \implies h_{L,\text{loc}} = 6{,}8 \cdot 0{,}204 \approx 1{,}39\text{ m}.$$`,
            r`**Some tudo na equação da bomba:** $$H_B = \Delta z + h_{L,\text{dist}} + h_{L,\text{loc}} = 15 + 4{,}08 + 1{,}39 \approx 20{,}5\text{ m}.$$`,
          ],
          answer: r`$H_B \approx 20{,}5\text{ m}$`,
          pitfalls: [
            r`Esquecer a perda na saída para o reservatório ($K_s = 1{,}0$) quando ela faz parte da linha.`,
            r`Somar os $K$ direto se houver trechos com **diâmetros diferentes** — nesse caso, cada acessório usa a velocidade $V$ do seu próprio trecho!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Num trecho em regime de **turbulência plena** (zona totalmente rugosa do diagrama de Moody), o fator de atrito $f$ depende de quê?`,
          options: [
            {
              label: r`Apenas do número de Reynolds $Re$`,
              feedback: r`Isso acontece no regime laminar ($f = 64/Re$) ou em tubos perfeitamente lisos. Na turbulência plena, o efeito de $Re$ desaparece.`,
            },
            {
              label: r`Apenas da rugosidade relativa $\varepsilon/D$`,
              correct: true,
              feedback: r`Correto! Na parte direita do diagrama de Moody as curvas ficam horizontais: $f$ fica constante para um dado $\varepsilon/D$, fazendo $h_L \propto V^2$.`,
            },
            {
              label: r`Nem de $Re$ nem de $\varepsilon/D$, sendo sempre $0{,}02$`,
              feedback: r`Tubos mais rugosos (maior $\varepsilon/D$) têm $f$ bem mais alto que tubos mais lisos na turbulência plena.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Até que Reynolds o escoamento em tubo é laminar?`, r`Valor crítico.`, [r`$\approx2300$.`], r`$Re\approx2300$`),
      ex(r`Fator de atrito laminar.`, r`Hagen-Poiseuille.`, [r`$\frac{64}{Re}$.`], r`$f=64/Re$`),
      ex(r`Equação de Darcy-Weisbach.`, r`Perda distribuída.`, [r`$h_L=f\frac LD\frac{V^2}{2g}$.`], r`$h_L=f\frac LD\frac{V^2}{2g}$`),
      ex(r`Fórmula da perda localizada.`, r`Coeficiente $K$.`, [r`$K\frac{V^2}{2g}$.`], r`$h_L=KV^2/(2g)$`),
      ex(r`Diâmetro hidráulico de um duto quadrado de lado $a$.`, r`$\frac{4A}{P}$.`, [r`$\frac{4a^2}{4a}$.`], r`$a$`),
    ],
    [
      ex(r`$Re=1000$. Fator de atrito?`, r`Laminar.`, [r`$\frac{64}{1000}$.`], r`$0{,}064$`),
      ex(r`$f=0{,}02$, $L=100$ m, $D=0{,}1$ m, $V=2$ m/s. Perda de carga?`, r`Darcy.`, [r`$0{,}02\cdot1000\cdot\frac{4}{19{,}62}$.`], r`$\approx4{,}1$ m`),
      ex(r`Queda de pressão correspondente (água).`, r`$\rho gh_L$.`, [r`$9810\cdot4{,}08$.`], r`$\approx40$ kPa`),
      ex(r`Diâmetro hidráulico de um duto de $0{,}2\times0{,}4$ m.`, r`$\frac{2ab}{a+b}$.`, [r`$\frac{0{,}16}{0{,}6}$.`], r`$\approx0{,}27$ m`),
      ex(r`Comprimento de entrada laminar com $Re=1000$ e $D=0{,}02$ m.`, r`$0{,}06\,Re\,D$.`, [r`$0{,}06\cdot1000\cdot0{,}02$.`], r`$1{,}2$ m`),
    ],
    [
      ex(r`Válvula com $K=5$ e $V=2$ m/s. Perda?`, r`$K\frac{V^2}{2g}$.`, [r`$5\cdot\frac{4}{19{,}62}$.`], r`$\approx1{,}02$ m`),
      ex(r`Tubo liso com $Re=10^5$. Fator de atrito por Blasius.`, r`$0{,}316\,Re^{-1/4}$.`, [r`$Re^{1/4}\approx17{,}8$.`], r`$\approx0{,}018$`),
      ex(r`Bomba eleva água $20$ m, com $5$ m de perdas, entre reservatórios abertos. Altura da bomba?`, r`$\Delta z+h_L$.`, [r`$20+5$.`], r`$25$ m`),
      ex(r`Dois tubos em paralelo. O que eles têm em comum?`, r`Mesmos nós.`, [r`A mesma perda de carga.`], r`A perda de carga`),
      ex(r`Uma perda $K=2$ num tubo com $f=0{,}02$ e $D=0{,}1$ m. Comprimento equivalente?`, r`$\frac{KD}{f}$.`, [r`$\frac{0{,}2}{0{,}02}$.`], r`$10$ m`),
    ],
    [
      ex(r`Óleo ($\mu=0{,}1$ Pa·s, $\rho=900$): $D=0{,}02$ m, $L=10$ m, $\Delta p=40$ kPa. Vazão?`, r`Hagen-Poiseuille; confira $Re$ depois.`, [r`$\frac{\pi(0{,}02)^4\cdot40\,000}{128\cdot0{,}1\cdot10}\approx1{,}57\times10^{-4}$ m³/s.`, r`$V\approx0{,}5$ m/s, $Re\approx90$: laminar.`], r`$\approx1{,}6\times10^{-4}$ m³/s`),
      ex(r`Dobrando a vazão, a perda distribuída aumenta quanto no laminar? E em turbulência plena?`, r`$h_L\propto V$ e $h_L\propto V^2$.`, [r`Laminar: $\times2$. Rugoso: $\times4$.`], r`$2$ vezes e $4$ vezes`),
      ex(r`Por que achar a vazão num problema turbulento é iterativo?`, r`$f$ depende de $Re$.`, [r`Sem $V$ não se conhece $Re$ nem $f$: chuta-se $f$, calcula-se $V$ e repete-se.`], r`$f$ depende da própria vazão`),
      ex(r`Em turbulência plena, o que define $f$?`, r`Moody, à direita.`, [r`Só a rugosidade relativa.`], r`Apenas $\varepsilon/D$`),
      ex(r`Altura da bomba para $\Delta z=10$ m, $\Delta p=100$ kPa (água) e $3$ m de perdas.`, r`Converta a pressão.`, [r`$10+\frac{100\,000}{9810}+3$.`], r`$\approx23{,}2$ m`),
    ],
  ],
  moreTopics: [],
};

export const escoamentoExterno: Lesson = {
  slug: "escoamento-externo-viscoso-e-incompressivel",
  title: "Escoamento Externo Viscoso e Incompressível",
  summary: "Camada limite, arrasto de atrito e de pressão, sustentação e velocidade terminal.",
  goals: [
    "Descrever a camada limite e estimar sua espessura",
    "Calcular forças de arrasto e de sustentação",
    "Diferenciar arrasto de atrito e de pressão (separação)",
    "Calcular velocidades terminais, inclusive pela lei de Stokes",
  ],
  sections: [
    {
      id: "camada-limite",
      title: "Camada limite sobre placa plana",
      blocks: [
        {
          type: "text",
          text: r`Quando um fluido escoa sobre um corpo externo (uma asa de avião, o casco de um navio ou uma placa plana), longe do corpo a velocidade vale a do escoamento livre $V$. Bem encostado na superfície, porém, a viscosidade força o fluido a parar (**condição de não deslizamento**).`,
        },
        {
          type: "intuition",
          title: "O que é a camada limite",
          text: r`A **camada limite** é a fina região junto à parede onde a velocidade cresce de zero até atingir praticamente $V$. Conforme o fluido avança pela placa (distância $x$ a partir da borda de ataque), o atrito freia camadas cada vez mais afastadas, e a espessura $\delta(x)$ vai crescendo. Até $Re_x = \frac{Vx}{\nu} \approx 5\times 10^5$, a camada limite é **laminar**; depois dessa transição, fica **turbulenta** (mais espessa e agitada).`,
        },
        {
          type: "formula",
          title: "Espessura e atrito em placa plana",
          text: r`**Laminar** ($Re_x < 5\times 10^5$): $$\delta(x) \approx \frac{5{,}0\,x}{\sqrt{Re_x}}, \qquad C_f = \frac{1{,}328}{\sqrt{Re_L}}.$$ **Turbulenta** (aproximação desde a borda): $$\delta(x) \approx \frac{0{,}37\,x}{Re_x^{1/5}}, \qquad C_f \approx \frac{0{,}074}{Re_L^{1/5}}.$$ A força de atrito em **uma face** da placa de área $A$ é $F = C_f \cdot \frac{1}{2}\rho V^2 A$.`,
        },
        {
          type: "warning",
          text: r`Uma placa plana fina mergulhada no escoamento tem **duas faces** (superior e inferior)! Se o enunciado pedir a força de atrito **total** na placa, lembre-se de multiplicar o resultado de uma face por $2$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Camada limite e força de atrito numa placa",
          open: true,
          statement: r`Ar ($\rho = 1{,}2\text{ kg/m}^3$, $\nu = 1{,}5\times 10^{-5}\text{ m}^2/\text{s}$) escoa paralelamente a uma placa plana lisa de comprimento $L = 0{,}80\text{ m}$ e largura $b = 0{,}50\text{ m}$ a $V = 3{,}0\text{ m/s}$. Calcule a espessura $\delta$ no final da placa e a força de atrito total considerando as duas faces.`,
          understand: r`Primeiro verificamos $Re_L$ na extremidade final ($x = L$) para saber se a camada limite permanece laminar em toda a placa ou se sofre transição para turbulenta.`,
          steps: [
            r`**Calcule o Reynolds na saída da placa ($x = L$):** $$Re_L = \frac{V L}{\nu} = \frac{3{,}0 \cdot 0{,}80}{1{,}5\times 10^{-5}} = \frac{2{,}4}{1{,}5\times 10^{-5}} = 1{,}6\times 10^5.$$ Como $1{,}6\times 10^5 < 5\times 10^5$, a camada limite é **laminar** em toda a placa (e $\sqrt{Re_L} = \sqrt{16\times 10^4} = 400$).`,
            r`**Estime a espessura $\delta$ em $x = L$:** $$\delta(L) \approx \frac{5{,}0 \cdot 0{,}80}{400} = \frac{4{,}0}{400} = 0{,}010\text{ m} = 10\text{ mm}.$$`,
            r`**Calcule o coeficiente de atrito médio $C_f$:** $$C_f = \frac{1{,}328}{\sqrt{Re_L}} = \frac{1{,}328}{400} = 0{,}00332.$$`,
            r`**Calcule a força nas duas faces:** a área de uma face é $A = L \cdot b = 0{,}80 \cdot 0{,}50 = 0{,}40\text{ m}^2$ e a pressão dinâmica vale $\frac{1}{2}\rho V^2 = 0{,}5 \cdot 1{,}2 \cdot 3{,}0^2 = 5{,}4\text{ Pa}$. Logo: $$F_{\text{total}} = 2 \cdot C_f \cdot \frac{1}{2}\rho V^2 A = 2 \cdot 0{,}00332 \cdot 5{,}4 \cdot 0{,}40 \approx 0{,}0143\text{ N}.$$`,
          ],
          answer: r`$\delta = 10\text{ mm}$ e $F_{\text{total}} \approx 0{,}0143\text{ N}$`,
          takeaway: r`Em placa plana, sempre cheque $Re_L$ antes de escolher entre a fórmula laminar ($\sqrt{Re}$) e a turbulenta ($Re^{1/5}$).`,
        },
      ],
    },
    {
      id: "arrasto",
      title: "Arrasto e sustentação",
      blocks: [
        {
          type: "text",
          text: r`Em qualquer corpo submerso em um escoamento (carros, esferas, cabos, asas), a interação com o fluido gera duas componentes de força: o **arrasto** $F_D$ (na direção do escoamento, tentando puxar o corpo para trás) e a **sustentação** $F_L$ (perpendicular ao escoamento).`,
        },
        {
          type: "formula",
          title: "Forças de arrasto, sustentação e potência",
          text: r`$$F_D = C_D\,\frac{1}{2}\rho V^2 A, \qquad F_L = C_L\,\frac{1}{2}\rho V^2 A, \qquad \dot{W} = F_D V \propto V^3$$ onde $\frac{1}{2}\rho V^2$ é a pressão dinâmica, $A$ é a área de referência (área frontal em carros/esferas; área da asa em aerofólios) e $C_D, C_L$ são coeficientes experimentais.`,
        },
        {
          type: "compare",
          title: "As duas origens do arrasto: Atrito vs. Pressão",
          left: {
            label: "Arrasto de atrito (cisalhamento)",
            tone: "neutral",
            items: [
              r`Vem diretamente do atrito viscoso da camada limite junto à parede.`,
              r`Domina em **corpos aerodinâmicos** (placas alinhadas, perfis de asa em ângulo pequeno), onde o fluido contorna o corpo sem descolar.`,
            ],
          },
          right: {
            label: "Arrasto de pressão (forma)",
            tone: "neutral",
            items: [
              r`Vem da diferença entre alta pressão na frente e baixa pressão na traseira.`,
              r`Domina em **corpos rombudos** (esferas, caminhões, placas perpendiculares): a camada limite **se separa** e forma uma esteira turbulenta de baixa pressão atrás.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Por que a bola de golfe tem covinhas? (Crise do arrasto)",
          text: r`Parece contraditório deixar uma bola mais áspera para fazê-la voar mais longe, mas as covinhas forçam a camada limite a virar **turbulenta** mais cedo. Como a camada turbulenta mistura fluido rápido de fora para perto da superfície, ela tem mais quantidade de movimento para vencer o aumento de pressão na traseira da bola, **atrasa a separação**, estreita a esteira e derruba o $C_D$ bruscamente — é a chamada **crise do arrasto**.`,
        },
        {
          type: "text",
          text: r`Em cilindros e cabos expostos ao vento, a esteira alterna vórtices de um lado e do outro com frequência descrita pelo **número de Strouhal** ($St = \frac{f D}{V} \approx 0{,}2$). Se essa frequência bater com a frequência natural da estrutura, pode ocorrer ressonância e vibração intensa.`,
        },
        {
          type: "checkpoint",
          question: r`Se um motorista dobra a velocidade do carro na estrada (com $C_D$ constante), o que acontece com a força de arrasto e com a potência necessária para vencê-la?`,
          options: [
            {
              label: r`Arrasto dobra ($2\times$) e potência quadruplica ($4\times$)`,
              feedback: r`A força de arrasto já depende de $V^2$ ($F_D = C_D \frac{1}{2}\rho V^2 A$), então dobrar $V$ multiplica o arrasto por $4$, não por $2$.`,
            },
            {
              label: r`Arrasto fica $4$ vezes maior e potência fica $8$ vezes maior`,
              correct: true,
              feedback: r`Perfeito! Como $F_D \propto V^2$, dobrar $V$ dá $4\times$ mais arrasto. E como $\dot{W} = F_D V \propto V^3$, a potência salta para $2^3 = 8$ vezes!`,
            },
            {
              label: r`Ambos ficam $4$ vezes maiores`,
              feedback: r`Para o arrasto está certo ($4\times$), mas potência é força vezes velocidade ($\dot{W} = F_D V$), ganhando mais um fator $V$.`,
            },
          ],
        },
      ],
    },
    {
      id: "terminal",
      title: "Velocidade terminal",
      blocks: [
        {
          type: "text",
          text: r`Quando um objeto cai num fluido (uma gota de chuva no ar, um grão de areia afundando na água, um paraquedista), ele acelera até o momento em que o arrasto somado ao empuxo equilibra exatamente o peso. A partir daí, a força resultante zera e a velocidade estabiliza na **velocidade terminal** $V_t$.`,
        },
        {
          type: "formula",
          title: "Lei de Stokes (esferas muito lentas: Re < 1)",
          text: r`$$F_D = 3\pi\mu D V \quad \Longleftrightarrow \quad C_D = \frac{24}{Re}$$ Igualando peso menos empuxo a $F_D$ para uma esfera de diâmetro $D$ e densidade $\rho_p$ num fluido $(\rho, \mu)$: $$V_t = \frac{(\rho_p - \rho)\,g\,D^2}{18\mu}.$$`,
        },
        {
          type: "text",
          text: r`**Fora do regime de Stokes ($Re \gg 1$):** para corpos maiores e rápidos (como um paraquedista no ar, onde o empuxo é desprezível frente ao peso), o arrasto é quadrático ($F_D = C_D\frac{1}{2}\rho V^2 A$) e o equilíbrio $F_D = mg$ fornece: $$V_t = \sqrt{\frac{2mg}{\rho A C_D}}.$$`,
        },
        {
          type: "warning",
          text: r`Toda vez que você calcular $V_t$ pela **Lei de Stokes**, faça a verificação final $Re = \frac{\rho V_t D}{\mu} < 1$! Se der maior que $1$, o regime não é de Stokes e a fórmula de $18\mu$ superestima ou erra a velocidade.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Sedimentação pela Lei de Stokes com checagem de Re",
          open: true,
          statement: r`Uma microesfera mineral ($\rho_p = 2800\text{ kg/m}^3$, $D = 4{,}0\times 10^{-5}\text{ m}$) afunda em água ($\rho = 1000\text{ kg/m}^3$, $\mu = 1{,}0\times 10^{-3}\text{ Pa}\cdot\text{s}$). Calcule sua velocidade terminal $V_t$ e confirme se a Lei de Stokes é válida.`,
          understand: r`Partículas microscópicas na água costumam cair bem devagar ($Re < 1$). Vamos assumir Stokes para achar $V_t$ e, obrigatoriamente, conferir $Re$ no último passo.`,
          steps: [
            r`**Aplique a fórmula de Stokes** (com $g = 9{,}81\text{ m/s}^2$ e $\rho_p - \rho = 2800 - 1000 = 1800\text{ kg/m}^3$): $$V_t = \frac{(\rho_p - \rho)\,g\,D^2}{18\mu} = \frac{1800 \cdot 9{,}81 \cdot (4{,}0\times 10^{-5})^2}{18 \cdot 1{,}0\times 10^{-3}}.$$`,
            r`**Simplifique com cuidado as potências de 10:** note que $\frac{1800}{18} = 100$ e $(4{,}0\times 10^{-5})^2 = 16\times 10^{-10}\text{ m}^2$: $$V_t = \frac{100 \cdot 9{,}81 \cdot 16\times 10^{-10}}{10^{-3}} = 9{,}81 \cdot 1{,}6\times 10^{-4} \approx 1{,}57\times 10^{-3}\text{ m/s} = 1{,}57\text{ mm/s}.$$`,
            r`**Verifique a validade ($Re < 1$):** $$Re = \frac{\rho V_t D}{\mu} = \frac{1000 \cdot 1{,}57\times 10^{-3} \cdot 4{,}0\times 10^{-5}}{1{,}0\times 10^{-3}} \approx 0{,}063.$$ Como $0{,}063 < 1$, a hipótese de Stokes está **confirmada**.`,
          ],
          answer: r`$V_t \approx 1{,}57\text{ mm/s}$ ($Re \approx 0{,}063 < 1$, válido)`,
        },
        {
          type: "checkpoint",
          question: r`Por que um perfil de asa termina afinado em ponta na parte traseira?`,
          options: [
            {
              label: r`Para aumentar o arrasto de pressão e frear o avião`,
              feedback: r`Ao contrário: aviões querem o menor arrasto possível em voo de cruzeiro.`,
            },
            {
              label: r`Para recuperar a pressão suavemente e evitar a separação da camada limite`,
              correct: true,
              feedback: r`Isso! Afinando devagar, o escoamento acompanha a superfície até o bordo de fuga, evitando esteira larga e reduzindo muito o arrasto de pressão.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fórmula da força de arrasto.`, r`Pressão dinâmica.`, [r`$C_D\frac12\rho V^2A$.`], r`$F_D=C_D\,\frac12\rho V^2A$`),
      ex(r`O que é a camada limite?`, r`Perto da parede.`, [r`Região onde a viscosidade importa e a velocidade vai de zero ao valor livre.`], r`Região de gradiente de velocidade junto à parede`),
      ex(r`Reynolds de transição numa placa plana.`, r`Valor típico.`, [r`$5\times10^5$.`], r`$\approx5\times10^5$`),
      ex(r`O que causa o arrasto de pressão?`, r`Esteira.`, [r`A separação da camada limite deixa baixa pressão atrás do corpo.`], r`Separação do escoamento`),
      ex(r`Lei de Stokes para o arrasto numa esfera.`, r`$Re<1$.`, [r`$3\pi\mu DV$.`], r`$F=3\pi\mu DV$`),
    ],
    [
      ex(r`Carro com $C_D=0{,}3$, $A=2$ m², $V=30$ m/s, ar a $1{,}2$ kg/m³. Arrasto e potência?`, r`$F_D$ e $F_DV$.`, [r`$0{,}3\cdot0{,}5\cdot1{,}2\cdot900\cdot2=324$ N.`, r`$324\cdot30$.`], r`$324$ N e $\approx9{,}7$ kW`),
      ex(r`Placa no ar ($\nu=1{,}5\times10^{-5}$) a $3$ m/s. Espessura da camada limite a $0{,}5$ m?`, r`$Re_x=10^5$: laminar.`, [r`$\frac{5\cdot0{,}5}{316}$.`], r`$\approx7{,}9$ mm`),
      ex(r`Dobrando a velocidade, o que acontece com o arrasto e a potência ($C_D$ fixo)?`, r`$V^2$ e $V^3$.`, [r`$4$ e $8$.`], r`Arrasto $\times4$, potência $\times8$`),
      ex(r`Avião com $\rho=1{,}2$, $V=50$ m/s, $A=20$ m², $C_L=0{,}5$. Sustentação?`, r`$C_L\frac12\rho V^2A$.`, [r`$0{,}5\cdot0{,}6\cdot2500\cdot20$.`], r`$15$ kN`),
      ex(r`Por que a bola de golfe tem covinhas?`, r`Crise do arrasto.`, [r`Provocam camada limite turbulenta, que separa mais tarde e reduz a esteira.`], r`Para reduzir o arrasto de pressão`),
    ],
    [
      ex(r`Coeficiente de atrito na placa com $Re_L=10^5$.`, r`$\frac{1{,}328}{\sqrt{Re_L}}$.`, [r`$\frac{1{,}328}{316}$.`], r`$\approx0{,}0042$`),
      ex(r`Força de atrito numa face dessa placa ($0{,}5$ m por $1$ m, $3$ m/s, $\rho=1{,}2$).`, r`$C_f\frac12\rho V^2A$.`, [r`$0{,}0042\cdot5{,}4\cdot0{,}5$.`], r`$\approx0{,}011$ N`),
      ex(r`Corpo aerodinâmico ou rombudo: qual arrasto domina em cada?`, r`Separação.`, [r`Aerodinâmico: atrito. Rombudo: pressão.`], r`Atrito e pressão, respectivamente`),
      ex(r`$C_D$ de uma esfera em regime de Stokes com $Re=0{,}5$.`, r`$\frac{24}{Re}$.`, [r`$\frac{24}{0{,}5}$.`], r`$48$`),
      ex(r`O que o número de Strouhal descreve?`, r`Esteira de vórtices.`, [r`A frequência de desprendimento de vórtices: $St=\frac{fD}{V}$.`], r`Frequência de vórtices`),
    ],
    [
      ex(r`Grão de areia ($D=0{,}1$ mm, $\rho_p=2650$) na água ($\mu=10^{-3}$). Velocidade terminal?`, r`Stokes.`, [r`$\frac{1650\cdot9{,}81\cdot10^{-8}}{0{,}018}$.`, r`$Re\approx0{,}9$: Stokes vale.`], r`$\approx9$ mm/s`),
      ex(r`Paraquedista de $80$ kg, $C_DA=0{,}7$ m², $\rho=1{,}2$. Velocidade terminal?`, r`$\sqrt{\frac{2mg}{\rho C_DA}}$.`, [r`$\sqrt{\frac{1568}{0{,}84}}$.`], r`$\approx43$ m/s`),
      ex(r`Espessura turbulenta a $x=1$ m com $Re_x=10^6$.`, r`$\frac{0{,}37x}{Re_x^{1/5}}$.`, [r`$Re^{1/5}\approx15{,}8$.`], r`$\approx2{,}3$ cm`),
      ex(r`Por que perfis de asa terminam afinando?`, r`Gradiente de pressão adverso.`, [r`Uma recuperação suave de pressão evita a separação e reduz o arrasto de pressão.`], r`Para evitar a separação`),
      ex(r`Por que a camada limite turbulenta resiste mais à separação?`, r`Mistura.`, [r`Ela traz fluido rápido para perto da parede, com mais energia para vencer o aumento de pressão.`], r`Mais quantidade de movimento junto à parede`),
    ],
  ],
  moreTopics: [],
};

export const canalAberto: Lesson = {
  slug: "escoamento-em-canal-aberto",
  title: "Escoamento em Canal Aberto",
  summary: "Número de Froude, energia específica, profundidade crítica, Manning, ressalto hidráulico e vertedores.",
  goals: [
    "Classificar o escoamento em subcrítico e supercrítico",
    "Usar energia específica e profundidade crítica",
    "Calcular escoamento uniforme com Manning",
    "Analisar o ressalto hidráulico e vertedores",
  ],
  sections: [
    {
      id: "froude",
      title: "Froude, energia específica e profundidade crítica",
      blocks: [
        {
          type: "text",
          text: r`Num canal aberto (como um rio, uma calha ou uma galeria parcialmente cheia), a água tem uma **superfície livre** em contato com a atmosfera ($p = p_{\text{atm}}$). Como não há bomba empurrando o fluido sob pressão, quem move a água é a própria gravidade pela inclinação do leito, e a profundidade $y$ pode mudar livremente.`,
        },
        {
          type: "intuition",
          title: "O papel do número de Froude",
          text: r`O **número de Froude** ($Fr$) compara a velocidade da correnteza $V$ com a velocidade de propagação $c = \sqrt{gy}$ de uma onda rasa na superfície. Se $Fr < 1$ (**subcrítico**, escoamento lento e profundo), uma onda consegue **subir** o canal contra a corrente — ou seja, um obstáculo à frente avisa o escoamento a montante. Se $Fr > 1$ (**supercrítico**, rápido e raso), a correnteza é mais rápida que a onda e arrasta qualquer perturbação para jusante.`,
        },
        {
          type: "formula",
          title: "Número de Froude e energia específica",
          text: r`$$Fr = \frac{V}{\sqrt{gy}}, \qquad E = y + \frac{V^2}{2g} = y + \frac{q^2}{2gy^2}$$ onde $E$ é a **energia específica** (medida em relação ao fundo do canal) e $q = Q/b = Vy$ é a vazão por unidade de largura em um canal retangular. Fixada a vazão $q$, a energia $E$ atinge seu valor **mínimo** na **profundidade crítica**: $$y_c = \left(\frac{q^2}{g}\right)^{1/3}, \qquad E_{\min} = \frac{3}{2}y_c \quad (\text{onde } Fr = 1).$$`,
        },
        {
          type: "compare",
          title: "Os dois ramos para uma mesma energia específica",
          left: {
            label: "Escoamento subcrítico (Fr < 1)",
            tone: "good",
            items: [
              r`Profundidade maior que a crítica ($y > y_c$): água **funda e lenta**.`,
              r`Perturbações conseguem propagar-se rio acima.`,
            ],
          },
          right: {
            label: "Escoamento supercrítico (Fr > 1)",
            tone: "neutral",
            items: [
              r`Profundidade menor que a crítica ($y < y_c$): água **rasa e rápida**.`,
              r`Perturbações são levadas apenas para jusante (rio abaixo).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Classificando o regime e a energia mínima",
          open: true,
          statement: r`Um canal retangular de largura $b = 3{,}0\text{ m}$ transporta $Q = 6{,}0\text{ m}^3/\text{s}$ com profundidade $y = 1{,}0\text{ m}$. Calcule $Fr$, a energia específica $E$, a profundidade crítica $y_c$ e $E_{\min}$.`,
          understand: r`Para calcular $Fr$ e $E$ precisamos da velocidade $V$ (e da vazão específica $q = Q/b$). Com $q$ em mãos, achamos também $y_c$ e comparamos com $y$.`,
          steps: [
            r`**Calcule a vazão por largura $q$ e a velocidade $V$:** $$q = \frac{Q}{b} = \frac{6{,}0}{3{,}0} = 2{,}0\text{ m}^2/\text{s}, \qquad V = \frac{q}{y} = \frac{2{,}0}{1{,}0} = 2{,}0\text{ m/s}.$$`,
            r`**Calcule o número de Froude:** $$Fr = \frac{V}{\sqrt{gy}} = \frac{2{,}0}{\sqrt{9{,}81 \cdot 1{,}0}} = \frac{2{,}0}{3{,}132} \approx 0{,}64.$$ Como $Fr < 1$, o escoamento é **subcrítico**.`,
            r`**Calcule a energia específica atual $E$:** $$E = y + \frac{V^2}{2g} = 1{,}0 + \frac{2{,}0^2}{2 \cdot 9{,}81} = 1{,}0 + 0{,}204 \approx 1{,}20\text{ m}.$$`,
            r`**Calcule $y_c$ e $E_{\min}$:** $$y_c = \left(\frac{q^2}{g}\right)^{1/3} = \left(\frac{2{,}0^2}{9{,}81}\right)^{1/3} \approx 0{,}74\text{ m}, \qquad E_{\min} = \frac{3}{2}y_c \approx 1{,}11\text{ m}.$$ Note que $y = 1{,}0\text{ m} > y_c = 0{,}74\text{ m}$, o que confirma o regime subcrítico.`,
          ],
          answer: r`$Fr \approx 0{,}64$ (subcrítico), $E \approx 1{,}20\text{ m}$, $y_c \approx 0{,}74\text{ m}$ e $E_{\min} \approx 1{,}11\text{ m}$`,
        },
        {
          type: "checkpoint",
          question: r`Se você jogar uma pedra num canal em escoamento **supercrítico** ($Fr > 1$), as ondulações conseguem subir contra a corrente?`,
          options: [
            {
              label: r`Sim, uma parte sempre viaja rio acima`,
              feedback: r`Isso só acontece quando a água corre mais devagar que a onda ($V < c$, isto é, $Fr < 1$).`,
            },
            {
              label: r`Não, porque a velocidade da água supera a celeridade da onda ($V > \sqrt{gy}$)`,
              correct: true,
              feedback: r`Exato! Como $V > c$, toda a frente de onda é arrastada para jusante.`,
            },
          ],
        },
      ],
    },
    {
      id: "uniforme",
      title: "Escoamento uniforme e Equação de Manning",
      blocks: [
        {
          type: "text",
          text: r`Em um canal longo, de seção e declividade $S$ constantes, a componente do peso que puxa a água morro abaixo entra em equilíbrio exato com o atrito nas paredes e no fundo. A profundidade permanece constante ao longo de todo o trecho (**profundidade normal** $y_n$): é o **escoamento uniforme**.`,
        },
        {
          type: "formula",
          title: "Equação de Manning (SI)",
          text: r`$$V = \frac{1}{n}\,R_h^{2/3}\,S^{1/2}, \qquad Q = V A, \qquad R_h = \frac{A}{P_m}$$ onde $n$ é o coeficiente de rugosidade de Manning (concreto: $n \approx 0{,}013$ a $0{,}015$), $S$ é a declividade do fundo ($\text{m/m}$, adimensional), $A$ é a área molhada e $P_m$ é o **perímetro molhado**.`,
        },
        {
          type: "warning",
          text: r`Duas pegadinhas clássicas em canais abertos: (1) ao calcular o **perímetro molhado $P_m$**, **nunca some a superfície livre em contato com o ar**! Num canal retangular de largura $b$ e lâmina $y$, $P_m = b + 2y$; (2) não confunda o **raio hidráulico** $R_h = \frac{A}{P_m}$ com o diâmetro hidráulico $D_h = \frac{4A}{P}$ ($R_h = D_h/4$).`,
        },
        {
          type: "text",
          text: r`**Seção retangular mais eficiente:** para transportar a maior vazão possível com uma mesma área de escavação $A$, precisamos minimizar o atrito reduzindo o perímetro molhado $P_m$. Isso ocorre quando a largura é o dobro da profundidade: $b = 2y$ (metade de um quadrado).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Vazão por Manning em canal retangular",
          open: true,
          statement: r`Um canal retangular de concreto ($n = 0{,}015$) tem largura $b = 2{,}0\text{ m}$, profundidade uniforme $y = 1{,}0\text{ m}$ e declividade $S = 0{,}0016$. Calcule o raio hidráulico $R_h$, a velocidade $V$ e a vazão $Q$.`,
          understand: r`Basta achar $A$ e $P_m$ (sem contar a superfície livre!) para obter $R_h$, e depois aplicar Manning diretamente.`,
          steps: [
            r`**Calcule área e perímetro molhado:** $$A = b\,y = 2{,}0 \cdot 1{,}0 = 2{,}0\text{ m}^2, \qquad P_m = b + 2y = 2{,}0 + 2(1{,}0) = 4{,}0\text{ m}.$$`,
            r`**Calcule o raio hidráulico $R_h$:** $$R_h = \frac{A}{P_m} = \frac{2{,}0}{4{,}0} = 0{,}50\text{ m}.$$`,
            r`**Substitua na Equação de Manning:** note que $S^{1/2} = \sqrt{0{,}0016} = 0{,}04$ e $R_h^{2/3} = 0{,}50^{2/3} \approx 0{,}630$: $$V = \frac{1}{0{,}015} \cdot 0{,}630 \cdot 0{,}04 \approx 1{,}68\text{ m/s}.$$`,
            r`**Encontre a vazão $Q$:** $$Q = V A = 1{,}68 \cdot 2{,}0 = 3{,}36\text{ m}^3/\text{s}.$$`,
          ],
          answer: r`$R_h = 0{,}50\text{ m}$, $V \approx 1{,}68\text{ m/s}$ e $Q \approx 3{,}36\text{ m}^3/\text{s}$`,
        },
      ],
    },
    {
      id: "ressalto",
      title: "Ressalto hidráulico e vertedores",
      blocks: [
        {
          type: "text",
          text: r`Quando um escoamento supercrítico ($Fr_1 > 1$, rápido e raso — como a água saindo por baixo de uma comporta ou descendo um vertedouro) precisa passar para um nível subcrítico à frente, ele não desacelera suavemente: ocorre uma transição brusca e turbulenta chamada **ressalto hidráulico**.`,
        },
        {
          type: "formula",
          title: "Ressalto hidráulico e vertedor retangular",
          text: r`Para canal retangular horizontal, a profundidade após o ressalto ($y_2$) e a perda de energia no turbilhão ($h_L$) valem: $$\frac{y_2}{y_1} = \frac{1}{2}\left(\sqrt{1 + 8Fr_1^2} - 1\right), \qquad h_L = \frac{(y_2 - y_1)^3}{4y_1 y_2}.$$ Já para medir vazão em canais usando um **vertedor retangular de parede delgada** de largura $L$ e carga $H$ sobre a soleira: $$Q \approx 1{,}84\,L\,H^{3/2}\quad (\text{SI}).$$`,
        },
        {
          type: "warning",
          text: r`Nunca use conservação de energia ($E_1 = E_2$) através de um ressalto hidráulico! O ressalto dissipa muita energia ($h_L > 0$) — aliás, é justamente para isso que ele é provocado na base de barragens (evitar erosão do leito). A fórmula de $y_2/y_1$ vem da **conservação de quantidade de movimento**, não de energia.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Profundidade conjugada e energia dissipada no ressalto",
          open: true,
          statement: r`Água escoa num canal retangular com profundidade $y_1 = 0{,}40\text{ m}$ e velocidade $V_1 = 6{,}0\text{ m/s}$ antes de sofrer um ressalto hidráulico. Calcule $Fr_1$, a profundidade após o ressalto ($y_2$) e a perda de energia $h_L$.`,
          understand: r`Primeiro confirmamos que $Fr_1 > 1$ (senão não existiria ressalto), depois usamos $Fr_1$ para achar $y_2$ e, por fim, substituímos $y_1$ e $y_2$ em $h_L$.`,
          steps: [
            r`**Calcule $Fr_1$:** $$Fr_1 = \frac{V_1}{\sqrt{g y_1}} = \frac{6{,}0}{\sqrt{9{,}81 \cdot 0{,}40}} = \frac{6{,}0}{1{,}981} \approx 3{,}03.$$ Como $Fr_1 > 1$, o escoamento inicial é supercrítico e o ressalto pode ocorrer.`,
            r`**Calcule a profundidade conjugada $y_2$:** $$\frac{y_2}{y_1} = \frac{1}{2}\left(\sqrt{1 + 8(3{,}03)^2} - 1\right) \approx \frac{1}{2}\left(\sqrt{74{,}4} - 1\right) \approx \frac{8{,}625 - 1}{2} \approx 3{,}813.$$ Multiplicando por $y_1 = 0{,}40\text{ m}$: $$y_2 \approx 0{,}40 \cdot 3{,}813 \approx 1{,}53\text{ m}.$$`,
            r`**Calcule a perda de carga no ressalto:** $$h_L = \frac{(y_2 - y_1)^3}{4y_1 y_2} = \frac{(1{,}525 - 0{,}40)^3}{4 \cdot 0{,}40 \cdot 1{,}525} = \frac{1{,}125^3}{2{,}44} \approx 0{,}58\text{ m}.$$`,
          ],
          answer: r`$Fr_1 \approx 3{,}03$, $y_2 \approx 1{,}53\text{ m}$ e $h_L \approx 0{,}58\text{ m}$`,
        },
        {
          type: "checkpoint",
          question: r`Qual princípio físico permite deduzir a razão das profundidades $y_2/y_1$ em um ressalto hidráulico?`,
          options: [
            {
              label: r`Conservação da energia mecânica ($E_1 = E_2$)`,
              feedback: r`Não! Há forte turbulência e grande dissipação de energia ($h_L > 0$), então $E_2 < E_1$.`,
            },
            {
              label: r`Conservação da quantidade de movimento (equilibrando as forças de pressão hidrostática)`,
              correct: true,
              feedback: r`Correto! Como as forças de atrito no curto trecho do ressalto são pequenas, aplica-se o balanço de quantidade de movimento entre as seções 1 e 2.`,
            },
            {
              label: r`Equação de Manning para escoamento uniforme`,
              feedback: r`Manning vale para trechos longos com profundidade constante; o ressalto é uma transição brusca e variada.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Número de Froude em canais.`, r`Velocidade e profundidade.`, [r`$\frac{V}{\sqrt{gy}}$.`], r`$Fr=V/\sqrt{gy}$`),
      ex(r`O que é escoamento subcrítico?`, r`$Fr<1$.`, [r`Lento e profundo; perturbações sobem o canal.`], r`$Fr<1$`),
      ex(r`Raio hidráulico.`, r`Área e perímetro molhado.`, [r`$\frac{A}{P_m}$.`], r`$R_h=A/P_m$`),
      ex(r`Energia específica.`, r`Profundidade mais carga cinética.`, [r`$y+\frac{V^2}{2g}$.`], r`$E=y+V^2/(2g)$`),
      ex(r`Velocidade de uma onda rasa em profundidade $y$.`, r`$\sqrt{gy}$.`, [r`Celeridade.`], r`$c=\sqrt{gy}$`),
    ],
    [
      ex(r`Canal retangular de $2$ m com $y=1$ m. Raio hidráulico?`, r`$A=2$, $P_m=4$.`, [r`$\frac24$.`], r`$0{,}5$ m`),
      ex(r`Esse canal com $n=0{,}015$ e $S=0{,}001$. Velocidade e vazão?`, r`Manning.`, [r`$\frac{1}{0{,}015}\cdot0{,}63\cdot0{,}0316\approx1{,}33$ m/s.`, r`$Q=2\cdot1{,}33$.`], r`$\approx1{,}33$ m/s e $\approx2{,}7$ m³/s`),
      ex(r`Froude desse escoamento.`, r`$\frac{1{,}33}{\sqrt{9{,}81}}$.`, [r`$\approx0{,}42$.`], r`$\approx0{,}42$: subcrítico`),
      ex(r`Profundidade crítica para $q=2$ m²/s.`, r`$(q^2/g)^{1/3}$.`, [r`$\left(\frac{4}{9{,}81}\right)^{1/3}$.`], r`$\approx0{,}74$ m`),
      ex(r`Energia específica com $y=1$ m e $V=2$ m/s.`, r`$y+\frac{V^2}{2g}$.`, [r`$1+0{,}204$.`], r`$\approx1{,}20$ m`),
    ],
    [
      ex(r`Ressalto com $y_1=0{,}5$ m e $V_1=6$ m/s. Profundidade conjugada?`, r`$Fr_1=\frac{6}{\sqrt{4{,}905}}\approx2{,}71$.`, [r`$\frac{0{,}5}{2}(\sqrt{1+8\cdot7{,}34}-1)=0{,}25(7{,}73-1)$.`], r`$y_2\approx1{,}68$ m`),
      ex(r`Perda de energia nesse ressalto.`, r`$\frac{(y_2-y_1)^3}{4y_1y_2}$.`, [r`$\frac{1{,}18^3}{4\cdot0{,}5\cdot1{,}68}$.`], r`$\approx0{,}49$ m`),
      ex(r`Energia específica mínima para $y_c=0{,}74$ m.`, r`$\frac32y_c$.`, [r`$1{,}5\cdot0{,}74$.`], r`$\approx1{,}11$ m`),
      ex(r`Seção retangular mais eficiente.`, r`Raio hidráulico máximo.`, [r`$b=2y$.`], r`Largura igual ao dobro da profundidade`),
      ex(r`O que é escoamento uniforme?`, r`Profundidade.`, [r`Profundidade e velocidade constantes ao longo do canal; o peso equilibra o atrito.`], r`Profundidade constante (normal)`),
    ],
    [
      ex(r`Vertedor retangular de $2$ m com carga de $0{,}3$ m. Vazão?`, r`$1{,}84LH^{3/2}$.`, [r`$1{,}84\cdot2\cdot0{,}164$.`], r`$\approx0{,}60$ m³/s`),
      ex(r`O que é declividade suave e íngreme?`, r`Compare $y_n$ com $y_c$.`, [r`Suave: $y_n>y_c$. Íngreme: $y_n<y_c$.`], r`Pela comparação entre profundidade normal e crítica`),
      ex(r`Para que serve o ressalto a jusante de vertedouros?`, r`Energia.`, [r`Dissipa energia e evita erosão do leito.`], r`Dissipar energia`),
      ex(r`Uma perturbação num canal supercrítico sobe o canal?`, r`$V>c$.`, [r`A onda é arrastada para jusante.`], r`Não`),
      ex(r`Um degrau no fundo de um canal subcrítico: a superfície sobe ou desce?`, r`Energia específica diminui sobre o degrau.`, [r`No ramo subcrítico, menos $E$ significa menor $y$: a superfície desce.`], r`Desce`),
    ],
  ],
  moreTopics: [],
};

export const maquinasFluxo: Lesson = {
  slug: "maquinas-de-fluxo",
  title: "Máquinas de Fluxo",
  summary: "Bombas e turbinas: potência, rendimento, equação de Euler, curvas, leis de semelhança e cavitação.",
  goals: [
    "Calcular potência e rendimento de bombas e turbinas",
    "Usar a equação de Euler das turbomáquinas",
    "Achar o ponto de operação e usar as leis de semelhança",
    "Evitar cavitação com o NPSH",
  ],
  sections: [
    {
      id: "potencia",
      title: "Potência, rendimento e Equação de Euler",
      blocks: [
        {
          type: "text",
          text: r`Máquinas de fluxo trocam energia continuamente com um fluido por meio de um rotor giratório. **Bombas** (e ventiladores ou compressores) **fornecem** energia ao fluido; **turbinas** (como Pelton, Francis e Kaplan) **extraem** energia do fluido para girar um eixo gerador.`,
        },
        {
          type: "formula",
          title: "Potência hidráulica e potência no eixo",
          text: r`$$P_h = \rho g Q H = \gamma Q H$$ **Para bomba:** $P_{\text{eixo}} = \dfrac{\rho g Q H}{\eta}$. $\qquad$ **Para turbina:** $P_{\text{eixo}} = \eta\,\rho g Q H$.`,
        },
        {
          type: "compare",
          title: "Onde vai o rendimento η? (Não troque bomba com turbina!)",
          left: {
            label: "Bomba (η divide)",
            tone: "neutral",
            items: [
              r`O motor precisa entregar **mais** potência do que o fluido recebe, por causa das perdas mecânicas e hidráulicas.`,
              r`$P_{\text{eixo}} = \dfrac{P_h}{\eta} > P_h$ (pois $\eta < 1$).`,
            ],
          },
          right: {
            label: "Turbina (η multiplica)",
            tone: "neutral",
            items: [
              r`O eixo entrega **menos** potência útil do que a disponível na queda d'água.`,
              r`$P_{\text{eixo}} = \eta\,P_h < P_h$ (pois $\eta < 1$).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Equação de Euler das turbomáquinas",
          text: r`$$H = \frac{u_2 V_{t2} - u_1 V_{t1}}{g}$$ onde $u = \omega r$ é a velocidade tangencial da pá e $V_t$ é a componente tangencial da velocidade absoluta do fluido na entrada ($1$) e na saída ($2$) do rotor. (Se o fluido entra na bomba sem giro, $V_{t1} = 0$ e $H = \frac{u_2 V_{t2}}{g}$.) Na **turbina Pelton**, o rendimento hidráulico máximo ocorre quando a pá se move à **metade da velocidade do jato** ($u = V_{\text{jato}}/2$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Potência de bomba e rendimento",
          open: true,
          statement: r`Uma bomba fornece $Q = 0{,}040\text{ m}^3/\text{s}$ de água ($\rho = 1000\text{ kg/m}^3$, $g = 9{,}81\text{ m/s}^2$) a uma altura manométrica $H = 25\text{ m}$, com rendimento global $\eta = 80\%$. Calcule a potência hidráulica $P_h$ e a potência necessária no eixo.`,
          understand: r`Primeiro calculamos a potência efetivamente entregue à água ($P_h$). Como se trata de uma bomba, dividimos pelo rendimento $\eta = 0{,}80$ para descobrir quanto o motor precisa fornecer ao eixo.`,
          steps: [
            r`**Calcule a potência hidráulica $P_h$:** $$P_h = \rho g Q H = 1000 \cdot 9{,}81 \cdot 0{,}040 \cdot 25 = 9810\text{ W} = 9{,}81\text{ kW}.$$`,
            r`**Divida pelo rendimento ($\eta = 0{,}80$):** $$P_{\text{eixo}} = \frac{P_h}{\eta} = \frac{9{,}81}{0{,}80} \approx 12{,}3\text{ kW}.$$`,
          ],
          answer: r`$P_h = 9{,}81\text{ kW}$ e $P_{\text{eixo}} \approx 12{,}3\text{ kW}$`,
        },
      ],
    },
    {
      id: "curvas",
      title: "Curvas, associação e leis de semelhança",
      blocks: [
        {
          type: "text",
          text: r`Uma bomba não trabalha num valor fixo de $Q$ e $H$: na **curva característica da bomba**, a altura que ela consegue dar cai conforme a vazão aumenta. Já na **curva do sistema** ($H_{\text{sis}} = \Delta z + k Q^2$), a altura exigida pela tubulação sobe com $Q^2$ por causa das perdas de carga. O sistema se equilibra exatamente onde as duas curvas se cruzam: o **ponto de operação**.`,
        },
        {
          type: "compare",
          title: "Associação de bombas iguais: Série vs. Paralelo",
          left: {
            label: "Em série (uma após a outra)",
            tone: "neutral",
            items: [
              r`A mesma vazão $Q$ passa pelas duas bombas.`,
              r`**Somam-se as alturas:** $H_{\text{total}} = H_1 + H_2$ para o mesmo $Q$.`,
              r`Ideal para vencer **grandes desníveis**.`,
            ],
          },
          right: {
            label: "Em paralelo (lado a lado)",
            tone: "neutral",
            items: [
              r`As duas bombas vencem a mesma altura $H$.`,
              r`**Somam-se as vazões:** $Q_{\text{total}} = Q_1 + Q_2$ para o mesmo $H$.`,
              r`Ideal para entregar **grandes vazões**.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Leis de afinidade (semelhança)",
          text: r`$$\frac{Q_2}{Q_1} = \left(\frac{N_2}{N_1}\right)\left(\frac{D_2}{D_1}\right)^3, \qquad \frac{H_2}{H_1} = \left(\frac{N_2}{N_1}\right)^2\left(\frac{D_2}{D_1}\right)^2, \qquad \frac{P_2}{P_1} = \left(\frac{N_2}{N_1}\right)^3\left(\frac{D_2}{D_1}\right)^5$$ onde $N$ é a rotação e $D$ é o diâmetro do rotor (em pontos de operação semelhantes).`,
        },
        {
          type: "text",
          text: r`Para escolher o formato do rotor, calcula-se a **velocidade específica** $N_s = \frac{N\sqrt{Q}}{H^{3/4}}$: valores baixos pedem rotor **radial/centrífugo** (muita altura, pouca vazão) e valores altos pedem rotor **axial** (muita vazão, pouca altura).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Ponto de operação e mudança de rotação",
          open: true,
          statement: r`Uma bomba com curva $H_B = 45 - 5000\,Q^2$ (SI) alimenta um sistema cuja curva é $H_{\text{sis}} = 15 + 10\,000\,Q^2$. Encontre o ponto de operação $(Q, H)$ e determine qual seria a nova altura em um ponto homólogo se a rotação da bomba aumentasse $20\%$ (mesmo rotor $D$).`,
          understand: r`O ponto de operação ocorre quando a altura oferecida pela bomba iguala a exigida pelo sistema ($H_B = H_{\text{sis}}$). Depois, usamos a lei de afinidade $H \propto N^2$ para a nova rotação.`,
          steps: [
            r`**Iguale as duas curvas para achar $Q$:** $$45 - 5000\,Q^2 = 15 + 10\,000\,Q^2 \implies 15\,000\,Q^2 = 30 \implies Q^2 = \frac{30}{15\,000} = 0{,}002\text{ m}^6/\text{s}^2.$$ Tirando a raiz: $Q = \sqrt{0{,}002} \approx 0{,}0447\text{ m}^3/\text{s}$ ($44{,}7\text{ L/s}$).`,
            r`**Substitua $Q^2 = 0{,}002$ para achar $H$:** $$H = 15 + 10\,000(0{,}002) = 15 + 20 = 35\text{ m}.$$`,
            r`**Aplique a lei de afinidade para $N_2/N_1 = 1{,}20$ e $D_2/D_1 = 1$:** $$H_2 = H_1 \left(\frac{N_2}{N_1}\right)^2 = 35 \cdot (1{,}20)^2 = 35 \cdot 1{,}44 = 50{,}4\text{ m}.$$`,
          ],
          answer: r`Ponto de operação: $Q \approx 0{,}045\text{ m}^3/\text{s}$ e $H = 35\text{ m}$; com $+20\%$ na rotação, $H_2 = 50{,}4\text{ m}$`,
        },
        {
          type: "checkpoint",
          question: r`Se você dobrar a rotação $N$ de uma bomba (mantendo o mesmo rotor $D$), por quanto a potência consumida $P$ é multiplicada?`,
          options: [
            {
              label: r`Por $2$`,
              feedback: r`Por $2$ cresce a **vazão** ($Q \propto N$). Como a altura também sobe por $4$ ($H \propto N^2$), a potência ($P \propto Q H$) cresce muito mais rápido.`,
            },
            {
              label: r`Por $4$`,
              feedback: r`Por $4$ cresce a **altura manométrica** ($H \propto N^2$).`,
            },
            {
              label: r`Por $8$`,
              correct: true,
              feedback: r`Exato! Pelas leis de afinidade, $P \propto N^3$, então dobrar a rotação multiplica a potência por $2^3 = 8$.`,
            },
          ],
        },
      ],
    },
    {
      id: "cavitacao",
      title: "Cavitação e NPSH",
      blocks: [
        {
          type: "text",
          text: r`Antes de chegar ao rotor, o fluido sobe a tubulação de sucção e acelera na entrada das pás, fazendo sua pressão cair. Se a pressão local cair abaixo da **pressão de vapor** $p_v$ do líquido naquela temperatura, formam-se bolhas de vapor ("fervura a frio"). Quando essas bolhas são arrastadas para a região de alta pressão do rotor, elas **implodem** violentamente, gerando ruído, queda de rendimento e corrosão mecânica das pás — a temida **cavitação**.`,
        },
        {
          type: "formula",
          title: "Condição anti-cavitação e NPSH disponível",
          text: r`Para não cavitar: $\quad NPSH_{\text{disp}} > NPSH_{\text{req}}\quad$ (o requerido vem do catálogo do fabricante). $$NPSH_{\text{disp}} = \frac{p_{\text{atm}} - p_v}{\gamma} - z_s - h_{L,s}$$ onde $p_{\text{atm}}$ é a pressão na superfície do reservatório de sucção, $p_v$ é a pressão de vapor, $\gamma = \rho g$, $z_s$ é a altura da bomba **acima** do nível do líquido (se a bomba estiver abaixo do nível, ou seja, afogada, $z_s < 0$ e soma!) e $h_{L,s}$ é a perda de carga somente na tubulação de sucção.`,
        },
        {
          type: "recipe",
          title: "Como evitar a cavitação olhando para cada termo do NPSH",
          steps: [
            r`**Abaixe a bomba** (reduza $z_s$, ou instale a bomba afogada abaixo do nível de sucção).`,
            r`**Reduza as perdas na sucção ($h_{L,s}$):** use tubo de sucção curto, diâmetro generoso e poucas curvas/válvulas antes da bomba.`,
            r`**Reduza a temperatura do líquido** se possível: líquidos quentes têm $p_v$ muito maior, derrubando $\frac{p_{\text{atm}} - p_v}{\gamma}$.`,
          ],
        },
        {
          type: "warning",
          text: r`Para regular a vazão de uma bomba centrífuga, **nunca feche parcialmente uma válvula na sucção** (antes da bomba)! Isso aumenta $h_{L,s}$, derruba o $NPSH_{\text{disp}}$ e pode causar cavitação. Sempre estrangule na válvula de **recalque** (depois da bomba).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Verificando o risco de cavitação",
          open: true,
          statement: r`Uma bomba com $NPSH_{\text{req}} = 4{,}5\text{ m}$ succiona água a $20\,^\circ\text{C}$ ($\gamma = 9{,}79\text{ kN/m}^3$, $p_v = 2{,}3\text{ kPa}$) de um reservatório aberto ($p_{\text{atm}} = 101{,}3\text{ kPa}$). A bomba está $z_s = 4{,}0\text{ m}$ acima da água e a perda na sucção é $h_{L,s} = 1{,}2\text{ m}$. A bomba cavita?`,
          understand: r`Calculamos o $NPSH_{\text{disp}}$ que a instalação oferece e comparamos com o $NPSH_{\text{req}}$ exigido pela bomba.`,
          steps: [
            r`**Calcule a carga de pressão disponível na superfície:** mantendo tudo em $\text{kPa}$ e $\text{kN/m}^3$: $$\frac{p_{\text{atm}} - p_v}{\gamma} = \frac{101{,}3 - 2{,}3}{9{,}79} = \frac{99{,}0}{9{,}79} \approx 10{,}11\text{ m}.$$`,
            r`**Desconte a elevação $z_s$ e a perda na sucção $h_{L,s}$:** $$NPSH_{\text{disp}} = 10{,}11 - 4{,}0 - 1{,}2 = 4{,}91\text{ m}.$$`,
            r`**Compare com o exigido pelo fabricante:** como $NPSH_{\text{disp}} = 4{,}91\text{ m} > NPSH_{\text{req}} = 4{,}5\text{ m}$, a bomba **não cavita** (embora a margem de segurança seja apertada, de apenas $0{,}41\text{ m}$).`,
          ],
          answer: r`$NPSH_{\text{disp}} \approx 4{,}91\text{ m} > 4{,}5\text{ m}$: não cavita`,
        },
        {
          type: "checkpoint",
          question: r`Uma bomba que funcionava normalmente com água fria começa a cavitar ao bombear água a $80\,^\circ\text{C}$. Qual é a causa direta?`,
          options: [
            {
              label: r`A pressão de vapor $p_v$ sobe muito com a temperatura, reduzindo o $NPSH_{\text{disp}}$`,
              correct: true,
              feedback: r`Exato! A água quente tem pressão de vapor bem alta (perto de $47\text{ kPa}$ a $80\,^\circ\text{C}$), o que reduz drasticamente o termo $(p_{\text{atm}} - p_v)/\gamma$ e facilita a ebulição na sucção.`,
            },
            {
              label: r`A pressão atmosférica cai quando a água esquenta`,
              feedback: r`A pressão atmosférica externa não muda com a temperatura da água dentro do tanque; o que dispara é a pressão de vapor $p_v$ do líquido.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Diferença entre bomba e turbina.`, r`Sentido da energia.`, [r`Bomba dá energia ao fluido; turbina retira.`], r`Bomba fornece; turbina extrai`),
      ex(r`Potência hidráulica.`, r`$\gamma QH$.`, [r`$\rho gQH$.`], r`$P_h=\rho gQH$`),
      ex(r`O que é cavitação?`, r`Pressão de vapor.`, [r`Formação e colapso de bolhas de vapor onde a pressão cai abaixo da de vapor.`], r`Vaporização local seguida de colapso`),
      ex(r`O que define o ponto de operação?`, r`Duas curvas.`, [r`Encontro da curva da bomba com a do sistema.`], r`Bomba cruza sistema`),
      ex(r`Bombas em série somam o quê?`, r`Mesma vazão.`, [r`As alturas.`], r`As alturas manométricas`),
    ],
    [
      ex(r`Bomba com $Q=0{,}02$ m³/s, $H=30$ m, $\eta=0{,}75$ (água). Potência no eixo?`, r`$\frac{\gamma QH}{\eta}$.`, [r`$\frac{9810\cdot0{,}6}{0{,}75}$.`], r`$\approx7{,}8$ kW`),
      ex(r`A rotação dobra. O que acontece com $Q$, $H$ e $P$?`, r`Afinidade.`, [r`$\times2$, $\times4$, $\times8$.`], r`$Q\times2$, $H\times4$, $P\times8$`),
      ex(r`Bombas em paralelo somam o quê?`, r`Mesma altura.`, [r`As vazões.`], r`As vazões`),
      ex(r`Turbina com $Q=2$ m³/s, $H=100$ m e $\eta=0{,}9$. Potência?`, r`$\eta\gamma QH$.`, [r`$0{,}9\cdot9810\cdot200$.`], r`$\approx1{,}77$ MW`),
      ex(r`Condição para não cavitar.`, r`NPSH.`, [r`$NPSH_d>NPSH_r$.`], r`$NPSH_{disp}>NPSH_{req}$`),
    ],
    [
      ex(r`Euler: $u_2=20$ m/s, $V_{t2}=15$ m/s, entrada sem giro. Altura teórica?`, r`$\frac{u_2V_{t2}}{g}$.`, [r`$\frac{300}{9{,}81}$.`], r`$\approx30{,}6$ m`),
      ex(r`Jato de $40$ m/s numa Pelton. Velocidade ideal da pá?`, r`Metade.`, [r`$20$ m/s.`], r`$20$ m/s`),
      ex(r`Rotor com diâmetro $20\%$ maior, mesma rotação. $Q$ e $H$?`, r`$D^3$ e $D^2$.`, [r`$1{,}2^3$ e $1{,}2^2$.`], r`$Q\times1{,}73$ e $H\times1{,}44$`),
      ex(r`Velocidade específica alta indica que tipo de rotor?`, r`Muita vazão, pouca altura.`, [r`Axial.`], r`Axial (hélice)`),
      ex(r`Por que fechar parcialmente a válvula de recalque reduz a vazão?`, r`Curva do sistema.`, [r`Aumenta a perda, a curva do sistema fica mais íngreme e o ponto de operação vai para menor $Q$.`], r`Desloca o ponto de operação`),
    ],
    [
      ex(r`$p_{atm}=101{,}3$ kPa, $p_v=2{,}3$ kPa, $\gamma=9{,}79$ kN/m³, bomba $3$ m acima da água, $1$ m de perdas na sucção. $NPSH_d$?`, r`Fórmula.`, [r`$\frac{99}{9{,}79}-3-1\approx10{,}1-4$.`], r`$\approx6{,}1$ m`),
      ex(r`Como aumentar o $NPSH$ disponível?`, r`Termos da fórmula.`, [r`Baixar a bomba, reduzir perdas na sucção, resfriar o líquido.`], r`Bomba mais baixa, sucção curta e larga, líquido frio`),
      ex(r`Bomba fornece $40$ m a $1750$ rpm. Que rotação para $60$ m?`, r`$H\propto N^2$.`, [r`$N=1750\sqrt{1{,}5}$.`], r`$\approx2143$ rpm`),
      ex(r`Curva do sistema $H=10+5000Q^2$ e bomba $H=40-10\,000Q^2$. Ponto de operação?`, r`Iguale.`, [r`$15\,000Q^2=30$; $Q^2=0{,}002$.`], r`$Q\approx0{,}045$ m³/s e $H=20$ m`),
      ex(r`Rendimento de uma bomba que entrega $5$ kW ao fluido com $6{,}25$ kW no eixo.`, r`Razão.`, [r`$\frac{5}{6{,}25}$.`], r`$80\%$`),
    ],
  ],
  moreTopics: [],
};
