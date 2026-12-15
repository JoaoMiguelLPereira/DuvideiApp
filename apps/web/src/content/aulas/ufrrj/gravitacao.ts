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
      title: "Lei da gravitação universal",
      blocks: [
        {
          type: "formula",
          title: "Newton",
          text: r`$$F=G\,\frac{m_1m_2}{r^2}\qquad G=6{,}67\cdot10^{-11}\ \text{N·m}^2/\text{kg}^2$$ Atrativa, na linha que une os corpos. Para esferas, $r$ é a distância entre os **centros**.`,
        },
        {
          type: "formula",
          title: "Campo gravitacional",
          text: r`$$\vec g=\frac{\vec F}{m}\qquad g=\frac{GM}{r^2}\ \ (\text{fora de uma esfera de massa }M)$$ Na superfície da Terra, $g=\dfrac{GM}{R^2}\approx9{,}8$ m/s². Vários corpos: os campos se **somam como vetores**.`,
        },
        {
          type: "warning",
          text: r`$g$ cai com o **quadrado** da distância ao centro: a uma altura igual a um raio da Terra ($r=2R$), $g$ é $\frac14$ do valor na superfície, e não a metade.`,
        },
      ],
    },
    {
      id: "dentro",
      title: "Dentro de um planeta",
      blocks: [
        {
          type: "text",
          text: r`Dentro de uma esfera **uniforme**, só a massa mais interna que o ponto atrai (as camadas de fora se cancelam). Como essa massa é $M\frac{r^3}{R^3}$, $$g(r)=\frac{GM}{R^3}\,r\qquad(r\le R):$$ cresce linearmente do centro (onde é zero) até a superfície.`,
        },
        {
          type: "example",
          statement: r`Calcule $g$ na Lua ($M=7{,}35\cdot10^{22}$ kg, $R=1{,}74\cdot10^6$ m).`,
          steps: [r`$g=\dfrac{6{,}67\cdot10^{-11}\cdot7{,}35\cdot10^{22}}{(1{,}74\cdot10^6)^2}=\dfrac{4{,}90\cdot10^{12}}{3{,}03\cdot10^{12}}$.`],
          answer: r`$\approx1{,}62$ m/s², cerca de $\frac16$ do da Terra`,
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
          type: "formula",
          title: "Velocidade e período",
          text: r`$$\frac{GMm}{r^2}=\frac{mv^2}{r}\ \Rightarrow\ v=\sqrt{\frac{GM}{r}}\qquad T=\frac{2\pi r}v=2\pi\sqrt{\frac{r^3}{GM}}$$ Nada disso depende da massa $m$ do satélite.`,
        },
        {
          type: "example",
          statement: r`Ache a velocidade e o período de uma órbita a $400$ km de altura.`,
          steps: [
            r`$r=6{,}77\cdot10^6$ m; $v=\sqrt{\frac{3{,}986\cdot10^{14}}{6{,}77\cdot10^6}}\approx7670$ m/s.`,
            r`$T=\frac{2\pi\cdot6{,}77\cdot10^6}{7670}\approx5540$ s.`,
          ],
          answer: r`$\approx7{,}7$ km/s e $\approx92$ min (como a Estação Espacial)`,
        },
        {
          type: "warning",
          text: r`Astronautas em órbita não estão "sem gravidade": lá $g$ ainda é quase $9$ m/s². Eles flutuam porque eles e a nave estão **caindo juntos**, em queda livre.`,
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Geoestacionária e massa dos astros",
      blocks: [
        {
          type: "formula",
          title: "Massa a partir da órbita",
          text: r`$$M=\frac{4\pi^2r^3}{G\,T^2}$$ Basta medir o raio e o período de qualquer satélite.`,
        },
        {
          type: "text",
          text: r`Um satélite **geoestacionário** tem período de um dia e fica parado sobre o equador: $r^3=\frac{GMT^2}{4\pi^2}$ dá $r\approx4{,}22\cdot10^7$ m, cerca de $35\,800$ km de altura.`,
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
          type: "formula",
          title: "Potencial e órbita circular",
          text: r`$$U=-\frac{GMm}r\qquad K=\frac{GMm}{2r}\qquad E=K+U=-\frac{GMm}{2r}$$ O zero de $U$ fica no infinito, por isso ela é negativa. Numa órbita circular, $K=-E$ e $U=2E$.`,
        },
        {
          type: "text",
          text: r`$E<0$: o corpo está **preso** ao astro. Para subir de órbita, é preciso **dar** energia; curiosamente, a velocidade na órbita mais alta é **menor**.`,
        },
      ],
    },
    {
      id: "escape",
      title: "Velocidade de escape",
      blocks: [
        {
          type: "formula",
          title: "Escapar é chegar ao infinito com energia zero",
          text: r`$$\frac12mv_e^2-\frac{GMm}R=0\ \Rightarrow\ v_e=\sqrt{\frac{2GM}R}$$ Na Terra, $v_e\approx11{,}2$ km/s. De uma órbita circular, $v_e=\sqrt2\,v_{\text{orbital}}$.`,
        },
        {
          type: "example",
          statement: r`Quanta energia custa levar um satélite de $1000$ kg de uma órbita de raio $7\cdot10^6$ m para uma de $1{,}4\cdot10^7$ m?`,
          steps: [r`$\Delta E=\frac{GMm}2\left(\frac1{r_1}-\frac1{r_2}\right)=1{,}993\cdot10^{17}\cdot7{,}14\cdot10^{-8}$.`],
          answer: r`$\approx1{,}4\cdot10^{10}$ J`,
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
          type: "list",
          items: [
            r`**1ª (órbitas):** os planetas descrevem **elipses**, com o Sol num dos focos. O ponto mais próximo é o **periélio**; o mais distante, o **afélio**.`,
            r`**2ª (áreas):** a linha Sol–planeta varre **áreas iguais em tempos iguais**. Por isso o planeta anda mais rápido perto do Sol.`,
            r`**3ª (períodos):** $T^2\propto a^3$, onde $a$ é o semieixo maior. Com Newton: $$T^2=\frac{4\pi^2}{GM}\,a^3.$$`,
          ],
        },
        {
          type: "formula",
          title: "Periélio e afélio",
          text: r`A 2ª lei vem da conservação do momento angular (a gravidade não faz torque em relação ao Sol): $$v_p\,r_p=v_a\,r_a\qquad a=\frac{r_p+r_a}2.$$`,
        },
      ],
    },
    {
      id: "unidades",
      title: "Atalho com anos e UA",
      blocks: [
        {
          type: "text",
          text: r`Para planetas do Sistema Solar, medindo $T$ em **anos** e $a$ em **unidades astronômicas** (UA, a distância Terra–Sol), a constante vira $1$: $$T^2=a^3.$$`,
        },
        {
          type: "example",
          statement: r`Marte tem $a=1{,}52$ UA. Qual o seu ano?`,
          steps: [r`$T=1{,}52^{3/2}\approx1{,}87$.`],
          answer: r`$\approx1{,}9$ ano terrestre`,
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
