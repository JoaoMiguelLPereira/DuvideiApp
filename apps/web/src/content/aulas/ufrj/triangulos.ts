import type { Lesson } from "../types";

const r = String.raw;

export const triangulos: Lesson = {
  slug: "triangulos",
  title: "Triângulos e suas propriedades",
  summary: "Pitágoras, semelhança, razões trigonométricas, leis dos senos e cossenos e área.",
  goals: [
    "Usar Pitágoras e semelhança de triângulos",
    "Usar seno, cosseno e tangente no triângulo retângulo",
    "Aplicar as leis dos senos e dos cossenos",
    "Calcular áreas de várias formas",
  ],
  sections: [
    {
      id: "ideia-geral",
      title: "Por que quase toda geometria vira um triângulo?",
      blocks: [
        {
          type: "text",
          text: r`O triângulo é o "tijolo" básico da geometria: qualquer polígono pode ser fatiado em triângulos, e ele é a única figura plana rígida (se você fixa os três lados, os ângulos não mudam). Em qualquer triângulo, a **soma dos três ângulos internos vale sempre $180^\circ$** — então, descobrindo dois ângulos, o terceiro sai na hora por subtração.`,
        },
        {
          type: "intuition",
          title: "A regra da correspondência entre lados e ângulos",
          text: r`Chamamos os vértices (e ângulos) de $A$, $B$ e $C$, e colocamos o lado $a$ **de frente** para o ângulo $A$, o lado $b$ de frente para $B$ e o lado $c$ de frente para $C$. Quanto maior o ângulo de abertura, maior tem que ser o lado oposto a ele — portanto, o **maior lado** fica sempre oposto ao **maior ângulo**.`,
        },
        {
          type: "list",
          items: [
            r`**Triângulo retângulo (tem um ângulo de $90^\circ$):** o caminho mais curto usa Pitágoras e $\sen$, $\cos$, $\tg$.`,
            r`**Triângulos com os mesmos ângulos:** use **semelhança** (regra de três entre lados correspondentes).`,
            r`**Triângulo qualquer (sem $90^\circ$ garantido):** use a **Lei dos senos** ou a **Lei dos cossenos**, além das fórmulas gerais de **área**.`,
          ],
        },
      ],
    },
    {
      id: "retangulo",
      title: "Triângulo retângulo",
      blocks: [
        {
          type: "text",
          text: r`Quando o triângulo tem um ângulo reto ($90^\circ$), os outros dois ângulos são agudos e somam $90^\circ$. Nesse triângulo especial, o maior lado — sempre o que fica **de frente para o ângulo de $90^\circ$** — se chama **hipotenusa**. Os outros dois lados, que formam o "L" do ângulo reto, são os **catetos**.`,
        },
        {
          type: "formula",
          title: "Teorema de Pitágoras (liga os três lados)",
          text: r`$$a^2 = b^2 + c^2$$ Aqui, **$a$ é obrigatoriamente a hipotenusa**, e $b$ e $c$ são os dois catetos. Use Pitágoras sempre que você conhecer dois lados de um triângulo retângulo e quiser descobrir o terceiro (dica: ternos como $3, 4, 5$ e seus múltiplos como $6, 8, 10$ aparecem o tempo todo em prova).`,
        },
        {
          type: "formula",
          title: "Razões trigonométricas (ligam lados e ângulos agudos)",
          text: r`$$\sen\alpha = \frac{\text{cateto oposto}}{\text{hipotenusa}} \qquad \cos\alpha = \frac{\text{cateto adjacente}}{\text{hipotenusa}} \qquad \tg\alpha = \frac{\text{cateto oposto}}{\text{cateto adjacente}}$$ Para um ângulo agudo $\alpha$: **cateto oposto** é o cateto que está do outro lado (sem encostar em $\alpha$); **cateto adjacente** é o cateto que encosta em $\alpha$ e ajuda a formar o ângulo.`,
        },
        {
          type: "intuition",
          title: "Por que seno e cosseno são sempre menores que 1 aqui?",
          text: r`Como a hipotenusa é o maior lado do triângulo retângulo, dividir qualquer cateto pela hipotenusa sempre dá um número entre $0$ e $1$. Além disso, como o cateto oposto a um ângulo agudo $\alpha$ é exatamente o cateto adjacente ao outro ângulo agudo ($90^\circ - \alpha$), temos $\sen\alpha = \cos(90^\circ - \alpha)$ — é por isso que $\sen 30^\circ = \cos 60^\circ = \tfrac12$.`,
        },
        {
          type: "formula",
          title: "Tabela dos ângulos notáveis",
          text: r`$$\begin{array}{c|c|c|c} \alpha & 30^\circ & 45^\circ & 60^\circ \\\hline \sen\alpha & \dfrac{1}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{\sqrt{3}}{2} \\[8pt] \cos\alpha & \dfrac{\sqrt{3}}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{1}{2} \\[8pt] \tg\alpha & \dfrac{\sqrt{3}}{3} & 1 & \sqrt{3} \end{array}$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando os catetos pela hipotenusa e ângulo",
          open: true,
          statement: r`Uma rampa reta de $12$ m de comprimento sobe formando um ângulo de $30^\circ$ com o chão horizontal. Qual é a altura alcançada no final da rampa e qual é a distância horizontal percorrida?`,
          understand: r`A rampa, o chão e a vertical no final formam um triângulo retângulo. A própria rampa ($12$ m) está oposta ao ângulo reto no chão, então ela é a **hipotenusa**. Queremos a altura (oposta ao ângulo de $30^\circ$) e a distância horizontal (adjacente a $30^\circ$).`,
          steps: [
            r`**Identifique os lados em relação a $\alpha = 30^\circ$:** hipotenusa $= 12$, altura $h = \text{cateto oposto}$ e distância horizontal $d = \text{cateto adjacente}$.`,
            r`**Calcule a altura $h$ com o seno** (que junta oposto e hipotenusa): $$\sen 30^\circ = \frac{h}{12} \implies \frac{1}{2} = \frac{h}{12} \implies h = 6\text{ m}.$$`,
            r`**Calcule a distância $d$ com o cosseno** (que junta adjacente e hipotenusa): $$\cos 30^\circ = \frac{d}{12} \implies \frac{\sqrt{3}}{2} = \frac{d}{12} \implies d = 6\sqrt{3}\text{ m}.$$`,
            r`**Checagem rápida com Pitágoras:** $6^2 + (6\sqrt{3})^2 = 36 + 108 = 144 = 12^2$. Tudo bate!`,
          ],
          answer: r`Altura de $6$ m e distância horizontal de $6\sqrt{3}$ m`,
          pitfalls: [
            r`Colocar o cateto no lugar da hipotenusa na fórmula de Pitágoras: sempre cheque primeiro qual lado está de frente para o ângulo de $90^\circ$.`,
            r`Confundir cateto oposto com "lado vertical": se você mudar para o outro ângulo agudo do triângulo, quem era oposto vira adjacente.`,
          ],
          takeaway: r`Tem hipotenusa e ângulo? Oposto é $\text{hip}\cdot\sen\alpha$ e adjacente é $\text{hip}\cdot\cos\alpha$. Tem os dois catetos e quer relacionar com o ângulo? Use $\tg\alpha$.`,
        },
        {
          type: "warning",
          text: r`Pitágoras e as definições $\sen\alpha = \text{oposto}/\text{hipotenusa}$, $\cos\alpha = \text{adjacente}/\text{hipotenusa}$ só valem quando existe um **ângulo de $90^\circ$**. Se o triângulo não for retângulo, pule direto para as leis dos senos e dos cossenos.`,
        },
        {
          type: "checkpoint",
          question: r`Em um triângulo retângulo, você conhece o ângulo agudo $\alpha$ e o cateto **adjacente** a ele, e quer descobrir o cateto **oposto**. Qual razão trigonométrica liga esses dois lados diretamente?`,
          options: [
            {
              label: r`Seno ($\sen\alpha$)`,
              feedback: r`O seno usa cateto oposto e **hipotenusa**, mas aqui não conhecemos a hipotenusa nem queremos achá-la agora.`,
            },
            {
              label: r`Cosseno ($\cos\alpha$)`,
              feedback: r`O cosseno liga cateto adjacente e **hipotenusa** — não envolve o cateto oposto que você quer descobrir.`,
            },
            {
              label: r`Tangente ($\tg\alpha$)`,
              correct: true,
              feedback: r`Isso mesmo! $\tg\alpha = \dfrac{\text{oposto}}{\text{adjacente}}$ conecta diretamente os dois catetos, sem precisar passar pela hipotenusa.`,
            },
          ],
        },
      ],
    },
    {
      id: "semelhanca",
      title: "Semelhança",
      blocks: [
        {
          type: "text",
          text: r`Dois triângulos são **semelhantes** quando têm exatamente os mesmos ângulos internos. Geometricamente, um é uma cópia ampliada ou reduzida do outro — o formato é idêntico, só muda a escala. Como a soma dos ângulos é $180^\circ$, basta conferir que **dois ângulos são iguais** para ter certeza de que o terceiro também é.`,
        },
        {
          type: "intuition",
          title: "Mesma forma significa mesma proporção",
          text: r`Se você dá um zoom de $5\times$ num triângulo, todos os ângulos continuam iguais, e todo lado é multiplicado por $5$. Isso quer dizer que a razão entre lados correspondentes — isto é, lados que ficam **opostos aos mesmos ângulos** — é sempre a mesma constante $k$.`,
        },
        {
          type: "recipe",
          title: "Como montar a proporção sem errar a ordem",
          steps: [
            r`**Garanta a semelhança:** procure dois pares de ângulos iguais (ex.: dois ângulos de $90^\circ$ e um ângulo em comum, ou retas paralelas criando ângulos correspondentes iguais).`,
            r`**Pareie lados opostos a ângulos iguais:** nunca compare um lado com outro só porque ambos estão "de pé" ou "deitados" sem checar qual ângulo cada um enfrenta.`,
            r`**Mantenha o mesmo sentido na fração:** se você escreveu $\dfrac{\text{grande}}{\text{pequeno}}$ de um lado da igualdade, escreva $\dfrac{\text{grande}}{\text{pequeno}}$ do outro lado também.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Medindo um prédio pela sombra",
          open: true,
          statement: r`Um poste de $4$ m faz sombra de $3$ m. No mesmo instante, um prédio faz sombra de $15$ m. Qual é a altura do prédio?`,
          understand: r`No mesmo instante, os raios do Sol chegam paralelos, formando o mesmo ângulo com o chão para o poste e para o prédio. Como ambos formam $90^\circ$ com o solo, os dois triângulos retângulos (objeto + sombra) têm dois ângulos iguais e são semelhantes.`,
          steps: [
            r`**Identifique os lados correspondentes:** a altura do prédio ($h$) corresponde à altura do poste ($4$ m), pois ambas estão opostas ao ângulo do raio solar; a sombra do prédio ($15$ m) corresponde à sombra do poste ($3$ m).`,
            r`**Monte a proporção** mantendo $\dfrac{\text{prédio}}{\text{poste}}$ nos dois lados (ou $\dfrac{\text{altura}}{\text{sombra}}$ nos dois lados): $$\frac{h}{4} = \frac{15}{3}.$$`,
            r`**Resolva a equação:** como $\dfrac{15}{3} = 5$, a escala de ampliação é $5\times$, logo: $$h = 4 \cdot 5 = 20\text{ m}.$$`,
          ],
          answer: r`$20$ m`,
          pitfalls: [
            r`Inverter uma das frações e escrever $\dfrac{h}{4} = \dfrac{3}{15}$ — isso daria um prédio menor que o poste mesmo tendo sombra $5$ vezes maior! Sempre faça esse teste de bom senso no final.`,
          ],
          takeaway: r`Descobriu o fator de escala entre as sombras ($15 \div 3 = 5$)? Multiplique todas as medidas lineares por esse mesmo fator.`,
        },
        {
          type: "compare",
          title: "Cuidado clássico: como a escala afeta lados vs. áreas",
          left: {
            label: "Medidas lineares (lados, alturas, perímetros)",
            tone: "neutral",
            items: [
              r`Multiplicam pelo fator de escala $k$.`,
              r`Se os lados dobram ($k = 2$), a altura e o perímetro também dobram ($2\times$).`,
            ],
          },
          right: {
            label: "Áreas",
            tone: "bad",
            items: [
              r`NÃO multiplicam por $k$, e sim por **$k^2$**!`,
              r`Se os lados dobram ($k = 2$), a área fica **$4$ vezes maior** ($2^2 = 4$).`,
            ],
          },
        },
      ],
    },
    {
      id: "leis",
      title: "Leis dos senos e dos cossenos",
      blocks: [
        {
          type: "text",
          text: r`E quando o triângulo **não** tem ângulo de $90^\circ$? Nesse caso, não existem hipotenusa nem catetos fixos, mas continuamos conseguindo relacionar lados e ângulos com duas leis gerais — válidas para **qualquer** triângulo, com lado $a$ oposto ao ângulo $A$, lado $b$ oposto a $B$ e lado $c$ oposto a $C$.`,
        },
        {
          type: "formula",
          title: "Lei dos senos",
          text: r`$$\frac{a}{\sen A} = \frac{b}{\sen B} = \frac{c}{\sen C} = 2R$$ Aqui $R$ é o raio da **circunferência circunscrita** (o círculo que passa pelos três vértices do triângulo). A razão entre qualquer lado e o seno do ângulo oposto a ele é sempre constante.`,
        },
        {
          type: "formula",
          title: "Lei dos cossenos",
          text: r`$$a^2 = b^2 + c^2 - 2bc\cos A$$ O mesmo padrão vale isolando qualquer um dos outros lados (por exemplo, $b^2 = a^2 + c^2 - 2ac\cos B$): o lado isolado à esquerda é sempre o que está **de frente** para o ângulo usado no $\cos$ à direita.`,
        },
        {
          type: "intuition",
          title: "Pitágoras mora dentro da Lei dos cossenos",
          text: r`Teste colocar $A = 90^\circ$ na Lei dos cossenos: como $\cos 90^\circ = 0$, o termo $-2bc\cos A$ zera e sobra $a^2 = b^2 + c^2$! E se $A$ for obtuso ($A > 90^\circ$), $\cos A$ fica negativo, então $-2bc\cos A$ vira positivo e empurra $a$ para ficar ainda maior.`,
        },
        {
          type: "compare",
          title: "Qual das duas leis usar?",
          left: {
            label: "Use a Lei dos senos quando...",
            tone: "neutral",
            items: [
              r`Você já tem (ou consegue achar por $180^\circ$) um **par completo** de lado e ângulo oposto (ex.: $a$ e $A$).`,
              r`Você conhece dois ângulos e um lado, ou quer relacionar um lado e seu ângulo oposto com o raio $R$.`,
            ],
          },
          right: {
            label: "Use a Lei dos cossenos quando...",
            tone: "neutral",
            items: [
              r`Você conhece **dois lados e o ângulo entre eles** (formato "L", ex.: $b$, $c$ e o ângulo $A$).`,
              r`Você conhece os **três lados** ($a$, $b$, $c$) e precisa descobrir um dos ângulos.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Achando o terceiro lado pela Lei dos cossenos",
          open: true,
          statement: r`Num triângulo, $b=5$, $c=8$ e o ângulo entre eles é $A=60^\circ$. Ache $a$.`,
          understand: r`Conhecemos dois lados ($b$ e $c$) e o ângulo formado exatamente entre eles ($A$, que fica oposto ao lado $a$ procurado). Não temos nenhum par completo lado-ângulo oposto, então o caminho direto é a **Lei dos cossenos**.`,
          steps: [
            r`**Escreva a Lei dos cossenos isolando $a^2$** (lado oposto a $A = 60^\circ$): $$a^2 = b^2 + c^2 - 2bc\cos A.$$`,
            r`**Substitua os valores** ($b=5$, $c=8$ e $\cos 60^\circ = \tfrac12$): $$a^2 = 5^2 + 8^2 - 2\cdot 5\cdot 8\cdot \frac{1}{2}.$$`,
            r`**Resolva respeitando a multiplicação antes da subtração:** $$a^2 = 25 + 64 - 40 = 89 - 40 = 49.$$`,
            r`**Extraia a raiz positiva** (lado de triângulo é sempre positivo): $a = \sqrt{49} = 7$.`,
          ],
          answer: r`$a=7$`,
          pitfalls: [
            r`Fazer $25 + 64 - 80$ antes de multiplicar por $\cos 60^\circ$: o termo $2bc\cos A$ é um produto único e precisa ser calculado antes de subtrair de $b^2+c^2$.`,
          ],
          takeaway: r`Tem dois lados e o ângulo entre eles? Lei dos cossenos resolve em uma linha.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Achando um lado pela Lei dos senos",
          open: true,
          statement: r`Num triângulo, $A = 30^\circ$, $B = 45^\circ$ e $a = 6$. Calcule o comprimento do lado $b$.`,
          understand: r`Temos dois ângulos ($A$ e $B$) e um par completo formado pelo lado $a$ e seu ângulo oposto $A$. Queremos o lado $b$, oposto a $B$. Cenário clássico da **Lei dos senos**.`,
          steps: [
            r`**Monte a igualdade entre os pares $(a, A)$ e $(b, B)$:** $$\frac{a}{\sen A} = \frac{b}{\sen B} \implies \frac{6}{\sen 30^\circ} = \frac{b}{\sen 45^\circ}.$$`,
            r`**Substitua os valores notáveis** ($\sen 30^\circ = \tfrac12$ e $\sen 45^\circ = \tfrac{\sqrt2}{2}$): $$\frac{6}{1/2} = \frac{b}{\sqrt{2}/2}.$$`,
            r`**Simplifique e isole $b$:** o lado esquerdo vale $6 \cdot 2 = 12$, logo: $$b = 12 \cdot \frac{\sqrt{2}}{2} = 6\sqrt{2}.$$`,
          ],
          answer: r`$b = 6\sqrt{2}$`,
          takeaway: r`Repare na checagem de coerência: como $B = 45^\circ > A = 30^\circ$, o lado $b = 6\sqrt{2} \approx 8{,}5$ tinha mesmo que ser maior que $a = 6$.`,
        },
        {
          type: "formula",
          title: "Três jeitos de calcular a área de um triângulo",
          text: r`$$A = \frac{b\cdot h}{2} = \frac{1}{2}\,ab\sen C = \sqrt{s(s-a)(s-b)(s-c)} \qquad \left(s = \frac{a+b+c}{2}\right)$$ Use $\frac{bh}{2}$ quando a altura estiver dada; use $\frac{1}{2}ab\sen C$ quando tiver **dois lados e o ângulo entre eles** (porque a altura relativa a $b$ vale $h = a\sen C$); e use a **fórmula de Heron** com o semiperímetro $s$ quando souber apenas os **três lados**.`,
        },
        {
          type: "warning",
          text: r`Atenção aos ângulos obtusos ($90^\circ < \theta < 180^\circ$): o **seno continua positivo** ($\sen(180^\circ - \theta) = \sen\theta$), mas o **cosseno fica negativo** ($\cos(180^\circ - \theta) = -\cos\theta$). Por exemplo, $\sen 120^\circ = +\tfrac{\sqrt3}{2}$, enquanto $\cos 120^\circ = -\tfrac12$ — errar esse sinal na Lei dos cossenos muda completamente o resultado!`,
        },
        {
          type: "checkpoint",
          question: r`Em um triângulo, os lados $b = 4$ e $c = 7$ formam entre si um ângulo $A = 120^\circ$. Para encontrar o lado $a$, qual expressão está correta?`,
          options: [
            {
              label: r`$a^2 = 4^2 + 7^2$`,
              feedback: r`Pitágoras só vale quando $A = 90^\circ$. Aqui o ângulo é de $120^\circ$, então falta o termo $-2bc\cos 120^\circ$.`,
            },
            {
              label: r`$a^2 = 4^2 + 7^2 - 2\cdot 4\cdot 7\cdot\left(-\dfrac{1}{2}\right)$`,
              correct: true,
              feedback: r`Perfeito! Aplicando a Lei dos cossenos com $\cos 120^\circ = -\cos 60^\circ = -\tfrac12$, o sinal menos com menos soma $28$, dando $a^2 = 16 + 49 + 28 = 93$.`,
            },
            {
              label: r`$\dfrac{a}{\sen 120^\circ} = \dfrac{4}{\sen 7^\circ}$`,
              feedback: r`A Lei dos senos precisa de um ângulo oposto conhecido para um dos lados — $7$ é um comprimento, não um ângulo, e ainda não sabemos $B$ nem $C$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Os catetos de um triângulo retângulo medem $6$ e $8$. Quanto mede a hipotenusa?`,
        hint: r`Pitágoras.`,
        steps: [r`$\sqrt{36+64}$.`],
        answer: r`$10$`,
      },
      {
        statement: r`Dois ângulos de um triângulo medem $50^\circ$ e $60^\circ$. Quanto mede o terceiro?`,
        hint: r`A soma é $180^\circ$.`,
        steps: [r`$180-50-60$.`],
        answer: r`$70^\circ$`,
      },
      {
        statement: r`A hipotenusa de um triângulo retângulo mede $10$ e um ângulo agudo mede $30^\circ$. Ache os catetos.`,
        hint: r`Oposto $=10\sen30^\circ$ e adjacente $=10\cos30^\circ$.`,
        steps: [r`$10\cdot\frac12$ e $10\cdot\frac{\sqrt3}2$.`],
        answer: r`$5$ e $5\sqrt3$`,
      },
      {
        statement: r`Qual é a área de um triângulo de base $6$ e altura $4$?`,
        hint: r`$\frac{bh}2$.`,
        steps: [r`$\frac{6\cdot4}2$.`],
        answer: r`$12$`,
      },
    ],
    [
      {
        statement: r`De uma janela a $12$ m de altura, vê-se a base de uma árvore sob um ângulo de depressão de $45^\circ$. A que distância a árvore está do prédio?`,
        hint: r`Com $45^\circ$, os catetos são iguais.`,
        steps: [r`$\tg45^\circ=\dfrac{12}{d}=1$.`],
        answer: r`$12$ m`,
      },
      {
        statement: r`Num triângulo, dois lados medem $5$ e $6$, e o ângulo entre eles mede $30^\circ$. Qual é a área?`,
        hint: r`$\frac12ab\sen C$.`,
        steps: [r`$\frac12\cdot5\cdot6\cdot\frac12$.`],
        answer: r`$7{,}5$`,
      },
      {
        statement: r`Um triângulo tem lados $3$, $4$ e $5$. Ele é retângulo? Qual é o maior ângulo?`,
        hint: r`Teste Pitágoras no maior lado.`,
        steps: [r`$9+16=25$: vale Pitágoras.`],
        answer: r`É retângulo; o maior ângulo mede $90^\circ$`,
      },
    ],
    [
      {
        statement: r`Num triângulo, $a=4$, $A=30^\circ$ e $B=45^\circ$. Ache $b$.`,
        hint: r`Lei dos senos.`,
        steps: [r`$b=\dfrac{a\sen B}{\sen A}=\dfrac{4\cdot\frac{\sqrt2}2}{\frac12}$.`],
        answer: r`$b=4\sqrt2$`,
      },
      {
        statement: r`Use a fórmula de Heron para a área do triângulo de lados $13$, $14$ e $15$.`,
        hint: r`$s=21$.`,
        steps: [r`$\sqrt{21\cdot8\cdot7\cdot6}=\sqrt{7056}$.`],
        answer: r`$84$`,
      },
      {
        statement: r`Ache a altura e a área do triângulo equilátero de lado $6$.`,
        hint: r`A altura divide a base ao meio: Pitágoras com $6$ e $3$.`,
        steps: [r`$h=\sqrt{36-9}=3\sqrt3$. Área $\frac{6\cdot3\sqrt3}2$.`],
        answer: r`Altura $3\sqrt3$ e área $9\sqrt3$`,
      },
    ],
    [
      {
        statement: r`Uma escada de $5$ m está apoiada numa parede, com o pé a $3$ m dela. O topo escorrega $1$ m para baixo. Quanto o pé se afasta?`,
        hint: r`Antes, o topo estava a $4$ m de altura.`,
        steps: [
          r`Antes: topo a $\sqrt{25-9}=4$ m. Depois: topo a $3$ m, e o pé a $\sqrt{25-9}=4$ m.`,
          r`O pé foi de $3$ m para $4$ m.`,
        ],
        answer: r`$1$ m`,
      },
      {
        statement: r`Um paralelogramo tem lados $3$ e $5$, com um ângulo de $60^\circ$. Quanto medem as diagonais?`,
        hint: r`Lei dos cossenos com $60^\circ$ e com $120^\circ$.`,
        steps: [
          r`$d_1^2=9+25-2\cdot15\cos60^\circ=19$.`,
          r`$d_2^2=9+25-2\cdot15\cos120^\circ=49$.`,
        ],
        answer: r`$\sqrt{19}$ e $7$`,
      },
      {
        statement: r`Num triângulo, o lado $a=6$ é oposto a um ângulo de $30^\circ$. Qual é o raio da circunferência circunscrita?`,
        hint: r`$\frac a{\sen A}=2R$.`,
        steps: [r`$2R=\dfrac6{1/2}=12$.`],
        answer: r`$R=6$`,
      },
    ],
  ],
  moreTopics: [],
};
