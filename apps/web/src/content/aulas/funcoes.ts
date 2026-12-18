import type { Lesson } from "./types";

const r = String.raw;

export const funcoes: Lesson = {
  slug: "funcoes",
  title: "Funções",
  summary: "A linguagem de todo o curso: domínio, gráficos, composição e inversa.",
  goals: [
    "Encontrar o domínio de uma função",
    "Reconhecer e deslocar os gráficos mais comuns",
    "Compor funções e calcular inversas",
    "Resolver equações com exponencial, logaritmo e seno",
  ],
  sections: [
    {
      id: "o-que-e",
      title: "O que é uma função",
      blocks: [
        {
          type: "text",
          text: r`Todo o Cálculo — limites, derivadas e integrais — existe para estudar como uma grandeza varia quando outra muda. A ferramenta matemática que descreve essa relação é a **função**: uma regra que recebe um número de entrada $x$ e devolve **um único** número de saída, chamado $f(x)$.`,
        },
        {
          type: "intuition",
          title: "Pense numa máquina de refrigerante",
          text: r`Imagine que cada número $x$ é um botão na máquina e $f(x)$ é a lata que cai. Botões diferentes podem até dar o mesmo sabor (por exemplo, em $f(x)=x^2$, tanto $x=2$ quanto $x=-2$ devolvem $4$), mas o **mesmo botão** $x$ nunca pode sortear duas saídas diferentes ao mesmo tempo.`,
        },
        {
          type: "text",
          text: r`Chamamos de **domínio** o conjunto de todas as entradas $x$ permitidas pela regra, e de **imagem** o conjunto das saídas $f(x)$ que realmente aparecem. No gráfico, a regra da "saída única" vira o **teste da reta vertical**: se qualquer reta vertical cortar a curva em dois ou mais pontos, aquele desenho **não** é o gráfico de uma função $y=f(x)$.`,
        },
        {
          type: "recipe",
          title: "Como encontrar o domínio na prática",
          steps: [
            r`**Olhe para os denominadores:** nunca se pode dividir por zero, então exija $\text{denominador}\ne 0$.`,
            r`**Olhe para as raízes de índice par** ($\sqrt{\phantom{x}}, \sqrt[4]{\phantom{x}}$): nos números reais, o que está dentro não pode ser negativo, logo $\text{radicando}\ge 0$. *(Raízes ímpares, como $\sqrt[3]{x}$, aceitam qualquer real!)*`,
            r`**Olhe para os logaritmos** ($\ln, \log$): o que está dentro precisa ser estritamente positivo, ou seja, $\text{logaritmando}>0$.`,
            r`**Faça a interseção:** se houver mais de uma restrição ao mesmo tempo, o domínio é formado pelos valores de $x$ que respeitam **todas** as condições juntas.`,
          ],
        },
        {
          type: "compare",
          title: "Precisa restringir vs. Vale para todo real",
          left: {
            label: "Aceita qualquer real (sem trava)",
            tone: "good",
            items: [
              r`Polinômios ($x^3-4x+1$), módulo ($|x|$) e raízes ímpares ($\sqrt[3]{x}$).`,
              r`Exponenciais ($e^x, 2^x$) e funções $\sen x$, $\cos x$.`,
            ],
          },
          right: {
            label: "Exige checar domínio",
            tone: "bad",
            items: [
              r`Frações: $\dfrac{1}{x-2}$ exige $x\ne 2$.`,
              r`Raízes pares: $\sqrt{x-1}$ exige $x\ge 1$.`,
              r`Logaritmos: $\ln(x+3)$ exige $x>-3$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Domínio com raiz e denominador juntos",
          open: true,
          statement: r`Qual é o domínio de $f(x)=\dfrac{\sqrt{x-2}}{x^2-9}$?`,
          understand: r`A função combina duas travas ao mesmo tempo: uma raiz quadrada no numerador e um polinômio no denominador. Vamos resolver cada restrição separadamente e depois juntar as duas na reta real.`,
          steps: [
            r`**Condição da raiz quadrada:** o que está dentro precisa ser maior ou igual a zero: $$x-2\ge 0 \implies x\ge 2.$$`,
            r`**Condição do denominador:** não podemos zerar o denominador: $$x^2-9\ne 0 \implies (x-3)(x+3)\ne 0 \implies x\ne 3 \;\text{ e }\; x\ne -3.$$`,
            r`**Faça a interseção das condições:** como já exigimos $x\ge 2$, o número $-3$ já está fora naturalmente. Dentro do intervalo $[2,+\infty)$, o único valor proibido é $x=3$, que precisa ser retirado.`,
          ],
          answer: r`$[2,3)\cup(3,+\infty)$`,
          pitfalls: [
            r`Confundir com $g(x)=\dfrac{1}{\sqrt{x-2}}$: quando a raiz está **no denominador**, o radicando não pode ser zero, então a exigência fica mais forte ($x-2>0$, sem o igual).`,
          ],
          takeaway: r`Liste todas as travas uma a uma antes de juntar; um rascunho da reta real evita errar colchetes e parênteses.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o domínio de $g(x)=\dfrac{1}{\sqrt{4-x}}$?`,
          options: [
            {
              label: r`$x \le 4$`,
              feedback: r`Quase: $x=4$ satisfaz a raiz ($\sqrt{0}=0$), mas zera o denominador! Como não dá para dividir por zero, o $4$ precisa ficar fora.`,
            },
            {
              label: r`$x < 4$`,
              correct: true,
              feedback: r`Exato! Pela raiz exigimos $4-x\ge 0$ e pelo denominador exigimos $4-x\ne 0$. Juntando as duas coisas, $4-x>0 \iff x<4$.`,
            },
            {
              label: r`$x > 4$`,
              feedback: r`Cuidado: se você testar $x=5$, aparece $\sqrt{4-5}=\sqrt{-1}$, que não existe nos números reais.`,
            },
          ],
        },
      ],
    },
    {
      id: "transformacoes",
      title: "Gráficos e transformações",
      blocks: [
        {
          type: "text",
          text: r`Você não precisa montar tabela de pontos toda vez que quiser enxergar um gráfico. No Cálculo, o caminho mais rápido é conhecer alguns formatos básicos — como $x^2$, $x^3$, $|x|$, $\sqrt{x}$ e $\dfrac{1}{x}$ — e saber deslocá-los ou espelhá-los.`,
        },
        {
          type: "formula",
          title: "Mapa das transformações (para c > 0)",
          text: r`$$\begin{array}{c|c}\text{Operação}&\text{Efeito no gráfico de }y=f(x)\\\hline f(x)+c&\text{Sobe }c\text{ unidades}\\ f(x)-c&\text{Desce }c\text{ unidades}\\ f(x-c)&\text{Vai }c\text{ unidades para a }\mathbf{direita}\\ f(x+c)&\text{Vai }c\text{ unidades para a }\mathbf{esquerda}\\ -f(x)&\text{Espelha no eixo }x\text{ (vira de cabeça para baixo)}\\ f(-x)&\text{Espelha no eixo }y\text{ (troca esquerda e direita)}\end{array}$$`,
        },
        {
          type: "intuition",
          title: "Por que fora é direto e dentro parece ao contrário?",
          text: r`Quando você soma $+c$ **fora** da função ($f(x)+c$), está somando diretamente na altura $y$, então o gráfico sobe. Quando mexe **dentro** do parêntese ($f(x-2)$), está mudando o que entra na conta: para a máquina receber $0$ e produzir o vértice, agora você precisa plugar $x=2$. É por isso que o vértice anda $2$ unidades para a **direita**.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola x ao quadrado com vértice na origem e a mesma parábola deslocada, com vértice no ponto (2, -1).",
            caption: "A parábola deslocada: 2 para a direita e 1 para baixo.",
            x: [-3, 5],
            y: [-2, 6],
            curves: [
              { f: (x) => x * x, label: "y = x²", color: 1, dashed: true },
              { f: (x) => (x - 2) ** 2 - 1, label: "y = (x − 2)² − 1", color: 2 },
            ],
            points: [{ x: 2, y: -1, label: "(2, −1)" }],
          },
        },
        {
          type: "compare",
          title: "Mexer fora vs. Mexer dentro",
          left: {
            label: "Fora de f(x) → altera o eixo y",
            tone: "neutral",
            items: [
              r`O efeito segue o sinal: $+c$ sobe, $-c$ desce.`,
              r`Sinal de menos na frente ($-f(x)$) inverte a altura $y\mapsto -y$.`,
            ],
          },
          right: {
            label: "Dentro de f(⋯) → altera o eixo x",
            tone: "neutral",
            items: [
              r`O deslocamento tem sinal trocado: $x-c$ vai para a direita, $x+c$ vai para a esquerda.`,
              r`Sinal de menos dentro ($f(-x)$) inverte o lado $x\mapsto -x$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Na dúvida se foi para a esquerda ou para a direita, **teste o ponto-chave**: em $y=(x-2)^2-1$, basta perguntar *"qual $x$ zera o parêntese?"*. Dá $x=2$, então o vértice foi para $(2,-1)$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Descrevendo o gráfico passo a passo",
          open: true,
          statement: r`Descreva o gráfico de $y=3-|x+1|$ e ache onde ele corta o eixo $x$.`,
          understand: r`Partimos da função-mãe $y=|x|$ (um V com ponta na origem) e aplicamos as transformações de dentro para fora: deslocamento horizontal, reflexão vertical e, por último, deslocamento vertical.`,
          steps: [
            r`**Desloque na horizontal:** em $|x+1|$, o $+1$ dentro do módulo leva a ponta $1$ unidade para a esquerda, para $(-1,0)$.`,
            r`**Espelhe e suba:** o sinal de menos em $-|x+1|$ vira o V de cabeça para baixo; depois, somar $3$ em $3-|x+1|$ sobe o gráfico inteiro $3$ unidades. A ponta termina em $(-1,3)$.`,
            r`**Ache os cortes com o eixo $x$:** o gráfico corta o eixo $x$ quando $y=0$, ou seja, $$3-|x+1|=0 \iff |x+1|=3.$$`,
            r`**Resolva a equação modular:** se o módulo vale $3$, o que está dentro pode ser $3$ ou $-3$: $$x+1=3 \implies x=2 \qquad\text{ou}\qquad x+1=-3 \implies x=-4.$$`,
          ],
          answer: r`V invertido com ponta em $(-1,3)$; corta o eixo $x$ em $x=2$ e $x=-4$`,
          takeaway: r`Leia sempre de dentro para fora: primeiro o que está colado no $x$, depois o sinal e a soma de fora.`,
        },
      ],
    },
    {
      id: "composicao",
      title: "Composição",
      blocks: [
        {
          type: "text",
          text: r`Compor funções significa ligar duas regras em sequência, usando a saída da primeira como entrada da segunda. Escrevemos $(f\circ g)(x)=f(g(x))$.`,
        },
        {
          type: "intuition",
          title: "Linha de montagem",
          text: r`Imagine duas máquinas em série: o número $x$ entra primeiro na máquina de dentro ($g$), que entrega $g(x)$; esse resultado passa direto para a máquina de fora ($f$), que produz $f(g(x))$. Se você inverter a ordem das máquinas, o resultado quase sempre muda.`,
        },
        {
          type: "formula",
          title: "Domínio da função composta f(g(x))",
          text: r`$$\text{Dom}(f\circ g)=\{x\in\text{Dom}(g)\mid g(x)\in\text{Dom}(f)\}$$ Para que $f(g(x))$ exista, $x$ precisa passar por **duas peneiras**: primeiro estar no domínio de $g$, e depois $g(x)$ precisa estar no domínio de $f$.`,
        },
        {
          type: "warning",
          text: r`**Nunca calcule o domínio só depois de simplificar!** Ao cancelar raízes ou frações, você pode esconder uma restrição que já barrava a entrada logo na primeira função $g$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Montando compostas nos dois sentidos",
          open: true,
          statement: r`Com $f(x)=\sqrt{x}$ e $g(x)=1-x^2$, calcule $f(g(x))$ e $g(f(x))$, com os domínios.`,
          understand: r`Vamos calcular as duas ordens de composição e conferir o domínio de cada uma respeitando tanto a função de dentro quanto a função de fora.`,
          steps: [
            r`**Calcule $f(g(x))$:** colocamos $g(x)=1-x^2$ no lugar de $x$ em $f(x)=\sqrt{x}$, ficando $f(g(x))=\sqrt{1-x^2}$.`,
            r`**Domínio de $f(g(x))$:** a função de dentro $g$ é um polinômio (aceita qualquer $x\in\mathbb R$), mas a de fora $f$ exige radicando não negativo: $$1-x^2\ge 0 \iff x^2\le 1 \iff -1\le x\le 1.$$`,
            r`**Calcule $g(f(x))$:** agora $f(x)=\sqrt{x}$ entra no lugar de $x$ em $g(x)=1-x^2$: $$g(f(x))=1-(\sqrt{x})^2=1-x.$$`,
            r`**Domínio de $g(f(x))$:** cuidado! A fórmula final $1-x$ parece aceitar qualquer real, mas o número $x$ entra **primeiro** em $f(x)=\sqrt{x}$, que só aceita $x\ge 0$. Logo, o domínio é $[0,+\infty)$.`,
          ],
          answer: r`$f(g(x))=\sqrt{1-x^2}$ em $[-1,1]$; $g(f(x))=1-x$ em $[0,+\infty)$`,
          pitfalls: [
            r`Achar que o domínio de $g(f(x))=1-x$ é $\mathbb R$ só porque a raiz sumiu ao elevar ao quadrado.`,
          ],
          takeaway: r`A ordem importa: $f(g(x))$ e $g(f(x))$ têm expressões diferentes e domínios diferentes.`,
        },
        {
          type: "text",
          text: r`Mais adiante no curso, ao aplicar a **Regra da Cadeia** nas derivadas, você vai precisar fazer o caminho inverso: olhar para uma função pronta e **desmontá-la** em camada de fora e camada de dentro. Por exemplo, $\sen(x^3)$ é a função de fora $f(u)=\sen u$ aplicada na função de dentro $g(x)=x^3$.`,
        },
        {
          type: "checkpoint",
          question: r`Se $f(x)=x^2$ e $g(x)=\sqrt{x-3}$, qual é o domínio de $f(g(x))=(\sqrt{x-3})^2=x-3$?`,
          options: [
            {
              label: r`Todos os reais ($\mathbb R$), porque $(\sqrt{x-3})^2=x-3$`,
              feedback: r`Armadilha! Se você tentar $x=0$, o primeiro passo já trava em $g(0)=\sqrt{-3}$, que não existe nos reais. Só podemos simplificar dentro do domínio original de $g$.`,
            },
            {
              label: r`$[3,+\infty)$`,
              correct: true,
              feedback: r`Perfeito! O $x$ precisa primeiro sobreviver à máquina $g(x)=\sqrt{x-3}$, que exige $x-3\ge 0$, ou seja, $x\ge 3$.`,
            },
            {
              label: r`$(3,+\infty)$`,
              feedback: r`O número $3$ entra normalmente: $g(3)=\sqrt{0}=0$ e $f(0)=0^2=0$. Não há divisão por zero para excluir o $3$.`,
            },
          ],
        },
      ],
    },
    {
      id: "inversa-e-logaritmo",
      title: "Inversa, exponencial e logaritmo",
      blocks: [
        {
          type: "text",
          text: r`A **função inversa** $f^{-1}$ faz exatamente o caminho contrário de $f$: se $f$ transforma $a$ em $b$, então $f^{-1}$ pega $b$ e devolve $a$. Em equações, ela serve para "desfazer" uma operação aplicada em $x$.`,
        },
        {
          type: "intuition",
          title: "Quando uma função tem volta?",
          text: r`Só dá para voltar com segurança se cada saída vier de **uma única** entrada (isso se chama função **injetora**). Em $f(x)=x^2$, por exemplo, tanto $2$ quanto $-2$ dão $4$; olhando só para o $4$, você não sabe de qual entrada ele veio. No gráfico, basta passar o **teste da reta horizontal**: se nenhuma reta horizontal cortar a curva duas vezes, a função é injetora e tem inversa.`,
        },
        {
          type: "recipe",
          title: "Como achar a inversa f⁻¹(x)",
          steps: [
            r`Escreva $y=f(x)$ (anotando eventuais restrições de $y$).`,
            r`Use álgebra para **isolar $x$** em termos de $y$.`,
            r`Troque as letras $x$ e $y$ de lugar para escrever $y=f^{-1}(x)$. A imagem de $f$ vira o domínio de $f^{-1}$.`,
          ],
        },
        {
          type: "text",
          text: r`O par de inversas mais importante do Cálculo é formado por $e^x$ e pelo **logaritmo natural** $\ln x$. A expressão $\ln x$ responde à pergunta: *"a que expoente devo elevar o número $e$ para dar $x$?"*. Como a inversa apenas troca as coordenadas $(x,y)\leftrightarrow(y,x)$, os gráficos de $e^x$ e $\ln x$ são espelhados na reta $y=x$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráficos de e elevado a x e de logaritmo natural de x, simétricos em relação à reta y igual a x.",
            caption: "Uma função e sua inversa são simétricas na reta y = x.",
            x: [-3, 4],
            y: [-3, 4],
            curves: [
              { f: (x) => Math.exp(x), label: "y = eˣ", color: 1 },
              { f: (x) => (x > 0 ? Math.log(x) : NaN), label: "y = ln x", color: 2 },
              { f: (x) => x, label: "y = x", color: 3, dashed: true },
            ],
          },
        },
        {
          type: "formula",
          title: "Propriedades essenciais do logaritmo (com a, b > 0)",
          text: r`$$\ln(ab)=\ln a+\ln b\qquad \ln\!\left(\frac{a}{b}\right)=\ln a-\ln b\qquad \ln(a^{p})=p\ln a$$ $$e^{\ln a}=a\qquad \ln(e^{x})=x$$ As duas últimas mostram o cancelamento mútuo: aplicar $\ln$ desfaz $e^{(\cdot)}$, e aplicar $e^{(\cdot)}$ desfaz $\ln$.`,
        },
        {
          type: "compare",
          title: "Regras verdadeiras vs. Erros clássicos com ln",
          left: {
            label: "Pode usar sempre (a, b > 0)",
            tone: "good",
            items: [
              r`Produto vira soma: $\ln(ab)=\ln a+\ln b$.`,
              r`Quociente vira subtração: $\ln(a/b)=\ln a-\ln b$.`,
              r`Expoente cai multiplicando: $\ln(a^p)=p\ln a$.`,
            ],
          },
          right: {
            label: "Proibido (não existe)",
            tone: "bad",
            items: [
              r`**NÃO** distribui na soma: $\ln(a+b)\ne\ln a+\ln b$.`,
              r`Divisão de logs não é log da diferença: $\dfrac{\ln a}{\ln b}\ne\ln(a-b)$.`,
              r`Não existe $\ln(0)$ nem $\ln$ de número negativo nos reais.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Não confunda a notação! Em funções, $f^{-1}(x)$ indica a **função inversa**, e **não** a potência $\dfrac{1}{f(x)}$. Por exemplo, a inversa de $e^x$ é $\ln x$, e não $e^{-x}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Calculando a inversa passo a passo",
          open: true,
          statement: r`Ache a inversa de $f(x)=e^{2x}+1$.`,
          understand: r`Queremos desfazer as operações na ordem contrária à da expressão: primeiro tirar o $+1$, depois desfazer a exponencial usando $\ln$, e por último dividir por $2$.`,
          steps: [
            r`**Escreva $y=f(x)$ e isole a exponencial:** subtraia $1$ dos dois lados em $y=e^{2x}+1$: $$e^{2x}=y-1.$$ Como uma exponencial é sempre positiva ($e^{2x}>0$), essa igualdade só é possível para $y-1>0$, isto é, $y>1$.`,
            r`**Aplique o logaritmo natural dos dois lados:** usando $\ln(e^u)=u$: $$\ln(e^{2x})=\ln(y-1) \implies 2x=\ln(y-1).$$`,
            r`**Isole $x$ e troque as letras:** dividindo por $2$, temos $x=\dfrac{1}{2}\ln(y-1)$. Trocando $x$ e $y$ de lugar, chegamos à fórmula de $f^{-1}(x)$.`,
          ],
          answer: r`$f^{-1}(x)=\frac12\ln(x-1)$, com $x>1$`,
          takeaway: r`A restrição encontrada ao isolar a exponencial ($y>1$) dá exatamente o domínio da função inversa ($x>1$).`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o valor de $\ln(e^5)-e^{\ln 2}$?`,
          options: [
            {
              label: r`$3$`,
              correct: true,
              feedback: r`Isso mesmo! Como $\ln$ e a exponencial de base $e$ são inversas, elas se cancelam: $\ln(e^5)=5$ e $e^{\ln 2}=2$, dando $5-2=3$.`,
            },
            {
              label: r`$e^3$`,
              feedback: r`Cuidado: em $\ln(e^5)=5$ e $e^{\ln 2}=2$, os cancelamentos eliminam tanto o $\ln$ quanto a base $e$, sobrando apenas números inteiros.`,
            },
            {
              label: r`$5-\ln 2$`,
              feedback: r`Quase! Você cancelou $\ln(e^5)=5$, mas esqueceu de cancelar também em $e^{\ln 2}$, que vale $2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "trigonometria",
      title: "O mínimo de trigonometria",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo, as funções trigonométricas medem fenômenos periódicos (ondas, rotações, oscilações), mas há uma regra inegociável: os ângulos são sempre medidos em **radianos**, nunca em graus. Uma volta completa ($360^\circ$) vale $2\pi$ radianos, e meia volta ($180^\circ$) vale $\pi$ radianos.`,
        },
        {
          type: "intuition",
          title: "Tudo mora no círculo de raio 1",
          text: r`Desenhe uma circunferência de raio $1$ centrada na origem. Partindo do ponto $(1,0)$ e percorrendo um ângulo $x$ no sentido anti-horário, você para no ponto $(\cos x, \sen x)$: o **cosseno** é a coordenada horizontal e o **seno** é a altura. Só com essa imagem você descobre sinais, máximos ($1$), mínimos ($-1$) e ângulos simétricos.`,
        },
        {
          type: "formula",
          title: "Ângulos notáveis e identidades que resolvem quase tudo",
          text: r`$$\begin{array}{c|ccccc}x & 0 & \frac{\pi}{6} & \frac{\pi}{4} & \frac{\pi}{3} & \frac{\pi}{2}\\\hline \sen x & 0 & \frac12 & \frac{\sqrt2}{2} & \frac{\sqrt3}{2} & 1\\[4pt] \cos x & 1 & \frac{\sqrt3}{2} & \frac{\sqrt2}{2} & \frac12 & 0\end{array}$$ $$\sen^2x+\cos^2x=1 \qquad \sen 2x=2\sen x\cos x \qquad \cos 2x=1-2\sen^2x$$ $$\sen(-x)=-\sen x\ \text{(ímpar)} \qquad \cos(-x)=\cos x\ \text{(par)}$$`,
        },
        {
          type: "recipe",
          title: "Como resolver equações com seno e cosseno no intervalo [0, 2π]",
          steps: [
            r`Isole $\sen x$ ou $\cos x$ de um lado da equação.`,
            r`Use a tabela para achar o ângulo de referência $\theta$ no 1º quadrante.`,
            r`Use a simetria do círculo para achar o **segundo ângulo** com o mesmo valor: para o seno (mesma altura), é $\pi-\theta$; para o cosseno (mesmo lado horizontal), é $2\pi-\theta$. Ajuste os sinais se o número for negativo.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Resolvendo uma equação trigonométrica",
          open: true,
          statement: r`Resolva $2\sen x-1=0$ em $[0,2\pi]$.`,
          understand: r`Queremos descobrir todos os ângulos de uma volta completa cuja altura no círculo trigonométrico é igual a $\frac12$. Como uma reta horizontal corta o círculo em dois pontos, devemos esperar duas soluções.`,
          steps: [
            r`**Isole o seno:** somando $1$ e dividindo por $2$, obtemos $$\sen x=\frac{1}{2}.$$`,
            r`**Ache a solução do 1º quadrante:** pela tabela, o ângulo agudo que tem seno $\frac12$ é $x_1=\dfrac{\pi}{6}$.`,
            r`**Ache a solução simétrica no 2º quadrante:** à esquerda do eixo vertical, na mesma altura $+\frac12$, existe outro ponto a $\frac{\pi}{6}$ de distância antes de $\pi$: $$x_2=\pi-\frac{\pi}{6}=\frac{5\pi}{6}.$$`,
            r`**Confira o 3º e o 4º quadrantes:** abaixo do eixo horizontal o seno é negativo, portanto não há outras soluções em $[0,2\pi]$.`,
          ],
          answer: r`$x=\dfrac{\pi}{6}$ ou $x=\dfrac{5\pi}{6}$`,
          pitfalls: [
            r`Parar na primeira resposta ($x=\frac{\pi}{6}$) e esquecer que $\sen(\pi-\theta)=\sen\theta$ gera uma segunda solução no 2º quadrante.`,
          ],
          takeaway: r`Em $[0,2\pi]$, equações do tipo $\sen x=k$ ou $\cos x=k$ (com $0<|k|<1$) sempre têm duas soluções.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o valor de $\cos\!\left(-\dfrac{\pi}{3}\right)$?`,
          options: [
            {
              label: r`$-\dfrac{1}{2}$`,
              feedback: r`Cuidado com a paridade! O ângulo $-\frac{\pi}{3}$ gira no sentido horário para o 4º quadrante (à direita do eixo $y$), onde a coordenada horizontal $\cos$ continua positiva. Quem troca de sinal é o seno.`,
            },
            {
              label: r`$\dfrac{1}{2}$`,
              correct: true,
              feedback: r`Correto! Como o cosseno é uma função par ($\cos(-x)=\cos x$), temos $\cos\!\left(-\frac{\pi}{3}\right)=\cos\!\left(\frac{\pi}{3}\right)=\frac{1}{2}$.`,
            },
            {
              label: r`$\dfrac{\sqrt{3}}{2}$`,
              feedback: r`$\frac{\sqrt3}{2}$ é o valor de $\sen\!\left(\frac{\pi}{3}\right)$ (ou de $\cos\!\left(\frac{\pi}{6}\right)$). Na tabela, $\cos\!\left(\frac{\pi}{3}\right)=\frac{1}{2}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Seja $f(x)=x^2-3x+2$. Calcule $f(-1)$, simplifique $f(a+1)$ e ache os zeros de $f$.`,
        hint: r`Troque cada $x$ por $(a+1)$, com parênteses.`,
        steps: [
          r`$f(-1)=1+3+2=6$.`,
          r`$f(a+1)=(a+1)^2-3(a+1)+2=a^2+2a+1-3a-3+2=a^2-a$.`,
          r`Zeros: $x^2-3x+2=(x-1)(x-2)=0$.`,
        ],
        answer: r`$f(-1)=6$; $f(a+1)=a^2-a$; zeros em $x=1$ e $x=2$`,
      },
      {
        statement: r`Determine o domínio de $f(x)=\sqrt{5-2x}+\dfrac1x$.`,
        hint: r`Há uma condição da raiz e outra do denominador.`,
        steps: [
          r`Raiz: $5-2x\ge 0$ dá $x\le\frac52$.`,
          r`Denominador: $x\ne 0$.`,
        ],
        answer: r`$(-\infty,0)\cup\left(0,\frac52\right]$`,
      },
      {
        statement: r`O gráfico de $y=x^2$ é movido $3$ unidades para a direita e $2$ para cima. Escreva a nova função e diga onde ela corta o eixo $y$.`,
        hint: r`Direita é subtração dentro do quadrado.`,
        steps: [
          r`Direita $3$: $(x-3)^2$. Para cima $2$: $(x-3)^2+2$.`,
          r`O corte com o eixo $y$ é em $x=0$: $(-3)^2+2=11$.`,
        ],
        answer: r`$y=(x-3)^2+2$; corta o eixo $y$ em $(0,11)$`,
      },
    ],
    [
      {
        statement: r`Com $f(x)=\dfrac{x}{x+1}$ e $g(x)=\dfrac1x$, calcule $f(g(x))$ e seu domínio.`,
        hint: r`Multiplique em cima e embaixo por $x$, mas ache o domínio antes.`,
        steps: [
          r`$g$ exige $x\ne 0$. E $g(x)$ não pode ser $-1$ (domínio de $f$): $\frac1x\ne -1$, isto é, $x\ne -1$.`,
          r`$f(g(x))=\dfrac{\frac1x}{\frac1x+1}$. Multiplicando em cima e embaixo por $x$: $\dfrac{1}{1+x}$.`,
        ],
        answer: r`$f(g(x))=\dfrac{1}{1+x}$, com $x\ne 0$ e $x\ne -1$`,
      },
      {
        statement: r`Encontre a inversa de $f(x)=\dfrac{2x+1}{x-3}$.`,
        hint: r`Junte de um lado tudo o que tem $x$ e coloque em evidência.`,
        steps: [
          r`De $y(x-3)=2x+1$ vem $xy-2x=3y+1$.`,
          r`Coloque $x$ em evidência: $x(y-2)=3y+1$, logo $x=\dfrac{3y+1}{y-2}$.`,
        ],
        answer: r`$f^{-1}(x)=\dfrac{3x+1}{x-2}$, com $x\ne 2$`,
      },
      {
        statement: r`Resolva $\ln(x+1)+\ln(x-1)=\ln 8$.`,
        hint: r`Junte os logaritmos e confira se a resposta cabe no domínio.`,
        steps: [
          r`Domínio: $x+1>0$ e $x-1>0$, portanto $x>1$.`,
          r`Soma vira produto: $\ln(x^2-1)=\ln 8$, então $x^2=9$.`,
          r`$x=3$ serve. $x=-3$ está fora do domínio.`,
        ],
        answer: r`$x=3$`,
      },
      {
        statement: r`Resolva $e^{2x}-5e^{x}+6=0$.`,
        hint: r`Com $u=e^x$, vira uma equação do 2º grau.`,
        steps: [
          r`$u^2-5u+6=0$ dá $u=2$ ou $u=3$.`,
          r`$e^x=2$ e $e^x=3$: aplique o logaritmo natural.`,
        ],
        answer: r`$x=\ln 2$ ou $x=\ln 3$`,
      },
    ],
    [
      {
        statement: r`Seja $f(x)=\ln\dfrac{2+x}{2-x}$. Dê o domínio, mostre que $f$ é ímpar e calcule $f^{-1}$.`,
        hint: r`O logaritmo de uma fração invertida troca de sinal.`,
        steps: [
          r`É preciso $\frac{2+x}{2-x}>0$. Numerador e denominador têm o mesmo sinal apenas em $-2<x<2$.`,
          r`$f(-x)=\ln\dfrac{2-x}{2+x}=-\ln\dfrac{2+x}{2-x}=-f(x)$: a função é ímpar.`,
          r`Inversa: $e^{y}=\dfrac{2+x}{2-x}$ dá $2e^{y}-xe^{y}=2+x$, isto é, $x(1+e^{y})=2(e^{y}-1)$.`,
        ],
        answer: r`Domínio $(-2,2)$; $f$ é ímpar; $f^{-1}(x)=\dfrac{2(e^{x}-1)}{e^{x}+1}$`,
      },
      {
        statement: r`Determine o domínio de $f(x)=\sqrt{|2x-1|-x-4}$.`,
        hint: r`Separe em dois casos, conforme o sinal de $2x-1$.`,
        steps: [
          r`É preciso $|2x-1|\ge x+4$.`,
          r`Se $x\ge\frac12$: $2x-1\ge x+4$ dá $x\ge 5$. Todos esses servem.`,
          r`Se $x<\frac12$: $1-2x\ge x+4$ dá $x\le -1$. Todos esses servem.`,
        ],
        answer: r`$(-\infty,-1]\cup[5,+\infty)$`,
      },
      {
        statement: r`Um retângulo tem a base no eixo $x$ e os dois vértices de cima na parábola $y=12-x^2$. Escreva a área em função da abscissa $x>0$ do vértice direito, com o domínio, e calcule a área para $x=2$.`,
        hint: r`Por simetria, a base vai de $-x$ até $x$.`,
        steps: [
          r`A base mede $2x$ e a altura é $12-x^2$: $A(x)=2x(12-x^2)$.`,
          r`A altura precisa ser positiva: $x^2<12$. Com $x>0$, o domínio é $(0,2\sqrt3)$.`,
          r`$A(2)=4\cdot(12-4)=32$.`,
        ],
        answer: r`$A(x)=2x(12-x^2)$ em $(0,2\sqrt3)$; $A(2)=32$`,
      },
    ],
    [
      {
        statement: r`Seja $f(x)=\dfrac{ax+b}{cx-a}$, com $c\ne 0$ e $a^2+bc\ne 0$. Mostre que $f$ é a inversa dela mesma.`,
        hint: r`Calcule $f(f(x))$ e multiplique em cima e embaixo por $cx-a$.`,
        steps: [
          r`Queremos $f(f(x))=x$. Substituindo: $$f(f(x))=\frac{a\cdot\frac{ax+b}{cx-a}+b}{c\cdot\frac{ax+b}{cx-a}-a}.$$`,
          r`Multiplique em cima e embaixo por $cx-a$. Numerador: $a^2x+ab+bcx-ab=(a^2+bc)x$.`,
          r`Denominador: $acx+bc-acx+a^2=a^2+bc$, que não é zero.`,
          r`O quociente é $x$. Logo $f$ desfaz a si mesma, isto é, $f^{-1}=f$.`,
        ],
        answer: r`$f(f(x))=x$, portanto $f^{-1}=f$`,
      },
      {
        statement: r`Quantas soluções reais tem a equação $\sen x=\dfrac{x}{10}$?`,
        hint: r`Desenhe as duas curvas. A reta só pode cruzar o seno onde $|x|\le 10$.`,
        steps: [
          r`Como $|\sen x|\le 1$, é preciso $|x|\le 10$. As duas funções são ímpares, então basta contar em $x>0$ e dobrar.`,
          r`Em $(0,\pi)$: a reta começa abaixo do seno e termina acima. Há $1$ cruzamento.`,
          r`Em $(\pi,2\pi)$ o seno é negativo e a reta é positiva: nenhum.`,
          r`Em $(2\pi,3\pi)\approx(6{,}28;\,9{,}42)$: no topo, $x=\frac{5\pi}{2}\approx 7{,}85$, o seno vale $1$ e a reta vale $0{,}785$. Nas pontas a reta está acima, então há $2$ cruzamentos.`,
          r`De $3\pi$ até $10$ o seno é negativo: nenhum. São $3$ positivas, $3$ negativas e o $x=0$.`,
        ],
        answer: r`$7$ soluções`,
      },
      {
        statement: r`Ache todas as funções com $f(x)+2f\!\left(\frac1x\right)=3x$ para todo $x\ne 0$.`,
        hint: r`A equação vale também para $\frac1x$ no lugar de $x$.`,
        steps: [
          r`Trocando $x$ por $\frac1x$: $f\!\left(\frac1x\right)+2f(x)=\frac3x$.`,
          r`Temos um sistema nas incógnitas $f(x)$ e $f\!\left(\frac1x\right)$. Da segunda, $f\!\left(\frac1x\right)=\frac3x-2f(x)$.`,
          r`Na primeira: $f(x)+\frac6x-4f(x)=3x$, logo $-3f(x)=3x-\frac6x$.`,
          r`Conferindo com $f(x)=\frac2x-x$: $\frac2x-x+2\left(2x-\frac1x\right)=3x$.`,
        ],
        answer: r`Só existe uma: $f(x)=\dfrac2x-x$`,
      },
    ],
  ],
  moreTopics: ["funcoes"],
};
