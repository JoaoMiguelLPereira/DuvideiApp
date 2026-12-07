import type { Exam, ExamQuestion } from "./types";

/**
 * Primeiras provas de Probabilidade e Estatística (Probest) da UFRJ:
 * probabilidade total, Bayes, binomial, Poisson, exponencial, normal e TCL.
 * Os enunciados são os das provas; as resoluções são nossas. Ainda sem os
 * PDFs oficiais.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const pe_p1_2026_2: Exam = {
  slug: "p1-2026-2",
  title: "P1",
  semester: "2026.2",
  details: "Probest, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Em um certo ponto de ônibus, o tempo entre as chegadas sucessivas de dois ônibus da mesma linha, medido em horas, segue uma distribuição exponencial com média de $20$ minutos. Qual a probabilidade de que, nesse ponto, passem pelo menos dois ônibus da mesma linha em um intervalo de uma hora? Assuma independência entre as chegadas.`,
      [
        r`Tempos entre chegadas exponenciais e independentes formam um processo de Poisson. Média de $20$ min $=\frac13$ h, então a taxa é $\lambda=3$ ônibus por hora.`,
        r`O número de ônibus em 1 hora é $N\sim\text{Poisson}(3)$.`,
        r`$P(N\ge2)=1-P(N=0)-P(N=1)=1-e^{-3}-3e^{-3}=1-4e^{-3}\approx1-0{,}1991=0{,}8009$.`,
      ],
      r`(C) $80{,}09\%$`,
      { options: [r`$22{,}4\%$`, r`$42{,}32\%$`, r`$80{,}09\%$`, r`$95{,}02\%$`] },
    ),
    q(
      "Questão 2",
      r`Em uma cooperativa agrícola, cada saca de café colhida é classificada como tipo exportação (grau premium) com probabilidade $35\%$, independentemente das demais sacas. Se $5$ sacas forem selecionadas aleatoriamente para uma auditoria de qualidade, qual é a probabilidade de que exatamente $2$ sejam classificadas como tipo exportação?`,
      [
        r`$X$ = número de sacas premium entre 5: $X\sim\text{Binomial}(5;\ 0{,}35)$.`,
        r`$P(X=2)=\binom52(0{,}35)^2(0{,}65)^3=10\cdot0{,}1225\cdot0{,}274625\approx0{,}3364$.`,
      ],
      r`(A) $33{,}64\%$`,
      { options: [r`$33{,}64\%$`, r`$31{,}24\%$`, r`$23{,}52\%$`, r`$18{,}11\%$`, r`$76{,}48\%$`] },
    ),
    q(
      "Questão 3",
      r`Um sistema de detecção de fraudes é aplicado a um subconjunto de transações financeiras consideradas de alto risco (por exemplo, valores elevados ou padrões de compra atípicos). Dentre essas transações de alto risco, $15\%$ são de fato fraudulentas. O sistema classifica uma transação como suspeita com probabilidade $80\%$ dado que ela é de fato fraudulenta (sensibilidade do sistema), e classifica corretamente como não suspeita com probabilidade $92\%$ dado que ela é legítima (especificidade do sistema). Suponha que uma transação de alto risco seja selecionada ao acaso e classificada pelo sistema como suspeita. Qual é a probabilidade de que essa transação seja de fato fraudulenta?`,
      [
        r`$P(F)=0{,}15$, $P(S\mid F)=0{,}80$ e, como a especificidade é $92\%$, $P(S\mid L)=0{,}08$.`,
        r`Probabilidade total: $P(S)=0{,}15\cdot0{,}80+0{,}85\cdot0{,}08=0{,}12+0{,}068=0{,}188$.`,
        r`Bayes: $P(F\mid S)=\dfrac{0{,}12}{0{,}188}\approx0{,}6383$.`,
      ],
      r`(D) $63{,}83\%$`,
      { options: [r`$98{,}27\%$`, r`$36{,}17\%$`, r`$15{,}00\%$`, r`$63{,}83\%$`, r`$6{,}38\%$`] },
    ),
    q(
      "Questão 4",
      r`As notas de uma prova de proficiência em Estatística, $X$, podem ser modeladas por uma variável aleatória Normal com $X\sim N(\mu=60,\sigma^2=225)$. Qual é o valor do intervalo interquartil $\text{DIQ}(X)=Q_3(X)-Q_1(X)$?`,
      [
        r`$\sigma=\sqrt{225}=15$. Na normal padrão, os quartis são $\pm z_{0{,}75}=\pm0{,}6745$.`,
        r`$Q_1=60-0{,}6745\cdot15$ e $Q_3=60+0{,}6745\cdot15$.`,
        r`$\text{DIQ}=2\cdot0{,}6745\cdot15\approx20{,}23$. (Não depende de $\mu$.)`,
      ],
      r`(A) $20{,}23$`,
      { options: [r`$20{,}23$`, r`$30{,}00$`, r`$10{,}12$`, r`$15{,}00$`, r`$225{,}00$`] },
    ),
    q(
      "Questão 5",
      r`O tempo de espera de um cliente na fila de um caixa de supermercado, $T$, pode ser modelado por uma variável aleatória contínua com distribuição Exponencial de média $2$ minutos. Sejam $U$ e $V$ duas variáveis indicadoras (Bernoulli), função de $T$: $U=1$ se $T>2$ minutos e $V=1$ se $T>5$ minutos. Qual é o valor de $P(U=1,V=0)$?`,
      [
        r`$U=1$ e $V=0$ significa $T>2$ e $T\le5$, ou seja, $2<T\le5$.`,
        r`Com média 2, $P(T>t)=e^{-t/2}$.`,
        r`$P(2<T\le5)=e^{-1}-e^{-2{,}5}\approx0{,}3679-0{,}0821=0{,}2858$.`,
      ],
      r`(D) $28{,}58\%$`,
      { options: [r`$8{,}21\%$`, r`$63{,}21\%$`, r`$91{,}79\%$`, r`$28{,}58\%$`] },
    ),
    q(
      "Questão 6",
      r`Um grande caminhão de uma empresa de mudanças transporta móveis cujos pesos são variáveis aleatórias independentes e identicamente distribuídas, cada um com média $\mu=50$ kg e desvio padrão $\sigma=10$ kg. Para proteger os móveis mais frágeis durante o transporte, cada um recebe uma embalagem reforçada, de modo que o novo peso de cada móvel embalado é dobrado e acrescido de $3$ kg: $Y=2X+3$. Nesse cenário, o caminhão transporta apenas $75$ móveis embalados por vez, e sua capacidade máxima de carga é de $8{,}071$ toneladas. Utilizando o Teorema Central do Limite, qual é a probabilidade aproximada de que a capacidade do caminhão seja excedida?`,
      [
        r`Cada móvel embalado: $E(Y)=2\cdot50+3=103$ kg e $\text{DP}(Y)=2\cdot10=20$ kg (somar 3 não muda a dispersão).`,
        r`Soma de 75: $E(S)=75\cdot103=7725$ kg e $\text{Var}(S)=75\cdot400=30000$, então $\text{DP}(S)=\sqrt{30000}\approx173{,}2$ kg.`,
        r`Pelo TCL, $S\approx N(7725;\ 173{,}2^2)$. Capacidade $8071$ kg: $z=\dfrac{8071-7725}{173{,}2}\approx2{,}00$.`,
        r`$P(S>8071)\approx P(Z>2{,}00)=1-0{,}9772=0{,}0228\approx2{,}29\%$.`,
      ],
      r`(D) $2{,}29\%$`,
      { options: [r`$0{,}00\%$`, r`$40{,}88\%$`, r`$7{,}89\%$`, r`$2{,}29\%$`, r`$97{,}71\%$`] },
    ),
    q(
      "Questão 7",
      r`No setor de emergência de um certo hospital, tem-se que em $30\%$ dos casos é necessária alguma intervenção cirúrgica. Suponha que em dado dia foram registrados $48$ casos. Usando a aproximação da binomial pela normal com correção pela continuidade, determine a probabilidade do número de cirurgias ter sido menor ou igual a $13$, assumindo independência entre os casos.`,
      [
        r`$X\sim\text{Binomial}(48;\ 0{,}3)$: $\mu=48\cdot0{,}3=14{,}4$ e $\sigma^2=14{,}4\cdot0{,}7=10{,}08$, $\sigma\approx3{,}175$.`,
        r`Correção de continuidade: $P(X\le13)\approx P(Y\le13{,}5)$ com $Y$ normal.`,
        r`$z=\dfrac{13{,}5-14{,}4}{3{,}175}\approx-0{,}28$ e $\Phi(-0{,}28)\approx0{,}388$.`,
      ],
      r`(B) $0{,}388$`,
      { options: [r`$0{,}612$`, r`$0{,}388$`, r`$0{,}67$`, r`$0{,}472$`, r`$0{,}33$`] },
    ),
    q(
      "Questão 8",
      r`Uma pessoa, quando vai para o trabalho, utiliza apenas uma das três seguintes possibilidades: seu carro $20\%$ das vezes, anda a pé $25\%$ das vezes e anda de ônibus $55\%$ das vezes. Ela se atrasa $2\%$ das vezes quando pega o carro; ela se atrasa $10\%$ das vezes quando anda a pé e ela se atrasa $9\%$ das vezes quando pega o ônibus. Qual é a probabilidade de ela se atrasar em uma ida ao trabalho?`,
      [
        r`Probabilidade total: $P(A)=\sum P(A\mid M_i)P(M_i)$.`,
        r`$P(A)=0{,}20\cdot0{,}02+0{,}25\cdot0{,}10+0{,}55\cdot0{,}09=0{,}004+0{,}025+0{,}0495=0{,}0785$.`,
      ],
      r`(E) $7{,}85\%$`,
      { options: [r`$2{,}50\%$`, r`$0{,}40\%$`, r`$4{,}95\%$`, r`$21{,}00\%$`, r`$7{,}85\%$`] },
    ),
    q(
      "Questão 9",
      r`Seja $X$ uma variável aleatória com distribuição de Poisson. Analise as seguintes afirmativas:

**I)** Se $X\sim\text{Poisson}(\lambda)$, então $E(X)=\text{Var}(X)=\lambda$.

**II)** Se $X\sim\text{Poisson}(\lambda)$, a probabilidade de $X$ assumir um valor não inteiro é sempre igual a zero.

**III)** Se $X_1\sim\text{Poisson}(\lambda_1)$ e $X_2\sim\text{Poisson}(\lambda_2)$ são independentes, então $X_1+X_2\sim\text{Poisson}(\lambda_1+\lambda_2)$.

**IV)** O parâmetro $\lambda$ de uma distribuição de Poisson representa necessariamente uma contagem de eventos ao longo de um intervalo de tempo, nunca podendo estar associado a uma contagem em uma área ou volume.

**V)** A distribuição de Poisson pode ser usada para aproximar a distribuição $\text{Binomial}(n,p)$ quando $n$ é pequeno e $p$ é próximo de $0{,}5$, adotando-se $\lambda=np$.

Quais alternativas são verdadeiras?`,
      [
        r`I: verdadeira, média e variância da Poisson são ambas $\lambda$.`,
        r`II: verdadeira. A Poisson só assume valores $0,1,2,\dots$`,
        r`III: verdadeira. Soma de Poissons independentes é Poisson, com as taxas somadas.`,
        r`IV: falsa. A Poisson conta eventos em qualquer "região": tempo, comprimento, área ou volume (defeitos por m², bactérias por mL).`,
        r`V: falsa. A aproximação vale para $n$ grande e $p$ pequeno (eventos raros), não para $n$ pequeno e $p\approx0{,}5$.`,
      ],
      r`(B) Apenas I, II e III são verdadeiras.`,
      {
        options: [
          "Apenas I, II e IV são verdadeiras.",
          "Apenas I, II e III são verdadeiras.",
          "Apenas I, II, III e V são verdadeiras.",
          "Apenas I, II, III e IV são verdadeiras.",
          "Apenas I, II, III, IV e V são verdadeiras.",
        ],
      },
    ),
    q(
      "Questão 10",
      r`O tempo de vida útil de um certo componente eletrônico, $T$, pode ser modelado por uma variável aleatória contínua com distribuição Exponencial de vida média $4$ anos. Seja $F(t)=P(T\le t)$ a função de distribuição acumulada de $T$. Quais são, respectivamente, os valores de $F(2)$ e $F(5)$ (nessa ordem)?`,
      [
        r`Média 4: $F(t)=1-e^{-t/4}$.`,
        r`$F(2)=1-e^{-0{,}5}\approx1-0{,}6065=0{,}3935$.`,
        r`$F(5)=1-e^{-1{,}25}\approx1-0{,}2865=0{,}7135$.`,
      ],
      r`(B) $39{,}35\%$ e $71{,}35\%$`,
      {
        options: [
          r`$51{,}39\%$ e $83{,}53\%$`,
          r`$39{,}35\%$ e $71{,}35\%$`,
          r`$22{,}12\%$ e $46{,}47\%$`,
          r`$60{,}65\%$ e $28{,}65\%$`,
        ],
      },
    ),
    q(
      "Questão 11",
      r`Seja $X$ uma variável aleatória Normal, $X\sim N(\mu,\sigma^2)$, com $\sigma>0$. Assinale a alternativa correta:`,
      [
        r`(B) é a padronização: $Z=\frac{X-\mu}{\sigma}\sim N(0,1)$ para quaisquer $\mu$ e $\sigma>0$.`,
        r`(A) é falsa: variável contínua tem $P(X=x)=0$ em todo ponto. (C) é falsa pelo mesmo motivo que (B) é verdadeira.`,
        r`(D) é falsa: em $x=\mu$ a densidade é máxima, não zero. (E) é falsa: a menos de 1 desvio ficam cerca de $68\%$; os $95\%$ são a cerca de 2 desvios.`,
      ],
      r`(B) A variável $Z=(X-\mu)/\sigma$ segue uma distribuição Normal padrão independentemente dos valores de $\mu$ e $\sigma$.`,
      {
        options: [
          r`$P(X=\mu)$ é maior do que $P(X=\mu+\sigma)$, pois $\mu$ é o valor mais provável de $X$.`,
          r`A variável $Z=(X-\mu)/\sigma$ segue uma distribuição Normal padrão independentemente dos valores de $\mu$ e $\sigma$.`,
          r`A variável $Z=(X-\mu)/\sigma$ só segue uma distribuição Normal padrão quando $\mu=0$.`,
          r`A função densidade de probabilidade de $X$ se anula no ponto $x=\mu$.`,
          r`Aproximadamente $95\%$ dos valores de $X$ estão a menos de um desvio padrão de distância da média $\mu$.`,
        ],
      },
    ),
    q(
      "Questão 12",
      r`Considere um espaço amostral $\Omega$ particionado pelos eventos $B_1,B_2,\dots,B_k$ (isto é, são disjuntos dois a dois, sua união é $\Omega$ e $P(B_i)>0$ para $i=1,2,\dots,k$), e seja $A$ um evento qualquer de $\Omega$, com $P(A)>0$. Analise as seguintes afirmativas:

**I)** A soma das probabilidades posteriores $P(B_i\mid A)$ sobre todo $i=1,\dots,k$ de uma partição é sempre igual a $1$, para qualquer evento $A$ com $P(A)>0$.

**II)** Se $P(A\mid B_i)$ é alta para um certo $i$, então $P(B_i\mid A)$ também será necessariamente alta, independentemente do valor de $P(B_i)$.

**III)** O Teorema de Bayes permite calcular $P(B_i\mid A)$ a partir de $P(A\mid B_i)$ e $P(B_i)$, para todo $i=1,\dots,k$, mesmo quando $P(A)$ não é conhecida diretamente, pois $P(A)$ pode ser obtida pela lei da probabilidade total.

**IV)** Se $B_1,B_2,\dots,B_k$ formam uma partição do espaço amostral $\Omega$, então para qualquer evento $A$, vale $P(A)=\sum_{i=1}^kP(A\mid B_i)P(B_i)$.

**V)** Os eventos $B_1,\dots,B_k$ de uma partição do espaço amostral são necessariamente independentes entre si.

Quais alternativas são verdadeiras?`,
      [
        r`I: verdadeira. Dado $A$, os $B_i$ continuam disjuntos e cobrem tudo: $\sum P(B_i\mid A)=\dfrac{P(A)}{P(A)}=1$.`,
        r`II: falsa. $P(B_i\mid A)$ depende também de $P(B_i)$: um teste muito sensível para uma doença rara ainda dá posterior baixa (é o caso da Questão 3).`,
        r`III e IV: verdadeiras. IV é a lei da probabilidade total, e é ela que fornece o denominador de Bayes em III.`,
        r`V: falsa. Disjuntos com probabilidade positiva são dependentes: $P(B_1\cap B_2)=0\neq P(B_1)P(B_2)$.`,
      ],
      r`(A) Apenas I, III e IV são verdadeiras.`,
      {
        options: [
          "Apenas I, III e IV são verdadeiras.",
          "Apenas I, II e IV são verdadeiras.",
          "Apenas I, IV e V são verdadeiras.",
          "Nenhuma afirmação é verdadeira.",
          "Apenas I, III, IV e V são verdadeiras.",
        ],
      },
    ),
  ],
};
