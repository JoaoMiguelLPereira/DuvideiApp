import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const c4Laplace1: Lesson = {
  slug: "calculo-de-transformadas-de-funcoes-1",
  title: "Cálculo de Transformadas de funções I",
  summary: "Para que serve a transformada de Laplace, como calcular pela definição, quando ela existe e como usar a tabela com linearidade.",
  goals: [
    "Entender a ideia da transformada de Laplace e o papel do fator e^(-st)",
    "Calcular transformadas pela definição usando integral imprópria",
    "Saber identificar quando a transformada existe (ordem exponencial)",
    "Usar a tabela básica, linearidade e identidades para fugir de produtos",
  ],
  sections: [
    {
      id: "por-que-laplace",
      title: "Para que serve a Transformada de Laplace?",
      blocks: [
        {
          type: "text",
          text: r`Resolver equações diferenciais diretamente no tempo $t$ pode ficar bem trabalhoso — especialmente quando existem condições iniciais ou quando a entrada do sistema muda de repente (como um interruptor que liga em $t=2$). A **Transformada de Laplace** resolve isso mudando o problema de "mundo": ela pega uma função do tempo $f(t)$ e a traduz em uma nova função $F(s)$ onde derivadas viram multiplicações simples.`,
        },
        {
          type: "intuition",
          title: "Pense como no logaritmo",
          text: r`Lembra que o logaritmo transforma uma multiplicação chata em uma soma fácil ($\ln(ab)=\ln a+\ln b$)? Você aplica o log, faz a conta fácil e depois desfaz com a exponencial. A Transformada de Laplace faz a mesma jogada com equações diferenciais: **troca cálculo (derivadas e integrais) por álgebra comum** na variável $s$.`,
        },
        {
          type: "recipe",
          title: "O mapa completo do método (e onde estamos hoje)",
          steps: [
            r`**Ir para o domínio $s$:** aplicar $\mathcal L$ na função ou na EDO, trocando $f(t)$ por $F(s)$. **É exatamente isso que vamos dominar nesta aula.**`,
            r`**Resolver por álgebra:** isolar a incógnita $Y(s)$ usando apenas frações e polinômios.`,
            r`**Voltar para o tempo $t$:** aplicar a transformada inversa $\mathcal L^{-1}$ (que veremos nas próximas aulas).`,
          ],
        },
      ],
    },
    {
      id: "definicao",
      title: "A definição: o que a integral está fazendo",
      blocks: [
        {
          type: "formula",
          title: "Definição da Transformada de Laplace",
          text: r`$$\mathcal L\{f(t)\}=F(s)=\int_0^{\infty}e^{-st}f(t)\,dt$$ definida para todos os valores de $s$ em que essa integral imprópria converge (dá um número finito).`,
        },
        {
          type: "text",
          text: r`Antes de sair fazendo conta, vale entender cada peça dessa fórmula:`,
        },
        {
          type: "list",
          items: [
            r`**$t$ some, $s$ fica:** a integral é em $dt$, então $t$ é apenas a variável de integração. Ao terminar de integrar, a resposta depende só de $s$.`,
            r`**Começa em $t=0$:** só importa o comportamento da função para $t\ge0$ (o futuro a partir do instante inicial).`,
            r`**O fator $e^{-st}$ é um "amortecedor":** mesmo que $f(t)$ cresça (como $t^2$ ou $e^{t}$), multiplicar por $e^{-st}$ com $s$ grande o bastante esmaga a função para zero quando $t\to\infty$, fazendo a área total ficar finita.`,
          ],
        },
        {
          type: "plot",
          plot: {
            alt: "Comparação entre f(t) = e^t, que cresce rapidamente, e e^(-2t)*e^t = e^(-t), que decai para zero.",
            caption: "Sem o amortecedor, f(t) = e^t explode. Multiplicando por e^(-st) com s = 2 > 1, o integrando vira e^(-t) e a área de 0 a ∞ fica finita.",
            x: [0, 3.2],
            y: [0, 5],
            curves: [
              { f: (t) => Math.exp(t), label: "f(t) = e^t (explode)", color: 2, dashed: true },
              { f: (t) => Math.exp(-t), label: "e^(-2t)·e^t = e^(-t) (área finita)", color: 1 },
            ],
            area: {
              top: (t) => Math.exp(-t),
              bottom: () => 0,
              from: 0,
              to: 3.2,
            },
          },
        },
        {
          type: "recipe",
          title: "Como calcular pela definição sem errar",
          steps: [
            r`Troque o $\infty$ por um limite: escreva $\displaystyle\lim_{b\to\infty}\int_0^b e^{-st}f(t)\,dt$.`,
            r`Calcule a primitiva em **$t$**, tratando **$s$ como se fosse uma constante** (tipo um número fixo).`,
            r`Substitua os limites $t=b$ e $t=0$, e veja **para quais valores de $s$** a exponencial com $b$ vai a zero quando $b\to\infty$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando L{1} pela definição",
          open: true,
          statement: r`Use a definição para calcular $\mathcal L\{1\}$ e diga para quais $s$ ela existe.`,
          understand: r`Queremos substituir $f(t)=1$ na integral imprópria e descobrir para quais valores de $s$ o resultado é finito.`,
          steps: [
            r`**Monte a integral como limite:** $$\mathcal L\{1\}=\int_0^\infty e^{-st}\cdot 1\,dt=\lim_{b\to\infty}\int_0^b e^{-st}\,dt.$$`,
            r`**Integre em $t$ (com $s$ constante):** uma primitiva de $e^{-st}$ é $\dfrac{e^{-st}}{-s}$ (para $s\ne0$). Aplicando os limites de $0$ até $b$: $$\left[-\frac{e^{-st}}{s}\right]_0^b = -\frac{e^{-sb}}{s}-\left(-\frac{e^0}{s}\right) = \frac{1-e^{-sb}}{s}.$$`,
            r`**Analise o limite quando $b\to\infty$:** se $s>0$, o expoente $-sb\to-\infty$, então $e^{-sb}\to0$ e sobra $\dfrac{1}{s}$. Se $s<0$, $e^{-sb}\to+\infty$ e a integral diverge. (E para $s=0$, $\int_0^b 1\,dt=b\to\infty$, também diverge.)`,
          ],
          answer: r`$\mathcal L\{1\}=\dfrac{1}{s}$, para $s>0$`,
          takeaway: r`A condição $s>0$ não é enfeite: é exatamente o que faz $e^{-sb}\to0$ no infinito.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando L{e^{at}} pela definição",
          open: true,
          statement: r`Calcule $\mathcal L\{e^{at}\}$ pela definição, sendo $a$ uma constante real.`,
          understand: r`Aqui $f(t)=e^{at}$ também é exponencial. Juntar as duas exponenciais antes de integrar transforma a conta numa integral quase idêntica à do exemplo anterior.`,
          steps: [
            r`**Junte as exponenciais** somando os expoentes: $$\mathcal L\{e^{at}\}=\lim_{b\to\infty}\int_0^b e^{-st}e^{at}\,dt=\lim_{b\to\infty}\int_0^b e^{-(s-a)t}\,dt.$$`,
            r`**Integre em $t$** (tratando $s-a$ como constante, com $s\ne a$): $$\left[-\frac{e^{-(s-a)t}}{s-a}\right]_0^b=\frac{1-e^{-(s-a)b}}{s-a}.$$`,
            r`**Faça $b\to\infty$:** para que $e^{-(s-a)b}\to0$, precisamos que o expoente seja negativo, isto é, $s-a>0 \iff s>a$. Nesse caso, o limite vale $\dfrac{1}{s-a}$.`,
          ],
          answer: r`$\mathcal L\{e^{at}\}=\dfrac{1}{s-a}$, para $s>a$`,
          pitfalls: [
            r`Errar o sinal no denominador: $e^{3t}$ dá $\dfrac{1}{s-3}$ (com **menos**), enquanto $e^{-3t}$ dá $\dfrac{1}{s+3}$ (porque $s-(-3)=s+3$).`,
          ],
          takeaway: r`Para $e^{at}$, o amortecedor $e^{-st}$ só vence o crescimento de $e^{at}$ quando $s>a$.`,
        },
        {
          type: "checkpoint",
          question: r`Usando a mesma lógica do Exemplo 2, para quais valores de $s$ a integral de $\mathcal L\{e^{4t}\}$ converge?`,
          options: [
            {
              label: r`$s > 0$`,
              feedback: r`Quase: $s>0$ serve para $f(t)=1$, mas aqui $e^{4t}$ cresce com taxa $4$, então $e^{-st}$ precisa decair mais rápido que isso: $s-4>0$, ou seja, $s>4$.`,
            },
            {
              label: r`$s > 4$`,
              correct: true,
              feedback: r`Exato! Juntando as exponenciais fica $e^{-(s-4)t}$, que só vai a zero quando $s-4>0$, ou seja, $s>4$.`,
            },
            {
              label: r`$s > -4$`,
              feedback: r`Cuidado com o sinal: $-4$ seria a condição para $e^{-4t}$. Para $e^{4t}$, o expoente é $-(s-4)t$, que exige $s>4$.`,
            },
          ],
        },
      ],
    },
    {
      id: "existencia",
      title: "Quando a transformada existe?",
      blocks: [
        {
          type: "text",
          text: r`Você não precisa resolver a integral imprópria toda vez só para saber se $\mathcal L\{f\}$ existe. Existe um critério prático com duas condições fáceis de verificar olhando para a função:`,
        },
        {
          type: "formula",
          title: "Condições suficientes de existência",
          text: r`Se $f(t)$ for **contínua por partes** em $[0,\infty)$ e de **ordem exponencial** (existem constantes $M>0$ e $c$ tais que $|f(t)|\le Me^{ct}$ para $t$ grande), então $\mathcal L\{f(t)\}$ existe pelo menos para todo $s>c$.`,
        },
        {
          type: "intuition",
          title: "Traduzindo os dois nomes",
          text: r`**Contínua por partes** quer dizer que o gráfico pode até ter "degraus" (saltos finitos), mas não pode explodir para $\infty$ num ponto (como $1/t$ em $t=0$). Já **ordem exponencial** quer dizer que a função não cresce mais rápido que uma exponencial $e^{ct}$ — assim, basta escolher $s>c$ para o fator $e^{-st}$ conseguir "domar" a função.`,
        },
        {
          type: "compare",
          title: "Tem transformada vs. Não tem transformada",
          left: {
            label: "Existe (comportamento domável)",
            tone: "good",
            items: [
              r`Polinômios ($1, t, t^5$): crescem bem mais devagar que $e^{ct}$.`,
              r`Seno e cosseno: ficam sempre presos entre $-1$ e $1$.`,
              r`Exponenciais $e^{at}$: são da própria ordem exponencial (existem para $s>a$).`,
              r`Funções por partes com saltos finitos (ex.: $1$ até $t=2$, depois $0$).`,
            ],
          },
          right: {
            label: "Não existe (a integral diverge)",
            tone: "bad",
            items: [
              r`$f(t)=e^{t^2}$: o expoente $t^2$ vence qualquer $ct$, então $e^{-st}e^{t^2}=e^{t^2-st}\to+\infty$ para **todo** $s$.`,
              r`$f(t)=\dfrac{1}{t}$: explode rápido demais em $t=0$, então a integral já diverge perto do zero.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`A função $f(t)=e^{t^2}$ possui Transformada de Laplace?`,
          options: [
            {
              label: r`Sim, para $s$ suficientemente grande`,
              feedback: r`Não existe $s$ grande o bastante: em $e^{t^2-st}=e^{t(t-s)}$, assim que $t$ passa de $s$, o expoente fica positivo e explode para $+\infty$.`,
            },
            {
              label: r`Não, porque cresce mais rápido que qualquer $e^{ct}$`,
              correct: true,
              feedback: r`Perfeito! Ela não é de ordem exponencial: para qualquer $s$, $e^{-st}e^{t^2}\to+\infty$ quando $t\to\infty$, então a integral sempre diverge.`,
            },
          ],
        },
      ],
    },
    {
      id: "tabela",
      title: "Tabela básica e linearidade (como fazer rápido na prova)",
      blocks: [
        {
          type: "text",
          text: r`Na prova, você só usa a definição por integral quando o enunciado pede explicitamente *"calcule pela definição"* ou dá uma função por partes diferente. Para quase todo o resto, você usa a **tabela básica** combinada com a **linearidade**.`,
        },
        {
          type: "formula",
          title: "Transformadas fundamentais",
          text: r`$$\begin{array}{c|c|c}f(t)&F(s)&\text{Condição}\\\hline 1&\dfrac1s&s>0\\[6pt] t^n\ (n\in\mathbb N)&\dfrac{n!}{s^{n+1}}&s>0\\[6pt] e^{at}&\dfrac{1}{s-a}&s>a\\[6pt] \sen(bt)&\dfrac{b}{s^2+b^2}&s>0\\[6pt] \cos(bt)&\dfrac{s}{s^2+b^2}&s>0\\[6pt] \senh(bt)&\dfrac{b}{s^2-b^2}&s>|b|\\[6pt] \cosh(bt)&\dfrac{s}{s^2-b^2}&s>|b|\end{array}$$`,
        },
        {
          type: "intuition",
          title: "Macete para nunca confundir seno, cosseno e hiperbólicas",
          text: r`Olhe só para dois detalhes: **no numerador**, $\cos$ e $\cosh$ levam **$s$** (*co**s**seno → $s$*), enquanto $\sen$ e $\senh$ levam a constante **$b$**. **No denominador**, trigonométricas comuns usam **$s^2+b^2$** (sinal $+$) e as hiperbólicas usam **$s^2-b^2$** (sinal $-$).`,
        },
        {
          type: "formula",
          title: "Linearidade",
          text: r`$$\mathcal L\{\alpha f(t)+\beta g(t)\}=\alpha\,\mathcal L\{f(t)\}+\beta\,\mathcal L\{g(t)\}$$ Constantes multiplicando saem da transformada, e somas/subtrações podem ser separadas termo a termo.`,
        },
        {
          type: "compare",
          title: "O que a linearidade permite vs. O que NÃO existe",
          left: {
            label: "Pode fazer direto",
            tone: "good",
            items: [
              r`Separar somas e subtrações: $\mathcal L\{3t+e^{-t}\}=3\mathcal L\{t\}+\mathcal L\{e^{-t}\}$.`,
              r`Expandir potências antes: $(t+1)^2=t^2+2t+1$, e transformar cada termo.`,
              r`Trocar produtos trigonométricos por somas usando identidades.`,
            ],
          },
          right: {
            label: "Proibido (erro clássico de prova)",
            tone: "bad",
            items: [
              r`**NÃO** existe regra do produto: $\mathcal L\{f(t)\cdot g(t)\}\ne F(s)\cdot G(s)$.`,
              r`**NÃO** existe regra do quociente: $\mathcal L\{f/g\}\ne F/G$.`,
              r`Ex.: $\mathcal L\{\cos^2 t\}\ne \left(\dfrac{s}{s^2+1}\right)^2$!`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Quando aparecer $\cos^2(bt)$, $\sen^2(bt)$ ou $\sen(bt)\cos(bt)$, **linearize antes de aplicar Laplace**: $\cos^2\theta=\dfrac{1+\cos 2\theta}{2}$, $\;\sen^2\theta=\dfrac{1-\cos 2\theta}{2}\;$ e $\;\sen\theta\cos\theta=\dfrac{\sen 2\theta}{2}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Combinando tabela, linearidade e identidade",
          open: true,
          statement: r`Calcule $\mathcal L\left\{3t^2-5e^{-2t}+4\cos^2 t\right\}$.`,
          understand: r`Temos uma soma de três termos. Os dois primeiros já estão na tabela básica, mas o terceiro é um produto ($\cos^2 t=\cos t\cdot\cos t$), então precisamos reescrevê-lo como soma antes de aplicar $\mathcal L$.`,
          steps: [
            r`**Reescreva o termo com produto:** usando $\cos^2 t=\dfrac{1+\cos 2t}{2}$, temos $$4\cos^2 t = 4\cdot\frac{1+\cos 2t}{2}=2+2\cos 2t.$$`,
            r`**Aplique a linearidade** separando cada termo e puxando as constantes para fora: $$\mathcal L\{3t^2-5e^{-2t}+2+2\cos 2t\}=3\mathcal L\{t^2\}-5\mathcal L\{e^{-2t}\}+2\mathcal L\{1\}+2\mathcal L\{\cos 2t\}.$$`,
            r`**Consulte a tabela em cada pedaço:** $\mathcal L\{t^2\}=\dfrac{2!}{s^3}=\dfrac{2}{s^3}$, $\;\mathcal L\{e^{-2t}\}=\dfrac{1}{s+2}$, $\;\mathcal L\{1\}=\dfrac{1}{s}\;$ e $\;\mathcal L\{\cos 2t\}=\dfrac{s}{s^2+4}$.`,
            r`**Junte tudo** multiplicando pelas constantes da frente: $$3\cdot\frac{2}{s^3}-5\cdot\frac{1}{s+2}+2\cdot\frac{1}{s}+2\cdot\frac{s}{s^2+4}.$$`,
          ],
          answer: r`$\dfrac{6}{s^3}-\dfrac{5}{s+2}+\dfrac{2}{s}+\dfrac{2s}{s^2+4}$`,
          pitfalls: [
            r`Esquecer o fatorial em $t^n$: $\mathcal L\{t^2\}=\dfrac{2!}{s^3}$, e para $t^3$ é $\dfrac{3!}{s^4}=\dfrac{6}{s^4}$ (não $\dfrac{3}{s^4}$).`,
            r`Elevar a transformada de $\cos t$ ao quadrado em vez de usar a identidade de arco duplo.`,
          ],
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Produto de seno e cosseno",
          open: false,
          statement: r`Calcule $\mathcal L\{\sen(3t)\cos(3t)\}$.`,
          understand: r`Não podemos multiplicar $\mathcal L\{\sen 3t\}\cdot\mathcal L\{\cos 3t\}$. Precisamos transformar o produto em um único seno usando a identidade $\sen(2\theta)=2\sen\theta\cos\theta$.`,
          steps: [
            r`**Aplique a identidade** com $\theta=3t$: $$\sen(3t)\cos(3t)=\frac{1}{2}\sen(6t).$$`,
            r`**Use linearidade e a tabela** com $b=6$: $$\mathcal L\left\{\frac{1}{2}\sen(6t)\right\}=\frac{1}{2}\cdot\frac{6}{s^2+6^2}=\frac{3}{s^2+36}.$$`,
          ],
          answer: r`$\dfrac{3}{s^2+36}$`,
          takeaway: r`Viu produto de seno com cosseno de mesmo ângulo? Troque por $\frac{1}{2}\sen(2\theta)$ imediatamente.`,
        },
        {
          type: "checkpoint",
          question: r`Um colega escreveu $\mathcal L\{t\cdot e^{2t}\}=\mathcal L\{t\}\cdot\mathcal L\{e^{2t}\}=\dfrac{1}{s^2}\cdot\dfrac{1}{s-2}$. Essa conta está certa?`,
          options: [
            {
              label: r`Sim, basta multiplicar as duas transformadas da tabela`,
              feedback: r`Armadilha clássica! A transformada de Laplace é uma integral, e a integral de um produto não é o produto das integrais. Para $e^{at}f(t)$, usamos o teorema do deslocamento em $s$ (próxima aula).`,
            },
            {
              label: r`Não, porque $\mathcal L\{fg\}\ne\mathcal L\{f\}\cdot\mathcal L\{g\}$`,
              correct: true,
              feedback: r`Isso! A linearidade só vale para somas e constantes multiplicando. Produtos com $e^{at}$ serão resolvidos na próxima aula com o teorema do deslocamento em $s$ (a resposta certa será $\dfrac{1}{(s-2)^2}$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\mathcal L\{1\}$.`, r`Tabela.`, [r`$\int_0^\infty e^{-st}dt$.`], r`$\dfrac1s$`),
      ex(r`$\mathcal L\{t\}$.`, r`$t^n$ com $n=1$.`, [r`$\frac{1!}{s^2}$.`], r`$\dfrac{1}{s^2}$`),
      ex(r`$\mathcal L\{e^{3t}\}$.`, r`$\frac1{s-a}$.`, [r`$a=3$.`], r`$\dfrac{1}{s-3}$, para $s>3$`),
      ex(r`$\mathcal L\{\sen2t\}$.`, r`$\frac{b}{s^2+b^2}$.`, [r`$b=2$.`], r`$\dfrac{2}{s^2+4}$`),
      ex(r`$\mathcal L\{\cos5t\}$.`, r`$\frac{s}{s^2+b^2}$.`, [r`$b=5$.`], r`$\dfrac{s}{s^2+25}$`),
    ],
    [
      ex(r`$\mathcal L\{3+2t^2\}$.`, r`Linearidade.`, [r`$\frac3s+2\cdot\frac{2}{s^3}$.`], r`$\dfrac3s+\dfrac4{s^3}$`),
      ex(r`$\mathcal L\{e^{-t}+4\}$.`, r`Linearidade.`, [r`$\frac1{s+1}+\frac4s$.`], r`$\dfrac{1}{s+1}+\dfrac4s$`),
      ex(r`$\mathcal L\{\senh2t\}$.`, r`Tabela, ou $\frac{e^{2t}-e^{-2t}}{2}$.`, [r`$\frac12\left(\frac1{s-2}-\frac1{s+2}\right)$.`], r`$\dfrac{2}{s^2-4}$`),
      ex(r`$\mathcal L\{\cos^2t\}$.`, r`$\cos^2t=\frac{1+\cos2t}{2}$.`, [r`$\frac12\cdot\frac1s+\frac12\cdot\frac{s}{s^2+4}$.`], r`$\dfrac{1}{2s}+\dfrac{s}{2(s^2+4)}$`),
      ex(r`Pela definição, para quais $s$ existe $\mathcal L\{e^{at}\}$?`, r`$\int_0^\infty e^{-(s-a)t}dt$.`, [r`Converge só se $s-a>0$.`], r`$s>a$`),
    ],
    [
      ex(r`$\mathcal L\{t^3-4t+1\}$.`, r`$\frac{n!}{s^{n+1}}$.`, [r`$\frac{6}{s^4}-\frac{4}{s^2}+\frac1s$.`], r`$\dfrac6{s^4}-\dfrac4{s^2}+\dfrac1s$`),
      ex(r`$\mathcal L\{\sen t\cos t\}$.`, r`$\sen t\cos t=\frac12\sen2t$.`, [r`$\frac12\cdot\frac{2}{s^2+4}$.`], r`$\dfrac{1}{s^2+4}$`),
      ex(r`$\mathcal L\{(t+1)^2\}$.`, r`Expanda.`, [r`$t^2+2t+1$.`], r`$\dfrac2{s^3}+\dfrac2{s^2}+\dfrac1s$`),
      ex(r`Calcule $\mathcal L\{t\}$ pela definição.`, r`Partes com $u=t$, $dv=e^{-st}dt$.`, [r`$\left[-\frac{te^{-st}}{s}\right]_0^\infty+\frac1s\int_0^\infty e^{-st}dt=0+\frac1{s^2}$.`], r`$\dfrac1{s^2}$`),
      ex(r`$\mathcal L\{e^{t^2}\}$ existe?`, r`Ordem exponencial?`, [r`$e^{t^2}$ cresce mais rápido que qualquer $e^{at}$: a integral diverge para todo $s$.`], r`Não existe`),
    ],
    [
      ex(r`Mostre que $\mathcal L\{\sen at\}=\dfrac{a}{s^2+a^2}$.`, r`Duas integrações por partes ou $\sen at=\frac{e^{iat}-e^{-iat}}{2i}$.`, [r`$\frac{1}{2i}\left(\frac1{s-ia}-\frac1{s+ia}\right)=\frac{1}{2i}\cdot\frac{2ia}{s^2+a^2}$.`], r`$\dfrac{a}{s^2+a^2}$`),
      ex(r`$\mathcal L\{\sqrt t\}$.`, r`$\mathcal L\{t^\nu\}=\frac{\Gamma(\nu+1)}{s^{\nu+1}}$ e $\Gamma(\tfrac32)=\frac{\sqrt\pi}{2}$.`, [r`$\nu=\frac12$.`], r`$\dfrac{\sqrt\pi}{2s^{3/2}}$`),
      ex(r`$\mathcal L\{\cosh at\}$.`, r`$\frac{e^{at}+e^{-at}}{2}$.`, [r`$\frac12\left(\frac1{s-a}+\frac1{s+a}\right)$.`], r`$\dfrac{s}{s^2-a^2}$`),
      ex(r`$\mathcal L\{\sen^2t\}$.`, r`$\sen^2t=\frac{1-\cos2t}{2}$.`, [r`$\frac12\left(\frac1s-\frac{s}{s^2+4}\right)=\frac{4}{2s(s^2+4)}$.`], r`$\dfrac{2}{s(s^2+4)}$`),
      ex(r`$f(t)=1$ para $0\le t<2$ e $0$ depois. Calcule $F(s)$ pela definição.`, r`Integre só de $0$ a $2$.`, [r`$\int_0^2e^{-st}dt=\frac{1-e^{-2s}}{s}$.`], r`$\dfrac{1-e^{-2s}}{s}$`),
    ],
  ],
  moreTopics: [],
};

export const c4Laplace2: Lesson = {
  slug: "calculo-de-transformadas-de-funcoes-2",
  title: "Cálculo de Transformadas de funções II",
  summary: "Deslocamento em s, degrau unitário e deslocamento em t, derivada da transformada e transformada de derivadas e integrais.",
  goals: [
    "Usar os dois teoremas de deslocamento",
    "Escrever funções por partes com o degrau unitário",
    "Transformar derivadas, integrais e produtos por t",
  ],
  sections: [
    {
      id: "deslocamentos",
      title: "Teoremas de deslocamento: no domínio s e no tempo t",
      blocks: [
        {
          type: "text",
          text: r`Na aula anterior vimos que não existe "regra do produto" para Laplace ($\mathcal L\{f\cdot g\}\ne F\cdot G$). Mas dois tipos de produto aparecem o tempo todo em engenharia e física: multiplicar uma função por uma exponencial $e^{at}$ (amortecimento ou crescimento) e "ligar/desligar" um sinal no instante $t=a$ usando um degrau. Para cada um deles existe um **teorema de deslocamento**.`,
        },
        {
          type: "formula",
          title: "1º Teorema: Deslocamento no domínio s",
          text: r`$$\mathcal L\{e^{at}f(t)\}=F(s-a) \qquad (s>c+a)$$ onde $F(s)=\mathcal L\{f(t)\}$ existe para $s>c$. Ou seja: multiplicar $f(t)$ por $e^{at}$ no tempo simplesmente **desloca a variável $s$** para $s-a$ na transformada.`,
        },
        {
          type: "intuition",
          title: "Por que isso funciona?",
          text: r`Olhe para a definição: $\int_0^\infty e^{-st}e^{at}f(t)\,dt = \int_0^\infty e^{-(s-a)t}f(t)\,dt$. É exatamente a integral da transformada de $f(t)$, só que com $s-a$ no lugar de $s$!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Produto por exponencial",
          open: true,
          statement: r`Calcule $\mathcal L\{e^{2t}\sen(3t)\}$ e $\mathcal L\{t^2e^{-4t}\}$.`,
          understand: r`Em vez de integrar por partes, identificamos a função base $f(t)$, achamos $F(s)$ na tabela e trocamos **todo $s$** por $s-a$.`,
          steps: [
            r`**Para $e^{2t}\sen(3t)$:** a função base é $f(t)=\sen(3t)$, cuja transformada é $F(s)=\dfrac{3}{s^2+9}$. Como $a=2$, trocamos $s$ por $s-2$: $$\mathcal L\{e^{2t}\sen(3t)\}=\frac{3}{(s-2)^2+9}.$$`,
            r`**Para $t^2e^{-4t}$:** a função base é $f(t)=t^2$, com $F(s)=\dfrac{2!}{s^3}=\dfrac{2}{s^3}$. Como $a=-4$, trocamos $s$ por $s-(-4)=s+4$: $$\mathcal L\{t^2e^{-4t}\}=\frac{2}{(s+4)^3}.$$`,
          ],
          answer: r`$\dfrac{3}{(s-2)^2+9}\;$ e $\;\dfrac{2}{(s+4)^3}$`,
          pitfalls: [
            r`Errar o sinal em $e^{-4t}$: lembre que $s-(-4)=s+4$.`,
            r`Se a função base tiver $s$ no numerador (como $\cos(bt)$), o $s$ de cima **também** vira $s-a$: $\mathcal L\{e^{-t}\cos(2t)\}=\dfrac{s+1}{(s+1)^2+4}$.`,
          ],
        },
        {
          type: "text",
          text: r`Agora vamos ao segundo caso: sinais que só começam a valer a partir de um instante $a\ge 0$ (como uma chave ligada em $t=a$). Para escrever funções por partes em uma única linha, usamos a **função degrau unitário** (ou função de Heaviside).`,
        },
        {
          type: "formula",
          title: "2º Teorema: Degrau unitário e deslocamento no tempo t",
          text: r`$$u(t-a)=\begin{cases}0,&t<a\\1,&t\ge a\end{cases} \qquad\Longrightarrow\qquad \mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s)$$ onde $a\ge 0$ e $F(s)=\mathcal L\{f(t)\}$. No caso particular $f(t)=1$, temos $\mathcal L\{u(t-a)\}=\dfrac{e^{-as}}{s}$.`,
        },
        {
          type: "intuition",
          title: "Interruptor + atraso no tempo",
          text: r`Pense em $u(t-a)$ como um interruptor: vale $0$ antes de $t=a$ e liga ($1$) em $t=a$. Já $f(t-a)$ é o gráfico de $f(t)$ empurrado $a$ unidades para a direita — tudo o que $f$ fazia a partir de $t=0$, agora ela faz a partir de $t=a$. Esse atraso no tempo vira a exponencial $e^{-as}$ em $s$.`,
        },
        {
          type: "compare",
          title: "Não confunda os dois deslocamentos",
          left: {
            label: "1º Teorema (no domínio s)",
            tone: "good",
            items: [
              r`Multiplica por $e^{at}$ no **tempo $t$**`,
              r`Efeito em $s$: **desloca $s \to s-a$** em $F(s)$`,
              r`$\mathcal L\{e^{at}f(t)\}=F(s-a)$`,
            ],
          },
          right: {
            label: "2º Teorema (no tempo t)",
            tone: "neutral",
            items: [
              r`Desloca $t \to t-a$ e multiplica por $u(t-a)$`,
              r`Efeito em $s$: **multiplica $F(s)$ por $e^{-as}$**`,
              r`$\mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s)$`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Para usar o 2º Teorema, a função multiplicada por $u(t-a)$ precisa estar escrita **exatamente em termos de $(t-a)$**. Se aparecer $t\,u(t-2)$, você **não** pode usar $F(s)=\frac{1}{s^2}$ direto! Reescreva antes: $t=(t-2)+2$, logo $t\,u(t-2)=(t-2)u(t-2)+2u(t-2)$.`,
        },
        {
          type: "recipe",
          title: "Como reescrever funções por partes com degrau",
          steps: [
            r`**Pulso em $[a,b)$:** para ligar $g(t)$ em $a$ e desligar em $b$, escreva $g(t)\,[u(t-a)-u(t-b)]$.`,
            r`**Troca de expressão em $t=a$:** para mudar de $g_1(t)$ para $g_2(t)$, escreva $g_1(t)+\big[g_2(t)-g_1(t)\big]\,u(t-a)$.`,
            r`**Ajuste o argumento:** antes de transformar o termo com $u(t-a)$, force $(t-a)$ a aparecer na função que o multiplica.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Função por partes com degrau",
          open: true,
          statement: r`Calcule $\mathcal L\{f(t)\}$ para $f(t)=\begin{cases}t,&0\le t<2\\ 0,&t\ge 2.\end{cases}$`,
          understand: r`A função vale $t$ entre $0$ e $2$ e depois desliga para $0$. Vamos escrevê-la com $u(t-2)$, ajustar o argumento $t$ para aparecer $(t-2)$ e aplicar a tabela.`,
          steps: [
            r`**Escreva com degrau:** começamos com $t$ e, a partir de $t=2$, subtraímos $t$ para zerar: $$f(t)=t-t\,u(t-2).$$`,
            r`**Reescreva $t$ em função de $(t-2)$:** como $t=(t-2)+2$, temos $$f(t)=t-\big[(t-2)+2\big]u(t-2)=t-(t-2)u(t-2)-2u(t-2).$$`,
            r`**Transforme termo a termo:** $\mathcal L\{t\}=\dfrac{1}{s^2}$; em $(t-2)u(t-2)$ a função base é $t$, dando $e^{-2s}\cdot\dfrac{1}{s^2}$; e $\mathcal L\{2u(t-2)\}=2\cdot\dfrac{e^{-2s}}{s}$.`,
          ],
          answer: r`$\dfrac{1}{s^2}-e^{-2s}\left(\dfrac{1}{s^2}+\dfrac{2}{s}\right)$`,
          takeaway: r`Antes de transformar, teste um número em $t\ge 2$ (ex.: $t=3$): $3-3\cdot 1=0$. Se zerar direitinho, a expressão com degrau está certa.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a transformada de Laplace de $g(t)=e^{t}\,u(t-1)$?`,
          options: [
            {
              label: r`$\dfrac{e^{-s}}{s-1}$`,
              feedback: r`Quase! Faltou reescrever $e^t$ em função de $(t-1)$: $e^t = e\cdot e^{t-1}$, então sobra uma constante $e$ multiplicando.`,
            },
            {
              label: r`$\dfrac{e\cdot e^{-s}}{s-1}=\dfrac{e^{-(s-1)}}{s-1}$`,
              correct: true,
              feedback: r`Perfeito! Escrevendo $e^t u(t-1)=e\cdot e^{t-1}u(t-1)$, a função base deslocada é $e^t$ (transformada $\frac{1}{s-1}$), multiplicada por $e$ e por $e^{-s}$.`,
            },
            {
              label: r`$\dfrac{1}{s-1}-e^{-s}$`,
              feedback: r`Multiplicar por $u(t-1)$ no tempo não vira subtração na transformada; use $\mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "derivadas",
      title: "Derivadas, integrais e produto/divisão por t",
      blocks: [
        {
          type: "text",
          text: r`Agora chegamos ao coração do método de Laplace: como transformar derivadas e integrais de $f(t)$, e também o que fazer quando $f(t)$ aparece multiplicada ou dividida por $t$.`,
        },
        {
          type: "formula",
          title: "Transformada de derivadas",
          text: r`$$\mathcal L\{f'(t)\}=sF(s)-f(0),\qquad \mathcal L\{f''(t)\}=s^2F(s)-sf(0)-f'(0)$$ Em geral, para a derivada de ordem $n$: $\mathcal L\{f^{(n)}\}=s^nF(s)-s^{n-1}f(0)-\dots-f^{(n-1)}(0)$.`,
        },
        {
          type: "intuition",
          title: "Por que isso resolve EDOs?",
          text: r`Derivar $f(t)$ no tempo virou **multiplicar $F(s)$ por $s$** e descontar as condições iniciais $f(0), f'(0),\dots$! Não sobra nenhuma derivada em $s$: uma equação diferencial vai virar uma equação algébrica comum.`,
        },
        {
          type: "formula",
          title: "Integral, produto por t e divisão por t",
          text: r`$$\mathcal L\left\{\int_0^t f(\tau)\,d\tau\right\}=\frac{F(s)}{s},\qquad \mathcal L\{t^n f(t)\}=(-1)^n F^{(n)}(s),\qquad \mathcal L\left\{\frac{f(t)}{t}\right\}=\int_s^\infty F(\sigma)\,d\sigma$$ Para $n=1$, a regra do produto por $t$ fica simplesmente $\mathcal L\{t\,f(t)\}=-F'(s)$.`,
        },
        {
          type: "compare",
          title: "Simetria entre o tempo t e o domínio s",
          left: {
            label: "Operação no tempo t",
            tone: "neutral",
            items: [
              r`Derivar $f(t)$`,
              r`Integrar $\int_0^t f(\tau)\,d\tau$`,
              r`Multiplicar por $t$: $t\,f(t)$`,
              r`Dividir por $t$: $f(t)/t$`,
            ],
          },
          right: {
            label: "Efeito na transformada F(s)",
            tone: "good",
            items: [
              r`Multiplica por $s$ (e subtrai $f(0)$)`,
              r`Divide por $s$: $F(s)/s$`,
              r`Deriva em $s$ com sinal menos: $-F'(s)$`,
              r`Integra em $s$ de $s$ até $\infty$`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Produto por t",
          open: true,
          statement: r`Calcule $\mathcal L\{t\sen t\}$.`,
          understand: r`Temos $t$ multiplicando $f(t)=\sen t$. Em vez de fazer integração por partes na definição, usamos $\mathcal L\{t\,f(t)\}=-F'(s)$.`,
          steps: [
            r`**Ache $F(s)$ da função sem o $t$:** para $f(t)=\sen t$, pela tabela temos $$F(s)=\frac{1}{s^2+1}=(s^2+1)^{-1}.$$`,
            r`**Derive $F(s)$ em relação a $s$:** pela regra da cadeia, $$F'(s)=-(s^2+1)^{-2}\cdot(2s)=-\frac{2s}{(s^2+1)^2}.$$`,
            r`**Aplique o sinal de menos da fórmula** $\mathcal L\{t\,f(t)\}=-F'(s)$: $$-F'(s)=-\left(-\frac{2s}{(s^2+1)^2}\right)=\frac{2s}{(s^2+1)^2}.$$`,
          ],
          answer: r`$\dfrac{2s}{(s^2+1)^2}$`,
          pitfalls: [
            r`Esquecer o sinal de menos em $-F'(s)$! E para $t^2f(t)$, o sinal é $(-1)^2=+1$, ou seja, $+F''(s)$.`,
          ],
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Combinando produto por t e exponencial",
          open: false,
          statement: r`Calcule $\mathcal L\{t\,e^{-2t}\cos t\}$.`,
          understand: r`Podemos calcular $\mathcal L\{t\cos t\}=-F'(s)$ primeiro e depois aplicar o 1º teorema de deslocamento ($s\to s+2$) para o fator $e^{-2t}$.`,
          steps: [
            r`**Transforme $\cos t$ e derive em $s$:** para $F(s)=\dfrac{s}{s^2+1}$, pela regra do quociente: $$F'(s)=\frac{1\cdot(s^2+1)-s\cdot(2s)}{(s^2+1)^2}=\frac{1-s^2}{(s^2+1)^2}.$$`,
            r`**Coloque o sinal de menos:** $\mathcal L\{t\cos t\}=-F'(s)=\dfrac{s^2-1}{(s^2+1)^2}$.`,
            r`**Desloque $s\to s+2$** por causa de $e^{-2t}$: $$\mathcal L\{e^{-2t}\,t\cos t\}=\frac{(s+2)^2-1}{\left((s+2)^2+1\right)^2}.$$`,
          ],
          answer: r`$\dfrac{(s+2)^2-1}{\left((s+2)^2+1\right)^2}$`,
          takeaway: r`Quando houver $t$ e $e^{at}$ juntos, derivar em $s$ primeiro e deslocar $s\to s-a$ por último costuma deixar a conta mais curta.`,
        },
        {
          type: "checkpoint",
          question: r`Se $y(0)=2$, $y'(0)=-1$ e $Y(s)=\mathcal L\{y(t)\}$, qual é a expressão correta para $\mathcal L\{y''(t)\}$?`,
          options: [
            {
              label: r`$s^2 Y(s) - 2s + 1$`,
              correct: true,
              feedback: r`Correto! Usando $s^2Y(s)-s\,y(0)-y'(0)$ com $y(0)=2$ e $y'(0)=-1$, ficamos com $s^2Y(s)-2s-(-1)=s^2Y(s)-2s+1$.`,
            },
            {
              label: r`$s^2 Y(s) - 2s - 1$`,
              feedback: r`Atenção ao sinal de $-y'(0)$: como $y'(0)=-1$, temos $-(-1)=+1$.`,
            },
            {
              label: r`$s^2 Y(s) + s - 2$`,
              feedback: r`Você trocou a posição das condições iniciais: $y(0)$ multiplica $s$, e $y'(0)$ fica sozinho no final.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\mathcal L\{e^{2t}\sen3t\}$.`, r`Desloque $\frac{3}{s^2+9}$.`, [r`$s\to s-2$.`], r`$\dfrac{3}{(s-2)^2+9}$`),
      ex(r`$\mathcal L\{te^t\}$.`, r`Desloque $\frac1{s^2}$.`, [r`$s\to s-1$.`], r`$\dfrac{1}{(s-1)^2}$`),
      ex(r`$\mathcal L\{u(t-3)\}$.`, r`$e^{-as}\cdot\frac1s$.`, [r`$a=3$.`], r`$\dfrac{e^{-3s}}{s}$`),
      ex(r`$\mathcal L\{f'\}$ em termos de $F$.`, r`Integração por partes.`, [r`$\int e^{-st}f'dt=\left[e^{-st}f\right]_0^\infty+s\int e^{-st}f\,dt$.`], r`$sF(s)-f(0)$`),
      ex(r`$\mathcal L\{e^{-t}\cos2t\}$.`, r`Desloque $\frac{s}{s^2+4}$.`, [r`$s\to s+1$.`], r`$\dfrac{s+1}{(s+1)^2+4}$`),
    ],
    [
      ex(r`$\mathcal L\{t\sen t\}$.`, r`$-\frac{d}{ds}\frac1{s^2+1}$.`, [r`$\frac{2s}{(s^2+1)^2}$.`], r`$\dfrac{2s}{(s^2+1)^2}$`),
      ex(r`$\mathcal L\{t^2e^{3t}\}$.`, r`Desloque $\frac{2}{s^3}$.`, [r`$s\to s-3$.`], r`$\dfrac{2}{(s-3)^3}$`),
      ex(r`$\mathcal L\{(t-2)u(t-2)\}$.`, r`$f(t)=t$ deslocada.`, [r`$e^{-2s}\cdot\frac1{s^2}$.`], r`$\dfrac{e^{-2s}}{s^2}$`),
      ex(r`$\mathcal L\{y''\}$ em termos de $Y$.`, r`Aplique a regra da derivada duas vezes.`, [r`$s(sY-y(0))-y'(0)$.`], r`$s^2Y-sy(0)-y'(0)$`),
      ex(r`$\mathcal L\{t\cos2t\}$.`, r`$-\frac{d}{ds}\frac{s}{s^2+4}$.`, [r`$-\frac{(s^2+4)-2s^2}{(s^2+4)^2}$.`], r`$\dfrac{s^2-4}{(s^2+4)^2}$`),
    ],
    [
      ex(r`$\mathcal L\{u(t-1)e^t\}$.`, r`$e^t=e\cdot e^{t-1}$.`, [r`$e\cdot e^{-s}\cdot\frac{1}{s-1}$.`], r`$\dfrac{e^{-(s-1)}}{s-1}$`),
      ex(r`$f(t)=t$ para $0\le t<2$ e $0$ depois. Calcule $F$.`, r`$f=t-t\,u(t-2)$ e $t=(t-2)+2$.`, [r`$\frac1{s^2}-e^{-2s}\left(\frac1{s^2}+\frac2s\right)$.`], r`$\dfrac1{s^2}-e^{-2s}\left(\dfrac1{s^2}+\dfrac2s\right)$`),
      ex(r`$\mathcal L\{e^t\,t\sen t\}$.`, r`Desloque $\frac{2s}{(s^2+1)^2}$.`, [r`$s\to s-1$.`], r`$\dfrac{2(s-1)}{\left((s-1)^2+1\right)^2}$`),
      ex(r`$\mathcal L\left\{\int_0^t\sen\tau\,d\tau\right\}$.`, r`Divida por $s$.`, [r`$\frac1s\cdot\frac1{s^2+1}$.`], r`$\dfrac{1}{s(s^2+1)}$`),
      ex(r`$\mathcal L\{\sen t\cdot u(t-\pi)\}$.`, r`$\sen t=-\sen(t-\pi)$.`, [r`$-e^{-\pi s}\cdot\frac1{s^2+1}$.`], r`$-\dfrac{e^{-\pi s}}{s^2+1}$`),
    ],
    [
      ex(r`$\mathcal L\left\{\dfrac{\sen t}{t}\right\}$.`, r`$\int_s^\infty\frac{d\sigma}{\sigma^2+1}$.`, [r`$\frac\pi2-\arctg s$.`], r`$\arctg\dfrac1s$`),
      ex(r`Onda quadrada de período $2$: vale $1$ em $[0,1)$ e $0$ em $[1,2)$. Calcule $F$.`, r`Periódica: $F=\frac{1}{1-e^{-Ts}}\int_0^Te^{-st}f\,dt$.`, [r`$\frac{1}{1-e^{-2s}}\cdot\frac{1-e^{-s}}{s}$ e $1-e^{-2s}=(1-e^{-s})(1+e^{-s})$.`], r`$\dfrac{1}{s(1+e^{-s})}$`),
      ex(r`$\mathcal L\{\delta(t-a)\}$ (delta de Dirac).`, r`$\int_0^\infty e^{-st}\delta(t-a)dt$.`, [r`Propriedade da delta: vale $e^{-sa}$.`], r`$e^{-as}$`),
      ex(r`$\mathcal L\{te^{-2t}\cos t\}$.`, r`$-\frac{d}{ds}$ de $\frac{s+2}{(s+2)^2+1}$.`, [r`Com $w=s+2$: $-\frac{d}{dw}\frac{w}{w^2+1}=\frac{w^2-1}{(w^2+1)^2}$.`], r`$\dfrac{(s+2)^2-1}{\left((s+2)^2+1\right)^2}$`),
      ex(r`$\mathcal L\left\{\int_0^t(t-\tau)e^\tau d\tau\right\}$.`, r`É a convolução $t*e^t$.`, [r`$\frac1{s^2}\cdot\frac1{s-1}$.`], r`$\dfrac{1}{s^2(s-1)}$`),
    ],
  ],
  moreTopics: [],
};

export const c4LaplaceInversa: Lesson = {
  slug: "transformadas-inversas",
  title: "Transformadas Inversas",
  summary: "Inversa pela tabela, frações parciais, completar quadrado e o degrau na inversa.",
  goals: [
    "Reconhecer inversas diretamente pela tabela",
    "Decompor em frações parciais antes de inverter",
    "Completar quadrado e usar os deslocamentos ao contrário",
  ],
  sections: [
    {
      id: "ideia-inversa",
      title: "O que é a Transformada Inversa?",
      blocks: [
        {
          type: "text",
          text: r`Quando você transforma uma EDO para o domínio $s$ e isola $Y(s)$, chega numa expressão algébrica em $s$ (como $\frac{s+3}{s^2+2s+5}$). Mas a solução final da EDO precisa voltar para o tempo $t$! Quem faz essa viagem de volta é a **Transformada Inversa de Laplace**, escrita $\mathcal L^{-1}\{F(s)\}$.`,
        },
        {
          type: "formula",
          title: "Definição prática e linearidade",
          text: r`$$\mathcal L^{-1}\{F(s)\}=f(t) \iff \mathcal L\{f(t)\}=F(s)$$ E a inversa também é **linear**: $$\mathcal L^{-1}\{\alpha F(s)+\beta G(s)\}=\alpha\,\mathcal L^{-1}\{F(s)\}+\beta\,\mathcal L^{-1}\{G(s)\}.$$`,
        },
        {
          type: "intuition",
          title: "Inverter é um trabalho de reconhecimento",
          text: r`Você **não** precisa calcular nenhuma integral complicada para inverter Laplace aqui. O jogo é puramente algébrico: **reorganizar $F(s)$** (separando somas, ajustando constantes no numerador, fatorando o denominador) até cada pedaço ficar idêntico a uma linha da tabela.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Ajustando constantes pela tabela",
          open: true,
          statement: r`Calcule $\mathcal L^{-1}\left\{\dfrac{1}{s^3}+\dfrac{s+1}{s^2+4}\right\}$.`,
          understand: r`Nenhum termo está pronto na tabela ainda: $\frac{1}{s^3}$ precisa de $2!$ em cima, e $\frac{s+1}{s^2+4}$ mistura a forma do cosseno ($s$) com a do seno ($2$). Vamos separar e compensar as constantes.`,
          steps: [
            r`**Separe pela linearidade:** $$\mathcal L^{-1}\left\{\frac{1}{s^3}\right\}+\mathcal L^{-1}\left\{\frac{s}{s^2+4}\right\}+\mathcal L^{-1}\left\{\frac{1}{s^2+4}\right\}.$$`,
            r`**Ajuste o termo polinomial:** lembrando que $\mathcal L\{t^2\}=\dfrac{2!}{s^3}=\dfrac{2}{s^3}$, multiplicamos e dividimos por $2$: $$\frac{1}{s^3}=\frac{1}{2}\cdot\frac{2!}{s^3} \implies \mathcal L^{-1}\left\{\frac{1}{s^3}\right\}=\frac{t^2}{2}.$$`,
            r`**Identifique o cosseno e ajuste o seno** ($b=2$, já que $b^2=4$): o termo $\dfrac{s}{s^2+4}$ dá direto $\cos(2t)$. No último termo falta o $2$ no numerador, então compensamos com $\frac{1}{2}$ na frente: $$\mathcal L^{-1}\left\{\frac{1}{2}\cdot\frac{2}{s^2+4}\right\}=\frac{1}{2}\sen(2t).$$`,
          ],
          answer: r`$\dfrac{t^2}{2}+\cos(2t)+\dfrac{1}{2}\sen(2t)$`,
          pitfalls: [
            r`Esquecer de dividir por $n!$ em $\frac{1}{s^{n+1}}$ (ex.: achar que $\mathcal L^{-1}\{1/s^3\}=t^2$ em vez de $t^2/2$).`,
            r`Esquecer de dividir por $b$ no seno quando o numerador não traz $b$ pronto.`,
          ],
        },
      ],
    },
    {
      id: "inversa",
      title: "As 3 ferramentas para inverter qualquer expressão",
      blocks: [
        {
          type: "text",
          text: r`Quando $F(s)$ não sai direto da tabela com um ajuste de constante, quase sempre ela cai em uma destas três situações: denominador fatorável (**frações parciais**), quadrática sem raízes reais (**completar quadrado**) ou fator exponencial $e^{-as}$ (**degrau unitário**).`,
        },
        {
          type: "recipe",
          title: "Guia rápido: olhe para a cara de F(s)",
          steps: [
            r`**Denominador com raízes reais** (ex.: $(s-1)(s+2)$ ou $s^2(s+1)$): decomponha em **frações parciais**.`,
            r`**Quadrática irredutível** ($\Delta<0$, ex.: $s^2+2s+5$): **complete o quadrado** para $(s-a)^2+b^2$ e aplique deslocamento em $s$.`,
            r`**Aparece $e^{-as}$ multiplicando:** guarde $e^{-as}$ de lado, inverta o resto como $f(t)$, e devolva $u(t-a)\,f(t-a)$.`,
          ],
        },
        {
          type: "formula",
          title: "Modelos clássicos de frações parciais",
          text: r`$$\begin{aligned}
\text{Raízes distintas:}\quad &\frac{P(s)}{(s-a)(s-b)}=\frac{A}{s-a}+\frac{B}{s-b}\\[4pt]
\text{Raiz repetida:}\quad &\frac{P(s)}{(s-a)^2}=\frac{A}{s-a}+\frac{B}{(s-a)^2}\\[4pt]
\text{Quadrático irredutível:}\quad &\frac{P(s)}{(s-a)(s^2+bs+c)}=\frac{A}{s-a}+\frac{Bs+C}{s^2+bs+c}
\end{aligned}$$`,
        },
        {
          type: "warning",
          text: r`Em fatores repetidos como $s^2(s+1)$, você precisa incluir **todas as potências até a máxima**: $\dfrac{A}{s}+\dfrac{B}{s^2}+\dfrac{C}{s+1}$. Pular o termo $\frac{A}{s}$ faz a conta travar sem solução!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Frações parciais com raiz repetida",
          open: true,
          statement: r`Calcule $\mathcal L^{-1}\left\{\dfrac{1}{s^2(s+1)}\right\}$.`,
          understand: r`O denominador tem uma raiz dupla em $s=0$ e uma raiz simples em $s=-1$. Vamos quebrar em três frações simples antes de olhar a tabela.`,
          steps: [
            r`**Monte a decomposição:** $$\frac{1}{s^2(s+1)}=\frac{A}{s}+\frac{B}{s^2}+\frac{C}{s+1}.$$`,
            r`**Elimine os denominadores** multiplicando tudo por $s^2(s+1)$: $$1=As(s+1)+B(s+1)+Cs^2.$$`,
            r`**Descubra $A,B,C$** testando as raízes e comparando coeficientes: para $s=0$, sobra $1=B(1)\implies B=1$. Para $s=-1$, sobra $1=C(-1)^2\implies C=1$. Agora compare os coeficientes de $s^2$: na esquerda é $0$, na direita é $A+C$, logo $A+1=0\implies A=-1$.`,
            r`**Inverta termo a termo:** $$\mathcal L^{-1}\left\{-\frac{1}{s}+\frac{1}{s^2}+\frac{1}{s+1}\right\}=-1+t+e^{-t}.$$`,
          ],
          answer: r`$t-1+e^{-t}$`,
          takeaway: r`Substituir as raízes ($s=0$, $s=-1$) acha $B$ e $C$ na hora; depois basta olhar o coeficiente de maior grau ($s^2$) para achar $A$ sem montar sistemão.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Completando o quadrado",
          open: true,
          statement: r`Calcule $\mathcal L^{-1}\left\{\dfrac{s+3}{s^2+2s+5}\right\}$.`,
          understand: r`O discriminante de $s^2+2s+5$ é $\Delta=4-20<0$, então o denominador não fatora nos reais. Vamos completar o quadrado e reescrever o numerador em função do mesmo bloco $(s+1)$.`,
          steps: [
            r`**Complete o quadrado no denominador:** pegue metade do coeficiente de $s$ ($2/2=1$): $$s^2+2s+5=(s^2+2s+1)+4=(s+1)^2+2^2.$$`,
            r`**Ajuste o numerador** para aparecer $(s+1)$: escrevendo $s+3=(s+1)+2$, separamos em duas frações: $$\frac{s+3}{(s+1)^2+4}=\frac{s+1}{(s+1)^2+4}+\frac{2}{(s+1)^2+4}.$$`,
            r`**Inverta usando o deslocamento em $s$:** o $s+1$ no lugar de $s$ corresponde a multiplicar por $e^{-t}$. A primeira fração é $\cos(2t)$ deslocada ($e^{-t}\cos 2t$); a segunda já tem $b=2$ em cima, então é $\sen(2t)$ deslocada ($e^{-t}\sen 2t$).`,
          ],
          answer: r`$e^{-t}(\cos 2t+\sen 2t)$`,
          pitfalls: [
            r`Deixar $s$ sozinho no numerador em vez de montar $(s+1)$. No deslocamento em $s$, o $s$ do cosseno precisa estar deslocado exatamente igual ao denominador.`,
          ],
        },
        {
          type: "compare",
          title: "Como inverter o fator exponencial e^(-as)?",
          left: {
            label: "Jeito certo (desloca TUDO)",
            tone: "good",
            items: [
              r`Inverta $F(s)$ ignorando $e^{-as}$ para achar $f(t)$`,
              r`Troque **todo $t$ por $(t-a)$** e multiplique por $u(t-a)$`,
              r`Ex.: $\mathcal L^{-1}\left\{\dfrac{e^{-s}}{s(s+1)}\right\}=\left(1-e^{-(t-1)}\right)u(t-1)$`,
            ],
          },
          right: {
            label: "Erro clássico de prova",
            tone: "bad",
            items: [
              r`Esquecer de trocar $t$ por $(t-a)$ dentro de $f(t)$`,
              r`Escrever $(1-e^{-t})u(t-1)$ em vez de $(1-e^{-(t-1)})u(t-1)$`,
              r`Esquecer o fator $u(t-a)$ na resposta final`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Qual é a transformada inversa $\mathcal L^{-1}\left\{\dfrac{e^{-2s}}{s^2}\right\}$?`,
          options: [
            {
              label: r`$t\,u(t-2)$`,
              feedback: r`Quase! Você lembrou do degrau $u(t-2)$, mas esqueceu de deslocar a função $f(t)=t$ para $f(t-2)=t-2$.`,
            },
            {
              label: r`$(t-2)\,u(t-2)$`,
              correct: true,
              feedback: r`Exato! Sem o $e^{-2s}$, $\mathcal L^{-1}\{1/s^2\}=t$. Devolvendo $e^{-2s}$, trocamos $t$ por $t-2$ e multiplicamos por $u(t-2)$.`,
            },
            {
              label: r`$t\,e^{-2t}$`,
              feedback: r`Cuidado: $e^{-2t}$ no tempo deslocaria $s$ para $s+2$, dando $\frac{1}{(s+2)^2}$. Aqui $e^{-2s}$ está no domínio $s$, o que gera um degrau no tempo $t$.`,
            },
          ],
        },
        {
          type: "checkpoint",
          question: r`Para inverter $\dfrac{3s+1}{s^2+4s+13}$, qual é o primeiro passo correto?`,
          options: [
            {
              label: r`Completar o quadrado para $(s+2)^2+3^2$ e reescrever $3s+1 = 3(s+2)-5$`,
              correct: true,
              feedback: r`Perfeito! Assim $\frac{3(s+2)-5}{(s+2)^2+9}$ se separa direto em $3\cdot\frac{s+2}{(s+2)^2+9}-\frac{5}{3}\cdot\frac{3}{(s+2)^2+9}$, dando $e^{-2t}\left(3\cos 3t-\frac{5}{3}\sen 3t\right)$.`,
            },
            {
              label: r`Fatorar o denominador em raízes reais e usar frações parciais`,
              feedback: r`Confira o discriminante: $\Delta=4^2-4\cdot 1\cdot 13=-36<0$. O denominador não tem raízes reais, então precisamos completar o quadrado.`,
            },
            {
              label: r`Separar direto em $\dfrac{3s}{s^2+4s+13}+\dfrac{1}{s^2+4s+13}$`,
              feedback: r`Ainda não dá para inverter $\frac{3s}{s^2+4s+13}$ direto, pois o deslocamento em $s$ pede $(s+2)$ no numerador, e não $s$ sozinho.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{s^3}\right\}$.`, r`$\frac{n!}{s^{n+1}}$ com $n=2$.`, [r`$\frac{1}{s^3}=\frac12\cdot\frac{2!}{s^3}$.`], r`$\dfrac{t^2}{2}$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{s+4}\right\}$.`, r`$\frac1{s-a}$.`, [r`$a=-4$.`], r`$e^{-4t}$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{5}{s^2+25}\right\}$.`, r`Seno.`, [r`$b=5$.`], r`$\sen5t$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{s}{s^2+9}\right\}$.`, r`Cosseno.`, [r`$b=3$.`], r`$\cos3t$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac2s-\dfrac3{s^2}\right\}$.`, r`Linearidade.`, [r`$2\cdot1-3t$.`], r`$2-3t$`),
    ],
    [
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{s(s+1)}\right\}$.`, r`$\frac1s-\frac1{s+1}$.`, [r`Frações parciais.`], r`$1-e^{-t}$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{(s-1)(s-2)}\right\}$.`, r`$\frac{1}{s-2}-\frac{1}{s-1}$.`, [r`$A=-1$, $B=1$.`], r`$e^{2t}-e^t$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{s+1}{s^2+4}\right\}$.`, r`Separe.`, [r`$\frac{s}{s^2+4}+\frac12\cdot\frac{2}{s^2+4}$.`], r`$\cos2t+\dfrac12\sen2t$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{(s-2)^2+1}\right\}$.`, r`Deslocamento em $s$.`, [r`$\sen t$ deslocado.`], r`$e^{2t}\sen t$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{(s-3)^2}\right\}$.`, r`$\frac1{s^2}$ deslocado.`, [r`$te^{3t}$.`], r`$te^{3t}$`),
    ],
    [
      ex(r`$\mathcal L^{-1}\left\{\dfrac{s+3}{s^2+2s+5}\right\}$.`, r`$(s+1)^2+4$.`, [r`$\frac{s+1}{(s+1)^2+4}+\frac{2}{(s+1)^2+4}$.`], r`$e^{-t}(\cos2t+\sen2t)$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{s^2(s+1)}\right\}$.`, r`$\frac{A}{s}+\frac{B}{s^2}+\frac{C}{s+1}$.`, [r`$B=1$, $C=1$, $A=-1$.`], r`$t-1+e^{-t}$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{e^{-2s}}{s^2}\right\}$.`, r`$e^{-as}F$.`, [r`$f(t)=t$ deslocada de $2$.`], r`$(t-2)\,u(t-2)$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{s}{(s^2+1)(s^2+4)}\right\}$.`, r`$\frac13\left(\frac{s}{s^2+1}-\frac{s}{s^2+4}\right)$.`, [r`Confira: $\frac{s(s^2+4)-s(s^2+1)}{3(\dots)}=\frac{3s}{3(\dots)}$.`], r`$\dfrac{\cos t-\cos2t}{3}$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{2s-1}{s^2-s-6}\right\}$.`, r`$s^2-s-6=(s-3)(s+2)$.`, [r`$A=\frac{2\cdot3-1}{5}=1$, $B=\frac{2(-2)-1}{-5}=1$.`], r`$e^{3t}+e^{-2t}$`),
    ],
    [
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{(s^2+1)^2}\right\}$.`, r`Convolução $\sen t*\sen t$.`, [r`$\int_0^t\sen\tau\sen(t-\tau)d\tau=\frac{\sen t-t\cos t}{2}$.`], r`$\dfrac{\sen t-t\cos t}{2}$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{e^{-s}}{s(s+1)}\right\}$.`, r`$\mathcal L^{-1}\{\frac1{s(s+1)}\}=1-e^{-t}$, depois desloque.`, [r`Troque $t$ por $t-1$ e multiplique por $u(t-1)$.`], r`$\left(1-e^{-(t-1)}\right)u(t-1)$`),
      ex(r`$\mathcal L^{-1}\left\{\ln\dfrac{s+1}{s-1}\right\}$.`, r`$\mathcal L\{tf\}=-F'$.`, [r`$F'=\frac{1}{s+1}-\frac{1}{s-1}$, então $tf=e^t-e^{-t}$.`], r`$\dfrac{2\senh t}{t}$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{s(s^2+4)}\right\}$.`, r`$\frac{1}{4}\left(\frac1s-\frac{s}{s^2+4}\right)$.`, [r`Ou integre $\frac12\sen2t$ de $0$ a $t$.`], r`$\dfrac{1-\cos2t}{4}$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{s^2+1}{s^3}\right\}$.`, r`$\frac1s+\frac1{s^3}$.`, [r`$1+\frac{t^2}{2}$.`], r`$1+\dfrac{t^2}{2}$`),
    ],
  ],
  moreTopics: [],
};

export const c4LaplaceTopicos: Lesson = {
  slug: "transformadas-topicos-adicionais",
  title: "Transformadas - Tópicos Adicionais",
  summary: "Convolução, delta de Dirac, funções periódicas, equações integrais e teoremas do valor inicial e final.",
  goals: [
    "Usar o teorema da convolução",
    "Trabalhar com a delta de Dirac e com funções periódicas",
    "Aplicar os teoremas do valor inicial e final",
  ],
  sections: [
    {
      id: "convolucao",
      title: "Convolução e equações integrais",
      blocks: [
        {
          type: "text",
          text: r`Lembra da regra que ficou faltando na primeira aula? Sabemos que $\mathcal L\{f\cdot g\}\ne F\cdot G$. Mas e quando, na hora de inverter, aparece um **produto** $F(s)\cdot G(s)$ — ou quando uma equação tem a incógnita $y(t)$ dentro de uma integral? A ferramenta que conecta produto em $s$ ao tempo $t$ é a **convolução**.`,
        },
        {
          type: "formula",
          title: "Convolução e o Teorema da Convolução",
          text: r`$$(f*g)(t)=\int_0^t f(\tau)\,g(t-\tau)\,d\tau \qquad\Longrightarrow\qquad \mathcal L\{f*g\}=F(s)\,G(s)$$ Logo, na volta: $\mathcal L^{-1}\{F(s)\,G(s)\}=(f*g)(t)$. Além disso, a convolução é comutativa: $f*g = g*f$.`,
        },
        {
          type: "intuition",
          title: "O que a integral de convolução significa?",
          text: r`Imagine um sistema (como uma mola com amortecedor) recebendo uma força $f(\tau)$ ao longo do tempo. Em cada instante $\tau$ entre $0$ e $t$, o sistema recebe um pequeno empurrão $f(\tau)\,d\tau$, cujo efeito até o instante atual $t$ depende de quanto tempo se passou ($t-\tau$), pesado pela resposta $g(t-\tau)$. A integral soma todos esses efeitos acumulados até $t$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Invertendo um produto por convolução",
          open: true,
          statement: r`Use a convolução para calcular $\mathcal L^{-1}\left\{\dfrac{1}{s^2(s^2+1)}\right\}$.`,
          understand: r`Quebramos a fração no produto de duas transformadas conhecidas: $F(s)=\frac{1}{s^2}$ (inversa $t$) e $G(s)=\frac{1}{s^2+1}$ (inversa $\sen t$). Como $f*g=g*f$, colocamos $t-\tau$ no fator polinomial e $\tau$ no seno para integrar mais fácil.`,
          steps: [
            r`**Monte a integral de convolução:** $$(f*g)(t)=\int_0^t (t-\tau)\sen\tau\,d\tau = t\int_0^t\sen\tau\,d\tau - \int_0^t \tau\sen\tau\,d\tau.$$`,
            r`**Resolva a primeira integral:** $$t\big[-\cos\tau\big]_0^t = t(1-\cos t)=t-t\cos t.$$`,
            r`**Resolva a segunda integral por partes** ($u=\tau$, $dv=\sen\tau\,d\tau\implies du=d\tau$, $v=-\cos\tau$): $$\int_0^t \tau\sen\tau\,d\tau = \big[-\tau\cos\tau\big]_0^t + \int_0^t \cos\tau\,d\tau = -t\cos t+\sen t.$$`,
            r`**Subtraia os dois resultados:** $$(t-t\cos t)-(-t\cos t+\sen t)=t-\sen t.$$`,
          ],
          answer: r`$t-\sen t$`,
          takeaway: r`Aqui $\frac{1}{s^2(s^2+1)}=\frac{1}{s^2}-\frac{1}{s^2+1}$ também sairia por frações parciais; mas em casos como $\frac{1}{(s^2+1)^2}$, a convolução resolve o que frações parciais não quebram mais.`,
        },
        {
          type: "text",
          text: r`Outra aplicação direta da convolução são as **equações integrais de Volterra**, como $y(t)=g(t)+\int_0^t k(t-\tau)y(\tau)\,d\tau$. Como essa integral é exatamente $(k*y)(t)$, aplicar $\mathcal L$ transforma a equação integral em álgebra simples!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Equação integral de Volterra",
          open: true,
          statement: r`Resolva $y(t)=1+\int_0^t y(\tau)\,d\tau$.`,
          understand: r`A integral $\int_0^t 1\cdot y(\tau)\,d\tau$ é a convolução $(1*y)(t)$ (ou a integral de $0$ a $t$ de $y$). Aplicando $\mathcal L$, trocamos a integral por $\frac{Y(s)}{s}$.`,
          steps: [
            r`**Aplique $\mathcal L$ nos dois lados:** $$Y(s)=\frac{1}{s}+\frac{Y(s)}{s}.$$`,
            r`**Isole $Y(s)$** juntando os termos com $Y(s)$ na esquerda: $$Y(s)\left(1-\frac{1}{s}\right)=\frac{1}{s} \implies Y(s)\left(\frac{s-1}{s}\right)=\frac{1}{s}.$$`,
            r`**Simplifique e inverta:** multiplicando os dois lados por $s$ e dividindo por $s-1$, obtemos $Y(s)=\dfrac{1}{s-1}$, cuja inversa pela tabela é $e^t$.`,
          ],
          answer: r`$y(t)=e^t$`,
          pitfalls: [
            r`Se alguém derivar a equação direto, precisa lembrar da condição inicial $y(0)=1+\int_0^0 y(\tau)\,d\tau=1$. Com Laplace, a condição já vem embutida!`,
          ],
        },
      ],
    },
    {
      id: "delta-periodicas",
      title: "Delta de Dirac, funções periódicas e valores limite",
      blocks: [
        {
          type: "text",
          text: r`Para completar nossa caixa de ferramentas, veja três tópicos clássicos em engenharia e física: impulsos instantâneos (**delta de Dirac**), sinais repetitivos (**funções periódicas**) e atalhos para achar o comportamento inicial ou final de $f(t)$ diretamente em $s$.`,
        },
        {
          type: "formula",
          title: "Delta de Dirac (impulso unitário)",
          text: r`$$\mathcal L\{\delta(t-a)\}=e^{-as}\quad (a\ge 0), \qquad\text{em particular }\;\mathcal L\{\delta(t)\}=1$$ Pense em $\delta(t-a)$ como um "golpe" instantâneo de área total $1$ concentrado no instante $t=a$ (e nulo fora dele).`,
        },
        {
          type: "compare",
          title: "Não confunda degrau u(t-a) com delta δ(t-a)",
          left: {
            label: "Degrau unitário u(t-a)",
            tone: "neutral",
            items: [
              r`Chave que **liga e fica ligada** a partir de $t=a$`,
              r`Transformada: $\dfrac{e^{-as}}{s}$ (tem $s$ no denominador)`,
              r`Ex.: ligar uma bateria constante em $t=a$`,
            ],
          },
          right: {
            label: "Delta de Dirac δ(t-a)",
            tone: "good",
            items: [
              r`Impulso **instantâneo** aplicado só em $t=a$`,
              r`Transformada: $e^{-as}$ (sem $s$ no denominador!)`,
              r`Ex.: uma martelada ou choque rápido em $t=a$`,
            ],
          },
        },
        {
          type: "formula",
          title: "Transformada de funções periódicas",
          text: r`$$f(t+T)=f(t)\ \text{para todo }t\ge 0 \quad\Longrightarrow\quad F(s)=\frac{1}{1-e^{-Ts}}\int_0^T e^{-st}f(t)\,dt$$ Você integra apenas em **um período** $[0,T]$ e divide por $1-e^{-Ts}$ (resultado da soma da série geométrica $1+e^{-Ts}+e^{-2Ts}+\dots$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Onda quadrada periódica",
          open: true,
          statement: r`Calcule $\mathcal L\{f(t)\}$ para a onda quadrada de período $T=2$ que vale $1$ em $[0,1)$ e $0$ em $[1,2)$.`,
          understand: r`Como $f$ se repete a cada $T=2$, aplicamos a fórmula das periódicas integrando apenas em $[0,2]$ — e como $f=0$ em $[1,2)$, a integral se reduz a $[0,1]$.`,
          steps: [
            r`**Integre em um período $[0,2]$:** $$\int_0^2 e^{-st}f(t)\,dt=\int_0^1 e^{-st}\cdot 1\,dt+\int_1^2 0\,dt=\left[-\frac{e^{-st}}{s}\right]_0^1=\frac{1-e^{-s}}{s}.$$`,
            r`**Divida por $1-e^{-Ts}=1-e^{-2s}$:** $$F(s)=\frac{1}{1-e^{-2s}}\cdot\frac{1-e^{-s}}{s}.$$`,
            r`**Simplifique usando diferença de quadrados** ($1-e^{-2s}=(1-e^{-s})(1+e^{-s})$): cancelando $1-e^{-s}$, sobra $$F(s)=\frac{1}{s(1+e^{-s})}.$$`,
          ],
          answer: r`$\dfrac{1}{s(1+e^{-s})}$`,
        },
        {
          type: "formula",
          title: "Teoremas do Valor Inicial e do Valor Final",
          text: r`$$f(0^+)=\lim_{s\to\infty}s\,F(s),\qquad \lim_{t\to\infty}f(t)=\lim_{s\to 0}s\,F(s)$$ Repare que nos dois limites você multiplica $F(s)$ por **$s$**! Além disso, os extremos se invertem: $t\to 0^+$ vira $s\to\infty$, e $t\to\infty$ vira $s\to 0$.`,
        },
        {
          type: "warning",
          text: r`O **Teorema do Valor Final** só vale se $f(t)$ realmente tiver limite finito quando $t\to\infty$ — ou seja, todos os polos de $sF(s)$ precisam ter parte real estritamente negativa ($\operatorname{Re} s<0$). Para $F(s)=\frac{1}{s^2+1}$ (que vem de $\sen t$), aplicar $\lim_{s\to 0}\frac{s}{s^2+1}=0$ é **errado**, porque $\sen t$ oscila para sempre e não converge!`,
        },
        {
          type: "checkpoint",
          question: r`Para $Y(s)=\dfrac{5s+2}{s(s+3)}$, quanto vale $\lim_{t\to\infty} y(t)$?`,
          options: [
            {
              label: r`$5$`,
              feedback: r`$5$ é $\lim_{s\to\infty} sY(s)=y(0^+)$, o **valor inicial**! Para o valor final, fazemos $s\to 0$.`,
            },
            {
              label: r`$\dfrac{2}{3}$`,
              correct: true,
              feedback: r`Correto! Em $sY(s)=\frac{5s+2}{s+3}$, o único polo é $s=-3$ (parte real negativa), então o teorema vale. Fazendo $s\to 0$, obtemos $\frac{2}{3}$.`,
            },
            {
              label: r`$0$`,
              feedback: r`Confira se você não esqueceu de multiplicar $Y(s)$ por $s$ antes de tomar o limite $s\to 0$.`,
            },
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual é a transformada de Laplace de $\delta(t-3)+2u(t-3)$?`,
          options: [
            {
              label: r`$e^{-3s}+\dfrac{2e^{-3s}}{s}$`,
              correct: true,
              feedback: r`Isso! A delta de Dirac vira $e^{-3s}$ (sem dividir por $s$), enquanto o degrau unitário vira $\frac{e^{-3s}}{s}$.`,
            },
            {
              label: r`$\dfrac{e^{-3s}}{s}+2e^{-3s}$`,
              feedback: r`Você trocou os dois termos: quem leva $\frac{1}{s}$ é o degrau $u(t-3)$, enquanto a delta $\delta(t-3)$ é apenas $e^{-3s}$.`,
            },
            {
              label: r`$e^{-3s}+\dfrac{2}{s-3}$`,
              feedback: r`Cuidado: $\frac{1}{s-3}$ é a transformada de $e^{3t}$, não do degrau $u(t-3)$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\mathcal L\{\delta(t)\}$.`, r`$e^{-as}$ com $a=0$.`, [r`$e^0$.`], r`$1$`),
      ex(r`Calcule $1*1$.`, r`$\int_0^t1\cdot1\,d\tau$.`, [r`$t$.`], r`$t$`),
      ex(r`Quanto vale $\mathcal L\{f*g\}$?`, r`Teorema da convolução.`, [r`Produto das transformadas.`], r`$F(s)G(s)$`),
      ex(r`Se $F=\dfrac{1}{s(s+2)}$, quanto vale $\lim_{t\to\infty}f(t)$?`, r`$\lim_{s\to0}sF$.`, [r`$\frac{1}{s+2}\to\frac12$.`], r`$\dfrac12$`),
      ex(r`Se $F=\dfrac{3s+1}{s^2+4}$, quanto vale $f(0^+)$?`, r`$\lim_{s\to\infty}sF$.`, [r`$\frac{3s^2+s}{s^2+4}\to3$.`], r`$3$`),
    ],
    [
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{s(s-1)}\right\}$ por convolução.`, r`$1*e^t$.`, [r`$\int_0^te^{\tau}d\tau$.`], r`$e^t-1$`),
      ex(r`Calcule $t*\sen t$.`, r`$\mathcal L^{-1}\left\{\frac1{s^2(s^2+1)}\right\}$.`, [r`$\frac1{s^2}-\frac1{s^2+1}$.`], r`$t-\sen t$`),
      ex(r`$\mathcal L\{\delta(t-2)\}$.`, r`$e^{-as}$.`, [r`$a=2$.`], r`$e^{-2s}$`),
      ex(r`Dente de serra de período $1$, $f(t)=t$ em $[0,1)$. Calcule $F$.`, r`Fórmula das periódicas.`, [r`$\int_0^1te^{-st}dt=\frac{1-e^{-s}}{s^2}-\frac{e^{-s}}{s}$.`], r`$\dfrac{1}{1-e^{-s}}\left(\dfrac{1-e^{-s}}{s^2}-\dfrac{e^{-s}}{s}\right)$`),
      ex(r`Calcule $\sen t*\cos t$.`, r`$\mathcal L^{-1}\left\{\frac{s}{(s^2+1)^2}\right\}$.`, [r`$\frac{s}{(s^2+1)^2}=\frac12\mathcal L\{t\sen t\}$.`], r`$\dfrac{t\sen t}{2}$`),
    ],
    [
      ex(r`$y'+y=\delta(t-1)$, $y(0)=0$.`, r`$Y(s+1)=e^{-s}$.`, [r`$Y=\frac{e^{-s}}{s+1}$.`], r`$y=e^{-(t-1)}u(t-1)$`),
      ex(r`Resolva $y(t)=1+\int_0^ty(\tau)d\tau$.`, r`$Y=\frac1s+\frac Ys$.`, [r`$Y=\frac1{s-1}$.`], r`$y=e^t$`),
      ex(r`$\mathcal L^{-1}\left\{\dfrac{1}{(s^2+1)^2}\right\}$ por convolução.`, r`$\sen t*\sen t$.`, [r`$\int_0^t\sen\tau\sen(t-\tau)d\tau$.`], r`$\dfrac{\sen t-t\cos t}{2}$`),
      ex(r`O teorema do valor final vale para $F=\dfrac{1}{s^2+1}$?`, r`Onde ficam os polos de $sF$?`, [r`Polos em $\pm i$; e $f=\sen t$ não tem limite.`], r`Não: $f=\sen t$ oscila sem limite`),
      ex(r`Resolva $y(t)=t-\int_0^t(t-\tau)y(\tau)d\tau$.`, r`A integral é $t*y$.`, [r`$Y=\frac1{s^2}-\frac{Y}{s^2}$, então $Y=\frac{1}{s^2+1}$.`], r`$y=\sen t$`),
    ],
    [
      ex(r`$y''+y=\delta(t-\pi)$, $y(0)=y'(0)=0$.`, r`$Y=\frac{e^{-\pi s}}{s^2+1}$.`, [r`$\sen(t-\pi)u(t-\pi)$ e $\sen(t-\pi)=-\sen t$.`], r`$y=-\sen t\cdot u(t-\pi)$`),
      ex(r`Resposta ao impulso de $y''+3y'+2y=\delta(t)$, com condições nulas.`, r`$Y=\frac1{(s+1)(s+2)}$.`, [r`$\frac1{s+1}-\frac1{s+2}$.`], r`$h(t)=e^{-t}-e^{-2t}$`),
      ex(r`Transformada de $|\sen t|$ (período $\pi$).`, r`$\int_0^\pi e^{-st}\sen t\,dt=\frac{1+e^{-\pi s}}{s^2+1}$.`, [r`$\frac{1}{1-e^{-\pi s}}\cdot\frac{1+e^{-\pi s}}{s^2+1}$.`], r`$\dfrac{1}{s^2+1}\coth\dfrac{\pi s}{2}$`),
      ex(r`Sabendo a resposta ao impulso $h$ de um sistema, como obter a resposta $y$ a uma entrada $f$ (condições nulas)?`, r`$Y=H\cdot F$.`, [r`Produto de transformadas é convolução.`], r`$y=h*f=\int_0^th(\tau)f(t-\tau)d\tau$`),
      ex(r`Calcule $\int_0^\infty e^{-2t}\sen t\,dt$.`, r`É $\mathcal L\{\sen t\}$ em $s=2$.`, [r`$\frac{1}{2^2+1}$.`], r`$\dfrac15$`),
    ],
  ],
  moreTopics: [],
};

export const c4LaplaceEdo: Lesson = {
  slug: "edo-com-transformada-de-laplace",
  title: "EDO com Transformada de Laplace",
  summary: "Resolver problemas de valor inicial, inclusive com entradas descontínuas, impulsos e sistemas.",
  goals: [
    "Transformar uma EDO com condições iniciais numa equação algébrica",
    "Resolver para Y(s) e inverter",
    "Tratar entradas com degrau, impulso e sistemas de EDOs",
  ],
  sections: [
    {
      id: "roteiro",
      title: "O roteiro completo para resolver um PVI",
      blocks: [
        {
          type: "text",
          text: r`Chegou a hora de juntar tudo! No método clássico de EDOs, você primeiro acha a solução homogênea, depois uma solução particular e só no final monta um sistema para descobrir as constantes $c_1, c_2$. Com a Transformada de Laplace, **as condições iniciais entram logo na primeira linha** e toda a conta vira álgebra comum.`,
        },
        {
          type: "recipe",
          title: "Os 4 passos de qualquer EDO por Laplace",
          steps: [
            r`**Transforme a EDO inteira:** aplique $\mathcal L$ nos dois lados usando $\mathcal L\{y'\}=sY-y(0)$ e $\mathcal L\{y''\}=s^2Y-s\,y(0)-y'(0)$, sendo $Y=Y(s)=\mathcal L\{y(t)\}$.`,
            r`**Substitua as condições iniciais:** troque $y(0)$ e $y'(0)$ pelos valores do PVI e transforme também o lado direito.`,
            r`**Isole $Y(s)$:** coloque $Y(s)$ em evidência e passe o polinômio característico dividindo.`,
            r`**Volte para $t$ com $\mathcal L^{-1}$:** use frações parciais, completar quadrado ou deslocamentos para obter $y(t)$.`,
          ],
        },
        {
          type: "intuition",
          title: "Onde foi parar a equação característica?",
          text: r`Repare no Passo 3: se a EDO é $ay''+by'+cy=g(t)$, ao colocar $Y(s)$ em evidência sempre aparece $(as^2+bs+c)Y(s)$! Ou seja, o denominador de $Y(s)$ carrega automaticamente o **polinômio característico** da EDO junto com os polos da entrada $g(t)$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — PVI de 2ª ordem passo a passo",
          open: true,
          statement: r`Resolva o PVI $y''-3y'+2y=0$, com $y(0)=0$ e $y'(0)=1$.`,
          understand: r`Vamos aplicar $\mathcal L$ nos dois lados para transformar a EDO em uma equação algébrica em $Y(s)$, isolar $Y(s)$, decompor em frações parciais e voltar pela tabela.`,
          steps: [
            r`**Transforme a EDO:** $$\big[s^2Y-s\,y(0)-y'(0)\big]-3\big[sY-y(0)\big]+2Y=0.$$`,
            r`**Substitua $y(0)=0$ e $y'(0)=1$:** $$(s^2Y-1)-3sY+2Y=0 \implies (s^2-3s+2)Y=1.$$`,
            r`**Isole $Y(s)$ e fatore o denominador:** $$Y(s)=\frac{1}{s^2-3s+2}=\frac{1}{(s-1)(s-2)}.$$`,
            r`**Decomponha em frações parciais:** escrevendo $\dfrac{1}{(s-1)(s-2)}=\dfrac{A}{s-1}+\dfrac{B}{s-2}$, temos $1=A(s-2)+B(s-1)$. Testando $s=1$: $1=-A\implies A=-1$. Testando $s=2$: $1=B\implies B=1$. Logo: $$Y(s)=\frac{1}{s-2}-\frac{1}{s-1}.$$`,
            r`**Inverta pela tabela:** $\mathcal L^{-1}\left\{\dfrac{1}{s-2}\right\}=e^{2t}$ e $\mathcal L^{-1}\left\{\dfrac{1}{s-1}\right\}=e^t$.`,
          ],
          answer: r`$y(t)=e^{2t}-e^t$`,
          takeaway: r`Sempre teste as condições iniciais na resposta final: $y(0)=1-1=0$ e $y'(0)=2-1=1$. Essa checagem leva segundos e evita erros bobos de sinal.`,
        },
        {
          type: "warning",
          text: r`O erro mais frequente ao transformar $y''$ e $y'$ é esquecer de **distribuir os coeficientes e sinais** da EDO sobre $y(0)$! Em $-3y'$, escreva sempre com parênteses: $-3\big[sY-y(0)\big]=-3sY+3y(0)$.`,
        },
        {
          type: "checkpoint",
          question: r`Aplicando Laplace em $y''+4y'+5y=0$ com $y(0)=1$ e $y'(0)=2$, qual equação algébrica obtemos para $Y(s)$?`,
          options: [
            {
              label: r`$(s^2+4s+5)Y(s)=s+6$`,
              correct: true,
              feedback: r`Perfeito! Temos $(s^2Y-s-2)+4(sY-1)+5Y=0 \implies (s^2+4s+5)Y-s-2-4=0$, logo $(s^2+4s+5)Y=s+6$.`,
            },
            {
              label: r`$(s^2+4s+5)Y(s)=s+2$`,
              feedback: r`Faltou o termo $-4\cdot y(0)=-4$ vindo de $4\mathcal L\{y'\}=4(sY-1)=4sY-4$.`,
            },
            {
              label: r`$(s^2+4s+5)Y(s)=s-2$`,
              feedback: r`Cuidado ao passar os termos sem $Y$ para o outro lado: $-s-2-4$ muda de sinal e vira $+s+6$.`,
            },
          ],
        },
      ],
    },
    {
      id: "entradas-e-sistemas",
      title: "Entradas com degrau, impulso e sistemas de EDOs",
      blocks: [
        {
          type: "text",
          text: r`Para entradas contínuas simples, os métodos clássicos até competem. Mas quando a força externa liga de repente ($u(t-a)$), dá uma pancada instantânea ($\delta(t-a)$) ou envolve **duas equações acopladas** (sistema de EDOs), Laplace é imbatível: você resolve tudo numa tacada só, sem dividir o tempo em intervalos.`,
        },
        {
          type: "compare",
          title: "Método clássico vs. Transformada de Laplace",
          left: {
            label: "Método clássico (por partes)",
            tone: "bad",
            items: [
              r`Se a entrada muda em $t=2$, exige resolver uma EDO em $[0,2)$ e outra em $[2,\infty)$`,
              r`Exige colar $y(2^-)$ e $y'(2^-)$ na mão para achar as novas constantes`,
              r`Não trata $\delta(t-a)$ diretamente na equação`,
            ],
          },
          right: {
            label: "Com Transformada de Laplace",
            tone: "good",
            items: [
              r`Transforma direto: $u(t-a)\to \dfrac{e^{-as}}{s}$ e $\delta(t-a)\to e^{-as}$`,
              r`Uma única álgebra já devolve a resposta válida para todo $t\ge 0$`,
              r`Em sistemas ($x', y'$), vira um sisteminha linear $2\times 2$ em $X(s)$ e $Y(s)$`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — EDO com entrada degrau",
          open: true,
          statement: r`Resolva $y'+y=u(t-2)$, com $y(0)=0$.`,
          understand: r`O sistema começa em repouso ($y(0)=0$) e, apenas em $t=2$, uma entrada constante de valor $1$ é ligada. Vamos transformar tudo para $s$ e guardar $e^{-2s}$ até a hora de inverter.`,
          steps: [
            r`**Aplique $\mathcal L$ nos dois lados:** como $y(0)=0$, temos $\mathcal L\{y'\}=sY$. Do lado direito, $\mathcal L\{u(t-2)\}=\dfrac{e^{-2s}}{s}$: $$sY+Y=\frac{e^{-2s}}{s} \implies (s+1)Y=\frac{e^{-2s}}{s}.$$`,
            r`**Isole $Y(s)$ deixando $e^{-2s}$ separado:** $$Y(s)=e^{-2s}\cdot\frac{1}{s(s+1)}.$$`,
            r`**Inverta a fração racional** usando frações parciais: $$\frac{1}{s(s+1)}=\frac{1}{s}-\frac{1}{s+1} \implies \mathcal L^{-1}\left\{\frac{1}{s(s+1)}\right\}=1-e^{-t}.$$`,
            r`**Devolva o fator $e^{-2s}$** (troque $t$ por $t-2$ e multiplique por $u(t-2)$): $$y(t)=\left(1-e^{-(t-2)}\right)u(t-2).$$`,
          ],
          answer: r`$y(t)=\left(1-e^{-(t-2)}\right)u(t-2)$`,
          takeaway: r`Repare no sentido físico: antes de $t=2$, $u(t-2)=0$, logo $y(t)=0$; a resposta só começa quando o interruptor liga em $t=2$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Sistema de EDOs por Laplace",
          open: true,
          statement: r`Resolva o sistema $\begin{cases}x'=y,\\ y'=-x,\end{cases}$ com $x(0)=1$ e $y(0)=0$.`,
          understand: r`Aplicamos $\mathcal L$ nas duas equações ao mesmo tempo, chamando $X=\mathcal L\{x\}$ e $Y=\mathcal L\{y\}$. Isso transforma o sistema diferencial num sistema linear algébrico.`,
          steps: [
            r`**Transforme as duas equações:** $$\begin{cases}sX-x(0)=Y\\ sY-y(0)=-X\end{cases} \implies \begin{cases}sX-1=Y\\ sY=-X.\end{cases}$$`,
            r`**Substitua $Y=sX-1$ na segunda equação** para isolar $X$: $$s(sX-1)=-X \implies s^2X-s=-X \implies (s^2+1)X=s.$$`,
            r`**Encontre $X(s)$ e $Y(s)$:** $$X(s)=\frac{s}{s^2+1},\qquad Y(s)=sX(s)-1=\frac{s^2}{s^2+1}-1=-\frac{1}{s^2+1}.$$`,
            r`**Inverta pela tabela:** $x(t)=\cos t$ e $y(t)=-\sen t$.`,
          ],
          answer: r`$x(t)=\cos t\;$ e $\;y(t)=-\sen t$`,
        },
        {
          type: "checkpoint",
          question: r`Um sistema massa-mola em repouso satisfaz $x''+x=\delta(t)$, com $x(0)=0$ e $x'(0)=0$. Qual é o efeito da "martelada" $\delta(t)$ na solução $x(t)$?`,
          options: [
            {
              label: r`Dá $X(s)=\dfrac{1}{s^2+1}$, logo $x(t)=\sen t$: o impulso equivale a dar velocidade inicial $1$ em $t=0^+$`,
              correct: true,
              feedback: r`Exato! Como $\mathcal L\{\delta(t)\}=1$ e as condições iniciais são nulas, $(s^2+1)X=1 \implies X=\frac{1}{s^2+1}$, exatamente a mesma solução de $x''+x=0$ com $x(0)=0$ e $x'(0)=1$.`,
            },
            {
              label: r`Dá $X(s)=\dfrac{1}{s(s^2+1)}$, logo $x(t)=1-\cos t$`,
              feedback: r`Cuidado: $\frac{1}{s}$ no lado direito seria a transformada do degrau $u(t)$ (força constante ligada), e não do impulso $\delta(t)$.`,
            },
            {
              label: r`A massa fica parada em $x(t)=0$, pois $\delta(t)=0$ para $t>0$`,
              feedback: r`Embora $\delta(t)=0$ para $t>0$, sua integral em $t=0$ vale $1$: o impulso transfere momento instantaneamente ao sistema e o coloca em oscilação.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$y'-2y=0$, $y(0)=3$.`, r`$sY-3-2Y=0$.`, [r`$Y=\frac3{s-2}$.`], r`$y=3e^{2t}$`),
      ex(r`$y'+y=1$, $y(0)=0$.`, r`$sY+Y=\frac1s$.`, [r`$Y=\frac{1}{s(s+1)}=\frac1s-\frac1{s+1}$.`], r`$y=1-e^{-t}$`),
      ex(r`$y''+y=0$, $y(0)=0$, $y'(0)=1$.`, r`$s^2Y-1+Y=0$.`, [r`$Y=\frac1{s^2+1}$.`], r`$y=\sen t$`),
      ex(r`$y''-y=0$, $y(0)=1$, $y'(0)=0$.`, r`$s^2Y-s-Y=0$.`, [r`$Y=\frac{s}{s^2-1}$.`], r`$y=\cosh t$`),
      ex(r`$y'=e^t$, $y(0)=0$.`, r`$sY=\frac1{s-1}$.`, [r`$Y=\frac{1}{s(s-1)}=\frac1{s-1}-\frac1s$.`], r`$y=e^t-1$`),
    ],
    [
      ex(r`$y''+4y=0$, $y(0)=1$, $y'(0)=2$.`, r`$s^2Y-s-2+4Y=0$.`, [r`$Y=\frac{s+2}{s^2+4}$.`], r`$y=\cos2t+\sen2t$`),
      ex(r`$y''-3y'+2y=0$, $y(0)=0$, $y'(0)=1$.`, r`$Y=\frac1{(s-1)(s-2)}$.`, [r`$\frac1{s-2}-\frac1{s-1}$.`], r`$y=e^{2t}-e^t$`),
      ex(r`$y'+2y=e^{-t}$, $y(0)=0$.`, r`$(s+2)Y=\frac1{s+1}$.`, [r`$\frac1{(s+1)(s+2)}=\frac1{s+1}-\frac1{s+2}$.`], r`$y=e^{-t}-e^{-2t}$`),
      ex(r`$y''+2y'+y=0$, $y(0)=1$, $y'(0)=0$.`, r`$(s+1)^2Y=s+2$.`, [r`$Y=\frac{s+2}{(s+1)^2}=\frac{1}{s+1}+\frac{1}{(s+1)^2}$.`], r`$y=(1+t)e^{-t}$`),
      ex(r`$y''=6t$, $y(0)=y'(0)=0$.`, r`$s^2Y=\frac6{s^2}$.`, [r`$Y=\frac6{s^4}$.`], r`$y=t^3$`),
    ],
    [
      ex(r`$y''+y=t$, $y(0)=y'(0)=0$.`, r`$Y=\frac{1}{s^2(s^2+1)}$.`, [r`$\frac1{s^2}-\frac1{s^2+1}$.`], r`$y=t-\sen t$`),
      ex(r`$y''+4y=u(t-1)$, $y(0)=y'(0)=0$.`, r`$Y=\frac{e^{-s}}{s(s^2+4)}$.`, [r`$\mathcal L^{-1}\left\{\frac{1}{s(s^2+4)}\right\}=\frac{1-\cos2t}{4}$; desloque de $1$.`], r`$y=\dfrac{1-\cos2(t-1)}{4}\,u(t-1)$`),
      ex(r`$y'+y=\sen t$, $y(0)=0$.`, r`$Y=\frac{1}{(s+1)(s^2+1)}$.`, [r`$\frac12\left(\frac1{s+1}-\frac{s-1}{s^2+1}\right)$.`], r`$y=\dfrac{e^{-t}-\cos t+\sen t}{2}$`),
      ex(r`Sistema $x'=y$, $y'=-x$, $x(0)=1$, $y(0)=0$.`, r`$sX-1=Y$ e $sY=-X$.`, [r`$X=\frac{s}{s^2+1}$, $Y=-\frac1{s^2+1}$.`], r`$x=\cos t$ e $y=-\sen t$`),
      ex(r`$y''-y=e^t$, $y(0)=y'(0)=0$.`, r`$Y=\frac1{(s-1)^2(s+1)}$.`, [r`$-\frac1{4(s-1)}+\frac{1}{2(s-1)^2}+\frac{1}{4(s+1)}$.`], r`$y=\dfrac{te^t}{2}-\dfrac{e^t-e^{-t}}{4}$`),
    ],
    [
      ex(r`$y''+y=\sen t$, $y(0)=y'(0)=0$ (ressonância).`, r`$Y=\frac1{(s^2+1)^2}$.`, [r`Inversa conhecida.`], r`$y=\dfrac{\sen t-t\cos t}{2}$`),
      ex(r`$y''+2y'+5y=0$, $y(0)=1$, $y'(0)=1$.`, r`$Y=\frac{s+3}{s^2+2s+5}$.`, [r`$\frac{s+1}{(s+1)^2+4}+\frac{2}{(s+1)^2+4}$.`], r`$y=e^{-t}(\cos2t+\sen2t)$`),
      ex(r`Massa-mola $x''+x=\delta(t)$ em repouso: uma martelada em $t=0$.`, r`$X=\frac{1}{s^2+1}$.`, [r`O impulso equivale a dar velocidade inicial $1$.`], r`$x=\sen t$`),
      ex(r`$y'+y=u(t-2)$, $y(0)=0$.`, r`$Y=\frac{e^{-2s}}{s(s+1)}$.`, [r`$\mathcal L^{-1}\left\{\frac1{s(s+1)}\right\}=1-e^{-t}$; desloque de $2$.`], r`$y=\left(1-e^{-(t-2)}\right)u(t-2)$`),
      ex(r`$y'''+y'=0$, $y(0)=0$, $y'(0)=1$, $y''(0)=0$.`, r`$\mathcal L\{y'''\}=s^3Y-s^2y(0)-sy'(0)-y''(0)$.`, [r`$s^3Y-s+sY=0$, então $Y=\frac{1}{s^2+1}$.`], r`$y=\sen t$`),
    ],
  ],
  moreTopics: [],
};
