import type { Lesson } from "../types";

const r = String.raw;

export const series: Lesson = {
  slug: "sequencias-e-series",
  title: "Sequências e séries",
  summary: "Somas infinitas: quando dão um número, e como escrever funções como polinômios.",
  goals: [
    "Calcular limites de sequências",
    "Somar séries geométricas e telescópicas",
    "Escolher o teste de convergência certo",
    "Achar raio de convergência e séries de Taylor",
  ],
  sections: [
    {
      id: "ideia-geral",
      title: "Por que somar infinitos termos?",
      blocks: [
        {
          type: "text",
          text: r`Como somar infinitos números pode dar um resultado finito? E como uma calculadora descobre o valor de $\sen(0{,}3)$ ou $e^2$ usando apenas somas e multiplicações? A resposta está em dois objetos ligados entre si: **sequências** (listas infinitas de números) e **séries** (somas infinitas).`,
        },
        {
          type: "intuition",
          title: "Dividindo um bolo ao infinito",
          text: r`Imagine que você tem um bolo inteiro. Primeiro você pega metade ($\frac12$), depois metade do que sobrou ($\frac14$), depois metade de novo ($\frac18$), e continua assim para sempre. Mesmo dando infinitas garfadas, você nunca come mais do que $1$ bolo inteiro: a soma $\frac12+\frac14+\frac18+\dots$ converge exatamente para $1$.`,
        },
        {
          type: "compare",
          title: "Sequência vs. Série: não confunda os dois",
          left: {
            label: "Sequência (lista)",
            tone: "neutral",
            items: [
              r`É uma lista ordenada de números: $a_1, a_2, a_3, \dots$`,
              r`Pergunta central: *para onde o termo $a_n$ está indo quando $n\to\infty$?*`,
              r`Ex.: $1, \frac12, \frac13, \frac14, \dots$ converge para $0$.`,
            ],
          },
          right: {
            label: "Série (soma)",
            tone: "neutral",
            items: [
              r`É a soma acumulada de todos os termos: $a_1+a_2+a_3+\dots = \sum a_n$.`,
              r`Pergunta central: *o total acumulado estabiliza em um número finito?*`,
              r`Ex.: $1+\frac12+\frac13+\frac14+\dots$ cresce sem limite e **diverge**.`,
            ],
          },
        },
      ],
    },
    {
      id: "sequencias",
      title: "Sequências",
      blocks: [
        {
          type: "text",
          text: r`Uma sequência $\{a_n\}$ associa a cada inteiro positivo $n=1,2,3,\dots$ um número $a_n$. Dizemos que ela **converge para $L$** ($\displaystyle\lim_{n\to\infty} a_n = L$) quando, para $n$ grande o suficiente, $a_n$ fica tão perto de $L$ quanto você quiser. Se esse limite não existe ou vai para $\pm\infty$, a sequência **diverge**.`,
        },
        {
          type: "recipe",
          title: "Como calcular limites de sequências na prática",
          steps: [
            r`**Troque $n$ por $x$ real:** se $f(x)\to L$ quando $x\to\infty$, então $a_n=f(n)\to L$. Todas as técnicas do Cálculo 1 (evidenciar a maior potência, L'Hôpital, Teorema do Confronto) continuam valendo.`,
            r`**Polinômio sobre polinômio:** divida numerador e denominador pela maior potência de $n$ do denominador para enxergar quem domina no infinito.`,
            r`**Use a escala de crescimento:** para $a>1$ e $p>0$, vale $\ln n \ll n^p \ll a^n \ll n! \ll n^n$. Quem cresce mais rápido no denominador puxa a fração para $0$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Limite de razão polinomial",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{n\to\infty}\frac{3n^2+1}{n^2+5n}$ e diga se a sequência converge.`,
          understand: r`Quando $n\to\infty$, numerador e denominador vão para $+\infty$ (indeterminação $\frac{\infty}{\infty}$). O jeito mais direto é dividir todos os termos pela maior potência de $n$ que aparece, que é $n^2$.`,
          steps: [
            r`**Divida cada termo por $n^2$:** $$\frac{3n^2+1}{n^2+5n}=\frac{\frac{3n^2}{n^2}+\frac{1}{n^2}}{\frac{n^2}{n^2}+\frac{5n}{n^2}}=\frac{3+\frac{1}{n^2}}{1+\frac{5}{n}}.$$`,
            r`**Passe o limite termo a termo:** como $\frac{1}{n}\to 0$ e $\frac{1}{n^2}\to 0$ quando $n\to\infty$, temos $$\lim_{n\to\infty}\frac{3+\frac{1}{n^2}}{1+\frac{5}{n}}=\frac{3+0}{1+0}=3.$$`,
          ],
          answer: r`$3$ (a sequência converge para $3$)`,
          takeaway: r`Em quocientes de polinômios com o mesmo grau em $n$, o limite é sempre a razão entre os coeficientes dos termos de maior grau.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Exponencial contra polinômio",
          open: true,
          statement: r`Verifique se a sequência $a_n=\dfrac{n^2}{2^n}$ converge.`,
          understand: r`Tanto $n^2$ quanto $2^n$ vão para $+\infty$, mas exponenciais crescem muito mais rápido que potências de $n$. Para confirmar rigorosamente, passamos para a função contínua $f(x)=\dfrac{x^2}{2^x}$ e aplicamos a regra de L'Hôpital.`,
          steps: [
            r`**Passe para a variável contínua $x$ e aplique L'Hôpital:** como temos $\frac{\infty}{\infty}$, derivamos cima e baixo em $x$: $$\lim_{x\to\infty}\frac{x^2}{2^x}=\lim_{x\to\infty}\frac{2x}{2^x\ln 2}.$$`,
            r`**Aplique L'Hôpital mais uma vez** (a indeterminação $\frac{\infty}{\infty}$ continua): $$\lim_{x\to\infty}\frac{2}{2^x(\ln 2)^2}=0,$$ pois o numerador é constante e o denominador cresce para $+\infty$.`,
            r`**Volte para a sequência:** como $f(x)\to 0$, temos $a_n=f(n)\to 0$.`,
          ],
          answer: r`Converge para $0$`,
          pitfalls: [
            r`Tentar derivar diretamente uma variável inteira $n$: a regra de L'Hôpital só vale passando primeiro para a função contínua $f(x)$.`,
          ],
        },
      ],
    },
    {
      id: "series",
      title: "Séries: somar infinitos termos",
      blocks: [
        {
          type: "text",
          text: r`Dada uma sequência $a_1, a_2, a_3, \dots$, a **série** $\displaystyle\sum_{n=1}^\infty a_n$ é a soma infinita $a_1+a_2+a_3+\dots$. Como não dá para somar infinitos números de uma vez, analisamos as **somas parciais** $S_N = a_1+a_2+\dots+a_N$: a série **converge para $S$** se $\displaystyle\lim_{N\to\infty} S_N = S$, e **diverge** caso contrário.`,
        },
        {
          type: "formula",
          title: "Série geométrica",
          text: r`$$\sum_{n=0}^\infty a\,r^n=\frac{a}{1-r}\quad\text{se }|r|<1$$ Se $|r|\ge1$ (com $a\ne 0$), a série **diverge**. Aqui $a$ é o primeiro termo (em $n=0$) e $r$ é a razão pela qual cada termo é multiplicado para gerar o próximo.`,
        },
        {
          type: "intuition",
          title: "Por que a fórmula da geométrica funciona?",
          text: r`Se você escreve $S_N = a + ar + ar^2 + \dots + ar^{N-1}$, multiplica tudo por $r$ e faz $S_N - rS_N$, todos os termos intermediários se cancelam e sobra $(1-r)S_N = a(1-r^N)$, logo $S_N = a\dfrac{1-r^N}{1-r}$. Quando $|r|<1$, $r^N\to 0$ no infinito e resta exatamente $\dfrac{a}{1-r}$.`,
        },
        {
          type: "formula",
          title: "Teste do termo geral (ou teste da divergência)",
          text: r`Se $\displaystyle\sum_{n=1}^\infty a_n$ converge, então obrigatoriamente $\displaystyle\lim_{n\to\infty} a_n = 0$. Portanto, **se $\lim_{n\to\infty} a_n \ne 0$ (ou não existe), a série diverge**.`,
        },
        {
          type: "warning",
          text: r`**Armadilha número 1 da prova:** a volta do teste é **FALSA**! Saber que $a_n\to 0$ **não** prova que a série converge. Na **série harmônica** $\displaystyle\sum_{n=1}^\infty\frac{1}{n}$, o termo geral $\frac{1}{n}\to 0$, mas a soma acumulada cresce devagar até $+\infty$ e a série **diverge**.`,
        },
        {
          type: "text",
          text: r`Outra família em que conseguimos achar a soma exata é a **série telescópica**: reescrevemos $a_n$ como uma diferença (geralmente por frações parciais) para que os termos do meio se cancelem na soma parcial $S_N$, deixando apenas as pontas.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Calculando uma série telescópica",
          open: true,
          statement: r`Decida se a série $\displaystyle\sum_{n=1}^\infty \frac{1}{n(n+1)}$ converge e, se convergir, calcule sua soma.`,
          understand: r`Não é uma série geométrica, e $\frac{1}{n(n+1)}\to 0$ não decide convergência. Como o denominador é produto de fatores simples, vamos abrir em frações parciais para enxergar o cancelamento na soma parcial $S_N$.`,
          steps: [
            r`**Abra em frações parciais:** queremos $\dfrac{1}{n(n+1)}=\dfrac{A}{n}+\dfrac{B}{n+1}$. Multiplicando tudo por $n(n+1)$, obtemos $1=A(n+1)+Bn$. Fazendo $n=0$ vem $A=1$, e fazendo $n=-1$ vem $B=-1$. Logo: $$\frac{1}{n(n+1)}=\frac{1}{n}-\frac{1}{n+1}.$$`,
            r`**Escreva a soma parcial $S_N$:** $$S_N = \left(1-\frac{1}{2}\right)+\left(\frac{1}{2}-\frac{1}{3}\right)+\left(\frac{1}{3}-\frac{1}{4}\right)+\dots+\left(\frac{1}{N}-\frac{1}{N+1}\right).$$`,
            r`**Cancele os termos intermediários:** cada segundo termo cancela com o primeiro termo do parêntese seguinte ($-\frac{1}{2}+\frac{1}{2}=0$, $-\frac{1}{3}+\frac{1}{3}=0$, ..., $-\frac{1}{N}+\frac{1}{N}=0$), sobrando só o primeiro e o último: $$S_N = 1 - \frac{1}{N+1}.$$`,
            r`**Tome o limite com $N\to\infty$:** como $\frac{1}{N+1}\to 0$, temos $\displaystyle\lim_{N\to\infty} S_N = 1 - 0 = 1$.`,
          ],
          answer: r`A série converge e sua soma é $1$`,
          pitfalls: [
            r`Concluir que a série converge apenas porque $\frac{1}{n(n+1)}\to 0$ (limite zero é condição necessária, nunca suficiente).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Sabemos que $\displaystyle\lim_{n\to\infty}\frac{n}{2n+1}=\frac{1}{2}$ e $\displaystyle\lim_{n\to\infty}\frac{1}{\sqrt{n}}=0$. O que o teste do termo geral garante sobre $\sum \frac{n}{2n+1}$ e $\sum \frac{1}{\sqrt{n}}$?`,
          options: [
            {
              label: r`Ambas convergem, porque seus limites existem`,
              feedback: r`Não! Para convergir, o termo geral precisa ir a zero — como a primeira tem limite $\frac{1}{2}\ne 0$, ela já diverge.`,
            },
            {
              label: r`A primeira diverge; sobre a segunda o teste não conclui nada`,
              correct: true,
              feedback: r`Exato! Como $\frac{1}{2}\ne 0$, $\sum\frac{n}{2n+1}$ diverge na hora. Já $\frac{1}{\sqrt{n}}\to 0$ não garante convergência (na verdade $\sum\frac{1}{\sqrt{n}}$ também diverge, como veremos nas séries-$p$).`,
            },
            {
              label: r`A primeira diverge e a segunda converge`,
              feedback: r`Cuidado com a armadilha: $\lim a_n = 0$ nunca prova que uma série converge, apenas mantém a possibilidade em aberto.`,
            },
          ],
        },
      ],
    },
    {
      id: "testes",
      title: "Testes de convergência",
      blocks: [
        {
          type: "text",
          text: r`Na maior parte das séries não existe fórmula fechada para a soma $S$. O objetivo dos **testes de convergência** é descobrir se a soma converge ou diverge olhando a estrutura de $a_n$.`,
        },
        {
          type: "formula",
          title: "Séries-p (sua régua de comparação)",
          text: r`$$\sum_{n=1}^\infty \frac{1}{n^p}\quad\begin{cases}\text{converge}&\text{se }p>1\\ \text{diverge}&\text{se }p\le 1\end{cases}$$ Quanto maior $p$, mais rápido $\frac{1}{n^p}$ vai a zero. A fronteira exata fica em $p=1$ (a série harmônica, que diverge).`,
        },
        {
          type: "recipe",
          title: "Como escolher o teste certo em segundos",
          steps: [
            r`**Teste do termo geral:** olhe primeiro se $a_n\to 0$. Se não for $0$, **diverge** imediatamente.`,
            r`**Tem fatorial ($n!$) ou potências ($c^n$, $n^n$)?** Use o **Teste da Razão**: calcule $L=\displaystyle\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|$. Se $L<1$, converge; se $L>1$, diverge; se $L=1$, o teste não decide.`,
            r`**É fração de polinômios ou raízes de $n$?** Use **Comparação** (direta ou no limite) com a série-$p$ formada pelos termos de maior grau.`,
            r`**Tem $(-1)^n$ ou $(-1)^{n+1}$ alternando o sinal?** Use o **Teste da Série Alternada (Leibniz)**: para $\sum(-1)^n b_n$ com $b_n>0$, se $b_n$ decresce ($b_{n+1}\le b_n$) e $b_n\to 0$, a série **converge**.`,
          ],
        },
        {
          type: "compare",
          title: "Convergência Absoluta vs. Condicional",
          left: {
            label: "Absolutamente convergente",
            tone: "good",
            items: [
              r`$\sum |a_n|$ converge (continua convergindo mesmo trocando todos os sinais por $+$).`,
              r`**Regra de ouro:** se $\sum |a_n|$ converge, então $\sum a_n$ também converge.`,
              r`Ex.: $\sum\frac{(-1)^n}{n^2}$, pois $\sum\frac{1}{n^2}$ converge ($p=2>1$).`,
            ],
          },
          right: {
            label: "Condicionalmente convergente",
            tone: "neutral",
            items: [
              r`$\sum a_n$ converge, **mas** $\sum |a_n|$ diverge (só converge por causa dos cancelamentos entre $+$ e $-$).`,
              r`Ex.: $\sum\frac{(-1)^{n+1}}{n}$ converge por Leibniz, mas sem os sinais vira a harmônica $\sum\frac{1}{n}$, que diverge.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Não use o Teste da Razão em séries puramente algébricas como $\sum \frac{1}{n^2+1}$: você sempre vai encontrar $L=1$ (inconclusivo). Reserve a Razão para fatoriais e exponenciais, e use Comparação para frações com polinômios.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Comparação pelos termos dominantes",
          open: true,
          statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{n+3}{n^3+2n+1}$ converge ou diverge.`,
          understand: r`Temos apenas polinômios em $n$. Para $n$ grande, $n+3$ se comporta como $n$ e $n^3+2n+1$ se comporta como $n^3$, então o termo geral lembra $\dfrac{n}{n^3}=\dfrac{1}{n^2}$. Vamos confirmar pelo Teste da Comparação no Limite.`,
          steps: [
            r`**Escolha a série de comparação $b_n$** pegando apenas os maiores graus: $b_n = \dfrac{n}{n^3} = \dfrac{1}{n^2}$.`,
            r`**Calcule o limite da razão $\dfrac{a_n}{b_n}$** (ambos os termos são positivos): $$\lim_{n\to\infty}\frac{a_n}{b_n}=\lim_{n\to\infty}\frac{\frac{n+3}{n^3+2n+1}}{\frac{1}{n^2}}=\lim_{n\to\infty}\frac{n^3+3n^2}{n^3+2n+1}.$$`,
            r`**Divida numerador e denominador por $n^3$:** $$\lim_{n\to\infty}\frac{1+\frac{3}{n}}{1+\frac{2}{n^2}+\frac{1}{n^3}}=1.$$`,
            r`**Conclua:** como o limite é finito e positivo ($1>0$), as duas séries têm o mesmo comportamento. Como $\sum\frac{1}{n^2}$ converge ($p=2>1$), a série original também converge.`,
          ],
          answer: r`Converge`,
          takeaway: r`A Comparação no Limite dispensa ficar provando desigualdades do tipo $a_n \le b_n$: basta dividir $a_n$ pela série-$p$ dominante e verificar que o limite é positivo e finito.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Teste da Razão com exponencial e fatorial",
          open: true,
          statement: r`Analise a convergência de $\displaystyle\sum_{n=1}^\infty\frac{3^n}{n!}$.`,
          understand: r`A mistura de potência $3^n$ com fatorial $n!$ pede o Teste da Razão, porque quase tudo se cancela quando dividimos $a_{n+1}$ por $a_n$.`,
          steps: [
            r`**Monte a razão $\left|\dfrac{a_{n+1}}{a_n}\right|$** (os termos são positivos, então podemos omitir o módulo): $$\frac{a_{n+1}}{a_n}=\frac{3^{n+1}}{(n+1)!}\cdot\frac{n!}{3^n}.$$`,
            r`**Abra $3^{n+1}=3\cdot 3^n$ e $(n+1)!=(n+1)\cdot n!$ para cancelar:** $$\frac{3\cdot 3^n}{(n+1)\cdot n!}\cdot\frac{n!}{3^n}=\frac{3}{n+1}.$$`,
            r`**Calcule o limite:** $$L = \lim_{n\to\infty}\frac{3}{n+1}=0.$$`,
            r`**Compare $L$ com $1$:** como $L=0<1$, a série converge.`,
          ],
          answer: r`Converge`,
          takeaway: r`No Teste da Razão, sempre troque a divisão por multiplicação pelo inverso ($a_{n+1}\cdot\frac{1}{a_n}$) e abra $(n+1)!=(n+1)n!$ antes de simplificar.`,
        },
      ],
    },
    {
      id: "taylor",
      title: "Séries de potências e de Taylor",
      blocks: [
        {
          type: "text",
          text: r`Uma **série de potências** centrada em $a$ tem a forma $\displaystyle\sum_{n=0}^\infty c_n(x-a)^n$. Para cada $x$ fixo, ela vira uma série numérica: o conjunto dos valores de $x$ em que ela converge forma o domínio de uma nova função $f(x)$.`,
        },
        {
          type: "formula",
          title: "Raio e intervalo de convergência",
          text: r`Para toda série $\sum c_n(x-a)^n$, existe um **raio de convergência $R$** ($R=0$, $0<R<\infty$ ou $R=\infty$) tal que a série converge absolutamente para $|x-a|<R$ e diverge para $|x-a|>R$. Nos extremos $x=a-R$ e $x=a+R$, tudo pode acontecer.`,
        },
        {
          type: "recipe",
          title: "Como achar o intervalo de convergência",
          steps: [
            r`**Use o Teste da Razão com $|x-a|$:** calcule $\displaystyle\lim_{n\to\infty}\left|\frac{c_{n+1}(x-a)^{n+1}}{c_n(x-a)^n}\right|$ e imponha que o resultado seja $<1$. Você chega a $|x-a|<R$.`,
            r`**Teste as duas pontas separadamente:** substitua $x=a-R$ e $x=a+R$ na série original. Cada ponta vira uma série numérica comum para você decidir com Série-$p$, Leibniz ou Comparação.`,
          ],
        },
        {
          type: "intuition",
          title: "A ideia por trás da Série de Taylor",
          text: r`A reta tangente aproxima $f(x)$ perto de $a$ copiando o valor $f(a)$ e a 1ª derivada $f'(a)$. Se você copiar também $f''(a)$, $f'''(a)$ e todas as derivadas seguintes, o polinômio vai "colando" cada vez mais longe no gráfico de $f$. No limite de infinitos termos, ele reproduz a própria função.`,
        },
        {
          type: "formula",
          title: "Série de Taylor e séries fundamentais em torno de 0",
          text: r`A série de Taylor de $f$ centrada em $a$ é $\displaystyle\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n$ (para $a=0$, chama-se **série de Maclaurin**). Em vez de derivar várias vezes na prova, guarde estas cinco séries básicas: $$e^x=\sum_{n=0}^\infty\frac{x^n}{n!}\ (\forall x)\qquad \sen x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}\ (\forall x)\qquad \cos x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}\ (\forall x)$$ $$\frac1{1-x}=\sum_{n=0}^\infty x^n\ (|x|<1)\qquad \ln(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n+1}x^n}{n}\ (-1<x\le1)$$`
        },
        {
          type: "plot",
          plot: {
            alt: "Seno de x e seus polinômios de Taylor de grau 1 e 3, que coincidem com o seno perto de zero.",
            caption: "Perto de 0, os polinômios de Taylor colam no seno; quanto maior o grau, mais longe a aproximação vale.",
            x: [-4, 4],
            y: [-2.5, 2.5],
            curves: [
              { f: Math.sin, label: "y = sen x", color: 1 },
              { f: (x) => x, label: "grau 1: x", color: 2, dashed: true },
              { f: (x) => x - x ** 3 / 6, label: "grau 3: x − x³/6", color: 3 },
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 6 — Raio e intervalo de convergência com pontas",
          open: true,
          statement: r`Encontre o raio e o intervalo de convergência de $\displaystyle\sum_{n=1}^\infty \frac{(x-2)^n}{n}$.`,
          understand: r`A série está centrada em $a=2$. Primeiro aplicamos o Teste da Razão para descobrir o raio $R$, e depois testamos os dois extremos do intervalo na mão.`,
          steps: [
            r`**Aplique o Teste da Razão:** $$L=\lim_{n\to\infty}\left|\frac{(x-2)^{n+1}}{n+1}\cdot\frac{n}{(x-2)^n}\right|=\lim_{n\to\infty}\frac{n}{n+1}|x-2|=1\cdot|x-2|=|x-2|.$$`,
            r`**Imponha $L<1$:** precisamos de $|x-2|<1$, isto é, $-1<x-2<1$, o que dá $1<x<3$. Portanto, o raio de convergência é $R=1$.`,
            r`**Teste a ponta esquerda ($x=1$):** trocando $x=1$ na série, obtemos $\displaystyle\sum_{n=1}^\infty\frac{(-1)^n}{n}$. Como $\frac{1}{n}$ decresce para $0$, ela **converge** pelo Teste da Série Alternada. Logo, $x=1$ entra.`,
            r`**Teste a ponta direita ($x=3$):** trocando $x=3$, obtemos $\displaystyle\sum_{n=1}^\infty\frac{1^n}{n}=\sum_{n=1}^\infty\frac{1}{n}$, que é a série harmônica e **diverge**. Logo, $x=3$ fica fora.`,
          ],
          answer: r`$R=1$; intervalo de convergência $[1,3)$`,
          pitfalls: [
            r`Esquecer de testar as pontas $x=1$ e $x=3$! Nos extremos, o Teste da Razão dá $L=1$ e não decide nada.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 7 — Achando séries novas por substituição",
          open: true,
          statement: r`Ache a série de $x\,e^{x^2}$ em torno de $0$ e diga para quais valores de $x$ ela converge.`,
          understand: r`Derivar $x\,e^{x^2}$ várias vezes daria muito trabalho. Como já sabemos a série de $e^u$, basta trocar $u$ por $x^2$ e multiplicar tudo por $x$.`,
          steps: [
            r`**Parta da série da exponencial:** para todo $u\in\mathbb R$, $$e^u=\sum_{n=0}^\infty\frac{u^n}{n!}.$$`,
            r`**Troque $u$ por $x^2$:** como a série anterior vale para todo número real, essa substituição também vale para todo $x\in\mathbb R$: $$e^{x^2}=\sum_{n=0}^\infty\frac{(x^2)^n}{n!}=\sum_{n=0}^\infty\frac{x^{2n}}{n!}.$$`,
            r`**Multiplique por $x$:** podemos jogar $x$ para dentro do somatório somando $1$ ao expoente: $$x\,e^{x^2}=x\sum_{n=0}^\infty\frac{x^{2n}}{n!}=\sum_{n=0}^\infty\frac{x^{2n+1}}{n!}.$$`,
          ],
          answer: r`$\displaystyle\sum_{n=0}^\infty\frac{x^{2n+1}}{n!}$, válida para todo $x\in\mathbb R$`,
          takeaway: r`Para montar séries de Maclaurin de funções compostas com $e^x$, $\sen x$, $\cos x$ ou $\frac{1}{1-x}$, evite derivar: substitua, multiplique, derive ou integre a série padrão termo a termo.`,
        },
        {
          type: "checkpoint",
          question: r`Usando a série geométrica $\dfrac{1}{1-u}=\displaystyle\sum_{n=0}^\infty u^n$ (válida para $|u|<1$), qual é a série de Maclaurin de $\dfrac{1}{1+x^2}$ e seu raio de convergência?`,
          options: [
            {
              label: r`$\displaystyle\sum_{n=0}^\infty x^{2n}$, com $R=1$`,
              feedback: r`Quase! Para sair de $1-u$ e chegar em $1+x^2$, é preciso fazer $u=-x^2$ (e não $u=x^2$), o que faz aparecer o fator alternado $(-1)^n$.`,
            },
            {
              label: r`$\displaystyle\sum_{n=0}^\infty (-1)^n x^{2n}$, com $R=1$`,
              correct: true,
              feedback: r`Perfeito! Trocando $u=-x^2$ em $\frac{1}{1-u}$, obtemos $\sum (-x^2)^n=\sum(-1)^n x^{2n}$, válida quando $|-x^2|<1\iff |x|<1$, ou seja, $R=1$.`,
            },
            {
              label: r`$\displaystyle\sum_{n=0}^\infty (-1)^n x^{2n}$, com $R=\infty$`,
              feedback: r`A fórmula da série está certa, mas a série geométrica só converge quando $|u|<1$. Como $u=-x^2$, exigimos $|-x^2|<1$, logo $|x|<1$ e $R=1$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\lim_{n\to\infty}\frac{2n-1}{5n+4}$.`,
        hint: r`Divida por $n$.`,
        steps: [r`$\dfrac{2-\frac1n}{5+\frac4n}\to\dfrac25$.`],
        answer: r`$\dfrac25$`,
      },
      {
        statement: r`Calcule $\displaystyle\sum_{n=0}^\infty\left(\frac13\right)^n$.`,
        hint: r`Geométrica com $r=\frac13$.`,
        steps: [r`$\dfrac1{1-\frac13}$.`],
        answer: r`$\dfrac32$`,
      },
      {
        statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{n}{n+1}$ converge.`,
        hint: r`Para onde vai o termo geral?`,
        steps: [r`$\dfrac{n}{n+1}\to1\ne0$. Pelo teste da divergência, diverge.`],
        answer: r`Diverge`,
      },
      {
        statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac1{n^2}$ e $\displaystyle\sum_{n=1}^\infty\frac{1}{\sqrt n}$ convergem.`,
        hint: r`Séries $p$.`,
        steps: [r`A primeira tem $p=2>1$; a segunda, $p=\frac12\le1$.`],
        answer: r`A primeira converge; a segunda diverge`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\sum_{n=1}^\infty\frac{1}{n(n+1)}$.`,
        hint: r`$\frac1{n(n+1)}=\frac1n-\frac1{n+1}$.`,
        steps: [
          r`$S_N=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac1N-\frac1{N+1}\right)=1-\frac1{N+1}$.`,
          r`$S_N\to1$.`,
        ],
        answer: r`$1$`,
      },
      {
        statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{2^n}{n!}$ converge.`,
        hint: r`Teste da razão.`,
        steps: [r`$\dfrac{a_{n+1}}{a_n}=\dfrac{2^{n+1}}{(n+1)!}\cdot\dfrac{n!}{2^n}=\dfrac{2}{n+1}\to0<1$.`],
        answer: r`Converge (a soma é $e^2-1$)`,
      },
      {
        statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}$ converge, e de que forma.`,
        hint: r`Teste da série alternada, e depois sem os sinais.`,
        steps: [
          r`$\frac1n$ decresce e tende a $0$: pela alternada, converge.`,
          r`Sem os sinais, vira $\sum\frac1n$, que diverge.`,
        ],
        answer: r`Converge condicionalmente (a soma é $\ln 2$)`,
      },
    ],
    [
      {
        statement: r`Ache o raio e o intervalo de convergência de $\displaystyle\sum_{n=1}^\infty\frac{x^n}{n}$.`,
        hint: r`Razão para o raio; nas pontas, compare com séries conhecidas.`,
        steps: [
          r`$\left|\dfrac{x^{n+1}}{n+1}\cdot\dfrac{n}{x^n}\right|\to|x|$: converge se $|x|<1$, logo $R=1$.`,
          r`Em $x=1$: $\sum\frac1n$ diverge. Em $x=-1$: $\sum\frac{(-1)^n}{n}$ converge (alternada).`,
        ],
        answer: r`$R=1$; intervalo $[-1,1)$`,
      },
      {
        statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{n}{n^3+1}$ converge.`,
        hint: r`Para $n$ grande, o termo se parece com $\frac1{n^2}$.`,
        steps: [r`$0<\dfrac{n}{n^3+1}<\dfrac{n}{n^3}=\dfrac1{n^2}$, e $\sum\frac1{n^2}$ converge.`],
        answer: r`Converge`,
      },
      {
        statement: r`Ache a série de $\dfrac1{1+x^2}$ em torno de $0$ e onde ela vale.`,
        hint: r`Troque $x$ por $-x^2$ na série de $\frac1{1-x}$.`,
        steps: [
          r`$\dfrac1{1-(-x^2)}=\displaystyle\sum(-x^2)^n$.`,
          r`Vale quando $|-x^2|<1$, ou seja, $|x|<1$.`,
        ],
        answer: r`$\displaystyle\sum_{n=0}^\infty(-1)^nx^{2n}$, para $|x|<1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\sum_{n=1}^\infty\frac{n}{2^n}$.`,
        hint: r`Derive $\sum x^n=\frac1{1-x}$, multiplique por $x$ e use $x=\frac12$.`,
        steps: [
          r`Derivando: $\displaystyle\sum_{n=1}^\infty nx^{n-1}=\frac1{(1-x)^2}$. Multiplicando por $x$: $\displaystyle\sum_{n=1}^\infty nx^n=\frac{x}{(1-x)^2}$.`,
          r`Com $x=\frac12$: $\dfrac{1/2}{1/4}$.`,
        ],
        answer: r`$2$`,
      },
      {
        statement: r`Use a série de Taylor para calcular $\displaystyle\lim_{x\to0}\frac{\sen x-x}{x^3}$.`,
        hint: r`$\sen x=x-\frac{x^3}6+\frac{x^5}{120}-\dots$`,
        steps: [
          r`$\sen x-x=-\dfrac{x^3}6+\dfrac{x^5}{120}-\dots$`,
          r`Dividindo por $x^3$: $-\dfrac16+\dfrac{x^2}{120}-\dots\to-\dfrac16$.`,
        ],
        answer: r`$-\dfrac16$`,
      },
      {
        statement: r`Ache o raio de convergência de $\displaystyle\sum_{n=1}^\infty\frac{n!}{n^n}x^n$.`,
        hint: r`Na razão, aparece $\left(\frac{n}{n+1}\right)^n$, que tende a $\frac1e$.`,
        steps: [
          r`$\dfrac{a_{n+1}}{a_n}=\dfrac{(n+1)!}{(n+1)^{n+1}}\cdot\dfrac{n^n}{n!}=\left(\dfrac{n}{n+1}\right)^n$.`,
          r`$\left(1+\frac1n\right)^{-n}\to\frac1e$. Converge se $\frac{|x|}e<1$.`,
        ],
        answer: r`$R=e$`,
      },
    ],
  ],
  moreTopics: [],
};
