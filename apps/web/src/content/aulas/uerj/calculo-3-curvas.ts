import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de curvas escritas para o Cálculo III da UERJ: introdução às curvas,
 * aplicações de parametrização, derivada e integral de vetores, e retas e
 * planos relativos às curvas.
 */

export const introducaoAsCurvas: Lesson = {
  slug: "introducao-as-curvas",
  title: "Introdução às Curvas",
  summary:
    "Curvas no plano e no espaço como trajetórias r(t): como ler, desenhar e reconhecer as mais comuns.",
  goals: [
    "ler uma curva dada por r(t) e achar seus pontos",
    "eliminar o parâmetro para reconhecer a curva",
    "saber o que é curva fechada, simples e regular",
  ],
  sections: [
    {
      id: "ideia",
      title: "Uma curva é uma trajetória",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo I, quase tudo era gráfico de função $y=f(x)$. O problema é que uma função $y=f(x)$ nunca pode "voltar" ou dar uma volta completa — uma circunferência, por exemplo, falha no teste da reta vertical. Para descrever curvas quaisquer no plano ou no espaço, usamos uma **curva parametrizada**: uma função vetorial $r(t)$ que associa a cada valor do parâmetro $t$ (em geral o tempo) um ponto no espaço.`,
        },
        {
          type: "intuition",
          title: "O rastro no chão vs. o filme do movimento",
          text: r`Imagine uma formiga caminhando sobre uma folha ou voando numa sala. A **curva** (o desenho geométrico) é o rastro de tinta que ela deixa para trás. Já a **parametrização** $r(t)$ é o filme completo: ela diz não só *por onde* a formiga passou, mas **em que instante $t$** ela esteve em cada ponto, em que sentido seguiu e com que velocidade.`,
        },
        {
          type: "formula",
          title: "Definição e curvas mais comuns",
          text: r`No plano escrevemos $r(t)=\big(x(t),\,y(t)\big)$ e no espaço $r(t)=\big(x(t),\,y(t),\,z(t)\big)$, com $t$ em algum intervalo $I$. Vale guardar de cabeça quatro modelos que aparecem o tempo todo:`,
        },
        {
          type: "list",
          items: [
            r`**Reta:** $r(t)=P+t\,\vec v$, passando pelo ponto $P$ na direção do vetor $\vec v$.`,
            r`**Circunferência de raio $R$:** $r(t)=(R\cos t,\,R\sen t)$, com $t\in[0,2\pi]$, percorrida no sentido anti-horário.`,
            r`**Elipse:** $r(t)=(a\cos t,\,b\sen t)$, com semieixos $a$ (em $x$) e $b$ (em $y$).`,
            r`**Hélice circular:** $r(t)=(R\cos t,\,R\sen t,\,ct)$, que gira em torno do eixo $z$ enquanto sobe (ou desce).`,
          ],
        },
        {
          type: "plot",
          plot: {
            alt: "Elipse de semieixos 3 e 2 centrada na origem.",
            caption: r`$r(t)=(3\cos t,2\sin t)$: a elipse $\frac{x^2}9+\frac{y^2}4=1$, percorrida no sentido anti-horário.`,
            x: [-4, 4],
            y: [-3, 3],
            curves: [],
            paths: [{ at: (t) => [3 * Math.cos(t), 2 * Math.sin(t)], t: [0, 2 * Math.PI], color: 1 }],
            points: [{ x: 3, y: 0, label: "t = 0" }, { x: 0, y: 2, label: "t = π/2" }],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Lendo pontos e testando se um ponto está na curva",
          open: true,
          statement: r`Considere a curva $r(t)=(t^2,\,2t-1,\,t+3)$. Qual é a posição em $t=2$? E a curva passa pelo ponto $(9,\,5,\,6)$?`,
          understand: r`Para achar um ponto da curva, basta substituir $t$ em todas as coordenadas. Para saber se um ponto $(x_0,y_0,z_0)$ pertence à curva, precisamos encontrar **um único valor de $t$** que satisfaça as três coordenadas ao mesmo tempo.`,
          steps: [
            r`**Substituindo $t=2$:** $$r(2)=(2^2,\,2\cdot 2-1,\,2+3)=(4,\,3,\,5).$$`,
            r`**Testando $(9,5,6)$:** igualamos cada coordenada de $r(t)$ às coordenadas do ponto: $$t^2=9,\qquad 2t-1=5,\qquad t+3=6.$$`,
            r`**Resolva a equação mais simples primeiro:** de $2t-1=5$ tiramos $2t=6 \implies t=3$.`,
            r`**Confira nas outras duas coordenadas:** para $t=3$, temos $t^2=3^2=9$ (bate!) e $t+3=3+3=6$ (bate!). Logo, existe um mesmo $t$ para as três.`,
          ],
          answer: r`Em $t=2$, a posição é $(4,3,5)$. A curva passa por $(9,5,6)$ no instante $t=3$.`,
          pitfalls: [
            r`Parar na primeira coordenada: $t^2=9$ também dá $t=-3$, mas em $t=-3$ teríamos $r(-3)=(9,-7,0)\ne(9,5,6)$. Sempre confira **todas** as coordenadas com o mesmo $t$.`,
          ],
          takeaway: r`Um ponto só pertence à curva se o **mesmo** parâmetro $t$ gerar todas as coordenadas simultaneamente.`,
        },
        {
          type: "checkpoint",
          question: r`Na elipse $r(t)=(3\cos t,\,2\sen t)$, onde a partícula está em $t=\pi$ e em que sentido ela está indo nesse instante?`,
          options: [
            {
              label: r`Está em $(-3,0)$, descendo para o terceiro quadrante`,
              correct: true,
              feedback: r`Exato! $\cos\pi=-1$ e $\sen\pi=0$, logo $r(\pi)=(-3,0)$. Logo depois de $t=\pi$, $\sen t$ fica negativo, então $y$ cai — ela segue no sentido anti-horário para o terceiro quadrante.`,
            },
            {
              label: r`Está em $(3,0)$, subindo para o primeiro quadrante`,
              feedback: r`$(3,0)$ é a posição em $t=0$ (ou $t=2\pi$), pois $\cos 0=1$. Em $t=\pi$, temos $\cos\pi=-1$.`,
            },
            {
              label: r`Está em $(0,-2)$, indo para a direita`,
              feedback: r`$(0,-2)$ ocorre em $t=\frac{3\pi}{2}$, onde $\cos t=0$ e $\sen t=-1$.`,
            },
          ],
        },
      ],
    },
    {
      id: "classificacao",
      title: "Eliminar o parâmetro e classificar",
      blocks: [
        {
          type: "text",
          text: r`Muitas vezes você recebe $r(t)$ e quer descobrir qual figura conhecida ela desenha (reta, parábola, circunferência, cilindro...). Para isso, **eliminamos o parâmetro $t$**, buscando uma relação direta entre $x$, $y$ e $z$.`,
        },
        {
          type: "recipe",
          title: "Como eliminar o parâmetro sem cair em armadilhas",
          steps: [
            r`**Caso algébrico:** se uma coordenada for simples (como $x=t+1$), isole $t$ nela ($t=x-1$) e substitua nas outras.`,
            r`**Caso trigonométrico:** se aparecerem $\cos t$ e $\sen t$, isole $\cos t$ e $\sen t$ e use a identidade fundamental $\cos^2 t+\sen^2 t=1$.`,
            r`**Verifique as restrições:** olhe para os valores que $x(t)$ e $y(t)$ realmente podem assumir (por exemplo, $x=t^2$ força $x\ge 0$, e $x=\cos t$ força $-1\le x\le 1$).`,
          ],
        },
        {
          type: "warning",
          text: r`Eliminar $t$ dá apenas a equação cartesiana que **contém** a curva, não necessariamente a figura inteira! Por exemplo, $r_1(t)=(t,t^2)$ desenha toda a parábola $y=x^2$, enquanto $r_2(t)=(t^2,t^4)$ também satisfaz $y=x^2$, mas como $x=t^2\ge 0$, desenha **só a metade direita** da parábola.`,
        },
        {
          type: "text",
          text: r`Além de reconhecer o desenho, o Cálculo III usa três adjetivos importantes para classificar uma curva parametrizada $r(t)$ num intervalo $[a,b]$:`,
        },
        {
          type: "list",
          items: [
            r`**Fechada:** começa e termina exatamente no mesmo lugar, ou seja, $r(a)=r(b)$.`,
            r`**Simples:** não se autocruza no meio do caminho ($r(t_1)\ne r(t_2)$ sempre que $t_1\ne t_2$, exceto eventualmente nas pontas $a$ e $b$ se for fechada).`,
            r`**Regular (ou lisa):** a derivada nunca zera, isto é, $r'(t)\ne \vec{0}$ para todo $t$. Geometricamente, a partícula nunca para: se $r'(t)=\vec{0}$, ela pode frear até zerar e sair em outra direção formando um **bico** (cúspide).`,
          ],
        },
        {
          type: "compare",
          title: "Mesma curva vs. Parametrizações diferentes",
          left: {
            label: "O que muda na parametrização",
            tone: "neutral",
            items: [
              r`**Velocidade:** $(\cos t,\sen t)$ dá $1$ volta em $[0,2\pi]$; $(\cos 2t,\sen 2t)$ dá $2$ voltas no mesmo intervalo (dobro da rapidez).`,
              r`**Orientação (sentido):** $(\cos t,\sen t)$ gira no sentido anti-horário; $(\cos t,-\sen t)$ gira no sentido horário.`,
              r`**Ponto inicial:** $(\sen t,\cos t)$ começa no topo $(0,1)$ em $t=0$, em vez de $(1,0)$.`,
            ],
          },
          right: {
            label: "O que NÃO muda no traço",
            tone: "good",
            items: [
              r`Todas satisfazem $x^2+y^2=1$ e percorrem toda a circunferência unitária.`,
              r`O conjunto de pontos desenhados no plano é exatamente o mesmo.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Eliminando o parâmetro e checando regularidade",
          open: true,
          statement: r`(a) Reconheça a curva $r_1(t)=(1+2\cos t,\,-1+3\sen t)$, $t\in[0,2\pi]$. (b) Verifique se a curva $r_2(t)=(t^3,\,t^2)$ é regular.`,
          understand: r`No item (a), temos seno e cosseno, então devemos isolá-los para usar $\cos^2 t+\sen^2 t=1$. No item (b), ser regular significa ter $r_2'(t)\ne (0,0)$ em todo $t$.`,
          steps: [
            r`**Item (a) — Isole $\cos t$ e $\sen t$:** como $x=1+2\cos t$ e $y=-1+3\sen t$, temos $$\cos t=\frac{x-1}{2},\qquad \sen t=\frac{y+1}{3}.$$`,
            r`**Eleve ao quadrado e some:** usando $\cos^2 t+\sen^2 t=1$, vem $$\left(\frac{x-1}{2}\right)^2+\left(\frac{y+1}{3}\right)^2=1 \implies \frac{(x-1)^2}{4}+\frac{(y+1)^2}{9}=1.$$ Como $t$ percorre $[0,2\pi]$, a curva dá uma volta completa nessa elipse centrada em $(1,-1)$ com semieixos $2$ e $3$.`,
            r`**Item (b) — Derive componente a componente:** $$r_2'(t)=(3t^2,\,2t).$$`,
            r`**Veja onde a derivada zera:** precisamos que **ambas** as componentes sejam zero ao mesmo tempo: $3t^2=0$ e $2t=0$, o que ocorre em $t=0$. Logo $r_2'(0)=(0,0)$.`,
          ],
          answer: r`(a) Elipse $\dfrac{(x-1)^2}{4}+\dfrac{(y+1)^2}{9}=1$; (b) Não é regular, pois $r_2'(0)=(0,0)$ (há um bico na origem).`,
          takeaway: r`Para $r'(t)=\vec{0}$, **todas** as componentes da derivada têm que zerar no mesmo valor de $t$.`,
        },
        {
          type: "checkpoint",
          question: r`A curva $r(t)=(t^2,\,t^4)$ tem equação cartesiana $y=x^2$. Qual afirmação sobre o traço de $r(t)$ (para $t\in\mathbb{R}$) está correta?`,
          options: [
            {
              label: r`Desenha a parábola $y=x^2$ inteira, pois $t$ varia em todo $\mathbb{R}$`,
              feedback: r`Cuidado: $t$ varia em todo $\mathbb{R}$, mas $x=t^2$ nunca fica negativo! Então nenhum ponto com $x<0$ é atingido.`,
            },
            {
              label: r`Desenha apenas o ramo $x\ge 0$ da parábola $y=x^2$`,
              correct: true,
              feedback: r`Perfeito! Como $x=t^2\ge 0$, só aparece a metade direita da parábola (e a partícula desce por ela quando $t<0$ e volta subindo quando $t>0$).`,
            },
            {
              label: r`É uma curva simples, porque não se cruza`,
              feedback: r`Como $r(-1)=(1,1)=r(1)$, ela passa pelos mesmos pontos duas vezes (para $t$ negativo e positivo), logo não é simples.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Que curva é $r(t)=(1+2t,\ 3-t)$?`,
        hint: r`É da forma $P+t\vec v$.`,
        steps: [r`Reta pelo ponto $(1,3)$ na direção $(2,-1)$.`],
        answer: r`A reta por $(1,3)$ com direção $(2,-1)$`,
      },
      {
        statement: r`Que curva é $r(t)=(\cos t,\sen t)$, $t\in[0,2\pi]$?`,
        hint: r`$x^2+y^2=\cos^2t+\sen^2t$.`,
        steps: [r`$x^2+y^2=1$: a circunferência unitária, uma volta no sentido anti-horário.`],
        answer: r`Circunferência de raio $1$`,
      },
      {
        statement: r`Em que ponto está a hélice $r(t)=(\cos t,\sen t,t)$ no instante $t=\frac\pi2$?`,
        hint: r`Substitua.`,
        steps: [r`$\left(\cos\frac\pi2,\sen\frac\pi2,\frac\pi2\right)$.`],
        answer: r`$\left(0,1,\frac\pi2\right)$`,
      },
    ],
    [
      {
        statement: r`Elimine o parâmetro de $r(t)=(3\cos t,2\sen t)$.`,
        hint: r`$\frac x3=\cos t$ e $\frac y2=\sen t$.`,
        steps: [r`$\left(\frac x3\right)^2+\left(\frac y2\right)^2=1$.`],
        answer: r`A elipse $\dfrac{x^2}9+\dfrac{y^2}4=1$`,
      },
      {
        statement: r`Elimine o parâmetro de $r(t)=(t,t^2)$ e de $r(t)=(t^2,t^4)$. As curvas são iguais?`,
        hint: r`Nas duas, $y=x^2$. Mas que valores $x$ assume?`,
        steps: [
          r`A primeira é a parábola inteira $y=x^2$.`,
          r`Na segunda, $x=t^2\ge0$: só a metade direita da parábola (passada duas vezes).`,
        ],
        answer: r`Não: a segunda é só o ramo com $x\ge0$`,
      },
      {
        statement: r`A curva $r(t)=(t^2,t)$ passa pelo ponto $(4,-2)$? Em que instante?`,
        hint: r`Resolva $t=-2$ e confira a outra coordenada.`,
        steps: [r`$y=t=-2$ e $x=t^2=4$. Confere.`],
        answer: r`Sim, em $t=-2$`,
      },
    ],
    [
      {
        statement: r`Mostre que a hélice $r(t)=(\cos t,\sen t,t)$ fica sobre um cilindro. Qual?`,
        hint: r`Calcule $x^2+y^2$.`,
        steps: [r`$x^2+y^2=1$ para todo $t$.`],
        answer: r`O cilindro $x^2+y^2=1$`,
      },
      {
        statement: r`A curva $r(t)=(t^3,t^2)$ é regular?`,
        hint: r`Veja onde $r'(t)=\vec0$.`,
        steps: [
          r`$r'(t)=(3t^2,2t)$, que zera em $t=0$.`,
          r`Ali a curva ($y^3=x^2$) tem um bico na origem.`,
        ],
        answer: r`Não: $r'(0)=\vec0$ (bico na origem)`,
      },
      {
        statement: r`Em que ponto a curva $r(t)=(t,t^2,3t)$ fura o plano $z=x+4$?`,
        hint: r`Substitua as coordenadas na equação do plano.`,
        steps: [r`$3t=t+4$, então $t=2$.`],
        answer: r`$(2,4,6)$`,
      },
    ],
    [
      {
        statement: r`Mostre que $r(t)=(\cos t,\sen t,\cos2t)$ está sobre a sela $z=x^2-y^2$.`,
        hint: r`$\cos2t=\cos^2t-\sen^2t$.`,
        steps: [r`$x^2-y^2=\cos^2t-\sen^2t=\cos2t=z$.`],
        answer: r`Vale $z=x^2-y^2$ para todo $t$`,
      },
      {
        statement: r`A curva $r(t)=(\sen t,\sen2t)$, $t\in[0,2\pi]$, é fechada? É simples?`,
        hint: r`Compare $r(0)$ e $r(\pi)$.`,
        steps: [
          r`$r(0)=r(2\pi)=(0,0)$: fechada.`,
          r`$r(\pi)=(0,0)$ também: passa pela origem no meio do caminho, então não é simples (é um "oito").`,
        ],
        answer: r`Fechada, mas não simples`,
      },
      {
        statement: r`Duas partículas seguem $r_1(t)=(t,t^2,t^3)$ e $r_2(t)=(1+2t,\ 1+6t,\ 1+14t)$. Elas colidem? As trajetórias se cruzam?`,
        understand: r`Colidir é estar no mesmo ponto **no mesmo instante**; cruzar é ter ponto comum em instantes quaisquer.`,
        hint: r`Para cruzar, resolva $r_1(s)=r_2(t)$ com $s$ e $t$ diferentes.`,
        steps: [
          r`Mesmo instante: $t=1+2t$ dá $t=-1$, mas $r_1(-1)=(-1,1,-1)\ne r_2(-1)=(-1,-5,-13)$. Não colidem.`,
          r`$s=1+2t$ e $s^2=1+6t$: $(1+2t)^2=1+6t$, $4t^2-2t=0$, $t=0$ ou $t=\frac12$.`,
          r`$t=0$, $s=1$: $(1,1,1)$ nas duas (confere $z$). $t=\frac12$, $s=2$: $(2,4,8)$ nas duas.`,
        ],
        answer: r`Não colidem; as trajetórias se cruzam em $(1,1,1)$ e $(2,4,8)$`,
      },
    ],
  ],
  moreTopics: ["Curvas parametrizadas", "Parametrização de curvas"],
};

export const aplicacoesDeParametrizacao: Lesson = {
  slug: "aplicacoes-de-parametrizacao-de-curvas",
  title: "Aplicações de Parametrização de Curvas",
  summary:
    "Inclinação, reta tangente, comprimento e área com curvas paramétricas.",
  goals: [
    "calcular dy/dx e a reta tangente de uma curva paramétrica",
    "calcular comprimentos de arco",
    "calcular áreas com a parametrização",
  ],
  sections: [
    {
      id: "tangente",
      title: "Inclinação e tangente",
      blocks: [
        {
          type: "text",
          text: r`Mesmo quando uma curva no plano dá voltas e não pode ser escrita como $y=f(x)$, ainda faz todo sentido perguntar qual é a **reta tangente** e a **concavidade** num certo ponto. O segredo é que você não precisa eliminar o parâmetro $t$ para derivar $y$ em relação a $x$.`,
        },
        {
          type: "intuition",
          title: "Por que basta dividir as derivadas?",
          text: r`Pela regra da cadeia, se $y$ varia com $x$ e $x$ varia com $t$, então $\dfrac{dy}{dt}=\dfrac{dy}{dx}\cdot\dfrac{dx}{dt}$. Dividindo por $\dfrac{dx}{dt}$, sai direto $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$. Pense na velocidade $(x'(t),y'(t))$: a inclinação da tangente é simplesmente o quanto a curva sobe ($y'$) dividido pelo quanto ela avança para a direita ($x'$).`,
        },
        {
          type: "formula",
          title: "Primeira e segunda derivadas paramétricas",
          text: r`$$\frac{dy}{dx}=\frac{y'(t)}{x'(t)}\quad (x'(t)\ne 0) \qquad\qquad \frac{d^2y}{dx^2}=\frac{\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)}{x'(t)}$$ Quando $y'(t)=0$ e $x'(t)\ne 0$, a tangente é **horizontal**. Quando $x'(t)=0$ e $y'(t)\ne 0$, a tangente é **vertical**.`,
        },
        {
          type: "compare",
          title: "Segunda derivada: o jeito certo vs. o erro clássico",
          left: {
            label: "Certo (divide por x'(t) de novo)",
            tone: "good",
            items: [
              r`Primeiro ache $m(t)=\dfrac{dy}{dx}$ em função de $t$.`,
              r`Derive $m(t)$ em relação a $t$: $m'(t)$.`,
              r`Divida o resultado por $x'(t)$: $\dfrac{d^2y}{dx^2}=\dfrac{m'(t)}{x'(t)}$.`,
            ],
          },
          right: {
            label: "Errado (armadilha de prova)",
            tone: "bad",
            items: [
              r`Escrever $\dfrac{y''(t)}{x''(t)}$ — **NUNCA** funciona!`,
              r`Esquecer de dividir por $x'(t)$ e parar em $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Reta tangente e concavidade",
          open: true,
          statement: r`Para a curva $x(t)=t^2-1$, $y(t)=t^3$, encontre a equação da reta tangente e o valor de $\dfrac{d^2y}{dx^2}$ no ponto correspondente a $t=1$.`,
          understand: r`Para escrever a reta tangente precisamos do ponto $(x(1),y(1))$ e da inclinação $\dfrac{dy}{dx}$ em $t=1$. Para a concavidade, calculamos $\dfrac{dy}{dx}$ como função de $t$, derivamos em $t$ e dividimos por $x'(t)$.`,
          steps: [
            r`**Ache o ponto em $t=1$:** $$x(1)=1^2-1=0,\qquad y(1)=1^3=1 \implies P=(0,1).$$`,
            r`**Calcule $x'(t)$ e $y'(t)$:** $$x'(t)=2t,\qquad y'(t)=3t^2.$$`,
            r`**Monte $\dfrac{dy}{dx}$ em função de $t$:** $$\frac{dy}{dx}=\frac{y'(t)}{x'(t)}=\frac{3t^2}{2t}=\frac{3}{2}t\quad (t\ne 0).$$ Em $t=1$, a inclinação vale $m=\dfrac{3}{2}\cdot 1=\dfrac{3}{2}$.`,
            r`**Escreva a reta tangente** usando $y-y_0=m(x-x_0)$: $$y-1=\frac{3}{2}(x-0) \implies y=1+\frac{3}{2}x.$$`,
            r`**Calcule a segunda derivada:** derivando $\dfrac{dy}{dx}=\dfrac{3}{2}t$ em $t$ obtemos $\dfrac{3}{2}$. Dividindo por $x'(t)=2t$: $$\frac{d^2y}{dx^2}=\frac{3/2}{2t}=\frac{3}{4t}.$$ Em $t=1$, $\dfrac{d^2y}{dx^2}=\dfrac{3}{4}>0$, logo a curva tem concavidade para cima ali.`,
          ],
          answer: r`Reta tangente $y=1+\dfrac{3}{2}x$; em $t=1$, $\dfrac{d^2y}{dx^2}=\dfrac{3}{4}$ (concavidade para cima).`,
          pitfalls: [
            r`Substituir $t=1$ antes de derivar para a segunda derivada: se você troca $\frac{dy}{dx}$ pelo número $\frac{3}{2}$ cedo demais, a derivada dá zero! Primeiro derive em $t$, só depois substitua $t=1$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se uma curva tem $x'(t)=t-2$ e $y'(t)=t^2-1$, em quais instantes a reta tangente é **vertical**?`,
          options: [
            {
              label: r`Em $t=1$ e $t=-1$`,
              feedback: r`Nesses pontos temos $y'(t)=0$ e $x'(t)\ne 0$, o que dá tangente **horizontal** (inclinação $0$), não vertical.`,
            },
            {
              label: r`Em $t=2$`,
              correct: true,
              feedback: r`Isso! A tangente vertical ocorre onde $x'(t)=0$ (ou seja, $t=2$) e $y'(2)=3\ne 0$.`,
            },
            {
              label: r`Não existe tangente vertical porque $\frac{dy}{dx}$ não pode dividir por zero`,
              feedback: r`Justamente quando $x'(t)=0$ e $y'(t)\ne 0$ a inclinação vai ao infinito — é exatamente a definição de reta tangente vertical.`,
            },
          ],
        },
      ],
    },
    {
      id: "comprimento-e-area",
      title: "Comprimento e área",
      blocks: [
        {
          type: "intuition",
          title: "Por que aparece a raiz quadrada no comprimento?",
          text: r`Quebre a trajetória em intervalos minúsculos $dt$. Em cada pedacinho, o deslocamento é quase uma setinha reta com componentes $dx\approx x'(t)\,dt$ e $dy\approx y'(t)\,dt$ (e $dz\approx z'(t)\,dt$ no espaço). Pelo Teorema de Pitágoras, o comprimento desse pedacinho é $ds=\sqrt{x'(t)^2+y'(t)^2}\,dt = |r'(t)|\,dt$. Somar todos os pedacinhos de $a$ até $b$ é integrar a rapidez $|r'(t)|$ no tempo.`,
        },
        {
          type: "formula",
          title: "Comprimento de arco",
          text: r`$$L=\int_a^b |r'(t)|\,dt=\int_a^b\sqrt{x'(t)^2+y'(t)^2\,(+\,z'(t)^2)}\,dt$$ (supondo que a curva é percorrida **uma única vez** quando $t$ vai de $a$ a $b$).`,
        },
        {
          type: "recipe",
          title: "Passo a passo para resolver integrais de comprimento",
          steps: [
            r`Calcule $x'(t)$, $y'(t)$ (e $z'(t)$ se estiver em $\mathbb{R}^3$).`,
            r`Monte $|r'(t)|^2=x'(t)^2+y'(t)^2+z'(t)^2$ e **simplifique antes de tirar a raiz** — quase sempre aparece um quadrado perfeito tipo $(A+B)^2$ ou $\cos^2 t+\sen^2 t=1$.`,
            r`Ao cortar a raiz com o quadrado ($\sqrt{u^2}=|u|$), verifique o **sinal** de $u$ no intervalo $[a,b]$ para tirar o módulo corretamente.`,
            r`Integre de $a$ até $b$.`,
          ],
        },
        {
          type: "warning",
          text: r`Duas armadilhas clássicas no comprimento: (1) esquecer o módulo em $\sqrt{\sen^2 t}=|\sen t|$ quando $t$ passa de $\pi$ — se integrar $\sen t$ direto de $0$ a $2\pi$, dá zero! (2) Integrar num intervalo em que a curva dá $2$ voltas: o resultado será o dobro do comprimento real.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Comprimento usando quadrado perfeito",
          open: true,
          statement: r`Calcule o comprimento da curva $r(t)=(e^t,\,\sqrt{2}\,t,\,e^{-t})$ para $t\in[0,1]$.`,
          understand: r`A raiz de $x'^2+y'^2+z'^2$ parece assustadora no começo, mas quando um termo tem $e^t$, outro $e^{-t}$ e o do meio é constante, a soma costuma formar um quadrado perfeito.`,
          steps: [
            r`**Derive cada componente:** $$r'(t)=(e^t,\,\sqrt{2},\,-e^{-t}).$$`,
            r`**Calcule $|r'(t)|^2$ e reorganize:** $$|r'(t)|^2=(e^t)^2+(\sqrt{2})^2+(-e^{-t})^2=e^{2t}+2+e^{-2t}.$$ Note que $2=2\cdot e^t\cdot e^{-t}$, então isso é exatamente $(e^t+e^{-t})^2$!`,
            r`**Tire a raiz:** como $e^t+e^{-t}>0$ para todo $t$, não precisamos trocar sinal algum: $$|r'(t)|=\sqrt{(e^t+e^{-t})^2}=e^t+e^{-t}.$$`,
            r`**Integre de $0$ a $1$:** $$L=\int_0^1 (e^t+e^{-t})\,dt=\Big[e^t-e^{-t}\Big]_0^1=(e-e^{-1})-(e^0-e^0)=e-\frac{1}{e}.$$`,
          ],
          answer: r`$L=e-\dfrac{1}{e}$`,
          takeaway: r`Viu $e^{2t}+2+e^{-2t}$ ou $a^2-2ab+b^2$ dentro da raiz? Fatore como quadrado perfeito antes de pensar em substituição.`,
        },
        {
          type: "text",
          text: r`Para calcular **área**, partimos da fórmula do Cálculo I $A=\int y\,dx$ e trocamos $y$ por $y(t)$ e a diferencial $dx$ por $x'(t)\,dt$.`,
        },
        {
          type: "formula",
          title: "Área com parametrização",
          text: r`$$A=\int y\,dx=\int_a^b y(t)\,x'(t)\,dt$$ (válida quando $y(t)\ge 0$ e $x(t)$ cresce de $t=a$ até $t=b$). Para uma **curva fechada simples** percorrida no sentido **anti-horário**, vale também $A=\displaystyle\int_a^b x(t)\,y'(t)\,dt$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Área sob um arco da cicloide",
          open: true,
          statement: r`Ache a área sob um arco da cicloide $x(t)=t-\sen t$, $y(t)=1-\cos t$, com $t\in[0,2\pi]$.`,
          understand: r`Em $[0,2\pi]$, $y(t)=1-\cos t\ge 0$ e $x'(t)=1-\cos t\ge 0$ (logo $x$ só cresce, de $0$ até $2\pi$). Portanto podemos aplicar diretamente $A=\int_0^{2\pi} y(t)x'(t)\,dt$.`,
          steps: [
            r`**Calcule $x'(t)$:** $x'(t)=1-\cos t$.`,
            r`**Monte a integral da área e expanda o produto:** $$A=\int_0^{2\pi}(1-\cos t)(1-\cos t)\,dt=\int_0^{2\pi}(1-2\cos t+\cos^2 t)\,dt.$$`,
            r`**Linearize $\cos^2 t$** usando a identidade $\cos^2 t=\dfrac{1+\cos 2t}{2}$: $$1-2\cos t+\frac{1+\cos 2t}{2}=\frac{3}{2}-2\cos t+\frac{1}{2}\cos 2t.$$`,
            r`**Integre termo a termo de $0$ a $2\pi$:** $$\left[\frac{3}{2}t-2\sen t+\frac{1}{4}\sen 2t\right]_0^{2\pi}=\left(\frac{3}{2}\cdot 2\pi-0+0\right)-(0)=3\pi.$$`,
          ],
          answer: r`$A=3\pi$ (exatamente três vezes a área do círculo de raio $1$ que gera a cicloide)`,
          pitfalls: [
            r`Tentar integrar $\cos^2 t$ como $\frac{\cos^3 t}{3}$ (errado, falta $\sen t$ para substituição!). Sempre use $\cos^2 t=\frac{1+\cos 2t}{2}$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para calcular o comprimento da astroide $r(t)=(\cos^3 t,\,\sen^3 t)$ para $t\in[0,2\pi]$, chegamos a $|r'(t)|=3|\cos t\sen t|$. Por que **não** podemos simplesmente apagar o módulo e integrar $3\cos t\sen t$ de $0$ a $2\pi$?`,
          options: [
            {
              label: r`Porque $\cos t\sen t$ muda de sinal nos quadrantes e a integral de $0$ a $2\pi$ daria zero`,
              correct: true,
              feedback: r`Exato! Sem o módulo, as partes negativas cancelam as positivas e o resultado dá $0$. O jeito certo é usar simetria: integrar $3\cos t\sen t$ no primeiro quadrante $[0,\pi/2]$ (onde é positivo) e multiplicar por $4$.`,
            },
            {
              label: r`Porque a astroide não é fechada e não começa em $t=0$`,
              feedback: r`Ela é fechada sim ($r(0)=r(2\pi)=(1,0)$). O problema é puramente o sinal de $\cos t\sen t$ fora do primeiro quadrante.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\dfrac{dy}{dx}$ para $x=t^2$, $y=t^3$ em $t=1$.`,
        hint: r`$\frac{y'}{x'}$.`,
        steps: [r`$\dfrac{3t^2}{2t}=\dfrac32$ em $t=1$.`],
        answer: r`$\dfrac32$`,
      },
      {
        statement: r`Ache o comprimento de $r(t)=(3t,4t)$, $t\in[0,2]$.`,
        hint: r`$|r'|=5$.`,
        steps: [r`$\displaystyle\int_0^2 5\,dt=10$.`],
        answer: r`$10$`,
      },
      {
        statement: r`Ache o comprimento da circunferência $r(t)=(R\cos t,R\sen t)$, $t\in[0,2\pi]$.`,
        hint: r`$|r'|=R$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}R\,dt=2\pi R$.`],
        answer: r`$2\pi R$`,
      },
    ],
    [
      {
        statement: r`Ache os pontos de tangente horizontal de $x=t^2$, $y=t^3-3t$.`,
        hint: r`$y'=0$ com $x'\ne0$.`,
        steps: [r`$3t^2-3=0$: $t=\pm1$, e $x'=2t\ne0$ ali. Pontos $(1,-2)$ e $(1,2)$.`],
        answer: r`$(1,-2)$ e $(1,2)$`,
      },
      {
        statement: r`Ache o comprimento de uma volta da hélice $(\cos t,\sen t,t)$, $t\in[0,2\pi]$.`,
        hint: r`$|r'|=\sqrt{\sen^2t+\cos^2t+1}$.`,
        steps: [r`$|r'|=\sqrt2$: $L=2\pi\sqrt2$.`],
        answer: r`$2\sqrt2\,\pi$`,
      },
      {
        statement: r`Calcule $\dfrac{d^2y}{dx^2}$ para $x=t^2$, $y=t^3$. Onde a curva tem concavidade para cima?`,
        hint: r`$\frac{dy}{dx}=\frac32t$; derive em $t$ e divida por $x'$.`,
        steps: [r`$\dfrac{d}{dt}\left(\frac32t\right)=\frac32$, dividido por $2t$: $\dfrac{3}{4t}$.`],
        answer: r`$\dfrac{3}{4t}$; concavidade para cima quando $t>0$`,
      },
    ],
    [
      {
        statement: r`Ache o comprimento de $x=t^2$, $y=\frac23t^3$, $t\in[0,1]$.`,
        hint: r`$|r'|=2t\sqrt{1+t^2}$.`,
        steps: [
          r`$|r'|=\sqrt{4t^2+4t^4}=2t\sqrt{1+t^2}$.`,
          r`$\displaystyle\int_0^1 2t\sqrt{1+t^2}\,dt=\frac23(1+t^2)^{3/2}\Big|_0^1=\frac23\left(2\sqrt2-1\right)$.`,
        ],
        answer: r`$\dfrac23\left(2\sqrt2-1\right)$`,
      },
      {
        statement: r`Calcule a área da elipse $x=a\cos t$, $y=b\sen t$.`,
        hint: r`Use $A=\int_0^{2\pi}x\,y'\,dt$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}a\cos t\cdot b\cos t\,dt=ab\,\pi$.`],
        answer: r`$\pi ab$`,
      },
      {
        statement: r`Ache o comprimento de um arco da cicloide $x=t-\sen t$, $y=1-\cos t$.`,
        hint: r`$(1-\cos t)^2+\sen^2t=2-2\cos t=4\sen^2\frac t2$.`,
        steps: [
          r`$|r'|=2\left|\sen\frac t2\right|=2\sen\frac t2$ em $[0,2\pi]$.`,
          r`$\displaystyle\int_0^{2\pi}2\sen\frac t2\,dt=-4\cos\frac t2\Big|_0^{2\pi}=8$.`,
        ],
        answer: r`$8$`,
      },
    ],
    [
      {
        statement: r`Ache o comprimento total da astroide $x=\cos^3t$, $y=\sen^3t$.`,
        hint: r`$|r'|=3|\cos t\sen t|$. Calcule um quarto e multiplique por $4$.`,
        steps: [
          r`$x'=-3\cos^2t\sen t$, $y'=3\sen^2t\cos t$: $|r'|=3|\cos t\sen t|$.`,
          r`$\displaystyle4\int_0^{\pi/2}3\cos t\sen t\,dt=4\cdot\frac32=6$.`,
        ],
        answer: r`$6$`,
        pitfalls: [r`Integrar $3\cos t\sen t$ direto de $0$ a $2\pi$: o resultado é $0$, porque sem o módulo as partes se cancelam.`],
      },
      {
        statement: r`Ache a área dentro da astroide $x=\cos^3t$, $y=\sen^3t$.`,
        hint: r`$A=\int_0^{2\pi}x\,y'\,dt=\int_0^{2\pi}3\cos^4t\sen^2t\,dt$.`,
        steps: [
          r`$\cos^4t\sen^2t=\cos^2t\,(\sen t\cos t)^2=\dfrac{1+\cos2t}2\cdot\dfrac{\sen^22t}4=\dfrac{\sen^22t+\cos2t\,\sen^22t}8$.`,
          r`Em $[0,2\pi]$: $\displaystyle\int\sen^22t\,dt=\pi$ e $\displaystyle\int\cos2t\,\sen^22t\,dt=0$. Então a integral vale $\dfrac\pi8$.`,
          r`$A=3\cdot\dfrac\pi8$.`,
        ],
        answer: r`$\dfrac{3\pi}8$`,
      },
      {
        statement: r`Uma partícula segue $r(t)=(e^t\cos t,\ e^t\sen t)$. Que distância ela percorre de $t=0$ a $t=1$?`,
        hint: r`$|r'|=\sqrt2\,e^t$.`,
        steps: [
          r`$r'=e^t(\cos t-\sen t,\ \sen t+\cos t)$ e $|r'|^2=e^{2t}\cdot2$.`,
          r`$\displaystyle\int_0^1\sqrt2\,e^t\,dt=\sqrt2(e-1)$.`,
        ],
        answer: r`$\sqrt2\,(e-1)$`,
      },
    ],
  ],
  moreTopics: ["Comprimento de arco", "Curvas paramétricas", "Área"],
};

export const derivadaDeVetores: Lesson = {
  slug: "derivada-de-vetores-e-aplicacoes",
  title: "Derivada de Vetores e Aplicações",
  summary:
    "Derivar r(t) componente a componente: velocidade, aceleração, vetor tangente e as regras do produto.",
  goals: [
    "derivar funções vetoriais de uma variável",
    "achar velocidade, rapidez e aceleração",
    "usar as regras do produto escalar e vetorial",
  ],
  sections: [
    {
      id: "derivada",
      title: "Derivada componente a componente",
      blocks: [
        {
          type: "text",
          text: r`Se $r(t)$ dá a posição de uma partícula no instante $t$, como calculamos sua velocidade e sua aceleração? A boa notícia é que derivar uma função vetorial não exige nenhuma técnica nova: você simplesmente **deriva cada coordenada separadamente**, como no Cálculo I.`,
        },
        {
          type: "intuition",
          title: "O que r'(t) significa geometricamente",
          text: r`O quociente $\dfrac{r(t+h)-r(t)}{h}$ é um vetor que liga dois pontos próximos da curva (uma secante). Quando $h\to 0$, essa secante encosta na curva e vira o vetor tangente $r'(t)$, apontando exatamente **no sentido do movimento** (para onde $t$ cresce).`,
        },
        {
          type: "formula",
          title: "Derivada, cinemática e vetor tangente unitário",
          text: r`$$r'(t)=\big(x'(t),\,y'(t),\,z'(t)\big)$$ Se $r(t)$ é a posição: **velocidade** é o vetor $v(t)=r'(t)$, **rapidez** é o módulo $|v(t)|$ (um número $\ge 0$), e **aceleração** é $a(t)=v'(t)=r''(t)$. Quando $r'(t)\ne \vec{0}$, definimos o **vetor tangente unitário** como $$T(t)=\frac{r'(t)}{|r'(t)|}.$$`,
        },
        {
          type: "compare",
          title: "Não confunda na prova",
          left: {
            label: "Velocidade v(t) e rapidez |v(t)|",
            tone: "good",
            items: [
              r`**Velocidade $v=r'$** é um **vetor**: tem direção, sentido e módulo.`,
              r`**Rapidez $|v|=|r'|$** é um **número**: mede quão rápido a partícula anda (o velocímetro do carro).`,
            ],
          },
          right: {
            label: "Módulo da derivada vs. derivada do módulo",
            tone: "bad",
            items: [
              r`$|r'(t)|$ é a rapidez (derive primeiro, depois tire o módulo).`,
              r`$|r(t)|'$ é outra coisa! No movimento circular, $|r(t)|=R$ é constante, então $|r(t)|'=0$, mas $|r'(t)|=R\omega\ne 0$!`,
            ],
          },
        },
        {
          type: "formula",
          title: "Regras do produto para vetores",
          text: r`$$(f\,u)'=f'u+f\,u' \qquad (u\cdot v)'=u'\cdot v+u\cdot v' \qquad (u\times v)'=u'\times v+u\times v'$$ Aqui $f(t)$ é uma função escalar (número) e $u(t),v(t)$ são funções vetoriais.`,
        },
        {
          type: "warning",
          text: r`No produto vetorial, **a ordem importa** porque $a\times b=-(b\times a)$. Em $(u\times v)'=u'\times v+u\times v'$, mantenha sempre $u$ à esquerda e $v$ à direita.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Velocidade, rapidez, T e aceleração",
          open: true,
          statement: r`Uma partícula segue a hélice $r(t)=(2\cos t,\,2\sen t,\,3t)$. Calcule $v(t)$, a rapidez $|v(t)|$, o vetor tangente unitário $T\left(\frac{\pi}{2}\right)$ e a aceleração $a\left(\frac{\pi}{2}\right)$.`,
          understand: r`Derivamos componente a componente para achar $v(t)$, tiramos a norma para a rapidez e dividimos $v$ por $|v|$ para obter $T$. Depois derivamos $v(t)$ mais uma vez para achar $a(t)$.`,
          steps: [
            r`**Calcule a velocidade** derivando cada entrada: $$v(t)=r'(t)=(-2\sen t,\,2\cos t,\,3).$$`,
            r`**Calcule a rapidez** usando $\sen^2 t+\cos^2 t=1$: $$|v(t)|=\sqrt{(-2\sen t)^2+(2\cos t)^2+3^2}=\sqrt{4(\sen^2 t+\cos^2 t)+9}=\sqrt{4+9}=\sqrt{13}.$$ Note que a rapidez é constante!`,
            r`**Avalie em $t=\frac{\pi}{2}$ e normalize para achar $T$:** como $\sen\frac{\pi}{2}=1$ e $\cos\frac{\pi}{2}=0$, temos $v\left(\frac{\pi}{2}\right)=(-2,\,0,\,3)$. Dividindo pela norma $\sqrt{13}$: $$T\left(\frac{\pi}{2}\right)=\frac{(-2,\,0,\,3)}{\sqrt{13}}=\left(-\frac{2}{\sqrt{13}},\,0,\,\frac{3}{\sqrt{13}}\right).$$`,
            r`**Derive $v(t)$ para achar a aceleração:** $$a(t)=v'(t)=(-2\cos t,\,-2\sen t,\,0) \implies a\left(\frac{\pi}{2}\right)=(0,\,-2,\,0).$$`,
          ],
          answer: r`$v(t)=(-2\sen t,2\cos t,3)$, rapidez $\sqrt{13}$, $T\left(\frac{\pi}{2}\right)=\left(-\frac{2}{\sqrt{13}},0,\frac{3}{\sqrt{13}}\right)$ e $a\left(\frac{\pi}{2}\right)=(0,-2,0)$.`,
          takeaway: r`Repare que $a\left(\frac{\pi}{2}\right)=(0,-2,0)$ aponta direto para o eixo $z$ (o centro da hélice), perpendicular à velocidade horizontal.`,
        },
        {
          type: "checkpoint",
          question: r`Se $u(t)$ e $v(t)$ são funções vetoriais deriváveis no espaço, qual expressão está **correta** para $(u\times v)'$?`,
          options: [
            {
              label: r`$u'\times v + u\times v'$`,
              correct: true,
              feedback: r`Isso! A regra do produto vale normalmente, preservando $u$ na esquerda e $v$ na direita em ambos os termos.`,
            },
            {
              label: r`$u'\times v'$`,
              feedback: r`Armadilha clássica: assim como no Cálculo I $(fg)'\ne f'g'$, aqui também precisa somar os dois termos da regra do produto.`,
            },
            {
              label: r`$u'\times v + v'\times u$`,
              feedback: r`Cuidado com a ordem! Como $v'\times u = -(u\times v')$, trocar a ordem do segundo termo inverte o sinal dele.`,
            },
          ],
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Aplicações",
      blocks: [
        {
          type: "formula",
          title: "Propriedade do módulo constante",
          text: r`Se $|r(t)|$ é constante (isto é, a curva mora sobre uma circunferência ou esfera centrada na origem), então $$r(t)\cdot r'(t)=0$$ para todo $t$: o vetor posição é **sempre perpendicular** ao vetor velocidade.`,
        },
        {
          type: "intuition",
          title: "Por que isso é verdade (em duas linhas)",
          text: r`Se $|r(t)|=c$, então o quadrado da norma também é constante: $r(t)\cdot r(t)=c^2$. Derivando os dois lados pela regra do produto escalar, vem $r'\cdot r+r\cdot r'=2\,r\cdot r'=0$, logo $r\cdot r'=0$. Fisicamente: se a partícula não pode se afastar nem se aproximar da origem, sua velocidade não pode ter componente radial — ela só pode andar "de lado", tangente à esfera.`,
        },
        {
          type: "recipe",
          title: "Como resolver problemas de lançamento de projéteis",
          steps: [
            r`Decomponha a velocidade inicial $v_0$ com ângulo $\theta$: $v(0)=(v_0\cos\theta,\,v_0\sen\theta)$.`,
            r`Monte $r(t)=\big(v_0\cos\theta\cdot t,\; y_0+v_0\sen\theta\cdot t-\frac{1}{2}gt^2\big)$ e $v(t)=r'(t)$.`,
            r`**Para altura máxima:** iguale a componente vertical da velocidade a zero ($v_y(t)=0$).`,
            r`**Para tempo de voo e alcance:** iguale a altura a zero ($y(t)=0$, pegue $t>0$) e substitua esse $t$ em $x(t)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Lançamento de projétil",
          open: true,
          statement: r`Um projétil sai da origem a $20\text{ m/s}$ com ângulo de $30^\circ$ acima do solo. Usando $g=10\text{ m/s}^2$, quanto tempo ele fica no ar, qual é o alcance e qual é a altura máxima?`,
          understand: r`A componente horizontal não sofre aceleração (fica com velocidade constante), enquanto a vertical sofre aceleração $-g=-10$.`,
          steps: [
            r`**Ache as componentes da velocidade inicial:** usando $\cos 30^\circ=\frac{\sqrt{3}}{2}$ e $\sen 30^\circ=\frac{1}{2}$, temos $$v_{0x}=20\cdot\frac{\sqrt{3}}{2}=10\sqrt{3},\qquad v_{0y}=20\cdot\frac{1}{2}=10.$$`,
            r`**Monte a posição $r(t)$:** com $\frac{1}{2}g=\frac{10}{2}=5$, $$r(t)=\big(10\sqrt{3}\,t,\;10t-5t^2\big).$$`,
            r`**Tempo no ar ($y=0$):** resolvemos $10t-5t^2=0 \implies 5t(2-t)=0$, que dá $t=0$ (lançamento) e $t=2\text{ s}$ (queda).`,
            r`**Alcance horizontal:** substituindo $t=2$ em $x(t)$, $$x(2)=10\sqrt{3}\cdot 2=20\sqrt{3}\approx 34{,}6\text{ m}.$$`,
            r`**Altura máxima ($v_y=0$):** derivando $y(t)$, temos $v_y(t)=10-10t=0 \implies t=1\text{ s}$. Substituindo em $y(t)$: $$y(1)=10(1)-5(1)^2=5\text{ m}.$$`,
          ],
          answer: r`$2\text{ s}$ no ar, alcance de $20\sqrt{3}\approx 34{,}6\text{ m}$ e altura máxima de $5\text{ m}$.`,
          pitfalls: [
            r`Confundir altura máxima com queda: na altura máxima é **$v_y=0$**; na queda no solo é **$y=0$**.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`A propriedade do módulo constante vale para **qualquer** vetor derivável. Se uma partícula se move com **rapidez constante** ($|v(t)|=5\text{ m/s}$ o tempo todo), o que podemos garantir?`,
          options: [
            {
              label: r`Que a aceleração $a(t)$ é nula`,
              feedback: r`Falso! Num carro fazendo uma curva a $60\text{ km/h}$ constantes, o módulo da velocidade não muda, mas a direção muda — logo existe aceleração centrípeta.`,
            },
            {
              label: r`Que a aceleração $a(t)$ é sempre perpendicular à velocidade $v(t)$`,
              correct: true,
              feedback: r`Perfeito! Como $|v(t)|$ é constante, $v(t)\cdot v'(t)=0$, ou seja, $v(t)\cdot a(t)=0$. Toda a aceleração serve apenas para fazer a curva, sem mudar o velocímetro.`,
            },
            {
              label: r`Que a posição $r(t)$ é sempre perpendicular à aceleração $a(t)$`,
              feedback: r`A derivada de $v\cdot v=25$ envolve $v$ e $v'=a$, não $r$. Então quem é perpendicular a $a$ é $v$, não necessariamente $r$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Derive $r(t)=(t^2,\sen t,e^t)$.`,
        hint: r`Componente a componente.`,
        steps: [r`$(2t,\cos t,e^t)$.`],
        answer: r`$r'(t)=(2t,\cos t,e^t)$`,
      },
      {
        statement: r`Ache a velocidade e a rapidez de $r(t)=(t,t^2,0)$ em $t=1$.`,
        hint: r`$v=r'$, rapidez $=|v|$.`,
        steps: [r`$v=(1,2t,0)=(1,2,0)$, $|v|=\sqrt5$.`],
        answer: r`$v=(1,2,0)$ e rapidez $\sqrt5$`,
      },
      {
        statement: r`Ache a aceleração da hélice $r(t)=(\cos t,\sen t,t)$.`,
        hint: r`Derive duas vezes.`,
        steps: [r`$r'=(-\sen t,\cos t,1)$ e $r''=(-\cos t,-\sen t,0)$.`],
        answer: r`$a=(-\cos t,-\sen t,0)$, apontando para o eixo $z$`,
      },
    ],
    [
      {
        statement: r`Ache o vetor tangente unitário de $r(t)=(t,t^2)$ em $t=1$.`,
        hint: r`$T=\frac{r'}{|r'|}$.`,
        steps: [r`$r'(1)=(1,2)$, $|r'|=\sqrt5$.`],
        answer: r`$T=\dfrac{(1,2)}{\sqrt5}$`,
      },
      {
        statement: r`Com $u=(t,1,t^2)$ e $v=(1,t,t)$, calcule $(u\cdot v)'$ de dois jeitos.`,
        hint: r`Direto: $u\cdot v=2t+t^3$.`,
        steps: [
          r`Direto: $(2t+t^3)'=2+3t^2$.`,
          r`Pela regra: $u'\cdot v+u\cdot v'=(1,0,2t)\cdot(1,t,t)+(t,1,t^2)\cdot(0,1,1)=1+2t^2+1+t^2=2+3t^2$.`,
        ],
        answer: r`$2+3t^2$`,
      },
      {
        statement: r`Mostre que em $r(t)=(\cos t,\sen t)$ a posição é sempre perpendicular à velocidade.`,
        hint: r`Calcule $r\cdot r'$.`,
        steps: [r`$(\cos t,\sen t)\cdot(-\sen t,\cos t)=0$.`],
        answer: r`$r\cdot r'=0$`,
      },
    ],
    [
      {
        statement: r`Com $u=(t,1,0)$ e $v=(1,t,t^2)$, calcule $(u\times v)'$ em $t=1$.`,
        hint: r`Calcule $u\times v$ e derive.`,
        steps: [
          r`$u\times v=(1\cdot t^2-0,\ 0-t\cdot t^2,\ t\cdot t-1)=(t^2,-t^3,t^2-1)$.`,
          r`Derivada $(2t,-3t^2,2t)$, que em $t=1$ vale $(2,-3,2)$.`,
        ],
        answer: r`$(2,-3,2)$`,
      },
      {
        statement: r`Mostre que, se $|r(t)|$ é constante, então $r\cdot r'=0$.`,
        hint: r`$|r|^2=r\cdot r$.`,
        steps: [r`$r\cdot r=c$. Derivando: $r'\cdot r+r\cdot r'=2\,r\cdot r'=0$.`],
        answer: r`$r\cdot r'=0$`,
      },
      {
        statement: r`No projétil $r(t)=\left(10\sqrt3\,t,\ 10t-5t^2\right)$, ache a altura máxima e a rapidez nesse instante.`,
        hint: r`No topo, a componente vertical da velocidade é zero.`,
        steps: [
          r`$v=(10\sqrt3,\ 10-10t)$: vertical zera em $t=1$.`,
          r`Altura $10-5=5$ m; rapidez $|v|=10\sqrt3\approx17{,}3$ m/s.`,
        ],
        answer: r`$5$ m de altura, a $10\sqrt3$ m/s`,
      },
    ],
    [
      {
        statement: r`Mostre que, no movimento circular $r(t)=(R\cos\omega t,R\sen\omega t)$, $a=-\omega^2r$ e $|a|=\dfrac{|v|^2}R$.`,
        hint: r`Derive duas vezes.`,
        steps: [
          r`$v=R\omega(-\sen\omega t,\cos\omega t)$, $|v|=R\omega$.`,
          r`$a=-R\omega^2(\cos\omega t,\sen\omega t)=-\omega^2r$, e $|a|=R\omega^2=\dfrac{(R\omega)^2}{R}$.`,
        ],
        answer: r`Aceleração centrípeta $|a|=\dfrac{v^2}R$, apontando para o centro`,
      },
      {
        statement: r`Mostre que, em $r(t)=(e^t\cos t,\ e^t\sen t)$, o ângulo entre posição e velocidade é sempre $45^\circ$.`,
        hint: r`$\cos\theta=\frac{r\cdot v}{|r||v|}$.`,
        steps: [
          r`$v=e^t(\cos t-\sen t,\ \sen t+\cos t)$, $|v|=\sqrt2\,e^t$, $|r|=e^t$.`,
          r`$r\cdot v=e^{2t}\big[\cos t(\cos t-\sen t)+\sen t(\sen t+\cos t)\big]=e^{2t}$.`,
          r`$\cos\theta=\dfrac{e^{2t}}{e^t\cdot\sqrt2\,e^t}=\dfrac1{\sqrt2}$.`,
        ],
        answer: r`$\theta=45^\circ$ para todo $t$`,
      },
      {
        statement: r`Em que instante a rapidez de $r(t)=(t,t^2,t^3)$ é mínima?`,
        hint: r`Minimize $|v|^2$.`,
        steps: [r`$|v|^2=1+4t^2+9t^4$, mínimo em $t=0$, com $|v|=1$.`],
        answer: r`Em $t=0$, rapidez $1$`,
      },
    ],
  ],
  moreTopics: ["Funções vetoriais", "Velocidade e aceleração", "Vetor tangente"],
};

export const integralDeVetores: Lesson = {
  slug: "integral-de-vetores-e-aplicacoes",
  title: "Integral de Vetores e Aplicações",
  summary:
    "Integrar r(t) componente a componente e voltar da aceleração à velocidade e à posição.",
  goals: [
    "integrar funções vetoriais de uma variável",
    "achar posição a partir da aceleração e de condições iniciais",
    "diferenciar deslocamento de distância percorrida",
  ],
  sections: [
    {
      id: "integral",
      title: "Integral componente a componente",
      blocks: [
        {
          type: "text",
          text: r`Na aula passada, partimos da posição $r(t)$ e derivamos para achar a velocidade e a aceleração. Na prática, muitas vezes o caminho é o inverso: você conhece as forças que agem sobre um corpo — logo conhece $a(t)$ — e quer descobrir **onde ele estará** num instante futuro. Isso se faz integrando $r(t)$ componente a componente.`,
        },
        {
          type: "formula",
          title: "Integral indefinida e definida de r(t)",
          text: r`$$\int r(t)\,dt=\left(\int x(t)\,dt,\ \int y(t)\,dt,\ \int z(t)\,dt\right)+\vec C \qquad\qquad \int_a^b r'(t)\,dt=r(b)-r(a)$$ Repare que a constante de integração agora é um **vetor constante** $\vec C=(C_1,C_2,C_3)$: uma constante para cada coordenada.`,
        },
        {
          type: "recipe",
          title: "Como voltar da aceleração a(t) até a posição r(t)",
          steps: [
            r`Integre $a(t)$ componente a componente para obter $v(t)=\int a(t)\,dt+\vec C_1$.`,
            r`**Ache $\vec C_1$ na mesma hora** usando a condição inicial da velocidade (por exemplo, $v(0)$).`,
            r`Integre a velocidade completa $v(t)$ para obter $r(t)=\int v(t)\,dt+\vec C_2$.`,
            r`**Ache $\vec C_2$** usando a condição inicial da posição (por exemplo, $r(0)$).`,
          ],
        },
        {
          type: "warning",
          text: r`Duas armadilhas clássicas: (1) deixar para achar $\vec C_1$ só no final — se você esquecer $\vec C_1$ antes de integrar de novo, perde o termo $\vec C_1 t$ em $r(t)$; (2) achar que $\vec C_1$ é sempre igual a $v(0)$! Quando a primitiva tem $\cos t$ ou $e^t$, em $t=0$ eles valem $1$ (não $0$), então $\vec C_1$ precisa compensar esse $1$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando r(t) a partir da aceleração",
          open: true,
          statement: r`Uma partícula tem aceleração $a(t)=(0,\,0,\,-10)$, velocidade inicial $v(0)=(1,\,2,\,3)$ e posição inicial $r(0)=(0,\,0,\,0)$. Ache a função posição $r(t)$.`,
          understand: r`Vamos integrar duas vezes em sequência, determinando a constante vetorial logo após cada integração.`,
          steps: [
            r`**Integre $a(t)$ para achar $v(t)$:** $$v(t)=\int (0,\,0,\,-10)\,dt+\vec C_1=(0,\,0,\,-10t)+\vec C_1.$$`,
            r`**Use $v(0)=(1,2,3)$ para achar $\vec C_1$:** substituindo $t=0$, $(0,0,0)+\vec C_1=(1,2,3)$, logo $\vec C_1=(1,2,3)$ e $$v(t)=(1,\,2,\,3-10t).$$`,
            r`**Integre $v(t)$ para achar $r(t)$:** $$r(t)=\int (1,\,2,\,3-10t)\,dt+\vec C_2=(t,\,2t,\,3t-5t^2)+\vec C_2.$$`,
            r`**Use $r(0)=(0,0,0)$ para achar $\vec C_2$:** em $t=0$, $(0,0,0)+\vec C_2=(0,0,0)$, logo $\vec C_2=(0,0,0)$.`,
          ],
          answer: r`$r(t)=(t,\ 2t,\ 3t-5t^2)$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Cuidado quando a primitiva não zera em t=0",
          open: true,
          statement: r`Ache $v(t)$ sabendo que $a(t)=(e^t,\,-\sen t,\,2)$ e $v(0)=(3,\,0,\,5)$.`,
          understand: r`Aqui $e^0=1$ e $\cos 0=1$, então substituir $t=0$ na primitiva não dá zero! Precisamos fazer a conta com calma para não errar $\vec C$.`,
          steps: [
            r`**Integre cada coordenada:** $$\int e^t\,dt=e^t,\qquad \int (-\sen t)\,dt=\cos t,\qquad \int 2\,dt=2t.$$ Portanto, $v(t)=(e^t,\,\cos t,\,2t)+\vec C$.`,
            r`**Substitua $t=0$:** $$v(0)=(e^0,\,\cos 0,\,0)+\vec C=(1,\,1,\,0)+\vec C.$$`,
            r`**Iguale ao dado do enunciado $v(0)=(3,0,5)$:** $$(1,\,1,\,0)+\vec C=(3,\,0,\,5) \implies \vec C=(3-1,\;0-1,\;5-0)=(2,\,-1,\,5).$$`,
            r`**Escreva a resposta final somando $\vec C$:** $$v(t)=(e^t+2,\;\cos t-1,\;2t+5).$$`,
          ],
          answer: r`$v(t)=(e^t+2,\ \cos t-1,\ 2t+5)$`,
          takeaway: r`Nunca copie $v(0)$ direto para $\vec C$: sempre substitua $t=t_0$ na primitiva e subtraia.`,
        },
        {
          type: "checkpoint",
          question: r`Sabendo que $r'(t)=(e^t,\,2t)$ e $r(0)=(3,\,1)$, qual é o vetor constante $\vec C$ na expressão $r(t)=(e^t,\,t^2)+\vec C$?`,
          options: [
            {
              label: r`$\vec C=(3,\,1)$`,
              feedback: r`Atenção: em $t=0$, $(e^0, 0^2)=(1,0)$, não $(0,0)$! Se você usar $\vec C=(3,1)$, vai obter $r(0)=(4,1)$.`,
            },
            {
              label: r`$\vec C=(2,\,1)$`,
              correct: true,
              feedback: r`Exato! $(e^0,0^2)+\vec C=(1,0)+\vec C=(3,1)$, logo $\vec C=(3-1,1-0)=(2,1)$.`,
            },
            {
              label: r`$\vec C=(2,\,0)$`,
              feedback: r`Você acertou a primeira coordenada ($3-1=2$), mas na segunda temos $0^2+C_2=1$, então $C_2=1$.`,
            },
          ],
        },
      ],
    },
    {
      id: "deslocamento",
      title: "Deslocamento e distância",
      blocks: [
        {
          type: "intuition",
          title: "Volta na pista de atletismo",
          text: r`Imagine dar uma volta completa numa pista circular de $400\text{ m}$ e parar exatamente na linha de partida. Qual foi o seu **deslocamento** líquido entre a saída e a chegada? Zero ($\vec{0}$), porque você voltou ao mesmo lugar. Mas o seu relógio marcou $400\text{ m}$ de **distância percorrida**. Em Cálculo III, essas duas quantidades têm integrais diferentes.`,
        },
        {
          type: "formula",
          title: "Deslocamento vs. Distância percorrida",
          text: r`$$\text{deslocamento}=\int_a^b v(t)\,dt=r(b)-r(a) \qquad\qquad \text{distância percorrida}=\int_a^b |v(t)|\,dt$$`,
        },
        {
          type: "compare",
          title: "Qual integral usar?",
          left: {
            label: "Deslocamento (vetor)",
            tone: "neutral",
            items: [
              r`Integra o **vetor** $v(t)$ sem módulo.`,
              r`Resultado é um **vetor** $r(b)-r(a)$ (depende só do início e do fim).`,
              r`Pode ser $\vec{0}$ mesmo que a partícula tenha andado muito.`,
            ],
          },
          right: {
            label: "Distância percorrida (número)",
            tone: "good",
            items: [
              r`Integra a **rapidez** $|v(t)|$ (com raiz quadrada).`,
              r`Resultado é um **número $\ge 0$** (igual ao comprimento de arco).`,
              r`Trechos de ida e volta **se somam**, nunca se cancelam.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Comparando deslocamento e distância",
          open: true,
          statement: r`Uma partícula se move com velocidade $v(t)=(2\cos t,\,2\sen t)$ para $t\in[0,\pi]$. Calcule o deslocamento e a distância percorrida nesse intervalo.`,
          understand: r`Para o deslocamento, integramos o vetor $v(t)$ diretamente. Para a distância, calculamos primeiro a rapidez $|v(t)|$ e depois integramos esse escalar.`,
          steps: [
            r`**Deslocamento:** integramos componente a componente de $0$ a $\pi$: $$\int_0^\pi (2\cos t,\,2\sen t)\,dt=\Big(2\sen t,\,-2\cos t\Big)\Big|_0^\pi=(2\sen\pi-2\sen 0,\,-2\cos\pi-(-2\cos 0))=(0,\,2+2)=(0,\,4).$$ (O vetor de posição mudou $4$ unidades para cima; o módulo desse deslocamento é $4$.)`,
            r`**Rapidez:** calculamos a norma de $v(t)$: $$|v(t)|=\sqrt{(2\cos t)^2+(2\sen t)^2}=\sqrt{4(\cos^2 t+\sen^2 t)}=2.$$`,
            r`**Distância percorrida:** integramos a rapidez de $0$ a $\pi$: $$\int_0^\pi |v(t)|\,dt=\int_0^\pi 2\,dt=2\pi\approx 6{,}28.$$`,
          ],
          answer: r`Deslocamento $(0,4)$; distância percorrida $2\pi$ (uma semicircunferência de raio $2$).`,
          takeaway: r`A distância percorrida ($2\pi\approx 6{,}28$) é sempre maior ou igual ao módulo do deslocamento ($4$) — só empatam quando o movimento é em linha reta sem voltar.`,
        },
        {
          type: "checkpoint",
          question: r`Uma partícula tem velocidade $v(t)$ contínua e, entre $t=0$ e $t=4$, dá duas voltas completas numa elipse, voltando ao ponto de partida. O que vale $\vec{0}$?`,
          options: [
            {
              label: r`Apenas o deslocamento $\displaystyle\int_0^4 v(t)\,dt$`,
              correct: true,
              feedback: r`Isso! Como $r(4)=r(0)$, o deslocamento $r(4)-r(0)=\vec{0}$. Já a distância $\int_0^4 |v(t)|\,dt$ é positiva e vale duas vezes o perímetro da elipse.`,
            },
            {
              label: r`Apenas a distância percorrida $\displaystyle\int_0^4 |v(t)|\,dt$`,
              feedback: r`Como $|v(t)|\ge 0$, a integral da rapidez acumula todo o caminho andado e nunca cancela ida com volta.`,
            },
            {
              label: r`Tanto o deslocamento quanto a distância percorrida`,
              feedback: r`Se ela se moveu, a distância percorrida é estritamente positiva. Só o vetor deslocamento zera ao voltar para o ponto inicial.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_0^1(t,t^2,1)\,dt$.`,
        hint: r`Integre cada componente.`,
        steps: [r`$\left(\frac12,\frac13,1\right)$.`],
        answer: r`$\left(\frac12,\frac13,1\right)$`,
      },
      {
        statement: r`Calcule $\displaystyle\int(\cos t,\sen t)\,dt$.`,
        hint: r`Não esqueça o vetor constante.`,
        steps: [r`$(\sen t,-\cos t)+\vec C$.`],
        answer: r`$(\sen t,-\cos t)+\vec C$`,
      },
      {
        statement: r`Ache $r(t)$ sabendo que $r'(t)=(2t,3)$ e $r(0)=(1,1)$.`,
        hint: r`Integre e use $r(0)$.`,
        steps: [r`$r=(t^2,3t)+\vec C$ e $\vec C=(1,1)$.`],
        answer: r`$r(t)=(t^2+1,\ 3t+1)$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^\pi(\sen t,\cos t,t)\,dt$.`,
        hint: r`$\int_0^\pi\sen t\,dt=2$.`,
        steps: [r`$\left(2,\ 0,\ \frac{\pi^2}2\right)$.`],
        answer: r`$\left(2,0,\frac{\pi^2}2\right)$`,
      },
      {
        statement: r`A velocidade é $v(t)=(1,2t)$. Qual o deslocamento entre $t=0$ e $t=2$?`,
        hint: r`$\int_0^2 v\,dt$.`,
        steps: [r`$\left(t,\ t^2\right)\Big|_0^2=(2,4)$.`],
        answer: r`$(2,4)$`,
      },
      {
        statement: r`Ache $r(t)$ com $a(t)=(6t,2)$, $v(0)=(0,1)$ e $r(0)=(0,0)$. Onde está a partícula em $t=2$?`,
        hint: r`Integre duas vezes.`,
        steps: [
          r`$v=(3t^2,\ 2t+1)$.`,
          r`$r=(t^3,\ t^2+t)$, e $r(2)=(8,6)$.`,
        ],
        answer: r`$r(t)=(t^3,t^2+t)$; em $t=2$, $(8,6)$`,
      },
    ],
    [
      {
        statement: r`Um projétil sai da origem com $v(0)=(10,0,20)$ m/s e $a=(0,0,-10)$. Quando e a que distância da origem ele toca o chão ($z=0$)?`,
        hint: r`$r(t)=(10t,\ 0,\ 20t-5t^2)$.`,
        steps: [r`$20t-5t^2=0$ em $t=4$ s, e então $x=40$.`],
        answer: r`Em $t=4$ s, a $40$ m`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\left(e^t,\ 2t\,e^{t^2},\ \frac1{1+t^2}\right)dt$.`,
        hint: r`A segunda é por substituição $u=t^2$.`,
        steps: [r`$\left(e-1,\ e^{t^2}\Big|_0^1,\ \arctg t\Big|_0^1\right)=\left(e-1,\ e-1,\ \frac\pi4\right)$.`],
        answer: r`$\left(e-1,\ e-1,\ \frac\pi4\right)$`,
      },
      {
        statement: r`Com $v(t)=(\cos t,\sen t)$, $t\in[0,2\pi]$, compare o deslocamento e a distância percorrida.`,
        hint: r`$|v|=1$.`,
        steps: [
          r`Deslocamento: $\displaystyle\int_0^{2\pi}v\,dt=(\sen t,-\cos t)\Big|_0^{2\pi}=(0,0)$.`,
          r`Distância: $\displaystyle\int_0^{2\pi}1\,dt=2\pi$.`,
        ],
        answer: r`Deslocamento $\vec0$; distância $2\pi$`,
      },
    ],
    [
      {
        statement: r`Resolva $r''=(-\cos t,-\sen t)$ com $r(0)=(1,0)$ e $r'(0)=(0,1)$. Que movimento é esse?`,
        hint: r`Integre duas vezes.`,
        steps: [
          r`$r'=(-\sen t,\cos t)+\vec C_1$; $r'(0)=(0,1)$ dá $\vec C_1=\vec0$.`,
          r`$r=(\cos t,\sen t)+\vec C_2$; $r(0)=(1,0)$ dá $\vec C_2=\vec0$.`,
        ],
        answer: r`$r(t)=(\cos t,\sen t)$: movimento circular uniforme`,
      },
      {
        statement: r`Mostre que, se a aceleração é sempre paralela à posição (força central), então $r\times v$ é constante.`,
        hint: r`Derive $r\times v$.`,
        steps: [
          r`$(r\times v)'=r'\times v+r\times v'=v\times v+r\times a$.`,
          r`$v\times v=\vec0$ e $r\times a=\vec0$ (paralelos). Logo a derivada é $\vec0$.`,
        ],
        answer: r`$r\times v$ é constante (conservação do momento angular)`,
      },
      {
        statement: r`Uma partícula parte do repouso na origem com $a(t)=(1,\ t,\ \sen t)$. Ache $r(t)$.`,
        hint: r`$v(0)=\vec0$ e $r(0)=\vec0$; cuidado com o $\cos0=1$.`,
        steps: [
          r`$v=\left(t,\ \frac{t^2}2,\ -\cos t\right)+\vec C_1$, com $\vec C_1=(0,0,1)$: $v=\left(t,\frac{t^2}2,1-\cos t\right)$.`,
          r`$r=\left(\frac{t^2}2,\ \frac{t^3}6,\ t-\sen t\right)$ (a constante é $\vec0$).`,
        ],
        answer: r`$r(t)=\left(\frac{t^2}2,\ \frac{t^3}6,\ t-\sen t\right)$`,
      },
    ],
  ],
  moreTopics: ["Funções vetoriais", "Movimento no espaço"],
};

export const retasEPlanosDasCurvas: Lesson = {
  slug: "retas-e-planos-relativos-as-curvas",
  title: "Retas e Planos Relativos às Curvas",
  summary:
    "O triedro de Frenet (T, N, B), a reta tangente, os planos normal e osculador e a curvatura.",
  goals: [
    "achar T, N e B de uma curva",
    "escrever a reta tangente e os planos normal e osculador",
    "calcular a curvatura",
  ],
  sections: [
    {
      id: "triedro",
      title: "O triedro de Frenet",
      blocks: [
        {
          type: "text",
          text: r`Quando uma curva se torce pelo espaço $\mathbb{R}^3$, os eixos fixos $x,y,z$ da sala não descrevem bem o que a partícula "sente" naquele instante. Por isso construímos um sistema de três eixos unitários e perpendiculares que viaja junto com a partícula em cada ponto $P$: o **triedro de Frenet** $\{T, N, B\}$.`,
        },
        {
          type: "intuition",
          title: "Imagine um avião fazendo uma manobra",
          text: r`Se você está pilotando um avião ao longo da curva: **$T$ (tangente)** aponta para a frente, pelo nariz do avião; **$N$ (normal principal)** aponta para o lado de dentro da curva, na direção em que o avião está virando; e **$B$ (binormal)** aponta para cima, perpendicular às asas (perpendicular a $T$ e a $N$).`,
        },
        {
          type: "formula",
          title: "Os três vetores do triedro de Frenet",
          text: r`$$T=\frac{r'}{|r'|} \qquad\qquad B=\frac{r'\times r''}{|r'\times r''|} \qquad\qquad N=B\times T$$ Eles formam uma base ortonormal direita em cada ponto onde $r'\times r''\ne \vec{0}$.`,
        },
        {
          type: "warning",
          text: r`Por que calculamos $B$ antes de $N$ e usamos $N=B\times T$? Primeiro, porque a fórmula direta $N=T'/|T'|$ costuma obrigar você a derivar raízes quadradas chatas em $T=r'/|r'|$, enquanto $r'\times r''$ usa só derivadas simples. Segundo, **cuidado com a ordem** em $N=B\times T$: se fizer $T\times B$, o vetor aponta para o lado oposto!`,
        },
        {
          type: "text",
          text: r`A partir de $P=r(t_0)$ e dos vetores $T$, $N$ e $B$, definimos a reta tangente e os três planos clássicos associados à curva:`,
        },
        {
          type: "list",
          items: [
            r`**Reta tangente:** passa por $P$ na direção de $T$ (ou simplesmente de $r'(t_0)$): $(x,y,z)=P+s\,r'(t_0)$.`,
            r`**Plano normal:** passa por $P$ e é perpendicular ao movimento. Seu vetor normal é **$T$** (ou $r'(t_0)$).`,
            r`**Plano osculador:** contém $T$ e $N$ ("oscular" significa beijar — é o plano que melhor abraça a curva em $P$). Seu vetor normal é **$B$** (ou $r'\times r''$).`,
            r`**Plano retificante:** contém $T$ e $B$. Seu vetor normal é **$N$**.`,
          ],
        },
        {
          type: "compare",
          title: "Qual vetor normal usar em cada plano?",
          left: {
            label: "Resumo dos vetores normais",
            tone: "good",
            items: [
              r`**Plano normal** $\longrightarrow$ vetor normal é **$T$** (ou $r'$).`,
              r`**Plano osculador** $\longrightarrow$ vetor normal é **$B$** (ou $r'\times r''$).`,
              r`**Plano retificante** $\longrightarrow$ vetor normal é **$N$**.`,
            ],
          },
          right: {
            label: "Dica para economizar conta",
            tone: "neutral",
            items: [
              r`Para escrever a equação do plano $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$, você **não precisa** normalizar o vetor normal!`,
              r`Se o enunciado só pedir o plano normal ou o osculador, use $r'$ ou $r'\times r''$ direto, sem dividir pela norma.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Se o enunciado pedir **apenas** a equação do **plano osculador** de uma curva em $t=t_0$, qual vetor você pode usar diretamente como vetor normal do plano?`,
          options: [
            {
              label: r`$r'(t_0)$`,
              feedback: r`$r'(t_0)$ tem a direção de $T$, então ele é o vetor normal do **plano normal**, não do osculador.`,
            },
            {
              label: r`$r'(t_0)\times r''(t_0)$`,
              correct: true,
              feedback: r`Perfeito! $r'\times r''$ já tem a direção de $B$ (normal ao plano osculador), e para montar a equação do plano você nem precisa dividir pelo módulo.`,
            },
            {
              label: r`$r''(t_0)$`,
              feedback: r`Cuidado: $r''(t_0)$ em geral nem é perpendicular a $T$, e fica contido no plano osculador (em vez de ser normal a ele).`,
            },
          ],
        },
      ],
    },
    {
      id: "exemplo",
      title: "Exemplo e curvatura",
      blocks: [
        {
          type: "example",
          title: "Exemplo guiado 1 — Triedro de Frenet e planos na hélice",
          open: true,
          statement: r`Para a hélice $r(t)=(\cos t,\,\sen t,\,t)$ no ponto correspondente a $t=0$, determine $T$, $N$, $B$, o plano normal e o plano osculador.`,
          understand: r`Calculamos $r(0)$, $r'(0)$ e $r''(0)$ primeiro. Como $t=0$ é um ponto fixo, avaliamos tudo em $t=0$ antes de tirar produtos vetoriais e normas — isso deixa as contas bem mais rápidas!`,
          steps: [
            r`**Ponto e derivadas:** $r'(t)=(-\sen t,\,\cos t,\,1)$ e $r''(t)=(-\cos t,\,-\sen t,\,0)$. Em $t=0$: $$P=r(0)=(1,\,0,\,0),\qquad r'(0)=(0,\,1,\,1),\qquad r''(0)=(-1,\,0,\,0).$$`,
            r`**Vetor tangente unitário $T$:** como $|r'(0)|=\sqrt{0^2+1^2+1^2}=\sqrt{2}$, $$T=\frac{(0,\,1,\,1)}{\sqrt{2}}.$$`,
            r`**Vetor binormal $B$:** primeiro fazemos $r'(0)\times r''(0)=(0,1,1)\times(-1,0,0)$: $$(1\cdot 0-1\cdot 0,\;\;1\cdot(-1)-0\cdot 0,\;\;0\cdot 0-1\cdot(-1))=(0,\,-1,\,1).$$ A norma é $|r'(0)\times r''(0)|=\sqrt{0^2+(-1)^2+1^2}=\sqrt{2}$, logo $$B=\frac{(0,\,-1,\,1)}{\sqrt{2}}.$$`,
            r`**Vetor normal principal $N=B\times T$:** $$N=\frac{1}{2}(0,-1,1)\times(0,1,1)=\frac{1}{2}\big((-1)\cdot 1-1\cdot 1,\;1\cdot 0-0\cdot 1,\;0\cdot 1-(-1)\cdot 0\big)=\frac{1}{2}(-2,\,0,\,0)=(-1,\,0,\,0).$$ Repare que $(-1,0,0)$ aponta direto de $(1,0,0)$ para o eixo $z$ (o centro da hélice)!`,
            r`**Plano normal:** passa por $P=(1,0,0)$ com vetor normal $r'(0)=(0,1,1)$: $$0(x-1)+1(y-0)+1(z-0)=0 \implies y+z=0.$$`,
            r`**Plano osculador:** passa por $P=(1,0,0)$ com vetor normal $r'(0)\times r''(0)=(0,-1,1)$: $$0(x-1)-1(y-0)+1(z-0)=0 \implies -y+z=0 \iff z=y.$$`,
          ],
          answer: r`$T=\frac{(0,1,1)}{\sqrt{2}}$, $B=\frac{(0,-1,1)}{\sqrt{2}}$, $N=(-1,0,0)$; plano normal $y+z=0$ e plano osculador $z=y$.`,
          pitfalls: [
            r`Avaliar $r'(0)$ e $r''(0)$ é seguro para achar $T,N,B$ num ponto específico $t=0$, **mas nunca** tente derivar depois de substituir $t=0$! Primeiro derive $r'$ e $r''$ em função de $t$, só depois substitua $t=0$.`,
          ],
        },
        {
          type: "text",
          text: r`Por fim, queremos medir numericamente o quanto uma curva entorta num ponto: uma reta não entorta nada, uma curva fechada apertada entorta muito.`,
        },
        {
          type: "formula",
          title: "Curvatura e raio de curvatura",
          text: r`$$\kappa(t)=\frac{|r'(t)\times r''(t)|}{|r'(t)|^3} \qquad\qquad \rho(t)=\frac{1}{\kappa(t)}$$ $\kappa$ é a **curvatura** (mede quão rápido o vetor tangente $T$ muda de direção por unidade de comprimento). $\rho$ é o **raio de curvatura**: o raio do círculo que melhor se ajusta à curva naquele ponto.`,
        },
        {
          type: "intuition",
          title: "Entendendo o valor da curvatura",
          text: r`Uma **reta** tem $\kappa=0$ (não vira nada). Uma **circunferência de raio $R$** tem curvatura constante $\kappa=\frac{1}{R}$: um círculo pequeno de raio $0{,}5\text{ m}$ tem curva fechada ($\kappa=2$), enquanto uma rotatória gigante de raio $100\text{ m}$ quase parece reta ($\kappa=0{,}01$).`,
        },
        {
          type: "warning",
          text: r`Atenção ao expoente do denominador em $\kappa=\dfrac{|r'\times r''|}{|r'|^3}$: é $|r'|$ elevado ao **cubo** (e não ao quadrado nem à primeira potência)! Se a curva estiver no plano $xy$, trate $r(t)=(x(t),y(t),0)$ colocando $z=0$ para poder fazer o produto vetorial.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando a curvatura num ponto",
          open: true,
          statement: r`Calcule a curvatura e o raio de curvatura de $r(t)=(t,\,t^2,\,2t)$ no ponto correspondente a $t=0$.`,
          understand: r`Derivamos $r'$ e $r''$, substituímos $t=0$, calculamos $|r'(0)|$ e $|r'(0)\times r''(0)|$ e aplicamos a fórmula de $\kappa$, lembrando de elevar $|r'(0)|$ ao cubo.`,
          steps: [
            r`**Calcule as derivadas:** $r'(t)=(1,\,2t,\,2)$ e $r''(t)=(0,\,2,\,0)$.`,
            r`**Avalie em $t=0$:** $r'(0)=(1,\,0,\,2)$ e $r''(0)=(0,\,2,\,0)$.`,
            r`**Norma de $r'(0)$:** $$|r'(0)|=\sqrt{1^2+0^2+2^2}=\sqrt{5}.$$`,
            r`**Produto vetorial e sua norma:** $$r'(0)\times r''(0)=(1,0,2)\times(0,2,0)=(0\cdot 0-2\cdot 2,\;2\cdot 0-1\cdot 0,\;1\cdot 2-0\cdot 0)=(-4,\,0,\,2),$$ logo $$|r'(0)\times r''(0)|=\sqrt{(-4)^2+0^2+2^2}=\sqrt{20}=2\sqrt{5}.$$`,
            r`**Aplique a fórmula da curvatura:** $$\kappa(0)=\frac{2\sqrt{5}}{(\sqrt{5})^3}=\frac{2\sqrt{5}}{5\sqrt{5}}=\frac{2}{5}.$$ O raio de curvatura é $\rho(0)=\dfrac{1}{\kappa(0)}=\dfrac{5}{2}$.`,
          ],
          answer: r`$\kappa(0)=\dfrac{2}{5}$ e raio de curvatura $\rho(0)=\dfrac{5}{2}$.`,
        },
        {
          type: "checkpoint",
          question: r`A curvatura de uma curva no ponto $P$ vale $\kappa=4$. O que isso significa geometricamente?`,
          options: [
            {
              label: r`Que naquele ponto a curva vira tão fechado quanto uma circunferência de raio $4$`,
              feedback: r`Quase o contrário! Uma circunferência de raio $R$ tem $\kappa=\frac{1}{R}$, então raio $4$ daria $\kappa=\frac{1}{4}$.`,
            },
            {
              label: r`Que naquele ponto o círculo osculador tem raio $\rho=\frac{1}{4}$`,
              correct: true,
              feedback: r`Exato! Como $\rho=\frac{1}{\kappa}$, quanto maior a curvatura, menor é o raio do círculo que encaixa na curva ($\rho=\frac{1}{4}$).`,
            },
            {
              label: r`Que a velocidade da partícula no ponto $P$ é $4$`,
              feedback: r`Não: a velocidade depende da parametrização (de quão rápido você percorre a curva), enquanto a curvatura $\kappa$ depende só do formato geométrico da curva.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a reta tangente a $r(t)=(t,t^2,t^3)$ em $t=1$.`,
        hint: r`Ponto $r(1)$, direção $r'(1)$.`,
        steps: [r`$(1,1,1)$ e $(1,2,3)$.`],
        answer: r`$(x,y,z)=(1,1,1)+s(1,2,3)$`,
      },
      {
        statement: r`Ache o plano normal a $r(t)=(t,t^2,t^3)$ em $t=1$.`,
        hint: r`O vetor normal do plano é $r'(1)$.`,
        steps: [r`$(x-1)+2(y-1)+3(z-1)=0$.`],
        answer: r`$x+2y+3z=6$`,
      },
      {
        statement: r`Ache $T$ para $r(t)=(2\cos t,2\sen t,0)$ em $t=0$.`,
        hint: r`$r'(0)=(0,2,0)$.`,
        steps: [r`$T=\frac{(0,2,0)}2$.`],
        answer: r`$T=(0,1,0)$`,
      },
    ],
    [
      {
        statement: r`Ache o plano normal à hélice $(\cos t,\sen t,t)$ em $t=\frac\pi2$.`,
        hint: r`Ponto $\left(0,1,\frac\pi2\right)$, normal $r'=(-1,0,1)$.`,
        steps: [r`$-(x-0)+0+\left(z-\frac\pi2\right)=0$.`],
        answer: r`$z-x=\dfrac\pi2$`,
      },
      {
        statement: r`Ache o plano osculador da hélice em $t=\pi$.`,
        hint: r`$r'=(0,-1,1)$ e $r''=(1,0,0)$.`,
        steps: [
          r`$P=(-1,0,\pi)$. $r'\times r''=((-1)\cdot0-1\cdot0,\ 1\cdot1-0\cdot0,\ 0\cdot0-(-1)\cdot1)=(0,1,1)$.`,
          r`$(y-0)+(z-\pi)=0$.`,
        ],
        answer: r`$y+z=\pi$`,
      },
      {
        statement: r`Ache $B$ e o plano osculador da parábola $r(t)=(t,t^2,0)$.`,
        hint: r`$r'\times r''=(1,2t,0)\times(0,2,0)$.`,
        steps: [r`$(0,0,2)$: $B=(0,0,1)$ e o plano osculador é $z=0$.`],
        answer: r`$B=(0,0,1)$; plano $z=0$`,
      },
    ],
    [
      {
        statement: r`Calcule a curvatura da hélice $(\cos t,\sen t,t)$.`,
        hint: r`$|r'\times r''|=\sqrt2$ e $|r'|=\sqrt2$ em todo ponto.`,
        steps: [r`$\kappa=\dfrac{\sqrt2}{(\sqrt2)^3}=\dfrac12$.`],
        answer: r`$\kappa=\dfrac12$ (constante)`,
      },
      {
        statement: r`Ache $T$, $N$ e $B$ de $r(t)=(t,t^2,t^3)$ em $t=0$.`,
        hint: r`$r'(0)=(1,0,0)$ e $r''(0)=(0,2,0)$.`,
        steps: [
          r`$T=(1,0,0)$. $r'\times r''=(0,0,2)$, $B=(0,0,1)$.`,
          r`$N=B\times T=(0,0,1)\times(1,0,0)=(0,1,0)$.`,
        ],
        answer: r`$T=(1,0,0)$, $N=(0,1,0)$, $B=(0,0,1)$`,
      },
      {
        statement: r`Mostre que a circunferência $r(t)=(R\cos t,R\sen t)$ tem curvatura $\frac1R$.`,
        hint: r`Veja a curva no espaço com $z=0$.`,
        steps: [
          r`$r'=R(-\sen t,\cos t,0)$, $r''=-R(\cos t,\sen t,0)$.`,
          r`$|r'\times r''|=R^2$ e $|r'|=R$: $\kappa=\dfrac{R^2}{R^3}=\dfrac1R$.`,
        ],
        answer: r`$\kappa=\dfrac1R$`,
      },
    ],
    [
      {
        statement: r`Em que ponto de $r(t)=(t,t^2,t^3)$ o plano normal é paralelo ao plano $x+4y+12z=0$?`,
        hint: r`Os vetores normais $(1,2t,3t^2)$ e $(1,4,12)$ precisam ser paralelos.`,
        steps: [r`$2t=4$ e $3t^2=12$ dão $t=2$.`],
        answer: r`$(2,4,8)$`,
      },
      {
        statement: r`Ache a curvatura de $y=x^2$ na origem e o raio do círculo osculador.`,
        hint: r`Parametrize como $(t,t^2,0)$.`,
        steps: [r`Em $t=0$: $r'=(1,0,0)$, $r''=(0,2,0)$, $|r'\times r''|=2$, $|r'|=1$: $\kappa=2$.`],
        answer: r`$\kappa=2$, raio $\frac12$`,
      },
      {
        statement: r`Mostre que o plano osculador de uma curva contida no plano $xy$ é o próprio plano $xy$.`,
        hint: r`Com $z=0$, $r'$ e $r''$ têm terceira coordenada $0$.`,
        steps: [r`O produto vetorial de dois vetores do plano $xy$ é paralelo a $(0,0,1)$: $B=\pm(0,0,1)$, e o plano osculador é $z=0$.`],
        answer: r`$B=\pm k$: o plano osculador é $z=0$`,
      },
    ],
  ],
  moreTopics: ["Triedro de Frenet", "Curvatura", "Plano osculador"],
};
