import type { Lesson } from "../types";

/** Cálculo 3 (UFRJ): curvas e integrais de linha, aulas 6 a 11. */
const r = String.raw;

export const parametrizacaoCurvas: Lesson = {
  slug: "parametrizacao-de-curvas",
  title: "Parametrização de Curvas",
  summary:
    "Descrever uma curva por um parâmetro t: segmentos, circunferências, hélices e interseções.",
  goals: [
    "Parametrizar segmentos, circunferências, elipses e gráficos",
    "Parametrizar a interseção de duas superfícies",
    "Calcular o vetor velocidade e o comprimento de uma curva",
  ],
  sections: [
    {
      id: "ideia",
      title: "O que é parametrizar",
      blocks: [
        {
          type: "text",
          text: r`Até aqui, você costumava descrever curvas como gráficos $y=f(x)$ ou equações do tipo $x^2+y^2=1$. Só que no Cálculo 3 precisamos **percorrer** a curva — seja no plano ou no espaço 3D — para medir seu comprimento, calcular a massa de um fio ou o trabalho de uma força. **Parametrizar** é transformar um desenho geométrico em um roteiro de viagem.`,
        },
        {
          type: "intuition",
          title: "Pense como um GPS no tempo",
          text: r`Imagine uma formiga andando sobre um arame retorcido no espaço. O parâmetro $t$ funciona como o relógio (indo de $t=a$ até $t=b$), e a função $\gamma(t)=(x(t),y(t),z(t))$ informa a posição exata da formiga em cada instante $t$. O conjunto de pontos visitados é o desenho da curva (o **traço**), mas $\gamma(t)$ carrega mais informação: diz onde você começa, onde termina e em qual sentido anda.`,
        },
        {
          type: "formula",
          title: "Parametrização e vetor velocidade",
          text: r`$$\gamma(t)=\big(x(t),\ y(t),\ z(t)\big),\quad a\le t\le b \qquad\Longrightarrow\qquad \gamma'(t)=\big(x'(t),\ y'(t),\ z'(t)\big)$$`,
        },
        {
          type: "list",
          items: [
            r`**Ponto inicial e final:** $\gamma(a)$ é onde a curva começa e $\gamma(b)$ é onde ela termina.`,
            r`**Vetor velocidade $\gamma'(t)$:** é sempre tangente à curva e aponta no sentido em que $t$ cresce — é ele que define a **orientação** (o sentido) do percurso.`,
            r`**Rapidez $|\gamma'(t)|$:** mede quantos metros por segundo você está andando ao longo da curva no instante $t$.`,
          ],
        },
        {
          type: "compare",
          title: "Curva (desenho) vs. Parametrização (trajeto)",
          left: {
            label: "A curva (traço geométrico)",
            tone: "neutral",
            items: [
              r`É apenas o conjunto de pontos no plano ou no espaço.`,
              r`Não tem ponto de partida nem sentido próprio até você escolher um.`,
            ],
          },
          right: {
            label: "A parametrização γ(t)",
            tone: "good",
            items: [
              r`Existem **infinitas** parametrizações para a mesma curva (ex.: $(t,t^2)$ e $(2t,4t^2)$ desenham a mesma parábola).`,
              r`Define ponto de partida $\gamma(a)$, chegada $\gamma(b)$ e sentido de percurso.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Nas integrais de linha, você precisa escolher uma parametrização que passe por cada trecho da curva **uma única vez** (sem ir e voltar sobre o mesmo caminho) e, no caso vetorial, **no sentido pedido** pelo enunciado.`,
        },
        {
          type: "checkpoint",
          question: r`A curva $\gamma(t)=(\cos t,\ -\sen t)$, com $0\le t\le 2\pi$, percorre a circunferência unitária em qual sentido?`,
          options: [
            {
              label: r`Sentido anti-horário`,
              feedback: r`Cuidado com o sinal do seno! Em $t=0$ estamos em $(1,0)$ e a velocidade é $\gamma'(0)=(0,-1)$, que aponta para baixo — logo o ponto vai para $(0,-1)$ em $t=\pi/2$.`,
            },
            {
              label: r`Sentido horário`,
              correct: true,
              feedback: r`Exato! Partindo de $\gamma(0)=(1,0)$, em $t=\pi/2$ já estamos em $(0,-1)$ e $\gamma'(0)=(0,-1)$ aponta para baixo: giro no sentido horário.`,
            },
          ],
        },
      ],
    },
    {
      id: "modelos",
      title: "As parametrizações que mais caem",
      blocks: [
        {
          type: "text",
          text: r`Na hora da prova, você quase nunca precisa inventar uma parametrização do zero: a imensa maioria das curvas sai adaptando quatro modelos básicos (ou juntando dois deles).`,
        },
        {
          type: "formula",
          title: "Segmento de A até B",
          text: r`$$\gamma(t)=A+t(B-A),\qquad 0\le t\le1$$ Em $t=0$ você está em $A$; em $t=1$, em $A+(B-A)=B$; e $B-A$ é o vetor deslocamento de $A$ até $B$.`,
        },
        {
          type: "formula",
          title:
            "Circunferência de centro (x₀, y₀) e raio R (sentido anti-horário)",
          text: r`$$\gamma(t)=(x_0+R\cos t,\ y_0+R\sen t),\qquad 0\le t\le2\pi$$ Funciona porque $\cos^2t+\sen^2t=1$ garante $(x-x_0)^2+(y-y_0)^2=R^2$. Para inverter para o sentido horário, troque o sinal de $\sen t$.`,
        },
        {
          type: "formula",
          title: "Elipse x²/a² + y²/b² = 1",
          text: r`$$\gamma(t)=(a\cos t,\ b\sen t),\qquad 0\le t\le2\pi$$ Atenção: os coeficientes multiplicando $\cos t$ e $\sen t$ são as **raízes** $a$ e $b$, não $a^2$ e $b^2$.`,
        },
        {
          type: "formula",
          title: "Gráfico y = f(x)",
          text: r`$$\gamma(t)=(t,\ f(t)),\qquad a\le t\le b$$ Se a curva vier escrita como $x=g(y)$, basta usar o próprio $y$ como parâmetro: $\gamma(t)=(g(t),\ t)$.`,
        },
        {
          type: "recipe",
          title: "Como parametrizar a interseção de duas superfícies em 3D",
          steps: [
            r`**Comece pela equação mais simples entre $x$ e $y$:** se houver um cilindro $x^2+y^2=R^2$, já fixe $x=R\cos t$ e $y=R\sen t$. Se as duas equações envolverem $z$, **elimine $z$** igualando-as para descobrir qual curva aparece no plano $xy$ (muitas vezes é uma circunferência deslocada — complete quadrado!).`,
            r`**Encontre a coordenada que falta:** substitua $x(t)$ e $y(t)$ na outra equação (por exemplo, um plano) para isolar $z(t)$.`,
            r`**Feche o intervalo de $t$:** para uma volta completa, $0\le t\le 2\pi$; se houver alguma restrição como $y\ge0$ ou $z\ge0$, traduza essa desigualdade para $t$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Interseção de cilindro com plano",
          open: true,
          statement: r`Parametrize a curva onde o cilindro $x^2+y^2=1$ corta o plano $z=2-y$.`,
          understand: r`Um ponto está na interseção quando obedece às duas equações ao mesmo tempo. Como o cilindro só restringe $x$ e $y$, ele define o giro horizontal; depois o plano entrega a altura $z$ de cada ponto.`,
          steps: [
            r`**Parametrize $x$ e $y$ usando o cilindro:** $x^2+y^2=1$ é uma circunferência de raio $1$ no plano $xy$, então $x=\cos t$ e $y=\sen t$, com $0\le t\le2\pi$.`,
            r`**Ache $z(t)$ pela equação do plano:** substituindo $y=\sen t$ em $z=2-y$, temos $z=2-\sen t$.`,
            r`**Confira um ponto de teste:** para $t=0$, $\gamma(0)=(1,0,2)$, que satisfaz $1^2+0^2=1$ e $2=2-0$.`,
          ],
          answer: r`$\gamma(t)=(\cos t,\ \sen t,\ 2-\sen t)$, $0\le t\le2\pi$`,
          takeaway: r`Em interseções, não tente chutar as três coordenadas juntas: amarre primeiro duas variáveis numa equação e tire a terceira da outra.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Interseção completando quadrado",
          open: true,
          statement: r`Parametrize a curva interseção do paraboloide $z=x^2+y^2$ com o plano $z=4y$.`,
          understand: r`Aqui nenhuma equação está escrita só com $x$ e $y$, mas ambas isolam $z$. Igualando os dois $z$, descobrimos a sombra da curva no plano $xy$.`,
          steps: [
            r`**Elimine $z$:** igualando $x^2+y^2=4y$, passamos tudo para a esquerda: $x^2+y^2-4y=0$.`,
            r`**Complete o quadrado em $y$:** somando $4$ dos dois lados, obtemos $x^2+(y-2)^2=4$. Isso é uma circunferência de centro $(0,2)$ e raio $\sqrt4=2$.`,
            r`**Parametrize $(x,y)$ e depois ache $z$:** $x=2\cos t$ e $y=2+2\sen t$ ($0\le t\le 2\pi$). Voltando na equação do plano, $z=4y=4(2+2\sen t)=8+8\sen t$.`,
          ],
          answer: r`$\gamma(t)=(2\cos t,\ 2+2\sen t,\ 8+8\sen t)$, $0\le t\le2\pi$`,
          pitfalls: [
            r`Esquecer de somar $4$ do lado direito ao completar quadrado, ou usar raio $4$ no lugar de $\sqrt4=2$.`,
          ],
        },
      ],
    },
    {
      id: "comprimento",
      title: "Comprimento de arco",
      blocks: [
        {
          type: "text",
          text: r`Agora que sabemos descrever qualquer curva como a trajetória $\gamma(t)$ de uma partícula, podemos medir o comprimento exato dela — mesmo quando ela sobe e dá voltas em 3D.`,
        },
        {
          type: "intuition",
          title: "Por que integramos o módulo da velocidade?",
          text: r`Pense no hodômetro de um carro: em um intervalo minúsculo de tempo $dt$, a velocidade quase não muda, então a distância percorrida é $\text{rapidez}\times\text{tempo} = |\gamma'(t)|\,dt$. Somar todos esses pedacinhos de $t=a$ até $t=b$ dá o comprimento total $L$.`,
        },
        {
          type: "formula",
          title: "Comprimento de uma curva",
          text: r`$$L=\int_a^b|\gamma'(t)|\,dt=\int_a^b\sqrt{x'(t)^2+y'(t)^2+z'(t)^2}\,dt$$ Para curvas no plano 2D, basta omitir o termo $z'(t)^2$. A expressão $ds=|\gamma'(t)|\,dt$ é chamada de **elemento de comprimento de arco**.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 3 passos para calcular comprimento",
          steps: [
            r`**Derive $\gamma(t)$** componente a componente para achar o vetor velocidade $\gamma'(t)$.`,
            r`**Calcule e simplifique $|\gamma'(t)|$** antes de integrar: use $\cos^2t+\sen^2t=1$ ou fatore quadrados perfeitos dentro da raiz.`,
            r`**Integre** de $a$ até $b$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Conferindo a fórmula num segmento",
          open: true,
          statement: r`Calcule o comprimento do segmento de $A=(1,2)$ até $B=(4,6)$ usando a parametrização.`,
          understand: r`Sabemos por Pitágoras que a distância entre $(1,2)$ e $(4,6)$ é $\sqrt{3^2+4^2}=5$. Vamos ver a fórmula de comprimento de arco reproduzir exatamente esse número.`,
          steps: [
            r`**Parametrize o segmento:** $B-A=(4-1,\ 6-2)=(3,4)$, logo $\gamma(t)=(1,2)+t(3,4)=(1+3t,\ 2+4t)$, com $0\le t\le1$.`,
            r`**Derive e tire o módulo:** $\gamma'(t)=(3,4)$, portanto $|\gamma'(t)|=\sqrt{3^2+4^2}=\sqrt{25}=5$.`,
            r`**Integre no intervalo $[0,1]$:** $L=\displaystyle\int_0^1 5\,dt = \big[5t\big]_0^1 = 5$.`,
          ],
          answer: r`$5$`,
          takeaway: r`Quando $|\gamma'(t)|$ é constante, o comprimento é simplesmente essa rapidez constante vezes a duração $b-a$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Comprimento de uma hélice em 3D",
          open: true,
          statement: r`Calcule o comprimento de uma volta completa da hélice $\gamma(t)=(3\cos t,\ 3\sen t,\ 4t)$, para $0\le t\le 2\pi$.`,
          understand: r`Essa curva sobe em espiral sobre um cilindro de raio $3$. Vamos derivar as três coordenadas e usar a identidade trigonométrica para simplificar a raiz.`,
          steps: [
            r`**Ache o vetor velocidade:** $\gamma'(t)=(-3\sen t,\ 3\cos t,\ 4)$.`,
            r`**Calcule o módulo:** $$|\gamma'(t)|=\sqrt{(-3\sen t)^2+(3\cos t)^2+4^2}=\sqrt{9(\sen^2t+\cos^2t)+16}=\sqrt{9+16}=5.$$`,
            r`**Integre de $0$ até $2\pi$:** $$L=\int_0^{2\pi}5\,dt=10\pi.$$`,
          ],
          answer: r`$10\pi$`,
          pitfalls: [
            r`Esquecer de elevar os coeficientes ao quadrado dentro da raiz ($3^2=9$ e $4^2=16$, não $3+4$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para calcular o comprimento do gráfico $y=x^2$ de $x=0$ até $x=1$, qual integral devemos montar?`,
          options: [
            {
              label: r`$\displaystyle\int_0^1 \sqrt{1+x^4}\,dx$`,
              feedback: r`Quase! Dentro da raiz entram as **derivadas** $x'(t)^2+y'(t)^2$. Como $y=t^2$, precisamos usar $y'(t)=2t$, e não $y(t)=t^2$.`,
            },
            {
              label: r`$\displaystyle\int_0^1 \sqrt{1+4x^2}\,dx$`,
              correct: true,
              feedback: r`Perfeito! Com $\gamma(t)=(t,t^2)$, temos $\gamma'(t)=(1,2t)$ e $|\gamma'(t)|=\sqrt{1^2+(2t)^2}=\sqrt{1+4t^2}$.`,
            },
            {
              label: r`$\displaystyle\int_0^1 2x\,dx$`,
              feedback: r`Atenção: $2x$ é só a derivada $y'(x)$. Falta combinar com $x'(x)=1$ dentro da raiz: $\sqrt{1^2+(2x)^2}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Parametrize o segmento de $A=(0,1,2)$ até $B=(2,-1,3)$.`,
        hint: r`Use $\gamma(t)=A+t(B-A)$.`,
        understand: r`Um segmento é o caminho em linha reta: começa em $A$ e anda na direção de $B-A$.`,
        steps: [
          r`$B-A=(2,-2,1)$.`,
          r`$\gamma(t)=(0,1,2)+t(2,-2,1)=(2t,\ 1-2t,\ 2+t)$, com $0\le t\le1$.`,
          r`Conferindo: $\gamma(0)=A$ e $\gamma(1)=(2,-1,3)=B$.`,
        ],
        answer: r`$\gamma(t)=(2t,\ 1-2t,\ 2+t)$, $0\le t\le1$`,
        takeaway: r`**Segmento:** ponto inicial + $t\cdot$(final − inicial), com $t$ de $0$ a $1$.`,
      },
      {
        statement: r`Parametrize a elipse $\dfrac{x^2}{9}+\dfrac{y^2}{4}=1$ no sentido anti-horário.`,
        hint: r`Compare com $\cos^2t+\sen^2t=1$.`,
        understand: r`Queremos $x$ e $y$ que satisfaçam a equação para todo $t$.`,
        steps: [
          r`Fazendo $\dfrac x3=\cos t$ e $\dfrac y2=\sen t$, a equação vira $\cos^2t+\sen^2t=1$.`,
          r`$\gamma(t)=(3\cos t,\ 2\sen t)$, $0\le t\le2\pi$; com $t$ crescendo, o ponto gira no sentido anti-horário.`,
        ],
        answer: r`$\gamma(t)=(3\cos t,\ 2\sen t)$, $0\le t\le2\pi$`,
        pitfalls: [
          r`Usar $9\cos t$ e $4\sen t$: os coeficientes são as raízes, $3$ e $2$.`,
        ],
        takeaway: r`**Elipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$:** $(a\cos t,\ b\sen t)$.`,
      },
    ],
    [
      {
        statement: r`Calcule o comprimento da hélice $\gamma(t)=(\cos t,\ \sen t,\ t)$, $0\le t\le2\pi$.`,
        hint: r`$|\gamma'(t)|$ é constante.`,
        understand: r`Comprimento é a integral do módulo da velocidade.`,
        steps: [
          r`$\gamma'(t)=(-\sen t,\ \cos t,\ 1)$.`,
          r`$|\gamma'(t)|=\sqrt{\sen^2t+\cos^2t+1}=\sqrt2$.`,
          r`$L=\displaystyle\int_0^{2\pi}\sqrt2\,dt=2\sqrt2\,\pi$.`,
        ],
        answer: r`$2\sqrt2\,\pi$`,
        takeaway: r`**Comprimento:** derive, tire o módulo, integre.`,
      },
      {
        statement: r`Calcule o comprimento da curva $y=x^{3/2}$, de $x=0$ até $x=4$.`,
        hint: r`Parametrize por $\gamma(t)=(t,\ t^{3/2})$.`,
        understand: r`O gráfico de uma função vira curva parametrizada usando o próprio $x$ como parâmetro.`,
        steps: [
          r`$\gamma'(t)=\left(1,\ \tfrac32t^{1/2}\right)$ e $|\gamma'(t)|=\sqrt{1+\tfrac94t}$.`,
          r`Com $u=1+\tfrac94t$, $du=\tfrac94dt$: $\displaystyle\int\sqrt{1+\tfrac94t}\,dt=\frac{8}{27}\left(1+\tfrac94t\right)^{3/2}$.`,
          r`De $0$ a $4$: $\dfrac{8}{27}\left(10^{3/2}-1\right)=\dfrac{8}{27}\left(10\sqrt{10}-1\right)$.`,
        ],
        answer: r`$\dfrac{8}{27}\left(10\sqrt{10}-1\right)$`,
        pitfalls: [r`Esquecer o $1$ dentro da raiz (ele vem do $x'(t)=1$).`],
        takeaway: r`**Gráfico $y=f(x)$:** $L=\int_a^b\sqrt{1+f'(x)^2}\,dx$.`,
      },
    ],
    [
      {
        statement: r`Parametrize a curva interseção do paraboloide $z=x^2+y^2$ com o plano $z=2x$.`,
        hint: r`Iguale os dois $z$ e complete quadrado.`,
        understand: r`A curva está nas duas superfícies; a projeção dela no plano $xy$ costuma ser uma circunferência.`,
        steps: [
          r`Igualando: $x^2+y^2=2x$, ou seja, $(x-1)^2+y^2=1$: circunferência de centro $(1,0)$ e raio $1$.`,
          r`$x=1+\cos t$ e $y=\sen t$.`,
          r`O $z$ vem do plano: $z=2x=2+2\cos t$.`,
        ],
        answer: r`$\gamma(t)=(1+\cos t,\ \sen t,\ 2+2\cos t)$, $0\le t\le2\pi$`,
        pitfalls: [
          r`Parametrizar $x^2+y^2=2x$ como se o centro fosse a origem.`,
        ],
        takeaway: r`**Interseção:** elimine o $z$, reconheça a curva no plano $xy$ e depois volte para achar o $z$.`,
      },
      {
        statement: r`Parametrize a interseção do cilindro $x^2+y^2=4$ com o plano $x+y+z=6$ e dê o vetor tangente em $t=0$.`,
        hint: r`O cilindro dá $x$ e $y$; o plano dá $z$.`,
        understand: r`Vetor tangente é $\gamma'(t)$ calculado no instante pedido.`,
        steps: [
          r`$x=2\cos t$, $y=2\sen t$ e $z=6-x-y=6-2\cos t-2\sen t$.`,
          r`$\gamma'(t)=(-2\sen t,\ 2\cos t,\ 2\sen t-2\cos t)$.`,
          r`Em $t=0$: $\gamma'(0)=(0,\ 2,\ -2)$, no ponto $\gamma(0)=(2,0,4)$.`,
        ],
        answer: r`$\gamma(t)=(2\cos t,\ 2\sen t,\ 6-2\cos t-2\sen t)$; $\gamma'(0)=(0,2,-2)$`,
        takeaway: r`**Tangente:** derive a parametrização coordenada a coordenada.`,
      },
    ],
    [
      {
        statement: r`Calcule o comprimento de $\gamma(t)=(e^t\cos t,\ e^t\sen t,\ e^t)$, $0\le t\le1$.`,
        hint: r`Ao somar os quadrados, os termos cruzados se cancelam.`,
        understand: r`É uma espiral que sobe num cone; a conta fica simples depois de expandir os quadrados.`,
        steps: [
          r`$\gamma'(t)=\big(e^t(\cos t-\sen t),\ e^t(\sen t+\cos t),\ e^t\big)$.`,
          r`$(\cos t-\sen t)^2+(\sen t+\cos t)^2=2$, então $|\gamma'(t)|^2=e^{2t}(2+1)=3e^{2t}$.`,
          r`$|\gamma'(t)|=\sqrt3\,e^t$ e $L=\displaystyle\int_0^1\sqrt3\,e^t\,dt=\sqrt3\,(e-1)$.`,
        ],
        answer: r`$\sqrt3\,(e-1)$`,
        pitfalls: [r`Derivar $e^t\cos t$ sem a regra do produto.`],
        takeaway: r`**Contas de módulo:** expanda os quadrados antes de tirar a raiz; muita coisa se cancela.`,
      },
    ],
  ],
  moreTopics: [],
};

export const linhaEscalar: Lesson = {
  slug: "integral-de-linha-caso-escalar",
  title: "Integral de Linha - Caso Escalar",
  summary:
    "Somar uma função ao longo de uma curva: massa de fios, comprimento e centro de massa.",
  goals: [
    "Calcular ∫_C f ds por uma parametrização",
    "Calcular massa e centro de massa de um fio",
    "Quebrar a curva em pedaços quando precisar",
  ],
  sections: [
    {
      id: "definicao",
      title: "A ideia e a fórmula",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo 1, $\int_a^b f(x)\,dx$ soma os valores de uma função ao longo de um segmento reto no eixo $x$. Mas e se você precisar somar uma grandeza ao longo de uma curva torta no plano ou no espaço — por exemplo, a massa total de um arame cuja espessura muda de ponto para ponto? É para isso que serve a **integral de linha escalar** $\int_C f\,ds$.`,
        },
        {
          type: "intuition",
          title: "Fatiando o fio em pedacinhos",
          text: r`Imagine cortar o fio $C$ em pedacinhos minúsculos de comprimento $ds$. Se a densidade linear no ponto $(x,y,z)$ é $f(x,y,z)$ (em gramas por centímetro), cada pedacinho tem massa aproximada $f(x,y,z)\,ds$. Somando tudo ao longo da curva obtemos $\int_C f\,ds$. E como vimos na aula anterior, numa parametrização $\gamma(t)$ um pedacinho de comprimento vale exatamente $ds=|\gamma'(t)|\,dt$.`,
        },
        {
          type: "formula",
          title: "Integral de linha de uma função (campo escalar)",
          text: r`$$\int_Cf\,ds=\int_a^bf(\gamma(t))\,|\gamma'(t)|\,dt$$`,
        },
        {
          type: "list",
          items: [
            r`**$f(\gamma(t))$:** você troca cada coordenada $(x,y,z)$ da função pela parametrização $\gamma(t)$.`,
            r`**$|\gamma'(t)|\,dt$:** é o pedaço de comprimento $ds$ — ele compensa o fato de a curva poder acelerar, inclinar ou dar voltas.`,
            r`**Caso particular $f=1$:** $\int_C 1\,ds$ devolve o próprio comprimento da curva $C$.`,
          ],
        },
        {
          type: "recipe",
          title: "Passo a passo para não errar nenhuma integral escalar",
          steps: [
            r`**Parametrize a curva $C$** por $\gamma(t)$, com $a\le t\le b$ (se $C$ tiver quinas, como um triângulo, separe um trecho por vez).`,
            r`**Calcule $ds=|\gamma'(t)|\,dt$** derivando $\gamma(t)$ e tirando o módulo.`,
            r`**Avalie $f$ na curva:** substitua $(x,y,z)=\gamma(t)$ em $f$ (dica: se a própria equação da curva simplificar $f$, use isso antes!).`,
            r`**Integre em $t$** de $a$ até $b$.`,
          ],
        },
        {
          type: "compare",
          title: "O que NÃO importa vs. O que você NUNCA pode esquecer",
          left: {
            label: "Orientação não importa",
            tone: "good",
            items: [
              r`Percorrer a curva ao contrário dá **exatamente o mesmo valor**, porque $ds=|\gamma'(t)|\,dt>0$ não tem sinal.`,
              r`Se a curva for formada por vários pedaços $C_1,C_2,\dots$, basta somar: $\int_C f\,ds=\int_{C_1}f\,ds+\int_{C_2}f\,ds+\dots$`,
            ],
          },
          right: {
            label: "Nunca troque ds por dx ou dt",
            tone: "bad",
            items: [
              r`Esquecer $|\gamma'(t)|$ é o erro número 1: sem ele você não está medindo ao longo da curva.`,
              r`Cuidado também com a raiz: em $\gamma(t)=(t,t^2)$, $ds=\sqrt{1+4t^2}\,dt$, e não $(1+2t)\,dt$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Integral escalar em um segmento",
          open: true,
          statement: r`Calcule $\displaystyle\int_C(x+y)\,ds$, onde $C$ é o segmento de $(0,0)$ até $(1,1)$.`,
          understand: r`Queremos somar a função $f(x,y)=x+y$ ao longo da diagonal do quadrado unitário, sem esquecer de multiplicar pelo fator de comprimento $ds=|\gamma'(t)|\,dt$.`,
          steps: [
            r`**Parametrize o segmento:** saindo de $(0,0)$ até $(1,1)$, temos $\gamma(t)=(t,t)$, com $0\le t\le1$.`,
            r`**Calcule $ds$:** derivando, $\gamma'(t)=(1,1)$, logo $|\gamma'(t)|=\sqrt{1^2+1^2}=\sqrt2$, ou seja, $ds=\sqrt2\,dt$.`,
            r`**Substitua na função:** sobre a curva, $x=t$ e $y=t$, então $f(\gamma(t))=t+t=2t$.`,
            r`**Resolva a integral em $t$:** $$\int_0^1 2t\sqrt2\,dt = \sqrt2\,\big[t^2\big]_0^1 = \sqrt2.$$`,
          ],
          answer: r`$\sqrt2$`,
          takeaway: r`Mesmo numa reta simples, o fator $|\gamma'(t)|$ aparece: aqui $\sqrt2$ veio da inclinação de $45^\circ$ do segmento.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Usando a equação da curva para simplificar",
          open: true,
          statement: r`Calcule $\displaystyle\int_C(x^2+y^2+z)\,ds$, onde $C$ é a circunferência $x^2+y^2=4$ situada no plano $z=3$.`,
          understand: r`Antes de substituir $\cos t$ e $\sen t$ direto na função, olhe para o integrando: a curva inteira satisfaz $x^2+y^2=4$ e $z=3$! Isso transforma $f$ em uma constante antes mesmo de parametrizar.`,
          steps: [
            r`**Simplifique $f$ sobre a curva:** em todo ponto de $C$, $x^2+y^2=4$ e $z=3$, portanto $f(x,y,z)=4+3=7$.`,
            r`**Parametrize $C$ para achar $ds$:** $\gamma(t)=(2\cos t,\ 2\sen t,\ 3)$, com $0\le t\le 2\pi$.`,
            r`**Calcule $|\gamma'(t)|$:** $\gamma'(t)=(-2\sen t,\ 2\cos t,\ 0)$, logo $|\gamma'(t)|=\sqrt{4\sen^2t+4\cos^2t+0}=2$, e $ds=2\,dt$.`,
            r`**Integre:** $$\int_0^{2\pi}7\cdot 2\,dt = 14\cdot 2\pi = 28\pi.$$`,
          ],
          answer: r`$28\pi$`,
          pitfalls: [
            r`Jogar $x=2\cos t$ e $y=2\sen t$ na função sem perceber que $x^2+y^2$ já vale $4$ o tempo todo.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se $\int_C f\,ds = 10$ quando percorremos um arco $C$ de $A$ até $B$, quanto vale $\int_{-C} f\,ds$ (percorrendo o mesmo arco ao contrário, de $B$ até $A$)?`,
          options: [
            {
              label: r`$-10$`,
              feedback: r`Atenção: quem troca de sinal ao inverter a orientação é a integral **vetorial** ($\int F\cdot d\mathbf r$). Na escalar, $ds=|\gamma'(t)|\,dt$ é sempre positivo.`,
            },
            {
              label: r`$10$`,
              correct: true,
              feedback: r`Isso mesmo! A massa de um fio ou o comprimento de um arco não mudam se você começa a medir de uma ponta ou da outra.`,
            },
          ],
        },
      ],
    },
    {
      id: "massa",
      title: "Massa e centro de massa de um fio",
      blocks: [
        {
          type: "text",
          text: r`A aplicação física mais clássica da integral de linha escalar é calcular a massa total e o ponto de equilíbrio (centro de massa) de um fio curvo cuja densidade linear $\delta(x,y,z)$ (massa por unidade de comprimento) pode variar ao longo do caminho.`,
        },
        {
          type: "formula",
          title: "Massa de um fio de densidade δ",
          text: r`$$M=\int_C\delta\,ds$$`,
        },
        {
          type: "formula",
          title: "Centro de massa de um fio",
          text: r`$$\bar x=\frac1M\int_Cx\,\delta\,ds,\qquad\bar y=\frac1M\int_Cy\,\delta\,ds,\qquad\bar z=\frac1M\int_Cz\,\delta\,ds$$ Cada coordenada é uma **média ponderada** das posições ao longo do fio, com peso dado pelo elemento de massa $dm=\delta\,ds$.`,
        },
        {
          type: "intuition",
          title: "Use a simetria para economizar contas",
          text: r`Se o desenho do fio é simétrico em relação a um eixo (por exemplo, o eixo $y$) e a densidade $\delta$ também é simétrica (como $\delta=1$ ou $\delta=x^2$), os dois lados se equilibram exatamente: você já pode afirmar $\bar x=0$ sem calcular a integral de $\bar x$ — só lembre de escrever na prova *"por simetria do fio e da densidade"*.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Massa de um fio em dois pedaços",
          open: true,
          statement: r`Um fio tem a forma da poligonal que vai de $(0,0)$ até $(2,0)$ e depois de $(2,0)$ até $(2,2)$, com densidade $\delta(x,y)=x+y$. Calcule a massa total do fio.`,
          understand: r`Como o fio faz uma dobra de $90^\circ$ em $(2,0)$, não há uma única fórmula suave para o caminho inteiro. Separamos em $C_1$ (horizontal) e $C_2$ (vertical), calculamos a massa de cada trecho e somamos.`,
          steps: [
            r`**Trecho $C_1$ de $(0,0)$ a $(2,0)$:** $\gamma_1(t)=(t,0)$ com $0\le t\le2$. Temos $\gamma_1'(t)=(1,0)$, $|\gamma_1'(t)|=1$ e $\delta(\gamma_1(t))=t+0=t$. Assim, $$M_1=\int_0^2 t\cdot 1\,dt = \left[\frac{t^2}{2}\right]_0^2 = 2.$$`,
            r`**Trecho $C_2$ de $(2,0)$ a $(2,2)$:** $\gamma_2(t)=(2,t)$ com $0\le t\le2$. Temos $\gamma_2'(t)=(0,1)$, $|\gamma_2'(t)|=1$ e $\delta(\gamma_2(t))=2+t$. Assim, $$M_2=\int_0^2 (2+t)\cdot 1\,dt = \left[2t+\frac{t^2}{2}\right]_0^2 = 4+2=6.$$`,
            r`**Some as massas:** $M=M_1+M_2=2+6=8$.`,
          ],
          answer: r`$8$`,
          takeaway: r`Curvas com quinas (triângulos, quadrados, poligonais) se resolvem parametrizando um segmento por vez e somando no final.`,
        },
        {
          type: "checkpoint",
          question: r`Um fio homogêneo ($\delta=1$) tem a forma do arco semicircular $x^2+y^2=9$, $y\ge0$. O centro de massa $(\bar x,\bar y)$ fica obrigatoriamente sobre o próprio fio?`,
          options: [
            {
              label: r`Sim, o centro de massa de qualquer objeto pertence ao objeto`,
              feedback: r`Cuidado! Pense num anel ou num bumerangue: o ponto de equilíbrio pode ficar no espaço vazio dentro da curva. Aqui $\bar y=\frac{6}{\pi}<3$, bem abaixo do topo $(0,3)$.`,
            },
            {
              label: r`Não, ele fica no interior do semicírculo, fora do fio`,
              correct: true,
              feedback: r`Exato! Por simetria $\bar x=0$, e como o arco se curva para cima, o centro de massa fica em $(0,\frac{6}{\pi})$, dentro da região semicircular.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_Cy\,ds$, onde $C$ é a semicircunferência $x^2+y^2=4$, $y\ge0$.`,
        hint: r`$\gamma(t)=(2\cos t,\ 2\sen t)$, $0\le t\le\pi$.`,
        understand: r`Troque $y$ por $y(t)$ e $ds$ por $|\gamma'(t)|\,dt$.`,
        steps: [
          r`$\gamma'(t)=(-2\sen t,\ 2\cos t)$ e $|\gamma'(t)|=2$.`,
          r`$\displaystyle\int_0^\pi2\sen t\cdot2\,dt=4\big[-\cos t\big]_0^\pi=8$.`,
        ],
        answer: r`$8$`,
        takeaway: r`**Circunferência de raio $R$:** $ds=R\,dt$.`,
      },
      {
        statement: r`Calcule $\displaystyle\int_C(x^2+y^2)\,ds$, onde $C$ é a circunferência $x^2+y^2=9$.`,
        hint: r`Na curva, $x^2+y^2$ é sempre $9$.`,
        understand: r`Quando a função é constante sobre a curva, a integral é essa constante vezes o comprimento.`,
        steps: [
          r`Sobre $C$, $x^2+y^2=9$.`,
          r`O comprimento de $C$ é $2\pi\cdot3=6\pi$.`,
          r`$\displaystyle\int_C9\,ds=9\cdot6\pi=54\pi$.`,
        ],
        answer: r`$54\pi$`,
        takeaway: r`**Use a equação da curva** para simplificar $f$ antes de integrar.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_Cz\,ds$ na hélice $\gamma(t)=(\cos t,\ \sen t,\ t)$, $0\le t\le2\pi$.`,
        hint: r`$|\gamma'(t)|=\sqrt2$.`,
        understand: r`Mesma receita, agora em três dimensões.`,
        steps: [
          r`$z(t)=t$ e $|\gamma'(t)|=\sqrt{\sen^2t+\cos^2t+1}=\sqrt2$.`,
          r`$\displaystyle\int_0^{2\pi}t\sqrt2\,dt=\sqrt2\cdot\frac{(2\pi)^2}{2}=2\sqrt2\,\pi^2$.`,
        ],
        answer: r`$2\sqrt2\,\pi^2$`,
        takeaway: r`**Em 3D é igual:** $ds=|\gamma'(t)|\,dt$ com as três coordenadas.`,
      },
      {
        statement: r`Um fio tem a forma do segmento de $(0,0,0)$ até $(1,2,2)$ e densidade $\delta(x,y,z)=x+y+z$. Ache a massa.`,
        hint: r`$\gamma(t)=(t,2t,2t)$.`,
        understand: r`Massa é $\int_C\delta\,ds$.`,
        steps: [
          r`$\gamma'(t)=(1,2,2)$ e $|\gamma'(t)|=3$.`,
          r`$\delta(\gamma(t))=t+2t+2t=5t$.`,
          r`$M=\displaystyle\int_0^15t\cdot3\,dt=\frac{15}{2}$.`,
        ],
        answer: r`$\dfrac{15}{2}$`,
        takeaway: r`**Massa de fio** = integral de linha escalar da densidade.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_Cx\,ds$, onde $C$ é a parábola $y=x^2$ de $(0,0)$ até $(1,1)$.`,
        hint: r`$\gamma(t)=(t,t^2)$ e substituição $u=1+4t^2$.`,
        understand: r`O $ds$ traz uma raiz; a função $x$ ajuda na substituição.`,
        steps: [
          r`$\gamma'(t)=(1,2t)$ e $|\gamma'(t)|=\sqrt{1+4t^2}$.`,
          r`$\displaystyle\int_0^1t\sqrt{1+4t^2}\,dt$; com $u=1+4t^2$, $du=8t\,dt$: $\dfrac18\displaystyle\int_1^5\sqrt u\,du=\frac{1}{12}\big[u^{3/2}\big]_1^5$.`,
          r`$=\dfrac{5\sqrt5-1}{12}$.`,
        ],
        answer: r`$\dfrac{5\sqrt5-1}{12}$`,
        pitfalls: [
          r`Usar $dx$ no lugar de $ds$ (isso ignora a inclinação da curva).`,
        ],
        takeaway: r`**$ds\neq dx$:** sempre inclua $|\gamma'(t)|$.`,
      },
      {
        statement: r`Ache o centro de massa de um fio homogêneo (densidade $1$) com a forma da semicircunferência $x^2+y^2=1$, $y\ge0$.`,
        hint: r`Por simetria, $\bar x=0$.`,
        understand: r`Centro de massa é a média das coordenadas, pesada pela densidade, ao longo do fio.`,
        steps: [
          r`$\gamma(t)=(\cos t,\sen t)$, $0\le t\le\pi$, $|\gamma'(t)|=1$. A massa é o comprimento: $M=\pi$.`,
          r`$\displaystyle\int_Cy\,ds=\int_0^\pi\sen t\,dt=2$, então $\bar y=\dfrac2\pi$.`,
          r`A curva é simétrica em relação ao eixo $y$: $\bar x=0$.`,
        ],
        answer: r`$\left(0,\ \dfrac2\pi\right)$`,
        pitfalls: [
          r`Achar que o centro de massa está sobre o fio: $(0,\frac2\pi)$ fica dentro do semicírculo.`,
        ],
        takeaway: r`**Centro de massa:** $\bar x=\frac1M\int x\,\delta\,ds$; use simetria para zerar coordenadas.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_C(x+y)\,ds$, onde $C$ é a borda do triângulo de vértices $(0,0)$, $(1,0)$ e $(0,1)$.`,
        hint: r`Três segmentos, três integrais.`,
        understand: r`Curva feita de pedaços: integre em cada um e some. A orientação não importa no caso escalar.`,
        steps: [
          r`**De $(0,0)$ a $(1,0)$:** $\gamma=(t,0)$, $ds=dt$: $\displaystyle\int_0^1t\,dt=\frac12$.`,
          r`**De $(1,0)$ a $(0,1)$:** $\gamma=(1-t,t)$, $ds=\sqrt2\,dt$, e $x+y=1$: $\displaystyle\int_0^1\sqrt2\,dt=\sqrt2$.`,
          r`**De $(0,1)$ a $(0,0)$:** $x+y=y$ e, pela simetria com o primeiro lado, dá $\dfrac12$.`,
          r`Total: $\dfrac12+\sqrt2+\dfrac12=1+\sqrt2$.`,
        ],
        answer: r`$1+\sqrt2$`,
        takeaway: r`**Curva por pedaços:** uma parametrização por lado, depois some.`,
      },
    ],
  ],
  moreTopics: [],
};

export const linhaVetorial: Lesson = {
  slug: "integral-de-linha-caso-vetorial",
  title: "Integral de Linha - Caso Vetorial",
  summary: "Trabalho de um campo de forças ao longo de uma curva orientada.",
  goals: [
    "Calcular ∫_C F·dr por uma parametrização",
    "Usar a notação ∫ P dx + Q dy + R dz",
    "Entender o efeito da orientação",
  ],
  sections: [
    {
      id: "trabalho",
      title: "Trabalho de um campo",
      blocks: [
        {
          type: "text",
          text: r`Na aula anterior, integramos uma função escalar $f$ (um número em cada ponto). Agora o cenário muda: temos um **campo vetorial** $F(x,y,z)=(P,Q,R)$ — pense em uma correnteza de água, vento ou uma força empurrando uma partícula enquanto ela percorre uma curva orientada $C$. Queremos calcular o **trabalho** realizado por essa força durante o trajeto.`,
        },
        {
          type: "intuition",
          title: "Só conta o que empurra na direção do trilho",
          text: r`Imagine um carrinho preso a um trilho curvo. Se você empurrar o carrinho de lado (perpendicular ao trilho), ele não ganha velocidade para frente — essa componente não faz trabalho. O que realiza trabalho num deslocamento minúsculo $d\mathbf r$ é apenas a projeção da força $F$ ao longo do movimento, medida pelo **produto escalar** $F\cdot d\mathbf r$. Se o campo empurra a favor, o trabalho é positivo; se empurra contra, é negativo.`,
        },
        {
          type: "formula",
          title: "Integral de linha de um campo vetorial",
          text: r`$$\int_CF\cdot d\mathbf r=\int_a^bF(\gamma(t))\cdot\gamma'(t)\,dt$$ Aqui $d\mathbf r=\gamma'(t)\,dt$ traz o vetor velocidade com direção e sentido — repare que **não** há módulo $|\gamma'(t)|$.`,
        },
        {
          type: "formula",
          title: "A mesma integral na notação de diferenciais",
          text: r`$$\int_CF\cdot d\mathbf r=\int_CP\,dx+Q\,dy+R\,dz,\quad\text{com }dx=x'(t)\,dt,\ dy=y'(t)\,dt,\ dz=z'(t)\,dt$$ Basta abrir o produto escalar $(P,Q,R)\cdot(x'(t),y'(t),z'(t))\,dt$.`,
        },
        {
          type: "compare",
          title: "Integral Escalar vs. Integral Vetorial (não confunda!)",
          left: {
            label: "Caso Escalar ∫_C f ds",
            tone: "neutral",
            items: [
              r`O integrando é uma função escalar $f$.`,
              r`Usa o módulo $|\gamma'(t)|\,dt$ (raiz quadrada).`,
              r`A orientação da curva **não** altera o resultado.`,
            ],
          },
          right: {
            label: "Caso Vetorial ∫_C F·dr",
            tone: "good",
            items: [
              r`O integrando é um campo de vetores $F=(P,Q,R)$.`,
              r`Usa o produto escalar $F(\gamma(t))\cdot\gamma'(t)\,dt$ (**sem** módulo).`,
              r`Inverter o sentido da curva **troca o sinal** ($\int_{-C}F\cdot d\mathbf r=-\int_C F\cdot d\mathbf r$).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Aqui a orientação **importa muito**: se o enunciado pede a curva de $A$ até $B$, sua parametrização deve começar em $A$ (em $t=a$) e terminar em $B$ (em $t=b$). Parametrizar ao contrário troca o sinal da resposta.`,
        },
        {
          type: "recipe",
          title: "Roteiro para calcular ∫_C F·dr",
          steps: [
            r`**Parametrize $C$ no sentido pedido** com $\gamma(t)$, $a\le t\le b$, e confira se $\gamma(a)$ é mesmo o ponto inicial.`,
            r`**Calcule $\gamma'(t)$** (ou diretamente $dx=x'(t)\,dt$, $dy=y'(t)\,dt$, $dz=z'(t)\,dt$).`,
            r`**Substitua $(x,y,z)=\gamma(t)$ no campo $F$** e faça o produto escalar $F(\gamma(t))\cdot\gamma'(t)$.`,
            r`**Integre em $t$** de $a$ até $b$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Trabalho pela definição vetorial",
          open: true,
          statement: r`Calcule $\displaystyle\int_CF\cdot d\mathbf r$ para $F(x,y)=(y,x)$ e $C$ a parábola $y=x^2$ de $(0,0)$ até $(1,1)$.`,
          understand: r`Como a curva é o gráfico $y=x^2$ andando da esquerda para a direita ($x=0$ até $x=1$), usar $x=t$ já dá a orientação certa.`,
          steps: [
            r`**Parametrize no sentido pedido:** $\gamma(t)=(t,t^2)$, com $0\le t\le1$. Conferindo: $\gamma(0)=(0,0)$ e $\gamma(1)=(1,1)$.`,
            r`**Ache a velocidade $\gamma'(t)$:** $\gamma'(t)=(1,2t)$.`,
            r`**Avalie $F$ sobre a curva:** como $F=(y,x)$, trocando $x=t$ e $y=t^2$ fica $F(\gamma(t))=(t^2,t)$.`,
            r`**Faça o produto escalar e integre:** $$F(\gamma(t))\cdot\gamma'(t)=t^2\cdot 1+t\cdot 2t=3t^2 \implies \int_0^1 3t^2\,dt=\big[t^3\big]_0^1=1.$$`,
          ],
          answer: r`$1$`,
          pitfalls: [
            r`Inverter as componentes de $F$: como $F=(y,x)$, na parábola $y=x^2$ ele vira $(t^2,t)$, e não $(t,t^2)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Usando a notação P dx + Q dy",
          open: true,
          statement: r`Calcule $\displaystyle\int_C y\,dx - x\,dy$, onde $C$ é o arco de circunferência $x^2+y^2=4$ no primeiro quadrante, indo de $(2,0)$ até $(0,2)$.`,
          understand: r`A expressão $y\,dx-x\,dy$ é a integral vetorial do campo $F=(y,-x)$. Sair de $(2,0)$ e chegar em $(0,2)$ pelo primeiro quadrante corresponde ao ângulo $t$ crescendo de $0$ até $\frac{\pi}{2}$ (anti-horário).`,
          steps: [
            r`**Parametrize no sentido certo:** $x=2\cos t$, $y=2\sen t$, para $0\le t\le\frac{\pi}{2}$.`,
            r`**Calcule os diferenciais:** $dx=-2\sen t\,dt$ e $dy=2\cos t\,dt$.`,
            r`**Substitua tudo em $y\,dx-x\,dy$:** $$(2\sen t)(-2\sen t\,dt)-(2\cos t)(2\cos t\,dt)=-4(\sen^2t+\cos^2t)\,dt=-4\,dt.$$`,
            r`**Integre de $0$ até $\frac{\pi}{2}$:** $$\int_0^{\pi/2}(-4)\,dt=-4\cdot\frac{\pi}{2}=-2\pi.$$`,
          ],
          answer: r`$-2\pi$`,
          takeaway: r`O resultado deu negativo porque o campo $(y,-x)$ gira no sentido horário enquanto percorremos o arco no sentido anti-horário — a força atrapalha o movimento.`,
        },
        {
          type: "checkpoint",
          question: r`Se em todos os pontos de uma curva $C$ o campo $F$ for perpendicular ao vetor velocidade $\gamma'(t)$, quanto vale $\int_C F\cdot d\mathbf r$?`,
          options: [
            {
              label: r`Depende do comprimento da curva $C$`,
              feedback: r`Não depende! Se $F$ é sempre perpendicular a $\gamma'(t)$, o produto escalar $F(\gamma(t))\cdot\gamma'(t)$ é zero em cada instante $t$.`,
            },
            {
              label: r`$0$`,
              correct: true,
              feedback: r`Exato! Como $F(\gamma(t))\cdot\gamma'(t)=0$ para todo $t$, a integral vale $0$. Força perpendicular ao deslocamento não realiza trabalho.`,
            },
          ],
        },
      ],
    },
    {
      id: "caminho",
      title: "O caminho importa (em geral)",
      blocks: [
        {
          type: "text",
          text: r`Uma dúvida natural aparece logo: se ligarmos os mesmos dois pontos $A$ e $B$ por duas curvas diferentes $C_1$ e $C_2$, o trabalho $\int_C F\cdot d\mathbf r$ dá o mesmo resultado? **Em geral, não!**`,
        },
        {
          type: "intuition",
          title: "Pense no atrito vs. na gravidade",
          text: r`Quando você arrasta uma caixa pesada sobre o chão com atrito de $A$ até $B$, dar uma volta maior pela sala gasta muito mais trabalho do que ir em linha reta — para o atrito, o caminho importa. Já para a gravidade, subir uma rampa longa ou pegar o elevador dá o mesmo trabalho, porque só importa a diferença de altura.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Dois caminhos, dois resultados diferentes",
          open: true,
          statement: r`Calcule $\displaystyle\int_C y\,dx$ de $(0,0)$ até $(1,1)$ por dois caminhos: (a) o segmento $y=x$ e (b) a parábola $y=x^2$.`,
          understand: r`Os dois caminhos têm exatamente o mesmo ponto inicial $(0,0)$ e final $(1,1)$, e a integral corresponde ao campo $F=(y,0)$. Vamos calcular ambos para comparar.`,
          steps: [
            r`**(a) Pelo segmento $y=x$:** $\gamma_1(t)=(t,t)$, $0\le t\le1$, logo $dx=dt$ e $y=t$. A integral vale $\displaystyle\int_0^1 t\,dt=\frac{1}{2}$.`,
            r`**(b) Pela parábola $y=x^2$:** $\gamma_2(t)=(t,t^2)$, $0\le t\le1$, logo $dx=dt$ e $y=t^2$. A integral vale $\displaystyle\int_0^1 t^2\,dt=\frac{1}{3}$.`,
          ],
          answer: r`(a) $\dfrac{1}{2}$; (b) $\dfrac{1}{3}$. Os valores diferem porque o caminho importa.`,
          takeaway: r`Os campos especiais em que o trabalho **não** depende do caminho são os **campos conservativos** (veremos na aula 10).`,
        },
        {
          type: "checkpoint",
          question: r`Se $\int_{C_1} F\cdot d\mathbf r = 5$ ao longo de uma curva $C_1$ de $A$ até $B$, podemos afirmar que $\int_{C_2} F\cdot d\mathbf r = 5$ para qualquer outra curva $C_2$ de $A$ até $B$?`,
          options: [
            {
              label: r`Sim, pois os pontos inicial e final são os mesmos`,
              feedback: r`Cuidado! Isso só é verdade quando $F$ é um **campo conservativo**. Para um campo qualquer, mudar o caminho costuma mudar o valor da integral.`,
            },
            {
              label: r`Não, em geral o trabalho depende da curva escolhida`,
              correct: true,
              feedback: r`Perfeito! Só podemos trocar de curva sem mudar o resultado quando sabemos que o campo é conservativo.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_CF\cdot d\mathbf r$ para $F(x,y)=(x,y)$ e $C$ o segmento de $(0,0)$ até $(1,2)$.`,
        hint: r`$\gamma(t)=(t,2t)$.`,
        understand: r`Produto escalar do campo com a velocidade, integrado no tempo.`,
        steps: [
          r`$\gamma'(t)=(1,2)$ e $F(\gamma(t))=(t,2t)$.`,
          r`$F\cdot\gamma'=t+4t=5t$, e $\displaystyle\int_0^15t\,dt=\frac52$.`,
        ],
        answer: r`$\dfrac52$`,
        takeaway: r`**Receita:** $F(\gamma(t))\cdot\gamma'(t)$, depois integre em $t$.`,
      },
      {
        statement: r`Calcule $\displaystyle\oint_C-y\,dx+x\,dy$, onde $C$ é a circunferência unitária no sentido anti-horário.`,
        hint: r`$x=\cos t$, $y=\sen t$.`,
        understand: r`$dx=x'(t)\,dt$ e $dy=y'(t)\,dt$.`,
        steps: [
          r`$dx=-\sen t\,dt$ e $dy=\cos t\,dt$.`,
          r`$-y\,dx+x\,dy=(\sen^2t+\cos^2t)\,dt=dt$.`,
          r`$\displaystyle\int_0^{2\pi}dt=2\pi$.`,
        ],
        answer: r`$2\pi$`,
        takeaway: r`**Notação $P\,dx+Q\,dy$:** troque $dx$ e $dy$ pelas derivadas da parametrização.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_Cy^2\,dx+x\,dy$, onde $C$ é a parábola $y=x^2$ de $(0,0)$ até $(1,1)$.`,
        hint: r`$\gamma(t)=(t,t^2)$.`,
        understand: r`$P=y^2$ e $Q=x$, sobre a parábola.`,
        steps: [
          r`$dx=dt$ e $dy=2t\,dt$; $y^2=t^4$ e $x=t$.`,
          r`$\displaystyle\int_0^1\big(t^4+2t^2\big)\,dt=\frac15+\frac23=\frac{13}{15}$.`,
        ],
        answer: r`$\dfrac{13}{15}$`,
        takeaway: r`**Substitua tudo em $t$** antes de integrar.`,
      },
      {
        statement: r`Calcule o trabalho de $F(x,y,z)=(x,y,z)$ ao longo da hélice $\gamma(t)=(\cos t,\ \sen t,\ t)$, $0\le t\le2\pi$.`,
        hint: r`Os termos em $\sen t\cos t$ se cancelam.`,
        understand: r`Trabalho é $\int F\cdot d\mathbf r$.`,
        steps: [
          r`$\gamma'(t)=(-\sen t,\cos t,1)$ e $F(\gamma(t))=(\cos t,\sen t,t)$.`,
          r`$F\cdot\gamma'=-\cos t\sen t+\sen t\cos t+t=t$.`,
          r`$\displaystyle\int_0^{2\pi}t\,dt=2\pi^2$.`,
        ],
        answer: r`$2\pi^2$`,
        takeaway: r`**Trabalho = integral de linha vetorial.**`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\oint_CF\cdot d\mathbf r$ para $F=(y,-x)$ e $C$ a circunferência de raio $2$ centrada na origem, no sentido anti-horário.`,
        hint: r`O campo gira no sentido horário.`,
        understand: r`Campo e movimento em sentidos opostos dão trabalho negativo.`,
        steps: [
          r`$\gamma(t)=(2\cos t,2\sen t)$, $\gamma'(t)=(-2\sen t,2\cos t)$.`,
          r`$F(\gamma(t))=(2\sen t,-2\cos t)$ e $F\cdot\gamma'=-4\sen^2t-4\cos^2t=-4$.`,
          r`$\displaystyle\int_0^{2\pi}(-4)\,dt=-8\pi$.`,
        ],
        answer: r`$-8\pi$`,
        pitfalls: [r`Achar que trabalho é sempre positivo.`],
        takeaway: r`**Sinal:** positivo quando o campo ajuda o movimento, negativo quando atrapalha.`,
      },
      {
        statement: r`Calcule $\displaystyle\int_Cy\,dx$ de $(0,0)$ até $(1,1)$ (a) pelo segmento $y=x$ e (b) pela parábola $y=x^2$. O resultado depende do caminho?`,
        hint: r`Use $x=t$ nos dois casos.`,
        understand: r`Mesmos pontos de início e fim, caminhos diferentes.`,
        steps: [
          r`**(a)** $\gamma=(t,t)$: $\displaystyle\int_0^1t\,dt=\frac12$.`,
          r`**(b)** $\gamma=(t,t^2)$: $\displaystyle\int_0^1t^2\,dt=\frac13$.`,
          r`Os valores são diferentes: este campo, $F=(y,0)$, não é conservativo.`,
        ],
        answer: r`(a) $\frac12$; (b) $\frac13$. Depende do caminho.`,
        takeaway: r`**Em geral o caminho importa.** Quando não importa, o campo é conservativo (aula 10).`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_CF\cdot d\mathbf r$ para $F=(yz,\ xz,\ xy)$ e $C$ dada por $\gamma(t)=(t,t^2,t^3)$, $0\le t\le1$.`,
        hint: r`Depois de substituir, cada termo vira um múltiplo de $t^5$.`,
        understand: r`Conta direta, mas fique de olho: o resultado é $xyz$ no ponto final, uma prévia de campo conservativo.`,
        steps: [
          r`$\gamma'(t)=(1,2t,3t^2)$ e $F(\gamma(t))=(t^5,\ t^4,\ t^3)$.`,
          r`$F\cdot\gamma'=t^5+2t^5+3t^5=6t^5$.`,
          r`$\displaystyle\int_0^16t^5\,dt=1$.`,
          r`Repare: $F=\nabla(xyz)$ e $xyz$ vale $1$ em $(1,1,1)$ e $0$ em $(0,0,0)$.`,
        ],
        answer: r`$1$`,
        takeaway: r`**Se $F$ é um gradiente**, a integral é a diferença do potencial nas pontas (aula 10).`,
      },
    ],
  ],
  moreTopics: [],
};

export const green: Lesson = {
  slug: "teorema-de-green",
  title: "Teorema de Green",
  summary:
    "Trocar a integral numa curva fechada do plano por uma integral dupla na região de dentro.",
  goals: [
    "Aplicar o Teorema de Green com a orientação certa",
    "Calcular áreas por integral de linha",
    "Reconhecer quando Green não pode ser usado",
  ],
  sections: [
    {
      id: "enunciado",
      title: "O teorema",
      blocks: [
        {
          type: "text",
          text: r`Calcular uma integral de linha numa curva fechada feita de vários lados (como um quadrado ou um triângulo) dá trabalho porque exige parametrizar cada lado separado. O **Teorema de Green** é a grande ponte do plano $\mathbb R^2$: ele troca uma integral na **borda** $C$ por uma integral dupla na **região de dentro** $D$ — e também funciona ao contrário!`,
        },
        {
          type: "intuition",
          title: "Por que a borda enxerga o que acontece lá dentro?",
          text: r`Imagine fatiar a região $D$ em milhares de quadradinhos bem pequenos e calcular a circulação do campo ao redor de cada um. Nas paredes internas compartilhadas por dois quadradinhos vizinhos, um anda para cima e o outro anda para baixo — todas as paredes internas **se cancelam**! No fim, só sobra a integral na borda externa $C$. E o giro microscópico em cada quadradinho é medido exatamente por $\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}$.`,
        },
        {
          type: "formula",
          title: "Teorema de Green",
          text: r`$$\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$$ Válido quando $C$ é uma curva fechada simples no plano, borda de $D$, percorrida no **sentido positivo** (andando sobre $C$, a região $D$ fica à esquerda — para regiões sem buracos, é o sentido anti-horário) e $P,Q$ têm derivadas parciais contínuas em toda a região $D$.`,
        },
        {
          type: "recipe",
          title: "Como aplicar Green sem cair em armadilhas",
          steps: [
            r`**Confira se $C$ é fechada no plano $\mathbb R^2$:** se for uma curva aberta, Green não vale direto.`,
            r`**Cheque se $P$ e $Q$ são bem comportados em todo $D$:** se houver divisão por zero ou ponto indefinido **dentro** da região (como $\frac{1}{x^2+y^2}$ contendo a origem), você **não** pode aplicar o teorema simples.`,
            r`**Verifique a orientação:** anti-horário é positivo ($+$); se a curva for **horária**, aplique Green e coloque um sinal de **menos** ($-$) na frente.`,
            r`**Calcule $Q_x-P_y$** na ordem certa e resolva a integral dupla sobre $D$.`,
          ],
        },
        {
          type: "compare",
          title: "Quando Green vale vs. Quando é proibido",
          left: {
            label: "Pode aplicar Green",
            tone: "good",
            items: [
              r`Curva fechada simples no plano $\mathbb R^2$ (circunferência, elipse, borda de polígono).`,
              r`$P$ e $Q$ têm derivadas contínuas em toda a região $D$ cercada por $C$.`,
              r`Orientação anti-horária (ou horária multiplicando o resultado por $-1$).`,
            ],
          },
          right: {
            label: "Proibido usar direto",
            tone: "bad",
            items: [
              r`Curva **aberta** (de $A$ até $B\ne A$).`,
              r`Campo com ponto indefinido **dentro** de $D$ (ex.: origem dentro do disco para $\frac{-y}{x^2+y^2}$).`,
              r`Curva no espaço 3D (aí a ferramenta será o Teorema de Stokes).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Atenção máxima à ordem das derivadas: é **$Q_x-P_y$** (derivada de quem acompanha $dy$ em relação a $x$, menos derivada de quem acompanha $dx$ em relação a $y$). Inverter a ordem troca o sinal da resposta.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Trocando a linha por uma integral dupla fácil",
          open: true,
          statement: r`Calcule $\displaystyle\oint_C(x^2-y)\,dx+x\,dy$, onde $C$ é a circunferência unitária $x^2+y^2=1$ no sentido anti-horário.`,
          understand: r`$C$ é fechada, está no sentido anti-horário (positivo), e $P=x^2-y$, $Q=x$ são polinômios definidos em todo o disco $D: x^2+y^2\le1$. Green se aplica perfeitamente.`,
          steps: [
            r`**Identifique $P$ e $Q$:** $P=x^2-y$ (multiplica $dx$) e $Q=x$ (multiplica $dy$).`,
            r`**Calcule as derivadas cruzadas:** $\dfrac{\partial Q}{\partial x}=1$ e $\dfrac{\partial P}{\partial y}=-1$.`,
            r`**Monte $Q_x-P_y$:** $1-(-1)=2$.`,
            r`**Integre na região $D$ (disco de raio $1$):** $$\iint_D 2\,dA = 2\cdot\text{Área}(D) = 2\cdot\pi\cdot 1^2 = 2\pi.$$`,
          ],
          answer: r`$2\pi$`,
          takeaway: r`Quando $Q_x-P_y$ dá uma constante $k$, a integral dupla é simplesmente $k\cdot\text{Área}(D)$ — nem precisa calcular limites de integração.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Quando a integral de linha parece impossível (e é horária!)",
          open: true,
          statement: r`Calcule $\displaystyle\oint_C(3y+e^{\sen x})\,dx+(7x+\sqrt{y^4+1})\,dy$, onde $C$ é a borda do retângulo $[0,2]\times[0,3]$ no sentido **horário**.`,
          understand: r`Integrar $e^{\sen x}$ e $\sqrt{y^4+1}$ diretamente pelos quatro lados do retângulo seria impossível por primitivas elementares. Mas $P$ e $Q$ são suaves no retângulo inteiro, então Green elimina as partes feias nas derivadas cruzadas. Só lembre de ajustar o sinal pelo sentido **horário**.`,
          steps: [
            r`**Calcule $Q_x$ e $P_y$:** em $Q=7x+\sqrt{y^4+1}$, derivando em $x$ a parte em $y$ zera, logo $Q_x=7$. Em $P=3y+e^{\sen x}$, derivando em $y$ a parte em $x$ zera, logo $P_y=3$.`,
            r`**Subtraia:** $Q_x-P_y=7-3=4$.`,
            r`**Ajuste o sinal da orientação:** como $C$ é **horária** (negativa), colocamos um sinal de menos na frente: $$-\iint_D 4\,dA = -4\cdot\text{Área}([0,2]\times[0,3]) = -4\cdot(2\cdot 3) = -24.$$`,
          ],
          answer: r`$-24$`,
          pitfalls: [
            r`Esquecer o sinal de menos do sentido horário e responder $+24$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Queremos calcular $\oint_C 2y\,dx+5x\,dy$ na circunferência de raio $2$ percorrida no sentido **horário**. Qual é o resultado?`,
          options: [
            {
              label: r`$12\pi$`,
              feedback: r`Você calculou certo $Q_x-P_y=5-2=3$ e a área $4\pi$, mas esqueceu que a curva está no sentido **horário**, que troca o sinal de Green!`,
            },
            {
              label: r`$-12\pi$`,
              correct: true,
              feedback: r`Perfeito! $Q_x-P_y=5-2=3$ e a área do disco é $4\pi$; como o sentido é horário, o resultado é $-3\cdot 4\pi=-12\pi$.`,
            },
            {
              label: r`$-28\pi$`,
              feedback: r`Cuidado com a fórmula de Green: o integrando é $Q_x-P_y$ (subtração, $5-2=3$), não $Q_x+P_y$.`,
            },
          ],
        },
      ],
    },
    {
      id: "area",
      title: "Área por integral de linha",
      blocks: [
        {
          type: "text",
          text: r`O Teorema de Green também funciona na mão inversa: como $\text{Área}(D)=\iint_D 1\,dA$, basta escolher qualquer par $(P,Q)$ que tenha $Q_x-P_y=1$ para transformar o cálculo de uma **área** em uma **integral de linha na borda**.`,
        },
        {
          type: "formula",
          title: "Área de D por Green (C anti-horária)",
          text: r`$$\text{Área}(D)=\oint_Cx\,dy=-\oint_Cy\,dx=\frac12\oint_C(x\,dy-y\,dx)$$ Confira cada escolha: para $(0,x)$ temos $Q_x-P_y=1-0=1$; para $(-y,0)$ temos $0-(-1)=1$; para $(-y/2,x/2)$ temos $\frac12-(-\frac12)=1$.`,
        },
        {
          type: "intuition",
          title: "Qual das três fórmulas escolher?",
          text: r`Todas dão exatamente o mesmo valor, então escolha a que simplificar mais a conta: em curvas poligonais ou gráficos, $\oint x\,dy$ costuma zerar segmentos horizontais (onde $dy=0$); já em elipses e curvas com $\cos t$ e $\sen t$, a forma simétrica $\frac12\oint(x\,dy-y\,dx)$ faz aparecer $\cos^2t+\sen^2t=1$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Área da elipse por Green",
          open: true,
          statement: r`Use $\text{Área}(D)=\frac12\oint_C(x\,dy-y\,dx)$ para calcular a área da elipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ ($a,b>0$).`,
          understand: r`A borda da elipse no sentido anti-horário é $\gamma(t)=(a\cos t,\ b\sen t)$ com $0\le t\le2\pi$. A fórmula simétrica vai eliminar as funções trigonométricas.`,
          steps: [
            r`**Calcule $dx$ e $dy$:** de $x=a\cos t$ e $y=b\sen t$, temos $dx=-a\sen t\,dt$ e $dy=b\cos t\,dt$.`,
            r`**Monte $x\,dy-y\,dx$:** $$(a\cos t)(b\cos t\,dt)-(b\sen t)(-a\sen t\,dt)=ab(\cos^2t+\sen^2t)\,dt=ab\,dt.$$`,
            r`**Integre de $0$ a $2\pi$:** $$\text{Área}(D)=\frac12\int_0^{2\pi}ab\,dt=\frac12\cdot 2\pi ab=\pi ab.$$`,
          ],
          answer: r`$\pi ab$`,
          takeaway: r`Quando $a=b=R$, recuperamos a área do disco $\pi R^2$.`,
        },
      ],
    },
    {
      id: "buracos",
      title: "Regiões com buracos",
      blocks: [
        {
          type: "text",
          text: r`E se a região $D$ tiver um ou mais buracos (como o anel $1\le x^2+y^2\le4$)? O Teorema de Green continua valendo desde que você respeite a regra fundamental da **região $D$ sempre à esquerda** de quem caminha sobre a borda:`,
        },
        {
          type: "list",
          items: [
            r`**Borda externa ($C_{\text{ext}}$):** orientada no sentido **anti-horário** (assim $D$ fica à esquerda).`,
            r`**Bordas dos buracos ($C_{\text{int}}$):** orientadas no sentido **horário** (assim o buraco fica à direita e a região $D$ continua à esquerda!).`,
          ],
        },
        {
          type: "formula",
          title: "Green em região com buraco",
          text: r`$$\oint_{C_{\text{ext}}}P\,dx+Q\,dy+\oint_{C_{\text{int}}}P\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$$`,
        },
        {
          type: "intuition",
          title: "Bônus de prova: o truque da deformação de curvas",
          text: r`Se **$Q_x-P_y=0$** no anel inteiro (mesmo que o campo exploda lá dentro do buraco!), a integral dupla dá $0$. Isso significa que a integral na curva de fora (anti-horária) é **igual** à integral na curva de dentro (também anti-horária, pois inverter o horário da fórmula troca o sinal)! Ou seja, você pode trocar uma curva fechada feia ao redor do buraco por uma circunferência fácil ao redor dele.`,
        },
        {
          type: "checkpoint",
          question: r`No anel $D: 1\le x^2+y^2\le4$, qual deve ser a orientação positiva da borda completa $\partial D$ para aplicar o Teorema de Green?`,
          options: [
            {
              label: r`Ambas as circunferências no sentido anti-horário`,
              feedback: r`Se você andar na circunferência interna ($r=1$) no sentido anti-horário, quem fica à sua esquerda é o buraco vazio, e não o anel $D$.`,
            },
            {
              label: r`Externa ($r=2$) anti-horária e interna ($r=1$) horária`,
              correct: true,
              feedback: r`Exato! Assim a região $D$ (o anel) fica sempre à sua esquerda ao percorrer tanto a borda externa quanto a interna.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Use Green para calcular $\displaystyle\oint_Cxy\,dx+x^2\,dy$, com $C$ a borda do quadrado $[0,1]\times[0,1]$ no sentido anti-horário.`,
        hint: r`$Q_x-P_y=2x-x$.`,
        understand: r`Em vez de quatro segmentos, uma integral dupla no quadrado.`,
        steps: [
          r`$P=xy$, $Q=x^2$: $Q_x-P_y=2x-x=x$.`,
          r`$\displaystyle\int_0^1\!\!\int_0^1x\,dy\,dx=\frac12$.`,
        ],
        answer: r`$\dfrac12$`,
        takeaway: r`**Green:** calcule $Q_x-P_y$ e integre na região.`,
      },
      {
        statement: r`Use uma integral de linha para calcular a área da elipse $\dfrac{x^2}{9}+\dfrac{y^2}{4}=1$.`,
        hint: r`$\text{Área}=\frac12\oint(x\,dy-y\,dx)$ com $(3\cos t,2\sen t)$.`,
        understand: r`Green ao contrário: a área (integral dupla) vira uma integral de linha.`,
        steps: [
          r`$x\,dy-y\,dx=3\cos t\cdot2\cos t\,dt-2\sen t\cdot(-3\sen t)\,dt=6\,dt$.`,
          r`$\text{Área}=\dfrac12\displaystyle\int_0^{2\pi}6\,dt=6\pi$.`,
        ],
        answer: r`$6\pi$ (em geral, $\pi ab$)`,
        takeaway: r`**Área:** $\frac12\oint(x\,dy-y\,dx)$ no sentido anti-horário.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\oint_C\big(y+e^{x^2}\big)\,dx+\big(2x+\cos y^2\big)\,dy$, com $C$ a borda do triângulo de vértices $(0,0)$, $(1,0)$, $(0,1)$ no sentido anti-horário.`,
        hint: r`As partes difíceis somem nas derivadas cruzadas.`,
        understand: r`$e^{x^2}$ e $\cos y^2$ não têm primitiva elementar: pela linha seria impossível. Green resolve.`,
        steps: [
          r`$Q_x=2$ (o $\cos y^2$ não depende de $x$) e $P_y=1$ (o $e^{x^2}$ não depende de $y$).`,
          r`$Q_x-P_y=1$, então a integral é a área do triângulo: $\dfrac12$.`,
        ],
        answer: r`$\dfrac12$`,
        pitfalls: [r`Tentar parametrizar os lados e integrar $e^{x^2}$.`],
        takeaway: r`**Integral de linha impossível em curva fechada?** Tente Green.`,
      },
      {
        statement: r`Calcule $\displaystyle\oint_C-y^3\,dx+x^3\,dy$, com $C$ a circunferência $x^2+y^2=4$ no sentido anti-horário.`,
        hint: r`Depois de Green, use polares.`,
        understand: r`Green dá uma integral dupla num disco: polares.`,
        steps: [
          r`$Q_x-P_y=3x^2+3y^2=3r^2$.`,
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^23r^2\cdot r\,dr\,d\theta=2\pi\cdot3\cdot\frac{2^4}{4}=24\pi$.`,
        ],
        answer: r`$24\pi$`,
        takeaway: r`**Disco depois de Green:** polares, sem esquecer o $r$.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\oint_C(x-y)\,dx+(x+y)\,dy$, com $C$ a circunferência unitária percorrida no sentido **horário**.`,
        hint: r`Green pede anti-horário; ajuste o sinal.`,
        understand: r`O teorema vale para a orientação positiva; no sentido contrário, troque o sinal.`,
        steps: [
          r`$Q_x-P_y=1-(-1)=2$; no sentido anti-horário daria $2\cdot\pi=2\pi$.`,
          r`Horário é o contrário: $-2\pi$.`,
        ],
        answer: r`$-2\pi$`,
        pitfalls: [r`Esquecer de trocar o sinal na orientação horária.`],
        takeaway: r`**Confira a orientação** antes de aplicar Green.`,
      },
      {
        statement: r`Seja $D$ o anel $1\le x^2+y^2\le4$, com a borda orientada positivamente. Calcule $\displaystyle\oint_{\partial D}x^2y\,dx-xy^2\,dy$.`,
        hint: r`Green vale no anel com as duas circunferências.`,
        understand: r`Região com buraco: a borda tem duas curvas, e Green transforma tudo numa integral dupla no anel.`,
        steps: [
          r`$P=x^2y$, $Q=-xy^2$: $Q_x-P_y=-y^2-x^2=-r^2$.`,
          r`$\displaystyle\int_0^{2\pi}\!\!\int_1^2-r^3\,dr\,d\theta=-2\pi\cdot\frac{16-1}{4}=-\frac{15\pi}{2}$.`,
        ],
        answer: r`$-\dfrac{15\pi}{2}$`,
        takeaway: r`**Anel:** Green direto na região, com $r$ entre os dois raios.`,
      },
    ],
    [
      {
        statement: r`Seja $F=\left(\dfrac{-y}{x^2+y^2},\ \dfrac{x}{x^2+y^2}\right)$. Mostre que $Q_x-P_y=0$ fora da origem, mas que $\displaystyle\oint_CF\cdot d\mathbf r=2\pi$ na circunferência unitária (anti-horário). Por que isso não contradiz Green?`,
        hint: r`Onde $F$ não está definido?`,
        understand: r`Green exige $P$ e $Q$ com derivadas contínuas em toda a região de dentro da curva.`,
        steps: [
          r`$P_y=\dfrac{y^2-x^2}{(x^2+y^2)^2}$ e $Q_x=\dfrac{y^2-x^2}{(x^2+y^2)^2}$: a diferença é $0$.`,
          r`Direto: $\gamma=(\cos t,\sen t)$, $F(\gamma)=(-\sen t,\cos t)$, $\gamma'=(-\sen t,\cos t)$, e $F\cdot\gamma'=1$. A integral dá $2\pi$.`,
          r`O disco contém a origem, onde $F$ não existe. Então Green não se aplica, e não há contradição.`,
        ],
        answer: r`A integral vale $2\pi$; Green não vale porque $F$ não é definido na origem, que está dentro da curva.`,
        takeaway: r`**Antes de usar Green,** confira se o campo é bom em toda a região de dentro.`,
      },
    ],
  ],
  moreTopics: [],
};

export const conservativo: Lesson = {
  slug: "campo-conservativo",
  title: "Campo Conservativo",
  summary:
    "Campos que são gradientes: potencial, independência do caminho e como testar.",
  goals: [
    "Testar se um campo é conservativo",
    "Achar a função potencial",
    "Calcular integrais de linha pelo potencial",
  ],
  sections: [
    {
      id: "definicao",
      title: "Gradiente e potencial",
      blocks: [
        {
          type: "text",
          text: r`Vimos que, para um campo vetorial qualquer, o trabalho $\int_C F\cdot d\mathbf r$ costuma mudar quando trocamos o caminho entre $A$ e $B$. Mas existe uma classe especial de campos — os **campos conservativos** — onde a integral de linha funciona exatamente como o Teorema Fundamental do Cálculo: você não precisa parametrizar a curva, basta avaliar uma função nas duas pontas!`,
        },
        {
          type: "intuition",
          title: "Pense na altitude de uma montanha",
          text: r`Imagine que $\varphi(x,y)$ mede a altitude em cada ponto de uma trilha. O gradiente $\nabla\varphi$ aponta na direção da subida mais íngreme. Se você sair do ponto $A$ (altitude $100\text{ m}$) e chegar ao ponto $B$ (altitude $350\text{ m}$), não importa se foi em linha reta ou em zigue-zague: a variação líquida de altitude é sempre $350-100=250\text{ m}$. E se der uma volta fechada retornando para $A$, a variação de altitude é $0$.`,
        },
        {
          type: "formula",
          title: "Teorema fundamental das integrais de linha",
          text: r`Dizemos que $F$ é **conservativo** em um domínio $U$ se existe uma função escalar $\varphi$ (chamada **função potencial**) tal que $F=\nabla\varphi$. Nesse caso, para qualquer curva suave $C$ em $U$ ligando $A$ até $B$: $$\int_C F\cdot d\mathbf r=\int_C\nabla\varphi\cdot d\mathbf r=\varphi(B)-\varphi(A)$$`,
        },
        {
          type: "list",
          items: [
            r`**Tem potencial:** $F=\nabla\varphi$ para alguma função $\varphi$.`,
            r`**Independência do caminho:** $\int_C F\cdot d\mathbf r$ depende apenas dos extremos $A$ e $B$, nunca da curva escolhida entre eles.`,
            r`**Integral nula em curva fechada:** $\oint_C F\cdot d\mathbf r=0$ para toda curva fechada $C$ dentro do domínio (pois $B=A\implies\varphi(A)-\varphi(A)=0$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Sabendo que $F=\nabla\varphi$ com $\varphi(x,y)=x^2y+e^y$, quanto vale $\int_C F\cdot d\mathbf r$ ao longo de $\gamma(t)=(\cos t,\ \sen t)$ de $t=0$ até $t=2\pi$?`,
          options: [
            {
              label: r`$2\pi$`,
              feedback: r`Não precisa fazer integral trigonométrica! Note que $\gamma(0)=(1,0)$ e $\gamma(2\pi)=(1,0)$: a curva começa e termina no mesmo ponto.`,
            },
            {
              label: r`$0$`,
              correct: true,
              feedback: r`Exato! Como $F$ é conservativo e a curva é fechada (extremos iguais em $(1,0)$), $\varphi(1,0)-\varphi(1,0)=0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "teste",
      title: "Como testar",
      blocks: [
        {
          type: "text",
          text: r`Na prova, quando você desconfia de que um campo é conservativo (por exemplo, quando o enunciado pede a integral *"ao longo de qualquer caminho"* ou dá uma curva horrível de parametrizar), há duas etapas: **testar** se ele pode ser um gradiente e **encontrar** o potencial $\varphi$.`,
        },
        {
          type: "formula",
          title: "Teste no plano, F = (P, Q)",
          text: r`$$\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$$ Vem do Teorema de Schwarz: se $P=\varphi_x$ e $Q=\varphi_y$, então $P_y=\varphi_{xy}=\varphi_{yx}=Q_x$.`,
        },
        {
          type: "formula",
          title: "Teste no espaço: rotacional nulo",
          text: r`$$\nabla\times F=\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)=(0,0,0)$$ Todas as três igualdades cruzadas precisam valer: $R_y=Q_z$, $P_z=R_x$ e $Q_x=P_y$.`,
        },
        {
          type: "warning",
          text: r`Se o teste falhar ($P_y\ne Q_x$ ou $\nabla\times F\ne\mathbf 0$), o campo **com certeza NÃO é conservativo**. Porém, se o teste passar, ele só garante que $F$ é conservativo quando o domínio **não tiver buracos** (for simplesmente conexo, como todo o $\mathbb R^2$ ou todo o $\mathbb R^3$).`,
        },
        {
          type: "compare",
          title: "Domínio sem buracos vs. Domínio com buraco",
          left: {
            label: "Simplesmente conexo (ex.: ℝ², ℝ³, disco)",
            tone: "good",
            items: [
              r`Passou no teste ($P_y=Q_x$ ou $\nabla\times F=\mathbf 0$) $\implies$ **é garantidamente conservativo**.`,
              r`Existe função potencial $\varphi$ definida no domínio todo.`,
            ],
          },
          right: {
            label: "Com buraco (ex.: ℝ² sem a origem)",
            tone: "bad",
            items: [
              r`Passar no teste fora do buraco **não basta** para garantir que $F$ é conservativo.`,
              r`Teste a integral numa curva fechada ao redor do buraco: se der diferente de $0$, não é conservativo.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como achar a função potencial φ(x,y) passo a passo",
          steps: [
            r`**Confirme o teste** ($P_y=Q_x$ em domínio sem buracos).`,
            r`**Integre $P$ em relação a $x$** (tratando $y$ como constante): $\varphi(x,y)=\int P(x,y)\,dx + g(y)$. Não se esqueça da função $g(y)$ no lugar da constante!`,
            r`**Derive em $y$ e iguale a $Q$:** todos os termos com $x$ **têm que se cancelar**, sobrando uma expressão só em $y$ para $g'(y)$. (Se sobrar $x$, refaça a conta!)`,
            r`**Integre $g'(y)$ em $y$** para achar $g(y)$ e montar $\varphi(x,y)$. (Para calcular integrais definidas, pode escolher a constante final igual a $0$.)`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando o potencial em 2D",
          open: true,
          statement: r`Mostre que $F(x,y)=(2xy,\ x^2+3y^2)$ é conservativo em $\mathbb R^2$, ache o potencial $\varphi$ e calcule $\displaystyle\int_C F\cdot d\mathbf r$ de $(1,0)$ até $(2,1)$.`,
          understand: r`Primeiro conferimos as derivadas cruzadas em todo o $\mathbb R^2$; depois integramos coordenada a coordenada para construir $\varphi$, e finalmente fazemos $\varphi(2,1)-\varphi(1,0)$.`,
          steps: [
            r`**Teste das derivadas cruzadas:** $P=2xy\implies P_y=2x$, e $Q=x^2+3y^2\implies Q_x=2x$. Como $P_y=Q_x$ em todo $\mathbb R^2$ (sem buracos), $F$ é conservativo.`,
            r`**Integre $P$ em $x$:** $$\varphi(x,y)=\int 2xy\,dx = x^2y+g(y).$$`,
            r`**Derive em $y$ e iguale a $Q$:** $\varphi_y=x^2+g'(y)=x^2+3y^2$. Os termos $x^2$ se cancelam, deixando $g'(y)=3y^2$.`,
            r`**Integre para achar $g(y)$:** $g(y)=y^3$ (tomando constante zero), logo $\varphi(x,y)=x^2y+y^3$.`,
            r`**Calcule a integral pelos extremos:** $\varphi(2,1)-\varphi(1,0)=(2^2\cdot 1+1^3)-(1^2\cdot 0+0^3)=5-0=5$.`,
          ],
          answer: r`$\varphi(x,y)=x^2y+y^3$ (mais uma constante) e a integral vale $5$.`,
          pitfalls: [
            r`Colocar $+C$ constante em vez de $+g(y)$ na primeira integração e acabar perdendo o termo $y^3$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando o potencial em 3D",
          open: true,
          statement: r`Verifique se $F(x,y,z)=(2x+yz,\ xz,\ xy+3z^2)$ é conservativo em $\mathbb R^3$ e ache um potencial $\varphi(x,y,z)$.`,
          understand: r`Em 3D conferimos as três componentes de $\nabla\times F$. Ao integrar $P$ em $x$, a "constante" de integração pode depender tanto de $y$ quanto de $z$, ou seja, escrevemos $+g(y,z)$.`,
          steps: [
            r`**Teste do rotacional:** $R_y-Q_z=x-x=0$, $\;P_z-R_x=y-y=0$, $\;Q_x-P_y=z-z=0$. Como $\nabla\times F=(0,0,0)$ em todo $\mathbb R^3$, $F$ é conservativo.`,
            r`**Integre $P$ em $x$:** $\varphi(x,y,z)=\int(2x+yz)\,dx = x^2+xyz+g(y,z)$.`,
            r`**Derive em $y$ e iguale a $Q$:** $\varphi_y = xz+g_y(y,z)=xz \implies g_y(y,z)=0$, logo $g$ não depende de $y$, isto é, $g(y,z)=h(z)$.`,
            r`**Derive em $z$ e iguale a $R$:** $\varphi_z = xy+h'(z)=xy+3z^2 \implies h'(z)=3z^2 \implies h(z)=z^3$.`,
          ],
          answer: r`$\varphi(x,y,z)=x^2+xyz+z^3$ (mais uma constante)`,
          takeaway: r`Em 3D, cada etapa elimina uma variável da função desconhecida: $g(y,z)\to h(z)\to C$.`,
        },
        {
          type: "checkpoint",
          question: r`O campo $F(x,y)=\left(\dfrac{-y}{x^2+y^2},\ \dfrac{x}{x^2+y^2}\right)$ satisfaz $P_y=Q_x=\dfrac{y^2-x^2}{(x^2+y^2)^2}$ em todo ponto fora da origem. Ele é conservativo em $\mathbb R^2\setminus\{(0,0)\}$?`,
          options: [
            {
              label: r`Sim, pois $P_y=Q_x$ em todo o domínio do campo`,
              feedback: r`Armadilha clássica! O domínio $\mathbb R^2\setminus\{(0,0)\}$ tem um **buraco** na origem, então $P_y=Q_x$ não basta. Na circunferência unitária a integral desse campo dá $2\pi\ne0$!`,
            },
            {
              label: r`Não, pois o domínio tem um buraco e a integral fechada em torno da origem não é zero`,
              correct: true,
              feedback: r`Perfeito! Como $\oint_{x^2+y^2=1} F\cdot d\mathbf r = 2\pi\ne0$, $F$ não pode ter função potencial global nesse domínio com buraco.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`$F=(y,x)$ é conservativo? Se for, calcule $\displaystyle\int_CF\cdot d\mathbf r$ de $(0,0)$ até $(2,3)$ por qualquer caminho.`,
        hint: r`Tente $\varphi=xy$.`,
        understand: r`Se for gradiente, basta o potencial nas pontas.`,
        steps: [
          r`$P_y=1=Q_x$: conservativo, com $\varphi=xy$.`,
          r`$\varphi(2,3)-\varphi(0,0)=6$.`,
        ],
        answer: r`Sim; a integral vale $6$.`,
        takeaway: r`**Conservativo:** integral = potencial no fim − potencial no começo.`,
      },
      {
        statement: r`$F=(x+y,\ y-x)$ é conservativo?`,
        hint: r`Compare $P_y$ e $Q_x$.`,
        understand: r`Basta o teste das derivadas cruzadas falhar para não ser.`,
        steps: [r`$P_y=1$ e $Q_x=-1$: diferentes.`],
        answer: r`Não é conservativo.`,
        takeaway: r`**$P_y\neq Q_x$** em algum ponto: não é conservativo.`,
      },
    ],
    [
      {
        statement: r`Mostre que $F=(e^x\cos y,\ -e^x\sen y)$ é conservativo e calcule a integral de $(0,0)$ até $(1,\pi)$.`,
        hint: r`Integre $P$ em $x$.`,
        understand: r`Ache $\varphi$ e avalie nas pontas.`,
        steps: [
          r`$P_y=-e^x\sen y=Q_x$: conservativo.`,
          r`$\varphi=\displaystyle\int e^x\cos y\,dx=e^x\cos y+g(y)$; $\varphi_y=-e^x\sen y+g'(y)$, então $g$ é constante.`,
          r`$\varphi(1,\pi)-\varphi(0,0)=e\cos\pi-1=-e-1$.`,
        ],
        answer: r`$-e-1$`,
        takeaway: r`**Potencial:** integre $P$ em $x$, derive em $y$ e ajuste a "constante" $g(y)$.`,
      },
      {
        statement: r`Calcule $\displaystyle\int_C(2x+y)\,dx+(x+2y)\,dy$ ao longo de qualquer curva de $(1,0)$ até $(0,1)$.`,
        hint: r`$\varphi=x^2+xy+y^2$.`,
        understand: r`"Qualquer curva" é a dica de que o campo é conservativo.`,
        steps: [
          r`$P_y=1=Q_x$. $\varphi=x^2+xy+g(y)$ e $\varphi_y=x+g'(y)=x+2y$, então $g=y^2$.`,
          r`$\varphi(0,1)-\varphi(1,0)=1-1=0$.`,
        ],
        answer: r`$0$`,
        takeaway: r`**"Qualquer caminho" no enunciado:** procure um potencial.`,
      },
    ],
    [
      {
        statement: r`Mostre que $F=(yz,\ xz,\ xy+2z)$ é conservativo e calcule $\displaystyle\int_CF\cdot d\mathbf r$ de $(0,0,0)$ até $(1,2,3)$.`,
        hint: r`Teste o rotacional e ache $\varphi$ por partes.`,
        understand: r`No espaço, rotacional nulo em todo $\mathbb R^3$ garante potencial.`,
        steps: [
          r`$\nabla\times F=(x-x,\ y-y,\ z-z)=(0,0,0)$.`,
          r`$\varphi_x=yz\Rightarrow\varphi=xyz+g(y,z)$; $\varphi_y=xz+g_y=xz\Rightarrow g=g(z)$; $\varphi_z=xy+g'(z)=xy+2z\Rightarrow g=z^2$.`,
          r`$\varphi=xyz+z^2$, e $\varphi(1,2,3)-\varphi(0,0,0)=6+9=15$.`,
        ],
        answer: r`$15$`,
        takeaway: r`**Em 3D:** rotacional zero e potencial achado variável por variável.`,
      },
      {
        statement: r`Para que valor de $a$ o campo $F=(axy+1,\ x^2+\cos y)$ é conservativo? Ache o potencial.`,
        hint: r`Iguale $P_y$ e $Q_x$.`,
        understand: r`A condição de conservativo vira uma equação em $a$.`,
        steps: [
          r`$P_y=ax$ e $Q_x=2x$: precisa $a=2$.`,
          r`$\varphi=\displaystyle\int(2xy+1)\,dx=x^2y+x+g(y)$; $\varphi_y=x^2+g'(y)=x^2+\cos y\Rightarrow g=\sen y$.`,
        ],
        answer: r`$a=2$ e $\varphi=x^2y+x+\sen y$`,
        takeaway: r`**Parâmetro desconhecido:** imponha $P_y=Q_x$.`,
      },
    ],
    [
      {
        statement: r`O campo $F=\left(\dfrac{-y}{x^2+y^2},\ \dfrac{x}{x^2+y^2}\right)$ satisfaz $P_y=Q_x$ fora da origem. Ele é conservativo em $\mathbb R^2\setminus\{(0,0)\}$?`,
        hint: r`Calcule a integral na circunferência unitária.`,
        understand: r`O teste só garante conservativo em domínio sem buracos; aqui a origem é um buraco.`,
        steps: [
          r`$P_y=Q_x=\dfrac{y^2-x^2}{(x^2+y^2)^2}$.`,
          r`Na circunferência unitária anti-horária a integral dá $2\pi$ (conta da aula 9).`,
          r`Um campo conservativo daria $0$ em toda curva fechada. Como deu $2\pi$, **não** é conservativo.`,
        ],
        answer: r`Não. A integral numa curva fechada em volta da origem vale $2\pi\neq0$.`,
        takeaway: r`**$P_y=Q_x$ não basta** se o domínio tem buraco: teste uma curva fechada em volta dele.`,
      },
    ],
  ],
  moreTopics: [],
};

export const aplicacoesLinha: Lesson = {
  slug: "aplicacao-da-integral-de-linha",
  title: "Aplicação da Integral de Linha",
  summary: "Massa, trabalho, circulação, fluxo através de uma curva e área.",
  goals: [
    "Escolher entre integral escalar e vetorial conforme a pergunta",
    "Calcular circulação e fluxo de um campo no plano",
    "Usar o potencial para calcular trabalho",
  ],
  sections: [
    {
      id: "introducao",
      title: "Do enunciado para a fórmula certa",
      blocks: [
        {
          type: "text",
          text: r`Na prova, dificilmente o enunciado vai dizer *"calcule a integral de linha escalar"* ou *"use o teorema do potencial"*. Ele vai falar de **massa de um arame**, **trabalho de uma força**, **circulação de um fluido** ou **fluxo através de uma fronteira**. Saber traduzir o problema físico na integral certa — e escolher o caminho mais curto para resolver — é o que amarra tudo o que vimos até aqui.`,
        },
        {
          type: "intuition",
          title: "Três perguntas que decidem tudo em 10 segundos",
          text: r`Antes de começar a conta, pergunte: **(1) Estou integrando um número (densidade) ou um vetor (força)?** Se for número, é caso **escalar** ($\int f\,ds$). Se for vetor, pergunte: **(2) Quero medir o que acompanha a curva ou o que atravessa a curva?** Acompanhar é **trabalho/circulação** ($\int F\cdot d\mathbf r$); atravessar para fora é **fluxo** ($\oint F\cdot\mathbf n\,ds$). Por fim: **(3) Dá para evitar a parametrização?** Se o campo for conservativo, use o potencial; se a curva for fechada no plano e sem buracos ruins, use Green!`,
        },
      ],
    },
    {
      id: "qual",
      title: "Qual integral usar",
      blocks: [
        {
          type: "list",
          items: [
            r`**Comprimento de uma curva:** $\displaystyle\int_C ds=\int_a^b|\gamma'(t)|\,dt$.`,
            r`**Massa de um fio** com densidade $\delta$: $\displaystyle M=\int_C\delta\,ds$ (integral **escalar**; orientação não importa).`,
            r`**Trabalho de uma força** $F$ de $A$ até $B$: $\displaystyle W=\int_C F\cdot d\mathbf r$ (integral **vetorial**; se $F=\nabla\varphi$ for conservativo, vale $\varphi(B)-\varphi(A)$).`,
            r`**Circulação** numa curva fechada $C$: $\displaystyle\oint_C F\cdot d\mathbf r$ — mede o quanto o campo "gira" junto com a curva.`,
            r`**Fluxo através de uma curva fechada** no plano: $\displaystyle\oint_C F\cdot\mathbf n\,ds$ — mede o quanto o campo **atravessa** a curva de dentro para fora ($\mathbf n$ é o vetor normal unitário apontando para fora).`,
          ],
        },
        {
          type: "formula",
          title: "Fluxo para fora através de uma curva fechada (anti-horária)",
          text: r`$$\oint_CF\cdot\mathbf n\,ds=\oint_CP\,dy-Q\,dx=\iint_D\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}\right)dA$$`,
        },
        {
          type: "intuition",
          title: "De onde vem P dy − Q dx e a divergência?",
          text: r`Andando sobre $\gamma(t)=(x(t),y(t))$ no sentido anti-horário, o vetor tangente é $(x',y')$. Girando esse vetor $90^\circ$ para a direita (para apontar **para fora** de $D$), obtemos o vetor normal externo $(y',-x')$. Ao multiplicar pelo fator de $ds$, o módulo cancela e $F\cdot\mathbf n\,ds$ vira $(P,Q)\cdot(y',-x')\,dt=P\,dy-Q\,dx$. Aplicando o Teorema de Green nesse novo par $(-Q,P)$, sai $\frac{\partial P}{\partial x}-\frac{\partial(-Q)}{\partial y}=P_x+Q_y$, que é a **divergência** do campo no plano (a versão em 3D disso será o Teorema de Gauss, na aula 15).`,
        },
        {
          type: "compare",
          title: "Circulação vs. Fluxo no plano (orientação anti-horária)",
          left: {
            label: "Circulação ∮ F·dr (ao longo da curva)",
            tone: "neutral",
            items: [
              r`Projeta o campo na direção **tangente** à curva.`,
              r`Forma diferencial: $\oint_C P\,dx+Q\,dy$.`,
              r`Por Green vira $\iint_D(Q_x-P_y)\,dA$ (**rotacional** 2D).`,
            ],
          },
          right: {
            label: "Fluxo ∮ F·n ds (atravessando a curva)",
            tone: "good",
            items: [
              r`Projeta o campo na direção **normal externa** à curva.`,
              r`Forma diferencial: $\oint_C P\,dy-Q\,dx$.`,
              r`Por Green vira $\iint_D(P_x+Q_y)\,dA$ (**divergência** 2D).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Não troque os sinais: na circulação é $Q_x-P_y$; no fluxo para fora é **$P_x+Q_y$** (soma das derivadas diretas!). E assim como no Green comum, a igualdade $\oint F\cdot\mathbf n\,ds=\iint_D(P_x+Q_y)\,dA$ exige que $P$ e $Q$ tenham derivadas contínuas em **toda** a região $D$ de dentro.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Fluxo usando a divergência no plano",
          open: true,
          statement: r`Calcule o fluxo para fora de $F(x,y)=(x^3,\ y^3)$ através da circunferência $C: x^2+y^2=4$.`,
          understand: r`O enunciado pede o fluxo através de uma curva fechada no plano ($\oint_C F\cdot\mathbf n\,ds$). Como $F=(x^3,y^3)$ é polinomial em todo o disco $D: x^2+y^2\le4$, a forma de divergência de Green evita integrar potências altas de seno e cosseno.`,
          steps: [
            r`**Identifique $P$ e $Q$ e calcule a divergência:** $P=x^3\implies P_x=3x^2$; $Q=y^3\implies Q_y=3y^2$. Logo, $P_x+Q_y=3(x^2+y^2)$.`,
            r`**Passe para a integral dupla no disco $D$:** $$\oint_C F\cdot\mathbf n\,ds=\iint_D 3(x^2+y^2)\,dA.$$`,
            r`**Use coordenadas polares** ($x^2+y^2=r^2$, $dA=r\,dr\,d\theta$, $0\le r\le2$, $0\le\theta\le2\pi$): $$\int_0^{2\pi}\!\!\int_0^2 3r^2\cdot r\,dr\,d\theta = 2\pi\cdot 3\left[\frac{r^4}{4}\right]_0^2 = 2\pi\cdot 3\cdot 4 = 24\pi.$$`,
          ],
          answer: r`$24\pi$`,
          takeaway: r`Fluxo positivo indica que o campo sai líquido pela fronteira — faz todo sentido, pois $(x^3,y^3)$ aponta radialmente para fora em todo ponto.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Reconhecendo um campo conservativo antes de parametrizar",
          open: true,
          statement: r`Calcule o trabalho realizado pelo campo $F(x,y)=(2x+y^2,\ 2xy+3)$ ao mover uma partícula pela curva $y=1+\sen(\pi x)$ de $(0,1)$ até $(2,1)$.`,
          understand: r`A curva tem um $\sen(\pi x)$ que deixaria a parametrização direta bem feia. Antes de sair calculando $\gamma'(t)$, vale gastar 10 segundos checando se o campo é conservativo.`,
          steps: [
            r`**Teste as derivadas cruzadas:** $P=2x+y^2\implies P_y=2y$ e $Q=2xy+3\implies Q_x=2y$. Como $P_y=Q_x$ em todo $\mathbb R^2$, $F$ é conservativo!`,
            r`**Ache o potencial $\varphi$:** $\varphi(x,y)=\int(2x+y^2)\,dx=x^2+xy^2+g(y)$. Derivando em $y$: $\varphi_y=2xy+g'(y)=2xy+3\implies g'(y)=3\implies g(y)=3y$. Assim, $\varphi(x,y)=x^2+xy^2+3y$.`,
            r`**Avalie nas pontas:** $$\varphi(2,1)-\varphi(0,1)=(2^2+2\cdot 1^2+3\cdot 1)-(0+0+3\cdot 1)=9-3=6.$$`,
          ],
          answer: r`$6$`,
          pitfalls: [
            r`Tentar parametrizar uma curva complicada sem testar $P_y=Q_x$ primeiro.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para calcular o **fluxo para fora** de $F(x,y)=(x-y,\ x+2y)$ através da borda de um quadrado $D$ de área $9$, qual integral dupla devemos calcular?`,
          options: [
            {
              label: r`$\displaystyle\iint_D\big(1-(-1)\big)\,dA = \iint_D 2\,dA$`,
              feedback: r`Cuidado! $Q_x-P_y=1-(-1)=2$ calcula a **circulação** ($\oint F\cdot d\mathbf r$), e não o fluxo. Para fluxo usamos $P_x+Q_y$.`,
            },
            {
              label: r`$\displaystyle\iint_D(1+2)\,dA = \iint_D 3\,dA$`,
              correct: true,
              feedback: r`Exato! No fluxo somamos as derivadas diretas: $P_x+Q_y=1+2=3$. Multiplicando pela área $9$ do quadrado, o fluxo vale $27$.`,
            },
            {
              label: r`$\displaystyle\iint_D(1-2)\,dA = \iint_D(-1)\,dA$`,
              feedback: r`Atenção ao sinal: na divergência do fluxo os dois termos são **somados** ($P_x+Q_y$), não subtraídos.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Uma partícula de massa $m$ sobe pela hélice $(\cos t,\ \sen t,\ t)$, de $t=0$ até $t=2\pi$. Qual o trabalho do peso $F=(0,0,-mg)$?`,
        hint: r`O peso é conservativo com $\varphi=-mgz$.`,
        understand: r`Só a variação de altura importa.`,
        steps: [
          r`$F=\nabla(-mgz)$.`,
          r`$z$ vai de $0$ a $2\pi$: $\varphi(\text{fim})-\varphi(\text{início})=-mg\cdot2\pi$.`,
        ],
        answer: r`$-2\pi mg$`,
        takeaway: r`**Campo conservativo:** trabalho = diferença de potencial.`,
      },
      {
        statement: r`Um anel tem a forma da circunferência $x^2+y^2=1$ e densidade $\delta=1+x$. Ache a massa.`,
        hint: r`$ds=dt$ no círculo unitário.`,
        understand: r`Massa de fio: integral escalar.`,
        steps: [r`$M=\displaystyle\int_0^{2\pi}(1+\cos t)\,dt=2\pi+0=2\pi$.`],
        answer: r`$2\pi$`,
        takeaway: r`**Massa:** $\int_C\delta\,ds$.`,
      },
    ],
    [
      {
        statement: r`Calcule a circulação de $F=(-y,x)$ na circunferência de raio $R$ (anti-horária).`,
        hint: r`Pode ser direto ou por Green.`,
        understand: r`Circulação é a integral vetorial numa curva fechada.`,
        steps: [
          r`Por Green: $Q_x-P_y=1-(-1)=2$.`,
          r`$2\cdot\pi R^2=2\pi R^2$.`,
        ],
        answer: r`$2\pi R^2$`,
        takeaway: r`**Circulação:** $\oint F\cdot d\mathbf r$; Green ajuda.`,
      },
      {
        statement: r`Calcule o fluxo para fora de $F=(x,y)$ através da circunferência unitária.`,
        hint: r`Na circunferência unitária, $\mathbf n=(x,y)$.`,
        understand: r`Fluxo através da curva: componente normal do campo, integrada em $ds$.`,
        steps: [
          r`$F\cdot\mathbf n=x^2+y^2=1$ sobre a curva.`,
          r`$\displaystyle\oint1\,ds=2\pi$. Conferindo por Green: $P_x+Q_y=2$ e $2\cdot\pi=2\pi$.`,
        ],
        answer: r`$2\pi$`,
        takeaway: r`**Fluxo no plano:** $\oint F\cdot\mathbf n\,ds=\iint(P_x+Q_y)\,dA$.`,
      },
    ],
    [
      {
        statement: r`Use $\displaystyle\oint_Cx\,dy$ para calcular a área entre $y=x^2$ e $y=x$.`,
        hint: r`Vá pela parábola de $(0,0)$ a $(1,1)$ e volte pela reta.`,
        understand: r`Com orientação anti-horária, $\oint x\,dy$ é a área.`,
        steps: [
          r`**Parábola** $(t,t^2)$, $0\le t\le1$: $\displaystyle\int_0^1t\cdot2t\,dt=\frac23$.`,
          r`**Reta de volta** $(t,t)$, de $t=1$ a $t=0$: $\displaystyle\int_1^0t\,dt=-\frac12$.`,
          r`Área $=\dfrac23-\dfrac12=\dfrac16$.`,
        ],
        answer: r`$\dfrac16$`,
        pitfalls: [r`Voltar pela reta com $t$ de $0$ a $1$ (sentido errado).`],
        takeaway: r`**Área por linha:** feche a curva no sentido anti-horário.`,
      },
      {
        statement: r`Um fio tem a forma do quarto de circunferência $x^2+y^2=1$, $x,y\ge0$, e densidade $\delta=xy$. Ache a massa.`,
        hint: r`$\sen t\cos t=\frac12\sen2t$.`,
        understand: r`Integral escalar com $t$ de $0$ a $\frac\pi2$.`,
        steps: [
          r`$M=\displaystyle\int_0^{\pi/2}\cos t\sen t\,dt=\left[\frac{\sen^2t}{2}\right]_0^{\pi/2}=\frac12$.`,
        ],
        answer: r`$\dfrac12$`,
        takeaway: r`**Intervalo de $t$** acompanha o pedaço da curva.`,
      },
    ],
    [
      {
        statement: r`Mostre que o fluxo para fora de $F=\dfrac{(x,y)}{x^2+y^2}$ através da circunferência de raio $R$ vale $2\pi$, qualquer que seja $R$.`,
        hint: r`Na circunferência, $\mathbf n=\frac{(x,y)}{R}$.`,
        understand: r`É o campo de uma "fonte" na origem: tudo que sai dela atravessa qualquer círculo em volta.`,
        steps: [
          r`$F\cdot\mathbf n=\dfrac{x^2+y^2}{R\,(x^2+y^2)}=\dfrac1R$.`,
          r`$\displaystyle\oint\frac1R\,ds=\frac1R\cdot2\pi R=2\pi$.`,
          r`Fora da origem $P_x+Q_y=0$, mas a origem (onde $F$ explode) está dentro: por isso o fluxo não é $0$.`,
        ],
        answer: r`$2\pi$, para todo $R>0$`,
        takeaway: r`**Singularidade dentro da curva** muda tudo: confira antes de usar Green.`,
      },
    ],
  ],
  moreTopics: [],
};
