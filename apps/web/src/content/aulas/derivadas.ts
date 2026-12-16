import type { Lesson } from "./types";

const r = String.raw;

export const derivadas: Lesson = {
  slug: "derivadas",
  title: "Derivadas",
  summary: "A velocidade com que uma função muda, e tudo o que isso resolve.",
  goals: [
    "Ver a derivada como inclinação e como velocidade",
    "Derivar com as regras da soma, produto, quociente e cadeia",
    "Derivar implicitamente e resolver taxas relacionadas",
    "Achar máximos e mínimos e usar L'Hôpital",
  ],
  sections: [
    {
      id: "definicao",
      title: "O que é a derivada",
      blocks: [
        {
          type: "text",
          text: r`Calcular a inclinação de uma reta é fácil: basta dividir a variação em $y$ pela variação em $x$. Mas e quando o gráfico é uma **curva**, cuja inclinação muda o tempo todo? Ou quando queremos saber a velocidade exata de um carro no instante em que você olha para o velocímetro, e não a média de uma viagem inteira? A **derivada** nasceu exatamente para medir a taxa de variação **em um instante**.`,
        },
        {
          type: "intuition",
          title: "Da secante à tangente (dando zoom na curva)",
          text: r`Escolha um ponto $(x, f(x))$ na curva e um ponto vizinho $(x+h, f(x+h))$ um passo $h$ à frente. A reta que liga os dois é a **reta secante**, cuja inclinação mede a variação média nesse trecho. À medida que você aproxima $h$ de $0$, o vizinho escorrega até quase encostar no primeiro ponto, e a secante se estabiliza em uma única reta que "beija" a curva naquele ponto: a **reta tangente**.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola x ao quadrado com a reta secante pelos pontos (1, 1) e (2, 4) e a reta tangente no ponto (1, 1).",
            caption: "Quando o segundo ponto se aproxima de (1, 1), a secante vira a tangente.",
            x: [-1, 3],
            y: [-2, 6],
            curves: [
              { f: (x) => x * x, label: "y = x²", color: 1 },
              { f: (x) => 3 * x - 2, label: "secante", color: 2, dashed: true },
              { f: (x) => 2 * x - 1, label: "tangente", color: 3 },
            ],
            points: [
              { x: 1, y: 1 },
              { x: 2, y: 4 },
            ],
          },
        },
        {
          type: "formula",
          title: "Definição formal da derivada",
          text: r`$$f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}$$ sempre que esse limite existir.`,
        },
        {
          type: "list",
          items: [
            r`**$f(x+h)-f(x)$:** é o quanto a função subiu ou desceu no pequeno passo $h$.`,
            r`**A fração inteira:** é a inclinação da reta secante entre $x$ e $x+h$ (taxa média).`,
            r`**O limite $h\to 0$:** encolhe o intervalo até sobrar apenas a taxa **instantânea** em $x$.`,
            r`**Interpretações gêmeas:** $f'(a)$ é o coeficiente angular da reta tangente no ponto $(a,f(a))$ — e, se $f$ representa posição no tempo, $f'(a)$ é a velocidade instantânea em $t=a$.`,
          ],
        },
        {
          type: "recipe",
          title: "Como calcular pela definição sem travar na álgebra",
          steps: [
            r`Monte o quociente $\dfrac{f(x+h)-f(x)}{h}$ trocando todo $x$ de $f$ por $(x+h)$ na primeira parcela.`,
            r`Simplifique o numerador (abra potências, tire MMC ou multiplique pelo conjugado) até conseguir **colocar $h$ em evidência** e cancelar com o $h$ do denominador.`,
            r`Só depois desse cancelamento faça $h\to 0$, substituindo $h=0$ no que sobrou.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Derivando 1/x pela definição",
          open: true,
          statement: r`Use a definição para derivar $f(x)=\dfrac{1}{x}$.`,
          understand: r`Se substituirmos $h=0$ direto na fórmula, obtemos $\frac{0}{0}$. Precisamos juntar as frações do numerador em uma fração só para fazer aparecer um fator $h$ que cancele o denominador.`,
          steps: [
            r`**Monte o quociente:** $$\frac{f(x+h)-f(x)}{h}=\frac{\frac{1}{x+h}-\frac{1}{x}}{h}.$$`,
            r`**Tire o MMC no numerador** usando o denominador comum $x(x+h)$: $$\frac{1}{x+h}-\frac{1}{x}=\frac{x-(x+h)}{x(x+h)}=\frac{x-x-h}{x(x+h)}=\frac{-h}{x(x+h)}.$$`,
            r`**Divida por $h$** (o mesmo que multiplicar por $\frac{1}{h}$) e cancele $h$: $$\frac{-h}{x(x+h)}\cdot\frac{1}{h}=\frac{-1}{x(x+h)}\quad (h\ne 0).$$`,
            r`**Aplique o limite $h\to 0$:** agora não há mais divisão por zero, basta trocar $h$ por $0$: $$f'(x)=\lim_{h\to 0}\frac{-1}{x(x+h)}=\frac{-1}{x(x+0)}=-\frac{1}{x^2}.$$`,
          ],
          answer: r`$f'(x)=-\dfrac{1}{x^2}$`,
          pitfalls: [
            r`Esquecer os parênteses em $-(x+h)$ e escrever $x-x+h$ em vez de $x-x-h$.`,
          ],
          takeaway: r`Na definição, a indeterminação $\frac{0}{0}$ sempre some depois que você cancela o $h$ do denominador.`,
        },
        {
          type: "warning",
          text: r`Não confunda a **função derivada** $f'(x)$ (que depende de $x$) com a **inclinação em um ponto** $f'(a)$ (um número fixo). Para achar a reta tangente em $(a,f(a))$, primeiro calcule o número $m=f'(a)$ e depois use $y-f(a)=m(x-a)$.`,
        },
      ],
    },
    {
      id: "regras",
      title: "Regras de derivação",
      blocks: [
        {
          type: "text",
          text: r`Ninguém calcula derivada pela definição toda vez. As derivadas das funções básicas já foram resolvidas pelo limite uma vez por todas e viraram uma tabela curta. Combinando essa tabela com três regras (soma, produto e quociente), você deriva quase qualquer expressão algébrica.`,
        },
        {
          type: "formula",
          title: "Tabela básica de derivadas",
          text: r`$$(x^n)'=nx^{n-1}\qquad (e^x)'=e^x\qquad (\ln x)'=\frac{1}{x}$$ $$(\sen x)'=\cos x\qquad (\cos x)'=-\sen x\qquad (\tg x)'=\sec^2 x$$ Além disso, constante sozinha tem derivada zero ($(c)'=0$, pois não varia) e constante multiplicando acompanha a derivada ($(cf)'=cf'$).`,
        },
        {
          type: "intuition",
          title: "Use a regra da potência para raízes e frações simples",
          text: r`A regra $(x^n)'=nx^{n-1}$ funciona para **qualquer** expoente real — inclusive negativo ou fracionário. Em vez de recorrer ao quociente para $\frac{1}{x^3}$ ou decorar uma fórmula extra para $\sqrt{x}$, reescreva antes como potência: $\frac{1}{x^3}=x^{-3}$ e $\sqrt{x}=x^{1/2}$.`,
        },
        {
          type: "formula",
          title: "Soma, produto e quociente",
          text: r`$$(f+g)'=f'+g'\qquad (fg)'=f'g+fg'\qquad \left(\frac{f}{g}\right)'=\frac{f'g-fg'}{g^2}$$`,
        },
        {
          type: "compare",
          title: "O que pode vs. O que é proibido ao derivar",
          left: {
            label: "Pode fazer direto",
            tone: "good",
            items: [
              r`Separar somas e subtrações termo a termo: $(f\pm g)'=f'\pm g'$.`,
              r`Puxar constante multiplicando para fora: $(5\sen x)'=5\cos x$.`,
              r`Simplificar frações antes: $\dfrac{x^3+2}{x}=x^2+2x^{-1}$, e derivar pela potência.`,
            ],
          },
          right: {
            label: "Proibido (erro clássico de prova)",
            tone: "bad",
            items: [
              r`**NÃO** derive produto multiplicando as derivadas: $(fg)'\ne f'\cdot g'$.`,
              r`**NÃO** derive fração dividindo as derivadas: $(f/g)'\ne f'/g'$.`,
              r`No quociente, **NÃO** inverta a ordem do numerador: por causa do sinal de menos, comece sempre derivando o de cima ($f'g-fg'$).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Regra do quociente passo a passo",
          open: true,
          statement: r`Derive $f(x)=\dfrac{x^2+1}{x-2}$.`,
          understand: r`Temos uma divisão entre duas funções de $x$ que não dá para simplificar em potências isoladas. Logo, aplicamos $\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$ com $u=x^2+1$ e $v=x-2$.`,
          steps: [
            r`**Calcule $u'$ e $v'$ à parte:** em cima, $u'=(x^2+1)'=2x$; embaixo, $v'=(x-2)'=1$.`,
            r`**Monte a fórmula do quociente** (derivada do de cima $\times$ o de baixo, **menos** o de cima $\times$ derivada do de baixo): $$f'(x)=\frac{2x(x-2)-(x^2+1)\cdot 1}{(x-2)^2}.$$`,
            r`**Distribua no numerador** tomando cuidado com o sinal de menos antes dos parênteses: $$2x(x-2)-(x^2+1)=2x^2-4x-x^2-1=x^2-4x-1.$$ (Em geral, mantemos $(x-2)^2$ fatorado no denominador.)`,
          ],
          answer: r`$f'(x)=\dfrac{x^2-4x-1}{(x-2)^2}$`,
          pitfalls: [
            r`Esquecer os parênteses em $-(x^2+1)$ e escrever $-x^2+1$ em vez de $-x^2-1$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual é a derivada correta de $g(x)=x^3\sen x$?`,
          options: [
            {
              label: r`$g'(x)=3x^2\cos x$`,
              feedback: r`Armadilha clássica! Você derivou cada fator separadamente, mas a derivada do produto **não** é o produto das derivadas — é obrigatório usar $(fg)'=f'g+fg'$.`,
            },
            {
              label: r`$g'(x)=3x^2\sen x + x^3\cos x$`,
              correct: true,
              feedback: r`Isso! Aplicando $(fg)'=f'g+fg'$ com $f=x^3$ e $g=\sen x$, derivamos o primeiro ($3x^2$) mantendo o segundo ($\sen x$) e somamos com o primeiro ($x^3$) vezes a derivada do segundo ($\cos x$).`,
            },
            {
              label: r`$g'(x)=3x^2\sen x - x^3\cos x$`,
              feedback: r`Quase: na regra do produto os dois termos são **somados** ($+$). O sinal de menos aparece na regra do quociente (ou ao derivar $\cos x$).`,
            },
          ],
        },
      ],
    },
    {
      id: "cadeia",
      title: "Regra da cadeia",
      blocks: [
        {
          type: "text",
          text: r`As regras anteriores resolvem somas, produtos e quocientes de funções simples. Mas quase toda função de prova tem uma função **dentro** da outra — como $(3x^2+1)^5$, $\ln(x^2+1)$ ou $e^{\sen 2x}$. Para derivar funções compostas assim, usamos a **regra da cadeia**.`,
        },
        {
          type: "intuition",
          title: "Pense em camadas (ou engrenagens)",
          text: r`Imagine que uma pequena mudança em $x$ gira uma engrenagem interna $u=g(x)$ à taxa $g'(x)$, e essa engrenagem gira uma engrenagem externa $f(u)$ à taxa $f'(u)$. A taxa de variação final é o **produto** das duas taxas: primeiro você deriva a camada de fora (olhando o miolo como uma coisa só), e depois multiplica pela derivada do miolo.`,
        },
        {
          type: "formula",
          title: "Regra da cadeia",
          text: r`$$\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$$ Derive a função de fora **mantendo a de dentro intacta**, e **multiplique** pela derivada da de dentro.`,
        },
        {
          type: "recipe",
          title: "Como aplicar sem se perder nas camadas",
          steps: [
            r`Identifique qual é a **última operação** que você faria se calculasse o valor numérico para um $x$ dado — essa é a função de fora.`,
            r`Derive essa função de fora mantendo tudo o que está lá dentro **copiado igualzinho**.`,
            r`Multiplique pela derivada do que estava dentro. Se ainda houver outra camada lá dentro, repita o processo até chegar em $x$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Duas camadas com potência",
          open: true,
          statement: r`Derive $y=(3x^2+1)^5$.`,
          understand: r`A última conta ao calcular $y$ seria elevar à $5^{\text{a}}$ potência. Portanto, $(\;)^5$ é a camada externa e $3x^2+1$ é o miolo.`,
          steps: [
            r`**Derive a camada externa** mantendo o miolo $3x^2+1$ intacto: $(\;)^5$ vira $5(\;)^4$, ou seja, $5(3x^2+1)^4$.`,
            r`**Multiplique pela derivada do miolo:** $(3x^2+1)'=6x$.`,
            r`**Junte tudo multiplicando os coeficientes:** $$y'=5(3x^2+1)^4\cdot 6x=30x(3x^2+1)^4.$$`,
          ],
          answer: r`$y'=30x(3x^2+1)^4$`,
          pitfalls: [
            r`Derivar dentro e fora ao mesmo tempo e escrever $5(6x)^4$ — errado! Dentro dos parênteses permanece $3x^2+1$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Três camadas (efeito dominó)",
          open: true,
          statement: r`Derive $y=e^{\sen 2x}$.`,
          understand: r`De fora para dentro, há três camadas encaixadas: a exponencial $e^{(\;)}$, depois $\sen(\;)$, e no núcleo $2x$. Vamos descascar uma camada por vez, sempre multiplicando.`,
          steps: [
            r`**Camada 1 (exponencial):** a derivada de $e^u$ é o próprio $e^u$, mantendo o expoente intacto: $e^{\sen 2x}$.`,
            r`**Camada 2 (seno):** multiplique pela derivada de $\sen(2x)$ mantendo o $2x$ intacto: $\cdot\,\cos(2x)$.`,
            r`**Camada 3 (núcleo):** multiplique pela derivada de $2x$: $\cdot\,2$.`,
            r`**Organize o produto final:** $$y'=e^{\sen 2x}\cdot\cos(2x)\cdot 2=2\cos(2x)\,e^{\sen 2x}.$$`,
          ],
          answer: r`$y'=2\cos(2x)\,e^{\sen 2x}$`,
          takeaway: r`Conte o número de camadas antes de começar: se há 3 funções encaixadas, sua derivada será um produto de 3 fatores.`,
        },
        {
          type: "warning",
          text: r`Atenção à escrita trigonométrica: $\cos^3(2x)$ significa $\big(\cos(2x)\big)^3$. Ou seja, a camada mais externa é a **potência $3$**, depois vem o cosseno, e por último $2x$.`,
        },
      ],
    },
    {
      id: "implicita",
      title: "Derivação implícita e taxas relacionadas",
      blocks: [
        {
          type: "text",
          text: r`Nem sempre uma equação deixa $y$ isolado de um lado (como $y=f(x)$). Em curvas como o círculo $x^2+y^2=25$ ou em $x^2+xy+y^2=7$, é trabalhoso ou até impossível isolar $y$. Mesmo assim, você ainda pode achar a inclinação da reta tangente usando **derivação implícita**.`,
        },
        {
          type: "intuition",
          title: "Por que nasce um y' toda vez que derivamos y?",
          text: r`Mesmo escondido na equação, **$y$ depende de $x$** ($y=y(x)$). Portanto, derivar qualquer expressão com $y$ em relação a $x$ é aplicar a regra da cadeia: $(y^2)'$ vira $2y\cdot y'$, e $(\sen y)'$ vira $(\cos y)\cdot y'$. Já um termo misto como $xy$ é o produto de $x$ por $y(x)$, então exige a regra do produto.`,
        },
        {
          type: "recipe",
          title: "Passo a passo da derivação implícita",
          steps: [
            r`Derive **os dois lados** da igualdade em relação a $x$, termo por termo.`,
            r`Sempre que derivar um termo com $y$, multiplique pela derivada interna $y'$ (e use regra do produto se $x$ e $y$ estiverem multiplicando).`,
            r`Junte todos os termos com $y'$ de um lado, coloque $y'$ em evidência e isole $y'$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Inclinação sem isolar y",
          open: true,
          statement: r`Ache a inclinação da curva $x^2+xy+y^2=7$ no ponto $(1,2)$.`,
          understand: r`Não vamos isolar $y$. Vamos derivar a equação inteira em relação a $x$, isolar $y'$ e só no fim substituir $x=1$ e $y=2$.`,
          steps: [
            r`**Derive termo a termo em $x$:** $(x^2)'=2x$; no produto $xy$, pela regra do produto, $(xy)'=1\cdot y+x\cdot y'$; em $y^2$, pela cadeia, $(y^2)'=2y\cdot y'$; e do outro lado $(7)'=0$. Fica: $$2x+y+xy'+2yy'=0.$$`,
            r`**Separe os termos com $y'$** dos demais: $$xy'+2yy'=-2x-y.$$`,
            r`**Coloque $y'$ em evidência e isole:** $$(x+2y)y'=-(2x+y)\implies y'=-\frac{2x+y}{x+2y}.$$`,
            r`**Substitua o ponto $(1,2)$:** $$y'(1,2)=-\frac{2(1)+2}{1+2(2)}=-\frac{4}{5}.$$`,
          ],
          answer: r`$-\dfrac{4}{5}$`,
          pitfalls: [
            r`Esquecer de derivar o número do lado direito (deixar $=7$ em vez de $=0$), ou derivar $xy$ sem a regra do produto.`,
          ],
        },
        {
          type: "text",
          text: r`A mesma regra da cadeia está por trás dos problemas de **taxas relacionadas**: agora todas as grandezas (raio $r$, altura $h$, volume $V$, distância $x$) variam com o **tempo $t$**. Ao derivar em $t$, cada grandeza ganha sua taxa $\dfrac{dr}{dt}$, $\dfrac{dh}{dt}$, $\dfrac{dV}{dt}$.`,
        },
        {
          type: "recipe",
          title: "Receita para taxas relacionadas",
          steps: [
            r`**Desenhe e dê nome ao que varia:** identifique as variáveis que mudam com o tempo, qual taxa foi dada e qual taxa é pedida.`,
            r`**Escreva uma equação que ligue as variáveis** de forma geral (Pitágoras, volume, área ou semelhança de triângulos).`,
            r`**Derive os dois lados em relação ao tempo $t$** usando a regra da cadeia em cada variável.`,
            r`**Só então substitua os números** do instante específico pedido no enunciado.`,
          ],
        },
        {
          type: "warning",
          text: r`Substituir os números **antes** de derivar é o erro mais comum em taxas relacionadas: a variável vira constante, a derivada dela vira zero e a taxa que você procurava desaparece da conta!`,
        },
      ],
    },
    {
      id: "graficos",
      title: "Máximos, mínimos e concavidade",
      blocks: [
        {
          type: "text",
          text: r`As derivadas $f'$ e $f''$ revelam o formato completo de uma curva sem você precisar testar dezenas de pontos. A primeira derivada controla se a função **sobe ou desce**; a segunda controla para onde ela **entorta** (a concavidade).`,
        },
        {
          type: "list",
          items: [
            r`**Crescimento ($f'$):** onde $f'(x)>0$, a função **cresce**; onde $f'(x)<0$, ela **decresce**.`,
            r`**Pontos críticos:** são os valores $c$ no domínio onde $f'(c)=0$ (tangente horizontal) ou $f'(c)$ não existe (bico ou tangente vertical). Máximos e mínimos locais no interior do domínio só acontecem nesses candidatos.`,
            r`**Teste da 1ª derivada:** se $f'$ muda de $+$ para $-$ ao passar por $c$ (sobe e depois desce), temos um **máximo local**. Se muda de $-$ para $+$, temos um **mínimo local**. Se não troca de sinal, não é nem máximo nem mínimo.`,
            r`**Concavidade e inflexão ($f''$):** onde $f''(x)>0$, a concavidade é **para cima** ($\cup$); onde $f''(x)<0$, é **para baixo** ($\cap$). Onde $f''$ troca de sinal há um **ponto de inflexão**.`,
          ],
        },
        {
          type: "intuition",
          title: "Atalho rápido: teste da 2ª derivada",
          text: r`Se em um ponto crítico temos $f'(c)=0$, você também pode olhar o sinal de $f''(c)$ para classificar sem montar tabela de sinais: se $f''(c)>0$ (curva virada para cima $\cup$), $c$ é **mínimo local**; se $f''(c)<0$ (curva virada para baixo $\cap$), $c$ é **máximo local**. (Se der $f''(c)=0$, o teste não decide e você volta ao sinal de $f'$.)`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de x ao cubo menos 3x, com máximo local em (-1, 2), mínimo local em (1, -2) e inflexão na origem.",
            caption: "Máximo em (−1, 2), mínimo em (1, −2) e inflexão na origem.",
            x: [-2.5, 2.5],
            y: [-4, 4],
            curves: [{ f: (x) => x ** 3 - 3 * x, label: "y = x³ − 3x", color: 1 }],
            points: [
              { x: -1, y: 2, label: "máximo" },
              { x: 1, y: -2, label: "mínimo" },
              { x: 0, y: 0, label: "inflexão" },
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 6 — Analisando crescimento, extremos e concavidade",
          open: true,
          statement: r`Estude $f(x)=x^3-3x$ (crescimento, máximos e mínimos locais, concavidade e pontos de inflexão).`,
          understand: r`Vamos em duas etapas: $f'$ encontra os pontos críticos e os trechos em que a função sobe ou desce; $f''$ encontra a concavidade e onde ela muda de lado.`,
          steps: [
            r`**Ache os pontos críticos ($f'=0$):** derivando, $f'(x)=3x^2-3=3(x^2-1)=3(x-1)(x+1)$. Logo, os pontos críticos são $x=-1$ e $x=1$.`,
            r`**Estude o sinal de $f'$:** como $3x^2-3$ é uma parábola com concavidade para cima e raízes $-1$ e $1$, temos $f'(x)>0$ antes de $-1$, $f'(x)<0$ entre $-1$ e $1$, e $f'(x)>0$ depois de $1$.`,
            r`**Classifique os extremos:** em $x=-1$, $f'$ passa de $+$ para $-$, então há **máximo local** com valor $f(-1)=(-1)^3-3(-1)=2$. Em $x=1$, $f'$ passa de $-$ para $+$, então há **mínimo local** com valor $f(1)=1^3-3(1)=-2$.`,
            r`**Estude $f''$ para concavidade e inflexão:** $f''(x)=6x$ é negativa para $x<0$ (para baixo), positiva para $x>0$ (para cima) e troca de sinal em $x=0$. Como $f(0)=0$, há **inflexão** em $(0,0)$.`,
          ],
          answer: r`Máximo local $f(-1)=2$, mínimo local $f(1)=-2$, inflexão em $(0,0)$`,
          takeaway: r`Achar $f'(c)=0$ só indica um candidato — sempre confira a troca de sinal de $f'$ (ou use $f''(c)$) antes de chamar de máximo ou mínimo.`,
        },
        {
          type: "warning",
          text: r`Nem todo ponto crítico é máximo ou mínimo (ex.: $f(x)=x^3$ tem $f'(0)=0$, mas $f'$ não troca de sinal em $0$). Do mesmo modo, $f''(c)=0$ só gera ponto de inflexão se $f''$ realmente **trocar de sinal** ao cruzar $c$.`,
        },
      ],
    },
    {
      id: "otimizacao",
      title: "Otimização e L'Hôpital",
      blocks: [
        {
          type: "text",
          text: r`Para fechar o curso de derivadas, vemos duas ferramentas muito cobradas em prova: **otimização** (usar pontos críticos para encontrar o maior ou menor valor possível em um problema real) e a **Regra de L'Hôpital** (usar derivadas para destravar limites indeterminados).`,
        },
        {
          type: "recipe",
          title: "Como resolver qualquer problema de otimização",
          steps: [
            r`**Desenhe e dê nome às variáveis** do problema (por exemplo, largura $x$ e comprimento $y$).`,
            r`**Escreva duas equações:** a **função objetivo** (o que você quer maximizar ou minimizar) e a **restrição** (o dado fixo do enunciado, como quantidade de cerca ou volume).`,
            r`**Deixe a função objetivo com uma variável só** substituindo a restrição, e anote o intervalo válido para essa variável.`,
            r`**Derive, iguale a zero e confirme** (pelo sinal de $f'$ ou $f''$, e testando as bordas se o intervalo for fechado) que o ponto achado é mesmo o máximo ou mínimo pedido.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 7 — Maximizando uma área com cerca limitada",
          open: true,
          statement: r`Com $60\text{ m}$ de cerca, quero fechar três lados de um terreno retangular encostado em um muro. Qual é a maior área?`,
          understand: r`O muro já fecha um dos lados do retângulo. Assim, os $60\text{ m}$ de cerca formam apenas os dois lados perpendiculares ao muro (de tamanho $x$) e o lado paralelo a ele (de tamanho $y$). Queremos maximizar $A=xy$.`,
          steps: [
            r`**Use a restrição para eliminar uma variável:** como o total de cerca é $2x+y=60$, isolamos $y=60-2x$.`,
            r`**Monte a função objetivo em $x$ e seu domínio:** $$A(x)=x(60-2x)=60x-2x^2.$$ Como as dimensões precisam ser positivas ($x>0$ e $60-2x>0$), vale $0<x<30$.`,
            r`**Derive e ache o ponto crítico:** $A'(x)=60-4x=0\implies x=15$.`,
            r`**Confirme que é máximo e responda ao que foi pedido:** como $A''(x)=-4<0$, $x=15$ é máximo. Então o outro lado mede $y=60-2(15)=30\text{ m}$ e a área máxima é $A(15)=15\cdot 30=450\text{ m}^2$.`,
          ],
          answer: r`$450\text{ m}^2$, com lados de $15\text{ m}$ e $30\text{ m}$`,
          pitfalls: [
            r`Colocar cerca nos 4 lados ($2x+2y=60$) esquecendo o muro, ou dar $x=15$ como resposta final quando a pergunta pediu a **área**.`,
          ],
        },
        {
          type: "text",
          text: r`Já a **Regra de L'Hôpital** resolve limites em que numerador e denominador disputam para ver quem cresce ou encolhe mais rápido: quando o limite cai em $\frac{0}{0}$ ou $\frac{\infty}{\infty}$, comparar as taxas de variação $f'(x)$ e $g'(x)$ revela quem vence a disputa.`,
        },
        {
          type: "formula",
          title: "Regra de L'Hôpital",
          text: r`Se o limite dá $\frac{0}{0}$ ou $\frac{\infty}{\infty}$, $$\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)},$$ desde que o limite da direita exista (ou seja $\pm\infty$).`,
        },
        {
          type: "compare",
          title: "L'Hôpital vs. Regra do Quociente (não misture!)",
          left: {
            label: "Em L'Hôpital (limites)",
            tone: "good",
            items: [
              r`Derive em cima e embaixo **separadamente**: $\dfrac{f'(x)}{g'(x)}$.`,
              r`Antes de derivar, **confirme** que o limite atual é exatamente $\frac{0}{0}$ ou $\frac{\infty}{\infty}$.`,
              r`Se o resultado ainda for $\frac{0}{0}$ ou $\frac{\infty}{\infty}$, pode aplicar de novo.`,
            ],
          },
          right: {
            label: "Proibido em L'Hôpital",
            tone: "bad",
            items: [
              r`**NÃO** use a regra do quociente $\dfrac{f'g-fg'}{g^2}$!`,
              r`**NÃO** derive se não houver indeterminação (ex.: em $\frac{2}{1}$ ou $\frac{1}{0}$, derivar gera resultado errado!).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 8 — Aplicando L'Hôpital duas vezes",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{e^x-1-x}{x^2}$.`,
          understand: r`Primeiro testamos $x=0$ para confirmar a indeterminação. A cada vez que derivarmos, testamos de novo antes de decidir se paramos ou repetimos L'Hôpital.`,
          steps: [
            r`**Teste $x=0$:** em cima dá $e^0-1-0=0$; embaixo dá $0^2=0$. Como é $\frac{0}{0}$, L'Hôpital está liberado.`,
            r`**1ª aplicação** (derivando em cima e embaixo separados): $$\lim_{x\to 0}\frac{(e^x-1-x)'}{(x^2)'}=\lim_{x\to 0}\frac{e^x-1}{2x}.$$`,
            r`**Teste $x=0$ novamente:** em cima dá $e^0-1=0$; embaixo dá $2(0)=0$. Ainda é $\frac{0}{0}$, então aplicamos mais uma vez.`,
            r`**2ª aplicação:** $$\lim_{x\to 0}\frac{(e^x-1)'}{(2x)'}=\lim_{x\to 0}\frac{e^x}{2}=\frac{e^0}{2}=\frac{1}{2}.$$`,
          ],
          answer: r`$\dfrac{1}{2}$`,
          takeaway: r`Pare de derivar imediatamente assim que o limite deixar de ser $\frac{0}{0}$ ou $\frac{\infty}{\infty}$.`,
        },
        {
          type: "checkpoint",
          question: r`Ao tentar calcular $\displaystyle\lim_{x\to 0}\frac{e^x+1}{x^2+1}$, um aluno aplicou L'Hôpital e obteve $\displaystyle\lim_{x\to 0}\frac{e^x}{2x}$, que diverge. Onde está o erro?`,
          options: [
            {
              label: r`Ele deveria ter usado a regra do quociente em vez de derivar separado`,
              feedback: r`Não: em L'Hôpital realmente derivamos em cima e embaixo separados. O problema é que L'Hôpital nem sequer podia ser aplicado nesse limite.`,
            },
            {
              label: r`O limite original não era $\frac{0}{0}$ nem $\frac{\infty}{\infty}$, pois já dava $\frac{2}{1}=2$ direto`,
              correct: true,
              feedback: r`Perfeito! Substituindo $x=0$ no limite original temos $\frac{e^0+1}{0^2+1}=\frac{2}{1}=2$. Como não há indeterminação, usar L'Hôpital é inválido e leva à resposta errada.`,
            },
            {
              label: r`Faltou aplicar L'Hôpital uma segunda vez para tirar o $x$ do denominador`,
              feedback: r`Aplicar uma segunda vez não consertaria: o erro aconteceu antes, ao usar L'Hôpital em um limite que já dava $\frac{2}{1}$ sem indeterminação.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Derive $f(x)=4x^3-5x+\dfrac7x$.`,
        hint: r`Escreva $\frac7x$ como $7x^{-1}$.`,
        steps: [
          r`$(4x^3)'=12x^2$ e $(-5x)'=-5$.`,
          r`$(7x^{-1})'=-7x^{-2}$.`,
        ],
        answer: r`$f'(x)=12x^2-5-\dfrac{7}{x^2}$`,
      },
      {
        statement: r`Ache a reta tangente a $y=x^2-4x$ no ponto de abscissa $3$.`,
        hint: r`Você precisa de um ponto e de uma inclinação.`,
        steps: [
          r`Ponto: $y(3)=9-12=-3$.`,
          r`Inclinação: $y'=2x-4$, e $y'(3)=2$.`,
          r`Reta: $y+3=2(x-3)$.`,
        ],
        answer: r`$y=2x-9$`,
      },
      {
        statement: r`Derive $g(x)=x^2e^x$.`,
        hint: r`Regra do produto.`,
        steps: [r`$g'(x)=2x\cdot e^x+x^2\cdot e^x$. Coloque $e^x$ em evidência.`],
        answer: r`$g'(x)=(x^2+2x)e^x$`,
      },
    ],
    [
      {
        statement: r`Derive $f(x)=\dfrac{\ln(x^2+1)}{x}$.`,
        hint: r`Quociente por fora e cadeia no logaritmo.`,
        steps: [
          r`$\big(\ln(x^2+1)\big)'=\dfrac{2x}{x^2+1}$.`,
          r`$$f'(x)=\frac{\frac{2x}{x^2+1}\cdot x-\ln(x^2+1)}{x^2}$$`,
        ],
        answer: r`$f'(x)=\dfrac{2}{x^2+1}-\dfrac{\ln(x^2+1)}{x^2}$`,
      },
      {
        statement: r`Derive $y=\cos^3(2x)$.`,
        hint: r`Três camadas: cubo, cosseno e $2x$.`,
        steps: [
          r`Cubo: $3\cos^2(2x)$. Cosseno: $-\sen(2x)$. Dentro: $2$.`,
          r`Multiplique tudo.`,
        ],
        answer: r`$y'=-6\cos^2(2x)\sen(2x)$`,
      },
      {
        statement: r`Classifique os pontos críticos de $f(x)=x^4-4x^3$ e ache as inflexões.`,
        hint: r`Nem todo ponto crítico é máximo ou mínimo.`,
        steps: [
          r`$f'(x)=4x^3-12x^2=4x^2(x-3)$. Críticos: $0$ e $3$.`,
          r`Como $4x^2\ge 0$, o sinal de $f'$ é o de $x-3$: negativo antes de $3$ (dos dois lados do $0$) e positivo depois.`,
          r`Logo $x=0$ não é extremo, e $x=3$ é mínimo, com $f(3)=81-108=-27$.`,
          r`$f''(x)=12x^2-24x=12x(x-2)$ troca de sinal em $0$ e em $2$, e $f(2)=16-32=-16$.`,
        ],
        answer: r`Mínimo em $(3,-27)$; $x=0$ não é extremo; inflexões em $(0,0)$ e $(2,-16)$`,
      },
      {
        statement: r`Derive $f(x)=\dfrac{x}{\sqrt{x^2+1}}$ e simplifique.`,
        hint: r`Quociente, com a cadeia na raiz; depois junte tudo sobre $(x^2+1)^{3/2}$.`,
        steps: [
          r`$\left(\sqrt{x^2+1}\right)'=\dfrac{x}{\sqrt{x^2+1}}$.`,
          r`$f'(x)=\dfrac{\sqrt{x^2+1}-x\cdot\frac{x}{\sqrt{x^2+1}}}{x^2+1}$.`,
          r`Multiplique em cima e embaixo por $\sqrt{x^2+1}$: o numerador vira $x^2+1-x^2=1$.`,
        ],
        answer: r`$f'(x)=\dfrac{1}{(x^2+1)^{3/2}}$`,
      },
    ],
    [
      {
        statement: r`Derive $y=(1+x^2)^{x}$.`,
        hint: r`A variável está na base e no expoente: aplique o logaritmo dos dois lados.`,
        steps: [
          r`$\ln y=x\ln(1+x^2)$.`,
          r`Derive os dois lados: $\dfrac{y'}{y}=\ln(1+x^2)+x\cdot\dfrac{2x}{1+x^2}$.`,
          r`Multiplique por $y$.`,
        ],
        answer: r`$y'=(1+x^2)^{x}\left[\ln(1+x^2)+\dfrac{2x^2}{1+x^2}\right]$`,
      },
      {
        statement: r`Um tanque tem forma de cone com a ponta para baixo, $6$ m de altura e $2$ m de raio no topo. Entra água a $3\text{ m}^3/\text{min}$. Com que velocidade o nível sobe quando a água tem $3$ m de altura?`,
        hint: r`Por semelhança de triângulos, escreva o raio em função da altura da água.`,
        steps: [
          r`Semelhança: $\dfrac rh=\dfrac26$, logo $r=\dfrac h3$.`,
          r`Volume: $V=\dfrac{\pi}{3}r^2h=\dfrac{\pi h^3}{27}$.`,
          r`Derive no tempo: $\dfrac{dV}{dt}=\dfrac{\pi h^2}{9}\cdot\dfrac{dh}{dt}$.`,
          r`Com $\dfrac{dV}{dt}=3$ e $h=3$: $3=\pi\cdot\dfrac{dh}{dt}$.`,
        ],
        answer: r`$\dfrac{dh}{dt}=\dfrac3\pi\approx 0{,}95$ m/min`,
      },
      {
        statement: r`Um retângulo tem a base no eixo $x$ e os vértices de cima na parábola $y=12-x^2$. Qual é a maior área possível?`,
        hint: r`É a função do exercício da aula de Funções: $A(x)=2x(12-x^2)$.`,
        steps: [
          r`$A(x)=24x-2x^3$, com $0<x<2\sqrt3$.`,
          r`$A'(x)=24-6x^2=0$ dá $x=2$ (o $-2$ está fora).`,
          r`$A''(x)=-12x<0$: é máximo. E $A(2)=48-16=32$.`,
        ],
        answer: r`$32$ unidades de área, com base $4$ e altura $8$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}(\cos x)^{1/x^2}$.`,
        hint: r`É da forma $1^\infty$. Calcule primeiro o limite do logaritmo.`,
        steps: [
          r`Seja $y=(\cos x)^{1/x^2}$. Então $\ln y=\dfrac{\ln(\cos x)}{x^2}$, que é $\frac00$.`,
          r`L'Hôpital: $\dfrac{-\tg x}{2x}=-\dfrac12\cdot\dfrac{\tg x}{x}\to-\dfrac12$.`,
          r`Se $\ln y\to-\frac12$, então $y\to e^{-1/2}$.`,
        ],
        answer: r`$e^{-1/2}=\dfrac{1}{\sqrt e}$`,
      },
      {
        statement: r`Qual é a menor distância do ponto $(0,3)$ à parábola $y=x^2$?`,
        hint: r`Minimize o quadrado da distância, usando $u=x^2$.`,
        steps: [
          r`Um ponto da parábola é $(x,x^2)$. O quadrado da distância é $D=x^2+(x^2-3)^2$.`,
          r`Com $u=x^2\ge 0$: $D(u)=u+(u-3)^2$ e $D'(u)=1+2(u-3)$.`,
          r`$D'(u)=0$ dá $u=\frac52$. Como $D''=2>0$, é mínimo.`,
          r`$D=\frac52+\frac14=\frac{11}{4}$. (Na ponta $u=0$, $D=9$, que é maior.)`,
        ],
        answer: r`$\dfrac{\sqrt{11}}{2}$`,
      },
      {
        statement: r`Prove que $e^x\ge 1+x$ para todo $x$ e use isso para decidir qual é maior: $e^{\pi}$ ou $\pi^{e}$.`,
        hint: r`Na segunda parte, aplique a desigualdade em $x=\frac{\pi}{e}-1$.`,
        steps: [
          r`Seja $f(x)=e^x-1-x$. Então $f'(x)=e^x-1$ é negativa para $x<0$ e positiva para $x>0$.`,
          r`Logo $f$ tem mínimo em $x=0$, com $f(0)=0$. Portanto $f(x)\ge 0$, com igualdade só em $0$.`,
          r`Tome $x=\frac{\pi}{e}-1$, que não é zero: $e^{\pi/e-1}>\frac{\pi}{e}$.`,
          r`Multiplique por $e$: $e^{\pi/e}>\pi$. Eleve os dois lados a $e$: $e^{\pi}>\pi^{e}$.`,
        ],
        answer: r`$e^{\pi}$ é maior`,
      },
    ],
  ],
  moreTopics: ["derivadas", "aplicacoes-da-derivada"],
};
