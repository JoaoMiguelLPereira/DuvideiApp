import type { Reforco } from "./types";

const r = String.raw;

/** Funções de várias variáveis: domínio, curvas de nível, limites, derivadas e extremos. */
export const VARIAS_VARIAVEIS: Record<string, Reforco> = {
  "introducao-as-funcoes-de-varias-variaveis": {
    after: [
      {
        id: "dominio-imagem",
        title: "Domínio e imagem",
        blocks: [
          {
            type: "text",
            text: r`Uma função de duas variáveis associa a cada ponto $(x,y)$ de uma região $D\subset\mathbb R^2$ um número $f(x,y)$. Exemplos do dia a dia: o volume de um cilindro, $V(r,h)=\pi r^2h$; a temperatura numa placa, $T(x,y)$.`,
          },
          {
            type: "list",
            items: [
              r`Denominador: não pode zerar.`,
              r`Raiz de índice par: o radicando precisa ser $\ge0$.`,
              r`Logaritmo: o argumento precisa ser $>0$.`,
              r`$\arcsen u$ e $\arccos u$: $-1\le u\le1$.`,
            ],
          },
          {
            type: "example",
            statement: r`Ache e descreva o domínio de $f(x,y)=\sqrt{9-x^2-y^2}$ e a imagem de $f$.`,
            steps: [
              r`$9-x^2-y^2\ge0$, ou seja, $x^2+y^2\le9$: o disco fechado de raio $3$.`,
              r`$9-x^2-y^2$ varia de $0$ (na borda) a $9$ (no centro), então $f$ varia de $0$ a $3$.`,
            ],
            answer: r`Domínio: disco $x^2+y^2\le9$; imagem: $[0,3]$`,
          },
          {
            type: "warning",
            text: r`O domínio é uma **região do plano**, não um intervalo. Descreva-a com desenho e palavras: "o semiplano acima da reta", "o anel entre os círculos de raios $1$ e $2$".`,
          },
        ],
      },
      {
        id: "graficos-superficies",
        title: "O gráfico é uma superfície",
        blocks: [
          {
            type: "text",
            text: r`O gráfico de $z=f(x,y)$ é o conjunto dos pontos $(x,y,f(x,y))$ no espaço: uma **superfície**. Alguns modelos que aparecem sempre:`,
          },
          {
            type: "list",
            items: [
              r`$z=ax+by+c$: um **plano**.`,
              r`$z=x^2+y^2$: **paraboloide** (uma tigela com fundo na origem).`,
              r`$z=\sqrt{x^2+y^2}$: **cone** (metade de cima).`,
              r`$z=\sqrt{R^2-x^2-y^2}$: **hemisfério** de raio $R$.`,
              r`$z=x^2-y^2$: **sela** (paraboloide hiperbólico).`,
            ],
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Para $f(x,y)=x^2+3y$, calcule $f(1,2)$.`,
          hint: r`Substitua.`,
          steps: [r`$1+6$.`],
          answer: r`$7$`,
        },
        {
          statement: r`Qual é o domínio de $f(x,y)=\dfrac1{x+y}$?`,
          hint: r`Denominador não zera.`,
          steps: [r`$x+y\neq0$.`],
          answer: r`O plano sem a reta $y=-x$`,
        },
        {
          statement: r`Qual é o domínio de $f(x,y)=\sqrt{x-y}$?`,
          hint: r`$x-y\ge0$.`,
          steps: [r`$y\le x$.`],
          answer: r`O semiplano $y\le x$ (com a reta)`,
        },
        {
          statement: r`O volume de um cilindro é $V(r,h)=\pi r^2h$. Calcule $V(2,3)$.`,
          hint: r`Substitua.`,
          steps: [r`$\pi\cdot4\cdot3$.`],
          answer: r`$12\pi$`,
        },
      ],
      [
        {
          statement: r`Ache o domínio de $f(x,y)=\sqrt{9-x^2-y^2}$.`,
          hint: r`$x^2+y^2\le9$.`,
          steps: [r`Radicando $\ge0$.`],
          answer: r`O disco fechado de raio $3$ centrado na origem`,
        },
        {
          statement: r`Ache o domínio de $f(x,y)=\ln(xy)$.`,
          hint: r`$xy>0$.`,
          steps: [r`$x$ e $y$ com o mesmo sinal, nenhum nulo.`],
          answer: r`1º e 3º quadrantes, sem os eixos`,
        },
        {
          statement: r`Ache o domínio de $f(x,y)=\sqrt{y-x^2}$.`,
          hint: r`$y\ge x^2$.`,
          steps: [r`Região acima da parábola.`],
          answer: r`Os pontos sobre ou acima da parábola $y=x^2$`,
        },
        {
          statement: r`Qual é a imagem de $f(x,y)=x^2+y^2$?`,
          hint: r`Soma de quadrados.`,
          steps: [r`Atinge $0$ na origem e qualquer valor positivo.`],
          answer: r`$[0,+\infty)$`,
        },
        {
          statement: r`Para $f(x,y)=e^{x-y}$, quanto vale $f(t,t)$?`,
          hint: r`$x-y=0$.`,
          steps: [r`$e^0$.`],
          answer: r`$1$`,
        },
      ],
      [
        {
          statement: r`Ache o domínio de $f(x,y)=\sqrt x+\sqrt{y-1}$.`,
          hint: r`As duas raízes ao mesmo tempo.`,
          steps: [r`$x\ge0$ e $y\ge1$.`],
          answer: r`$\{(x,y)\mid x\ge0,\ y\ge1\}$`,
        },
        {
          statement: r`Ache o domínio de $f(x,y)=\dfrac1{\sqrt{1-x^2-y^2}}$.`,
          hint: r`Radicando estritamente positivo.`,
          steps: [r`$x^2+y^2<1$.`],
          answer: r`O disco aberto de raio $1$`,
        },
        {
          statement: r`Ache o domínio de $f(x,y)=\arcsen(x+y)$.`,
          hint: r`$-1\le x+y\le1$.`,
          steps: [r`A faixa entre as retas $x+y=-1$ e $x+y=1$.`],
          answer: r`A faixa $-1\le x+y\le1$`,
        },
        {
          statement: r`Ache o domínio de $f(x,y)=\sqrt{(x^2+y^2-1)(4-x^2-y^2)}$.`,
          hint: r`Com $\rho=x^2+y^2$: $(\rho-1)(4-\rho)\ge0$.`,
          steps: [r`$1\le\rho\le4$.`],
          answer: r`O anel $1\le x^2+y^2\le4$`,
        },
        {
          statement: r`Qual é a imagem de $f(x,y)=\sqrt{4-x^2-y^2}$?`,
          hint: r`O radicando vai de $0$ a $4$.`,
          steps: [r`$f$ vai de $0$ a $2$.`],
          answer: r`$[0,2]$`,
        },
      ],
      [
        {
          statement: r`Ache o domínio de $f(x,y)=\ln(y-x)+\sqrt x$.`,
          hint: r`$y-x>0$ e $x\ge0$.`,
          steps: [r`Região acima da reta $y=x$, com $x\ge0$.`],
          answer: r`$\{(x,y)\mid x\ge0,\ y>x\}$`,
        },
        {
          statement: r`Ache o domínio de $f(x,y)=\ln(4-x^2-4y^2)$.`,
          hint: r`$x^2+4y^2<4$.`,
          steps: [r`Dividindo por $4$: $\frac{x^2}4+y^2<1$.`],
          answer: r`O interior da elipse $\dfrac{x^2}{4}+y^2=1$`,
        },
        {
          statement: r`Qual é a imagem de $f(x,y)=\dfrac{1}{1+x^2+y^2}$?`,
          hint: r`O denominador vai de $1$ a $+\infty$.`,
          steps: [r`$f$ vale $1$ na origem e tende a $0$ longe dela, sem atingir $0$.`],
          answer: r`$(0,1]$`,
        },
        {
          statement: r`Para $f(x,y)=\dfrac{x^2+y^2}{xy}$, compare $f(tx,ty)$ com $f(x,y)$ ($t\neq0$).`,
          hint: r`Ponha $t$ em evidência.`,
          steps: [r`$\dfrac{t^2(x^2+y^2)}{t^2xy}$.`],
          answer: r`$f(tx,ty)=f(x,y)$: $f$ só depende da razão $\frac yx$`,
        },
      ],
    ],
  },

  "funcoes-de-duas-variaveis": {
    after: [
      {
        id: "curvas-de-nivel-ideia",
        title: "Curvas de nível: o mapa topográfico",
        blocks: [
          {
            type: "text",
            text: r`A **curva de nível** $k$ de $f$ é o conjunto dos pontos do plano onde $f(x,y)=k$. É o que aparece num mapa topográfico: cada linha une pontos de mesma altitude. Onde as curvas (de valores igualmente espaçados) ficam **juntas**, o terreno é íngreme; onde ficam **espaçadas**, é suave.`,
          },
          {
            type: "list",
            items: [
              r`$f=x+y$: retas $x+y=k$ (paralelas).`,
              r`$f=x^2+y^2$: círculos de raio $\sqrt k$ ($k\ge0$).`,
              r`$f=y-x^2$: parábolas $y=x^2+k$.`,
              r`$f=xy$: hipérboles $xy=k$ (e os eixos, para $k=0$).`,
              r`$f=x^2-y^2$: hipérboles (e as retas $y=\pm x$, para $k=0$).`,
            ],
          },
          {
            type: "plot",
            plot: {
              alt: "Curvas de nível do paraboloide x² + y²: círculos de raios 1, raiz de 2 e raiz de 3, cada vez mais próximos.",
              caption: r`Curvas de nível $k=1,2,3$ de $f=x^2+y^2$: os círculos se aproximam porque a tigela fica mais íngreme.`,
              x: [-2, 2],
              y: [-2, 2],
              curves: [],
              paths: [
                { at: (t) => [Math.cos(t), Math.sin(t)], t: [0, 2 * Math.PI], color: 1 },
                { at: (t) => [Math.SQRT2 * Math.cos(t), Math.SQRT2 * Math.sin(t)], t: [0, 2 * Math.PI], color: 2 },
                { at: (t) => [Math.sqrt(3) * Math.cos(t), Math.sqrt(3) * Math.sin(t)], t: [0, 2 * Math.PI], color: 3 },
              ],
              hideLegend: true,
            },
          },
          {
            type: "example",
            statement: r`Compare as curvas de nível $k=1,2,3$ de $f=\sqrt{x^2+y^2}$ (cone) e de $g=x^2+y^2$ (paraboloide).`,
            steps: [
              r`Cone: círculos de raios $1$, $2$, $3$, igualmente espaçados (inclinação constante).`,
              r`Paraboloide: raios $1$, $\sqrt2$, $\sqrt3$, cada vez mais próximos (fica mais íngreme).`,
            ],
            answer: r`Os dois têm círculos, mas o espaçamento revela a forma da superfície`,
          },
        ],
      },
      {
        id: "tracos",
        title: "Traços: cortes por planos",
        blocks: [
          {
            type: "text",
            text: r`Além das curvas de nível (cortes por planos horizontais $z=k$), dá para cortar a superfície com planos verticais $x=c$ ou $y=c$. Esses **traços** mostram o perfil da superfície. Em $z=x^2+y^2$, o traço em $y=0$ é a parábola $z=x^2$; em $z=x^2-y^2$, os traços são parábolas para cima numa direção e para baixo na outra: é a sela.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=x+y$.`,
          hint: r`$x+y=k$.`,
          steps: [r`Retas de inclinação $-1$.`],
          answer: r`Retas paralelas $x+y=k$`,
        },
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=y-x^2$.`,
          hint: r`$y=x^2+k$.`,
          steps: [r`Parábolas deslocadas verticalmente.`],
          answer: r`Parábolas $y=x^2+k$`,
        },
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=xy$.`,
          hint: r`$xy=k$.`,
          steps: [r`$k\neq0$: hipérboles; $k=0$: os eixos.`],
          answer: r`Hipérboles $xy=k$ (e os eixos para $k=0$)`,
        },
        {
          statement: r`Qual curva de nível de $f(x,y)=x^2+y^2$ passa por $(3,4)$?`,
          hint: r`$f(3,4)=25$.`,
          steps: [r`$x^2+y^2=25$.`],
          answer: r`O círculo de raio $5$`,
        },
      ],
      [
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=x^2+4y^2$.`,
          hint: r`$\frac{x^2}k+\frac{y^2}{k/4}=1$.`,
          steps: [r`Elipses com semieixos $\sqrt k$ e $\frac{\sqrt k}2$.`],
          answer: r`Elipses centradas na origem (e o ponto $(0,0)$ para $k=0$)`,
        },
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=\dfrac yx$.`,
          hint: r`$y=kx$.`,
          steps: [r`Retas pela origem, sem a origem (e sem o eixo $y$).`],
          answer: r`Retas $y=kx$ sem a origem`,
        },
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=e^{x^2+y^2}$.`,
          hint: r`$x^2+y^2=\ln k$.`,
          steps: [r`Só existem para $k\ge1$.`],
          answer: r`Círculos de raio $\sqrt{\ln k}$, para $k\ge1$`,
        },
        {
          statement: r`Qual é o traço de $z=x^2+y^2$ no plano $y=0$?`,
          hint: r`Ponha $y=0$.`,
          steps: [r`$z=x^2$.`],
          answer: r`A parábola $z=x^2$`,
        },
        {
          statement: r`As curvas de nível $k=1,2,3$ de $f=\sqrt{x^2+y^2}$ são igualmente espaçadas?`,
          hint: r`Raios $1$, $2$, $3$.`,
          steps: [r`Os raios aumentam de $1$ em $1$.`],
          answer: r`Sim: o cone tem inclinação constante`,
        },
      ],
      [
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=x^2-y^2$.`,
          hint: r`$k>0$, $k<0$ e $k=0$.`,
          steps: [r`Hipérboles abrindo para os lados ($k>0$) ou para cima e para baixo ($k<0$); retas $y=\pm x$ para $k=0$.`],
          answer: r`Hipérboles, e as retas $y=\pm x$ para $k=0$`,
        },
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=\ln(x^2+y^2)$.`,
          hint: r`$x^2+y^2=e^k$.`,
          steps: [r`Para todo $k$ real.`],
          answer: r`Círculos de raio $e^{k/2}$`,
        },
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=y-\ln x$.`,
          hint: r`$y=\ln x+k$.`,
          steps: [r`Para $x>0$.`],
          answer: r`Curvas $y=\ln x+k$ (o gráfico do log deslocado)`,
        },
        {
          statement: r`Descreva a superfície $z=4-x^2-y^2$.`,
          hint: r`Curvas de nível e traços.`,
          steps: [r`Níveis: círculos $x^2+y^2=4-k$. Traços: parábolas para baixo.`],
          answer: r`Paraboloide virado para baixo, com vértice em $(0,0,4)$`,
        },
      ],
      [
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=\dfrac{x}{x^2+y^2}$ para $k\neq0$.`,
          hint: r`$x^2+y^2=\frac xk$; complete o quadrado.`,
          steps: [r`$\left(x-\frac1{2k}\right)^2+y^2=\frac{1}{4k^2}$.`],
          answer: r`Círculos de centro $\left(\frac1{2k},0\right)$ que passam pela origem (sem ela)`,
        },
        {
          statement: r`Descreva as curvas de nível de $f(x,y)=\max(|x|,|y|)$.`,
          hint: r`$\max(|x|,|y|)=k$.`,
          steps: [r`Pontos onde a maior das coordenadas (em módulo) vale $k$.`],
          answer: r`Quadrados centrados na origem, de lado $2k$`,
        },
        {
          statement: r`A temperatura numa placa é $T=\dfrac{100}{1+x^2+2y^2}$. Descreva a isoterma $T=50$.`,
          hint: r`$1+x^2+2y^2=2$.`,
          steps: [r`$x^2+2y^2=1$.`],
          answer: r`A elipse $x^2+2y^2=1$`,
        },
        {
          statement: r`Por que duas curvas de nível diferentes de uma mesma função nunca se cruzam?`,
          hint: r`Num ponto de cruzamento, quanto valeria $f$?`,
          steps: [r`$f$ teria dois valores diferentes no mesmo ponto.`],
          answer: r`Porque $f$ tem um único valor em cada ponto`,
        },
      ],
    ],
  },

  "limite-de-funcoes-de-varias-variaveis": {
    after: [
      {
        id: "caminhos",
        title: "Mostrar que não existe: caminhos",
        blocks: [
          {
            type: "text",
            text: r`No plano, dá para chegar a um ponto por infinitos caminhos: retas, parábolas, espirais. O limite existe só se **todos** levam ao mesmo valor. Por isso, para provar que **não existe**, basta achar dois caminhos com resultados diferentes.`,
          },
          {
            type: "example",
            statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$ não existe.`,
            steps: [r`Pela reta $y=mx$: $\dfrac{mx^2}{x^2(1+m^2)}=\dfrac{m}{1+m^2}$.`, r`Com $m=0$ dá $0$; com $m=1$ dá $\frac12$.`],
            answer: r`Não existe: depende da reta`,
          },
          {
            type: "warning",
            text: r`Dar o mesmo valor em todas as retas **não prova** que o limite existe: em $\frac{xy^2}{x^2+y^4}$ todas as retas dão $0$, mas a parábola $x=y^2$ dá $\frac12$.`,
          },
        ],
      },
      {
        id: "polares-confronto",
        title: "Mostrar que existe: polares e confronto",
        blocks: [
          {
            type: "text",
            text: r`Para provar que o limite em $(0,0)$ **existe**, troque para polares: $x=r\cos\theta$, $y=r\sen\theta$, e $r\to0$. Se $|f(x,y)-L|\le g(r)$ com $g(r)\to0$ **independente de** $\theta$, o limite é $L$.`,
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$.`,
            steps: [r`Em polares: $\dfrac{r^3\cos^2\theta\sen\theta}{r^2}=r\cos^2\theta\sen\theta$.`, r`$|r\cos^2\theta\sen\theta|\le r\to0$.`],
            answer: r`$0$`,
          },
          {
            type: "text",
            text: r`Regra prática para frações com polinômios: se o grau total do numerador é **maior** que o do denominador (e o denominador só zera na origem, como $x^2+y^2$), o limite tende a ser $0$; se é **igual**, quase sempre depende do caminho.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(1,2)}(x^2+xy)$.`,
          hint: r`Polinômio: substitua.`,
          steps: [r`$1+2$.`],
          answer: r`$3$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x+y+1}{x^2+1}$.`,
          hint: r`O denominador não zera.`,
          steps: [r`$\frac11$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(1,1)}\frac{x^2-y^2}{x-y}$.`,
          hint: r`Fatore.`,
          steps: [r`$x+y\to2$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}e^{x^2+y^2}$.`,
          hint: r`Contínua.`,
          steps: [r`$e^0$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(\pi,0)}\cos(x+y)$.`,
          hint: r`Contínua.`,
          steps: [r`$\cos\pi$.`],
          answer: r`$-1$`,
        },
      ],
      [
        {
          statement: r`Mostre, usando retas $y=mx$, que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$ não existe.`,
          hint: r`O resultado depende de $m$.`,
          steps: [r`$\frac m{1+m^2}$: $0$ para $m=0$ e $\frac12$ para $m=1$.`],
          answer: r`Não existe`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2+y^2}{\sqrt{x^2+y^2+1}-1}$.`,
          hint: r`Conjugado.`,
          steps: [r`$\dfrac{(x^2+y^2)(\sqrt{x^2+y^2+1}+1)}{x^2+y^2}\to2$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{\sqrt{x^2+y^2}}$.`,
          hint: r`Polares.`,
          steps: [r`$r\cos\theta\sen\theta$, com módulo $\le r$.`],
          answer: r`$0$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^3+y^3}{x^2+y^2}$.`,
          hint: r`Polares.`,
          steps: [r`$r(\cos^3\theta+\sen^3\theta)$, com módulo $\le2r$.`],
          answer: r`$0$`,
        },
      ],
      [
        {
          statement: r`Existe $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2}{x^2+y^2}$?`,
          hint: r`Eixo $x$ e eixo $y$.`,
          steps: [r`$y=0$: $1$. $x=0$: $0$.`],
          answer: r`Não existe`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{\sen(x^2+y^2)}{x^2+y^2}$.`,
          hint: r`$u=x^2+y^2\to0$.`,
          steps: [r`$\frac{\sen u}u\to1$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^4}$ não existe.`,
          hint: r`Retas dão $0$; tente $x=y^2$.`,
          steps: [r`$x=y^2$: $\dfrac{y^4}{2y^4}=\dfrac12$.`],
          answer: r`Não existe ($0$ pelas retas, $\frac12$ pela parábola)`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y^2}{x^2+y^2}$.`,
          hint: r`Polares.`,
          steps: [r`$r^2\cos^2\theta\sen^2\theta\to0$.`],
          answer: r`$0$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^4-y^4}{x^2+y^2}$.`,
          hint: r`Diferença de quadrados.`,
          steps: [r`$\frac{(x^2-y^2)(x^2+y^2)}{x^2+y^2}=x^2-y^2\to0$.`],
          answer: r`$0$`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}(x^2+y^2)\ln(x^2+y^2)$.`,
          hint: r`$u=x^2+y^2\to0^+$ e $u\ln u\to0$.`,
          steps: [r`Limite de uma variável: $\lim_{u\to0^+}u\ln u=0$ (L'Hôpital).`],
          answer: r`$0$`,
        },
        {
          statement: r`Existe $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy^3}{x^2+y^6}$?`,
          hint: r`Compare $y=0$ com $x=y^3$.`,
          steps: [r`$y=0$: $0$. $x=y^3$: $\dfrac{y^6}{2y^6}=\dfrac12$.`],
          answer: r`Não existe`,
        },
      ],
    ],
  },

  "derivadas-parciais-e-vetor-gradiente": {
    after: [
      {
        id: "como-calcular-parciais",
        title: "Como calcular e o que significa",
        blocks: [
          {
            type: "text",
            text: r`Para calcular $f_x$, trate $y$ como **constante** e derive em $x$ normalmente. Para $f_y$, o contrário. Geometricamente, $f_x(a,b)$ é a inclinação da superfície quando andamos na direção do eixo $x$ a partir de $(a,b)$.`,
          },
          {
            type: "example",
            statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=x^2\sen y+e^{xy}$.`,
            steps: [r`$f_x=2x\sen y+ye^{xy}$ ($\sen y$ é constante).`, r`$f_y=x^2\cos y+xe^{xy}$ ($x^2$ é constante).`],
            answer: r`$f_x=2x\sen y+ye^{xy}$ e $f_y=x^2\cos y+xe^{xy}$`,
          },
          {
            type: "formula",
            title: "Segunda ordem e Clairaut",
            text: r`$f_{xx}=(f_x)_x$, $f_{xy}=(f_x)_y$, $f_{yx}$, $f_{yy}$. Se as derivadas segundas são contínuas, $$f_{xy}=f_{yx}\qquad\text{(Clairaut)}$$`,
          },
        ],
      },
      {
        id: "gradiente-significado",
        title: "O que o gradiente diz",
        blocks: [
          {
            type: "formula",
            title: "Gradiente",
            text: r`$$\nabla f=(f_x,\,f_y)\qquad\text{ou}\qquad\nabla f=(f_x,\,f_y,\,f_z)$$`,
          },
          {
            type: "list",
            items: [
              r`$\nabla f$ aponta na direção em que $f$ **cresce mais rápido**.`,
              r`$|\nabla f|$ é essa taxa máxima de crescimento.`,
              r`$\nabla f$ é **perpendicular** às curvas (ou superfícies) de nível.`,
              r`$\nabla f=\mathbf 0$ nos pontos críticos (candidatos a máximo e mínimo).`,
            ],
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=x^2y+y^3$.`,
          hint: r`Uma variável constante por vez.`,
          steps: [r`$f_x=2xy$; $f_y=x^2+3y^2$.`],
          answer: r`$f_x=2xy$ e $f_y=x^2+3y^2$`,
        },
        {
          statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=\ln(x+y)$.`,
          hint: r`Cadeia.`,
          steps: [r`Ambas dão $\frac1{x+y}$.`],
          answer: r`$f_x=f_y=\dfrac1{x+y}$`,
        },
      ],
      [
        {
          statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=e^{xy}$.`,
          hint: r`Cadeia.`,
          steps: [r`$f_x=ye^{xy}$; $f_y=xe^{xy}$.`],
          answer: r`$f_x=ye^{xy}$ e $f_y=xe^{xy}$`,
        },
        {
          statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=\dfrac xy$.`,
          hint: r`$x\cdot y^{-1}$.`,
          steps: [r`$f_x=\frac1y$; $f_y=-\frac{x}{y^2}$.`],
          answer: r`$f_x=\dfrac1y$ e $f_y=-\dfrac{x}{y^2}$`,
        },
        {
          statement: r`Calcule $f_{xx}$, $f_{yy}$ e $f_{xy}$ para $f(x,y)=x^3y^2$.`,
          hint: r`$f_x=3x^2y^2$, $f_y=2x^3y$.`,
          steps: [r`$f_{xx}=6xy^2$, $f_{yy}=2x^3$, $f_{xy}=6x^2y$.`],
          answer: r`$f_{xx}=6xy^2$, $f_{yy}=2x^3$, $f_{xy}=6x^2y$`,
        },
        {
          statement: r`Calcule $\nabla f(3,4)$ para $f(x,y)=\sqrt{x^2+y^2}$.`,
          hint: r`$f_x=\frac{x}{\sqrt{x^2+y^2}}$.`,
          steps: [r`$\left(\frac35,\frac45\right)$.`],
          answer: r`$\nabla f(3,4)=\left(\dfrac35,\dfrac45\right)$`,
        },
      ],
      [
        {
          statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=\sen(xy^2)$.`,
          hint: r`Cadeia.`,
          steps: [r`$f_x=y^2\cos(xy^2)$; $f_y=2xy\cos(xy^2)$.`],
          answer: r`$f_x=y^2\cos(xy^2)$ e $f_y=2xy\cos(xy^2)$`,
        },
        {
          statement: r`Calcule $\nabla f$ para $f(x,y,z)=xyz+z^2$.`,
          hint: r`Três parciais.`,
          steps: [r`$(yz,\ xz,\ xy+2z)$.`],
          answer: r`$\nabla f=(yz,\ xz,\ xy+2z)$`,
        },
        {
          statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=\arctg\dfrac yx$.`,
          hint: r`$\left(\arctg u\right)'=\frac{u'}{1+u^2}$.`,
          steps: [r`$f_x=\dfrac{-y/x^2}{1+y^2/x^2}$ e $f_y=\dfrac{1/x}{1+y^2/x^2}$.`],
          answer: r`$f_x=-\dfrac{y}{x^2+y^2}$ e $f_y=\dfrac{x}{x^2+y^2}$`,
        },
        {
          statement: r`Calcule $f_{xy}$ para $f(x,y)=e^x\sen y$.`,
          hint: r`$f_x=e^x\sen y$.`,
          steps: [r`Derive em $y$: $e^x\cos y$.`],
          answer: r`$f_{xy}=e^x\cos y$`,
        },
      ],
      [
        {
          statement: r`Verifique que $u=e^{-k^2t}\sen kx$ satisfaz $u_t=u_{xx}$.`,
          hint: r`Calcule as duas.`,
          steps: [r`$u_t=-k^2u$ e $u_{xx}=-k^2u$.`],
          answer: r`$u_t=u_{xx}=-k^2e^{-k^2t}\sen kx$`,
        },
        {
          statement: r`Verifique que $u=\sen(x-ct)$ satisfaz a equação da onda $u_{tt}=c^2u_{xx}$.`,
          hint: r`Derive duas vezes em $t$ e em $x$.`,
          steps: [r`$u_{tt}=-c^2\sen(x-ct)$ e $u_{xx}=-\sen(x-ct)$.`],
          answer: r`$u_{tt}=c^2u_{xx}$`,
        },
        {
          statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=x^y$ ($x>0$).`,
          hint: r`Em $x$ é potência; em $y$ é exponencial.`,
          steps: [r`$f_x=yx^{y-1}$; $f_y=x^y\ln x$.`],
          answer: r`$f_x=yx^{y-1}$ e $f_y=x^y\ln x$`,
        },
        {
          statement: r`A função $f(x,y)=x^2-y^2$ é harmônica ($f_{xx}+f_{yy}=0$)?`,
          hint: r`$f_{xx}=2$, $f_{yy}=-2$.`,
          steps: [r`$2-2=0$.`],
          answer: r`Sim`,
        },
      ],
    ],
  },

  "regra-da-cadeia": {
    after: [
      {
        id: "arvore",
        title: "A árvore de dependências",
        blocks: [
          {
            type: "text",
            text: r`Desenhe uma árvore: $z$ no topo, as variáveis de que ele depende ($x$, $y$) no meio, e as variáveis finais ($t$, ou $s$ e $t$) embaixo. Para derivar $z$ em relação a uma variável final, some, **por todos os caminhos** até ela, o produto das derivadas ao longo do caminho.`,
          },
          {
            type: "formula",
            title: "Os dois casos mais comuns",
            text: r`$$\frac{dz}{dt}=\frac{\partial z}{\partial x}\frac{dx}{dt}+\frac{\partial z}{\partial y}\frac{dy}{dt}\qquad\qquad\frac{\partial z}{\partial s}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial s}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial s}$$`,
          },
          {
            type: "example",
            statement: r`Com $z=x^2+y^2$, $x=st$ e $y=s+t$, calcule $\dfrac{\partial z}{\partial s}$.`,
            steps: [r`$z_x=2x$, $z_y=2y$, $x_s=t$, $y_s=1$.`, r`$2x\cdot t+2y\cdot1=2st^2+2(s+t)$.`],
            answer: r`$\dfrac{\partial z}{\partial s}=2st^2+2s+2t$`,
          },
        ],
      },
      {
        id: "implicita-formula",
        title: "Derivação implícita pela regra da cadeia",
        blocks: [
          {
            type: "formula",
            title: "Fórmulas",
            text: r`Se $F(x,y)=0$ define $y(x)$: $\ \dfrac{dy}{dx}=-\dfrac{F_x}{F_y}$. $\quad$ Se $F(x,y,z)=0$ define $z(x,y)$: $\ \dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}$, $\ \dfrac{\partial z}{\partial y}=-\dfrac{F_y}{F_z}$.`,
          },
          {
            type: "warning",
            text: r`O sinal de menos é fácil de esquecer. E as fórmulas só valem onde o denominador ($F_y$ ou $F_z$) não é zero.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Com $z=x^2y$, $x=t$ e $y=t^2$, calcule $\dfrac{dz}{dt}$ pela regra da cadeia.`,
          hint: r`$z_x x'+z_y y'$.`,
          steps: [r`$2xy\cdot1+x^2\cdot2t=2t^3+2t^3$.`],
          answer: r`$\dfrac{dz}{dt}=4t^3$ (confere com $z=t^4$)`,
        },
        {
          statement: r`Com $z=x+y$, $x=\cos t$ e $y=\sen t$, calcule $\dfrac{dz}{dt}$.`,
          hint: r`$z_x=z_y=1$.`,
          steps: [r`$-\sen t+\cos t$.`],
          answer: r`$\cos t-\sen t$`,
        },
        {
          statement: r`Use $\dfrac{dy}{dx}=-\dfrac{F_x}{F_y}$ em $x^2+y^2=1$.`,
          hint: r`$F=x^2+y^2-1$.`,
          steps: [r`$-\frac{2x}{2y}$.`],
          answer: r`$\dfrac{dy}{dx}=-\dfrac xy$`,
        },
        {
          statement: r`Com $z=e^xy$, $x=t^2$ e $y=t$, calcule $\dfrac{dz}{dt}$ em $t=1$.`,
          hint: r`$z_x=e^xy$, $z_y=e^x$.`,
          steps: [r`Em $t=1$: $e\cdot1\cdot2+e\cdot1$.`],
          answer: r`$3e$`,
        },
        {
          statement: r`Ache $\dfrac{dy}{dx}$ em $x^3+y^3=2xy$.`,
          hint: r`$F=x^3+y^3-2xy$.`,
          steps: [r`$F_x=3x^2-2y$ e $F_y=3y^2-2x$.`],
          answer: r`$\dfrac{dy}{dx}=-\dfrac{3x^2-2y}{3y^2-2x}$`,
        },
      ],
      [
        {
          statement: r`Com $z=x^2+y^2$, $x=st$ e $y=s+t$, calcule $\dfrac{\partial z}{\partial s}$ e $\dfrac{\partial z}{\partial t}$.`,
          hint: r`$x_s=t$, $x_t=s$, $y_s=y_t=1$.`,
          steps: [r`$z_s=2xt+2y$ e $z_t=2xs+2y$.`],
          answer: r`$z_s=2st^2+2(s+t)$ e $z_t=2s^2t+2(s+t)$`,
        },
        {
          statement: r`Com $w=xyz$, $x=t$, $y=t^2$ e $z=t^3$, calcule $\dfrac{dw}{dt}$.`,
          hint: r`$yz\cdot1+xz\cdot2t+xy\cdot3t^2$.`,
          steps: [r`$t^5+2t^5+3t^5$.`],
          answer: r`$6t^5$`,
        },
        {
          statement: r`Em $x^2+y^2+z^2=3$, calcule $\dfrac{\partial z}{\partial x}$ no ponto $(1,1,1)$.`,
          hint: r`$-\frac{F_x}{F_z}=-\frac xz$.`,
          steps: [r`$-\frac11$.`],
          answer: r`$-1$`,
        },
        {
          statement: r`A temperatura numa placa é $T=x^2+y$ e uma partícula anda por $x=\cos t$, $y=\sen t$. Quanto vale $\dfrac{dT}{dt}$ em $t=0$?`,
          hint: r`$T_xx'+T_yy'$.`,
          steps: [r`$2x(-\sen t)+1\cdot\cos t$ em $t=0$: $0+1$.`],
          answer: r`$1$`,
        },
      ],
      [
        {
          statement: r`Se $z=f(x-y)$, com $f$ derivável, quanto vale $z_x+z_y$?`,
          hint: r`$z_x=f'$, $z_y=-f'$.`,
          steps: [r`$f'-f'$.`],
          answer: r`$0$`,
        },
        {
          statement: r`Em $e^z=xyz$, calcule $\dfrac{\partial z}{\partial x}$.`,
          hint: r`$F=e^z-xyz$.`,
          steps: [r`$F_x=-yz$ e $F_z=e^z-xy$.`],
          answer: r`$\dfrac{\partial z}{\partial x}=\dfrac{yz}{e^z-xy}$`,
        },
        {
          statement: r`O raio de um cilindro cresce $0{,}1$ cm/s e a altura diminui $0{,}2$ cm/s. Com que rapidez varia o volume quando $r=2$ e $h=5$?`,
          hint: r`$V=\pi r^2h$: $V'=2\pi rh\,r'+\pi r^2h'$.`,
          steps: [r`$2\pi\cdot10\cdot0{,}1+\pi\cdot4\cdot(-0{,}2)=2\pi-0{,}8\pi$.`],
          answer: r`$1{,}2\pi\approx3{,}77$ cm³/s`,
        },
        {
          statement: r`Se $z=f(x,y)$ com $x=r\cos\theta$, $y=r\sen\theta$, escreva $\dfrac{\partial z}{\partial\theta}$.`,
          hint: r`$x_\theta=-r\sen\theta$, $y_\theta=r\cos\theta$.`,
          steps: [r`$f_x x_\theta+f_y y_\theta$.`],
          answer: r`$\dfrac{\partial z}{\partial\theta}=-r\sen\theta\,f_x+r\cos\theta\,f_y$`,
        },
      ],
      [
        {
          statement: r`Se $z=f(x^2-y^2)$, calcule $y\,z_x+x\,z_y$.`,
          hint: r`$z_x=2xf'$, $z_y=-2yf'$.`,
          steps: [r`$2xyf'-2xyf'$.`],
          answer: r`$0$`,
        },
        {
          statement: r`Para $f(x,y)=x^3+xy^2$, calcule $x\,f_x+y\,f_y$ e compare com $f$.`,
          hint: r`$f$ é homogênea de grau $3$.`,
          steps: [r`$x(3x^2+y^2)+y(2xy)=3x^3+3xy^2$.`],
          answer: r`$xf_x+yf_y=3f$ (relação de Euler)`,
        },
        {
          statement: r`Num gás ideal, $P=\dfrac{kT}{V}$ com $k=8{,}31$. Se $T=300$ K cresce $2$ K/s e $V=100$ L cresce $1$ L/s, com que rapidez varia $P$?`,
          hint: r`$P'=k\left(\frac{T'}V-\frac{TV'}{V^2}\right)$.`,
          steps: [r`$8{,}31\,(0{,}02-0{,}03)$.`],
          answer: r`$\approx-0{,}083$ por segundo (a pressão cai)`,
        },
      ],
    ],
  },

  "plano-tangente": {
    after: [
      {
        id: "duas-formas",
        title: "As duas formas do plano tangente",
        blocks: [
          {
            type: "formula",
            title: "Gráfico z = f(x, y), no ponto (a, b, f(a, b))",
            text: r`$$z=f(a,b)+f_x(a,b)\,(x-a)+f_y(a,b)\,(y-b)$$`,
          },
          {
            type: "formula",
            title: "Superfície de nível F(x, y, z) = k, no ponto P",
            text: r`$$\nabla F(P)\cdot\big((x,y,z)-P\big)=0$$ O gradiente é o vetor normal. Isso serve para esferas, elipsoides e qualquer superfície que não esteja na forma $z=f(x,y)$.`,
          },
          {
            type: "example",
            statement: r`Ache o plano tangente à esfera $x^2+y^2+z^2=14$ em $(1,2,3)$.`,
            steps: [r`$\nabla F=(2x,2y,2z)=(2,4,6)$ no ponto.`, r`$2(x-1)+4(y-2)+6(z-3)=0$.`],
            answer: r`$x+2y+3z=14$`,
          },
        ],
      },
      {
        id: "diferencial",
        title: "Aproximação linear e diferencial",
        blocks: [
          {
            type: "text",
            text: r`Perto do ponto, a superfície quase coincide com o plano tangente. Então $f(a+\Delta x,b+\Delta y)\approx f(a,b)+f_x\Delta x+f_y\Delta y$. A **diferencial** $dz=f_x\,dx+f_y\,dy$ estima a variação de $f$ e é a ferramenta para propagar erros de medida.`,
          },
          {
            type: "example",
            statement: r`Um cilindro tem $r=3\pm0{,}01$ cm e $h=10\pm0{,}02$ cm. Estime o erro máximo no volume.`,
            steps: [r`$dV=2\pi rh\,dr+\pi r^2\,dh$.`, r`$2\pi\cdot30\cdot0{,}01+\pi\cdot9\cdot0{,}02=0{,}6\pi+0{,}18\pi$.`],
            answer: r`$\approx0{,}78\pi\approx2{,}45$ cm³`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Ache o plano tangente a $z=x^2+y^2$ em $(1,1,2)$.`,
          hint: r`$f_x=f_y=2$ no ponto.`,
          steps: [r`$z=2+2(x-1)+2(y-1)$.`],
          answer: r`$z=2x+2y-2$`,
        },
        {
          statement: r`Qual é o plano tangente a $z=3x-y+2$ em qualquer ponto?`,
          hint: r`O gráfico já é um plano.`,
          steps: [r`A melhor aproximação linear de um plano é ele mesmo.`],
          answer: r`O próprio plano $z=3x-y+2$`,
        },
        {
          statement: r`Ache o plano tangente à esfera $x^2+y^2+z^2=14$ em $(1,2,3)$.`,
          hint: r`Normal $\nabla F=(2,4,6)$.`,
          steps: [r`$2(x-1)+4(y-2)+6(z-3)=0$.`],
          answer: r`$x+2y+3z=14$`,
        },
        {
          statement: r`Dê um vetor normal ao plano tangente de $z=xy$ em $(1,1,1)$.`,
          hint: r`Para $z=f$: $(f_x,f_y,-1)$.`,
          steps: [r`$f_x=y=1$ e $f_y=x=1$.`],
          answer: r`$(1,1,-1)$`,
        },
      ],
      [
        {
          statement: r`Ache o plano tangente a $z=e^x\cos y$ em $(0,0,1)$.`,
          hint: r`$f_x=1$, $f_y=0$.`,
          steps: [r`$z=1+x$.`],
          answer: r`$z=1+x$`,
        },
        {
          statement: r`Ache o plano tangente a $z=\ln(x^2+y^2)$ em $(1,0,0)$.`,
          hint: r`$f_x=\frac{2x}{x^2+y^2}$.`,
          steps: [r`$f_x=2$, $f_y=0$.`],
          answer: r`$z=2(x-1)$`,
        },
        {
          statement: r`Calcule a diferencial de $z=x^2y$.`,
          hint: r`$dz=f_xdx+f_ydy$.`,
          steps: [r`$2xy\,dx+x^2\,dy$.`],
          answer: r`$dz=2xy\,dx+x^2\,dy$`,
        },
        {
          statement: r`Estime $(1{,}02)^3\,(0{,}97)^2$ pela linearização de $f=x^3y^2$ em $(1,1)$.`,
          hint: r`$f_x=3$, $f_y=2$ em $(1,1)$.`,
          steps: [r`$1+3(0{,}02)+2(-0{,}03)$.`],
          answer: r`$\approx1{,}00$`,
        },
      ],
      [
        {
          statement: r`Ache o plano tangente ao elipsoide $x^2+2y^2+3z^2=6$ em $(1,1,1)$.`,
          hint: r`$\nabla F=(2,4,6)$.`,
          steps: [r`$2(x-1)+4(y-1)+6(z-1)=0$.`],
          answer: r`$x+2y+3z=6$`,
        },
        {
          statement: r`Ache a reta normal ao paraboloide $z=x^2+y^2$ em $(1,2,5)$.`,
          hint: r`Normal $(f_x,f_y,-1)=(2,4,-1)$.`,
          steps: [r`Reta pelo ponto na direção da normal.`],
          answer: r`$(x,y,z)=(1,2,5)+t(2,4,-1)$`,
        },
        {
          statement: r`Em que ponto o plano tangente a $z=x^2+y^2$ é paralelo ao plano $z=2x+4y$?`,
          hint: r`$f_x=2$ e $f_y=4$.`,
          steps: [r`$2x=2$, $2y=4$.`],
          answer: r`Em $(1,2,5)$`,
        },
        {
          statement: r`Um cilindro tem $r=3\pm0{,}01$ cm e $h=10\pm0{,}02$ cm. Estime o erro máximo no volume.`,
          hint: r`$dV=2\pi rh\,dr+\pi r^2dh$.`,
          steps: [r`$0{,}6\pi+0{,}18\pi$.`],
          answer: r`$\approx0{,}78\pi\approx2{,}45$ cm³`,
        },
        {
          statement: r`Ache o plano tangente a $z=\dfrac xy$ em $(2,1,2)$.`,
          hint: r`$f_x=\frac1y$, $f_y=-\frac x{y^2}$.`,
          steps: [r`$f_x=1$, $f_y=-2$: $z=2+(x-2)-2(y-1)$.`],
          answer: r`$z=x-2y+2$`,
        },
      ],
      [
        {
          statement: r`Ache o plano tangente ao cone $z^2=x^2+y^2$ em $(3,4,5)$ e verifique que ele passa pela origem.`,
          hint: r`$\nabla F=(2x,2y,-2z)$.`,
          steps: [r`$6(x-3)+8(y-4)-10(z-5)=0$, ou seja, $3x+4y-5z=0$.`],
          answer: r`$3x+4y-5z=0$, que contém a origem`,
        },
        {
          statement: r`Em que pontos da esfera $x^2+y^2+z^2=9$ o plano tangente é paralelo a $2x+y-2z=0$?`,
          hint: r`O ponto é paralelo à normal: $(x,y,z)=t(2,1,-2)$.`,
          steps: [r`$9t^2=9$: $t=\pm1$.`],
          answer: r`$(2,1,-2)$ e $(-2,-1,2)$`,
        },
        {
          statement: r`O paraboloide $z=x^2+y^2$ e a esfera $x^2+y^2+z^2=6$ se cruzam em $(1,1,2)$. Ache a reta tangente à curva de interseção nesse ponto.`,
          hint: r`A direção é o produto vetorial das duas normais.`,
          steps: [r`Normais $(2,2,-1)$ e $(2,2,4)$; produto vetorial $(10,-10,0)$.`],
          answer: r`$(x,y,z)=(1,1,2)+t(1,-1,0)$`,
        },
        {
          statement: r`Os lados de um retângulo são medidos com erro relativo de $2\%$ cada. Estime o erro relativo na área.`,
          hint: r`$\frac{dA}{A}=\frac{dx}x+\frac{dy}y$.`,
          steps: [r`$2\%+2\%$.`],
          answer: r`$\approx4\%$`,
        },
      ],
    ],
  },

  "derivadas-direcionais": {
    after: [
      {
        id: "formula-direcional",
        title: "A fórmula e o vetor unitário",
        blocks: [
          {
            type: "formula",
            title: "Derivada direcional",
            text: r`$$D_{\mathbf u}f=\nabla f\cdot\mathbf u,\qquad|\mathbf u|=1$$ Ela mede a taxa de variação de $f$ quando andamos na direção $\mathbf u$.`,
          },
          {
            type: "warning",
            text: r`A direção quase sempre vem como um vetor qualquer, como $(3,4)$. **Normalize antes**: $\mathbf u=\frac{(3,4)}{5}$. Usar o vetor sem normalizar multiplica a resposta pelo comprimento dele.`,
          },
          {
            type: "example",
            statement: r`Ache a derivada de $f=x^2y$ em $(1,2)$ na direção de $(1,1)$.`,
            steps: [r`$\nabla f=(2xy,x^2)=(4,1)$.`, r`$\mathbf u=\frac{(1,1)}{\sqrt2}$: $D_{\mathbf u}f=\frac{4+1}{\sqrt2}$.`],
            answer: r`$\dfrac{5}{\sqrt2}$`,
          },
        ],
      },
      {
        id: "maior-crescimento",
        title: "Crescimento máximo, mínimo e nulo",
        blocks: [
          {
            type: "text",
            text: r`Como $\nabla f\cdot\mathbf u=|\nabla f|\cos\theta$, a derivada direcional é **máxima** quando $\mathbf u$ aponta como $\nabla f$ (vale $|\nabla f|$), **mínima** na direção oposta (vale $-|\nabla f|$) e **zero** nas direções perpendiculares ao gradiente, que são as tangentes à curva de nível.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $D_{\mathbf u}f$ para $f=x+2y$ com $\mathbf u=(1,0)$.`,
          hint: r`É $f_x$.`,
          steps: [r`$\nabla f=(1,2)$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Calcule $D_{\mathbf u}f$ para $f=xy$ em $(1,1)$ com $\mathbf u=(0,1)$.`,
          hint: r`É $f_y=x$.`,
          steps: [r`$f_y(1,1)=1$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Calcule a derivada de $f=x^2+y^2$ em $(1,2)$ na direção do eixo $x$.`,
          hint: r`$f_x=2x$.`,
          steps: [r`$2\cdot1$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Qual é o vetor unitário na direção de $(3,4)$?`,
          hint: r`Divida pelo comprimento.`,
          steps: [r`$|(3,4)|=5$.`],
          answer: r`$\left(\dfrac35,\dfrac45\right)$`,
        },
      ],
      [
        {
          statement: r`Ache a derivada de $f=x^2y$ em $(1,2)$ na direção de $(1,1)$.`,
          hint: r`$\nabla f=(4,1)$.`,
          steps: [r`$\frac{(4,1)\cdot(1,1)}{\sqrt2}$.`],
          answer: r`$\dfrac5{\sqrt2}$`,
        },
        {
          statement: r`Ache a derivada de $f=e^x\sen y$ em $\left(0,\frac\pi2\right)$ na direção de $(1,1)$.`,
          hint: r`$\nabla f=(e^x\sen y,\ e^x\cos y)=(1,0)$.`,
          steps: [r`$\frac{1}{\sqrt2}$.`],
          answer: r`$\dfrac1{\sqrt2}$`,
        },
        {
          statement: r`Qual é a taxa máxima de crescimento de $f=x^2+y^2$ em $(3,4)$?`,
          hint: r`$|\nabla f|$.`,
          steps: [r`$|(6,8)|$.`],
          answer: r`$10$`,
        },
        {
          statement: r`Em que direção $f=xy$ decresce mais rápido a partir de $(2,1)$?`,
          hint: r`$-\nabla f$.`,
          steps: [r`$\nabla f=(1,2)$.`],
          answer: r`Na direção de $-(1,2)$`,
        },
      ],
      [
        {
          statement: r`Ache a derivada de $f=xyz$ em $(1,1,1)$ na direção de $(1,2,2)$.`,
          hint: r`$\nabla f=(1,1,1)$ e $|(1,2,2)|=3$.`,
          steps: [r`$\frac{1+2+2}3$.`],
          answer: r`$\dfrac53$`,
        },
        {
          statement: r`Em que direções a derivada de $f=x^2+y^2$ em $(1,1)$ é zero?`,
          hint: r`Perpendiculares a $\nabla f=(2,2)$.`,
          steps: [r`Vetores unitários ortogonais a $(1,1)$.`],
          answer: r`$\pm\dfrac{(1,-1)}{\sqrt2}$`,
        },
        {
          statement: r`A temperatura é $T=100-x^2-2y^2$. A partir de $(2,1)$, em que direção esquenta mais rápido, e a que taxa?`,
          hint: r`$\nabla T=(-2x,-4y)$.`,
          steps: [r`$\nabla T(2,1)=(-4,-4)$; $|\nabla T|=4\sqrt2$.`],
          answer: r`Na direção de $(-1,-1)$, a $4\sqrt2$ por unidade`,
        },
        {
          statement: r`Ache a derivada de $f=\ln(x^2+y^2)$ em $(1,1)$ na direção do ponto $(4,5)$.`,
          hint: r`Direção $(3,4)$; $\nabla f=(1,1)$.`,
          steps: [r`$\frac{3+4}5$.`],
          answer: r`$\dfrac75$`,
        },
      ],
      [
        {
          statement: r`Num ponto $P$, a derivada de $f$ na direção $(1,0)$ é $3$ e na direção $(0,1)$ é $4$. Qual é a taxa máxima de crescimento de $f$ em $P$?`,
          hint: r`Essas são $f_x$ e $f_y$.`,
          steps: [r`$\nabla f(P)=(3,4)$.`],
          answer: r`$5$`,
        },
        {
          statement: r`Uma partícula parte de $(1,2)$ e se move sempre na direção de maior crescimento de $f=x^2+y^2$. Que caminho ela segue?`,
          hint: r`$\nabla f=(2x,2y)$ aponta para fora, radialmente.`,
          steps: [r`O gradiente tem a direção do próprio vetor posição.`],
          answer: r`A semirreta $y=2x$, afastando-se da origem`,
        },
        {
          statement: r`Ache a derivada de $f=x^2+y^2+z^2$ em $(1,1,1)$ na direção da origem.`,
          hint: r`Direção $-(1,1,1)$; $\nabla f=(2,2,2)$.`,
          steps: [r`$\frac{-6}{\sqrt3}$.`],
          answer: r`$-2\sqrt3$`,
        },
      ],
    ],
  },

  "pontos-criticos-de-funcoes-de-varias-variaveis": {
    after: [
      {
        id: "teste-hessiano",
        title: "O teste da 2ª derivada (hessiano)",
        blocks: [
          {
            type: "formula",
            title: "Classificação de um ponto crítico",
            text: r`Nos pontos com $\nabla f=\mathbf 0$, calcule $D=f_{xx}f_{yy}-f_{xy}^2$. $D>0$ e $f_{xx}>0$: **mínimo local**. $D>0$ e $f_{xx}<0$: **máximo local**. $D<0$: **ponto de sela**. $D=0$: o teste não decide.`,
          },
          {
            type: "example",
            statement: r`Ache e classifique os pontos críticos de $f=x^3-3x+y^2$.`,
            steps: [
              r`$f_x=3x^2-3=0$ e $f_y=2y=0$: pontos $(1,0)$ e $(-1,0)$.`,
              r`$f_{xx}=6x$, $f_{yy}=2$, $f_{xy}=0$: $D=12x$.`,
              r`$(1,0)$: $D=12>0$, $f_{xx}>0$. $(-1,0)$: $D=-12<0$.`,
            ],
            answer: r`Mínimo local $-2$ em $(1,0)$; sela em $(-1,0)$`,
          },
          {
            type: "text",
            text: r`Um **ponto de sela** é um crítico que não é máximo nem mínimo: numa direção a função sobe, na outra desce, como $f=x^2-y^2$ na origem.`,
          },
          {
            type: "warning",
            text: r`Quando $D=0$, analise direto: $x^4+y^4$ e $-x^4-y^4$ têm $D=0$ na origem, e uma tem mínimo, a outra máximo.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Ache e classifique o ponto crítico de $f=x^2+2y^2-2x+4y$.`,
          hint: r`$f_x=2x-2$, $f_y=4y+4$.`,
          steps: [r`$(1,-1)$; $D=8>0$, $f_{xx}>0$; $f(1,-1)=1+2-2-4$.`],
          answer: r`Mínimo $-3$ em $(1,-1)$`,
        },
        {
          statement: r`Classifique o ponto crítico de $f=xy$.`,
          hint: r`$f_{xx}=f_{yy}=0$, $f_{xy}=1$.`,
          steps: [r`$D=-1<0$.`],
          answer: r`Sela em $(0,0)$`,
        },
        {
          statement: r`Ache e classifique o ponto crítico de $f=4-x^2-y^2$.`,
          hint: r`$\nabla f=(-2x,-2y)$.`,
          steps: [r`$(0,0)$; $D=4>0$, $f_{xx}=-2<0$.`],
          answer: r`Máximo $4$ em $(0,0)$`,
        },
        {
          statement: r`Quais são os pontos críticos de $f=x^2+y^2$?`,
          hint: r`$\nabla f=\mathbf 0$.`,
          steps: [r`$(2x,2y)=(0,0)$.`],
          answer: r`Só $(0,0)$, mínimo $0$`,
        },
      ],
      [
        {
          statement: r`Ache e classifique os pontos críticos de $f=x^3-3x+y^2$.`,
          hint: r`$(\pm1,0)$; $D=12x$.`,
          steps: [r`$(1,0)$: mínimo. $(-1,0)$: sela.`],
          answer: r`Mínimo $-2$ em $(1,0)$; sela em $(-1,0)$`,
        },
        {
          statement: r`Ache e classifique o ponto crítico de $f=x^2+xy+y^2-3x$.`,
          hint: r`$2x+y=3$, $x+2y=0$.`,
          steps: [r`$(2,-1)$; $D=4-1=3>0$, $f_{xx}=2>0$; $f=4-2+1-6$.`],
          answer: r`Mínimo $-3$ em $(2,-1)$`,
        },
        {
          statement: r`Ache e classifique o ponto crítico de $f=e^{-(x^2+y^2)}$.`,
          hint: r`$\nabla f=-2e^{-(x^2+y^2)}(x,y)$.`,
          steps: [r`Só $(0,0)$, onde $f=1$ e $f<1$ em volta.`],
          answer: r`Máximo $1$ em $(0,0)$`,
        },
        {
          statement: r`Classifique o ponto crítico de $f=x^2-4xy+y^2$.`,
          hint: r`$f_{xx}=2$, $f_{yy}=2$, $f_{xy}=-4$.`,
          steps: [r`$D=4-16<0$.`],
          answer: r`Sela em $(0,0)$`,
        },
      ],
      [
        {
          statement: r`Classifique o ponto crítico de $f=x^4+y^4$.`,
          hint: r`$D=0$ na origem; olhe os valores.`,
          steps: [r`$f\ge0$ e $f(0,0)=0$.`],
          answer: r`O teste falha ($D=0$), mas é mínimo global`,
        },
        {
          statement: r`Ache e classifique os pontos críticos de $f=xy(1-x-y)$.`,
          hint: r`$f_x=y(1-2x-y)$, $f_y=x(1-x-2y)$.`,
          steps: [
            r`Pontos: $(0,0)$, $(1,0)$, $(0,1)$, $\left(\frac13,\frac13\right)$.`,
            r`Nos três primeiros $D=-1$. Em $\left(\frac13,\frac13\right)$: $f_{xx}=f_{yy}=-\frac23$, $f_{xy}=-\frac13$, $D=\frac13>0$.`,
          ],
          answer: r`Máximo local $\frac1{27}$ em $\left(\frac13,\frac13\right)$; selas nos outros três`,
        },
        {
          statement: r`Ache a reta $y=mx+b$ que melhor se ajusta (mínimos quadrados) aos pontos $(0,1)$, $(1,2)$ e $(2,4)$.`,
          hint: r`Minimize $S=\sum(mx_i+b-y_i)^2$: $S_m=S_b=0$.`,
          steps: [r`$5m+3b=10$ e $3m+3b=7$.`, r`$m=\frac32$ e $b=\frac56$.`],
          answer: r`$y=\dfrac32x+\dfrac56$`,
        },
      ],
      [
        {
          statement: r`Para quais $k$ a origem é mínimo local de $f=x^2+y^2+kxy$?`,
          hint: r`$D=4-k^2$.`,
          steps: [r`$D>0$ e $f_{xx}=2>0$.`],
          answer: r`$-2<k<2$`,
        },
        {
          statement: r`Ache e classifique os pontos críticos de $f=x^3+y^3-3x-12y$.`,
          hint: r`$x=\pm1$, $y=\pm2$; $D=36xy$.`,
          steps: [r`$(1,2)$: $D>0$, $f_{xx}>0$. $(-1,-2)$: $D>0$, $f_{xx}<0$. Os outros dois: $D<0$.`],
          answer: r`Mínimo $-18$ em $(1,2)$; máximo $18$ em $(-1,-2)$; selas em $(1,-2)$ e $(-1,2)$`,
        },
        {
          statement: r`Uma caixa sem tampa deve ter volume $32$ m³. Que medidas gastam menos material?`,
          hint: r`$S=xy+\frac{64}x+\frac{64}y$.`,
          steps: [r`$S_x=y-\frac{64}{x^2}=0$, $S_y=x-\frac{64}{y^2}=0$: $x=y=4$.`, r`Altura $\frac{32}{16}$.`],
          answer: r`Base $4\times4$ e altura $2$`,
        },
      ],
    ],
  },

  "multiplicadores-de-lagrange": {
    after: [
      {
        id: "ideia-lagrange",
        title: "A ideia geométrica",
        blocks: [
          {
            type: "text",
            text: r`Queremos o maior (ou menor) valor de $f$ andando só sobre a curva $g=k$. Num ponto ótimo, a curva de nível de $f$ **tangencia** a restrição: se cruzasse, daria para andar sobre a restrição e aumentar $f$. Curvas tangentes têm gradientes paralelos.`,
          },
          {
            type: "formula",
            title: "O sistema de Lagrange",
            text: r`$$\nabla f=\lambda\,\nabla g,\qquad g(x,y)=k$$ Resolva, calcule $f$ em todos os pontos encontrados e compare: o maior é o máximo e o menor é o mínimo (se a restrição for limitada e fechada).`,
          },
          {
            type: "example",
            statement: r`Maximize $f=xy$ com $x+y=10$.`,
            steps: [r`$(y,x)=\lambda(1,1)$: $x=y$.`, r`$2x=10$: $(5,5)$.`],
            answer: r`Máximo $25$ em $(5,5)$`,
          },
          {
            type: "text",
            text: r`Com duas restrições $g=k$ e $h=c$, o sistema vira $\nabla f=\lambda\nabla g+\mu\nabla h$, mais as duas restrições.`,
          },
          {
            type: "warning",
            text: r`Para resolver o sistema, isole $\lambda$ nas equações e iguale, ou divida uma equação pela outra; mas cuidado para não dividir por zero e perder soluções com $x=0$ ou $y=0$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Maximize $f=xy$ com $x+y=10$.`,
          hint: r`$y=\lambda$, $x=\lambda$.`,
          steps: [r`$x=y=5$.`],
          answer: r`$25$`,
        },
        {
          statement: r`Minimize $f=x^2+y^2$ com $x+y=2$.`,
          hint: r`$2x=\lambda=2y$.`,
          steps: [r`$x=y=1$.`],
          answer: r`Mínimo $2$ em $(1,1)$`,
        },
        {
          statement: r`Escreva o sistema de Lagrange para os extremos de $f=x+y$ em $x^2+y^2=1$.`,
          hint: r`$\nabla f=\lambda\nabla g$.`,
          steps: [r`$(1,1)=\lambda(2x,2y)$.`],
          answer: r`$1=2\lambda x$, $1=2\lambda y$, $x^2+y^2=1$`,
        },
        {
          statement: r`Qual é o máximo de $f=x+y$ no círculo $x^2+y^2=1$?`,
          hint: r`$x=y=\frac1{\sqrt2}$.`,
          steps: [r`$\frac{2}{\sqrt2}$.`],
          answer: r`$\sqrt2$`,
        },
        {
          statement: r`No ponto ótimo de um problema com restrição $g=k$, como estão $\nabla f$ e $\nabla g$?`,
          hint: r`As curvas de nível se tangenciam.`,
          steps: [r`$\nabla f=\lambda\nabla g$.`],
          answer: r`Paralelos`,
        },
      ],
      [
        {
          statement: r`Ache o máximo de $f=x^2y$ no círculo $x^2+y^2=3$ com $y>0$.`,
          hint: r`$2xy=2\lambda x$ e $x^2=2\lambda y$.`,
          steps: [r`Com $x\neq0$: $\lambda=y$ e $x^2=2y^2$; então $3y^2=3$.`, r`$y=1$, $x^2=2$.`],
          answer: r`Máximo $2$ em $(\pm\sqrt2,1)$`,
        },
        {
          statement: r`Ache o ponto da reta $x+2y=5$ mais próximo da origem.`,
          hint: r`Minimize $x^2+y^2$.`,
          steps: [r`$(2x,2y)=\lambda(1,2)$: $y=2x$; $5x=5$.`],
          answer: r`$(1,2)$, a uma distância $\sqrt5$`,
        },
        {
          statement: r`Ache os extremos de $f=2x+y$ na elipse $x^2+4y^2=4$.`,
          hint: r`$2=2\lambda x$ e $1=8\lambda y$.`,
          steps: [r`$x=\frac1\lambda$, $y=\frac1{8\lambda}$; na elipse, $\frac{17}{16\lambda^2}=4$.`, r`$f=\frac{17}{8\lambda}=\pm\sqrt{17}$.`],
          answer: r`Máximo $\sqrt{17}$ e mínimo $-\sqrt{17}$`,
        },
        {
          statement: r`Entre os retângulos de perímetro $20$, qual tem área máxima? Use Lagrange.`,
          hint: r`Maximize $xy$ com $2x+2y=20$.`,
          steps: [r`$y=2\lambda=x$.`],
          answer: r`O quadrado $5\times5$`,
        },
        {
          statement: r`Minimize $x+y$ com $xy=16$, $x,y>0$.`,
          hint: r`$1=\lambda y$, $1=\lambda x$.`,
          steps: [r`$x=y=4$.`],
          answer: r`Mínimo $8$ em $(4,4)$`,
        },
      ],
      [
        {
          statement: r`Ache os extremos de $f=x^2+y^2$ na elipse $\dfrac{x^2}4+y^2=1$.`,
          hint: r`$2x=\lambda\frac x2$ e $2y=2\lambda y$.`,
          steps: [r`$x=0$ ou $\lambda=4$; $y=0$ ou $\lambda=1$. Pontos $(0,\pm1)$ e $(\pm2,0)$.`],
          answer: r`Máximo $4$ em $(\pm2,0)$; mínimo $1$ em $(0,\pm1)$`,
        },
        {
          statement: r`Qual é a caixa fechada de maior volume com área total $24$?`,
          hint: r`Por simetria, $x=y=z$.`,
          steps: [r`$6x^2=24$: $x=2$.`],
          answer: r`O cubo de aresta $2$, com volume $8$`,
        },
        {
          statement: r`Ache o ponto do círculo $x^2+y^2=1$ mais próximo de $(3,4)$.`,
          hint: r`O ponto está na direção de $(3,4)$.`,
          steps: [r`$(x-3,y-4)=\lambda(x,y)$ dá $(x,y)$ paralelo a $(3,4)$.`],
          answer: r`$\left(\frac35,\frac45\right)$, a uma distância $4$`,
        },
        {
          statement: r`Ache os extremos de $f=x+y+z$ na esfera $x^2+y^2+z^2=3$.`,
          hint: r`$x=y=z$.`,
          steps: [r`$3x^2=3$: $x=\pm1$.`],
          answer: r`Máximo $3$ em $(1,1,1)$; mínimo $-3$ em $(-1,-1,-1)$`,
        },
      ],
      [
        {
          statement: r`Ache os extremos de $f=x+2y$ no círculo $x^2+y^2=5$.`,
          hint: r`$1=2\lambda x$, $2=2\lambda y$: $y=2x$.`,
          steps: [r`$5x^2=5$: $(1,2)$ e $(-1,-2)$.`],
          answer: r`Máximo $5$ em $(1,2)$; mínimo $-5$ em $(-1,-2)$`,
        },
        {
          statement: r`Ache o volume máximo de uma caixa com faces paralelas aos planos coordenados inscrita no elipsoide $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$.`,
          hint: r`Maximize $8xyz$; Lagrange dá $\frac{x^2}{a^2}=\frac{y^2}{b^2}=\frac{z^2}{c^2}=\frac13$.`,
          steps: [r`$x=\frac{a}{\sqrt3}$, $y=\frac{b}{\sqrt3}$, $z=\frac{c}{\sqrt3}$.`],
          answer: r`$\dfrac{8abc}{3\sqrt3}$`,
        },
        {
          statement: r`Minimize $x^2+y^2+z^2$ com as restrições $x+y+z=1$ e $x=y$.`,
          hint: r`Substitua $y=x$ e $z=1-2x$.`,
          steps: [r`$2x^2+(1-2x)^2$ tem mínimo em $x=\frac13$.`],
          answer: r`Mínimo $\frac13$ em $\left(\frac13,\frac13,\frac13\right)$`,
        },
      ],
    ],
  },
};
