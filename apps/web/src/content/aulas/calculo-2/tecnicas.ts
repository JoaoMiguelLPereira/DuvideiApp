import type { Lesson } from "../types";

const r = String.raw;

export const tecnicas: Lesson = {
  slug: "tecnicas-de-integracao",
  title: "Técnicas de integração",
  summary: "Potências de seno e cosseno, substituição trigonométrica e frações parciais.",
  goals: [
    "Integrar potências de funções trigonométricas",
    "Usar substituição trigonométrica em raízes",
    "Decompor frações com fatores repetidos e quadráticos",
    "Escolher a técnica olhando para a integral",
  ],
  sections: [
    {
      id: "visao-geral-tecnicas",
      title: "Por que precisamos de novas técnicas?",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo 1, você aprendeu as integrais imediatas, a substituição simples ($u$-sub) e a integração por partes. Mas na prática — ao calcular áreas, volumes ou resolver equações diferenciais — aparecem integrais em que esses dois métodos travam de cara, como $\displaystyle\int\sen^3x\,dx$, $\displaystyle\int\frac{dx}{(x^2+4)^{3/2}}$ ou $\displaystyle\int\frac{x+1}{x(x^2+1)}\,dx$.`,
        },
        {
          type: "intuition",
          title: "O segredo por trás de todas as técnicas",
          text: r`Nenhuma técnica desta aula inventa uma regra mágica de integração. Todas fazem a **mesma jogada**: **reescrever** uma integral complicada até ela se transformar em uma soma de integrais imediatas ou em uma substituição simples que você já domina.`,
        },
        {
          type: "recipe",
          title: "Os três métodos que vamos dominar hoje",
          steps: [
            r`**Potências trigonométricas:** usar identidades como $\sen^2x+\cos^2x=1$ ou redução de grau para preparar uma substituição simples.`,
            r`**Substituição trigonométrica:** trocar $x$ por seno, tangente ou secante para fazer raízes de soma ou diferença de quadrados sumirem.`,
            r`**Frações parciais:** quebrar uma fração grande de polinômios em frações menores, fáceis de integrar (que dão $\ln$ e $\arctg$).`,
          ],
        },
      ],
    },
    {
      id: "potencias-trig",
      title: "Potências de seno e cosseno",
      blocks: [
        {
          type: "text",
          text: r`Em integrais do tipo $\displaystyle\int\sen^m x\cos^n x\,dx$, o caminho depende da **paridade** dos expoentes $m$ e $n$: ou você separa um fator para virar $du$ em uma substituição, ou reduz o grau dos quadrados com identidades de arco duplo.`,
        },
        {
          type: "intuition",
          title: "A ideia do 'fator reserva' para o du",
          text: r`Pense na substituição $u=\cos x$: para ela funcionar, você precisa de um $\sen x\,dx$ sobrando do lado de fora para virar $-du$. Se você separar esse $\sen x$ e o que restar tiver **expoente par** (ou seja, se o expoente original do seno era **ímpar**!), você troca tudo usando $\sen^2x=1-\cos^2x$ e resolve por polinômio em $u$. Quando **todos os expoentes são pares**, não sobra fator reserva — e aí precisamos baixar o grau.`,
        },
        {
          type: "recipe",
          title: "Como resolver cada caso",
          steps: [
            r`**Pelo menos um expoente é ímpar (ex.: $\sen^3x$ ou $\sen^2x\cos^5x$):** separe **um** fator da função com expoente ímpar para ficar junto de $dx$. Troque o que sobrou (agora com expoente par) usando $\sen^2x=1-\cos^2x$ ou $\cos^2x=1-\sen^2x$, e faça a substituição na outra função. *(Se ambos forem ímpares, escolha o de menor expoente para fazer menos conta.)*`,
            r`**Os dois expoentes são pares (ex.: $\cos^2x$ ou $\sen^2x\cos^2x$):** não separe fator! Reduza o grau usando as identidades de arco duplo: $$\sen^2x=\frac{1-\cos 2x}{2} \qquad \text{e} \qquad \cos^2x=\frac{1+\cos 2x}{2}.$$`,
            r`**Bônus (tangente e secante):** para $\int\tg^m x\sec^n x\,dx$, olhe para as derivadas $(\tg x)'=\sec^2x$ e $(\sec x)'=\sec x\tg x$. Se o expoente da **secante for par**, separe $\sec^2x$ para $du$ e use $u=\tg x$ com $\sec^2x=1+\tg^2x$; se o da **tangente for ímpar**, separe $\sec x\tg x$ para $du$ e use $u=\sec x$ com $\tg^2x=\sec^2x-1$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Expoente ímpar no seno",
          open: true,
          statement: r`Calcule $\displaystyle\int\sen^3x\,dx$.`,
          understand: r`O expoente do seno é $3$ (ímpar). Se separarmos um $\sen x$ para virar $du$, sobra $\sen^2x$, que vira cosseno facilmente pela identidade fundamental.`,
          steps: [
            r`**Separe um $\sen x$ e converta o restante para $\cos x$:** $$\sen^3x = \sen^2x\cdot\sen x = (1-\cos^2x)\sen x.$$`,
            r`**Faça a substituição $u=\cos x$:** derivando, temos $du=-\sen x\,dx$, logo $\sen x\,dx=-du$. A integral fica: $$\int(1-\cos^2x)\sen x\,dx = \int(1-u^2)(-du) = -\int(1-u^2)\,du.$$`,
            r`**Integre termo a termo em $u$ e volte para $x$:** $$-\left(u-\frac{u^3}{3}\right)+C = -u+\frac{u^3}{3}+C = -\cos x+\frac{\cos^3x}{3}+C.$$`,
          ],
          answer: r`$-\cos x+\dfrac{\cos^3x}{3}+C$`,
          pitfalls: [
            r`Esquecer o sinal negativo de $du=-\sen x\,dx$ e errar os sinais da resposta.`,
            r`Tentar usar $\sen^2x=\frac{1-\cos 2x}{2}$ aqui: além de mais trabalhoso, ainda deixaria $\sen x$ multiplicando $\cos 2x$.`,
          ],
          takeaway: r`Expoente ímpar em seno ou cosseno pede separação de **1** fator para $du$ e substituição na outra função.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Todos os expoentes pares",
          open: true,
          statement: r`Calcule $\displaystyle\int\sen^2x\cos^2x\,dx$.`,
          understand: r`Aqui os dois expoentes são pares ($2$ e $2$). Se separássemos um $\sen x$, sobraria $\sen x$ elevado a $1$, que não se converte em $\cos x$ sem raiz quadrada. Precisamos reduzir o grau com arco duplo.`,
          steps: [
            r`**Troque os dois quadrados pelas fórmulas de arco duplo:** $$\int\left(\frac{1-\cos 2x}{2}\right)\left(\frac{1+\cos 2x}{2}\right)dx = \frac{1}{4}\int(1-\cos^2 2x)\,dx.$$`,
            r`**Reduza o grau novamente em $\cos^2 2x$:** aplicamos $\cos^2\theta=\dfrac{1+\cos 2\theta}{2}$ com $\theta=2x$ (logo $2\theta=4x$): $$\frac{1}{4}\int\left(1-\frac{1+\cos 4x}{2}\right)dx = \frac{1}{4}\int\left(\frac{1}{2}-\frac{\cos 4x}{2}\right)dx = \frac{1}{8}\int(1-\cos 4x)\,dx.$$`,
            r`**Integre diretamente** (lembrando que $\int\cos(4x)\,dx=\frac{\sen 4x}{4}$): $$\frac{1}{8}\left(x-\frac{\sen 4x}{4}\right)+C = \frac{x}{8}-\frac{\sen 4x}{32}+C.$$`,
          ],
          answer: r`$\dfrac{x}{8}-\dfrac{\sen 4x}{32}+C$`,
          takeaway: r`Expoentes pares pedem redução de grau; às vezes é preciso aplicar a fórmula duas vezes seguidas, dobrando o ângulo de $2x$ para $4x$.`,
        },
      ],
    },
    {
      id: "substituicao-trigonometrica",
      title: "Substituição trigonométrica",
      blocks: [
        {
          type: "text",
          text: r`Quando a integral traz uma raiz quadrada como $\sqrt{a^2-x^2}$, $\sqrt{a^2+x^2}$ ou $\sqrt{x^2-a^2}$ e não há um $x$ solto multiplicando para fazer uma substituição comum ($u=a^2\pm x^2$), precisamos de outra estratégia para **eliminar a raiz**.`,
        },
        {
          type: "intuition",
          title: "Por que a trigonometria apaga a raiz?",
          text: r`O problema da raiz é ter **dois termos** somados ou subtraídos lá dentro ($\sqrt{a^2+x^2}$ não é $a+x$!). Quando trocamos $x$ por seno, tangente ou secante, as identidades $\sen^2\theta+\cos^2\theta=1$ e $1+\tg^2\theta=\sec^2\theta$ fundem os dois termos em **um único quadrado perfeito** — e a raiz de um quadrado some na hora.`,
        },
        {
          type: "formula",
          title: "Qual substituição usar em cada caso",
          text: r`$$\begin{array}{c|c|c}\text{Expressão na integral}&\text{Substituição}&\text{Identidade que elimina a raiz}\\\hline \sqrt{a^2-x^2}&x=a\sen\theta&a^2-a^2\sen^2\theta=a^2\cos^2\theta\implies a\cos\theta\\[6pt] \sqrt{a^2+x^2}&x=a\tg\theta&a^2+a^2\tg^2\theta=a^2\sec^2\theta\implies a\sec\theta\\[6pt] \sqrt{x^2-a^2}&x=a\sec\theta&a^2\sec^2\theta-a^2=a^2\tg^2\theta\implies a\tg\theta\end{array}$$ *(Nos intervalos padrão, como $-\frac{\pi}{2}\le\theta\le\frac{\pi}{2}$ para seno e tangente, $\cos\theta\ge0$ e $\sec\theta>0$, então a raiz sai sem módulo.)*`,
        },
        {
          type: "recipe",
          title: "Roteiro completo (sem esquecer de voltar para x)",
          steps: [
            r`**Identifique $a$** tirando a raiz da constante (em $x^2+4$, temos $a^2=4$, logo $a=2$).`,
            r`**Calcule $dx$ também** antes de substituir na integral — nunca misture $dx$ com $\theta$.`,
            r`**Simplifique a raiz e integre em $\theta$** usando as técnicas de integrais trigonométricas.`,
            r`**Volte para $x$ desenhando o triângulo retângulo:** isole a razão trigonométrica na sua substituição (ex.: $\tg\theta=\frac{x}{a}=\frac{\text{oposto}}{\text{adjacente}}$), complete o terceiro lado por Pitágoras e leia $\sen\theta$ ou $\cos\theta$ direto do triângulo.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Eliminando (x² + 4)^(3/2)",
          open: true,
          statement: r`Calcule $\displaystyle\int\frac{dx}{(x^2+4)^{3/2}}$.`,
          understand: r`Repare que $(x^2+4)^{3/2}=\left(\sqrt{x^2+4}\right)^3$. Como aparece a soma de quadrados $x^2+2^2$ e não temos um $x$ no numerador para fazer $u=x^2+4$, usamos a substituição pela tangente.`,
          steps: [
            r`**Escolha a substituição e derive para achar $dx$:** com $a=2$, fazemos $x=2\tg\theta$, o que dá $dx=2\sec^2\theta\,d\theta$.`,
            r`**Simplifique o termo $x^2+4$ e a potência $3/2$:** $$x^2+4 = 4\tg^2\theta+4 = 4(\tg^2\theta+1) = 4\sec^2\theta \implies (x^2+4)^{3/2} = (4\sec^2\theta)^{3/2} = (2\sec\theta)^3 = 8\sec^3\theta.$$`,
            r`**Substitua tudo na integral e integre em $\theta$:** $$\int\frac{2\sec^2\theta\,d\theta}{8\sec^3\theta} = \frac{1}{4}\int\frac{1}{\sec\theta}\,d\theta = \frac{1}{4}\int\cos\theta\,d\theta = \frac{1}{4}\sen\theta+C.$$`,
            r`**Volte para $x$ usando o triângulo retângulo:** da substituição $x=2\tg\theta$, temos $\tg\theta=\dfrac{x}{2}=\dfrac{\text{cateto oposto}}{\text{cateto adjacente}}$. Por Pitágoras, a hipotenusa mede $\sqrt{x^2+2^2}=\sqrt{x^2+4}$. Logo: $$\sen\theta = \frac{\text{oposto}}{\text{hipotenusa}} = \frac{x}{\sqrt{x^2+4}}.$$`,
            r`**Finalize substituindo $\sen\theta$:** $\dfrac{1}{4}\cdot\dfrac{x}{\sqrt{x^2+4}}+C$.`,
          ],
          answer: r`$\dfrac{x}{4\sqrt{x^2+4}}+C$`,
          pitfalls: [
            r`Esquecer de trocar $dx$ por $2\sec^2\theta\,d\theta$ e integrar direto como se fosse $\frac{1}{8}\int\sec^{-3}\theta\,d\theta$.`,
            r`Parar a resposta em $\frac{1}{4}\sen\theta+C$ sem voltar para a variável $x$.`,
          ],
          takeaway: r`Desenhar o triângulo retângulo no final transforma expressões como $\sen(\arctg(x/2))$ em frações simples com raiz.`,
        },
        {
          type: "checkpoint",
          question: r`Para resolver $\displaystyle\int\frac{dx}{\sqrt{9-x^2}}$ por substituição trigonométrica, qual é a escolha correta de $x$ e de $dx$?`,
          options: [
            {
              label: r`$x=3\sen\theta$ e $dx=3\cos\theta\,d\theta$`,
              correct: true,
              feedback: r`Perfeito! Como $a^2=9$, temos $a=3$. A escolha $x=3\sen\theta$ transforma $\sqrt{9-9\sen^2\theta}$ em $3\cos\theta$, e a derivada dá $dx=3\cos\theta\,d\theta$ (que inclusive cancela o denominador!).`,
            },
            {
              label: r`$x=9\sen\theta$ e $dx=9\cos\theta\,d\theta$`,
              feedback: r`Cuidado com a constante: a fórmula usa $\sqrt{a^2-x^2}$. Se $a^2=9$, então $a=3$ (não $9$).`,
            },
            {
              label: r`$x=3\tg\theta$ e $dx=3\sec^2\theta\,d\theta$`,
              feedback: r`Tangente serve para soma $a^2+x^2$. Em $9-x^2$, trocar por $3\tg\theta$ daria $9(1-\tg^2\theta)$, que não simplifica por nenhuma identidade fundamental.`,
            },
          ],
        },
      ],
    },
    {
      id: "fracoes-parciais",
      title: "Frações parciais",
      blocks: [
        {
          type: "text",
          text: r`Quando o integrando é uma razão de dois polinômios $\dfrac{P(x)}{Q(x)}$, a técnica de frações parciais desfaz a conta de "tirar o MMC": ela quebra uma fração grande em uma soma de frações bem simples, que integram direto para $\ln$ ou $\arctg$.`,
        },
        {
          type: "warning",
          text: r`**Passo zero obrigatório:** só aplique frações parciais se o **grau do numerador $P(x)$ for estritamente menor que o grau do denominador $Q(x)$**. Se o grau de cima for maior ou igual ao de baixo (como em $\frac{x^3}{x^2+1}$ ou $\frac{x^2+1}{x^2-1}$), faça a **divisão de polinômios** antes!`,
        },
        {
          type: "intuition",
          title: "Por que fator repetido e quadrático mudam a montagem?",
          text: r`Se você somar $\frac{1}{x-1}+\frac{2}{(x-1)^2}$, o MMC continua sendo apenas $(x-1)^2$ — então, ao desfazer, precisamos prever **todas** as potências até a máxima. Já um fator quadrático irredutível (como $x^2+1$, que não tem raízes reais porque $\Delta<0$) tem grau $2$ embaixo, então o numerador precisa permitir até grau $1$ ($Ax+B$).`,
        },
        {
          type: "formula",
          title: "Uma parcela para cada fator do denominador",
          text: r`$$\begin{array}{c|c}\text{Fator em }Q(x)&\text{Parcelas correspondentes na decomposição}\\\hline (x-a)&\dfrac{A}{x-a}\\[8pt] (x-a)^k\ (\text{repetido})&\dfrac{A_1}{x-a}+\dfrac{A_2}{(x-a)^2}+\dots+\dfrac{A_k}{(x-a)^k}\\[8pt] (x^2+bx+c)\ \text{irredutível }(\Delta<0)&\dfrac{Ax+B}{x^2+bx+c}\end{array}$$`,
        },
        {
          type: "compare",
          title: "Montagem certa vs. Armadilhas clássicas",
          left: {
            label: "Montagem correta",
            tone: "good",
            items: [
              r`$\dfrac{1}{(x-1)^2}\to\dfrac{A}{x-1}+\dfrac{B}{(x-1)^2}$`,
              r`$\dfrac{1}{x(x^2+4)}\to\dfrac{A}{x}+\dfrac{Bx+C}{x^2+4}$`,
              r`$\dfrac{x^2+1}{x^2-1}=1+\dfrac{2}{x^2-1}$ (dividiu antes porque os graus eram iguais).`,
            ],
          },
          right: {
            label: "Montagem errada",
            tone: "bad",
            items: [
              r`$\dfrac{1}{(x-1)^2}\to\dfrac{A}{x-1}+\dfrac{B}{x-1}$ (repetir sem aumentar a potência).`,
              r`$\dfrac{1}{x(x^2+4)}\to\dfrac{A}{x}+\dfrac{B}{x^2+4}$ (esquecer o $Bx+C$ no fator quadrático!).`,
              r`Aplicar frações parciais direto em $\dfrac{x^2}{x^2-1}$ sem dividir antes.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Fator linear com quadrático irredutível",
          open: true,
          statement: r`Calcule $\displaystyle\int\frac{x+1}{x(x^2+1)}\,dx$.`,
          understand: r`O numerador tem grau $1$ e o denominador tem grau $3$, então já podemos decompor direto. O denominador tem um fator linear $x$ e um quadrático irredutível $x^2+1$.`,
          steps: [
            r`**Monte a decomposição em frações parciais:** $$\frac{x+1}{x(x^2+1)} = \frac{A}{x} + \frac{Bx+C}{x^2+1}.$$`,
            r`**Multiplique tudo por $x(x^2+1)$ para sumir com os denominadores:** $$x+1 = A(x^2+1) + (Bx+C)x.$$`,
            r`**Encontre $A$, $B$ e $C$:** substituindo $x=0$, o termo $(Bx+C)x$ zera e sobra $1 = A(1) \implies A=1$. Expandindo o lado direito, temos $x+1 = (A+B)x^2 + Cx + A$. Igualando os coeficientes de cada potência: para $x^2$, $A+B=0 \implies B=-1$; para $x$, $C=1$.`,
            r`**Separe a integral em pedaços simples:** $$\int\left(\frac{1}{x}+\frac{-x+1}{x^2+1}\right)dx = \int\left(\frac{1}{x}-\frac{x}{x^2+1}+\frac{1}{x^2+1}\right)dx.$$`,
            r`**Integre cada parcela:** $\int\frac{1}{x}\,dx=\ln|x|$; para $\int\frac{x}{x^2+1}\,dx$, use $u=x^2+1$ ($du=2x\,dx$), dando $\frac{1}{2}\ln(x^2+1)$; e $\int\frac{1}{x^2+1}\,dx=\arctg x$.`,
          ],
          answer: r`$\ln|x|-\dfrac{1}{2}\ln(x^2+1)+\arctg x+C$`,
          pitfalls: [
            r`Colocar apenas $B$ em vez de $Bx+C$ em cima de $x^2+1$ (a conta de coeficientes fica impossível).`,
            r`Não separar $\dfrac{-x+1}{x^2+1}$ em duas frações: a parcela com $x$ vira $\ln(x^2+1)$, enquanto a constante vira $\arctg x$.`,
          ],
          takeaway: r`Viu $\dfrac{Bx+C}{x^2+a^2}$? Divida em duas integrais: a com $x$ resolve por $u=x^2+a^2$ ($\ln$) e a constante resolve por $\arctg(x/a)$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a forma correta da decomposição em frações parciais para $\dfrac{2x+5}{x(x-3)^2}$?`,
          options: [
            {
              label: r`$\dfrac{A}{x}+\dfrac{B}{x-3}+\dfrac{C}{(x-3)^2}$`,
              correct: true,
              feedback: r`Isso mesmo! O fator linear $(x-3)$ aparece repetido ao quadrado, então exige duas parcelas com numeradores constantes: uma com potência $1$ e outra com potência $2$.`,
            },
            {
              label: r`$\dfrac{A}{x}+\dfrac{Bx+C}{(x-3)^2}$`,
              feedback: r`Cuidado: $(x-3)^2$ não é um quadrático irredutível — ele é um fator **linear repetido**. O jeito certo é escrever $\frac{B}{x-3}+\frac{C}{(x-3)^2}$ para conseguir integrar facilmente depois.`,
            },
            {
              label: r`$\dfrac{A}{x}+\dfrac{B}{(x-3)^2}$`,
              feedback: r`Faltou a parcela $\frac{B}{x-3}$! Em fatores lineares repetidos $(x-a)^k$, você precisa incluir todas as potências de $1$ até $k$.`,
            },
          ],
        },
      ],
    },
    {
      id: "estrategia",
      title: "Como escolher a técnica",
      blocks: [
        {
          type: "text",
          text: r`Na prova, o enunciado quase nunca diz qual técnica usar. O segredo para não travar é olhar para a cara da integral seguindo uma ordem fixa — sempre testando os caminhos mais rápidos antes de partir para os mais longos.`,
        },
        {
          type: "recipe",
          title: "Checklist de decisão na prova (siga nesta ordem)",
          steps: [
            r`**Dá para simplificar antes?** Abra produtos como $(x+1)^2$, quebre frações de soma no numerador ($\frac{x^2+1}{x}=x+\frac{1}{x}$) ou use uma identidade trigonométrica básica.`,
            r`**Sai por substituição simples ($u$-sub)?** Procure se a derivada de alguma parte está multiplicando o resto (a menos de constante). Ex.: $\int x\sqrt{x^2+4}\,dx$ sai direto com $u=x^2+4$, sem precisar de substituição trigonométrica!`,
            r`**É produto de funções de tipos diferentes (ex.: $x e^x$, $x\ln x$, $e^x\sen x$)?** Use **integração por partes**.`,
            r`**Tem potências de seno, cosseno, tangente ou secante?** Use a paridade dos expoentes e as identidades trigonométricas (Seção 1).`,
            r`**Tem raiz de $a^2\pm x^2$ ou $x^2-a^2$ e a substituição simples falhou?** Use **substituição trigonométrica** (Seção 2).`,
            r`**É uma fração de polinômios $\frac{P(x)}{Q(x)}$?** Confira se o grau de cima é menor que o de baixo (se não for, divida antes) e aplique **frações parciais** (Seção 3).`,
          ],
        },
        {
          type: "compare",
          title: "Parecem iguais, mas pedem técnicas bem diferentes",
          left: {
            label: "Substituição simples resolve em 2 linhas",
            tone: "neutral",
            items: [
              r`$\displaystyle\int\frac{x}{\sqrt{x^2+4}}\,dx\implies u=x^2+4$ (o $x$ em cima é a derivada!).`,
              r`$\displaystyle\int\frac{x}{x^2+1}\,dx\implies u=x^2+1$, dando $\frac{1}{2}\ln(x^2+1)+C$.`,
            ],
          },
          right: {
            label: "Precisa de técnica desta aula",
            tone: "neutral",
            items: [
              r`$\displaystyle\int\frac{1}{\sqrt{x^2+4}}\,dx\implies x=2\tg\theta$ (não tem $x$ em cima para o $du$!).`,
              r`$\displaystyle\int\frac{1}{x(x^2+1)}\,dx\implies$ frações parciais.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Nem toda integral tem primitiva que possa ser escrita com funções elementares (polinômios, raízes, exponenciais, $\ln$ e trigonométricas). Exemplos famosos são $\displaystyle\int e^{-x^2}\,dx$, $\displaystyle\int\frac{\sen x}{x}\,dx$ e $\displaystyle\int\sen(x^2)\,dx$. Se nada funcionar, confira o enunciado antes de insistir — ou veja se a questão pede aproximação numérica ou série.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int\sen^2x\cos x\,dx$.`,
        hint: r`$u=\sen x$.`,
        steps: [r`$du=\cos x\,dx$, e a integral vira $\displaystyle\int u^2\,du$.`],
        answer: r`$\dfrac{\sen^3x}{3}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int xe^x\,dx$.`,
        hint: r`Por partes, com $u=x$.`,
        steps: [r`$u=x$, $dv=e^x\,dx$: $xe^x-\displaystyle\int e^x\,dx$.`],
        answer: r`$(x-1)e^x+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\frac{dx}{x^2-4}$.`,
        hint: r`$x^2-4=(x-2)(x+2)$.`,
        steps: [
          r`$1=A(x+2)+B(x-2)$: com $x=2$, $A=\frac14$; com $x=-2$, $B=-\frac14$.`,
          r`$\frac14\ln|x-2|-\frac14\ln|x+2|$.`,
        ],
        answer: r`$\dfrac14\ln\left|\dfrac{x-2}{x+2}\right|+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\cos^2x\,dx$.`,
        hint: r`$\cos^2x=\frac{1+\cos2x}{2}$.`,
        steps: [r`$\displaystyle\int\frac{1+\cos 2x}{2}\,dx=\frac x2+\frac{\sen 2x}{4}$.`],
        answer: r`$\dfrac x2+\dfrac{\sen 2x}{4}+C$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\sen^3x\cos^2x\,dx$.`,
        hint: r`O seno tem expoente ímpar: separe um $\sen x$.`,
        steps: [
          r`$\sen^3x\cos^2x=\sen x(1-\cos^2x)\cos^2x$. Com $u=\cos x$, $du=-\sen x\,dx$.`,
          r`$\displaystyle-\int(u^2-u^4)\,du=-\frac{u^3}{3}+\frac{u^5}{5}$.`,
        ],
        answer: r`$-\dfrac{\cos^3x}{3}+\dfrac{\cos^5x}{5}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int x^2\ln x\,dx$.`,
        hint: r`Por partes, com $u=\ln x$.`,
        steps: [
          r`$u=\ln x$, $dv=x^2\,dx$: $du=\frac{dx}x$ e $v=\frac{x^3}3$.`,
          r`$\dfrac{x^3\ln x}{3}-\displaystyle\int\frac{x^2}{3}\,dx$.`,
        ],
        answer: r`$\dfrac{x^3\ln x}{3}-\dfrac{x^3}{9}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\frac{3x+1}{(x-1)(x+2)}\,dx$.`,
        hint: r`Ache $A$ e $B$ substituindo $x=1$ e $x=-2$.`,
        steps: [
          r`$3x+1=A(x+2)+B(x-1)$. Com $x=1$: $4=3A$. Com $x=-2$: $-5=-3B$.`,
          r`$A=\frac43$ e $B=\frac53$.`,
        ],
        answer: r`$\dfrac43\ln|x-1|+\dfrac53\ln|x+2|+C$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\frac{dx}{x^2\sqrt{x^2+4}}$.`,
        hint: r`$x=2\tg\theta$.`,
        steps: [
          r`$dx=2\sec^2\theta\,d\theta$ e $\sqrt{x^2+4}=2\sec\theta$: $\displaystyle\int\frac{2\sec^2\theta}{4\tg^2\theta\cdot2\sec\theta}\,d\theta=\frac14\int\frac{\cos\theta}{\sen^2\theta}\,d\theta$.`,
          r`Com $w=\sen\theta$: $\frac14\displaystyle\int w^{-2}\,dw=-\frac{1}{4\sen\theta}$.`,
          r`No triângulo, $\sen\theta=\dfrac{x}{\sqrt{x^2+4}}$.`,
        ],
        answer: r`$-\dfrac{\sqrt{x^2+4}}{4x}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\frac{dx}{x(x-1)^2}$.`,
        hint: r`O fator $(x-1)$ é repetido: use $\frac Ax+\frac B{x-1}+\frac C{(x-1)^2}$.`,
        steps: [
          r`$1=A(x-1)^2+Bx(x-1)+Cx$. Com $x=0$: $A=1$. Com $x=1$: $C=1$.`,
          r`O coeficiente de $x^2$ dá $A+B=0$, logo $B=-1$.`,
          r`$\displaystyle\int\left(\frac1x-\frac1{x-1}+\frac1{(x-1)^2}\right)dx$.`,
        ],
        answer: r`$\ln|x|-\ln|x-1|-\dfrac{1}{x-1}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\tg^3x\sec x\,dx$.`,
        hint: r`Troque $\tg^2x=\sec^2x-1$ e use $u=\sec x$.`,
        steps: [
          r`$\tg^3x\sec x=(\sec^2x-1)\cdot\sec x\tg x$, e $(\sec x)'=\sec x\tg x$.`,
          r`Com $u=\sec x$: $\displaystyle\int(u^2-1)\,du$.`,
        ],
        answer: r`$\dfrac{\sec^3x}{3}-\sec x+C$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^1\sqrt{1-x^2}\,dx$ de duas formas.`,
        hint: r`Uma é a geometria; a outra, $x=\sen\theta$.`,
        steps: [
          r`Geometria: é a área de um quarto do círculo de raio $1$.`,
          r`Cálculo: com $x=\sen\theta$, $\displaystyle\int_0^{\pi/2}\cos^2\theta\,d\theta=\left[\frac\theta2+\frac{\sen2\theta}4\right]_0^{\pi/2}=\frac\pi4$.`,
        ],
        answer: r`$\dfrac\pi4$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\frac{e^x}{e^{2x}+3e^x+2}\,dx$.`,
        hint: r`$u=e^x$ e depois frações parciais.`,
        steps: [
          r`$du=e^x\,dx$: $\displaystyle\int\frac{du}{u^2+3u+2}=\int\frac{du}{(u+1)(u+2)}$.`,
          r`$\dfrac{1}{(u+1)(u+2)}=\dfrac1{u+1}-\dfrac1{u+2}$.`,
          r`$\ln(u+1)-\ln(u+2)$, sem módulo porque $u=e^x>0$.`,
        ],
        answer: r`$\ln\dfrac{e^x+1}{e^x+2}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\sec^3x\,dx$.`,
        hint: r`Por partes com $u=\sec x$ e $dv=\sec^2x\,dx$; a integral volta e você isola.`,
        steps: [
          r`$I=\sec x\tg x-\displaystyle\int\sec x\tg^2x\,dx=\sec x\tg x-\int\sec x(\sec^2x-1)\,dx$.`,
          r`$I=\sec x\tg x-I+\displaystyle\int\sec x\,dx$, e $\displaystyle\int\sec x\,dx=\ln|\sec x+\tg x|$.`,
          r`$2I=\sec x\tg x+\ln|\sec x+\tg x|$.`,
        ],
        answer: r`$\dfrac12\left(\sec x\tg x+\ln|\sec x+\tg x|\right)+C$`,
      },
    ],
  ],
  moreTopics: ["tecnicas-de-integracao"],
};
