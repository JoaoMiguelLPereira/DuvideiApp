import { ex, exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const sistemasDinamicos: Lesson = {
  slug: "analise-de-sistemas-dinamicos-lineares",
  title: "Análise de Sistemas Dinâmicos Lineares",
  summary:
    "Transformada de Laplace, função de transferência, polos e zeros, resposta de primeira e segunda ordem, estabilidade de Routh-Hurwitz e erro em regime.",
  goals: [
    "Obter funções de transferência a partir de equações diferenciais e diagramas de blocos",
    "Calcular a resposta ao degrau de sistemas de primeira e segunda ordem",
    "Relacionar polos com sobressinal, tempo de acomodação e estabilidade",
    "Aplicar o critério de Routh-Hurwitz",
    "Calcular erro em regime permanente pelo tipo do sistema",
  ],
  sections: [
    {
      id: "visao-geral-sistemas",
      title: "O que significa analisar um sistema dinâmico?",
      blocks: [
        {
          type: "text",
          text: r`Quando você pisa no acelerador de um carro, liga a resistência de um forno ou aplica uma tensão em um motor elétrico, a resposta não acontece de forma instantânea nem mágica: existe uma **dinâmica** entre a **entrada** $u(t)$ e a **saída** $y(t)$. Analisar um sistema dinâmico linear significa responder a três perguntas práticas: **como modelar** esse comportamento por equações, **como ele reage no tempo** (rápido, lento, oscilando?) e **se ele é estável e preciso** quando ligado em malha fechada.`,
        },
        {
          type: "intuition",
          title: "Por que sistemas lineares e invariantes no tempo (LTI)?",
          text: r`Quase todo sistema real tem algum grau de não linearidade, mas perto de um ponto de operação (como um avião em voo de cruzeiro ou um forno perto de $180^\circ\text{C}$) ele se comporta como um sistema **linear e invariante no tempo (LTI)**. Isso nos dá um superpoder: a resposta total é soma de efeitos simples (superposição) e a Transformada de Laplace transforma equações diferenciais em álgebra de polinômios.`,
        },
        {
          type: "list",
          items: [
            r`**Modelagem no domínio $s$:** sair de EDOs físicas e chegar à **função de transferência** $G(s)$ e aos diagramas de blocos.`,
            r`**Desempenho transitório:** ler nos polos de 1ª e 2ª ordem quanto o sistema oscila, passa do ponto e demora para acomodar.`,
            r`**Estabilidade e regime permanente:** garantir por Routh-Hurwitz que nada explode e calcular o erro final pelo tipo do sistema.`,
          ],
        },
      ],
    },
    {
      id: "laplace",
      title: "Laplace, função de transferência e diagramas de blocos",
      blocks: [
        {
          type: "text",
          text: r`No tempo $t$, um sistema físico é descrito por uma equação diferencial ordinária (EDO) ligando a entrada $u(t)$ à saída $y(t)$. Resolver essa EDO toda vez que trocamos a entrada dá muito trabalho. A **Transformada de Laplace** resolve isso convertendo derivadas em multiplicações por $s$, de modo que a relação entrada–saída vira uma simples fração algébrica.`,
        },
        {
          type: "formula",
          title: "Transformadas mais usadas em controle",
          text: r`$$\mathcal L\{1\}=\frac1s,\qquad \mathcal L\{t\}=\frac1{s^2},\qquad \mathcal L\{e^{-at}\}=\frac1{s+a},\qquad \mathcal L\{\sen(\omega t)\}=\frac{\omega}{s^2+\omega^2}$$ $$\mathcal L\{\dot f\}=sF(s)-f(0),\qquad \mathcal L\{\ddot f\}=s^2F(s)-sf(0)-\dot f(0)$$`,
        },
        {
          type: "text",
          text: r`Quando assumimos que o sistema parte do **repouso** (todas as condições iniciais são nulas: $y(0)=0,\;\dot y(0)=0,\;\dots$), os termos extras das derivadas somem e podemos isolar a razão entre saída e entrada. Essa razão é a **função de transferência** $G(s)$:`,
        },
        {
          type: "formula",
          title: "Função de transferência, polos e zeros",
          text: r`$$G(s)=\left.\frac{Y(s)}{U(s)}\right|_{\text{C.I.}=0}=\frac{N(s)}{D(s)}$$ As raízes do numerador $N(s)=0$ são os **zeros** do sistema; as raízes do denominador $D(s)=0$ são os **polos** do sistema.`,
        },
        {
          type: "intuition",
          title: "Quem manda no comportamento são os polos",
          text: r`Quando você decompõe $Y(s)=G(s)U(s)$ em frações parciais, cada polo $p_i$ de $G(s)$ gera um termo do tipo $e^{p_i t}$ na resposta no tempo. Ou seja: os **polos** definem a velocidade de decaimento, se há oscilação e se o sistema é estável; já os **zeros** ajustam o peso de cada termo (podendo aumentar o sobressinal, mas sem mudar as exponenciais básicas).`,
        },
        {
          type: "warning",
          text: r`A função de transferência $G(s)=\dfrac{Y(s)}{U(s)}$ sempre assume **condições iniciais nulas**. Se o sistema já começa com energia armazenada ($y(0)\ne 0$), você não pode apenas fazer $Y(s)=G(s)U(s)$: precisa transformar a EDO mantendo os termos de $f(0)$ e $\dot f(0)$ antes de isolar $Y(s)$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Da equação física à função de transferência",
          open: true,
          statement: r`Um sistema massa-mola-amortecedor obedece à equação $2\ddot x(t)+6\dot x(t)+8x(t)=F(t)$, onde $F(t)$ é a força aplicada (entrada) e $x(t)$ é o deslocamento (saída). Determine a função de transferência $G(s)=\dfrac{X(s)}{F_s(s)}$ (com $F_s(s)=\mathcal L\{F(t)\}$) e identifique os polos.`,
          understand: r`Para achar $G(s)$, aplicamos a Transformada de Laplace dos dois lados assumindo condições iniciais nulas ($x(0)=0$ e $\dot x(0)=0$), colocamos $X(s)$ em evidência e dividimos por $F_s(s)$.`,
          steps: [
            r`**Transforme a EDO termo a termo** com condições iniciais nulas ($\mathcal L\{\ddot x\}=s^2X(s)$ e $\mathcal L\{\dot x\}=sX(s)$): $$2s^2X(s)+6sX(s)+8X(s)=F_s(s).$$`,
            r`**Coloque $X(s)$ em evidência** no lado esquerdo: $$(2s^2+6s+8)X(s)=F_s(s).$$`,
            r`**Isole a razão saída/entrada:** $$G(s)=\frac{X(s)}{F_s(s)}=\frac{1}{2s^2+6s+8}=\frac{0{,}5}{s^2+3s+4}.$$`,
            r`**Ache os polos** igualando o denominador a zero ($s^2+3s+4=0$): $$s=\frac{-3\pm\sqrt{9-16}}{2}=-1{,}5\pm j\frac{\sqrt{7}}{2}.$$`,
          ],
          answer: r`$G(s)=\dfrac{1}{2s^2+6s+8}$, sem zeros finitos e com polos em $s=-1{,}5\pm j\dfrac{\sqrt{7}}{2}$`,
          takeaway: r`Com condições iniciais nulas, derivar $n$ vezes no tempo vira multiplicar por $s^n$ em Laplace — o polinômio da EDO vai direto para o denominador de $G(s)$.`,
        },
        {
          type: "text",
          text: r`Em sistemas reais, vários subsistemas se conectam em **diagramas de blocos**. Em vez de voltar às equações diferenciais para cada fio, reduzimos o diagrama usando três regras básicas:`,
        },
        {
          type: "formula",
          title: "Álgebra de diagramas de blocos",
          text: r`$$\text{Série: }G_{\text{eq}}=G_1 G_2 \qquad\text{Paralelo: }G_{\text{eq}}=G_1\pm G_2 \qquad\text{Realimentação negativa: }\frac{Y(s)}{R(s)}=\frac{G(s)}{1+G(s)H(s)}$$ Aqui $G(s)$ é o ramo direto (da soma até a saída $Y$) e $H(s)$ é o sensor no ramo de retorno. Se a realimentação for **positiva**, o sinal do denominador muda para $1-G(s)H(s)$.`,
        },
        {
          type: "formula",
          title: "Teoremas do Valor Inicial e do Valor Final",
          text: r`$$y(0^+)=\lim_{s\to\infty}sY(s),\qquad y(\infty)=\lim_{s\to0}sY(s)$$ Esses teoremas permitem ler onde a resposta começa e onde ela estaciona sem precisar calcular a transformada inversa $\mathcal L^{-1}\{Y(s)\}$.`,
        },
        {
          type: "warning",
          text: r`Armadilha clássica de prova: o **Teorema do Valor Final só vale se todos os polos de $sY(s)$ tiverem parte real estritamente negativa** (ou seja, nenhuma raiz no semiplano direito nem sobre o eixo imaginário, exceto o polo em $s=0$ do degrau que é cancelado pelo fator $s$). Se o sistema for instável ou oscilar sem parar, $\lim_{s\to0}sY(s)$ dá um número falso!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Malha fechada e Teorema do Valor Final",
          open: true,
          statement: r`Um processo $G(s)=\dfrac{10}{s+2}$ está em malha fechada com realimentação negativa através de um sensor $H(s)=0{,}5$. Se aplicarmos uma referência em degrau unitário $r(t)=1$ ($R(s)=1/s$), qual será o valor final $y(\infty)$ da saída?`,
          understand: r`Primeiro reduzimos o laço de realimentação para achar $T(s)=Y(s)/R(s)$, conferimos se o polo de malha fechada é estável e só então aplicamos o Teorema do Valor Final.`,
          steps: [
            r`**Reduza a malha fechada:** $$T(s)=\frac{Y(s)}{R(s)}=\frac{G(s)}{1+G(s)H(s)}=\frac{\dfrac{10}{s+2}}{1+\dfrac{10}{s+2}\cdot 0{,}5}=\frac{10}{s+2+5}=\frac{10}{s+7}.$$`,
            r`**Verifique a estabilidade:** o único polo da malha fechada é $s=-7<0$ (semiplano esquerdo), portanto o Teorema do Valor Final é válido!`,
            r`**Aplique o Teorema do Valor Final** para $Y(s)=T(s)R(s)=\dfrac{10}{s+7}\cdot\dfrac{1}{s}$: $$y(\infty)=\lim_{s\to 0}sY(s)=\lim_{s\to 0}s\cdot\frac{10}{s+7}\cdot\frac{1}{s}=\lim_{s\to 0}\frac{10}{s+7}=\frac{10}{7}\approx 1{,}43.$$`,
          ],
          answer: r`$y(\infty)=\dfrac{10}{7}\approx 1{,}43$`,
          pitfalls: [
            r`Esquecer o fator $s$ na fórmula $\lim_{s\to 0} sY(s)$ ou esquecer de multiplicar $T(s)$ por $R(s)=1/s$.`,
          ],
          takeaway: r`Para entrada degrau unitário em sistema estável, $y(\infty)=T(0)$, que é exatamente o ganho estático da malha fechada.`,
        },
        {
          type: "checkpoint",
          question: r`Um sistema tem saída $Y(s)=\dfrac{5}{s(s-1)}$. Um colega aplicou $\lim_{s\to 0} sY(s)=\dfrac{5}{-1}=-5$ e concluiu que $y(\infty)=-5$. Essa conclusão está correta?`,
          options: [
            {
              label: r`Sim, porque o limite deu um número finito`,
              feedback: r`Armadilha clássica! $sY(s)=\dfrac{5}{s-1}$ tem um polo em $s=+1$ (semiplano direito). No tempo, $y(t)=5(e^t-1)\to+\infty$ — o limite em $s=0$ engana!`,
            },
            {
              label: r`Não, porque $sY(s)$ possui um polo instável em $s=+1$`,
              correct: true,
              feedback: r`Exato! O Teorema do Valor Final exige que todos os polos de $sY(s)$ estejam no semiplano esquerdo. Como há polo em $s=+1$, a saída explode para $+\infty$ e o teorema não pode ser aplicado.`,
            },
          ],
        },
      ],
    },
    {
      id: "resposta",
      title: "Resposta transitória: primeira e segunda ordem",
      blocks: [
        {
          type: "text",
          text: r`Para comparar sistemas diferentes de forma justa, engenheiros costumam testar todos eles com o mesmo sinal padrão: o **degrau unitário** ($u(t)=1$ para $t\ge 0$, equivalente a ligar uma chave de $0$ para $1$). Como quase todo sistema físico é bem aproximado por um modelo de **1ª ordem** ou **2ª ordem** (pelos seus polos dominantes), saber ler esses dois modelos resolve a maioria dos problemas de desempenho.`,
        },
        {
          type: "formula",
          title: "Sistema de primeira ordem (sem zeros)",
          text: r`$$G(s)=\frac{K}{\tau s+1} \qquad\Longrightarrow\qquad y(t)=K\left(1-e^{-t/\tau}\right)\quad (\text{para degrau unitário})$$ Aqui **$K$** é o **ganho estático** (o valor final onde $y$ estabiliza) e **$\tau$** (em segundos) é a **constante de tempo** (mede a lentidão do sistema; o polo fica em $s=-1/\tau$).`,
        },
        {
          type: "intuition",
          title: "Os números mágicos da constante de tempo",
          text: r`Em sistemas de 1ª ordem **não existe sobressinal nem oscilação**: a curva sobe suave em direção a $K$. Em $t=\tau$, a saída já percorreu $1-e^{-1}\approx 63{,}2\%$ do caminho; em $t=3\tau$, chegou a $95\%$; e em $t=4\tau$, atingiu $98{,}2\%$ (entrando na faixa de $\pm 2\%$ do valor final, por isso dizemos que o **tempo de acomodação é $t_s\approx 4\tau$**). Quanto menor $\tau$, mais à esquerda está o polo $-1/\tau$ e mais rápida é a resposta.`,
        },
        {
          type: "text",
          text: r`Já um sistema de **segunda ordem** (como um circuito RLC, um braço robótico ou uma suspensão com massa, mola e amortecedor) tem dois polos e consegue **oscilar** e **ultrapassar o alvo** antes de estabilizar. Escrevemos o denominador em uma forma padrão universal que revela imediatamente a rapidez e o amortecimento:`,
        },
        {
          type: "formula",
          title: "Forma padrão de segunda ordem",
          text: r`$$G(s)=\frac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2},\qquad s_{1,2}=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}\quad (0\le\zeta<1)$$ $\omega_n$ (rad/s) é a **frequência natural não amortecida** e $\zeta$ (adimensional) é o **fator de amortecimento**. Quando $0<\zeta<1$, a parte imaginária dos polos é a **frequência amortecida** $\omega_d=\omega_n\sqrt{1-\zeta^2}$.`,
        },
        {
          type: "compare",
          title: "Os 4 regimes de amortecimento (dependendo de ζ)",
          left: {
            label: "Oscilatórios (0 ≤ ζ < 1)",
            tone: "neutral",
            items: [
              r`**$\zeta=0$ (não amortecido):** polos imaginários puros ($\pm j\omega_n$); oscila para sempre com amplitude constante.`,
              r`**$0<\zeta<1$ (subamortecido):** polos complexos conjugados no semiplano esquerdo; ultrapassa o alvo (sobressinal) e oscila até acomodar.`,
            ],
          },
          right: {
            label: "Sem oscilação (ζ ≥ 1)",
            tone: "good",
            items: [
              r`**$\zeta=1$ (criticamente amortecido):** dois polos reais iguais em $s=-\omega_n$; resposta mais rápida possível sem passar do alvo.`,
              r`**$\zeta>1$ (superamortecido):** dois polos reais distintos; não oscila, mas o polo mais próximo da origem deixa a resposta mais lenta.`,
            ],
          },
        },
        {
          type: "plot",
          plot: {
            alt: "Comparação da resposta ao degrau unitário de sistemas de segunda ordem com diferentes fatores de amortecimento zeta.",
            caption:
              "Resposta ao degrau (alvo = 1) com ω_n = 2 rad/s: com ζ = 0,25 oscila muito e tem grande sobressinal; com ζ = 0,6 equilibra rapidez e amortecimento; com ζ = 1 (crítico) e ζ = 2 (superamortecido) não há sobressinal.",
            x: [0, 8],
            y: [0, 1.65],
            guides: [{ y: 1 }],
            curves: [
              {
                f: (t) =>
                  1 -
                  Math.exp(-0.5 * t) *
                    (Math.cos(1.936 * t) + (0.5 / 1.936) * Math.sin(1.936 * t)),
                label: "ζ = 0,25 (muito oscilatório)",
                color: 2,
              },
              {
                f: (t) =>
                  1 -
                  Math.exp(-1.2 * t) *
                    (Math.cos(1.6 * t) + (1.2 / 1.6) * Math.sin(1.6 * t)),
                label: "ζ = 0,6 (equilibrado)",
                color: 1,
              },
              {
                f: (t) => 1 - Math.exp(-2 * t) * (1 + 2 * t),
                label: "ζ = 1 (crítico, sem sobressinal)",
                color: 3,
              },
              {
                f: (t) => 1 - 1.077 * Math.exp(-0.536 * t) + 0.077 * Math.exp(-7.464 * t),
                label: "ζ = 2 (superamortecido, lento)",
                color: 3,
                dashed: true,
              },
            ],
          },
        },
        {
          type: "formula",
          title: "Especificações no tempo (caso subamortecido, 0 < ζ < 1)",
          text: r`$$M_p=e^{-\zeta\pi/\sqrt{1-\zeta^2}},\qquad t_p=\frac{\pi}{\omega_n\sqrt{1-\zeta^2}}=\frac{\pi}{\omega_d},\qquad t_s\approx\frac{4}{\zeta\omega_n}\ \text{(critério de 2\%)}$$ **Leitura geométrica no plano $s$:** a distância da parte real até o eixo imaginário ($\sigma=\zeta\omega_n$) controla $t_s$ (quanto mais à esquerda, menor $t_s$); a parte imaginária ($\omega_d$) controla $t_p$ (quanto mais longe do eixo real, mais rápido oscila); e o ângulo com o semieixo real negativo ($\cos\theta=\zeta$) controla $M_p$.`,
        },
        {
          type: "recipe",
          title: "Como analisar um sistema de 2ª ordem em 3 passos",
          steps: [
            r`**Coloque o denominador na forma mônica** ($s^2 + as + b$, com coeficiente $1$ no $s^2$).`,
            r`**Extraia $\omega_n$ e $\zeta$:** compare com $s^2+2\zeta\omega_n s+\omega_n^2$, logo $\omega_n=\sqrt{b}$ e $\zeta=\dfrac{a}{2\omega_n}$. (Cuidado: se o numerador for uma constante $c\ne\omega_n^2$, o ganho estático é $K=\dfrac{c}{\omega_n^2}$, o que muda a escala final, mas **não** muda $\zeta$, $M_p$ relativo, $t_p$ nem $t_s$!)`,
            r`**Calcule as métricas:** com $\omega_n$ e $\zeta$ em mãos, substitua direto nas fórmulas de $M_p$, $t_p$ e $t_s$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Calculando especificações de segunda ordem",
          open: true,
          statement: r`Para o sistema $G(s)=\dfrac{25}{s^2+6s+25}$, calcule $\omega_n$, $\zeta$, o sobressinal percentual $M_p$, o tempo de pico $t_p$ e o tempo de acomodação $t_s$ (2%).`,
          understand: r`O denominador já está com coeficiente $1$ em $s^2$, e o numerador é igual a $25=\omega_n^2$ (ganho estático $K=1$). Basta casar os coeficientes com $s^2+2\zeta\omega_n s+\omega_n^2$ e aplicar as fórmulas do regime subamortecido.`,
          steps: [
            r`**Encontre $\omega_n$:** comparando o termo independente com $\omega_n^2$, temos $\omega_n^2=25 \implies \omega_n=5\text{ rad/s}$.`,
            r`**Encontre $\zeta$:** comparando o termo em $s$ com $2\zeta\omega_n$, temos $$2\zeta\omega_n=6 \implies 2\cdot\zeta\cdot 5=6 \implies \zeta=\frac{6}{10}=0{,}6.$$ Como $0<0{,}6<1$, o sistema é subamortecido.`,
            r`**Calcule $\omega_d$ e o tempo de pico $t_p$:** $$\omega_d=\omega_n\sqrt{1-\zeta^2}=5\sqrt{1-0{,}36}=5\cdot 0{,}8=4\text{ rad/s} \implies t_p=\frac{\pi}{\omega_d}=\frac{\pi}{4}\approx 0{,}79\text{ s}.$$`,
            r`**Calcule o sobressinal $M_p$ e o tempo de acomodação $t_s$:** $$M_p=e^{-\frac{0{,}6\pi}{0{,}8}}=e^{-0{,}75\pi}=e^{-2{,}356}\approx 0{,}095\ (9{,}5\%), \qquad t_s\approx\frac{4}{\zeta\omega_n}=\frac{4}{0{,}6\cdot 5}=\frac{4}{3}\approx 1{,}33\text{ s}.$$`,
          ],
          answer: r`$\omega_n=5\text{ rad/s}$, $\zeta=0{,}6$, $M_p\approx 9{,}5\%$, $t_p\approx 0{,}79\text{ s}$ e $t_s\approx 1{,}33\text{ s}$`,
          pitfalls: [
            r`Esquecer o fator $2$ na comparação $2\zeta\omega_n=6$ e escrever $\zeta=6/5=1{,}2$.`,
            r`Se o numerador fosse $50$ em vez de $25$, o sistema estacionaria em $K=50/25=2$, mas $M_p\approx 9{,}5\%$ significaria passar $9{,}5\%$ acima de $2$ (pico em $2{,}19$).`,
          ],
          takeaway: r`Na forma $s^2+as+b$: a parte real dos polos é $-a/2=-\zeta\omega_n$, então $t_s\approx 4/(a/2)=8/a$ sai quase de cabeça!`,
        },
        {
          type: "checkpoint",
          question: r`Dois sistemas de 2ª ordem têm polos em $A:\;s=-2\pm j4$ e $B:\;s=-6\pm j4$. Qual dos dois se acomoda mais rápido ($t_s$ menor) e tem menor sobressinal?`,
          options: [
            {
              label: r`Sistema $A$, porque está mais perto do eixo imaginário`,
              feedback: r`Pelo contrário: polos mais próximos do eixo imaginário decaem mais devagar ($e^{-2t}$ contra $e^{-6t}$), então $A$ demora 3 vezes mais para acomodar e oscila relativamente mais.`,
            },
            {
              label: r`Sistema $B$, porque sua parte real é mais negativa ($-6$ vs. $-2$)`,
              correct: true,
              feedback: r`Isso! Como $t_s\approx 4/|\operatorname{Re}(s)|$, $B$ acomoda em $\approx 4/6=0{,}67\text{ s}$ contra $4/2=2\text{ s}$ de $A$. Além disso, com a mesma parte imaginária ($\omega_d=4$), o polo $-6\pm j4$ faz um ângulo menor com o eixo real negativo, tendo $\zeta$ maior e menor sobressinal.`,
            },
            {
              label: r`Os dois têm o mesmo $t_s$, pois têm a mesma parte imaginária $j4$`,
              feedback: r`A parte imaginária $\omega_d=4$ iguala apenas o **tempo de pico** ($t_p=\pi/4$), mas quem manda no decaimento da envoltória ($t_s$) é a parte real!`,
            },
          ],
        },
      ],
    },
    {
      id: "estabilidade",
      title: "Estabilidade de Routh-Hurwitz e erro em regime permanente",
      blocks: [
        {
          type: "text",
          text: r`Antes de ajustar rapidez ou sobressinal, todo sistema precisa cumprir uma exigência básica: ser **estável** (para qualquer entrada limitada, a saída permanece limitada — estabilidade BIBO). Em termos dos polos da função de transferência, a regra é absoluta: **todos os polos devem ter parte real estritamente negativa**, ou seja, ficar no **semiplano esquerdo** ($\operatorname{Re}(s)<0$).`,
        },
        {
          type: "intuition",
          title: "Por que o sinal da parte real decide a vida do sistema?",
          text: r`Cada polo $s=\sigma+j\omega$ gera na resposta um termo proporcional a $e^{\sigma t}\cos(\omega t+\phi)$. Se $\sigma<0$, $e^{\sigma t}\to 0$ e a perturbação morre; se $\sigma>0$, $e^{\sigma t}\to+\infty$ e o sistema explode (basta **um** polo no semiplano direito para estragar tudo!); se $\sigma=0$ (polo simples sobre o eixo $j\omega$), o sistema fica oscilando para sempre (estabilidade marginal).`,
        },
        {
          type: "text",
          text: r`Quando temos um polinômio característico de grau $3, 4, 5$ ou com um ganho desconhecido $K$, achar as raízes na mão é inviável. O **critério de Routh-Hurwitz** resolve esse problema construindo uma tabela apenas com os coeficientes do polinômio — sem calcular nenhuma raiz, ele diz **quantos polos estão no semiplano direito**.`,
        },
        {
          type: "recipe",
          title: "Como montar e ler a tabela de Routh-Hurwitz",
          steps: [
            r`**Teste rápido de sinal:** confira se todos os coeficientes de $a_n s^n + a_{n-1}s^{n-1}+\dots+a_0=0$ existem e têm o mesmo sinal (supondo $a_n>0$, todos devem ser $>0$). Se algum for zero ou negativo, já **não** é estável.`,
            r`**Monte as duas primeiras linhas:** na linha $s^n$ coloque os coeficientes alternados ($a_n, a_{n-2}, a_{n-4},\dots$); na linha $s^{n-1}$ coloque os restantes ($a_{n-1}, a_{n-3}, a_{n-5},\dots$).`,
            r`**Preencha as linhas seguintes por produto cruzado:** cada elemento é calculado com os dois elementos da primeira coluna acima e a coluna à direita dele, sempre dividindo pelo pivô (primeiro elemento da linha logo acima): $b_1=\dfrac{a_{n-1}a_{n-2}-a_n a_{n-3}}{a_{n-1}}$.`,
            r`**Conte as trocas de sinal na 1ª coluna:** o número de polos no semiplano direito (instáveis) é exatamente igual ao **número de mudanças de sinal** na primeira coluna. Para ser estável, todos os termos da primeira coluna devem ter o mesmo sinal (positivos).`,
          ],
        },
        {
          type: "formula",
          title: "Tabela de Routh para grau 3 (caso mais cobrado em prova)",
          text: r`Para $a_3s^3+a_2s^2+a_1s+a_0=0$ (com $a_3>0$): $$\begin{array}{c|cc} s^3 & a_3 & a_1 \\ s^2 & a_2 & a_0 \\ s^1 & \dfrac{a_2a_1-a_3a_0}{a_2} & 0 \\ s^0 & a_0 & 0 \end{array}$$ **Condição de estabilidade:** $a_2>0$, $a_0>0$ e **$a_2a_1>a_3a_0$**.`,
        },
        {
          type: "warning",
          text: r`E se aparecer um **zero na primeira coluna**? Se apenas o primeiro elemento da linha for zero (e o resto da linha não), troque esse zero por um $\varepsilon>0$ bem pequeno e siga a conta analisando o sinal quando $\varepsilon\to 0^+$. Se a **linha inteira for zero**, existem polos simétricos (como $\pm j\omega$ sobre o eixo imaginário): forme a **equação auxiliar** usando os coeficientes da linha imediatamente acima, derive em $s$ para substituir a linha zerada e resolva a equação auxiliar para achar exatamente esses polos!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Encontrando a faixa de ganho K com Routh",
          open: true,
          statement: r`Um sistema em malha fechada tem polinômio característico $s^3+4s^2+5s+K=0$ (com $K>0$). Para quais valores de $K$ o sistema é estável, e em que frequência ele oscila no limite de estabilidade?`,
          understand: r`Aplicamos a tabela de Routh-Hurwitz de grau 3 com $a_3=1,\;a_2=4,\;a_1=5,\;a_0=K$. Quando a linha $s^1$ zera, o sistema entra exatamente no eixo imaginário (limite de estabilidade) e a linha $s^2$ nos dá a frequência de oscilação.`,
          steps: [
            r`**Monte a tabela de Routh:** linha $s^3:\; 1\;\;5$; linha $s^2:\; 4\;\;K$.`,
            r`**Calcule a linha $s^1$ e a linha $s^0$:** o elemento da linha $s^1$ é $\dfrac{4\cdot 5 - 1\cdot K}{4}=\dfrac{20-K}{4}$, e a linha $s^0$ vale $K$.`,
            r`**Exija que todos os elementos da 1ª coluna sejam positivos:** $1>0$, $4>0$, $\dfrac{20-K}{4}>0 \implies K<20$, e $K>0$. Logo, o sistema é estável para **$0<K<20$**.`,
            r`**Ache a frequência de oscilação no limite ($K=20$):** com $K=20$, a linha $s^1$ zera completamente; montamos a equação auxiliar com a linha $s^2$: $$4s^2+20=0 \implies s^2=-5 \implies s=\pm j\sqrt{5}\text{ rad/s}.$$`,
          ],
          answer: r`Estável para $0<K<20$; em $K=20$, oscila com frequência $\omega=\sqrt{5}\approx 2{,}24\text{ rad/s}$`,
          takeaway: r`No limite da estabilidade de Routh, a linha que precede a linha zerada forma um polinômio par ($4s^2+20=0$) cujas raízes dão o ponto exato de cruzamento no eixo imaginário.`,
        },
        {
          type: "text",
          text: r`Depois de garantir que o sistema é estável, queremos saber se ele acerta o alvo sem deixar sobra no fim da resposta. Para malha fechada com **realimentação unitária** ($H(s)=1$), o erro é $E(s)=R(s)-Y(s)=\dfrac{R(s)}{1+G(s)}$. Pelo Teorema do Valor Final, o **erro em regime permanente** $e_{ss}=\lim_{s\to 0}\dfrac{sR(s)}{1+G(s)}$ depende apenas de quantos **integradores** (polos na origem, $1/s$) existem na malha aberta $G(s)$ — esse número é chamado de **tipo do sistema**.`,
        },
        {
          type: "formula",
          title: "Constantes de erro estático e erro em regime (H = 1)",
          text: r`$$K_p=\lim_{s\to 0}G(s),\qquad K_v=\lim_{s\to 0}sG(s),\qquad K_a=\lim_{s\to 0}s^2G(s)$$ $$\begin{array}{c|c|c|c} \text{Tipo (polos em }s=0\text{)} & \text{Degrau } (1/s) & \text{Rampa } (1/s^2) & \text{Parábola } (1/s^3) \\\hline \text{Tipo 0} & \dfrac{1}{1+K_p} & \infty & \infty \\[6pt] \text{Tipo 1} & 0 & \dfrac{1}{K_v} & \infty \\[6pt] \text{Tipo 2} & 0 & 0 & \dfrac{1}{K_a} \end{array}$$`,
        },
        {
          type: "intuition",
          title: "Por que cada integrador zera um tipo de erro?",
          text: r`Cada polo em $s=0$ significa que o controlador tem uma "memória acumuladora": com um integrador (tipo 1), basta qualquer erro sobrando para a saída continuar subindo até cravar no degrau ($e=0$). Para perseguir uma rampa (que cresce o tempo todo), você precisa de velocidade constante, então tipo 1 acompanha com um atraso finito ($1/K_v$), e só tipo 2 consegue acelerar o bastante para zerar o erro à rampa.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Erro em regime permanente pelo tipo do sistema",
          open: true,
          statement: r`Um sistema com realimentação unitária possui malha aberta $G(s)=\dfrac{12}{s(s+3)}$. Qual é o tipo do sistema, e quais são os erros em regime permanente para entradas degrau unitário e rampa unitária ($r(t)=t$)?`,
          understand: r`Contamos quantos fatores $s$ aparecem multiplicando o denominador em $s=0$ para achar o tipo, conferimos se a malha fechada é estável e calculamos $K_p$ e $K_v$.`,
          steps: [
            r`**Identifique o tipo e confira a estabilidade:** $G(s)$ tem um fator $s$ isolado no denominador, logo é **tipo 1**. A malha fechada tem denominador $s(s+3)+12=s^2+3s+12=0$, cujos polos têm parte real $-1{,}5<0$ (estável!).`,
            r`**Erro ao degrau unitário:** como é tipo 1, $K_p=\lim_{s\to 0}\dfrac{12}{s(s+3)}=\infty$, logo $$e_{\text{degrau}}=\frac{1}{1+K_p}=0.$$`,
            r`**Erro à rampa unitária:** calculamos $K_v$ cancelando o $s$ do denominador: $$K_v=\lim_{s\to 0}sG(s)=\lim_{s\to 0}s\cdot\frac{12}{s(s+3)}=\lim_{s\to 0}\frac{12}{s+3}=\frac{12}{3}=4.$$ Portanto, $$e_{\text{rampa}}=\frac{1}{K_v}=\frac{1}{4}=0{,}25.$$`,
          ],
          answer: r`Sistema tipo 1; erro ao degrau é $0$ e erro à rampa é $0{,}25$`,
          takeaway: r`Olhou para o denominador de $G(s)$ e viu um $s^N$ em evidência? Você já sabe na hora: é tipo $N$, zera o erro para entradas de grau menor que $N$ e tem erro finito para o grau $N$.`,
        },
        {
          type: "checkpoint",
          question: r`Para a malha unitária estável com $G(s)=\dfrac{20(s+2)}{s(s+4)(s+5)}$, qual é o erro em regime permanente para uma entrada **degrau unitário**?`,
          options: [
            {
              label: r`$\dfrac{1}{1+2}=0{,}33$`,
              feedback: r`Você calculou sem perceber o fator $s$ isolado no denominador! Esse fator em $s=0$ torna o sistema **tipo 1**, então $K_p=\lim_{s\to 0}G(s)=\infty$.`,
            },
            {
              label: r`$0$ (erro nulo)`,
              correct: true,
              feedback: r`Perfeito! Existe um polo na origem ($1/s$), logo o sistema é tipo 1: $K_p=\infty$ e o erro em regime permanente ao degrau é $0$.`,
            },
            {
              label: r`$0{,}5$`,
              feedback: r`Cuidado: $0{,}5$ seria $1/K_v$ (pois $K_v=\frac{20\cdot 2}{4\cdot 5}=2$), que é o erro para a **rampa**, e não para o degrau!`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Transformada de Laplace de $e^{-3t}$.`, r`$\frac1{s+a}$.`, [r`$a=3$.`], r`$\frac1{s+3}$`),
      ex(r`Polos de $G(s)=\frac{1}{(s+2)(s+5)}$.`, r`Raízes do denominador.`, [r`$s=-2$ e $s=-5$.`], r`$-2$ e $-5$`),
      ex(r`$G(s)=\frac{4}{2s+1}$. Ganho estático e constante de tempo?`, r`Forma $\frac{K}{\tau s+1}$.`, [r`$K=4$, $\tau=2$.`], r`$K=4$ e $\tau=2$ s`),
      ex(r`Um sistema tem polos em $-1$ e $+2$. É estável?`, r`Algum polo no semiplano direito?`, [r`$+2$ tem parte real positiva.`], r`Não`),
      ex(r`Malha fechada com $G=\frac{10}{s+1}$ e realimentação unitária.`, r`$\frac{G}{1+G}$.`, [r`$\frac{10}{s+1+10}$.`], r`$\frac{10}{s+11}$`),
    ],
    [
      ex(r`Valor final de $y(t)$ para degrau unitário em $G(s)=\frac{6}{s^2+5s+3}$.`, r`$\lim_{s\to0}s\cdot\frac1s\cdot G$.`, [r`$G(0)=\frac63$.`], r`$2$`),
      ex(r`$G(s)=\frac{16}{s^2+4s+16}$. $\omega_n$ e $\zeta$?`, r`Compare com a forma padrão.`, [r`$\omega_n=4$; $2\zeta\cdot4=4$.`], r`$\omega_n=4$ rad/s e $\zeta=0{,}5$`),
      ex(r`Sobressinal com $\zeta=0{,}5$.`, r`$e^{-\zeta\pi/\sqrt{1-\zeta^2}}$.`, [r`$\frac{0{,}5\pi}{0{,}866}=1{,}814$; $e^{-1{,}814}$.`], r`$\approx16{,}3\%$`),
      ex(r`Primeira ordem com $\tau=0{,}5$ s: tempo de acomodação (2%)?`, r`$4\tau$.`, [r`$4\cdot0{,}5$.`], r`$2$ s`),
      ex(r`Erro em regime ao degrau, realimentação unitária, $G=\frac{9}{s+3}$.`, r`$K_p=G(0)=3$.`, [r`$\frac1{1+3}$.`], r`$0{,}25$`),
    ],
    [
      ex(r`Para que $K$ o sistema $s^3+3s^2+2s+K$ é estável?`, r`Routh: $a_2a_1>a_3a_0$ e $K>0$.`, [r`$3\cdot2>K$.`], r`$0<K<6$`),
      ex(r`Com $K=6$ no sistema anterior, a que frequência ele oscila?`, r`Linha $s^2$: $3s^2+6=0$.`, [r`$s^2=-2$: $s=\pm j\sqrt2$.`], r`$\omega=\sqrt2\approx1{,}41$ rad/s`),
      ex(r`Erro à rampa com $G=\frac{10}{s(s+2)}$ (realimentação unitária).`, r`$K_v=\lim sG$.`, [r`$K_v=\frac{10}{2}=5$.`], r`$e=0{,}2$`),
      ex(r`Que $\zeta$ dá sobressinal de $10\%$?`, r`$\zeta=\frac{-\ln M_p}{\sqrt{\pi^2+\ln^2M_p}}$.`, [r`$\ln0{,}1=-2{,}303$; $\frac{2{,}303}{\sqrt{9{,}87+5{,}30}}=\frac{2{,}303}{3{,}895}$.`], r`$\zeta\approx0{,}59$`),
      ex(r`Massa-mola-amortecedor $m\ddot x+c\dot x+kx=F$ com $m=1$, $c=4$, $k=20$. Função de transferência $X/F$ e $\zeta$.`, r`Laplace com condições nulas.`, [r`$\frac{1}{s^2+4s+20}$; $\omega_n=\sqrt{20}=4{,}47$; $\zeta=\frac{4}{2\cdot4{,}47}$.`], r`$\frac{1}{s^2+4s+20}$ e $\zeta\approx0{,}45$`),
    ],
    [
      ex(r`Malha unitária com $G=\frac{K}{s(s+4)}$. Que $K$ dá $\zeta=0{,}5$ em malha fechada?`, r`MF: $s^2+4s+K$.`, [r`$\omega_n=\sqrt K$; $2\zeta\omega_n=4$: $\omega_n=4$.`], r`$K=16$`),
      ex(r`Routh de $s^4+2s^3+3s^2+4s+5$. Quantos polos instáveis?`, r`Monte a tabela.`, [r`$s^4: 1\ 3\ 5$; $s^3: 2\ 4$; $s^2: \frac{6-4}{2}=1$, $5$.`, r`$s^1: \frac{4-10}{1}=-6$; $s^0: 5$.`, r`Sinais: $+,+,+,-,+$: duas trocas.`], r`$2$ polos no semiplano direito`),
      ex(r`Mostre que, para segunda ordem subamortecida, o tempo de pico é $\frac{\pi}{\omega_d}$.`, r`Derive $y(t)$ e iguale a zero.`, [r`$\dot y(t)\propto e^{-\zeta\omega_nt}\sin\omega_dt$.`, r`O primeiro zero após $t=0$ é $\omega_dt=\pi$.`], r`$t_p=\pi/\omega_d$, com $\omega_d=\omega_n\sqrt{1-\zeta^2}$`),
      ex(r`Um polo em $-1$ e outro em $-20$. Que aproximação de primeira ordem descreve bem a resposta?`, r`Polo dominante.`, [r`O polo em $-20$ decai $20$ vezes mais rápido; o dominante é $-1$.`, r`Mantenha o ganho estático: $G\approx\frac{G(0)}{s+1}$.`], r`Primeira ordem com polo em $-1$ (o mesmo ganho estático)`),
      ex(r`Malha unitária com $G=\frac{K(s+1)}{s^2(s+10)}$. Erro à rampa e à parábola $\frac{t^2}2$?`, r`Tipo 2.`, [r`$K_v=\infty$: erro à rampa nulo.`, r`$K_a=\lim s^2G=\frac{K}{10}$: erro $\frac{10}{K}$.`], r`Zero à rampa e $10/K$ à parábola`),
    ],
  ],
  moreTopics: [],
};

export const controladorClassico: Lesson = {
  slug: "projeto-de-controlador-classico",
  title: "Projeto de Controlador Clássico",
  summary:
    "Controladores PID (ação P, I e D, sintonia de Ziegler-Nichols e cuidados práticos), lugar das raízes, diagrama de Bode, margens de estabilidade e compensadores em avanço e atraso.",
  goals: [
    "Entender intuitivamente e matematicamente o papel de cada termo do controlador PID (P, I e D)",
    "Sintonizar um PID pelo método de Ziegler-Nichols e reconhecer problemas reais (ruído e windup)",
    "Esboçar o lugar das raízes e escolher o ganho K desejado",
    "Ler o diagrama de Bode e calcular margens de ganho e de fase",
    "Escolher entre compensadores em avanço e em atraso conforme o objetivo do projeto",
  ],
  sections: [
    {
      id: "o-que-e-controlar",
      title: "O problema de controlar um sistema",
      blocks: [
        {
          type: "text",
          text: r`Imagine manter um drone parado a $2$ metros de altura, um forno industrial cravado em $180^\circ\text{C}$ ou um carro a $100\text{ km/h}$ numa subida. Se você mandar apenas um comando fixo para o motor (**malha aberta**), qualquer rajada de vento, carga extra ou mudança na pista faz a saída escapar do alvo. A solução da engenharia de controle é a **malha fechada** (realimentação): medir a saída $y(t)$, comparar com a referência desejada $r(t)$ e agir continuamente sobre o **erro** $e(t)=r(t)-y(t)$.`,
        },
        {
          type: "intuition",
          title: "O cabo de guerra de todo controlador",
          text: r`Projetar um controlador é sempre equilibrar três desejos que puxam em direções opostas: **rapidez** (chegar logo no alvo), **precisão** (não estacionar fora do alvo) e **estabilidade** (não ficar balançando nem sair de controle). Se você corrige com força demais, chega rápido, mas passa do ponto (sobressinal) e oscila; se corrige devagar demais, o sistema fica lento ou nem alcança a referência.`,
        },
        {
          type: "list",
          items: [
            r`**Controlador PID:** o campeão da prática (mais de $90\%$ das malhas industriais e quase todo drone/robô); combina presente, passado e futuro do erro.`,
            r`**Lugar das raízes:** um mapa visual que mostra para onde os polos de malha fechada caminham quando você aumenta o ganho $K$.`,
            r`**Resposta em frequência (Bode) e compensadores:** mede a "folga" até a instabilidade (margens de ganho e fase) e ajusta ganho e fase faixa por faixa.`,
          ],
        },
      ],
    },
    {
      id: "pid",
      title: "Controlador PID: presente, passado e futuro do erro",
      blocks: [
        {
          type: "text",
          text: r`O controlador **PID** (Proporcional–Integral–Derivativo) calcula o sinal de controle $u(t)$ somando três contribuições baseadas no erro $e(t)=r(t)-y(t)$. Cada letra olha para o erro sob um ponto de vista diferente: **P** olha para o **presente**, **I** olha para o **passado** e **D** antecipa o **futuro**.`,
        },
        {
          type: "formula",
          title: "Lei do PID — no tempo e no domínio de Laplace",
          text: r`$$u(t)=K_p\,e(t)+K_i\int_0^t e(\tau)\,d\tau+K_d\frac{de(t)}{dt}$$ $$C(s)=\frac{U(s)}{E(s)}=K_p+\frac{K_i}{s}+K_d s=K_p\left(1+\frac{1}{T_i s}+T_d s\right)$$ A primeira escrita é a **forma paralela** ($K_p,K_i,K_d$ independentes); a segunda é a **forma padrão (industrial)**, onde $K_i=\dfrac{K_p}{T_i}$ ($T_i$ é o tempo integral) e $K_d=K_p T_d$ ($T_d$ é o tempo derivativo).`,
        },
        {
          type: "intuition",
          title: "A analogia do drone mantendo a altitude",
          text: r`Suponha que você quer um drone parado a $2\text{ m}$ de altura, mas existem gravidade e vento empurrando para baixo o tempo todo. Cada letra do PID entra com um papel muito claro para segurar o drone no lugar:`,
        },
        {
          type: "list",
          items: [
            r`**P (presente — a mola):** se o drone está $0{,}5\text{ m}$ abaixo do alvo, o termo $K_p e(t)$ acelera os motores proporcionalmente a esse erro. O problema? Se o drone chegasse exatamente em $2\text{ m}$, o erro seria $0$, o termo P zeraria e a gravidade puxaria o drone para baixo de novo! Por isso, num processo sem integrador próprio, **só o P sempre estaciona um pouco abaixo do alvo** (erro em regime permanente).`,
            r`**I (passado — a memória):** o termo $K_i\int e\,dt$ acumula todo erro que ficou sobrando ao longo do tempo. Mesmo que o erro seja pequenininho, enquanto ele não for **exatamente zero**, a integral continua crescendo e empurrando os motores cada vez mais forte — ela só para de subir quando o drone crava em $2\text{ m}$ ($e=0$). O custo? Como a integral carrega "embalo", ela tende a fazer o drone passar um pouco do alvo (mais sobressinal).`,
            r`**D (futuro — o freio / amortecedor):** o termo $K_d\frac{de}{dt}$ olha para a **velocidade** com que o erro está mudando. Se o drone está subindo rápido demais rumo aos $2\text{ m}$, o erro está despencando ($\dot e<0$), então o termo D já **pisa no freio antes de chegar**, segurando o sobressinal e matando a oscilação.`,
          ],
        },
        {
          type: "plot",
          plot: {
            alt: "Comparação da resposta ao degrau unitário de um mesmo sistema usando controle P, PI e PID.",
            caption:
              "Resposta ao degrau (alvo = 1): só P estaciona abaixo do alvo (erro permanente); PI zera o erro mas passa do ponto e oscila; PID combina erro zero, rapidez e bom amortecimento.",
            x: [0, 8],
            y: [0, 1.55],
            guides: [{ y: 1 }],
            curves: [
              {
                f: (t) =>
                  1 - Math.exp(-1.5 * t) * (Math.cos(1.5 * t) + Math.sin(1.5 * t)),
                label: "PID (rápido, amortecido, erro zero)",
                color: 1,
              },
              {
                f: (t) =>
                  1 -
                  Math.exp(-0.5 * t) *
                    (Math.cos(1.7 * t) + (0.5 / 1.7) * Math.sin(1.7 * t)),
                label: "PI (erro zero, mas mais oscilação)",
                color: 2,
              },
              {
                f: (t) => 0.75 * (1 - Math.exp(-1.2 * t)),
                label: "Só P (estaciona com erro em regime)",
                color: 3,
                dashed: true,
              },
            ],
          },
        },
        {
          type: "formula",
          title: "O que acontece quando você aumenta cada ganho?",
          text: r`$$\begin{array}{c|c|c|c|c} \text{Aumentar} & \text{Tempo de subida} & \text{Sobressinal} & \text{Acomodação} & \text{Erro em regime} \\\hline K_p & \text{Diminui} & \text{Aumenta} & \text{Muda pouco} & \text{Diminui (não zera)} \\[6pt] K_i & \text{Diminui} & \text{Aumenta} & \text{Aumenta} & \text{Zera!} \\[6pt] K_d & \text{Muda pouco} & \text{Diminui} & \text{Diminui} & \text{Não altera} \end{array}$$ Essa tabela resume o ajuste fino de bancada: use $K_p$ para dar força, $K_i$ para eliminar o erro permanente e $K_d$ para frear o sobressinal.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Por que o PI zera o erro em regime?",
          open: true,
          statement: r`Considere o processo $G(s)=\dfrac{1}{s+1}$ em malha fechada com realimentação unitária e entrada degrau unitário. Compare o erro em regime permanente usando apenas um controlador proporcional $C(s)=K_p$ e usando um controlador PI $C(s)=K_p+\dfrac{K_i}{s}$.`,
          understand: r`Para entrada degrau em realimentação unitária, o erro em regime é $e_{ss}=\dfrac{1}{1+K_p^{\text{est}}}$, onde $K_p^{\text{est}}=\lim_{s\to0}C(s)G(s)$ é a constante de erro de posição. Vamos ver como o polo na origem do integrador muda completamente esse limite.`,
          steps: [
            r`**Caso 1 — Apenas P ($C(s)=K_p$):** a malha aberta é $L(s)=C(s)G(s)=\dfrac{K_p}{s+1}$ (sistema tipo 0, sem integradores). Logo: $$K_p^{\text{est}}=\lim_{s\to0}\frac{K_p}{s+1}=K_p \implies e_{ss}=\frac{1}{1+K_p}.$$ Mesmo com $K_p=9$, ainda sobra $e_{ss}=\frac{1}{10}=10\%$ de erro!`,
            r`**Caso 2 — Controlador PI ($C(s)=K_p+\frac{K_i}{s}=\frac{K_p s+K_i}{s}$):** a malha aberta vira $L(s)=\dfrac{K_p s+K_i}{s(s+1)}$. O fator $s$ no denominador transformou a malha num sistema **tipo 1**!`,
            r`**Calcule o novo limite** (com $K_i>0$ e malha fechada estável): $$K_p^{\text{est}}=\lim_{s\to0}\frac{K_p s+K_i}{s(s+1)}=\infty \implies e_{ss}=\frac{1}{1+\infty}=0.$$`,
          ],
          answer: r`Com P o erro é $\dfrac{1}{1+K_p}>0$; com PI o integrador torna a malha tipo 1 e zera o erro ($e_{ss}=0$)`,
          pitfalls: [
            r`Achar que basta aumentar $K_p$ até o infinito para zerar o erro: na prática, $K_p$ muito alto satura o atuador e costuma instabilizar processos de ordem $\ge2$.`,
            r`Aplicar o teorema do valor final sem conferir estabilidade: $e_{ss}=0$ só vale se todos os polos de malha fechada ficarem no semiplano esquerdo.`,
          ],
          takeaway: r`O termo I adiciona um polo em $s=0$ (um integrador) à malha aberta — é exatamente isso que sobe o tipo do sistema e elimina o erro ao degrau.`,
        },
        {
          type: "compare",
          title: "PID ideal vs. PID real (o que acontece na prática)",
          left: {
            label: "Armadilhas do PID ideal",
            tone: "bad",
            items: [
              r`**Ruído no derivativo:** $K_d s$ tem módulo $K_d\omega$, que explode em alta frequência e amplifica qualquer ruído do sensor, fazendo o atuador tremer.`,
              r`**Windup (saturação integral):** se o motor ou válvula bate no limite ($100\%$), o erro continua existindo e a integral acumula um valor enorme; quando o erro inverte, demora a "descarregar" e gera sobressinal gigante.`,
              r`**Chute derivativo:** uma mudança brusca (degrau) no setpoint $r(t)$ cria um pico instantâneo na derivada do erro.`,
            ],
          },
          right: {
            label: "Soluções usadas na indústria",
            tone: "good",
            items: [
              r`**Derivada filtrada:** troca-se $K_d s$ por $\dfrac{K_d s}{1+T_f s}$ (filtro passa-baixas que segura o ganho em alta frequência).`,
              r`**Anti-windup:** congela ou limita o termo integral sempre que o atuador entra em saturação.`,
              r`**Derivada na saída:** aplica o termo D sobre $-y(t)$ em vez de $e(t)=r(t)-y(t)$, suavizando trocas bruscas de referência.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Sintonia prática: método de Ziegler-Nichols (malha fechada)",
          steps: [
            r`**Desligue I e D:** coloque $K_i=0$ ($T_i=\infty$) e $K_d=0$ ($T_d=0$), deixando apenas o ganho proporcional $K_p$ atuando.`,
            r`**Ache o limite de estabilidade:** vá aumentando $K_p$ aos poucos até a saída entrar em oscilação contínua de amplitude constante (sem crescer nem morrer). Anote esse **ganho crítico $K_u$** e o **período de oscilação $P_u$** (em segundos).`,
            r`**Calcule os parâmetros pela tabela abaixo** conforme o controlador escolhido (P, PI ou PID).`,
            r`**Faça o ajuste fino:** Ziegler-Nichols costuma gerar uma resposta agressiva (sobressinal perto de $25\%$); se precisar de menos oscilação, reduza um pouco $K_p$ ou aumente $T_i$.`,
          ],
        },
        {
          type: "formula",
          title: "Tabela de Ziegler-Nichols (a partir de Ku e Pu)",
          text: r`$$\begin{array}{c|c|c|c} \text{Controlador} & K_p & T_i & T_d \\\hline \text{P} & 0{,}5\,K_u & \infty & 0 \\[6pt] \text{PI} & 0{,}45\,K_u & P_u / 1{,}2 & 0 \\[6pt] \text{PID} & 0{,}6\,K_u & P_u / 2 & P_u / 8 \end{array}$$ Lembre das conversões para a forma paralela: $K_i=\dfrac{K_p}{T_i}$ e $K_d=K_p T_d$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Sintonizando um PID por Ziegler-Nichols",
          open: true,
          statement: r`Num ensaio em malha fechada com ação puramente proporcional, um processo entra em oscilação sustentada com ganho crítico $K_u=10$ e período $P_u=2\text{ s}$. Determine os parâmetros do PID na forma padrão ($K_p, T_i, T_d$) e na forma paralela ($K_p, K_i, K_d$).`,
          understand: r`Já temos exatamente os dois números que o método pede: $K_u=10$ e $P_u=2\text{ s}$. Primeiro tiramos $K_p$, $T_i$ e $T_d$ da linha do PID na tabela, e depois convertemos para $K_i$ e $K_d$.`,
          steps: [
            r`**Calcule o ganho proporcional $K_p$:** $$K_p = 0{,}6\,K_u = 0{,}6\cdot 10 = 6.$$`,
            r`**Calcule os tempos integral e derivativo ($T_i$ e $T_d$):** $$T_i = \frac{P_u}{2} = \frac{2}{2} = 1\text{ s}, \qquad T_d = \frac{P_u}{8} = \frac{2}{8} = 0{,}25\text{ s}.$$`,
            r`**Converta para a forma paralela ($K_i$ e $K_d$):** $$K_i = \frac{K_p}{T_i} = \frac{6}{1} = 6\text{ s}^{-1}, \qquad K_d = K_p T_d = 6\cdot 0{,}25 = 1{,}5\text{ s}.$$`,
            r`**Escreva o controlador completo:** $C(s)=6+\dfrac{6}{s}+1{,}5s$.`,
          ],
          answer: r`$K_p=6$, $T_i=1\text{ s}$, $T_d=0{,}25\text{ s}$ (ou $K_i=6\text{ s}^{-1}$ e $K_d=1{,}5\text{ s}$)`,
          pitfalls: [
            r`Esquecer de multiplicar por $K_p$ na conversão e escrever $K_i=1/T_i$ ou $K_d=T_d$: na forma padrão, $K_p$ está em evidência multiplicando todos os termos!`,
            r`Confundir período $P_u$ (em segundos) com frequência $\omega_u$ (em rad/s): se o enunciado der $\omega_u$ por Routh-Hurwitz, lembre que $P_u=\dfrac{2\pi}{\omega_u}$.`,
          ],
          takeaway: r`Ziegler-Nichols te dá $K_p, T_i, T_d$ direto; para passar para $K_p + K_i/s + K_d s$, sempre use $K_i=K_p/T_i$ e $K_d=K_p T_d$.`,
        },
        {
          type: "checkpoint",
          question: r`Um sistema controlado por PI já chega rápido ao alvo e tem erro em regime igual a zero, mas apresenta **sobressinal muito alto** e fica oscilando antes de estabilizar. Qual ajuste faz mais sentido testar primeiro?`,
          options: [
            {
              label: r`Aumentar bastante $K_i$`,
              feedback: r`Pelo contrário: aumentar $K_i$ acumula erro mais rápido e tende a **piorar** o sobressinal e a oscilação.`,
            },
            {
              label: r`Adicionar ação derivativa ($K_d > 0$) com filtro`,
              correct: true,
              feedback: r`Exato! O termo D atua como um freio antecipado quando a saída dispara rumo ao alvo, reduzindo o sobressinal e o tempo de acomodação sem perder o erro zero do termo I.`,
            },
            {
              label: r`Zerar $K_i$ e aumentar muito $K_p$`,
              feedback: r`Zerar $K_i$ traz de volta o erro em regime permanente, e aumentar $K_p$ costuma aumentar ainda mais a oscilação.`,
            },
          ],
        },
      ],
    },
    {
      id: "lugar-raizes",
      title: "Lugar das raízes: vendo os polos caminharem",
      blocks: [
        {
          type: "text",
          text: r`Em malha fechada com um ganho ajustável $K\ge0$, os polos do sistema são as raízes da equação característica $1+KG(s)H(s)=0$. Conforme você gira $K$ de $0$ até $\infty$, esses polos se movem pelo plano complexo $s$. O **lugar das raízes** é o desenho completo das trajetórias que eles percorrem.`,
        },
        {
          type: "intuition",
          title: "Por que desenhar isso vale ouro?",
          text: r`Você já sabe que polos mais à esquerda significam resposta mais rápida, polos longe do eixo real significam oscilação e qualquer polo no semiplano direito significa **instabilidade**. Com o lugar das raízes na mão, basta olhar o mapa para ver o que o ganho $K$ consegue — e o que ele **não** consegue — fazer sozinho.`,
        },
        {
          type: "formula",
          title: "Condições de ângulo e de módulo",
          text: r`$$1+KG(s)H(s)=0 \iff G(s)H(s)=-\frac{1}{K}$$ Um ponto $s$ pertence ao lugar das raízes se, e somente se, cumpre a **condição de ângulo**: $\angle G(s)H(s)=\pm180^\circ$. Para descobrir o ganho $K$ daquele ponto, usa-se a **condição de módulo**: $|KG(s)H(s)|=1 \implies K=\dfrac{1}{|G(s)H(s)|}$.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 4 passos para esboçar o lugar das raízes",
          steps: [
            r`**Início e fim:** marque os $n$ polos ($\times$) e $m$ zeros ($\circ$) de malha aberta. Os ramos **começam nos polos** ($K=0$) e **terminam nos zeros** ($K\to\infty$); os $n-m$ ramos que sobram vão ao infinito.`,
            r`**Trechos no eixo real:** um pedaço do eixo real faz parte do lugar se ficar **à esquerda de um número ímpar** de polos e zeros reais.`,
            r`**Assíntotas (para os $n-m$ ramos que vão ao infinito):** todas partem do centro $\sigma_a=\dfrac{\sum p-\sum z}{n-m}$ com ângulos $\theta_q=\dfrac{(2q+1)180^\circ}{n-m}$ ($q=0,1,\dots,n-m-1$).`,
            r`**Pontos de saída e cruzamento imaginário:** onde dois ramos se separam do eixo real vale $\dfrac{dK}{ds}=0$ (com $K=-\frac{1}{GH}$). Para achar onde cruza o eixo $j\omega$ (limite de estabilidade), use Routh-Hurwitz.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Lugar das raízes de G(s) = K / [s(s+4)]",
          open: true,
          statement: r`Para a malha unitária com $G(s)=\dfrac{K}{s(s+4)}$, determine os trechos no eixo real, as assíntotas, o ponto de saída do eixo real e o valor de $K$ que coloca os polos de malha fechada em $s=-2\pm j2$.`,
          understand: r`Temos $n=2$ polos reais (em $0$ e $-4$) e $m=0$ zeros. Vamos aplicar o roteiro passo a passo e depois usar o polinômio característico para achar $K$.`,
          steps: [
            r`**Eixo real:** andando da direita para a esquerda, só há número ímpar de polos à direita no intervalo entre $0$ e $-4$ (há $1$ polo à direita, o de $s=0$). Então o lugar no eixo real é o segmento $[-4, 0]$.`,
            r`**Assíntotas:** como $n-m=2$, há $2$ assíntotas com ângulos $\frac{180^\circ}{2}=90^\circ$ e $\frac{540^\circ}{2}=270^\circ$ ($\pm90^\circ$), centradas em $\sigma_a=\dfrac{0+(-4)}{2}=-2$.`,
            r`**Ponto de saída do eixo real:** de $1+\frac{K}{s(s+4)}=0$ tiramos $K=-s(s+4)=-s^2-4s$. Derivando e igualando a zero: $$\frac{dK}{ds}=-2s-4=0 \implies s=-2\quad (\text{com } K=4).$$ Para $K>4$, os polos sobem e descem pela reta vertical $\operatorname{Re}(s)=-2$.`,
            r`**Ganho para $s=-2\pm j2$:** o polinômio desejado é $(s+2-j2)(s+2+j2)=(s+2)^2+4=s^2+4s+8$. Comparando com $s^2+4s+K=0$, obtemos $K=8$.`,
          ],
          answer: r`Eixo real em $[-4,0]$, assíntotas $\pm90^\circ$ em $\sigma_a=-2$, saída em $s=-2$ ($K=4$) e $K=8$ para polos em $-2\pm j2$`,
          takeaway: r`Como os dois ramos ficam sempre no semiplano esquerdo ($\operatorname{Re}(s)<0$), esse sistema é estável para todo $K>0$ — mas aumentar $K$ acima de $4$ aumenta a oscilação.`,
        },
        {
          type: "checkpoint",
          question: r`Considere $G(s)=\dfrac{K}{(s+1)(s+3)(s+5)}$ com realimentação unitária. Quais trechos do eixo real pertencem ao lugar das raízes?`,
          options: [
            {
              label: r`Entre $-1$ e $-3$, e à esquerda de $-5$`,
              correct: true,
              feedback: r`Perfeito! Entre $-1$ e $-3$ há $1$ polo à direita (ímpar); entre $-3$ e $-5$ há $2$ polos (par, fora); à esquerda de $-5$ há $3$ polos (ímpar, dentro).`,
            },
            {
              label: r`Entre $0$ e $-1$, e entre $-3$ e $-5$`,
              feedback: r`Conte os polos à direita de cada trecho: entre $0$ e $-1$ há $0$ polos à direita (par), e entre $-3$ e $-5$ há $2$ polos (par). O lugar só fica onde a contagem é ímpar.`,
            },
            {
              label: r`Todo o semieixo negativo ($s<0$)`,
              feedback: r`Não: entre $-3$ e $-5$ existem $2$ polos à direita ($-1$ e $-3$), que é número par, então esse trecho não faz parte do lugar.`,
            },
          ],
        },
      ],
    },
    {
      id: "frequencia",
      title: "Resposta em frequência: Bode e margens de estabilidade",
      blocks: [
        {
          type: "text",
          text: r`Se você injetar uma senoide de frequência $\omega$ num sistema linear estável, a saída em regime será outra senoide de mesma frequência, apenas multiplicada pelo módulo $|G(j\omega)|$ e deslocada pela fase $\angle G(j\omega)$. O **diagrama de Bode** mostra isso em dois gráficos contra $\log\omega$: a **magnitude em decibéis** ($20\log_{10}|G(j\omega)|$) e a **fase em graus**.`,
        },
        {
          type: "intuition",
          title: "Por que usar decibéis e escala logarítmica?",
          text: r`Porque o logaritmo transforma multiplicação de fatores em **soma de gráficos**! Em vez de multiplicar curvas complicadas, você simplesmente soma retas: cada polo ou zero só "dobra" a inclinação a partir da sua frequência de corte.`,
        },
        {
          type: "list",
          items: [
            r`**Ganho constante $K$:** reta horizontal em $20\log_{10}K\text{ dB}$ e fase $0^\circ$ (para $K>0$). Dica rápida: $K=10\to 20\text{ dB}$; $K=2\to 6\text{ dB}$; $K=0{,}5\to -6\text{ dB}$.`,
            r`**Integrador $1/s$:** reta caindo a $-20\text{ dB/década}$ (passando por $0\text{ dB}$ em $\omega=1$) e fase fixa em $-90^\circ$.`,
            r`**Polo simples $\frac{1}{s/p+1}$:** plano até $\omega=p$; depois cai $-20\text{ dB/década}$ e perde $-90^\circ$ de fase (passando por $-45^\circ$ em $\omega=p$).`,
            r`**Zero simples $(s/z+1)$:** faz o oposto do polo — sobe $+20\text{ dB/década}$ e soma $+90^\circ$ de fase.`,
          ],
        },
        {
          type: "formula",
          title: "Margem de ganho (MG) e Margem de fase (MF)",
          text: r`$$MG=-20\log_{10}|G(j\omega_{180})|,\qquad MF=180^\circ+\angle G(j\omega_c)$$ $\omega_{180}$ é a frequência onde a fase cruza $-180^\circ$; $\omega_c$ é a frequência de cruzamento de ganho, onde $|G(j\omega_c)|=1$ ($0\text{ dB}$). Para sistemas de fase mínima, a malha fechada é estável quando $MG>0\text{ dB}$ e $MF>0^\circ$.`,
        },
        {
          type: "intuition",
          title: "O significado físico das margens",
          text: r`Na realimentação negativa, se a malha atrasar o sinal em $180^\circ$, ela inverte o sinal — e a realimentação negativa vira **realimentação positiva**! Se o ganho nessa frequência for $\ge1$ ($\ge0\text{ dB}$), o erro se realimenta e o sistema explode. Por isso, **MG** mede quanto você ainda pode aumentar o ganho antes de instabilizar, e **MF** mede quanto atraso de fase extra o sistema aguenta. Regra prática: $\zeta\approx\dfrac{MF}{100}$ (até uns $70^\circ$), então **$MF$ entre $45^\circ$ e $60^\circ$** costuma dar resposta rápida e bem amortecida.`,
        },
        {
          type: "warning",
          text: r`Cuidado com **atrasos puros de transporte** $e^{-sT}$ (como tubulações longas ou latência de rede): o módulo vale sempre $|e^{-j\omega T}|=1$ ($0\text{ dB}$), então ele não mexe no ganho, mas **subtrai $\omega T$ radianos da fase**, devorando a margem de fase e podendo instabilizar a malha!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Calculando margens de ganho e de fase na mão",
          open: true,
          statement: r`Para a malha aberta $G(s)=\dfrac{6}{s(s+1)(s+2)}$, calcule a frequência de cruzamento de fase $\omega_{180}$ e a **margem de ganho (MG)**.`,
          understand: r`Para achar $\omega_{180}$, escrevemos $G(j\omega)$ e descobrimos em que frequência $\omega$ a parte imaginária do denominador zera (ou onde a soma das fases dos polos bate em $-180^\circ$). Depois calculamos o módulo $|G(j\omega_{180})|$ e passamos para decibéis.`,
          steps: [
            r`**Substitua $s=j\omega$ e analise a fase:** o fator $j\omega$ na origem já contribui com $-90^\circ$. Para a fase total ser $-180^\circ$, os outros dois polos precisam somar mais $-90^\circ$: $$-90^\circ - \arctg(\omega) - \arctg\left(\frac{\omega}{2}\right) = -180^\circ \implies \arctg(\omega) + \arctg\left(\frac{\omega}{2}\right)=90^\circ.$$`,
            r`**Ache $\omega_{180}$ abrindo o denominador:** um jeito ainda mais rápido é multiplicar $(j\omega+1)(j\omega+2) = (2-\omega^2)+j3\omega$ e multiplicar por $j\omega$: $$G(j\omega)=\frac{6}{-3\omega^2 + j\omega(2-\omega^2)}.$$ Para a fase ser $-180^\circ$, o denominador precisa ser **real negativo**, ou seja, a parte imaginária zera: $$\omega(2-\omega^2)=0 \implies \omega_{180}=\sqrt{2}\text{ rad/s}\quad (\text{já que }\omega>0).$$`,
            r`**Calcule $|G(j\omega_{180})|$ e a margem de ganho:** em $\omega_{180}=\sqrt{2}$, o denominador real vale $-3(\sqrt{2})^2=-6$, logo $$|G(j\sqrt{2})|=\frac{6}{|-6|}=1 \implies MG = -20\log_{10}(1)=0\text{ dB}.$$`,
          ],
          answer: r`$\omega_{180}=\sqrt{2}\text{ rad/s}$ e $MG=0\text{ dB}$ (exatamente no limite de estabilidade!)`,
          pitfalls: [
            r`Achar que $MG>1$ significa estável em dB: na escala linear o ganho precisa ser $<1$, o que em decibéis significa $MG>0\text{ dB}$. Aqui, como $|G(j\sqrt{2})|=1$, qualquer aumento de ganho acima de $6$ instabiliza a malha.`,
          ],
          takeaway: r`Para achar $\omega_{180}$ sem calculadora de arctg, multiplique o denominador com $s=j\omega$ e iguale a parte imaginária a zero!`,
        },
        {
          type: "checkpoint",
          question: r`No cruzamento de ganho ($\omega_c$, onde $|G(j\omega_c)|=0\text{ dB}$), você lê no diagrama de Bode que a fase é $\angle G(j\omega_c)=-130^\circ$. Qual é a margem de fase e o amortecimento aproximado?`,
          options: [
            {
              label: r`$MF=50^\circ$ e $\zeta\approx0{,}5$`,
              correct: true,
              feedback: r`Isso mesmo! $MF=180^\circ+(-130^\circ)=50^\circ$, e pela regra prática $\zeta\approx MF/100=0{,}5$ — uma resposta bem equilibrada.`,
            },
            {
              label: r`$MF=-50^\circ$ (instável)`,
              feedback: r`Cuidado com a fórmula: $MF=180^\circ+\angle G(j\omega_c)=180^\circ-130^\circ=+50^\circ>0$, então ainda há $50^\circ$ de folga antes de bater em $-180^\circ$.`,
            },
            {
              label: r`$MF=130^\circ$ e $\zeta\approx1{,}3$`,
              feedback: r`Você leu a própria fase em vez da distância até $-180^\circ$. A margem é sempre $180^\circ+\angle G(j\omega_c)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "compensadores",
      title: "Compensadores em avanço e em atraso",
      blocks: [
        {
          type: "text",
          text: r`Às vezes só girar o ganho $K$ não basta: aumentar $K$ para reduzir o erro em regime derruba a margem de fase e deixa o sistema oscilando demais. Nesses casos, inserimos um **compensador de fase** de primeira ordem para moldar o ganho e a fase exatamente onde precisamos.`,
        },
        {
          type: "formula",
          title: "Compensador de primeira ordem",
          text: r`$$C(s)=K_c\frac{s+z}{s+p}$$ No compensador em **avanço** ($z<p$), a fase positiva máxima adicionada ocorre em $\omega_m=\sqrt{zp}$ e vale $\sen\phi_m=\dfrac{p-z}{p+z}$.`,
        },
        {
          type: "compare",
          title: "Avanço de fase vs. Atraso de fase",
          left: {
            label: "Avanço de fase (z < p)",
            tone: "neutral",
            items: [
              r`O zero atua antes do polo: **soma fase positiva** perto do cruzamento $\omega_c$.`,
              r`**Objetivo:** aumentar a margem de fase, acelerar a resposta e reduzir o sobressinal (melhora o **transitório**).`,
              r`**Parente no PID:** age como um **PD com filtro** (evita o ganho infinito em alta frequência).`,
            ],
          },
          right: {
            label: "Atraso de fase (z > p, perto da origem)",
            tone: "neutral",
            items: [
              r`O polo vem antes do zero, bem perto de $s=0$: **eleva o ganho em baixa frequência** sem mexer quase nada na fase em $\omega_c$.`,
              r`**Objetivo:** diminuir o **erro em regime permanente** preservando a estabilidade atual.`,
              r`**Parente no PID:** age como um **PI aproximado** (reduz o erro por um fator $z/p$).`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como escolher o compensador certo na prova",
          steps: [
            r`**Sistema estável e com erro bom, mas lento ou com muito sobressinal?** Use **avanço de fase ($z<p$)** para injetar fase positiva em $\omega_c$, aumentar a margem de fase e acelerar o transitório.`,
            r`**Transitório e margem de fase já estão ótimos, mas o erro em regime está grande?** Use **atraso de fase ($z>p$, bem perto de $0$)** para subir o ganho em baixa frequência sem bagunçar $\omega_c$.`,
            r`**Precisa melhorar os dois ao mesmo tempo?** Combine ambos em série (**avanço-atraso**).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Calculando a fase máxima de um compensador em avanço",
          open: true,
          statement: r`Dado o compensador $C(s)=4\dfrac{s+2}{s+8}$, identifique se é de avanço ou atraso, calcule a frequência $\omega_m$ em que ele fornece a maior contribuição de fase e determine esse ângulo máximo $\phi_m$.`,
          understand: r`Comparamos a posição do zero ($-z$) e do polo ($-p$) em módulo: se o zero está mais perto da origem ($z<p$), ele age primeiro somando fase positiva (avanço). A frequência do pico de fase é a média geométrica entre $z$ e $p$.`,
          steps: [
            r`**Compare $z$ e $p$:** o zero está em $s=-2$ ($z=2$) e o polo em $s=-8$ ($p=8$). Como $z<p$, trata-se de um compensador em **avanço de fase**.`,
            r`**Calcule a frequência de fase máxima $\omega_m$:** $$\omega_m = \sqrt{zp} = \sqrt{2\cdot 8} = \sqrt{16} = 4\text{ rad/s}.$$`,
            r`**Calcule o ângulo máximo $\phi_m$:** $$\sen\phi_m = \frac{p-z}{p+z} = \frac{8-2}{8+2} = \frac{6}{10} = 0{,}6 \implies \phi_m = \arcsen(0{,}6) \approx 36{,}9^\circ.$$`,
          ],
          answer: r`Compensador em avanço, com $\phi_m\approx 36{,}9^\circ$ ocorrendo em $\omega_m=4\text{ rad/s}$`,
          takeaway: r`Na prática, um único estágio em avanço não costuma passar de $50^\circ$ a $60^\circ$ de fase extra porque razões $p/z$ muito grandes amplificam ruído em alta frequência.`,
        },
        {
          type: "text",
          text: r`E se o projeto exigir melhorar **tanto** o transitório **quanto** o erro em regime ao mesmo tempo? Basta combinar os dois blocos em série num **compensador avanço-atraso** — exatamente a versão em frequência do controlador **PID**.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(
        r`Qual termo do controlador PID elimina o erro em regime permanente para uma entrada degrau?`,
        r`Qual termo adiciona um integrador ($1/s$) à malha?`,
        [
          r`O termo **integral (I)** adiciona um polo na origem ($K_i/s$), transformando um processo tipo 0 em tipo 1 e zerando o erro ao degrau.`,
        ],
        r`O termo integral (I)`,
      ),
      ex(
        r`No PID, qual termo age como um "freio" antecipado para reduzir o sobressinal?`,
        r`Ele olha para a taxa de variação do erro.`,
        [r`O termo **derivativo (D)** responde a $\frac{de}{dt}$ e amortece a aproximação ao alvo.`],
        r`O termo derivativo (D)`,
      ),
      ex(
        r`Onde começa o lugar das raízes quando $K=0$?`,
        r`Em $1+KG(s)H(s)=0$, o que sobra quando $K\to0$?`,
        [r`As raízes coincidem com os polos de malha aberta ($G(s)H(s)=\infty$).`],
        r`Nos polos de malha aberta`,
      ),
      ex(
        r`Quantos dB vale um ganho de $10$?`,
        r`Use $20\log_{10}K$.`,
        [r`$20\log_{10}(10)=20\cdot 1=20\text{ dB}$.`],
        r`$20\text{ dB}$`,
      ),
      ex(
        r`Qual a margem de fase quando $\angle G(j\omega_c)=-135^\circ$ no cruzamento de ganho?`,
        r`$MF=180^\circ+\angle G(j\omega_c)$.`,
        [r`$MF=180^\circ-135^\circ=45^\circ$.`],
        r`$45^\circ$`,
      ),
    ],
    [
      exm(
        r`Pelo método de Ziegler-Nichols em malha fechada, um sistema oscila de forma sustentada com $K_u=20$ e $P_u=0{,}5\text{ s}$. Calcule os ganhos $K_p$, $K_i$ e $K_d$ do PID.`,
        r`Use $K_p=0{,}6K_u$, $T_i=P_u/2$, $T_d=P_u/8$ e depois converta para a forma paralela.`,
        [
          r`$K_p=0{,}6\cdot 20=12$.`,
          r`$T_i=\dfrac{0{,}5}{2}=0{,}25\text{ s}$ e $T_d=\dfrac{0{,}5}{8}=0{,}0625\text{ s}$.`,
          r`Convertendo: $K_i=\dfrac{K_p}{T_i}=\dfrac{12}{0{,}25}=48\text{ s}^{-1}$ e $K_d=K_p T_d=12\cdot 0{,}0625=0{,}75\text{ s}$.`,
        ],
        r`$K_p=12$, $K_i=48\text{ s}^{-1}$, $K_d=0{,}75\text{ s}$`,
        {
          understand: r`A tabela de Ziegler-Nichols entrega $K_p, T_i, T_d$ (forma padrão); para achar $K_i$ e $K_d$ (forma paralela), sempre convertemos multiplicando/dividindo por $K_p$.`,
          pitfalls: [r`Escrever $K_i=1/T_i=4$ esquecendo de multiplicar por $K_p$.`],
          takeaway: r`$K_i=K_p/T_i$ e $K_d=K_p T_d$ — cheque sempre as unidades ($\text{s}^{-1}$ e $\text{s}$).`,
        },
      ),
      ex(
        r`$G(s)=\dfrac{K}{s(s+2)}$: em qual parte do eixo real está o lugar das raízes?`,
        r`Fica à esquerda de um número ímpar de polos reais.`,
        [r`Os polos estão em $0$ e $-2$. Entre $0$ e $-2$ há $1$ polo à direita (ímpar); à esquerda de $-2$ há $2$ polos (par).`],
        r`Entre $0$ e $-2$`,
      ),
      ex(
        r`Assíntotas de $G(s)=\dfrac{K}{s(s+1)(s+5)}$: ângulos e centro.`,
        r`$n=3$, $m=0$, então $n-m=3$.`,
        [
          r`Ângulos: $\dfrac{(2q+1)180^\circ}{3}$ para $q=0,1,2\implies 60^\circ, 180^\circ, 300^\circ$ (ou $\pm60^\circ$ e $180^\circ$).`,
          r`Centro: $\sigma_a=\dfrac{0+(-1)+(-5)}{3}=-2$.`,
        ],
        r`$\pm60^\circ$ e $180^\circ$, centradas em $-2$`,
      ),
      ex(
        r`Se $|G(j\omega_{180})|=0{,}25$, qual é a margem de ganho em dB?`,
        r`$MG=-20\log_{10}|G(j\omega_{180})|$.`,
        [r`$-20\log_{10}(0{,}25)=20\log_{10}(4)\approx12{,}04\text{ dB}$.`],
        r`$\approx12\text{ dB}$`,
      ),
      ex(
        r`Com margem de fase de $50^\circ$, que fator de amortecimento $\zeta$ aproximado se espera?`,
        r`Regra prática: $\zeta\approx MF/100$.`,
        [r`$\zeta\approx\dfrac{50}{100}=0{,}5$.`],
        r`$\zeta\approx0{,}5$`,
      ),
    ],
    [
      exm(
        r`Um processo $G(s)=\dfrac{1}{s+1}$ usa controlador PI $C(s)=K_p+\dfrac{K_i}{s}$ em realimentação unitária. Mostre por que o erro ao degrau some e calcule os polos de malha fechada para $K_p=3$ e $K_i=4$.`,
        r`Escreva $C(s)G(s)$ e depois a equação característica $1+C(s)G(s)=0$.`,
        [
          r`Malha aberta: $C(s)G(s)=\dfrac{K_p s+K_i}{s(s+1)}$, que é tipo 1 $\implies K_p^{\text{est}}=\infty\implies e_{ss}=0$.`,
          r`Equação característica: $s(s+1)+K_p s+K_i=s^2+(1+K_p)s+K_i=0$.`,
          r`Para $K_p=3$ e $K_i=4$: $s^2+4s+4=(s+2)^2=0\implies$ polo duplo em $s=-2$ (estável e criticamente amortecido!).`,
        ],
        r`Erro zero (tipo 1); polos de malha fechada em $s=-2$ (duplo)`,
        {
          understand: r`Além de zerar o erro pelo integrador, o PI permite posicionar os dois polos da malha fechada escolhendo $K_p$ e $K_i$.`,
          pitfalls: [r`Esquecer de confirmar que os polos de malha fechada são estáveis antes de afirmar que $e_{ss}=0$.`],
          takeaway: r`Num processo de 1ª ordem, um controlador PI tem dois graus de liberdade ($K_p, K_i$) e permite alocar os dois polos onde você quiser.`,
        },
      ),
      ex(
        r`Ponto de saída do eixo real e ganho $K$ para polos em $-2\pm j2$ em $G(s)=\dfrac{K}{s(s+4)}$.`,
        r`Isole $K=-s(s+4)$ e faça $\frac{dK}{ds}=0$; depois compare $s^2+4s+K$ com $(s+2)^2+4$.`,
        [
          r`$\dfrac{dK}{ds}=-2s-4=0\implies s=-2$.`,
          r`$(s+2)^2+4=s^2+4s+8\implies K=8$.`,
        ],
        r`Saída em $s=-2$; $K=8$`,
      ),
      ex(
        r`$G(s)=\dfrac{10}{s+1}$: calcule módulo (em dB) e fase em $\omega=1\text{ rad/s}$.`,
        r`$|G(j\omega)|=\frac{10}{\sqrt{1+\omega^2}}$, $\angle G(j\omega)=-\arctan\omega$.`,
        [r`$|G(j1)|=\dfrac{10}{\sqrt2}\approx7{,}07\to 20\log_{10}(7{,}07)\approx17\text{ dB}$; fase $-\arctan(1)=-45^\circ$.`],
        r`$\approx17\text{ dB}$ e $-45^\circ$`,
      ),
      ex(
        r`Calcule a margem de fase de $G(s)=\dfrac{4}{s(s+2)}$.`,
        r`Ache $\omega_c$ resolvendo $|G(j\omega_c)|=1$ e depois calcule a fase nessa frequência.`,
        [
          r`$|G(j\omega)|=\dfrac{4}{\omega\sqrt{\omega^2+4}}=1\implies \omega^4+4\omega^2-16=0\implies \omega_c^2=-2+\sqrt{20}\approx2{,}47\implies \omega_c\approx1{,}57\text{ rad/s}$.`,
          r`Fase: $-90^\circ-\arctan\left(\dfrac{1{,}57}{2}\right)\approx-90^\circ-38{,}1^\circ=-128{,}1^\circ$.`,
          r`$MF=180^\circ-128{,}1^\circ=51{,}9^\circ$.`,
        ],
        r`$MF\approx51{,}9^\circ$`,
      ),
      ex(
        r`Compensador $C(s)=\dfrac{s+1}{s+10}$: é de avanço ou atraso? Qual a fase máxima adicionada e em que frequência ela ocorre?`,
        r`Compare $z$ e $p$, e use $\sen\phi_m=\frac{p-z}{p+z}$ em $\omega_m=\sqrt{zp}$.`,
        [
          r`$z=1<p=10$: compensador em **avanço**.`,
          r`$\sen\phi_m=\dfrac{10-1}{10+1}=\dfrac{9}{11}\approx0{,}818\implies \phi_m\approx54{,}9^\circ$, em $\omega_m=\sqrt{1\cdot10}=\sqrt{10}\approx3{,}16\text{ rad/s}$.`,
        ],
        r`Avanço, com $\phi_m\approx54{,}9^\circ$ em $\omega_m=\sqrt{10}\text{ rad/s}$`,
      ),
    ],
    [
      exm(
        r`Para $G(s)=\dfrac{K}{(s+1)(s+2)(s+3)}$, ache o ganho crítico $K_u$ e a frequência de oscilação $\omega_u$ onde o lugar das raízes cruza o eixo imaginário, e use Ziegler-Nichols para sintonizar um PID.`,
        r`Aplique Routh-Hurwitz em $s^3+6s^2+11s+(6+K)=0$ para achar $K_u$ e $\omega_u$, depois $P_u=2\pi/\omega_u$.`,
        [
          r`Polinômio característico: $(s+1)(s+2)(s+3)+K=s^3+6s^2+11s+6+K=0$.`,
          r`Por Routh, o limite de estabilidade é $6\cdot 11=6+K_u\implies K_u=60$.`,
          r`Equação auxiliar da linha $s^2$: $6s^2+66=0\implies s=\pm j\sqrt{11}$, logo $\omega_u=\sqrt{11}\approx3{,}32\text{ rad/s}$ e $P_u=\dfrac{2\pi}{\sqrt{11}}\approx1{,}89\text{ s}$.`,
          r`PID por Ziegler-Nichols: $K_p=0{,}6\cdot60=36$, $T_i=P_u/2\approx0{,}95\text{ s}$, $T_d=P_u/8\approx0{,}24\text{ s}$.`,
        ],
        r`$K_u=60$, $\omega_u=\sqrt{11}\approx3{,}32\text{ rad/s}$; PID com $K_p=36$, $T_i\approx0{,}95\text{ s}$, $T_d\approx0{,}24\text{ s}$`,
        {
          understand: r`Esta questão junta Routh-Hurwitz, lugar das raízes e sintonia de PID: em vez de testar na bancada, calculamos $K_u$ e $P_u$ analiticamente pelo cruzamento do eixo imaginário!`,
          pitfalls: [r`Usar $\omega_u$ diretamente no lugar de $P_u$ na tabela de Ziegler-Nichols: a tabela usa o **período** $P_u=2\pi/\omega_u$.`],
          takeaway: r`Routh-Hurwitz te dá $K_u$ e $\omega_u$ no papel; converter $\omega_u\to P_u=2\pi/\omega_u$ desbloqueia Ziegler-Nichols analiticamente.`,
        },
      ),
      ex(
        r`Por que a ação derivativa pura ($K_d s$) não se implementa assim na prática, e o que acontece se houver saturação do atuador num controlador PI/PID?`,
        r`Pense no ganho em alta frequência (ruído) e na acumulação da integral (windup).`,
        [
          r`Derivada pura: $|K_d j\omega|=K_d\omega\to\infty$ amplifica ruído de alta frequência; usa-se derivada filtrada $\dfrac{K_d s}{1+T_f s}$.`,
          r`Saturação: com o atuador travado no limite, a integral continua acumulando erro (windup) e causa grande sobressinal ao inverter; resolve-se com **anti-windup**.`,
        ],
        r`Derivada pura amplifica ruído (usa-se filtro); saturação causa windup integral (usa-se anti-windup)`,
      ),
      ex(
        r`Para $G(s)=\dfrac{K}{s(s+1)}$, qual $K$ dá erro à rampa de $0{,}05$? Esse ganho piora o amortecimento?`,
        r`Calcule $K_v=\lim_{s\to0}sG(s)$ e depois $\zeta$ na malha fechada $s^2+s+K=0$.`,
        [
          r`$K_v=K\implies e_{\text{rampa}}=\dfrac{1}{K}=0{,}05\implies K=20$.`,
          r`Malha fechada: $s^2+s+20=0$ tem $\omega_n=\sqrt{20}$ e $\zeta=\dfrac{1}{2\sqrt{20}}\approx0{,}11$ (muito oscilatório!).`,
        ],
        r`$K=20$, mas com $\zeta\approx0{,}11$; precisa de compensação (avanço, atraso ou ação D)`,
      ),
      ex(
        r`Com um atraso puro $e^{-sT}$ na malha, o que acontece com a margem de fase?`,
        r`Calcule módulo e fase de $e^{-j\omega T}$.`,
        [r`$|e^{-j\omega T}|=1$ (não muda $\omega_c$), mas a fase perde $-\omega_c T\text{ rad}$ (ou $-\frac{180^\circ}{\pi}\omega_c T$).`],
        r`Diminui em $\omega_c T$ radianos, podendo instabilizar a malha`,
      ),
      ex(
        r`Se um sistema com controle PID está oscilando com alta frequência por causa de ruído no sensor, mas tem boa resposta geral ao degrau, o que você deve ajustar?`,
        r`Qual termo do PID amplifica ruído de alta frequência?`,
        [
          r`O termo derivativo amplifica variações rápidas (ruído).`,
          r`Reduzir $K_d$ ou aumentar a constante de filtro $T_f$ em $\dfrac{K_d s}{1+T_f s}$ corta o ruído de alta frequência sem prejudicar o erro em regime.`,
        ],
        r`Filtrar melhor a derivada (aumentar $T_f$) ou reduzir $K_d$`,
      ),
    ],
  ],
  moreTopics: [],
};

export const metodosControle: Lesson = {
  slug: "metodos-de-controle",
  title: "Métodos de Controle",
  summary:
    "Espaço de estados, controlabilidade e observabilidade, alocação de polos, observadores, controle digital e estruturas como cascata e feedforward.",
  goals: [
    "Escrever modelos em espaço de estados e passar para função de transferência",
    "Testar controlabilidade e observabilidade",
    "Projetar realimentação de estados por alocação de polos",
    "Entender observadores e o princípio da separação",
    "Conhecer controle digital, cascata e feedforward",
  ],
  sections: [
    {
      id: "por-que-estados",
      title: "Por que ir além da função de transferência?",
      blocks: [
        {
          type: "text",
          text: r`A função de transferência $G(s)$ funcionou muito bem até aqui, mas ela tem três limitações sérias no mundo real: foi feita para sistemas com **uma entrada e uma saída (SISO)**, exige **condições iniciais nulas** e funciona como uma "caixa-preta" que só mostra a saída externa, escondendo o que acontece lá dentro.`,
        },
        {
          type: "intuition",
          title: "Da caixa-preta para o painel de instrumentos",
          text: r`Imagine controlar um foguete ou um carro autônomo: você não tem só uma entrada e uma saída — tem empuxo, leme, posição, velocidade, ângulo de inclinação e aceleração. O **espaço de estados** abre a tampa da caixa-preta e acompanha todas as variáveis internas que guardam a energia e a memória do sistema em um único vetor $x(t)$.`,
        },
        {
          type: "list",
          items: [
            r`**Sistemas multivariáveis (MIMO):** várias entradas $u$ e várias saídas $y$ tratadas com a mesma álgebra matricial limpa.`,
            r`**Visão interna completa:** revela modos ocultos (instáveis!) que poderiam sumir num cancelamento polo–zero da função de transferência.`,
            r`**Projeto direto no tempo:** permite posicionar todos os polos por **alocação de polos**, estimar variáveis sem sensor via **observadores** e otimizar energia com **LQR**.`,
          ],
        },
      ],
    },
    {
      id: "estados",
      title: "Espaço de estados, controlabilidade e observabilidade",
      blocks: [
        {
          type: "text",
          text: r`Em vez de escrever uma EDO de ordem $n$ envolvendo derivadas altas da saída, reescrevemos qualquer sistema linear como um sistema de **$n$ equações diferenciais de 1ª ordem** organizadas em matrizes. O vetor $x(t)\in\mathbb R^n$ é o **vetor de estados** (o menor conjunto de variáveis cujo valor atual + entrada futura determinam todo o futuro do sistema).`,
        },
        {
          type: "formula",
          title: "Modelo em espaço de estados e conversão para G(s)",
          text: r`$$\dot x = Ax + Bu,\qquad y = Cx + Du$$ $$G(s)=C(sI-A)^{-1}B+D$$ Aqui $A$ ($n\times n$) é a matriz de dinâmica, $B$ ($n\times m$) liga as entradas aos estados, $C$ ($p\times n$) mede os estados na saída e $D$ ($p\times m$) é a transmissão direta (em sistemas físicos comuns, $D=0$). Os **polos** do sistema são os autovalores de $A$, ou seja, as raízes de $\det(sI-A)=0$.`,
        },
        {
          type: "recipe",
          title: "Como transformar uma EDO em espaço de estados (forma canônica)",
          steps: [
            r`**Defina os estados:** para uma EDO de ordem $n$ sem derivadas da entrada (ex.: $\ddot y + a_1\dot y + a_0 y = bu$), escolha a saída e suas derivadas: $x_1 = y,\; x_2 = \dot y,\; \dots,\; x_n = y^{(n-1)}$.`,
            r`**Derive cada estado:** as primeiras equações saem direto da definição ($\dot x_1 = x_2$, $\dot x_2 = x_3$, ...), e a última sai isolando $y^{(n)}$ na EDO original.`,
            r`**Monte as matrizes $A, B, C, D$:** para $\ddot y+a_1\dot y+a_0 y=bu$, obtemos $A=\begin{bmatrix}0&1\\-a_0&-a_1\end{bmatrix}$, $B=\begin{bmatrix}0\\b\end{bmatrix}$, $C=\begin{bmatrix}1&0\end{bmatrix}$ e $D=0$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Da EDO ao espaço de estados e de volta para G(s)",
          open: true,
          statement: r`Escreva o sistema $\ddot y + 5\dot y + 6y = 2u$ em espaço de estados e use $G(s)=C(sI-A)^{-1}B$ para confirmar a função de transferência e os polos.`,
          understand: r`Como a EDO tem ordem $2$, precisamos de $2$ variáveis de estado: $x_1=y$ e $x_2=\dot y$. Depois de montar $A, B, C$, invertemos a matriz $2\times 2$ $(sI-A)$ para recuperar $G(s)$.`,
          steps: [
            r`**Escreva as equações de estado:** com $x_1=y$ e $x_2=\dot y$, temos $\dot x_1=x_2$ e, isolando $\ddot y$ na EDO, $$\dot x_2 = -6y - 5\dot y + 2u = -6x_1 - 5x_2 + 2u.$$`,
            r`**Monte as matrizes:** $$A=\begin{bmatrix}0 & 1 \\ -6 & -5\end{bmatrix},\qquad B=\begin{bmatrix}0 \\ 2\end{bmatrix},\qquad C=\begin{bmatrix}1 & 0\end{bmatrix},\qquad D=0.$$`,
            r`**Calcule $(sI-A)$ e seu determinante (os polos):** $$sI-A=\begin{bmatrix}s & -1 \\ 6 & s+5\end{bmatrix} \implies \det(sI-A)=s(s+5)-(-1)(6)=s^2+5s+6=(s+2)(s+3).$$ Os polos (autovalores de $A$) estão em $s=-2$ e $s=-3$.`,
            r`**Inverta $(sI-A)$ e multiplique por $C$ e $B$:** $$(sI-A)^{-1}=\frac{1}{s^2+5s+6}\begin{bmatrix}s+5 & 1 \\ -6 & s\end{bmatrix} \implies G(s)=\frac{1}{s^2+5s+6}\begin{bmatrix}1 & 0\end{bmatrix}\begin{bmatrix}s+5 & 1 \\ -6 & s\end{bmatrix}\begin{bmatrix}0 \\ 2\end{bmatrix}=\frac{2}{s^2+5s+6}.$$`,
          ],
          answer: r`$A=\begin{bmatrix}0&1\\-6&-5\end{bmatrix}$, $B=\begin{bmatrix}0\\2\end{bmatrix}$, $C=\begin{bmatrix}1&0\end{bmatrix}$, polos em $-2$ e $-3$, e $G(s)=\dfrac{2}{s^2+5s+6}$`,
          takeaway: r`Na forma companheira (ou canônica), os coeficientes da EDO aparecem com sinal trocado na última linha de $A$.`,
        },
        {
          type: "text",
          text: r`Antes de tentar controlar um sistema pelo espaço de estados, precisamos checar duas perguntas fundamentais: o atuador $u$ realmente consegue mexer em **todos** os estados? E os sensores em $y$ realmente permitem enxergar **todos** os estados? Essas duas propriedades são a **controlabilidade** e a **observabilidade**.`,
        },
        {
          type: "formula",
          title: "Testes de controlabilidade e observabilidade (Kalman)",
          text: r`$$\mathcal C=\begin{bmatrix}B & AB & \cdots & A^{n-1}B\end{bmatrix},\qquad \mathcal O=\begin{bmatrix}C \\ CA \\ \vdots \\ CA^{n-1}\end{bmatrix}$$ O par $(A,B)$ é **controlável** se $\mathcal C$ tem posto completo ($n$); o par $(A,C)$ é **observável** se $\mathcal O$ tem posto completo ($n$). Para sistemas SISO ($m=p=1$), $\mathcal C$ e $\mathcal O$ são quadradas $n\times n$: basta conferir se $\det(\mathcal C)\ne 0$ e $\det(\mathcal O)\ne 0$.`,
        },
        {
          type: "intuition",
          title: "O que significa falhar em um dos testes?",
          text: r`Se o sistema **não é controlável**, existe alguma direção no espaço de estados onde a entrada $u$ não tem influência nenhuma (por exemplo, um atuador ligado só em uma das duas salas térmicas isoladas) — se esse modo for instável, nenhum controlador no mundo consegue estabilizá-lo! Se **não é observável**, existe um movimento interno que acontece "no escuro", invisível para o sensor $y$ (como medir apenas a velocidade de um carro e querer saber em que quilômetro da estrada ele está sem marco inicial).`,
        },
        {
          type: "warning",
          text: r`Cuidado com cancelamentos polo–zero na função de transferência! Se um modo é não controlável ou não observável, ele **desaparece** de $G(s)=C(sI-A)^{-1}B$. O sistema pode parecer estável olhando só para $G(s)$ e, mesmo assim, ter um estado interno explodindo em silêncio.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Testando controlabilidade e observabilidade",
          open: true,
          statement: r`Verifique se o sistema do Exemplo 1, com $A=\begin{bmatrix}0&1\\-6&-5\end{bmatrix}$, $B=\begin{bmatrix}0\\2\end{bmatrix}$ e $C=\begin{bmatrix}1&0\end{bmatrix}$, é completamente controlável e observável.`,
          understand: r`Como $n=2$ e o sistema tem $1$ entrada e $1$ saída, tanto $\mathcal C=[B\;\;AB]$ quanto $\mathcal O=\begin{bmatrix}C\\CA\end{bmatrix}$ são matrizes $2\times 2$. Basta montá-las e verificar se o determinante é diferente de zero.`,
          steps: [
            r`**Calcule $AB$ e monte $\mathcal C$:** $$AB=\begin{bmatrix}0 & 1 \\ -6 & -5\end{bmatrix}\begin{bmatrix}0 \\ 2\end{bmatrix}=\begin{bmatrix}2 \\ -10\end{bmatrix} \implies \mathcal C=\begin{bmatrix}0 & 2 \\ 2 & -10\end{bmatrix}.$$`,
            r`**Teste o posto de $\mathcal C$:** $\det(\mathcal C)=0\cdot(-10)-2\cdot 2=-4\ne 0$. Logo $\mathcal C$ tem posto $2$: o sistema é **controlável**.`,
            r`**Calcule $CA$ e monte $\mathcal O$:** $$CA=\begin{bmatrix}1 & 0\end{bmatrix}\begin{bmatrix}0 & 1 \\ -6 & -5\end{bmatrix}=\begin{bmatrix}0 & 1\end{bmatrix} \implies \mathcal O=\begin{bmatrix}1 & 0 \\ 0 & 1\end{bmatrix}.$$`,
            r`**Teste o posto de $\mathcal O$:** $\det(\mathcal O)=1\ne 0$. Logo $\mathcal O$ tem posto $2$: o sistema é **observável**.`,
          ],
          answer: r`Sim: $\det(\mathcal C)=-4\ne 0$ (controlável) e $\det(\mathcal O)=1\ne 0$ (observável)`,
        },
        {
          type: "checkpoint",
          question: r`Considere dois sistemas desacoplados: $A=\begin{bmatrix}-1&0\\0&2\end{bmatrix}$ com $B=\begin{bmatrix}1\\0\end{bmatrix}$. Esse sistema é controlável?`,
          options: [
            {
              label: r`Sim, porque a primeira entrada tem ganho $1$`,
              feedback: r`Olhe para $\mathcal C=[B\;\;AB]$: $AB=\begin{bmatrix}-1\\0\end{bmatrix}$, então a segunda linha de $\mathcal C$ é toda zero ($\det\mathcal C=0$). O estado $x_2$ tem polo $+2$ (instável!) e não recebe nenhuma ação de $u$.`,
            },
            {
              label: r`Não, porque a segunda linha de $\mathcal C$ é nula e $u$ não afeta o modo $s=+2$`,
              correct: true,
              feedback: r`Exato! Como $B=\begin{bmatrix}1\\0\end{bmatrix}$ e $AB=\begin{bmatrix}-1\\0\end{bmatrix}$, $\mathcal C=\begin{bmatrix}1&-1\\0&0\end{bmatrix}$ tem posto $1<2$. O segundo estado evolui por conta própria ($\dot x_2=2x_2$) sem controle.`,
            },
          ],
        },
      ],
    },
    {
      id: "alocacao",
      title: "Alocação de polos, observadores e LQR",
      blocks: [
        {
          type: "text",
          text: r`No controle clássico (PID ou avanço/atraso), você realimenta apenas a **saída** $y(t)$ e fica restrito ao lugar das raízes. No espaço de estados, se você realimentar o **vetor de estados inteiro** através de uma matriz de ganhos $K$, ganha liberdade total para colocar todos os polos de malha fechada exatamente onde desejar!`,
        },
        {
          type: "formula",
          title: "Realimentação de estados e alocação de polos",
          text: r`$$u = -Kx + r \qquad\Longrightarrow\qquad \dot x = (A - BK)x + Br$$ Se o par $(A,B)$ for **controlável**, sempre existe um ganho $K=[k_1\;\;k_2\;\;\cdots\;\;k_n]$ que faz $\det(sI - A + BK)$ coincidir com qualquer polinômio característico desejado $p_{\text{des}}(s)$.`,
        },
        {
          type: "recipe",
          title: "Como projetar K por alocação de polos (passo a passo)",
          steps: [
            r`**Escreva o polinômio desejado:** multiplique os fatores das posições de polos escolhidas: $p_{\text{des}}(s)=(s-p_1)(s-p_2)\cdots(s-p_n)$.`,
            r`**Monte a matriz $(A-BK)$:** com $K=[k_1\;\;k_2\;\;\dots]$, subtraia $BK$ de $A$.`,
            r`**Calcule $\det(sI - A + BK)$** deixando os $k_i$ simbólicos.`,
            r`**Iguale coeficiente por coeficiente** com $p_{\text{des}}(s)$ para achar $k_1, k_2, \dots$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Projetando realimentação de estados",
          open: true,
          statement: r`Para o sistema $A=\begin{bmatrix}0&1\\0&-2\end{bmatrix}$ e $B=\begin{bmatrix}0\\1\end{bmatrix}$, projete o ganho $K=\begin{bmatrix}k_1 & k_2\end{bmatrix}$ com $u=-Kx$ que aloca os polos de malha fechada em $s=-3$ e $s=-4$.`,
          understand: r`Em malha aberta, os polos estão em $0$ e $-2$. Queremos mover ambos para $-3$ e $-4$ calculando o polinômio característico de $(A-BK)$ e igualando ao polinômio desejado $(s+3)(s+4)$.`,
          steps: [
            r`**Monte o polinômio desejado:** $$p_{\text{des}}(s)=(s+3)(s+4)=s^2+7s+12.$$`,
            r`**Calcule $A-BK$:** $$A-BK=\begin{bmatrix}0 & 1 \\ 0 & -2\end{bmatrix}-\begin{bmatrix}0 \\ 1\end{bmatrix}\begin{bmatrix}k_1 & k_2\end{bmatrix}=\begin{bmatrix}0 & 1 \\ -k_1 & -2-k_2\end{bmatrix}.$$`,
            r`**Calcule $\det(sI - (A-BK))$:** $$\det\begin{bmatrix}s & -1 \\ k_1 & s+2+k_2\end{bmatrix} = s(s+2+k_2)+k_1 = s^2+(2+k_2)s+k_1.$$`,
            r`**Iguale os coeficientes:** comparando $s^2+(2+k_2)s+k_1$ com $s^2+7s+12$: $$2+k_2=7 \implies k_2=5, \qquad k_1=12.$$`,
          ],
          answer: r`$K=\begin{bmatrix}12 & 5\end{bmatrix}$`,
          pitfalls: [
            r`Errar o sinal de $B K$ dentro de $sI-(A-BK)=sI-A+BK$: lembre que a lei tem sinal negativo ($u=-Kx$), então na matriz somamos $+BK$ dentro de $sI-A+BK$.`,
            r`Achar que $u=-Kx+r$ garante erro zero ao degrau de referência $r$: como não há integrador no ganho estático, normalmente multiplicamos $r$ por um ganho de pré-compensação $N$ ($u=-Kx+Nr$) ou adicionamos um estado integral $\dot x_I=r-y$.`,
          ],
        },
        {
          type: "text",
          text: r`Na prática, quase nunca temos sensores para medir todos os estados (por exemplo, medimos a posição com um encoder, mas não temos sensor de velocidade ou de corrente interna). Quando $(A,C)$ é **observável**, construímos um **observador de estado** (observador de Luenberger) que estima $\hat x(t)$ em tempo real no software:`,
        },
        {
          type: "formula",
          title: "Observador de estado e Princípio da Separação",
          text: r`$$\dot{\hat x} = A\hat x + Bu + L(y - C\hat x) \qquad\Longrightarrow\qquad \dot e = (A - LC)e,\quad\text{com }e = x - \hat x$$ Aqui $L$ é a matriz de ganho do observador. Pelo **Princípio da Separação**, os polos do sistema completo (controlador + observador) são simplesmente a união dos autovalores de $(A-BK)$ com os autovalores de $(A-LC)$ — portanto, podemos projetar $K$ e $L$ de forma totalmente **independente**!`,
        },
        {
          type: "intuition",
          title: "Como o observador funciona e quão rápido deve ser?",
          text: r`O observador roda uma "cópia simulada" da planta ($A\hat x+Bu$) e compara a saída prevista ($C\hat x$) com a medição real do sensor ($y$). Se houver diferença, o termo $L(y-C\hat x)$ corrige a estimativa até o erro $e=x-\hat x$ ir a zero. Por regra prática, escolhemos os polos do observador **$2$ a $5$ vezes mais rápidos** (mais à esquerda) que os polos do controlador, para que $\hat x$ convirja antes de atrapalhar o controle — mas sem exagerar na velocidade para não amplificar ruído do sensor.`,
        },
        {
          type: "text",
          text: r`Em sistemas de ordem alta, escolher à mão onde colocar $6$ ou $8$ polos fica difícil — e colocar polos rápidos demais pode exigir um motor ou atuador impossível. O **LQR (Regulador Linear Quadrático)** resolve isso encontrando automaticamente o ganho $K$ ótimo que equilibra desempenho e gasto de energia:`,
        },
        {
          type: "formula",
          title: "Regulador Linear Quadrático (LQR)",
          text: r`$$J = \int_0^\infty \left(x^T Q x + u^T R u\right)dt$$ O controlador $u=-Kx$ minimiza o custo $J$: a matriz $Q\ge 0$ penaliza desvios nos estados (quer erro pequeno e resposta rápida), e a matriz $R>0$ penaliza o esforço de controle $u$ (quer atuador econômico e suave).`,
        },
        {
          type: "compare",
          title: "Ajustando o peso no LQR: aumentar Q vs. aumentar R",
          left: {
            label: "Aumentar Q (controle agressivo)",
            tone: "neutral",
            items: [
              r`Pesa mais caro deixar os estados $x$ fora de zero.`,
              r`Gera ganhos **$K$ maiores** e polos mais rápidos.`,
              r`Custa mais energia/esforço do atuador (risco de saturação).`,
            ],
          },
          right: {
            label: "Aumentar R (controle econômico)",
            tone: "good",
            items: [
              r`Pesa mais caro gastar sinal de controle $u$.`,
              r`Gera ganhos **$K$ menores** e atuação mais suave.`,
              r`Deixa a resposta mais lenta para poupar o atuador.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Você projetou um controlador por realimentação de estados com polos em $-2\pm j2$, usando um observador porque a velocidade não é medida. Onde faz mais sentido alocar os polos do observador?`,
          options: [
            {
              label: r`Em $-0{,}5$ e $-0{,}5$ (mais lentos que o controlador)`,
              feedback: r`Se o observador for mais lento que o controlador, a lei $u=-K\hat x$ vai ficar agindo sobre estimativas erradas durante todo o transitório, degradando a resposta.`,
            },
            {
              label: r`Em $-8$ e $-8$ (cerca de $4$ vezes mais rápidos que a parte real $-2$)`,
              correct: true,
              feedback: r`Perfeito! Alocar o erro de estimação $2$ a $5$ vezes mais rápido garante que $\hat x\to x$ bem depressa, sem exigir ganhos absurdos que amplificam ruído.`,
            },
            {
              label: r`Em $-1000$ e $-1000$ (o mais rápido possível)`,
              feedback: r`Polos exageradamente rápidos geram ganhos $L$ gigantes, transformando qualquer ruído de medição do sensor em picos violentos na estimativa $\hat x$.`,
            },
          ],
        },
      ],
    },
    {
      id: "pratica",
      title: "Controle digital e estruturas práticas da indústria",
      blocks: [
        {
          type: "text",
          text: r`Na prática moderna, o controlador não é um circuito analógico: é um código rodando num microcontrolador, DSP ou CLP industrial. Esse computador **amostra** o sensor a cada **$T$ segundos** (período de amostragem), calcula o comando e segura esse valor até a próxima amostra. Todo esse mundo discreto é analisado com a **Transformada $z$**.`,
        },
        {
          type: "formula",
          title: "Do plano s para o plano z e estabilidade discreta",
          text: r`$$z = e^{sT} \qquad\Longrightarrow\qquad \text{Sistema discreto estável} \iff |z_i| < 1\ \text{para todos os polos}$$ Se um polo contínuo está em $s=\sigma+j\omega$, seu módulo em $z$ é $|z|=e^{\sigma T}$. Quando $\sigma<0$ (semiplano esquerdo), temos $e^{\sigma T}<1$: ou seja, todo o **semiplano esquerdo do plano $s$** é mapeado para o **interior do círculo unitário** no plano $z$!`,
        },
        {
          type: "intuition",
          title: "Como escolher o período de amostragem T?",
          text: r`Se você amostrar devagar demais ($T$ muito grande), o sistema muda bastante entre uma leitura e outra — esse atraso equivalente de meio período ($T/2$) come margem de fase e pode até instabilizar a malha! A regra prática de engenharia é escolher a frequência de amostragem **$10$ a $30$ vezes maior** que a largura de banda (ou frequência natural) do sistema em malha fechada.`,
        },
        {
          type: "formula",
          title: "Discretização do controlador PID para código",
          text: r`$$u_k = K_p e_k + K_i T \sum_{j=0}^{k} e_j + \frac{K_d}{T}(e_k - e_{k-1})$$ A integral contínua vira um acumulador ($I_k = I_{k-1} + K_i T e_k$), e a derivada vira a diferença dividida entre a amostra atual $e_k$ e a anterior $e_{k-1}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Simulando 2 passos de um PID digital",
          open: true,
          statement: r`Um PID discreto com $K_p=3$, $K_i=2\text{ s}^{-1}$, $K_d=0{,}2\text{ s}$ roda com período de amostragem $T=0{,}1\text{ s}$. Sabendo que $e_{-1}=0$ e que os dois primeiros erros medidos são $e_0=1{,}0$ e $e_1=0{,}7$, calcule os sinais de controle $u_0$ e $u_1$.`,
          understand: r`Em cada passo $k$, somamos três parcelas: a proporcional ($K_p e_k$), o acumulador integral ($K_i T\sum e_j$) e a taxa de variação ($K_d(e_k-e_{k-1})/T$).`,
          steps: [
            r`**Passo $k=0$ ($e_0=1{,}0$):** a soma dos erros até aqui é $e_0=1{,}0$ e a diferença é $e_0-e_{-1}=1{,}0-0=1{,}0$: $$u_0 = 3(1{,}0) + 2(0{,}1)(1{,}0) + \frac{0{,}2}{0{,}1}(1{,}0-0) = 3{,}0 + 0{,}2 + 2{,}0 = 5{,}2.$$`,
            r`**Passo $k=1$ ($e_1=0{,}7$):** o erro acumulado sobe para $e_0+e_1=1{,}0+0{,}7=1{,}7$, mas o erro está caindo ($e_1-e_0=-0{,}3$): $$u_1 = 3(0{,}7) + 2(0{,}1)(1{,}7) + \frac{0{,}2}{0{,}1}(-0{,}3) = 2{,}1 + 0{,}34 - 0{,}6 = 1{,}84.$$`,
          ],
          answer: r`$u_0=5{,}2\;$ e $\;u_1=1{,}84$`,
          takeaway: r`Repare no termo derivativo: quando o erro caiu de $1{,}0$ para $0{,}7$, a parcela derivativa ficou negativa ($-0{,}6$), já freiando o atuador antes de passar do alvo!`,
        },
        {
          type: "text",
          text: r`Por fim, quando um único controlador em laço simples não dá conta de perturbações rápidas ou de limites físicos do atuador, a indústria usa três arquiteturas clássicas que combinam perfeitamente com PID ou espaço de estados:`,
        },
        {
          type: "list",
          items: [
            r`**Controle em Cascata:** coloca uma **malha interna rápida** (ex.: controle de vazão na válvula ou corrente no motor) dentro de uma **malha externa lenta** (ex.: nível do tanque ou posição). Se a pressão da linha oscilar, a malha interna corrige na hora antes que o nível do tanque sequer perceba.`,
            r`**Feedforward (antecipação):** em vez de esperar o erro aparecer para reagir, mede diretamente a perturbação (ou mudança de carga) e injeta uma ação compensatória imediata. Funciona melhor **combinado com realimentação**, que corrige as imprecisões do modelo.`,
            r`**Anti-windup:** quando o atuador bate no limite físico (ex.: válvula $100\%$ aberta ou motor em tensão máxima), o erro continua não nulo e o integrador acumularia um valor gigantesco à toa (*windup*). O anti-windup congela ou descarrega a soma integral sempre que há saturação.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Num aquecedor industrial de água, a vazão de entrada varia de forma medida por um sensor, esfriando o tanque antes que o termômetro principal perceba grande queda. Qual estratégia age **antes** que o erro de temperatura cresça?`,
          options: [
            {
              label: r`Aumentar bastante o ganho integral $K_i$ do termômetro`,
              feedback: r`A realimentação só age *depois* que o termômetro já mediu o erro de temperatura, e $K_i$ muito alto ainda aumenta a oscilação.`,
            },
            {
              label: r`Feedforward (antecipação) medindo a vazão de entrada + realimentação`,
              correct: true,
              feedback: r`Isso! Como a perturbação (vazão de entrada) é medida diretamente, o feedforward aumenta a potência do aquecedor imediatamente antes que o tanque esfrie, enquanto a realimentação faz o ajuste fino.`,
            },
            {
              label: r`Anti-windup`,
              feedback: r`Anti-windup resolve o acúmulo da integral quando o atuador satura no limite, mas não antecipa perturbações medidas.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Polos de $A=\begin{bmatrix}-1&0\\0&-3\end{bmatrix}$.`, r`Autovalores de matriz diagonal.`, [r`A diagonal.`], r`$-1$ e $-3$`),
      ex(r`Quantas linhas tem a matriz de observabilidade de um sistema de ordem $3$ com uma saída?`, r`$C, CA, CA^2$.`, [r`$3$ blocos de $1$ linha.`], r`$3$`),
      ex(r`O que faz uma malha em cascata?`, r`Malha interna e externa.`, [r`A malha interna rápida corrige perturbações antes que cheguem à variável externa.`], r`Usa uma malha interna rápida dentro da externa`),
      ex(r`Em controle digital, para que $|z|$ o sistema é estável?`, r`Círculo unitário.`, [r`Polos dentro do círculo unitário.`], r`$|z|<1$`),
      ex(r`O que o feedforward precisa medir?`, r`Atua antes do efeito.`, [r`A perturbação (ou a referência).`], r`A perturbação`),
    ],
    [
      ex(r`Escreva em espaço de estados $\ddot y+3\dot y+2y=u$.`, r`$x_1=y$, $x_2=\dot y$.`, [r`$\dot x_1=x_2$; $\dot x_2=-2x_1-3x_2+u$.`], r`$A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$, $C=\begin{bmatrix}1&0\end{bmatrix}$`),
      ex(r`Polos do sistema anterior.`, r`$\det(sI-A)$.`, [r`$s^2+3s+2=(s+1)(s+2)$.`], r`$-1$ e $-2$`),
      ex(r`É controlável? $A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$.`, r`$\mathcal C=[B\ AB]$.`, [r`$AB=\begin{bmatrix}1\\-3\end{bmatrix}$; $\det\begin{bmatrix}0&1\\1&-3\end{bmatrix}=-1\ne0$.`], r`Sim, posto 2`),
      ex(r`Polo contínuo em $s=-2$ amostrado com $T=0{,}1$ s. Polo discreto?`, r`$z=e^{sT}$.`, [r`$e^{-0{,}2}$.`], r`$z\approx0{,}819$`),
      ex(r`Por que o observador deve ter polos mais rápidos que os do controlador?`, r`A estimativa alimenta o controle.`, [r`Se o erro de estimação demorar a sumir, o controle age sobre estados errados e degrada a resposta.`], r`Para a estimativa convergir antes de pesar no desempenho`),
    ],
    [
      ex(r`Para o sistema $\ddot y+3\dot y+2y=u$, ache $K=[k_1\ k_2]$ que põe os polos em $-4$ e $-5$.`, r`$\det(sI-A+BK)=s^2+(3+k_2)s+(2+k_1)$.`, [r`Desejado: $(s+4)(s+5)=s^2+9s+20$.`, r`$3+k_2=9$, $2+k_1=20$.`], r`$K=[18\ \ 6]$`),
      ex(r`É controlável? $A=\begin{bmatrix}-1&0\\0&-2\end{bmatrix}$, $B=\begin{bmatrix}1\\0\end{bmatrix}$.`, r`$[B\ AB]$.`, [r`$AB=\begin{bmatrix}-1\\0\end{bmatrix}$; a segunda linha é toda zero.`], r`Não: o modo em $-2$ não é afetado por $u$`),
      ex(r`Função de transferência de $A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$, $C=\begin{bmatrix}1&0\end{bmatrix}$.`, r`Forma canônica.`, [r`É a forma canônica controlável de $\frac1{s^2+3s+2}$.`], r`$\frac{1}{s^2+3s+2}$`),
      ex(r`PID digital: $K_p=2$, $K_i=1$, $K_d=0{,}5$, $T=0{,}1$. Erros: $e_0=1$, $e_1=0{,}8$. Calcule $u_1$ (integral pela soma de $e_0$ e $e_1$).`, r`$u_1=K_pe_1+K_iT(e_0+e_1)+\frac{K_d}T(e_1-e_0)$.`, [r`$1{,}6+0{,}1\cdot1{,}8+5\cdot(-0{,}2)=1{,}6+0{,}18-1$.`], r`$u_1=0{,}78$`),
      ex(r`O que é windup e como o anti-windup resolve?`, r`Saturação do atuador.`, [r`Com o atuador saturado, o erro persiste e a integral cresce muito; quando o erro inverte, demora a "descarregar", causando grande sobressinal.`, r`O anti-windup congela ou corrige a integral enquanto há saturação.`], r`Integral acumulada durante a saturação; anti-windup limita essa acumulação`),
    ],
    [
      ex(r`Projete o observador $L=\begin{bmatrix}l_1\\l_2\end{bmatrix}$ para o mesmo sistema com polos do erro em $-10$ e $-10$.`, r`$\det(sI-A+LC)$.`, [r`$A-LC=\begin{bmatrix}-l_1&1\\-2-l_2&-3\end{bmatrix}$; $\det(sI-A+LC)=s^2+(3+l_1)s+(3l_1+2+l_2)$.`, r`$(s+10)^2=s^2+20s+100$: $l_1=17$, $3\cdot17+2+l_2=100$.`], r`$L=\begin{bmatrix}17\\47\end{bmatrix}$`),
      ex(r`É observável? $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, $C=\begin{bmatrix}0&1\end{bmatrix}$ (mede só a velocidade).`, r`$\mathcal O=\begin{bmatrix}C\\CA\end{bmatrix}$.`, [r`$CA=\begin{bmatrix}0&0\end{bmatrix}$; posto $1$.`], r`Não: medindo só a velocidade, não dá para saber a posição`),
      ex(r`Um tanque tem controle de nível que mexe na válvula, mas a pressão da linha varia e atrapalha. Que estrutura usar?`, r`Perturbação na malha interna.`, [r`Cascata: malha interna de vazão (mede vazão e ajusta a válvula), cujo set-point vem do controlador de nível.`], r`Controle em cascata nível → vazão`),
      ex(r`No LQR, o que acontece com o ganho $K$ se aumentarmos muito $R$?`, r`$R$ pesa o esforço de controle.`, [r`Controle caro: o otimizador usa ganhos menores e resposta mais lenta.`], r`$K$ diminui: menos esforço, resposta mais lenta`),
      ex(r`Por que, em espaço de estados, a realimentação $u=-Kx$ sozinha não garante erro zero ao degrau, e como resolver?`, r`Falta integrador.`, [r`O ganho estático de malha fechada não é necessariamente $1$.`, r`Soluções: ganho de referência $N$ ($u=-Kx+Nr$) ou um estado integral do erro $\dot x_I=r-y$.`], r`Não há integrador; usa-se ganho de pré-compensação ou ação integral aumentada`),
    ],
  ],
  moreTopics: [],
};
