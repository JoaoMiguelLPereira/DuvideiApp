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
      id: "retangulo",
      title: "Triângulo retângulo",
      blocks: [
        {
          type: "text",
          text: r`A soma dos ângulos internos de qualquer triângulo é $180^\circ$. No triângulo retângulo, os lados se ligam pelo **teorema de Pitágoras**, e os ângulos agudos, pelas razões trigonométricas.`,
        },
        {
          type: "formula",
          title: "Pitágoras e razões",
          text: r`$$a^2=b^2+c^2\qquad \tg\alpha=\frac{\text{oposto}}{\text{adjacente}}$$ $$\sen\alpha=\frac{\text{oposto}}{\text{hipotenusa}}\qquad \cos\alpha=\frac{\text{adjacente}}{\text{hipotenusa}}$$`,
        },
        {
          type: "formula",
          title: "Valores notáveis",
          text: r`$$\sen30^\circ=\tfrac12\qquad \sen45^\circ=\tfrac{\sqrt2}2\qquad \sen60^\circ=\tfrac{\sqrt3}2$$ $$\cos30^\circ=\tfrac{\sqrt3}2\qquad \cos45^\circ=\tfrac{\sqrt2}2\qquad \cos60^\circ=\tfrac12$$`,
        },
      ],
    },
    {
      id: "semelhanca",
      title: "Semelhança",
      blocks: [
        {
          type: "text",
          text: r`Dois triângulos com os mesmos ângulos são **semelhantes**: os lados correspondentes são proporcionais. É assim que se mede a altura de um prédio pela sombra.`,
        },
        {
          type: "example",
          statement: r`Um poste de $4$ m faz sombra de $3$ m. No mesmo instante, um prédio faz sombra de $15$ m. Qual é a altura do prédio?`,
          steps: [r`Os raios de sol são paralelos, então os triângulos são semelhantes: $\dfrac h{15}=\dfrac43$.`],
          answer: r`$20$ m`,
        },
      ],
    },
    {
      id: "leis",
      title: "Leis dos senos e dos cossenos",
      blocks: [
        {
          type: "text",
          text: r`Em qualquer triângulo, com lado $a$ oposto ao ângulo $A$, e assim por diante:`,
        },
        {
          type: "formula",
          title: "As duas leis",
          text: r`$$\frac{a}{\sen A}=\frac{b}{\sen B}=\frac{c}{\sen C}=2R\qquad\qquad a^2=b^2+c^2-2bc\cos A$$ $R$ é o raio da circunferência circunscrita. Lei dos senos: quando se conhecem dois ângulos. Lei dos cossenos: quando se conhecem dois lados e o ângulo entre eles, ou os três lados.`,
        },
        {
          type: "formula",
          title: "Área",
          text: r`$$A=\frac{b\cdot h}{2}=\frac12\,ab\sen C=\sqrt{s(s-a)(s-b)(s-c)}\quad\left(s=\tfrac{a+b+c}2,\ \text{fórmula de Heron}\right)$$`,
        },
        {
          type: "example",
          statement: r`Num triângulo, $b=5$, $c=8$ e o ângulo entre eles é $A=60^\circ$. Ache $a$.`,
          steps: [r`$a^2=25+64-2\cdot5\cdot8\cdot\frac12=49$.`],
          answer: r`$a=7$`,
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
