import type { Lesson } from "../types";

const r = String.raw;

/**
 * Bloco de Gravitação da Física 2 da UFRRJ: força e campo gravitacional,
 * órbitas circulares, energia em órbitas e leis de Kepler.
 * Dados usados: G = 6,67·10⁻¹¹ N·m²/kg², GM da Terra = 3,986·10¹⁴ m³/s²,
 * raio da Terra 6,37·10⁶ m.
 */

export const forcaECampoGravitacional: Lesson = {
  slug: "forca-e-campo-gravitacional",
  title: "Força e Campo Gravitacional",
  summary:
    "A lei da gravitação universal, o campo gravitacional g e como ele muda com a altura e de um planeta para outro.",
  goals: [
    "calcular a força gravitacional entre dois corpos",
    "calcular o campo gravitacional de planetas e somar campos",
    "ver como g muda com a altura e dentro de um planeta",
  ],
  sections: [
    {
      id: "lei",
      title: "Lei da gravitação universal e campo gravitacional",
      blocks: [
        {
          type: "text",
          text: r`A mesma força que puxa uma maçã para o chão mantém a Lua em órbita ao redor da Terra e os planetas ao redor do Sol. Isaac Newton percebeu que **toda massa atrai qualquer outra massa** no universo — e o "peso" que você sente na balança nada mais é do que a atração gravitacional da Terra sobre você.`,
        },
        {
          type: "formula",
          title: "Lei da Gravitação Universal de Newton",
          text: r`$$F = G\,\frac{m_1 m_2}{r^2} \qquad G = 6{,}67\cdot10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$$`,
        },
        {
          type: "list",
          items: [
            r`**$m_1$ e $m_2$ (em kg):** as massas dos dois corpos que interagem.`,
            r`**$r$ (em m):** a distância entre os **centros** dos dois corpos (para esferas simétricas, toda a massa se comporta como se estivesse concentrada no centro).`,
            r`**Direção e sentido:** a força é sempre **atrativa**, ao longo da linha que une os centros. Pela 3ª Lei de Newton, o corpo $1$ puxa o $2$ com a mesma intensidade $F$ com que o $2$ puxa o $1$.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que a força cai com r² (e não com r)?",
          text: r`Imagine a gravidade se espalhando a partir de um planeta em todas as direções, como a luz de uma lâmpada no espaço. A uma distância $r$, essa influência se distribui por uma esfera de área $4\pi r^2$. Se você **dobra** a distância ($r \to 2r$), a área da esfera fica $4$ vezes maior — por isso a gravidade fica $4$ vezes mais fraca.`,
        },
        {
          type: "text",
          text: r`Muitas vezes não queremos saber a força sobre um corpo específico, e sim o quanto um planeta puxa *por quilograma* em cada ponto do espaço ao seu redor. É para isso que definimos o **campo gravitacional** $\vec g$.`,
        },
        {
          type: "formula",
          title: "Campo gravitacional",
          text: r`$$\vec g = \frac{\vec F}{m} \qquad g = \frac{GM}{r^2}\quad(\text{fora de uma esfera de massa }M)$$ Na superfície da Terra ($r = R$), $g_0 = \dfrac{GM}{R^2} \approx 9{,}8\ \text{m/s}^2$. Quando há vários astros, o campo total é a **soma vetorial** dos campos de cada um: $\vec g_{\text{total}} = \vec g_1 + \vec g_2 + \dots$`,
        },
        {
          type: "compare",
          title: "Não confunda: distância ao centro (r) vs. altitude (h)",
          left: {
            label: "Jeito certo (r = R + h)",
            tone: "good",
            items: [
              r`Na superfície ($h = 0$), a distância ao centro é $r = R$.`,
              r`A uma altitude igual ao raio da Terra ($h = R$), você está a $r = 2R$ do centro, então $g$ cai para $\dfrac{1}{4}$ de $g_0$.`,
              r`Sempre converta km para metros ($1\text{ km} = 10^3\text{ m}$) antes de usar $G$ no SI.`,
            ],
          },
          right: {
            label: "Erro clássico de prova",
            tone: "bad",
            items: [
              r`Substituir apenas a altitude $h$ no denominador $\dfrac{GM}{h^2}$.`,
              r`Achar que subir até $h = R$ reduz $g$ pela metade em vez de $1/4$.`,
              r`Esquecer que $g$ aponta para o centro de cada massa quando precisar somar vetores.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como atacar problemas de campo gravitacional",
          steps: [
            r`**Decida entre conta direta ou razão:** se o problema der $M$ e $r$, use $g = \dfrac{GM}{r^2}$. Se comparar dois pontos do **mesmo** astro, use a razão $\dfrac{g_2}{g_1} = \left(\dfrac{r_1}{r_2}\right)^2$ — assim $G$ e $M$ somem da conta.`,
            r`**Confira a geometria:** $r$ é sempre a distância até o **centro** da esfera ($r = R + h$ acima da superfície).`,
            r`**Vários corpos?** Desenhe cada vetor $\vec g_i$ apontando para o centro da respectiva massa e some componente a componente ($g_x$ e $g_y$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando g na superfície da Lua",
          open: true,
          statement: r`Calcule a aceleração da gravidade na superfície da Lua, sabendo que $M = 7{,}35\cdot10^{22}\text{ kg}$ e $R = 1{,}74\cdot10^6\text{ m}$.`,
          understand: r`Queremos o campo gravitacional na superfície ($r = R$) de uma esfera de massa conhecida. Como temos $M$ e $R$ no Sistema Internacional, aplicamos $g = \dfrac{GM}{R^2}$ diretamente.`,
          steps: [
            r`**Substitua os dados na fórmula** cuidando das potências de $10$: $$g = \frac{6{,}67\cdot10^{-11}\cdot 7{,}35\cdot10^{22}}{(1{,}74\cdot10^6)^2}.$$`,
            r`**Calcule numerador e denominador separadamente:** no numerador, $6{,}67\cdot 7{,}35 \approx 49{,}0$ e $10^{-11}\cdot10^{22} = 10^{11}$, dando $4{,}90\cdot10^{12}$. No denominador, $(1{,}74)^2 \approx 3{,}03$ e $(10^6)^2 = 10^{12}$, dando $3{,}03\cdot10^{12}$.`,
            r`**Divida os dois:** os fatores $10^{12}$ se cancelam: $$g = \frac{4{,}90\cdot10^{12}}{3{,}03\cdot10^{12}} \approx 1{,}62\ \text{m/s}^2.$$`,
          ],
          answer: r`$g \approx 1{,}62\ \text{m/s}^2$ (cerca de $\frac{1}{6}$ da gravidade terrestre)`,
          pitfalls: [
            r`Esquecer de elevar $10^6$ ao quadrado no denominador: $(1{,}74\cdot10^6)^2$ dá $10^{12}$, não $10^6$.`,
          ],
          takeaway: r`Separar a parte numérica das potências de $10$ evita erros de ordem de grandeza.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Gravidade em altitude usando razão",
          open: true,
          statement: r`Se na superfície da Terra $g_0 = 9{,}8\ \text{m/s}^2$, quanto vale $g$ a uma altitude $h = 2R$ acima da superfície?`,
          understand: r`Não precisamos de $G$, de $M$ nem do valor numérico de $R$! Como o astro é o mesmo, basta comparar as distâncias ao centro usando a proporcionalidade inversa com $r^2$.`,
          steps: [
            r`**Ache a distância ao centro:** na superfície, $r_1 = R$. A uma altitude $h = 2R$, a distância ao centro é $$r_2 = R + h = R + 2R = 3R.$$`,
            r`**Monte a razão dos campos:** como $g \propto \dfrac{1}{r^2}$, temos $$\frac{g_2}{g_0} = \left(\frac{r_1}{r_2}\right)^2 = \left(\frac{R}{3R}\right)^2 = \frac{1}{9}.$$`,
            r`**Calcule $g_2$:** $$g_2 = \frac{9{,}8}{9} \approx 1{,}09\ \text{m/s}^2.$$`,
          ],
          answer: r`$g \approx 1{,}09\ \text{m/s}^2$ ($\frac{1}{9}$ do valor na superfície)`,
          pitfalls: [
            r`Usar $r_2 = 2R$ esquecendo de somar o raio $R$ da própria Terra (isso daria $g_0/4$ em vez de $g_0/9$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`A uma altitude $h = R$ acima da superfície da Terra (onde $g_0 \approx 9{,}8\ \text{m/s}^2$), quanto vale a aceleração da gravidade?`,
          options: [
            {
              label: r`$4{,}9\ \text{m/s}^2$`,
              feedback: r`Cuidado: $g$ não cai linearmente com $1/r$, e sim com $1/r^2$. Como $r = R + R = 2R$, o fator é $1/2^2 = 1/4$, não $1/2$.`,
            },
            {
              label: r`$2{,}45\ \text{m/s}^2$`,
              correct: true,
              feedback: r`Exato! A distância ao centro dobra ($r = R + h = 2R$), então o campo cai por um fator $2^2 = 4$: $9{,}8 / 4 = 2{,}45\ \text{m/s}^2$.`,
            },
            {
              label: r`$9{,}8\ \text{m/s}^2$`,
              feedback: r`Não! Essa é a gravidade na superfície ($r = R$). Ao se afastar para $r = 2R$, o campo fica $4$ vezes mais fraco.`,
            },
          ],
        },
      ],
    },
    {
      id: "dentro",
      title: "Dentro de um planeta",
      blocks: [
        {
          type: "text",
          text: r`Se você cavasse um túnel até o centro da Terra, a gravidade ficaria infinita porque $r \to 0$? Não! A fórmula $g = GM/r^2$ só vale **do lado de fora** da esfera. Quando você entra no planeta ($r \le R$), parte da massa fica acima de você e muda o comportamento do campo.`,
        },
        {
          type: "intuition",
          title: "As camadas externas se cancelam",
          text: r`Newton demonstrou (usando o chamado **teorema das cascas**) que uma casca esférica uniforme exerce força **nula** em qualquer ponto dentro dela: a parede mais próxima puxa mais forte, mas há muito mais massa do lado oposto puxando de volta, e os dois efeitos se equilibram exatamente. Por isso, a uma distância $r$ do centro, **só a esfera interna de raio $r$ atrai você**.`,
        },
        {
          type: "formula",
          title: "Campo dentro de uma esfera uniforme (r ≤ R)",
          text: r`A massa interna cresce com o volume ($\propto r^3$): $M_{\text{int}} = M\dfrac{r^3}{R^3}$. Substituindo em $g = \dfrac{GM_{\text{int}}}{r^2}$: $$g(r) = \frac{G}{r^2}\left(M\frac{r^3}{R^3}\right) = \frac{GM}{R^3}\,r = g_0\,\frac{r}{R} \qquad (r \le R)$$ Dentro de um planeta uniforme, $g$ **cresce linearmente** do zero (no centro) até $g_0$ (na superfície).`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de g(r)/g0 em função de r/R: reta crescente de 0 até 1 para r/R <= 1, e curva decrescente 1/(r/R)^2 para r/R > 1.",
            caption: "Perfil da gravidade de um planeta uniforme: cresce linearmente por dentro (r ≤ R) e cai com 1/r² por fora (r > R).",
            x: [0, 3],
            y: [0, 1.2],
            curves: [
              {
                f: (x) => (x <= 1 ? x : 1 / (x * x)),
                label: "g(r) / g0",
                color: 1,
              },
            ],
            guides: [{ x: 1 }],
            points: [{ x: 1, y: 1, label: "Superfície (r = R)" }],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Comparando dentro e fora do planeta",
          open: true,
          statement: r`Supondo a Terra uma esfera uniforme com $g_0 = 9{,}8\ \text{m/s}^2$ na superfície, qual é o valor de $g$ a uma profundidade igual a $\frac{3}{4}$ do raio ($r = \frac{R}{4}$)?`,
          understand: r`Estamos **dentro** do planeta ($r = R/4 < R$). Portanto, não usamos $1/r^2$, e sim a relação linear $g(r) = g_0\frac{r}{R}$.`,
          steps: [
            r`**Identifique a fração do raio:** a profundidade é $\frac{3}{4}R$ a partir da superfície, então a distância até o centro é $r = R - \frac{3}{4}R = \frac{1}{4}R$.`,
            r`**Aplique a fórmula interna:** $$g\!\left(\frac{R}{4}\right) = g_0\cdot\frac{R/4}{R} = \frac{g_0}{4} = \frac{9{,}8}{4} = 2{,}45\ \text{m/s}^2.$$`,
          ],
          answer: r`$g = 2{,}45\ \text{m/s}^2$`,
          pitfalls: [
            r`Confundir **profundidade** com **distância ao centro $r$**: descer $\frac{3}{4}R$ coloca você em $r = \frac{1}{4}R$, não em $r = \frac{3}{4}R$.`,
          ],
        },
        {
          type: "warning",
          text: r`A fórmula $g(r) = \dfrac{GM}{R^3}r$ assume que o planeta tem **densidade uniforme**. Na Terra real, o núcleo de ferro é muito mais denso que o manto, então $g$ na verdade ainda sobe um pouco ao descer pela crosta antes de cair até zero no centro — mas, salvo aviso contrário, os exercícios consideram o modelo uniforme.`,
        },
        {
          type: "checkpoint",
          question: r`Num planeta esférico uniforme com gravidade superficial $g_0$, em qual distância $r$ do centro (dentro do planeta) a gravidade vale $\frac{g_0}{2}$?`,
          options: [
            {
              label: r`$r = \frac{R}{2}$`,
              correct: true,
              feedback: r`Isso mesmo! Por dentro, $g(r) = g_0\frac{r}{R}$ é proporcional a $r$. Metade do raio dá exatamente metade de $g_0$.`,
            },
            {
              label: r`$r = \frac{R}{\sqrt{2}}$`,
              feedback: r`Isso seria se $g$ variasse com $r^2$, mas dentro de uma esfera uniforme $g$ varia **linearmente** com $r$ ($g \propto r$).`,
            },
            {
              label: r`$r = \frac{R}{4}$`,
              feedback: r`Em $r = R/4$, como $g \propto r$, a gravidade seria $g_0/4$, não $g_0/2$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual a força entre duas massas de $1000$ kg a $1$ m de distância?`,
        hint: r`$G\frac{m_1m_2}{r^2}$.`,
        steps: [r`$6{,}67\cdot10^{-11}\cdot10^6$.`],
        answer: r`$6{,}67\cdot10^{-5}$ N`,
      },
      {
        statement: r`Se a distância entre dois corpos dobra, o que acontece com a força?`,
        hint: r`$F\propto\frac1{r^2}$.`,
        steps: [r`$\frac1{2^2}$.`],
        answer: r`Cai para $\frac14$`,
      },
      {
        statement: r`Quanto vale $g$ a uma altura igual ao raio da Terra?`,
        hint: r`$r=2R$.`,
        steps: [r`$\frac{9{,}8}4$.`],
        answer: r`$\approx2{,}45$ m/s²`,
      },
    ],
    [
      {
        statement: r`Uma pessoa pesa $700$ N na superfície. Quanto pesaria a $2R$ do centro da Terra?`,
        hint: r`Peso $\propto\frac1{r^2}$.`,
        steps: [r`$\frac{700}4$.`],
        answer: r`$175$ N`,
      },
      {
        statement: r`Um planeta tem a mesma densidade da Terra e o dobro do raio. Qual seu $g$?`,
        hint: r`$M\propto\rho R^3$, então $g\propto\rho R$.`,
        steps: [r`$g\propto R$: dobra.`],
        answer: r`$2g\approx19{,}6$ m/s²`,
      },
      {
        statement: r`Calcule a massa da Terra a partir de $g=9{,}8$ m/s² e $R=6{,}37\cdot10^6$ m.`,
        hint: r`$M=\frac{gR^2}G$.`,
        steps: [r`$\dfrac{9{,}8\cdot4{,}06\cdot10^{13}}{6{,}67\cdot10^{-11}}$.`],
        answer: r`$\approx5{,}97\cdot10^{24}$ kg`,
      },
    ],
    [
      {
        statement: r`Entre a Terra e a Lua ($d=3{,}84\cdot10^8$ m, $M_T=81\,M_L$), onde o campo gravitacional total é zero?`,
        hint: r`$\frac{M_T}{x^2}=\frac{M_L}{(d-x)^2}$.`,
        steps: [r`$\frac{x}{d-x}=\sqrt{81}=9$: $x=0{,}9d$.`],
        answer: r`A $3{,}46\cdot10^8$ m da Terra`,
      },
      {
        statement: r`Duas massas $m$ estão em $(-a,0)$ e $(a,0)$. Ache o campo em $(0,a)$.`,
        hint: r`Cada uma está a $a\sqrt2$; as componentes $x$ se cancelam.`,
        steps: [
          r`Cada campo vale $\frac{Gm}{2a^2}$, apontando para a massa.`,
          r`Componentes $y$: $2\cdot\frac{Gm}{2a^2}\cos45^\circ=\frac{Gm}{\sqrt2\,a^2}$, para baixo.`,
        ],
        answer: r`$\dfrac{Gm}{\sqrt2\,a^2}$, apontando para a origem`,
      },
      {
        statement: r`A que altura $g$ vale $9{,}0$ m/s² (na superfície, $9{,}8$)?`,
        hint: r`$\left(\frac R{R+h}\right)^2=\frac{9{,}0}{9{,}8}$.`,
        steps: [r`$R+h=R\sqrt{9{,}8/9{,}0}\approx1{,}0435R$: $h\approx0{,}0435\cdot6370$ km.`],
        answer: r`$\approx277$ km`,
      },
    ],
    [
      {
        statement: r`Quanto vale $g$ a meio caminho do centro da Terra (suposta uniforme)?`,
        hint: r`Dentro, $g\propto r$.`,
        steps: [r`$r=\frac R2$: $\frac g2$.`],
        answer: r`$\approx4{,}9$ m/s²`,
      },
      {
        statement: r`Compare a força do Sol sobre a Lua com a da Terra sobre a Lua ($M_S=333\,000\,M_T$, distâncias $1{,}5\cdot10^{11}$ m e $3{,}84\cdot10^8$ m).`,
        hint: r`$\frac{F_S}{F_T}=\frac{M_S}{M_T}\left(\frac{d_{TL}}{d_{SL}}\right)^2$.`,
        steps: [r`$333\,000\cdot(2{,}56\cdot10^{-3})^2=333\,000\cdot6{,}55\cdot10^{-6}$.`],
        answer: r`$\approx2{,}2$: o Sol puxa a Lua com mais força que a Terra`,
        takeaway: r`A Lua não "escapa" porque a Terra e a Lua caem juntas em volta do Sol; o que a Terra controla é o movimento **relativo**.`,
      },
      {
        statement: r`Mostre que dentro de uma esfera uniforme $g=\frac{GM}{R^3}r$.`,
        hint: r`Só a massa interna atrai.`,
        steps: [r`Massa interna $M\frac{r^3}{R^3}$; $g=\frac{G}{r^2}\cdot M\frac{r^3}{R^3}$.`],
        answer: r`$g=\dfrac{GM}{R^3}\,r$`,
      },
    ],
  ],
  moreTopics: ["Gravitação", "Campo gravitacional"],
};

export const orbitasCirculares: Lesson = {
  slug: "orbitas-circulares",
  title: "Órbitas Circulares",
  summary:
    "A gravidade como força centrípeta: velocidade e período de satélites, órbita geoestacionária e como medir a massa de um astro.",
  goals: [
    "calcular velocidade e período de uma órbita circular",
    "achar o raio da órbita geoestacionária",
    "medir a massa de um astro pela órbita de um satélite",
  ],
  sections: [
    {
      id: "velocidade",
      title: "Gravidade fazendo papel de centrípeta",
      blocks: [
        {
          type: "text",
          text: r`Por que a Lua e os satélites artificiais não despencam na nossa cabeça? Na verdade, eles **estão caindo em direção à Terra o tempo todo**! A diferença é que eles têm uma velocidade lateral tão alta que, enquanto caem, a superfície curva da Terra "foge" por baixo deles na mesma proporção.`,
        },
        {
          type: "intuition",
          title: "O canhão de Newton",
          text: r`Imagine atirar uma bala de canhão horizontalmente do alto de uma montanha altíssima. Se atirar devagar, ela cai logo ali. Quanto mais rápido você atira, mais longe ela vai. Na velocidade exata, a curva da queda acompanha perfeitamente a curvatura da Terra: a bala dá a volta completa e entra em **órbita circular**, com a gravidade puxando sempre para o centro da curva.`,
        },
        {
          type: "formula",
          title: "Velocidade e período em órbita circular",
          text: r`Igualando a força gravitacional à força centrípeta necessária para manter o círculo de raio $r$: $$\frac{GMm}{r^2} = \frac{mv^2}{r} \implies v = \sqrt{\frac{GM}{r}}$$ Como o satélite percorre uma circunferência de comprimento $2\pi r$ com velocidade constante $v$, seu período (tempo de uma volta) é: $$T = \frac{2\pi r}{v} = 2\pi\sqrt{\frac{r^3}{GM}}$$`,
        },
        {
          type: "list",
          items: [
            r`**$M$ (em kg):** massa do **astro central** (Terra, Sol, planeta).`,
            r`**$m$ (massa do satélite):** aparece dos dois lados e **se cancela**! Um satélite de $10\text{ kg}$ e outro de $10$ toneladas na mesma órbita têm exatamente a mesma velocidade e o mesmo período.`,
            r`**$r$ (em m):** raio da órbita medido até o **centro** do astro ($r = R + h$).`,
          ],
        },
        {
          type: "warning",
          text: r`Astronautas em órbita **não** estão em "gravidade zero": a $400\text{ km}$ de altura, $g$ ainda vale cerca de $8{,}7\ \text{m/s}^2$ (quase $90\%$ da gravidade no chão!). Eles flutuam porque eles, a água do copo e a nave inteira estão em **queda livre juntos**, com a mesma aceleração em direção ao centro da Terra.`,
        },
        {
          type: "compare",
          title: "Órbita baixa vs. Órbita alta (mesmo astro)",
          left: {
            label: "Mais perto do astro (r menor)",
            tone: "neutral",
            items: [
              r`A gravidade é mais forte, então precisa de velocidade **maior** ($v \propto 1/\sqrt{r}$).`,
              r`A volta é mais curta e mais rápida: período **menor** ($T \propto r^{3/2}$).`,
              r`Ex.: Estação Espacial dá uma volta a cada $\sim 92\text{ min}$.`,
            ],
          },
          right: {
            label: "Mais longe do astro (r maior)",
            tone: "neutral",
            items: [
              r`A gravidade é mais fraca, então a velocidade orbital é **menor**.`,
              r`O caminho é maior e mais lento: período **bem maior**.`,
              r`Ex.: a Lua demora $\sim 27{,}3\text{ dias}$ a $\sim 1{,}02\ \text{km/s}$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Velocidade e período da Estação Espacial",
          open: true,
          statement: r`Ache a velocidade e o período de um satélite em órbita circular a $400\text{ km}$ de altitude sobre a Terra (use $R = 6{,}37\cdot10^6\text{ m}$ e $GM = 3{,}986\cdot10^{14}\ \text{m}^3/\text{s}^2$).`,
          understand: r`Primeiro somamos a altitude ao raio da Terra para obter o raio orbital $r$ em metros; depois aplicamos direto $v = \sqrt{GM/r}$ e $T = 2\pi r/v$.`,
          steps: [
            r`**Converta a altitude e ache $r$:** $h = 400\text{ km} = 0{,}40\cdot10^6\text{ m}$, logo $$r = R + h = 6{,}37\cdot10^6 + 0{,}40\cdot10^6 = 6{,}77\cdot10^6\text{ m}.$$`,
            r`**Calcule a velocidade orbital:** $$v = \sqrt{\frac{3{,}986\cdot10^{14}}{6{,}77\cdot10^6}} = \sqrt{5{,}89\cdot10^7} \approx 7670\ \text{m/s} \approx 7{,}7\ \text{km/s}.$$`,
            r`**Calcule o período:** $$T = \frac{2\pi r}{v} = \frac{2\pi\cdot 6{,}77\cdot10^6}{7670} \approx 5545\ \text{s} \approx 92{,}4\text{ min}.$$`,
          ],
          answer: r`$v \approx 7{,}7\ \text{km/s}$ e $T \approx 92\text{ min}$ (como a Estação Espacial Internacional)`,
          pitfalls: [
            r`Usar $r = 400\text{ km}$ diretamente no lugar de $R + h$ — o satélite orbitaria dentro da Terra!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Dois satélites, um de $200\text{ kg}$ e outro de $2000\text{ kg}$, estão na **mesma** órbita circular de raio $r$ em torno da Terra. Qual deles tem maior velocidade orbital?`,
          options: [
            {
              label: r`O de $2000\text{ kg}$, porque precisa de mais força para não cair`,
              feedback: r`Ele realmente sofre uma força gravitacional $10\times$ maior, mas também tem $10\times$ mais inércia ($m$), então a aceleração centrípeta $v^2/r$ necessária é idêntica.`,
            },
            {
              label: r`O de $200\text{ kg}$, porque é mais leve`,
              feedback: r`A massa do satélite não muda a velocidade orbital: na equação $\frac{GMm}{r^2} = \frac{mv^2}{r}$, o $m$ cancela dos dois lados.`,
            },
            {
              label: r`Os dois têm exatamente a mesma velocidade`,
              correct: true,
              feedback: r`Correto! Em $v = \sqrt{GM/r}$, só entra a massa do astro central $M$ e o raio $r$; a massa do satélite se cancela.`,
            },
          ],
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Geoestacionária e massa dos astros",
      blocks: [
        {
          type: "text",
          text: r`A equação do período orbital $T = 2\pi\sqrt{\frac{r^3}{GM}}$ resolve dois problemas práticos importantes: descobrir onde colocar um satélite de TV/comunicação que pareça **parado no céu** e descobrir a **massa de qualquer planeta ou estrela** apenas observando suas luas.`,
        },
        {
          type: "formula",
          title: "Pesando um astro pela órbita de um satélite",
          text: r`Elevando $T = 2\pi\sqrt{\dfrac{r^3}{GM}}$ ao quadrado e isolando $M$: $$T^2 = \frac{4\pi^2 r^3}{GM} \implies M = \frac{4\pi^2 r^3}{G\,T^2}$$ Basta medir o raio $r$ e o período $T$ de qualquer corpo que orbite o astro.`,
        },
        {
          type: "recipe",
          title: "Roteiro para órbita geoestacionária e cálculo de massa",
          steps: [
            r`**Passe tudo para o SI:** $r$ em metros e $T$ em segundos ($1\text{ hora} = 3600\text{ s}$; $1\text{ dia} = 86\,400\text{ s}$).`,
            r`**Para órbita geoestacionária:** o satélite precisa girar junto com a Terra, então fica sobre o **equador** com período $T = 1\text{ dia} = 86\,400\text{ s}$ (e isola-se $r$ de $r^3 = \frac{GMT^2}{4\pi^2}$).`,
            r`**Atenção à pergunta:** a fórmula devolve o raio $r$ (até o centro). Se o enunciado pedir a **altitude**, subtraia o raio do planeta: $h = r - R$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Medindo a massa de Marte usando a lua Fobos",
          open: true,
          statement: r`A lua Fobos orbita Marte em trajetória aproximadamente circular de raio $r = 9{,}38\cdot10^6\text{ m}$ com período $T = 7\text{ h }39\text{ min}$. Estime a massa de Marte.`,
          understand: r`Como Fobos orbita Marte, o período e o raio dependem exclusivamente da massa de Marte ($M$), que é o astro central. Convertemos $T$ para segundos e aplicamos $M = \frac{4\pi^2 r^3}{GT^2}$.`,
          steps: [
            r`**Converta o período para segundos:** $$T = (7\cdot 60 + 39)\text{ min} = 459\cdot 60\text{ s} = 2{,}754\cdot10^4\text{ s}.$$`,
            r`**Calcule $r^3$ e $T^2$:** $r^3 = (9{,}38\cdot10^6)^3 \approx 8{,}25\cdot10^{20}\ \text{m}^3$ e $T^2 = (2{,}754\cdot10^4)^2 \approx 7{,}58\cdot10^8\ \text{s}^2$.`,
            r`**Substitua na fórmula da massa central** (lembrando que $4\pi^2 \approx 39{,}48$): $$M = \frac{39{,}48\cdot 8{,}25\cdot10^{20}}{6{,}67\cdot10^{-11}\cdot 7{,}58\cdot10^8} = \frac{3{,}26\cdot10^{22}}{5{,}06\cdot10^{-2}} \approx 6{,}4\cdot10^{23}\text{ kg}.$$`,
          ],
          answer: r`$M_{\text{Marte}} \approx 6{,}4\cdot10^{23}\text{ kg}$ (cerca de $11\%$ da massa da Terra)`,
          takeaway: r`É exatamente assim que os astrônomos pesam planetas, estrelas duplas e até o buraco negro no centro da Via Láctea.`,
        },
        {
          type: "text",
          text: r`Para um satélite **geoestacionário** da Terra ($T = 86\,400\text{ s}$), isolando $r^3 = \dfrac{GMT^2}{4\pi^2}$ obtemos $r \approx 4{,}22\cdot10^7\text{ m}$, o que dá uma altitude $h = r - R \approx 35\,800\text{ km}$ acima do equador.`,
        },
        {
          type: "checkpoint",
          question: r`Um satélite em órbita circular de raio $r$ tem período $T$. Se colocarmos outro satélite ao redor do **mesmo** planeta numa órbita de raio $4r$, qual será o novo período?`,
          options: [
            {
              label: r`$4T$`,
              feedback: r`Cuidado: $T$ não cresce linearmente com $r$. Como $T \propto r^{3/2}$, multiplicar $r$ por $4$ multiplica $T$ por $4^{3/2} = (\sqrt{4})^3$.`,
            },
            {
              label: r`$8T$`,
              correct: true,
              feedback: r`Perfeito! De $T = 2\pi\sqrt{r^3/(GM)}$, temos $T \propto r^{3/2}$. Logo $4^{3/2} = 2^3 = 8$: o período fica $8$ vezes maior.`,
            },
            {
              label: r`$16T$`,
              feedback: r`$16$ seria $4^2$, mas na fórmula do período é $T^2 \propto r^3$, então $T$ cresce com $r^{3/2} = 4^{3/2} = 8$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Se o raio da órbita quadruplica, o que acontece com a velocidade?`,
        hint: r`$v\propto\frac1{\sqrt r}$.`,
        steps: [r`$\frac1{\sqrt4}$.`],
        answer: r`Cai pela metade`,
      },
      {
        statement: r`Qual a velocidade orbital da Lua ($r=3{,}84\cdot10^8$ m)?`,
        hint: r`$\sqrt{GM/r}$.`,
        steps: [r`$\sqrt{\frac{3{,}986\cdot10^{14}}{3{,}84\cdot10^8}}=\sqrt{1{,}04\cdot10^6}$.`],
        answer: r`$\approx1{,}02$ km/s`,
      },
      {
        statement: r`A velocidade orbital depende da massa do satélite?`,
        hint: r`$m$ aparece dos dois lados.`,
        steps: [r`Não: $m$ se cancela em $\frac{GMm}{r^2}=\frac{mv^2}r$.`],
        answer: r`Não`,
      },
    ],
    [
      {
        statement: r`Calcule o raio da órbita geoestacionária ($T=86\,400$ s).`,
        hint: r`$r^3=\frac{GMT^2}{4\pi^2}$.`,
        steps: [r`$r^3=\frac{3{,}986\cdot10^{14}\cdot7{,}46\cdot10^9}{39{,}5}\approx7{,}54\cdot10^{22}$.`],
        answer: r`$r\approx4{,}22\cdot10^7$ m ($\approx35\,800$ km de altura)`,
      },
      {
        statement: r`Dois satélites têm órbitas de raio $r$ e $4r$. Qual a razão entre os períodos?`,
        hint: r`$T\propto r^{3/2}$.`,
        steps: [r`$4^{3/2}=8$.`],
        answer: r`O de fora demora $8$ vezes mais`,
      },
      {
        statement: r`Qual a velocidade de um satélite a uma altura igual ao raio da Terra?`,
        hint: r`$r=2R$; na superfície seria $7{,}9$ km/s.`,
        steps: [r`$v=\sqrt{\frac{GM}{2R}}=\frac{7{,}9}{\sqrt2}$.`],
        answer: r`$\approx5{,}6$ km/s`,
      },
    ],
    [
      {
        statement: r`Calcule a massa do Sol pela órbita da Terra ($r=1{,}496\cdot10^{11}$ m, $T=3{,}156\cdot10^7$ s).`,
        hint: r`$M=\frac{4\pi^2r^3}{GT^2}$.`,
        steps: [r`$\dfrac{39{,}48\cdot3{,}348\cdot10^{33}}{6{,}67\cdot10^{-11}\cdot9{,}96\cdot10^{14}}=\dfrac{1{,}32\cdot10^{35}}{6{,}64\cdot10^4}$.`],
        answer: r`$\approx1{,}99\cdot10^{30}$ kg`,
      },
      {
        statement: r`Io orbita Júpiter com raio $4{,}22\cdot10^8$ m e período de $1{,}77$ dia. Ache a massa de Júpiter.`,
        hint: r`$T=1{,}53\cdot10^5$ s.`,
        steps: [r`$\dfrac{39{,}48\cdot7{,}52\cdot10^{25}}{6{,}67\cdot10^{-11}\cdot2{,}34\cdot10^{10}}$.`],
        answer: r`$\approx1{,}9\cdot10^{27}$ kg`,
      },
      {
        statement: r`Um satélite passa de uma órbita de raio $r$ para uma de raio $2r$. Sua velocidade aumenta ou diminui? Quanto?`,
        hint: r`$v\propto r^{-1/2}$.`,
        steps: [r`$\frac{v_2}{v_1}=\frac1{\sqrt2}$.`],
        answer: r`Diminui para $\approx71\%$`,
      },
    ],
    [
      {
        statement: r`Mostre que o menor período possível de uma órbita rasante em volta de um planeta de densidade $\rho$ é $T=\sqrt{\frac{3\pi}{G\rho}}$. Quanto dá para a Terra ($\rho=5510$ kg/m³)?`,
        hint: r`$M=\frac43\pi R^3\rho$ e $r=R$.`,
        steps: [
          r`$T^2=\dfrac{4\pi^2R^3}{G\cdot\frac43\pi R^3\rho}=\dfrac{3\pi}{G\rho}$.`,
          r`Terra: $\dfrac{9{,}42}{6{,}67\cdot10^{-11}\cdot5510}\approx2{,}56\cdot10^7$, $T\approx5060$ s.`,
        ],
        answer: r`$\approx84$ min, qualquer que seja o tamanho do planeta com essa densidade`,
      },
      {
        statement: r`Duas estrelas de massa $m$, separadas por $d$, giram em volta do centro de massa. Ache o período.`,
        hint: r`Cada uma faz círculo de raio $\frac d2$, mas a força usa a distância $d$.`,
        steps: [
          r`$\dfrac{Gm^2}{d^2}=\dfrac{mv^2}{d/2}$: $v^2=\dfrac{Gm}{2d}$.`,
          r`$T=\dfrac{2\pi(d/2)}v=2\pi\sqrt{\dfrac{d^3}{2Gm}}$.`,
        ],
        answer: r`$T=2\pi\sqrt{\dfrac{d^3}{2Gm}}$`,
      },
      {
        statement: r`Por que a Estação Espacial precisa ligar os motores de tempos em tempos?`,
        hint: r`O ar rarefeito ainda freia a estação.`,
        steps: [r`O arrasto tira energia; a órbita baixa e, sem correção, a estação acabaria caindo na atmosfera.`],
        answer: r`Para compensar o arrasto e não perder altura`,
      },
    ],
  ],
  moreTopics: ["Gravitação", "Satélites", "Movimento circular"],
};

export const energiaEmOrbitas: Lesson = {
  slug: "energia-em-orbitas-circulares",
  title: "Energia em Órbitas Circulares",
  summary:
    "Energia potencial gravitacional, energia de um satélite em órbita, velocidade de escape e o custo de mudar de órbita.",
  goals: [
    "usar U = −GMm/r",
    "calcular a energia mecânica de uma órbita circular",
    "calcular velocidades de escape e energias de transferência",
  ],
  sections: [
    {
      id: "energias",
      title: "Energias numa órbita",
      blocks: [
        {
          type: "text",
          text: r`Perto do chão, usamos $U = mgh$ porque a gravidade $g$ quase não muda ao subir alguns metros. Mas para foguetes e satélites, $g$ cai com $1/r^2$ conforme o corpo se afasta do planeta. Precisamos então da expressão exata da **energia potencial gravitacional**.`,
        },
        {
          type: "intuition",
          title: "Por que a energia potencial gravitacional é negativa?",
          text: r`Por convenção, escolhemos o zero da energia potencial ($U = 0$) no **infinito** ($r \to \infty$), onde os dois corpos estão longe demais para se puxarem. Como a gravidade é atrativa, aproximar-se de um planeta é como descer para o fundo de um poço: quanto menor o $r$, mais fundo você está — e por isso $U$ fica **negativa**.`,
        },
        {
          type: "formula",
          title: "Energia potencial, cinética e mecânica em órbita circular",
          text: r`$$U(r) = -\frac{GMm}{r} \qquad K = \frac{1}{2}mv^2 = \frac{GMm}{2r} \qquad E = K + U = -\frac{GMm}{2r}$$`,
        },
        {
          type: "text",
          text: r`Repare de onde sai esse $K$: basta trocar $v^2 = \dfrac{GM}{r}$ (da órbita circular) dentro de $\frac{1}{2}mv^2$. Somando $K + U = \dfrac{GMm}{2r} - \dfrac{GMm}{r}$, sobra exatamente $E = -\dfrac{GMm}{2r}$. Isso gera duas relações muito úteis de cabeça:`,
        },
        {
          type: "list",
          items: [
            r`**$K = -E$:** a energia cinética é o módulo da energia mecânica total.`,
            r`**$U = 2E$ (ou $U = -2K$):** a energia potencial negativa tem o dobro do tamanho da cinética.`,
          ],
        },
        {
          type: "compare",
          title: "O sinal de E diz se o corpo está preso ou livre",
          left: {
            label: "E < 0 (sistema ligado)",
            tone: "good",
            items: [
              r`O corpo não tem energia suficiente para chegar ao infinito ($U=0$).`,
              r`Fica preso em órbita fechada (circular ou elíptica) ao redor do astro.`,
              r`Quanto mais fundo (menor $r$), mais negativa é $E$.`,
            ],
          },
          right: {
            label: "E ≥ 0 (escapa do astro)",
            tone: "neutral",
            items: [
              r`$E = 0$: atinge o infinito parando exatamente no limite (trajetória parabólica).`,
              r`$E > 0$: chega ao infinito ainda com velocidade sobrando (trajetória hiperbólica).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**O paradoxo do satélite:** para subir um satélite para uma órbita mais alta ($r_2 > r_1$), é preciso **dar energia** ($\Delta E > 0$, já que $E$ fica menos negativa) — mas na órbita mais alta ele fica **mais lento** ($K = \frac{GMm}{2r}$ diminui). Pelo mesmo motivo, se o arrasto da atmosfera *tira* energia do satélite, ele cai para um $r$ menor e acaba **acelerando**!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Energia para mudar de órbita",
          open: true,
          statement: r`Quanta energia é necessária para transferir um satélite de $m = 1000\text{ kg}$ de uma órbita circular de raio $r_1 = 7{,}0\cdot10^6\text{ m}$ para outra de raio $r_2 = 1{,}4\cdot10^7\text{ m}$ em torno da Terra ($GM = 3{,}986\cdot10^{14}\ \text{m}^3/\text{s}^2$)?`,
          understand: r`A energia gasta na transferência é a variação da energia mecânica total $\Delta E = E_2 - E_1$ entre as duas órbitas circulares. Cuidado redobrado com o sinal negativo de $E$!`,
          steps: [
            r`**Escreva $\Delta E = E_2 - E_1$ usando $E = -\dfrac{GMm}{2r}$:** $$\Delta E = \left(-\frac{GMm}{2r_2}\right) - \left(-\frac{GMm}{2r_1}\right) = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right).$$`,
            r`**Calcule o fator $\dfrac{GMm}{2}$:** $$\frac{3{,}986\cdot10^{14}\cdot 1000}{2} = 1{,}993\cdot10^{17}\ \text{J}\cdot\text{m}.$$`,
            r`**Calcule a diferença dos inversos dos raios** (note que $r_2 = 2r_1$): $$\frac{1}{7{,}0\cdot10^6} - \frac{1}{1{,}4\cdot10^7} = \frac{2 - 1}{1{,}4\cdot10^7} \approx 7{,}14\cdot10^{-8}\ \text{m}^{-1}.$$`,
            r`**Multiplique os dois fatores:** $$\Delta E = 1{,}993\cdot10^{17}\cdot 7{,}14\cdot10^{-8} \approx 1{,}42\cdot10^{10}\ \text{J}.$$`,
          ],
          answer: r`$\Delta E \approx 1{,}4\cdot10^{10}\text{ J}$ (energia positiva: precisa ser fornecida pelos motores)`,
          pitfalls: [
            r`Calcular só $\Delta U$ em vez de $\Delta E$: ao subir de órbita, a energia cinética diminui, então parte da energia potencial vem da própria perda de velocidade — por isso o fator é $\frac{GMm}{2}$, e não $GMm$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Quando um satélite passa de uma órbita circular baixa para uma órbita circular mais alta, o que acontece com sua energia cinética $K$ e com sua energia mecânica total $E$?`,
          options: [
            {
              label: r`$K$ aumenta e $E$ aumenta`,
              feedback: r`Cuidado! Na órbita mais alta, $v = \sqrt{GM/r}$ é menor, então $K$ diminui.`,
            },
            {
              label: r`$K$ diminui e $E$ aumenta (fica menos negativa)`,
              correct: true,
              feedback: r`Exato! Como $r$ cresce, $K = \frac{GMm}{2r}$ diminui, mas $E = -\frac{GMm}{2r}$ se aproxima de zero (ou seja, aumenta). Por isso os motores precisam fornecer energia para subir.`,
            },
            {
              label: r`$K$ diminui e $E$ diminui`,
              feedback: r`Quase: $K$ realmente diminui, mas como $E$ tem um sinal de menos na frente, dividir um número negativo por um $r$ maior faz $E$ **aumentar** (ficar menos negativa).`,
            },
          ],
        },
      ],
    },
    {
      id: "escape",
      title: "Velocidade de escape",
      blocks: [
        {
          type: "text",
          text: r`Imagine lançar um foguete da superfície de um planeta e desligar os motores imediatamente (desprezando a resistência do ar). Qual deve ser a velocidade inicial mínima para que a gravidade **nunca consiga puxá-lo de volta**?`,
        },
        {
          type: "intuition",
          title: "Chegar ao infinito com o tanque zerado",
          text: r`Escapar "na conta" significa chegar ao infinito ($r \to \infty$, onde $U = 0$) justamente quando a velocidade zera ($K = 0$). Logo, a energia mecânica total precisa ser $E = 0$ desde a partida!`,
        },
        {
          type: "formula",
          title: "Velocidade de escape",
          text: r`$$\frac{1}{2}mv_e^2 - \frac{GMm}{R} = 0 \implies v_e = \sqrt{\frac{2GM}{R}}$$ Na Terra, $v_e \approx 11{,}2\ \text{km/s}$. Comparando com a velocidade orbital circular $v_{\text{orb}} = \sqrt{\dfrac{GM}{r}}$, vemos que, partindo de uma órbita circular, $v_e = \sqrt{2}\,v_{\text{orb}}$.`,
        },
        {
          type: "recipe",
          title: "Como resolver problemas de lançamento vertical e escape",
          steps: [
            r`**Esqueça $mgh$ e $v^2 = 2gh$** sempre que a altura for grande comparada ao raio $R$: eles só valem perto do chão. Use **conservação da energia mecânica**: $\frac{1}{2}mv_1^2 - \frac{GMm}{r_1} = \frac{1}{2}mv_2^2 - \frac{GMm}{r_2}$.`,
            r`**Corte a massa $m$** do projétil de todos os termos antes de fazer conta.`,
            r`**Identifique a condição final:** se quer altura máxima, faça $v_2 = 0$ em $r_2 = R + h$; se quer escapar de vez, faça $E_{\text{final}} = 0$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Lançamento com metade da velocidade de escape",
          open: true,
          statement: r`Um projétil é lançado verticalmente da superfície de um planeta de raio $R$ com velocidade inicial $v_0 = \frac{1}{2}v_e$ (metade da velocidade de escape). Sem atrito, até que altura máxima $h$ ele sobe?`,
          understand: r`Como $v_0 < v_e$, o projétil não escapa: ele sobe até parar ($v_2 = 0$) a uma distância $r_{\text{máx}} = R + h$ do centro. Usamos conservação de energia expressando $v_0^2$ em função de $\frac{GM}{R}$.`,
          steps: [
            r`**Relacione $v_0^2$ com $GM/R$:** como $v_e^2 = \dfrac{2GM}{R}$, metade dessa velocidade ao quadrado dá $$v_0^2 = \left(\frac{v_e}{2}\right)^2 = \frac{v_e^2}{4} = \frac{1}{4}\cdot\frac{2GM}{R} = \frac{GM}{2R}.$$`,
            r`**Monte a conservação de energia** entre a superfície ($r_1 = R$) e o ponto mais alto ($r_2 = r_{\text{máx}}$, $v_2 = 0$), já cancelando $m$: $$\frac{1}{2}v_0^2 - \frac{GM}{R} = 0 - \frac{GM}{r_{\text{máx}}}.$$`,
            r`**Substitua $v_0^2 = \dfrac{GM}{2R}$ e resolva para $r_{\text{máx}}$:** $$\frac{GM}{4R} - \frac{GM}{R} = -\frac{GM}{r_{\text{máx}}} \implies -\frac{3GM}{4R} = -\frac{GM}{r_{\text{máx}}} \implies r_{\text{máx}} = \frac{4}{3}R.$$`,
            r`**Ache a altura $h$ acima da superfície:** $$h = r_{\text{máx}} - R = \frac{4}{3}R - R = \frac{R}{3}.$$`,
          ],
          answer: r`$h = \dfrac{R}{3}$`,
          pitfalls: [
            r`Responder $r_{\text{máx}} = \frac{4}{3}R$ quando a pergunta pede a **altura** $h$ acima da superfície.`,
            r`Tentar usar $v^2 = 2gh$: daria $h = \frac{v_0^2}{2g} = \frac{R}{4}$ (errado, porque $g$ diminui durante a subida).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um satélite já está em órbita circular com velocidade $v$. Por qual fator precisamos multiplicar a velocidade dele para que ele escape para o infinito?`,
          options: [
            {
              label: r`Por $2$`,
              feedback: r`Não é preciso dobrar a velocidade — basta dobrar a energia cinética! Como $K \propto v^2$, dobrar $K$ exige multiplicar $v$ por $\sqrt{2}$.`,
            },
            {
              label: r`Por $\sqrt{2}$`,
              correct: true,
              feedback: r`Isso mesmo! Na órbita circular, $v_{\text{orb}} = \sqrt{GM/r}$; a velocidade de escape naquele mesmo raio é $v_e = \sqrt{2GM/r} = \sqrt{2}\,v_{\text{orb}}$.`,
            },
            {
              label: r`Por $1/\sqrt{2}$`,
              feedback: r`Isso reduziria a velocidade; para escapar, o satélite precisa *ganhar* velocidade até anular sua energia negativa.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule a velocidade de escape da Terra.`,
        hint: r`$\sqrt{2GM/R}$.`,
        steps: [r`$\sqrt{\frac{2\cdot3{,}986\cdot10^{14}}{6{,}37\cdot10^6}}=\sqrt{1{,}25\cdot10^8}$.`],
        answer: r`$\approx11{,}2$ km/s`,
      },
      {
        statement: r`Numa órbita circular, como se relacionam $K$, $U$ e $E$?`,
        hint: r`$K=\frac{GMm}{2r}$.`,
        steps: [r`$E=-K$ e $U=-2K=2E$.`],
        answer: r`$K=-E$ e $U=2E$`,
      },
      {
        statement: r`O que significa a energia mecânica de um satélite ser negativa?`,
        hint: r`O zero de $U$ é no infinito.`,
        steps: [r`Ele não tem energia para chegar ao infinito: está ligado.`],
        answer: r`Está preso ao astro (órbita ligada)`,
      },
    ],
    [
      {
        statement: r`Ache a energia mecânica de um satélite de $1000$ kg a $400$ km de altura ($r=6{,}77\cdot10^6$ m).`,
        hint: r`$-\frac{GMm}{2r}$.`,
        steps: [r`$-\frac{3{,}986\cdot10^{17}}{1{,}354\cdot10^7}$.`],
        answer: r`$\approx-2{,}94\cdot10^{10}$ J`,
      },
      {
        statement: r`Calcule a velocidade de escape da Lua ($GM=4{,}90\cdot10^{12}$ m³/s², $R=1{,}74\cdot10^6$ m).`,
        hint: r`$\sqrt{2GM/R}$.`,
        steps: [r`$\sqrt{5{,}63\cdot10^6}$.`],
        answer: r`$\approx2{,}4$ km/s`,
      },
      {
        statement: r`O arrasto da atmosfera tira energia de um satélite. A velocidade dele aumenta ou diminui?`,
        hint: r`$K=-E$.`,
        steps: [r`$E$ fica mais negativa, então $K=-E$ aumenta: o satélite desce e fica **mais rápido**.`],
        answer: r`Aumenta (paradoxo do satélite)`,
      },
    ],
    [
      {
        statement: r`Um projétil é lançado verticalmente com $v^2=\frac{GM}R$ (metade da energia de escape). Até que altura sobe?`,
        hint: r`$\frac12v^2-\frac{GM}R=-\frac{GM}r$.`,
        steps: [r`$\frac{GM}{2R}-\frac{GM}R=-\frac{GM}{2R}=-\frac{GM}r$: $r=2R$.`],
        answer: r`Altura igual a um raio da Terra`,
        pitfalls: [r`Usar $h=\frac{v^2}{2g}$, que vale só para alturas pequenas: daria $\frac R2$.`],
      },
      {
        statement: r`Um satélite a $400$ km ($v=7{,}67$ km/s) quer escapar da Terra. Quanto precisa acrescentar de velocidade?`,
        hint: r`Da órbita, $v_e=\sqrt2\,v$.`,
        steps: [r`$1{,}414\cdot7{,}67\approx10{,}85$ km/s.`],
        answer: r`$\approx3{,}2$ km/s a mais`,
      },
      {
        statement: r`Quanta energia é preciso dar a um corpo de massa $m$ na superfície (ignorando a rotação) para pô-lo em órbita circular de raio $2R$?`,
        hint: r`$E_{\text{órbita}}-E_{\text{superfície}}$, com $E_{\text{superfície}}=-\frac{GMm}R$.`,
        steps: [r`$-\frac{GMm}{4R}+\frac{GMm}R=\frac34\cdot\frac{GMm}R$.`],
        answer: r`$\dfrac{3GMm}{4R}$`,
      },
    ],
    [
      {
        statement: r`Que raio teria o Sol se fosse comprimido até a velocidade de escape igualar a da luz ($GM_S=1{,}327\cdot10^{20}$ m³/s²)?`,
        hint: r`$R=\frac{2GM}{c^2}$.`,
        steps: [r`$\frac{2\cdot1{,}327\cdot10^{20}}{9\cdot10^{16}}$.`],
        answer: r`$\approx3$ km (raio de um buraco negro com a massa do Sol)`,
      },
      {
        statement: r`Mostre que, numa órbita circular, $K=\frac{GMm}{2r}$.`,
        hint: r`Use $v^2=\frac{GM}r$.`,
        steps: [r`$K=\frac12mv^2=\frac12m\frac{GM}r$.`],
        answer: r`$K=\dfrac{GMm}{2r}$`,
      },
      {
        statement: r`Mostre que a velocidade de escape a partir de uma órbita circular é $\sqrt2$ vezes a velocidade orbital.`,
        hint: r`Compare $\sqrt{2GM/r}$ com $\sqrt{GM/r}$.`,
        steps: [r`$\frac{v_e}{v}=\sqrt{\frac{2GM/r}{GM/r}}=\sqrt2$.`],
        answer: r`$v_e=\sqrt2\,v$`,
      },
    ],
  ],
  moreTopics: ["Energia potencial gravitacional", "Velocidade de escape"],
};

export const leisDeKepler: Lesson = {
  slug: "leis-de-kepler",
  title: "Leis de Kepler",
  summary:
    "As três leis do movimento planetário: órbitas elípticas, áreas iguais em tempos iguais e T² proporcional a a³.",
  goals: [
    "enunciar e aplicar as três leis de Kepler",
    "relacionar velocidades no periélio e no afélio",
    "usar a terceira lei para períodos, distâncias e massas",
  ],
  sections: [
    {
      id: "leis",
      title: "As três leis",
      blocks: [
        {
          type: "text",
          text: r`Antes mesmo de Newton formular a gravitação universal, Johannes Kepler analisou décadas de medições astronômicas e resumiu o movimento dos planetas em três leis empíricas. Mais tarde, Newton mostrou que todas elas são consequência direta de uma força central que cai com $1/r^2$.`,
        },
        {
          type: "list",
          items: [
            r`**1ª Lei (Órbitas):** os planetas descrevem **elipses**, com o Sol em um dos focos (a circunferência é o caso particular em que os dois focos coincidem). O ponto mais próximo do Sol é o **periélio** ($r_p$); o mais distante é o **afélio** ($r_a$).`,
            r`**2ª Lei (Áreas):** a linha que liga o Sol ao planeta varre **áreas iguais em tempos iguais**. Consequência: perto do Sol o planeta anda **mais rápido**; longe, anda **mais devagar**.`,
            r`**3ª Lei (Períodos):** o quadrado do período orbital é proporcional ao cubo do semieixo maior $a$: $T^2 \propto a^3$.`,
          ],
        },
        {
          type: "formula",
          title: "As equações de Kepler (conectadas à Física de Newton)",
          text: r`$$v_p\,r_p = v_a\,r_a \qquad a = \frac{r_p + r_a}{2} \qquad T^2 = \frac{4\pi^2}{GM}\,a^3$$`,
        },
        {
          type: "list",
          items: [
            r`**$r_p$ e $r_a$:** distâncias mínima e máxima ao astro central; a média aritmética deles é o semieixo maior $a$.`,
            r`**$v_p$ e $v_a$:** velocidades nos extremos (periélio e afélio).`,
            r`**$M$:** massa do **astro central** (o que está no foco, não o planeta que orbita).`,
          ],
        },
        {
          type: "intuition",
          title: "De onde vêm a 2ª e a 3ª leis?",
          text: r`A força gravitacional aponta sempre para o Sol, logo **não faz torque** em relação a ele — e, sem torque, o **momento angular** $L = mrv\sen\theta$ é constante! No periélio e no afélio a velocidade é perpendicular ao raio ($\sen 90^\circ = 1$), simplificando diretamente para $v_p r_p = v_a r_a$. Já a 3ª lei é a mesma equação de período das órbitas circulares que vimos antes, trocando o raio $r$ pelo semieixo maior $a$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Periélio, afélio e semieixo maior de um cometa",
          open: true,
          statement: r`Um cometa passa pelo periélio a $r_p = 0{,}5\text{ UA}$ do Sol com velocidade $v_p = 60\ \text{km/s}$ e se afasta até o afélio em $r_a = 3{,}5\text{ UA}$. Calcule a velocidade no afélio $v_a$ e o semieixo maior $a$ da órbita.`,
          understand: r`Para relacionar as velocidades nos dois extremos da elipse, usamos a conservação do momento angular ($v_p r_p = v_a r_a$). Já o semieixo maior $a$ é simplesmente a média entre $r_p$ e $r_a$.`,
          steps: [
            r`**Aplique $v_p r_p = v_a r_a$** (repare que as unidades de distância se cancelam, então não precisa converter UA para metros!): $$v_a = v_p\,\frac{r_p}{r_a} = 60\cdot\frac{0{,}5}{3{,}5} = \frac{60}{7} \approx 8{,}57\ \text{km/s}.$$`,
            r`**Calcule o semieixo maior $a$:** $$a = \frac{r_p + r_a}{2} = \frac{0{,}5 + 3{,}5}{2} = 2{,}0\text{ UA}.$$`,
          ],
          answer: r`$v_a \approx 8{,}57\ \text{km/s}$ e $a = 2{,}0\text{ UA}$`,
          takeaway: r`Em $v_p r_p = v_a r_a$, como é uma igualdade de produtos, você pode manter $r$ em UA ou km e $v$ em km/s sem precisar converter para o SI.`,
        },
        {
          type: "checkpoint",
          question: r`Quando um planeta se move do afélio em direção ao periélio, o que acontece com sua **velocidade** e com seu **momento angular** em relação ao Sol?`,
          options: [
            {
              label: r`A velocidade aumenta e o momento angular também aumenta`,
              feedback: r`A velocidade aumenta mesmo, mas o momento angular fica **constante** porque a gravidade aponta para o Sol (torque nulo).`,
            },
            {
              label: r`A velocidade aumenta e o momento angular permanece constante`,
              correct: true,
              feedback: r`Perfeito! Como $L = mrv\sen\theta$ é constante e $r$ diminui ao se aproximar do Sol, $v$ precisa aumentar para compensar.`,
            },
            {
              label: r`A velocidade diminui e o momento angular permanece constante`,
              feedback: r`Ao se aproximar do Sol ($r$ menor), a velocidade precisa **aumentar** para varrer a mesma área no mesmo tempo (2ª lei).`,
            },
          ],
        },
      ],
    },
    {
      id: "unidades",
      title: "Atalho com anos e UA",
      blocks: [
        {
          type: "text",
          text: r`Fazer contas com $G = 6{,}67\cdot10^{-11}$, massa do Sol em kg e distâncias em metros dá trabalho à toa. Para qualquer corpo orbitando o **Sol**, existe um atalho limpo usando duas unidades astronômicas:`,
        },
        {
          type: "formula",
          title: "3ª Lei de Kepler em anos e UA (exclusiva para o Sol)",
          text: r`Medindo $T$ em **anos terrestres** e $a$ em **unidades astronômicas** ($1\text{ UA} =$ distância média Terra–Sol), a constante $\dfrac{4\pi^2}{GM_{\text{Sol}}}$ vale exatamente $1$: $$T^2 = a^3 \qquad (T\text{ em anos, }a\text{ em UA})$$`,
        },
        {
          type: "intuition",
          title: "Por que a constante vira 1?",
          text: r`Porque a própria Terra orbita o Sol com $T = 1\text{ ano}$ e $a = 1\text{ UA}$! Substituindo na 3ª lei, $\dfrac{4\pi^2}{GM_{\text{Sol}}} = \dfrac{T^2}{a^3} = \dfrac{1^2}{1^3} = 1\ \text{ano}^2/\text{UA}^3$.`,
        },
        {
          type: "compare",
          title: "Quando T² = a³ funciona vs. Quando NÃO funciona",
          left: {
            label: "Pode usar direto",
            tone: "good",
            items: [
              r`Planetas, asteroides e cometas orbitando o **Sol**: $T^2 = a^3$ (em anos e UA).`,
              r`Dois corpos orbitando **qualquer outro astro comum** (ex.: duas luas de Júpiter): use a razão $\left(\dfrac{T_2}{T_1}\right)^2 = \left(\dfrac{a_2}{a_1}\right)^3$ em qualquer unidade coerente.`,
            ],
          },
          right: {
            label: "Proibido (erro clássico)",
            tone: "bad",
            items: [
              r`Jogar satélites da **Terra** ou luas de **Júpiter** direto em $T^2 = a^3$ (anos e UA).`,
              r`Misturar $T$ em dias de um lado e $T$ em anos do outro na fórmula da razão.`,
              r`Achar que o período depende da massa do planeta que orbita.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Quanto dura o ano de Marte?",
          open: true,
          statement: r`Marte orbita o Sol com semieixo maior $a = 1{,}52\text{ UA}$. Qual é o seu período orbital em anos terrestres?`,
          understand: r`Como Marte orbita o Sol e $a$ já está em UA, podemos usar o atalho $T^2 = a^3$ diretamente.`,
          steps: [
            r`**Eleve $a$ ao cubo:** $$T^2 = (1{,}52)^3 \approx 3{,}51.$$`,
            r`**Tire a raiz quadrada:** $$T = \sqrt{3{,}51} = 1{,}52^{3/2} \approx 1{,}87\text{ anos}.$$`,
          ],
          answer: r`$T \approx 1{,}9$ ano terrestre`,
          takeaway: r`Para isolar $T$, faça $T = a^{3/2}$; para isolar $a$, faça $a = T^{2/3}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Comparando duas luas de um mesmo planeta",
          open: true,
          statement: r`Um exoplaneta desconhecido tem duas luas em órbitas circulares: a lua A tem raio $a_1 = 2{,}0\cdot10^5\text{ km}$ e período $T_1 = 2{,}0\text{ dias}$; a lua B tem raio $a_2 = 8{,}0\cdot10^5\text{ km}$. Qual é o período $T_2$ da lua B?`,
          understand: r`Não sabemos a massa do exoplaneta e não estamos orbitando o Sol — então $T^2 = a^3$ não serve. Como as duas luas orbitam o **mesmo** astro central, a razão $T^2/a^3$ é a mesma para ambas.`,
          steps: [
            r`**Monte a razão entre os dois períodos:** $$\left(\frac{T_2}{T_1}\right)^2 = \left(\frac{a_2}{a_1}\right)^3.$$`,
            r`**Calcule a razão dos raios:** $$\frac{a_2}{a_1} = \frac{8{,}0\cdot10^5}{2{,}0\cdot10^5} = 4.$$`,
            r`**Resolva para $T_2$:** $$\frac{T_2}{T_1} = 4^{3/2} = (\sqrt{4})^3 = 2^3 = 8 \implies T_2 = 8\cdot 2{,}0\text{ dias} = 16\text{ dias}.$$`,
          ],
          answer: r`$T_2 = 16\text{ dias}$`,
          pitfalls: [
            r`Tentar converter tudo para metros e segundos para usar $G$ sem necessidade — na forma de razão, basta que $a_1, a_2$ estejam na mesma unidade e $T_1, T_2$ também.`,
          ],
        },
        {
          type: "warning",
          text: r`A massa do planeta ou satélite que está orbitando **não entra** na 3ª Lei de Kepler (desde que seja muito menor que a do astro central). Um satélite minúsculo e um planeta gigante na mesma distância $a$ do Sol têm exatamente o mesmo período!`,
        },
        {
          type: "checkpoint",
          question: r`Um exoplaneta orbita uma estrela que tem o **dobro** da massa do Sol, a uma distância $a = 1\text{ UA}$. O período orbital dele será igual a $1\text{ ano}$?`,
          options: [
            {
              label: r`Sim, porque pela 3ª lei $T^2 = a^3 = 1^3 = 1$ ano`,
              feedback: r`Armadilha! A forma simplificada $T^2 = a^3$ só vale para o **Sol** ($M = M_{\text{Sol}}$). Quando muda a massa da estrela central, muda a constante $\frac{4\pi^2}{GM}$.`,
            },
            {
              label: r`Não — como a estrela tem o dobro da massa, o período será menor ($T = 1/\sqrt{2}\text{ ano}$)`,
              correct: true,
              feedback: r`Exato! Pela forma completa $T^2 = \frac{4\pi^2}{GM}a^3$, dobrar $M$ reduz $T^2$ à metade, então $T = 1/\sqrt{2} \approx 0{,}71\text{ ano}$.`,
            },
            {
              label: r`Depende da massa do exoplaneta`,
              feedback: r`A massa do planeta que orbita não entra na fórmula do período — só importa a massa $M$ da estrela central.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Um planeta está a $4$ UA do Sol. Qual o período?`,
        hint: r`$T^2=a^3$.`,
        steps: [r`$T=\sqrt{64}$.`],
        answer: r`$8$ anos`,
      },
      {
        statement: r`Um cometa tem periélio a $1$ UA e afélio a $3$ UA. Compare as velocidades.`,
        hint: r`$v_pr_p=v_ar_a$.`,
        steps: [r`$v_p=3v_a$.`],
        answer: r`No periélio é $3$ vezes mais rápido`,
      },
      {
        statement: r`Qual lei de Kepler explica que um planeta anda mais rápido perto do Sol?`,
        hint: r`Áreas iguais em tempos iguais.`,
        steps: [r`Perto do Sol, o raio é curto: para varrer a mesma área, precisa andar mais.`],
        answer: r`A 2ª lei`,
      },
    ],
    [
      {
        statement: r`Um asteroide leva $27$ anos para dar uma volta no Sol. Qual o semieixo maior?`,
        hint: r`$a=T^{2/3}$.`,
        steps: [r`$27^{2/3}=9$.`],
        answer: r`$9$ UA`,
      },
      {
        statement: r`A Terra fica a $1{,}471\cdot10^{11}$ m do Sol no periélio e $1{,}521\cdot10^{11}$ m no afélio. Qual a razão entre as velocidades?`,
        hint: r`$\frac{v_p}{v_a}=\frac{r_a}{r_p}$.`,
        steps: [r`$\frac{1{,}521}{1{,}471}$.`],
        answer: r`$\approx1{,}034$`,
      },
      {
        statement: r`Pela 3ª lei, use o geoestacionário ($a=42\,200$ km, $T=1$ dia) para estimar o período da Lua ($a=384\,000$ km).`,
        hint: r`Os dois orbitam a Terra: $\frac{T^2}{a^3}$ é o mesmo.`,
        steps: [r`$\frac{384\,000}{42\,200}\approx9{,}1$; $T=9{,}1^{3/2}\approx27{,}4$ dias.`],
        answer: r`$\approx27$ dias`,
      },
    ],
    [
      {
        statement: r`O cometa Halley tem período de $76$ anos e periélio a $0{,}59$ UA. Qual o afélio?`,
        hint: r`$a=76^{2/3}$ e $r_a=2a-r_p$.`,
        steps: [r`$a\approx17{,}9$ UA; $r_a=35{,}8-0{,}59$.`],
        answer: r`$\approx35$ UA (além de Netuno)`,
      },
      {
        statement: r`Por que a 3ª lei, na forma $T^2=a^3$ (anos, UA), não vale para os satélites de Júpiter?`,
        hint: r`A constante depende do astro central.`,
        steps: [r`$T^2=\frac{4\pi^2}{GM}a^3$: com Júpiter no centro, $M$ é outra e a constante muda.`],
        answer: r`A constante $\frac{4\pi^2}{GM}$ depende da massa do astro central`,
      },
      {
        statement: r`Dois planetas do mesmo sistema têm $a_1=1$ UA e $a_2=2$ UA. Qual a razão entre os períodos?`,
        hint: r`$T\propto a^{3/2}$.`,
        steps: [r`$2^{3/2}=2\sqrt2$.`],
        answer: r`$T_2\approx2{,}83\,T_1$`,
      },
    ],
    [
      {
        statement: r`Deduza a 3ª lei de Kepler para órbitas circulares a partir da gravitação de Newton.`,
        hint: r`Gravidade $=$ força centrípeta e $v=\frac{2\pi r}T$.`,
        steps: [r`$\dfrac{GM}{r^2}=\dfrac{4\pi^2r}{T^2}$, então $T^2=\dfrac{4\pi^2}{GM}r^3$.`],
        answer: r`$T^2=\dfrac{4\pi^2}{GM}r^3$`,
      },
      {
        statement: r`Mostre que a 2ª lei vem da conservação do momento angular.`,
        hint: r`A área varrida em $dt$ é $\frac12r^2\,d\theta$.`,
        steps: [
          r`$\frac{dA}{dt}=\frac12r^2\frac{d\theta}{dt}=\frac{L}{2m}$, com $L=mr^2\frac{d\theta}{dt}$.`,
          r`A gravidade aponta para o Sol: torque zero, $L$ constante, então $\frac{dA}{dt}$ é constante.`,
        ],
        answer: r`$\dfrac{dA}{dt}=\dfrac L{2m}$, constante`,
      },
      {
        statement: r`Usando energia e momento angular, mostre que a velocidade no periélio é $v_p=\sqrt{\dfrac{2GM\,r_a}{r_p(r_a+r_p)}}$.`,
        hint: r`$\frac12v_p^2-\frac{GM}{r_p}=\frac12v_a^2-\frac{GM}{r_a}$ e $v_a=v_p\frac{r_p}{r_a}$.`,
        steps: [
          r`$\frac12v_p^2\left(1-\frac{r_p^2}{r_a^2}\right)=GM\left(\frac1{r_p}-\frac1{r_a}\right)=GM\frac{r_a-r_p}{r_pr_a}$.`,
          r`$1-\frac{r_p^2}{r_a^2}=\frac{(r_a-r_p)(r_a+r_p)}{r_a^2}$, então $v_p^2=\dfrac{2GM\,r_a}{r_p(r_a+r_p)}$.`,
        ],
        answer: r`$v_p=\sqrt{\dfrac{2GM\,r_a}{r_p(r_a+r_p)}}$`,
      },
    ],
  ],
  moreTopics: ["Leis de Kepler", "Gravitação", "Órbitas"],
};
