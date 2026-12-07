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
          text: r`Parametrizar uma curva $C$ é dar uma função $\gamma(t)=(x(t),y(t),z(t))$, com $t$ num intervalo $[a,b]$, que passa por todos os pontos de $C$. Pense em $t$ como o tempo e em $\gamma(t)$ como a posição de uma partícula andando sobre a curva.`,
        },
        {
          type: "text",
          text: r`A derivada $\gamma'(t)=(x'(t),y'(t),z'(t))$ é o **vetor velocidade**: ele é tangente à curva e aponta no sentido em que a partícula anda. Esse sentido é a **orientação** da curva.`,
        },
        {
          type: "warning",
          text: r`A mesma curva tem infinitas parametrizações. Nas integrais de linha o que importa é passar pela curva uma vez só e, no caso vetorial, no sentido pedido.`,
        },
      ],
    },
    {
      id: "modelos",
      title: "As parametrizações que mais caem",
      blocks: [
        {
          type: "formula",
          title: "Segmento de A até B",
          text: r`$$\gamma(t)=A+t(B-A),\qquad 0\le t\le1$$`,
        },
        {
          type: "formula",
          title:
            "Circunferência de centro (x₀, y₀) e raio R (sentido anti-horário)",
          text: r`$$\gamma(t)=(x_0+R\cos t,\ y_0+R\sen t),\qquad 0\le t\le2\pi$$`,
        },
        {
          type: "formula",
          title: "Elipse x²/a² + y²/b² = 1",
          text: r`$$\gamma(t)=(a\cos t,\ b\sen t),\qquad 0\le t\le2\pi$$`,
        },
        {
          type: "formula",
          title: "Gráfico y = f(x)",
          text: r`$$\gamma(t)=(t,\ f(t)),\qquad a\le t\le b$$`,
        },
        {
          type: "text",
          text: r`**Interseção de superfícies:** parametrize primeiro a que tem cara de circunferência (um cilindro $x^2+y^2=R^2$ vira $x=R\cos t$, $y=R\sen t$) e tire a outra coordenada da outra equação.`,
        },
        {
          type: "example",
          statement: r`Parametrize a curva onde o cilindro $x^2+y^2=1$ corta o plano $z=2-y$.`,
          steps: [
            r`O cilindro dá $x=\cos t$ e $y=\sen t$, com $0\le t\le2\pi$.`,
            r`O plano dá o $z$: $z=2-y=2-\sen t$.`,
          ],
          answer: r`$\gamma(t)=(\cos t,\ \sen t,\ 2-\sen t)$, $0\le t\le2\pi$`,
        },
      ],
    },
    {
      id: "comprimento",
      title: "Comprimento de arco",
      blocks: [
        {
          type: "text",
          text: r`Em um instante $dt$ a partícula anda $|\gamma'(t)|\,dt$. Somando tudo, sai o comprimento da curva.`,
        },
        {
          type: "formula",
          title: "Comprimento de uma curva",
          text: r`$$L=\int_a^b|\gamma'(t)|\,dt=\int_a^b\sqrt{x'(t)^2+y'(t)^2+z'(t)^2}\,dt$$`,
        },
        {
          type: "example",
          statement: r`Calcule o comprimento do segmento de $(1,2)$ até $(4,6)$ usando a parametrização.`,
          steps: [
            r`$\gamma(t)=(1,2)+t(3,4)=(1+3t,\ 2+4t)$, $0\le t\le1$.`,
            r`$\gamma'(t)=(3,4)$ e $|\gamma'(t)|=5$.`,
            r`$L=\displaystyle\int_0^15\,dt=5$, que é a distância entre os pontos, como esperado.`,
          ],
          answer: r`$5$`,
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
          text: r`Imagine um fio com a forma da curva $C$ e densidade $f(x,y,z)$ em cada ponto. A massa é a soma de $f$ vezes os pedacinhos de comprimento $ds$ ao longo do fio. Isso é a integral de linha escalar $\int_Cf\,ds$.`,
        },
        {
          type: "text",
          text: r`Para calcular, parametrize $C$ por $\gamma(t)$: cada pedacinho de comprimento vale $ds=|\gamma'(t)|\,dt$, e no lugar de $(x,y,z)$ entra $\gamma(t)$.`,
        },
        {
          type: "formula",
          title: "Integral de linha de uma função (campo escalar)",
          text: r`$$\int_Cf\,ds=\int_a^bf(\gamma(t))\,|\gamma'(t)|\,dt$$`,
        },
        {
          type: "warning",
          text: r`No caso escalar a orientação **não** importa: percorrer a curva ao contrário dá o mesmo valor. E com $f=1$ a integral é o comprimento da curva.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int_C(x+y)\,ds$, onde $C$ é o segmento de $(0,0)$ até $(1,1)$.`,
          steps: [
            r`$\gamma(t)=(t,t)$, $0\le t\le1$, e $|\gamma'(t)|=|(1,1)|=\sqrt2$.`,
            r`$f(\gamma(t))=t+t=2t$.`,
            r`$\displaystyle\int_0^12t\sqrt2\,dt=\sqrt2$.`,
          ],
          answer: r`$\sqrt2$`,
        },
      ],
    },
    {
      id: "massa",
      title: "Massa e centro de massa de um fio",
      blocks: [
        {
          type: "formula",
          title: "Massa de um fio de densidade δ",
          text: r`$$M=\int_C\delta\,ds$$`,
        },
        {
          type: "formula",
          title: "Centro de massa de um fio",
          text: r`$$\bar x=\frac1M\int_Cx\,\delta\,ds,\qquad\bar y=\frac1M\int_Cy\,\delta\,ds,\qquad\bar z=\frac1M\int_Cz\,\delta\,ds$$`,
        },
        {
          type: "text",
          text: r`Se a curva é feita de vários pedaços (um triângulo, por exemplo), parametrize cada pedaço e some as integrais.`,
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
          text: r`Um campo vetorial $F=(P,Q,R)$ dá uma força em cada ponto. Ao andar um pedacinho $d\mathbf r$ sobre a curva, a força faz trabalho $F\cdot d\mathbf r$: só conta a parte da força na direção do movimento.`,
        },
        {
          type: "formula",
          title: "Integral de linha de um campo vetorial",
          text: r`$$\int_CF\cdot d\mathbf r=\int_a^bF(\gamma(t))\cdot\gamma'(t)\,dt$$`,
        },
        {
          type: "formula",
          title: "A mesma integral na notação de diferenciais",
          text: r`$$\int_CF\cdot d\mathbf r=\int_CP\,dx+Q\,dy+R\,dz,\quad\text{com }dx=x'(t)\,dt,\ dy=y'(t)\,dt,\ dz=z'(t)\,dt$$`,
        },
        {
          type: "warning",
          text: r`Aqui a orientação **importa**: percorrer a curva no sentido contrário troca o sinal. Escolha a parametrização no sentido pedido pelo enunciado.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int_CF\cdot d\mathbf r$ para $F=(y,x)$ e $C$ a parábola $y=x^2$ de $(0,0)$ até $(1,1)$.`,
          steps: [
            r`$\gamma(t)=(t,t^2)$, $0\le t\le1$, e $\gamma'(t)=(1,2t)$.`,
            r`$F(\gamma(t))=(t^2,t)$, então $F\cdot\gamma'=t^2+2t^2=3t^2$.`,
            r`$\displaystyle\int_0^13t^2\,dt=1$.`,
          ],
          answer: r`$1$`,
        },
      ],
    },
    {
      id: "caminho",
      title: "O caminho importa (em geral)",
      blocks: [
        {
          type: "text",
          text: r`Ligando os mesmos dois pontos por curvas diferentes, o trabalho em geral muda. Os campos em que ele **não** muda são os conservativos, assunto da aula 10.`,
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
          text: r`Seja $C$ uma curva fechada simples no plano, borda de uma região $D$, percorrida no **sentido positivo**: andando sobre $C$, a região fica à esquerda (para uma região sem buracos, é o anti-horário). Se $P$ e $Q$ têm derivadas contínuas em $D$:`,
        },
        {
          type: "formula",
          title: "Teorema de Green",
          text: r`$$\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$$`,
        },
        {
          type: "text",
          text: r`Na prática: uma integral de linha difícil numa curva fechada pode virar uma integral dupla fácil (e vice-versa).`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\oint_C(x^2-y)\,dx+x\,dy$, com $C$ a circunferência unitária no sentido anti-horário.`,
          steps: [
            r`$P=x^2-y$ e $Q=x$: $Q_x-P_y=1-(-1)=2$.`,
            r`$\displaystyle\iint_D2\,dA=2\cdot\text{área do disco}=2\pi$.`,
          ],
          answer: r`$2\pi$`,
        },
        {
          type: "warning",
          text: r`Sentido horário troca o sinal. E se $P$ ou $Q$ não for definido em algum ponto de dentro de $D$ (como $\frac{1}{x^2+y^2}$ na origem), o teorema não vale do jeito simples.`,
        },
      ],
    },
    {
      id: "area",
      title: "Área por integral de linha",
      blocks: [
        {
          type: "text",
          text: r`Escolhendo $P$ e $Q$ com $Q_x-P_y=1$, a integral dupla vira a área de $D$.`,
        },
        {
          type: "formula",
          title: "Área de D por Green",
          text: r`$$\text{Área}(D)=\oint_Cx\,dy=-\oint_Cy\,dx=\frac12\oint_C(x\,dy-y\,dx)$$`,
        },
      ],
    },
    {
      id: "buracos",
      title: "Regiões com buracos",
      blocks: [
        {
          type: "text",
          text: r`Se $D$ tem buracos, a borda tem várias curvas: a de fora no sentido anti-horário e as de dentro no sentido **horário** (assim a região continua à esquerda). O teorema vale somando todas.`,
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
          text: r`$F$ é **conservativo** se existe uma função $\varphi$ (o **potencial**) com $F=\nabla\varphi$. Nesse caso a integral de linha só depende das pontas da curva.`,
        },
        {
          type: "formula",
          title: "Teorema fundamental das integrais de linha",
          text: r`$$\int_C\nabla\varphi\cdot d\mathbf r=\varphi(B)-\varphi(A)\quad(C\text{ vai de }A\text{ até }B)$$`,
        },
        {
          type: "text",
          text: r`Consequências: o trabalho não depende do caminho, e em toda curva fechada a integral é $0$.`,
        },
      ],
    },
    {
      id: "teste",
      title: "Como testar",
      blocks: [
        {
          type: "formula",
          title: "Teste no plano, F = (P, Q)",
          text: r`$$\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$$`,
        },
        {
          type: "formula",
          title: "Teste no espaço: rotacional nulo",
          text: r`$$\nabla\times F=\left(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y\right)=(0,0,0)$$`,
        },
        {
          type: "warning",
          text: r`O teste só garante que $F$ é conservativo se o domínio não tiver buracos (for simplesmente conexo), por exemplo todo o $\mathbb R^2$. Se falhar, com certeza **não** é conservativo.`,
        },
        {
          type: "example",
          statement: r`Mostre que $F=(2xy,\ x^2+3y^2)$ é conservativo e ache o potencial.`,
          steps: [
            r`$P_y=2x=Q_x$, em todo o $\mathbb R^2$: é conservativo.`,
            r`$\varphi_x=2xy\Rightarrow\varphi=x^2y+g(y)$.`,
            r`$\varphi_y=x^2+g'(y)=x^2+3y^2\Rightarrow g'(y)=3y^2\Rightarrow g(y)=y^3$.`,
          ],
          answer: r`$\varphi(x,y)=x^2y+y^3$ (mais uma constante)`,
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
      id: "qual",
      title: "Qual integral usar",
      blocks: [
        {
          type: "list",
          items: [
            r`**Comprimento:** $\int_Cds$.`,
            r`**Massa de um fio:** $\int_C\delta\,ds$ (escalar).`,
            r`**Trabalho de uma força:** $\int_CF\cdot d\mathbf r$ (vetorial).`,
            r`**Circulação** numa curva fechada: $\oint_CF\cdot d\mathbf r$, o quanto o campo "gira" junto com a curva.`,
            r`**Fluxo através de uma curva** no plano: $\oint_CF\cdot\mathbf n\,ds$, o quanto o campo atravessa a curva para fora.`,
          ],
        },
        {
          type: "formula",
          title: "Fluxo para fora através de uma curva fechada (anti-horária)",
          text: r`$$\oint_CF\cdot\mathbf n\,ds=\oint_CP\,dy-Q\,dx=\iint_D\left(P_x+Q_y\right)dA$$`,
        },
        {
          type: "text",
          text: r`A última igualdade é o Green aplicado ao fluxo: a soma $P_x+Q_y$ é a **divergência** do campo no plano. A versão em 3D é o Teorema de Gauss (aula 15).`,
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
