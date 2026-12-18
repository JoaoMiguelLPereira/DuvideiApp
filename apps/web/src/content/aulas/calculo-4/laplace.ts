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
      title: "Teoremas de deslocamento",
      blocks: [
        {
          type: "formula",
          title: "Deslocamento em s",
          text: r`$$\mathcal L\{e^{at}f(t)\}=F(s-a)$$ Multiplicar por $e^{at}$ desloca a transformada.`,
        },
        {
          type: "formula",
          title: "Degrau unitário e deslocamento em t",
          text: r`$$u(t-a)=\begin{cases}0,&t<a\\1,&t\ge a\end{cases},\qquad\mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s)$$`,
        },
        {
          type: "warning",
          text: r`Para usar o segundo teorema, a função tem que estar escrita em $t-a$. Exemplo: $u(t-2)\,t=u(t-2)\left[(t-2)+2\right]$.`,
        },
      ],
    },
    {
      id: "derivadas",
      title: "Derivadas, integrais e produtos por t",
      blocks: [
        {
          type: "formula",
          title: "Transformada de derivadas",
          text: r`$$\mathcal L\{f'\}=sF-f(0),\qquad\mathcal L\{f''\}=s^2F-sf(0)-f'(0)$$`,
        },
        {
          type: "formula",
          title: "Integral e produto por t",
          text: r`$$\mathcal L\left\{\int_0^tf(\tau)d\tau\right\}=\frac{F(s)}{s},\qquad\mathcal L\{t\,f(t)\}=-F'(s),\qquad\mathcal L\left\{\frac{f(t)}{t}\right\}=\int_s^\infty F(\sigma)d\sigma$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\mathcal L\{t\sen t\}$.`,
          steps: [
            r`$F(s)=\dfrac{1}{s^2+1}$, então $-F'(s)=\dfrac{2s}{(s^2+1)^2}$.`,
          ],
          answer: r`$\dfrac{2s}{(s^2+1)^2}$`,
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
      id: "inversa",
      title: "Como inverter",
      blocks: [
        {
          type: "text",
          text: r`$\mathcal L^{-1}\{F\}$ é a função $f$ cuja transformada é $F$. Na prática, a ideia é **reescrever** $F$ como soma de termos da tabela.`,
        },
        {
          type: "list",
          items: [
            r`**Frações parciais:** $\dfrac{1}{(s-a)(s-b)}=\dfrac{A}{s-a}+\dfrac{B}{s-b}$; fator repetido $(s-a)^2$ pede $\frac{A}{s-a}+\frac{B}{(s-a)^2}$; fator irredutível $s^2+bs+c$ pede $\frac{As+B}{s^2+bs+c}$.`,
            r`**Completar quadrado:** $s^2+2s+5=(s+1)^2+4$, e aí $\mathcal L^{-1}\left\{\frac{s+1}{(s+1)^2+4}\right\}=e^{-t}\cos2t$.`,
            r`**Exponencial em s:** $e^{-as}F(s)$ volta como $u(t-a)f(t-a)$.`,
          ],
        },
        {
          type: "example",
          statement: r`Calcule $\mathcal L^{-1}\left\{\dfrac{s+3}{s^2+2s+5}\right\}$.`,
          steps: [
            r`$\dfrac{s+3}{(s+1)^2+4}=\dfrac{s+1}{(s+1)^2+4}+\dfrac{2}{(s+1)^2+4}$.`,
            r`O primeiro volta como $e^{-t}\cos2t$; o segundo como $e^{-t}\sen2t$.`,
          ],
          answer: r`$e^{-t}(\cos2t+\sen2t)$`,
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
      title: "Convolução",
      blocks: [
        {
          type: "formula",
          title: "Convolução e o seu teorema",
          text: r`$$(f*g)(t)=\int_0^tf(\tau)\,g(t-\tau)\,d\tau,\qquad\mathcal L\{f*g\}=F(s)\,G(s)$$`,
        },
        {
          type: "text",
          text: r`É a regra que faltava para produtos: o produto das **transformadas** vem da convolução das funções. Ajuda a inverter $F\cdot G$ e a resolver **equações integrais** de Volterra, como $y(t)=g(t)+\int_0^tk(t-\tau)y(\tau)d\tau$.`,
        },
      ],
    },
    {
      id: "delta-periodicas",
      title: "Delta, periódicas e valores limite",
      blocks: [
        {
          type: "formula",
          title: "Delta de Dirac e funções periódicas",
          text: r`$$\mathcal L\{\delta(t-a)\}=e^{-as},\qquad f(t+T)=f(t)\Rightarrow F(s)=\frac{1}{1-e^{-Ts}}\int_0^Te^{-st}f(t)\,dt$$`,
        },
        {
          type: "formula",
          title: "Valor inicial e valor final",
          text: r`$$f(0^+)=\lim_{s\to\infty}sF(s),\qquad\lim_{t\to\infty}f(t)=\lim_{s\to0}sF(s)$$ O do valor final só vale se $f(t)$ tem limite (os polos de $sF$ ficam no semiplano $\operatorname{Re}s<0$).`,
        },
        {
          type: "example",
          statement: r`Resolva $y(t)=1+\int_0^ty(\tau)\,d\tau$.`,
          steps: [
            r`Transformando: $Y=\dfrac1s+\dfrac{Y}{s}$.`,
            r`$Y\left(1-\frac1s\right)=\frac1s$, então $Y=\dfrac{1}{s-1}$.`,
          ],
          answer: r`$y=e^t$`,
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
      title: "O roteiro",
      blocks: [
        {
          type: "list",
          items: [
            r`**1.** Aplique $\mathcal L$ nos dois lados, usando $\mathcal L\{y'\}=sY-y(0)$ e $\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.`,
            r`**2.** As condições iniciais já entram aqui: sobra uma equação **algébrica** em $Y$.`,
            r`**3.** Isole $Y(s)$.`,
            r`**4.** Volte com $\mathcal L^{-1}$ (frações parciais, completar quadrado, deslocamentos).`,
          ],
        },
        {
          type: "example",
          statement: r`Resolva $y''-3y'+2y=0$, $y(0)=0$, $y'(0)=1$.`,
          steps: [
            r`$s^2Y-1-3sY+2Y=0$, então $Y=\dfrac{1}{s^2-3s+2}=\dfrac{1}{(s-1)(s-2)}$.`,
            r`$Y=\dfrac{1}{s-2}-\dfrac{1}{s-1}$.`,
          ],
          answer: r`$y=e^{2t}-e^t$`,
        },
        {
          type: "warning",
          text: r`A vantagem sobre o método clássico aparece com entradas por partes ou impulsos: o degrau vira $\frac{e^{-as}}{s}$ e a delta vira $e^{-as}$, sem precisar resolver em cada intervalo.`,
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
