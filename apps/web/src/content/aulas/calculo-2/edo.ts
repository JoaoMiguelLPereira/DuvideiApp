import type { Lesson } from "../types";

const r = String.raw;

export const edo: Lesson = {
  slug: "equacoes-diferenciais",
  title: "Equações diferenciais",
  summary: "Equações em que a incógnita é uma função: crescimento, resfriamento, oscilações.",
  goals: [
    "Resolver equações separáveis",
    "Resolver lineares de 1ª ordem com fator integrante",
    "Resolver equações de 2ª ordem com coeficientes constantes",
    "Montar a equação de um problema real",
  ],
  sections: [
    {
      id: "o-que-e",
      title: "O que é uma equação diferencial",
      blocks: [
        {
          type: "text",
          text: r`Em álgebra comum, você resolve uma equação para encontrar um **número** (como $x$ em $x^2 - 5x + 6 = 0$). Numa **equação diferencial ordinária (EDO)**, a incógnita é uma **função** $y(x)$ (ou $y(t)$), e a equação conecta essa função às suas próprias derivadas ($y', y'', \dots$). Resolver a EDO significa descobrir **todas** as funções que tornam a igualdade verdadeira.`,
        },
        {
          type: "intuition",
          title: "Como ler uma EDO em português claro",
          text: r`Pense na derivada como a **velocidade de mudança** de uma grandeza. A equação $y'=ky$ traduz literalmente a frase *"a taxa de variação é proporcional à quantidade atual"* — é o modelo de crescimento populacional, juros contínuos ($k>0$) e decaimento radioativo ($k<0$). Já a lei de resfriamento $T'=-k(T-T_{\text{amb}})$ diz que quanto maior a diferença entre a temperatura $T$ de um objeto e a do ambiente $T_{\text{amb}}$, mais rápido ela cai.`,
        },
        {
          type: "recipe",
          title: "Como montar a EDO de um problema real",
          steps: [
            r`**Dê nome às variáveis:** escolha a grandeza que muda (ex.: temperatura $T$, população $P$) em função do tempo $t$.`,
            r`**Traduza "taxa de variação" pela derivada:** termos como *"varia a uma taxa..."* ou *"cresce/decai com velocidade..."* viram $T'(t)$ ou $\dfrac{dP}{dt}$.`,
            r`**Traduza "proporcional a..." por $k \cdot (\text{expressão})$:** se a grandeza cresce, use $+k$; se diminui (com $k>0$), coloque o sinal negativo $-k$.`,
            r`**Anote os valores iniciais:** informações como *"no instante inicial havia $100$..."* viram condições como $P(0)=100$ para fixar a constante no final.`,
          ],
        },
        {
          type: "plot",
          plot: {
            alt: "Três soluções de y linha igual a menos y: curvas C vezes e elevado a menos x, para C igual a 2, 1 e menos 1.",
            caption: "y' = −y tem infinitas soluções, y = Ce^(−x). A condição inicial escolhe uma.",
            x: [-1, 4],
            y: [-2, 3],
            curves: [
              { f: (x) => 2 * Math.exp(-x), label: "C = 2", color: 1 },
              { f: (x) => Math.exp(-x), label: "C = 1", color: 2 },
              { f: (x) => -Math.exp(-x), label: "C = −1", color: 3 },
            ],
          },
        },
        {
          type: "text",
          text: r`Como resolver uma EDO envolve integrar, sempre surgem constantes arbitrárias: **uma constante** $C$ nas equações de 1ª ordem (que só têm $y'$) e **duas constantes** $C_1, C_2$ nas de 2ª ordem (que têm $y''$). O conjunto com essas constantes é a **solução geral**. Quando o enunciado dá uma **condição inicial** — como $y(0)=2$ —, você forma um **Problema de Valor Inicial (PVI)** e escolhe uma única curva entre as infinitas do gráfico.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Conferindo uma solução e fixando a constante",
          open: true,
          statement: r`Mostre que $y(x) = Ce^{-2x} + 3$ satisfaz a equação $y' + 2y = 6$ para qualquer constante $C$, e encontre a solução particular que atende à condição inicial $y(0) = 5$.`,
          understand: r`Para testar se uma função dada é solução, não precisamos resolver a EDO do zero: basta derivar $y(x)$, substituir $y$ e $y'$ na equação e conferir se os dois lados ficam idênticos. Depois, usamos $y(0)=5$ para descobrir o único valor de $C$.`,
          steps: [
            r`**Calcule a derivada $y'(x)$:** derivando $Ce^{-2x} + 3$ em relação a $x$ (a derivada da constante $3$ é zero, e pela regra da cadeia $(e^{-2x})' = -2e^{-2x}$): $$y'(x) = -2Ce^{-2x}.$$`,
            r`**Substitua $y$ e $y'$ no lado esquerdo da EDO:** $$y' + 2y = (-2Ce^{-2x}) + 2\left(Ce^{-2x} + 3\right) = -2Ce^{-2x} + 2Ce^{-2x} + 6 = 6.$$ Como o resultado deu $6$ (igual ao lado direito) qualquer que seja $C$, toda a família é solução.`,
            r`**Aplique a condição inicial $y(0) = 5$:** troque $x=0$ e $y=5$ na solução geral: $$5 = Ce^{-2\cdot 0} + 3 = C\cdot 1 + 3 \implies C = 2.$$`,
          ],
          answer: r`$y(x) = 2e^{-2x} + 3$`,
          pitfalls: [
            r`Achar que a constante $C$ sempre coincide com o valor inicial $y(0)$! Aqui $y(0)=5$, mas $C=2$ porque há o $+3$ somado.`,
          ],
          takeaway: r`Só substitua a condição inicial **depois** de encontrar a solução geral completa da EDO.`,
        },
      ],
    },
    {
      id: "separaveis",
      title: "Equações separáveis",
      blocks: [
        {
          type: "text",
          text: r`O método mais direto para EDOs de 1ª ordem funciona quando você consegue isolar $y'$ de um lado e fatorar o outro lado como um **produto** entre uma expressão só com $x$ e uma expressão só com $y$.`,
        },
        {
          type: "formula",
          title: "Forma separável",
          text: r`$$\frac{dy}{dx} = g(x)\,h(y) \quad\Longrightarrow\quad \frac{1}{h(y)}\,dy = g(x)\,dx$$ Aqui $g(x)$ depende apenas da variável independente $x$, e $h(y)$ depende apenas da função $y$ (nos pontos em que $h(y) \ne 0$).`,
        },
        {
          type: "intuition",
          title: "Por que podemos separar dy e dx?",
          text: r`Parece truque de fração, mas é a **regra da cadeia** disfarçada. Ao escrever $\frac{1}{h(y)}y'(x)=g(x)$ e integrar os dois lados em $x$, fica $\int \frac{1}{h(y)}y'(x)\,dx=\int g(x)\,dx$, e o bloco $y'(x)\,dx$ é exatamente $dy$. Separar os diferenciais é só um atalho seguro para lembrar dessa substituição.`,
        },
        {
          type: "compare",
          title: "É separável vs. NÃO é separável",
          left: {
            label: "Separável (fatora em x e y)",
            tone: "good",
            items: [
              r`$y'=xy$: produto de $g(x)=x$ por $h(y)=y$.`,
              r`$y'=\dfrac{x}{y}$: produto de $g(x)=x$ por $h(y)=\dfrac{1}{y}$.`,
              r`$y'=y^2+1$: produto de $g(x)=1$ por $h(y)=y^2+1$ (não ter $x$ continua sendo separável!).`,
            ],
          },
          right: {
            label: "Não separável (x e y misturados)",
            tone: "bad",
            items: [
              r`$y'=x+y$: uma soma não se quebra em $g(x)\cdot h(y)$.`,
              r`$y'=\sen(xy)$: $x$ e $y$ estão presos juntos dentro do seno.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Passo a passo para resolver uma separável",
          steps: [
            r`**Escreva $\frac{dy}{dx}$** e fatore o lado direito como $g(x)\,h(y)$. Aproveite para testar se algum valor constante $y=y_0$ que zera $h(y_0)=0$ também é solução.`,
            r`**Separe as variáveis:** passe tudo que tem $y$ (junto com $dy$) para a esquerda e tudo que tem $x$ (junto com $dx$) para a direita.`,
            r`**Integre os dois lados:** basta colocar **uma única constante $+C$** no lado de $x$ (colocar constantes dos dois lados dá na mesma constante $C=C_2-C_1$).`,
            r`**Isole $y$ e aplique a condição inicial:** use exponencial para tirar $\ln|y|$, escolha o sinal da raiz se houver $y^2$ e verifique o intervalo onde a solução existe.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Separando variáveis com condição inicial",
          open: true,
          statement: r`Resolva $y'=xy$ com $y(0)=1$.`,
          understand: r`Como o lado direito já é um produto $x \cdot y$, a EDO é separável. Vamos passar $y$ para o lado de $dy$, integrar cada lado em sua própria variável, isolar $y$ com a exponencial e, por fim, usar $y(0)=1$ para achar a constante.`,
          steps: [
            r`**Cheque a solução nula e separe as variáveis:** se $y=0$, então $y'=0$ e $xy=0$, logo $y(x)=0$ é solução (mas não atende a $y(0)=1$). Para $y\ne 0$, divida por $y$ e multiplique por $dx$: $$\frac{dy}{y} = x\,dx.$$`,
            r`**Integre os dois lados:** a primitiva de $\frac{1}{y}$ é $\ln|y|$, e a de $x$ é $\frac{x^2}{2}$: $$\ln|y| = \frac{x^2}{2} + C.$$`,
            r`**Isole $y$ usando a exponencial:** aplicando $e^{(\cdot)}$ nos dois lados, $$|y| = e^{\frac{x^2}{2}+C} = e^C \cdot e^{x^2/2}.$$ Chamando $\pm e^C$ de uma única constante $A$ (e permitindo $A=0$ para incluir a solução $y=0$), temos a solução geral: $$y = Ae^{x^2/2}.$$`,
            r`**Aplique $y(0)=1$:** substituindo $x=0$ e $y=1$, $$1 = Ae^0 = A \cdot 1 \implies A = 1.$$`,
          ],
          answer: r`$y=e^{x^2/2}$`,
          pitfalls: [
            r`Escrever $e^{\frac{x^2}{2}+C} = e^{x^2/2} + e^C$: soma no expoente vira **multiplicação** de potências, nunca soma.`,
            r`Esquecer de testar $y=0$ antes de dividir por $y$ — se a condição inicial fosse $y(0)=0$, essa seria justamente a resposta.`,
          ],
          takeaway: r`Sempre que aparecer $\ln|y| = f(x) + C$, o isolamento padrão dá $y = Ae^{f(x)}$, com a constante $A$ **multiplicando** a exponencial.`,
        },
        {
          type: "warning",
          text: r`Fique atento ao **domínio de validade**: quando a solução tem denominador (como $y=\dfrac{1}{1-x}$, vinda de $y'=y^2$ com $y(0)=1$), ela explode em $x=1$. A solução só vale no intervalo contínuo que contém o ponto inicial — nesse caso, $x<1$.`,
        },
        {
          type: "checkpoint",
          question: r`Ao resolver uma equação separável, você obteve $\ln|y| = 3x + C$. Qual é a forma correta de isolar $y$ (chamando de $A$ a nova constante)?`,
          options: [
            {
              label: r`$y = e^{3x} + A$`,
              feedback: r`Armadilha clássica! Pela regra de potências, $e^{3x+C} = e^C \cdot e^{3x}$: a constante passa **multiplicando**, não somando.`,
            },
            {
              label: r`$y = Ae^{3x}$`,
              correct: true,
              feedback: r`Isso mesmo! Aplicando a exponencial nos dois lados, $|y| = e^C e^{3x}$, e absorvendo $\pm e^C$ na constante $A$ fica $y = Ae^{3x}$.`,
            },
            {
              label: r`$y = 3xe^C$`,
              feedback: r`A exponencial se aplica ao lado direito inteiro: $e^{\ln|y|} = e^{3x+C}$, então $3x$ continua no expoente.`,
            },
          ],
        },
      ],
    },
    {
      id: "lineares",
      title: "Lineares de 1ª ordem",
      blocks: [
        {
          type: "text",
          text: r`Equações como $y' + y = e^x$ não dão para separar por causa da soma, mas são **lineares de 1ª ordem**: $y$ e $y'$ aparecem apenas na potência $1$ (sem $y^2$, $\sqrt{y}$ ou $\sen y$), multiplicados no máximo por funções de $x$.`,
        },
        {
          type: "formula",
          title: "Forma padrão da EDO linear de 1ª ordem",
          text: r`$$y' + p(x)\,y = q(x)$$ Antes de ler $p(x)$ e $q(x)$, o coeficiente multiplicando $y'$ **precisa ser $1$**. Aqui $p(x)$ é a função que multiplica $y$, e $q(x)$ é o termo que depende só de $x$.`,
        },
        {
          type: "intuition",
          title: "De onde surge o fator integrante?",
          text: r`Não dá para integrar $y' + p(x)y$ direto porque não sabemos $y(x)$. A sacada é multiplicar toda a equação por uma função esperta $\mu(x)$ para que o lado esquerdo $\mu y' + \mu p(x) y$ fique exatamente igual à derivada de um produto, $(\mu y)' = \mu y' + \mu' y$. Comparando os dois termos de $y$, queremos $\mu' = \mu\,p(x)$ — e resolver essa separável dá $\mu(x) = e^{\int p(x)\,dx}$.`,
        },
        {
          type: "formula",
          title: "Fator integrante",
          text: r`Para $y'+p(x)\,y=q(x)$, calcule $\mu(x)=e^{\int p(x)\,dx}$ (não precisa de $+C$ aqui) e multiplique tudo por $\mu(x)$. O lado esquerdo vira $(\mu y)'$, e basta integrar: $$\mu(x)\,y=\int\mu(x)\,q(x)\,dx+C$$`,
        },
        {
          type: "recipe",
          title: "Passo a passo para resolver sem errar o sinal",
          steps: [
            r`**Deixe $y'$ sozinho (forma padrão):** se houver algo multiplicando $y'$ (como $xy' + 2y = x^2$), **divida a equação inteira** por esse termo antes de começar.`,
            r`**Identifique $p(x)$ com o sinal:** em $y' - 2y = 4$, por exemplo, $p(x) = -2$ (nunca esqueça o menos).`,
            r`**Calcule $\mu(x) = e^{\int p(x)\,dx}$:** se surgir $\ln x$, simplifique com $e^{k\ln x} = x^k$ (para $x>0$).`,
            r`**Multiplique a forma padrão por $\mu(x)$:** a esquerda colapsa em $(\mu y)'$ — confira derivando $(\mu y)'$ mentalmente para garantir que não errou nenhum sinal.`,
            r`**Integre os dois lados e isole $y$:** coloque o $+C$ na integral da direita e, ao isolar $y$, **divida a constante $C$ por $\mu(x)$ também**.`,
          ],
        },
        {
          type: "warning",
          text: r`Os três deslizes mais comuns nesse método são: **(1)** esquecer de dividir pelo coeficiente de $y'$ antes de ler $p(x)$; **(2)** esquecer de multiplicar $q(x)$ por $\mu(x)$ do lado direito; e **(3)** somar $+C$ só depois de isolar $y$, deixando de dividir $C$ por $\mu(x)$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Linear de 1ª ordem com fator integrante",
          open: true,
          statement: r`Resolva $y'+y=e^x$.`,
          understand: r`A equação já está na forma padrão $y' + p(x)y = q(x)$ com coeficiente $1$ na frente de $y'$. Basta ler $p(x)$ e $q(x)$, achar o fator integrante $\mu(x)$ e colapsar o lado esquerdo em $(\mu y)'$.`,
          steps: [
            r`**Identifique $p(x)$ e $q(x)$:** comparando $y' + 1\cdot y = e^x$ com $y' + p(x)y = q(x)$, temos $p(x) = 1$ e $q(x) = e^x$.`,
            r`**Calcule o fator integrante:** $$\mu(x) = e^{\int 1\,dx} = e^x.$$`,
            r`**Multiplique toda a equação por $\mu(x)=e^x$:** $$e^x y' + e^x y = e^x \cdot e^x = e^{2x}.$$ Pela regra do produto, o lado esquerdo é exatamente $(e^x y)'$: $$(e^x y)' = e^{2x}.$$`,
            r`**Integre os dois lados em $x$:** $$e^x y = \int e^{2x}\,dx = \frac{e^{2x}}{2} + C.$$`,
            r`**Divida tudo por $e^x$ para isolar $y$:** $$y = \frac{e^{2x}}{2e^x} + \frac{C}{e^x} = \frac{e^x}{2} + Ce^{-x}.$$`,
          ],
          answer: r`$y=\dfrac{e^x}{2}+Ce^{-x}$`,
          pitfalls: [
            r`Escrever $y = \dfrac{e^x}{2} + C$ no fim! Sem dividir $C$ por $e^x$, você perde a parte homogênea $Ce^{-x}$ que zera $y'+y$.`,
          ],
          takeaway: r`Sempre confira se $( \mu y )'$ realmente expande para $\mu y' + \mu p(x) y$ antes de integrar.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Quando há algo multiplicando y'",
          open: false,
          statement: r`Resolva $xy' - y = x^2$ para $x > 0$.`,
          understand: r`Como $y'$ está multiplicado por $x$, a equação ainda não está na forma padrão. Primeiro dividimos tudo por $x$ (válido pois $x>0$) para só então encontrar $p(x)$ e $\mu(x)$.`,
          steps: [
            r`**Coloque na forma padrão dividindo por $x$:** $$y' - \frac{1}{x}y = x.$$ Agora lemos $p(x) = -\dfrac{1}{x}$ e $q(x) = x$.`,
            r`**Calcule o fator integrante** (como $x>0$, $|x|=x$): $$\mu(x) = e^{\int -\frac{1}{x}\,dx} = e^{-\ln x} = e^{\ln(x^{-1})} = \frac{1}{x}.$$`,
            r`**Multiplique a forma padrão por $\dfrac{1}{x}$:** $$\frac{1}{x}y' - \frac{1}{x^2}y = \frac{1}{x}\cdot x \implies \left(\frac{y}{x}\right)' = 1.$$`,
            r`**Integre e isole $y$:** $$\frac{y}{x} = \int 1\,dx = x + C \implies y = x^2 + Cx.$$`,
          ],
          answer: r`$y = x^2 + Cx$`,
          takeaway: r`Dividir pelo coeficiente de $y'$ é o primeiro passo obrigatório; sem isso o fator integrante sai errado.`,
        },
      ],
    },
    {
      id: "segunda-ordem",
      title: "2ª ordem com coeficientes constantes",
      blocks: [
        {
          type: "text",
          text: r`Nas EDOs lineares de 2ª ordem com coeficientes constantes, temos $ay'' + by' + cy = f(x)$, onde $a, b, c$ são números fixos ($a \ne 0$). Esse modelo descreve sistemas massa-mola, pêndulos e circuitos RLC. Começamos sempre pelo caso **homogêneo** ($f(x)=0$), cuja solução geral carrega **duas constantes** $C_1$ e $C_2$ — por isso um PVI de 2ª ordem exige duas condições, normalmente $y(x_0)$ e $y'(x_0)$.`,
        },
        {
          type: "intuition",
          title: "Por que testar y = e^{rx} funciona?",
          text: r`Para que $ay''+by'+cy$ consiga se anular para todo $x$, queremos uma função cujas derivadas tenham a mesma estrutura que ela própria. A exponencial $y = e^{rx}$ faz exatamente isso: $y' = re^{rx}$ e $y'' = r^2 e^{rx}$. Substituindo na equação homogênea e colocando $e^{rx}$ em evidência, vem $$e^{rx}(ar^2 + br + c) = 0.$$ Como $e^{rx}$ nunca vale zero, basta resolver a equação do 2º grau $ar^2+br+c=0$!`,
        },
        {
          type: "formula",
          title: "Equação característica e os 3 formatos de solução",
          text: r`Para $ay''+by'+cy=0$, resolva a **equação característica** $ar^2+br+c=0$ (com $\Delta = b^2-4ac$):
$$\begin{array}{c|c|c}
\text{Discriminante} & \text{Raízes} & \text{Solução geral } y_h(x)\\\hline
\Delta > 0 & r_1 \ne r_2 \text{ reais} & C_1 e^{r_1 x} + C_2 e^{r_2 x}\\[6pt]
\Delta = 0 & r \text{ real dupla} & (C_1 + C_2 x)e^{rx}\\[6pt]
\Delta < 0 & \alpha \pm \beta i \text{ complexas} & e^{\alpha x}\big(C_1\cos(\beta x) + C_2\sen(\beta x)\big)
\end{array}$$`,
        },
        {
          type: "list",
          items: [
            r`**Raiz dupla ($\Delta=0$):** o fator $x$ em $C_2 x e^{rx}$ impede que as duas parcelas se juntem numa constante só, garantindo duas soluções independentes.`,
            r`**Raízes complexas ($\Delta<0$):** a parte real $\alpha$ entra no expoente $e^{\alpha x}$ (controlando o amortecimento ou crescimento) e a parte imaginária $\beta > 0$ define a frequência de $\cos(\beta x)$ e $\sen(\beta x)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Homogênea com raízes reais distintas",
          open: true,
          statement: r`Resolva $y''-5y'+6y=0$.`,
          understand: r`É uma EDO linear homogênea de 2ª ordem com coeficientes constantes ($a=1$, $b=-5$, $c=6$). Trocamos $y'' \to r^2$, $y' \to r$ e $y \to 1$ para achar as raízes da equação característica e escolher o caso certo da tabela.`,
          steps: [
            r`**Monte a equação característica:** $$r^2 - 5r + 6 = 0.$$`,
            r`**Calcule as raízes** (por Bhaskara ou soma e produto: soma $5$, produto $6$): $$(r-2)(r-3) = 0 \implies r_1 = 2 \quad\text{e}\quad r_2 = 3.$$`,
            r`**Monte a solução geral** usando o caso de duas raízes reais distintas: $$y = C_1 e^{2x} + C_2 e^{3x}.$$`,
          ],
          answer: r`$y=C_1e^{2x}+C_2e^{3x}$`,
          pitfalls: [
            r`Trocar o sinal das raízes ao fatorar: $(r-2)(r-3)=0$ dá $r=2$ e $r=3$ (não $-2$ e $-3$).`,
          ],
          takeaway: r`Se houver PVI com $y(0)$ e $y'(0)$, ache primeiro a fórmula geral com $C_1$ e $C_2$, derive para achar $y'(x)$ e só depois resolva o sistema para descobrir $C_1$ e $C_2$.`,
        },
        {
          type: "checkpoint",
          question: r`Na EDO $y'' + 6y' + 9y = 0$, a equação característica $(r+3)^2 = 0$ possui raiz dupla $r = -3$. Qual é a solução geral?`,
          options: [
            {
              label: r`$y = C_1 e^{-3x} + C_2 e^{-3x}$`,
              feedback: r`Cuidado: as duas parcelas são iguais e viram $(C_1+C_2)e^{-3x}$, deixando apenas uma constante arbitrária. Na raiz dupla precisamos multiplicar a segunda parcela por $x$.`,
            },
            {
              label: r`$y = (C_1 + C_2 x)e^{-3x}$`,
              correct: true,
              feedback: r`Perfeito! Como $\Delta=0$ gera uma raiz real dupla $r=-3$, a segunda solução ganha um fator $x$.`,
            },
            {
              label: r`$y = e^{-3x}(C_1\cos 3x + C_2\sen 3x)$`,
              feedback: r`Seno e cosseno só aparecem quando $\Delta < 0$ (raízes complexas $\alpha \pm \beta i$). Aqui $\Delta = 36 - 36 = 0$.`,
            },
          ],
        },
        {
          type: "formula",
          title: "Quando o lado direito não é zero (coeficientes a determinar)",
          text: r`Para $ay'' + by' + cy = f(x)$ com $f(x) \ne 0$, a solução geral é a soma: $$y(x) = y_h(x) + y_p(x)$$ Primeiro você resolve a homogênea ($f(x)=0$) para achar $y_h(x)$, e depois descobre **uma solução particular** $y_p(x)$ testando um palpite com coeficientes desconhecidos no formato de $f(x)$:`,
        },
        {
          type: "list",
          items: [
            r`**Polinômio de grau $n$** (ex.: $4x$ ou $x^2+1$): chute um polinômio **completo** de grau $n$, como $y_p = Ax+B$ ou $Ax^2+Bx+C$.`,
            r`**Exponencial $ke^{mx}$:** chute $y_p = Ae^{mx}$.`,
            r`**Seno ou cosseno** ($\cos\omega x$ ou $\sen\omega x$): chute **sempre a dupla** $y_p = A\cos(\omega x) + B\sen(\omega x)$, mesmo que só apareça um deles na EDO.`,
          ],
        },
        {
          type: "warning",
          text: r`**Cuidado com a ressonância:** se o seu palpite de $y_p$ já estiver contido em $y_h$ (por exemplo, chutar $Ae^{2x}$ quando $e^{2x}$ já é solução da homogênea), substituí-lo na EDO vai zerar o lado esquerdo! Nesse caso, **multiplique o palpite por $x$** (ou por $x^2$, se mesmo assim ainda fizer parte de $y_h$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Equação não homogênea",
          open: true,
          statement: r`Ache a solução geral de $y'' - 3y' + 2y = 4x$.`,
          understand: r`Como o lado direito é $4x \ne 0$, precisamos de $y = y_h + y_p$. Primeiro resolvemos a homogênea $y''-3y'+2y=0$; depois testamos um polinômio completo de 1º grau $y_p = Ax+B$ para reproduzir $4x$.`,
          steps: [
            r`**Resolva a homogênea associada:** $r^2 - 3r + 2 = (r-1)(r-2) = 0$ dá $r=1$ e $r=2$, logo $$y_h = C_1 e^x + C_2 e^{2x}.$$`,
            r`**Monte o palpite da particular:** como $4x$ tem grau $1$, chutamos $y_p = Ax + B$. (Nenhum termo de $Ax+B$ aparece em $y_h$, então não precisamos multiplicar por $x$.)`,
            r`**Derive $y_p$ e substitua na EDO:** temos $y_p' = A$ e $y_p'' = 0$. Substituindo em $y'' - 3y' + 2y = 4x$: $$0 - 3A + 2(Ax + B) = 4x \implies (2A)x + (2B - 3A) = 4x + 0.$$`,
            r`**Iguale os coeficientes dos dois lados:** comparando o coeficiente de $x$ e o termo constante, $$\begin{cases}2A = 4 \implies A = 2,\\ 2B - 3A = 0 \implies 2B - 6 = 0 \implies B = 3.\end{cases}$$ Logo, $y_p = 2x + 3$.`,
            r`**Junte tudo em $y = y_h + y_p$:** somamos a homogênea geral com a particular encontrada.`,
          ],
          answer: r`$y = C_1 e^x + C_2 e^{2x} + 2x + 3$`,
          pitfalls: [
            r`Chutar apenas $y_p = Ax$ esquecendo o $+B$: mesmo sem constante no lado direito, a derivada $y_p' = A$ gera um termo constante que só fecha a conta com $B$.`,
          ],
          takeaway: r`Em um PVI não homogêneo, sempre some $y_h + y_p$ **antes** de usar as condições iniciais para achar $C_1$ e $C_2$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $y'=3y$ com $y(0)=2$.`,
        hint: r`É crescimento exponencial.`,
        steps: [r`$y=Ce^{3x}$, e $y(0)=C=2$.`],
        answer: r`$y=2e^{3x}$`,
      },
      {
        statement: r`Resolva $y'=x^2$ com $y(0)=1$.`,
        hint: r`Basta integrar.`,
        steps: [r`$y=\dfrac{x^3}3+C$, e $y(0)=C=1$.`],
        answer: r`$y=\dfrac{x^3}{3}+1$`,
      },
      {
        statement: r`Verifique que $y=e^{2x}$ é solução de $y''-4y=0$.`,
        hint: r`Derive duas vezes e substitua.`,
        steps: [r`$y''=4e^{2x}$, e $4e^{2x}-4e^{2x}=0$.`],
        answer: r`É solução`,
      },
      {
        statement: r`Ache a solução geral de $y''+y=0$.`,
        hint: r`Equação característica $r^2+1=0$.`,
        steps: [r`$r=\pm i$: $\alpha=0$ e $\beta=1$.`],
        answer: r`$y=C_1\cos x+C_2\sen x$`,
      },
    ],
    [
      {
        statement: r`Resolva $y'=\dfrac{x}{y}$ com $y(0)=3$.`,
        hint: r`Separe: $y\,dy=x\,dx$.`,
        steps: [
          r`$\dfrac{y^2}2=\dfrac{x^2}2+C$, ou seja, $y^2=x^2+K$.`,
          r`$y(0)=3$ dá $K=9$, e o sinal positivo da raiz.`,
        ],
        answer: r`$y=\sqrt{x^2+9}$`,
      },
      {
        statement: r`Resolva $y'-2y=4$ com $y(0)=1$.`,
        hint: r`Fator integrante $e^{-2x}$.`,
        steps: [
          r`$(e^{-2x}y)'=4e^{-2x}$, logo $e^{-2x}y=-2e^{-2x}+C$ e $y=-2+Ce^{2x}$.`,
          r`$y(0)=-2+C=1$ dá $C=3$.`,
        ],
        answer: r`$y=3e^{2x}-2$`,
      },
      {
        statement: r`Ache a solução geral de $y''+2y'-3y=0$.`,
        hint: r`$r^2+2r-3=0$.`,
        steps: [r`$(r+3)(r-1)=0$.`],
        answer: r`$y=C_1e^{x}+C_2e^{-3x}$`,
      },
    ],
    [
      {
        statement: r`Resolva $y'=y^2$ com $y(0)=1$ e diga até onde a solução existe.`,
        hint: r`Separe: $y^{-2}dy=dx$.`,
        steps: [
          r`$-\dfrac1y=x+C$, e $y(0)=1$ dá $C=-1$.`,
          r`$y=\dfrac1{1-x}$, que explode em $x=1$.`,
        ],
        answer: r`$y=\dfrac{1}{1-x}$, para $x<1$`,
      },
      {
        statement: r`Resolva $y''+4y'+4y=0$ com $y(0)=1$ e $y'(0)=0$.`,
        hint: r`A raiz é dupla.`,
        steps: [
          r`$(r+2)^2=0$: $y=(C_1+C_2x)e^{-2x}$.`,
          r`$y(0)=C_1=1$. $y'=(C_2-2C_1-2C_2x)e^{-2x}$, então $y'(0)=C_2-2=0$.`,
        ],
        answer: r`$y=(1+2x)e^{-2x}$`,
      },
      {
        statement: r`Um café a $90\,^\circ$C esfria numa sala a $20\,^\circ$C seguindo $T'=-k(T-20)$. Depois de $10$ min ele está a $55\,^\circ$C. Qual é a temperatura aos $20$ min?`,
        hint: r`A diferença $T-20$ cai exponencialmente.`,
        steps: [
          r`$T=20+70e^{-kt}$. Em $t=10$: $70e^{-10k}=35$, logo $e^{-10k}=\frac12$.`,
          r`Em $t=20$: $70\left(e^{-10k}\right)^2=70\cdot\frac14=17{,}5$.`,
        ],
        answer: r`$37{,}5\,^\circ$C`,
      },
    ],
    [
      {
        statement: r`Ache a solução geral de $y''+y=x$.`,
        hint: r`Tente uma particular da forma $y_p=Ax+B$.`,
        steps: [
          r`$y_p''=0$, então $Ax+B=x$: $A=1$ e $B=0$.`,
          r`Some com a homogênea, $C_1\cos x+C_2\sen x$.`,
        ],
        answer: r`$y=C_1\cos x+C_2\sen x+x$`,
      },
      {
        statement: r`Ache a solução geral de $y''-2y'+5y=0$.`,
        hint: r`As raízes são complexas.`,
        steps: [r`$r=\dfrac{2\pm\sqrt{4-20}}{2}=1\pm2i$.`],
        answer: r`$y=e^{x}(C_1\cos 2x+C_2\sen 2x)$`,
      },
      {
        statement: r`Resolva $xy'+2y=x^2$ com $y(1)=1$, para $x>0$.`,
        hint: r`Divida por $x$ e use o fator integrante $x^2$.`,
        steps: [
          r`$y'+\dfrac2xy=x$. $\mu=e^{2\ln x}=x^2$: $(x^2y)'=x^3$.`,
          r`$x^2y=\dfrac{x^4}4+C$, e $y(1)=\frac14+C=1$ dá $C=\frac34$.`,
        ],
        answer: r`$y=\dfrac{x^2}{4}+\dfrac{3}{4x^2}$`,
      },
    ],
  ],
  moreTopics: [],
};
