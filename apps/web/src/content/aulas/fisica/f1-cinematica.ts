import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f1Vetores: Lesson = {
  slug: "vetores",
  title: "Vetores",
  summary: "Grandezas escalares e vetoriais, componentes, soma, produto escalar e produto vetorial.",
  goals: [
    "Distinguir grandezas escalares e vetoriais",
    "Decompor vetores em componentes e somá-los",
    "Calcular produto escalar e ângulo entre vetores",
    "Calcular produto vetorial e usar a regra da mão direita",
  ],
  sections: [
    {
      id: "por-que",
      title: "Por que a física precisa de vetores",
      blocks: [
        {
          type: "text",
          text: r`Se alguém diz "andei $5$ km", você sabe o tamanho da caminhada, mas não tem ideia de onde a pessoa foi parar: falta dizer **para onde**. Grandezas assim, que precisam de **módulo** (tamanho), **direção** (a reta ao longo da qual acontecem) e **sentido** (para que lado nessa reta), são chamadas de **vetores**. É o caso do deslocamento, da velocidade, da aceleração e da força. Já massa, tempo, temperatura e energia ficam completamente definidas apenas com um número e uma unidade: são grandezas **escalares**.`,
        },
        {
          type: "intuition",
          title: "Por que isso muda a conta",
          text: r`$3\text{ kg} + 4\text{ kg}$ dá sempre $7\text{ kg}$, sem mistério. Mas se duas pessoas empurram uma caixa com forças de $3\text{ N}$ e $4\text{ N}$, o resultado pode ser $7\text{ N}$ (empurrando juntas), $1\text{ N}$ (uma contra a outra) ou $5\text{ N}$ (em ângulo reto). Boa parte dos erros em Física 1 acontece quando alguém soma vetores como se fossem números comuns.`,
        },
        {
          type: "compare",
          title: "Grandeza Escalar vs. Grandeza Vetorial",
          left: {
            label: "Escalar (só número + unidade)",
            tone: "neutral",
            items: [
              r`Exemplos: massa, tempo, temperatura, energia, distância percorrida.`,
              r`Não tem orientação no espaço (não faz sentido dizer "$5\text{ kg}$ para o norte").`,
              r`Soma-se pela aritmética comum: $3 + 4 = 7$.`,
            ],
          },
          right: {
            label: "Vetor (módulo + direção + sentido)",
            tone: "neutral",
            items: [
              r`Exemplos: deslocamento, velocidade, aceleração, força, campo elétrico.`,
              r`Representado por uma seta $\vec A$ de tamanho $|\vec A|=A$.`,
              r`Soma-se levando em conta o ângulo entre as setas (ou por componentes).`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Duas forças perpendiculares ($90°$ entre si), uma de $3\text{ N}$ para o leste e outra de $4\text{ N}$ para o norte, atuam sobre um bloco. Qual é o módulo da força resultante?`,
          options: [
            {
              label: r`$7\text{ N}$`,
              feedback: r`Cuidado! $3 + 4 = 7\text{ N}$ só aconteceria se as duas forças apontassem exatamente no mesmo sentido. Como formam $90°$, elas formam os catetos de um triângulo retângulo.`,
            },
            {
              label: r`$5\text{ N}$`,
              correct: true,
              feedback: r`Perfeito! Por Pitágoras, $|\vec R| = \sqrt{3^2 + 4^2} = \sqrt{25} = 5\text{ N}$, apontando na diagonal entre leste e norte.`,
            },
            {
              label: r`$1\text{ N}$`,
              feedback: r`Isso aconteceria se elas apontassem em sentidos opostos ($180°$ entre si). Com $90°$, use Pitágoras.`,
            },
          ],
        },
      ],
    },
    {
      id: "componentes",
      title: "Componentes: transformar seta em números",
      blocks: [
        {
          type: "text",
          text: r`Somar dois ou três vetores desenhando triângulos e aplicando lei dos cossenos dá muito trabalho. O jeito limpo e universal é trocar cada seta pelas suas **componentes** ao longo dos eixos $x$, $y$ e $z$. Assim, em vez de fazer geometria com ângulos tortos, você passa a somar números comuns em cada eixo separado.`,
        },
        {
          type: "intuition",
          title: "Pense na sombra de uma lanterna",
          text: r`Imagine o vetor $\vec A$ como uma vareta inclinada no plano $xy$. Se você acender uma lanterna bem acima dele, a sombra projetada no chão (eixo $x$) tem tamanho $A_x$. Se acender outra lanterna na horizontal, a sombra na parede (eixo $y$) tem tamanho $A_y$. Essas duas sombras perpendiculares carregam toda a informação do vetor original.`,
        },
        {
          type: "formula",
          title: "Componentes, módulo e direção",
          text: r`$$\vec A = A_x\hat i + A_y\hat j + A_z\hat k, \qquad |\vec A| = \sqrt{A_x^2 + A_y^2 + A_z^2}$$ No plano $xy$, para um vetor formando ângulo $\theta$ com o semieixo $+x$: $$A_x = A\cos\theta, \qquad A_y = A\sin\theta, \qquad \tan\theta = \frac{A_y}{A_x}$$`,
        },
        {
          type: "text",
          text: r`Os símbolos $\hat i$, $\hat j$ e $\hat k$ são os **versores** (vetores de módulo $1$) que apontam nos sentidos positivos de $x$, $y$ e $z$. Escrever $\vec A = 3\hat i + 4\hat j$ significa simplesmente: "ande $3$ unidades para a direita e $4$ para cima".`,
        },
        {
          type: "formula",
          title: "Soma de vetores por componentes",
          text: r`$$\vec A + \vec B = (A_x + B_x)\hat i + (A_y + B_y)\hat j + (A_z + B_z)\hat k$$ Geometricamente, basta colocar a cauda de $\vec B$ na ponta de $\vec A$: o vetor soma sai da cauda de $\vec A$ e chega à ponta de $\vec B$.`,
        },
        {
          type: "recipe",
          title: "Roteiro para somar quaisquer vetores sem errar",
          steps: [
            r`**Faça um rascunho rápido** dos vetores nos eixos $x$ e $y$ para enxergar o sinal ($+$ ou $-$) de cada componente.`,
            r`**Decomponha cada vetor:** use cosseno na componente colada (adjacente) ao ângulo dado e seno na oposta.`,
            r`**Some eixo por eixo:** $R_x = A_x + B_x + \dots$ e $R_y = A_y + B_y + \dots$`,
            r`**Reconstrua o vetor final** com $|\vec R| = \sqrt{R_x^2 + R_y^2}$ e ajuste o ângulo de acordo com o quadrante do seu rascunho.`,
          ],
        },
        {
          type: "warning",
          text: r`**Cuidado com o quadrante:** a função $\arctan(A_y/A_x)$ na calculadora só devolve ângulos entre $-90°$ e $+90°$ (1º e 4º quadrantes). Se $A_x < 0$, o vetor aponta para a esquerda (2º ou 3º quadrante) e você precisa **somar $180°$** ao valor da calculadora.`,
        },
        {
          type: "warning",
          text: r`**Seno ou cosseno?** Nunca decore "$x$ é cosseno". O cosseno vai sempre na componente **adjacente** ao ângulo informado. Se o enunciado medir o ângulo a partir do eixo $y$ (vertical), então $A_y = A\cos\theta$ e $A_x = A\sin\theta$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Somando vetores por componentes",
          open: true,
          statement: r`Um vetor $\vec A$ tem módulo $10$ e faz $37°$ acima do eixo $+x$ ($\cos37°\approx 0{,}8$ e $\sin37°\approx 0{,}6$). Outro vetor é $\vec B = -2\hat i + 2\hat j$. Determine $\vec R = \vec A + \vec B$, seu módulo e o ângulo com o eixo $+x$.`,
          understand: r`Como $\vec A$ foi dado em módulo e ângulo e $\vec B$ já está em componentes, o primeiro passo é colocar tudo na mesma língua: decompomos $\vec A$ em $\hat i$ e $\hat j$ para depois somar cada eixo separadamente.`,
          steps: [
            r`**Decomponha $\vec A$:** o ângulo de $37°$ é medido a partir do eixo $+x$, então $x$ é o lado adjacente e $y$ é o oposto: $$A_x = 10\cos37° = 10\cdot 0{,}8 = 8, \qquad A_y = 10\sin37° = 10\cdot 0{,}6 = 6.$$ Logo, $\vec A = 8\hat i + 6\hat j$.`,
            r`**Some componente a componente:** $$\vec R = (8 + (-2))\hat i + (6 + 2)\hat j = 6\hat i + 8\hat j.$$`,
            r`**Calcule o módulo e o ângulo:** como $R_x = 6 > 0$ e $R_y = 8 > 0$, o vetor está no 1º quadrante: $$|\vec R| = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = 10, \qquad \theta = \arctan\!\left(\frac{8}{6}\right) \approx 53{,}1°.$$`,
          ],
          answer: r`$\vec R = 6\hat i + 8\hat j$, $|\vec R| = 10$ e $\theta \approx 53{,}1°$`,
          pitfalls: [
            r`Somar diretamente os módulos ($10 + \sqrt{8} \approx 12{,}8$): os vetores não são paralelos, então não se somam os tamanhos.`,
          ],
          takeaway: r`Transforme todos os vetores em componentes $(A_x, A_y)$, some eixo por eixo e só no final calcule módulo e ângulo.`,
        },
      ],
    },
    {
      id: "produtos",
      title: "Os dois produtos: escalar e vetorial",
      blocks: [
        {
          type: "text",
          text: r`Em física, existem duas maneiras diferentes de multiplicar vetores, e cada uma responde a uma pergunta geométrica específica. O **produto escalar** mede o quanto um vetor acompanha a direção do outro e devolve um **número** (como no cálculo do trabalho $W = \vec F\cdot\vec d$). Já o **produto vetorial** mede a área/rotação formada pelos dois vetores e devolve um **novo vetor perpendicular** ao plano deles (como no torque $\vec\tau = \vec r\times\vec F$).`,
        },
        {
          type: "formula",
          title: "Produto escalar",
          text: r`$$\vec A\cdot\vec B = AB\cos\phi = A_xB_x + A_yB_y + A_zB_z$$ Aqui $\phi$ é o menor ângulo entre $\vec A$ e $\vec B$ (entre $0°$ e $180°$). Isolando o cosseno, achamos o ângulo entre dois vetores dados por componentes: $$\cos\phi = \frac{\vec A\cdot\vec B}{AB}$$`,
        },
        {
          type: "formula",
          title: "Produto vetorial",
          text: r`$$|\vec A\times\vec B| = AB\sin\phi, \qquad \vec A\times\vec B = \begin{vmatrix}\hat i & \hat j & \hat k \\ A_x & A_y & A_z \\ B_x & B_y & B_z\end{vmatrix}$$ O módulo $|\vec A\times\vec B|$ é igual à **área do paralelogramo** formado pelos lados $\vec A$ e $\vec B$.`,
        },
        {
          type: "compare",
          title: "Produto Escalar vs. Produto Vetorial",
          left: {
            label: "Produto Escalar (A · B)",
            tone: "neutral",
            items: [
              r`Resultado é um **número** (escalar).`,
              r`Mede alinhamento ($\cos\phi$): máximo quando paralelos ($\phi=0°$).`,
              r`Vale **zero** quando os vetores são perpendiculares ($\phi=90°$).`,
              r`A ordem não muda nada: $\vec A\cdot\vec B = \vec B\cdot\vec A$.`,
            ],
          },
          right: {
            label: "Produto Vetorial (A × B)",
            tone: "neutral",
            items: [
              r`Resultado é um **vetor** perpendicular ao plano de $\vec A$ e $\vec B$.`,
              r`Mede perpendicularidade ($\sin\phi$): máximo quando perpendiculares ($\phi=90°$).`,
              r`Vale **$\vec 0$** quando os vetores são paralelos ($\phi=0°$ ou $180°$).`,
              r`Trocar a ordem **inverte o sinal**: $\vec B\times\vec A = -\vec A\times\vec B$.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Regra da mão direita:** estique os dedos da mão direita na direção de $\vec A$ e curve-os em direção a $\vec B$ (pelo menor ângulo); o polegar aponta o sentido de $\vec A\times\vec B$.`,
            r`**Ciclo dos versores:** $\hat i\times\hat j=\hat k$, $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$. Na ordem contrária, ganha sinal negativo (ex.: $\hat j\times\hat i=-\hat k$).`,
            r`**Vetores iguais:** qualquer vetor vezes ele mesmo no produto vetorial dá zero ($\hat i\times\hat i=\vec 0$), pois $\sin 0° = 0$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando produto escalar e produto vetorial",
          open: true,
          statement: r`Dados $\vec A=3\hat i+4\hat j$ e $\vec B=4\hat i-3\hat j$, calcule $\vec A\cdot\vec B$ e $\vec A\times\vec B$.`,
          understand: r`Os dois vetores estão escritos em componentes no plano $xy$ ($A_z=0$ e $B_z=0$). Podemos usar a fórmula direta das componentes para os dois produtos e depois conferir o módulo pelo ângulo.`,
          steps: [
            r`**Produto escalar:** multiplique cada componente correspondente e some: $$\vec A\cdot\vec B = A_xB_x + A_yB_y = 3\cdot 4 + 4\cdot(-3) = 12 - 12 = 0.$$ Como o produto escalar deu zero (e os vetores não são nulos), $\vec A$ e $\vec B$ são **perpendiculares** ($\phi = 90°$).`,
            r`**Produto vetorial:** montando o determinante com $A_z=B_z=0$, apenas o termo em $\hat k$ sobrevive: $$\vec A\times\vec B = \begin{vmatrix}\hat i & \hat j & \hat k \\ 3 & 4 & 0 \\ 4 & -3 & 0\end{vmatrix} = (3\cdot(-3) - 4\cdot 4)\hat k = (-9 - 16)\hat k = -25\hat k.$$`,
            r`**Conferência geométrica:** temos $|\vec A|=\sqrt{3^2+4^2}=5$ e $|\vec B|=\sqrt{4^2+(-3)^2}=5$. Como $\phi=90°$, $|\vec A\times\vec B| = AB\sin90° = 5\cdot 5\cdot 1 = 25$, batendo com $|-25\hat k|=25$.`,
          ],
          answer: r`$\vec A\cdot\vec B=0$ e $\vec A\times\vec B=-25\hat k$`,
          pitfalls: [
            r`Esquecer o sinal de menos do termo $\hat j$ ao expandir determinantes $3\times 3$ com componentes $z$ não nulas.`,
            r`Escrever apenas $-25$ no produto vetorial: ele é um **vetor**, então precisa do versor $\hat k$.`,
          ],
          takeaway: r`Produto escalar $=0$ é o teste mais rápido da prova para verificar se dois vetores são perpendiculares.`,
        },
        {
          type: "checkpoint",
          question: r`Dois vetores não nulos $\vec u$ e $\vec v$ satisfazem $\vec u\times\vec v = \vec 0$. O que podemos garantir sobre eles?`,
          options: [
            {
              label: r`São perpendiculares ($90°$)`,
              feedback: r`Cuidado! Vetores perpendiculares zeram o produto **escalar** ($\cos 90°=0$), mas tornam o produto vetorial máximo ($\sin 90°=1$).`,
            },
            {
              label: r`São paralelos (mesmo sentido ou sentidos opostos)`,
              correct: true,
              feedback: r`Exato! Como $|\vec u\times\vec v|=uv\sin\phi=0$ e $u,v\neq 0$, temos $\sin\phi=0$, logo $\phi=0°$ ou $\phi=180°$.`,
            },
            {
              label: r`Têm o mesmo módulo`,
              feedback: r`O módulo não precisa ser igual: quaisquer dois vetores na mesma direção têm produto vetorial nulo.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Módulo de $\vec A=6\hat i+8\hat j$.`, r`As componentes são os catetos; o módulo, a hipotenusa.`, [r`$|\vec A|=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}$.`], r`$10$`, {
        pitfalls: [r`Somar $6+8=14$. Componentes perpendiculares se combinam por Pitágoras.`],
        takeaway: r`$|\vec A|=\sqrt{A_x^2+A_y^2+A_z^2}$.`,
      }),
      exm(r`Componentes de um vetor de módulo $10$ a $30°$ do eixo $x$.`, r`Adjacente ao ângulo: cosseno; oposto: seno.`, [r`O ângulo está colado ao eixo $x$: $A_x=10\cos30°=10\cdot0{,}866\approx8{,}66$.`, r`$A_y=10\sin30°=10\cdot0{,}5=5$.`, r`Confira: $\sqrt{8{,}66^2+5^2}\approx10$. ✓`], r`$A_x\approx8{,}66$ e $A_y=5$`, {
        takeaway: r`Componente $=$ módulo $\times$ (cosseno do ângulo com aquele eixo).`,
      }),
      exm(r`$\vec A=2\hat i+\hat j$, $\vec B=\hat i-3\hat j$. Calcule $\vec A+\vec B$.`, r`Some $\hat i$ com $\hat i$ e $\hat j$ com $\hat j$.`, [r`$x$: $2+1=3$. $y$: $1+(-3)=-2$.`], r`$3\hat i-2\hat j$`, {
        takeaway: r`Soma de vetores é soma componente a componente.`,
      }),
      exm(r`Velocidade, massa, força e tempo: quais são vetores?`, r`Pergunte: "faz sentido dizer para onde?"`, [r`Velocidade: "$10$ m/s para o norte" faz sentido. Força: "$5$ N para cima" também. São vetores.`, r`Massa e tempo não têm direção: escalares.`], r`Velocidade e força`, {
        takeaway: r`Se a grandeza precisa de "para onde", é vetor.`,
      }),
      exm(r`Quanto vale $\hat i\times\hat j$?`, r`Regra da mão direita, ou o ciclo $i\to j\to k$.`, [r`Na ordem do ciclo $\hat i\to\hat j\to\hat k$, o produto de dois seguidos dá o próximo, com sinal $+$.`], r`$\hat k$`, {
        pitfalls: [r`Trocar a ordem: $\hat j\times\hat i=-\hat k$.`],
        takeaway: r`$\hat i\times\hat j=\hat k$, $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$.`,
      }),
    ],
    [
      exm(r`Ângulo entre $\vec A=\hat i+\hat j$ e $\vec B=\hat i$.`, r`$\cos\phi=\frac{\vec A\cdot\vec B}{AB}$.`, [r`$\vec A\cdot\vec B=1\cdot1+1\cdot0=1$.`, r`$A=\sqrt2$, $B=1$: $\cos\phi=\frac{1}{\sqrt2}$, então $\phi=45°$.`], r`$45°$`, {
        takeaway: r`Ângulo entre vetores: produto escalar dividido pelo produto dos módulos.`,
      }),
      exm(r`Direção de $\vec A=-3\hat i+3\hat j$.`, r`Desenhe: $x$ negativo, $y$ positivo. Segundo quadrante.`, [r`$\arctan\frac{3}{-3}=\arctan(-1)$: a calculadora dá $-45°$, que está no 4º quadrante. Errado!`, r`O vetor está no 2º quadrante: some $180°$: $-45°+180°=135°$.`], r`$135°$ com o eixo $x$`, {
        pitfalls: [r`Aceitar o $-45°$ da calculadora sem desenhar o vetor.`],
        takeaway: r`Se $A_x<0$, some $180°$ ao $\arctan$.`,
      }),
      exm(r`$\vec A=2\hat i+3\hat j-\hat k$, $\vec B=\hat i-\hat j+2\hat k$. Calcule $\vec A\cdot\vec B$.`, r`Multiplique componente a componente e some.`, [r`$2\cdot1+3\cdot(-1)+(-1)\cdot2=2-3-2=-3$.`, r`Negativo: o ângulo entre eles passa de $90°$.`], r`$-3$`, {
        takeaway: r`O sinal do produto escalar diz se o ângulo é agudo ($+$), reto ($0$) ou obtuso ($-$).`,
      }),
      exm(r`Uma pessoa anda $3$ km para leste e $4$ km para norte. Deslocamento?`, r`Deslocamento é vetor: dê módulo e direção.`, [r`Leste $=\hat i$, norte $=\hat j$: $\vec d=3\hat i+4\hat j$ km.`, r`Módulo: $\sqrt{9+16}=5$ km.`, r`Direção: $\arctan\frac43\approx53{,}1°$ a partir do leste, rumo ao norte.`], r`$5$ km a $53{,}1°$ ao norte do leste`, {
        pitfalls: [r`Responder $7$ km: isso é a distância percorrida, não o deslocamento.`],
        takeaway: r`Resposta vetorial completa: módulo **e** direção.`,
      }),
      exm(r`Para que valor de $a$ os vetores $a\hat i+2\hat j$ e $4\hat i-6\hat j$ são perpendiculares?`, r`Perpendiculares $\iff$ produto escalar zero.`, [r`$a\cdot4+2\cdot(-6)=4a-12$.`, r`$4a-12=0\Rightarrow a=3$.`], r`$a=3$`, {
        takeaway: r`"Perpendicular" em prova quase sempre vira "produto escalar $=0$".`,
      }),
    ],
    [
      exm(r`Calcule $(2\hat i+\hat j)\times(\hat i+3\hat k)$.`, r`Monte o determinante com $\hat i,\hat j,\hat k$ na 1ª linha.`, [r`Linhas: $(\hat i,\hat j,\hat k)$, $(2,1,0)$, $(1,0,3)$.`, r`$\hat i(1\cdot3-0\cdot0)-\hat j(2\cdot3-0\cdot1)+\hat k(2\cdot0-1\cdot1)$.`, r`$=3\hat i-6\hat j-\hat k$.`], r`$3\hat i-6\hat j-\hat k$`, {
        understand: r`Componentes que faltam valem zero: $2\hat i+\hat j$ é $(2,1,0)$ e $\hat i+3\hat k$ é $(1,0,3)$.`,
        pitfalls: [r`Esquecer o sinal de menos no termo do $\hat j$.`],
        takeaway: r`Determinante: $+\hat i$, $-\hat j$, $+\hat k$. Confira: o resultado tem produto escalar zero com os dois vetores.`,
      }),
      exm(r`Área do paralelogramo formado por $\vec A=3\hat i$ e $\vec B=2\hat i+4\hat j$.`, r`Área $=|\vec A\times\vec B|$.`, [r`No plano: $\vec A\times\vec B=(A_xB_y-A_yB_x)\hat k=(3\cdot4-0\cdot2)\hat k=12\hat k$.`, r`Área $=12$. (Faz sentido: base $3$, altura $4$.)`], r`$12$`, {
        takeaway: r`Módulo do produto vetorial $=$ área do paralelogramo; metade dele, a do triângulo.`,
      }),
      exm(r`Três forças: $10$ N a $0°$, $10$ N a $90°$ e $F$. Qual $F$ equilibra as outras?`, r`Equilíbrio: soma das três $=\vec 0$.`, [r`As duas conhecidas: $10\hat i+10\hat j$.`, r`$\vec F=-(10\hat i+10\hat j)$, módulo $\sqrt{200}\approx14{,}1$ N.`, r`Aponta para o 3º quadrante: $45°+180°=225°$.`], r`$14{,}1$ N a $225°$`, {
        takeaway: r`A força que equilibra é a resultante das outras com o sinal trocado.`,
      }),
      exm(r`Componente de $\vec A=4\hat i+3\hat j$ na direção de $\hat u=\frac{\hat i+\hat j}{\sqrt2}$.`, r`Projeção numa direção unitária: $\vec A\cdot\hat u$.`, [r`$\vec A\cdot\hat u=\frac{4\cdot1+3\cdot1}{\sqrt2}=\frac{7}{\sqrt2}\approx4{,}95$.`], r`$\approx4{,}95$`, {
        pitfalls: [r`Usar $\hat i+\hat j$ sem dividir por $\sqrt2$: a direção precisa ser **unitária**.`],
        takeaway: r`Componente de $\vec A$ numa direção $=\vec A\cdot\hat u$, com $|\hat u|=1$.`,
      }),
      exm(r`$|\vec A|=5$, $|\vec B|=3$, $\phi=60°$. Calcule $|\vec A+\vec B|$.`, r`$|\vec A+\vec B|^2=A^2+B^2+2AB\cos\phi$.`, [r`$(\vec A+\vec B)\cdot(\vec A+\vec B)=A^2+B^2+2\vec A\cdot\vec B$.`, r`$25+9+2\cdot5\cdot3\cdot\frac12=49$, logo $|\vec A+\vec B|=7$.`], r`$7$`, {
        pitfalls: [r`Usar $-2AB\cos\phi$ (essa é a lei dos cossenos para a **diferença**, ou com o ângulo interno do triângulo).`],
        takeaway: r`Módulo da soma: $\sqrt{A^2+B^2+2AB\cos\phi}$, com $\phi$ o ângulo entre os vetores.`,
      }),
    ],
    [
      exm(r`Mostre que $|\vec A\times\vec B|^2+(\vec A\cdot\vec B)^2=A^2B^2$.`, r`Use as fórmulas com seno e cosseno.`, [r`$|\vec A\times\vec B|^2=A^2B^2\sin^2\phi$ e $(\vec A\cdot\vec B)^2=A^2B^2\cos^2\phi$.`, r`Somando: $A^2B^2(\sin^2\phi+\cos^2\phi)=A^2B^2$.`], r`Identidade verificada`, {
        takeaway: r`Escalar e vetorial são as "partes cosseno e seno" da relação entre dois vetores.`,
      }),
      exm(r`Volume do paralelepípedo de arestas $\hat i$, $\hat i+\hat j$ e $\hat i+\hat j+\hat k$.`, r`Produto misto: $|\vec A\cdot(\vec B\times\vec C)|$.`, [r`$\vec B\times\vec C=(1,1,0)\times(1,1,1)=\hat i(1-0)-\hat j(1-0)+\hat k(1-1)=\hat i-\hat j$.`, r`$\vec A\cdot(\hat i-\hat j)=1$.`], r`$1$`, {
        takeaway: r`Volume $=|\vec A\cdot(\vec B\times\vec C)|$: área da base (vetorial) vezes altura (escalar).`,
      }),
      exm(r`Um avião voa a $200$ km/h para o norte com vento de $50$ km/h para leste. Velocidade em relação ao solo?`, r`Velocidade em relação ao solo $=$ do avião em relação ao ar $+$ do vento.`, [r`$\vec v=50\hat i+200\hat j$ km/h (leste $=\hat i$).`, r`Módulo: $\sqrt{200^2+50^2}\approx206$ km/h.`, r`Desvio: $\arctan\frac{50}{200}\approx14°$, medido a partir do norte.`], r`$\approx206$ km/h, $14°$ a leste do norte`, {
        takeaway: r`Velocidades relativas se somam como vetores.`,
      }),
      exm(r`Ache um vetor unitário perpendicular a $\hat i+\hat j$ e $\hat j+\hat k$.`, r`O produto vetorial é perpendicular aos dois; depois divida pelo módulo.`, [r`$(1,1,0)\times(0,1,1)=\hat i(1-0)-\hat j(1-0)+\hat k(1-0)=\hat i-\hat j+\hat k$.`, r`Módulo $\sqrt3$; divida.`], r`$\frac{1}{\sqrt3}(\hat i-\hat j+\hat k)$`, {
        takeaway: r`Perpendicular a dois vetores: produto vetorial. Unitário: divida pelo módulo. (O oposto também serve.)`,
      }),
      exm(r`Se $\vec A\cdot\vec B=|\vec A\times\vec B|$, qual o ângulo entre eles?`, r`$AB\cos\phi=AB\sin\phi$.`, [r`Cancele $AB$: $\cos\phi=\sin\phi\Rightarrow\tan\phi=1$.`, r`Entre $0°$ e $180°$: $\phi=45°$.`], r`$45°$`, {
        takeaway: r`Troque os produtos pelas formas com $\cos$ e $\sin$ e compare.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Velocidade: Lesson = {
  slug: "velocidade-e-aceleracao",
  title: "Velocidade e Aceleração",
  summary: "Posição, deslocamento, velocidade média e instantânea, aceleração e leitura de gráficos.",
  goals: [
    "Diferenciar deslocamento e distância percorrida",
    "Calcular velocidades e acelerações médias e instantâneas",
    "Derivar e integrar a posição no tempo",
    "Ler gráficos de posição e velocidade",
  ],
  sections: [
    {
      id: "posicao",
      title: "Posição, deslocamento e distância",
      blocks: [
        {
          type: "text",
          text: r`Para descrever o movimento em linha reta, o primeiro passo é escolher um ponto de referência (a **origem**, $x=0$) e decidir qual lado é o sentido positivo. A **posição** $x(t)$ diz onde o corpo está em cada instante e pode ser positiva, zero ou negativa. Quando o corpo muda de lugar entre dois instantes, medimos isso de duas formas que não podem ser confundidas: o **deslocamento** e a **distância percorrida**.`,
        },
        {
          type: "intuition",
          title: "GPS em linha reta vs. odômetro do carro",
          text: r`O **deslocamento** $\Delta x = x_f - x_i$ só olha onde você começou e onde terminou — não importa se você deu voltas no quarteirão no meio do caminho. Já a **distância percorrida** funciona como o odômetro do painel: soma cada metro andado, tanto na ida quanto na volta, e nunca diminui.`,
        },
        {
          type: "compare",
          title: "Deslocamento vs. Distância percorrida",
          left: {
            label: "Deslocamento (Δx = x_f - x_i)",
            tone: "neutral",
            items: [
              r`Depende apenas das posições inicial e final.`,
              r`Pode ser positivo, negativo ou zero.`,
              r`Dividido por $\Delta t$, dá a **velocidade média**.`,
            ],
          },
          right: {
            label: "Distância percorrida (d)",
            tone: "neutral",
            items: [
              r`Soma o comprimento de todos os trechos, inclusive idas e voltas.`,
              r`É sempre maior ou igual a zero.`,
              r`Dividida por $\Delta t$, dá a **rapidez média**.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Exemplo que confunde:** quem dá uma volta completa numa pista de $400$ m e volta ao ponto de partida percorre uma **distância** de $400$ m, mas tem **deslocamento zero** ($\Delta x = 0$). Por isso a velocidade média dessa volta é zero, enquanto a rapidez média não é.`,
        },
      ],
    },
    {
      id: "definicoes",
      title: "Velocidade e aceleração: médias e instantâneas",
      blocks: [
        {
          type: "text",
          text: r`A velocidade **média** olha apenas o saldo de um intervalo inteiro $\Delta t$ (como calcular a média da viagem dividindo quilômetros por horas). Já a velocidade **instantânea** é o que o velocímetro mostra num único instante — ela aparece quando encolhemos $\Delta t$ até quase zero, virando uma **derivada**. A mesma lógica liga a aceleração média à aceleração instantânea.`,
        },
        {
          type: "formula",
          title: "As quatro definições da cinemática 1D",
          text: r`$$v_m = \frac{\Delta x}{\Delta t}, \qquad v = \frac{dx}{dt}, \qquad a_m = \frac{\Delta v}{\Delta t}, \qquad a = \frac{dv}{dt} = \frac{d^2x}{dt^2}$$ No SI, $x$ é medido em $\text{m}$, $v$ em $\text{m/s}$ (para passar de $\text{km/h}$ para $\text{m/s}$, divida por $3{,}6$) e $a$ em $\text{m/s}^2$.`,
        },
        {
          type: "intuition",
          title: "Aceleração negativa sempre significa frear?",
          text: r`**Não!** O sinal de $a$ sozinho só diz para que lado a velocidade está sendo puxada. Se você está dirigindo de ré ($v < 0$) e pisa mais no acelerador ($a < 0$), sua rapidez aumenta! Quem decide se o corpo está ganhando ou perdendo rapidez é a comparação entre os sinais de $v$ e $a$.`,
        },
        {
          type: "compare",
          title: "Acelerando vs. Freando",
          left: {
            label: "Ganha rapidez (mesmo sinal)",
            tone: "good",
            items: [
              r`$v > 0$ e $a > 0$: vai para a frente cada vez mais rápido.`,
              r`$v < 0$ e $a < 0$: vai para trás (de ré) cada vez mais rápido.`,
              r`Em ambos os casos, $|v|$ **aumenta**.`,
            ],
          },
          right: {
            label: "Freia (sinais opostos)",
            tone: "bad",
            items: [
              r`$v > 0$ e $a < 0$: vai para a frente, mas diminuindo o ritmo.`,
              r`$v < 0$ e $a > 0$: vai para trás, desacelerando até parar.`,
              r`Em ambos os casos, $|v|$ **diminui**.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Velocidade média não é a média das velocidades.** Ir a $30$ km/h e voltar o mesmo caminho a $60$ km/h não dá $45$ km/h de média: você passa o dobro do **tempo** no trecho lento, então ele pesa mais. Sempre calcule $\dfrac{\text{distância total}}{\text{tempo total}}$.`,
        },
        {
          type: "checkpoint",
          question: r`Em uma estrada reta, um carro se move no sentido negativo ($v = -15$ m/s) e sua aceleração naquele instante é $a = -3$ m/s². O que está acontecendo com o módulo da velocidade do carro?`,
          options: [
            {
              label: r`Está diminuindo (o carro está freando)`,
              feedback: r`Cuidado com a armadilha do sinal! Aqui $v$ e $a$ são **ambos negativos**, então a aceleração empurra no mesmo sentido em que o carro já vai.`,
            },
            {
              label: r`Está aumentando (o carro está ficando mais rápido para trás)`,
              correct: true,
              feedback: r`Isso mesmo! Como $v$ e $a$ têm o mesmo sinal, após $1$ s a velocidade passa de $-15$ para $-18$ m/s: a rapidez aumentou de $15$ para $18$ m/s.`,
            },
            {
              label: r`Permanece constante`,
              feedback: r`A rapidez só ficaria constante se a aceleração fosse zero.`,
            },
          ],
        },
      ],
    },
    {
      id: "graficos",
      title: "Lendo gráficos (e o caminho de volta: integrar)",
      blocks: [
        {
          type: "text",
          text: r`Cálculo e gráficos contam a mesma história. Para descer a escada ($x \to v \to a$), você **deriva** — o que no gráfico significa olhar a **inclinação** da reta tangente. Para subir a escada de volta ($a \to v \to x$), você **integra** — o que no gráfico significa calcular a **área** entre a curva e o eixo do tempo.`,
        },
        {
          type: "recipe",
          title: "Como ler qualquer gráfico de cinemática sem confundir",
          steps: [
            r`**Confira o eixo vertical antes de tudo:** é posição $x(t)$, velocidade $v(t)$ ou aceleração $a(t)$?`,
            r`**No gráfico $x(t)$:** a inclinação dá $v$. Reta inclinada $=$ $v$ constante; pico ou vale (tangente horizontal) $=$ $v=0$ (o corpo parou e inverteu o sentido).`,
            r`**No gráfico $v(t)$:** a inclinação dá $a$, e a **área** sob a curva dá o deslocamento $\Delta x$ (área abaixo do eixo $t$ entra com sinal negativo).`,
            r`**No gráfico $a(t)$:** a área sob a curva dá a variação de velocidade $\Delta v$.`,
          ],
        },
        {
          type: "formula",
          title: "O caminho de volta: integrando com condição inicial",
          text: r`$$v(t) = v_0 + \int_0^t a(t')\,dt', \qquad x(t) = x_0 + \int_0^t v(t')\,dt'$$ A integral sozinha só dá a *variação* ($\Delta v$ ou $\Delta x$). Por isso você sempre soma o valor inicial ($v_0$ ou $x_0$) para achar a função completa no instante $t$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Derivando a posição para achar velocidade, aceleração e parada",
          open: true,
          statement: r`A posição de uma partícula varia com o tempo segundo $x(t)=2t^3-6t$ (no SI, para $t\ge 0$). Ache $v$ e $a$ em $t=2$ s e determine em que instante o corpo para.`,
          understand: r`Como o enunciado dá a função posição $x(t)$, achamos a velocidade instantânea derivando $x$ em $t$, e a aceleração derivando $v$ em $t$. "Parar" significa velocidade instantânea nula ($v=0$).`,
          steps: [
            r`**Calcule $v(t)$ derivando $x(t)$:** $$v(t) = \frac{dx}{dt} = \frac{d}{dt}(2t^3 - 6t) = 6t^2 - 6.$$ Substituindo $t=2$: $v(2) = 6\cdot 2^2 - 6 = 24 - 6 = 18$ m/s.`,
            r`**Calcule $a(t)$ derivando $v(t)$:** $$a(t) = \frac{dv}{dt} = \frac{d}{dt}(6t^2 - 6) = 12t.$$ Substituindo $t=2$: $a(2) = 12\cdot 2 = 24$ m/s².`,
            r`**Encontre quando o corpo para ($v=0$):** $$6t^2 - 6 = 0 \Rightarrow t^2 = 1 \Rightarrow t = 1\text{ s}$$ (descartamos $t=-1$ s porque o movimento começa em $t\ge 0$).`,
          ],
          answer: r`$v(2)=18$ m/s, $a(2)=24$ m/s² e para em $t=1$ s`,
          pitfalls: [
            r`Substituir $t=2$ antes de derivar: se você jogar $t=2$ em $x(t)$ primeiro, obtém um número fixo cuja derivada daria zero! Derive sempre antes de substituir o instante.`,
          ],
          takeaway: r`De $x(t)$ para $v(t)$ e $a(t)$: derive primeiro e só substitua o tempo depois.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Integrando aceleração variável com condições iniciais",
          open: true,
          statement: r`Uma partícula parte com $x(0)=1$ m e $v(0)=2$ m/s sob aceleração variável $a(t)=6t$ (SI). Qual é sua posição em $t=2$ s?`,
          understand: r`Atenção: $a(t)=6t$ **não é constante**, então as fórmulas do MRUV são proibidas aqui! Precisamos integrar $a(t)$ para achar $v(t)$ e depois integrar $v(t)$ para achar $x(t)$, usando os dados de $t=0$ em cada etapa.`,
          steps: [
            r`**Integre $a(t)$ para achar $v(t)$:** $$v(t) = v(0) + \int_0^t 6t'\,dt' = 2 + \left[3t'^2\right]_0^t = 2 + 3t^2.$$`,
            r`**Integre $v(t)$ para achar $x(t)$:** $$x(t) = x(0) + \int_0^t (2 + 3t'^2)\,dt' = 1 + \left[2t' + t'^3\right]_0^t = 1 + 2t + t^3.$$`,
            r`**Substitua $t=2$ s:** $$x(2) = 1 + 2\cdot 2 + 2^3 = 1 + 4 + 8 = 13\text{ m}.$$`,
          ],
          answer: r`$x(2)=13$ m`,
          pitfalls: [
            r`Aplicar $x=x_0+v_0t+\frac12at^2$ com $a=12$ m/s²: essa fórmula só vale quando $a$ é constante do início ao fim.`,
          ],
          takeaway: r`Aceleração depende do tempo? Esqueça o MRUV e integre duas vezes usando $v_0$ e $x_0$.`,
        },
        {
          type: "checkpoint",
          question: r`No gráfico $v \times t$ de um movimento retilíneo, a linha cruza o eixo horizontal (passando de $v>0$ para $v<0$) em $t=4$ s. O que acontece exatamente em $t=4$ s?`,
          options: [
            {
              label: r`O corpo volta à posição inicial`,
              feedback: r`Voltar à origem depende de a área positiva igualar a área negativa, o que só acontece bem depois de $t=4$ s.`,
            },
            {
              label: r`O corpo para instantaneamente e inverte o sentido do movimento`,
              correct: true,
              feedback: r`Correto! Antes de $t=4$ s ele se movia no sentido positivo ($v>0$), zera a velocidade em $t=4$ s e passa a andar no sentido negativo ($v<0$).`,
            },
            {
              label: r`A aceleração é necessariamente zero`,
              feedback: r`Não! A linha está cruzando o eixo com inclinação diferente de zero, então $a = dv/dt \neq 0$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Um carro anda $120$ km em $1{,}5$ h. Velocidade média?`, r`$v_m=\Delta x/\Delta t$.`, [r`$v_m=\frac{120}{1{,}5}=80$ km/h.`], r`$80$ km/h`, {
        takeaway: r`Velocidade média: deslocamento total sobre tempo total.`,
      }),
      exm(r`Converta $72$ km/h para m/s.`, r`$1$ km/h $=\frac{1000\text{ m}}{3600\text{ s}}=\frac{1}{3{,}6}$ m/s.`, [r`$\frac{72}{3{,}6}=20$ m/s.`], r`$20$ m/s`, {
        takeaway: r`km/h $\to$ m/s: divida por $3{,}6$. m/s $\to$ km/h: multiplique.`,
      }),
      exm(r`Velocidade passa de $10$ para $30$ m/s em $4$ s. Aceleração média?`, r`$a_m=\Delta v/\Delta t$.`, [r`$\Delta v=30-10=20$ m/s; $a_m=\frac{20}{4}=5$ m/s².`, r`Leia: a velocidade aumenta $5$ m/s a cada segundo.`], r`$5$ m/s²`, {
        takeaway: r`Aceleração é quanto a velocidade muda por segundo.`,
      }),
      exm(r`Um corredor dá uma volta numa pista de $400$ m e volta ao início. Deslocamento e distância?`, r`Compare início e fim; depois some o caminho.`, [r`Termina onde começou: $\Delta x=0$.`, r`O caminho todo mede $400$ m.`], r`Deslocamento $0$ e distância $400$ m`, {
        takeaway: r`Deslocamento só liga início e fim; distância soma tudo.`,
      }),
      exm(r`$x=5+3t$ (SI). Velocidade?`, r`Derive $x$ em relação a $t$.`, [r`$v=\frac{dx}{dt}=3$ m/s, constante (o $5$ é só a posição inicial).`], r`$3$ m/s`, {
        takeaway: r`Em $x=x_0+vt$, o número que multiplica $t$ é a velocidade.`,
      }),
    ],
    [
      exm(r`$x=4t^2-2t$. Velocidade em $t=3$ s.`, r`Derive: $v=8t-2$.`, [r`$v(t)=8t-2$.`, r`$v(3)=24-2=22$ m/s.`], r`$22$ m/s`, {
        pitfalls: [r`Calcular $x(3)/3$: isso é velocidade **média** de $0$ a $3$ s, não instantânea.`],
        takeaway: r`"Velocidade em $t=\dots$" pede a instantânea: derive e substitua.`,
      }),
      exm(r`Vai $60$ km a $30$ km/h e volta $60$ km a $60$ km/h. Rapidez média?`, r`Ache o tempo de cada trecho.`, [r`Ida: $\frac{60}{30}=2$ h. Volta: $\frac{60}{60}=1$ h. Total: $3$ h.`, r`Distância total $120$ km: $\frac{120}{3}=40$ km/h.`], r`$40$ km/h`, {
        pitfalls: [r`Fazer $\frac{30+60}{2}=45$. O trecho lento dura mais, então pesa mais.`],
        takeaway: r`Distâncias iguais com velocidades diferentes: nunca faça a média simples.`,
      }),
      exm(r`$v(t)=3t^2$ e $x(0)=2$. Ache $x(2)$.`, r`Integre $v$ e use $x(0)$.`, [r`$x(t)=\int3t^2dt=t^3+C$.`, r`$x(0)=2\Rightarrow C=2$: $x=t^3+2$.`, r`$x(2)=8+2=10$ m.`], r`$10$ m`, {
        pitfalls: [r`Esquecer a posição inicial (a constante $C$).`],
        takeaway: r`Integrar devolve uma constante: ela é a condição inicial.`,
      }),
      exm(r`Gráfico $v(t)$: $10$ m/s constante por $5$ s. Deslocamento?`, r`Área sob $v(t)$.`, [r`Retângulo de altura $10$ e base $5$: $50$ m.`], r`$50$ m`, {
        takeaway: r`Área do gráfico $v\times t$ $=$ deslocamento.`,
      }),
      exm(r`$v=12-4t$. Quando inverte o sentido?`, r`Inverter o sentido: $v$ passa por zero e troca de sinal.`, [r`$12-4t=0\Rightarrow t=3$ s.`, r`Antes, $v>0$; depois, $v<0$: inverteu.`], r`$t=3$ s`, {
        takeaway: r`Inversão de sentido $\iff v=0$ com troca de sinal.`,
      }),
    ],
    [
      exm(r`$x=t^3-6t^2+9t$. Em que instantes a velocidade é zero?`, r`$v=3t^2-12t+9$.`, [r`$v=\frac{dx}{dt}=3t^2-12t+9$.`, r`$3(t^2-4t+3)=0\Rightarrow(t-1)(t-3)=0$.`], r`$t=1$ s e $t=3$ s`, {
        takeaway: r`Paradas: zeros de $v(t)$. Em polinômio, fatore.`,
      }),
      exm(r`Mesmo $x(t)$: distância percorrida de $0$ a $3$ s.`, r`O corpo para em $t=1$ s e volta: some os trechos separadamente.`, [r`Posições nas paradas: $x(0)=0$, $x(1)=1-6+9=4$, $x(3)=27-54+27=0$.`, r`De $0$ a $1$ s: anda $4$ m. De $1$ a $3$ s: volta $4$ m.`, r`Distância: $4+4=8$ m. (Deslocamento: $0$.)`], r`$8$ m (deslocamento zero)`, {
        pitfalls: [r`Fazer $x(3)-x(0)=0$ e dizer que a distância é zero.`],
        takeaway: r`Distância percorrida: quebre o intervalo nas paradas e some os $|\Delta x|$.`,
      }),
      exm(r`$a=6t$ (SI), $v(0)=2$, $x(0)=0$. Ache $x(2)$.`, r`Integre duas vezes, usando cada condição inicial.`, [r`$v=\int6t\,dt=3t^2+C$; $v(0)=2$: $v=2+3t^2$.`, r`$x=\int(2+3t^2)dt=2t+t^3+C'$; $x(0)=0$: $C'=0$.`, r`$x(2)=4+8=12$ m.`], r`$12$ m`, {
        pitfalls: [r`Usar $x=x_0+v_0t+\frac12at^2$: isso só vale com aceleração **constante**, e aqui $a$ varia.`],
        takeaway: r`Aceleração variável: integre. As fórmulas do MRUV não valem.`,
      }),
      exm(r`Velocidade média entre $t=1$ e $t=3$ s para $x=2t^2$.`, r`$v_m=\frac{x(3)-x(1)}{3-1}$.`, [r`$x(3)=18$, $x(1)=2$.`, r`$v_m=\frac{18-2}{2}=8$ m/s.`], r`$8$ m/s`, {
        takeaway: r`Média: só as pontas do intervalo importam.`,
      }),
      exm(r`Gráfico $v(t)$: de $0$ a $10$ m/s em $4$ s (reta), depois constante por $6$ s. Deslocamento?`, r`Área: triângulo + retângulo.`, [r`Triângulo: $\frac12\cdot4\cdot10=20$ m.`, r`Retângulo: $10\cdot6=60$ m.`, r`Total: $80$ m.`], r`$80$ m`, {
        takeaway: r`Gráfico $v(t)$ com retas: quebre a área em figuras simples.`,
      }),
    ],
    [
      exm(r`$a=-kv$ com $v(0)=v_0$. Ache $v(t)$.`, r`$\frac{dv}{dt}=-kv$: separe variáveis.`, [r`$\frac{dv}{v}=-k\,dt$.`, r`Integre: $\ln v-\ln v_0=-kt\Rightarrow\ln\frac{v}{v_0}=-kt$.`, r`$v=v_0e^{-kt}$: a velocidade decai exponencialmente.`], r`$v=v_0e^{-kt}$`, {
        understand: r`A aceleração depende da velocidade, não do tempo: vira uma EDO simples. Junte tudo de $v$ de um lado e tudo de $t$ do outro.`,
        takeaway: r`$a=f(v)$: separe $\frac{dv}{f(v)}=dt$ e integre.`,
      }),
      exm(r`No caso anterior, que distância o corpo percorre até parar?`, r`Integre $v(t)$ de $0$ a $\infty$.`, [r`O corpo nunca para de fato, mas a distância converge.`, r`$\int_0^\infty v_0e^{-kt}dt=v_0\left[-\frac{e^{-kt}}{k}\right]_0^\infty=\frac{v_0}k$.`], r`$v_0/k$`, {
        takeaway: r`Tempo infinito não significa distância infinita: a integral imprópria pode convergir.`,
      }),
      exm(r`$a=-4x$ (SI) com $v=0$ em $x=2$. Velocidade em $x=0$?`, r`Aceleração em função da posição: $a=v\frac{dv}{dx}$.`, [r`Regra da cadeia: $a=\frac{dv}{dt}=\frac{dv}{dx}\frac{dx}{dt}=v\frac{dv}{dx}$.`, r`$v\,dv=-4x\,dx\Rightarrow\frac{v^2}{2}=-2x^2+C$; com $v=0$ em $x=2$: $C=8$.`, r`Em $x=0$: $\frac{v^2}2=8\Rightarrow|v|=4$ m/s.`], r`$|v|=4$ m/s`, {
        understand: r`Não há tempo no problema, só posição. O truque $a=v\,dv/dx$ elimina o tempo.`,
        takeaway: r`$a=f(x)$: use $v\,dv=f(x)\,dx$.`,
      }),
      exm(r`Um carro faz metade do **tempo** a $40$ e metade a $60$ km/h. Velocidade média?`, r`Agora os **tempos** são iguais.`, [r`Em tempo $T$ total: distância $40\frac T2+60\frac T2=50T$.`, r`$v_m=\frac{50T}{T}=50$ km/h.`], r`$50$ km/h`, {
        pitfalls: [r`Confundir com o caso de distâncias iguais (que daria $48$ km/h).`],
        takeaway: r`Tempos iguais: média aritmética. Distâncias iguais: média harmônica.`,
      }),
      exm(r`$x(t)=A\sin\omega t$. Mostre que $a=-\omega^2x$.`, r`Derive duas vezes.`, [r`$v=A\omega\cos\omega t$.`, r`$a=-A\omega^2\sin\omega t=-\omega^2(A\sin\omega t)=-\omega^2x$.`], r`$a=-\omega^2x$`, {
        takeaway: r`$a=-\omega^2x$ é a assinatura do movimento harmônico simples (você vai rever isso no MHS).`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1MRUV: Lesson = {
  slug: "movimento-retilineo-uniformemente-variado",
  title: "Movimento Retilíneo Uniformemente Variado",
  summary: "Equações do MRUV, Torricelli, frenagem, encontros e queda livre.",
  goals: [
    "Aplicar as equações horárias com aceleração constante",
    "Usar a equação de Torricelli",
    "Resolver problemas de encontro e frenagem",
    "Resolver queda livre e lançamento vertical",
  ],
  sections: [
    {
      id: "equacoes",
      title: "Equações do MRUV",
      blocks: [
        {
          type: "text",
          text: r`O Movimento Retilíneo Uniformemente Variado (**MRUV**) descreve um corpo andando em linha reta com **aceleração constante**: a cada segundo que passa, a velocidade muda exatamente a mesma quantidade. É o modelo ideal para um carro freando de forma uniforme ou uma pedra caindo sem resistência do ar. Lembre-se sempre da regra de ouro: **só use estas fórmulas quando $a$ for constante**; se $a$ variar no tempo, você precisa integrar.`,
        },
        {
          type: "intuition",
          title: "De onde vêm essas equações?",
          text: r`Elas não caem do céu: quando $a$ é constante, $v(t) = v_0 + at$ é uma reta. A área desse trapézio no gráfico $v\times t$ dá o deslocamento $\Delta x = \frac{v_0+v}{2}t$. Substituindo $v = v_0+at$, aparece $x = x_0 + v_0t + \frac12at^2$. E eliminando o tempo $t$, nasce a equação de Torricelli.`,
        },
        {
          type: "formula",
          title: "As quatro equações do MRUV (a constante)",
          text: r`$$v = v_0 + at, \qquad x = x_0 + v_0t + \tfrac12at^2, \qquad v^2 = v_0^2 + 2a\Delta x, \qquad \Delta x = \frac{v_0+v}{2}t$$ Aqui $x_0$ e $v_0$ são a posição e a velocidade em $t=0$, $\Delta x = x - x_0$ é o deslocamento, $v$ é a velocidade no instante $t$ e $a$ é a aceleração constante.`,
        },
        {
          type: "recipe",
          title: "Como escolher a equação certa em 10 segundos",
          steps: [
            r`**Fixe o eixo e os sinais:** escolha qual sentido é positivo e coloque sinal em $v_0$, $a$ e $\Delta x$ sem mudar no meio da conta.`,
            r`**Liste as 5 grandezas do MRUV** ($\Delta x$, $v_0$, $v$, $a$, $t$): identifique quais 3 você conhece e qual 1 você quer achar.`,
            r`**Veja qual grandeza ficou de fora** (nem foi dada, nem foi pedida) e pegue a equação que não tem ela:`,
            r`Sem $\Delta x$ $\to$ $v=v_0+at$; sem $v$ final $\to$ $x=x_0+v_0t+\frac12at^2$; sem **tempo $t$** $\to$ Torricelli ($v^2=v_0^2+2a\Delta x$); sem $a$ $\to$ $\Delta x=\frac{v_0+v}{2}t$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Cuidado com os sinais:** um carro freando que anda no sentido positivo ($v_0 > 0$) tem aceleração **negativa** ($a < 0$). A maior parte dos erros de MRUV vem de trocar esse sinal ou esquecer de converter $\text{km/h}$ para $\text{m/s}$ (dividindo por $3{,}6$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Frenagem sem tempo dado (Torricelli)",
          open: true,
          statement: r`Um carro trafega a $72$ km/h quando o motorista freia com desaceleração constante de módulo $4$ m/s² até parar. Calcule a distância de frenagem e o tempo gasto para parar.`,
          understand: r`Primeiro precisamos colocar tudo no SI ($72$ km/h em m/s). Como o enunciado pede a distância antes de sabermos o tempo, a equação sem $t$ (Torricelli) resolve direto.`,
          steps: [
            r`**Converta a velocidade e defina os sinais:** escolhendo o sentido do movimento como positivo, temos $v_0 = \frac{72}{3{,}6} = 20$ m/s, $v = 0$ (parou) e $a = -4$ m/s² (freando).`,
            r`**Ache a distância com Torricelli** (sem tempo): $$v^2 = v_0^2 + 2a\Delta x \Rightarrow 0^2 = 20^2 + 2(-4)\Delta x \Rightarrow 0 = 400 - 8\Delta x \Rightarrow \Delta x = \frac{400}{8} = 50\text{ m}.$$`,
            r`**Ache o tempo usando $v = v_0 + at$:** $$0 = 20 + (-4)t \Rightarrow 4t = 20 \Rightarrow t = 5\text{ s}.$$`,
            r`**Conferência rápida:** a velocidade média foi $\frac{20+0}{2} = 10$ m/s durante $5$ s, dando $10\cdot 5 = 50$ m. Bate perfeitamente!`,
          ],
          answer: r`Distância de $50$ m e tempo de $5$ s`,
          pitfalls: [
            r`Usar $a = +4$ m/s² na frenagem: daria $\Delta x = -50$ m ou tempo negativo.`,
            r`Esquecer de passar $72$ km/h para $20$ m/s e misturar km/h com m/s².`,
          ],
          takeaway: r`Não tem tempo nem pediu tempo? Pense em Torricelli imediatamente.`,
        },
        {
          type: "checkpoint",
          question: r`Um trem a $30$ m/s freia uniformemente até parar em exatamente $150$ m. Qual equação permite achar diretamente a aceleração $a$ sem calcular o tempo antes?`,
          options: [
            {
              label: r`$x = x_0 + v_0t + \frac12at^2$`,
              feedback: r`Essa equação tem duas incógnitas que você ainda não sabe ($a$ e $t$).`,
            },
            {
              label: r`$v^2 = v_0^2 + 2a\Delta x$`,
              correct: true,
              feedback: r`Isso! Torricelli liga $v_0=30$, $v=0$, $\Delta x=150$ e $a$ direto, sem depender do tempo ($0 = 900 + 300a \Rightarrow a = -3$ m/s²).`,
            },
            {
              label: r`$v = v_0 + at$`,
              feedback: r`Aqui também faltaria o tempo $t$ para poder isolar $a$.`,
            },
          ],
        },
      ],
    },
    {
      id: "queda",
      title: "Queda livre e lançamento vertical",
      blocks: [
        {
          type: "text",
          text: r`Queda livre e lançamento vertical não são um assunto novo: são apenas **MRUV no eixo vertical $y$** com aceleração da gravidade $g \approx 9{,}8$ m/s² (frequentemente aproximada para $10$ m/s²), apontando sempre **para baixo**. Sem resistência do ar, a aceleração é exatamente a mesma para qualquer massa — uma pena e um martelo soltos juntos na Lua chegam juntos ao chão.`,
        },
        {
          type: "intuition",
          title: "Subida e descida formam um filme simétrico",
          text: r`Adotando eixo $+y$ para cima, a aceleração é $a = -g$ durante **todo** o voo. Isso significa que, se você lança uma bola para cima a $20$ m/s (com $g=10$ m/s²), a gravidade rouba $10$ m/s por segundo na subida ($20 \to 10 \to 0$ em $2$ s) e devolve $10$ m/s por segundo na descida ($0 \to -10 \to -20$ em mais $2$ s). Quando volta à altura de partida, tem o mesmo tempo de ida e volta e a mesma rapidez.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "no ponto mais alto a aceleração é zero?" **Não!** No topo, apenas a **velocidade** é zero por um instante ($v=0$). A aceleração continua sendo $g$ para baixo — se a aceleração zerasse lá em cima, a bola ficaria flutuando parada no ar para sempre!`,
        },
        {
          type: "formula",
          title: "Atalhos do lançamento vertical (quando volta ao mesmo nível)",
          text: r`$$t_{\text{subida}} = \frac{v_0}{g}, \qquad h_{\max} = \frac{v_0^2}{2g}, \qquad t_{\text{total}} = \frac{2v_0}{g}, \qquad v_{\text{chegada}} = -v_0$$ Use estes atalhos **apenas** quando o objeto retorna exatamente à altura de lançamento (caso contrário, use a equação horária $y(t) = y_0 + v_0t - \frac12gt^2$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Queda livre a partir do repouso",
          open: true,
          statement: r`Uma pedra é solta do repouso de uma altura de $45$ m ($g=10$ m/s²). Calcule o tempo de queda e a velocidade ao tocar o chão.`,
          understand: r`"Solta do repouso" significa $v_0 = 0$. Como só há queda em um sentido, fica bem simples escolher o eixo apontando para baixo (origem no ponto de soltura, então $a = +g = 10$ m/s² e $y = 45$ m no chão).`,
          steps: [
            r`**Use a equação da posição para achar $t$:** com $y_0=0$ e $v_0=0$, $$y = \tfrac12gt^2 \Rightarrow 45 = \tfrac12\cdot 10\cdot t^2 = 5t^2 \Rightarrow t^2 = 9 \Rightarrow t = 3\text{ s}.$$`,
            r`**Calcule a velocidade na chegada:** $$v = v_0 + gt = 0 + 10\cdot 3 = 30\text{ m/s (para baixo)}.$$`,
            r`**Confira por Torricelli:** $v^2 = 0 + 2gh = 2\cdot 10\cdot 45 = 900 \Rightarrow v = 30$ m/s. ✓`,
          ],
          answer: r`$3$ s e $30$ m/s`,
          takeaway: r`Na queda livre a partir do repouso, $t=\sqrt{2h/g}$ e $v=\sqrt{2gh}$.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Lançamento de cima de um prédio",
          open: false,
          statement: r`Uma bola é lançada verticalmente para cima a $15$ m/s do topo de um prédio de $20$ m ($g=10$ m/s²). Quanto tempo leva até atingir o chão?`,
          understand: r`Aqui o corpo **não** volta ao mesmo nível: ele sai do topo e cai $20$ m abaixo. Em vez de quebrar em "subida + descida", use uma única equação de $y(t)$ com origem no topo e $+y$ para cima — o chão fica em $y = -20$ m.`,
          steps: [
            r`**Monte a equação única $y(t)$:** com $y_0=0$, $v_0=+15$ m/s e $a=-10$ m/s²: $$y(t) = 15t - 5t^2.$$`,
            r`**Substitua o ponto de chegada ($y = -20$ m):** $$-20 = 15t - 5t^2 \Rightarrow 5t^2 - 15t - 20 = 0 \Rightarrow t^2 - 3t - 4 = 0.$$`,
            r`**Resolva a equação do 2º grau:** $(t - 4)(t + 1) = 0 \Rightarrow t = 4$ s (descartamos $t=-1$ s).`,
          ],
          answer: r`$4$ s`,
          pitfalls: [
            r`Usar $t_{\text{total}}=2v_0/g = 3$ s: esse atalho daria apenas o instante em que a bola passa de volta pelo topo do prédio, não quando chega ao chão.`,
          ],
          takeaway: r`Uma única equação $y(t)=y_0+v_0t-\frac12gt^2$ cuida da subida e da descida juntas.`,
        },
        {
          type: "checkpoint",
          question: r`Uma moeda é lançada verticalmente para cima. No exato instante em que atinge a altura máxima, quanto valem sua velocidade e sua aceleração?`,
          options: [
            {
              label: r`Velocidade zero e aceleração zero`,
              feedback: r`Cuidado! Se a aceleração também fosse zero no topo, nenhuma força mudaria sua velocidade e a moeda ficaria parada no ar.`,
            },
            {
              label: r`Velocidade zero e aceleração igual a $g$ para baixo`,
              correct: true,
              feedback: r`Perfeito! A velocidade zera instantaneamente na inversão de sentido, mas a gravidade continua puxando o tempo todo com aceleração $g$ para baixo.`,
            },
            {
              label: r`Velocidade máxima e aceleração igual a $g$ para baixo`,
              feedback: r`No topo a velocidade é mínima (zero), não máxima.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Parte do repouso com $a=2$ m/s². Velocidade após $5$ s?`, r`$v=v_0+at$ com $v_0=0$.`, [r`$v=0+2\cdot5=10$ m/s.`], r`$10$ m/s`, {
        takeaway: r`"Parte do repouso" é a forma da prova dizer $v_0=0$.`,
      }),
      exm(r`Mesmo caso: distância em $5$ s.`, r`$\Delta x=v_0t+\frac12at^2$.`, [r`$\Delta x=0+\frac12\cdot2\cdot5^2=25$ m.`, r`Confira: velocidade média $\frac{0+10}{2}=5$ m/s, vezes $5$ s $=25$ m. ✓`], r`$25$ m`, {
        pitfalls: [r`Fazer $v\cdot t=10\cdot5=50$ m: a velocidade não foi $10$ m/s o tempo todo.`],
        takeaway: r`Com aceleração, distância $\neq$ velocidade final $\times$ tempo.`,
      }),
      exm(r`Carro a $20$ m/s freia com $5$ m/s². Tempo até parar?`, r`$v=v_0+at$, com $a$ negativa e $v=0$.`, [r`Sentido do movimento positivo: $a=-5$ m/s².`, r`$0=20-5t\Rightarrow t=4$ s.`], r`$4$ s`, {
        takeaway: r`Frenagem: $a$ com sinal oposto a $v$; parar é $v=0$.`,
      }),
      exm(r`Mesmo carro: distância de frenagem.`, r`O tempo não é necessário: Torricelli.`, [r`$v^2=v_0^2+2a\Delta x\Rightarrow0=400-10\Delta x$.`, r`$\Delta x=40$ m.`], r`$40$ m`, {
        takeaway: r`Distância de frenagem: $d=\frac{v_0^2}{2|a|}$.`,
      }),
      exm(r`Objeto solto: velocidade após $2$ s ($g=10$).`, r`"Solto" significa $v_0=0$; $v=gt$.`, [r`$v=10\cdot2=20$ m/s, para baixo.`], r`$20$ m/s`, {
        takeaway: r`Em queda livre, a velocidade cresce $10$ m/s a cada segundo.`,
      }),
    ],
    [
      exm(r`Bola lançada para cima a $20$ m/s ($g=10$). Altura máxima?`, r`No topo $v=0$; use Torricelli.`, [r`$0=v_0^2-2gh\Rightarrow h=\frac{v_0^2}{2g}=\frac{400}{20}=20$ m.`], r`$20$ m`, {
        takeaway: r`$h_{max}=\frac{v_0^2}{2g}$.`,
      }),
      exm(r`Mesma bola: tempo total no ar.`, r`Subida e descida levam o mesmo tempo.`, [r`Subida: $0=20-10t\Rightarrow t=2$ s.`, r`Descida igual: total $4$ s.`], r`$4$ s`, {
        pitfalls: [r`Responder só o tempo de subida.`],
        takeaway: r`Voltando ao mesmo nível: $t_{total}=\frac{2v_0}{g}$.`,
      }),
      exm(r`Um avião precisa de $60$ m/s para decolar e acelera a $3$ m/s². Pista mínima?`, r`Sem tempo: Torricelli com $v_0=0$.`, [r`$60^2=0+2\cdot3\cdot\Delta x\Rightarrow\Delta x=\frac{3600}{6}=600$ m.`], r`$600$ m`, {
        takeaway: r`Pergunta de "comprimento mínimo" com velocidades dadas: Torricelli.`,
      }),
      exm(r`Passa de $10$ para $30$ m/s em $100$ m. Aceleração?`, r`Torricelli.`, [r`$30^2=10^2+2a\cdot100\Rightarrow900-100=200a$.`, r`$a=4$ m/s².`], r`$4$ m/s²`, {
        pitfalls: [r`Fazer $(30-10)^2$: Torricelli usa a diferença dos **quadrados**.`],
        takeaway: r`$a=\frac{v^2-v_0^2}{2\Delta x}$.`,
      }),
      exm(r`Distância percorrida no $3$º segundo, partindo do repouso com $a=4$ m/s².`, r`"No 3º segundo" é de $t=2$ a $t=3$ s.`, [r`$x(t)=2t^2$.`, r`$x(3)-x(2)=18-8=10$ m.`], r`$10$ m`, {
        pitfalls: [r`Calcular $x(3)=18$ m: essa é a distância **em** $3$ s, não **no 3º** segundo.`],
        takeaway: r`"No $n$-ésimo segundo" $=x(n)-x(n-1)$.`,
      }),
    ],
    [
      exm(r`Carro A parte do repouso com $2$ m/s² no instante em que B passa a $20$ m/s constantes. Quando A alcança B?`, r`Equação de cada um a partir do mesmo ponto; iguale.`, [r`$x_A=t^2$ e $x_B=20t$.`, r`$t^2=20t\Rightarrow t=0$ (o momento em que se cruzam) ou $t=20$ s.`, r`Posição: $x=20\cdot20=400$ m.`], r`$t=20$ s, a $400$ m`, {
        understand: r`Encontro: os dois estão na **mesma posição** no mesmo instante. Escreva $x(t)$ de cada um com a mesma origem e o mesmo relógio.`,
        takeaway: r`Encontro: $x_A(t)=x_B(t)$.`,
      }),
      exm(r`Motorista a $30$ m/s reage em $0{,}5$ s e freia a $6$ m/s². Distância total até parar?`, r`Duas fases: reação (velocidade constante) e frenagem.`, [r`Reação: o carro ainda anda a $30$ m/s: $30\cdot0{,}5=15$ m.`, r`Frenagem: $\frac{30^2}{2\cdot6}=75$ m.`, r`Total: $90$ m.`], r`$90$ m`, {
        pitfalls: [r`Esquecer o trecho de reação, em que o carro ainda não freia.`],
        takeaway: r`Tempo de reação: movimento uniforme antes do MRUV.`,
      }),
      exm(r`Pedra largada de um poço; o som volta em $3$ s ($g=10$, som $340$ m/s). Profundidade aproximada?`, r`$3$ s $=$ tempo da queda $+$ tempo do som subir.`, [r`Queda: $t_q=\sqrt{2h/g}$. Som: $t_s=h/340$.`, r`Teste: $h=40$ dá $2{,}83+0{,}12=2{,}95$ s; $h=41$ dá $2{,}86+0{,}12=2{,}98$ s. Perto de $3$.`], r`$\approx41$ m`, {
        understand: r`O tempo medido não é só a queda: inclui o som voltando. Por isso a profundidade fica um pouco menor que os $45$ m que daria ignorando o som.`,
        takeaway: r`Separe o tempo total em etapas e some.`,
      }),
      exm(r`Bola lançada para cima a $15$ m/s do alto de um prédio de $20$ m ($g=10$). Tempo até o chão?`, r`Origem no topo, para cima positivo: o chão é $y=-20$.`, [r`$-20=15t-5t^2\Rightarrow5t^2-15t-20=0\Rightarrow t^2-3t-4=0$.`, r`$(t-4)(t+1)=0\Rightarrow t=4$ s.`], r`$4$ s`, {
        pitfalls: [r`Usar $y=+20$ para o chão, ou separar em subida e descida sem necessidade.`],
        takeaway: r`Uma equação só descreve subida e descida; o sinal do eixo faz o trabalho.`,
      }),
      exm(r`Duas bolas: uma solta de $80$ m e outra lançada do chão para cima a $40$ m/s no mesmo instante. Quando se encontram?`, r`A que cai desce $5t^2$; a outra sobe $40t-5t^2$. Juntas, cobrem $80$ m.`, [r`$5t^2+(40t-5t^2)=80\Rightarrow40t=80\Rightarrow t=2$ s.`, r`Altura: $40\cdot2-5\cdot4=60$ m.`], r`$t=2$ s, a $60$ m do chão`, {
        understand: r`As duas têm a mesma aceleração, então, uma em relação à outra, se aproximam a $40$ m/s constantes: $80/40=2$ s.`,
        takeaway: r`Corpos com a mesma aceleração: o movimento relativo é uniforme.`,
      }),
    ],
    [
      exm(r`Corpo em MRUV percorre $10$ m no 1º segundo e $30$ m no 3º. Aceleração e velocidade inicial?`, r`$x(1)-x(0)=v_0+a/2$; $x(3)-x(2)=v_0+2{,}5a$.`, [r`Com $x=v_0t+\frac a2t^2$: 1º segundo $=v_0+0{,}5a=10$.`, r`3º segundo: $(3v_0+4{,}5a)-(2v_0+2a)=v_0+2{,}5a=30$.`, r`Subtraindo: $2a=20\Rightarrow a=10$ m/s², $v_0=5$ m/s.`], r`$a=10$ m/s² e $v_0=5$ m/s`, {
        takeaway: r`No MRUV, cada segundo percorre $a$ metros a mais que o anterior.`,
      }),
      exm(r`Gotas caem de uma torneira a $5$ m de altura em intervalos iguais; quando uma chega ao chão, a 5ª está saindo. Onde está a 2ª? ($g=10$)`, r`Tempo de queda $1$ s, dividido em $4$ intervalos de $0{,}25$ s.`, [r`Queda total: $5=5t^2\Rightarrow t=1$ s.`, r`Da 1ª à 5ª há $4$ intervalos: cada um $0{,}25$ s. A 2ª saiu há $0{,}75$ s.`, r`Caiu $5\cdot0{,}75^2\approx2{,}81$ m; está a $5-2{,}81\approx2{,}2$ m do chão.`], r`$\approx2{,}2$ m acima do chão`, {
        pitfalls: [r`Dividir em $5$ intervalos: entre $5$ gotas há $4$ espaços.`, r`Responder $2{,}81$ m, que é quanto ela **caiu**.`],
        takeaway: r`Desenhe a situação e conte intervalos, não gotas.`,
      }),
      exm(r`Um trem freia de $v$ a $0$ em $d$. Se a velocidade fosse $2v$, com a mesma aceleração, qual a distância?`, r`$d=\frac{v^2}{2a}$: proporcional a $v^2$.`, [r`Dobrando $v$, $v^2$ fica $4$ vezes maior.`], r`$4d$`, {
        takeaway: r`Distância de frenagem cresce com o **quadrado** da velocidade.`,
      }),
      exm(r`Carro a $25$ m/s está $50$ m atrás de um caminhão a $15$ m/s e freia. Aceleração mínima para não bater?`, r`Do ponto de vista do caminhão, o carro chega a $10$ m/s e tem $50$ m para zerar essa velocidade.`, [r`Velocidade relativa: $25-15=10$ m/s.`, r`Torricelli relativo: $0=10^2-2a\cdot50\Rightarrow a=1$ m/s².`], r`$1$ m/s²`, {
        understand: r`Não precisa parar o carro: basta ele chegar à velocidade do caminhão antes de encostar.`,
        pitfalls: [r`Usar $25$ m/s e exigir que o carro pare.`],
        takeaway: r`Perseguição: trabalhe com velocidade e distância **relativas**.`,
      }),
      exm(r`Mostre que, em queda livre a partir do repouso, as distâncias em segundos sucessivos estão na razão $1:3:5:7$.`, r`Distância no $n$-ésimo segundo: $x(n)-x(n-1)$.`, [r`$x(n)-x(n-1)=\frac g2[n^2-(n-1)^2]=\frac g2(2n-1)$.`, r`Para $n=1,2,3,4$: $1,3,5,7$ vezes $\frac g2$.`], r`Proporcionais a $2n-1$: $1,3,5,7\ldots$`, {
        takeaway: r`Regra de Galileu: partindo do repouso, distâncias em intervalos iguais seguem os ímpares.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Mov2D: Lesson = {
  slug: "movimento-em-duas-ou-tres-dimensoes",
  title: "Movimento em Duas ou Três Dimensões",
  summary: "Vetor posição, velocidade e aceleração no plano e no espaço, componentes tangencial e normal.",
  goals: [
    "Escrever posição, velocidade e aceleração como vetores",
    "Derivar e integrar componente a componente",
    "Separar a aceleração em tangencial e normal",
  ],
  sections: [
    {
      id: "vetores",
      title: "Cinemática vetorial: uma reta por eixo",
      blocks: [
        {
          type: "text",
          text: r`Quando um corpo se move no plano ou no espaço (um carro fazendo curvas, um drone voando), a posição deixa de ser um único número $x$ e vira o **vetor posição** $\vec r(t)$ que vai da origem até o corpo. A grande vantagem é que **cada eixo funciona de forma totalmente independente**: tudo o que você aprendeu para $x(t)$ em 1D vale separadamente para $x(t)$, $y(t)$ e $z(t)$.`,
        },
        {
          type: "intuition",
          title: "Três câmeras filmando o mesmo movimento",
          text: r`Imagine três câmeras filmando uma mosca no quarto: uma vê apenas a sombra dela no eixo $x$, outra vê a sombra no eixo $y$ e a terceira vê a altura $z$. Cada câmera enxerga um movimento em linha reta de 1D, ligado aos outros dois apenas pelo mesmo relógio $t$.`,
        },
        {
          type: "formula",
          title: "Posição, velocidade e aceleração vetoriais",
          text: r`$$\vec r(t) = x(t)\hat i + y(t)\hat j + z(t)\hat k$$ $$\vec v(t) = \frac{d\vec r}{dt} = \frac{dx}{dt}\hat i + \frac{dy}{dt}\hat j + \frac{dz}{dt}\hat k, \qquad \vec a(t) = \frac{d\vec v}{dt} = \frac{dv_x}{dt}\hat i + \frac{dv_y}{dt}\hat j + \frac{dv_z}{dt}\hat k$$ Para fazer o caminho inverso (achar $\vec v$ a partir de $\vec a$, ou $\vec r$ a partir de $\vec v$), integre **cada componente separadamente**, somando as respectivas componentes iniciais de $\vec v_0$ e $\vec r_0$.`,
        },
        {
          type: "recipe",
          title: "Como achar a equação da trajetória (sem o tempo t)",
          steps: [
            r`**Separe as equações** de $x(t)$ e $y(t)$ a partir de $\vec r(t)$.`,
            r`**Isole o tempo $t$** na equação mais simples (geralmente a linear).`,
            r`**Substitua esse $t$** na outra equação para obter $y$ diretamente em função de $x$ (ou use uma identidade trigonométrica como $\cos^2 t + \sin^2 t = 1$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Uma partícula se move no plano $xy$ com posição $\vec r(t) = 3t\,\hat i + (4t - 5t^2)\,\hat j$ (SI). Qual é o vetor aceleração $\vec a$?`,
          options: [
            {
              label: r`$3\hat i + 4\hat j$ m/s²`,
              feedback: r`Essa é a velocidade inicial $\vec v(0)$, obtida após derivar uma única vez em $t=0$. Para achar a aceleração, derive mais uma vez.`,
            },
            {
              label: r`$-10\hat j$ m/s²`,
              correct: true,
              feedback: r`Perfeito! Derivando uma vez: $\vec v = 3\hat i + (4 - 10t)\hat j$. Derivando de novo: $\vec a = 0\hat i - 10\hat j = -10\hat j$ m/s².`,
            },
            {
              label: r`$3\hat i - 10\hat j$ m/s²`,
              feedback: r`Cuidado! A componente $x$ da velocidade é $3$ (constante), e a derivada de constante é zero.`,
            },
          ],
        },
      ],
    },
    {
      id: "tangencial-normal",
      title: "Aceleração tangencial e normal",
      blocks: [
        {
          type: "text",
          text: r`O vetor velocidade $\vec v$ aponta sempre na direção do movimento, isto é, é sempre **tangente à trajetória**. Já o vetor aceleração $\vec a$ pode apontar para qualquer lado. Para entender o que a aceleração está fazendo fisicamente com o corpo, decompomos $\vec a$ em duas componentes perpendiculares em relação a $\vec v$: a **tangencial** ($a_t$) e a **normal** ($a_n$).`,
        },
        {
          type: "intuition",
          title: "Pedal e volante do carro",
          text: r`Pense em dois controles independentes ao dirigir: o **pedal** (acelerador ou freio) altera apenas o tamanho da velocidade — isso é a componente **tangencial** $a_t$, alinhada com $\vec v$. Já o **volante** gira a direção do movimento sem precisar mudar o velocímetro — isso é a componente **normal** (ou centrípeta) $a_n$, sempre perpendicular a $\vec v$ e apontando para dentro da curva.`,
        },
        {
          type: "formula",
          title: "Componentes tangencial e normal",
          text: r`$$a_t = \frac{d|\vec v|}{dt} = \frac{\vec a\cdot\vec v}{v}, \qquad a_n = \frac{v^2}{R} = \sqrt{a^2 - a_t^2}, \qquad a = \sqrt{a_t^2 + a_n^2}$$ Aqui $v = |\vec v|$ é a rapidez, $a = |\vec a|$ é o módulo da aceleração total e $R$ é o **raio de curvatura** da trajetória naquele ponto (curva bem fechada significa $R$ pequeno).`,
        },
        {
          type: "compare",
          title: "Aceleração Tangencial vs. Aceleração Normal",
          left: {
            label: "Tangencial (a_t)",
            tone: "neutral",
            items: [
              r`Paralela a $\vec v$ (mesmo sentido se acelera, sentido oposto se freia).`,
              r`Muda o **módulo** (rapidez) da velocidade.`,
              r`Vale zero se a rapidez for constante.`,
            ],
          },
          right: {
            label: "Normal ou Centrípeta (a_n)",
            tone: "neutral",
            items: [
              r`Perpendicular a $\vec v$, apontando para o centro da curva.`,
              r`Muda a **direção** do vetor velocidade.`,
              r`Vale zero apenas quando a trajetória é uma linha reta ($R\to\infty$).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "um carro faz uma curva mantendo exatamente $60$ km/h no velocímetro. A aceleração é zero?" **Não!** Como a rapidez é constante, apenas $a_t = 0$. Mas como a direção está mudando, existe $a_n = v^2/R \neq 0$. Aceleração só é zero quando a velocidade é constante **em módulo e em direção** (linha reta).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Derivando r(t) e encontrando a trajetória",
          open: true,
          statement: r`Uma partícula tem posição $\vec r(t) = (2t)\hat i + (t^2)\hat j$ (SI). Determine $\vec v(t)$, $\vec a(t)$ e a equação da trajetória.`,
          understand: r`Para achar velocidade e aceleração, derivamos cada componente de $\vec r(t)$ em relação a $t$. Para achar a trajetória, eliminamos o parâmetro $t$ entre $x(t)$ e $y(t)$.`,
          steps: [
            r`**Derive para achar $\vec v(t)$:** $$\vec v(t) = \frac{dx}{dt}\hat i + \frac{dy}{dt}\hat j = 2\hat i + 2t\,\hat j.$$`,
            r`**Derive novamente para achar $\vec a(t)$:** $$\vec a(t) = 0\hat i + 2\hat j = 2\hat j\text{ (constante)}.$$`,
            r`**Elimine o tempo $t$:** temos $x = 2t$ e $y = t^2$. Isolando $t = x/2$ na primeira e substituindo na segunda: $$y = \left(\frac{x}{2}\right)^2 = \frac{x^2}{4}.$$`,
          ],
          answer: r`$\vec v = 2\hat i + 2t\hat j$, $\vec a = 2\hat j$ e trajetória $y = x^2/4$ (parábola)`,
          takeaway: r`Velocidade constante em um eixo ($v_x=2$) combinada com aceleração constante no outro ($a_y=2$) produz sempre uma parábola.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Decompondo a aceleração em tangencial e normal",
          open: true,
          statement: r`Num certo instante, uma partícula tem $\vec v = 3\hat i + 4\hat j$ m/s e $\vec a = 2\hat i$ m/s². Calcule $a_t$, $a_n$ e o raio de curvatura $R$ da trajetória nesse ponto.`,
          understand: r`Como $\vec a$ e $\vec v$ são dados em componentes, achamos $a_t$ projetando $\vec a$ na direção de $\vec v$ com o produto escalar ($\vec a\cdot\vec v/v$). Depois usamos Pitágoras para achar $a_n$ e isolamos $R$ de $a_n = v^2/R$.`,
          steps: [
            r`**Calcule os módulos de $\vec v$ e $\vec a$:** $$v = \sqrt{3^2 + 4^2} = 5\text{ m/s}, \qquad a = |\vec a| = 2\text{ m/s}^2.$$`,
            r`**Ache a aceleração tangencial $a_t$:** $$a_t = \frac{\vec a\cdot\vec v}{v} = \frac{2\cdot 3 + 0\cdot 4}{5} = \frac{6}{5} = 1{,}2\text{ m/s}^2.$$ Como $a_t > 0$, a rapidez está aumentando nesse instante.`,
            r`**Ache $a_n$ por Pitágoras:** como $a^2 = a_t^2 + a_n^2$, $$a_n = \sqrt{a^2 - a_t^2} = \sqrt{2^2 - 1{,}2^2} = \sqrt{4 - 1{,}44} = \sqrt{2{,}56} = 1{,}6\text{ m/s}^2.$$`,
            r`**Ache o raio de curvatura $R$:** $$a_n = \frac{v^2}{R} \Rightarrow R = \frac{v^2}{a_n} = \frac{5^2}{1{,}6} = \frac{25}{1{,}6} \approx 15{,}6\text{ m}.$$`,
          ],
          answer: r`$a_t = 1{,}2$ m/s², $a_n = 1{,}6$ m/s² e $R \approx 15{,}6$ m`,
          pitfalls: [
            r`Tentar calcular $a_n$ usando apenas $a_y$ e $a_t$ usando $a_x$: os eixos tangencial e normal acompanham $\vec v$, não os eixos fixos $x$ e $y$!`,
          ],
          takeaway: r`Com $\vec v$ e $\vec a$ em componentes: $a_t = \frac{\vec a\cdot\vec v}{v}$, depois $a_n = \sqrt{a^2 - a_t^2}$ e por fim $R = \frac{v^2}{a_n}$.`,
        },
        {
          type: "checkpoint",
          question: r`Um carro percorre uma pista circular mantendo o ponteiro do velocímetro sempre em $50$ km/h. Sobre a aceleração do carro, podemos afirmar que:`,
          options: [
            {
              label: r`É nula, pois a velocidade não varia`,
              feedback: r`Apenas o *módulo* da velocidade não varia ($a_t=0$), mas a *direção* muda continuamente ao longo da curva.`,
            },
            {
              label: r`Possui apenas componente tangencial`,
              feedback: r`É o oposto: a componente tangencial muda o módulo da velocidade (que aqui é constante), portanto $a_t = 0$.`,
            },
            {
              label: r`A aceleração tangencial é zero, mas há aceleração normal não nula`,
              correct: true,
              feedback: r`Exato! Como a rapidez é constante, $a_t = 0$; como há curva, a direção de $\vec v$ muda e surge $a_n = v^2/R$ apontando para o centro.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$\vec r=3t\hat i+4t\hat j$. Módulo da velocidade?`, r`Derive: $\vec v=3\hat i+4\hat j$.`, [r`$\vec v=\frac{d\vec r}{dt}=3\hat i+4\hat j$ m/s.`, r`$|\vec v|=\sqrt{9+16}=5$ m/s.`], r`$5$ m/s`, {
        takeaway: r`Velocidade vetorial: derive cada componente; módulo por Pitágoras.`,
      }),
      exm(r`$\vec v=2\hat i+t\hat j$. Aceleração?`, r`Derive cada componente em $t$.`, [r`$\frac{d}{dt}(2)=0$ e $\frac{d}{dt}(t)=1$: $\vec a=\hat j$.`], r`$\hat j$ m/s²`, {
        takeaway: r`Componente constante da velocidade não contribui para a aceleração.`,
      }),
      exm(r`Partícula vai de $(1,2)$ a $(4,6)$ m em $2$ s. Velocidade média?`, r`$\vec v_m=\frac{\Delta\vec r}{\Delta t}$.`, [r`$\Delta\vec r=(4-1)\hat i+(6-2)\hat j=3\hat i+4\hat j$.`, r`$\vec v_m=\frac{3\hat i+4\hat j}{2}=1{,}5\hat i+2\hat j$, módulo $2{,}5$ m/s.`], r`$1{,}5\hat i+2\hat j$ m/s ($2{,}5$ m/s)`, {
        takeaway: r`Velocidade média é vetor: deslocamento vetorial sobre o tempo.`,
      }),
      exm(r`Em movimento circular com módulo de velocidade constante, existe aceleração?`, r`Aceleração mede mudança do **vetor** velocidade.`, [r`A direção de $\vec v$ muda o tempo todo, então $\vec v$ muda.`, r`Essa aceleração aponta para o centro: centrípeta, $a=v^2/R$.`], r`Sim, a centrípeta`, {
        pitfalls: [r`Achar que "velocidade constante" (só o módulo) implica aceleração zero.`],
        takeaway: r`Mudar a direção também é acelerar.`,
      }),
      exm(r`$\vec r=t^2\hat i+3\hat j$. Em que direção é o movimento?`, r`Qual componente muda com o tempo?`, [r`$y=3$ fixo; só $x=t^2$ varia.`, r`$\vec v=2t\hat i$: sempre paralela a $x$.`], r`Paralelo ao eixo $x$`, {
        takeaway: r`Componente constante na posição: não há movimento naquela direção.`,
      }),
    ],
    [
      exm(r`$\vec r=(t^3)\hat i+(2t)\hat j$. Velocidade e aceleração em $t=1$.`, r`Derive duas vezes, depois substitua.`, [r`$\vec v=3t^2\hat i+2\hat j$; $\vec a=6t\hat i$.`, r`Em $t=1$: $\vec v=3\hat i+2\hat j$ e $\vec a=6\hat i$.`], r`$\vec v=3\hat i+2\hat j$, $\vec a=6\hat i$`, {
        pitfalls: [r`Substituir $t=1$ antes de derivar (derivada de constante dá zero).`],
        takeaway: r`Derive primeiro, substitua o instante depois.`,
      }),
      exm(r`$\vec a=2\hat i$, $\vec v_0=3\hat j$, $\vec r_0=0$. Posição em $t=2$.`, r`Integre por componente, cada uma com sua condição inicial.`, [r`$x$: $a_x=2$, $v_{0x}=0\Rightarrow x=t^2$.`, r`$y$: $a_y=0$, $v_{0y}=3\Rightarrow y=3t$.`, r`$t=2$: $x=4$, $y=6$.`], r`$4\hat i+6\hat j$ m`, {
        takeaway: r`Aceleração constante: cada eixo é um MRUV (ou MRU) separado.`,
      }),
      exm(r`$\vec r=\cos t\,\hat i+\sin t\,\hat j$. Trajetória?`, r`Elimine $t$: use $\cos^2+\sin^2=1$.`, [r`$x=\cos t$, $y=\sin t$.`, r`$x^2+y^2=\cos^2t+\sin^2t=1$.`], r`Círculo de raio $1$`, {
        takeaway: r`Seno e cosseno com o mesmo argumento: pense em círculo.`,
      }),
      exm(r`Velocidade $10$ m/s numa curva de raio $25$ m. Aceleração normal?`, r`$a_n=v^2/R$.`, [r`$a_n=\frac{100}{25}=4$ m/s², apontando para o centro da curva.`], r`$4$ m/s²`, {
        takeaway: r`$a_n=v^2/R$: mais rápido ou curva mais fechada, mais aceleração.`,
      }),
      exm(r`$\vec v=3\hat i+4\hat j$ e $\vec a=2\hat i$. Aceleração tangencial?`, r`Projete $\vec a$ na direção de $\vec v$: $\frac{\vec a\cdot\vec v}{v}$.`, [r`$\vec a\cdot\vec v=2\cdot3+0\cdot4=6$; $v=5$.`, r`$a_t=\frac65=1{,}2$ m/s². Positiva: o módulo da velocidade está aumentando.`], r`$1{,}2$ m/s²`, {
        takeaway: r`$a_t$ é a "parte" da aceleração na direção da velocidade.`,
      }),
    ],
    [
      exm(r`Mesmo caso: aceleração normal e raio de curvatura.`, r`$a_n=\sqrt{a^2-a_t^2}$ e depois $R=v^2/a_n$.`, [r`$a=2$: $a_n=\sqrt{4-1{,}44}=\sqrt{2{,}56}=1{,}6$ m/s².`, r`$R=\frac{v^2}{a_n}=\frac{25}{1{,}6}\approx15{,}6$ m.`], r`$a_n=1{,}6$ m/s² e $R\approx15{,}6$ m`, {
        takeaway: r`$a_t$ e $a_n$ são catetos; $a$ é a hipotenusa.`,
      }),
      exm(r`$\vec r=(2t^2)\hat i+(t^2-4t)\hat j$. Quando a velocidade é perpendicular à aceleração?`, r`Perpendicular: $\vec v\cdot\vec a=0$.`, [r`$\vec v=4t\hat i+(2t-4)\hat j$; $\vec a=4\hat i+2\hat j$.`, r`$\vec v\cdot\vec a=16t+4t-8=20t-8=0$.`, r`$t=0{,}4$ s.`], r`$t=0{,}4$ s`, {
        understand: r`Nesse instante, $a_t=0$: o módulo da velocidade é mínimo (ou máximo).`,
        takeaway: r`$\vec v\perp\vec a$ é quando o módulo da velocidade para de mudar.`,
      }),
      exm(r`$\vec r=(3t)\hat i+(4t-5t^2)\hat j$. Altura máxima ($y$ máximo)?`, r`No ponto mais alto, $v_y=0$.`, [r`$v_y=\frac{dy}{dt}=4-10t=0\Rightarrow t=0{,}4$ s.`, r`$y(0{,}4)=1{,}6-5\cdot0{,}16=0{,}8$ m.`], r`$0{,}8$ m`, {
        pitfalls: [r`Exigir $\vec v=\vec 0$: no topo $v_x$ continua $3$ m/s.`],
        takeaway: r`Altura máxima: zere só a componente vertical da velocidade.`,
      }),
      exm(r`Partícula em hélice: $\vec r=\cos t\,\hat i+\sin t\,\hat j+t\hat k$. Módulo da velocidade?`, r`Derive e calcule o módulo.`, [r`$\vec v=-\sin t\,\hat i+\cos t\,\hat j+\hat k$.`, r`$|\vec v|=\sqrt{\sin^2t+\cos^2t+1}=\sqrt2$.`], r`$\sqrt2$ (constante)`, {
        takeaway: r`Gira em $xy$ e sobe em $z$: hélice com rapidez constante.`,
      }),
      exm(r`$\vec v(t)=2t\hat i+3\hat j$ e $\vec r(0)=\hat j$. Posição em $t=3$.`, r`Integre cada componente e use $\vec r(0)$.`, [r`$x=t^2+C_1$, $x(0)=0\Rightarrow x=t^2$.`, r`$y=3t+C_2$, $y(0)=1\Rightarrow y=1+3t$.`, r`$t=3$: $x=9$, $y=10$.`], r`$9\hat i+10\hat j$`, {
        takeaway: r`Integração vetorial: uma constante por componente.`,
      }),
    ],
    [
      exm(r`Na hélice anterior, calcule $a_t$ e $a_n$.`, r`$|\vec v|$ é constante, então $a_t=0$.`, [r`$a_t=\frac{d|\vec v|}{dt}=0$ (módulo $\sqrt2$ fixo).`, r`$\vec a=-\cos t\,\hat i-\sin t\,\hat j$, com $|\vec a|=1$.`, r`$a_n=\sqrt{1-0}=1$.`], r`$a_t=0$ e $a_n=1$`, {
        takeaway: r`Rapidez constante: toda a aceleração é normal.`,
      }),
      exm(r`Raio de curvatura da hélice.`, r`$R=v^2/a_n$.`, [r`$R=\frac{(\sqrt2)^2}{1}=2$.`, r`Maior que o raio $1$ do cilindro: a subida "estica" a curva.`], r`$R=2$`, {
        takeaway: r`Raio de curvatura: $R=v^2/a_n$.`,
      }),
      exm(r`$\vec r=t\hat i+t^2\hat j$. Raio de curvatura em $t=0$.`, r`$\vec v=\hat i$, $\vec a=2\hat j$ (perpendiculares).`, [r`Em $t=0$: $\vec v=\hat i$ e $\vec a=2\hat j$, perpendiculares, então $a_n=2$.`, r`$R=\frac{v^2}{a_n}=\frac12$.`], r`$R=0{,}5$`, {
        takeaway: r`Se $\vec a\perp\vec v$, toda a aceleração é normal.`,
      }),
      exm(r`Mostre que, se $|\vec v|$ é constante, então $\vec a\perp\vec v$.`, r`$|\vec v|^2=\vec v\cdot\vec v$ é constante: derive.`, [r`$\vec v\cdot\vec v=v^2=$ constante.`, r`Derivando: $\frac{d}{dt}(\vec v\cdot\vec v)=2\vec v\cdot\vec a=0$.`], r`$\vec v\cdot\vec a=0$`, {
        takeaway: r`Módulo constante $\Rightarrow$ derivada perpendicular. Vale para qualquer vetor.`,
      }),
      exm(r`Uma partícula tem $\vec a=-\omega^2\vec r$. Que tipo de movimento pode ser?`, r`Componente a componente: $\ddot x=-\omega^2x$ e $\ddot y=-\omega^2y$.`, [r`Cada componente é um MHS com a mesma frequência: $x=A\cos(\omega t+\alpha)$, $y=B\cos(\omega t+\beta)$.`, r`Combinando, a trajetória é uma elipse (círculo se $A=B$ e defasagem de $90°$; reta se em fase).`], r`Trajetória elíptica (círculo como caso particular)`, {
        takeaway: r`Aceleração apontando para a origem e proporcional à distância: oscilação em cada eixo.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Lancamento: Lesson = {
  slug: "lancamento-horizontal-e-obliquo",
  title: "Lançamento Horizontal e Oblíquo",
  summary: "Movimento de projéteis: independência dos movimentos, alcance, altura máxima e trajetória.",
  goals: [
    "Separar o movimento em horizontal (uniforme) e vertical (queda livre)",
    "Calcular tempo de voo, alcance e altura máxima",
    "Resolver lançamentos de alturas diferentes",
  ],
  sections: [
    {
      id: "ideia",
      title: "A ideia que resolve tudo: dois movimentos ao mesmo tempo",
      blocks: [
        {
          type: "text",
          text: r`Um projétil no ar parece fazer uma trajetória curva difícil, mas na verdade ele está executando **dois movimentos simples e independentes ao mesmo tempo**. Na direção **horizontal** (sem resistência do ar), não há nenhuma força empurrando nem freando: a velocidade horizontal $v_x$ é **constante** (MRU). Na direção **vertical**, apenas a gravidade atua: é uma **queda livre** comum (MRUV com $a_y = -g$).`,
        },
        {
          type: "intuition",
          title: "Experimento mental: duas bolas soltas ao mesmo tempo",
          text: r`Imagine soltar uma bola do repouso da altura de uma mesa e, no mesmo instante, lançar outra bola exatamente na horizontal da mesma altura. Qual bate no chão primeiro? **As duas chegam juntas!** A velocidade horizontal leva a segunda bola para o lado, mas não atrapalha nem ajuda a queda vertical.`,
        },
        {
          type: "recipe",
          title: "O roteiro universal para qualquer problema de lançamento",
          steps: [
            r`**Decomponha a velocidade inicial $\vec v_0$:** com o ângulo $\theta$ medido a partir da horizontal, $v_{0x} = v_0\cos\theta$ e $v_{0y} = v_0\sin\theta$.`,
            r`**Escolha a origem e os eixos:** geralmente colocamos $(0,0)$ no ponto de lançamento (ou no chão abaixo dele) com $+y$ para cima.`,
            r`**Use um eixo para achar o tempo $t$** (quase sempre o eixo vertical, que controla a subida e a queda).`,
            r`**Leve esse mesmo $t$ para o outro eixo:** o relógio é único para os dois movimentos!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Do alto de um penhasco de altura $h$, uma pedra A é solta do repouso e, no mesmo instante, uma pedra B é lançada horizontalmente a $25$ m/s (despreze o ar). Qual chega ao chão primeiro?`,
          options: [
            {
              label: r`A pedra A, porque cai reto e percorre menos distância`,
              feedback: r`A distância total realmente é menor para A, mas nos dois casos a componente vertical começa com $v_{0y}=0$ e cai com a mesma aceleração $g$.`,
            },
            {
              label: r`A pedra B, porque foi lançada com velocidade inicial maior`,
              feedback: r`Essa velocidade inicial de $25$ m/s é puramente horizontal: ela só faz a pedra ir mais longe para o lado, sem empurrá-la para baixo.`,
            },
            {
              label: r`Chegam exatamente no mesmo instante`,
              correct: true,
              feedback: r`Exato! Os movimentos horizontal e vertical são independentes. Para as duas, $v_{0y}=0$ e $h = \frac12gt^2$, dando exatamente o mesmo tempo de queda $t=\sqrt{2h/g}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "equacoes",
      title: "Equações do lançamento",
      blocks: [
        {
          type: "text",
          text: r`Como os dois eixos são independentes, você não precisa decorar nenhuma fórmula nova além das que já conhece do MRU e do MRUV:`,
        },
        {
          type: "formula",
          title: "Equações horárias nos dois eixos",
          text: r`$$\text{Horizontal (MRU): }\quad x = x_0 + v_{0x}t, \qquad v_x = v_{0x} = v_0\cos\theta$$ $$\text{Vertical (MRUV): }\quad y = y_0 + v_{0y}t - \tfrac12gt^2, \qquad v_y = v_{0y} - gt, \qquad v_y^2 = v_{0y}^2 - 2g\Delta y$$ No **lançamento horizontal**, o ângulo é $\theta = 0°$, logo $v_{0x} = v_0$, $v_{0y} = 0$ e o tempo de queda de uma altura $h$ vale sempre $t = \sqrt{2h/g}$.`,
        },
        {
          type: "formula",
          title: "Equação da trajetória (eliminando o tempo t)",
          text: r`$$y = x\tan\theta - \frac{g x^2}{2v_0^2\cos^2\theta}$$ Como $y$ depende de $x$ e $x^2$ (com coeficiente negativo em $x^2$), a trajetória de qualquer projétil sem ar é uma **parábola** com concavidade para baixo.`,
        },
        {
          type: "formula",
          title: "Atalhos de alcance, altura máxima e tempo total",
          text: r`$$T = \frac{2v_0\sin\theta}{g}, \qquad H = \frac{v_0^2\sin^2\theta}{2g}, \qquad R = \frac{v_0^2\sin(2\theta)}{g}$$ O alcance horizontal $R$ é máximo quando $\sin(2\theta)=1$, ou seja, $\theta = 45°$. Ângulos complementares (como $30°$ e $60°$) dão o mesmo alcance $R$ (o mais alto apenas fica mais tempo no ar).`,
        },
        {
          type: "compare",
          title: "Quando usar os atalhos (T, H, R) vs. Voltar às equações completas",
          left: {
            label: "Atalhos funcionam (mesma altura)",
            tone: "good",
            items: [
              r`O projétil sai do chão e volta ao mesmo nível do chão ($\Delta y = 0$).`,
              r`A subida e a descida são simétricas, então $T = 2t_{\text{subida}}$ e $R = v_{0x}T$.`,
            ],
          },
          right: {
            label: "Atalhos NÃO valem (alturas diferentes)",
            tone: "bad",
            items: [
              r`Sai de um prédio, penhasco, mesa ou cai num alvo elevado ($\Delta y \neq 0$).`,
              r`Aqui $T$ e $R$ acima **dão errado**! Monte $y(t) = y_0 + v_{0y}t - \frac12gt^2$ e ache $t$ pela equação do 2º grau.`,
              r`Obs.: $H = \frac{v_{0y}^2}{2g}$ ainda dá o quanto ele sobe **acima do ponto de partida**.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "no ponto mais alto do lançamento oblíquo a velocidade é zero?" **Não!** Apenas a componente **vertical** zera ($v_y = 0$). A componente horizontal continua valendo $v_x = v_0\cos\theta$, então a bola segue se movendo para o lado — e a aceleração continua sendo $g$ para baixo o tempo todo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Lançamento oblíquo no mesmo nível",
          open: true,
          statement: r`Uma bola é chutada do chão a $20$ m/s formando $30°$ acima da horizontal ($g=10$ m/s²). Calcule a altura máxima $H$ e o alcance horizontal $R$.`,
          understand: r`Como a bola sai do chão e volta ao chão (mesmo nível), podemos tanto aplicar o roteiro passo a passo (decompondo $\vec v_0$ e achando $t$) quanto conferir pelos atalhos.`,
          steps: [
            r`**Decomponha a velocidade inicial:** usando $\cos30° \approx 0{,}866$ e $\sin30° = 0{,}5$: $$v_{0x} = 20\cos30° \approx 17{,}3\text{ m/s}, \qquad v_{0y} = 20\sin30° = 10\text{ m/s}.$$`,
            r`**Ache a altura máxima $H$ pelo eixo vertical:** no ponto mais alto, $v_y = 0$. Por Torricelli vertical ($0 = v_{0y}^2 - 2gH$): $$H = \frac{v_{0y}^2}{2g} = \frac{10^2}{2\cdot 10} = \frac{100}{20} = 5\text{ m}.$$`,
            r`**Ache o tempo total de voo $T$:** para subir até $v_y=0$, $0 = 10 - 10t_{\text{sub}} \Rightarrow t_{\text{sub}} = 1$ s. Como volta ao mesmo nível, a descida também leva $1$ s, logo $T = 2$ s.`,
            r`**Ache o alcance horizontal $R$:** durante os $2$ s, a velocidade horizontal não muda: $$R = v_{0x}\cdot T \approx 17{,}3\cdot 2 = 34{,}6\text{ m}.$$ (Pelo atalho: $R = \frac{20^2\sin 60°}{10} = 40\cdot 0{,}866 \approx 34{,}6$ m. ✓)`,
          ],
          answer: r`$H = 5$ m e $R \approx 34{,}6$ m`,
          pitfalls: [
            r`Usar $v_0=20$ m/s na fórmula da altura máxima em vez de $v_{0y}=10$ m/s.`,
            r`Multiplicar $v_{0x}$ apenas pelo tempo de subida ($1$ s) em vez do tempo total ($2$ s).`,
          ],
          takeaway: r`Decompor $\vec v_0$ primeiro resolve quase tudo: o eixo $y$ dá o tempo e a altura; o eixo $x$ dá o alcance.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Quando sai de uma altura diferente (lançamento de um prédio)",
          open: true,
          statement: r`Uma bola é lançada do alto de um prédio de $20$ m com velocidade $v_0 = 25$ m/s a $37°$ acima da horizontal ($\sin37°=0{,}6$, $\cos37°=0{,}8$ e $g=10$ m/s²). Quanto tempo leva até atingir o chão e a que distância horizontal da base do prédio ela cai?`,
          understand: r`Aqui o ponto de chegada está $20$ m abaixo do ponto de saída ($\Delta y = -20$ m). Os atalhos $T$ e $R$ de mesmo nível **não funcionam**! Precisamos escrever $y(t)$ completo com origem no topo do prédio e $+y$ para cima.`,
          steps: [
            r`**Decomponha $\vec v_0$:** $$v_{0x} = 25\cos37° = 25\cdot 0{,}8 = 20\text{ m/s}, \qquad v_{0y} = 25\sin37° = 25\cdot 0{,}6 = 15\text{ m/s}.$$`,
            r`**Monte a equação vertical até o chão ($y = -20$ m):** com $y_0 = 0$: $$-20 = 15t - \tfrac12\cdot 10\,t^2 \Rightarrow -20 = 15t - 5t^2.$$`,
            r`**Resolva a equação do 2º grau:** passando tudo para o mesmo lado e dividindo por $5$: $$t^2 - 3t - 4 = 0 \Rightarrow (t - 4)(t + 1) = 0.$$ Como $t > 0$, ficamos com $t = 4$ s.`,
            r`**Calcule o alcance horizontal $x$:** $$x = v_{0x}\cdot t = 20\cdot 4 = 80\text{ m}.$$`,
          ],
          answer: r`$4$ s e $80$ m da base do prédio`,
          pitfalls: [
            r`Usar $T = 2v_{0y}/g = 3$ s: aos $3$ s a bola ainda está a $20$ m de altura, na mesma altura do topo do prédio!`,
          ],
          takeaway: r`Alturas diferentes? Esqueça $T$ e $R$ prontos e resolva $y(t) = y_{\text{chão}}$ direto.`,
        },
        {
          type: "checkpoint",
          question: r`Uma bola é chutada do chão com velocidade inicial $v_0$ formando um ângulo $\theta$ com a horizontal (sem ar). No ponto mais alto da trajetória, quanto vale o módulo da sua velocidade?`,
          options: [
            {
              label: r`Zero`,
              feedback: r`Cuidado! Zero é apenas a componente vertical $v_y$. Se a velocidade total fosse zero no topo, a bola cairia verticalmente dali em diante.`,
            },
            {
              label: r`$v_0\sin\theta$`,
              feedback: r`$v_0\sin\theta$ é a componente vertical *inicial* ($v_{0y}$), que vai diminuindo até zerar no ponto mais alto.`,
            },
            {
              label: r`$v_0\cos\theta$`,
              correct: true,
              feedback: r`Perfeito! No ponto mais alto $v_y=0$, então sobra apenas a componente horizontal, que se mantém constante igual a $v_x = v_0\cos\theta$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Bola rola de uma mesa de $1{,}25$ m a $2$ m/s ($g=10$). Tempo de queda?`, r`Lançamento horizontal: o tempo vem só da altura.`, [r`$v_{0y}=0$: $1{,}25=\frac12\cdot10\cdot t^2=5t^2$.`, r`$t^2=0{,}25\Rightarrow t=0{,}5$ s.`], r`$0{,}5$ s`, {
        pitfalls: [r`Usar os $2$ m/s no cálculo do tempo: eles são horizontais e não afetam a queda.`],
        takeaway: r`Tempo de queda: $t=\sqrt{2h/g}$, independente da velocidade horizontal.`,
      }),
      exm(r`Mesma bola: a que distância da mesa cai?`, r`Horizontal é uniforme: $x=v_0t$.`, [r`$x=2\cdot0{,}5=1$ m.`], r`$1$ m`, {
        takeaway: r`Ache o tempo pela vertical e use na horizontal.`,
      }),
      exm(r`Componentes de $v_0=10$ m/s a $60°$.`, r`Ângulo com a horizontal: $\cos$ na horizontal, $\sin$ na vertical.`, [r`$v_x=10\cos60°=5$ m/s.`, r`$v_y=10\sin60°\approx8{,}66$ m/s.`], r`$v_x=5$ e $v_y\approx8{,}66$ m/s`, {
        takeaway: r`Primeiro passo de todo lançamento oblíquo: decompor $v_0$.`,
      }),
      exm(r`No ponto mais alto de um lançamento oblíquo, quanto vale $v_y$?`, r`O corpo para de subir e começa a descer.`, [r`$v_y$ passa de positiva a negativa: no topo, $v_y=0$.`, r`$v_x$ continua igual; a velocidade ali é $v_0\cos\theta$, horizontal.`], r`$v_y=0$`, {
        pitfalls: [r`Dizer que a velocidade inteira é zero no topo.`],
        takeaway: r`No topo: $v_y=0$, $v=v_x$ e $a=g$.`,
      }),
      exm(r`Qual ângulo dá alcance máximo (mesmo nível)?`, r`$R=\frac{v_0^2\sin2\theta}{g}$: maximize $\sin2\theta$.`, [r`$\sin2\theta$ é no máximo $1$, quando $2\theta=90°$.`], r`$45°$`, {
        takeaway: r`Mesmo nível, sem ar: $45°$ dá o maior alcance.`,
      }),
    ],
    [
      exm(r`$v_0=30$ m/s a $45°$ ($g=10$). Alcance?`, r`A $45°$, $\sin2\theta=1$: $R=v_0^2/g$.`, [r`$R=\frac{900\cdot1}{10}=90$ m.`], r`$90$ m`, {
        takeaway: r`$R_{max}=v_0^2/g$.`,
      }),
      exm(r`$v_0=20$ m/s a $53°$ ($\sin=0{,}8$, $g=10$). Tempo de voo?`, r`Subida e descida: $T=2v_{0y}/g$.`, [r`$v_{0y}=20\cdot0{,}8=16$ m/s.`, r`$T=\frac{2\cdot16}{10}=3{,}2$ s.`], r`$3{,}2$ s`, {
        takeaway: r`O tempo de voo depende só da componente vertical.`,
      }),
      exm(r`Mesmo lançamento: altura máxima.`, r`$H=\frac{v_{0y}^2}{2g}$.`, [r`$H=\frac{16^2}{20}=\frac{256}{20}=12{,}8$ m.`], r`$12{,}8$ m`, {
        pitfalls: [r`Usar $v_0=20$ em vez de $v_{0y}=16$.`],
        takeaway: r`Altura máxima: Torricelli só com a componente vertical.`,
      }),
      exm(r`Avião a $100$ m/s, a $500$ m de altura, solta um pacote. Onde cai, horizontalmente? ($g=10$)`, r`O pacote sai com a velocidade do avião: lançamento horizontal.`, [r`Queda: $500=5t^2\Rightarrow t=10$ s.`, r`Horizontal: $x=100\cdot10=1000$ m.`], r`$1000$ m à frente do ponto de soltura`, {
        understand: r`O pacote não "cai reto": ao ser solto, ele já tem os $100$ m/s horizontais do avião. Visto do avião, ele cai sempre logo abaixo.`,
        takeaway: r`Objeto solto de algo em movimento herda a velocidade dele.`,
      }),
      exm(r`Velocidade do pacote ao chegar ao chão.`, r`Ache $v_y$ na chegada e combine com $v_x$.`, [r`$v_y=gt=100$ m/s (para baixo); $v_x=100$ m/s.`, r`$v=\sqrt{100^2+100^2}\approx141$ m/s.`, r`Ângulo: $\tan\alpha=\frac{v_y}{v_x}=1$, $45°$ abaixo da horizontal.`], r`$\approx141$ m/s a $45°$ abaixo da horizontal`, {
        takeaway: r`Velocidade final: some as componentes como vetores.`,
      }),
    ],
    [
      exm(r`Pedra lançada horizontalmente de um penhasco de $80$ m cai a $60$ m da base ($g=10$). Velocidade de lançamento?`, r`Tempo pela altura, velocidade pela horizontal.`, [r`$80=5t^2\Rightarrow t=4$ s.`, r`$v_0=\frac{60}{4}=15$ m/s.`], r`$15$ m/s`, {
        takeaway: r`Lançamento horizontal: altura dá o tempo; alcance $/$ tempo dá $v_0$.`,
      }),
      exm(r`Bola lançada a $25$ m/s, $37°$ ($\sin=0{,}6$), de um prédio de $20$ m ($g=10$). Tempo até o chão?`, r`Origem no topo do prédio: o chão é $y=-20$.`, [r`$v_{0y}=25\cdot0{,}6=15$ m/s.`, r`$-20=15t-5t^2\Rightarrow t^2-3t-4=0\Rightarrow(t-4)(t+1)=0$.`, r`$t=4$ s.`], r`$4$ s`, {
        pitfalls: [r`Usar $T=2v_{0y}/g=3$ s: esse atalho só vale para chegada na mesma altura.`],
        takeaway: r`Alturas diferentes: equação do 2º grau em $t$, fique com a raiz positiva.`,
      }),
      exm(r`Mesma bola: alcance horizontal.`, r`$v_x=25\cos37°=20$ m/s.`, [r`$v_x=25\cdot0{,}8=20$ m/s.`, r`$x=20\cdot4=80$ m.`], r`$80$ m`, {
        takeaway: r`Alcance $=v_x\times$ tempo de voo total.`,
      }),
      exm(r`Que outro ângulo dá o mesmo alcance que $20°$?`, r`$\sin2\theta$ se repete para ângulos complementares.`, [r`$\sin40°=\sin140°$: $2\theta=140°\Rightarrow\theta=70°$.`], r`$70°$`, {
        takeaway: r`$\theta$ e $90°-\theta$ têm o mesmo alcance (o mais alto demora mais).`,
      }),
      exm(r`Para que ângulo o alcance é igual à altura máxima?`, r`$R=H$: $2\sin\theta\cos\theta=\frac{\sin^2\theta}{2}$.`, [r`$\frac{v_0^2\cdot2\sin\theta\cos\theta}{g}=\frac{v_0^2\sin^2\theta}{2g}$.`, r`Cancele $\frac{v_0^2\sin\theta}{g}$: $2\cos\theta=\frac{\sin\theta}{2}\Rightarrow\tan\theta=4$.`, r`$\theta=\arctan4\approx76°$.`], r`$\theta\approx76°$`, {
        takeaway: r`Igualar fórmulas e cancelar $v_0$ e $g$: o ângulo não depende da velocidade.`,
      }),
    ],
    [
      exm(r`Um jogador lança a bola a $10$ m/s para acertar uma cesta a $3$ m de distância horizontal, na mesma altura. Quais ângulos servem? ($g=10$)`, r`$\sin2\theta=gR/v_0^2$.`, [r`$\sin2\theta=\frac{10\cdot3}{100}=0{,}3$.`, r`$2\theta=17{,}5°$ ou $180°-17{,}5°=162{,}5°$.`, r`$\theta\approx8{,}7°$ ou $81{,}3°$.`], r`$\theta\approx8{,}7°$ ou $81{,}3°$`, {
        takeaway: r`Alcance abaixo do máximo: sempre há dois ângulos, um rasante e um "de lob".`,
      }),
      exm(r`Mostre que a trajetória de um projétil é uma parábola.`, r`Isole $t$ em $x(t)$ e substitua em $y(t)$.`, [r`$t=\frac{x}{v_0\cos\theta}$.`, r`$y=v_0\sin\theta\frac{x}{v_0\cos\theta}-\frac g2\frac{x^2}{v_0^2\cos^2\theta}=x\tan\theta-\frac{gx^2}{2v_0^2\cos^2\theta}$.`, r`É da forma $y=bx-cx^2$: parábola com concavidade para baixo.`], r`$y$ é função quadrática de $x$`, {
        takeaway: r`Trajetória: elimine o tempo.`,
      }),
      exm(r`Alcance máximo num plano inclinado para cima de $\alpha$: qual ângulo de lançamento (medido da horizontal)?`, r`Resultado clássico: bissetriz entre o plano e a vertical.`, [r`No plano horizontal ($\alpha=0$), o ótimo é $45°$, metade do caminho entre o chão e a vertical.`, r`No plano inclinado, o ótimo é a metade do caminho entre o plano ($\alpha$) e a vertical ($90°$): $\frac{\alpha+90°}{2}$.`], r`$\theta=45°+\alpha/2$`, {
        takeaway: r`Alcance máximo: mire na bissetriz entre a superfície e a vertical.`,
      }),
      exm(r`Um canhão acerta um alvo a $1000$ m de distância e $0$ de altura com $v_0=200$ m/s ($g=10$). Menor tempo de voo?`, r`O menor tempo vem do ângulo menor: $\sin2\theta=gR/v_0^2$.`, [r`$\sin2\theta=\frac{10\cdot1000}{40000}=0{,}25\Rightarrow2\theta\approx14{,}5°$, $\theta\approx7{,}24°$.`, r`$T=\frac{2v_0\sin\theta}{g}=\frac{2\cdot200\cdot0{,}126}{10}\approx5{,}04$ s.`], r`$T\approx5{,}04$ s`, {
        takeaway: r`Dos dois ângulos, o rasante chega mais rápido.`,
      }),
      exm(r`Macaco solto de um galho no instante do disparo de um dardo apontado para ele. Mostre que o dardo acerta.`, r`Compare cada um com o que aconteceria sem gravidade.`, [r`Sem gravidade, o dardo iria em linha reta até o macaco, que ficaria parado.`, r`Com gravidade, os dois caem $\frac12gt^2$ abaixo dessa situação, no mesmo tempo.`, r`A queda é igual para os dois, então o encontro continua acontecendo.`], r`O dardo acerta (se tiver alcance)`, {
        takeaway: r`A gravidade "puxa" todos igualmente: no referencial em queda livre, tudo anda em linha reta.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Relativo: Lesson = {
  slug: "movimento-relativo",
  title: "Movimento Relativo",
  summary: "Velocidade relativa em uma e duas dimensões, travessias de rio e chuva vista de um carro.",
  goals: [
    "Somar velocidades entre referenciais",
    "Resolver problemas de travessia de rio",
    "Entender que a aceleração é a mesma em referenciais inerciais",
  ],
  sections: [
    {
      id: "referencial",
      title: "Velocidade depende de quem olha",
      blocks: [
        {
          type: "text",
          text: r`Dentro de um avião em cruzeiro, o passageiro sentado ao lado parece completamente parado. Para alguém olhando do chão com um binóculo, esse mesmo passageiro está voando a $900$ km/h. Os dois observadores têm razão: **velocidade não existe de forma absoluta, ela só faz sentido em relação a um referencial**. Por isso usamos dois índices na notação: $\vec v_{A/B}$ significa a velocidade do corpo $A$ medida por quem está no referencial $B$.`,
        },
        {
          type: "intuition",
          title: "Os índices se encaixam como dominó",
          text: r`Para traduzir a velocidade de um referencial para outro, basta encaixar os índices na ordem certa: $\vec v_{A/C} = \vec v_{A/B} + \vec v_{B/C}$. Repare que o índice do meio ($B$) aparece embaixo na primeira parcela e em cima na segunda, "cancelando" por dentro ($A/\cancel{B} + \cancel{B}/C = A/C$). E se você trocar quem observa ($\vec v_{B/A}$), o vetor apenas inverte o sentido.`,
        },
        {
          type: "formula",
          title: "Regra da composição de velocidades",
          text: r`$$\vec v_{A/C} = \vec v_{A/B} + \vec v_{B/C}, \qquad \vec v_{A/B} = -\vec v_{B/A}$$ Em problemas no chão, costumamos escrever tudo em relação ao **solo** ($S$): $$\vec v_{A/B} = \vec v_{A/S} - \vec v_{B/S}$$`,
        },
        {
          type: "list",
          items: [
            r`**Mesmo sentido:** as velocidades relativas se subtraem (por isso ultrapassar um carro a $100$ km/h estando a $110$ km/h parece lento: $10$ km/h relativos).`,
            r`**Sentidos opostos:** os módulos se somam (por isso cruzar outro carro vindo na mão contrária parece tão rápido).`,
            r`**Direções diferentes:** some ou subtraia sempre como **vetores**, usando componentes $\hat i, \hat j$ ou Pitágoras.`,
          ],
        },
        {
          type: "warning",
          text: r`**Como nunca errar o sinal:** escreva a regra dos índices antes de colocar números! Por exemplo, "velocidade da chuva vista do carro" é $\vec v_{\text{chuva/carro}} = \vec v_{\text{chuva/solo}} - \vec v_{\text{carro/solo}}$. Esse sinal de menos explica por que, quando você corre ou dirige, tudo parece ganhar uma velocidade extra vindo contra você.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Chuva vista de um carro em movimento",
          open: true,
          statement: r`Gotas de chuva caem verticalmente a $8$ m/s em relação ao solo, em um dia sem vento. Um carro anda em linha reta a $6$ m/s para a frente ($+\hat i$). Qual é o módulo e a inclinação da velocidade da chuva vista pelo motorista?`,
          understand: r`Queremos $\vec v_{c/\text{carro}}$, sabendo $\vec v_{c/\text{solo}}$ (vertical para baixo) e $\vec v_{\text{carro/solo}}$ (horizontal para a frente). Aplicamos direto $\vec v_{c/\text{carro}} = \vec v_{c/\text{solo}} - \vec v_{\text{carro/solo}}$.`,
          steps: [
            r`**Escreva os dois vetores em relação ao solo:** adotando $+\hat i$ para a frente e $+\hat j$ para cima: $$\vec v_{c/\text{solo}} = -8\hat j\text{ m/s}, \qquad \vec v_{\text{carro/solo}} = 6\hat i\text{ m/s}.$$`,
            r`**Aplique a fórmula da velocidade relativa:** $$\vec v_{c/\text{carro}} = \vec v_{c/\text{solo}} - \vec v_{\text{carro/solo}} = -6\hat i - 8\hat j\text{ m/s}.$$ O sinal negativo em $\hat i$ mostra que o motorista vê a chuva vindo **de frente para trás**!`,
            r`**Calcule o módulo e o ângulo com a vertical:** como as componentes são perpendiculares, $$|\vec v_{c/\text{carro}}| = \sqrt{(-6)^2 + (-8)^2} = \sqrt{36 + 64} = 10\text{ m/s},$$ $$\tan\alpha = \frac{6}{8} = 0{,}75 \Rightarrow \alpha \approx 37°\text{ em relação à vertical}.$$`,
          ],
          answer: r`$10$ m/s, inclinada aproximadamente $37°$ da vertical (vindo de frente para trás)`,
          pitfalls: [
            r`Somar $+6\hat i$ em vez de subtrair $\vec v_{\text{carro/solo}}$: isso faria a chuva parecer vir por trás do carro.`,
          ],
          takeaway: r`Quem se move vê o mundo ao redor "vindo ao seu encontro" com velocidade $-\vec v_{\text{observador}}$.`,
        },
        {
          type: "checkpoint",
          question: r`Um trem A viaja para o leste a $80$ km/h e um trem B viaja para o oeste (sentido oposto) a $60$ km/h, ambos em relação aos trilhos. Com que rapidez o passageiro do trem B vê o trem A se aproximar?`,
          options: [
            {
              label: r`$20$ km/h`,
              feedback: r`$20$ km/h seria a rapidez relativa se os dois trens estivessem andando no **mesmo** sentido.`,
            },
            {
              label: r`$140$ km/h`,
              correct: true,
              feedback: r`Exato! Com $\vec v_{A/S} = +80\hat i$ e $\vec v_{B/S} = -60\hat i$, temos $\vec v_{A/B} = 80 - (-60) = 140\hat i$ km/h.`,
            },
            {
              label: r`$100$ km/h`,
              feedback: r`Pitágoras ($\sqrt{80^2+60^2}=100$) só vale quando as direções são perpendiculares ($90°$), não opostas ($180°$).`,
            },
          ],
        },
      ],
    },
    {
      id: "rio",
      title: "Travessia de rio: o problema clássico",
      blocks: [
        {
          type: "text",
          text: r`Nos problemas de barco e avião, o motor só garante uma velocidade em relação ao **meio** (água ou ar). O barco tem velocidade $\vec v_{b/a}$ em relação à **água**, e a água escoa com a velocidade da correnteza $\vec v_{a/m}$ em relação à **margem**. Para quem observa da margem, a velocidade resultante do barco é a soma vetorial: $$\vec v_{b/m} = \vec v_{b/a} + \vec v_{a/m}$$`,
        },
        {
          type: "compare",
          title: "Os dois objetivos clássicos na travessia",
          left: {
            label: "Objetivo 1: Menor tempo possível",
            tone: "neutral",
            items: [
              r`Aponte o barco **perpendicularmente às margens** (direto para o outro lado).`,
              r`100% da velocidade do barco é usada para cruzar a largura $L$: $t_{\min} = \dfrac{L}{v_{b/a}}$.`,
              r`A correnteza não atrapalha o tempo, mas arrasta o barco rio abaixo ($d = v_{a/m}\cdot t$).`,
            ],
          },
          right: {
            label: "Objetivo 2: Chegar exatamente em frente",
            tone: "neutral",
            items: [
              r`Aponte o barco **um pouco rio acima** (ângulo $\alpha$ contra a correnteza).`,
              r`A componente rio acima anula a correnteza: $v_{b/a}\sin\alpha = v_{a/m}$.`,
              r`Sobra menos velocidade para atravessar ($v_{b/a}\cos\alpha = \sqrt{v_{b/a}^2 - v_{a/m}^2}$): demora mais, mas não há desvio.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Travessia de rio no menor tempo",
          open: true,
          statement: r`Um barco com velocidade $4$ m/s em relação à água atravessa um rio de $80$ m de largura com correnteza de $3$ m/s, apontando diretamente para a outra margem. Calcule o tempo de travessia, o quanto ele desce o rio e sua velocidade em relação à margem.`,
          understand: r`Como o barco aponta perpendicularmente às margens, os movimentos "atravessar o rio" e "descer com a correnteza" são perpendiculares e independentes. O tempo vem só da largura dividida pela velocidade do barco.`,
          steps: [
            r`**Tempo de travessia:** toda a velocidade do barco ($4$ m/s) está perpendicular às margens para vencer os $80$ m de largura: $$t = \frac{80}{4} = 20\text{ s}.$$`,
            r`**Arrasto rio abaixo:** durante esses mesmos $20$ s, a correnteza de $3$ m/s empurra o barco paralelamente à margem: $$\Delta x = v_{\text{correnteza}}\cdot t = 3\cdot 20 = 60\text{ m}.$$`,
            r`**Velocidade vista da margem:** é a soma vetorial dos dois vetores perpendiculares ($4$ m/s cruzando e $3$ m/s descendo): $$|\vec v_{b/m}| = \sqrt{4^2 + 3^2} = \sqrt{16 + 9} = 5\text{ m/s, na diagonal}.$$`,
          ],
          answer: r`$20$ s, descendo $60$ m rio abaixo (velocidade de $5$ m/s vista da margem)`,
          pitfalls: [
            r`Dividir a largura $80$ m pela velocidade resultante $5$ m/s: os $5$ m/s estão na diagonal, e na diagonal o barco também percorre $\sqrt{80^2+60^2}=100$ m ($100/5=20$ s).`,
          ],
          takeaway: r`Use cada eixo com sua própria distância: largura $\div$ componente perpendicular; arrasto $=$ correnteza $\times$ tempo.`,
        },
        {
          type: "text",
          text: r`**E a aceleração (referenciais inerciais)?** Se um referencial $B$ se move com **velocidade constante** em relação a $A$, ao derivarmos $\vec v_{P/A} = \vec v_{P/B} + \vec v_{B/A}$ a derivada da constante $\vec v_{B/A}$ dá zero, logo **$\vec a_{P/A} = \vec a_{P/B}$**. Por isso, dentro de um trem em movimento retilíneo uniforme, uma moeda cai exatamente como no solo — as leis de Newton funcionam igual em todo **referencial inercial**. Já num ônibus freando ou acelerando (referencial não inercial), surgem acelerações relativas aparentes que "jogam" você para a frente ou para trás.`,
        },
        {
          type: "checkpoint",
          question: r`Para atravessar um rio com correnteza no **menor tempo possível**, para onde o barqueiro deve apontar a proa do barco?`,
          options: [
            {
              label: r`Perpendicularmente às margens (direto para o outro lado)`,
              correct: true,
              feedback: r`Perfeito! Assim toda a velocidade do barco em relação à água contribui para vencer a largura do rio, minimizando o tempo (mesmo que a correnteza o arraste rio abaixo).`,
            },
            {
              label: r`Inclinado rio acima, para compensar a correnteza`,
              feedback: r`Apontar rio acima serve para chegar exatamente em frente, mas parte da velocidade do barco é gasta lutando contra a correnteza, aumentando o tempo de travessia.`,
            },
            {
              label: r`Inclinado rio abaixo, a favor da correnteza`,
              feedback: r`Isso aumenta sua velocidade em relação à margem na diagonal, mas reduz a componente que realmente cruza a largura do rio, deixando a travessia mais demorada.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Trem A a $80$ km/h e B a $60$ km/h no mesmo sentido. Velocidade de A em relação a B?`, r`Mesmo sentido: subtraia.`, [r`$v_{A/B}=v_{A/solo}-v_{B/solo}=80-60=20$ km/h.`, r`Quem está em B vê A se afastar devagar, a $20$ km/h.`], r`$20$ km/h`, {
        takeaway: r`Mesmo sentido: velocidade relativa é a diferença.`,
      }),
      exm(r`Mesmos trens em sentidos opostos.`, r`Sentidos opostos: some.`, [r`Com $B$ a $-60$: $v_{A/B}=80-(-60)=140$ km/h.`], r`$140$ km/h`, {
        takeaway: r`Sentidos opostos: velocidade relativa é a soma dos módulos.`,
      }),
      exm(r`Pessoa anda a $1$ m/s para a frente num trem a $20$ m/s. Velocidade em relação ao solo?`, r`$v_{p/s}=v_{p/t}+v_{t/s}$.`, [r`$v_{p/s}=1+20=21$ m/s.`], r`$21$ m/s`, {
        takeaway: r`Encaixe os índices: pessoa/trem $+$ trem/solo $=$ pessoa/solo.`,
      }),
      exm(r`Se $\vec v_{A/B}=5\hat i$, quanto vale $\vec v_{B/A}$?`, r`Trocar quem observa inverte o sentido.`, [r`$\vec v_{B/A}=-\vec v_{A/B}=-5\hat i$.`], r`$-5\hat i$`, {
        takeaway: r`$\vec v_{B/A}=-\vec v_{A/B}$.`,
      }),
      exm(r`Escada rolante a $1$ m/s; pessoa sobe a $1$ m/s em relação aos degraus. Velocidade em relação ao prédio?`, r`Mesma direção e sentido: some.`, [r`$v_{p/\text{prédio}}=v_{p/e}+v_{e/\text{prédio}}=1+1=2$ m/s (com $e$ = escada).`], r`$2$ m/s`, {
        takeaway: r`Velocidade em relação ao chão $=$ relativa $+$ a do "veículo".`,
      }),
    ],
    [
      exm(r`Barco a $5$ m/s (em relação à água) desce um rio com correnteza de $2$ m/s e depois sobe. Velocidades em relação à margem?`, r`Descendo: a favor da correnteza. Subindo: contra.`, [r`Descendo: $5+2=7$ m/s.`, r`Subindo: $5-2=3$ m/s.`], r`$7$ m/s descendo e $3$ m/s subindo`, {
        takeaway: r`A favor da correnteza soma; contra, subtrai.`,
      }),
      exm(r`Barco do exercício anterior percorre $42$ m rio abaixo e volta. Tempo total?`, r`Cada trecho com sua velocidade.`, [r`Descida: $\frac{42}{7}=6$ s. Subida: $\frac{42}{3}=14$ s.`, r`Total: $20$ s.`], r`$20$ s`, {
        pitfalls: [r`Achar que a correnteza "se compensa" na ida e volta: o trecho lento dura mais.`],
        takeaway: r`Ida e volta com correnteza sempre demora mais que em água parada.`,
      }),
      exm(r`Chuva cai vertical a $8$ m/s; carro anda a $6$ m/s. Velocidade da chuva vista do carro?`, r`$\vec v_{c/carro}=\vec v_c-\vec v_{carro}$.`, [r`Carro para a frente ($+\hat i$): $\vec v_{c/carro}=-8\hat j-6\hat i$.`, r`Módulo: $\sqrt{64+36}=10$ m/s.`, r`Ângulo com a vertical: $\tan\alpha=\frac68$, $\alpha\approx37°$, inclinada para trás.`], r`$10$ m/s, inclinada $37°$ da vertical para trás`, {
        understand: r`Por isso a chuva parece vir "de frente" quando você corre ou dirige.`,
        takeaway: r`Visto de quem se move, tudo ganha uma velocidade extra contrária ao seu movimento.`,
      }),
      exm(r`Dois carros partem do mesmo ponto: um a $30$ m/s para leste e outro a $40$ m/s para norte. Velocidade relativa?`, r`$\vec v_{1/2}=\vec v_1-\vec v_2$; módulo por Pitágoras.`, [r`$\vec v_{1/2}=30\hat i-40\hat j$.`, r`$|\vec v_{1/2}|=\sqrt{900+1600}=50$ m/s.`], r`$50$ m/s`, {
        pitfalls: [r`Fazer $40-30=10$ ou $30+40=70$: as velocidades são perpendiculares.`],
        takeaway: r`Direções diferentes: subtraia como vetores.`,
      }),
      exm(r`Avião com $250$ km/h em relação ao ar, vento de $50$ km/h de oeste para leste. Rumo para voar para o norte?`, r`O avião aponta um pouco para oeste, para anular o vento.`, [r`Componente leste-oeste do avião deve cancelar os $50$ km/h do vento: $250\sin\alpha=50$.`, r`$\sin\alpha=0{,}2\Rightarrow\alpha\approx11{,}5°$, a oeste do norte.`], r`$\approx11{,}5°$ a oeste do norte`, {
        pitfalls: [r`Usar $\tan\alpha=\frac{50}{250}$: o módulo $250$ é a **hipotenusa** (velocidade em relação ao ar), não um cateto.`],
        takeaway: r`Para seguir reto com vento lateral, aponte contra o vento: $\sin\alpha=\frac{v_{vento}}{v_{\text{avião}}}$.`,
      }),
    ],
    [
      exm(r`No caso anterior, qual a velocidade em relação ao solo?`, r`Sobra a componente norte do avião.`, [r`$v_{solo}=\sqrt{250^2-50^2}=\sqrt{60000}\approx245$ km/h.`], r`$\approx245$ km/h`, {
        takeaway: r`Compensar o vento custa velocidade efetiva.`,
      }),
      exm(r`Barco a $5$ m/s quer cruzar um rio de $60$ m com correnteza de $3$ m/s chegando exatamente em frente. Para onde apontar e quanto tempo leva?`, r`Componente rio acima do barco cancela a correnteza.`, [r`$5\sin\alpha=3\Rightarrow\sin\alpha=0{,}6$, $\alpha\approx37°$ rio acima (em relação à perpendicular).`, r`Sobra para atravessar: $5\cos\alpha=4$ m/s.`, r`$t=\frac{60}{4}=15$ s.`], r`$37°$ rio acima, em $15$ s`, {
        takeaway: r`Chegar em frente: o barco é a hipotenusa; correnteza e velocidade útil são os catetos.`,
      }),
      exm(r`Dois trens de $100$ m cada, a $20$ e $30$ m/s em sentidos opostos. Tempo para se cruzarem completamente?`, r`Velocidade relativa $50$ m/s; distância $200$ m.`, [r`Do ponto de vista de um trem, o outro vem a $20+30=50$ m/s.`, r`Para cruzar inteiro, a frente de um percorre os dois comprimentos: $200$ m.`, r`$t=\frac{200}{50}=4$ s.`], r`$4$ s`, {
        pitfalls: [r`Usar só $100$ m: é preciso que a traseira de um passe pela traseira do outro.`],
        takeaway: r`Cruzamento: soma dos comprimentos sobre a velocidade relativa.`,
      }),
      exm(r`Em um trem acelerando a $2$ m/s², um passageiro solta uma bola. Que aceleração horizontal ele vê na bola?`, r`Compare com o solo, que é inercial.`, [r`Do solo: depois de solta, nada empurra a bola na horizontal: $a_x=0$.`, r`O trem acelera $+2$ m/s². Aceleração relativa: $0-2=-2$ m/s².`, r`O passageiro vê a bola "ser jogada" para trás, sem força nenhuma: o trem não é inercial.`], r`$2$ m/s² para trás`, {
        takeaway: r`Em referencial acelerado, aparece uma aceleração contrária à dele.`,
      }),
      exm(r`Escada rolante leva uma pessoa parada em $60$ s; andando na escada parada leva $40$ s. Andando na escada em movimento?`, r`As velocidades somam: $\frac L{60}+\frac L{40}$.`, [r`Escada: $\frac L{60}$. Pessoa: $\frac L{40}$.`, r`Juntas: $\frac L{60}+\frac L{40}=\frac{5L}{120}=\frac{L}{24}$.`, r`$t=24$ s.`], r`$24$ s`, {
        pitfalls: [r`Somar os tempos ($100$ s) ou fazer a média ($50$ s).`],
        takeaway: r`Some as velocidades, não os tempos: $\frac1t=\frac1{t_1}+\frac1{t_2}$.`,
      }),
    ],
    [
      exm(r`Barco de velocidade $u$ num rio de largura $L$ e correnteza $w>u$. Qual o menor arrasto rio abaixo possível?`, r`Não dá para chegar em frente. Ângulo ótimo: $\sin\alpha=u/w$.`, [r`Como $w>u$, o barco nunca anula a correnteza.`, r`O melhor é a velocidade resultante ser perpendicular a $\vec u$; isso dá $\sin\alpha=u/w$ (ângulo com a margem a montante).`, r`O arrasto vale $L\frac{\sqrt{w^2-u^2}}{u}$.`], r`$L\sqrt{w^2-u^2}/u$`, {
        understand: r`Desenhe o vetor correnteza e um círculo de raio $u$ na ponta dele: a resultante mais "inclinada" é tangente ao círculo.`,
        takeaway: r`Correnteza mais rápida que o barco: o menor desvio vem da resultante tangente ao círculo de velocidades possíveis.`,
      }),
      exm(r`Um nadador vai e volta $L$ ao longo do rio (correnteza $w$) e outro vai e volta $L$ atravessando (chegando em frente), ambos com velocidade $u$ na água. Quem chega primeiro?`, r`$t_1=\frac{2Lu}{u^2-w^2}$, $t_2=\frac{2L}{\sqrt{u^2-w^2}}$.`, [r`Ao longo: $t_1=\frac{L}{u+w}+\frac{L}{u-w}=\frac{2Lu}{u^2-w^2}$.`, r`Atravessando em frente: velocidade útil $\sqrt{u^2-w^2}$, $t_2=\frac{2L}{\sqrt{u^2-w^2}}$.`, r`$\frac{t_1}{t_2}=\frac{u}{\sqrt{u^2-w^2}}>1$: o que vai ao longo demora mais.`], r`O que atravessa (é a ideia do experimento de Michelson-Morley)`, {
        takeaway: r`Compare tempos pela razão: simplifica muito.`,
      }),
      exm(r`Navio A a $10$ km/h para norte e B a $10$ km/h para leste; B está $10$ km ao norte de A. Menor distância entre eles?`, r`Fique "em cima" de A: veja o movimento de B em relação a A.`, [r`$\vec v_{B/A}=10\hat i-10\hat j$: B anda em diagonal, a $45°$, em direção ao sudeste.`, r`Posição inicial de B em relação a A: $10\hat j$.`, r`A menor distância é a distância de A à reta que B percorre: $10\sin45°\approx7{,}07$ km.`], r`$\approx7{,}07$ km`, {
        understand: r`No referencial de A, A está parado e só B se move, em linha reta: vira um problema de geometria.`,
        takeaway: r`Menor distância entre dois móveis: vá para o referencial de um deles.`,
      }),
      exm(r`Gotas de chuva deixam rastros a $60°$ da vertical na janela lateral de um carro a $20$ m/s. Velocidade da chuva (vertical) em relação ao solo?`, r`No rastro: horizontal $20$ m/s (do carro), vertical $v$ (da chuva).`, [r`$\tan60°=\frac{20}{v}$.`, r`$v=\frac{20}{\sqrt3}\approx11{,}5$ m/s.`], r`$\approx11{,}5$ m/s`, {
        takeaway: r`O rastro na janela mostra a velocidade **relativa** ao carro.`,
      }),
      exm(r`Em um elevador subindo com velocidade constante, uma moeda cai do teto ($2{,}5$ m). Tempo de queda ($g=10$)?`, r`Velocidade constante: referencial inercial, igual a estar parado.`, [r`Dentro do elevador, tudo acontece como se ele estivesse parado.`, r`$2{,}5=5t^2\Rightarrow t^2=0{,}5\Rightarrow t\approx0{,}71$ s.`], r`$\approx0{,}71$ s`, {
        pitfalls: [r`Somar ou subtrair a velocidade do elevador: ela não muda nada lá dentro.`],
        takeaway: r`Velocidade constante não se percebe por dentro; aceleração, sim.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1MCU: Lesson = {
  slug: "movimento-circular-uniforme",
  title: "Movimento Circular Uniforme",
  summary: "Período, frequência, velocidade angular, aceleração centrípeta e transmissão por polias e engrenagens.",
  goals: [
    "Relacionar período, frequência e velocidade angular",
    "Calcular a aceleração centrípeta",
    "Resolver acoplamentos por correia, engrenagem e eixo",
  ],
  sections: [
    {
      id: "grandezas",
      title: "Medindo o giro: período, frequência e velocidade angular",
      blocks: [
        {
          type: "text",
          text: r`No Movimento Circular Uniforme (**MCU**), um corpo percorre uma circunferência de raio $R$ mantendo a rapidez constante. Em vez de perguntar apenas "quantos metros ele anda por segundo", quando algo gira (como uma roda, uma engrenagem ou um planeta) é muito mais natural medir **quanto ele gira por segundo**. Para isso usamos três grandezas ligadas entre si:`,
        },
        {
          type: "list",
          items: [
            r`**Período ($T$):** é o tempo de **uma volta completa**, medido em segundos ($\text{s}$).`,
            r`**Frequência ($f$):** é o número de voltas por segundo, medido em Hertz ($\text{Hz} = \text{s}^{-1}$). É simplesmente o inverso do período: $f = 1/T$. (Em motores, costuma aparecer em $\text{rpm}$ = rotações por minuto.)`,
            r`**Velocidade angular ($\omega$):** é o ângulo girado por segundo, medido em **radianos por segundo** ($\text{rad/s}$). Como uma volta inteira tem $2\pi\text{ rad}$, em $T$ segundos o corpo gira $2\pi\text{ rad}$.`,
          ],
        },
        {
          type: "formula",
          title: "Relações do MCU",
          text: r`$$\omega = \frac{2\pi}{T} = 2\pi f, \qquad v = \omega R, \qquad \theta(t) = \theta_0 + \omega t$$ Aqui $v$ é a velocidade linear (ao longo da borda, em $\text{m/s}$), $R$ é o raio da trajetória (em $\text{m}$) e $\theta$ é o ângulo percorrido (em $\text{rad}$).`,
        },
        {
          type: "intuition",
          title: "Por que v = ωR só funciona em radianos?",
          text: r`O radiano foi criado exatamente para deixar essa conta limpa: por definição, o comprimento de um arco na circunferência é $s = R\theta$ (desde que $\theta$ esteja em radianos). Dividindo os dois lados pelo tempo, sai direto $v = \omega R$. Pense em um carrossel: todos os cavalinhos dão uma volta no mesmo tempo (mesmo $\omega$), mas quem senta na borda externa ($R$ maior) percorre um círculo maior e anda mais rápido em $\text{m/s}$.`,
        },
        {
          type: "warning",
          text: r`**Rpm não é rad/s!** Antes de usar $v = \omega R$ ou $a_c = \omega^2 R$, converta sempre para $\text{rad/s}$: primeiro divida os $\text{rpm}$ por $60$ (para achar voltas por segundo, $\text{Hz}$) e depois multiplique por $2\pi$: $$\omega = \frac{2\pi \cdot \text{rpm}}{60}.$$ Esquecer essa conversão é o erro mais comum deste capítulo.`,
        },
        {
          type: "checkpoint",
          question: r`Um disco gira a $120$ rpm. Qual é a sua velocidade angular $\omega$ em $\text{rad/s}$?`,
          options: [
            {
              label: r`$2\text{ rad/s}$`,
              feedback: r`Você dividiu $120$ por $60$ e achou $2\text{ Hz}$ (duas voltas por segundo), mas faltou multiplicar por $2\pi$ para converter voltas em radianos.`,
            },
            {
              label: r`$4\pi\text{ rad/s}$`,
              correct: true,
              feedback: r`Exato! $120\text{ rpm} = \frac{120}{60} = 2$ voltas por segundo ($f=2\text{ Hz}$), logo $\omega = 2\pi f = 4\pi\text{ rad/s}$.`,
            },
            {
              label: r`$240\pi\text{ rad/s}$`,
              feedback: r`Aqui faltou dividir por $60$ para transformar minutos em segundos.`,
            },
          ],
        },
      ],
    },
    {
      id: "centripeta",
      title: "Aceleração centrípeta: por que existe se a rapidez é constante",
      blocks: [
        {
          type: "text",
          text: r`Mesmo que o velocímetro do carro não saia de $60$ km/h, ao fazer uma curva o **vetor** velocidade $\vec v$ muda de direção a todo instante. Como aceleração mede qualquer mudança no vetor velocidade (seja em tamanho ou em direção), existe sim aceleração no MCU!`,
        },
        {
          type: "intuition",
          title: "Para onde aponta a mudança da velocidade?",
          text: r`Desenhe o vetor velocidade $\vec v_1$ num instante e $\vec v_2$ um pouquinho depois na curva: ele tem o mesmo tamanho, mas girou para dentro. A diferença $\Delta\vec v = \vec v_2 - \vec v_1$ aponta exatamente **para o centro do círculo**. É por isso que ela se chama aceleração **centrípeta** ("que busca o centro").`,
        },
        {
          type: "formula",
          title: "Aceleração centrípeta",
          text: r`$$a_c = \frac{v^2}{R} = \omega^2 R$$ Use $a_c = v^2/R$ quando conhecer a velocidade linear $v$, e $a_c = \omega^2 R$ quando conhecer a rotação $\omega$ (lembrando que $v = \omega R$ transforma uma na outra na hora).`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica ("força centrífuga"):** quando o carro faz curva à esquerda, você sente ser "jogado para a direita" contra a porta. Existe alguma força te empurrando para fora? No referencial do chão, **não!** Seu corpo quer seguir em linha reta (por inércia), e a porta empurra você **para dentro** da curva para obrigá-lo a virar. Essa força para o centro é que gera a aceleração centrípeta.`,
        },
      ],
    },
    {
      id: "acoplamentos",
      title: "Polias, correias e engrenagens",
      blocks: [
        {
          type: "text",
          text: r`Sistemas com várias rodas, correntes de bicicleta ou caixas de engrenagens parecem complicados à primeira vista, mas qualquer acoplamento segue apenas **uma de duas regras físicas** muito simples. O segredo é olhar para cada ligação e perguntar o que os dois discos são obrigados a ter igual.`,
        },
        {
          type: "compare",
          title: "Correia / Contato vs. Mesmo eixo",
          left: {
            label: "Correia, corrente ou encostadas",
            tone: "neutral",
            items: [
              r`Como a correia (ou os dentes) não escorrega, todos os pontos das bordas andam juntos: **mesma velocidade linear $v$**.`,
              r`Igualando $v_1 = v_2$, obtemos $\omega_1 R_1 = \omega_2 R_2$ (ou $f_1 R_1 = f_2 R_2$).`,
              r`A roda **menor** precisa girar mais rápido ($\omega$ maior) para acompanhar a borda da maior.`,
            ],
          },
          right: {
            label: "Presas no mesmo eixo (concêntricas)",
            tone: "neutral",
            items: [
              r`Estão soldadas no mesmo eixo e completam uma volta juntas: **mesma velocidade angular $\omega$** (e mesmo $f$ e $T$).`,
              r`Logo $\omega_1 = \omega_2$, ou seja, $\dfrac{v_1}{R_1} = \dfrac{v_2}{R_2}$.`,
              r`A borda da roda **maior** tem velocidade linear $v$ maior.`,
            ],
          },
        },
        {
          type: "text",
          text: r`Em **engrenagens** encostadas, o raio é proporcional ao número de dentes $N$ ($R \propto N$), então a condição de mesma velocidade na borda vira diretamente $\omega_1 N_1 = \omega_2 N_2$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Convertendo rpm e calculando velocidade e centrípeta",
          open: true,
          statement: r`Um disco de raio $R = 0{,}2$ m gira uniformemente a $300$ rpm. Calcule a velocidade linear de um ponto na borda e a sua aceleração centrípeta.`,
          understand: r`O problema deu a rotação em rpm. Antes de aplicar $v = \omega R$ e $a_c = \omega^2 R$, precisamos converter $300$ rpm para rad/s.`,
          steps: [
            r`**Converta rpm para rad/s:** $$\omega = \frac{2\pi\cdot 300}{60} = 10\pi \approx 31{,}4\text{ rad/s}.$$`,
            r`**Calcule a velocidade linear na borda:** $$v = \omega R = (10\pi)\cdot 0{,}2 = 2\pi \approx 6{,}28\text{ m/s}.$$`,
            r`**Calcule a aceleração centrípeta:** $$a_c = \omega^2 R = (31{,}4)^2 \cdot 0{,}2 \approx 986 \cdot 0{,}2 \approx 197\text{ m/s}^2$$ (quase $20$ vezes a aceleração da gravidade!).`,
          ],
          answer: r`$v \approx 6{,}3$ m/s e $a_c \approx 197$ m/s²`,
          pitfalls: [
            r`Jogar $300$ direto em $v = \omega R$ sem passar para rad/s.`,
          ],
          takeaway: r`Viu rpm? Primeiro passo automático: $\omega = \frac{2\pi\cdot\text{rpm}}{60}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Transmissão mista na bicicleta (corrente + mesmo eixo)",
          open: true,
          statement: r`Em uma bicicleta, o ciclista gira a coroa dianteira ($R_1 = 20$ cm) a $1$ volta por segundo. Uma corrente liga a coroa à catraca traseira ($R_2 = 5$ cm), que está presa no mesmo eixo da roda traseira ($R_3 = 35$ cm). Qual é a velocidade da bicicleta em m/s?`,
          understand: r`Temos duas ligações diferentes em sequência: coroa $\leftrightarrow$ catraca (ligadas por corrente, logo mesmo $v$) e catraca $\leftrightarrow$ roda (presas no mesmo eixo, logo mesmo $\omega$). Vamos passar de uma para outra passo a passo.`,
          steps: [
            r`**Velocidade angular da coroa:** $f_1 = 1\text{ Hz} \Rightarrow \omega_1 = 2\pi f_1 = 2\pi\text{ rad/s}$.`,
            r`**Da coroa para a catraca (corrente $\Rightarrow$ mesmo $v$):** $$\omega_1 R_1 = \omega_2 R_2 \Rightarrow 2\pi \cdot 20 = \omega_2 \cdot 5 \Rightarrow \omega_2 = 8\pi\text{ rad/s}.$$ Como a catraca é $4$ vezes menor que a coroa, ela gira $4$ vezes mais rápido! (Não precisamos converter cm para m aqui porque cm cancela dos dois lados.)`,
            r`**Da catraca para a roda (mesmo eixo $\Rightarrow$ mesmo $\omega$):** $$\omega_3 = \omega_2 = 8\pi\text{ rad/s}.$$`,
            r`**Velocidade da bicicleta:** com a roda rolando sem deslizar, a velocidade da bicicleta é a velocidade linear da borda da roda ($R_3 = 0{,}35$ m): $$v = \omega_3 R_3 = 8\pi \cdot 0{,}35 = 2{,}8\pi \approx 8{,}8\text{ m/s}\text{ (cerca de }31{,}7\text{ km/h)}.$$`,
          ],
          answer: r`$v \approx 8{,}8$ m/s`,
          pitfalls: [
            r`Achar que a roda e a catraca têm a mesma velocidade linear $v$, ou esquecer de passar $R_3 = 35$ cm para $0{,}35$ m na hora de calcular $v$ em m/s.`,
          ],
          takeaway: r`Em transmissões mistas, identifique cada elo antes da conta: correia/corrente iguala $v$; eixo iguala $\omega$.`,
        },
        {
          type: "checkpoint",
          question: r`Duas polias de raios $R_A = 30$ cm e $R_B = 10$ cm estão ligadas por uma correia que não escorrega. Quando a polia A gira a $60$ rpm, qual é a rotação da polia B?`,
          options: [
            {
              label: r`$20$ rpm`,
              feedback: r`A polia menor precisa dar **mais** voltas para percorrer o mesmo comprimento de correia que a maior, não menos!`,
            },
            {
              label: r`$60$ rpm`,
              feedback: r`Mesma rotação ($60$ rpm) só aconteceria se estivessem presas no mesmo eixo, não ligadas por correia.`,
            },
            {
              label: r`$180$ rpm`,
              correct: true,
              feedback: r`Perfeito! Como a correia garante $v_A = v_B$, temos $f_A R_A = f_B R_B \Rightarrow 60\cdot 30 = f_B\cdot 10 \Rightarrow f_B = 180$ rpm.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Período de $0{,}5$ s. Frequência?`, r`$f=1/T$.`, [r`$f=\frac{1}{0{,}5}=2$ Hz: duas voltas por segundo.`], r`$2$ Hz`, {
        takeaway: r`Período e frequência são inversos.`,
      }),
      exm(r`Frequência de $5$ Hz. Velocidade angular?`, r`$\omega=2\pi f$.`, [r`Cada volta tem $2\pi$ rad; $5$ voltas/s: $\omega=10\pi\approx31{,}4$ rad/s.`], r`$\approx31{,}4$ rad/s`, {
        pitfalls: [r`Responder $5$ rad/s: Hz conta voltas, não radianos.`],
        takeaway: r`$\omega=2\pi f$.`,
      }),
      exm(r`$\omega=4$ rad/s e $R=0{,}5$ m. Velocidade linear?`, r`$v=\omega R$.`, [r`$v=4\cdot0{,}5=2$ m/s.`], r`$2$ m/s`, {
        takeaway: r`$v=\omega R$, com $\omega$ em rad/s.`,
      }),
      exm(r`$v=10$ m/s e $R=5$ m. Aceleração centrípeta?`, r`$a_c=v^2/R$.`, [r`$a_c=\frac{100}{5}=20$ m/s², para o centro.`], r`$20$ m/s²`, {
        takeaway: r`$a_c=v^2/R$ aponta para o centro.`,
      }),
      exm(r`Período do ponteiro dos minutos de um relógio?`, r`Quanto tempo ele leva para dar uma volta?`, [r`O ponteiro dos minutos dá uma volta por hora: $T=60$ min $=3600$ s.`], r`$3600$ s`, {
        pitfalls: [r`Responder $60$ s (esse é o ponteiro dos segundos).`],
        takeaway: r`Período: tempo de **uma volta**, em segundos no SI.`,
      }),
    ],
    [
      exm(r`Velocidade angular da Terra em torno do próprio eixo.`, r`Uma volta por dia: $T=24$ h.`, [r`$T=24\cdot3600=86\,400$ s.`, r`$\omega=\frac{2\pi}{86\,400}\approx7{,}27\times10^{-5}$ rad/s.`], r`$\approx7{,}27\times10^{-5}$ rad/s`, {
        takeaway: r`Passe o período para segundos antes de dividir.`,
      }),
      exm(r`Velocidade de um ponto no equador ($R=6{,}4\times10^6$ m).`, r`$v=\omega R$ com o $\omega$ da Terra.`, [r`$v=7{,}27\times10^{-5}\cdot6{,}4\times10^6\approx465$ m/s.`, r`Cerca de $1670$ km/h, e a gente nem sente.`], r`$\approx465$ m/s`, {
        takeaway: r`Todos os pontos da Terra têm o mesmo $\omega$; $v$ depende da distância ao eixo.`,
      }),
      exm(r`Engrenagem A ($R=10$ cm) a $60$ rpm aciona B ($R=4$ cm). Rotação de B?`, r`Engrenagens encostadas: mesma velocidade na borda.`, [r`$\omega_AR_A=\omega_BR_B\Rightarrow60\cdot10=\omega_B\cdot4$.`, r`$\omega_B=150$ rpm. (Aqui dá para usar rpm direto: a unidade é a mesma dos dois lados.)`], r`$150$ rpm`, {
        pitfalls: [r`Achar que a menor gira mais devagar: é o contrário.`],
        takeaway: r`Contato: $\omega$ inversamente proporcional ao raio.`,
      }),
      exm(r`Roda de bicicleta de raio $0{,}35$ m a $10$ m/s (sem deslizar). Rotação em rpm?`, r`$\omega=v/R$, depois converta.`, [r`$\omega=\frac{10}{0{,}35}\approx28{,}6$ rad/s.`, r`Em rpm: $28{,}6\cdot\frac{60}{2\pi}\approx273$ rpm.`], r`$\approx273$ rpm`, {
        takeaway: r`Rolar sem deslizar: a velocidade do centro da roda é $\omega R$.`,
      }),
      exm(r`Quanto gira (em rad) um disco a $3$ rad/s em $5$ s?`, r`$\Delta\theta=\omega t$.`, [r`$\Delta\theta=3\cdot5=15$ rad.`, r`Em voltas: $\frac{15}{2\pi}\approx2{,}4$.`], r`$15$ rad ($\approx2{,}4$ voltas)`, {
        takeaway: r`Radianos para voltas: divida por $2\pi$.`,
      }),
    ],
    [
      exm(r`Bicicleta: coroa de $20$ cm e catraca de $5$ cm (raios), roda de $35$ cm. Pedalando a $1$ volta/s, velocidade da bicicleta?`, r`Coroa e catraca: corrente (mesmo $v$). Catraca e roda: mesmo eixo (mesmo $\omega$).`, [r`Coroa: $\omega=2\pi$ rad/s. Corrente: $\omega_{cat}\cdot5=2\pi\cdot20\Rightarrow\omega_{cat}=8\pi$ rad/s.`, r`Roda no mesmo eixo da catraca: $\omega_{roda}=8\pi$ rad/s.`, r`$v=8\pi\cdot0{,}35\approx8{,}8$ m/s.`], r`$\approx8{,}8$ m/s`, {
        understand: r`São duas ligações diferentes: identifique a regra de cada uma antes de fazer contas.`,
        takeaway: r`Corrente/correia: mesmo $v$. Eixo: mesmo $\omega$.`,
      }),
      exm(r`Satélite em órbita circular a $7{,}5$ km/s com período de $90$ min. Raio da órbita?`, r`Uma volta: $2\pi R=vT$.`, [r`$T=5400$ s.`, r`$R=\frac{vT}{2\pi}=\frac{7500\cdot5400}{2\pi}\approx6{,}45\times10^6$ m.`, r`Só uns $50$ km acima do raio da Terra: órbita baixa.`], r`$\approx6{,}45\times10^6$ m`, {
        takeaway: r`Em uma volta, a distância é $2\pi R$: $v=\frac{2\pi R}{T}$.`,
      }),
      exm(r`Duas partículas na mesma circunferência: A com período $4$ s, B com $6$ s, mesmo sentido, partindo juntas. Quando se encontram de novo?`, r`A precisa "tirar uma volta" de vantagem.`, [r`Em voltas/s: A faz $\frac14$, B faz $\frac16$. A ganha $\frac14-\frac16=\frac1{12}$ volta por segundo.`, r`Uma volta de vantagem: $t=12$ s.`], r`$12$ s`, {
        takeaway: r`Encontro no mesmo sentido: $\frac1t=\frac1{T_A}-\frac1{T_B}$.`,
      }),
      exm(r`Centrífuga com aceleração de $1000g$ e raio $0{,}1$ m. Rotação em rpm? ($g=9{,}8$)`, r`$a_c=\omega^2R\Rightarrow\omega=\sqrt{a/R}$.`, [r`$a=9800$ m/s²: $\omega=\sqrt{\frac{9800}{0{,}1}}=\sqrt{98\,000}\approx313$ rad/s.`, r`rpm: $313\cdot\frac{60}{2\pi}\approx2990$.`], r`$\approx2990$ rpm`, {
        takeaway: r`Conhecendo $a_c$ e $R$, a rotação sai de $\omega=\sqrt{a_c/R}$.`,
      }),
      exm(r`Aceleração centrípeta da Lua ($R=3{,}84\times10^8$ m, $T=27{,}3$ dias).`, r`$a_c=\omega^2R=\frac{4\pi^2R}{T^2}$.`, [r`$T=27{,}3\cdot86\,400\approx2{,}36\times10^6$ s.`, r`$a_c=\frac{39{,}5\cdot3{,}84\times10^8}{5{,}57\times10^{12}}\approx2{,}7\times10^{-3}$ m/s².`], r`$\approx2{,}7\times10^{-3}$ m/s²`, {
        understand: r`Esse número é cerca de $g/3600$, e a Lua está $60$ raios terrestres longe ($60^2=3600$). Foi assim que Newton testou a lei da gravitação.`,
        takeaway: r`$a_c=\frac{4\pi^2R}{T^2}$ quando o dado é o período.`,
      }),
    ],
    [
      exm(r`Mostre que $a_c=\omega^2R$ derivando $\vec r=R(\cos\omega t\,\hat i+\sin\omega t\,\hat j)$.`, r`Derive duas vezes.`, [r`$\vec v=R\omega(-\sin\omega t\,\hat i+\cos\omega t\,\hat j)$, de módulo $\omega R$.`, r`$\vec a=-R\omega^2(\cos\omega t\,\hat i+\sin\omega t\,\hat j)=-\omega^2\vec r$.`, r`O sinal de menos diz que aponta para o centro; o módulo é $\omega^2R$.`], r`$\vec a=-\omega^2\vec r$`, {
        takeaway: r`$\vec a=-\omega^2\vec r$: sempre para o centro.`,
      }),
      exm(r`Disco com dois furos separados por $30°$ gira a $f$; uma bala atravessa os dois discos coaxiais a $1$ m de distância a $300$ m/s e passa pelos furos. Menor $f$?`, r`No tempo de voo da bala entre os discos, eles giram $30°$.`, [r`Tempo de voo: $t=\frac{1}{300}$ s.`, r`$30°=\frac\pi6$ rad nesse tempo: $\omega=\frac{\pi/6}{1/300}=50\pi$ rad/s.`, r`$f=\frac{\omega}{2\pi}=25$ Hz.`], r`$f=25$ Hz`, {
        understand: r`Os dois discos estão no mesmo eixo e giram juntos. O segundo furo precisa chegar à posição da bala enquanto ela voa.`,
        takeaway: r`Ligue os dois movimentos pelo tempo, como no lançamento.`,
      }),
      exm(r`Ponteiros das horas e dos minutos se sobrepõem ao meio-dia. Quando se sobrepõem de novo?`, r`O dos minutos precisa dar uma volta a mais.`, [r`Em voltas por hora: minutos $1$, horas $\frac1{12}$.`, r`Ganho: $1-\frac1{12}=\frac{11}{12}$ volta/h. Uma volta de vantagem: $t=\frac{12}{11}$ h.`], r`Após $\frac{12}{11}$ h $\approx$ 1 h 5 min 27 s`, {
        takeaway: r`Mesmo raciocínio das partículas na pista: diferença das frequências.`,
      }),
      exm(r`Por que pessoas no equador "pesam" um pouco menos?`, r`Parte da gravidade é usada para fazer a curva.`, [r`No equador, você gira com a Terra: precisa de força resultante para o centro.`, r`A balança marca $N=m(g-\omega^2R)$; $\omega^2R\approx0{,}034$ m/s², cerca de $0{,}3\%$ de $g$.`], r`Cerca de $0{,}34\%$ da gravidade vira centrípeta`, {
        takeaway: r`Movimento circular exige resultante para o centro; ela "come" parte do peso aparente.`,
      }),
      exm(r`Engrenagens A ($20$ dentes), B ($40$ dentes) e C ($10$ dentes) em linha. A gira a $100$ rpm. Rotação de C?`, r`Em cada contato, $\omega N$ se conserva.`, [r`$\omega_AN_A=\omega_BN_B=\omega_CN_C$.`, r`$\omega_C=100\cdot\frac{20}{10}=200$ rpm. B não muda a relação final.`, r`Sentido: cada contato inverte; dois contatos, mesmo sentido de A.`], r`$200$ rpm (no mesmo sentido de A)`, {
        takeaway: r`Engrenagem intermediária só troca o sentido, não a relação de rotação.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1CircularAcelerado: Lesson = {
  slug: "movimento-circular-acelerado",
  title: "Movimento Circular Acelerado",
  summary: "Aceleração angular, equações análogas ao MRUV e as componentes tangencial e centrípeta.",
  goals: [
    "Aplicar as equações com aceleração angular constante",
    "Relacionar grandezas angulares e lineares",
    "Compor aceleração tangencial e centrípeta",
  ],
  sections: [
    {
      id: "mcuv",
      title: "Quando o giro acelera: o MRUV angular",
      blocks: [
        {
          type: "text",
          text: r`Um ventilador acabando de ser ligado ou a roda de um carro freando não giram com velocidade angular $\omega$ constante. Para medir o quão rápido o giro está acelerando ou freando, definimos a **aceleração angular** $\alpha = \frac{d\omega}{dt}$ (em $\text{rad/s}^2$). Quando $\alpha$ é constante, temos o Movimento Circular Uniformemente Variado (**MCUV**), e a ótima notícia é que você **não precisa aprender nenhuma matemática nova**: são exatamente as mesmas equações do MRUV, apenas trocando as letras!`,
        },
        {
          type: "intuition",
          title: "Dicionário de tradução MRUV → MCUV",
          text: r`Basta fazer três trocas diretas: a posição $x$ vira o ângulo $\theta$, a velocidade $v$ vira a velocidade angular $\omega$, e a aceleração $a$ vira a aceleração angular $\alpha$. Todo o resto — inclusive sinais contrários na frenagem e a escolha da equação pela grandeza que está faltando — funciona exatamente igual.`,
        },
        {
          type: "formula",
          title: "Equações do MCUV (α constante)",
          text: r`$$\omega = \omega_0 + \alpha t, \qquad \theta = \theta_0 + \omega_0 t + \tfrac12\alpha t^2, \qquad \omega^2 = \omega_0^2 + 2\alpha\Delta\theta, \qquad \Delta\theta = \frac{\omega_0 + \omega}{2}t$$ Aqui $\theta_0$ e $\omega_0$ são o ângulo e a velocidade angular iniciais ($t=0$), $\Delta\theta = \theta - \theta_0$ é o deslocamento angular e $\alpha$ é a aceleração angular constante.`,
        },
        {
          type: "warning",
          text: r`**Voltas, rpm e radianos:** as fórmulas funcionam diretamente com $\text{rad}$, $\text{rad/s}$ e $\text{rad/s}^2$. Se o problema falar em voltas ou $\text{rpm}$, converta tudo para radianos e segundos ($1\text{ volta} = 2\pi\text{ rad}$) **ou** trabalhe com tudo em voltas e segundos — nunca misture voltas com radianos ou minutos com segundos na mesma conta!`,
        },
        {
          type: "checkpoint",
          question: r`Um ventilador gira a $20\text{ rad/s}$ quando é desligado da tomada e para uniformemente em $5$ s. Qual é a sua aceleração angular $\alpha$?`,
          options: [
            {
              label: r`$4\text{ rad/s}^2$`,
              feedback: r`Quase! O módulo está certo ($20/5=4$), mas como o ventilador está **freando** (passando de $20$ para $0$), $\alpha$ precisa ter sinal oposto ao de $\omega_0$.`,
            },
            {
              label: r`$-4\text{ rad/s}^2$`,
              correct: true,
              feedback: r`Perfeito! Aplicando $\omega = \omega_0 + \alpha t$, temos $0 = 20 + \alpha\cdot 5 \Rightarrow \alpha = -4\text{ rad/s}^2$.`,
            },
            {
              label: r`$-100\text{ rad/s}^2$`,
              feedback: r`Cuidado! Você multiplicou $20\cdot 5$ em vez de dividir $\Delta\omega/\Delta t = (0-20)/5$.`,
            },
          ],
        },
      ],
    },
    {
      id: "linear",
      title: "Do giro para o ponto: as duas acelerações",
      blocks: [
        {
          type: "text",
          text: r`Enquanto o disco inteiro gira com $\omega$ e $\alpha$, cada pontinho localizado a uma distância $R$ do centro percorre uma circunferência com grandezas lineares proporcionais a $R$. Além disso, como o ponto está ao mesmo tempo **girando** e **mudando de rapidez**, ele possui **duas acelerações perpendiculares** atuando juntas.`,
        },
        {
          type: "formula",
          title: "Ligação entre giro e movimento linear",
          text: r`$$s = R\theta, \qquad v = R\omega, \qquad a_t = R\alpha, \qquad a_c = \omega^2 R = \frac{v^2}{R}$$ Como $a_t$ (ao longo da borda) e $a_c$ (para o centro) formam sempre $90°$ entre si, o módulo da aceleração total sai por Pitágoras: $$a = \sqrt{a_t^2 + a_c^2}$$`,
        },
        {
          type: "compare",
          title: "As duas componentes da aceleração no MCUV",
          left: {
            label: "Tangencial (a_t = Rα)",
            tone: "neutral",
            items: [
              r`Aponta ao longo da borda (tangente ao círculo).`,
              r`Responsável por mudar a rapidez $v$ do ponto.`,
              r`Só existe se $\alpha \neq 0$ (quando $\alpha$ é constante, $|a_t|$ é constante).`,
            ],
          },
          right: {
            label: "Centrípeta (a_c = ω²R)",
            tone: "neutral",
            items: [
              r`Aponta sempre para o centro do círculo.`,
              r`Responsável por fazer a velocidade virar na curva.`,
              r`Existe sempre que $\omega \neq 0$, e cresce muito rápido ($\propto \omega^2$) enquanto o disco acelera.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "se a aceleração angular $\alpha$ é constante, a aceleração total $a$ de um ponto da borda também é constante?" **Não!** Embora o tamanho de $a_t = R\alpha$ fique fixo, a componente centrípeta $a_c = \omega^2 R$ cresce com o tempo conforme $\omega$ aumenta — e além disso ambas giram de direção junto com o disco!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Motor acelerando: achando α e o número de voltas",
          open: true,
          statement: r`Um motor elétrico parte do repouso e atinge $\omega = 120\text{ rad/s}$ em $6$ s com aceleração angular constante. Calcule $\alpha$ e quantas voltas ele deu nesse intervalo.`,
          understand: r`"Parte do repouso" significa $\omega_0 = 0$. Temos $\omega_0$, $\omega$ e $t$, então achamos $\alpha$ direto pela definição (ou por $\omega = \omega_0 + \alpha t$) e depois achamos o ângulo total $\Delta\theta$ em radianos para converter em voltas dividindo por $2\pi$.`,
          steps: [
            r`**Calcule a aceleração angular $\alpha$:** $$\alpha = \frac{\omega - \omega_0}{t} = \frac{120 - 0}{6} = 20\text{ rad/s}^2.$$`,
            r`**Calcule o ângulo girado $\Delta\theta$ (em rad):** usando $\Delta\theta = \omega_0 t + \frac12\alpha t^2$ com $\omega_0=0$: $$\Delta\theta = 0 + \frac12\cdot 20\cdot 6^2 = 10\cdot 36 = 360\text{ rad}.$$ (Conferindo pela média: $\frac{0+120}{2}\cdot 6 = 360\text{ rad}$. ✓)`,
            r`**Converta radianos para voltas:** como $1\text{ volta} = 2\pi\text{ rad}$: $$N_{\text{voltas}} = \frac{360}{2\pi} \approx \frac{360}{6{,}28} \approx 57{,}3\text{ voltas}.$$`,
          ],
          answer: r`$\alpha = 20\text{ rad/s}^2$ e aproximadamente $57{,}3$ voltas`,
          pitfalls: [
            r`Responder $360$ voltas em vez de dividir por $2\pi$: $360$ é o ângulo em **radianos**, não em voltas nem em graus.`,
          ],
          takeaway: r`Ângulo em radianos $\div\, 2\pi =$ número de voltas completas.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando a aceleração total de um ponto da borda",
          open: true,
          statement: r`Um disco de raio $R = 0{,}5$ m está girando a $\omega = 6\text{ rad/s}$ e acelerando com $\alpha = 8\text{ rad/s}^2$. Qual é o módulo da aceleração total de um ponto na borda nesse instante?`,
          understand: r`Um ponto na borda sofre tanto a aceleração tangencial $a_t = R\alpha$ quanto a aceleração centrípeta $a_c = \omega^2 R$. Como são perpendiculares, primeiro calculamos cada uma separada e depois combinamos por Pitágoras.`,
          steps: [
            r`**Calcule a aceleração tangencial:** $$a_t = R\alpha = 0{,}5\cdot 8 = 4\text{ m/s}^2.$$`,
            r`**Calcule a aceleração centrípeta:** $$a_c = \omega^2 R = 6^2 \cdot 0{,}5 = 36\cdot 0{,}5 = 18\text{ m/s}^2.$$`,
            r`**Combine por Pitágoras:** $$a = \sqrt{a_t^2 + a_c^2} = \sqrt{4^2 + 18^2} = \sqrt{16 + 324} = \sqrt{340} \approx 18{,}4\text{ m/s}^2.$$`,
          ],
          answer: r`$a \approx 18{,}4\text{ m/s}^2$`,
          pitfalls: [
            r`Somar diretamente $4 + 18 = 22\text{ m/s}^2$: $a_t$ e $a_c$ são sempre perpendiculares ($90°$), nunca paralelas!`,
          ],
          takeaway: r`No MCUV, a aceleração total tem sempre duas peças perpendiculares: $a_t = R\alpha$ e $a_c = \omega^2 R$.`,
        },
        {
          type: "checkpoint",
          question: r`Um disco começa a girar a partir do repouso ($\omega_0 = 0$) com aceleração angular constante $\alpha > 0$. No exato instante inicial ($t=0$), como é a aceleração total de um ponto da borda?`,
          options: [
            {
              label: r`É nula, pois o disco acabou de partir`,
              feedback: r`Embora $\omega=0$ em $t=0$, $\alpha$ já é diferente de zero — o disco já está ganhando rotação naquele instante, então $a_t = R\alpha \neq 0$.`,
            },
            {
              label: r`É puramente centrípeta (aponta direto para o centro)`,
              feedback: r`A centrípeta vale $a_c = \omega^2 R$. Como no instante inicial $\omega = 0$, a centrípeta é zero!`,
            },
            {
              label: r`É puramente tangencial (ao longo da borda), pois $a_c = 0$ no início`,
              correct: true,
              feedback: r`Exato! Em $t=0$, $\omega=0 \Rightarrow a_c = \omega^2 R = 0$, restando apenas $a_t = R\alpha$. Depois que o disco ganha velocidade, $a_c$ cresce rapidamente e o vetor aceleração total vai se inclinando para o centro.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Roda passa de $10$ a $30$ rad/s em $4$ s. Aceleração angular?`, r`$\alpha=\Delta\omega/\Delta t$.`, [r`$\alpha=\frac{30-10}{4}=5$ rad/s².`], r`$5$ rad/s²`, {
        takeaway: r`Mesma conta da aceleração média, com grandezas angulares.`,
      }),
      exm(r`$\alpha=2$ rad/s² a partir do repouso. $\omega$ após $5$ s?`, r`$\omega=\omega_0+\alpha t$, com $\omega_0=0$.`, [r`$\omega=0+2\cdot5=10$ rad/s.`], r`$10$ rad/s`, {
        takeaway: r`$\omega=\omega_0+\alpha t$ é o $v=v_0+at$ do giro.`,
      }),
      exm(r`$\alpha=4$ rad/s², $R=0{,}5$ m. Aceleração tangencial?`, r`$a_t=R\alpha$.`, [r`$a_t=0{,}5\cdot4=2$ m/s².`], r`$2$ m/s²`, {
        takeaway: r`Para passar de angular para linear, multiplique por $R$.`,
      }),
      exm(r`Quantos radianos tem uma volta?`, r`Comprimento da circunferência dividido pelo raio.`, [r`$\frac{2\pi R}{R}=2\pi$ rad.`], r`$2\pi$ rad`, {
        takeaway: r`$1$ volta $=2\pi$ rad $=360°$.`,
      }),
      exm(r`Ventilador desligado vai de $20$ rad/s a $0$ em $10$ s. Aceleração angular?`, r`Está freando: $\alpha$ negativa.`, [r`$\alpha=\frac{0-20}{10}=-2$ rad/s².`], r`$-2$ rad/s²`, {
        takeaway: r`Frenagem: $\alpha$ com sinal oposto a $\omega$.`,
      }),
    ],
    [
      exm(r`Mesmo ventilador: quantos radianos gira até parar?`, r`$\Delta\theta=\frac{\omega_0+\omega}2t$.`, [r`$\Delta\theta=\frac{20+0}{2}\cdot10=100$ rad (cerca de $16$ voltas).`], r`$100$ rad`, {
        takeaway: r`Com $\alpha$ constante, use a média das velocidades angulares.`,
      }),
      exm(r`Disco a $\omega=6$ rad/s com $\alpha=8$ rad/s², ponto a $0{,}5$ m. Aceleração total?`, r`$a_t=R\alpha=4$, $a_c=\omega^2R=18$.`, [r`$a_t=0{,}5\cdot8=4$ m/s².`, r`$a_c=36\cdot0{,}5=18$ m/s².`, r`$a=\sqrt{16+324}\approx18{,}4$ m/s².`], r`$\approx18{,}4$ m/s²`, {
        pitfalls: [r`Somar $4+18=22$: as componentes são perpendiculares.`],
        takeaway: r`$a=\sqrt{a_t^2+a_c^2}$.`,
      }),
      exm(r`Roda de raio $0{,}3$ m freia de $15$ m/s a $0$ em $3$ s. Aceleração angular?`, r`Passe a velocidade linear para angular: $\omega_0=v/R$.`, [r`$\omega_0=\frac{15}{0{,}3}=50$ rad/s.`, r`$\alpha=\frac{0-50}{3}\approx-16{,}7$ rad/s².`], r`$\approx-16{,}7$ rad/s²`, {
        takeaway: r`Converta tudo para angular (ou tudo para linear) antes de aplicar as equações.`,
      }),
      exm(r`Do repouso, $\alpha=3$ rad/s². Quantas voltas em $4$ s?`, r`$\Delta\theta=\frac12\alpha t^2$, depois divida por $2\pi$.`, [r`$\Delta\theta=\frac12\cdot3\cdot16=24$ rad.`, r`$\frac{24}{2\pi}\approx3{,}8$ voltas.`], r`$\approx3{,}8$ voltas`, {
        takeaway: r`Ângulo em rad $\div2\pi=$ número de voltas.`,
      }),
      exm(r`$\omega$ vai de $0$ a $40$ rad/s em $100$ rad. Aceleração angular?`, r`Sem tempo: Torricelli angular.`, [r`$\omega^2=\omega_0^2+2\alpha\Delta\theta\Rightarrow1600=2\alpha\cdot100$.`, r`$\alpha=8$ rad/s².`], r`$8$ rad/s²`, {
        takeaway: r`Torricelli também vale no giro: $\omega^2=\omega_0^2+2\alpha\Delta\theta$.`,
      }),
    ],
    [
      exm(r`Carro numa curva de $50$ m acelerando: $v=10$ m/s e $a_t=1{,}5$ m/s². Aceleração total?`, r`$a_c=v^2/R=2$.`, [r`$a_c=\frac{100}{50}=2$ m/s².`, r`$a=\sqrt{2^2+1{,}5^2}=\sqrt{6{,}25}=2{,}5$ m/s².`], r`$2{,}5$ m/s²`, {
        takeaway: r`Curva acelerando: centrípeta da curva, tangencial do pedal.`,
      }),
      exm(r`Do repouso com $\alpha$ constante: em que ângulo $a_c=a_t$?`, r`$\omega^2=2\alpha\theta$; iguale $\omega^2R=\alpha R$.`, [r`$a_c=\omega^2R$ e, do repouso, $\omega^2=2\alpha\theta$: $a_c=2\alpha\theta R$.`, r`$a_t=\alpha R$. Igualando: $2\alpha\theta R=\alpha R\Rightarrow\theta=0{,}5$ rad.`], r`$\theta=0{,}5$ rad`, {
        takeaway: r`Do repouso: $a_c/a_t=2\theta$, não depende de $\alpha$ nem de $R$.`,
      }),
      exm(r`$\theta(t)=2t^3-t$ (rad). Aceleração angular em $t=1$ s.`, r`Derive duas vezes.`, [r`$\omega=\frac{d\theta}{dt}=6t^2-1$.`, r`$\alpha=\frac{d\omega}{dt}=12t$; em $t=1$: $12$ rad/s².`], r`$12$ rad/s²`, {
        pitfalls: [r`Usar as equações de $\alpha$ constante: aqui $\alpha$ varia.`],
        takeaway: r`Com $\theta(t)$ dado, derive, como em cinemática linear.`,
      }),
      exm(r`CD acelera de $200$ a $500$ rpm em $2$ s. Quantas voltas nesse tempo?`, r`Rotação média $\times$ tempo (em minutos ou passando para voltas/s).`, [r`Média: $\frac{200+500}{2}=350$ rpm $=\frac{350}{60}$ voltas/s.`, r`Em $2$ s: $\frac{350}{60}\cdot2\approx11{,}7$ voltas.`], r`$\approx11{,}7$ voltas`, {
        takeaway: r`Dá para trabalhar em voltas direto, desde que tudo esteja em voltas.`,
      }),
      exm(r`Uma roda dá $40$ voltas freando uniformemente de $600$ rpm até parar. Tempo de frenagem?`, r`$\Delta\theta=\frac{\omega_0+0}2t$.`, [r`$600$ rpm $=10$ voltas/s.`, r`$40=\frac{10+0}{2}t=5t\Rightarrow t=8$ s.`], r`$8$ s`, {
        takeaway: r`Frenagem uniforme até parar: a rotação média é metade da inicial.`,
      }),
    ],
    [
      exm(r`$\alpha=-k\omega$. Ache $\omega(t)$ e o ângulo total até parar.`, r`$\frac{d\omega}{dt}=-k\omega$: separe variáveis.`, [r`$\frac{d\omega}{\omega}=-k\,dt\Rightarrow\omega=\omega_0e^{-kt}$.`, r`$\theta_{total}=\int_0^\infty\omega_0e^{-kt}dt=\frac{\omega_0}{k}$.`], r`$\omega=\omega_0e^{-kt}$ e $\theta_{total}=\omega_0/k$`, {
        takeaway: r`Freio proporcional à velocidade: decaimento exponencial, ângulo total finito.`,
      }),
      exm(r`Do repouso com $\alpha$ constante, mostre que o ângulo entre $\vec a$ e $\vec v$ satisfaz $\tan\phi=2\theta$.`, r`$\vec v$ é tangente; $\tan\phi=a_c/a_t$.`, [r`$\vec v$ é tangente, então $\phi$ é o ângulo entre $\vec a$ e a direção tangencial: $\tan\phi=\frac{a_c}{a_t}$.`, r`$a_c=\omega^2R=2\alpha\theta R$ e $a_t=\alpha R$.`, r`$\tan\phi=\frac{2\alpha\theta R}{\alpha R}=2\theta$.`], r`$\tan\phi=2\theta$`, {
        takeaway: r`No começo a aceleração é quase tangente; com o tempo, vira quase centrípeta.`,
      }),
      exm(r`Uma partícula percorre uma circunferência de $R=2$ m com $s(t)=t^2$ (m). Aceleração total em $t=2$ s.`, r`$v=ds/dt=2t$; $a_t=dv/dt=2$.`, [r`$v=2t$; em $t=2$: $v=4$ m/s. $a_t=2$ m/s².`, r`$a_c=\frac{v^2}R=\frac{16}{2}=8$ m/s².`, r`$a=\sqrt{4+64}\approx8{,}25$ m/s².`], r`$\approx8{,}25$ m/s²`, {
        takeaway: r`Com $s(t)$ ao longo da curva: derive para $v$ e $a_t$; $a_c$ vem de $v^2/R$.`,
      }),
      exm(r`Por que a aceleração de um ponto da roda de um carro freando não aponta para o centro?`, r`Além da centrípeta, há uma componente tangencial.`, [r`Girando, há $a_c$ para o centro.`, r`Freando, $\omega$ diminui: há $a_t$ contra o movimento.`, r`A soma aponta para dentro **e** para trás.`], r`Porque há também aceleração tangencial`, {
        takeaway: r`Aceleração só aponta para o centro quando $\omega$ é constante.`,
      }),
      exm(r`Disco do repouso, $\alpha=2$ rad/s², raio $0{,}5$ m. Quando a aceleração total de um ponto da borda vale $5$ m/s²?`, r`$a_t=1$ fixo; ache o $a_c$ que completa $5$.`, [r`$a_t=R\alpha=1$ m/s². Então $a_c=\sqrt{25-1}=\sqrt{24}\approx4{,}90$ m/s².`, r`$\omega^2\cdot0{,}5=4{,}90\Rightarrow\omega\approx3{,}13$ rad/s.`, r`$t=\frac{\omega}{\alpha}\approx1{,}57$ s.`], r`$t\approx1{,}57$ s`, {
        takeaway: r`Separe: o que é constante ($a_t$) e o que cresce ($a_c$).`,
      }),
    ],
  ],
  moreTopics: [],
};
