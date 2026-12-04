import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

/*
 * Gravitação (Física 1). Valores usados nas contas, salvo quando o enunciado
 * der outros: G = 6,67·10⁻¹¹ N·m²/kg², M_T = 5,97·10²⁴ kg, R_T = 6,37·10⁶ m,
 * GM_T = 3,99·10¹⁴ m³/s², g = 9,8 m/s².
 */

export const f1ForcaCampoGravitacional: Lesson = {
  slug: "forca-e-campo-gravitacional",
  title: "Força e Campo Gravitacional",
  summary: "A lei da gravitação universal, o campo gravitacional e como g muda com a altura.",
  goals: [
    "Calcular a força gravitacional entre duas massas",
    "Calcular o campo gravitacional de um planeta",
    "Ver como g varia com a altura e dentro do planeta",
  ],
  sections: [
    {
      id: "lei",
      title: "Lei da gravitação universal",
      blocks: [
        {
          type: "formula",
          title: "Lei de Newton da gravitação",
          text: r`$$F=\frac{GMm}{r^2},\qquad G=6{,}67\times10^{-11}\ \text{N·m}^2/\text{kg}^2$$ A força é sempre **atrativa**, ao longo da reta que liga as massas, e $r$ é a distância entre os **centros**.`,
        },
        {
          type: "text",
          text: r`Cada massa puxa a outra com a **mesma** força (terceira lei). A Terra puxa você com o seu peso, e você puxa a Terra com a mesma força; ela quase não se mexe porque a massa dela é enorme. Com várias massas, some as forças **como vetores** (superposição).`,
        },
        {
          type: "warning",
          text: r`Dobrar a distância divide a força por $4$, não por $2$. E a distância é entre centros: para um satélite a uma altura $h$, use $r=R+h$.`,
        },
      ],
    },
    {
      id: "campo",
      title: "Campo gravitacional",
      blocks: [
        {
          type: "formula",
          title: "Campo de um corpo esférico",
          text: r`$$g=\frac Fm=\frac{GM}{r^2}\quad(r\ge R)$$ Na superfície, $g_0=\dfrac{GM}{R^2}$, o que dá $GM=g_0R^2$: um atalho para não decorar $G$ e $M$. Acima da superfície, $g=g_0\left(\dfrac{R}{R+h}\right)^2$.`,
        },
        {
          type: "text",
          text: r`**Teorema das cascas:** uma casca esférica atrai quem está fora como se toda a massa estivesse no centro, e não exerce força nenhuma em quem está dentro. Por isso, dentro de um planeta de densidade uniforme, só conta a massa "abaixo" de você, e $g=g_0\dfrac rR$ cresce linearmente do centro até a superfície.`,
        },
        {
          type: "example",
          statement: r`A que altura acima da superfície $g$ vale a metade do valor na superfície?`,
          steps: [
            r`$\dfrac{g}{g_0}=\left(\dfrac{R}{r}\right)^2=\dfrac12\Rightarrow r=\sqrt2\,R$.`,
            r`$h=r-R=(\sqrt2-1)R\approx0{,}41\cdot6370$ km.`,
          ],
          answer: r`$h\approx2{,}6\times10^3$ km`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Força gravitacional entre duas massas de $10$ kg separadas por $1$ m.`, r`$F=\frac{Gm_1m_2}{r^2}$.`, [r`$F=6{,}67\times10^{-11}\cdot\frac{10\cdot10}{1^2}$.`], r`$6{,}67\times10^{-9}$ N (minúscula)`),
      ex(r`Se a distância entre duas massas dobra, o que acontece com a força gravitacional?`, r`$F\propto\frac1{r^2}$.`, [r`$\frac{1}{2^2}=\frac14$.`], r`Fica $4$ vezes menor`),
      ex(r`Calcule $g$ na superfície da Terra a partir de $G$, $M_T$ e $R_T$.`, r`$g=\frac{GM}{R^2}$.`, [r`$GM_T=6{,}67\times10^{-11}\cdot5{,}97\times10^{24}=3{,}98\times10^{14}$.`, r`$R_T^2=4{,}06\times10^{13}$; divida.`], r`$\approx9{,}8$ m/s²`),
      ex(r`Qual é a unidade de $G$ no SI?`, r`Isole $G$ em $F=\frac{GMm}{r^2}$.`, [r`$G=\frac{Fr^2}{Mm}$: N·m²/kg².`], r`N·m²/kg²`),
      ex(r`A Terra puxa você com $700$ N. Com que força você puxa a Terra?`, r`Terceira lei de Newton.`, [r`Ação e reação têm o mesmo módulo.`], r`$700$ N, apontando para você`),
    ],
    [
      ex(r`Quanto vale $g$ a uma altura igual a um raio terrestre ($h=R_T$)?`, r`$r=2R_T$.`, [r`$g=g_0\left(\frac{R}{2R}\right)^2=\frac{9{,}8}{4}$.`], r`$\approx2{,}45$ m/s²`),
      ex(r`Estime a massa da Terra sabendo só que $g=9{,}8$ m/s² e $R_T=6{,}37\times10^6$ m.`, r`$M=\frac{gR^2}{G}$.`, [r`$gR^2=9{,}8\cdot4{,}06\times10^{13}=3{,}98\times10^{14}$.`, r`Divida por $6{,}67\times10^{-11}$.`], r`$\approx5{,}97\times10^{24}$ kg`),
      ex(r`Um planeta tem o dobro da massa e o dobro do raio da Terra. Quanto vale $g$ na superfície dele?`, r`$g\propto\frac{M}{R^2}$.`, [r`$g=g_0\cdot\frac{2}{2^2}=\frac{g_0}2$.`], r`$\approx4{,}9$ m/s²`),
      ex(r`Uma pessoa de $60$ kg vai à Lua ($g_L=1{,}6$ m/s²). Qual é a massa e o peso dela lá?`, r`Massa não muda; peso é $mg$.`, [r`$P=60\cdot1{,}6$.`], r`Massa $60$ kg; peso $96$ N`),
      ex(r`Dois corpos de $50$ kg e $80$ kg estão a $0{,}5$ m. Qual é a aceleração que a força gravitacional dá ao de $50$ kg?`, r`$a=\frac{F}{m}=\frac{GM}{r^2}$, com $M$ o **outro** corpo.`, [r`$a=\frac{6{,}67\times10^{-11}\cdot80}{0{,}25}$.`], r`$\approx2{,}1\times10^{-8}$ m/s²`),
    ],
    [
      ex(r`A massa da Terra é $81$ vezes a da Lua, e a distância entre os centros é $3{,}84\times10^8$ m. Onde, na reta entre elas, a força gravitacional total sobre uma nave é nula?`, r`Iguale $\frac{GM_T}{x^2}=\frac{GM_L}{(d-x)^2}$.`, [r`$\frac{x}{d-x}=\sqrt{81}=9\Rightarrow x=0{,}9d$.`], r`A $3{,}46\times10^8$ m do centro da Terra`),
      ex(r`Duas massas iguais $m$ estão em $(-a,0)$ e $(a,0)$. Ache o campo gravitacional no ponto $(0,a)$.`, r`Cada uma está a $\sqrt2\,a$; as componentes em $x$ se cancelam.`, [r`Cada campo vale $\frac{Gm}{2a^2}$ e aponta para a sua massa.`, r`Componente em $y$ de cada um: $\frac{Gm}{2a^2}\cdot\frac{1}{\sqrt2}$, para baixo.`, r`Some as duas.`], r`$\dfrac{Gm}{\sqrt2\,a^2}$, apontando para a origem ($-\hat y$)`),
      ex(r`Supondo a Terra com densidade uniforme, quanto vale $g$ a meio caminho do centro ($r=R/2$)?`, r`Dentro: $g=g_0\frac rR$.`, [r`$g=9{,}8\cdot\frac12$.`], r`$\approx4{,}9$ m/s²`),
      ex(r`Calcule a densidade média da Terra.`, r`$\rho=\frac{M}{\frac43\pi R^3}$.`, [r`$\frac43\pi R^3=4{,}19\cdot2{,}58\times10^{20}=1{,}08\times10^{21}$ m³.`, r`$\rho=\frac{5{,}97\times10^{24}}{1{,}08\times10^{21}}$.`], r`$\approx5{,}5\times10^3$ kg/m³ (o dobro das rochas da crosta: o núcleo é denso)`),
      ex(r`Em quantos por cento o seu peso diminui no topo do Everest ($h=8{,}85$ km)?`, r`Para $h\ll R$: $\frac{g}{g_0}\approx1-\frac{2h}{R}$.`, [r`$\frac{2h}{R}=\frac{2\cdot8850}{6{,}37\times10^6}=2{,}8\times10^{-3}$.`], r`Cerca de $0{,}28\%$`),
    ],
    [
      ex(r`Um túnel reto atravessa a Terra (densidade uniforme, sem atrito) passando pelo centro. Quanto tempo uma pedra solta na boca leva para chegar ao outro lado?`, r`Dentro, $F=-\frac{mg_0}{R}x$: é um MHS.`, [r`$\omega=\sqrt{g_0/R}$, então $T=2\pi\sqrt{R/g_0}=2\pi\sqrt{\frac{6{,}37\times10^6}{9{,}8}}\approx5{,}07\times10^3$ s.`, r`A travessia é meio período.`], r`$\approx2{,}5\times10^3$ s $\approx42$ min`),
      ex(r`Qual é o campo gravitacional dentro de uma casca esférica oca e uniforme?`, r`Teorema das cascas.`, [r`As atrações das partes da casca se cancelam em qualquer ponto interno.`], r`Zero em todo o interior`),
      ex(r`Uma haste fina de massa $M$ e comprimento $L$ está no eixo $x$, de $x=0$ a $x=L$. Ache a força sobre uma massa $m$ no ponto $x=-d$.`, r`Some pedaços $dM=\frac ML\,dx$ a distância $d+x$.`, [r`$F=\int_0^L\frac{Gm\,M/L}{(d+x)^2}dx=\frac{GmM}{L}\left[\frac1d-\frac1{d+L}\right]$.`], r`$F=\dfrac{GMm}{d(d+L)}$, apontando para a haste`),
      ex(r`De quanto $g$ diminui ao subir $1$ km?`, r`$\Delta g\approx-\frac{2g_0h}{R}$.`, [r`$\frac{2\cdot9{,}8\cdot1000}{6{,}37\times10^6}$.`], r`$\approx3{,}1\times10^{-3}$ m/s² a menos`),
      ex(r`Um anel de massa $M$ e raio $a$ cria, no seu eixo, o campo $g(z)=\dfrac{GMz}{(a^2+z^2)^{3/2}}$. Em que distância $z$ o campo é máximo?`, r`Derive e iguale a zero.`, [r`$g'(z)\propto(a^2+z^2)-3z^2=0$.`, r`$a^2=2z^2$.`], r`$z=\dfrac{a}{\sqrt2}$`),
    ],
  ],
  moreTopics: [],
};

export const f1OrbitasCirculares: Lesson = {
  slug: "orbitas-circulares",
  title: "Órbitas Circulares",
  summary: "Velocidade e período de satélites e planetas, órbita geoestacionária e imponderabilidade.",
  goals: [
    "Calcular a velocidade e o período de uma órbita circular",
    "Achar a massa do corpo central a partir de uma órbita",
    "Explicar a imponderabilidade",
  ],
  sections: [
    {
      id: "velocidade",
      title: "Velocidade e período",
      blocks: [
        {
          type: "text",
          text: r`Numa órbita circular, a gravidade é a força **centrípeta**: $\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}$. A massa $m$ do satélite cancela, então a velocidade orbital só depende de $M$ e de $r$.`,
        },
        {
          type: "formula",
          title: "Órbita circular de raio r",
          text: r`$$v=\sqrt{\frac{GM}{r}},\qquad T=\frac{2\pi r}{v}=2\pi\sqrt{\frac{r^3}{GM}}$$ Quanto mais longe, **mais devagar** e com período maior.`,
        },
        {
          type: "example",
          statement: r`Qual é a velocidade de um satélite em órbita rasante (logo acima da superfície, sem ar) e o seu período?`,
          steps: [
            r`Com $r=R$ e $GM=gR^2$: $v=\sqrt{gR}=\sqrt{9{,}8\cdot6{,}37\times10^6}\approx7{,}9$ km/s.`,
            r`$T=\frac{2\pi R}{v}=\frac{2\pi\cdot6{,}37\times10^6}{7{,}9\times10^3}\approx5{,}1\times10^3$ s.`,
          ],
          answer: r`$v\approx7{,}9$ km/s e $T\approx84$ min`,
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Geoestacionários e imponderabilidade",
      blocks: [
        {
          type: "text",
          text: r`Um satélite **geoestacionário** fica parado sobre um ponto do equador: o período dele é de um dia. Isso fixa o raio da órbita em cerca de $4{,}2\times10^7$ m, uns $36\,000$ km de altitude.`,
        },
        {
          type: "text",
          text: r`Astronautas "flutuam" não porque falta gravidade (na Estação Espacial, $g$ ainda é quase $90\%$ do valor na superfície), mas porque eles e a nave estão **em queda livre juntos**: caem em volta da Terra sem nunca chegar ao chão.`,
        },
        {
          type: "warning",
          text: r`Na fórmula $T=2\pi\sqrt{r^3/GM}$, $r$ é o raio da órbita (do centro da Terra), não a altitude. E use o período em segundos.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Velocidade de uma órbita rasante em volta da Terra.`, r`$v=\sqrt{gR}$.`, [r`$\sqrt{9{,}8\cdot6{,}37\times10^6}=\sqrt{6{,}24\times10^7}$.`], r`$\approx7{,}9$ km/s`),
      ex(r`Que força faz o papel de força centrípeta num satélite em órbita?`, r`Não há corda nem trilho.`, [r`Só a gravidade age sobre ele.`], r`A força gravitacional da Terra`),
      ex(r`Se o raio da órbita aumenta, a velocidade do satélite aumenta ou diminui?`, r`$v=\sqrt{GM/r}$.`, [r`$r$ maior, $v$ menor.`], r`Diminui`),
      ex(r`A velocidade orbital depende da massa do satélite?`, r`Veja de onde vem a fórmula.`, [r`A massa $m$ aparece dos dois lados de $\frac{GMm}{r^2}=\frac{mv^2}r$ e cancela.`], r`Não`),
      ex(r`Período de uma órbita rasante em volta da Terra.`, r`$T=\frac{2\pi R}{v}$.`, [r`$\frac{2\pi\cdot6{,}37\times10^6}{7{,}9\times10^3}\approx5{,}07\times10^3$ s.`], r`$\approx84$ min`),
    ],
    [
      ex(r`Raio da órbita geoestacionária ($T=86\,400$ s).`, r`$r^3=\frac{GMT^2}{4\pi^2}$.`, [r`$GMT^2=3{,}99\times10^{14}\cdot7{,}46\times10^{9}=2{,}98\times10^{24}$.`, r`Divida por $4\pi^2=39{,}5$: $7{,}54\times10^{22}$; tire a raiz cúbica.`], r`$r\approx4{,}2\times10^7$ m (altitude $\approx36\,000$ km)`),
      ex(r`Velocidade de um satélite geoestacionário.`, r`$v=\frac{2\pi r}{T}$.`, [r`$\frac{2\pi\cdot4{,}22\times10^7}{86\,400}$.`], r`$\approx3{,}1$ km/s`),
      ex(r`A Estação Espacial orbita a $400$ km de altitude. Ache a velocidade e o período.`, r`$r=6{,}77\times10^6$ m.`, [r`$v=\sqrt{\frac{3{,}99\times10^{14}}{6{,}77\times10^6}}\approx7{,}67$ km/s.`, r`$T=\frac{2\pi r}{v}\approx5{,}55\times10^3$ s.`], r`$v\approx7{,}7$ km/s e $T\approx92$ min`),
      ex(r`Quanto vale $g$ na altura da Estação Espacial ($400$ km)? Por que os astronautas flutuam?`, r`$g=g_0\left(\frac{R}{R+h}\right)^2$.`, [r`$9{,}8\cdot\left(\frac{6{,}37}{6{,}77}\right)^2\approx8{,}7$ m/s².`], r`$\approx8{,}7$ m/s²; flutuam porque estão em queda livre junto com a nave`),
      ex(r`A Terra orbita o Sol num raio de $1{,}5\times10^{11}$ m em $1$ ano ($3{,}16\times10^7$ s). Ache a massa do Sol.`, r`$M=\frac{4\pi^2r^3}{GT^2}$.`, [r`$r^3=3{,}38\times10^{33}$; $T^2=9{,}96\times10^{14}$.`, r`$M=\frac{39{,}5\cdot3{,}38\times10^{33}}{6{,}67\times10^{-11}\cdot9{,}96\times10^{14}}$.`], r`$\approx2{,}0\times10^{30}$ kg`),
    ],
    [
      ex(r`Dois satélites orbitam a Terra com raios $r$ e $4r$. Compare as velocidades e os períodos.`, r`$v\propto r^{-1/2}$ e $T\propto r^{3/2}$.`, [r`$\frac{v_1}{v_2}=\sqrt4=2$.`, r`$\frac{T_2}{T_1}=4^{3/2}=8$.`], r`O de dentro é $2$ vezes mais rápido; o de fora tem período $8$ vezes maior`),
      ex(r`A Lua orbita a Terra a $3{,}84\times10^8$ m em $27{,}3$ dias. Ache a massa da Terra.`, r`$T=2{,}36\times10^6$ s.`, [r`$M=\frac{4\pi^2r^3}{GT^2}=\frac{39{,}5\cdot5{,}66\times10^{25}}{6{,}67\times10^{-11}\cdot5{,}57\times10^{12}}$.`], r`$\approx6{,}0\times10^{24}$ kg`),
      ex(r`Qual é o período de um satélite em órbita circular de raio $2R_T$?`, r`Compare com a órbita rasante ($84$ min).`, [r`$T\propto r^{3/2}$: $84\cdot2^{3/2}=84\cdot2{,}83$.`], r`$\approx238$ min $\approx4$ h`),
      ex(r`Mostre que o período de uma órbita rasante em volta de um planeta só depende da densidade $\rho$ dele.`, r`Escreva $M=\rho\cdot\frac43\pi R^3$.`, [r`$T^2=\frac{4\pi^2R^3}{GM}=\frac{4\pi^2R^3}{G\rho\frac43\pi R^3}=\frac{3\pi}{G\rho}$.`, r`O $R$ cancela. Para a Terra: $\sqrt{\frac{3\pi}{6{,}67\times10^{-11}\cdot5510}}\approx84$ min.`], r`$T=\sqrt{\dfrac{3\pi}{G\rho}}$`),
      ex(r`Duas estrelas de massa $M$, separadas por $d$, giram em torno do centro de massa. Ache o período.`, r`Cada uma faz um círculo de raio $d/2$, mas a força usa a distância $d$.`, [r`$\frac{GM^2}{d^2}=\frac{Mv^2}{d/2}\Rightarrow v=\sqrt{\frac{GM}{2d}}$.`, r`$T=\frac{2\pi(d/2)}{v}$.`], r`$T=2\pi\sqrt{\dfrac{d^3}{2GM}}$`),
    ],
    [
      ex(r`Satélites de GPS têm período de $12$ h. A que altitude eles orbitam?`, r`Compare com o geoestacionário: $r\propto T^{2/3}$.`, [r`$r=4{,}22\times10^7\cdot\left(\frac12\right)^{2/3}=4{,}22\times10^7\cdot0{,}63$.`, r`Subtraia $R_T$.`], r`$r\approx2{,}66\times10^7$ m; altitude $\approx20\,000$ km`),
      ex(r`Um asteroide esférico tem raio $10$ km e densidade $2000$ kg/m³. Com que velocidade alguém entraria em órbita rasante?`, r`$v=\sqrt{\frac{GM}R}=R\sqrt{\frac43\pi G\rho}$.`, [r`$\frac43\pi G\rho=4{,}19\cdot6{,}67\times10^{-11}\cdot2000=5{,}6\times10^{-7}$.`, r`$v=10^4\cdot7{,}5\times10^{-4}$.`], r`$\approx7{,}5$ m/s: dá para entrar em órbita correndo`),
      ex(r`Partindo de $v=\frac{2\pi r}{T}$ e da condição de órbita circular, deduza a relação entre $T$ e $r$.`, r`Gravidade = centrípeta.`, [r`$\frac{GM}{r^2}=\frac{v^2}{r}=\frac{4\pi^2r}{T^2}$.`], r`$T^2=\dfrac{4\pi^2}{GM}r^3$ (3ª lei de Kepler para órbitas circulares)`),
      ex(r`Satélite de $1000$ kg em órbita circular de raio $7{,}0\times10^6$ m. Ache a aceleração e a força gravitacional sobre ele.`, r`$a=\frac{GM}{r^2}$.`, [r`$a=\frac{3{,}99\times10^{14}}{4{,}9\times10^{13}}\approx8{,}1$ m/s².`, r`$F=ma$.`], r`$a\approx8{,}1$ m/s² e $F\approx8{,}1\times10^3$ N`),
      ex(r`Qual é o menor período de rotação que um planeta de densidade $5500$ kg/m³ pode ter sem que o material do equador seja arremessado?`, r`No limite, a gravidade no equador só dá conta da centrípeta: é a órbita rasante.`, [r`$T_{\min}=\sqrt{\frac{3\pi}{G\rho}}=\sqrt{\frac{9{,}42}{3{,}67\times10^{-7}}}$.`], r`$\approx5{,}1\times10^3$ s $\approx84$ min`),
    ],
  ],
  moreTopics: [],
};

export const f1EnergiaOrbitas: Lesson = {
  slug: "energia-em-orbitas-circulares",
  title: "Energia em Órbitas Circulares",
  summary: "Energia potencial gravitacional, energia de órbitas e velocidade de escape.",
  goals: [
    "Usar a energia potencial gravitacional U = −GMm/r",
    "Calcular a energia de um satélite em órbita",
    "Calcular a velocidade de escape",
  ],
  sections: [
    {
      id: "potencial",
      title: "Energia potencial gravitacional",
      blocks: [
        {
          type: "formula",
          title: "Energia potencial",
          text: r`$$U=-\frac{GMm}{r}$$ com o zero no infinito. Ela é **negativa** e cresce (fica menos negativa) quando o corpo se afasta. Perto da superfície, $\Delta U\approx mgh$ volta a valer.`,
        },
        {
          type: "formula",
          title: "Velocidade de escape",
          text: r`É a menor velocidade para chegar ao infinito com velocidade zero ($E=0$): $$\tfrac12mv^2-\frac{GMm}{R}=0\Rightarrow v_e=\sqrt{\frac{2GM}{R}}=\sqrt{2gR}$$ Para a Terra, $v_e\approx11{,}2$ km/s. Não depende da massa nem da direção do lançamento.`,
        },
      ],
    },
    {
      id: "orbita",
      title: "Energia de uma órbita",
      blocks: [
        {
          type: "formula",
          title: "Órbita circular de raio r",
          text: r`$$K=\frac{GMm}{2r},\qquad U=-\frac{GMm}{r},\qquad E=K+U=-\frac{GMm}{2r}=-K$$`,
        },
        {
          type: "text",
          text: r`Como $E=-K$, um satélite que **perde** energia (atrito com o ar) desce para uma órbita mais baixa e fica **mais rápido**. Para subir de órbita, é preciso dar energia, e no fim o satélite anda mais devagar.`,
        },
        {
          type: "example",
          statement: r`Que energia é preciso dar a um satélite de $1000$ kg para levá-lo da superfície a uma órbita circular de raio $2R_T$ (despreze a rotação da Terra)?`,
          steps: [
            r`$\frac{GMm}{R}=\frac{3{,}99\times10^{14}\cdot1000}{6{,}37\times10^6}=6{,}26\times10^{10}$ J.`,
            r`Início: $E_i=-\frac{GMm}{R}$. Fim: $E_f=-\frac{GMm}{4R}$.`,
            r`$\Delta E=\frac34\cdot6{,}26\times10^{10}$.`,
          ],
          answer: r`$\approx4{,}7\times10^{10}$ J`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Energia potencial gravitacional de $1000$ kg na superfície da Terra (zero no infinito).`, r`$U=-\frac{GMm}{R}$.`, [r`$-\frac{3{,}99\times10^{14}\cdot1000}{6{,}37\times10^6}$.`], r`$\approx-6{,}3\times10^{10}$ J`),
      ex(r`Por que a energia potencial gravitacional $U=-\frac{GMm}{r}$ é negativa?`, r`Onde está o zero?`, [r`O zero é no infinito, e a força é atrativa: para afastar o corpo até lá é preciso dar energia.`], r`Porque o zero é no infinito e a gravidade atrai`),
      ex(r`Velocidade de escape da Terra.`, r`$v_e=\sqrt{2gR}$.`, [r`$\sqrt{2\cdot9{,}8\cdot6{,}37\times10^6}=\sqrt{1{,}25\times10^8}$.`], r`$\approx11{,}2$ km/s`),
      ex(r`Numa órbita circular, qual é a relação entre a energia mecânica $E$ e a energia cinética $K$?`, r`$K=\frac{GMm}{2r}$ e $U=-2K$.`, [r`$E=K+U=K-2K$.`], r`$E=-K$`),
      ex(r`A velocidade de escape depende da massa do foguete?`, r`Olhe a fórmula.`, [r`$v_e=\sqrt{2GM/R}$ só tem a massa do planeta.`], r`Não`),
    ],
    [
      ex(r`Energia mecânica de um satélite de $500$ kg em órbita circular de raio $7{,}0\times10^6$ m.`, r`$E=-\frac{GMm}{2r}$.`, [r`$-\frac{3{,}99\times10^{14}\cdot500}{1{,}4\times10^7}$.`], r`$\approx-1{,}4\times10^{10}$ J`),
      ex(r`Velocidade de escape da Lua ($M_L=7{,}35\times10^{22}$ kg, $R_L=1{,}74\times10^6$ m).`, r`$v_e=\sqrt{\frac{2GM}{R}}$.`, [r`$\frac{2\cdot6{,}67\times10^{-11}\cdot7{,}35\times10^{22}}{1{,}74\times10^6}=5{,}6\times10^6$.`], r`$\approx2{,}4$ km/s`),
      ex(r`Mostre que a velocidade de escape a partir de uma órbita circular é $\sqrt2$ vezes a velocidade orbital.`, r`Compare $\sqrt{2GM/r}$ com $\sqrt{GM/r}$.`, [r`$\frac{v_e}{v}=\sqrt{\frac{2GM/r}{GM/r}}=\sqrt2$.`], r`$v_e=\sqrt2\,v_{\text{órbita}}$`),
      ex(r`O atrito com a atmosfera tira energia de um satélite. O que acontece com o raio da órbita e com a velocidade?`, r`$E=-\frac{GMm}{2r}=-K$.`, [r`$E$ diminui (mais negativa) ⟹ $r$ diminui.`, r`$K=-E$ aumenta ⟹ $v$ aumenta.`], r`Desce de órbita e fica mais rápido`),
      ex(r`Um objeto é lançado para cima com metade da velocidade de escape. Que altura máxima ele atinge?`, r`Conservação de energia com $U=-\frac{GMm}r$.`, [r`$\frac12m\frac{v_e^2}4=\frac{GMm}{4R}$.`, r`$\frac{GMm}{4R}-\frac{GMm}{R}=-\frac{GMm}{r}\Rightarrow r=\frac{4R}3$.`], r`$h=\dfrac R3\approx2{,}1\times10^3$ km`),
    ],
    [
      ex(r`Que energia leva $1000$ kg da superfície a uma órbita circular de raio $2R_T$ (despreze a rotação)?`, r`$\Delta E=E_{\text{órbita}}-U_{\text{superfície}}$.`, [r`$-\frac{GMm}{4R}+\frac{GMm}R=\frac34\frac{GMm}R$.`, r`$\frac{GMm}R=6{,}26\times10^{10}$ J.`], r`$\approx4{,}7\times10^{10}$ J`),
      ex(r`Que trabalho é preciso para passar um satélite de $1000$ kg da órbita de raio $2R_T$ para a de raio $3R_T$?`, r`$\Delta E=\frac{GMm}2\left(\frac1{2R}-\frac1{3R}\right)$.`, [r`$=\frac{GMm}{12R}=\frac{6{,}26\times10^{10}}{12}$.`], r`$\approx5{,}2\times10^9$ J`),
      ex(r`Até que raio seria preciso comprimir o Sol ($2{,}0\times10^{30}$ kg) para a velocidade de escape virar a da luz?`, r`$v_e=c\Rightarrow R=\frac{2GM}{c^2}$.`, [r`$\frac{2\cdot6{,}67\times10^{-11}\cdot2\times10^{30}}{9\times10^{16}}$.`], r`$\approx3$ km (raio de Schwarzschild)`),
      ex(r`Um projétil sai da superfície da Terra a $15$ km/s. Ele escapa? Com que velocidade fica bem longe?`, r`$v_\infty^2=v^2-v_e^2$.`, [r`$15>11{,}2$: escapa.`, r`$v_\infty=\sqrt{225-125}$ km/s.`], r`Escapa, com $v_\infty\approx10$ km/s`),
      ex(r`Um satélite em órbita circular liga o motor e passa a ter $\sqrt2$ vezes a velocidade orbital. O que acontece?`, r`Compare com a escape a partir da órbita.`, [r`$\sqrt2\,v_{\text{órbita}}$ é exatamente a velocidade de escape: $E=0$.`], r`Escapa (trajetória parabólica)`),
    ],
    [
      ex(r`O equador gira a $465$ m/s para leste. Lançando para leste, que velocidade em relação ao chão basta para escapar?`, r`A rotação já dá parte da velocidade.`, [r`$11{,}2-0{,}47$ km/s.`], r`$\approx10{,}7$ km/s (por isso as bases de lançamento ficam perto do equador)`),
      ex(r`Mostre que, para $h\ll R$, a diferença de energia potencial $U(R+h)-U(R)$ é $mgh$.`, r`Coloque no mesmo denominador.`, [r`$\Delta U=GMm\left(\frac1R-\frac1{R+h}\right)=\frac{GMmh}{R(R+h)}$.`, r`Com $h\ll R$: $\approx\frac{GMm}{R^2}h=mgh$.`], r`$\Delta U=mgh\cdot\dfrac{R}{R+h}\approx mgh$`),
      ex(r`Velocidade para escapar do Sistema Solar partindo da órbita da Terra ($r=1{,}5\times10^{11}$ m, $M_S=2{,}0\times10^{30}$ kg), ignorando a Terra.`, r`$v_e=\sqrt{\frac{2GM_S}{r}}$.`, [r`$\frac{2\cdot1{,}33\times10^{20}}{1{,}5\times10^{11}}=1{,}78\times10^9$.`], r`$\approx42$ km/s (a Terra já anda a $30$ km/s, que ajuda)`),
      ex(r`Um satélite perde uma pequena energia $|\Delta E|$ por atrito. De quanto muda a velocidade?`, r`$E=-\frac12mv^2$.`, [r`$\Delta E=-mv\,\Delta v\Rightarrow\Delta v=-\frac{\Delta E}{mv}$.`, r`Como $\Delta E<0$, $\Delta v>0$.`], r`$\Delta v=\dfrac{|\Delta E|}{mv}$: a velocidade **aumenta**`),
      ex(r`Por que é mais barato (em energia) ir da superfície da Lua a uma órbita lunar do que da Terra a uma órbita terrestre? Compare as velocidades de escape.`, r`$v_e=\sqrt{2GM/R}$.`, [r`Terra: $11{,}2$ km/s. Lua: $2{,}4$ km/s.`, r`A energia por kg é $\frac12v_e^2$: a razão é $\left(\frac{11{,}2}{2{,}4}\right)^2\approx22$.`], r`O poço gravitacional da Lua é cerca de $22$ vezes mais raso`),
    ],
  ],
  moreTopics: [],
};

export const f1LeisDeKepler: Lesson = {
  slug: "leis-de-kepler",
  title: "Leis de Kepler",
  summary: "Órbitas elípticas, a lei das áreas e a lei dos períodos.",
  goals: [
    "Enunciar e usar as três leis de Kepler",
    "Relacionar velocidades no periélio e no afélio",
    "Calcular períodos e semieixos com a terceira lei",
  ],
  sections: [
    {
      id: "leis",
      title: "As três leis",
      blocks: [
        {
          type: "list",
          items: [
            r`**1ª lei (órbitas):** os planetas descrevem **elipses**, com o Sol num dos focos.`,
            r`**2ª lei (áreas):** a reta Sol–planeta varre **áreas iguais em tempos iguais**. Logo o planeta é mais rápido perto do Sol (periélio) e mais lento longe (afélio).`,
            r`**3ª lei (períodos):** $T^2$ é proporcional ao cubo do semieixo maior $a$, com a mesma constante para tudo que orbita o mesmo corpo.`,
          ],
        },
        {
          type: "formula",
          title: "Terceira lei",
          text: r`$$T^2=\frac{4\pi^2}{GM}a^3$$ Em anos e unidades astronômicas (UA, o raio da órbita da Terra), para o Sistema Solar: $T^2=a^3$.`,
        },
        {
          type: "warning",
          text: r`A constante da 3ª lei depende da massa do corpo **central**. Ela é uma para os planetas (Sol) e outra para as luas de Júpiter.`,
        },
      ],
    },
    {
      id: "elipse",
      title: "Elipses, periélio e afélio",
      blocks: [
        {
          type: "text",
          text: r`A 2ª lei é a **conservação do momento angular**: a gravidade aponta para o Sol, então não faz torque. No periélio e no afélio a velocidade é perpendicular ao raio, e $r_pv_p=r_av_a$.`,
        },
        {
          type: "formula",
          title: "Semieixo, excentricidade e energia",
          text: r`$$a=\frac{r_p+r_a}2,\qquad e=\frac{r_a-r_p}{r_a+r_p},\qquad E=-\frac{GMm}{2a},\qquad v^2=GM\left(\frac2r-\frac1a\right)$$ A última é a equação *vis-viva*: dá a velocidade em qualquer ponto da elipse.`,
        },
        {
          type: "example",
          statement: r`Um cometa tem periélio a $0{,}5$ UA e afélio a $35$ UA. Ache o período e a razão entre as velocidades no periélio e no afélio.`,
          steps: [
            r`$a=\frac{0{,}5+35}2=17{,}75$ UA; $T=a^{3/2}=17{,}75\cdot4{,}21$.`,
            r`$\frac{v_p}{v_a}=\frac{r_a}{r_p}=\frac{35}{0{,}5}$.`,
          ],
          answer: r`$T\approx75$ anos; $v_p=70\,v_a$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual é a forma das órbitas dos planetas, segundo a 1ª lei de Kepler?`, r`Onde fica o Sol?`, [r`Elipse, com o Sol num dos focos.`], r`Elipses com o Sol num foco`),
      ex(r`O que diz a 2ª lei de Kepler sobre a velocidade de um planeta ao longo da órbita?`, r`Áreas iguais em tempos iguais.`, [r`Perto do Sol, o raio é curto: para varrer a mesma área, o planeta anda mais.`], r`É maior no periélio e menor no afélio`),
      ex(r`Escreva a 3ª lei de Kepler para o Sistema Solar em anos e UA.`, r`$T^2\propto a^3$.`, [r`Com a Terra: $1^2=1^3$, então a constante é $1$.`], r`$T^2=a^3$`),
      ex(r`Um planeta tem semieixo maior de $4$ UA. Qual é o período dele?`, r`$T=a^{3/2}$.`, [r`$4^{3/2}=8$.`], r`$8$ anos`),
      ex(r`Em que época do ano a Terra anda mais rápido na órbita? (O periélio é no começo de janeiro.)`, r`2ª lei.`, [r`Mais rápido no periélio.`], r`No começo de janeiro`),
    ],
    [
      ex(r`Marte tem semieixo de $1{,}52$ UA. Qual é o período?`, r`$T=a^{3/2}$.`, [r`$1{,}52\cdot\sqrt{1{,}52}=1{,}52\cdot1{,}233$.`], r`$\approx1{,}88$ ano`),
      ex(r`Júpiter leva $11{,}86$ anos para dar uma volta. Qual é o semieixo da órbita?`, r`$a=T^{2/3}$.`, [r`$11{,}86^{2/3}$.`], r`$\approx5{,}2$ UA`),
      ex(r`Um cometa tem periélio a $0{,}5$ UA e afélio a $35$ UA. Qual é o período?`, r`$a=\frac{r_p+r_a}2$.`, [r`$a=17{,}75$; $T=17{,}75^{3/2}$.`], r`$\approx75$ anos`),
      ex(r`No mesmo cometa, quanto a velocidade no periélio é maior que no afélio?`, r`$r_pv_p=r_av_a$.`, [r`$\frac{v_p}{v_a}=\frac{35}{0{,}5}$.`], r`$70$ vezes`),
      ex(r`A 2ª lei de Kepler é consequência de qual lei de conservação?`, r`A gravidade aponta para o Sol.`, [r`Força central não faz torque em relação ao Sol, então $\vec L$ se conserva.`], r`Conservação do momento angular`),
    ],
    [
      ex(r`Ache a excentricidade da órbita do cometa com periélio $0{,}5$ UA e afélio $35$ UA.`, r`$e=\frac{r_a-r_p}{r_a+r_p}$.`, [r`$\frac{34{,}5}{35{,}5}$.`], r`$e\approx0{,}97$ (elipse muito alongada)`),
      ex(r`Um satélite tem perigeu a $7000$ km e apogeu a $13\,000$ km do centro da Terra. Ache a velocidade no perigeu e no apogeu.`, r`*Vis-viva* com $a=10\,000$ km.`, [r`$v_p^2=3{,}99\times10^{14}\left(\frac2{7\times10^6}-\frac1{10^7}\right)=7{,}4\times10^7$.`, r`$v_a=v_p\frac{7000}{13\,000}$.`], r`$v_p\approx8{,}6$ km/s e $v_a\approx4{,}6$ km/s`),
      ex(r`Qual é o período desse satélite (semieixo $10\,000$ km)?`, r`$T=2\pi\sqrt{a^3/GM}$.`, [r`$\frac{a^3}{GM}=\frac{10^{21}}{3{,}99\times10^{14}}=2{,}5\times10^6$; raiz $\approx1584$.`], r`$T\approx9{,}95\times10^3$ s $\approx2{,}8$ h`),
      ex(r`A constante $T^2/a^3$ das luas de Júpiter é a mesma dos planetas em volta do Sol?`, r`$\frac{T^2}{a^3}=\frac{4\pi^2}{GM}$.`, [r`Depende da massa do corpo central: Júpiter tem cerca de $1/1000$ da massa do Sol.`], r`Não: é cerca de $1000$ vezes maior`),
      ex(r`Com que taxa a reta Sol–Terra varre área? ($r=1{,}5\times10^{11}$ m, $v=3{,}0\times10^4$ m/s.)`, r`Em órbita quase circular, $\frac{dA}{dt}=\frac{rv}2$.`, [r`$\frac{1{,}5\times10^{11}\cdot3\times10^4}2$.`], r`$\approx2{,}3\times10^{15}$ m²/s`),
    ],
    [
      ex(r`Uma nave vai da órbita da Terra ($1$ UA) à de Marte ($1{,}52$ UA) por uma elipse tangente às duas (transferência de Hohmann). Quanto tempo dura a viagem?`, r`$a=\frac{1+1{,}52}2$; a viagem é meia volta.`, [r`$a=1{,}26$ UA; $T=1{,}26^{3/2}=1{,}41$ ano.`, r`Metade: $0{,}71$ ano.`], r`$\approx259$ dias`),
      ex(r`Io orbita Júpiter a $4{,}22\times10^8$ m em $1{,}77$ dia. Ache a massa de Júpiter.`, r`$M=\frac{4\pi^2a^3}{GT^2}$, com $T=1{,}53\times10^5$ s.`, [r`$a^3=7{,}52\times10^{25}$; $GT^2=1{,}56$.`, r`$M=\frac{39{,}5\cdot7{,}52\times10^{25}}{1{,}56}$.`], r`$\approx1{,}9\times10^{27}$ kg`),
      ex(r`Deduza a equação *vis-viva* $v^2=GM\left(\frac2r-\frac1a\right)$ a partir da energia de uma órbita elíptica.`, r`Use $E=-\frac{GMm}{2a}$.`, [r`$\frac12mv^2-\frac{GMm}r=-\frac{GMm}{2a}$.`, r`Isole $v^2$.`], r`$v^2=GM\left(\dfrac2r-\dfrac1a\right)$`),
      ex(r`Mostre que no periélio de uma elipse $v_p=\sqrt{\dfrac{GM}{a}\cdot\dfrac{1+e}{1-e}}$.`, r`$r_p=a(1-e)$ na *vis-viva*.`, [r`$v_p^2=GM\left(\frac{2}{a(1-e)}-\frac1a\right)=\frac{GM}a\cdot\frac{2-(1-e)}{1-e}$.`], r`$v_p^2=\dfrac{GM}a\cdot\dfrac{1+e}{1-e}$`),
      ex(r`Duas órbitas em volta da Terra têm o mesmo semieixo maior: uma circular e outra bem alongada. Compare os períodos e as energias.`, r`$T$ e $E$ só dependem de $a$.`, [r`$T=2\pi\sqrt{a^3/GM}$ e $E=-\frac{GMm}{2a}$.`], r`Mesmo período e mesma energia (para a mesma massa)`),
    ],
  ],
  moreTopics: [],
};
