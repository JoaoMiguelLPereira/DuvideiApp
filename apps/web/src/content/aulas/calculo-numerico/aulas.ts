import { ex, m, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const erros: Lesson = {
  slug: "erros",
  title: "Erros",
  summary: "Erro absoluto e relativo, arredondamento, truncamento, ponto flutuante e propagação.",
  goals: [
    "Calcular erro absoluto e relativo",
    "Distinguir erro de arredondamento e de truncamento",
    "Entender o sistema de ponto flutuante e seus limites",
    "Evitar cancelamento e estimar a propagação de erros",
  ],
  sections: [
    {
      id: "tipos",
      title: "Medindo o erro",
      blocks: [
        {
          type: "formula",
          title: "Erro absoluto e relativo",
          text: r`Se $\bar x$ aproxima o valor exato $x$: $$E_{abs}=|x-\bar x|,\qquad E_{rel}=\frac{|x-\bar x|}{|x|}.$$ O relativo diz se o erro é grande **em proporção** ao número: errar $1$ em $1000$ é bem diferente de errar $1$ em $2$.`,
        },
        {
          type: "list",
          items: [
            r`**Arredondamento:** guardar só alguns dígitos ($\pi\approx3{,}1416$).`,
            r`**Truncamento:** cortar um processo infinito (usar só alguns termos de uma série, um passo $h$ finito numa derivada).`,
            r`**Dados:** os números de entrada já vêm de medições imprecisas.`,
          ],
        },
        {
          type: "text",
          text: r`**Algarismos significativos** são os dígitos confiáveis de um número, contados a partir do primeiro não nulo: $0{,}004560$ tem quatro ($4,5,6,0$).`,
        },
      ],
    },
    {
      id: "ponto-flutuante",
      title: "Ponto flutuante",
      blocks: [
        {
          type: "text",
          text: r`Computadores guardam números como $\pm0{,}d_1d_2\dots d_t\times\beta^e$: uma mantissa com $t$ dígitos na base $\beta$ e um expoente $e$ limitado. Por isso só existe uma quantidade **finita** de números representáveis: o resto é arredondado.`,
        },
        {
          type: "list",
          items: [
            r`Números como $0{,}1$ não têm representação exata em binário ($0{,}0001100110011\dots_2$).`,
            r`O **épsilon da máquina** é a menor distância relativa entre números representáveis perto de $1$ (em precisão dupla, $\approx2{,}2\times10^{-16}$).`,
            r`Overflow: número grande demais; underflow: pequeno demais (vira zero).`,
            r`A soma em ponto flutuante não é associativa: $(a+b)+c$ pode diferir de $a+(b+c)$.`,
          ],
        },
      ],
    },
    {
      id: "propagacao",
      title: "Cancelamento e propagação",
      blocks: [
        {
          type: "warning",
          text: r`**Cancelamento catastrófico:** subtrair números quase iguais destrói os dígitos significativos. Com $5$ dígitos, $\sqrt{10001}-100\approx100{,}00-100=0$, mas o valor correto é $\approx0{,}005$. A saída é reescrever: $\sqrt{10001}-100=\dfrac{1}{\sqrt{10001}+100}$.`,
        },
        {
          type: "formula",
          title: "Propagação (aproximação de primeira ordem)",
          text: r`Soma e subtração: os erros **absolutos** se somam. Produto e divisão: os erros **relativos** se somam. Potência: $E_{rel}(x^n)\approx|n|\,E_{rel}(x)$. Em geral, $\Delta f\approx|f'(x)|\,\Delta x$.`,
        },
        {
          type: "example",
          statement: r`Raio $r=2\pm0{,}01$. Erro na área do círculo?`,
          steps: [r`$A=\pi r^2$, $\Delta A\approx|A'|\Delta r=2\pi r\cdot0{,}01=4\pi\cdot0{,}01$.`],
          answer: r`$A\approx12{,}57\pm0{,}13$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Erro absoluto de usar $3{,}14$ no lugar de $\pi=3{,}14159\dots$`, r`$|x-\bar x|$.`, [r`$3{,}14159-3{,}14$.`], r`$\approx0{,}0016$`),
      ex(r`Erro relativo da mesma aproximação.`, r`Divida por $\pi$.`, [r`$\frac{0{,}00159}{3{,}1416}$.`], r`$\approx5{,}1\times10^{-4}$`),
      ex(r`Arredonde $2{,}71828$ para $3$ casas decimais.`, r`Olhe o $4^\circ$ dígito.`, [r`O dígito seguinte é $2<5$.`], r`$2{,}718$`),
      ex(r`Trunque $2{,}71828$ em $2$ casas decimais.`, r`Só corte.`, [r`$2{,}71|828$.`], r`$2{,}71$`),
      ex(r`Quantos algarismos significativos tem $0{,}004560$?`, r`Conte a partir do primeiro não nulo.`, [r`$4,5,6,0$.`], r`$4$`),
    ],
    [
      ex(r`Escreva $13$ em binário.`, r`$13=8+4+1$.`, [r`$1\cdot8+1\cdot4+0\cdot2+1\cdot1$.`], r`$1101_2$`),
      ex(r`$0{,}1$ tem representação exata em binário?`, r`Multiplique por $2$ repetidamente.`, [r`$0{,}1\to0{,}2\to0{,}4\to0{,}8\to1{,}6\to1{,}2\to0{,}4\to\dots$: o padrão se repete para sempre.`], r`Não: $0{,}0\overline{0011}_2$`),
      ex(r`Aproxima-se $e^{0{,}1}$ por $1+x+\frac{x^2}{2}$. Estime o erro de truncamento.`, r`O primeiro termo desprezado.`, [r`$\frac{x^3}{6}=\frac{0{,}001}{6}$.`], r`$\approx1{,}67\times10^{-4}$`),
      ex(r`$x=100\pm0{,}5$ e $y=50\pm0{,}5$. Quanto vale $x+y$, com o erro?`, r`Erros absolutos se somam.`, [r`$150\pm1$.`], r`$150\pm1$`),
      ex(r`$x$ tem erro relativo $0{,}5\%$ e $y$ tem $1\%$. Erro relativo de $xy$?`, r`Relativos se somam no produto.`, [r`$0{,}5\%+1\%$.`], r`$\approx1{,}5\%$`),
    ],
    [
      ex(r`Calcule $\sqrt{10001}-100$ evitando o cancelamento.`, r`Multiplique pelo conjugado.`, [r`$=\frac{1}{\sqrt{10001}+100}\approx\frac{1}{200{,}005}$.`], r`$\approx0{,}0049999$`),
      ex(r`No sistema $F(10,3,-5,5)$ (mantissa de $3$ dígitos, expoente de $-5$ a $5$), qual o maior número e o menor positivo normalizado?`, r`$0{,}999\times10^5$ e $0{,}100\times10^{-5}$.`, [r`Maior: $99\,900$. Menor: $10^{-6}$.`], r`$99\,900$ e $10^{-6}$`),
      ex(r`O que significa o épsilon da máquina valer $\approx2{,}2\times10^{-16}$?`, r`Precisão relativa.`, [r`Números são guardados com erro relativo de até cerca de metade disso: uns $16$ dígitos decimais.`], r`Cerca de $16$ dígitos significativos`),
      ex(r`Raízes de $x^2-1000x+1=0$: como calcular bem a raiz pequena?`, r`O produto das raízes é $1$.`, [r`A grande é $\approx999{,}999$ (sem problema). A pequena pela fórmula subtrai números quase iguais; use $x_2=\frac{1}{x_1}$.`], r`$x_2\approx0{,}001000001$`),
      ex(r`Raio $2\pm0{,}01$. Erro na área do círculo.`, r`$\Delta A\approx2\pi r\Delta r$.`, [r`$4\pi\cdot0{,}01$.`], r`$\approx0{,}126$`),
    ],
    [
      ex(r`Quantos termos de $e=\sum\frac1{k!}$ são precisos para erro menor que $10^{-4}$?`, r`O erro é cerca do primeiro termo desprezado.`, [r`Parando em $\frac1{6!}$, o erro é $\approx\frac1{7!}\approx2\times10^{-4}$: não basta.`, r`Parando em $\frac1{7!}$, o erro é $\approx\frac1{8!}\approx2{,}5\times10^{-5}$: basta.`], r`$8$ termos ($k=0$ até $7$)`),
      ex(r`Com $4$ dígitos, mostre que $(1000+0{,}4)+0{,}4\ne1000+(0{,}4+0{,}4)$.`, r`Arredonde a cada operação.`, [r`$1000{,}4\to1000$; mais $0{,}4\to1000$.`, r`$0{,}4+0{,}4=0{,}8$; $1000{,}8\to1001$.`], r`$1000\ne1001$`),
      ex(r`$x$ tem erro relativo $1\%$. Erro relativo de $x^3$?`, r`Multiplica pelo expoente.`, [r`$3\cdot1\%$.`], r`$\approx3\%$`),
      ex(r`Mostre que a raiz quadrada reduz o erro relativo pela metade.`, r`$\Delta f\approx f'\Delta x$.`, [r`$\frac{\Delta\sqrt x}{\sqrt x}\approx\frac{\frac{1}{2\sqrt x}\Delta x}{\sqrt x}=\frac12\frac{\Delta x}{x}$.`], r`$E_{rel}(\sqrt x)\approx\frac12E_{rel}(x)$`),
      ex(r`Calcule $1-\cos x$ para $x=10^{-4}$ de forma estável.`, r`$1-\cos x=2\sin^2\frac x2$.`, [r`$2\left(\frac{10^{-4}}{2}\right)^2$.`], r`$5\times10^{-9}$`),
    ],
  ],
  moreTopics: [],
};

export const zeros: Lesson = {
  slug: "zero-de-funcoes-reais",
  title: "Zero de Funções Reais",
  summary: "Isolar raízes e refinar com bissecção, ponto fixo, Newton e secante.",
  goals: [
    "Isolar uma raiz pelo Teorema do Valor Intermediário",
    "Aplicar bissecção e prever o número de iterações",
    "Aplicar Newton e secante",
    "Entender quando o ponto fixo converge",
  ],
  sections: [
    {
      id: "isolar",
      title: "Isolar e bissecção",
      blocks: [
        {
          type: "text",
          text: r`Primeiro, isole a raiz: se $f$ é contínua e $f(a)$ e $f(b)$ têm sinais opostos, existe raiz em $[a,b]$. A **bissecção** divide o intervalo ao meio e fica com a metade em que o sinal troca.`,
        },
        {
          type: "formula",
          title: "Quantas iterações",
          text: r`Depois de $n$ passos, o intervalo mede $\frac{b-a}{2^n}$. Para erro menor que $\varepsilon$: $\dfrac{b-a}{2^n}<\varepsilon$.`,
        },
        {
          type: "example",
          statement: r`$f(x)=x^3-x-1$ em $[1,2]$: dois passos de bissecção.`,
          steps: [
            r`$f(1)=-1<0$, $f(2)=5>0$. Meio $1{,}5$: $f(1{,}5)=0{,}875>0$, fica $[1;1{,}5]$.`,
            r`Meio $1{,}25$: $f(1{,}25)\approx-0{,}297<0$, fica $[1{,}25;1{,}5]$.`,
          ],
          answer: r`A raiz está em $[1{,}25;\ 1{,}5]$ (vale $\approx1{,}3247$)`,
        },
      ],
    },
    {
      id: "newton",
      title: "Newton e secante",
      blocks: [
        {
          type: "formula",
          title: "Newton-Raphson",
          text: r`$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.$$ Segue a reta tangente até o eixo $x$. Perto da raiz, o número de dígitos corretos **dobra** a cada passo (convergência quadrática).`,
        },
        {
          type: "example",
          statement: r`$\sqrt2$ por Newton com $f(x)=x^2-2$ e $x_0=1$.`,
          steps: [
            r`$x_1=1-\frac{-1}{2}=1{,}5$.`,
            r`$x_2=1{,}5-\frac{0{,}25}{3}\approx1{,}41667$.`,
          ],
          answer: r`$x_2\approx1{,}41667$ ($\sqrt2=1{,}41421\dots$)`,
        },
        {
          type: "formula",
          title: "Secante",
          text: r`Troca $f'$ pela inclinação dos dois últimos pontos: $$x_{n+1}=x_n-f(x_n)\frac{x_n-x_{n-1}}{f(x_n)-f(x_{n-1})}.$$ Não precisa da derivada.`,
        },
        {
          type: "warning",
          text: r`Newton pode falhar: se $f'(x_n)=0$ (tangente horizontal), se o chute está longe, ou se a raiz é múltipla (aí converge só linearmente).`,
        },
      ],
    },
    {
      id: "ponto-fixo",
      title: "Ponto fixo",
      blocks: [
        {
          type: "text",
          text: r`Reescreva $f(x)=0$ como $x=g(x)$ e itere $x_{n+1}=g(x_n)$. O limite, se existir, é um ponto fixo de $g$, ou seja, uma raiz de $f$.`,
        },
        {
          type: "formula",
          title: "Quando converge",
          text: r`Se $|g'(x)|<1$ perto da raiz, a iteração converge (e mais rápido quanto menor $|g'|$). Se $|g'|>1$, ela se afasta.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$f(x)=x^3-x-1$ tem raiz em $[1,2]$?`, r`Sinais nas pontas.`, [r`$f(1)=-1$, $f(2)=5$.`], r`Sim`),
      ex(r`Um passo de bissecção para a $f$ acima em $[1,2]$.`, r`Meio e sinal.`, [r`$f(1{,}5)=0{,}875>0$.`], r`Novo intervalo $[1;\ 1{,}5]$`),
      ex(r`Quantos passos de bissecção em $[1,2]$ para erro menor que $10^{-3}$?`, r`$2^n>1000$.`, [r`$2^{10}=1024$.`], r`$10$`),
      ex(r`Escreva a fórmula de Newton.`, r`Tangente até o eixo.`, [r`$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$.`], r`$x_{n+1}=x_n-f(x_n)/f'(x_n)$`),
      ex(r`Newton para $x^2-2$ com $x_0=1$: calcule $x_1$.`, r`$f=-1$, $f'=2$.`, [r`$1+\frac12$.`], r`$1{,}5$`),
    ],
    [
      ex(r`Continue: calcule $x_2$.`, r`$f(1{,}5)=0{,}25$, $f'=3$.`, [r`$1{,}5-\frac{0{,}25}{3}$.`], r`$\approx1{,}41667$`),
      ex(r`Newton para $\sqrt5$ com $x_0=2$.`, r`$f=x^2-5$.`, [r`$2-\frac{-1}{4}$.`], r`$x_1=2{,}25$`),
      ex(r`Secante para $x^2-2$ com $x_0=1$, $x_1=2$.`, r`$f(1)=-1$, $f(2)=2$.`, [r`$x_2=2-2\cdot\frac{1}{3}$.`], r`$\approx1{,}3333$`),
      ex(r`Ponto fixo $x=e^{-x}$ com $x_0=0{,}5$: dois passos.`, r`$x_{n+1}=e^{-x_n}$.`, [r`$x_1=e^{-0{,}5}\approx0{,}6065$; $x_2=e^{-0{,}6065}\approx0{,}5452$.`], r`$\approx0{,}6065$ e $\approx0{,}5452$`),
      ex(r`A iteração $x=e^{-x}$ converge? (raiz $\approx0{,}567$)`, r`$|g'|$ na raiz.`, [r`$|g'|=e^{-0{,}567}\approx0{,}567<1$.`], r`Sim`),
    ],
    [
      ex(r`Três passos de bissecção para $x^3-x-1$ em $[1,2]$.`, r`$f(1{,}5)>0$, $f(1{,}25)<0$, $f(1{,}375)$?`, [r`$f(1{,}375)\approx0{,}2246>0$: fica $[1{,}25;1{,}375]$.`], r`$[1{,}25;\ 1{,}375]$, estimativa $1{,}3125$`),
      ex(r`Newton para $x^3-x-1$ com $x_0=1{,}5$.`, r`$f=0{,}875$, $f'=3x^2-1=5{,}75$.`, [r`$1{,}5-\frac{0{,}875}{5{,}75}$.`], r`$\approx1{,}3478$`),
      ex(r`Por que Newton falha em $x^2-2$ com $x_0=0$?`, r`Derivada no chute.`, [r`$f'(0)=0$: divisão por zero (tangente horizontal).`], r`$f'(x_0)=0$`),
      ex(r`Compare a velocidade da bissecção e de Newton.`, r`Erro por passo.`, [r`Bissecção: o erro cai pela metade a cada passo (linear). Newton: os dígitos corretos dobram (quadrática).`], r`Newton é muito mais rápido perto da raiz`),
      ex(r`Newton para $\frac1a$ sem dividir usa $x_{n+1}=x_n(2-ax_n)$. Com $a=3$ e $x_0=0{,}3$, calcule $x_1$.`, r`Substitua.`, [r`$0{,}3(2-0{,}9)$.`], r`$0{,}33$`),
    ],
    [
      ex(r`Ponto fixo $g(x)=x^2$ para a raiz $1$ de $x^2-x=0$: converge a partir de perto de $1$?`, r`$|g'(1)|$.`, [r`$g'(1)=2>1$.`], r`Não: se afasta`),
      ex(r`Newton em $f(x)=(x-1)^2$: qual a fórmula da iteração e a velocidade?`, r`$f'=2(x-1)$.`, [r`$x_{n+1}=x_n-\frac{x_n-1}{2}$: o erro cai pela metade a cada passo.`], r`Convergência só linear (raiz dupla)`),
      ex(r`Mostre que Newton para $x^2-a$ dá $x_{n+1}=\frac12\left(x_n+\frac{a}{x_n}\right)$.`, r`Substitua $f$ e $f'$.`, [r`$x_n-\frac{x_n^2-a}{2x_n}=\frac{x_n}{2}+\frac{a}{2x_n}$.`], r`É o método babilônico`),
      ex(r`Resolva $e^x=3$ por Newton, com $x_0=1$: um passo.`, r`$f=e^x-3$.`, [r`$1-\frac{e-3}{e}\approx1+0{,}1036$.`], r`$x_1\approx1{,}1036$ ($\ln3=1{,}0986$)`),
      ex(r`Quantos passos de bissecção em $[0,1]$ para erro menor que $10^{-6}$?`, r`$2^n>10^6$.`, [r`$2^{20}\approx1{,}05\times10^6$.`], r`$20$`),
    ],
  ],
  moreTopics: [],
};

export const sistemasNumericos: Lesson = {
  slug: "sistemas-lineares-e-nao-lineares",
  title: "Sistemas Lineares e Não Lineares",
  summary: "Gauss com pivoteamento, LU, métodos iterativos e Newton para sistemas.",
  goals: [
    "Resolver por eliminação de Gauss com pivoteamento parcial",
    "Fatorar A = LU e reaproveitar para vários b",
    "Aplicar Jacobi e Gauss-Seidel e saber quando convergem",
    "Resolver sistemas não lineares pelo método de Newton",
  ],
  sections: [
    {
      id: "diretos",
      title: "Métodos diretos",
      blocks: [
        {
          type: "text",
          text: r`A **eliminação de Gauss** escalona $[A\,|\,b]$ até a forma triangular e resolve de baixo para cima (retrossubstituição). Custa cerca de $\frac23n^3$ operações.`,
        },
        {
          type: "formula",
          title: "Pivoteamento parcial",
          text: r`Antes de zerar cada coluna, troque as linhas para que o pivô seja o de **maior módulo** da coluna. Isso evita dividir por números pequenos, que amplificam os erros de arredondamento.`,
        },
        {
          type: "formula",
          title: "Fatoração LU",
          text: r`$A=LU$, com $L$ triangular inferior (os multiplicadores da eliminação, $1$ na diagonal) e $U$ triangular superior. Para resolver $Ax=b$: $Ly=b$ (substituição para frente) e $Ux=y$ (para trás). Fatorou uma vez, resolve para quantos $b$ quiser.`,
        },
        {
          type: "example",
          statement: r`Fatore $A=${m([2, 1], [4, 5])}$.`,
          steps: [r`Multiplicador $\frac42=2$: $L_2-2L_1=(0,3)$.`],
          answer: r`$L=${m([1, 0], [2, 1])}$, $U=${m([2, 1], [0, 3])}$`,
        },
      ],
    },
    {
      id: "iterativos",
      title: "Métodos iterativos",
      blocks: [
        {
          type: "text",
          text: r`Para sistemas grandes e esparsos, isola-se cada incógnita na sua equação e itera-se a partir de um chute.`,
        },
        {
          type: "list",
          items: [
            r`**Jacobi:** cada nova coordenada usa só os valores da iteração **anterior**.`,
            r`**Gauss-Seidel:** usa os valores novos assim que ficam prontos (em geral converge mais rápido).`,
            r`**Critério de convergência:** se a matriz é **diagonalmente dominante** ($|a_{ii}|>\sum_{j\ne i}|a_{ij}|$ em cada linha), os dois convergem. Às vezes basta reordenar as equações.`,
          ],
        },
        {
          type: "example",
          statement: r`Gauss-Seidel em $4x+y=6$, $x+3y=7$ a partir de $(0,0)$.`,
          steps: [r`$x=\frac{6-0}{4}=1{,}5$; $y=\frac{7-1{,}5}{3}\approx1{,}8333$.`],
          answer: r`$(1{,}5;\ 1{,}8333)$, indo para a solução $(1,2)$`,
        },
      ],
    },
    {
      id: "nao-lineares",
      title: "Sistemas não lineares",
      blocks: [
        {
          type: "formula",
          title: "Newton para sistemas",
          text: r`Para $F(x)=0$: resolva $J(x_k)\,\Delta=-F(x_k)$ e faça $x_{k+1}=x_k+\Delta$, em que $J$ é a **matriz jacobiana** (as derivadas parciais de cada equação).`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resolva $2x+y=5$, $3y=6$.`, r`De baixo para cima.`, [r`$y=2$; $2x=3$.`], r`$x=1{,}5$, $y=2$`),
      ex(r`No pivoteamento parcial, qual pivô se escolhe?`, r`Módulo.`, [r`O de maior módulo na coluna, abaixo da diagonal.`], r`O maior em módulo`),
      ex(r`$${m([4, 1], [2, 5])}$ é diagonalmente dominante?`, r`$|4|>1$ e $|5|>2$.`, [r`Vale nas duas linhas.`], r`Sim`),
      ex(r`Escreva as fórmulas de Jacobi para $4x+y=6$, $x+3y=7$.`, r`Isole cada variável.`, [r`$x=\frac{6-y}{4}$, $y=\frac{7-x}{3}$.`], r`$x_{k+1}=\frac{6-y_k}{4}$, $y_{k+1}=\frac{7-x_k}{3}$`),
      ex(r`O que é a fatoração $A=LU$?`, r`Triangulares.`, [r`$L$ inferior com $1$ na diagonal, $U$ superior.`], r`Produto de triangular inferior por superior`),
    ],
    [
      ex(r`Uma iteração de Jacobi para o sistema acima, a partir de $(0,0)$.`, r`Use só os valores antigos.`, [r`$x=\frac64$, $y=\frac73$.`], r`$(1{,}5;\ 2{,}3333)$`),
      ex(r`Uma iteração de Gauss-Seidel, a partir de $(0,0)$.`, r`Use o $x$ novo no cálculo de $y$.`, [r`$x=1{,}5$; $y=\frac{7-1{,}5}{3}$.`], r`$(1{,}5;\ 1{,}8333)$`),
      ex(r`Fatore $${m([2, 1], [4, 5])}$ em $LU$.`, r`Multiplicador $2$.`, [r`$U=${m([2, 1], [0, 3])}$.`], r`$L=${m([1, 0], [2, 1])}$, $U=${m([2, 1], [0, 3])}$`),
      ex(r`Use essa $LU$ para resolver $Ax=(3,9)$.`, r`$Ly=b$, depois $Ux=y$.`, [r`$y=(3,\ 9-6)=(3,3)$.`, r`$3x_2=3$, $2x_1+1=3$.`], r`$x=(1,1)$`),
      ex(r`Resolva por Gauss: $x+y+z=6$, $2x+y-z=1$, $x-y+z=2$.`, r`Escalone.`, [r`$L_2-2L_1=(0,-1,-3\,|\,-11)$; $L_3-L_1=(0,-2,0\,|\,-4)$, então $y=2$.`, r`$-2-3z=-11\Rightarrow z=3$; $x=1$.`], r`$(1,2,3)$`),
    ],
    [
      ex(r`Resolva $0{,}0001x+y=1$, $x+y=2$ com $3$ dígitos, sem e com pivoteamento.`, r`O multiplicador sem pivô é $10\,000$.`, [r`Sem pivô: $-9999y=-9998$ vira $y=1{,}00$ e então $0{,}0001x=0$, $x=0$: errado.`, r`Com pivô (trocando as linhas): $y\approx1{,}00$, $x=2-1=1{,}00$: certo.`], r`O pivoteamento salva: $x\approx1$, $y\approx1$`),
      ex(r`Segunda iteração de Gauss-Seidel para $4x+y=6$, $x+3y=7$, a partir de $(1{,}5;1{,}8333)$.`, r`Mesmas fórmulas.`, [r`$x=\frac{6-1{,}8333}{4}=1{,}0417$; $y=\frac{7-1{,}0417}{3}=1{,}9861$.`], r`$(1{,}0417;\ 1{,}9861)$`),
      ex(r`Jacobi converge para $${m([4, 1], [1, 3])}$?`, r`Dominância diagonal.`, [r`$4>1$ e $3>1$.`], r`Sim`),
      ex(r`Um passo de Newton para $x^2+y^2=4$, $x-y=0$, a partir de $(1,1)$.`, r`$F=(-2,0)$, $J=${m(["2x", "2y"], [1, -1])}$.`, [r`$J=${m([2, 2], [1, -1])}$; resolva $J\Delta=(2,0)$: $\Delta=(0{,}5;0{,}5)$.`], r`$(1{,}5;\ 1{,}5)$`),
      ex(r`Quando vale a pena fatorar $LU$ em vez de escalonar de novo?`, r`Custo.`, [r`A fatoração custa $\sim\frac23n^3$; cada novo $b$ custa só $\sim2n^2$.`], r`Quando há vários lados direitos $b$`),
    ],
    [
      ex(r`Gauss-Seidel em $x+2y=3$, $3x+y=4$ a partir de $(0,0)$ converge? E se reordenar?`, r`Teste dois passos.`, [r`$x=3$, $y=4-9=-5$; $x=3+10=13$, ...: diverge.`, r`Reordenando ($3x+y=4$, $x+2y=3$) fica diagonalmente dominante e converge para $(1,1)$.`], r`Diverge; reordenado, converge`),
      ex(r`Calcule $\det A$ a partir de $A=LU$ para $A=${m([2, 1], [4, 5])}$.`, r`$\det L=1$.`, [r`$\det U=2\cdot3$.`], r`$6$`),
      ex(r`Segundo passo de Newton para $x^2+y^2=4$, $x-y=0$, a partir de $(1{,}5;1{,}5)$.`, r`$F=(0{,}5;0)$, $J=${m([3, 3], [1, -1])}$.`, [r`$\Delta_1=\Delta_2$ e $6\Delta_1=-0{,}5$.`], r`$\approx(1{,}4167;\ 1{,}4167)$ ($\sqrt2\approx1{,}4142$)`),
      ex(r`Fatoração de Cholesky ($A=LL^T$) de $${m([4, 2], [2, 5])}$.`, r`$l_{11}=\sqrt4$.`, [r`$l_{11}=2$, $l_{21}=\frac22=1$, $l_{22}=\sqrt{5-1}=2$.`], r`$L=${m([2, 0], [1, 2])}$`),
      ex(r`Por que resíduo pequeno nem sempre quer dizer erro pequeno?`, r`Matrizes mal condicionadas, como $${m([1, 1], [1, 1.0001])}$.`, [r`Quando as linhas são quase paralelas, soluções muito diferentes deixam resíduos quase iguais.`], r`Mal condicionamento amplifica o erro`),
    ],
  ],
  moreTopics: [],
};

export const interpolacao: Lesson = {
  slug: "interpolacao",
  title: "Interpolação",
  summary: "Polinômio interpolador nas formas de Lagrange e Newton, e o erro da interpolação.",
  goals: [
    "Interpolar linearmente e por polinômios de grau maior",
    "Usar a forma de Lagrange",
    "Montar a tabela de diferenças divididas (Newton)",
    "Estimar o erro e conhecer o fenômeno de Runge",
  ],
  sections: [
    {
      id: "ideia",
      title: "A ideia",
      blocks: [
        {
          type: "text",
          text: r`Conhecemos $f$ só em alguns pontos $(x_0,y_0),\dots,(x_n,y_n)$ (uma tabela, uma medição). **Interpolar** é achar uma função simples que passe exatamente por eles e usá-la para estimar valores no meio.`,
        },
        {
          type: "formula",
          title: "Existência e unicidade",
          text: r`Por $n+1$ pontos com $x_i$ distintos passa **um único** polinômio de grau $\le n$. Lagrange e Newton são só duas formas de escrever o mesmo polinômio.`,
        },
      ],
    },
    {
      id: "lagrange",
      title: "Forma de Lagrange",
      blocks: [
        {
          type: "formula",
          title: "Lagrange",
          text: r`$$p(x)=\sum_iy_iL_i(x),\qquad L_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}.$$ Cada $L_i$ vale $1$ em $x_i$ e $0$ nos outros pontos.`,
        },
        {
          type: "example",
          statement: r`Pontos $(1,2)$, $(2,3)$, $(4,1)$. Estime $p(3)$.`,
          steps: [
            r`$L_0(3)=\frac{(3-2)(3-4)}{(1-2)(1-4)}=-\frac13$, $L_1(3)=\frac{(3-1)(3-4)}{(2-1)(2-4)}=1$, $L_2(3)=\frac{(3-1)(3-2)}{(4-1)(4-2)}=\frac13$.`,
            r`$p(3)=2\left(-\frac13\right)+3(1)+1\left(\frac13\right)$.`,
          ],
          answer: r`$\frac83$`,
        },
      ],
    },
    {
      id: "newton",
      title: "Forma de Newton",
      blocks: [
        {
          type: "formula",
          title: "Diferenças divididas",
          text: r`$f[x_i,x_{i+1}]=\dfrac{y_{i+1}-y_i}{x_{i+1}-x_i}$, e as de ordem maior se calculam igual, com as anteriores. Então $$p(x)=f[x_0]+f[x_0,x_1](x-x_0)+f[x_0,x_1,x_2](x-x_0)(x-x_1)+\cdots$$`,
        },
        {
          type: "text",
          text: r`A vantagem: acrescentar um ponto só adiciona um termo novo, sem refazer o resto.`,
        },
        {
          type: "formula",
          title: "Erro da interpolação",
          text: r`$$f(x)-p(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^{n}(x-x_i)$$ para algum $\xi$ no intervalo. Para a linear com espaçamento $h$: $|E|\le\frac{h^2}{8}\max|f''|$.`,
        },
        {
          type: "warning",
          text: r`Mais pontos nem sempre é melhor: com pontos igualmente espaçados e grau alto, o polinômio oscila muito nas pontas (**fenômeno de Runge**). Nesses casos, use **splines** (pedaços de cúbicas) ou pontos de Chebyshev.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Interpolação linear entre $(1,2)$ e $(3,8)$ em $x=2$.`, r`Reta pelos dois pontos.`, [r`Inclinação $3$: $2+3\cdot1$.`], r`$5$`),
      ex(r`Qual o grau do polinômio interpolador de $n+1$ pontos?`, r`Coeficientes livres.`, [r`No máximo $n$.`], r`$\le n$`),
      ex(r`Escreva $L_0$ para os nós $0,1,2$.`, r`Zera em $1$ e $2$ e vale $1$ em $0$.`, [r`$\frac{(x-1)(x-2)}{(0-1)(0-2)}$.`], r`$L_0=\frac{(x-1)(x-2)}{2}$`),
      ex(r`Diferença dividida $f[1,3]$ para $(1,2)$, $(3,8)$.`, r`Inclinação.`, [r`$\frac{8-2}{3-1}$.`], r`$3$`),
      ex(r`Lagrange e Newton podem dar polinômios diferentes para os mesmos pontos?`, r`Unicidade.`, [r`O interpolador de grau $\le n$ é único.`], r`Não: é o mesmo polinômio`),
    ],
    [
      ex(r`Interpole $(0,1)$, $(1,3)$, $(2,7)$ e calcule $p(1{,}5)$.`, r`Tente $p=ax^2+bx+c$.`, [r`$c=1$; $a+b=2$; $4a+2b=6$: $a=b=1$.`, r`$p(1{,}5)=2{,}25+1{,}5+1$.`], r`$p=x^2+x+1$; $p(1{,}5)=4{,}75$`),
      ex(r`Tabela de diferenças divididas para os mesmos pontos.`, r`Primeira ordem, depois segunda.`, [r`$f[0,1]=2$, $f[1,2]=4$; $f[0,1,2]=\frac{4-2}{2}=1$.`, r`$p=1+2x+1\cdot x(x-1)$.`], r`$p=x^2+x+1$ ✓`),
      ex(r`Pontos $(1,2)$, $(2,3)$, $(4,1)$: estime $p(3)$ por Lagrange.`, r`Calcule $L_0(3)$, $L_1(3)$, $L_2(3)$.`, [r`$-\frac13$, $1$, $\frac13$.`], r`$\frac83$`),
      ex(r`Acrescente o ponto $(3,13)$ aos pontos $(0,1)$, $(1,3)$, $(2,7)$. O polinômio muda?`, r`Calcule a nova diferença de terceira ordem.`, [r`$f[2,3]=6$, $f[1,2,3]=1$, $f[0,1,2,3]=0$.`], r`Não: o termo novo é zero (o ponto já estava na parábola)`),
      ex(r`Interpole $\sin x$ em $0$ e $\frac\pi2$ e estime $\sin\frac\pi6$.`, r`Reta por $(0,0)$ e $\left(\frac\pi2,1\right)$.`, [r`$p(x)=\frac{2x}{\pi}$; $p\left(\frac\pi6\right)=\frac13$.`], r`$\approx0{,}333$ (o certo é $0{,}5$)`),
    ],
    [
      ex(r`Interpolação linear de $e^x$ em $[0,1]$: estime o erro em $x=0{,}5$ pela fórmula e compare com o real.`, r`$|E|\le\frac{\max|f''|}{2}|(x-0)(x-1)|$.`, [r`Cota: $\frac{e}{2}\cdot0{,}25\approx0{,}34$.`, r`Real: $\frac{1+e}{2}-e^{0{,}5}\approx1{,}859-1{,}649=0{,}21$.`], r`Cota $0{,}34$; erro real $0{,}21$`),
      ex(r`Com $\ln2=0{,}6931$ e $\ln3=1{,}0986$, estime $\ln2{,}5$ linearmente.`, r`Ponto médio.`, [r`$\frac{0{,}6931+1{,}0986}{2}$.`], r`$\approx0{,}8959$ (o certo é $0{,}9163$)`),
      ex(r`Interpole $(-1,2)$, $(0,1)$, $(1,2)$.`, r`É simétrica.`, [r`$p=ax^2+c$: $c=1$, $a=1$.`], r`$p=x^2+1$`),
      ex(r`O que é o fenômeno de Runge e como evitar?`, r`Grau alto com nós igualmente espaçados.`, [r`O polinômio oscila muito perto das pontas.`], r`Use splines ou nós de Chebyshev`),
      ex(r`Interpolação inversa: $f(1)=-2$ e $f(2)=1$. Estime onde $f=0$.`, r`Interpole $x$ em função de $y$.`, [r`$x=1+\frac{0-(-2)}{1-(-2)}\cdot1$.`], r`$x\approx\frac53$`),
    ],
    [
      ex(r`Mostre que a diferença dividida de ordem $n$ de um polinômio de grau $n$ é o coeficiente líder.`, r`Compare com a forma de Newton.`, [r`O interpolador é o próprio polinômio, e na forma de Newton o coeficiente de $x^n$ é $f[x_0,\dots,x_n]$.`], r`Vale`),
      ex(r`Tabela de $\sin x$ com passo $h$: que $h$ garante erro menor que $10^{-4}$ na interpolação linear?`, r`$|E|\le\frac{h^2}{8}\max|f''|$ e $|\sin''|\le1$.`, [r`$\frac{h^2}{8}<10^{-4}\Rightarrow h^2<8\times10^{-4}$.`], r`$h<0{,}028$`),
      ex(r`Interpole $(0,0)$, $(1,1)$, $(2,8)$, $(3,27)$.`, r`São valores de uma cúbica conhecida.`, [r`Pela unicidade, é $x^3$.`], r`$p=x^3$`),
      ex(r`Pontos $(1,1)$, $(2,4)$, $(3,9)$, $(4,15)$: estime $p(2{,}5)$ pela forma de Newton.`, r`Tabela de diferenças.`, [r`Primeira ordem: $3,5,6$; segunda: $1;\ 0{,}5$; terceira: $-\frac16$.`, r`$p(2{,}5)=1+3(1{,}5)+1(1{,}5)(0{,}5)-\frac16(1{,}5)(0{,}5)(-0{,}5)=1+4{,}5+0{,}75+0{,}0625$.`], r`$6{,}3125$`),
      ex(r`O que é uma spline cúbica?`, r`Pedaços.`, [r`Uma cúbica em cada intervalo, coladas com valor, primeira e segunda derivadas contínuas.`], r`Interpolação por cúbicas emendadas suavemente`),
    ],
  ],
  moreTopics: [],
};

export const integracaoNumerica: Lesson = {
  slug: "integracao-numerica",
  title: "Integração Numérica",
  summary: "Regras dos trapézios e de Simpson, versões compostas e estimativas de erro.",
  goals: [
    "Aplicar as regras dos trapézios e de Simpson",
    "Usar as versões compostas",
    "Estimar o erro e escolher o número de intervalos",
    "Integrar dados tabelados",
  ],
  sections: [
    {
      id: "trapezios",
      title: "Regra dos trapézios",
      blocks: [
        {
          type: "text",
          text: r`Quando não dá para achar uma primitiva (como $e^{-x^2}$) ou só temos uma tabela de valores, aproxima-se a área. A regra dos trapézios troca a curva por segmentos de reta.`,
        },
        {
          type: "formula",
          title: "Trapézios composta",
          text: r`Com $n$ intervalos de largura $h=\frac{b-a}{n}$: $$\int_a^bf\approx\frac h2\Big[f_0+2(f_1+\dots+f_{n-1})+f_n\Big].$$ Erro: $|E|\le\frac{(b-a)h^2}{12}\max|f''|$.`,
        },
        {
          type: "example",
          statement: r`$\int_1^2\frac{dx}{x}$ com $n=2$.`,
          steps: [r`$h=0{,}5$: $\frac{0{,}5}{2}\left[1+2\cdot\frac23+\frac12\right]=0{,}25\cdot2{,}8333$.`],
          answer: r`$\approx0{,}7083$ ($\ln2=0{,}6931$)`,
        },
      ],
    },
    {
      id: "simpson",
      title: "Regra de Simpson",
      blocks: [
        {
          type: "formula",
          title: "Simpson 1/3 composta",
          text: r`Com $n$ **par**: $$\int_a^bf\approx\frac h3\Big[f_0+4(f_1+f_3+\dots)+2(f_2+f_4+\dots)+f_n\Big].$$ Usa parábolas por três pontos. Erro: $|E|\le\frac{(b-a)h^4}{180}\max|f^{(4)}|$.`,
        },
        {
          type: "text",
          text: r`Simpson é **exata para polinômios de até grau 3**, e o erro cai com $h^4$: dividir $h$ por $2$ divide o erro por $16$ (nos trapézios, por $4$).`,
        },
        {
          type: "warning",
          text: r`Simpson 1/3 exige número **par** de intervalos (ímpar de pontos). Os coeficientes alternam $1,4,2,4,\dots,2,4,1$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Trapézio simples para $\int_0^1x^2dx$.`, r`$\frac{b-a}{2}[f(a)+f(b)]$.`, [r`$\frac12(0+1)$.`], r`$0{,}5$ (exato: $\frac13$)`),
      ex(r`Simpson simples para $\int_0^1x^2dx$.`, r`$h=0{,}5$.`, [r`$\frac{0{,}5}{3}(0+4\cdot0{,}25+1)=\frac{2}{6}$.`], r`$\frac13$ (exato)`),
      ex(r`Trapézios com $n=2$ para $\int_0^1x^2dx$.`, r`$h=0{,}5$.`, [r`$0{,}25(0+2\cdot0{,}25+1)$.`], r`$0{,}375$`),
      ex(r`Simpson 1/3 pode usar $n=3$ intervalos?`, r`Paridade.`, [r`Precisa de $n$ par.`], r`Não`),
      ex(r`Até que grau Simpson é exata?`, r`Surpresa: um a mais que a parábola.`, [r`Grau $3$.`], r`Polinômios de grau $\le3$`),
    ],
    [
      ex(r`Trapézios, $n=2$: $\int_1^2\frac{dx}{x}$.`, r`$f=1;\ \frac23;\ \frac12$.`, [r`$0{,}25(1+1{,}3333+0{,}5)$.`], r`$\approx0{,}7083$`),
      ex(r`Simpson, $n=2$: $\int_1^2\frac{dx}{x}$.`, r`$\frac{h}{3}(f_0+4f_1+f_2)$.`, [r`$\frac16(1+2{,}6667+0{,}5)$.`], r`$\approx0{,}6944$`),
      ex(r`Trapézios, $n=2$: $\int_0^\pi\sin x\,dx$.`, r`$h=\frac\pi2$.`, [r`$\frac\pi4(0+2+0)$.`], r`$\frac\pi2\approx1{,}571$ (exato: $2$)`),
      ex(r`Simpson, $n=2$: $\int_0^\pi\sin x\,dx$.`, r`$\frac{\pi/2}{3}(0+4+0)$.`, [r`$\frac{2\pi}{3}$.`], r`$\approx2{,}094$`),
      ex(r`Dividindo $h$ por $2$, o que acontece com o erro dos trapézios?`, r`$E\propto h^2$.`, [r`$\left(\frac12\right)^2$.`], r`Cai para $\frac14$`),
    ],
    [
      ex(r`Trapézios, $n=4$: $\int_0^1e^x\,dx$.`, r`$f$: $1;\ 1{,}2840;\ 1{,}6487;\ 2{,}1170;\ 2{,}7183$.`, [r`$0{,}125[1+2(5{,}0497)+2{,}7183]=0{,}125\cdot13{,}8177$.`], r`$\approx1{,}7272$ (exato $1{,}7183$)`),
      ex(r`Simpson, $n=4$: $\int_0^1e^x\,dx$.`, r`Coeficientes $1,4,2,4,1$.`, [r`$\frac{0{,}25}{3}[1+4(3{,}4010)+2(1{,}6487)+2{,}7183]=\frac{20{,}6197}{12}$.`], r`$\approx1{,}71831$`),
      ex(r`Cota do erro dos trapézios do exercício 11.`, r`$\frac{(b-a)h^2}{12}\max|f''|$.`, [r`$\frac{1\cdot0{,}0625}{12}\cdot e$.`], r`$\approx0{,}0142$`),
      ex(r`Quantos intervalos nos trapézios garantem erro menor que $10^{-4}$ em $\int_0^1e^x\,dx$?`, r`$\frac{h^2e}{12}<10^{-4}$.`, [r`$h^2<4{,}41\times10^{-4}\Rightarrow h<0{,}021$.`, r`$n=\frac1h>47{,}6$.`], r`$n=48$`),
      ex(r`Dados $x=0,1,2,3,4$ e $f=1,3,4,3,1$. Integre por Simpson.`, r`$h=1$.`, [r`$\frac13(1+12+8+12+1)=\frac{34}{3}$.`], r`$\approx11{,}33$`),
    ],
    [
      ex(r`Mostre que Simpson é exata para $\int_{-1}^1x^3dx$.`, r`$h=1$, pontos $-1,0,1$.`, [r`$\frac13(-1+0+1)=0$, igual ao valor exato.`], r`Dá $0$, que é exato`),
      ex(r`Extrapolação de Richardson nos trapézios de $\int_1^2\frac{dx}x$: $T(n=2)=0{,}70833$ e $T(n=4)=0{,}69702$.`, r`$T_{melhor}=T_4+\frac{T_4-T_2}{3}$.`, [r`$0{,}69702-\frac{0{,}01131}{3}$.`], r`$\approx0{,}69325$ ($\ln2=0{,}69315$)`),
      ex(r`Regra do ponto médio, $n=2$: $\int_0^1x^2dx$.`, r`Valores em $0{,}25$ e $0{,}75$.`, [r`$0{,}5(0{,}0625+0{,}5625)$.`], r`$0{,}3125$`),
      ex(r`Quadratura de Gauss com $2$ pontos: $\int_{-1}^1f\approx f\left(-\frac1{\sqrt3}\right)+f\left(\frac1{\sqrt3}\right)$. Teste com $x^2$.`, r`$\frac13+\frac13$.`, [r`Dá $\frac23=\int_{-1}^1x^2$.`], r`Exata ($\frac23$)`),
      ex(r`Por que integrar numericamente $\int_0^1e^{-x^2}dx$?`, r`Primitiva.`, [r`$e^{-x^2}$ não tem primitiva em funções elementares.`], r`Não há fórmula fechada`),
    ],
  ],
  moreTopics: [],
};

export const edoNumerica: Lesson = {
  slug: "resolucao-numerica-de-equacoes-diferenciais",
  title: "Resolução Numérica de Equações Diferenciais",
  summary: "Euler, Euler melhorado (Heun) e Runge-Kutta de 4ª ordem.",
  goals: [
    "Aplicar o método de Euler",
    "Aplicar Heun e Runge-Kutta de 4ª ordem",
    "Comparar a ordem dos métodos",
    "Transformar EDOs de ordem maior em sistemas",
  ],
  sections: [
    {
      id: "euler",
      title: "Método de Euler",
      blocks: [
        {
          type: "text",
          text: r`Problema de valor inicial: $y'=f(x,y)$, $y(x_0)=y_0$. Avança-se em passos de tamanho $h$, usando a inclinação atual para prever o próximo ponto.`,
        },
        {
          type: "formula",
          title: "Euler",
          text: r`$$y_{n+1}=y_n+h\,f(x_n,y_n).$$ Erro global $O(h)$: reduzir $h$ à metade reduz o erro à metade.`,
        },
        {
          type: "example",
          statement: r`$y'=y$, $y(0)=1$, $h=0{,}1$: dois passos.`,
          steps: [r`$y_1=1+0{,}1\cdot1=1{,}1$; $y_2=1{,}1+0{,}1\cdot1{,}1=1{,}21$.`],
          answer: r`$y(0{,}2)\approx1{,}21$ (exato $e^{0{,}2}=1{,}2214$)`,
        },
        {
          type: "warning",
          text: r`Em problemas que decaem rápido ($y'=-\lambda y$ com $\lambda$ grande), Euler explícito precisa de $h<\frac{2}{\lambda}$, ou a solução numérica oscila e explode.`,
        },
      ],
    },
    {
      id: "rk",
      title: "Heun e Runge-Kutta",
      blocks: [
        {
          type: "formula",
          title: "Heun (Euler melhorado, ordem 2)",
          text: r`$k_1=f(x_n,y_n)$, $k_2=f(x_n+h,\ y_n+hk_1)$, $$y_{n+1}=y_n+\frac h2(k_1+k_2).$$ Média da inclinação no início e no fim (prevista).`,
        },
        {
          type: "formula",
          title: "Runge-Kutta de 4ª ordem",
          text: r`$k_1=f(x_n,y_n)$, $k_2=f\left(x_n+\frac h2,y_n+\frac h2k_1\right)$, $k_3=f\left(x_n+\frac h2,y_n+\frac h2k_2\right)$, $k_4=f(x_n+h,y_n+hk_3)$, $$y_{n+1}=y_n+\frac h6(k_1+2k_2+2k_3+k_4).$$ Erro global $O(h^4)$.`,
        },
        {
          type: "example",
          statement: r`RK4 em $y'=y$, $y(0)=1$, $h=0{,}1$.`,
          steps: [
            r`$k_1=1$, $k_2=1{,}05$, $k_3=1{,}0525$, $k_4=1{,}10525$.`,
            r`$y_1=1+\frac{0{,}1}{6}(1+2{,}1+2{,}105+1{,}10525)$.`,
          ],
          answer: r`$1{,}105171$ ($e^{0{,}1}=1{,}105171$)`,
        },
        {
          type: "text",
          text: r`EDOs de ordem maior viram sistemas: $y''+y=0$ com $u=y$, $v=y'$ fica $u'=v$, $v'=-u$, e os mesmos métodos se aplicam a cada componente.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Escreva a fórmula de Euler.`, r`Inclinação vezes passo.`, [r`$y_{n+1}=y_n+hf(x_n,y_n)$.`], r`$y_{n+1}=y_n+hf(x_n,y_n)$`),
      ex(r`$y'=y$, $y(0)=1$, $h=0{,}1$: um passo de Euler.`, r`$f=y$.`, [r`$1+0{,}1$.`], r`$1{,}1$`),
      ex(r`Mesmo problema, dois passos.`, r`Repita.`, [r`$1{,}1+0{,}11$.`], r`$1{,}21$`),
      ex(r`Qual a ordem do erro global de Euler?`, r`Proporcional a $h^p$.`, [r`$p=1$.`], r`$O(h)$`),
      ex(r`$y'=2x$, $y(0)=0$, $h=0{,}5$: Euler até $x=1$.`, r`$f$ depende só de $x$.`, [r`$y_1=0+0{,}5\cdot0=0$; $y_2=0+0{,}5\cdot1$.`], r`$0{,}5$ (exato: $1$)`),
    ],
    [
      ex(r`Heun em $y'=y$, $y(0)=1$, $h=0{,}1$.`, r`$k_1=1$, $k_2=f(1{,}1)$.`, [r`$k_2=1{,}1$; $1+0{,}05(2{,}1)$.`], r`$1{,}105$`),
      ex(r`RK4 em $y'=y$, $y(0)=1$, $h=0{,}1$.`, r`Os quatro $k$.`, [r`$k=1;\ 1{,}05;\ 1{,}0525;\ 1{,}10525$.`], r`$\approx1{,}105171$`),
      ex(r`Euler em $y'=-2y$, $y(0)=1$, $h=0{,}1$: dois passos.`, r`Cada passo multiplica por $1-0{,}2$.`, [r`$0{,}8$; $0{,}64$.`], r`$0{,}64$ (exato $e^{-0{,}4}=0{,}6703$)`),
      ex(r`Euler em $y'=x+y$, $y(0)=1$, $h=0{,}1$: dois passos.`, r`$f(0,1)=1$; $f(0{,}1;1{,}1)=1{,}2$.`, [r`$y_1=1{,}1$; $y_2=1{,}1+0{,}12$.`], r`$1{,}22$`),
      ex(r`Para $y'=-50y$, que $h$ mantém Euler estável?`, r`$h<\frac2\lambda$.`, [r`$\frac{2}{50}$.`], r`$h<0{,}04$`),
    ],
    [
      ex(r`Heun em $y'=x+y$, $y(0)=1$, $h=0{,}1$.`, r`$k_1=1$; previsão $y^*=1{,}1$; $k_2=f(0{,}1;1{,}1)$.`, [r`$k_2=1{,}2$; $1+0{,}05(2{,}2)$.`], r`$1{,}11$ (exato $1{,}11034$)`),
      ex(r`Transforme $y''+y=0$ num sistema de primeira ordem.`, r`$u=y$, $v=y'$.`, [r`$u'=v$ e $v'=y''=-u$.`], r`$u'=v$, $v'=-u$`),
      ex(r`Euler no sistema acima com $h=0{,}1$ e $(u_0,v_0)=(1,0)$.`, r`Um passo em cada componente.`, [r`$u_1=1+0{,}1\cdot0$; $v_1=0+0{,}1\cdot(-1)$.`], r`$(1;\ -0{,}1)$`),
      ex(r`Reduzindo $h$ à metade, quanto cai o erro de Euler? E de RK4?`, r`Ordens $1$ e $4$.`, [r`$\frac12$ e $\frac1{16}$.`], r`Euler: metade; RK4: $\frac1{16}$`),
      ex(r`Euler em $y'=y^2$, $y(0)=1$, $h=0{,}1$: dois passos.`, r`$f=y^2$.`, [r`$y_1=1{,}1$; $y_2=1{,}1+0{,}1\cdot1{,}21$.`], r`$1{,}221$ (exato $\frac1{1-0{,}2}=1{,}25$)`),
    ],
    [
      ex(r`Mostre que Euler em $y'=y$ dá $y_n=(1+h)^n$, e que isso tende a $e^x$.`, r`Cada passo multiplica por $1+h$.`, [r`Com $x=nh$: $(1+h)^{x/h}\to e^x$ quando $h\to0$.`], r`Converge para a solução exata`),
      ex(r`Euler implícito em $y'=-\lambda y$: fórmula e estabilidade.`, r`$y_{n+1}=y_n-h\lambda y_{n+1}$.`, [r`$y_{n+1}=\frac{y_n}{1+\lambda h}$, que sempre encolhe para $\lambda,h>0$.`], r`Estável para todo $h$`),
      ex(r`Método do ponto médio (RK2) em $y'=y$, $y(0)=1$, $h=0{,}1$.`, r`$k_2=f(y_n+\frac h2k_1)$.`, [r`$k_1=1$, $k_2=1{,}05$; $y_1=1+0{,}1\cdot1{,}05$.`], r`$1{,}105$`),
      ex(r`Qual a diferença entre erro local e global?`, r`Um passo versus o acumulado.`, [r`Local: erro de um passo partindo do valor exato. Global: o acumulado no fim; em geral uma ordem a menos que o local.`], r`Local é de um passo; global é o acumulado`),
      ex(r`Euler em $y'=y$ até $x=1$: erro com $h=0{,}1$ e com $h=0{,}01$. ($1{,}1^{10}=2{,}5937$; $1{,}01^{100}=2{,}7048$)`, r`Compare com $e=2{,}7183$.`, [r`$0{,}1246$ e $0{,}0135$.`], r`O erro cai cerca de $10\times$, como esperado para $O(h)$`),
    ],
  ],
  moreTopics: [],
};

export const autovaloresNumericos: Lesson = {
  slug: "aproximacao-de-autovalores",
  title: "Aproximação de Autovalores",
  summary: "Método da potência, potência inversa, quociente de Rayleigh e discos de Gershgorin.",
  goals: [
    "Aplicar o método da potência",
    "Usar o quociente de Rayleigh",
    "Achar outros autovalores com deslocamento e potência inversa",
    "Localizar autovalores com os discos de Gershgorin",
  ],
  sections: [
    {
      id: "potencia",
      title: "Método da potência",
      blocks: [
        {
          type: "text",
          text: r`Para matrizes grandes, calcular o polinômio característico é inviável. O **método da potência** multiplica um vetor por $A$ repetidas vezes: a componente do autovalor de maior módulo cresce mais rápido e domina.`,
        },
        {
          type: "formula",
          title: "Iteração",
          text: r`$y_{k+1}=Ax_k$, $x_{k+1}=\dfrac{y_{k+1}}{\|y_{k+1}\|}$. A estimativa do autovalor dominante é o fator de normalização ou o **quociente de Rayleigh** $R(x)=\dfrac{x^TAx}{x^Tx}$. A velocidade depende de $\left|\frac{\lambda_2}{\lambda_1}\right|$: quanto menor, mais rápido.`,
        },
        {
          type: "example",
          statement: r`$A=${m([2, 1], [1, 2])}$, $x_0=(1,0)$, normalizando pela maior coordenada.`,
          steps: [
            r`$Ax_0=(2,1)\to(1;0{,}5)$; $A(1;0{,}5)=(2{,}5;2)\to(1;0{,}8)$; $A(1;0{,}8)=(2{,}8;2{,}6)$.`,
            r`As estimativas $2;\ 2{,}5;\ 2{,}8$ vão para $3$, e o vetor para $(1,1)$.`,
          ],
          answer: r`$\lambda_1=3$, autovetor $(1,1)$`,
        },
      ],
    },
    {
      id: "variacoes",
      title: "Deslocamento e potência inversa",
      blocks: [
        {
          type: "list",
          items: [
            r`**Potência inversa:** aplique o método a $A^{-1}$ (na prática, resolva $Ay=x$ a cada passo). Converge para o autovalor de **menor** módulo.`,
            r`**Com deslocamento** $\sigma$: a potência inversa em $A-\sigma I$ converge para o autovalor **mais próximo** de $\sigma$.`,
            r`O algoritmo usado na prática para todos os autovalores é o **QR**, que repete fatorações $A=QR$.`,
          ],
        },
      ],
    },
    {
      id: "gershgorin",
      title: "Discos de Gershgorin",
      blocks: [
        {
          type: "formula",
          title: "Teorema",
          text: r`Todo autovalor de $A$ está em algum disco de centro $a_{ii}$ e raio $R_i=\sum_{j\ne i}|a_{ij}|$ (a soma dos módulos fora da diagonal na linha $i$).`,
        },
        {
          type: "text",
          text: r`Serve para localizar autovalores sem calcular nada: se nenhum disco contém o zero, a matriz é inversível. Para matrizes simétricas, os autovalores são reais e os discos viram intervalos.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual autovalor o método da potência encontra?`, r`O que cresce mais rápido.`, [r`O de maior módulo.`], r`O dominante (maior $|\lambda|$)`),
      ex(r`Um passo da potência em $${m([2, 1], [1, 2])}$ com $x_0=(1,0)$, normalizando pela maior coordenada.`, r`$Ax_0$.`, [r`$(2,1)\to(1;0{,}5)$.`], r`$(1;\ 0{,}5)$, estimativa $2$`),
      ex(r`Discos de Gershgorin de $${m([4, 1], [2, -3])}$.`, r`Centro na diagonal, raio fora dela.`, [r`$|z-4|\le1$ e $|z+3|\le2$.`], r`Centros $4$ e $-3$, raios $1$ e $2$`),
      ex(r`Quociente de Rayleigh de $x=(1,1)$ em $${m([2, 1], [1, 2])}$.`, r`$\frac{x^TAx}{x^Tx}$.`, [r`$Ax=(3,3)$; $\frac{6}{2}$.`], r`$3$`),
      ex(r`O que a potência inversa encontra?`, r`Os autovalores de $A^{-1}$ são $\frac1\lambda$.`, [r`O maior $\frac1{|\lambda|}$ é o menor $|\lambda|$.`], r`O autovalor de menor módulo`),
    ],
    [
      ex(r`Segundo passo da potência a partir de $(1;0{,}5)$.`, r`$A(1;0{,}5)$.`, [r`$(2{,}5;2)\to(1;0{,}8)$.`], r`$(1;\ 0{,}8)$, estimativa $2{,}5$`),
      ex(r`Terceiro passo.`, r`$A(1;0{,}8)$.`, [r`$(2{,}8;2{,}6)\to(1;0{,}9286)$.`], r`Estimativa $2{,}8$`),
      ex(r`Quociente de Rayleigh de $(1;0{,}8)$.`, r`$Ax=(2{,}8;2{,}6)$.`, [r`$\frac{2{,}8+2{,}08}{1+0{,}64}=\frac{4{,}88}{1{,}64}$.`], r`$\approx2{,}976$ (melhor que $2{,}8$)`),
      ex(r`Com que razão converge a potência em $${m([2, 1], [1, 2])}$?`, r`$\left|\frac{\lambda_2}{\lambda_1}\right|$.`, [r`$\frac13$.`], r`O erro cai cerca de $3\times$ por passo`),
      ex(r`Gershgorin de $${m([5, 1, 0], [1, 3, 1], [0, 1, 1])}$.`, r`Simétrica: intervalos.`, [r`$[4,6]$, $[1,5]$, $[0,2]$.`], r`Todos os autovalores estão em $[0,6]$`),
    ],
    [
      ex(r`Potência em $${m([3, 1], [0, 1])}$ com $x_0=(1,1)$: dois passos.`, r`Normalize pela maior coordenada.`, [r`$(4,1)\to(1;0{,}25)$; $(3{,}25;0{,}25)\to(1;0{,}077)$.`], r`Estimativas $4$; $3{,}25$, indo para $\lambda=3$ e $(1,0)$`),
      ex(r`Em $${m([2, 1], [1, 2])}$, use o deslocamento $\sigma=3$ para achar o outro autovalor.`, r`Potência em $B=A-3I$.`, [r`$B=${m([-1, 1], [1, -1])}$ tem autovalores $0$ e $-2$; o dominante é $-2$.`, r`$\lambda=-2+3$.`], r`$\lambda=1$`),
      ex(r`Para que serve a potência inversa com deslocamento $\sigma$?`, r`Autovalores de $(A-\sigma I)^{-1}$.`, [r`São $\frac1{\lambda-\sigma}$, maior quando $\lambda$ está perto de $\sigma$.`], r`Acha o autovalor mais próximo de $\sigma$`),
      ex(r`Explique a deflação.`, r`Tire o autovalor já achado.`, [r`Depois de achar $\lambda_1$ e $v_1$, modifica-se $A$ (por exemplo, $A-\lambda_1v_1v_1^T$ no caso simétrico com $v_1$ unitário) para que o próximo dominante seja $\lambda_2$.`], r`Remove $\lambda_1$ para achar os seguintes`),
      ex(r`Use Gershgorin para mostrar que $${m([10, 1, 1], [1, 8, 1], [1, 1, 5])}$ é inversível.`, r`Algum disco contém o zero?`, [r`Discos: $[8,12]$, $[6,10]$, $[3,7]$.`], r`Nenhum contém $0$: é inversível`),
    ],
    [
      ex(r`Potência em $${m([2, 1], [1, 2])}$ começando em $x_0=(1,-1)$. O que acontece?`, r`$x_0$ é autovetor.`, [r`$Ax_0=(1,-1)$: fica parado em $\lambda=1$.`], r`Não acha o dominante: $x_0$ não tem componente em $(1,1)$`),
      ex(r`Por que o quociente de Rayleigh é uma estimativa tão boa (em matrizes simétricas)?`, r`Erro ao quadrado.`, [r`Se o vetor tem erro $\varepsilon$, o quociente tem erro da ordem de $\varepsilon^2$.`], r`O erro do autovalor é quadrático no erro do vetor`),
      ex(r`Um passo de potência inversa em $${m([2, 1], [1, 2])}$ com $x_0=(1,0)$.`, r`Resolva $Ay=x_0$.`, [r`$A^{-1}=\frac13${m([2, -1], [-1, 2])}$, $y=\left(\frac23,-\frac13\right)\to(1;-0{,}5)$.`], r`Vai para $(1,-1)$, do autovalor $1$`),
      ex(r`O método da potência funciona com autovalores dominantes complexos conjugados?`, r`Mesmo módulo.`, [r`Há dois autovalores de mesmo módulo e o vetor gira, sem convergir.`], r`Não converge`),
      ex(r`Qual o método usado na prática para calcular todos os autovalores?`, r`Fatorações sucessivas.`, [r`O algoritmo QR: $A_k=Q_kR_k$, $A_{k+1}=R_kQ_k$, que converge para uma forma triangular.`], r`O algoritmo QR`),
    ],
  ],
  moreTopics: [],
};
