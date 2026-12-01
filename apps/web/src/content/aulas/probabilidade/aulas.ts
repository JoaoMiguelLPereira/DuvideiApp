import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const calculoProbabilidades: Lesson = {
  slug: "calculo-de-probabilidades",
  title: "Cálculo de Probabilidades",
  summary: "Espaço amostral, contagem, probabilidade condicional, independência e Bayes.",
  goals: [
    "Montar o espaço amostral e calcular probabilidades clássicas",
    "Usar permutações e combinações para contar casos",
    "Calcular probabilidade condicional e testar independência",
    "Aplicar a probabilidade total e o teorema de Bayes",
  ],
  sections: [
    {
      id: "fundamentos",
      title: "Espaço amostral e eventos",
      blocks: [
        {
          type: "text",
          text: r`Um **experimento aleatório** é algo cujo resultado não dá para prever (jogar um dado, sortear uma carta). O **espaço amostral** $\Omega$ é o conjunto de todos os resultados possíveis, e um **evento** é qualquer subconjunto dele.`,
        },
        {
          type: "formula",
          title: "Probabilidade clássica",
          text: r`Quando todos os resultados são igualmente prováveis: $$P(A)=\frac{\#A}{\#\Omega}=\frac{\text{casos favoráveis}}{\text{casos possíveis}}.$$`,
        },
        {
          type: "list",
          items: [
            r`$0\le P(A)\le1$, $P(\Omega)=1$ e $P(\varnothing)=0$.`,
            r`**Complementar:** $P(A^c)=1-P(A)$. Ótimo para "pelo menos um".`,
            r`**União:** $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Se $A$ e $B$ são **disjuntos** (não acontecem juntos), $P(A\cup B)=P(A)+P(B)$.`,
          ],
        },
        {
          type: "example",
          statement: r`Jogam-se dois dados. Qual a probabilidade de a soma ser $7$?`,
          steps: [
            r`$\#\Omega=6\cdot6=36$ pares ordenados.`,
            r`Soma $7$: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$: $6$ casos.`,
          ],
          answer: r`$\frac{6}{36}=\frac16$`,
        },
      ],
    },
    {
      id: "contagem",
      title: "Contagem",
      blocks: [
        {
          type: "text",
          text: r`Quando o espaço amostral é grande, conta-se sem listar. **Princípio multiplicativo:** se uma escolha tem $a$ opções e outra tem $b$, as duas juntas têm $a\cdot b$.`,
        },
        {
          type: "formula",
          title: "Permutação e combinação",
          text: r`Ordenar $n$ objetos: $n!$. Escolher $k$ de $n$ **importando a ordem**: $A_{n,k}=\dfrac{n!}{(n-k)!}$. Escolher $k$ de $n$ **sem importar a ordem**: $$\binom nk=\frac{n!}{k!\,(n-k)!}.$$`,
        },
        {
          type: "warning",
          text: r`A pergunta-chave é: **a ordem importa?** Senha, fila e pódio: importa (arranjo). Comissão, mão de cartas e grupo: não importa (combinação).`,
        },
      ],
    },
    {
      id: "condicional",
      title: "Probabilidade condicional e independência",
      blocks: [
        {
          type: "formula",
          title: "Condicional",
          text: r`$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}\qquad\Longrightarrow\qquad P(A\cap B)=P(B)\,P(A\mid B).$$ "Sabendo que $B$ aconteceu" reduz o espaço amostral a $B$.`,
        },
        {
          type: "text",
          text: r`$A$ e $B$ são **independentes** quando saber de um não muda o outro: $P(A\mid B)=P(A)$, ou seja, $P(A\cap B)=P(A)P(B)$. Jogadas diferentes de moeda ou dado são independentes; tirar cartas **sem reposição** não é.`,
        },
        {
          type: "example",
          statement: r`Urna com $3$ bolas vermelhas e $2$ azuis. Tiram-se $2$ sem reposição. $P(\text{as duas vermelhas})$?`,
          steps: [r`$P(V_1)=\frac35$ e, sabendo disso, $P(V_2\mid V_1)=\frac24$.`, r`$\frac35\cdot\frac24$.`],
          answer: r`$\frac{3}{10}$`,
        },
      ],
    },
    {
      id: "bayes",
      title: "Probabilidade total e Bayes",
      blocks: [
        {
          type: "formula",
          title: "Probabilidade total",
          text: r`Se $B_1,\dots,B_n$ dividem $\Omega$ em casos que não se sobrepõem: $$P(A)=\sum_iP(B_i)\,P(A\mid B_i).$$`,
        },
        {
          type: "formula",
          title: "Teorema de Bayes",
          text: r`$$P(B_j\mid A)=\frac{P(B_j)\,P(A\mid B_j)}{\sum_iP(B_i)\,P(A\mid B_i)}.$$ Ele "inverte" a condicional: de $P(\text{positivo}\mid\text{doente})$ para $P(\text{doente}\mid\text{positivo})$.`,
        },
        {
          type: "example",
          statement: r`Uma doença atinge $1\%$ da população. O teste dá positivo em $90\%$ dos doentes e em $5\%$ dos saudáveis. Se deu positivo, qual a chance de estar doente?`,
          steps: [
            r`$P(+)=0{,}01\cdot0{,}9+0{,}99\cdot0{,}05=0{,}009+0{,}0495=0{,}0585$.`,
            r`$P(D\mid+)=\frac{0{,}009}{0{,}0585}=\frac{2}{13}$.`,
          ],
          answer: r`$\approx15{,}4\%$`,
        },
        {
          type: "warning",
          text: r`O resultado do exemplo surpreende: um teste "bom" ainda dá muitos falsos positivos quando a doença é rara. Bayes leva em conta a **taxa de base** (os $1\%$), que a intuição costuma ignorar.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Um dado honesto é lançado. $P(\text{par})$?`, r`Casos favoráveis: $2,4,6$.`, [r`$\frac36$.`], r`$\frac12$`),
      ex(r`Duas moedas honestas são lançadas. $P(\text{duas caras})$?`, r`$\Omega=\{CC,CK,KC,KK\}$.`, [r`Um caso em quatro.`], r`$\frac14$`),
      ex(r`Se $P(A)=0{,}3$, quanto vale $P(A^c)$?`, r`Complementar.`, [r`$1-0{,}3$.`], r`$0{,}7$`),
      ex(r`Quantos anagramas tem a palavra AMOR?`, r`Permutação de $4$ letras distintas.`, [r`$4!=24$.`], r`$24$`),
      ex(r`Calcule $\binom52$.`, r`$\frac{5!}{2!\,3!}$.`, [r`$\frac{5\cdot4}{2}$.`], r`$10$`),
    ],
    [
      ex(r`$P(A)=0{,}5$, $P(B)=0{,}4$ e $P(A\cap B)=0{,}2$. Calcule $P(A\cup B)$.`, r`Regra da união.`, [r`$0{,}5+0{,}4-0{,}2$.`], r`$0{,}7$`),
      ex(r`Dois dados. $P(\text{soma }7)$?`, r`Conte os pares.`, [r`$6$ de $36$.`], r`$\frac16$`),
      ex(r`Urna com $3$ vermelhas e $2$ azuis; tiram-se $2$ sem reposição. $P(\text{duas vermelhas})$?`, r`Multiplique as condicionais.`, [r`$\frac35\cdot\frac24$.`], r`$\frac3{10}$`),
      ex(r`$P(A\cap B)=0{,}12$ e $P(B)=0{,}4$. Calcule $P(A\mid B)$.`, r`Definição de condicional.`, [r`$\frac{0{,}12}{0{,}4}$.`], r`$0{,}3$`),
      ex(r`$A$ e $B$ independentes, $P(A)=0{,}3$, $P(B)=0{,}5$. Calcule $P(A\cap B)$ e $P(A\cup B)$.`, r`Independência: multiplique.`, [r`$P(A\cap B)=0{,}15$; $P(A\cup B)=0{,}3+0{,}5-0{,}15$.`], r`$0{,}15$ e $0{,}65$`),
    ],
    [
      ex(r`De $5$ homens e $4$ mulheres, sorteia-se uma comissão de $3$. $P(\text{exatamente }2\text{ mulheres})$?`, r`Combinações: escolha as mulheres e os homens separadamente.`, [r`Favoráveis: $\binom42\binom51=30$. Total: $\binom93=84$.`], r`$\frac{30}{84}=\frac5{14}$`),
      ex(r`Doença com prevalência $1\%$; teste com $90\%$ de acerto em doentes e $5\%$ de falso positivo. $P(\text{doente}\mid+)$?`, r`Bayes.`, [r`$P(+)=0{,}0585$; $\frac{0{,}009}{0{,}0585}$.`], r`$\frac2{13}\approx15{,}4\%$`),
      ex(r`Um dado é lançado $4$ vezes. $P(\text{pelo menos um }6)$?`, r`Complementar: nenhum $6$.`, [r`$1-\left(\frac56\right)^4=1-\frac{625}{1296}$.`], r`$\frac{671}{1296}\approx0{,}518$`),
      ex(r`Três pessoas fazem aniversário em meses aleatórios. $P(\text{três meses diferentes})$?`, r`$12\cdot11\cdot10$ casos favoráveis.`, [r`$\frac{12\cdot11\cdot10}{12^3}=\frac{1320}{1728}$.`], r`$\frac{55}{72}\approx0{,}764$`),
      ex(r`A fábrica A produz $60\%$ das peças, com $2\%$ de defeito; a B, $40\%$, com $5\%$. Uma peça é defeituosa. Qual a chance de ser da A?`, r`Probabilidade total e Bayes.`, [r`$P(D)=0{,}6\cdot0{,}02+0{,}4\cdot0{,}05=0{,}032$.`, r`$P(A\mid D)=\frac{0{,}012}{0{,}032}$.`], r`$0{,}375$`),
    ],
    [
      ex(r`Mostre que, se $A$ e $B$ são independentes, $A^c$ e $B$ também são.`, r`$P(A^c\cap B)=P(B)-P(A\cap B)$.`, [r`$=P(B)-P(A)P(B)=(1-P(A))P(B)=P(A^c)P(B)$.`], r`São independentes`),
      ex(r`Tiram-se $5$ cartas de um baralho de $52$. $P(\text{todas de copas})$?`, r`$\binom{13}{5}$ sobre $\binom{52}{5}$.`, [r`$\frac{1287}{2\,598\,960}$.`], r`$\approx0{,}0005$`),
      ex(r`Problema de Monty Hall: você escolhe $1$ de $3$ portas; o apresentador abre uma das outras, sem prêmio, e oferece a troca. Vale trocar?`, r`Qual a chance de ter acertado de primeira?`, [r`Você acerta de primeira com probabilidade $\frac13$; nos outros $\frac23$ dos casos o prêmio está na porta que sobra.`], r`Sim: trocando, ganha com probabilidade $\frac23$`),
      ex(r`Três moedas. $P(\text{exatamente }2\text{ caras})$?`, r`$\binom32$ posições para as caras.`, [r`$\frac{3}{8}$.`], r`$\frac38$`),
      ex(r`Sorteia-se um ponto $(x,y)$ uniforme no quadrado $[0,1]^2$. $P(x+y<1)$?`, r`Probabilidade geométrica: área.`, [r`É o triângulo abaixo da reta $x+y=1$, de área $\frac12$.`], r`$\frac12$`),
    ],
  ],
  moreTopics: [],
};

export const variaveisAleatorias: Lesson = {
  slug: "variaveis-aleatorias",
  title: "Variáveis Aleatórias",
  summary: "Discretas e contínuas, esperança, variância e as distribuições mais usadas.",
  goals: [
    "Trabalhar com funções de probabilidade e densidades",
    "Calcular esperança e variância",
    "Usar as distribuições binomial, Poisson, uniforme, exponencial e normal",
    "Padronizar uma normal e consultar a tabela",
  ],
  sections: [
    {
      id: "definicao",
      title: "Discretas e contínuas",
      blocks: [
        {
          type: "text",
          text: r`Uma **variável aleatória** $X$ associa um número a cada resultado do experimento (número de caras, tempo de espera). Ela é **discreta** quando assume valores isolados (contáveis) e **contínua** quando pode assumir qualquer valor num intervalo.`,
        },
        {
          type: "formula",
          title: "Como se descrevem",
          text: r`**Discreta:** função de probabilidade $p(x)=P(X=x)$, com $\sum p(x)=1$. **Contínua:** densidade $f(x)\ge0$ com $\int f=1$, e $P(a\le X\le b)=\int_a^bf(x)\,dx$ (área sob a curva).`,
        },
        {
          type: "warning",
          text: r`Numa variável contínua, $P(X=a)=0$ para qualquer número $a$. A densidade $f(a)$ não é uma probabilidade e pode até passar de $1$.`,
        },
      ],
    },
    {
      id: "esperanca",
      title: "Esperança e variância",
      blocks: [
        {
          type: "formula",
          title: "Definições",
          text: r`$$E[X]=\sum x\,p(x)\ \ \text{ou}\ \ \int x\,f(x)\,dx,\qquad\operatorname{Var}(X)=E[X^2]-(E[X])^2,\qquad\sigma=\sqrt{\operatorname{Var}(X)}.$$`,
        },
        {
          type: "list",
          items: [
            r`$E[aX+b]=aE[X]+b$ e $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$: somar constante não muda a variância.`,
            r`$E[X+Y]=E[X]+E[Y]$ sempre. $\operatorname{Var}(X\pm Y)=\operatorname{Var}X+\operatorname{Var}Y$ se forem **independentes** (repare: as variâncias se somam mesmo na diferença).`,
          ],
        },
        {
          type: "example",
          statement: r`$X$ vale $1,2,3$ com probabilidades $0{,}2;\ 0{,}5;\ 0{,}3$. Calcule $E[X]$ e $\operatorname{Var}(X)$.`,
          steps: [
            r`$E[X]=0{,}2+1{,}0+0{,}9=2{,}1$.`,
            r`$E[X^2]=0{,}2+2{,}0+2{,}7=4{,}9$; $\operatorname{Var}=4{,}9-2{,}1^2=4{,}9-4{,}41$.`,
          ],
          answer: r`$E=2{,}1$, $\operatorname{Var}=0{,}49$`,
        },
      ],
    },
    {
      id: "distribuicoes",
      title: "Distribuições principais",
      blocks: [
        {
          type: "list",
          items: [
            r`**Binomial** $(n,p)$: número de sucessos em $n$ tentativas independentes. $P(X=k)=\binom nkp^k(1-p)^{n-k}$, $E=np$, $\operatorname{Var}=np(1-p)$.`,
            r`**Poisson** $(\lambda)$: número de ocorrências num intervalo, com taxa média $\lambda$. $P(X=k)=\dfrac{e^{-\lambda}\lambda^k}{k!}$, $E=\operatorname{Var}=\lambda$.`,
            r`**Uniforme** $[a,b]$: $f=\frac{1}{b-a}$, $E=\frac{a+b}{2}$, $\operatorname{Var}=\frac{(b-a)^2}{12}$.`,
            r`**Exponencial** $(\lambda)$: tempo de espera. $f(x)=\lambda e^{-\lambda x}$, $P(X>t)=e^{-\lambda t}$, $E=\frac1\lambda$. Não tem memória.`,
            r`**Normal** $(\mu,\sigma)$: a curva em sino. Padronize com $Z=\dfrac{X-\mu}{\sigma}$ e use a tabela da normal padrão.`,
          ],
        },
        {
          type: "formula",
          title: "Valores da normal para lembrar",
          text: r`$P(|Z|<1)\approx68\%$, $P(|Z|<1{,}96)\approx95\%$, $P(|Z|<2{,}576)\approx99\%$; $P(Z<2)\approx0{,}9772$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$X$ vale $1,2,3$ com probabilidades $0{,}2;\ 0{,}5;\ 0{,}3$. Calcule $E[X]$.`, r`$\sum xp(x)$.`, [r`$0{,}2+1+0{,}9$.`], r`$2{,}1$`),
      ex(r`$p(x)=\frac x6$, para $x=1,2,3$, é uma função de probabilidade?`, r`Some.`, [r`$\frac{1+2+3}{6}=1$ e todos são positivos.`], r`Sim`),
      ex(r`Bernoulli com $p=0{,}3$: esperança e variância.`, r`$E=p$, $\operatorname{Var}=p(1-p)$.`, [r`$0{,}3$ e $0{,}3\cdot0{,}7$.`], r`$0{,}3$ e $0{,}21$`),
      ex(r`Binomial com $n=10$ e $p=0{,}5$: $E[X]$?`, r`$np$.`, [r`$10\cdot0{,}5$.`], r`$5$`),
      ex(r`$f(x)=2x$ em $[0,1]$. Calcule $P\left(X<\frac12\right)$.`, r`Integre a densidade.`, [r`$\int_0^{1/2}2x\,dx=\frac14$.`], r`$\frac14$`),
    ],
    [
      ex(r`Variância do $X$ do exercício 1.`, r`$E[X^2]-(E[X])^2$.`, [r`$E[X^2]=4{,}9$; $4{,}9-4{,}41$.`], r`$0{,}49$`),
      ex(r`Binomial $n=4$, $p=\frac12$: $P(X=2)$?`, r`$\binom42\left(\frac12\right)^4$.`, [r`$\frac{6}{16}$.`], r`$\frac38$`),
      ex(r`Poisson com $\lambda=2$: $P(X=0)$?`, r`$e^{-\lambda}$.`, [r`$e^{-2}$.`], r`$\approx0{,}135$`),
      ex(r`Uniforme em $[0,10]$: $P(2<X<5)$, $E[X]$ e $\operatorname{Var}(X)$.`, r`Fórmulas da uniforme.`, [r`$\frac{3}{10}$; $5$; $\frac{100}{12}$.`], r`$0{,}3$; $5$; $\frac{25}{3}$`),
      ex(r`$E[X]=4$ e $\operatorname{Var}(X)=1$. Calcule $E[2X+3]$ e $\operatorname{Var}(2X+3)$.`, r`Propriedades.`, [r`$2\cdot4+3$; $2^2\cdot1$.`], r`$11$ e $4$`),
    ],
    [
      ex(r`$f(x)=kx^2$ em $[0,2]$. Ache $k$ e $E[X]$.`, r`$\int f=1$.`, [r`$k\cdot\frac83=1\Rightarrow k=\frac38$.`, r`$E=\int_0^2x\cdot\frac38x^2dx=\frac38\cdot\frac{16}{4}$.`], r`$k=\frac38$, $E[X]=\frac32$`),
      ex(r`Exponencial com $\lambda=0{,}5$: $P(X>2)$ e média.`, r`$P(X>t)=e^{-\lambda t}$.`, [r`$e^{-1}$; $\frac1{0{,}5}$.`], r`$\approx0{,}368$; média $2$`),
      ex(r`$X$ normal com $\mu=50$, $\sigma=10$. $P(X>70)$? ($P(Z<2)=0{,}9772$.)`, r`Padronize.`, [r`$Z=\frac{70-50}{10}=2$; $1-0{,}9772$.`], r`$\approx0{,}0228$`),
      ex(r`Binomial $n=5$, $p=0{,}2$: $P(X\ge1)$?`, r`Complementar.`, [r`$1-0{,}8^5=1-0{,}32768$.`], r`$0{,}67232$`),
      ex(r`Chegam em média $3$ ligações por hora (Poisson). $P(\text{no máximo }1\text{ ligação})$?`, r`$P(0)+P(1)$.`, [r`$e^{-3}(1+3)$.`], r`$4e^{-3}\approx0{,}199$`),
    ],
    [
      ex(r`Mostre que a exponencial não tem memória: $P(X>s+t\mid X>s)=P(X>t)$.`, r`Use $P(X>t)=e^{-\lambda t}$.`, [r`$\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$.`], r`Vale`),
      ex(r`Mostre que $\operatorname{Var}(X)=E[X^2]-(E[X])^2$.`, r`Expanda $E[(X-\mu)^2]$.`, [r`$E[X^2-2\mu X+\mu^2]=E[X^2]-2\mu^2+\mu^2$.`], r`$E[X^2]-\mu^2$`),
      ex(r`$X$ e $Y$ independentes, com variâncias $2$ e $3$. Calcule $\operatorname{Var}(X+Y)$ e $\operatorname{Var}(X-Y)$.`, r`As variâncias se somam nos dois casos.`, [r`$2+3$ e $2+(-1)^2\cdot3$.`], r`$5$ e $5$`),
      ex(r`$X$ normal com $\mu=100$, $\sigma=15$. Ache $c$ com $P(X<c)=0{,}975$.`, r`$z=1{,}96$.`, [r`$c=100+1{,}96\cdot15$.`], r`$c=129{,}4$`),
      ex(r`Em média, quantos lançamentos de um dado são precisos até sair o primeiro $6$?`, r`Geométrica: $E=\frac1p$.`, [r`$p=\frac16$.`], r`$6$`),
    ],
  ],
  moreTopics: [],
};

export const estatisticaDescritiva: Lesson = {
  slug: "estatistica",
  title: "Estatística",
  summary: "Medidas de posição e dispersão, quartis, outliers, correlação e reta de regressão.",
  goals: [
    "Calcular média, mediana e moda",
    "Calcular variância, desvio padrão e coeficiente de variação",
    "Achar quartis e identificar outliers",
    "Calcular correlação e a reta de mínimos quadrados",
  ],
  sections: [
    {
      id: "posicao",
      title: "Medidas de posição",
      blocks: [
        {
          type: "list",
          items: [
            r`**Média:** $\bar x=\frac{1}{n}\sum x_i$. Com pesos: $\frac{\sum w_ix_i}{\sum w_i}$.`,
            r`**Mediana:** o valor do meio dos dados **ordenados** (com $n$ par, a média dos dois do meio).`,
            r`**Moda:** o valor que mais aparece.`,
          ],
        },
        {
          type: "warning",
          text: r`A média é puxada por valores extremos; a mediana não. Em $1,2,3,4,100$ a média é $22$, mas a mediana é $3$. Para salários ou preços de imóveis, a mediana costuma descrever melhor o "típico".`,
        },
      ],
    },
    {
      id: "dispersao",
      title: "Medidas de dispersão",
      blocks: [
        {
          type: "formula",
          title: "Variância e desvio padrão",
          text: r`Populacional: $\sigma^2=\frac1n\sum(x_i-\bar x)^2$. Amostral: $$s^2=\frac{1}{n-1}\sum(x_i-\bar x)^2,\qquad s=\sqrt{s^2}.$$ Divide-se por $n-1$ na amostra para não subestimar a variância da população.`,
        },
        {
          type: "example",
          statement: r`Variância amostral de $2,4,6,8$.`,
          steps: [
            r`$\bar x=5$; desvios $-3,-1,1,3$; quadrados $9,1,1,9$, soma $20$.`,
            r`$s^2=\frac{20}{3}$.`,
          ],
          answer: r`$s^2\approx6{,}67$, $s\approx2{,}58$`,
        },
        {
          type: "list",
          items: [
            r`**Coeficiente de variação:** $CV=\frac{s}{\bar x}$, a dispersão em relação à média (bom para comparar grupos de escalas diferentes).`,
            r`Somar uma constante a todos os dados soma à média e **não muda** $s$. Multiplicar por $k$ multiplica a média e $s$ por $k$, e a variância por $k^2$.`,
          ],
        },
      ],
    },
    {
      id: "quartis",
      title: "Quartis e outliers",
      blocks: [
        {
          type: "text",
          text: r`Os quartis dividem os dados ordenados em quatro partes: $Q_2$ é a mediana, $Q_1$ é a mediana da metade de baixo e $Q_3$ a da metade de cima. A **amplitude interquartil** é $AIQ=Q_3-Q_1$.`,
        },
        {
          type: "formula",
          title: "Regra dos outliers (boxplot)",
          text: r`Um valor é **discrepante** se estiver abaixo de $Q_1-1{,}5\,AIQ$ ou acima de $Q_3+1{,}5\,AIQ$.`,
        },
      ],
    },
    {
      id: "correlacao",
      title: "Correlação e regressão",
      blocks: [
        {
          type: "formula",
          title: "Coeficiente de correlação",
          text: r`$$r=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2\,\sum(y_i-\bar y)^2}},\qquad-1\le r\le1.$$ $r$ perto de $\pm1$: relação linear forte; perto de $0$: fraca.`,
        },
        {
          type: "formula",
          title: "Reta de regressão",
          text: r`$y=a+bx$ com $b=\dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$ e $a=\bar y-b\bar x$.`,
        },
        {
          type: "warning",
          text: r`Correlação não é causalidade: duas grandezas podem andar juntas porque ambas dependem de uma terceira.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Média de $2,4,6,8$.`, r`Some e divida por $4$.`, [r`$\frac{20}{4}$.`], r`$5$`),
      ex(r`Mediana de $3,1,4,1,5$.`, r`Ordene.`, [r`$1,1,3,4,5$.`], r`$3$`),
      ex(r`Moda de $2,3,3,5,7$.`, r`O mais frequente.`, [r`$3$ aparece duas vezes.`], r`$3$`),
      ex(r`Amplitude de dados que vão de $2$ a $10$.`, r`Máximo menos mínimo.`, [r`$10-2$.`], r`$8$`),
      ex(r`Mediana de $1,2,3,4$.`, r`$n$ par: média dos dois do meio.`, [r`$\frac{2+3}{2}$.`], r`$2{,}5$`),
    ],
    [
      ex(r`Variância e desvio padrão amostrais de $2,4,6,8$.`, r`Divida por $n-1$.`, [r`$\frac{20}{3}$.`], r`$s^2\approx6{,}67$; $s\approx2{,}58$`),
      ex(r`Variância populacional dos mesmos dados.`, r`Divida por $n$.`, [r`$\frac{20}{4}$.`], r`$5$`),
      ex(r`Média ponderada: nota $6$ (peso $2$) e nota $8$ (peso $3$).`, r`$\frac{\sum w_ix_i}{\sum w_i}$.`, [r`$\frac{12+24}{5}$.`], r`$7{,}2$`),
      ex(r`Quartis de $1,2,\dots,9$ e a amplitude interquartil.`, r`$Q_2=5$; mediana de cada metade.`, [r`$Q_1=$ mediana de $1..4=2{,}5$; $Q_3=$ mediana de $6..9=7{,}5$.`], r`$Q_1=2{,}5$, $Q_2=5$, $Q_3=7{,}5$; $AIQ=5$`),
      ex(r`Média $50$ e desvio padrão $5$. Coeficiente de variação?`, r`$\frac{s}{\bar x}$.`, [r`$\frac5{50}$.`], r`$10\%$`),
    ],
    [
      ex(r`Valores $1$ (freq. $2$), $2$ (freq. $5$), $3$ (freq. $3$). Média e mediana.`, r`$n=10$; a mediana é a média do 5º e 6º.`, [r`Média: $\frac{2+10+9}{10}=2{,}1$.`, r`Ordenados: $1,1,2,2,2,2,2,3,3,3$; 5º e 6º valem $2$.`], r`Média $2{,}1$; mediana $2$`),
      ex(r`Soma-se $10$ a todos os dados. O que acontece com a média e a variância?`, r`Deslocar não espalha.`, [r`A média aumenta $10$; os desvios não mudam.`], r`Média $+10$; variância igual`),
      ex(r`Multiplicam-se todos os dados por $2$. E agora?`, r`Escala.`, [r`Média e $s$ dobram; variância $\times4$.`], r`Média $\times2$, $s\times2$, variância $\times4$`),
      ex(r`$Q_1=10$ e $Q_3=20$. O valor $40$ é outlier?`, r`Limites $Q_1-1{,}5AIQ$ e $Q_3+1{,}5AIQ$.`, [r`$AIQ=10$; limite superior $20+15=35$.`], r`Sim ($40>35$)`),
      ex(r`Correlação entre $x=(1,2,3)$ e $y=(2,4,6)$.`, r`É uma reta exata?`, [r`$y=2x$: relação linear perfeita e crescente.`], r`$r=1$`),
    ],
    [
      ex(r`Correlação entre $x=(1,2,3)$ e $y=(3,1,2)$.`, r`Desvios e a fórmula.`, [r`$dx=(-1,0,1)$, $dy=(1,-1,0)$; $\sum dx\,dy=-1$; $\sum dx^2=\sum dy^2=2$.`], r`$r=-0{,}5$`),
      ex(r`Mostre que $\sum(x_i-\bar x)=0$.`, r`$\sum x_i=n\bar x$.`, [r`$\sum x_i-n\bar x=n\bar x-n\bar x$.`], r`$0$`),
      ex(r`Turma A: $10$ alunos, média $6$. Turma B: $30$ alunos, média $8$. Média geral?`, r`Ponderada pelos tamanhos.`, [r`$\frac{60+240}{40}$.`], r`$7{,}5$`),
      ex(r`Dados $1,2,3,4,100$: média e mediana. Qual representa melhor?`, r`Efeito do valor extremo.`, [r`Média $22$; mediana $3$.`], r`A mediana ($3$)`),
      ex(r`Reta de regressão para $x=(1,2,3)$ e $y=(2,3,5)$.`, r`$b=\frac{\sum dx\,dy}{\sum dx^2}$.`, [r`$\bar x=2$, $\bar y=\frac{10}{3}$; $\sum dx\,dy=3$, $\sum dx^2=2$: $b=1{,}5$.`, r`$a=\frac{10}{3}-3=\frac13$.`], r`$y=\frac13+1{,}5x$`),
    ],
  ],
  moreTopics: [],
};

export const estimadores: Lesson = {
  slug: "estimadores-e-intervalo-de-confianca",
  title: "Estimadores e Intervalo de Confiança",
  summary: "Estimar a média e a proporção da população, com margem de erro.",
  goals: [
    "Entender estimador, viés e erro padrão",
    "Usar o Teorema Central do Limite",
    "Montar intervalos de confiança para média e proporção",
    "Calcular o tamanho de amostra necessário",
  ],
  sections: [
    {
      id: "estimadores",
      title: "Estimadores",
      blocks: [
        {
          type: "text",
          text: r`Não dá para medir a população inteira, então usamos uma **amostra**. Um **estimador** é uma fórmula que, aplicada à amostra, dá um palpite para um parâmetro: $\bar X$ estima a média $\mu$; $\hat p$ (proporção na amostra) estima $p$; $s^2$ estima $\sigma^2$.`,
        },
        {
          type: "list",
          items: [
            r`**Não viesado:** em média acerta: $E[\bar X]=\mu$, $E[s^2]=\sigma^2$ (por isso o $n-1$).`,
            r`**Erro padrão:** o desvio padrão do estimador. Para a média: $\dfrac{\sigma}{\sqrt n}$.`,
            r`**Erro quadrático médio:** $EQM=\operatorname{Var}+\text{viés}^2$; serve para comparar estimadores.`,
          ],
        },
        {
          type: "formula",
          title: "Teorema Central do Limite",
          text: r`Para $n$ grande (na prática $n\ge30$), $\bar X$ é aproximadamente normal com média $\mu$ e desvio $\frac{\sigma}{\sqrt n}$, **qualquer que seja** a distribuição da população.`,
        },
      ],
    },
    {
      id: "ic",
      title: "Intervalos de confiança",
      blocks: [
        {
          type: "formula",
          title: "Média, σ conhecido",
          text: r`$$\bar x\pm z\,\frac{\sigma}{\sqrt n},\qquad z=1{,}645\ (90\%),\ 1{,}96\ (95\%),\ 2{,}576\ (99\%).$$`,
        },
        {
          type: "formula",
          title: "Média, σ desconhecido (t de Student)",
          text: r`$$\bar x\pm t_{n-1}\,\frac{s}{\sqrt n},$$ com $t_{n-1}$ da tabela t com $n-1$ graus de liberdade.`,
        },
        {
          type: "formula",
          title: "Proporção",
          text: r`$$\hat p\pm z\sqrt{\frac{\hat p(1-\hat p)}{n}}.$$`,
        },
        {
          type: "example",
          statement: r`$\bar x=50$, $\sigma=10$, $n=100$. IC de $95\%$ para $\mu$.`,
          steps: [r`Erro padrão $\frac{10}{10}=1$; margem $1{,}96$.`],
          answer: r`$[48{,}04;\ 51{,}96]$`,
        },
        {
          type: "warning",
          text: r`"$95\%$ de confiança" **não** é "$95\%$ de chance de $\mu$ estar neste intervalo": $\mu$ é fixo. Quer dizer que $95\%$ dos intervalos construídos assim, em amostras diferentes, contêm $\mu$.`,
        },
      ],
    },
    {
      id: "tamanho",
      title: "Tamanho da amostra",
      blocks: [
        {
          type: "formula",
          title: "Para uma margem de erro E",
          text: r`Média: $n=\left(\dfrac{z\sigma}{E}\right)^2$. Proporção: $n=\dfrac{z^2\,p(1-p)}{E^2}$, usando $p=0{,}5$ quando não se sabe nada (o pior caso). Arredonde sempre **para cima**.`,
        },
        {
          type: "text",
          text: r`A margem cai com $\sqrt n$: para cortar a margem pela metade, é preciso **quadruplicar** a amostra.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Estimativa pontual da média com a amostra $4,6,8$.`, r`$\bar x$.`, [r`$\frac{18}{3}$.`], r`$6$`),
      ex(r`$30$ de $120$ entrevistados aprovam. Estimativa de $p$?`, r`$\hat p$.`, [r`$\frac{30}{120}$.`], r`$0{,}25$`),
      ex(r`Erro padrão da média com $\sigma=10$ e $n=25$.`, r`$\frac{\sigma}{\sqrt n}$.`, [r`$\frac{10}{5}$.`], r`$2$`),
      ex(r`Qual o $z$ de $95\%$ de confiança?`, r`Bilateral.`, [r`$P(|Z|<1{,}96)=0{,}95$.`], r`$1{,}96$`),
      ex(r`Aumentando $n$, o intervalo fica mais largo ou mais estreito?`, r`O erro padrão tem $\sqrt n$ embaixo.`, [r`Erro padrão menor.`], r`Mais estreito`),
    ],
    [
      ex(r`IC de $95\%$: $\bar x=50$, $\sigma=10$, $n=100$.`, r`$\bar x\pm1{,}96\cdot1$.`, [r`Margem $1{,}96$.`], r`$[48{,}04;\ 51{,}96]$`),
      ex(r`Mesmo caso, com $90\%$.`, r`$z=1{,}645$.`, [r`Margem $1{,}645$.`], r`$[48{,}355;\ 51{,}645]$`),
      ex(r`IC de $95\%$ para $p$ com $\hat p=0{,}4$ e $n=100$.`, r`Erro padrão $\sqrt{\frac{0{,}24}{100}}$.`, [r`$\approx0{,}049$; margem $\approx0{,}096$.`], r`$\approx[0{,}304;\ 0{,}496]$`),
      ex(r`$n=16$, $\bar x=20$, $s=4$, $t_{15}=2{,}131$ ($95\%$). IC para $\mu$.`, r`Erro padrão $\frac{4}{4}$.`, [r`Margem $2{,}131$.`], r`$[17{,}869;\ 22{,}131]$`),
      ex(r`Por que a variância amostral divide por $n-1$?`, r`Viés.`, [r`Dividindo por $n$, o estimador subestima $\sigma^2$ em média; com $n-1$ ele fica não viesado.`], r`Para que $E[s^2]=\sigma^2$`),
    ],
    [
      ex(r`Que $n$ dá margem $2$, com $\sigma=10$ e $95\%$?`, r`$n=\left(\frac{z\sigma}{E}\right)^2$.`, [r`$(9{,}8)^2=96{,}04$; arredonde para cima.`], r`$97$`),
      ex(r`Que $n$ dá margem $0{,}05$ para uma proporção, $95\%$, sem informação prévia?`, r`Use $p=0{,}5$.`, [r`$\frac{1{,}96^2\cdot0{,}25}{0{,}0025}=384{,}16$.`], r`$385$`),
      ex(r`Interprete "IC de $95\%$ $=[48;52]$".`, r`Fala do método, não deste intervalo.`, [r`Se repetíssemos a amostragem muitas vezes, cerca de $95\%$ dos intervalos conteriam $\mu$.`], r`Confiança no procedimento`),
      ex(r`População com $\mu=100$ e $\sigma=12$; amostras de $n=36$. $P(\bar X>104)$? ($P(Z<2)=0{,}9772$)`, r`TCL: erro padrão $2$.`, [r`$z=\frac{4}{2}=2$.`], r`$\approx0{,}0228$`),
      ex(r`Para cortar a margem de erro pela metade, por quanto multiplicar $n$?`, r`A margem é proporcional a $\frac{1}{\sqrt n}$.`, [r`$\frac{1}{\sqrt{4n}}=\frac12\cdot\frac{1}{\sqrt n}$.`], r`Por $4$`),
    ],
    [
      ex(r`Mostre que $E[\bar X]=\mu$ e $\operatorname{Var}(\bar X)=\frac{\sigma^2}{n}$ (amostra independente).`, r`Linearidade e variâncias somando.`, [r`$E[\bar X]=\frac1n\sum E[X_i]=\mu$.`, r`$\operatorname{Var}(\bar X)=\frac{1}{n^2}\cdot n\sigma^2$.`], r`Valem`),
      ex(r`Mostre que $\frac1n\sum(X_i-\bar X)^2$ tem esperança $\frac{n-1}{n}\sigma^2$.`, r`$\sum(X_i-\bar X)^2=\sum X_i^2-n\bar X^2$.`, [r`$E=n(\sigma^2+\mu^2)-n\left(\frac{\sigma^2}{n}+\mu^2\right)=(n-1)\sigma^2$; divida por $n$.`], r`É viesado para baixo`),
      ex(r`IC de $99\%$: $\bar x=200$, $\sigma=30$, $n=36$.`, r`$z=2{,}576$; erro padrão $5$.`, [r`Margem $12{,}88$.`], r`$[187{,}12;\ 212{,}88]$`),
      ex(r`Um IC de $95\%$ (com $\sigma$ conhecido e $n=100$) deu $[48;52]$. Quanto vale $\sigma$?`, r`Margem $2=1{,}96\frac{\sigma}{10}$.`, [r`$\sigma=\frac{20}{1{,}96}$.`], r`$\approx10{,}2$`),
      ex(r`$T_1$ é não viesado com variância $4$; $T_2$ tem viés $1$ e variância $2$. Qual tem menor EQM?`, r`$EQM=\operatorname{Var}+\text{viés}^2$.`, [r`$EQM_1=4$; $EQM_2=2+1=3$.`], r`$T_2$`),
    ],
  ],
  moreTopics: [],
};

export const testesHipoteses: Lesson = {
  slug: "testes-de-hipoteses-e-de-aderencia",
  title: "Testes de Hipóteses e de Aderência",
  summary: "Hipóteses, erros, p-valor, testes z e t, e o qui-quadrado.",
  goals: [
    "Formular H₀ e H₁ e entender os erros tipo I e II",
    "Fazer testes z e t para a média e testes para proporção",
    "Usar o p-valor para decidir",
    "Aplicar o qui-quadrado de aderência e de independência",
  ],
  sections: [
    {
      id: "logica",
      title: "A lógica do teste",
      blocks: [
        {
          type: "text",
          text: r`A **hipótese nula** $H_0$ é a afirmação "sem novidade" ($\mu=50$, a moeda é honesta). A **alternativa** $H_1$ é o que se quer mostrar ($\mu\ne50$, $\mu>50$...). Supõe-se $H_0$ verdadeira e verifica-se se os dados seriam improváveis demais sob ela.`,
        },
        {
          type: "list",
          items: [
            r`**Erro tipo I:** rejeitar $H_0$ verdadeira. Probabilidade $\alpha$ (o nível de significância, em geral $5\%$).`,
            r`**Erro tipo II:** não rejeitar $H_0$ falsa. Probabilidade $\beta$; o **poder** do teste é $1-\beta$.`,
            r`**p-valor:** probabilidade, supondo $H_0$, de obter um resultado tão extremo quanto o observado. Rejeite $H_0$ se $p\le\alpha$.`,
          ],
        },
        {
          type: "warning",
          text: r`"Não rejeitar $H_0$" não prova que $H_0$ é verdadeira: só diz que os dados não trouxeram evidência suficiente contra ela.`,
        },
      ],
    },
    {
      id: "media",
      title: "Testes para média e proporção",
      blocks: [
        {
          type: "formula",
          title: "Estatísticas de teste",
          text: r`Média, $\sigma$ conhecido: $z=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}$. Média, $\sigma$ desconhecido: $t=\dfrac{\bar x-\mu_0}{s/\sqrt n}$ ($n-1$ g.l.). Proporção: $z=\dfrac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}$.`,
        },
        {
          type: "text",
          text: r`Compare com o valor crítico: bilateral a $5\%$, rejeite se $|z|>1{,}96$; unilateral a $5\%$, rejeite se $z>1{,}645$ (ou $z<-1{,}645$, conforme $H_1$).`,
        },
        {
          type: "example",
          statement: r`$H_0:\mu=50$ contra $H_1:\mu\ne50$; $\bar x=52$, $\sigma=10$, $n=100$, $\alpha=5\%$.`,
          steps: [r`$z=\frac{52-50}{10/10}=2$.`, r`$|z|=2>1{,}96$.`],
          answer: r`Rejeita $H_0$ (p-valor $\approx0{,}046$)`,
        },
      ],
    },
    {
      id: "qui-quadrado",
      title: "Qui-quadrado",
      blocks: [
        {
          type: "formula",
          title: "Estatística",
          text: r`$$\chi^2=\sum\frac{(O-E)^2}{E},$$ com $O$ as frequências observadas e $E$ as esperadas sob $H_0$. Rejeite $H_0$ se $\chi^2$ passar do valor crítico da tabela.`,
        },
        {
          type: "list",
          items: [
            r`**Aderência:** os dados seguem uma distribuição dada? Graus de liberdade: (número de categorias) $-1$ (menos os parâmetros estimados).`,
            r`**Independência** numa tabela $r\times c$: $E=\dfrac{(\text{total da linha})(\text{total da coluna})}{n}$, com $(r-1)(c-1)$ graus de liberdade.`,
          ],
        },
        {
          type: "example",
          statement: r`Um dado é lançado $60$ vezes: $8,9,12,11,6,14$. É honesto? ($\chi^2_{5;\,5\%}=11{,}07$)`,
          steps: [r`Esperado $10$ em cada face. $\chi^2=\frac{4+1+4+1+16+16}{10}=4{,}2$.`],
          answer: r`$4{,}2<11{,}07$: não se rejeita que o dado seja honesto`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Hipóteses para testar se a média mudou em relação a $50$.`, r`Bilateral.`, [r`"Mudou" pode ser para cima ou para baixo.`], r`$H_0:\mu=50$; $H_1:\mu\ne50$`),
      ex(r`O que é o erro tipo I?`, r`Rejeitar quando não devia.`, [r`Rejeitar $H_0$ sendo ela verdadeira; probabilidade $\alpha$.`], r`Rejeitar $H_0$ verdadeira`),
      ex(r`p-valor $=0{,}03$ com $\alpha=5\%$. Decisão?`, r`$p\le\alpha$?`, [r`$0{,}03\le0{,}05$.`], r`Rejeita $H_0$`),
      ex(r`Valores críticos bilaterais a $5\%$.`, r`$95\%$ no meio.`, [r`$\pm1{,}96$.`], r`$\pm1{,}96$`),
      ex(r`Valor crítico unilateral à direita a $5\%$.`, r`$5\%$ numa cauda só.`, [r`$1{,}645$.`], r`$1{,}645$`),
    ],
    [
      ex(r`$\bar x=52$, $\mu_0=50$, $\sigma=10$, $n=100$, bilateral $5\%$.`, r`$z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}$.`, [r`$z=2>1{,}96$.`], r`Rejeita $H_0$`),
      ex(r`Mesmo caso com $n=25$.`, r`O erro padrão vira $2$.`, [r`$z=1<1{,}96$.`], r`Não rejeita`),
      ex(r`$n=16$, $\bar x=53$, $s=8$, $\mu_0=50$, $t_{15;2{,}5\%}=2{,}131$ (bilateral $5\%$).`, r`$t=\frac{3}{8/4}$.`, [r`$t=1{,}5<2{,}131$.`], r`Não rejeita`),
      ex(r`$\hat p=0{,}56$ com $n=400$; $H_0:p=0{,}5$, bilateral $5\%$.`, r`Erro padrão $\sqrt{\frac{0{,}25}{400}}=0{,}025$.`, [r`$z=\frac{0{,}06}{0{,}025}=2{,}4$.`], r`Rejeita $H_0$`),
      ex(r`p-valor bilateral para $z=2$. ($P(Z>2)=0{,}0228$)`, r`Duas caudas.`, [r`$2\cdot0{,}0228$.`], r`$0{,}0456$`),
    ],
    [
      ex(r`Um dado em $60$ lançamentos: $8,9,12,11,6,14$. É honesto a $5\%$? ($\chi^2_{5}=11{,}07$)`, r`Esperado $10$ por face.`, [r`$\chi^2=4{,}2$.`], r`Não se rejeita a honestidade`),
      ex(r`Afirma-se que $\mu<100$. $\bar x=97$, $\sigma=6$, $n=36$, $\alpha=5\%$.`, r`Unilateral à esquerda; erro padrão $1$.`, [r`$z=-3<-1{,}645$.`], r`Rejeita $H_0:\mu=100$; há evidência de $\mu<100$`),
      ex(r`O que é o poder de um teste e como aumentá-lo?`, r`$1-\beta$.`, [r`É a chance de rejeitar $H_0$ quando ela é falsa; aumenta com $n$ maior, efeito maior ou $\alpha$ maior.`], r`$1-\beta$; aumentar $n$ é o jeito usual`),
      ex(r`Tabela $2\times2$: $${"\\begin{bmatrix}30&20\\\\20&30\\end{bmatrix}"}$, $n=100$. Há associação a $5\%$? ($\chi^2_1=3{,}84$)`, r`Esperados: $25$ em cada casa.`, [r`$\chi^2=4\cdot\frac{5^2}{25}=4$.`], r`$4>3{,}84$: rejeita a independência`),
      ex(r`Qual a relação entre um IC de $95\%$ e um teste bilateral a $5\%$?`, r`$\mu_0$ dentro ou fora do intervalo.`, [r`Rejeita-se $H_0:\mu=\mu_0$ exatamente quando $\mu_0$ fica fora do IC.`], r`São equivalentes`),
    ],
    [
      ex(r`Uma moeda dá $60$ caras em $100$ lançamentos. É honesta a $5\%$?`, r`Teste de proporção.`, [r`Erro padrão $0{,}05$; $z=\frac{0{,}1}{0{,}05}=2$.`], r`Rejeita $H_0$ (p-valor $\approx0{,}046$)`),
      ex(r`$H_0:\mu=50$, $H_1:\mu>50$, $\sigma=10$, $n=100$, $\alpha=5\%$. Qual o poder se $\mu=52$? ($P(Z<0{,}355)\approx0{,}639$)`, r`Ache a região de rejeição em $\bar x$.`, [r`Rejeita se $\bar x>50+1{,}645\cdot1=51{,}645$.`, r`Com $\mu=52$: $P(\bar X>51{,}645)=P(Z>-0{,}355)$.`], r`$\approx0{,}639$`),
      ex(r`Por que, com $n$ muito grande, quase toda diferença vira "significativa"?`, r`O erro padrão encolhe.`, [r`$z$ cresce com $\sqrt n$: diferenças pequenas (e sem importância prática) passam a ser detectadas.`], r`Significância estatística $\ne$ importância prática`),
      ex(r`Teoria genética prevê $3:1$. Em $120$ plantas: $84$ e $36$. Os dados aderem a $5\%$? ($\chi^2_1=3{,}84$)`, r`Esperados $90$ e $30$.`, [r`$\chi^2=\frac{36}{90}+\frac{36}{30}=0{,}4+1{,}2=1{,}6$.`], r`Sim: $1{,}6<3{,}84$`),
      ex(r`Por que se diz "não rejeitar $H_0$" e não "aceitar $H_0$"?`, r`Ausência de evidência.`, [r`Pode haver diferença real que a amostra não teve poder para detectar (erro tipo II).`], r`Não rejeitar não prova $H_0$`),
    ],
  ],
  moreTopics: [],
};
