import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de Grandezas Físicas escritas para a Física 1 da UERJ: dimensões e
 * unidades e algarismos significativos.
 */

export const dimensoesEUnidades: Lesson = {
  slug: "dimensoes-e-unidades",
  title: "Dimensões e Unidades",
  summary:
    "Sistema Internacional, prefixos, conversão de unidades e análise dimensional para conferir e até descobrir fórmulas.",
  goals: [
    "usar as unidades do SI e os prefixos",
    "converter unidades sem errar o fator",
    "conferir fórmulas e achar expoentes por análise dimensional",
  ],
  sections: [
    {
      id: "si",
      title: "O Sistema Internacional",
      blocks: [
        {
          type: "text",
          text: r`Toda grandeza física é um **número com unidade**. No SI, a mecânica usa três unidades de base: **metro** (m) para comprimento, **quilograma** (kg) para massa e **segundo** (s) para tempo. As outras são derivadas: $1\ \text{N}=1\ \text{kg}\cdot\text{m/s}^2$, $1\ \text{J}=1\ \text{N}\cdot\text{m}$, $1\ \text{W}=1\ \text{J/s}$.`,
        },
        {
          type: "formula",
          title: "Prefixos mais usados",
          text: r`$$\text{G}=10^9\quad\text{M}=10^6\quad\text{k}=10^3\quad\text{c}=10^{-2}\quad\text{m}=10^{-3}\quad\mu=10^{-6}\quad\text{n}=10^{-9}$$`,
        },
        {
          type: "example",
          statement: r`Converta $72$ km/h para m/s.`,
          steps: [
            r`Multiplique por frações iguais a $1$: $72\ \frac{\text{km}}{\text{h}}\cdot\frac{1000\ \text{m}}{1\ \text{km}}\cdot\frac{1\ \text{h}}{3600\ \text{s}}$.`,
            r`$=\dfrac{72\,000}{3600}=20$.`,
          ],
          answer: r`$20$ m/s (atalho: km/h $\div3{,}6$ = m/s)`,
        },
        {
          type: "warning",
          text: r`Unidades ao quadrado ou ao cubo convertem com o fator ao quadrado ou ao cubo: $1\ \text{m}^2=10^4\ \text{cm}^2$ e $1\ \text{m}^3=10^6\ \text{cm}^3=1000$ L.`,
        },
      ],
    },
    {
      id: "dimensional",
      title: "Análise dimensional",
      blocks: [
        {
          type: "text",
          text: r`A **dimensão** diz de que tipo é a grandeza, sem olhar a unidade: $[L]$ comprimento, $[M]$ massa, $[T]$ tempo. Velocidade tem dimensão $[L][T]^{-1}$; força, $[M][L][T]^{-2}$.`,
        },
        {
          type: "list",
          items: [
            r`Só se somam ou igualam grandezas de **mesma dimensão**: uma fórmula com termos de dimensões diferentes está errada.`,
            r`Argumentos de $\sen$, $\exp$ e $\ln$ são **adimensionais**.`,
            r`Supondo $G=k\,A^aB^b\cdots$, igualar os expoentes de $L$, $M$ e $T$ dos dois lados dá um sistema para $a$, $b$, ... (o número $k$ fica de fora).`,
          ],
        },
        {
          type: "example",
          statement: r`O período de um pêndulo depende do comprimento $L$ e de $g$: $T=k\,L^ag^b$. Ache $a$ e $b$.`,
          steps: [
            r`$[T]=[L]^a\big([L][T]^{-2}\big)^b=[L]^{a+b}[T]^{-2b}$.`,
            r`$a+b=0$ e $-2b=1$: $b=-\frac12$, $a=\frac12$.`,
          ],
          answer: r`$T=k\sqrt{L/g}$ (a teoria dá $k=2\pi$)`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Converta $2{,}5$ km para metros e $3$ mm para metros.`,
        hint: r`k $=10^3$, m $=10^{-3}$.`,
        steps: [r`$2{,}5\cdot10^3=2500$ m e $3\cdot10^{-3}$ m.`],
        answer: r`$2500$ m e $3\cdot10^{-3}$ m`,
      },
      {
        statement: r`Qual é a dimensão da aceleração?`,
        hint: r`Velocidade dividida por tempo.`,
        steps: [r`$[L][T]^{-1}/[T]$.`],
        answer: r`$[L][T]^{-2}$`,
      },
      {
        statement: r`Converta $108$ km/h para m/s.`,
        hint: r`Divida por $3{,}6$.`,
        steps: [r`$108/3{,}6=30$.`],
        answer: r`$30$ m/s`,
      },
    ],
    [
      {
        statement: r`Converta $1$ g/cm³ para kg/m³.`,
        hint: r`$1\ \text{g}=10^{-3}$ kg e $1\ \text{cm}^3=10^{-6}\ \text{m}^3$.`,
        steps: [r`$\dfrac{10^{-3}}{10^{-6}}=10^3$.`],
        answer: r`$1000$ kg/m³`,
      },
      {
        statement: r`A fórmula $x=vt+at^2$ é dimensionalmente consistente?`,
        hint: r`Ache a dimensão de cada termo.`,
        steps: [r`$[vt]=[L]$ e $[at^2]=[L][T]^{-2}[T]^2=[L]$: todos são comprimentos.`],
        answer: r`Sim (a física exige $\frac12at^2$, mas a dimensão não vê o número)`,
      },
      {
        statement: r`Escreva o newton e o joule nas unidades de base do SI.`,
        hint: r`$F=ma$ e $W=Fd$.`,
        steps: [r`$1\ \text{N}=1\ \text{kg}\cdot\text{m}\cdot\text{s}^{-2}$ e $1\ \text{J}=1\ \text{kg}\cdot\text{m}^2\cdot\text{s}^{-2}$.`],
        answer: r`N $=$ kg·m/s² e J $=$ kg·m²/s²`,
      },
    ],
    [
      {
        statement: r`Na lei da gravitação $F=G\dfrac{m_1m_2}{r^2}$, quais são as unidades de $G$ no SI?`,
        hint: r`Isole $G=\frac{Fr^2}{m_1m_2}$.`,
        steps: [r`$\dfrac{\text{N}\cdot\text{m}^2}{\text{kg}^2}=\dfrac{\text{kg}\cdot\text{m}\cdot\text{s}^{-2}\cdot\text{m}^2}{\text{kg}^2}$.`],
        answer: r`N·m²/kg² $=$ m³·kg⁻¹·s⁻²`,
      },
      {
        statement: r`Quantos joules há em $1$ kWh?`,
        hint: r`$1$ kW $=1000$ J/s e $1$ h $=3600$ s.`,
        steps: [r`$1000\cdot3600$.`],
        answer: r`$3{,}6\cdot10^6$ J`,
      },
      {
        statement: r`Uma piscina de $10$ m $\times$ $5$ m $\times$ $2$ m tem quantos litros?`,
        hint: r`$1\ \text{m}^3=1000$ L.`,
        steps: [r`$100\ \text{m}^3\cdot1000$.`],
        answer: r`$10^5$ L`,
      },
    ],
    [
      {
        statement: r`A força de arrasto depende da densidade do ar $\rho$, da velocidade $v$ e da área $A$: $F=k\,\rho^av^bA^c$. Ache $a$, $b$ e $c$.`,
        hint: r`$[\rho]=[M][L]^{-3}$, $[A]=[L]^2$.`,
        steps: [
          r`$[M][L][T]^{-2}=[M]^a[L]^{-3a}[L]^b[T]^{-b}[L]^{2c}$.`,
          r`$M$: $a=1$. $T$: $b=2$. $L$: $-3+2+2c=1$, $c=1$.`,
        ],
        answer: r`$F=k\,\rho\,v^2A$`,
      },
      {
        statement: r`A velocidade de uma onda numa corda depende da tração $F$ e da densidade linear $\mu$ (kg/m). Ache a fórmula por análise dimensional.`,
        hint: r`$v=k\,F^a\mu^b$.`,
        steps: [
          r`$[L][T]^{-1}=\big([M][L][T]^{-2}\big)^a\big([M][L]^{-1}\big)^b$.`,
          r`$M$: $a+b=0$. $T$: $-2a=-1$. Então $a=\frac12$, $b=-\frac12$ (e $L$: $a-b=1$ confere).`,
        ],
        answer: r`$v=k\sqrt{F/\mu}$ (com $k=1$)`,
      },
      {
        statement: r`Estime a ordem de grandeza do número de batidas do coração numa vida de $80$ anos.`,
        hint: r`Uns $70$ batimentos por minuto.`,
        steps: [r`$70\cdot60\cdot24\cdot365\cdot80\approx2{,}9\cdot10^9$.`],
        answer: r`Ordem de $10^9$`,
      },
    ],
  ],
  moreTopics: ["Unidades de medida", "Análise dimensional", "Conversão de unidades"],
};

export const algarismosSignificativos: Lesson = {
  slug: "algarismos-significativos",
  title: "Algarismos Significativos",
  summary:
    "Quantos algarismos de uma medida são confiáveis, como arredondar e quantos algarismos manter depois de cada conta.",
  goals: [
    "contar algarismos significativos, inclusive os zeros",
    "arredondar resultados de multiplicações e de somas",
    "propagar incertezas simples",
  ],
  sections: [
    {
      id: "contar",
      title: "Contar algarismos significativos",
      blocks: [
        {
          type: "text",
          text: r`Os **algarismos significativos** de uma medida são os que se conhecem com certeza mais o primeiro duvidoso. Escrever $1{,}0$ m ou $1{,}00$ m não é a mesma coisa: a segunda medida é dez vezes mais precisa.`,
        },
        {
          type: "list",
          items: [
            r`Algarismos de $1$ a $9$ sempre contam.`,
            r`Zeros **entre** algarismos contam: $1005$ tem $4$.`,
            r`Zeros **à esquerda** não contam (só marcam a vírgula): $0{,}0045$ tem $2$.`,
            r`Zeros **à direita depois da vírgula** contam: $4{,}50$ tem $3$.`,
            r`Zeros à direita sem vírgula são ambíguos: $2300$ pode ter $2$, $3$ ou $4$. A notação científica resolve: $2{,}30\cdot10^3$ tem $3$.`,
          ],
        },
      ],
    },
    {
      id: "contas",
      title: "Algarismos nas contas",
      blocks: [
        {
          type: "formula",
          title: "Duas regras",
          text: r`**Multiplicação e divisão:** o resultado fica com o **menor número de algarismos significativos** entre os fatores. **Soma e subtração:** o resultado fica com o **menor número de casas decimais** entre as parcelas.`,
        },
        {
          type: "example",
          statement: r`Calcule a densidade de um objeto de $25{,}30$ g e $10{,}2$ cm³.`,
          steps: [
            r`$\dfrac{25{,}30}{10{,}2}=2{,}4804\ldots$`,
            r`Os dados têm $4$ e $3$ algarismos: o resultado fica com $3$.`,
          ],
          answer: r`$2{,}48$ g/cm³`,
        },
        {
          type: "warning",
          text: r`Arredonde só **no fim**. Arredondar em cada passo acumula erro. Guarde um ou dois algarismos a mais nas contas intermediárias.`,
        },
        {
          type: "formula",
          title: "Incerteza relativa",
          text: r`Para $x=x_0\pm\Delta x$, a incerteza relativa é $\frac{\Delta x}{x_0}$. Num produto ou quociente, as incertezas relativas se **somam**; numa potência $x^n$, a relativa é multiplicada por $n$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Quantos algarismos significativos tem $0{,}00450$?`,
        hint: r`Zeros à esquerda não contam; o zero final depois da vírgula conta.`,
        steps: [r`$4$, $5$ e o $0$ final.`],
        answer: r`$3$`,
      },
      {
        statement: r`Arredonde $3{,}14159$ para $3$ algarismos significativos.`,
        hint: r`O quarto algarismo é $1$.`,
        steps: [r`$3{,}14|159$: como $1<5$, fica $3{,}14$.`],
        answer: r`$3{,}14$`,
      },
      {
        statement: r`Quantos algarismos significativos tem $100{,}20$?`,
        hint: r`Zeros entre algarismos e zero final depois da vírgula contam.`,
        steps: [r`$1,0,0,2,0$.`],
        answer: r`$5$`,
      },
    ],
    [
      {
        statement: r`Calcule $12{,}5\times3{,}2$ com o número certo de algarismos.`,
        hint: r`$3{,}2$ tem só $2$.`,
        steps: [r`$40{,}0$ com $2$ algarismos: $40$, melhor escrito $4{,}0\cdot10^1$.`],
        answer: r`$4{,}0\cdot10^1$`,
      },
      {
        statement: r`Calcule $12{,}52+3{,}1$.`,
        hint: r`Menor número de casas decimais: uma.`,
        steps: [r`$15{,}62\to15{,}6$.`],
        answer: r`$15{,}6$`,
      },
      {
        statement: r`Escreva $2300$ com exatamente $3$ algarismos significativos.`,
        hint: r`Notação científica.`,
        steps: [r`$2{,}30\cdot10^3$.`],
        answer: r`$2{,}30\cdot10^3$`,
      },
    ],
    [
      {
        statement: r`Um retângulo mede $2{,}35$ m por $1{,}2$ m. Qual a área?`,
        hint: r`Multiplicação: $2$ algarismos.`,
        steps: [r`$2{,}82\to2{,}8$.`],
        answer: r`$2{,}8$ m²`,
      },
      {
        statement: r`Calcule $(4{,}56+1{,}2)\times2{,}000$.`,
        hint: r`A soma limita a uma casa decimal; guarde o algarismo extra até o fim.`,
        steps: [
          r`$4{,}56+1{,}2=5{,}76$, que vale como $5{,}8$ ($2$ algarismos).`,
          r`$5{,}76\cdot2{,}000=11{,}52$, arredondado para $2$ algarismos.`,
        ],
        answer: r`$12$`,
      },
      {
        statement: r`Um corredor faz $100{,}0$ m em $9{,}8$ s. Qual a velocidade média?`,
        hint: r`Divisão: o menor tem $2$ algarismos.`,
        steps: [r`$10{,}204\ldots\to10$ m/s ($2$ algarismos: $1{,}0\cdot10^1$).`],
        answer: r`$1{,}0\cdot10^1$ m/s`,
      },
    ],
    [
      {
        statement: r`O lado de um quadrado mede $(12{,}3\pm0{,}1)$ cm. Dê a área com a incerteza.`,
        hint: r`Na potência $2$, a incerteza relativa dobra.`,
        steps: [
          r`$A=12{,}3^2=151{,}29$. Relativa do lado: $\frac{0{,}1}{12{,}3}\approx0{,}81\%$; da área: $1{,}6\%$.`,
          r`$\Delta A\approx0{,}016\cdot151\approx2{,}4$.`,
        ],
        answer: r`$A=(151\pm2)$ cm²`,
      },
      {
        statement: r`Num pêndulo, $L=1{,}000$ m e $T=2{,}01$ s. Calcule $g=\dfrac{4\pi^2L}{T^2}$ com os algarismos certos.`,
        hint: r`$T$ tem $3$ algarismos; $4\pi^2$ é exato.`,
        steps: [r`$\dfrac{39{,}478}{4{,}0401}=9{,}7716\ldots\to9{,}77$.`],
        answer: r`$g=9{,}77$ m/s²`,
      },
      {
        statement: r`Duas medidas de massa são $(50{,}0\pm0{,}2)$ g e $(20{,}0\pm0{,}2)$ g. Qual a incerteza da diferença?`,
        hint: r`Em soma e subtração, as incertezas **absolutas** se somam.`,
        steps: [r`$30{,}0$ g com $\pm0{,}4$ g.`],
        answer: r`$(30{,}0\pm0{,}4)$ g`,
        pitfalls: [r`Subtrair as incertezas: a incerteza nunca diminui ao combinar medidas.`],
      },
    ],
  ],
  moreTopics: ["Algarismos significativos", "Medidas e incertezas"],
};
