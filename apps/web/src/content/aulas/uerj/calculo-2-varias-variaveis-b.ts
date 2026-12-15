import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de funções de várias variáveis escritas para o Cálculo II da UERJ:
 * diferenciabilidade, reta tangente e reta normal.
 */

export const diferenciabilidade: Lesson = {
  slug: "diferenciabilidade",
  title: "Diferenciabilidade",
  summary:
    "O que é uma função de duas variáveis ser diferenciável, como testar e para que serve a diferencial.",
  goals: [
    "decidir se uma função é diferenciável",
    "entender por que ter derivadas parciais não basta",
    "usar a diferencial para estimar variações e erros",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição",
      blocks: [
        {
          type: "text",
          text: r`Em uma variável, ser derivável é ter reta tangente. Em duas, ser **diferenciável** é ter **plano tangente** que aproxima bem a função: o erro some mais rápido que a distância ao ponto.`,
        },
        {
          type: "formula",
          title: "Diferenciável em (a, b)",
          text: r`$$f(a+h,b+k)=f(a,b)+f_x(a,b)\,h+f_y(a,b)\,k+E(h,k)\quad\text{com}\quad\lim_{(h,k)\to(0,0)}\frac{E(h,k)}{\sqrt{h^2+k^2}}=0.$$`,
        },
        {
          type: "list",
          items: [
            r`**Critério prático:** se $f_x$ e $f_y$ existem e são **contínuas** perto do ponto, $f$ é diferenciável nele. Polinômios, exponenciais, senos e suas combinações passam direto.`,
            r`**Diferenciável implica contínua.** Então, se $f$ não é contínua, não é diferenciável.`,
          ],
        },
        {
          type: "warning",
          text: r`Ter as derivadas parciais **não basta**. $f=\dfrac{xy}{x^2+y^2}$ (com $f(0,0)=0$) tem $f_x(0,0)=f_y(0,0)=0$, porque $f$ vale $0$ nos dois eixos, mas nem contínua na origem ela é.`,
        },
      ],
    },
    {
      id: "diferencial",
      title: "A diferencial",
      blocks: [
        {
          type: "formula",
          title: "Diferencial total",
          text: r`$$dz=f_x\,dx+f_y\,dy\qquad \Delta z\approx dz\ \text{ para } dx,dy \text{ pequenos}$$`,
        },
        {
          type: "example",
          statement: r`Estime a variação de $z=x^2+y^2$ de $(3,4)$ para $(3{,}01;\ 3{,}98)$.`,
          steps: [
            r`$dz=2x\,dx+2y\,dy=2\cdot3\cdot0{,}01+2\cdot4\cdot(-0{,}02)$.`,
            r`$=0{,}06-0{,}16=-0{,}10$. A conta exata dá $-0{,}0995$.`,
          ],
          answer: r`$\Delta z\approx-0{,}1$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`$f(x,y)=x^2y+e^y$ é diferenciável em todo o plano?`,
        hint: r`Calcule as parciais e veja se são contínuas.`,
        steps: [r`$f_x=2xy$ e $f_y=x^2+e^y$ são contínuas em todo o plano.`],
        answer: r`Sim`,
      },
      {
        statement: r`Calcule a diferencial de $z=x^2y$.`,
        hint: r`$dz=z_x\,dx+z_y\,dy$.`,
        steps: [r`$z_x=2xy$ e $z_y=x^2$.`],
        answer: r`$dz=2xy\,dx+x^2\,dy$`,
      },
      {
        statement: r`Calcule a diferencial de $z=x\,e^y$.`,
        hint: r`Derive em $x$ e em $y$.`,
        steps: [r`$z_x=e^y$ e $z_y=x\,e^y$.`],
        answer: r`$dz=e^y\,dx+x\,e^y\,dy$`,
      },
    ],
    [
      {
        statement: r`Calcule $f_x(0,0)$ e $f_y(0,0)$ para $f(x,y)=\dfrac{xy}{x^2+y^2}$, $f(0,0)=0$. $f$ é diferenciável na origem?`,
        hint: r`Use a definição de derivada parcial: $f(h,0)=0$.`,
        steps: [
          r`$f_x(0,0)=\displaystyle\lim_{h\to0}\frac{f(h,0)-0}{h}=0$, e da mesma forma $f_y(0,0)=0$.`,
          r`Mas $f$ não é contínua na origem (pela reta $y=x$ tende a $\frac12$). Logo não é diferenciável.`,
        ],
        answer: r`$f_x(0,0)=f_y(0,0)=0$, e $f$ não é diferenciável na origem`,
      },
      {
        statement: r`$f(x,y)=\sqrt{x^2+y^2}$ é diferenciável na origem?`,
        hint: r`Tente calcular $f_x(0,0)$.`,
        steps: [r`$\dfrac{f(h,0)-f(0,0)}{h}=\dfrac{|h|}{h}$ vale $1$ ou $-1$: o limite não existe.`],
        answer: r`Não: nem $f_x(0,0)$ existe`,
      },
      {
        statement: r`O raio e a altura de um cilindro foram medidos como $3$ cm e $10$ cm, cada um com erro de até $0{,}1$ cm. Estime o erro máximo no volume.`,
        hint: r`$V=\pi r^2h$ e $dV=2\pi rh\,dr+\pi r^2\,dh$.`,
        steps: [
          r`$dV=2\pi\cdot3\cdot10\cdot0{,}1+\pi\cdot9\cdot0{,}1=6\pi+0{,}9\pi$.`,
          r`$=6{,}9\pi\approx21{,}7$.`,
        ],
        answer: r`Cerca de $21{,}7\ \text{cm}^3$`,
      },
    ],
    [
      {
        statement: r`Mostre pela definição que $f(x,y)=x^2+3xy$ é diferenciável em $(1,2)$.`,
        hint: r`Calcule $E(h,k)=f(1+h,2+k)-f(1,2)-f_x h-f_y k$.`,
        steps: [
          r`$f(1,2)=7$, $f_x=2x+3y=8$ e $f_y=3x=3$ no ponto.`,
          r`$E=(1+h)^2+3(1+h)(2+k)-7-8h-3k=h^2+3hk$.`,
          r`$|h^2+3hk|\le h^2+3|h||k|\le\frac52(h^2+k^2)$, então $\dfrac{|E|}{\sqrt{h^2+k^2}}\le\frac52\sqrt{h^2+k^2}\to0$.`,
        ],
        answer: r`$E/\sqrt{h^2+k^2}\to0$: diferenciável`,
      },
      {
        statement: r`Use a diferencial para estimar $(2{,}02)^2\cdot(0{,}97)^3$.`,
        hint: r`$f(x,y)=x^2y^3$ perto de $(2,1)$.`,
        steps: [
          r`$f(2,1)=4$, $f_x=2xy^3=4$, $f_y=3x^2y^2=12$.`,
          r`$df=4\cdot0{,}02+12\cdot(-0{,}03)=0{,}08-0{,}36=-0{,}28$.`,
          r`Estimativa: $4-0{,}28=3{,}72$ (o valor exato é cerca de $3{,}724$).`,
        ],
        answer: r`$\approx3{,}72$`,
      },
      {
        statement: r`Um retângulo tem lados $x=10$ e $y=5$, medidos com erro de $0{,}1$ cada. Estime o erro absoluto e o erro relativo da área.`,
        hint: r`$A=xy$, $dA=y\,dx+x\,dy$.`,
        steps: [
          r`$dA=5\cdot0{,}1+10\cdot0{,}1=1{,}5$.`,
          r`Relativo: $\dfrac{1{,}5}{50}=3\%$.`,
        ],
        answer: r`$1{,}5$ unidades de área, cerca de $3\%$`,
      },
    ],
    [
      {
        statement: r`$f(x,y)=\sqrt[3]{xy}$ é diferenciável na origem?`,
        hint: r`As parciais na origem são $0$. Teste o erro pela reta $h=k$.`,
        steps: [
          r`$f(h,0)=0$ e $f(0,k)=0$, então $f_x(0,0)=f_y(0,0)=0$.`,
          r`Então $E(h,k)=f(h,k)=\sqrt[3]{hk}$. Com $h=k$: $\dfrac{h^{2/3}}{\sqrt2\,|h|}=\dfrac{1}{\sqrt2\,|h|^{1/3}}\to\infty$.`,
        ],
        answer: r`Não, apesar de ser contínua e ter as parciais`,
      },
      {
        statement: r`$f(x,y)=(x^2+y^2)\sen\!\left(\dfrac1{\sqrt{x^2+y^2}}\right)$ fora da origem e $f(0,0)=0$. Mostre que $f$ é diferenciável na origem.`,
        hint: r`$|f|\le x^2+y^2$.`,
        steps: [
          r`$\dfrac{|f(h,0)|}{|h|}\le|h|\to0$: $f_x(0,0)=0$, e da mesma forma $f_y(0,0)=0$.`,
          r`$E(h,k)=f(h,k)$ e $\dfrac{|E|}{\sqrt{h^2+k^2}}\le\sqrt{h^2+k^2}\to0$.`,
        ],
        answer: r`Diferenciável, com plano tangente $z=0$`,
        takeaway: r`Esta $f$ é diferenciável na origem mesmo com $f_x$ não contínua lá: o critério das parciais contínuas é suficiente, não necessário.`,
      },
      {
        statement: r`Mostre que diferenciável implica contínua.`,
        hint: r`Faça $(h,k)\to(0,0)$ na definição.`,
        steps: [
          r`$f(a+h,b+k)-f(a,b)=f_x h+f_y k+E(h,k)$.`,
          r`$f_x h+f_y k\to0$, e $E=\dfrac{E}{\sqrt{h^2+k^2}}\cdot\sqrt{h^2+k^2}\to0\cdot0=0$.`,
          r`Logo $f(a+h,b+k)\to f(a,b)$.`,
        ],
        answer: r`$\lim f(a+h,b+k)=f(a,b)$`,
      },
    ],
  ],
  moreTopics: ["Diferenciabilidade", "Diferencial total", "Derivadas parciais"],
};

export const retaTangenteVariasVariaveis: Lesson = {
  slug: "reta-tangente-varias-variaveis",
  title: "Reta Tangente",
  summary:
    "Reta tangente a curvas de nível no plano, a curvas dadas por parametrização e à interseção de duas superfícies.",
  goals: [
    "achar a reta tangente a uma curva de nível usando o gradiente",
    "achar a reta tangente a uma curva parametrizada",
    "achar a reta tangente à interseção de duas superfícies",
  ],
  sections: [
    {
      id: "nivel",
      title: "Curvas de nível: o gradiente é perpendicular",
      blocks: [
        {
          type: "text",
          text: r`Em cada ponto de uma curva de nível $f(x,y)=c$, o gradiente $\nabla f$ é **perpendicular** à curva. Então ele é o vetor normal da reta tangente.`,
        },
        {
          type: "formula",
          title: "Reta tangente à curva f(x, y) = c em (a, b)",
          text: r`$$f_x(a,b)\,(x-a)+f_y(a,b)\,(y-b)=0$$`,
        },
        {
          type: "example",
          statement: r`Ache a reta tangente à circunferência $x^2+y^2=25$ em $(3,4)$.`,
          steps: [
            r`$\nabla f=(2x,2y)=(6,8)$ no ponto.`,
            r`$6(x-3)+8(y-4)=0$, ou seja, $3x+4y=25$.`,
          ],
          answer: r`$3x+4y=25$`,
        },
        {
          type: "plot",
          plot: {
            alt: "Metade de cima da circunferência de raio 5 e a reta tangente no ponto (3, 4).",
            caption: r`A reta $3x+4y=25$ toca a circunferência só em $(3,4)$.`,
            x: [-6, 8],
            y: [-1, 8],
            curves: [
              { f: (x) => (Math.abs(x) <= 5 ? Math.sqrt(25 - x * x) : NaN), label: "x² + y² = 25", color: 1 },
              { f: (x) => (25 - 3 * x) / 4, label: "3x + 4y = 25", color: 2, dashed: true },
            ],
            points: [{ x: 3, y: 4, label: "(3, 4)" }],
          },
        },
      ],
    },
    {
      id: "espaco",
      title: "Curvas no espaço",
      blocks: [
        {
          type: "formula",
          title: "Curva parametrizada r(t)",
          text: r`$$\text{ponto } r(t_0),\qquad \text{direção } r'(t_0):\qquad (x,y,z)=r(t_0)+s\,r'(t_0)$$`,
        },
        {
          type: "formula",
          title: "Interseção de F = 0 e G = 0",
          text: r`A curva está nas duas superfícies, então a tangente é perpendicular aos **dois** gradientes: $$\text{direção}=\nabla F(P)\times\nabla G(P)$$`,
        },
        {
          type: "example",
          statement: r`Ache a reta tangente à interseção da esfera $x^2+y^2+z^2=6$ com o plano $x+y+z=4$ em $P=(1,1,2)$.`,
          steps: [
            r`$\nabla F=(2x,2y,2z)=(2,2,4)$ e $\nabla G=(1,1,1)$.`,
            r`$(2,2,4)\times(1,1,1)=(2\cdot1-4\cdot1,\ 4\cdot1-2\cdot1,\ 2\cdot1-2\cdot1)=(-2,2,0)$.`,
            r`Direção $(-1,1,0)$ (pode dividir por $2$).`,
          ],
          answer: r`$(x,y,z)=(1,1,2)+t(-1,1,0)$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a reta tangente à hipérbole $xy=6$ em $(2,3)$.`,
        hint: r`$\nabla(xy)=(y,x)$.`,
        steps: [r`$\nabla f=(3,2)$: $3(x-2)+2(y-3)=0$.`],
        answer: r`$3x+2y=12$`,
      },
      {
        statement: r`Ache a reta tangente à elipse $\dfrac{x^2}4+y^2=2$ em $(2,1)$.`,
        hint: r`$\nabla f=\left(\frac x2,2y\right)$.`,
        steps: [r`$\nabla f=(1,2)$: $(x-2)+2(y-1)=0$.`],
        answer: r`$x+2y=4$`,
      },
      {
        statement: r`Ache a reta tangente à curva $r(t)=(t,t^2,t^3)$ em $t=1$.`,
        hint: r`$r'(t)=(1,2t,3t^2)$.`,
        steps: [r`Ponto $(1,1,1)$ e direção $r'(1)=(1,2,3)$.`],
        answer: r`$(x,y,z)=(1,1,1)+s(1,2,3)$`,
      },
    ],
    [
      {
        statement: r`Ache a reta tangente à curva de nível de $f(x,y)=x^2-y^2$ que passa por $(3,2)$.`,
        hint: r`O nível é $f(3,2)=5$.`,
        steps: [r`$\nabla f=(2x,-2y)=(6,-4)$: $6(x-3)-4(y-2)=0$.`],
        answer: r`$3x-2y=5$`,
      },
      {
        statement: r`Ache a reta tangente à hélice $r(t)=(\cos t,\sen t,t)$ em $t=\dfrac\pi2$.`,
        hint: r`$r'(t)=(-\sen t,\cos t,1)$.`,
        steps: [r`Ponto $\left(0,1,\frac\pi2\right)$, direção $r'\!\left(\frac\pi2\right)=(-1,0,1)$.`],
        answer: r`$(x,y,z)=\left(0,1,\frac\pi2\right)+s(-1,0,1)$`,
      },
      {
        statement: r`Ache a reta tangente a $y=e^x$ em $(0,1)$ vendo a curva como nível de $F(x,y)=y-e^x$.`,
        hint: r`$\nabla F=(-e^x,1)$.`,
        steps: [r`$\nabla F(0,1)=(-1,1)$: $-(x-0)+(y-1)=0$.`],
        answer: r`$y=x+1$`,
      },
    ],
    [
      {
        statement: r`Ache a reta tangente à interseção do cilindro $x^2+y^2=5$ com o plano $z=x+y$ em $(1,2,3)$.`,
        hint: r`$F=x^2+y^2$ e $G=x+y-z$.`,
        steps: [
          r`$\nabla F=(2,4,0)$ e $\nabla G=(1,1,-1)$.`,
          r`$(2,4,0)\times(1,1,-1)=(4\cdot(-1)-0,\ 0-2\cdot(-1),\ 2-4)=(-4,2,-2)$.`,
          r`Direção $(-2,1,-1)$.`,
        ],
        answer: r`$(x,y,z)=(1,2,3)+t(-2,1,-1)$`,
      },
      {
        statement: r`Em que pontos da elipse $x^2+2y^2=6$ a reta tangente é paralela a $x+y=0$? Dê as retas.`,
        hint: r`A tangente é paralela a $x+y=0$ quando $\nabla f$ é paralelo a $(1,1)$.`,
        steps: [
          r`$\nabla f=(2x,4y)\parallel(1,1)$ dá $2x=4y$, ou seja, $x=2y$.`,
          r`$4y^2+2y^2=6$: $y=\pm1$, $x=\pm2$.`,
          r`Em $(2,1)$: $4(x-2)+4(y-1)=0$, $x+y=3$. Em $(-2,-1)$: $x+y=-3$.`,
        ],
        answer: r`Em $(2,1)$, $x+y=3$; em $(-2,-1)$, $x+y=-3$`,
      },
      {
        statement: r`Ache o ângulo entre as curvas $x^2+y^2=2$ e $y=x^2$ no ponto $(1,1)$.`,
        hint: r`O ângulo entre as curvas é o ângulo entre as tangentes.`,
        steps: [
          r`Circunferência: normal $(2,2)$, tangente na direção $(1,-1)$. Parábola: tangente na direção $(1,2)$.`,
          r`$\cos\theta=\dfrac{|1\cdot1+(-1)\cdot2|}{\sqrt2\sqrt5}=\dfrac1{\sqrt{10}}$.`,
        ],
        answer: r`$\theta=\arccos\dfrac1{\sqrt{10}}\approx71{,}6^\circ$`,
      },
    ],
    [
      {
        statement: r`Mostre que o gradiente é perpendicular às curvas de nível.`,
        hint: r`Parametrize a curva de nível por $r(t)$ e derive $f(r(t))=c$.`,
        steps: [
          r`Se $r(t)$ percorre $f(x,y)=c$, então $f(r(t))=c$ para todo $t$.`,
          r`Pela regra da cadeia, $\nabla f(r(t))\cdot r'(t)=0$: o gradiente é perpendicular à tangente $r'(t)$.`,
        ],
        answer: r`$\nabla f\cdot r'=0$`,
      },
      {
        statement: r`Ache a reta tangente à curva $r(t)=\left(e^t,\ e^{-t},\ \sqrt2\,t\right)$ em $t=0$ e o ponto em que ela corta o plano $z=\sqrt2$.`,
        hint: r`$r'(t)=\left(e^t,-e^{-t},\sqrt2\right)$.`,
        steps: [
          r`Ponto $(1,1,0)$ e direção $(1,-1,\sqrt2)$: $(1+s,\ 1-s,\ \sqrt2\,s)$.`,
          r`$z=\sqrt2$ quando $s=1$: ponto $(2,0,\sqrt2)$.`,
        ],
        answer: r`$(x,y,z)=(1,1,0)+s(1,-1,\sqrt2)$; corta em $(2,0,\sqrt2)$`,
      },
      {
        statement: r`Ache a reta tangente à interseção dos cilindros $x^2+y^2=2$ e $x^2+z^2=2$ no ponto $(1,1,1)$.`,
        hint: r`$\nabla F=(2x,2y,0)$, $\nabla G=(2x,0,2z)$.`,
        steps: [
          r`$\nabla F=(2,2,0)$ e $\nabla G=(2,0,2)$.`,
          r`$(2,2,0)\times(2,0,2)=(2\cdot2-0,\ 0-2\cdot2,\ 0-2\cdot2)=(4,-4,-4)$.`,
          r`Direção $(1,-1,-1)$.`,
        ],
        answer: r`$(x,y,z)=(1,1,1)+t(1,-1,-1)$`,
      },
    ],
  ],
  moreTopics: ["Vetor gradiente", "Curvas de nível", "Reta tangente"],
};

export const retaNormal: Lesson = {
  slug: "reta-normal",
  title: "Reta Normal",
  summary:
    "A reta perpendicular a uma superfície (ou a uma curva de nível) num ponto, na direção do gradiente.",
  goals: [
    "achar a reta normal a superfícies dadas por F(x, y, z) = 0 ou z = f(x, y)",
    "achar pontos com normal numa direção dada",
    "comparar superfícies que se tocam",
  ],
  sections: [
    {
      id: "superficie",
      title: "Reta normal a uma superfície",
      blocks: [
        {
          type: "text",
          text: r`Numa superfície de nível $F(x,y,z)=c$, o gradiente $\nabla F(P)$ é perpendicular à superfície em $P$. A **reta normal** passa por $P$ nessa direção, e o **plano tangente** é o plano que tem $\nabla F(P)$ como vetor normal.`,
        },
        {
          type: "formula",
          title: "Reta normal em P = (a, b, c)",
          text: r`$$(x,y,z)=(a,b,c)+t\,\nabla F(a,b,c)$$ Para um gráfico $z=f(x,y)$, use $F=f(x,y)-z$: a direção é $\big(f_x,\ f_y,\ -1\big)$.`,
        },
        {
          type: "example",
          statement: r`Ache a reta normal ao paraboloide $z=x^2+y^2$ em $(1,1,2)$.`,
          steps: [
            r`$F=x^2+y^2-z$, $\nabla F=(2x,2y,-1)=(2,2,-1)$.`,
          ],
          answer: r`$(x,y,z)=(1,1,2)+t(2,2,-1)$`,
        },
        {
          type: "text",
          text: r`No plano é igual: a reta normal à curva $f(x,y)=c$ em $(a,b)$ é $(a,b)+t\,\nabla f(a,b)$.`,
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Usos da reta normal",
      blocks: [
        {
          type: "list",
          items: [
            r`**Onde a normal aponta numa direção:** resolva $\nabla F=\lambda\,\vec v$ junto com a equação da superfície.`,
            r`**Superfícies que se tocam:** num ponto comum, se os gradientes são paralelos, as superfícies têm o mesmo plano tangente.`,
            r`**Ângulo entre superfícies:** é o ângulo entre os gradientes no ponto comum.`,
          ],
        },
        {
          type: "warning",
          text: r`Qualquer múltiplo do gradiente serve como direção: $(2,4,4)$ e $(1,2,2)$ dão a mesma reta. Simplificar ajuda nas contas.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a reta normal à esfera $x^2+y^2+z^2=9$ em $(1,2,2)$.`,
        hint: r`$\nabla F=(2x,2y,2z)$.`,
        steps: [r`$\nabla F=(2,4,4)$, direção $(1,2,2)$.`],
        answer: r`$(x,y,z)=(1,2,2)+t(1,2,2)$ (passa pela origem)`,
      },
      {
        statement: r`Ache a reta normal à circunferência $x^2+y^2=25$ em $(3,4)$.`,
        hint: r`Direção $\nabla f=(6,8)$.`,
        steps: [r`$(3,4)+t(3,4)$: é a reta $y=\frac43x$, pelo centro.`],
        answer: r`$y=\dfrac43x$`,
      },
      {
        statement: r`Ache a reta normal ao plano $2x-y+3z=7$ em $(1,1,2)$.`,
        hint: r`O gradiente de um plano é o vetor dos coeficientes.`,
        steps: [r`O ponto está no plano ($2-1+6=7$) e $\nabla F=(2,-1,3)$.`],
        answer: r`$(x,y,z)=(1,1,2)+t(2,-1,3)$`,
      },
    ],
    [
      {
        statement: r`Ache a reta normal à superfície $xyz=6$ em $(1,2,3)$.`,
        hint: r`$\nabla F=(yz,xz,xy)$.`,
        steps: [r`$\nabla F=(6,3,2)$.`],
        answer: r`$(x,y,z)=(1,2,3)+t(6,3,2)$`,
      },
      {
        statement: r`Ache a reta normal à superfície $z=xy$ em $(2,3,6)$.`,
        hint: r`Direção $(f_x,f_y,-1)$.`,
        steps: [r`$f_x=y=3$ e $f_y=x=2$: direção $(3,2,-1)$.`],
        answer: r`$(x,y,z)=(2,3,6)+t(3,2,-1)$`,
      },
      {
        statement: r`Ache a reta normal ao cone $z^2=x^2+y^2$ em $(3,4,5)$.`,
        hint: r`$F=x^2+y^2-z^2$.`,
        steps: [r`$\nabla F=(6,8,-10)$, direção $(3,4,-5)$.`],
        answer: r`$(x,y,z)=(3,4,5)+t(3,4,-5)$`,
      },
    ],
    [
      {
        statement: r`Em que ponto a reta normal ao paraboloide $z=x^2+y^2$ em $(1,1,2)$ corta o plano $xy$?`,
        hint: r`A reta é $(1+2t,\ 1+2t,\ 2-t)$.`,
        steps: [r`$z=0$ quando $t=2$: ponto $(5,5,0)$.`],
        answer: r`$(5,5,0)$`,
      },
      {
        statement: r`Em que pontos do elipsoide $x^2+2y^2+3z^2=6$ a reta normal é paralela a $(1,1,1)$?`,
        hint: r`$\nabla F=(2x,4y,6z)=\lambda(1,1,1)$.`,
        steps: [
          r`$x=\frac\lambda2$, $y=\frac\lambda4$, $z=\frac\lambda6$.`,
          r`Na equação: $\lambda^2\left(\frac14+\frac18+\frac1{12}\right)=\frac{11\lambda^2}{24}=6$, então $\lambda=\pm\frac{12}{\sqrt{11}}$.`,
          r`Pontos $\pm\left(\frac6{\sqrt{11}},\frac3{\sqrt{11}},\frac2{\sqrt{11}}\right)$.`,
        ],
        answer: r`$\pm\dfrac{1}{\sqrt{11}}(6,3,2)$`,
      },
      {
        statement: r`Mostre que toda reta normal a uma esfera centrada na origem passa pela origem.`,
        hint: r`O gradiente em $P$ é $2P$.`,
        steps: [
          r`Em $P=(a,b,c)$, $\nabla F=(2a,2b,2c)$.`,
          r`A reta $P+t(2a,2b,2c)$ passa pela origem em $t=-\frac12$.`,
        ],
        answer: r`As normais são raios da esfera`,
      },
    ],
    [
      {
        statement: r`Mostre que a esfera $x^2+y^2+z^2=3$ e a superfície $xyz=1$ se tocam em $(1,1,1)$ (têm o mesmo plano tangente).`,
        hint: r`Compare os gradientes.`,
        steps: [
          r`O ponto está nas duas. $\nabla F=(2,2,2)$ e $\nabla G=(yz,xz,xy)=(1,1,1)$: paralelos.`,
          r`O plano tangente comum é $x+y+z=3$.`,
        ],
        answer: r`Mesmo plano tangente $x+y+z=3$`,
      },
      {
        statement: r`Ache o ângulo entre os paraboloides $z=x^2+y^2$ e $z=2-x^2-y^2$ no ponto $(1,0,1)$.`,
        hint: r`Ângulo entre os gradientes de $x^2+y^2-z$ e $x^2+y^2+z-2$.`,
        steps: [
          r`$\nabla F_1=(2,0,-1)$ e $\nabla F_2=(2,0,1)$.`,
          r`$\cos\theta=\dfrac{4-1}{\sqrt5\sqrt5}=\dfrac35$.`,
        ],
        answer: r`$\theta=\arccos\dfrac35\approx53{,}1^\circ$`,
      },
      {
        statement: r`Em que ponto do paraboloide $z=x^2+y^2$ a reta normal é paralela à reta $(x,y,z)=t(2,4,-1)$?`,
        hint: r`A normal é $(2x,2y,-1)$; compare com $(2,4,-1)$.`,
        steps: [
          r`$(2x,2y,-1)=\lambda(2,4,-1)$ dá $\lambda=1$, $x=1$, $y=2$.`,
          r`$z=1+4=5$.`,
        ],
        answer: r`$(1,2,5)$`,
      },
    ],
  ],
  moreTopics: ["Vetor gradiente", "Plano tangente", "Reta normal"],
};
