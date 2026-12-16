import type { Lesson } from "../types";

const r = String.raw;

export const tfc: Lesson = {
  slug: "teorema-fundamental-do-calculo",
  title: "Teorema Fundamental do Cálculo",
  summary: "Integral definida, as duas partes do teorema e o valor médio.",
  goals: [
    "Calcular integrais definidas com primitivas",
    "Derivar funções definidas por integrais",
    "Calcular o valor médio de uma função",
  ],
  sections: [
    {
      id: "area-e-primitiva",
      title: "A ponte entre derivadas e áreas",
      blocks: [
        {
          type: "text",
          text: r`Calcular uma área curva somando infinitos retângulos fininhos (soma de Riemann) dá um trabalho enorme até para funções simples como $x^2$. O **Teorema Fundamental do Cálculo (TFC)** muda tudo porque mostra que derivação e integração são operações inversas — exatamente como multiplicar e dividir.`,
        },
        {
          type: "intuition",
          title: "Velocímetro e distância percorrida",
          text: r`Imagine que um carro anda com velocidade $v(t)$ no instante $t$. A distância acumulada desde a largada $t=a$ até o instante $x$ é a área sob o gráfico da velocidade: $A(x)=\int_a^x v(t)\,dt$. Se você perguntar *"a que taxa a distância está crescendo exatamente no instante $x$?"*, a resposta é a própria velocidade atual $v(x)$ — isto é, **$A'(x)=v(x)$**.`,
        },
      ],
    },
    {
      id: "teorema",
      title: "As duas partes do teorema",
      blocks: [
        {
          type: "formula",
          title: "As duas partes do TFC",
          text: r`$$\frac{d}{dx}\int_a^{x}f(t)\,dt=f(x)\qquad\qquad \int_a^bf(x)\,dx=F(b)-F(a)$$ onde $f$ é contínua em $[a,b]$ e $F$ é **qualquer primitiva** de $f$ (isto é, $F'(x)=f(x)$).`,
        },
        {
          type: "list",
          items: [
            r`**Na Parte 1**, o $x$ está no limite de integração e $t$ é só uma variável auxiliar ("muda"): ao derivar a integral acumulada até $x$, você recupera a função $f$ avaliada em $x$.`,
            r`**Na Parte 2**, não importa qual constante $+C$ você escolha na primitiva $F$: em $F(b)-F(a)$, a constante cancela ($(F(b)+C)-(F(a)+C)=F(b)-F(a)$).`,
          ],
        },
        {
          type: "formula",
          title: "Quando os limites dependem de x (Regra da Cadeia)",
          text: r`$$\frac{d}{dx}\int_{h(x)}^{g(x)} f(t)\,dt = f\big(g(x)\big)\cdot g'(x) - f\big(h(x)\big)\cdot h'(x)$$ Se o limite inferior $h(x)=a$ for constante, $h'(x)=0$ e o segundo termo some.`,
        },
        {
          type: "recipe",
          title: "Como derivar uma integral com limites variáveis",
          steps: [
            r`**Limite de cima $g(x)$:** substitua todo $t$ dentro da integral por $g(x)$ e multiplique pelo fator da cadeia $g'(x)$.`,
            r`**Limite de baixo $h(x)$:** faça a mesma troca ($t \mapsto h(x)$), multiplique por $h'(x)$, e coloque um **sinal de menos** na frente.`,
            r`**Não tente integrar antes:** a Parte 1 serve justamente para escapar da primitiva!`,
          ],
        },
        {
          type: "compare",
          title: "Não confunda as duas tarefas",
          left: {
            label: "O que fazer (certo)",
            tone: "good",
            items: [
              r`Com $\dfrac{d}{dx}$ fora da integral: aplique a Parte 1 direto, sem buscar primitiva.`,
              r`Com limites $h(x)$ e $g(x)$: multiplique cada troca pela derivada do respectivo limite.`,
              r`Sem $\dfrac{d}{dx}$ fora (integral definida comum): ache uma primitiva $F$ e faça $F(b)-F(a)$.`,
            ],
          },
          right: {
            label: "Erros clássicos de prova",
            tone: "bad",
            items: [
              r`Tentar calcular uma primitiva de $e^{t^2}$ ou $\frac{\sen t}{t}$ quando há $\dfrac{d}{dx}$ na frente.`,
              r`Esquecer de multiplicar por $g'(x)$ na Regra da Cadeia.`,
              r`Somar o termo do limite inferior em vez de subtrair.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Derivando com os dois limites variáveis",
          open: true,
          statement: r`Derive $F(x)=\displaystyle\int_x^{x^2}e^{t^2}\,dt$.`,
          understand: r`A função $e^{t^2}$ não possui primitiva elementar, mas o exercício pede $F'(x)$, não a integral! Aplicamos a Parte 1 do TFC combinada com a Regra da Cadeia nos dois limites.`,
          steps: [
            r`**Identifique os limites e suas derivadas:** o limite superior é $g(x)=x^2$ (com $g'(x)=2x$) e o inferior é $h(x)=x$ (com $h'(x)=1$).`,
            r`**Aplique o limite superior:** troque $t$ por $x^2$ no integrando $e^{t^2}$ e multiplique por $g'(x)$: $$e^{(x^2)^2}\cdot 2x = 2xe^{x^4}.$$`,
            r`**Aplique o limite inferior com sinal de menos:** troque $t$ por $x$ e multiplique por $h'(x)=1$: $$-e^{x^2}\cdot 1 = -e^{x^2}.$$`,
            r`**Junte os dois termos:** $F'(x) = 2xe^{x^4} - e^{x^2}$.`,
          ],
          answer: r`$F'(x)=2xe^{x^4}-e^{x^2}$`,
          pitfalls: [
            r`Escrever $(x^2)^2 = x^{2\cdot 2} = x^4$ errado como $e^{2x^2}$.`,
            r`Esquecer o fator $2x$ vindo da derivada de $x^2$.`,
          ],
          takeaway: r`Se houver $\frac{d}{dx}$ fora da integral, nunca tente integrá-la antes: substitua os limites e multiplique pelas derivadas deles.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Integral definida pela Parte 2",
          open: true,
          statement: r`Calcule $\displaystyle\int_1^3 (3x^2 - 4x + 1)\,dx$.`,
          understand: r`Agora não há derivada fora da integral: queremos o valor numérico da área líquida entre $x=1$ e $x=3$. Encontramos uma primitiva $F(x)$ e calculamos $F(3)-F(1)$.`,
          steps: [
            r`**Encontre uma primitiva $F(x)$** usando a regra da potência termo a termo: $$F(x) = 3\cdot\frac{x^3}{3} - 4\cdot\frac{x^2}{2} + x = x^3 - 2x^2 + x.$$`,
            r`**Avalie nos extremos $x=3$ e $x=1$:** $$F(3) = 3^3 - 2\cdot 3^2 + 3 = 27 - 18 + 3 = 12,$$ $$F(1) = 1^3 - 2\cdot 1^2 + 1 = 1 - 2 + 1 = 0.$$`,
            r`**Subtraia $F(3)-F(1)$:** $12 - 0 = 12$.`,
          ],
          answer: r`$12$`,
          pitfalls: [
            r`Esquecer parênteses ao subtrair $F(a)$ quando $F(a)$ tem vários termos negativos.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual é a derivada de $G(x)=\displaystyle\int_2^{3x}\cos(t^2)\,dt$?`,
          options: [
            {
              label: r`$\cos(9x^2)$`,
              feedback: r`Quase! Você substituiu $t=3x$ corretamente em $\cos(t^2)=\cos(9x^2)$, mas esqueceu de multiplicar pela derivada do limite superior ($g'(x)=3$).`,
            },
            {
              label: r`$3\cos(9x^2)$`,
              correct: true,
              feedback: r`Exato! Substituindo $t=3x$ temos $\cos((3x)^2)=\cos(9x^2)$, e a Regra da Cadeia multiplica por $(3x)'=3$. O limite inferior $2$ é constante, então desaparece.`,
            },
            {
              label: r`$3\cos(9x^2)-\cos(4)$`,
              feedback: r`Cuidado: o limite inferior $2$ é uma constante, cuja derivada é $0$. Ele só contribuiria se dependesse de $x$.`,
            },
          ],
        },
      ],
    },
    {
      id: "valor-medio",
      title: "Valor médio",
      blocks: [
        {
          type: "intuition",
          title: "Nivelando a água do tanque",
          text: r`Imagine a área sob o gráfico $y=f(x)$ entre $x=a$ e $x=b$ como água dentro de um aquário de largura $b-a$. Se as ondas pararem e a água ficar perfeitamente reta, a altura constante desse retângulo de mesma área é o **valor médio** $\bar f$.`,
        },
        {
          type: "formula",
          title: "Média de f em [a, b]",
          text: r`$$\bar f=\frac{1}{b-a}\int_a^b f(x)\,dx$$ Aqui $\displaystyle\int_a^b f(x)\,dx$ é a área líquida total e $b-a$ é o comprimento do intervalo.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de f(x) = x^2 em [0, 3] comparado com a reta horizontal de seu valor médio y = 3.",
            caption: "Em [0, 3], a área sob y = x² vale 9. O retângulo de base 3 e altura média f̄ = 3 tem exatamente a mesma área 9.",
            x: [0, 3],
            y: [0, 9.5],
            curves: [
              { f: (x) => x * x, label: "f(x) = x²", color: 1 },
              { f: () => 3, label: "Valor médio f̄ = 3", color: 2, dashed: true },
            ],
            area: {
              top: (x) => x * x,
              bottom: () => 0,
              from: 0,
              to: 3,
            },
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Calculando o valor médio",
          open: true,
          statement: r`Calcule o valor médio de $f(x)=x^2$ no intervalo $[0,3]$.`,
          understand: r`Primeiro somamos a área total sob $x^2$ de $0$ a $3$ via integral definida; depois dividimos pelo tamanho do intervalo $b-a=3-0$.`,
          steps: [
            r`**Calcule a integral definida:** $$\int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = \frac{3^3}{3} - 0 = 9.$$`,
            r`**Divida pelo comprimento do intervalo ($b-a=3-0=3$):** $$\bar f = \frac{1}{3-0}\cdot 9 = \frac{9}{3} = 3.$$`,
          ],
          answer: r`$\bar f = 3$`,
          takeaway: r`Valor médio é sempre área dividida pela largura do intervalo — nunca esqueça o $\frac{1}{b-a}$ na frente da integral.`,
        },
        {
          type: "checkpoint",
          question: r`Sabendo que $\displaystyle\int_1^5 f(x)\,dx = 20$, qual é o valor médio de $f$ em $[1,5]$?`,
          options: [
            {
              label: r`$4$`,
              feedback: r`Atenção! Você dividiu por $5$ em vez de dividir pelo comprimento do intervalo $b-a = 5-1 = 4$.`,
            },
            {
              label: r`$5$`,
              correct: true,
              feedback: r`Isso mesmo! O intervalo $[1,5]$ tem comprimento $5-1=4$, então $\bar f = \frac{20}{4} = 5$.`,
            },
            {
              label: r`$20$`,
              feedback: r`$20$ é a integral (a área total), ainda falta dividir pela largura $b-a=4$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_0^2(3x^2-2x)\,dx$.`,
        hint: r`Primitiva $x^3-x^2$.`,
        steps: [r`$8-4$.`],
        answer: r`$4$`,
      },
      {
        statement: r`Derive $F(x)=\displaystyle\int_1^x\sqrt{1+t^2}\,dt$.`,
        hint: r`Parte 1 do teorema.`,
        steps: [r`Troque $t$ por $x$.`],
        answer: r`$F'(x)=\sqrt{1+x^2}$`,
      },
    ],
    [
      {
        statement: r`Derive $F(x)=\displaystyle\int_0^{\sen x}\frac{dt}{1+t^2}$.`,
        hint: r`Cadeia com $g(x)=\sen x$.`,
        steps: [r`$\dfrac{1}{1+\sen^2x}\cdot\cos x$.`],
        answer: r`$F'(x)=\dfrac{\cos x}{1+\sen^2x}$`,
      },
    ],
    [
      {
        statement: r`Qual é o valor médio de $\sen x$ em $[0,\pi]$?`,
        hint: r`$\int_0^\pi\sen x\,dx=2$.`,
        steps: [r`$\dfrac{1}{\pi}\cdot2$.`],
        answer: r`$\dfrac2\pi$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_{-1}^{2}|x|\,dx$.`,
        hint: r`Separe em $0$.`,
        steps: [r`$\displaystyle\int_{-1}^0(-x)\,dx+\int_0^2x\,dx=\frac12+2$.`],
        answer: r`$\dfrac52$`,
      },
    ],
  ],
  moreTopics: ["integrais"],
};

export const metodos1: Lesson = {
  slug: "metodos-de-integracao-parte-1",
  title: "Métodos de Integração – Parte I",
  summary: "Substituição e integração por partes.",
  goals: [
    "Escolher a substituição certa",
    "Integrar por partes, inclusive quando a integral volta",
  ],
  sections: [
    {
      id: "quando-usar-cada-metodo",
      title: "Por que precisamos de métodos?",
      blocks: [
        {
          type: "text",
          text: r`Para derivar, basta aplicar regras mecânicas (produto, quociente, cadeia) e qualquer conta sai. Na integral é o oposto: não existe "regra do produto" nem "regra do quociente" pronta. Os dois primeiros métodos da disciplina existem justamente para **desfazer** as duas principais regras de derivação.`,
        },
        {
          type: "compare",
          title: "Como bater o olho e escolher o método",
          left: {
            label: "Substituição (desfaz a Regra da Cadeia)",
            tone: "good",
            items: [
              r`Há uma função "por dentro" $g(x)$ e sua derivada $g'(x)$ aparece multiplicando (a menos de constante).`,
              r`Exemplos típicos: $x\cos(x^2)$, $\dfrac{\ln x}{x}$, $\dfrac{x}{\sqrt{1+x^2}}$.`,
            ],
          },
          right: {
            label: "Por partes (desfaz a Regra do Produto)",
            tone: "neutral",
            items: [
              r`Há um produto de funções de famílias diferentes sem derivada encaixada, ou função isolada difícil (como $\ln x$ ou $\operatorname{arctg} x$).`,
              r`Exemplos típicos: $x\ln x$, $x\sen x$, $e^x\cos x$.`,
            ],
          },
        },
      ],
    },
    {
      id: "substituicao",
      title: "Substituição",
      blocks: [
        {
          type: "intuition",
          title: "Dando um apelido para a parte chata",
          text: r`Substituir é dar o apelido $u=g(x)$ para a expressão interna que está complicando o integrando. Quando calculamos $du=g'(x)\,dx$, essa derivada absorve o resto do termo em $x$ e transforma a integral original numa integral imediata em $u$.`,
        },
        {
          type: "formula",
          title: "Mudança de variável",
          text: r`$$\int f\big(g(x)\big)\,g'(x)\,dx = \int f(u)\,du \qquad\qquad \int_a^b f\big(g(x)\big)\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$$ onde $u=g(x)$ e $du=g'(x)\,dx$.`,
        },
        {
          type: "recipe",
          title: "Passo a passo da substituição",
          steps: [
            r`**Escolha $u$:** em geral, é o que está dentro de uma raiz, de uma potência, do seno/cosseno, no expoente de $e$ ou no denominador.`,
            r`**Calcule $du=g'(x)\,dx$:** isole a combinação que aparece na integral (ex.: se $du=2x\,dx$, então $x\,dx=\frac{du}{2}$).`,
            r`**Troque tudo para $u$:** não pode sobrar nenhum $x$ misturado na integral!`,
            r`**Atenção aos limites:** em integral **definida**, troque $a$ e $b$ por $g(a)$ e $g(b)$ (assim você resolve direto em $u$). Em integral **indefinida**, integre em $u$ e volte para $x$ no final.`,
          ],
        },
        {
          type: "warning",
          text: r`Em integral definida, **nunca** escreva os limites originais de $x$ numa integral já escrita em $u$: ou você atualiza os limites para $u=g(a)$ e $u=g(b)$, ou volta para $x$ antes de substituir $a$ e $b$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Substituição indefinida",
          open: true,
          statement: r`Calcule $\displaystyle\int x\cos(x^2)\,dx$.`,
          understand: r`Dentro do cosseno está $x^2$, cuja derivada é $2x$. Como há um $x$ multiplicando fora do cosseno, a substituição $u=x^2$ limpa a integral completamente.`,
          steps: [
            r`**Defina $u$ e ache $du$:** faça $u=x^2$. Derivando, $\dfrac{du}{dx}=2x \implies du=2x\,dx \implies x\,dx=\dfrac{du}{2}$.`,
            r`**Reescreva tudo em função de $u$:** $$\int \cos(x^2)\,(x\,dx) = \int \cos u\cdot\frac{du}{2} = \frac{1}{2}\int\cos u\,du.$$`,
            r`**Integre em $u$ e volte para $x$:** $$\frac{1}{2}\sen u + C = \frac{\sen(x^2)}{2}+C.$$`,
          ],
          answer: r`$\dfrac{\sen(x^2)}{2}+C$`,
          pitfalls: [
            r`Esquecer o fator $\frac{1}{2}$ ao trocar $x\,dx$ por $\frac{du}{2}$.`,
            r`Entregar $\frac{\sen u}{2}+C$ sem voltar para $x^2$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Substituição com limites de integração",
          open: true,
          statement: r`Calcule $\displaystyle\int_0^1 2x e^{x^2}\,dx$.`,
          understand: r`O expoente $x^2$ tem derivada $2x$, que já aparece multiplicando. Como a integral é definida, vamos atualizar os limites de $x$ para $u$ na mesma hora.`,
          steps: [
            r`**Escolha $u$ e ache $du$:** $u=x^2 \implies du=2x\,dx$.`,
            r`**Troque os limites de $x$ para $u$:** quando $x=0$, $u=0^2=0$; quando $x=1$, $u=1^2=1$.`,
            r`**Integre diretamente em $u$:** $$\int_0^1 e^u\,du = \left[e^u\right]_0^1 = e^1 - e^0 = e-1.$$`,
          ],
          answer: r`$e-1$`,
          takeaway: r`Atualizar os limites para $u$ economiza contas e evita erros de substituição no final.`,
        },
        {
          type: "checkpoint",
          question: r`Para calcular $\displaystyle\int_0^2 x(x^2+1)^4\,dx$ usando $u=x^2+1$, quais passam a ser os limites da integral em $u$?`,
          options: [
            {
              label: r`De $0$ até $2$`,
              feedback: r`Esses ainda são os limites de $x$! Você precisa calcular $u(0)$ e $u(2)$ usando $u=x^2+1$.`,
            },
            {
              label: r`De $1$ até $5$`,
              correct: true,
              feedback: r`Perfeito! Em $x=0$, temos $u=0^2+1=1$; em $x=2$, temos $u=2^2+1=5$.`,
            },
            {
              label: r`De $1$ até $4$`,
              feedback: r`Quase: em $x=2$, $u=2^2+1=5$ (faltou somar $+1$).`,
            },
          ],
        },
      ],
    },
    {
      id: "partes",
      title: "Por partes",
      blocks: [
        {
          type: "intuition",
          title: "Trocando uma integral difícil por outra mais simples",
          text: r`Integrando os dois lados da regra do produto $(uv)' = u'v + uv'$, isolamos $\int u\,dv$. A ideia não é resolver direto, mas **transferir a derivada** de uma função ($u \to du$) e a integral para a outra ($dv \to v$), esperando que $\int v\,du$ seja muito mais fácil do que a original.`,
        },
        {
          type: "formula",
          title: "Integração por partes",
          text: r`$$\int u\,dv=uv-\int v\,du$$ Para $u$ (o termo que será derivado), siga a ordem de prioridade **LIATE**: **L**ogaritmo, **I**nversa trigonométrica, **A**lgébrica (potência de $x$), **T**rigonométrica, **E**xponencial. Em integral definida, aplique os limites em $[uv]_a^b$ também.`,
        },
        {
          type: "recipe",
          title: "Como aplicar partes sem travar",
          steps: [
            r`**Escolha $u$ pelo LIATE** e chame todo o restante (com o $dx$) de $dv$.`,
            r`**Calcule $du$ (derivando $u$) e $v$ (integrando $dv$):** aqui não precisa colocar $+C$ em $v$.`,
            r`**Monte $uv-\int v\,du$:** confira se $\int v\,du$ ficou mais simples. Se o grau de $x$ aumentou, você inverteu $u$ e $dv$.`,
            r`**Caso cíclico ($e^{ax}\sen bx$ ou $e^{ax}\cos bx$):** aplique partes duas vezes mantendo o mesmo tipo de escolha; a integral original $I$ vai reaparecer com sinal oposto e você a isola por álgebra.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Produto com logaritmo (LIATE)",
          open: true,
          statement: r`Calcule $\displaystyle\int x\ln x\,dx$.`,
          understand: r`Temos um produto de potência algébrica ($x$) com logaritmo ($\ln x$). Pelo LIATE, **L** vem antes de **A**, então escolhemos $u=\ln x$ — ao derivá-lo, o $\ln$ desaparece e vira $\frac{1}{x}$.`,
          steps: [
            r`**Escolha $u$ e $dv$:** $u=\ln x$ e $dv=x\,dx$.`,
            r`**Derive $u$ e integre $dv$:** $du=\dfrac{1}{x}\,dx$ e $v=\dfrac{x^2}{2}$.`,
            r`**Substitua em $uv-\int v\,du$:** $$\int x\ln x\,dx = \frac{x^2}{2}\ln x - \int \frac{x^2}{2}\cdot\frac{1}{x}\,dx = \frac{x^2\ln x}{2} - \frac{1}{2}\int x\,dx.$$`,
            r`**Calcule a integral restante:** $$\frac{x^2\ln x}{2} - \frac{1}{2}\cdot\frac{x^2}{2}+C = \frac{x^2\ln x}{2} - \frac{x^2}{4}+C.$$`,
          ],
          answer: r`$\dfrac{x^2\ln x}{2}-\dfrac{x^2}{4}+C$`,
          pitfalls: [
            r`Escolher $u=x$ e $dv=\ln x\,dx$: você cairia no problema de ter que integrar $\ln x$ logo no primeiro passo.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Quando a integral volta (bumerangue)",
          open: true,
          statement: r`Calcule $I=\displaystyle\int e^x\cos x\,dx$.`,
          understand: r`Tanto $e^x$ quanto $\cos x$ nunca "acabam" quando derivamos. Aplicando partes duas vezes sem mudar a estratégia de escolha, a própria integral $I$ reaparece do lado direito.`,
          steps: [
            r`**Primeira rodada de partes:** faça $u=\cos x$ e $dv=e^x\,dx$, logo $du=-\sen x\,dx$ e $v=e^x$: $$I = e^x\cos x - \int e^x(-\sen x)\,dx = e^x\cos x + \int e^x\sen x\,dx.$$`,
            r`**Segunda rodada de partes** (mantendo a trigonométrica como $u$ e $e^x\,dx$ como $dv$): faça $u=\sen x$, $dv=e^x\,dx$, logo $du=\cos x\,dx$, $v=e^x$: $$I = e^x\cos x + \left(e^x\sen x - \int e^x\cos x\,dx\right) = e^x\cos x + e^x\sen x - I.$$`,
            r`**Isole $I$ por álgebra:** passe $-I$ somando para a esquerda: $$2I = e^x(\cos x+\sen x) \implies I = \frac{e^x(\cos x+\sen x)}{2}+C.$$`,
          ],
          answer: r`$\dfrac{e^x(\cos x+\sen x)}{2}+C$`,
          pitfalls: [
            r`Na segunda rodada, inverter a escolha (fazer $u=e^x$ e $dv=\sen x\,dx$): isso desfaz o passo anterior e você volta para $I=I$ sem avançar.`,
          ],
          takeaway: r`Em produtos de exponencial com seno ou cosseno, aplique partes duas vezes mantendo sempre o mesmo tipo de função como $u$, e depois passe $I$ para o outro lado.`,
        },
        {
          type: "checkpoint",
          question: r`Para resolver $\displaystyle\int x^2\ln x\,dx$ por partes, qual escolha torna a conta imediata?`,
          options: [
            {
              label: r`$u = x^2$ e $dv = \ln x\,dx$`,
              feedback: r`Isso exige saber a primitiva de $\ln x$ de cabeça e ainda faz aparecer $x$ multiplicando depois.`,
            },
            {
              label: r`$u = \ln x$ e $dv = x^2\,dx$`,
              correct: true,
              feedback: r`Correto! Pelo LIATE, logaritmo ganha de potência: $du=\frac{1}{x}\,dx$ e $v=\frac{x^3}{3}$, reduzindo $v\,du$ para $\frac{x^2}{3}\,dx$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int\frac{\ln x}{x}\,dx$.`,
        hint: r`$u=\ln x$.`,
        steps: [r`$du=\frac{dx}x$: $\displaystyle\int u\,du$.`],
        answer: r`$\dfrac{(\ln x)^2}{2}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^{\pi/2}x\sen x\,dx$.`,
        hint: r`Por partes com $u=x$.`,
        steps: [r`$\left[-x\cos x\right]_0^{\pi/2}+\displaystyle\int_0^{\pi/2}\cos x\,dx=0+1$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\frac{x}{\sqrt{1+x^2}}\,dx$.`,
        hint: r`$u=1+x^2$.`,
        steps: [r`$\frac12\displaystyle\int u^{-1/2}\,du=u^{1/2}$.`],
        answer: r`$\sqrt{1+x^2}+C$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int e^x\sen x\,dx$.`,
        hint: r`Por partes duas vezes; a integral volta.`,
        steps: [
          r`$I=-e^x\cos x+\displaystyle\int e^x\cos x\,dx=-e^x\cos x+e^x\sen x-I$.`,
        ],
        answer: r`$\dfrac{e^x(\sen x-\cos x)}{2}+C$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\operatorname{arctg}x\,dx$.`,
        hint: r`Por partes com $u=\operatorname{arctg}x$ e $dv=dx$.`,
        steps: [r`$x\operatorname{arctg}x-\displaystyle\int\frac{x}{1+x^2}\,dx$.`],
        answer: r`$x\operatorname{arctg}x-\dfrac12\ln(1+x^2)+C$`,
      },
    ],
  ],
  moreTopics: ["integrais", "tecnicas-de-integracao"],
};

export const improprias1: Lesson = {
  slug: "integrais-improprias",
  title: "Integrais impróprias",
  summary: "Integrais com limite infinito ou função ilimitada, e o teste da comparação.",
  goals: [
    "Calcular integrais impróprias por limite",
    "Decidir convergência por comparação",
  ],
  sections: [
    {
      id: "tipos-improprias",
      title: "O que torna uma integral imprópria?",
      blocks: [
        {
          type: "text",
          text: r`Até agora, todas as integrais definidas tinham duas garantias: um intervalo finito $[a,b]$ e uma função limitada dentro dele. Quando uma dessas garantias falha, temos uma **integral imprópria** — que só faz sentido quando definida por meio de um limite.`,
        },
        {
          type: "compare",
          title: "Os dois tipos de integral imprópria",
          left: {
            label: "Tipo 1 — Intervalo infinito",
            tone: "neutral",
            items: [
              r`Pelo menos um extremo é $\infty$ ou $-\infty$, como $\displaystyle\int_1^\infty\frac{dx}{x^2}$.`,
              r`A região se estende indefinidamente na horizontal.`,
            ],
          },
          right: {
            label: "Tipo 2 — Função ilimitada (assíntota)",
            tone: "neutral",
            items: [
              r`O integrando explode para $\pm\infty$ em um extremo ou no meio do intervalo, como $\displaystyle\int_0^1\frac{dx}{\sqrt{x}}$ (em $x=0$).`,
              r`A região sobe indefinidamente na vertical.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Uma região infinita pode ter área finita?",
          text: r`Sim! Se a curva se aproxima do eixo $x$ (ou da assíntota) rápido o suficiente, os novos pedaços vão somando cada vez menos, e o total estabiliza num número finito — como na soma $\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\dots=1$. Quando esse limite existe e é finito, dizemos que a integral **converge**; caso contrário, ela **diverge**.`,
        },
      ],
    },
    {
      id: "definicao",
      title: "Definição",
      blocks: [
        {
          type: "recipe",
          title: "Como calcular uma integral imprópria por limite",
          steps: [
            r`**Localize o problema:** verifique se há $\pm\infty$ nos extremos **ou** algum ponto $c$ no intervalo onde o integrando explode (cuidado se $c$ estiver **no meio** de $[a,b]$!).`,
            r`**Troque o ponto problemático por uma letra e tome o limite:** por exemplo, $\displaystyle\int_a^\infty f(x)\,dx = \lim_{t\to\infty}\int_a^t f(x)\,dx$. Se a explosão for em $c$ dentro de $(a,b)$, quebre em $\int_a^c + \int_c^b$ — ambas precisam convergir.`,
            r`**Integre normalmente primeiro** e só calcule o limite no último passo.`,
          ],
        },
        {
          type: "warning",
          text: r`Armadilha clássica: em $\displaystyle\int_{-1}^1\frac{dx}{x^2}$, o integrando explode em $x=0$ (bem no meio do intervalo!). Se você aplicar o TFC direto e fizer $\left[-\frac{1}{x}\right]_{-1}^1 = -2$, estará completamente errado — como $\frac{1}{x^2}>0$, a área não pode ser negativa; na verdade, a integral **diverge**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando Tipo 1 e Tipo 2 pelo limite",
          open: true,
          statement: r`Decida se convergem e calcule $\displaystyle\int_1^\infty\frac{dx}{x^3}$ e $\displaystyle\int_0^1\frac{dx}{\sqrt{x}}$.`,
          understand: r`A primeira integral tem limite superior infinito (Tipo 1). A segunda tem integrando $x^{-1/2}$ que explode em $x=0$ (Tipo 2). Em ambas, substituímos o ponto problemático por uma variável auxiliar e avaliamos o limite.`,
          steps: [
            r`**Primeira integral ($\infty$ no topo):** troque $\infty$ por $t$ e faça $t\to\infty$: $$\int_1^\infty x^{-3}\,dx = \lim_{t\to\infty}\int_1^t x^{-3}\,dx = \lim_{t\to\infty}\left[-\frac{1}{2x^2}\right]_1^t = \lim_{t\to\infty}\left(-\frac{1}{2t^2} + \frac{1}{2}\right) = 0 + \frac{1}{2} = \frac{1}{2}.$$`,
            r`**Segunda integral (explode em $x=0$):** troque $0$ por $s$ e faça $s\to 0^+$ (pela direita, pois o intervalo é $[0,1]$): $$\int_0^1 x^{-1/2}\,dx = \lim_{s\to 0^+}\int_s^1 x^{-1/2}\,dx = \lim_{s\to 0^+}\left[2\sqrt{x}\right]_s^1 = \lim_{s\to 0^+}\left(2 - 2\sqrt{s}\right) = 2 - 0 = 2.$$`,
          ],
          answer: r`Ambas convergem: $\dfrac{1}{2}$ e $2$`,
          takeaway: r`Nunca substitua $\infty$ ou um ponto onde o denominador zera diretamente na primitiva — passe pelo limite explícito.`,
        },
        {
          type: "formula",
          title: "Para comparar (p-integrais e Teste da Comparação)",
          text: r`$$\int_1^\infty\frac{dx}{x^p}\ \text{converge}\iff p>1\qquad\qquad \int_0^1\frac{dx}{x^p}\ \text{converge}\iff p<1$$ **Teste da Comparação:** para $0\le f(x)\le g(x)$ no intervalo, se $\int g$ converge então $\int f$ converge; se $\int f$ diverge então $\int g$ diverge.`,
        },
        {
          type: "intuition",
          title: "Como não inverter p > 1 com p < 1",
          text: r`Pense no perigo de cada caso: no **infinito** ($[1,\infty)$), a curva precisa cair rápido para zero, então o expoente $p$ no denominador tem que ser **grande** ($p>1$). Perto do **zero** ($(0,1]$), o perigo é explodir rápido demais em $x=0$, então $p$ tem que ser **pequeno** ($p<1$). E na fronteira $p=1$ ($\int 1/x$), diverge nos dois!`,
        },
        {
          type: "plot",
          plot: {
            alt: "Comparação entre y = 1/x (diverge no infinito) e y = 1/x^2 (converge no infinito) em [1, 5].",
            caption: "A curva y = 1/x² cai mais rápido que 1/x: no intervalo [1, ∞), a área sombreada sob 1/x² converge para 1, enquanto sob 1/x é infinita.",
            x: [1, 5],
            y: [0, 1.1],
            curves: [
              { f: (x) => 1 / x, label: "1/x (p = 1, diverge)", color: 2, dashed: true },
              { f: (x) => 1 / (x * x), label: "1/x² (p = 2 > 1, converge)", color: 1 },
            ],
            area: {
              top: (x) => 1 / (x * x),
              bottom: () => 0,
              from: 1,
              to: 5,
            },
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Decidindo convergência por comparação",
          open: true,
          statement: r`Decida se $\displaystyle\int_1^\infty\frac{dx}{\sqrt{x^3+1}}$ converge ou diverge.`,
          understand: r`Essa função não tem primitiva elementar simples, mas a questão pede apenas se converge. Para $x$ grande, $\sqrt{x^3+1}$ se comporta como $\sqrt{x^3}=x^{3/2}$, então comparamos com a $p$-integral de $p=\frac{3}{2}$.`,
          steps: [
            r`**Compare os denominadores para $x\ge 1$:** como $x^3+1 > x^3 > 0$, tirando a raiz temos $\sqrt{x^3+1} > x^{3/2}$.`,
            r`**Inverta as frações (sinal da desigualdade vira):** como tudo é positivo em $[1,\infty)$, $$0 < \frac{1}{\sqrt{x^3+1}} < \frac{1}{x^{3/2}}.$$`,
            r`**Analise a integral maior:** $\displaystyle\int_1^\infty\frac{dx}{x^{3/2}}$ é uma $p$-integral com $p=\frac{3}{2} > 1$, portanto **converge**.`,
            r`**Conclua pelo Teste da Comparação:** sendo positiva e menor que uma integral convergente, a nossa integral também **converge**.`,
          ],
          answer: r`Converge`,
          pitfalls: [
            r`Achar que se $0 \le f \le g$ e $\int g$ diverge, então $\int f$ diverge — falso! Ficar abaixo do infinito não prova nada (ex.: $1/x^2 \le 1/x$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`O que podemos afirmar sobre $\displaystyle\int_0^1\frac{dx}{x^2}$?`,
          options: [
            {
              label: r`Converge, pois $p = 2 > 1$`,
              feedback: r`Cuidado! A condição $p>1$ vale para o intervalo $[1,\infty)$. Aqui o intervalo é $[0,1]$ e a assíntota está em $x=0$, onde exigimos $p<1$.`,
            },
            {
              label: r`Diverge, pois em $[0,1]$ exige-se $p < 1$ e aqui $p = 2$`,
              correct: true,
              feedback: r`Exato! Perto de $x=0$, $1/x^2$ explode rápido demais: $\lim_{s\to 0^+}(\frac{1}{s}-1)=+\infty$, logo diverge.`,
            },
            {
              label: r`Converge para $-1$`,
              feedback: r`Isso vem de fazer $[-1/x]_0^1$ ignorando que $x=0$ não está no domínio e que a função é sempre positiva.`,
            },
          ],
        },
        {
          type: "checkpoint",
          question: r`Se $0 \le f(x) \le \dfrac{1}{x}$ para todo $x \ge 1$, o que garante o Teste da Comparação sobre $\displaystyle\int_1^\infty f(x)\,dx$?`,
          options: [
            {
              label: r`Garante que diverge, pois $\int_1^\infty \frac{dx}{x}$ diverge`,
              feedback: r`Pense em $f(x)=\frac{1}{x^2}$: ela satisfaz $0 \le \frac{1}{x^2} \le \frac{1}{x}$ para $x\ge 1$, mas $\int_1^\infty \frac{dx}{x^2}=1$ converge!`,
            },
            {
              label: r`Não permite concluir nada sozinho`,
              correct: true,
              feedback: r`Isso mesmo! Ficar abaixo de uma integral divergente não decide convergência nem divergência — você precisaria comparar com uma cota superior convergente ou uma cota inferior divergente.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_1^\infty\frac{dx}{x^2}$.`,
        hint: r`$\left[-\frac1x\right]_1^t$.`,
        steps: [r`$1-\frac1t\to1$.`],
        answer: r`$1$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\ln x\,dx$.`,
        hint: r`Primitiva $x\ln x-x$; e $s\ln s\to0$.`,
        steps: [r`$\left[x\ln x-x\right]_s^1=-1-(s\ln s-s)\to-1$.`],
        answer: r`$-1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^\infty\frac{dx}{1+x^2}$.`,
        hint: r`$\operatorname{arctg}$.`,
        steps: [r`$\operatorname{arctg}t\to\frac\pi2$.`],
        answer: r`$\dfrac\pi2$`,
      },
    ],
    [
      {
        statement: r`Decida se $\displaystyle\int_1^\infty e^{-x^2}\,dx$ converge.`,
        hint: r`Para $x\ge1$, $x^2\ge x$.`,
        steps: [r`$0<e^{-x^2}\le e^{-x}$, e $\displaystyle\int_1^\infty e^{-x}\,dx=\frac1e$ converge.`],
        answer: r`Converge`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^\infty e^{-x}\sen x\,dx$.`,
        hint: r`Primitiva $-\frac{e^{-x}(\sen x+\cos x)}{2}$.`,
        steps: [r`Em $\infty$, o termo vai a $0$. Em $0$: $-\frac12$. Resultado: $0-\left(-\frac12\right)$.`],
        answer: r`$\dfrac12$`,
      },
    ],
  ],
  moreTopics: ["integrais"],
};

export const volumes: Lesson = {
  slug: "calculo-de-volumes",
  title: "Cálculo de volumes",
  summary: "Sólidos de revolução por discos, arruelas e cascas cilíndricas.",
  goals: [
    "Usar discos e arruelas",
    "Usar cascas cilíndricas",
    "Escolher o método mais simples",
  ],
  sections: [
    {
      id: "ideia-fatiamento",
      title: "Como transformar uma região plana em volume",
      blocks: [
        {
          type: "text",
          text: r`Quando uma região do plano gira em torno de um eixo (como um torno de oleiro), ela varre um **sólido de revolução**. Em vez de tentar decorar dezenas de fórmulas para cada eixo possível, você só precisa escolher uma entre duas maneiras de fatiar o sólido:`,
        },
        {
          type: "compare",
          title: "Discos/Arruelas vs. Cascas Cilíndricas",
          left: {
            label: "Discos / Arruelas (corte perpendicular ao eixo)",
            tone: "neutral",
            items: [
              r`Você fatia **perpendicularmente** ao eixo de rotação (como fatiar um salame).`,
              r`Giro em eixo horizontal ($x$): integra em **$dx$**.`,
              r`Giro em eixo vertical ($y$): integra em **$dy$** (exige isolar $x$ em função de $y$).`,
            ],
          },
          right: {
            label: "Cascas Cilíndricas (corte paralelo ao eixo)",
            tone: "neutral",
            items: [
              r`Você descasca o sólido **paralelamente** ao eixo (como camadas de uma cebola).`,
              r`Giro em eixo vertical ($y$): integra em **$dx$**!`,
              r`Brilha quando isolar $x(y)$ é difícil ou impossível (como $y=\sen x$ ou $y=e^{-x^2}$).`,
            ],
          },
        },
      ],
    },
    {
      id: "discos",
      title: "Discos e arruelas",
      blocks: [
        {
          type: "intuition",
          title: "Área da fatia circular × espessura",
          text: r`Se a região encosta inteira no eixo $x$, cada fatia vertical de espessura $dx$ gira formando um **disco** fino de raio $R=f(x)$ e volume $\pi R^2\,dx$. Se houver um vazio entre a região e o eixo, a fatia forma uma **arruela** (um disco de raio externo $R$ com um furo de raio interno $r$ no meio), cujo volume é $\pi(R^2-r^2)\,dx$.`,
        },
        {
          type: "formula",
          title: "Girando em torno do eixo x",
          text: r`$$V=\pi\int_a^bf(x)^2\,dx\qquad\text{arruela: } V=\pi\int_a^b\left(R(x)^2-r(x)^2\right)dx$$ onde $R(x)$ é a distância da borda **mais distante** até o eixo de giro e $r(x)$, a da borda **mais próxima**. (Se girar em torno de outra reta horizontal $y=k$, os raios viram $|y_{\text{curva}}-k|$.)`,
        },
        {
          type: "warning",
          text: r`Erro clássico de prova: escrever $\pi\displaystyle\int_a^b (R-r)^2\,dx$ no lugar de $\pi\displaystyle\int_a^b (R^2-r^2)\,dx$! A área da arruela é círculo grande menos círculo pequeno ($\pi R^2 - \pi r^2$), **nunca** o quadrado da diferença.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando volume por arruelas",
          open: true,
          statement: r`A região limitada pelas curvas $y=x^2+1$, $y=1$, $x=0$ e $x=1$ gira em torno do eixo $x$. Calcule o volume do sólido gerado.`,
          understand: r`A região não encosta no eixo $x$: sua base fica na reta $y=1$ e o topo em $y=x^2+1$. Como giramos em torno do eixo $x$ (horizontal) e as curvas estão dadas em função de $x$, usamos arruelas integrando em $dx$.`,
          steps: [
            r`**Identifique os raios externo e interno:** para $x\in[0,1]$, a curva mais longe do eixo $x$ é $R(x)=x^2+1$, e a mais perto é $r(x)=1$.`,
            r`**Monte a integral das arruelas:** $$V = \pi\int_0^1 \left(R(x)^2 - r(x)^2\right)dx = \pi\int_0^1 \left((x^2+1)^2 - 1^2\right)dx.$$`,
            r`**Expanda o integrando antes de integrar:** $(x^2+1)^2 - 1 = (x^4+2x^2+1) - 1 = x^4+2x^2$.`,
            r`**Integre e avalie de $0$ a $1$:** $$V = \pi\int_0^1 (x^4+2x^2)\,dx = \pi\left[\frac{x^5}{5}+\frac{2x^3}{3}\right]_0^1 = \pi\left(\frac{1}{5}+\frac{2}{3}\right) = \frac{13\pi}{15}.$$`,
          ],
          answer: r`$\dfrac{13\pi}{15}$`,
          pitfalls: [
            r`Montar $((x^2+1)-1)^2 = x^4$ por confundir $R^2-r^2$ com $(R-r)^2$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Girando a região entre $y=3$ e $y=1$ (com $0 \le x \le 2$) em torno do eixo $x$, qual integral calcula o volume corretamente?`,
          options: [
            {
              label: r`$\pi\displaystyle\int_0^2 (3-1)^2\,dx$`,
              feedback: r`Armadilha! $(3-1)^2=4$ calcula o quadrado da diferença em vez da diferença dos quadrados $R^2-r^2$.`,
            },
            {
              label: r`$\pi\displaystyle\int_0^2 (3^2-1^2)\,dx$`,
              correct: true,
              feedback: r`Correto! Cada arruela tem área $\pi R^2 - \pi r^2 = \pi(3^2-1^2) = 8\pi$, resultando no volume $16\pi$ de um cilindro oco.`,
            },
            {
              label: r`$2\pi\displaystyle\int_0^2 (3^2-1^2)\,dx$`,
              feedback: r`No método dos discos e arruelas, a constante da área circular é $\pi$, e não $2\pi$ (que pertence às cascas cilíndricas).`,
            },
          ],
        },
      ],
    },
    {
      id: "cascas",
      title: "Cascas cilíndricas",
      blocks: [
        {
          type: "intuition",
          title: "Desenrolando o rótulo de uma lata",
          text: r`Pegue uma faixa vertical bem fina na posição $x\ge 0$, com altura $f(x)$ e espessura $dx$, e gire-a em torno do eixo $y$. Ela forma uma casca cilíndrica fina de raio $x$. Se você cortar essa casca na vertical e abri-la como um retângulo plano, o comprimento será a circunferência $2\pi x$, a altura será $f(x)$ e a espessura será $dx$: volume $= 2\pi x\,f(x)\,dx$.`,
        },
        {
          type: "formula",
          title: "Girando em torno do eixo y",
          text: r`$$V=2\pi\int_a^b x\,f(x)\,dx\qquad (0\le a<b)$$ De forma geral: $V = 2\pi\displaystyle\int_a^b (\text{raio até o eixo})\cdot(\text{altura da faixa})\,dx$. Use cascas quando, com discos, seria preciso isolar $x$ em função de $y$.`,
        },
        {
          type: "recipe",
          title: "Como montar a integral por cascas",
          steps: [
            r`**Desenhe uma faixa paralela ao eixo de giro** (vertical, se o giro for em torno do eixo $y$ ou de $x=k$).`,
            r`**Leia o raio da casca:** é a distância da faixa até o eixo de rotação (para o eixo $y$, é $x$; para a reta $x=k$, é $|x-k|$).`,
            r`**Leia a altura da faixa:** é $y_{\text{topo}} - y_{\text{base}}$ (no caso de região até o eixo $x$, é apenas $f(x)$).`,
            r`**Integre $2\pi\cdot(\text{raio})\cdot(\text{altura})$** nos limites onde a região existe.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Cascas onde discos travariam",
          open: true,
          statement: r`A região sob $y=\sen x$, $0\le x\le\pi$, gira em torno do eixo $y$. Qual é o volume?`,
          understand: r`Para usar arruelas em torno do eixo $y$, teríamos de integrar em $dy$ e inverter $y=\sen x$ (obtendo dois ramos com $\operatorname{arcsen} y$). Com cascas cilíndricas, mantemos a variável $x$ intacta.`,
          steps: [
            r`**Determine raio e altura em $x\in[0,\pi]$:** a distância até o eixo $y$ é $x$ (raio) e a altura sob a curva é $\sen x$.`,
            r`**Monte a integral das cascas:** $$V = 2\pi\int_0^\pi x\sen x\,dx.$$`,
            r`**Resolva $\displaystyle\int_0^\pi x\sen x\,dx$ por partes:** faça $u=x$ ($du=dx$) e $dv=\sen x\,dx$ ($v=-\cos x$): $$\int_0^\pi x\sen x\,dx = \left[-x\cos x\right]_0^\pi - \int_0^\pi (-\cos x)\,dx = (-\pi(-1) - 0) + \left[\sen x\right]_0^\pi = \pi + 0 = \pi.$$`,
            r`**Multiplique pelo $2\pi$ da frente:** $$V = 2\pi\cdot\pi = 2\pi^2.$$`,
          ],
          answer: r`$2\pi^2$`,
          takeaway: r`Região dada por $y=f(x)$ girando em torno do eixo $y$? Cascas cilíndricas quase sempre são o caminho mais curto.`,
        },
        {
          type: "checkpoint",
          question: r`Queremos girar a região sob $y=e^{-x^2}$, com $0\le x\le 1$, em torno do **eixo $y$**. Qual método leva a uma integral resolúvel por substituição simples?`,
          options: [
            {
              label: r`Discos / arruelas integrando em $dy$`,
              feedback: r`Ao isolar $x$ em $y=e^{-x^2}$, você teria $x=\sqrt{-\ln y}$, caindo numa integral bem mais complicada.`,
            },
            {
              label: r`Cascas cilíndricas integrando em $dx$`,
              correct: true,
              feedback: r`Exato! As cascas dão $2\pi\int_0^1 x\,e^{-x^2}\,dx$, e esse fator $x$ vindo do raio permite fazer a substituição $u=-x^2$ imediatamente!`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Gire $y=x$, $0\le x\le2$, em torno do eixo $x$. Qual é o volume?`,
        hint: r`É um cone.`,
        steps: [r`$\pi\displaystyle\int_0^2x^2\,dx=\pi\cdot\frac83$.`],
        answer: r`$\dfrac{8\pi}3$`,
      },
      {
        statement: r`Gire $y=\sqrt x$, $0\le x\le4$, em torno do eixo $x$.`,
        hint: r`$f^2=x$.`,
        steps: [r`$\pi\displaystyle\int_0^4x\,dx$.`],
        answer: r`$8\pi$`,
      },
    ],
    [
      {
        statement: r`A região entre $y=x$ e $y=x^2$ gira em torno do eixo $x$. Qual é o volume?`,
        hint: r`Arruelas: $R=x$ e $r=x^2$.`,
        steps: [r`$\pi\displaystyle\int_0^1(x^2-x^4)\,dx=\pi\left(\frac13-\frac15\right)$.`],
        answer: r`$\dfrac{2\pi}{15}$`,
      },
    ],
    [
      {
        statement: r`A região sob $y=x^2$, $0\le x\le2$, gira em torno do eixo $y$. Qual é o volume?`,
        hint: r`Cascas.`,
        steps: [r`$2\pi\displaystyle\int_0^2x\cdot x^2\,dx=2\pi\cdot4$.`],
        answer: r`$8\pi$`,
      },
    ],
    [
      {
        statement: r`O disco $(x-2)^2+y^2\le1$ gira em torno do eixo $y$, formando um toro. Qual é o volume?`,
        hint: r`Cascas com altura $2\sqrt{1-(x-2)^2}$; troque $u=x-2$.`,
        steps: [
          r`$V=2\pi\displaystyle\int_1^3x\cdot2\sqrt{1-(x-2)^2}\,dx=4\pi\int_{-1}^1(u+2)\sqrt{1-u^2}\,du$.`,
          r`A parte com $u$ é ímpar e some; $\displaystyle\int_{-1}^1\sqrt{1-u^2}\,du=\frac\pi2$. Então $V=4\pi\cdot2\cdot\frac\pi2$.`,
        ],
        answer: r`$4\pi^2$`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-integral"],
};

export const arco: Lesson = {
  slug: "comprimento-de-arco",
  title: "Comprimento de arco",
  summary: "O comprimento de uma curva como integral.",
  goals: ["Montar a integral de comprimento", "Escolher curvas em que ela simplifica"],
  sections: [
    {
      id: "ideia-pitagoras",
      title: "De onde vem a fórmula?",
      blocks: [
        {
          type: "intuition",
          title: "Pitágoras em pedacinhos microscópicos",
          text: r`Para medir o comprimento de uma curva suave entre $x=a$ e $x=b$, imagine quebrá-la em microsegmentos de reta quase retos. Cada pedacinho anda $dx$ na horizontal e $dy\approx f'(x)\,dx$ na vertical. Pelo Teorema de Pitágoras, a hipotenusa mede: $$ds = \sqrt{(dx)^2+(dy)^2} = \sqrt{(dx)^2+\big(f'(x)\,dx\big)^2} = \sqrt{1+f'(x)^2}\,dx.$$ Somando todos os pedacinhos com a integral, obtemos o comprimento total da curva.`,
        },
      ],
    },
    {
      id: "formula",
      title: "A fórmula",
      blocks: [
        {
          type: "formula",
          title: "Comprimento do gráfico de f em [a, b]",
          text: r`$$L=\int_a^b\sqrt{1+f'(x)^2}\,dx$$ onde $f'$ é contínua em $[a,b]$. (Se a curva estiver isolada como $x=g(y)$ de $y=c$ até $y=d$, basta trocar $x$ por $y$: $L=\displaystyle\int_c^d\sqrt{1+g'(y)^2}\,dy$.)`,
        },
        {
          type: "warning",
          text: r`A raiz quadrada deixa quase toda integral impossível de resolver elementarmente. Por isso, nos exercícios de prova, os coeficientes são ajustados de propósito para **$1+f'(x)^2$ virar um quadrado perfeito** (ou uma identidade trigonométrica) que cancele a raiz.`,
        },
        {
          type: "recipe",
          title: "Roteiro para simplificar a raiz na prova",
          steps: [
            r`**Derive $f(x)$ com muita atenção:** qualquer sinal ou fração errada aqui impede que o radicando vire quadrado perfeito.`,
            r`**Calcule $1+f'(x)^2$:** procure identidades ($1+\tg^2 x=\sec^2 x$) ou tente fatorar como $(A+B)^2$. Dica clássica: quando $f'(x)=A-B$ satisfaz $2AB=\frac{1}{2}$, somar $1$ transforma $(A-B)^2 = A^2-\frac{1}{2}+B^2$ em $A^2+\frac{1}{2}+B^2 = (A+B)^2$!`,
            r`**Elimine a raiz usando $\sqrt{u^2}=|u|$**, conferindo o sinal de $u$ dentro de $[a,b]$, e integre normalmente.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Simplificando com identidade trigonométrica",
          open: true,
          statement: r`Ache o comprimento de $y=\ln(\cos x)$ de $0$ a $\dfrac{\pi}{4}$.`,
          understand: r`Precisamos montar $\sqrt{1+f'(x)^2}$. Como a função envolve $\cos x$, esperamos que $1+f'(x)^2$ caia numa identidade trigonométrica que elimine a raiz.`,
          steps: [
            r`**Calcule $f'(x)$ pela Regra da Cadeia:** $$f'(x) = \frac{(\cos x)'}{\cos x} = \frac{-\sen x}{\cos x} = -\tg x.$$`,
            r`**Monte e simplifique $1+f'(x)^2$:** $$1 + (-\tg x)^2 = 1 + \tg^2 x = \sec^2 x.$$`,
            r`**Tire a raiz no intervalo $[0,\pi/4]$:** como $\cos x > 0$ em $[0,\pi/4]$, temos $\sec x > 0$, então $\sqrt{\sec^2 x} = |\sec x| = \sec x$.`,
            r`**Integre usando $\int \sec x\,dx = \ln|\sec x+\tg x|+C$:** $$L = \int_0^{\pi/4}\sec x\,dx = \left[\ln|\sec x+\tg x|\right]_0^{\pi/4} = \ln\left(\sqrt{2}+1\right) - \ln(1+0) = \ln\left(\sqrt{2}+1\right).$$`,
          ],
          answer: r`$\ln\left(\sqrt2+1\right)$`,
          pitfalls: [
            r`Esquecer do módulo em $\sqrt{\sec^2 x}=|\sec x|$ (se o intervalo fosse onde $\cos x<0$, a raiz daria $-\sec x$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — O truque do quadrado perfeito algébrico",
          open: true,
          statement: r`Ache o comprimento de $y=\dfrac{x^3}{6}+\dfrac{1}{2x}$ de $x=1$ a $x=2$.`,
          understand: r`À primeira vista $\sqrt{1+f'(x)^2}$ parece feia, mas essa estrutura $\frac{x^3}{6}+\frac{1}{2x}$ é famosa exatamente porque o $1$ invertará o sinal do termo do meio, formando um quadrado perfeito.`,
          steps: [
            r`**Derive $f(x)=\frac{1}{6}x^3+\frac{1}{2}x^{-1}$:** $$f'(x) = \frac{1}{2}x^2 - \frac{1}{2}x^{-2}.$$`,
            r`**Eleve ao quadrado e some $1$:** $$1+f'(x)^2 = 1 + \left(\frac{1}{2}x^2 - \frac{1}{2}x^{-2}\right)^2 = 1 + \frac{1}{4}x^4 - \frac{1}{2} + \frac{1}{4}x^{-4} = \frac{1}{4}x^4 + \frac{1}{2} + \frac{1}{4}x^{-4}.$$`,
            r`**Fatore como quadrado perfeito:** note que $1 - \frac{1}{2} = +\frac{1}{2}$, então o sinal do meio apenas trocou de menos para mais: $$1+f'(x)^2 = \left(\frac{1}{2}x^2 + \frac{1}{2}x^{-2}\right)^2.$$`,
            r`**Tire a raiz e integre** (para $x\in[1,2]$, a expressão é positiva): $$L = \int_1^2\left(\frac{1}{2}x^2 + \frac{1}{2}x^{-2}\right)dx = \left[\frac{x^3}{6} - \frac{1}{2x}\right]_1^2 = \left(\frac{8}{6}-\frac{1}{4}\right) - \left(\frac{1}{6}-\frac{1}{2}\right) = \frac{13}{12} + \frac{4}{12} = \frac{17}{12}.$$`,
          ],
          answer: r`$\dfrac{17}{12}$`,
          takeaway: r`Viu potência positiva somada com potência negativa (ou $\ln x$)? Fique de olho no termo cruzado $-\frac{1}{2}$ virando $+\frac{1}{2}$ quando soma $1$!`,
        },
        {
          type: "checkpoint",
          question: r`Qual integral representa o comprimento de arco do gráfico de $y=e^x$ para $0 \le x \le 1$?`,
          options: [
            {
              label: r`$\displaystyle\int_0^1\sqrt{1+e^x}\,dx$`,
              feedback: r`Quase: na fórmula aparece $f'(x)^2$, e não $f'(x)$! Como $f'(x)=e^x$, precisamos elevar $e^x$ ao quadrado.`,
            },
            {
              label: r`$\displaystyle\int_0^1\sqrt{1+e^{2x}}\,dx$`,
              correct: true,
              feedback: r`Perfeito! Como $f'(x)=e^x$, temos $f'(x)^2 = (e^x)^2 = e^{2x}$, resultando em $\sqrt{1+e^{2x}}$.`,
            },
            {
              label: r`$\displaystyle\int_0^1\sqrt{1+x^2}\,dx$`,
              feedback: r`Cuidado: dentro da raiz entra o quadrado da **derivada** $f'(x)=e^x$, não $x^2$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache o comprimento de $y=2x+1$ de $x=0$ a $x=3$.`,
        hint: r`$\sqrt{1+4}$ constante.`,
        steps: [r`$3\sqrt5$.`],
        answer: r`$3\sqrt5$`,
      },
      {
        statement: r`Ache o comprimento de $y=x^{3/2}$ de $x=0$ a $x=4$.`,
        hint: r`$1+f'^2=1+\frac94x$.`,
        steps: [r`$\displaystyle\int_0^4\sqrt{1+\tfrac94x}\,dx=\frac{8}{27}\left[\left(1+\tfrac94x\right)^{3/2}\right]_0^4$.`],
        answer: r`$\dfrac{8}{27}\left(10\sqrt{10}-1\right)$`,
      },
    ],
    [
      {
        statement: r`Ache o comprimento de $y=\dfrac{x^2}4-\dfrac{\ln x}2$ de $x=1$ a $x=e$.`,
        hint: r`$1+f'^2=\left(\frac x2+\frac1{2x}\right)^2$.`,
        steps: [r`$\displaystyle\int_1^e\left(\frac x2+\frac{1}{2x}\right)dx=\frac{e^2-1}{4}+\frac12$.`],
        answer: r`$\dfrac{e^2+1}{4}$`,
      },
    ],
    [
      {
        statement: r`Ache o comprimento de $y=\cosh x=\dfrac{e^x+e^{-x}}2$ de $x=0$ a $x=1$.`,
        hint: r`$1+\operatorname{senh}^2x=\cosh^2x$, com $\operatorname{senh}x=\frac{e^x-e^{-x}}2$.`,
        steps: [r`$\displaystyle\int_0^1\cosh x\,dx=\operatorname{senh}1$.`],
        answer: r`$\dfrac{e-e^{-1}}{2}\approx1{,}175$`,
      },
    ],
    [
      {
        statement: r`Use a fórmula do comprimento para mostrar que a circunferência de raio $R$ mede $2\pi R$.`,
        hint: r`Metade de cima: $y=\sqrt{R^2-x^2}$.`,
        steps: [
          r`$1+f'^2=1+\dfrac{x^2}{R^2-x^2}=\dfrac{R^2}{R^2-x^2}$.`,
          r`$\displaystyle\int_{-R}^R\frac{R}{\sqrt{R^2-x^2}}\,dx=R\left[\operatorname{arcsen}\frac xR\right]_{-R}^R=\pi R$, e a circunferência é o dobro.`,
        ],
        answer: r`$2\pi R$`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-integral"],
};
