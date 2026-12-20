import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f4IntroOndasEM: Lesson = {
  slug: "introducao-a-ondas-eletromagneticas",
  title: "Introdução a Ondas Eletromagnéticas",
  summary: "Equações de Maxwell, ondas eletromagnéticas no vácuo, velocidade da luz e espectro eletromagnético.",
  goals: [
    "Reconhecer as equações de Maxwell",
    "Relacionar os campos E e B numa onda plana",
    "Situar as faixas do espectro eletromagnético",
  ],
  sections: [
    {
      id: "maxwell",
      title: "As equações de Maxwell e a origem da luz",
      blocks: [
        {
          type: "text",
          text: r`Até meados do século XIX, eletricidade, magnetismo e óptica pareciam três áreas separadas da física. Ao reunir e completar as leis do eletromagnetismo, James Clerk Maxwell descobriu algo extraordinário: campos elétricos e magnéticos variáveis se alimentam mutuamente e viajam pelo espaço vazio como uma onda — exatamente à velocidade da luz.`,
        },
        {
          type: "intuition",
          title: "Como a onda se autossustenta no vácuo",
          text: r`Pela lei de Faraday, um campo magnético que varia no tempo cria um campo elétrico. Maxwell acrescentou a peça simétrica (corrente de deslocamento): um campo elétrico que varia no tempo também cria um campo magnético, mesmo sem fios nem cargas se movendo. Assim, um campo empurra o outro para frente em cadeia — por isso a luz atravessa o vácuo do espaço entre o Sol e a Terra sem precisar de meio material.`,
        },
        {
          type: "formula",
          title: "Equações de Maxwell (forma integral)",
          text: r`$$\oint\vec E\cdot d\vec A=\frac{Q}{\varepsilon_0},\qquad \oint\vec B\cdot d\vec A=0,\qquad \oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt},\qquad \oint\vec B\cdot d\vec l=\mu_0i+\mu_0\varepsilon_0\frac{d\Phi_E}{dt}$$`,
        },
        {
          type: "list",
          items: [
            r`**Lei de Gauss elétrica:** cargas elétricas ($Q$) geram linhas de campo $\vec E$.`,
            r`**Lei de Gauss magnética:** o fluxo líquido de $\vec B$ numa superfície fechada é zero — não existem "cargas magnéticas" isoladas (monopolos).`,
            r`**Lei de Faraday:** fluxo magnético variável ($d\Phi_B/dt$) induz campo elétrico $\vec E$.`,
            r`**Lei de Ampère-Maxwell:** correntes ($i$) **e** fluxos elétricos variáveis ($d\Phi_E/dt$) geram campo magnético $\vec B$.`,
          ],
        },
        {
          type: "formula",
          title: "Velocidade da luz no vácuo",
          text: r`$$c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}\approx 3{,}0\times10^8\ \text{m/s}$$ onde $\mu_0=4\pi\times10^{-7}\ \text{T}\cdot\text{m/A}$ é a permeabilidade magnética e $\varepsilon_0\approx 8{,}85\times10^{-12}\ \text{C}^2/(\text{N}\cdot\text{m}^2)$ é a permissividade elétrica do vácuo.`,
        },
        {
          type: "checkpoint",
          question: r`Por que ondas eletromagnéticas conseguem se propagar no vácuo, ao contrário do som?`,
          options: [
            {
              label: r`Porque o vácuo possui átomos microscópicos invisíveis que vibram`,
              feedback: r`Não! O vácuo ideal não tem matéria. O som precisa de um meio material (ar, água, sólido) para transmitir compressões, mas a luz não.`,
            },
            {
              label: r`Porque a variação de $\vec E$ gera $\vec B$ (Ampère-Maxwell) e a variação de $\vec B$ gera $\vec E$ (Faraday), mantendo a onda viva`,
              correct: true,
              feedback: r`Exato! As duas equações acopladas fazem com que os campos elétrico e magnético se regenerem mutuamente enquanto avançam pelo espaço.`,
            },
            {
              label: r`Porque a lei de Gauss magnética proíbe que a onda pare`,
              feedback: r`A lei de Gauss magnética ($\oint\vec B\cdot d\vec A=0$) diz apenas que não há monopolos magnéticos. A propagação vem do acoplamento entre Faraday e Ampère-Maxwell.`,
            },
          ],
        },
      ],
    },
    {
      id: "onda-e-espectro",
      title: "Onda plana, relação entre E e B e o espectro",
      blocks: [
        {
          type: "text",
          text: r`Longe da fonte que a produziu, uma onda eletromagnética pode ser tratada como uma **onda plana**: em qualquer instante, $\vec E$ e $\vec B$ têm o mesmo valor em todo plano perpendicular ao movimento. Além disso, a onda é **transversal**: os dois campos oscilam perpendicularmente à direção de propagação e são perpendiculares entre si.`,
        },
        {
          type: "formula",
          title: "Onda eletromagnética plana senoidal",
          text: r`$$E(x,t)=E_m\sin(kx-\omega t),\qquad B(x,t)=B_m\sin(kx-\omega t),\qquad \frac{E}{B}=\frac{E_m}{B_m}=c,\qquad c=\lambda f$$ Aqui $E_m$ e $B_m$ são as amplitudes dos campos, $k=\frac{2\pi}{\lambda}$ é o número de onda e $\omega=2\pi f$ é a frequência angular. A direção de propagação coincide com o sentido de $\vec E\times\vec B$.`,
        },
        {
          type: "warning",
          text: r`Dois detalhes que caem muito em prova: primeiro, $\vec E$ e $\vec B$ estão **em fase** (atingem máximo e zero nos mesmos pontos e instantes, não defasados de $90^\circ$!). Segundo, em unidades do SI, $B_m=E_m/c$ é numericamente minúsculo ($3\times10^8$ vezes menor que $E_m$), mas ainda assim carrega exatamente metade da energia da onda.`,
        },
        {
          type: "text",
          text: r`O que distingue uma onda de rádio do Wi-Fi, da luz verde ou de um raio X não é a velocidade no vácuo — todas viajam exatamente a $c$ —, e sim a **frequência** $f$ (e, portanto, o **comprimento de onda** $\lambda = c/f$).`,
        },
        {
          type: "list",
          items: [
            r`**Faixas do espectro (de maior $\lambda$ / menor $f$ para menor $\lambda$ / maior $f$):** ondas de rádio $\to$ micro-ondas $\to$ infravermelho $\to$ **luz visível** ($400\text{ nm}$ no violeta até $700\text{ nm}$ no vermelho) $\to$ ultravioleta $\to$ raios X $\to$ raios gama.`,
            r`**Regra da mão direita:** aponte os dedos de $\vec E$ para $\vec B$; seu polegar aponta no sentido de propagação da onda ($\vec E\times\vec B$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado — Frequência e campo magnético de uma luz verde",
          open: true,
          statement: r`Uma onda plana de luz verde tem comprimento de onda $\lambda = 550\text{ nm}$ no vácuo e amplitude do campo elétrico $E_m = 300\text{ V/m}$. Calcule a frequência $f$ e a amplitude do campo magnético $B_m$.`,
          understand: r`Para encontrar a frequência a partir de $\lambda$, usamos a relação fundamental de qualquer onda no vácuo ($c=\lambda f$). Depois, como numa onda plana a razão entre os campos é fixa ($E_m/B_m = c$), dividimos $E_m$ por $c$ para achar $B_m$.`,
          steps: [
            r`**Converta $\lambda$ para metros:** $550\text{ nm} = 550\times10^{-9}\text{ m} = 5{,}5\times10^{-7}\text{ m}$.`,
            r`**Calcule a frequência com $c=\lambda f$:** $$f=\frac{c}{\lambda}=\frac{3{,}0\times10^8\ \text{m/s}}{5{,}5\times10^{-7}\ \text{m}}\approx 5{,}45\times10^{14}\ \text{Hz}.$$`,
            r`**Calcule a amplitude magnética com $B_m=E_m/c$:** $$B_m=\frac{300\ \text{V/m}}{3{,}0\times10^8\ \text{m/s}}=1{,}0\times10^{-6}\ \text{T}=1{,}0\,\mu\text{T}.$$`,
          ],
          answer: r`$f\approx 5{,}45\times10^{14}\text{ Hz}$ e $B_m=1{,}0\times10^{-6}\text{ T}$ ($1{,}0\,\mu\text{T}$)`,
          pitfalls: [
            r`Esquecer de converter nanômetros ($1\text{ nm}=10^{-9}\text{ m}$) para metros antes de dividir $c$ por $\lambda$.`,
            r`Multiplicar $E_m$ por $c$ em vez de dividir: lembre que $E = cB$, então $B$ é sempre $c$ vezes *menor* que $E$ no SI.`,
          ],
          takeaway: r`Em ondas eletromagnéticas no vácuo, $c=\lambda f$ e $E_m=c B_m$ resolvem quase todas as conversões básicas.`,
        },
        {
          type: "checkpoint",
          question: r`Num certo instante, o campo elétrico $\vec E$ de uma onda plana aponta em $+\hat j$ e o campo magnético $\vec B$ aponta em $+\hat k$. Em que direção e sentido a onda está se propagando?`,
          options: [
            {
              label: r`Em $+\hat i$`,
              correct: true,
              feedback: r`Perfeito! A propagação segue o sentido de $\vec E\times\vec B$. Como $\hat j\times\hat k = +\hat i$, a onda avança no sentido positivo do eixo $x$.`,
            },
            {
              label: r`Em $-\hat i$`,
              feedback: r`Atenção à ordem do produto vetorial: é $\vec E\times\vec B$ (e não $\vec B\times\vec E$). Pela regra da mão direita, $\hat j\times\hat k = +\hat i$.`,
            },
            {
              label: r`Em $+\hat j$`,
              feedback: r`Não pode ser em $+\hat j$, pois a onda eletromagnética é transversal: a direção de propagação é perpendicular tanto a $\vec E$ quanto a $\vec B$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Frequência de uma rádio FM com $\lambda=3$ m.`, r`$c/\lambda$.`, [r`$10^8$.`], r`$100$ MHz`),
      ex(r`Comprimento de onda de um micro-ondas de $2{,}45$ GHz.`, r`$c/f$.`, [r`$\frac{3\times10^8}{2{,}45\times10^9}$.`], r`$\approx12$ cm`),
      ex(r`Ondas eletromagnéticas precisam de meio?`, r`Luz do Sol.`, [r`Não.`], r`Não`),
      ex(r`$E_m=600$ V/m. Quanto vale $B_m$?`, r`$E/c$.`, [r`$2\times10^{-6}$.`], r`$2\,\mu$T`),
      ex(r`Qual tem maior frequência: ultravioleta ou infravermelho?`, r`Ordem do espectro.`, [r`Ultravioleta.`], r`Ultravioleta`),
    ],
    [
      ex(r`Calcule $c$ a partir de $\mu_0$ e $\varepsilon_0$.`, r`$1/\sqrt{\mu_0\varepsilon_0}$.`, [r`$\frac{1}{\sqrt{4\pi\times10^{-7}\cdot8{,}85\times10^{-12}}}$.`], r`$\approx3{,}0\times10^8$ m/s`),
      ex(r`Onda com $\vec E$ em $\hat j$ propagando em $+\hat i$. Direção de $\vec B$?`, r`$\vec E\times\vec B$ aponta para a propagação.`, [r`$\hat j\times\hat k=\hat i$.`], r`$\hat k$`),
      ex(r`Tempo para a luz do Sol chegar à Terra ($1{,}5\times10^{11}$ m).`, r`$d/c$.`, [r`$500$ s.`], r`$\approx8{,}3$ min`),
      ex(r`Escreva $E(x,t)$ para $E_m=10$ V/m e $\lambda=1$ m.`, r`$k=2\pi$, $\omega=2\pi c$.`, [r`$\omega=6\pi\times10^8$.`], r`$E=10\sin(2\pi x-6\pi\times10^8t)$ V/m`),
      ex(r`Por que o campo magnético de uma onda de luz quase não aparece nos efeitos do dia a dia?`, r`$B=E/c$.`, [r`$B$ é $c$ vezes menor e a força magnética sobre cargas lentas ($qvB$) é muito menor que $qE$.`], r`Para cargas lentas, $qvB\ll qE$`),
    ],
    [
      ex(r`Mostre que $E=E_m\sin(kx-\omega t)$ satisfaz a equação de onda com $v=\omega/k$.`, r`Derive duas vezes em $x$ e $t$.`, [r`$\partial_t^2E=-\omega^2E$; $\partial_x^2E=-k^2E$.`], r`$\partial_t^2E=\frac{\omega^2}{k^2}\partial_x^2E$`),
      ex(r`Velocidade da luz num meio com $\varepsilon=4\varepsilon_0$ e $\mu=\mu_0$.`, r`$\frac{1}{\sqrt{\mu\varepsilon}}$.`, [r`$\frac c2$.`], r`$1{,}5\times10^8$ m/s`),
      ex(r`Uma antena de rádio de meia onda para $100$ MHz tem que tamanho?`, r`$\lambda/2$.`, [r`$\lambda=3$ m.`], r`$1{,}5$ m`),
      ex(r`Lei de Gauss magnética: o que significa $\oint\vec B\cdot d\vec A=0$?`, r`Monopolos.`, [r`Não há "cargas magnéticas" isoladas: linhas de $\vec B$ são fechadas.`], r`Não existem monopolos magnéticos`),
      ex(r`Raios X de $0{,}1$ nm: frequência?`, r`$c/\lambda$.`, [r`$3\times10^{18}$.`], r`$3\times10^{18}$ Hz`),
    ],
    [
      ex(r`Mostre, a partir de Faraday aplicado a uma onda plana, que $E=cB$.`, r`Retângulo no plano $xy$: $\frac{\partial E}{\partial x}=-\frac{\partial B}{\partial t}$.`, [r`$kE_m=\omega B_m$.`], r`$E_m/B_m=\omega/k=c$`),
      ex(r`Onde Maxwell "previu" a luz: o que vem da combinação de Faraday e Ampère-Maxwell?`, r`Duas equações acopladas.`, [r`Uma variação de $B$ gera $E$ e vice-versa: resulta uma equação de onda com velocidade $1/\sqrt{\mu_0\varepsilon_0}$, igual à da luz medida.`], r`Ondas que se autossustentam com $v=1/\sqrt{\mu_0\varepsilon_0}=c$`),
      ex(r`Carga oscilando a $f$ irradia. Por que cargas em movimento uniforme não irradiam?`, r`Aceleração.`, [r`Só cargas aceleradas produzem campos de radiação (que caem com $1/r$).`], r`Radiação exige aceleração`),
      ex(r`O celular usa $1{,}8$ GHz. Ordem de grandeza do tamanho de sua antena interna?`, r`Fração de $\lambda$.`, [r`$\lambda=16{,}7$ cm; antenas de $\lambda/4$: $\sim4$ cm.`], r`Alguns centímetros`),
      ex(r`Uma onda de rádio e um raio gama no vácuo: qual chega primeiro de uma estrela distante?`, r`Mesma velocidade no vácuo.`, [r`Ambas a $c$.`], r`Chegam juntas`),
    ],
  ],
  moreTopics: [],
};

export const f4EnergiaPoynting: Lesson = {
  slug: "energia-da-luz-e-vetor-de-poynting",
  title: "Energia da Luz e Vetor de Poynting",
  summary: "Densidade de energia eletromagnética, vetor de Poynting, intensidade e valores médios.",
  goals: [
    "Calcular a densidade de energia de uma onda",
    "Usar o vetor de Poynting e a intensidade",
    "Relacionar intensidade com a amplitude do campo",
  ],
  sections: [
    {
      id: "poynting",
      title: "Energia, vetor de Poynting e intensidade",
      blocks: [
        {
          type: "text",
          text: r`A luz do Sol aquece a Terra e faz painéis solares gerarem eletricidade porque ondas eletromagnéticas **transportam energia** através do espaço. Para descrever quanto fluxo de energia atravessa cada metro quadrado por segundo — e em que direção essa energia viaja — usamos o **vetor de Poynting** $\vec S$.`,
        },
        {
          type: "formula",
          title: "Vetor de Poynting e intensidade média",
          text: r`$$\vec S=\frac{1}{\mu_0}\vec E\times\vec B,\qquad I=\bar S=\frac{E_m B_m}{2\mu_0}=\frac{E_m^2}{2\mu_0 c}=\frac{E_{\mathrm{ef}}^2}{\mu_0 c}$$ O módulo de $\vec S$ tem unidade $\text{W/m}^2$ (potência por unidade de área) e aponta na direção de propagação da onda. A **intensidade** $I$ é a média temporal de $S$ ao longo de um ciclo.`,
        },
        {
          type: "intuition",
          title: "De onde vem o fator 2 no denominador?",
          text: r`Como $E$ e $B$ oscilam como $\sin(kx-\omega t)$, o valor instantâneo de $S$ oscila como $\sin^2(kx-\omega t)$ entre $0$ e o pico $\frac{E_m^2}{\mu_0 c}$. A média de $\sin^2$ em um ciclo completo vale exatamente $\frac{1}{2}$ — por isso aparece o $2$ em $\frac{E_m^2}{2\mu_0 c}$! Se você usar o valor eficaz $E_{\mathrm{ef}}=\frac{E_m}{\sqrt 2}$, esse $\frac{1}{2}$ já fica embutido em $E_{\mathrm{ef}}^2$.`,
        },
        {
          type: "formula",
          title: "Densidade de energia eletromagnética",
          text: r`$$u=\frac{1}{2}\varepsilon_0 E^2+\frac{B^2}{2\mu_0},\qquad \bar u_E=\bar u_B=\frac{1}{2}\bar u,\qquad I=\bar u\,c$$ onde $u$ é a energia por unidade de volume ($\text{J/m}^3$). Numa onda eletromagnética plana, a energia elétrica e a magnética contribuem exatamente em partes iguais.`,
        },
        {
          type: "compare",
          title: "Como a intensidade varia com a distância",
          left: {
            label: "Feixe colimado (onda plana / laser ideal)",
            tone: "neutral",
            items: [
              r`A potência $P$ fica concentrada numa área fixa $A$: $I=\dfrac{P}{A}$.`,
              r`Sem absorção, $I$ e $E_m$ se mantêm constantes com a distância.`,
            ],
          },
          right: {
            label: "Fonte pontual isotrópica (estrela, lâmpada)",
            tone: "good",
            items: [
              r`A potência $P$ se espalha na área de uma esfera $4\pi r^2$: $I=\dfrac{P}{4\pi r^2}$.`,
              r`Dobrar a distância $r$ reduz $I$ para $\frac{1}{4}$ (e reduz $E_m$ pela metade).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Não confunda **amplitude** ($E_m$) com **valor eficaz** ($E_{\mathrm{ef}}=E_m/\sqrt{2}$)! Se o problema pedir $E_m$ e você usar $I=\frac{E^2}{\mu_0 c}$ sem o fator $2$, vai errar a resposta por um fator $\sqrt{2}$. Além disso, lembre que $I \propto E_m^2$: dobrar o campo elétrico **quadruplica** a intensidade.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Campo elétrico da luz solar na Terra",
          open: true,
          statement: r`No topo da atmosfera terrestre, a intensidade média da luz solar é $I = 1360\text{ W/m}^2$. Calcule a amplitude do campo elétrico $E_m$, a amplitude do campo magnético $B_m$ e a densidade média de energia $\bar u$ dessa radiação.`,
          understand: r`Temos a intensidade $I$ e queremos voltar para as amplitudes dos campos e para a energia por metro cúbico. Como conhecemos $I = \frac{E_m^2}{2\mu_0 c}$, isolamos $E_m$ primeiro; depois obtemos $B_m = E_m/c$ e $\bar u = I/c$.`,
          steps: [
            r`**Isole $E_m$ na fórmula da intensidade:** de $I=\dfrac{E_m^2}{2\mu_0 c}$, multiplicamos os dois lados por $2\mu_0 c$: $$E_m=\sqrt{2\mu_0 c\,I}.$$`,
            r`**Substitua os valores numéricos** ($\mu_0=4\pi\times10^{-7}\text{ T}\cdot\text{m/A}$ e $c=3{,}0\times10^8\text{ m/s}$, note que $\mu_0 c \approx 377\ \Omega$): $$E_m=\sqrt{2\cdot(4\pi\times10^{-7})\cdot(3{,}0\times10^8)\cdot 1360}\approx \sqrt{1{,}025\times10^6}\approx 1{,}01\times10^3\ \text{V/m}.$$`,
            r`**Calcule $B_m$ e $\bar u$:** $$B_m=\frac{E_m}{c}\approx\frac{1{,}01\times10^3}{3{,}0\times10^8}\approx 3{,}4\times10^{-6}\ \text{T},\qquad \bar u=\frac{I}{c}=\frac{1360}{3{,}0\times10^8}\approx 4{,}5\times10^{-6}\ \text{J/m}^3.$$`,
          ],
          answer: r`$E_m\approx 1{,}0\text{ kV/m}$, $B_m\approx 3{,}4\,\mu\text{T}$ e $\bar u\approx 4{,}5\,\mu\text{J/m}^3$`,
          takeaway: r`O produto $\mu_0 c \approx 377\ \Omega$ (impedância do vácuo) aparece o tempo todo nessa fórmula — saber esse número agiliza bastante as contas.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Intensidade a partir de uma fonte isotrópica",
          open: true,
          statement: r`Uma lâmpada emite $100\text{ W}$ de radiação eletromagnética uniformemente em todas as direções. Qual é a intensidade a $2{,}0\text{ m}$ de distância?`,
          understand: r`Como a emissão é igual em todas as direções (isotrópica), a energia se distribui sobre uma superfície esférica de raio $r=2{,}0\text{ m}$.`,
          steps: [
            r`**Calcule a área da esfera de raio $r=2{,}0\text{ m}$:** $$A=4\pi r^2 = 4\pi (2{,}0)^2 = 16\pi \approx 50{,}3\ \text{m}^2.$$`,
            r`**Divida a potência pela área:** $$I=\frac{P}{4\pi r^2}=\frac{100\ \text{W}}{50{,}3\ \text{m}^2}\approx 1{,}99\ \text{W/m}^2.$$`,
          ],
          answer: r`$I\approx 2{,}0\text{ W/m}^2$`,
          pitfalls: [
            r`Usar a área de um círculo ($\pi r^2$) em vez da área da casca esférica ($4\pi r^2$) para uma fonte que irradia em 3D.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se você dobrar a amplitude do campo elétrico $E_m$ de um laser (mantendo a área do feixe fixa), o que acontece com a intensidade $I$?`,
          options: [
            {
              label: r`Dobra ($2I$)`,
              feedback: r`Cuidado! A intensidade não é linear em $E_m$, ela depende de $E_m^2$ (assim como a energia elétrica $\frac{1}{2}\varepsilon_0 E^2$).`,
            },
            {
              label: r`Quadruplica ($4I$)`,
              correct: true,
              feedback: r`Isso! Como $I=\frac{E_m^2}{2\mu_0 c}$, multiplicar $E_m$ por $2$ multiplica $E_m^2$ (e logo $I$) por $2^2=4$.`,
            },
            {
              label: r`Cai pela metade ($I/2$)`,
              feedback: r`Um campo elétrico mais intenso transporta mais energia, nunca menos. Como $I\propto E_m^2$, dobrar $E_m$ multiplica $I$ por $4$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Lâmpada de $100$ W irradiando em todas as direções. Intensidade a $2$ m?`, r`$\frac{P}{4\pi r^2}$.`, [r`$\frac{100}{50{,}3}$.`], r`$\approx2$ W/m²`),
      ex(r`Se a amplitude do campo elétrico dobra, a intensidade...`, r`$E^2$.`, [r`$\times4$.`], r`Quadruplica`),
      ex(r`Distância dobra (fonte pontual): intensidade?`, r`$1/r^2$.`, [r`$\frac14$.`], r`Cai para $1/4$`),
      ex(r`Unidade de intensidade.`, r`Potência por área.`, [r`W/m².`], r`W/m²`),
      ex(r`Direção do vetor de Poynting.`, r`$\vec E\times\vec B$.`, [r`Propagação.`], r`A direção de propagação`),
    ],
    [
      ex(r`Intensidade de uma onda com $E_m=100$ V/m.`, r`$\frac{E_m^2}{2\mu_0c}$.`, [r`$\frac{10^4}{2\cdot377}$.`], r`$\approx13{,}3$ W/m²`),
      ex(r`Laser de $1$ mW num ponto de $1$ mm². Intensidade?`, r`$P/A$.`, [r`$\frac{10^{-3}}{10^{-6}}$.`], r`$1000$ W/m²`),
      ex(r`Densidade média de energia da luz solar ($1360$ W/m²).`, r`$I/c$.`, [r`$\frac{1360}{3\times10^8}$.`], r`$\approx4{,}5\times10^{-6}$ J/m³`),
      ex(r`Potência total do Sol (Terra a $1{,}5\times10^{11}$ m, $1360$ W/m²).`, r`$I4\pi r^2$.`, [r`$1360\cdot2{,}83\times10^{23}$.`], r`$\approx3{,}8\times10^{26}$ W`),
      ex(r`$B_m$ de uma onda de $1$ kW/m².`, r`$E_m=\sqrt{2\mu_0cI}$, depois $/c$.`, [r`$E_m=868$ V/m; $B_m=2{,}9\times10^{-6}$ T.`], r`$\approx2{,}9\,\mu$T`),
    ],
    [
      ex(r`Painel solar de $2$ m² com $20\%$ de eficiência a $1000$ W/m². Energia em $5$ h?`, r`$\eta IAt$.`, [r`$0{,}2\cdot1000\cdot2=400$ W; $\cdot5$ h.`], r`$2$ kWh`),
      ex(r`Mostre que as densidades de energia elétrica e magnética são iguais numa onda.`, r`$B=E/c$ e $c^2=\frac1{\mu_0\varepsilon_0}$.`, [r`$\frac{B^2}{2\mu_0}=\frac{E^2}{2\mu_0c^2}=\frac{\varepsilon_0E^2}{2}$.`], r`São iguais`),
      ex(r`Estação de rádio de $50$ kW (isotrópica). Campo $E_m$ a $10$ km.`, r`$I$ e depois $E_m$.`, [r`$I=\frac{5\times10^4}{1{,}26\times10^9}=4\times10^{-5}$ W/m².`, r`$E_m=\sqrt{2\cdot377\cdot4\times10^{-5}}$.`], r`$\approx0{,}17$ V/m`),
      ex(r`Fio resistivo com corrente: mostre que o vetor de Poynting na superfície aponta para dentro e dá a potência dissipada.`, r`$E=\frac{V}{L}$ ao longo, $B=\frac{\mu_0i}{2\pi a}$.`, [r`$S=\frac{EB}{\mu_0}=\frac{Vi}{2\pi aL}$; vezes a área lateral $2\pi aL$.`], r`Potência que entra $=Vi=Ri^2$`),
      ex(r`Pulso de laser de $1$ J em $10$ ns focado em $10^{-8}$ m². Intensidade?`, r`$\frac{E}{tA}$.`, [r`$\frac{1}{10^{-8}\cdot10^{-8}}$.`], r`$10^{16}$ W/m²`),
    ],
    [
      ex(r`Campo elétrico do pulso anterior.`, r`$E_m=\sqrt{2\mu_0cI}$.`, [r`$\sqrt{754\cdot10^{16}}$.`], r`$\approx2{,}7\times10^9$ V/m (comparável ao campo no átomo)`),
      ex(r`Por que a intensidade de uma onda cilíndrica (de uma fonte linear) cai como $1/r$?`, r`Área de um cilindro.`, [r`A potência se espalha numa área $2\pi rL$.`], r`Energia espalhada numa superfície $\propto r$`),
      ex(r`Teorema de Poynting: o que expressa $-\frac{\partial u}{\partial t}=\nabla\cdot\vec S+\vec J\cdot\vec E$?`, r`Balanço de energia.`, [r`A energia do campo que some de uma região sai pelo fluxo $\vec S$ ou é entregue às cargas ($\vec J\cdot\vec E$).`], r`Conservação local da energia eletromagnética`),
      ex(r`Quantos fótons por segundo emite um laser de $1$ mW em $633$ nm?`, r`$\frac{P}{hc/\lambda}$.`, [r`$E_f=\frac{6{,}63\times10^{-34}\cdot3\times10^8}{6{,}33\times10^{-7}}=3{,}14\times10^{-19}$ J.`], r`$\approx3{,}2\times10^{15}$`),
      ex(r`Energia eletromagnética numa caixa de $1$ m³ iluminada por luz de $1000$ W/m² (onda plana atravessando).`, r`$u=I/c$.`, [r`$\frac{1000}{3\times10^8}$.`], r`$\approx3{,}3\,\mu$J`),
    ],
  ],
  moreTopics: [],
};

export const f4MomentoPressao: Lesson = {
  slug: "momento-linear-pressao-e-forca-da-luz",
  title: "Momento Linear, Pressão e Força da Luz",
  summary: "Momento transportado pela luz, pressão de radiação em superfícies absorvedoras e refletoras, velas solares.",
  goals: [
    "Relacionar energia e momento da luz",
    "Calcular a pressão de radiação",
    "Aplicar a velas solares e pinças ópticas",
  ],
  sections: [
    {
      id: "pressao",
      title: "Momento da luz e pressão de radiação",
      blocks: [
        {
          type: "text",
          text: r`Mesmo sem ter massa de repouso, a luz não carrega apenas energia — ela também transporta **momento linear**. Quando um feixe luminoso atinge uma superfície, ele transfere parte ou todo esse momento para o objeto, exercendo uma força real chamada **pressão de radiação**. No dia a dia essa força é minúscula, mas no vácuo do espaço ela impulsiona velas solares e empurra a poeira das caudas de cometas; no laboratório, permite segurar células vivas com **pinças ópticas**.`,
        },
        {
          type: "intuition",
          title: "Por que o espelho sofre o dobro da pressão?",
          text: r`Pense em bolinhas de tênis batendo numa placa. Se a placa for feita de massa de modelar (superfície **absorvedora**), a bolinha chega com momento $+p$ e para ($0$): a variação de momento é $\Delta p = p$. Agora, se a placa for uma parede rígida que rebate a bolinha de volta na mesma velocidade (superfície **refletora**), o momento vai de $+p$ para $-p$, então a variação é $\Delta p = 2p$! Pela 3ª lei de Newton, a placa espelhada recebe um impulso duas vezes maior.`,
        },
        {
          type: "formula",
          title: "Momento, pressão de radiação e força (incidência normal)",
          text: r`$$p=\frac{U}{c},\qquad P_{\mathrm{rad}}=\frac{I}{c}\ \text{(absorção total)},\qquad P_{\mathrm{rad}}=\frac{2I}{c}\ \text{(reflexão total)},\qquad F=P_{\mathrm{rad}}\,A$$ onde $U$ é a energia transportada pela luz, $I$ é a intensidade incidente ($\text{W/m}^2$) e $A$ é a área iluminada.`,
        },
        {
          type: "compare",
          title: "Superfície negra vs. Superfície espelhada",
          left: {
            label: "Absorvedora total (superfície negra)",
            tone: "neutral",
            items: [
              r`A luz para na superfície ($\Delta p = U/c$).`,
              r`Pressão normal: $P_{\mathrm{rad}}=\dfrac{I}{c}$.`,
              r`Força a partir da potência do laser $P$: $F=\dfrac{P}{c}$.`,
            ],
          },
          right: {
            label: "Refletora total (espelho ideal)",
            tone: "good",
            items: [
              r`O momento da luz se inverte ($\Delta p = 2U/c$).`,
              r`Pressão normal: $P_{\mathrm{rad}}=\dfrac{2I}{c}$ (o dobro!).`,
              r`Força a partir da potência do laser $P$: $F=\dfrac{2P}{c}$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Se a luz incidir de forma **inclinada** a um ângulo $\theta$ em relação à normal da superfície, aparece um fator $\cos^2\theta$ na pressão normal (um $\cos\theta$ vem da projeção da área transversal do feixe, $A_\perp = A\cos\theta$, e outro $\cos\theta$ vem da componente perpendicular do momento). Além disso, se $1\text{ W}$ de laser incide num alvo pequeno que captura todo o feixe, use diretamente $F=P/c$ (ou $2P/c$), sem precisar saber a área $A$!`,
        },
        {
          type: "recipe",
          title: "Como resolver problemas de força e aceleração pela luz",
          steps: [
            r`Verifique se o dado é a **intensidade** $I$ ($\text{W/m}^2$) junto com uma área $A$, ou se já foi dada a **potência** $P=IA$ (em $\text{W}$).`,
            r`Veja se a superfície absorve ($1\times$) ou reflete ($2\times$) — e se absorver uma fração $a$ e refletir $1-a$, some os efeitos: $P_{\mathrm{rad}}=\frac{I}{c}(2-a)$.`,
            r`Calcule $F=P_{\mathrm{rad}}A$ (ou $\frac{P}{c}$ / $\frac{2P}{c}$) e, se pedir aceleração, aplique $a=F/m$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado — Força sobre uma vela solar refletora",
          open: true,
          statement: r`Uma vela solar quadrada e perfeitamente refletora mede $100\text{ m}$ de lado e orbita perto da Terra, onde a intensidade solar é $I = 1360\text{ W/m}^2$ com incidência perpendicular à vela. Calcule a pressão de radiação e a força total exercida pela luz sobre a vela.`,
          understand: r`Como a vela é perfeitamente refletora e a incidência é perpendicular (normal), usamos $P_{\mathrm{rad}} = 2I/c$. Depois multiplicamos a pressão pela área $A$ da vela para obter a força.`,
          steps: [
            r`**Calcule a pressão de radiação** usando o fator $2$ da reflexão: $$P_{\mathrm{rad}}=\frac{2I}{c}=\frac{2\cdot 1360\ \text{W/m}^2}{3{,}0\times10^8\ \text{m/s}}\approx 9{,}07\times10^{-6}\ \text{Pa}.$$`,
            r`**Calcule a área da vela:** $$A = 100\ \text{m}\times 100\ \text{m} = 10^4\ \text{m}^2.$$`,
            r`**Multiplique pressão pela área para achar a força:** $$F = P_{\mathrm{rad}}\,A = (9{,}07\times10^{-6}\ \text{N/m}^2)\cdot(10^4\ \text{m}^2)\approx 0{,}091\ \text{N}.$$`,
          ],
          answer: r`$P_{\mathrm{rad}}\approx 9{,}1\,\mu\text{Pa}$ e $F\approx 0{,}091\text{ N}$`,
          pitfalls: [
            r`Esquecer o fator $2$ quando o enunciado diz que a superfície é *refletora* (ou espelhada).`,
            r`Confundir potência $P$ (em watts) com pressão $P_{\mathrm{rad}}$ (em pascals).`,
          ],
          takeaway: r`$0{,}09\text{ N}$ parece pouco, mas no espaço não há atrito: empurrando sem parar dia após dia, uma vela leve ganha centenas de metros por segundo de velocidade.`,
        },
        {
          type: "checkpoint",
          question: r`Dois discos idênticos são iluminados perpendicularmente pelo mesmo feixe de laser: o disco A é pintado de preto fosco (absorve 100% da luz) e o disco B é um espelho perfeito (reflete 100%). Qual disco sofre maior força da luz?`,
          options: [
            {
              label: r`O disco A, porque absorve toda a energia do feixe`,
              feedback: r`Ele absorve a energia, mas a força depende da variação do *momento linear* ($\Delta p/\Delta t$). Como o feixe para em A, $\Delta p=p$; já em B ele rebate de volta.`,
            },
            {
              label: r`O disco B, que sofre exatamente o dobro da força de A`,
              correct: true,
              feedback: r`Correto! Ao refletir a luz de volta, o momento do feixe vai de $+p$ para $-p$, transferindo $\Delta p=2p$ ao espelho — o dobro da força sofrida pela superfície absorvedora.`,
            },
            {
              label: r`Os dois sofrem a mesma força, pois o feixe incidente é idêntico`,
              feedback: r`O feixe que chega é igual, mas o que sai é diferente: em A não sai luz refletida, enquanto em B sai um feixe com momento invertido, dobrando o impulso recebido.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Pressão da luz solar ($1360$ W/m²) numa superfície que absorve tudo.`, r`$I/c$.`, [r`$\frac{1360}{3\times10^8}$.`], r`$\approx4{,}5\,\mu$Pa`),
      ex(r`E numa superfície que reflete tudo.`, r`Dobro.`, [r`$9\,\mu$Pa.`], r`$\approx9{,}1\,\mu$Pa`),
      ex(r`Momento de um pulso de $3$ J de luz.`, r`$U/c$.`, [r`$10^{-8}$.`], r`$10^{-8}$ kg·m/s`),
      ex(r`Por que a superfície refletora sofre o dobro da pressão?`, r`Momento inverte.`, [r`A luz chega com $p$ e volta com $-p$: $\Delta p=2p$.`], r`O momento da luz se inverte`),
      ex(r`Laser de $1$ W absorvido totalmente. Força?`, r`$P/c$.`, [r`$\frac{1}{3\times10^8}$.`], r`$\approx3{,}3\times10^{-9}$ N`),
    ],
    [
      ex(r`Vela de $10^4$ m² e $100$ kg, refletora, a $1360$ W/m². Aceleração?`, r`$F/m$.`, [r`$F=0{,}0907$ N.`], r`$\approx9\times10^{-4}$ m/s²`),
      ex(r`Velocidade ganha pela vela anterior em um dia (aceleração constante).`, r`$at$.`, [r`$9\times10^{-4}\cdot86\,400$.`], r`$\approx78$ m/s`),
      ex(r`Luz incide a $60°$ da normal numa superfície refletora. Pressão normal?`, r`Componente normal e área projetada: $\cos^2\theta$.`, [r`$\frac{2I}{c}\cos^260°$.`], r`$\frac{I}{2c}$`),
      ex(r`Força da luz solar sobre a Terra (absorvendo tudo, $R=6{,}4\times10^6$ m).`, r`Área $\pi R^2$.`, [r`$4{,}5\times10^{-6}\cdot1{,}29\times10^{14}$.`], r`$\approx5{,}8\times10^8$ N (desprezível diante da gravidade)`),
      ex(r`Por que as caudas dos cometas apontam para longe do Sol?`, r`Pressão de radiação e vento solar.`, [r`A luz e o vento solar empurram poeira e gás para fora.`], r`A radiação e o vento solar empurram o material para longe do Sol`),
    ],
    [
      ex(r`Partícula de poeira esférica e absorvedora de densidade $2000$ kg/m³ perto do Sol. Que raio faz a pressão de radiação igualar a gravidade? ($L_\odot=3{,}8\times10^{26}$ W, $M_\odot=2\times10^{30}$ kg)`, r`As duas caem com $1/r^2$: $\frac{L}{4\pi r^2c}\pi a^2=\frac{GMm}{r^2}$.`, [r`$\frac{La^2}{4c}=GM\frac43\pi a^3\rho$: $a=\frac{3L}{16\pi cGM\rho}$.`, r`$a=\frac{3\cdot3{,}8\times10^{26}}{16\pi\cdot3\times10^8\cdot6{,}67\times10^{-11}\cdot2\times10^{30}\cdot2000}$.`], r`$a\approx0{,}3\,\mu$m (menores são expulsas)`),
      ex(r`Laser de $10$ mW num espelho de $1$ mg pendurado. Aceleração?`, r`$F=2P/c$.`, [r`$F=6{,}7\times10^{-11}$ N; $/10^{-6}$ kg.`], r`$\approx6{,}7\times10^{-5}$ m/s²`),
      ex(r`Pressão de radiação dentro de uma estrela onde $u=10^{12}$ J/m³ (radiação isotrópica: $P=u/3$).`, r`$u/3$.`, [r`$3{,}3\times10^{11}$.`], r`$\approx3{,}3\times10^{11}$ Pa`),
      ex(r`Mostre que, para uma superfície que absorve uma fração $a$ e reflete $1-a$, $P=\frac Ic(2-a)$.`, r`Some as contribuições.`, [r`$a\frac Ic+(1-a)\frac{2I}c$.`], r`$P=\frac Ic(2-a)$`),
      ex(r`Pinça óptica: laser de $100$ mW atua numa célula. Força máxima de ordem?`, r`$P/c$.`, [r`$\frac{0{,}1}{3\times10^8}$.`], r`$\sim3\times10^{-10}$ N ($0{,}3$ nN)`),
    ],
    [
      ex(r`Lanterna de $1$ W apontada para trás num astronauta de $100$ kg. Velocidade após uma hora?`, r`Foguete de fótons: $F=P/c$.`, [r`$a=\frac{3{,}3\times10^{-9}}{100}$; $v=at$.`], r`$\approx1{,}2\times10^{-7}$ m/s`),
      ex(r`Por que o momento da luz é $U/c$? Use $E^2=(pc)^2+(mc^2)^2$.`, r`Massa zero.`, [r`Com $m=0$, $E=pc$.`], r`$p=E/c$ para partículas sem massa`),
      ex(r`O radiômetro de Crookes gira com o lado escuro afastando-se da luz. Isso contradiz a pressão de radiação (que empurraria mais o lado claro)?`, r`Efeitos térmicos no gás residual.`, [r`O giro observado vem do aquecimento do gás perto do lado escuro, muito maior que a pressão de radiação.`], r`Não; o efeito dominante é térmico, não a pressão da luz`),
      ex(r`Força sobre uma vela solar refletora inclinada de $\theta$ em relação ao Sol: componente ao longo da linha Sol-vela.`, r`$F=\frac{2IA}{c}\cos^2\theta$ normal à vela.`, [r`Componente radial: $\frac{2IA}c\cos^3\theta$.`], r`$\frac{2IA}{c}\cos^3\theta$`),
      ex(r`Intensidade necessária para levitar uma placa refletora de $1$ g e $1$ cm² ($g=10$).`, r`$\frac{2I}cA=mg$.`, [r`$I=\frac{10^{-2}\cdot3\times10^8}{2\cdot10^{-4}}$.`], r`$1{,}5\times10^{10}$ W/m²`),
    ],
  ],
  moreTopics: [],
};

export const f4Polarizacao: Lesson = {
  slug: "polarizacao-da-luz",
  title: "Polarização da Luz",
  summary: "Luz polarizada, polarizadores, lei de Malus, polarização por reflexão (Brewster) e aplicações.",
  goals: [
    "Distinguir luz polarizada e não polarizada",
    "Aplicar a lei de Malus",
    "Calcular o ângulo de Brewster",
  ],
  sections: [
    {
      id: "polarizacao",
      title: "Luz polarizada, polarizadores e Lei de Malus",
      blocks: [
        {
          type: "text",
          text: r`Como ondas eletromagnéticas são transversais, o campo elétrico $\vec E$ oscila num plano perpendicular ao deslocamento da luz. A direção dessa oscilação define a **polarização** da onda. Na luz do Sol ou de uma lâmpada comum, trilhões de átomos emitem independentemente, então a direção de $\vec E$ muda ao acaso o tempo todo: dizemos que essa luz é **não polarizada**. Já quando $\vec E$ oscila sempre ao longo de uma única reta fixa, temos luz **linearmente polarizada**.`,
        },
        {
          type: "intuition",
          title: "A analogia da fenda na corda",
          text: r`Imagine balançar uma corda em todas as direções aleatórias (luz não polarizada) e fazê-la passar por uma cerca com fendas verticais (um polarizador). Só a componente vertical da vibração consegue atravessar — em média, exatamente **metade** da energia passa, e a corda sai vibrando só na vertical (polarizada). Se colocarmos uma segunda cerca inclinada de um ângulo $\theta$ em relação à primeira, apenas a projeção $\cos\theta$ da amplitude atravessa; como a intensidade depende do quadrado da amplitude, sobra $\cos^2\theta$ da intensidade.`,
        },
        {
          type: "formula",
          title: "Regra da metade e Lei de Malus",
          text: r`$$\text{Luz não polarizada no 1º polarizador: }I_1=\frac{I_0}{2}\qquad\qquad \text{Luz polarizada (Lei de Malus): }I=I_{\mathrm{inc}}\cos^2\theta$$ onde $I_{\mathrm{inc}}$ é a intensidade da luz **já polarizada** que incide no filtro e $\theta$ é o ângulo entre a polarização dessa luz (ou o eixo do polarizador anterior) e o eixo de transmissão do polarizador atual.`,
        },
        {
          type: "warning",
          text: r`Duas armadilhas clássicas em sequência de polarizadores: nunca use $\cos^2\theta$ no primeiro filtro quando a luz que entra ainda é **não polarizada** (use $I_0/2$!). E sempre meça $\theta$ em relação ao polarizador **imediatamente anterior**, porque cada polarizador gira a polarização da luz que sai dele para alinhá-la com o seu próprio eixo.`,
        },
        {
          type: "recipe",
          title: "Como resolver sequências de 2 ou mais polarizadores",
          steps: [
            r`Identifique se a luz inicial é **não polarizada** (divide por $2$ no 1º filtro) ou **já polarizada** (já aplica $\cos^2\theta_1$ logo no 1º filtro).`,
            r`A luz que sai de qualquer filtro sai sempre **polarizada ao longo do eixo desse filtro**.`,
            r`Para cada filtro seguinte, multiplique a intensidade anterior por $\cos^2(\Delta\theta)$, sendo $\Delta\theta$ o ângulo entre o filtro que a luz acabou de deixar e o próximo filtro.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Luz não polarizada através de dois polarizadores",
          open: true,
          statement: r`Luz não polarizada com intensidade $I_0 = 100\text{ W/m}^2$ atravessa dois polarizadores ideais cujos eixos formam um ângulo de $60^\circ$ entre si. Qual é a intensidade final transmitida?`,
          understand: r`A luz entra não polarizada no 1º filtro, então primeiro cai pela metade e sai polarizada na direção desse filtro. Depois, ao passar pelo 2º filtro (inclinado de $60^\circ$), aplicamos a Lei de Malus.`,
          steps: [
            r`**Passagem pelo 1º polarizador (luz não polarizada):** $$I_1 = \frac{I_0}{2} = \frac{100}{2} = 50\ \text{W/m}^2.$$ Agora a luz está polarizada ao longo do eixo do 1º filtro.`,
            r`**Passagem pelo 2º polarizador ($\theta=60^\circ$):** usando $\cos 60^\circ = 0{,}5$, aplicamos a Lei de Malus sobre $I_1$: $$I_2 = I_1\cos^2 60^\circ = 50\cdot (0{,}5)^2 = 50\cdot 0{,}25 = 12{,}5\ \text{W/m}^2.$$`,
          ],
          answer: r`$12{,}5\text{ W/m}^2$`,
          pitfalls: [
            r`Esquecer a divisão inicial por $2$ e calcular $100\cos^2 60^\circ = 25\text{ W/m}^2$.`,
          ],
          takeaway: r`Não polarizada $\to$ divide por $2$ primeiro; já polarizada $\to$ multiplica por $\cos^2\theta$.`,
        },
        {
          type: "checkpoint",
          question: r`Dois polarizadores estão cruzados a $90^\circ$, bloqueando 100% da luz. Se você inserir um **terceiro** polarizador no meio deles, com eixo a $45^\circ$ de ambos, o que acontece na saída?`,
          options: [
            {
              label: r`Continua tudo escuro, pois os filtros extremos ainda estão a $90^\circ$`,
              feedback: r`Surpreendentemente, não! O filtro do meio "reseta" a polarização da luz para $45^\circ$, permitindo que ela tenha uma componente paralela ao último filtro.`,
            },
            {
              label: r`Passa luz! A fração que atravessa os dois últimos filtros é $\cos^2 45^\circ\cdot\cos^2 45^\circ = \frac{1}{4}$ da luz que saiu do primeiro`,
              correct: true,
              feedback: r`Exato! O 1º deixa passar $I_0/2$; o do meio (a $45^\circ$) deixa passar metade disso ($I_0/4$) e gira a polarização para $45^\circ$; o último (também a $45^\circ$ do meio) deixa passar mais metade, resultando em $I_0/8$.`,
            },
            {
              label: r`Passa metade da luz incidente ($I_0/2$)`,
              feedback: r`Passa luz, mas cada etapa a $45^\circ$ reduz a intensidade por $\cos^2 45^\circ = 1/2$, então não sobra metade — sobra $I_0/8$ (ou $1/4$ após o primeiro filtro).`,
            },
          ],
        },
      ],
    },
    {
      id: "brewster",
      title: "Polarização por reflexão e ângulo de Brewster",
      blocks: [
        {
          type: "text",
          text: r`Você não precisa de um filtro para polarizar a luz: a própria reflexão numa superfície transparente (como vidro ou água) polariza parcialmente o feixe refletido. Existe inclusive um ângulo especial de incidência — o **ângulo de Brewster** $\theta_B$ — em que a luz refletida sai **100% polarizada** paralelamente à superfície.`,
        },
        {
          type: "formula",
          title: "Ângulo de Brewster",
          text: r`$$\tan\theta_B=\frac{n_2}{n_1},\qquad \theta_B+\theta_r=90^\circ$$ onde $n_1$ é o índice do meio incidente, $n_2$ é o do meio refratante e $\theta_r$ é o ângulo do raio refratado. Em $\theta_B$, os raios refletido e refratado ficam perpendiculares entre si.`,
        },
        {
          type: "intuition",
          title: "Por que óculos polarizados cortam reflexos?",
          text: r`Quando a luz do Sol bate no asfalto ou na superfície de um lago em ângulos rasantes próximos a $\theta_B$, o reflexo ofuscante volta fortemente polarizado na **horizontal** (paralelo ao chão). Lentes polarizadas têm eixo de transmissão **vertical**: elas deixam passar a luz da paisagem normalmente, mas bloqueiam quase todo o reflexo horizontal incômodo!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Ângulo de Brewster e refração ar-vidro",
          open: true,
          statement: r`Luz não polarizada no ar ($n_1=1{,}00$) incide sobre uma placa de vidro ($n_2=1{,}50$) exatamente no ângulo de Brewster $\theta_B$. Calcule $\theta_B$ e o ângulo de refração $\theta_r$ dentro do vidro.`,
          understand: r`Aplicamos $\tan\theta_B = n_2/n_1$ para achar o ângulo de incidência em que a reflexão sai totalmente polarizada. Em seguida, em vez de precisar da lei de Snell, podemos usar a propriedade geométrica de que $\theta_B + \theta_r = 90^\circ$.`,
          steps: [
            r`**Calcule o ângulo de Brewster:** $$\tan\theta_B=\frac{n_2}{n_1}=\frac{1{,}50}{1{,}00}=1{,}50 \implies \theta_B=\arctan(1{,}50)\approx 56{,}3^\circ.$$`,
            r`**Calcule o ângulo de refração:** como o raio refletido e o refratado fazem $90^\circ$ entre si (e o ângulo de reflexão é igual a $\theta_B$), temos: $$\theta_r = 90^\circ - \theta_B \approx 90^\circ - 56{,}3^\circ = 33{,}7^\circ.$$`,
          ],
          answer: r`$\theta_B\approx 56{,}3^\circ$ e $\theta_r\approx 33{,}7^\circ$`,
          takeaway: r`A relação $\theta_B + \theta_r = 90^\circ$ vem direto da lei de Snell: $\sin\theta_B = n\sin(90^\circ-\theta_B) = n\cos\theta_B \implies \tan\theta_B = n$.`,
        },
        {
          type: "checkpoint",
          question: r`Se um feixe no ar incide sobre água ($n=1{,}33$) no ângulo de Brewster ($\theta_B\approx 53{,}1^\circ$), qual é o ângulo entre o raio refletido e o raio refratado?`,
          options: [
            {
              label: r`$53{,}1^\circ$`,
              feedback: r`$53{,}1^\circ$ é o ângulo do raio refletido com a normal, não o ângulo entre o raio refletido e o refratado.`,
            },
            {
              label: r`$90^\circ$`,
              correct: true,
              feedback: r`Isso mesmo! No ângulo de Brewster, os raios refletido e refratado são sempre perpendiculares ($90^\circ$), pois os dipolos oscilantes no meio não irradiam ao longo da própria direção de vibração.`,
            },
            {
              label: r`$36{,}9^\circ$`,
              feedback: r`$36{,}9^\circ$ é o ângulo de refração $\theta_r$ medido até a normal ($90^\circ - 53{,}1^\circ$). O ângulo entre o refletido e o refratado é $180^\circ - 53{,}1^\circ - 36{,}9^\circ = 90^\circ$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Luz não polarizada de $80$ W/m² num polarizador. Intensidade?`, r`Metade.`, [r`$40$.`], r`$40$ W/m²`),
      ex(r`Luz polarizada atravessa um polarizador a $90°$. Intensidade?`, r`$\cos90°$.`, [r`Zero.`], r`Zero`),
      ex(r`Luz polarizada a $0°$ do eixo.`, r`$\cos0°$.`, [r`Total.`], r`Passa toda`),
      ex(r`O que define a direção de polarização?`, r`Qual campo?`, [r`O campo elétrico.`], r`A direção de $\vec E$`),
      ex(r`Ondas sonoras no ar podem ser polarizadas?`, r`Longitudinais.`, [r`Não: só ondas transversais.`], r`Não`),
    ],
    [
      ex(r`Polarizada de $40$ W/m² a $30°$ do eixo.`, r`$\cos^230°=0{,}75$.`, [r`$30$.`], r`$30$ W/m²`),
      ex(r`Ângulo de Brewster ar-vidro ($n=1{,}5$).`, r`$\arctan1{,}5$.`, [r`$56{,}3°$.`], r`$\approx56{,}3°$`),
      ex(r`Ângulo de Brewster ar-água ($n=1{,}33$).`, r`$\arctan1{,}33$.`, [r`$53{,}1°$.`], r`$\approx53°$`),
      ex(r`Que ângulo entre dois polarizadores reduz luz não polarizada a $\frac18$?`, r`$\frac12\cos^2\theta=\frac18$.`, [r`$\cos^2\theta=\frac14$.`], r`$60°$`),
      ex(r`Por que óculos polarizados reduzem o reflexo do asfalto e da água?`, r`Polarização por reflexão.`, [r`O reflexo é parcialmente polarizado na horizontal; as lentes barram essa direção.`], r`Bloqueiam a luz refletida, polarizada na horizontal`),
    ],
    [
      ex(r`Dois polarizadores cruzados ($90°$) com um terceiro a $45°$ entre eles. Luz não polarizada $I_0$. Intensidade final?`, r`Três etapas.`, [r`$\frac{I_0}2\cdot\frac12\cdot\frac12$.`], r`$I_0/8$`),
      ex(r`Mesmo caso com o do meio a $30°$ do primeiro.`, r`$\cos^230°\cos^260°$.`, [r`$\frac12\cdot0{,}75\cdot0{,}25$.`], r`$\approx0{,}094I_0$`),
      ex(r`Mistura de luz polarizada ($I_p$) e não polarizada ($I_n$) num polarizador girando: máxima $5$ e mínima $1$ W/m². Ache $I_p$ e $I_n$.`, r`$I_{max}=I_p+\frac{I_n}{2}$; $I_{min}=\frac{I_n}2$.`, [r`$I_n=2$; $I_p=4$.`], r`$I_p=4$ e $I_n=2$ W/m²`),
      ex(r`No ângulo de Brewster ar-vidro ($n=1{,}5$), qual o ângulo de refração?`, r`Soma $90°$.`, [r`$90-56{,}3$.`], r`$\approx33{,}7°$`),
      ex(r`Por que o céu é parcialmente polarizado, mais a $90°$ do Sol?`, r`Espalhamento por moléculas.`, [r`O espalhamento faz as cargas oscilarem perpendicular ao feixe; olhando a $90°$, só se vê uma direção de oscilação.`], r`O espalhamento a $90°$ seleciona uma única polarização`),
    ],
    [
      ex(r`$N$ polarizadores igualmente espaçados giram a polarização em $90°$. Intensidade transmitida (luz polarizada no início) para $N$ grande?`, r`$\left[\cos^2\frac{\pi}{2N}\right]^N$.`, [r`$\cos^2x\approx1-x^2$; $(1-\frac{\pi^2}{4N^2})^N\to1$.`], r`Tende a $100\%$`),
      ex(r`Calcule para $N=10$.`, r`$\cos^2(9°)$.`, [r`$\cos^29°=0{,}9755$; $0{,}9755^{10}$.`], r`$\approx78\%$`),
      ex(r`Lâmina de quarto de onda: o que faz com luz linear a $45°$ dos eixos?`, r`Defasagem de $\pi/2$ entre as componentes.`, [r`As duas componentes iguais ficam defasadas de $90°$.`], r`Transforma em luz circularmente polarizada`),
      ex(r`Telas de LCD: como usam polarização?`, r`Cristal líquido gira a polarização.`, [r`Entre dois polarizadores cruzados, o cristal gira a luz e ela passa; com tensão, ele para de girar e o pixel escurece.`], r`O cristal líquido controla a rotação da polarização entre polarizadores`),
      ex(r`Birrefringência: por que um cristal de calcita mostra imagem dupla?`, r`Dois índices.`, [r`Cada polarização tem um índice diferente e refrata com ângulo diferente.`], r`As duas polarizações refratam com índices diferentes`),
    ],
  ],
  moreTopics: [],
};

export const f4RefracaoReflexao: Lesson = {
  slug: "refracao-e-reflexao",
  title: "Refração e Reflexão",
  summary: "Leis da reflexão e da refração, índice de refração, reflexão interna total e dispersão.",
  goals: [
    "Aplicar as leis da reflexão e de Snell",
    "Calcular o ângulo crítico",
    "Explicar a dispersão e o arco-íris",
  ],
  sections: [
    {
      id: "snell",
      title: "Leis da reflexão e da refração (Lei de Snell)",
      blocks: [
        {
          type: "text",
          text: r`Quando um feixe de luz encontra a superfície de separação entre dois meios transparentes (como ar e água), parte da energia volta para o primeiro meio (**reflexão**) e parte atravessa mudando de velocidade e inclinação (**refração**). O parâmetro que mede o quanto um meio "freia" a luz é o **índice de refração** $n$.`,
        },
        {
          type: "intuition",
          title: "O salva-vidas na praia (Princípio de Fermat)",
          text: r`Imagine um salva-vidas correndo na areia (meio rápido, $n$ menor) para socorrer alguém na água (meio lento, $n$ maior). Para chegar no **menor tempo possível**, não vale ir em linha reta: compensa correr um trecho maior na areia e entrar na água num ângulo mais fechado em relação à perpendicular. A luz obedece exatamente a esse princípio — por isso, ao entrar em um meio de $n$ maior, o raio **se aproxima da normal**.`,
        },
        {
          type: "formula",
          title: "Índice de refração, reflexão e Lei de Snell",
          text: r`$$n=\frac{c}{v},\qquad \theta_r=\theta_i,\qquad n_1\sin\theta_1=n_2\sin\theta_2,\qquad \lambda_n=\frac{\lambda}{n}$$ Valores típicos: ar $\approx 1{,}00$, água $1{,}33$, vidro comum $\approx 1{,}50$, diamante $2{,}42$.`,
        },
        {
          type: "warning",
          text: r`Dois cuidados essenciais na Lei de Snell: primeiro, os ângulos $\theta_1$ e $\theta_2$ são **sempre medidos em relação à reta normal** (perpendicular à superfície), nunca em relação à própria superfície! Segundo, quando a luz muda de meio, a **frequência $f$ não muda** (quem dita $f$ é a fonte); o que muda na mesma proporção que a velocidade $v=c/n$ é o comprimento de onda $\lambda_n=\lambda/n$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Luz passando do ar para a água",
          open: true,
          statement: r`Um raio de luz de comprimento de onda $\lambda = 600\text{ nm}$ no ar ($n_1=1{,}00$) incide sobre a superfície de uma piscina ($n_2=1{,}33$) formando $45^\circ$ com a normal. Calcule o ângulo de refração $\theta_2$, a velocidade da luz na água e o novo comprimento de onda $\lambda_{\text{água}}$.`,
          understand: r`Aplicamos $n_1\sin\theta_1 = n_2\sin\theta_2$ para achar $\theta_2$. Depois usamos $v = c/n_2$ e $\lambda_{\text{água}} = \lambda/n_2$ porque a frequência permanece constante.`,
          steps: [
            r`**Aplique a Lei de Snell:** $$1{,}00\cdot\sin 45^\circ = 1{,}33\cdot\sin\theta_2 \implies \sin\theta_2=\frac{\sin 45^\circ}{1{,}33}\approx\frac{0{,}7071}{1{,}33}\approx 0{,}5317.$$`,
            r`**Calcule $\theta_2$ com o arco-seno:** $$\theta_2=\arcsin(0{,}5317)\approx 32{,}1^\circ.$$ Como previsto, $\theta_2 < 45^\circ$ (aproximou da normal).`,
            r`**Calcule a velocidade e o comprimento de onda na água:** $$v=\frac{c}{1{,}33}\approx \frac{3{,}0\times10^8}{1{,}33}\approx 2{,}26\times10^8\ \text{m/s},\qquad \lambda_{\text{água}}=\frac{600\ \text{nm}}{1{,}33}\approx 451\ \text{nm}.$$`,
          ],
          answer: r`$\theta_2\approx 32{,}1^\circ$, $v\approx 2{,}26\times10^8\text{ m/s}$ e $\lambda_{\text{água}}\approx 451\text{ nm}$`,
          pitfalls: [
            r`Usar o ângulo com a superfície da água caso o enunciado dê "ângulo rasante" — sempre faça $90^\circ - \text{ângulo com a superfície}$ antes de jogar em Snell.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Quando a luz amarela passa do ar ($n=1{,}00$) para o vidro ($n=1{,}50$), quais grandezas diminuem?`,
          options: [
            {
              label: r`Velocidade, comprimento de onda e frequência`,
              feedback: r`A frequência $f$ é fixada pelo emissor e pelas condições de continuidade na fronteira: ela **não muda** quando a luz troca de meio!`,
            },
            {
              label: r`Apenas a velocidade e o comprimento de onda; a frequência permanece constante`,
              correct: true,
              feedback: r`Exato! Como $v = c/n$ e $v = \lambda_n f$ com $f$ constante, tanto $v$ quanto $\lambda_n$ caem pelo fator $n=1{,}50$.`,
            },
            {
              label: r`Apenas a velocidade; o comprimento de onda aumenta`,
              feedback: r`Se $f$ fica constante e $v = \lambda_n f$ diminui no vidro, então $\lambda_n = v/f$ obrigatoriamente diminui também.`,
            },
          ],
        },
      ],
    },
    {
      id: "reflexao-total-dispersao",
      title: "Reflexão interna total e dispersão da luz",
      blocks: [
        {
          type: "text",
          text: r`Quando a luz tenta sair de um meio mais refringente ($n_1$) para um menos refringente ($n_2 < n_1$), ela **se afasta da normal** ($\theta_2 > \theta_1$). Se você for aumentando $\theta_1$, chega um momento em que o raio refratado alcança $\theta_2 = 90^\circ$ (sai raspando a superfície). Para qualquer ângulo acima desse limite, não há mais raio refratado: **100% da luz sofre reflexão interna total**.`,
        },
        {
          type: "formula",
          title: "Ângulo crítico (limite)",
          text: r`$$\sin\theta_c=\frac{n_2}{n_1}\qquad (n_1>n_2)$$ Se $\theta_1 > \theta_c$, ocorre reflexão interna total. É esse fenômeno que mantém sinais de internet presos dentro das **fibras ópticas** mesmo quando o cabo faz curvas.`,
        },
        {
          type: "compare",
          title: "Quando pode ocorrer reflexão interna total?",
          left: {
            label: "Do maior n para o menor n (n1 > n2)",
            tone: "good",
            items: [
              r`Ex.: vidro $\to$ ar, água $\to$ ar, núcleo da fibra $\to$ casca.`,
              r`O raio refratado se afasta da normal e pode bater em $90^\circ$.`,
              r`Para $\theta_1 > \theta_c$, há **100% de reflexão**.`,
            ],
          },
          right: {
            label: "Do menor n para o maior n (n1 < n2)",
            tone: "bad",
            items: [
              r`Ex.: ar $\to$ água, ar $\to$ vidro.`,
              r`O raio se aproxima da normal ($\theta_2 < \theta_1$), logo nunca atinge $90^\circ$.`,
              r`**Nunca** ocorre reflexão interna total!`,
            ],
          },
        },
        {
          type: "text",
          text: r`**Dispersão e arco-íris:** em materiais reais como vidro e água, o índice de refração $n$ varia ligeiramente com o comprimento de onda $\lambda$: cores de menor $\lambda$ (violeta/azul) enxergam um $n$ um pouco maior e desviam **mais** do que o vermelho. É por isso que um prisma decompõe a luz branca em um espectro contínuo e gotas de chuva formam o arco-íris (combinando refração, dispersão e reflexão interna).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Ângulo crítico em uma fibra óptica",
          open: true,
          statement: r`Uma fibra óptica possui núcleo de vidro com $n_1 = 1{,}50$ envolvido por uma casca com $n_2 = 1{,}46$. Qual é o ângulo crítico $\theta_c$ na interface núcleo-casca?`,
          understand: r`Como a luz viaja dentro do núcleo ($n_1=1{,}50$) e tenta escapar para a casca ($n_2=1{,}46 < n_1$), existe ângulo crítico dado por $\sin\theta_c = n_2/n_1$.`,
          steps: [
            r`**Verifique a condição $n_1 > n_2$:** $1{,}50 > 1{,}46$ — então a reflexão interna total é possível.`,
            r`**Aplique a fórmula do ângulo crítico:** $$\sin\theta_c = \frac{n_2}{n_1} = \frac{1{,}46}{1{,}50} \approx 0{,}9733.$$`,
            r`**Calcule $\theta_c$:** $$\theta_c = \arcsin(0{,}9733)\approx 76{,}7^\circ.$$`,
          ],
          answer: r`$\theta_c\approx 76{,}7^\circ$ (medido em relação à normal da parede da fibra)`,
          takeaway: r`Quanto mais próximo de $90^\circ$ o raio incide na parede da fibra (isto é, mais paralelo ao eixo do cabo), mais facilmente ele fica acima de $\theta_c$ e permanece guiado.`,
        },
        {
          type: "checkpoint",
          question: r`Qual das situações abaixo pode produzir reflexão interna total?`,
          options: [
            {
              label: r`Luz viajando no ar tentando entrar em uma piscina`,
              feedback: r`Aqui $n_1=1{,}00 < n_2=1{,}33$: a luz se aproxima da normal ao entrar na água, então sempre consegue refratar.`,
            },
            {
              label: r`Luz viajando dentro da água tentando sair para o ar`,
              correct: true,
              feedback: r`Correto! Como $n_{\text{água}}=1{,}33 > n_{\text{ar}}=1{,}00$, para ângulos de incidência acima de $\theta_c=\arcsin(1/1{,}33)\approx 48{,}8^\circ$, toda a luz reflete de volta para dentro da água.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Raio a $30°$ num espelho. Ângulo de reflexão?`, r`Igual.`, [r`$30°$.`], r`$30°$`),
      ex(r`Velocidade da luz no vidro ($n=1{,}5$).`, r`$c/n$.`, [r`$2\times10^8$.`], r`$2\times10^8$ m/s`),
      ex(r`Luz entrando na água: aproxima ou afasta da normal?`, r`$n$ maior.`, [r`Aproxima.`], r`Aproxima`),
      ex(r`Ângulo crítico vidro-ar ($n=1{,}5$).`, r`$\arcsin\frac1{1{,}5}$.`, [r`$41{,}8°$.`], r`$\approx41{,}8°$`),
      ex(r`A frequência da luz muda ao entrar na água?`, r`Fixada pela fonte.`, [r`Não.`], r`Não`),
    ],
    [
      ex(r`Ar para vidro ($1{,}5$) a $60°$. Ângulo de refração?`, r`$\sin\theta_2=\frac{0{,}866}{1{,}5}$.`, [r`$0{,}577$.`], r`$\approx35{,}3°$`),
      ex(r`Luz de $600$ nm no ar. Comprimento de onda na água?`, r`$\lambda/n$.`, [r`$\frac{600}{1{,}33}$.`], r`$\approx451$ nm`),
      ex(r`Ângulo crítico diamante-ar ($2{,}42$).`, r`$\arcsin\frac1{2{,}42}$.`, [r`$24{,}4°$.`], r`$\approx24{,}4°$ (por isso brilha tanto)`),
      ex(r`Piscina de $2$ m de profundidade vista de cima. Profundidade aparente?`, r`$\frac{h}{n}$ (incidência quase normal).`, [r`$\frac{2}{1{,}33}$.`], r`$\approx1{,}5$ m`),
      ex(r`Por que uma colher na água parece quebrada?`, r`Refração na superfície.`, [r`A luz da parte submersa refrata ao sair, e a imagem parece mais alta.`], r`Pela refração da luz ao sair da água`),
    ],
    [
      ex(r`Fibra óptica com núcleo $n_1=1{,}50$ e casca $n_2=1{,}46$. Ângulo crítico?`, r`$\arcsin\frac{1{,}46}{1{,}50}$.`, [r`$\arcsin0{,}973$.`], r`$\approx76{,}7°$`),
      ex(r`Abertura numérica dessa fibra: $\sin\theta_{max}=\sqrt{n_1^2-n_2^2}$.`, r`Substitua.`, [r`$\sqrt{2{,}25-2{,}1316}=\sqrt{0{,}1184}$.`], r`$\approx0{,}344$ (aceita até $\approx20°$)`),
      ex(r`Placa de vidro de faces paralelas ($e=1$ cm, $n=1{,}5$) com raio a $45°$. Desvio lateral?`, r`$d=e\frac{\sin(\theta_1-\theta_2)}{\cos\theta_2}$.`, [r`$\theta_2=28{,}1°$; $\frac{\sin16{,}9°}{\cos28{,}1°}=\frac{0{,}291}{0{,}882}$.`], r`$\approx3{,}3$ mm`),
      ex(r`Prisma de $60°$ com $n=1{,}5$: desvio mínimo.`, r`$n=\frac{\sin\frac{A+\delta}{2}}{\sin\frac A2}$.`, [r`$\sin\frac{60+\delta}2=0{,}75$; $\frac{60+\delta}2=48{,}6°$.`], r`$\delta_{min}\approx37{,}2°$`),
      ex(r`Peixe a $1$ m de profundidade olha para cima. Raio do círculo por onde vê o céu?`, r`Ângulo crítico água-ar $48{,}8°$.`, [r`$r=h\tan48{,}8°=1{,}14$.`], r`$\approx1{,}14$ m (janela de Snell)`),
    ],
    [
      ex(r`Mostre a lei de Snell pelo princípio de Fermat (tempo mínimo).`, r`$t=\frac{\sqrt{a^2+x^2}}{v_1}+\frac{\sqrt{b^2+(d-x)^2}}{v_2}$.`, [r`$\frac{dt}{dx}=0$: $\frac{\sin\theta_1}{v_1}=\frac{\sin\theta_2}{v_2}$.`], r`$n_1\sin\theta_1=n_2\sin\theta_2$`),
      ex(r`Por que o arco-íris primário aparece a cerca de $42°$ do ponto antissolar?`, r`Ângulo de desvio mínimo numa gota com uma reflexão interna.`, [r`Há um ângulo em que muitos raios saem concentrados (desvio estacionário), $\approx138°$ de desvio, isto é, $42°$.`], r`Concentração de raios no desvio mínimo da gota`),
      ex(r`Por que o vermelho fica por fora no arco-íris primário?`, r`Dispersão.`, [r`O vermelho tem $n$ menor e sai a ângulo maior ($42{,}3°$) que o violeta ($40{,}6°$).`], r`O vermelho tem índice menor e sai a ângulo maior`),
      ex(r`Miragem na estrada em dia quente: explique.`, r`$n$ do ar varia com a temperatura.`, [r`Perto do asfalto o ar é mais quente e tem $n$ menor; a luz do céu curva para cima e parece vir do chão (como reflexo de água).`], r`Refração gradual no ar mais quente perto do chão`),
      ex(r`Refletância normal ar-vidro: $R=\left(\frac{n-1}{n+1}\right)^2$. Para $n=1{,}5$?`, r`Substitua.`, [r`$\left(\frac{0{,}5}{2{,}5}\right)^2$.`], r`$4\%$`),
    ],
  ],
  moreTopics: [],
};

export const f4EfeitosRefracao: Lesson = {
  slug: "efeitos-da-refracao-e-da-reflexao",
  title: "Efeitos da Refração e da Reflexão",
  summary: "Espelhos planos e esféricos, lentes delgadas, equação dos pontos conjugados, aumento e instrumentos ópticos.",
  goals: [
    "Formar imagens em espelhos e lentes",
    "Usar a equação de Gauss e o aumento",
    "Entender olho, lupa, microscópio e telescópio",
  ],
  sections: [
    {
      id: "imagens",
      title: "Espelhos, lentes e equação dos pontos conjugados",
      blocks: [
        {
          type: "text",
          text: r`Espelhos curvos e lentes delgadas desviam os raios de luz para fazer com que eles se cruzem — formando uma imagem. Mesmo havendo vários formatos (côncavo, convexo, convergente, divergente), todos os casos paraxiais (raios próximos do eixo) obedecem exatamente à mesma equação algébrica: a **equação dos pontos conjugados** (ou de Gauss).`,
        },
        {
          type: "intuition",
          title: "Imagem real vs. imagem virtual",
          text: r`Uma **imagem real** ($p'>0$) é formada pelo cruzamento efetivo dos raios de luz: se você colocar um papel ou sensor de câmera naquela posição, a imagem aparece projetada nele. Já uma **imagem virtual** ($p'<0$) ocorre quando os raios saem divergindo e o nosso cérebro apenas *prolonga* esses raios para trás — você vê a imagem olhando pelo espelho ou pela lente (como no espelho do banheiro ou numa lupa), mas não dá para projetá-la numa tela.`,
        },
        {
          type: "formula",
          title: "Equação dos pontos conjugados e aumento linear",
          text: r`$$\frac{1}{f}=\frac{1}{p}+\frac{1}{p'},\qquad m=-\frac{p'}{p}=\frac{y'}{y},\qquad f_{\text{espelho}}=\frac{R}{2}$$ onde $p$ é a distância do objeto, $p'$ é a distância da imagem, $f$ é a distância focal, $m$ é o aumento linear transversal e $R$ é o raio de curvatura do espelho.`,
        },
        {
          type: "formula",
          title: "Fabricantes de lentes e vergência (grau)",
          text: r`$$\frac{1}{f}=(n-1)\left(\frac{1}{R_1}-\frac{1}{R_2}\right),\qquad V=\frac{1}{f}\quad\text{(em dioptrias, com }f\text{ em metros)}$$`,
        },
        {
          type: "compare",
          title: "Convenção de sinais que resolve qualquer questão",
          left: {
            label: "Sinais positivos (+)",
            tone: "good",
            items: [
              r`$f > 0$: espelho **côncavo** ou lente **convergente**.`,
              r`$p > 0$: objeto real (sempre, nos casos simples).`,
              r`$p' > 0$: imagem **real** (projetável; em espelhos fica na frente, em lentes fica do outro lado).`,
              r`$m > 0$: imagem **direita** (de cabeça para cima).`,
            ],
          },
          right: {
            label: "Sinais negativos (-)",
            tone: "neutral",
            items: [
              r`$f < 0$: espelho **convexo** ou lente **divergente**.`,
              r`$p' < 0$: imagem **virtual** (atrás do espelho, ou do mesmo lado do objeto na lente).`,
              r`$m < 0$: imagem **invertida** (de cabeça para baixo).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Dois erros muito frequentes: esquecer o sinal de menos em $m=-p'/p$ (para objeto real $p>0$, toda imagem real $p'>0$ sai **invertida**, $m<0$, e toda virtual $p'<0$ sai **direita**, $m>0$!) e esquecer de converter $f$ para **metros** ao calcular a vergência $V=1/f$ em dioptrias.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Posição, tamanho e natureza da imagem",
          open: true,
          statement: r`Um objeto de $4\text{ cm}$ de altura é colocado a $p = 30\text{ cm}$ de uma lente convergente de distância focal $f = 10\text{ cm}$. Determine a posição $p'$, o aumento $m$ e as características da imagem.`,
          understand: r`Como a lente é convergente, $f = +10\text{ cm}$. Aplicamos a equação de Gauss para isolar $1/p'$, encontramos $p'$ e depois calculamos $m = -p'/p$.`,
          steps: [
            r`**Substitua $f$ e $p$ na equação de Gauss:** $$\frac{1}{10}=\frac{1}{30}+\frac{1}{p'}\implies \frac{1}{p'}=\frac{1}{10}-\frac{1}{30}.$$`,
            r`**Faça o MMC para achar $p'$:** $$\frac{1}{p'}=\frac{3-1}{30}=\frac{2}{30}=\frac{1}{15} \implies p'=+15\ \text{cm}.$$ Como $p'>0$, a imagem é **real** (forma-se $15\text{ cm}$ do outro lado da lente).`,
            r`**Calcule o aumento linear:** $$m=-\frac{p'}{p}=-\frac{15}{30}=-0{,}5.$$ O sinal negativo indica imagem **invertida**, e $|m|=0{,}5$ indica metade do tamanho ($y'=2\text{ cm}$).`,
          ],
          answer: r`Imagem real, invertida, a $15\text{ cm}$ após a lente, com metade do tamanho ($m=-0{,}5$)`,
          takeaway: r`Quando o objeto está além de $2f$ ($30 > 20\text{ cm}$), a lente convergente sempre forma uma imagem real, invertida e menor entre $f$ e $2f$.`,
        },
        {
          type: "checkpoint",
          question: r`Se você colocar um objeto bem perto de uma lente convergente — entre o centro da lente e o foco ($0 < p < f$) — como será a imagem formada?`,
          options: [
            {
              label: r`Real, invertida e menor`,
              feedback: r`Isso acontece quando o objeto está longe ($p > 2f$). Dentro do foco, $\frac{1}{p'}=\frac{1}{f}-\frac{1}{p} < 0$, então $p'$ fica negativo!`,
            },
            {
              label: r`Virtual, direita e ampliada (é exatamente assim que funciona uma lupa)`,
              correct: true,
              feedback: r`Perfeito! Como $p<f$, temos $\frac{1}{p}>\frac{1}{f}$, logo $\frac{1}{p'}=\frac{1}{f}-\frac{1}{p}<0 \implies p'<0$ (virtual) e $|p'|>p \implies m=-p'/p > 1$ (direita e maior).`,
            },
            {
              label: r`Não se forma imagem em lugar nenhum`,
              feedback: r`A imagem só vai para o infinito quando o objeto está exatamente *em cima* do foco ($p=f$). Para $p<f$, forma-se uma imagem virtual ampliada.`,
            },
          ],
        },
      ],
    },
    {
      id: "instrumentos-opticos",
      title: "Olho humano, correções visuais e instrumentos ópticos",
      blocks: [
        {
          type: "text",
          text: r`As mesmas leis de espelhos e lentes explicam desde o espelho plano do cotidiano até os defeitos de visão e os grandes instrumentos de observação da ciência.`,
        },
        {
          type: "list",
          items: [
            r`**Espelho plano ($f\to\infty$):** forma imagem sempre **virtual, direita, do mesmo tamanho** ($m=+1$) e simétrica atrás do espelho ($p'=-p$).`,
            r`**Miopia:** o olho converge demais e forma a imagem **antes** da retina; objetos distantes ficam borrados. Corrige-se com lente **divergente** ($f<0$, dioptrias negativas), que leva objetos no infinito ($p\to\infty$) para o ponto remoto do paciente.`,
            r`**Hipermetropia:** o olho converge de menos e a imagem se formaria **atrás** da retina para objetos próximos. Corrige-se com lente **convergente** ($f>0$, dioptrias positivas).`,
            r`**Lupa (lente de aumento):** objeto dentro da distância focal ($p<f$); o aumento angular máximo com a imagem no ponto próximo ($25\text{ cm}$) é $M = 1 + \frac{25\text{ cm}}{f}$.`,
            r`**Microscópio e telescópio:** combinam duas lentes convergentes (objetiva e ocular). No microscópio, o aumento total é o produto $M = m_{\text{ob}}\cdot M_{\text{oc}}$; no telescópio astronômico, $M = \frac{f_{\text{ob}}}{f_{\text{oc}}}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Receitando óculos para miopia",
          open: true,
          statement: r`Uma pessoa míope só consegue enxergar com nitidez objetos até o seu ponto remoto, a $50\text{ cm}$ de distância. Qual deve ser a vergência (em dioptrias) da lente corretiva para que ela veja objetos muito distantes ($p\to\infty$)?`,
          understand: r`A lente precisa pegar um objeto no infinito ($p\to\infty$) e formar uma imagem **virtual** bem na frente do olho, a $50\text{ cm}$ de distância ($p'=-50\text{ cm}=-0{,}50\text{ m}$), onde o olho consegue focar.`,
          steps: [
            r`**Converta a posição da imagem para metros com o sinal correto:** imagem virtual na frente do olho dá $p' = -0{,}50\text{ m}$.`,
            r`**Aplique a equação de Gauss com $1/p \to 0$:** $$\frac{1}{f}=\frac{1}{\infty}+\frac{1}{-0{,}50}=0 - 2{,}0 = -2{,}0\ \text{m}^{-1}.$$`,
            r`**Leia diretamente a vergência $V = 1/f$:** $$V = -2{,}0\ \text{di}\quad (\text{"2 graus negativos"}).$$`,
          ],
          answer: r`$V = -2{,}0\text{ di}$ (lente divergente com $f = -50\text{ cm}$)`,
          pitfalls: [
            r`Colocar $p' = +0{,}50\text{ m}$ por descuido e achar uma lente convergente para miopia.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual tipo de lente corrige a miopia, e por quê?`,
          options: [
            {
              label: r`Lente convergente, para puxar o foco ainda mais para frente`,
              feedback: r`No olho míope, a imagem já está se formando *antes* da retina — uma lente convergente pioraria o problema!`,
            },
            {
              label: r`Lente divergente, porque no olho míope os raios convergem antes da retina e precisam ser levemente abertos`,
              correct: true,
              feedback: r`Exato! A lente divergente ($V<0$) afasta os raios antes de entrarem no olho, empurrando o foco de volta para cima da retina.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Espelho côncavo de raio $40$ cm. Foco?`, r`$R/2$.`, [r`$20$.`], r`$20$ cm`),
      ex(r`Pessoa a $2$ m de um espelho plano. Distância até sua imagem?`, r`Atrás do espelho.`, [r`$2+2$.`], r`$4$ m`),
      ex(r`Lente de $f=0{,}5$ m. Vergência?`, r`$1/f$.`, [r`$2$.`], r`$2$ di`),
      ex(r`Míope usa lente convergente ou divergente?`, r`Imagem antes da retina.`, [r`Divergente.`], r`Divergente`),
      ex(r`Objeto no foco de uma lente convergente: onde se forma a imagem?`, r`$\frac1{p'}=0$.`, [r`No infinito.`], r`No infinito (raios saem paralelos)`),
    ],
    [
      ex(r`Objeto a $15$ cm de um espelho côncavo de $f=10$ cm. Imagem?`, r`$\frac1{p'}=\frac1{10}-\frac1{15}$.`, [r`$p'=30$ cm; $m=-2$.`], r`Real, a $30$ cm, invertida e duas vezes maior`),
      ex(r`Objeto a $5$ cm da mesma lente ($f=10$ cm). Imagem?`, r`Dentro do foco.`, [r`$\frac1{p'}=\frac1{10}-\frac15=-\frac1{10}$; $m=2$.`], r`Virtual, a $10$ cm do mesmo lado, direita e duas vezes maior`),
      ex(r`Espelho convexo de $f=-20$ cm com objeto a $20$ cm. Imagem?`, r`$\frac1{p'}=-\frac1{20}-\frac1{20}$.`, [r`$p'=-10$; $m=0{,}5$.`], r`Virtual, a $10$ cm atrás, direita e com metade do tamanho`),
      ex(r`Lente biconvexa de vidro ($n=1{,}5$) com raios de $20$ cm. Foco?`, r`$(n-1)\left(\frac1{20}+\frac1{20}\right)$.`, [r`$0{,}5\cdot0{,}1$.`], r`$20$ cm`),
      ex(r`Míope com ponto remoto a $50$ cm. Lente para ver longe?`, r`Imagem do infinito no ponto remoto.`, [r`$f=-50$ cm.`], r`$-2$ di`),
    ],
    [
      ex(r`Duas lentes finas juntas de $+5$ e $-2$ di. Vergência?`, r`Somam.`, [r`$3$.`], r`$+3$ di ($f\approx33$ cm)`),
      ex(r`Lupa de $f=5$ cm com imagem no ponto próximo ($25$ cm). Aumento angular?`, r`$M=1+\frac{25}{f}$.`, [r`$1+5$.`], r`$6\times$`),
      ex(r`Telescópio com objetiva de $1$ m e ocular de $2$ cm. Aumento?`, r`$\frac{f_{ob}}{f_{oc}}$.`, [r`$50$.`], r`$50\times$`),
      ex(r`Microscópio: objetiva com $m=-40$ e ocular de $10\times$. Aumento total?`, r`Produto.`, [r`$-400$.`], r`$400\times$ (invertido)`),
      ex(r`Duas lentes de $f=10$ cm separadas por $30$ cm; objeto a $15$ cm da primeira. Imagem final?`, r`Primeira imagem vira objeto da segunda.`, [r`1ª lente: $\frac1{p'}=\frac1{10}-\frac1{15}$, $p'=30$ cm, exatamente sobre a segunda lente ($m_1=-2$).`, r`Um objeto sobre uma lente fina tem imagem nela mesma, com aumento $1$.`], r`Na posição da segunda lente, com aumento total $-2$`),
    ],
    [
      ex(r`Mostre que, para uma lente, $m=-\frac{p'}{p}$ usando triângulos semelhantes.`, r`Raio que passa pelo centro óptico não desvia.`, [r`Os triângulos objeto-centro e imagem-centro são semelhantes: $\frac{y'}{y}=-\frac{p'}{p}$.`], r`$m=-p'/p$`),
      ex(r`Lente de vidro ($n=1{,}5$, $f=20$ cm no ar) mergulhada na água ($n=1{,}33$). Nova distância focal?`, r`$\frac1f\propto\frac{n_l}{n_m}-1$.`, [r`$\frac{f'}{f}=\frac{0{,}5}{1{,}5/1{,}33-1}=\frac{0{,}5}{0{,}128}$.`], r`$\approx78$ cm`),
      ex(r`Distância mínima entre objeto e imagem real numa lente de foco $f$.`, r`$D=p+p'$; minimize.`, [r`$p=p'=2f$.`], r`$4f$`),
      ex(r`Hipermetrope com ponto próximo a $1$ m quer ler a $25$ cm. Lente?`, r`Objeto a $25$ cm, imagem virtual a $100$ cm.`, [r`$\frac1f=\frac1{0{,}25}-\frac1{1}=3$.`], r`$+3$ di`),
      ex(r`Por que o céu visto por um telescópio aparece invertido, e por que isso não importa na astronomia?`, r`Imagem real da objetiva.`, [r`A objetiva forma uma imagem real invertida que a ocular amplia sem desinverter.`, r`No céu não há "para cima" privilegiado.`], r`A objetiva inverte a imagem; para estrelas isso é irrelevante`),
    ],
  ],
  moreTopics: [],
};

export const f4Interferencia: Lesson = {
  slug: "interferencia",
  title: "Interferência",
  summary: "Coerência, experimento de Young, posição das franjas e intensidade na interferência de duas fendas.",
  goals: [
    "Entender as condições para interferência",
    "Calcular posições de máximos e mínimos de Young",
    "Calcular a intensidade em função da diferença de fase",
  ],
  sections: [
    {
      id: "young",
      title: "Coerência e o experimento da fenda dupla de Young",
      blocks: [
        {
          type: "text",
          text: r`Se a luz fosse feita apenas de raios viajando em linha reta, iluminar duas fendas estreitas deveria produzir só duas listras claras na parede. Em 1801, Thomas Young fez o teste e viu algo completamente diferente: uma sequência alternada de **franjas claras e escuras** espalhadas pela tela — a prova definitiva de que a luz se comporta como **onda** e sofre **interferência**.`,
        },
        {
          type: "intuition",
          title: "Por que duas lanternas comuns não formam franjas?",
          text: r`Para que o padrão de interferência fique parado e visível, as duas ondas precisam ter a mesma frequência e uma diferença de fase **constante** ao longo do tempo — dizemos que as fontes são **coerentes**. Lâmpadas comuns emitem trilhões de pacotes independentes de luz cuja fase muda aleatoriamente a cada nanossegundo, apagando o padrão. Young resolveu isso iluminando **duas fendas com a mesma fonte**: como a luz nas duas fendas vem da mesma frente de onda, elas oscilam perfeitamente sincronizadas.`,
        },
        {
          type: "formula",
          title: "Posições de máximos e mínimos na fenda dupla",
          text: r`$$\text{máximos (claros): }d\sin\theta=m\lambda,\qquad \text{mínimos (escuros): }d\sin\theta=\left(m+\frac{1}{2}\right)\lambda\qquad (m=0,\pm1,\pm2\dots)$$ Para ângulos pequenos ($\sin\theta\approx\tan\theta=y/L$, com tela distante $L\gg d$): $$y_m\approx\frac{m\lambda L}{d},\qquad \Delta y=\frac{\lambda L}{d}$$ onde $d$ é a distância entre as fendas, $L$ é a distância até a tela e $\Delta y$ é o espaçamento entre duas franjas claras (ou escuras) vizinhas.`,
        },
        {
          type: "warning",
          text: r`A diferença de caminho geométrica entre os raios que saem das duas fendas é $\Delta r = d\sin\theta$. Fique atento a duas inversões comuns: se $d$ **diminui** (fendas mais próximas), o espaçamento $\Delta y=\lambda L/d$ **aumenta** (franjas mais abertas); e se você mergulhar o experimento na água ($n>1$), o comprimento de onda cai para $\lambda_n=\lambda/n$, então as franjas ficam **mais próximas**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Espaçamento entre franjas no experimento de Young",
          open: true,
          statement: r`Duas fendas separadas por $d = 0{,}20\text{ mm}$ são iluminadas por luz verde de $\lambda = 500\text{ nm}$. Uma tela é colocada a $L = 1{,}0\text{ m}$ de distância. Calcule o espaçamento $\Delta y$ entre franjas claras consecutivas e a posição do primeiro mínimo escuro.`,
          understand: r`Como $d$ é muito menor que $L$, vale a aproximação de ângulos pequenos ($\Delta y = \lambda L/d$). O primeiro mínimo fica exatamente na metade do caminho entre o máximo central ($m=0$) e o primeiro máximo lateral ($m=1$).`,
          steps: [
            r`**Converta todas as medidas para metros:** $d=0{,}20\text{ mm}=2{,}0\times10^{-4}\text{ m}$, $\lambda=500\text{ nm}=5{,}0\times10^{-7}\text{ m}$ e $L=1{,}0\text{ m}$.`,
            r`**Calcule o espaçamento $\Delta y$:** $$\Delta y=\frac{\lambda L}{d}=\frac{(5{,}0\times10^{-7}\ \text{m})\cdot(1{,}0\ \text{m})}{2{,}0\times10^{-4}\ \text{m}}=2{,}5\times10^{-3}\ \text{m}=2{,}5\ \text{mm}.$$`,
            r`**Ache o primeiro mínimo ($m=0$ na fórmula dos mínimos):** $$y_{\min,1}=\frac{(0+\frac{1}{2})\lambda L}{d}=\frac{1}{2}\Delta y = 1{,}25\ \text{mm}\ \text{do centro}.$$`,
          ],
          answer: r`Espaçamento $\Delta y = 2{,}5\text{ mm}$; primeiro mínimo a $1{,}25\text{ mm}$ do máximo central`,
          pitfalls: [
            r`Misturar milímetros, nanômetros e metros na mesma fração sem converter tudo para metros primeiro.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`No experimento de Young, o que acontece com o espaçamento $\Delta y$ entre as franjas se aproximarmos as duas fendas (reduzindo $d$ pela metade)?`,
          options: [
            {
              label: r`O espaçamento $\Delta y$ dobra`,
              correct: true,
              feedback: r`Isso! Como $\Delta y = \frac{\lambda L}{d}$ é inversamente proporcional a $d$, dividir $d$ por $2$ multiplica $\Delta y$ por $2$ — fendas mais juntas espalham mais o padrão.`,
            },
            {
              label: r`O espaçamento $\Delta y$ cai pela metade`,
              feedback: r`Cuidado: $d$ está no **denominador** de $\Delta y = \frac{\lambda L}{d}$, não no numerador.`,
            },
            {
              label: r`Não muda, pois só depende de $\lambda$`,
              feedback: r`A separação entre franjas depende de $\lambda$, de $L$ e de $d$. Alterar qualquer um dos três muda $\Delta y$.`,
            },
          ],
        },
      ],
    },
    {
      id: "intensidade-young",
      title: "Diferença de fase e distribuição de intensidade",
      blocks: [
        {
          type: "text",
          text: r`Até aqui achamos onde ficam os picos ($I_{\max}$) e os vales ($I=0$). Mas e nos pontos intermediários da tela? Podemos calcular a intensidade exata em qualquer ângulo $\theta$ somando os dois campos elétricos oscilantes com sua diferença de fase $\phi$.`,
        },
        {
          type: "formula",
          title: "Intensidade na fenda dupla",
          text: r`$$I=4I_0\cos^2\left(\frac{\phi}{2}\right),\qquad \phi=\frac{2\pi}{\lambda}\,d\sin\theta$$ onde $I_0$ é a intensidade produzida por **uma fenda sozinha** e $\phi$ é a diferença de fase (em radianos) entre as ondas que chegam das duas fendas.`,
        },
        {
          type: "intuition",
          title: "Por que o máximo vale 4I0 e não 2I0?",
          text: r`Se cada fenda manda $I_0$, por que no pico central aparece $4I_0$? Porque na interferência somamos primeiro as **amplitudes** dos campos ($E_0 + E_0 = 2E_0$) e só depois elevamos ao quadrado para achar a intensidade: $(2E_0)^2 = 4E_0^2 \Rightarrow 4I_0$! Isso não viola a conservação da energia: a energia média ao longo de todas as franjas é $\overline{\cos^2(\phi/2)}=\frac{1}{2}$, então $\bar I = 4I_0\cdot\frac{1}{2} = 2I_0$. A interferência só *empurra* energia dos escuros ($0$) para os claros ($4I_0$).`,
        },
        {
          type: "checkpoint",
          question: r`Num certo ponto da tela de Young, as duas ondas chegam com diferença de fase $\phi = \pi/2$ rad. Em termos do máximo central $I_{\max}=4I_0$, quanto vale a intensidade nesse ponto?`,
          options: [
            {
              label: r`Zero`,
              feedback: r`A intensidade só zera quando $\cos(\phi/2)=0$, isto é, $\phi = \pi, 3\pi, \dots$ (ondas em oposição de fase).`,
            },
            {
              label: r`$I_{\max}/2$ (isto é, $2I_0$)`,
              correct: true,
              feedback: r`Exato! Substituindo $\phi=\pi/2$, temos $\frac{\phi}{2}=\frac{\pi}{4}$ e $\cos^2(\pi/4)=\left(\frac{\sqrt 2}{2}\right)^2=\frac{1}{2}$, logo $I = I_{\max}\cdot\frac{1}{2} = 2I_0$.`,
            },
            {
              label: r`$I_{\max}/4$ (isto é, $I_0$)`,
              feedback: r`Cuidado com a metade do ângulo! Para $\phi = \pi/2$, o argumento do cosseno é $\phi/2 = \pi/4$, e $\cos^2(\pi/4) = 1/2$, dando $I_{\max}/2$ (e não $I_{\max}/4$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O que são fontes coerentes?`, r`Fase.`, [r`Mantêm diferença de fase constante.`], r`Fontes com diferença de fase constante`),
      ex(r`Young: $d=0{,}5$ mm, $L=2$ m, $\lambda=600$ nm. Espaçamento?`, r`$\frac{\lambda L}{d}$.`, [r`$\frac{1{,}2\times10^{-6}}{5\times10^{-4}}$.`], r`$2{,}4$ mm`),
      ex(r`O que acontece com as franjas se $d$ diminui?`, r`$\Delta y\propto1/d$.`, [r`Afastam-se.`], r`Ficam mais espaçadas`),
      ex(r`Diferença de caminho para o primeiro mínimo.`, r`$\frac\lambda2$.`, [r`Meio comprimento.`], r`$\lambda/2$`),
      ex(r`Intensidade no máximo central em função de $I_0$ de uma fenda.`, r`$4I_0$.`, [r`Amplitudes somam.`], r`$4I_0$`),
    ],
    [
      ex(r`Ângulo do segundo máximo com $d=0{,}1$ mm e $\lambda=500$ nm.`, r`$\sin\theta=\frac{2\lambda}d$.`, [r`$0{,}01$.`], r`$\approx0{,}57°$`),
      ex(r`Franjas de $3$ mm com $L=1{,}5$ m e $d=0{,}3$ mm. Comprimento de onda?`, r`$\lambda=\frac{\Delta yd}{L}$.`, [r`$\frac{3\times10^{-3}\cdot3\times10^{-4}}{1{,}5}$.`], r`$600$ nm`),
      ex(r`Intensidade onde $\phi=\pi/2$, se o máximo é $I_{max}$.`, r`$\cos^2\frac\pi4$.`, [r`$0{,}5$.`], r`$I_{max}/2$`),
      ex(r`O experimento é feito na água ($n=1{,}33$). O espaçamento...`, r`$\lambda$ menor.`, [r`$\lambda_n=\lambda/n$.`], r`Diminui pelo fator $1{,}33$`),
      ex(r`Por que duas lâmpadas comuns não produzem franjas?`, r`Coerência.`, [r`A fase de cada uma muda aleatoriamente muito rápido; o padrão se desfaz.`], r`Não são coerentes`),
    ],
    [
      ex(r`Uma lâmina fina ($n=1{,}5$) cobre uma fenda e o máximo central vai para onde estava o 5º máximo ($\lambda=600$ nm). Espessura?`, r`$(n-1)t=5\lambda$.`, [r`$t=\frac{3\times10^{-6}}{0{,}5}$.`], r`$6\,\mu$m`),
      ex(r`Quantos máximos no máximo com $d=2\,\mu$m e $\lambda=500$ nm?`, r`$m\le\frac d\lambda=4$.`, [r`$m=-4\ldots4$, mas $m=\pm4$ está a $90°$.`], r`$7$ (de $m=-3$ a $3$)`),
      ex(r`Luz branca no Young: como fica o padrão?`, r`Cada cor tem seu espaçamento.`, [r`Central branco; franjas coloridas, com o violeta mais perto do centro.`], r`Franja central branca e as outras coloridas`),
      ex(r`Duas antenas de rádio a $\lambda/2$, em fase. Em que direção não há sinal?`, r`Ao longo da linha das antenas.`, [r`Diferença de caminho $\lambda/2$ na direção da linha que as une.`], r`Na direção da linha que une as antenas`),
      ex(r`Interferômetro de Michelson: espelho móvel anda $0{,}1$ mm e passam $316$ franjas. Comprimento de onda?`, r`Cada franja: $\lambda/2$ de deslocamento.`, [r`$\lambda=\frac{2\cdot10^{-4}}{316}$.`], r`$\approx633$ nm`),
    ],
    [
      ex(r`Deduza $I=4I_0\cos^2\frac\phi2$ somando $E_0\sin\omega t$ e $E_0\sin(\omega t+\phi)$.`, r`Soma de senos.`, [r`Amplitude resultante $2E_0\cos\frac\phi2$; $I\propto E^2$.`], r`$I=4I_0\cos^2(\phi/2)$`),
      ex(r`Espelho de Lloyd: a fonte interfere com sua imagem no espelho. A franja junto ao espelho é clara ou escura?`, r`A reflexão inverte a fase.`, [r`Caminhos iguais, mas a refletida tem defasagem $\pi$.`], r`Escura`),
      ex(r`Coerência temporal: um laser com largura $\Delta f=1$ MHz tem comprimento de coerência de...`, r`$\ell_c=\frac{c}{\Delta f}$.`, [r`$\frac{3\times10^8}{10^6}$.`], r`$\approx300$ m`),
      ex(r`LIGO detecta ondas gravitacionais medindo mudanças de comprimento de $10^{-18}$ m em braços de $4$ km. Por que interferometria?`, r`Fase é sensível a frações de $\lambda$.`, [r`Uma variação de caminho muda a fase; com luz de muita potência e várias reflexões mede-se uma fração ínfima de $\lambda$.`], r`A interferência converte diferenças de caminho minúsculas em mudanças de intensidade`),
      ex(r`Young com elétrons: $d=1\,\mu$m, $\lambda=0{,}05$ nm (elétrons de $\sim600$ eV), $L=1$ m. Espaçamento?`, r`$\frac{\lambda L}{d}$.`, [r`$\frac{5\times10^{-11}}{10^{-6}}$.`], r`$50\,\mu$m (elétrons também interferem)`),
    ],
  ],
  moreTopics: [],
};

export const f4FilmesFinos: Lesson = {
  slug: "interferencia-em-filmes-finos",
  title: "Interferência em Filmes Finos",
  summary: "Mudança de fase na reflexão, cores de bolhas e manchas de óleo, películas antirreflexo e anéis de Newton.",
  goals: [
    "Saber quando a reflexão inverte a fase",
    "Montar a condição de interferência num filme fino",
    "Projetar películas antirreflexo",
  ],
  sections: [
    {
      id: "filmes",
      title: "Interferência em filmes finos e inversão de fase",
      blocks: [
        {
          type: "text",
          text: r`As cores de uma bolha de sabão, de uma mancha de óleo no asfalto ou o brilho arroxeado das lentes de óculos antirreflexo têm a mesma origem: **interferência em filmes finos**. Quando a luz incide numa película transparente de espessura $t$ (comparável a $\lambda$), o raio que reflete na superfície de **cima** interfere com o raio que entra na película, reflete na superfície de **baixo** e volta a sair.`,
        },
        {
          type: "intuition",
          title: "A regra de ouro da inversão de fase na reflexão",
          text: r`Antes de fazer conta, há uma armadilha que muda tudo: **a própria reflexão pode inverter a onda** (ganho equivalente a $\lambda/2$ no caminho!). Pense numa corda fina amarrada numa parede rígida: quando o pulso bate na parede, volta invertido (de cabeça para baixo). Já se a ponta da corda estiver amarrada a um barbante bem leve, o pulso volta sem inverter. Na óptica funciona igual:
- De índice **menor para maior** ($n_{\text{antes}} < n_{\text{depois}}$, "parede rígida"): **inverte** a fase ($+\lambda/2$).
- De índice **maior para menor** ($n_{\text{antes}} > n_{\text{depois}}$, "ponta solta"): **não inverte** a fase.`,
        },
        {
          type: "recipe",
          title: "Roteiro à prova de erro para qualquer filme fino (incidência normal)",
          steps: [
            r`**Liste os três índices na ordem:** meio de onde a luz vem ($n_0$), o filme fino ($n$ de espessura $t$) e o meio de baixo ($n_s$).`,
            r`**Conte quantas reflexões invertem a fase:** olhe para a reflexão 1 ($n_0 \to n$) e para a reflexão 2 ($n \to n_s$). Só inverte quando passa de menor para maior — o total de inversões será **0, 1 ou 2**.`,
            r`**Calcule o caminho óptico extra:** o segundo raio percorre $2t$ dentro do filme onde o comprimento de onda é $\lambda_n=\lambda/n$, o que equivale a um caminho óptico extra de $2nt$ medido em $\lambda$ do vácuo.`,
            r`**Escolha a fórmula certa** conforme o número de inversões seja **ímpar (1)** ou **par (0 ou 2)**.`,
          ],
        },
        {
          type: "formula",
          title: "Condições de interferência (incidência normal)",
          text: r`$$\text{Com 1 inversão (ex.: bolha de sabão no ar):}\quad 2nt=\left(m+\frac{1}{2}\right)\lambda\ \text{(claro)},\qquad 2nt=m\lambda\ \text{(escuro)}$$ $$\text{Com 0 ou 2 inversões (ex.: filme antirreflexo }n_0<n<n_s\text{):}\quad 2nt=m\lambda\ \text{(claro)},\qquad 2nt=\left(m+\frac{1}{2}\right)\lambda\ \text{(escuro)}$$ onde $m=0,1,2,\dots$ e $\lambda$ é o comprimento de onda no ar/vácuo.`,
        },
        {
          type: "compare",
          title: "1 inversão vs. 2 inversões (não decore só um caso!)",
          left: {
            label: "1 inversão (bolha no ar; óleo sobre água)",
            tone: "neutral",
            items: [
              r`Topo: ar ($1{,}0$) $\to$ filme ($1{,}33$): **inverte**.`,
              r`Fundo: filme ($1{,}33$) $\to$ ar ($1{,}0$): **não inverte**.`,
              r`Espessura $t\to 0$ fica **escura** ($2nt=0$ dá destrutiva).`,
            ],
          },
          right: {
            label: "0 ou 2 inversões (MgF2 sobre vidro)",
            tone: "good",
            items: [
              r`Topo: ar ($1{,}0$) $\to$ MgF$_2$ ($1{,}38$): **inverte**.`,
              r`Fundo: MgF$_2$ ($1{,}38$) $\to$ vidro ($1{,}50$): **inverte também**.`,
              r`As duas inversões se cancelam: para apagar o reflexo ($m=0$), $2nt=\frac{\lambda}{2} \implies t=\frac{\lambda}{4n}$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Jamais decore "$2nt=m\lambda$ é construtiva"! Isso depende inteiramente de quantas inversões de fase aconteceram nas duas interfaces. Sempre confira $n_0$, $n$ e $n_s$ antes de escrever a equação.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Película antirreflexo sobre vidro",
          open: true,
          statement: r`Uma lente de vidro ($n_s = 1{,}50$) recebe uma película antirreflexo de fluoreto de magnésio, $\mathrm{MgF_2}$ ($n = 1{,}38$). Qual é a menor espessura $t>0$ que elimina a reflexão para a luz verde-amarela de $\lambda = 550\text{ nm}$ (incidência normal)?`,
          understand: r`Queremos interferência **destrutiva** na luz refletida. Seguindo o roteiro, primeiro contamos as inversões de fase entre ar ($1{,}00$), película ($1{,}38$) e vidro ($1{,}50$).`,
          steps: [
            r`**Conte as inversões:** na interface 1 (ar $1{,}00 \to \mathrm{MgF_2}\ 1{,}38$), vai de menor para maior $\Rightarrow$ **inverte**. Na interface 2 ($\mathrm{MgF_2}\ 1{,}38 \to$ vidro $1{,}50$), também vai de menor para maior $\Rightarrow$ **inverte**. Total: **2 inversões**.`,
            r`**Monte a condição destrutiva para 2 inversões:** como as duas inversões relativas se cancelam, a condição destrutiva é: $$2nt = \left(m+\frac{1}{2}\right)\lambda.$$`,
            r`**Escolha a menor espessura ($m=0$):** $$2nt = \frac{\lambda}{2} \implies t = \frac{\lambda}{4n}=\frac{550\ \text{nm}}{4\cdot 1{,}38}\approx 99{,}6\ \text{nm}.$$`,
          ],
          answer: r`$t\approx 99{,}6\text{ nm}$`,
          takeaway: r`Para revestimentos antirreflexo com $n_{\text{ar}}<n_{\text{filme}}<n_{\text{vidro}}$, a espessura mínima é sempre um quarto de comprimento de onda no filme: $t=\frac{\lambda}{4n}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Cor refletida por uma bolha de sabão",
          open: true,
          statement: r`Uma bolha de sabão ($n = 1{,}33$) no ar tem espessura $t = 100\text{ nm}$. Que comprimento de onda da luz visível ($400$ a $700\text{ nm}$) é refletido com máxima intensidade?`,
          understand: r`Agora temos ar $\to$ sabão $\to$ ar: apenas a primeira reflexão (ar $\to$ sabão) inverte a fase. Usamos a condição construtiva para **1 inversão**.`,
          steps: [
            r`**Conte as inversões:** ar ($1{,}00$) $\to$ sabão ($1{,}33$) inverte; sabão ($1{,}33$) $\to$ ar ($1{,}00$) não inverte. Total: **1 inversão**.`,
            r`**Escreva a condição construtiva (claro):** $$2nt=\left(m+\frac{1}{2}\right)\lambda \implies \lambda=\frac{2nt}{m+0{,}5}=\frac{2\cdot 1{,}33\cdot 100\ \text{nm}}{m+0{,}5}=\frac{266\ \text{nm}}{m+0{,}5}.$$`,
            r`**Teste valores inteiros de $m=0,1,2\dots$:** para $m=0$, $\lambda = \frac{266}{0{,}5} = 532\text{ nm}$ (verde, no visível!). Para $m=1$, $\lambda = \frac{266}{1{,}5} \approx 177\text{ nm}$ (ultravioleta, invisível).`,
          ],
          answer: r`$\lambda = 532\text{ nm}$ (a bolha parece verde nessa região)`,
        },
        {
          type: "checkpoint",
          question: r`Pouco antes de estourar, a parte superior de uma bolha de sabão fica muito fina ($t\to 0$). Quando vista por reflexão sob luz branca, como essa região aparece?`,
          options: [
            {
              label: r`Branca brilhante, porque as duas ondas quase não têm atraso geométrico`,
              feedback: r`Apesar de $2nt\to 0$, há uma reflexão que **inverteu** a fase (ar $\to$ sabão) e outra que **não inverteu** (sabão $\to$ ar)!`,
            },
            {
              label: r`Escura (preta), porque as duas reflexões ficam defasadas de $180^\circ$ para todas as cores`,
              correct: true,
              feedback: r`Exato! Com $t\to 0$, a diferença de caminho geométrica some e resta só a diferença de fase de $\pi$ (1 inversão), causando interferência destrutiva para todo o espectro visível.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Reflexão ar→vidro inverte a fase?`, r`Menor para maior.`, [r`Sim.`], r`Sim`),
      ex(r`Reflexão vidro→ar inverte a fase?`, r`Maior para menor.`, [r`Não.`], r`Não`),
      ex(r`Por que bolhas de sabão são coloridas?`, r`Espessura e cores.`, [r`Cada espessura reforça cores diferentes por interferência.`], r`Interferência em filme fino, que depende da espessura`),
      ex(r`Uma bolha fica escura no topo antes de estourar. Por quê?`, r`$t\to0$ com uma inversão.`, [r`Com espessura quase nula, as reflexões se cancelam (só uma inverte a fase).`], r`Espessura quase zero dá interferência destrutiva`),
      ex(r`Comprimento de onda de $600$ nm dentro de um filme de $n=1{,}5$.`, r`$\lambda/n$.`, [r`$400$.`], r`$400$ nm`),
    ],
    [
      ex(r`Bolha de sabão ($n=1{,}33$) de $100$ nm. Que comprimento de onda reflete mais forte (no visível)?`, r`$2nt=(m+\frac12)\lambda$.`, [r`$\lambda=\frac{266}{m+0{,}5}$: $m=0$ dá $532$ nm.`], r`$\approx532$ nm (verde)`),
      ex(r`Mancha de óleo ($n=1{,}45$) sobre água ($1{,}33$) com $t=200$ nm. Cor refletida?`, r`Uma inversão (ar→óleo).`, [r`$\lambda=\frac{580}{m+0{,}5}$: $m=0$: $1160$ (IV); $m=1$: $387$ (violeta/UV).`], r`$\approx387$ nm, no limite do violeta`),
      ex(r`Menor espessura de bolha ($n=1{,}33$) que aparece escura para $600$ nm (além de zero).`, r`$2nt=m\lambda$ com $m=1$.`, [r`$t=\frac{600}{2{,}66}$.`], r`$\approx226$ nm`),
      ex(r`Película antirreflexo ($n=1{,}25$) sobre vidro para $500$ nm. Espessura mínima?`, r`$\frac{\lambda}{4n}$.`, [r`$\frac{500}{5}$.`], r`$100$ nm`),
      ex(r`Cunha de ar entre duas placas de vidro: franjas espaçadas de $1$ mm com $\lambda=500$ nm. Ângulo da cunha?`, r`Espessura muda $\lambda/2$ por franja.`, [r`$\alpha=\frac{\lambda/2}{\Delta x}=\frac{2{,}5\times10^{-7}}{10^{-3}}$.`], r`$2{,}5\times10^{-4}$ rad`),
    ],
    [
      ex(r`Anéis de Newton: lente de raio $R$ sobre vidro plano. Raio do anel escuro de ordem $m$?`, r`Espessura $t\approx\frac{r^2}{2R}$; uma inversão: escuro em $2t=m\lambda$.`, [r`$\frac{r^2}{R}=m\lambda$.`], r`$r_m=\sqrt{m\lambda R}$`),
      ex(r`Com $R=2$ m e $\lambda=589$ nm, raio do 10º anel escuro.`, r`$\sqrt{m\lambda R}$.`, [r`$\sqrt{10\cdot5{,}89\times10^{-7}\cdot2}$.`], r`$\approx3{,}4$ mm`),
      ex(r`Por que a película antirreflexo só funciona perfeitamente para uma cor?`, r`$t=\lambda/4n$.`, [r`A espessura é ajustada para um $\lambda$; outras cores ficam parcialmente refletidas (por isso as lentes parecem arroxeadas).`], r`A condição de $\lambda/4$ vale para um comprimento de onda só`),
      ex(r`Índice ideal da película antirreflexo para cancelamento total entre ar e vidro ($n=1{,}5$)?`, r`Amplitudes refletidas iguais: $n_f=\sqrt{n_vn_{ar}}$.`, [r`$\sqrt{1{,}5}$.`], r`$\approx1{,}22$`),
      ex(r`Filme de espessura $t$ visto a um ângulo $\theta_r$ (dentro do filme). Como fica a diferença de caminho?`, r`Caminho extra efetivo.`, [r`$2nt\cos\theta_r$.`], r`$2nt\cos\theta_r$: as cores mudam com o ângulo de visão`),
    ],
    [
      ex(r`Espelho dielétrico: camadas alternadas de $\lambda/4$. Por que refletem quase $100\%$?`, r`Todas as reflexões em fase.`, [r`Cada interface reflete um pouco, e com espessuras de $\lambda/4$ todas as reflexões chegam em fase e se somam.`], r`Interferência construtiva de muitas reflexões`),
      ex(r`Iridescência das asas de borboletas e penas de pavão vem de quê?`, r`Cor estrutural.`, [r`Estruturas em camadas finas que produzem interferência (não pigmentos).`], r`Interferência em estruturas finas (cor estrutural)`),
      ex(r`Um filme de óleo de $500$ nm ($n=1{,}5$) sobre água: que cores do visível somem da reflexão?`, r`Uma inversão: escuro quando $2nt=m\lambda$.`, [r`$\lambda=\frac{1500}{m}$: $m=3$: $500$ nm; $m=2$: $750$.`], r`Somem $\approx500$ nm (e $750$ nm no limite)`),
      ex(r`Por que filmes grossos (como uma janela) não mostram cores de interferência?`, r`Coerência e muitas ordens.`, [r`Com espessura muito maior que o comprimento de coerência da luz branca, e muitas ordens sobrepostas, as cores se misturam.`], r`Muitas ordens se sobrepõem e a luz deixa de ser coerente`),
      ex(r`Um filme ($n=1{,}5$) no ar reflete com máximos consecutivos em $600$ nm e $428{,}6$ nm. Espessura?`, r`Uma inversão: $2nt=\left(m+\frac12\right)\lambda$, com ordens $m$ e $m+1$.`, [r`$(m+0{,}5)\cdot600=(m+1{,}5)\cdot428{,}6$: $171{,}4m=342{,}9$, $m=2$.`, r`$2nt=2{,}5\cdot600=1500$ nm.`], r`$t=500$ nm`),
    ],
  ],
  moreTopics: [],
};

export const f4Difracao: Lesson = {
  slug: "difracao",
  title: "Difração",
  summary: "Difração por fenda única, posição dos mínimos, intensidade, difração por abertura circular e critério de Rayleigh.",
  goals: [
    "Calcular os mínimos da difração por uma fenda",
    "Usar o critério de Rayleigh para resolução",
    "Relacionar abertura e espalhamento angular",
  ],
  sections: [
    {
      id: "fenda",
      title: "Difração por fenda única: mínimos e perfil de intensidade",
      blocks: [
        {
          type: "text",
          text: r`Quando uma onda atravessa uma abertura estreita ou contorna a borda de um obstáculo, ela não segue em linha reta perfeita: ela se **espalha**. Esse fenômeno é a **difração**, e fica mais pronunciado quanto menor for o tamanho da abertura $a$ em comparação ao comprimento de onda $\lambda$. É por isso que você ouve alguém falando atrás de uma porta entreaberta (o som tem $\lambda$ da ordem de metros, comparável à porta), mas não consegue enxergar a pessoa ao redor da quina (a luz tem $\lambda \approx 500\text{ nm}$, muito menor que a porta).`,
        },
        {
          type: "intuition",
          title: "Por que a·sin(θ) = m·λ agora dá um MÍNIMO escuro?",
          text: r`Na fenda dupla de Young, $d\sin\theta = m\lambda$ dava um máximo claro. Por que na fenda única de largura $a$ a fórmula parecida $a\sin\theta = m\lambda$ dá um **mínimo escuro**? Pense em dividir a fenda única ao meio em duas metades de largura $a/2$: cada pontinho da metade de cima tem um ponto "irmão" na metade de baixo distante exatamente de $a/2$. Quando $\frac{a}{2}\sin\theta = \frac{\lambda}{2}$ (ou seja, $a\sin\theta = \lambda$), cada par chega com diferença de meio comprimento de onda e se **cancela** dois a dois! Dividindo em $4, 6, \dots$ partes, obtemos os demais mínimos $a\sin\theta = m\lambda$.`,
        },
        {
          type: "formula",
          title: "Mínimos e intensidade na difração por fenda única",
          text: r`$$\text{mínimos (escuros): }a\sin\theta=m\lambda\quad(m=\pm1,\pm2,\pm3\dots)$$ $$I(\theta)=I_m\left(\frac{\sin\alpha}{\alpha}\right)^2,\qquad \alpha=\frac{\pi a\sin\theta}{\lambda}$$ onde $a$ é a largura da fenda e $I_m$ é a intensidade do pico central ($\theta=0$).`,
        },
        {
          type: "warning",
          text: r`Dois cuidados fundamentais na fenda única: primeiro, $m=0$ **não** é mínimo — em $\theta=0$ fica o **máximo central**, muito mais brilhante que todos os outros. Segundo, como o máximo central se estende do mínimo $m=-1$ até o mínimo $m=+1$, ele tem exatamente **o dobro da largura** dos máximos laterais!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Largura do máximo central de difração",
          open: true,
          statement: r`Luz monocromática de $\lambda = 600\text{ nm}$ atravessa uma fenda única de largura $a = 0{,}10\text{ mm}$ e atinge uma tela distante $L = 2{,}0\text{ m}$. Calcule a posição do primeiro mínimo e a largura total da faixa clara central na tela.`,
          understand: r`Para ângulos pequenos ($\sin\theta \approx y/L$), a posição do primeiro mínimo ($m=1$) é $y_1 = \lambda L/a$. A faixa clara central vai de $-y_1$ até $+y_1$, portanto sua largura total é $2y_1$.`,
          steps: [
            r`**Converta as unidades para metros:** $\lambda = 6{,}0\times10^{-7}\text{ m}$, $a = 1{,}0\times10^{-4}\text{ m}$ e $L = 2{,}0\text{ m}$.`,
            r`**Ache a posição do 1º mínimo ($m=1$):** de $a\sin\theta_1=\lambda$ e $\sin\theta_1\approx y_1/L$, temos: $$y_1=\frac{\lambda L}{a}=\frac{(6{,}0\times10^{-7}\ \text{m})\cdot(2{,}0\ \text{m})}{1{,}0\times10^{-4}\ \text{m}}=1{,}2\times10^{-2}\ \text{m}=12\ \text{mm}.$$`,
            r`**Calcule a largura total do máximo central:** como a figura é simétrica dos dois lados do centro, a largura é: $$\Delta y_{\text{central}} = 2y_1 = 2\cdot 12\ \text{mm} = 24\ \text{mm}.$$`,
          ],
          answer: r`Primeiro mínimo a $12\text{ mm}$ do centro; largura do máximo central $= 24\text{ mm}$`,
          pitfalls: [
            r`Dar $y_1 = 12\text{ mm}$ como resposta final quando a pergunta pede a **largura total** do máximo central ($2y_1$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se estreitarmos a fenda (diminuindo sua largura $a$), o que acontece com a largura do máximo central na tela?`,
          options: [
            {
              label: r`Fica mais estreito também`,
              feedback: r`Parece intuitivo pensar que "buraco menor dá mancha menor", mas na difração acontece o oposto! Veja que $a$ está no denominador de $\sin\theta_1 = \lambda/a$.`,
            },
            {
              label: r`Fica mais largo`,
              correct: true,
              feedback: r`Exato! Como $\sin\theta_1 = \lambda/a$, diminuir $a$ faz o ângulo $\theta_1$ aumentar: quanto mais apertada a abertura, mais a onda se espalha.`,
            },
          ],
        },
      ],
    },
    {
      id: "abertura-circular-rayleigh",
      title: "Abertura circular e critério de Rayleigh",
      blocks: [
        {
          type: "text",
          text: r`Lentes de câmeras, espelhos de telescópios e a pupila do seu olho não são fendas retas — são aberturas **circulares** de diâmetro $D$. Ao passar por um círculo, a difração transforma a imagem de uma estrela pontual em um disco brilhante central (disco de Airy) cercado por anéis claros e escuros concêntricos.`,
        },
        {
          type: "formula",
          title: "Primeiro mínimo circular e critério de Rayleigh",
          text: r`$$\sin\theta_1=1{,}22\,\frac{\lambda}{D},\qquad \theta_R\approx 1{,}22\,\frac{\lambda}{D}\quad\text{(em radianos, para }\theta\text{ pequeno)}$$ O **critério de Rayleigh** estabelece que duas fontes pontuais próximas ainda podem ser distinguidas (resolvidas) quando a separação angular $\theta$ entre elas é pelo menos $\theta_R$ — isto é, quando o pico central de uma cai sobre o primeiro mínimo escuro da outra.`,
        },
        {
          type: "intuition",
          title: "Por que telescópios e radiotelescópios são gigantes?",
          text: r`Quanto **menor** $\theta_R$, mais detalhes próximos conseguimos separar. Pela fórmula $\theta_R = 1{,}22\lambda/D$, só há dois jeitos de melhorar a resolução: usar comprimento de onda $\lambda$ menor ou aumentar o diâmetro $D$ da abertura. Como ondas de rádio têm $\lambda$ milhões de vezes maior que o da luz visível, um radiotelescópio precisa de pratos gigantescos (ou redes de antenas separadas por quilômetros) para não enxergar o céu todo borrado.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Resolução do olho humano à noite",
          open: true,
          statement: r`Considere uma pupila com diâmetro $D = 3{,}0\text{ mm}$ e luz verde de $\lambda = 550\text{ nm}$. Qual é a resolução angular $\theta_R$ limitada pela difração e a que distância máxima esse olho conseguiria separar os dois faróis de um carro distantes $s = 1{,}5\text{ m}$ um do outro?`,
          understand: r`Calculamos primeiro o menor ângulo separável $\theta_R = 1{,}22\lambda/D$ (em radianos). Para ângulos pequenos, um objeto de separação $s$ à distância $d$ subtende o ângulo $\theta \approx s/d$, logo $d_{\max} = s/\theta_R$.`,
          steps: [
            r`**Converta para metros e calcule $\theta_R$:** $\lambda=5{,}5\times10^{-7}\text{ m}$ e $D=3{,}0\times10^{-3}\text{ m}$: $$\theta_R = 1{,}22\,\frac{5{,}5\times10^{-7}}{3{,}0\times10^{-3}}\approx 2{,}24\times10^{-4}\ \text{rad}.$$`,
            r`**Relacione $\theta_R$ com a distância entre os faróis ($s=1{,}5\text{ m}$):** $$d_{\max}=\frac{s}{\theta_R}=\frac{1{,}5\ \text{m}}{2{,}24\times10^{-4}\ \text{rad}}\approx 6{,}7\times10^3\ \text{m}=6{,}7\ \text{km}.$$`,
          ],
          answer: r`$\theta_R\approx 2{,}2\times10^{-4}\text{ rad}$ e distância máxima $\approx 6{,}7\text{ km}$ (no limite teórico ideal da difração)`,
        },
        {
          type: "checkpoint",
          question: r`Segundo o critério de Rayleigh ($\theta_R\approx 1{,}22\lambda/D$), duas estrelas muito próximas parecem um único borrão num telescópio pequeno. O que melhora a resolução?`,
          options: [
            {
              label: r`Observar em um comprimento de onda maior ($\lambda$ maior)`,
              feedback: r`Pelo contrário: aumentar $\lambda$ aumenta $\theta_R$, piorando a resolução (o disco de Airy fica maior).`,
            },
            {
              label: r`Usar um espelho ou lente objetiva de diâmetro $D$ maior`,
              correct: true,
              feedback: r`Correto! Aumentar $D$ reduz $\theta_R = 1{,}22\lambda/D$, tornando o disco de Airy menor e permitindo separar estrelas mais próximas.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Primeiro mínimo para $a=10\lambda$.`, r`$\sin\theta=\lambda/a$.`, [r`$0{,}1$.`], r`$\approx5{,}7°$`),
      ex(r`Fenda mais estreita: o máximo central fica mais largo ou estreito?`, r`$\theta\propto\lambda/a$.`, [r`Mais largo.`], r`Mais largo`),
      ex(r`Por que ouvimos alguém atrás de uma porta aberta sem vê-lo?`, r`$\lambda$ do som e da luz.`, [r`Som tem $\lambda$ comparável à porta e difrata muito; a luz quase não.`], r`O som difrata muito mais que a luz`),
      ex(r`Intensidade no primeiro mínimo.`, r`$\sin\alpha=0$ com $\alpha\ne0$.`, [r`Zero.`], r`Zero`),
      ex(r`O que é o critério de Rayleigh?`, r`Resolução.`, [r`Máximo de uma imagem sobre o primeiro mínimo da outra.`], r`O limite para separar duas fontes pontuais`),
    ],
    [
      ex(r`Resolução angular do olho (pupila de $3$ mm, $\lambda=550$ nm).`, r`$1{,}22\lambda/D$.`, [r`$\frac{1{,}22\cdot5{,}5\times10^{-7}}{3\times10^{-3}}$.`], r`$\approx2{,}2\times10^{-4}$ rad`),
      ex(r`A que distância o olho separa dois faróis a $1{,}5$ m?`, r`$d=\frac{s}{\theta}$.`, [r`$\frac{1{,}5}{2{,}2\times10^{-4}}$.`], r`$\approx6{,}8$ km`),
      ex(r`Fenda com primeiro mínimo a $30°$ para $\lambda=500$ nm. Largura?`, r`$a=\lambda/\sin\theta$.`, [r`$\frac{500}{0{,}5}$.`], r`$1\,\mu$m`),
      ex(r`Telescópio de $2{,}4$ m (Hubble) a $550$ nm: resolução angular.`, r`$1{,}22\lambda/D$.`, [r`$2{,}8\times10^{-7}$ rad.`], r`$\approx0{,}06''$ (segundos de arco)`),
      ex(r`Intensidade no ponto em que $\alpha=\pi/2$.`, r`$\left(\frac{\sin\alpha}\alpha\right)^2$.`, [r`$\frac{1}{(\pi/2)^2}$.`], r`$\approx0{,}405I_m$`),
    ],
    [
      ex(r`Intensidade do primeiro máximo lateral (aprox. em $\alpha=1{,}43\pi$).`, r`$\left(\frac{\sin\alpha}\alpha\right)^2$.`, [r`$\sin(1{,}43\pi)=-0{,}976$; $\frac{0{,}952}{20{,}2}$.`], r`$\approx4{,}7\%$ do central`),
      ex(r`Por que pontos na tela de TV vistos de longe parecem uma imagem contínua?`, r`Resolução do olho.`, [r`A distância entre pontos fica abaixo do limite de resolução angular.`], r`O olho não resolve pontos tão próximos angularmente`),
      ex(r`Radar de $3$ cm com antena de $1$ m: largura angular do feixe.`, r`$\theta\approx1{,}22\lambda/D$.`, [r`$0{,}0366$ rad.`], r`$\approx2{,}1°$`),
      ex(r`Mínimo da fenda coincide com o 3º máximo de interferência numa fenda dupla. Relação entre $d$ e $a$?`, r`$a\sin\theta=\lambda$ e $d\sin\theta=3\lambda$.`, [r`$d=3a$.`], r`$d=3a$ (o 3º máximo some)`),
      ex(r`Laser de $1$ mm de feixe e $633$ nm apontado para a Lua ($3{,}8\times10^8$ m). Tamanho da mancha?`, r`$2\cdot1{,}22\frac\lambda DL$.`, [r`$2\cdot7{,}7\times10^{-4}\cdot3{,}8\times10^8$.`], r`$\approx590$ km`),
    ],
    [
      ex(r`Deduza a posição dos mínimos dividindo a fenda em duas metades.`, r`Pares de raios defasados de $\lambda/2$.`, [r`Cada raio da metade de cima tem um par na de baixo a $\frac a2$; se $\frac a2\sin\theta=\frac\lambda2$, cancelam-se dois a dois.`], r`$a\sin\theta=\lambda$ (e múltiplos)`),
      ex(r`Por que os grandes radiotelescópios são tão grandes?`, r`$\theta\propto\lambda/D$.`, [r`Ondas de rádio têm $\lambda$ de cm a m; para boa resolução, $D$ precisa ser enorme (ou interferometria entre antenas distantes).`], r`Para compensar o grande $\lambda$`),
      ex(r`Interferometria de base muito longa (VLBI) com antenas a $10\,000$ km em $\lambda=1{,}3$ mm. Resolução?`, r`$\lambda/D$.`, [r`$1{,}3\times10^{-10}$ rad.`], r`$\approx25$ microssegundos de arco (foi como se fotografou um buraco negro)`),
      ex(r`Princípio de Babinet: uma fio fino e uma fenda da mesma largura produzem que padrão?`, r`Aberturas complementares.`, [r`Fora do feixe direto, os padrões de difração são iguais.`], r`O mesmo padrão de difração`),
      ex(r`Câmera de celular com abertura de $2$ mm e pixels de $1\,\mu$m, $f=4$ mm. A difração limita a resolução?`, r`Mancha de Airy: $2{,}44\lambda\frac fD$.`, [r`$2{,}44\cdot0{,}55\cdot2=2{,}7\,\mu$m.`], r`Sim: a mancha ($\approx2{,}7\,\mu$m) é maior que o pixel`),
    ],
  ],
  moreTopics: [],
};

export const f4MultiplasFendas: Lesson = {
  slug: "difracao-por-multiplas-fendas",
  title: "Difração por Múltiplas Fendas",
  summary: "Fenda dupla real (interferência com envoltória de difração), N fendas, máximos principais e secundários.",
  goals: [
    "Combinar interferência e difração na fenda dupla",
    "Contar franjas dentro do máximo central de difração",
    "Entender como N fendas estreitam os máximos",
  ],
  sections: [
    {
      id: "multiplas",
      title: "Fenda dupla real e difração por N fendas",
      blocks: [
        {
          type: "text",
          text: r`No experimento de Young idealizado, tratamos as duas fendas como pontos sem largura, então todas as franjas claras saíam com o mesmo brilho $4I_0$. Na realidade, toda fenda tem uma **largura finita $a$** além da **separação $d$** entre os centros das fendas. Por isso, um experimento real combina **os dois efeitos ao mesmo tempo**: as franjas rápidas da interferência entre fendas ficam "embrulhadas" pela curva mais larga da difração de uma fenda só.`,
        },
        {
          type: "formula",
          title: "Fenda dupla real (interferência modulada por difração)",
          text: r`$$I(\theta)=I_m\cos^2\beta\left(\frac{\sin\alpha}{\alpha}\right)^2,\qquad \beta=\frac{\pi d\sin\theta}{\lambda},\qquad \alpha=\frac{\pi a\sin\theta}{\lambda}$$ Aqui $\cos^2\beta$ controla as franjas de interferência (dependentes de $d$), enquanto $\left(\frac{\sin\alpha}{\alpha}\right)^2$ forma a **envoltória de difração** (dependente de $a$).`,
        },
        {
          type: "intuition",
          title: "O que são as \"ordens faltantes\"?",
          text: r`Como a separação entre fendas é maior que a largura de cada fenda ($d > a$), as franjas de interferência variam mais depressa com $\theta$ do que a envoltória de difração. Dentro da grande "lombada" central da difração cabem várias franjas claras de interferência. Porém, se algum máximo de interferência ($d\sin\theta = m\lambda$) cair exatamente no mesmo ângulo de um mínimo de difração ($a\sin\theta = k\lambda$), a envoltória zera naquele ponto e **aquela franja simplesmente desaparece**!`,
        },
        {
          type: "recipe",
          title: "Como contar quantas franjas cabem no máximo central de difração",
          steps: [
            r`Ache o 1º mínimo de difração: $a\sin\theta_1 = \lambda \implies \sin\theta_1 = \frac{\lambda}{a}$.`,
            r`Substitua nos máximos de interferência ($d\sin\theta = m\lambda$): o número de ordem correspondente à borda do máximo central é $m_{\text{corte}} = \frac{d}{a}$.`,
            r`Se $d/a$ for inteiro (ex.: $6$), a franja $m=\pm 6$ coincide com o zero da difração e **some**; as franjas visíveis dentro do máximo central são de $m=-(m_{\text{corte}}-1)$ até $+(m_{\text{corte}}-1)$, dando $2\left(\frac{d}{a}\right)-1$ franjas no total.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado — Contando franjas dentro do máximo central",
          open: true,
          statement: r`Em um experimento de fenda dupla, cada fenda tem largura $a = 0{,}05\text{ mm}$ e os centros das fendas estão separados por $d = 0{,}30\text{ mm}$. Quantas franjas claras de interferência aparecem dentro do máximo central de difração?`,
          understand: r`Precisamos descobrir qual ordem $m$ de interferência cai exatamente sobre o 1º mínimo de difração. Todas as ordens inteiras estritamente menores em módulo que esse valor permanecem visíveis dentro do máximo central.`,
          steps: [
            r`**Iguale os ângulos do 1º mínimo de difração e do máximo de interferência de ordem $m$:** $$\sin\theta = \frac{\lambda}{a} = \frac{m\lambda}{d} \implies m = \frac{d}{a}.$$`,
            r`**Calcule a razão $d/a$:** $$m = \frac{0{,}30\ \text{mm}}{0{,}05\ \text{mm}} = 6.$$ Logo, a 6ª franja ($m=\pm 6$) cai exatamente no primeiro zero da envoltória de difração e é apagada.`,
            r`**Conte as franjas que sobram entre $m=-6$ e $m=+6$:** ficam visíveis $m = -5,-4,-3,-2,-1,0,1,2,3,4,5$, ou seja, $5 + 1 + 5 = 11$ franjas claras.`,
          ],
          answer: r`$11$ franjas claras (e a ordem $m=\pm 6$ falta)`,
          pitfalls: [
            r`Contar apenas o lado positivo ($m=1\dots 5$) e esquecer o máximo central ($m=0$) e os valores negativos ($m=-1\dots -5$).`,
          ],
        },
        {
          type: "text",
          text: r`Agora dê o próximo passo: e se em vez de $2$ fendas colocarmos **$N$ fendas iguais** igualmente espaçadas de $d$? Os máximos principais continuam exatamente nos mesmos ângulos ($d\sin\theta = m\lambda$), mas o padrão muda drasticamente de nitidez.`,
        },
        {
          type: "formula",
          title: "Interferência com N fendas",
          text: r`$$\text{máximos principais: }d\sin\theta=m\lambda,\qquad I_{\text{pico}}=N^2 I_1,\qquad \text{largura angular}\propto\frac{1}{N}$$ Entre dois máximos principais consecutivos surgem exatamente **$N-1$ mínimos** e **$N-2$ máximos secundários** muito fracos.`,
        },
        {
          type: "checkpoint",
          question: r`Passamos de $2$ para $N=5$ fendas idênticas mantendo o mesmo espaçamento $d$ e o mesmo $\lambda$. O que acontece com os máximos principais?`,
          options: [
            {
              label: r`Mudam de ângulo, pois $d\sin\theta$ agora depende de $N$`,
              feedback: r`A posição dos máximos principais ($d\sin\theta=m\lambda$) só depende do espaçamento $d$ entre fendas vizinhas e de $\lambda$, não de $N$.`,
            },
            {
              label: r`Permanecem nos mesmos ângulos, ficam mais estreitos e $4$ mínimos aparecem entre cada par consecutivo`,
              correct: true,
              feedback: r`Perfeito! Com $N=5$, os picos principais ficam $5\times$ mais estreitos e $25\times$ mais intensos que uma fenda só, sempre nos mesmos ângulos $d\sin\theta=m\lambda$, separados por $N-1=4$ mínimos e $N-2=3$ máximos secundários.`,
            },
            {
              label: r`Ficam mais largos e com metade da intensidade`,
              feedback: r`Com mais fendas interferindo, pequenos desvios fora de $d\sin\theta=m\lambda$ já causam cancelamento rápido — por isso os picos ficam muito **mais finos** ($\propto 1/N$) e mais intensos ($\propto N^2$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Aumentar o número de fendas (mesmo $d$): os máximos principais...`, r`Largura $\propto1/N$.`, [r`Ficam mais estreitos e intensos.`], r`Ficam mais finos e brilhantes`),
      ex(r`A posição dos máximos principais depende de $N$?`, r`$d\sin\theta=m\lambda$.`, [r`Não.`], r`Não, só de $d$ e $\lambda$`),
      ex(r`Com $N=5$ fendas, quantos mínimos entre dois máximos principais?`, r`$N-1$.`, [r`$4$.`], r`$4$`),
      ex(r`E quantos máximos secundários?`, r`$N-2$.`, [r`$3$.`], r`$3$`),
      ex(r`Intensidade do máximo principal com $N$ fendas, em relação a uma fenda.`, r`Amplitudes somam.`, [r`$N^2$.`], r`$N^2$ vezes`),
    ],
    [
      ex(r`$d=4a$: que ordem de interferência some?`, r`Coincide com o mínimo de difração.`, [r`$m=4$.`], r`$m=4$ (e múltiplos)`),
      ex(r`Franjas no máximo central com $d=5a$.`, r`De $-4$ a $4$.`, [r`$9$.`], r`$9$`),
      ex(r`Franjas no primeiro máximo lateral de difração com $d=5a$.`, r`Entre $m=5$ e $m=10$ (exclusivos).`, [r`$6,7,8,9$.`], r`$4$`),
      ex(r`Intensidade da franja $m=1$ com $d=4a$, relativa à central.`, r`$\alpha=\frac\pi4$.`, [r`$\left(\frac{\sin(\pi/4)}{\pi/4}\right)^2=\left(\frac{0{,}707}{0{,}785}\right)^2$.`], r`$\approx81\%$`),
      ex(r`Três fendas: intensidade na direção em que cada par está defasado de $2\pi/3$.`, r`Fasores formam um triângulo fechado.`, [r`Soma vetorial zero.`], r`Zero (é um mínimo)`),
    ],
    [
      ex(r`Mostre que $N$ fendas têm intensidade $I=I_1\frac{\sin^2(N\beta)}{\sin^2\beta}$.`, r`Soma geométrica de fasores.`, [r`$\sum_{k=0}^{N-1}e^{i2k\beta}=\frac{1-e^{i2N\beta}}{1-e^{i2\beta}}$; módulo ao quadrado.`], r`$I=I_1\left(\frac{\sin N\beta}{\sin\beta}\right)^2$`),
      ex(r`Largura angular de um máximo principal (até o primeiro mínimo) com $N$ fendas.`, r`$N\beta$ varia de $\pi$.`, [r`$\Delta(\sin\theta)=\frac{\lambda}{Nd}$.`], r`$\Delta\theta\approx\frac{\lambda}{Nd\cos\theta}$`),
      ex(r`Por que a fenda dupla de Young real mostra franjas que ficam mais fracas longe do centro?`, r`Envoltória.`, [r`A difração de cada fenda limita a intensidade fora do máximo central.`], r`A envoltória de difração de cada fenda atenua as franjas`),
      ex(r`Fendas de $a=2\,\mu$m separadas por $d=6\,\mu$m com $\lambda=500$ nm. Ângulo do primeiro máximo de interferência que falta.`, r`$m=3$.`, [r`$\sin\theta=\frac{3\cdot0{,}5}{6}=0{,}25$.`], r`$\approx14{,}5°$`),
      ex(r`Por que mais fendas dão linhas espectrais mais nítidas?`, r`Largura $\propto1/N$.`, [r`Máximos mais estreitos separam comprimentos de onda próximos.`], r`Os máximos ficam mais estreitos`),
    ],
    [
      ex(r`Raios X em cristais: por que funcionam como uma rede tridimensional?`, r`Espaçamento atômico $\sim\lambda$.`, [r`Átomos espaçados de $\sim0{,}1$ nm espalham raios X de $\lambda$ parecido; interferência dá picos fortes (Bragg).`], r`Os planos atômicos espalham coerentemente`),
      ex(r`Lei de Bragg: $2d\sin\theta=m\lambda$. Cristal com $d=0{,}28$ nm e primeiro pico a $\theta=16°$. $\lambda$?`, r`$m=1$.`, [r`$2\cdot0{,}28\cdot0{,}276$.`], r`$\approx0{,}155$ nm`),
      ex(r`Por que, com $N$ grande, os máximos secundários quase não se veem?`, r`Intensidade relativa.`, [r`Eles têm intensidade da ordem de $\frac{I_{max}}{N^2}$ vezes um fator pequeno.`], r`São muito mais fracos que os principais`),
      ex(r`Um padrão tem máximos principais a cada $2°$ e o 5º some. Ache $d/\lambda$ e $a/\lambda$.`, r`$\sin2°=\frac\lambda d$; $d=5a$.`, [r`$\frac d\lambda=\frac1{0{,}0349}=28{,}7$; $\frac a\lambda=5{,}7$.`], r`$d\approx28{,}7\lambda$ e $a\approx5{,}7\lambda$`),
      ex(r`Antenas em fase ($N$ elementos): como "apontar" o feixe sem girar as antenas?`, r`Defasagem progressiva.`, [r`Introduzir uma fase $\delta$ entre antenas vizinhas desloca o máximo para $d\sin\theta=\frac{\delta\lambda}{2\pi}$.`], r`Controlando a fase entre os elementos (antena de fase controlada)`),
    ],
  ],
  moreTopics: [],
};

export const f4Redes: Lesson = {
  slug: "redes-de-difracao",
  title: "Redes de Difração",
  summary: "Redes de difração, dispersão, poder de resolução e espectroscopia.",
  goals: [
    "Calcular ângulos de máximos numa rede",
    "Calcular dispersão e poder de resolução",
    "Usar redes para medir comprimentos de onda",
  ],
  sections: [
    {
      id: "redes",
      title: "Redes de difração, dispersão e poder de resolução",
      blocks: [
        {
          type: "text",
          text: r`Se $5$ fendas já deixam os picos bem estreitos, imagine colocar **milhares** de fendas ou sulcos paralelos em poucos centímetros! É exatamente isso que uma **rede de difração** faz (como uma lâmina gravada com centenas de linhas por milímetro, ou a superfície de um CD/DVD). Como $N$ é enorme, os máximos principais viram linhas finíssimas e brilhantes em ângulos precisos para cada comprimento de onda $\lambda$ — fazendo da rede o coração dos espectrômetros que revelam a composição química de estrelas e gases.`,
        },
        {
          type: "formula",
          title: "Equação da rede de difração",
          text: r`$$d\sin\theta=m\lambda\quad(m=0,\pm1,\pm2\dots),\qquad d=\frac{1}{\text{número de linhas por unidade de comprimento}}$$ onde $d$ é o espaçamento entre duas ranhuras vizinhas (constante da rede) e $m$ é a **ordem** do máximo.`,
        },
        {
          type: "warning",
          text: r`Erro campeão na conversão de $d$: se o enunciado diz "rede de $600\text{ linhas/mm}$", o espaçamento **não** é $600$! Divida $1\text{ mm}$ por $600$: $$d=\frac{1\text{ mm}}{600}=\frac{10^{-3}\text{ m}}{600}\approx 1{,}667\times10^{-6}\text{ m}=1{,}667\,\mu\text{m}.$$ Além disso, como $\sin\theta \le 1$, só existem ordens inteiras com $m \le d/\lambda$ (se $m\lambda/d = 1$, o feixe sairia a $90^\circ$ raspando a rede e não é observado).`,
        },
        {
          type: "formula",
          title: "Dispersão angular e poder de resolução",
          text: r`$$D=\frac{d\theta}{d\lambda}=\frac{m}{d\cos\theta},\qquad R=\frac{\lambda}{\Delta\lambda}=Nm$$ Aqui $N$ é o **número total de linhas iluminadas** pelo feixe e $\Delta\lambda$ é a menor separação entre dois comprimentos de onda que a rede ainda consegue distinguir pelo critério de Rayleigh.`,
        },
        {
          type: "intuition",
          title: "Dispersão vs. Resolução: não confunda as duas!",
          text: r`**Dispersão ($D$)** mede o *espaçamento angular* entre cores diferentes (quantos graus separam o azul do vermelho). **Resolução ($R$)** mede a *nitidez* das linhas espectrais: se duas cores forem quase idênticas (como o famoso par amarelo do sódio em $589{,}0$ e $589{,}6\text{ nm}$), você precisa de linhas espectrais bem finas para não misturar os dois picos — e isso exige iluminar um grande número de ranhuras $N$ (ou olhar em ordem $m$ mais alta).`,
        },
        {
          type: "compare",
          title: "Prisma vs. Rede de difração (ordem das cores!)",
          left: {
            label: "Prisma (refração / dispersão material)",
            tone: "neutral",
            items: [
              r`Depende do índice $n(\lambda)$ do vidro.`,
              r`O **violeta** tem $n$ maior, então desvia **mais** que o vermelho.`,
              r`Forma um único espectro.`,
            ],
          },
          right: {
            label: "Rede de difração (d·sinθ = mλ)",
            tone: "good",
            items: [
              r`Depende só da geometria ($d$) e de $\lambda$.`,
              r`Quanto maior $\lambda$, maior $\sin\theta$: o **vermelho** desvia **mais** que o violeta!`,
              r`A ordem $m=0$ é branca; ordens $m=1,2,\dots$ separam as cores (e podem até se sobrepor para $m\ge 2$).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado — Ângulos, ordem máxima e resolução de uma rede",
          open: true,
          statement: r`Uma rede de difração possui $600\text{ linhas/mm}$ e é iluminada perpendicularmente por luz de $\lambda = 500\text{ nm}$. Calcule o espaçamento $d$, o ângulo da primeira ordem ($m=1$) e a maior ordem observável.`,
          understand: r`Primeiro convertemos "linhas/mm" no espaçamento $d$ em metros (ou micrômetros). Depois usamos $d\sin\theta = m\lambda$ para $m=1$ e impomos a condição física $\sin\theta \le 1$ para limitar $m$.`,
          steps: [
            r`**Encontre o espaçamento $d$:** $$d=\frac{1\text{ mm}}{600}=\frac{10^{-3}\text{ m}}{600}\approx 1{,}667\times10^{-6}\text{ m}=1{,}667\,\mu\text{m}.$$`,
            r`**Calcule o ângulo de primeira ordem ($m=1$):** $$\sin\theta_1=\frac{1\cdot\lambda}{d}=\frac{0{,}500\,\mu\text{m}}{1{,}667\,\mu\text{m}}=0{,}300 \implies \theta_1=\arcsin(0{,}300)\approx 17{,}5^\circ.$$`,
            r`**Determine a ordem máxima observável ($\sin\theta < 1$):** $$m\le\frac{d}{\lambda}=\frac{1{,}667\,\mu\text{m}}{0{,}500\,\mu\text{m}}=3{,}33.$$ Como $m$ é inteiro, podemos observar até a **$3$ª ordem** ($m=3$, em que $\sin\theta_3 = 0{,}90 \implies \theta_3\approx 64{,}2^\circ$).`,
          ],
          answer: r`$d\approx 1{,}67\,\mu\text{m}$, $\theta_1\approx 17{,}5^\circ$ e ordem máxima $m=3$`,
          takeaway: r`Trabalhar com $d$ e $\lambda$ ambos em micrômetros ($\mu\text{m}$) ou ambos em nanômetros ($\text{nm}$) evita potências de $10$ gigantes e reduz erros de conta.`,
        },
        {
          type: "checkpoint",
          question: r`Ao iluminar uma rede de difração com luz branca, qual cor do espectro de primeira ordem ($m=1$) aparece em um ângulo **maior** em relação ao feixe central?`,
          options: [
            {
              label: r`Violeta ($\approx 400\text{ nm}$), como acontece num prisma`,
              feedback: r`No prisma o violeta desvia mais porque o vidro tem $n_{\text{violeta}} > n_{\text{vermelho}}$. Na rede não há refração: olhe para $\sin\theta = m\lambda/d$!`,
            },
            {
              label: r`Vermelho ($\approx 700\text{ nm}$), porque tem o maior comprimento de onda $\lambda$`,
              correct: true,
              feedback: r`Exato! Como $\sin\theta = \frac{m\lambda}{d}$, quanto maior $\lambda$, maior $\sin\theta$ — logo o vermelho é sempre a cor que mais se afasta do centro em cada ordem.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Rede de $1000$ linhas/mm: espaçamento?`, r`$1/1000$ mm.`, [r`$1\,\mu$m.`], r`$1\,\mu$m`),
      ex(r`Mesma rede com $500$ nm: primeira ordem?`, r`$\sin\theta=0{,}5$.`, [r`$30°$.`], r`$30°$`),
      ex(r`Segunda ordem existe?`, r`$\sin\theta=1$.`, [r`Fica a $90°$: não se observa.`], r`Não (cairia a $90°$)`),
      ex(r`Na rede, qual cor se desvia mais: vermelho ou violeta?`, r`$\sin\theta\propto\lambda$.`, [r`Vermelho.`], r`Vermelho`),
      ex(r`O CD funciona como rede de difração. Por quê?`, r`Trilhas espaçadas.`, [r`Trilhas a $\sim1{,}6\,\mu$m refletem como uma rede, separando as cores.`], r`Suas trilhas regulares difratam a luz`),
    ],
    [
      ex(r`Linhas de $589{,}0$ e $589{,}6$ nm do sódio: que resolução é necessária?`, r`$\frac{\lambda}{\Delta\lambda}$.`, [r`$\frac{589}{0{,}6}$.`], r`$R\approx982$`),
      ex(r`Quantas linhas iluminadas resolvem esse par em segunda ordem?`, r`$N=\frac Rm$.`, [r`$491$.`], r`$\approx491$`),
      ex(r`Rede com $d=2\,\mu$m: separação angular de $500$ e $510$ nm em primeira ordem.`, r`$\arcsin$ de cada.`, [r`$14{,}48°$ e $14{,}77°$.`], r`$\approx0{,}29°$`),
      ex(r`Luz de comprimento desconhecido sai a $20°$ em primeira ordem numa rede de $500$ linhas/mm.`, r`$\lambda=d\sin\theta$.`, [r`$2000\cdot0{,}342$ nm.`], r`$\approx684$ nm`),
      ex(r`Dispersão em primeira ordem perto de $\theta=0$ com $d=2\,\mu$m.`, r`$\frac{m}{d}$.`, [r`$\frac{1}{2000\text{ nm}}$ rad/nm.`], r`$5\times10^{-4}$ rad/nm ($\approx0{,}029°$/nm)`),
    ],
    [
      ex(r`Espectro de segunda ordem do violeta ($400$ nm) se sobrepõe à primeira ordem de que $\lambda$?`, r`$2\cdot400=1\cdot\lambda$.`, [r`$800$.`], r`$800$ nm (vermelho extremo/IV): as ordens se sobrepõem`),
      ex(r`Rede de $5$ cm com $600$ linhas/mm. Poder de resolução em terceira ordem?`, r`$N=30\,000$.`, [r`$Nm$.`], r`$90\,000$`),
      ex(r`Com essa rede, menor $\Delta\lambda$ resolvido em $600$ nm.`, r`$\lambda/R$.`, [r`$\frac{600}{90\,000}$.`], r`$\approx0{,}0067$ nm`),
      ex(r`Por que a rede é preferida ao prisma em espectroscopia de precisão?`, r`Resolução e linearidade.`, [r`Resolução muito maior e dispersão quase linear em $\lambda$, fácil de calibrar.`], r`Maior resolução e dispersão previsível`),
      ex(r`Espectro de estrela mostra linha do hidrogênio ($656{,}3$ nm) em $656{,}8$ nm. Velocidade radial ($v\ll c$)?`, r`$\frac{\Delta\lambda}{\lambda}c$.`, [r`$\frac{0{,}5}{656{,}3}\cdot3\times10^8$.`], r`$\approx229$ km/s, afastando-se`),
    ],
    [
      ex(r`Deduza $R=Nm$ a partir da largura dos máximos.`, r`Máximo de $\lambda+\Delta\lambda$ sobre o mínimo vizinho de $\lambda$.`, [r`Largura em $\sin\theta$: $\frac{\lambda}{Nd}$. Deslocamento: $\frac{m\Delta\lambda}{d}$.`, r`Iguale: $\frac{\lambda}{\Delta\lambda}=Nm$.`], r`$R=Nm$`),
      ex(r`Incidência oblíqua de ângulo $\theta_i$: equação da rede.`, r`Diferença de caminho na entrada e na saída.`, [r`$d(\sin\theta_m-\sin\theta_i)=m\lambda$.`], r`$d(\sin\theta_m-\sin\theta_i)=m\lambda$`),
      ex(r`Rede "blazed" (com perfil inclinado): para que serve?`, r`Concentrar luz numa ordem.`, [r`Inclina as faces para que a reflexão especular coincida com uma ordem desejada, aumentando o brilho ali.`], r`Para concentrar a energia numa ordem específica`),
      ex(r`Espectrômetro precisa separar $0{,}01$ nm em $500$ nm usando a primeira ordem. Quantas linhas, no mínimo?`, r`$R=\frac{500}{0{,}01}$.`, [r`$N=50\,000$.`], r`$50\,000$ linhas`),
      ex(r`Por que redes em espectrógrafos astronômicos são enormes?`, r`$R=Nm$ e luz coletada.`, [r`Mais linhas aumentam a resolução; área grande capta mais luz de objetos fracos.`], r`Para ter mais linhas (resolução) e captar mais luz`),
    ],
  ],
  moreTopics: [],
};
