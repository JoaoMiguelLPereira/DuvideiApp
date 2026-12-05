import { exm, r } from "../algebra-linear/helpers";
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
          type: "text",
          text: r`Newton percebeu que a força que derruba a maçã é a **mesma** que segura a Lua em órbita. Toda massa atrai toda massa. Entre objetos do dia a dia a força é ridícula de pequena (por isso você não sente a atração da pessoa ao lado); ela só fica grande quando uma das massas é um planeta.`,
        },
        {
          type: "formula",
          title: "Lei de Newton da gravitação",
          text: r`$$F=\frac{GMm}{r^2},\qquad G=6{,}67\times10^{-11}\ \text{N·m}^2/\text{kg}^2$$ A força é sempre **atrativa**, ao longo da reta que liga as massas, e $r$ é a distância entre os **centros**.`,
        },
        {
          type: "list",
          items: [
            r`**Proporcional às duas massas:** dobrou uma das massas, dobrou a força.`,
            r`**Inverso do quadrado da distância:** dobrou a distância, a força cai para $\frac14$; triplicou, cai para $\frac19$.`,
            r`**Ação e reação:** cada massa puxa a outra com a **mesma** força. A Terra puxa você com o seu peso, e você puxa a Terra com a mesma força; ela quase não se mexe porque a massa dela é enorme.`,
            r`**Várias massas:** some as forças **como vetores** (superposição), cada uma calculada como se as outras não existissem.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "dobrou a distância, a força cai pela metade?" Não: cai para $\frac14$, por causa do quadrado. E a distância é entre **centros**: para um satélite a uma altura $h$, use $r=R+h$, não $h$.`,
        },
      ],
    },
    {
      id: "campo",
      title: "Campo gravitacional",
      blocks: [
        {
          type: "text",
          text: r`Em vez de calcular a força para cada objeto, dá para descrever o que o planeta "faz ao espaço" em volta dele: o **campo** $g$ é a força por kg. Qualquer massa $m$ colocada ali sente $F=mg$. É o mesmo $g$ de "$P=mg$", só que agora você sabe de onde ele vem.`,
        },
        {
          type: "formula",
          title: "Campo de um corpo esférico",
          text: r`$$g=\frac Fm=\frac{GM}{r^2}\quad(r\ge R)$$ Na superfície, $g_0=\dfrac{GM}{R^2}$, o que dá $GM=g_0R^2$: um atalho para não decorar $G$ e $M$. Acima da superfície, $g=g_0\left(\dfrac{R}{R+h}\right)^2$.`,
        },
        {
          type: "text",
          text: r`**Atalho para altura pequena:** se $h\ll R$, $\dfrac{g}{g_0}\approx1-\dfrac{2h}{R}$. Subir alguns km muda $g$ em menos de $1\%$, por isso tratamos $g$ como constante nos problemas do dia a dia.`,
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
    {
      id: "dentro",
      title: "Dentro do planeta: o teorema das cascas",
      blocks: [
        {
          type: "text",
          text: r`**Teorema das cascas:** uma casca esférica uniforme atrai quem está **fora** como se toda a massa estivesse no centro, e **não exerce força nenhuma** em quem está dentro (as partes da casca puxam para lados opostos e se cancelam).`,
        },
        {
          type: "formula",
          title: "Planeta de densidade uniforme",
          text: r`$$g(r)=g_0\frac rR\quad(r\le R),\qquad g(r)=g_0\frac{R^2}{r^2}\quad(r\ge R)$$ Dentro, só conta a massa "abaixo" de você, que cresce como $r^3$; dividindo por $r^2$, sobra $g\propto r$. O campo é máximo na superfície e zero no centro.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "no centro da Terra a gravidade é enorme?" Não: é **zero**. Há massa puxando para todos os lados igualmente. A fórmula $\frac{GM}{r^2}$ só vale **fora** do planeta.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Força gravitacional entre duas massas de $10$ kg separadas por $1$ m.`, r`$F=\frac{Gm_1m_2}{r^2}$.`, [r`Substitua: $F=6{,}67\times10^{-11}\cdot\frac{10\cdot10}{1^2}=6{,}67\times10^{-11}\cdot100$.`, r`$F=6{,}67\times10^{-9}$ N. Para comparar: o peso de um grão de areia é milhares de vezes maior.`], r`$6{,}67\times10^{-9}$ N (minúscula)`, {
        takeaway: r`Entre objetos comuns a gravidade é desprezível; ela só "aparece" com massas de planeta.`,
      }),
      exm(r`Se a distância entre duas massas dobra, o que acontece com a força gravitacional?`, r`$F\propto\frac1{r^2}$.`, [r`A força depende de $\frac1{r^2}$. Trocando $r$ por $2r$: $\frac{1}{(2r)^2}=\frac{1}{4r^2}$.`, r`A força fica multiplicada por $\frac14$.`], r`Fica $4$ vezes menor`, {
        pitfalls: [r`Responder "fica pela metade", esquecendo o quadrado.`],
        takeaway: r`Inverso do quadrado: fator $k$ na distância vira fator $\frac1{k^2}$ na força.`,
      }),
      exm(r`Calcule $g$ na superfície da Terra a partir de $G$, $M_T$ e $R_T$.`, r`$g=\frac{GM}{R^2}$.`, [r`Numerador: $GM_T=6{,}67\times10^{-11}\cdot5{,}97\times10^{24}=3{,}98\times10^{14}$ m³/s².`, r`Denominador: $R_T^2=(6{,}37\times10^6)^2=4{,}06\times10^{13}$ m².`, r`$g=\frac{3{,}98\times10^{14}}{4{,}06\times10^{13}}\approx9{,}8$ m/s².`], r`$\approx9{,}8$ m/s²`, {
        takeaway: r`O $g=9{,}8$ que você usa sempre é só $\frac{GM}{R^2}$ da Terra.`,
      }),
      exm(r`Qual é a unidade de $G$ no SI?`, r`Isole $G$ em $F=\frac{GMm}{r^2}$.`, [r`Isolando: $G=\frac{Fr^2}{Mm}$.`, r`Unidades: $\frac{\text{N}\cdot\text{m}^2}{\text{kg}\cdot\text{kg}}$ = N·m²/kg².`], r`N·m²/kg²`, {
        takeaway: r`Para achar a unidade de uma constante, isole-a na fórmula e troque cada grandeza pela sua unidade.`,
      }),
      exm(r`A Terra puxa você com $700$ N. Com que força você puxa a Terra?`, r`Terceira lei de Newton.`, [r`A força gravitacional é um par ação-reação: a mesma fórmula $\frac{GMm}{r^2}$ vale para os dois lados.`, r`Logo você puxa a Terra com $700$ N, apontando para você. Ela não se mexe visivelmente porque $a=\frac{700}{6\times10^{24}}$ é minúsculo.`], r`$700$ N, apontando para você`, {
        pitfalls: [r`Achar que a Terra puxa mais forte por ser maior. A **força** é igual; a **aceleração** é que é diferente.`],
        takeaway: r`Forças iguais, acelerações diferentes: $a=F/m$.`,
      }),
    ],
    [
      exm(r`Quanto vale $g$ a uma altura igual a um raio terrestre ($h=R_T$)?`, r`$r=2R_T$.`, [r`A distância ao **centro** é $r=R_T+R_T=2R_T$.`, r`$g=g_0\left(\frac{R}{2R}\right)^2=\frac{9{,}8}{4}$.`], r`$\approx2{,}45$ m/s²`, {
        pitfalls: [r`Usar $r=h=R_T$ e achar que $g$ não mudou.`],
        takeaway: r`Sempre meça a distância a partir do **centro** do planeta.`,
      }),
      exm(r`Estime a massa da Terra sabendo só que $g=9{,}8$ m/s² e $R_T=6{,}37\times10^6$ m.`, r`$M=\frac{gR^2}{G}$.`, [r`De $g=\frac{GM}{R^2}$, isole: $M=\frac{gR^2}{G}$.`, r`$gR^2=9{,}8\cdot4{,}06\times10^{13}=3{,}98\times10^{14}$.`, r`Divida por $6{,}67\times10^{-11}$: $M\approx5{,}97\times10^{24}$ kg.`], r`$\approx5{,}97\times10^{24}$ kg`, {
        takeaway: r`Medindo $g$ e $R$, você "pesa" o planeta.`,
      }),
      exm(r`Um planeta tem o dobro da massa e o dobro do raio da Terra. Quanto vale $g$ na superfície dele?`, r`$g\propto\frac{M}{R^2}$.`, [r`Faça a razão com a Terra: $\frac{g}{g_0}=\frac{M/M_T}{(R/R_T)^2}=\frac{2}{2^2}=\frac12$.`, r`$g=\frac{9{,}8}{2}$.`], r`$\approx4{,}9$ m/s²`, {
        takeaway: r`Em comparações, trabalhe com razões: as constantes cancelam.`,
      }),
      exm(r`Uma pessoa de $60$ kg vai à Lua ($g_L=1{,}6$ m/s²). Qual é a massa e o peso dela lá?`, r`Massa não muda; peso é $mg$.`, [r`Massa é a quantidade de matéria: continua $60$ kg em qualquer lugar.`, r`Peso é a força da gravidade local: $P=mg_L=60\cdot1{,}6=96$ N (na Terra seriam $588$ N).`], r`Massa $60$ kg; peso $96$ N`, {
        pitfalls: [r`Dizer "ela pesa $60$ kg": kg é unidade de massa; peso é em newtons.`],
        takeaway: r`Massa é do corpo; peso depende de onde ele está.`,
      }),
      exm(r`Dois corpos de $50$ kg e $80$ kg estão a $0{,}5$ m. Qual é a aceleração que a força gravitacional dá ao de $50$ kg?`, r`$a=\frac{F}{m}=\frac{GM}{r^2}$, com $M$ o **outro** corpo.`, [r`$F=\frac{G\cdot50\cdot80}{r^2}$ e $a=\frac{F}{50}$: a massa de $50$ kg cancela.`, r`$a=\frac{G\cdot80}{r^2}=\frac{6{,}67\times10^{-11}\cdot80}{0{,}25}\approx2{,}1\times10^{-8}$ m/s².`], r`$\approx2{,}1\times10^{-8}$ m/s²`, {
        understand: r`A aceleração de um corpo é o **campo** criado pelo outro no lugar onde ele está.`,
        takeaway: r`A aceleração gravitacional de um corpo não depende da massa dele, só da massa de quem atrai.`,
      }),
    ],
    [
      exm(r`A massa da Terra é $81$ vezes a da Lua, e a distância entre os centros é $3{,}84\times10^8$ m. Onde, na reta entre elas, a força gravitacional total sobre uma nave é nula?`, r`Iguale $\frac{GM_T}{x^2}=\frac{GM_L}{(d-x)^2}$.`, [r`Seja $x$ a distância da nave à Terra. A Terra puxa para um lado e a Lua para o outro; a força é nula quando os módulos são iguais.`, r`$\frac{GM_T}{x^2}=\frac{GM_L}{(d-x)^2}\Rightarrow\left(\frac{x}{d-x}\right)^2=\frac{M_T}{M_L}=81$.`, r`Tirando a raiz: $\frac{x}{d-x}=9\Rightarrow x=0{,}9d=3{,}46\times10^8$ m.`], r`A $3{,}46\times10^8$ m do centro da Terra`, {
        pitfalls: [r`Esquecer de tirar a raiz quadrada e usar o fator $81$ direto.`],
        takeaway: r`O ponto de equilíbrio fica mais perto do corpo **menor**.`,
      }),
      exm(r`Duas massas iguais $m$ estão em $(-a,0)$ e $(a,0)$. Ache o campo gravitacional no ponto $(0,a)$.`, r`Cada uma está a $\sqrt2\,a$; as componentes em $x$ se cancelam.`, [r`Distância de cada massa ao ponto: $\sqrt{a^2+a^2}=\sqrt2\,a$, então cada campo vale $\frac{Gm}{2a^2}$ e aponta **para a sua massa**.`, r`Por simetria, as componentes em $x$ se cancelam. Cada vetor faz $45°$ com o eixo $y$: componente em $y$ é $\frac{Gm}{2a^2}\cdot\frac{1}{\sqrt2}$, para baixo.`, r`Somando as duas: $\frac{Gm}{\sqrt2\,a^2}$, para baixo.`], r`$\dfrac{Gm}{\sqrt2\,a^2}$, apontando para a origem ($-\hat y$)`, {
        takeaway: r`Superposição: some **vetores**, e use simetria para cancelar componentes.`,
      }),
      exm(r`Supondo a Terra com densidade uniforme, quanto vale $g$ a meio caminho do centro ($r=R/2$)?`, r`Dentro: $g=g_0\frac rR$.`, [r`Dentro do planeta, só a massa abaixo de você atrai, e $g$ cresce linearmente com $r$.`, r`$g=9{,}8\cdot\frac12=4{,}9$ m/s².`], r`$\approx4{,}9$ m/s²`, {
        pitfalls: [r`Usar $\frac{GM}{r^2}$ e achar $4g_0$: essa fórmula só vale fora.`],
        takeaway: r`Dentro: $g\propto r$. Fora: $g\propto\frac1{r^2}$.`,
      }),
      exm(r`Calcule a densidade média da Terra.`, r`$\rho=\frac{M}{\frac43\pi R^3}$.`, [r`Volume: $\frac43\pi R^3=4{,}19\cdot(6{,}37\times10^6)^3=4{,}19\cdot2{,}58\times10^{20}=1{,}08\times10^{21}$ m³.`, r`$\rho=\frac{5{,}97\times10^{24}}{1{,}08\times10^{21}}\approx5{,}5\times10^3$ kg/m³.`], r`$\approx5{,}5\times10^3$ kg/m³ (o dobro das rochas da crosta: o núcleo é denso)`, {
        takeaway: r`Densidade média é massa sobre volume da esfera.`,
      }),
      exm(r`Em quantos por cento o seu peso diminui no topo do Everest ($h=8{,}85$ km)?`, r`Para $h\ll R$: $\frac{g}{g_0}\approx1-\frac{2h}{R}$.`, [r`Como $h$ é muito menor que $R$, use a aproximação: a queda relativa é $\frac{2h}{R}$.`, r`$\frac{2\cdot8850}{6{,}37\times10^6}=2{,}8\times10^{-3}$, ou seja, $0{,}28\%$.`], r`Cerca de $0{,}28\%$`, {
        takeaway: r`Altura pequena: $g$ cai cerca de $\frac{2h}{R}$ em fração.`,
      }),
    ],
    [
      exm(r`Um túnel reto atravessa a Terra (densidade uniforme, sem atrito) passando pelo centro. Quanto tempo uma pedra solta na boca leva para chegar ao outro lado?`, r`Dentro, $F=-\frac{mg_0}{R}x$: é um MHS.`, [r`Dentro, $g=g_0\frac xR$ apontando para o centro: $F=-\frac{mg_0}{R}x$. É a forma $F=-kx$ de uma mola, com $k=\frac{mg_0}R$.`, r`Então é MHS com $\omega=\sqrt{g_0/R}$ e $T=2\pi\sqrt{R/g_0}=2\pi\sqrt{\frac{6{,}37\times10^6}{9{,}8}}\approx5{,}07\times10^3$ s.`, r`Ir de uma boca à outra é **meio** período: $\approx2{,}5\times10^3$ s.`], r`$\approx2{,}5\times10^3$ s $\approx42$ min`, {
        understand: r`A força cresce com a distância ao centro e aponta para ele: é exatamente o comportamento de uma mola.`,
        takeaway: r`Força restauradora proporcional ao deslocamento ⟹ MHS.`,
      }),
      exm(r`Qual é o campo gravitacional dentro de uma casca esférica oca e uniforme?`, r`Teorema das cascas.`, [r`Num ponto interno, a parte da casca mais perto puxa mais forte, mas é menor; a parte mais longe puxa mais fraco, mas é maior.`, r`As duas compensam exatamente (por causa do $\frac1{r^2}$), em qualquer ponto interno.`], r`Zero em todo o interior`, {
        takeaway: r`Dentro de casca esférica uniforme: campo zero.`,
      }),
      exm(r`Uma haste fina de massa $M$ e comprimento $L$ está no eixo $x$, de $x=0$ a $x=L$. Ache a força sobre uma massa $m$ no ponto $x=-d$.`, r`Some pedaços $dM=\frac ML\,dx$ a distância $d+x$.`, [r`A haste não é uma partícula: divida em pedacinhos $dM=\frac ML\,dx$, cada um a distância $d+x$ da massa $m$. Todos puxam no mesmo sentido ($+x$).`, r`$F=\int_0^L\frac{Gm\,M/L}{(d+x)^2}dx=\frac{GmM}{L}\left[-\frac1{d+x}\right]_0^L=\frac{GmM}{L}\left[\frac1d-\frac1{d+L}\right]$.`, r`Simplificando: $\frac1d-\frac1{d+L}=\frac{L}{d(d+L)}$.`], r`$F=\dfrac{GMm}{d(d+L)}$, apontando para a haste`, {
        takeaway: r`Corpo extenso: integre pedacinhos $dM$. Checagem: se $d\gg L$, volta a $\frac{GMm}{d^2}$.`,
      }),
      exm(r`De quanto $g$ diminui ao subir $1$ km?`, r`$\Delta g\approx-\frac{2g_0h}{R}$.`, [r`Com $h\ll R$: $\Delta g\approx-g_0\frac{2h}R$.`, r`$\frac{2\cdot9{,}8\cdot1000}{6{,}37\times10^6}\approx3{,}1\times10^{-3}$ m/s².`], r`$\approx3{,}1\times10^{-3}$ m/s² a menos`, {
        takeaway: r`Cada km de altura tira cerca de $0{,}03\%$ de $g$.`,
      }),
      exm(r`Um anel de massa $M$ e raio $a$ cria, no seu eixo, o campo $g(z)=\dfrac{GMz}{(a^2+z^2)^{3/2}}$. Em que distância $z$ o campo é máximo?`, r`Derive e iguale a zero.`, [r`No centro ($z=0$) o campo é zero (simetria); muito longe também. Logo há um máximo no meio.`, r`Derivando (regra do quociente) e simplificando: $g'(z)\propto(a^2+z^2)-3z^2=0$.`, r`$a^2=2z^2\Rightarrow z=\frac a{\sqrt2}$.`], r`$z=\dfrac{a}{\sqrt2}$`, {
        takeaway: r`Máximo de uma função: derivada igual a zero.`,
      }),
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
      id: "ideia",
      title: "Por que um satélite não cai?",
      blocks: [
        {
          type: "text",
          text: r`Ele **cai**, o tempo todo. Imagine atirar uma pedra horizontalmente do alto de uma montanha: quanto mais rápido, mais longe ela cai. Se for rápido o bastante, a Terra "se curva para baixo" na mesma medida em que a pedra cai, e ela nunca chega ao chão. Isso é uma órbita: queda livre que nunca termina.`,
        },
        {
          type: "text",
          text: r`Numa órbita circular, a gravidade é a força **centrípeta**: $\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}$. A massa $m$ do satélite cancela, então a velocidade orbital só depende de $M$ e de $r$.`,
        },
      ],
    },
    {
      id: "velocidade",
      title: "Velocidade e período",
      blocks: [
        {
          type: "formula",
          title: "Órbita circular de raio r",
          text: r`$$v=\sqrt{\frac{GM}{r}},\qquad T=\frac{2\pi r}{v}=2\pi\sqrt{\frac{r^3}{GM}}$$ Quanto mais longe, **mais devagar** e com período maior.`,
        },
        {
          type: "list",
          items: [
            r`**Roteiro:** (1) ache o raio $r$ da órbita a partir do **centro**; (2) gravidade = centrípeta; (3) isole o que pede.`,
            r`**Massa do corpo central:** de $T^2=\frac{4\pi^2r^3}{GM}$ sai $M=\frac{4\pi^2r^3}{GT^2}$. Basta observar uma lua ou um planeta orbitando.`,
            r`**Comparações:** $v\propto r^{-1/2}$ e $T\propto r^{3/2}$. Use razões para não fazer conta com $G$.`,
          ],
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
          type: "warning",
          text: r`**Dúvida clássica:** "no espaço não tem gravidade, por isso os astronautas flutuam?" Não. Na Estação Espacial, $g$ ainda é quase $90\%$ do valor na superfície. Eles flutuam porque eles e a nave estão **em queda livre juntos**: nada empurra um contra o outro, então a balança marcaria zero.`,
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
      exm(r`Velocidade de uma órbita rasante em volta da Terra.`, r`$v=\sqrt{gR}$.`, [r`Órbita rasante: $r=R$. Gravidade = centrípeta: $mg=\frac{mv^2}{R}\Rightarrow v=\sqrt{gR}$.`, r`$\sqrt{9{,}8\cdot6{,}37\times10^6}=\sqrt{6{,}24\times10^7}\approx7{,}9\times10^3$ m/s.`], r`$\approx7{,}9$ km/s`, {
        takeaway: r`Órbita rasante da Terra: cerca de $8$ km/s.`,
      }),
      exm(r`Que força faz o papel de força centrípeta num satélite em órbita?`, r`Não há corda nem trilho.`, [r`Centrípeta não é uma força nova: é o nome do papel que alguma força real faz.`, r`No espaço, a única força sobre o satélite é a gravidade da Terra, e ela aponta para o centro do círculo.`], r`A força gravitacional da Terra`, {
        takeaway: r`Centrípeta é um papel, não uma força a mais no diagrama.`,
      }),
      exm(r`Se o raio da órbita aumenta, a velocidade do satélite aumenta ou diminui?`, r`$v=\sqrt{GM/r}$.`, [r`$r$ está no denominador: $r$ maior, $v$ menor.`, r`Faz sentido: mais longe, a gravidade é mais fraca e precisa de menos velocidade para "segurar" a curva.`], r`Diminui`, {
        takeaway: r`Órbitas mais altas são mais lentas.`,
      }),
      exm(r`A velocidade orbital depende da massa do satélite?`, r`Veja de onde vem a fórmula.`, [r`A massa $m$ aparece dos dois lados de $\frac{GMm}{r^2}=\frac{mv^2}r$ e cancela.`, r`Uma estação de $400$ t e um parafuso solto na mesma órbita andam juntos.`], r`Não`, {
        takeaway: r`Na órbita, como na queda livre, a massa de quem cai não importa.`,
      }),
      exm(r`Período de uma órbita rasante em volta da Terra.`, r`$T=\frac{2\pi R}{v}$.`, [r`Uma volta é a circunferência $2\pi R$, percorrida com $v=7{,}9$ km/s.`, r`$\frac{2\pi\cdot6{,}37\times10^6}{7{,}9\times10^3}\approx5{,}07\times10^3$ s, que dá cerca de $84$ min.`], r`$\approx84$ min`, {
        takeaway: r`Período = distância de uma volta / velocidade.`,
      }),
    ],
    [
      exm(r`Raio da órbita geoestacionária ($T=86\,400$ s).`, r`$r^3=\frac{GMT^2}{4\pi^2}$.`, [r`Geoestacionário: período de um dia. Isole $r$ em $T^2=\frac{4\pi^2r^3}{GM}$.`, r`$GMT^2=3{,}99\times10^{14}\cdot7{,}46\times10^{9}=2{,}98\times10^{24}$.`, r`Divida por $4\pi^2=39{,}5$: $r^3=7{,}54\times10^{22}$; raiz cúbica: $r\approx4{,}2\times10^7$ m. Altitude: $r-R_T\approx36\,000$ km.`], r`$r\approx4{,}2\times10^7$ m (altitude $\approx36\,000$ km)`, {
        pitfalls: [r`Esquecer de converter o dia para segundos, ou responder o raio como se fosse a altitude.`],
        takeaway: r`Período conhecido ⟹ raio pela 3ª lei de Kepler.`,
      }),
      exm(r`Velocidade de um satélite geoestacionário.`, r`$v=\frac{2\pi r}{T}$.`, [r`Com o raio já calculado: $v=\frac{2\pi\cdot4{,}22\times10^7}{86\,400}\approx3{,}1\times10^3$ m/s.`], r`$\approx3{,}1$ km/s`, {
        takeaway: r`Bem mais lento que a órbita rasante: órbitas altas são lentas.`,
      }),
      exm(r`A Estação Espacial orbita a $400$ km de altitude. Ache a velocidade e o período.`, r`$r=6{,}77\times10^6$ m.`, [r`Raio da órbita: $r=R_T+h=6{,}37\times10^6+0{,}40\times10^6=6{,}77\times10^6$ m.`, r`$v=\sqrt{\frac{GM}{r}}=\sqrt{\frac{3{,}99\times10^{14}}{6{,}77\times10^6}}\approx7{,}67$ km/s.`, r`$T=\frac{2\pi r}{v}\approx5{,}55\times10^3$ s $\approx92$ min.`], r`$v\approx7{,}7$ km/s e $T\approx92$ min`, {
        pitfalls: [r`Usar $r=400$ km.`],
        takeaway: r`Altitude + raio do planeta = raio da órbita.`,
      }),
      exm(r`Quanto vale $g$ na altura da Estação Espacial ($400$ km)? Por que os astronautas flutuam?`, r`$g=g_0\left(\frac{R}{R+h}\right)^2$.`, [r`$g=9{,}8\cdot\left(\frac{6{,}37}{6{,}77}\right)^2\approx8{,}7$ m/s²: quase $90\%$ do valor na superfície.`, r`A gravidade existe; acontece que astronauta e nave caem com a mesma aceleração, então nenhum empurra o outro.`], r`$\approx8{,}7$ m/s²; flutuam porque estão em queda livre junto com a nave`, {
        takeaway: r`"Gravidade zero" na órbita é queda livre, não ausência de gravidade.`,
      }),
      exm(r`A Terra orbita o Sol num raio de $1{,}5\times10^{11}$ m em $1$ ano ($3{,}16\times10^7$ s). Ache a massa do Sol.`, r`$M=\frac{4\pi^2r^3}{GT^2}$.`, [r`Aqui o corpo central é o Sol; a Terra é o "satélite".`, r`$r^3=(1{,}5\times10^{11})^3=3{,}38\times10^{33}$; $T^2=9{,}96\times10^{14}$.`, r`$M=\frac{39{,}5\cdot3{,}38\times10^{33}}{6{,}67\times10^{-11}\cdot9{,}96\times10^{14}}\approx2{,}0\times10^{30}$ kg.`], r`$\approx2{,}0\times10^{30}$ kg`, {
        takeaway: r`Uma órbita conhecida "pesa" o corpo central, nunca o satélite.`,
      }),
    ],
    [
      exm(r`Dois satélites orbitam a Terra com raios $r$ e $4r$. Compare as velocidades e os períodos.`, r`$v\propto r^{-1/2}$ e $T\propto r^{3/2}$.`, [r`Velocidades: $\frac{v_1}{v_2}=\sqrt{\frac{r_2}{r_1}}=\sqrt4=2$.`, r`Períodos: $\frac{T_2}{T_1}=\left(\frac{r_2}{r_1}\right)^{3/2}=4^{3/2}=8$.`], r`O de dentro é $2$ vezes mais rápido; o de fora tem período $8$ vezes maior`, {
        takeaway: r`Compare órbitas por razões de potências de $r$.`,
      }),
      exm(r`A Lua orbita a Terra a $3{,}84\times10^8$ m em $27{,}3$ dias. Ache a massa da Terra.`, r`$T=2{,}36\times10^6$ s.`, [r`Converta: $27{,}3\cdot86\,400=2{,}36\times10^6$ s.`, r`$M=\frac{4\pi^2r^3}{GT^2}=\frac{39{,}5\cdot5{,}66\times10^{25}}{6{,}67\times10^{-11}\cdot5{,}57\times10^{12}}\approx6{,}0\times10^{24}$ kg.`], r`$\approx6{,}0\times10^{24}$ kg`, {
        takeaway: r`Mesmo método do Sol: órbita da Lua dá a massa da Terra.`,
      }),
      exm(r`Qual é o período de um satélite em órbita circular de raio $2R_T$?`, r`Compare com a órbita rasante ($84$ min).`, [r`$T\propto r^{3/2}$: dobrar o raio multiplica o período por $2^{3/2}\approx2{,}83$.`, r`$84\cdot2{,}83\approx238$ min.`], r`$\approx238$ min $\approx4$ h`, {
        takeaway: r`Use uma órbita conhecida como referência e escale.`,
      }),
      exm(r`Mostre que o período de uma órbita rasante em volta de um planeta só depende da densidade $\rho$ dele.`, r`Escreva $M=\rho\cdot\frac43\pi R^3$.`, [r`Órbita rasante: $T^2=\frac{4\pi^2R^3}{GM}$.`, r`Com $M=\rho\frac43\pi R^3$: $T^2=\frac{4\pi^2R^3}{G\rho\frac43\pi R^3}=\frac{3\pi}{G\rho}$. O $R$ cancela.`, r`Para a Terra: $\sqrt{\frac{3\pi}{6{,}67\times10^{-11}\cdot5510}}\approx84$ min.`], r`$T=\sqrt{\dfrac{3\pi}{G\rho}}$`, {
        takeaway: r`Planetas de mesma densidade têm a mesma órbita rasante, qualquer que seja o tamanho.`,
      }),
      exm(r`Duas estrelas de massa $M$, separadas por $d$, giram em torno do centro de massa. Ache o período.`, r`Cada uma faz um círculo de raio $d/2$, mas a força usa a distância $d$.`, [r`Força gravitacional entre elas: $\frac{GM^2}{d^2}$ (distância $d$).`, r`Cada estrela gira num círculo de raio $\frac d2$ em torno do CM: $\frac{GM^2}{d^2}=\frac{Mv^2}{d/2}\Rightarrow v=\sqrt{\frac{GM}{2d}}$.`, r`$T=\frac{2\pi(d/2)}{v}=2\pi\sqrt{\frac{d^3}{2GM}}$.`], r`$T=2\pi\sqrt{\dfrac{d^3}{2GM}}$`, {
        pitfalls: [r`Usar o mesmo raio na lei da gravitação e na centrípeta: são $d$ e $\frac d2$.`],
        takeaway: r`Na gravitação, distância entre os corpos; na centrípeta, raio do círculo de cada um.`,
      }),
    ],
    [
      exm(r`Satélites de GPS têm período de $12$ h. A que altitude eles orbitam?`, r`Compare com o geoestacionário: $r\propto T^{2/3}$.`, [r`De $T\propto r^{3/2}$ sai $r\propto T^{2/3}$. Metade do período do geoestacionário: $r=4{,}22\times10^7\cdot\left(\frac12\right)^{2/3}=4{,}22\times10^7\cdot0{,}63\approx2{,}66\times10^7$ m.`, r`Altitude: $2{,}66\times10^7-0{,}64\times10^7\approx2{,}0\times10^7$ m.`], r`$r\approx2{,}66\times10^7$ m; altitude $\approx20\,000$ km`, {
        takeaway: r`$r\propto T^{2/3}$: escale a partir de uma órbita conhecida.`,
      }),
      exm(r`Um asteroide esférico tem raio $10$ km e densidade $2000$ kg/m³. Com que velocidade alguém entraria em órbita rasante?`, r`$v=\sqrt{\frac{GM}R}=R\sqrt{\frac43\pi G\rho}$.`, [r`Com $M=\rho\frac43\pi R^3$: $v=\sqrt{\frac{GM}{R}}=R\sqrt{\frac43\pi G\rho}$.`, r`$\frac43\pi G\rho=4{,}19\cdot6{,}67\times10^{-11}\cdot2000=5{,}6\times10^{-7}$ s⁻²; raiz: $7{,}5\times10^{-4}$.`, r`$v=10^4\cdot7{,}5\times10^{-4}\approx7{,}5$ m/s.`], r`$\approx7{,}5$ m/s: dá para entrar em órbita correndo`, {
        takeaway: r`Em corpos pequenos, a velocidade orbital é baixíssima.`,
      }),
      exm(r`Partindo de $v=\frac{2\pi r}{T}$ e da condição de órbita circular, deduza a relação entre $T$ e $r$.`, r`Gravidade = centrípeta.`, [r`Gravidade = centrípeta, por unidade de massa: $\frac{GM}{r^2}=\frac{v^2}{r}$.`, r`Troque $v=\frac{2\pi r}T$: $\frac{GM}{r^2}=\frac{4\pi^2r}{T^2}$.`, r`Isole: $T^2=\frac{4\pi^2}{GM}r^3$.`], r`$T^2=\dfrac{4\pi^2}{GM}r^3$ (3ª lei de Kepler para órbitas circulares)`, {
        takeaway: r`A 3ª lei de Kepler sai direto de "gravidade = centrípeta".`,
      }),
      exm(r`Satélite de $1000$ kg em órbita circular de raio $7{,}0\times10^6$ m. Ache a aceleração e a força gravitacional sobre ele.`, r`$a=\frac{GM}{r^2}$.`, [r`A aceleração é o campo naquele raio: $a=\frac{3{,}99\times10^{14}}{(7\times10^6)^2}=\frac{3{,}99\times10^{14}}{4{,}9\times10^{13}}\approx8{,}1$ m/s².`, r`$F=ma=1000\cdot8{,}1\approx8{,}1\times10^3$ N.`], r`$a\approx8{,}1$ m/s² e $F\approx8{,}1\times10^3$ N`, {
        takeaway: r`Em órbita, a aceleração centrípeta é igual ao $g$ local.`,
      }),
      exm(r`Qual é o menor período de rotação que um planeta de densidade $5500$ kg/m³ pode ter sem que o material do equador seja arremessado?`, r`No limite, a gravidade no equador só dá conta da centrípeta: é a órbita rasante.`, [r`Girando muito rápido, a gravidade no equador não consegue mais fornecer a centrípeta. O limite é quando o chão do equador anda exatamente como um satélite rasante.`, r`$T_{\min}=\sqrt{\frac{3\pi}{G\rho}}=\sqrt{\frac{9{,}42}{6{,}67\times10^{-11}\cdot5500}}=\sqrt{\frac{9{,}42}{3{,}67\times10^{-7}}}\approx5{,}1\times10^3$ s.`], r`$\approx5{,}1\times10^3$ s $\approx84$ min`, {
        takeaway: r`Limite de rotação = período da órbita rasante.`,
      }),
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
          type: "text",
          text: r`O $mgh$ que você conhece só vale perto do chão, onde $g$ é constante. Longe da superfície, $g$ muda com a distância, e a energia potencial precisa de outra fórmula. A escolha natural é pôr o **zero no infinito**, onde a gravidade some.`,
        },
        {
          type: "formula",
          title: "Energia potencial",
          text: r`$$U=-\frac{GMm}{r}$$ com o zero no infinito. Ela é **negativa** e cresce (fica menos negativa) quando o corpo se afasta. Perto da superfície, $\Delta U\approx mgh$ volta a valer.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "energia negativa não faz sentido!" Faz: o que importa são **diferenças** de energia. O sinal negativo só diz que o corpo está "preso no poço": para levá-lo ao infinito (onde $U=0$) você precisa **dar** energia.`,
        },
      ],
    },
    {
      id: "escape",
      title: "Velocidade de escape",
      blocks: [
        {
          type: "formula",
          title: "Velocidade de escape",
          text: r`É a menor velocidade para chegar ao infinito com velocidade zero ($E=0$): $$\tfrac12mv^2-\frac{GMm}{R}=0\Rightarrow v_e=\sqrt{\frac{2GM}{R}}=\sqrt{2gR}$$ Para a Terra, $v_e\approx11{,}2$ km/s. Não depende da massa nem da direção do lançamento.`,
        },
        {
          type: "list",
          items: [
            r`$E<0$: o corpo está **preso** (volta ou fica em órbita).`,
            r`$E=0$: escapa no limite, chegando ao infinito parado.`,
            r`$E>0$: escapa e sobra velocidade: $v_\infty^2=v^2-v_e^2$.`,
          ],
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
          text: r`De onde vem $K$: gravidade = centrípeta dá $mv^2=\frac{GMm}{r}$, então $K=\frac12mv^2=\frac{GMm}{2r}$. Repare que $U=-2K$.`,
        },
        {
          type: "warning",
          text: r`**O paradoxo do satélite:** como $E=-K$, um satélite que **perde** energia (atrito com o ar) desce para uma órbita mais baixa e fica **mais rápido**. Para subir de órbita, é preciso dar energia, e no fim o satélite anda mais devagar.`,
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
      exm(r`Energia potencial gravitacional de $1000$ kg na superfície da Terra (zero no infinito).`, r`$U=-\frac{GMm}{R}$.`, [r`Na superfície, $r=R_T$: $U=-\frac{3{,}99\times10^{14}\cdot1000}{6{,}37\times10^6}\approx-6{,}3\times10^{10}$ J.`], r`$\approx-6{,}3\times10^{10}$ J`, {
        takeaway: r`Com zero no infinito, $U$ é sempre negativa.`,
      }),
      exm(r`Por que a energia potencial gravitacional $U=-\frac{GMm}{r}$ é negativa?`, r`Onde está o zero?`, [r`O zero foi escolhido no infinito.`, r`A gravidade atrai: para levar o corpo até lá é preciso **dar** energia. Logo, em qualquer ponto mais perto, a energia é menor que zero.`], r`Porque o zero é no infinito e a gravidade atrai`, {
        takeaway: r`Negativa = preso no poço gravitacional.`,
      }),
      exm(r`Velocidade de escape da Terra.`, r`$v_e=\sqrt{2gR}$.`, [r`Energia total zero: $\frac12mv_e^2=\frac{GMm}{R}\Rightarrow v_e=\sqrt{\frac{2GM}{R}}=\sqrt{2gR}$.`, r`$\sqrt{2\cdot9{,}8\cdot6{,}37\times10^6}=\sqrt{1{,}25\times10^8}\approx1{,}12\times10^4$ m/s.`], r`$\approx11{,}2$ km/s`, {
        takeaway: r`Escape: $E=0$, ou seja, $K$ inicial paga todo o poço.`,
      }),
      exm(r`Numa órbita circular, qual é a relação entre a energia mecânica $E$ e a energia cinética $K$?`, r`$K=\frac{GMm}{2r}$ e $U=-2K$.`, [r`Gravidade = centrípeta dá $K=\frac{GMm}{2r}$, e $U=-\frac{GMm}{r}=-2K$.`, r`$E=K+U=K-2K=-K$.`], r`$E=-K$`, {
        takeaway: r`Órbita circular: $E=-K=\frac U2$.`,
      }),
      exm(r`A velocidade de escape depende da massa do foguete?`, r`Olhe a fórmula.`, [r`A massa do foguete aparece em $K$ e em $U$ e cancela: $v_e=\sqrt{2GM/R}$ só tem a massa do planeta.`, r`A **energia** necessária depende da massa; a **velocidade**, não.`], r`Não`, {
        takeaway: r`Foguete pesado precisa de mais energia, mas da mesma velocidade.`,
      }),
    ],
    [
      exm(r`Energia mecânica de um satélite de $500$ kg em órbita circular de raio $7{,}0\times10^6$ m.`, r`$E=-\frac{GMm}{2r}$.`, [r`$E=-\frac{3{,}99\times10^{14}\cdot500}{2\cdot7\times10^6}=-\frac{2{,}0\times10^{17}}{1{,}4\times10^7}\approx-1{,}4\times10^{10}$ J.`], r`$\approx-1{,}4\times10^{10}$ J`, {
        pitfalls: [r`Esquecer o $2$ no denominador: isso daria $U$, não $E$.`],
        takeaway: r`Energia de órbita: metade da potencial.`,
      }),
      exm(r`Velocidade de escape da Lua ($M_L=7{,}35\times10^{22}$ kg, $R_L=1{,}74\times10^6$ m).`, r`$v_e=\sqrt{\frac{2GM}{R}}$.`, [r`$\frac{2\cdot6{,}67\times10^{-11}\cdot7{,}35\times10^{22}}{1{,}74\times10^6}=5{,}6\times10^6$ m²/s².`, r`Raiz: $\approx2{,}4\times10^3$ m/s.`], r`$\approx2{,}4$ km/s`, {
        takeaway: r`Corpo menos massivo, poço mais raso, escape mais fácil.`,
      }),
      exm(r`Mostre que a velocidade de escape a partir de uma órbita circular é $\sqrt2$ vezes a velocidade orbital.`, r`Compare $\sqrt{2GM/r}$ com $\sqrt{GM/r}$.`, [r`No mesmo raio $r$: $v_{\text{órbita}}=\sqrt{GM/r}$ e $v_e=\sqrt{2GM/r}$.`, r`$\frac{v_e}{v}=\sqrt{\frac{2GM/r}{GM/r}}=\sqrt2$.`], r`$v_e=\sqrt2\,v_{\text{órbita}}$`, {
        takeaway: r`Do mesmo ponto, escapar exige $\sqrt2$ vezes a velocidade de órbita.`,
      }),
      exm(r`O atrito com a atmosfera tira energia de um satélite. O que acontece com o raio da órbita e com a velocidade?`, r`$E=-\frac{GMm}{2r}=-K$.`, [r`$E$ diminui (fica mais negativa). Em $E=-\frac{GMm}{2r}$, isso exige $r$ menor.`, r`Como $K=-E$, $K$ aumenta: a velocidade aumenta. A queda converte potencial em cinética, mais do que o atrito tira.`], r`Desce de órbita e fica mais rápido`, {
        understand: r`Ao descer, a potencial cai o **dobro** do que a cinética sobe ($U=-2K$). O atrito leva uma parte; o resto vira velocidade.`,
        takeaway: r`Satélite freado pelo ar cai para uma órbita mais baixa e mais rápida.`,
      }),
      exm(r`Um objeto é lançado para cima com metade da velocidade de escape. Que altura máxima ele atinge?`, r`Conservação de energia com $U=-\frac{GMm}r$.`, [r`Energia cinética inicial: $\frac12m\frac{v_e^2}4=\frac14\cdot\frac{GMm}{R}$ (porque $\frac12mv_e^2=\frac{GMm}R$).`, r`Conservação até parar no raio $r$: $\frac{GMm}{4R}-\frac{GMm}{R}=-\frac{GMm}{r}$.`, r`$-\frac{3}{4R}=-\frac1r\Rightarrow r=\frac{4R}3$, ou seja, $h=\frac R3$.`], r`$h=\dfrac R3\approx2{,}1\times10^3$ km`, {
        pitfalls: [r`Usar $mgh$: com alturas comparáveis a $R$, $g$ não é constante.`],
        takeaway: r`Alturas grandes: conservação de energia com $U=-\frac{GMm}r$.`,
      }),
    ],
    [
      exm(r`Que energia leva $1000$ kg da superfície a uma órbita circular de raio $2R_T$ (despreze a rotação)?`, r`$\Delta E=E_{\text{órbita}}-U_{\text{superfície}}$.`, [r`No chão (parado): $E_i=-\frac{GMm}R$. Na órbita: $E_f=-\frac{GMm}{2\cdot2R}=-\frac{GMm}{4R}$.`, r`$\Delta E=\frac34\frac{GMm}R$, com $\frac{GMm}R=6{,}26\times10^{10}$ J.`], r`$\approx4{,}7\times10^{10}$ J`, {
        takeaway: r`Energia gasta = energia final da órbita − energia inicial no chão.`,
      }),
      exm(r`Que trabalho é preciso para passar um satélite de $1000$ kg da órbita de raio $2R_T$ para a de raio $3R_T$?`, r`$\Delta E=\frac{GMm}2\left(\frac1{2R}-\frac1{3R}\right)$.`, [r`$\Delta E=E_f-E_i=-\frac{GMm}{6R}+\frac{GMm}{4R}=\frac{GMm}{12R}$.`, r`$\frac{6{,}26\times10^{10}}{12}\approx5{,}2\times10^9$ J.`], r`$\approx5{,}2\times10^9$ J`, {
        takeaway: r`Subir de órbita custa a diferença das energias $-\frac{GMm}{2r}$.`,
      }),
      exm(r`Até que raio seria preciso comprimir o Sol ($2{,}0\times10^{30}$ kg) para a velocidade de escape virar a da luz?`, r`$v_e=c\Rightarrow R=\frac{2GM}{c^2}$.`, [r`Iguale $\sqrt{\frac{2GM}{R}}=c$ e isole: $R=\frac{2GM}{c^2}$.`, r`$\frac{2\cdot6{,}67\times10^{-11}\cdot2\times10^{30}}{9\times10^{16}}\approx3\times10^3$ m.`], r`$\approx3$ km (raio de Schwarzschild)`, {
        takeaway: r`Nem a luz escapa: é a ideia de buraco negro.`,
      }),
      exm(r`Um projétil sai da superfície da Terra a $15$ km/s. Ele escapa? Com que velocidade fica bem longe?`, r`$v_\infty^2=v^2-v_e^2$.`, [r`$15>11{,}2$ km/s: escapa.`, r`Energia: $\frac12v^2-\frac{GM}R=\frac12v_\infty^2$, e $\frac{GM}R=\frac12v_e^2$. Logo $v_\infty^2=v^2-v_e^2=225-125=100$.`], r`Escapa, com $v_\infty\approx10$ km/s`, {
        pitfalls: [r`Fazer $15-11{,}2$: velocidades não se subtraem, energias sim.`],
        takeaway: r`Some/subtraia **quadrados** de velocidade (energias).`,
      }),
      exm(r`Um satélite em órbita circular liga o motor e passa a ter $\sqrt2$ vezes a velocidade orbital. O que acontece?`, r`Compare com a escape a partir da órbita.`, [r`Vimos que, do mesmo raio, $v_e=\sqrt2\,v_{\text{órbita}}$.`, r`Então ele atinge exatamente a escape: $E=0$, e vai para o infinito.`], r`Escapa (trajetória parabólica)`, {
        takeaway: r`$E<0$ elipse/círculo; $E=0$ parábola; $E>0$ hipérbole.`,
      }),
    ],
    [
      exm(r`O equador gira a $465$ m/s para leste. Lançando para leste, que velocidade em relação ao chão basta para escapar?`, r`A rotação já dá parte da velocidade.`, [r`Em relação ao centro da Terra, o foguete já começa com $0{,}47$ km/s.`, r`Basta somar o que falta: $11{,}2-0{,}47\approx10{,}7$ km/s.`], r`$\approx10{,}7$ km/s (por isso as bases de lançamento ficam perto do equador)`, {
        takeaway: r`Lançar a favor da rotação economiza velocidade.`,
      }),
      exm(r`Mostre que, para $h\ll R$, a diferença de energia potencial $U(R+h)-U(R)$ é $mgh$.`, r`Coloque no mesmo denominador.`, [r`$\Delta U=-\frac{GMm}{R+h}+\frac{GMm}R=GMm\left(\frac1R-\frac1{R+h}\right)=\frac{GMmh}{R(R+h)}$.`, r`Com $h\ll R$, $R+h\approx R$: $\Delta U\approx\frac{GMm}{R^2}h=mgh$.`], r`$\Delta U=mgh\cdot\dfrac{R}{R+h}\approx mgh$`, {
        takeaway: r`$mgh$ é o caso particular de $-\frac{GMm}r$ perto da superfície.`,
      }),
      exm(r`Velocidade para escapar do Sistema Solar partindo da órbita da Terra ($r=1{,}5\times10^{11}$ m, $M_S=2{,}0\times10^{30}$ kg), ignorando a Terra.`, r`$v_e=\sqrt{\frac{2GM_S}{r}}$.`, [r`Mesma fórmula, com o Sol no lugar da Terra: $GM_S=1{,}33\times10^{20}$.`, r`$\frac{2\cdot1{,}33\times10^{20}}{1{,}5\times10^{11}}=1{,}78\times10^9$; raiz: $\approx4{,}2\times10^4$ m/s.`], r`$\approx42$ km/s (a Terra já anda a $30$ km/s, que ajuda)`, {
        takeaway: r`A fórmula do escape vale para qualquer corpo central.`,
      }),
      exm(r`Um satélite perde uma pequena energia $|\Delta E|$ por atrito. De quanto muda a velocidade?`, r`$E=-\frac12mv^2$.`, [r`Na órbita circular, $E=-K=-\frac12mv^2$.`, r`Diferenciando: $\Delta E=-mv\,\Delta v\Rightarrow\Delta v=-\frac{\Delta E}{mv}$.`, r`Como $\Delta E<0$ (perdeu energia), $\Delta v>0$.`], r`$\Delta v=\dfrac{|\Delta E|}{mv}$: a velocidade **aumenta**`, {
        takeaway: r`Perder energia na órbita aumenta a velocidade.`,
      }),
      exm(r`Por que é mais barato (em energia) ir da superfície da Lua a uma órbita lunar do que da Terra a uma órbita terrestre? Compare as velocidades de escape.`, r`$v_e=\sqrt{2GM/R}$.`, [r`Terra: $11{,}2$ km/s. Lua: $2{,}4$ km/s.`, r`A energia por kg para escapar é $\frac12v_e^2$: a razão é $\left(\frac{11{,}2}{2{,}4}\right)^2\approx22$.`], r`O poço gravitacional da Lua é cerca de $22$ vezes mais raso`, {
        takeaway: r`Energia vai com o **quadrado** da velocidade.`,
      }),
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
          type: "text",
          text: r`Kepler descobriu essas leis olhando dados de astronomia, décadas antes de Newton. Depois Newton mostrou que todas saem da lei da gravitação. Na prova, pense nelas como **atalhos**: cada uma resume uma lei de conservação ou a condição de órbita.`,
        },
        {
          type: "list",
          items: [
            r`**1ª lei (órbitas):** os planetas descrevem **elipses**, com o Sol num dos focos. O círculo é o caso particular de elipse com os dois focos no centro.`,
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
          text: r`A constante da 3ª lei depende da massa do corpo **central**. Ela é uma para os planetas (Sol) e outra para as luas de Júpiter. Só compare órbitas em volta do **mesmo** corpo.`,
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
          type: "warning",
          text: r`**Dúvida clássica:** $r_pv_p=r_av_a$ só vale no periélio e no afélio, onde $\vec v\perp\vec r$. Em outros pontos, o momento angular é $mrv\sin\theta$. E o semieixo é a **média** de $r_p$ e $r_a$ (medidos do Sol), não a soma.`,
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
      exm(r`Qual é a forma das órbitas dos planetas, segundo a 1ª lei de Kepler?`, r`Onde fica o Sol?`, [r`A 1ª lei diz que a órbita é uma elipse.`, r`O Sol não fica no centro, e sim num dos **focos**.`], r`Elipses com o Sol num foco`, {
        takeaway: r`Sol no foco, não no centro.`,
      }),
      exm(r`O que diz a 2ª lei de Kepler sobre a velocidade de um planeta ao longo da órbita?`, r`Áreas iguais em tempos iguais.`, [r`Perto do Sol, o raio é curto: para varrer a mesma área no mesmo tempo, o planeta precisa percorrer um arco maior, ou seja, andar mais rápido.`, r`Longe do Sol, o raio é longo e um arco curto já varre a mesma área.`], r`É maior no periélio e menor no afélio`, {
        takeaway: r`Perto do Sol, rápido; longe, devagar.`,
      }),
      exm(r`Escreva a 3ª lei de Kepler para o Sistema Solar em anos e UA.`, r`$T^2\propto a^3$.`, [r`$T^2=k\,a^3$, com a mesma $k$ para todos os planetas.`, r`Use a Terra para achar $k$: $T=1$ ano e $a=1$ UA dão $1^2=k\cdot1^3$, então $k=1$.`], r`$T^2=a^3$`, {
        takeaway: r`Calibre a constante com uma órbita conhecida.`,
      }),
      exm(r`Um planeta tem semieixo maior de $4$ UA. Qual é o período dele?`, r`$T=a^{3/2}$.`, [r`$T^2=4^3=64\Rightarrow T=8$ anos.`], r`$8$ anos`, {
        takeaway: r`Em anos e UA: $T=a^{3/2}$.`,
      }),
      exm(r`Em que época do ano a Terra anda mais rápido na órbita? (O periélio é no começo de janeiro.)`, r`2ª lei.`, [r`Pela 2ª lei, a velocidade é máxima no periélio.`, r`O periélio é no começo de janeiro.`], r`No começo de janeiro`, {
        pitfalls: [r`Confundir com as estações: elas vêm da inclinação do eixo, não da distância ao Sol.`],
        takeaway: r`Velocidade máxima = periélio.`,
      }),
    ],
    [
      exm(r`Marte tem semieixo de $1{,}52$ UA. Qual é o período?`, r`$T=a^{3/2}$.`, [r`$T=1{,}52^{3/2}=1{,}52\cdot\sqrt{1{,}52}=1{,}52\cdot1{,}233\approx1{,}88$ ano.`], r`$\approx1{,}88$ ano`, {
        takeaway: r`$a^{3/2}=a\sqrt a$: um jeito fácil de fazer na mão.`,
      }),
      exm(r`Júpiter leva $11{,}86$ anos para dar uma volta. Qual é o semieixo da órbita?`, r`$a=T^{2/3}$.`, [r`Isole: $a^3=T^2=140{,}7$.`, r`$a=\sqrt[3]{140{,}7}\approx5{,}2$ UA.`], r`$\approx5{,}2$ UA`, {
        takeaway: r`Do período ao semieixo: $a=T^{2/3}$.`,
      }),
      exm(r`Um cometa tem periélio a $0{,}5$ UA e afélio a $35$ UA. Qual é o período?`, r`$a=\frac{r_p+r_a}2$.`, [r`O eixo maior vai do periélio ao afélio: $2a=r_p+r_a\Rightarrow a=17{,}75$ UA.`, r`$T=17{,}75^{3/2}=17{,}75\cdot4{,}21\approx75$ anos.`], r`$\approx75$ anos`, {
        pitfalls: [r`Usar o afélio ($35$ UA) como se fosse o semieixo.`],
        takeaway: r`Semieixo = média de periélio e afélio.`,
      }),
      exm(r`No mesmo cometa, quanto a velocidade no periélio é maior que no afélio?`, r`$r_pv_p=r_av_a$.`, [r`Momento angular conservado; nos extremos, $\vec v\perp\vec r$: $r_pv_p=r_av_a$.`, r`$\frac{v_p}{v_a}=\frac{r_a}{r_p}=\frac{35}{0{,}5}=70$.`], r`$70$ vezes`, {
        takeaway: r`Nos extremos da elipse, $v\propto\frac1r$.`,
      }),
      exm(r`A 2ª lei de Kepler é consequência de qual lei de conservação?`, r`A gravidade aponta para o Sol.`, [r`A força gravitacional é **central**: aponta sempre para o Sol.`, r`Força paralela ao raio não faz torque em relação ao Sol, então $\vec L$ se conserva. A taxa de área varrida é $\frac{L}{2m}$, constante.`], r`Conservação do momento angular`, {
        takeaway: r`Força central ⟹ $L$ conservado ⟹ lei das áreas.`,
      }),
    ],
    [
      exm(r`Ache a excentricidade da órbita do cometa com periélio $0{,}5$ UA e afélio $35$ UA.`, r`$e=\frac{r_a-r_p}{r_a+r_p}$.`, [r`$e=\frac{35-0{,}5}{35+0{,}5}=\frac{34{,}5}{35{,}5}\approx0{,}97$.`, r`$e=0$ seria círculo; perto de $1$, elipse muito achatada.`], r`$e\approx0{,}97$ (elipse muito alongada)`, {
        takeaway: r`Excentricidade entre $0$ (círculo) e $1$ (quase parábola).`,
      }),
      exm(r`Um satélite tem perigeu a $7000$ km e apogeu a $13\,000$ km do centro da Terra. Ache a velocidade no perigeu e no apogeu.`, r`*Vis-viva* com $a=10\,000$ km.`, [r`Semieixo: $a=\frac{7000+13\,000}{2}=10\,000$ km $=10^7$ m.`, r`*Vis-viva* no perigeu: $v_p^2=3{,}99\times10^{14}\left(\frac2{7\times10^6}-\frac1{10^7}\right)=3{,}99\times10^{14}\cdot1{,}86\times10^{-7}=7{,}4\times10^7$, então $v_p\approx8{,}6$ km/s.`, r`Momento angular: $v_a=v_p\frac{7000}{13\,000}\approx4{,}6$ km/s.`], r`$v_p\approx8{,}6$ km/s e $v_a\approx4{,}6$ km/s`, {
        takeaway: r`*Vis-viva* dá uma velocidade; $r_pv_p=r_av_a$ dá a outra.`,
      }),
      exm(r`Qual é o período desse satélite (semieixo $10\,000$ km)?`, r`$T=2\pi\sqrt{a^3/GM}$.`, [r`Na 3ª lei, use o semieixo no lugar do raio.`, r`$\frac{a^3}{GM}=\frac{10^{21}}{3{,}99\times10^{14}}=2{,}5\times10^6$ s²; raiz $\approx1584$ s.`, r`$T=2\pi\cdot1584\approx9{,}95\times10^3$ s.`], r`$T\approx9{,}95\times10^3$ s $\approx2{,}8$ h`, {
        takeaway: r`Elipse: troque $r$ por $a$ na fórmula do período.`,
      }),
      exm(r`A constante $T^2/a^3$ das luas de Júpiter é a mesma dos planetas em volta do Sol?`, r`$\frac{T^2}{a^3}=\frac{4\pi^2}{GM}$.`, [r`A constante é $\frac{4\pi^2}{GM}$, com $M$ a massa do corpo central.`, r`Júpiter tem cerca de $\frac1{1000}$ da massa do Sol, então a constante é cerca de $1000$ vezes maior.`], r`Não: é cerca de $1000$ vezes maior`, {
        takeaway: r`Cada corpo central tem a sua constante de Kepler.`,
      }),
      exm(r`Com que taxa a reta Sol–Terra varre área? ($r=1{,}5\times10^{11}$ m, $v=3{,}0\times10^4$ m/s.)`, r`Em órbita quase circular, $\frac{dA}{dt}=\frac{rv}2$.`, [r`Num tempo $dt$, a Terra anda $v\,dt$ e varre um triângulo fino de base $v\,dt$ e altura $r$: $dA=\frac12rv\,dt$.`, r`$\frac{dA}{dt}=\frac{1{,}5\times10^{11}\cdot3\times10^4}2\approx2{,}3\times10^{15}$ m²/s.`], r`$\approx2{,}3\times10^{15}$ m²/s`, {
        takeaway: r`Taxa de área $=\frac{rv_\perp}{2}=\frac{L}{2m}$.`,
      }),
    ],
    [
      exm(r`Uma nave vai da órbita da Terra ($1$ UA) à de Marte ($1{,}52$ UA) por uma elipse tangente às duas (transferência de Hohmann). Quanto tempo dura a viagem?`, r`$a=\frac{1+1{,}52}2$; a viagem é meia volta.`, [r`A elipse de transferência tem periélio na Terra e afélio em Marte: $a=\frac{1+1{,}52}2=1{,}26$ UA.`, r`Período dessa elipse: $T=1{,}26^{3/2}\approx1{,}41$ ano.`, r`A nave só percorre do periélio ao afélio: meia volta, $0{,}71$ ano $\approx259$ dias.`], r`$\approx259$ dias`, {
        takeaway: r`Hohmann: semieixo = média dos raios; tempo = meio período.`,
      }),
      exm(r`Io orbita Júpiter a $4{,}22\times10^8$ m em $1{,}77$ dia. Ache a massa de Júpiter.`, r`$M=\frac{4\pi^2a^3}{GT^2}$, com $T=1{,}53\times10^5$ s.`, [r`Converta: $1{,}77\cdot86\,400=1{,}53\times10^5$ s.`, r`$a^3=7{,}52\times10^{25}$ m³; $GT^2=6{,}67\times10^{-11}\cdot2{,}34\times10^{10}=1{,}56$.`, r`$M=\frac{39{,}5\cdot7{,}52\times10^{25}}{1{,}56}\approx1{,}9\times10^{27}$ kg.`], r`$\approx1{,}9\times10^{27}$ kg`, {
        takeaway: r`Uma lua basta para "pesar" o planeta.`,
      }),
      exm(r`Deduza a equação *vis-viva* $v^2=GM\left(\frac2r-\frac1a\right)$ a partir da energia de uma órbita elíptica.`, r`Use $E=-\frac{GMm}{2a}$.`, [r`A energia se conserva em toda a órbita e vale $E=-\frac{GMm}{2a}$.`, r`Em um ponto qualquer: $\frac12mv^2-\frac{GMm}r=-\frac{GMm}{2a}$.`, r`Divida por $\frac m2$: $v^2=\frac{2GM}r-\frac{GM}a$.`], r`$v^2=GM\left(\dfrac2r-\dfrac1a\right)$`, {
        takeaway: r`*Vis-viva* é conservação de energia com $E=-\frac{GMm}{2a}$.`,
      }),
      exm(r`Mostre que no periélio de uma elipse $v_p=\sqrt{\dfrac{GM}{a}\cdot\dfrac{1+e}{1-e}}$.`, r`$r_p=a(1-e)$ na *vis-viva*.`, [r`Da definição de $e$: $r_p=a(1-e)$.`, r`*Vis-viva*: $v_p^2=GM\left(\frac{2}{a(1-e)}-\frac1a\right)=\frac{GM}a\cdot\frac{2-(1-e)}{1-e}=\frac{GM}a\cdot\frac{1+e}{1-e}$.`], r`$v_p^2=\dfrac{GM}a\cdot\dfrac{1+e}{1-e}$`, {
        takeaway: r`Com $e=0$ volta a $v=\sqrt{GM/a}$, a órbita circular.`,
      }),
      exm(r`Duas órbitas em volta da Terra têm o mesmo semieixo maior: uma circular e outra bem alongada. Compare os períodos e as energias.`, r`$T$ e $E$ só dependem de $a$.`, [r`$T=2\pi\sqrt{a^3/GM}$ e $E=-\frac{GMm}{2a}$: nenhuma das duas depende da excentricidade.`, r`Mesmo $a$ ⟹ mesmo $T$ e mesma $E$.`], r`Mesmo período e mesma energia (para a mesma massa)`, {
        takeaway: r`Período e energia dependem só do semieixo, não da forma da elipse.`,
      }),
    ],
  ],
  moreTopics: [],
};
