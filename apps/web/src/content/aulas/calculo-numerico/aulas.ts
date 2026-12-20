import { ex, m, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const erros: Lesson = {
  slug: "erros",
  title: "Erros",
  summary: "Erro absoluto e relativo, arredondamento, truncamento, ponto flutuante e propagação.",
  goals: [
    "Calcular erro absoluto e relativo",
    "Distinguir erro de arredondamento e de truncamento",
    "Entender o sistema de ponto flutuante e seus limites",
    "Evitar cancelamento e estimar a propagação de erros",
  ],
  sections: [
    {
      id: "tipos",
      title: "Medindo o erro",
      blocks: [
        {
          type: "text",
          text: r`Na prática, quase nunca trabalhamos com números exatos: medições têm incerteza, constantes como $\pi$ têm infinitos dígitos e fórmulas complexas são trocadas por aproximações. Em Cálculo Numérico, o primeiro passo é **saber medir o tamanho de um erro** e identificar de onde ele veio.`,
        },
        {
          type: "intuition",
          title: "Erro absoluto vs. erro relativo",
          text: r`Imagine errar uma medida por $1\text{ cm}$. Se você está medindo uma borracha de $2\text{ cm}$, o erro é enorme ($50\%$!). Se está medindo a largura de um campo de futebol de $100\text{ m}$, esse mesmo $1\text{ cm}$ é irrelevante ($0{,}01\%$). O **erro absoluto** mede a diferença pura; o **erro relativo** coloca essa diferença em proporção ao tamanho do número.`,
        },
        {
          type: "formula",
          title: "Erro absoluto e erro relativo",
          text: r`Se $\bar x$ é uma aproximação para o valor exato $x$ (com $x\ne 0$):
$$E_{\text{abs}}=|x-\bar x|,\qquad E_{\text{rel}}=\frac{|x-\bar x|}{|x|}.$$
O erro relativo costuma ser expresso em porcentagem (multiplicando por $100\%$) e é ele quem mostra quantos dígitos da resposta realmente prestam.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Comparando erro absoluto e relativo",
          open: true,
          statement: r`Compare o erro ao aproximar $\pi\approx 3{,}14159$ por $3{,}14$ e ao aproximar $x=0{,}01$ por $\bar x=0{,}00841$.`,
          understand: r`As duas aproximações têm praticamente o mesmo erro absoluto, mas valores exatos de escalas muito diferentes. Calcular $E_{\text{abs}}$ e $E_{\text{rel}}$ revela por que só olhar a diferença engana.`,
          steps: [
            r`**Para $\pi \approx 3{,}14$:** o erro absoluto é $$E_{\text{abs}}=|3{,}14159-3{,}14|=0{,}00159.$$ Dividindo pelo valor real $\pi$: $$E_{\text{rel}}=\frac{0{,}00159}{3{,}14159}\approx 5{,}06\times 10^{-4}\approx 0{,}051\%.$$`,
            r`**Para $0{,}01 \approx 0{,}00841$:** o erro absoluto também é $$E_{\text{abs}}=|0{,}01-0{,}00841|=0{,}00159.$$ Mas, dividindo por $0{,}01$: $$E_{\text{rel}}=\frac{0{,}00159}{0{,}01}=0{,}159=15{,}9\%.$$`,
          ],
          answer: r`Mesmo $E_{\text{abs}}\approx 0{,}00159$, mas $E_{\text{rel}}\approx 0{,}051\%$ contra $15{,}9\%$`,
          takeaway: r`Para julgar se uma aproximação é boa, olhe sempre para o **erro relativo**, não apenas para o absoluto.`,
        },
        {
          type: "text",
          text: r`Além de medir o erro, você precisa saber **de onde ele nasce**. Em qualquer conta numérica aparecem três fontes:`,
        },
        {
          type: "list",
          items: [
            r`**Dados de entrada:** valores vindos de sensores, tabelas ou medições físicas já carregam incerteza antes mesmo de você ligar o algoritmo.`,
            r`**Truncamento:** acontece quando cortamos um processo matemático infinito no meio — por exemplo, usar só os três primeiros termos de $e^x=1+x+\frac{x^2}{2}+\dots$ ou usar um passo $h$ finito numa derivada.`,
            r`**Arredondamento:** acontece quando o computador (ou você) só consegue guardar uma quantidade finita de dígitos e precisa cortar ou arredondar o resto ($\pi \approx 3{,}1416$).`,
          ],
        },
        {
          type: "compare",
          title: "Não confunda truncamento com arredondamento",
          left: {
            label: "Erro de truncamento",
            tone: "neutral",
            items: [
              r`Vem do **método matemático** escolhido.`,
              r`Ex.: parar uma série infinita no $3^\circ$ termo.`,
              r`Diminui usando mais termos ou um passo $h$ menor.`,
            ],
          },
          right: {
            label: "Erro de arredondamento",
            tone: "neutral",
            items: [
              r`Vem da **memória finita** da máquina.`,
              r`Ex.: guardar $\frac{1}{3}$ como $0{,}333333$.`,
              r`Diminui usando mais dígitos de precisão (ex.: precisão dupla).`,
            ],
          },
        },
        {
          type: "text",
          text: r`Para contar quantos dígitos úteis sobreviveram, usamos os **algarismos significativos**: são todos os dígitos contados **a partir do primeiro dígito diferente de zero** (zeros à esquerda não contam, zeros à direita depois da vírgula contam). Por exemplo, $0{,}004560$ tem **quatro** algarismos significativos ($4, 5, 6, 0$).`,
        },
        {
          type: "checkpoint",
          question: r`Quantos algarismos significativos possui o número $0{,}02050$?`,
          options: [
            {
              label: r`$6$ algarismos`,
              feedback: r`Os zeros à esquerda ($0{,}0\dots$) servem apenas para posicionar a vírgula, não contam como algarismos significativos.`,
            },
            {
              label: r`$4$ algarismos`,
              correct: true,
              feedback: r`Correto! Começamos a contar no primeiro dígito não nulo ($2$), então contamos $2, 0, 5, 0$ — quatro algarismos significativos.`,
            },
            {
              label: r`$3$ algarismos`,
              feedback: r`Quase: o zero final depois do $5$ está à direita da vírgula e indica precisão naquela casa, então ele conta sim!`,
            },
          ],
        },
      ],
    },
    {
      id: "ponto-flutuante",
      title: "Ponto flutuante",
      blocks: [
        {
          type: "text",
          text: r`Um computador não tem memória infinita para guardar todos os números reais. Para representar números muito grandes e muito pequenos com o mesmo tamanho de memória, ele usa a notação científica normalizada chamada **ponto flutuante**.`,
        },
        {
          type: "formula",
          title: "Sistema de ponto flutuante $F(\\beta, t, L, U)$",
          text: r`Todo número representável (diferente de zero) é escrito na forma
$$x = \pm 0{,}d_1d_2\dots d_t \times \beta^e,$$
onde $\beta$ é a **base** (em computadores, $\beta=2$), $t$ é o número de dígitos da **mantissa** (com $d_1\ne 0$ no caso normalizado) e o expoente $e$ varia num intervalo limitado $L \le e \le U$.`,
        },
        {
          type: "intuition",
          title: "Uma régua com marcas desiguais",
          text: r`Como $t$ e $e$ são finitos, só existe uma quantidade **finita** de números representáveis no computador. Pense neles como riscos numa régua: perto do zero os riscos são bem juntinhos; conforme você vai para números enormes, os buracos entre um número representável e o próximo ficam gigantes!`,
        },
        {
          type: "list",
          items: [
            r`**Fração decimal em binário:** números simples na base $10$, como $0{,}1$, viram dízimas infinitas na base $2$ ($0{,}0001100110011\dots_2$). Por isso $0{,}1 + 0{,}2$ no computador costuma dar $0{,}30000000000000004$.`,
            r`**Épsilon da máquina ($\varepsilon_{\text{maq}}$):** é a distância entre $1$ e o próximo número representável maior que $1$. Em precisão dupla (padrão IEEE 754 de $64$ bits), $\varepsilon_{\text{maq}} \approx 2{,}22\times 10^{-16}$, o que garante cerca de $15$ a $16$ dígitos decimais confiáveis.`,
            r`**Overflow e underflow:** se o resultado ultrapassa o maior expoente ($e > U$), ocorre **overflow** (vira $\infty$ ou erro). Se fica menor em módulo que o menor positivo normalizado ($e < L$), ocorre **underflow** (costuma virar zero).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Por que a soma no computador não é associativa",
          open: true,
          statement: r`Num sistema decimal com $t=4$ dígitos na mantissa e arredondamento a cada operação, calcule $(1000 + 0{,}4) + 0{,}4$ e $1000 + (0{,}4 + 0{,}4)$.`,
          understand: r`Na matemática pura, $(a+b)+c = a+(b+c)$ sempre. Mas quando somamos um número muito grande com um muito pequeno numa mantissa de $4$ dígitos, o pequeno pode ser "engolido" pelo arredondamento.`,
          steps: [
            r`**Primeiro, $(1000 + 0{,}4) + 0{,}4$:** somando $1000 + 0{,}4 = 1000{,}4 = 0{,}10004\times 10^4$. Como só cabem $4$ dígitos ($1,0,0,0$), o $4$ final é arredondado para baixo e o resultado vira $1000$. Somando o outro $0{,}4$, acontece a mesma coisa e continuamos com $1000$.`,
            r`**Agora, $1000 + (0{,}4 + 0{,}4)$:** os dois números pequenos se somam primeiro sem perda: $0{,}4 + 0{,}4 = 0{,}8$. Agora $1000 + 0{,}8 = 1000{,}8 = 0{,}10008\times 10^4$, que arredonda para cima em $4$ dígitos: $0{,}1001\times 10^4 = 1001$.`,
          ],
          answer: r`$(1000 + 0{,}4) + 0{,}4 = 1000$, enquanto $1000 + (0{,}4 + 0{,}4) = 1001$`,
          takeaway: r`Ao somar muitos termos de tamanhos diferentes, **some os menores primeiro** para evitar que sejam engolidos pelos maiores.`,
        },
        {
          type: "warning",
          text: r`Por causa dos arredondamentos em binário, **nunca compare floats com igualdade exata** (como $x = 0{,}3$). Em vez disso, verifique se estão próximos dentro de uma tolerância: $|x - 0{,}3| < \text{tol}$.`,
        },
      ],
    },
    {
      id: "propagacao",
      title: "Cancelamento e propagação",
      blocks: [
        {
          type: "text",
          text: r`Mesmo quando o computador guarda $16$ dígitos por número, uma única conta mal escrita pode jogar quase toda essa precisão no lixo. O maior vilão se chama **cancelamento catastrófico**.`,
        },
        {
          type: "warning",
          text: r`**Cancelamento catastrófico:** acontece quando você **subtrai dois números quase iguais**. Os dígitos iniciais (que são idênticos) se anulam e sobram apenas os dígitos finais, cheios de erro de arredondamento.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Salvando uma conta do cancelamento",
          open: true,
          statement: r`Calcule $\sqrt{10001} - 100$ usando aritmética com $5$ algarismos significativos e mostre como evitar a perda de precisão.`,
          understand: r`Como $\sqrt{10001}$ é praticamente igual a $100$, subtrair os dois diretamente cancela os $5$ primeiros dígitos. Para escapar, reescrevemos a expressão usando o conjugado para trocar a subtração por uma soma.`,
          steps: [
            r`**Jeito ingênuo (com cancelamento):** o valor real é $\sqrt{10001} \approx 100{,}0049999$. Arredondando para $5$ dígitos, temos $100{,}00$. Ao subtrair $100$, obtemos $100{,}00 - 100 = 0$ — um erro relativo de $100\%$!`,
            r`**Reescrevendo sem subtração:** multiplique em cima e embaixo pelo conjugado $\sqrt{10001} + 100$:
$$\sqrt{10001}-100 = \frac{(\sqrt{10001}-100)(\sqrt{10001}+100)}{\sqrt{10001}+100} = \frac{10001 - 10000}{\sqrt{10001}+100} = \frac{1}{\sqrt{10001}+100}.$$`,
            r`**Calcule com os mesmos $5$ dígitos:** agora temos uma soma no denominador: $\dfrac{1}{100{,}00 + 100} = \dfrac{1}{200{,}00} = 0{,}0050000$. (O valor exato é $\approx 0{,}00499988$: erro relativo menor que $0{,}003\%$!)`,
          ],
          answer: r`$0{,}005$ (contra $0$ na conta direta)`,
          pitfalls: [
            r`Achar que mais casas na saída resolvem: se o cancelamento já destruiu os dígitos no meio da conta, imprimir $10$ casas depois só mostra lixo.`,
          ],
        },
        {
          type: "compare",
          title: "Expressões equivalentes: perigosa vs. estável",
          left: {
            label: "Sofre cancelamento",
            tone: "bad",
            items: [
              r`$\sqrt{x+1}-\sqrt{x}$ para $x$ grande.`,
              r`$1-\cos x$ para $x$ próximo de $0$.`,
              r`Raiz pequena de $x^2-bx+c=0$ via $\dfrac{b-\sqrt{b^2-4c}}{2}$ quando $b^2 \gg 4c$.`,
            ],
          },
          right: {
            label: "Reescrita estável",
            tone: "good",
            items: [
              r`$\dfrac{1}{\sqrt{x+1}+\sqrt{x}}$ (multiplicando pelo conjugado).`,
              r`$2\sen^2\left(\dfrac{x}{2}\right)$ (identidade trigonométrica).`,
              r`Calcule a raiz grande $x_1$ (com $+$) e ache a pequena por $x_2=\dfrac{c}{x_1}$ (relação de Viète).`,
            ],
          },
        },
        {
          type: "text",
          text: r`E quando os dados iniciais já chegam com uma incerteza $\Delta x$, como essa incerteza se propaga ao calcular $f(x)$? A derivada primeira responde isso:`,
        },
        {
          type: "formula",
          title: "Propagação de erros (primeira ordem)",
          text: r`Para pequenas incertezas $\Delta x$ e $\Delta y$:
- **Soma e subtração ($x\pm y$):** somam-se os **erros absolutos**: $\Delta(x\pm y)\approx \Delta x + \Delta y$.
- **Produto e divisão ($xy$ ou $x/y$):** somam-se os **erros relativos**: $E_{\text{rel}}(xy)\approx E_{\text{rel}}(x)+E_{\text{rel}}(y)$.
- **Potência ($x^n$):** $E_{\text{rel}}(x^n)\approx |n|\,E_{\text{rel}}(x)$.
- **Função geral $f(x)$:** $\Delta f \approx |f'(x)|\,\Delta x$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Propagação de erro na área do círculo",
          open: true,
          statement: r`O raio de um círculo foi medido como $r = 2 \pm 0{,}01\text{ m}$. Estime a área $A=\pi r^2$ e seu erro absoluto.`,
          understand: r`Queremos propagar a incerteza $\Delta r = 0{,}01$ através da função $A(r)=\pi r^2$. Podemos usar tanto a derivada $|A'(r)|\Delta r$ quanto a regra da potência para o erro relativo.`,
          steps: [
            r`**Calcule o valor nominal:** para $r=2$, temos $A = \pi \cdot 2^2 = 4\pi \approx 12{,}57\text{ m}^2$.`,
            r`**Derive $A(r)$ para achar a sensibilidade:** $A'(r) = 2\pi r$. Em $r=2$, a derivada vale $A'(2) = 4\pi$.`,
            r`**Multiplique pelo erro de entrada:** $$\Delta A \approx |A'(2)|\,\Delta r = 4\pi \cdot 0{,}01 = 0{,}04\pi \approx 0{,}1257 \approx 0{,}13\text{ m}^2.$$`,
          ],
          answer: r`$A \approx 12{,}57 \pm 0{,}13\text{ m}^2$`,
          takeaway: r`Pelo caminho relativo daria igual: $r$ tem erro relativo $\frac{0{,}01}{2}=0{,}5\%$, então $r^2$ tem erro $2\cdot 0{,}5\%=1\%$, e $1\%$ de $12{,}57$ é $\approx 0{,}13$.`,
        },
        {
          type: "checkpoint",
          question: r`Uma grandeza $x$ tem erro relativo de $2\%$ e $y$ tem erro relativo de $3\%$. Qual é a melhor estimativa para o erro relativo de $z = \dfrac{x^2}{y}$?`,
          options: [
            {
              label: r`$1\%$`,
              feedback: r`Cuidado: na divisão os erros relativos **não se subtraem**, eles se somam no pior caso (os erros podem ter sinais opostos).`,
            },
            {
              label: r`$7\%$`,
              correct: true,
              feedback: r`Isso mesmo! $E_{\text{rel}}(x^2) \approx 2\cdot 2\% = 4\%$, e somando com o erro de $y$ na divisão temos $4\% + 3\% = 7\%$.`,
            },
            {
              label: r`$5\%$`,
              feedback: r`Você somou $2\%+3\%$, mas esqueceu que $x$ está elevado ao quadrado, o que dobra a contribuição do erro de $x$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Erro absoluto de usar $3{,}14$ no lugar de $\pi=3{,}14159\dots$`, r`$|x-\bar x|$.`, [r`$3{,}14159-3{,}14$.`], r`$\approx0{,}0016$`),
      ex(r`Erro relativo da mesma aproximação.`, r`Divida por $\pi$.`, [r`$\frac{0{,}00159}{3{,}1416}$.`], r`$\approx5{,}1\times10^{-4}$`),
      ex(r`Arredonde $2{,}71828$ para $3$ casas decimais.`, r`Olhe o $4^\circ$ dígito.`, [r`O dígito seguinte é $2<5$.`], r`$2{,}718$`),
      ex(r`Trunque $2{,}71828$ em $2$ casas decimais.`, r`Só corte.`, [r`$2{,}71|828$.`], r`$2{,}71$`),
      ex(r`Quantos algarismos significativos tem $0{,}004560$?`, r`Conte a partir do primeiro não nulo.`, [r`$4,5,6,0$.`], r`$4$`),
    ],
    [
      ex(r`Escreva $13$ em binário.`, r`$13=8+4+1$.`, [r`$1\cdot8+1\cdot4+0\cdot2+1\cdot1$.`], r`$1101_2$`),
      ex(r`$0{,}1$ tem representação exata em binário?`, r`Multiplique por $2$ repetidamente.`, [r`$0{,}1\to0{,}2\to0{,}4\to0{,}8\to1{,}6\to1{,}2\to0{,}4\to\dots$: o padrão se repete para sempre.`], r`Não: $0{,}0\overline{0011}_2$`),
      ex(r`Aproxima-se $e^{0{,}1}$ por $1+x+\frac{x^2}{2}$. Estime o erro de truncamento.`, r`O primeiro termo desprezado.`, [r`$\frac{x^3}{6}=\frac{0{,}001}{6}$.`], r`$\approx1{,}67\times10^{-4}$`),
      ex(r`$x=100\pm0{,}5$ e $y=50\pm0{,}5$. Quanto vale $x+y$, com o erro?`, r`Erros absolutos se somam.`, [r`$150\pm1$.`], r`$150\pm1$`),
      ex(r`$x$ tem erro relativo $0{,}5\%$ e $y$ tem $1\%$. Erro relativo de $xy$?`, r`Relativos se somam no produto.`, [r`$0{,}5\%+1\%$.`], r`$\approx1{,}5\%$`),
    ],
    [
      ex(r`Calcule $\sqrt{10001}-100$ evitando o cancelamento.`, r`Multiplique pelo conjugado.`, [r`$=\frac{1}{\sqrt{10001}+100}\approx\frac{1}{200{,}005}$.`], r`$\approx0{,}0049999$`),
      ex(r`No sistema $F(10,3,-5,5)$ (mantissa de $3$ dígitos, expoente de $-5$ a $5$), qual o maior número e o menor positivo normalizado?`, r`$0{,}999\times10^5$ e $0{,}100\times10^{-5}$.`, [r`Maior: $99\,900$. Menor: $10^{-6}$.`], r`$99\,900$ e $10^{-6}$`),
      ex(r`O que significa o épsilon da máquina valer $\approx2{,}2\times10^{-16}$?`, r`Precisão relativa.`, [r`Números são guardados com erro relativo de até cerca de metade disso: uns $16$ dígitos decimais.`], r`Cerca de $16$ dígitos significativos`),
      ex(r`Raízes de $x^2-1000x+1=0$: como calcular bem a raiz pequena?`, r`O produto das raízes é $1$.`, [r`A grande é $\approx999{,}999$ (sem problema). A pequena pela fórmula subtrai números quase iguais; use $x_2=\frac{1}{x_1}$.`], r`$x_2\approx0{,}001000001$`),
      ex(r`Raio $2\pm0{,}01$. Erro na área do círculo.`, r`$\Delta A\approx2\pi r\Delta r$.`, [r`$4\pi\cdot0{,}01$.`], r`$\approx0{,}126$`),
    ],
    [
      ex(r`Quantos termos de $e=\sum\frac1{k!}$ são precisos para erro menor que $10^{-4}$?`, r`O erro é cerca do primeiro termo desprezado.`, [r`Parando em $\frac1{6!}$, o erro é $\approx\frac1{7!}\approx2\times10^{-4}$: não basta.`, r`Parando em $\frac1{7!}$, o erro é $\approx\frac1{8!}\approx2{,}5\times10^{-5}$: basta.`], r`$8$ termos ($k=0$ até $7$)`),
      ex(r`Com $4$ dígitos, mostre que $(1000+0{,}4)+0{,}4\ne1000+(0{,}4+0{,}4)$.`, r`Arredonde a cada operação.`, [r`$1000{,}4\to1000$; mais $0{,}4\to1000$.`, r`$0{,}4+0{,}4=0{,}8$; $1000{,}8\to1001$.`], r`$1000\ne1001$`),
      ex(r`$x$ tem erro relativo $1\%$. Erro relativo de $x^3$?`, r`Multiplica pelo expoente.`, [r`$3\cdot1\%$.`], r`$\approx3\%$`),
      ex(r`Mostre que a raiz quadrada reduz o erro relativo pela metade.`, r`$\Delta f\approx f'\Delta x$.`, [r`$\frac{\Delta\sqrt x}{\sqrt x}\approx\frac{\frac{1}{2\sqrt x}\Delta x}{\sqrt x}=\frac12\frac{\Delta x}{x}$.`], r`$E_{rel}(\sqrt x)\approx\frac12E_{rel}(x)$`),
      ex(r`Calcule $1-\cos x$ para $x=10^{-4}$ de forma estável.`, r`$1-\cos x=2\sin^2\frac x2$.`, [r`$2\left(\frac{10^{-4}}{2}\right)^2$.`], r`$5\times10^{-9}$`),
    ],
  ],
  moreTopics: [],
};

export const zeros: Lesson = {
  slug: "zero-de-funcoes-reais",
  title: "Zero de Funções Reais",
  summary: "Isolar raízes e refinar com bissecção, ponto fixo, Newton e secante.",
  goals: [
    "Isolar uma raiz pelo Teorema do Valor Intermediário",
    "Aplicar bissecção e prever o número de iterações",
    "Aplicar Newton e secante",
    "Entender quando o ponto fixo converge",
  ],
  sections: [
    {
      id: "isolar",
      title: "Isolar e bissecção",
      blocks: [
        {
          type: "text",
          text: r`Para equações como $x^2 - 4 = 0$, a álgebra resolve direto. Mas quando aparece algo como $x^3 - x - 1 = 0$ ou $e^x = 3x$, não existe fórmula simples fechada. A saída é **isolar um intervalo** que contém a raiz e depois **apertar esse intervalo** passo a passo até a precisão desejada.`,
        },
        {
          type: "intuition",
          title: "Atravessando o rio (Teorema do Valor Intermediário)",
          text: r`Se uma função contínua $f(x)$ está abaixo do eixo $x$ em $a$ ($f(a)<0$) e acima em $b$ ($f(b)>0$), ela **tem que cruzar o eixo zero** em algum ponto entre $a$ e $b$ — não dá para pular de um lado ao outro sem tocar o zero.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de f(x) = x^3 - x - 1 cruzando o eixo horizontal entre x = 1 e x = 2.",
            caption: "Como f(1) = -1 < 0 e f(2) = 5 > 0 e a curva é contínua, há pelo menos uma raiz no intervalo [1, 2].",
            x: [0.6, 2.2],
            y: [-2, 5.5],
            curves: [
              { f: (x) => x ** 3 - x - 1, label: "f(x) = x³ - x - 1", color: 1 },
            ],
            guides: [{ y: 0 }],
            points: [
              { x: 1, y: -1, label: "f(1) = -1" },
              { x: 2, y: 5, label: "f(2) = 5" },
            ],
          },
        },
        {
          type: "recipe",
          title: "Como funciona o método da bissecção",
          steps: [
            r`**Garanta sinais opostos:** verifique que $f$ é contínua em $[a,b]$ e que $f(a)\cdot f(b) < 0$.`,
            r`**Corte ao meio:** calcule o ponto médio $m = \dfrac{a+b}{2}$ e avalie $f(m)$. (Se $f(m)=0$, achou a raiz exata!)`,
            r`**Escolha a metade certa:** fique com o subintervalo ($[a,m]$ ou $[m,b]$) em que os sinais nas pontas continuam **opostos**, e repita.`,
          ],
        },
        {
          type: "formula",
          title: "Quantas iterações são necessárias?",
          text: r`A cada passo, o intervalo cai exatamente pela metade. Depois de $n$ passos, o comprimento do intervalo é $\dfrac{b-a}{2^n}$. Para garantir que o erro seja menor que uma tolerância $\varepsilon$, basta resolver:
$$\frac{b-a}{2^n} < \varepsilon \quad\Longleftrightarrow\quad 2^n > \frac{b-a}{\varepsilon}.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Dois passos de bissecção e previsão de iterações",
          open: true,
          statement: r`Para $f(x)=x^3-x-1$ no intervalo $[1,2]$, faça dois passos de bissecção e descubra quantos passos garantem erro menor que $10^{-3}$.`,
          understand: r`Primeiro confirmamos que há troca de sinal nas pontas; depois dividimos o intervalo ao meio duas vezes. Por fim, usamos a fórmula $\frac{b-a}{2^n} < \varepsilon$ para prever $n$.`,
          steps: [
            r`**Teste inicial:** $f(1)=1^3-1-1=-1<0$ e $f(2)=2^3-2-1=5>0$. Sinais opostos, então há raiz em $[1,2]$.`,
            r`**Passo 1:** o meio é $m_1=\dfrac{1+2}{2}=1{,}5$. Calculamos $f(1{,}5)=1{,}5^3-1{,}5-1=0{,}875>0$. Como $f(1)<0$ e $f(1{,}5)>0$, a troca de sinal está em $[1;\ 1{,}5]$.`,
            r`**Passo 2:** o novo meio é $m_2=\dfrac{1+1{,}5}{2}=1{,}25$. Calculamos $f(1{,}25)=1{,}25^3-1{,}25-1\approx -0{,}2969<0$. Agora $f(1{,}25)<0$ e $f(1{,}5)>0$, então o intervalo encolhe para $[1{,}25;\ 1{,}5]$.`,
            r`**Previsão de passos para $\varepsilon=10^{-3}$:** queremos $\dfrac{2-1}{2^n} < 10^{-3}$, ou seja, $2^n > 1000$. Como $2^9 = 512$ (não basta) e $2^{10} = 1024 > 1000$, precisamos de **$10$ iterações**.`,
          ],
          answer: r`Intervalo após 2 passos: $[1{,}25;\ 1{,}5]$ (raiz real $\approx 1{,}3247$); são necessários $10$ passos para $\varepsilon=10^{-3}$`,
          takeaway: r`A bissecção é lenta, mas é um trator: se $f(a)\cdot f(b)<0$, ela **nunca** diverge.`,
        },
        {
          type: "checkpoint",
          question: r`A bissecção em $[0, 4]$ precisa garantir erro menor que $0{,}25$. Quantos passos são necessários no máximo?`,
          options: [
            {
              label: r`$3$ passos`,
              feedback: r`Após $3$ passos, o intervalo mede $\frac{4-0}{2^3}=\frac{4}{8}=0{,}5$, ainda maior que $0{,}25$.`,
            },
            {
              label: r`$4$ passos`,
              correct: true,
              feedback: r`Exato! Queremos $\frac{4}{2^n} < 0{,}25 \iff 2^n > 16$ (ou $\le 0{,}25$ no limite: com $n=4$ temos $\frac{4}{16}=0{,}25$, e se usarmos o ponto médio do intervalo de tamanho $0{,}25$, o erro já é no máximo $0{,}125 < 0{,}25$).`,
            },
            {
              label: r`$16$ passos`,
              feedback: r`Você resolveu $n > 16$ em vez de $2^n > 16$. O divisor cresce exponencialmente ($2^n$), não linearmente.`,
            },
          ],
        },
      ],
    },
    {
      id: "newton",
      title: "Newton e secante",
      blocks: [
        {
          type: "text",
          text: r`A bissecção nem olha se $f(a)$ está quase no zero ou lá nas alturas — ela só olha o sinal e corta no meio. Se usarmos a **inclinação da curva**, podemos dar saltos muito mais inteligentes direto na direção da raiz.`,
        },
        {
          type: "intuition",
          title: "Seguindo a reta tangente",
          text: r`No ponto atual $x_n$, o método de **Newton-Raphson** finge que a função é uma reta — a reta tangente ao gráfico em $(x_n, f(x_n))$. O próximo chute $x_{n+1}$ é exatamente onde essa reta tangente cruza o eixo $x$.`,
        },
        {
          type: "formula",
          title: "Fórmula de Newton-Raphson",
          text: r`$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
Quando o chute inicial está perto de uma raiz simples ($f'(r)\ne 0$), a convergência é **quadrática**: o número de dígitos corretos aproximadamente **dobra** a cada iteração!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando √2 por Newton",
          open: true,
          statement: r`Aproxime $\sqrt{2}$ aplicando dois passos de Newton em $f(x)=x^2-2$ a partir de $x_0=1$.`,
          understand: r`Como $\sqrt{2}$ é raiz positiva de $x^2-2=0$, basta montar a fórmula de Newton com $f(x)=x^2-2$ e $f'(x)=2x$ e iterar duas vezes.`,
          steps: [
            r`**Calcule a derivada:** $f'(x)=2x$.`,
            r`**Passo 1 ($x_0=1$):** $f(1)=1^2-2=-1$ e $f'(1)=2\cdot 1=2$. Então:
$$x_1 = 1 - \frac{-1}{2} = 1 + 0{,}5 = 1{,}5.$$`,
            r`**Passo 2 ($x_1=1{,}5$):** $f(1{,}5)=1{,}5^2-2=0{,}25$ e $f'(1{,}5)=2\cdot 1{,}5=3$. Então:
$$x_2 = 1{,}5 - \frac{0{,}25}{3} = 1{,}5 - 0{,}08333\dots \approx 1{,}41667.$$`,
          ],
          answer: r`$x_2 \approx 1{,}41667$ (o valor exato é $\sqrt{2}\approx 1{,}41421$)`,
          takeaway: r`Em apenas $2$ passos já chegamos a duas casas decimais exatas — na bissecção em $[1,2]$ isso levaria umas $9$ iterações.`,
        },
        {
          type: "text",
          text: r`E se calcular a derivada $f'(x)$ for caro, trabalhoso ou impossível (por exemplo, $f$ vem de uma simulação)? Aí entra o **método da secante**: ele troca a derivada pela inclinação da reta secante entre os **dois últimos pontos** já calculados.`,
        },
        {
          type: "formula",
          title: "Método da secante",
          text: r`$$x_{n+1} = x_n - f(x_n)\,\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}.$$
Precisa de dois chutes iniciais ($x_0$ e $x_1$), não exige $f'(x)$, e converge quase tão rápido quanto Newton (ordem $\approx 1{,}618$, superlinear).`,
        },
        {
          type: "compare",
          title: "Qual método escolher?",
          left: {
            label: "Bissecção",
            tone: "neutral",
            items: [
              r`**Garantia:** sempre converge se $f(a)\cdot f(b)<0$.`,
              r`**Velocidade:** lenta (convergência linear, ganha ~1 bit por passo).`,
              r`**Custo:** não usa derivada.`,
            ],
          },
          right: {
            label: "Newton / Secante",
            tone: "good",
            items: [
              r`**Garantia:** só local (pode divergir se o chute for ruim).`,
              r`**Velocidade:** altíssima (Newton é quadrática; secante é superlinear).`,
              r`**Custo:** Newton pede $f'$; secante só avalia $f$ uma vez por passo.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Quando Newton falha:** (1) se $f'(x_n)=0$ (tangente horizontal, divisão por zero); (2) se o chute inicial está longe e a tangente joga você para fora da região da raiz; (3) se a raiz é múltipla (como $(x-1)^2=0$), caso em que Newton perde a velocidade quadrática e cai para linear.`,
        },
        {
          type: "checkpoint",
          question: r`Por que o método de Newton falha imediatamente ao tentar resolver $f(x)=x^2-2$ partindo de $x_0=0$?`,
          options: [
            {
              label: r`Porque $f(0) < 0$`,
              feedback: r`$f(x_0)$ pode ser negativo ou positivo sem problema (em $x_0=1$ também era $-1$).`,
            },
            {
              label: r`Porque $f'(0)=0$, gerando divisão por zero`,
              correct: true,
              feedback: r`Isso! Em $x_0=0$ a parábola tem tangente horizontal ($f'(0)=2\cdot 0=0$). Como essa tangente nunca cruza o eixo $x$, a fórmula de Newton divide por zero.`,
            },
            {
              label: r`Porque a raiz de $x^2-2$ é irracional`,
              feedback: r`Newton aproxima raízes irracionais perfeitamente — como fizemos para $\sqrt{2}$ partindo de $x_0=1$.`,
            },
          ],
        },
      ],
    },
    {
      id: "ponto-fixo",
      title: "Ponto fixo",
      blocks: [
        {
          type: "text",
          text: r`Em vez de olhar onde $f(x)$ cruza o zero, você pode reescrever a equação $f(x)=0$ na forma equivalente $x = g(x)$ e simplesmente plugar um chute na função repetidas vezes: $x_{n+1} = g(x_n)$. Se a sequência convergir para um número $r$, então $r=g(r)$ — um **ponto fixo** de $g$, que é raiz de $f$.`,
        },
        {
          type: "intuition",
          title: "Contração ou repulsão?",
          text: r`Pelo Teorema do Valor Médio, $x_{n+1}-r = g(x_n)-g(r) \approx g'(r)\,(x_n-r)$. Ou seja, a cada passo o erro é multiplicado por cerca de $|g'(r)|$. Se $|g'(x)| < 1$, o erro encolhe a cada passo (como uma espiral que puxa para o centro). Se $|g'(x)| > 1$, o erro cresce e o método explode!`,
        },
        {
          type: "formula",
          title: "Critério de convergência do ponto fixo",
          text: r`Se $g$ e $g'$ são contínuas perto da raiz $r$ e
$$|g'(x)| \le k < 1$$
num intervalo em torno de $r$ que contém o chute inicial, então a iteração $x_{n+1}=g(x_n)$ **converge** para $r$ (e quanto menor $|g'(r)|$, mais rápido converge). Se $|g'(r)| > 1$, ela **diverge**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Escolhendo uma função g(x) que converge",
          open: true,
          statement: r`Para $f(x)=x^3-x-1=0$ (raiz perto de $1{,}32$), teste as duas reescritas $g_1(x)=x^3-1$ e $g_2(x)=\sqrt[3]{x+1}$ partindo de $x_0=1{,}5$.`,
          understand: r`Uma mesma equação $f(x)=0$ pode ser isolada de vários jeitos diferentes. O critério $|g'(x)|<1$ decide na hora qual reescrita funciona e qual vai divergir.`,
          steps: [
            r`**Teste $g_1(x)=x^3-1$:** a derivada é $g_1'(x)=3x^2$. Perto de $1{,}32$, temos $|g_1'(1{,}32)| \approx 3(1{,}32)^2 \approx 5{,}23 > 1$. Vai divergir! De fato: $x_1 = 1{,}5^3-1 = 2{,}375$ e $x_2 = 2{,}375^3-1 \approx 12{,}40$.`,
            r`**Teste $g_2(x)=(x+1)^{1/3}$:** a derivada é $g_2'(x)=\dfrac{1}{3(x+1)^{2/3}}$. Para $x\ge 1$, $x+1\ge 2$, logo $|g_2'(x)| \le \dfrac{1}{3\cdot 2^{2/3}} \approx 0{,}21 < 1$. Convergência garantida!`,
            r`**Itere com $g_2$:** $x_1 = (1{,}5+1)^{1/3} \approx 1{,}3572$, e $x_2 = (1{,}3572+1)^{1/3} \approx 1{,}3309$, caminhando suavemente para $1{,}3247$.`,
          ],
          answer: r`$g_1$ diverge ($|g_1'|>1$); $g_2$ converge rapidamente ($|g_2'|<1$)`,
          pitfalls: [
            r`Achar que se uma forma $x=g(x)$ divergiu, o método do ponto fixo não serve — basta isolar o $x$ de outro jeito!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para resolver $x^2-x-2=0$ perto da raiz $r=2$, propomos $x_{n+1}=x_n^2-2$. Essa iteração converge se começarmos perto de $2$?`,
          options: [
            {
              label: r`Sim, porque $g(2)=2^2-2=2$`,
              feedback: r`$g(2)=2$ só confirma que $2$ é ponto fixo, mas não garante convergência. Para saber se atrai ou repele, você precisa olhar para $|g'(2)|$.`,
            },
            {
              label: r`Não, porque $g'(2)=4>1$`,
              correct: true,
              feedback: r`Perfeito! Aqui $g'(x)=2x$, logo $|g'(2)|=4>1$. Qualquer erro inicial perto de $2$ é multiplicado por $4$ a cada passo, afastando os iterados da raiz.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$f(x)=x^3-x-1$ tem raiz em $[1,2]$?`, r`Sinais nas pontas.`, [r`$f(1)=-1$, $f(2)=5$.`], r`Sim`),
      ex(r`Um passo de bissecção para a $f$ acima em $[1,2]$.`, r`Meio e sinal.`, [r`$f(1{,}5)=0{,}875>0$.`], r`Novo intervalo $[1;\ 1{,}5]$`),
      ex(r`Quantos passos de bissecção em $[1,2]$ para erro menor que $10^{-3}$?`, r`$2^n>1000$.`, [r`$2^{10}=1024$.`], r`$10$`),
      ex(r`Escreva a fórmula de Newton.`, r`Tangente até o eixo.`, [r`$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$.`], r`$x_{n+1}=x_n-f(x_n)/f'(x_n)$`),
      ex(r`Newton para $x^2-2$ com $x_0=1$: calcule $x_1$.`, r`$f=-1$, $f'=2$.`, [r`$1+\frac12$.`], r`$1{,}5$`),
    ],
    [
      ex(r`Continue: calcule $x_2$.`, r`$f(1{,}5)=0{,}25$, $f'=3$.`, [r`$1{,}5-\frac{0{,}25}{3}$.`], r`$\approx1{,}41667$`),
      ex(r`Newton para $\sqrt5$ com $x_0=2$.`, r`$f=x^2-5$.`, [r`$2-\frac{-1}{4}$.`], r`$x_1=2{,}25$`),
      ex(r`Secante para $x^2-2$ com $x_0=1$, $x_1=2$.`, r`$f(1)=-1$, $f(2)=2$.`, [r`$x_2=2-2\cdot\frac{1}{3}$.`], r`$\approx1{,}3333$`),
      ex(r`Ponto fixo $x=e^{-x}$ com $x_0=0{,}5$: dois passos.`, r`$x_{n+1}=e^{-x_n}$.`, [r`$x_1=e^{-0{,}5}\approx0{,}6065$; $x_2=e^{-0{,}6065}\approx0{,}5452$.`], r`$\approx0{,}6065$ e $\approx0{,}5452$`),
      ex(r`A iteração $x=e^{-x}$ converge? (raiz $\approx0{,}567$)`, r`$|g'|$ na raiz.`, [r`$|g'|=e^{-0{,}567}\approx0{,}567<1$.`], r`Sim`),
    ],
    [
      ex(r`Três passos de bissecção para $x^3-x-1$ em $[1,2]$.`, r`$f(1{,}5)>0$, $f(1{,}25)<0$, $f(1{,}375)$?`, [r`$f(1{,}375)\approx0{,}2246>0$: fica $[1{,}25;1{,}375]$.`], r`$[1{,}25;\ 1{,}375]$, estimativa $1{,}3125$`),
      ex(r`Newton para $x^3-x-1$ com $x_0=1{,}5$.`, r`$f=0{,}875$, $f'=3x^2-1=5{,}75$.`, [r`$1{,}5-\frac{0{,}875}{5{,}75}$.`], r`$\approx1{,}3478$`),
      ex(r`Por que Newton falha em $x^2-2$ com $x_0=0$?`, r`Derivada no chute.`, [r`$f'(0)=0$: divisão por zero (tangente horizontal).`], r`$f'(x_0)=0$`),
      ex(r`Compare a velocidade da bissecção e de Newton.`, r`Erro por passo.`, [r`Bissecção: o erro cai pela metade a cada passo (linear). Newton: os dígitos corretos dobram (quadrática).`], r`Newton é muito mais rápido perto da raiz`),
      ex(r`Newton para $\frac1a$ sem dividir usa $x_{n+1}=x_n(2-ax_n)$. Com $a=3$ e $x_0=0{,}3$, calcule $x_1$.`, r`Substitua.`, [r`$0{,}3(2-0{,}9)$.`], r`$0{,}33$`),
    ],
    [
      ex(r`Ponto fixo $g(x)=x^2$ para a raiz $1$ de $x^2-x=0$: converge a partir de perto de $1$?`, r`$|g'(1)|$.`, [r`$g'(1)=2>1$.`], r`Não: se afasta`),
      ex(r`Newton em $f(x)=(x-1)^2$: qual a fórmula da iteração e a velocidade?`, r`$f'=2(x-1)$.`, [r`$x_{n+1}=x_n-\frac{x_n-1}{2}$: o erro cai pela metade a cada passo.`], r`Convergência só linear (raiz dupla)`),
      ex(r`Mostre que Newton para $x^2-a$ dá $x_{n+1}=\frac12\left(x_n+\frac{a}{x_n}\right)$.`, r`Substitua $f$ e $f'$.`, [r`$x_n-\frac{x_n^2-a}{2x_n}=\frac{x_n}{2}+\frac{a}{2x_n}$.`], r`É o método babilônico`),
      ex(r`Resolva $e^x=3$ por Newton, com $x_0=1$: um passo.`, r`$f=e^x-3$.`, [r`$1-\frac{e-3}{e}\approx1+0{,}1036$.`], r`$x_1\approx1{,}1036$ ($\ln3=1{,}0986$)`),
      ex(r`Quantos passos de bissecção em $[0,1]$ para erro menor que $10^{-6}$?`, r`$2^n>10^6$.`, [r`$2^{20}\approx1{,}05\times10^6$.`], r`$20$`),
    ],
  ],
  moreTopics: [],
};

export const sistemasNumericos: Lesson = {
  slug: "sistemas-lineares-e-nao-lineares",
  title: "Sistemas Lineares e Não Lineares",
  summary: "Gauss com pivoteamento, LU, métodos iterativos e Newton para sistemas.",
  goals: [
    "Resolver por eliminação de Gauss com pivoteamento parcial",
    "Fatorar A = LU e reaproveitar para vários b",
    "Aplicar Jacobi e Gauss-Seidel e saber quando convergem",
    "Resolver sistemas não lineares pelo método de Newton",
  ],
  sections: [
    {
      id: "diretos",
      title: "Métodos diretos",
      blocks: [
        {
          type: "text",
          text: r`Simulações de engenharia, redes elétricas e estruturas geram sistemas $Ax=b$ com centenas ou milhares de incógnitas. Nesses casos, a regra de Cramer é inviável. Os **métodos diretos** transformam $A$ numa matriz triangular em um número fixo de passos (cerca de $\frac{2}{3}n^3$ operações na eliminação de Gauss) e resolvem o sistema de trás para frente.`,
        },
        {
          type: "intuition",
          title: "Por que trocar linhas antes de eliminar?",
          text: r`Na álgebra exata, dividir por $0{,}0001$ funciona. No computador, dividir por um número minúsculo gera multiplicadores gigantes (tipo $10\,000$), que explodem e apagam os outros números na soma por ponto flutuante. Por isso fazemos o **pivoteamento parcial**: colocamos no pivô o maior valor em módulo da coluna.`,
        },
        {
          type: "recipe",
          title: "Eliminação de Gauss com pivoteamento parcial",
          steps: [
            r`Na coluna $k$, olhe da linha $k$ até a última e encontre a linha com o **maior $|a_{ik}|$**; troque essa linha com a linha $k$ (inclusive no vetor $b$).`,
            r`Para cada linha $i > k$, calcule o multiplicador $m_{ik} = \dfrac{a_{ik}}{a_{kk}}$ e faça $L_i \leftarrow L_i - m_{ik}L_k$.`,
            r`Com a matriz aumentada já triangular superior, encontre $x_n, x_{n-1}, \dots, x_1$ por **retrossubstituição**.`,
          ],
        },
        {
          type: "text",
          text: r`E se você precisar resolver $Ax=b$ várias vezes com a **mesma matriz $A$**, trocando só o vetor $b$? Em vez de refazer toda a eliminação ($O(n^3)$) a cada vez, você guarda o trabalho feito dentro da **fatoração $LU$**.`,
        },
        {
          type: "formula",
          title: "Fatoração $A = LU$",
          text: r`Escrevemos $A = LU$, onde:
- **$U$** é a matriz triangular superior obtida no final da eliminação de Gauss.
- **$L$** é triangular inferior com **$1$s na diagonal** e os multiplicadores $m_{ik}$ guardados exatamente nas posições zeradas ($i>k$).

Para resolver $Ax=b$: primeiro resolva $Ly=b$ (substituição para frente) e depois $Ux=y$ (retrossubstituição), gastando só $\sim 2n^2$ operações para cada novo $b$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Fatorando A = LU e resolvendo Ax = b",
          open: true,
          statement: r`Fatore $A=${m([2, 1], [4, 5])}$ em $LU$ e use a fatoração para resolver $Ax=${m([3], [9])}$.`,
          understand: r`Para montar $L$ e $U$, fazemos apenas uma eliminação em $A$ e anotamos o multiplicador usado. Depois resolvemos dois sistemas triangulares rapidinhos: $Ly=b$ e $Ux=y$.`,
          steps: [
            r`**Elimine abaixo do pivô $a_{11}=2$:** o multiplicador da linha $2$ é $m_{21}=\dfrac{4}{2}=2$. Fazendo $L_2 \leftarrow L_2 - 2L_1$: $(4,5)-2(2,1)=(0,3)$. Logo:
$$U=${m([2, 1], [0, 3])},\qquad L=${m([1, 0], [2, 1])}.$$`,
            r`**Resolva $Ly=b$ (de cima para baixo):** $${m([1, 0], [2, 1])}${m(["y_1"], ["y_2"])}=${m([3], [9])}\implies y_1=3,\quad 2(3)+y_2=9\implies y_2=3.$$`,
            r`**Resolva $Ux=y$ (de baixo para cima):** $${m([2, 1], [0, 3])}${m(["x_1"], ["x_2"])}=${m([3], [3])}\implies 3x_2=3\implies x_2=1;\quad 2x_1+1=3\implies x_1=1.$$`,
          ],
          answer: r`$L=${m([1, 0], [2, 1])}$, $U=${m([2, 1], [0, 3])}$ e $x=${m([1], [1])}$`,
          pitfalls: [
            r`Colocar sinal trocado em $L$: se você fez $L_2 - m_{21}L_1$, o elemento em $L$ é $+m_{21}$ (com o sinal positivo mesmo), não $-m_{21}$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual é a principal vantagem da fatoração $A=LU$ em relação a aplicar Gauss direto em $[A\,|\,b]$?`,
          options: [
            {
              label: r`Ela dispensa resolver sistemas triangulares`,
              feedback: r`Pelo contrário: ela transforma $Ax=b$ em dois sistemas triangulares ($Ly=b$ e $Ux=y$).`,
            },
            {
              label: r`Permite resolver para vários vetores $b$ diferentes sem refatorar $A$`,
              correct: true,
              feedback: r`Exato! A etapa cara ($\sim\frac{2}{3}n^3$) só é feita uma vez em $A$. Cada novo $b$ custa apenas $\sim 2n^2$ operações.`,
            },
            {
              label: r`Ela funciona mesmo quando $A$ não é inversível, dando solução única`,
              feedback: r`Se $A$ é singular, aparece pivô zero em $U$ e não existe solução única.`,
            },
          ],
        },
      ],
    },
    {
      id: "iterativos",
      title: "Métodos iterativos",
      blocks: [
        {
          type: "text",
          text: r`Quando um sistema tem dezenas de milhares de variáveis e a matriz $A$ é **esparsa** (cheia de zeros), a fatoração $LU$ preenche esses zeros e consome memória demais. Os **métodos iterativos** evitam modificar $A$: partem de um chute $x^{(0)}$ e vão refinando a solução até o erro ficar pequeno.`,
        },
        {
          type: "recipe",
          title: "Montando as equações de iteração",
          steps: [
            r`Isole a variável $x_1$ na $1^{\text{a}}$ equação, $x_2$ na $2^{\text{a}}$, e assim por diante (dividindo cada linha pelo elemento da diagonal $a_{ii}$).`,
            r`Escolha um chute inicial $x^{(0)}$ (geralmente $(0,0,\dots,0)$ quando não for dado).`,
            r`Atualize as coordenadas seguindo **Jacobi** ou **Gauss-Seidel** até a diferença entre iterações ser menor que a tolerância.`,
          ],
        },
        {
          type: "compare",
          title: "Jacobi vs. Gauss-Seidel",
          left: {
            label: "Método de Jacobi",
            tone: "neutral",
            items: [
              r`Usa **apenas** os valores da iteração anterior $x^{(k)}$ para calcular todo o vetor $x^{(k+1)}$.`,
              r`Fácil de paralelizar (cada coordenada é independente).`,
              r`Em geral converge mais devagar.`,
            ],
          },
          right: {
            label: "Método de Gauss-Seidel",
            tone: "good",
            items: [
              r`Assim que calcula $x_1^{(k+1)}$, **já o usa** imediatamente na conta de $x_2^{(k+1)}$.`,
              r`Usa menos memória (atualiza o mesmo vetor no lugar).`,
              r`Costuma convergir bem mais rápido que Jacobi.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Critério suficiente de convergência (dominância diagonal)",
          text: r`Se a matriz $A$ é **estritamente diagonalmente dominante**, isto é, em **todas** as linhas vale
$$|a_{ii}| > \sum_{j\ne i}|a_{ij}|,$$
então tanto Jacobi quanto Gauss-Seidel **convergem para a solução exata** a partir de qualquer chute inicial.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Jacobi vs. Gauss-Seidel passo a passo",
          open: true,
          statement: r`Para o sistema $4x+y=6$ e $x+3y=7$, verifique a convergência e calcule uma iteração de Jacobi e duas de Gauss-Seidel a partir de $(0,0)$.`,
          understand: r`Primeiro checamos se a diagonal domina as linhas. Depois isolamos $x$ e $y$ e comparamos como Gauss-Seidel aproveita o $x$ recém-calculado na própria linha de baixo.`,
          steps: [
            r`**Cheque a dominância diagonal:** na linha $1$, $|4|>|1|$; na linha $2$, $|3|>|1|$. Ambas passam, logo ambos os métodos convergem!`,
            r`**Isole as incógnitas:** $$x = \frac{6-y}{4},\qquad y = \frac{7-x}{3}.$$`,
            r`**1 passo de Jacobi (só usa $(0,0)$):**
$$x^{(1)}=\frac{6-0}{4}=1{,}5,\qquad y^{(1)}=\frac{7-0}{3}\approx 2{,}3333.$$`,
            r`**Passo 1 de Gauss-Seidel (usa $x^{(1)}=1{,}5$ na hora):**
$$x^{(1)}=\frac{6-0}{4}=1{,}5,\qquad y^{(1)}=\frac{7-1{,}5}{3}=\frac{5{,}5}{3}\approx 1{,}8333.$$`,
            r`**Passo 2 de Gauss-Seidel (a partir de $(1{,}5;\ 1{,}8333)$):**
$$x^{(2)}=\frac{6-1{,}8333}{4}\approx 1{,}0417,\qquad y^{(2)}=\frac{7-1{,}0417}{3}\approx 1{,}9861.$$`,
          ],
          answer: r`Jacobi: $(1{,}5;\ 2{,}3333)$; Gauss-Seidel: $(1{,}5;\ 1{,}8333)$ e $(1{,}0417;\ 1{,}9861)$, já encostando na solução exata $(1,2)$`,
          takeaway: r`Na prova, se o sistema não parecer diagonalmente dominante à primeira vista, **tente trocar as linhas de ordem** antes de desistir.`,
        },
        {
          type: "warning",
          text: r`A ordem das equações importa muito nos iterativos! O sistema $x+2y=3$, $3x+y=4$ diverge por Jacobi e Gauss-Seidel; mas se você apenas **trocar as duas linhas** ($3x+y=4$, $x+2y=3$), ele fica diagonalmente dominante ($3>1$ e $2>1$) e converge perfeitamente.`,
        },
        {
          type: "checkpoint",
          question: r`A matriz $A=${m([1, 4], [5, 2])}$ garante convergência imediata para Jacobi na ordem em que está? E se trocarmos as linhas?`,
          options: [
            {
              label: r`Converge na ordem atual e também trocando as linhas`,
              feedback: r`Na ordem atual, a diagonal tem $1$ e $2$, que são menores que $4$ e $5$ fora dela — o sistema tende a divergir.`,
            },
            {
              label: r`Na ordem atual não atende ao critério; trocando as duas linhas, fica diagonalmente dominante e converge`,
              correct: true,
              feedback: r`Isso! Trocando as linhas temos ${m([5, 2], [1, 4])}$, onde $|5|>|2|$ e $|4|>|1|$, garantindo convergência para Jacobi e Gauss-Seidel.`,
            },
            {
              label: r`Não converge em nenhuma ordem possível`,
              feedback: r`Ao trocar as linhas, colocamos os coeficientes grandes ($5$ e $4$) na diagonal principal.`,
            },
          ],
        },
      ],
    },
    {
      id: "nao-lineares",
      title: "Sistemas não lineares",
      blocks: [
        {
          type: "text",
          text: r`Quando as equações envolvem termos como $x^2$, $xy$ ou $\sen x$, não dá mais para escalonar ou fatorar $LU$. Precisamos resolver $F(x)=0$, onde $F$ é um vetor de várias funções não lineares.`,
        },
        {
          type: "intuition",
          title: "Newton em várias dimensões",
          text: r`Em 1D, Newton trocava a curva pela reta tangente ($f'(x_k)\Delta x = -f(x_k)$). Em $n$ dimensões, trocamos todas as equações curvas por seus **planos tangentes** em $x_k$: o papel da derivada $f'(x_k)$ passa a ser da **matriz jacobiana $J(x_k)$**, que reúne todas as derivadas parciais.`,
        },
        {
          type: "formula",
          title: "Método de Newton para sistemas",
          text: r`Em cada iteração $k$, calculamos o vetor passo $\Delta$ resolvendo o sistema linear
$$J(x_k)\,\Delta = -F(x_k),\qquad \text{e atualizamos}\qquad x_{k+1} = x_k + \Delta,$$
onde a entrada $(i,j)$ da jacobiana é $J_{ij}(x) = \dfrac{\partial F_i}{\partial x_j}(x)$.`,
        },
        {
          type: "recipe",
          title: "Roteiro de um passo de Newton",
          steps: [
            r`Escreva o sistema no formato $F(x)=0$ (passe tudo para o lado esquerdo).`,
            r`Calcule a matriz jacobiana $J(x)$ e avalie tanto $F(x_k)$ quanto $J(x_k)$ no ponto atual.`,
            r`Resolva o sistema linear $J(x_k)\Delta = -F(x_k)$ (por Gauss!) para achar $\Delta$, e some $x_{k+1}=x_k+\Delta$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Um passo de Newton em sistema 2×2",
          open: true,
          statement: r`Dê um passo do método de Newton para o sistema $x^2+y^2=4$ e $x-y=0$, partindo de $(x_0, y_0)=(1,1)$.`,
          understand: r`Geometricamente, buscamos a interseção da circunferência de raio $2$ com a reta $y=x$ no primeiro quadrante, que sabemos ser $(\sqrt{2},\sqrt{2})\approx(1{,}414;1{,}414)$. Vamos passar tudo para o mesmo lado, montar $J$ e resolver o sistema linear do passo $\Delta$.`,
          steps: [
            r`**Escreva $F(x,y)=0$ e avalie em $(1,1)$:**
$$F(x,y)={m(["x^2+y^2-4"], ["x-y"])} \implies F(1,1)={m(["1+1-4"], ["1-1"])}={m([-2], [0])}.$$`,
            r`**Monte a jacobiana $J(x,y)$ e avalie em $(1,1)$:** derivando a $1^{\text{a}}$ linha em $x,y$ e a $2^{\text{a}}$ em $x,y$:
$$J(x,y)={m(["2x", "2y"], [1, -1])} \implies J(1,1)={m([2, 2], [1, -1])}.$$`,
            r`**Resolva $J(1,1)\Delta = -F(1,1)$:** como $-F(1,1)={m([2], [0])}$, temos:
$${m([2, 2], [1, -1])}{m(["\\Delta_x"], ["\\Delta_y"])}={m([2], [0])}.$$
Da segunda linha, $\Delta_x - \Delta_y = 0 \implies \Delta_x = \Delta_y$. Substituindo na primeira: $2\Delta_x + 2\Delta_x = 2 \implies 4\Delta_x = 2 \implies \Delta_x = \Delta_y = 0{,}5$.`,
            r`**Atualize o ponto:** $(x_1, y_1) = (1, 1) + (0{,}5;\ 0{,}5) = (1{,}5;\ 1{,}5)$.`,
          ],
          answer: r`$(x_1, y_1) = (1{,}5;\ 1{,}5)$ (já perto da solução exata $(\sqrt{2},\sqrt{2})\approx (1{,}4142;\ 1{,}4142)$)`,
          pitfalls: [
            r`Esquecer o sinal de **menos** em $-F(x_k)$ do lado direito do sistema linear.`,
            r`Em matrizes grandes, calcular $J^{-1}$ explicitamente é desperdício e perde precisão — sempre resolva o sistema linear $J\Delta = -F$.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resolva $2x+y=5$, $3y=6$.`, r`De baixo para cima.`, [r`$y=2$; $2x=3$.`], r`$x=1{,}5$, $y=2$`),
      ex(r`No pivoteamento parcial, qual pivô se escolhe?`, r`Módulo.`, [r`O de maior módulo na coluna, abaixo da diagonal.`], r`O maior em módulo`),
      ex(r`$${m([4, 1], [2, 5])}$ é diagonalmente dominante?`, r`$|4|>1$ e $|5|>2$.`, [r`Vale nas duas linhas.`], r`Sim`),
      ex(r`Escreva as fórmulas de Jacobi para $4x+y=6$, $x+3y=7$.`, r`Isole cada variável.`, [r`$x=\frac{6-y}{4}$, $y=\frac{7-x}{3}$.`], r`$x_{k+1}=\frac{6-y_k}{4}$, $y_{k+1}=\frac{7-x_k}{3}$`),
      ex(r`O que é a fatoração $A=LU$?`, r`Triangulares.`, [r`$L$ inferior com $1$ na diagonal, $U$ superior.`], r`Produto de triangular inferior por superior`),
    ],
    [
      ex(r`Uma iteração de Jacobi para o sistema acima, a partir de $(0,0)$.`, r`Use só os valores antigos.`, [r`$x=\frac64$, $y=\frac73$.`], r`$(1{,}5;\ 2{,}3333)$`),
      ex(r`Uma iteração de Gauss-Seidel, a partir de $(0,0)$.`, r`Use o $x$ novo no cálculo de $y$.`, [r`$x=1{,}5$; $y=\frac{7-1{,}5}{3}$.`], r`$(1{,}5;\ 1{,}8333)$`),
      ex(r`Fatore $${m([2, 1], [4, 5])}$ em $LU$.`, r`Multiplicador $2$.`, [r`$U=${m([2, 1], [0, 3])}$.`], r`$L=${m([1, 0], [2, 1])}$, $U=${m([2, 1], [0, 3])}$`),
      ex(r`Use essa $LU$ para resolver $Ax=(3,9)$.`, r`$Ly=b$, depois $Ux=y$.`, [r`$y=(3,\ 9-6)=(3,3)$.`, r`$3x_2=3$, $2x_1+1=3$.`], r`$x=(1,1)$`),
      ex(r`Resolva por Gauss: $x+y+z=6$, $2x+y-z=1$, $x-y+z=2$.`, r`Escalone.`, [r`$L_2-2L_1=(0,-1,-3\,|\,-11)$; $L_3-L_1=(0,-2,0\,|\,-4)$, então $y=2$.`, r`$-2-3z=-11\Rightarrow z=3$; $x=1$.`], r`$(1,2,3)$`),
    ],
    [
      ex(r`Resolva $0{,}0001x+y=1$, $x+y=2$ com $3$ dígitos, sem e com pivoteamento.`, r`O multiplicador sem pivô é $10\,000$.`, [r`Sem pivô: $-9999y=-9998$ vira $y=1{,}00$ e então $0{,}0001x=0$, $x=0$: errado.`, r`Com pivô (trocando as linhas): $y\approx1{,}00$, $x=2-1=1{,}00$: certo.`], r`O pivoteamento salva: $x\approx1$, $y\approx1$`),
      ex(r`Segunda iteração de Gauss-Seidel para $4x+y=6$, $x+3y=7$, a partir de $(1{,}5;1{,}8333)$.`, r`Mesmas fórmulas.`, [r`$x=\frac{6-1{,}8333}{4}=1{,}0417$; $y=\frac{7-1{,}0417}{3}=1{,}9861$.`], r`$(1{,}0417;\ 1{,}9861)$`),
      ex(r`Jacobi converge para $${m([4, 1], [1, 3])}$?`, r`Dominância diagonal.`, [r`$4>1$ e $3>1$.`], r`Sim`),
      ex(r`Um passo de Newton para $x^2+y^2=4$, $x-y=0$, a partir de $(1,1)$.`, r`$F=(-2,0)$, $J=${m(["2x", "2y"], [1, -1])}$.`, [r`$J=${m([2, 2], [1, -1])}$; resolva $J\Delta=(2,0)$: $\Delta=(0{,}5;0{,}5)$.`], r`$(1{,}5;\ 1{,}5)$`),
      ex(r`Quando vale a pena fatorar $LU$ em vez de escalonar de novo?`, r`Custo.`, [r`A fatoração custa $\sim\frac23n^3$; cada novo $b$ custa só $\sim2n^2$.`], r`Quando há vários lados direitos $b$`),
    ],
    [
      ex(r`Gauss-Seidel em $x+2y=3$, $3x+y=4$ a partir de $(0,0)$ converge? E se reordenar?`, r`Teste dois passos.`, [r`$x=3$, $y=4-9=-5$; $x=3+10=13$, ...: diverge.`, r`Reordenando ($3x+y=4$, $x+2y=3$) fica diagonalmente dominante e converge para $(1,1)$.`], r`Diverge; reordenado, converge`),
      ex(r`Calcule $\det A$ a partir de $A=LU$ para $A=${m([2, 1], [4, 5])}$.`, r`$\det L=1$.`, [r`$\det U=2\cdot3$.`], r`$6$`),
      ex(r`Segundo passo de Newton para $x^2+y^2=4$, $x-y=0$, a partir de $(1{,}5;1{,}5)$.`, r`$F=(0{,}5;0)$, $J=${m([3, 3], [1, -1])}$.`, [r`$\Delta_1=\Delta_2$ e $6\Delta_1=-0{,}5$.`], r`$\approx(1{,}4167;\ 1{,}4167)$ ($\sqrt2\approx1{,}4142$)`),
      ex(r`Fatoração de Cholesky ($A=LL^T$) de $${m([4, 2], [2, 5])}$.`, r`$l_{11}=\sqrt4$.`, [r`$l_{11}=2$, $l_{21}=\frac22=1$, $l_{22}=\sqrt{5-1}=2$.`], r`$L=${m([2, 0], [1, 2])}$`),
      ex(r`Por que resíduo pequeno nem sempre quer dizer erro pequeno?`, r`Matrizes mal condicionadas, como $${m([1, 1], [1, 1.0001])}$.`, [r`Quando as linhas são quase paralelas, soluções muito diferentes deixam resíduos quase iguais.`], r`Mal condicionamento amplifica o erro`),
    ],
  ],
  moreTopics: [],
};

export const interpolacao: Lesson = {
  slug: "interpolacao",
  title: "Interpolação",
  summary: "Polinômio interpolador nas formas de Lagrange e Newton, e o erro da interpolação.",
  goals: [
    "Interpolar linearmente e por polinômios de grau maior",
    "Usar a forma de Lagrange",
    "Montar a tabela de diferenças divididas (Newton)",
    "Estimar o erro e conhecer o fenômeno de Runge",
  ],
  sections: [
    {
      id: "ideia",
      title: "A ideia",
      blocks: [
        {
          type: "text",
          text: r`Suponha que você tem uma tabela de temperaturas medidas de hora em hora ou alguns valores tabelados de uma função cara de calcular, $(x_0,y_0),\dots,(x_n,y_n)$, e quer estimar quanto vale a função **entre** os pontos medidos. **Interpolar** é construir uma função simples (em geral um polinômio) que passa **exatamente** por todos os pontos conhecidos.`,
        },
        {
          type: "compare",
          title: "Não confunda interpolação com ajuste de curvas",
          left: {
            label: "Interpolação",
            tone: "neutral",
            items: [
              r`A curva passa **exatamente** por todos os $(n+1)$ pontos dados.`,
              r`Ideal quando os dados da tabela são confiáveis (sem ruído).`,
              r`Com $n+1$ pontos, o grau do polinômio vai até $n$.`,
            ],
          },
          right: {
            label: "Ajuste (Mínimos Quadrados)",
            tone: "neutral",
            items: [
              r`A curva passa **perto** dos pontos, sem obrigação de acertar nenhum.`,
              r`Ideal para dados experimentais ruidosos buscando uma tendência (ex.: uma reta para $50$ pontos).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Teorema da existência e unicidade",
          text: r`Dados $n+1$ pontos $(x_0,y_0),\dots,(x_n,y_n)$ com abscissas $x_i$ **distintas**, existe **um único** polinômio $p(x)$ de grau $\le n$ tal que $p(x_i)=y_i$ para todo $i$.`,
        },
        {
          type: "intuition",
          title: "Mesmo polinômio, roupas diferentes",
          text: r`Por causa dessa unicidade, o polinômio obtido resolvendo um sistema linear, pela fórmula de **Lagrange** ou pelas diferenças divididas de **Newton** é **exatamente o mesmo polinômio** — só muda o jeito algébrico de escrevê-lo e montá-lo.`,
        },
      ],
    },
    {
      id: "lagrange",
      title: "Forma de Lagrange",
      blocks: [
        {
          type: "text",
          text: r`Em vez de resolver um sistema linear $n\times n$ para achar $a_0+a_1x+\dots+a_nx^n$, Lagrange monta o polinômio como uma combinação direta de "blocos de construção" $L_i(x)$.`,
        },
        {
          type: "intuition",
          title: "Polinômios como interruptores liga-desliga",
          text: r`Cada polinômio de base $L_i(x)$ é desenhado para funcionar como um interruptor: ele vale **$1$ no seu ponto $x_i$** (ligado) e vale **$0$ em todos os outros nós $x_j$** (desligado). Assim, quando somamos $y_0L_0(x) + y_1L_1(x) + \dots + y_nL_n(x)$ e plugamos $x=x_k$, todos os termos somem exceto o $k$-ésimo, dando exatamente $y_k \cdot 1 = y_k$!`,
        },
        {
          type: "formula",
          title: "Polinômio interpolador de Lagrange",
          text: r`$$p(x) = \sum_{i=0}^{n} y_i\,L_i(x),\qquad\text{com}\qquad L_i(x) = \prod_{\substack{j=0\\ j\ne i}}^{n} \frac{x - x_j}{x_i - x_j}.$$
O numerador $\prod_{j\ne i}(x-x_j)$ garante que $L_i$ zera nos outros nós; o denominador $\prod_{j\ne i}(x_i-x_j)$ garante que $L_i(x_i)=1$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Estimando um valor por Lagrange",
          open: true,
          statement: r`Dados os pontos $(1,2)$, $(2,3)$ e $(4,1)$, estime $p(3)$ usando a forma de Lagrange.`,
          understand: r`Como só queremos o valor numérico $p(3)$ (e não a expressão simplificada de $p(x)$), nem precisamos expandir os polinômios $L_i(x)$: basta montá-los e já substituir $x=3$ direto!`,
          steps: [
            r`**Calcule $L_0(3)$** (associado a $x_0=1$, zera em $x_1=2$ e $x_2=4$):
$$L_0(x)=\frac{(x-2)(x-4)}{(1-2)(1-4)} \implies L_0(3)=\frac{(3-2)(3-4)}{(-1)(-3)}=\frac{1\cdot(-1)}{3}=-\frac{1}{3}.$$`,
            r`**Calcule $L_1(3)$** (associado a $x_1=2$, zera em $x_0=1$ e $x_2=4$):
$$L_1(x)=\frac{(x-1)(x-4)}{(2-1)(2-4)} \implies L_1(3)=\frac{(3-1)(3-4)}{1\cdot(-2)}=\frac{2\cdot(-1)}{-2}=1.$$`,
            r`**Calcule $L_2(3)$** (associado a $x_2=4$, zera em $x_0=1$ e $x_1=2$):
$$L_2(x)=\frac{(x-1)(x-2)}{(4-1)(4-2)} \implies L_2(3)=\frac{(3-1)(3-2)}{3\cdot 2}=\frac{2\cdot 1}{6}=\frac{1}{3}.$$`,
            r`**Combine com os valores $y_i$:** como $y_0=2$, $y_1=3$ e $y_2=1$, temos
$$p(3)=2\left(-\frac{1}{3}\right)+3(1)+1\left(\frac{1}{3}\right)=\frac{-2+9+1}{3}=\frac{8}{3}.$$`,
          ],
          answer: r`$p(3)=\dfrac{8}{3}\approx 2{,}67$`,
          takeaway: r`Uma conferência rápida de conta: para qualquer $x$, a soma dos pesos de Lagrange sempre dá $1$ ($L_0+L_1+L_2 = -\frac{1}{3}+1+\frac{1}{3}=1$). Se não der $1$, você errou algum sinal.`,
        },
        {
          type: "checkpoint",
          question: r`Para os nós $x_0=0$, $x_1=2$ e $x_2=5$, quanto vale $L_1(5)$ na forma de Lagrange?`,
          options: [
            {
              label: r`$1$`,
              feedback: r`$L_1(x)$ vale $1$ apenas no seu próprio nó $x_1=2$, não em $x_2=5$.`,
            },
            {
              label: r`$0$`,
              correct: true,
              feedback: r`Exato! $L_1(x)$ é construído para valer $1$ em $x_1=2$ e $0$ em todos os outros nós ($x_0=0$ e $x_2=5$).`,
            },
            {
              label: r`Depende de $y_1$`,
              feedback: r`Os polinômios de base $L_i(x)$ dependem apenas das coordenadas $x_i$, nunca dos valores de $y_i$.`,
            },
          ],
        },
      ],
    },
    {
      id: "newton",
      title: "Forma de Newton",
      blocks: [
        {
          type: "text",
          text: r`Lagrange é ótimo para uma conta pontual, mas tem um defeito chato: se você ganhar um ponto novo $(x_3, y_3)$ para melhorar a aproximação, terá que **recalcular todos os $L_i(x)$ do zero**. A **forma de Newton** resolve isso construindo o polinômio em camadas: acrescentar um ponto só adiciona mais um termo no final.`,
        },
        {
          type: "formula",
          title: "Diferenças divididas e forma de Newton",
          text: r`As **diferenças divididas** são definidas recursivamente a partir dos dados $f[x_i]=y_i$:
$$f[x_i,x_{i+1}]=\frac{f[x_{i+1}]-f[x_i]}{x_{i+1}-x_i},\qquad f[x_0,\dots,x_k]=\frac{f[x_1,\dots,x_k]-f[x_0,\dots,x_{k-1}]}{x_k-x_0}.$$
Com a primeira linha (ou diagonal superior) da tabela, montamos:
$$p(x) = f[x_0] + f[x_0,x_1](x-x_0) + f[x_0,x_1,x_2](x-x_0)(x-x_1) + \cdots$$`,
        },
        {
          type: "recipe",
          title: "Montando pela tabela de diferenças divididas",
          steps: [
            r`Liste $x_i$ e $y_i=f[x_i]$ em colunas.`,
            r`Cada nova coluna faz *(vizinho de baixo $-$ vizinho de cima)* dividido pela *(diferença dos $x$ extremos daquele bloco)*.`,
            r`Os coeficientes do polinômio de Newton são os **primeiros números de cada coluna**: $f[x_0],\; f[x_0,x_1],\; f[x_0,x_1,x_2],\dots$`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Polinômio de Newton pela tabela",
          open: true,
          statement: r`Ache o polinômio interpolador dos pontos $(0,1)$, $(1,3)$ e $(2,7)$ pela forma de Newton e estime $p(1{,}5)$.`,
          understand: r`Vamos calcular as diferenças de ordem $1$ e ordem $2$ e multiplicar os coeficientes do topo pelas parcelas $(x-x_0)$, $(x-x_0)(x-x_1)$.`,
          steps: [
            r`**Diferenças de ordem 1:**
$$f[0,1]=\frac{3-1}{1-0}=2,\qquad f[1,2]=\frac{7-3}{2-1}=4.$$`,
            r`**Diferença de ordem 2** (atenção ao denominador: usa os extremos $x_2=2$ e $x_0=0$!):
$$f[0,1,2]=\frac{f[1,2]-f[0,1]}{2-0}=\frac{4-2}{2}=1.$$`,
            r`**Monte o polinômio de Newton** usando $f[0]=1$, $f[0,1]=2$ e $f[0,1,2]=1$:
$$p(x) = 1 + 2(x-0) + 1(x-0)(x-1) = 1 + 2x + x^2 - x = x^2 + x + 1.$$`,
            r`**Avalie em $x=1{,}5$:** $p(1{,}5) = 1{,}5^2 + 1{,}5 + 1 = 2{,}25 + 1{,}5 + 1 = 4{,}75$.`,
          ],
          answer: r`$p(x)=x^2+x+1$ e $p(1{,}5)=4{,}75$`,
          pitfalls: [
            r`Na diferença de ordem $2$ ou maior, muita gente divide por $x_2-x_1$ em vez de dividir pelos extremos $x_2-x_0$. Sempre olhe para o primeiro e o último índice entre colchetes!`,
          ],
        },
        {
          type: "formula",
          title: "Erro da interpolação",
          text: r`Se $f$ tem derivada $(n+1)$-ésima contínua, o erro em um ponto $x$ vale:
$$f(x)-p(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^{n}(x-x_i)$$
para algum $\xi$ entre os nós e $x$. No caso particular da **interpolação linear** (dois pontos separados por $h$), a cota simplifica para:
$$|E(x)| \le \frac{h^2}{8}\max|f''|.$$`,
        },
        {
          type: "warning",
          text: r`**Fenômeno de Runge:** aumentar demais o grau do polinômio usando muitos pontos igualmente espaçados **piora** a aproximação nas bordas do intervalo, gerando oscilações enormes! Na prática, para muitos pontos, usamos **splines cúbicas** (pedaços de cúbicas emendadas suavemente) ou pontos concentrados nas bordas (**nós de Chebyshev**).`,
        },
        {
          type: "checkpoint",
          question: r`Se você já tem o polinômio interpolador de $4$ pontos e ganha um $5^\circ$ ponto $(x_4,y_4)$, qual forma permite aproveitar tudo o que já foi calculado?`,
          options: [
            {
              label: r`Forma de Lagrange`,
              feedback: r`Em Lagrange, cada $L_i(x)$ ganha um fator $(x-x_4)/(x_i-x_4)$, obrigando você a recalcular todos os termos.`,
            },
            {
              label: r`Forma de Newton`,
              correct: true,
              feedback: r`Correto! Na forma de Newton basta adicionar uma nova diagonal na tabela de diferenças divididas e somar o termo $f[x_0,\dots,x_4](x-x_0)\cdots(x-x_3)$ ao polinômio anterior.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Interpolação linear entre $(1,2)$ e $(3,8)$ em $x=2$.`, r`Reta pelos dois pontos.`, [r`Inclinação $3$: $2+3\cdot1$.`], r`$5$`),
      ex(r`Qual o grau do polinômio interpolador de $n+1$ pontos?`, r`Coeficientes livres.`, [r`No máximo $n$.`], r`$\le n$`),
      ex(r`Escreva $L_0$ para os nós $0,1,2$.`, r`Zera em $1$ e $2$ e vale $1$ em $0$.`, [r`$\frac{(x-1)(x-2)}{(0-1)(0-2)}$.`], r`$L_0=\frac{(x-1)(x-2)}{2}$`),
      ex(r`Diferença dividida $f[1,3]$ para $(1,2)$, $(3,8)$.`, r`Inclinação.`, [r`$\frac{8-2}{3-1}$.`], r`$3$`),
      ex(r`Lagrange e Newton podem dar polinômios diferentes para os mesmos pontos?`, r`Unicidade.`, [r`O interpolador de grau $\le n$ é único.`], r`Não: é o mesmo polinômio`),
    ],
    [
      ex(r`Interpole $(0,1)$, $(1,3)$, $(2,7)$ e calcule $p(1{,}5)$.`, r`Tente $p=ax^2+bx+c$.`, [r`$c=1$; $a+b=2$; $4a+2b=6$: $a=b=1$.`, r`$p(1{,}5)=2{,}25+1{,}5+1$.`], r`$p=x^2+x+1$; $p(1{,}5)=4{,}75$`),
      ex(r`Tabela de diferenças divididas para os mesmos pontos.`, r`Primeira ordem, depois segunda.`, [r`$f[0,1]=2$, $f[1,2]=4$; $f[0,1,2]=\frac{4-2}{2}=1$.`, r`$p=1+2x+1\cdot x(x-1)$.`], r`$p=x^2+x+1$ ✓`),
      ex(r`Pontos $(1,2)$, $(2,3)$, $(4,1)$: estime $p(3)$ por Lagrange.`, r`Calcule $L_0(3)$, $L_1(3)$, $L_2(3)$.`, [r`$-\frac13$, $1$, $\frac13$.`], r`$\frac83$`),
      ex(r`Acrescente o ponto $(3,13)$ aos pontos $(0,1)$, $(1,3)$, $(2,7)$. O polinômio muda?`, r`Calcule a nova diferença de terceira ordem.`, [r`$f[2,3]=6$, $f[1,2,3]=1$, $f[0,1,2,3]=0$.`], r`Não: o termo novo é zero (o ponto já estava na parábola)`),
      ex(r`Interpole $\sin x$ em $0$ e $\frac\pi2$ e estime $\sin\frac\pi6$.`, r`Reta por $(0,0)$ e $\left(\frac\pi2,1\right)$.`, [r`$p(x)=\frac{2x}{\pi}$; $p\left(\frac\pi6\right)=\frac13$.`], r`$\approx0{,}333$ (o certo é $0{,}5$)`),
    ],
    [
      ex(r`Interpolação linear de $e^x$ em $[0,1]$: estime o erro em $x=0{,}5$ pela fórmula e compare com o real.`, r`$|E|\le\frac{\max|f''|}{2}|(x-0)(x-1)|$.`, [r`Cota: $\frac{e}{2}\cdot0{,}25\approx0{,}34$.`, r`Real: $\frac{1+e}{2}-e^{0{,}5}\approx1{,}859-1{,}649=0{,}21$.`], r`Cota $0{,}34$; erro real $0{,}21$`),
      ex(r`Com $\ln2=0{,}6931$ e $\ln3=1{,}0986$, estime $\ln2{,}5$ linearmente.`, r`Ponto médio.`, [r`$\frac{0{,}6931+1{,}0986}{2}$.`], r`$\approx0{,}8959$ (o certo é $0{,}9163$)`),
      ex(r`Interpole $(-1,2)$, $(0,1)$, $(1,2)$.`, r`É simétrica.`, [r`$p=ax^2+c$: $c=1$, $a=1$.`], r`$p=x^2+1$`),
      ex(r`O que é o fenômeno de Runge e como evitar?`, r`Grau alto com nós igualmente espaçados.`, [r`O polinômio oscila muito perto das pontas.`], r`Use splines ou nós de Chebyshev`),
      ex(r`Interpolação inversa: $f(1)=-2$ e $f(2)=1$. Estime onde $f=0$.`, r`Interpole $x$ em função de $y$.`, [r`$x=1+\frac{0-(-2)}{1-(-2)}\cdot1$.`], r`$x\approx\frac53$`),
    ],
    [
      ex(r`Mostre que a diferença dividida de ordem $n$ de um polinômio de grau $n$ é o coeficiente líder.`, r`Compare com a forma de Newton.`, [r`O interpolador é o próprio polinômio, e na forma de Newton o coeficiente de $x^n$ é $f[x_0,\dots,x_n]$.`], r`Vale`),
      ex(r`Tabela de $\sin x$ com passo $h$: que $h$ garante erro menor que $10^{-4}$ na interpolação linear?`, r`$|E|\le\frac{h^2}{8}\max|f''|$ e $|\sin''|\le1$.`, [r`$\frac{h^2}{8}<10^{-4}\Rightarrow h^2<8\times10^{-4}$.`], r`$h<0{,}028$`),
      ex(r`Interpole $(0,0)$, $(1,1)$, $(2,8)$, $(3,27)$.`, r`São valores de uma cúbica conhecida.`, [r`Pela unicidade, é $x^3$.`], r`$p=x^3$`),
      ex(r`Pontos $(1,1)$, $(2,4)$, $(3,9)$, $(4,15)$: estime $p(2{,}5)$ pela forma de Newton.`, r`Tabela de diferenças.`, [r`Primeira ordem: $3,5,6$; segunda: $1;\ 0{,}5$; terceira: $-\frac16$.`, r`$p(2{,}5)=1+3(1{,}5)+1(1{,}5)(0{,}5)-\frac16(1{,}5)(0{,}5)(-0{,}5)=1+4{,}5+0{,}75+0{,}0625$.`], r`$6{,}3125$`),
      ex(r`O que é uma spline cúbica?`, r`Pedaços.`, [r`Uma cúbica em cada intervalo, coladas com valor, primeira e segunda derivadas contínuas.`], r`Interpolação por cúbicas emendadas suavemente`),
    ],
  ],
  moreTopics: [],
};

export const integracaoNumerica: Lesson = {
  slug: "integracao-numerica",
  title: "Integração Numérica",
  summary: "Regras dos trapézios e de Simpson, versões compostas e estimativas de erro.",
  goals: [
    "Aplicar as regras dos trapézios e de Simpson",
    "Usar as versões compostas",
    "Estimar o erro e escolher o número de intervalos",
    "Integrar dados tabelados",
  ],
  sections: [
    {
      id: "trapezios",
      title: "Regra dos trapézios",
      blocks: [
        {
          type: "text",
          text: r`Muitas integrais definidas não têm primitiva elementar (como $\int_0^1 e^{-x^2}\,dx$), ou então a função nem tem fórmula — você só possui uma tabela de medições experimentais. A **integração numérica** resolve isso trocando a curva por pedaços fáceis de integrar.`,
        },
        {
          type: "intuition",
          title: "Ligando os pontos com segmentos de reta",
          text: r`Se dividirmos o intervalo $[a,b]$ em $n$ fatias iguais de largura $h$ e ligarmos os pontos consecutivos $(x_i, f(x_i))$ por retas, cada fatia vira um **trapézio** de área $\frac{h}{2}(f_i + f_{i+1})$. Ao somar todos os trapézios, as pontas $f_0$ e $f_n$ aparecem só uma vez, mas todos os pontos do meio ($f_1,\dots,f_{n-1}$) pertencem a dois trapézios vizinhos — por isso ganham peso **$2$**!`,
        },
        {
          type: "formula",
          title: "Regra dos trapézios composta e cota de erro",
          text: r`Dividindo $[a,b]$ em $n$ subintervalos de largura $h=\dfrac{b-a}{n}$ e nós $x_i = a + i h$:
$$\int_a^b f(x)\,dx \approx \frac{h}{2}\Big[f_0 + 2(f_1 + f_2 + \dots + f_{n-1}) + f_n\Big].$$
O erro da aproximação obedece à cota:
$$|E_T| \le \frac{(b-a)h^2}{12}\max_{x\in[a,b]}|f''(x)|.$$`,
        },
        {
          type: "recipe",
          title: "Passo a passo para a regra dos trapézios",
          steps: [
            r`Calcule o passo $h=\dfrac{b-a}{n}$ e liste os $n+1$ pontos $x_0, x_1, \dots, x_n$.`,
            r`Calcule $f_i=f(x_i)$ em cada ponto.`,
            r`Multiplique os valores internos por $2$, mantenha as pontas $f_0$ e $f_n$ com peso $1$, some tudo e multiplique por $\dfrac{h}{2}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Trapézios com estimativa de erro",
          open: true,
          statement: r`Aproxime $\displaystyle\int_1^2 \frac{dx}{x}$ usando a regra dos trapézios com $n=2$ subintervalos e calcule a cota máxima do erro.`,
          understand: r`Com $n=2$, dividimos $[1,2]$ ao meio ($h=0{,}5$), avaliamos $f(x)=\frac{1}{x}$ nos três pontos e aplicamos os pesos $1,2,1$. Depois usamos $f''(x)$ para checar o limitante do erro.`,
          steps: [
            r`**Calcule o passo e os nós:** $h=\dfrac{2-1}{2}=0{,}5$, logo $x_0=1$, $x_1=1{,}5$ e $x_2=2$.`,
            r`**Avalie a função nos nós:** $f_0=1$, $f_1=\dfrac{1}{1{,}5}=\dfrac{2}{3}\approx 0{,}6667$ e $f_2=\dfrac{1}{2}=0{,}5$.`,
            r`**Aplique a fórmula composta:**
$$T_2 = \frac{0{,}5}{2}\left[1 + 2\left(\frac{2}{3}\right) + \frac{1}{2}\right] = 0{,}25\left(\frac{6+8+3}{6}\right)=\frac{1}{4}\cdot\frac{17}{6}=\frac{17}{24}\approx 0{,}7083.$$`,
            r`**Estime a cota de erro:** para $f(x)=x^{-1}$, temos $f'(x)=-x^{-2}$ e $f''(x)=2x^{-3}$. Em $[1,2]$, o maior módulo ocorre em $x=1$: $\max|f''|=2$. Portanto:
$$|E_T| \le \frac{(2-1)(0{,}5)^2}{12}\cdot 2 = \frac{0{,}5}{12}\approx 0{,}0417.$$`,
          ],
          answer: r`$T_2 \approx 0{,}7083$ com $|E_T| \le 0{,}0417$ (o valor exato é $\ln 2 \approx 0{,}6931$, erro real $0{,}0152$)`,
          takeaway: r`Como o erro dos trapézios cai com $h^2$, **dividir $h$ pela metade** (dobrar $n$) divide o erro por $4$.`,
        },
        {
          type: "checkpoint",
          question: r`Se você reduzir o passo $h$ para $\dfrac{1}{3}$ do valor original na regra dos trapézios, o erro cai aproximadamente para quanto?`,
          options: [
            {
              label: r`$\dfrac{1}{3}$ do erro original`,
              feedback: r`Cuidado: o erro dos trapézios é proporcional a $h^2$, não a $h$.`,
            },
            {
              label: r`$\dfrac{1}{9}$ do erro original`,
              correct: true,
              feedback: r`Exato! Como $|E_T|\propto h^2$, trocar $h$ por $h/3$ multiplica o erro por $(1/3)^2 = 1/9$.`,
            },
            {
              label: r`$\dfrac{1}{27}$ do erro original`,
              feedback: r`Isso seria para um método de ordem $O(h^3)$; trapézios tem ordem $O(h^2)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "simpson",
      title: "Regra de Simpson",
      blocks: [
        {
          type: "text",
          text: r`Retas seguem bem trechos quase planos, mas erram bastante quando a curva faz barriga. Para ganhar muito mais precisão com o mesmo número de pontos, a **regra de Simpson 1/3** troca as retas por **parábolas** passando por grupos de $3$ pontos consecutivos.`,
        },
        {
          type: "intuition",
          title: "Por que os pesos são 1, 4, 2, 4, ..., 2, 4, 1?",
          text: r`Cada parábola precisa de $3$ pontos — ou seja, ocupa **dois** subintervalos de largura $h$. Por isso **$n$ precisa ser par**! Dentro de cada par de intervalos, a área da parábola dá pesos $1, 4, 1$ multiplicados por $\frac{h}{3}$. Quando colamos uma parábola na próxima, a ponta direita da primeira soma $1+1=2$ com a ponta esquerda da segunda — formando a famosa sequência $1, 4, 2, 4, \dots, 2, 4, 1$.`,
        },
        {
          type: "formula",
          title: "Regra de Simpson 1/3 composta e cota de erro",
          text: r`Com $n$ **par** e $h=\dfrac{b-a}{n}$:
$$\int_a^b f(x)\,dx \approx \frac{h}{3}\Big[f_0 + 4(f_1+f_3+\dots+f_{n-1}) + 2(f_2+f_4+\dots+f_{n-2}) + f_n\Big].$$
Cota de erro (depende da $4^{\text{a}}$ derivada!):
$$|E_S| \le \frac{(b-a)h^4}{180}\max_{x\in[a,b]}|f^{(4)}(x)|.$$`,
        },
        {
          type: "text",
          text: r`Uma surpresa maravilhosa de Simpson: apesar de usar parábolas (grau $2$), por simetria os termos cúbicos se cancelam, tornando Simpson **exata para qualquer polinômio de grau $\le 3$**! Além disso, como o erro cai com **$h^4$**, dividir $h$ pela metade divide o erro por $2^4 = 16$.`,
        },
        {
          type: "compare",
          title: "Trapézios vs. Simpson 1/3",
          left: {
            label: "Regra dos trapézios",
            tone: "neutral",
            items: [
              r`Usa **retas** (grau $1$); exata até grau $1$.`,
              r`Aceita **qualquer** $n \ge 1$ (par ou ímpar).`,
              r`Fator da frente $\dfrac{h}{2}$; pesos $1, 2, 2, \dots, 2, 1$.`,
              r`Erro $O(h^2)$: dobrar $n$ reduz erro por $4$.`,
            ],
          },
          right: {
            label: "Simpson 1/3",
            tone: "good",
            items: [
              r`Usa **parábolas** (grau $2$); exata até grau **$3$**!`,
              r`Exige **$n$ par** (número **ímpar** de pontos).`,
              r`Fator da frente $\dfrac{h}{3}$; pesos $1, 4, 2, 4, \dots, 4, 1$.`,
              r`Erro $O(h^4)$: dobrar $n$ reduz erro por **$16$**.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Mesma integral, agora por Simpson",
          open: true,
          statement: r`Calcule $\displaystyle\int_1^2 \frac{dx}{x}$ pela regra de Simpson 1/3 com $n=2$ e compare com o resultado dos trapézios.`,
          understand: r`Usaremos exatamente os mesmos $3$ pontos do Exemplo 1 ($x_0=1$, $x_1=1{,}5$, $x_2=2$), pois $n=2$ já é par. A única mudança é usar $\frac{h}{3}$ e os pesos $1, 4, 1$.`,
          steps: [
            r`**Identifique $h$ e os valores já calculados:** $h=0{,}5$, $f_0=1$, $f_1=\dfrac{2}{3}$ (índice ímpar $\to$ peso $4$) e $f_2=\dfrac{1}{2}$.`,
            r`**Aplique Simpson 1/3:**
$$S_2 = \frac{0{,}5}{3}\left[1 + 4\left(\frac{2}{3}\right) + \frac{1}{2}\right] = \frac{1}{6}\left(\frac{6+16+3}{6}\right)=\frac{25}{36}\approx 0{,}6944.$$`,
            r`**Compare com o valor exato ($\ln 2 \approx 0{,}6931$):** o erro real caiu de $0{,}0152$ (trapézios) para apenas $0{,}0013$ — mais de $10\times$ mais preciso sem avaliar nenhum ponto a mais!`,
          ],
          answer: r`$S_2 = \dfrac{25}{36}\approx 0{,}6944$`,
          takeaway: r`Se puder escolher e $n$ for par, Simpson 1/3 entrega precisão muito superior à dos trapézios pelo mesmo esforço computacional.`,
        },
        {
          type: "warning",
          text: r`**Armadilhas clássicas de Simpson 1/3:** (1) Tentar aplicar com $n$ **ímpar** (ex.: $4$ pontos da tabela significam $n=3$ intervalos — não dá para usar Simpson 1/3 em tudo; aí você usa Simpson 3/8 ou mistura um trapézio no último trecho); (2) Esquecer que os índices **ímpares** ($f_1, f_3, \dots$) levam peso **$4$** e os **pares internos** ($f_2, f_4, \dots$) levam peso **$2$**.`,
        },
        {
          type: "checkpoint",
          question: r`Você recebeu uma tabela experimental com $6$ pontos igualmente espaçados ($x_0, x_1, x_2, x_3, x_4, x_5$). É possível aplicar apenas a regra de Simpson 1/3 em todo o intervalo?`,
          options: [
            {
              label: r`Sim, porque $6$ é um número par`,
              feedback: r`Atenção! $6$ pontos formam apenas $n = 5$ subintervalos (entre $x_0$ e $x_5$). Simpson 1/3 exige que o número de **subintervalos** $n$ seja par.`,
            },
            {
              label: r`Não, porque $6$ pontos formam $n=5$ subintervalos (ímpar)`,
              correct: true,
              feedback: r`Isso mesmo! Nunca confunda quantidade de pontos com quantidade de subintervalos: $6$ pontos dão $5$ intervalos, e Simpson 1/3 exige $n$ par (número ímpar de pontos).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Trapézio simples para $\int_0^1x^2dx$.`, r`$\frac{b-a}{2}[f(a)+f(b)]$.`, [r`$\frac12(0+1)$.`], r`$0{,}5$ (exato: $\frac13$)`),
      ex(r`Simpson simples para $\int_0^1x^2dx$.`, r`$h=0{,}5$.`, [r`$\frac{0{,}5}{3}(0+4\cdot0{,}25+1)=\frac{2}{6}$.`], r`$\frac13$ (exato)`),
      ex(r`Trapézios com $n=2$ para $\int_0^1x^2dx$.`, r`$h=0{,}5$.`, [r`$0{,}25(0+2\cdot0{,}25+1)$.`], r`$0{,}375$`),
      ex(r`Simpson 1/3 pode usar $n=3$ intervalos?`, r`Paridade.`, [r`Precisa de $n$ par.`], r`Não`),
      ex(r`Até que grau Simpson é exata?`, r`Surpresa: um a mais que a parábola.`, [r`Grau $3$.`], r`Polinômios de grau $\le3$`),
    ],
    [
      ex(r`Trapézios, $n=2$: $\int_1^2\frac{dx}{x}$.`, r`$f=1;\ \frac23;\ \frac12$.`, [r`$0{,}25(1+1{,}3333+0{,}5)$.`], r`$\approx0{,}7083$`),
      ex(r`Simpson, $n=2$: $\int_1^2\frac{dx}{x}$.`, r`$\frac{h}{3}(f_0+4f_1+f_2)$.`, [r`$\frac16(1+2{,}6667+0{,}5)$.`], r`$\approx0{,}6944$`),
      ex(r`Trapézios, $n=2$: $\int_0^\pi\sin x\,dx$.`, r`$h=\frac\pi2$.`, [r`$\frac\pi4(0+2+0)$.`], r`$\frac\pi2\approx1{,}571$ (exato: $2$)`),
      ex(r`Simpson, $n=2$: $\int_0^\pi\sin x\,dx$.`, r`$\frac{\pi/2}{3}(0+4+0)$.`, [r`$\frac{2\pi}{3}$.`], r`$\approx2{,}094$`),
      ex(r`Dividindo $h$ por $2$, o que acontece com o erro dos trapézios?`, r`$E\propto h^2$.`, [r`$\left(\frac12\right)^2$.`], r`Cai para $\frac14$`),
    ],
    [
      ex(r`Trapézios, $n=4$: $\int_0^1e^x\,dx$.`, r`$f$: $1;\ 1{,}2840;\ 1{,}6487;\ 2{,}1170;\ 2{,}7183$.`, [r`$0{,}125[1+2(5{,}0497)+2{,}7183]=0{,}125\cdot13{,}8177$.`], r`$\approx1{,}7272$ (exato $1{,}7183$)`),
      ex(r`Simpson, $n=4$: $\int_0^1e^x\,dx$.`, r`Coeficientes $1,4,2,4,1$.`, [r`$\frac{0{,}25}{3}[1+4(3{,}4010)+2(1{,}6487)+2{,}7183]=\frac{20{,}6197}{12}$.`], r`$\approx1{,}71831$`),
      ex(r`Cota do erro dos trapézios do exercício 11.`, r`$\frac{(b-a)h^2}{12}\max|f''|$.`, [r`$\frac{1\cdot0{,}0625}{12}\cdot e$.`], r`$\approx0{,}0142$`),
      ex(r`Quantos intervalos nos trapézios garantem erro menor que $10^{-4}$ em $\int_0^1e^x\,dx$?`, r`$\frac{h^2e}{12}<10^{-4}$.`, [r`$h^2<4{,}41\times10^{-4}\Rightarrow h<0{,}021$.`, r`$n=\frac1h>47{,}6$.`], r`$n=48$`),
      ex(r`Dados $x=0,1,2,3,4$ e $f=1,3,4,3,1$. Integre por Simpson.`, r`$h=1$.`, [r`$\frac13(1+12+8+12+1)=\frac{34}{3}$.`], r`$\approx11{,}33$`),
    ],
    [
      ex(r`Mostre que Simpson é exata para $\int_{-1}^1x^3dx$.`, r`$h=1$, pontos $-1,0,1$.`, [r`$\frac13(-1+0+1)=0$, igual ao valor exato.`], r`Dá $0$, que é exato`),
      ex(r`Extrapolação de Richardson nos trapézios de $\int_1^2\frac{dx}x$: $T(n=2)=0{,}70833$ e $T(n=4)=0{,}69702$.`, r`$T_{melhor}=T_4+\frac{T_4-T_2}{3}$.`, [r`$0{,}69702-\frac{0{,}01131}{3}$.`], r`$\approx0{,}69325$ ($\ln2=0{,}69315$)`),
      ex(r`Regra do ponto médio, $n=2$: $\int_0^1x^2dx$.`, r`Valores em $0{,}25$ e $0{,}75$.`, [r`$0{,}5(0{,}0625+0{,}5625)$.`], r`$0{,}3125$`),
      ex(r`Quadratura de Gauss com $2$ pontos: $\int_{-1}^1f\approx f\left(-\frac1{\sqrt3}\right)+f\left(\frac1{\sqrt3}\right)$. Teste com $x^2$.`, r`$\frac13+\frac13$.`, [r`Dá $\frac23=\int_{-1}^1x^2$.`], r`Exata ($\frac23$)`),
      ex(r`Por que integrar numericamente $\int_0^1e^{-x^2}dx$?`, r`Primitiva.`, [r`$e^{-x^2}$ não tem primitiva em funções elementares.`], r`Não há fórmula fechada`),
    ],
  ],
  moreTopics: [],
};

export const edoNumerica: Lesson = {
  slug: "resolucao-numerica-de-equacoes-diferenciais",
  title: "Resolução Numérica de Equações Diferenciais",
  summary: "Euler, Euler melhorado (Heun) e Runge-Kutta de 4ª ordem.",
  goals: [
    "Aplicar o método de Euler",
    "Aplicar Heun e Runge-Kutta de 4ª ordem",
    "Comparar a ordem dos métodos",
    "Transformar EDOs de ordem maior em sistemas",
  ],
  sections: [
    {
      id: "euler",
      title: "Método de Euler",
      blocks: [
        {
          type: "text",
          text: r`Na maioria dos problemas reais (crescimento populacional, circuitos não lineares, órbitas), uma equação diferencial ordinária $y'=f(x,y)$ com condição inicial $y(x_0)=y_0$ não tem solução analítica fechada. Os métodos numéricos constroem a solução **passo a passo**, avançando de $x_0$ em saltos de tamanho $h$.`,
        },
        {
          type: "intuition",
          title: "Andando no escuro com uma bússola",
          text: r`Imagine que você está no ponto $(x_n, y_n)$ sem ver o caminho todo à frente — a EDO só te diz a **inclinação** naquele exato instante, $f(x_n, y_n)$. O **método de Euler** segue em linha reta com essa inclinação durante um passo curto $h$, chegando em $y_{n+1} = y_n + h\cdot(\text{inclinação})$.`,
        },
        {
          type: "formula",
          title: "Método de Euler (ordem 1)",
          text: r`Com passo $h$ e $x_{n+1}=x_n+h$:
$$y_{n+1} = y_n + h\,f(x_n, y_n).$$
O erro acumulado no final (erro global) é de ordem $O(h)$: se você cortar o passo $h$ pela metade, faz o dobro de contas e o erro cai aproximadamente pela metade.`,
        },
        {
          type: "recipe",
          title: "Como executar Euler sem se perder",
          steps: [
            r`Identifique claramente a função da derivada $f(x,y)$, o ponto inicial $(x_0,y_0)$ e o passo $h$.`,
            r`Calcule a inclinação atual $k = f(x_n, y_n)$.`,
            r`Atualize $y_{n+1} = y_n + h\,k$ e avance $x_{n+1} = x_n + h$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Dois passos do método de Euler",
          open: true,
          statement: r`Aproxime $y(0{,}2)$ para o PVI $y'=x+y$, $y(0)=1$, usando o método de Euler com passo $h=0{,}1$.`,
          understand: r`Aqui $f(x,y)=x+y$, $x_0=0$ e $y_0=1$. Para ir de $x=0$ até $x=0{,}2$ com $h=0{,}1$, precisamos dar dois passos.`,
          steps: [
            r`**Passo 1 (de $x_0=0$ para $x_1=0{,}1$):** a inclinação no início é $f(0,1)=0+1=1$. Logo:
$$y_1 = y_0 + h\,f(x_0,y_0) = 1 + 0{,}1\cdot 1 = 1{,}1.$$`,
            r`**Passo 2 (de $x_1=0{,}1$ para $x_2=0{,}2$):** agora a inclinação é avaliada no novo ponto $(0{,}1;\ 1{,}1)$: $f(0{,}1;\ 1{,}1)=0{,}1+1{,}1=1{,}2$. Logo:
$$y_2 = y_1 + h\,f(x_1,y_1) = 1{,}1 + 0{,}1\cdot 1{,}2 = 1{,}22.$$`,
          ],
          answer: r`$y(0{,}2) \approx 1{,}22$ (a solução exata é $y(x)=2e^x-x-1$, que dá $y(0{,}2)\approx 1{,}2428$)`,
          pitfalls: [
            r`Esquecer de atualizar o $x_n$ dentro de $f(x_n, y_n)$ quando $f$ depende explicitamente de $x$ (no passo 2 é $0{,}1+1{,}1$, não $0+1{,}1$).`,
          ],
        },
        {
          type: "warning",
          text: r`**Estabilidade numérica:** em EDOs com decaimento rápido do tipo $y'=-\lambda y$ ($\lambda > 0$), a solução real vai suavemente para zero. Porém, o método de Euler dá $y_{n+1}=(1-\lambda h)y_n$: se $h > \dfrac{2}{\lambda}$, o fator fica menor que $-1$ e a solução numérica **oscila e explode**!`,
        },
        {
          type: "checkpoint",
          question: r`Aplicando Euler na equação $y'=-50y$ com $y(0)=1$, qual escolha de passo $h$ evita que a solução numérica oscile e exploda?`,
          options: [
            {
              label: r`$h = 0{,}1$`,
              feedback: r`Com $h=0{,}1$, o fator de multiplicação é $1 - 50(0{,}1) = -4$, então $y_n$ muda de sinal e quadruplica em módulo a cada passo!`,
            },
            {
              label: r`$h = 0{,}02$`,
              correct: true,
              feedback: r`Correto! A condição de estabilidade é $h < \frac{2}{\lambda} = \frac{2}{50} = 0{,}04$. Com $h=0{,}02$, temos $1 - 50(0{,}02) = 0$ (e para qualquer $0 < h < 0{,}04$ o módulo decai).`,
            },
            {
              label: r`$h = 0{,}05$`,
              feedback: r`Ainda passa do limite: $0{,}05 > \frac{2}{50}=0{,}04$, dando fator $1 - 2{,}5 = -1{,}5$ que diverge oscilando.`,
            },
          ],
        },
      ],
    },
    {
      id: "rk",
      title: "Heun e Runge-Kutta",
      blocks: [
        {
          type: "text",
          text: r`O erro de Euler é grande ($O(h)$) porque ele confia o passo inteiro na inclinação do **começo** do intervalo, ignorando que a curva vai entortando no caminho. Se medirmos a inclinação em mais pontos dentro do passo e fizermos uma média esperta, a precisão dispara.`,
        },
        {
          type: "intuition",
          title: "Da regra dos trapézios e de Simpson para as EDOs",
          text: r`O método de **Heun** faz um rascunho de Euler para espiar qual será a inclinação lá no final do passo e tira a **média** entre a inclinação inicial e a final (igual à regra dos trapézios!). Já o famoso **Runge-Kutta de 4ª ordem (RK4)** avalia $4$ inclinações — uma no início, duas no meio e uma no fim — e faz a média ponderada $\frac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4)$ (igual à regra de Simpson!).`,
        },
        {
          type: "formula",
          title: "Heun (Euler melhorado, ordem 2)",
          text: r`$$k_1 = f(x_n, y_n),\qquad k_2 = f(x_n + h,\ y_n + h k_1),$$
$$y_{n+1} = y_n + \frac{h}{2}(k_1 + k_2).$$
Erro global $O(h^2)$: cortar $h$ pela metade divide o erro por $4$.`,
        },
        {
          type: "formula",
          title: "Runge-Kutta de 4ª ordem (RK4)",
          text: r`$$\begin{aligned}
k_1 &= f(x_n,\ y_n) \\
k_2 &= f\!\left(x_n + \frac{h}{2},\ y_n + \frac{h}{2}k_1\right) \\
k_3 &= f\!\left(x_n + \frac{h}{2},\ y_n + \frac{h}{2}k_2\right) \\
k_4 &= f(x_n + h,\ y_n + h k_3)
\end{aligned}$$
$$y_{n+1} = y_n + \frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4).$$
Erro global $O(h^4)$: cortar $h$ pela metade divide o erro por **$16$**!`,
        },
        {
          type: "compare",
          title: "Comparando os três métodos",
          left: {
            label: "Euler e Heun",
            tone: "neutral",
            items: [
              r`**Euler:** $1$ avaliação de $f$ por passo; erro $O(h)$.`,
              r`**Heun:** $2$ avaliações de $f$ por passo; erro $O(h^2)$.`,
            ],
          },
          right: {
            label: "RK4 (padrão da engenharia)",
            tone: "good",
            items: [
              r`$4$ avaliações de $f$ por passo; erro **$O(h^4)$**.`,
              r`Entrega precisão altíssima mesmo com passos $h$ moderados.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Um passo de RK4",
          open: true,
          statement: r`Aplique um passo de RK4 no PVI $y'=y$, $y(0)=1$, com $h=0{,}1$, para estimar $y(0{,}1)$.`,
          understand: r`Como $f(x,y)=y$ depende só de $y$, cada coeficiente $k_i$ é simplesmente o valor previsto de $y$ no ponto correspondente do passo.`,
          steps: [
            r`**Inclinação no início:** $k_1 = f(0, 1) = 1$.`,
            r`**Primeira inclinação no ponto médio ($x=0{,}05$):** usamos $y_0 + \frac{h}{2}k_1 = 1 + 0{,}05\cdot 1 = 1{,}05$, então $k_2 = 1{,}05$.`,
            r`**Segunda inclinação no ponto médio ($x=0{,}05$):** agora corrigimos usando $k_2$: $y_0 + \frac{h}{2}k_2 = 1 + 0{,}05\cdot 1{,}05 = 1{,}0525$, então $k_3 = 1{,}0525$.`,
            r`**Inclinação no final ($x=0{,}1$):** avançamos com $k_3$: $y_0 + h k_3 = 1 + 0{,}1\cdot 1{,}0525 = 1{,}10525$, então $k_4 = 1{,}10525$.`,
            r`**Combine com os pesos $1, 2, 2, 1$:**
$$y_1 = 1 + \frac{0{,}1}{6}\big(1 + 2(1{,}05) + 2(1{,}0525) + 1{,}10525\big) = 1 + \frac{0{,}1}{6}(6{,}31025) \approx 1{,}105171.$$`,
          ],
          answer: r`$y_1 \approx 1{,}105171$ (o exato é $e^{0{,}1} \approx 1{,}105171$: $6$ casas certas em $1$ único passo!)`,
          takeaway: r`Note a diferença para Euler no mesmo passo ($1{,}1$): RK4 erra só na $7^{\text{a}}$ casa decimal.`,
        },
        {
          type: "text",
          text: r`E se a EDO for de **segunda ordem** (como $y''+y=0$ ou equações de movimento $m x'' + c x' + k x = 0$)? Os mesmos métodos funcionam perfeitamente — basta converter a EDO em um **sistema de primeira ordem** dando um nome para cada derivada.`,
        },
        {
          type: "recipe",
          title: "Convertendo EDO de 2ª ordem em sistema de 1ª ordem",
          steps: [
            r`Defina $u = y$ e $v = y'$.`,
            r`A primeira equação é sempre $u' = v$.`,
            r`Isole $y''$ na EDO original e substitua $y$ por $u$ e $y'$ por $v$ para achar $v'$. Exemplo: $y''+y=0$ vira $u'=v$, $v'=-u$, com $(u_0, v_0) = (y(x_0), y'(x_0))$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Como fica a EDO $y'' + 3y' + 2y = 0$ escrita como sistema de primeira ordem com $u=y$ e $v=y'$?`,
          options: [
            {
              label: r`$u' = v$ e $v' = -3v - 2u$`,
              correct: true,
              feedback: r`Perfeito! Como $v=y'$, temos $u'=y'=v$ e $v'=y''=-3y'-2y=-3v-2u$.`,
            },
            {
              label: r`$u' = v$ e $v' = 3v + 2u$`,
              feedback: r`Cuidado ao passar os termos para o outro lado: de $y'' + 3y' + 2y = 0$, isolar $y''$ troca os sinais para $-3y' - 2y$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Escreva a fórmula de Euler.`, r`Inclinação vezes passo.`, [r`$y_{n+1}=y_n+hf(x_n,y_n)$.`], r`$y_{n+1}=y_n+hf(x_n,y_n)$`),
      ex(r`$y'=y$, $y(0)=1$, $h=0{,}1$: um passo de Euler.`, r`$f=y$.`, [r`$1+0{,}1$.`], r`$1{,}1$`),
      ex(r`Mesmo problema, dois passos.`, r`Repita.`, [r`$1{,}1+0{,}11$.`], r`$1{,}21$`),
      ex(r`Qual a ordem do erro global de Euler?`, r`Proporcional a $h^p$.`, [r`$p=1$.`], r`$O(h)$`),
      ex(r`$y'=2x$, $y(0)=0$, $h=0{,}5$: Euler até $x=1$.`, r`$f$ depende só de $x$.`, [r`$y_1=0+0{,}5\cdot0=0$; $y_2=0+0{,}5\cdot1$.`], r`$0{,}5$ (exato: $1$)`),
    ],
    [
      ex(r`Heun em $y'=y$, $y(0)=1$, $h=0{,}1$.`, r`$k_1=1$, $k_2=f(1{,}1)$.`, [r`$k_2=1{,}1$; $1+0{,}05(2{,}1)$.`], r`$1{,}105$`),
      ex(r`RK4 em $y'=y$, $y(0)=1$, $h=0{,}1$.`, r`Os quatro $k$.`, [r`$k=1;\ 1{,}05;\ 1{,}0525;\ 1{,}10525$.`], r`$\approx1{,}105171$`),
      ex(r`Euler em $y'=-2y$, $y(0)=1$, $h=0{,}1$: dois passos.`, r`Cada passo multiplica por $1-0{,}2$.`, [r`$0{,}8$; $0{,}64$.`], r`$0{,}64$ (exato $e^{-0{,}4}=0{,}6703$)`),
      ex(r`Euler em $y'=x+y$, $y(0)=1$, $h=0{,}1$: dois passos.`, r`$f(0,1)=1$; $f(0{,}1;1{,}1)=1{,}2$.`, [r`$y_1=1{,}1$; $y_2=1{,}1+0{,}12$.`], r`$1{,}22$`),
      ex(r`Para $y'=-50y$, que $h$ mantém Euler estável?`, r`$h<\frac2\lambda$.`, [r`$\frac{2}{50}$.`], r`$h<0{,}04$`),
    ],
    [
      ex(r`Heun em $y'=x+y$, $y(0)=1$, $h=0{,}1$.`, r`$k_1=1$; previsão $y^*=1{,}1$; $k_2=f(0{,}1;1{,}1)$.`, [r`$k_2=1{,}2$; $1+0{,}05(2{,}2)$.`], r`$1{,}11$ (exato $1{,}11034$)`),
      ex(r`Transforme $y''+y=0$ num sistema de primeira ordem.`, r`$u=y$, $v=y'$.`, [r`$u'=v$ e $v'=y''=-u$.`], r`$u'=v$, $v'=-u$`),
      ex(r`Euler no sistema acima com $h=0{,}1$ e $(u_0,v_0)=(1,0)$.`, r`Um passo em cada componente.`, [r`$u_1=1+0{,}1\cdot0$; $v_1=0+0{,}1\cdot(-1)$.`], r`$(1;\ -0{,}1)$`),
      ex(r`Reduzindo $h$ à metade, quanto cai o erro de Euler? E de RK4?`, r`Ordens $1$ e $4$.`, [r`$\frac12$ e $\frac1{16}$.`], r`Euler: metade; RK4: $\frac1{16}$`),
      ex(r`Euler em $y'=y^2$, $y(0)=1$, $h=0{,}1$: dois passos.`, r`$f=y^2$.`, [r`$y_1=1{,}1$; $y_2=1{,}1+0{,}1\cdot1{,}21$.`], r`$1{,}221$ (exato $\frac1{1-0{,}2}=1{,}25$)`),
    ],
    [
      ex(r`Mostre que Euler em $y'=y$ dá $y_n=(1+h)^n$, e que isso tende a $e^x$.`, r`Cada passo multiplica por $1+h$.`, [r`Com $x=nh$: $(1+h)^{x/h}\to e^x$ quando $h\to0$.`], r`Converge para a solução exata`),
      ex(r`Euler implícito em $y'=-\lambda y$: fórmula e estabilidade.`, r`$y_{n+1}=y_n-h\lambda y_{n+1}$.`, [r`$y_{n+1}=\frac{y_n}{1+\lambda h}$, que sempre encolhe para $\lambda,h>0$.`], r`Estável para todo $h$`),
      ex(r`Método do ponto médio (RK2) em $y'=y$, $y(0)=1$, $h=0{,}1$.`, r`$k_2=f(y_n+\frac h2k_1)$.`, [r`$k_1=1$, $k_2=1{,}05$; $y_1=1+0{,}1\cdot1{,}05$.`], r`$1{,}105$`),
      ex(r`Qual a diferença entre erro local e global?`, r`Um passo versus o acumulado.`, [r`Local: erro de um passo partindo do valor exato. Global: o acumulado no fim; em geral uma ordem a menos que o local.`], r`Local é de um passo; global é o acumulado`),
      ex(r`Euler em $y'=y$ até $x=1$: erro com $h=0{,}1$ e com $h=0{,}01$. ($1{,}1^{10}=2{,}5937$; $1{,}01^{100}=2{,}7048$)`, r`Compare com $e=2{,}7183$.`, [r`$0{,}1246$ e $0{,}0135$.`], r`O erro cai cerca de $10\times$, como esperado para $O(h)$`),
    ],
  ],
  moreTopics: [],
};

export const autovaloresNumericos: Lesson = {
  slug: "aproximacao-de-autovalores",
  title: "Aproximação de Autovalores",
  summary: "Método da potência, potência inversa, quociente de Rayleigh e discos de Gershgorin.",
  goals: [
    "Aplicar o método da potência",
    "Usar o quociente de Rayleigh",
    "Achar outros autovalores com deslocamento e potência inversa",
    "Localizar autovalores com os discos de Gershgorin",
  ],
  sections: [
    {
      id: "potencia",
      title: "Método da potência",
      blocks: [
        {
          type: "text",
          text: r`Para matrizes $2\times 2$ ou $3\times 3$, calculamos autovalores achando as raízes de $\det(A-\lambda I)=0$. Mas para matrizes de dimensão $n=1000$, esse polinômio é impossível de resolver (não existe fórmula algébrica para grau $\ge 5$ e os coeficientes são instáveis). Precisamos de métodos iterativos que aproximam autovalores só multiplicando vetores por $A$.`,
        },
        {
          type: "intuition",
          title: "Por que multiplicar repetidas vezes isola o maior autovalor?",
          text: r`Qualquer vetor inicial $x_0$ pode ser decomposto nos autovetores de $A$: $x_0 = c_1 v_1 + c_2 v_2 + \dots$. Cada vez que multiplicamos por $A$, cada pedaço é multiplicado pelo seu próprio autovalor: $A^k x_0 = c_1 \lambda_1^k v_1 + c_2 \lambda_2^k v_2 + \dots$. Se $|\lambda_1| > |\lambda_2|$, o termo $\lambda_1^k$ cresce muito mais rápido e **engole todos os outros**, alinhando o vetor com $v_1$!`,
        },
        {
          type: "formula",
          title: "Método da potência e quociente de Rayleigh",
          text: r`A partir de um chute $x_0$ (com componente na direção de $v_1$), repetimos:
$$y_{k+1} = A x_k,\qquad x_{k+1} = \frac{y_{k+1}}{\|y_{k+1}\|}$$
(normalizando pela maior coordenada em módulo ou pela norma euclidiana para evitar overflow). O fator de normalização tende ao **autovalor dominante $\lambda_1$** (o de maior módulo), com erro caindo à taxa de $\left|\dfrac{\lambda_2}{\lambda_1}\right|$ por passo. Para melhorar ainda mais a estimativa de $\lambda_1$ a partir de um vetor $x$, usamos o **quociente de Rayleigh**:
$$R(x) = \frac{x^T A x}{x^T x}.$$`,
        },
        {
          type: "recipe",
          title: "Roteiro de um passo do método da potência",
          steps: [
            r`Multiplique a matriz pelo vetor atual: $y_{k+1} = A x_k$.`,
            r`Leia a coordenada de maior módulo de $y_{k+1}$ (mantendo o sinal!) — ela é a sua estimativa $\mu_{k+1}$ para $\lambda_1$.`,
            r`Divida $y_{k+1}$ por $\mu_{k+1}$ para obter $x_{k+1}$ com maior coordenada igual a $1$, e repita.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Três passos da potência e quociente de Rayleigh",
          open: true,
          statement: r`Aplique três passos do método da potência em $A=${m([2, 1], [1, 2])}$ a partir de $x_0=${m([1], [0])}$ (normalizando pela maior coordenada), e calcule o quociente de Rayleigh em $x_2$.`,
          understand: r`Vamos multiplicar $A$ sucessivamente, puxando o maior componente para fora como estimativa do autovalor dominante, e ver como o quociente de Rayleigh dá uma estimativa bem mais precisa com o mesmo vetor.`,
          steps: [
            r`**Passo 1:** $y_1 = A x_0 = ${m([2, 1], [1, 2])}${m([1], [0])} = ${m([2], [1])}$. A maior coordenada é $\mu_1 = 2$, então normalizamos dividindo por $2$: $x_1 = ${m([1], ["0{,}5"])}$.`,
            r`**Passo 2:** $y_2 = A x_1 = ${m([2, 1], [1, 2])}${m([1], ["0{,}5"])} = ${m(["2{,}5"], [2])}$. A maior coordenada é $\mu_2 = 2{,}5$, logo $x_2 = \dfrac{1}{2{,}5}${m(["2{,}5"], [2])} = ${m([1], ["0{,}8"])}$.`,
            r`**Passo 3:** $y_3 = A x_2 = ${m([2, 1], [1, 2])}${m([1], ["0{,}8"])} = ${m(["2{,}8"], ["2{,}6"])}$. Estimativa $\mu_3 = 2{,}8$ e $x_3 = ${m([1], ["0{,}9286"])}$, indo para o autovetor $(1,1)^T$.`,
            r`**Quociente de Rayleigh em $x_2 = (1;\ 0{,}8)^T$:** já sabemos que $Ax_2 = (2{,}8;\ 2{,}6)^T$. Logo:
$$R(x_2) = \frac{x_2^T(Ax_2)}{x_2^T x_2} = \frac{1\cdot 2{,}8 + 0{,}8\cdot 2{,}6}{1^2 + 0{,}8^2} = \frac{4{,}88}{1{,}64} \approx 2{,}976,$$
muito mais perto do valor exato $\lambda_1 = 3$ do que $\mu_3 = 2{,}8$!`,
          ],
          answer: r`Estimativas $2;\ 2{,}5;\ 2{,}8$ (Rayleigh em $x_2$: $2{,}976$), convergindo para $\lambda_1 = 3$ e $v_1 = (1,1)^T$`,
          takeaway: r`Em matrizes simétricas, se o autovetor tem erro $\varepsilon$, o quociente de Rayleigh tem erro de apenas $O(\varepsilon^2)$!`,
        },
        {
          type: "warning",
          text: r`**Quando o método da potência falha:** (1) Se o chute inicial $x_0$ não tiver **nenhuma** componente na direção de $v_1$ (por exemplo, $x_0=(1,-1)^T$ na matriz acima, que já é autovetor de $\lambda_2=1$), ele fica preso em $\lambda_2$; (2) Se houver dois autovalores dominantes de mesmo módulo (como um par complexo conjugado ou $\lambda_1 = -\lambda_2$), o vetor oscila/gira sem convergir.`,
        },
        {
          type: "checkpoint",
          question: r`Se uma matriz tem autovalores $\lambda_1 = 10$, $\lambda_2 = 2$ e $\lambda_3 = -1$, aproximadamente por qual fator o erro do método da potência diminui a cada passo?`,
          options: [
            {
              label: r`Cai pela metade a cada passo`,
              feedback: r`Metade seria se $|\lambda_2/\lambda_1| = 0{,}5$. Aqui a razão entre os dois maiores autovalores em módulo é bem menor.`,
            },
            {
              label: r`Cai cerca de $5\times$ a cada passo (razão $|\lambda_2/\lambda_1| = 0{,}2$)`,
              correct: true,
              feedback: r`Exato! A taxa de convergência é governada por $\left|\frac{\lambda_2}{\lambda_1}\right| = \frac{2}{10} = 0{,}2 = \frac{1}{5}$ — quanto menor essa razão, mais rápido converge.`,
            },
            {
              label: r`Cai $10\times$ a cada passo`,
              feedback: r`$10$ é $|\lambda_1/\lambda_3|$, mas quem compete mais forte contra $\lambda_1=10$ é o segundo maior em módulo, $\lambda_2=2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "variacoes",
      title: "Deslocamento e potência inversa",
      blocks: [
        {
          type: "text",
          text: r`O método da potência puro só encontra o autovalor de **maior módulo**. Mas na prática muitas vezes queremos o **menor** autovalor (como a frequência fundamental de vibração de uma ponte) ou o autovalor mais próximo de um número $\sigma$ específico. O truque é transformar a matriz antes de aplicar a potência!`,
        },
        {
          type: "intuition",
          title: "Invertendo e deslocando o espectro",
          text: r`Se $A$ tem autovalores $\lambda$, então $A^{-1}$ tem os **mesmos autovetores**, mas com autovalores $\dfrac{1}{\lambda}$: o que era o **menor** $|\lambda|$ vira o **maior** $\dfrac{1}{|\lambda|}$! E se primeiro subtrairmos $\sigma I$ para formar $A-\sigma I$, os autovalores viram $\lambda - \sigma$; invertendo, viram $\dfrac{1}{\lambda - \sigma}$, que explode quando $\lambda$ está pertinho de $\sigma$.`,
        },
        {
          type: "compare",
          title: "Qual variação usar para achar cada autovalor?",
          left: {
            label: "Potência inversa (em A⁻¹)",
            tone: "neutral",
            items: [
              r`Acha o autovalor de **menor módulo** ($|\lambda_{\min}|$).`,
              r`Na prática **não** inverta $A$: fatore $A=LU$ uma vez e resolva $A y_{k+1} = x_k$ a cada passo.`,
            ],
          },
          right: {
            label: "Potência inversa com deslocamento σ",
            tone: "good",
            items: [
              r`Aplica potência inversa em $A - \sigma I$.`,
              r`Converge rapidinho para o autovalor **mais próximo de $\sigma$** (o melhor chute inicial ganha convergência acelerada!).`,
            ],
          },
        },
        {
          type: "text",
          text: r`Já quando você precisa calcular **todos** os autovalores de uma matriz de porte médio de uma só vez, o padrão da indústria é o **algoritmo QR**: ele fatora $A_k = Q_k R_k$ (ortogonal $\times$ triangular superior) e remonta na ordem inversa $A_{k+1} = R_k Q_k$, mantendo os mesmos autovalores até a matriz ficar triangular com os autovalores expostos na diagonal.`,
        },
        {
          type: "checkpoint",
          question: r`Uma matriz $A$ tem autovalores $1$, $5{,}2$ e $12$. Aplicando a potência inversa com deslocamento $\sigma = 5$, para qual autovalor de $A$ o método converge?`,
          options: [
            {
              label: r`Para $12$, que é o dominante`,
              feedback: r`O dominante de $A$ é $12$, mas os autovalores de $(A-5I)^{-1}$ são $\frac{1}{1-5}=-0{,}25$, $\frac{1}{5{,}2-5}=5$ e $\frac{1}{12-5}\approx 0{,}14$.`,
            },
            {
              label: r`Para $5{,}2$, pois é o autovalor mais próximo de $\sigma = 5$`,
              correct: true,
              feedback: r`Perfeito! Em $(A-5I)^{-1}$, o autovalor correspondente a $5{,}2$ vale $\frac{1}{5{,}2-5} = 5$, que domina de longe os outros dois!`,
            },
            {
              label: r`Para $1$, pois é o menor autovalor`,
              feedback: r`Isso aconteceria na potência inversa pura ($\sigma=0$). Com $\sigma=5$, quem vence é o que minimiza $|\lambda - 5|$.`,
            },
          ],
        },
      ],
    },
    {
      id: "gershgorin",
      title: "Discos de Gershgorin",
      blocks: [
        {
          type: "text",
          text: r`Antes de gastar tempo iterando ou escolhendo um deslocamento $\sigma$, ajuda muito saber **em que região** os autovalores moram — ou garantir na hora se a matriz é inversível (ou seja, se $0$ não pode ser autovalor). O **Teorema dos Discos de Gershgorin** faz isso de graça, olhando só para as entradas da matriz.`,
        },
        {
          type: "intuition",
          title: "Perturbando uma matriz diagonal",
          text: r`Se $A$ fosse puramente diagonal, os autovalores estariam exatamente nos elementos da diagonal $a_{ii}$. Quando ligamos os elementos fora da diagonal, eles "empurram" cada autovalor para longe de $a_{ii}$, mas a soma dos módulos fora da diagonal na linha $i$ dá o **alcance máximo** desse empurrão.`,
        },
        {
          type: "formula",
          title: "Teorema de Gershgorin",
          text: r`Para cada linha $i=1,\dots,n$ de $A$, defina o disco no plano complexo:
$$D_i = \big\{z\in\mathbb C : |z - a_{ii}| \le R_i\big\},\qquad \text{com centro } a_{ii} \text{ e raio } R_i = \sum_{j\ne i} |a_{ij}|.$$
**Todo autovalor de $A$ pertence à união desses $n$ discos.** (Se $A$ for simétrica real, todos os autovalores são reais e cada disco vira o intervalo real $[a_{ii}-R_i,\ a_{ii}+R_i]$.)`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Localizando autovalores e checando invertibilidade",
          open: true,
          statement: r`Encontre os intervalos de Gershgorin da matriz simétrica $A=${m([6, 1, 0], [1, 4, 1], [0, 1, 3])}$ e diga se ela é garantidamente inversível.`,
          understand: r`Como $A$ é simétrica, seus autovalores são reais e os discos de Gershgorin viram intervalos $[a_{ii}-R_i,\ a_{ii}+R_i]$. Se nenhum intervalo contiver o $0$, nenhum autovalor pode ser $0$, logo $A$ é inversível!`,
          steps: [
            r`**Linha 1:** centro $a_{11}=6$, raio $R_1=|1|+|0|=1 \implies$ intervalo $[6-1,\ 6+1]=[5, 7]$.`,
            r`**Linha 2:** centro $a_{22}=4$, raio $R_2=|1|+|1|=2 \implies$ intervalo $[4-2,\ 4+2]=[2, 6]$.`,
            r`**Linha 3:** centro $a_{33}=3$, raio $R_3=|0|+|1|=1 \implies$ intervalo $[3-1,\ 3+1]=[2, 4]$.`,
            r`**Analise a união:** todos os autovalores estão contidos em $[2, 7]$. Como $0 \notin [2, 7]$, nenhum autovalor pode valer zero (e todos são positivos!), garantindo que $A$ é **inversível**.`,
          ],
          answer: r`Intervalos $[5,7]$, $[2,6]$ e $[2,4]$ (união $[2,7]$); $A$ é inversível`,
          takeaway: r`Se uma matriz é estritamente diagonalmente dominante ($|a_{ii}| > R_i$ em toda linha), o zero fica fora de **todos** os discos de Gershgorin — por isso ela é sempre inversível!`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual autovalor o método da potência encontra?`, r`O que cresce mais rápido.`, [r`O de maior módulo.`], r`O dominante (maior $|\lambda|$)`),
      ex(r`Um passo da potência em $${m([2, 1], [1, 2])}$ com $x_0=(1,0)$, normalizando pela maior coordenada.`, r`$Ax_0$.`, [r`$(2,1)\to(1;0{,}5)$.`], r`$(1;\ 0{,}5)$, estimativa $2$`),
      ex(r`Discos de Gershgorin de $${m([4, 1], [2, -3])}$.`, r`Centro na diagonal, raio fora dela.`, [r`$|z-4|\le1$ e $|z+3|\le2$.`], r`Centros $4$ e $-3$, raios $1$ e $2$`),
      ex(r`Quociente de Rayleigh de $x=(1,1)$ em $${m([2, 1], [1, 2])}$.`, r`$\frac{x^TAx}{x^Tx}$.`, [r`$Ax=(3,3)$; $\frac{6}{2}$.`], r`$3$`),
      ex(r`O que a potência inversa encontra?`, r`Os autovalores de $A^{-1}$ são $\frac1\lambda$.`, [r`O maior $\frac1{|\lambda|}$ é o menor $|\lambda|$.`], r`O autovalor de menor módulo`),
    ],
    [
      ex(r`Segundo passo da potência a partir de $(1;0{,}5)$.`, r`$A(1;0{,}5)$.`, [r`$(2{,}5;2)\to(1;0{,}8)$.`], r`$(1;\ 0{,}8)$, estimativa $2{,}5$`),
      ex(r`Terceiro passo.`, r`$A(1;0{,}8)$.`, [r`$(2{,}8;2{,}6)\to(1;0{,}9286)$.`], r`Estimativa $2{,}8$`),
      ex(r`Quociente de Rayleigh de $(1;0{,}8)$.`, r`$Ax=(2{,}8;2{,}6)$.`, [r`$\frac{2{,}8+2{,}08}{1+0{,}64}=\frac{4{,}88}{1{,}64}$.`], r`$\approx2{,}976$ (melhor que $2{,}8$)`),
      ex(r`Com que razão converge a potência em $${m([2, 1], [1, 2])}$?`, r`$\left|\frac{\lambda_2}{\lambda_1}\right|$.`, [r`$\frac13$.`], r`O erro cai cerca de $3\times$ por passo`),
      ex(r`Gershgorin de $${m([5, 1, 0], [1, 3, 1], [0, 1, 1])}$.`, r`Simétrica: intervalos.`, [r`$[4,6]$, $[1,5]$, $[0,2]$.`], r`Todos os autovalores estão em $[0,6]$`),
    ],
    [
      ex(r`Potência em $${m([3, 1], [0, 1])}$ com $x_0=(1,1)$: dois passos.`, r`Normalize pela maior coordenada.`, [r`$(4,1)\to(1;0{,}25)$; $(3{,}25;0{,}25)\to(1;0{,}077)$.`], r`Estimativas $4$; $3{,}25$, indo para $\lambda=3$ e $(1,0)$`),
      ex(r`Em $${m([2, 1], [1, 2])}$, use o deslocamento $\sigma=3$ para achar o outro autovalor.`, r`Potência em $B=A-3I$.`, [r`$B=${m([-1, 1], [1, -1])}$ tem autovalores $0$ e $-2$; o dominante é $-2$.`, r`$\lambda=-2+3$.`], r`$\lambda=1$`),
      ex(r`Para que serve a potência inversa com deslocamento $\sigma$?`, r`Autovalores de $(A-\sigma I)^{-1}$.`, [r`São $\frac1{\lambda-\sigma}$, maior quando $\lambda$ está perto de $\sigma$.`], r`Acha o autovalor mais próximo de $\sigma$`),
      ex(r`Explique a deflação.`, r`Tire o autovalor já achado.`, [r`Depois de achar $\lambda_1$ e $v_1$, modifica-se $A$ (por exemplo, $A-\lambda_1v_1v_1^T$ no caso simétrico com $v_1$ unitário) para que o próximo dominante seja $\lambda_2$.`], r`Remove $\lambda_1$ para achar os seguintes`),
      ex(r`Use Gershgorin para mostrar que $${m([10, 1, 1], [1, 8, 1], [1, 1, 5])}$ é inversível.`, r`Algum disco contém o zero?`, [r`Discos: $[8,12]$, $[6,10]$, $[3,7]$.`], r`Nenhum contém $0$: é inversível`),
    ],
    [
      ex(r`Potência em $${m([2, 1], [1, 2])}$ começando em $x_0=(1,-1)$. O que acontece?`, r`$x_0$ é autovetor.`, [r`$Ax_0=(1,-1)$: fica parado em $\lambda=1$.`], r`Não acha o dominante: $x_0$ não tem componente em $(1,1)$`),
      ex(r`Por que o quociente de Rayleigh é uma estimativa tão boa (em matrizes simétricas)?`, r`Erro ao quadrado.`, [r`Se o vetor tem erro $\varepsilon$, o quociente tem erro da ordem de $\varepsilon^2$.`], r`O erro do autovalor é quadrático no erro do vetor`),
      ex(r`Um passo de potência inversa em $${m([2, 1], [1, 2])}$ com $x_0=(1,0)$.`, r`Resolva $Ay=x_0$.`, [r`$A^{-1}=\frac13${m([2, -1], [-1, 2])}$, $y=\left(\frac23,-\frac13\right)\to(1;-0{,}5)$.`], r`Vai para $(1,-1)$, do autovalor $1$`),
      ex(r`O método da potência funciona com autovalores dominantes complexos conjugados?`, r`Mesmo módulo.`, [r`Há dois autovalores de mesmo módulo e o vetor gira, sem convergir.`], r`Não converge`),
      ex(r`Qual o método usado na prática para calcular todos os autovalores?`, r`Fatorações sucessivas.`, [r`O algoritmo QR: $A_k=Q_kR_k$, $A_{k+1}=R_kQ_k$, que converge para uma forma triangular.`], r`O algoritmo QR`),
    ],
  ],
  moreTopics: [],
};
