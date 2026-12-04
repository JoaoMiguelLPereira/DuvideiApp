import type { LessonNotes } from "./types";

/**
 * Pré-Cálculo (UFRJ): explicações completas dos níveis "Nível de prova" (2)
 * e "Desafio" (3). Cada passo diz o que fazer e por quê.
 */
const r = String.raw;

export const preCalculoNotes: LessonNotes = {
  "numeros-decimais-e-fracoes": {
    "2.0": {
      check: r`Simplifique $\dfrac{\frac12+\frac13}`,
      steps: [
        r`**Fração de frações: resolva em cima e embaixo separadamente.** Só depois divida uma pela outra. Tentar "cortar" coisas antes disso é o caminho mais rápido para errar.`,
        r`**Em cima:** para somar $\frac12+\frac13$, use o denominador comum $6$: $\frac36+\frac26=\frac56$.`,
        r`**Embaixo:** $1-\frac16=\frac66-\frac16=\frac56$.`,
        r`**Dividindo:** $\dfrac{5/6}{5/6}=1$. Um número dividido por ele mesmo dá $1$.`,
      ],
      pitfalls: [
        r`Somar numeradores e denominadores: $\frac12+\frac13\ne\frac25$. Sempre iguale os denominadores.`,
        r`"Cortar" o $\frac16$ de baixo com algo de cima: só dá para cancelar **fatores** (coisas multiplicando), nunca parcelas de uma soma.`,
      ],
      takeaway: r`**Fração composta:** (1) resolva o numerador até virar uma fração só; (2) faça o mesmo com o denominador; (3) divida, multiplicando pelo inverso: $\frac{a/b}{c/d}=\frac ab\cdot\frac dc$.`,
    },
    "2.1": {
      check: r`Escreva $2{,}0333\ldots$`,
      steps: [
        r`**Separe a parte inteira.** $2{,}0333\ldots=2+0{,}0333\ldots$. Trabalhar só com a parte depois da vírgula deixa a conta menor.`,
        r`**Chame a dízima de $x$.** $x=0{,}0333\ldots$. Repare que o $3$ só começa a repetir na **segunda** casa: há um "$0$" que não se repete antes dele.`,
        r`**Duas multiplicações, para alinhar a parte que repete.** $10x=0{,}333\ldots$ e $100x=3{,}333\ldots$. As duas têm exatamente o mesmo "rabo" depois da vírgula.`,
        r`**Subtraia para o rabo sumir.** $100x-10x=3{,}333\ldots-0{,}333\ldots=3$, ou seja, $90x=3$ e $x=\frac3{90}=\frac1{30}$.`,
        r`**Volte a parte inteira.** $2+\frac1{30}=\frac{60}{30}+\frac1{30}=\frac{61}{30}$. Conferindo: $61\div30=2{,}0333\ldots$ ✓.`,
      ],
      pitfalls: [
        r`Fazer só $10x-x$: os "rabos" ficam desalinhados ($0{,}333\ldots$ contra $0{,}0333\ldots$) e não somem.`,
        r`Esquecer de somar de volta a parte inteira $2$.`,
      ],
      takeaway: r`**Dízima periódica → fração:** multiplique por potências de $10$ até ter dois números com **o mesmo pedaço que repete depois da vírgula**, e subtraia. Se há casas que não repetem (como o $0$ aqui), é preciso multiplicar para "passar" por elas primeiro.`,
    },
    "3.0": {
      check: r`Mostre que $0{,}999\ldots=1$`,
      steps: [
        r`**Ideia:** achar a fração (geratriz) de $0{,}999\ldots$ do mesmo jeito que se faz com qualquer dízima.`,
        r`**Chame de $x$:** $x=0{,}999\ldots$. Multiplicando por $10$: $10x=9{,}999\ldots$. Os dois têm o mesmo "rabo" de noves.`,
        r`**Subtraia:** $10x-x=9{,}999\ldots-0{,}999\ldots=9$, então $9x=9$ e $x=1$.`,
        r`**Como entender sem conta:** se $0{,}999\ldots$ fosse menor que $1$, existiria um número entre eles (a média dos dois, por exemplo). Mas qualquer número menor que $1$ perde para $0{,}999\ldots$ em alguma casa decimal. Não há espaço entre eles: são o mesmo número, escrito de dois jeitos.`,
      ],
      pitfalls: [
        r`Achar que $0{,}999\ldots$ "chega perto" de $1$ sem nunca chegar. A dízima não é um processo, é um número só, e ele é exatamente $1$.`,
      ],
      takeaway: r`**Uma dízima infinita é um número exato, e a geratriz mostra qual.** Outro jeito de ver: $\frac13=0{,}333\ldots$; multiplicando por $3$, $1=0{,}999\ldots$.`,
    },
  },

  algebra: {
    "2.0": {
      check: r`Fatore completamente $x^4-16$`,
      steps: [
        r`**Reconheça a diferença de quadrados.** $x^4=(x^2)^2$ e $16=4^2$, então $x^4-16=(x^2)^2-4^2$. Use $a^2-b^2=(a-b)(a+b)$: $x^4-16=(x^2-4)(x^2+4)$.`,
        r`**"Completamente" quer dizer: continue enquanto der.** O primeiro fator, $x^2-4=x^2-2^2$, é outra diferença de quadrados: $(x-2)(x+2)$.`,
        r`**E o $x^2+4$?** É uma **soma** de quadrados. Ela não tem raiz real ($x^2+4=0$ pediria $x^2=-4$), então não fatora nos reais. Para por aí.`,
        r`**Resultado:** $(x-2)(x+2)(x^2+4)$. Confira multiplicando de volta: $(x^2-4)(x^2+4)=x^4-16$ ✓.`,
      ],
      pitfalls: [
        r`Parar em $(x^2-4)(x^2+4)$: o enunciado pede "completamente".`,
        r`Fatorar $x^2+4$ como $(x+2)^2$: isso dá $x^2+4x+4$.`,
      ],
      takeaway: r`**Fatoração completa:** aplique os produtos notáveis repetidamente. Diferença de quadrados sempre abre; soma de quadrados ($a^2+b^2$) não abre nos reais. Teste: um fator de grau 2 só fatora se tiver raiz real ($\Delta\ge0$).`,
    },
    "2.1": {
      check: r`Simplifique $\sqrt{50}+\sqrt{18}-\sqrt8$`,
      steps: [
        r`**Por que simplificar cada raiz:** só dá para somar raízes **iguais** (como se soma $5a+3a$). Precisamos fazer aparecer a mesma raiz em todas.`,
        r`**Tire o maior quadrado perfeito de dentro.** $50=25\cdot2$, então $\sqrt{50}=\sqrt{25}\sqrt2=5\sqrt2$. $18=9\cdot2$, então $\sqrt{18}=3\sqrt2$. $8=4\cdot2$, então $\sqrt8=2\sqrt2$.`,
        r`**Agora some como termos semelhantes:** $5\sqrt2+3\sqrt2-2\sqrt2=(5+3-2)\sqrt2=6\sqrt2$.`,
      ],
      pitfalls: [
        r`Somar o que está dentro: $\sqrt{50}+\sqrt{18}\ne\sqrt{68}$. Raiz de uma soma não é soma de raízes.`,
        r`Tirar um quadrado que não é o maior (ex.: $\sqrt{50}$ com $50=$ algo sem $25$) e não conseguir juntar.`,
      ],
      takeaway: r`**Somar raízes:** (1) decomponha cada número em (quadrado perfeito) $\times$ (resto); (2) tire a raiz do quadrado; (3) some só as que ficaram com a mesma raiz.`,
    },
    "2.2": {
      check: r`Simplifique $\dfrac{x^3-1}{x^2-1}$`,
      steps: [
        r`**Para simplificar fração, é preciso fatorar.** Só se cancelam fatores comuns ao numerador e ao denominador.`,
        r`**Em cima, diferença de cubos:** $a^3-b^3=(a-b)(a^2+ab+b^2)$. Com $a=x$ e $b=1$: $x^3-1=(x-1)(x^2+x+1)$.`,
        r`**Embaixo, diferença de quadrados:** $x^2-1=(x-1)(x+1)$.`,
        r`**Cancele o fator comum $x-1$:** $\dfrac{(x-1)(x^2+x+1)}{(x-1)(x+1)}=\dfrac{x^2+x+1}{x+1}$.`,
        r`**Domínio:** a fração original não existe onde $x^2-1=0$, ou seja, $x=\pm1$. Mesmo depois de cancelar, esses valores continuam proibidos.`,
      ],
      pitfalls: [
        r`Cancelar $x^3$ com $x^2$ "deixando $x$": não se cancela parcela de soma.`,
        r`Esquecer as restrições $x\ne\pm1$.`,
        r`Errar a diferença de cubos: o termo do meio é $+ab$, e não $-ab$.`,
      ],
      takeaway: r`**Simplificar fração algébrica:** fatore tudo (produtos notáveis, evidência), cancele fatores iguais e anote os valores que zeravam o denominador original.`,
    },
    "3.0": {
      check: r`Racionalize $\dfrac{1}{\sqrt[3]{2}-1}$`,
      steps: [
        r`**Por que o conjugado comum não serve:** com raiz quadrada, multiplicamos por $(a+b)$ e aparece $a^2-b^2$. Aqui a raiz é **cúbica**: precisamos de algo que gere $a^3-b^3$, que elimina a raiz cúbica.`,
        r`**O produto notável certo:** $(a-b)(a^2+ab+b^2)=a^3-b^3$. Com $a=\sqrt[3]2$ e $b=1$: o "conjugado" é $a^2+ab+b^2=\sqrt[3]4+\sqrt[3]2+1$ (pois $(\sqrt[3]2)^2=\sqrt[3]4$).`,
        r`**Multiplique em cima e embaixo por ele.** Embaixo: $(\sqrt[3]2)^3-1^3=2-1=1$. Em cima: $\sqrt[3]4+\sqrt[3]2+1$.`,
        r`**Resultado:** $\dfrac{\sqrt[3]4+\sqrt[3]2+1}{1}=\sqrt[3]4+\sqrt[3]2+1$. Conferência numérica: $\frac1{1{,}26-1}\approx3{,}85$ e $1{,}587+1{,}26+1\approx3{,}85$ ✓.`,
      ],
      pitfalls: [
        r`Multiplicar por $\sqrt[3]2+1$ (como se fosse raiz quadrada): embaixo fica $\sqrt[3]4-1$, e a raiz não some.`,
        r`Escrever $(\sqrt[3]2)^2=\sqrt2$: é $\sqrt[3]4$.`,
      ],
      takeaway: r`**Racionalizar raiz cúbica:** use $a^3-b^3=(a-b)(a^2+ab+b^2)$ ou $a^3+b^3=(a+b)(a^2-ab+b^2)$. Multiplique pelo segundo fator para que apareça $a^3\pm b^3$ embaixo.`,
    },
    "3.1": {
      check: r`Se $x+\dfrac1x=3$`,
      steps: [
        r`**Não tente achar $x$.** Daria $x=\frac{3\pm\sqrt5}2$ e uma conta enorme. A ideia é **elevar a igualdade** para fazer aparecer o que se pede.`,
        r`**Ao quadrado:** $\left(x+\frac1x\right)^2=x^2+2\cdot x\cdot\frac1x+\frac1{x^2}=x^2+2+\frac1{x^2}$. O termo do meio vira $2$ porque $x\cdot\frac1x=1$.`,
        r`**Use o valor dado:** $3^2=9=x^2+\frac1{x^2}+2$, então $x^2+\frac1{x^2}=7$.`,
        r`**Ao cubo:** $(a+b)^3=a^3+b^3+3ab(a+b)$. Com $a=x$, $b=\frac1x$ e $ab=1$: $\left(x+\frac1x\right)^3=x^3+\frac1{x^3}+3\left(x+\frac1x\right)$.`,
        r`**Use o valor dado de novo:** $27=x^3+\frac1{x^3}+3\cdot3$, então $x^3+\frac1{x^3}=18$.`,
      ],
      pitfalls: [
        r`Escrever $\left(x+\frac1x\right)^2=x^2+\frac1{x^2}$, esquecendo o termo do meio ($2$).`,
        r`Errar o cubo da soma: o termo extra é $3ab(a+b)$, que aqui vale $3\cdot1\cdot3=9$.`,
      ],
      takeaway: r`**Expressões simétricas ($x^n+\frac1{x^n}$):** eleve $x+\frac1x$ à potência que precisa e use que $x\cdot\frac1x=1$. Não resolva a equação.`,
    },
    "3.2": {
      check: r`Escreva $\sqrt{7+4\sqrt3}$`,
      steps: [
        r`**Ideia:** se o que está dentro for um quadrado perfeito do tipo $(a+b\sqrt3)^2$, a raiz de fora some.`,
        r`**Abra o quadrado genérico:** $(a+b\sqrt3)^2=a^2+2ab\sqrt3+3b^2=(a^2+3b^2)+2ab\sqrt3$.`,
        r`**Compare com $7+4\sqrt3$:** a parte sem raiz dá $a^2+3b^2=7$; a parte com $\sqrt3$ dá $2ab=4$, ou seja, $ab=2$.`,
        r`**Teste inteiros pequenos com $ab=2$:** $a=2$, $b=1$ dá $4+3=7$ ✓. Então $7+4\sqrt3=(2+\sqrt3)^2$.`,
        r`**Tire a raiz:** $\sqrt{(2+\sqrt3)^2}=|2+\sqrt3|=2+\sqrt3$ (positivo).`,
      ],
      pitfalls: [
        r`Escrever $\sqrt{7+4\sqrt3}=\sqrt7+2\sqrt[4]3$: raiz de soma não se separa.`,
        r`Pegar $a=1$, $b=2$ (também $ab=2$): dá $1+12=13\ne7$. Teste as duas condições.`,
      ],
      takeaway: r`**Raiz dupla $\sqrt{m+n\sqrt k}$:** procure $(a+b\sqrt k)^2$, iguale a parte "sem raiz" e a parte "com raiz" e teste inteiros pequenos.`,
    },
  },

  "porcentagem-e-juros": {
    "2.0": {
      check: r`Dois descontos seguidos`,
      steps: [
        r`**Desconto de $10\%$ = multiplicar por $0{,}9$** (sobra $90\%$). Desconto de $20\%$ = multiplicar por $0{,}8$.`,
        r`**Seguidos = um depois do outro:** o segundo desconto incide sobre o preço **já descontado**. Então o preço final é $P\cdot0{,}9\cdot0{,}8=0{,}72P$.`,
        r`**Leia o resultado:** sobra $72\%$ do preço, ou seja, o desconto total é $100\%-72\%=28\%$.`,
        r`**Conferência com números:** $R\$\,100\to90\to72$. Pagou $72$, desconto de $28$.`,
      ],
      pitfalls: [
        r`Somar as porcentagens ($10\%+20\%=30\%$): o segundo desconto é sobre um valor menor.`,
      ],
      takeaway: r`**Aumentos e descontos seguidos se multiplicam:** aumento de $i\%$ é $\times(1+i)$, desconto é $\times(1-i)$. Multiplique os fatores e leia o total.`,
    },
    "2.1": {
      check: r`A juros compostos de $10\%$`,
      steps: [
        r`**Juros compostos:** a cada mês o capital é multiplicado por $1{,}1$. Depois de $n$ meses: $C\cdot1{,}1^n$.`,
        r`**Mais que o dobro:** $C\cdot1{,}1^n>2C\iff1{,}1^n>2$. O capital $C$ some: a resposta vale para qualquer valor inicial.`,
        r`**O expoente é a incógnita → logaritmo.** Aplicando $\ln$ (que é crescente, então mantém o sentido): $n\ln1{,}1>\ln2$, logo $n>\frac{\ln2}{\ln1{,}1}\approx\frac{0{,}693}{0{,}0953}\approx7{,}27$.`,
        r`**Meses inteiros:** o primeiro inteiro maior que $7{,}27$ é $8$. Conferindo: $1{,}1^7\approx1{,}95$ (ainda não dobrou) e $1{,}1^8\approx2{,}14$ (passou).`,
      ],
      pitfalls: [
        r`Usar juros simples: $1+0{,}1n>2$ daria $n>10$.`,
        r`Arredondar $7{,}27$ para $7$: em $7$ meses ainda não dobrou.`,
      ],
      takeaway: r`**Incógnita no expoente → aplique logaritmo dos dois lados.** Em problemas de "quantos períodos", arredonde **para cima** e confira os dois inteiros vizinhos.`,
    },
    "3.0": {
      check: r`Um salário subiu $10\%$`,
      steps: [
        r`**Ganho real = quanto o salário cresceu em poder de compra.** Os preços também subiram: o salário cresceu $\times1{,}10$, os preços $\times1{,}05$.`,
        r`**Divida os fatores:** o poder de compra ficou multiplicado por $\frac{1{,}10}{1{,}05}\approx1{,}0476$.`,
        r`**Leia:** $1{,}0476$ é um ganho de cerca de $4{,}76\%$.`,
        r`**Com números:** salário $1000\to1100$; uma cesta que custava $1000$ passa a $1050$. Com $1100$ compra-se $\frac{1100}{1050}\approx1{,}0476$ cestas.`,
      ],
      pitfalls: [
        r`Subtrair: $10\%-5\%=5\%$. A conta certa é dividir os fatores.`,
      ],
      takeaway: r`**Ganho real:** $\dfrac{1+\text{aumento}}{1+\text{inflação}}-1$. Aumentos se combinam multiplicando e "descontar" um aumento é dividir.`,
    },
  },

  "vetores-matrizes-e-sistemas": {
    "2.0": {
      check: r`Para que valor de $k$ os vetores`,
      steps: [
        r`**Perpendiculares ⟺ produto escalar zero.** O produto escalar de $(a,b)$ e $(c,d)$ é $ac+bd$.`,
        r`**Conta:** $(2,k)\cdot(3,-6)=2\cdot3+k\cdot(-6)=6-6k$.`,
        r`**Iguale a zero:** $6-6k=0\Rightarrow k=1$. Conferindo: $(2,1)\cdot(3,-6)=6-6=0$ ✓.`,
      ],
      pitfalls: [
        r`Confundir com paralelos (que pedem componentes proporcionais).`,
        r`Errar o sinal do $-6$.`,
      ],
      takeaway: r`**Perpendicular:** produto escalar $=0$. **Paralelo:** um é múltiplo do outro ($\frac ac=\frac bd$).`,
    },
    "2.1": {
      check: r`Calcule $\det\begin{pmatrix}1&2&3`,
      steps: [
        r`**Expansão pela primeira linha (Laplace):** $\det=a_{11}C_{11}+a_{12}C_{12}+a_{13}C_{13}$, com sinais alternados $+,-,+$.`,
        r`**Termo do $1$:** tape a linha 1 e a coluna 1; sobra $\begin{vmatrix}1&4\\6&0\end{vmatrix}=1\cdot0-4\cdot6=-24$. Contribui $+1\cdot(-24)$.`,
        r`**Termo do $2$:** sobra $\begin{vmatrix}0&4\\5&0\end{vmatrix}=0-20=-20$. Com o sinal $-$: $-2\cdot(-20)=+40$.`,
        r`**Termo do $3$:** sobra $\begin{vmatrix}0&1\\5&6\end{vmatrix}=0-5=-5$. Contribui $+3\cdot(-5)=-15$.`,
        r`**Soma:** $-24+40-15=1$.`,
      ],
      pitfalls: [
        r`Esquecer o sinal $-$ no termo do meio.`,
        r`Errar o determinante $2\times2$: é $ad-bc$ (diagonal principal menos secundária).`,
      ],
      takeaway: r`**Determinante $3\times3$:** Sarrus ou Laplace. Em Laplace, escolha a linha ou coluna com mais zeros e lembre do tabuleiro de sinais $\begin{smallmatrix}+&-&+\\-&+&-\\+&-&+\end{smallmatrix}$.`,
    },
    "3.0": {
      check: r`Classifique o sistema $x+ky=1$`,
      steps: [
        r`**O determinante decide se a solução é única.** Matriz dos coeficientes: $\begin{pmatrix}1&k\\k&1\end{pmatrix}$, com $\det=1-k^2$.`,
        r`**Se $\det\ne0$** ($k\ne1$ e $k\ne-1$): solução única (sistema possível e determinado).`,
        r`**Se $\det=0$, olhe as equações de verdade.** Com $k=1$: $x+y=1$ e $x+y=1$, a mesma reta. Infinitas soluções.`,
        r`**Com $k=-1$:** $x-y=1$ e $-x+y=1$, ou seja, $x-y=-1$. A mesma expressão $x-y$ não pode valer $1$ e $-1$: retas paralelas, sem solução.`,
      ],
      pitfalls: [
        r`Achar que $\det=0$ sempre dá "sem solução": pode dar infinitas. É preciso testar cada caso.`,
        r`Esquecer o caso $k=-1$ (só olhar $k=1$).`,
      ],
      takeaway: r`**Discussão de sistema:** (1) $\det\ne0$ → única; (2) $\det=0$ → substitua o valor e veja se as equações são a mesma (infinitas) ou contraditórias (nenhuma). Geometricamente: retas concorrentes, coincidentes ou paralelas.`,
    },
  },

  funcoes: {
    "2.0": {
      check: r`Entre os retângulos de perímetro $40$`,
      steps: [
        r`**Uma variável só.** Lados $x$ e $y$ com $2x+2y=40$, então $y=20-x$. A área vira função de $x$: $A(x)=x(20-x)=-x^2+20x$.`,
        r`**Que função é essa:** uma parábola com o "$a$" negativo ($-1$), ou seja, voltada para baixo. O máximo está no **vértice**.`,
        r`**Vértice:** $x_v=-\frac b{2a}=-\frac{20}{2\cdot(-1)}=10$. (Ou: as raízes são $0$ e $20$, e o vértice fica no meio.)`,
        r`**Resultado:** $x=10$ e $y=20-10=10$: um quadrado, com área $100$.`,
      ],
      pitfalls: [
        r`Usar $x+y=40$: o perímetro conta cada lado duas vezes.`,
        r`Achar o vértice e esquecer de calcular a área pedida.`,
      ],
      takeaway: r`**Otimização com parábola:** (1) escreva a grandeza em função de uma variável só (use a restrição); (2) se for do 2º grau, o máximo ou mínimo está em $x_v=-\frac b{2a}$, que é o ponto médio das raízes.`,
    },
    "2.1": {
      check: r`Ache a inversa de $f(x)=x^2-2x$`,
      steps: [
        r`**Por que a restrição $x\ge1$:** a parábola não é injetora (dois $x$ dão o mesmo $y$). Do vértice ($x=1$) para a direita, ela é crescente e tem inversa.`,
        r`**Complete o quadrado:** $x^2-2x=(x-1)^2-1$. Agora o $x$ aparece uma vez só, e dá para isolar.`,
        r`**Isole $x$:** $y=(x-1)^2-1\Rightarrow(x-1)^2=y+1\Rightarrow x-1=\pm\sqrt{y+1}$. Como $x\ge1$, $x-1\ge0$: fica o sinal $+$. Então $x=1+\sqrt{y+1}$.`,
        r`**Troque os nomes:** $f^{-1}(x)=1+\sqrt{x+1}$. Domínio da inversa = imagem de $f$: com $x\ge1$, $f(x)\ge-1$. Então $x\ge-1$.`,
        r`**Conferência:** $f(3)=9-6=3$ e $f^{-1}(3)=1+\sqrt4=3$ ✓.`,
      ],
      pitfalls: [
        r`Manter o $\pm$: a restrição $x\ge1$ escolhe o $+$.`,
        r`Errar o domínio da inversa: ele é a imagem da função original.`,
      ],
      takeaway: r`**Inversa de função do 2º grau:** complete o quadrado, isole $x$ e use a restrição do domínio para escolher o sinal da raiz. Domínio da inversa = imagem da original.`,
    },
    "2.2": {
      check: r`Classifique como par, ímpar ou nenhuma`,
      steps: [
        r`**Definições:** par se $f(-x)=f(x)$ (gráfico simétrico em relação ao eixo $y$); ímpar se $f(-x)=-f(x)$ (simétrico em relação à origem).`,
        r`**$f(x)=x^3-x$:** $f(-x)=(-x)^3-(-x)=-x^3+x=-(x^3-x)=-f(x)$. Ímpar.`,
        r`**$g(x)=x^4+x^2$:** potências pares não ligam para o sinal: $g(-x)=x^4+x^2=g(x)$. Par.`,
        r`**$h(x)=x^2+x$:** $h(-x)=x^2-x$. Não é igual a $h(x)$ e nem a $-h(x)=-x^2-x$. Nenhuma. (Teste rápido: $h(1)=2$ e $h(-1)=0$.)`,
      ],
      pitfalls: [
        r`Achar que toda função é par ou ímpar: a maioria não é nenhuma.`,
        r`Errar $(-x)^3=-x^3$ (potência ímpar mantém o sinal de menos).`,
      ],
      takeaway: r`**Teste de paridade:** calcule $f(-x)$ e compare com $f(x)$ e com $-f(x)$. Polinômio com só potências pares é par; só ímpares é ímpar; misturado, nenhuma.`,
    },
    "3.0": {
      check: r`Para quais $m$ a reta $y=mx$`,
      steps: [
        r`**Pontos em comum = solução do sistema.** Iguale: $x^2+1=mx$, ou seja, $x^2-mx+1=0$.`,
        r`**"Um único ponto" = a equação do 2º grau tem uma única raiz**, isto é, $\Delta=0$.`,
        r`**Conta:** $\Delta=(-m)^2-4\cdot1\cdot1=m^2-4=0\Rightarrow m=\pm2$.`,
        r`**Geometria:** são as duas retas pela origem **tangentes** à parábola. Com $m=2$, o ponto é $x=1$, $(1,2)$; com $m=-2$, $(-1,2)$.`,
      ],
      pitfalls: [
        r`Pegar só $m=2$ e esquecer o negativo.`,
        r`Usar $\Delta>0$ (que dá dois pontos).`,
      ],
      takeaway: r`**Interseção de reta e parábola:** iguale e olhe o $\Delta$. $\Delta>0$: corta em 2 pontos; $\Delta=0$: tangente; $\Delta<0$: não se encontram.`,
    },
    "3.1": {
      check: r`Sabendo que $f(x+1)=x^2+3x$`,
      steps: [
        r`**O problema:** sabemos $f$ aplicada em $x+1$, mas queremos $f$ aplicada em "qualquer coisa". Dê um nome para o que está dentro: $t=x+1$.`,
        r`**Reescreva tudo em $t$:** se $t=x+1$, então $x=t-1$. Substituindo: $f(t)=(t-1)^2+3(t-1)$.`,
        r`**Abra:** $(t-1)^2=t^2-2t+1$ e $3(t-1)=3t-3$. Somando: $f(t)=t^2+t-2$.`,
        r`**O nome da variável não importa:** $f(x)=x^2+x-2$. Conferindo com $x=1$: $f(2)$ deveria ser $1+3=4$, e $4+2-2=4$ ✓.`,
      ],
      pitfalls: [
        r`Trocar só o $x$ de dentro e escrever $f(x)=(x-1)^2+3x$: **todo** $x$ tem que virar $t-1$.`,
      ],
      takeaway: r`**Dado $f(\text{expressão})$, ache $f(x)$:** chame a expressão de $t$, escreva $x$ em função de $t$, substitua em todo lugar e simplifique.`,
    },
    "3.2": {
      check: r`Uma loja vende $100-2p$`,
      steps: [
        r`**Lucro = (lucro por unidade) $\times$ (unidades vendidas).** Cada unidade dá $p-10$ de lucro, e vendem-se $100-2p$: $L(p)=(p-10)(100-2p)$.`,
        r`**Que função é essa:** abrindo, o termo de grau 2 é $p\cdot(-2p)=-2p^2$: parábola para baixo, com máximo no vértice.`,
        r`**Vértice pelas raízes, sem abrir tudo:** $L=0$ em $p=10$ e em $p=50$. O vértice fica no meio: $p=30$.`,
        r`**Lucro máximo:** $L(30)=(30-10)(100-60)=20\cdot40=800$.`,
      ],
      pitfalls: [
        r`Maximizar a receita $p(100-2p)$ esquecendo o custo.`,
        r`Errar a raiz de $100-2p=0$: é $p=50$.`,
      ],
      takeaway: r`**Parábola já fatorada $a(x-r_1)(x-r_2)$:** o vértice está em $\frac{r_1+r_2}2$. Não precisa abrir a conta.`,
    },
  },

  triangulos: {
    "2.0": {
      check: r`Num triângulo, $a=4$, $A=30^\circ$`,
      steps: [
        r`**Que lei usar:** temos um lado e o ângulo oposto a ele ($a$ e $A$), e queremos o lado oposto a outro ângulo conhecido ($B$). Pares "lado–ângulo oposto" pedem a **lei dos senos**: $\frac a{\sen A}=\frac b{\sen B}$.`,
        r`**Isole $b$:** $b=\dfrac{a\sen B}{\sen A}$.`,
        r`**Valores:** $\sen30^\circ=\frac12$ e $\sen45^\circ=\frac{\sqrt2}2$. Então $b=\dfrac{4\cdot\frac{\sqrt2}2}{\frac12}=\dfrac{2\sqrt2}{1/2}=4\sqrt2$.`,
        r`**Faz sentido?** O maior ângulo fica oposto ao maior lado: $B>A$, então $b>a$ ($4\sqrt2\approx5{,}66>4$) ✓.`,
      ],
      pitfalls: [
        r`Usar lei dos cossenos: falta informação para ela.`,
        r`Dividir por $\frac12$ errado: dividir por $\frac12$ é multiplicar por $2$.`,
      ],
      takeaway: r`**Lei dos senos:** quando conhece um lado e seu ângulo oposto. **Lei dos cossenos:** quando conhece dois lados e o ângulo entre eles, ou os três lados.`,
    },
    "2.1": {
      check: r`Use a fórmula de Heron`,
      steps: [
        r`**Heron:** $A=\sqrt{s(s-a)(s-b)(s-c)}$, com $s$ o **semiperímetro**.`,
        r`**Semiperímetro:** $s=\frac{13+14+15}2=21$.`,
        r`**Os fatores:** $s-a=8$, $s-b=7$, $s-c=6$. Produto: $21\cdot8\cdot7\cdot6=7056$.`,
        r`**Raiz:** $7056=84^2$ (fatore: $21\cdot8\cdot7\cdot6=2^4\cdot3^2\cdot7^2$, e a raiz é $2^2\cdot3\cdot7=84$).`,
      ],
      pitfalls: [
        r`Usar o perímetro ($42$) no lugar do semiperímetro.`,
        r`Tentar tirar a raiz de $7056$ "no chute": fatore em primos.`,
      ],
      takeaway: r`**Três lados conhecidos → Heron.** Para tirar a raiz do produto, fatore em primos e junte os pares.`,
    },
    "2.2": {
      check: r`Ache a altura e a área do triângulo equilátero`,
      steps: [
        r`**A altura divide o equilátero em dois triângulos retângulos** iguais, com hipotenusa $6$ (o lado) e um cateto $3$ (meia base).`,
        r`**Pitágoras:** $h^2+3^2=6^2\Rightarrow h^2=27\Rightarrow h=3\sqrt3$.`,
        r`**Área:** $\frac{\text{base}\cdot\text{altura}}2=\frac{6\cdot3\sqrt3}2=9\sqrt3$.`,
        r`**Fórmulas prontas para conferir:** $h=\frac{\ell\sqrt3}2$ e $A=\frac{\ell^2\sqrt3}4$. Com $\ell=6$: $3\sqrt3$ e $9\sqrt3$ ✓.`,
      ],
      pitfalls: [
        r`Usar a base inteira ($6$) como cateto: a altura cai no **meio** da base.`,
      ],
      takeaway: r`**Equilátero de lado $\ell$:** altura $\frac{\ell\sqrt3}2$, área $\frac{\ell^2\sqrt3}4$. Se esquecer, refaça com Pitágoras na metade do triângulo.`,
    },
    "3.0": {
      check: r`Uma escada de $5$ m`,
      steps: [
        r`**Modelo:** escada, parede e chão formam um triângulo retângulo. A escada é a hipotenusa ($5$ m), sempre a mesma.`,
        r`**Antes:** pé a $3$ m da parede. Altura do topo: $\sqrt{5^2-3^2}=\sqrt{16}=4$ m.`,
        r`**Depois:** o topo desce $1$ m, ficando a $3$ m de altura. O pé agora está a $\sqrt{5^2-3^2}=4$ m da parede.`,
        r`**Quanto o pé andou:** de $3$ m para $4$ m: $1$ m.`,
      ],
      pitfalls: [
        r`Achar que o pé anda o mesmo que o topo "por simetria": aqui coincidiu ($1$ m), mas em geral não.`,
        r`Esquecer que a hipotenusa (escada) não muda.`,
      ],
      takeaway: r`**Problemas de escada:** desenhe o triângulo antes e depois, com a mesma hipotenusa, e use Pitágoras nos dois.`,
    },
    "3.1": {
      check: r`Um paralelogramo tem lados $3$ e $5$`,
      steps: [
        r`**Cada diagonal fecha um triângulo** com os dois lados ($3$ e $5$). Uma usa o ângulo de $60^\circ$; a outra, o ângulo vizinho, $180^\circ-60^\circ=120^\circ$ (ângulos vizinhos de um paralelogramo somam $180^\circ$).`,
        r`**Lei dos cossenos:** $d^2=a^2+b^2-2ab\cos\theta$.`,
        r`**Diagonal menor ($60^\circ$, $\cos=\frac12$):** $d_1^2=9+25-2\cdot15\cdot\frac12=34-15=19$, então $d_1=\sqrt{19}$.`,
        r`**Diagonal maior ($120^\circ$, $\cos=-\frac12$):** $d_2^2=34+15=49$, então $d_2=7$.`,
        r`**Conferência:** num paralelogramo, $d_1^2+d_2^2=2(a^2+b^2)$: $19+49=68=2\cdot34$ ✓.`,
      ],
      pitfalls: [
        r`Usar $60^\circ$ para as duas diagonais.`,
        r`Errar o sinal de $\cos120^\circ=-\frac12$.`,
      ],
      takeaway: r`**Diagonais do paralelogramo:** lei dos cossenos com o ângulo $\theta$ e com $180^\circ-\theta$. Conferência: $d_1^2+d_2^2=2(a^2+b^2)$.`,
    },
    "3.2": {
      check: r`Num triângulo, o lado $a=6$`,
      steps: [
        r`**Lei dos senos completa:** $\frac a{\sen A}=\frac b{\sen B}=\frac c{\sen C}=2R$, onde $R$ é o raio da circunferência que passa pelos três vértices.`,
        r`**Conta:** $2R=\frac6{\sen30^\circ}=\frac6{1/2}=12$, então $R=6$.`,
      ],
      pitfalls: [
        r`Esquecer o $2$ em $2R$ e responder $12$.`,
      ],
      takeaway: r`**Raio da circunscrita:** $R=\frac{a}{2\sen A}$. Basta um lado e o ângulo oposto a ele.`,
    },
  },

  polinomios: {
    "2.0": {
      check: r`Ache as raízes de $2x^3-3x^2-3x+2$`,
      steps: [
        r`**Teorema das raízes racionais:** uma raiz racional $\frac pq$ tem $p$ dividindo o termo independente ($2$) e $q$ dividindo o coeficiente líder ($2$). Candidatos: $\pm1,\pm2,\pm\frac12$.`,
        r`**Teste:** $P(1)=2-3-3+2=-2$ ✗. $P(2)=16-12-6+2=0$ ✓. Achamos a raiz $2$.`,
        r`**Divida por $x-2$ (Briot-Ruffini):** coeficientes $2,-3,-3,2$ com a raiz $2$: desce $2$; $2\cdot2-3=1$; $1\cdot2-3=-1$; $-1\cdot2+2=0$ (resto zero ✓). Quociente: $2x^2+x-1$.`,
        r`**Raízes do quociente:** $\Delta=1+8=9$, $x=\frac{-1\pm3}4$: $\frac12$ e $-1$.`,
      ],
      pitfalls: [
        r`Esquecer os candidatos fracionários ($\pm\frac12$).`,
        r`Errar o Briot-Ruffini: multiplique pela raiz e **some** com o próximo coeficiente.`,
      ],
      takeaway: r`**Raízes de polinômio de grau 3:** (1) liste os candidatos $\frac pq$; (2) teste até achar um; (3) divida por $(x-\text{raiz})$; (4) resolva o 2º grau que sobra.`,
    },
    "2.1": {
      check: r`As raízes de $x^3-4x^2+x+6$`,
      steps: [
        r`**Relações de Girard para $x^3+bx^2+cx+d$:** soma das raízes $=-b$, produto $=-d$. Aqui: soma $=4$ e produto $=-6$.`,
        r`**Candidatos inteiros:** divisores de $6$. Teste: $P(-1)=-1-4-1+6=0$ ✓.`,
        r`**Divida por $x+1$:** sobra $x^2-5x+6=(x-2)(x-3)$. Raízes $2$ e $3$.`,
        r`**Confira com Girard:** $-1+2+3=4$ ✓ e $(-1)\cdot2\cdot3=-6$ ✓.`,
      ],
      pitfalls: [
        r`Errar os sinais de Girard: a soma é $-\frac ba$ e o produto (grau 3) é $-\frac da$.`,
      ],
      takeaway: r`**Girard serve para conferir ou para achar as raízes quando há informação extra.** Grau 3: $r_1+r_2+r_3=-\frac ba$, $r_1r_2+r_1r_3+r_2r_3=\frac ca$, $r_1r_2r_3=-\frac da$.`,
    },
    "3.0": {
      check: r`$P(1)=3$ e $P(2)=5$`,
      steps: [
        r`**Algoritmo da divisão:** $P(x)=(x-1)(x-2)\,Q(x)+R(x)$. O resto tem grau **menor** que o divisor (grau 2), então $R(x)=ax+b$.`,
        r`**Truque: calcule em $x=1$ e $x=2$**, onde o divisor zera e o $Q$ desconhecido some. $P(1)=0+R(1)=a+b$ e $P(2)=0+R(2)=2a+b$.`,
        r`**Sistema:** $a+b=3$ e $2a+b=5$. Subtraindo: $a=2$; então $b=1$.`,
        r`**Resto:** $R(x)=2x+1$.`,
      ],
      pitfalls: [
        r`Achar que o resto é um número: com divisor de grau 2, o resto pode ter grau 1.`,
        r`Tentar descobrir $P(x)$: não precisa (e não dá).`,
      ],
      takeaway: r`**Resto da divisão por $(x-a)(x-b)$:** escreva $R=cx+d$ e use $P(a)=R(a)$, $P(b)=R(b)$. É o teorema do resto generalizado.`,
    },
  },

  "funcoes-modular-exponencial-log": {
    "2.0": {
      check: r`Resolva $|x-2|=2x+1$`,
      steps: [
        r`**O módulo muda de fórmula onde o de dentro zera** ($x=2$). Separe em dois casos.`,
        r`**Caso $x\ge2$:** $|x-2|=x-2$. Equação: $x-2=2x+1\Rightarrow x=-3$. Mas $-3$ não satisfaz $x\ge2$: **descarte**.`,
        r`**Caso $x<2$:** $|x-2|=2-x$. Equação: $2-x=2x+1\Rightarrow x=\frac13$. E $\frac13<2$ ✓.`,
        r`**Conferência:** $\left|\frac13-2\right|=\frac53$ e $2\cdot\frac13+1=\frac53$ ✓.`,
      ],
      pitfalls: [
        r`Aceitar $x=-3$ sem checar o caso. Testando: $|-5|=5$ e $2(-3)+1=-5$. Não serve.`,
        r`Esquecer que o lado direito $2x+1$ também precisa ser $\ge0$ (um módulo nunca é negativo).`,
      ],
      takeaway: r`**Equação modular:** divida em casos pelo zero de dentro do módulo, resolva cada um e **descarte** as soluções fora do caso. Sempre confira na equação original.`,
    },
    "2.1": {
      check: r`Quantas soluções tem $|x^2-4|=3$`,
      steps: [
        r`**$|A|=3$ significa $A=3$ ou $A=-3$.**`,
        r`**$x^2-4=3$:** $x^2=7$, $x=\pm\sqrt7$ (duas soluções).`,
        r`**$x^2-4=-3$:** $x^2=1$, $x=\pm1$ (duas soluções).`,
        r`**Total:** $4$. No gráfico: $y=|x^2-4|$ tem forma de "W"; a reta $y=3$ fica abaixo do pico do meio ($y=4$) e corta o W em quatro pontos.`,
      ],
      pitfalls: [
        r`Considerar só $x^2-4=3$.`,
      ],
      takeaway: r`**$|A|=k$ com $k>0$:** dois casos, $A=k$ e $A=-k$. O gráfico ajuda a contar soluções sem conta.`,
    },
    "3.0": {
      check: r`Para quais $x$ vale $\log_2x>\log_4x$`,
      steps: [
        r`**Domínio:** os dois logaritmos pedem $x>0$.`,
        r`**Mesma base:** mudança de base, $\log_4x=\frac{\log_2x}{\log_24}=\frac{\log_2x}2$.`,
        r`**Chame $u=\log_2x$:** $u>\frac u2\iff\frac u2>0\iff u>0$.`,
        r`**Volte para $x$:** $\log_2x>0\iff x>2^0=1$ (base $2>1$, o sentido se mantém).`,
      ],
      pitfalls: [
        r`Dividir por $\log_2x$ sem saber o sinal dele.`,
        r`Esquecer o domínio.`,
      ],
      takeaway: r`**Logaritmos com bases diferentes:** passe tudo para a mesma base com $\log_bx=\frac{\log_ax}{\log_ab}$. Depois trate o log como uma variável.`,
    },
  },

  inequacoes: {
    "2.0": {
      check: r`Resolva $\left(\dfrac12\right)^x>8$`,
      steps: [
        r`**Mesma base dos dois lados:** $8=2^3=\left(\frac12\right)^{-3}$.`,
        r`**A base $\frac12$ é menor que $1$**, então $\left(\frac12\right)^x$ é **decrescente**: quanto maior o expoente, menor o valor. Comparar os expoentes **inverte** o sentido.`,
        r`**Então:** $\left(\frac12\right)^x>\left(\frac12\right)^{-3}\iff x<-3$.`,
        r`**Conferindo:** $x=-4$ dá $2^4=16>8$ ✓; $x=0$ dá $1$, que não é $>8$ ✓.`,
      ],
      pitfalls: [
        r`Manter o sentido e responder $x>-3$.`,
      ],
      takeaway: r`**Inequação exponencial:** iguale as bases e compare os expoentes. Base $>1$: mantém o sentido. Base entre $0$ e $1$: inverte.`,
    },
    "2.1": {
      check: r`Resolva $\dfrac{x^2-4}{x}\le0$`,
      steps: [
        r`**Nunca multiplique pelo $x$ de baixo** (você não sabe o sinal). Faça o **quadro de sinais**.`,
        r`**Pontos críticos:** numerador zera em $x=\pm2$; denominador zera em $x=0$ (que fica fora da resposta).`,
        r`**Sinais em cada intervalo:** $x<-2$ (teste $-3$): $\frac{5}{-3}<0$. $-2<x<0$ ($-1$): $\frac{-3}{-1}>0$. $0<x<2$ ($1$): $\frac{-3}{1}<0$. $x>2$ ($3$): $\frac53>0$.`,
        r`**Pegue onde é $\le0$:** $x<-2$ e $0<x<2$, mais os zeros $x=\pm2$ (onde vale $0$). O $x=0$ nunca entra.`,
      ],
      pitfalls: [
        r`Multiplicar por $x$ dos dois lados.`,
        r`Incluir $x=0$ (bolinha fechada).`,
      ],
      takeaway: r`**Inequação com fração:** zeros de cima (podem entrar se for $\le$ ou $\ge$) e de baixo (nunca entram), quadro de sinais, escolha os intervalos.`,
    },
    "3.0": {
      check: r`Resolva $\log_{1/3}(x-1)>-2$`,
      steps: [
        r`**Domínio primeiro:** $x-1>0$, ou seja, $x>1$.`,
        r`**Escreva $-2$ como log na mesma base:** $\log_{1/3}9=-2$, porque $\left(\frac13\right)^{-2}=9$.`,
        r`**Base $\frac13<1$: o log é decrescente**, e o sentido inverte: $\log_{1/3}(x-1)>\log_{1/3}9\iff x-1<9\iff x<10$.`,
        r`**Junte com o domínio:** $1<x<10$.`,
      ],
      pitfalls: [
        r`Esquecer o domínio e responder $x<10$.`,
        r`Não inverter o sentido.`,
      ],
      takeaway: r`**Inequação logarítmica:** (1) domínio; (2) mesma base; (3) compare os argumentos (inverte se a base for menor que $1$); (4) intersecte com o domínio.`,
    },
  },

  trigonometria: {
    "2.0": {
      check: r`Mostre que $\sec^2x-\tg^2x=1$`,
      steps: [
        r`**Estratégia para identidades:** escreva tudo com seno e cosseno.`,
        r`**Substitua:** $\sec^2x=\frac1{\cos^2x}$ e $\tg^2x=\frac{\sen^2x}{\cos^2x}$.`,
        r`**Mesmo denominador:** $\frac{1-\sen^2x}{\cos^2x}$.`,
        r`**Relação fundamental:** $1-\sen^2x=\cos^2x$. Fica $\frac{\cos^2x}{\cos^2x}=1$ (onde $\cos x\ne0$).`,
      ],
      pitfalls: [
        r`Partir dos dois lados ao mesmo tempo e "provar" passando termos: transforme um lado até chegar no outro.`,
      ],
      takeaway: r`**Identidades trigonométricas:** reduza a seno e cosseno, junte numa fração só e use $\sen^2+\cos^2=1$. Dividindo essa por $\cos^2$ sai $1+\tg^2=\sec^2$.`,
    },
    "2.1": {
      check: r`Se $\tg x=\dfrac12$`,
      steps: [
        r`**Fórmula da tangente da soma:** $\tg(a+b)=\frac{\tg a+\tg b}{1-\tg a\tg b}$.`,
        r`**Com $a=\frac\pi4$ ($\tg=1$) e $\tg x=\frac12$:** $\frac{1+\frac12}{1-1\cdot\frac12}=\frac{3/2}{1/2}=3$.`,
      ],
      pitfalls: [
        r`Somar as tangentes: $\tg(a+b)\ne\tg a+\tg b$.`,
        r`Trocar o sinal do denominador: na soma é $1-\tg a\tg b$.`,
      ],
      takeaway: r`**Soma de arcos:** $\sen(a\pm b)=\sen a\cos b\pm\cos a\sen b$; $\cos(a\pm b)=\cos a\cos b\mp\sen a\sen b$; $\tg(a\pm b)=\frac{\tg a\pm\tg b}{1\mp\tg a\tg b}$.`,
    },
    "2.2": {
      check: r`Se $\sen x=\dfrac13$, calcule $\cos 2x$`,
      steps: [
        r`**Três versões de $\cos2x$:** $\cos^2x-\sen^2x$, $2\cos^2x-1$ e $1-2\sen^2x$. Escolha a que usa o que você tem: só o seno.`,
        r`**Conta:** $1-2\left(\frac13\right)^2=1-\frac29=\frac79$.`,
        r`**Vantagem:** não precisa saber o sinal do cosseno (que o enunciado não dá).`,
      ],
      pitfalls: [
        r`Calcular $\cos x$ e se perder no sinal (não sabemos o quadrante).`,
      ],
      takeaway: r`**Arco duplo:** $\cos2x=1-2\sen^2x=2\cos^2x-1$; escolha a forma que usa o dado do problema.`,
    },
    "3.0": {
      check: r`Mostre que $\sen3x=3\sen x-4\sen^3x$`,
      steps: [
        r`**Escreva $3x=2x+x$** e use a soma de arcos: $\sen(2x+x)=\sen2x\cos x+\cos2x\sen x$.`,
        r`**Arco duplo:** $\sen2x=2\sen x\cos x$ e (para ficar tudo em seno) $\cos2x=1-2\sen^2x$.`,
        r`**Substituindo:** $2\sen x\cos^2x+(1-2\sen^2x)\sen x$.`,
        r`**Troque $\cos^2x=1-\sen^2x$:** $2\sen x(1-\sen^2x)+\sen x-2\sen^3x=2\sen x-2\sen^3x+\sen x-2\sen^3x$.`,
        r`**Junte:** $3\sen x-4\sen^3x$ ✓.`,
      ],
      pitfalls: [
        r`Escrever $\sen3x=3\sen x$.`,
        r`Deixar $\cos^2x$ no fim: o objetivo é tudo em seno.`,
      ],
      takeaway: r`**Arco triplo:** quebre em $2x+x$, use soma e arco duplo, e elimine o cosseno com $\cos^2=1-\sen^2$.`,
    },
    "3.1": {
      check: r`Calcule $\sen15^\circ\cos15^\circ`,
      steps: [
        r`**Reconheça metade do arco duplo:** $\sen2a=2\sen a\cos a$, então $\sen a\cos a=\frac12\sen2a$.`,
        r`**Com $a=15^\circ$:** $\frac12\sen30^\circ=\frac12\cdot\frac12=\frac14$.`,
      ],
      pitfalls: [
        r`Calcular $\sen15^\circ$ e $\cos15^\circ$ separadamente: dá certo, mas é muito mais longo.`,
      ],
      takeaway: r`**Produto $\sen a\cos a$ → $\frac12\sen2a$.** Sempre procure um arco duplo escondido.`,
    },
    "3.2": {
      check: r`Simplifique $\dfrac{\sen x+\sen3x}`,
      steps: [
        r`**Ideia:** $x$ e $3x$ são simétricos em torno de $2x$: $x=2x-x$ e $3x=2x+x$.`,
        r`**Numerador:** $\sen(2x+x)+\sen(2x-x)$. Abrindo as duas, os termos $\cos2x\sen x$ se cancelam e sobra $2\sen2x\cos x$.`,
        r`**Denominador:** $\cos(2x+x)+\cos(2x-x)$. Os termos $\sen2x\sen x$ se cancelam e sobra $2\cos2x\cos x$.`,
        r`**Divida:** $\frac{2\sen2x\cos x}{2\cos2x\cos x}=\frac{\sen2x}{\cos2x}=\tg2x$.`,
      ],
      pitfalls: [
        r`Cortar $\sen$ com $\cos$ ou somar os ângulos dentro ($\sen x+\sen3x\ne\sen4x$).`,
      ],
      takeaway: r`**Soma de senos ou cossenos de arcos diferentes:** escreva os dois como (média) $\pm$ (meia diferença) e abra. É a fórmula de prostaférese: $\sen p+\sen q=2\sen\frac{p+q}2\cos\frac{p-q}2$.`,
    },
  },

  equacoes: {
    "2.0": {
      check: r`Resolva $e^{2x}-3e^x+2=0$`,
      steps: [
        r`**Perceba o quadrado escondido:** $e^{2x}=(e^x)^2$. Com $u=e^x$, a equação vira $u^2-3u+2=0$.`,
        r`**Resolva em $u$:** $(u-1)(u-2)=0$, então $u=1$ ou $u=2$.`,
        r`**Volte para $x$:** $e^x=1\Rightarrow x=0$; $e^x=2\Rightarrow x=\ln2$.`,
        r`**Atenção:** se aparecesse $u$ negativo, ele seria descartado, porque $e^x>0$ sempre.`,
      ],
      pitfalls: [
        r`Esquecer de voltar de $u$ para $x$ e responder $1$ e $2$.`,
      ],
      takeaway: r`**Equação "quadrática disfarçada":** se aparece $a^{2x}$ e $a^x$, chame $u=a^x$. Resolva, descarte $u\le0$ e volte com logaritmo.`,
    },
    "2.1": {
      check: r`Resolva $(\log_2x)^2-3\log_2x+2=0$`,
      steps: [
        r`**Domínio:** $x>0$.`,
        r`**Troca:** $u=\log_2x$. Fica $u^2-3u+2=0$, com $u=1$ ou $u=2$.`,
        r`**Volte:** $\log_2x=1\Rightarrow x=2$; $\log_2x=2\Rightarrow x=4$. Os dois são positivos ✓.`,
      ],
      pitfalls: [
        r`Confundir $(\log_2x)^2$ com $\log_2(x^2)=2\log_2x$.`,
      ],
      takeaway: r`**Log ao quadrado → troca $u=\log x$.** Para voltar: $\log_bx=u\iff x=b^u$.`,
    },
    "2.2": {
      check: r`Resolva $2\sen^2x+3\cos x-3=0$`,
      steps: [
        r`**Duas funções diferentes (seno e cosseno): fique com uma só.** Troque $\sen^2x=1-\cos^2x$.`,
        r`**Equação em $\cos x$:** $2-2\cos^2x+3\cos x-3=0\iff2\cos^2x-3\cos x+1=0$.`,
        r`**Com $u=\cos x$:** $2u^2-3u+1=0$, raízes $u=1$ e $u=\frac12$.`,
        r`**Ângulos em $[0,2\pi]$:** $\cos x=1$ em $x=0$ e $x=2\pi$; $\cos x=\frac12$ em $x=\frac\pi3$ e $x=\frac{5\pi}3$.`,
      ],
      pitfalls: [
        r`Esquecer $x=2\pi$ (o intervalo é fechado).`,
        r`Esquecer o ângulo do 4º quadrante ($\frac{5\pi}3$).`,
      ],
      takeaway: r`**Equação trigonométrica com $\sen^2$ e $\cos$:** troque $\sen^2=1-\cos^2$ (ou vice-versa), resolva o 2º grau e ache **todos** os ângulos do intervalo no círculo.`,
    },
    "3.0": {
      check: r`Resolva $\sen2x=\cos x$`,
      steps: [
        r`**Abra o arco duplo:** $2\sen x\cos x=\cos x$.`,
        r`**Passe tudo para um lado e fatore:** $\cos x(2\sen x-1)=0$. **Não divida por $\cos x$**: ele pode ser zero, e você perderia soluções.`,
        r`**Primeiro fator:** $\cos x=0$ em $x=\frac\pi2$ e $\frac{3\pi}2$.`,
        r`**Segundo fator:** $\sen x=\frac12$ em $x=\frac\pi6$ e $\frac{5\pi}6$.`,
      ],
      pitfalls: [
        r`Dividir por $\cos x$ e perder $\frac\pi2$ e $\frac{3\pi}2$.`,
      ],
      takeaway: r`**Nunca divida por uma expressão que pode ser zero:** coloque em evidência e use "produto $=0$ ⟹ algum fator $=0$".`,
    },
    "3.1": {
      check: r`Resolva $3^x=2^{x+1}$`,
      steps: [
        r`**Bases diferentes que não se igualam → logaritmo dos dois lados.** $\ln3^x=\ln2^{x+1}$.`,
        r`**Desça os expoentes:** $x\ln3=(x+1)\ln2=x\ln2+\ln2$.`,
        r`**Isole $x$:** $x\ln3-x\ln2=\ln2\Rightarrow x(\ln3-\ln2)=\ln2\Rightarrow x=\frac{\ln2}{\ln3-\ln2}=\frac{\ln2}{\ln\frac32}\approx1{,}71$.`,
      ],
      pitfalls: [
        r`Esquecer de distribuir o $\ln2$ no $(x+1)$.`,
      ],
      takeaway: r`**$a^{f(x)}=b^{g(x)}$ com bases diferentes:** aplique $\ln$, use $\ln a^k=k\ln a$ e resolva a equação do 1º grau que aparece.`,
    },
    "3.2": {
      check: r`Resolva $\sen x+\cos x=1$`,
      steps: [
        r`**Junte seno e cosseno numa função só:** $\sen x+\cos x=\sqrt2\sen\left(x+\frac\pi4\right)$. (Abra o lado direito para conferir: $\sqrt2\left(\sen x\cdot\frac{\sqrt2}2+\cos x\cdot\frac{\sqrt2}2\right)$.)`,
        r`**A equação vira** $\sen\left(x+\frac\pi4\right)=\frac{\sqrt2}2$.`,
        r`**Ângulos com seno $\frac{\sqrt2}2$:** $\frac\pi4$ e $\frac{3\pi}4$ (mais voltas). Então $x+\frac\pi4=\frac\pi4$ ou $x+\frac\pi4=\frac{3\pi}4$.`,
        r`**Soluções:** $x=0$ ou $x=\frac\pi2$. Somando $2\pi$ sairia do intervalo $[0,2\pi)$.`,
        r`**Conferência:** $\sen0+\cos0=1$ ✓ e $\sen\frac\pi2+\cos\frac\pi2=1$ ✓.`,
      ],
      pitfalls: [
        r`Elevar ao quadrado: cria soluções falsas (como $x=\pi$, onde a soma dá $-1$).`,
      ],
      takeaway: r`**$a\sen x+b\cos x$ → $R\sen(x+\varphi)$**, com $R=\sqrt{a^2+b^2}$. Assim a equação vira uma de seno só.`,
    },
  },

  "funcoes-trigonometricas": {
    "2.0": {
      check: r`Qual é o domínio de $f(x)=\sqrt{\sen x}$`,
      steps: [
        r`**Raiz quadrada exige o de dentro $\ge0$:** $\sen x\ge0$.`,
        r`**No círculo:** o seno é a coordenada $y$. Ele é $\ge0$ na metade de cima, $0\le x\le\pi$.`,
        r`**O ponto $2\pi$:** lá $\sen2\pi=0$, que também serve. Entre $\pi$ e $2\pi$ (exclusive) o seno é negativo.`,
        r`**Domínio:** $[0,\pi]\cup\{2\pi\}$.`,
      ],
      pitfalls: [
        r`Esquecer o ponto isolado $2\pi$.`,
      ],
      takeaway: r`**Domínio com raiz:** o de dentro $\ge0$. Para seno e cosseno, resolva no círculo trigonométrico e confira as pontas do intervalo.`,
    },
    "2.1": {
      check: r`Calcule $\tg\left(\arccos\dfrac13\right)$`,
      steps: [
        r`**Dê nome ao ângulo:** $\theta=\arccos\frac13$, ou seja, $\cos\theta=\frac13$ com $\theta\in[0,\pi]$. Como o cosseno é positivo, $\theta$ está no 1º quadrante.`,
        r`**Ache o seno:** $\sen\theta=\sqrt{1-\frac19}=\sqrt{\frac89}=\frac{2\sqrt2}3$ (positivo no 1º quadrante).`,
        r`**Tangente:** $\frac{\sen\theta}{\cos\theta}=\frac{2\sqrt2/3}{1/3}=2\sqrt2$.`,
        r`**Pelo triângulo:** cateto adjacente $1$, hipotenusa $3$, oposto $\sqrt{9-1}=2\sqrt2$.`,
      ],
      pitfalls: [
        r`Escolher o sinal errado do seno: o $\arccos$ devolve ângulos em $[0,\pi]$, onde o seno é $\ge0$.`,
      ],
      takeaway: r`**Função trig de uma inversa:** chame a inversa de $\theta$, desenhe o triângulo retângulo e leia o que se pede. Cuide do quadrante.`,
    },
    "2.2": {
      check: r`Qual é a imagem de $f(x)=\sen x+\cos x$`,
      steps: [
        r`**Escreva como uma senoide só:** $\sen x+\cos x=\sqrt2\sen\left(x+\frac\pi4\right)$.`,
        r`**O seno vai de $-1$ a $1$**, então multiplicado por $\sqrt2$ vai de $-\sqrt2$ a $\sqrt2$.`,
      ],
      pitfalls: [
        r`Somar as imagens: $[-1,1]+[-1,1]=[-2,2]$ está errado, porque seno e cosseno não chegam a $1$ no mesmo $x$.`,
      ],
      takeaway: r`**Imagem de $a\sen x+b\cos x$:** $\left[-\sqrt{a^2+b^2},\sqrt{a^2+b^2}\right]$.`,
    },
    "3.0": {
      check: r`A altura da maré num porto`,
      steps: [
        r`**Período de $\cos(kt)$:** $\frac{2\pi}k$. Com $k=\frac\pi6$: $\frac{2\pi}{\pi/6}=12$ h.`,
        r`**Máximo e mínimo:** o cosseno vai de $-1$ a $1$, então $h$ vai de $2-1{,}5=0{,}5$ m a $2+1{,}5=3{,}5$ m. Máximo em $t=0$ ($\cos0=1$), mínimo em $t=6$ ($\cos\pi=-1$).`,
        r`**Quando $h=2{,}75$:** $1{,}5\cos\left(\frac{\pi t}6\right)=0{,}75\Rightarrow\cos\left(\frac{\pi t}6\right)=\frac12$.`,
        r`**Primeira vez:** o menor ângulo positivo com cosseno $\frac12$ é $\frac\pi3$. Então $\frac{\pi t}6=\frac\pi3\Rightarrow t=2$ h.`,
      ],
      pitfalls: [
        r`Achar o período como $\frac\pi6$ ou $6$.`,
        r`Esquecer de somar o $2$ (o "nível médio") no máximo e no mínimo.`,
      ],
      takeaway: r`**$A+B\cos(kt)$:** nível médio $A$, amplitude $|B|$, período $\frac{2\pi}k$. Para "quando vale tanto", isole o cosseno e use o círculo.`,
    },
    "3.1": {
      check: r`Calcule $\operatorname{arcsen}\left(\sen`,
      steps: [
        r`**Cuidado: $\operatorname{arcsen}(\sen a)$ nem sempre é $a$.** O arcsen só devolve ângulos em $\left[-\frac\pi2,\frac\pi2\right]$.`,
        r`**Calcule o de dentro:** $\sen\frac{5\pi}6=\frac12$.`,
        r`**Que ângulo de $\left[-\frac\pi2,\frac\pi2\right]$ tem seno $\frac12$?** $\frac\pi6$.`,
      ],
      pitfalls: [
        r`Responder $\frac{5\pi}6$, que está fora da imagem do arcsen.`,
      ],
      takeaway: r`**Inversa da inversa:** $\operatorname{arcsen}(\sen a)=a$ só se $a\in\left[-\frac\pi2,\frac\pi2\right]$; $\arccos(\cos a)=a$ só se $a\in[0,\pi]$. Fora disso, calcule o de dentro primeiro.`,
    },
    "3.2": {
      check: r`Mostre que $\operatorname{arctg}\dfrac12`,
      steps: [
        r`**Nomes:** $a=\operatorname{arctg}\frac12$ e $b=\operatorname{arctg}\frac13$, ou seja, $\tg a=\frac12$ e $\tg b=\frac13$.`,
        r`**Tangente da soma:** $\tg(a+b)=\frac{\frac12+\frac13}{1-\frac12\cdot\frac13}=\frac{5/6}{5/6}=1$.`,
        r`**Isso basta? Quase.** Muitos ângulos têm tangente $1$ ($\frac\pi4$, $\frac{5\pi}4$...). Precisamos localizar $a+b$.`,
        r`**Localizando:** $\frac12$ e $\frac13$ estão entre $0$ e $1$, então $a$ e $b$ estão entre $0$ e $\frac\pi4$. A soma está entre $0$ e $\frac\pi2$, onde a única tangente $1$ é em $\frac\pi4$.`,
      ],
      pitfalls: [
        r`Parar em "$\tg(a+b)=1$" sem localizar o ângulo.`,
      ],
      takeaway: r`**Soma de arcotangentes:** calcule a tangente da soma e depois **localize** o ângulo para escolher o valor certo.`,
    },
  },
};
