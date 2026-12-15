import type { Lesson } from "../types";

const r = String.raw;

/** Razão e Proporção, da Matemática Básica da Estácio. */
export const razaoEProporcao: Lesson = {
  slug: "razao-e-proporcao",
  title: "Razão e Proporção",
  summary:
    "Razões, proporções, grandezas direta e inversamente proporcionais, regra de três simples e composta e escalas.",
  goals: [
    "montar e resolver proporções",
    "decidir se duas grandezas são direta ou inversamente proporcionais",
    "resolver regras de três simples e compostas",
  ],
  sections: [
    {
      id: "razao",
      title: "Razão e proporção",
      blocks: [
        {
          type: "text",
          text: r`A **razão** entre $a$ e $b$ é o quociente $\frac ab$: compara duas quantidades. Uma **proporção** é uma igualdade entre duas razões, $\frac ab=\frac cd$, e nela vale o **produto cruzado**: $a\cdot d=b\cdot c$.`,
        },
        {
          type: "example",
          statement: r`Resolva $\dfrac x4=\dfrac68$.`,
          steps: [r`$8x=24$.`],
          answer: r`$x=3$`,
        },
        {
          type: "text",
          text: r`Uma **escala** é uma razão entre medida no desenho e medida real: $1:100\,000$ quer dizer que $1$ cm no mapa vale $100\,000$ cm $=1$ km.`,
        },
      ],
    },
    {
      id: "regra-de-tres",
      title: "Grandezas proporcionais e regra de três",
      blocks: [
        {
          type: "list",
          items: [
            r`**Diretamente proporcionais:** uma dobra, a outra dobra (quantidade e preço). A razão $\frac yx$ é constante.`,
            r`**Inversamente proporcionais:** uma dobra, a outra cai pela metade (velocidade e tempo de viagem). O produto $x\cdot y$ é constante.`,
          ],
        },
        {
          type: "example",
          statement: r`$4$ operários fazem um muro em $12$ dias. Quantos dias levam $6$ operários?`,
          steps: [
            r`Mais operários, menos dias: inversamente proporcionais.`,
            r`$4\cdot12=6\cdot x$.`,
          ],
          answer: r`$8$ dias`,
        },
        {
          type: "warning",
          text: r`Antes de multiplicar cruzado, pergunte: "se uma aumenta, a outra aumenta ou diminui?". Na **regra de três composta**, faça essa pergunta para cada grandeza em relação à incógnita, uma de cada vez.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual a razão entre $12$ e $18$, simplificada?`,
        hint: r`Divida os dois por $6$.`,
        steps: [r`$\frac{12}{18}=\frac23$.`],
        answer: r`$\dfrac23$`,
      },
      {
        statement: r`Num mapa na escala $1:100\,000$, duas cidades estão a $5$ cm. Qual a distância real?`,
        hint: r`$5\cdot100\,000$ cm.`,
        steps: [r`$500\,000$ cm $=5$ km.`],
        answer: r`$5$ km`,
      },
      {
        statement: r`Resolva $\dfrac{3}{x}=\dfrac{9}{12}$.`,
        hint: r`Produto cruzado.`,
        steps: [r`$9x=36$.`],
        answer: r`$x=4$`,
      },
    ],
    [
      {
        statement: r`$3$ kg de feijão custam $12$ reais. Quanto custam $7$ kg?`,
        hint: r`Diretamente proporcional.`,
        steps: [r`$\frac{12}3=4$ reais por kg; $7\cdot4$.`],
        answer: r`$28$ reais`,
      },
      {
        statement: r`Divida $300$ em partes diretamente proporcionais a $2$ e $3$.`,
        hint: r`São $5$ partes iguais de $60$.`,
        steps: [r`$2\cdot60$ e $3\cdot60$.`],
        answer: r`$120$ e $180$`,
      },
      {
        statement: r`Um carro a $80$ km/h faz uma viagem em $3$ h. Quanto tempo leva a $120$ km/h?`,
        hint: r`Inversamente proporcional.`,
        steps: [r`$80\cdot3=120\cdot t$.`],
        answer: r`$2$ h`,
      },
    ],
    [
      {
        statement: r`$5$ máquinas fazem $400$ peças em $8$ horas. Quantas peças $8$ máquinas fazem em $6$ horas?`,
        hint: r`Peças crescem com máquinas e com horas.`,
        steps: [r`$400\cdot\frac85\cdot\frac68$.`],
        answer: r`$480$ peças`,
      },
      {
        statement: r`Uma receita usa $3$ xícaras de farinha para $2$ ovos. Com $5$ ovos, quantas xícaras?`,
        hint: r`$\frac32=\frac x5$.`,
        steps: [r`$2x=15$.`],
        answer: r`$7{,}5$ xícaras`,
      },
      {
        statement: r`Um suco concentrado se dilui na razão $1:4$ (suco : água). Quanto concentrado vai em $2$ L de bebida pronta?`,
        hint: r`São $5$ partes no total.`,
        steps: [r`$\frac15\cdot2$.`],
        answer: r`$0{,}4$ L`,
      },
    ],
    [
      {
        statement: r`Divida $1100$ em partes inversamente proporcionais a $2$, $3$ e $6$.`,
        hint: r`Inversamente a $2,3,6$ é diretamente a $\frac12,\frac13,\frac16$, ou seja, a $3,2,1$.`,
        steps: [r`$6$ partes de $\frac{1100}6$: $3\cdot\frac{1100}6$, $2\cdot\frac{1100}6$ e $\frac{1100}6$.`],
        answer: r`$550$, $\approx366{,}7$ e $\approx183{,}3$`,
      },
      {
        statement: r`$6$ pedreiros, trabalhando $8$ h por dia, levantam um muro em $10$ dias. Em quantos dias $4$ pedreiros, trabalhando $10$ h por dia, levantam o mesmo muro?`,
        hint: r`Dias são inversamente proporcionais a pedreiros e a horas por dia.`,
        steps: [r`$10\cdot\frac64\cdot\frac8{10}$.`],
        answer: r`$12$ dias`,
      },
      {
        statement: r`Mostre que, se $\dfrac ab=\dfrac cd$, então $\dfrac{a+c}{b+d}$ também é igual a essa razão.`,
        hint: r`Chame $\frac ab=\frac cd=k$.`,
        steps: [r`$a=kb$ e $c=kd$, então $\dfrac{a+c}{b+d}=\dfrac{k(b+d)}{b+d}=k$.`],
        answer: r`$\dfrac{a+c}{b+d}=\dfrac ab$`,
      },
    ],
  ],
  moreTopics: ["Razão e proporção", "Regra de três"],
};
