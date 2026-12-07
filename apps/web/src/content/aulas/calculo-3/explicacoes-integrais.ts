import type { LessonSection } from "../types";

/**
 * Seções que abrem as aulas de integrais duplas e triplas do Cálculo 3 da
 * UFRJ: a ideia antes das contas.
 */
const r = String.raw;

export const ideiaDupla: LessonSection = {
  id: "ideia-dupla",
  title: "De onde vem a integral dupla",
  blocks: [
    {
      type: "text",
      text: r`No Cálculo 1, $\int_a^bf(x)\,dx$ soma retângulos finos para achar a área debaixo de uma curva. A integral dupla faz o mesmo um andar acima: divide a região $R$ do plano em retangulinhos de área $\Delta A$, levanta em cada um uma caixa de altura $f(x,y)$ e soma os volumes.`,
    },
    {
      type: "formula",
      title: "Integral dupla como limite de somas",
      text: r`$$\iint_Rf(x,y)\,dA=\lim\sum f(x_i,y_j)\,\Delta A$$`,
    },
    {
      type: "list",
      items: [
        r`Se $f\ge0$, o resultado é o **volume** do sólido entre a região $R$ e o gráfico de $f$.`,
        r`Com $f=1$, o resultado é a **área** de $R$.`,
        r`A integral é linear: $\iint(af+bg)=a\iint f+b\iint g$.`,
        r`Em retângulos, se $f(x,y)=g(x)h(y)$, ela se separa: $\iint_Rg(x)h(y)\,dA=\left(\int_a^bg\,dx\right)\left(\int_c^dh\,dy\right)$.`,
      ],
    },
    {
      type: "example",
      statement: r`Calcule $\displaystyle\iint_Rxe^y\,dA$ em $R=[0,2]\times[0,1]$.`,
      steps: [
        r`A função é um produto $x\cdot e^y$ e $R$ é um retângulo: dá para separar.`,
        r`$\displaystyle\int_0^2x\,dx=2$ e $\displaystyle\int_0^1e^y\,dy=e-1$.`,
      ],
      answer: r`$2(e-1)$`,
    },
  ],
};

export const tiposDeRegiao: LessonSection = {
  id: "tipos-de-regiao",
  title: "Regiões do tipo I e do tipo II",
  blocks: [
    {
      type: "text",
      text: r`Fora dos retângulos, o segredo é descrever a região com desigualdades. Há dois jeitos, e escolher bem facilita a conta.`,
    },
    {
      type: "formula",
      title: "Tipo I (fatias verticais)",
      text: r`$$a\le x\le b,\quad g_1(x)\le y\le g_2(x)\quad\Rightarrow\quad\int_a^b\!\!\int_{g_1(x)}^{g_2(x)}f\,dy\,dx$$`,
    },
    {
      type: "formula",
      title: "Tipo II (fatias horizontais)",
      text: r`$$c\le y\le d,\quad h_1(y)\le x\le h_2(y)\quad\Rightarrow\quad\int_c^d\!\!\int_{h_1(y)}^{h_2(y)}f\,dx\,dy$$`,
    },
    {
      type: "list",
      items: [
        r`**1.** Desenhe a região e marque onde as curvas se cruzam.`,
        r`**2.** Tipo I: passe uma reta vertical; ela entra pela curva de baixo e sai pela de cima. Essas são os limites de $y$.`,
        r`**3.** Os limites de fora são **números**: os extremos de $x$ (ou de $y$) na região inteira.`,
        r`**4.** Para trocar a ordem, redesenhe a mesma região com fatias na outra direção. Os limites mudam; a região não.`,
      ],
    },
    {
      type: "warning",
      text: r`Os limites de dentro podem depender da variável de fora; os de fora nunca dependem de nada.`,
    },
  ],
};

export const ideiaTripla: LessonSection = {
  id: "ideia-tripla",
  title: "De onde vem a integral tripla",
  blocks: [
    {
      type: "text",
      text: r`A integral tripla soma $f(x,y,z)$ em cada cubinho de volume $\Delta V$ de um sólido $E$. Com $f=1$ dá o **volume** de $E$; com $f$ igual a uma densidade, dá a **massa**.`,
    },
    {
      type: "list",
      items: [
        r`**1.** Ache a "sombra" de $E$ no plano $xy$: a região $D$ onde o sólido está por cima.`,
        r`**2.** Para cada $(x,y)$ em $D$, o $z$ vai da superfície de baixo até a de cima: esses são os limites de dentro.`,
        r`**3.** Integre em $D$ como uma integral dupla comum (tipo I, tipo II ou polares).`,
      ],
    },
    {
      type: "formula",
      title: "Sólido entre duas superfícies",
      text: r`$$\iiint_Ef\,dV=\iint_D\left(\int_{u_1(x,y)}^{u_2(x,y)}f\,dz\right)dA$$`,
    },
    {
      type: "example",
      statement: r`Ache o volume do sólido entre $z=0$ e o plano $z=4-x-y$, acima do quadrado $[0,1]\times[0,1]$.`,
      steps: [
        r`Sombra: o quadrado. Para cada $(x,y)$, $z$ vai de $0$ a $4-x-y$.`,
        r`$\displaystyle\int_0^1\!\!\int_0^1(4-x-y)\,dy\,dx=\int_0^1\left(\frac72-x\right)dx=\frac72-\frac12$.`,
      ],
      answer: r`$3$`,
    },
  ],
};
