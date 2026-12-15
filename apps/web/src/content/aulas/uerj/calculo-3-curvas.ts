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
          text: r`Uma **curva parametrizada** é uma função $r(t)=(x(t),y(t))$ no plano, ou $r(t)=(x(t),y(t),z(t))$ no espaço: para cada instante $t$, um ponto. Pense numa partícula se movendo: a curva é o rastro, e $t$ diz **quando** ela passa em cada ponto. Diferente de um gráfico $y=f(x)$, uma curva pode voltar, dar voltas e passar duas vezes pelo mesmo lugar.`,
        },
        {
          type: "list",
          items: [
            r`**Reta:** $r(t)=P+t\,\vec v$, pelo ponto $P$ na direção $\vec v$.`,
            r`**Circunferência:** $r(t)=(R\cos t,R\sin t)$, $t\in[0,2\pi]$, no sentido anti-horário.`,
            r`**Elipse:** $r(t)=(a\cos t,b\sin t)$.`,
            r`**Hélice:** $r(t)=(\cos t,\sin t,t)$: gira em volta do eixo $z$ subindo.`,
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
      ],
    },
    {
      id: "classificacao",
      title: "Eliminar o parâmetro e classificar",
      blocks: [
        {
          type: "text",
          text: r`Para reconhecer a curva, **elimine $t$**: isole $t$ numa coordenada e substitua na outra, ou use uma identidade como $\cos^2t+\sin^2t=1$.`,
        },
        {
          type: "list",
          items: [
            r`**Fechada:** começa e termina no mesmo ponto, $r(a)=r(b)$.`,
            r`**Simples:** não passa duas vezes pelo mesmo ponto (fora as pontas, numa fechada).`,
            r`**Regular:** $r'(t)\ne\vec0$ em todo $t$. Onde $r'=\vec0$ pode aparecer um bico.`,
          ],
        },
        {
          type: "warning",
          text: r`A mesma curva tem muitas parametrizações: $(\cos t,\sin t)$ e $(\cos2t,\sin2t)$ desenham a mesma circunferência, a segunda com o dobro da velocidade.`,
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
          type: "formula",
          title: "Derivada de uma curva paramétrica",
          text: r`$$\frac{dy}{dx}=\frac{y'(t)}{x'(t)}\quad(x'(t)\ne0)\qquad \frac{d^2y}{dx^2}=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{x'(t)}$$ Tangente **horizontal** onde $y'=0$ (e $x'\ne0$); **vertical** onde $x'=0$ (e $y'\ne0$).`,
        },
        {
          type: "example",
          statement: r`Ache a reta tangente a $x=t^2-1$, $y=t^3$ em $t=1$.`,
          steps: [
            r`Ponto: $(0,1)$. Inclinação: $\dfrac{3t^2}{2t}=\dfrac32$ em $t=1$.`,
          ],
          answer: r`$y=1+\dfrac32x$`,
        },
      ],
    },
    {
      id: "comprimento-e-area",
      title: "Comprimento e área",
      blocks: [
        {
          type: "formula",
          title: "Comprimento de arco",
          text: r`$$L=\int_a^b|r'(t)|\,dt=\int_a^b\sqrt{x'(t)^2+y'(t)^2\,(+\,z'(t)^2)}\,dt$$ É a velocidade escalar integrada no tempo: a distância percorrida.`,
        },
        {
          type: "formula",
          title: "Área sob uma curva paramétrica",
          text: r`$$A=\int y\,dx=\int_a^b y(t)\,x'(t)\,dt$$ (com $y\ge0$ e $x$ crescendo de $t=a$ a $t=b$). Para uma curva fechada simples no sentido anti-horário, $A=\int_a^b x(t)\,y'(t)\,dt$.`,
        },
        {
          type: "example",
          statement: r`Ache a área sob um arco da cicloide $x=t-\sen t$, $y=1-\cos t$, $t\in[0,2\pi]$.`,
          steps: [
            r`$A=\displaystyle\int_0^{2\pi}(1-\cos t)(1-\cos t)\,dt=\int_0^{2\pi}(1-2\cos t+\cos^2t)\,dt$.`,
            r`$=2\pi-0+\pi=3\pi$.`,
          ],
          answer: r`$3\pi$ (três vezes a área do círculo que rola)`,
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
          type: "formula",
          title: "Derivada de r(t)",
          text: r`$$r'(t)=\big(x'(t),\,y'(t),\,z'(t)\big)$$ $r'(t)$ é tangente à curva e aponta no sentido do movimento. Se $r$ é a posição: **velocidade** $v=r'$, **rapidez** $|v|$, **aceleração** $a=r''$. O **vetor tangente unitário** é $T=\dfrac{r'}{|r'|}$.`,
        },
        {
          type: "formula",
          title: "Regras do produto",
          text: r`$$(f\,u)'=f'u+f\,u'\qquad (u\cdot v)'=u'\cdot v+u\cdot v'\qquad (u\times v)'=u'\times v+u\times v'$$ No produto vetorial a **ordem** importa.`,
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Aplicações",
      blocks: [
        {
          type: "formula",
          title: "Comprimento constante",
          text: r`Se $|r(t)|$ é constante, então $r\cdot r'=0$: o vetor e sua derivada são perpendiculares. (Derive $r\cdot r=c$.) É o que acontece no movimento circular.`,
        },
        {
          type: "example",
          statement: r`Um projétil sai da origem a $20$ m/s com ângulo de $30^\circ$. Com $g=10$ m/s², quanto tempo fica no ar e quão longe cai?`,
          steps: [
            r`$r(t)=\left(20\cos30^\circ\,t,\ 20\sen30^\circ\,t-5t^2\right)=\left(10\sqrt3\,t,\ 10t-5t^2\right)$.`,
            r`Cai quando $10t-5t^2=0$: $t=2$ s.`,
            r`Alcance: $10\sqrt3\cdot2=20\sqrt3\approx34{,}6$ m.`,
          ],
          answer: r`$2$ s no ar e $20\sqrt3\approx34{,}6$ m de alcance`,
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
          type: "formula",
          title: "Integral de r(t)",
          text: r`$$\int r(t)\,dt=\left(\int x\,dt,\ \int y\,dt,\ \int z\,dt\right)+\vec C\qquad \int_a^b r'(t)\,dt=r(b)-r(a)$$ A constante agora é um **vetor**: uma constante por componente.`,
        },
        {
          type: "example",
          statement: r`Uma partícula tem $a(t)=(0,0,-10)$, $v(0)=(1,2,3)$ e $r(0)=(0,0,0)$. Ache $r(t)$.`,
          steps: [
            r`$v(t)=(0,0,-10t)+\vec C_1$, e $v(0)=(1,2,3)$ dá $v=(1,2,3-10t)$.`,
            r`$r(t)=(t,2t,3t-5t^2)+\vec C_2$, e $r(0)=\vec0$ dá $\vec C_2=\vec0$.`,
          ],
          answer: r`$r(t)=(t,\ 2t,\ 3t-5t^2)$`,
        },
      ],
    },
    {
      id: "deslocamento",
      title: "Deslocamento e distância",
      blocks: [
        {
          type: "formula",
          title: "Duas coisas diferentes",
          text: r`$$\text{deslocamento}=\int_a^b v\,dt=r(b)-r(a)\qquad \text{distância percorrida}=\int_a^b|v|\,dt$$ Numa volta completa numa circunferência, o deslocamento é $\vec0$ e a distância é o perímetro.`,
        },
        {
          type: "warning",
          text: r`Ache cada constante **na hora**: primeiro $\vec C_1$ com $v(0)$, depois $\vec C_2$ com $r(0)$.`,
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
          type: "formula",
          title: "Três vetores unitários perpendiculares",
          text: r`$$T=\frac{r'}{|r'|}\qquad B=\frac{r'\times r''}{|r'\times r''|}\qquad N=B\times T$$ $T$ aponta para onde a curva vai; $N$, para onde ela está virando; $B$ é perpendicular aos dois.`,
        },
        {
          type: "list",
          items: [
            r`**Reta tangente:** por $P$ na direção $T$.`,
            r`**Plano normal:** passa por $P$ e é perpendicular a $T$ (tem $T$, ou $r'$, como vetor normal).`,
            r`**Plano osculador:** contém $T$ e $N$; seu vetor normal é $B$ (ou $r'\times r''$). É o plano em que a curva "está" naquele ponto.`,
            r`**Plano retificante:** contém $T$ e $B$; vetor normal $N$.`,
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
          statement: r`Para a hélice $r(t)=(\cos t,\sen t,t)$ em $t=0$, ache $T$, $N$, $B$, o plano normal e o osculador.`,
          steps: [
            r`$P=(1,0,0)$, $r'=(0,1,1)$, $r''=(-1,0,0)$. $T=\frac{(0,1,1)}{\sqrt2}$.`,
            r`$r'\times r''=(1\cdot0-1\cdot0,\ 1\cdot(-1)-0\cdot0,\ 0\cdot0-1\cdot(-1))=(0,-1,1)$: $B=\frac{(0,-1,1)}{\sqrt2}$.`,
            r`$N=B\times T=(-1,0,0)$: aponta para o eixo da hélice.`,
            r`Plano normal ($r'$ como normal): $y+z=0$. Plano osculador ($B$ como normal): $-y+z=0$.`,
          ],
          answer: r`Plano normal $y+z=0$ e plano osculador $z=y$`,
        },
        {
          type: "formula",
          title: "Curvatura",
          text: r`$$\kappa=\frac{|r'\times r''|}{|r'|^3}$$ Mede quão rápido a direção muda. A circunferência de raio $R$ tem $\kappa=\frac1R$; o **raio de curvatura** é $\frac1\kappa$.`,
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
