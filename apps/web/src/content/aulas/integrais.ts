import type { Lesson } from "./types";

const r = String.raw;

export const integrais: Lesson = {
  slug: "integrais",
  title: "Integrais",
  summary: "Somar infinitas partes pequenas: áreas, volumes e o caminho de volta da derivada.",
  goals: [
    "Achar primitivas e calcular integrais definidas",
    "Usar o teorema fundamental do cálculo",
    "Integrar por substituição, por partes e com frações parciais",
    "Calcular áreas e volumes",
  ],
  sections: [
    {
      id: "por-que-integrar",
      title: "Para que servem as integrais?",
      blocks: [
        {
          type: "text",
          text: r`Na derivada, você parte de uma função (como a posição de um carro) e descobre a taxa de variação instantânea (a velocidade). A **integral** faz o caminho oposto e resolve dois problemas que aparecem em toda a ciência e engenharia: **reconstruir um total acumulado a partir da taxa** e **calcular áreas e volumes de regiões curvas**.`,
        },
        {
          type: "intuition",
          title: "Pense em uma torneira enchendo um tanque",
          text: r`Se você conhece a vazão da torneira em cada instante (quantos litros por segundo estão entrando), somar a água que entra em intervalos minúsculos de tempo dá o **volume total acumulado** no tanque — essa é a **integral definida**. Ao mesmo tempo, a velocidade com que esse volume acumulado cresce é a própria vazão: integrar e derivar são operações inversas.`,
        },
        {
          type: "recipe",
          title: "O mapa completo desta aula",
          steps: [
            r`**Primitivas:** aprender a "desfazer" a derivada com a tabela básica e entender o papel da constante $+C$.`,
            r`**Integral definida:** entender por que somar retângulos finos mede áreas (e valores acumulados) com sinal.`,
            r`**Teorema Fundamental do Cálculo:** ligar as duas ideias anteriores para calcular integrais definidas em segundos.`,
            r`**Técnicas de integração:** dominar substituição, integração por partes e frações parciais para integrais que não saem direto na tabela.`,
            r`**Áreas e volumes:** aplicar a integral para medir regiões entre curvas e sólidos de revolução.`,
          ],
        },
      ],
    },
    {
      id: "primitivas",
      title: "Primitivas e integral indefinida",
      blocks: [
        {
          type: "text",
          text: r`Integrar é fazer o caminho de volta da derivada. Uma **primitiva** (ou antiderivada) de $f$ é qualquer função $F$ tal que $F'(x)=f(x)$. Quando escrevemos a **integral indefinida** $$\int f(x)\,dx = F(x)+C,$$ o símbolo $\int$ representa a operação de buscar a primitiva, $f(x)$ é o *integrando* e $dx$ indica que estamos integrando em relação à variável $x$.`,
        },
        {
          type: "intuition",
          title: "Por que sempre aparece o +C?",
          text: r`Como a derivada de qualquer constante é zero, infinitas funções têm exatamente a mesma derivada: $x^2$, $x^2+1$ e $x^2-7$ têm todas derivada igual a $2x$. No gráfico, somar $+C$ apenas sobe ou desce a curva sem mudar a inclinação em nenhum ponto. Por isso, toda integral indefinida carrega uma constante arbitrária $C$ representando toda a família de primitivas.`,
        },
        {
          type: "formula",
          title: "Tabela básica de primitivas",
          text: r`$$\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\ \ (n\ne-1)\qquad \int\frac{1}{x}\,dx=\ln|x|+C$$ $$\int e^x\,dx=e^x+C\qquad \int\cos x\,dx=\sen x+C\qquad \int\sen x\,dx=-\cos x+C$$ Na regra da potência, você **soma $1$ ao expoente e divide pelo novo expoente**. O único caso proibido é $n=-1$ (pois dividiria por zero) — para $x^{-1}=\frac{1}{x}$, a primitiva é $\ln|x|+C$, com módulo para valer tanto para $x>0$ quanto para $x<0$.`,
        },
        {
          type: "compare",
          title: "O que a linearidade permite vs. O que é proibido",
          left: {
            label: "Pode fazer direto",
            tone: "good",
            items: [
              r`Separar somas e subtrações: $\int (f(x)+g(x))\,dx = \int f(x)\,dx + \int g(x)\,dx$.`,
              r`Tirar constantes multiplicando: $\int k\,f(x)\,dx = k\int f(x)\,dx$.`,
              r`Reescrever raízes e potências antes: $\sqrt{x}=x^{1/2}$ e $\frac{1}{x^3}=x^{-3}$.`,
            ],
          },
          right: {
            label: "Proibido (erro clássico)",
            tone: "bad",
            items: [
              r`**NÃO** integre produto termo a termo: $\int f(x)g(x)\,dx \ne \left(\int f(x)\,dx\right)\left(\int g(x)\,dx\right)$.`,
              r`**NÃO** integre numerador e denominador separados: $\int \frac{f(x)}{g(x)}\,dx \ne \frac{\int f(x)\,dx}{\int g(x)\,dx}$.`,
              r`Não confunda sinais de seno e cosseno: a derivada de $\cos x$ é $-\sen x$, então $\int \sen x\,dx = -\cos x + C$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando uma primitiva termo a termo",
          open: true,
          statement: r`Calcule $\displaystyle\int\left(3x^2-\frac4x+\sqrt x\right)dx$.`,
          understand: r`Temos uma soma/subtração de três termos elementares. Primeiro reescrevemos a raiz como potência fracionária para usar a regra de $x^n$, e depois aplicamos a linearidade para integrar um pedaço de cada vez.`,
          steps: [
            r`**Reescreva a raiz como potência** e separe a integral pela linearidade: $$\int\left(3x^2-\frac{4}{x}+x^{1/2}\right)dx = 3\int x^2\,dx - 4\int\frac{1}{x}\,dx + \int x^{1/2}\,dx.$$`,
            r`**Aplique a tabela em cada termo:** em $x^2$, somamos $1$ ao expoente e dividimos por $3$, dando $\frac{x^3}{3}$; em $\frac{1}{x}$, usamos $\ln|x|$; em $x^{1/2}$, o novo expoente é $\frac{1}{2}+1=\frac{3}{2}$, logo $\dfrac{x^{3/2}}{3/2}=\dfrac{2}{3}x^{3/2}$.`,
            r`**Junte tudo e some uma única constante $C$:** $$3\cdot\frac{x^3}{3} - 4\ln|x| + \frac{2}{3}x^{3/2} + C = x^3 - 4\ln|x| + \frac{2}{3}x^{3/2} + C.$$`,
          ],
          answer: r`$x^3-4\ln|x|+\frac23x^{3/2}+C$`,
          pitfalls: [
            r`Esquecer de inverter a fração ao dividir por $\frac{3}{2}$: dividir por $\frac{3}{2}$ é multiplicar por $\frac{2}{3}$.`,
            r`Esquecer o módulo em $\ln|x|$ ou a constante $+C$ no final.`,
          ],
          takeaway: r`Antes de integrar raízes ou frações simples como $\frac{1}{x^2}$, passe tudo para a forma $x^n$ (exceto $\frac{1}{x}$, que vira $\ln|x|$).`,
        },
        {
          type: "warning",
          text: r`Você sempre tem um gabarito automático na prova: **derive a sua resposta**. Se ao derivar $F(x)+C$ você não voltar exatamente para a expressão que estava dentro da integral, há algum erro de sinal, expoente ou coeficiente.`,
        },
      ],
    },
    {
      id: "definida",
      title: "A integral definida",
      blocks: [
        {
          type: "text",
          text: r`Para calcular a área sob uma curva $y=f(x)$ entre $x=a$ e $x=b$, não existe fórmula pronta como a do triângulo ou do círculo. A ideia é dividir o intervalo $[a,b]$ em $n$ faixas estreitas de mesma largura $\Delta x=\frac{b-a}{n}$ e aproximar cada faixa por um retângulo de altura $f(x_i)$. Quanto maior o número $n$ de retângulos, menor é o erro nos cantos da curva.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curva x ao quadrado entre 0 e 2 com oito retângulos aproximando a área sob ela.",
            caption: "Oito retângulos já chegam perto da área exata, 8/3.",
            x: [-0.3, 2.4],
            y: [-0.5, 5],
            curves: [{ f: (x) => x * x, label: "y = x²", color: 1 }],
            rectangles: { f: (x) => x * x, from: 0, to: 2, count: 8 },
          },
        },
        {
          type: "formula",
          title: "Soma de Riemann",
          text: r`$$\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i)\,\Delta x,\qquad \Delta x=\frac{b-a}{n}$$ Aqui, $a$ e $b$ são os **limites de integração**, $\Delta x$ é a base de cada retângulo, $x_i$ é um ponto escolhido dentro da $i$-ésima faixa e $f(x_i)\,\Delta x$ é a área desse retângulo.`,
        },
        {
          type: "warning",
          text: r`A integral definida calcula a **área líquida (com sinal)**: onde o gráfico está acima do eixo $x$ ($f(x)>0$), a contribuição é positiva; onde está abaixo ($f(x)<0$), o termo $f(x_i)\,\Delta x$ entra **negativo**. Se o exercício pedir a *área geométrica* total entre a curva e o eixo $x$, você precisa separar onde $f$ troca de sinal e somar os módulos.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando a área pela soma de Riemann",
          open: true,
          statement: r`Calcule $\displaystyle\int_0^2x^2\,dx$ pela soma de Riemann.`,
          understand: r`Vamos dividir o intervalo $[0,2]$ em $n$ subintervalos iguais, escolher a extremidade direita de cada faixa para a altura dos retângulos, simplificar o somatório usando a fórmula fechada de $\sum i^2$ e fazer $n\to\infty$.`,
          steps: [
            r`**Defina a largura $\Delta x$ e os pontos $x_i$:** como $a=0$ e $b=2$, cada faixa tem largura $\Delta x = \frac{2-0}{n} = \frac{2}{n}$. Usando a extremidade direita da $i$-ésima faixa, temos $x_i = 0 + i\,\Delta x = \frac{2i}{n}$.`,
            r`**Monte a soma dos $n$ retângulos:** como $f(x)=x^2$, a soma vale $$\sum_{i=1}^n f(x_i)\,\Delta x = \sum_{i=1}^n \left(\frac{2i}{n}\right)^2\cdot\frac{2}{n} = \sum_{i=1}^n \frac{8i^2}{n^3} = \frac{8}{n^3}\sum_{i=1}^n i^2.$$`,
            r`**Substitua o somatório pela fórmula fechada** $\displaystyle\sum_{i=1}^n i^2 = \frac{n(n+1)(2n+1)}{6}$: $$\frac{8}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} = \frac{8(n+1)(2n+1)}{6n^2} = \frac{4}{3}\cdot\frac{n+1}{n}\cdot\frac{2n+1}{n} = \frac{4}{3}\left(1+\frac{1}{n}\right)\left(2+\frac{1}{n}\right).$$`,
            r`**Tome o limite quando $n\to\infty$:** como $\frac{1}{n}\to 0$, o produto tende a $\frac{4}{3}(1)(2)=\frac{8}{3}$.`,
          ],
          answer: r`$\dfrac83$`,
          takeaway: r`A definição por soma de Riemann explica o significado geométrico da integral, mas dá trabalho algébrico. A próxima seção mostra o atalho genial para evitar esse limite.`,
        },
        {
          type: "checkpoint",
          question: r`Sabendo que $\displaystyle\int_0^2 f(x)\,dx = 5$ e $\displaystyle\int_2^4 f(x)\,dx = -3$, quanto vale a integral $\displaystyle\int_0^4 f(x)\,dx$ e qual é a área geométrica total entre o gráfico de $f$ e o eixo $x$ em $[0,4]$?`,
          options: [
            {
              label: r`A integral vale $2$ e a área geométrica vale $8$`,
              correct: true,
              feedback: r`Exato! A integral definida soma os valores com sinal ($5+(-3)=2$), enquanto a área geométrica soma as áreas positivas em módulo ($|5|+|-3|=8$).`,
            },
            {
              label: r`A integral vale $8$ e a área geométrica vale $2$`,
              feedback: r`Você inverteu os dois conceitos: a integral preserva o sinal negativo do trecho abaixo do eixo ($5-3=2$), ao passo que a área geométrica mede tamanho físico e não pode subtrair ($5+3=8$).`,
            },
            {
              label: r`Ambas valem $2$`,
              feedback: r`Cuidado! A integral de $0$ a $4$ realmente vale $5+(-3)=2$, mas área geométrica nunca é negativa — o pedaço abaixo do eixo também ocupa espaço de tamanho $3$, totalizando $5+3=8$.`,
            },
          ],
        },
      ],
    },
    {
      id: "teorema-fundamental",
      title: "Teorema fundamental do cálculo",
      blocks: [
        {
          type: "text",
          text: r`Calcular somas de Riemann pelo limite seria inviável para funções como $\sen x$ ou $e^x$. O **Teorema Fundamental do Cálculo (TFC)** resolve isso mostrando que a área acumulada e a derivada são operações inversas: em vez de somar infinitos retângulos, basta encontrar uma primitiva.`,
        },
        {
          type: "formula",
          title: "As duas partes do teorema",
          text: r`Se $f$ é contínua no intervalo, então: $$\text{Parte 1: }\frac{d}{dx}\int_a^x f(t)\,dt=f(x)\qquad\text{e}\qquad \text{Parte 2: }\int_a^b f(x)\,dx=F(b)-F(a),$$ onde $F$ é qualquer primitiva de $f$.`,
        },
        {
          type: "intuition",
          title: "O que cada parte diz — e por que o +C some",
          text: r`A **Parte 1** diz que, se você define uma função acumulando área até o ponto $x$, a taxa com que essa área cresce em $x$ é exatamente a altura $f(x)$ na borda direita. Já a **Parte 2** dá a ferramenta prática de conta: ache uma primitiva $F$ e faça $F(\text{cima})-F(\text{baixo})$. E o $+C$ desaparece sempre porque $(F(b)+C)-(F(a)+C)=F(b)-F(a)$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Integral definida usando a Parte 2",
          open: true,
          statement: r`Calcule $\displaystyle\int_1^{e}\frac1x\,dx$.`,
          understand: r`Como queremos uma integral definida no intervalo $[1,e]$ (onde $x>0$), usamos a Parte 2 do TFC: encontramos uma primitiva de $\frac{1}{x}$ e avaliamos nos extremos $e$ e $1$.`,
          steps: [
            r`**Ache uma primitiva:** para $x>0$, uma primitiva de $\frac{1}{x}$ é $F(x)=\ln x$.`,
            r`**Aplique os limites de $1$ até $e$:** $$\int_1^e \frac{1}{x}\,dx = \Big[\ln x\Big]_1^e = \ln e - \ln 1 = 1 - 0 = 1.$$`,
          ],
          answer: r`$1$`,
          takeaway: r`A notação $\big[F(x)\big]_a^b$ significa exatamente $F(b)-F(a)$: sempre o valor no limite de cima menos o valor no limite de baixo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Parte 1 combinada com a regra da cadeia",
          open: true,
          statement: r`Derive $\displaystyle F(x)=\int_0^{x^2}\sqrt{1+t^3}\,dt$.`,
          understand: r`Não sabemos achar uma primitiva elementar de $\sqrt{1+t^3}$ — e nem precisamos! A pergunta pede apenas $F'(x)$, que sai pela Parte 1 do TFC junto com a regra da cadeia porque o limite superior é $x^2$ em vez de $x$.`,
          steps: [
            r`**Enxergue a função composta:** chame $g(u)=\displaystyle\int_0^u \sqrt{1+t^3}\,dt$. Então $F(x)=g(x^2)$.`,
            r`**Aplique o TFC em $g(u)$:** pela Parte 1, $g'(u)=\sqrt{1+u^3}$.`,
            r`**Use a regra da cadeia:** $F'(x)=g'(x^2)\cdot (x^2)'$. Trocando $u$ por $x^2$ e multiplicando por $(x^2)'=2x$: $$F'(x)=\sqrt{1+(x^2)^3}\cdot 2x = 2x\sqrt{1+x^6}.$$`,
          ],
          answer: r`$F'(x)=2x\sqrt{1+x^6}$`,
          pitfalls: [
            r`Tentar calcular a integral primeiro (é perda de tempo e $\sqrt{1+t^3}$ não tem primitiva elementar).`,
            r`Esquecer de multiplicar pela derivada do limite de cima $(x^2)'=2x$, ou deixar a variável muda $t$ na resposta.`,
          ],
        },
      ],
    },
    {
      id: "substituicao",
      title: "Substituição",
      blocks: [
        {
          type: "text",
          text: r`Muitas integrais não estão na tabela porque vêm de uma **regra da cadeia**. Lembre que $\frac{d}{dx}[F(g(x))]=F'(g(x))\cdot g'(x)$. O método da **substituição** (ou troca de variável $u$) desfaz exatamente essa regra da cadeia quando você identifica uma função "de dentro" $u=g(x)$ acompanhada da sua derivada $g'(x)$ multiplicando.`,
        },
        {
          type: "recipe",
          title: "Como aplicar a substituição sem se perder",
          steps: [
            r`**Escolha $u$:** procure uma expressão "presa" dentro de uma raiz, potência, exponencial, seno/cosseno ou denominador cuja derivada também apareça multiplicando (a menos de uma constante numérica).`,
            r`**Calcule $du$:** derive $u$ para achar $du = g'(x)\,dx$ e isole o pedaço com $dx$ que aparece na integral.`,
            r`**Troque tudo para $u$:** reescreva a integral inteira usando apenas $u$ e $du$. Nunca deixe $x$ e $u$ misturados!`,
            r`**Finalize conforme o tipo:** se for *indefinida*, integre em $u$ e volte para $x$ no final; se for *definida*, troque também os limites ($x=a\to u(a)$ e $x=b\to u(b)$) e resolva direto em $u$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Substituição em integral indefinida",
          open: true,
          statement: r`Calcule $\displaystyle\int 2x\sqrt{x^2+1}\,dx$.`,
          understand: r`Dentro da raiz temos $x^2+1$, cuja derivada é exatamente $2x$, que já está multiplicando o $dx$ lá fora. Esse é o sinal clássico da substituição.`,
          steps: [
            r`**Defina $u$ e $du$:** tome $u=x^2+1$. Derivando, temos $\frac{du}{dx}=2x$, ou seja, $du=2x\,dx$.`,
            r`**Reescreva a integral em $u$:** o bloco $2x\,dx$ vira $du$, e $\sqrt{x^2+1}$ vira $\sqrt{u}=u^{1/2}$: $$\int 2x\sqrt{x^2+1}\,dx = \int u^{1/2}\,du.$$`,
            r`**Integre em $u$ e volte para $x$:** $$\int u^{1/2}\,du = \frac{u^{3/2}}{3/2}+C = \frac{2}{3}u^{3/2}+C = \frac{2}{3}(x^2+1)^{3/2}+C.$$`,
          ],
          answer: r`$\frac23(x^2+1)^{3/2}+C$`,
          takeaway: r`Se no lugar de $2x$ aparecesse apenas $x$, ainda funcionaria: você escreveria $x\,dx = \frac{1}{2}\,du$ e puxaria o $\frac{1}{2}$ para fora da integral.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 6 — Substituição em integral definida (trocando limites)",
          open: true,
          statement: r`Calcule $\displaystyle\int_0^{\pi/2}\sen^2x\cos x\,dx$.`,
          understand: r`Temos $(\sen x)^2$ multiplicado por $\cos x$, que é a derivada de $\sen x$. Como a integral é definida, trocar os limites de integração junto com $u$ evita ter que voltar para $x$ depois.`,
          steps: [
            r`**Escolha $u$ e ache $du$:** tome $u=\sen x$, o que dá $du=\cos x\,dx$.`,
            r`**Atualize os limites para $u$:** quando $x=0$, $u=\sen 0=0$; quando $x=\frac{\pi}{2}$, $u=\sen\left(\frac{\pi}{2}\right)=1$.`,
            r`**Integre nos novos limites:** $$\int_0^{\pi/2}\sen^2x\cos x\,dx = \int_0^1 u^2\,du = \left[\frac{u^3}{3}\right]_0^1 = \frac{1^3}{3}-\frac{0^3}{3}=\frac{1}{3}.$$`,
          ],
          answer: r`$\dfrac13$`,
          pitfalls: [
            r`Escrever $\left[\frac{u^3}{3}\right]_0^{\pi/2}$: misturar a variável $u$ com os limites antigos de $x$ é um dos erros mais comuns de prova.`,
          ],
        },
        {
          type: "warning",
          text: r`Em integral definida, **troque os limites para $u$** ou **volte para $x$ antes de substituir os números**. Nunca avalie uma expressão em $u$ usando os limites originais de $x$.`,
        },
      ],
    },
    {
      id: "partes-e-fracoes",
      title: "Por partes e frações parciais",
      blocks: [
        {
          type: "text",
          text: r`Quando a substituição não resolve — por exemplo, em produtos de funções de tipos diferentes como $x e^{2x}$ ou $x\cos x$, onde uma não é a derivada da "parte de dentro" da outra — usamos a **integração por partes**, que é a regra do produto ao contrário.`,
        },
        {
          type: "formula",
          title: "Integração por partes",
          text: r`$$\int u\,dv=uv-\int v\,du$$ Partindo da regra do produto $(uv)'=u'v+uv'$, integramos os dois lados e isolamos $\int u\,dv$. A ideia é trocar uma integral difícil ($\int u\,dv$) por outra mais simples ($\int v\,du$).`,
        },
        {
          type: "intuition",
          title: "Como escolher u e dv (regra LIATE)",
          text: r`Escolha para **$u$** o fator que **simplifica ao derivar**, e para **$dv$** o que você sabe integrar facilmente. Na prática, a ordem de preferência **LIATE** para escolher $u$ quase sempre acerta de primeira: **L**ogaritmos ($\ln x$) → **I**nversas trigonométricas ($\arctg x$) → **A**lgébricas ($x^n$) → **T**rigonométricas ($\sen x, \cos x$) → **E**xponenciais ($e^x$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 7 — Integração por partes",
          open: true,
          statement: r`Calcule $\displaystyle\int xe^{2x}\,dx$.`,
          understand: r`Temos um produto de potência ($x$) por exponencial ($e^{2x}$). Pela ordem LIATE, a parte algébrica $x$ vem antes da exponencial, então escolhemos $u=x$ para que ela desapareça ao derivar.`,
          steps: [
            r`**Defina $u$ e $dv$:** tome $u=x$ e $dv=e^{2x}\,dx$.`,
            r`**Calcule $du$ (derivando $u$) e $v$ (integrando $dv$):** $du=dx$ e $v=\displaystyle\int e^{2x}\,dx = \frac{1}{2}e^{2x}$ (não precisa pôr $+C$ aqui, só no final).`,
            r`**Aplique a fórmula $uv-\int v\,du$:** $$\int xe^{2x}\,dx = x\cdot\frac{1}{2}e^{2x} - \int\frac{1}{2}e^{2x}\,dx = \frac{1}{2}xe^{2x} - \frac{1}{2}\int e^{2x}\,dx.$$`,
            r`**Resolva a integral restante:** como $\int e^{2x}\,dx = \frac{1}{2}e^{2x}$, obtemos $$\frac{1}{2}xe^{2x} - \frac{1}{2}\cdot\frac{1}{2}e^{2x} + C = \frac{1}{2}xe^{2x} - \frac{1}{4}e^{2x} + C.$$`,
          ],
          answer: r`$\frac12xe^{2x}-\frac14e^{2x}+C$`,
          pitfalls: [
            r`Esquecer o fator $\frac{1}{2}$ na segunda integral e escrever $-\frac{1}{2}e^{2x}$ no final em vez de $-\frac{1}{4}e^{2x}$.`,
            r`Trocar a escolha para $u=e^{2x}$ e $dv=x\,dx$: isso aumenta o grau de $x$ para $\frac{x^2}{2}$ e deixa a nova integral pior.`,
          ],
        },
        {
          type: "text",
          text: r`Já quando o integrando é um quociente de polinômios $\frac{P(x)}{Q(x)}$ em que a substituição direta não resolve, usamos **frações parciais**. A ideia é quebrar uma fração complicada em uma soma de frações bem simples, exatamente o inverso de tirar o MMC.`,
        },
        {
          type: "recipe",
          title: "Passo a passo das frações parciais",
          steps: [
            r`**Compare os graus:** o método exige $\text{grau}(P) < \text{grau}(Q)$. Se não for, faça a divisão de polinômios antes.`,
            r`**Fatore o denominador $Q(x)$:** escreva-o como produto de fatores de $1^\circ$ grau (ou quadráticos irredutíveis).`,
            r`**Separe em frações simples:** para cada fator linear distinto $(x-r)$, coloque $\frac{A}{x-r}$, iguale ao numerador original e descubra as constantes.`,
            r`**Integre cada fração simples:** cada termo $\frac{A}{x-r}$ vira $A\ln|x-r|$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 8 — Frações parciais com raízes distintas",
          open: true,
          statement: r`Calcule $\displaystyle\int\frac{dx}{x^2-1}$.`,
          understand: r`O numerador é $1$ (grau $0$) e o denominador $x^2-1$ (grau $2$) se fatora em $(x-1)(x+1)$. Como $1$ não é a derivada de $x^2-1$, separamos em duas frações simples.`,
          steps: [
            r`**Fatore e monte a decomposição:** $$\frac{1}{x^2-1}=\frac{1}{(x-1)(x+1)}=\frac{A}{x-1}+\frac{B}{x+1}.$$`,
            r`**Multiplique os dois lados por $(x-1)(x+1)$** para eliminar os denominadores: $$1 = A(x+1)+B(x-1).$$`,
            r`**Encontre $A$ e $B$ zerando um parêntese de cada vez:** para $x=1$, fica $1=2A \implies A=\frac{1}{2}$; para $x=-1$, fica $1=-2B \implies B=-\frac{1}{2}$.`,
            r`**Integre termo a termo e junte os logaritmos:** $$\int\left(\frac{1/2}{x-1}-\frac{1/2}{x+1}\right)dx = \frac{1}{2}\ln|x-1|-\frac{1}{2}\ln|x+1|+C = \frac{1}{2}\ln\left|\frac{x-1}{x+1}\right|+C.$$`,
          ],
          answer: r`$\dfrac12\ln\left|\dfrac{x-1}{x+1}\right|+C$`,
          takeaway: r`Na última linha usamos a propriedade $\ln a - \ln b = \ln(a/b)$ para deixar a resposta mais enxuta.`,
        },
        {
          type: "checkpoint",
          question: r`Qual técnica resolve de forma mais direta a integral $\displaystyle\int x\cos(x^2)\,dx$?`,
          options: [
            {
              label: r`Integração por partes, com $u=x$ e $dv=\cos(x^2)\,dx$`,
              feedback: r`Cuidado! Não existe primitiva elementar para $\int\cos(x^2)\,dx$, então você travaria logo ao tentar calcular $v$.`,
            },
            {
              label: r`Substituição simples, com $u=x^2$`,
              correct: true,
              feedback: r`Isso mesmo! Como $du=2x\,dx$, o fator $x\,dx$ vira $\frac{1}{2}\,du$ e a integral cai direto em $\frac{1}{2}\int\cos u\,du=\frac{1}{2}\sen(x^2)+C$. Sempre teste substituição antes de partir para partes.`,
            },
            {
              label: r`Frações parciais`,
              feedback: r`Frações parciais só servem para quocientes de polinômios $\frac{P(x)}{Q(x)}$, e aqui temos um produto com $\cos(x^2)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "areas-e-volumes",
      title: "Áreas e volumes",
      blocks: [
        {
          type: "text",
          text: r`A mesma ideia de fatiar uma região em tiras finas de largura $dx$ permite medir **áreas presas entre duas curvas** e até **volumes de sólidos 3D**. Se uma faixa vertical em $x$ vai da curva de baixo $g(x)$ até a curva de cima $f(x)$, a altura dela é sempre $f(x)-g(x)$ — mesmo que parte da região esteja abaixo do eixo $x$.`,
        },
        {
          type: "formula",
          title: "Área entre curvas",
          text: r`$$A=\int_a^b\big(\text{curva de cima}-\text{curva de baixo}\big)\,dx$$ Os limites $a$ e $b$ costumam ser os pontos onde as curvas se cruzam ($f(x)=g(x)$).`,
        },
        {
          type: "plot",
          plot: {
            alt: "Região entre a parábola 4 menos x ao quadrado e a reta x mais 2, de x igual a -2 até x igual a 1.",
            caption: "A área pintada vale 9/2.",
            x: [-3, 3],
            y: [-2, 5],
            curves: [
              { f: (x) => 4 - x * x, label: "y = 4 − x²", color: 1 },
              { f: (x) => x + 2, label: "y = x + 2", color: 2 },
            ],
            area: { top: (x) => 4 - x * x, bottom: (x) => x + 2, from: -2, to: 1 },
            points: [
              { x: -2, y: 0 },
              { x: 1, y: 3 },
            ],
          },
        },
        {
          type: "recipe",
          title: "Roteiro para área entre duas curvas",
          steps: [
            r`**Encontre os cruzamentos:** resolva $f(x)=g(x)$ para achar os extremos $a$ e $b$.`,
            r`**Descubra quem está por cima:** escolha um valor de $x$ no meio do intervalo $(a,b)$ e compare $f(x)$ com $g(x)$. (Se houver um cruzamento no meio, divida a integral em dois intervalos.)`,
            r`**Integre a diferença:** calcule $\displaystyle\int_a^b \big(y_{\text{cima}}-y_{\text{baixo}}\big)\,dx$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 9 — Área entre parábola e reta",
          open: true,
          statement: r`Calcule a área entre $y=4-x^2$ e $y=x+2$.`,
          understand: r`Primeiro achamos onde as duas curvas se encontram para descobrir os limites $a$ e $b$. Depois confirmamos qual está por cima no intervalo e integramos a diferença.`,
          steps: [
            r`**Ache os pontos de cruzamento** igualando as equações: $4-x^2=x+2 \implies x^2+x-2=0 \implies (x+2)(x-1)=0$, logo $x=-2$ e $x=1$.`,
            r`**Verifique quem está por cima:** testando $x=0\in(-2,1)$, a parábola dá $y=4$ e a reta dá $y=2$. Logo, $4-x^2$ fica por cima.`,
            r`**Monte e simplifique a integral:** $$A = \int_{-2}^{1}\big((4-x^2)-(x+2)\big)\,dx = \int_{-2}^{1}(2-x-x^2)\,dx.$$`,
            r`**Calcule a primitiva e avalie nos extremos:** $$\left[2x-\frac{x^2}{2}-\frac{x^3}{3}\right]_{-2}^{1} = \left(2-\frac{1}{2}-\frac{1}{3}\right)-\left(-4-\frac{4}{2}-\frac{-8}{3}\right) = \frac{7}{6}-\left(-\frac{10}{3}\right) = \frac{7}{6}+\frac{20}{6} = \frac{27}{6} = \frac{9}{2}.$$`,
          ],
          answer: r`$\dfrac92$`,
          pitfalls: [
            r`Errar o jogo de sinais ao avaliar no limite inferior $x=-2$: note que $-(-2)^3/3 = +8/3$, e ainda há o sinal de menos de $F(1)-F(-2)$.`,
          ],
        },
        {
          type: "text",
          text: r`Agora imagine girar a região sob $y=f(x)$ em torno do eixo $x$, formando um sólido simétrico (como um vaso ou um pião). Cada tira vertical de espessura $dx$ gira e vira uma moeda fina — um **disco** circular de raio $R=f(x)$ e área $\pi R^2 = \pi[f(x)]^2$. Somando o volume de todas essas fatias finas obtemos o volume total.`,
        },
        {
          type: "formula",
          title: "Volume de revolução (discos)",
          text: r`Girando em torno do eixo $x$ a região sob $y=f(x)$ de $a$ até $b$: $$V=\pi\int_a^b \big[f(x)\big]^2\,dx$$`,
        },
        {
          type: "warning",
          text: r`No volume de revolução, **não esqueça o $\pi$** fora da integral nem de **elevar $f(x)$ ao quadrado antes de integrar**. E se o sólido for oco (região entre duas curvas girando em torno do eixo $x$), faça $\pi\int_a^b\big(R_{\text{ext}}^2 - r_{\text{int}}^2\big)\,dx$ — nunca $(R_{\text{ext}}-r_{\text{int}})^2$!`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int(6x^2-4x+5)\,dx$.`,
        hint: r`Termo a termo.`,
        steps: [r`$\int6x^2\,dx=2x^3$, $\int-4x\,dx=-2x^2$ e $\int5\,dx=5x$.`],
        answer: r`$2x^3-2x^2+5x+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_1^4 3\sqrt x\,dx$.`,
        hint: r`$\sqrt x=x^{1/2}$.`,
        steps: [
          r`Uma primitiva de $3x^{1/2}$ é $2x^{3/2}$.`,
          r`$2\cdot 4^{3/2}-2\cdot 1=16-2$.`,
        ],
        answer: r`$14$`,
      },
      {
        statement: r`Ache $f$ sabendo que $f'(x)=4x-1$ e $f(1)=5$.`,
        hint: r`Integre e use a condição para achar o $C$.`,
        steps: [
          r`$f(x)=2x^2-x+C$.`,
          r`$f(1)=2-1+C=5$ dá $C=4$.`,
        ],
        answer: r`$f(x)=2x^2-x+4$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\frac{x}{x^2+4}\,dx$.`,
        hint: r`Tome $u=x^2+4$.`,
        steps: [
          r`$du=2x\,dx$, logo $x\,dx=\frac12du$.`,
          r`$\displaystyle\frac12\int\frac{du}{u}=\frac12\ln|u|+C$. Como $x^2+4>0$, o módulo é dispensável.`,
        ],
        answer: r`$\frac12\ln(x^2+4)+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1xe^{-x}\,dx$.`,
        hint: r`Por partes, com $u=x$.`,
        steps: [
          r`$u=x$ e $dv=e^{-x}\,dx$ dão $du=dx$ e $v=-e^{-x}$.`,
          r`$\left[-xe^{-x}\right]_0^1+\displaystyle\int_0^1e^{-x}\,dx=-\frac1e+\left(1-\frac1e\right)$.`,
        ],
        answer: r`$1-\dfrac2e$`,
      },
      {
        statement: r`Calcule a área entre $y=x^2$ e $y=2x$.`,
        hint: r`Ache os cruzamentos e veja quem está por cima.`,
        steps: [
          r`$x^2=2x$ dá $x=0$ e $x=2$. Em $x=1$: $2>1$, a reta está por cima.`,
          r`$\displaystyle\int_0^2(2x-x^2)\,dx=\left[x^2-\frac{x^3}{3}\right]_0^2=4-\frac83$.`,
        ],
        answer: r`$\dfrac43$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^{\pi/4}\tg x\,\sec^2x\,dx$.`,
        hint: r`Tome $u=\tg x$.`,
        steps: [
          r`$du=\sec^2x\,dx$. Os limites viram $u=0$ e $u=1$.`,
          r`$\displaystyle\int_0^1u\,du=\frac12$.`,
        ],
        answer: r`$\dfrac12$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\frac{\ln x}{x^2}\,dx$.`,
        hint: r`Por partes, com $u=\ln x$.`,
        steps: [
          r`$u=\ln x$ e $dv=x^{-2}\,dx$ dão $du=\frac{dx}{x}$ e $v=-\frac1x$.`,
          r`$-\dfrac{\ln x}{x}+\displaystyle\int\frac{dx}{x^2}=-\dfrac{\ln x}{x}-\dfrac1x+C$.`,
        ],
        answer: r`$-\dfrac{\ln x+1}{x}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\frac{x+5}{x^2+x-2}\,dx$.`,
        hint: r`$x^2+x-2=(x+2)(x-1)$.`,
        steps: [
          r`Escreva $x+5=A(x-1)+B(x+2)$.`,
          r`Com $x=1$: $6=3B$, logo $B=2$. Com $x=-2$: $3=-3A$, logo $A=-1$.`,
          r`A integral é $\displaystyle\int\left(\frac{-1}{x+2}+\frac{2}{x-1}\right)dx$.`,
        ],
        answer: r`$2\ln|x-1|-\ln|x+2|+C$`,
      },
      {
        statement: r`A região entre $y=x(2-x)$ e o eixo $x$ gira em torno do eixo $x$. Qual é o volume do sólido?`,
        hint: r`Os limites são os zeros da função. Expanda o quadrado antes de integrar.`,
        steps: [
          r`A curva corta o eixo em $x=0$ e $x=2$.`,
          r`$V=\pi\displaystyle\int_0^2x^2(2-x)^2\,dx=\pi\int_0^2(4x^2-4x^3+x^4)\,dx$.`,
          r`$\pi\left[\frac{4x^3}{3}-x^4+\frac{x^5}{5}\right]_0^2=\pi\left(\frac{32}{3}-16+\frac{32}{5}\right)$.`,
        ],
        answer: r`$\dfrac{16\pi}{15}$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int e^{2x}\cos x\,dx$.`,
        hint: r`Por partes duas vezes: a integral original reaparece, e você a isola.`,
        steps: [
          r`Chame a integral de $I$. Com $u=e^{2x}$ e $dv=\cos x\,dx$: $I=e^{2x}\sen x-2\displaystyle\int e^{2x}\sen x\,dx$.`,
          r`De novo, com $u=e^{2x}$ e $dv=\sen x\,dx$: $\displaystyle\int e^{2x}\sen x\,dx=-e^{2x}\cos x+2I$.`,
          r`Substituindo: $I=e^{2x}\sen x+2e^{2x}\cos x-4I$, logo $5I=e^{2x}(\sen x+2\cos x)$.`,
        ],
        answer: r`$\dfrac{e^{2x}(\sen x+2\cos x)}{5}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{1}{x^3}\int_0^x\sen(t^2)\,dt$.`,
        hint: r`É $\frac00$: use L'Hôpital e o teorema fundamental.`,
        steps: [
          r`Numerador e denominador tendem a zero.`,
          r`Pelo teorema fundamental, a derivada de cima é $\sen(x^2)$. A de baixo é $3x^2$.`,
          r`$\dfrac{\sen(x^2)}{3x^2}=\dfrac13\cdot\dfrac{\sen(x^2)}{x^2}\to\dfrac13$.`,
        ],
        answer: r`$\dfrac13$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^{\pi/2}\frac{\sen^3x}{\sen^3x+\cos^3x}\,dx$ sem achar primitiva.`,
        hint: r`Troque $x$ por $\frac\pi2-x$ e some as duas integrais.`,
        steps: [
          r`Seja $I$ a integral. Com $x=\frac\pi2-t$, seno e cosseno trocam de lugar: $I=\displaystyle\int_0^{\pi/2}\frac{\cos^3t}{\cos^3t+\sen^3t}\,dt$.`,
          r`Some as duas formas: $2I=\displaystyle\int_0^{\pi/2}\frac{\sen^3x+\cos^3x}{\sen^3x+\cos^3x}\,dx=\int_0^{\pi/2}1\,dx=\frac\pi2$.`,
        ],
        answer: r`$\dfrac\pi4$`,
      },
    ],
  ],
  moreTopics: ["integrais", "tecnicas-de-integracao", "aplicacoes-da-integral"],
};
