import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const estatica: Lesson = {
  slug: "estatica",
  title: "Estática",
  summary: "Forças, momentos, equilíbrio de corpos rígidos, apoios, cargas distribuídas, centroides e atrito.",
  goals: [
    "Decompor forças e calcular resultantes e momentos",
    "Desenhar o diagrama de corpo livre",
    "Calcular reações de apoio com as equações de equilíbrio",
    "Lidar com cargas distribuídas, centroides e atrito",
  ],
  sections: [
    {
      id: "mapa-estatica",
      title: "O que a Estática resolve (e a regra do equilíbrio)",
      blocks: [
        {
          type: "text",
          text: r`Pontes, guindastes, escadas encostadas na parede e vigas de um edifício precisam ficar parados mesmo suportando cargas pesadas. A **Estática** responde a duas perguntas práticas: *quais forças e momentos os apoios precisam fazer para segurar a estrutura?* e *até que ponto um corpo aguenta sem girar nem escorregar?*`,
        },
        {
          type: "intuition",
          title: "Parado significa zero empurrão e zero giro",
          text: r`Não basta a soma das forças dar zero. Se você empurrar um lápis para cima numa ponta e para baixo na outra com a mesma força de $5$ N, a força resultante é nula, mas o lápis gira! Por isso, o equilíbrio de um corpo rígido exige duas coisas ao mesmo tempo: **não transladar** ($\sum \vec F = \vec 0$) e **não rodar** ($\sum M = 0$).`,
        },
        {
          type: "recipe",
          title: "Roteiro universal para qualquer exercício de Estática",
          steps: [
            r`**Isole o corpo (DCL):** desenhe apenas o objeto estudado e troque cada apoio, cabo ou contato pelas forças e momentos que ele exerce.`,
            r`**Simplifique cargas distribuídas:** se houver carga retangular ou triangular, substitua pela força equivalente aplicada no centroide antes de achar as reações externas.`,
            r`**Escolha um ponto esperto para o momento:** aplique $\sum M_O = 0$ no ponto por onde passam mais incógnitas (geralmente o pino) — elas têm braço zero e somem da conta.`,
            r`**Feche com as somas de forças:** use $\sum F_x = 0$ e $\sum F_y = 0$ para achar o que faltou.`,
          ],
        },
      ],
    },
    {
      id: "forcas-momentos",
      title: "Forças, decomposição e momentos",
      blocks: [
        {
          type: "text",
          text: r`Uma **força** é um vetor: tem módulo (intensidade), direção e sentido. Quando várias forças apontam para direções diferentes, somamos por componentes nos eixos $x$ e $y$ para encontrar a **força resultante** $\vec R = (R_x, R_y)$.`,
        },
        {
          type: "formula",
          title: "Decomposição e resultante no plano",
          text: r`$$F_x = F\cos\theta, \qquad F_y = F\sen\theta, \qquad R = \sqrt{R_x^2 + R_y^2}$$ onde $\theta$ é o ângulo medido a partir do eixo horizontal $+x$, $R_x = \sum F_x$ e $R_y = \sum F_y$.`,
        },
        {
          type: "warning",
          text: r`**Não decore que "$x$ é sempre cosseno"!** Se o enunciado der o ângulo $\alpha$ medido em relação à **vertical** (eixo $y$), o cateto adjacente passa a ser $F_y = F\cos\alpha$, e $F_x = F\sen\alpha$. Olhe sempre para o triângulo retângulo: quem está colado no ângulo leva $\cos$; quem está oposto ao ângulo leva $\sen$.`,
        },
        {
          type: "formula",
          title: "Momento de uma força (torque)",
          text: r`No plano: $$M_O = F\,d_\perp$$ Em 3D: $$\vec M_O = \vec r \times \vec F$$ Aqui $d_\perp$ é a distância **perpendicular** do ponto de referência $O$ até a linha de ação da força, e $\vec r$ é o vetor posição que sai de $O$ até um ponto dessa linha. Pela convenção usual no plano, giro **anti-horário é positivo ($+$)** e **horário é negativo ($-$)**.`,
        },
        {
          type: "intuition",
          title: "Por que a maçaneta fica na ponta da porta?",
          text: r`Empurrar uma porta perto das dobradiças ($d_\perp$ pequeno) exige muita força; empurrar na maçaneta ($d_\perp$ grande) gira a porta com facilidade. E se você empurrar a porta *apontando direto para a dobradiça* (linha de ação passando por $O$), $d_\perp = 0$ e o momento é zero — não importa o quanto você empurre.`,
        },
        {
          type: "text",
          text: r`Um **binário** é formado por duas forças de mesmo módulo $F$, paralelas e de sentidos opostos, separadas por uma distância perpendicular $d_\perp$. Como uma anula a outra na soma vetorial ($\sum \vec F = \vec 0$), o binário não empurra o corpo — ele só produz giro puro, com momento $M = F\,d_\perp$ igual em relação a **qualquer** ponto do plano.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Decomposição e momento com força inclinada",
          open: true,
          statement: r`Uma barra horizontal de $2$ m está presa no ponto $O$ à esquerda. Na ponta direita, aplica-se uma força de $50$ N puxando para cima e para a direita, formando $30^\circ$ com a barra. Qual é o momento dessa força em relação a $O$?`,
          understand: r`Apenas a componente perpendicular à barra tenta fazê-la girar em torno de $O$. A componente paralela passa direto por $O$ e tem braço nulo.`,
          steps: [
            r`**Decomponha a força em relação à barra:** $$F_\parallel = 50\cos 30^\circ, \qquad F_\perp = 50\sen 30^\circ = 50 \cdot 0{,}5 = 25\text{ N}.$$`,
            r`**Calcule o momento usando a componente perpendicular:** como $F_\perp$ puxa a ponta direita para cima, o giro em torno de $O$ é anti-horário (positivo) com braço $L = 2$ m: $$M_O = F_\perp \cdot L = 25 \cdot 2 = 50\text{ N}\cdot\text{m}.$$`,
            r`**Caminho alternativo (mesmo resultado):** a distância perpendicular do ponto $O$ até a linha de ação da força é $d_\perp = L\sen 30^\circ = 2 \cdot 0{,}5 = 1$ m, logo $M_O = F \cdot d_\perp = 50 \cdot 1 = 50\text{ N}\cdot\text{m}$.`,
          ],
          answer: r`$50$ N·m (no sentido anti-horário)`,
          pitfalls: [
            r`Multiplicar $50 \cdot 2 = 100$ N·m sem projetar o ângulo — isso só valeria se a força fosse perpendicular à barra ($90^\circ$).`,
          ],
          takeaway: r`Em barras com força inclinada, decomponha a força nas direções paralela e perpendicular à barra: só a componente perpendicular entra no momento.`,
        },
        {
          type: "checkpoint",
          question: r`Uma força de $100$ N é aplicada na extremidade de uma barra de $3$ m, mas sua linha de ação aponta diretamente para o ponto de apoio $O$. Qual é o momento dessa força em relação a $O$?`,
          options: [
            {
              label: r`$300$ N·m`,
              feedback: r`Isso aconteceria se a força fosse perpendicular à barra. Quando a força aponta direto para $O$, a distância perpendicular $d_\perp$ é zero.`,
            },
            {
              label: r`$0$ N·m`,
              correct: true,
              feedback: r`Correto! Como a linha de ação da força passa pelo próprio ponto $O$, não há braço de alavanca ($d_\perp = 0$), então $M_O = 100 \cdot 0 = 0$.`,
            },
            {
              label: r`Depende do ângulo da barra com o chão`,
              feedback: r`O giro depende do ângulo entre a força e a barra (isto é, da distância $d_\perp$ até $O$). Se a força aponta para $O$, esse braço é sempre zero.`,
            },
          ],
        },
      ],
    },
    {
      id: "equilibrio",
      title: "Equilíbrio, DCL e reações de apoio",
      blocks: [
        {
          type: "text",
          text: r`O passo mais importante da Estática é desenhar o **Diagrama de Corpo Livre (DCL)**: você "corta" o corpo do resto do mundo, remove os apoios e coloca no lugar deles as forças e momentos com que cada apoio reage. A regra física é simples: **um apoio só gera reação na direção em que ele impede o movimento**.`,
        },
        {
          type: "list",
          items: [
            r`**Rolete (apoio móvel):** deixa girar e deixa deslizar ao longo da superfície, só impede afundar. Tem **$1$ reação**, perpendicular à superfície.`,
            r`**Pino ou articulação (apoio fixo):** deixa girar, mas impede deslocar em $x$ e em $y$. Tem **$2$ reações**: $R_x$ e $R_y$.`,
            r`**Engaste (apoio rígido):** trava tudo — não deixa andar nem girar. Tem **$3$ reações**: $R_x$, $R_y$ e um momento $M$.`,
            r`**Cabo ou fio esticado:** só consegue puxar (nunca empurrar). Tem **$1$ força de tração $T$**, sempre saindo do corpo ao longo do cabo.`,
          ],
        },
        {
          type: "formula",
          title: "Equações de equilíbrio no plano",
          text: r`$$\sum F_x = 0, \qquad \sum F_y = 0, \qquad \sum M_O = 0$$ No plano existem $3$ equações independentes, permitindo determinar até $3$ incógnitas. (O ponto $O$ pode ser qualquer ponto do plano — escolha sempre o que zera mais incógnitas!)`,
        },
        {
          type: "compare",
          title: "Classificação estrutural pelo número de reações",
          left: {
            label: "Isostática (3 reações bem colocadas)",
            tone: "good",
            items: [
              r`Pino $+$ rolete ($2 + 1 = 3$ reações) ou um engaste ($3$ reações).`,
              r`As $3$ equações da Estática bastam para encontrar todas as reações.`,
            ],
          },
          right: {
            label: "Hiperestática (> 3) ou Hipostática (< 3)",
            tone: "bad",
            items: [
              r`**Hiperestática:** ex. dois pinos ($2+2=4$ reações). Tem incógnitas demais para $3$ equações; exige análise de deformação.`,
              r`**Hipostática:** ex. dois roletes no chão ($2$ reações verticais). Escorrega horizontalmente com qualquer empurrão lateral.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Viga biapoiada com carga descentralizada",
          open: true,
          statement: r`Uma viga horizontal de $6$ m apoia-se em um pino em $A$ (extremidade esquerda) e um rolete em $B$ (extremidade direita). Uma carga vertical de $12$ kN atua para baixo a $2$ m de $A$. Calcule as reações nos apoios.`,
          understand: r`No DCL temos $A_x$ e $A_y$ no pino $A$, e apenas $B_y$ no rolete $B$. Se aplicarmos momentos exatamente em $A$, eliminamos $A_x$ e $A_y$ de uma só vez e achamos $B_y$ direto.`,
          steps: [
            r`**Equilíbrio horizontal:** não há nenhuma força aplicada na direção $x$, logo: $$\sum F_x = 0 \implies A_x = 0.$$`,
            r`**Momentos em relação a $A$ (anti-horário positivo):** a carga de $12$ kN (braço $2$ m) tenta girar no sentido horário ($-$), e $B_y$ (braço $6$ m) tenta girar no anti-horário ($+$): $$-12 \cdot 2 + B_y \cdot 6 = 0 \implies 6B_y = 24 \implies B_y = 4\text{ kN}.$$`,
            r`**Equilíbrio vertical:** agora somamos as forças em $y$: $$\sum F_y = 0 \implies A_y + B_y - 12 = 0 \implies A_y = 12 - 4 = 8\text{ kN}.$$`,
            r`**Teste de bom senso:** a carga está a $2$ m de $A$ e $4$ m de $B$ (duas vezes mais perto de $A$), então $A$ realmente precisa carregar o dobro de $B$ ($8$ kN contra $4$ kN).`,
          ],
          answer: r`$R_A = 8$ kN (para cima), $A_x = 0$ e $R_B = 4$ kN (para cima)`,
          pitfalls: [
            r`Errar a distância da carga até o ponto escolhido no momento ou inverter o sinal de um giro horário/anti-horário.`,
          ],
          takeaway: r`Comece sempre pela equação $\sum M_O = 0$ escolhendo $O$ exatamente sobre o pino.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Viga em balanço (engastada)",
          open: false,
          statement: r`Uma viga horizontal de $3$ m está engastada na parede esquerda ($A$) e recebe uma carga vertical de $5$ kN para baixo na ponta direita. Quais são as reações no engaste?`,
          understand: r`Um engaste exerce uma força vertical $V_A$, uma horizontal $H_A$ e um momento reativo $M_A$ para impedir a barra de girar e cair.`,
          steps: [
            r`**Forças em $x$ e $y$:** não há carga horizontal, logo $H_A = 0$. Na vertical, $V_A - 5 = 0 \implies V_A = 5$ kN para cima.`,
            r`**Momentos em $A$:** a carga de $5$ kN gera giro horário de $-5 \cdot 3 = -15$ kN·m. Para equilibrar, o engaste reage com $M_A - 15 = 0 \implies M_A = 15$ kN·m no sentido anti-horário.`,
          ],
          answer: r`$V_A = 5$ kN, $H_A = 0$ e $M_A = 15$ kN·m (anti-horário)`,
          takeaway: r`Não esqueça o momento reativo $M_A$ no engaste — sem ele a viga giraria para baixo.`,
        },
      ],
    },
    {
      id: "distribuidas-atrito",
      title: "Cargas distribuídas, centroides e atrito",
      blocks: [
        {
          type: "text",
          text: r`Na prática, muitas cargas não atuam num único ponto: o peso de uma laje, o vento numa fachada ou a pressão da água numa barragem espalham-se ao longo de um comprimento como uma **carga distribuída** $q(x)$ (em N/m ou kN/m). Para calcular as reações nos apoios, você troca essa "nuvem" de setas por uma única **força equivalente** $F_{\text{eq}}$.`,
        },
        {
          type: "formula",
          title: "Força equivalente de uma carga distribuída",
          text: r`$$F_{\text{eq}} = \text{área do diagrama de carga}, \qquad \text{aplicada no centroide da área}.$$
- **Retangular** (intensidade constante $q$ no trecho $L$): $F_{\text{eq}} = qL$, bem no meio ($L/2$).
- **Triangular** (varia de $0$ até $q$ no trecho $L$): $F_{\text{eq}} = \dfrac{qL}{2}$, a $\dfrac{2L}{3}$ da ponta do zero (isto é, a $\dfrac{L}{3}$ do lado mais alto).`,
        },
        {
          type: "warning",
          text: r`A carga equivalente $F_{\text{eq}}$ serve para achar **reações externas nos apoios**. Quando você for calcular esforços *internos* ao longo da viga (cortante e momento fletor), não pode condensar tudo num ponto só antes de cortar a viga!`,
        },
        {
          type: "formula",
          title: "Centroide de figuras compostas",
          text: r`$$\bar x = \frac{\sum A_i\,\bar x_i}{\sum A_i}, \qquad \bar y = \frac{\sum A_i\,\bar y_i}{\sum A_i}$$ Divida a figura em retângulos e triângulos simples de área $A_i$ e centro $(\bar x_i, \bar y_i)$. Se houver um furo ou recorte, entre com a área $A_i$ negativa.`,
        },
        {
          type: "text",
          text: r`Por fim, quando dois corpos se encostam e um tenta escorregar sobre o outro, aparece o **atrito seco**. Enquanto o corpo não se move, o atrito estático ajusta seu valor para impedir o deslizamento; quando vence o limite máximo, o corpo entra em movimento e passa a atuar o atrito cinético.`,
        },
        {
          type: "formula",
          title: "Atrito estático, cinético e plano inclinado",
          text: r`$$f_s \le \mu_s N \quad (\text{parado}), \qquad f_k = \mu_k N \quad (\text{deslizando})$$ Num plano inclinado apenas sob ação do peso, o bloco entra na iminência de escorregar quando $$\tg\theta = \mu_s.$$`,
        },
        {
          type: "intuition",
          title: "O atrito estático é um limite máximo, não um valor fixo",
          text: r`Cuidado com a frase "atrito é $\mu_s N$". Na verdade, $\mu_s N$ é só o **teto máximo** que o piso aguenta segurar. Se o teto vale $30$ N e você empurra uma caixa com $12$ N, o atrito responde só com $12$ N — se respondesse com $30$ N, a caixa aceleraria para trás sozinha!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Viga com carga triangular",
          open: true,
          statement: r`Uma viga biapoiada de $4$ m recebe uma carga triangular que cresce linearmente de $0$ (no apoio $A$, à esquerda) até $6$ kN/m (no apoio $B$, à direita). Calcule as reações $R_A$ e $R_B$.`,
          understand: r`Trocamos o triângulo de carga por uma única força equivalente igual à sua área, posicionada no centroide do triângulo (mais perto de $B$, onde a carga é maior), e então aplicamos as equações de equilíbrio.`,
          steps: [
            r`**Calcule a carga equivalente (área do triângulo):** com base $L = 4$ m e altura $q = 6$ kN/m: $$F_{\text{eq}} = \frac{4 \cdot 6}{2} = 12\text{ kN (para baixo)}.$$`,
            r`**Ache a posição do centroide a partir de $A$:** como a ponta do zero está em $A$, o centroide fica a $\frac{2}{3}$ do comprimento a partir de $A$: $$\bar x = \frac{2}{3} \cdot 4 = \frac{8}{3}\text{ m}.$$`,
            r`**Aplique $\sum M_A = 0$:** $$-12 \cdot \frac{8}{3} + R_B \cdot 4 = 0 \implies -32 + 4R_B = 0 \implies R_B = 8\text{ kN}.$$`,
            r`**Aplique $\sum F_y = 0$:** $$R_A + R_B - 12 = 0 \implies R_A = 12 - 8 = 4\text{ kN}.$$`,
          ],
          answer: r`$R_A = 4$ kN e $R_B = 8$ kN`,
          pitfalls: [
            r`Colocar a resultante a $\frac{L}{3}$ de $A$ em vez de $\frac{2L}{3}$: o centroide fica sempre do lado mais pesado (mais próximo da base alta do triângulo).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um bloco de $100$ N está em repouso sobre um piso horizontal com $\mu_s = 0{,}3$. Você aplica uma força horizontal de $15$ N. Qual é o módulo da força de atrito exercida pelo piso?`,
          options: [
            {
              label: r`$30$ N`,
              feedback: r`$30\text{ N} = \mu_s N$ é o atrito estático *máximo* antes de o bloco começar a escorregar. Como você empurrou só com $15$ N, ele não atingiu esse limite.`,
            },
            {
              label: r`$15$ N`,
              correct: true,
              feedback: r`Perfeito! Como $15\text{ N} < f_{s,\text{máx}} = 30\text{ N}$, o bloco fica parado; logo $\sum F_x = 0$ exige que o atrito estático equilibre exatamente os $15$ N.`,
            },
            {
              label: r`$0$ N`,
              feedback: r`Se o atrito fosse zero, os $15$ N já colocariam o bloco em movimento imediatamente.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resultante de duas forças perpendiculares de $3$ N e $4$ N.`, r`Pitágoras.`, [r`$\sqrt{9+16}$.`], r`$5$ N`),
      ex(r`Momento de uma força de $20$ N aplicada perpendicularmente a $0{,}5$ m do ponto.`, r`$M=Fd$.`, [r`$20\cdot0{,}5$.`], r`$10$ N·m`),
      ex(r`Quais as equações de equilíbrio de um corpo rígido no plano?`, r`Forças e momentos.`, [r`Soma de forças em $x$ e $y$ e soma de momentos nulas.`], r`$\sum F_x=0$, $\sum F_y=0$, $\sum M=0$`),
      ex(r`Quantas reações tem um engaste no plano?`, r`Impede todo movimento.`, [r`Duas forças e um momento.`], r`$3$`),
      ex(r`O que é um diagrama de corpo livre?`, r`Isolar o corpo.`, [r`Desenho do corpo isolado com todas as forças e reações que agem sobre ele.`], r`O corpo isolado com todas as forças`),
    ],
    [
      ex(r`Viga biapoiada de $6$ m com $12$ kN no meio. Reações?`, r`Simetria.`, [r`Cada apoio leva metade.`], r`$6$ kN em cada apoio`),
      ex(r`Viga biapoiada de $6$ m com $12$ kN a $2$ m de $A$. Reações?`, r`Momento em $A$.`, [r`$6R_B=24$; $R_A=12-4$.`], r`$R_A=8$ kN, $R_B=4$ kN`),
      ex(r`Carga uniforme de $4$ kN/m em $5$ m. Resultante e posição.`, r`Área do retângulo.`, [r`$4\cdot5$, no meio.`], r`$20$ kN a $2{,}5$ m`),
      ex(r`Bloco de $100$ N no chão com $\mu_s=0{,}3$. Força horizontal mínima para movê-lo?`, r`$\mu_sN$.`, [r`$0{,}3\cdot100$.`], r`$30$ N`),
      ex(r`Componentes de $100$ N a $30^\circ$ da horizontal.`, r`Cosseno e seno.`, [r`$100\cos30^\circ$ e $100\sin30^\circ$.`], r`$F_x\approx86{,}6$ N, $F_y=50$ N`),
    ],
    [
      ex(r`$\vec r=(2,0,0)$ m e $\vec F=(0,3,0)$ N. Momento?`, r`$\vec r\times\vec F$.`, [r`$\hat i\times\hat j=\hat k$: $2\cdot3$.`], r`$(0,0,6)$ N·m`),
      ex(r`Peso de $200$ N pendurado por dois cabos simétricos, cada um a $30^\circ$ da horizontal. Tração?`, r`Componentes verticais somam o peso.`, [r`$2T\sin30^\circ=200$.`], r`$T=200$ N`),
      ex(r`Viga em balanço de $3$ m com $5$ kN na ponta. Reações no engaste?`, r`Força e momento.`, [r`$V=5$ kN; $M=5\cdot3$.`], r`$V=5$ kN e $M=15$ kN·m`),
      ex(r`Retângulo $2\times4$ de $x=0$ a $2$ unido a um quadrado $2\times2$ de $x=2$ a $4$. Calcule $\bar x$.`, r`Áreas $8$ e $4$, centros $1$ e $3$.`, [r`$\frac{8\cdot1+4\cdot3}{12}=\frac{20}{12}$.`], r`$\bar x=\frac53$`),
      ex(r`Com $\mu_s=0{,}5$, a que inclinação o bloco começa a escorregar?`, r`$\tan\theta=\mu_s$.`, [r`$\arctan0{,}5$.`], r`$\approx26{,}6^\circ$`),
    ],
    [
      ex(r`Viga biapoiada de $4$ m com carga triangular de $0$ (em $A$) a $6$ kN/m (em $B$). Reações?`, r`Resultante $12$ kN a $\frac{2L}{3}$ de $A$.`, [r`$4R_B=12\cdot\frac83=32$.`, r`$R_A=12-8$.`], r`$R_A=4$ kN, $R_B=8$ kN`),
      ex(r`Escada de $5$ m e $200$ N, pé a $3$ m da parede lisa. Atrito mínimo no chão?`, r`Topo a $4$ m; momentos no pé.`, [r`$N_p\cdot4=200\cdot1{,}5$, $N_p=75$ N.`, r`Atrito $=75$ N e normal do chão $=200$ N.`], r`$\mu_s\ge0{,}375$`),
      ex(r`Força de $50$ N aplicada na ponta de um braço de $2$ m, fazendo $30^\circ$ com ele. Momento?`, r`Só a componente perpendicular gira.`, [r`$2\cdot50\sin30^\circ$.`], r`$50$ N·m`),
      ex(r`Binário de forças de $10$ N separadas por $0{,}4$ m. Momento em relação a um ponto qualquer?`, r`Binário não depende do ponto.`, [r`$10\cdot0{,}4$.`], r`$4$ N·m em relação a qualquer ponto`),
      ex(r`Viga com dois apoios de pino. É isostática?`, r`Conte reações e equações.`, [r`$4$ reações e $3$ equações.`], r`Não: hiperestática de grau $1$`),
    ],
  ],
  moreTopics: [],
};

export const dinamica: Lesson = {
  slug: "dinamica",
  title: "Dinâmica",
  summary: "Cinemática, leis de Newton, trabalho e energia, impulso e quantidade de movimento, corpo rígido.",
  goals: [
    "Descrever movimentos retilíneos, de projéteis e circulares",
    "Aplicar a segunda lei de Newton com atrito",
    "Usar energia e quantidade de movimento",
    "Analisar a rotação de corpos rígidos",
  ],
  sections: [
    {
      id: "mapa-dinamica",
      title: "O mapa da Dinâmica: qual ferramenta escolher?",
      blocks: [
        {
          type: "text",
          text: r`Na Estática tudo permanece em equilíbrio. Na **Dinâmica**, as forças não se anulam (ou os corpos já estão se movendo), e queremos prever velocidades, posições, forças durante o movimento e rotações. O maior segredo para resolver questões rápido é escolher a ferramenta certa antes de sair fazendo conta.`,
        },
        {
          type: "recipe",
          title: "Como saber qual método usar no problema",
          steps: [
            r`**Quer ligar posição, velocidade e tempo sem saber as forças?** Use **Cinemática** (MRUV, projéteis ou movimento circular).`,
            r`**Pede aceleração ou alguma força num instante (tração, normal, atrito)?** Use **Segunda Lei de Newton** ($\sum\vec F = m\vec a$).`,
            r`**Relaciona velocidades com alturas, distâncias ou molas (e o tempo não importa)?** Use **Trabalho e Energia** — quase sempre sai em duas linhas.`,
            r`**Envolve batidas, explosões ou forças muito intensas num tempo curtíssimo?** Use **Impulso e Quantidade de Movimento** ($\vec p = m\vec v$).`,
            r`**O objeto tem dimensões e gira (polia, disco, cilindro, esfera)?** Use **Corpo Rígido** (torque $M = I\alpha$ e energia/momento de rotação).`,
          ],
        },
      ],
    },
    {
      id: "cinematica",
      title: "Cinemática: MRUV, projéteis e movimento circular",
      blocks: [
        {
          type: "text",
          text: r`Antes de explicar *por que* um corpo acelera, precisamos saber descrever sua posição e sua velocidade. Primeiro cuidado obrigatório em prova: confira as unidades do SI (metros e segundos). Como $1\text{ km/h} = \frac{1000\text{ m}}{3600\text{ s}} = \frac{1}{3{,}6}\text{ m/s}$, para passar de **km/h para m/s dividimos por $3{,}6$**; de **m/s para km/h multiplicamos por $3{,}6$**.`,
        },
        {
          type: "formula",
          title: "Equações do MRUV (aceleração constante)",
          text: r`$$v = v_0 + at, \qquad x = x_0 + v_0 t + \tfrac{1}{2}at^2, \qquad v^2 = v_0^2 + 2a\,\Delta x$$
Aqui $v_0$ e $x_0$ são velocidade e posição iniciais, $a$ é a aceleração constante e $\Delta x = x - x_0$ é o deslocamento. Se o problema **não der nem pedir o tempo $t$**, vá direto na terceira equação (**Torricelli**).`,
        },
        {
          type: "intuition",
          title: "Projétil são dois movimentos independentes ao mesmo tempo",
          text: r`Quando você lança uma bola obliquamente (sem resistência do ar), a gravidade só puxa na vertical. Na horizontal ($x$), não há força, então a velocidade $v_x$ é **constante** o tempo inteiro. Na vertical ($y$), é uma queda livre/lançamento vertical comum com aceleração $-g$. Os dois eixos só compartilham o mesmo tempo de voo $t$.`,
        },
        {
          type: "formula",
          title: "Lançamento oblíquo e movimento circular",
          text: r`No lançamento oblíquo (mesmo nível de saída e chegada): $$R = \frac{v_0^2\sen(2\theta)}{g} \quad (\text{alcance máximo em } \theta = 45^\circ).$$
No movimento circular de raio $r$ e velocidade angular $\omega$ (em rad/s): $$v = \omega r, \qquad a_c = \frac{v^2}{r} = \omega^2 r,$$ com a **aceleração centrípeta** $a_c$ apontando sempre para o centro da curva.`,
        },
        {
          type: "warning",
          text: r`A fórmula $R = \dfrac{v_0^2\sen(2\theta)}{g}$ só vale quando o projétil cai **na mesma altura** de onde partiu! Se for lançado do alto de um prédio, encontre o tempo de queda pela vertical $y(t)$ e depois use $x = (v_0\cos\theta)\,t$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Conversão de unidades e Torricelli na frenagem",
          open: true,
          statement: r`Um carro viaja a $72$ km/h e freia com desaceleração constante de módulo $4$ m/s² até parar. Qual é a distância percorrida durante a frenagem?`,
          understand: r`Sabemos $v_0$, $v = 0$ e $a = -4$ m/s² (sinal negativo porque freia no sentido contrário ao movimento) e queremos $\Delta x$, sem precisar do tempo $t$. Logo, conversão para m/s $+$ Torricelli resolvem direto.`,
          steps: [
            r`**Converta a velocidade inicial para o SI:** $$v_0 = \frac{72}{3{,}6} = 20\text{ m/s}.$$`,
            r`**Aplique Torricelli** com $v = 0$ e $a = -4$ m/s²: $$0^2 = 20^2 + 2(-4)\,\Delta x \implies 0 = 400 - 8\,\Delta x.$$`,
            r`**Isole o deslocamento:** $$8\,\Delta x = 400 \implies \Delta x = 50\text{ m}.$$`,
          ],
          answer: r`$50$ m`,
          pitfalls: [
            r`Jogar $72$ direto na fórmula sem dividir por $3{,}6$ — misturar km/h com m/s² destrói o resultado.`,
          ],
          takeaway: r`Viu velocidade em km/h e aceleração em m/s²? Converta para m/s na primeira linha antes de escolher qualquer equação.`,
        },
      ],
    },
    {
      id: "newton-energia",
      title: "Leis de Newton, trabalho, energia e impulso",
      blocks: [
        {
          type: "formula",
          title: "Segunda Lei de Newton",
          text: r`$$\sum\vec F = m\vec a \quad \Longleftrightarrow \quad \sum F_x = ma_x, \quad \sum F_y = ma_y$$ Desenhe sempre o **diagrama de corpo livre (DCL)** primeiro. Em trajetórias curvas, a soma das forças na direção do centro da curva faz o papel de força centrípeta: $\sum F_{\text{centro}} = \dfrac{mv^2}{r}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Segunda Lei com atrito cinético",
          open: true,
          statement: r`Um bloco de $5$ kg sobre um piso horizontal ($\mu_k = 0{,}2$, $g = 10$ m/s²) é puxado horizontalmente por uma força de $20$ N. Qual é a sua aceleração?`,
          understand: r`Para calcular a força de atrito $f_k = \mu_k N$, precisamos primeiro da força normal $N$ (pelo equilíbrio vertical). Depois aplicamos $\sum F_x = ma$ na horizontal.`,
          steps: [
            r`**Equilíbrio vertical:** o bloco não sobe nem afunda no piso, então: $$\sum F_y = 0 \implies N - mg = 0 \implies N = 5 \cdot 10 = 50\text{ N}.$$`,
            r`**Calcule o atrito cinético** (oposto ao movimento): $$f_k = \mu_k N = 0{,}2 \cdot 50 = 10\text{ N}.$$`,
            r`**Aplique Newton na horizontal:** $$\sum F_x = F - f_k = ma \implies 20 - 10 = 5a \implies a = \frac{10}{5} = 2\text{ m/s}^2.$$`,
          ],
          answer: r`$2$ m/s²`,
          pitfalls: [
            r`Usar $f_k = \mu_k m$ esquecendo de multiplicar por $g$ para achar a normal $N = mg$.`,
          ],
        },
        {
          type: "text",
          text: r`Quando o problema liga um "antes" e um "depois" usando alturas, rampas ou molas — sem pedir o tempo —, **Trabalho e Energia** costumam ser muito mais simples do que achar a aceleração.`,
        },
        {
          type: "formula",
          title: "Trabalho, Energia Mecânica e Impulso",
          text: r`- **Trabalho de força constante:** $W = Fd\cos\theta$, e **teorema trabalho-energia:** $W_{\text{total}} = \Delta K$, com $K = \frac{1}{2}mv^2$.
- **Energia mecânica ($K + U$):** sem atrito, $K + U$ se conserva; $U_g = mgh$ e $U_{\text{mola}} = \frac{1}{2}kx^2$.
- **Impulso e quantidade de movimento:** $\vec I = \vec F_{\text{méd}}\,\Delta t = \Delta\vec p$, onde $\vec p = m\vec v$.`,
        },
        {
          type: "compare",
          title: "O que se conserva nas colisões?",
          left: {
            label: "Quantidade de movimento (p = mv)",
            tone: "good",
            items: [
              r`**Sempre se conserva** em colisões isoladas de forças externas (tanto elásticas quanto inelásticas).`,
              r`É **vetorial**: corpos em sentidos opostos têm sinais $+$ e $-$ opostos!`,
            ],
          },
          right: {
            label: "Energia cinética (K = ½mv²)",
            tone: "bad",
            items: [
              r`Só se conserva em colisões **elásticas**.`,
              r`Na colisão **perfeitamente inelástica** (corpos saem grudados), sempre **há perda** de energia cinética.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Dois carrinhos colidem frontalmente em um trilho sem atrito e saem grudados após a batida. O que acontece com a quantidade de movimento total e com a energia cinética total do sistema?`,
          options: [
            {
              label: r`Ambas se conservam`,
              feedback: r`Quando os corpos saem grudados (colisão perfeitamente inelástica), parte da energia cinética se perde em deformação e calor.`,
            },
            {
              label: r`A quantidade de movimento total se conserva, mas a energia cinética total diminui`,
              correct: true,
              feedback: r`Exato! Sem força externa horizontal, $\vec p_{\text{total}}$ sempre se conserva; já por saírem juntos, a energia cinética final é menor que a inicial.`,
            },
            {
              label: r`A energia cinética se conserva, mas a quantidade de movimento diminui`,
              feedback: r`É exatamente o contrário: as forças internas da batida (3ª Lei de Newton) se cancelam em $\sum \vec p$, mantendo $\vec p_{\text{total}}$ constante, enquanto $K$ diminui.`,
            },
          ],
        },
      ],
    },
    {
      id: "corpo-rigido",
      title: "Corpo rígido: torque, inércia e rolamento",
      blocks: [
        {
          type: "text",
          text: r`Até aqui tratamos objetos como pontos sem tamanho. Mas rodas, polias, esferas e barras giram — e girar custa energia e esforço. A boa notícia é que **toda equação da rotação é uma cópia direta da translação**, trocando cada grandeza pela sua versão angular:`,
        },
        {
          type: "compare",
          title: "Dicionário Translação ↔ Rotação",
          left: {
            label: "Translação (em linha reta)",
            tone: "neutral",
            items: [
              r`Velocidade $v$ e aceleração $a$`,
              r`Massa $m$ (resistência a acelerar)`,
              r`Força $F$ e 2ª Lei $F = ma$`,
              r`Energia $K = \frac{1}{2}mv^2$ e momento $p = mv$`,
            ],
          },
          right: {
            label: "Rotação (em torno de um eixo)",
            tone: "neutral",
            items: [
              r`Velocidade angular $\omega$ e aceleração $\alpha$`,
              r`Momento de inércia $I$ (resistência a girar)`,
              r`Momento/Torque $M$ e 2ª Lei $M = I\alpha$`,
              r`Energia $K_{\text{rot}} = \frac{1}{2}I\omega^2$ e momento angular $L = I\omega$`,
            ],
          },
        },
        {
          type: "formula",
          title: "Dinâmica da rotação e momentos de inércia clássicos",
          text: r`$$\sum M = I\alpha, \qquad K_{\text{rot}} = \tfrac{1}{2}I\omega^2, \qquad L = I\omega$$
Momentos de inércia pelo centro de massa:
- **Anel** (ou aro fino): $I = mR^2$
- **Disco ou cilindro maciço:** $I = \frac{1}{2}mR^2$
- **Esfera maciça:** $I = \frac{2}{5}mR^2$
- **Barra fina pelo centro:** $I = \frac{1}{12}mL^2$`,
        },
        {
          type: "intuition",
          title: "O que o momento de inércia I mede na prática?",
          text: r`$I$ mede não só quanta massa o corpo tem, mas **quão longe do eixo essa massa está distribuída**. Um anel ($I = mR^2$) concentra toda a massa na borda, então é bem mais difícil de girar do que uma esfera maciça ($I = \frac{2}{5}mR^2$) de mesma massa e raio.`,
        },
        {
          type: "text",
          text: r`No **rolamento sem deslizar**, o avanço do centro de massa acompanha o giro pela relação $v = \omega R$ (e $a = \alpha R$), e a energia cinética total é a **soma** da translação com a rotação: $K_{\text{total}} = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2$. Além disso, quando não há torque externo ($\sum M_{\text{ext}} = 0$), o momento angular $L = I\omega$ se conserva — é por isso que uma patinadora, ao fechar os braços, diminui $I$ e passa a girar mais rápido.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Cilindro maciço rolando sem deslizar",
          open: true,
          statement: r`Um cilindro maciço parte do repouso no topo de uma rampa de altura $h = 3$ m e rola sem deslizar até a base ($g = 10$ m/s²). Qual é sua velocidade na base?`,
          understand: r`No rolamento sem deslizar, o atrito estático apenas faz o cilindro girar sem dissipar energia. Assim, toda a energia potencial $mgh$ vira energia cinética de translação **mais** rotação.`,
          steps: [
            r`**Escreva a conservação de energia com as duas cinéticas:** $$mgh = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2.$$`,
            r`**Substitua $I = \frac{1}{2}mR^2$ e $\omega = \frac{v}{R}$:** $$mgh = \frac{1}{2}mv^2 + \frac{1}{2}\left(\frac{1}{2}mR^2\right)\left(\frac{v}{R}\right)^2 = \frac{1}{2}mv^2 + \frac{1}{4}mv^2 = \frac{3}{4}mv^2.$$`,
            r`**Cancele a massa $m$ e resolva para $v$:** $$gh = \frac{3}{4}v^2 \implies v = \sqrt{\frac{4gh}{3}} = \sqrt{\frac{4 \cdot 10 \cdot 3}{3}} = \sqrt{40} \approx 6{,}3\text{ m/s}.$$`,
          ],
          answer: r`$v = \sqrt{40} \approx 6{,}3$ m/s`,
          pitfalls: [
            r`Esquecer a parcela $\frac{1}{2}I\omega^2$ e igualar $mgh = \frac{1}{2}mv^2$: isso daria $\sqrt{60}$, que só vale para um bloco escorregando sem girar.`,
          ],
          takeaway: r`No rolamento sem deslizar, substitua $\omega = v/R$ e $I$ logo no começo: tanto $m$ quanto $R$ quase sempre cancelam.`,
        },
        {
          type: "checkpoint",
          question: r`Soltamos do repouso, na mesma rampa, um cilindro maciço ($I = \frac{1}{2}mR^2$) e um anel ($I = mR^2$) de mesma massa e mesmo raio. Rolando sem deslizar, quem chega primeiro à base?`,
          options: [
            {
              label: r`Chegam juntos, porque massa e raio são iguais`,
              feedback: r`Eles só chegariam juntos se escorregassem sem girar. Como estão rolando, a distribuição da massa (o valor de $I$) muda quanta energia sobra para a translação.`,
            },
            {
              label: r`O cilindro maciço chega primeiro`,
              correct: true,
              feedback: r`Isso! Como o cilindro tem $I$ menor ($\frac{1}{2}mR^2 < mR^2$), ele "investe" menos energia na rotação e sobra mais energia para avançar com maior velocidade $v$.`,
            },
            {
              label: r`O anel chega primeiro, porque tem maior momento de inércia`,
              feedback: r`Um $I$ maior atrapalha na descida: o anel precisa gastar mais da energia potencial $mgh$ para girar, ficando com menor velocidade linear $v$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$72$ km/h em m/s.`, r`Divida por $3{,}6$.`, [r`$\frac{72}{3{,}6}$.`], r`$20$ m/s`),
      ex(r`Aceleração centrípeta a $10$ m/s numa curva de raio $5$ m.`, r`$\frac{v^2}{r}$.`, [r`$\frac{100}{5}$.`], r`$20$ m/s²`),
      ex(r`Força para acelerar $2$ kg a $3$ m/s².`, r`$F=ma$.`, [r`$2\cdot3$.`], r`$6$ N`),
      ex(r`Energia cinética de $2$ kg a $3$ m/s.`, r`$\frac12mv^2$.`, [r`$\frac12\cdot2\cdot9$.`], r`$9$ J`),
      ex(r`Quantidade de movimento de $0{,}5$ kg a $4$ m/s.`, r`$p=mv$.`, [r`$0{,}5\cdot4$.`], r`$2$ kg·m/s`),
    ],
    [
      ex(r`Queda livre de $20$ m ($g=10$). Velocidade final e tempo.`, r`$v^2=2gh$.`, [r`$v=\sqrt{400}$; $t=\frac{v}{g}$.`], r`$20$ m/s em $2$ s`),
      ex(r`Alcance de um projétil lançado a $20$ m/s e $30^\circ$ ($g=10$).`, r`$\frac{v_0^2\sin2\theta}{g}$.`, [r`$\frac{400\cdot0{,}866}{10}$.`], r`$\approx34{,}6$ m`),
      ex(r`Bloco de $5$ kg puxado por $20$ N, $\mu_k=0{,}2$, $g=10$. Aceleração?`, r`Atrito $\mu mg$.`, [r`Atrito $=10$ N; $a=\frac{20-10}{5}$.`], r`$2$ m/s²`),
      ex(r`Trabalho de uma força de $10$ N ao longo de $3$ m, a $60^\circ$ do deslocamento.`, r`$Fd\cos\theta$.`, [r`$30\cdot0{,}5$.`], r`$15$ J`),
      ex(r`Bloco desce sem atrito uma rampa de $5$ m de altura ($g=10$). Velocidade embaixo?`, r`$mgh=\frac12mv^2$.`, [r`$v=\sqrt{2\cdot10\cdot5}$.`], r`$10$ m/s`),
    ],
    [
      ex(r`$2$ kg a $3$ m/s batem em $1$ kg parado e saem juntos. Velocidade final e energia perdida?`, r`Conservação de $p$.`, [r`$6=3v$, $v=2$ m/s.`, r`$K$: $9$ J antes e $6$ J depois.`], r`$2$ m/s; perda de $3$ J`),
      ex(r`Mola de $k=200$ N/m comprimida $0{,}1$ m lança $0{,}5$ kg. Velocidade?`, r`$\frac12kx^2=\frac12mv^2$.`, [r`$v=\sqrt{\frac{200\cdot0{,}01}{0{,}5}}$.`], r`$2$ m/s`),
      ex(r`Força média de $100$ N durante $0{,}02$ s. Impulso?`, r`$F\Delta t$.`, [r`$100\cdot0{,}02$.`], r`$2$ N·s`),
      ex(r`Momento de inércia de um disco de $2$ kg e raio $0{,}5$ m.`, r`$\frac12mR^2$.`, [r`$\frac12\cdot2\cdot0{,}25$.`], r`$0{,}25$ kg·m²`),
      ex(r`Velocidade mínima no topo de um loop de raio $2{,}5$ m ($g=10$).`, r`Só o peso faz a centrípeta.`, [r`$mg=\frac{mv^2}{R}$; $v=\sqrt{gR}$.`], r`$5$ m/s`),
    ],
    [
      ex(r`Torque de $10$ N·m num disco de $I=0{,}5$ kg·m². Aceleração angular?`, r`$M=I\alpha$.`, [r`$\frac{10}{0{,}5}$.`], r`$20$ rad/s²`),
      ex(r`Cilindro maciço rola sem deslizar de $3$ m de altura ($g=10$). Velocidade embaixo?`, r`$mgh=\frac12mv^2+\frac12\cdot\frac12mR^2\cdot\frac{v^2}{R^2}$.`, [r`$gh=\frac34v^2$; $v=\sqrt{\frac{4gh}{3}}=\sqrt{40}$.`], r`$\approx6{,}3$ m/s`),
      ex(r`Patinadora reduz o momento de inércia de $4$ para $2$ kg·m², girando a $3$ rad/s. Nova velocidade?`, r`$L$ se conserva.`, [r`$4\cdot3=2\omega$.`], r`$6$ rad/s`),
      ex(r`Período de um pêndulo simples de $1$ m ($g=9{,}8$).`, r`$T=2\pi\sqrt{L/g}$.`, [r`$2\pi\sqrt{0{,}102}$.`], r`$\approx2{,}0$ s`),
      ex(r`Por que, na mesma rampa, uma esfera maciça chega antes de um anel de mesma massa e raio?`, r`Energia dividida entre translação e rotação.`, [r`O anel tem $I$ maior e "gasta" mais energia girando, sobrando menos para a translação.`], r`A esfera tem menor momento de inércia`),
    ],
  ],
  moreTopics: [],
};
