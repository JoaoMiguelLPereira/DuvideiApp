import type { Lesson } from "../types";

const r = String.raw;

/** Aplicações da Integral, do Cálculo B (MAT1158) da PUC-Rio. */
export const aplicacoesDaIntegral: Lesson = {
  slug: "aplicacoes-da-integral",
  title: "Aplicações da Integral",
  summary:
    "Valor médio, trabalho, massa e centro de massa, área de superfície de revolução e força de um fluido.",
  goals: [
    "calcular o valor médio de uma função",
    "calcular trabalho, massa e centro de massa com integrais",
    "calcular áreas de superfícies de revolução e forças hidrostáticas",
  ],
  sections: [
    {
      id: "ideia",
      title: "Somar pedacinhos",
      blocks: [
        {
          type: "text",
          text: r`Toda aplicação segue a mesma receita: corte o objeto em pedaços pequenos, escreva quanto **um pedaço** contribui (força vezes deslocamento, densidade vezes comprimento, pressão vezes área...) e **integre**.`,
        },
        {
          type: "formula",
          title: "Valor médio e trabalho",
          text: r`$$\bar f=\frac1{b-a}\int_a^bf(x)\,dx\qquad W=\int_a^bF(x)\,dx$$ Pelo teorema do valor médio para integrais, $f$ contínua atinge $\bar f$ em algum $c\in[a,b]$. Numa mola, $F=kx$ e $W=\frac12kx^2$.`,
        },
        {
          type: "formula",
          title: "Massa e centro de massa de uma barra",
          text: r`$$M=\int_a^b\rho(x)\,dx\qquad \bar x=\frac1M\int_a^bx\,\rho(x)\,dx$$`,
        },
      ],
    },
    {
      id: "geometria",
      title: "Centroide, superfícies e fluidos",
      blocks: [
        {
          type: "formula",
          title: "Centroide da região sob y = f(x)",
          text: r`$$A=\int_a^bf\,dx\qquad\bar x=\frac1A\int_a^bx\,f\,dx\qquad\bar y=\frac1A\int_a^b\frac{f^2}2\,dx$$`,
        },
        {
          type: "formula",
          title: "Área de superfície de revolução (em torno do eixo x)",
          text: r`$$S=2\pi\int_a^bf(x)\sqrt{1+f'(x)^2}\,dx$$ É o comprimento de arco com cada pedacinho girando num círculo de raio $f(x)$.`,
        },
        {
          type: "formula",
          title: "Força de um fluido numa placa vertical",
          text: r`$$F=\int\rho\,g\,h\;L(h)\,dh$$ A pressão cresce com a profundidade $h$; $L(h)$ é a largura da placa naquela profundidade.`,
        },
        {
          type: "warning",
          text: r`Em problemas de bombear líquido, cada fatia sobe uma distância **diferente**: escreva a distância em função da posição da fatia antes de integrar.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache o valor médio de $f(x)=x^2$ em $[0,3]$.`,
        hint: r`$\frac13\int_0^3x^2\,dx$.`,
        steps: [r`$\frac13\cdot9$.`],
        answer: r`$3$`,
      },
      {
        statement: r`Quanto trabalho se faz para esticar uma mola de $k=100$ N/m em $0{,}2$ m a partir do repouso?`,
        hint: r`$\int_0^{0{,}2}100x\,dx$.`,
        steps: [r`$\frac12\cdot100\cdot0{,}04$.`],
        answer: r`$2$ J`,
      },
      {
        statement: r`Uma barra em $[0,2]$ (metros) tem densidade $\rho(x)=2+x$ kg/m. Qual a massa?`,
        hint: r`$\int_0^2(2+x)\,dx$.`,
        steps: [r`$4+2$.`],
        answer: r`$6$ kg`,
      },
    ],
    [
      {
        statement: r`Ache o valor médio de $\sen x$ em $[0,\pi]$.`,
        hint: r`$\int_0^\pi\sen x\,dx=2$.`,
        steps: [r`$\frac2\pi$.`],
        answer: r`$\dfrac2\pi\approx0{,}64$`,
      },
      {
        statement: r`Qual o trabalho da força $F(x)=3x^2$ N de $x=1$ a $x=2$ m?`,
        hint: r`$\int_1^23x^2\,dx$.`,
        steps: [r`$x^3\Big|_1^2=8-1$.`],
        answer: r`$7$ J`,
      },
      {
        statement: r`Ache o centro de massa de uma barra em $[0,2]$ com densidade $\rho(x)=x$.`,
        hint: r`$M=2$ e $\int_0^2x^2\,dx=\frac83$.`,
        steps: [r`$\bar x=\frac{8/3}{2}$.`],
        answer: r`$\bar x=\dfrac43$ (mais perto da ponta pesada)`,
      },
    ],
    [
      {
        statement: r`Ache o centroide da região sob $y=x^2$ em $[0,1]$.`,
        hint: r`$A=\frac13$.`,
        steps: [
          r`$\bar x=\dfrac{\int_0^1x^3\,dx}{1/3}=\dfrac{1/4}{1/3}=\dfrac34$.`,
          r`$\bar y=\dfrac{\int_0^1\frac{x^4}2\,dx}{1/3}=\dfrac{1/10}{1/3}=\dfrac3{10}$.`,
        ],
        answer: r`$\left(\frac34,\ \frac3{10}\right)$`,
      },
      {
        statement: r`Calcule a área da superfície gerada girando $y=x$, $x\in[0,1]$, em torno do eixo $x$.`,
        hint: r`$\sqrt{1+1}=\sqrt2$.`,
        steps: [r`$2\pi\sqrt2\int_0^1x\,dx=\pi\sqrt2$ (é a lateral de um cone: $\pi rg$ com $r=1$, $g=\sqrt2$).`],
        answer: r`$\pi\sqrt2$`,
      },
      {
        statement: r`Um tanque cilíndrico de raio $1$ m e altura $2$ m está cheio de água. Quanto trabalho é preciso para bombear toda a água até a borda? Use $\rho g=9800$ N/m³.`,
        hint: r`A fatia na altura $y$ pesa $9800\pi\,dy$ e sobe $2-y$.`,
        steps: [r`$W=\displaystyle\int_0^29800\pi(2-y)\,dy=9800\pi\cdot2$.`],
        answer: r`$\approx6{,}2\cdot10^4$ J`,
      },
    ],
    [
      {
        statement: r`Mostre que a área da esfera de raio $r$ é $4\pi r^2$ girando $y=\sqrt{r^2-x^2}$.`,
        hint: r`$y\sqrt{1+y'^2}=r$.`,
        steps: [
          r`$y'=-\frac xy$, então $y\sqrt{1+\frac{x^2}{y^2}}=\sqrt{y^2+x^2}=r$.`,
          r`$S=2\pi\displaystyle\int_{-r}^rr\,dx=2\pi r\cdot2r$.`,
        ],
        answer: r`$4\pi r^2$`,
      },
      {
        statement: r`Em que ponto $c$ a função $f(x)=x^2$ atinge seu valor médio em $[0,3]$?`,
        hint: r`O valor médio é $3$.`,
        steps: [r`$c^2=3$.`],
        answer: r`$c=\sqrt3$`,
      },
      {
        statement: r`Uma comporta vertical retangular de $2$ m de largura vai da superfície da água até $3$ m de profundidade. Qual a força da água sobre ela? Use $\rho g=9800$ N/m³.`,
        hint: r`$F=\int_0^39800\,h\cdot2\,dh$.`,
        steps: [r`$19\,600\cdot\frac92$.`],
        answer: r`$88\,200$ N`,
        pitfalls: [r`Usar a pressão do fundo na placa toda: a pressão varia com a profundidade.`],
      },
    ],
  ],
  moreTopics: ["Aplicações da integral", "Centro de massa", "Trabalho"],
};
