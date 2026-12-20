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
          text: r`Newton teve uma sacada que mudou a física: a força que faz a maçã cair no chão é exatamente a **mesma** que segura a Lua em órbita ao redor da Terra. Toda massa no universo atrai toda outra massa. Entre dois objetos do dia a dia (como duas pessoas numa sala), essa força é ridícula de pequena; ela só fica perceptível quando pelo menos um dos corpos tem massa de planeta ou estrela.`,
        },
        {
          type: "formula",
          title: "Lei de Newton da gravitação",
          text: r`$$F = \frac{GMm}{r^2}, \qquad G = 6{,}67 \times 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$$ Aqui $M$ e $m$ são as massas (em $\text{kg}$), $G$ é a constante da gravitação universal e $r$ é a distância entre os **centros** dos dois corpos (em $\text{m}$). A força é sempre **atrativa**, ao longo da reta que liga os centros.`,
        },
        {
          type: "intuition",
          title: "Por que cai com o quadrado da distância?",
          text: r`Imagine uma lâmpada acesa irradiando luz igualmente para todos os lados: a uma distância $r$, a luz se espalha por uma esfera de área $4\pi r^2$. Dobrando a distância ($2r$), a mesma energia se espalha por uma área $4$ vezes maior. A gravidade se espalha no espaço 3D da mesma maneira: **dobrou $r$, a força cai para $\dfrac{1}{4}$**; triplicou $r$, cai para $\dfrac{1}{9}$.`,
        },
        {
          type: "list",
          items: [
            r`**Proporcional às massas ($Mm$):** dobrou uma das massas, dobrou a força.`,
            r`**Ação e reação (3ª lei de Newton):** a força que $M$ faz em $m$ tem o **mesmo módulo** que a força que $m$ faz em $M$, em sentidos opostos. A Terra puxa você com o seu peso, e você puxa a Terra com exatamente a mesma força; ela quase não acelera porque $M_T$ é gigantesca ($a = F/M_T$).`,
            r`**Várias massas (superposição):** calcule a força de cada massa separadamente e faça a **soma vetorial** — atenção aos ângulos e sinais.`,
          ],
        },
        {
          type: "compare",
          title: "O que fazer sempre vs. Erros clássicos de prova",
          left: {
            label: "Jeito certo",
            tone: "good",
            items: [
              r`Medir $r$ de **centro a centro**: para um satélite a altura $h$, use $r = R + h$.`,
              r`Lembrar que as forças do par ação-reação são **iguais**, mesmo quando um corpo é enorme e o outro é pequeno.`,
              r`Somar forças de vários corpos como **vetores**.`,
            ],
          },
          right: {
            label: "Armadilha clássica",
            tone: "bad",
            items: [
              r`Achar que dobrar a distância reduz a força à **metade** (na verdade cai para $\dfrac{1}{4}$).`,
              r`Colocar só a altitude $h$ no denominador em vez de $R + h$.`,
              r`Achar que o planeta puxa o satélite com mais força do que o satélite puxa o planeta.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Ponto de força nula entre Terra e Lua",
          open: true,
          statement: r`A massa da Terra é $M_T = 81\,M_L$ ($81$ vezes a massa da Lua), e a distância entre seus centros é $d$. A que distância do centro da Terra, na reta que liga Terra e Lua, uma sonda espacial sente força gravitacional resultante **nula**?`,
          understand: r`Entre a Terra e a Lua, a Terra puxa a sonda para um lado e a Lua puxa para o outro. Para a resultante zerar, os módulos das duas forças têm que empatar. Como a Terra é muito mais massiva, esse ponto deve ficar bem mais perto da Lua.`,
          steps: [
            r`**Defina as distâncias:** chame de $x$ a distância da sonda ao centro da Terra ($0 < x < d$). Logo, a distância ao centro da Lua é $d - x$.`,
            r`**Iguale os módulos das forças:** $$\frac{GM_T m}{x^2} = \frac{GM_L m}{(d-x)^2}.$$ Repare que $G$ e a massa $m$ da sonda cancelam dos dois lados.`,
            r`**Substitua $M_T = 81\,M_L$ e simplifique $M_L$:** $$\frac{81}{x^2} = \frac{1}{(d-x)^2} \implies \left(\frac{x}{d-x}\right)^2 = 81.$$`,
            r`**Tire a raiz quadrada** (usando a raiz positiva, já que $x$ e $d-x$ são positivos entre os dois astros): $$\frac{x}{d-x} = 9 \implies x = 9(d-x) = 9d - 9x \implies 10x = 9d \implies x = 0{,}9\,d.$$`,
          ],
          answer: r`$x = 0{,}9\,d$ do centro da Terra (a $0{,}1\,d$ do centro da Lua)`,
          pitfalls: [
            r`Esquecer de tirar a raiz quadrada de $81$ e resolver $\frac{x}{d-x} = 81$.`,
          ],
          takeaway: r`Em problemas de equilíbrio gravitacional, $G$ e a massa de prova $m$ cancelam na hora; basta igualar $\dfrac{M_1}{r_1^2} = \dfrac{M_2}{r_2^2}$.`,
        },
        {
          type: "checkpoint",
          question: r`Um satélite $A$ está pousado na superfície de um planeta de raio $R$ ($r_A = R$), e um satélite idêntico $B$ está a uma altitude $h = 2R$ acima da superfície. Qual é a razão $F_A / F_B$ entre as forças gravitacionais sobre eles?`,
          options: [
            {
              label: r`$4$`,
              feedback: r`Cuidado! Você usou $r_B = 2R$, mas $2R$ é apenas a **altitude** $h$. A distância até o **centro** do planeta é $r_B = R + h = 3R$.`,
            },
            {
              label: r`$9$`,
              correct: true,
              feedback: r`Exato! A distância de $B$ ao centro é $r_B = R + 2R = 3R$. Como a distância triplicou, a força cai por $3^2 = 9$, então $F_A = 9F_B$.`,
            },
            {
              label: r`$3$`,
              feedback: r`Atenção ao expoente: a distância ao centro triplicou ($R + 2R = 3R$), e a força varia com $1/r^2$, caindo por um fator $3^2 = 9$.`,
            },
          ],
        },
      ],
    },
    {
      id: "campo",
      title: "Campo gravitacional",
      blocks: [
        {
          type: "text",
          text: r`Em vez de recalcular $\frac{GMm}{r^2}$ do zero para cada objeto que aparece, vale a pena descrever o que o planeta faz no espaço ao redor dele: o **campo gravitacional** $g$ mede a força por quilograma ($g = F/m$). Qualquer massa $m$ colocada naquele ponto sente $F = mg$. É exatamente o mesmo $g$ de "$P = mg$" que você usa desde o ensino médio — só que agora você sabe de onde ele vem.`,
        },
        {
          type: "formula",
          title: "Campo gravitacional de um corpo esférico (para r ≥ R)",
          text: r`$$g(r) = \frac{F}{m} = \frac{GM}{r^2}, \qquad \text{na superfície: } g_0 = \frac{GM}{R^2}$$ Da fórmula na superfície sai um **atalho de ouro**: $GM = g_0 R^2$. Trocando $GM$ por $g_0 R^2$, o campo a qualquer altura $h$ acima da superfície ($r = R + h$) vira: $$g(h) = g_0\left(\frac{R}{R+h}\right)^2$$ sem precisar decorar nem multiplicar $G$ e $M$!`,
        },
        {
          type: "intuition",
          title: "Por que tratamos g como constante no dia a dia?",
          text: r`Para alturas pequenas comparadas ao raio do planeta ($h \ll R$), a aproximação binomial $(1 + h/R)^{-2} \approx 1 - 2h/R$ dá $\dfrac{g}{g_0} \approx 1 - \dfrac{2h}{R}$. Mesmo no topo do Everest ($h = 8{,}85\ \text{km}$ diante de $R_T = 6\,370\ \text{km}$), $g$ diminui menos de $0{,}3\%$. Por isso $g \approx 9{,}8\ \text{m/s}^2$ funciona tão bem perto do chão.`,
        },
        {
          type: "recipe",
          title: "Qual fórmula de g usar na hora da prova",
          steps: [
            r`**O enunciado deu $G$ e $M$ (ou pediu a massa $M$)?** Use direto $g = \dfrac{GM}{r^2}$, lembrando que $r = R + h$.`,
            r`**O enunciado deu $g_0$, $R$ e a altura $h$ (ou pediu comparação)?** Use o atalho $g = g_0\left(\dfrac{R}{R+h}\right)^2$: as constantes cancelam e você evita potências de $10$.`,
            r`**A altura é minúscula ($h \ll R$) e pediu a queda percentual?** Use $\dfrac{\Delta g}{g_0} \approx -\dfrac{2h}{R}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Onde a gravidade cai pela metade?",
          open: true,
          statement: r`A que altura $h$ acima da superfície da Terra o campo gravitacional $g$ vale a metade do valor na superfície ($g_0/2$)? (Considere $R_T = 6{,}37 \times 10^6\ \text{m}$.)`,
          understand: r`Como o problema compara $g$ com $g_0$ e não exige usar $G$ ou $M_T$, o atalho $g/g_0 = (R_T/r)^2$ resolve tudo em três linhas. Só cuidado no fim para passar de distância ao centro ($r$) para altitude ($h = r - R_T$).`,
          steps: [
            r`**Monte a razão entre o ponto e a superfície:** $$\frac{g}{g_0} = \left(\frac{R_T}{r}\right)^2 = \frac{1}{2}.$$`,
            r`**Inverta a fração e tire a raiz quadrada:** $$\left(\frac{r}{R_T}\right)^2 = 2 \implies r = \sqrt{2}\,R_T \approx 1{,}414\,R_T.$$`,
            r`**Subtraia o raio da Terra para achar a altitude $h$:** $$h = r - R_T = (\sqrt{2}-1)R_T \approx 0{,}414 \times 6{,}37 \times 10^6\ \text{m} \approx 2{,}64 \times 10^6\ \text{m}.$$`,
          ],
          answer: r`$h = (\sqrt{2}-1)R_T \approx 2{,}6 \times 10^3\ \text{km}$`,
          pitfalls: [
            r`Parar em $r = \sqrt{2}\,R_T \approx 1{,}41\,R_T$ e esquecer de subtrair $R_T$: $r$ é a distância ao centro, enquanto $h$ é a altura acima da superfície.`,
          ],
        },
      ],
    },
    {
      id: "dentro",
      title: "Dentro do planeta: o teorema das cascas",
      blocks: [
        {
          type: "text",
          text: r`Todas as fórmulas anteriores valem **do lado de fora** do planeta ($r \ge R$). Se você cavar um túnel até o interior da Terra ($r < R$), a fórmula $GM/r^2$ não pode continuar valendo — senão $g$ iria para infinito no centro! Para saber o campo lá dentro, usamos o **Teorema das Cascas Esféricas** de Newton:`,
        },
        {
          type: "list",
          items: [
            r`**Quem está fora da casca:** uma casca esférica uniforme atrai qualquer corpo externo exatamente como se toda a massa da casca estivesse concentrada no centro.`,
            r`**Quem está dentro da casca:** uma casca esférica uniforme exerce **força resultante zero** em qualquer ponto do seu interior. A parte da casca mais perto de você puxa mais forte, mas tem menos massa; a parte oposta está mais longe, mas tem uma área maior puxando — pelo fator $1/r^2$, os dois lados se cancelam exatamente.`,
          ],
        },
        {
          type: "intuition",
          title: "Só conta a massa abaixo dos seus pés",
          text: r`Imagine estar a uma distância $r < R$ do centro de um planeta esférico de densidade uniforme $\rho$. Toda a matéria em raios maiores que $r$ forma cascas acima de você — e pelo teorema das cascas, toda ela se cancela! Só atrai você a esfera interna de raio $r$, cuja massa cresce com o volume ($M_{\text{int}} = M(r/R)^3$). Dividindo por $r^2$, sobra $g(r) \propto \dfrac{r^3}{r^2} = r$.`,
        },
        {
          type: "formula",
          title: "Campo de um planeta de densidade uniforme (dentro e fora)",
          text: r`$$g(r) = \begin{cases} g_0\,\dfrac{r}{R}, & r \le R \quad (\text{cresce linearmente com } r) \\[8pt] g_0\,\dfrac{R^2}{r^2}, & r \ge R \quad (\text{cai com } 1/r^2) \end{cases}$$ O campo é **zero** no centro ($r=0$), cresce em linha reta até atingir o máximo $g_0$ na superfície ($r=R$) e depois cai para fora.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de g(r)/g0 em função de r/R: cresce linearmente de 0 até 1 para r/R entre 0 e 1, e depois decai como 1/(r/R)^2 para r/R maior que 1.",
            caption: "Dentro do planeta (r ≤ R), g cresce em linha reta até g0 na superfície; do lado de fora (r ≥ R), cai como 1/r².",
            x: [0, 3],
            y: [0, 1.2],
            curves: [
              { f: (x) => (x <= 1 ? x : 1 / (x * x)), label: "g(r) / g0", color: 1 },
            ],
            points: [{ x: 1, y: 1, label: "superfície (r = R)" }],
            guides: [{ x: 1 }],
          },
        },
        {
          type: "warning",
          text: r`**Armadilha clássica:** "no centro da Terra a gravidade esmaga tudo porque $r = 0$?" **Não — no centro a gravidade é zero!** Há massa puxando igualmente em todas as direções. A fórmula $\dfrac{GM}{r^2}$ só vale **fora** do planeta ($r \ge R$).`,
        },
        {
          type: "checkpoint",
          question: r`Num planeta esférico de densidade uniforme e gravidade superficial $g_0$, em qual(is) distância(s) $r$ a partir do centro o campo vale $g_0 / 4$?`,
          options: [
            {
              label: r`Apenas fora, em $r = 2R$`,
              feedback: r`Em $r = 2R$ realmente vale $g_0(R/2R)^2 = g_0/4$, mas você esqueceu do lado de dentro! Como $g$ sobe linearmente de $0$ até $g_0$, também passa por $g_0/4$ lá dentro.`,
            },
            {
              label: r`Em $r = R/4$ (dentro) e em $r = 2R$ (fora)`,
              correct: true,
              feedback: r`Perfeito! Dentro vale $g_0(r/R) = g_0/4 \implies r = R/4$. Fora vale $g_0(R/r)^2 = g_0/4 \implies r = 2R$. Olhe no gráfico: a altura $0{,}25$ corta a curva duas vezes.`,
            },
            {
              label: r`Apenas dentro, em $r = R/2$`,
              feedback: r`Em $r = R/2$ (dentro) o campo vale $g_0/2$, e não $g_0/4$. Além disso, também existe a solução externa $r = 2R$.`,
            },
          ],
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
          text: r`Muita gente imagina que os satélites flutuam porque "não existe gravidade no espaço". Na verdade, na altitude da Estação Espacial Internacional a gravidade ainda é quase $90\%$ da que sentimos no chão! O satélite **está caindo o tempo todo** em direção à Terra — só que ele também anda para o lado tão rápido que, enquanto cai, a superfície curva da Terra "foge" na mesma medida.`,
        },
        {
          type: "intuition",
          title: "O canhão de Newton",
          text: r`Imagine atirar uma pedra horizontalmente do alto de uma montanha altíssima, sem resistência do ar. Quanto maior a velocidade do lançamento, mais longe a pedra cai. Se você disparar rápido o bastante (cerca de $7{,}9\ \text{km/s}$ perto da Terra), a trajetória da queda acompanha exatamente a curvatura do planeta: a pedra entra em **queda livre perpétua** em volta da Terra. Isso é uma órbita circular.`,
        },
        {
          type: "formula",
          title: "Condição de órbita circular",
          text: r`$$\underbrace{\frac{GMm}{r^2}}_{\text{força gravitacional}} = \underbrace{\frac{mv^2}{r}}_{\text{resultante centrípeta}}$$ Lembre-se: "centrípeta" não é uma força extra, é só o papel que a gravidade faz para curvar a trajetória. Repare que a massa $m$ do satélite aparece dos dois lados e **cancela** — uma estação espacial e um parafuso solto na mesma órbita andam na mesma velocidade.`,
        },
        {
          type: "checkpoint",
          question: r`Dois satélites, um de $200\ \text{kg}$ e outro de $2\,000\ \text{kg}$, descrevem a mesma órbita circular de raio $r$ em torno da Terra. Como se comparam suas velocidades?`,
          options: [
            {
              label: r`O mais leve anda mais rápido, porque exige menos força para fazer a curva`,
              feedback: r`Ele recebe uma força menor, mas sua inércia ($m$) também é menor na mesma proporção. Na igualdade $\frac{GMm}{r^2} = \frac{mv^2}{r}$, a massa $m$ cancela!`,
            },
            {
              label: r`Os dois têm exatamente a mesma velocidade orbital`,
              correct: true,
              feedback: r`Isso mesmo! Como a aceleração gravitacional $g(r) = GM/r^2$ é igual para qualquer corpo naquele raio, a velocidade $v = \sqrt{GM/r}$ só depende da massa $M$ da Terra e do raio $r$.`,
            },
            {
              label: r`O mais pesado precisa ser mais rápido para vencer a gravidade`,
              feedback: r`Assim como na queda livre, a massa do corpo que orbita não entra na conta da velocidade.`,
            },
          ],
        },
      ],
    },
    {
      id: "velocidade",
      title: "Velocidade e período",
      blocks: [
        {
          type: "formula",
          title: "Velocidade e período em órbita circular de raio r",
          text: r`$$v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v} = 2\pi\sqrt{\frac{r^3}{GM}} \qquad \left(\text{ou } T^2 = \frac{4\pi^2}{GM}\,r^3\right)$$ Aqui $M$ é a massa do **corpo central**, $r$ é o raio medido do **centro** ($r = R + h$), $v$ é a velocidade tangencial e $T$ é o período (tempo de uma volta completa, em segundos no SI).`,
        },
        {
          type: "intuition",
          title: "Órbitas mais altas são mais lentas",
          text: r`Quanto maior o raio $r$, mais fraca fica a gravidade, então o satélite precisa de menos velocidade para continuar na curva ($v \propto r^{-1/2}$). Como ele anda mais devagar e ainda tem uma circunferência $2\pi r$ maior para percorrer, o período cresce bem rápido ($T \propto r^{3/2}$).`,
        },
        {
          type: "recipe",
          title: "Roteiro para problemas de órbita circular",
          steps: [
            r`**Ache o raio real $r$:** some o raio do planeta com a altitude ($r = R + h$). Nunca use só a altitude $h$!`,
            r`**Use a fórmula certa:** para velocidade, $v = \sqrt{GM/r}$ (ou $v = \sqrt{g_0 R}$ em órbita rasante); para período, $T = \frac{2\pi r}{v}$ ou $T^2 = \frac{4\pi^2}{GM}r^3$.`,
            r`**Comparando duas órbitas em volta do mesmo astro?** Não faça conta com $G$: use proporções $v \propto r^{-1/2}$ e $T \propto r^{3/2}$.`,
            r`**Pediu a massa $M$ do planeta ou da estrela?** Isole o corpo central na equação do período: $M = \dfrac{4\pi^2 r^3}{GT^2}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Órbita rasante em volta da Terra",
          open: true,
          statement: r`Qual é a velocidade e o período de um satélite em **órbita rasante** ao redor da Terra (logo acima da superfície, desprezando o ar)? Use $g_0 = 9{,}8\ \text{m/s}^2$ e $R_T = 6{,}37 \times 10^6\ \text{m}$.`,
          understand: r`Órbita rasante significa altitude desprezível ($r = R_T$). Como conhecemos $g_0$ e $R_T$, trocar $GM$ por $g_0 R_T^2$ evita mexer com potências gigantes de $G$ e $M_T$.`,
          steps: [
            r`**Substitua $GM = g_0 R_T^2$ na fórmula de $v$:** $$v = \sqrt{\frac{GM}{R_T}} = \sqrt{\frac{g_0 R_T^2}{R_T}} = \sqrt{g_0 R_T}.$$`,
            r`**Calcule o valor numérico:** $$v = \sqrt{9{,}8 \times 6{,}37 \times 10^6} = \sqrt{6{,}24 \times 10^7} \approx 7{,}9 \times 10^3\ \text{m/s} = 7{,}9\ \text{km/s}.$$`,
            r`**Calcule o período** dividindo uma volta completa ($2\pi R_T$) por $v$: $$T = \frac{2\pi R_T}{v} = \frac{2\pi \times 6{,}37 \times 10^6}{7{,}9 \times 10^3} \approx 5{,}07 \times 10^3\ \text{s} \approx 84\ \text{min}.$$`,
          ],
          answer: r`$v \approx 7{,}9\ \text{km/s}$ e $T \approx 84\ \text{min}$`,
          takeaway: r`Órbitas baixas em torno da Terra (como a da Estação Espacial a $400\ \text{km}$) têm sempre velocidade perto de $7{,}7\text{–}7{,}9\ \text{km/s}$ e período perto de $90\ \text{min}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Pesando o Sol com a órbita da Terra",
          open: true,
          statement: r`A Terra orbita o Sol num raio médio $r = 1{,}50 \times 10^{11}\ \text{m}$ em $T = 1\ \text{ano} = 3{,}16 \times 10^7\ \text{s}$. Estime a massa $M_S$ do Sol.`,
          understand: r`Uma órbita observada permite "pesar" o **corpo central** (o Sol), nunca o satélite (a Terra). Isolamos $M_S$ em $T^2 = \dfrac{4\pi^2 r^3}{GM_S}$ com tudo no SI.`,
          steps: [
            r`**Isole $M_S$ na equação do período:** $$M_S = \frac{4\pi^2 r^3}{G T^2}.$$`,
            r`**Calcule as potências separadas:** $r^3 = (1{,}50 \times 10^{11})^3 = 3{,}38 \times 10^{33}\ \text{m}^3$, $\;T^2 = (3{,}16 \times 10^7)^2 \approx 9{,}99 \times 10^{14}\ \text{s}^2\;$ e $\;4\pi^2 \approx 39{,}5$.`,
            r`**Substitua e divida:** $$M_S \approx \frac{39{,}5 \times 3{,}38 \times 10^{33}}{6{,}67 \times 10^{-11} \times 9{,}99 \times 10^{14}} = \frac{1{,}34 \times 10^{35}}{6{,}66 \times 10^4} \approx 2{,}0 \times 10^{30}\ \text{kg}.$$`,
          ],
          answer: r`$M_S \approx 2{,}0 \times 10^{30}\ \text{kg}$`,
          pitfalls: [
            r`Esquecer de converter $T$ para **segundos** antes de substituir junto com $G$ (que está no SI).`,
          ],
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Geoestacionários e imponderabilidade",
      blocks: [
        {
          type: "text",
          text: r`Um satélite **geoestacionário** fica parado sobre o mesmo ponto da Terra (por isso as antenas parabólicas não precisam ficar girando). Para conseguir isso, ele precisa girar no plano do **equador**, no mesmo sentido da rotação da Terra e com exatamente o mesmo período: $T = 1\ \text{dia} = 86\,400\ \text{s}$. Pela fórmula $r^3 = GMT^2/(4\pi^2)$, esse período trava o raio em $r \approx 4{,}22 \times 10^7\ \text{m}$, cerca de $36\,000\ \text{km}$ de altitude.`,
        },
        {
          type: "intuition",
          title: "Por que os astronautas flutuam na Estação Espacial?",
          text: r`Imagine estar dentro de um elevador cujo cabo arrebentou (sem atrito): você e o elevador caem com a **mesma** aceleração $g$, então o piso não empurra seus pés e você flutua dentro da cabine. Na órbita acontece exatamente a mesma coisa: a nave, o astronauta e qualquer objeto ali dentro estão em **queda livre juntos** ao redor da Terra. Como ninguém pressiona o piso, a força normal é zero ($N = 0$) — isso é a **imponderabilidade**.`,
        },
        {
          type: "compare",
          title: "Imponderabilidade real vs. Mito da 'gravidade zero'",
          left: {
            label: "O que realmente ocorre",
            tone: "good",
            items: [
              r`A gravidade na Estação Espacial ($h = 400\ \text{km}$) ainda vale $\approx 8{,}7\ \text{m/s}^2$, quase $90\%$ da superfície.`,
              r`Nave e astronauta caem juntos com a mesma aceleração centrípeta.`,
              r`O peso real $P = mg$ existe; o que zera é o peso aparente (normal $N = 0$).`,
            ],
          },
          right: {
            label: "Mito clássico",
            tone: "bad",
            items: [
              r`Achar que "no espaço não tem gravidade". Sem gravidade, a nave escaparia em linha reta pela tangente!`,
              r`Confundir ausência de contato com o chão ($N = 0$) com ausência de força gravitacional.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Na fórmula $T = 2\pi\sqrt{r^3/GM}$, confira sempre duas coisas: **$r$ é medido do centro da Terra** ($R_T + h$, não a altitude $h$), e **$T$ entra em segundos** ($1\ \text{h} = 3\,600\ \text{s}$; $1\ \text{dia} = 86\,400\ \text{s}$).`,
        },
        {
          type: "checkpoint",
          question: r`Um satélite $B$ gira em órbita circular com raio $4$ vezes maior que o do satélite $A$ ($r_B = 4\,r_A$) ao redor do mesmo planeta. Qual é a razão $T_B / T_A$ entre os períodos?`,
          options: [
            {
              label: r`$4$`,
              feedback: r`O período não cresce na mesma razão que o raio: lembre que $T^2 \propto r^3$, portanto $T \propto r^{3/2}$.`,
            },
            {
              label: r`$8$`,
              correct: true,
              feedback: r`Perfeito! Como $T \propto r^{3/2}$, multiplicar $r$ por $4$ multiplica o período por $4^{3/2} = (\sqrt{4})^3 = 2^3 = 8$.`,
            },
            {
              label: r`$16$`,
              feedback: r`Quase: $4^2 = 16$ seria se $T$ fosse proporcional a $r^2$, mas na órbita vale $T^2 \propto r^3$, logo $4^{3/2} = 8$.`,
            },
          ],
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
          text: r`A fórmula $U = mgh$ que você usa perto do chão pressupõe que $g$ é constante. Mas quando um foguete sobe milhares de quilômetros, a gravidade enfraquece com $1/r^2$ e $mgh$ deixa de valer. Integrando o trabalho da força gravitacional até um ponto infinitamente distante, obtemos a fórmula geral da energia potencial.`,
        },
        {
          type: "formula",
          title: "Energia potencial gravitacional (zero no infinito)",
          text: r`$$U(r) = -\frac{GMm}{r}$$ Por convenção, escolhemos $U = 0$ no **infinito** (onde os corpos estão tão afastados que a atração desaparece). Para qualquer distância finita $r$, $U(r)$ é **negativa**, e fica **menos negativa** (ou seja, **aumenta**) conforme $r$ cresce.`,
        },
        {
          type: "intuition",
          title: "Pense em um poço gravitacional",
          text: r`Imagine a gravidade do planeta como um **poço** fundo. O nível do solo bem longe dali é o zero ($U = 0$). Quanto mais perto do planeta você está, mais fundo dentro do poço se encontra (energia mais negativa). Para sair do poço até o infinito ($U = 0$), é preciso **dar** energia positiva ao corpo.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de U(r) = -GMm/r em função de r/R: começa em -1 na superfície (r = R) e sobe assintoticamente para 0 conforme r cresce.",
            caption: "Com o zero no infinito, U(r) é sempre negativa e sobe em direção a 0 quando o corpo se afasta — sair do planeta é escalar esse poço.",
            x: [1, 4.5],
            y: [-1.2, 0.2],
            curves: [
              { f: (x) => -1 / x, label: "U(r) / (GMm/R)", color: 1 },
            ],
            points: [{ x: 1, y: -1, label: "superfície (r = R)" }],
            guides: [{ x: 1 }, { y: 0 }],
          },
        },
        {
          type: "text",
          text: r`E o velho $mgh$? Ele continua valendo como caso particular perto da superfície! Para $h \ll R$, a variação de energia é $\Delta U = U(R+h) - U(R) = \dfrac{GMmh}{R(R+h)} \approx \dfrac{GM}{R^2}mh = mgh$.`,
        },
        {
          type: "warning",
          text: r`**Não estranhe o sinal negativo:** em física, o que importa são **diferenças** ($\Delta U = U_f - U_i$). Se você sobe de $r_i = R$ para $r_f = 2R$, $\Delta U = -\dfrac{GMm}{2R} - \left(-\dfrac{GMm}{R}\right) = +\dfrac{GMm}{2R} > 0$: a energia potencial **cresceu**, como sempre acontece ao subir.`,
        },
        {
          type: "checkpoint",
          question: r`Um satélite passa de uma órbita de raio $2R$ para outra de raio $4R$. O que acontece com sua energia potencial $U = -GMm/r$?`,
          options: [
            {
              label: r`Diminui pela metade, porque $4R$ é o dobro de $2R$`,
              feedback: r`O **módulo** $|U|$ cai pela metade, mas como $U$ é negativa, passar de $-\frac{1}{2}$ para $-\frac{1}{4}$ significa **aumentar**! Afinal, foi preciso subir contra a gravidade.`,
            },
            {
              label: r`Aumenta (fica menos negativa), passando de $-\frac{GMm}{2R}$ para $-\frac{GMm}{4R}$`,
              correct: true,
              feedback: r`Exato! Como $-\frac{1}{4} > -\frac{1}{2}$, a energia potencial aumentou em $\Delta U = +\frac{GMm}{4R}$.`,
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
          text: r`Se você joga uma pedra para cima, ela perde velocidade, para e volta. Mas como a gravidade enfraquece com $1/r^2$, existe uma velocidade inicial crítica com a qual o objeto nunca mais volta: ele vai desacelerando até parar apenas no infinito ($r \to \infty$, $v_\infty = 0$). Essa é a **velocidade de escape**.`,
        },
        {
          type: "formula",
          title: "Velocidade de escape a partir do raio R",
          text: r`$$E = K + U = \frac{1}{2}mv_e^2 - \frac{GMm}{R} = 0 \implies v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2g_0 R}$$ Na superfície da Terra, $v_e \approx 11{,}2\ \text{km/s}$ (sem contar o ar nem a rotação). Note que $v_e$ **não depende da massa $m$** do foguete e **não depende do ângulo** de lançamento (desde que não colida com o planeta).`,
        },
        {
          type: "intuition",
          title: "O sinal da energia total E = K + U decide o destino",
          text: r`Basta olhar se a energia cinética inicial paga ou não o "débito" do poço gravitacional:`,
        },
        {
          type: "list",
          items: [
            r`**$E < 0$ (preso):** o corpo não sai do poço — ou cai de volta no planeta ou fica em órbita fechada (círculo/elipse).`,
            r`**$E = 0$ (escape exato):** atinge o infinito com velocidade zero (trajetória parabólica).`,
            r`**$E > 0$ (sobra velocidade):** escapa e chega longe ainda em movimento (trajetória hiperbólica), com $v_\infty^2 = v^2 - v_e^2$.`,
          ],
        },
        {
          type: "compare",
          title: "Órbita rasante vs. Velocidade de escape (no mesmo raio R)",
          left: {
            label: "Ficar em órbita circular",
            tone: "neutral",
            items: [
              r`$v_{\text{órb}} = \sqrt{\dfrac{GM}{R}} = \sqrt{g_0 R} \approx 7{,}9\ \text{km/s}$ na Terra.`,
              r`Energia total negativa ($E = -\dfrac{GMm}{2R} < 0$): preso em volta do planeta.`,
            ],
          },
          right: {
            label: "Escapar para o infinito",
            tone: "neutral",
            items: [
              r`$v_e = \sqrt{\dfrac{2GM}{R}} = \sqrt{2}\,v_{\text{órb}} \approx 11{,}2\ \text{km/s}$ na Terra.`,
              r`Energia total zero ($E = 0$): sai definitivamente do poço.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Lançamento com metade da velocidade de escape",
          open: true,
          statement: r`Um projétil é lançado verticalmente da superfície de um planeta de raio $R$ com velocidade inicial $v_0 = \dfrac{v_e}{2}$. Desprezando o atrito, que altura máxima $h$ ele atinge acima da superfície?`,
          understand: r`Como $v_0 < v_e$, o projétil não escapa, mas atinge uma altura comparável ao raio $R$ do planeta — logo **não** podemos usar $mgh$. Vamos conservar a energia mecânica usando $U = -GMm/r$.`,
          steps: [
            r`**Relacione $v_0^2$ com $GM/R$:** como $v_e^2 = \dfrac{2GM}{R}$, temos $$v_0^2 = \left(\frac{v_e}{2}\right)^2 = \frac{v_e^2}{4} = \frac{GM}{2R}.$$`,
            r`**Calcule a energia inicial na superfície ($r_i = R$):** $$E_i = \frac{1}{2}mv_0^2 - \frac{GMm}{R} = \frac{1}{2}m\left(\frac{GM}{2R}\right) - \frac{GMm}{R} = \frac{GMm}{4R} - \frac{GMm}{R} = -\frac{3GMm}{4R}.$$`,
            r`**Iguale à energia no ponto mais alto ($r_f = R + h$, onde $v_f = 0$):** $$E_f = 0 - \frac{GMm}{r_f} = -\frac{3GMm}{4R} \implies \frac{1}{r_f} = \frac{3}{4R} \implies r_f = \frac{4}{3}R.$$`,
            r`**Subtraia $R$ para achar a altitude $h$:** $$h = r_f - R = \frac{4}{3}R - R = \frac{R}{3}.$$`,
          ],
          answer: r`$h = \dfrac{R}{3}$ (cerca de $2{,}1 \times 10^3\ \text{km}$ na Terra)`,
          pitfalls: [
            r`Usar $\frac{1}{2}mv_0^2 = mgh$: como a altura é grande, $g$ cai durante a subida e a fórmula $mgh$ daria um valor errado ($R/4$).`,
          ],
        },
      ],
    },
    {
      id: "orbita",
      title: "Energia de uma órbita",
      blocks: [
        {
          type: "text",
          text: r`Em uma órbita circular de raio $r$, a condição $\dfrac{GMm}{r^2} = \dfrac{mv^2}{r}$ fixa $mv^2 = \dfrac{GMm}{r}$, o que dá imediatamente a energia cinética $K = \frac{1}{2}mv^2 = \dfrac{GMm}{2r}$. Somando com a energia potencial $U = -\dfrac{GMm}{r} = -2K$, aparece uma relação super elegante:`,
        },
        {
          type: "formula",
          title: "Energias de uma órbita circular de raio r",
          text: r`$$K = \frac{GMm}{2r}, \qquad U = -\frac{GMm}{r}, \qquad E = K + U = -\frac{GMm}{2r} = -K = \frac{U}{2}$$`,
        },
        {
          type: "warning",
          text: r`**O paradoxo do satélite (clássico de prova!):** como $E = -\dfrac{GMm}{2r} = -K$, quando um satélite **perde** energia por atrito com a alta atmosfera, $E$ fica mais negativa $\implies$ o raio $r$ diminui (ele desce) $\implies$ $K = -E$ **aumenta**, então o satélite fica **mais rápido**! Ao cair para um raio menor, $U$ cai o dobro do que $K$ sobe: parte paga o atrito e o resto vira velocidade.`,
        },
        {
          type: "recipe",
          title: "Energia para lançar ou mudar de órbita",
          steps: [
            r`**Parado na superfície ($r_i = R$):** não há movimento orbital ainda, então $E_i = U_i = -\dfrac{GMm}{R}$ (sem o fator $2$!).`,
            r`**Em órbita circular de raio $r$:** use a energia total de órbita $E = -\dfrac{GMm}{2r}$, que já soma $K$ e $U$.`,
            r`**Energia mínima gasta:** faça $\Delta E = E_{\text{final}} - E_{\text{inicial}}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Da superfície para uma órbita de raio 2R",
          open: true,
          statement: r`Que energia mínima é preciso fornecer a um satélite de $1\,000\ \text{kg}$, inicialmente parado na superfície da Terra ($R_T$), para colocá-lo em órbita circular de raio $r_f = 2R_T$? (Despreze a rotação da Terra. Dado: $\frac{GM_T m}{R_T} = 6{,}26 \times 10^{10}\ \text{J}$.)`,
          understand: r`O erro mais comum aqui é usar $-\frac{GMm}{2R_T}$ no início. No chão o satélite está **parado** ($K_i = 0$), então sua energia inicial é só $U_i = -\frac{GMm}{R_T}$. Só no destino ele está em órbita circular, com $E_f = -\frac{GMm}{2r_f}$.`,
          steps: [
            r`**Energia inicial no chão (parado):** $$E_i = 0 - \frac{GM_T m}{R_T} = -\frac{GM_T m}{R_T}.$$`,
            r`**Energia final na órbita de raio $r_f = 2R_T$:** $$E_f = -\frac{GM_T m}{2r_f} = -\frac{GM_T m}{2(2R_T)} = -\frac{GM_T m}{4R_T}.$$`,
            r`**Calcule a energia necessária ($\Delta E = E_f - E_i$):** $$\Delta E = -\frac{GM_T m}{4R_T} - \left(-\frac{GM_T m}{R_T}\right) = \frac{3}{4}\frac{GM_T m}{R_T}.$$`,
            r`**Substitua o valor dado:** $$\Delta E = \frac{3}{4} \times 6{,}26 \times 10^{10}\ \text{J} \approx 4{,}70 \times 10^{10}\ \text{J}.$$`,
          ],
          answer: r`$\Delta E \approx 4{,}7 \times 10^{10}\ \text{J}$`,
          pitfalls: [
            r`Usar $-\frac{GMm}{2R_T}$ na superfície (isso só valeria se o satélite já estivesse em órbita rasante a $7{,}9\ \text{km/s}$!).`,
            r`Esquecer o fator $2$ em $E_f$ e calcular apenas $\Delta U$, ignorando que o satélite precisa ganhar energia cinética para orbitar.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um satélite em órbita circular perde energia mecânica aos poucos por causa do atrito com o ar residual. O que acontece com o raio da órbita e com a velocidade dele?`,
          options: [
            {
              label: r`O raio diminui e a velocidade diminui`,
              feedback: r`Parece intuitivo, mas é a armadilha clássica! Como $E = -GMm/(2r)$, perder energia ($E$ mais negativa) reduz $r$, e em órbitas menores $v = \sqrt{GM/r}$ é **maior**.`,
            },
            {
              label: r`O raio diminui e a velocidade aumenta`,
              correct: true,
              feedback: r`Exato! O satélite cai para uma órbita mais baixa ($r$ menor), onde a gravidade é mais forte e a velocidade orbital $v = \sqrt{GM/r}$ é maior.`,
            },
            {
              label: r`O raio aumenta e a velocidade diminui`,
              feedback: r`Subir de órbita exige **fornecer** energia (ligar os motores), nunca perder energia por atrito.`,
            },
          ],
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
          text: r`Décadas antes de Newton formular a gravitação, Johannes Kepler descobriu três leis olhando dados astronômicos detalhados dos planetas. Depois, Newton provou que todas saem diretamente da lei do inverso do quadrado e da conservação do momento angular. Na prova, encare as leis de Kepler como **atalhos poderosos** que funcionam também para órbitas elípticas, e não apenas circulares.`,
        },
        {
          type: "list",
          items: [
            r`**1ª lei (Lei das Órbitas):** os planetas descrevem **elipses**, com o Sol ocupando **um dos focos** (o outro foco fica vazio). O círculo é apenas o caso particular em que os dois focos coincidem no centro.`,
            r`**2ª lei (Lei das Áreas):** a reta que liga o Sol ao planeta varre **áreas iguais em tempos iguais**. Consequência imediata: perto do Sol (**periélio**) o planeta precisa percorrer um arco maior no mesmo tempo, logo anda **mais rápido**; longe (**afélio**), anda **mais devagar**.`,
            r`**3ª lei (Lei dos Períodos):** o quadrado do período $T$ é proporcional ao cubo do semieixo maior $a$, com a mesma constante para tudo que orbita o **mesmo** corpo central.`,
          ],
        },
        {
          type: "formula",
          title: "Terceira lei de Kepler",
          text: r`$$T^2 = \frac{4\pi^2}{GM}\,a^3$$ Onde $M$ é a massa do astro central e $a$ é o **semieixo maior** da elipse (metade do eixo comprido; num círculo, $a = r$). Para corpos orbitando o **Sol**, se medirmos $T$ em **anos** e $a$ em **unidades astronômicas** ($\text{UA}$, o raio médio da órbita da Terra), a constante vale $1$ (já que para a Terra $T=1$ e $a=1$): $$T^2 = a^3 \qquad (T\text{ em anos},\; a\text{ em UA,\; apenas ao redor do Sol})$$`,
        },
        {
          type: "warning",
          text: r`**Nunca misture sistemas diferentes em $T^2 = a^3$!** A constante $\dfrac{4\pi^2}{GM}$ depende da massa $M$ do corpo central: uma para os planetas em torno do Sol, outra para as luas em torno de Júpiter, outra para satélites em torno da Terra. Só compare $\dfrac{T_1^2}{a_1^3} = \dfrac{T_2^2}{a_2^3}$ para órbitas em volta do **mesmo** astro.`,
        },
        {
          type: "checkpoint",
          question: r`Um exoplaneta orbita uma estrela idêntica ao Sol com semieixo maior $a = 4\ \text{UA}$. Qual é o período orbital desse planeta?`,
          options: [
            {
              label: r`$4\ \text{anos}$`,
              feedback: r`Período e semieixo não são iguais: a 3ª lei relaciona $T^2 = a^3$, e não $T = a$.`,
            },
            {
              label: r`$8\ \text{anos}$`,
              correct: true,
              feedback: r`Exato! Como a estrela tem a mesma massa do Sol, vale $T^2 = a^3 = 4^3 = 64$, logo $T = \sqrt{64} = 8\ \text{anos}$.`,
            },
            {
              label: r`$16\ \text{anos}$`,
              feedback: r`Cuidado com a raiz: $4^3 = 64$, e $\sqrt{64} = 8$, não $16$.`,
            },
          ],
        },
      ],
    },
    {
      id: "elipse",
      title: "Elipses, periélio e afélio",
      blocks: [
        {
          type: "text",
          text: r`Por que a 2ª lei de Kepler funciona? Porque a força gravitacional aponta sempre para o Sol (é uma **força central**), logo **não exerce torque** em relação ao Sol. Sem torque, o momento angular $\vec L = \vec r \times m\vec v$ se conserva! Como a taxa com que o raio varre área é $\dfrac{dA}{dt} = \dfrac{L}{2m}$, essa taxa permanece constante em toda a órbita.`,
        },
        {
          type: "intuition",
          title: "Nos extremos da elipse a conta fica imediata",
          text: r`Em um ponto qualquer da elipse, o momento angular vale $L = mrv\sen\theta$, onde $\theta$ é o ângulo entre o raio e a velocidade. Mas exatamente no **periélio** (distância mínima $r_p$) e no **afélio** (distância máxima $r_a$), a velocidade é perpendicular ao raio ($\theta = 90^\circ$): $$r_p v_p = r_a v_a \implies \frac{v_p}{v_a} = \frac{r_a}{r_p}.$$ Metade da distância significa o dobro da velocidade!`,
        },
        {
          type: "formula",
          title: "Geometria, energia e equação vis-viva da elipse",
          text: r`$$a = \frac{r_p + r_a}{2}, \qquad e = \frac{r_a - r_p}{r_a + r_p}, \qquad E = -\frac{GMm}{2a}, \qquad v^2 = GM\left(\frac{2}{r} - \frac{1}{a}\right)$$ Entenda cada termo: $a$ é a **média** entre $r_p$ e $r_a$ (já que o eixo maior inteiro vale $2a = r_p + r_a$); $e$ é a **excentricidade** ($0$ no círculo, perto de $1$ numa elipse bem esticada); $E$ mostra que a energia depende só de $a$; e a última é a equação **vis-viva** (conservação de energia reescrita), que dá a velocidade em qualquer ponto da elipse.`,
        },
        {
          type: "compare",
          title: "O que depende só de a vs. O que muda ao longo da elipse",
          left: {
            label: "Depende só do semieixo maior a",
            tone: "good",
            items: [
              r`Período orbital: $T = 2\pi\sqrt{\dfrac{a^3}{GM}}$.`,
              r`Energia mecânica total: $E = -\dfrac{GMm}{2a}$.`,
              r`Uma órbita circular de raio $a$ e uma elipse esticada de semieixo $a$ têm **mesmo $T$** e **mesma $E$**!`,
            ],
          },
          right: {
            label: "Varia durante a volta",
            tone: "neutral",
            items: [
              r`Distância ao foco ($r_p$ mínima no periélio, $r_a$ máxima no afélio).`,
              r`Velocidade ($v_p$ máxima, $v_a$ mínima).`,
              r`Energias cinética $K$ e potencial $U$ trocam entre si continuamente, mantendo $K + U = E$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Duas armadilhas clássicas:** (1) $r_p v_p = r_a v_a$ só vale no **periélio e no afélio**, onde $\vec v \perp \vec r$; nos demais pontos entra $\sen\theta$. (2) O semieixo maior $a$ é a **média** $\dfrac{r_p + r_a}{2}$, nunca a soma, e $r_p$ e $r_a$ são sempre medidos a partir do **centro do astro central** (foco), não da superfície.`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Cometa em órbita bem alongada",
          open: true,
          statement: r`Um cometa orbita o Sol com periélio $r_p = 0{,}5\ \text{UA}$ e afélio $r_a = 35\ \text{UA}$. Ache o período orbital $T$ e a razão $v_p / v_a$ entre as velocidades no periélio e no afélio.`,
          understand: r`Para a 3ª lei de Kepler precisamos do semieixo maior $a$ (a média entre $r_p$ e $r_a$), e como o cometa gira em volta do Sol e as distâncias estão em $\text{UA}$, podemos usar direto $T^2 = a^3$. Para comparar as velocidades nos dois extremos, usamos conservação do momento angular ($r_p v_p = r_a v_a$).`,
          steps: [
            r`**Calcule o semieixo maior $a$:** $$a = \frac{r_p + r_a}{2} = \frac{0{,}5 + 35}{2} = \frac{35{,}5}{2} = 17{,}75\ \text{UA}.$$`,
            r`**Aplique a 3ª lei de Kepler em anos e $\text{UA}$:** $$T = a^{3/2} = a\sqrt{a} = 17{,}75\sqrt{17{,}75} \approx 17{,}75 \times 4{,}213 \approx 74{,}8\ \text{anos}.$$`,
            r`**Compare as velocidades nos extremos:** como $\vec v \perp \vec r$ no periélio e no afélio, $r_p v_p = r_a v_a$, logo $$\frac{v_p}{v_a} = \frac{r_a}{r_p} = \frac{35}{0{,}5} = 70.$$`,
          ],
          answer: r`$T \approx 75\ \text{anos}$ e $v_p = 70\,v_a$`,
          pitfalls: [
            r`Usar o afélio ($35\ \text{UA}$) como se fosse o semieixo $a$: o eixo maior inteiro vai do periélio ao afélio, então $a = (r_p + r_a)/2$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um satélite em torno da Terra tem perigeu em $r_p = 7\,000\ \text{km}$ e apogeu em $r_a = 13\,000\ \text{km}$ (ambos do centro). Comparado a uma órbita circular de raio $r = 10\,000\ \text{km}$, o período da órbita elíptica é:`,
          options: [
            {
              label: r`Exatamente igual`,
              correct: true,
              feedback: r`Perfeito! O semieixo maior da elipse é $a = \frac{7\,000 + 13\,000}{2} = 10\,000\ \text{km}$, igual ao raio da órbita circular. Como $T = 2\pi\sqrt{a^3/(GM)}$ depende apenas de $a$, os períodos são idênticos.`,
            },
            {
              label: r`Maior, porque o satélite vai bem mais longe no apogeu`,
              feedback: r`Ele fica mais lento perto do apogeu ($13\,000\ \text{km}$), mas compensa andando bem mais rápido perto do perigeu ($7\,000\ \text{km}$). Quem manda no período é só a média $a = \frac{r_p + r_a}{2} = 10\,000\ \text{km}$.`,
            },
            {
              label: r`Menor, porque ele passa muito rápido perto da Terra`,
              feedback: r`O trecho lento no apogeu compensa exatamente o trecho rápido no perigeu: mesmo semieixo maior $a$ significa exatamente o mesmo período $T$.`,
            },
          ],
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
