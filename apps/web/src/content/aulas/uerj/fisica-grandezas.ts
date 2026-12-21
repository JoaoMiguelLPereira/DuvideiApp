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
      id: "por-que-unidades",
      title: "Por que dimensões e unidades importam?",
      blocks: [
        {
          type: "text",
          text: r`Em Física, um número solto não informa quase nada: dizer que a distância é "$5$" não revela se estamos falando de $5\ \text{m}$, $5\ \text{km}$ ou $5\ \text{mm}$. Toda grandeza física carrega duas informações juntas: um **valor numérico** e uma **unidade**, que identifica a natureza (ou **dimensão**) daquela medida.`,
        },
        {
          type: "intuition",
          title: "Não se somam maçãs com horas",
          text: r`Pense em tentar somar $2\ \text{m} + 3\ \text{s}$: não faz sentido porque comprimento e tempo têm **dimensões** diferentes. Já $2\ \text{m} + 300\ \text{cm}$ faz todo sentido: os dois são comprimentos, apenas escritos em **unidades** diferentes — basta traduzir um deles para somar ($2\ \text{m} + 3\ \text{m} = 5\ \text{m}$).`,
        },
        {
          type: "recipe",
          title: "O que você vai dominar nesta aula",
          steps: [
            r`Usar as **unidades do Sistema Internacional (SI)** e traduzir seus prefixos ($\text{k}$, $\text{c}$, $\text{m}$, $\mu$, $\text{n}$) para potências de $10$.`,
            r`**Converter unidades** — inclusive unidades compostas ($\text{km/h}$, $\text{g/cm}^3$) e potências ($\text{m}^2$, $\text{m}^3$) — sem decorar se multiplica ou divide.`,
            r`Usar a **análise dimensional** para conferir se uma fórmula faz sentido e até descobrir expoentes desconhecidos.`,
          ],
        },
      ],
    },
    {
      id: "si",
      title: "O Sistema Internacional e conversão de unidades",
      blocks: [
        {
          type: "text",
          text: r`Para que cientistas e engenheiros do mundo inteiro falem a mesma língua, adotamos o **Sistema Internacional (SI)**. Na mecânica, todas as grandezas são construídas a partir de apenas três **unidades de base**: **metro** ($\text{m}$) para comprimento, **quilograma** ($\text{kg}$) para massa e **segundo** ($\text{s}$) para tempo. Todas as outras são **unidades derivadas** combinando essas três: $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$, $\;1\ \text{J} = 1\ \text{N}\cdot\text{m} = 1\ \text{kg}\cdot\text{m}^2/\text{s}^2\;$ e $\;1\ \text{W} = 1\ \text{J/s} = 1\ \text{kg}\cdot\text{m}^2/\text{s}^3$.`,
        },
        {
          type: "intuition",
          title: "Por que o quilograma já tem \"quilo\" no nome?",
          text: r`Diferente de comprimento e tempo, a unidade padrão de massa no SI é o **quilograma** ($\text{kg}$), e não o grama ($\text{g}$). Por isso, sempre que aparecer grama numa conta do SI, lembre que $1\ \text{g} = 10^{-3}\ \text{kg}$. Além disso, ao estimar valores muito grandes ou muito pequenos (como batimentos cardíacos em uma vida), escrevemos em notação científica $a\cdot 10^n$ ($1\le a<10$) para enxergar rapidamente a **ordem de grandeza** (a potência de $10$ mais próxima).`,
        },
        {
          type: "formula",
          title: "Prefixos do SI mais usados",
          text: r`$$\text{G (giga)}=10^9\quad\text{M (mega)}=10^6\quad\text{k (quilo)}=10^3\quad\text{c (centi)}=10^{-2}\quad\text{m (mili)}=10^{-3}\quad\mu\text{ (micro)}=10^{-6}\quad\text{n (nano)}=10^{-9}$$ Para passar direto para a unidade sem prefixo, troque a letra pelo seu fator: $3\ \text{mm} = 3\cdot 10^{-3}\ \text{m}$ e $2{,}5\ \text{km} = 2{,}5\cdot 10^3\ \text{m} = 2500\ \text{m}$.`,
        },
        {
          type: "recipe",
          title: "Como converter qualquer unidade sem errar o fator (fator unitário)",
          steps: [
            r`Escreva a medida original com as unidades em forma de fração (por exemplo, $72\ \dfrac{\text{km}}{\text{h}}$).`,
            r`Multiplique por **frações que valem $1$** (onde numerador e denominador representam a mesma quantidade física, como $\dfrac{1000\ \text{m}}{1\ \text{km}}$ ou $\dfrac{1\ \text{h}}{3600\ \text{s}}$), posicionando a unidade antiga no lado oposto para que ela **cancele**.`,
            r`Se a unidade estiver elevada ao **quadrado** ou ao **cubo**, eleve o fator de conversão inteiro à mesma potência: $1\ \text{m}^3 = (100\ \text{cm})^3 = 10^6\ \text{cm}^3$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Convertendo km/h para m/s",
          open: true,
          statement: r`Converta $72\ \text{km/h}$ para $\text{m/s}$.`,
          understand: r`Queremos trocar $\text{km}$ por $\text{m}$ no numerador e $\text{h}$ por $\text{s}$ no denominador. Usando frações iguais a $1$, o próprio cancelamento das unidades mostra se multiplicamos ou dividimos.`,
          steps: [
            r`**Monte o produto com fatores unitários:** como $1\ \text{km} = 1000\ \text{m}$ e $1\ \text{h} = 3600\ \text{s}$, colocamos $\text{km}$ embaixo e $\text{h}$ em cima para cancelar as unidades originais: $$72\ \frac{\text{km}}{\text{h}} \cdot \frac{1000\ \text{m}}{1\ \text{km}} \cdot \frac{1\ \text{h}}{3600\ \text{s}}.$$`,
            r`**Cancele as unidades e simplifique os números:** $\text{km}$ corta com $\text{km}$ e $\text{h}$ corta com $\text{h}$, sobrando apenas $\text{m/s}$: $$\frac{72\cdot 1000}{3600}\ \frac{\text{m}}{\text{s}} = \frac{72}{3{,}6}\ \frac{\text{m}}{\text{s}} = 20\ \text{m/s}.$$`,
          ],
          answer: r`$20\ \text{m/s}$ (atalho: $\text{km/h} \div 3{,}6 = \text{m/s}$ e $\text{m/s} \times 3{,}6 = \text{km/h}$)`,
          takeaway: r`O fator $3{,}6$ vem diretamente de $\dfrac{3600\ \text{s}}{1000\ \text{m}}$. Se bater dúvida na prova sobre multiplicar ou dividir por $3{,}6$, monte os dois fatores unitários em $10$ segundos.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Unidade composta com potência",
          open: true,
          statement: r`Converta a densidade da água, $1\ \text{g/cm}^3$, para $\text{kg/m}^3$.`,
          understand: r`Aqui há duas conversões simultâneas: massa ($\text{g}\to\text{kg}$) e volume ($\text{cm}^3\to\text{m}^3$), onde o fator linear precisa ser elevado ao cubo.`,
          steps: [
            r`**Converta a massa:** $1\ \text{g} = 10^{-3}\ \text{kg}$.`,
            r`**Converta o volume:** como $1\ \text{cm} = 10^{-2}\ \text{m}$, elevando os dois lados ao cubo obtemos $1\ \text{cm}^3 = (10^{-2}\ \text{m})^3 = 10^{-6}\ \text{m}^3$.`,
            r`**Divida as duas grandezas:** $$1\ \frac{\text{g}}{\text{cm}^3} = \frac{10^{-3}\ \text{kg}}{10^{-6}\ \text{m}^3} = 10^{-3 - (-6)}\ \frac{\text{kg}}{\text{m}^3} = 10^3\ \frac{\text{kg}}{\text{m}^3} = 1000\ \text{kg/m}^3.$$`,
          ],
          answer: r`$1000\ \text{kg/m}^3$`,
          pitfalls: [
            r`Trocar $1\ \text{cm}^3$ por $10^{-2}\ \text{m}^3$ esquecendo de elevar o fator ao cubo.`,
          ],
        },
        {
          type: "warning",
          text: r`Unidades ao quadrado ou ao cubo convertem com o fator ao quadrado ou ao cubo: $1\ \text{m}^2 = 10^4\ \text{cm}^2$ e $1\ \text{m}^3 = 10^6\ \text{cm}^3 = 1000\ \text{L}$ (ou seja, $1\ \text{L} = 1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$).`,
        },
        {
          type: "checkpoint",
          question: r`Uma sala tem $20\ \text{m}^2$ de área. Quanto vale essa área em $\text{cm}^2$?`,
          options: [
            {
              label: r`$2000\ \text{cm}^2$`,
              feedback: r`Quase: $1\ \text{m} = 100\ \text{cm}$, mas aqui a unidade está ao quadrado! Então $1\ \text{m}^2 = (100\ \text{cm})^2 = 10^4\ \text{cm}^2$, dando $20\cdot 10^4 = 200\,000\ \text{cm}^2$.`,
            },
            {
              label: r`$200\,000\ \text{cm}^2$`,
              correct: true,
              feedback: r`Isso! Como $1\ \text{m}^2 = 10^4\ \text{cm}^2$, multiplicamos $20\cdot 10^4 = 200\,000\ \text{cm}^2$ (ou $2\cdot 10^5\ \text{cm}^2$).`,
            },
            {
              label: r`$0{,}2\ \text{cm}^2$`,
              feedback: r`Cuidado com o sentido da conversão: o $\text{cm}^2$ é bem menor que o $\text{m}^2$, então cabem muito mais $\text{cm}^2$ na mesma sala — o número precisa crescer, não diminuir.`,
            },
          ],
        },
      ],
    },
    {
      id: "dimensional",
      title: "Análise dimensional",
      blocks: [
        {
          type: "text",
          text: r`A **dimensão** diz qual é a natureza física da grandeza, sem depender da unidade escolhida (tanto metros quanto quilômetros têm dimensão de comprimento). Na mecânica, usamos três dimensões fundamentais entre colchetes: $[L]$ para comprimento, $[M]$ para massa e $[T]$ para tempo.`,
        },
        {
          type: "formula",
          title: "Dimensões das grandezas mais usadas",
          text: r`$$\begin{aligned} [v] &= [L][T]^{-1} & [a] &= [L][T]^{-2} & [F] &= [M][L][T]^{-2} \\ [E] = [W] &= [M][L]^2[T]^{-2} & [P] &= [M][L]^2[T]^{-3} & [\rho] &= [M][L]^{-3} \end{aligned}$$`,
        },
        {
          type: "intuition",
          title: "O princípio da homogeneidade",
          text: r`Toda equação física correta é **dimensionalmente homogênea**: você só pode somar, subtrair ou igualar termos que tenham exatamente a **mesma dimensão**. Além disso, funções como $\sen(\theta)$, $\cos(\theta)$, $e^x$ e $\ln(x)$ só fazem sentido para números puros — por isso, o argumento dentro delas precisa ser sempre **adimensional** ($[M]^0[L]^0[T]^0 = 1$).`,
        },
        {
          type: "compare",
          title: "O que a análise dimensional faz vs. O que ela NÃO vê",
          left: {
            label: "Ela descobre e confere",
            tone: "good",
            items: [
              r`**Detectar fórmulas erradas:** se um termo tem dimensão $[L]$ e outro tem $[L][T]^{-1}$, a soma é impossível.`,
              r`**Achar unidades de constantes:** isolando $G$ em $F = G\dfrac{m_1m_2}{r^2}$, descobrimos na hora que $[G] = [M]^{-1}[L]^3[T]^{-2}$.`,
              r`**Descobrir expoentes:** igualando $[M]$, $[L]$ e $[T]$ dos dois lados, achamos como uma grandeza depende das outras.`,
            ],
          },
          right: {
            label: "Ela NÃO enxerga",
            tone: "bad",
            items: [
              r`**Constantes numéricas puras:** fatores como $\frac{1}{2}$, $2\pi$ ou $\sqrt{2}$ são adimensionais e ficam invisíveis.`,
              r`Por exemplo, $x = vt + at^2$ passa no teste dimensional tanto quanto $x = vt + \frac{1}{2}at^2$, embora só a segunda seja fisicamente correta.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como achar uma fórmula por análise dimensional",
          steps: [
            r`Escreva a grandeza procurada como produto das variáveis envolvidas com expoentes desconhecidos: $G = k\,A^a B^b C^c$ (onde $k$ é uma constante adimensional).`,
            r`Substitua cada grandeza pela sua expressão em $[M]$, $[L]$ e $[T]$.`,
            r`Junte as potências de mesma base usando as propriedades de potenciação.`,
            r`Iguale os expoentes de $[M]$, $[L]$ e $[T]$ nos dois lados para montar e resolver o sistema de $a$, $b$ e $c$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Período de um pêndulo",
          open: true,
          statement: r`O período $T$ de um pêndulo simples depende do comprimento $L$ e da gravidade $g$: $T = k\,L^a g^b$. Ache $a$ e $b$.`,
          understand: r`Não precisamos da equação do movimento para descobrir como $L$ e $g$ entram na fórmula: basta exigir que os dois lados tenham dimensão de tempo $[T]$.`,
          steps: [
            r`**Substitua as dimensões conhecidas:** o período tem dimensão $[T] = [L]^0[T]^1$, $[L] = [L]$ e a gravidade (uma aceleração) tem $[g] = [L][T]^{-2}$. A constante $k$ é adimensional.`,
            r`**Agrupe as bases do lado direito:** $$[L]^0[T]^1 = [L]^a\big([L][T]^{-2}\big)^b = [L]^a \cdot [L]^b [T]^{-2b} = [L]^{a+b}[T]^{-2b}.$$`,
            r`**Iguale os expoentes de cada dimensão:** para $[T]$, temos $-2b = 1 \implies b = -\dfrac{1}{2}$. Para $[L]$, temos $a + b = 0 \implies a = -b = \dfrac{1}{2}$.`,
            r`**Monte a relação:** $T = k\,L^{1/2}g^{-1/2} = k\sqrt{\dfrac{L}{g}}$.`,
          ],
          answer: r`$T = k\sqrt{L/g}$ (a teoria mostra que $k = 2\pi$)`,
          takeaway: r`Repare que a massa $m$ não aparece no período do pêndulo: se tentássemos incluir $m^c$, a dimensão $[M]^c$ apareceria só de um lado, obrigando $c = 0$.`,
        },
        {
          type: "checkpoint",
          question: r`Na expressão $x = A\sen(\omega t)$, em que $x$ é posição (em metros) e $t$ é tempo (em segundos), quais devem ser as dimensões de $A$ e de $\omega$?`,
          options: [
            {
              label: r`$[A] = [L]$ e $[\omega] = [T]^{-1}$`,
              correct: true,
              feedback: r`Perfeito! O argumento $\omega t$ dentro de $\sen$ precisa ser adimensional, logo $[\omega][T] = 1 \implies [\omega] = [T]^{-1}$. Como $\sen(\omega t)$ também é adimensional, $A$ herda toda a dimensão de $x$, que é $[L]$.`,
            },
            {
              label: r`$[A] = 1$ e $[\omega] = [L][T]^{-1}$`,
              feedback: r`Cuidado: $\sen(\omega t)$ retorna um número puro (sem dimensão), então $A$ precisa ter dimensão $[L]$ para o resultado final ser um comprimento. Já $\omega t$ dentro do seno precisa cancelar $[T]$.`,
            },
            {
              label: r`$[A] = [L]$ e $[\omega] = [T]$`,
              feedback: r`Se $[\omega] = [T]$, o argumento $\omega t$ teria dimensão $[T]^2$, mas funções trigonométricas não aceitam grandezas com dimensão!`,
            },
          ],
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
      id: "por-que-significativos",
      title: "O que os algarismos de uma medida realmente dizem?",
      blocks: [
        {
          type: "text",
          text: r`Na matemática pura, $1{,}0$ e $1{,}00$ são exatamente o mesmo número. Na Física experimental, não são: escrever $1{,}0\ \text{m}$ ou $1{,}00\ \text{m}$ comunica **quão preciso foi o instrumento** usado para medir — a segunda medida é dez vezes mais precisa do que a primeira.`,
        },
        {
          type: "intuition",
          title: "Certeza + um único duvidoso",
          text: r`Imagine medir uma barra com uma régua comum marcada de centímetro em centímetro. Você vê com certeza que ela passa de $14\ \text{cm}$ e não chega a $15\ \text{cm}$, e estima a olho algo perto de $14{,}3\ \text{cm}$. O $1$ e o $4$ são **algarismos corretos**, e o $3$ é o **primeiro algarismo duvidoso**. Os **algarismos significativos** são exatamente todos os corretos mais esse único duvidoso — inventar casas extras ($14{,}328\ \text{cm}$) criaria uma falsa precisão que a régua não tem.`,
        },
      ],
    },
    {
      id: "contar",
      title: "Contar algarismos significativos",
      blocks: [
        {
          type: "text",
          text: r`Todo algarismo de $1$ a $9$ sempre conta como significativo. A única dúvida na hora de contar aparece quando há **zeros** no número — porque alguns zeros representam precisão real da medida e outros só servem para posicionar a vírgula.`,
        },
        {
          type: "compare",
          title: "Zeros que contam vs. Zeros que NÃO contam",
          left: {
            label: "Contam como significativos",
            tone: "good",
            items: [
              r`**Algarismos de $1$ a $9$:** sempre contam.`,
              r`**Zeros entre algarismos não nulos:** $1005$ tem $4$ significativos.`,
              r`**Zeros à direita depois da vírgula:** $4{,}50$ tem $3$ e $100{,}20$ tem $5$ (foram escritos justamente para mostrar precisão).`,
            ],
          },
          right: {
            label: "NÃO contam (ou são ambíguos)",
            tone: "bad",
            items: [
              r`**Zeros à esquerda** (antes do primeiro dígito não nulo): só posicionam a vírgula. Em $0{,}0045$, só $4$ e $5$ contam ($2$ significativos).`,
              r`**Zeros à direita sem vírgula:** $2300$ é ambíguo — pode ter $2$, $3$ ou $4$ significativos, dependendo de onde está a incerteza.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Como a notação científica elimina qualquer dúvida",
          text: r`Para não deixar ambiguidade em números como $2300$, escrevemos em **notação científica**: $2{,}3\cdot 10^3$ tem $2$ significativos, $2{,}30\cdot 10^3$ tem $3$ e $2{,}300\cdot 10^3$ tem $4$. A potência de $10$ nunca entra na contagem — só contamos os algarismos da mantissa (o número da frente).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Contando algarismos com zeros",
          open: true,
          statement: r`Quantos algarismos significativos têm as medidas $0{,}00450\ \text{g}$ e $100{,}20\ \text{cm}$?`,
          understand: r`O segredo é andar da esquerda para a direita até encontrar o primeiro algarismo diferente de zero: tudo antes dele é apenas marcador de posição; tudo a partir dele conta.`,
          steps: [
            r`**Em $0{,}00450\ \text{g}$:** o primeiro dígito não nulo é o $4$, então os três zeros iniciais não contam (em notação científica, $4{,}50\cdot 10^{-3}\ \text{g}$). A partir do $4$, contam $4$, $5$ e o zero final depois da vírgula: **$3$ algarismos significativos**.`,
            r`**Em $100{,}20\ \text{cm}$:** o primeiro dígito não nulo já é o $1$. Os dois zeros no meio estão entre algarismos e o zero final está à direita depois da vírgula, então todos os dígitos contam ($1, 0, 0, 2, 0$): **$5$ algarismos significativos**.`,
          ],
          answer: r`$3$ significativos em $0{,}00450\ \text{g}$ e $5$ significativos em $100{,}20\ \text{cm}$`,
        },
        {
          type: "checkpoint",
          question: r`Quantos algarismos significativos tem a medida $0{,}02050\ \text{kg}$?`,
          options: [
            {
              label: r`$3$ algarismos`,
              feedback: r`Quase! Você contou $2$, $0$ e $5$, mas o zero final depois da vírgula também foi medido e precisa contar.`,
            },
            {
              label: r`$4$ algarismos`,
              correct: true,
              feedback: r`Exato! Os dois zeros à esquerda ($0{,}0$) só posicionam a vírgula; a partir do $2$, todos contam ($2, 0, 5, 0$), dando $4$ significativos.`,
            },
            {
              label: r`$6$ algarismos`,
              feedback: r`Atenção: os zeros à esquerda ($0{,}0\dots$) antes do primeiro número não nulo nunca são significativos — em notação científica ficaria $2{,}050\cdot 10^{-2}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "contas",
      title: "Algarismos nas contas",
      blocks: [
        {
          type: "text",
          text: r`Quando combinamos medidas em uma conta, o resultado não pode ser mais preciso do que o dado menos preciso que entrou no cálculo. Porém, **multiplicar/dividir** e **somar/subtrair** seguem critérios diferentes:`,
        },
        {
          type: "compare",
          title: "As duas regras de arredondamento",
          left: {
            label: "Multiplicação e divisão",
            tone: "neutral",
            items: [
              r`Conte o **número total de algarismos significativos** de cada fator.`,
              r`O resultado fica com o **menor número de significativos** entre os fatores.`,
              r`Constantes exatas de fórmulas ($2$, $\pi$, $4\pi^2$) têm precisão infinita e **não** limitam o resultado.`,
            ],
          },
          right: {
            label: "Soma e subtração",
            tone: "neutral",
            items: [
              r`Conte o número de **casas decimais** (depois da vírgula) de cada parcela.`,
              r`O resultado fica com o **menor número de casas decimais** entre as parcelas.`,
              r`Ex.: $12{,}52 + 3{,}1 = 15{,}62 \to 15{,}6$ (limitado a $1$ casa decimal).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Arredonde apenas **no fim** da conta! Arredondar em cada passo intermediário acumula erro. Guarde um ou dois algarismos extras durante os cálculos intermediários (e, se houver uma soma seguida de multiplicação, aplique a regra da soma apenas mentalmente para saber quantos significativos ela passa adiante).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Divisão e arredondamento",
          open: true,
          statement: r`Calcule a densidade de um objeto de massa $25{,}30\ \text{g}$ e volume $10{,}2\ \text{cm}^3$.`,
          understand: r`Densidade é razão entre massa e volume ($d = m/V$). Como é uma divisão, usamos a regra do menor número de algarismos significativos.`,
          steps: [
            r`**Conte os significativos dos dados:** $25{,}30$ tem $4$ algarismos (o zero final depois da vírgula conta); $10{,}2$ tem $3$ algarismos.`,
            r`**Divida mantendo dígitos extras:** $$\frac{25{,}30}{10{,}2} = 2{,}48039\ldots\ \text{g/cm}^3.$$`,
            r`**Arredonde para $3$ algarismos:** como o quarto algarismo é $0$ ($0 < 5$), mantemos $2{,}48$.`,
          ],
          answer: r`$2{,}48\ \text{g/cm}^3$`,
          takeaway: r`Se o resultado arredondado terminar em zero (como $40$ precisando de $2$ significativos), escreva em notação científica ($4{,}0\cdot 10^1$) para não perder a precisão na escrita.`,
        },
        {
          type: "text",
          text: r`Quando o problema informa explicitamente a margem de erro na forma $x = x_0 \pm \Delta x$, chamamos $\Delta x$ de **incerteza absoluta** (na mesma unidade de $x$) e $\dfrac{\Delta x}{x_0}$ de **incerteza relativa** (uma fração ou porcentagem). Para combinar duas medidas incertas, escolhemos a regra conforme a operação:`,
        },
        {
          type: "formula",
          title: "Propagação de incertezas simples",
          text: r`$$\begin{aligned} \text{Soma ou subtração } (z = x \pm y): &\quad \Delta z = \Delta x + \Delta y \\[6pt] \text{Produto ou quociente } (z = x\cdot y \text{ ou } x/y): &\quad \frac{\Delta z}{z_0} = \frac{\Delta x}{x_0} + \frac{\Delta y}{y_0} \\[6pt] \text{Potência } (z = x^n): &\quad \frac{\Delta z}{z_0} = |n|\,\frac{\Delta x}{x_0} \end{aligned}$$ Em somas e subtrações, somam-se as incertezas **absolutas**; em produtos, quocientes e potências, somam-se as incertezas **relativas**.`,
        },
        {
          type: "warning",
          text: r`Mesmo na **subtração** ($x - y$), as incertezas absolutas **se somam** ($\Delta x + \Delta y$)! Subtrair duas medidas com erro nunca diminui a incerteza do resultado.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Incerteza em uma potência",
          open: true,
          statement: r`O lado de um quadrado mede $L = (12{,}3 \pm 0{,}1)\ \text{cm}$. Dê a área $A = L^2$ com sua incerteza.`,
          understand: r`Como a área é dada pela potência $A = L^2$ ($n = 2$), primeiro calculamos a incerteza relativa de $L$ e multiplicamos por $2$.`,
          steps: [
            r`**Calcule o valor central da área:** $$A_0 = 12{,}3^2 = 151{,}29\ \text{cm}^2.$$`,
            r`**Calcule a incerteza relativa:** a relativa do lado é $\dfrac{0{,}1}{12{,}3} \approx 0{,}00813$ ($0{,}81\%$). Na potência $n = 2$, a relativa dobra: $$\frac{\Delta A}{A_0} = 2\cdot 0{,}00813 \approx 0{,}01626\ (1{,}63\%).$$`,
            r`**Converta para incerteza absoluta:** $$\Delta A \approx 0{,}01626 \cdot 151{,}29 \approx 2{,}46\ \text{cm}^2.$$ Arredondando a incerteza para $1$ significativo ($\Delta A \approx 2\ \text{cm}^2$) e o valor central para a mesma casa, obtemos $151 \pm 2$.`,
          ],
          answer: r`$A = (151 \pm 2)\ \text{cm}^2$`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o resultado correto da expressão $(4{,}56 + 1{,}2)\times 2{,}000$ respeitando os algarismos significativos?`,
          options: [
            {
              label: r`$11{,}5$ ($3$ algarismos significativos)`,
              feedback: r`Cuidado: na soma $4{,}56 + 1{,}2 = 5{,}76$, o $1{,}2$ limita o resultado a $1$ casa decimal ($5{,}8$), que tem apenas $2$ algarismos significativos. Guardamos o $5{,}76$ para multiplicar, mas o resultado final só pode ter $2$ significativos.`,
            },
            {
              label: r`$12$ ($2$ algarismos significativos)`,
              correct: true,
              feedback: r`Perfeito! A soma $4{,}56 + 1{,}2 = 5{,}76$ fica limitada à casa dos décimos ($2$ significativos). Mantendo $5{,}76$ na conta intermediária, $5{,}76\cdot 2{,}000 = 11{,}52$, que arredonda para $2$ significativos: $12$.`,
            },
            {
              label: r`$11{,}52$ ($4$ algarismos significativos)`,
              feedback: r`$2{,}000$ realmente tem $4$ significativos, mas a soma $(4{,}56 + 1{,}2)$ só garante $2$ significativos ($5{,}8$), e na multiplicação manda o menor número de significativos.`,
            },
          ],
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
