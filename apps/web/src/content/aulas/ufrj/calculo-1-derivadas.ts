import type { Lesson } from "../types";

const r = String.raw;

export const derivadasDeFuncoes: Lesson = {
  slug: "derivadas-de-funcoes",
  title: "Derivadas de funções",
  summary: "Definição, reta tangente, tabela de derivadas e quando a derivada não existe.",
  goals: [
    "Calcular derivadas pela definição",
    "Achar retas tangentes",
    "Usar a tabela de derivadas",
    "Reconhecer pontos sem derivada",
  ],
  sections: [
    {
      id: "ideia-derivada",
      title: "Por que precisamos da derivada?",
      blocks: [
        {
          type: "text",
          text: r`Imagine uma viagem de carro de 120 km feita em 2 horas. Sua velocidade média foi de 60 km/h, mas o ponteiro do velocímetro não ficou parado em 60 o tempo inteiro: em um semáforo ele marcou 0, numa ultrapassagem marcou 90. Como medir a velocidade **exata em um único instante** $t = a$? É exatamente para isso que nasce a **derivada**.`,
        },
        {
          type: "intuition",
          title: "Da reta secante à reta tangente (o zoom infinito)",
          text: r`Se você ligar dois pontos do gráfico separados por uma distância $h$, terá uma **reta secante**, cuja inclinação mede a taxa de variação **média** no intervalo. Quando você aproxima o segundo ponto do primeiro ($h \to 0$), a secante gira e encosta na curva em um único ponto: ela vira a **reta tangente**, e sua inclinação é a taxa **instantânea**.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de f(x) = x² com a reta tangente y = 2x − 1 tocando a curva exatamente no ponto (1, 1).",
            caption: "Perto do ponto (1, 1), a curva y = x² praticamente se confunde com sua reta tangente y = 2x − 1, que tem inclinação f'(1) = 2.",
            x: [-0.5, 2.5],
            y: [-1, 4.5],
            curves: [
              { f: (x) => x * x, label: "f(x) = x²", color: 1 },
              { f: (x) => 2 * x - 1, label: "tangente em x = 1", color: 2, dashed: true },
            ],
            points: [{ x: 1, y: 1, label: "(1, 1)" }],
          },
        },
      ],
    },
    {
      id: "definicao",
      title: "Definição e reta tangente",
      blocks: [
        {
          type: "formula",
          title: "Definição da derivada em um ponto",
          text: r`$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$$ Quando esse limite existe, ele dá a **inclinação** da reta tangente ao gráfico de $f$ no ponto $(a, f(a))$, cuja equação é: $$y = f(a) + f'(a)(x-a)$$`,
        },
        {
          type: "list",
          items: [
            r`**$h$** é o pequeno passo dado a partir de $a$.`,
            r`**$f(a+h)-f(a)$** é quanto a altura $y$ mudou durante esse passo.`,
            r`**A razão $\dfrac{f(a+h)-f(a)}{h}$** é a inclinação da secante; o limite $h\to0$ transforma o passo em instante.`,
          ],
        },
        {
          type: "recipe",
          title: "Como calcular pela definição e montar a tangente",
          steps: [
            r`Monte o quociente $\dfrac{f(a+h)-f(a)}{h}$. Como $h=0$ sempre dá indeterminação $\dfrac{0}{0}$, nunca substitua $h=0$ direto.`,
            r`Use álgebra (expansão de potências, MMC ou racionalização) até **colocar $h$ em evidência no numerador** e cortá-lo com o $h$ de baixo.`,
            r`Só depois de cortar o $h$, faça $h\to0$ para obter $f'(a)$.`,
            r`Para a reta tangente, substitua o ponto $(a, f(a))$ e a inclinação $m=f'(a)$ em $y = f(a)+f'(a)(x-a)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Reta tangente a y = x³ em x = 1 pela definição",
          open: true,
          statement: r`Ache a equação da reta tangente a $f(x)=x^3$ no ponto de abscissa $a=1$, calculando $f'(1)$ pela definição.`,
          understand: r`Precisamos de duas peças para a reta: o ponto de tangência $(1, f(1))$ e a inclinação $f'(1)$, obtida pelo limite com $h\to0$.`,
          steps: [
            r`**Encontre o ponto na curva:** para $a=1$, temos $f(1)=1^3=1$. A reta passa por $(1,1)$.`,
            r`**Monte o quociente da definição em $a=1$:** $$\frac{f(1+h)-f(1)}{h}=\frac{(1+h)^3-1}{h}.$$`,
            r`**Expanda $(1+h)^3$ e corte o $h$:** usando $(1+h)^3=1+3h+3h^2+h^3$, o $1$ cancela: $$\frac{1+3h+3h^2+h^3-1}{h}=\frac{h(3+3h+h^2)}{h}=3+3h+h^2 \quad (h\ne0).$$`,
            r`**Faça $h\to0$ para achar a inclinação:** $$f'(1)=\lim_{h\to0}(3+3h+h^2)=3.$$`,
            r`**Monte a equação da reta tangente:** usando $y=f(1)+f'(1)(x-1)$, temos $y=1+3(x-1)=3x-2$.`,
          ],
          answer: r`$y=3x-2$`,
          pitfalls: [
            r`Esquecer de calcular $f(1)$ e usar $0$ no lugar de $f(1)$ na fórmula da reta.`,
            r`Expandir $(1+h)^3$ errado como $1+h^3$: lembre dos termos do meio $3h+3h^2$.`,
          ],
          takeaway: r`Na definição, o objetivo algébrico é sempre o mesmo: fazer o $h$ do denominador desaparecer antes de aplicar o limite.`,
        },
        {
          type: "checkpoint",
          question: r`Sabendo que $f(2)=5$ e $f'(2)=-3$, qual é a equação da reta tangente ao gráfico de $f$ em $x=2$?`,
          options: [
            {
              label: r`$y = 5 - 3(x - 2)$`,
              correct: true,
              feedback: r`Perfeito! O ponto é $(2,5)$ e a inclinação é $f'(2)=-3$, então $y = f(2) + f'(2)(x-2) = 5 - 3(x-2)$ (ou $y=-3x+11$).`,
            },
            {
              label: r`$y = -3 + 5(x - 2)$`,
              feedback: r`Você trocou os papéis de $f(2)$ e $f'(2)$: quem multiplica $(x-2)$ é a inclinação $f'(2)=-3$, e o termo isolado é a altura $f(2)=5$.`,
            },
            {
              label: r`$y = 5 - 3x$`,
              feedback: r`Cuidado: faltou deslocar para $x=2$ usando $(x-2)$. Desse jeito a reta passaria por $(0,5)$ em vez de $(2,5)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "tabela",
      title: "Tabela e derivabilidade",
      blocks: [
        {
          type: "text",
          text: r`Você não precisa abrir o limite com $h\to0$ toda vez que vai derivar. Uma vez provadas as derivadas das funções elementares pela definição, basta combiná-las com a **linearidade**: constantes multiplicando saem da derivada, e somas ou subtrações são derivadas termo a termo.`,
        },
        {
          type: "formula",
          title: "Derivadas que se usam o tempo todo",
          text: r`$$(c)'=0 \qquad (x^n)'=nx^{n-1} \qquad (e^x)'=e^x \qquad (\ln x)'=\frac1x$$ $$(\sen x)'=\cos x \qquad (\cos x)'=-\sen x \qquad (\tg x)'=\sec^2x$$ Além disso, $(af+bg)'=af'+bg'$ para quaisquer constantes $a$ e $b$.`,
        },
        {
          type: "intuition",
          title: "Três atalhos para não errar a tabela",
          text: r`Primeiro: a regra da potência $(x^n)'=nx^{n-1}$ vale para **qualquer expoente real** — inclusive negativos e frações, então reescreva $\frac{1}{x}=x^{-1}$ e $\sqrt{x}=x^{1/2}$ antes de derivar. Segundo: uma constante sozinha tem gráfico horizontal (inclinação $0$), por isso $(c)'=0$. Terceiro: nas trigonométricas básicas, a derivada do **co**sseno leva sinal de menos ($-\sen x$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Derivando raízes e frações com a regra da potência",
          open: true,
          statement: r`Calcule a derivada de $f(x)=4x^3-\dfrac{2}{x}+6\sqrt{x}-9$, para $x>0$.`,
          understand: r`Temos apenas soma e subtração de potências de $x$ multiplicadas por constantes. Antes de aplicar $(x^n)'=nx^{n-1}$, vamos escrever cada termo na forma $c\cdot x^n$.`,
          steps: [
            r`**Reescreva frações e raízes como potências:** $\dfrac{2}{x}=2x^{-1}$ e $\sqrt{x}=x^{1/2}$, logo $$f(x)=4x^3-2x^{-1}+6x^{1/2}-9.$$`,
            r`**Derive termo a termo descendo o expoente e subtraindo $1$:** $(x^3)'=3x^2$, $\;(x^{-1})'=-1x^{-2}$, $\;(x^{1/2})'=\frac12 x^{-1/2}$ e $(-9)'=0$.`,
            r`**Multiplique pelas constantes e simplifique:** $$f'(x)=4(3x^2)-2(-x^{-2})+6\left(\frac12 x^{-1/2}\right)-0 = 12x^2+\frac{2}{x^2}+\frac{3}{\sqrt{x}}.$$`,
          ],
          answer: r`$f'(x)=12x^2+\dfrac{2}{x^2}+\dfrac{3}{\sqrt{x}}$`,
          pitfalls: [
            r`Na potência negativa, errar a subtração: $-1-1=-2$ (e não $0$!).`,
            r`Achar que $\left(\frac{2}{x}\right)'=\frac{2}{1}=2$ derivando só embaixo em vez de reescrever como $2x^{-1}$.`,
          ],
        },
        {
          type: "text",
          text: r`Mas atenção: nem toda função contínua tem derivada em todo ponto! **Toda função derivável em $a$ é obrigatoriamente contínua em $a$**, porque para existir reta tangente o gráfico não pode quebrar. Porém, **a volta é falsa**: uma função pode ser contínua em $a$ e mesmo assim não ter derivada ali.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de f(x) = |x|, formando um V com um bico na origem (0, 0).",
            caption: "f(x) = |x| é contínua em x = 0, mas forma um bico: pela esquerda a inclinação é −1, pela direita é +1.",
            x: [-2.5, 2.5],
            y: [-0.5, 3],
            curves: [{ f: (x) => Math.abs(x), label: "f(x) = |x|", color: 1 }],
            points: [{ x: 0, y: 0, label: "bico em (0, 0)" }],
          },
        },
        {
          type: "compare",
          title: "Quando a derivada existe vs. Quando não existe",
          left: {
            label: "Existe f'(a)",
            tone: "good",
            items: [
              r`A função é **contínua** em $x=a$ (sem buracos nem saltos).`,
              r`As **derivadas laterais** $f'_-(a)$ e $f'_+(a)$ existem, são finitas e são **iguais**.`,
              r`O gráfico passa pelo ponto de forma suave, sem quinas.`,
            ],
          },
          right: {
            label: "Não existe f'(a)",
            tone: "bad",
            items: [
              r`**Descontinuidade:** se $f$ pula ou não está definida em $a$, já não é derivável.`,
              r`**Bico / quina:** como $|x|$ em $0$, onde a inclinação muda bruscamente de $-1$ para $+1$.`,
              r`**Tangente vertical:** como $\sqrt[3]{x}$ em $0$, onde a inclinação explode para $+\infty$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Em funções definidas por partes, **nunca** teste só se as derivadas laterais batem! Primeiro confira se a função é **contínua** no ponto de emenda (limites laterais iguais a $f(a)$). Se houver um salto, a função já não é derivável ali, mesmo que os dois pedaços tenham a mesma inclinação.`,
        },
        {
          type: "checkpoint",
          question: r`A função $f(x)=|x-3|$ é contínua e derivável em $x=3$?`,
          options: [
            {
              label: r`É contínua, mas não é derivável em $x=3$`,
              correct: true,
              feedback: r`Isso mesmo! Em $x=3$, os dois lados valem $0$ (então é contínua), mas à esquerda a inclinação é $-1$ e à direita é $+1$, formando um bico.`,
            },
            {
              label: r`É contínua e derivável, com $f'(3)=0$`,
              feedback: r`Não existe reta tangente única em um bico: a derivada à esquerda vale $-1$ e à direita vale $+1$. Como $-1\ne 1$, $f'(3)$ não existe.`,
            },
            {
              label: r`Não é nem contínua em $x=3$`,
              feedback: r`Ela é contínua sim: $\lim_{x\to 3}|x-3|=0=f(3)$, o gráfico não quebra, apenas faz uma quina.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Derive $f(x)=5x^4-3x^2+7$.`,
        hint: r`Termo a termo.`,
        steps: [r`$20x^3-6x$.`],
        answer: r`$f'(x)=20x^3-6x$`,
      },
      {
        statement: r`Use a definição para derivar $f(x)=\sqrt x$.`,
        hint: r`Racionalize o numerador.`,
        steps: [r`$\dfrac{\sqrt{x+h}-\sqrt x}{h}=\dfrac{1}{\sqrt{x+h}+\sqrt x}\to\dfrac1{2\sqrt x}$.`],
        answer: r`$f'(x)=\dfrac{1}{2\sqrt x}$`,
      },
    ],
    [
      {
        statement: r`Ache a reta tangente a $y=\dfrac1x$ em $x=2$.`,
        hint: r`$f'(x)=-\frac1{x^2}$.`,
        steps: [r`Ponto $\left(2,\frac12\right)$, inclinação $-\frac14$: $y=\frac12-\frac14(x-2)$.`],
        answer: r`$y=-\dfrac x4+1$`,
      },
    ],
    [
      {
        statement: r`$f(x)=|x-1|$ é derivável em $x=1$?`,
        hint: r`Calcule as derivadas laterais.`,
        steps: [r`Pela direita, $f=x-1$, com derivada $1$. Pela esquerda, $f=1-x$, com derivada $-1$.`],
        answer: r`Não: as derivadas laterais são $-1$ e $1$`,
      },
    ],
    [
      {
        statement: r`Ache $a$ e $b$ para que $f(x)=x^2$ (se $x\le1$) e $f(x)=ax+b$ (se $x>1$) seja derivável em $x=1$.`,
        hint: r`Precisa ser contínua e ter as derivadas laterais iguais.`,
        steps: [r`Continuidade: $1=a+b$. Derivadas: $2=a$.`],
        answer: r`$a=2$ e $b=-1$`,
      },
    ],
  ],
  moreTopics: ["derivadas"],
};

export const tecnicasDeDerivacao: Lesson = {
  slug: "tecnicas-de-derivacao",
  title: "Técnicas de derivação",
  summary: "Produto, quociente, cadeia, derivação implícita, logarítmica e funções inversas.",
  goals: [
    "Combinar as regras do produto, quociente e cadeia",
    "Derivar implicitamente",
    "Usar a derivação logarítmica",
    "Derivar as funções trigonométricas inversas",
  ],
  sections: [
    {
      id: "regras",
      title: "Produto, quociente e cadeia",
      blocks: [
        {
          type: "text",
          text: r`Somar funções é tranquilo, porque a derivada se distribui na soma. Mas quando duas funções aparecem **multiplicadas**, **divididas** ou **encaixadas uma dentro da outra**, você não pode simplesmente derivar cada pedaço separado — é aí que entram as três grandes regras de derivação.`,
        },
        {
          type: "compare",
          title: "O que pode vs. O que é proibido",
          left: {
            label: "Vale direto",
            tone: "good",
            items: [
              r`Soma/subtração: $(f+g)'=f'+g'$.`,
              r`Constante multiplicando: $(cf)'=cf'$.`,
            ],
          },
          right: {
            label: "Erro clássico de prova",
            tone: "bad",
            items: [
              r`**NÃO** faça $(f\cdot g)'=f'\cdot g'$!`,
              r`**NÃO** faça $(f/g)'=f'/g'$!`,
              r`**NÃO** esqueça o $g'(x)$ na função composta: $(\sen(3x))'\ne\cos(3x)$!`,
            ],
          },
        },
        {
          type: "formula",
          title: "As três regras fundamentais",
          text: r`$$\text{Produto: }(fg)'=f'g+fg' \qquad \text{Quociente: }\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$$ $$\text{Cadeia: }\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$$`,
        },
        {
          type: "intuition",
          title: "Como pensar sem decorar errado",
          text: r`No **produto**, cada fator tem sua vez de ser derivado enquanto o outro espera. No **quociente**, o numerador começa derivando o de cima ($f'g$) **menos** o inverso ($fg'$), dividido pelo de baixo ao quadrado — o sinal de menos exige respeitar essa ordem. Na **cadeia**, descasque a função de fora para dentro: derive a função externa mantendo o recheio congelado e multiplique pela derivada do recheio.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Combinando Regra do Produto e Regra da Cadeia",
          open: true,
          statement: r`Calcule a derivada de $y=x^2\cos(3x)$.`,
          understand: r`A estrutura principal é um produto $f(x)\cdot g(x)$ com $f(x)=x^2$ e $g(x)=\cos(3x)$. Para derivar $g(x)$, vamos precisar também da regra da cadeia.`,
          steps: [
            r`**Aplique a regra do produto** $(fg)'=f'g+fg'$ deixando as derivadas indicadas: $$y'=(x^2)'\cos(3x)+x^2\big(\cos(3x)\big)'.$$`,
            r`**Derive cada pedaço:** $(x^2)'=2x$. Já em $\cos(3x)$, a função de fora é $\cos(\text{u})$ (derivada $-\sen(\text{u})$) e a de dentro é $u=3x$ (derivada $3$), logo $\big(\cos(3x)\big)'=-\sen(3x)\cdot 3=-3\sen(3x)$.`,
            r`**Junte tudo e organize os sinais:** $$y'=2x\cos(3x)+x^2(-3\sen(3x))=2x\cos(3x)-3x^2\sen(3x).$$`,
          ],
          answer: r`$y'=2x\cos(3x)-3x^2\sen(3x)$`,
          pitfalls: [
            r`Esquecer de multiplicar por $3$ ao derivar $\cos(3x)$.`,
            r`Colocar o $3$ dentro do seno, escrevendo $-\sen(9x)$ em vez de $-3\sen(3x)$.`,
          ],
          takeaway: r`Quando uma função tem várias operações, identifique primeiro qual é a operação **mais externa** (aqui, o produto) e aplique a cadeia nos pedaços compostos.`,
        },
        {
          type: "formula",
          title: "Trigonométricas inversas e exponencial geral",
          text: r`$$(\arcsen x)'=\frac{1}{\sqrt{1-x^2}}\qquad (\arctg x)'=\frac1{1+x^2}\qquad (a^x)'=a^x\ln a$$ Quando o argumento for uma função $u(x)$, combine com a regra da cadeia multiplicando por $u'(x)$: por exemplo, $\big(\arctg(u)\big)'=\dfrac{u'}{1+u^2}$.`,
        },
        {
          type: "warning",
          text: r`Ao usar a cadeia com $\arctg(u)$ ou $\arcsen(u)$, o $u$ inteiro vai ao quadrado! Em $\arctg(2x)$, o denominador é $1+(2x)^2=1+4x^2$, e **não** $1+2x^2$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a derivada de $y=e^{x^2}$?`,
          options: [
            {
              label: r`$y'=e^{2x}$`,
              feedback: r`Não! Você derivou o expoente lá em cima em vez de manter $x^2$ dentro da exponencial e multiplicar pela derivada dele.`,
            },
            {
              label: r`$y'=x^2e^{x^2-1}$`,
              feedback: r`Cuidado: a regra $(x^n)'=nx^{n-1}$ só vale quando a base é $x$ e o expoente é constante, nunca para exponenciais como $e^{x^2}$.`,
            },
            {
              label: r`$y'=2xe^{x^2}$`,
              correct: true,
              feedback: r`Exato! Pela regra da cadeia, $(e^u)'=e^u\cdot u'$. Com $u=x^2$, temos $u'=2x$, logo $y'=2xe^{x^2}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "implicita-e-log",
      title: "Implícita e logarítmica",
      blocks: [
        {
          type: "text",
          text: r`Às vezes $y$ aparece misturado numa equação como $x^2y+y^2=5$ e isolar $y$ em função de $x$ é difícil ou impossível. Ainda assim, podemos achar a inclinação $y'=\dfrac{dy}{dx}$ diretamente usando a **derivação implícita**.`,
        },
        {
          type: "intuition",
          title: "Trate y como uma função escondida y(x)",
          text: r`Toda vez que você derivar um termo só com $x$ (como $x^3$), derive normalmente. Mas toda vez que derivar um termo com $y$ (como $y^2$), lembre que $y$ depende de $x$: pela regra da cadeia, $y^2$ é uma função composta, então $(y^2)'=2y\cdot y'$. E em produtos como $x^2y$, use a regra do produto!`,
        },
        {
          type: "recipe",
          title: "Roteiro da derivação implícita",
          steps: [
            r`Derive **os dois lados** da equação em relação a $x$ (não esqueça que a derivada de uma constante do lado direito é $0$).`,
            r`Se o problema pedir apenas o valor numérico de $y'$ em um ponto $(x_0, y_0)$, substitua $x_0$ e $y_0$ **imediatamente** — a conta fica muito menor.`,
            r`Se o problema pedir a fórmula geral de $y'$, passe todos os termos com $y'$ para um lado, coloque $y'$ em evidência e divida.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Derivação implícita num ponto",
          open: true,
          statement: r`Dada a curva $x^2y+y^2=5$, encontre o valor de $y'$ no ponto $(2,1)$.`,
          understand: r`Não precisamos isolar $y$. Basta derivar toda a equação em relação a $x$, tomando cuidado com o produto $x^2y$ e a cadeia em $y^2$, e depois substituir $x=2$ e $y=1$.`,
          steps: [
            r`**Derive os dois lados em $x$:** no termo $x^2y$, usamos a regra do produto; em $y^2$, a regra da cadeia; e $(5)'=0$: $$(2x)y + x^2y' + 2yy' = 0.$$`,
            r`**Substitua o ponto $(x,y)=(2,1)$:** $$2(2)(1) + 2^2 y' + 2(1)y' = 0 \implies 4 + 4y' + 2y' = 0.$$`,
            r`**Isole $y'$:** $6y'=-4$, portanto $y'=-\dfrac{4}{6}=-\dfrac{2}{3}$.`,
          ],
          answer: r`$y'=-\dfrac{2}{3}$`,
          pitfalls: [
            r`Derivar $5$ e continuar escrevendo $5$ do lado direito em vez de $0$.`,
            r`Esquecer a regra do produto em $x^2y$ e escrever $2xy'$ em vez de $2xy+x^2y'$.`,
          ],
        },
        {
          type: "text",
          text: r`Já a **derivação logarítmica** resolve dois tipos de dor de cabeça: **(1)** funções com $x$ **na base e no expoente ao mesmo tempo** (como $y=x^x$), onde nenhuma regra da tabela se aplica direto; e **(2)** expressões cheias de produtos, quocientes e raízes, porque o $\ln$ transforma tudo em somas e subtrações.`,
        },
        {
          type: "recipe",
          title: "Como fazer derivação logarítmica em 3 passos",
          steps: [
            r`Aplique $\ln$ dos dois lados e use as propriedades $\ln(ab)=\ln a+\ln b$, $\;\ln(a/b)=\ln a-\ln b\;$ e $\;\ln(a^b)=b\ln a$ para descer expoentes e quebrar produtos.`,
            r`Derive os dois lados em relação a $x$: o lado esquerdo $\ln y$ sempre vira $\dfrac{y'}{y}$.`,
            r`Multiplique tudo por $y$ e troque $y$ pela expressão original da função.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Derivando y = x^x por derivação logarítmica",
          open: true,
          statement: r`Derive $y=x^x$, para $x>0$.`,
          understand: r`Como a variável $x$ aparece tanto na base quanto no expoente, não podemos usar a regra da potência nem a da exponencial. Aplicar $\ln$ desce o expoente $x$.`,
          steps: [
            r`**Aplique $\ln$ dos dois lados** e use $\ln(x^x)=x\ln x$: $$\ln y = \ln(x^x) = x\ln x.$$`,
            r`**Derive implicitamente em relação a $x$** (usando regra da cadeia na esquerda e regra do produto na direita): $$\frac{y'}{y} = (x)'\ln x + x(\ln x)' = 1\cdot\ln x + x\cdot\frac{1}{x} = \ln x + 1.$$`,
            r`**Isole $y'$ multiplicando por $y$** e substituindo $y=x^x$: $$y' = y(\ln x + 1) = x^x(\ln x + 1).$$`,
          ],
          answer: r`$y'=x^x(\ln x+1)$`,
          pitfalls: [
            r`Tratar $x^x$ como potência ($x\cdot x^{x-1}=x^x$) ou como exponencial ($x^x\ln x$): na verdade, a resposta soma os dois efeitos!`,
          ],
          takeaway: r`Sempre que houver variável na base e no expoente, passe $\ln$ antes de derivar.`,
        },
        {
          type: "checkpoint",
          question: r`Para derivar $y=(\sen x)^x$ (com $\sen x>0$), qual é o primeiro passo correto?`,
          options: [
            {
              label: r`Aplicar a regra da potência: $y'=x(\sen x)^{x-1}\cos x$`,
              feedback: r`Errado: a regra da potência exige expoente constante, mas aqui o expoente é $x$.`,
            },
            {
              label: r`Aplicar $\ln$ nos dois lados para obter $\ln y = x\ln(\sen x)$`,
              correct: true,
              feedback: r`Isso! Descendo o expoente com o $\ln$, você transforma o problema numa derivada implícita com produto no lado direito.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Derive $y=x^2\sen x$.`,
        hint: r`Produto.`,
        steps: [r`$2x\sen x+x^2\cos x$.`],
        answer: r`$y'=2x\sen x+x^2\cos x$`,
      },
      {
        statement: r`Derive $y=\ln(3x^2+1)$.`,
        hint: r`Cadeia: $\frac{(\text{de dentro})'}{\text{de dentro}}$.`,
        steps: [r`$\dfrac{6x}{3x^2+1}$.`],
        answer: r`$y'=\dfrac{6x}{3x^2+1}$`,
      },
    ],
    [
      {
        statement: r`Derive $y=\operatorname{arctg}(2x)$.`,
        hint: r`$\frac1{1+u^2}\cdot u'$.`,
        steps: [r`$\dfrac{1}{1+4x^2}\cdot2$.`],
        answer: r`$y'=\dfrac{2}{1+4x^2}$`,
      },
    ],
    [
      {
        statement: r`Em $x^2+xy+y^3=3$, ache $y'$ no ponto $(1,1)$.`,
        hint: r`Derive implicitamente e substitua o ponto.`,
        steps: [r`$2x+y+xy'+3y^2y'=0$. Em $(1,1)$: $3+4y'=0$.`],
        answer: r`$y'=-\dfrac34$`,
      },
    ],
    [
      {
        statement: r`Derive $y=\dfrac{(x^2+1)^3\sqrt{x}}{x+2}$, para $x>0$.`,
        hint: r`Derivação logarítmica: o $\ln$ separa tudo em somas.`,
        steps: [
          r`$\ln y=3\ln(x^2+1)+\frac12\ln x-\ln(x+2)$.`,
          r`$\dfrac{y'}y=\dfrac{6x}{x^2+1}+\dfrac1{2x}-\dfrac1{x+2}$.`,
        ],
        answer: r`$y'=\dfrac{(x^2+1)^3\sqrt x}{x+2}\left(\dfrac{6x}{x^2+1}+\dfrac{1}{2x}-\dfrac{1}{x+2}\right)$`,
      },
    ],
  ],
  moreTopics: ["derivadas"],
};

export const lhopital: Lesson = {
  slug: "regra-de-lhopital",
  title: "Regra de L'Hôpital",
  summary: "Limites indeterminados resolvidos com derivadas, inclusive 0·∞, ∞−∞ e potências.",
  goals: [
    "Usar L'Hôpital em 0/0 e ∞/∞",
    "Transformar outras indeterminações em quociente",
    "Tratar potências com logaritmo",
  ],
  sections: [
    {
      id: "regra",
      title: "A regra de L'Hôpital",
      blocks: [
        {
          type: "text",
          text: r`Muitos limites travam em indeterminações do tipo $\frac{0}{0}$ ou $\frac{\infty}{\infty}$ que não saem por fatoração — como $\displaystyle\lim_{x\to 0}\frac{\sen x - x}{x^3}$. A **Regra de L'Hôpital** resolve esse impasse trocando a razão das funções pela razão de suas derivadas.`,
        },
        {
          type: "intuition",
          title: "Corrida de velocidades perto do ponto",
          text: r`Se tanto $f(x)$ quanto $g(x)$ vão para $0$ (ou $\infty$), o valor do quociente $\frac{f(x)}{g(x)}$ depende de **quem chega mais rápido**. E quem mede essa rapidez são justamente as derivadas $f'(x)$ e $g'(x)$.`,
        },
        {
          type: "formula",
          title: "Formas 0/0 e ∞/∞",
          text: r`Se $\displaystyle\lim_{x\to a}\frac{f(x)}{g(x)}$ for uma indeterminação $\frac{0}{0}$ ou $\frac{\infty}{\infty}$ (com $a$ finito ou $\pm\infty$) e o limite das derivadas existir (ou for $\pm\infty$), então: $$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}$$`,
        },
        {
          type: "compare",
          title: "Regra de L'Hôpital vs. Regra do Quociente",
          left: {
            label: "Em L'Hôpital (correto)",
            tone: "good",
            items: [
              r`Derive o numerador e o denominador **separadamente**: $\dfrac{f'(x)}{g'(x)}$.`,
              r`Confira se ainda é $\frac{0}{0}$ ou $\frac{\infty}{\infty}$ antes de aplicar de novo.`,
            ],
          },
          right: {
            label: "NUNCA faça isso no limite",
            tone: "bad",
            items: [
              r`Usar a regra do quociente $\dfrac{f'g-fg'}{g^2}$ — isso serve para derivar $f/g$, não para L'Hôpital.`,
              r`Aplicar L'Hôpital quando o limite já dá um número ou $\frac{\text{não zero}}{0}$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Armadilha mortal de prova:** só use L'Hôpital se o limite for $\frac{0}{0}$ ou $\frac{\infty}{\infty}$! Se você aplicar L'Hôpital num limite que não é indeterminado (como $\frac{2}{1}$ ou $\frac{1}{0}$), a resposta sai completamente errada.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Aplicando L'Hôpital duas vezes",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen x-x}{x^3}$.`,
          understand: r`Ao substituir $x=0$, obtemos $\frac{0-0}{0}=\frac{0}{0}$. Podemos aplicar L'Hôpital e verificar o que acontece em seguida.`,
          steps: [
            r`**1ª aplicação (forma $\frac{0}{0}$):** derive em cima e embaixo separadamente: $$\lim_{x\to0}\frac{\sen x-x}{x^3}=\lim_{x\to0}\frac{\cos x-1}{3x^2}.$$`,
            r`**Confira a nova indeterminação:** para $x=0$, $\cos 0 - 1 = 0$ e $3\cdot 0^2 = 0$. Ainda é $\frac{0}{0}$, então podemos aplicar L'Hôpital mais uma vez!`,
            r`**2ª aplicação:** derive novamente em cima e embaixo: $$\lim_{x\to0}\frac{\cos x-1}{3x^2}=\lim_{x\to0}\frac{-\sen x}{6x}.$$`,
            r`**Finalize (por L'Hôpital ou limite fundamental):** ainda é $\frac{0}{0}$! Usando $\lim_{x\to0}\frac{\sen x}{x}=1$ (ou derivando uma última vez para obter $\frac{-\cos x}{6}$): $$\lim_{x\to0}\frac{-\sen x}{6x}=-\frac{1}{6}.$$`,
          ],
          answer: r`$-\dfrac{1}{6}$`,
          pitfalls: [
            r`Derivar em cadeia sem conferir se a indeterminação continuou após cada passo.`,
          ],
          takeaway: r`Você pode encadear L'Hôpital quantas vezes precisar, desde que **cada** passo parta de $\frac{0}{0}$ ou $\frac{\infty}{\infty}$.`,
        },
        {
          type: "checkpoint",
          question: r`Um aluno calculou $\displaystyle\lim_{x\to 0}\frac{e^x}{x+1}$ aplicando L'Hôpital e obteve $\displaystyle\lim_{x\to 0}\frac{e^x}{1}=1$. O raciocínio está correto?`,
          options: [
            {
              label: r`Sim, a resposta é $1$, então o método funcionou`,
              feedback: r`Aqui deu $1$ por pura coincidência! Em $x=0$, o limite original vale $\frac{e^0}{0+1}=\frac{1}{1}=1$, **não** é $\frac{0}{0}$ nem $\frac{\infty}{\infty}$. Em quase todos os outros casos, usar L'Hôpital sem indeterminação dá resultado errado.`,
            },
            {
              label: r`Não: o limite nem era indeterminado, bastava substituir $x=0$ direto`,
              correct: true,
              feedback: r`Perfeito! L'Hôpital é proibido quando não há indeterminação $\frac{0}{0}$ ou $\frac{\infty}{\infty}$. Em $x=0$, $\frac{e^0}{0+1}=1$ sai na primeira substituição.`,
            },
          ],
        },
      ],
    },
    {
      id: "outras-formas",
      title: "Outras indeterminações",
      blocks: [
        {
          type: "text",
          text: r`Além de $\frac{0}{0}$ e $\frac{\infty}{\infty}$, existem outras cinco formas indeterminadas: $0\cdot\infty$, $\infty-\infty$, $1^\infty$, $0^0$ e $\infty^0$. L'Hôpital **não** se aplica diretamente a nenhuma delas — antes, você precisa usar álgebra para convertê-las em uma fração $\frac{0}{0}$ ou $\frac{\infty}{\infty}$.`,
        },
        {
          type: "recipe",
          title: "Como converter cada indeterminação para L'Hôpital",
          steps: [
            r`**Produto ($0\cdot\infty$):** reescreva $f\cdot g$ como $\dfrac{f}{1/g}$ ou $\dfrac{g}{1/f}$ (escolha jogar para o denominador o fator mais fácil de derivar, como $x\to\frac{1}{x}$, evitando jogar $\ln x$).`,
            r`**Diferença ($\infty-\infty$):** junte as duas parcelas numa fração só (tirando o MMC ou racionalizando) para virar $\frac{0}{0}$ ou $\frac{\infty}{\infty}$.`,
            r`**Potências ($1^\infty$, $0^0$, $\infty^0$):** chame a expressão de $y=f(x)^{g(x)}$, passe o logaritmo ($\ln y = g(x)\ln f(x)$, que vira $0\cdot\infty$), calcule $L=\lim\ln y$ e devolva **$e^L$** como resposta final.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Resolvendo uma potência indeterminada 1^∞",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{x\to 0^+}(1+2x)^{1/x}$.`,
          understand: r`Quando $x\to 0^+$, a base $1+2x\to 1$ e o expoente $1/x\to +\infty$. Temos a forma $1^\infty$, então usamos o logaritmo para derrubar o expoente.`,
          steps: [
            r`**Passe o $\ln$:** chamando $y=(1+2x)^{1/x}$, temos $$\ln y = \frac{1}{x}\ln(1+2x) = \frac{\ln(1+2x)}{x}.$$`,
            r`**Confira a indeterminação de $\ln y$:** quando $x\to 0^+$, $\ln(1+2x)\to\ln 1=0$ e $x\to 0$, logo é $\frac{0}{0}$.`,
            r`**Aplique L'Hôpital em $\ln y$:** derivando cima e baixo em $x$, $$\lim_{x\to 0^+}\ln y = \lim_{x\to 0^+}\frac{\frac{2}{1+2x}}{1} = \frac{2}{1+0} = 2.$$`,
            r`**Volte de $\ln y$ para $y$:** como $\lim\ln y = 2$, então $\lim y = e^2$.`,
          ],
          answer: r`$e^2$`,
          pitfalls: [
            r`Parar na metade do caminho e responder $2$ em vez de $e^2$!`,
            r`Esquecer de derivar o $2x$ dentro de $\ln(1+2x)$ pela regra da cadeia.`,
          ],
          takeaway: r`Em $1^\infty$, $0^0$ e $\infty^0$, você calcula o limite do $\ln$ e no último passo coloca tudo no expoente de $e$.`,
        },
        {
          type: "warning",
          text: r`Se você encontrou $\lim \ln y = L$, **a resposta do limite original é $e^L$**, nunca $L$. Deixe um lembrete visual no canto da folha toda vez que usar $\ln y$.`,
        },
        {
          type: "checkpoint",
          question: r`Ao calcular $\displaystyle\lim_{x\to 0^+} x^x$ (forma $0^0$), você encontra que $\displaystyle\lim_{x\to 0^+}\ln(x^x)=0$. Quanto vale o limite original?`,
          options: [
            {
              label: r`$0$`,
              feedback: r`Armadilha! $0$ é o limite de $\ln y$. Para voltar para $y$, você precisa fazer $e^0$.`,
            },
            {
              label: r`$1$`,
              correct: true,
              feedback: r`Exato! Como $\ln y \to 0$, então $y = e^{\ln y} \to e^0 = 1$.`,
            },
            {
              label: r`Não existe`,
              feedback: r`Existe sim: como $\lim\ln y = 0$ é finito e a exponencial é contínua, $\lim y = e^0 = 1$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{x}$.`,
        hint: r`$\frac00$.`,
        steps: [r`$\dfrac{2e^{2x}}{1}\to2$.`],
        answer: r`$2$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to\infty}\frac{\ln x}{x}$.`,
        hint: r`$\frac\infty\infty$.`,
        steps: [r`$\dfrac{1/x}{1}\to0$.`],
        answer: r`$0$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to0^+}x\ln x$.`,
        hint: r`$0\cdot\infty$: escreva $\frac{\ln x}{1/x}$.`,
        steps: [r`$\dfrac{1/x}{-1/x^2}=-x\to0$.`],
        answer: r`$0$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to\infty}\left(1+\frac3x\right)^x$.`,
        hint: r`$1^\infty$: estude $x\ln\left(1+\frac3x\right)$.`,
        steps: [
          r`$\dfrac{\ln(1+3/x)}{1/x}$ é $\frac00$. Derivando: $\dfrac{\frac{-3/x^2}{1+3/x}}{-1/x^2}=\dfrac{3}{1+3/x}\to3$.`,
        ],
        answer: r`$e^3$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to0}\left(\frac1x-\frac1{\sen x}\right)$.`,
        hint: r`Junte: $\frac{\sen x-x}{x\sen x}$.`,
        steps: [
          r`$\frac00$: $\dfrac{\cos x-1}{\sen x+x\cos x}$, ainda $\frac00$.`,
          r`$\dfrac{-\sen x}{2\cos x-x\sen x}\to\dfrac02$.`,
        ],
        answer: r`$0$`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-derivada"],
};

export const taxas: Lesson = {
  slug: "taxa-de-variacao-e-taxas-relacionadas",
  title: "Taxa de variação e taxas relacionadas",
  summary: "Derivada como velocidade e problemas em que várias grandezas mudam juntas.",
  goals: [
    "Interpretar a derivada como taxa",
    "Montar e resolver taxas relacionadas",
  ],
  sections: [
    {
      id: "taxa",
      title: "Derivada como taxa",
      blocks: [
        {
          type: "text",
          text: r`Fora dos gráficos, a derivada $f'(a)$ responde a uma pergunta prática: **com que rapidez a grandeza $f$ está variando no instante (ou ponto) $a$?** Na Física, se $s(t)$ é a posição no tempo $t$, então $v(t)=s'(t)$ é a velocidade e $a(t)=v'(t)=s''(t)$ é a aceleração. Na Economia, se $C(q)$ é o custo para produzir $q$ unidades, $C'(q)$ é o custo marginal.`,
        },
        {
          type: "intuition",
          title: "Como ler o sinal e a unidade da derivada",
          text: r`A unidade de $f'(x)$ é sempre (unidade de $f$) / (unidade de $x$) (como $\text{m/s}$ ou $\text{cm}^3/\text{s}$). Se $f'(a)>0$, a quantidade está **aumentando**; se $f'(a)<0$, está **diminuindo** (como água vazando de um tanque); e se $f'(a)=0$, está momentaneamente **parada** naquele instante.`,
        },
        {
          type: "checkpoint",
          question: r`Se $V(t)$ representa o volume de água em um reservatório (em litros) após $t$ minutos, o que significa $V'(10)=-4$?`,
          options: [
            {
              label: r`No instante $t=10\text{ min}$, ainda restam $-4$ litros de água`,
              feedback: r`Não: quem dá o volume atual é $V(10)$, nunca $V'(10)$ (além disso, volume não é negativo).`,
            },
            {
              label: r`No instante $t=10\text{ min}$, o reservatório está perdendo água à taxa de $4\text{ L/min}$`,
              correct: true,
              feedback: r`Perfeito! O sinal negativo indica diminuição, e o valor $4$ na unidade litros por minuto dá a taxa instantânea naquele momento.`,
            },
          ],
        },
      ],
    },
    {
      id: "relacionadas",
      title: "Taxas relacionadas",
      blocks: [
        {
          type: "text",
          text: r`Em muitos problemas, duas ou mais grandezas dependem do tempo $t$ e estão presas pela mesma fórmula geométrica — por exemplo, quando você enche um balão esférico, o raio $r(t)$ e o volume $V(t)$ crescem juntos. Conhecendo a taxa de uma delas, descobrimos a taxa da outra usando **derivação implícita no tempo $t$**.`,
        },
        {
          type: "intuition",
          title: "Por que aparece dr/dt se não há t na fórmula?",
          text: r`Embora a fórmula $V=\frac{4}{3}\pi r^3$ não mostre a letra $t$, tanto $V$ quanto $r$ são funções de $t$. Por isso, ao derivar $r^3$ em relação a $t$, a regra da cadeia faz surgir o fator $\dfrac{dr}{dt}$: $\;\dfrac{d}{dt}(r^3)=3r^2\dfrac{dr}{dt}$.`,
        },
        {
          type: "recipe",
          title: "Roteiro de 4 passos para taxas relacionadas",
          steps: [
            r`**Identifique e nomeie:** faça um esboço, dê letras ao que **varia** com o tempo $t$ e anote qual taxa foi dada e qual você quer achar (com os sinais certos: $+ $ se cresce, $- $ se diminui).`,
            r`**Escreva a equação de ligação:** relacione as variáveis usando geometria (Pitágoras, volume, área, semelhança de triângulos).`,
            r`**Derive em relação a $t$:** aplique $\frac{d}{dt}$ dos dois lados usando a regra da cadeia.`,
            r`**Só agora substitua os valores do instante:** troque as letras pelos números do instante pedido e isole a taxa desconhecida.`,
          ],
        },
        {
          type: "warning",
          text: r`**O erro clássico número 1:** substituir o valor instantâneo (como $r=5$ cm) *antes* de derivar! Se você coloca $r=5$ antes de derivar, a fórmula vira constante e a derivada dá zero. Sempre derive **primeiro** e substitua **depois**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Balão esférico recebendo ar",
          open: true,
          statement: r`Um balão esférico recebe ar a $100\text{ cm}^3/\text{s}$. Com que velocidade o raio cresce quando ele mede $5$ cm?`,
          understand: r`Temos a taxa de variação do volume $\frac{dV}{dt}=+100\text{ cm}^3/\text{s}$ (positiva porque o balão está enchendo) e queremos $\frac{dr}{dt}$ no instante em que $r=5$ cm.`,
          steps: [
            r`**Escreva a equação que liga $V$ e $r$:** o volume da esfera é $$V=\frac43\pi r^3.$$`,
            r`**Derive os dois lados em relação a $t$:** tratando $V=V(t)$ e $r=r(t)$ pela regra da cadeia, $$\frac{dV}{dt}=\frac43\pi\cdot 3r^2\frac{dr}{dt}=4\pi r^2\frac{dr}{dt}.$$`,
            r`**Substitua os dados do instante ($\frac{dV}{dt}=100$ e $r=5$):** $$100=4\pi\cdot 5^2\cdot\frac{dr}{dt}=100\pi\frac{dr}{dt}.$$`,
            r`**Isole $\frac{dr}{dt}$:** dividindo os dois lados por $100\pi$, obtemos $\dfrac{dr}{dt}=\dfrac{1}{\pi}\text{ cm/s}$.`,
          ],
          answer: r`$\dfrac{dr}{dt}=\dfrac1\pi\approx0{,}32$ cm/s`,
          pitfalls: [
            r`Colocar $r=5$ dentro de $V=\frac43\pi r^3$ antes de derivar.`,
            r`Esquecer de elevar $r=5$ ao quadrado em $4\pi r^2$.`,
          ],
          takeaway: r`Repare no significado físico: como a área da superfície ($4\pi r^2$) aumenta com o raio, o mesmo $100\text{ cm}^3/\text{s}$ de ar faz o raio crescer mais devagar quando o balão já está grande.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Onda circular crescendo",
          open: false,
          statement: r`Uma pedra cai em um lago e cria uma onda circular cujo raio cresce a $3\text{ cm/s}$. Com que rapidez a área do círculo cresce quando o raio mede $10\text{ cm}$?`,
          understand: r`Queremos $\frac{dA}{dt}$ no instante $r=10$, sabendo que $\frac{dr}{dt}=3\text{ cm/s}$. A fórmula que liga área e raio é $A=\pi r^2$.`,
          steps: [
            r`**Derive $A=\pi r^2$ em relação a $t$:** $\dfrac{dA}{dt}=2\pi r\dfrac{dr}{dt}$.`,
            r`**Substitua $r=10$ e $\frac{dr}{dt}=3$:** $\dfrac{dA}{dt}=2\pi(10)(3)=60\pi\text{ cm}^2/\text{s}$.`,
          ],
          answer: r`$60\pi\text{ cm}^2/\text{s}$`,
        },
        {
          type: "checkpoint",
          question: r`Em um problema de taxas relacionadas sobre um círculo de área $A=\pi r^2$, queremos $\frac{dA}{dt}$ quando $r=4\text{ m}$. Qual é o momento certo de substituir $r=4$?`,
          options: [
            {
              label: r`Antes de derivar, calculando $A=16\pi$ primeiro`,
              feedback: r`Não! Se você trocar $r$ por $4$ antes de derivar, a derivada de $16\pi$ dará $0$, apagando o movimento do raio.`,
            },
            {
              label: r`Somente depois de derivar a equação em relação a $t$`,
              correct: true,
              feedback: r`Correto! Primeiro obtemos $\frac{dA}{dt}=2\pi r\frac{dr}{dt}$, e só então colocamos $r=4$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Uma partícula tem posição $s(t)=t^3-6t^2+9t$. Em que instantes ela está parada, e qual é a aceleração em $t=2$?`,
        hint: r`Parada quando $v=s'=0$.`,
        steps: [r`$v=3t^2-12t+9=3(t-1)(t-3)$; $a=6t-12$.`],
        answer: r`Parada em $t=1$ e $t=3$; $a(2)=0$`,
      },
      {
        statement: r`O lado de um quadrado cresce $2$ cm/s. Com que rapidez cresce a área quando o lado mede $5$ cm?`,
        hint: r`$A=\ell^2$.`,
        steps: [r`$\dfrac{dA}{dt}=2\ell\dfrac{d\ell}{dt}=2\cdot5\cdot2$.`],
        answer: r`$20\text{ cm}^2/\text{s}$`,
      },
    ],
    [
      {
        statement: r`Uma escada de $10$ m está apoiada numa parede, e o pé se afasta a $1$ m/s. Com que velocidade o topo desce quando o pé está a $6$ m da parede?`,
        hint: r`$x^2+y^2=100$; nesse instante, $y=8$.`,
        steps: [r`$2xx'+2yy'=0$: $6\cdot1+8y'=0$.`],
        answer: r`O topo desce a $0{,}75$ m/s`,
      },
    ],
    [
      {
        statement: r`Uma pessoa de $2$ m se afasta de um poste de $6$ m a $1{,}5$ m/s. Com que velocidade se move a ponta da sombra?`,
        hint: r`Semelhança: $\frac{6}{x+s}=\frac{2}{s}$, com $x$ a distância ao poste e $s$ a sombra.`,
        steps: [
          r`$6s=2x+2s$, logo $s=\frac x2$. A ponta está em $x+s=\frac32x$.`,
          r`$\frac32\cdot1{,}5$.`,
        ],
        answer: r`$2{,}25$ m/s`,
      },
    ],
    [
      {
        statement: r`Um tanque cônico de ponta para baixo tem altura $6$ m e raio do topo $3$ m. A água sai a $2\text{ m}^3/\text{min}$. Com que velocidade o nível baixa quando a água está a $4$ m?`,
        hint: r`$r=\frac h2$, então $V=\frac{\pi h^3}{12}$.`,
        steps: [r`$\dfrac{dV}{dt}=\dfrac{\pi h^2}{4}\dfrac{dh}{dt}$: $-2=4\pi\dfrac{dh}{dt}$.`],
        answer: r`O nível baixa a $\dfrac1{2\pi}\approx0{,}16$ m/min`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-derivada"],
};

export const esboco: Lesson = {
  slug: "esboco-de-grafico",
  title: "Esboço de gráfico",
  summary: "Domínio, assíntotas, crescimento, extremos e concavidade, juntos num desenho.",
  goals: [
    "Seguir o roteiro de esboço",
    "Achar assíntotas",
    "Achar extremos e inflexões",
  ],
  sections: [
    {
      id: "roteiro",
      title: "Roteiro",
      blocks: [
        {
          type: "text",
          text: r`Como desenhar com precisão uma curva que você nunca viu antes sem sair chutando dezenas de pontos? O Cálculo entrega o "esqueleto" completo do gráfico: limites mostram onde a curva foge ou estabiliza no infinito, $f'$ mostra onde ela sobe e desce, e $f''$ mostra como ela se curva.`,
        },
        {
          type: "recipe",
          title: "Os 5 passos do esboço de gráfico",
          steps: [
            r`**Domínio, cortes e simetrias:** veja quais valores de $x$ são proibidos (denominador zero, raiz par negativa, $\ln$ de não positivo) e encontre as interseções com os eixos ($x=0$ e $f(x)=0$).`,
            r`**Assíntotas:** busque verticais onde o denominador zera e o limite vai a $\pm\infty$; busque horizontais calculando $\displaystyle\lim_{x\to+\infty}f(x)$ e $\displaystyle\lim_{x\to-\infty}f(x)$.`,
            r`**Primeira derivada ($f'$):** ache os pontos críticos ($f'(x)=0$ ou $f'(x)$ não existe) e faça o quadro de sinais de $f'$ para achar intervalos de crescimento ($f'>0$), decrescimento ($f'<0$) e máximos/mínimos locais.`,
            r`**Segunda derivada ($f''$):** faça o quadro de sinais de $f''$ para achar a concavidade (para cima se $f''>0$, para baixo se $f''<0$) e os **pontos de inflexão** (onde $f''$ troca de sinal).`,
            r`**Monte o desenho:** trace as assíntotas, marque os pontos críticos e de inflexão usando o valor de $f(x)$ e ligue tudo respeitando subidas, descidas e concavidade.`,
          ],
        },
        {
          type: "intuition",
          title: "O papel visual de f' e f''",
          text: r`Pense assim: **$f'$ controla a direção** (sobe ou desce), enquanto **$f''$ controla a curvatura** ($f''>0$ tem formato de tigela sorrindo $\cup$, côncava para cima; $f''<0$ tem formato de morro $\cap$, côncava para baixo).`,
        },
        {
          type: "compare",
          title: "Não confunda ponto crítico com ponto de inflexão",
          left: {
            label: "Máximo ou mínimo local (usa f')",
            tone: "neutral",
            items: [
              r`Acontece em pontos críticos ($f'=0$ ou $f'$ não existe) onde **$f'$ troca de sinal**.`,
              r`De $+$ para $-$ é máximo local; de $-$ para $+$ é mínimo local.`,
            ],
          },
          right: {
            label: "Ponto de inflexão (usa f'')",
            tone: "neutral",
            items: [
              r`Acontece em pontos do domínio onde **a concavidade inverte** ($f''$ troca de sinal).`,
              r`Só zerar $f''$ não basta: é obrigatório testar o sinal antes e depois!`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Duas armadilhas clássicas de prova: **(1)** $f'(c)=0$ não garante extremo (em $f(x)=x^3$, $f'(0)=0$, mas a função sobe antes e depois de $0$); **(2)** $f''(c)=0$ não garante inflexão (em $f(x)=x^4$, $f''(0)=0$, mas $f''(x)=12x^2>0$ dos dois lados). Sempre faça o **quadro de sinais**!`,
        },
        {
          type: "checkpoint",
          question: r`Em um intervalo aberto, sabemos que $f'(x)<0$ e $f''(x)>0$. Como é o gráfico de $f$ nesse trecho?`,
          options: [
            {
              label: r`Crescente e côncavo para baixo`,
              feedback: r`Ao contrário! $f'<0$ significa que a função está descendo (decrescente), e $f''>0$ significa concavidade para cima.`,
            },
            {
              label: r`Decrescente e côncavo para cima`,
              correct: true,
              feedback: r`Isso mesmo! $f'<0$ faz a curva descer, e $f''>0$ dá o formato de tigela voltada para cima (descendo cada vez mais devagar).`,
            },
            {
              label: r`Decrescente e côncavo para baixo`,
              feedback: r`Quase: decrescente está certo ($f'<0$), mas $f''>0$ indica concavidade para cima, não para baixo.`,
            },
          ],
        },
      ],
    },
    {
      id: "exemplo",
      title: "Um exemplo completo",
      blocks: [
        {
          type: "plot",
          plot: {
            alt: "Gráfico de x ao cubo menos 3x ao quadrado, com máximo em (0,0), inflexão em (1,-2) e mínimo em (2,-4).",
            caption: "Máximo em (0, 0), inflexão em (1, −2), mínimo em (2, −4).",
            x: [-1.5, 3.5],
            y: [-5, 3],
            curves: [{ f: (x) => x ** 3 - 3 * x * x, label: "y = x³ − 3x²", color: 1 }],
            points: [
              { x: 0, y: 0, label: "máximo" },
              { x: 1, y: -2, label: "inflexão" },
              { x: 2, y: -4, label: "mínimo" },
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado — Esboçando f(x) = x³ − 3x² passo a passo",
          open: true,
          statement: r`Faça o estudo completo de $f(x)=x^3-3x^2$ (domínio, assíntotas, crescimento, extremos, concavidade e inflexão).`,
          understand: r`Como $f$ é um polinômio, ela existe em toda a reta real e não tem assíntotas. Todo o formato da curva será revelado pelas raízes e pelos quadros de sinal de $f'$ e $f''$.`,
          steps: [
            r`**Domínio, raízes e comportamento no infinito:** o domínio é $\mathbb R$. Fatorando $f(x)=x^2(x-3)$, vemos que corta o eixo $x$ em $x=0$ e $x=3$ (e o eixo $y$ em $(0,0)$). Não há assíntotas: $\lim_{x\to-\infty}f(x)=-\infty$ e $\lim_{x\to+\infty}f(x)=+\infty$.`,
            r`**Primeira derivada ($f'$):** derivando e fatorando, temos $$f'(x)=3x^2-6x=3x(x-2).$$ As raízes críticas são $x=0$ e $x=2$. Analisando o sinal: para $x<0$, $f'>0$ (cresce); para $0<x<2$, $f'<0$ (decresce); para $x>2$, $f'>0$ (cresce). Portanto, $x=0$ é **máximo local** com $f(0)=0$, e $x=2$ é **mínimo local** com $f(2)=8-12=-4$.`,
            r`**Segunda derivada ($f''$):** derivando novamente, $$f''(x)=6x-6=6(x-1).$$ Ela zera em $x=1$. Para $x<1$, $f''<0$ (côncava para baixo); para $x>1$, $f''>0$ (côncava para cima). Como $f''$ trocou de sinal, $(1, f(1))=(1,-2)$ é **ponto de inflexão**.`,
            r`**Conecte no gráfico:** ligue $(0,0)$, $(1,-2)$, $(2,-4)$ e $(3,0)$ respeitando a concavidade para baixo antes de $x=1$ e para cima depois de $x=1$, exatamente como no desenho acima.`,
          ],
          answer: r`Máximo local $(0,0)$, mínimo local $(2,-4)$ e ponto de inflexão $(1,-2)$`,
          pitfalls: [
            r`Calcular a coordenada $y$ do ponto de inflexão substituindo $x=1$ em $f'(x)$ em vez de substituir na função original $f(x)$.`,
          ],
          takeaway: r`Para encontrar a altura ($y$) de qualquer máximo, mínimo ou ponto de inflexão, volte sempre à função original $f(x)$.`,
        },
        {
          type: "checkpoint",
          question: r`Por que o ponto $(0,0)$ em $f(x)=x^4$ **não** é um ponto de inflexão, mesmo tendo $f''(0)=0$?`,
          options: [
            {
              label: r`Porque $f''(x)=12x^2$ é positiva tanto para $x<0$ quanto para $x>0$, sem troca de concavidade`,
              correct: true,
              feedback: r`Exato! Ponto de inflexão exige mudança de concavidade. Como $12x^2>0$ nos dois lados, a curva é sempre côncava para cima e $(0,0)$ é um mínimo.`,
            },
            {
              label: r`Porque $f'(0)=0$, e pontos críticos nunca podem ser pontos de inflexão`,
              feedback: r`Cuidado: um ponto crítico pode coincidir com inflexão (como $(0,0)$ em $f(x)=x^3$). O motivo de $(0,0)$ em $x^4$ não ser inflexão é que $f''$ não muda de sinal.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Onde $f(x)=x^2-4x$ cresce e decresce? Qual é o mínimo?`,
        hint: r`$f'=2x-4$.`,
        steps: [r`$f'<0$ para $x<2$ e $f'>0$ para $x>2$. $f(2)=-4$.`],
        answer: r`Decresce em $(-\infty,2)$, cresce em $(2,\infty)$; mínimo $-4$`,
      },
      {
        statement: r`Ache as assíntotas de $f(x)=\dfrac{3x-1}{x+2}$.`,
        hint: r`Vertical onde o denominador zera; horizontal pelo limite no infinito.`,
        steps: [r`$x=-2$ e $\displaystyle\lim_{x\to\pm\infty}f=3$.`],
        answer: r`$x=-2$ e $y=3$`,
      },
    ],
    [
      {
        statement: r`Estude $f(x)=xe^{-x}$: extremos e inflexão.`,
        hint: r`$f'=(1-x)e^{-x}$ e $f''=(x-2)e^{-x}$.`,
        steps: [r`Máximo em $x=1$, com $f(1)=\frac1e$. $f''$ troca de sinal em $x=2$.`],
        answer: r`Máximo $\left(1,\frac1e\right)$ e inflexão em $x=2$`,
      },
    ],
    [
      {
        statement: r`Estude $f(x)=\dfrac{x}{x^2+1}$: extremos e assíntotas.`,
        hint: r`$f'=\dfrac{1-x^2}{(x^2+1)^2}$.`,
        steps: [r`Críticos $\pm1$: máximo $f(1)=\frac12$ e mínimo $f(-1)=-\frac12$. No infinito, $f\to0$.`],
        answer: r`Máximo $\frac12$ em $1$, mínimo $-\frac12$ em $-1$, assíntota $y=0$`,
      },
    ],
    [
      {
        statement: r`Estude $f(x)=x^{2/3}$ em torno de $x=0$.`,
        hint: r`$f'=\frac23x^{-1/3}$ não existe em $0$.`,
        steps: [
          r`$f'<0$ para $x<0$ e $f'>0$ para $x>0$: mínimo em $0$, num bico (cúspide).`,
          r`$f''=-\frac29x^{-4/3}<0$ para $x\ne0$.`,
        ],
        answer: r`Mínimo $0$ em $x=0$, com cúspide; côncava para baixo nos dois lados`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-derivada"],
};
