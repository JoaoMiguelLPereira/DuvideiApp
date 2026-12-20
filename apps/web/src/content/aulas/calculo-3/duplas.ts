import type { Lesson } from "../types";

const r = String.raw;

export const duplas: Lesson = {
  slug: "integrais-duplas",
  title: "Integrais duplas",
  summary: "Volumes sob superfícies, regiões gerais, troca da ordem e coordenadas polares.",
  goals: [
    "Calcular integrais duplas iteradas",
    "Descrever regiões e trocar a ordem de integração",
    "Usar coordenadas polares",
    "Calcular área, volume, massa e centro de massa",
  ],
  sections: [
    {
      id: "ideia-integral-dupla",
      title: "O que a integral dupla mede?",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo 1, a integral simples $\int_a^b f(x)\,dx$ soma os valores de $f(x)$ ao longo de um segmento no eixo $x$ — dando a área entre o gráfico e o eixo. A **integral dupla** $\iint_D f(x,y)\,dA$ faz a mesma ideia em duas dimensões: em vez de caminhar por um intervalo $[a,b]$, agora você varre uma região plana $D$ no plano $xy$.`,
        },
        {
          type: "intuition",
          title: "Pense em colunas bem fininhas",
          text: r`Imagine dividir o "chão" $D$ em uma grade de quadradinhos minúsculos, cada um com área $dA = dx\,dy$. Em cima de cada quadradinho sobe uma coluna fina de altura $f(x,y)$ e volume $f(x,y)\,dA$. Somando todas essas colunas sobre $D$, obtemos $\iint_D f(x,y)\,dA$: quando $f(x,y)\ge 0$, esse número é exatamente o **volume** do sólido abaixo da superfície $z=f(x,y)$ e acima de $D$ (e, se $f$ ficar negativa em parte de $D$, essa parte conta com sinal negativo, como na integral simples).`,
        },
        {
          type: "formula",
          title: "Notação e o que muda conforme f(x,y)",
          text: r`$$\iint_D f(x,y)\,dA$$ O significado desse único número depende do que $f(x,y)$ representa sobre o chão $D$: se $f(x,y)\ge 0$ é altura, você obtém o **volume** do sólido; se $f(x,y)=1$, cada coluna tem altura $1$, então o resultado é a própria **área** de $D$; e se $f$ pode ser negativa, regiões abaixo do plano $xy$ entram subtraindo.`,
        },
        {
          type: "list",
          items: [
            r`**$D$ (ou $R$):** é a **região de integração** no plano $xy$ (o chão onde você integra).`,
            r`**$f(x,y)$:** é o **integrando** (a altura da superfície, ou uma densidade distribuída na região).`,
            r`**$dA$:** é o **elemento de área**, um pedacinho infinitesimal de área no plano $xy$ (em coordenadas cartesianas, $dA=dx\,dy$ ou $dA=dy\,dx$).`,
          ],
        },
      ],
    },
    {
      id: "fubini",
      title: "Integral dupla em retângulos (Teorema de Fubini)",
      blocks: [
        {
          type: "text",
          text: r`Quando a região $R$ é um retângulo alinhado aos eixos, $R=[a,b]\times[c,d]$ (ou seja, $a\le x\le b$ e $c\le y\le d$), você não precisa de nenhuma técnica complicada: basta calcular **duas integrais simples em sequência**, de dentro para fora. Ao integrar na variável de dentro, trate a outra variável como se fosse uma constante fixa — exatamente o inverso da derivada parcial.`,
        },
        {
          type: "intuition",
          title: "Fatiando um pão em duas direções",
          text: r`Imagine um pão apoiado sobre o retângulo $R$. Você pode fatiar o pão paralelo ao eixo $y$ (calcula a área de cada fatia integrando em $y$ e depois soma as fatias ao longo de $x$) ou paralelo ao eixo $x$ (integra em $x$ primeiro e depois em $y$). Como o sólido é o mesmo, o volume final tem que dar igual nas duas ordens.`,
        },
        {
          type: "formula",
          title: "Teorema de Fubini em retângulos",
          text: r`$$\iint_{[a,b]\times[c,d]}f(x,y)\,dA=\int_a^b\!\!\left(\int_c^d f(x,y)\,dy\right)dx=\int_c^d\!\!\left(\int_a^b f(x,y)\,dx\right)dy$$ Se $f$ é contínua no retângulo, você pode escolher a ordem ($dy\,dx$ ou $dx\,dy$) que deixar a conta mais fácil.`,
        },
        {
          type: "recipe",
          title: "Como resolver sem errar os limites",
          steps: [
            r`**Case o diferencial com os limites:** o diferencial de dentro ($dy$ ou $dx$) usa o par de limites da integral de dentro.`,
            r`**Integre de dentro para fora:** resolva a integral interna tratando a variável externa como um número constante.`,
            r`**Substitua apenas na variável integrada:** ao aplicar os limites da integral de dentro, essa variável some e sobra uma integral simples de Cálculo 1 na variável de fora.`,
            r`**Atalho em retângulos separáveis:** se $R=[a,b]\times[c,d]$ e o integrando fatora como $f(x,y)=g(x)\,h(y)$, você pode separar diretamente em $\left(\int_a^b g(x)\,dx\right)\!\left(\int_c^d h(y)\,dy\right)$.`,
          ],
        },
        {
          type: "warning",
          text: r`O atalho de multiplicar $\left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right)$ só vale quando **as duas coisas acontecem ao mesmo tempo**: o integrando é um produto $g(x)h(y)$ **e** os limites são constantes (um retângulo). Se algum limite depender de $x$ ou de $y$, é proibido separar!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Integral dupla em um retângulo",
          open: true,
          statement: r`Calcule $\displaystyle\iint_R(x+2y)\,dA$ em $R=[0,1]\times[0,2]$.`,
          understand: r`A notação $[0,1]\times[0,2]$ significa $0\le x\le 1$ e $0\le y\le 2$. Como todos os limites são constantes, podemos montar na ordem $dy\,dx$ e integrar uma variável por vez.`,
          steps: [
            r`**Monte a integral iterada** colocando $y\in[0,2]$ por dentro e $x\in[0,1]$ por fora: $$\iint_R(x+2y)\,dA=\int_0^1\!\!\left(\int_0^2(x+2y)\,dy\right)dx.$$`,
            r`**Calcule a integral de dentro (em $y$):** tratando $x$ como constante, a primitiva de $x$ é $xy$ e a de $2y$ é $y^2$. Aplicando $y=2$ e $y=0$: $$\int_0^2(x+2y)\,dy=\Big[xy+y^2\Big]_{y=0}^{y=2}=(2x+4)-(0+0)=2x+4.$$`,
            r`**Calcule a integral de fora (em $x$):** agora sobrou apenas $x$, então integramos de $0$ a $1$: $$\int_0^1(2x+4)\,dx=\Big[x^2+4x\Big]_0^1=(1^2+4\cdot1)-(0)=5.$$`,
          ],
          answer: r`$5$`,
          pitfalls: [
            r`Na hora de substituir $y=2$ em $[xy+y^2]$, substituir no lugar de $x$ por distração: escreva $y=0$ e $y=2$ nos colchetes até pegar prática.`,
          ],
          takeaway: r`Em retângulos, você não precisa decorar qual ordem usar: escolha a que der a primitiva interna mais simples.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Atalho em retângulo separável",
          open: false,
          statement: r`Calcule $\displaystyle\iint_R x\cos y\,dA$ no retângulo $R=[0,2]\times\left[0,\frac{\pi}{2}\right]$.`,
          understand: r`Todos os limites são constantes e o integrando é um produto $g(x)h(y)$ com $g(x)=x$ e $h(y)=\cos y$. Por isso, podemos separar em duas integrais simples multiplicadas.`,
          steps: [
            r`**Separe em produto de integrais simples:** $$\iint_R x\cos y\,dA = \left(\int_0^2 x\,dx\right)\!\left(\int_0^{\pi/2} \cos y\,dy\right).$$`,
            r`**Calcule cada integral separadamente:** $$\int_0^2 x\,dx = \left[\frac{x^2}{2}\right]_0^2 = 2,\qquad \int_0^{\pi/2}\cos y\,dy = \Big[\sen y\Big]_0^{\pi/2} = 1 - 0 = 1.$$`,
            r`**Multiplique os resultados:** $2\cdot 1 = 2$.`,
          ],
          answer: r`$2$`,
          takeaway: r`Retângulo com constantes + produto $g(x)h(y)$ = duas integrais de Cálculo 1 lado a lado.`,
        },
      ],
    },
    {
      id: "regioes-gerais",
      title: "Regiões gerais e troca da ordem",
      blocks: [
        {
          type: "text",
          text: r`Na maioria dos problemas, a região $D$ não é um retângulo, mas um triângulo ou uma área presa entre curvas. Nesse caso, os limites da integral de dentro **dependem da variável de fora**, porque a altura (ou largura) da região muda conforme você anda pelo plano. Por isso, **desenhar a região $D$** é o passo mais importante antes de começar a integrar.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Região entre a reta y igual a x e a parábola y igual a x ao quadrado, de x igual a 0 a 1.",
            caption: "Para cada x entre 0 e 1, o y vai da parábola até a reta.",
            x: [-0.3, 1.4],
            y: [-0.2, 1.4],
            curves: [
              { f: (x) => x, label: "y = x", color: 1 },
              { f: (x) => x * x, label: "y = x²", color: 2 },
            ],
            area: { top: (x) => x, bottom: (x) => x * x, from: 0, to: 1 },
          },
        },
        {
          type: "compare",
          title: "As duas formas de descrever uma região D",
          left: {
            label: "Ordem dy dx (fatias verticais / Tipo I)",
            tone: "neutral",
            items: [
              r`Escolha primeiro onde $x$ varia entre números fixos: $a\le x\le b$.`,
              r`Para um $x$ fixo, suba uma flecha vertical: ela entra na curva de baixo $g_1(x)$ e sai na de cima $g_2(x)$.`,
              r`Fica $\displaystyle\int_a^b\!\!\int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\,dx$.`,
            ],
          },
          right: {
            label: "Ordem dx dy (fatias horizontais / Tipo II)",
            tone: "neutral",
            items: [
              r`Escolha primeiro onde $y$ varia entre números fixos: $c\le y\le d$.`,
              r`Para um $y$ fixo, passe uma flecha da esquerda para a direita: ela entra em $h_1(y)$ e sai em $h_2(y)$.`,
              r`Fica $\displaystyle\int_c^d\!\!\int_{h_1(y)}^{h_2(y)} f(x,y)\,dx\,dy$.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Por que trocar a ordem de integração salva questões de prova?",
          text: r`Às vezes a integral interna que veio no enunciado é impossível de resolver com funções elementares — clássicos como $\int e^{y^2}\,dy$ ou $\int \sen(x^2)\,dx$ não têm primitiva simples! Quando você desenha $D$ e troca $dy\,dx$ para $dx\,dy$, a nova integral interna (em $x$) faz surgir um fator multiplicando a exponencial ou o seno, destravando uma substituição simples.`,
        },
        {
          type: "recipe",
          title: "Roteiro para trocar a ordem sem errar",
          steps: [
            r`**Traduza os limites em desigualdades:** leia os limites externos (constantes) e internos (curvas de entrada e saída).`,
            r`**Esboce a região $D$:** desenhe todas as curvas de fronteira no plano $xy$ e ache onde elas se cruzam.`,
            r`**Varra na outra direção:** se começou com fatias verticais ($dy\,dx$), reescreva com fatias horizontais ($dx\,dy$) — achando os extremos constantes da nova variável de fora e isolando a variável de dentro nas curvas da esquerda e da direita.`,
          ],
        },
        {
          type: "warning",
          text: r`Nunca "troque as integrais de lugar" copiando os mesmos limites! Os **limites da integral de fora têm que ser sempre constantes** — senão a resposta final ficaria dependendo de $x$ ou de $y$, e uma integral dupla definida sempre resulta em um número.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Montando os limites a partir de duas curvas",
          open: true,
          statement: r`Calcule $\displaystyle\iint_D (x+y)\,dA$, onde $D$ é a região delimitada por $y=x$ e $y=x^2$ (a mesma do gráfico acima).`,
          understand: r`O enunciado deu apenas as duas curvas de fronteira, sem os números dos limites. Primeiro precisamos descobrir onde elas se cruzam para achar o intervalo de $x$, e depois conferir qual curva fica em cima e qual fica embaixo.`,
          steps: [
            r`**Ache as interseções** igualando as duas curvas: $$x^2 = x \implies x^2 - x = 0 \implies x(x-1)=0.$$ Logo, as curvas se cruzam em $x=0$ e $x=1$.`,
            r`**Veja quem fica por cima em $[0,1]$:** testando um ponto do meio, como $x=\frac{1}{2}$, temos $y_{\text{reta}}=\frac{1}{2}$ e $y_{\text{parábola}}=\left(\frac{1}{2}\right)^2=\frac{1}{4}$. Como $\frac{1}{2}>\frac{1}{4}$, a reta $y=x$ é o teto e a parábola $y=x^2$ é o piso: $$0\le x\le 1,\qquad x^2\le y\le x.$$`,
            r`**Integre por dentro em $y$** (tratando $x$ como constante): $$\int_{x^2}^x (x+y)\,dy = \left[xy+\frac{y^2}{2}\right]_{y=x^2}^{y=x} = \left(x^2+\frac{x^2}{2}\right)-\left(x^3+\frac{x^4}{2}\right) = \frac{3}{2}x^2 - x^3 - \frac{1}{2}x^4.$$`,
            r`**Integre por fora em $x$** de $0$ até $1$: $$\int_0^1\left(\frac{3}{2}x^2 - x^3 - \frac{1}{2}x^4\right)dx = \left[\frac{1}{2}x^3 - \frac{1}{4}x^4 - \frac{1}{10}x^5\right]_0^1 = \frac{1}{2}-\frac{1}{4}-\frac{1}{10} = \frac{10-5-2}{20} = \frac{3}{20}.$$`,
          ],
          answer: r`$\dfrac{3}{20}$`,
          pitfalls: [
            r`Assumir sem testar que $x^2 > x$: para números entre $0$ e $1$, elevar ao quadrado deixa o número **menor**, não maior.`,
          ],
          takeaway: r`Quando o enunciado der só as curvas, o roteiro é sempre: igualar para achar os cruzamentos → testar um ponto no meio para ver quem é piso e quem é teto.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Trocando a ordem para destravar e^(y²)",
          open: true,
          statement: r`Calcule $\displaystyle\int_0^1\!\!\int_x^1 e^{y^2}\,dy\,dx$.`,
          understand: r`A integral interna em $y$ pede $\int e^{y^2}\,dy$, que não tem primitiva em funções elementares. A saída é descrever a região de integração no plano $xy$ e inverter a ordem para $dx\,dy$.`,
          steps: [
            r`**Extraia a região $D$ dos limites:** de fora vem $0\le x\le 1$, e de dentro vem $x\le y\le 1$. Juntando tudo, $D$ é o triângulo formado por $0\le x\le y\le 1$ (entre a reta $y=x$ por baixo, a reta horizontal $y=1$ por cima e o eixo $y$, $x=0$, à esquerda).`,
            r`**Inverta para fatias horizontais ($dx\,dy$):** olhando o triângulo de baixo para cima, $y$ varia de $0$ até $1$. Para cada $y$ fixo entre $0$ e $1$, uma flecha horizontal entra à esquerda em $x=0$ e sai à direita na reta $x=y$. Logo: $$\int_0^1\!\!\int_x^1 e^{y^2}\,dy\,dx=\int_0^1\!\!\int_0^y e^{y^2}\,dx\,dy.$$`,
            r`**Integre por dentro em $x$:** como $e^{y^2}$ não depende de $x$, ele funciona como constante nessa etapa: $$\int_0^y e^{y^2}\,dx=e^{y^2}\,[x]_0^y=y\,e^{y^2}.$$`,
            r`**Integre por fora em $y$:** o fator $y$ que apareceu permite usar a substituição $u=y^2$ ($du=2y\,dy$, ou seja, $y\,dy=\frac{du}{2}$): $$\int_0^1 y\,e^{y^2}\,dy=\left[\frac{e^{y^2}}{2}\right]_0^1=\frac{e^{1}-e^{0}}{2}=\frac{e-1}{2}.$$`,
          ],
          answer: r`$\dfrac{e-1}{2}$`,
          pitfalls: [
            r`Trocar para $\int_0^1\int_y^1 e^{y^2}\,dx\,dy$: isso integraria no triângulo errado ($0\le y\le x\le 1$), que fica **abaixo** da reta $y=x$.`,
          ],
          takeaway: r`Deu de cara com $e^{y^2}$, $\sen(x^2)$ ou $\frac{\sen y}{y}$ dentro da integral dupla? Desenhe a região e troque a ordem imediatamente.`,
        },
        {
          type: "checkpoint",
          question: r`Queremos trocar a ordem de integração de $\displaystyle\int_0^1\!\!\int_0^x f(x,y)\,dy\,dx$ para $dx\,dy$. Qual expressão representa exatamente a mesma região?`,
          options: [
            {
              label: r`$\displaystyle\int_0^x\!\!\int_0^1 f(x,y)\,dx\,dy$`,
              feedback: r`Cuidado: a variável $x$ não pode aparecer nos limites da integral de fora! Os limites externos devem ser sempre números fixos.`,
            },
            {
              label: r`$\displaystyle\int_0^1\!\!\int_y^1 f(x,y)\,dx\,dy$`,
              correct: true,
              feedback: r`Perfeito! A região dada é $0\le y\le x\le 1$ (triângulo abaixo da reta $y=x$). Na ordem $dx\,dy$, $y$ vai de $0$ a $1$ e, para cada $y$ fixo, $x$ entra na reta $x=y$ e sai na borda direita $x=1$.`,
            },
            {
              label: r`$\displaystyle\int_0^1\!\!\int_0^y f(x,y)\,dx\,dy$`,
              feedback: r`Quase, mas $0\le x\le y\le 1$ descreve o triângulo **acima** da reta $y=x$, enquanto $0\le y\le x\le 1$ é o triângulo **abaixo** dela.`,
            },
          ],
        },
      ],
    },
    {
      id: "polares",
      title: "Coordenadas polares",
      blocks: [
        {
          type: "text",
          text: r`Quando a região $D$ é redonda (um disco, um anel, um semidisco ou um setor) ou quando o integrando traz a combinação $x^2+y^2$, insistir em $dx\,dy$ enche a conta de raízes como $\sqrt{R^2-x^2}$. Em **coordenadas polares** $(r,\theta)$, círculos centrados na origem viram intervalos constantes e essas raízes somem.`,
        },
        {
          type: "formula",
          title: "Troca para coordenadas polares",
          text: r`$$x=r\cos\theta,\qquad y=r\sen\theta,\qquad x^2+y^2=r^2,\qquad dA=r\,dr\,d\theta$$ Aqui $r\ge 0$ é a distância do ponto até a origem e $\theta$ é o ângulo medido no sentido anti-horário a partir do eixo $x$ positivo.`,
        },
        {
          type: "intuition",
          title: "De onde vem o r extra em dA = r dr dθ?",
          text: r`Imagine uma fatia bem pequena entre os raios $r$ e $r+dr$ e entre os ângulos $\theta$ e $\theta+d\theta$. A espessura radial dessa "casquinha" vale $dr$, mas a largura do arco cresce conforme você se afasta do centro: ela vale $r\,d\theta$. Multiplicando os dois lados desse quase-retângulo, a área fica $dA = (dr)(r\,d\theta) = r\,dr\,d\theta$.`,
        },
        {
          type: "compare",
          title: "Cartesianas vs. Polares: quando trocar?",
          left: {
            label: "Vá para Polares",
            tone: "good",
            items: [
              r`Fronteira circular: disco $x^2+y^2\le R^2$, anel $a^2\le x^2+y^2\le b^2$ ou setor.`,
              r`Integrando com $x^2+y^2$ (em raízes, potências ou exponenciais como $e^{-(x^2+y^2)}$).`,
              r`Regiões limitadas por retas que passam pela origem (como $y=x$, que vira $\theta=\frac{\pi}{4}$).`,
            ],
          },
          right: {
            label: "Fique em Cartesianas",
            tone: "neutral",
            items: [
              r`Retângulos alinhados aos eixos $[a,b]\times[c,d]$.`,
              r`Triângulos ou regiões presas entre parábolas e retas sem simetria circular.`,
              r`Cuidado: se o círculo não estiver centrado na origem, $r$ passa a depender de $\theta$.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como montar qualquer integral dupla em polares",
          steps: [
            r`**Troque o integrando:** substitua $x=r\cos\theta$, $y=r\sen\theta$ e $x^2+y^2=r^2$.`,
            r`**Encontre os limites de $\theta$ e $r$:** veja qual faixa de ângulos $\theta$ cobre a região e, saindo da origem em um raio desse ângulo, onde o raio entra e sai da região.`,
            r`**Substitua $dA$ por $r\,dr\,d\theta$:** lembre-se de multiplicar o integrando por esse $r$ antes de integrar.`,
          ],
        },
        {
          type: "warning",
          text: r`Não esqueça o fator **$r$** em $dA=r\,dr\,d\theta$ — ele é o erro número 1 em prova! Confira também o intervalo de $\theta$: disco completo é $0\le\theta\le 2\pi$, metade de cima é $0\le\theta\le\pi$ e primeiro quadrante é $0\le\theta\le\frac{\pi}{2}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Disco em coordenadas polares",
          open: true,
          statement: r`Calcule $\displaystyle\iint_D e^{-(x^2+y^2)}\,dA$ no disco de raio $2$ centrado na origem.`,
          understand: r`Em cartesianas teríamos limites $\pm\sqrt{4-x^2}$ e o integrando $e^{-x^2-y^2}$, que não tem primitiva elementar. Em polares, o disco vira um "retângulo polar" com limites constantes e o fator $r$ de $dA$ resolve a integral de $e^{-r^2}$.`,
          steps: [
            r`**Descreva o disco $x^2+y^2\le 4$ em polares:** como é o disco completo de raio $2$, o raio vai de $0$ a $2$ e o ângulo dá uma volta inteira: $0\le r\le 2$ e $0\le\theta\le 2\pi$.`,
            r`**Monte a integral trocando $x^2+y^2=r^2$ e $dA=r\,dr\,d\theta$:** $$\iint_D e^{-(x^2+y^2)}\,dA=\int_0^{2\pi}\!\!\int_0^2 e^{-r^2}\cdot r\,dr\,d\theta.$$`,
            r`**Separe em $\theta$ e $r$** (os limites são constantes e o integrando não depende de $\theta$): $$\left(\int_0^{2\pi}1\,d\theta\right)\!\left(\int_0^2 e^{-r^2}r\,dr\right)=2\pi\int_0^2 e^{-r^2}r\,dr.$$`,
            r`**Integre em $r$** usando $u=-r^2$ ($du=-2r\,dr$): $$\int_0^2 e^{-r^2}r\,dr=\left[-\frac{e^{-r^2}}{2}\right]_0^2=-\frac{e^{-4}}{2}-\left(-\frac{e^0}{2}\right)=\frac{1-e^{-4}}{2}.$$`,
            r`**Multiplique pelo $2\pi$:** $$2\pi\cdot\frac{1-e^{-4}}{2}=\pi\left(1-e^{-4}\right).$$`,
          ],
          answer: r`$\pi\left(1-e^{-4}\right)$`,
          pitfalls: [
            r`Colocar o raio até $4$ em vez de $2$ ao ler $x^2+y^2\le 4$: lembre que a equação do círculo é $r^2=R^2$, então $r^2=4$ dá raio $R=2$.`,
            r`Esquecer o $r$ do $dA$, ficando preso em $\int e^{-r^2}\,dr$.`,
          ],
          takeaway: r`Viu $x^2+y^2$ ou fronteira circular? Pense imediatamente em polares e já escreva $r\,dr\,d\theta$ antes de colocar o resto da conta.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Semidisco com integrando y",
          open: false,
          statement: r`Calcule $\displaystyle\iint_D y\,dA$, onde $D$ é o semidisco superior de raio $2$ ($x^2+y^2\le 4$ com $y\ge 0$).`,
          understand: r`Como $D$ é a metade de cima do disco de raio $2$, o ângulo $\theta$ vai apenas de $0$ até $\pi$. Além disso, como aparece $y$ no integrando, precisamos substituí-lo por $r\sen\theta$ sem esquecer o $r$ do elemento de área $dA=r\,dr\,d\theta$.`,
          steps: [
            r`**Descreva o semidisco em polares:** $0\le r\le 2$ e $0\le\theta\le\pi$ (pois $y\ge 0$ corresponde aos 1º e 2º quadrantes).`,
            r`**Monte a integral** substituindo $y=r\sen\theta$ e $dA=r\,dr\,d\theta$: $$\iint_D y\,dA = \int_0^\pi\!\!\int_0^2 (r\sen\theta)\cdot r\,dr\,d\theta = \int_0^\pi\!\!\int_0^2 r^2\sen\theta\,dr\,d\theta.$$`,
            r`**Separe e calcule cada integral:** $$\left(\int_0^\pi\sen\theta\,d\theta\right)\!\left(\int_0^2 r^2\,dr\right) = \Big[-\cos\theta\Big]_0^\pi\cdot\left[\frac{r^3}{3}\right]_0^2 = \big(-(-1)-(-1)\big)\cdot\frac{8}{3} = 2\cdot\frac{8}{3} = \frac{16}{3}.$$`,
          ],
          answer: r`$\dfrac{16}{3}$`,
          pitfalls: [
            r`Colocar $0\le\theta\le 2\pi$ no semidisco (o que daria $0$, pois a metade de baixo cancelaria a de cima).`,
          ],
          takeaway: r`Quando o integrando tiver $x$ ou $y$ isolado, troque para $r\cos\theta$ ou $r\sen\theta$ — junto com o $r$ de $dA$, surge sempre um $r^2$.`,
        },
        {
          type: "checkpoint",
          question: r`Queremos calcular $\displaystyle\iint_D (x^2+y^2)\,dA$ onde $D$ é o anel no primeiro quadrante entre os círculos $x^2+y^2=1$ e $x^2+y^2=9$. Qual integral em polares está correta?`,
          options: [
            {
              label: r`$\displaystyle\int_0^{\pi/2}\!\!\int_1^3 r^2\,dr\,d\theta$`,
              feedback: r`Faltou o fator $r$ de $dA=r\,dr\,d\theta$! O integrando $x^2+y^2$ vira $r^2$, e multiplicado por $r$ deve ficar $r^3$.`,
            },
            {
              label: r`$\displaystyle\int_0^{\pi/2}\!\!\int_1^3 r^3\,dr\,d\theta$`,
              correct: true,
              feedback: r`Isso mesmo! No primeiro quadrante $\theta\in[0,\pi/2]$, os círculos $r^2=1$ e $r^2=9$ dão $r\in[1,3]$, e $(x^2+y^2)\,dA = r^2\cdot(r\,dr\,d\theta) = r^3\,dr\,d\theta$.`,
            },
            {
              label: r`$\displaystyle\int_0^{2\pi}\!\!\int_1^9 r^3\,dr\,d\theta$`,
              feedback: r`Dois escorregões aqui: o primeiro quadrante vai só de $0$ a $\pi/2$ (não $2\pi$), e $r^2=9$ dá raio $r=3$ (não $9$).`,
            },
          ],
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Aplicações: área, volume, massa e centro de massa",
      blocks: [
        {
          type: "text",
          text: r`Todas as aplicações geométricas e físicas usam exatamente a mesma ferramenta $\iint_D (\text{algo})\,dA$. O que muda de uma para outra é apenas **qual função você coloca dentro da integral**:`,
        },
        {
          type: "formula",
          title: "O que colocar dentro da integral dupla",
          text: r`$$\begin{aligned}
\text{Área de } D:\quad & A(D)=\iint_D 1\,dA\\[6pt]
\text{Volume sob } z=f(x,y)\ge 0:\quad & V=\iint_D f(x,y)\,dA\\[6pt]
\text{Massa (densidade } \rho(x,y)\text{)}:\quad & m=\iint_D \rho(x,y)\,dA\\[6pt]
\text{Centro de massa }(\bar x,\bar y):\quad & \bar x=\frac{1}{m}\iint_D x\,\rho(x,y)\,dA,\qquad \bar y=\frac{1}{m}\iint_D y\,\rho(x,y)\,dA
\end{aligned}$$`,
        },
        {
          type: "intuition",
          title: "Por que o centro de massa divide por m?",
          text: r`Pense em $\bar x$ como uma **média ponderada** da coordenada $x$ pela massa de cada pedacinho da placa: regiões onde a densidade $\rho(x,y)$ é maior pesam mais e puxam o ponto de equilíbrio para perto delas. Dividir pela massa total $m=\iint_D \rho\,dA$ normaliza os pesos para que o resultado seja uma coordenada na placa. Se você quer o volume **entre** duas superfícies $z_{\text{topo}}\ge z_{\text{base}}$, basta integrar a diferença: $\iint_D (z_{\text{topo}}-z_{\text{base}})\,dA$.`,
        },
        {
          type: "recipe",
          title: "Como achar a região D em problemas de volume",
          steps: [
            r`**Volume sob uma superfície até o plano $xy$ ($z=0$):** faça $z=0$ na equação da superfície para descobrir a borda da "sombra" $D$ no plano $xy$.`,
            r`**No primeiro octante ($x\ge 0, y\ge 0, z\ge 0$):** além da curva onde $z=0$, inclua as paredes $x=0$ e $y=0$ — normalmente a base $D$ vira um triângulo ou um quarto de disco.`,
            r`**Volume entre duas superfícies $z_1$ e $z_2$:** iguale $z_1(x,y)=z_2(x,y)$ para achar a sombra $D$ onde elas se encontram, e integre $(z_{\text{topo}}-z_{\text{base}})$ sobre $D$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Massa e centro de massa de uma placa",
          open: true,
          statement: r`Uma placa retangular ocupa a região $D=[0,2]\times[0,1]$ e tem densidade superficial $\rho(x,y)=x+2$. Calcule a massa $m$ e a coordenada $\bar x$ do centro de massa.`,
          understand: r`Primeiro integramos a densidade $\rho(x,y)$ em $D$ para achar a massa total $m$. Depois integramos $x\,\rho(x,y)$ em $D$ e dividimos o resultado por $m$ para obter $\bar x$.`,
          steps: [
            r`**Calcule a massa $m$:** como $D$ é o retângulo $0\le x\le 2$, $0\le y\le 1$, fazemos: $$m=\int_0^1\!\!\int_0^2(x+2)\,dx\,dy.$$ Por dentro (em $x$): $\displaystyle\left[\frac{x^2}{2}+2x\right]_0^2=\frac{4}{2}+4=6$. Por fora (em $y$): $\displaystyle\int_0^1 6\,dy=6$.`,
            r`**Calcule o momento $\iint_D x\,\rho(x,y)\,dA$:** multiplicamos $\rho$ por $x$ antes de integrar: $$\iint_D x(x+2)\,dA=\int_0^1\!\!\int_0^2(x^2+2x)\,dx\,dy.$$ Por dentro: $\displaystyle\left[\frac{x^3}{3}+x^2\right]_0^2=\frac{8}{3}+4=\frac{20}{3}$. Integrando em $y$ de $0$ a $1$, continua $\dfrac{20}{3}$.`,
            r`**Divida pela massa $m=6$:** $$\bar x=\frac{1}{m}\iint_D x\,\rho(x,y)\,dA=\frac{20/3}{6}=\frac{20}{18}=\frac{10}{9}.$$`,
          ],
          answer: r`Massa $m=6$ e $\bar x=\dfrac{10}{9}$`,
          pitfalls: [
            r`Esquecer de dividir por $m$ no final e dar $\frac{20}{3}\approx 6{,}67$ como coordenada — impossível para uma placa que só vai de $x=0$ até $x=2$!`,
            r`Na fórmula de $\bar x$, colocar $y\rho$ em vez de $x\rho$ por distração.`,
          ],
          takeaway: r`Use o bom senso físico para conferir: como $x\in[0,2]$ e a densidade $\rho=x+2$ cresce para a direita, $\bar x$ tem que ficar um pouco à direita do centro geométrico $x=1$ — e de fato $\frac{10}{9}\approx 1{,}11$ confirma isso!`,
        },
        {
          type: "warning",
          text: r`Se o centro de massa de uma placa convexa (como um retângulo, disco ou triângulo) cair **fora da região**, pare e revise as contas: quase sempre faltou dividir por $m$ ou houve erro de sinal nos limites.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_0^2\!\!\int_0^3xy\,dy\,dx$.`,
        hint: r`O integrando se separa em $x$ vezes $y$.`,
        steps: [r`$\displaystyle\int_0^2x\,dx\cdot\int_0^3y\,dy=2\cdot\frac92$.`],
        answer: r`$9$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^xy\,dy\,dx$.`,
        hint: r`Por dentro, $\frac{y^2}2$ de $0$ a $x$.`,
        steps: [r`$\displaystyle\int_0^1\frac{x^2}2\,dx$.`],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Use uma integral dupla para achar a área entre $y=x$ e $y=x^2$.`,
        hint: r`Integre $1$ sobre a região do gráfico da aula.`,
        steps: [r`$\displaystyle\int_0^1\!\!\int_{x^2}^{x}dy\,dx=\int_0^1(x-x^2)\,dx=\frac12-\frac13$.`],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Calcule $\displaystyle\iint_Ry\sen x\,dA$ em $R=[0,\pi]\times[0,1]$.`,
        hint: r`Separe em $x$ e $y$.`,
        steps: [r`$\displaystyle\int_0^\pi\sen x\,dx\cdot\int_0^1y\,dy=2\cdot\frac12$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\iint_Dxy\,dA$, com $D$ entre $y=x^2$ e $y=\sqrt x$.`,
        hint: r`Elas se cruzam em $x=0$ e $x=1$; a raiz fica por cima.`,
        steps: [
          r`$\displaystyle\int_0^1x\left[\frac{y^2}2\right]_{x^2}^{\sqrt x}dx=\frac12\int_0^1(x^2-x^5)\,dx$.`,
          r`$\frac12\left(\frac13-\frac16\right)$.`,
        ],
        answer: r`$\dfrac1{12}$`,
      },
      {
        statement: r`Calcule $\displaystyle\iint_D(x^2+y^2)\,dA$ no disco $x^2+y^2\le4$.`,
        hint: r`Polares: o integrando vira $r^2$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^2r^2\cdot r\,dr\,d\theta=2\pi\cdot\frac{16}4$.`],
        answer: r`$8\pi$`,
      },
      {
        statement: r`Ache o volume do sólido sob $z=6-x-2y$ no primeiro octante.`,
        hint: r`A base é o triângulo onde $x+2y\le6$, com $x,y\ge0$.`,
        steps: [
          r`$\displaystyle\int_0^6\!\!\int_0^{(6-x)/2}(6-x-2y)\,dy\,dx$. Por dentro: $\dfrac{(6-x)^2}4$.`,
          r`$\displaystyle\int_0^6\frac{(6-x)^2}4\,dx=\frac{216}{12}$.`,
        ],
        answer: r`$18$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^1\!\!\int_y^1\sen(x^2)\,dx\,dy$.`,
        hint: r`Troque a ordem: a região é $0\le y\le x\le1$.`,
        steps: [r`$\displaystyle\int_0^1\!\!\int_0^x\sen(x^2)\,dy\,dx=\int_0^1x\sen(x^2)\,dx=\left[-\frac{\cos(x^2)}2\right]_0^1$.`],
        answer: r`$\dfrac{1-\cos 1}{2}$`,
      },
      {
        statement: r`Calcule $\displaystyle\iint_Dy\,dA$ no semidisco superior de raio $1$.`,
        hint: r`Polares, com $\theta$ de $0$ a $\pi$.`,
        steps: [r`$\displaystyle\int_0^\pi\!\!\int_0^1r\sen\theta\cdot r\,dr\,d\theta=2\cdot\frac13$.`],
        answer: r`$\dfrac23$`,
      },
      {
        statement: r`Uma placa ocupa $[0,1]\times[0,1]$ com densidade $\rho=x+y$. Ache a massa e $\bar x$.`,
        hint: r`$m=\iint\rho\,dA$ e $\bar x=\frac1m\iint x\rho\,dA$.`,
        steps: [
          r`$m=\displaystyle\int_0^1\!\!\int_0^1(x+y)\,dy\,dx=\frac12+\frac12=1$.`,
          r`$\displaystyle\iint x(x+y)\,dA=\frac13+\frac14$.`,
        ],
        answer: r`Massa $1$ e $\bar x=\dfrac7{12}$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_{-\infty}^{\infty}e^{-x^2}\,dx$.`,
        hint: r`Eleve ao quadrado: vira uma integral dupla no plano todo, que se faz em polares.`,
        steps: [
          r`$I^2=\displaystyle\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,dA=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2}r\,dr\,d\theta=2\pi\cdot\frac12=\pi$.`,
          r`Como $I>0$, $I=\sqrt\pi$.`,
        ],
        answer: r`$\sqrt\pi$`,
      },
      {
        statement: r`Use polares para achar o volume da bola de raio $a$.`,
        hint: r`Dobre o volume sob $z=\sqrt{a^2-x^2-y^2}$.`,
        steps: [
          r`$V=2\displaystyle\int_0^{2\pi}\!\!\int_0^a\sqrt{a^2-r^2}\,r\,dr\,d\theta$.`,
          r`$\displaystyle\int_0^a\sqrt{a^2-r^2}\,r\,dr=\frac{a^3}3$, logo $V=2\cdot2\pi\cdot\frac{a^3}3$.`,
        ],
        answer: r`$\dfrac43\pi a^3$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\!\!\int_{2y}^2e^{x^2}\,dx\,dy$.`,
        hint: r`Troque a ordem: $0\le y\le\frac x2$ e $0\le x\le2$.`,
        steps: [r`$\displaystyle\int_0^2\!\!\int_0^{x/2}e^{x^2}\,dy\,dx=\int_0^2\frac x2e^{x^2}\,dx=\left[\frac{e^{x^2}}4\right]_0^2$.`],
        answer: r`$\dfrac{e^4-1}{4}$`,
      },
    ],
  ],
  moreTopics: [],
};
