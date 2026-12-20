import type { Lesson } from "../types";

/** Cálculo 3 (UFRJ): superfícies e integrais de superfície, aulas 12 a 15. */
const r = String.raw;

export const parametrizacaoSuperficies: Lesson = {
  slug: "parametrizacao-de-superficies",
  title: "Parametrização de Superfícies",
  summary:
    "Descrever superfícies por dois parâmetros, achar o vetor normal e calcular áreas.",
  goals: [
    "Parametrizar planos, gráficos, cilindros, cones e esferas",
    "Calcular o vetor normal r_u × r_v",
    "Calcular a área de uma superfície",
  ],
  sections: [
    {
      id: "ideia",
      title: "Dois parâmetros: como descrever uma superfície",
      blocks: [
        {
          type: "text",
          text: r`Em Cálculo 2 e no início de Cálculo 3, você descreveu **curvas** no espaço com **um** único parâmetro $t$, porque sobre um fio você só consegue andar em uma direção (para frente ou para trás). Já sobre uma **superfície** — como uma folha dobrada, um cone ou a casca de uma bola — você tem **dois** graus de liberdade independentes (tipo "norte-sul" e "leste-oeste"). Por isso, parametrizar uma superfície $S$ exige **dois parâmetros**, geralmente chamados de $u$ e $v$.`,
        },
        {
          type: "intuition",
          title: "Pense em deformar um pedaço de papel plano",
          text: r`Imagine uma região $D$ plana no plano $uv$ (um retângulo ou um disco, por exemplo). A parametrização $\mathbf r(u,v)$ é a regra que pega cada ponto $(u,v)\in D$ e o coloca em uma posição $(x,y,z)$ no espaço 3D — como se você dobrasse, curvasse ou esticasse o papel até moldar a superfície $S$, cobrindo-a inteira uma única vez.`,
        },
        {
          type: "formula",
          title: "Parametrização de uma superfície S",
          text: r`$$\mathbf r(u,v) = \big(x(u,v),\; y(u,v),\; z(u,v)\big), \qquad (u,v)\in D$$ Aqui, $(u,v)$ são os dois parâmetros livres e $D$ é o **domínio dos parâmetros** no plano, cujas desigualdades definem exatamente onde a superfície começa e termina.`,
        },
        {
          type: "recipe",
          title: "As 5 parametrizações clássicas (e como achar o domínio D)",
          steps: [
            r`**Gráfico $z=f(x,y)$:** use as próprias variáveis da base como parâmetros: $\mathbf r(x,y)=(x,\ y,\ f(x,y))$. O domínio $D$ é a "sombra" (projeção) da superfície no plano $xy$.`,
            r`**Plano $ax+by+cz=d$:** é um gráfico disfarçado! Isole uma das variáveis (a que tiver coeficiente mais simples, em geral $z$) e use as outras duas como parâmetros. O domínio $D$ vem das restrições do enunciado (ex.: primeiro octante ou dentro de um cilindro).`,
            r`**Cilindro $x^2+y^2=R^2$ (raio $R$ fixo):** em cada altura $z$, o corte é uma circunferência de raio $R$, então o ângulo $\theta$ e a altura $z$ variam livremente: $\mathbf r(\theta,z)=(R\cos\theta,\ R\sen\theta,\ z)$, com $0\le\theta\le2\pi$ e $z$ entre os cortes dados.`,
            r`**Cone $z=\sqrt{x^2+y^2}$:** aqui o raio da circunferência cresce junto com a altura ($r=z$). Você pode usar $\mathbf r(r,\theta)=(r\cos\theta,\ r\sen\theta,\ r)$ com $r\ge0$ e $0\le\theta\le2\pi$ (o que evita raízes quadradas chatas no domínio circular).`,
            r`**Esfera de raio $a$ ($x^2+y^2+z^2=a^2$):** use os dois ângulos das coordenadas esféricas com raio fixo $\rho=a$: $\mathbf r(\varphi,\theta)=(a\sen\varphi\cos\theta,\ a\sen\varphi\sen\theta,\ a\cos\varphi)$, onde $\varphi\in[0,\pi]$ mede a inclinação a partir do polo norte (eixo $z$ positivo) e $\theta\in[0,2\pi]$ dá a volta completa em torno do eixo $z$.`,
          ],
        },
        {
          type: "compare",
          title: "Usar (x, y) direto vs. Trocar para coordenadas polares/cilíndricas",
          left: {
            label: "Use (x, y) direto quando...",
            tone: "good",
            items: [
              r`A superfície é um plano ou gráfico simples sobre um retângulo ou triângulo.`,
              r`As equações não têm $x^2+y^2$ nem raízes $\sqrt{x^2+y^2}$.`,
            ],
          },
          right: {
            label: "Use (r, θ) ou (φ, θ) quando...",
            tone: "good",
            items: [
              r`Aparecer simetria circular ($x^2+y^2$), como em cilindros, cones, paraboloides ou esferas.`,
              r`Em $z=f(x,y)$, a sombra $D$ for um disco ou anel circular.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Parametrizando um cone recortado",
          open: true,
          statement: r`Parametrize a parte do cone $z=\sqrt{x^2+y^2}$ que fica entre os planos $z=1$ e $z=3$.`,
          understand: r`Como há simetria em volta do eixo $z$ ($x^2+y^2$ dentro da raiz), usar $(x,y)$ deixaria a raiz na coordenada $z$ e um domínio em forma de anel. Trocando $x$ e $y$ por coordenadas polares $(r,\theta)$, tudo fica limpo.`,
          steps: [
            r`**Escreva $x,y,z$ em função de $r$ e $\theta$:** tomando $x=r\cos\theta$ e $y=r\sen\theta$ (com $r\ge0$), a equação do cone vira $$z=\sqrt{r^2\cos^2\theta+r^2\sen^2\theta}=\sqrt{r^2}=r.$$ Logo, $\mathbf r(r,\theta)=(r\cos\theta,\ r\sen\theta,\ r)$.`,
            r`**Descubra os limites de $r$ pelos cortes em $z$:** como no cone vale $z=r$, a condição $1\le z\le 3$ vira imediatamente $1\le r\le 3$.`,
            r`**Descubra os limites de $\theta$:** o enunciado não restringiu o ângulo em volta do eixo $z$ (não falou "primeiro octante" nem "$y\ge0$"), então damos a volta inteira: $0\le\theta\le 2\pi$.`,
          ],
          answer: r`$\mathbf r(r,\theta)=(r\cos\theta,\ r\sen\theta,\ r)$, com $1\le r\le 3$ e $0\le\theta\le 2\pi$`,
          takeaway: r`Em superfícies de revolução em torno do eixo $z$, parametrizar com $(r,\theta)$ transforma raízes $\sqrt{x^2+y^2}$ em um simples $r$.`,
        },
        {
          type: "checkpoint",
          question: r`Queremos parametrizar apenas o **hemisfério superior** da esfera $x^2+y^2+z^2=9$ (onde $z\ge0$), usando $\mathbf r(\varphi,\theta)=(3\sen\varphi\cos\theta,\ 3\sen\varphi\sen\theta,\ 3\cos\varphi)$. Quais devem ser os limites de $\varphi$ e $\theta$?`,
          options: [
            {
              label: r`$0\le\varphi\le\dfrac{\pi}{2}$ e $0\le\theta\le2\pi$`,
              correct: true,
              feedback: r`Perfeito! $\varphi=0$ é o polo norte ($z=3$), $\varphi=\pi/2$ é o equador ($z=0$), e $\theta$ de $0$ a $2\pi$ dá a volta completa na cúpula.`,
            },
            {
              label: r`$0\le\varphi\le\pi$ e $0\le\theta\le\pi$`,
              feedback: r`Cuidado com quem faz o quê: $\varphi\in[0,\pi]$ desce do polo norte até o polo sul (pegando $z<0$ também!), enquanto $\theta\in[0,\pi]$ só pega metade da volta (o lado $y\ge0$).`,
            },
            {
              label: r`$-\dfrac{\pi}{2}\le\varphi\le\dfrac{\pi}{2}$ e $0\le\theta\le2\pi$`,
              feedback: r`Atenção à convenção esférica padrão: $\varphi$ é medido a partir do eixo $z$ positivo (sempre $\varphi\ge0$). Para $z=3\cos\varphi\ge0$, queremos $\cos\varphi\ge0$ dentro de $[0,\pi]$, isto é, $0\le\varphi\le\pi/2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "normal",
      title: "Vetor normal e elemento de área",
      blocks: [
        {
          type: "text",
          text: r`Agora que sabemos descrever a superfície com $\mathbf r(u,v)$, queremos medir sua **área** e encontrar seu **vetor normal**. Se você fixar $v$ e variar só $u$, o ponto anda sobre uma curva da superfície com vetor velocidade $\mathbf r_u=\frac{\partial\mathbf r}{\partial u}$, que é **tangente** à superfície. Da mesma forma, variando só $v$, temos o segundo vetor tangente $\mathbf r_v=\frac{\partial\mathbf r}{\partial v}$.`,
        },
        {
          type: "intuition",
          title: "Por que o módulo de r_u × r_v mede a área?",
          text: r`Um retangulinho minúsculo no plano $uv$, de lados $du$ e $dv$, é levado pela parametrização para um paralelogramo curvo minúsculo sobre a superfície $S$, cujos lados são aproximadamente os vetores $\mathbf r_u\,du$ e $\mathbf r_v\,dv$. Da Geometria Analítica, duas coisas acontecem de uma vez só com o produto vetorial $\mathbf r_u\times\mathbf r_v$: **a direção** é perpendicular aos dois vetores tangentes (logo, é um **vetor normal** à superfície), e **o módulo** $|\mathbf r_u\times\mathbf r_v|\,du\,dv$ é a área desse paralelogramo — o "fator de esticamento" de $D$ para $S$.`,
        },
        {
          type: "formula",
          title: "Elemento de área e área de S",
          text: r`$$dS = |\mathbf r_u\times\mathbf r_v|\,du\,dv \qquad\text{e}\qquad \text{Área}(S) = \iint_D |\mathbf r_u\times\mathbf r_v|\,du\,dv$$`,
        },
        {
          type: "text",
          text: r`Na prática, calcular $\mathbf r_u\times\mathbf r_v$ do zero toda vez funciona sempre, mas vale guardar os três **atalhos clássicos** (que vêm direto dessa mesma fórmula):`,
        },
        {
          type: "formula",
          title: "Atalhos prontos para dS",
          text: r`**1. Gráfico $z=f(x,y)$** com $\mathbf r(x,y)=(x,y,f(x,y))$:
$$\mathbf r_x\times\mathbf r_y = (-f_x,\ -f_y,\ 1), \qquad dS = \sqrt{1+f_x^2+f_y^2}\,dA$$
**2. Esfera de raio $a$** com $\mathbf r(\varphi,\theta)=(a\sen\varphi\cos\theta,a\sen\varphi\sen\theta,a\cos\varphi)$:
$$|\mathbf r_\varphi\times\mathbf r_\theta| = a^2\sen\varphi \implies dS = a^2\sen\varphi\,d\varphi\,d\theta$$
**3. Cilindro de raio $R$** com $\mathbf r(\theta,z)=(R\cos\theta,R\sen\theta,z)$:
$$|\mathbf r_\theta\times\mathbf r_z| = R \implies dS = R\,d\theta\,dz$$`,
        },
        {
          type: "warning",
          text: r`Cuidado ao montar o determinante $3\times3$ de $\mathbf r_u\times\mathbf r_v$: a segunda componente ($\mathbf j$) sempre ganha um **sinal de menos**! Além disso, trocar a ordem ($\mathbf r_v\times\mathbf r_u$) inverte o sentido do vetor normal, mas não muda o módulo $|\mathbf r_u\times\mathbf r_v|$ usado na área.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Área de um pedaço de plano (usando gráfico)",
          open: true,
          statement: r`Ache a área do pedaço do plano $z=3x+4y$ que fica acima do disco $x^2+y^2\le 1$.`,
          understand: r`A superfície já está isolada como gráfico $z=f(x,y)$ com $f(x,y)=3x+4y$, e a "sombra" no plano $xy$ é o disco unitário $D=\{(x,y):x^2+y^2\le 1\}$. Podemos usar diretamente o atalho de gráfico para $dS$.`,
          steps: [
            r`**Calcule as derivadas parciais de $f(x,y)=3x+4y$:** $$f_x = 3 \qquad\text{e}\qquad f_y = 4.$$`,
            r`**Monte o elemento de área $dS$:** $$dS = \sqrt{1+f_x^2+f_y^2}\,dA = \sqrt{1+3^2+4^2}\,dA = \sqrt{1+9+16}\,dA = \sqrt{26}\,dA.$$`,
            r`**Integre sobre a sombra $D$:** como $\sqrt{26}$ é constante (o plano tem a mesma inclinação em todo ponto!), ela sai da integral, sobrando apenas a área do disco unitário: $$\text{Área}(S) = \iint_D \sqrt{26}\,dA = \sqrt{26}\iint_D 1\,dA = \sqrt{26}\cdot \pi(1)^2 = \pi\sqrt{26}.$$`,
          ],
          answer: r`$\pi\sqrt{26}$`,
          takeaway: r`Para qualquer pedaço de plano $z=ax+by+c$, o fator $\sqrt{1+a^2+b^2}$ é constante: a área inclinada é simplesmente $\sqrt{1+a^2+b^2}$ vezes a área da sombra no plano $xy$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Área pela conta completa do produto vetorial",
          open: true,
          statement: r`Calcule a área do cone $z=\sqrt{x^2+y^2}$ abaixo do plano $z=2$, usando a parametrização $\mathbf r(r,\theta)=(r\cos\theta,\ r\sen\theta,\ r)$.`,
          understand: r`Aqui o cone tem bico em $(0,0,0)$ e domínio $0\le r\le 2$, $0\le\theta\le 2\pi$. Vamos calcular $\mathbf r_r\times\mathbf r_\theta$ passo a passo para ver o método geral funcionando na prática.`,
          steps: [
            r`**Derive $\mathbf r(r,\theta)=(r\cos\theta,\ r\sen\theta,\ r)$ em relação a $r$ e a $\theta$:** $$\mathbf r_r = (\cos\theta,\ \sen\theta,\ 1), \qquad \mathbf r_\theta = (-r\sen\theta,\ r\cos\theta,\ 0).$$`,
            r`**Calcule o produto vetorial $\mathbf r_r\times\mathbf r_\theta$:** $$\mathbf r_r\times\mathbf r_\theta = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k \\ \cos\theta & \sen\theta & 1 \\ -r\sen\theta & r\cos\theta & 0\end{vmatrix} = \big(0 - r\cos\theta,\ -(0 - (-r\sen\theta)),\ r\cos^2\theta + r\sen^2\theta\big).$$ Usando $\cos^2\theta+\sen^2\theta=1$, obtemos: $$\mathbf r_r\times\mathbf r_\theta = (-r\cos\theta,\ -r\sen\theta,\ r).$$`,
            r`**Calcule o módulo (com $r\ge0$):** $$|\mathbf r_r\times\mathbf r_\theta| = \sqrt{(-r\cos\theta)^2+(-r\sen\theta)^2+r^2} = \sqrt{r^2(\cos^2\theta+\sen^2\theta)+r^2} = \sqrt{2r^2} = r\sqrt{2}.$$`,
            r`**Integre sobre $D=\{0\le r\le 2,\ 0\le\theta\le 2\pi\}$:** $$\text{Área}(S) = \int_0^{2\pi}\!\!\int_0^2 r\sqrt{2}\,dr\,d\theta = \sqrt{2}\cdot 2\pi \cdot \left[\frac{r^2}{2}\right]_0^2 = 2\pi\sqrt{2}\cdot 2 = 4\pi\sqrt{2}.$$`,
          ],
          answer: r`$4\pi\sqrt{2}$`,
          pitfalls: [
            r`Errar o sinal da componente $\mathbf j$: $-(0 - (-r\sen\theta)) = -r\sen\theta$.`,
            r`Esquecer de tirar a raiz da soma dos quadrados: $\sqrt{r^2+r^2}=r\sqrt{2}$, e não $2r$.`,
          ],
          takeaway: r`Repare que a fórmula de ensino médio para área lateral do cone ($\pi R g$, com $R=2$ e geratriz $g=\sqrt{2^2+2^2}=2\sqrt{2}$) dá exatamente $4\pi\sqrt{2}$ — ótima forma de conferir o resultado!`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o elemento de área $dS$ da lateral do cilindro de raio $3$, parametrizado por $\mathbf r(\theta,z)=(3\cos\theta,\ 3\sen\theta,\ z)$?`,
          options: [
            {
              label: r`$dS = d\theta\,dz$`,
              feedback: r`Faltou o raio do cilindro! Como $\mathbf r_\theta=(-3\sen\theta,3\cos\theta,0)$ e $\mathbf r_z=(0,0,1)$, o produto vetorial tem módulo $3$, não $1$.`,
            },
            {
              label: r`$dS = 3\,d\theta\,dz$`,
              correct: true,
              feedback: r`Exato! Um retangulinho de lados $d\theta$ e $dz$ vira na lateral do cilindro um retângulo de arco $3\,d\theta$ por altura $dz$, então sua área é $3\,d\theta\,dz$.`,
            },
            {
              label: r`$dS = 3\,r\,dr\,d\theta$`,
              feedback: r`Cuidado para não confundir com coordenadas polares no plano: na lateral do cilindro o raio é fixo ($R=3$, não varia $r$) e quem varia é a altura $z$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Parametrize a parte do plano $x+y+z=1$ que está no primeiro octante.`,
        hint: r`Isole $z$.`,
        understand: r`O plano é o gráfico de $z=1-x-y$; os parâmetros são $x$ e $y$, presos à sombra no plano $xy$.`,
        steps: [
          r`$\mathbf r(x,y)=(x,\ y,\ 1-x-y)$.`,
          r`No primeiro octante, $x,y\ge0$ e $z\ge0$, ou seja, $x+y\le1$.`,
        ],
        answer: r`$\mathbf r(x,y)=(x,y,1-x-y)$, com $x\ge0$, $y\ge0$, $x+y\le1$`,
        takeaway: r`**Plano:** isole uma variável; o domínio é a projeção.`,
      },
      {
        statement: r`Parametrize o cilindro $x^2+y^2=9$ entre $z=0$ e $z=5$.`,
        hint: r`Ângulo e altura.`,
        understand: r`Em cada altura o corte é uma circunferência de raio $3$.`,
        steps: [
          r`$\mathbf r(\theta,z)=(3\cos\theta,\ 3\sen\theta,\ z)$, com $0\le\theta\le2\pi$ e $0\le z\le5$.`,
        ],
        answer: r`$\mathbf r(\theta,z)=(3\cos\theta,3\sen\theta,z)$, $0\le\theta\le2\pi$, $0\le z\le5$`,
        takeaway: r`**Cilindro:** $\theta$ dá a volta, $z$ dá a altura.`,
      },
    ],
    [
      {
        statement: r`Para o cone $\mathbf r(r,\theta)=(r\cos\theta,\ r\sen\theta,\ r)$, calcule $\mathbf r_r\times\mathbf r_\theta$ e $|\mathbf r_r\times\mathbf r_\theta|$.`,
        hint: r`Determinante com $\mathbf i,\mathbf j,\mathbf k$ na primeira linha.`,
        understand: r`Normal = produto vetorial das duas derivadas.`,
        steps: [
          r`$\mathbf r_r=(\cos\theta,\sen\theta,1)$ e $\mathbf r_\theta=(-r\sen\theta,\ r\cos\theta,\ 0)$.`,
          r`$\mathbf r_r\times\mathbf r_\theta=(0-r\cos\theta,\ -r\sen\theta-0,\ r\cos^2\theta+r\sen^2\theta)=(-r\cos\theta,\ -r\sen\theta,\ r)$.`,
          r`Módulo: $\sqrt{r^2+r^2}=r\sqrt2$.`,
        ],
        answer: r`$(-r\cos\theta,-r\sen\theta,r)$, de módulo $r\sqrt2$`,
        pitfalls: [r`Errar o sinal do componente do meio no produto vetorial.`],
        takeaway: r`**$dS$ no cone:** $\sqrt2\,r\,dr\,d\theta$.`,
      },
      {
        statement: r`Calcule a área do paraboloide $z=x^2+y^2$ abaixo do plano $z=1$.`,
        hint: r`$dS=\sqrt{1+4x^2+4y^2}\,dA$ e polares.`,
        understand: r`Gráfico sobre o disco $x^2+y^2\le1$.`,
        steps: [
          r`$f_x=2x$, $f_y=2y$: $dS=\sqrt{1+4r^2}\,r\,dr\,d\theta$.`,
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^1\sqrt{1+4r^2}\,r\,dr\,d\theta=2\pi\cdot\frac1{12}\big[(1+4r^2)^{3/2}\big]_0^1$.`,
          r`$=\dfrac\pi6\big(5\sqrt5-1\big)$.`,
        ],
        answer: r`$\dfrac\pi6\left(5\sqrt5-1\right)$`,
        takeaway: r`**Área de gráfico:** $\iint\sqrt{1+f_x^2+f_y^2}\,dA$.`,
      },
    ],
    [
      {
        statement: r`Mostre que a área da esfera de raio $a$ é $4\pi a^2$.`,
        hint: r`$|\mathbf r_\varphi\times\mathbf r_\theta|=a^2\sen\varphi$.`,
        understand: r`Integre o elemento de área da esfera em todos os ângulos.`,
        steps: [
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^\pi a^2\sen\varphi\,d\varphi\,d\theta=a^2\cdot2\pi\cdot2=4\pi a^2$.`,
        ],
        answer: r`$4\pi a^2$`,
        takeaway: r`**Esfera:** $dS=a^2\sen\varphi\,d\varphi\,d\theta$.`,
      },
      {
        statement: r`Calcule a área da parte do cilindro $x^2+y^2=1$ entre $z=0$ e $z=x+2$.`,
        hint: r`No cilindro unitário, $dS=d\theta\,dz$.`,
        understand: r`A altura varia com $\theta$: vai de $0$ até $\cos\theta+2$.`,
        steps: [
          r`$\mathbf r=(\cos\theta,\sen\theta,z)$ e $|\mathbf r_\theta\times\mathbf r_z|=1$.`,
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{\cos\theta+2}dz\,d\theta=\int_0^{2\pi}(\cos\theta+2)\,d\theta=4\pi$.`,
        ],
        answer: r`$4\pi$`,
        takeaway: r`**Limites variáveis** aparecem em superfícies também: desenhe.`,
      },
    ],
    [
      {
        statement: r`Ache a equação do plano tangente à superfície $\mathbf r(u,v)=(u,\ v,\ u^2+v^2)$ no ponto $(1,1,2)$.`,
        hint: r`O normal é $\mathbf r_u\times\mathbf r_v$ em $u=v=1$.`,
        understand: r`O plano tangente passa pelo ponto e é perpendicular ao normal.`,
        steps: [
          r`$\mathbf r_u=(1,0,2u)$ e $\mathbf r_v=(0,1,2v)$; $\mathbf r_u\times\mathbf r_v=(-2u,-2v,1)$.`,
          r`Em $(1,1)$: $\mathbf n=(-2,-2,1)$.`,
          r`$-2(x-1)-2(y-1)+(z-2)=0$, ou seja, $z=2x+2y-2$.`,
        ],
        answer: r`$z=2x+2y-2$`,
        takeaway: r`**Plano tangente:** normal $=\mathbf r_u\times\mathbf r_v$ no ponto.`,
      },
    ],
  ],
  moreTopics: [],
};

export const integralSuperficie: Lesson = {
  slug: "integral-de-superficie-metodo-direto",
  title: "Integral de Superfície - Método Direto",
  summary:
    "Integrais de funções e fluxos de campos sobre superfícies, pela parametrização.",
  goals: [
    "Calcular ∬_S f dS",
    "Calcular o fluxo ∬_S F·n dS com a orientação certa",
    "Usar simetria para simplificar",
  ],
  sections: [
    {
      id: "escalar",
      title: "Integral de superfície de uma função escalar",
      blocks: [
        {
          type: "text",
          text: r`Na aula anterior, você calculou a área de uma superfície somando todos os pedacinhos $dS$ ($\iint_S 1\,dS$). Mas e se a superfície for uma casca metálica cuja densidade $\rho(x,y,z)$ varia de ponto para ponto, ou se você quiser achar a carga elétrica total numa placa curva? Nesse caso, multiplicamos cada pedacinho de área $dS$ pelo valor de uma função escalar $f(x,y,z)$ naquele ponto.`,
        },
        {
          type: "intuition",
          title: "É a versão 2D da integral de linha escalar",
          text: r`Em um arame curvo, você somava $f\cdot ds$. Numa chapa curva, você fatiará a superfície em retalhinhos de área $dS=|\mathbf r_u\times\mathbf r_v|\,du\,dv$ e somará $f\cdot dS$. A única regra é traduzir **tudo** ($x,y,z$ e $dS$) para os parâmetros $(u,v)$.`,
        },
        {
          type: "formula",
          title: "Integral de superfície de uma função escalar",
          text: r`$$\iint_S f(x,y,z)\,dS = \iint_D f\big(\mathbf r(u,v)\big)\,|\mathbf r_u\times\mathbf r_v|\,du\,dv$$`,
        },
        {
          type: "recipe",
          title: "Como resolver ∬_S f dS sem erro",
          steps: [
            r`**Parametrize $S$:** escreva $\mathbf r(u,v)$ e encontre os limites da região $D$.`,
            r`**Ache $dS$:** calcule $|\mathbf r_u\times\mathbf r_v|$ (ou use os atalhos prontos de gráfico, esfera ou cilindro).`,
            r`**Substitua $f$ na superfície:** troque $x,y,z$ por $x(u,v), y(u,v), z(u,v)$. *Dica de prova:* se $S$ tem uma equação simples (como $x^2+y^2+z^2=a^2$), simplifique $f$ usando essa equação **antes** de parametrizar!`,
            r`**Integre sobre $D$** e verifique se alguma **simetria** zera parte da integral (por exemplo, integrar $z$ sobre uma esfera inteira centrada na origem dá $0$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Integral escalar sobre uma semiesfera",
          open: true,
          statement: r`Calcule $\displaystyle\iint_S z\,dS$, onde $S$ é a semiesfera superior de raio $2$: $x^2+y^2+z^2=4$, $z\ge0$.`,
          understand: r`Não há vetor nem orientação aqui — é uma integral escalar. Vamos usar a parametrização esférica da esfera de raio $a=2$, trocar $z$ e $dS$ para $(\varphi,\theta)$ e integrar sobre o hemisfério superior ($0\le\varphi\le\pi/2$).`,
          steps: [
            r`**Parametrize $S$:** com $a=2$, temos $z=2\cos\varphi$, $0\le\varphi\le\frac{\pi}{2}$ e $0\le\theta\le 2\pi$.`,
            r`**Escreva o elemento de área da esfera:** $$dS = a^2\sen\varphi\,d\varphi\,d\theta = 4\sen\varphi\,d\varphi\,d\theta.$$`,
            r`**Monte a integral dupla em $(\varphi,\theta)$:** $$\iint_S z\,dS = \int_0^{2\pi}\!\!\int_0^{\pi/2} (2\cos\varphi)\cdot(4\sen\varphi)\,d\varphi\,d\theta = 8\left(\int_0^{2\pi}d\theta\right)\left(\int_0^{\pi/2}\sen\varphi\cos\varphi\,d\varphi\right).$$`,
            r`**Calcule as duas integrais:** a primeira dá $2\pi$. Na segunda, faça $w=\sen\varphi$ ($dw=\cos\varphi\,d\varphi$, com $w$ indo de $0$ a $1$): $$\int_0^{\pi/2}\sen\varphi\cos\varphi\,d\varphi = \int_0^1 w\,dw = \left[\frac{w^2}{2}\right]_0^1 = \frac{1}{2}.$$ Multiplicando tudo: $8\cdot 2\pi\cdot\frac{1}{2}=8\pi$.`,
          ],
          answer: r`$8\pi$`,
          takeaway: r`Repare que a integral em $\theta$ e a integral em $\varphi$ se separaram em um produto porque tanto os limites quanto o integrando dependiam de variáveis separadas.`,
        },
        {
          type: "checkpoint",
          question: r`Se em vez da semiesfera superior tivéssemos a **esfera inteira** $x^2+y^2+z^2=4$, quanto valeria $\displaystyle\iint_S z\,dS$?`,
          options: [
            {
              label: r`$16\pi$ (o dobro da semiesfera)`,
              feedback: r`Cuidado! Na metade de baixo da esfera, $z$ é **negativo** ($z<0$). Então a metade de baixo contribui com $-8\pi$, cancelando os $+8\pi$ da metade de cima.`,
            },
            {
              label: r`$0$ (por simetria)`,
              correct: true,
              feedback: r`Isso! A função $f(x,y,z)=z$ é ímpar em $z$, e a esfera inteira é simétrica em relação ao plano $xy$. Para cada ponto no hemisfério norte ($+z$), há um ponto idêntico no sul ($-z$), somando zero.`,
            },
          ],
        },
      ],
    },
    {
      id: "fluxo",
      title: "Fluxo de um campo vetorial",
      blocks: [
        {
          type: "text",
          text: r`Agora mudamos de cenário: temos um **campo vetorial** $F(x,y,z)=(P,Q,R)$ — pense na velocidade da água de um rio ou em um campo elétrico — e uma superfície **orientada** $S$ (pense numa rede de pesca esticada na água, onde escolhemos qual lado é a "frente", indicado pelo vetor normal unitário $\mathbf n$). O **fluxo** de $F$ através de $S$ mede a quantidade líquida de fluido que atravessa a superfície nesse sentido por unidade de tempo.`,
        },
        {
          type: "intuition",
          title: "Por que o módulo de r_u × r_v desaparece?",
          text: r`Só a componente de $F$ perpendicular à superfície atravessa a rede: é o produto escalar $F\cdot\mathbf n$. Então o fluxo é $\iint_S (F\cdot\mathbf n)\,dS$. Quando escrevemos o normal unitário com a parametrização, ele é $\mathbf n = \pm\dfrac{\mathbf r_u\times\mathbf r_v}{|\mathbf r_u\times\mathbf r_v|}$. Ao multiplicar por $dS = |\mathbf r_u\times\mathbf r_v|\,du\,dv$, **o módulo $|\mathbf r_u\times\mathbf r_v|$ corta em cima e embaixo**! Você não precisa dividir pelo módulo para depois multiplicar por ele de novo.`,
        },
        {
          type: "formula",
          title: "Fluxo pelo método direto",
          text: r`$$\iint_S F\cdot\mathbf n\,dS = \pm\iint_D F\big(\mathbf r(u,v)\big)\cdot(\mathbf r_u\times\mathbf r_v)\,du\,dv$$ O sinal ($+$ ou $-$) é escolhido conferindo se o vetor $\mathbf r_u\times\mathbf r_v$ aponta para o **mesmo lado** que a orientação $\mathbf n$ pedida no enunciado.`,
        },
        {
          type: "formula",
          title: "Atalho para gráfico z = f(x, y) com normal para cima",
          text: r`Como $\mathbf r_x\times\mathbf r_y = (-f_x,\ -f_y,\ +1)$ tem terceira coordenada $+1 > 0$, ele já aponta **para cima**. Fazendo o produto escalar com $F=(P,Q,R)$:
$$\iint_S F\cdot\mathbf n\,dS = \iint_D \big(-Pf_x - Qf_y + R\big)\,dA$$ Se o enunciado pedir orientação **para baixo**, basta trocar o sinal de tudo: use $(f_x,\ f_y,\ -1)$.`,
        },
        {
          type: "recipe",
          title: "Roteiro para calcular fluxo pelo método direto",
          steps: [
            r`**Parametrize $S$:** escreva $\mathbf r(u,v)$ e ache o domínio $D$ (ou use a forma de gráfico $z=f(x,y)$).`,
            r`**Calcule $\mathbf N = \mathbf r_u\times\mathbf r_v$:** não divida pelo módulo!`,
            r`**Confira a orientação:** teste um ponto fácil de $D$ para ver se $\mathbf N$ aponta para o lado pedido (para cima/baixo, para fora/dentro). Se apontar para o lado oposto, troque para $-\mathbf N$.`,
            r`**Substitua e integre:** calcule $F(\mathbf r(u,v))\cdot\mathbf N$ e integre sobre $D$.`,
          ],
        },
        {
          type: "compare",
          title: "Integral escalar vs. Fluxo de um campo",
          left: {
            label: "Escalar: ∬_S f dS",
            tone: "neutral",
            items: [
              r`Não existe orientação nem escolha de lado da superfície.`,
              r`Usa o **módulo** $|\mathbf r_u\times\mathbf r_v|\,du\,dv$.`,
              r`Se $f\ge0$, o resultado é sempre $\ge0$.`,
            ],
          },
          right: {
            label: "Fluxo: ∬_S F·n dS",
            tone: "neutral",
            items: [
              r`**Exige orientação** ($\mathbf n$ para cima, para baixo, para fora ou para dentro).`,
              r`Usa o **vetor** $\mathbf r_u\times\mathbf r_v$ **sem dividir** pelo módulo.`,
              r`Inverter o sentido de $\mathbf n$ multiplica o resultado por $-1$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Duas armadilhas clássicas de prova: **(1)** esquecer de conferir se $\mathbf r_u\times\mathbf r_v$ aponta para o lado certo — se apontar para dentro em vez de para fora (ou para baixo em vez de para cima), troque o sinal da integral; **(2)** dividir $(-f_x,-f_y,1)$ pelo módulo e esquecer de multiplicar por $dS=\sqrt{1+f_x^2+f_y^2}\,dA$. No método direto, **não normalize**!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Fluxo na esfera usando geometria",
          open: true,
          statement: r`Calcule o fluxo de $F=(x,y,z)$ **para fora** da esfera $S$ de raio $a$ centrada na origem.`,
          understand: r`Antes de parametrizar tudo, olhe para o campo e para a superfície! O campo $F=(x,y,z)$ aponta radialmente para fora a partir da origem — exatamente na mesma direção do vetor normal unitário da esfera! Quando $F\cdot\mathbf n$ é simples geometricamente, não precisamos nem abrir a integral em $(\varphi,\theta)$.`,
          steps: [
            r`**Escreva o normal unitário $\mathbf n$ para fora da esfera:** qualquer vetor radial saindo da origem é $(x,y,z)$, e na esfera de raio $a$ seu comprimento vale $\sqrt{x^2+y^2+z^2}=a$. Dividindo pelo comprimento: $$\mathbf n = \frac{(x,y,z)}{a}.$$`,
            r`**Calcule o produto escalar $F\cdot\mathbf n$ sobre a esfera:** $$F\cdot\mathbf n = (x,y,z)\cdot\frac{(x,y,z)}{a} = \frac{x^2+y^2+z^2}{a} = \frac{a^2}{a} = a.$$`,
            r`**Integre a constante $a$ sobre $S$:** $$\iint_S F\cdot\mathbf n\,dS = \iint_S a\,dS = a\cdot\text{Área}(S) = a\cdot 4\pi a^2 = 4\pi a^3.$$`,
          ],
          answer: r`$4\pi a^3$`,
          takeaway: r`Em superfícies muito simétricas (esfera, cilindro, plano paralelo aos eixos), achar o $\mathbf n$ unitário geometricamente costuma reduzir o fluxo a uma conta de 2 linhas.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Fluxo em gráfico passo a passo",
          open: true,
          statement: r`Calcule o fluxo de $F=(x,\ y,\ 2)$ **para cima** através do paraboloide $z=4-x^2-y^2$, para $z\ge0$.`,
          understand: r`A superfície é o gráfico de $f(x,y)=4-x^2-y^2$ sobre o disco onde $z\ge0$, ou seja, $4-x^2-y^2\ge0 \iff x^2+y^2\le 4$ (disco de raio $2$). Como queremos orientação **para cima**, usamos diretamente o vetor normal não unitário $(-f_x,-f_y,1)$.`,
          steps: [
            r`**Monte o normal para cima $\mathbf N = (-f_x,\ -f_y,\ 1)$:** temos $f_x=-2x$ e $f_y=-2y$, logo $$\mathbf N = \big(-(-2x),\ -(-2y),\ 1\big) = (2x,\ 2y,\ 1).$$ Note que a componente $z$ é $+1>0$, confirmando que aponta para cima.`,
            r`**Faça o produto escalar $F\cdot\mathbf N$:** $$F\cdot\mathbf N = (x,\ y,\ 2)\cdot(2x,\ 2y,\ 1) = 2x^2 + 2y^2 + 2 = 2(x^2+y^2) + 2.$$`,
            r`**Integre sobre o disco $x^2+y^2\le 4$ em polares** ($x^2+y^2=r^2$, $dA=r\,dr\,d\theta$, $0\le r\le 2$, $0\le\theta\le 2\pi$): $$\int_0^{2\pi}\!\!\int_0^2 \big(2r^2+2\big)\,r\,dr\,d\theta = 2\pi \int_0^2 \big(2r^3+2r\big)\,dr = 2\pi \left[\frac{2r^4}{4}+\frac{2r^2}{2}\right]_0^2.$$`,
            r`**Calcule os limites:** em $r=2$, $\dfrac{16}{2}+4 = 8+4 = 12$. Logo, o fluxo vale $2\pi\cdot 12 = 24\pi$.`,
          ],
          answer: r`$24\pi$`,
          pitfalls: [
            r`Esquecer o jacobiano $r$ ao passar de $dA=dx\,dy$ para $r\,dr\,d\theta$.`,
            r`Trocar $f_x=-2x$ por $+2x$ e errar o sinal em $-f_x$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para calcular o fluxo de $F=(P,Q,R)$ **para baixo** através do gráfico $z=f(x,y)$ sobre uma região $D$, qual expressão devemos integrar em $dA$?`,
          options: [
            {
              label: r`$\displaystyle\iint_D (-Pf_x - Qf_y + R)\,dA$`,
              feedback: r`Essa fórmula vem de $(-f_x,-f_y,1)$, cuja componente $z$ é $+1$ — portanto ela dá o fluxo **para cima**, não para baixo.`,
            },
            {
              label: r`$\displaystyle\iint_D (Pf_x + Qf_y - R)\,dA$`,
              correct: true,
              feedback: r`Correto! Para apontar **para baixo**, a componente $z$ do normal precisa ser negativa: trocamos o sinal de $(-f_x,-f_y,1)$ para $(f_x,f_y,-1)$, que em produto escalar com $(P,Q,R)$ dá $Pf_x+Qf_y-R$.`,
            },
            {
              label: r`$\displaystyle\iint_D \frac{Pf_x + Qf_y - R}{\sqrt{1+f_x^2+f_y^2}}\,dA$`,
              feedback: r`Você normalizou o vetor sem multiplicar de volta por $dS=\sqrt{1+f_x^2+f_y^2}\,dA$! No método direto a raiz sempre cancela.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\iint_Sz\,dS$, onde $S$ é a semiesfera $x^2+y^2+z^2=1$, $z\ge0$.`,
        hint: r`$z=\cos\varphi$ e $dS=\sen\varphi\,d\varphi\,d\theta$.`,
        understand: r`Esfera de raio $1$, só a metade de cima: $\varphi$ de $0$ a $\frac\pi2$.`,
        steps: [
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi/2}\cos\varphi\sen\varphi\,d\varphi\,d\theta=2\pi\cdot\frac12=\pi$.`,
        ],
        answer: r`$\pi$`,
        takeaway: r`**Esfera:** troque tudo para $\varphi,\theta$ e use $dS=a^2\sen\varphi\,d\varphi\,d\theta$.`,
      },
      {
        statement: r`Calcule o fluxo de $F=(0,0,z)$ para cima através do disco $x^2+y^2\le4$ no plano $z=3$.`,
        hint: r`O normal é $(0,0,1)$.`,
        understand: r`Superfície plana: $\mathbf n$ é constante.`,
        steps: [
          r`$F\cdot\mathbf n=z=3$ em todo o disco.`,
          r`Fluxo $=3\cdot\text{área}=3\cdot4\pi=12\pi$.`,
        ],
        answer: r`$12\pi$`,
        takeaway: r`**$F\cdot\mathbf n$ constante:** fluxo = constante × área.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\iint_S(x^2+y^2)\,dS$, onde $S$ é a esfera $x^2+y^2+z^2=1$.`,
        hint: r`Por simetria, $x^2$, $y^2$ e $z^2$ têm a mesma integral.`,
        understand: r`Simetria economiza a conta inteira.`,
        steps: [
          r`$\displaystyle\iint_S(x^2+y^2+z^2)\,dS=\iint_S1\,dS=4\pi$.`,
          r`Cada um dos três termos vale $\dfrac{4\pi}{3}$; dois deles: $\dfrac{8\pi}{3}$.`,
        ],
        answer: r`$\dfrac{8\pi}{3}$`,
        takeaway: r`**Esfera:** use $x^2+y^2+z^2=a^2$ e a simetria entre as coordenadas.`,
      },
      {
        statement: r`Calcule o fluxo de $F=(x,y,0)$ para fora através da lateral do cilindro $x^2+y^2=4$, $0\le z\le3$.`,
        hint: r`Na lateral, $\mathbf n=\frac{(x,y,0)}{2}$.`,
        understand: r`O normal do cilindro aponta para longe do eixo $z$.`,
        steps: [
          r`$F\cdot\mathbf n=\dfrac{x^2+y^2}{2}=\dfrac42=2$.`,
          r`Área da lateral: $2\pi\cdot2\cdot3=12\pi$. Fluxo $=2\cdot12\pi=24\pi$.`,
        ],
        answer: r`$24\pi$`,
        takeaway: r`**Cilindro:** $\mathbf n=\frac{(x,y,0)}{R}$ para fora.`,
      },
    ],
    [
      {
        statement: r`Calcule o fluxo de $F=(0,0,z)$ para cima através do paraboloide $z=1-x^2-y^2$, $z\ge0$.`,
        hint: r`Para cima: $(-f_x,-f_y,1)=(2x,2y,1)$.`,
        understand: r`Gráfico sobre o disco unitário; use a fórmula do gráfico.`,
        steps: [
          r`$F\cdot(2x,2y,1)=z=1-r^2$.`,
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^1(1-r^2)\,r\,dr\,d\theta=2\pi\left(\frac12-\frac14\right)=\frac\pi2$.`,
        ],
        answer: r`$\dfrac\pi2$`,
        pitfalls: [
          r`Normalizar $(2x,2y,1)$: no método direto o $|\mathbf r_u\times\mathbf r_v|$ já se cancela com o $dS$.`,
        ],
        takeaway: r`**Fluxo em gráfico:** $\iint F\cdot(-f_x,-f_y,1)\,dA$ para cima.`,
      },
      {
        statement: r`Calcule $\displaystyle\iint_Sy\,dS$, onde $S$ é a parte do plano $x+y+z=1$ no primeiro octante.`,
        hint: r`$dS=\sqrt3\,dA$.`,
        understand: r`Gráfico de $z=1-x-y$ sobre o triângulo $x,y\ge0$, $x+y\le1$.`,
        steps: [
          r`$f_x=f_y=-1$, então $dS=\sqrt{1+1+1}\,dA=\sqrt3\,dA$.`,
          r`$\displaystyle\int_0^1\!\!\int_0^{1-y}y\,dx\,dy=\int_0^1y(1-y)\,dy=\frac16$.`,
          r`Resultado: $\dfrac{\sqrt3}{6}$.`,
        ],
        answer: r`$\dfrac{\sqrt3}{6}$`,
        takeaway: r`**Plano inclinado:** $dS$ é um fator constante.`,
      },
    ],
    [
      {
        statement: r`Calcule o fluxo de $F=(x,y,z)$ para fora através da superfície **fechada** formada pelo cilindro $x^2+y^2=1$, $0\le z\le2$, e pelas tampas $z=0$ e $z=2$.`,
        hint: r`Três pedaços: lateral, tampa de baixo e tampa de cima.`,
        understand: r`Superfície fechada: some o fluxo de cada parte, cada uma com o normal apontando para fora.`,
        steps: [
          r`**Lateral:** $\mathbf n=(x,y,0)$, $F\cdot\mathbf n=1$; área $2\pi\cdot1\cdot2=4\pi$. Fluxo $4\pi$.`,
          r`**Tampa de cima ($z=2$):** $\mathbf n=(0,0,1)$, $F\cdot\mathbf n=2$; área $\pi$. Fluxo $2\pi$.`,
          r`**Tampa de baixo ($z=0$):** $\mathbf n=(0,0,-1)$, $F\cdot\mathbf n=-z=0$. Fluxo $0$.`,
          r`Total: $6\pi$. (Na aula 15, Gauss dá o mesmo: $\operatorname{div}F=3$ e volume $2\pi$.)`,
        ],
        answer: r`$6\pi$`,
        takeaway: r`**Superfície fechada:** divida em pedaços, normal para fora em cada um.`,
      },
    ],
  ],
  moreTopics: [],
};

export const stokes: Lesson = {
  slug: "teorema-de-stokes",
  title: "Teorema de Stokes",
  summary:
    "Circulação na borda de uma superfície igual ao fluxo do rotacional através dela.",
  goals: [
    "Calcular o rotacional de um campo",
    "Aplicar Stokes com a orientação certa (regra da mão direita)",
    "Trocar uma superfície difícil por uma fácil com a mesma borda",
  ],
  sections: [
    {
      id: "rotacional",
      title: "Rotacional: medindo o giro do campo no espaço",
      blocks: [
        {
          type: "text",
          text: r`Em regiões planas no plano $xy$, você viu pelo Teorema de Green que a circulação de um campo $(P,Q)$ na fronteira de uma região equivale à integral dupla de $Q_x-P_y$ dentro dela. Mas o que acontece quando a curva fechada e a superfície estão inclinadas ou curvadas **no espaço 3D**? O Teorema de Stokes generaliza Green para o espaço — e quem faz o papel de $Q_x-P_y$ em três dimensões é um vetor chamado **rotacional**.`,
        },
        {
          type: "intuition",
          title: "Imagine uma rodinha de pás dentro do fluido",
          text: r`Se você colocar uma rodinha microscópica com pás dentro de um escoamento com velocidade $F(x,y,z)$, o fluido pode tentar fazê-la girar. O vetor $\nabla\times F$ aponta exatamente na **direção do eixo** em torno do qual o giro é máximo (seguindo a regra da mão direita), e o seu comprimento mede o quão rápido a rodinha gira. Quando $\nabla\times F=(0,0,0)$ em todo lugar, o campo não tem tendência a girar (é *irrotacional*).`,
        },
        {
          type: "formula",
          title: "Rotacional de F = (P, Q, R)",
          text: r`$$\nabla\times F=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \partial_x&\partial_y&\partial_z\\ P&Q&R\end{vmatrix}=\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\; \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\; \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right) = (R_y-Q_z,\; P_z-R_x,\; Q_x-P_y)$$ Note que a terceira componente ($Q_x-P_y$) é **exatamente** a expressão do Teorema de Green para giros no plano $xy$!`,
        },
        {
          type: "warning",
          text: r`Erro clássico ao expandir o determinante: a segunda componente ($\mathbf j$) leva um sinal de menos na frente! Por isso fica $-\,(R_x-P_z) = P_z-R_x$, e **não** $R_x-P_z$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando o rotacional passo a passo",
          open: true,
          statement: r`Calcule o rotacional do campo $F(x,y,z) = (xy,\ yz,\ x^2+z)$.`,
          understand: r`Aqui $P=xy$, $Q=yz$ e $R=x^2+z$. Vamos montar o determinante simbólico $3\times3$ e calcular cada uma das três derivadas parciais cruzadas com atenção ao sinal da componente $\mathbf j$.`,
          steps: [
            r`**Monte o determinante:** $$\nabla\times F = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k \\ \partial_x & \partial_y & \partial_z \\ xy & yz & x^2+z\end{vmatrix}.$$`,
            r`**Componente $\mathbf i$ ($R_y - Q_z$):** $\dfrac{\partial}{\partial y}(x^2+z) - \dfrac{\partial}{\partial z}(yz) = 0 - y = -y$.`,
            r`**Componente $\mathbf j$ ($-(R_x - P_z) = P_z - R_x$):** $\dfrac{\partial}{\partial z}(xy) - \dfrac{\partial}{\partial x}(x^2+z) = 0 - 2x = -2x$.`,
            r`**Componente $\mathbf k$ ($Q_x - P_y$):** $\dfrac{\partial}{\partial x}(yz) - \dfrac{\partial}{\partial y}(xy) = 0 - x = -x$.`,
          ],
          answer: r`$\nabla\times F = (-y,\ -2x,\ -x)$`,
          takeaway: r`Ao contrário da divergência (que é um número), o rotacional de um campo em $\mathbb R^3$ é sempre um **vetor** de três componentes.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a segunda componente (eixo $y$) do rotacional de $F=(P,Q,R)=(z^2,\ x,\ y)$?`,
          options: [
            {
              label: r`$-2z$`,
              feedback: r`Você calculou $R_x-P_z = 0 - 2z$, esquecendo o sinal de menos da expansão de Laplace na componente $\mathbf j$!`,
            },
            {
              label: r`$2z$`,
              correct: true,
              feedback: r`Isso! A componente $\mathbf j$ vale $P_z - R_x = \frac{\partial}{\partial z}(z^2) - \frac{\partial}{\partial x}(y) = 2z - 0 = 2z$.`,
            },
            {
              label: r`$1$`,
              feedback: r`$1$ é a componente $\mathbf k$ ($Q_x-P_y = 1-0$) ou $\mathbf i$ ($R_y-Q_z=1-0$). Para a componente $\mathbf j$, use $P_z-R_x$.`,
            },
          ],
        },
      ],
    },
    {
      id: "teorema",
      title: "O Teorema de Stokes e a troca de superfície",
      blocks: [
        {
          type: "text",
          text: r`Imagine fatiar uma superfície curva $S$ em milhares de quadradinhos microscópicos. Cada quadradinho tem um pequeno giro local medido por $(\nabla\times F)\cdot\mathbf n$. Quando você soma a circulação ao redor de todos os quadradinhos, os lados compartilhados entre quadradinhos vizinhos são percorridos em sentidos opostos e **se cancelam aos pares** — sobrando apenas a circulação na borda externa $\partial S$.`,
        },
        {
          type: "formula",
          title: "Teorema de Stokes",
          text: r`$$\oint_{\partial S} F\cdot d\mathbf r = \iint_S (\nabla\times F)\cdot\mathbf n\,dS$$ Aqui, $S$ é uma superfície orientada com vetor normal unitário $\mathbf n$ (e $F$ tem derivadas contínuas numa vizinhança de $S$), enquanto $\partial S$ é a curva fechada que forma a **borda** de $S$.`,
        },
        {
          type: "intuition",
          title: "Como acertar a orientação (regra da mão direita)",
          text: r`Os dois lados da igualdade só têm o mesmo sinal se a orientação da borda $\partial S$ combinar com a escolha do normal $\mathbf n$. Use a **regra da mão direita**: aponte o polegar direito no sentido de $\mathbf n$ — seus outros dedos se fecham indicando o sentido positivo de percurso da borda $\partial S$. (Ou imagine uma pessoa andando sobre a borda, em pé no lado para onde $\mathbf n$ aponta: ela deve deixar a superfície $S$ sempre à sua **esquerda**.) Em particular, para $\mathbf n$ apontando **para cima**, a borda vista de cima gira no sentido **anti-horário**.`,
        },
        {
          type: "text",
          text: r`Como casos particulares: se $S$ for uma região plana no plano $xy$ com $\mathbf n=\mathbf k$, temos $(\nabla\times F)\cdot\mathbf k = Q_x-P_y$, e Stokes vira exatamente o **Teorema de Green**! E como duas superfícies diferentes que têm a **mesma borda** (e mesma orientação na borda) dão a mesma integral de linha $\oint_{\partial S} F\cdot d\mathbf r$, o fluxo do rotacional através das duas superfícies é **exatamente igual**.`,
        },
        {
          type: "compare",
          title: "Os dois sentidos de uso de Stokes na prova",
          left: {
            label: "Trocar a borda por uma superfície fácil",
            tone: "good",
            items: [
              r`O enunciado pede $\oint_C F\cdot d\mathbf r$ numa curva fechada chata no espaço (ex.: interseção de cilindro com plano, ou um triângulo 3D).`,
              r`Escolha a superfície **mais simples possível** com borda $C$ (quase sempre o pedaço de plano dentro da curva!) e calcule $\iint_S (\nabla\times F)\cdot\mathbf n\,dS$.`,
            ],
          },
          right: {
            label: "Trocar a superfície pela borda (ou por um disco)",
            tone: "good",
            items: [
              r`O enunciado pede $\iint_S (\nabla\times F)\cdot\mathbf n\,dS$ numa superfície curva trabalhosa (paraboloide, semiesfera, sino).`,
              r`Calcule direto $\oint_{\partial S} F\cdot d\mathbf r$ na borda $\partial S$, **ou** troque $S$ por um disco plano que tenha exatamente a mesma borda!`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Atenção a dois detalhes fatais: **(1)** se $\mathbf n$ apontar para baixo (componente $z<0$), o sentido positivo da borda vista de cima vira **horário** (o oposto de anti-horário); **(2)** se $S$ for uma superfície **fechada** (como uma esfera inteira), ela não tem borda ($\partial S=\emptyset$), então $\iint_S (\nabla\times F)\cdot\mathbf n\,dS = 0$ automaticamente!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Trocando uma semiesfera pela borda",
          open: true,
          statement: r`Use Stokes para calcular $\displaystyle\iint_S(\nabla\times F)\cdot\mathbf n\,dS$, com $F=(-y,\ x,\ z)$ e $S$ a semiesfera $z=\sqrt{1-x^2-y^2}$, normal para cima.`,
          understand: r`Poderíamos calcular $\nabla\times F$ e parametrizar a semiesfera em esféricas, mas pelo Teorema de Stokes essa integral de superfície é igual à integral de linha de $F$ na borda $\partial S$, que é uma simples circunferência no plano $z=0$.`,
          steps: [
            r`**Encontre a borda $\partial S$ e sua orientação:** a semiesfera $z=\sqrt{1-x^2-y^2}$ corta o plano $z=0$ na circunferência $x^2+y^2=1$. Como o normal $\mathbf n$ aponta para cima, pela regra da mão direita percorremos a circunferência no sentido **anti-horário** visto de cima: $$\gamma(t)=(\cos t,\ \sen t,\ 0), \qquad 0\le t\le 2\pi.$$`,
            r`**Calcule $\gamma'(t)$ e $F(\gamma(t))$:** $$\gamma'(t) = (-\sen t,\ \cos t,\ 0), \qquad F(\gamma(t)) = (-\sen t,\ \cos t,\ 0).$$`,
            r`**Faça o produto escalar e integre:** $$F(\gamma(t))\cdot\gamma'(t) = (-\sen t)(-\sen t) + (\cos t)(\cos t) + 0 = \sen^2 t + \cos^2 t = 1.$$ Logo, $$\iint_S(\nabla\times F)\cdot\mathbf n\,dS = \oint_{\partial S} F\cdot d\mathbf r = \int_0^{2\pi} 1\,dt = 2\pi.$$`,
          ],
          answer: r`$2\pi$`,
          takeaway: r`Sempre que o enunciado pedir o fluxo de $\nabla\times F$ numa superfície curva aberta, olhe primeiro para a borda $\partial S$: muitas vezes ela é uma circunferência plana onde a integral de linha sai em 3 linhas.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Trocando curva no espaço por uma superfície plana",
          open: true,
          statement: r`Calcule $\displaystyle\oint_C F\cdot d\mathbf r$ para $F=(-y,\ 2x,\ x+z)$, onde $C$ é a curva fechada formada pela interseção do cilindro $x^2+y^2=4$ com o plano $z=x+1$, percorrida no sentido anti-horário vista de cima.`,
          understand: r`Parametrizar a elipse inclinada $C$ daria mais trabalho do que usar Stokes! Como $C$ está contida no plano $z=x+1$, ela é a borda do pedaço plano $S$ dado por $z=x+1$ dentro do cilindro $x^2+y^2\le 4$.`,
          steps: [
            r`**Calcule $\nabla\times F$** para $P=-y$, $Q=2x$, $R=x+z$: $$\nabla\times F = (R_y-Q_z,\ P_z-R_x,\ Q_x-P_y) = (0-0,\ 0-1,\ 2-(-1)) = (0,\ -1,\ 3).$$`,
            r`**Escolha a superfície $S$ e seu normal $\mathbf N$ compatível com $C$:** pegamos o gráfico $z=f(x,y)=x+1$ sobre o disco $D: x^2+y^2\le 4$. Como $C$ é anti-horária vista de cima, precisamos do normal **para cima**: $$\mathbf N = (-f_x,\ -f_y,\ 1) = (-1,\ 0,\ 1).$$`,
            r`**Calcule o fluxo do rotacional pelo método direto:** $$(\nabla\times F)\cdot\mathbf N = (0,\ -1,\ 3)\cdot(-1,\ 0,\ 1) = 0 + 0 + 3 = 3.$$ Como $3$ é constante, basta multiplicar pela área do disco $D$ de raio $2$: $$\oint_C F\cdot d\mathbf r = \iint_D 3\,dA = 3\cdot \pi(2)^2 = 12\pi.$$`,
          ],
          answer: r`$12\pi$`,
          pitfalls: [
            r`Usar $\mathbf N=(-1,0,1)$ e dividir por $\sqrt2$ sem multiplicar por $dS$: lembre que no método direto para fluxo em gráfico, $(-f_x,-f_y,1)\,dA$ já substitui $\mathbf n\,dS$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Sejam $S_1$ o disco plano $x^2+y^2\le 4$ em $z=0$ (com $\mathbf n=\mathbf k$) e $S_2$ o paraboloide $z=4-x^2-y^2$, $z\ge0$ (com normal para cima). Para um campo suave $F$ qualquer, qual a relação entre $\iint_{S_1}(\nabla\times F)\cdot\mathbf n\,dS$ e $\iint_{S_2}(\nabla\times F)\cdot\mathbf n\,dS$?`,
          options: [
            {
              label: r`O fluxo em $S_2$ é maior porque a área do paraboloide é maior que a do disco.`,
              feedback: r`Isso valeria se integrássemos $1\,dS$ (área) ou um fluxo constante qualquer, mas aqui o integrando é um **rotacional**! Pelo Teorema de Stokes, ambos dependem só da borda.`,
            },
            {
              label: r`São exatamente iguais, pois $S_1$ e $S_2$ têm a mesma borda com a mesma orientação.`,
              correct: true,
              feedback: r`Exato! A borda de ambas é a circunferência $x^2+y^2=4$ em $z=0$, orientada no sentido anti-horário (pois ambos os normais apontam para cima). Por Stokes, as duas integrais valem $\oint_{\partial S}F\cdot d\mathbf r$.`,
            },
            {
              label: r`Têm sinais opostos, porque uma superfície é plana e a outra é curva.`,
              feedback: r`O que determina o sinal é o sentido da orientação na borda. Como tanto $\mathbf n=\mathbf k$ em $S_1$ quanto "para cima" em $S_2$ induzem sentido anti-horário na circunferência $z=0$, o sinal é o mesmo.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule o rotacional de $F=(y,\ z,\ x)$.`,
        hint: r`$(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)$.`,
        understand: r`Aplicar a fórmula componente a componente.`,
        steps: [
          r`$P=y$, $Q=z$, $R=x$.`,
          r`$R_y-Q_z=0-1=-1$; $P_z-R_x=0-1=-1$; $Q_x-P_y=0-1=-1$.`,
        ],
        answer: r`$\nabla\times F=(-1,-1,-1)$`,
        takeaway: r`**Rotacional:** monte o determinante e confira cada componente.`,
      },
      {
        statement: r`Para $F=(-y,x,0)$ e $S$ o disco $x^2+y^2\le1$ em $z=0$ com $\mathbf n=\mathbf k$, calcule $\displaystyle\iint_S(\nabla\times F)\cdot\mathbf n\,dS$.`,
        hint: r`$\nabla\times F=(0,0,2)$.`,
        understand: r`Fluxo de um rotacional constante num disco.`,
        steps: [
          r`$\nabla\times F=(0,\ 0,\ 1-(-1))=(0,0,2)$, e $(\nabla\times F)\cdot\mathbf k=2$.`,
          r`$2\cdot\pi=2\pi$, igual à circulação de $F$ na borda.`,
        ],
        answer: r`$2\pi$`,
        takeaway: r`**Stokes no plano** é o Green.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\oint_CF\cdot d\mathbf r$ para $F=(y,z,x)$ e $C$ a circunferência $x^2+y^2=1$, $z=0$, anti-horária vista de cima, usando Stokes.`,
        hint: r`Use o disco como superfície.`,
        understand: r`Escolha a superfície mais simples com essa borda: o disco, com $\mathbf n=\mathbf k$.`,
        steps: [
          r`$\nabla\times F=(-1,-1,-1)$ (exercício anterior) e $(\nabla\times F)\cdot\mathbf k=-1$.`,
          r`$\displaystyle\iint_{\text{disco}}(-1)\,dS=-\pi$.`,
          r`Conferindo direto: $F(\gamma)=(\sen t,0,\cos t)$, $\gamma'=(-\sen t,\cos t,0)$, $F\cdot\gamma'=-\sen^2t$, e a integral dá $-\pi$.`,
        ],
        answer: r`$-\pi$`,
        takeaway: r`**Stokes:** escolha a superfície mais fácil com a borda dada.`,
      },
      {
        statement: r`Seja $F=(y,\ -x,\ e^{xz})$ e $S$ o paraboloide $z=1-x^2-y^2$, $z\ge0$, com normal para cima. Calcule $\displaystyle\iint_S(\nabla\times F)\cdot\mathbf n\,dS$.`,
        hint: r`Pela borda, o $e^{xz}$ some.`,
        understand: r`O rotacional tem termos chatos; pela borda ($z=0$) a conta é simples.`,
        steps: [
          r`A borda é a circunferência unitária em $z=0$, anti-horária: $\gamma=(\cos t,\sen t,0)$.`,
          r`$F(\gamma)=(\sen t,-\cos t,1)$ e $\gamma'=(-\sen t,\cos t,0)$: $F\cdot\gamma'=-\sen^2t-\cos^2t=-1$.`,
          r`$\displaystyle\int_0^{2\pi}(-1)\,dt=-2\pi$.`,
        ],
        answer: r`$-2\pi$`,
        takeaway: r`**Rotacional feio?** Calcule a circulação na borda.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\oint_CF\cdot d\mathbf r$ para $F=(-y^2,\ x,\ z^2)$, onde $C$ é a interseção do cilindro $x^2+y^2=1$ com o plano $z=2-y$, anti-horária vista de cima.`,
        hint: r`Use o pedaço do plano dentro do cilindro.`,
        understand: r`A curva é a borda do pedaço do plano $z=2-y$ sobre o disco unitário; com normal para cima a orientação bate.`,
        steps: [
          r`$\nabla\times F=(0-0,\ 0-0,\ 1+2y)=(0,0,1+2y)$.`,
          r`Plano como gráfico $z=2-y$: normal para cima $(-f_x,-f_y,1)=(0,1,1)$.`,
          r`$(\nabla\times F)\cdot(0,1,1)=1+2y$, e $\displaystyle\iint_{x^2+y^2\le1}(1+2y)\,dA=\pi+0=\pi$.`,
        ],
        answer: r`$\pi$`,
        pitfalls: [
          r`Usar $\mathbf n=(0,1,1)$ e ainda multiplicar por $\sqrt2$: no método direto não precisa.`,
        ],
        takeaway: r`**Curva fechada no espaço:** ache uma superfície plana com essa borda.`,
      },
      {
        statement: r`Explique por que $\displaystyle\iint_S(\nabla\times F)\cdot\mathbf n\,dS=0$ para qualquer superfície **fechada** $S$ (como uma esfera inteira).`,
        hint: r`Qual é a borda de uma esfera?`,
        understand: r`Stokes relaciona o fluxo do rotacional com a borda.`,
        steps: [
          r`Uma superfície fechada não tem borda: $\partial S$ é vazio.`,
          r`Por Stokes, o fluxo é a circulação na borda, que é $0$.`,
          r`Outra forma (aula 15): $\operatorname{div}(\nabla\times F)=0$ sempre, e Gauss dá $0$.`,
        ],
        answer: r`Porque uma superfície fechada não tem borda, e a circulação numa borda vazia é $0$.`,
        takeaway: r`**Fluxo de rotacional em superfície fechada = 0.**`,
      },
    ],
    [
      {
        statement: r`Verifique Stokes para $F=(z,x,y)$ na semiesfera $x^2+y^2+z^2=1$, $z\ge0$, com normal para fora (para cima).`,
        hint: r`Calcule os dois lados e compare.`,
        understand: r`Conta pela borda e conta pela superfície têm que dar o mesmo.`,
        steps: [
          r`**Borda:** $\gamma=(\cos t,\sen t,0)$; $F(\gamma)=(0,\cos t,\sen t)$; $F\cdot\gamma'=\cos^2t$. Integral: $\pi$.`,
          r`**Superfície:** $\nabla\times F=(1-0,\ 1-0,\ 1-0)=(1,1,1)$ e $\mathbf n=(x,y,z)$.`,
          r`$\displaystyle\iint_S(x+y+z)\,dS$: por simetria as partes em $x$ e $y$ dão $0$, e $\displaystyle\iint_Sz\,dS=\pi$ (aula 13).`,
          r`Os dois lados dão $\pi$.`,
        ],
        answer: r`Os dois lados valem $\pi$.`,
        takeaway: r`**Conferir pelos dois lados** pega erro de orientação.`,
      },
    ],
  ],
  moreTopics: [],
};

export const gauss: Lesson = {
  slug: "teorema-de-gauss",
  title: "Teorema de Gauss",
  summary:
    "Fluxo para fora de uma superfície fechada igual à integral tripla da divergência.",
  goals: [
    "Calcular a divergência de um campo",
    "Aplicar Gauss em superfícies fechadas",
    "Fechar uma superfície aberta para usar Gauss",
  ],
  sections: [
    {
      id: "divergencia",
      title: "Divergência: medindo fontes e ralos",
      blocks: [
        {
          type: "text",
          text: r`Imagine calcular o fluxo de um campo para fora de um cubo pelo método direto: você teria que parametrizar **seis faces** diferentes e resolver seis integrais duplas! O **Teorema de Gauss** (ou Teorema da Divergência) troca esse trabalho inteiro por uma **única integral tripla** sobre o sólido lá dentro. Para fazer essa troca, precisamos medir quanto fluido está "nascendo" ou "sumindo" em cada ponto do interior — esse número é a **divergência**.`,
        },
        {
          type: "formula",
          title: "Divergência de F = (P, Q, R)",
          text: r`$$\operatorname{div}F = \nabla\cdot F = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z} = P_x + Q_y + R_z$$ Diferente do rotacional (que é um vetor), a divergência é um **escalar** (um número em cada ponto): somamos a derivada de cada componente na sua própria variável.`,
        },
        {
          type: "intuition",
          title: "Fontes, ralos e campos incompressíveis",
          text: r`Pense em uma caixinha minúscula ao redor de um ponto dentro de um fluido com velocidade $F$: se $\operatorname{div}F > 0$, sai mais fluido do que entra (o ponto funciona como uma **fonte/torneira**). Se $\operatorname{div}F < 0$, entra mais do que sai (é um **ralo/sumidouro**). Se $\operatorname{div}F = 0$, tudo que entra também sai (escoamento *incompressível*).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando a divergência",
          open: true,
          statement: r`Calcule $\operatorname{div}F$ para o campo $F(x,y,z) = \big(x^3 + yz,\; 2xy^2,\; e^x\cos z\big)$.`,
          understand: r`Chamando $P=x^3+yz$, $Q=2xy^2$ e $R=e^x\cos z$, derivamos $P$ apenas em $x$, $Q$ apenas em $y$, e $R$ apenas em $z$, somando os três resultados.`,
          steps: [
            r`**Derive $P$ em $x$:** $P_x = \dfrac{\partial}{\partial x}(x^3+yz) = 3x^2 + 0 = 3x^2$.`,
            r`**Derive $Q$ em $y$:** $Q_y = \dfrac{\partial}{\partial y}(2xy^2) = 4xy$.`,
            r`**Derive $R$ em $z$:** $R_z = \dfrac{\partial}{\partial z}(e^x\cos z) = -e^x\sen z$.`,
            r`**Some as três parcelas:** $\operatorname{div}F = 3x^2 + 4xy - e^x\sen z$.`,
          ],
          answer: r`$\operatorname{div}F = 3x^2 + 4xy - e^x\sen z$`,
          takeaway: r`Não confunda: $\operatorname{div}F$ dá uma **função escalar** (sem vírgulas nem parênteses de vetor!).`,
        },
        {
          type: "checkpoint",
          question: r`Para o campo $F(x,y,z)=(y^2z,\; 3y + x^2,\; z^2)$, quanto vale $\operatorname{div}F$?`,
          options: [
            {
              label: r`$(0,\ 3,\ 2z)$`,
              feedback: r`Você deixou na forma de vetor! A divergência é a **soma** $P_x+Q_y+R_z$, ou seja, um número escalar, não um vetor.`,
            },
            {
              label: r`$3 + 2z$`,
              correct: true,
              feedback: r`Perfeito! $P_x = \frac{\partial}{\partial x}(y^2z)=0$, $Q_y = \frac{\partial}{\partial y}(3y+x^2)=3$ e $R_z = \frac{\partial}{\partial z}(z^2)=2z$. Somando: $0+3+2z=3+2z$.`,
            },
            {
              label: r`$2yz + 2x + 2z$`,
              feedback: r`Atenção às variáveis: você derivou $P$ em $y$ e $Q$ em $x$, mas na divergência derivamos $P$ em **$x$**, $Q$ em **$y$** e $R$ em **$z$**.`,
            },
          ],
        },
      ],
    },
    {
      id: "teorema",
      title: "O Teorema de Gauss e o truque da tampa",
      blocks: [
        {
          type: "formula",
          title: "Teorema de Gauss (da Divergência)",
          text: r`$$\iint_{\partial E} F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}F\,dV$$ Aqui, $E$ é um sólido 3D, $\partial E$ é a superfície **fechada** que envolve $E$, $\mathbf n$ aponta **para fora** de $E$, e $F$ tem derivadas contínuas em todo o sólido $E$.`,
        },
        {
          type: "intuition",
          title: "Por que somar fontes lá dentro dá o fluxo na casca?",
          text: r`Imagine fatiar o sólido $E$ em milhões de cubinhos minúsculos. Tudo o que sai pela face direita de um cubinho entra imediatamente pela face esquerda do cubinho vizinho — esses fluxos internos se cancelam aos pares! Só sobra o que atravessa as faces que estão na casca externa $\partial E$.`,
        },
        {
          type: "compare",
          title: "Quando usar Gauss direto vs. Quando precisa adaptar",
          left: {
            label: "Vale direto (sem truques)",
            tone: "good",
            items: [
              r`A superfície é **fechada** (esfera inteira, cubo com 6 faces, cilindro com as duas tampas).`,
              r`A orientação pedida é **para fora** (se pedir **para dentro**, aplique Gauss e multiplique por $-1$).`,
              r`$F$ é bem definido e derivável em **todo** o interior do sólido $E$.`,
            ],
          },
          right: {
            label: "NÃO aplique direto (erro clássico)",
            tone: "bad",
            items: [
              r`**Superfície aberta** (paraboloide sem fundo, semiesfera sem base, só a lateral do cilindro): você precisa **fechar com uma tampa** primeiro.`,
              r`**Singularidade dentro de $E$** (ex.: $F$ tem denominador $x^2+y^2+z^2$ que zera na origem dentro da bola): Gauss falha no ponto de explosão!`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Truque da tampa: aplicando Gauss em uma superfície aberta S",
          steps: [
            r`**Feche a superfície:** escolha uma superfície plana fácil $S_{\text{tampa}}$ (como um disco em $z=0$) que complete a borda de $S$ para formar a fronteira fechada $\partial E = S \cup S_{\text{tampa}}$ de um sólido $E$.`,
            r`**Confira a orientação para fora de $E$:** para Gauss valer, $\mathbf n$ deve apontar **para fora** de $E$ em *ambas* as partes. (Ex.: se $E$ está acima do plano $z=0$, o normal para fora na tampa do chão aponta **para baixo**, $\mathbf n_{\text{tampa}}=(0,0,-1)$!)`,
            r`**Aplique Gauss na superfície fechada inteira:** $$\iint_S F\cdot\mathbf n\,dS + \iint_{S_{\text{tampa}}} F\cdot\mathbf n_{\text{tampa}}\,dS = \iiint_E \operatorname{div}F\,dV.$$`,
            r`**Isole o fluxo que você quer:** calcule o fluxo na tampa plana (quase sempre trivial) e **subtraia** do valor de Gauss: $$\iint_S F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}F\,dV - \iint_{S_{\text{tampa}}} F\cdot\mathbf n_{\text{tampa}}\,dS.$$`,
          ],
        },
        {
          type: "warning",
          text: r`Ao subtrair o fluxo da tampa, atenção dupla ao sinal! Se o fluxo na tampa der $-4\pi$, então subtrair a tampa dá $\text{Gauss} - (-4\pi) = \text{Gauss} + 4\pi$. E se o enunciado original pedir o fluxo em $S$ **para dentro** de $E$ (em vez de para fora), inverta o sinal de $\iint_S$ no final!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Gauss direto no cubo (trocando 6 faces por 1 conta)",
          open: true,
          statement: r`Calcule o fluxo de $F=(x,\ 2y,\ 3z)$ **para fora** do cubo $E=[0,1]^3$.`,
          understand: r`O cubo é uma superfície fechada (com 6 faces planas) e $F$ é suave em todo lugar, com normal pedido para fora. Em vez de parametrizar as 6 faces, aplicamos Gauss diretamente.`,
          steps: [
            r`**Calcule $\operatorname{div}F$:** $$\operatorname{div}F = \frac{\partial}{\partial x}(x) + \frac{\partial}{\partial y}(2y) + \frac{\partial}{\partial z}(3z) = 1 + 2 + 3 = 6.$$`,
            r`**Aplique o Teorema de Gauss:** como $6$ é constante, ela sai da integral tripla: $$\iint_{\partial E} F\cdot\mathbf n\,dS = \iiint_{[0,1]^3} 6\,dV = 6\cdot\text{Volume}(E) = 6\cdot(1\cdot 1\cdot 1) = 6.$$`,
          ],
          answer: r`$6$`,
          takeaway: r`Quando $\operatorname{div}F$ é uma constante $k$, o fluxo para fora de qualquer superfície fechada é simplesmente $k\times\text{Volume}(E)$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Truque da tampa numa semiesfera aberta",
          open: true,
          statement: r`Calcule o fluxo de $F=(x,\ y,\ z+1)$ **para cima** através da semiesfera aberta $S: x^2+y^2+z^2=4$, $z\ge0$.`,
          understand: r`$S$ é aberta (não tem a base circular em $z=0$). Vamos fechá-la com o disco $S_{\text{tampa}}: x^2+y^2\le 4$ no plano $z=0$, aplicar Gauss na meia-bola sólida $E$ e depois subtrair o fluxo através da tampa.`,
          steps: [
            r`**Confira as orientações:** na semiesfera superior $S$, o normal **para cima** já aponta **para fora** da meia-bola $E$. Para que a tampa em $z=0$ também tenha normal apontando **para fora** de $E$, ela deve apontar **para baixo**: $\mathbf n_{\text{tampa}} = (0,0,-1)$.`,
            r`**Calcule a integral tripla de Gauss sobre a meia-bola $E$:** temos $\operatorname{div}F = 1 + 1 + 1 = 3$. Como o volume da bola de raio $2$ é $\frac{4}{3}\pi(2)^3 = \frac{32\pi}{3}$, a meia-bola tem volume $\frac{16\pi}{3}$. Logo: $$\iiint_E \operatorname{div}F\,dV = 3\cdot\text{Volume}(E) = 3\cdot\frac{16\pi}{3} = 16\pi.$$`,
            r`**Calcule o fluxo na tampa ($z=0$, $x^2+y^2\le 4$):** substituindo $z=0$ no campo, $F(x,y,0)=(x,y,1)$. Com $\mathbf n_{\text{tampa}}=(0,0,-1)$, o produto escalar vale $$F\cdot\mathbf n_{\text{tampa}} = (x,y,1)\cdot(0,0,-1) = -1.$$ Integrando sobre o disco de raio $2$ (área $\pi\cdot 2^2=4\pi$): $$\iint_{S_{\text{tampa}}} F\cdot\mathbf n_{\text{tampa}}\,dS = \iint_{x^2+y^2\le 4}(-1)\,dA = -4\pi.$$`,
            r`**Subtraia a tampa do total de Gauss:** $$\iint_S F\cdot\mathbf n\,dS = 16\pi - (-4\pi) = 20\pi.$$`,
          ],
          answer: r`$20\pi$`,
          pitfalls: [
            r`Escolher $\mathbf n_{\text{tampa}}=(0,0,+1)$ (para cima) na tampa de baixo: isso apontaria para **dentro** da meia-bola $E$, quebrando a hipótese de Gauss!`,
            r`Esquecer de subtrair o $-4\pi$ e escrever $16\pi - 4\pi = 12\pi$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Queremos usar o truque da tampa para calcular o fluxo de $F$ para cima através do paraboloide aberto $z=9-x^2-y^2$, $z\ge 0$, fechando o sólido $E$ com o disco $D: x^2+y^2\le 9$ no plano $z=0$. Qual deve ser o vetor normal $\mathbf n_{\text{tampa}}$ escolhido nesse disco?`,
          options: [
            {
              label: r`$\mathbf n_{\text{tampa}} = (0,\ 0,\ 1)$`,
              feedback: r`Em $z=0$, $(0,0,1)$ aponta para cima — ou seja, **para dentro** do sólido $E$ que está abaixo do paraboloide! Gauss exige normal apontando **para fora** de $E$.`,
            },
            {
              label: r`$\mathbf n_{\text{tampa}} = (0,\ 0,\ -1)$`,
              correct: true,
              feedback: r`Correto! Como o sólido $E$ fica acima do plano $z=0$, sair de $E$ pela base exige apontar para baixo, ou seja, $\mathbf n_{\text{tampa}}=(0,0,-1)$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Use Gauss para calcular o fluxo de $F=(x,y,z)$ para fora da esfera de raio $a$.`,
        hint: r`$\operatorname{div}F=3$.`,
        understand: r`Fluxo = divergência × volume quando a divergência é constante.`,
        steps: [
          r`$\displaystyle\iiint3\,dV=3\cdot\frac43\pi a^3=4\pi a^3$, o mesmo da conta direta da aula 13.`,
        ],
        answer: r`$4\pi a^3$`,
        takeaway: r`**Divergência constante:** fluxo = div × volume.`,
      },
      {
        statement: r`Calcule $\operatorname{div}F$ para $F=(x^2y,\ yz,\ xz^2)$.`,
        hint: r`$P_x+Q_y+R_z$.`,
        understand: r`Cada componente derivada na sua própria variável.`,
        steps: [r`$P_x=2xy$, $Q_y=z$, $R_z=2xz$.`],
        answer: r`$\operatorname{div}F=2xy+z+2xz$`,
        takeaway: r`**Divergência é um número em cada ponto**, não um vetor.`,
      },
    ],
    [
      {
        statement: r`Calcule o fluxo de $F=(x^3,y^3,z^3)$ para fora da esfera $x^2+y^2+z^2=1$.`,
        hint: r`Gauss e esféricas.`,
        understand: r`$\operatorname{div}F=3(x^2+y^2+z^2)=3\rho^2$.`,
        steps: [
          r`$\displaystyle\iiint3\rho^2\,dV=\int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^13\rho^2\cdot\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$.`,
          r`$=3\cdot\frac15\cdot2\cdot2\pi=\dfrac{12\pi}{5}$.`,
        ],
        answer: r`$\dfrac{12\pi}{5}$`,
        takeaway: r`**Bola:** depois de Gauss, esféricas.`,
      },
      {
        statement: r`Calcule o fluxo de $F=(xy,\ yz,\ xz)$ para fora do cubo $[0,1]^3$.`,
        hint: r`$\operatorname{div}F=y+z+x$.`,
        understand: r`Seis faces pela conta direta; uma integral tripla por Gauss.`,
        steps: [
          r`$\operatorname{div}F=y+z+x$.`,
          r`Cada termo integra $\frac12$ no cubo: total $\dfrac32$.`,
        ],
        answer: r`$\dfrac32$`,
        takeaway: r`**Caixa com 6 faces?** Gauss.`,
      },
    ],
    [
      {
        statement: r`Calcule o fluxo de $F=(x,y,z)$ para cima através do paraboloide $z=1-x^2-y^2$, $z\ge0$ (superfície aberta).`,
        hint: r`Feche com o disco $z=0$.`,
        understand: r`Gauss pede superfície fechada: acrescente a tampa, aplique e tire a tampa.`,
        steps: [
          r`Sólido $E$: debaixo do paraboloide e acima de $z=0$. Volume $=\displaystyle\int_0^{2\pi}\!\!\int_0^1(1-r^2)\,r\,dr\,d\theta=\frac\pi2$.`,
          r`$\operatorname{div}F=3$: fluxo total para fora $=\dfrac{3\pi}{2}$.`,
          r`Tampa $z=0$, normal para baixo: $F\cdot\mathbf n=-z=0$, fluxo $0$.`,
          r`Paraboloide: $\dfrac{3\pi}{2}-0=\dfrac{3\pi}{2}$.`,
        ],
        answer: r`$\dfrac{3\pi}{2}$`,
        pitfalls: [r`Aplicar Gauss direto numa superfície aberta.`],
        takeaway: r`**Superfície aberta:** feche, use Gauss e subtraia a tampa.`,
      },
      {
        statement: r`Calcule o fluxo de $F=(x,y,0)$ para fora do cilindro sólido $x^2+y^2\le4$, $0\le z\le3$ (com as tampas).`,
        hint: r`$\operatorname{div}F=2$.`,
        understand: r`Compare com a conta direta da aula 13 (só a lateral deu $24\pi$).`,
        steps: [
          r`$\displaystyle\iiint2\,dV=2\cdot\pi\cdot4\cdot3=24\pi$.`,
          r`Nas tampas $F\cdot\mathbf k=0$: todo o fluxo sai pela lateral, como na aula 13.`,
        ],
        answer: r`$24\pi$`,
        takeaway: r`**Duas contas, mesmo resultado:** boa forma de conferir.`,
      },
    ],
    [
      {
        statement: r`Seja $F=\dfrac{(x,y,z)}{(x^2+y^2+z^2)^{3/2}}$ (campo de uma carga na origem). Mostre que $\operatorname{div}F=0$ fora da origem, mas que o fluxo para fora da esfera de raio $a$ vale $4\pi$. Por que Gauss não dá $0$?`,
        hint: r`Na esfera, $F\cdot\mathbf n=\frac1{a^2}$.`,
        understand: r`Gauss exige $F$ definido em todo o sólido; aqui ele explode na origem.`,
        steps: [
          r`Com $\rho=\sqrt{x^2+y^2+z^2}$: $P_x=\dfrac{\rho^2-3x^2}{\rho^5}$, e somando as três: $\dfrac{3\rho^2-3\rho^2}{\rho^5}=0$.`,
          r`Na esfera, $\mathbf n=\frac{(x,y,z)}{a}$ e $F\cdot\mathbf n=\dfrac{a^2}{a^3\cdot a}=\dfrac1{a^2}$.`,
          r`Fluxo $=\dfrac1{a^2}\cdot4\pi a^2=4\pi$.`,
          r`A origem está dentro da bola e $F$ não é definido lá: Gauss não se aplica.`,
        ],
        answer: r`O fluxo é $4\pi$ para qualquer $a$; Gauss não vale porque $F$ não existe na origem.`,
        takeaway: r`**Singularidade dentro do sólido:** não use Gauss direto (é a Lei de Gauss da Física).`,
      },
    ],
  ],
  moreTopics: [],
};
