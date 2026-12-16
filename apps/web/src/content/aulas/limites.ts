import { LIMITES_EXTRAS, withExtras } from "./exercicios-extras";
import type { Lesson } from "./types";

const r = String.raw;

const base: Lesson = {
  slug: "limites",
  title: "Limites",
  summary: "Para onde a função vai quando x chega perto de um ponto.",
  goals: [
    "Entender o que um limite diz sobre o gráfico",
    "Resolver indeterminações fatorando e racionalizando",
    "Calcular limites no infinito e achar assíntotas",
    "Decidir se uma função é contínua",
  ],
  sections: [
    {
      id: "a-ideia",
      title: "A ideia de limite",
      blocks: [
        {
          type: "text",
          text: r`Na matemática básica, você quase sempre calcula o valor de uma função **em** um ponto: troca $x$ por $2$ e lê $f(2)$. Mas no Cálculo surge uma pergunta diferente: **o que acontece com $f(x)$ quando $x$ chega bem perto de $a$, sem precisar encostar em $a$?** É isso que o limite mede — e ele é a base de derivadas, integrais e velocidade instantânea.`,
        },
        {
          type: "intuition",
          title: "Esqueça o ponto, olhe para a vizinhança",
          text: r`Imagine uma estrada com um buraco bem no quilômetro $2$. Mesmo sem conseguir pisar exatamente no km $2$, alguém que vem pelo km $1{,}999$ e alguém que vem pelo km $2{,}001$ apontam para a **mesma altura** no mapa. O limite pergunta exatamente para onde os vizinhos estão convergindo — pouco importa se há um furo ou um ponto deslocado exatamente em $x=a$.`,
        },
        {
          type: "formula",
          title: "Notação de limite",
          text: r`$$\lim_{x\to a}f(x)=L$$ Lê-se: *"o limite de $f(x)$ quando $x$ tende a $a$ é $L$"*. Aqui, **$x\to a$** significa que $x$ se aproxima de $a$ por valores diferentes de $a$ ($x\ne a$), enquanto **$L$** é o único número real de que $f(x)$ se aproxima cada vez mais.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Olhando através de um furo",
          open: true,
          statement: r`Estude o comportamento de $f(x)=\dfrac{x^2-4}{x-2}$ quando $x$ tende a $2$.`,
          understand: r`Se substituirmos $x=2$ direto, obtemos $\frac{0}{0}$, o que não define número algum ($f(2)$ não existe). Porém, o limite não usa $x=2$, e sim valores próximos de $2$, onde $x-2\ne 0$.`,
          steps: [
            r`**Fatore o numerador** usando diferença de quadrados ($a^2-b^2=(a-b)(a+b)$): $$x^2-4=(x-2)(x+2).$$`,
            r`**Simplifique para $x\ne 2$:** como no limite $x$ apenas se aproxima de $2$ sem ser igual a $2$, podemos cancelar o fator $(x-2)$: $$\frac{(x-2)(x+2)}{x-2}=x+2 \quad (x\ne 2).$$`,
            r`**Agora avalie a tendência:** quando $x$ chega perto de $2$, $x+2$ chega perto de $2+2=4$.`,
          ],
          answer: r`$\displaystyle\lim_{x\to 2}\frac{x^2-4}{x-2}=4$`,
          takeaway: r`O fato de $f(2)$ não existir não impede o limite em $x=2$ de existir e valer $4$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Reta y igual a x mais 2 com um furo no ponto (2, 4).",
            caption: "Há um furo em x = 2, mas os dois lados da curva apontam para y = 4: o limite existe e vale 4.",
            x: [-2, 5],
            y: [-1, 7],
            curves: [{ f: (x) => x + 2, label: "y = (x² − 4)/(x − 2)", color: 1 }],
            points: [{ x: 2, y: 4, open: true, label: "(2, 4)" }],
          },
        },
        {
          type: "compare",
          title: "Não confunda: valor no ponto f(a) vs. limite em a",
          left: {
            label: "Valor da função f(a)",
            tone: "neutral",
            items: [
              r`Olha **exclusivamente** para $x=a$.`,
              r`Se houver divisão por zero em $a$, $f(a)$ simplesmente não existe.`,
              r`Em funções por partes, um único ponto pode estar "pulado" para outra altura.`,
            ],
          },
          right: {
            label: "Limite quando x tende a a",
            tone: "good",
            items: [
              r`Olha **apenas** para os valores de $x$ ao redor de $a$ ($x\ne a$).`,
              r`Pode existir mesmo quando $f(a)$ não existe.`,
              r`Ignora completamente um ponto isolado fora da curva.`,
            ],
          },
        },
      ],
    },
    {
      id: "laterais",
      title: "Limites laterais",
      blocks: [
        {
          type: "text",
          text: r`Na reta real, existem duas direções para se aproximar de um número $a$: vindo por valores menores que $a$ (**pela esquerda**, denotado por $x\to a^-$) e vindo por valores maiores que $a$ (**pela direita**, denotado por $x\to a^+$).`,
        },
        {
          type: "intuition",
          title: "Os dois lados precisam combinar o encontro",
          text: r`Imagine duas formigas caminhando sobre o gráfico rumo a $x=a$, uma vindo da esquerda e outra da direita. Se uma chega na altura $2$ e a outra chega na altura $5$, elas não se encontram — há um degrau no gráfico e o limite bilateral **não existe**.`,
        },
        {
          type: "formula",
          title: "Critério de existência pelos limites laterais",
          text: r`$$\lim_{x\to a}f(x)=L \iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$$ O limite só existe se os dois limites laterais existirem, forem finitos e derem o **mesmo** número $L$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Quando esquerda e direita discordam",
          open: true,
          statement: r`Verifique se existe $\displaystyle\lim_{x\to 0}\frac{|x|}{x}$.`,
          understand: r`A função tem um módulo $|x|$, cujo sinal muda justamente quando $x$ atravessa o zero. Por isso, somos obrigados a calcular os dois limites laterais separadamente.`,
          steps: [
            r`**Limite pela direita ($x\to 0^+$):** aqui $x>0$, então pela definição de módulo temos $|x|=x$. Logo: $$\lim_{x\to 0^+}\frac{|x|}{x}=\lim_{x\to 0^+}\frac{x}{x}=\lim_{x\to 0^+}1=1.$$`,
            r`**Limite pela esquerda ($x\to 0^-$):** aqui $x<0$, então $|x|=-x$. Logo: $$\lim_{x\to 0^-}\frac{|x|}{x}=\lim_{x\to 0^-}\frac{-x}{x}=\lim_{x\to 0^-}(-1)=-1.$$`,
            r`**Compare os dois resultados:** como $1\ne -1$, os limites laterais são diferentes.`,
          ],
          answer: r`O limite não existe`,
          pitfalls: [
            r`Achar que $\frac{|x|}{x}$ sempre simplifica para $1$: só vale $1$ quando $x>0$; para $x<0$, vale $-1$.`,
          ],
          takeaway: r`Lados diferentes dão salto no gráfico; basta $L^-\ne L^+$ para concluir que o limite não existe.`,
        },
        {
          type: "recipe",
          title: "Quando você deve abrir o limite em laterais?",
          steps: [
            r`**Há módulo $|g(x)|$:** o sinal dentro do módulo muda onde $g(x)=0$.`,
            r`**Função definida por partes:** no ponto exato em que a lei de formação muda (ex.: $x<1$ e $x\ge 1$).`,
            r`**Divisão por zero ($k/0$ com $k\ne 0$):** os sinais à esquerda e à direita decidem se vai para $+\infty$ ou $-\infty$.`,
          ],
        },
        {
          type: "warning",
          text: r`Cuidado com a notação: $x\to 2^-$ **não** significa "$x$ vai para $-2$". O sinal de menos em cima quer dizer "um pouco menor que $2$" (como $1{,}99$), assim como $2^+$ quer dizer "um pouco maior que $2$" (como $2{,}01$).`,
        },
      ],
    },
    {
      id: "calculando",
      title: "Como calcular",
      blocks: [
        {
          type: "text",
          text: r`Você não precisa fazer tabela de números toda vez que calcula um limite. Para funções bem-comportadas (polinômios, raízes, exponenciais e trigonométricas fora de problemas de domínio), o primeiro passo é sempre o mais simples: **substituir $x=a$**. O que acontece depois depende do resultado dessa tentativa.`,
        },
        {
          type: "recipe",
          title: "Roteiro prático para resolver qualquer limite em um ponto",
          steps: [
            r`**Substitua $x=a$ diretamente:** se sair um número real definido, acabou — esse número já é o limite.`,
            r`**Se sair $\dfrac{0}{0}$ (indeterminação):** há um fator $(x-a)$ escondido zerando em cima e embaixo. Use álgebra para revelá-lo e cancelá-lo, depois substitua de novo.`,
            r`**Se sair $\dfrac{k}{0}$ com $k\ne 0$:** não tente fatorar para cancelar, porque não há fator comum! O módulo vai explodir para $\infty$ (veremos na próxima seção).`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Polinômio sobre polinômio:** **fatore** (fator comum, diferença de quadrados, soma e produto ou Briot-Ruffini) e cancele o termo $(x-a)$.`,
            r`**Raiz quadrada no numerador ou denominador:** **racionalize** multiplicando em cima e embaixo pelo conjugado, usando $(A-B)(A+B)=A^2-B^2$ para sumir com a raiz.`,
            r`**Fração dentro de fração:** tire o MMC e junte tudo em uma fração só antes de tentar cancelar.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Destravando um 0/0 com o conjugado",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{x\to 4}\frac{\sqrt{x}-2}{x-4}$.`,
          understand: r`Ao substituir $x=4$, obtemos $\frac{\sqrt{4}-2}{4-4}=\frac{0}{0}$. Como há uma raiz quadrada subtraída de um número, vamos multiplicar pelo conjugado $\sqrt{x}+2$ para fazer aparecer $x-4$ no numerador.`,
          steps: [
            r`**Multiplique em cima e embaixo pelo conjugado** $\sqrt{x}+2$ (isso equivale a multiplicar por $1$, sem alterar a fração): $$\frac{\sqrt{x}-2}{x-4}\cdot\frac{\sqrt{x}+2}{\sqrt{x}+2}.$$`,
            r`**Aplique a diferença de quadrados no numerador** e **mantenha o denominador fatorado** (não faça distributiva embaixo, senão você esconde o $(x-4)$!): $$\frac{(\sqrt{x})^2-2^2}{(x-4)(\sqrt{x}+2)}=\frac{x-4}{(x-4)(\sqrt{x}+2)}.$$`,
            r`**Cancele $(x-4)$** (já que $x\ne 4$) e substitua $x=4$ no que sobrou: $$\lim_{x\to 4}\frac{1}{\sqrt{x}+2}=\frac{1}{\sqrt{4}+2}=\frac{1}{2+2}.$$`,
          ],
          answer: r`$\dfrac{1}{4}$`,
          pitfalls: [
            r`Distribuir $(x-4)(\sqrt{x}+2)$ no denominador e depois não enxergar o fator $(x-4)$ para cancelar.`,
            r`Multiplicar só o numerador pelo conjugado e esquecer de multiplicar o denominador também.`,
          ],
          takeaway: r`Na racionalização, só expanda o lado onde está o par conjugado; deixe o outro lado quieto esperando o cancelamento.`,
        },
        {
          type: "compare",
          title: "Não confunda 0/0 com k/0",
          left: {
            label: "Indeterminação 0/0",
            tone: "neutral",
            items: [
              r`Quer dizer **"ainda não dá para saber"** — o limite pode dar $0$, $5$, $-1/4$ ou até não existir.`,
              r`O numerador e o denominador brigam para zerar juntos.`,
              r`Exige manipulação algébrica (fatorar, racionalizar, MMC).`,
            ],
          },
          right: {
            label: "Quociente k/0 (com k ≠ 0)",
            tone: "bad",
            items: [
              r`**Não** é indeterminação: o valor absoluto explode para $\infty$.`,
              r`Não adianta fatorar porque o numerador não zera em $a$.`,
              r`Analise os limites laterais para saber o sinal ($+\infty$ ou $-\infty$).`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Ao substituir $x=3$ em $\displaystyle\lim_{x\to 3}\frac{x^2-9}{x-3}$, você encontra $\dfrac{0}{0}$. O que você deve concluir?`,
          options: [
            {
              label: r`O limite vale $0$, porque o numerador zerou`,
              feedback: r`Não! O denominador também zerou, então há uma disputa entre cima e baixo. Só depois de cancelar $(x-3)$ descobrimos o valor real (que aqui é $6$).`,
            },
            {
              label: r`É uma indeterminação: precisamos fatorar e cancelar o termo que zera`,
              correct: true,
              feedback: r`Exato! $\frac{0}{0}$ é um sinal para manipular a expressão: fatorando $x^2-9=(x-3)(x+3)$ e cancelando $(x-3)$, sobra $x+3\to 6$.`,
            },
            {
              label: r`O limite não existe, porque nunca se divide por zero`,
              feedback: r`No limite, $x$ nunca é igual a $3$, apenas se aproxima de $3$. Por isso $(x-3)$ pode ser cancelado antes da substituição final.`,
            },
          ],
        },
      ],
    },
    {
      id: "infinito",
      title: "Infinito e assíntotas",
      blocks: [
        {
          type: "text",
          text: r`O símbolo $\infty$ aparece nos limites em duas situações opostas: quando o resultado **explode** perto de um ponto finito $x=a$, ou quando fazemos o próprio **$x$ crescer sem parar** ($x\to+\infty$ ou $x\to-\infty$) para descobrir o comportamento nas pontas do gráfico. Cada caso desenha um tipo de reta guia, chamada **assíntota**.`,
        },
        {
          type: "formula",
          title: "Assíntota vertical vs. Assíntota horizontal",
          text: r`- **Assíntota vertical ($x=a$):** acontece quando pelo menos um dos limites laterais em $a$ vai para $+\infty$ ou $-\infty$ (o caso típico de $\frac{k}{0}$ com $k\ne 0$).
- **Assíntota horizontal ($y=L$):** acontece quando $\displaystyle\lim_{x\to+\infty}f(x)=L$ ou $\displaystyle\lim_{x\to-\infty}f(x)=L$, onde $L$ é um número finito.`,
        },
        {
          type: "intuition",
          title: "Quem manda quando x vai para o infinito?",
          text: r`Teste na cabeça $x=1\,000\,000$ no polinômio $3x^2-x+5$. O termo $3x^2$ vale $3\cdot 10^{12}$, enquanto $-x$ vale só $-10^6$ e $+5$ não muda nada. Quando $x\to\pm\infty$, **apenas o termo de maior grau** importa; os termos menores encolhem na comparação.`,
        },
        {
          type: "formula",
          title: "Polinômio sobre polinômio com x → ±∞",
          text: r`Divida numerador e denominador pela maior potência de $x$ do **denominador** (ou compare os graus diretamente):
- **Graus iguais:** o limite é a razão dos coeficientes principais.
- **Grau maior embaixo:** o denominador vence e o limite é **$0$**.
- **Grau maior em cima:** o numerador vence e o limite vai para **$+\infty$** ou **$-\infty$** (olhe o sinal).`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de (2x + 1)/(x − 1), com assíntota vertical em x igual a 1 e horizontal em y igual a 2.",
            caption: "Em x = 1 o denominador zera e a função explode (assíntota vertical). Nos extremos x → ±∞ a curva se encosta em y = 2 (assíntota horizontal).",
            x: [-6, 8],
            y: [-5, 9],
            curves: [
              { f: (x) => (2 * x + 1) / (x - 1), label: "y = (2x + 1)/(x − 1)", color: 1 },
            ],
            guides: [{ x: 1 }, { y: 2 }],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Limite no infinito e assíntota horizontal",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\frac{3x^2-x}{2x^2+5}$ e identifique a assíntota horizontal.`,
          understand: r`Substituir $+\infty$ direto gera a indeterminação $\frac{\infty}{\infty}$. Como temos razão de dois polinômios, dividimos tudo pela maior potência do denominador, que é $x^2$.`,
          steps: [
            r`**Divida cada termo por $x^2$:** $$\frac{3x^2-x}{2x^2+5}=\frac{\dfrac{3x^2}{x^2}-\dfrac{x}{x^2}}{\dfrac{2x^2}{x^2}+\dfrac{5}{x^2}}=\frac{3-\dfrac{1}{x}}{2+\dfrac{5}{x^2}}.$$`,
            r`**Aplique o limite quando $x\to+\infty$:** qualquer constante dividida por uma potência positiva de $x$ vai para zero, então $\frac{1}{x}\to 0$ e $\frac{5}{x^2}\to 0$.`,
            r`**Leia o resultado:** sobra $\dfrac{3-0}{2+0}=\dfrac{3}{2}$.`,
          ],
          answer: r`$\dfrac{3}{2}$; revela a assíntota horizontal $y=\dfrac{3}{2}$`,
          takeaway: r`Graus iguais no numerador e no denominador? A resposta sempre bate com a razão dos coeficientes dos termos de maior grau.`,
        },
        {
          type: "warning",
          text: r`Armadilha clássica com $x\to-\infty$ e raiz quadrada: lembre que $\sqrt{x^2}=|x|$. Quando $x\to+\infty$ ($x>0$), $\sqrt{x^2}=x$. Mas quando $x\to-\infty$ ($x<0$), **$\sqrt{x^2}=-x$**! Por exemplo, $\sqrt{4x^2+1}=|x|\sqrt{4+\frac{1}{x^2}}=-x\sqrt{4+\frac{1}{x^2}}$ para $x<0$.`,
        },
      ],
    },
    {
      id: "fundamentais",
      title: "Limites fundamentais e confronto",
      blocks: [
        {
          type: "text",
          text: r`Fatorar e dividir por potências de $x$ funciona muito bem para funções algébricas, mas trava quando aparecem senos, cossenos ou potências variáveis (que geram indeterminações como $\frac{0}{0}$ com trigonometria ou $1^\infty$). Para esses casos, usamos dois **limites fundamentais** e o **teorema do confronto**.`,
        },
        {
          type: "formula",
          title: "Os dois limites fundamentais",
          text: r`$$\lim_{u\to 0}\frac{\sen u}{u}=1\qquad\qquad \lim_{u\to\infty}\left(1+\frac{1}{u}\right)^{u}=e$$ No primeiro, o ângulo $u$ deve estar em **radianos**, ir para **$0$** e ser exatamente igual ao denominador. No segundo, o termo que soma a $1$ e o expoente precisam ser inversos um do outro.`,
        },
        {
          type: "intuition",
          title: "Por que sen(x)/x tende a 1 perto do zero?",
          text: r`Se você der zoom no gráfico de $y=\sen x$ bem perto da origem $(0,0)$, a curva fica praticamente idêntica à reta $y=x$ (inclinação $1$). Por isso, para ângulos minúsculos, $\sen x \approx x$, e a razão entre os dois tende a $1$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Ajustando o argumento no limite trigonométrico",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sen 5x}{\sen 3x}$.`,
          understand: r`Substituir $x=0$ dá $\frac{0}{0}$. Precisamos transformar $\sen 5x$ em $\frac{\sen 5x}{5x}$ (que tende a $1$) e $\sen 3x$ em $\frac{3x}{\sen 3x}$ (que também tende a $1$). Para não mudar a expressão, multiplicamos e dividimos pelos fatores que inserimos.`,
          steps: [
            r`**Crie os dois limites fundamentais** multiplicando e dividindo por $5x$ e $3x$: $$\frac{\sen 5x}{\sen 3x}=\frac{\sen 5x}{5x}\cdot\frac{3x}{\sen 3x}\cdot\frac{5x}{3x}.$$`,
            r`**Simplifique o último fator** cancelando $x$ (já que $x\ne 0$): $\dfrac{5x}{3x}=\dfrac{5}{3}$.`,
            r`**Tome o limite:** quando $x\to 0$, tanto $5x\to 0$ quanto $3x\to 0$, então $\dfrac{\sen 5x}{5x}\to 1$ e $\dfrac{3x}{\sen 3x}\to 1$. Sobra $1\cdot 1\cdot\dfrac{5}{3}$.`,
          ],
          answer: r`$\dfrac{5}{3}$`,
          pitfalls: [
            r`Escrever $\sen(5x)=5\sen x$ — **proibido!** O $5$ está preso dentro do seno e não pode sair multiplicando.`,
            r`Usar $\lim\frac{\sen x}{x}=1$ quando $x\to\infty$: cuidado! Quando $x\to\infty$, o seno não cresce (fica entre $-1$ e $1$) enquanto o denominador explode, logo $\lim_{x\to\infty}\frac{\sen x}{x}=0$.`,
          ],
          takeaway: r`Não mude o que está dentro do seno; fabrique fora dele uma cópia exata do argumento para completar o padrão $\frac{\sen u}{u}$.`,
        },
        {
          type: "formula",
          title: "Teorema do confronto (ou do sanduíche)",
          text: r`Se $g(x)\le f(x)\le h(x)$ para todo $x$ perto de $a$ (exceto possivelmente em $a$), e $$\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=L,$$ então obrigatoriamente $$\lim_{x\to a}f(x)=L.$$`,
        },
        {
          type: "intuition",
          title: "A ideia do sanduíche",
          text: r`Se uma função oscila rápido demais para calcularmos o limite direto (como $\sen\frac{1}{x}$ perto do zero), nós a prendemos entre um "piso" $g(x)$ e um "teto" $h(x)$ bem comportados. Se o piso e o teto se fecham no mesmo ponto $L$, o recheio no meio não tem para onde fugir: tem que ir para $L$ também.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 6 — Sanduíche com termo oscilante",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{x\to 0}x^2\sen\frac{1}{x}$.`,
          understand: r`Não podemos separar em $\lim x^2 \cdot \lim \sen\frac{1}{x}$, porque $\sen\frac{1}{x}$ oscila infinitas vezes entre $-1$ e $1$ perto de $0$ e seu limite não existe. Como o seno é limitado, o teorema do confronto resolve.`,
          steps: [
            r`**Limite o fator oscilante:** para qualquer $x\ne 0$, o seno nunca sai do intervalo $[-1,1]$: $$-1\le \sen\frac{1}{x}\le 1.$$`,
            r`**Multiplique a desigualdade por $x^2$:** como $x^2>0$ para $x\ne 0$, os sinais das desigualdades **não** invertem: $$-x^2\le x^2\sen\frac{1}{x}\le x^2.$$`,
            r`**Calcule o limite das pontas:** quando $x\to 0$, tanto o piso $-x^2\to 0$ quanto o teto $x^2\to 0$.`,
            r`**Conclua pelo teorema do confronto:** estando presa entre duas funções que vão a $0$, a função do meio também tende a $0$.`,
          ],
          answer: r`$0$`,
          takeaway: r`Viu $\sen(\text{algo})$ ou $\cos(\text{algo})$ multiplicando algo que vai a zero? Comece sempre com $-1\le \sen(\dots)\le 1$.`,
        },
      ],
    },
    {
      id: "continuidade",
      title: "Continuidade",
      blocks: [
        {
          type: "text",
          text: r`Dizer que uma função é **contínua** em $a$ significa que o gráfico passa por $x=a$ de forma suave e ininterrupta: sem furo, sem salto e sem explosão para o infinito. Em termos de limite, o comportamento dos vizinhos precisa bater exatamente com o valor no ponto.`,
        },
        {
          type: "formula",
          title: "As três condições da continuidade em a",
          text: r`$$\lim_{x\to a}f(x)=f(a)$$ Embora caiba em uma linha, essa igualdade exige **três** checagens simultâneas:
1. $f(a)$ está definida (não há furo sem ponto nem divisão por zero).
2. $\displaystyle\lim_{x\to a}f(x)$ existe (os limites laterais existem e são iguais, sem salto).
3. O limite é igual ao valor da função no ponto: $\displaystyle\lim_{x\to a}f(x)=f(a)$.`,
        },
        {
          type: "compare",
          title: "Os dois tipos mais comuns de descontinuidade",
          left: {
            label: "Furo ou ponto deslocado (removível)",
            tone: "neutral",
            items: [
              r`Os limites laterais concordam ($\lim_{x\to a}f(x)$ existe).`,
              r`Falha a condição 1 ($f(a)$ não existe) ou a 3 ($f(a)\ne L$).`,
              r`Dá para "consertar" redefinindo o valor de $f(a)$.`,
            ],
          },
          right: {
            label: "Salto (em função por partes)",
            tone: "bad",
            items: [
              r`O limite pela esquerda e o limite pela direita são **diferentes**.`,
              r`Falha logo a condição 2 ($\lim_{x\to a}f(x)$ não existe).`,
              r`Não dá para consertar mexendo em um único ponto.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 7 — Emendando uma função por partes",
          open: true,
          statement: r`Determine o valor de $k$ para que $f(x)=\begin{cases}x+2,&x<1\\ k,&x=1\\ 5-2x,&x>1\end{cases}$ seja contínua em $x=1$.`,
          understand: r`Para $f$ ser contínua em $x=1$, os dois lados da função precisam chegar na mesma altura em $x=1$, e o valor isolado $f(1)=k$ precisa preencher exatamente esse encontro.`,
          steps: [
            r`**Calcule os limites laterais em $x=1$:** pela esquerda ($x<1$), $\lim_{x\to 1^-}(x+2)=1+2=3$; pela direita ($x>1$), $\lim_{x\to 1^+}(5-2x)=5-2(1)=3$.`,
            r`**Verifique o limite bilateral:** como os dois lados dão $3$, $\lim_{x\to 1}f(x)=3$.`,
            r`**Iguale ao valor no ponto:** pela definição de continuidade, precisamos de $f(1)=\lim_{x\to 1}f(x)$, logo $k=3$.`,
          ],
          answer: r`$k=3$`,
          takeaway: r`Em questões com parâmetros ($a$, $b$, $k$) para tornar uma função contínua, sempre iguale: limite à esquerda = limite à direita = valor no ponto.`,
        },
        {
          type: "formula",
          title: "Teorema do Valor Intermediário (TVI)",
          text: r`Se $f$ é **contínua no intervalo fechado $[a,b]$** e $N$ é qualquer número entre $f(a)$ e $f(b)$, então existe pelo menos um $c\in(a,b)$ tal que $f(c)=N$. Em especial, se $f(a)$ e $f(b)$ têm **sinais opostos**, existe pelo menos uma raiz $c\in(a,b)$ com $f(c)=0$.`,
        },
        {
          type: "intuition",
          title: "Sem teletransporte, você tem que cruzar o zero",
          text: r`Se às $8\text{h}$ a temperatura estava abaixo de zero ($-2\,^\circ\text{C}$) e ao meio-dia estava acima de zero ($+5\,^\circ\text{C}$), como a temperatura varia de forma contínua (não dá saltos instantâneos), em algum momento entre $8\text{h}$ e $12\text{h}$ o termômetro marcou exatamente $0\,^\circ\text{C}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 8 — Garantindo uma raiz pelo TVI",
          open: true,
          statement: r`Mostre que a equação $x^3+x-1=0$ possui pelo menos uma solução real entre $0$ e $1$.`,
          understand: r`Não sabemos (nem precisamos!) achar a fórmula exata da raiz. Basta chamar $f(x)=x^3+x-1$ e checar as duas exigências do TVI no intervalo $[0,1]$: continuidade e troca de sinal nas pontas.`,
          steps: [
            r`**Verifique a continuidade:** $f(x)=x^3+x-1$ é um polinômio, portanto é contínua em toda a reta real — em particular, no intervalo fechado $[0,1]$.`,
            r`**Calcule $f$ nas extremidades:** $f(0)=0^3+0-1=-1<0$ e $f(1)=1^3+1-1=1>0$.`,
            r`**Aplique o TVI:** como $f$ é contínua em $[0,1]$ e $f(0)<0<f(1)$, o Teorema do Valor Intermediário garante que existe pelo menos um $c\in(0,1)$ com $f(c)=0$.`,
          ],
          answer: r`Existe pelo menos uma raiz em $(0,1)$`,
          pitfalls: [
            r`Esquecer de citar que $f$ é contínua em $[0,1]$: numa prova discursiva, só verificar sinais opostos sem justificar a continuidade faz perder ponto.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Sabemos apenas que $g(0)=-3$ e $g(2)=4$. Podemos garantir pelo Teorema do Valor Intermediário que existe $c\in(0,2)$ com $g(c)=0$?`,
          options: [
            {
              label: r`Sim, porque $g(0)$ e $g(2)$ têm sinais opostos`,
              feedback: r`Cuidado! Sinais opostos não bastam se o gráfico puder dar um salto sobre o eixo $x$ (pense numa função que vale $-3$ para $x\le 1$ e $+4$ para $x>1$: ela nunca passa por $0$).`,
            },
            {
              label: r`Não necessariamente: precisamos saber também se $g$ é contínua em $[0,2]$`,
              correct: true,
              feedback: r`Perfeito! O TVI exige duas coisas juntas: continuidade no intervalo fechado $[0,2]$ e que $0$ esteja entre $g(0)$ e $g(2)$.`,
            },
            {
              label: r`Não, porque o TVI só funciona quando $g$ é um polinômio`,
              feedback: r`Na verdade, o TVI vale para qualquer função contínua em $[a,b]$ (trigonométricas, exponenciais, raízes etc.), não apenas polinômios.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to -1}\left(2x^3-x+4\right)$.`,
        hint: r`É um polinômio: basta substituir.`,
        steps: [r`$2(-1)^3-(-1)+4=-2+1+4$.`],
        answer: r`$3$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 3}\frac{x^2-9}{x-3}$.`,
        hint: r`Diferença de quadrados.`,
        steps: [
          r`Substituir dá $\frac00$. Fatore: $x^2-9=(x-3)(x+3)$.`,
          r`Cancele $x-3$. Sobra $x+3$, que em $x=3$ vale $6$.`,
        ],
        answer: r`$6$`,
      },
      {
        statement: r`Seja $f(x)=x+1$ se $x<1$, e $f(x)=4-x$ se $x\ge 1$. Existe $\displaystyle\lim_{x\to 1}f(x)$?`,
        hint: r`Calcule um lado de cada vez.`,
        steps: [
          r`Pela esquerda: $1+1=2$.`,
          r`Pela direita: $4-1=3$.`,
        ],
        answer: r`Não existe, porque os limites laterais são $2$ e $3$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sqrt{x+9}-3}{x}$.`,
        hint: r`Multiplique pelo conjugado $\sqrt{x+9}+3$.`,
        steps: [
          r`$$\frac{(\sqrt{x+9}-3)(\sqrt{x+9}+3)}{x(\sqrt{x+9}+3)}=\frac{x}{x(\sqrt{x+9}+3)}=\frac{1}{\sqrt{x+9}+3}$$`,
          r`Em $x=0$: $\frac{1}{3+3}$.`,
        ],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\frac{5x^3-2x}{2x^3+x^2+1}$ e diga qual assíntota isso revela.`,
        hint: r`Divida tudo por $x^3$.`,
        steps: [
          r`$\dfrac{5-\frac{2}{x^2}}{2+\frac1x+\frac{1}{x^3}}\to\dfrac52$.`,
        ],
        answer: r`$\dfrac52$; assíntota horizontal $y=\dfrac52$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sen 4x}{\tg 7x}$.`,
        hint: r`Escreva a tangente como seno sobre cosseno.`,
        steps: [
          r`$\dfrac{\sen 4x}{\tg 7x}=\dfrac{\sen 4x}{\sen 7x}\cdot\cos 7x$.`,
          r`$\dfrac{\sen 4x}{\sen 7x}=\dfrac{\sen 4x}{4x}\cdot\dfrac{7x}{\sen 7x}\cdot\dfrac47\to\dfrac47$, e $\cos 7x\to 1$.`,
        ],
        answer: r`$\dfrac47$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\frac{2x+1}{\sqrt{4x^2+x}}$.`,
        hint: r`Divida em cima e embaixo por $x$; para $x>0$, $\sqrt{x^2}=x$.`,
        steps: [
          r`$\dfrac{2+\frac1x}{\sqrt{4+\frac1x}}$, porque $\dfrac{\sqrt{4x^2+x}}{x}=\sqrt{4+\frac1x}$ quando $x>0$.`,
          r`Com $x\to+\infty$: $\dfrac{2}{\sqrt4}$.`,
        ],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2+6x}+x\right)$.`,
        hint: r`Racionalize e lembre que $\sqrt{x^2}=-x$ quando $x<0$.`,
        steps: [
          r`Multiplique pelo conjugado: $$\frac{(x^2+6x)-x^2}{\sqrt{x^2+6x}-x}=\frac{6x}{\sqrt{x^2+6x}-x}.$$`,
          r`Como $x<0$, $\sqrt{x^2+6x}=-x\sqrt{1+\frac6x}$.`,
          r`Divida em cima e embaixo por $-x$: $\dfrac{-6}{\sqrt{1+\frac6x}+1}\to\dfrac{-6}{2}$.`,
        ],
        answer: r`$-3$`,
      },
      {
        statement: r`Ache $a$ e $b$ para que seja contínua a função dada por $x^2+a$ se $x\le 1$, por $bx+1$ se $1<x<3$, e por $x+2a$ se $x\ge 3$.`,
        hint: r`Iguale os limites laterais em $x=1$ e em $x=3$.`,
        steps: [
          r`Em $x=1$: $1+a=b+1$, logo $a=b$.`,
          r`Em $x=3$: $3b+1=3+2a$.`,
          r`Com $a=b$: $3b+1=3+2b$, e então $b=2$.`,
        ],
        answer: r`$a=2$ e $b=2$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{1-\cos 3x}{x^2}$.`,
        hint: r`Multiplique em cima e embaixo por $1+\cos 3x$.`,
        steps: [
          r`$\dfrac{1-\cos 3x}{x^2}=\dfrac{1-\cos^2 3x}{x^2(1+\cos 3x)}=\dfrac{\sen^2 3x}{x^2}\cdot\dfrac{1}{1+\cos 3x}$.`,
          r`$\dfrac{\sen^2 3x}{x^2}=9\left(\dfrac{\sen 3x}{3x}\right)^2\to 9$.`,
          r`$\dfrac{1}{1+\cos 3x}\to\dfrac12$.`,
        ],
        answer: r`$\dfrac92$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sqrt[3]{8+x}-2}{\sqrt{1+x}-1}$.`,
        hint: r`Use $u^3-8=(u-2)(u^2+2u+4)$ com $u=\sqrt[3]{8+x}$.`,
        steps: [
          r`Com $u=\sqrt[3]{8+x}$, temos $u^3-8=x$, logo $u-2=\dfrac{x}{u^2+2u+4}$.`,
          r`Pelo conjugado, $\sqrt{1+x}-1=\dfrac{x}{\sqrt{1+x}+1}$.`,
          r`Dividindo, o $x$ cancela: $\dfrac{\sqrt{1+x}+1}{u^2+2u+4}$.`,
          r`Quando $x\to 0$, $u\to 2$: $\dfrac{2}{4+4+4}$.`,
        ],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Ache $a$ e $b$ tais que $\displaystyle\lim_{x\to 2}\frac{x^2+ax+b}{x^2-x-2}=5$.`,
        hint: r`O denominador zera em $x=2$. O que precisa acontecer com o numerador?`,
        steps: [
          r`Se o numerador não zerasse em $2$, o quociente explodiria. Logo $4+2a+b=0$, isto é, $b=-4-2a$.`,
          r`Fatore: $x^2+ax-4-2a=(x-2)(x+2+a)$ e $x^2-x-2=(x-2)(x+1)$.`,
          r`Cancelando, o limite é $\dfrac{4+a}{3}=5$, portanto $a=11$ e $b=-26$.`,
        ],
        answer: r`$a=11$ e $b=-26$`,
      },
      {
        statement: r`Seja $f$ contínua em $[0,2]$ com $f(0)=f(2)$. Prove que existe $c\in[0,1]$ com $f(c)=f(c+1)$.`,
        hint: r`Estude a função $g(x)=f(x+1)-f(x)$.`,
        steps: [
          r`Defina $g(x)=f(x+1)-f(x)$ em $[0,1]$. Ela é contínua, por ser diferença de contínuas.`,
          r`$g(0)=f(1)-f(0)$ e $g(1)=f(2)-f(1)=f(0)-f(1)=-g(0)$.`,
          r`Se $g(0)=0$, tome $c=0$. Se não, $g(0)$ e $g(1)$ têm sinais opostos.`,
          r`Pelo teorema do valor intermediário, existe $c$ em $(0,1)$ com $g(c)=0$, que é o que queríamos.`,
        ],
        answer: r`Existe $c\in[0,1]$ com $g(c)=0$, isto é, $f(c+1)=f(c)$`,
      },
    ],
  ],
  moreTopics: ["limites", "continuidade"],
};

/** com os exercícios a mais, para o bloco de limites passar de 20 questões */
export const limites: Lesson = withExtras(base, LIMITES_EXTRAS);
