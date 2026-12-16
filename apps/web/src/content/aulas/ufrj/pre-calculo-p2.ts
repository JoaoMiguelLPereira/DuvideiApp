import type { Lesson } from "../types";

const r = String.raw;

export const polinomios: Lesson = {
  slug: "polinomios",
  title: "Polinômios",
  summary: "Divisão, Briot-Ruffini, teorema do resto, raízes racionais e relações de Girard.",
  goals: [
    "Dividir polinômios pela chave e por Briot-Ruffini",
    "Usar o teorema do resto",
    "Achar raízes e fatorar",
    "Usar soma e produto das raízes",
  ],
  sections: [
    {
      id: "por-que-polinomios",
      title: "Por que fatorar polinômios?",
      blocks: [
        {
          type: "text",
          text: r`No ensino médio, você usava Bhaskara para resolver equações do 2º grau ($ax^2+bx+c=0$). Mas no Pré-Cálculo e no Cálculo aparecem o tempo todo polinômios de grau $3$, $4$ ou maior — seja para cancelar indeterminações $\frac{0}{0}$ em limites, estudar sinais ou decompor frações.`,
        },
        {
          type: "intuition",
          title: "A estratégia é baixar o grau",
          text: r`Pense em fatorar um número inteiro como $84$: você descobre um divisor fácil (digamos $2$), divide ($84\div2=42$) e continua trabalhando com um número menor. Com polinômios funciona igual: se você descobre uma raiz $a$, sabe que $(x-a)$ divide $P(x)$. Dividindo por $(x-a)$, um polinômio de grau $3$ cai para grau $2$ — e aí Bhaskara resolve o resto!`,
        },
        {
          type: "recipe",
          title: "O roteiro padrão para achar raízes de grau ≥ 3",
          steps: [
            r`**Ache uma raiz $a$** testando valores simples ($\pm1,\pm2$) ou os candidatos a raízes racionais.`,
            r`**Divida $P(x)$ por $(x-a)$** usando Briot-Ruffini para obter o quociente $Q(x)$ de grau menor.`,
            r`**Resolva $Q(x)=0$** (com Bhaskara, se já for do 2º grau, ou repetindo o processo).`,
          ],
        },
      ],
    },
    {
      id: "divisao",
      title: "Divisão e Briot-Ruffini",
      blocks: [
        {
          type: "text",
          text: r`Dividir um polinômio $P(x)$ por um divisor $D(x)$ é encontrar o quociente $Q(x)$ e o resto $R(x)$ que satisfazem a identidade da divisão euclidiana:`,
        },
        {
          type: "formula",
          title: "Algoritmo da divisão de polinômios",
          text: r`$$P(x) = D(x)\cdot Q(x) + R(x)$$ onde $R(x)=0$ (divisão exata) ou o grau de $R(x)$ é **estritamente menor** que o grau de $D(x)$. Em particular, se você divide por $x-a$ (grau $1$), o resto $R$ é sempre uma constante (grau $0$).`,
        },
        {
          type: "compare",
          title: "Método da Chave vs. Briot-Ruffini",
          left: {
            label: "Briot-Ruffini (use sempre que puder)",
            tone: "good",
            items: [
              r`Serve para divisores do 1º grau da forma $x-a$.`,
              r`Trabalha só com os coeficientes e a raiz $a$, sem carregar $x$.`,
              r`Muito mais rápido e menos sujeito a erro de sinal.`,
            ],
          },
          right: {
            label: "Método da Chave (quando o divisor tem grau ≥ 2)",
            tone: "neutral",
            items: [
              r`Funciona para qualquer divisor, como $x^2-1$ ou $x^2+2x+3$.`,
              r`Exige alinhar os termos por grau e subtrair a cada passo.`,
              r`Se o divisor for $(x-a)(x-b)$, você pode evitar a chave aplicando Briot-Ruffini duas vezes seguidas.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Passo a passo do Briot-Ruffini (dividindo por x − a)",
          steps: [
            r`Escreva todos os coeficientes de $P(x)$ em ordem decrescente de grau, **completando com $0$** os termos que faltarem.`,
            r`Identifique $a$ com o sinal certo: para $x-3$, use $a=3$; para $x+2=x-(-2)$, use $a=-2$.`,
            r`Abaixe o primeiro coeficiente. A partir daí, **multiplique o último resultado por $a$ e some com o próximo coeficiente**.`,
            r`O último número obtido é o **resto $R$**. Os números anteriores são os coeficientes do **quociente $Q(x)$** (com grau $1$ unidade menor que $P$).`,
          ],
        },
        {
          type: "warning",
          text: r`Duas armadilhas clássicas no Briot-Ruffini: esquecer de colocar $0$ no lugar do termo faltante (como o $0x$ em $x^3-2x^2+3$) e usar o sinal errado de $a$ ao dividir por $x+k$ (o valor que zera $x+k$ é $-k$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Dividindo com Briot-Ruffini (e termo faltando)",
          open: true,
          statement: r`Divida $P(x)=x^3-2x^2+3$ por $x-1$.`,
          understand: r`Como o divisor é do tipo $x-a$ com $a=1$, usamos Briot-Ruffini. Note que o termo em $x$ não aparece em $P(x)$, então seu coeficiente é $0$.`,
          steps: [
            r`**Liste os coeficientes completos** de $x^3-2x^2+0x+3$: são $1,\ -2,\ 0,\ 3$, e a raiz do divisor é $a=1$.`,
            r`**Abaixe o primeiro coeficiente ($1$)** e multiplique por $a=1$, somando ao próximo ($-2$): $$1\cdot 1 + (-2) = -1.$$`,
            r`**Repita o processo** com $-1$ multiplicando por $a=1$ e somando ao coeficiente $0$: $$(-1)\cdot 1 + 0 = -1.$$`,
            r`**Último passo** com $-1$ multiplicando por $a=1$ e somando ao termo independente $3$: $$(-1)\cdot 1 + 3 = 2.$$`,
            r`**Leia a resposta:** a sequência final é $1,\ -1,\ -1\mid 2$. O último número é o resto $R=2$, e os três primeiros dão os coeficientes de $Q(x)$ de grau $2$: $1x^2-1x-1$.`,
          ],
          answer: r`$Q(x)=x^2-x-1$ e $R=2$`,
          pitfalls: [
            r`Se você esquecesse o $0$ de $0x$, faria a conta só com $1, -2, 3$ e acharia um quociente de grau $1$ em vez de grau $2$.`,
          ],
          takeaway: r`Antes de começar o Briot-Ruffini, confira se o total de coeficientes listados é igual a $(\text{grau de }P)+1$.`,
        },
        {
          type: "checkpoint",
          question: r`Você precisa dividir $P(x)=2x^3-5x+1$ por $x+2$ usando Briot-Ruffini. Qual linha de coeficientes e qual valor de $a$ você deve usar?`,
          options: [
            {
              label: r`Coeficientes $2,\ -5,\ 1$ e $a=2$`,
              feedback: r`Duplo erro: faltou o $0$ do termo $x^2$, e $x+2=0$ dá $a=-2$, não $+2$.`,
            },
            {
              label: r`Coeficientes $2,\ 0,\ -5,\ 1$ e $a=-2$`,
              correct: true,
              feedback: r`Perfeito! $2x^3+0x^2-5x+1$ tem quatro coeficientes, e o divisor $x+2=x-(-2)$ usa $a=-2$.`,
            },
            {
              label: r`Coeficientes $2,\ 0,\ -5,\ 1$ e $a=2$`,
              feedback: r`Você lembrou bem do $0$ em $0x^2$, mas cuidado com o sinal: em $x-a$, para dar $x+2$ precisamos de $a=-2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "resto-e-raizes",
      title: "Teorema do resto, raízes racionais e Girard",
      blocks: [
        {
          type: "text",
          text: r`Muitas vezes você não precisa do quociente $Q(x)$ — só quer saber qual é o **resto** da divisão ou se $x-a$ divide $P(x)$ exatamente. Para isso existe um atalho imediato.`,
        },
        {
          type: "formula",
          title: "Teorema do resto (e de D'Alembert)",
          text: r`O resto da divisão de $P(x)$ por $x-a$ é exatamente $P(a)$. Em especial, **$a$ é raiz de $P$** ($P(a)=0$) se, e somente se, **$P(x)$ é divisível por $x-a$**.`,
        },
        {
          type: "intuition",
          title: "Por que isso funciona em uma linha?",
          text: r`Escreva $P(x)=(x-a)\cdot Q(x)+R$. Como o divisor $x-a$ tem grau $1$, o resto $R$ é apenas um número fixo. Substituindo $x=a$, o termo $(a-a)\cdot Q(a)$ vira zero na hora e sobra $P(a)=R$!`,
        },
        {
          type: "formula",
          title: "Candidatos a raízes racionais e Relações de Girard",
          text: r`1. **Pesquisa de raízes racionais:** se $P(x)=a_nx^n+\dots+a_0$ tem coeficientes inteiros e $\dfrac{p}{q}$ (fração irredutível) é raiz racional, então **$p$ divide $a_0$** (termo independente) e **$q$ divide $a_n$** (coeficiente principal).\n2. **Relações de Girard (grau $3$):** se $r_1,r_2,r_3$ são as raízes de $ax^3+bx^2+cx+d=0$, então:
$$r_1+r_2+r_3=-\frac{b}{a},\qquad r_1r_2+r_1r_3+r_2r_3=\frac{c}{a},\qquad r_1r_2r_3=-\frac{d}{a}.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando todas as raízes de um polinômio de grau 3",
          open: true,
          statement: r`Encontre todas as raízes de $P(x)=2x^3-3x^2-3x+2$ e escreva $P(x)$ na forma fatorada.`,
          understand: r`Como o grau é $3$ e os coeficientes são inteiros, listamos os candidatos racionais $\frac{p}{q}$, encontramos uma primeira raiz substituindo, baixamos o grau com Briot-Ruffini e resolvemos a quadrática restante.`,
          steps: [
            r`**Liste os candidatos $\dfrac{p}{q}$:** $p$ divide $a_0=2$ ($\pm1,\pm2$) e $q$ divide $a_3=2$ ($\pm1,\pm2$). Logo os únicos candidatos racionais são $\pm1,\ \pm2,\ \pm\frac{1}{2}$.`,
            r`**Teste os candidatos mais simples:** $P(1)=2-3-3+2=-2\ne 0$. Testando $x=2$: $$P(2)=2(8)-3(4)-3(2)+2=16-12-6+2=0.$$ Achamos a primeira raiz: $x=2$!`,
            r`**Baixe o grau por Briot-Ruffini** dividindo por $x-2$ ($a=2$, coeficientes $2,-3,-3,2$): desce $2$; $2\cdot2-3=1$; $1\cdot2-3=-1$; $(-1)\cdot2+2=0$. Logo $Q(x)=2x^2+x-1$.`,
            r`**Resolva $2x^2+x-1=0$ por Bhaskara:** $$\Delta = 1^2 - 4(2)(-1)=9 \implies x = \frac{-1\pm 3}{4},$$ o que dá $x=\dfrac{1}{2}$ e $x=-1$.`,
          ],
          answer: r`Raízes $2$, $\dfrac{1}{2}$ e $-1$; forma fatorada $P(x)=2(x-2)\left(x-\dfrac{1}{2}\right)(x+1)=(x-2)(2x-1)(x+1)$`,
          pitfalls: [
            r`Na forma fatorada, não esqueça de multiplicar pelo coeficiente principal $a_n=2$ na frente de $(x-r_1)(x-r_2)(x-r_3)$.`,
          ],
          takeaway: r`Comece sempre testando $x=1$ e $x=-1$: a soma dos coeficientes já diz na hora se $1$ é raiz ($P(1)=0$).`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Resto da divisão por um produto do 2º grau",
          open: false,
          statement: r`Um polinômio $P(x)$ deixa resto $3$ quando dividido por $x-1$ e resto $5$ quando dividido por $x-2$. Qual é o resto da divisão de $P(x)$ por $(x-1)(x-2)$?`,
          understand: r`Não conhecemos $P(x)$, mas sabemos pelo Teorema do Resto que $P(1)=3$ e $P(2)=5$. Como o divisor $(x-1)(x-2)$ tem grau $2$, o resto tem grau no máximo $1$, ou seja, é da forma $R(x)=ax+b$.`,
          steps: [
            r`**Escreva a identidade da divisão:** $$P(x) = (x-1)(x-2)Q(x) + (ax+b).$$`,
            r`**Substitua $x=1$ e $x=2$** para zerar o termo com $Q(x)$: $$P(1) = 0 + a(1)+b \implies a+b=3,$$ $$P(2) = 0 + a(2)+b \implies 2a+b=5.$$`,
            r`**Resolva o sistema:** subtraindo a primeira equação da segunda, $(2a+b)-(a+b)=5-3 \implies a=2$. Substituindo em $a+b=3$, temos $b=1$.`,
          ],
          answer: r`$R(x)=2x+1$`,
          takeaway: r`Divisor de grau $2$ $\implies$ resto genérico $R(x)=ax+b$; substitua as raízes do divisor para montar um sistema $2\times 2$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o resto da divisão de $P(x)=x^4-2x^2+5$ por $x+1$?`,
          options: [
            {
              label: r`$4$`,
              correct: true,
              feedback: r`Isso! Pelo Teorema do Resto, dividir por $x+1=x-(-1)$ dá resto $P(-1)=(-1)^4-2(-1)^2+5=1-2+5=4$.`,
            },
            {
              label: r`$6$`,
              feedback: r`Cuidado com o sinal em $(-1)^4$ e $(-1)^2$: expoente par deixa ambos positivos ($+1$), então $1-2+5=4$.`,
            },
            {
              label: r`$8$`,
              feedback: r`Parece que você somou $1+2+5$; lembre que $(-1)^2=1$, e o sinal de menos antes do $2$ permanece: $1-2+5=4$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $P(-1)$ para $P(x)=2x^3-x+5$.`,
        hint: r`Substitua.`,
        steps: [r`$-2+1+5$.`],
        answer: r`$4$`,
      },
      {
        statement: r`Ache o resto de $x^4-3x+1$ por $x-2$.`,
        hint: r`Teorema do resto.`,
        steps: [r`$P(2)=16-6+1$.`],
        answer: r`$11$`,
      },
    ],
    [
      {
        statement: r`Divida $x^3-6x^2+11x-6$ por $x-1$ e ache todas as raízes.`,
        hint: r`Briot-Ruffini e depois Bhaskara.`,
        steps: [
          r`Coeficientes $1,-6,11,-6$ com $a=1$: $1,-5,6$ e resto $0$.`,
          r`$x^2-5x+6=(x-2)(x-3)$.`,
        ],
        answer: r`Raízes $1$, $2$ e $3$`,
      },
      {
        statement: r`Ache $k$ para que $x^3+kx-6$ seja divisível por $x-2$.`,
        hint: r`$P(2)=0$.`,
        steps: [r`$8+2k-6=0$.`],
        answer: r`$k=-1$`,
      },
    ],
    [
      {
        statement: r`Ache as raízes de $2x^3-3x^2-3x+2$.`,
        hint: r`Teste os candidatos $\pm1,\pm2,\pm\frac12$.`,
        steps: [
          r`$P(2)=16-12-6+2=0$. Dividindo por $x-2$: $2x^2+x-1$.`,
          r`$2x^2+x-1=(2x-1)(x+1)$.`,
        ],
        answer: r`$2$, $\dfrac12$ e $-1$`,
      },
      {
        statement: r`As raízes de $x^3-4x^2+x+6$ são inteiras. Use Girard para achá-las.`,
        hint: r`Soma $4$ e produto $-6$; teste divisores de $6$.`,
        steps: [r`$P(-1)=-1-4-1+6=0$. Dividindo: $x^2-5x+6$, com raízes $2$ e $3$. Soma $4$ e produto $-6$ conferem.`],
        answer: r`$-1$, $2$ e $3$`,
      },
    ],
    [
      {
        statement: r`$P(1)=3$ e $P(2)=5$. Qual é o resto da divisão de $P(x)$ por $(x-1)(x-2)$?`,
        hint: r`O resto tem grau no máximo $1$: $R=ax+b$, com $R(1)=P(1)$ e $R(2)=P(2)$.`,
        steps: [r`$a+b=3$ e $2a+b=5$: $a=2$ e $b=1$.`],
        answer: r`$R(x)=2x+1$`,
      },
    ],
  ],
  moreTopics: [],
};

export const funcoesUfrj: Lesson = {
  slug: "funcoes-modular-exponencial-log",
  title: "Funções",
  summary: "Função modular, exponencial e logarítmica: gráficos, inversas e equações.",
  goals: [
    "Esboçar gráficos com módulo",
    "Trabalhar com exponencial e logaritmo como funções",
    "Achar inversas e resolver equações com módulo",
  ],
  sections: [
    {
      id: "modular",
      title: "Função modular",
      blocks: [
        {
          type: "text",
          text: r`O módulo (ou valor absoluto) mede a distância até o zero na reta numérica — por isso o resultado nunca é negativo. Na prática, ele age como uma chave com duas regras dependendo do sinal do que está lá dentro:`,
        },
        {
          type: "formula",
          title: "Definição do módulo",
          text: r`$$|u| = \begin{cases} u, & \text{se } u \ge 0 \\ -u, & \text{se } u < 0 \end{cases}$$ Atenção: quando $u$ é negativo, $-u$ significa "troque o sinal de $u$" — o resultado final fica **positivo**!`,
        },
        {
          type: "intuition",
          title: "O truque do espelho para gráficos",
          text: r`Para desenhar $y=|f(x)|$, desenhe primeiro o gráfico normal de $y=f(x)$. Tudo o que estiver acima do eixo $x$ ($f(x)\ge0$) fica parado; tudo o que estiver abaixo ($f(x)<0$) é **espelhado para cima** como se o eixo $x$ fosse um espelho.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de x ao quadrado menos 4 tracejado e de seu módulo, que espelha para cima a parte entre -2 e 2.",
            caption: "Entre −2 e 2, a parábola ficava abaixo do eixo; com o módulo, ela é espelhada.",
            x: [-3.5, 3.5],
            y: [-4.5, 6],
            curves: [
              { f: (x) => x * x - 4, label: "y = x² − 4", color: 2, dashed: true },
              { f: (x) => Math.abs(x * x - 4), label: "y = |x² − 4|", color: 1 },
            ],
          },
        },
        {
          type: "recipe",
          title: "Como resolver equações com módulo sem cair em pegadinhas",
          steps: [
            r`**Se for $|A(x)| = k$ (com $k$ constante):** se $k<0$, não há solução; se $k\ge0$, resolva $A(x)=k$ ou $A(x)=-k$.`,
            r`**Se houver $x$ fora do módulo, $|A(x)| = B(x)$:** separe nos casos $A(x)\ge0$ (onde $|A|=A$) e $A(x)<0$ (onde $|A|=-A$).`,
            r`**Confira cada raiz encontrada!** Só serve a raiz que satisfaz a condição do caso (ou equivalentemente, que deixa $B(x)\ge0$).`,
          ],
        },
        {
          type: "warning",
          text: r`Nunca pule a conferência em equações do tipo $|x-2|=2x+1$: ao abrir o módulo em casos, costumam aparecer "raízes falsas" que violam a condição do caso e fazem o lado direito ficar negativo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Equação com módulo e checagem de casos",
          open: true,
          statement: r`Resolva a equação $|x-2|=2x+1$.`,
          understand: r`Como existe $x$ do lado direito, não podemos só escrever $\pm(2x+1)$ sem checar validade. Vamos abrir o módulo pela definição, separando onde $x-2\ge0$ e onde $x-2<0$.`,
          steps: [
            r`**Caso 1 ($x-2\ge0$, isto é, $x\ge2$):** aqui o interior do módulo é não negativo, então $|x-2|=x-2$. A equação vira: $$x-2 = 2x+1 \implies -x = 3 \implies x = -3.$$ Como $-3$ **não** satisfaz $x\ge2$, descartamos essa solução.`,
            r`**Caso 2 ($x-2<0$, isto é, $x<2$):** aqui o interior é negativo, então $|x-2|=-(x-2)=2-x$. A equação vira: $$2-x = 2x+1 \implies 1 = 3x \implies x = \frac{1}{3}.$$`,
            r`**Verifique o Caso 2:** como $\dfrac{1}{3} < 2$, a condição do caso é obedecida! (E conferindo na equação original: $\left|\frac{1}{3}-2\right|=\frac{5}{3}$ e $2\cdot\frac{1}{3}+1=\frac{5}{3}$, bate certinho.)`,
          ],
          answer: r`$x=\dfrac{1}{3}$`,
          pitfalls: [
            r`Aceitar $x=-3$ sem testar: se você jogar $x=-3$ na equação original, obtém $|-5|=5$ de um lado e $-5$ do outro ($5=-5$, falso!).`,
          ],
          takeaway: r`Em $|A(x)|=B(x)$, testar as raízes na equação original no final garante que nenhuma raiz falsa passe.`,
        },
        {
          type: "checkpoint",
          question: r`Ao resolver $|x-1| = 2x-5$, no caso $x < 1$ você obtém $1-x = 2x-5 \implies x=2$. Esse valor $x=2$ é solução da equação?`,
          options: [
            {
              label: r`Sim, porque $2$ resolveu a equação $1-x=2x-5$`,
              feedback: r`Cuidado! A troca de $|x-1|$ por $1-x$ só é válida quando $x<1$. Como $2$ não é menor que $1$, esse valor é uma raiz falsa (inclusive $|2-1|=1$, enquanto $2(2)-5=-1$).`,
            },
            {
              label: r`Não, porque $x=2$ viola a hipótese $x<1$ desse caso`,
              correct: true,
              feedback: r`Exato! Cada caso só vale dentro do seu intervalo. Como $2 \ge 1$, ele não pertence ao caso $x<1$ e deve ser descartado.`,
            },
          ],
        },
      ],
    },
    {
      id: "exp-log",
      title: "Exponencial e logarítmica",
      blocks: [
        {
          type: "text",
          text: r`As funções exponencial $f(x)=a^x$ e logarítmica $g(x)=\log_a x$ (com base $a>0$ e $a\ne 1$) são **inversas uma da outra**: uma desfaz exatamente o que a outra faz. Por isso, seus gráficos são simétricos em relação à reta $y=x$.`,
        },
        {
          type: "formula",
          title: "Definição de logaritmo, domínio e imagem",
          text: r`$$y = \log_a x \iff a^y = x \qquad (a>0,\; a\ne 1,\; x>0)$$
- **$f(x)=a^x$:** domínio $\mathbb{R}$ e imagem $(0,+\infty)$ (potência de base positiva nunca zera nem fica negativa).\n- **$g(x)=\log_a x$:** domínio $(0,+\infty)$ e imagem $\mathbb{R}$ (os papéis de domínio e imagem se invertem).`,
        },
        {
          type: "compare",
          title: "O papel da base a: crescente vs. decrescente",
          left: {
            label: "Base a > 1 (ex.: 2ˣ, eˣ, ln x)",
            tone: "good",
            items: [
              r`Tanto $a^x$ quanto $\log_a x$ são **estritamente crescentes**.`,
              r`Quanto maior o $x$, maior o valor da função.`,
              r`Em inequações, **mantém** o sentido da desigualdade.`,
            ],
          },
          right: {
            label: "Base 0 < a < 1 (ex.: (1/2)ˣ, log_{1/3} x)",
            tone: "neutral",
            items: [
              r`Tanto $a^x$ quanto $\log_a x$ são **estritamente decrescentes**.`,
              r`Quanto maior o $x$, menor o valor da função.`,
              r`Em inequações, **inverte** o sentido da desigualdade.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como achar a inversa f⁻¹(x) sem confusão",
          steps: [
            r`Escreva $y = f(x)$ e identifique o conjunto de valores possíveis para $y$ (essa será a imagem de $f$, que vira o **domínio de $f^{-1}$**).`,
            r`**Isole $x$** em função de $y$: use $\log_a$ para tirar $x$ do expoente, ou passe para exponencial $a^y$ para tirar $x$ de dentro do logaritmo.`,
            r`Troque os nomes $x \leftrightarrow y$ para escrever $y = f^{-1}(x)$, indicando o domínio quando ele não for todo $\mathbb{R}$.`,
          ],
        },
        {
          type: "warning",
          text: r`O argumento (logaritmando) de qualquer logaritmo precisa ser **estritamente positivo** ($>0$). Nunca aceite valores que façam o interior do $\log$ ser zero ou negativo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando a inversa de uma função exponencial",
          open: true,
          statement: r`Encontre a função inversa de $f(x)=2^{x-1}+3$ e determine o domínio de $f^{-1}$.`,
          understand: r`Como $2^{x-1}$ é sempre estritamente positivo ($>0$), os valores de $f(x)=2^{x-1}+3$ são sempre maiores que $3$. Esse intervalo $(3,+\infty)$ será exatamente o domínio da função inversa.`,
          steps: [
            r`**Escreva $y=f(x)$ e isole a exponencial:** $$y = 2^{x-1}+3 \implies y-3 = 2^{x-1}.$$`,
            r`**Aplique $\log_2$ nos dois lados** (ou use a definição $b=2^c \iff c=\log_2 b$) para descer o expoente $x-1$: $$x-1 = \log_2(y-3) \implies x = 1 + \log_2(y-3).$$`,
            r`**Troque $x$ e $y$** para obter a expressão final de $f^{-1}(x)$: $$f^{-1}(x) = 1 + \log_2(x-3).$$`,
            r`**Confirme o domínio:** dentro do $\log_2$ temos $x-3$, que exige $x-3>0$, isto é, $x>3$ — exatamente a imagem de $f$!`,
          ],
          answer: r`$f^{-1}(x)=1+\log_2(x-3)$, com domínio $(3,+\infty)$ (ou $x>3$)`,
          takeaway: r`A imagem da função original sempre vira o domínio da função inversa — ótima forma de conferir sua resposta.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o domínio da função $f(x)=\log_2(6-3x)$?`,
          options: [
            {
              label: r`$x < 2$`,
              correct: true,
              feedback: r`Certo! Precisamos de $6-3x>0 \implies 6>3x \implies x<2$.`,
            },
            {
              label: r`$x \le 2$`,
              feedback: r`Quase! Em $x=2$ o argumento dá $6-6=0$, e $\log_2(0)$ não existe. O sinal precisa ser estrito ($>$).`,
            },
            {
              label: r`$x > 2$`,
              feedback: r`Atenção ao sinal ao passar $-3x$: se $x=3$, temos $6-9=-3$, que é negativo e não entra no logaritmo.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Para $f(x)=|2x-4|$, ache o zero e $f(0)$.`,
        hint: r`O módulo zera onde o de dentro zera.`,
        steps: [r`$2x-4=0$ em $x=2$. $f(0)=|-4|$.`],
        answer: r`Zero em $x=2$; $f(0)=4$`,
      },
      {
        statement: r`Qual é o domínio de $f(x)=\ln(5-x)$?`,
        hint: r`Argumento positivo.`,
        steps: [r`$5-x>0$.`],
        answer: r`$x<5$`,
      },
    ],
    [
      {
        statement: r`Para $f(x)=3\cdot2^x$, calcule $f(3)$ e resolva $f(x)=96$.`,
        hint: r`Divida $96$ por $3$.`,
        steps: [r`$f(3)=24$. $2^x=32$.`],
        answer: r`$f(3)=24$ e $x=5$`,
      },
      {
        statement: r`Ache a inversa de $f(x)=\log_3(x+2)$.`,
        hint: r`Isole $x$: $3^y=x+2$.`,
        steps: [r`$x=3^y-2$.`],
        answer: r`$f^{-1}(x)=3^x-2$`,
      },
    ],
    [
      {
        statement: r`Resolva $|x-2|=2x+1$.`,
        hint: r`Separe $x\ge2$ e $x<2$, e confira.`,
        steps: [
          r`$x\ge2$: $x-2=2x+1$ dá $x=-3$, fora do caso.`,
          r`$x<2$: $2-x=2x+1$ dá $x=\frac13$, que serve.`,
        ],
        answer: r`$x=\dfrac13$`,
      },
      {
        statement: r`Quantas soluções tem $|x^2-4|=3$?`,
        hint: r`$x^2-4=3$ ou $x^2-4=-3$. Veja o gráfico da aula.`,
        steps: [r`$x^2=7$ ou $x^2=1$: $\pm\sqrt7$ e $\pm1$.`],
        answer: r`$4$ soluções`,
      },
    ],
    [
      {
        statement: r`Para quais $x$ vale $\log_2x>\log_4x$?`,
        hint: r`$\log_4x=\frac{\log_2x}2$.`,
        steps: [r`$\log_2x>\frac{\log_2x}2$ equivale a $\log_2x>0$.`],
        answer: r`$x>1$`,
      },
    ],
  ],
  moreTopics: [],
};

export const inequacoes: Lesson = {
  slug: "inequacoes",
  title: "Inequações",
  summary: "Produto, quociente, módulo, exponencial e logaritmo, com o estudo do sinal.",
  goals: [
    "Montar o quadro de sinais",
    "Resolver inequações-quociente sem multiplicar pelo denominador",
    "Resolver inequações com módulo, exponencial e logaritmo",
  ],
  sections: [
    {
      id: "quadro-de-sinais",
      title: "Quadro de sinais",
      blocks: [
        {
          type: "text",
          text: r`Em uma equação como $\frac{x+5}{x-2}=2$, você multiplicaria os dois lados por $(x-2)$ sem pensar duas vezes. Mas em uma **inequação**, fazer isso é proibido! Como $x-2$ pode ser positivo ou negativo dependendo do valor de $x$, você não sabe se o sinal da desigualdade deve manter ou inverter. O método seguro e universal é o **quadro de sinais**.`,
        },
        {
          type: "intuition",
          title: "Por que o quadro de sinais sempre funciona?",
          text: r`Um produto ou quociente só consegue trocar de sinal quando passa por um zero de algum fator (ou quando um denominador anula). Entre duas raízes consecutivas, o sinal de cada fator é constante — basta marcar o sinal de cada pedaço na reta e aplicar a regra de sinais ($+\cdot-=-$, $-\cdot-=+$).`,
        },
        {
          type: "recipe",
          title: "Como montar o quadro de sinais sem errar",
          steps: [
            r`**Zere um dos lados:** passe tudo para a esquerda deixando **$0$ do lado direito**, e junte em uma única fração $\dfrac{N(x)}{D(x)}$ se houver denominadores.`,
            r`**Fatore e ache os zeros** de cada fator do numerador e do denominador.`,
            r`**Analise o sinal de cada fator** em uma linha da reta real (marcando onde é positivo e onde é negativo).`,
            r`**Combine os sinais** em cada intervalo e decida as extremidades: **raiz do denominador é sempre bolinha aberta**; raiz do numerador entra (fechada) só se a desigualdade for $\le$ ou $\ge$.`,
          ],
        },
        {
          type: "compare",
          title: "Pode fazer vs. Proibido em inequações",
          left: {
            label: "Seguro e permitido",
            tone: "good",
            items: [
              r`Passar termos subtraindo: $\frac{x+5}{x-2}\ge 2 \implies \frac{x+5}{x-2}-2\ge 0$.`,
              r`Multiplicar ou dividir por um número positivo fixo (ex.: $2$) ou expressão sempre positiva (ex.: $x^2+1$).`,
              r`Multiplicar por $-1$ **invertendo** o sentido da desigualdade.`,
            ],
          },
          right: {
            label: "Proibido (erro clássico de prova)",
            tone: "bad",
            items: [
              r`Multiplicar em cruz por $(x-2)$ sem saber o sinal de $x-2$.`,
              r`Cortar fator comum $(x-1)$ no numerador e denominador esquecendo a restrição $x\ne 1$.`,
              r`Incluir o zero do denominador na resposta quando aparece $\le$ ou $\ge$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Em quocientes do tipo $\dfrac{N(x)}{D(x)}\le 0$ ou $\ge 0$, o zero do denominador **nunca** entra na resposta, pois divisão por zero não existe!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Inequação-quociente com número do lado direito",
          open: true,
          statement: r`Resolva $\dfrac{x+5}{x-2}\ge 2$.`,
          understand: r`Não podemos multiplicar por $x-2$ porque seu sinal muda conforme $x>2$ ou $x<2$. Vamos passar o $2$ para a esquerda, juntar tudo numa única fração e estudar o sinal.`,
          steps: [
            r`**Passe o $2$ para a esquerda e tire o MMC:** $$\frac{x+5}{x-2}-2 \ge 0 \implies \frac{x+5-2(x-2)}{x-2}\ge 0 \implies \frac{-x+9}{x-2}\ge 0.$$`,
            r`**Ache os zeros de cada parte:** o numerador $-x+9$ zera em $x=9$; o denominador $x-2$ zera em $x=2$ (este valor será **proibido** na resposta).`,
            r`**Estude o sinal em cada intervalo** ($x<2$, $2<x<9$ e $x>9$):\n- Numerador $-x+9$: positivo para $x<9$, zero em $9$, negativo para $x>9$.\n- Denominador $x-2$: negativo para $x<2$, proibido em $2$, positivo para $x>2$.`,
            r`**Divida os sinais em cada faixa:**\n- Para $x<2$: $(+)/(-)=(-)$.\n- Para $2<x<9$: $(+)/(+)=(+)$.\n- Para $x>9$: $(-)/(+)=(-)$.\nQueremos $\ge 0$, então ficamos com o meio, fechando em $x=9$ (zera o numerador) e deixando **aberto** em $x=2$ (denominador).`,
          ],
          answer: r`$2 < x \le 9$ (ou $(2,\,9]$)`,
          pitfalls: [
            r`Achar que $-x+9$ é positivo depois de $9$: como o coeficiente de $x$ é negativo ($-1$), o sinal de $-x+9$ é $+$ à esquerda de $9$ e $-$ à direita.`,
          ],
          takeaway: r`Viu fração com $x$ embaixo numa inequação? Passe tudo para um lado, junte num único quociente e vá direto para o quadro de sinais.`,
        },
        {
          type: "checkpoint",
          question: r`Na inequação $\dfrac{x-1}{x+4}\le 0$, quais extremidades entram na resposta (bolinha fechada)?`,
          options: [
            {
              label: r`Apenas $x=1$ entra; $x=-4$ fica fora`,
              correct: true,
              feedback: r`Correto! Em $x=1$ a fração vale $\frac{0}{5}=0$ (permitido pelo $\le$), enquanto $x=-4$ zera o denominador e nunca pode entrar.`,
            },
            {
              label: r`Ambos $x=1$ e $x=-4$ entram, por causa do $\le$`,
              feedback: r`Armadilha clássica! Mesmo com $\le$, $x=-4$ zera o denominador, o que é impossível na matemática.`,
            },
            {
              label: r`Nenhum dos dois entra`,
              feedback: r`O sinal é $\le 0$ ("menor ou igual a zero"), então o zero do numerador ($x=1$) deve ser incluído!`,
            },
          ],
        },
      ],
    },
    {
      id: "exp-log",
      title: "Módulo, exponenciais e logarítmicas",
      blocks: [
        {
          type: "text",
          text: r`Quando a inequação envolve módulo, exponencial ou logaritmo, o objetivo é traduzi-la primeiro para inequações comuns do 1º ou 2º grau — respeitando o comportamento de cada função.`,
        },
        {
          type: "formula",
          title: "Inequações com módulo (para k > 0)",
          text: r`- **Perto do zero:** $|u| < k \iff -k < u < k$ (uma única faixa).\n- **Longe do zero:** $|u| > k \iff u < -k \;\text{ ou }\; u > k$ (duas pontas separadas).\nO mesmo vale trocando $<$ por $\le$ e $>$ por $\ge$.`,
        },
        {
          type: "formula",
          title: "Mesma base em exponenciais e logaritmos",
          text: r`- **Base $a>1$ (crescente):** mantém o sentido! $a^u < a^v \iff u < v$ e $\log_a u < \log_a v \iff u < v$.\n- **Base $0<a<1$ (decrescente):** **inverte** o sentido! $a^u < a^v \iff u > v$ e $\log_a u < \log_a v \iff u > v$.`,
        },
        {
          type: "intuition",
          title: "Por que base menor que 1 inverte a desigualdade?",
          text: r`Teste com $a=\frac{1}{2}$: sabemos que $2 > 1$, mas $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ é **menor** que $\left(\frac{1}{2}\right)^1 = \frac{1}{2}$. Quando você eleva uma fração entre $0$ e $1$ a expoentes maiores, o resultado vai encolhendo!`,
        },
        {
          type: "warning",
          text: r`Em toda inequação logarítmica, você **precisa impor o domínio** (todo logaritmando $>0$) e fazer a **interseção** disso com a solução encontrada ao cortar os logaritmos.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Inequação logarítmica com base menor que 1",
          open: true,
          statement: r`Resolva $\log_{1/2}(2x-3) \ge -3$.`,
          understand: r`Temos duas atenções aqui: primeiro garantir que o argumento $2x-3$ seja positivo (domínio do logaritmo); depois reescrever $-3$ na base $\frac{1}{2}$ e inverter o sinal da desigualdade porque a base está entre $0$ e $1$.`,
          steps: [
            r`**Condição de domínio:** o interior do logaritmo precisa ser positivo: $$2x-3 > 0 \implies x > \frac{3}{2}.$$`,
            r`**Coloque os dois lados na mesma base $\frac{1}{2}$:** como $-3 = \log_{1/2}\!\left(\left(\frac{1}{2}\right)^{-3}\right) = \log_{1/2} 8$, a inequação fica: $$\log_{1/2}(2x-3) \ge \log_{1/2} 8.$$`,
            r`**Corte os logaritmos invertendo o sinal** (porque a base é $\frac{1}{2}<1$): $$2x-3 \le 8 \implies 2x \le 11 \implies x \le \frac{11}{2}.$$`,
            r`**Faça a interseção** da condição de domínio ($x>\frac{3}{2}$) com o resultado ($x\le\frac{11}{2}$): os dois valem ao mesmo tempo entre $\frac{3}{2}$ e $\frac{11}{2}$.`,
          ],
          answer: r`$\dfrac{3}{2} < x \le \dfrac{11}{2}$`,
          pitfalls: [
            r`Esquecer de inverter o sinal quando a base é $\frac{1}{2}$ e acabar respondendo $x\ge\frac{11}{2}$.`,
            r`Inverter o sinal direito, achar $x\le\frac{11}{2}$ e esquecer de cortar abaixo de $\frac{3}{2}$ pelo domínio.`,
          ],
          takeaway: r`Em inequações com $\log_a$, resolva sempre duas coisas e cruze no final: (1) domínio $>0$, (2) inequação com a mesma base (invertendo se $0<a<1$).`,
        },
        {
          type: "checkpoint",
          question: r`Na inequação $\left(\dfrac{1}{3}\right)^{x-1} > \left(\dfrac{1}{3}\right)^4$, o que obtemos ao comparar os expoentes?`,
          options: [
            {
              label: r`$x-1 > 4$, ou seja, $x > 5$`,
              feedback: r`Cuidado! A base é $\frac{1}{3}$, que está entre $0$ e $1$, então a exponencial é decrescente e o sinal precisa inverter.`,
            },
            {
              label: r`$x-1 < 4$, ou seja, $x < 5$`,
              correct: true,
              feedback: r`Exato! Base $0 < \frac{1}{3} < 1$ inverte a desigualdade: $x-1 < 4 \implies x < 5$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $3-2x\ge7$.`,
        hint: r`Ao dividir por $-2$, o sinal inverte.`,
        steps: [r`$-2x\ge4$, logo $x\le-2$.`],
        answer: r`$x\le-2$`,
      },
      {
        statement: r`Resolva $x^2-9>0$.`,
        hint: r`Fora das raízes.`,
        steps: [r`Raízes $\pm3$; a parábola é positiva fora delas.`],
        answer: r`$x<-3$ ou $x>3$`,
      },
    ],
    [
      {
        statement: r`Resolva $\dfrac{2x-1}{x-3}>1$.`,
        hint: r`Passe o $1$ para o lado esquerdo e junte.`,
        steps: [
          r`$\dfrac{2x-1-(x-3)}{x-3}=\dfrac{x+2}{x-3}>0$.`,
          r`Zeros $-2$ e $3$: positivo fora deles.`,
        ],
        answer: r`$x<-2$ ou $x>3$`,
      },
      {
        statement: r`Resolva $|x+1|\ge3$.`,
        hint: r`$x+1\ge3$ ou $x+1\le-3$.`,
        steps: [r`$x\ge2$ ou $x\le-4$.`],
        answer: r`$x\le-4$ ou $x\ge2$`,
      },
    ],
    [
      {
        statement: r`Resolva $\left(\dfrac12\right)^x>8$.`,
        hint: r`$8=\left(\frac12\right)^{-3}$ e a base é menor que $1$.`,
        steps: [r`$\left(\frac12\right)^x>\left(\frac12\right)^{-3}$, com o sentido invertido: $x<-3$.`],
        answer: r`$x<-3$`,
      },
      {
        statement: r`Resolva $\dfrac{x^2-4}{x}\le0$.`,
        hint: r`Zeros $-2$, $0$ e $2$.`,
        steps: [r`O quociente é negativo para $x<-2$ e para $0<x<2$; vale $0$ em $\pm2$; não existe em $0$.`],
        answer: r`$x\le-2$ ou $0<x\le2$`,
      },
    ],
    [
      {
        statement: r`Resolva $\log_{1/3}(x-1)>-2$.`,
        hint: r`Domínio $x>1$; a base é menor que $1$.`,
        steps: [
          r`$-2=\log_{1/3}9$. Com base menor que $1$, o sentido inverte: $x-1<9$.`,
          r`Junto com $x>1$.`,
        ],
        answer: r`$1<x<10$`,
      },
    ],
  ],
  moreTopics: [],
};
