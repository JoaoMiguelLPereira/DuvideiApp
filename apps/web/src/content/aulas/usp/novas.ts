import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas escritas para o Cálculo da USP: Polinômio de Taylor de Três
 * Variáveis (Cálculo 2) e Série de Fourier - Tópicos Avançados (Cálculo 4).
 */

export const taylorTresVariaveis: Lesson = {
  slug: "polinomio-de-taylor-de-tres-variaveis",
  title: "Polinômio de Taylor de Três Variáveis",
  summary:
    "Aproximação linear e de segunda ordem de f(x, y, z) com o gradiente e a matriz hessiana, e o uso da hessiana para classificar pontos críticos.",
  goals: [
    "montar a aproximação linear e o Taylor de ordem 2 em três variáveis",
    "calcular a matriz hessiana",
    "classificar pontos críticos pela hessiana",
  ],
  sections: [
    {
      id: "formula",
      title: "Gradiente e hessiana",
      blocks: [
        {
          type: "formula",
          title: "Taylor de ordem 2 em P",
          text: r`Com $\mathbf h=(x-a,\ y-b,\ z-c)$: $$P_2=f(P)+\nabla f(P)\cdot\mathbf h+\frac12\,\mathbf h^{T}H(P)\,\mathbf h\qquad H=\begin{pmatrix}f_{xx}&f_{xy}&f_{xz}\\f_{yx}&f_{yy}&f_{yz}\\f_{zx}&f_{zy}&f_{zz}\end{pmatrix}$$ Os dois primeiros termos formam a **aproximação linear** $L$. A hessiana é simétrica.`,
        },
        {
          type: "text",
          text: r`Escrevendo por extenso, o termo quadrático é $\frac12\big[f_{xx}h^2+f_{yy}k^2+f_{zz}l^2\big]+f_{xy}hk+f_{xz}hl+f_{yz}kl$: os termos mistos aparecem sem o $\frac12$, porque cada um vem duas vezes na matriz.`,
        },
        {
          type: "example",
          statement: r`Ache o Taylor de ordem 2 de $f=e^{x+y+z}$ na origem.`,
          steps: [
            r`Todas as derivadas valem $e^{x+y+z}=1$ na origem: $\nabla f=(1,1,1)$ e $H$ é a matriz cheia de $1$.`,
            r`$P_2=1+(x+y+z)+\frac12(x^2+y^2+z^2+2xy+2xz+2yz)$.`,
          ],
          answer: r`$1+(x+y+z)+\dfrac{(x+y+z)^2}2$`,
        },
      ],
    },
    {
      id: "criticos",
      title: "Pontos críticos",
      blocks: [
        {
          type: "text",
          text: r`Num ponto crítico, $\nabla f=\mathbf 0$ e o comportamento é dado pelo termo $\frac12\mathbf h^TH\mathbf h$. Use os **menores principais** $D_1=f_{xx}$, $D_2$ (o determinante $2\times2$ do canto) e $D_3=\det H$:`,
        },
        {
          type: "list",
          items: [
            r`$D_1>0$, $D_2>0$, $D_3>0$: $H$ positiva definida, **mínimo local**.`,
            r`$D_1<0$, $D_2>0$, $D_3<0$ (sinais alternando): **máximo local**.`,
            r`Fora desses padrões, com $D_3\ne0$: **sela**. Com $D_3=0$, o teste não decide.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a aproximação linear de $f=xyz$ em $(1,1,1)$.`,
        hint: r`$\nabla f=(yz,xz,xy)$.`,
        steps: [r`$f=1$, $\nabla f=(1,1,1)$.`],
        answer: r`$L=1+(x-1)+(y-1)+(z-1)$`,
      },
      {
        statement: r`Ache a aproximação linear de $f=x^2+y^2+z^2$ em $(1,0,0)$.`,
        hint: r`$\nabla f=(2x,2y,2z)$.`,
        steps: [r`$f=1$, $\nabla f=(2,0,0)$.`],
        answer: r`$L=1+2(x-1)$`,
      },
      {
        statement: r`Calcule a hessiana de $f=xyz$.`,
        hint: r`As derivadas segundas puras são zero.`,
        steps: [r`$f_{xy}=z$, $f_{xz}=y$, $f_{yz}=x$.`],
        answer: r`$\begin{pmatrix}0&z&y\\z&0&x\\y&x&0\end{pmatrix}$`,
      },
    ],
    [
      {
        statement: r`Estime $\sqrt{(1{,}1)^2+(1{,}9)^2+(2{,}1)^2}$ com a aproximação linear em $(1,2,2)$.`,
        hint: r`$f=3$ e $\nabla f=\frac{(x,y,z)}f=\frac{(1,2,2)}3$.`,
        steps: [r`$3+\frac{0{,}1-0{,}2+0{,}2}3=3+\frac{0{,}1}3$.`],
        answer: r`$\approx3{,}033$ (exato: $3{,}038$)`,
      },
      {
        statement: r`Ache o Taylor de ordem 2 de $f=\cos(x+y+z)$ na origem.`,
        hint: r`Com $u=x+y+z$, $\cos u\approx1-\frac{u^2}2$.`,
        steps: [r`$\nabla f=\mathbf 0$ na origem e todas as derivadas segundas valem $-1$.`],
        answer: r`$1-\dfrac{(x+y+z)^2}2$`,
      },
      {
        statement: r`O volume de uma caixa é $V=xyz$. Se cada lado tem erro relativo de $1\%$, qual o erro relativo de $V$?`,
        hint: r`$\frac{dV}V=\frac{dx}x+\frac{dy}y+\frac{dz}z$.`,
        steps: [r`$1\%+1\%+1\%$.`],
        answer: r`$\approx3\%$`,
      },
    ],
    [
      {
        statement: r`Ache o Taylor de ordem 2 de $f=xyz$ em $(1,1,1)$ e compare com o produto exato.`,
        hint: r`Com $h=x-1$, $k=y-1$, $l=z-1$.`,
        steps: [
          r`$P_2=1+(h+k+l)+(hk+hl+kl)$.`,
          r`Exato: $(1+h)(1+k)(1+l)=1+h+k+l+hk+hl+kl+hkl$. Só falta o termo de ordem $3$.`,
        ],
        answer: r`$1+(h+k+l)+(hk+hl+kl)$`,
      },
      {
        statement: r`Ache o Taylor de ordem 2 de $f=\ln(1+x+2y+3z)$ na origem.`,
        hint: r`Com $u=x+2y+3z$, $\ln(1+u)\approx u-\frac{u^2}2$.`,
        steps: [r`Linear: $u$. Quadrático: $-\frac{u^2}2$.`],
        answer: r`$(x+2y+3z)-\dfrac{(x+2y+3z)^2}2$`,
      },
      {
        statement: r`Classifique o ponto crítico na origem de $f=x^2+y^2+z^2-xy$.`,
        hint: r`$H=\begin{pmatrix}2&-1&0\\-1&2&0\\0&0&2\end{pmatrix}$.`,
        steps: [r`$D_1=2$, $D_2=4-1=3$, $D_3=2\cdot3=6$: todos positivos.`],
        answer: r`Mínimo local`,
      },
    ],
    [
      {
        statement: r`Classifique a origem para $f=x^2+y^2-z^2$.`,
        hint: r`$H=\operatorname{diag}(2,2,-2)$.`,
        steps: [r`$D_1=2$, $D_2=4$, $D_3=-8$: não é o padrão de mínimo nem o de máximo.`],
        answer: r`Sela (cresce em $x$ e $y$, decresce em $z$)`,
      },
      {
        statement: r`Classifique a origem para $f=-x^2-2y^2-3z^2+xy$.`,
        hint: r`$H=\begin{pmatrix}-2&1&0\\1&-4&0\\0&0&-6\end{pmatrix}$.`,
        steps: [r`$D_1=-2<0$, $D_2=8-1=7>0$, $D_3=-6\cdot7=-42<0$: sinais alternando.`],
        answer: r`Máximo local`,
      },
      {
        statement: r`Mostre que, num ponto crítico, se a hessiana é positiva definida, então $f$ tem mínimo local.`,
        hint: r`Use $P_2$ e o fato de o resto ser de ordem $|\mathbf h|^3$.`,
        steps: [
          r`$f(P+\mathbf h)-f(P)=\frac12\mathbf h^TH\mathbf h+O(|\mathbf h|^3)$.`,
          r`Positiva definida: $\mathbf h^TH\mathbf h\ge m|\mathbf h|^2$ com $m>0$, que domina o resto para $\mathbf h$ pequeno.`,
        ],
        answer: r`$f(P+\mathbf h)>f(P)$ perto de $P$`,
      },
    ],
  ],
  moreTopics: ["Polinômio de Taylor", "Matriz hessiana", "Máximos e mínimos"],
};

export const fourierTopicosAvancados: Lesson = {
  slug: "serie-de-fourier-topicos-avancados",
  title: "Série de Fourier - Tópicos Avançados",
  summary:
    "Forma complexa, fenômeno de Gibbs, derivação e integração termo a termo, somas de séries numéricas e EDOs com forçamento periódico.",
  goals: [
    "escrever a série de Fourier na forma complexa",
    "integrar séries termo a termo e usar Parseval para somar séries",
    "resolver EDOs com forçamento periódico e reconhecer ressonância",
  ],
  sections: [
    {
      id: "complexa",
      title: "Forma complexa e Gibbs",
      blocks: [
        {
          type: "formula",
          title: "Série complexa no intervalo (−L, L)",
          text: r`$$f(x)=\sum_{n=-\infty}^{\infty}c_n\,e^{in\pi x/L}\qquad c_n=\frac1{2L}\int_{-L}^{L}f(x)\,e^{-in\pi x/L}\,dx$$ Ligação com a forma real: $c_n=\dfrac{a_n-ib_n}2$ e $c_{-n}=\overline{c_n}$ para $f$ real. Uma integral só, em vez de duas.`,
        },
        {
          type: "text",
          text: r`**Fenômeno de Gibbs:** perto de um salto, as somas parciais passam do valor da função por cerca de $9\%$ do tamanho do salto, e esse excesso **não diminui** quando se somam mais termos; ele só fica mais estreito.`,
        },
      ],
    },
    {
      id: "termo-a-termo",
      title: "Termo a termo e somas famosas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Integrar termo a termo** sempre funciona (para $f$ integrável): a série melhora, os coeficientes ganham um $\frac1n$.`,
            r`**Derivar termo a termo** exige cuidado: vale se $f$ é contínua, periódica (sem salto nas pontas) e com $f'$ seccionalmente suave.`,
          ],
        },
        {
          type: "example",
          statement: r`Use $x^2=\dfrac{\pi^2}3+4\displaystyle\sum_{n\ge1}\frac{(-1)^n}{n^2}\cos nx$ em $[-\pi,\pi]$ para calcular $\sum\frac1{n^2}$.`,
          steps: [
            r`Em $x=\pi$, $\cos n\pi=(-1)^n$: $\pi^2=\frac{\pi^2}3+4\sum\frac1{n^2}$.`,
            r`$\sum\frac1{n^2}=\frac14\cdot\frac{2\pi^2}3$.`,
          ],
          answer: r`$\displaystyle\sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}6$`,
        },
      ],
    },
    {
      id: "edo",
      title: "EDO com forçamento periódico",
      blocks: [
        {
          type: "text",
          text: r`Para $y''+\omega_0^2y=f(x)$ com $f=\sum b_n\sin nx$, procure $y_p=\sum B_n\sin nx$: cada harmônico se resolve sozinho, $$B_n=\frac{b_n}{\omega_0^2-n^2}.$$ Se algum $n$ presente na série tem $n=\omega_0$, há **ressonância**: não existe solução periódica.`,
        },
        {
          type: "warning",
          text: r`Na ressonância, o que importa é se o harmônico $n=\omega_0$ **aparece** na série de $f$. Uma onda quadrada só tem harmônicos ímpares: com $\omega_0=2$ não ressoa.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Se $a_n$ e $b_n$ são os coeficientes reais, quanto vale $c_n$ ($n\ge1$)? E $c_{-n}$?`,
        hint: r`$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2$, $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$.`,
        steps: [r`$c_n=\frac{a_n-ib_n}2$ e $c_{-n}=\frac{a_n+ib_n}2=\overline{c_n}$.`],
        answer: r`$c_n=\dfrac{a_n-ib_n}2$, $c_{-n}=\overline{c_n}$`,
      },
      {
        statement: r`Qual a série complexa de $f(x)=e^{ix}$ em $(-\pi,\pi)$?`,
        hint: r`Ela já é um termo da série.`,
        steps: [r`$c_1=1$ e todos os outros $c_n=0$.`],
        answer: r`$c_1=1$, os demais zero`,
      },
      {
        statement: r`Perto de um salto de altura $2$, de quanto as somas parciais passam do valor da função?`,
        hint: r`Gibbs: cerca de $9\%$ do salto.`,
        steps: [r`$0{,}09\cdot2$.`],
        answer: r`$\approx0{,}18$, por mais termos que se somem`,
      },
    ],
    [
      {
        statement: r`Ache os coeficientes complexos de $f(x)=x$ em $(-\pi,\pi)$.`,
        hint: r`A série real é $x=2\sum\frac{(-1)^{n+1}}n\sin nx$; use $c_n=-\frac{ib_n}2$.`,
        steps: [r`$c_n=-\dfrac i2\cdot\dfrac{2(-1)^{n+1}}n=\dfrac{i(-1)^n}n$ para $n\ne0$; $c_0=0$.`],
        answer: r`$c_n=\dfrac{i(-1)^n}{n}$ ($n\ne0$), $c_0=0$`,
      },
      {
        statement: r`Use a série de $x^2$ em $x=0$ para calcular $\sum\frac{(-1)^{n+1}}{n^2}$.`,
        hint: r`$0=\frac{\pi^2}3+4\sum\frac{(-1)^n}{n^2}$.`,
        steps: [r`$\sum\frac{(-1)^{n+1}}{n^2}=\frac{\pi^2}{12}$.`],
        answer: r`$\dfrac{\pi^2}{12}$`,
      },
      {
        statement: r`Ache uma solução periódica de $y''+4y=\sin x+\sin3x$.`,
        hint: r`$B_n=\frac{b_n}{4-n^2}$.`,
        steps: [r`$B_1=\frac13$ e $B_3=\frac1{4-9}=-\frac15$.`],
        answer: r`$y_p=\dfrac{\sin x}3-\dfrac{\sin3x}5$`,
      },
    ],
    [
      {
        statement: r`Use Parseval na série de $f(x)=x$ em $(-\pi,\pi)$ para achar $\sum\frac1{n^2}$.`,
        hint: r`$\frac1\pi\int_{-\pi}^\pi x^2\,dx=\sum b_n^2$, com $b_n=\frac{2(-1)^{n+1}}n$.`,
        steps: [r`$\frac{2\pi^2}3=\sum\frac4{n^2}$.`],
        answer: r`$\dfrac{\pi^2}6$`,
      },
      {
        statement: r`Integre termo a termo $x=2\sum\frac{(-1)^{n+1}}n\sin nx$ para obter a série de $x^2$.`,
        hint: r`A constante de integração é a média de $\frac{x^2}2$ em $(-\pi,\pi)$.`,
        steps: [
          r`$\frac{x^2}2=C-2\sum\frac{(-1)^{n+1}}{n^2}\cos nx$.`,
          r`$C=\frac1{2\pi}\int_{-\pi}^\pi\frac{x^2}2dx=\frac{\pi^2}6$.`,
        ],
        answer: r`$x^2=\dfrac{\pi^2}3+4\displaystyle\sum\frac{(-1)^n}{n^2}\cos nx$`,
      },
      {
        statement: r`A onda quadrada ($1$ em $(0,\pi)$, $-1$ em $(-\pi,0)$) tem $b_n=\frac4{n\pi}$ para $n$ ímpar. Use Parseval para achar $\sum_{n\text{ ímpar}}\frac1{n^2}$.`,
        hint: r`$\frac1\pi\int f^2=2$.`,
        steps: [r`$2=\sum_{\text{ímpar}}\frac{16}{n^2\pi^2}$.`],
        answer: r`$\dfrac{\pi^2}8$`,
      },
    ],
    [
      {
        statement: r`Use Parseval na série de $x^2$ para mostrar que $\sum\frac1{n^4}=\frac{\pi^4}{90}$.`,
        hint: r`$a_0=\frac{2\pi^2}3$ e $a_n=\frac{4(-1)^n}{n^2}$; $\frac1\pi\int f^2=\frac{a_0^2}2+\sum a_n^2$.`,
        steps: [
          r`$\frac1\pi\int_{-\pi}^\pi x^4dx=\frac{2\pi^4}5$ e $\frac{a_0^2}2=\frac{2\pi^4}9$.`,
          r`$\sum\frac{16}{n^4}=\frac{2\pi^4}5-\frac{2\pi^4}9=\frac{8\pi^4}{45}$.`,
        ],
        answer: r`$\displaystyle\sum\frac1{n^4}=\frac{\pi^4}{90}$`,
      },
      {
        statement: r`A equação $y''+4y=f$, com $f$ a onda quadrada, tem solução periódica? E $y''+9y=f$?`,
        hint: r`A onda quadrada só tem harmônicos ímpares.`,
        steps: [
          r`$\omega_0=2$: o harmônico $2$ não aparece, então há solução periódica $y_p=\sum_{\text{ímpar}}\frac{4}{n\pi(4-n^2)}\sin nx$.`,
          r`$\omega_0=3$: o harmônico $3$ aparece ($b_3=\frac4{3\pi}$): ressonância, sem solução periódica.`,
        ],
        answer: r`Com $4y$ sim; com $9y$ não (ressonância em $n=3$)`,
      },
      {
        statement: r`Por que não dá para derivar termo a termo a série de $f(x)=x$ em $(-\pi,\pi)$?`,
        hint: r`Derive e veja se a série resultante converge.`,
        steps: [
          r`A extensão periódica de $x$ salta nas pontas.`,
          r`Derivando, daria $2\sum(-1)^{n+1}\cos nx$, cujos termos nem tendem a zero: diverge (e não representa $f'=1$).`,
        ],
        answer: r`A extensão periódica tem salto; a série derivada diverge`,
      },
    ],
  ],
  moreTopics: ["Série de Fourier", "Identidade de Parseval", "Ressonância"],
};
