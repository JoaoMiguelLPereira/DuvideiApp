import type { Lesson } from "../types";

const r = String.raw;

/** Aproximação de Funções (linearização, diferencial e Newton), do Cálculo I do CEFET/MG. */
export const aproximacaoDeFuncoes: Lesson = {
  slug: "aproximacao-de-funcoes",
  title: "Aproximação de Funções",
  summary:
    "Linearização pela reta tangente, diferencial, propagação de erros e o método de Newton para achar raízes.",
  goals: [
    "aproximar valores de funções pela reta tangente",
    "estimar erros com a diferencial",
    "achar raízes com o método de Newton",
  ],
  sections: [
    {
      id: "por-que-aproximar",
      title: "Por que trocar uma curva por uma reta?",
      blocks: [
        {
          type: "text",
          text: r`Nem toda conta que aparece no Cálculo dá para fazer na mão de forma exata. Tente calcular $\sqrt{4{,}1}$ sem calculadora, estimar quanto o erro numa medida de raio bagunça o volume de uma esfera, ou resolver $x^3 - x - 1 = 0$ usando apenas álgebra do ensino médio: não há fórmula simples. A boa notícia é que **perto de um ponto onde a função é derivável, toda curva se comporta quase como uma reta**.`,
        },
        {
          type: "intuition",
          title: "O truque do zoom no gráfico",
          text: r`Imagine dar um zoom bem grande em qualquer curva suave — como o gráfico de $\sqrt{x}$ perto de $x = 4$, ou o próprio horizonte da Terra visto do chão. Quanto mais você se aproxima do ponto, menos a curva se curva, até ficar praticamente colada na sua **reta tangente**. Trocar uma função complicada por uma reta é a chave de todas as aproximações desta aula.`,
        },
        {
          type: "recipe",
          title: "As três ferramentas que você vai dominar hoje",
          steps: [
            r`**Linearização ($L(x)$):** usa a reta tangente em um ponto fácil $a$ para estimar o valor de $f(x)$ em um ponto vizinho chato de calcular.`,
            r`**Diferencial ($dy$):** usa a inclinação da tangente para estimar o quanto $y$ varia (ou erra) quando $x$ sofre um pequeno desvio $dx$.`,
            r`**Método de Newton ($x_{n+1}$):** escorrega pela reta tangente até o eixo $x$ para achar raízes de equações que a álgebra não resolve.`,
          ],
        },
      ],
    },
    {
      id: "linearizacao",
      title: "Linearização pela reta tangente",
      blocks: [
        {
          type: "text",
          text: r`Se uma função $f$ é derivável em $x = a$, sabemos exatamente a equação da sua reta tangente nesse ponto: ela passa por $(a, f(a))$ e tem coeficiente angular $f'(a)$. Como a curva quase coincide com essa tangente numa vizinhança de $a$, batizamos essa reta de **linearização** $L(x)$ e a usamos no lugar de $f(x)$.`,
        },
        {
          type: "formula",
          title: "Linearização de f em torno de a",
          text: r`$$f(x) \approx L(x) = f(a) + f'(a)(x - a)$$ Cada pedaço tem um papel claro: $a$ é um **ponto de apoio** bem perto de $x$ onde você sabe fazer a conta exata; $f(a)$ é o ponto de partida; $f'(a)$ é a taxa com que a função sobe ou desce ali; e $(x - a)$ é o pequeno passo dado a partir de $a$.`,
        },
        {
          type: "recipe",
          title: "Como aproximar um valor sem calculadora",
          steps: [
            r`**Identifique a função $f(x)$:** olhe para a expressão numérica e enxergue a função por trás dela (ex.: para $\sqrt{4{,}1}$, a função é $f(x) = \sqrt{x}$).`,
            r`**Escolha um ponto de apoio $a$:** pegue o número mais próximo de $x$ em que $f(a)$ e $f'(a)$ sejam fáceis de calcular de cabeça.`,
            r`**Monte a reta $L(x)$:** derive $f(x)$, calcule os números $f(a)$ e $f'(a)$ e escreva $L(x) = f(a) + f'(a)(x - a)$.`,
            r`**Substitua o $x$ pedido:** só no final troque $x$ pelo valor desejado e faça a conta aritmética simples.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Aproximando raiz quadrada pela tangente",
          open: true,
          statement: r`Use a linearização para aproximar $\sqrt{4{,}1}$.`,
          understand: r`Queremos estimar $\sqrt{4{,}1}$ sem calculadora. A função é $f(x) = \sqrt{x}$, e o número mais próximo de $4{,}1$ com raiz quadrada exata é $a = 4$.`,
          steps: [
            r`**Calcule o ponto de partida $f(4)$:** $$f(4) = \sqrt{4} = 2.$$`,
            r`**Derive $f(x)$ e ache a inclinação em $a = 4$:** como $f(x) = x^{1/2}$, temos $f'(x) = \dfrac{1}{2\sqrt{x}}$. Logo, $$f'(4) = \frac{1}{2\sqrt{4}} = \frac{1}{4} = 0{,}25.$$`,
            r`**Monte a linearização em torno de $a = 4$:** $$L(x) = f(4) + f'(4)(x - 4) = 2 + \frac{1}{4}(x - 4).$$`,
            r`**Substitua $x = 4{,}1$:** o deslocamento é $x - a = 4{,}1 - 4 = 0{,}1$. Então $$L(4{,}1) = 2 + \frac{1}{4}\cdot 0{,}1 = 2 + 0{,}025 = 2{,}025.$$`,
          ],
          answer: r`$\sqrt{4{,}1} \approx 2{,}025$ (o valor exato é $2{,}02485\ldots$ — erro menor que $0{,}0002$!)`,
          pitfalls: [
            r`Substituir $x$ dentro de $f'(x)$ em vez de calcular $f'(a)$: a inclinação da reta tangente é fixa e vale $f'(4)$, nunca $f'(4{,}1)$.`,
            r`Esquecer de subtrair $a$ e multiplicar $f'(4)$ por $4{,}1$ em vez de $4{,}1 - 4 = 0{,}1$.`,
          ],
          takeaway: r`A reta tangente diz: "a partir de $2$, cada passo de $1$ unidade em $x$ soma cerca de $0{,}25$ em $y$". Como andamos só $0{,}1$, somamos $0{,}025$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curva raiz de x e sua reta tangente em x igual a 4, quase coincidentes perto desse ponto.",
            caption: r`$\sqrt{x}$ e a tangente $L(x)=2+\frac{x-4}{4}$: perto de $x=4$ as duas quase coincidem.`,
            x: [0, 9],
            y: [0, 4],
            curves: [
              { f: (x) => Math.sqrt(x), label: "√x", color: 1 },
              { f: (x) => 2 + (x - 4) / 4, label: "L(x)", color: 2, dashed: true },
            ],
          },
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Quando x é menor que a",
          open: false,
          statement: r`Aproxime $(1{,}98)^4$ usando linearização.`,
          understand: r`A conta envolve elevar um número perto de $2$ à quarta potência. Então tomamos $f(x) = x^4$ e ponto de apoio $a = 2$. Repare que aqui $x = 1{,}98$ está **à esquerda** de $a = 2$, então $(x - a)$ será negativo.`,
          steps: [
            r`**Ponto de partida e derivada:** $f(2) = 2^4 = 16$, e como $f'(x) = 4x^3$, temos $f'(2) = 4 \cdot 2^3 = 32$.`,
            r`**Monte $L(x)$ e substitua $x = 1{,}98$:** $$L(1{,}98) = 16 + 32(1{,}98 - 2) = 16 + 32(-0{,}02) = 16 - 0{,}64 = 15{,}36.$$`,
          ],
          answer: r`$(1{,}98)^4 \approx 15{,}36$ (o valor exato é $15{,}3695\ldots$)`,
          takeaway: r`Mantenha sempre a ordem $(x - a)$: quando $x < a$, esse fator é negativo e a aproximação diminui em relação a $f(a)$, como tem que ser.`,
        },
        {
          type: "compare",
          title: "Quando a linearização acerta em cheio vs. Quando falha",
          left: {
            label: "Funciona muito bem",
            tone: "good",
            items: [
              r`$x$ está bem próximo do ponto de apoio $a$ ($|x - a|$ pequeno).`,
              r`A função é suave e pouco curvada perto de $a$ ($|f''(a)|$ pequeno).`,
              r`Você escolheu $a$ com $f(a)$ e $f'(a)$ exatos.`,
            ],
          },
          right: {
            label: "Perde precisão ou falha",
            tone: "bad",
            items: [
              r`Você se afasta demais de $a$ (a curva já descolou da tangente).`,
              r`A curva dobra muito rápido perto de $a$ (ex.: $1/x$ perto de $0$).`,
              r`A função tem bico ou não é derivável em $a$ (ex.: $|x|$ em $a = 0$).`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Para aproximar $\sqrt{15{,}8}$ por linearização, qual é a melhor escolha para o ponto de apoio $a$ e o fator $(x - a)$?`,
          options: [
            {
              label: r`$a = 9$ e $x - a = 6{,}8$`,
              feedback: r`Embora $9$ tenha raiz exata, $6{,}8$ é um passo gigante até $15{,}8$. O número com raiz exata mais próximo é $16$.`,
            },
            {
              label: r`$a = 16$ e $x - a = -0{,}2$`,
              correct: true,
              feedback: r`Exato! $16$ é o quadrado perfeito mais próximo de $15{,}8$, e o deslocamento é $x - a = 15{,}8 - 16 = -0{,}2$ (negativo porque $15{,}8 < 16$).`,
            },
            {
              label: r`$a = 16$ e $x - a = +0{,}2$`,
              feedback: r`O apoio $a = 16$ está certo, mas cuidado com a ordem: $x - a = 15{,}8 - 16 = -0{,}2$. Com $+0{,}2$ você estaria estimando $\sqrt{16{,}2}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "diferencial",
      title: "Diferencial e erros",
      blocks: [
        {
          type: "text",
          text: r`Na linearização, o foco era achar o novo valor $f(x)$. Agora vamos mudar ligeiramente a pergunta: se você já está em um ponto $x$ e varia a entrada por um pedacinho $dx$ (por exemplo, um erro de medição na régua ou no paquímetro), **de quanto varia a saída $y = f(x)$**?`,
        },
        {
          type: "intuition",
          title: "Variação real (Δy) vs. Variação na tangente (dy)",
          text: r`Subtraindo $f(a)$ dos dois lados de $f(x) \approx f(a) + f'(a)(x - a)$ e chamando $x - a$ de $dx$, aparece $\Delta y = f(x) - f(a) \approx f'(a)\,dx$. Ou seja: enquanto $\Delta y$ mede quanto a **curva** subiu de verdade ao andar $dx$, a **diferencial $dy$** mede quanto a **reta tangente** subiu no mesmo intervalo.`,
        },
        {
          type: "formula",
          title: "Diferencial, erro absoluto e erro relativo",
          text: r`$$dy = f'(x)\,dx \qquad \Delta y \approx dy$$ Quando uma medida $x$ tem erro (ou variação) $dx$:
- **$dy$** estima o **erro absoluto** (ou variação $\Delta y$) na grandeza $y$, na mesma unidade de $y$;
- **$\dfrac{dy}{y}$** é o **erro relativo** (e $\dfrac{dy}{y}\cdot 100\%$ é o **erro percentual**).`,
        },
        {
          type: "compare",
          title: "Não confunda Δy com dy",
          left: {
            label: "Δy (variação exata)",
            tone: "neutral",
            items: [
              r`Medida na própria curva: $\Delta y = f(x + dx) - f(x)$.`,
              r`Exige calcular $f(x + dx)$ de verdade, o que pode dar trabalho.`,
              r`Dá o valor exato da mudança.`,
            ],
          },
          right: {
            label: "dy (diferencial)",
            tone: "good",
            items: [
              r`Medida na reta tangente: $dy = f'(x)\,dx$.`,
              r`É uma multiplicação direta pela derivada — rápida e fácil.`,
              r`Aproxima $\Delta y$ muito bem quando $dx$ é pequeno.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Propagação de erro no volume de um cubo",
          open: true,
          statement: r`A aresta de um cubo foi medida como $\ell = 5\text{ cm}$, com erro máximo de medição de $\pm 0{,}02\text{ cm}$. Use a diferencial para estimar o erro máximo no cálculo do volume e o erro percentual.`,
          understand: r`O volume depende da aresta por $V(\ell) = \ell^3$. O erro na medida da aresta é $|d\ell| \le 0{,}02\text{ cm}$, e queremos estimar $|dV|$ (erro absoluto no volume) e $|dV|/V$ (erro relativo).`,
          steps: [
            r`**Escreva a diferencial do volume:** derivando $V = \ell^3$ em relação a $\ell$, obtemos $V'(\ell) = 3\ell^2$, logo $$dV = 3\ell^2\,d\ell.$$`,
            r`**Substitua $\ell = 5$ e $|d\ell| = 0{,}02$ para achar o erro absoluto:** $$|dV| = 3 \cdot 5^2 \cdot 0{,}02 = 75 \cdot 0{,}02 = 1{,}5\text{ cm}^3.$$`,
            r`**Calcule o erro relativo:** dividindo $dV$ por $V = \ell^3$ (que vale $5^3 = 125\text{ cm}^3$), temos $$\frac{dV}{V} = \frac{3\ell^2\,d\ell}{\ell^3} = 3\,\frac{d\ell}{\ell} = 3 \cdot \frac{0{,}02}{5} = 3 \cdot 0{,}004 = 0{,}012.$$ (Ou direto: $\frac{1{,}5}{125} = 0{,}012$.)`,
            r`**Passe para porcentagem:** $0{,}012 \cdot 100\% = 1{,}2\%$.`,
          ],
          answer: r`Erro absoluto estimado de $\pm 1{,}5\text{ cm}^3$, ou erro relativo de $1{,}2\%$`,
          takeaway: r`Repare na regra de ouro para potências $y = c\,x^k$: o erro relativo sempre multiplica pelo expoente, $\dfrac{dy}{y} = k\,\dfrac{dx}{x}$. No cubo ($k = 3$), um erro de $0{,}4\%$ no lado vira $3 \cdot 0{,}4\% = 1{,}2\%$ no volume.`,
        },
        {
          type: "warning",
          text: r`A aproximação $\Delta y \approx dy$ só é confiável para $dx$ **pequeno**. Quanto mais curva a função (maior $|f''|$), mais rápido a tangente se afasta do gráfico: o erro entre $\Delta y$ e $dy$ é da ordem de $\dfrac{f''(a)}{2}(x - a)^2$, que é exatamente o termo de segunda ordem do polinômio de Taylor.`,
        },
        {
          type: "checkpoint",
          question: r`A área de um disco circular é $A = \pi r^2$. Se você mede o raio $r$ com um erro de $2\%$, qual é o erro percentual aproximado na área $A$?`,
          options: [
            {
              label: r`$2\%$`,
              feedback: r`Seria $2\%$ se $A$ dependesse linearmente de $r$. Como $r$ está ao quadrado, um erro no raio aparece multiplicado por $2$ na área.`,
            },
            {
              label: r`$4\%$`,
              correct: true,
              feedback: r`Isso mesmo! Como $dA = 2\pi r\,dr$, temos $\dfrac{dA}{A} = \dfrac{2\pi r\,dr}{\pi r^2} = 2\,\dfrac{dr}{r} = 2 \cdot 2\% = 4\%$.`,
            },
            {
              label: r`$2\pi\%$`,
              feedback: r`Constantes multiplicativas somem no erro relativo: o $\pi$ aparece em $dA$ e em $A$, então ele corta na razão $dA/A$.`,
            },
          ],
        },
      ],
    },
    {
      id: "newton",
      title: "Método de Newton",
      blocks: [
        {
          type: "text",
          text: r`Equações simples como $x^2 - 2 = 0$ têm resposta na ponta do lápis, mas e quando aparece $x^3 - x - 1 = 0$ ou $\cos x = x$? Não existe uma "fórmula de Bhaskara" prática para resolver qualquer equação. O **Método de Newton** (ou Newton-Raphson) resolve isso de forma numérica: em vez de achar a raiz da curva de uma vez, ele acha a raiz da **reta tangente** e usa esse ponto como um chute bem melhor para o próximo passo.`,
        },
        {
          type: "intuition",
          title: "Escorregando pela tangente até o eixo x",
          text: r`Comece com um palpite $x_n$ razoável. No ponto $(x_n, f(x_n))$, trace a reta tangente: $y - f(x_n) = f'(x_n)(x - x_n)$. Onde essa reta corta o eixo $x$? Fazendo $y = 0$ e chamando o cruzamento de $x_{n+1}$, temos $0 - f(x_n) = f'(x_n)(x_{n+1} - x_n)$. Isolando $x_{n+1}$, sai a fórmula do método — você literalmente escorrega pela tangente até o chão ($y = 0$).`,
        },
        {
          type: "formula",
          title: "Iteração de Newton",
          text: r`$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$ Aqui $x_n$ é a aproximação atual, $f(x_n)$ mede o quanto ainda falta para zerar e $f'(x_n)$ é a inclinação da tangente. Perto de uma raiz simples (onde $f'(r) \ne 0$), a convergência é **quadrática**: o número de casas decimais corretas costuma dobrar a cada passo!`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de f(x) = x^2 - 3 com a reta tangente em x0 = 2 cruzando o eixo x em x1 = 1,75, muito perto da raiz.",
            caption: r`Em $f(x)=x^2-3$, partindo de $x_0=2$, a tangente já corta o eixo $x$ em $x_1=1{,}75$, bem colado na raiz $\sqrt{3}\approx1{,}732$.`,
            x: [0.5, 2.5],
            y: [-3, 3],
            curves: [
              { f: (x) => x * x - 3, label: "f(x) = x² - 3", color: 1 },
              { f: (x) => 1 + 4 * (x - 2), label: "tangente em x₀ = 2", color: 2, dashed: true },
            ],
            guides: [{ y: 0 }],
            points: [
              { x: 2, y: 1, label: "(x₀, f(x₀))" },
              { x: 1.75, y: 0, label: "x₁ = 1,75" },
              { x: Math.sqrt(3), y: 0, label: "√3" },
            ],
          },
        },
        {
          type: "recipe",
          title: "Passo a passo para resolver equações com Newton",
          steps: [
            r`**Passe tudo para um lado ($f(x) = 0$):** se a equação for $g(x) = h(x)$, defina $f(x) = g(x) - h(x)$.`,
            r`**Calcule a derivada $f'(x)$** e monte a expressão geral $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$.`,
            r`**Escolha um chute inicial $x_0$** perto da raiz (se $f(a)$ e $f(b)$ têm sinais opostos para $f$ contínua, há uma raiz entre $a$ e $b$).`,
            r`**Itere:** use $x_0$ para achar $x_1$, depois use $x_1$ para achar $x_2$, e assim por diante até atingir a precisão pedida.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Calculando √3 com dois passos de Newton",
          open: true,
          statement: r`Aplique dois passos do método de Newton para aproximar $\sqrt{3}$, usando $f(x) = x^2 - 3$ e chute inicial $x_0 = 2$.`,
          understand: r`Queremos o número positivo $x$ tal que $x^2 = 3$, ou seja, uma raiz de $f(x) = x^2 - 3$. Como $2^2 = 4$ é perto de $3$, $x_0 = 2$ é um ótimo chute inicial.`,
          steps: [
            r`**Calcule $f'(x)$:** derivando $f(x) = x^2 - 3$, temos $f'(x) = 2x$. Logo, a fórmula de iteração fica $$x_{n+1} = x_n - \frac{x_n^2 - 3}{2x_n}.$$`,
            r`**Primeiro passo ($n = 0 \to x_1$):** para $x_0 = 2$, temos $f(2) = 2^2 - 3 = 1$ e $f'(2) = 4$. Então $$x_1 = 2 - \frac{1}{4} = \frac{7}{4} = 1{,}75.$$`,
            r`**Segundo passo ($n = 1 \to x_2$):** usando $x_1 = \dfrac{7}{4}$, calculamos $f\left(\dfrac{7}{4}\right) = \dfrac{49}{16} - 3 = \dfrac{1}{16}$ e $f'\left(\dfrac{7}{4}\right) = \dfrac{7}{2}$. Assim, $$x_2 = \frac{7}{4} - \frac{1/16}{7/2} = \frac{7}{4} - \frac{1}{56} = \frac{97}{56} \approx 1{,}73214.$$`,
          ],
          answer: r`$x_2 \approx 1{,}73214$ (o valor exato é $\sqrt{3} = 1{,}73205\ldots$ — já acertamos $4$ casas decimais em apenas $2$ passos!)`,
          pitfalls: [
            r`Trocar o sinal da fórmula e somar $\dfrac{f(x_n)}{f'(x_n)}$ em vez de subtrair: lembre que $x_{n+1} = x_n \mathbf{-} \dfrac{f(x_n)}{f'(x_n)}$.`,
            r`Inverter a fração e escrever $\dfrac{f'(x_n)}{f(x_n)}$: quem vai em cima é o valor de $f$, quem vai embaixo é a derivada $f'$.`,
          ],
          takeaway: r`Repare na velocidade: em $x_0 = 2$ o erro era de quase $0{,}27$; em $x_1 = 1{,}75$ caiu para $0{,}018$; em $x_2 \approx 1{,}73214$ caiu para menos de $0{,}0001$.`,
        },
        {
          type: "warning",
          text: r`O método de Newton não é infalível — ele pode travar ou divergir em três situações clássicas:
1. **$f'(x_n) = 0$:** a tangente fica horizontal e nunca cruza o eixo $x$ (dá divisão por zero).
2. **$f'(x_n)$ muito pequeno:** a tangente quase plana arremessa $x_{n+1}$ para bem longe da raiz.
3. **Chute inicial $x_0$ longe da raiz:** as iterações podem fugir para o infinito, oscilar em ciclo infinito ou cair em outra raiz que você não queria.`,
        },
        {
          type: "checkpoint",
          question: r`Ao tentar achar uma raiz de $f(x) = x^2 - 4$ pelo método de Newton, alguém escolheu $x_0 = 0$. O que acontece na primeira iteração?`,
          options: [
            {
              label: r`O método falha imediatamente, pois $f'(0) = 0$`,
              correct: true,
              feedback: r`Correto! Em $x_0 = 0$, $f'(0) = 2 \cdot 0 = 0$. A tangente ao vértice da parábola é horizontal ($y = -4$), não cruza o eixo $x$ e a fórmula tenta dividir por zero.`,
            },
            {
              label: r`Converge para $x = 2$, porque $0$ é simétrico entre $-2$ e $2$`,
              feedback: r`Justamente pela simetria no vértice, a curva tem inclinação zero em $x = 0$: a reta tangente fica paralela ao eixo $x$ e não aponta para nenhum dos dois lados.`,
            },
            {
              label: r`Retorna $x_1 = -4$, que é o valor de $f(0)$`,
              feedback: r`Não se substitui apenas $f(0)$: a iteração calcula $0 - \dfrac{f(0)}{f'(0)} = 0 - \dfrac{-4}{0}$, que é indefinida.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a linearização de $f(x)=\sqrt x$ em $a=9$.`,
        hint: r`$f'(x)=\frac1{2\sqrt x}$.`,
        steps: [r`$f(9)=3$, $f'(9)=\frac16$.`],
        answer: r`$L(x)=3+\dfrac{x-9}6$`,
      },
      {
        statement: r`Use a linearização em $a=0$ para aproximar $\sen(0{,}1)$.`,
        hint: r`$\sen0=0$ e $\cos0=1$.`,
        steps: [r`$L(x)=0+1\cdot x$.`],
        answer: r`$\sen(0{,}1)\approx0{,}1$`,
      },
      {
        statement: r`Calcule $dy$ para $y=x^3$ com $x=2$ e $dx=0{,}01$.`,
        hint: r`$dy=3x^2\,dx$.`,
        steps: [r`$dy=3\cdot4\cdot0{,}01$.`],
        answer: r`$dy=0{,}12$`,
      },
    ],
    [
      {
        statement: r`Aproxime $\sqrt[3]{8{,}03}$.`,
        hint: r`$a=8$; $f'(x)=\frac13x^{-2/3}$.`,
        steps: [r`$f(8)=2$, $f'(8)=\frac1{12}$.`, r`$L=2+\frac{0{,}03}{12}$.`],
        answer: r`$\approx2{,}0025$`,
      },
      {
        statement: r`Aproxime $\ln(1{,}05)$.`,
        hint: r`Linearize $\ln x$ em $a=1$.`,
        steps: [r`$\ln1=0$, $(\ln x)'=\frac1x=1$ em $x=1$.`],
        answer: r`$\approx0{,}05$`,
      },
      {
        statement: r`O raio de uma esfera mede $10$ cm, com erro de $0{,}1$ cm. Estime o erro no volume e o erro relativo.`,
        hint: r`$V=\frac43\pi r^3$, então $dV=4\pi r^2\,dr$.`,
        steps: [r`$dV=4\pi\cdot100\cdot0{,}1=40\pi\approx126$ cm³.`, r`$\frac{dV}V=3\frac{dr}r=3\cdot0{,}01$.`],
        answer: r`$\approx126$ cm³, ou $3\%$`,
      },
    ],
    [
      {
        statement: r`Aplique dois passos do método de Newton para $\sqrt2$, com $f(x)=x^2-2$ e $x_0=1$.`,
        hint: r`$x_{n+1}=x_n-\frac{x_n^2-2}{2x_n}$.`,
        steps: [r`$x_1=1-\frac{-1}2=1{,}5$.`, r`$x_2=1{,}5-\frac{0{,}25}3\approx1{,}41667$.`],
        answer: r`$x_2\approx1{,}4167$ ($\sqrt2=1{,}41421\ldots$)`,
      },
      {
        statement: r`Aproxime $(1{,}01)^{10}$ pela linearização.`,
        hint: r`$f(x)=x^{10}$ em $a=1$.`,
        steps: [r`$f(1)=1$, $f'(1)=10$.`, r`$L=1+10\cdot0{,}01$.`],
        answer: r`$\approx1{,}1$ (o valor exato é $1{,}1046\ldots$)`,
      },
      {
        statement: r`O lado de um quadrado passa de $10$ cm para $10{,}2$ cm. Estime a variação da área com a diferencial e compare com a variação exata.`,
        hint: r`$dA=2\ell\,d\ell$.`,
        steps: [r`$dA=2\cdot10\cdot0{,}2=4$.`, r`Exato: $10{,}2^2-100=4{,}04$.`],
        answer: r`$dA=4$ cm², contra $4{,}04$ cm² exatos`,
      },
    ],
    [
      {
        statement: r`Linearize $e^x$ em $0$ e estime $e^{0{,}1}$. Compare o erro com $\frac{x^2}2$.`,
        hint: r`O erro é cerca do termo de segunda ordem de Taylor.`,
        steps: [r`$L(x)=1+x$, então $L(0{,}1)=1{,}1$.`, r`$e^{0{,}1}=1{,}10517\ldots$; o erro é $\approx0{,}0052$.`, r`$\frac{0{,}1^2}2=0{,}005$.`],
        answer: r`$e^{0{,}1}\approx1{,}1$, com erro $\approx0{,}005\approx\frac{x^2}2$`,
      },
      {
        statement: r`Use dois passos de Newton para achar a raiz de $x^3-x-1=0$, partindo de $x_0=1{,}5$.`,
        hint: r`$f'(x)=3x^2-1$.`,
        steps: [
          r`$f(1{,}5)=0{,}875$, $f'(1{,}5)=5{,}75$: $x_1\approx1{,}3478$.`,
          r`$f(x_1)\approx0{,}1005$, $f'(x_1)\approx4{,}450$: $x_2\approx1{,}3252$.`,
        ],
        answer: r`$x_2\approx1{,}3252$ (a raiz é $1{,}3247\ldots$)`,
      },
      {
        statement: r`O período de um pêndulo é $T=2\pi\sqrt{L/g}$. Se o comprimento aumenta $1\%$, quanto muda o período?`,
        hint: r`Diferencial logarítmica: $\frac{dT}T=\frac12\frac{dL}L$.`,
        steps: [r`$\ln T=\text{cte}+\frac12\ln L$, então $\frac{dT}T=\frac12\cdot1\%$.`],
        answer: r`Aumenta cerca de $0{,}5\%$`,
      },
    ],
  ],
  moreTopics: ["Reta tangente", "Polinômio de Taylor", "Métodos numéricos"],
};
