import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const autovalores: Lesson = {
  slug: "autovalores-e-autovetores",
  title: "Autovalores e Autovetores",
  summary: "Vetores que a matriz só estica: polinômio característico e autoespaços.",
  goals: [
    "Testar se um vetor é autovetor",
    "Calcular autovalores pelo polinômio característico",
    "Achar os autoespaços resolvendo (A − λI)v = 0",
    "Usar traço e determinante para conferir",
  ],
  sections: [
    {
      id: "ideia",
      title: "A ideia: direções que não giram",
      blocks: [
        {
          type: "text",
          text: r`Quando você multiplica um vetor $v$ por uma matriz $A$, o resultado $Av$ quase sempre muda tanto o comprimento quanto a direção de $v$ — a matriz gira e estica o vetor ao mesmo tempo. Mas existem direções especiais em que $A$ age de um jeito bem mais limpo: ela **mantém o vetor na mesma reta**, apenas esticando, encolhendo ou invertendo o sentido. Essas direções privilegiadas são o segredo para entender potências de matrizes, sistemas dinâmicos e rotações de eixos.`,
        },
        {
          type: "intuition",
          title: "Uma seta que só muda de escala",
          text: r`Imagine aplicar a matriz $A$ em todas as setas que saem da origem. A maioria gira para um novo ângulo. Um **autovetor** é uma seta não nula que não sai da sua própria linha de ação; e o **autovalor** $\lambda$ é o fator de escala dessa transformação: se $\lambda=3$, o vetor triplica de tamanho; se $\lambda=0.5$, cai pela metade; se $\lambda=-2$, dobra no sentido oposto; e se $\lambda=0$, é esmagado até a origem.`,
        },
        {
          type: "formula",
          title: "Definição de autovalor e autovetor",
          text: r`Um vetor **$v \ne 0$** é um **autovetor** da matriz quadrada $A$ associado ao **autovalor** $\lambda$ quando $$Av = \lambda v.$$ Aqui, $A$ é uma matriz $n \times n$, $v \in \mathbb R^n$ é um vetor coluna não nulo e $\lambda$ é um número real (ou complexo).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Testando se um vetor é autovetor",
          open: true,
          statement: r`Para $A=${m([2, 1], [1, 2])}$, verifique se $v_1=(1,1)$ e $v_2=(1,0)$ são autovetores de $A$.`,
          understand: r`Para testar um vetor candidato, não precisamos de nenhuma fórmula complicada: basta calcular $Av$ e verificar se o resultado é um múltiplo $\lambda v$ do vetor original.`,
          steps: [
            r`**Teste $v_1=(1,1)$:** multiplique a matriz pelo vetor coluna: $${m([2, 1], [1, 2])}${m([1], [1])} = ${m(["2\\cdot 1 + 1\\cdot 1"], ["1\\cdot 1 + 2\\cdot 1"])} = ${m([3], [3])} = 3${m([1], [1])}.$$ Como $Av_1 = 3v_1$, **$v_1=(1,1)$ é autovetor** com autovalor $\lambda=3$.`,
            r`**Teste $v_2=(1,0)$:** faça o mesmo produto: $${m([2, 1], [1, 2])}${m([1], [0])} = ${m([2], [1])}.$$ Para $(2,1)$ ser igual a $\lambda(1,0) = (\lambda, 0)$, a segunda coordenada teria que ser $0$, mas vale $1$. Logo, **$(1,0)$ não é autovetor** de $A$.`,
          ],
          answer: r`$(1,1)$ é autovetor com $\lambda=3$; $(1,0)$ não é autovetor`,
          takeaway: r`Se todas as coordenadas de $Av$ forem o mesmo múltiplo $\lambda$ das coordenadas de $v$ (com $v\ne 0$), você encontrou um autovetor e já sabe seu autovalor.`,
        },
        {
          type: "warning",
          text: r`O vetor nulo $v = 0$ **nunca** é autovetor! O motivo é simples: $A\cdot 0 = 0 = \lambda \cdot 0$ vale para qualquer número $\lambda$, o que tornaria todo escalar um autovalor. Por outro lado, o **autovalor** pode perfeitamente ser $\lambda = 0$: isso significa que existe $v \ne 0$ tal que $Av = 0$ (isto é, $v$ está no núcleo de $A$).`,
        },
        {
          type: "checkpoint",
          question: r`Para uma matriz $A$ e o vetor $v=(2,-1)$, calculamos $Av=(0,0)$. O que podemos concluir?`,
          options: [
            {
              label: r`$v$ é autovetor de $A$ com autovalor $\lambda = 0$`,
              correct: true,
              feedback: r`Exato! Como $v=(2,-1)\ne 0$ e $Av = (0,0) = 0\cdot v$, $v$ é autovetor associado ao autovalor $\lambda=0$.`,
            },
            {
              label: r`$v$ não pode ser autovetor porque o resultado deu o vetor nulo`,
              feedback: r`Cuidado: quem nunca pode ser nulo é o autovetor $v$. O resultado $Av$ (e o autovalor $\lambda$) podem valer zero normalmente.`,
            },
            {
              label: r`O vetor $(0,0)$ é autovetor de $A$`,
              feedback: r`O vetor zero nunca é autovetor por definição. Aqui o autovetor é $v=(2,-1)$, e o autovalor é $\lambda=0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "calculo",
      title: "Polinômio característico e autoespaços",
      blocks: [
        {
          type: "text",
          text: r`Quando o exercício não dá um vetor pronto para testar, não faz sentido sair chutando coordenadas no escuro. Precisamos de um método sistemático para descobrir primeiro os autovalores $\lambda$ e, depois, os autovetores correspondentes.`,
        },
        {
          type: "intuition",
          title: "Por que entra a matriz identidade I e o determinante?",
          text: r`Para juntar os dois lados de $Av = \lambda v$, não podemos subtrair o número $\lambda$ direto da matriz $A$; por isso escrevemos $\lambda v = (\lambda I)v$. Passando tudo para o lado esquerdo, chegamos ao sistema homogêneo $$(A - \lambda I)v = 0.$$ Queremos soluções **não nulas** ($v \ne 0$). Um sistema quadrado homogêneo só possui soluções além do zero quando a matriz dos coeficientes $A - \lambda I$ não é inversível — ou seja, quando seu determinante vale zero.`,
        },
        {
          type: "formula",
          title: "Polinômio característico e autoespaço",
          text: r`$$p(\lambda) = \det(A - \lambda I) = 0$$ As raízes de $p(\lambda)$ (o **polinômio característico**) são os autovalores de $A$. Para cada autovalor $\lambda$, todas as soluções de $(A - \lambda I)v = 0$ (os autovetores junto com o vetor nulo) formam um subespaço chamado **autoespaço** $E_\lambda = \ker(A - \lambda I)$.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 2 etapas para achar autovalores e autovetores",
          steps: [
            r`**Encontre os autovalores:** subtraia $\lambda$ apenas da **diagonal principal** de $A$, calcule $p(\lambda) = \det(A - \lambda I) = 0$ e encontre suas raízes.`,
            r`**Encontre o autoespaço de cada $\lambda$:** substitua um $\lambda$ por vez em $(A - \lambda I)v = 0$, resolva o sistema linear (que obrigatoriamente terá variável livre!) e escreva uma base para $E_\lambda$.`,
          ],
        },
        {
          type: "formula",
          title: "Atalho para matrizes 2×2",
          text: r`Para qualquer matriz $A$ de ordem $2\times 2$, você não precisa nem expandir na mão se não quiser: $$\det(A - \lambda I) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A,$$ onde $\operatorname{tr} A = a_{11} + a_{22}$ é o **traço** (soma da diagonal principal) e $\det A = a_{11}a_{22} - a_{12}a_{21}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Autovalores e autoespaços passo a passo",
          open: true,
          statement: r`Encontre os autovalores e os autoespaços de $A=${m([4, 1], [2, 3])}$.`,
          understand: r`Vamos primeiro montar e zerar o polinômio característico $\det(A-\lambda I)=0$ para descobrir os valores de $\lambda$, e em seguida resolver o sistema homogêneo $(A-\lambda I)v=0$ para cada raiz encontrada.`,
          steps: [
            r`**Monte $A-\lambda I$ e calcule o determinante:** subtraindo $\lambda$ só da diagonal principal, $$A - \lambda I = ${m(["4-\\lambda", 1], [2, "3-\\lambda"])}.$$ Calculando o determinante: $$\det(A - \lambda I) = (4-\lambda)(3-\lambda) - 1\cdot 2 = 12 - 7\lambda + \lambda^2 - 2 = \lambda^2 - 7\lambda + 10.$$ Igualando a zero e fatorando: $(\lambda - 5)(\lambda - 2) = 0$, logo os autovalores são **$\lambda_1 = 5$** e **$\lambda_2 = 2$**. *(Pelo atalho $2\times 2$: $\operatorname{tr} A = 4+3 = 7$ e $\det A = 12-2 = 10$, batendo com $\lambda^2 - 7\lambda + 10$.)*`,
            r`**Resolva para $\lambda_1 = 5$:** substitua $\lambda = 5$ em $A - \lambda I$: $$A - 5I = ${m(["4-5", 1], [2, "3-5"])} = ${m([-1, 1], [2, -2])}.$$ O sistema $(A-5I)${m(["x"], ["y"])} = ${m([0], [0])}$ dá $-x + y = 0$ e $2x - 2y = 0$ (a segunda equação é $-2$ vezes a primeira, confirmando que há uma variável livre). Logo $y = x$, e qualquer vetor é $(x, x) = x(1,1)$. Portanto, $E_5 = \operatorname{span}\{(1,1)\}$.`,
            r`**Resolva para $\lambda_2 = 2$:** substitua $\lambda = 2$: $$A - 2I = ${m(["4-2", 1], [2, "3-2"])} = ${m([2, 1], [2, 1])}.$$ As duas equações são iguais: $2x + y = 0 \implies y = -2x$. Escolhendo $x = 1$, obtemos $v = (1, -2)$. Portanto, $E_2 = \operatorname{span}\{(1,-2)\}$.`,
          ],
          answer: r`$\lambda_1 = 5$ com $E_5 = \operatorname{span}\{(1,1)\}$; $\lambda_2 = 2$ com $E_2 = \operatorname{span}\{(1,-2)\}$`,
          pitfalls: [
            r`Subtrair $\lambda$ de todas as entradas da matriz em vez de subtrair apenas na diagonal principal.`,
            r`Ao resolver $(A - \lambda I)v = 0$, obter $(0,0)$ como única solução: se isso acontecer numa $2\times 2$, as duas linhas não ficaram proporcionais porque houve erro no $\lambda$ ou na conta do sistema.`,
          ],
          takeaway: r`Na $2\times 2$, as linhas de $(A-\lambda I)$ precisam sempre ser múltiplas uma da outra; esse é o seu termômetro instantâneo de que o autovalor está certo.`,
        },
        {
          type: "checkpoint",
          question: r`Ao resolver $(A - 3I)v = 0$ para achar os autovetores de $\lambda = 3$ numa matriz $2\times 2$, você encontrou apenas $x = 0$ e $y = 0$. O que isso indica?`,
          options: [
            {
              label: r`Que o autoespaço é $E_3 = \{(0,0)\}$ e não existem autovetores para esse autovalor`,
              feedback: r`Não existe autovalor sem autovetor não nulo! Por definição, $\lambda$ só é autovalor se $(A - \lambda I)v = 0$ tiver solução $v \ne 0$.`,
            },
            {
              label: r`Que houve erro de conta no polinômio característico ou ao montar/resolver $A - 3I$`,
              correct: true,
              feedback: r`Isso mesmo! Como $\det(A-3I)=0$, o sistema $(A-3I)v=0$ obrigatoriamente tem infinitas soluções. Se deu só $(0,0)$, volte e confira $\lambda=3$ e a subtração na diagonal.`,
            },
            {
              label: r`Que $A$ não tem autovalores reais`,
              feedback: r`Se você chegou a testar $\lambda = 3$, ele seria uma raiz real. Se o sistema deu apenas a solução trivial, $3$ não é raiz do polinômio característico (ou você errou ao montar $A-3I$).`,
            },
          ],
        },
      ],
    },
    {
      id: "propriedades",
      title: "Propriedades úteis e multiplicidades",
      blocks: [
        {
          type: "text",
          text: r`Em provas, muitas questões pedem autovalores de matrizes grandes ou relacionadas a $A$ (como $A^3$, $A^{-1}$ ou $A^T$). Conhecer algumas propriedades estruturais evita contas longas e serve como conferência rápida.`,
        },
        {
          type: "list",
          items: [
            r`**Matrizes triangulares (e diagonais):** os autovalores são exatamente os números da diagonal principal, porque o determinante de uma matriz triangular é o produto dos elementos da diagonal.`,
            r`**Conferência com traço e determinante:** contando repetições (e eventuais raízes complexas), a **soma** dos autovalores é igual a $\operatorname{tr} A$, e o **produto** dos autovalores é igual a $\det A$.`,
            r`**Autovalor zero:** $0$ é autovalor de $A \iff \det A = 0 \iff A$ **não** é inversível.`,
            r`**Potências e inversa:** se $Av = \lambda v$, então $A^k v = \lambda^k v$ (mesmo autovetor, autovalor elevado a $k$). Se $A$ for inversível ($\lambda \ne 0$), então $A^{-1}v = \frac{1}{\lambda}v$.`,
            r`**Transposta:** $A$ e $A^T$ possuem o mesmo polinômio característico ($\det(A^T-\lambda I)=\det((A-\lambda I)^T)=\det(A-\lambda I)$), logo têm os **mesmos autovalores** (mas os autovetores podem mudar).`,
          ],
        },
        {
          type: "intuition",
          title: "Por que algumas matrizes reais não têm autovalores reais?",
          text: r`Pense na matriz de rotação de $90^\circ$ no plano, $R=${m([0, -1], [1, 0])}$. Ela gira **todo** vetor não nulo em $90^\circ$: nenhuma seta real fica apontando na mesma reta depois de girar! Algebricamente, seu polinômio característico é $\lambda^2 + 1 = 0$, que só tem raízes complexas ($\lambda = \pm i$).`,
        },
        {
          type: "compare",
          title: "Multiplicidade algébrica vs. Multiplicidade geométrica",
          left: {
            label: "Multiplicidade algébrica",
            tone: "neutral",
            items: [
              r`É quantas vezes $\lambda$ aparece como **raiz** do polinômio característico.`,
              r`Ex.: em $(\lambda - 2)^2(\lambda - 4) = 0$, $\lambda=2$ tem multiplicidade algébrica $2$, e $\lambda=4$ tem $1$.`,
            ],
          },
          right: {
            label: "Multiplicidade geométrica",
            tone: "good",
            items: [
              r`É a **dimensão do autoespaço** $E_\lambda$ (quantos autovetores LI existem para aquele $\lambda$).`,
              r`Vale sempre $1 \le \dim E_\lambda \le \text{mult. algébrica}$. Se for estritamente menor, faltam autovetores para diagonalizar $A$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Atalho triangular e cálculo de dim Eλ",
          open: true,
          statement: r`Encontre os autovalores de $A=${m([2, 1, 5], [0, 2, -3], [0, 0, 4])}$ e compare as multiplicidades algébrica e geométrica de $\lambda=2$.`,
          understand: r`Como $A$ é triangular superior, lemos os autovalores direto da diagonal principal sem expandir determinante $3\times 3$. Depois resolvemos $(A-2I)v=0$ para contar quantos autovetores LI existem para $\lambda=2$.`,
          steps: [
            r`**Leia a diagonal principal:** os elementos da diagonal são $2, 2, 4$, então $p(\lambda) = (2-\lambda)^2(4-\lambda)$. Os autovalores são **$\lambda=2$** (multiplicidade algébrica $2$) e **$\lambda=4$** (multiplicidade algébrica $1$). *(Conferindo: soma $= 2+2+4 = 8 = \operatorname{tr}A$, produto $= 2\cdot 2\cdot 4 = 16 = \det A$.)*`,
            r`**Calcule $\dim E_2$:** subtraia $2$ da diagonal principal: $$A - 2I = ${m([0, 1, 5], [0, 0, -3], [0, 0, 2])}.$$ No sistema $(A-2I)v=0$, a última equação dá $2z = 0 \implies z = 0$; substituindo na primeira, $y + 5z = 0 \implies y = 0$. A variável $x$ fica livre, então $v = (x,0,0) = x(1,0,0)$.`,
            r`**Conte a dimensão:** $E_2 = \operatorname{span}\{(1,0,0)\}$ tem apenas $1$ vetor na base, logo sua **multiplicidade geométrica é $\dim E_2 = 1$**, menor que a algébrica ($2$).`,
          ],
          answer: r`Autovalores $2$ (algébrica $2$, geométrica $1$) e $4$ (algébrica $1$, geométrica $1$)`,
          takeaway: r`Repetir um número na diagonal garante multiplicidade algébrica maior, mas os termos fora da diagonal podem "matar" variáveis livres e reduzir a dimensão do autoespaço.`,
        },
        {
          type: "checkpoint",
          question: r`Uma matriz $3\times 3$ tem traço $10$ e determinante $0$. Sabendo que dois de seus autovalores são $3$ e $7$, qual é o terceiro autovalor e a matriz é inversível?`,
          options: [
            {
              label: r`O terceiro autovalor é $0$, e a matriz não é inversível`,
              correct: true,
              feedback: r`Perfeito! A soma dos autovalores é o traço ($3+7+\lambda_3 = 10 \implies \lambda_3 = 0$). Como $0$ é autovalor (e $\det A = 0$), a matriz não possui inversa.`,
            },
            {
              label: r`O terceiro autovalor é $0$, e a matriz é inversível`,
              feedback: r`Você achou $\lambda_3 = 0$ corretamente pelo traço, mas sempre que $0$ é autovalor (ou $\det A = 0$), a matriz não é inversível.`,
            },
            {
              label: r`O terceiro autovalor é $1$, e a matriz não é inversível`,
              feedback: r`Confira o traço: $3+7+1 = 11 \ne 10$. Além disso, se os autovalores fossem $3, 7, 1$, o determinante seria $21 \ne 0$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$(1,1)$ é autovetor de $${m([2, 1], [1, 2])}$?`, r`Calcule $Av$.`, [r`$A(1,1)=(3,3)=3(1,1)$.`], r`Sim, com $\lambda=3$`),
      ex(r`Autovalores de $${m([3, 0], [0, 5])}$.`, r`Diagonal.`, [r`São os números da diagonal.`], r`$3$ e $5$`),
      ex(r`Autovalores de $${m([1, 2], [0, 4])}$.`, r`Triangular.`, [r`Diagonal $1$ e $4$.`], r`$1$ e $4$`),
      ex(r`Polinômio característico de $${m([2, 1], [1, 2])}$.`, r`$\lambda^2-\operatorname{tr}\lambda+\det$.`, [r`$\operatorname{tr}=4$, $\det=3$.`], r`$\lambda^2-4\lambda+3$`),
      ex(r`$(1,0)$ é autovetor de $${m([1, 2], [0, 4])}$?`, r`$Av$.`, [r`$A(1,0)=(1,0)$.`], r`Sim, com $\lambda=1$`),
    ],
    [
      ex(r`Autovalores e autovetores de $${m([2, 1], [1, 2])}$.`, r`Raízes de $\lambda^2-4\lambda+3$.`, [r`$\lambda=1$: $A-I=${m([1, 1], [1, 1])}$, $v=(1,-1)$.`, r`$\lambda=3$: $A-3I=${m([-1, 1], [1, -1])}$, $v=(1,1)$.`], r`$1$ com $(1,-1)$; $3$ com $(1,1)$`),
      ex(r`Autovalores e autovetores de $${m([4, 1], [2, 3])}$.`, r`$\lambda^2-7\lambda+10$.`, [r`$\lambda=5$: $(1,1)$. $\lambda=2$: $2x+y=0$, $(1,-2)$.`], r`$5$ com $(1,1)$; $2$ com $(1,-2)$`),
      ex(r`Autovalores reais de $${m([0, 1], [-1, 0])}$.`, r`$\lambda^2+1$.`, [r`$\lambda^2+1=0$ não tem raiz real.`], r`Não tem (é uma rotação)`),
      ex(r`Uma $2\times2$ tem traço $5$ e determinante $6$. Quais os autovalores?`, r`$\lambda^2-5\lambda+6$.`, [r`Raízes $2$ e $3$.`], r`$2$ e $3$`),
      ex(r`Autovalores de $${m([2, 0, 0], [1, 3, 0], [4, 5, 1])}$.`, r`Triangular inferior.`, [r`Diagonal.`], r`$2$, $3$ e $1$`),
    ],
    [
      ex(r`Autovalores e autoespaços de $${m([1, 1, 0], [1, 1, 0], [0, 0, 2])}$.`, r`O bloco $${m([1, 1], [1, 1])}$ tem autovalores $0$ e $2$; o $2$ de baixo é outro.`, [r`Autovalores: $0$ e $2$ (duplo).`, r`$\lambda=0$: $x+y=0$, $z=0$: $(1,-1,0)$.`, r`$\lambda=2$: $A-2I$ dá $x=y$, $z$ livre: $(1,1,0)$ e $(0,0,1)$.`], r`$E_0=\operatorname{span}\{(1,-1,0)\}$; $E_2=\operatorname{span}\{(1,1,0),(0,0,1)\}$`),
      ex(r`Se $\lambda$ é autovalor de $A$ (inversível), mostre que $\lambda^2$ é autovalor de $A^2$ e $\frac1\lambda$ de $A^{-1}$.`, r`Aplique $A$ ou $A^{-1}$ em $Av=\lambda v$.`, [r`$A^2v=A(\lambda v)=\lambda^2v$.`, r`$v=A^{-1}\lambda v\Rightarrow A^{-1}v=\frac1\lambda v$ ($\lambda\ne0$ porque $A$ é inversível).`], r`Ambos valem, com o mesmo autovetor`),
      ex(r`$A$ é $3\times3$ com autovalores $1$, $2$ e $3$. Calcule $\det A$, $\operatorname{tr}A$ e $\det(A-I)$.`, r`Produto, soma e "$1$ é autovalor".`, [r`$\det=6$, $\operatorname{tr}=6$; $\det(A-I)=0$ porque $1$ é autovalor.`], r`$6$, $6$ e $0$`),
      ex(r`Autovalores e autoespaço de $${m([2, 1], [0, 2])}$.`, r`Triangular; resolva $(A-2I)v=0$.`, [r`$\lambda=2$ (duplo). $A-2I=${m([0, 1], [0, 0])}$: $y=0$.`], r`$\lambda=2$, $E_2=\operatorname{span}\{(1,0)\}$ (dimensão $1$)`),
      ex(r`Para quais $k$ a matriz $${m([1, "k"], [1, 1])}$ tem dois autovalores reais distintos?`, r`$(1-\lambda)^2=k$.`, [r`$\lambda=1\pm\sqrt k$: reais e distintos quando $k>0$.`], r`$k>0$`),
    ],
    [
      ex(r`Mostre que $0$ é autovalor de $A\iff A$ não é inversível.`, r`$\det(A-0I)=\det A$.`, [r`$0$ é raiz do polinômio $\iff\det A=0$.`], r`As duas coisas são equivalentes`),
      ex(r`Se $A^2=A$, quais podem ser os autovalores?`, r`Aplique $A$ duas vezes num autovetor.`, [r`$\lambda v=Av=A^2v=\lambda^2v\Rightarrow\lambda^2=\lambda$.`], r`$0$ ou $1$`),
      ex(r`Autovalores de $${m([1, 2, 0], [2, 1, 0], [0, 0, 3])}$.`, r`Bloco $2\times2$ mais o $3$.`, [r`O bloco tem $\operatorname{tr}=2$, $\det=-3$: $\lambda^2-2\lambda-3=0$, $\lambda=3$ ou $-1$.`], r`$-1$, $3$ e $3$`),
      ex(r`Encontre $A$ ($2\times2$) com autovalores $1$ e $2$ e autovetores $(1,0)$ e $(1,1)$.`, r`$A=PDP^{-1}$.`, [r`$P=${m([1, 1], [0, 1])}$, $D=\operatorname{diag}(1,2)$, $P^{-1}=${m([1, -1], [0, 1])}$.`, r`$PDP^{-1}=${m([1, 2], [0, 2])}${m([1, -1], [0, 1])}$.`], r`$${m([1, 1], [0, 2])}$`),
      ex(r`Mostre que $A$ e $A^T$ têm os mesmos autovalores.`, r`$\det M=\det M^T$.`, [r`$\det(A^T-\lambda I)=\det\big((A-\lambda I)^T\big)=\det(A-\lambda I)$.`], r`Mesmo polinômio característico`),
    ],
  ],
  moreTopics: [],
};

export const diagonalizacao: Lesson = {
  slug: "diagonalizacao",
  title: "Diagonalização",
  summary: "Quando A = PDP⁻¹, como montar P e D e o caso das simétricas.",
  goals: [
    "Saber quando uma matriz é diagonalizável",
    "Montar P (autovetores) e D (autovalores)",
    "Usar as multiplicidades para decidir",
    "Diagonalizar matrizes simétricas com P ortogonal",
  ],
  sections: [
    {
      id: "ideia",
      title: "O que é diagonalizar (e por que fazer isso)",
      blocks: [
        {
          type: "text",
          text: r`Multiplicar uma matriz cheia de números fora da diagonal dezenas de vezes (como calcular $A^{50}$) dá um trabalho enorme. Já multiplicar uma matriz **diagonal** é instantâneo: basta elevar os números da diagonal principal a $50$. **Diagonalizar** uma matriz $A$ significa trocar de ponto de vista — mudar para uma base em que $A$ passa a agir como uma matriz diagonal simples.`,
        },
        {
          type: "intuition",
          title: "Trocando para os 'óculos' dos autovetores",
          text: r`Na base comum $(1,0),(0,1)$, a matriz $A$ mistura as coordenadas. Mas se você conseguir montar uma base de $\mathbb R^n$ formada **apenas por autovetores** de $A$, nessa base cada eixo apenas estica ou encolhe pelo seu autovalor $\lambda_i$! A matriz $P$ funciona como o tradutor entre a base de autovetores e a base padrão.`,
        },
        {
          type: "formula",
          title: "Definição de matriz diagonalizável",
          text: r`Uma matriz $A$ ($n\times n$) é **diagonalizável** se existem uma matriz **inversível** $P$ e uma matriz **diagonal** $D$ tais que $$A = P D P^{-1} \qquad (\text{ou, de modo equivalente, } P^{-1}AP = D).$$ As colunas de $P$ são $n$ autovetores linearmente independentes (LI) de $A$, e a diagonal de $D$ traz os respectivos autovalores **exatamente na mesma ordem** das colunas de $P$.`,
        },
        {
          type: "warning",
          text: r`A ordem entre as colunas de $P$ e a diagonal de $D$ é obrigatória! Se a 1ª coluna de $P$ é um autovetor de $\lambda=5$ e a 2ª é de $\lambda=2$, então $D$ precisa ter $5$ na posição $(1,1)$ e $2$ na posição $(2,2)$. Trocar a ordem só em $D$ quebra a igualdade $A=PDP^{-1}$.`,
        },
        {
          type: "checkpoint",
          question: r`As colunas de $P=${m([1, 2], [0, 1])}$ são os autovetores $v_1=(1,0)$ (com $\lambda_1=4$) e $v_2=(2,1)$ (com $\lambda_2=-1$). Qual é a matriz $D$ correspondente em $A=PDP^{-1}$?`,
          options: [
            {
              label: r`${m([4, 0], [0, -1])}$`,
              correct: true,
              feedback: r`Certo! A 1ª coluna de $P$ é do autovalor $4$ e a 2ª é do autovalor $-1$, então $D$ leva $4$ e $-1$ nessa mesma ordem na diagonal.`,
            },
            {
              label: r`${m([-1, 0], [0, 4])}$`,
              feedback: r`Você inverteu a ordem dos autovalores em $D$ sem inverter as colunas de $P$: a posição $(1,1)$ de $D$ precisa corresponder à 1ª coluna de $P$.`,
            },
            {
              label: r`${m([1, 0], [0, 2])}$`,
              feedback: r`Na diagonal de $D$ vão os **autovalores** $\lambda_i$, e não as coordenadas dos autovetores.`,
            },
          ],
        },
      ],
    },
    {
      id: "criterio",
      title: "Quando uma matriz é diagonalizável?",
      blocks: [
        {
          type: "text",
          text: r`Nem toda matriz quadrada tem autovetores LI suficientes para formar uma matriz $P$ inversível. Antes de montar $P$ e $D$, você pode testar rapidamente se a diagonalização funciona.`,
        },
        {
          type: "recipe",
          title: "Como decidir se A (n×n) é diagonalizável",
          steps: [
            r`**Ache os autovalores:** resolva $\det(A-\lambda I)=0$. Se faltarem raízes reais (e você estiver trabalhando em $\mathbb R$), $A$ não é diagonalizável nos reais.`,
            r`**Caso fácil — $n$ autovalores distintos:** se todas as $n$ raízes forem diferentes entre si, **pode comemorar: $A$ já é diagonalizável!** (Autovetores de autovalores distintos são sempre LI.)`,
            r`**Caso com autovalor repetido:** calcule $\dim E_\lambda$ para cada $\lambda$ repetido. $A$ é diagonalizável se, e somente se, **para todo $\lambda$**, valer $\dim E_\lambda = \text{multiplicidade algébrica de }\lambda$.`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Critério geral:** $A$ ($n\times n$) é diagonalizável $\iff$ existem $n$ autovetores LI (ou seja, a soma das dimensões de todos os autoespaços dá $n$).`,
            r`**Atalho das matrizes simétricas:** toda matriz **simétrica** real ($A=A^T$) é **sempre** diagonalizável sobre $\mathbb R$, mesmo que tenha autovalores repetidos.`,
          ],
        },
        {
          type: "compare",
          title: "Autovalor repetido: nem sempre impede",
          left: {
            label: "Diagonalizável (dim Eλ = mult. algébrica)",
            tone: "good",
            items: [
              r`Ex.: a identidade $I=${m([1, 0], [0, 1])}$ tem $\lambda=1$ repetido ($m_a=2$), mas $I-I=0$, então $\dim E_1=2=m_a$.`,
              r`Acontece quando o sistema $(A-\lambda I)v=0$ deixa variáveis livres suficientes: $\dim E_\lambda = n - \operatorname{posto}(A-\lambda I) = m_a$.`,
            ],
          },
          right: {
            label: "NÃO diagonalizável (dim Eλ < mult. algébrica)",
            tone: "bad",
            items: [
              r`Ex.: ${m([2, 1], [0, 2])}$ tem $\lambda=2$ ($m_a=2$), mas $A-2I=${m([0, 1], [0, 0])}$ dá só $E_2=\operatorname{span}\{(1,0)\}$, com $\dim E_2 = 1 < 2$.`,
              r`Faltam autovetores LI para preencher as $n$ colunas de uma matriz $P$ inversível.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Decidindo com autovalor repetido",
          open: true,
          statement: r`A matriz $A=${m([2, 1, 0], [0, 2, 0], [0, 0, 3])}$ é diagonalizável?`,
          understand: r`Como $A$ é triangular superior, lemos os autovalores direto da diagonal. Um deles aparece repetido, então o teste decisivo é calcular a dimensão do seu autoespaço.`,
          steps: [
            r`**Identifique os autovalores:** pela diagonal, temos $\lambda = 2$ (multiplicidade algébrica $2$) e $\lambda = 3$ (multiplicidade algébrica $1$).`,
            r`**Calcule $\dim E_2$:** subtraia $2$ da diagonal principal: $$A - 2I = ${m([0, 1, 0], [0, 0, 0], [0, 0, 1])}.$$ O sistema $(A-2I)v=0$ exige $y = 0$ e $z = 0$, deixando só $x$ livre. Logo $E_2 = \operatorname{span}\{(1,0,0)\}$ e $\dim E_2 = 1$. *(Equivalentemente, o posto de $A-2I$ é $2$, então $\dim E_2 = 3 - 2 = 1$.)*`,
            r`**Compare as multiplicidades:** como $\dim E_2 = 1 < 2$, e $\lambda=3$ fornece apenas $1$ direção LI, conseguimos no máximo $1 + 1 = 2$ autovetores LI em $\mathbb R^3$. Não é possível formar $P$ ($3\times 3$) inversível.`,
          ],
          answer: r`Não é diagonalizável`,
          pitfalls: [
            r`Achar que "deu raiz repetida = não diagonaliza": sempre verifique $\dim E_\lambda$ antes de concluir!`,
          ],
        },
        {
          type: "warning",
          text: r`Autovalor repetido **não** quer dizer automaticamente "não diagonalizável". A própria matriz identidade tem $\lambda=1$ repetido $n$ vezes e já é diagonal. Sempre calcule a dimensão do autoespaço (ou veja se a matriz é simétrica).`,
        },
      ],
    },
    {
      id: "como",
      title: "Como montar P, D e o caso especial das simétricas",
      blocks: [
        {
          type: "text",
          text: r`Depois de encontrar os $n$ autovetores LI, montar a fatoração $A = PDP^{-1}$ é direto: cada autovetor escolhido entra como uma **coluna** de $P$, e o seu autovalor entra na posição correspondente da diagonal de $D$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Montando P e D",
          open: true,
          statement: r`Diagonalize $A=${m([1, 2], [0, 3])}$, encontrando $P$ inversível e $D$ diagonal com $A=PDP^{-1}$.`,
          understand: r`Como $A$ é triangular superior, obtemos os autovalores na hora; depois achamos um autovetor para cada autovalor e preenchemos $P$ e $D$ na mesma ordem.`,
          steps: [
            r`**Ache os autovalores:** pela diagonal principal de $A$, $\lambda_1 = 1$ e $\lambda_2 = 3$. Como são distintos, a diagonalização está garantida.`,
            r`**Autovetor para $\lambda_1 = 1$:** $$A - I = ${m([0, 2], [0, 2])} \implies 2y = 0 \implies y = 0.$$ Com $x$ livre, escolhemos $v_1 = (1,0)$.`,
            r`**Autovetor para $\lambda_2 = 3$:** $$A - 3I = ${m([-2, 2], [0, 0])} \implies -2x + 2y = 0 \implies x = y.$$ Escolhendo $x = 1$, temos $v_2 = (1,1)$.`,
            r`**Monte $P$ e $D$:** colocando $v_1$ na 1ª coluna e $v_2$ na 2ª coluna, $$P = ${m([1, 1], [0, 1])}, \qquad D = ${m([1, 0], [0, 3])}.$$ *(Conferência rápida sem inverter $P$: $AP = ${m([1, 3], [0, 3])}$ e $PD = ${m([1, 3], [0, 3])}$, logo $AP = PD$!)*`,
          ],
          answer: r`$P=${m([1, 1], [0, 1])}$, $D=${m([1, 0], [0, 3])}$`,
          takeaway: r`Quer conferir se $P$ e $D$ estão certas sem perder tempo calculando $P^{-1}$? Basta multiplicar $AP$ e $PD$ e ver se dão iguais (desde que as colunas de $P$ sejam LI).`,
        },
        {
          type: "formula",
          title: "Simétricas: diagonalização ortogonal",
          text: r`Se $A = A^T$ (simétrica real), autovetores de autovalores diferentes são **automaticamente ortogonais**. Normalizando cada autovetor (dividindo por $\|v\|$) e aplicando Gram–Schmidt dentro de autoespaços com dimensão $\ge 2$, você obtém uma matriz **ortogonal** $Q$ (em que $Q^{-1} = Q^T$). Assim: $$A = Q D Q^T.$$`,
        },
        {
          type: "intuition",
          title: "Por que Q transposta é tão prática?",
          text: r`Calcular a inversa $P^{-1}$ de uma matriz $3\times 3$ ou $4\times 4$ dá bastante conta. Numa matriz simétrica, depois de normalizar os autovetores para formar $Q$, você ganha a inversa **de graça**: é só transpor $Q$!`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Diagonalização ortogonal",
          open: false,
          statement: r`Diagonalize ortogonalmente $A=${m([1, 2], [2, 1])}$, encontrando $Q$ ortogonal e $D$ diagonal com $A=QDQ^T$.`,
          understand: r`Como $A$ é simétrica, seus autovetores de autovalores diferentes já são ortogonais. Só precisamos achá-los e dividir cada um pelo seu comprimento.`,
          steps: [
            r`**Ache os autovalores:** com $\operatorname{tr} A = 2$ e $\det A = 1 - 4 = -3$, temos $\lambda^2 - 2\lambda - 3 = 0 \implies (\lambda - 3)(\lambda + 1) = 0$. Logo $\lambda_1 = 3$ e $\lambda_2 = -1$.`,
            r`**Ache os autovetores:** para $\lambda_1=3$, $A-3I=${m([-2, 2], [2, -2])}$ dá $x=y \implies v_1=(1,1)$. Para $\lambda_2=-1$, $A+I=${m([2, 2], [2, 2])}$ dá $x=-y \implies v_2=(1,-1)$. Note que $v_1\cdot v_2 = 1-1 = 0$ (são ortogonais!).`,
            r`**Normalize as colunas:** como $\|v_1\|=\sqrt{1^2+1^2}=\sqrt2$ e $\|v_2\|=\sqrt{1^2+(-1)^2}=\sqrt2$, dividimos ambos por $\sqrt2$: $$Q = \frac{1}{\sqrt2}${m([1, 1], [1, -1])}, \qquad D = ${m([3, 0], [0, -1])}.$$`,
          ],
          answer: r`$Q=\frac{1}{\sqrt2}${m([1, 1], [1, -1])}$, $D=${m([3, 0], [0, -1])}$`,
          pitfalls: [
            r`Esquecer de dividir os autovetores pela norma: sem normalizar, $Q^T \ne Q^{-1}$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Numa matriz simétrica $A$, você encontrou os autovetores $v_1=(2,1)$ (de $\lambda=4$) e $v_2=(1,-2)$ (de $\lambda=-1$). O que ainda falta fazer para escrever $A=QDQ^T$?`,
          options: [
            {
              label: r`Nada, pois $v_1 \cdot v_2 = 0$ e eles já podem entrar direto em $Q$`,
              feedback: r`Quase! Eles já são ortogonais, mas para $Q$ ser ortogonal ($Q^{-1}=Q^T$), cada coluna também precisa ter **comprimento $1$**.`,
            },
            {
              label: r`Dividir cada vetor pela sua norma ($\sqrt5$) para deixá-los unitários`,
              correct: true,
              feedback: r`Perfeito! Como $v_1\cdot v_2=0$ e $\|v_1\|=\|v_2\|=\sqrt{2^2+1^2}=\sqrt5$, dividir ambos por $\sqrt5$ torna as colunas ortonormais.`,
            },
            {
              label: r`Aplicar Gram–Schmidt porque $v_1$ e $v_2$ não são ortogonais`,
              feedback: r`Confira o produto escalar: $2\cdot 1 + 1\cdot(-2) = 0$. Numa matriz simétrica, autovetores de autovalores distintos já nascem ortogonais!`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\operatorname{diag}(1,2)$ é diagonalizável?`, r`Já é diagonal.`, [r`$P=I$.`], r`Sim`),
      ex(r`$${m([2, 1], [0, 3])}$ é diagonalizável?`, r`Autovalores distintos?`, [r`$2\ne3$.`], r`Sim`),
      ex(r`$${m([1, 1], [0, 1])}$ é diagonalizável?`, r`$\dim E_1$.`, [r`$A-I=${m([0, 1], [0, 0])}$: $E_1=\operatorname{span}\{(1,0)\}$, dimensão $1<2$.`], r`Não`),
      ex(r`$${m([1, 2], [2, 1])}$ é diagonalizável?`, r`É simétrica.`, [r`Toda simétrica real é diagonalizável.`], r`Sim`),
      ex(r`Se $A=PDP^{-1}$, mostre que $\det A=\det D$.`, r`$\det P\det P^{-1}=1$.`, [r`$\det A=\det P\det D\det P^{-1}=\det D$.`], r`$\det A=\det D$ (produto dos autovalores)`),
    ],
    [
      ex(r`Diagonalize $${m([2, 1], [1, 2])}$.`, r`Autovalores $3$ e $1$.`, [r`$\lambda=3$: $(1,1)$; $\lambda=1$: $(1,-1)$.`], r`$P=${m([1, 1], [1, -1])}$, $D=${m([3, 0], [0, 1])}$`),
      ex(r`Diagonalize $${m([4, 1], [2, 3])}$.`, r`Autovalores $5$ e $2$.`, [r`$(1,1)$ e $(1,-2)$.`], r`$P=${m([1, 1], [1, -2])}$, $D=${m([5, 0], [0, 2])}$`),
      ex(r`Diagonalize $${m([1, 2], [0, 3])}$.`, r`Triangular: $1$ e $3$.`, [r`$\lambda=1$: $(1,0)$; $\lambda=3$: $(1,1)$.`], r`$P=${m([1, 1], [0, 1])}$, $D=${m([1, 0], [0, 3])}$`),
      ex(r`$${m([3, 0, 0], [0, 3, 0], [0, 0, 2])}$ é diagonalizável?`, r`Já é diagonal.`, [r`Sim, com $P=I$.`], r`Sim`),
      ex(r`$${m([2, 1, 0], [0, 2, 0], [0, 0, 3])}$ é diagonalizável?`, r`$\dim E_2$.`, [r`$A-2I$ tem posto $2$: $\dim E_2=1$, mas a multiplicidade algébrica é $2$.`], r`Não`),
    ],
    [
      ex(r`Para quais $k$ a matriz $${m([1, "k"], [0, 1])}$ é diagonalizável?`, r`$\dim E_1$ precisa ser $2$.`, [r`$A-I=${m([0, "k"], [0, 0])}$: posto $0$ só se $k=0$.`], r`Só $k=0$`),
      ex(r`Para quais $a$ a matriz $${m([2, "a"], [0, 3])}$ é diagonalizável?`, r`Autovalores distintos.`, [r`$2\ne3$ sempre.`], r`Para todo $a$`),
      ex(r`Diagonalize $${m([1, 1, 0], [1, 1, 0], [0, 0, 2])}$.`, r`Autovalores $0$, $2$, $2$; $\dim E_2=2$.`, [r`$E_0$: $(1,-1,0)$; $E_2$: $(1,1,0)$ e $(0,0,1)$.`], r`$P=${m([1, 1, 0], [-1, 1, 0], [0, 0, 1])}$, $D=\operatorname{diag}(0,2,2)$`),
      ex(r`Diagonalize ortogonalmente $${m([1, 2], [2, 1])}$.`, r`Autovalores $3$ e $-1$; normalize os autovetores.`, [r`$\lambda=3$: $(1,1)$; $\lambda=-1$: $(1,-1)$. São ortogonais.`, r`Divida por $\sqrt2$.`], r`$Q=\frac{1}{\sqrt2}${m([1, 1], [1, -1])}$, $D=\operatorname{diag}(3,-1)$`),
      ex(r`Confira a diagonalização de $${m([4, 1], [2, 3])}$ pelo traço e pelo determinante.`, r`$\operatorname{tr}D$ e $\det D$.`, [r`$5+2=7=4+3$ ✓; $5\cdot2=10=12-2$ ✓.`], r`Confere`),
    ],
    [
      ex(r`Para quais $a,b$ a matriz $${m([1, "a", "b"], [0, 1, 0], [0, 0, 2])}$ é diagonalizável?`, r`Precisa de $\dim E_1=2$, ou seja, $\operatorname{posto}(A-I)=1$.`, [r`$A-I=${m([0, "a", "b"], [0, 0, 0], [0, 0, 1])}$.`, r`Se $a\ne0$, as linhas $(0,a,b)$ e $(0,0,1)$ são LI: posto $2$. Se $a=0$: $(0,0,b)$ e $(0,0,1)$ são paralelas: posto $1$.`], r`Quando $a=0$ ($b$ qualquer)`),
      ex(r`Se $A$ é diagonalizável e inversível, mostre que $A^{-1}$ é diagonalizável.`, r`Inverta $PDP^{-1}$.`, [r`$A^{-1}=PD^{-1}P^{-1}$, e $D^{-1}$ é diagonal (os autovalores são não nulos).`], r`$A^{-1}=PD^{-1}P^{-1}$`),
      ex(r`$A$ é $3\times3$ com autovalores $1$, $2$, $2$ e $\dim E_2=1$. É diagonalizável?`, r`Conte os autovetores LI.`, [r`$\dim E_1+\dim E_2=1+1=2<3$.`], r`Não`),
      ex(r`Mostre que, numa matriz simétrica, autovetores de autovalores diferentes são ortogonais.`, r`Calcule $\lambda_1(v_1\cdot v_2)$ de dois jeitos.`, [r`$\lambda_1v_1\cdot v_2=(Av_1)\cdot v_2=v_1\cdot(A^Tv_2)=v_1\cdot(Av_2)=\lambda_2v_1\cdot v_2$.`, r`$(\lambda_1-\lambda_2)\,v_1\cdot v_2=0$ e $\lambda_1\ne\lambda_2$.`], r`$v_1\cdot v_2=0$`),
      ex(r`Se $A=PDP^{-1}$, mostre que $A+I=P(D+I)P^{-1}$.`, r`Escreva $I=PIP^{-1}$.`, [r`$PDP^{-1}+PIP^{-1}=P(D+I)P^{-1}$.`], r`Os autovalores de $A+I$ são os de $A$ mais $1$`),
    ],
  ],
  moreTopics: [],
};

export const diagonalizacaoAplicacoes: Lesson = {
  slug: "diagonalizacao-aplicacoes",
  title: "Diagonalização: Aplicações",
  summary: "Potências de matrizes, recorrências, cadeias de Markov, cônicas e sistemas de EDO.",
  goals: [
    "Calcular Aⁿ por diagonalização",
    "Resolver recorrências lineares",
    "Achar o estado de equilíbrio de uma cadeia de Markov",
    "Classificar cônicas pela matriz da forma quadrática",
  ],
  sections: [
    {
      id: "potencias",
      title: "Potências de matrizes e recorrências lineares",
      blocks: [
        {
          type: "text",
          text: r`Uma das aplicações mais diretas de $A = PDP^{-1}$ aparece quando você precisa calcular potências altas de uma matriz (como $A^{20}$ ou $A^n$) ou prever o estado futuro de um processo discreto $v_{n+1} = Av_n$ depois de muitos passos.`,
        },
        {
          type: "intuition",
          title: "Por que os termos do meio se cancelam?",
          text: r`Quando você multiplica $A$ por ela mesma, aparece $(PDP^{-1})(PDP^{-1}) = PD(P^{-1}P)DP^{-1}$. Como $P^{-1}P = I$, todo o miolo some e sobra $PD^2P^{-1}$! E elevar uma matriz diagonal $D$ à potência $n$ é imediato: você só eleva cada número da diagonal a $n$.`,
        },
        {
          type: "formula",
          title: "Potência de matriz diagonalizável",
          text: r`Se $A = P D P^{-1}$ com $D = \operatorname{diag}(\lambda_1, \dots, \lambda_k)$, então para qualquer inteiro $n \ge 1$: $$A^n = P D^n P^{-1}, \qquad \text{onde } D^n = \operatorname{diag}(\lambda_1^n, \dots, \lambda_k^n).$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando Aⁿ e resolvendo uma recorrência",
          open: true,
          statement: r`Calcule $A^n$ para $A=${m([2, 1], [1, 2])}$ e ache $(x_n,y_n)$ na recorrência $x_{n+1}=2x_n+y_n$, $y_{n+1}=x_n+2y_n$ partindo de $(x_0,y_0)=(1,0)$.`,
          understand: r`Primeiro diagonalizamos $A$ para obter $P, D$ e $P^{-1}$. Depois montamos $A^n = PD^nP^{-1}$, e por fim usamos $v_n = A^nv_0$ para obter a fórmula fechada da recorrência.`,
          steps: [
            r`**Diagonalize $A$:** o polinômio é $\lambda^2 - 4\lambda + 3 = 0$, com raízes $\lambda_1 = 3$ (autovetor $(1,1)$) e $\lambda_2 = 1$ (autovetor $(1,-1)$). Logo: $$P = ${m([1, 1], [1, -1])}, \qquad D = ${m([3, 0], [0, 1])}.$$`,
            r`**Calcule $P^{-1}$:** com $\det P = -1 - 1 = -2$, pela fórmula da inversa $2\times 2$: $$P^{-1} = \frac{1}{-2}${m([-1, -1], [-1, 1])} = \frac{1}{2}${m([1, 1], [1, -1])}.$$`,
            r`**Calcule $A^n = PD^nP^{-1}$:** primeiro multiplique $PD^n$ usando $D^n=${m(["3^n", 0], [0, 1])}$: $$PD^n = ${m([1, 1], [1, -1])}${m(["3^n", 0], [0, 1])} = ${m(["3^n", 1], ["3^n", -1])}.$$ Agora multiplique por $P^{-1}$: $$A^n = \frac{1}{2}${m(["3^n", 1], ["3^n", -1])}${m([1, 1], [1, -1])} = \frac{1}{2}${m(["3^n+1", "3^n-1"], ["3^n-1", "3^n+1"])}.$$`,
            r`**Aplique no vetor inicial $v_0=(1,0)$:** a recorrência é $v_{n+1}=Av_n$, então $v_n = A^n${m([1], [0])}$, que extrai exatamente a 1ª coluna de $A^n$: $$(x_n, y_n) = \left(\frac{3^n+1}{2},\ \frac{3^n-1}{2}\right).$$`,
          ],
          answer: r`$A^n=\frac12${m(["3^n+1", "3^n-1"], ["3^n-1", "3^n+1"])}$ e $(x_n,y_n)=\left(\frac{3^n+1}{2},\ \frac{3^n-1}{2}\right)$`,
          takeaway: r`Em $v_n = A^nv_0$, o maior autovalor em módulo domina o longo prazo: aqui $3^n$ supera $1^n$, fazendo a solução crescer na direção do autovetor $(1,1)$.`,
        },
        {
          type: "warning",
          text: r`Nunca tente calcular $A^n$ elevando cada entrada da matriz $A$ à potência $n$! Esse atalho só vale para matrizes **diagonais** ($D^n$).`,
        },
      ],
    },
    {
      id: "markov",
      title: "Cadeias de Markov e estado de equilíbrio",
      blocks: [
        {
          type: "text",
          text: r`Imagine dois aplicativos competindo por usuários mês a mês: uma porcentagem dos clientes do app 1 continua nele e o restante migra para o app 2, e vice-versa. Quando modelamos probabilidades de transição entre estados a cada passo, surge uma **cadeia de Markov**.`,
        },
        {
          type: "formula",
          title: "Matriz de transição e estado de equilíbrio",
          text: r`Uma **matriz de transição** $A$ tem entradas $\ge 0$ e **cada coluna somando $1$** ($a_{ij}$ é a probabilidade de passar do estado $j$ para o estado $i$). Toda matriz de transição tem $\lambda = 1$ como autovalor, e o **estado de equilíbrio** (ou estacionário) é o vetor $v$ que não muda mais de um passo para o outro: $$Av = v \quad\Longleftrightarrow\quad (A - I)v = 0, \qquad \text{com } v_i \ge 0 \text{ e } \sum v_i = 1.$$`,
        },
        {
          type: "intuition",
          title: "O que significa atingir o equilíbrio?",
          text: r`No equilíbrio, pessoas ainda podem trocar de estado, mas o fluxo que sai do estado 1 para o 2 fica igual ao fluxo que volta do 2 para o 1. Assim, as proporções totais da população permanecem constantes para sempre.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando o estado de equilíbrio",
          open: true,
          statement: r`Encontre o estado de equilíbrio da matriz de transição $A=${m([0.9, 0.2], [0.1, 0.8])}$.`,
          understand: r`Como sabemos que $\lambda = 1$ sempre é autovalor de uma matriz de transição, não precisamos calcular o polinômio característico: vamos direto para $(A - I)v = 0$ e ajustamos o vetor para somar $1$.`,
          steps: [
            r`**Monte o sistema $(A - I)v = 0$:** subtraia $1$ da diagonal principal: $$A - I = ${m([-0.1, 0.2], [0.1, -0.2])}.$$ A primeira equação é $-0.1x + 0.2y = 0 \implies 0.1x = 0.2y \implies x = 2y$.`,
            r`**Normalize para somar $1$ ($x+y=1$):** substituindo $x = 2y$, temos $$2y + y = 1 \implies 3y = 1 \implies y = \frac{1}{3}.$$ Logo, $x = 2\cdot\frac{1}{3} = \frac{2}{3}$.`,
          ],
          answer: r`$\left(\frac23,\ \frac13\right)$`,
          pitfalls: [
            r`Parar no autovetor inteiro $(2,1)$ e esquecer de dividir pela soma $2+1=3$ para que as coordenadas formem probabilidades somando $1$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Numa cadeia de Markov com matriz de transição $A$, você resolveu $(A - I)v = 0$ e encontrou o autovetor $v = (3, 1, 1)$. Qual é o estado de equilíbrio?`,
          options: [
            {
              label: r`$(3, 1, 1)$`,
              feedback: r`Esse é um autovetor de $\lambda = 1$, mas suas entradas somam $3+1+1 = 5$. Num vetor de equilíbrio, as probabilidades devem somar $1$.`,
            },
            {
              label: r`$(0.6,\ 0.2,\ 0.2)$`,
              correct: true,
              feedback: r`Correto! Dividindo $(3,1,1)$ pela soma total $3+1+1=5$, obtemos $(3/5, 1/5, 1/5) = (0.6, 0.2, 0.2)$, que continua sendo autovetor de $\lambda=1$ e agora soma $1$.`,
            },
            {
              label: r`$(0.5,\ 0.25,\ 0.25)$`,
              feedback: r`Você alterou a proporção entre as coordenadas; basta dividir cada entrada de $(3,1,1)$ pela soma $5$.`,
            },
          ],
        },
      ],
    },
    {
      id: "conicas",
      title: "Formas quadráticas e classificação de cônicas",
      blocks: [
        {
          type: "text",
          text: r`Quando uma equação de cônica traz um termo cruzado $bxy$ (como $5x^2 - 4xy + 8y^2 = 36$), a curva está inclinada em relação aos eixos $x$ e $y$, o que esconde sua forma geométrica. A diagonalização ortogonal gira os eixos exatamente para o ângulo da cônica, eliminando o termo $xy$.`,
        },
        {
          type: "formula",
          title: "Matriz simétrica de uma forma quadrática",
          text: r`$$ax^2 + bxy + cy^2 = ${m(["x", "y"])}${m(["a", "\\frac b2"], ["\\frac b2", "c"])}${m(["x"], ["y"])}$$ A matriz $A$ é **simétrica**: o coeficiente $b$ de $xy$ é dividido ao meio entre as duas posições fora da diagonal.`,
        },
        {
          type: "intuition",
          title: "O que a rotação de eixos revela",
          text: r`Como $A$ é simétrica, podemos escrever $A = QDQ^T$. Trocando as coordenadas para $\begin{bmatrix}x'\\y'\end{bmatrix} = Q^T\begin{bmatrix}x\\y\end{bmatrix}$ (uma rotação nos eixos principais dados pelos autovetores), o termo $xy$ some completamente e a equação vira $$\lambda_1 (x')^2 + \lambda_2 (y')^2 = k.$$`,
        },
        {
          type: "compare",
          title: "Classificação pelos sinais dos autovalores (para k > 0)",
          left: {
            label: "Autovalores não nulos",
            tone: "good",
            items: [
              r`**Mesmo sinal** ($\lambda_1, \lambda_2 > 0$): **Elipse** (ou círculo, se $\lambda_1 = \lambda_2$).`,
              r`**Sinais opostos** ($\lambda_1\lambda_2 < 0$): **Hipérbole**.`,
            ],
          },
          right: {
            label: "Pelo menos um autovalor zero",
            tone: "neutral",
            items: [
              r`**Um autovalor zero** (e outro $\ne 0$): caso **parabólico ou degenerado** (parábola se houver termos lineares, ou retas paralelas/reta única).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Classificando uma cônica rotacionada",
          open: true,
          statement: r`Classifique a cônica $5x^2 - 4xy + 8y^2 = 36$ e determine seus semieixos.`,
          understand: r`Montamos a matriz simétrica da parte quadrática (lembrando de dividir $-4$ por $2$), calculamos seus autovalores $\lambda_1,\lambda_2$ e escrevemos a equação nos eixos girados $(x',y')$.`,
          steps: [
            r`**Monte a matriz simétrica:** com $a=5$, $b=-4$ (logo $b/2 = -2$) e $c=8$: $$A = ${m([5, -2], [-2, 8])}.$$`,
            r`**Ache os autovalores:** usando o atalho $2\times 2$, $\operatorname{tr} A = 5+8 = 13$ e $\det A = 40 - 4 = 36$. Logo: $$\lambda^2 - 13\lambda + 36 = 0 \implies (\lambda - 4)(\lambda - 9) = 0.$$ Os autovalores são $\lambda_1 = 4$ e $\lambda_2 = 9$.`,
            r`**Reescreva nos eixos girados:** substituindo em $\lambda_1(x')^2 + \lambda_2(y')^2 = 36$ e dividindo tudo por $36$: $$4(x')^2 + 9(y')^2 = 36 \quad\Longrightarrow\quad \frac{(x')^2}{9} + \frac{(y')^2}{4} = 1.$$`,
          ],
          answer: r`Elipse de semieixos $3$ e $2$ (nos eixos girados)`,
          pitfalls: [
            r`Colocar o coeficiente $b$ inteiro fora da diagonal em vez de $b/2$: usar $-4$ em vez de $-2$ muda completamente o determinante e os autovalores.`,
          ],
        },
      ],
    },
    {
      id: "edo",
      title: "Sistemas de equações diferenciais lineares",
      blocks: [
        {
          type: "text",
          text: r`Em modelos de física, circuitos ou populações que interagem entre si, surgem sistemas acoplados da forma $x'(t) = Ax(t)$ (em que $x(t)$ é um vetor de funções). Quando $A$ tem termos fora da diagonal, não dá para integrar cada equação isoladamente porque $x_1'$ depende de $x_2$ e $x_2'$ depende de $x_1$.`,
        },
        {
          type: "intuition",
          title: "Desacoplando o sistema na base de autovetores",
          text: r`Substituindo $x(t) = Py(t)$ (com $A = PDP^{-1}$), o sistema vira $y' = Dy$. Como $D$ é diagonal, cada coordenada $y_i' = \lambda_i y_i$ se resolve sozinha dando $y_i(t) = c_i e^{\lambda_i t}$. Voltando para $x = Py$, cada autovetor $v_i$ contribui com um termo $e^{\lambda_i t}v_i$.`,
        },
        {
          type: "formula",
          title: "Solução geral de x' = Ax (para A diagonalizável)",
          text: r`Se $A$ ($n\times n$) possui $n$ autovetores LI $v_1,\dots,v_n$ com autovalores $\lambda_1,\dots,\lambda_n$, a solução geral do sistema $x'(t) = Ax(t)$ é: $$x(t) = c_1 e^{\lambda_1 t} v_1 + c_2 e^{\lambda_2 t} v_2 + \dots + c_n e^{\lambda_n t} v_n,$$ onde $c_1,\dots,c_n$ são constantes determinadas pelas condições iniciais $x(0)$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Resolvendo um sistema acoplado x' = Ax",
          open: true,
          statement: r`Encontre a solução geral do sistema $\begin{cases}x_1' = x_1 + 2x_2\\ x_2' = 2x_1 + x_2.\end{cases}$`,
          understand: r`Passamos o sistema para a forma $x'=Ax$, achamos os autovalores e autovetores de $A$, e montamos a combinação linear das soluções exponenciais $e^{\lambda_i t}v_i$.`,
          steps: [
            r`**Extraia a matriz $A$:** $$A = ${m([1, 2], [2, 1])}.$$`,
            r`**Ache os autovalores:** $\operatorname{tr} A = 2$ e $\det A = 1 - 4 = -3$, então $\lambda^2 - 2\lambda - 3 = 0 \implies \lambda_1 = 3$ e $\lambda_2 = -1$.`,
            r`**Ache os autovetores:** para $\lambda_1 = 3$, $A-3I=${m([-2, 2], [2, -2])}$ dá $x_1 = x_2 \implies v_1 = ${m([1], [1])}$. Para $\lambda_2 = -1$, $A+I=${m([2, 2], [2, 2])}$ dá $x_1 = -x_2 \implies v_2 = ${m([1], [-1])}$.`,
            r`**Monte a solução geral:** $$x(t) = c_1 e^{3t}${m([1], [1])} + c_2 e^{-t}${m([1], [-1])}.$$`,
          ],
          answer: r`$x(t) = c_1 e^{3t}(1,1) + c_2 e^{-t}(1,-1)$`,
          takeaway: r`Os sinais dos autovalores revelam a estabilidade sem precisar de gráfico: aqui $e^{-t}\to 0$, mas $e^{3t}$ cresce sem limite para $t\to\infty$ sempre que $c_1\ne 0$.`,
        },
        {
          type: "checkpoint",
          question: r`Num sistema $x'(t) = Ax(t)$ com $A$ diagonalizável, todos os autovalores de $A$ são negativos ($\lambda_i < 0$). O que acontece com qualquer solução $x(t)$ quando $t \to \infty$?`,
          options: [
            {
              label: r`$x(t) \to 0$ (todas as soluções decaem para a origem)`,
              correct: true,
              feedback: r`Isso mesmo! Como cada termo da solução geral tem $e^{\lambda_i t}$ com $\lambda_i < 0$, todas as exponenciais tendem a zero quando $t\to\infty$.`,
            },
            {
              label: r`$x(t)$ explode para o infinito`,
              feedback: r`Só explodiria se algum autovalor fosse positivo ($\lambda_i > 0$). Com $\lambda_i < 0$, $e^{\lambda_i t}$ decai para $0$.`,
            },
            {
              label: r`$x(t)$ permanece constante igual a $x(0)$`,
              feedback: r`Uma componente só fica constante quando $\lambda_i = 0$ ($e^{0\cdot t} = 1$). Para $\lambda_i < 0$, ela decai exponencialmente até zero.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calcule $D^5$ para $D=\operatorname{diag}(2,3)$.`, r`Eleve cada entrada.`, [r`$2^5=32$, $3^5=243$.`], r`$\operatorname{diag}(32,\ 243)$`),
      ex(r`Se $A=PDP^{-1}$, quanto vale $A^3$?`, r`Os $P^{-1}P$ do meio somem.`, [r`$PDP^{-1}PDP^{-1}PDP^{-1}=PD^3P^{-1}$.`], r`$PD^3P^{-1}$`),
      ex(r`Estado de equilíbrio de $${m([0.9, 0.2], [0.1, 0.8])}$.`, r`Autovetor de $\lambda=1$ com soma $1$.`, [r`$x=2y$ e $x+y=1$.`], r`$\left(\frac23,\frac13\right)$`),
      ex(r`Classifique a forma $x^2+y^2$.`, r`Matriz $I$.`, [r`Autovalores $1$ e $1$, positivos.`], r`Positiva definida ($x^2+y^2=1$ é um círculo)`),
      ex(r`Matriz da forma $3x^2+4xy+5y^2$.`, r`Divida o $4$ ao meio.`, [r`$\frac42=2$ fora da diagonal.`], r`$${m([3, 2], [2, 5])}$`),
    ],
    [
      ex(r`Calcule $A^n$ para $A=${m([2, 1], [1, 2])}$.`, r`$P=${m([1, 1], [1, -1])}$, $D=\operatorname{diag}(3,1)$.`, [r`$PD^nP^{-1}$.`], r`$\frac12${m(["3^n+1", "3^n-1"], ["3^n-1", "3^n+1"])}$`),
      ex(r`Calcule $A^{10}$ para $A=${m([1, 0], [0, -1])}$.`, r`Diagonal.`, [r`$1^{10}=1$, $(-1)^{10}=1$.`], r`$I$`),
      ex(r`Classifique $2xy=1$.`, r`Matriz $${m([0, 1], [1, 0])}$.`, [r`Autovalores $1$ e $-1$: $x'^2-y'^2=1$.`], r`Hipérbole`),
      ex(r`Classifique $x^2+4xy+y^2=1$.`, r`Matriz $${m([1, 2], [2, 1])}$.`, [r`Autovalores $3$ e $-1$: $3x'^2-y'^2=1$.`], r`Hipérbole`),
      ex(r`$x_{n+1}=2x_n+y_n$, $y_{n+1}=x_n+2y_n$, com $(x_0,y_0)=(1,0)$. Ache $(x_n,y_n)$.`, r`$A^n(1,0)$ é a primeira coluna de $A^n$.`, [r`Primeira coluna de $\frac12${m(["3^n+1", "3^n-1"], ["3^n-1", "3^n+1"])}$.`], r`$\left(\frac{3^n+1}{2},\ \frac{3^n-1}{2}\right)$`),
    ],
    [
      ex(r`A sequência de Fibonacci satisfaz $${m(["F_{n+1}"], ["F_n"])}=${m([1, 1], [1, 0])}${m(["F_n"], ["F_{n-1}"])}$. Quais os autovalores dessa matriz?`, r`$\lambda^2-\lambda-1=0$.`, [r`$\lambda=\frac{1\pm\sqrt5}{2}$.`], r`$\frac{1+\sqrt5}{2}$ (a razão áurea) e $\frac{1-\sqrt5}{2}$`),
      ex(r`Equilíbrio de $${m([0.8, 0.3], [0.2, 0.7])}$.`, r`$(A-I)v=0$ e soma $1$.`, [r`$-0.2x+0.3y=0\Rightarrow x=1.5y$.`, r`$2.5y=1$: $y=0.4$, $x=0.6$.`], r`$(0.6,\ 0.4)$`),
      ex(r`Classifique $5x^2-4xy+8y^2=36$.`, r`Autovalores de $${m([5, -2], [-2, 8])}$.`, [r`$\lambda=4,9$: $\frac{x'^2}{9}+\frac{y'^2}{4}=1$.`], r`Elipse`),
      ex(r`Calcule $A^{100}$ para $A=${m([1, 1], [0, 2])}$.`, r`$P=${m([1, 1], [0, 1])}$, $D=\operatorname{diag}(1,2)$.`, [r`$A^n=${m([1, "2^n"], [0, "2^n"])}${m([1, -1], [0, 1])}=${m([1, "2^n-1"], [0, "2^n"])}$.`], r`$${m([1, "2^{100}-1"], [0, "2^{100}"])}$`),
      ex(r`Uma matriz diagonalizável tem autovalores $1$ e $0.5$. O que acontece com $A^nx_0$ quando $n\to\infty$?`, r`$0.5^n\to0$.`, [r`$A^nx_0=c_1v_1+c_2(0.5)^nv_2\to c_1v_1$.`], r`Converge para a componente na direção do autovetor de $\lambda=1$`),
    ],
    [
      ex(r`Deduza a fórmula de Binet: $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$, com $\varphi,\psi=\frac{1\pm\sqrt5}{2}$.`, r`$F_n=a\varphi^n+b\psi^n$; use $F_0=0$ e $F_1=1$.`, [r`$a+b=0$ e $a\varphi+b\psi=1$.`, r`$a(\varphi-\psi)=1$ e $\varphi-\psi=\sqrt5$: $a=\frac1{\sqrt5}$, $b=-\frac1{\sqrt5}$.`], r`$F_n=\frac{\varphi^n-\psi^n}{\sqrt5}$`),
      ex(r`Encontre $B$ com $B^2=A=${m([5, 4], [4, 5])}$ e autovalores positivos.`, r`Diagonalize e tire a raiz dos autovalores.`, [r`Autovalores $9$ (com $(1,1)$) e $1$ (com $(1,-1)$).`, r`$B=P\operatorname{diag}(3,1)P^{-1}=\frac12${m([4, 2], [2, 4])}$.`], r`$B=${m([2, 1], [1, 2])}$`),
      ex(r`Resolva $x'=2x$, $y'=-y$.`, r`A matriz já é diagonal.`, [r`Cada equação se resolve sozinha.`], r`$x=c_1e^{2t}$, $y=c_2e^{-t}$`),
      ex(r`Resolva $x'=Ax$ com $A=${m([1, 2], [2, 1])}$.`, r`Autovalores $3$ e $-1$.`, [r`$\lambda=3$: $(1,1)$; $\lambda=-1$: $(1,-1)$.`], r`$x(t)=c_1e^{3t}(1,1)+c_2e^{-t}(1,-1)$`),
      ex(r`Classifique $x^2-2xy+y^2=0$.`, r`É um quadrado perfeito.`, [r`$(x-y)^2=0\Rightarrow y=x$. A matriz $${m([1, -1], [-1, 1])}$ tem autovalores $0$ e $2$.`], r`Degenerada: a reta $y=x$`),
    ],
  ],
  moreTopics: [],
};
