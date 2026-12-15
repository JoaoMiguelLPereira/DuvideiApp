import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de funções de várias variáveis escritas para o Cálculo II da UERJ:
 * três variáveis, técnicas de limite e continuidade.
 */

export const funcoesDeTresVariaveis: Lesson = {
  slug: "funcoes-de-tres-variaveis",
  title: "Funções de Três Variáveis",
  summary:
    "Funções f(x, y, z): domínio no espaço e superfícies de nível, o jeito de enxergar uma função que não dá para desenhar.",
  goals: [
    "calcular valores e achar o domínio de uma função de três variáveis",
    "descrever as superfícies de nível",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição e domínio",
      blocks: [
        {
          type: "text",
          text: r`Uma função de três variáveis associa a cada ponto $(x,y,z)$ de uma região do espaço um número $w=f(x,y,z)$, como a temperatura em cada ponto de uma sala. O **domínio** é o conjunto dos pontos onde a fórmula faz sentido: as mesmas regras de sempre (raiz par de número $\ge0$, logaritmo de número $>0$, denominador $\ne0$), só que agora o resultado é uma região do espaço.`,
        },
        {
          type: "example",
          statement: r`Ache o domínio de $f(x,y,z)=\sqrt{1-x^2-y^2-z^2}$.`,
          steps: [
            r`Precisa de $1-x^2-y^2-z^2\ge0$, ou seja, $x^2+y^2+z^2\le1$.`,
            r`São os pontos a distância no máximo $1$ da origem.`,
          ],
          answer: r`A bola fechada de centro na origem e raio $1$`,
        },
      ],
    },
    {
      id: "niveis",
      title: "Superfícies de nível",
      blocks: [
        {
          type: "text",
          text: r`O gráfico de $f(x,y,z)$ teria quatro dimensões. Em vez dele, olhamos as **superfícies de nível** $f(x,y,z)=k$: os pontos onde a função vale o mesmo $k$. São o análogo das curvas de nível das funções de duas variáveis.`,
        },
        {
          type: "list",
          items: [
            r`$f=x^2+y^2+z^2$: $x^2+y^2+z^2=k$ são **esferas** de raio $\sqrt k$ ($k>0$).`,
            r`$f=x+2y+3z$: $x+2y+3z=k$ são **planos paralelos**.`,
            r`$f=x^2+y^2-z$: $z=x^2+y^2-k$ são **paraboloides**, um em cima do outro.`,
          ],
        },
        {
          type: "warning",
          text: r`A superfície de nível mora no domínio (no espaço $xyz$), não num "gráfico". Se a temperatura é $T(x,y,z)$, a superfície $T=20$ é o lugar da sala onde faz $20$ graus.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $f(1,2,3)$ para $f(x,y,z)=xy+z^2$.`,
        hint: r`Substitua.`,
        steps: [r`$1\cdot2+9=11$.`],
        answer: r`$11$`,
      },
      {
        statement: r`Ache o domínio de $f(x,y,z)=\ln(x+y+z)$.`,
        hint: r`Logaritmo pede argumento positivo.`,
        steps: [r`$x+y+z>0$: o semiespaço acima do plano $x+y+z=0$, sem o plano.`],
        answer: r`$\{(x,y,z)\mid x+y+z>0\}$`,
      },
      {
        statement: r`Descreva a superfície de nível $k=4$ de $f(x,y,z)=x^2+y^2+z^2$.`,
        hint: r`$x^2+y^2+z^2=4$.`,
        steps: [r`É a esfera de centro na origem e raio $2$.`],
        answer: r`Esfera de raio $2$ centrada na origem`,
      },
    ],
    [
      {
        statement: r`Ache o domínio de $f(x,y,z)=\dfrac{1}{x^2+y^2+z^2}$ e descreva as superfícies de nível.`,
        hint: r`O denominador só zera na origem.`,
        steps: [
          r`Domínio: todo o espaço menos a origem.`,
          r`$\dfrac1{x^2+y^2+z^2}=k$ só tem solução para $k>0$: $x^2+y^2+z^2=\dfrac1k$, esferas de raio $\dfrac1{\sqrt k}$.`,
        ],
        answer: r`$\mathbb R^3-\{(0,0,0)\}$; esferas de raio $1/\sqrt k$ ($k>0$)`,
      },
      {
        statement: r`Descreva as superfícies de nível de $f(x,y,z)=x+y+z$.`,
        hint: r`$x+y+z=k$ é a equação de que tipo de superfície?`,
        steps: [r`São planos, todos com o vetor normal $(1,1,1)$: planos paralelos.`],
        answer: r`Planos paralelos $x+y+z=k$`,
      },
      {
        statement: r`Ache o domínio de $f(x,y,z)=\sqrt{z-x^2-y^2}$.`,
        hint: r`$z-x^2-y^2\ge0$.`,
        steps: [r`$z\ge x^2+y^2$: os pontos sobre o paraboloide $z=x^2+y^2$ e acima dele.`],
        answer: r`$\{(x,y,z)\mid z\ge x^2+y^2\}$`,
      },
    ],
    [
      {
        statement: r`A temperatura numa região é $T(x,y,z)=\dfrac{100}{1+x^2+y^2+z^2}$. Em que pontos ela vale $50$?`,
        hint: r`Resolva $T=50$.`,
        steps: [r`$1+x^2+y^2+z^2=2$, ou seja, $x^2+y^2+z^2=1$.`],
        answer: r`Na esfera de centro na origem e raio $1$`,
      },
      {
        statement: r`Descreva as superfícies de nível de $f(x,y,z)=x^2+y^2-z$.`,
        hint: r`Isole o $z$.`,
        steps: [r`$z=x^2+y^2-k$: paraboloides com a boca para cima e vértice em $(0,0,-k)$.`],
        answer: r`Paraboloides $z=x^2+y^2-k$, deslocados na vertical`,
      },
      {
        statement: r`Ache o domínio de $f(x,y,z)=\ln(1-x^2-y^2)+\sqrt z$.`,
        hint: r`As duas condições valem juntas.`,
        steps: [
          r`$\ln$: $x^2+y^2<1$, o interior do cilindro de raio $1$ em torno do eixo $z$.`,
          r`$\sqrt z$: $z\ge0$.`,
        ],
        answer: r`A parte do cilindro aberto $x^2+y^2<1$ com $z\ge0$`,
      },
    ],
    [
      {
        statement: r`Descreva as superfícies de nível de $f(x,y,z)=x^2+y^2-z^2$ para $k>0$, $k=0$ e $k<0$.`,
        hint: r`São quádricas. Compare com o cone $z^2=x^2+y^2$.`,
        steps: [
          r`$k=0$: $z^2=x^2+y^2$, um cone duplo.`,
          r`$k>0$: $x^2+y^2-z^2=k$, hiperboloide de **uma** folha (por fora do cone).`,
          r`$k<0$: $z^2-x^2-y^2=-k>0$, hiperboloide de **duas** folhas (por dentro do cone).`,
        ],
        answer: r`Hiperboloide de uma folha, cone e hiperboloide de duas folhas`,
      },
      {
        statement: r`Os pontos $(1,1,1)$ e $(0,0,\sqrt3)$ estão na mesma superfície de nível de $f(x,y,z)=x^2+y^2+z^2$? E de $g(x,y,z)=x+y+z$?`,
        hint: r`Calcule a função nos dois pontos.`,
        steps: [
          r`$f(1,1,1)=3$ e $f(0,0,\sqrt3)=3$: mesma esfera.`,
          r`$g(1,1,1)=3$ e $g(0,0,\sqrt3)=\sqrt3$: planos diferentes.`,
        ],
        answer: r`Sim para $f$, não para $g$`,
      },
      {
        statement: r`Mostre que as superfícies de nível de uma função nunca se cruzam.`,
        hint: r`O que aconteceria num ponto comum a $f=k_1$ e $f=k_2$?`,
        steps: [
          r`Num ponto comum, $f$ valeria $k_1$ e $k_2$ ao mesmo tempo.`,
          r`Como $f$ é função (um valor por ponto), $k_1=k_2$: é a mesma superfície.`,
        ],
        answer: r`Níveis diferentes não têm ponto em comum`,
      },
    ],
  ],
  moreTopics: ["Funções de várias variáveis", "Superfícies de nível", "Quádricas"],
};

export const limitesTecnicasDeResolucao: Lesson = {
  slug: "limites-tecnicas-de-resolucao",
  title: "Limites: Técnicas de Resolução",
  summary:
    "Como calcular limites em duas variáveis (substituição, simplificação, coordenadas polares, confronto) e como provar que um limite não existe.",
  goals: [
    "calcular limites por substituição e simplificação",
    "usar coordenadas polares e o teorema do confronto",
    "provar que um limite não existe com dois caminhos",
  ],
  sections: [
    {
      id: "calcular",
      title: "Quando o limite existe",
      blocks: [
        {
          type: "list",
          items: [
            r`**Substituição:** se a função é contínua no ponto (polinômios, e quocientes com denominador $\ne0$), o limite é o valor.`,
            r`**Simplificação:** fatorar ou multiplicar pelo conjugado, como em uma variável.`,
            r`**Uma variável escondida:** se tudo depende de $u=x^2+y^2$ (ou de $u=xy$), troque e calcule o limite em $u$.`,
            r`**Coordenadas polares:** com $x=r\cos\theta$, $y=r\sin\theta$, $(x,y)\to(0,0)$ vira $r\to0$. Se a expressão fica $\le g(r)$ com $g(r)\to0$ **para todo** $\theta$, o limite é $0$.`,
            r`**Confronto:** se $|f(x,y)|\le g(x,y)$ e $g\to0$, então $f\to0$.`,
          ],
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^3}{x^2+y^2}$.`,
          steps: [
            r`Em polares: $\dfrac{r^3\cos^3\theta}{r^2}=r\cos^3\theta$.`,
            r`$|r\cos^3\theta|\le r\to0$, qualquer que seja $\theta$.`,
          ],
          answer: r`$0$`,
        },
      ],
    },
    {
      id: "nao-existe",
      title: "Quando o limite não existe",
      blocks: [
        {
          type: "text",
          text: r`O limite existe só se $f$ se aproxima do **mesmo** valor por **todos** os caminhos até o ponto. Para provar que não existe, basta achar **dois caminhos com valores diferentes**. Os mais usados: os eixos, as retas $y=mx$ e as parábolas $y=x^2$ ou $x=y^2$.`,
        },
        {
          type: "example",
          statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$ não existe.`,
          steps: [
            r`Pela reta $y=mx$: $\dfrac{mx^2}{x^2+m^2x^2}=\dfrac{m}{1+m^2}$.`,
            r`Com $m=0$ dá $0$; com $m=1$ dá $\dfrac12$. Valores diferentes.`,
          ],
          answer: r`Não existe`,
        },
        {
          type: "warning",
          text: r`Dar o mesmo valor por todas as retas **não prova** que o limite existe: $\dfrac{x^2y}{x^4+y^2}$ dá $0$ por toda reta e $\frac12$ pela parábola $y=x^2$. Caminhos só servem para mostrar que **não existe**; para mostrar que existe, use polares ou confronto.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(1,2)}(x^2+xy)$.`,
        hint: r`Polinômio: substitua.`,
        steps: [r`$1+2=3$.`],
        answer: r`$3$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(2,2)}\frac{x^2-y^2}{x-y}$.`,
        hint: r`Fatore $x^2-y^2$.`,
        steps: [r`$\dfrac{(x-y)(x+y)}{x-y}=x+y\to4$.`],
        answer: r`$4$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{\sen(x^2+y^2)}{x^2+y^2}$.`,
        hint: r`Troque $u=x^2+y^2\to0$.`,
        steps: [r`$\displaystyle\lim_{u\to0}\frac{\sen u}{u}=1$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{\sqrt{x^2+y^2+1}-1}{x^2+y^2}$.`,
        hint: r`Com $u=x^2+y^2$, multiplique pelo conjugado.`,
        steps: [
          r`$\dfrac{\sqrt{u+1}-1}{u}=\dfrac{u}{u(\sqrt{u+1}+1)}=\dfrac1{\sqrt{u+1}+1}$.`,
          r`Quando $u\to0$, tende a $\dfrac12$.`,
        ],
        answer: r`$\dfrac12$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$.`,
        hint: r`$\dfrac{x^2}{x^2+y^2}\le1$.`,
        steps: [
          r`$\left|\dfrac{x^2y}{x^2+y^2}\right|=\dfrac{x^2}{x^2+y^2}\,|y|\le|y|$.`,
          r`$|y|\to0$, e pelo confronto o limite é $0$.`,
        ],
        answer: r`$0$`,
      },
      {
        statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$ não existe.`,
        hint: r`Use os dois eixos.`,
        steps: [r`Pelo eixo $x$ ($y=0$): $1$. Pelo eixo $y$ ($x=0$): $-1$.`],
        answer: r`Não existe`,
      },
    ],
    [
      {
        statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^4+y^2}$ não existe.`,
        hint: r`As retas dão todas $0$. Tente uma parábola.`,
        steps: [
          r`Por $y=mx$: $\dfrac{mx^3}{x^4+m^2x^2}=\dfrac{mx}{x^2+m^2}\to0$.`,
          r`Por $y=x^2$: $\dfrac{x^4}{2x^4}=\dfrac12$.`,
        ],
        answer: r`Não existe ($0$ pelas retas, $\frac12$ pela parábola)`,
        pitfalls: [r`Parar nas retas e concluir que o limite é $0$.`],
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y^2}{x^2+y^2}$.`,
        hint: r`Polares.`,
        steps: [
          r`$\dfrac{r^4\cos^2\theta\sin^2\theta}{r^2}=r^2\cos^2\theta\sin^2\theta$.`,
          r`$0\le r^2\cos^2\theta\sin^2\theta\le r^2\to0$.`,
        ],
        answer: r`$0$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{3x^2y}{x^2+y^2}+\cos(xy)$.`,
        hint: r`Separe em duas partes.`,
        steps: [
          r`A primeira parcela tende a $0$ (mesmo argumento do confronto: fica $\le3|y|$).`,
          r`$\cos(xy)\to\cos0=1$.`,
        ],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^4}$ não existe.`,
        hint: r`Experimente $x=y^2$.`,
        steps: [
          r`Por $x=0$: $0$.`,
          r`Por $x=y^2$: $\dfrac{y^4}{2y^4}=\dfrac12$.`,
        ],
        answer: r`Não existe`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{e^{-1/(x^2+y^2)}}{x^2+y^2}$.`,
        hint: r`Com $t=\dfrac1{x^2+y^2}\to+\infty$, a expressão vira $t\,e^{-t}$.`,
        steps: [
          r`$\dfrac{e^{-t}}{1/t}=\dfrac{t}{e^t}$.`,
          r`A exponencial cresce mais rápido: $\dfrac{t}{e^t}\to0$ (L'Hospital: $\frac1{e^t}\to0$).`,
        ],
        answer: r`$0$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^3+y^3}{x^2+y^2}$.`,
        hint: r`Polares, e cuidado para o limite não depender de $\theta$.`,
        steps: [
          r`$\dfrac{r^3(\cos^3\theta+\sin^3\theta)}{r^2}=r(\cos^3\theta+\sin^3\theta)$.`,
          r`$|\cos^3\theta+\sin^3\theta|\le2$, então a expressão fica entre $-2r$ e $2r$, que tendem a $0$.`,
        ],
        answer: r`$0$`,
      },
    ],
  ],
  moreTopics: ["Limite de várias variáveis", "Coordenadas polares"],
};

export const continuidadeDeVariasVariaveis: Lesson = {
  slug: "continuidade-de-funcoes-de-varias-variaveis",
  title: "Continuidade de Funções de Várias Variáveis",
  summary:
    "Quando f(x, y) é contínua, onde as funções conhecidas já são, e como decidir nos pontos em que a fórmula muda.",
  goals: [
    "dizer onde uma função dada por fórmula é contínua",
    "decidir a continuidade de funções definidas por partes",
    "escolher o valor que deixa uma função contínua",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição",
      blocks: [
        {
          type: "formula",
          title: "Contínua em um ponto",
          text: r`$f$ é contínua em $(a,b)$ quando $$\lim_{(x,y)\to(a,b)}f(x,y)=f(a,b).$$ São três exigências: $f(a,b)$ existe, o limite existe e os dois são iguais.`,
        },
        {
          type: "list",
          items: [
            r`Polinômios em $x$ e $y$ são contínuos em todo o plano.`,
            r`Somas, produtos e composições de contínuas são contínuas; quocientes, onde o denominador não zera.`,
            r`Assim, $e^{xy}$, $\sen(x+y^2)$, $\ln(x^2+y^2)$ e $\sqrt{1-x^2-y^2}$ são contínuas em todo o domínio.`,
          ],
        },
      ],
    },
    {
      id: "por-partes",
      title: "Funções definidas por partes",
      blocks: [
        {
          type: "text",
          text: r`O ponto delicado é onde a fórmula muda, normalmente a origem. Ali é preciso calcular o limite (com as técnicas da aula anterior) e comparar com o valor dado.`,
        },
        {
          type: "example",
          statement: r`$f(x,y)=\dfrac{x^2y}{x^2+y^2}$ para $(x,y)\ne(0,0)$ e $f(0,0)=0$. $f$ é contínua?`,
          steps: [
            r`Fora da origem, é quociente de polinômios com denominador $\ne0$: contínua.`,
            r`Na origem: $\left|\dfrac{x^2y}{x^2+y^2}\right|\le|y|\to0=f(0,0)$.`,
          ],
          answer: r`Sim, contínua em todo o plano`,
        },
        {
          type: "example",
          statement: r`$g(x,y)=\dfrac{xy}{x^2+y^2}$ para $(x,y)\ne(0,0)$ e $g(0,0)=0$. $g$ é contínua na origem?`,
          steps: [r`O limite na origem não existe (pela reta $y=x$ dá $\frac12$, pelo eixo dá $0$).`],
          answer: r`Não`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Onde $f(x,y)=x^2y+3y-7$ é contínua?`,
        hint: r`É polinômio.`,
        steps: [r`Polinômios são contínuos em todo o plano.`],
        answer: r`Em todo $\mathbb R^2$`,
      },
      {
        statement: r`Onde $f(x,y)=\dfrac1{x-y}$ é contínua?`,
        hint: r`Onde o denominador não zera.`,
        steps: [r`$x-y\ne0$: fora da reta $y=x$.`],
        answer: r`Em $\{(x,y)\mid y\ne x\}$`,
      },
      {
        statement: r`Onde $f(x,y)=\ln(x^2+y^2)$ é contínua?`,
        hint: r`$\ln$ é contínua onde está definida.`,
        steps: [r`$x^2+y^2>0$: todo o plano menos a origem.`],
        answer: r`Em $\mathbb R^2-\{(0,0)\}$`,
      },
    ],
    [
      {
        statement: r`$f(x,y)=\dfrac{x^3}{x^2+y^2}$ fora da origem e $f(0,0)=0$. $f$ é contínua em $\mathbb R^2$?`,
        hint: r`Calcule o limite na origem em polares.`,
        steps: [r`$r\cos^3\theta\to0=f(0,0)$, e fora da origem $f$ é quociente de polinômios.`],
        answer: r`Sim`,
      },
      {
        statement: r`$f(x,y)=\dfrac{x^2-y^2}{x^2+y^2}$ fora da origem e $f(0,0)=0$. $f$ é contínua na origem?`,
        hint: r`Teste os eixos.`,
        steps: [r`Pelo eixo $x$ o limite seria $1$; pelo eixo $y$, $-1$. O limite não existe.`],
        answer: r`Não`,
      },
      {
        statement: r`Onde $f(x,y)=\dfrac{e^{xy}\cos(x+y)}{1+x^2}$ é contínua?`,
        hint: r`O denominador pode zerar?`,
        steps: [r`$1+x^2\ge1$: nunca zera. Numerador e denominador são contínuos.`],
        answer: r`Em todo $\mathbb R^2$`,
      },
    ],
    [
      {
        statement: r`Que valor $k=f(0,0)$ torna contínua $f(x,y)=\dfrac{\sen(x^2+y^2)}{x^2+y^2}$ (fora da origem)?`,
        hint: r`$k$ precisa ser o limite.`,
        steps: [r`Com $u=x^2+y^2$, $\dfrac{\sen u}{u}\to1$.`],
        answer: r`$k=1$`,
      },
      {
        statement: r`$f(x,y)=\dfrac{x^4+y^4}{x^2+y^2}$ fora da origem e $f(0,0)=0$. $f$ é contínua?`,
        hint: r`Em polares, $\cos^4\theta+\sin^4\theta\le1$.`,
        steps: [r`$\dfrac{r^4(\cos^4\theta+\sin^4\theta)}{r^2}\le r^2\to0=f(0,0)$.`],
        answer: r`Sim, contínua em todo o plano`,
      },
      {
        statement: r`$f(x,y)=\dfrac{x^2y}{x^2+y^2}+a$ fora da origem e $f(0,0)=3$. Para que $a$ ela é contínua?`,
        hint: r`O limite da fração é $0$.`,
        steps: [r`O limite na origem é $0+a$, e precisa ser $3$.`],
        answer: r`$a=3$`,
      },
    ],
    [
      {
        statement: r`$f(x,y)=\dfrac{xy^2}{x^2+y^4}$ fora da origem e $f(0,0)=0$. Mostre que $f$ tende a $0$ por toda reta que passa pela origem, mas não é contínua lá.`,
        hint: r`Retas $y=mx$ e o eixo $y$; depois, a parábola $x=y^2$.`,
        steps: [
          r`Por $y=mx$: $\dfrac{m^2x^3}{x^2+m^4x^4}=\dfrac{m^2x}{1+m^4x^2}\to0$. Pelo eixo $y$ ($x=0$): $0$.`,
          r`Por $x=y^2$: $\dfrac{y^4}{2y^4}=\dfrac12\ne0$. O limite não existe.`,
        ],
        answer: r`Não é contínua na origem`,
      },
      {
        statement: r`$f(x,y)=\dfrac{\sen(xy)}{y}$ para $y\ne0$ e $f(x,0)=x$. $f$ é contínua em todo o plano?`,
        hint: r`Perto do eixo $x$, escreva $\dfrac{\sen(xy)}{xy}\cdot x$.`,
        steps: [
          r`Fora do eixo $x$, é contínua.`,
          r`Perto de $(a,0)$ com $a\ne0$: $\dfrac{\sen(xy)}{xy}\cdot x\to1\cdot a=f(a,0)$.`,
          r`Perto de $(0,0)$: $|\sen(xy)|\le|xy|$, então $\left|\dfrac{\sen(xy)}{y}\right|\le|x|\to0=f(0,0)$.`,
        ],
        answer: r`Sim`,
      },
      {
        statement: r`Mostre que, se $f$ é contínua em $(a,b)$ e $f(a,b)>0$, então $f$ é positiva em todo um disco em volta de $(a,b)$.`,
        hint: r`Use a definição de limite com $\varepsilon=\frac{f(a,b)}2$.`,
        steps: [
          r`Pela continuidade, existe $\delta>0$ tal que, no disco de raio $\delta$, $|f(x,y)-f(a,b)|<\dfrac{f(a,b)}2$.`,
          r`Então $f(x,y)>f(a,b)-\dfrac{f(a,b)}2=\dfrac{f(a,b)}2>0$ nesse disco.`,
        ],
        answer: r`$f>\frac{f(a,b)}2>0$ num disco em volta do ponto`,
      },
    ],
  ],
  moreTopics: ["Continuidade", "Limite de várias variáveis"],
};
