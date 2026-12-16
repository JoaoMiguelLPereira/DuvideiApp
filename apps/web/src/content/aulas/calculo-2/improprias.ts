import type { Lesson } from "../types";

const r = String.raw;

export const improprias: Lesson = {
  slug: "integrais-improprias-e-aplicacoes",
  title: "Integrais impróprias e aplicações",
  summary: "Integrais até o infinito, funções que explodem, volumes e comprimentos.",
  goals: [
    "Calcular integrais com limite infinito ou função ilimitada",
    "Decidir convergência por comparação",
    "Calcular volumes pelo método das cascas",
    "Calcular o comprimento de uma curva",
  ],
  sections: [
    {
      id: "limite-infinito",
      title: "Até o infinito",
      blocks: [
        {
          type: "text",
          text: r`Até aqui, todas as integrais definidas que você calculou tinham dois limites finitos, $a$ e $b$, e uma função bem comportada no intervalo. Mas o que acontece quando a região se estende sem fim até $+\infty$ ou $-\infty$? A área pode ser infinita — ou, surpreendentemente, **caber em um número finito**. Chamamos essas integrais de **integrais impróprias (de Tipo I)**.`,
        },
        {
          type: "intuition",
          title: "Como somar até o infinito sem chutar?",
          text: r`Não podemos "substituir $x=\infty$" na primitiva, porque $\infty$ não é número. A saída elegante do Cálculo é **cortar a região em um número finito $t$**, calcular a área normal de $a$ até $t$ e depois observar o que acontece quando empurramos essa parede $t$ cada vez mais para a direita ($t\to\infty$).`,
        },
        {
          type: "formula",
          title: "Definição de integral imprópria com limites infinitos",
          text: r`$$\int_a^{\infty}f(x)\,dx=\lim_{t\to\infty}\int_a^t f(x)\,dx,\qquad \int_{-\infty}^{b}f(x)\,dx=\lim_{t\to-\infty}\int_t^b f(x)\,dx$$
Se o limite existir e for um número real finito, dizemos que a integral **converge** (e seu valor é o resultado do limite). Caso contrário (dá $\pm\infty$ ou não existe), dizemos que ela **diverge**.`,
        },
        {
          type: "text",
          text: r`Quando os **dois** extremos são infinitos ($\int_{-\infty}^{\infty}f(x)\,dx$), escolha um ponto intermediário qualquer $c$ (geralmente $c=0$) e quebre em duas integrais:
$$\int_{-\infty}^{\infty}f(x)\,dx=\int_{-\infty}^{c}f(x)\,dx+\int_{c}^{\infty}f(x)\,dx$$
A integral inteira só **converge** se **ambas** as partes convergirem separadamente.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curvas 1 sobre x e 1 sobre x ao quadrado para x maior que 1, com a área sob 1 sobre x ao quadrado pintada.",
            caption: "As duas curvas tendem a zero, mas só a área sob 1/x² é finita.",
            x: [0, 6],
            y: [-0.2, 1.5],
            curves: [
              { f: (x) => (x > 0.3 ? 1 / x : NaN), label: "y = 1/x (diverge)", color: 2, dashed: true },
              { f: (x) => (x > 0.3 ? 1 / (x * x) : NaN), label: "y = 1/x² (converge)", color: 1 },
            ],
            area: { top: (x) => 1 / (x * x), bottom: () => 0, from: 1, to: 6 },
          },
        },
        {
          type: "intuition",
          title: "Por que 1/x diverge, mas 1/x² converge?",
          text: r`Olhe para o gráfico acima: tanto $\frac{1}{x}$ quanto $\frac{1}{x^2}$ vão para zero quando $x\to\infty$. Só que **ir para zero não basta**! A curva $\frac{1}{x}$ desce devagar demais, deixando uma cauda grossa cuja área cresce sem parar ($\ln t \to \infty$). Já $\frac{1}{x^2}$ cai rápido o bastante para que os novos pedacinhos de área somados lá na frente fiquem minúsculos e estabilizem em $1$.`,
        },
        {
          type: "formula",
          title: "As p-integrais em [1, ∞) — referência obrigatória",
          text: r`$$\int_1^\infty\frac{dx}{x^p}\ \begin{cases}\text{converge e vale }\dfrac{1}{p-1},&\text{se }p>1\\[6pt]\text{diverge},&\text{se }p\le 1\end{cases}$$`,
        },
        {
          type: "recipe",
          title: "Roteiro para calcular integrais até o infinito",
          steps: [
            r`Troque $\infty$ (ou $-\infty$) por uma variável auxiliar $t$ e escreva $\displaystyle\lim_{t\to\infty}$ na frente da integral.`,
            r`Calcule a integral definida de $a$ até $t$ normalmente (achando a primitiva e aplicando o Teorema Fundamental do Cálculo).`,
            r`Resolva o limite quando $t\to\infty$ (usando L'Hôpital se aparecer indeterminação como $\frac{\infty}{\infty}$ ou $0\cdot\infty$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando uma área infinita que cabe em 1",
          open: true,
          statement: r`Decida se $\displaystyle\int_1^\infty\frac{dx}{x^2}$ converge e, em caso positivo, calcule o seu valor.`,
          understand: r`O intervalo $[1,\infty)$ vai até o infinito, então não podemos substituir $\infty$ direto. Vamos integrar de $1$ até um corte $t$ e depois fazer $t\to\infty$.`,
          steps: [
            r`**Reescreva como limite:** $$\int_1^\infty\frac{dx}{x^2}=\lim_{t\to\infty}\int_1^t x^{-2}\,dx.$$`,
            r`**Calcule a integral definida até $t$:** uma primitiva de $x^{-2}$ é $\dfrac{x^{-1}}{-1}=-\dfrac{1}{x}$. Aplicando os extremos $1$ e $t$: $$\int_1^t x^{-2}\,dx=\left[-\frac{1}{x}\right]_1^t=-\frac{1}{t}-\left(-\frac{1}{1}\right)=1-\frac{1}{t}.$$`,
            r`**Tome o limite com $t\to\infty$:** como $\dfrac{1}{t}\to 0$ quando $t$ cresce sem parar, temos $$\lim_{t\to\infty}\left(1-\frac{1}{t}\right)=1-0=1.$$`,
          ],
          answer: r`$1$ (converge)`,
          takeaway: r`Esse é o marco $p=2>1$ das $p$-integrais: a cauda de $\frac{1}{x^2}$ tem área exatamente igual a $1$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Limite em −∞ com exponencial",
          open: true,
          statement: r`Calcule $\displaystyle\int_{-\infty}^{0} e^{3x}\,dx$.`,
          understand: r`Aqui o extremo problemático é $-\infty$. Trocamos $-\infty$ por $t$ e fazemos $t\to -\infty$ depois de integrar.`,
          steps: [
            r`**Escreva com limite lateral para $-\infty$:** $$\int_{-\infty}^{0}e^{3x}\,dx=\lim_{t\to-\infty}\int_t^0 e^{3x}\,dx.$$`,
            r`**Integre e aplique os extremos:** a primitiva de $e^{3x}$ é $\dfrac{e^{3x}}{3}$. Logo: $$\left[\frac{e^{3x}}{3}\right]_t^0=\frac{e^0}{3}-\frac{e^{3t}}{3}=\frac{1-e^{3t}}{3}.$$`,
            r`**Analise $t\to-\infty$:** quando $t\to-\infty$, o expoente $3t$ também vai para $-\infty$, então $e^{3t}\to 0$. Assim, $$\lim_{t\to-\infty}\frac{1-e^{3t}}{3}=\frac{1-0}{3}=\frac{1}{3}.$$`,
          ],
          answer: r`$\dfrac{1}{3}$ (converge)`,
          pitfalls: [
            r`Confundir $e^{3t}$ quando $t\to-\infty$: como $t$ é negativo, $3t\to-\infty$ e a exponencial zera (não vai para $+\infty$).`,
          ],
        },
        {
          type: "warning",
          text: r`Em $\displaystyle\int_{-\infty}^{\infty}f(x)\,dx$, **nunca** calcule $\displaystyle\lim_{t\to\infty}\int_{-t}^{t}f(x)\,dx$ direto! Para $f(x)=x$, a integral de $-t$ até $t$ dá sempre $0$ por simetria, mas $\int_0^\infty x\,dx=\infty$ e $\int_{-\infty}^0 x\,dx=-\infty$ divergem. Você precisa dividir em um ponto (ex.: $0$) e exigir que os dois lados convirjam.`,
        },
        {
          type: "checkpoint",
          question: r`Sem calcular a primitiva inteira, o que acontece com $\displaystyle\int_1^\infty\frac{dx}{\sqrt[3]{x}}$?`,
          options: [
            {
              label: r`Converge, porque $\dfrac{1}{\sqrt[3]{x}}\to 0$ quando $x\to\infty$`,
              feedback: r`Cuidado! Ir para zero é condição necessária, mas não garante convergência (basta lembrar de $\frac{1}{x}$). Aqui $\sqrt[3]{x}=x^{1/3}$, então $p=\frac{1}{3}\le 1$.`,
            },
            {
              label: r`Diverge, porque é uma $p$-integral com $p=\dfrac{1}{3}\le 1$`,
              correct: true,
              feedback: r`Exato! Como $\frac{1}{\sqrt[3]{x}}=\frac{1}{x^{1/3}}$, temos $p=\frac{1}{3}<1$, logo a integral diverge (a primitiva $\frac{3}{2}x^{2/3}$ vai para $+\infty$).`,
            },
            {
              label: r`Converge para $\dfrac{3}{2}$`,
              feedback: r`Não se confunda: $\frac{3}{2}$ é o valor de $\int_0^1 \frac{dx}{\sqrt[3]{x}}$! De $1$ até $\infty$, o termo $t^{2/3}$ explode para $+\infty$.`,
            },
          ],
        },
      ],
    },
    {
      id: "funcao-ilimitada",
      title: "Quando a função explode",
      blocks: [
        {
          type: "text",
          text: r`Nem toda integral imprópria vai até o infinito. Às vezes o intervalo $[a,b]$ é totalmente finito, mas $f(x)$ tem uma **assíntota vertical** — isto é, $|f(x)|\to\infty$ em alguma extremidade ou até em um ponto escondido *no meio* do intervalo. Esse é o **Tipo II** de integral imprópria.`,
        },
        {
          type: "formula",
          title: "Definição para integrando ilimitado",
          text: r`1. **Explode em $a$:** $\displaystyle\int_a^b f(x)\,dx=\lim_{s\to a^+}\int_s^b f(x)\,dx$.
2. **Explode em $b$:** $\displaystyle\int_a^b f(x)\,dx=\lim_{s\to b^-}\int_a^s f(x)\,dx$.
3. **Explode em $c\in(a,b)$ (no meio):** separe em $\displaystyle\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx$. A integral só converge se **ambas** convergirem.`,
        },
        {
          type: "warning",
          text: r`**Armadilha clássica de prova:** olhe sempre para o denominador antes de sair integrando! Se você calcular $\displaystyle\int_{-1}^{1}\frac{dx}{x^2}$ aplicando $\left[-\frac{1}{x}\right]_{-1}^{1}=-1-1=-2$, o resultado parece finito, mas é **completamente errado** (uma função positiva jamais teria área negativa!). Como $\frac{1}{x^2}$ explode em $x=0\in[-1,1]$, é obrigatório quebrar em $[-1,0]$ e $[0,1]$ — e os dois pedaços divergem para $+\infty$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Assíntota vertical na extremidade",
          open: true,
          statement: r`Calcule $\displaystyle\int_0^1\frac{dx}{\sqrt{x}}$.`,
          understand: r`Em $x=0$, o denominador zera e $\frac{1}{\sqrt{x}}\to+\infty$. Portanto, $x=0$ é o ponto problemático: substituímos $0$ por $s$ e aproximamos pela direita ($s\to 0^+$).`,
          steps: [
            r`**Substitua o ponto onde explode por $s\to 0^+$:** $$\int_0^1\frac{dx}{\sqrt{x}}=\lim_{s\to 0^+}\int_s^1 x^{-1/2}\,dx.$$`,
            r`**Encontre a primitiva e aplique os limites:** a primitiva de $x^{-1/2}$ é $\dfrac{x^{1/2}}{1/2}=2\sqrt{x}$. Então: $$\int_s^1 x^{-1/2}\,dx=\left[2\sqrt{x}\right]_s^1=2\sqrt{1}-2\sqrt{s}=2-2\sqrt{s}.$$`,
            r`**Calcule o limite lateral:** quando $s\to 0^+$, $\sqrt{s}\to 0$, logo $$\lim_{s\to 0^+}(2-2\sqrt{s})=2-0=2.$$`,
          ],
          answer: r`$2$ (converge)`,
          takeaway: r`Apesar de o gráfico encostar no eixo $y$ subindo para o infinito, o pico afina rápido o bastante para a área fechar em $2$.`,
        },
        {
          type: "compare",
          title: "Não confunda os dois tipos de p-integral!",
          left: {
            label: "Cauda infinita: ∫₁^∞ dx / xᵖ",
            tone: "neutral",
            items: [
              r`**Converge se $p > 1$** (ex.: $1/x^2$ converge).`,
              r`**Diverge se $p \le 1$** (ex.: $1/\sqrt{x}$ diverge).`,
              r`Lógica: para $x$ grande, expoente maior derruba a curva mais rápido.`,
            ],
          },
          right: {
            label: "Pico no zero: ∫₀¹ dx / xᵖ",
            tone: "neutral",
            items: [
              r`**Converge se $p < 1$** (ex.: $1/\sqrt{x}$ converge).`,
              r`**Diverge se $p \ge 1$** (ex.: $1/x^2$ diverge).`,
              r`Lógica: perto de $x=0$, expoente menor explode mais devagar.`,
            ],
          },
        },
        {
          type: "text",
          text: r`Muitas vezes, na prova, a questão **não pede o valor exato** da integral — até porque nem sempre existe primitiva elementar. Ela pede apenas: *"esta integral converge ou diverge?"*. Para isso, usamos o **Teste da Comparação**.`,
        },
        {
          type: "intuition",
          title: "A lógica do teto finito e do piso infinito",
          text: r`Imagine duas funções não negativas, com $0 \le f(x) \le g(x)$ (ou seja, o gráfico de $f$ está sempre **abaixo** do gráfico de $g$). Se a área debaixo da curva de cima ($g$) já for finita, a área debaixo de $f$ fica espremida entre $0$ e esse teto finito, então **também converge**. Por outro lado, se a área debaixo da curva de baixo ($f$) já for infinita, a de cima ($g$) é ainda maior, então **também diverge**.`,
        },
        {
          type: "formula",
          title: "Teste da comparação",
          text: r`Se $0\le f(x)\le g(x)$ no intervalo considerado:
- Se $\displaystyle\int g(x)\,dx$ **converge**, então $\displaystyle\int f(x)\,dx$ **converge**.
- Se $\displaystyle\int f(x)\,dx$ **diverge**, então $\displaystyle\int g(x)\,dx$ **diverge**.`,
        },
        {
          type: "compare",
          title: "Quando a comparação decide vs. Quando NÃO conclui nada",
          left: {
            label: "Funciona (conclusão garantida)",
            tone: "good",
            items: [
              r`Menor ou igual a uma que **converge** $\implies$ **converge**.`,
              r`Maior ou igual a uma que **diverge** $\implies$ **diverge**.`,
            ],
          },
          right: {
            label: "Inconclusivo (não cai nessa!)",
            tone: "bad",
            items: [
              r`Menor que uma que **diverge** (ex.: $0 \le f(x) \le \frac{1}{x}$): ser menor que $\infty$ pode ser finito ou infinito.`,
              r`Maior que uma que **converge** (ex.: $f(x) \ge \frac{1}{x^2}$): ser maior que um número finito não garante que pare de crescer.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Decidindo convergência por comparação",
          open: true,
          statement: r`Decida se $\displaystyle\int_1^\infty\frac{dx}{x^2+e^x}$ converge ou diverge.`,
          understand: r`Não sabemos achar uma primitiva elementar de $\frac{1}{x^2+e^x}$, e o enunciado só pede convergência. Como o denominador é grande ($x^2+e^x > x^2$), vamos limitar essa fração por cima usando $\frac{1}{x^2}$, cuja integral nós já conhecemos.`,
          steps: [
            r`**Garanta que a função é não negativa:** para todo $x\ge 1$, tanto $x^2$ quanto $e^x$ são positivos, então $\dfrac{1}{x^2+e^x}>0$.`,
            r`**Aumente a fração diminuindo o denominador:** como $e^x > 0$, temos $x^2+e^x > x^2$. Invertendo a desigualdade (fração com denominador menor fica **maior**): $$0 < \frac{1}{x^2+e^x} < \frac{1}{x^2} \quad \text{para todo } x\ge 1.$$`,
            r`**Aplique a comparação:** sabemos que $\displaystyle\int_1^\infty\frac{dx}{x^2}$ **converge** (é uma $p$-integral com $p=2>1$). Como nossa integral é positiva e menor que uma integral convergente, pelo Teste da Comparação ela também **converge**.`,
          ],
          answer: r`Converge`,
          pitfalls: [
            r`Inverter o sentido da desigualdade ao passar para o denominador: se $A > B > 0$, então $\frac{1}{A} < \frac{1}{B}$ (não maior!).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Sabemos que $0 \le f(x) \le \dfrac{1}{x}$ para todo $x\ge 1$. O que podemos concluir sobre $\displaystyle\int_1^\infty f(x)\,dx$?`,
          options: [
            {
              label: r`Nada: a integral pode convergir ou divergir`,
              correct: true,
              feedback: r`Isso mesmo! Como $\int_1^\infty \frac{1}{x}\,dx$ diverge, saber que $f(x)$ está abaixo dela não resolve: $f(x)=\frac{1}{x^2}$ converge e $f(x)=\frac{1}{2x}$ diverge, e ambas obedecem $0\le f(x)\le\frac{1}{x}$.`,
            },
            {
              label: r`Diverge, porque $\displaystyle\int_1^\infty\frac{dx}{x}$ diverge`,
              feedback: r`Cuidado com a direção da desigualdade: só podemos concluir divergência se $f(x)$ for **maior ou igual** a uma função cuja integral diverge.`,
            },
            {
              label: r`Converge, porque $f(x)$ está limitada por cima`,
              feedback: r`Estar abaixo de $\frac{1}{x}$ não garante área finita, justamente porque a própria área sob $\frac{1}{x}$ é infinita.`,
            },
          ],
        },
      ],
    },
    {
      id: "volumes-por-cascas",
      title: "Volumes pelo método das cascas",
      blocks: [
        {
          type: "text",
          text: r`Quando você gira uma região sob $y=f(x)$ em torno do eixo $x$, fatiar perpendicularmente ao eixo dá **discos** ($\pi\int f(x)^2\,dx$). Mas e quando o giro é em torno do **eixo $y$**? Se você tentar usar discos/arruelas, terá de fatiar na horizontal e inverter $y=f(x)$ para $x=g(y)$ — o que muitas vezes é trabalhoso ou até impossível algebricamente. O **método das cascas cilíndricas** resolve isso mantendo a integral em $x$.`,
        },
        {
          type: "intuition",
          title: "Descasque o sólido como um rolo de papel",
          text: r`Em vez de fatiar na horizontal, corte a região em tirinhas verticais de largura $dx$ na posição $x$. Ao girar em torno do eixo $y$, cada tirinha descreve um **cilindro oco bem fino** (uma casca), de raio $x$ e altura $f(x)$. Agora imagine passar uma tesoura na vertical e abrir essa casca sobre a mesa: ela vira uma placa retangular fininha de **comprimento $2\pi x$** (a circunferência da base), **altura $f(x)$** e **espessura $dx$**. O volume dessa casca é $dV = 2\pi x\,f(x)\,dx$.`,
        },
        {
          type: "formula",
          title: "Método das cascas cilíndricas em torno do eixo y",
          text: r`Para $0\le a<b$ e $f(x)\ge 0$ girando em torno do eixo $y$:
$$V=2\pi\int_a^b x\,f(x)\,dx$$
De forma mais geral, para qualquer eixo vertical $x=c$ e região entre $y_{\text{topo}}(x)$ e $y_{\text{base}}(x)$:
$$V=2\pi\int_a^b (\text{raio})\cdot(\text{altura})\,dx = 2\pi\int_a^b |x-c|\bigl(y_{\text{topo}}(x)-y_{\text{base}}(x)\bigr)\,dx$$`,
        },
        {
          type: "compare",
          title: "Discos/Arruelas vs. Cascas Cilíndricas",
          left: {
            label: "Discos / Arruelas",
            tone: "neutral",
            items: [
              r`Fatia **perpendicular** ao eixo de rotação.`,
              r`Giro no eixo $x$ $\implies$ integral em $dx$ ($\pi\int f(x)^2\,dx$).`,
              r`Giro no eixo $y$ $\implies$ exige isolar $x=g(y)$ (integral em $dy$).`,
            ],
          },
          right: {
            label: "Cascas Cilíndricas",
            tone: "neutral",
            items: [
              r`Fatia **paralela** ao eixo de rotação.`,
              r`Giro no eixo $y$ $\implies$ mantém a integral em $dx$ ($2\pi\int x f(x)\,dx$).`,
              r`Ideal quando $y=f(x)$ é fácil, mas isolar $x$ é ruim ou impossível.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Região sob y = x² em torno do eixo y",
          open: true,
          statement: r`A região sob $y=x^2$, para $0\le x\le 1$, gira em torno do eixo $y$. Calcule o volume do sólido gerado.`,
          understand: r`A região é dada em função de $x$, e o giro é em torno do eixo $y$ (eixo vertical). Usando cascas cilíndricas, fatiando na vertical, integramos diretamente em $dx$ sem precisar inverter $y=x^2$.`,
          steps: [
            r`**Identifique raio e altura de uma casca na posição $x\in[0,1]$:** como o eixo de rotação é $x=0$ (eixo $y$), o raio é a distância de $x$ até $0$, ou seja, $\text{raio}=x$. A altura é dada pela curva superior menos o eixo $x$: $\text{altura}=x^2-0=x^2$.`,
            r`**Monte a integral das cascas:** $$V=2\pi\int_0^1 x\cdot x^2\,dx = 2\pi\int_0^1 x^3\,dx.$$`,
            r`**Calcule a integral:** $$V=2\pi\left[\frac{x^4}{4}\right]_0^1=2\pi\left(\frac{1}{4}-0\right)=\frac{\pi}{2}.$$`,
          ],
          answer: r`$\dfrac{\pi}{2}$`,
          takeaway: r`Note que o fator $x$ do raio aumentou o grau do polinômio de $x^2$ para $x^3$, tornando a integral imediata.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 6 — Onde discos travam e cascas brilham",
          open: true,
          statement: r`Calcule o volume obtido ao girar a região sob $y=e^{-x^2}$, de $x=0$ a $x=1$, em torno do eixo $y$.`,
          understand: r`Por discos, precisaríamos integrar em $y$ e enfrentar $x=\sqrt{-\ln y}$, além de a integral $\int e^{-x^2}\,dx$ não ter primitiva elementar! Mas pelas cascas, o fator $x$ do raio ($2\pi x e^{-x^2}$) aparece de presente e permite uma substituição simples.`,
          steps: [
            r`**Monte a integral com raio $x$ e altura $e^{-x^2}$:** $$V=2\pi\int_0^1 x\,e^{-x^2}\,dx.$$`,
            r`**Faça a substituição $u=-x^2$:** então $du=-2x\,dx \implies 2x\,dx=-du$. Trocando os extremos: para $x=0$, $u=0$; para $x=1$, $u=-1$.`,
            r`**Integre em $u$:** $$V=\pi\int_0^1 e^{-x^2}(2x\,dx)=\pi\int_0^{-1} e^u(-du)=\pi\int_{-1}^0 e^u\,du=\pi\left[e^u\right]_{-1}^0=\pi(1-e^{-1}).$$`,
          ],
          answer: r`$\pi\left(1-\dfrac{1}{e}\right)$`,
          takeaway: r`Sempre que aparecer $e^{-x^2}$ ou $\sen(x^2)$ girando em torno do eixo $y$, pense imediatamente em cascas: o $x$ da circunferência $2\pi x$ destrava a substituição $u=x^2$.`,
        },
        {
          type: "warning",
          text: r`Dois erros muito comuns em cascas: trocar **$2\pi$** por $\pi$ (o fator aqui é $2\pi$, da circunferência, e a altura não vai ao quadrado!), e esquecer que, se o eixo de rotação for $x=-1$ ou $x=2$, o raio deixa de ser $x$ e passa a ser a distância $|x-c|$ até o eixo.`,
        },
        {
          type: "checkpoint",
          question: r`A região entre $y=f(x)\ge 0$ e o eixo $x$, para $1\le x\le 3$, gira em torno do eixo $y$. Qual integral calcula esse volume pelo método das cascas?`,
          options: [
            {
              label: r`$\pi\displaystyle\int_1^3 \bigl[f(x)\bigr]^2\,dx$`,
              feedback: r`Cuidado: essa é a fórmula dos **discos** para rotação em torno do eixo $x$, não do eixo $y$.`,
            },
            {
              label: r`$2\pi\displaystyle\int_1^3 x\,f(x)\,dx$`,
              correct: true,
              feedback: r`Perfeito! Cada casca cilíndrica em $x\in[1,3]$ tem circunferência $2\pi x$, altura $f(x)$ e espessura $dx$.`,
            },
            {
              label: r`$2\pi\displaystyle\int_1^3 f(x)\,dx$`,
              feedback: r`Faltou o raio $x$ da casca cilíndrica! Sem o $x$, você estaria integrando $2\pi\cdot\text{altura}$, o que nem tem dimensão de volume.`,
            },
          ],
        },
      ],
    },
    {
      id: "comprimento",
      title: "Comprimento de curva",
      blocks: [
        {
          type: "text",
          text: r`A integral definida não mede apenas áreas e volumes: ela também mede o **comprimento real de uma curva** (como o tamanho de um cabo suspenso entre dois postes ou a distância percorrida ao longo de uma pista curva) entre $x=a$ e $x=b$.`,
        },
        {
          type: "intuition",
          title: "De onde sai a fórmula? É só Pitágoras!",
          text: r`Dê um zoom bem forte em um pedacinho minúsculo do gráfico de $y=f(x)$. Como a curva é suave, esse pedacinho parece quase uma linha reta — a **hipotenusa** de um triângulo retângulo bem pequeno de cateto horizontal $dx$ e cateto vertical $dy = f'(x)\,dx$. Pelo Teorema de Pitágoras, o comprimento desse pedaço é:
$$ds = \sqrt{(dx)^2+(dy)^2} = \sqrt{(dx)^2 + \bigl(f'(x)\,dx\bigr)^2} = \sqrt{1+f'(x)^2}\,dx.$$
Somando todos esses pedacinhos de $a$ até $b$, surge a integral do comprimento de arco.`,
        },
        {
          type: "formula",
          title: "Comprimento de arco",
          text: r`Para $y=f(x)$ com derivada contínua em $[a,b]$:
$$L=\int_a^b\sqrt{1+f'(x)^2}\,dx$$
Se for mais fácil escrever a curva como $x=g(y)$ para $y\in[c,d]$, a fórmula é totalmente simétrica:
$$L=\int_c^d\sqrt{1+g'(y)^2}\,dy$$`,
        },
        {
          type: "recipe",
          title: "Como resolver sem se perder na raiz",
          steps: [
            r`Calcule a derivada $f'(x)$ com atenção.`,
            r`Eleve ao quadrado e some $1$, montando $1+f'(x)^2$. **Simplifique tudo antes de colocar debaixo da raiz!**`,
            r`Procure identificar um **quadrado perfeito** do tipo $(A+B)^2$ ou um fator comum para eliminar a raiz quadrada.`,
            r`Integre de $a$ até $b$ (com cuidado para garantir que $\sqrt{u^2}=|u|=u$ no sinal correto dentro de $[a,b]$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 7 — O truque clássico do quadrado perfeito",
          open: true,
          statement: r`Calcule o comprimento da curva $y=\dfrac{x^3}{6}+\dfrac{1}{2x}$ entre $x=1$ e $x=2$.`,
          understand: r`À primeira vista essa função parece estranha, mas ela foi montada de propósito para que $1+f'(x)^2$ vire um quadrado perfeito e elimine a raiz quadrada. O segredo é expandir $f'(x)^2$ com calma e observar o termo do meio.`,
          steps: [
            r`**Derive $f(x)=\dfrac{1}{6}x^3+\dfrac{1}{2}x^{-1}$:** $$f'(x)=\frac{3x^2}{6}-\frac{1}{2}x^{-2}=\frac{x^2}{2}-\frac{1}{2x^2}.$$`,
            r`**Calcule $1+f'(x)^2$ expandindo o quadrado:** note que no termo cruzado $2\cdot\frac{x^2}{2}\cdot\frac{1}{2x^2}$, o $x^2$ corta! $$f'(x)^2=\left(\frac{x^2}{2}-\frac{1}{2x^2}\right)^2=\frac{x^4}{4}-2\cdot\frac{x^2}{2}\cdot\frac{1}{2x^2}+\frac{1}{4x^4}=\frac{x^4}{4}-\frac{1}{2}+\frac{1}{4x^4}.$$ Agora some $1$: $$1+f'(x)^2 = \frac{x^4}{4}+\left(1-\frac{1}{2}\right)+\frac{1}{4x^4} = \frac{x^4}{4}+\frac{1}{2}+\frac{1}{4x^4}.$$`,
            r`**Fatore de volta como quadrado perfeito:** trocar $-\frac{1}{2}$ por $+\frac{1}{2}$ muda o sinal do meio de $-$ para $+$: $$1+f'(x)^2 = \left(\frac{x^2}{2}+\frac{1}{2x^2}\right)^2.$$ Como $\frac{x^2}{2}+\frac{1}{2x^2}>0$ em $[1,2]$, a raiz cancela exatamente: $$\sqrt{1+f'(x)^2}=\frac{x^2}{2}+\frac{1}{2x^2}.$$`,
            r`**Integre de $1$ até $2$:** $$L=\int_1^2\left(\frac{x^2}{2}+\frac{1}{2}x^{-2}\right)dx=\left[\frac{x^3}{6}-\frac{1}{2x}\right]_1^2=\left(\frac{8}{6}-\frac{1}{4}\right)-\left(\frac{1}{6}-\frac{1}{2}\right)=\frac{7}{6}+\frac{1}{4}=\frac{17}{12}.$$`,
          ],
          answer: r`$\dfrac{17}{12}$`,
          pitfalls: [
            r`Esquecer de derivar antes de montar a integral e colocar $1+f(x)^2$ dentro da raiz em vez de $1+f'(x)^2$.`,
            r`Não reconhecer que $-\frac{1}{2}+1=+\frac{1}{2}$ transforma $(A-B)^2$ em $(A+B)^2$.`,
          ],
        },
        {
          type: "warning",
          text: r`A raiz quase sempre deixa a integral impossível na mão para curvas comuns como $y=x^2$ ou $y=\sen x$. Nos exercícios, as funções são escolhidas para $1+f'(x)^2$ virar um quadrado perfeito ou algo simples. E atenção: **jamais** separe a raiz em soma fazendo $\sqrt{1+f'(x)^2}=1+f'(x)$!`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a integral correta para o comprimento da curva $y=2x+1$ de $x=0$ até $x=3$?`,
          options: [
            {
              label: r`$\displaystyle\int_0^3 \sqrt{1+4}\,dx = 3\sqrt{5}$`,
              correct: true,
              feedback: r`Isso! Como $f'(x)=2$, temos $1+f'(x)^2=1+2^2=5$. Integrando $\sqrt{5}$ de $0$ a $3$, obtemos $3\sqrt{5}$ — exatamente a distância em linha reta entre $(0,1)$ e $(3,7)$: $\sqrt{3^2+6^2}=\sqrt{45}=3\sqrt{5}$!`,
            },
            {
              label: r`$\displaystyle\int_0^3 (1+2)\,dx = 9$`,
              feedback: r`Aqui foi cometido o erro de cortar a raiz com a soma ($\sqrt{1+2^2}\ne 1+2$). A raiz envolve toda a expressão $1+f'(x)^2$.`,
            },
            {
              label: r`$\displaystyle\int_0^3 \sqrt{1+(2x+1)^2}\,dx$`,
              feedback: r`Atenção: na fórmula do comprimento vai a **derivada** $f'(x)=2$, e não a própria função $f(x)=2x+1$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_1^\infty\frac{dx}{x^3}$.`,
        hint: r`Troque $\infty$ por $t$.`,
        steps: [r`$\left[-\dfrac1{2x^2}\right]_1^t=\dfrac12-\dfrac1{2t^2}\to\dfrac12$.`],
        answer: r`$\dfrac12$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^\infty e^{-2x}\,dx$.`,
        hint: r`Primitiva: $-\frac12e^{-2x}$.`,
        steps: [r`$\left[-\dfrac12e^{-2x}\right]_0^t=\dfrac12-\dfrac12e^{-2t}\to\dfrac12$.`],
        answer: r`$\dfrac12$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\frac{dx}{\sqrt[3]{x}}$.`,
        hint: r`$x^{-1/3}$, com limite em $0^+$.`,
        steps: [r`$\left[\dfrac32x^{2/3}\right]_s^1=\dfrac32-\dfrac32s^{2/3}\to\dfrac32$.`],
        answer: r`$\dfrac32$`,
      },
      {
        statement: r`Decida se $\displaystyle\int_1^\infty\frac{dx}{x}$ converge.`,
        hint: r`Primitiva: $\ln x$.`,
        steps: [r`$\displaystyle\int_1^t\frac{dx}x=\ln t\to\infty$.`],
        answer: r`Diverge`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^\infty xe^{-x}\,dx$.`,
        hint: r`Por partes; no fim, $te^{-t}\to0$.`,
        steps: [
          r`$\displaystyle\int_0^t xe^{-x}\,dx=\left[-xe^{-x}-e^{-x}\right]_0^t=1-te^{-t}-e^{-t}$.`,
          r`Quando $t\to\infty$, $te^{-t}\to0$ (por L'Hôpital) e $e^{-t}\to0$.`,
        ],
        answer: r`$1$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1+x^2}$.`,
        hint: r`Separe em $0$ e use $\operatorname{arctg}$.`,
        steps: [
          r`$\displaystyle\int_0^t\frac{dx}{1+x^2}=\operatorname{arctg}t\to\frac\pi2$. Por simetria, a parte negativa também dá $\frac\pi2$.`,
        ],
        answer: r`$\pi$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^2\frac{dx}{(x-1)^2}$.`,
        hint: r`Cuidado com o que acontece em $x=1$.`,
        steps: [
          r`A função explode em $x=1$, dentro do intervalo: separe em $\int_0^1+\int_1^2$.`,
          r`$\displaystyle\int_0^s\frac{dx}{(x-1)^2}=\left[-\frac{1}{x-1}\right]_0^s=-\frac1{s-1}-1\to\infty$ quando $s\to1^-$.`,
        ],
        answer: r`Diverge (a conta direta, que daria $-2$, está errada)`,
      },
    ],
    [
      {
        statement: r`Decida se $\displaystyle\int_1^\infty\frac{\sen^2x}{x^2}\,dx$ converge.`,
        hint: r`Compare com $\frac1{x^2}$.`,
        steps: [r`$0\le\dfrac{\sen^2x}{x^2}\le\dfrac1{x^2}$, e $\displaystyle\int_1^\infty\frac{dx}{x^2}$ converge ($p=2>1$).`],
        answer: r`Converge`,
      },
      {
        statement: r`A região sob $y=x^2$, de $0$ a $1$, gira em torno do eixo $x$. Compare o volume com o da rotação em torno do eixo $y$, que é $\frac\pi2$.`,
        hint: r`Em torno do eixo $x$, use discos: $\pi\int f^2$.`,
        steps: [r`$V=\pi\displaystyle\int_0^1x^4\,dx=\frac\pi5$.`],
        answer: r`$\dfrac\pi5$, menor que $\dfrac\pi2$`,
      },
      {
        statement: r`Calcule o comprimento de $y=\frac23x^{3/2}$ entre $x=0$ e $x=3$.`,
        hint: r`$f'(x)=\sqrt x$.`,
        steps: [
          r`$1+f'(x)^2=1+x$.`,
          r`$\displaystyle\int_0^3\sqrt{1+x}\,dx=\left[\frac23(1+x)^{3/2}\right]_0^3=\frac23(8-1)$.`,
        ],
        answer: r`$\dfrac{14}{3}$`,
      },
    ],
    [
      {
        statement: r`Para quais $p>0$ a integral $\displaystyle\int_0^1\frac{dx}{x^p}$ converge? Quanto ela vale?`,
        hint: r`Separe $p=1$ dos outros casos.`,
        steps: [
          r`Se $p\ne1$: $\displaystyle\int_s^1x^{-p}\,dx=\frac{1-s^{1-p}}{1-p}$. Com $s\to0^+$, $s^{1-p}\to0$ só se $1-p>0$.`,
          r`Se $p=1$: $-\ln s\to\infty$.`,
        ],
        answer: r`Converge só para $p<1$, e vale $\dfrac{1}{1-p}$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_2^\infty\frac{dx}{x(\ln x)^2}$.`,
        hint: r`$u=\ln x$.`,
        steps: [
          r`$du=\frac{dx}x$: $\displaystyle\int_{\ln2}^{\infty}\frac{du}{u^2}=\left[-\frac1u\right]_{\ln 2}^{\infty}$.`,
        ],
        answer: r`$\dfrac{1}{\ln 2}$`,
      },
      {
        statement: r`A região sob $y=\frac1x$, para $x\ge1$, gira em torno do eixo $x$. Mostre que o sólido tem volume finito, embora a região tenha área infinita.`,
        hint: r`Discos para o volume; para a área, você já fez a conta nesta lista.`,
        steps: [
          r`Área: $\displaystyle\int_1^\infty\frac{dx}x$ diverge.`,
          r`Volume: $\pi\displaystyle\int_1^\infty\frac{dx}{x^2}=\pi\cdot1$.`,
        ],
        answer: r`O volume vale $\pi$, embora a área seja infinita`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-integral"],
};
