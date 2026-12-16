import type { Lesson } from "../types";

const r = String.raw;

export const triplas: Lesson = {
  slug: "integrais-triplas",
  title: "Integrais triplas",
  summary: "Volumes e massas no espaço, com coordenadas cilíndricas e esféricas.",
  goals: [
    "Montar integrais triplas com os limites certos",
    "Usar coordenadas cilíndricas",
    "Usar coordenadas esféricas",
    "Calcular volume, massa e centro de massa",
  ],
  sections: [
    {
      id: "triplas",
      title: "Integrais triplas: ideia, limites e aplicações",
      blocks: [
        {
          type: "text",
          text: r`Nas integrais duplas, você dividia uma região plana $D$ em quadradinhos $\Delta A$ para somar uma função sobre uma área. A **integral tripla** $\iiint_E f(x,y,z)\,dV$ dá o próximo passo natural: agora temos um **sólido $E$ no espaço 3D**, dividido em caixinhas minúsculas de volume $dV$, e somamos o valor de $f(x,y,z)$ em cada caixinha.`,
        },
        {
          type: "intuition",
          title: "Pense em um bloco cuja densidade muda por dentro",
          text: r`Imagine uma barra de metal mais pesada no centro do que nas pontas, com densidade $\delta(x,y,z)$ (em $\text{kg/m}^3$). Em uma caixinha minúscula de volume $dV$, a densidade quase não varia, então a massa daquele pedacinho é $\delta(x,y,z)\,dV$. Somar todos os pedacinhos com $\iiint_E \delta\,dV$ dá a **massa total** do sólido. E se a função integrada for simplesmente $f(x,y,z)=1$, somar $1\,dV$ dá o próprio **volume** de $E$.`,
        },
        {
          type: "formula",
          title: "O que a integral tripla calcula",
          text: r`$$\text{Volume: } V = \iiint_E 1\,dV \qquad\qquad \text{Massa: } M = \iiint_E \delta(x,y,z)\,dV$$
$$\text{Centro de massa }(\bar x,\bar y,\bar z):\quad \bar x = \frac{1}{M}\iiint_E x\,\delta\,dV,\quad \bar y = \frac{1}{M}\iiint_E y\,\delta\,dV,\quad \bar z = \frac{1}{M}\iiint_E z\,\delta\,dV$$
Se a densidade $\delta$ for constante, ela sai da integral e cancela com o $M$, sobrando apenas o volume $V$ no denominador (por exemplo, $\bar z = \dfrac{1}{V}\iiint_E z\,dV$).`,
        },
        {
          type: "text",
          text: r`Em coordenadas cartesianas, $dV$ é o produto das três espessuras: $dx\,dy\,dz$ em alguma das seis ordens possíveis. O grande desafio de quase todo exercício não é fazer a primitiva — é **descobrir os limites certos** de cada integral.`,
        },
        {
          type: "recipe",
          title: "Como montar os limites de integração (método da seta + sombra)",
          steps: [
            r`**Caso fácil — caixa separável:** se $E=[a,b]\times[c,d]\times[p,q]$ (todos os limites são números) e $f(x,y,z)=g(x)\,h(y)\,k(z)$, você pode separar na hora no produto $\left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right)\left(\int_p^q k(z)\,dz\right)$.`,
            r`**Escolha a variável de dentro (ex.: $z$):** imagine uma seta vertical subindo de baixo para cima atravessando o sólido $E$. A superfície onde a seta **entra** dá o limite inferior $z = u_1(x,y)$ e a superfície onde ela **sai** dá o limite superior $z = u_2(x,y)$.`,
            r`**Projete a "sombra" $D$ no plano $xy$:** olhando o sólido de cima para baixo, o contorno que ele projeta no plano $xy$ vira uma integral dupla comum em $D$. A variável do meio pode depender só da de fora, e a integral de fora tem **sempre números constantes**.`,
          ],
        },
        {
          type: "compare",
          title: "Estrutura dos limites: certo vs. errado",
          left: {
            label: "Montagem válida (de fora para dentro)",
            tone: "good",
            items: [
              r`Integral de **fora** ($dx$): apenas números ($a \le x \le b$).`,
              r`Integral do **meio** ($dy$): no máximo depende da variável de fora ($g_1(x) \le y \le g_2(x)$).`,
              r`Integral de **dentro** ($dz$): pode depender das duas variáveis de fora ($u_1(x,y) \le z \le u_2(x,y)$).`,
            ],
          },
          right: {
            label: "Proibido (erro clássico de prova)",
            tone: "bad",
            items: [
              r`Colocar $y$ ou $z$ nos limites da integral mais externa (sobraria variável na resposta final!).`,
              r`Fazer uma variável depender de outra que já foi integrada por dentro (ex.: limites de $dy$ dependendo de $z$ em $dz\,dy\,dx$).`,
              r`Trocar a ordem de $dx, dy, dz$ mantendo os mesmos limites sem redesenhar o sólido.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Caixa retangular separável",
          open: true,
          statement: r`Calcule $\displaystyle\iiint_B xyz\,dV$ em $B=[0,1]\times[0,2]\times[0,3]$.`,
          understand: r`A região $B$ é uma caixa com limites constantes ($0\le x\le 1$, $0\le y\le 2$, $0\le z\le 3$) e o integrando $xyz$ é um produto de uma função só de $x$, uma só de $y$ e uma só de $z$. Por isso, podemos integrar uma variável por vez ou separar em três integrais simples.`,
          steps: [
            r`**Monte a integral iterada** colocando cada intervalo na sua variável: $$\iiint_B xyz\,dV = \int_0^1\!\!\int_0^2\!\!\int_0^3 xyz\,dz\,dy\,dx.$$`,
            r`**Separe no produto de três integrais** (porque os limites são constantes e o integrando fatora): $$\left(\int_0^1 x\,dx\right)\left(\int_0^2 y\,dy\right)\left(\int_0^3 z\,dz\right).$$`,
            r`**Calcule cada integral simples:** $$\int_0^1 x\,dx = \left[\frac{x^2}{2}\right]_0^1 = \frac{1}{2}, \qquad \int_0^2 y\,dy = \left[\frac{y^2}{2}\right]_0^2 = \frac{4}{2} = 2, \qquad \int_0^3 z\,dz = \left[\frac{z^2}{2}\right]_0^3 = \frac{9}{2}.$$`,
            r`**Multiplique os resultados:** $$\frac{1}{2}\cdot 2\cdot \frac{9}{2} = \frac{9}{2}.$$`,
          ],
          answer: r`$\dfrac92$`,
          takeaway: r`Caixa com limites constantes + integrando fatorável = produto de integrais de 1 variável.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Sólido com limites variáveis (tetraedro)",
          open: true,
          statement: r`Calcule o volume do tetraedro $E$ limitado pelos planos coordenados $x=0$, $y=0$, $z=0$ e pelo plano $2x+y+z=2$.`,
          understand: r`Como queremos o volume, o integrando é $1$. O sólido fica no primeiro octante ($x,y,z\ge 0$) abaixo do plano inclinado $z=2-2x-y$. Vamos integrar primeiro em $z$ (de baixo para cima) e depois na sombra triangular no plano $xy$.`,
          steps: [
            r`**Ache os limites de $z$ (por dentro):** uma seta vertical entra pelo chão $z=0$ e sai pelo plano inclinado $z=2-2x-y$.`,
            r`**Ache a sombra $D$ no plano $xy$:** fazemos $z=0$ na equação do plano, obtendo $2x+y=2$. Como $x\ge 0$ e $y\ge 0$, a sombra é o triângulo delimitado por $0\le x\le 1$ (pois quando $y=0$, $2x=2\implies x=1$) e $0\le y\le 2-2x$.`,
            r`**Integre de dentro para fora em $z$:** $$V = \int_0^1\!\!\int_0^{2-2x}\!\!\int_0^{2-2x-y} 1\,dz\,dy\,dx = \int_0^1\!\!\int_0^{2-2x} (2-2x-y)\,dy\,dx.$$`,
            r`**Integre em $y$** (tratando $x$ como constante): $$\int_0^{2-2x}(2-2x-y)\,dy = \left[(2-2x)y - \frac{y^2}{2}\right]_0^{2-2x} = (2-2x)^2 - \frac{(2-2x)^2}{2} = \frac{(2-2x)^2}{2} = 2(1-x)^2.$$`,
            r`**Integre em $x$ por fora:** $$\int_0^1 2(1-x)^2\,dx = \left[-\frac{2(1-x)^3}{3}\right]_0^1 = 0 - \left(-\frac{2}{3}\right) = \frac{2}{3}.$$`,
          ],
          answer: r`$\dfrac{2}{3}$`,
          pitfalls: [
            r`Tentar separar as integrais quando há variáveis nos limites: aqui não dá para separar porque $y$ depende de $x$ e $z$ depende de $x$ e $y$.`,
          ],
          takeaway: r`A integral de dentro vai de superfície a superfície; depois, projete para $z=0$ e resolva como uma integral dupla comum.`,
        },
        {
          type: "checkpoint",
          question: r`Qual das integrais iteradas abaixo está montada com uma sequência de limites válida para $\iiint_E f(x,y,z)\,dz\,dy\,dx$?`,
          options: [
            {
              label: r`$\displaystyle\int_0^1\!\!\int_0^{x}\!\!\int_0^{x+y} f(x,y,z)\,dz\,dy\,dx$`,
              correct: true,
              feedback: r`Perfeito! A integral de fora ($dx$) tem só números ($0$ e $1$), a do meio ($dy$) depende só de $x$, e a de dentro ($dz$) depende de $x$ e $y$.`,
            },
            {
              label: r`$\displaystyle\int_0^y\!\!\int_0^1\!\!\int_0^{x+y} f(x,y,z)\,dz\,dy\,dx$`,
              feedback: r`Errado: a integral mais externa ($dx$) nunca pode ter $y$ no limite, senão sobraria $y$ na resposta final.`,
            },
            {
              label: r`$\displaystyle\int_0^1\!\!\int_0^{x+z}\!\!\int_0^{x+y} f(x,y,z)\,dz\,dy\,dx$`,
              feedback: r`Cuidado! A integral do meio é em $dy$, então seus limites não podem depender de $z$, porque $z$ já foi integrado na etapa de dentro.`,
            },
          ],
        },
      ],
    },
    {
      id: "cilindricas",
      title: "Coordenadas cilíndricas",
      blocks: [
        {
          type: "text",
          text: r`Quando o sólido é redondo em volta do eixo $z$ — como cilindros, cones e paraboloides —, tentar montar a sombra circular em coordenadas cartesianas gera raízes quadradas chatas do tipo $\pm\sqrt{R^2-x^2}$. As **coordenadas cilíndricas** resolvem isso trocando o plano $xy$ por coordenadas polares.`,
        },
        {
          type: "intuition",
          title: "Nada de novo: são polares no chão + altura z",
          text: r`Se você já domina coordenadas polares $(r,\theta)$ no plano, você já sabe cilíndricas $(r,\theta,z)$. Primeiro você localiza a sombra do ponto no plano $xy$ usando a distância ao eixo $z$ ($r\ge 0$) e o ângulo ($\theta$), e depois apenas sobe ou desce na vertical até a altura $z$.`,
        },
        {
          type: "formula",
          title: "Conversão e elemento de volume em cilíndricas",
          text: r`$$x=r\cos\theta\qquad y=r\sen\theta\qquad z=z\qquad x^2+y^2=r^2$$
$$dV=r\,dz\,dr\,d\theta$$
Onde $r\ge 0$ é a distância até o eixo $z$ (e **não** até a origem), $\theta\in[0,2\pi]$ dá a volta no plano $xy$, e o fator **$r$** vem da área polar $dA=r\,dr\,d\theta$ multiplicada pela altura $dz$.`,
        },
        {
          type: "recipe",
          title: "Como resolver uma integral em cilíndricas",
          steps: [
            r`**Reconheça o padrão:** aparece $x^2+y^2$ no sólido ou no integrando (cilindro $x^2+y^2=a^2$, cone $z=\sqrt{x^2+y^2}$, paraboloide $z=x^2+y^2$).`,
            r`**Traduza tudo para $r,\theta,z$:** substitua $x^2+y^2$ por $r^2$ e $x,y$ por $r\cos\theta, r\sen\theta$.`,
            r`**Monte $z$ por dentro (na maioria dos casos):** faça uma seta vertical da superfície inferior $z_{\text{inf}}(r,\theta)$ até a superior $z_{\text{sup}}(r,\theta)$.`,
            r`**Ache os limites de $r$ e $\theta$ na sombra:** descubra onde as superfícies se cruzam para saber até onde vai $r$, e lembre-se de multiplicar o integrando pelo **$r$** de $dV = r\,dz\,dr\,d\theta$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Integral em um cilindro",
          open: true,
          statement: r`Calcule $\displaystyle\iiint_E(x^2+y^2)\,dV$ no cilindro $r\le1$, $0\le z\le2$.`,
          understand: r`O domínio é um cilindro reto de raio $1$ e altura $2$ em torno do eixo $z$, e o integrando é $x^2+y^2 = r^2$. Em cilíndricas, todos os limites são constantes e a conta fica imediata.`,
          steps: [
            r`**Escreva os limites e converta o integrando:** o cilindro inteiro dá a volta completa ($0\le\theta\le 2\pi$), o raio vai de $0$ a $1$, e a altura de $0$ a $2$. Trocando $x^2+y^2=r^2$ e $dV=r\,dz\,dr\,d\theta$: $$\iiint_E(x^2+y^2)\,dV = \int_0^{2\pi}\!\!\int_0^1\!\!\int_0^2 r^2\cdot r\,dz\,dr\,d\theta = \int_0^{2\pi}\!\!\int_0^1\!\!\int_0^2 r^3\,dz\,dr\,d\theta.$$`,
            r`**Separe as três integrais** (os limites são constantes): $$\left(\int_0^{2\pi} d\theta\right)\left(\int_0^1 r^3\,dr\right)\left(\int_0^2 dz\right).$$`,
            r`**Resolva cada integral:** $$\int_0^{2\pi} d\theta = 2\pi, \qquad \int_0^1 r^3\,dr = \left[\frac{r^4}{4}\right]_0^1 = \frac{1}{4}, \qquad \int_0^2 dz = 2.$$`,
            r`**Multiplique tudo:** $$2\pi \cdot \frac{1}{4} \cdot 2 = \pi.$$`,
          ],
          answer: r`$\pi$`,
          pitfalls: [
            r`Esquecer o jacobiano $r$ e integrar $r^2$ em vez de $r^3$: isso daria $2\pi\cdot\frac{1}{3}\cdot 2 = \frac{4\pi}{3}$ (errado!).`,
          ],
          takeaway: r`Ao passar para cilíndricas, junte logo o $r$ do $dV$ com o integrando antes de começar a integrar.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Volume entre um cone e um plano",
          open: true,
          statement: r`Ache o volume do sólido $E$ limitado por baixo pelo cone $z=2\sqrt{x^2+y^2}$ e por cima pelo plano $z=6$.`,
          understand: r`Tanto o cone quanto o plano são simétricos ao redor do eixo $z$. Precisamos primeiro traduzir o cone para cilíndricas e depois igualar os dois valores de $z$ para descobrir o raio da base circular lá em cima.`,
          steps: [
            r`**Traduza as superfícies para cilíndricas:** o cone $z=2\sqrt{x^2+y^2}$ vira $z=2r$, e o teto continua $z=6$.`,
            r`**Ache a interseção (para descobrir o raio máximo):** igualando os dois $z$, temos $2r = 6 \implies r = 3$. Portanto, a sombra no plano $xy$ é o disco $0\le r\le 3$, $0\le\theta\le 2\pi$.`,
            r`**Monte a integral do volume** ($f=1$, com $dV=r\,dz\,dr\,d\theta$): $$V = \int_0^{2\pi}\!\!\int_0^3\!\!\int_{2r}^6 r\,dz\,dr\,d\theta.$$`,
            r`**Integre em $z$ por dentro** (lembrando que $r$ é constante em relação a $z$): $$\int_{2r}^6 r\,dz = r(6-2r) = 6r - 2r^2.$$`,
            r`**Integre em $r$ e depois em $\theta$:** $$\int_0^3 (6r-2r^2)\,dr = \left[3r^2 - \frac{2r^3}{3}\right]_0^3 = 27 - 18 = 9, \qquad V = \int_0^{2\pi} 9\,d\theta = 18\pi.$$`,
          ],
          answer: r`$18\pi$`,
          takeaway: r`Quando o sólido é delimitado por duas superfícies $z_1(r)$ e $z_2(r)$, iguale $z_1=z_2$ para achar o limite externo de $r$.`,
        },
        {
          type: "warning",
          text: r`Não confunda **$r$** com **$\rho$**! Em cilíndricas, $r=\sqrt{x^2+y^2}$ é a distância até o **eixo $z$** (só envolve $x$ e $y$). Se aparecer uma esfera $x^2+y^2+z^2=4$ dentro de um problema em cilíndricas, ela vira $r^2+z^2=4$, ou seja, $z$ varia de $-\sqrt{4-r^2}$ até $+\sqrt{4-r^2}$.`,
        },
        {
          type: "checkpoint",
          question: r`Como ficam a equação do paraboloide $z = 5 - x^2 - y^2$ e o elemento de volume $dV$ em coordenadas cilíndricas?`,
          options: [
            {
              label: r`$z = 5 - r^2$ e $dV = dz\,dr\,d\theta$`,
              feedback: r`Você traduziu a equação certinho ($x^2+y^2=r^2$), mas esqueceu do fator jacobiano $r$ obrigatório em $dV = r\,dz\,dr\,d\theta$.`,
            },
            {
              label: r`$z = 5 - r^2$ e $dV = r\,dz\,dr\,d\theta$`,
              correct: true,
              feedback: r`Isso mesmo! Como $x^2+y^2=r^2$, o paraboloide vira $z=5-r^2$, e o elemento de volume em cilíndricas sempre leva o fator $r$.`,
            },
            {
              label: r`$z = 5 - r$ e $dV = r\,dz\,dr\,d\theta$`,
              feedback: r`Atenção ao expoente: $\sqrt{x^2+y^2}=r$, mas $x^2+y^2=r^2$. Logo $5-(x^2+y^2)=5-r^2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "esfericas",
      title: "Coordenadas esféricas",
      blocks: [
        {
          type: "text",
          text: r`Se o sólido tem simetria em relação a um **ponto** (a origem) — como esferas, cascas esféricas ou cones com vértice na origem —, até as cilíndricas deixam raízes do tipo $\sqrt{a^2-r^2}$. As **coordenadas esféricas** $(\rho,\varphi,\theta)$ resolvem isso de vez, transformando esferas em simples intervalos de constantes.`,
        },
        {
          type: "intuition",
          title: "Um GPS em 3D saindo da origem",
          text: r`Para localizar um ponto saindo da origem $(0,0,0)$: **$\rho$** (rô) diz o quanto você anda em linha reta ($\rho\ge 0$); **$\varphi$** (fi) é o ângulo que o seu braço abre a partir do eixo $z$ positivo (pense na colatitude do globo: $\varphi=0$ é o Polo Norte, $\varphi=\pi/2$ é o Equador no plano $xy$, e $\varphi=\pi$ é o Polo Sul); e **$\theta$** é o mesmo giro horizontal de antes ao redor do eixo $z$.`,
        },
        {
          type: "formula",
          title: "Conversão e elemento de volume em esféricas",
          text: r`$$x=\rho\sen\varphi\cos\theta\qquad y=\rho\sen\varphi\sen\theta\qquad z=\rho\cos\varphi$$
$$x^2+y^2+z^2=\rho^2\qquad dV=\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$$`,
        },
        {
          type: "text",
          text: r`Você não precisa decorar as três fórmulas de conversão no escuro: no triângulo retângulo até o eixo $z$, a projeção vertical é $z=\rho\cos\varphi$ e a distância horizontal até o eixo $z$ é $r=\rho\sen\varphi$. Trocando $r$ nas polares $x=r\cos\theta$ e $y=r\sen\theta$, você recupera $x$ e $y$ na hora! E guarde estas três traduções clássicas:`,
        },
        {
          type: "list",
          items: [
            r`**Esfera de raio $a$ na origem:** $x^2+y^2+z^2=a^2 \iff \rho = a$.`,
            r`**Cone $z=\sqrt{x^2+y^2}$ ($z\ge 0$):** $\rho\cos\varphi = \rho\sen\varphi \iff \tg\varphi = 1 \iff \varphi = \dfrac{\pi}{4}$.`,
            r`**Semiespaço superior ($z\ge 0$):** todos os pontos acima do Equador têm $0\le \varphi \le \dfrac{\pi}{2}$.`,
          ],
        },
        {
          type: "compare",
          title: "Não confunda os dois ângulos: φ vs. θ",
          left: {
            label: "Ângulo φ (abertura a partir do eixo +z)",
            tone: "neutral",
            items: [
              r`Vai **somente de $0$ a $\pi$** ($0$ no eixo $+z$, $\frac{\pi}{2}$ no plano $xy$, $\pi$ no eixo $-z$).`,
              r`Fixar $\varphi=\text{constante}$ gera um **cone** com vértice na origem.`,
              r`Não dá a volta completa — quem faz isso é $\theta$.`,
            ],
          },
          right: {
            label: "Ângulo θ (giro no plano xy)",
            tone: "neutral",
            items: [
              r`Vai de **$0$ a $2\pi$** para dar a volta completa ao redor do eixo $z$.`,
              r`É exatamente o mesmo $\theta$ das coordenadas polares e cilíndricas.`,
              r`No primeiro octante ($x,y,z\ge 0$), temos $0\le\theta\le\frac{\pi}{2}$ e $0\le\varphi\le\frac{\pi}{2}$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`O fator jacobiano $\rho^2\sen\varphi$ é **obrigatório**, assim como o $r$ nas polares e cilíndricas. Além disso, **$\varphi$ só vai até $\pi$**, nunca até $2\pi$ — se você integrar $\varphi$ de $0$ a $2\pi$ junto com $\theta$ de $0$ a $2\pi$, vai cobrir a esfera duas vezes e dobrar a resposta!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Volume da bola de raio a",
          open: true,
          statement: r`Ache o volume da bola de raio $a$.`,
          understand: r`A bola sólida centrada na origem de raio $a$ é dada por $0\le \rho\le a$. Como queremos a bola inteira, $\varphi$ varre do Polo Norte ao Polo Sul ($0\le\varphi\le\pi$) e $\theta$ dá a volta completa ($0\le\theta\le 2\pi$).`,
          steps: [
            r`**Monte a integral do volume** ($f=1$, com $dV=\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$): $$V = \int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^a \rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta.$$`,
            r`**Separe nas três integrais simples** (todos os limites são constantes e o integrando fatora em $\rho$ e $\varphi$): $$V = \left(\int_0^{2\pi} d\theta\right)\left(\int_0^\pi \sen\varphi\,d\varphi\right)\left(\int_0^a \rho^2\,d\rho\right).$$`,
            r`**Calcule cada fator:** $$\int_0^{2\pi} d\theta = 2\pi, \qquad \int_0^\pi \sen\varphi\,d\varphi = \Big[-\cos\varphi\Big]_0^\pi = -(-1) - (-1) = 2, \qquad \int_0^a \rho^2\,d\rho = \left[\frac{\rho^3}{3}\right]_0^a = \frac{a^3}{3}.$$`,
            r`**Multiplique os três resultados:** $$V = 2\pi \cdot 2 \cdot \frac{a^3}{3} = \frac{4}{3}\pi a^3.$$`,
          ],
          answer: r`$\dfrac43\pi a^3$`,
          takeaway: r`Na esfera inteira, a dupla de ângulos $\int_0^{2\pi}\int_0^\pi \sen\varphi\,d\varphi\,d\theta$ sempre vale $4\pi$ (a área da esfera unitária).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 6 — Casca esférica no primeiro octante",
          open: true,
          statement: r`Calcule $\displaystyle\iiint_E z\,dV$, onde $E$ é a casca esférica $1\le x^2+y^2+z^2\le 4$ no primeiro octante ($x\ge 0$, $y\ge 0$, $z\ge 0$).`,
          understand: r`A desigualdade $1\le x^2+y^2+z^2\le 4$ significa $1\le \rho^2\le 4$, isto é, $1\le \rho\le 2$. Estar no primeiro octante restringe a sombra $xy$ ao primeiro quadrante ($0\le\theta\le\frac{\pi}{2}$) e a altura para cima do Equador ($0\le\varphi\le\frac{\pi}{2}$).`,
          steps: [
            r`**Troque $z$ e $dV$ para esféricas:** como $z=\rho\cos\varphi$ e $dV=\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$, o integrando completo fica: $$z\,dV = (\rho\cos\varphi)\cdot(\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta) = \rho^3\sen\varphi\cos\varphi\,d\rho\,d\varphi\,d\theta.$$`,
            r`**Monte e separe a integral com os limites do primeiro octante:** $$\iiint_E z\,dV = \left(\int_0^{\pi/2} d\theta\right)\left(\int_0^{\pi/2} \sen\varphi\cos\varphi\,d\varphi\right)\left(\int_1^2 \rho^3\,d\rho\right).$$`,
            r`**Resolva cada pedaço** (na integral de $\varphi$, faça $u=\sen\varphi$, $du=\cos\varphi\,d\varphi$): $$\int_0^{\pi/2} d\theta = \frac{\pi}{2}, \qquad \int_0^{\pi/2} \sen\varphi\cos\varphi\,d\varphi = \left[\frac{\sen^2\varphi}{2}\right]_0^{\pi/2} = \frac{1}{2}, \qquad \int_1^2 \rho^3\,d\rho = \left[\frac{\rho^4}{4}\right]_1^2 = \frac{16-1}{4} = \frac{15}{4}.$$`,
            r`**Multiplique tudo:** $$\frac{\pi}{2}\cdot\frac{1}{2}\cdot\frac{15}{4} = \frac{15\pi}{16}.$$`,
          ],
          answer: r`$\dfrac{15\pi}{16}$`,
          pitfalls: [
            r`Esquecer de converter o integrando $z$ para $\rho\cos\varphi$ ou de multiplicá-lo pelo $\rho^2\sen\varphi$ do $dV$ (ao todo aparece $\rho^3$).`,
          ],
          takeaway: r`Sempre traduza **todo** o integrando ($x$, $y$, $z$) E o elemento $dV$ antes de começar a integrar.`,
        },
        {
          type: "recipe",
          title: "Guia rápido de prova: qual sistema escolher?",
          steps: [
            r`**Cartesianas ($dx\,dy\,dz$):** caixas, planos inclinados, tetraedros e prismas.`,
            r`**Cilíndricas ($r\,dz\,dr\,d\theta$):** cilindros, paraboloides ($z=x^2+y^2$) ou regiões onde $x^2+y^2$ aparece sem $z^2$.`,
            r`**Esféricas ($\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$):** esferas ($x^2+y^2+z^2=a^2$), cascas esféricas e cones com vértice na origem.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Queremos integrar sobre o **hemisfério superior** ($z\ge 0$) da bola de raio $3$ centrada na origem. Quais são os limites em esféricas?`,
          options: [
            {
              label: r`$0\le\rho\le 3$, $\;0\le\varphi\le\dfrac{\pi}{2}$, $\;0\le\theta\le 2\pi$`,
              correct: true,
              feedback: r`Exato! $\varphi$ vai só até $\frac{\pi}{2}$ (do Polo Norte até o plano $xy$), enquanto $\theta$ dá a volta completa de $0$ a $2\pi$ para pegar toda a metade superior.`,
            },
            {
              label: r`$0\le\rho\le 3$, $\;0\le\varphi\le\pi$, $\;0\le\theta\le\pi$`,
              feedback: r`Quase, mas isso corta a bola na vertical ($y\ge 0$) e não na horizontal ($z\ge 0$). Para pegar só a metade de cima, quem para em $\frac{\pi}{2}$ é $\varphi$.`,
            },
            {
              label: r`$0\le\rho\le 3$, $\;0\le\varphi\le 2\pi$, $\;0\le\theta\le\dfrac{\pi}{2}$`,
              feedback: r`Os papéis foram trocados (e $\varphi$ nunca passa de $\pi$): $\varphi\in[0,\frac{\pi}{2}]$ controla a altura acima do plano $xy$, e $\theta\in[0,2\pi]$ dá a volta completa.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^1\!\!\int_0^1(x+y+z)\,dx\,dy\,dz$.`,
        hint: r`Cada parcela dá $\frac12$.`,
        steps: [r`$\frac12+\frac12+\frac12$.`],
        answer: r`$\dfrac32$`,
      },
      {
        statement: r`Ache o volume do tetraedro $x,y,z\ge0$, $x+y+z\le1$.`,
        hint: r`$\displaystyle\int_0^1\!\!\int_0^{1-x}\!\!\int_0^{1-x-y}dz\,dy\,dx$.`,
        steps: [r`Por dentro: $1-x-y$. Depois: $\frac{(1-x)^2}2$. Por fim: $\displaystyle\int_0^1\frac{(1-x)^2}2\,dx$.`],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^z\!\!\int_0^ydx\,dy\,dz$.`,
        hint: r`De dentro para fora.`,
        steps: [r`$\displaystyle\int_0^1\!\!\int_0^zy\,dy\,dz=\int_0^1\frac{z^2}2\,dz$.`],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Escreva o ponto $(1,1,\sqrt2)$ em coordenadas esféricas.`,
        hint: r`$\rho=\sqrt{x^2+y^2+z^2}$ e $\cos\varphi=\frac z\rho$.`,
        steps: [
          r`$\rho=\sqrt{1+1+2}=2$ e $\cos\varphi=\frac{\sqrt2}2$, logo $\varphi=\frac\pi4$.`,
          r`$\tg\theta=1$ no 1º quadrante: $\theta=\frac\pi4$.`,
        ],
        answer: r`$\rho=2$, $\varphi=\dfrac\pi4$, $\theta=\dfrac\pi4$`,
      },
    ],
    [
      {
        statement: r`Ache o volume entre o paraboloide $z=x^2+y^2$ e o plano $z=4$.`,
        hint: r`Cilíndricas: $z$ de $r^2$ a $4$, com $r$ até $2$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^2(4-r^2)r\,dr\,d\theta=2\pi(8-4)$.`],
        answer: r`$8\pi$`,
      },
      {
        statement: r`Calcule $\displaystyle\iiint_B(x^2+y^2+z^2)\,dV$ na bola de raio $1$.`,
        hint: r`Em esféricas, o integrando é $\rho^2$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^1\rho^4\sen\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot2\cdot\frac15$.`],
        answer: r`$\dfrac{4\pi}5$`,
      },
      {
        statement: r`Ache a massa do cubo $[0,1]^3$ com densidade $\rho=xyz$.`,
        hint: r`O integrando se separa.`,
        steps: [r`$\left(\frac12\right)^3$.`],
        answer: r`$\dfrac18$`,
      },
    ],
    [
      {
        statement: r`Ache o volume acima do cone $z=\sqrt{x^2+y^2}$ e dentro da esfera $x^2+y^2+z^2=2$.`,
        hint: r`Esféricas: o cone é $\varphi=\frac\pi4$ e a esfera, $\rho=\sqrt2$.`,
        steps: [
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^{\sqrt2}\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta=2\pi\left(1-\frac{\sqrt2}2\right)\frac{2\sqrt2}3$.`,
          r`Simplificando: $2\pi\cdot\dfrac{2\sqrt2-2}3$.`,
        ],
        answer: r`$\dfrac{4\pi\left(\sqrt2-1\right)}{3}$`,
      },
      {
        statement: r`Calcule $\displaystyle\iiint_Ez\,dV$ no cilindro $x^2+y^2\le1$, $0\le z\le3$.`,
        hint: r`Cilíndricas; a base tem área $\pi$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^1\!\!\int_0^3z\,r\,dz\,dr\,d\theta=2\pi\cdot\frac12\cdot\frac92$.`],
        answer: r`$\dfrac{9\pi}2$`,
      },
      {
        statement: r`Ache a altura do centro de massa da meia bola sólida $x^2+y^2+z^2\le1$, $z\ge0$, com densidade constante.`,
        hint: r`$\bar z=\frac1V\iiint z\,dV$, com $V=\frac{2\pi}3$.`,
        steps: [
          r`$\displaystyle\iiint z\,dV=\int_0^{2\pi}\!\!\int_0^{\pi/2}\!\!\int_0^1\rho\cos\varphi\cdot\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot\frac12\cdot\frac14=\frac\pi4$.`,
          r`$\bar z=\dfrac{\pi/4}{2\pi/3}$.`,
        ],
        answer: r`$\bar z=\dfrac38$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\iiint_Be^{(x^2+y^2+z^2)^{3/2}}\,dV$ na bola de raio $1$.`,
        hint: r`Esféricas; depois, $u=\rho^3$.`,
        steps: [
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^1e^{\rho^3}\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta=4\pi\int_0^1e^{\rho^3}\rho^2\,d\rho$.`,
          r`$\displaystyle\int_0^1e^{\rho^3}\rho^2\,d\rho=\frac{e-1}3$.`,
        ],
        answer: r`$\dfrac{4\pi(e-1)}{3}$`,
      },
      {
        statement: r`Ache o volume dentro da esfera $x^2+y^2+z^2=4$ e fora do cilindro $x^2+y^2=1$.`,
        hint: r`Cilíndricas: $r$ de $1$ a $2$, e $z$ de $-\sqrt{4-r^2}$ a $\sqrt{4-r^2}$.`,
        steps: [
          r`$V=\displaystyle\int_0^{2\pi}\!\!\int_1^22\sqrt{4-r^2}\,r\,dr\,d\theta$.`,
          r`$\displaystyle\int_1^2\sqrt{4-r^2}\,r\,dr=\left[-\frac{(4-r^2)^{3/2}}3\right]_1^2=\sqrt3$, logo $V=2\pi\cdot2\sqrt3$.`,
        ],
        answer: r`$4\sqrt3\,\pi$`,
      },
      {
        statement: r`Reescreva $\displaystyle\int_0^1\!\!\int_0^x\!\!\int_0^yf\,dz\,dy\,dx$ com $x$ por dentro e $z$ por fora.`,
        hint: r`A região é $0\le z\le y\le x\le1$.`,
        steps: [
          r`Fixando $z$: $y$ vai de $z$ a $1$, e para cada $y$, $x$ vai de $y$ a $1$.`,
        ],
        answer: r`$\displaystyle\int_0^1\!\!\int_z^1\!\!\int_y^1f\,dx\,dy\,dz$`,
      },
    ],
  ],
  moreTopics: [],
};
