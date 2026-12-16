import type { Lesson } from "../types";

const r = String.raw;

export const algebra: Lesson = {
  slug: "algebra",
  title: "Álgebra básica",
  summary: "Potências, raízes, fatoração e frações: as contas de todo dia no Cálculo.",
  goals: [
    "Usar as regras de potências e raízes sem decorar casos",
    "Reconhecer produtos notáveis e fatorar",
    "Simplificar frações algébricas",
    "Racionalizar denominadores",
  ],
  sections: [
    {
      id: "por-que-algebra",
      title: "Por que revisar álgebra antes do Cálculo?",
      blocks: [
        {
          type: "text",
          text: r`Quase ninguém trava no Cálculo por causa da ideia de limite ou derivada em si. Na grande maioria das vezes, a conta para no meio por causa de um detalhe de álgebra básica: um sinal trocado no expoente, uma fração cortada onde não podia, ou uma expressão que precisava ser fatorada para sair do $\frac{0}{0}$.`,
        },
        {
          type: "intuition",
          title: "Álgebra é a língua em que o Cálculo escreve",
          text: r`Pense no Cálculo como quem dá as ordens do projeto (*"calcule o limite"*, *"derive esta função"*), enquanto a álgebra faz o trabalho pesado de simplificar a expressão até a resposta aparecer. Se você domina as quatro ferramentas desta aula, metade das contas de Cálculo 1 fica automática.`,
        },
        {
          type: "recipe",
          title: "Os 4 pilares desta aula",
          steps: [
            r`**Potências e raízes:** reescrever raízes e frações como expoentes (essencial para derivar e integrar rápido).`,
            r`**Produtos notáveis e fatoração:** transformar somas em produtos para poder simplificar expressões.`,
            r`**Frações algébricas:** saber o que pode e o que é proibido cancelar, além de somar frações com letras.`,
            r`**Racionalização:** usar o conjugado para sumir com raízes — o truque clássico dos limites com raiz.`,
          ],
        },
      ],
    },
    {
      id: "potencias-e-raizes",
      title: "Potências e raízes",
      blocks: [
        {
          type: "text",
          text: r`Toda regra de potência nasce de uma ideia só: para $n$ natural, $a^n$ significa multiplicar $a$ por ele mesmo $n$ vezes. Por isso, multiplicar potências de mesma base junta os fatores (soma os expoentes), e dividir cancela fatores (subtrai os expoentes).`,
        },
        {
          type: "formula",
          title: "Regras de potência e raiz (para a, b > 0)",
          text: r`$$a^m a^n=a^{m+n}\qquad \frac{a^m}{a^n}=a^{m-n}\qquad (a^m)^n=a^{mn}\qquad (ab)^n=a^nb^n$$ $$a^0=1\qquad a^{-n}=\frac{1}{a^n}\qquad a^{p/q}=\sqrt[q]{a^p}=\left(\sqrt[q]{a}\right)^p$$`,
        },
        {
          type: "intuition",
          title: "Por que expoente zero dá 1, negativo vira fração e fração vira raiz?",
          text: r`Os matemáticos definiram esses expoentes para que a regra $a^m a^n = a^{m+n}$ nunca quebre. Se $\frac{a^3}{a^3}=1$ e pela regra dá $a^{3-3}=a^0$, então $a^0$ **precisa** ser $1$. Da mesma forma, $a^2\cdot a^{-2}=a^0=1$ obriga $a^{-2}=\frac{1}{a^2}$. E $a^{1/2}\cdot a^{1/2}=a^{1/2+1/2}=a^1=a$ mostra que $a^{1/2}$ é o número que ao quadrado dá $a$, ou seja, $\sqrt{a}$.`,
        },
        {
          type: "compare",
          title: "Vale para produto/divisão vs. Proibido para soma/subtração",
          left: {
            label: "Funciona sempre",
            tone: "good",
            items: [
              r`Distribuir expoente na multiplicação: $(ab)^2 = a^2b^2$.`,
              r`Separar raiz na multiplicação ou divisão: $\sqrt{ab}=\sqrt a\,\sqrt b$ e $\sqrt{\dfrac{a}{b}}=\dfrac{\sqrt a}{\sqrt b}$.`,
              r`Trocar raiz por expoente fracionário: $\dfrac{1}{\sqrt x}=x^{-1/2}$.`,
            ],
          },
          right: {
            label: "Erro clássico (NÃO distribua!)",
            tone: "bad",
            items: [
              r`$(a+b)^2 \ne a^2+b^2$ — falta o termo do meio $2ab$!`,
              r`$\sqrt{a+b} \ne \sqrt a+\sqrt b$ — teste com números: $\sqrt{9+16}=\sqrt{25}=5$, nunca $3+4=7$.`,
              r`$(a+b)^{-1} \ne a^{-1}+b^{-1}$ — ou seja, $\dfrac{1}{a+b}\ne \dfrac{1}{a}+\dfrac{1}{b}$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Cuidado com parênteses e sinal: $-3^2 = -(3^2) = -9$, enquanto $(-3)^2 = (-3)(-3) = +9$. O expoente só pega o sinal de menos se houver parênteses em volta dele.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Reduzindo tudo à mesma base",
          open: true,
          statement: r`Simplifique $\dfrac{2^3\cdot 4^{-1}}{8^{1/3}}$.`,
          understand: r`As bases são $2$, $4$ e $8$. Como $4=2^2$ e $8=2^3$, podemos reescrever tudo na base $2$ para aplicar as regras de soma e subtração de expoentes.`,
          steps: [
            r`**Troque $4$ e $8$ por potências de $2$:**
$$4^{-1}=(2^2)^{-1}=2^{2\cdot(-1)}=2^{-2}, \qquad 8^{1/3}=(2^3)^{1/3}=2^{3\cdot\frac{1}{3}}=2^1.$$`,
            r`**Junte o numerador** somando os expoentes:
$$2^3\cdot 2^{-2}=2^{3+(-2)}=2^1.$$`,
            r`**Divida pelo denominador** subtraindo o expoente de baixo:
$$\frac{2^1}{2^1}=2^{1-1}=2^0=1.$$`,
          ],
          answer: r`$1$`,
          pitfalls: [
            r`Multiplicar os números de bases diferentes antes de igualar a base (como fazer $2^3\cdot 4^{-1}=8^2$, o que é falso).`,
          ],
          takeaway: r`Viu potências com bases como $4, 8, 9, 27$? Fatore as bases primeiro; quando tudo fica na mesma base, a conta vira soma e subtração.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Escrevendo raízes como potências (muito útil no Cálculo)",
          open: true,
          statement: r`Escreva $\dfrac{x\sqrt{x}}{x^{-1/2}}$ (para $x>0$) como uma única potência de $x$.`,
          understand: r`Em derivadas e integrais, você quase sempre troca raízes e denominadores por expoentes fracionários ou negativos antes de aplicar as regras.`,
          steps: [
            r`**Converta a raiz para expoente:** $\sqrt{x}=x^{1/2}$ e lembre que $x=x^1$.`,
            r`**Junte o numerador** somando os expoentes:
$$x^1\cdot x^{1/2}=x^{1+\frac{1}{2}}=x^{3/2}.$$`,
            r`**Subtraia o expoente do denominador** (atenção ao jogo de sinais com o $-1/2$!):
$$\frac{x^{3/2}}{x^{-1/2}}=x^{\frac{3}{2}-\left(-\frac{1}{2}\right)}=x^{\frac{3}{2}+\frac{1}{2}}=x^{4/2}=x^2.$$`,
          ],
          answer: r`$x^2$`,
          takeaway: r`Na divisão de potências, subtrair um expoente negativo equivale a somar: dividir por $x^{-1/2}$ é o mesmo que multiplicar por $x^{1/2}$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a forma simplificada de $(3x^{-2})^2$ (para $x\ne 0$)?`,
          options: [
            {
              label: r`$3x^{-4}$`,
              feedback: r`Quase! Você multiplicou bem os expoentes de $x$, mas esqueceu que o expoente $2$ de fora também eleva o coeficiente $3$: $3^2 = 9$.`,
            },
            {
              label: r`$9x^{-4}$`,
              correct: true,
              feedback: r`Isso mesmo! Aplicando $(ab)^2=a^2b^2$, temos $3^2\cdot(x^{-2})^2=9x^{-4}$ (ou $\dfrac{9}{x^4}$).`,
            },
            {
              label: r`$9x^0 = 9$`,
              feedback: r`Atenção: em $(x^{-2})^2$ nós **multiplicamos** os expoentes ($(-2)\cdot 2 = -4$), e não somamos ($-2+2=0$).`,
            },
          ],
        },
      ],
    },
    {
      id: "fatoracao",
      title: "Produtos notáveis e fatoração",
      blocks: [
        {
          type: "text",
          text: r`**Fatorar** é fazer o caminho inverso de expandir: transformar uma soma ou subtração em uma **multiplicação** de fatores menores. Por que isso importa tanto? Porque você só consegue descobrir raízes fácil e cancelar termos em frações quando a expressão está multiplicando.`,
        },
        {
          type: "formula",
          title: "Identidades para bater o olho e reconhecer",
          text: r`$$(a\pm b)^2=a^2\pm 2ab+b^2\qquad a^2-b^2=(a-b)(a+b)$$ $$a^3-b^3=(a-b)(a^2+ab+b^2)\qquad a^3+b^3=(a+b)(a^2-ab+b^2)$$`,
        },
        {
          type: "intuition",
          title: "Como ler a tabela nos dois sentidos",
          text: r`Da esquerda para a direita, você **expande** (abre os parênteses). Da direita para a esquerda, você **fatora** (fecha em produto). Repare que $a^2+b^2$ (soma de quadrados) **não** aparece na lista: nos números reais, $x^2+4$ não quebra em dois fatores do 1º grau.`,
        },
        {
          type: "recipe",
          title: "Ordem certa para fatorar qualquer expressão sem travar",
          steps: [
            r`**1. Fator comum em evidência:** sempre olhe primeiro se todos os termos compartilham um número ou letra. Ex.: $6x^2+9x=3x(2x+3)$.`,
            r`**2. Agrupamento (quando há 4 termos):** junte de dois em dois e coloque o fator comum de cada dupla. Ex.: $ax+ay+bx+by=a(x+y)+b(x+y)=(a+b)(x+y)$.`,
            r`**3. Produtos notáveis:** 2 termos com sinal de menos ($a^2-b^2$ ou $a^3-b^3$), 2 termos com cubos somados ($a^3+b^3$), ou 3 termos que formam quadrado perfeito ($a^2\pm 2ab+b^2$).`,
            r`**4. Trinômio $x^2+sx+p$:** procure dois números $m$ e $n$ tais que $m+n=s$ (soma) e $mn=p$ (produto) para escrever $(x+m)(x+n)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Fatorando em duas etapas",
          open: true,
          statement: r`Fatore completamente $2x^3-18x$.`,
          understand: r`Temos dois termos com potências de $x$ e coeficientes pares. Antes de tentar qualquer produto notável, verificamos se existe fator comum.`,
          steps: [
            r`**Coloque o fator comum em evidência:** os dois termos são divisíveis por $2$ e por $x$:
$$2x^3-18x = 2x(x^2-9).$$`,
            r`**Reconheça a diferença de quadrados** dentro dos parênteses ($9=3^2$):
$$x^2-9 = x^2-3^2 = (x-3)(x+3).$$`,
            r`**Junte tudo:** mantenha o $2x$ multiplicando na frente:
$$2x^3-18x = 2x(x-3)(x+3).$$`,
          ],
          answer: r`$2x(x-3)(x+3)$`,
          pitfalls: [
            r`Parar em $2x(x^2-9)$ e esquecer de fatorar $x^2-9$.`,
            r`Sumir com o fator comum $2x$ depois de colocá-lo em evidência (isso mudaria a expressão!).`,
          ],
          takeaway: r`Fator comum primeiro quase sempre revela uma diferença de quadrados ou um trinômio simples escondido lá dentro.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Trinômio por soma e produto",
          open: true,
          statement: r`Fatore $x^2-5x-14$.`,
          understand: r`Não há fator comum e $-14$ não é quadrado perfeito. Como o coeficiente de $x^2$ é $1$, procuramos dois números cuja soma seja $-5$ e cujo produto seja $-14$.`,
          steps: [
            r`**Analise os sinais pelo produto:** como o produto é $-14$ (negativo), os dois números têm **sinais opostos** (um positivo e um negativo).`,
            r`**Teste os divisores de $14$:** as opções para o par de módulos são $(1, 14)$ e $(2, 7)$. Para a soma dar $-5$, o maior em módulo deve ser negativo: $-7$ e $+2$.`,
            r`**Confira:** $(-7)+2=-5$ e $(-7)\cdot 2=-14$. Logo:
$$x^2-5x-14=(x-7)(x+2).$$`,
          ],
          answer: r`$(x-7)(x+2)$`,
          takeaway: r`Olhe primeiro para o sinal do produto $p$: se $p>0$, os dois números têm o mesmo sinal; se $p<0$, têm sinais contrários.`,
        },
      ],
    },
    {
      id: "fracoes",
      title: "Frações algébricas",
      blocks: [
        {
          type: "text",
          text: r`Frações com letras seguem exatamente a mesma lógica das frações numéricas, com um cuidado extra: nunca podemos dividir por zero. Por isso, sempre que você simplifica uma fração algébrica, precisa anotar quais valores de $x$ estavam proibidos no denominador original.`,
        },
        {
          type: "compare",
          title: "Quando PODE cancelar vs. Quando é PROIBIDO cancelar",
          left: {
            label: "Pode cortar (fatores multiplicando)",
            tone: "good",
            items: [
              r`$\dfrac{x(x+2)}{x}=x+2$ (para $x\ne 0$): o $x$ está multiplicando todo o numerador.`,
              r`$\dfrac{3(x-1)}{6(x-1)}=\dfrac{1}{2}$ (para $x\ne 1$): $(x-1)$ é fator em cima e embaixo.`,
            ],
          },
          right: {
            label: "Proibido cortar (termos somando)",
            tone: "bad",
            items: [
              r`$\dfrac{x+2}{x}\ne 2$: o $x$ está **somando** no numerador, não multiplicando.`,
              r`$\dfrac{x^2+1}{x^2+3}\ne \dfrac{1}{3}$: $x^2$ não é fator comum em cima nem embaixo.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Só existe uma regra de ouro para cortar em frações: **fatore primeiro, cancele depois**. Se ainda houver soma ou subtração solta fora de parênteses no numerador ou denominador, não corte nada.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Simplificando uma fração algébrica",
          open: true,
          statement: r`Simplifique $\dfrac{x^2-1}{x^2+2x+1}$.`,
          understand: r`Não podemos cortar $x^2$ direto porque há somas e subtrações. Precisamos fatorar numerador e denominador separadamente e só então cancelar fatores iguais.`,
          steps: [
            r`**Fatore o numerador** usando diferença de quadrados ($1=1^2$):
$$x^2-1=(x-1)(x+1).$$`,
            r`**Fatore o denominador** reconhecendo o quadrado perfeito:
$$x^2+2x+1=(x+1)^2=(x+1)(x+1).$$`,
            r`**Cancele um fator $(x+1)$** de cima com um de baixo (exigindo $x+1\ne 0$, isto é, $x\ne -1$):
$$\frac{(x-1)\cancel{(x+1)}}{(x+1)\cancel{(x+1)}}=\frac{x-1}{x+1}.$$`,
          ],
          answer: r`$\dfrac{x-1}{x+1}$, com $x\ne -1$`,
          pitfalls: [
            r`Cancelar $x^2$ com $x^2$ e deixar $\dfrac{-1}{2x+1}$ — isso é errado porque $x^2$ está subtraindo/somando.`,
          ],
          takeaway: r`A restrição $x\ne -1$ continua valendo mesmo depois do corte, porque na fração original $x=-1$ zerava o denominador.`,
        },
        {
          type: "recipe",
          title: "Como somar ou subtrair frações algébricas",
          steps: [
            r`**Fatore os denominadores** se ainda não estiverem fatorados.`,
            r`**Monte o denominador comum:** pegue cada fator diferente que aparece, com o maior expoente (quando não têm nada em comum, é só multiplicar os dois denominadores).`,
            r`**Ajuste os numeradores:** multiplique em cima e embaixo de cada fração pelo que falta para completar o denominador comum.`,
            r`**Junte os numeradores** sobre o denominador único — cuidado redobrado com sinais de menos na frente de parênteses!`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 6 — Subtraindo duas frações com denominadores diferentes",
          open: true,
          statement: r`Escreva $\dfrac{2}{x-1}-\dfrac{1}{x+1}$ como uma única fração (para $x\ne 1$ e $x\ne -1$).`,
          understand: r`Os denominadores $(x-1)$ e $(x+1)$ não têm fatores em comum, então o denominador comum será o produto $(x-1)(x+1)$.`,
          steps: [
            r`**Complete cada fração** multiplicando em cima e embaixo pelo denominador da outra:
$$\frac{2(x+1)}{(x-1)(x+1)}-\frac{1(x-1)}{(x-1)(x+1)}.$$`,
            r`**Junte os numeradores** usando parênteses para não errar o sinal do $-1$:
$$\frac{2(x+1)-(x-1)}{(x-1)(x+1)}=\frac{2x+2-x+1}{(x-1)(x+1)}.$$`,
            r`**Simplifique o numerador** juntando termos semelhantes:
$$\frac{x+3}{(x-1)(x+1)}.$$`,
          ],
          answer: r`$\dfrac{x+3}{(x-1)(x+1)}$ (ou $\dfrac{x+3}{x^2-1}$), com $x\ne\pm 1$`,
          pitfalls: [
            r`Escrever $2x+2-x-1$ no segundo passo: o sinal de menos antes de $(x-1)$ inverte **os dois** sinais lá dentro, virando $-x+1$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual destas simplificações está correta (para $x\ne 0$)?`,
          options: [
            {
              label: r`$\dfrac{x+2}{x}=2$`,
              feedback: r`Não pode! No numerador $x+2$, o $x$ está **somando** com o $2$, não multiplicando. Se testar $x=1$, dá $\frac{3}{1}=3$, e não $2$.`,
            },
            {
              label: r`$\dfrac{x^2+2x}{x}=x+2$`,
              correct: true,
              feedback: r`Perfeito! Colocando $x$ em evidência em cima, fica $\dfrac{x(x+2)}{x}$. Agora o $x$ está multiplicando, então pode cancelar (com $x\ne 0$), sobrando $x+2$.`,
            },
            {
              label: r`$\dfrac{x^2+2}{x}=x+2$`,
              feedback: r`Cuidado: dividindo termo a termo por $x$, você teria $\dfrac{x^2}{x}+\dfrac{2}{x}=x+\dfrac{2}{x}$, e não $x+2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "racionalizacao",
      title: "Racionalização",
      blocks: [
        {
          type: "text",
          text: r`Racionalizar significa eliminar uma raiz quadrada do denominador (ou, no Cálculo, do numerador) sem alterar o valor da fração — multiplicando em cima e embaixo pelo mesmo número diferente de zero.`,
        },
        {
          type: "formula",
          title: "Os dois casos principais",
          text: r`$$\text{Raiz isolada:}\quad \frac{k}{\sqrt a}=\frac{k\sqrt a}{a}\qquad\qquad \text{Soma ou diferença:}\quad \frac{k}{\sqrt a\mp\sqrt b}=\frac{k(\sqrt a\pm\sqrt b)}{a-b}$$`,
        },
        {
          type: "intuition",
          title: "Por que o conjugado funciona?",
          text: r`Se você tentar multiplicar $\sqrt5-\sqrt2$ por ele mesmo, aparece um termo cruzado $-2\sqrt{10}$ e a raiz não vai embora. Já multiplicando pelo **conjugado** (mesmos termos, trocando só o sinal do meio: $\sqrt5+\sqrt2$), você cai na diferença de quadrados $(A-B)(A+B)=A^2-B^2$. Cada raiz é elevada ao quadrado sozinha e desaparece!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 7 — Racionalizando com o conjugado",
          open: true,
          statement: r`Racionalize $\dfrac{6}{\sqrt5-\sqrt2}$.`,
          understand: r`O denominador tem uma subtração de duas raízes quadradas. O conjugado de $\sqrt5-\sqrt2$ é $\sqrt5+\sqrt2$.`,
          steps: [
            r`**Multiplique numerador e denominador pelo conjugado** $\sqrt5+\sqrt2$:
$$\frac{6}{\sqrt5-\sqrt2}\cdot\frac{\sqrt5+\sqrt2}{\sqrt5+\sqrt2}.$$`,
            r`**Aplique $(A-B)(A+B)=A^2-B^2$ no denominador:**
$$(\sqrt5)^2-(\sqrt2)^2=5-2=3.$$`,
            r`**Simplifique a fração resultante** dividindo o $6$ de cima pelo $3$ de baixo (deixe o $6$ fatorado em cima para enxergar o corte!):
$$\frac{6(\sqrt5+\sqrt2)}{3}=2(\sqrt5+\sqrt2).$$`,
          ],
          answer: r`$2(\sqrt5+\sqrt2)$`,
          takeaway: r`Não distribua o numerador logo de cara: muitas vezes o denominador vira um número simples que cancela com o fator de fora.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 8 — Racionalizando o numerador (a cara dos limites no Cálculo)",
          open: true,
          statement: r`Simplifique $\dfrac{\sqrt{x+4}-2}{x}$ para $x\ne 0$ (e $x\ge -4$), eliminando a raiz do numerador.`,
          understand: r`Em Cálculo 1, se você jogar $x=0$ nessa fração, dá $\frac{\sqrt4-2}{0}=\frac{0}{0}$. Multiplicando pelo conjugado do **numerador**, fazemos o fator $x$ aparecer em cima para cancelar com o $x$ de baixo.`,
          steps: [
            r`**Multiplique em cima e embaixo pelo conjugado do numerador** $\sqrt{x+4}+2$:
$$\frac{\sqrt{x+4}-2}{x}\cdot\frac{\sqrt{x+4}+2}{\sqrt{x+4}+2}.$$`,
            r`**Use $(A-B)(A+B)=A^2-B^2$ em cima** (e mantenha o denominador fatorado):
$$\frac{(\sqrt{x+4})^2-2^2}{x(\sqrt{x+4}+2)}=\frac{(x+4)-4}{x(\sqrt{x+4}+2)}=\frac{x}{x(\sqrt{x+4}+2)}.$$`,
            r`**Cancele o fator $x$** (como $x\ne 0$):
$$\frac{1}{\sqrt{x+4}+2}.$$`,
          ],
          answer: r`$\dfrac{1}{\sqrt{x+4}+2}$, para $x\ge -4$ e $x\ne 0$`,
          pitfalls: [
            r`Distribuir o $x$ no denominador virando $x\sqrt{x+4}+2x$: isso só esconde o $x$ que você queria cancelar!`,
          ],
          takeaway: r`No Cálculo, você vai usar exatamente esse truque para destravar limites $\frac{0}{0}$ com raiz quadrada: racionalize a parte que tem a raiz e deixe a outra parte quietinha para cancelar no final.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Simplifique $\dfrac{2^5\cdot 2^{-3}}{2^{-1}}$.`,
        hint: r`Some os expoentes de cima e subtraia o de baixo.`,
        steps: [r`$2^{5-3-(-1)}=2^3$.`],
        answer: r`$8$`,
      },
      {
        statement: r`Calcule $27^{2/3}+16^{-1/2}$.`,
        hint: r`Primeiro a raiz, depois a potência.`,
        steps: [
          r`$27^{2/3}=(\sqrt[3]{27})^2=3^2=9$.`,
          r`$16^{-1/2}=\dfrac{1}{\sqrt{16}}=\dfrac14$.`,
        ],
        answer: r`$\dfrac{37}{4}$`,
      },
      {
        statement: r`Desenvolva $(2x-3)^2$.`,
        hint: r`Quadrado da diferença.`,
        steps: [r`$(2x)^2-2\cdot 2x\cdot 3+3^2$.`],
        answer: r`$4x^2-12x+9$`,
      },
      {
        statement: r`Fatore $x^2-5x+6$.`,
        hint: r`Dois números com soma $5$ e produto $6$.`,
        steps: [r`$2+3=5$ e $2\cdot3=6$, então $x^2-5x+6=(x-2)(x-3)$.`],
        answer: r`$(x-2)(x-3)$`,
      },
    ],
    [
      {
        statement: r`Simplifique $\dfrac{x^2-9}{x^2+6x+9}$.`,
        hint: r`Em cima, diferença de quadrados; embaixo, quadrado perfeito.`,
        steps: [r`$\dfrac{(x-3)(x+3)}{(x+3)^2}$. Cancele um $x+3$.`],
        answer: r`$\dfrac{x-3}{x+3}$, com $x\ne -3$`,
      },
      {
        statement: r`Racionalize $\dfrac{4}{3-\sqrt5}$.`,
        hint: r`Conjugado: $3+\sqrt5$.`,
        steps: [
          r`Embaixo: $9-5=4$. Em cima: $4(3+\sqrt5)$.`,
          r`O $4$ cancela.`,
        ],
        answer: r`$3+\sqrt5$`,
      },
      {
        statement: r`Simplifique $\dfrac{\frac1x-\frac1y}{x-y}$, com $x\ne y$.`,
        hint: r`Junte a fração de cima e repare que $y-x=-(x-y)$.`,
        steps: [
          r`$\dfrac1x-\dfrac1y=\dfrac{y-x}{xy}=\dfrac{-(x-y)}{xy}$.`,
          r`Dividir por $x-y$ cancela esse fator.`,
        ],
        answer: r`$-\dfrac{1}{xy}$`,
      },
    ],
    [
      {
        statement: r`Fatore completamente $x^4-16$.`,
        hint: r`Diferença de quadrados duas vezes.`,
        steps: [
          r`$x^4-16=(x^2-4)(x^2+4)$.`,
          r`$x^2-4=(x-2)(x+2)$. Já $x^2+4$ não fatora nos reais.`,
        ],
        answer: r`$(x-2)(x+2)(x^2+4)$`,
      },
      {
        statement: r`Simplifique $\sqrt{50}+\sqrt{18}-\sqrt8$.`,
        hint: r`Tire o maior quadrado perfeito de cada raiz.`,
        steps: [r`$5\sqrt2+3\sqrt2-2\sqrt2$.`],
        answer: r`$6\sqrt2$`,
      },
      {
        statement: r`Simplifique $\dfrac{x^3-1}{x^2-1}$.`,
        hint: r`Diferença de cubos em cima.`,
        steps: [
          r`$x^3-1=(x-1)(x^2+x+1)$ e $x^2-1=(x-1)(x+1)$.`,
          r`Cancele $x-1$.`,
        ],
        answer: r`$\dfrac{x^2+x+1}{x+1}$, com $x\ne 1$ e $x\ne -1$`,
      },
    ],
    [
      {
        statement: r`Racionalize $\dfrac{1}{\sqrt[3]{2}-1}$.`,
        hint: r`Use $a^3-b^3=(a-b)(a^2+ab+b^2)$ com $a=\sqrt[3]2$ e $b=1$.`,
        steps: [
          r`Multiplique em cima e embaixo por $\sqrt[3]4+\sqrt[3]2+1$.`,
          r`Embaixo fica $(\sqrt[3]2)^3-1^3=2-1=1$.`,
        ],
        answer: r`$\sqrt[3]4+\sqrt[3]2+1$`,
      },
      {
        statement: r`Se $x+\dfrac1x=3$, calcule $x^2+\dfrac1{x^2}$ e $x^3+\dfrac1{x^3}$.`,
        hint: r`Eleve a igualdade ao quadrado e ao cubo.`,
        steps: [
          r`$\left(x+\frac1x\right)^2=x^2+2+\frac1{x^2}=9$, logo $x^2+\frac1{x^2}=7$.`,
          r`$\left(x+\frac1x\right)^3=x^3+\frac1{x^3}+3\left(x+\frac1x\right)$, então $27=x^3+\frac1{x^3}+9$.`,
        ],
        answer: r`$7$ e $18$`,
      },
      {
        statement: r`Escreva $\sqrt{7+4\sqrt3}$ sem a raiz de fora.`,
        hint: r`Procure $(a+b\sqrt3)^2=7+4\sqrt3$.`,
        steps: [
          r`$(a+b\sqrt3)^2=a^2+3b^2+2ab\sqrt3$. Queremos $a^2+3b^2=7$ e $ab=2$.`,
          r`$a=2$ e $b=1$ servem: $(2+\sqrt3)^2=4+3+4\sqrt3$.`,
        ],
        answer: r`$2+\sqrt3$`,
      },
    ],
  ],
  moreTopics: [],
};
