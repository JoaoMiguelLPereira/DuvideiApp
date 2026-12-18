import type { Lesson } from "../types";

const r = String.raw;

export const equacoes: Lesson = {
  slug: "equacoes",
  title: "Equações e inequações",
  summary: "Do 1º grau ao módulo: achar x e saber em que intervalo ele vale.",
  goals: [
    "Resolver equações de 1º e 2º grau e sistemas",
    "Conferir soluções de equações com raiz e fração",
    "Trabalhar com módulo",
    "Resolver inequações com o estudo do sinal",
  ],
  sections: [
    {
      id: "ideia-central",
      title: "O que significa resolver uma equação ou inequação?",
      blocks: [
        {
          type: "text",
          text: r`Quase todo problema de pré-cálculo e cálculo termina com a mesma pergunta: *"para quais valores de $x$ essa conta dá zero, dá um certo número ou fica positiva?"*. É exatamente isso que equações e inequações respondem — e dominar o jeito certo de manipulá-las evita os erros algébricos que derrubam questões inteiras depois.`,
        },
        {
          type: "intuition",
          title: "Equação é balança; inequação é comparação",
          text: r`Numa **equação** ($A=B$), os dois lados estão em equilíbrio e você procura os valores exatos de $x$ que mantêm a balança nivelada. Numa **inequação** ($A<B$ ou $A\ge B$), você quer descobrir **intervalos inteiros** onde um lado fica menor ou maior que o outro.`,
        },
        {
          type: "compare",
          title: "Operações sempre seguras vs. Operações que exigem cuidado",
          left: {
            label: "Sempre válidas (não alteram as soluções)",
            tone: "good",
            items: [
              r`Somar ou subtrair a mesma expressão nos dois lados.`,
              r`Multiplicar ou dividir os dois lados por um número **positivo** diferente de zero.`,
              r`Expandir parênteses ou fatorar uma expressão.`,
            ],
          },
          right: {
            label: "Pedem regra extra ou verificação",
            tone: "bad",
            items: [
              r`Elevar os dois lados ao quadrado: pode criar **soluções falsas**.`,
              r`Multiplicar por um denominador com $x$: pode esconder divisão por zero e **quebrar inequações**.`,
              r`Multiplicar ou dividir uma inequação por número negativo: **inverte** o sinal.`,
            ],
          },
        },
      ],
    },
    {
      id: "primeiro-e-segundo-grau",
      title: "1º e 2º grau",
      blocks: [
        {
          type: "text",
          text: r`Numa equação do **1º grau** ($ax+b=0$, com $a\ne 0$), $x$ aparece apenas elevado à potência $1$. Para resolver, você isola $x$ desfazendo as operações de fora para dentro — primeiro somas e subtrações, depois multiplicações e divisões. Quando aparecem **duas equações com duas letras** (um sistema $2\times 2$), o jeito mais direto é o **método da substituição**: isole uma letra em uma equação e troque na outra para cair em uma equação do 1º grau comum.`,
        },
        {
          type: "text",
          text: r`Já numa equação do **2º grau** ($ax^2+bx+c=0$, com $a\ne 0$), aparece $x^2$, então não dá para isolar $x$ de uma vez quando $b\ne 0$. O primeiro passo é sempre jogar tudo para um lado só, deixando **zero do outro lado**. A partir daí você pode fatorar (quando os números ajudam) ou aplicar a fórmula de Bhaskara (que funciona sempre).`,
        },
        {
          type: "intuition",
          title: "De onde vem a fórmula de Bhaskara?",
          text: r`Ela nasce de completar o quadrado para transformar $ax^2+bx+c=0$ em $\left(x+\frac{b}{2a}\right)^2=\frac{\Delta}{4a^2}$. Por isso o número $\Delta=b^2-4ac$ manda em tudo: como nenhum quadrado real é negativo, só há raízes reais quando $\Delta\ge 0$.`,
        },
        {
          type: "formula",
          title: "Fórmula de Bhaskara e relações de soma e produto",
          text: r`$$x=\frac{-b\pm\sqrt{\Delta}}{2a},\qquad \Delta=b^2-4ac$$ Aqui $a$ multiplica $x^2$, $b$ multiplica $x$ e $c$ é o termo independente:
- $\Delta>0$: duas raízes reais distintas.
- $\Delta=0$: uma única raiz real (raiz dupla; a parábola apenas toca o eixo $x$).
- $\Delta<0$: nenhuma raiz real ($\sqrt{\Delta}$ não existe nos reais).

Se a equação tem raízes $r_1$ e $r_2$, a **soma** é $r_1+r_2=-\dfrac{b}{a}$ e o **produto** é $r_1\cdot r_2=\dfrac{c}{a}$.`,
        },
        {
          type: "recipe",
          title: "Como escolher o caminho mais rápido no 2º grau",
          steps: [
            r`Passe tudo para um lado só até ficar na forma $ax^2+bx+c=0$. (Se $c=0$, coloque $x$ em evidência; se $b=0$, isole $x^2$ direto.)`,
            r`Se $a=1$ e os coeficientes forem pequenos, tente **soma e produto** antes: procure dois números que somam $-b$ e multiplicam $c$ para escrever $(x-r_1)(x-r_2)=0$.`,
            r`Se não sair de cabeça (ou se $a\ne 1$), use **Bhaskara** prestando muita atenção aos sinais de $a$, $b$ e $c$.`,
            r`Viu apenas $x^4$ e $x^2$ (equação biquadrada, como $x^4-5x^2+4=0$)? Chame $u=x^2$, resolva a equação do 2º grau em $u$ e depois volte para $x$ usando $x=\pm\sqrt{u}$ para cada $u\ge 0$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Equação do 2º grau com Bhaskara",
          open: true,
          statement: r`Resolva $2x^2-3x-2=0$.`,
          understand: r`A equação já está igualada a zero com $a=2$, $b=-3$ e $c=-2$. Como $a\ne 1$, ir direto para Bhaskara é rápido e evita erros de fatoração.`,
          steps: [
            r`**Identifique os coeficientes com seus sinais:** $a=2$, $b=-3$ e $c=-2$.`,
            r`**Calcule o discriminante $\Delta$:** $$\Delta=b^2-4ac=(-3)^2-4\cdot 2\cdot(-2)=9+16=25.$$ Como $\Delta>0$, existem duas raízes reais.`,
            r`**Aplique a fórmula:** $$x=\frac{-(-3)\pm\sqrt{25}}{2\cdot 2}=\frac{3\pm 5}{4}.$$`,
            r`**Separe os dois sinais:** usando $+$, $x_1=\dfrac{3+5}{4}=\dfrac{8}{4}=2$; usando $-$, $x_2=\dfrac{3-5}{4}=\dfrac{-2}{4}=-\dfrac{1}{2}$.`,
          ],
          answer: r`$x=2$ ou $x=-\dfrac12$`,
          pitfalls: [
            r`Escrever $(-3)^2=-9$ em vez de $+9$: todo número negativo elevado ao quadrado fica positivo.`,
            r`Errar o jogo de sinais em $-4ac$ quando $c<0$: aqui $-4\cdot 2\cdot(-2)=+16$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Sistema linear por substituição",
          open: true,
          statement: r`Resolva o sistema $x+2y=7$ e $3x-y=7$.`,
          understand: r`Precisamos do par $(x,y)$ que satisfaz as duas equações simultaneamente. Como $x$ aparece sozinho (coeficiente $1$) na primeira equação, isolá-lo evita frações.`,
          steps: [
            r`**Isole $x$ na primeira equação:** $x=7-2y$.`,
            r`**Substitua na segunda equação** no lugar de $x$: $$3(7-2y)-y=7.$$`,
            r`**Resolva a equação do 1º grau em $y$:** $21-6y-y=7 \implies 21-7y=7 \implies -7y=-14 \implies y=2$.`,
            r`**Volte na expressão isolada para achar $x$:** $x=7-2(2)=3$.`,
          ],
          answer: r`$x=3$ e $y=2$`,
          takeaway: r`Na substituição, escolha isolar sempre a variável que tiver coeficiente $1$ ou $-1$.`,
        },
      ],
    },
    {
      id: "raiz-e-fracao",
      title: "Equações com raiz e fração",
      blocks: [
        {
          type: "text",
          text: r`Equações com **raiz quadrada** ($\sqrt{2x+3}=x$) ou com **$x$ no denominador** ($\frac{x^2-x}{x-2}=\frac{2}{x-2}$) exigem um cuidado extra: além de limpar a raiz ou a fração, os passos algébricos podem fabricar **soluções falsas** ou violar o domínio da expressão.`,
        },
        {
          type: "intuition",
          title: "Por que elevar ao quadrado pode criar respostas falsas?",
          text: r`Olhe para a igualdade falsa $-3=3$. Se você elevar os dois lados ao quadrado, ela vira $(-3)^2=3^2$, isto é, $9=9$ — que é verdadeira! Elevar ao quadrado apaga diferenças de sinal. Por isso, **toda** solução achada após elevar ao quadrado precisa ser conferida na equação original.`,
        },
        {
          type: "recipe",
          title: "Roteiro seguro para raízes e frações",
          steps: [
            r`**Verifique o domínio antes de começar:** nenhum denominador pode ser zero, e o conteúdo dentro de $\sqrt{\phantom{x}}$ precisa ser $\ge 0$.`,
            r`**Limpe a equação:** se houver raiz quadrada, **isole a raiz** de um lado só antes de elevar ao quadrado; se houver frações, multiplique pelo mínimo múltiplo comum dos denominadores.`,
            r`**Resolva** a equação polinomial resultante (1º ou 2º grau).`,
            r`**Confira cada candidato na equação original** e descarte qualquer valor que zere denominador ou faça uma raiz quadrada igualar um número negativo.`,
          ],
        },
        {
          type: "warning",
          text: r`Nunca eleve ao quadrado sem isolar a raiz antes! Em $\sqrt{x}+2=x$, elevar direto gera $(\sqrt{x}+2)^2=x+4\sqrt{x}+4=x^2$, mantendo a raiz no meio. Passe o $2$ primeiro ($\sqrt{x}=x-2$) e só então eleve ao quadrado.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Equação com raiz quadrada e raiz falsa",
          open: true,
          statement: r`Resolva $\sqrt{2x+3}=x$.`,
          understand: r`A raiz já está isolada do lado esquerdo. Como o símbolo $\sqrt{\phantom{x}}$ sempre devolve um valor $\ge 0$, elevaremos ao quadrado para achar os candidatos e depois testaremos cada um na equação original.`,
          steps: [
            r`**Eleve os dois lados ao quadrado:** $(\sqrt{2x+3})^2=x^2 \implies 2x+3=x^2$.`,
            r`**Passe tudo para um lado e resolva:** $x^2-2x-3=0$. Fatorando (soma $2$ e produto $-3$), obtemos $(x-3)(x+1)=0$, logo as candidatas são $x=3$ e $x=-1$.`,
            r`**Teste $x=3$ na equação original:** lado esquerdo $\sqrt{2(3)+3}=\sqrt{9}=3$; lado direito $x=3$. Bateu ($3=3$), então **$x=3$ serve**.`,
            r`**Teste $x=-1$ na equação original:** lado esquerdo $\sqrt{2(-1)+3}=\sqrt{1}=1$; lado direito $x=-1$. Como $1\ne -1$, **$x=-1$ é falsa** e deve ser descartada.`,
          ],
          answer: r`$x=3$`,
          pitfalls: [
            r`Achar que $\sqrt{1}=\pm 1$: por definição, $\sqrt{a}$ indica apenas a raiz **não negativa** ($\sqrt{9}=3$, nunca $-3$).`,
          ],
          takeaway: r`Em equações com raiz, conferir na equação original não é conferência opcional: faz parte da resolução.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Equação com x no denominador",
          open: true,
          statement: r`Resolva $\dfrac{x^2-x}{x-2}=\dfrac{2}{x-2}$.`,
          understand: r`Os dois lados têm o mesmo denominador $x-2$. Antes de multiplicá-lo para limpar a fração, anotamos a condição de existência: $x-2\ne 0$, isto é, $x\ne 2$.`,
          steps: [
            r`**Anote a restrição do denominador:** $x\ne 2$.`,
            r`**Multiplique os dois lados por $(x-2)$:** sobra $x^2-x=2$.`,
            r`**Resolva a equação do 2º grau:** $x^2-x-2=0 \implies (x-2)(x+1)=0$, dando as candidatas $x=2$ e $x=-1$.`,
            r`**Confronte com a restrição inicial:** $x=2$ zeraria o denominador da equação original, então está proibido. Já $x=-1$ dá $\dfrac{1-(-1)}{-1-2}=-\dfrac{2}{3}$ dos dois lados, funcionando perfeitamente.`,
          ],
          answer: r`$x=-1$`,
          takeaway: r`Sempre anote o que zera os denominadores logo na primeira linha para não entregar uma resposta proibida no final.`,
        },
        {
          type: "checkpoint",
          question: r`Ao resolver $\sqrt{x+6}=x$, elevando ao quadrado encontramos as candidatas $x=3$ e $x=-2$. Qual é a resposta correta da equação original?`,
          options: [
            {
              label: r`$x=3$ e $x=-2$`,
              feedback: r`Faltou testar na equação original! Substituindo $x=-2$, o lado esquerdo dá $\sqrt{-2+6}=\sqrt{4}=2$, mas o lado direito é $-2$, e $2\ne -2$.`,
            },
            {
              label: r`$x=3$`,
              correct: true,
              feedback: r`Exato! Testando $x=3$, temos $\sqrt{3+6}=\sqrt{9}=3$, verdadeiro. Já $x=-2$ é solução falsa criada ao elevar ao quadrado.`,
            },
            {
              label: r`Nenhuma solução real`,
              feedback: r`Não descarte tudo: $x=-2$ realmente falha, mas $x=3$ satisfaz $\sqrt{3+6}=3$ perfeitamente.`,
            },
          ],
        },
      ],
    },
    {
      id: "modulo",
      title: "Módulo",
      blocks: [
        {
          type: "text",
          text: r`O módulo (ou valor absoluto) $|x|$ mede o tamanho de um número sem se importar com o sinal. Na reta numérica, $|x|$ é a **distância de $x$ até o zero**, e $|x-a|$ é a **distância entre $x$ e $a$**. Como distância nunca é negativa, $|x|\ge 0$ para todo $x$ real.`,
        },
        {
          type: "formula",
          title: "Definição e equivalências (para k > 0)",
          text: r`$$|x|=\begin{cases}x,&\text{se }x\ge 0\\ -x,&\text{se }x<0\end{cases}$$ Quando comparamos um módulo $|u|$ com uma constante positiva $k>0$:
$$|u|=k\iff u=-k\ \text{ou}\ u=k$$
$$|u|<k\iff -k<u<k\qquad\qquad |u|>k\iff u<-k\ \text{ou}\ u>k$$ (Com $\le$ e $\ge$, valem as mesmas relações incluindo as pontas.)`,
        },
        {
          type: "intuition",
          title: "Lendo com distância fica imediato",
          text: r`Dizer $|x-2|\le 3$ é dizer *"a distância de $x$ até $2$ é no máximo $3$"*. Andando $3$ unidades para a esquerda de $2$ chegamos a $-1$; andando $3$ para a direita chegamos a $5$. Portanto, $x$ fica **preso** entre $-1$ e $5$. Já $|x-2|>3$ pede distância **maior** que $3$, então $x$ tem de escapar para fora dessa faixa ($x<-1$ ou $x>5$).`,
        },
        {
          type: "compare",
          title: "Módulo menor que k vs. Módulo maior que k",
          left: {
            label: "|u| < k (fica dentro da faixa)",
            tone: "neutral",
            items: [
              r`Vira uma condição dupla ligada por **E**: $-k < u < k$.`,
              r`A resposta forma **um único intervalo** entre os extremos.`,
            ],
          },
          right: {
            label: "|u| > k (escapa para fora)",
            tone: "neutral",
            items: [
              r`Vira duas desigualdades ligadas por **OU**: $u < -k$ ou $u > k$.`,
              r`A resposta forma **dois intervalos separados** (união).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`As regras acima exigem **$k>0$**! Se você encontrar algo como $|2x+1|=-3$ ou $|2x+1|<-3$, não há solução (módulo nunca é negativo). Por outro lado, $|2x+1|\ge -3$ vale para **todo $x$ real**, pois qualquer valor $\ge 0$ já é maior que $-3$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Inequação com módulo",
          open: true,
          statement: r`Resolva $|x-2|\le 3$.`,
          understand: r`Como o módulo é menor ou igual a $3$ ($k=3>0$), o conteúdo $x-2$ precisa ficar preso no intervalo de $-3$ até $3$.`,
          steps: [
            r`**Elimine o módulo pela regra do "menor ou igual":** $$-3\le x-2\le 3.$$`,
            r`**Isole $x$ no centro** somando $2$ nos **três** membros ao mesmo tempo: $$-3+2\le x-2+2\le 3+2.$$`,
            r`**Simplifique:** $-1\le x\le 5$.`,
          ],
          answer: r`$-1\le x\le 5$`,
          takeaway: r`Em $|u|\le k$, abra como $-k\le u\le k$ e faça a mesma operação nos três pedaços de uma vez.`,
        },
        {
          type: "recipe",
          title: "E quando aparecem dois módulos somados (ou x fora do módulo)?",
          steps: [
            r`Iguale o interior de cada módulo a zero para achar os **pontos onde o sinal muda**.`,
            r`Separe a reta numérica nos intervalos determinados por esses pontos.`,
            r`Em cada intervalo, teste o sinal de cada interior: onde for $\ge 0$, troque $|u|$ por $u$; onde for $<0$, troque $|u|$ por $-u$.`,
            r`Resolva a equação comum de cada caso e **só aceite a resposta se ela pertencer ao intervalo daquele caso**.`,
          ],
        },
      ],
    },
    {
      id: "inequacoes",
      title: "Inequações e estudo do sinal",
      blocks: [
        {
          type: "text",
          text: r`Uma inequação simples do 1º grau (como $2x-5<7$) se resolve isolando $x$ como numa equação — lembrando apenas de **inverter a desigualdade** ao multiplicar ou dividir por um número negativo. Mas quando surge $x^2$, um produto $(x-3)(x+2)$ ou uma fração com $x$ embaixo, isolar $x$ direto não funciona: o caminho seguro e universal é o **estudo do sinal**.`,
        },
        {
          type: "intuition",
          title: "O gráfico mostra onde a expressão é negativa",
          text: r`Perguntar onde $x^2-x-6<0$ é exatamente perguntar em quais valores de $x$ o gráfico de $y=x^2-x-6$ mergulha **abaixo** do eixo $x$. Como a parábola abre para cima e corta o eixo em $-2$ e $3$, ela fica negativa somente entre essas duas raízes.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola x ao quadrado menos x menos 6, cortando o eixo x em -2 e 3, negativa entre eles.",
            caption: "A parábola fica abaixo do eixo só entre as raízes −2 e 3.",
            x: [-4, 5],
            y: [-7, 7],
            curves: [{ f: (x) => x * x - x - 6, label: "y = x² − x − 6", color: 1 }],
            points: [
              { x: -2, y: 0, label: "−2" },
              { x: 3, y: 0, label: "3" },
            ],
          },
        },
        {
          type: "recipe",
          title: "Roteiro do estudo do sinal (produto, 2º grau e fração)",
          steps: [
            r`**Passe tudo para o mesmo lado**, deixando **$0$ do outro lado**. Se houver soma ou número solto com fração (como $\frac{1}{x}<2$), passe para a esquerda e tire o MMC para formar uma **fração única** $\dfrac{N(x)}{D(x)}$.`,
            r`**Fatore** numerador e denominador até enxergar fatores simples.`,
            r`**Marque os zeros na reta:** use **bolinha aberta** (não entra) em qualquer zero quando o sinal for $<$ ou $>$, e **sempre** nos zeros do denominador. Use **bolinha fechada** (entra) apenas para zeros do numerador quando houver $\le$ ou $\ge$.`,
            r`**Teste o sinal em cada trecho** (ou monte o quadro de sinais dos fatores) e pegue os intervalos com o sinal pedido.`,
          ],
        },
        {
          type: "compare",
          title: "Pode fazer vs. Armadilha fatal em inequações",
          left: {
            label: "Sempre seguro",
            tone: "good",
            items: [
              r`Passar tudo para um lado e juntar numa única fração comparada com $0$.`,
              r`Multiplicar/dividir por número negativo **invertendo** o sinal ($<$ vira $>$).`,
              r`Excluir da resposta todo ponto que zera o denominador.`,
            ],
          },
          right: {
            label: "Proibido (quebra a inequação)",
            tone: "bad",
            items: [
              r`Multiplicar em cruz por expressão com $x$: escrever $\frac{1}{x}<2 \implies 1<2x$ está **errado** porque ignora os $x<0$.`,
              r`Incluir a raiz do denominador no resultado quando aparece $\le$ ou $\ge$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Multiplicar ou dividir uma inequação por número negativo **inverte** o sinal (ex.: $-2x<6 \implies x>-3$). E nunca multiplique pelo denominador sem saber o sinal dele: estude o sinal da fração inteira.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 6 — Inequação do 2º grau pelo estudo do sinal",
          open: true,
          statement: r`Resolva $x^2-x-6<0$.`,
          understand: r`O lado direito já é zero. Fatorando o polinômio, descobrimos as raízes que dividem a reta e analisamos o sinal do produto em cada trecho.`,
          steps: [
            r`**Fatore:** dois números com soma $1$ e produto $-6$ são $3$ e $-2$, logo $(x-3)(x+2)<0$.`,
            r`**Ache os zeros:** $x=3$ e $x=-2$. Como a desigualdade é estrita ($<$), os dois extremos ficam **abertos** (não entram na resposta).`,
            r`**Analise o sinal nos três trechos:**
- Para $x<-2$ (teste $x=-3$): $(-3-3)(-3+2)=(-6)(-1)=+6>0$ (sinal $+$).
- Para $-2<x<3$ (teste $x=0$): $(0-3)(0+2)=(-3)(2)=-6<0$ (sinal $-$).
- Para $x>3$ (teste $x=4$): $(4-3)(4+2)=(1)(6)=+6>0$ (sinal $+$).`,
            r`**Escolha os trechos negativos ($<0$):** apenas o intervalo do meio satisfaz.`,
          ],
          answer: r`$-2<x<3$`,
          takeaway: r`Em $ax^2+bx+c$ com $a>0$ e duas raízes, a expressão é negativa **entre** as raízes e positiva **fora** delas.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 7 — Inequação quociente sem multiplicar em cruz",
          open: true,
          statement: r`Resolva $\dfrac{x-1}{x+3}\le 0$.`,
          understand: r`A fração já está comparada com zero. Vamos achar os zeros do numerador e do denominador, lembrar qual bolinha é aberta e testar o sinal em cada trecho.`,
          steps: [
            r`**Ache os zeros e defina as pontas:**
- Numerador $x-1=0 \implies x=1$: como temos $\le$, a fração pode valer zero, então $x=1$ **entra** (bolinha fechada).
- Denominador $x+3=0 \implies x=-3$: denominador nunca pode zerar, então $x=-3$ **não entra** (bolinha aberta).`,
            r`**Teste um ponto em cada um dos três intervalos:**
- $x<-3$ (teste $x=-4$): $\dfrac{-4-1}{-4+3}=\dfrac{-5}{-1}=+5>0$ (sinal $+$).
- $-3<x<1$ (teste $x=0$): $\dfrac{0-1}{0+3}=-\dfrac{1}{3}<0$ (sinal $-$).
- $x>1$ (teste $x=2$): $\dfrac{2-1}{2+3}=\dfrac{1}{5}>0$ (sinal $+$).`,
            r`**Junte o intervalo negativo com a ponta fechada:** o trecho negativo é $-3<x<1$, e incluindo $x=1$ ficamos com $-3<x\le 1$.`,
          ],
          answer: r`$(-3,1]$`,
          pitfalls: [
            r`Fechar o colchete em $-3$ só porque o enunciado tem $\le$: zero do denominador **sempre** leva parêntese aberto.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Ao resolver $\dfrac{1}{x}>3$, por que é errado multiplicar os dois lados por $x$ e escrever $1>3x$?`,
          options: [
            {
              label: r`Porque o $x$ muda de lado e isso é proibido em frações`,
              feedback: r`Em uma *equação* ($\frac{1}{x}=3$), multiplicar por $x\ne 0$ seria válido. O problema aqui é específico de *inequações*.`,
            },
            {
              label: r`Porque $x$ pode ser negativo, e nesse caso a desigualdade deveria inverter`,
              correct: true,
              feedback: r`Perfeito! Como $x$ é desconhecido, você não sabe se está multiplicando por um número positivo (mantém $>$) ou negativo (inverte para $<$). O jeito certo é passar o $3$ subtraindo: $\dfrac{1-3x}{x}>0$, e estudar os sinais.`,
            },
            {
              label: r`Porque $3$ não está escrito como fração`,
              feedback: r`Escrever $3=\frac{3}{1}$ não resolve o problema: multiplicar uma inequação por $x$ sem conhecer o sinal de $x$ continua errado.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $3(x-2)=2x+5$.`,
        hint: r`Faça a distributiva e isole o $x$.`,
        steps: [r`$3x-6=2x+5$, logo $x=11$.`],
        answer: r`$x=11$`,
      },
      {
        statement: r`Resolva $x^2-7x+10=0$.`,
        hint: r`Soma $7$, produto $10$.`,
        steps: [r`$(x-2)(x-5)=0$.`],
        answer: r`$x=2$ ou $x=5$`,
      },
      {
        statement: r`Resolva $|x-4|=3$.`,
        hint: r`$x-4$ vale $3$ ou $-3$.`,
        steps: [r`$x-4=3$ dá $x=7$; $x-4=-3$ dá $x=1$.`],
        answer: r`$x=1$ ou $x=7$`,
      },
      {
        statement: r`Resolva $2x-5<7$.`,
        hint: r`Isole como numa equação; aqui não há divisão por negativo.`,
        steps: [r`$2x<12$, logo $x<6$.`],
        answer: r`$x<6$`,
      },
    ],
    [
      {
        statement: r`Resolva $x^2-4x-5\le 0$.`,
        hint: r`Ache as raízes e veja onde a parábola fica abaixo do eixo.`,
        steps: [
          r`$x^2-4x-5=(x-5)(x+1)$, com zeros em $-1$ e $5$.`,
          r`A parábola abre para cima: fica $\le 0$ entre as raízes, incluindo-as.`,
        ],
        answer: r`$[-1,5]$`,
      },
      {
        statement: r`Resolva o sistema $2x+3y=12$ e $x-y=1$.`,
        hint: r`Isole $x$ na segunda e substitua.`,
        steps: [
          r`$x=y+1$. Na primeira: $2y+2+3y=12$, então $y=2$.`,
          r`$x=2+1=3$.`,
        ],
        answer: r`$x=3$ e $y=2$`,
      },
      {
        statement: r`Resolva $\sqrt{x+3}=x-3$.`,
        hint: r`Eleve ao quadrado e confira as respostas.`,
        steps: [
          r`$x+3=x^2-6x+9$, ou seja, $x^2-7x+6=0$: raízes $1$ e $6$.`,
          r`$x=6$: $\sqrt9=3$, certo. $x=1$: $\sqrt4=2$ e $1-3=-2$, falso.`,
        ],
        answer: r`$x=6$`,
      },
    ],
    [
      {
        statement: r`Resolva $\dfrac{x-3}{x+1}\le 0$.`,
        hint: r`Estude o sinal de cada fator. O denominador não pode zerar.`,
        steps: [
          r`Zeros: $x=3$ no numerador e $x=-1$ no denominador.`,
          r`A fração é negativa quando os sinais diferem, o que ocorre entre $-1$ e $3$. Ela vale $0$ em $x=3$; em $x=-1$ não existe.`,
        ],
        answer: r`$(-1,3]$`,
      },
      {
        statement: r`Resolva $|2x-1|<5$.`,
        hint: r`$-5<2x-1<5$.`,
        steps: [r`$-4<2x<6$, logo $-2<x<3$.`],
        answer: r`$-2<x<3$`,
      },
      {
        statement: r`Para quais valores de $k$ a equação $x^2+kx+9=0$ tem uma única raiz real?`,
        hint: r`Raiz dupla acontece quando $\Delta=0$.`,
        steps: [r`$\Delta=k^2-36=0$.`],
        answer: r`$k=6$ ou $k=-6$`,
      },
    ],
    [
      {
        statement: r`Resolva $x^4-5x^2+4=0$.`,
        hint: r`Chame $x^2$ de $u$.`,
        steps: [
          r`$u^2-5u+4=0$ dá $u=1$ ou $u=4$.`,
          r`$x^2=1$ e $x^2=4$.`,
        ],
        answer: r`$x=\pm1$ ou $x=\pm2$`,
      },
      {
        statement: r`Resolva $\dfrac1x<2$.`,
        hint: r`Passe tudo para um lado: $\dfrac{1-2x}{x}<0$.`,
        steps: [
          r`$\dfrac1x-2=\dfrac{1-2x}{x}$. Zeros: $x=\frac12$ em cima e $x=0$ embaixo.`,
          r`Estudando os sinais, a fração é negativa para $x<0$ e para $x>\frac12$.`,
        ],
        answer: r`$(-\infty,0)\cup\left(\frac12,+\infty\right)$`,
      },
      {
        statement: r`Resolva $|x-1|+|x+2|=5$.`,
        hint: r`Separe em três casos, pelos pontos $x=-2$ e $x=1$.`,
        steps: [
          r`Se $x\ge1$: $(x-1)+(x+2)=5$ dá $x=2$, que serve.`,
          r`Se $-2\le x<1$: $(1-x)+(x+2)=3$, que nunca é $5$.`,
          r`Se $x<-2$: $(1-x)-(x+2)=5$ dá $x=-3$, que serve.`,
        ],
        answer: r`$x=-3$ ou $x=2$`,
      },
    ],
  ],
  moreTopics: [],
};
