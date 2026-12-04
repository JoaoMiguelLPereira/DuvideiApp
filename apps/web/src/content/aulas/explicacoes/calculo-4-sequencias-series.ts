import type { LessonNotes } from "./types";

/** Cálculo 4 (UFRJ), sequências e critérios de convergência: explicações de todos os níveis. */
const r = String.raw;

export const calculo4SequenciasSeriesNotes: LessonNotes = {
  "calculo-do-limite-de-uma-sequencia": {
    "0.0": {
      check: r`Calcule $\lim\dfrac{n}{n+1}$.`,
      steps: [
        r`**Divida em cima e embaixo por $n$** (a maior potência): $\frac1{1+\frac1n}$.`,
        r`**$\frac1n\to0$:** o limite é $\frac11=1$.`,
      ],
      pitfalls: [r`Achar que "infinito sobre infinito" dá $1$ sempre: aqui dá $1$ porque os coeficientes líderes são iguais.`],
      takeaway: r`**Razão de polinômios em $n$:** divida pela maior potência; com mesmo grau, o limite é a razão dos coeficientes líderes.`,
    },
    "0.1": {
      check: r`Calcule $\lim\dfrac{3n^2+1}{n^2-2}`,
      steps: [
        r`**Divida por $n^2$:** $\frac{3+\frac1{n^2}}{1-\frac2{n^2}}$.`,
        r`**Os termos com $n$ embaixo somem:** limite $3$.`,
      ],
      pitfalls: [r`Dividir só o numerador.`],
      takeaway: r`**Mesmo grau:** razão dos líderes, $\frac31$.`,
    },
    "0.2": {
      check: r`Calcule $\lim\left(\tfrac12\right)^n`,
      steps: [
        r`**Sequência geométrica $r^n$:** vai a $0$ se $|r|<1$, a $1$ se $r=1$, explode se $|r|>1$ e oscila se $r=-1$.`,
        r`**$r=\frac12$:** cada termo é metade do anterior, vai a $0$.`,
      ],
      pitfalls: [r`Confundir com a soma da série geométrica ($2$).`],
      takeaway: r`**$r^n\to0$ quando $|r|<1$.**`,
    },
    "0.3": {
      check: r`A sequência $a_n=(-1)^n$ converge?`,
      steps: [
        r`**Liste os termos:** $-1,1,-1,1,\dots$`,
        r`**Convergir é se aproximar de um único valor.** Os pares ficam em $1$, os ímpares em $-1$: não há um valor só.`,
        r`**Diverge (oscila).**`,
      ],
      pitfalls: [r`Dizer que converge para $0$ "na média".`],
      takeaway: r`**Subsequências com limites diferentes ⟹ diverge.**`,
    },
    "0.4": {
      check: r`Calcule $\lim\dfrac{5}{\sqrt n}`,
      steps: [
        r`**Numerador fixo, denominador $\sqrt n\to\infty$:** a fração vai a $0$.`,
      ],
      pitfalls: [r`Achar que precisa de L'Hôpital: é direto.`],
      takeaway: r`**$\frac{\text{constante}}{\text{algo}\to\infty}\to0$.**`,
    },
    "1.0": {
      check: r`Calcule $\lim\dfrac{2n^3-n}{5n^3+4n^2}`,
      steps: [
        r`**Maior potência $n^3$:** divida tudo: $\frac{2-\frac1{n^2}}{5+\frac4n}$.`,
        r`**Limite:** $\frac25$.`,
      ],
      pitfalls: [r`Olhar só os termos de menor grau.`],
      takeaway: r`**No infinito, só os termos de maior grau importam.**`,
    },
    "1.1": {
      check: r`Calcule $\lim\dfrac{\ln n}{n}`,
      steps: [
        r`**Não dá para derivar em $n$ (inteiro).** Passe para a função $f(x)=\frac{\ln x}x$: se $f(x)\to L$, então $a_n\to L$.`,
        r`**L'Hôpital ($\frac\infty\infty$):** $\frac{1/x}1\to0$.`,
      ],
      pitfalls: [r`Aplicar L'Hôpital direto na sequência (formalmente, só vale para funções).`],
      takeaway: r`**Sequência difícil:** troque $n$ por $x$, use L'Hôpital na função e volte.`,
    },
    "1.2": {
      check: r`Calcule $\lim\dfrac{\sen n}{n}`,
      steps: [
        r`**$\sen n$ não tem limite, mas é limitado:** $-1\le\sen n\le1$.`,
        r`**Divida por $n$:** $-\frac1n\le\frac{\sen n}n\le\frac1n$.`,
        r`**Confronto:** os dois lados vão a $0$, então a do meio também.`,
      ],
      pitfalls: [r`Usar $\frac{\sen x}x\to1$: isso é para $x\to0$, não $\infty$.`],
      takeaway: r`**(limitada) $\times$ (vai a zero) $\to0$.**`,
    },
    "1.3": {
      check: r`Calcule $\lim\left(1+\dfrac1n\right)^n`,
      steps: [
        r`**Forma $1^\infty$:** indeterminada (não é $1$!).`,
        r`**É o limite que define o número $e$:** $\left(1+\frac1n\right)^n\to e\approx2{,}718$.`,
      ],
      pitfalls: [r`Responder $1$ porque "$1+\frac1n\to1$".`],
      takeaway: r`**$\left(1+\frac xn\right)^n\to e^x$.** $1^\infty$ é indeterminação.`,
    },
    "1.4": {
      check: r`Calcule $\lim\left(\sqrt{n^2+n}-n\right)`,
      steps: [
        r`**Forma $\infty-\infty$:** multiplique e divida pelo conjugado $\sqrt{n^2+n}+n$.`,
        r`**Em cima:** $(n^2+n)-n^2=n$. Fica $\frac n{\sqrt{n^2+n}+n}$.`,
        r`**Divida por $n$:** $\frac1{\sqrt{1+\frac1n}+1}\to\frac12$.`,
      ],
      pitfalls: [r`Achar que $\sqrt{n^2+n}\approx n$ e o limite é $0$.`],
      takeaway: r`**$\infty-\infty$ com raiz:** conjugado.`,
    },
    "2.0": {
      check: r`Calcule $\lim\sqrt[n]{n}`,
      steps: [
        r`**Expoente variável → escreva com $e$:** $n^{1/n}=e^{\frac{\ln n}n}$.`,
        r`**O expoente** $\frac{\ln n}n\to0$ (log perde para $n$).`,
        r`**Limite:** $e^0=1$.`,
      ],
      pitfalls: [r`Achar que $\sqrt[n]n\to\infty$ "porque $n$ cresce".`],
      takeaway: r`**$a_n^{b_n}=e^{b_n\ln a_n}$:** calcule o limite do expoente.`,
    },
    "2.1": {
      check: r`Calcule $\lim\left(1+\dfrac3n\right)^n`,
      steps: [
        r`**Limite notável:** $\left(1+\frac xn\right)^n\to e^x$.`,
        r`**$x=3$:** $e^3$.`,
      ],
      pitfalls: [r`Responder $3e$.`],
      takeaway: r`**$\left(1+\frac xn\right)^n\to e^x$.**`,
    },
    "2.2": {
      check: r`Calcule $\lim\dfrac{n^2}{2^n}`,
      steps: [
        r`**Função:** $\frac{x^2}{2^x}$, forma $\frac\infty\infty$.`,
        r`**L'Hôpital duas vezes:** $\frac{2x}{2^x\ln2}$ e depois $\frac2{2^x(\ln2)^2}\to0$.`,
      ],
      pitfalls: [r`Errar a derivada: $(2^x)'=2^x\ln2$.`],
      takeaway: r`**Hierarquia:** $\ln n\ll n^p\ll a^n\ll n!\ll n^n$.`,
    },
    "2.3": {
      check: r`A sequência $a_n=(-1)^n\dfrac{n}{n+1}`,
      steps: [
        r`**O módulo** $\frac n{n+1}\to1$.`,
        r`**Com o sinal:** pares $\to1$, ímpares $\to-1$.`,
        r`**Diverge.** (Só convergiria se o módulo fosse a $0$.)`,
      ],
      pitfalls: [r`Concluir convergência porque "$\frac n{n+1}$ converge".`],
      takeaway: r`**$(-1)^nb_n$ converge só se $b_n\to0$.**`,
    },
    "2.4": {
      check: r`Calcule $\lim\dfrac{3^n+2^n}{4^n}`,
      steps: [
        r`**Separe:** $\left(\frac34\right)^n+\left(\frac12\right)^n$.`,
        r`**Duas geométricas com $|r|<1$:** ambas $\to0$.`,
      ],
      pitfalls: [r`Juntar $3^n+2^n=5^n$ (falso).`],
      takeaway: r`**Soma de exponenciais sobre exponencial:** separe em termos $r^n$.`,
    },
    "3.0": {
      check: r`Calcule $\lim\dfrac{n!}{n^n}`,
      steps: [
        r`**Escreva como produto:** $\frac{n!}{n^n}=\frac1n\cdot\frac2n\cdots\frac nn$.`,
        r`**Cada fator é $\le1$**, e o primeiro é $\frac1n$. Então $0<\frac{n!}{n^n}\le\frac1n$.`,
        r`**Confronto:** limite $0$.`,
      ],
      pitfalls: [r`Tentar L'Hôpital: $n!$ não tem derivada simples.`],
      takeaway: r`**Fatorial sobre potência:** quebre em produto de frações e limite por cima.`,
    },
    "3.1": {
      check: r`$a_1=\sqrt2$ e $a_{n+1}=\sqrt{2+a_n}`,
      steps: [
        r`**Primeiro: garanta que converge.** A sequência é crescente e limitada por $2$ (por indução: se $a_n<2$, então $a_{n+1}<\sqrt4=2$). Monótona e limitada converge.`,
        r`**Passe ao limite na recorrência:** $L=\sqrt{2+L}$, $L^2-L-2=0$, $L=2$ ou $L=-1$.`,
        r`**Termos positivos:** $L=2$.`,
      ],
      pitfalls: [r`Achar o $L$ sem antes justificar que o limite existe.`],
      takeaway: r`**Recorrência:** prove monotonia e limitação, depois resolva $L=f(L)$ e escolha a raiz compatível.`,
    },
    "3.2": {
      check: r`Calcule $\lim n\,\sen\!\left(\dfrac1n\right)`,
      steps: [
        r`**Forma $\infty\cdot0$.** Troque $x=\frac1n\to0$: $n\sen\frac1n=\frac{\sen x}x$.`,
        r`**Limite fundamental:** $\to1$.`,
      ],
      pitfalls: [r`Achar que $\sen\frac1n\to0$ resolve (o $n$ compensa).`],
      takeaway: r`**Troque a variável para cair num limite fundamental.**`,
    },
    "3.3": {
      check: r`Calcule $\lim\sqrt[n]{2^n+5^n}`,
      steps: [
        r`**Evidência do maior:** $2^n+5^n=5^n\left(1+\left(\frac25\right)^n\right)$.`,
        r`**Raiz:** $5\sqrt[n]{1+\left(\frac25\right)^n}$. O de dentro vai a $1$, e a raiz $n$-ésima de algo que vai a $1$ vai a $1$.`,
        r`**Limite:** $5$.`,
      ],
      pitfalls: [r`Responder $7$ (somar as bases).`],
      takeaway: r`**$\sqrt[n]{a^n+b^n}\to\max(a,b)$:** o maior domina.`,
    },
    "3.4": {
      check: r`Calcule $\lim\left(1-\dfrac{1}{n^2}\right)^n`,
      steps: [
        r`**Tome o log:** $n\ln\left(1-\frac1{n^2}\right)$.`,
        r`**$\ln(1+u)\approx u$ para $u$ pequeno:** $\approx n\cdot\left(-\frac1{n^2}\right)=-\frac1n\to0$.`,
        r`**Volte:** $e^0=1$.`,
      ],
      pitfalls: [r`Usar $\left(1+\frac xn\right)^n\to e^x$: aqui o denominador é $n^2$, não $n$.`],
      takeaway: r`**$1^\infty$:** tome log e use $\ln(1+u)\approx u$. O resultado depende da velocidade relativa.`,
    },
  },

  "introducao-as-series": {
    "0.0": {
      check: r`Calcule $\sum_{n=0}^{\infty}\left(\tfrac12\right)^n`,
      steps: [
        r`**Geométrica:** soma $=\frac{a}{1-r}$, com $a$ o primeiro termo, se $|r|<1$.`,
        r`**$a=1$ ($n=0$), $r=\frac12$:** $\frac1{1/2}=2$.`,
      ],
      pitfalls: [r`Usar $a=\frac12$ (o primeiro termo é com $n=0$).`],
      takeaway: r`**Geométrica:** $\frac{\text{primeiro termo}}{1-r}$.`,
    },
    "0.1": {
      check: r`Calcule $\sum_{n=1}^{\infty}\left(\tfrac13\right)^n`,
      steps: [
        r`**Começa em $n=1$:** o primeiro termo é $\frac13$.`,
        r`**Soma:** $\frac{1/3}{1-1/3}=\frac{1/3}{2/3}=\frac12$.`,
      ],
      pitfalls: [r`Usar $\frac1{1-r}=\frac32$ (isso inclui o termo $n=0$).`],
      takeaway: r`**Confira o índice inicial:** ele define o primeiro termo $a$.`,
    },
    "0.2": {
      check: r`A série $\sum\dfrac{n}{n+1}$ converge?`,
      steps: [
        r`**Teste da divergência:** se $a_n\not\to0$, a série diverge.`,
        r`**$\frac n{n+1}\to1\ne0$:** diverge.`,
      ],
      pitfalls: [r`Confundir a sequência (que converge para $1$) com a série (que diverge).`],
      takeaway: r`**Primeiro passo com qualquer série: o termo geral vai a zero?** Se não, diverge.`,
    },
    "0.3": {
      check: r`Calcule a soma parcial $S_3$`,
      steps: [
        r`**$S_3$ é a soma dos três primeiros termos:** $1+\frac12+\frac13$.`,
        r`**MMC $6$:** $\frac{6+3+2}6=\frac{11}6$.`,
      ],
      pitfalls: [r`Confundir $S_3$ com o terceiro termo.`],
      takeaway: r`**Soma parcial $S_N=a_1+\dots+a_N$.** A série converge se $S_N$ converge.`,
    },
    "0.4": {
      check: r`A série $\sum2^n$ converge?`,
      steps: [
        r`**Geométrica de razão $2$:** $|r|\ge1$, diverge.`,
        r`**Também pelo termo geral:** $2^n\to\infty$.`,
      ],
      pitfalls: [r`Aplicar $\frac a{1-r}$ e achar um número negativo.`],
      takeaway: r`**A fórmula geométrica só vale com $|r|<1$.**`,
    },
    "1.0": {
      check: r`Calcule $\sum_{n=1}^{\infty}\dfrac{1}{n(n+1)}`,
      steps: [
        r`**Frações parciais:** $\frac1n-\frac1{n+1}$.`,
        r`**Telescópica:** $S_N=1-\frac1{N+1}$ (o meio cancela).`,
        r`**$N\to\infty$:** $1$.`,
      ],
      pitfalls: [r`Achar que só dá para somar séries geométricas.`],
      takeaway: r`**Telescópica:** escreva $a_n=b_n-b_{n+1}$; então $S_N=b_1-b_{N+1}$.`,
    },
    "1.1": {
      check: r`Calcule $\sum_{n=0}^{\infty}3\left(-\tfrac23\right)^n`,
      steps: [
        r`**$a=3$, $r=-\frac23$**, e $|r|<1$.`,
        r`**Soma:** $\frac3{1-(-2/3)}=\frac3{5/3}=\frac95$.`,
      ],
      pitfalls: [r`Errar o sinal: $1-r=1+\frac23$.`],
      takeaway: r`**Razão negativa:** a série alterna, mas a fórmula é a mesma.`,
    },
    "1.2": {
      check: r`Escreva $0{,}777\ldots$ como fração usando uma série.`,
      steps: [
        r`**Decomponha:** $0{,}777\ldots=\frac7{10}+\frac7{100}+\frac7{1000}+\dots$`,
        r`**Geométrica:** $a=\frac7{10}$, $r=\frac1{10}$. Soma $\frac{7/10}{9/10}=\frac79$.`,
      ],
      pitfalls: [r`Usar $r=\frac7{10}$.`],
      takeaway: r`**Dízima periódica = série geométrica** de razão $10^{-\text{período}}$.`,
    },
    "1.3": {
      check: r`Calcule $\sum_{n=1}^{\infty}\dfrac{2^n+3^n}{6^n}`,
      steps: [
        r`**Separe:** $\frac{2^n}{6^n}+\frac{3^n}{6^n}=\left(\frac13\right)^n+\left(\frac12\right)^n$.`,
        r`**Cada geométrica (começando em $n=1$):** $\frac{1/3}{2/3}=\frac12$ e $\frac{1/2}{1/2}=1$.`,
        r`**Soma:** $\frac32$.`,
      ],
      pitfalls: [r`Esquecer que começa em $n=1$.`],
      takeaway: r`**Soma de séries convergentes = soma das somas.**`,
    },
    "1.4": {
      check: r`A série $\sum\cos\left(\dfrac1n\right)`,
      steps: [
        r`**Termo geral:** $\cos\frac1n\to\cos0=1\ne0$.`,
        r`**Diverge** pelo teste da divergência.`,
      ],
      pitfalls: [r`Confundir com $\sum\sen\frac1n$ (cujo termo vai a zero).`],
      takeaway: r`**Sempre teste $a_n\to0$ primeiro.**`,
    },
    "2.0": {
      check: r`Calcule $\sum_{n=1}^{\infty}\dfrac{1}{n^2+3n+2}`,
      steps: [
        r`**Fatore:** $(n+1)(n+2)$. Frações parciais: $\frac1{n+1}-\frac1{n+2}$.`,
        r`**Telescópica:** $S_N=\frac12-\frac1{N+2}$.`,
        r`**Limite:** $\frac12$.`,
      ],
      pitfalls: [r`Começar a cancelar do $1$ (o primeiro termo é $\frac12$, pois $n=1$).`],
      takeaway: r`**Denominador quadrático fatorável → telescópica.** Escreva os primeiros termos para ver quem sobra.`,
    },
    "2.1": {
      check: r`Calcule $\sum_{n=2}^{\infty}\left(\tfrac12\right)^n`,
      steps: [
        r`**Primeiro termo ($n=2$):** $\frac14$. Razão $\frac12$.`,
        r`**Soma:** $\frac{1/4}{1/2}=\frac12$.`,
      ],
      pitfalls: [r`Usar o primeiro termo como $1$ ou $\frac12$.`],
      takeaway: r`**Geométrica:** $\frac{\text{primeiro termo da soma}}{1-r}$.`,
    },
    "2.2": {
      check: r`Para quais $x$ a série $\sum_{n=0}^\infty x^n$ converge`,
      steps: [
        r`**Geométrica de razão $x$:** converge se $|x|<1$.`,
        r`**Soma:** $\frac1{1-x}$.`,
        r`**Nas pontas:** $x=1$ dá $1+1+\dots$; $x=-1$ oscila. Ambas divergem.`,
      ],
      pitfalls: [r`Incluir $x=\pm1$.`],
      takeaway: r`**$\frac1{1-x}=\sum x^n$ para $|x|<1$:** base de todas as séries de potências.`,
    },
    "2.3": {
      check: r`A série $\sum_{n=1}^{\infty}\ln\dfrac{n}{n+1}`,
      steps: [
        r`**Propriedade do log:** $\ln n-\ln(n+1)$. Telescópica.`,
        r`**$S_N=\ln1-\ln(N+1)=-\ln(N+1)\to-\infty$.**`,
        r`**Diverge**, embora o termo geral vá a $0$.`,
      ],
      pitfalls: [r`Concluir convergência porque $\ln\frac n{n+1}\to0$.`],
      takeaway: r`**$a_n\to0$ não basta:** é preciso que $S_N$ convirja.`,
    },
    "2.4": {
      check: r`Calcule $\sum_{n=1}^{\infty}\dfrac{4}{(2n-1)(2n+1)}`,
      steps: [
        r`**Frações parciais:** $\frac4{(2n-1)(2n+1)}=\frac2{2n-1}-\frac2{2n+1}$.`,
        r`**Telescópica:** $\left(2-\frac23\right)+\left(\frac23-\frac25\right)+\dots$, $S_N=2-\frac2{2N+1}$.`,
        r`**Limite:** $2$.`,
      ],
      pitfalls: [r`Errar os coeficientes das frações parciais (confira juntando).`],
      takeaway: r`**Fatores que diferem de $2$:** telescópica "pulando de dois em dois" nos ímpares.`,
    },
    "3.0": {
      check: r`Uma bola cai de $10$ m e cada quique`,
      steps: [
        r`**Desenhe o caminho:** desce $10$; depois sobe $7{,}5$ e desce $7{,}5$; sobe $5{,}625$ e desce; e assim por diante.`,
        r`**Total:** $10+2(7{,}5+5{,}625+\dots)$. A soma entre parênteses é geométrica com $a=7{,}5$, $r=\frac34$: $\frac{7{,}5}{1/4}=30$.`,
        r`**Distância:** $10+60=70$ m.`,
      ],
      pitfalls: [r`Esquecer o fator $2$ (cada altura é percorrida subindo e descendo).`],
      takeaway: r`**Problemas de quique:** a primeira queda conta uma vez; as demais, duas.`,
    },
    "3.1": {
      check: r`Calcule $\sum_{n=1}^{\infty}\dfrac{n}{2^n}`,
      steps: [
        r`**Truque:** $S=\frac12+\frac24+\frac38+\dots$ e $\frac S2=\frac14+\frac28+\dots$`,
        r`**Subtraia alinhando:** $S-\frac S2=\frac12+\frac14+\frac18+\dots=1$.`,
        r`**Então** $\frac S2=1$, $S=2$.`,
      ],
      pitfalls: [r`Fazer a subtração sem alinhar as potências iguais.`],
      takeaway: r`**$\sum nr^n$:** subtraia $rS$ de $S$ para cair numa geométrica (ou derive a geométrica).`,
    },
    "3.2": {
      check: r`Mostre que a série harmônica $\sum\frac1n$ diverge agrupando`,
      steps: [
        r`**Agrupe em blocos que dobram:** $1+\frac12+\left(\frac13+\frac14\right)+\left(\frac15+\dots+\frac18\right)+\dots$`,
        r`**Cada bloco passa de $\frac12$:** $\frac13+\frac14>\frac14+\frac14=\frac12$; $\frac15+\dots+\frac18>4\cdot\frac18=\frac12$.`,
        r`**Infinitos blocos de pelo menos $\frac12$:** a soma cresce sem limite.`,
      ],
      pitfalls: [r`Achar que "os termos ficam muito pequenos, então converge".`],
      takeaway: r`**A harmônica diverge** (devagar: $S_N\approx\ln N$). É o contraexemplo clássico.`,
    },
    "3.3": {
      check: r`A série $\sum\left(\sqrt{n+1}-\sqrt n\right)`,
      steps: [
        r`**Telescópica:** $S_N=(\sqrt2-1)+(\sqrt3-\sqrt2)+\dots=\sqrt{N+1}-1$.`,
        r`**$\sqrt{N+1}\to\infty$:** diverge.`,
      ],
      pitfalls: [r`Concluir convergência porque $\sqrt{n+1}-\sqrt n\to0$.`],
      takeaway: r`**Telescópica $b_n-b_{n+1}$ converge se, e só se, $b_n$ converge.**`,
    },
    "3.4": {
      check: r`Se $\sum a_n=5$ e $\sum b_n=3$`,
      steps: [
        r`**Séries convergentes são lineares:** $\sum(2a_n-b_n)=2\sum a_n-\sum b_n$.`,
        r`**Conta:** $10-3=7$.`,
      ],
      pitfalls: [r`Usar isso com séries divergentes (não vale).`],
      takeaway: r`**Linearidade vale para séries convergentes.** Produto de séries **não** é a série dos produtos.`,
    },
  },

  "criterios-para-convergencia-de-series-parte-1": {
    "0.0": {
      check: r`$\sum\dfrac{1}{n^2}$ converge?`,
      steps: [
        r`**Série $p$:** $\sum\frac1{n^p}$ converge se, e só se, $p>1$.`,
        r`**$p=2>1$:** converge.`,
      ],
      pitfalls: [r`Confundir com a harmônica ($p=1$).`],
      takeaway: r`**Série $p$: converge para $p>1$.**`,
    },
    "0.1": {
      check: r`$\sum\dfrac{1}{\sqrt n}$ converge?`,
      steps: [
        r`**$\frac1{\sqrt n}=\frac1{n^{1/2}}$:** $p=\frac12\le1$.`,
        r`**Diverge.**`,
      ],
      pitfalls: [r`Achar que raiz "acelera" a convergência: deixa mais lenta.`],
      takeaway: r`**$p\le1$ diverge.**`,
    },
    "0.2": {
      check: r`$\sum\dfrac{1}{n^2+1}$ converge?`,
      steps: [
        r`**Comparação direta:** $n^2+1>n^2$, então $\frac1{n^2+1}<\frac1{n^2}$.`,
        r`**A maior converge** ($p=2$), logo a menor converge.`,
      ],
      pitfalls: [r`Comparar com algo maior que **diverge**: não conclui.`],
      takeaway: r`**Comparação:** menor que convergente → converge; maior que divergente → diverge.`,
    },
    "0.3": {
      check: r`$\sum\dfrac{1}{n^{1{,}001}}`,
      steps: [
        r`**$p=1{,}001>1$:** converge, por pouco.`,
      ],
      pitfalls: [r`Achar que "é quase a harmônica, então diverge".`],
      takeaway: r`**O limite $p>1$ é estrito:** qualquer $p$ acima de $1$ serve.`,
    },
    "0.4": {
      check: r`$\sum\dfrac{1}{n+5}`,
      steps: [
        r`**Comparação no limite com $\frac1n$:** $\frac{1/(n+5)}{1/n}=\frac n{n+5}\to1$, número positivo finito.`,
        r`**Então as duas séries têm o mesmo comportamento:** como $\sum\frac1n$ diverge, esta também.`,
      ],
      pitfalls: [r`Tentar comparação direta ($\frac1{n+5}<\frac1n$ não ajuda).`],
      takeaway: r`**Comparação no limite:** se $\frac{a_n}{b_n}\to L\in(0,\infty)$, as séries convergem ou divergem juntas.`,
    },
    "1.0": {
      check: r`$\sum_{n\ge2}\dfrac{1}{n\ln n}`,
      steps: [
        r`**Teste da integral** ($f$ positiva e decrescente): $\int_2^\infty\frac{dx}{x\ln x}$.`,
        r`**$u=\ln x$:** $\int\frac{du}u=\ln u=\ln(\ln x)$.`,
        r`**$\ln(\ln x)\to\infty$:** diverge. A série também.`,
      ],
      pitfalls: [r`Comparar com $\frac1n$ diretamente: $\frac1{n\ln n}<\frac1n$ não conclui nada.`],
      takeaway: r`**Com $\ln n$ no denominador, o teste da integral com $u=\ln x$ resolve.**`,
    },
    "1.1": {
      check: r`$\sum\dfrac{n+1}{n^3+2}`,
      steps: [
        r`**Termo dominante:** $\frac n{n^3}=\frac1{n^2}$.`,
        r`**Comparação no limite:** $\frac{(n+1)/(n^3+2)}{1/n^2}=\frac{n^3+n^2}{n^3+2}\to1$.`,
        r`**$\sum\frac1{n^2}$ converge:** a nossa também.`,
      ],
      pitfalls: [r`Esquecer de verificar que o limite é finito e positivo.`],
      takeaway: r`**Racional em $n$:** compare com $\frac1{n^{d}}$, $d=$ grau de baixo menos grau de cima.`,
    },
    "1.2": {
      check: r`$\sum\dfrac{\sen^2n}{n^2}`,
      steps: [
        r`**Limite superior:** $0\le\sen^2n\le1$, então $0\le\frac{\sen^2n}{n^2}\le\frac1{n^2}$.`,
        r`**Comparação direta:** converge.`,
      ],
      pitfalls: [r`Tentar comparação no limite (a razão oscila).`],
      takeaway: r`**Seno e cosseno: limite por $1$ e compare.**`,
    },
    "1.3": {
      check: r`$\sum\dfrac{1}{2^n+n}`,
      steps: [
        r`**Denominador maior que $2^n$:** $\frac1{2^n+n}<\frac1{2^n}$.`,
        r`**$\sum\left(\frac12\right)^n$ converge (geométrica):** a nossa também.`,
      ],
      pitfalls: [r`Comparar com $\frac1n$ (não conclui).`],
      takeaway: r`**Compare com geométricas quando houver exponenciais.**`,
    },
    "1.4": {
      check: r`$\sum n\,e^{-n^2}`,
      steps: [
        r`**Teste da integral:** $\int_1^\infty xe^{-x^2}dx$.`,
        r`**Substituição $u=x^2$:** $\left[-\frac12e^{-x^2}\right]_1^\infty=\frac1{2e}$, finito.`,
        r`**Converge.**`,
      ],
      pitfalls: [r`Achar que o valor da integral é a soma da série (só garante a convergência).`],
      takeaway: r`**Teste da integral:** a integral finita prova convergência, mas a soma é outra.`,
    },
    "2.0": {
      check: r`$\sum_{n\ge2}\dfrac{1}{n(\ln n)^2}`,
      steps: [
        r`**Integral com $u=\ln x$:** $\int\frac{du}{u^2}=-\frac1u$.`,
        r`**$\left[-\frac1{\ln x}\right]_2^\infty=\frac1{\ln2}$:** finito. Converge.`,
        r`**Compare com 1.0:** um quadrado no $\ln$ muda tudo.`,
      ],
      pitfalls: [r`Achar que se comporta como $\frac1{n\ln n}$ (que diverge).`],
      takeaway: r`**$\sum\frac1{n(\ln n)^p}$ converge se, e só se, $p>1$.**`,
    },
    "2.1": {
      check: r`$\sum\dfrac{2n^2+1}{\sqrt{n^5+3}}`,
      steps: [
        r`**Domínio:** em cima $2n^2$; embaixo $\sqrt{n^5}=n^{5/2}$. Razão $\approx\frac2{n^{1/2}}$.`,
        r`**Comparação no limite com $\frac1{\sqrt n}$:** razão $\to2$.`,
        r`**$p=\frac12\le1$:** diverge.`,
      ],
      pitfalls: [r`Errar o grau da raiz: $\sqrt{n^5}=n^{2{,}5}$.`],
      takeaway: r`**Raízes: converta em potência fracionária e compare os graus.**`,
    },
    "2.2": {
      check: r`$\sum\dfrac{\ln n}{n^2}`,
      steps: [
        r`**O $\ln$ cresce mais devagar que qualquer potência:** para $n$ grande, $\ln n<\sqrt n$.`,
        r`**Então** $\frac{\ln n}{n^2}<\frac{\sqrt n}{n^2}=\frac1{n^{3/2}}$.`,
        r`**$p=\frac32>1$:** converge.`,
      ],
      pitfalls: [r`Comparar com $\frac1{n^2}$ por cima (o $\ln$ estraga a desigualdade).`],
      takeaway: r`**Log atrapalhando? Gaste uma "fatia" da potência:** $\ln n<n^\varepsilon$.`,
    },
    "2.3": {
      check: r`$\sum\dfrac{1}{3^n-1}`,
      steps: [
        r`**Comparação no limite com $\frac1{3^n}$:** $\frac{3^n}{3^n-1}\to1$.`,
        r`**$\sum\frac1{3^n}$ converge:** a nossa também.`,
      ],
      pitfalls: [r`Comparação direta falha: $\frac1{3^n-1}>\frac1{3^n}$.`],
      takeaway: r`**Quando a comparação direta vai "para o lado errado", use a comparação no limite.**`,
    },
    "2.4": {
      check: r`Para quais $p$ a série $\sum\dfrac{1}{n^p}`,
      steps: [
        r`**Teste da integral:** $\int_1^\infty x^{-p}dx$.`,
        r`**$p\ne1$:** $\left[\frac{x^{1-p}}{1-p}\right]_1^\infty$, finito só se $1-p<0$.`,
        r`**$p=1$:** $\ln x\to\infty$. Conclusão: $p>1$.`,
      ],
      pitfalls: [r`Esquecer o caso $p=1$.`],
      takeaway: r`**A regra da série $p$ vem do teste da integral.**`,
    },
    "3.0": {
      check: r`$\sum\sen\left(\dfrac1n\right)`,
      steps: [
        r`**Perto de $0$, $\sen x\approx x$:** $\sen\frac1n\approx\frac1n$.`,
        r`**Comparação no limite:** $\frac{\sen(1/n)}{1/n}\to1$.`,
        r`**A harmônica diverge:** esta também.`,
      ],
      pitfalls: [r`Concluir convergência porque $\sen\frac1n\to0$.`],
      takeaway: r`**$\sum f\left(\frac1n\right)$:** use a aproximação de $f$ perto de zero e compare.`,
    },
    "3.1": {
      check: r`$\sum\left(1-\cos\dfrac1n\right)`,
      steps: [
        r`**Perto de $0$:** $1-\cos x\approx\frac{x^2}2$. Então $1-\cos\frac1n\approx\frac1{2n^2}$.`,
        r`**Comparação no limite com $\frac1{n^2}$:** razão $\to\frac12$.`,
        r`**Converge** ($p=2$).`,
      ],
      pitfalls: [r`Usar $1-\cos x\approx x$ (é quadrático).`],
      takeaway: r`**Aproximações úteis:** $\sen x\approx x$, $1-\cos x\approx\frac{x^2}2$, $\ln(1+x)\approx x$, $e^x-1\approx x$.`,
    },
    "3.2": {
      check: r`Somando $\sum\frac1{n^2}$ até $N=10$, qual o erro máximo?`,
      steps: [
        r`**Resto pelo teste da integral:** $S-S_N\le\int_N^\infty f(x)\,dx$.`,
        r`**Conta:** $\int_{10}^\infty\frac{dx}{x^2}=\frac1{10}$.`,
        r`**Erro máximo $0{,}1$.** (O real é cerca de $0{,}095$.)`,
      ],
      pitfalls: [r`Integrar a partir de $N+1$ e achar um limite inferior em vez de superior.`],
      takeaway: r`**Estimativa do resto:** $\int_{N+1}^\infty f\le S-S_N\le\int_N^\infty f$.`,
    },
    "3.3": {
      check: r`$\sum\dfrac{1}{n^{1+1/n}}`,
      steps: [
        r`**Parece $p>1$, mas o expoente $1+\frac1n\to1$:** não é série $p$.`,
        r`**Compare com $\frac1n$:** $\frac{1/n^{1+1/n}}{1/n}=\frac1{n^{1/n}}\to1$ (pois $\sqrt[n]n\to1$).`,
        r`**Mesmo comportamento da harmônica:** diverge.`,
      ],
      pitfalls: [r`Dizer "o expoente é sempre maior que $1$, então converge".`],
      takeaway: r`**Série $p$ exige expoente fixo.** Expoente variando: comparação no limite.`,
    },
    "3.4": {
      check: r`$\sum_{n\ge2}\dfrac{1}{(\ln n)^2}`,
      steps: [
        r`**O $\ln$ perde para $n$:** $(\ln n)^2<n$ para $n$ grande.`,
        r`**Então** $\frac1{(\ln n)^2}>\frac1n$.`,
        r`**Maior que a harmônica:** diverge.`,
      ],
      pitfalls: [r`Achar que "ao quadrado" garante convergência, como em $\frac1{n^2}$.`],
      takeaway: r`**Potências de $\ln n$ são pequenas demais para fazer a série convergir.**`,
    },
  },

  "criterios-para-convergencia-de-series-parte-2": {
    "0.0": {
      check: r`$\sum\dfrac{1}{n!}$ converge?`,
      steps: [
        r`**Teste da razão:** $L=\lim\left|\frac{a_{n+1}}{a_n}\right|$. $L<1$ converge; $L>1$ diverge; $L=1$ inconclusivo.`,
        r`**$\frac{n!}{(n+1)!}=\frac1{n+1}\to0$:** converge (soma $e-1$ a partir de $n=1$).`,
      ],
      pitfalls: [r`Errar $\frac{(n+1)!}{n!}=n+1$.`],
      takeaway: r`**Fatorial → teste da razão.**`,
    },
    "0.1": {
      check: r`$\sum\dfrac{2^n}{n!}$ converge?`,
      steps: [
        r`**Razão:** $\frac{2^{n+1}}{(n+1)!}\cdot\frac{n!}{2^n}=\frac2{n+1}\to0<1$.`,
        r`**Converge.**`,
      ],
      pitfalls: [r`Achar que $2^n$ cresce demais.`],
      takeaway: r`**Fatorial vence qualquer exponencial.**`,
    },
    "0.2": {
      check: r`$\sum\dfrac{n}{3^n}$ converge?`,
      steps: [
        r`**Razão:** $\frac{n+1}{3^{n+1}}\cdot\frac{3^n}n=\frac{n+1}{3n}\to\frac13<1$.`,
        r`**Converge.**`,
      ],
      pitfalls: [r`Esquecer de simplificar $\frac{3^n}{3^{n+1}}=\frac13$.`],
      takeaway: r`**Polinômio sobre exponencial:** a razão dá $\frac1{\text{base}}$.`,
    },
    "0.3": {
      check: r`$\sum\dfrac{(-1)^{n+1}}{n}$ converge? De que tipo?`,
      steps: [
        r`**Leibniz:** $b_n=\frac1n$ decresce e vai a $0$. Converge.`,
        r`**Módulo:** $\sum\frac1n$ diverge.`,
        r`**Condicional.**`,
      ],
      pitfalls: [r`Classificar como absoluta.`],
      takeaway: r`**Absoluta:** $\sum|a_n|$ converge. **Condicional:** converge, mas $\sum|a_n|$ não.`,
    },
    "0.4": {
      check: r`$\sum\dfrac{n!}{2^n}$ converge?`,
      steps: [
        r`**Razão:** $\frac{(n+1)!}{2^{n+1}}\cdot\frac{2^n}{n!}=\frac{n+1}2\to\infty>1$.`,
        r`**Diverge** (o termo geral explode).`,
      ],
      pitfalls: [r`Inverter a fração e concluir convergência.`],
      takeaway: r`**$L>1$ (ou $\infty$):** diverge.`,
    },
    "1.0": {
      check: r`$\sum\left(\dfrac{n}{2n+1}\right)^n`,
      steps: [
        r`**Algo elevado a $n$ → teste da raiz:** $\sqrt[n]{a_n}=\frac n{2n+1}$.`,
        r`**Limite:** $\frac12<1$. Converge.`,
      ],
      pitfalls: [r`Usar a razão: funciona, mas é muito mais trabalhoso.`],
      takeaway: r`**Teste da raiz:** ideal quando o termo é $(\ldots)^n$.`,
    },
    "1.1": {
      check: r`$\sum\dfrac{(-1)^n}{n^2}$: absoluta ou condicional?`,
      steps: [
        r`**Teste o módulo primeiro:** $\sum\frac1{n^2}$ converge.`,
        r`**Absolutamente convergente** (e por isso convergente).`,
      ],
      pitfalls: [r`Parar em Leibniz e dizer "condicional".`],
      takeaway: r`**Convergência absoluta implica convergência.** Teste o módulo primeiro.`,
    },
    "1.2": {
      check: r`$\sum\dfrac{n^n}{n!}$ converge?`,
      steps: [
        r`**Razão:** $\frac{(n+1)^{n+1}}{(n+1)!}\cdot\frac{n!}{n^n}=\frac{(n+1)^n}{n^n}=\left(1+\frac1n\right)^n$.`,
        r`**Limite:** $e>1$. Diverge.`,
      ],
      pitfalls: [r`Errar a simplificação $\frac{(n+1)^{n+1}}{(n+1)!}=\frac{(n+1)^n}{n!}$.`],
      takeaway: r`**$n^n$ vence $n!$.** O limite $\left(1+\frac1n\right)^n\to e$ aparece na razão.`,
    },
    "1.3": {
      check: r`$\sum\dfrac{(-1)^n}{\sqrt n}$: absoluta ou condicional?`,
      steps: [
        r`**Módulo:** $\sum\frac1{\sqrt n}$, $p=\frac12$: diverge. Não é absoluta.`,
        r`**Leibniz:** $\frac1{\sqrt n}$ decresce a $0$: converge.`,
        r`**Condicional.**`,
      ],
      pitfalls: [r`Concluir "diverge" porque o módulo diverge.`],
      takeaway: r`**Módulo divergiu? Ainda teste Leibniz.**`,
    },
    "1.4": {
      check: r`$\sum\dfrac{3^n}{n\,2^n}`,
      steps: [
        r`**Razão:** $\frac{3^{n+1}}{(n+1)2^{n+1}}\cdot\frac{n2^n}{3^n}=\frac32\cdot\frac n{n+1}\to\frac32>1$.`,
        r`**Diverge.**`,
      ],
      pitfalls: [r`Achar que o $n$ no denominador "salva".`],
      takeaway: r`**$\left(\frac32\right)^n$ cresce mais que qualquer polinômio.**`,
    },
    "2.0": {
      check: r`$\sum(-1)^n\dfrac{n}{n+1}`,
      steps: [
        r`**Teste da divergência antes de tudo:** $|a_n|=\frac n{n+1}\to1$, então $a_n\not\to0$.`,
        r`**Diverge.** (Leibniz nem se aplica.)`,
      ],
      pitfalls: [r`Aplicar Leibniz sem conferir $b_n\to0$.`],
      takeaway: r`**Leibniz exige $b_n\to0$.** Sem isso, diverge.`,
    },
    "2.1": {
      check: r`$\sum\dfrac{(n!)^2}{(2n)!}`,
      steps: [
        r`**Razão:** $\frac{((n+1)!)^2}{(2n+2)!}\cdot\frac{(2n)!}{(n!)^2}=\frac{(n+1)^2}{(2n+2)(2n+1)}$.`,
        r`**Limite:** $\frac{n^2}{4n^2}=\frac14<1$. Converge.`,
      ],
      pitfalls: [r`Esquecer que $(2n+2)!=(2n+2)(2n+1)(2n)!$ (dois fatores novos).`],
      takeaway: r`**$(2n)!$ na razão:** ganha **dois** fatores, $(2n+1)(2n+2)$.`,
    },
    "2.2": {
      check: r`$\sum_{n\ge2}(-1)^n\dfrac{\ln n}{n}`,
      steps: [
        r`**Leibniz:** $\frac{\ln n}n\to0$ e decresce para $n\ge3$ (a derivada de $\frac{\ln x}x$ é $\frac{1-\ln x}{x^2}<0$ para $x>e$). Converge.`,
        r`**Módulo:** $\frac{\ln n}n>\frac1n$ para $n\ge3$: diverge.`,
        r`**Condicional.**`,
      ],
      pitfalls: [r`Não verificar que $b_n$ é decrescente.`],
      takeaway: r`**Para provar que $b_n$ decresce,** derive a função $b(x)$.`,
    },
    "2.3": {
      check: r`$\sum\left(1-\dfrac1n\right)^{n^2}`,
      steps: [
        r`**Expoente $n^2$ → raiz:** $\sqrt[n]{a_n}=\left(1-\frac1n\right)^n$.`,
        r`**Limite:** $e^{-1}=\frac1e<1$. Converge.`,
      ],
      pitfalls: [r`Achar que $\left(1-\frac1n\right)^{n^2}\to1$.`],
      takeaway: r`**$\left(1+\frac xn\right)^n\to e^x$**, também com $x$ negativo.`,
    },
    "2.4": {
      check: r`O que o teste da razão diz sobre $\sum\frac1{n^2}`,
      steps: [
        r`**Razão:** $\frac{n^2}{(n+1)^2}\to1$. **Inconclusivo.**`,
        r`**Outro teste decide:** série $p$ com $p=2$, converge.`,
        r`**Lição:** a razão dá $1$ para **qualquer** série $p$ (convergente ou não).`,
      ],
      pitfalls: [r`Dizer que $L=1$ significa divergência.`],
      takeaway: r`**Razão e raiz não decidem séries "polinomiais":** use comparação ou série $p$.`,
    },
    "3.0": {
      check: r`Quantos termos de $\sum\frac{(-1)^{n+1}}{n}`,
      steps: [
        r`**Estimativa de Leibniz:** o erro é no máximo o primeiro termo desprezado: $|S-S_N|\le b_{N+1}$.`,
        r`**Exija** $\frac1{N+1}<0{,}01\Rightarrow N+1>100$.`,
        r`**Cerca de $100$ termos.** (Convergência lenta.)`,
      ],
      pitfalls: [r`Usar $b_N$ em vez de $b_{N+1}$.`],
      takeaway: r`**Série alternada:** erro $\le$ primeiro termo não somado.`,
    },
    "3.1": {
      check: r`$\sum\dfrac{(2n)!}{(n!)^2\,5^n}`,
      steps: [
        r`**Razão:** $\frac{(2n+2)(2n+1)}{(n+1)^2}\cdot\frac15$.`,
        r`**Limite:** $\frac{4n^2}{n^2}\cdot\frac15=\frac45<1$. Converge.`,
      ],
      pitfalls: [r`Errar quais fatoriais ganham um ou dois fatores.`],
      takeaway: r`**$\binom{2n}n\approx4^n$:** por isso a divisão por $5^n$ basta.`,
    },
    "3.2": {
      check: r`Para quais $x$ a série $\sum\dfrac{x^n}{n}`,
      steps: [
        r`**Razão com $|x|$:** $|x|\frac n{n+1}\to|x|$. Converge para $|x|<1$, diverge para $|x|>1$.`,
        r`**Pontas:** $x=1$ é a harmônica (diverge); $x=-1$ é alternada (converge).`,
        r`**Resposta:** $-1\le x<1$.`,
      ],
      pitfalls: [r`Não testar as pontas.`],
      takeaway: r`**Intervalo de convergência:** razão no interior, testes específicos nas pontas.`,
    },
    "3.3": {
      check: r`$\sum(-1)^n\sen\left(\dfrac1n\right)`,
      steps: [
        r`**Leibniz:** $\sen\frac1n$ é positivo, decresce (o seno cresce em $[0,1]$ e $\frac1n$ diminui) e vai a $0$. Converge.`,
        r`**Módulo:** $\sen\frac1n\approx\frac1n$: diverge (comparação no limite).`,
        r`**Condicional.**`,
      ],
      pitfalls: [r`Esquecer de justificar que $\sen\frac1n$ é positivo e decrescente.`],
      takeaway: r`**$\sum(-1)^nf\left(\frac1n\right)$ com $f(x)\approx x$:** condicional.`,
    },
    "3.4": {
      check: r`$\sum\dfrac{n^{100}}{1{,}01^n}`,
      steps: [
        r`**Razão:** $\left(\frac{n+1}n\right)^{100}\cdot\frac1{1{,}01}$.`,
        r`**$\left(1+\frac1n\right)^{100}\to1$:** $L=\frac1{1{,}01}<1$. Converge.`,
        r`**Lição:** mesmo $n^{100}$ contra $1{,}01^n$, a exponencial vence (só demora).`,
      ],
      pitfalls: [r`Achar que $n^{100}$ ganha porque "é enorme".`],
      takeaway: r`**Qualquer exponencial de base $>1$ vence qualquer polinômio.**`,
    },
  },
};
