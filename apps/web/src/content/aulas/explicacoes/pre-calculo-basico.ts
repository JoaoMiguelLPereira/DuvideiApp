import type { LessonNotes } from "./types";

/**
 * Pré-Cálculo (UFRJ): explicações completas dos níveis "Aquecimento" (0) e
 * "Fixação" (1). Os níveis 2 e 3 ficam em `pre-calculo.ts`.
 */
const r = String.raw;

export const preCalculoBasicoNotes: LessonNotes = {
  "numeros-decimais-e-fracoes": {
    "0.0": {
      check: r`Calcule $\dfrac34-\dfrac25$.`,
      steps: [
        r`**Só dá para somar ou subtrair frações com o mesmo denominador.** O menor denominador comum de $4$ e $5$ é $20$ (MMC).`,
        r`**Reescreva cada fração com denominador $20$:** $\frac34=\frac{3\cdot5}{4\cdot5}=\frac{15}{20}$ e $\frac25=\frac{2\cdot4}{5\cdot4}=\frac{8}{20}$.`,
        r`**Subtraia os numeradores:** $\frac{15-8}{20}=\frac7{20}$. Não dá para simplificar ($7$ é primo e não divide $20$).`,
      ],
      pitfalls: [r`Subtrair em cima e embaixo: $\frac{3-2}{4-5}$ não faz sentido.`],
      takeaway: r`**Soma/subtração de frações:** iguale os denominadores (MMC) e opere só nos numeradores.`,
    },
    "0.1": {
      check: r`Calcule $\dfrac23\cdot\dfrac98\div\dfrac34$.`,
      steps: [
        r`**Multiplicação:** numerador com numerador, denominador com denominador. Simplifique antes: $\frac23\cdot\frac98=\frac{2\cdot9}{3\cdot8}=\frac{18}{24}=\frac34$.`,
        r`**Dividir é multiplicar pela inversa:** $\frac34\div\frac34=\frac34\cdot\frac43=1$.`,
        r`**Faz sentido:** qualquer número (não nulo) dividido por ele mesmo dá $1$.`,
      ],
      pitfalls: [r`Inverter a fração errada: inverte-se só a que está **depois** do sinal de divisão.`],
      takeaway: r`**Divisão de frações:** mantenha a primeira e multiplique pela inversa da segunda.`,
    },
    "1.0": {
      check: r`Escreva $0{,}1666\ldots$ como fração.`,
      steps: [
        r`**Chame o número de $x$.** A ideia é achar dois múltiplos de $x$ com a **mesma parte que se repete** depois da vírgula, para que ela suma na subtração.`,
        r`**O $1$ não repete, o $6$ sim.** $10x=1{,}666\ldots$ e $100x=16{,}666\ldots$ têm a mesma cauda $0{,}666\ldots$`,
        r`**Subtraia:** $100x-10x=16-1$, ou seja, $90x=15$, e $x=\frac{15}{90}=\frac16$.`,
        r`**Confira:** $1\div6=0{,}1666\ldots$ ✓.`,
      ],
      pitfalls: [r`Usar $x$ e $10x$: as caudas ficam $0{,}1666\ldots$ e $0{,}666\ldots$, diferentes, e nada some.`],
      takeaway: r`**Dízima periódica:** multiplique por potências de $10$ até ter duas versões com a mesma parte repetida, e subtraia.`,
    },
    "1.1": {
      check: r`Coloque em ordem crescente`,
      steps: [
        r`**Para comparar, coloque tudo no mesmo formato.** Decimal é o mais fácil aqui.`,
        r`**Converta:** $\frac35=0{,}6$; $\frac7{12}=0{,}58333\ldots$ (divida $7$ por $12$).`,
        r`**Compare casa a casa:** $0{,}580<0{,}583\ldots<0{,}600$.`,
        r`**Ordem:** $0{,}58<\frac7{12}<\frac35$.`,
      ],
      pitfalls: [r`Achar que $\frac7{12}$ é maior que $\frac35$ porque "tem números maiores".`],
      takeaway: r`**Comparar frações e decimais:** passe tudo para decimal (ou para o mesmo denominador).`,
    },
  },

  algebra: {
    "0.0": {
      check: r`Simplifique $\dfrac{2^5\cdot 2^{-3}}{2^{-1}}`,
      steps: [
        r`**Mesma base:** multiplicar soma expoentes; dividir subtrai.`,
        r`**Em cima:** $2^5\cdot2^{-3}=2^{5+(-3)}=2^2$.`,
        r`**Divida por $2^{-1}$:** $2^{2-(-1)}=2^3=8$.`,
      ],
      pitfalls: [r`Errar o sinal em $2-(-1)$: menos com menos dá mais, resultado $3$.`],
      takeaway: r`**Propriedades:** $a^m\cdot a^n=a^{m+n}$, $\frac{a^m}{a^n}=a^{m-n}$, $a^{-n}=\frac1{a^n}$.`,
    },
    "0.1": {
      check: r`Calcule $27^{2/3}+16^{-1/2}$.`,
      steps: [
        r`**Expoente fracionário $\frac mn$:** raiz de índice $n$, elevada a $m$. É mais fácil tirar a raiz primeiro (números menores).`,
        r`**$27^{2/3}$:** $\sqrt[3]{27}=3$, e $3^2=9$.`,
        r`**$16^{-1/2}$:** o sinal negativo inverte: $\frac1{16^{1/2}}=\frac1{\sqrt{16}}=\frac14$.`,
        r`**Some:** $9+\frac14=\frac{36+1}4=\frac{37}4$.`,
      ],
      pitfalls: [r`Achar que expoente negativo deixa o número negativo: ele só inverte.`],
      takeaway: r`**$a^{m/n}=(\sqrt[n]a)^m$** e **$a^{-k}=\frac1{a^k}$**.`,
    },
    "0.2": {
      check: r`Desenvolva $(2x-3)^2$.`,
      steps: [
        r`**Produto notável:** $(a-b)^2=a^2-2ab+b^2$, com $a=2x$ e $b=3$.`,
        r`**Termo a termo:** $a^2=4x^2$; $2ab=2\cdot2x\cdot3=12x$; $b^2=9$.`,
        r`**Resultado:** $4x^2-12x+9$.`,
      ],
      pitfalls: [
        r`Escrever $(2x-3)^2=4x^2-9$, esquecendo o termo do meio.`,
        r`Esquecer de elevar o $2$: $(2x)^2=4x^2$, não $2x^2$.`,
      ],
      takeaway: r`**Quadrado da diferença:** "o primeiro ao quadrado, menos duas vezes o primeiro pelo segundo, mais o segundo ao quadrado".`,
    },
    "0.3": {
      check: r`Fatore $x^2-5x+6$.`,
      steps: [
        r`**Trinômio $x^2+bx+c$:** procure dois números com **soma $-b$** (as raízes) e **produto $c$**. Aqui, soma $5$ e produto $6$.`,
        r`**Pares com produto $6$:** $1\cdot6$ (soma $7$), $2\cdot3$ (soma $5$) ✓.`,
        r`**Fatoração:** $(x-2)(x-3)$. Confira multiplicando: $x^2-3x-2x+6$ ✓.`,
      ],
      pitfalls: [r`Escrever $(x+2)(x+3)$: as raízes são $2$ e $3$, então os fatores são $x-2$ e $x-3$.`],
      takeaway: r`**$x^2-Sx+P=(x-r_1)(x-r_2)$**, com $r_1+r_2=S$ e $r_1r_2=P$.`,
    },
    "1.0": {
      check: r`Simplifique $\dfrac{x^2-9}{x^2+6x+9}`,
      steps: [
        r`**Só se cancela fator (multiplicando), nunca parcela.** Então fatore em cima e embaixo.`,
        r`**Em cima, diferença de quadrados:** $x^2-9=(x-3)(x+3)$.`,
        r`**Embaixo, quadrado perfeito:** $x^2+6x+9=(x+3)^2$.`,
        r`**Cancele um $(x+3)$:** $\frac{x-3}{x+3}$, valendo para $x\ne-3$ (onde a original não existe).`,
      ],
      pitfalls: [r`"Cortar" o $x^2$ de cima com o de baixo: são parcelas, não fatores.`],
      takeaway: r`**Simplificar fração algébrica:** fatore tudo e cancele fatores iguais. Anote o que o domínio exclui.`,
    },
    "1.1": {
      check: r`Racionalize $\dfrac{4}{3-\sqrt5}`,
      steps: [
        r`**Objetivo:** tirar a raiz do denominador. Multiplique em cima e embaixo pelo **conjugado** $3+\sqrt5$.`,
        r`**Embaixo:** $(3-\sqrt5)(3+\sqrt5)=9-5=4$ (diferença de quadrados, a raiz some).`,
        r`**Em cima:** $4(3+\sqrt5)$.`,
        r`**Simplifique:** $\frac{4(3+\sqrt5)}4=3+\sqrt5$.`,
      ],
      pitfalls: [r`Multiplicar só por $\sqrt5$: embaixo fica $3\sqrt5-5$, ainda com raiz.`],
      takeaway: r`**Denominador $a\pm\sqrt b$:** multiplique pelo conjugado; $(a-\sqrt b)(a+\sqrt b)=a^2-b$.`,
    },
    "1.2": {
      check: r`Simplifique $\dfrac{\frac1x-\frac1y}{x-y}`,
      steps: [
        r`**Junte a fração de cima (MMC $xy$):** $\frac1x-\frac1y=\frac{y-x}{xy}$.`,
        r`**Repare:** $y-x=-(x-y)$. Então em cima temos $\frac{-(x-y)}{xy}$.`,
        r`**Dividir por $x-y$ cancela esse fator:** $\frac{-(x-y)}{xy}\cdot\frac1{x-y}=-\frac1{xy}$.`,
      ],
      pitfalls: [r`Não ver que $y-x$ e $x-y$ são opostos e esquecer o sinal de menos.`],
      takeaway: r`**$b-a=-(a-b)$:** um sinal de menos transforma um fator no outro e permite cancelar.`,
    },
  },

  "porcentagem-e-juros": {
    "0.0": {
      check: r`Quanto é $15\%$ de $240$?`,
      steps: [
        r`**"Por cento" é "dividido por 100":** $15\%=0{,}15$. E "de" vira multiplicação.`,
        r`**Conta:** $0{,}15\cdot240=36$.`,
        r`**Atalho mental:** $10\%$ de $240$ é $24$; $5\%$ é a metade, $12$; somando, $36$.`,
      ],
      pitfalls: [r`Multiplicar por $15$ em vez de $0{,}15$.`],
      takeaway: r`**$p\%$ de $N$ $=\frac p{100}\cdot N$.** Para contas de cabeça, parta de $10\%$.`,
    },
    "0.1": {
      check: r`Um produto passou de $80$ para $92$ reais`,
      steps: [
        r`**Fator de variação = novo ÷ antigo:** $\frac{92}{80}=1{,}15$.`,
        r`**Leia o fator:** $1{,}15=1+0{,}15$, ou seja, aumento de $15\%$.`,
        r`**Outro jeito:** o aumento foi $12$ reais, e $\frac{12}{80}=0{,}15$.`,
      ],
      pitfalls: [r`Dividir pelo valor **novo**: $\frac{12}{92}$ dá cerca de $13\%$, errado. A base é sempre o valor inicial.`],
      takeaway: r`**Variação percentual $=\frac{\text{novo}-\text{antigo}}{\text{antigo}}$.** Fator $>1$ é aumento; $<1$ é desconto.`,
    },
    "1.0": {
      check: r`$2000$ reais a juros simples`,
      steps: [
        r`**Juros simples:** a cada mês rende sempre o mesmo valor, calculado sobre o capital inicial. $J=C\cdot i\cdot n$.`,
        r`**Dados:** $C=2000$, $i=3\%=0{,}03$ ao mês, $n=5$ meses (taxa e tempo na mesma unidade ✓).`,
        r`**Juros:** $2000\cdot0{,}03\cdot5=60\cdot5=300$.`,
        r`**Montante:** $M=C+J=2300$.`,
      ],
      pitfalls: [r`Esquecer de somar o capital para achar o montante.`],
      takeaway: r`**Simples:** $J=Cin$ e $M=C(1+in)$. Taxa e prazo na mesma unidade.`,
    },
    "1.1": {
      check: r`Qual é o montante de $5000$ reais a $2\%$ ao mês, em juros compostos`,
      steps: [
        r`**Juros compostos:** cada mês rende sobre o montante do mês anterior ("juros sobre juros"). $M=C(1+i)^n$.`,
        r`**Substitua:** $M=5000\cdot1{,}02^3$.`,
        r`**Potência:** $1{,}02^2=1{,}0404$; $1{,}0404\cdot1{,}02=1{,}061208$.`,
        r`**Montante:** $5000\cdot1{,}061208=5306{,}04$ reais. (No simples, seria $5300$.)`,
      ],
      pitfalls: [r`Calcular $5000\cdot(1+0{,}02\cdot3)$: isso é juros simples.`],
      takeaway: r`**Compostos:** $M=C(1+i)^n$. Sempre rende um pouco mais que o simples para $n>1$.`,
    },
  },

  "vetores-matrizes-e-sistemas": {
    "0.0": {
      check: r`Com $u=(1,2)$ e $v=(3,-1)$`,
      steps: [
        r`**Soma:** coordenada com coordenada. $u+v=(1+3,\,2+(-1))=(4,1)$.`,
        r`**$2u-v$:** primeiro $2u=(2,4)$; depois $(2-3,\,4-(-1))=(-1,5)$.`,
        r`**Produto escalar:** multiplique coordenadas correspondentes e some. $u\cdot v=1\cdot3+2\cdot(-1)=1$. O resultado é um **número**, não um vetor.`,
      ],
      pitfalls: [r`Errar $4-(-1)$: dá $5$.`],
      takeaway: r`**Vetores:** soma e múltiplo são coordenada a coordenada; $u\cdot v=u_1v_1+u_2v_2$ é um número.`,
    },
    "0.1": {
      check: r`Calcule $\det\begin{pmatrix}2&3\\1&4\end{pmatrix}`,
      steps: [
        r`**Determinante $2\times2$:** diagonal principal menos diagonal secundária, $ad-bc$.`,
        r`**Conta:** $2\cdot4-3\cdot1=8-3=5$.`,
      ],
      pitfalls: [r`Fazer $bc-ad$ (sinal trocado).`],
      takeaway: r`**$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.**`,
    },
    "1.0": {
      check: r`Calcule $AB$ para`,
      steps: [
        r`**Regra:** o elemento da linha $i$, coluna $j$ de $AB$ é a linha $i$ de $A$ "vezes" a coluna $j$ de $B$ (produto escalar).`,
        r`**Linha 1 de $A$ $(1,2)$:** com a coluna 1 de $B$ $(3,1)$: $3+2=5$; com a coluna 2 $(0,2)$: $0+4=4$.`,
        r`**Linha 2 de $A$ $(0,1)$:** com $(3,1)$: $1$; com $(0,2)$: $2$.`,
        r`**Resultado:** $\begin{pmatrix}5&4\\1&2\end{pmatrix}$.`,
      ],
      pitfalls: [r`Multiplicar elemento a elemento ($1\cdot3$, $2\cdot0$...): isso não é produto de matrizes.`],
      takeaway: r`**Produto de matrizes:** linha da primeira $\times$ coluna da segunda. Em geral $AB\ne BA$.`,
    },
    "1.1": {
      check: r`Resolva $x+y+z=6$, $2x-y+z=3$`,
      steps: [
        r`**Estratégia:** eliminar uma variável para cair num sistema $2\times2$. O $z$ aparece com $+$ nas duas primeiras e $-$ na terceira, então somar com a 3ª elimina $z$.`,
        r`**1ª + 3ª:** $2x+3y=8$. **2ª + 3ª:** $3x+y=5$.`,
        r`**Resolva o $2\times2$:** da segunda, $y=5-3x$. Substituindo: $2x+15-9x=8$, então $x=1$ e $y=2$.`,
        r`**Volte numa original:** $1+2+z=6$, $z=3$. Confira nas outras: $2-2+3=3$ ✓ e $1+4-3=2$ ✓.`,
      ],
      pitfalls: [r`Não conferir a solução nas três equações.`],
      takeaway: r`**Sistema $3\times3$:** elimine uma variável combinando equações, resolva o $2\times2$ e volte.`,
    },
  },

  funcoes: {
    "0.0": {
      check: r`Ache a reta que passa por $(-1,5)$ e $(2,-1)$.`,
      steps: [
        r`**Inclinação:** $m=\frac{\Delta y}{\Delta x}=\frac{-1-5}{2-(-1)}=\frac{-6}3=-2$.`,
        r`**Equação ponto-inclinação:** $y-y_0=m(x-x_0)$ com $(-1,5)$: $y-5=-2(x+1)$.`,
        r`**Isole $y$:** $y=-2x-2+5=-2x+3$.`,
        r`**Confira com o outro ponto:** $x=2$: $-4+3=-1$ ✓.`,
      ],
      pitfalls: [r`Misturar a ordem: $\frac{y_2-y_1}{x_2-x_1}$, com os dois na mesma ordem.`],
      takeaway: r`**Reta por dois pontos:** inclinação primeiro, depois $y-y_0=m(x-x_0)$.`,
    },
    "0.1": {
      check: r`Ache o vértice de $y=-x^2+4x+1$.`,
      steps: [
        r`**$x$ do vértice:** $x_v=-\frac b{2a}$, com $a=-1$, $b=4$: $x_v=-\frac4{-2}=2$.`,
        r`**$y$ do vértice:** substitua: $-4+8+1=5$.`,
        r`**Máximo ou mínimo?** $a<0$: parábola para baixo, então o vértice é **máximo**.`,
      ],
      pitfalls: [r`Esquecer o sinal de $a$ no denominador.`],
      takeaway: r`**Vértice:** $x_v=-\frac b{2a}$ e $y_v=f(x_v)$. $a>0$: mínimo; $a<0$: máximo.`,
    },
    "0.2": {
      check: r`Com $f(x)=3x-2$, resolva $f(x)=10$`,
      steps: [
        r`**$f(x)=10$:** $3x-2=10\Rightarrow3x=12\Rightarrow x=4$.`,
        r`**Composição, de dentro para fora:** $f(1)=3-2=1$.`,
        r`**Depois:** $f(f(1))=f(1)=1$. (Coincidência: $1$ é ponto fixo de $f$.)`,
      ],
      pitfalls: [r`Calcular $f(1)\cdot f(1)$: composição não é produto.`],
      takeaway: r`**$f(g(x))$:** calcule o de dentro primeiro e use o resultado como entrada do de fora.`,
    },
    "0.3": {
      check: r`Qual é o domínio de $f(x)=\dfrac{1}{x^2-4}`,
      steps: [
        r`**Fração: o denominador não pode ser zero.**`,
        r`**Quando zera:** $x^2-4=0\Rightarrow x=\pm2$.`,
        r`**Domínio:** $\mathbb R\setminus\{-2,2\}$.`,
      ],
      pitfalls: [r`Esquecer a raiz negativa $x=-2$.`],
      takeaway: r`**Domínio:** tire os zeros de denominadores, exija $\ge0$ dentro de raízes pares e $>0$ dentro de logaritmos.`,
    },
    "1.0": {
      check: r`Encontre a inversa de $f(x)=\dfrac{x+3}{2}`,
      steps: [
        r`**A inversa desfaz $f$.** Escreva $y=\frac{x+3}2$ e isole $x$.`,
        r`**Isole:** $2y=x+3\Rightarrow x=2y-3$.`,
        r`**Troque os nomes:** $f^{-1}(x)=2x-3$.`,
        r`**Confira:** $f^{-1}(f(5))=f^{-1}(4)=5$ ✓.`,
      ],
      pitfalls: [r`Confundir inversa com $\frac1{f(x)}$.`],
      takeaway: r`**Inversa:** isole $x$ em $y=f(x)$ e troque $x\leftrightarrow y$. $f$ "soma 3 e divide por 2"; a inversa "multiplica por 2 e subtrai 3".`,
    },
    "1.1": {
      check: r`Qual é o domínio de $f(x)=\sqrt{x^2-9}`,
      steps: [
        r`**Raiz quadrada: o de dentro precisa ser $\ge0$.** $x^2-9\ge0\Rightarrow x^2\ge9$.`,
        r`**Cuidado:** $x^2\ge9$ **não** é só $x\ge3$. Também vale para $x\le-3$ (por exemplo, $(-4)^2=16$).`,
        r`**Domínio:** $(-\infty,-3]\cup[3,\infty)$.`,
      ],
      pitfalls: [r`Tirar a raiz dos dois lados e escrever $x\ge3$, perdendo os negativos.`],
      takeaway: r`**$x^2\ge a^2$ ⟺ $|x|\ge a$:** $x\le-a$ ou $x\ge a$.`,
    },
    "1.2": {
      check: r`Ache a função quadrática com raízes $1$ e $5$`,
      steps: [
        r`**Forma fatorada:** quem tem raízes $1$ e $5$ é $f(x)=a(x-1)(x-5)$ para algum $a$.`,
        r`**Ache $a$ pelo ponto $(0,10)$:** $f(0)=a(-1)(-5)=5a=10\Rightarrow a=2$.`,
        r`**Expanda:** $2(x^2-6x+5)=2x^2-12x+10$.`,
      ],
      pitfalls: [r`Esquecer o $a$ e responder $(x-1)(x-5)$, que passa por $(0,5)$.`],
      takeaway: r`**Conhece as raízes?** Use $a(x-r_1)(x-r_2)$ e ache $a$ com um ponto extra.`,
    },
  },

  triangulos: {
    "0.0": {
      check: r`Os catetos de um triângulo retângulo medem $6$ e $8$`,
      steps: [
        r`**Pitágoras:** $h^2=c_1^2+c_2^2=36+64=100$.`,
        r`**Hipotenusa:** $h=10$. (É o triângulo $3$-$4$-$5$ dobrado.)`,
      ],
      pitfalls: [r`Somar os catetos sem elevar ao quadrado.`],
      takeaway: r`**Pitágoras:** $h^2=a^2+b^2$. Decore os ternos $3$-$4$-$5$ e $5$-$12$-$13$ e seus múltiplos.`,
    },
    "0.1": {
      check: r`Dois ângulos de um triângulo medem $50^\circ$ e $60^\circ$`,
      steps: [
        r`**A soma dos ângulos internos de um triângulo é $180^\circ$.**`,
        r`**Terceiro:** $180-50-60=70^\circ$.`,
      ],
      pitfalls: [r`Usar $360^\circ$ (que é a soma num quadrilátero).`],
      takeaway: r`**Triângulo:** ângulos somam $180^\circ$.`,
    },
    "0.2": {
      check: r`A hipotenusa de um triângulo retângulo mede $10$ e um ângulo agudo mede $30^\circ$`,
      steps: [
        r`**SOH-CAH:** $\sen=\frac{\text{oposto}}{\text{hipotenusa}}$, $\cos=\frac{\text{adjacente}}{\text{hipotenusa}}$.`,
        r`**Oposto ao $30^\circ$:** $10\sen30^\circ=10\cdot\frac12=5$.`,
        r`**Adjacente:** $10\cos30^\circ=10\cdot\frac{\sqrt3}2=5\sqrt3$.`,
        r`**Confira:** $25+75=100$ ✓.`,
      ],
      pitfalls: [r`Trocar seno e cosseno de $30^\circ$: $\sen30^\circ=\frac12$, $\cos30^\circ=\frac{\sqrt3}2$.`],
      takeaway: r`**Lados a partir da hipotenusa:** oposto $=h\sen\theta$, adjacente $=h\cos\theta$.`,
    },
    "0.3": {
      check: r`Qual é a área de um triângulo de base $6$ e altura $4$?`,
      steps: [
        r`**Área do triângulo:** metade do retângulo de mesma base e altura: $\frac{b\cdot h}2$.`,
        r`**Conta:** $\frac{6\cdot4}2=12$.`,
      ],
      pitfalls: [r`Esquecer de dividir por $2$.`],
      takeaway: r`**Área do triângulo $=\frac{bh}2$**, com $h$ perpendicular à base.`,
    },
    "1.0": {
      check: r`De uma janela a $12$ m de altura`,
      steps: [
        r`**Desenhe:** triângulo retângulo com cateto vertical $12$ (altura da janela) e cateto horizontal $d$ (distância). O ângulo de depressão de $45^\circ$ é igual ao ângulo no chão (alternos internos).`,
        r`**Tangente:** $\tg45^\circ=\frac{12}d$. Como $\tg45^\circ=1$, $d=12$ m.`,
      ],
      pitfalls: [r`Usar seno ou cosseno quando não se conhece a hipotenusa.`],
      takeaway: r`**Dois catetos envolvidos → tangente.** E com $45^\circ$, os catetos são iguais.`,
    },
    "1.1": {
      check: r`Num triângulo, dois lados medem $5$ e $6$, e o ângulo entre eles`,
      steps: [
        r`**Fórmula com dois lados e o ângulo entre eles:** $A=\frac12ab\sen C$. (A altura relativa a $a$ é $b\sen C$.)`,
        r`**Conta:** $\frac12\cdot5\cdot6\cdot\frac12=7{,}5$.`,
      ],
      pitfalls: [r`Usar um ângulo que não está entre os dois lados dados.`],
      takeaway: r`**Área $=\frac12ab\sen C$**, com $C$ o ângulo **entre** $a$ e $b$.`,
    },
    "1.2": {
      check: r`Um triângulo tem lados $3$, $4$ e $5$`,
      steps: [
        r`**Teste de Pitágoras no maior lado:** $3^2+4^2=9+16=25=5^2$ ✓. Logo é retângulo.`,
        r`**O maior ângulo fica oposto ao maior lado:** é o ângulo reto, $90^\circ$.`,
      ],
      pitfalls: [r`Testar Pitágoras com um lado que não é o maior.`],
      takeaway: r`**Recíproca de Pitágoras:** se $a^2+b^2=c^2$ (com $c$ o maior), o triângulo é retângulo. Se $<$, obtusângulo; se $>$, acutângulo.`,
    },
  },

  polinomios: {
    "0.0": {
      check: r`Calcule $P(-1)$ para $P(x)=2x^3-x+5$.`,
      steps: [
        r`**Substitua $x=-1$ com parênteses:** $2(-1)^3-(-1)+5$.`,
        r`**Potência ímpar de negativo é negativa:** $(-1)^3=-1$, então $2(-1)=-2$.`,
        r`**Some:** $-2+1+5=4$.`,
      ],
      pitfalls: [r`Esquecer o parêntese e fazer $-x$ com $x=-1$ como $-1$: é $+1$.`],
      takeaway: r`**Substitua sempre com parênteses**, principalmente com negativos.`,
    },
    "0.1": {
      check: r`Ache o resto de $x^4-3x+1$ por $x-2$.`,
      steps: [
        r`**Teorema do resto:** o resto da divisão de $P(x)$ por $x-a$ é $P(a)$. Não precisa dividir!`,
        r`**Aqui $a=2$:** $P(2)=16-6+1=11$.`,
      ],
      pitfalls: [r`Usar $P(-2)$: o divisor $x-2$ zera em $x=2$.`],
      takeaway: r`**Resto por $x-a$ é $P(a)$.** Se der $0$, $a$ é raiz.`,
    },
    "1.0": {
      check: r`Divida $x^3-6x^2+11x-6$ por $x-1$`,
      steps: [
        r`**$1$ é raiz?** $P(1)=1-6+11-6=0$ ✓. Então dá para dividir por $x-1$ sem resto.`,
        r`**Briot-Ruffini com $a=1$:** coeficientes $1,-6,11,-6$. Desce o $1$; $1\cdot1-6=-5$; $-5\cdot1+11=6$; $6\cdot1-6=0$ (resto).`,
        r`**Quociente:** $x^2-5x+6=(x-2)(x-3)$.`,
        r`**Raízes:** $1$, $2$ e $3$.`,
      ],
      pitfalls: [r`Esquecer de incluir a raiz $1$ na resposta final.`],
      takeaway: r`**Achou uma raiz $a$?** Divida por $x-a$ (Briot-Ruffini) e o grau cai; repita até chegar numa quadrática.`,
    },
    "1.1": {
      check: r`Ache $k$ para que $x^3+kx-6$ seja divisível por $x-2$.`,
      steps: [
        r`**Divisível por $x-2$ ⟺ resto $0$ ⟺ $P(2)=0$.**`,
        r`**Calcule:** $8+2k-6=0\Rightarrow2k=-2\Rightarrow k=-1$.`,
      ],
      pitfalls: [r`Montar a divisão longa inteira: o teorema do resto resolve em uma linha.`],
      takeaway: r`**"Divisível por $x-a$"** é o mesmo que **"$P(a)=0$"**.`,
    },
  },

  "funcoes-modular-exponencial-log": {
    "0.0": {
      check: r`Para $f(x)=|2x-4|$, ache o zero`,
      steps: [
        r`**Módulo é zero só quando o de dentro é zero:** $2x-4=0\Rightarrow x=2$.`,
        r`**$f(0)$:** $|2\cdot0-4|=|-4|=4$. O módulo transforma negativos em positivos.`,
      ],
      pitfalls: [r`Responder $f(0)=-4$: módulo nunca é negativo.`],
      takeaway: r`**$|a|$ é a distância de $a$ a zero:** sempre $\ge0$, e só zera quando $a=0$.`,
    },
    "0.1": {
      check: r`Qual é o domínio de $f(x)=\ln(5-x)$?`,
      steps: [
        r`**Logaritmo só existe para argumento estritamente positivo.**`,
        r`**Exija:** $5-x>0\Rightarrow x<5$.`,
      ],
      pitfalls: [r`Usar $\ge$: $\ln0$ não existe.`],
      takeaway: r`**Domínio do log:** argumento $>0$ (estrito).`,
    },
    "1.0": {
      check: r`Para $f(x)=3\cdot2^x$, calcule $f(3)$`,
      steps: [
        r`**$f(3)$:** $3\cdot2^3=3\cdot8=24$. A potência vem antes da multiplicação.`,
        r`**$f(x)=96$:** $3\cdot2^x=96\Rightarrow2^x=32$.`,
        r`**Mesma base:** $32=2^5$, então $x=5$.`,
      ],
      pitfalls: [r`Calcular $(3\cdot2)^x=6^x$: o $3$ não está dentro da potência.`],
      takeaway: r`**Equação exponencial:** isole a potência e escreva os dois lados na mesma base.`,
    },
    "1.1": {
      check: r`Ache a inversa de $f(x)=\log_3(x+2)$.`,
      steps: [
        r`**Escreva $y=\log_3(x+2)$** e use a definição de log: $3^y=x+2$.`,
        r`**Isole:** $x=3^y-2$.`,
        r`**Troque os nomes:** $f^{-1}(x)=3^x-2$.`,
        r`**Confira:** $f(7)=\log_39=2$ e $f^{-1}(2)=9-2=7$ ✓.`,
      ],
      pitfalls: [r`Escrever $3^x+2$ (sinal trocado).`],
      takeaway: r`**Log e exponencial são inversas:** $\log_by=x$ ⟺ $b^x=y$.`,
    },
  },

  inequacoes: {
    "0.0": {
      check: r`Resolva $3-2x\ge7$.`,
      steps: [
        r`**Isole o termo com $x$:** $-2x\ge4$.`,
        r`**Dividir por número negativo inverte a desigualdade:** $x\le-2$.`,
        r`**Teste:** $x=-3$: $3+6=9\ge7$ ✓. $x=0$: $3\ge7$ ✗.`,
      ],
      pitfalls: [r`Não inverter o sinal e responder $x\ge-2$.`],
      takeaway: r`**Multiplicou ou dividiu por negativo? Inverta o sinal.** Teste um valor para conferir.`,
    },
    "0.1": {
      check: r`Resolva $x^2-9>0$.`,
      steps: [
        r`**Raízes:** $x^2-9=0\Rightarrow x=\pm3$.`,
        r`**Sinal da parábola:** $a=1>0$, para cima. Fica **positiva fora** das raízes e negativa entre elas.`,
        r`**Resposta:** $x<-3$ ou $x>3$.`,
      ],
      pitfalls: [r`Escrever $x>\pm3$: não tem significado.`],
      takeaway: r`**Inequação do 2º grau:** ache as raízes e use o desenho da parábola. Com $a>0$: positiva fora, negativa entre.`,
    },
    "1.0": {
      check: r`Resolva $\dfrac{2x-1}{x-3}>1$.`,
      steps: [
        r`**Não multiplique cruzado** (o sinal de $x-3$ é desconhecido). Passe o $1$ para a esquerda: $\frac{2x-1}{x-3}-1>0$.`,
        r`**Junte:** $\frac{2x-1-(x-3)}{x-3}=\frac{x+2}{x-3}>0$.`,
        r`**Quadro de sinais:** zeros em $-2$ (numerador) e $3$ (denominador). Teste: $x=-3$: $\frac{-1}{-6}>0$ ✓; $x=0$: $\frac{2}{-3}<0$; $x=4$: $\frac61>0$ ✓.`,
        r`**Resposta:** $x<-2$ ou $x>3$ (o $3$ nunca entra, pois zera o denominador).`,
      ],
      pitfalls: [r`Multiplicar os dois lados por $x-3$ sem saber se é positivo.`],
      takeaway: r`**Inequação com fração:** leve tudo para um lado, junte numa fração só e faça o quadro de sinais.`,
    },
    "1.1": {
      check: r`Resolva $|x+1|\ge3$.`,
      steps: [
        r`**$|A|\ge3$:** a distância de $A$ a zero é pelo menos $3$, então $A\ge3$ ou $A\le-3$.`,
        r`**Com $A=x+1$:** $x+1\ge3\Rightarrow x\ge2$; ou $x+1\le-3\Rightarrow x\le-4$.`,
        r`**Resposta:** $x\le-4$ ou $x\ge2$.`,
      ],
      pitfalls: [r`Escrever $-3\le x+1\le3$: isso é para $|A|\le3$.`],
      takeaway: r`**$|A|\le k$:** $-k\le A\le k$ (entre). **$|A|\ge k$:** $A\le-k$ ou $A\ge k$ (fora).`,
    },
  },

  trigonometria: {
    "0.0": {
      check: r`Converta $150^\circ$ para radianos.`,
      steps: [
        r`**Regra de três:** $180^\circ$ corresponde a $\pi$ rad, então multiplique por $\frac\pi{180}$.`,
        r`**Conta:** $150\cdot\frac\pi{180}=\frac{15\pi}{18}=\frac{5\pi}6$.`,
      ],
      pitfalls: [r`Multiplicar por $\frac{180}\pi$ (é o caminho inverso).`],
      takeaway: r`**Graus → rad:** $\times\frac\pi{180}$. **Rad → graus:** troque $\pi$ por $180^\circ$.`,
    },
    "0.1": {
      check: r`Converta $\dfrac{7\pi}4$ para graus.`,
      steps: [
        r`**Troque $\pi$ por $180^\circ$:** $\frac{7\cdot180^\circ}4=7\cdot45^\circ=315^\circ$.`,
        r`**Faz sentido:** fica no 4º quadrante, faltando $45^\circ$ para a volta completa.`,
      ],
      pitfalls: [r`Esquecer de dividir por $4$.`],
      takeaway: r`**$\frac\pi4=45^\circ$, $\frac\pi6=30^\circ$, $\frac\pi3=60^\circ$:** com isso, a maioria das conversões sai de cabeça.`,
    },
    "0.2": {
      check: r`Calcule $\cos\dfrac{4\pi}3$ e $\tg\dfrac{4\pi}{3}`,
      steps: [
        r`**Onde está o ângulo:** $\frac{4\pi}3=\pi+\frac\pi3$, no 3º quadrante. O ângulo de referência é $\frac\pi3$.`,
        r`**Sinais no 3º quadrante:** seno e cosseno negativos; tangente ($\frac{\sen}{\cos}$) positiva.`,
        r`**Valores:** $\cos\frac{4\pi}3=-\cos\frac\pi3=-\frac12$; $\tg\frac{4\pi}3=+\tg\frac\pi3=\sqrt3$.`,
      ],
      pitfalls: [r`Esquecer o sinal do quadrante e responder $\frac12$.`],
      takeaway: r`**Ângulo fora do 1º quadrante:** ache o ângulo de referência, pegue o valor dele e ajuste o sinal pelo quadrante.`,
    },
    "0.3": {
      check: r`Sabendo que $\cos x=\dfrac45$ e que $x$ está no 4º quadrante`,
      steps: [
        r`**Identidade fundamental:** $\sen^2x=1-\cos^2x=1-\frac{16}{25}=\frac9{25}$, então $\sen x=\pm\frac35$.`,
        r`**Escolha o sinal pelo quadrante:** no 4º, o seno é negativo: $\sen x=-\frac35$.`,
        r`**Tangente:** $\frac{\sen x}{\cos x}=\frac{-3/5}{4/5}=-\frac34$.`,
      ],
      pitfalls: [r`Esquecer o $\pm$ e escolher o sinal sem olhar o quadrante.`],
      takeaway: r`**$\sen^2+\cos^2=1$** dá o valor absoluto; **o quadrante** dá o sinal.`,
    },
    "1.0": {
      check: r`Calcule $\sen15^\circ$.`,
      steps: [
        r`**$15^\circ$ não é notável, mas $45^\circ-30^\circ$ é.** Use $\sen(a-b)=\sen a\cos b-\cos a\sen b$.`,
        r`**Substitua:** $\frac{\sqrt2}2\cdot\frac{\sqrt3}2-\frac{\sqrt2}2\cdot\frac12=\frac{\sqrt6}4-\frac{\sqrt2}4$.`,
        r`**Resultado:** $\frac{\sqrt6-\sqrt2}4\approx0{,}259$.`,
      ],
      pitfalls: [r`Escrever $\sen45^\circ-\sen30^\circ$: seno não distribui na subtração.`],
      takeaway: r`**Ângulos como $15^\circ$, $75^\circ$, $105^\circ$:** escreva como soma ou diferença de notáveis e use as fórmulas de adição.`,
    },
    "1.1": {
      check: r`Simplifique $\dfrac{1-\cos^2x}{\sen x\cos x}`,
      steps: [
        r`**Identidade fundamental:** $1-\cos^2x=\sen^2x$.`,
        r`**Cancele um $\sen x$:** $\frac{\sen^2x}{\sen x\cos x}=\frac{\sen x}{\cos x}=\tg x$.`,
      ],
      pitfalls: [r`Tentar "cortar" o $1$ com algo: primeiro use a identidade.`],
      takeaway: r`**Viu $1-\cos^2$ ou $1-\sen^2$?** Troque por $\sen^2$ ou $\cos^2$.`,
    },
    "1.2": {
      check: r`Se $\sen x=\dfrac35$ e $x$ está no 1º quadrante, calcule $\sen2x$.`,
      steps: [
        r`**Arco duplo:** $\sen2x=2\sen x\cos x$. Falta $\cos x$.`,
        r`**Ache $\cos x$:** $\cos^2x=1-\frac9{25}=\frac{16}{25}$; no 1º quadrante, $\cos x=\frac45$.`,
        r`**Conta:** $2\cdot\frac35\cdot\frac45=\frac{24}{25}$.`,
      ],
      pitfalls: [r`Fazer $\sen2x=2\sen x=\frac65$, que é maior que $1$ (impossível).`],
      takeaway: r`**$\sen2x=2\sen x\cos x$**, não $2\sen x$.`,
    },
  },

  equacoes: {
    "0.0": {
      check: r`Resolva $\sen x=\dfrac{\sqrt3}2$ em $[0,2\pi]$.`,
      steps: [
        r`**Ângulo de referência:** $\sen\frac\pi3=\frac{\sqrt3}2$.`,
        r`**Onde o seno é positivo:** 1º e 2º quadrantes. No 2º, o ângulo é $\pi-\frac\pi3=\frac{2\pi}3$.`,
        r`**Soluções:** $\frac\pi3$ e $\frac{2\pi}3$.`,
      ],
      pitfalls: [r`Dar só $\frac\pi3$ e esquecer a solução do 2º quadrante.`],
      takeaway: r`**$\sen x=k$ tem duas soluções por volta:** $\theta$ e $\pi-\theta$.`,
    },
    "0.1": {
      check: r`Resolva $5^{2x-1}=125$.`,
      steps: [
        r`**Mesma base:** $125=5^3$.`,
        r`**Iguale os expoentes:** $2x-1=3\Rightarrow x=2$.`,
      ],
      pitfalls: [r`Dividir $125$ por $5$ em vez de escrever como potência.`],
      takeaway: r`**$b^A=b^B\Rightarrow A=B$**: escreva os dois lados na mesma base.`,
    },
    "0.2": {
      check: r`Resolva $\log_3(x+1)=2$.`,
      steps: [
        r`**Definição de log:** $\log_3A=2$ ⟺ $A=3^2$.`,
        r`**Então:** $x+1=9\Rightarrow x=8$.`,
        r`**Domínio:** $x+1=9>0$ ✓.`,
      ],
      pitfalls: [r`Fazer $x+1=3\cdot2$.`],
      takeaway: r`**$\log_bA=c$ ⟺ $A=b^c$.** Sempre confira o argumento positivo.`,
    },
    "0.3": {
      check: r`Dê a solução geral de $\cos x=0$.`,
      steps: [
        r`**No círculo, o cosseno é a coordenada horizontal.** Ele zera no topo ($\frac\pi2$) e na base ($\frac{3\pi}2$).`,
        r`**Esses dois pontos estão a $\pi$ um do outro**, e o padrão se repete.`,
        r`**Solução geral:** $x=\frac\pi2+k\pi$, $k\in\mathbb Z$.`,
      ],
      pitfalls: [r`Escrever $+2k\pi$ e perder metade das soluções.`],
      takeaway: r`**Solução geral:** liste as soluções de uma volta e veja de quanto em quanto elas se repetem.`,
    },
    "1.0": {
      check: r`Resolva $2^x+2^{x+1}=24$.`,
      steps: [
        r`**Separe a potência:** $2^{x+1}=2\cdot2^x$.`,
        r`**Coloque $2^x$ em evidência:** $2^x(1+2)=3\cdot2^x=24$, então $2^x=8$.`,
        r`**Mesma base:** $8=2^3$, logo $x=3$.`,
      ],
      pitfalls: [r`Somar os expoentes: $2^x+2^{x+1}\ne2^{2x+1}$ (soma de potências não junta expoentes).`],
      takeaway: r`**Soma de potências de mesma base:** coloque a menor em evidência.`,
    },
    "1.1": {
      check: r`Resolva $\tg x=-1$ em $[0,2\pi]$.`,
      steps: [
        r`**Ângulo de referência:** $\tg\frac\pi4=1$.`,
        r`**Tangente negativa:** 2º e 4º quadrantes.`,
        r`**Soluções:** $\pi-\frac\pi4=\frac{3\pi}4$ e $2\pi-\frac\pi4=\frac{7\pi}4$.`,
      ],
      pitfalls: [r`Responder $-\frac\pi4$, que está fora de $[0,2\pi]$.`],
      takeaway: r`**Sinal negativo → quadrantes onde a função é negativa**, com o mesmo ângulo de referência.`,
    },
    "1.2": {
      check: r`Resolva $\log_2(3x-2)=\log_2(x+4)`,
      steps: [
        r`**Log é injetivo:** logs iguais na mesma base ⟹ argumentos iguais. $3x-2=x+4\Rightarrow x=3$.`,
        r`**Confira o domínio:** $3\cdot3-2=7>0$ e $3+4=7>0$ ✓.`,
      ],
      pitfalls: [r`Não conferir o domínio: às vezes a solução algébrica deixa um argumento negativo e precisa ser descartada.`],
      takeaway: r`**$\log_bA=\log_bB\Rightarrow A=B$**, e confira que $A,B>0$.`,
    },
  },

  "funcoes-trigonometricas": {
    "0.0": {
      check: r`Qual é o período de $f(x)=\sen(3x)$?`,
      steps: [
        r`**$\sen$ repete a cada $2\pi$ no argumento.** Com $3x$, o argumento anda $3$ vezes mais rápido.`,
        r`**Período:** $\frac{2\pi}3$.`,
      ],
      pitfalls: [r`Multiplicar em vez de dividir: $6\pi$.`],
      takeaway: r`**$\sen(Bx)$ e $\cos(Bx)$:** período $\frac{2\pi}{|B|}$.`,
    },
    "0.1": {
      check: r`Qual é a imagem de $f(x)=2\cos x+1$?`,
      steps: [
        r`**Comece do básico:** $-1\le\cos x\le1$.`,
        r`**Multiplique por $2$:** $-2\le2\cos x\le2$.`,
        r`**Some $1$:** $-1\le2\cos x+1\le3$. Imagem $[-1,3]$.`,
      ],
      pitfalls: [r`Somar o $1$ antes de multiplicar.`],
      takeaway: r`**$A\cos x+D$:** imagem $[D-|A|,\,D+|A|]$.`,
    },
    "0.2": {
      check: r`Calcule $\operatorname{arcsen}\dfrac12$.`,
      steps: [
        r`**$\arcsen y$ é o ângulo entre $-\frac\pi2$ e $\frac\pi2$ cujo seno é $y$.**`,
        r`**Qual ângulo tem seno $\frac12$ nesse intervalo?** $\frac\pi6$.`,
      ],
      pitfalls: [r`Responder também $\frac{5\pi}6$: o arcosseno dá um só valor.`],
      takeaway: r`**Funções inversas trigonométricas dão um único ângulo:** $\arcsen\in[-\frac\pi2,\frac\pi2]$, $\arccos\in[0,\pi]$.`,
    },
    "0.3": {
      check: r`Qual é o período de $f(x)=\tg(2x)$?`,
      steps: [
        r`**A tangente repete a cada $\pi$** (não $2\pi$).`,
        r`**Com $2x$:** período $\frac\pi2$.`,
      ],
      pitfalls: [r`Usar $\frac{2\pi}2=\pi$, como se fosse seno.`],
      takeaway: r`**$\tg(Bx)$:** período $\frac\pi{|B|}$.`,
    },
    "1.0": {
      check: r`Para $f(x)=3\sen\left(2x-\dfrac\pi2\right)`,
      steps: [
        r`**Coloque o $B$ em evidência dentro do argumento:** $2x-\frac\pi2=2\left(x-\frac\pi4\right)$.`,
        r`**Leia:** amplitude $|A|=3$; período $\frac{2\pi}2=\pi$; o gráfico de $3\sen2x$ se desloca $\frac\pi4$ para a **direita** (por causa do $x-\frac\pi4$).`,
      ],
      pitfalls: [r`Dizer que o deslocamento é $\frac\pi2$: é preciso dividir pelo $B=2$.`],
      takeaway: r`**$A\sen(B(x-C))+D$:** amplitude $|A|$, período $\frac{2\pi}{|B|}$, deslocamento $C$ para a direita, eixo em $y=D$.`,
    },
    "1.1": {
      check: r`Calcule $\arccos\left(-\dfrac12\right)`,
      steps: [
        r`**$\arccos$ devolve um ângulo em $[0,\pi]$.**`,
        r`**Ângulo de referência:** $\cos\frac\pi3=\frac12$. Para cosseno negativo, dentro de $[0,\pi]$, fica no 2º quadrante: $\pi-\frac\pi3=\frac{2\pi}3$.`,
      ],
      pitfalls: [r`Responder $-\frac\pi3$: fora do intervalo do arccos.`],
      takeaway: r`**$\arccos(-y)=\pi-\arccos y$.**`,
    },
    "1.2": {
      check: r`Qual é o valor máximo de $f(x)=5-2\sen x`,
      steps: [
        r`**O sinal de menos inverte:** $f$ é máxima quando $\sen x$ é **mínimo**, ou seja, $\sen x=-1$.`,
        r`**Valor:** $5-2(-1)=7$.`,
        r`**Onde:** $\sen x=-1$ em $x=\frac{3\pi}2$.`,
      ],
      pitfalls: [r`Usar $\sen x=1$ e achar $3$ (que é o mínimo).`],
      takeaway: r`**Coeficiente negativo na frente do seno:** máximo de $f$ ↔ mínimo do seno.`,
    },
  },
};
