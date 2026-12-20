import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de funções de várias variáveis escritas para o Cálculo II da UERJ:
 * três variáveis, técnicas de limite e continuidade.
 */

export const funcoesDeTresVariaveis: Lesson = {
  slug: "funcoes-de-tres-variaveis",
  title: "Funções de Três Variáveis",
  summary:
    "Funções f(x, y, z): o que são, como achar e desenhar o domínio no espaço e como usar superfícies de nível para enxergar o que teria 4 dimensões.",
  goals: [
    "calcular valores e encontrar o domínio de uma função de três variáveis no espaço",
    "reconhecer geometricamente regiões do domínio (esferas, planos, cilindros e paraboloides)",
    "descrever e classificar superfícies de nível f(x, y, z) = k",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição e domínio no espaço",
      blocks: [
        {
          type: "text",
          text: r`No mundo real, muitas grandezas não dependem só da posição $(x,y)$ no chão: a temperatura numa sala, a pressão atmosférica ou a densidade dentro de um bloco sólido mudam quando você anda para frente ($x$), para o lado ($y$) e **para cima ($z$)**. Uma função de três variáveis pega um ponto $(x,y,z)$ de uma região do espaço $\mathbb R^3$ e devolve um único número real $w=f(x,y,z)$.`,
        },
        {
          type: "formula",
          title: "Função de três variáveis e domínio",
          text: r`$$w = f(x,y,z), \qquad (x,y,z)\in D\subseteq\mathbb R^3$$ Aqui, $(x,y,z)$ são as três coordenadas de entrada no espaço, $w$ é o valor de saída (um escalar) e $D$ é o **domínio**: o conjunto de todos os pontos do espaço onde a fórmula faz sentido.`,
        },
        {
          type: "intuition",
          title: "As mesmas restrições de sempre, agora em 3D",
          text: r`Você não precisa decorar nenhuma regra nova para achar o domínio. As proibições continuam exatamente as do Cálculo I: denominador $\ne 0$, dentro de raiz par $\ge 0$ e argumento de logaritmo $> 0$. A diferença é só geométrica: uma inequação em $x,y,z$ não recorta um intervalo na reta nem um disco no plano, e sim uma **região sólida no espaço**.`,
        },
        {
          type: "recipe",
          title: "Como achar e descrever o domínio em 3D",
          steps: [
            r`Liste todas as restrições da fórmula (denominadores, raízes de índice par, $\ln$, $\arcsen$, etc.).`,
            r`Escreva cada restrição como uma inequação envolvendo $x$, $y$ e $z$.`,
            r`Troque o sinal de desigualdade por $=$ para identificar a **superfície de fronteira** (esfera, plano, cilindro ou paraboloide) e decida qual lado entra — observando se a casca faz parte ($\ge, \le$) ou fica de fora ($>, <, \ne$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Domínio com raiz quadrada em 3D",
          open: true,
          statement: r`Ache e descreva geometricamente o domínio de $f(x,y,z)=\sqrt{1-x^2-y^2-z^2}$.`,
          understand: r`A única operação com restrição é a raiz quadrada: para $f(x,y,z)$ ser um número real, o radicando não pode ser negativo.`,
          steps: [
            r`**Escreva a condição da raiz:** $$1-x^2-y^2-z^2 \ge 0.$$`,
            r`**Reorganize para reconhecer a superfície:** somando $x^2+y^2+z^2$ dos dois lados, obtemos $$x^2+y^2+z^2 \le 1.$$`,
            r`**Interprete no espaço:** como $\sqrt{x^2+y^2+z^2}$ é a distância do ponto $(x,y,z)$ até a origem $(0,0,0)$, a desigualdade diz que essa distância é no máximo $1$. Como vale o sinal $\le$, a casca esférica $x^2+y^2+z^2=1$ também entra.`,
          ],
          answer: r`$\{(x,y,z)\in\mathbb R^3 \mid x^2+y^2+z^2\le 1\}$ (a bola fechada de centro na origem e raio $1$)`,
          takeaway: r`Sempre rearranje a inequação para deixar a equação padrão da quádrica evidente antes de tentar descrever a região em palavras.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Combinando duas restrições",
          open: true,
          statement: r`Determine o domínio de $g(x,y,z)=\dfrac{\ln(z-x^2-y^2)}{\sqrt{4-z}}$.`,
          understand: r`Temos duas exigências ao mesmo tempo: o logaritmo pede argumento estritamente positivo, e a raiz no denominador pede radicando positivo e diferente de zero.`,
          steps: [
            r`**Condição do logaritmo:** precisamos de $z-x^2-y^2>0$, isto é, $z>x^2+y^2$. Geometricamente, são os pontos **estritamente acima** do paraboloide circular $z=x^2+y^2$.`,
            r`**Condição do denominador com raiz:** a raiz exige $4-z\ge 0$, mas por estar dividindo não pode dar zero ($4-z\ne 0$). Juntando os dois, fica $4-z>0$, isto é, $z<4$ (abaixo do plano $z=4$).`,
            r`**Interseção das duas condições:** os pontos do domínio são aqueles presos entre o paraboloide embaixo e o plano $z=4$ em cima, sem incluir nenhuma das duas fronteiras.`,
          ],
          answer: r`$\{(x,y,z)\in\mathbb R^3 \mid x^2+y^2 < z < 4\}$`,
          pitfalls: [
            r`Escrever $4-z\ge 0$ por causa da raiz e esquecer que $z=4$ zera o denominador.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual região do espaço representa o domínio de $f(x,y,z)=\ln(9-x^2-y^2)$?`,
          options: [
            {
              label: r`A bola aberta $x^2+y^2+z^2<9$`,
              feedback: r`Repare que a variável $z$ nem aparece na fórmula! Quando uma variável não sofre restrição, ela pode valer qualquer número real, estendendo a região infinitamente ao longo do eixo $z$.`,
            },
            {
              label: r`O interior do cilindro $x^2+y^2<9$ (sem a casca, para qualquer $z\in\mathbb R$)`,
              correct: true,
              feedback: r`Isso mesmo! O logaritmo exige $9-x^2-y^2>0$, ou seja, $x^2+y^2<9$. No espaço $xyz$, $x^2+y^2=9$ é um cilindro circular em torno do eixo $z$, então ficamos com o interior aberto desse cilindro.`,
            },
            {
              label: r`O exterior do cilindro $x^2+y^2>9$`,
              feedback: r`Atenção ao sinal: $9-x^2-y^2>0$ significa $9>x^2+y^2$, ou seja, $x^2+y^2<9$ (lado de dentro do cilindro).`,
            },
          ],
        },
      ],
    },
    {
      id: "niveis",
      title: "Superfícies de nível",
      blocks: [
        {
          type: "text",
          text: r`Para $y=f(x)$, o gráfico mora no plano 2D. Para $z=f(x,y)$, o gráfico é uma superfície no espaço 3D. E para $w=f(x,y,z)$? O gráfico teria **quatro dimensões** $(x,y,z,w)$, algo impossível de desenhar. A saída é fazer exatamente o que fazemos com mapas topográficos: fixar o valor da saída $f(x,y,z)=k$ e olhar quais pontos do espaço produzem aquele valor.`,
        },
        {
          type: "formula",
          title: "Equação da superfície de nível",
          text: r`$$f(x,y,z) = k$$ onde $k$ é uma constante real na imagem da função. Para cada $k$, os pontos $(x,y,z)$ que satisfazem essa equação formam uma **superfície de nível** no espaço $\mathbb R^3$.`,
        },
        {
          type: "intuition",
          title: "Pense na temperatura da sala",
          text: r`Se $T(x,y,z)$ é a temperatura em cada ponto do seu quarto, imagine juntar todos os pontos em que o termômetro marca exatamente $20$ graus. Eles formam uma casca no ar: essa é a **superfície de nível $T=20$** (uma superfície isotérmica). Se você trocar $k=20$ por $k=22$, aparece outra casca diferente — tudo sem precisar de uma quarta dimensão.`,
        },
        {
          type: "list",
          items: [
            r`$f(x,y,z)=x^2+y^2+z^2$: para $k>0$, $x^2+y^2+z^2=k$ são **esferas concêntricas** de raio $\sqrt k$ (para $k=0$ dá só a origem; para $k<0$ é vazio).`,
            r`$f(x,y,z)=x+2y+3z$: $x+2y+3z=k$ são **planos paralelos**, todos com o mesmo vetor normal $(1,2,3)$.`,
            r`$f(x,y,z)=x^2+y^2-z$: isolando $z$, temos $z=x^2+y^2-k$, que são **paraboloides circulares** com a boca para cima, deslocados na vertical.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Como a superfície muda com o sinal de k",
          open: true,
          statement: r`Descreva as superfícies de nível de $f(x,y,z)=x^2+y^2-z^2$ para $k>0$, $k=0$ e $k<0$.`,
          understand: r`Igualando a função a $k$, temos $x^2+y^2-z^2=k$. Dependendo do sinal de $k$, a quádrica muda de formato — vale analisar cada caso separadamente.`,
          steps: [
            r`**Caso $k=0$:** a equação vira $x^2+y^2-z^2=0$, ou seja, $z^2=x^2+y^2$. Cada corte horizontal $z=c$ é uma circunferência de raio $|c|$: trata-se de um **cone duplo** com vértice na origem.`,
            r`**Caso $k>0$:** em $x^2+y^2-z^2=k$, mesmo quando $z=0$ existe solução ($x^2+y^2=k$, um círculo de raio $\sqrt k$). A superfície é inteiriça e vai se abrindo para cima e para baixo: é um **hiperboloide de uma folha** em torno do eixo $z$.`,
            r`**Caso $k<0$:** escrevendo $c=-k>0$, a equação fica $z^2-x^2-y^2=c$, ou $z^2=c+x^2+y^2\ge c>0$. Nenhum ponto tem $z=0$ (pois $z^2\ge c$ obriga $|z|\ge\sqrt c$): a superfície se parte em duas metades separadas, formando um **hiperboloide de duas folhas**.`,
          ],
          answer: r`$k=0$: cone duplo; $k>0$: hiperboloide de uma folha; $k<0$: hiperboloide de duas folhas`,
          takeaway: r`Na dúvida entre hiperboloide de uma ou duas folhas, faça $z=0$: se restar uma circunferência real, é de uma folha; se der soma de quadrados igual a negativo, a superfície não toca o plano $xy$ e é de duas folhas.`,
        },
        {
          type: "compare",
          title: "Não confunda gráfico com superfície de nível",
          left: {
            label: "Gráfico de z = g(x,y)",
            tone: "neutral",
            items: [
              r`Usa o eixo $z$ para guardar o valor da função ($z$ é a saída).`,
              r`Toda reta vertical fura o gráfico no máximo uma vez.`,
              r`Mostra a função inteira de duas variáveis num único desenho 3D.`,
            ],
          },
          right: {
            label: "Superfície de nível f(x,y,z) = k",
            tone: "neutral",
            items: [
              r`Mora inteiro no **domínio** $\mathbb R^3$ ($x,y,z$ são todas entradas).`,
              r`Pode se fechar (como uma esfera), furando retas verticais duas vezes.`,
              r`Mostra só uma "fatia" de valor constante $k$ de uma função de três variáveis.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`A superfície de nível mora no domínio (no espaço $xyz$), não num "gráfico". Além disso, duas superfícies de nível para valores distintos $k_1\ne k_2$ **nunca se cruzam**, porque um mesmo ponto $(x,y,z)$ não pode produzir dois valores diferentes de $f$ ao mesmo tempo.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a superfície de nível $k=1$ da função $f(x,y,z)=z-x^2-y^2$?`,
          options: [
            {
              label: r`Uma esfera centrada em $(0,0,1)$`,
              feedback: r`Faltou um $z^2$ para ser esfera! Aqui o $z$ aparece no primeiro grau, enquanto $x$ e $y$ estão ao quadrado.`,
            },
            {
              label: r`Um paraboloide circular $z=x^2+y^2+1$ com vértice em $(0,0,1)$`,
              correct: true,
              feedback: r`Perfeito! Fazendo $z-x^2-y^2=1$ e isolando $z$, chegamos em $z=x^2+y^2+1$, um paraboloide com a boca para cima e vértice em $(0,0,1)$.`,
            },
            {
              label: r`Um plano paralelo ao plano $xy$`,
              feedback: r`Um plano paralelo ao plano $xy$ tem equação $z=c$, sem termos em $x^2$ e $y^2$. Como há $x^2+y^2$, a superfície é curva (um paraboloide).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $f(1,2,3)$ para $f(x,y,z)=xy+z^2$.`,
        hint: r`Substitua.`,
        steps: [r`$1\cdot2+9=11$.`],
        answer: r`$11$`,
      },
      {
        statement: r`Ache o domínio de $f(x,y,z)=\ln(x+y+z)$.`,
        hint: r`Logaritmo pede argumento positivo.`,
        steps: [r`$x+y+z>0$: o semiespaço acima do plano $x+y+z=0$, sem o plano.`],
        answer: r`$\{(x,y,z)\mid x+y+z>0\}$`,
      },
      {
        statement: r`Descreva a superfície de nível $k=4$ de $f(x,y,z)=x^2+y^2+z^2$.`,
        hint: r`$x^2+y^2+z^2=4$.`,
        steps: [r`É a esfera de centro na origem e raio $2$.`],
        answer: r`Esfera de raio $2$ centrada na origem`,
      },
    ],
    [
      {
        statement: r`Ache o domínio de $f(x,y,z)=\dfrac{1}{x^2+y^2+z^2}$ e descreva as superfícies de nível.`,
        hint: r`O denominador só zera na origem.`,
        steps: [
          r`Domínio: todo o espaço menos a origem.`,
          r`$\dfrac1{x^2+y^2+z^2}=k$ só tem solução para $k>0$: $x^2+y^2+z^2=\dfrac1k$, esferas de raio $\dfrac1{\sqrt k}$.`,
        ],
        answer: r`$\mathbb R^3-\{(0,0,0)\}$; esferas de raio $1/\sqrt k$ ($k>0$)`,
      },
      {
        statement: r`Descreva as superfícies de nível de $f(x,y,z)=x+y+z$.`,
        hint: r`$x+y+z=k$ é a equação de que tipo de superfície?`,
        steps: [r`São planos, todos com o vetor normal $(1,1,1)$: planos paralelos.`],
        answer: r`Planos paralelos $x+y+z=k$`,
      },
      {
        statement: r`Ache o domínio de $f(x,y,z)=\sqrt{z-x^2-y^2}$.`,
        hint: r`$z-x^2-y^2\ge0$.`,
        steps: [r`$z\ge x^2+y^2$: os pontos sobre o paraboloide $z=x^2+y^2$ e acima dele.`],
        answer: r`$\{(x,y,z)\mid z\ge x^2+y^2\}$`,
      },
    ],
    [
      {
        statement: r`A temperatura numa região é $T(x,y,z)=\dfrac{100}{1+x^2+y^2+z^2}$. Em que pontos ela vale $50$?`,
        hint: r`Resolva $T=50$.`,
        steps: [r`$1+x^2+y^2+z^2=2$, ou seja, $x^2+y^2+z^2=1$.`],
        answer: r`Na esfera de centro na origem e raio $1$`,
      },
      {
        statement: r`Descreva as superfícies de nível de $f(x,y,z)=x^2+y^2-z$.`,
        hint: r`Isole o $z$.`,
        steps: [r`$z=x^2+y^2-k$: paraboloides com a boca para cima e vértice em $(0,0,-k)$.`],
        answer: r`Paraboloides $z=x^2+y^2-k$, deslocados na vertical`,
      },
      {
        statement: r`Ache o domínio de $f(x,y,z)=\ln(1-x^2-y^2)+\sqrt z$.`,
        hint: r`As duas condições valem juntas.`,
        steps: [
          r`$\ln$: $x^2+y^2<1$, o interior do cilindro de raio $1$ em torno do eixo $z$.`,
          r`$\sqrt z$: $z\ge0$.`,
        ],
        answer: r`A parte do cilindro aberto $x^2+y^2<1$ com $z\ge0$`,
      },
    ],
    [
      {
        statement: r`Descreva as superfícies de nível de $f(x,y,z)=x^2+y^2-z^2$ para $k>0$, $k=0$ e $k<0$.`,
        hint: r`São quádricas. Compare com o cone $z^2=x^2+y^2$.`,
        steps: [
          r`$k=0$: $z^2=x^2+y^2$, um cone duplo.`,
          r`$k>0$: $x^2+y^2-z^2=k$, hiperboloide de **uma** folha (por fora do cone).`,
          r`$k<0$: $z^2-x^2-y^2=-k>0$, hiperboloide de **duas** folhas (por dentro do cone).`,
        ],
        answer: r`Hiperboloide de uma folha, cone e hiperboloide de duas folhas`,
      },
      {
        statement: r`Os pontos $(1,1,1)$ e $(0,0,\sqrt3)$ estão na mesma superfície de nível de $f(x,y,z)=x^2+y^2+z^2$? E de $g(x,y,z)=x+y+z$?`,
        hint: r`Calcule a função nos dois pontos.`,
        steps: [
          r`$f(1,1,1)=3$ e $f(0,0,\sqrt3)=3$: mesma esfera.`,
          r`$g(1,1,1)=3$ e $g(0,0,\sqrt3)=\sqrt3$: planos diferentes.`,
        ],
        answer: r`Sim para $f$, não para $g$`,
      },
      {
        statement: r`Mostre que as superfícies de nível de uma função nunca se cruzam.`,
        hint: r`O que aconteceria num ponto comum a $f=k_1$ e $f=k_2$?`,
        steps: [
          r`Num ponto comum, $f$ valeria $k_1$ e $k_2$ ao mesmo tempo.`,
          r`Como $f$ é função (um valor por ponto), $k_1=k_2$: é a mesma superfície.`,
        ],
        answer: r`Níveis diferentes não têm ponto em comum`,
      },
    ],
  ],
  moreTopics: ["Funções de várias variáveis", "Superfícies de nível", "Quádricas"],
};

export const limitesTecnicasDeResolucao: Lesson = {
  slug: "limites-tecnicas-de-resolucao",
  title: "Limites: Técnicas de Resolução",
  summary:
    "Por que limites em duas variáveis são mais sutis que no Cálculo I, as 4 técnicas para provar que o limite existe e o método dos dois caminhos para provar que não existe.",
  goals: [
    "entender a diferença entre limite em uma e em duas variáveis",
    "calcular limites por substituição, simplificação, variável escondida, polares e confronto",
    "provar que um limite não existe encontrando dois caminhos incompatíveis",
  ],
  sections: [
    {
      id: "por-que-muda",
      title: "Por que limites em duas variáveis são diferentes?",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo I, para se aproximar de um número $x=a$ na reta, só existiam **duas direções**: pela esquerda ($x\to a^-$) e pela direita ($x\to a^+$). Em duas variáveis, o ponto $(a,b)$ está no meio de um plano inteiro: você pode chegar perto dele por retas em infinitos ângulos, por parábolas, por espirais ou em zigue-zague.`,
        },
        {
          type: "formula",
          title: "O que significa existir o limite no plano",
          text: r`$$\lim_{(x,y)\to(a,b)} f(x,y) = L$$ significa que $f(x,y)$ se aproxima do **mesmo número $L$** ao longo de **todos os caminhos possíveis** que levam até $(a,b)$ (sem depender do valor no próprio ponto $(a,b)$).`,
        },
        {
          type: "intuition",
          title: "A regra de ouro que separa as duas metades desta aula",
          text: r`Como existem infinitos caminhos até $(a,b)$, testar algumas curvas nunca garante que o limite existe — sempre pode sobrar uma curva que você não testou. Por isso você precisa de **ferramentas opostas**: para provar que o limite **existe**, usamos argumentos que valem para toda a vizinhança de uma vez (substituição, álgebra, confronto ou polares); para provar que **não existe**, basta flagrar **dois** caminhos dando valores diferentes.`,
        },
      ],
    },
    {
      id: "calcular",
      title: "Quando o limite existe: 4 técnicas principais",
      blocks: [
        {
          type: "recipe",
          title: "Como escolher a técnica certa na hora da prova",
          steps: [
            r`**Tente substituir primeiro:** se o denominador não zera e não há indeterminação, o limite é simplesmente o valor da função no ponto.`,
            r`**Deu $0/0$? Olhe a álgebra:** veja se dá para fatorar/racionalizar ou se tudo depende de um bloco só, como $u=x^2+y^2$ ou $u=xy$.`,
            r`**Apareceu $x^2+y^2$ no denominador com produto em cima?** Tente o **teorema do confronto** (isolando $\dfrac{x^2}{x^2+y^2}\le 1$ ou $\dfrac{y^2}{x^2+y^2}\le 1$) ou passe para **coordenadas polares**.`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Substituição direta:** polinômios, exponenciais, senos e quocientes com denominador $\ne 0$ são contínuos no ponto, então basta trocar $(x,y)$ por $(a,b)$.`,
            r`**Simplificação ou variável escondida:** fatore, multiplique pelo conjugado ou troque $u=x^2+y^2$ (ou $u=xy$) para transformar tudo num limite de uma variável só.`,
            r`**Coordenadas polares:** com $x=r\cos\theta$ e $y=r\sen\theta$, $(x,y)\to(0,0)$ vira $r\to 0^+$. Se $|f(r\cos\theta,r\sen\theta)|\le g(r)$ com $g(r)\to 0$ **independentemente de $\theta$**, o limite é $0$.`,
            r`**Teorema do confronto:** se $0\le |f(x,y)-L|\le g(x,y)$ perto de $(a,b)$ e $g(x,y)\to 0$, então $f(x,y)\to L$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Variável escondida + conjugado",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{\sqrt{x^2+y^2+1}-1}{x^2+y^2}$.`,
          understand: r`Substituir $(0,0)$ dá $\frac{0}{0}$. Mas repare que $x$ e $y$ só aparecem juntos na combinação $x^2+y^2$. Chamando $u=x^2+y^2$, o problema vira um limite comum de Cálculo I.`,
          steps: [
            r`**Faça a troca $u=x^2+y^2$:** quando $(x,y)\to(0,0)$ com $(x,y)\ne(0,0)$, temos $u>0$ e $u\to 0^+$. O limite vira $$\lim_{u\to 0^+}\frac{\sqrt{u+1}-1}{u}.$$`,
            r`**Multiplique pelo conjugado** do numerador para eliminar a raiz: $$\frac{\sqrt{u+1}-1}{u}\cdot\frac{\sqrt{u+1}+1}{\sqrt{u+1}+1} = \frac{(u+1)-1}{u(\sqrt{u+1}+1)} = \frac{u}{u(\sqrt{u+1}+1)}.$$`,
            r`**Cancele $u$ (pois $u\ne 0$) e passe ao limite:** $$\lim_{u\to 0^+}\frac{1}{\sqrt{u+1}+1} = \frac{1}{\sqrt{0+1}+1} = \frac{1}{2}.$$`,
          ],
          answer: r`$\dfrac{1}{2}$`,
          takeaway: r`Antes de ir direto para polares, veja se a expressão inteira depende de um único bloco $u=x^2+y^2$ ou $u=xy$. Isso resolve rápido exercícios com $\sen$, $e^{(\cdot)}$ e raízes.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Coordenadas polares",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^3}{x^2+y^2}$.`,
          understand: r`Temos grau $3$ no numerador contra grau $2$ no denominador ($x^2+y^2$), o que sugere que o numerador ganha e o limite vale $0$. Vamos confirmar com coordenadas polares $x=r\cos\theta$, $y=r\sen\theta$, onde $x^2+y^2=r^2$.`,
          steps: [
            r`**Passe para polares** (para $r>0$): $$\frac{x^3}{x^2+y^2} = \frac{(r\cos\theta)^3}{r^2} = \frac{r^3\cos^3\theta}{r^2} = r\cos^3\theta.$$`,
            r`**Limpe a dependência em $\theta$:** como $|\cos\theta|\le 1$ para todo $\theta$, vale $|\cos^3\theta|\le 1$. Portanto, $$0 \le \left|r\cos^3\theta\right| = r|\cos^3\theta| \le r.$$`,
            r`**Conclua pelo confronto:** quando $r\to 0^+$, o limitante superior $r$ vai a $0$ **sem depender de $\theta$**. Logo a função tende a $0$ em todas as direções juntas.`,
          ],
          answer: r`$0$`,
          pitfalls: [
            r`Achar que basta sobrar um $r$ multiplicando. O que acompanha o $r$ **precisa ser limitado**! Se sobrasse $r\tg\theta$, por exemplo, quando $\theta\to\frac{\pi}{2}$ a tangente explode e o limite poderia não existir.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Teorema do confronto direto (sem polares)",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$.`,
          understand: r`Em vez de trocar para polares, também dá para usar o atalho mais famoso do confronto em $\mathbb R^2$: como $y^2\ge 0$, vale sempre $x^2\le x^2+y^2$, então $\dfrac{x^2}{x^2+y^2}\le 1$.`,
          steps: [
            r`**Separe o fator limitado em módulo:** para $(x,y)\ne(0,0)$, $$\left|\frac{x^2y}{x^2+y^2}\right| = \frac{x^2}{x^2+y^2}\cdot |y|.$$`,
            r`**Troque a fração por $1$:** como $0 \le \dfrac{x^2}{x^2+y^2} \le 1$, multiplicando por $|y|\ge 0$ obtemos $$0 \le \left|\frac{x^2y}{x^2+y^2}\right| \le |y|.$$`,
            r`**Feche o sanduíche:** quando $(x,y)\to(0,0)$, temos $|y|\to 0$. Preso entre $0$ e $|y|$, o módulo vai a $0$, e portanto a função tende a $0$.`,
          ],
          answer: r`$0$`,
          takeaway: r`Guarde as três cotas clássicas para usar no confronto: $\dfrac{x^2}{x^2+y^2}\le 1$, $\dfrac{y^2}{x^2+y^2}\le 1$ e $\dfrac{|xy|}{x^2+y^2}\le \dfrac{1}{2}$.`,
        },
        {
          type: "checkpoint",
          question: r`Passando $\dfrac{x^2y}{x^4+y^2}$ para polares, obtemos $\dfrac{r\cos^2\theta\sen\theta}{r^2\cos^4\theta+\sen^2\theta}$. Por que **não** podemos garantir que o limite é $0$ só olhando o $r$ do numerador?`,
          options: [
            {
              label: r`Porque quando $\sen\theta$ está perto de $0$, o denominador também vai para perto de $0$ junto com $r$`,
              correct: true,
              feedback: r`Exato! A fração $\dfrac{\cos^2\theta\sen\theta}{r^2\cos^4\theta+\sen^2\theta}$ não fica limitada por uma constante quando $\theta$ se aproxima de $0$ e $r\to 0$ ao mesmo tempo (na verdade, esse limite nem existe!).`,
            },
            {
              label: r`Porque coordenadas polares só funcionam quando o numerador é $1$`,
              feedback: r`Polares funcionam para qualquer função, desde que você consiga limitar a expressão inteira por uma função só de $r$ que vá a $0$.`,
            },
            {
              label: r`Porque $r$ pode assumir valores negativos`,
              feedback: r`Na transformação polar em torno da origem, tomamos sempre $r>0$. O problema real aqui é o denominador poder se anular na direção $\sen\theta=0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "nao-existe",
      title: "Quando o limite não existe",
      blocks: [
        {
          type: "text",
          text: r`Se o limite de $f$ em $(a,b)$ existe e vale $L$, então ao caminhar até $(a,b)$ por **qualquer** curva você obrigatoriamente encontra o mesmo valor $L$. Portanto, para provar que o limite **não existe**, basta exibir **dois caminhos** que chegam a $(a,b)$ e dão resultados diferentes (ou um único caminho onde a função explode para $\pm\infty$).`,
        },
        {
          type: "recipe",
          title: "Ordem prática de caminhos para testar na origem",
          steps: [
            r`**Os eixos coordenados:** teste primeiro $y=0$ (fazendo $x\to 0$) e $x=0$ (fazendo $y\to 0$). Se der valores diferentes, acabou.`,
            r`**Retas inclinadas $y=mx$:** substitua $y=mx$ e simplifique. Se o resultado final depender de $m$, cada reta leva a um número diferente → não existe!`,
            r`**Parábolas $y=kx^2$ ou $x=ky^2$:** se todas as retas deram o mesmo número (quase sempre $0$), olhe para as potências do denominador (como $x^4+y^2$) e escolha uma curva que iguale o grau dos dois termos.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Separando pelas retas y = mx",
          open: true,
          statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$ não existe.`,
          understand: r`Pelos eixos ($x=0$ ou $y=0$), o numerador zera e a função vale $0$. Vamos testar uma reta geral $y=mx$ passando pela origem para ver se o resultado muda com a inclinação $m$.`,
          steps: [
            r`**Substitua $y=mx$** na expressão (com $x\ne 0$): $$\frac{x(mx)}{x^2+(mx)^2} = \frac{mx^2}{x^2(1+m^2)}.$$`,
            r`**Simplifique $x^2$:** como no limite $x\to 0$ temos $x\ne 0$, podemos cancelar $x^2$: $$\frac{mx^2}{x^2(1+m^2)} = \frac{m}{1+m^2}.$$`,
            r`**Escolha dois valores de $m$:** pela reta $y=0$ ($m=0$), o limite dá $0$. Pela reta $y=x$ ($m=1$), o limite dá $\dfrac{1}{1+1^2}=\dfrac{1}{2}$. Como $0\ne\dfrac{1}{2}$, o limite não existe.`,
          ],
          answer: r`Não existe`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Todas as retas dão 0, mas a parábola desmente",
          open: true,
          statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^4+y^2}$ não existe.`,
          understand: r`Repare no denominador: $x^4$ e $y^2$ têm graus diferentes ($4$ e $2$). Quando isso acontece, todas as retas costumam dar o mesmo valor, mas uma curva que iguale $x^4$ e $y^2$ (ou seja, $y=x^2$) revela a armadilha.`,
          steps: [
            r`**Teste todas as retas pela origem:** pelo eixo $y$ ($x=0$, $y\ne 0$), a função vale $\frac{0}{y^2}=0$. Por qualquer reta $y=mx$ ($x\ne 0$): $$\frac{x^2(mx)}{x^4+(mx)^2} = \frac{mx^3}{x^2(x^2+m^2)} = \frac{mx}{x^2+m^2} \xrightarrow{x\to 0} 0$$ (tanto para $m=0$ quanto para $m\ne 0$). Logo, **toda** reta pela origem dá $0$.`,
            r`**Teste a parábola $y=x^2$:** escolhendo $y=x^2$ ($x\ne 0$), os dois termos do denominador ficam iguais a $x^4$: $$\frac{x^2(x^2)}{x^4+(x^2)^2} = \frac{x^4}{2x^4} = \frac{1}{2}.$$`,
            r`**Compare os dois caminhos:** pela reta $y=0$ o limite é $0$; pela parábola $y=x^2$ o limite é $\dfrac{1}{2}$. Como são diferentes, o limite não existe.`,
          ],
          answer: r`Não existe`,
          takeaway: r`Olhe para os expoentes do denominador para adivinhar o caminho: $x^4+y^2$ pede $y=x^2$; já $x^2+y^4$ pede $x=y^2$.`,
        },
        {
          type: "compare",
          title: "O que prova existência vs. O que prova que não existe",
          left: {
            label: "Prova que o limite EXISTE",
            tone: "good",
            items: [
              r`Substituição direta quando a função é contínua no ponto.`,
              r`Fatoração, conjugado ou troca de variável ($u=x^2+y^2$).`,
              r`Desigualdade (confronto) ou polares com cota livre de $\theta$.`,
            ],
          },
          right: {
            label: "Prova que NÃO EXISTE",
            tone: "bad",
            items: [
              r`Dois caminhos até $(a,b)$ dando limites diferentes.`,
              r`Um caminho onde a função explode para $\pm\infty$.`,
              r`**Nunca** use retas $y=mx$ para dizer que um limite *existe*!`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Dar o mesmo valor por todas as retas **não prova** que o limite existe: $\dfrac{x^2y}{x^4+y^2}$ dá $0$ por toda reta e $\frac{1}{2}$ pela parábola $y=x^2$. Caminhos só servem para mostrar que **não existe**; para provar que existe, use polares ou confronto.`,
        },
        {
          type: "checkpoint",
          question: r`Um estudante calculou $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^4}$ pelo eixo $y$ ($x=0$) e por todas as retas $y=mx$, obtendo $0$ em todos os casos, e concluiu que o limite é $0$. Essa conclusão está correta?`,
          options: [
            {
              label: r`Sim, porque testou infinitas retas em todas as direções`,
              feedback: r`Armadilha clássica! Testar todas as retas não cobre caminhos curvos como parábolas. Experimente $x=y^2$ nessa expressão: dá $\dfrac{y^4}{2y^4}=\dfrac{1}{2}\ne 0$.`,
            },
            {
              label: r`Não: todas as retas dão $0$, mas pela parábola $x=y^2$ dá $\dfrac{1}{2}$, então o limite não existe`,
              correct: true,
              feedback: r`Perfeito! Sempre que o denominador misturar graus diferentes (como $x^2+y^4$), desconfie das retas e teste a curva que iguala os graus ($x=y^2$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(1,2)}(x^2+xy)$.`,
        hint: r`Polinômio: substitua.`,
        steps: [r`$1+2=3$.`],
        answer: r`$3$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(2,2)}\frac{x^2-y^2}{x-y}$.`,
        hint: r`Fatore $x^2-y^2$.`,
        steps: [r`$\dfrac{(x-y)(x+y)}{x-y}=x+y\to4$.`],
        answer: r`$4$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{\sen(x^2+y^2)}{x^2+y^2}$.`,
        hint: r`Troque $u=x^2+y^2\to0$.`,
        steps: [r`$\displaystyle\lim_{u\to0}\frac{\sen u}{u}=1$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{\sqrt{x^2+y^2+1}-1}{x^2+y^2}$.`,
        hint: r`Com $u=x^2+y^2$, multiplique pelo conjugado.`,
        steps: [
          r`$\dfrac{\sqrt{u+1}-1}{u}=\dfrac{u}{u(\sqrt{u+1}+1)}=\dfrac1{\sqrt{u+1}+1}$.`,
          r`Quando $u\to0$, tende a $\dfrac12$.`,
        ],
        answer: r`$\dfrac12$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$.`,
        hint: r`$\dfrac{x^2}{x^2+y^2}\le1$.`,
        steps: [
          r`$\left|\dfrac{x^2y}{x^2+y^2}\right|=\dfrac{x^2}{x^2+y^2}\,|y|\le|y|$.`,
          r`$|y|\to0$, e pelo confronto o limite é $0$.`,
        ],
        answer: r`$0$`,
      },
      {
        statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$ não existe.`,
        hint: r`Use os dois eixos.`,
        steps: [r`Pelo eixo $x$ ($y=0$): $1$. Pelo eixo $y$ ($x=0$): $-1$.`],
        answer: r`Não existe`,
      },
    ],
    [
      {
        statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^4+y^2}$ não existe.`,
        hint: r`As retas dão todas $0$. Tente uma parábola.`,
        steps: [
          r`Por $y=mx$: $\dfrac{mx^3}{x^4+m^2x^2}=\dfrac{mx}{x^2+m^2}\to0$.`,
          r`Por $y=x^2$: $\dfrac{x^4}{2x^4}=\dfrac12$.`,
        ],
        answer: r`Não existe ($0$ pelas retas, $\frac12$ pela parábola)`,
        pitfalls: [r`Parar nas retas e concluir que o limite é $0$.`],
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y^2}{x^2+y^2}$.`,
        hint: r`Polares.`,
        steps: [
          r`$\dfrac{r^4\cos^2\theta\sin^2\theta}{r^2}=r^2\cos^2\theta\sin^2\theta$.`,
          r`$0\le r^2\cos^2\theta\sin^2\theta\le r^2\to0$.`,
        ],
        answer: r`$0$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{3x^2y}{x^2+y^2}+\cos(xy)$.`,
        hint: r`Separe em duas partes.`,
        steps: [
          r`A primeira parcela tende a $0$ (mesmo argumento do confronto: fica $\le3|y|$).`,
          r`$\cos(xy)\to\cos0=1$.`,
        ],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^4}$ não existe.`,
        hint: r`Experimente $x=y^2$.`,
        steps: [
          r`Por $x=0$: $0$.`,
          r`Por $x=y^2$: $\dfrac{y^4}{2y^4}=\dfrac12$.`,
        ],
        answer: r`Não existe`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{e^{-1/(x^2+y^2)}}{x^2+y^2}$.`,
        hint: r`Com $t=\dfrac1{x^2+y^2}\to+\infty$, a expressão vira $t\,e^{-t}$.`,
        steps: [
          r`$\dfrac{e^{-t}}{1/t}=\dfrac{t}{e^t}$.`,
          r`A exponencial cresce mais rápido: $\dfrac{t}{e^t}\to0$ (L'Hospital: $\frac1{e^t}\to0$).`,
        ],
        answer: r`$0$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^3+y^3}{x^2+y^2}$.`,
        hint: r`Polares, e cuidado para o limite não depender de $\theta$.`,
        steps: [
          r`$\dfrac{r^3(\cos^3\theta+\sin^3\theta)}{r^2}=r(\cos^3\theta+\sin^3\theta)$.`,
          r`$|\cos^3\theta+\sin^3\theta|\le2$, então a expressão fica entre $-2r$ e $2r$, que tendem a $0$.`,
        ],
        answer: r`$0$`,
      },
    ],
  ],
  moreTopics: ["Limite de várias variáveis", "Coordenadas polares"],
};

export const continuidadeDeVariasVariaveis: Lesson = {
  slug: "continuidade-de-funcoes-de-varias-variaveis",
  title: "Continuidade de Funções de Várias Variáveis",
  summary:
    "O que significa uma superfície ser contínua sem buracos ou degraus, onde as fórmulas usuais já são contínuas e como decidir nos pontos em que a regra muda.",
  goals: [
    "identificar onde uma função dada por uma única fórmula é contínua",
    "decidir a continuidade de funções definidas por partes usando limites",
    "determinar quando é possível escolher um valor para tornar uma função contínua",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição e onde a continuidade é automática",
      blocks: [
        {
          type: "text",
          text: r`Geometricamente, uma função de duas variáveis $f(x,y)$ é contínua num ponto $(a,b)$ quando a superfície do seu gráfico não tem "furos", "saltos" nem "rasgos" ali em cima: ao andar pela vizinhança de $(a,b)$, a altura $f(x,y)$ vai se aproximando exatamente da altura marcada no ponto $(a,b)$.`,
        },
        {
          type: "formula",
          title: "Contínua em um ponto",
          text: r`$f$ é contínua em $(a,b)$ quando $$\lim_{(x,y)\to(a,b)}f(x,y)=f(a,b).$$ Isso cobra três coisas ao mesmo tempo: **(1)** $f(a,b)$ existe, **(2)** o limite quando $(x,y)\to(a,b)$ existe, e **(3)** os dois valores são iguais.`,
        },
        {
          type: "intuition",
          title: "A promessa e a entrega",
          text: r`Pense assim: o limite em $(a,b)$ é o valor que os pontos vizinhos "prometem" que a função vai atingir ao chegar em $(a,b)$, enquanto $f(a,b)$ é o valor que a fórmula realmente entrega lá dentro. A função é contínua quando **a entrega bate com a promessa**.`,
        },
        {
          type: "text",
          text: r`A boa notícia é que você não precisa calcular limites para toda função: as famílias conhecidas do Cálculo I continuam contínuas quando combinadas em várias variáveis.`,
        },
        {
          type: "list",
          items: [
            r`**Polinômios** em $x$ e $y$ (como $x^2y+3y-7$) são contínuos em todo o plano $\mathbb R^2$.`,
            r`**Somas, produtos e composições** de funções contínuas são contínuos onde estão definidos.`,
            r`**Quocientes** de contínuas são contínuos em todo ponto onde o **denominador não zera**.`,
            r`Por isso, $e^{xy}$, $\sen(x+y^2)$, $\ln(x^2+y^2)$ e $\sqrt{1-x^2-y^2}$ são contínuas em **todo o seu domínio**.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Continuidade de uma fórmula única",
          open: true,
          statement: r`Determine o conjunto de pontos onde $f(x,y)=\dfrac{\ln(x^2+y^2)}{y-x^2}$ é contínua.`,
          understand: r`Como $f$ é formada apenas por funções elementares combinadas por quociente e composição, ela é contínua exatamente nos pontos em que está bem definida (ou seja, no seu domínio).`,
          steps: [
            r`**Olhe para o numerador:** $\ln(x^2+y^2)$ exige $x^2+y^2>0$, o que exclui a origem $(0,0)$.`,
            r`**Olhe para o denominador:** para não dividir por zero, precisamos de $y-x^2\ne 0$, ou seja, $y\ne x^2$ (todos os pontos fora da parábola $y=x^2$).`,
            r`**Junte as duas condições:** note que a origem $(0,0)$ já pertence à parábola $y=x^2$ (pois $0=0^2$). Então, excluir a parábola inteira já exclui $(0,0)$ automaticamente.`,
          ],
          answer: r`$\{(x,y)\in\mathbb R^2 \mid y\ne x^2\}$`,
          takeaway: r`Para funções dadas por uma única fórmula elementar (sem chaves), descobrir onde $f$ é contínua é exatamente o mesmo que achar o domínio de $f$.`,
        },
        {
          type: "checkpoint",
          question: r`Onde a função $f(x,y)=\dfrac{e^{xy}}{x^2+y^2+1}$ é contínua?`,
          options: [
            {
              label: r`Em $\mathbb R^2 - \{(0,0)\}$`,
              feedback: r`Cuidado: em $(0,0)$, o denominador vale $0^2+0^2+1=1\ne 0$, então não há divisão por zero na origem!`,
            },
            {
              label: r`Em todo o plano $\mathbb R^2$`,
              correct: true,
              feedback: r`Isso! Tanto $e^{xy}$ quanto $x^2+y^2+1$ são contínuas em todo $\mathbb R^2$, e o denominador é sempre $\ge 1$ (nunca zera).`,
            },
            {
              label: r`Apenas onde $x^2+y^2>1$`,
              feedback: r`O denominador é uma soma de quadrados mais $1$, então ele nunca é negativo nem zero para nenhum $(x,y)$ real.`,
            },
          ],
        },
      ],
    },
    {
      id: "por-partes",
      title: "Funções definidas por partes",
      blocks: [
        {
          type: "text",
          text: r`Quando a função vem escrita com chaves (uma regra para $(x,y)\ne(0,0)$ e um valor separado em $(0,0)$), o ponto delicado é exatamente onde a fórmula muda. Fora dele, a regra única já garante continuidade; no ponto de troca, é preciso calcular o limite e comparar com o valor dado.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 3 passos para funções por partes",
          steps: [
            r`**Fora do ponto de troca:** justifique que a fórmula vale lá como composição/quociente de funções contínuas com denominador $\ne 0$, garantindo continuidade no resto do plano.`,
            r`**Calcule o limite no ponto de troca:** use as técnicas da aula anterior (confronto, polares, substituição ou dois caminhos) para achar $\displaystyle\lim_{(x,y)\to(a,b)} f(x,y)$.`,
            r`**Compare o limite com $f(a,b)$:** se o limite não existir, é descontínua. Se existir e valer $L$, ela só é contínua quando $L=f(a,b)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Continuidade garantida pelo confronto",
          open: true,
          statement: r`Verifique se $f(x,y)=\begin{cases}\dfrac{x^2y}{x^2+y^2}, & (x,y)\ne(0,0)\\[6pt] 0, & (x,y)=(0,0)\end{cases}$ é contínua em $\mathbb R^2$.`,
          understand: r`Precisamos analisar dois cenários: os pontos fora da origem (regra de cima) e a própria origem $(0,0)$, onde a fórmula muda.`,
          steps: [
            r`**Fora da origem $(x,y)\ne(0,0)$:** o denominador $x^2+y^2$ é diferente de zero. Como quociente de polinômios com denominador não nulo, $f$ é contínua em todo ponto $(x,y)\ne(0,0)$.`,
            r`**Valor na origem:** pela segunda linha da definição, $f(0,0)=0$.`,
            r`**Limite na origem:** usando que $\dfrac{x^2}{x^2+y^2}\le 1$, temos $$0 \le \left|\frac{x^2y}{x^2+y^2}\right| = \frac{x^2}{x^2+y^2}|y| \le |y|.$$ Quando $(x,y)\to(0,0)$, $|y|\to 0$, logo pelo confronto $\displaystyle\lim_{(x,y)\to(0,0)}f(x,y)=0$.`,
            r`**Comparação final:** como $\displaystyle\lim_{(x,y)\to(0,0)}f(x,y)=0=f(0,0)$, a função também é contínua na origem.`,
          ],
          answer: r`Sim, $f$ é contínua em todo o plano $\mathbb R^2$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Quando nenhum valor salva a continuidade",
          open: true,
          statement: r`Decida se $g(x,y)=\begin{cases}\dfrac{xy}{x^2+y^2}, & (x,y)\ne(0,0)\\[6pt] 0, & (x,y)=(0,0)\end{cases}$ é contínua na origem. Seria possível trocar $g(0,0)$ por outro número $k$ para deixá-la contínua?`,
          understand: r`Mesmo que $g(0,0)=0$ esteja bem definido, a continuidade exige que o limite em $(0,0)$ exista e bata com $g(0,0)$.`,
          steps: [
            r`**Calcule o limite pelo eixo $x$ ($y=0$, $x\ne 0$):** $g(x,0)=\dfrac{0}{x^2}=0 \to 0$.`,
            r`**Calcule o limite pela reta $y=x$ ($x\ne 0$):** $g(x,x)=\dfrac{x^2}{x^2+x^2}=\dfrac{1}{2} \to \dfrac{1}{2}$.`,
            r`**Conclua:** como caminhos diferentes levam a valores diferentes ($0\ne\frac{1}{2}$), o limite na origem **não existe**. Logo $g$ não é contínua em $(0,0)$, e nenhum valor $k=g(0,0)$ consegue igualar um limite que não existe.`,
          ],
          answer: r`Não é contínua na origem, e nenhum $k$ torna $g$ contínua lá`,
          takeaway: r`Só dá para "tampar o buraco" escolhendo $f(0,0)=k$ quando o limite em $(0,0)$ **existe** (aí escolhemos $k=L$). Se o limite não existe, a descontinuidade não tem conserto.`,
        },
        {
          type: "compare",
          title: "Quando dá para escolher k vs. Quando não tem jeito",
          left: {
            label: "Dá para tornar contínua (escolhendo k)",
            tone: "good",
            items: [
              r`O limite $\displaystyle\lim_{(x,y)\to(0,0)} f(x,y) = L$ **existe**.`,
              r`Basta definir $f(0,0)=L$ para tampar o buraco.`,
              r`Ex.: $\dfrac{\sen(x^2+y^2)}{x^2+y^2}\to 1$, então $k=1$ resolve.`,
            ],
          },
          right: {
            label: "Impossível tornar contínua",
            tone: "bad",
            items: [
              r`O limite em $(0,0)$ **não existe** (caminhos divergem ou explode).`,
              r`Não há um número único $L$ para encaixar em $f(0,0)$.`,
              r`Ex.: $\dfrac{xy}{x^2+y^2}$ dá $0$ nos eixos e $\frac{1}{2}$ em $y=x$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Não confunda "estar definida no ponto" com "ser contínua no ponto": toda função por partes do tipo $f(0,0)=0$ existe na origem, mas só é contínua se o limite geral em $(0,0)$ existir e for igual a $0$ por **todos** os caminhos.`,
        },
        {
          type: "checkpoint",
          question: r`Considere $h(x,y)=\dfrac{\sen(x^2+y^2)}{x^2+y^2}+2$ para $(x,y)\ne(0,0)$. Que valor $k=h(0,0)$ torna $h$ contínua na origem?`,
          options: [
            {
              label: r`$k = 2$`,
              feedback: r`Quase! Quando $u=x^2+y^2\to 0$, o termo $\dfrac{\sen u}{u}$ tende a $1$ (e não a $0$), então o limite da soma é $1+2=3$.`,
            },
            {
              label: r`$k = 3$`,
              correct: true,
              feedback: r`Exato! Fazendo $u=x^2+y^2\to 0^+$, temos $\dfrac{\sen u}{u}\to 1$, logo $\lim_{(x,y)\to(0,0)} h(x,y) = 1+2 = 3$. Definindo $h(0,0)=3$, ela fica contínua.`,
            },
            {
              label: r`Nenhum valor, pois $x^2+y^2$ zera o denominador`,
              feedback: r`O denominador zera apenas na origem, mas o limite existe porque $\lim_{u\to 0}\dfrac{\sen u}{u}=1$. Quando o limite existe, basta igualar $h(0,0)$ a esse limite.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Onde $f(x,y)=x^2y+3y-7$ é contínua?`,
        hint: r`É polinômio.`,
        steps: [r`Polinômios são contínuos em todo o plano.`],
        answer: r`Em todo $\mathbb R^2$`,
      },
      {
        statement: r`Onde $f(x,y)=\dfrac1{x-y}$ é contínua?`,
        hint: r`Onde o denominador não zera.`,
        steps: [r`$x-y\ne0$: fora da reta $y=x$.`],
        answer: r`Em $\{(x,y)\mid y\ne x\}$`,
      },
      {
        statement: r`Onde $f(x,y)=\ln(x^2+y^2)$ é contínua?`,
        hint: r`$\ln$ é contínua onde está definida.`,
        steps: [r`$x^2+y^2>0$: todo o plano menos a origem.`],
        answer: r`Em $\mathbb R^2-\{(0,0)\}$`,
      },
    ],
    [
      {
        statement: r`$f(x,y)=\dfrac{x^3}{x^2+y^2}$ fora da origem e $f(0,0)=0$. $f$ é contínua em $\mathbb R^2$?`,
        hint: r`Calcule o limite na origem em polares.`,
        steps: [r`$r\cos^3\theta\to0=f(0,0)$, e fora da origem $f$ é quociente de polinômios.`],
        answer: r`Sim`,
      },
      {
        statement: r`$f(x,y)=\dfrac{x^2-y^2}{x^2+y^2}$ fora da origem e $f(0,0)=0$. $f$ é contínua na origem?`,
        hint: r`Teste os eixos.`,
        steps: [r`Pelo eixo $x$ o limite seria $1$; pelo eixo $y$, $-1$. O limite não existe.`],
        answer: r`Não`,
      },
      {
        statement: r`Onde $f(x,y)=\dfrac{e^{xy}\cos(x+y)}{1+x^2}$ é contínua?`,
        hint: r`O denominador pode zerar?`,
        steps: [r`$1+x^2\ge1$: nunca zera. Numerador e denominador são contínuos.`],
        answer: r`Em todo $\mathbb R^2$`,
      },
    ],
    [
      {
        statement: r`Que valor $k=f(0,0)$ torna contínua $f(x,y)=\dfrac{\sen(x^2+y^2)}{x^2+y^2}$ (fora da origem)?`,
        hint: r`$k$ precisa ser o limite.`,
        steps: [r`Com $u=x^2+y^2$, $\dfrac{\sen u}{u}\to1$.`],
        answer: r`$k=1$`,
      },
      {
        statement: r`$f(x,y)=\dfrac{x^4+y^4}{x^2+y^2}$ fora da origem e $f(0,0)=0$. $f$ é contínua?`,
        hint: r`Em polares, $\cos^4\theta+\sin^4\theta\le1$.`,
        steps: [r`$\dfrac{r^4(\cos^4\theta+\sin^4\theta)}{r^2}\le r^2\to0=f(0,0)$.`],
        answer: r`Sim, contínua em todo o plano`,
      },
      {
        statement: r`$f(x,y)=\dfrac{x^2y}{x^2+y^2}+a$ fora da origem e $f(0,0)=3$. Para que $a$ ela é contínua?`,
        hint: r`O limite da fração é $0$.`,
        steps: [r`O limite na origem é $0+a$, e precisa ser $3$.`],
        answer: r`$a=3$`,
      },
    ],
    [
      {
        statement: r`$f(x,y)=\dfrac{xy^2}{x^2+y^4}$ fora da origem e $f(0,0)=0$. Mostre que $f$ tende a $0$ por toda reta que passa pela origem, mas não é contínua lá.`,
        hint: r`Retas $y=mx$ e o eixo $y$; depois, a parábola $x=y^2$.`,
        steps: [
          r`Por $y=mx$: $\dfrac{m^2x^3}{x^2+m^4x^4}=\dfrac{m^2x}{1+m^4x^2}\to0$. Pelo eixo $y$ ($x=0$): $0$.`,
          r`Por $x=y^2$: $\dfrac{y^4}{2y^4}=\dfrac12\ne0$. O limite não existe.`,
        ],
        answer: r`Não é contínua na origem`,
      },
      {
        statement: r`$f(x,y)=\dfrac{\sen(xy)}{y}$ para $y\ne0$ e $f(x,0)=x$. $f$ é contínua em todo o plano?`,
        hint: r`Perto do eixo $x$, escreva $\dfrac{\sen(xy)}{xy}\cdot x$.`,
        steps: [
          r`Fora do eixo $x$, é contínua.`,
          r`Perto de $(a,0)$ com $a\ne0$: $\dfrac{\sen(xy)}{xy}\cdot x\to1\cdot a=f(a,0)$.`,
          r`Perto de $(0,0)$: $|\sen(xy)|\le|xy|$, então $\left|\dfrac{\sen(xy)}{y}\right|\le|x|\to0=f(0,0)$.`,
        ],
        answer: r`Sim`,
      },
      {
        statement: r`Mostre que, se $f$ é contínua em $(a,b)$ e $f(a,b)>0$, então $f$ é positiva em todo um disco em volta de $(a,b)$.`,
        hint: r`Use a definição de limite com $\varepsilon=\frac{f(a,b)}2$.`,
        steps: [
          r`Pela continuidade, existe $\delta>0$ tal que, no disco de raio $\delta$, $|f(x,y)-f(a,b)|<\dfrac{f(a,b)}2$.`,
          r`Então $f(x,y)>f(a,b)-\dfrac{f(a,b)}2=\dfrac{f(a,b)}2>0$ nesse disco.`,
        ],
        answer: r`$f>\frac{f(a,b)}2>0$ num disco em volta do ponto`,
      },
    ],
  ],
  moreTopics: ["Continuidade", "Limite de várias variáveis"],
};
