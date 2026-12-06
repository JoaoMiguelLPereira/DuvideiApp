import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const c4LimiteSequencia: Lesson = {
  slug: "calculo-do-limite-de-uma-sequencia",
  title: "Cálculo do Limite de uma Sequência",
  summary: "O que é uma sequência, quando ela converge e as técnicas para calcular o limite.",
  goals: [
    "Decidir se uma sequência converge ou diverge",
    "Calcular limites dividindo pela maior potência, por L'Hôpital e pelo confronto",
    "Usar o teorema das sequências monótonas e limitadas",
  ],
  sections: [
    {
      id: "definicao",
      title: "Sequências e convergência",
      blocks: [
        {
          type: "text",
          text: r`Uma **sequência** é uma lista infinita de números $a_1,a_2,a_3,\dots$, ou seja, uma função que só aceita $n=1,2,3,\dots$ Ela **converge** para $L$ quando os termos ficam tão perto de $L$ quanto se queira, a partir de algum ponto. Se isso não acontece, ela **diverge** (vai para $\pm\infty$ ou oscila).`,
        },
        {
          type: "formula",
          title: "Definição de limite",
          text: r`$$\lim_{n\to\infty}a_n=L\iff\text{para todo }\varepsilon>0\text{ existe }N\text{ tal que }n>N\Rightarrow|a_n-L|<\varepsilon$$`,
        },
        {
          type: "list",
          items: [
            r`Se $a_n=f(n)$ e $\lim_{x\to\infty}f(x)=L$, então $a_n\to L$: dá para usar as ferramentas de função, inclusive **L'Hôpital**.`,
            r`Sequência geométrica: $r^n\to0$ se $|r|<1$, $r^n\to1$ se $r=1$ e diverge se $r>1$ ou $r\le-1$.`,
            r`**Confronto:** se $b_n\le a_n\le c_n$ e $b_n,c_n\to L$, então $a_n\to L$.`,
            r`**Monótona e limitada converge:** sequência crescente e limitada superiormente (ou decrescente e limitada inferiormente) sempre tem limite.`,
          ],
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{n\to\infty}\frac{4n^2-n}{2n^2+5}$.`,
          steps: [
            r`Divida em cima e embaixo pela maior potência, $n^2$: $\dfrac{4-1/n}{2+5/n^2}$.`,
            r`$1/n\to0$ e $5/n^2\to0$.`,
          ],
          answer: r`$2$`,
        },
      ],
    },
    {
      id: "limites-notaveis",
      title: "Limites notáveis",
      blocks: [
        {
          type: "formula",
          title: "Limites que aparecem sempre",
          text: r`$$\lim\left(1+\frac{x}{n}\right)^n=e^x,\qquad\lim\sqrt[n]{n}=1,\qquad\lim\frac{\ln n}{n}=0,\qquad\lim\frac{n^k}{b^n}=0\ (b>1),\qquad\lim\frac{b^n}{n!}=0$$`,
        },
        {
          type: "warning",
          text: r`Na hierarquia de crescimento: $\ln n\ll n^k\ll b^n\ll n!\ll n^n$. Num quociente, quem cresce mais rápido manda.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{n\to\infty}\frac{\sen n}{n}$.`,
          steps: [
            r`$-1\le\sen n\le1$, então $-\dfrac1n\le\dfrac{\sen n}{n}\le\dfrac1n$.`,
            r`Os dois lados vão a $0$; pelo confronto, o do meio também.`,
          ],
          answer: r`$0$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calcule $\lim\dfrac{n}{n+1}$.`, r`Divida por $n$.`, [r`$\dfrac{1}{1+1/n}\to1$.`], r`$1$`),
      ex(r`Calcule $\lim\dfrac{3n^2+1}{n^2-2}$.`, r`Divida por $n^2$.`, [r`$\dfrac{3+1/n^2}{1-2/n^2}\to3$.`], r`$3$`),
      ex(r`Calcule $\lim\left(\tfrac12\right)^n$.`, r`Geométrica com $|r|<1$.`, [r`$r=\tfrac12$.`], r`$0$`),
      ex(r`A sequência $a_n=(-1)^n$ converge?`, r`Olhe os termos pares e ímpares.`, [r`Alterna entre $1$ e $-1$ sem se aproximar de um valor.`], r`Diverge (oscila)`),
      ex(r`Calcule $\lim\dfrac{5}{\sqrt n}$.`, r`O denominador cresce sem limite.`, [r`$\sqrt n\to\infty$.`], r`$0$`),
    ],
    [
      ex(r`Calcule $\lim\dfrac{2n^3-n}{5n^3+4n^2}$.`, r`Maior potência: $n^3$.`, [r`$\dfrac{2-1/n^2}{5+4/n}$.`], r`$\dfrac25$`),
      ex(r`Calcule $\lim\dfrac{\ln n}{n}$.`, r`L'Hôpital em $f(x)=\frac{\ln x}{x}$.`, [r`$\dfrac{1/x}{1}\to0$.`], r`$0$`),
      ex(r`Calcule $\lim\dfrac{\sen n}{n}$.`, r`Confronto com $\pm\frac1n$.`, [r`$|\sen n|\le1$.`], r`$0$`),
      ex(r`Calcule $\lim\left(1+\dfrac1n\right)^n$.`, r`Limite notável.`, [r`É a definição de $e$.`], r`$e$`),
      ex(r`Calcule $\lim\left(\sqrt{n^2+n}-n\right)$.`, r`Multiplique pelo conjugado.`, [r`$\dfrac{n}{\sqrt{n^2+n}+n}=\dfrac{1}{\sqrt{1+1/n}+1}$.`], r`$\dfrac12$`),
    ],
    [
      ex(r`Calcule $\lim\sqrt[n]{n}$.`, r`Escreva como $e^{\ln n/n}$.`, [r`$\dfrac{\ln n}{n}\to0$, então $e^0=1$.`], r`$1$`),
      ex(r`Calcule $\lim\left(1+\dfrac3n\right)^n$.`, r`$\left(1+\frac xn\right)^n\to e^x$.`, [r`$x=3$.`], r`$e^3$`),
      ex(r`Calcule $\lim\dfrac{n^2}{2^n}$.`, r`Exponencial ganha de potência.`, [r`L'Hôpital duas vezes em $\frac{x^2}{2^x}$: $\frac{2}{2^x(\ln2)^2}\to0$.`], r`$0$`),
      ex(r`A sequência $a_n=(-1)^n\dfrac{n}{n+1}$ converge?`, r`Para onde vão os pares e os ímpares?`, [r`Pares $\to1$, ímpares $\to-1$.`], r`Diverge`),
      ex(r`Calcule $\lim\dfrac{3^n+2^n}{4^n}$.`, r`Separe em duas geométricas.`, [r`$\left(\tfrac34\right)^n+\left(\tfrac12\right)^n\to0$.`], r`$0$`),
    ],
    [
      ex(r`Calcule $\lim\dfrac{n!}{n^n}$.`, r`Escreva como produto de frações.`, [r`$\dfrac{n!}{n^n}=\dfrac1n\cdot\dfrac2n\cdots\dfrac nn\le\dfrac1n$.`, r`Confronto entre $0$ e $\frac1n$.`], r`$0$`),
      ex(r`$a_1=\sqrt2$ e $a_{n+1}=\sqrt{2+a_n}$. Calcule o limite.`, r`É crescente e limitada por $2$; no limite, $L=\sqrt{2+L}$.`, [r`$L^2=2+L$, logo $L^2-L-2=0$: $L=2$ ou $L=-1$.`, r`Os termos são positivos.`], r`$2$`),
      ex(r`Calcule $\lim n\,\sen\!\left(\dfrac1n\right)$.`, r`Troque $x=\frac1n$.`, [r`$\dfrac{\sen x}{x}\to1$ quando $x\to0$.`], r`$1$`),
      ex(r`Calcule $\lim\sqrt[n]{2^n+5^n}$.`, r`Coloque $5^n$ em evidência.`, [r`$5\sqrt[n]{1+(2/5)^n}$ e a raiz vai a $1$.`], r`$5$`),
      ex(r`Calcule $\lim\left(1-\dfrac{1}{n^2}\right)^n$.`, r`Tome o logaritmo.`, [r`$n\ln\left(1-\tfrac1{n^2}\right)\approx n\cdot\left(-\tfrac1{n^2}\right)=-\tfrac1n\to0$.`, r`$e^0=1$.`], r`$1$`),
    ],
  ],
  moreTopics: [],
};

export const c4IntroSeries: Lesson = {
  slug: "introducao-as-series",
  title: "Introdução às Séries",
  summary: "Somas parciais, série geométrica, séries telescópicas e o teste do termo geral.",
  goals: [
    "Entender uma série como limite das somas parciais",
    "Somar séries geométricas e telescópicas",
    "Usar o teste do termo geral para mostrar divergência",
  ],
  sections: [
    {
      id: "somas-parciais",
      title: "Séries e somas parciais",
      blocks: [
        {
          type: "text",
          text: r`Uma **série** $\sum_{n=1}^{\infty}a_n$ é a soma de infinitos termos. Ela é definida pelas **somas parciais** $S_N=a_1+\dots+a_N$: a série converge para $S$ se $S_N\to S$; caso contrário, diverge.`,
        },
        {
          type: "formula",
          title: "Série geométrica",
          text: r`$$\sum_{n=0}^{\infty}ar^n=\frac{a}{1-r}\quad\text{se }|r|<1;\qquad\text{diverge se }|r|\ge1$$ Aqui $a$ é o primeiro termo e $r$ a razão.`,
        },
        {
          type: "formula",
          title: "Série telescópica",
          text: r`$$\sum_{n=1}^{N}(b_n-b_{n+1})=b_1-b_{N+1}\quad\Rightarrow\quad\sum_{n=1}^{\infty}(b_n-b_{n+1})=b_1-\lim b_n$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n(n+1)}$.`,
          steps: [
            r`Frações parciais: $\dfrac{1}{n(n+1)}=\dfrac1n-\dfrac{1}{n+1}$.`,
            r`$S_N=\left(1-\tfrac12\right)+\left(\tfrac12-\tfrac13\right)+\dots+\left(\tfrac1N-\tfrac1{N+1}\right)=1-\dfrac{1}{N+1}$.`,
            r`$S_N\to1$.`,
          ],
          answer: r`$1$`,
        },
      ],
    },
    {
      id: "termo-geral",
      title: "Teste do termo geral",
      blocks: [
        {
          type: "formula",
          title: "Teste da divergência",
          text: r`$$\text{Se }\lim a_n\ne0\text{ (ou não existe), então }\sum a_n\text{ diverge.}$$`,
        },
        {
          type: "warning",
          text: r`A volta é falsa: $a_n\to0$ **não** garante convergência. A série harmônica $\sum\frac1n$ tem termo indo a zero e diverge.`,
        },
        {
          type: "list",
          items: [
            r`Linearidade: se $\sum a_n=A$ e $\sum b_n=B$, então $\sum(\alpha a_n+\beta b_n)=\alpha A+\beta B$.`,
            r`Tirar ou acrescentar uma quantidade finita de termos não muda se a série converge (só muda o valor da soma).`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calcule $\sum_{n=0}^{\infty}\left(\tfrac12\right)^n$.`, r`Geométrica com $a=1$, $r=\frac12$.`, [r`$\dfrac{1}{1-1/2}$.`], r`$2$`),
      ex(r`Calcule $\sum_{n=1}^{\infty}\left(\tfrac13\right)^n$.`, r`Primeiro termo $\frac13$.`, [r`$\dfrac{1/3}{1-1/3}$.`], r`$\dfrac12$`),
      ex(r`A série $\sum\dfrac{n}{n+1}$ converge?`, r`Termo geral.`, [r`$\dfrac{n}{n+1}\to1\ne0$.`], r`Diverge`),
      ex(r`Calcule a soma parcial $S_3$ de $\sum\frac1n$.`, r`Some os três primeiros.`, [r`$1+\tfrac12+\tfrac13$.`], r`$\dfrac{11}{6}$`),
      ex(r`A série $\sum2^n$ converge?`, r`Razão $2$.`, [r`$|r|\ge1$.`], r`Diverge`),
    ],
    [
      ex(r`Calcule $\sum_{n=1}^{\infty}\dfrac{1}{n(n+1)}$.`, r`Telescópica.`, [r`$S_N=1-\frac{1}{N+1}$.`], r`$1$`),
      ex(r`Calcule $\sum_{n=0}^{\infty}3\left(-\tfrac23\right)^n$.`, r`$a=3$, $r=-\frac23$.`, [r`$\dfrac{3}{1+2/3}$.`], r`$\dfrac95$`),
      ex(r`Escreva $0{,}777\ldots$ como fração usando uma série.`, r`$\frac{7}{10}+\frac{7}{100}+\cdots$.`, [r`$\dfrac{7/10}{1-1/10}$.`], r`$\dfrac79$`),
      ex(r`Calcule $\sum_{n=1}^{\infty}\dfrac{2^n+3^n}{6^n}$.`, r`Separe em duas geométricas.`, [r`$\sum\left(\tfrac13\right)^n+\sum\left(\tfrac12\right)^n=\tfrac12+1$.`], r`$\dfrac32$`),
      ex(r`A série $\sum\cos\left(\dfrac1n\right)$ converge?`, r`Termo geral.`, [r`$\cos(1/n)\to1$.`], r`Diverge`),
    ],
    [
      ex(r`Calcule $\sum_{n=1}^{\infty}\dfrac{1}{n^2+3n+2}$.`, r`$n^2+3n+2=(n+1)(n+2)$.`, [r`$\dfrac{1}{n+1}-\dfrac{1}{n+2}$: telescópica.`, r`$S_N=\tfrac12-\tfrac1{N+2}$.`], r`$\dfrac12$`),
      ex(r`Calcule $\sum_{n=2}^{\infty}\left(\tfrac12\right)^n$.`, r`Primeiro termo é $\frac14$.`, [r`$\dfrac{1/4}{1-1/2}$.`], r`$\dfrac12$`),
      ex(r`Para quais $x$ a série $\sum_{n=0}^\infty x^n$ converge, e qual a soma?`, r`Geométrica de razão $x$.`, [r`Converge se $|x|<1$.`], r`$|x|<1$, soma $\dfrac{1}{1-x}$`),
      ex(r`A série $\sum_{n=1}^{\infty}\ln\dfrac{n}{n+1}$ converge?`, r`$\ln n-\ln(n+1)$: telescópica.`, [r`$S_N=\ln1-\ln(N+1)=-\ln(N+1)\to-\infty$.`], r`Diverge`),
      ex(r`Calcule $\sum_{n=1}^{\infty}\dfrac{4}{(2n-1)(2n+1)}$.`, r`$\frac{4}{(2n-1)(2n+1)}=\frac{2}{2n-1}-\frac{2}{2n+1}$.`, [r`Telescópica: $S_N=2-\frac{2}{2N+1}$.`], r`$2$`),
    ],
    [
      ex(r`Uma bola cai de $10$ m e cada quique a leva a $\frac34$ da altura anterior. Qual a distância total percorrida?`, r`Desce $10$, depois sobe e desce cada altura.`, [r`$10+2\left(7{,}5+5{,}625+\cdots\right)=10+2\cdot\dfrac{7{,}5}{1-3/4}$.`], r`$70$ m`),
      ex(r`Calcule $\sum_{n=1}^{\infty}\dfrac{n}{2^n}$.`, r`Compare $S$ com $\frac S2$.`, [r`$S-\frac S2=\frac12+\frac14+\frac18+\cdots=1$.`], r`$2$`),
      ex(r`Mostre que a série harmônica $\sum\frac1n$ diverge agrupando termos.`, r`$\frac13+\frac14>\frac12$, $\frac15+\cdots+\frac18>\frac12$...`, [r`Cada bloco até $2^k$ soma mais que $\frac12$; são infinitos blocos.`], r`Diverge (as somas parciais crescem sem limite)`),
      ex(r`A série $\sum\left(\sqrt{n+1}-\sqrt n\right)$ converge?`, r`Telescópica.`, [r`$S_N=\sqrt{N+1}-1\to\infty$.`], r`Diverge`),
      ex(r`Se $\sum a_n=5$ e $\sum b_n=3$, quanto vale $\sum(2a_n-b_n)$?`, r`Linearidade.`, [r`$2\cdot5-3$.`], r`$7$`),
    ],
  ],
  moreTopics: [],
};

export const c4Criterios1: Lesson = {
  slug: "criterios-para-convergencia-de-series-parte-1",
  title: "Critérios para Convergência de Séries - Parte I",
  summary: "Teste da integral, p-séries, comparação direta e comparação no limite, para séries de termos positivos.",
  goals: [
    "Usar o teste da integral e as p-séries",
    "Comparar uma série com outra conhecida",
    "Escolher a série certa para a comparação no limite",
  ],
  sections: [
    {
      id: "integral",
      title: "Teste da integral e p-séries",
      blocks: [
        {
          type: "formula",
          title: "Teste da integral",
          text: r`Se $f$ é contínua, positiva e decrescente para $x\ge1$ e $a_n=f(n)$: $$\sum_{n=1}^{\infty}a_n\text{ converge}\iff\int_1^{\infty}f(x)\,dx\text{ converge}$$`,
        },
        {
          type: "formula",
          title: "p-série",
          text: r`$$\sum_{n=1}^{\infty}\frac{1}{n^p}\ \text{converge se }p>1\ \text{e diverge se }p\le1$$ Com $p=1$ é a série harmônica.`,
        },
        {
          type: "text",
          text: r`O teste da integral também estima o erro: se $S_N$ é a soma até $N$, então $0\le S-S_N\le\int_N^{\infty}f(x)\,dx$.`,
        },
      ],
    },
    {
      id: "comparacao",
      title: "Comparação",
      blocks: [
        {
          type: "formula",
          title: "Comparação direta",
          text: r`Se $0\le a_n\le b_n$: $\sum b_n$ converge $\Rightarrow\sum a_n$ converge; $\sum a_n$ diverge $\Rightarrow\sum b_n$ diverge.`,
        },
        {
          type: "formula",
          title: "Comparação no limite",
          text: r`Se $a_n,b_n>0$ e $\displaystyle\lim\frac{a_n}{b_n}=c$ com $0<c<\infty$, as duas séries têm o mesmo comportamento.`,
        },
        {
          type: "warning",
          text: r`Para escolher $b_n$, fique só com os termos dominantes: em $\dfrac{n+1}{n^3+2}$, o que manda é $\dfrac{n}{n^3}=\dfrac1{n^2}$.`,
        },
        {
          type: "example",
          statement: r`$\displaystyle\sum\frac{n+1}{n^3+2}$ converge?`,
          steps: [
            r`Compare com $b_n=\frac1{n^2}$: $\dfrac{a_n}{b_n}=\dfrac{n^3+n^2}{n^3+2}\to1$.`,
            r`$\sum\frac1{n^2}$ converge ($p=2$).`,
          ],
          answer: r`Converge`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\sum\dfrac{1}{n^2}$ converge?`, r`p-série.`, [r`$p=2>1$.`], r`Converge`),
      ex(r`$\sum\dfrac{1}{\sqrt n}$ converge?`, r`p-série.`, [r`$p=\frac12\le1$.`], r`Diverge`),
      ex(r`$\sum\dfrac{1}{n^2+1}$ converge?`, r`Compare com $\frac1{n^2}$.`, [r`$\dfrac1{n^2+1}<\dfrac1{n^2}$.`], r`Converge`),
      ex(r`$\sum\dfrac{1}{n^{1{,}001}}$ converge?`, r`p-série.`, [r`$p=1{,}001>1$.`], r`Converge`),
      ex(r`$\sum\dfrac{1}{n+5}$ converge?`, r`Comparação no limite com $\frac1n$.`, [r`$\dfrac{n}{n+5}\to1$ e a harmônica diverge.`], r`Diverge`),
    ],
    [
      ex(r`$\sum_{n\ge2}\dfrac{1}{n\ln n}$ converge?`, r`Teste da integral, $u=\ln x$.`, [r`$\int_2^\infty\dfrac{dx}{x\ln x}=\left[\ln(\ln x)\right]_2^\infty=\infty$.`], r`Diverge`),
      ex(r`$\sum\dfrac{n+1}{n^3+2}$ converge?`, r`Limite com $\frac1{n^2}$.`, [r`Razão $\to1$.`], r`Converge`),
      ex(r`$\sum\dfrac{\sen^2n}{n^2}$ converge?`, r`$\sen^2n\le1$.`, [r`$\le\frac1{n^2}$.`], r`Converge`),
      ex(r`$\sum\dfrac{1}{2^n+n}$ converge?`, r`Compare com $\frac1{2^n}$.`, [r`$\dfrac1{2^n+n}<\left(\tfrac12\right)^n$.`], r`Converge`),
      ex(r`$\sum n\,e^{-n^2}$ converge?`, r`Teste da integral.`, [r`$\int_1^\infty xe^{-x^2}dx=\left[-\tfrac12e^{-x^2}\right]_1^\infty=\tfrac{1}{2e}$.`], r`Converge`),
    ],
    [
      ex(r`$\sum_{n\ge2}\dfrac{1}{n(\ln n)^2}$ converge?`, r`Integral com $u=\ln x$.`, [r`$\int_2^\infty\dfrac{dx}{x(\ln x)^2}=\left[-\dfrac{1}{\ln x}\right]_2^\infty=\dfrac{1}{\ln2}$.`], r`Converge`),
      ex(r`$\sum\dfrac{2n^2+1}{\sqrt{n^5+3}}$ converge?`, r`Termo dominante: $\frac{2n^2}{n^{5/2}}$.`, [r`Compare com $\frac{1}{\sqrt n}$: razão $\to2$.`, r`$p=\frac12$.`], r`Diverge`),
      ex(r`$\sum\dfrac{\ln n}{n^2}$ converge?`, r`$\ln n<\sqrt n$ para $n$ grande.`, [r`$\dfrac{\ln n}{n^2}<\dfrac{1}{n^{3/2}}$.`, r`$p=\frac32$.`], r`Converge`),
      ex(r`$\sum\dfrac{1}{3^n-1}$ converge?`, r`Comparação no limite com $\frac1{3^n}$.`, [r`$\dfrac{3^n}{3^n-1}\to1$.`], r`Converge`),
      ex(r`Para quais $p$ a série $\sum\dfrac{1}{n^p}$ converge?`, r`Teste da integral em $x^{-p}$.`, [r`$\int_1^\infty x^{-p}dx$ é finita só se $p>1$.`], r`$p>1$`),
    ],
    [
      ex(r`$\sum\sen\left(\dfrac1n\right)$ converge?`, r`$\sen x\approx x$ perto de $0$.`, [r`$\dfrac{\sen(1/n)}{1/n}\to1$; compare com a harmônica.`], r`Diverge`),
      ex(r`$\sum\left(1-\cos\dfrac1n\right)$ converge?`, r`$1-\cos x\approx\frac{x^2}{2}$.`, [r`Razão com $\frac{1}{n^2}$ tende a $\frac12$.`], r`Converge`),
      ex(r`Somando $\sum\frac1{n^2}$ até $N=10$, qual o erro máximo?`, r`$S-S_N\le\int_N^\infty f$.`, [r`$\int_{10}^\infty\dfrac{dx}{x^2}=\dfrac1{10}$.`], r`No máximo $0{,}1$`),
      ex(r`$\sum\dfrac{1}{n^{1+1/n}}$ converge?`, r`Não é uma p-série: o expoente muda. Compare com $\frac1n$.`, [r`$\dfrac{1/n}{1/n^{1+1/n}}=n^{1/n}\to1$.`], r`Diverge`),
      ex(r`$\sum_{n\ge2}\dfrac{1}{(\ln n)^2}$ converge?`, r`$(\ln n)^2<n$ para $n$ grande.`, [r`$\dfrac1{(\ln n)^2}>\dfrac1n$ e a harmônica diverge.`], r`Diverge`),
    ],
  ],
  moreTopics: [],
};

export const c4Criterios2: Lesson = {
  slug: "criterios-para-convergencia-de-series-parte-2",
  title: "Critérios para Convergência de Séries - Parte II",
  summary: "Testes da razão e da raiz, séries alternadas e convergência absoluta e condicional.",
  goals: [
    "Usar os testes da razão e da raiz",
    "Aplicar o critério de Leibniz para séries alternadas",
    "Distinguir convergência absoluta e condicional",
  ],
  sections: [
    {
      id: "razao-raiz",
      title: "Testes da razão e da raiz",
      blocks: [
        {
          type: "formula",
          title: "Teste da razão",
          text: r`$$L=\lim\left|\frac{a_{n+1}}{a_n}\right|:\quad L<1\Rightarrow\text{converge (absolutamente)};\quad L>1\Rightarrow\text{diverge};\quad L=1\Rightarrow\text{inconclusivo}$$`,
        },
        {
          type: "formula",
          title: "Teste da raiz",
          text: r`$$L=\lim\sqrt[n]{|a_n|}:\ \text{mesmas conclusões do teste da razão.}$$`,
        },
        {
          type: "list",
          items: [
            r`Razão: ótimo com fatoriais e exponenciais ($n!$, $b^n$).`,
            r`Raiz: ótimo quando o termo inteiro está elevado a $n$.`,
            r`Com $L=1$ (como nas p-séries), use outro teste.`,
          ],
        },
        {
          type: "example",
          statement: r`$\displaystyle\sum\frac{2^n}{n!}$ converge?`,
          steps: [
            r`$\dfrac{a_{n+1}}{a_n}=\dfrac{2^{n+1}}{(n+1)!}\cdot\dfrac{n!}{2^n}=\dfrac{2}{n+1}\to0$.`,
          ],
          answer: r`Converge ($L=0$)`,
        },
      ],
    },
    {
      id: "alternadas",
      title: "Séries alternadas",
      blocks: [
        {
          type: "formula",
          title: "Critério de Leibniz",
          text: r`$$\sum(-1)^{n+1}b_n,\ b_n>0:\ \text{se }b_n\text{ é decrescente e }b_n\to0,\text{ a série converge.}$$ E o erro ao parar em $S_N$ é no máximo o primeiro termo desprezado: $|S-S_N|\le b_{N+1}$.`,
        },
        {
          type: "formula",
          title: "Convergência absoluta e condicional",
          text: r`$\sum|a_n|$ converge $\Rightarrow\sum a_n$ converge (**absolutamente**). Se $\sum a_n$ converge mas $\sum|a_n|$ diverge, a convergência é **condicional**.`,
        },
        {
          type: "example",
          statement: r`Classifique $\displaystyle\sum\frac{(-1)^{n+1}}{n}$.`,
          steps: [
            r`$\frac1n$ decresce e vai a $0$: converge por Leibniz.`,
            r`Em módulo é a harmônica, que diverge.`,
          ],
          answer: r`Converge condicionalmente (a soma é $\ln2$)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\sum\dfrac{1}{n!}$ converge?`, r`Razão.`, [r`$\dfrac{n!}{(n+1)!}=\dfrac1{n+1}\to0$.`], r`Converge`),
      ex(r`$\sum\dfrac{2^n}{n!}$ converge?`, r`Razão.`, [r`$\dfrac{2}{n+1}\to0$.`], r`Converge`),
      ex(r`$\sum\dfrac{n}{3^n}$ converge?`, r`Razão.`, [r`$\dfrac{n+1}{3n}\to\dfrac13$.`], r`Converge`),
      ex(r`$\sum\dfrac{(-1)^{n+1}}{n}$ converge? De que tipo?`, r`Leibniz e depois módulo.`, [r`Leibniz: sim. Módulo: harmônica, diverge.`], r`Converge condicionalmente`),
      ex(r`$\sum\dfrac{n!}{2^n}$ converge?`, r`Razão.`, [r`$\dfrac{n+1}{2}\to\infty$.`], r`Diverge`),
    ],
    [
      ex(r`$\sum\left(\dfrac{n}{2n+1}\right)^n$ converge?`, r`Raiz.`, [r`$\dfrac{n}{2n+1}\to\dfrac12$.`], r`Converge`),
      ex(r`$\sum\dfrac{(-1)^n}{n^2}$: absoluta ou condicional?`, r`Módulo é p-série.`, [r`$\sum\frac1{n^2}$ converge.`], r`Converge absolutamente`),
      ex(r`$\sum\dfrac{n^n}{n!}$ converge?`, r`Razão.`, [r`$\dfrac{(n+1)^{n+1}}{(n+1)!}\cdot\dfrac{n!}{n^n}=\left(1+\tfrac1n\right)^n\to e>1$.`], r`Diverge`),
      ex(r`$\sum\dfrac{(-1)^n}{\sqrt n}$: absoluta ou condicional?`, r`Leibniz; módulo com $p=\frac12$.`, [r`Converge por Leibniz; $\sum\frac{1}{\sqrt n}$ diverge.`], r`Converge condicionalmente`),
      ex(r`$\sum\dfrac{3^n}{n\,2^n}$ converge?`, r`Razão.`, [r`$\dfrac32\cdot\dfrac{n}{n+1}\to\dfrac32$.`], r`Diverge`),
    ],
    [
      ex(r`$\sum(-1)^n\dfrac{n}{n+1}$ converge?`, r`Termo geral.`, [r`$|a_n|\to1$, então $a_n\not\to0$.`], r`Diverge`),
      ex(r`$\sum\dfrac{(n!)^2}{(2n)!}$ converge?`, r`Razão.`, [r`$\dfrac{(n+1)^2}{(2n+2)(2n+1)}\to\dfrac14$.`], r`Converge`),
      ex(r`$\sum_{n\ge2}(-1)^n\dfrac{\ln n}{n}$: absoluta ou condicional?`, r`$\frac{\ln n}{n}$ decresce para $n\ge3$.`, [r`Leibniz: converge. Módulo: $\frac{\ln n}{n}>\frac1n$, diverge.`], r`Converge condicionalmente`),
      ex(r`$\sum\left(1-\dfrac1n\right)^{n^2}$ converge?`, r`Raiz.`, [r`$\sqrt[n]{a_n}=\left(1-\tfrac1n\right)^n\to\dfrac1e<1$.`], r`Converge`),
      ex(r`O que o teste da razão diz sobre $\sum\frac1{n^2}$?`, r`Calcule $L$.`, [r`$\dfrac{n^2}{(n+1)^2}\to1$: inconclusivo. Pela p-série, converge.`], r`Inconclusivo ($L=1$); a série converge`),
    ],
    [
      ex(r`Quantos termos de $\sum\frac{(-1)^{n+1}}{n}$ garantem erro menor que $0{,}01$?`, r`$|S-S_N|\le b_{N+1}$.`, [r`$\dfrac{1}{N+1}<0{,}01\Rightarrow N+1>100$.`], r`$100$ termos`),
      ex(r`$\sum\dfrac{(2n)!}{(n!)^2\,5^n}$ converge?`, r`Razão.`, [r`$\dfrac{(2n+2)(2n+1)}{(n+1)^2\cdot5}\to\dfrac45$.`], r`Converge`),
      ex(r`Para quais $x$ a série $\sum\dfrac{x^n}{n}$ converge?`, r`Razão dá $|x|$; teste as pontas.`, [r`$|x|<1$ converge. $x=1$: harmônica. $x=-1$: alternada, converge.`], r`$-1\le x<1$`),
      ex(r`$\sum(-1)^n\sen\left(\dfrac1n\right)$: absoluta ou condicional?`, r`Leibniz; módulo como $\frac1n$.`, [r`$\sen\frac1n$ decresce a $0$: converge. $\sum\sen\frac1n$ diverge.`], r`Converge condicionalmente`),
      ex(r`$\sum\dfrac{n^{100}}{1{,}01^n}$ converge?`, r`Razão.`, [r`$\left(\dfrac{n+1}{n}\right)^{100}\cdot\dfrac{1}{1{,}01}\to\dfrac1{1{,}01}<1$.`], r`Converge (a exponencial vence)`),
    ],
  ],
  moreTopics: [],
};
