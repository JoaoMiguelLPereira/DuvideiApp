import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f4TempoDistancia: Lesson = {
  slug: "relatividade-do-tempo-e-das-distancias",
  title: "Relatividade do Tempo e das Distâncias",
  summary: "Postulados de Einstein, simultaneidade, dilatação do tempo e contração do comprimento.",
  goals: [
    "Enunciar os postulados da relatividade especial",
    "Calcular a dilatação do tempo e o fator de Lorentz",
    "Calcular a contração do comprimento",
  ],
  sections: [
    {
      id: "introducao-relatividade",
      title: "Por que o tempo e as distâncias não são absolutos?",
      blocks: [
        {
          type: "text",
          text: r`No dia a dia, você assume que o tempo passa igual para todo mundo e que o comprimento de uma régua não muda quando ela se move. Essa é a intuição da física clássica (transformação de Galileu), e ela funciona quase perfeitamente porque carros, aviões e até foguetes se movem muito devagar perto da velocidade da luz ($c \approx 3{,}00 \times 10^8\text{ m/s}$).`,
        },
        {
          type: "text",
          text: r`O problema apareceu no fim do século XIX com o eletromagnetismo de Maxwell: as equações previam uma única velocidade $c$ para a luz no vácuo, sem dizer "em relação a quê". Experimentos como o de Michelson-Morley mostraram que a velocidade da luz **não** se soma nem se subtrai com o movimento da Terra. Em 1905, Einstein levou essa pista até o fim — e descobriu que, para a velocidade da luz ser igual para todos, o **tempo** e o **espaço** é que precisam ceder.`,
        },
        {
          type: "intuition",
          title: "A ideia central em uma frase",
          text: r`Se dois observadores em movimento relativo precisam medir exatamente a mesma velocidade $c = \Delta x / \Delta t$ para um mesmo raio de luz, eles não podem concordar ao mesmo tempo sobre os intervalos de distância $\Delta x$ e de tempo $\Delta t$.`,
        },
      ],
    },
    {
      id: "postulados",
      title: "Postulados e consequências",
      blocks: [
        {
          type: "formula",
          title: "Os dois postulados da Relatividade Especial",
          text: r`**1º Postulado (Princípio da Relatividade):** as leis da física têm a mesma forma em todos os referenciais inerciais (não há um "repouso absoluto" no universo).

**2º Postulado (Constância da velocidade da luz):** a velocidade da luz no vácuo é sempre $c \approx 3{,}00 \times 10^8\text{ m/s}$ para qualquer observador inercial, **independentemente** do movimento da fonte ou do observador.`,
        },
        {
          type: "text",
          text: r`A primeira consequência surpreendente dos dois postulados é a **relatividade da simultaneidade**: dois eventos que acontecem "ao mesmo tempo" em um referencial podem acontecer em instantes diferentes em outro. Imagine um vagão muito rápido com uma lâmpada no centro: para quem está dentro do vagão, a luz chega às duas portas ao mesmo tempo; para quem vê da plataforma, a porta traseira vai ao encontro da luz e a dianteira foge dela, então a luz atinge a porta traseira primeiro.`,
        },
        {
          type: "formula",
          title: "Fator de Lorentz, dilatação do tempo e contração do comprimento",
          text: r`$$\gamma = \frac{1}{\sqrt{1 - v^2/c^2}} = \frac{1}{\sqrt{1 - \beta^2}} \qquad \left(\beta = \frac{v}{c}\right)$$
$$\Delta t = \gamma\,\Delta t_0, \qquad L = \frac{L_0}{\gamma}$$
Aqui:
- $\gamma \ge 1$ é o **fator de Lorentz** (vale $1$ em repouso e cresce sem limite quando $v \to c$).
- $\Delta t_0$ é o **tempo próprio**: o intervalo medido pelo observador para quem os dois eventos acontecem **no mesmo lugar**.
- $L_0$ é o **comprimento próprio**: o comprimento do objeto medido no referencial em que ele está **em repouso**.`,
        },
        {
          type: "intuition",
          title: "Por que o relógio em movimento atrasa?",
          text: r`Imagine um "relógio de luz" com dois espelhos separados por uma distância vertical $D$. Em repouso, o pulso sobe e desce em linha reta ($\Delta t_0 = 2D/c$). Visto de fora, enquanto o pulso sobe e desce, o espelho anda para o lado: o pulso percorre uma diagonal maior, ainda à velocidade $c$. Mais distância à mesma velocidade $c$ exige mais tempo: $\Delta t = \gamma\,\Delta t_0 > \Delta t_0$.`,
        },
        {
          type: "compare",
          title: "Quem mede o valor próprio (e como não trocar γ de lugar)",
          left: {
            label: "Tempo e comprimento próprios (Δt₀ e L₀)",
            tone: "good",
            items: [
              r`**$\Delta t_0$:** medido pelo relógio que está **junto** com os dois eventos (ocorrem no mesmo ponto espacial desse referencial).`,
              r`**$L_0$:** medido no referencial em que a barra, nave ou distância está **parada**.`,
              r`$\Delta t_0$ é sempre o **menor** intervalo de tempo possível entre os dois eventos.`,
              r`$L_0$ é sempre o **maior** comprimento possível.`,
            ],
          },
          right: {
            label: "Tempo dilatado e comprimento contraído (Δt e L)",
            tone: "neutral",
            items: [
              r`**$\Delta t = \gamma\Delta t_0$:** medido por quem vê o relógio se mover (os eventos ocorrem em lugares diferentes). É **maior** que $\Delta t_0$.`,
              r`**$L = L_0/\gamma$:** medido por quem vê o objeto se mover (só contrai na direção do movimento!). É **menor** que $L_0$.`,
              r`Dimensões **perpendiculares** ao movimento (altura, largura transversal) **não** sofrem contração.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Roteiro para nunca errar onde vai o γ",
          steps: [
            r`**Calcule $\beta = v/c$ e $\gamma = 1/\sqrt{1-\beta^2}$:** confira se $\gamma \ge 1$. (Dica de prova: o triângulo $3\text{-}4\text{-}5$ aparece muito! Para $\beta=0{,}6$, $\sqrt{1-0{,}36}=0{,}8$ e $\gamma=1{,}25$; para $\beta=0{,}8$, $\sqrt{1-0{,}64}=0{,}6$ e $\gamma=5/3\approx 1{,}67$.)`,
            r`**Identifique quem mede o próprio:** para tempo, pergunte *"em qual referencial os dois eventos acontecem no mesmo lugar?"* — esse mede $\Delta t_0$. Para comprimento, pergunte *"em qual referencial o objeto/trajeto está parado?"* — esse mede $L_0$.`,
            r`**Aplique a direção do efeito:** o tempo medido por outro referencial **aumenta** ($\Delta t = \gamma\Delta t_0$); o comprimento medido em movimento **diminui** ($L = L_0/\gamma$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Múons na atmosfera (dilatação do tempo)",
          open: true,
          statement: r`Múons têm tempo de vida médio de $2{,}2\,\mu\text{s}$ em repouso e são criados no topo da atmosfera viajando a $v = 0{,}995c$. Quanto tempo eles vivem no referencial da Terra e que distância percorrem antes de decair?`,
          understand: r`O nascimento e o decaimento do múon acontecem no mesmo lugar para o próprio múon (ele está parado em relação a si mesmo), logo $2{,}2\,\mu\text{s}$ é o **tempo próprio** $\Delta t_0$. Na Terra, o múon está em movimento, então o tempo de vida medido será dilatado: $\Delta t = \gamma\Delta t_0$.`,
          steps: [
            r`**Calcule $\beta^2$ e o fator de Lorentz $\gamma$:** com $\beta = 0{,}995$, temos $\beta^2 \approx 0{,}990025 \approx 0{,}990$. Logo,
$$\gamma = \frac{1}{\sqrt{1 - 0{,}990}} = \frac{1}{\sqrt{0{,}010}} = \frac{1}{0{,}1} = 10.$$`,
            r`**Calcule o tempo de vida no referencial da Terra:** multiplicamos o tempo próprio por $\gamma$:
$$\Delta t = \gamma\,\Delta t_0 = 10 \times 2{,}2\,\mu\text{s} = 22\,\mu\text{s} = 2{,}2 \times 10^{-5}\text{ s}.$$`,
            r`**Calcule a distância percorrida na Terra:** usando $d = v\,\Delta t$ com $v = 0{,}995 \times 3{,}00 \times 10^8\text{ m/s}$:
$$d = (0{,}995 \times 3{,}00 \times 10^8) \times (2{,}2 \times 10^{-5}) \approx 6{,}57 \times 10^3\text{ m} \approx 6{,}6\text{ km}.$$`,
          ],
          answer: r`$\Delta t = 22\,\mu\text{s}$ e $d \approx 6{,}6\text{ km}$ (sem a relatividade, percorreriam apenas $660\text{ m}$ e quase nenhum chegaria ao solo)`,
          pitfalls: [
            r`Calcular a distância usando $\Delta t_0$ em vez de $\Delta t$: no referencial da Terra, o trajeto dura $\Delta t = 22\,\mu\text{s}$.`,
            r`E no referencial do múon, como ele explica ter atravessado os $6{,}6\text{ km}$ em $2{,}2\,\mu\text{s}$? Para ele, a atmosfera está em movimento e **contraída** por $\gamma = 10$, medindo apenas $660\text{ m}$!`,
          ],
          takeaway: r`Dilatação do tempo para um observador e contração do comprimento para o outro são duas faces da mesma moeda física.`,
        },
        {
          type: "warning",
          text: r`Cuidado com a direção da contração: uma barra inclinada em relação à velocidade só tem sua **componente paralela** ao movimento reduzida por $\gamma$ ($L_\parallel = L_{0\parallel}/\gamma$). A componente perpendicular ($L_\perp = L_{0\perp}$) fica intacta — por isso até o ângulo da barra muda para quem observa de fora!`,
        },
        {
          type: "checkpoint",
          question: r`Uma nave viaja a $0{,}8c$ ($\gamma = 5/3$) até uma estrela que, medida da Terra, está a $4{,}0\text{ anos-luz}$ de distância. Qual distância até a estrela o piloto da nave mede durante a viagem?`,
          options: [
            {
              label: r`$4{,}0\text{ anos-luz}$, porque o espaço entre planetas não contrai`,
              feedback: r`Contrai sim! No referencial da nave, a Terra e a estrela estão se movendo a $0{,}8c$, então a distância entre elas sofre contração do comprimento.`,
            },
            {
              label: r`$2{,}4\text{ anos-luz}$, porque a distância própria está na Terra e contrai por $\gamma$`,
              correct: true,
              feedback: r`Exato! A Terra e a estrela estão em repouso entre si, então $L_0 = 4{,}0\text{ anos-luz}$ é o comprimento próprio. Para o piloto, a distância fica $L = L_0/\gamma = 4{,}0 / (5/3) = 2{,}4\text{ anos-luz}$.`,
            },
            {
              label: r`$6{,}7\text{ anos-luz}$, multiplicando $4{,}0$ por $\gamma$`,
              feedback: r`Você aplicou dilatação ao comprimento! O fator $\gamma$ multiplica o **tempo** ($\Delta t = \gamma\Delta t_0$), mas divide o **comprimento** ($L = L_0/\gamma$).`,
            },
          ],
        },
        {
          type: "checkpoint",
          question: r`Uma nave se afasta da Terra a $0{,}6c$ e acende um farol apontado para a frente. Com que velocidade um observador na Terra mede a luz desse farol?`,
          options: [
            {
              label: r`$1{,}6c$, somando a velocidade da nave com a da luz`,
              feedback: r`Essa seria a soma de Galileu, que falha para a luz. Pelo 2º postulado, nada muda a velocidade da luz no vácuo.`,
            },
            {
              label: r`$c$, exatamente igual para ambos os referenciais`,
              correct: true,
              feedback: r`Correto! Pelo 2º postulado de Einstein, a velocidade da luz no vácuo é $c$ para qualquer observador inercial, independente do movimento da fonte.`,
            },
            {
              label: r`$0{,}8c$, reduzida pelo fator de Lorentz`,
              feedback: r`O fator de Lorentz $\gamma$ altera tempos, comprimentos e momentos, mas jamais reduz a velocidade da luz no vácuo.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\gamma$ para $v=0{,}6c$.`, r`$\frac1{\sqrt{1-0{,}36}}$.`, [r`$\frac1{0{,}8}$.`], r`$1{,}25$`),
      ex(r`$\gamma$ para $v=0{,}8c$.`, r`$\frac1{\sqrt{0{,}36}}$.`, [r`$\frac1{0{,}6}$.`], r`$\approx1{,}67$`),
      ex(r`Relógio a $0{,}6c$ marca $1$ h. Quanto passou na Terra?`, r`$\gamma\Delta t_0$.`, [r`$1{,}25$ h.`], r`$1{,}25$ h`),
      ex(r`Nave de $100$ m (em repouso) a $0{,}8c$. Comprimento medido da Terra?`, r`$L_0/\gamma$.`, [r`$100\cdot0{,}6$.`], r`$60$ m`),
      ex(r`Um feixe de luz sai de uma nave a $0{,}5c$. Com que velocidade a Terra mede a luz?`, r`2º postulado.`, [r`$c$.`], r`$c$`),
    ],
    [
      ex(r`A que velocidade $\gamma=2$?`, r`$1-\frac{v^2}{c^2}=\frac14$.`, [r`$v=\frac{\sqrt3}{2}c$.`], r`$\approx0{,}866c$`),
      ex(r`Viagem a uma estrela a $4$ anos-luz a $0{,}8c$. Tempo na Terra e na nave?`, r`$\frac{4}{0{,}8}$ e $/\gamma$.`, [r`Terra: $5$ anos; nave: $5\cdot0{,}6=3$ anos.`], r`$5$ anos na Terra e $3$ na nave`),
      ex(r`Distância até a estrela medida pela nave.`, r`Contração.`, [r`$4\cdot0{,}6$.`], r`$2{,}4$ anos-luz`),
      ex(r`Avião a $300$ m/s: quanto o relógio dele atrasa por dia (use $\gamma\approx1+\frac{v^2}{2c^2}$)?`, r`$\frac{v^2}{2c^2}\cdot86\,400$.`, [r`$\frac{9\times10^4}{1{,}8\times10^{17}}=5\times10^{-13}$.`], r`$\approx43$ ns por dia`),
      ex(r`A contração do comprimento ocorre em que direção?`, r`Movimento.`, [r`Só na direção do movimento.`], r`Só na direção do movimento`),
    ],
    [
      ex(r`Píon com meia-vida de $18$ ns em repouso percorre $36$ m antes de decair (em média, uma meia-vida). Velocidade?`, r`$d=v\gamma\tau$.`, [r`$\frac{v}{\sqrt{1-v^2/c^2}}=\frac{36}{1{,}8\times10^{-8}}=2\times10^9$ m/s.`, r`$\frac{\beta}{\sqrt{1-\beta^2}}=6{,}67$: $\beta^2=\frac{44{,}4}{45{,}4}$.`], r`$v\approx0{,}989c$`),
      ex(r`Por que, no referencial do múon, ele chega ao chão?`, r`A atmosfera contraída.`, [r`Para o múon, a espessura da atmosfera está contraída por $\gamma$.`], r`A atmosfera fica $\gamma$ vezes mais fina para ele`),
      ex(r`Barra de $1$ m a $30°$ do movimento, em repouso. Com $v=0{,}8c$, que comprimento e ângulo a Terra mede?`, r`Só a componente paralela contrai.`, [r`$L_x=0{,}866\cdot0{,}6=0{,}52$; $L_y=0{,}5$.`, r`$L=\sqrt{0{,}27+0{,}25}$; $\tan\theta=\frac{0{,}5}{0{,}52}$.`], r`$\approx0{,}72$ m a $\approx43{,}9°$`),
      ex(r`Satélites GPS ($v\approx3{,}9$ km/s): atraso por dia só pela relatividade especial.`, r`$\frac{v^2}{2c^2}\cdot86\,400$.`, [r`$\frac{1{,}52\times10^7}{1{,}8\times10^{17}}\cdot86\,400$.`], r`$\approx7\,\mu$s por dia (fora o efeito gravitacional, que é maior e oposto)`),
      ex(r`Relógio de luz: deduza $\Delta t=\gamma\Delta t_0$.`, r`Pulso indo e voltando num espelho a distância $D$, visto de fora.`, [r`Em repouso: $\Delta t_0=\frac{2D}{c}$.`, r`Visto de fora: $c\frac{\Delta t}{2}=\sqrt{D^2+\left(v\frac{\Delta t}{2}\right)^2}$.`], r`$\Delta t=\frac{2D/c}{\sqrt{1-v^2/c^2}}=\gamma\Delta t_0$`),
    ],
    [
      ex(r`Paradoxo dos gêmeos: por que não é simétrico?`, r`Quem muda de referencial?`, [r`O gêmeo viajante acelera e muda de referencial inercial na volta; o da Terra não.`], r`Só o viajante muda de referencial (acelera)`),
      ex(r`Gêmeo vai a $0{,}6c$ até uma estrela a $3$ anos-luz e volta. Idades ganhas?`, r`Terra: $\frac{6}{0{,}6}$.`, [r`Terra: $10$ anos; viajante: $10/1{,}25$.`], r`$10$ anos na Terra e $8$ para o viajante`),
      ex(r`Paradoxo da garagem: carro de $5$ m (próprio) a $0{,}8c$ numa garagem de $4$ m. Cabe?`, r`Simultaneidade.`, [r`Para a garagem, o carro tem $3$ m: cabe. Para o carro, a garagem tem $2{,}4$ m: não cabe.`, r`Os dois estão certos: "fechar as portas ao mesmo tempo" não é simultâneo para ambos.`], r`Depende do referencial; a simultaneidade resolve o paradoxo`),
      ex(r`Para $v\ll c$, mostre que $\gamma\approx1+\frac12\frac{v^2}{c^2}$.`, r`Série binomial.`, [r`$(1-x)^{-1/2}\approx1+\frac x2$.`], r`$\gamma\approx1+v^2/(2c^2)$`),
      ex(r`Raio cósmico com $\gamma=10^{10}$ atravessa a Via Láctea ($10^5$ anos-luz). Quanto tempo no referencial dele?`, r`$\frac{10^5\text{ anos}}{\gamma}$.`, [r`$10^{-5}$ ano.`], r`$\approx5$ minutos`),
    ],
  ],
  moreTopics: [],
};

export const f4Lorentz: Lesson = {
  slug: "transformacao-de-lorentz",
  title: "Transformação de Lorentz",
  summary: "Transformação de Lorentz, relatividade da simultaneidade, composição de velocidades e intervalo invariante.",
  goals: [
    "Aplicar a transformação de Lorentz a eventos",
    "Compor velocidades relativisticamente",
    "Usar o intervalo de espaço-tempo invariante",
  ],
  sections: [
    {
      id: "por-que-lorentz",
      title: "De Galileu a Lorentz: por que o tempo entra na conta",
      blocks: [
        {
          type: "text",
          text: r`Na aula anterior vimos os efeitos globais (dilatação do tempo e contração do comprimento). Mas como traduzir as **coordenadas exatas** $(x, y, z, t)$ de um evento no referencial $S$ para as coordenadas $(x', y', z', t')$ em outro referencial $S'$ que se move com velocidade constante $v$ ao longo do eixo $x$?`,
        },
        {
          type: "compare",
          title: "Transformação de Galileu vs. Transformação de Lorentz",
          left: {
            label: "Galileu (baixas velocidades, v ≪ c)",
            tone: "neutral",
            items: [
              r`$x' = x - vt$`,
              r`$t' = t$ (tempo absoluto e igual para todos)`,
              r`Velocidades se somam direto: $u = u' + v$`,
              r`Viola o 2º postulado (daria $c + v$ para a luz)`,
            ],
          },
          right: {
            label: "Lorentz (vale para qualquer v < c)",
            tone: "good",
            items: [
              r`$x' = \gamma(x - vt)$ (inclui a contração)`,
              r`$t' = \gamma\left(t - \dfrac{vx}{c^2}\right)$ (tempo depende da posição $x$!)`,
              r`Velocidades nunca passam de $c$`,
              r`Quando $v \ll c$, $\gamma \to 1$ e $vx/c^2 \to 0$, recuperando Galileu`,
            ],
          },
        },
        {
          type: "intuition",
          title: "O segredo está no termo vx/c²",
          text: r`Olhe para $t' = \gamma(t - vx/c^2)$. O termo $-vx/c^2$ significa que **relógios sincronizados em $S$ ficam dessincronizados em $S'$** dependendo de onde estão no eixo $x$. É exatamente esse termo que explica a relatividade da simultaneidade: dois eventos com o mesmo $t$ ($\Delta t = 0$), mas separados por $\Delta x \ne 0$, têm $\Delta t' = -\gamma v\Delta x/c^2 \ne 0$.`,
        },
      ],
    },
    {
      id: "lorentz",
      title: "Transformação de Lorentz",
      blocks: [
        {
          type: "formula",
          title: "Transformação de Lorentz (movimento ao longo de x)",
          text: r`$$\text{Direta }(S \to S'):\quad x' = \gamma(x - vt), \qquad t' = \gamma\left(t - \frac{vx}{c^2}\right), \qquad y' = y, \quad z' = z$$
$$\text{Inversa }(S' \to S):\quad x = \gamma(x' + vt'), \qquad t = \gamma\left(t' + \frac{vx'}{c^2}\right), \qquad y = y', \quad z = z'$$
Para diferenças entre dois eventos ($\Delta x = x_2 - x_1$, $\Delta t = t_2 - t_1$), basta substituir $x, t$ por $\Delta x, \Delta t$.`,
        },
        {
          type: "text",
          text: r`Repare na simetria: se $S'$ anda a $+v$ em relação a $S$, então $S$ anda a $-v$ em relação a $S'$. Por isso a transformação inversa é idêntica à direta, apenas trocando $v$ por $-v$ (e trocando as linhas).`,
        },
        {
          type: "formula",
          title: "Composição relativística de velocidades",
          text: r`Se um objeto tem velocidade $u$ em $S$ (ou $u'$ em $S'$) ao longo do eixo $x$, onde $S'$ se move com velocidade $v$ em relação a $S$:
$$u' = \frac{u - v}{1 - uv/c^2}, \qquad u = \frac{u' + v}{1 + u'v/c^2}$$
Se o objeto se mover perpendicularmente (em $y'$ com $u'_x = 0$), a velocidade vista de $S$ diminui por causa da dilatação do tempo: $u_y = \dfrac{u'_y}{\gamma(1 + u'_x v/c^2)}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Composição de velocidades",
          open: true,
          statement: r`Uma nave viaja a $0{,}8c$ em relação à Terra e dispara um projétil para a frente a $0{,}5c$ em relação à própria nave. Qual é a velocidade do projétil medida na Terra?`,
          understand: r`Chamemos a Terra de referencial $S$ e a nave de $S'$ (movendo-se a $v = 0{,}8c$). A velocidade dada do projétil é medida *em relação à nave*, logo $u' = 0{,}5c$. Queremos a velocidade $u$ medida na Terra.`,
          steps: [
            r`**Escolha a fórmula de $S'$ para $S$:** usamos a soma relativística
$$u = \frac{u' + v}{1 + u'v/c^2}.$$`,
            r`**Substitua $u' = 0{,}5c$ e $v = 0{,}8c$:** no numerador temos a soma usual, e no denominador aparece o fator corretivo que impede $u$ de passar de $c$:
$$u = \frac{0{,}5c + 0{,}8c}{1 + (0{,}5c)(0{,}8c)/c^2} = \frac{1{,}3c}{1 + 0{,}40} = \frac{1{,}3}{1{,}4}c.$$`,
            r`**Calcule o valor final:** $\dfrac{1{,}3}{1{,}4} = \dfrac{13}{14} \approx 0{,}929$.`,
          ],
          answer: r`$u = \dfrac{13}{14}c \approx 0{,}929c$ (bem abaixo de $1{,}3c$!)`,
          pitfalls: [
            r`Trocar o sinal quando os movimentos são opostos: se o projétil for disparado **para trás**, $u' = -0{,}5c$, e tanto o numerador quanto o denominador levam esse sinal negativo.`,
          ],
        },
        {
          type: "formula",
          title: "Intervalo de espaço-tempo invariante",
          text: r`$$s^2 = (c\,\Delta t)^2 - (\Delta x)^2 - (\Delta y)^2 - (\Delta z)^2$$
Embora $\Delta t$ e $\Delta x$ mudem de um referencial para outro, a combinação $s^2$ tem **exatamente o mesmo valor** em todos os referenciais inerciais.`,
        },
        {
          type: "list",
          items: [
            r`**$s^2 > 0$ (intervalo tipo tempo):** $|c\,\Delta t| > |\Delta x|$. Um sinal mais lento que a luz consegue ir de um evento ao outro, então **pode haver relação de causa e efeito** e a ordem temporal nunca se inverte. Existe um referencial em que os eventos ocorrem no mesmo lugar, medindo o tempo próprio $\Delta\tau = s/c$.`,
            r`**$s^2 = 0$ (intervalo tipo luz):** $|c\,\Delta t| = |\Delta x|$. Apenas um raio de luz (ou algo a $c$) liga os dois eventos.`,
            r`**$s^2 < 0$ (intervalo tipo espaço):** $|c\,\Delta t| < |\Delta x|$. Nem a luz chega a tempo de ligar os eventos, logo **não pode haver causalidade** entre eles (e a ordem temporal pode até se inverter em outro referencial!).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Simultaneidade com Lorentz e causalidade",
          open: true,
          statement: r`No referencial do solo ($S$), dois raios caem simultaneamente separados por $\Delta x = 600\text{ m}$. Qual é a diferença de tempo $\Delta t'$ entre os dois raios para uma nave que passa a $v = 0{,}8c$ no sentido de $x$ positivo?`,
          understand: r`"Simultaneamente no solo" significa $\Delta t = 0$ em $S$. Queremos $\Delta t'$ em $S'$, então aplicamos diretamente a transformação de Lorentz para intervalos temporais.`,
          steps: [
            r`**Calcule $\gamma$:** para $v = 0{,}8c$, temos $\gamma = \dfrac{1}{\sqrt{1 - 0{,}8^2}} = \dfrac{1}{0{,}6} = \dfrac{5}{3}$.`,
            r`**Aplique a fórmula de $\Delta t'$:**
$$\Delta t' = \gamma\left(\Delta t - \frac{v\,\Delta x}{c^2}\right) = \frac{5}{3}\left(0 - \frac{0{,}8c \cdot 600}{c^2}\right) = -\frac{5}{3} \cdot \frac{480}{3{,}00 \times 10^8}.$$`,
            r`**Simplifique as contas:** $\dfrac{480}{3{,}00 \times 10^8} = 1{,}6 \times 10^{-6}\text{ s}$, e multiplicando por $\dfrac{5}{3}$:
$$\Delta t' = -\frac{8{,}0}{3} \times 10^{-6}\text{ s} \approx -2{,}67\,\mu\text{s}.$$`,
          ],
          answer: r`$|\Delta t'| \approx 2{,}67\,\mu\text{s}$ (o sinal negativo indica que o evento em $x$ maior ocorre *antes* no referencial $S'$)`,
          takeaway: r`Como $\Delta t = 0$ e $\Delta x = 600\text{ m}$, o intervalo é $s^2 = 0 - 600^2 < 0$ (tipo espaço): um raio não causou o outro.`,
        },
        {
          type: "warning",
          text: r`Cuidado com os sinais em $v$, $u$ e $u'$: defina primeiro qual é o sentido positivo do eixo $x$. Se dois objetos vêm um de encontro ao outro (sentidos opostos), um tem velocidade $+v_1$ e o outro $-v_2$ em relação à Terra!`,
        },
        {
          type: "checkpoint",
          question: r`Duas naves partem da Terra em sentidos opostos, cada uma a $0{,}5c$ em relação à Terra. Qual é a velocidade de uma nave medida pela outra?`,
          options: [
            {
              label: r`$1{,}0c$, pois $0{,}5c + 0{,}5c = c$`,
              feedback: r`Na soma de Galileu daria $c$, mas na relatividade precisamos dividir por $1 + u'v/c^2$.`,
            },
            {
              label: r`$0{,}8c$, usando a composição relativística`,
              correct: true,
              feedback: r`Isso mesmo! Colocando a nave $S'$ indo para a esquerda ($v = -0{,}5c$) e a outra indo para a direita em $S$ ($u = +0{,}5c$), temos $u' = \dfrac{0{,}5c - (-0{,}5c)}{1 - (0{,}5)(-0{,}5)} = \dfrac{1{,}0c}{1{,}25} = 0{,}8c$.`,
            },
            {
              label: r`$0{,}625c$, multiplicando $0{,}5c$ por $\gamma$`,
              feedback: r`Velocidades não se transformam multiplicando direto por $\gamma$; use $u' = (u - v)/(1 - uv/c^2)$.`,
            },
          ],
        },
        {
          type: "checkpoint",
          question: r`Um evento $A$ ocorre em $(x=0, t=0)$ e um evento $B$ ocorre $3\text{ anos}$ depois a $4\text{ anos-luz}$ de distância. O evento $A$ pode ser a causa do evento $B$?`,
          options: [
            {
              label: r`Sim, porque $B$ ocorreu depois de $A$ ($t_B > t_A$)`,
              feedback: r`Acontecer depois em um referencial não basta! Se a distância for maior que $c\,\Delta t$, nem a luz consegue viajar de $A$ até $B$ a tempo.`,
            },
            {
              label: r`Não, porque $s^2 = (3)^2 - (4)^2 = -7 < 0$ (tipo espaço)`,
              correct: true,
              feedback: r`Perfeito! A distância ($4\text{ anos-luz}$) é maior que o máximo que a luz percorreria em $3\text{ anos}$ ($3\text{ anos-luz}$). O intervalo é tipo espaço ($s^2 < 0$), logo não há conexão causal possível.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Duas naves se aproximam, cada uma a $0{,}5c$ em relação à Terra. Velocidade de uma em relação à outra?`, r`$\frac{0{,}5+0{,}5}{1+0{,}25}$.`, [r`$\frac{1}{1{,}25}$.`], r`$0{,}8c$`),
      ex(r`Composição de $c$ com qualquer $v$.`, r`$\frac{c+v}{1+v/c}$.`, [r`$c$.`], r`$c$`),
      ex(r`Para $v\ll c$, a transformação de Lorentz vira o quê?`, r`$\gamma\to1$, $\frac{vx}{c^2}\to0$.`, [r`$x'=x-vt$, $t'=t$.`], r`A transformação de Galileu`),
      ex(r`Intervalo entre eventos com $\Delta t=5$ s e $\Delta x=3c\cdot$s (unidades com $c=1$).`, r`$25-9$.`, [r`$16$.`], r`$s^2=16$ (tipo tempo)`),
      ex(r`As coordenadas perpendiculares ao movimento mudam?`, r`$y'=y$.`, [r`Não.`], r`Não`),
    ],
    [
      ex(r`Evento em $x=100$ m, $t=0$ no solo. Em $S'$ a $0{,}6c$, quando ocorre?`, r`$t'=\gamma(t-vx/c^2)$.`, [r`$1{,}25\cdot\left(-\frac{0{,}6\cdot100}{3\times10^8}\right)$.`], r`$t'=-2{,}5\times10^{-7}$ s`),
      ex(r`Dois eventos simultâneos no solo separados por $600$ m. Diferença de tempo para uma nave a $0{,}8c$?`, r`$\gamma\frac{v\Delta x}{c^2}$.`, [r`$\frac{v\Delta x}{c^2}=\frac{0{,}8c\cdot600}{c^2}=\frac{480}{3\times10^8}=1{,}6\times10^{-6}$ s.`, r`$\Delta t'=\gamma\cdot1{,}6\times10^{-6}=1{,}67\cdot1{,}6\times10^{-6}$.`], r`$\approx2{,}7\,\mu$s`),
      ex(r`Elétron a $0{,}9c$ visto de um próton que vem em sentido oposto a $0{,}9c$.`, r`$\frac{1{,}8}{1+0{,}81}$.`, [r`$\frac{1{,}8}{1{,}81}$.`], r`$\approx0{,}9945c$`),
      ex(r`Evento A em $(0,0)$ e B em $\Delta x=4$ anos-luz, $\Delta t=3$ anos. Pode A causar B?`, r`Intervalo.`, [r`$9-16<0$: tipo espaço.`], r`Não: nem a luz chega a tempo`),
      ex(r`No caso anterior, há um referencial em que A e B são simultâneos? Com que velocidade?`, r`$t'=0$: $\Delta t=\frac{v\Delta x}{c^2}$.`, [r`$v=\frac{3}{4}c$.`], r`Sim, a $0{,}75c$`),
    ],
    [
      ex(r`Nave a $0{,}6c$ emite um pulso para trás. Velocidade do pulso na Terra?`, r`Luz.`, [r`$c$.`], r`$c$`),
      ex(r`Objeto se move a $u'_y=0{,}5c$ (perpendicular) numa nave a $0{,}6c$ em $x$. Velocidade em $y$ medida da Terra?`, r`$u_y=\frac{u'_y}{\gamma(1+u'_xv/c^2)}$ com $u'_x=0$.`, [r`$\frac{0{,}5}{1{,}25}$.`], r`$0{,}4c$`),
      ex(r`Mostre que $s^2$ é invariante usando a transformação de Lorentz.`, r`Calcule $(c\Delta t')^2-(\Delta x')^2$.`, [r`$\gamma^2[(c\Delta t-\beta\Delta x)^2-(\Delta x-\beta c\Delta t)^2]=\gamma^2(1-\beta^2)[(c\Delta t)^2-\Delta x^2]$.`], r`É igual a $(c\Delta t)^2-\Delta x^2$`),
      ex(r`Tempo próprio entre dois eventos com $\Delta t=10$ s e $\Delta x=6c\cdot$s.`, r`$\Delta\tau=\frac sc$.`, [r`$\sqrt{100-36}$.`], r`$8$ s`),
      ex(r`Parâmetro de velocidade (rapidez): $\tanh\phi=v/c$. Mostre que rapidezes se somam.`, r`$\tanh(a+b)$.`, [r`$\tanh(\phi_1+\phi_2)=\frac{\tanh\phi_1+\tanh\phi_2}{1+\tanh\phi_1\tanh\phi_2}$: é a composição de velocidades.`], r`$\phi=\phi_1+\phi_2$`),
    ],
    [
      ex(r`Deduza a dilatação do tempo a partir da transformação de Lorentz.`, r`Relógio parado em $S'$: $\Delta x'=0$.`, [r`Use a inversa: $\Delta t=\gamma\left(\Delta t'+\frac{v\Delta x'}{c^2}\right)=\gamma\Delta t'$.`], r`$\Delta t=\gamma\Delta t_0$`),
      ex(r`Deduza a contração a partir da transformação.`, r`Barra parada em $S'$; meça as pontas ao mesmo tempo em $S$.`, [r`$\Delta x'=\gamma(\Delta x-v\cdot0)$.`], r`$\Delta x=\Delta x'/\gamma$`),
      ex(r`Experimento de Fizeau: luz na água em movimento. Velocidade da luz para a água a $v$ ($n$ é o índice).`, r`Componha $c/n$ com $v$.`, [r`$\frac{c/n+v}{1+v/(nc)}\approx\frac cn+v\left(1-\frac1{n^2}\right)$.`], r`$\approx\frac cn+v\left(1-\frac1{n^2}\right)$ (coeficiente de arrasto de Fresnel)`),
      ex(r`Duas naves partem da Terra em sentidos opostos a $0{,}9c$. Uma delas vê a outra a que velocidade?`, r`Composição.`, [r`$\frac{1{,}8}{1{,}81}$.`], r`$\approx0{,}9945c$`),
      ex(r`Em que condição a ordem temporal de dois eventos pode se inverter entre referenciais?`, r`Intervalo.`, [r`Só se forem separados de forma tipo espaço ($|\Delta x|>c|\Delta t|$).`], r`Só para eventos sem possível relação causal`),
    ],
  ],
  moreTopics: [],
};

export const f4DopplerRelativistico: Lesson = {
  slug: "efeito-doppler-relativistico",
  title: "Efeito Doppler Relativístico",
  summary: "Doppler da luz, desvio para o vermelho, expansão do universo e Doppler transversal.",
  goals: [
    "Aplicar a fórmula do Doppler relativístico",
    "Calcular velocidades a partir do desvio espectral",
    "Entender o Doppler transversal",
  ],
  sections: [
    {
      id: "doppler-classico-vs-luz",
      title: "Por que a luz não precisa de meio (e o que muda no Doppler)",
      blocks: [
        {
          type: "text",
          text: r`Você já ouviu a sirene de uma ambulância ficar mais aguda quando se aproxima e mais grave quando se afasta: esse é o **Efeito Doppler**. Com ondas sonoras, há duas velocidades diferentes na história — a da fonte e a do ouvinte em relação ao **ar** — porque o som precisa de um meio material para viajar.`,
        },
        {
          type: "compare",
          title: "Doppler do som vs. Doppler relativístico da luz",
          left: {
            label: "Som (Doppler clássico)",
            tone: "neutral",
            items: [
              r`Propaga-se em um meio (ar, água).`,
              r`Importa separadamente quem se move em relação ao meio (fonte ou observador).`,
              r`Não há dilatação do tempo envolvida de forma apreciável.`,
              r`Se o movimento for perpendicular à linha de visada, não há desvio.`,
            ],
          },
          right: {
            label: "Luz no vácuo (Doppler relativístico)",
            tone: "good",
            items: [
              r`Não existe éter ou meio: só importa a **velocidade relativa** $v$ entre fonte e observador.`,
              r`A luz sempre viaja a $c$ para ambos (2º postulado).`,
              r`O relógio da fonte em movimento bate mais devagar (dilatação do tempo $\gamma$).`,
              r`Mesmo perpendicular à linha de visada existe desvio (**Doppler transversal**).`,
            ],
          },
        },
      ],
    },
    {
      id: "doppler",
      title: "Doppler da luz",
      blocks: [
        {
          type: "formula",
          title: "Doppler relativístico longitudinal",
          text: r`$$\text{Afastando:}\quad f = f_0\sqrt{\frac{1 - \beta}{1 + \beta}}, \qquad \lambda = \lambda_0\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad \left(\beta = \frac{v}{c}\right)$$
$$\text{Aproximando:}\quad f = f_0\sqrt{\frac{1 + \beta}{1 - \beta}}, \qquad \lambda = \lambda_0\sqrt{\frac{1 - \beta}{1 + \beta}}$$
Aqui, $f_0$ e $\lambda_0$ são a frequência e o comprimento de onda medidos no referencial em repouso da fonte (próprios), e $f, \lambda$ são os medidos pelo observador. O **parâmetro de desvio espectral** (redshift) é definido por:
$$z = \frac{\lambda - \lambda_0}{\lambda_0} = \frac{\Delta\lambda}{\lambda_0} \implies 1 + z = \frac{\lambda}{\lambda_0}.$$`,
        },
        {
          type: "intuition",
          title: "Macete para nunca errar os sinais + e - na raiz",
          text: r`Não decore duas fórmulas! Pense fisicamente: quando a fonte **se afasta**, as cristas da onda se esticam — então o comprimento de onda $\lambda$ **aumenta** ($\sqrt{(1+\beta)/(1-\beta)} > 1$) e a frequência $f$ **diminui** ($\sqrt{(1-\beta)/(1+\beta)} < 1$). Quando **se aproxima**, acontece exatamente o contrário: $\lambda$ diminui (desvio para o azul) e $f$ aumenta.`,
        },
        {
          type: "text",
          text: r`Em astronomia, quando uma galáxia se afasta, todas as suas linhas espectrais se deslocam para comprimentos de onda maiores: é o **desvio para o vermelho** (*redshift*, $z > 0$). Quando se aproxima, temos **desvio para o azul** (*blueshift*). Observando galáxias distantes, Edwin Hubble descobriu em 1929 que quase todas se afastam com velocidade proporcional à distância — evidência direta da expansão do universo (**Lei de Hubble**):
$$v = H_0 d$$
onde $H_0 \approx 70\text{ km/s/Mpc}$ é a constante de Hubble.`,
        },
        {
          type: "formula",
          title: "Aproximação para v ≪ c e Doppler transversal",
          text: r`$$\text{Para } v \ll c\ (\beta \ll 1):\quad \frac{\Delta f}{f_0} \approx \pm\beta, \qquad z = \frac{\Delta\lambda}{\lambda_0} \approx \beta = \frac{v}{c}$$
$$\text{Doppler transversal }(\theta = 90^\circ):\quad f = \frac{f_0}{\gamma} = f_0\sqrt{1 - \beta^2}$$`,
        },
        {
          type: "text",
          text: r`O **Doppler transversal** acontece quando o movimento da fonte é perpendicular à linha que a liga ao observador (ou seja, no instante em que ela nem se aproxima nem se afasta). Na física clássica não haveria nenhum desvio nesse instante; na relatividade, o relógio da fonte atrasa por um fator $\gamma$, então cada período dura $T = \gamma T_0$ e você mede frequência menor ($f = f_0/\gamma$, leve desvio para o vermelho).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Desvio espectral de uma galáxia rápida",
          open: true,
          statement: r`Uma galáxia se afasta da Terra a $v = 0{,}1c$. Onde aparece no espectro observado a linha do hidrogênio que em laboratório tem $\lambda_0 = 656{,}3\text{ nm}$?`,
          understand: r`Como a galáxia se afasta, $\lambda$ deve ficar **maior** que $\lambda_0$ (desvio para o vermelho). Como $\beta = 0{,}1$ já é $10\%$ da velocidade da luz, vamos usar a fórmula relativística exata para $\lambda$ (e comparar com a aproximação $v \ll c$).`,
          steps: [
            r`**Monte a fórmula de afastamento para $\lambda$:** como $\lambda$ cresce ao se afastar, o sinal $+$ fica no numerador:
$$\lambda = \lambda_0\sqrt{\frac{1 + \beta}{1 - \beta}}.$$`,
            r`**Substitua $\beta = 0{,}1$ e $\lambda_0 = 656{,}3\text{ nm}$:**
$$\lambda = 656{,}3\sqrt{\frac{1 + 0{,}1}{1 - 0{,}1}} = 656{,}3\sqrt{\frac{1{,}1}{0{,}9}} = 656{,}3\sqrt{1{,}222\dots}.$$`,
            r`**Calcule a raiz e finalize:** $\sqrt{1{,}2222} \approx 1{,}1055$, logo
$$\lambda \approx 656{,}3 \times 1{,}1055 \approx 725{,}6\text{ nm}.$$`,
          ],
          answer: r`$\lambda \approx 725{,}6\text{ nm}$ (já na borda do infravermelho próximo; a aproximação linear daria $656{,}3 \times 1{,}1 = 721{,}9\text{ nm}$)`,
          pitfalls: [
            r`Usar a fórmula de frequência no lugar da de comprimento de onda e acabar diminuindo $\lambda$ ao se afastar. Sempre confira no final: afastou $\implies \lambda > \lambda_0$ e $f < f_0$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando a velocidade a partir do redshift z",
          open: true,
          statement: r`Um quasar apresenta uma linha espectral com desvio para o vermelho $z = 2{,}0$. Qual é sua velocidade de afastamento segundo a fórmula da relatividade especial?`,
          understand: r`Aqui $z = 2{,}0$ é grande (muito maior que $1$), então a aproximação $z \approx \beta$ daria o absurdo $\beta = 2$ ($v = 2c$!). Precisamos obrigatoriamente usar a relação exata $1 + z = \lambda/\lambda_0 = \sqrt{(1+\beta)/(1-\beta)}$.`,
          steps: [
            r`**Relacione $z$ com $\beta$:** usando $1 + z = \dfrac{\lambda}{\lambda_0}$ na fórmula de afastamento:
$$1 + z = \sqrt{\frac{1 + \beta}{1 - \beta}}.$$`,
            r`**Substitua $z = 2{,}0$ e eleve os dois lados ao quadrado:**
$$1 + 2{,}0 = 3 = \sqrt{\frac{1 + \beta}{1 - \beta}} \implies 9 = \frac{1 + \beta}{1 - \beta}.$$`,
            r`**Isole $\beta$:** multiplicando por $(1 - \beta)$:
$$9(1 - \beta) = 1 + \beta \implies 9 - 9\beta = 1 + \beta \implies 8 = 10\beta \implies \beta = 0{,}8.$$`,
          ],
          answer: r`$v = 0{,}8c$ (em cosmologia, grandes $z$ são interpretados como estiramento do próprio espaço pela expansão)`,
          takeaway: r`Se $z \ge 0{,}1$, abandone a aproximação $z \approx v/c$ e use $1+z = \sqrt{(1+\beta)/(1-\beta)}$.`,
        },
        {
          type: "warning",
          text: r`Em problemas de **radar** (onda vai até um carro ou nave e volta refletida), o deslocamento Doppler acontece **duas vezes** (na ida e na volta). Para $v \ll c$, o desvio total de frequência dobra: $\Delta f \approx 2f_0\beta$.`,
        },
        {
          type: "checkpoint",
          question: r`Uma fonte luminosa se aproxima da Terra a $0{,}6c$ emitindo luz de frequência própria $f_0$. Qual frequência $f$ o observador na Terra mede?`,
          options: [
            {
              label: r`$0{,}5 f_0$`,
              feedback: r`$0{,}5 f_0$ seria se a fonte estivesse se **afastando**! Ao se aproximar, a frequência observada aumenta.`,
            },
            {
              label: r`$2 f_0$`,
              correct: true,
              feedback: r`Exato! Aproximando a $\beta = 0{,}6$: $f = f_0\sqrt{\dfrac{1+0{,}6}{1-0{,}6}} = f_0\sqrt{\dfrac{1{,}6}{0{,}4}} = f_0\sqrt{4} = 2f_0$.`,
            },
            {
              label: r`$1{,}6 f_0$`,
              feedback: r`Você usou a aproximação linear $1 + \beta$, que só vale para $\beta \ll 1$. Para $0{,}6c$, precisa da raiz relativística completa.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fonte se afasta: a luz fica mais vermelha ou mais azul?`, r`$\lambda$ aumenta.`, [r`Vermelha.`], r`Mais vermelha`),
      ex(r`Estrela se afasta a $30$ km/s. Desvio relativo $z$?`, r`$z\approx v/c$.`, [r`$10^{-4}$.`], r`$10^{-4}$`),
      ex(r`O Doppler da luz depende de quem se move (fonte ou observador)?`, r`Sem meio.`, [r`Só da velocidade relativa.`], r`Não, só da velocidade relativa`),
      ex(r`O que diz a lei de Hubble?`, r`Velocidade e distância.`, [r`Galáxias se afastam com velocidade proporcional à distância.`], r`$v=H_0d$`),
      ex(r`Linha de $500$ nm medida a $505$ nm. Velocidade ($v\ll c$)?`, r`$z=0{,}01$.`, [r`$0{,}01c$.`], r`$3000$ km/s, afastando`),
    ],
    [
      ex(r`Fonte se aproxima a $0{,}6c$ emitindo $f_0$. Frequência observada?`, r`$\sqrt{\frac{1+\beta}{1-\beta}}$.`, [r`$\sqrt{\frac{1{,}6}{0{,}4}}=2$.`], r`$2f_0$`),
      ex(r`E se afastando a $0{,}6c$?`, r`Inverso.`, [r`$\frac12$.`], r`$f_0/2$`),
      ex(r`Quasar com $z=2$. Velocidade (fórmula especial)?`, r`$1+z=\sqrt{\frac{1+\beta}{1-\beta}}$.`, [r`$9=\frac{1+\beta}{1-\beta}$: $\beta=0{,}8$.`], r`$0{,}8c$ (na cosmologia, interpreta-se como expansão do espaço)`),
      ex(r`Com $H_0=70$ km/s/Mpc, distância de uma galáxia a $7000$ km/s.`, r`$d=v/H_0$.`, [r`$100$.`], r`$100$ Mpc`),
      ex(r`Doppler transversal para $v=0{,}6c$.`, r`$f_0/\gamma$.`, [r`$0{,}8f_0$.`], r`$0{,}8f_0$`),
    ],
    [
      ex(r`Mostre que, para $\beta\ll1$, $f\approx f_0(1-\beta)$ (afastando).`, r`Expanda.`, [r`$\sqrt{\frac{1-\beta}{1+\beta}}\approx(1-\frac\beta2)(1-\frac\beta2)$.`], r`$f\approx f_0(1-\beta)$, igual ao clássico`),
      ex(r`Radar mede um carro a $30$ m/s com $10$ GHz. Diferença de frequência do eco (aproximando)?`, r`$\Delta f\approx2f\beta$.`, [r`$2\cdot10^{10}\cdot10^{-7}$.`], r`$2$ kHz`),
      ex(r`Idade aproximada do universo como $1/H_0$ ($H_0=70$ km/s/Mpc, $1$ Mpc $=3{,}09\times10^{19}$ km).`, r`$\frac{3{,}09\times10^{19}}{70}$ s.`, [r`$4{,}4\times10^{17}$ s.`], r`$\approx14$ bilhões de anos`),
      ex(r`Um astronauta a $0{,}8c$ se afastando manda sinais a cada $1$ s (tempo dele). A cada quanto tempo a Terra recebe?`, r`$T=T_0\sqrt{\frac{1+\beta}{1-\beta}}$.`, [r`$\sqrt{\frac{1{,}8}{0{,}2}}=3$.`], r`A cada $3$ s`),
      ex(r`E na volta, aproximando a $0{,}8c$?`, r`Fator inverso.`, [r`$\frac13$.`], r`A cada $\frac13$ s`),
    ],
    [
      ex(r`Gêmeos com sinais: viajante a $0{,}8c$ vai $3$ anos (tempo dele) e volta $3$ anos, mandando um sinal por ano. Quantos sinais a Terra recebe e em quanto tempo?`, r`Ida: a cada $3$ anos; volta: a cada $\frac13$.`, [r`Ida: $3$ sinais em $9$ anos; volta: $3$ sinais em $1$ ano.`], r`$6$ sinais em $10$ anos da Terra`),
      ex(r`Deduza a fórmula do Doppler relativístico combinando o Doppler clássico (fonte se afastando) com a dilatação do tempo.`, r`$f=\frac{f_{fonte}}{1+\beta}$ com $f_{fonte}=\frac{f_0}{\gamma}$.`, [r`$\frac{f_0\sqrt{1-\beta^2}}{1+\beta}=f_0\sqrt{\frac{1-\beta}{1+\beta}}$.`], r`$f=f_0\sqrt{(1-\beta)/(1+\beta)}$`),
      ex(r`Por que a radiação cósmica de fundo parece um pouco mais quente na direção em que a Terra se move?`, r`Doppler.`, [r`Movendo-se em direção a uma parte do céu, os fótons chegam com frequência maior (desvio para o azul).`], r`Doppler: azulamento na direção do movimento ($\sim370$ km/s)`),
      ex(r`Desvio gravitacional: luz saindo da superfície do Sol tem $\frac{\Delta\lambda}\lambda\approx\frac{GM}{Rc^2}$. Calcule ($GM=1{,}33\times10^{20}$, $R=7\times10^8$ m).`, r`Substitua.`, [r`$\frac{1{,}33\times10^{20}}{7\times10^8\cdot9\times10^{16}}$.`], r`$\approx2{,}1\times10^{-6}$`),
      ex(r`Binária espectroscópica: linha oscila entre $656{,}25$ e $656{,}35$ nm com período de $10$ dias. Velocidade orbital (projetada)?`, r`$\Delta\lambda/2$ em relação ao centro.`, [r`$\frac{0{,}05}{656{,}3}c$.`], r`$\approx23$ km/s`),
    ],
  ],
  moreTopics: [],
};

export const f4MomentoEnergiaRel: Lesson = {
  slug: "momento-e-energia-relativisticos",
  title: "Momento e Energia Relativísticos",
  summary: "Momento relativístico, energia de repouso, energia cinética relativística, relação energia-momento e conversão massa-energia.",
  goals: [
    "Calcular momento e energia relativísticos",
    "Usar a relação energia-momento",
    "Aplicar a conversão massa-energia a reações",
  ],
  sections: [
    {
      id: "por-que-energia-relativistica",
      title: "Por que nada com massa chega à velocidade da luz",
      blocks: [
        {
          type: "text",
          text: r`Na mecânica newtoniana, se você aplicar uma força constante por tempo suficiente, a velocidade $v$ cresce sem parar e poderia até ultrapassar $c$. Na relatividade, isso é impossível: à medida que uma partícula de massa $m > 0$ se aproxima de $c$, fica cada vez mais difícil acelerá-la porque o fator $\gamma = 1/\sqrt{1-v^2/c^2}$ dispara para o infinito. Toda a energia que você fornece passa a aumentar $\gamma$ quase sem aumentar $v$.`,
        },
        {
          type: "intuition",
          title: "De onde vem E = mc²?",
          text: r`A energia total de uma partícula livre tem duas partes: uma ligada ao movimento (energia cinética $K$) e outra que **não zera mesmo quando ela está parada** ($v = 0 \implies \gamma = 1$). Essa energia guardada na própria existência da massa é a **energia de repouso** $E_0 = mc^2$.`,
        },
      ],
    },
    {
      id: "energia",
      title: "Energia e momento",
      blocks: [
        {
          type: "formula",
          title: "Momento, energia total e energia cinética relativísticos",
          text: r`$$\vec p = \gamma m\vec v, \qquad E_0 = mc^2, \qquad E = \gamma mc^2 = E_0 + K, \qquad K = (\gamma - 1)mc^2$$
Note que **não** usamos "massa relativística" variável: $m$ é sempre a **massa de repouso** invariante da partícula. Quando $v \ll c$, expandindo $\gamma \approx 1 + \frac{v^2}{2c^2}$, recuperamos a fórmula clássica $K \approx \frac{1}{2}mv^2$ e $\vec p \approx m\vec v$.`,
        },
        {
          type: "formula",
          title: "Relação energia-momento e unidades de física de partículas",
          text: r`$$E^2 = (pc)^2 + (mc^2)^2$$
- **Para partículas sem massa ($m = 0$, como fótons):** a fórmula se reduz a $E = pc$.
- **Relação útil com a velocidade:** dividindo $pc = \gamma mvc$ por $E = \gamma mc^2$, obtemos $\dfrac{pc}{E} = \dfrac{v}{c} = \beta$.
- **Unidades práticas (em MeV):** elétron $m_e c^2 = 0{,}511\text{ MeV}$; próton $m_p c^2 \approx 938\text{ MeV}$; unidade de massa atômica $1\text{ u}\cdot c^2 = 931{,}5\text{ MeV}$.`,
        },
        {
          type: "intuition",
          title: "O triângulo pitagórico da relatividade",
          text: r`Olhe para $E^2 = (pc)^2 + (mc^2)^2$: é exatamente o Teorema de Pitágoras! A hipotenusa é a energia total $E$, e os dois catetos são $pc$ (parcela do movimento) e $mc^2$ (parcela da massa). Se a partícula está parada ($p = 0$), sobra $E = mc^2$. Se não tem massa ($m = 0$), sobra $E = pc$.`,
        },
        {
          type: "text",
          text: r`Como massa é uma forma concentrada de energia, em reações nucleares e de partículas a **massa total não se conserva separadamente** — o que se conserva é a energia total (incluindo $mc^2$). A energia liberada ou absorvida ($Q$) numa reação vem da variação de massa $\Delta m = m_{\text{inicial}} - m_{\text{final}}$:
$$Q = \Delta m\,c^2.$$
Se os produtos têm menos massa que os reagentes ($\Delta m > 0$), a reação libera energia ($Q > 0$, exotérmica), que aparece como energia cinética dos produtos ou radiação.`,
        },
        {
          type: "recipe",
          title: "Qual fórmula escolher na hora do exercício?",
          steps: [
            r`**Deu $K$ e pediu $\gamma$ ou $v$?** Use $K = (\gamma - 1)mc^2 \implies \gamma = 1 + \dfrac{K}{mc^2}$, e depois $\beta = \sqrt{1 - 1/\gamma^2}$.`,
            r`**Deu $E$ e $p$ (sem dar $v$)?** Vá direto ao triângulo $E^2 = (pc)^2 + (mc^2)^2$ — ele evita calcular $\gamma$ e funciona até para $m = 0$!`,
            r`**Deu um potencial acelerador $V$ (ex.: $1\text{ MV}$)?** Lembre que a energia cinética ganha por uma carga $e$ é $K = eV$ (em $1\text{ MV}$, um elétron ganha $K = 1\text{ MeV}$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Velocidade de um elétron de 1 MeV",
          open: true,
          statement: r`Um elétron é acelerado até adquirir energia cinética $K = 1{,}00\text{ MeV}$. Calcule seu fator de Lorentz $\gamma$ e sua velocidade $v$.`,
          understand: r`Trabalhar tudo em $\text{MeV}$ evita converter para Joules e quilogramas. Sabemos a energia de repouso do elétron ($m_e c^2 = 0{,}511\text{ MeV}$) e $K = 1{,}00\text{ MeV}$, então achamos $\gamma$ diretamente por $K = (\gamma - 1)m_e c^2$.`,
          steps: [
            r`**Encontre $\gamma$ a partir de $K$:**
$$\gamma = 1 + \frac{K}{m_e c^2} = 1 + \frac{1{,}00\text{ MeV}}{0{,}511\text{ MeV}} \approx 1 + 1{,}957 = 2{,}96.$$`,
            r`**Inverta a fórmula de $\gamma$ para achar $\beta = v/c$:** como $\gamma = \dfrac{1}{\sqrt{1 - \beta^2}}$, elevando ao quadrado e isolando $\beta^2$:
$$1 - \beta^2 = \frac{1}{\gamma^2} \implies \beta = \sqrt{1 - \frac{1}{\gamma^2}}.$$`,
            r`**Substitua $\gamma \approx 2{,}96$:**
$$\beta = \sqrt{1 - \frac{1}{(2{,}96)^2}} \approx \sqrt{1 - 0{,}114} = \sqrt{0{,}886} \approx 0{,}941.$$`,
          ],
          answer: r`$\gamma \approx 2{,}96$ e $v \approx 0{,}94c$`,
          pitfalls: [
            r`Usar a fórmula clássica $K = \frac{1}{2}mv^2$: com $1\text{ MeV}$, a conta clássica daria $v \approx 1{,}98c$, violando a relatividade! Sempre que $K$ for comparável ou maior que $mc^2$, a partícula é altamente relativística.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando a massa com a relação energia-momento",
          open: true,
          statement: r`Um detector mede uma partícula com energia total $E = 5{,}0\text{ GeV}$ e momento $p = 4{,}0\text{ GeV}/c$. Qual é a energia de repouso (ou massa em $\text{GeV}/c^2$) e a velocidade dessa partícula?`,
          understand: r`Temos $E$ e $p$ (em unidades naturais de $\text{GeV}$ e $\text{GeV}/c$). A relação $E^2 = (pc)^2 + (mc^2)^2$ dá $mc^2$ num passo só, e $\beta = pc/E$ dá a velocidade sem nem precisar achar $\gamma$ antes.`,
          steps: [
            r`**Isole $(mc^2)^2$ na relação energia-momento:**
$$(mc^2)^2 = E^2 - (pc)^2 = (5{,}0\text{ GeV})^2 - (4{,}0\text{ GeV})^2 = 25 - 16 = 9{,}0\text{ GeV}^2.$$`,
            r`**Tire a raiz:** $mc^2 = 3{,}0\text{ GeV}$, logo a massa é $m = 3{,}0\text{ GeV}/c^2$.`,
            r`**Ache a velocidade usando $\beta = \dfrac{pc}{E}$:**
$$\beta = \frac{4{,}0\text{ GeV}}{5{,}0\text{ GeV}} = 0{,}80 \implies v = 0{,}80c.$$`,
          ],
          answer: r`$m = 3{,}0\text{ GeV}/c^2$ e $v = 0{,}80c$`,
          takeaway: r`Repare no triângulo $3\text{-}4\text{-}5$: $mc^2 = 3$, $pc = 4$ e $E = 5$ $\text{GeV}$. E $\gamma = E/(mc^2) = 5/3$, que bate certinho com $v = 0{,}80c$!`,
        },
        {
          type: "warning",
          text: r`Em colisões e decaimentos, **energia total e momento linear conservam-se juntos** — mas a **energia cinética** não se conserva quando há criação/destruição de massa, e **um único fóton no vácuo** nunca pode virar um par elétron-pósitron sozinho (não é possível conservar $E$ e $\vec p$ ao mesmo tempo sem um núcleo próximo para absorver parte do momento).`,
        },
        {
          type: "checkpoint",
          question: r`Um próton ($m_p c^2 = 938\text{ MeV}$) é acelerado até atingir energia cinética igual à sua própria energia de repouso ($K = m_p c^2$). Qual é sua energia total $E$ e seu fator $\gamma$?`,
          options: [
            {
              label: r`$E = 938\text{ MeV}$ e $\gamma = 1$`,
              feedback: r`$\gamma = 1$ significa partícula em repouso ($K = 0$). Como $K = 938\text{ MeV}$, a energia total precisa somar repouso + cinética.`,
            },
            {
              label: r`$E = 1876\text{ MeV}$ e $\gamma = 2$`,
              correct: true,
              feedback: r`Correto! $E = E_0 + K = 938 + 938 = 1876\text{ MeV}$, e como $E = \gamma mc^2$, temos $\gamma = 2$ (o que dá $v = \frac{\sqrt{3}}{2}c \approx 0{,}866c$).`,
            },
            {
              label: r`$E = 1876\text{ MeV}$ e $\gamma = \sqrt{2}$`,
              feedback: r`A energia total $E = 1876\text{ MeV}$ está certa, mas $\gamma = E/E_0 = 1876/938 = 2$, não $\sqrt{2}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Energia de repouso de $1$ g.`, r`$mc^2$.`, [r`$10^{-3}\cdot9\times10^{16}$.`], r`$9\times10^{13}$ J`),
      ex(r`Energia total de um próton com $\gamma=2$.`, r`$\gamma mc^2$.`, [r`$2\cdot938$.`], r`$1876$ MeV`),
      ex(r`Energia cinética desse próton.`, r`$(\gamma-1)mc^2$.`, [r`$938$.`], r`$938$ MeV`),
      ex(r`Momento de um fóton de $3$ eV.`, r`$E/c$.`, [r`$3$ eV/$c$.`], r`$3$ eV/$c$ ($1{,}6\times10^{-27}$ kg·m/s)`),
      ex(r`Por que nenhum corpo com massa chega a $c$?`, r`$\gamma\to\infty$.`, [r`A energia necessária cresce sem limite.`], r`Precisaria de energia infinita`),
    ],
    [
      ex(r`Momento de um elétron a $0{,}8c$ em MeV/$c$.`, r`$\gamma m v$, $\gamma=\frac53$.`, [r`$\frac53\cdot0{,}511\cdot0{,}8$.`], r`$\approx0{,}68$ MeV/$c$`),
      ex(r`Velocidade em que $K=mc^2$.`, r`$\gamma=2$.`, [r`$\beta=\frac{\sqrt3}2$.`], r`$\approx0{,}866c$`),
      ex(r`Partícula com $E=5$ GeV e $p=4$ GeV/$c$. Massa?`, r`$m^2c^4=E^2-p^2c^2$.`, [r`$25-16$.`], r`$3$ GeV/$c^2$`),
      ex(r`Energia liberada quando $1$ kg de matéria se aniquila com $1$ kg de antimatéria.`, r`$2mc^2$.`, [r`$1{,}8\times10^{17}$.`], r`$1{,}8\times10^{17}$ J`),
      ex(r`O Sol emite $3{,}8\times10^{26}$ W. Quanta massa perde por segundo?`, r`$P/c^2$.`, [r`$\frac{3{,}8\times10^{26}}{9\times10^{16}}$.`], r`$\approx4{,}2\times10^9$ kg/s`),
    ],
    [
      ex(r`Fusão: $4$ prótons ($1{,}00728$ u cada) formam um núcleo de hélio ($4{,}00151$ u) e dois pósitrons (desprezíveis aqui). Energia liberada?`, r`$\Delta m\cdot931{,}5$ MeV.`, [r`$\Delta m=4{,}02912-4{,}00151=0{,}02761$ u.`], r`$\approx25{,}7$ MeV`),
      ex(r`Elétron acelerado por $1$ MV. Velocidade?`, r`$K=1$ MeV: mesmo exemplo.`, [r`$\gamma=2{,}96$.`], r`$\approx0{,}94c$`),
      ex(r`Compare o momento clássico e o relativístico de um próton a $0{,}9c$.`, r`$\gamma=2{,}29$.`, [r`O relativístico é $2{,}29$ vezes maior.`], r`$p_{rel}\approx2{,}29\,p_{cl}$`),
      ex(r`Píon ($140$ MeV) em repouso decai em dois fótons. Energia de cada?`, r`Momento total zero.`, [r`Fótons opostos com a mesma energia.`], r`$70$ MeV cada`),
      ex(r`Mostre que $K\approx\frac12mv^2$ para $v\ll c$.`, r`$\gamma\approx1+\frac{v^2}{2c^2}$.`, [r`$(\gamma-1)mc^2\approx\frac{v^2}{2c^2}mc^2$.`], r`$K\approx\frac12mv^2$`),
    ],
    [
      ex(r`Energia limiar para criar um par próton-antipróton colidindo um próton contra outro parado.`, r`No limiar, produtos parados no CM: $E_{CM}=4mc^2$.`, [r`$s=(E+mc^2)^2-p^2c^2=2mc^2E+2m^2c^4=16m^2c^4$.`, r`$E=7mc^2$; $K=6mc^2$.`], r`$K=6mc^2\approx5{,}6$ GeV`),
      ex(r`Por que aceleradores modernos colidem feixes opostos?`, r`Energia disponível no CM.`, [r`Com feixes opostos, toda a energia está no centro de massa; contra alvo fixo, a maior parte vira movimento dos produtos.`], r`Para aproveitar toda a energia no centro de massa`),
      ex(r`Mostre que $\frac{pc}{E}=\frac vc$.`, r`Divida $\gamma mvc$ por $\gamma mc^2$.`, [r`$\frac{\gamma mvc}{\gamma mc^2}$.`], r`$pc/E=v/c$`),
      ex(r`Fóton de $1$ MeV pode virar um par elétron-pósitron no vácuo?`, r`Momento e energia.`, [r`Precisaria de $1{,}022$ MeV e, sozinho, não conserva o momento; precisa de um núcleo próximo.`], r`Não: falta energia e ainda é preciso um núcleo para o momento`),
      ex(r`Por que uma mola comprimida tem massa um pouco maior que relaxada? Estime para $10$ J.`, r`$\Delta m=E/c^2$.`, [r`$\frac{10}{9\times10^{16}}$.`], r`$\approx1{,}1\times10^{-16}$ kg a mais`),
    ],
  ],
  moreTopics: [],
};

export const f4Fotons: Lesson = {
  slug: "propriedades-dos-fotons",
  title: "Propriedades dos Fótons",
  summary: "Quantização da luz, energia e momento do fóton e efeito fotoelétrico.",
  goals: [
    "Calcular energia e momento de fótons",
    "Explicar o efeito fotoelétrico",
    "Usar a equação de Einstein do efeito fotoelétrico",
  ],
  sections: [
    {
      id: "crise-ondulatoria",
      title: "Quando a luz se comporta como pacotes de energia",
      blocks: [
        {
          type: "text",
          text: r`Durante o século XIX, a interferência e a difração pareciam ter encerrado a discussão: a luz era uma onda eletromagnética clássica. Numa onda clássica, a energia está espalhada de forma contínua pela frente de onda e depende da **intensidade** (amplitude ao quadrado), não da cor.`,
        },
        {
          type: "text",
          text: r`Mas, quando físicos iluminaram placas metálicas no vácuo para arrancar elétrons (**efeito fotoelétrico**), o resultado contrariou tudo isso: uma luz vermelha fortíssima não arrancava um único elétron de certos metais, enquanto uma luz ultravioleta fraquíssima arrancava elétrons **instantaneamente**. Em 1905, Einstein propôs que a própria luz viaja e é absorvida em pacotes indivisíveis de energia — os **fótons**.`,
        },
        {
          type: "compare",
          title: "Onda clássica vs. Modelo de fótons (efeito fotoelétrico)",
          left: {
            label: "Previsão da onda clássica (falhou)",
            tone: "bad",
            items: [
              r`Qualquer frequência deveria arrancar elétrons, bastando aumentar a intensidade.`,
              r`Luz mais intensa deveria gerar elétrons com maior energia cinética.`,
              r`Para luz fraca, haveria um atraso de vários segundos até o átomo acumular energia.`,
            ],
          },
          right: {
            label: "O que acontece na prática (fótons)",
            tone: "good",
            items: [
              r`Existe uma **frequência de corte $f_{\text{corte}}$**: abaixo dela, não sai nenhum elétron.`,
              r`A energia cinética máxima dos elétrons depende só da **frequência $f$**; a intensidade muda apenas a **quantidade** de elétrons por segundo.`,
              r`A emissão é **imediata**, pois um único fóton entrega toda a sua energia de uma vez só.`,
            ],
          },
        },
      ],
    },
    {
      id: "fotons",
      title: "Fótons e efeito fotoelétrico",
      blocks: [
        {
          type: "formula",
          title: "Energia e momento do fóton",
          text: r`$$E = hf = \frac{hc}{\lambda}, \qquad p = \frac{E}{c} = \frac{h}{\lambda}$$
Constantes essenciais:
- $h = 6{,}63 \times 10^{-34}\text{ J}\cdot\text{s} = 4{,}14 \times 10^{-15}\text{ eV}\cdot\text{s}$
- **Atalho de ouro em óptica/quântica:** $hc \approx 1240\text{ eV}\cdot\text{nm}$ (use $\lambda$ em $\text{nm}$ e saia direto com $E$ em $\text{eV}$!).`,
        },
        {
          type: "intuition",
          title: "Pense na intensidade como chuva de moedas",
          text: r`A frequência $f$ define o **valor de cada moeda** ($E = hf$), e a intensidade da luz (potência por área) define **quantas moedas caem por segundo** ($N/\Delta t = P/E$). Se o pedágio para tirar um elétron do metal custa $\phi$, um milhão de moedas de $1$ real não paga uma entrada que só aceita uma nota de $5$ reais de cada vez!`,
        },
        {
          type: "formula",
          title: "Equação de Einstein do efeito fotoelétrico",
          text: r`$$K_{\max} = hf - \phi = \frac{hc}{\lambda} - \phi, \qquad eV_0 = K_{\max}, \qquad f_{\text{corte}} = \frac{\phi}{h} \quad\left(\lambda_{\text{corte}} = \frac{hc}{\phi}\right)$$
Onde:
- $\phi$ é a **função trabalho** do metal: a energia mínima necessária para libertar um elétron da superfície.
- $K_{\max}$ é a **energia cinética máxima** dos elétrons ejetados (alguns saem com menos por perderem energia em colisões internas).
- $V_0$ é o **potencial de corte** (tensão reversa necessária para frear até o elétron mais energético; numericamente, se $K_{\max} = 0{,}8\text{ eV}$, então $V_0 = 0{,}8\text{ V}$).`,
        },
        {
          type: "recipe",
          title: "Roteiro rápido para questões de efeito fotoelétrico",
          steps: [
            r`**Converta tudo para $\text{eV}$ e $\text{nm}$** (ou tudo para Joules e metros — nunca misture!). Se tiver $\lambda$ em $\text{nm}$, faça $E = 1240/\lambda$ para obter a energia do fóton em $\text{eV}$.`,
            r`**Compare $E_{\text{fóton}}$ com $\phi$:** se $E_{\text{fóton}} < \phi$ (ou $f < f_{\text{corte}}$, ou $\lambda > \lambda_{\text{corte}}$), **não há efeito fotoelétrico** ($K_{\max} = 0$).`,
            r`**Se $E_{\text{fóton}} > \phi$:** calcule $K_{\max} = E_{\text{fóton}} - \phi$. Em $\text{eV}$, o potencial de corte $V_0$ em Volts tem o mesmo valor numérico de $K_{\max}$ em $\text{eV}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Energia cinética máxima e potencial de corte",
          open: true,
          statement: r`Luz violeta de comprimento de onda $\lambda = 400\text{ nm}$ incide sobre um metal cuja função trabalho é $\phi = 2{,}3\text{ eV}$. Calcule a energia cinética máxima dos fotoelétrons e o potencial de corte $V_0$.`,
          understand: r`Como $\lambda$ está em nanômetros e $\phi$ em elétron-volts, o atalho $hc \approx 1240\text{ eV}\cdot\text{nm}$ evita várias potências de $10$. Depois aplicamos a conservação de energia de Einstein: o fóton paga $\phi$ e o troco vira $K_{\max}$.`,
          steps: [
            r`**Calcule a energia de cada fóton em $\text{eV}$:**
$$E = \frac{hc}{\lambda} \approx \frac{1240\text{ eV}\cdot\text{nm}}{400\text{ nm}} = 3{,}1\text{ eV}.$$`,
            r`**Verifique se arranca elétrons:** como $3{,}1\text{ eV} > \phi = 2{,}3\text{ eV}$, há emissão fotoelétrica.`,
            r`**Calcule o troco energético ($K_{\max}$):**
$$K_{\max} = E - \phi = 3{,}1\text{ eV} - 2{,}3\text{ eV} = 0{,}8\text{ eV}.$$`,
            r`**Encontre o potencial de corte $V_0$:** usando $eV_0 = K_{\max}$, dividimos por $e$:
$$V_0 = \frac{0{,}8\text{ eV}}{e} = 0{,}8\text{ V}.$$`,
          ],
          answer: r`$K_{\max} = 0{,}8\text{ eV}$ (ou $1{,}28 \times 10^{-19}\text{ J}$) e $V_0 = 0{,}8\text{ V}$`,
          pitfalls: [
            r`Achar que se dobrarmos a intensidade dessa luz de $400\text{ nm}$, $V_0$ vai dobrar para $1{,}6\text{ V}$. Dobrar a intensidade **dobra o número de fótons e a fotocorrente**, mas $K_{\max}$ e $V_0$ continuam idênticos!`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Gráfico de V₀ contra f e contagem de fótons",
          open: true,
          statement: r`Num experimento fotoelétrico, uma luz de $f_1 = 8{,}0 \times 10^{14}\text{ Hz}$ produz potencial de corte $V_1 = 1{,}2\text{ V}$, e outra de $f_2 = 10{,}0 \times 10^{14}\text{ Hz}$ produz $V_2 = 2{,}0\text{ V}$. Determine o valor experimental de $h$ (em $\text{J}\cdot\text{s}$) e a função trabalho $\phi$ do metal.`,
          understand: r`Reescrevendo $eV_0 = hf - \phi$ como $V_0 = \left(\dfrac{h}{e}\right)f - \dfrac{\phi}{e}$, vemos que $V_0(f)$ é uma **reta** cuja inclinação vale $h/e$ (igual para qualquer metal!) e cujo intercepto vertical vale $-\phi/e$.`,
          steps: [
            r`**Calcule a inclinação $h/e$ usando os dois pontos:**
$$\frac{h}{e} = \frac{V_2 - V_1}{f_2 - f_1} = \frac{2{,}0 - 1{,}2}{(10{,}0 - 8{,}0) \times 10^{14}} = \frac{0{,}8}{2{,}0 \times 10^{14}} = 4{,}0 \times 10^{-15}\text{ V}\cdot\text{s}.$$`,
            r`**Multiplique por $e = 1{,}6 \times 10^{-19}\text{ C}$ para achar $h$:**
$$h = (4{,}0 \times 10^{-15})(1{,}6 \times 10^{-19}) = 6{,}4 \times 10^{-34}\text{ J}\cdot\text{s}.$$`,
            r`**Ache $\phi$ substituindo no primeiro ponto** (em $\text{eV}$, onde $hf_1 = \frac{h}{e}f_1\text{ eV}$):
$$E_1 = (4{,}0 \times 10^{-15}\text{ eV}\cdot\text{s})(8{,}0 \times 10^{14}\text{ s}^{-1}) = 3{,}2\text{ eV} \implies \phi = E_1 - eV_1 = 3{,}2 - 1{,}2 = 2{,}0\text{ eV}.$$`,
          ],
          answer: r`$h \approx 6{,}4 \times 10^{-34}\text{ J}\cdot\text{s}$ e $\phi = 2{,}0\text{ eV}$`,
          takeaway: r`No gráfico $V_0 \times f$, trocar o metal desloca a reta paralelamente (muda $\phi$), mas a **inclinação $h/e$ nunca muda**!`,
        },
        {
          type: "warning",
          text: r`Atenção com o sentido de $\lambda_{\text{corte}}$: frequência **mínima** corresponde a comprimento de onda **máximo** ($\lambda = c/f$). Portanto, só há efeito fotoelétrico para $\lambda \le \lambda_{\text{corte}}$ (comprimentos de onda mais curtos têm fótons mais energéticos).`,
        },
        {
          type: "checkpoint",
          question: r`Uma lâmpada monocromática azul está arrancando elétrons de uma placa de sódio. Se você afastar a lâmpada para reduzir a intensidade pela metade (mantendo a mesma cor), o que acontece?`,
          options: [
            {
              label: r`Os elétrons saem com metade da energia cinética máxima`,
              feedback: r`A energia cinética máxima depende apenas da frequência ($K_{\max} = hf - \phi$), e a cor (frequência) não mudou.`,
            },
            {
              label: r`Saem metade dos elétrons por segundo, mas com a mesma energia cinética máxima`,
              correct: true,
              feedback: r`Exato! Menos intensidade significa menos fótons chegando por segundo (menor corrente), mas cada fóton azul continua tendo a mesma energia $hf$, logo $K_{\max}$ não muda.`,
            },
            {
              label: r`Para de sair elétron porque a energia total da luz caiu abaixo de $\phi$`,
              feedback: r`O que precisa vencer $\phi$ é a energia de *cada fóton individual*, não a potência total do feixe.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Energia de um fóton de $620$ nm em eV.`, r`$1240/\lambda$.`, [r`$2$.`], r`$2$ eV`),
      ex(r`Energia de um fóton de $5\times10^{14}$ Hz em J.`, r`$hf$.`, [r`$6{,}63\times10^{-34}\cdot5\times10^{14}$.`], r`$\approx3{,}3\times10^{-19}$ J`),
      ex(r`Aumentar a intensidade da luz aumenta a energia de cada fotoelétron?`, r`Depende de $f$.`, [r`Não; aumenta o número.`], r`Não, só o número de elétrons`),
      ex(r`Função trabalho de $2$ eV: frequência de corte?`, r`$\phi/h$.`, [r`$\frac{3{,}2\times10^{-19}}{6{,}63\times10^{-34}}$.`], r`$\approx4{,}8\times10^{14}$ Hz`),
      ex(r`Comprimento de onda de corte para $\phi=2$ eV.`, r`$1240/\phi$.`, [r`$620$.`], r`$620$ nm`),
    ],
    [
      ex(r`Luz de $250$ nm em potássio ($\phi=2{,}3$ eV). $K_{max}$?`, r`$E-\phi$.`, [r`$4{,}96-2{,}3$.`], r`$\approx2{,}66$ eV`),
      ex(r`Potencial de corte de $1{,}5$ V com luz de $300$ nm. Função trabalho?`, r`$\phi=E-eV_0$.`, [r`$4{,}13-1{,}5$.`], r`$\approx2{,}63$ eV`),
      ex(r`Quantos fótons por segundo emite uma lâmpada de $60$ W com $600$ nm (suponha toda a luz nesse $\lambda$)?`, r`$P/E$.`, [r`$E=3{,}3\times10^{-19}$ J.`], r`$\approx1{,}8\times10^{20}$`),
      ex(r`Momento de um fóton de $500$ nm.`, r`$h/\lambda$.`, [r`$\frac{6{,}63\times10^{-34}}{5\times10^{-7}}$.`], r`$\approx1{,}3\times10^{-27}$ kg·m/s`),
      ex(r`Gráfico de $V_0$ contra $f$: inclinação?`, r`$V_0=\frac he f-\frac\phi e$.`, [r`$h/e$.`], r`$h/e\approx4{,}14\times10^{-15}$ V·s`),
    ],
    [
      ex(r`Dados: $f_1=8\times10^{14}$ Hz dá $V_0=1{,}2$ V; $f_2=10\times10^{14}$ Hz dá $2{,}0$ V. Calcule $h$ e $\phi$.`, r`Inclinação e intercepto.`, [r`$\frac he=\frac{0{,}8}{2\times10^{14}}=4\times10^{-15}$; $h=6{,}4\times10^{-34}$.`, r`$\phi=hf_1-eV_0=3{,}2-1{,}2$ eV.`], r`$h\approx6{,}4\times10^{-34}$ J·s e $\phi=2{,}0$ eV`),
      ex(r`Por que a luz vermelha forte não arranca elétrons do zinco, mas a ultravioleta fraca sim?`, r`Energia por fóton.`, [r`Cada fóton vermelho tem menos energia que a função trabalho do zinco ($\sim4{,}3$ eV); o UV tem mais.`], r`A energia de cada fóton é que decide`),
      ex(r`Fótons necessários por segundo para $1$ nA de fotocorrente com eficiência de $10\%$.`, r`$\frac{i}{e}/0{,}1$.`, [r`$\frac{10^{-9}}{1{,}6\times10^{-19}}=6{,}25\times10^9$; $/0{,}1$.`], r`$6{,}25\times10^{10}$`),
      ex(r`O olho detecta cerca de $10$ fótons de $500$ nm. Energia?`, r`$10\cdot\frac{1240}{500}$ eV.`, [r`$24{,}8$ eV.`], r`$\approx4\times10^{-18}$ J`),
      ex(r`Força de um feixe de $1$ W de fótons absorvidos.`, r`$P/c$.`, [r`$3{,}3\times10^{-9}$.`], r`$\approx3{,}3$ nN`),
    ],
    [
      ex(r`Mostre que $p=E/c$ do fóton coincide com $p=h/\lambda$.`, r`$E=hc/\lambda$.`, [r`$\frac{hc/\lambda}{c}$.`], r`$p=h/\lambda$`),
      ex(r`Por que o tempo de atraso clássico do efeito fotoelétrico seria longo? Estime para $1$ W/m² e um átomo de $10^{-20}$ m², $\phi=2$ eV.`, r`Tempo para acumular $\phi$.`, [r`Potência no átomo: $10^{-20}$ W; $\frac{3{,}2\times10^{-19}}{10^{-20}}$.`], r`$\approx32$ s (mas o efeito é instantâneo)`),
      ex(r`Células solares: um fóton de $1{,}1$ eV (gap do silício) gera um par elétron-lacuna. Que $\lambda$ máximo é aproveitado?`, r`$1240/E$.`, [r`$\frac{1240}{1{,}1}$.`], r`$\approx1130$ nm`),
      ex(r`Pressão sobre um espelho iluminado por $10^{20}$ fótons/s de $500$ nm em $1$ cm² (refletidos).`, r`$2Np/A$.`, [r`$p=1{,}33\times10^{-27}$; $F=2\cdot10^{20}\cdot1{,}33\times10^{-27}=2{,}65\times10^{-7}$ N.`], r`$\approx2{,}7\times10^{-3}$ Pa`),
      ex(r`Dualidade: como a luz pode ser onda (interferência) e partícula (fotoelétrico)?`, r`Complementaridade.`, [r`Ela se propaga como onda (amplitude de probabilidade) e troca energia em quanta localizados.`], r`Propaga-se como onda e interage como partícula`),
    ],
  ],
  moreTopics: [],
};

export const f4CorpoNegroCompton: Lesson = {
  slug: "radiacao-do-corpo-negro-e-espalhamento-compton",
  title: "Radiação do Corpo Negro e Espalhamento Compton",
  summary: "Radiação térmica, lei de Wien, Stefan-Boltzmann, hipótese de Planck e o espalhamento Compton.",
  goals: [
    "Usar as leis de Wien e de Stefan-Boltzmann",
    "Entender a hipótese de Planck",
    "Calcular o desvio Compton",
  ],
  sections: [
    {
      id: "corpo-negro",
      title: "Corpo negro",
      blocks: [
        {
          type: "text",
          text: r`Todo objeto com temperatura acima do zero absoluto emite radiação eletromagnética térmica. Quando você aquece um pedaço de ferro, ele primeiro brilha vermelho, depois laranja, depois branco-azulado: conforme a temperatura $T$ sobe, a potência total emitida dispara e o pico de cor muda para comprimentos de onda menores.`,
        },
        {
          type: "intuition",
          title: "O que é um corpo negro — e qual foi a catástrofe?",
          text: r`Um **corpo negro** é um absorvedor ideal (absorve toda a luz que incide nele) cujo espectro emitido depende **apenas da temperatura $T$** (como uma cavidade aquecida com um furinho). No fim do século XIX, a física clássica (lei de Rayleigh-Jeans) previu que um corpo a qualquer temperatura emitiria energia **infinita** no ultravioleta — a famosa **catástrofe do ultravioleta**.`,
        },
        {
          type: "formula",
          title: "Leis da radiação térmica (Wien e Stefan-Boltzmann)",
          text: r`$$\lambda_{\max} T = 2{,}898 \times 10^{-3}\text{ m}\cdot\text{K}, \qquad I = \sigma T^4, \qquad P = e\,A\,\sigma T^4$$
Onde:
- $\lambda_{\max}$ é o comprimento de onda do **pico** do espectro e $T$ é a temperatura **absoluta em Kelvin** ($\text{K} = {}^\circ\text{C} + 273{,}15$).
- $I$ é a intensidade irradiada (potência por unidade de área, em $\text{W/m}^2$) e $\sigma = 5{,}67 \times 10^{-8}\text{ W}/(\text{m}^2\cdot\text{K}^4)$ é a constante de Stefan-Boltzmann.
- Para um corpo real de área $A$ e emissividade $e$ ($0 < e \le 1$; no corpo negro $e=1$), a potência total é $P = eA\sigma T^4$.`,
        },
        {
          type: "text",
          text: r`Em 1900, **Max Planck** resolveu a catástrofe do ultravioleta propondo uma regra radical: os osciladores nas paredes da cavidade não podem ter qualquer energia contínua, mas apenas trocar energia em pacotes discretos proporcionais à frequência:
$$E_n = n\,hf \qquad (n = 0, 1, 2, \dots)$$
Com isso, modos de frequência altíssima (ultravioleta) exigem pacotes $hf$ enormes comparados à energia térmica $k_B T$, então quase nunca são excitados — a curva cai para zero no UV e nasce a física quântica.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Temperatura e cor do Sol pela Lei de Wien",
          open: true,
          statement: r`A superfície do Sol irradia aproximadamente como um corpo negro à temperatura $T = 5800\text{ K}$. Qual é o comprimento de onda de pico $\lambda_{\max}$ do espectro solar? E se uma estrela tiver o dobro dessa temperatura, quantas vezes mais energia por $\text{m}^2$ ela irradia?`,
          understand: r`A Lei de Wien liga a temperatura $T$ diretamente ao pico $\lambda_{\max}$, enquanto a Lei de Stefan-Boltzmann ($I \propto T^4$) dá como a intensidade muda ao variar $T$.`,
          steps: [
            r`**Aplique a Lei de Wien para achar $\lambda_{\max}$:**
$$\lambda_{\max} = \frac{2{,}898 \times 10^{-3}\text{ m}\cdot\text{K}}{5800\text{ K}} \approx 4{,}997 \times 10^{-7}\text{ m} \approx 500\text{ nm}.$$
(Isso fica bem no meio do espectro visível, entre o azul e o verde!)`,
            r`**Compare as intensidades usando Stefan-Boltzmann:** se $T' = 2T$, então
$$\frac{I'}{I} = \left(\frac{T'}{T}\right)^4 = 2^4 = 16.$$`,
          ],
          answer: r`$\lambda_{\max} \approx 500\text{ nm}$ e a estrela com o dobro da temperatura irradia $16$ vezes mais potência por área`,
          pitfalls: [
            r`Usar temperatura em graus Celsius (${"$"}{}^\circ\text{C}$) em Wien ou Stefan-Boltzmann: **sempre converta para Kelvin** antes de multiplicar ou elevar à 4ª potência!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um filamento de lâmpada está a $3000\text{ K}$. Onde cai o pico do seu espectro de emissão e o que acontece se baixarmos a temperatura pela metade ($1500\text{ K}$)?`,
          options: [
            {
              label: r`O pico está em $\approx 966\text{ nm}$ (infravermelho); ao cair para $1500\text{ K}$, $\lambda_{\max}$ dobra e a potência cai $16$ vezes`,
              correct: true,
              feedback: r`Perfeito! $\lambda_{\max} = 2{,}898\times 10^{-3}/3000 \approx 966\text{ nm}$ (no infravermelho — por isso lâmpadas incandescentes esquentam mais do que iluminam!). Como $\lambda_{\max} \propto 1/T$ e $I \propto T^4$, dividir $T$ por $2$ dobra $\lambda_{\max}$ e divide $I$ por $2^4 = 16$.`,
            },
            {
              label: r`O pico está em $\approx 966\text{ nm}$; ao cair para $1500\text{ K}$, $\lambda_{\max}$ cai pela metade e a potência cai $4$ vezes`,
              feedback: r`Inverteu Wien e subestimou Stefan-Boltzmann! Objeto mais frio emite pico de comprimento de onda **maior** ($\lambda_{\max}T = \text{const}$), e a intensidade varia com $T^4$, não $T^2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "compton",
      title: "Espalhamento Compton",
      blocks: [
        {
          type: "text",
          text: r`O efeito fotoelétrico mostrou que o fóton carrega energia $E = hf$. Mas será que ele também carrega **momento linear** $p = h/\lambda$, como uma bola de bilhar de verdade? Em 1923, Arthur Compton disparou raios X sobre grafite (elétrons fracamente ligados) e descobriu que os raios X espalhados saíam com **comprimento de onda maior** ($\lambda' > \lambda$) dependendo apenas do ângulo de espalhamento $\phi$.`,
        },
        {
          type: "intuition",
          title: "Colisão elástica fóton-elétron",
          text: r`Na teoria clássica, a onda balança o elétron na mesma frequência e reemite luz com **o mesmo $\lambda$**. Na visão quântica, o fóton bate no elétron quase parado e entrega parte da sua energia e momento ao elétron. Com menos energia ($E' < E$), o fóton espalhado precisa ter frequência menor e **comprimento de onda maior** ($\lambda' > \lambda$).`,
        },
        {
          type: "formula",
          title: "Fórmula do desvio Compton",
          text: r`$$\Delta\lambda = \lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\phi), \qquad \lambda_C = \frac{h}{m_e c} \approx 2{,}43\text{ pm} = 2{,}43 \times 10^{-12}\text{ m}$$
Onde:
- $\lambda$ é o comprimento de onda incidente e $\lambda'$ é o espalhado;
- $\phi$ é o **ângulo de espalhamento do fóton** em relação à direção original ($\phi = 0^\circ$ segue reto; $\phi = 180^\circ$ bate e volta, dando o **desvio máximo** $\Delta\lambda_{\max} = 2\lambda_C \approx 4{,}86\text{ pm}$);
- $\lambda_C = h/(m_e c)$ é o **comprimento de onda Compton** do elétron (se espalhar em um próton, $m_p \approx 1836 m_e$, então $\Delta\lambda$ fica $1836$ vezes menor).`,
        },
        {
          type: "compare",
          title: "Efeito Fotoelétrico vs. Espalhamento Compton",
          left: {
            label: "Efeito Fotoelétrico",
            tone: "neutral",
            items: [
              r`O fóton é **totalmente absorvido** por um elétron ligado ao metal.`,
              r`Típico da luz visível / UV (alguns $\text{eV}$).`,
              r`Prova que a energia da luz é quantizada ($E = hf$).`,
            ],
          },
          right: {
            label: "Espalhamento Compton",
            tone: "good",
            items: [
              r`O fóton **sobrevive e muda de direção** após colidir com um elétron livre.`,
              r`Típico de raios X / raios gama (keV a MeV).`,
              r`Prova que o fóton também possui **momento linear** ($p = h/\lambda$).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Desvio Compton e energia transferida ao elétron",
          open: true,
          statement: r`Raios X com comprimento de onda $\lambda = 0{,}100\text{ nm}$ são espalhados por elétrons a um ângulo $\phi = 90^\circ$. Qual é o novo comprimento de onda $\lambda'$ e quanta energia cinética o elétron ganha nessa colisão?`,
          understand: r`Primeiro achamos $\Delta\lambda$ usando $\lambda_C = 2{,}43\text{ pm} = 0{,}00243\text{ nm}$. Depois, pela conservação de energia, a energia cinética ganha pelo elétron é simplesmente a energia que o fóton perdeu: $K_e = E - E' = hc/\lambda - hc/\lambda'$.`,
          steps: [
            r`**Calcule o desvio $\Delta\lambda$ para $\phi = 90^\circ$:** como $\cos 90^\circ = 0$, temos
$$\Delta\lambda = 2{,}43\text{ pm}\,(1 - 0) = 2{,}43\text{ pm} = 0{,}00243\text{ nm}.$$`,
            r`**Some ao comprimento de onda inicial:**
$$\lambda' = \lambda + \Delta\lambda = 0{,}100\text{ nm} + 0{,}00243\text{ nm} = 0{,}10243\text{ nm}.$$`,
            r`**Calcule as energias do fóton antes e depois (em $\text{eV}$):** usando $hc \approx 1240\text{ eV}\cdot\text{nm}$:
$$E = \frac{1240}{0{,}100} = 12\,400\text{ eV}, \qquad E' = \frac{1240}{0{,}10243} \approx 12\,106\text{ eV}.$$`,
            r`**Encontre a energia cinética do elétron por conservação de energia:**
$$K_e = E - E' = 12\,400 - 12\,106 = 294\text{ eV}.$$`,
          ],
          answer: r`$\lambda' = 0{,}10243\text{ nm}$ e $K_e \approx 294\text{ eV}$`,
          pitfalls: [
            r`Misturar $\text{nm}$ com $\text{pm}$ sem converter! Lembre: $1\text{ nm} = 1000\text{ pm}$, então $2{,}43\text{ pm} = 0{,}00243\text{ nm}$.`,
          ],
          takeaway: r`Como $\Delta\lambda$ está sempre na casa dos picômetros ($10^{-12}\text{ m}$), o desvio Compton é fácil de notar em raios X ($\sim 0{,}1\text{ nm}$), mas é quase invisível na luz comum ($\sim 500\text{ nm}$).`,
        },
        {
          type: "warning",
          text: r`Note que $\Delta\lambda$ **não depende** do comprimento de onda inicial $\lambda$: tanto faz se você joga luz verde ou raios X a $90^\circ$, $\Delta\lambda$ continua sendo $2{,}43\text{ pm}$. O que muda é a variação *relativa* $\Delta\lambda/\lambda$!`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o ângulo de espalhamento $\phi$ que produz o maior aumento possível no comprimento de onda do fóton no espalhamento Compton por elétrons?`,
          options: [
            {
              label: r`$\phi = 90^\circ$, dando $\Delta\lambda = 2{,}43\text{ pm}$`,
              feedback: r`Em $90^\circ$, $\cos 90^\circ = 0$, então $(1 - \cos\phi) = 1$. Mas $\cos\phi$ ainda pode ficar negativo!`,
            },
            {
              label: r`$\phi = 180^\circ$ (retroespalhamento), dando $\Delta\lambda = 4{,}86\text{ pm}$`,
              correct: true,
              feedback: r`Correto! Quando o fóton bate de frente e volta ($\phi = 180^\circ$), $\cos 180^\circ = -1$, logo $(1 - \cos\phi) = 2$ e $\Delta\lambda_{\max} = 2 \times 2{,}43\text{ pm} = 4{,}86\text{ pm}$.`,
            },
            {
              label: r`$\phi = 0^\circ$, porque o fóton atravessa sem desviar`,
              feedback: r`Em $\phi = 0^\circ$, $\cos 0^\circ = 1$, então $\Delta\lambda = 0$: o fóton nem colidiu!`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Pico do espectro do Sol ($5800$ K).`, r`$\frac{2{,}898\times10^{-3}}{T}$.`, [r`$5\times10^{-7}$.`], r`$\approx500$ nm`),
      ex(r`Pico do corpo humano ($310$ K).`, r`Wien.`, [r`$9{,}35\times10^{-6}$.`], r`$\approx9{,}3\,\mu$m (infravermelho)`),
      ex(r`Temperatura dobra: potência irradiada?`, r`$T^4$.`, [r`$16$.`], r`$16$ vezes`),
      ex(r`Desvio Compton máximo (para elétrons).`, r`$\phi=180°$.`, [r`$2\cdot2{,}43$.`], r`$4{,}86$ pm`),
      ex(r`O que Planck supôs?`, r`Quantização.`, [r`Energia trocada em pacotes $hf$.`], r`Que a energia é trocada em múltiplos de $hf$`),
    ],
    [
      ex(r`Estrela com pico em $300$ nm. Temperatura?`, r`$T=\frac{2{,}898\times10^{-3}}{\lambda}$.`, [r`$9660$ K.`], r`$\approx9700$ K`),
      ex(r`Radiação cósmica de fundo a $2{,}7$ K: pico?`, r`Wien.`, [r`$1{,}07\times10^{-3}$ m.`], r`$\approx1$ mm (micro-ondas)`),
      ex(r`Compton a $60°$ com $\lambda=0{,}05$ nm. Novo $\lambda$?`, r`$2{,}43(1-0{,}5)$.`, [r`$+1{,}215$ pm.`], r`$\approx0{,}0512$ nm`),
      ex(r`Por que o efeito Compton quase não se nota com luz visível?`, r`$\Delta\lambda$ fixo de pm.`, [r`$2{,}4$ pm é desprezível diante de $500$ nm; com raios X ($\sim0{,}1$ nm) é perceptível.`], r`A variação relativa é minúscula`),
      ex(r`Filamento de lâmpada a $3000$ K: pico e região do espectro.`, r`Wien.`, [r`$966$ nm.`], r`$\approx970$ nm, no infravermelho (por isso é ineficiente)`),
    ],
    [
      ex(r`Energia do elétron após Compton com $\lambda=0{,}1$ nm a $180°$.`, r`Diferença de energias dos fótons.`, [r`$E=12{,}4$ keV; $E'=\frac{1240}{0{,}10486}$ eV $=11{,}83$ keV.`], r`$\approx0{,}57$ keV`),
      ex(r`Raio de uma estrela com $L=3{,}8\times10^{26}$ W e $T=5800$ K.`, r`$L=4\pi R^2\sigma T^4$.`, [r`$R^2=\frac{3{,}8\times10^{26}}{4\pi\cdot5{,}67\times10^{-8}\cdot1{,}13\times10^{15}}$.`], r`$\approx6{,}9\times10^8$ m (o Sol)`),
      ex(r`Deduza o desvio Compton (esboço).`, r`Conserve energia e momento com o elétron relativístico.`, [r`$E=pc$ do fóton; $E_e^2=p_e^2c^2+m^2c^4$.`, r`Eliminando $p_e$ e o ângulo do elétron chega-se a $\frac1{E'}-\frac1E=\frac{1-\cos\phi}{mc^2}$.`], r`$\Delta\lambda=\frac{h}{mc}(1-\cos\phi)$`),
      ex(r`Lei de Rayleigh-Jeans prevê $u\propto f^2T$. O que dá a lei de Planck para $hf\ll kT$?`, r`$\frac{hf}{e^{hf/kT}-1}\approx kT$.`, [r`Recupera Rayleigh-Jeans.`], r`Coincide com Rayleigh-Jeans em baixas frequências`),
      ex(r`Por que, em altas frequências, a lei de Planck não diverge?`, r`$e^{hf/kT}$ grande.`, [r`Para $hf\gg kT$, os modos quase não são excitados: fator $e^{-hf/kT}$.`], r`Os quanta de alta energia são raramente excitados`),
    ],
    [
      ex(r`Constante de Wien a partir de Planck: o máximo de $\frac{x^5}{e^x-1}$ (com $x=\frac{hc}{\lambda kT}$) está em $x\approx4{,}965$. Calcule $\lambda_{max}T$.`, r`$\lambda T=\frac{hc}{4{,}965k}$.`, [r`$\frac{1{,}99\times10^{-25}}{4{,}965\cdot1{,}38\times10^{-23}}$.`], r`$\approx2{,}9\times10^{-3}$ m·K`),
      ex(r`Compton inverso: elétrons muito energéticos espalham fótons de baixa energia. O que acontece com os fótons?`, r`Energia transferida ao fóton.`, [r`Os fótons ganham energia (podem virar raios X ou gama).`], r`Ganham energia (importante em astrofísica)`),
      ex(r`Por que o céu noturno não brilha como a superfície de uma estrela (paradoxo de Olbers)?`, r`Idade finita e expansão.`, [r`O universo tem idade finita (luz de longe ainda não chegou) e a expansão desvia a luz para o vermelho.`], r`Idade finita do universo e desvio para o vermelho`),
      ex(r`Potência irradiada pela Terra como corpo negro a $255$ K ($R=6{,}4\times10^6$ m).`, r`$4\pi R^2\sigma T^4$.`, [r`$5{,}15\times10^{14}\cdot5{,}67\times10^{-8}\cdot4{,}23\times10^9$.`], r`$\approx1{,}2\times10^{17}$ W`),
      ex(r`Compton em prótons em vez de elétrons: desvio máximo?`, r`$\frac{2h}{m_pc}$.`, [r`$\frac{4{,}86\text{ pm}}{1836}$.`], r`$\approx2{,}6\times10^{-3}$ pm`),
    ],
  ],
  moreTopics: [],
};

export const f4Bohr: Lesson = {
  slug: "espectros-atomicos-e-atomo-de-bohr",
  title: "Espectros Atômicos e Átomo de Bohr",
  summary: "Espectros de linhas, fórmula de Rydberg, modelo de Bohr, níveis de energia do hidrogênio e transições.",
  goals: [
    "Calcular níveis de energia do hidrogênio",
    "Calcular comprimentos de onda de transições",
    "Explicar espectros de emissão e absorção",
  ],
  sections: [
    {
      id: "espectros-e-crise-rutherford",
      title: "Por que os átomos não colapsam e só emitem cores específicas",
      blocks: [
        {
          type: "text",
          text: r`Quando você aquece um sólido (como o filamento de uma lâmpada), ele emite um arco-íris contínuo de todas as cores. Mas se você der uma descarga elétrica num gás rarefeito — como hidrogênio ou neônio — e passar a luz por um prisma, verá apenas **linhas coloridas finas e isoladas** sobre um fundo preto (**espectro de emissão**). E se passar luz branca por esse mesmo gás frio, aparecerão linhas escuras **exatamente nas mesmas posições** (**espectro de absorção**). Cada elemento químico tem um código de barras único.`,
        },
        {
          type: "intuition",
          title: "O colapso clássico do átomo de Rutherford",
          text: r`No modelo planetário clássico de Rutherford, o elétron gira em torno do núcleo sofrendo aceleração centrípeta constante. Pelo eletromagnetismo clássico, toda carga acelerada irradia energia continuamente — logo o elétron perderia energia e espiralaria até cair no núcleo em cerca de $10^{-11}\text{ s}$, emitindo um espectro contínuo. Como os átomos são estáveis e emitem linhas discretas, o mundo atômico precisa de regras novas.`,
        },
      ],
    },
    {
      id: "bohr",
      title: "Modelo de Bohr",
      blocks: [
        {
          type: "list",
          items: [
            r`**Órbitas estacionárias:** o elétron só pode existir em certas órbitas circulares permitidas ($n = 1, 2, 3, \dots$) sem irradiar energia.`,
            r`**Quantização do momento angular:** o momento angular orbital só assume múltiplos inteiros de $\hbar = \dfrac{h}{2\pi}$: $L = m_e v r = n\hbar$. (Mais tarde de Broglie mostrou que isso equivale a caber exatamente $n$ comprimentos de onda na circunferência da órbita: $2\pi r_n = n\lambda$!)`,
            r`**Saltos quânticos:** o átomo só emite ou absorve um fóton quando o elétron pula entre dois níveis permitidos, com energia do fóton exatamente igual à diferença entre os níveis.`,
          ],
        },
        {
          type: "formula",
          title: "Níveis de energia e raios no átomo de hidrogênio",
          text: r`$$E_n = -\frac{13{,}6\text{ eV}}{n^2}, \qquad r_n = n^2 a_0 \quad (a_0 \approx 0{,}0529\text{ nm}), \qquad L = n\hbar \quad (n = 1, 2, 3, \dots)$$
- **$n = 1$ é o estado fundamental** ($E_1 = -13{,}6\text{ eV}$, raio de Bohr $a_0$). O sinal **negativo** significa que o elétron está preso ao próton: é preciso fornecer $+13{,}6\text{ eV}$ para levá-lo a $E_\infty = 0$ (**energia de ionização**).
- **Para íons hidrogenoides** (apenas $1$ elétron e núcleo de carga $Ze$, como $\mathrm{He}^+$ com $Z=2$ ou $\mathrm{Li}^{2+}$ com $Z=3$):
$$E_n = -\frac{13{,}6\,Z^2}{n^2}\text{ eV}, \qquad r_n = \frac{n^2 a_0}{Z}.$$`,
        },
        {
          type: "formula",
          title: "Transições espectrais e fórmula de Rydberg",
          text: r`$$\Delta E = hf = \frac{hc}{\lambda} = |E_i - E_f|, \qquad \frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right) \quad (n_i > n_f)$$
onde $R = 1{,}097 \times 10^7\text{ m}^{-1}$ é a constante de Rydberg. Principais séries do hidrogênio (emissão):
- **Lyman ($n_f = 1$):** transições de $n_i \ge 2$ para $n_f = 1$ $\rightarrow$ **Ultravioleta** (energias $\ge 10{,}2\text{ eV}$).
- **Balmer ($n_f = 2$):** transições de $n_i \ge 3$ para $n_f = 2$ $\rightarrow$ **Visível** (e UV próximo no limite).
- **Paschen ($n_f = 3$):** transições de $n_i \ge 4$ para $n_f = 3$ $\rightarrow$ **Infravermelho**.`,
        },
        {
          type: "compare",
          title: "Excitação por FÓTON vs. Excitação por COLISÃO DE ELÉTRON",
          left: {
            label: "Fóton incidente",
            tone: "bad",
            items: [
              r`Ou é **absorvido inteiro**, ou passa reto.`,
              r`A energia $hf$ precisa bater **exatamente** com a diferença $E_n - E_1$ (ou ser $\ge 13{,}6\text{ eV}$ para ionizar).`,
              r`Ex.: um fóton de $11{,}0\text{ eV}$ **não** é absorvido pelo H no fundamental (não há nível em $-2{,}6\text{ eV}$).`,
            ],
          },
          right: {
            label: "Elétron incidente",
            tone: "good",
            items: [
              r`Pode transferir **apenas parte** da sua energia cinética e ir embora com o resto.`,
              r`Basta ter energia cinética $K \ge E_n - E_1$.`,
              r`Ex.: um elétron de $11{,}0\text{ eV}$ excita $n=1 \to n=2$ (que custa $10{,}2\text{ eV}$) e sai com $0{,}8\text{ eV}$ de sobra.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — A linha vermelha H-alfa da série de Balmer",
          open: true,
          statement: r`Um elétron no átomo de hidrogênio sofre uma transição de $n_i = 3$ para $n_f = 2$. Calcule a energia e o comprimento de onda do fóton emitido, e diga a qual série espectral pertence.`,
          understand: r`Como o elétron desce de $n=3$ para $n=2$ ($E_3 > E_2$), o átomo **emite** um fóton. Vamos calcular $E_3$ e $E_2$ diretamente por $E_n = -13{,}6/n^2\text{ eV}$ e depois usar $\lambda = 1240/\Delta E$.`,
          steps: [
            r`**Calcule as energias dos dois níveis:**
$$E_3 = -\frac{13{,}6}{3^2} = -\frac{13{,}6}{9} \approx -1{,}51\text{ eV}, \qquad E_2 = -\frac{13{,}6}{2^2} = -\frac{13{,}6}{4} = -3{,}40\text{ eV}.$$`,
            r`**Ache a energia do fóton emitido ($\Delta E = E_i - E_f$):**
$$\Delta E = -1{,}51 - (-3{,}40) = 1{,}89\text{ eV} \quad \left(\text{ou } 13{,}6\left(\frac{1}{4} - \frac{1}{9}\right) = 13{,}6 \cdot \frac{5}{36} \approx 1{,}89\text{ eV}\right).$$`,
            r`**Converta a energia em comprimento de onda:**
$$\lambda = \frac{hc}{\Delta E} \approx \frac{1240\text{ eV}\cdot\text{nm}}{1{,}89\text{ eV}} \approx 656\text{ nm}.$$`,
          ],
          answer: r`$\Delta E = 1{,}89\text{ eV}$ e $\lambda \approx 656\text{ nm}$ (cor vermelha, linha H-alfa da série de Balmer)`,
          pitfalls: [
            r`Trocar $n_f$ e $n_i$ e obter energia negativa para o fóton, ou esquecer que os níveis têm sinal negativo ($E_3$ é *menos negativo*, logo *maior* que $E_2$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Contando linhas e identificando uma transição",
          open: true,
          statement: r`Um átomo de hidrogênio no estado fundamental ($n=1$) absorve um fóton de $12{,}75\text{ eV}$. Para qual nível $n$ o elétron salta? E quantas linhas diferentes de emissão podem surgir quando um conjunto de átomos nesse nível decai de volta até o fundamental?`,
          understand: r`Ao absorver $12{,}75\text{ eV}$, o elétron sobe de $E_1 = -13{,}6\text{ eV}$ para $E_n = E_1 + 12{,}75\text{ eV}$. Depois, ao descer de $n$ até $1$, ele pode fazer saltos diretos ou em etapas (todas as combinações de pares de níveis entre $n$ e $1$).`,
          steps: [
            r`**Calcule a energia do nível final $E_n$:**
$$E_n = -13{,}6\text{ eV} + 12{,}75\text{ eV} = -0{,}85\text{ eV}.$$`,
            r`**Descubra $n$ usando $E_n = -13{,}6/n^2$:**
$$-0{,}85 = -\frac{13{,}6}{n^2} \implies n^2 = \frac{13{,}6}{0{,}85} = 16 \implies n = 4.$$`,
            r`**Conte as linhas possíveis ao decair de $n=4$:** cada par distinto $(n_{\text{alto}}, n_{\text{baixo}})$ gera uma energia diferente:
$$\binom{4}{2} = \frac{4 \times 3}{2} = 6\text{ linhas}$$
(que são $4\to 3$, $4\to 2$, $4\to 1$, $3\to 2$, $3\to 1$ e $2\to 1$).`,
          ],
          answer: r`Salta para $n = 4$, podendo emitir até $6$ linhas espectrais diferentes no retorno`,
          takeaway: r`Número máximo de linhas distintas ao decair a partir do nível $n$: $\dfrac{n(n-1)}{2}$.`,
        },
        {
          type: "warning",
          text: r`O modelo de Bohr acerta em cheio as energias do **hidrogênio e íons de 1 elétron** ($\mathrm{He}^+, \mathrm{Li}^{2+}$), mas falha para átomos com dois ou mais elétrons (pois ignora a repulsão elétron-elétron) e trata órbitas planas definidas, algo substituído pela nuvem de probabilidade da mecânica quântica.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a energia do estado fundamental ($n = 1$) do íon de hélio $\mathrm{He}^+$ ($Z = 2$, um único elétron)?`,
          options: [
            {
              label: r`$-13{,}6\text{ eV}$, igual ao hidrogênio porque ambos têm apenas um elétron`,
              feedback: r`Apesar de ter $1$ elétron, o núcleo do hélio tem carga $+2e$ ($Z=2$), atraindo o elétron com mais força e multiplicando a energia por $Z^2$.`,
            },
            {
              label: r`$-27{,}2\text{ eV}$, multiplicando por $Z = 2$`,
              feedback: r`Quase! A energia de ligação escala com $Z^2$, não com $Z$: uma parte vem do potencial ($\propto Z/r$) e o próprio raio encolhe ($r \propto 1/Z$).`,
            },
            {
              label: r`$-54{,}4\text{ eV}$, porque $E_1 = -13{,}6\,Z^2\text{ eV}$`,
              correct: true,
              feedback: r`Exato! Para íons hidrogenoides, $E_n = -\dfrac{13{,}6\,Z^2}{n^2}\text{ eV}$. Com $Z = 2$ e $n = 1$, temos $-13{,}6 \times 4 = -54{,}4\text{ eV}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Energia do nível $n=2$ do hidrogênio.`, r`$-13{,}6/4$.`, [r`$-3{,}4$.`], r`$-3{,}4$ eV`),
      ex(r`Energia de ionização do hidrogênio no estado fundamental.`, r`De $n=1$ ao infinito.`, [r`$13{,}6$.`], r`$13{,}6$ eV`),
      ex(r`Raio da órbita $n=2$.`, r`$n^2a_0$.`, [r`$4\cdot0{,}0529$.`], r`$\approx0{,}21$ nm`),
      ex(r`Que série do hidrogênio cai no visível?`, r`$n_f=2$.`, [r`Balmer.`], r`Balmer`),
      ex(r`Um átomo absorve ou emite ao passar de $n=1$ para $n=3$?`, r`Sobe de nível.`, [r`Absorve.`], r`Absorve`),
    ],
    [
      ex(r`Linha de Lyman de $n=2$ para $1$.`, r`$\Delta E=10{,}2$ eV.`, [r`$\frac{1240}{10{,}2}$.`], r`$\approx122$ nm (UV)`),
      ex(r`Limite da série de Balmer ($n_i\to\infty$).`, r`$\Delta E=3{,}4$ eV.`, [r`$\frac{1240}{3{,}4}$.`], r`$\approx365$ nm`),
      ex(r`Quantas linhas diferentes pode emitir um átomo excitado em $n=4$ ao decair?`, r`Pares de níveis.`, [r`$\binom42=6$.`], r`$6$`),
      ex(r`Energia do estado fundamental do $\mathrm{He^+}$.`, r`$Z=2$.`, [r`$-13{,}6\cdot4$.`], r`$-54{,}4$ eV`),
      ex(r`Linha de $486$ nm do hidrogênio: de que nível parte (série de Balmer)?`, r`$\Delta E=2{,}55$ eV $=13{,}6(\frac14-\frac1{n^2})$.`, [r`$\frac1{n^2}=0{,}25-0{,}1875=0{,}0625$.`], r`$n=4$`),
    ],
    [
      ex(r`Velocidade do elétron na órbita $n=1$ (use $v=\frac{\alpha c}{n}$, $\alpha=\frac1{137}$).`, r`$c/137$.`, [r`$\frac{3\times10^8}{137}$.`], r`$\approx2{,}2\times10^6$ m/s`),
      ex(r`Mostre que a condição $L=n\hbar$ equivale a caber um número inteiro de comprimentos de onda de de Broglie na órbita.`, r`$\lambda=\frac{h}{mv}$.`, [r`$2\pi r=n\lambda=\frac{nh}{mv}$, isto é, $mvr=n\hbar$.`], r`Equivalentes`),
      ex(r`Um fóton de $12{,}75$ eV é absorvido pelo hidrogênio no estado fundamental. Para que nível vai?`, r`$13{,}6(1-\frac1{n^2})=12{,}75$.`, [r`$\frac1{n^2}=0{,}0625$.`], r`$n=4$`),
      ex(r`Elétron de $11$ eV colide com hidrogênio no fundamental. Que transições pode excitar?`, r`Elétrons podem ceder parte da energia.`, [r`$n=1\to2$ exige $10{,}2$ eV; $n=1\to3$, $12{,}1$ eV.`], r`Só $n=1\to2$ (o elétron fica com $0{,}8$ eV)`),
      ex(r`E um fóton de $11$ eV?`, r`Fóton é absorvido inteiro.`, [r`Não corresponde a nenhuma diferença de níveis.`], r`Não é absorvido`),
    ],
    [
      ex(r`Por que o modelo de Bohr falha para átomos com mais de um elétron?`, r`Interação entre elétrons e órbitas.`, [r`Não trata a repulsão entre elétrons nem explica intensidades e desdobramentos; a mecânica quântica completa é necessária.`], r`Ignora a interação entre elétrons; é um modelo semiclássico`),
      ex(r`Efeito da massa do núcleo: troque $m_e$ pela massa reduzida. Diferença relativa das linhas do deutério e do hidrogênio?`, r`$\mu=\frac{m_eM}{m_e+M}$; $E\propto\mu$.`, [r`$\frac{\Delta E}{E}\approx\frac{m_e}{M_H}-\frac{m_e}{M_D}=\frac{1}{1836}-\frac1{3670}$.`], r`$\approx2{,}7\times10^{-4}$ (como se descobriu o deutério)`),
      ex(r`Hidrogênio muônico (múon no lugar do elétron, $m_\mu\approx207m_e$, próton como núcleo): raio do estado fundamental?`, r`$a\propto1/\mu$; $\mu\approx186m_e$.`, [r`$\frac{0{,}0529}{186}$ nm.`], r`$\approx2{,}8\times10^{-4}$ nm`),
      ex(r`Hidrogênio com $n=100$ (átomo de Rydberg): raio?`, r`$n^2a_0$.`, [r`$10^4\cdot0{,}0529$ nm.`], r`$\approx0{,}53\,\mu$m (enorme)`),
      ex(r`Princípio da correspondência: frequência da luz emitida de $n$ para $n-1$, com $n$ grande, comparada à frequência orbital.`, r`$\Delta E\approx\frac{2\cdot13{,}6}{n^3}$ eV.`, [r`Para $n$ grande, as duas coincidem.`], r`Tendem ao mesmo valor (a física clássica reaparece)`),
    ],
  ],
  moreTopics: [],
};

export const f4Dualidade: Lesson = {
  slug: "dualidade-onda-particula-e-a-funcao-de-onda",
  title: "Dualidade Onda-Partícula e a Função de Onda",
  summary: "Comprimento de onda de de Broglie, difração de elétrons, função de onda, probabilidade e princípio da incerteza.",
  goals: [
    "Calcular o comprimento de onda de de Broglie",
    "Interpretar a função de onda como amplitude de probabilidade",
    "Aplicar o princípio da incerteza",
  ],
  sections: [
    {
      id: "ideia-dualidade",
      title: "Se a luz é partícula, a matéria também é onda?",
      blocks: [
        {
          type: "text",
          text: r`Se algo que sempre consideramos uma onda (a luz) se comporta como partícula nos efeitos fotoelétrico e Compton, em 1924 Louis de Broglie fez a pergunta inversa em sua tese de doutorado: **será que algo que sempre consideramos partícula — como um elétron — também tem comportamento ondulatório?**`,
        },
        {
          type: "text",
          text: r`Três anos depois, Davisson e Germer dispararam feixes de elétrons contra um cristal de níquel e observaram padrões de **difração** idênticos aos de raios X! Mais impressionante ainda: no experimento da fenda dupla com elétrons disparados **um de cada vez**, cada elétron deixa um pontinho localizado na tela (como partícula), mas após milhares de elétrons surge um padrão de franjas de interferência (como onda).`,
        },
        {
          type: "intuition",
          title: "Como conciliar onda e partícula?",
          text: r`Um elétron não é uma bolinha dura nem uma onda na água: ele se **propaga** como uma onda de probabilidade (podendo interferir consigo mesmo pelos dois caminhos) e **interage/é detectado** em pontos localizados como um quantum de matéria.`,
        },
      ],
    },
    {
      id: "de-broglie",
      title: "Ondas de matéria",
      blocks: [
        {
          type: "formula",
          title: "Comprimento de onda de de Broglie",
          text: r`$$\lambda = \frac{h}{p} = \frac{h}{mv} \quad (\text{não relativístico})$$
Para uma partícula não relativística de energia cinética $K = \dfrac{p^2}{2m}$, temos $p = \sqrt{2mK}$, logo $\lambda = \dfrac{h}{\sqrt{2mK}}$.

**Atalho útil para elétrons acelerados por uma tensão $V$ ($K = eV$):**
$$\lambda = \frac{h}{\sqrt{2 m_e e V}} \approx \frac{1{,}226}{\sqrt{V}}\text{ nm} \qquad (V\text{ em Volts, válido para } V \ll 500\text{ kV}).$$`,
        },
        {
          type: "text",
          text: r`Por que você não vê uma bola de futebol difratar ao passar por uma porta? Porque $h = 6{,}63 \times 10^{-34}\text{ J}\cdot\text{s}$ é minúsculo: para uma bola de $0{,}1\text{ kg}$ a $10\text{ m/s}$, $\lambda = 6{,}63 \times 10^{-34}\text{ m}$, trilhões de vezes menor que um próton! Já para elétrons leves acelerados por dezenas ou centenas de Volts, $\lambda$ fica na escala de $0{,}1\text{ nm}$ — exatamente o tamanho dos átomos num cristal, por isso eles difratam!`,
        },
        {
          type: "formula",
          title: "Função de onda e interpretação probabilística de Born",
          text: r`A onda de matéria associada a uma partícula é descrita pela **função de onda** $\Psi(x, t)$. Ela própria não é mensurável diretamente, mas o módulo ao quadrado $|\Psi(x, t)|^2$ é a **densidade de probabilidade** de encontrar a partícula na posição $x$ no instante $t$:
$$P(a \le x \le b) = \int_a^b |\Psi(x, t)|^2\,dx, \qquad \text{com normalização }\int_{-\infty}^{+\infty} |\Psi(x, t)|^2\,dx = 1.$$`,
        },
        {
          type: "formula",
          title: "Princípio da Incerteza de Heisenberg",
          text: r`$$\Delta x\,\Delta p_x \ge \frac{\hbar}{2}, \qquad \Delta E\,\Delta t \gtrsim \frac{\hbar}{2}, \qquad \hbar = \frac{h}{2\pi} \approx 1{,}055 \times 10^{-34}\text{ J}\cdot\text{s}$$
Quanto mais localizada no espaço está uma onda ($\Delta x$ pequeno), mais frequências/comprimentos de onda diferentes precisam ser somados para formar o pacote ($\Delta p$ grande) — e vice-versa.`,
        },
        {
          type: "compare",
          title: "O que o Princípio da Incerteza É vs. O que NÃO é",
          left: {
            label: "Verdade física (natureza da onda)",
            tone: "good",
            items: [
              r`É uma **limitação fundamental da natureza**, válida mesmo com aparelhos perfeitos.`,
              r`Posição e momento simplesmente não possuem valores simultaneamente exatos.`,
              r`Explica por que um elétron confinado num átomo ($\Delta x \sim 0{,}1\text{ nm}$) tem energia cinética mínima não nula e não cai no núcleo.`,
            ],
          },
          right: {
            label: "Mito comum (erro conceitual)",
            tone: "bad",
            items: [
              r`NÃO é apenas "o sensor ser ruim" ou "descuido experimental".`,
              r`NÃO impede medir $\Delta x$ com precisão arbitrária sozinho — só obriga $\Delta p$ a crescer quando você faz isso.`,
              r`A constante $\hbar/2$ limita o *produto* $\Delta x\,\Delta p$, não cada incerteza isolada.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Comprimento de onda de elétrons e nêutrons",
          open: true,
          statement: r`(a) Qual é o comprimento de onda de de Broglie de um elétron acelerado a partir do repouso por uma diferença de potencial de $100\text{ V}$? (b) Qual tensão seria necessária para obter $\lambda = 0{,}10\text{ nm}$?`,
          understand: r`Para elétrons com $V$ da ordem de centenas de Volts ($eV \ll 511\text{ keV}$), a cinética é não relativística e podemos usar o atalho $\lambda \approx 1{,}226/\sqrt{V}\text{ nm}$ (que vem direto de $h/\sqrt{2 m_e e V}$).`,
          steps: [
            r`**Item (a) — Substitua $V = 100\text{ V}$ no atalho do elétron:**
$$\lambda \approx \frac{1{,}226}{\sqrt{100}}\text{ nm} = \frac{1{,}226}{10}\text{ nm} \approx 0{,}123\text{ nm}.$$
(Essa escala de $\sim 0{,}1\text{ nm}$ é o espaçamento típico entre átomos em um cristal!)`,
            r`**Item (b) — Inverta a fórmula para isolar $V$:**
$$\sqrt{V} = \frac{1{,}226}{\lambda(\text{nm})} = \frac{1{,}226}{0{,}10} = 12{,}26 \implies V = (12{,}26)^2 \approx 150\text{ V}.$$`,
          ],
          answer: r`(a) $\lambda \approx 0{,}123\text{ nm}$; (b) $V \approx 150\text{ V}$`,
          pitfalls: [
            r`Usar o atalho $1{,}226/\sqrt{V}$ para **prótons ou nêutrons**! Esse número usa a massa do *elétron* $m_e$. Para qualquer outra partícula, use $\lambda = \dfrac{h}{\sqrt{2mK}}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Confinamento atômico pelo Princípio da Incerteza",
          open: true,
          statement: r`Um elétron está confinado numa região de tamanho $\Delta x = 0{,}10\text{ nm}$ (aproximadamente o tamanho de um átomo). Estime a incerteza mínima na sua velocidade e a ordem de grandeza da sua energia cinética mínima.`,
          understand: r`Pelo princípio da incerteza, apertar o elétron em $\Delta x$ força uma dispersão mínima de momento $\Delta p \ge \hbar/(2\Delta x)$. Como o momento médio é zero num átomo estacionário, o valor típico de $p$ é pelo menos da ordem de $\Delta p$, dando $K \sim p^2/(2m_e)$.`,
          steps: [
            r`**Calcule $\Delta p_{\min}$:** com $\Delta x = 0{,}10\text{ nm} = 1{,}0 \times 10^{-10}\text{ m}$:
$$\Delta p_{\min} = \frac{\hbar}{2\,\Delta x} = \frac{1{,}055 \times 10^{-34}\text{ J}\cdot\text{s}}{2 \times 1{,}0 \times 10^{-10}\text{ m}} \approx 5{,}28 \times 10^{-25}\text{ kg}\cdot\text{m/s}.$$`,
            r`**Estime a incerteza na velocidade ($\Delta v = \Delta p/m_e$):**
$$\Delta v = \frac{5{,}28 \times 10^{-25}}{9{,}11 \times 10^{-31}} \approx 5{,}8 \times 10^5\text{ m/s}.$$`,
            r`**Estime a energia cinética usando $p \sim \hbar/\Delta x \approx 1{,}05 \times 10^{-24}\text{ kg}\cdot\text{m/s}$:**
$$K \sim \frac{p^2}{2 m_e} = \frac{(1{,}05 \times 10^{-24})^2}{2 \times 9{,}11 \times 10^{-31}} \approx 6{,}1 \times 10^{-19}\text{ J} \approx 3{,}8\text{ eV}.$$`,
          ],
          answer: r`$\Delta v \approx 5{,}8 \times 10^5\text{ m/s}$ e $K \sim 4\text{ eV}$ (exatamente a ordem de grandeza das energias atômicas!)`,
          takeaway: r`Esse mesmo argumento mostra por que elétrons não ficam presos dentro do núcleo ($\Delta x \sim 10^{-14}\text{ m}$): lá a incerteza daria $K \sim 20\text{ MeV}$, muito maior que a energia de ligação elétrica!`,
        },
        {
          type: "warning",
          text: r`Em microscópios eletrônicos ou difração, para obter **melhor resolução** (enxergar detalhes menores) precisamos de **$\lambda$ menor**, o que exige partículas com **maior momento $p$** (maior tensão aceleradora $V$).`,
        },
        {
          type: "checkpoint",
          question: r`Num experimento de fenda dupla com elétrons enviados um a um, colocamos um detector nas fendas capaz de descobrir por qual fenda cada elétron passou. O que acontece na tela de detecção?`,
          options: [
            {
              label: r`As franjas de interferência continuam iguais, apenas mais fracas`,
              feedback: r`Não! Saber o caminho ("qual fenda") exige interagir com o elétron e destrói a coerência de fase entre os dois caminhos.`,
            },
            {
              label: r`O padrão de interferência desaparece e sobram apenas duas faixas atrás das fendas`,
              correct: true,
              feedback: r`Exato! Pela complementaridade e pelo princípio da incerteza, medir por qual fenda o elétron passa perturba seu momento o suficiente para apagar as franjas de interferência.`,
            },
            {
              label: r`Os elétrons passam pelas duas fendas ao mesmo tempo e queimam o detector`,
              feedback: r`Um detector de caminho sempre registra o elétron inteiro em apenas uma das fendas — e justamente por isso o comportamento de interferência some.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\lambda$ de uma bola de $0{,}1$ kg a $10$ m/s.`, r`$h/mv$.`, [r`$\frac{6{,}63\times10^{-34}}{1}$.`], r`$\approx6{,}6\times10^{-34}$ m (imperceptível)`),
      ex(r`$\lambda$ de um elétron acelerado por $10\,000$ V.`, r`$\frac{1{,}226}{\sqrt V}$.`, [r`$\frac{1{,}226}{100}$.`], r`$\approx0{,}012$ nm`),
      ex(r`O que $|\Psi|^2$ representa?`, r`Interpretação de Born.`, [r`Densidade de probabilidade.`], r`A densidade de probabilidade`),
      ex(r`Se a incerteza na posição diminui, a do momento...`, r`Produto mínimo.`, [r`Aumenta.`], r`Aumenta`),
      ex(r`Por que não vemos a natureza ondulatória de objetos do cotidiano?`, r`$\lambda$ ínfimo.`, [r`Comprimentos de onda muitíssimo menores que qualquer abertura.`], r`$\lambda$ é pequeno demais`),
    ],
    [
      ex(r`$\lambda$ de um nêutron térmico ($K=0{,}025$ eV, $m=1{,}67\times10^{-27}$ kg).`, r`$\frac{h}{\sqrt{2mK}}$.`, [r`$\sqrt{2\cdot1{,}67\times10^{-27}\cdot4\times10^{-21}}=3{,}66\times10^{-24}$.`], r`$\approx0{,}18$ nm`),
      ex(r`Elétron confinado em $0{,}1$ nm: incerteza mínima no momento e velocidade.`, r`$\Delta p\ge\frac{\hbar}{2\Delta x}$.`, [r`$\Delta p=5{,}3\times10^{-25}$; $\Delta v=\frac{5{,}3\times10^{-25}}{9{,}11\times10^{-31}}$.`], r`$\Delta v\approx5{,}8\times10^5$ m/s`),
      ex(r`Estado excitado com vida de $10^{-8}$ s. Largura mínima em energia?`, r`$\frac{\hbar}{2\Delta t}$.`, [r`$5{,}3\times10^{-27}$ J.`], r`$\approx3{,}3\times10^{-8}$ eV`),
      ex(r`Tensão que dá a elétrons $\lambda=0{,}1$ nm.`, r`$V=\left(\frac{1{,}226}{\lambda}\right)^2$.`, [r`$12{,}26^2$.`], r`$\approx150$ V`),
      ex(r`Por que microscópios eletrônicos veem detalhes menores que os ópticos?`, r`$\lambda$ do elétron.`, [r`Elétrons de alguns kV têm $\lambda$ de pm, milhares de vezes menor que a da luz visível.`], r`O comprimento de onda dos elétrons é muito menor`),
    ],
    [
      ex(r`$\Psi(x)=Ae^{-|x|/a}$. Ache $A$ para normalizar.`, r`$\int|\Psi|^2dx=1$.`, [r`$A^2\cdot2\int_0^\infty e^{-2x/a}dx=A^2a$.`], r`$A=1/\sqrt a$`),
      ex(r`Mesma função: probabilidade de achar a partícula em $|x|<a$.`, r`$\frac2a\int_0^ae^{-2x/a}dx$.`, [r`$1-e^{-2}$.`], r`$\approx86{,}5\%$`),
      ex(r`Elétrons de $\lambda=0{,}1$ nm numa fenda dupla com $d=1\,\mu$m e tela a $1$ m. Espaçamento das franjas?`, r`$\frac{\lambda L}{d}$.`, [r`$10^{-4}$ m.`], r`$0{,}1$ mm`),
      ex(r`Estime a energia mínima de um elétron num átomo ($\Delta x\sim0{,}1$ nm) pela incerteza.`, r`$K\sim\frac{(\Delta p)^2}{2m}$ com $\Delta p\sim\frac\hbar{\Delta x}$.`, [r`$\frac{(1{,}05\times10^{-24})^2}{2\cdot9{,}11\times10^{-31}}=6\times10^{-19}$ J.`], r`$\sim4$ eV (ordem correta das energias atômicas)`),
      ex(r`Mesma estimativa para um elétron dentro de um núcleo ($10^{-14}$ m). Por que elétrons não ficam no núcleo?`, r`$\Delta p\sim\frac\hbar{10^{-14}}$: relativístico, $E\approx pc$.`, [r`$pc\approx\frac{1{,}05\times10^{-34}\cdot3\times10^8}{10^{-14}}=3{,}2\times10^{-12}$ J $\approx20$ MeV.`], r`Precisaria de $\sim20$ MeV, muito acima das energias nucleares de ligação de elétrons`),
    ],
    [
      ex(r`Velocidade de grupo da onda de matéria é igual à velocidade da partícula. Mostre para $E=\frac{p^2}{2m}$.`, r`$v_g=\frac{d\omega}{dk}=\frac{dE}{dp}$.`, [r`$\frac{dE}{dp}=\frac pm=v$.`], r`$v_g=v$`),
      ex(r`Pacote de onda gaussiano: por que ele se espalha com o tempo?`, r`Dispersão: $\omega\propto k^2$.`, [r`Componentes com momentos diferentes andam a velocidades diferentes.`], r`A relação $\omega(k)$ não é linear (meio dispersivo)`),
      ex(r`Experimento "qual fenda": se detectarmos por qual fenda passa o elétron, o que acontece com as franjas?`, r`Complementaridade.`, [r`A medida perturba o elétron e destrói a coerência entre os caminhos.`], r`As franjas desaparecem`),
      ex(r`Mostre que $\Delta x\Delta p\ge\frac\hbar2$ implica difração numa fenda de largura $a$: estime o ângulo.`, r`$\Delta p_y\sim\frac{h}{a}$.`, [r`$\theta\sim\frac{\Delta p_y}{p}=\frac{h/a}{h/\lambda}=\frac\lambda a$.`], r`$\theta\sim\lambda/a$, como na óptica`),
      ex(r`Por que dizemos que a função de onda não é diretamente observável?`, r`Fase global.`, [r`Só $|\Psi|^2$ (probabilidades) e diferenças de fase têm efeito mensurável; uma fase global não muda nada.`], r`Só suas probabilidades e fases relativas são mensuráveis`),
    ],
  ],
  moreTopics: [],
};

export const f4Schrodinger: Lesson = {
  slug: "equacao-de-schrodinger-independente-do-tempo",
  title: "Equação de Schrödinger Independente do Tempo",
  summary: "Equação de Schrödinger, partícula numa caixa, poço finito, efeito túnel e oscilador harmônico quântico.",
  goals: [
    "Escrever a equação de Schrödinger independente do tempo",
    "Resolver a partícula numa caixa unidimensional",
    "Entender quantização, energia de ponto zero e tunelamento",
  ],
  sections: [
    {
      id: "por-que-schrodinger",
      title: "De onde vem a quantização da energia?",
      blocks: [
        {
          type: "text",
          text: r`Bohr acertou as energias do hidrogênio impondo a regra $L = n\hbar$ "na mão", mas não explicou *por que* ela vale nem conseguiu resolver outros sistemas como moléculas ou sólidos. Em 1926, Erwin Schrödinger encontrou a equação diferencial que governa a função de onda $\psi(x)$ de qualquer partícula submetida a uma energia potencial $U(x)$.`,
        },
        {
          type: "intuition",
          title: "Pense numa corda de violão presa nas duas pontas",
          text: r`Uma corda solta pode vibrar em qualquer frequência. Mas, se você prende as duas pontas em $x=0$ e $x=L$, só sobrevivem **ondas estacionárias** que dão zero nas extremidades (meio comprimento de onda, um inteiro, um e meio...). Na mecânica quântica é igual: **confinar a partícula** entre barreiras impõe condições de contorno sobre $\psi(x)$ — e apenas certas energias discretas $E_n$ conseguem satisfazê-las!`,
        },
      ],
    },
    {
      id: "schrodinger",
      title: "Equação e partícula na caixa",
      blocks: [
        {
          type: "formula",
          title: "Equação de Schrödinger independente do tempo (1D)",
          text: r`$$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + U(x)\,\psi(x) = E\,\psi(x)$$
Onde $-\dfrac{\hbar^2}{2m}\dfrac{d^2\psi}{dx^2}$ representa a **energia cinética**, $U(x)\psi$ representa a **energia potencial**, e $E$ é a **energia total** constante de um estado estacionário. Para ser fisicamente aceitável, $\psi(x)$ precisa ser:
- **Contínua** em todo lugar e **normalizável** ($\int_{-\infty}^{+\infty}|\psi(x)|^2\,dx = 1$);
- Com **derivada contínua** ($d\psi/dx$ contínua) em todos os pontos onde o potencial $U(x)$ é finito.`,
        },
        {
          type: "formula",
          title: "Partícula numa caixa unidimensional (poço infinito de largura L)",
          text: r`Dentro de $0 < x < L$, $U(x) = 0$; fora, $U = \infty$ (paredes impenetráveis, logo $\psi(0) = \psi(L) = 0$):
$$\psi_n(x) = \sqrt{\frac{2}{L}}\sen\left(\frac{n\pi x}{L}\right), \qquad E_n = \frac{n^2 h^2}{8 m L^2} = n^2 E_1 \qquad (n = 1, 2, 3, \dots)$$
- **$n$ não pode ser zero:** se $n=0$, então $\psi(x) \equiv 0$ em todo lugar (a partícula não existiria!). Por isso existe uma **energia de ponto zero** mínima $E_1 = \dfrac{h^2}{8mL^2} > 0$ (coerente com o princípio da incerteza).
- **Nós internos:** $\psi_n$ possui $n - 1$ nós internos (pontos onde $|\psi_n|^2 = 0$, além das duas paredes).`,
        },
        {
          type: "compare",
          title: "Partícula clássica vs. Partícula quântica na caixa",
          left: {
            label: "Partícula clássica",
            tone: "neutral",
            items: [
              r`Pode ficar **parada** no fundo ($E_{\min} = 0$).`,
              r`Qualquer energia $E \ge 0$ é permitida (espectro contínuo).`,
              r`Probabilidade uniforme de estar em qualquer ponto $x \in (0, L)$.`,
              r`Se $E < U_0$ diante de uma barreira, nunca atravessa.`,
            ],
          },
          right: {
            label: "Partícula quântica",
            tone: "good",
            items: [
              r`Energia mínima $E_1 > 0$ (nunca fica totalmente parada).`,
              r`Energias **quantizadas** ($E_n = n^2 E_1$, espaçamento cresce com $n$).`,
              r`No estado $n=1$, é mais provável encontrá-la no centro ($L/2$); em $n=2$, no centro ela **nunca** é encontrada (nó!).`,
              r`Pode atravessar barreiras com $E < U_0$ (**efeito túnel**).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Poço finito, efeito túnel e oscilador harmônico quântico",
          text: r`1. **Poço finito:** fora do poço ($E < U_0$), $\psi$ não zera de repente — ela **penetra na parede** com decaimento exponencial $\psi \propto e^{-\kappa x}$, aumentando o comprimento de onda efetivo e baixando as energias em relação ao poço infinito. Só existe um número finito de estados ligados.
2. **Efeito túnel:** se a barreira de altura $U_0 > E$ tem espessura finita $L$, a função exponencial ainda chega ao outro lado com amplitude não nula! A probabilidade de transmissão (tunelamento) é aproximadamente:
$$T \approx e^{-2\kappa L}, \qquad \kappa = \frac{\sqrt{2m(U_0 - E)}}{\hbar}.$$
3. **Oscilador harmônico quântico** ($U(x) = \frac{1}{2}m\omega^2 x^2$): as energias são **igualmente espaçadas**:
$$E_n = \left(n + \frac{1}{2}\right)\hbar\omega \qquad (n = 0, 1, 2, \dots)$$
com energia de ponto zero $E_0 = \frac{1}{2}\hbar\omega$.`,
        },
        {
          type: "recipe",
          title: "Roteiro rápido para problemas de poço e tunelamento",
          steps: [
            r`**Na caixa infinita:** ache $E_1 = \dfrac{h^2}{8mL^2}$ uma única vez e use $E_n = n^2 E_1$ para qualquer nível e $E_i - E_f = (n_i^2 - n_f^2)E_1$ para fótons de transição.`,
            r`**Para probabilidades em $(a,b)$ dentro da caixa:** calcule $P = \int_a^b |\psi_n(x)|^2\,dx = \frac{2}{L}\int_a^b \sen^2\left(\frac{n\pi x}{L}\right)dx$ (use simetria antes de integrar! Ex.: de $0$ a $L/2$ dá sempre $50\%$).`,
            r`**No tunelamento:** calcule primeiro $(U_0 - E)$ em **Joules** (lembre: $1\text{ eV} = 1{,}6 \times 10^{-19}\text{ J}$), ache $\kappa$ em $\text{m}^{-1}$, depois faça $2\kappa L$ (adimensional) e só então $e^{-2\kappa L}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Níveis e transição de um elétron numa caixa atômica",
          open: true,
          statement: r`Um elétron está confinado numa caixa unidimensional infinita de largura $L = 0{,}10\text{ nm}$. Calcule a energia do estado fundamental $E_1$ (em $\text{eV}$) e o comprimento de onda do fóton emitido na transição $n=2 \to n=1$.`,
          understand: r`Substituímos os dados em unidades do SI na fórmula $E_1 = \frac{h^2}{8m_e L^2}$, convertemos para $\text{eV}$ dividindo por $1{,}60 \times 10^{-19}\text{ J/eV}$, e então usamos $E_2 = 4E_1$ para achar $\Delta E = 3E_1$.`,
          steps: [
            r`**Calcule $E_1$ em Joules** com $h = 6{,}63 \times 10^{-34}\text{ J}\cdot\text{s}$, $m_e = 9{,}11 \times 10^{-31}\text{ kg}$ e $L = 1{,}0 \times 10^{-10}\text{ m}$ ($L^2 = 1{,}0 \times 10^{-20}\text{ m}^2$):
$$E_1 = \frac{(6{,}63 \times 10^{-34})^2}{8 \times (9{,}11 \times 10^{-31}) \times 10^{-20}} = \frac{4{,}396 \times 10^{-67}}{7{,}288 \times 10^{-50}} \approx 6{,}03 \times 10^{-18}\text{ J}.$$`,
            r`**Converta para $\text{eV}$:**
$$E_1 = \frac{6{,}03 \times 10^{-18}\text{ J}}{1{,}60 \times 10^{-19}\text{ J/eV}} \approx 37{,}7\text{ eV}.$$`,
            r`**Calcule $\Delta E$ e $\lambda$ na transição $n=2 \to n=1$:** como $E_2 = 2^2 E_1 = 4E_1$, temos
$$\Delta E = E_2 - E_1 = 3E_1 \approx 3 \times 37{,}7 = 113{,}1\text{ eV} \implies \lambda = \frac{1240\text{ eV}\cdot\text{nm}}{113{,}1\text{ eV}} \approx 11{,}0\text{ nm}.$$`,
          ],
          answer: r`$E_1 \approx 37{,}7\text{ eV}$ e $\lambda \approx 11{,}0\text{ nm}$ (ultravioleta extremo)`,
          pitfalls: [
            r`Esquecer de elevar $L$ ao quadrado: se a caixa ficar $10$ vezes maior ($L = 1{,}0\text{ nm}$), $E_1$ cai **$100$ vezes** (para $0{,}377\text{ eV}$)!`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Sensibilidade exponencial do efeito túnel",
          open: true,
          statement: r`Um elétron com energia $E = 1{,}0\text{ eV}$ incide sobre uma barreira de potencial retangular de altura $U_0 = 5{,}0\text{ eV}$ e largura $L = 0{,}50\text{ nm}$. Estime a probabilidade de tunelamento $T \approx e^{-2\kappa L}$.`,
          understand: r`A diferença de energia é $U_0 - E = 4{,}0\text{ eV}$. Precisamos converter essa diferença para Joules para calcular $\kappa = \frac{\sqrt{2m_e(U_0-E)}}{\hbar}$ no SI, multiplicar por $2L$ e aplicar a exponencial.`,
          steps: [
            r`**Converta $(U_0 - E)$ para Joules:**
$$U_0 - E = 4{,}0\text{ eV} \times 1{,}60 \times 10^{-19}\text{ J/eV} = 6{,}40 \times 10^{-19}\text{ J}.$$`,
            r`**Calcule $\kappa$:**
$$\kappa = \frac{\sqrt{2 \times 9{,}11 \times 10^{-31} \times 6{,}40 \times 10^{-19}}}{1{,}055 \times 10^{-34}} = \frac{\sqrt{1{,}166 \times 10^{-48}}}{1{,}055 \times 10^{-34}} = \frac{1{,}08 \times 10^{-24}}{1{,}055 \times 10^{-34}} \approx 1{,}02 \times 10^{10}\text{ m}^{-1}.$$`,
            r`**Calcule o expoente $2\kappa L$ e a transmissão $T$** (com $L = 0{,}50 \times 10^{-9}\text{ m} = 5{,}0 \times 10^{-10}\text{ m}$):
$$2\kappa L = 2 \times (1{,}02 \times 10^{10}\text{ m}^{-1}) \times (5{,}0 \times 10^{-10}\text{ m}) = 10{,}2 \implies T \approx e^{-10{,}2} \approx 3{,}7 \times 10^{-5}.$$`,
          ],
          answer: r`$T \approx 4 \times 10^{-5}$ (cerca de $1$ elétron em cada $25\,000$ atravessa a barreira!)`,
          takeaway: r`Repare por que o microscópio de tunelamento (STM) vê átomos: se $L$ dobrar para $1{,}0\text{ nm}$, o expoente dobra para $20{,}4$ e $T$ despenca para $e^{-20{,}4} \approx 10^{-9}$! E para um próton ($\sim 1836$ vezes mais pesado), $\kappa$ fica $\sqrt{1836} \approx 43$ vezes maior, tornando o tunelamento praticamente zero.`,
        },
        {
          type: "warning",
          text: r`Não confunda a **indexação** dos dois modelos mais cobrados: na **caixa infinita**, o estado fundamental começa em **$n = 1$** ($E_1 = h^2/(8mL^2)$); já no **oscilador harmônico quântico**, o estado fundamental começa em **$n = 0$** ($E_0 = \frac{1}{2}\hbar\omega$).`,
        },
        {
          type: "checkpoint",
          question: r`Um elétron está preso numa caixa infinita de largura $L$. Se dobrarmos a largura da caixa para $2L$, o que acontece com a energia do estado fundamental $E_1$?`,
          options: [
            {
              label: r`Cai pela metade ($E_1 / 2$)`,
              feedback: r`Na fórmula $E_1 = \dfrac{h^2}{8mL^2}$, a largura $L$ está **ao quadrado** no denominador!`,
            },
            {
              label: r`Cai para um quarto ($E_1 / 4$)`,
              correct: true,
              feedback: r`Exato! Como $E_1 \propto 1/L^2$, dobrar $L$ divide a energia por $2^2 = 4$. Mais espaço significa menos confinamento e menor energia cinética mínima.`,
            },
            {
              label: r`Aumenta $4$ vezes ($4 E_1$)`,
              feedback: r`Inverteu a proporção: $L$ está no denominador, então uma caixa *mais larga* tem energias *menores*.`,
            },
          ],
        },
        {
          type: "checkpoint",
          question: r`Se a espessura $L$ de uma barreira de tunelamento dobrar (mantendo $U_0$ e $E$ iguais), o que ocorre com a probabilidade de transmissão $T \approx e^{-2\kappa L}$?`,
          options: [
            {
              label: r`Cai pela metade ($T/2$)`,
              feedback: r`A dependência não é linear em $L$, e sim **exponencial** ($e^{-2\kappa L}$).`,
            },
            {
              label: r`Eleva-se ao quadrado ($T^2$), caindo drasticamente`,
              correct: true,
              feedback: r`Perfeito! $e^{-2\kappa(2L)} = \left(e^{-2\kappa L}\right)^2 = T^2$. Se antes era $T = 10^{-3}$, após dobrar a espessura vira $10^{-6}$!`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Razão $E_2/E_1$ na caixa.`, r`$n^2$.`, [r`$4$.`], r`$4$`),
      ex(r`Caixa duas vezes mais larga: $E_1$?`, r`$1/L^2$.`, [r`$\frac14$.`], r`Cai para $1/4$`),
      ex(r`Quantos nós internos tem $\psi_3$ na caixa?`, r`$n-1$.`, [r`$2$.`], r`$2$`),
      ex(r`A partícula na caixa pode ter energia zero?`, r`$n\ge1$.`, [r`Não; o mínimo é $E_1>0$.`], r`Não`),
      ex(r`Níveis do oscilador harmônico: espaçamento?`, r`$\hbar\omega$.`, [r`Constante.`], r`$\hbar\omega$, igual entre todos`),
    ],
    [
      ex(r`Elétron numa caixa de $1$ nm: $E_1$.`, r`$E\propto1/L^2$ a partir de $37{,}6$ eV para $0{,}1$ nm.`, [r`$\frac{37{,}6}{100}$.`], r`$\approx0{,}376$ eV`),
      ex(r`Fóton emitido de $n=2$ para $n=1$ nessa caixa de $1$ nm.`, r`$3E_1$.`, [r`$1{,}13$ eV; $\frac{1240}{1{,}13}$.`], r`$\approx1100$ nm`),
      ex(r`Probabilidade de achar a partícula no estado $n=1$ entre $0$ e $L/2$.`, r`Simetria.`, [r`Metade.`], r`$50\%$`),
      ex(r`Energia de ponto zero de um oscilador com $\omega=10^{14}$ rad/s.`, r`$\frac12\hbar\omega$.`, [r`$5{,}3\times10^{-21}$ J.`], r`$\approx0{,}033$ eV`),
      ex(r`O que acontece com o tunelamento se a barreira dobra de espessura?`, r`$e^{-2\kappa L}$.`, [r`O expoente dobra: $T\to T^2$.`], r`A probabilidade cai muito (eleva-se ao quadrado)`),
    ],
    [
      ex(r`Verifique que $\psi_n$ satisfaz a equação de Schrödinger com $U=0$.`, r`Derive duas vezes.`, [r`$\psi''=-\left(\frac{n\pi}L\right)^2\psi$; $E=\frac{\hbar^2}{2m}\frac{n^2\pi^2}{L^2}=\frac{n^2h^2}{8mL^2}$.`], r`Satisfaz com $E_n=n^2h^2/(8mL^2)$`),
      ex(r`Probabilidade de achar a partícula entre $0$ e $L/4$ no estado $n=1$.`, r`$\frac2L\int_0^{L/4}\sin^2\frac{\pi x}{L}dx$.`, [r`$\frac2L\left[\frac x2-\frac{L}{4\pi}\sin\frac{2\pi x}L\right]_0^{L/4}=\frac14-\frac{1}{2\pi}$.`], r`$\approx9{,}1\%$`),
      ex(r`Elétron de $1$ eV numa barreira de $5$ eV e $0{,}5$ nm. Probabilidade de tunelamento aproximada.`, r`$\kappa=\frac{\sqrt{2m\cdot4\text{ eV}}}{\hbar}$.`, [r`$\kappa=\frac{\sqrt{2\cdot9{,}11\times10^{-31}\cdot6{,}4\times10^{-19}}}{1{,}055\times10^{-34}}=1{,}02\times10^{10}$ m⁻¹.`, r`$e^{-2\cdot1{,}02\times10^{10}\cdot5\times10^{-10}}=e^{-10{,}2}$.`], r`$\approx4\times10^{-5}$`),
      ex(r`Mesma barreira para um próton.`, r`$\kappa\propto\sqrt m$: $43$ vezes maior.`, [r`$e^{-10{,}2\cdot43}$.`], r`$\approx10^{-190}$ (praticamente zero)`),
      ex(r`Por que o microscópio de tunelamento consegue "ver" átomos?`, r`$T$ muito sensível à distância.`, [r`A corrente de tunelamento cai cerca de dez vezes por $0{,}1$ nm; mede variações minúsculas de altura.`], r`A corrente depende exponencialmente da distância`),
    ],
    [
      ex(r`Mostre que $\psi_0=Ae^{-m\omega x^2/2\hbar}$ resolve o oscilador e ache a energia.`, r`Substitua com $U=\frac12m\omega^2x^2$.`, [r`$\psi''=\left(\frac{m^2\omega^2x^2}{\hbar^2}-\frac{m\omega}{\hbar}\right)\psi$.`, r`O termo em $x^2$ cancela com $U$; sobra $E=\frac12\hbar\omega$.`], r`$E_0=\frac12\hbar\omega$`),
      ex(r`Caixa tridimensional cúbica: degenerescência do primeiro estado excitado.`, r`$E\propto n_x^2+n_y^2+n_z^2$.`, [r`$(2,1,1)$, $(1,2,1)$, $(1,1,2)$.`], r`$3$`),
      ex(r`Por que estados de energia são quantizados num poço, mas não para uma partícula livre?`, r`Condições de contorno.`, [r`No poço, a função de onda precisa se anular (ou decair) nas bordas: só certos $\lambda$ cabem.`], r`O confinamento impõe condições de contorno`),
      ex(r`Decaimento alfa: por que meias-vidas variam de microssegundos a bilhões de anos?`, r`Tunelamento exponencial.`, [r`A alfa atravessa a barreira de Coulomb por tunelamento; pequenas mudanças de energia mudam muito o expoente.`], r`A probabilidade de tunelamento é exponencialmente sensível à energia`),
      ex(r`Valor esperado de $x$ para qualquer $\psi_n$ da caixa.`, r`$|\psi_n|^2$ simétrico em torno de $L/2$.`, [r`$\langle x\rangle=\int_0^Lx|\psi_n|^2dx=\frac L2$.`], r`$L/2$`),
    ],
  ],
  moreTopics: [],
};
