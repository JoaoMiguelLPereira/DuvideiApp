import type { Lesson } from "../types";

const r = String.raw;

export const numeros: Lesson = {
  slug: "numeros-decimais-e-fracoes",
  title: "Números decimais e frações",
  summary: "Operar com frações, transformar dízimas em fração e comparar números.",
  goals: [
    "Somar, multiplicar e dividir frações",
    "Achar a fração geratriz de uma dízima",
    "Comparar frações e decimais",
  ],
  sections: [
    {
      id: "fracoes",
      title: "Operações com frações",
      blocks: [
        {
          type: "text",
          text: r`Frações aparecem o tempo todo quando dividimos quantidades, trabalhamos com taxas ou manipulamos expressões algébricas no cálculo — e mantê-las como fração evita erros de arredondamento. Em $\dfrac{a}{b}$ (com $b\ne 0$), o **denominador** $b$ diz em quantas partes iguais o inteiro foi dividido, e o **numerador** $a$ diz quantas dessas partes estamos pegando.`,
        },
        {
          type: "intuition",
          title: "Por que somar exige o mesmo denominador?",
          text: r`Você não soma $2$ metades com $3$ terços juntando os números direto porque os pedaços têm tamanhos diferentes. Trocar as frações para um denominador comum é só **cortar tudo em fatias do mesmo tamanho** para poder contar quantas fatias existem no total. Já na multiplicação, você está pegando uma "fração de uma fração", então o tamanho original dos pedaços não impede a conta.`,
        },
        {
          type: "formula",
          title: "As quatro operações com frações",
          text: r`Para denominadores não nulos ($b\ne 0$, $d\ne 0$, e também $c\ne 0$ na divisão): $$\frac ab\pm\frac cd=\frac{ad\pm bc}{bd}\qquad \frac ab\cdot\frac cd=\frac{ac}{bd}\qquad \frac ab\div\frac cd=\frac ab\cdot\frac dc$$ Na soma e na subtração, em vez de usar sempre o produto $bd$, o caminho mais curto para evitar números grandes é usar o **MMC** dos denominadores.`,
        },
        {
          type: "recipe",
          title: "Roteiro para somar ou subtrair sem contas gigantes",
          steps: [
            r`Encontre o **MMC** (mínimo múltiplo comum) dos denominadores — ele será o denominador comum.`,
            r`Para cada fração, descubra por quanto o denominador antigo foi multiplicado para virar o MMC e multiplique o numerador pelo mesmo fator.`,
            r`Some ou subtraia **apenas os numeradores**, mantendo o denominador comum, e simplifique o resultado no final se houver fator comum.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Soma com denominadores diferentes",
          open: true,
          statement: r`Calcule $\dfrac23+\dfrac54$.`,
          understand: r`Terços e quartos são pedaços de tamanhos diferentes, então não podemos somar $2+5$ nem $3+4$. Precisamos converter as duas frações para o mesmo denominador.`,
          steps: [
            r`**Ache o MMC dos denominadores:** o menor múltiplo comum entre $3$ e $4$ é $12$.`,
            r`**Converta cada fração para base $12$** multiplicando cima e baixo pelo mesmo número: $$\frac23=\frac{2\cdot4}{3\cdot4}=\frac{8}{12}\qquad\text{e}\qquad \frac54=\frac{5\cdot3}{4\cdot3}=\frac{15}{12}.$$`,
            r`**Some apenas os numeradores** mantendo o denominador $12$: $$\frac{8}{12}+\frac{15}{12}=\frac{8+15}{12}=\frac{23}{12}.$$ Como $23$ é primo e não divide $12$, a fração já está irredutível.`,
          ],
          answer: r`$\dfrac{23}{12}$`,
          takeaway: r`Nunca some denominadores; iguale o tamanho das partes primeiro.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Divisão e simplificação antes de multiplicar",
          open: true,
          statement: r`Calcule $\dfrac{6}{5}\div\dfrac{9}{10}$.`,
          understand: r`Dividir por uma fração equivale a multiplicar pelo seu inverso. E, antes de sair multiplicando numeradores e denominadores, simplificar fatores comuns em cruz deixa a conta bem menor.`,
          steps: [
            r`**Troque a divisão pela multiplicação pelo inverso da segunda fração:** $$\frac{6}{5}\div\frac{9}{10}=\frac{6}{5}\cdot\frac{10}{9}.$$`,
            r`**Simplifique antes de multiplicar:** $10$ e $5$ são divisíveis por $5$ (sobram $2$ e $1$); $6$ e $9$ são divisíveis por $3$ (sobram $2$ e $3$): $$\frac{6}{5}\cdot\frac{10}{9}=\frac{2}{1}\cdot\frac{2}{3}.$$`,
            r`**Multiplique reto** (numerador com numerador, denominador com denominador): $$\frac{2\cdot2}{1\cdot3}=\frac{4}{3}.$$`,
          ],
          answer: r`$\dfrac{4}{3}$`,
          pitfalls: [
            r`Inverter a primeira fração em vez da segunda: quem vira de ponta-cabeça é apenas a fração que vem depois do sinal de divisão.`,
          ],
        },
        {
          type: "compare",
          title: "Pode fazer vs. Proibido em frações",
          left: {
            label: "Pode fazer direto",
            tone: "good",
            items: [
              r`Simplificar dividindo numerador e denominador pelo mesmo número (no produto, até em cruz).`,
              r`Multiplicar direto: cima com cima, baixo com baixo.`,
              r`Manter a primeira fração e multiplicar pelo inverso da segunda na divisão.`,
            ],
          },
          right: {
            label: "Proibido (erro clássico)",
            tone: "bad",
            items: [
              r`Somar numeradores e denominadores separados: $\dfrac12+\dfrac13\ne\dfrac25$.`,
              r`"Cortar" termo numa soma: $\dfrac{2+x}{2}$ **não** é $1+x$ (o $2$ divide o $x$ também!).`,
              r`Inverter a primeira fração na divisão.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Dividir por uma fração é multiplicar pela inversa da **segunda** fração. E nunca some numeradores e denominadores separadamente: $\dfrac12+\dfrac13=\dfrac56$, e não $\dfrac25$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o resultado de $\dfrac12+\dfrac13$?`,
          options: [
            {
              label: r`$\dfrac25$`,
              feedback: r`Armadilha clássica! Você somou os numeradores ($1+1$) e os denominadores ($2+3$). Precisamos igualar os denominadores usando o MMC ($6$) antes de somar.`,
            },
            {
              label: r`$\dfrac56$`,
              correct: true,
              feedback: r`Exato! Passando para o denominador comum $6$, temos $\dfrac36+\dfrac26=\dfrac56$.`,
            },
            {
              label: r`$\dfrac26$`,
              feedback: r`Quase: você acertou o denominador comum $6$, mas esqueceu de ajustar os numeradores ($\frac12=\frac36$ e $\frac13=\frac26$).`,
            },
          ],
        },
      ],
    },
    {
      id: "dizimas",
      title: "Decimais, dízimas periódicas e comparação",
      blocks: [
        {
          type: "text",
          text: r`Todo número decimal finito (como $0{,}25=\frac{25}{100}=\frac14$) e toda **dízima periódica** (como $0{,}363636\ldots$) representam uma fração exata. Achar essa **fração geratriz** permite fazer contas exatas sem perder precisão com arredondamentos.`,
        },
        {
          type: "intuition",
          title: "O truque de cancelar a cauda infinita",
          text: r`Como lidar com infinitas casas decimais sem somar infinitos termos? Se você deslocar a vírgula exatamente pelo tamanho de um ciclo que se repete (multiplicando por $10$, $100$, etc.), a cauda infinita continua idêntica. Ao subtrair as duas equações, as duas caudas infinitas se cancelam dígito por dígito!`,
        },
        {
          type: "recipe",
          title: "Como achar a fração geratriz de qualquer dízima",
          steps: [
            r`Chame a dízima de $x$.`,
            r`Se houver algarismos após a vírgula **antes** do período (parte não periódica), multiplique $x$ por $10, 100,\dots$ até a vírgula encostar bem no início do período.`,
            r`Multiplique novamente por $10^k$ (onde $k$ é a quantidade de algarismos do período) para puxar um ciclo completo para a esquerda da vírgula.`,
            r`Subtraia as duas equações que têm apenas o período depois da vírgula: a parte infinita desaparece e basta isolar $x$ e simplificar.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Dízima periódica simples",
          open: true,
          statement: r`Escreva $0{,}363636\ldots$ como fração irredutível.`,
          understand: r`O bloco que se repete é $36$ ($2$ algarismos) e ele começa imediatamente após a vírgula. Multiplicar por $10^2=100$ desloca um bloco inteiro para a esquerda mantendo a cauda $,3636\ldots$ igual.`,
          steps: [
            r`**Defina $x$ e desloque um período:** $$x=0{,}363636\ldots \qquad\text{e}\qquad 100x=36{,}363636\ldots$$`,
            r`**Subtraia a primeira da segunda** para cancelar a parte decimal infinita: $$100x-x = 36{,}3636\ldots - 0{,}3636\ldots \implies 99x = 36.$$`,
            r`**Isole $x$ e simplifique** dividindo numerador e denominador por $9$: $$x=\frac{36}{99}=\frac{4}{11}.$$`,
          ],
          answer: r`$\dfrac{4}{11}$`,
          takeaway: r`Numa dízima simples com $k$ dígitos no período, o denominador inicial sempre tem $k$ noves (antes de simplificar).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Dízima composta (com intruso antes do período)",
          open: true,
          statement: r`Escreva $0{,}1666\ldots$ como fração irredutível.`,
          understand: r`Aqui o $1$ não se repete; só o $6$ é periódico. Se subtraíssemos $10x-x$, as casas depois da vírgula não bateriam ($1{,}666\ldots$ contra $0{,}1666\ldots$). Primeiro encostamos a vírgula no $6$ e depois puxamos um $6$.`,
          steps: [
            r`**Encoste a vírgula no período** multiplicando por $10$: $$10x=1{,}666\ldots$$`,
            r`**Puxe um ciclo do período** multiplicando por $10$ de novo ($1$ dígito que se repete): $$100x=16{,}666\ldots$$`,
            r`**Subtraia as duas equações alinhadas:** $$100x-10x = 16{,}666\ldots - 1{,}666\ldots \implies 90x=15.$$`,
            r`**Isole e simplifique** dividindo cima e baixo por $15$: $$x=\frac{15}{90}=\frac16.$$`,
          ],
          answer: r`$\dfrac16$`,
          pitfalls: [
            r`Subtrair $10x-x$ ou $100x-x$ numa dízima composta: a cauda só cancela por inteiro quando as duas equações têm **exatamente** o mesmo padrão logo após a vírgula.`,
          ],
        },
        {
          type: "text",
          text: r`Para **comparar frações e decimais** (colocar em ordem crescente, por exemplo), você tem dois caminhos seguros: dividir o numerador pelo denominador para transformar tudo em decimal até a primeira casa que desempatar, ou colocar as frações no mesmo denominador (no caso de duas frações com denominadores positivos, $\frac ab<\frac cd \iff ad<bc$).`,
        },
        {
          type: "checkpoint",
          question: r`Para achar a fração geratriz de $0{,}2555\ldots$ (onde só o $5$ se repete), quais duas equações devemos subtrair para cancelar a cauda infinita?`,
          options: [
            {
              label: r`$10x$ e $x$`,
              feedback: r`Não cancela: $10x=2{,}555\ldots$ e $x=0{,}2555\ldots$ diferem já na primeira casa decimal ($5$ contra $2$).`,
            },
            {
              label: r`$100x$ e $10x$`,
              correct: true,
              feedback: r`Perfeito! $10x=2{,}555\ldots$ e $100x=25{,}555\ldots$ têm exatamente a mesma cauda $,555\ldots$, resultando em $90x=23$ e $x=\dfrac{23}{90}$.`,
            },
            {
              label: r`$100x$ e $x$`,
              feedback: r`Quase: $100x=25{,}555\ldots$ alinha o período, mas $x=0{,}2555\ldots$ ainda tem o $2$ antes do período.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\dfrac34-\dfrac25$.`,
        hint: r`MMC $20$.`,
        steps: [r`$\dfrac{15}{20}-\dfrac{8}{20}$.`],
        answer: r`$\dfrac{7}{20}$`,
      },
      {
        statement: r`Calcule $\dfrac23\cdot\dfrac98\div\dfrac34$.`,
        hint: r`Faça a multiplicação e depois multiplique pela inversa de $\frac34$.`,
        steps: [r`$\dfrac23\cdot\dfrac98=\dfrac34$, e $\dfrac34\cdot\dfrac43=1$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Escreva $0{,}1666\ldots$ como fração.`,
        hint: r`O $6$ se repete a partir da 2ª casa: use $10x$ e $100x$.`,
        steps: [
          r`$10x=1{,}666\ldots$ e $100x=16{,}666\ldots$`,
          r`$90x=15$, logo $x=\frac{15}{90}$.`,
        ],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Coloque em ordem crescente: $\dfrac35$, $0{,}58$ e $\dfrac7{12}$.`,
        hint: r`Passe tudo para decimal.`,
        steps: [r`$\frac35=0{,}6$ e $\frac7{12}=0{,}58333\ldots$`],
        answer: r`$0{,}58<\dfrac7{12}<\dfrac35$`,
      },
    ],
    [
      {
        statement: r`Simplifique $\dfrac{\frac12+\frac13}{1-\frac16}$.`,
        hint: r`Resolva em cima e embaixo antes de dividir.`,
        steps: [r`Em cima: $\frac56$. Embaixo: $\frac56$.`],
        answer: r`$1$`,
      },
      {
        statement: r`Escreva $2{,}0333\ldots$ como fração.`,
        hint: r`Separe a parte inteira: $2+0{,}0333\ldots$`,
        steps: [
          r`$x=0{,}0333\ldots$: $100x-10x=3{,}333\ldots-0{,}333\ldots=3$, então $x=\frac3{90}=\frac1{30}$.`,
          r`$2+\frac1{30}$.`,
        ],
        answer: r`$\dfrac{61}{30}$`,
      },
    ],
    [
      {
        statement: r`Mostre que $0{,}999\ldots=1$.`,
        hint: r`Ache a geratriz.`,
        steps: [
          r`$x=0{,}999\ldots$ e $10x=9{,}999\ldots$`,
          r`$9x=9$, logo $x=1$. São duas formas de escrever o mesmo número.`,
        ],
        answer: r`$0{,}999\ldots=1$`,
      },
    ],
  ],
  moreTopics: [],
};

export const porcentagem: Lesson = {
  slug: "porcentagem-e-juros",
  title: "Porcentagem e juros",
  summary: "Fator multiplicativo, aumentos e descontos sucessivos, juros simples e compostos.",
  goals: [
    "Usar porcentagem como fator multiplicativo",
    "Combinar aumentos e descontos",
    "Calcular juros simples e compostos",
  ],
  sections: [
    {
      id: "fator",
      title: "Porcentagem como fator multiplicativo",
      blocks: [
        {
          type: "text",
          text: r`Porcentagem é uma razão com denominador $100$: $p\%$ significa literalmente $\dfrac{p}{100}$. Em vez de calcular o valor do aumento ou do desconto separado e depois somar ou subtrair, é muito mais rápido transformar a variação em um **fator multiplicativo** — especialmente quando acontecem vários reajustes seguidos.`,
        },
        {
          type: "intuition",
          title: "O valor original sempre vale 1 (100%)",
          text: r`Pense no preço inicial como $1$ inteiro ($100\%$). Se ele sobe $20\%$, passa a valer $100\%+20\%=120\%=1{,}20$ do valor inicial. Se cai $20\%$, passa a valer $100\%-20\%=80\%=0{,}80$. Multiplicar por esse fator já entrega o preço final em uma única conta!`,
        },
        {
          type: "formula",
          title: "Fatores de aumento e desconto",
          text: r`$$p\%=\frac{p}{100}\qquad \text{Aumento de }p\%:\;\times\left(1+\frac{p}{100}\right)\qquad \text{Desconto de }p\%:\;\times\left(1-\frac{p}{100}\right)$$ Se você multiplicar vários fatores e obtiver um fator total $F$, compare $F$ com $1$: por exemplo, $F=1{,}24$ indica $+24\%$ e $F=0{,}72$ indica $-28\%$ (pois $1-0{,}72=0{,}28$).`,
        },
        {
          type: "compare",
          title: "Variações sucessivas: o jeito certo vs. a armadilha",
          left: {
            label: "Multiplique os fatores",
            tone: "good",
            items: [
              r`Aumento de $20\%$ e depois desconto de $20\%$: fator total $1{,}2\cdot0{,}8=0{,}96$ ($4\%$ menor).`,
              r`Dois aumentos de $10\%$: fator total $1{,}1\cdot1{,}1=1{,}21$ ($21\%$ maior).`,
            ],
          },
          right: {
            label: "Nunca some as porcentagens",
            tone: "bad",
            items: [
              r`Dizer que $+20\%$ seguido de $-20\%$ dá $0\%$ está **errado**: a segunda porcentagem incide sobre o valor já aumentado.`,
              r`Dizer que dois aumentos de $10\%$ somam $20\%$ também erra porque ignora os $10\%$ sobre o primeiro aumento.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Aumento seguido de desconto",
          open: true,
          statement: r`Um preço sobe $20\%$ e depois cai $20\%$. Ele voltou ao valor original?`,
          understand: r`Como o desconto de $20\%$ é calculado em cima do preço já aumentado (que ficou mais caro), o desconto em reais será maior do que foi o aumento. Vamos confirmar multiplicando os fatores.`,
          steps: [
            r`**Escreva cada variação como fator:** subir $20\%$ multiplica por $1+0{,}20=1{,}2$; cair $20\%$ multiplica por $1-0{,}20=0{,}8$.`,
            r`**Multiplique os fatores em cadeia:** $$1{,}2\cdot0{,}8=0{,}96.$$`,
            r`**Compare o fator total com $1$:** $0{,}96=1-0{,}04$, logo o preço final é $96\%$ do inicial — ou seja, ficou $4\%$ menor.`,
          ],
          answer: r`Não: ficou $4\%$ mais barato`,
          takeaway: r`A ordem dos fatores não altera o produto: cair $20\%$ e depois subir $20\%$ também daria $0{,}8\cdot1{,}2=0{,}96$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Voltando ao preço original",
          open: true,
          statement: r`Após um desconto de $20\%$, um produto passou a custar $120$ reais. Qual era o preço original?`,
          understand: r`Os $20\%$ foram tirados do preço antigo $P$, não dos $120$ reais. Então não podemos somar $20\%$ em cima de $120$; montamos a multiplicação pelo fator $0{,}8$ e dividimos.`,
          steps: [
            r`**Traduza o desconto para fator:** tirar $20\%$ significa multiplicar por $1-0{,}20=0{,}8$.`,
            r`**Monte a equação** ligando o preço antigo $P$ ao preço final: $$P\cdot0{,}8=120.$$`,
            r`**Divida pelo fator** para isolar $P$: $$P=\frac{120}{0{,}8}=\frac{1200}{8}=150.$$`,
          ],
          answer: r`$150$ reais`,
          pitfalls: [
            r`Calcular $120\cdot1{,}2=144$ reais: aumentar $20\%$ sobre o preço já reduzido não desfaz um desconto de $20\%$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Uma loja anuncia dois descontos seguidos de $10\%$ e $10\%$. Qual é o desconto único equivalente?`,
          options: [
            {
              label: r`$20\%$`,
              feedback: r`Você somou os percentuais! O segundo desconto de $10\%$ incide sobre $90\%$ do preço, e não sobre o valor cheio.`,
            },
            {
              label: r`$19\%$`,
              correct: true,
              feedback: r`Isso mesmo! Multiplicando os fatores: $0{,}9\cdot0{,}9=0{,}81$, que equivale a pagar $81\%$ do preço — ou seja, um desconto total de $19\%$.`,
            },
            {
              label: r`$21\%$`,
              feedback: r`Atenção à direção: $0{,}9\cdot0{,}9=0{,}81$ deixa $1-0{,}81=0{,}19$ ($19\%$). O valor $21\%$ apareceria em dois **aumentos** de $10\%$ ($1{,}1^2=1{,}21$).`,
            },
          ],
        },
      ],
    },
    {
      id: "juros",
      title: "Juros simples e compostos",
      blocks: [
        {
          type: "text",
          text: r`Quando um capital fica aplicado ou emprestado ao longo do tempo, os **juros** são a remuneração por esse tempo. O que separa os juros simples dos compostos é **qual base é usada para calcular os juros de cada período**.`,
        },
        {
          type: "intuition",
          title: "Crescimento em linha reta vs. bola de neve",
          text: r`Nos **juros simples**, todo período rende exatamente o mesmo valor fixo, calculado sempre sobre o capital inicial $C$ (crescimento linear). Nos **juros compostos**, os juros de cada período são incorporados ao saldo e também rendem no período seguinte — é exatamente a ideia de multiplicar fatores $(1+i)$ repetidas vezes (crescimento exponencial).`,
        },
        {
          type: "formula",
          title: "Capital C, taxa i por período, n períodos",
          text: r`$$\text{Simples: }M=C(1+in)\qquad\qquad \text{Compostos: }M=C(1+i)^n$$ Aqui $M$ é o **montante** (valor final), $i$ é a taxa na forma decimal (ex.: $3\%=0{,}03$) e $n$ é a quantidade de períodos. Em qualquer regime, os juros totais são $J=M-C$ (nos simples, isso dá $J=Cin$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Juros compostos vs. simples",
          open: true,
          statement: r`Quanto rendem $1000$ reais a $10\%$ ao ano, por $2$ anos, em juros compostos? E quanto renderiam em juros simples?`,
          understand: r`Temos $C=1000$, $i=10\%=0{,}1$ ao ano e $n=2$ anos (ambos já estão em anos). Vamos aplicar as fórmulas e comparar o efeito dos "juros sobre juros".`,
          steps: [
            r`**Nos juros compostos**, aplicamos o fator $(1+i)=1{,}1$ duas vezes: $$M=1000\cdot(1+0{,}1)^2=1000\cdot1{,}21=1210\text{ reais}.$$`,
            r`**Calcule os juros** subtraindo o capital inicial: $J=1210-1000=210$ reais. (No 1º ano rendeu $100$; no 2º ano rendeu $10\%$ sobre $1100$, que dá $110$.)`,
            r`**Comparando com juros simples:** $M_{\text{simples}}=1000(1+0{,}1\cdot2)=1200$ reais, ou $200$ reais de juros. Os $10$ reais extras do composto são os $10\%$ sobre os $100$ reais de juros do 1º ano.`,
          ],
          answer: r`Compostos: montante de $1210$ reais ($210$ de juros); simples: $1200$ reais ($200$ de juros)`,
          takeaway: r`Para apenas $1$ período ($n=1$), simples e compostos dão exatamente o mesmo valor; a diferença aparece a partir de $n=2$.`,
        },
        {
          type: "warning",
          text: r`A taxa e o tempo precisam estar **na mesma unidade**: taxa ao mês exige tempo em meses; taxa ao ano exige tempo em anos. E atenção ao passar porcentagem para decimal: $2\%=0{,}02$, e não $0{,}2$!`,
        },
        {
          type: "checkpoint",
          question: r`Um empréstimo de $1000$ reais cobra juros simples de $5\%$ ao mês durante $1$ ano. Qual expressão dá o montante correto?`,
          options: [
            {
              label: r`$1000(1+0{,}05\cdot1)$`,
              feedback: r`Atenção às unidades! A taxa é de $5\%$ **ao mês**, mas você usou $n=1$ ano em vez de converter para $12$ meses.`,
            },
            {
              label: r`$1000(1+0{,}05\cdot12)$`,
              correct: true,
              feedback: r`Perfeito! Taxa ao mês ($i=0{,}05$) combinada com tempo em meses ($n=12$), resultando em $M=1600$ reais.`,
            },
            {
              label: r`$1000(1+0{,}5\cdot12)$`,
              feedback: r`Cuidado ao converter a porcentagem: $5\%=\dfrac{5}{100}=0{,}05$. O número $0{,}5$ representa $50\%$!`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Quanto é $15\%$ de $240$?`,
        hint: r`$0{,}15\cdot240$.`,
        steps: [r`$0{,}15\cdot240$.`],
        answer: r`$36$`,
      },
      {
        statement: r`Um produto passou de $80$ para $92$ reais. Qual foi o aumento percentual?`,
        hint: r`Fator $\frac{92}{80}$.`,
        steps: [r`$\frac{92}{80}=1{,}15$.`],
        answer: r`$15\%$`,
      },
    ],
    [
      {
        statement: r`$2000$ reais a juros simples de $3\%$ ao mês, por $5$ meses. Quais são os juros e o montante?`,
        hint: r`$J=Cin$.`,
        steps: [r`$J=2000\cdot0{,}03\cdot5=300$.`],
        answer: r`Juros de $300$ e montante de $2300$ reais`,
      },
      {
        statement: r`Qual é o montante de $5000$ reais a $2\%$ ao mês, em juros compostos, depois de $3$ meses?`,
        hint: r`$5000\cdot1{,}02^3$.`,
        steps: [r`$1{,}02^3=1{,}061208$.`],
        answer: r`$5306{,}04$ reais`,
      },
    ],
    [
      {
        statement: r`Dois descontos seguidos, de $10\%$ e de $20\%$, equivalem a um desconto único de quanto?`,
        hint: r`Multiplique os fatores.`,
        steps: [r`$0{,}9\cdot0{,}8=0{,}72$.`],
        answer: r`$28\%$`,
      },
      {
        statement: r`A juros compostos de $10\%$ ao mês, em quantos meses inteiros um capital passa a valer mais que o dobro?`,
        hint: r`$1{,}1^n>2$; use logaritmo.`,
        steps: [
          r`$n>\dfrac{\ln2}{\ln1{,}1}\approx7{,}27$.`,
          r`Conferindo: $1{,}1^7\approx1{,}95$ e $1{,}1^8\approx2{,}14$.`,
        ],
        answer: r`$8$ meses`,
      },
    ],
    [
      {
        statement: r`Um salário subiu $10\%$ num ano em que a inflação foi de $5\%$. Qual foi o ganho real?`,
        hint: r`Divida os fatores.`,
        steps: [r`$\dfrac{1{,}10}{1{,}05}\approx1{,}0476$.`],
        answer: r`Cerca de $4{,}76\%$ (e não $5\%$)`,
      },
    ],
  ],
  moreTopics: [],
};

export const vetoresMatrizes: Lesson = {
  slug: "vetores-matrizes-e-sistemas",
  title: "Vetores, matrizes e sistemas lineares",
  summary: "Operações com vetores, produto e determinante de matrizes, e sistemas lineares.",
  goals: [
    "Operar com vetores e calcular ângulos",
    "Multiplicar matrizes e calcular determinantes",
    "Resolver e classificar sistemas lineares",
  ],
  sections: [
    {
      id: "vetores",
      title: "Vetores no plano",
      blocks: [
        {
          type: "text",
          text: r`Grandezas como deslocamento, velocidade e força precisam de tamanho e direção — e é isso que um **vetor** representa. No plano cartesiano, escrever $u=(a,b)$ significa um deslocamento de $a$ unidades na horizontal e $b$ na vertical.`,
        },
        {
          type: "intuition",
          title: "Norma é Pitágoras; produto escalar mede alinhamento",
          text: r`O módulo (ou norma) $|u|=\sqrt{a^2+b^2}$ é simplesmente o teorema de Pitágoras no triângulo retângulo de catetos $a$ e $b$. Já o produto escalar $u\cdot v$ mede o quanto dois vetores apontam na mesma direção: ele é positivo para ângulo agudo, negativo para obtuso e **zero quando os vetores são perpendiculares** ($\cos90^\circ=0$).`,
        },
        {
          type: "formula",
          title: "Operações e produto escalar com u = (a, b) e v = (c, d)",
          text: r`$$u+v=(a+c,b+d)\qquad ku=(ka,kb)\qquad |u|=\sqrt{a^2+b^2}\qquad u\cdot v=ac+bd=|u||v|\cos\theta$$ Para vetores não nulos, $u\cdot v=0$ equivale a dizer que $u$ e $v$ são perpendiculares (ortogonais).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando o ângulo entre dois vetores",
          open: true,
          statement: r`Ache o ângulo entre $u=(1,0)$ e $v=(1,1)$.`,
          understand: r`Temos duas expressões para $u\cdot v$: uma usa as coordenadas ($ac+bd$) e a outra envolve o ângulo ($|u||v|\cos\theta$). Igualando as duas, conseguimos isolar $\cos\theta$.`,
          steps: [
            r`**Calcule o produto escalar pelas coordenadas:** $$u\cdot v=1\cdot1+0\cdot1=1.$$`,
            r`**Calcule o comprimento de cada vetor:** $$|u|=\sqrt{1^2+0^2}=1,\qquad |v|=\sqrt{1^2+1^2}=\sqrt2.$$`,
            r`**Substitua em $u\cdot v=|u||v|\cos\theta$ e isole $\cos\theta$:** $$1=1\cdot\sqrt2\cos\theta \implies \cos\theta=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}.$$`,
            r`**Identifique o ângulo** em $[0^\circ,180^\circ]$: $\cos\theta=\dfrac{\sqrt2}{2}$ corresponde a $45^\circ$ (ou $\dfrac\pi4$ rad).`,
          ],
          answer: r`$45^\circ$, ou $\dfrac\pi4$`,
          takeaway: r`Pediu ângulo entre vetores ou perpendicularidade? Use o produto escalar.`,
        },
        {
          type: "warning",
          text: r`O produto escalar $u\cdot v$ devolve um **número real**, nunca outro vetor! Por exemplo, $(1,2)\cdot(3,-1)=1\cdot3+2\cdot(-1)=1$, e não $(3,-2)$.`,
        },
        {
          type: "checkpoint",
          question: r`Dados $u=(2,4)$ e $v=(-2,1)$, o que você pode afirmar sobre o ângulo entre eles?`,
          options: [
            {
              label: r`São paralelos e têm o mesmo sentido`,
              feedback: r`Vetores com mesmo sentido são múltiplos positivos um do outro, o que não ocorre aqui. Calcule $u\cdot v$ para descobrir o ângulo.`,
            },
            {
              label: r`São perpendiculares ($90^\circ$), pois $u\cdot v=0$`,
              correct: true,
              feedback: r`Exato! $u\cdot v=2\cdot(-2)+4\cdot1=-4+4=0$. Produto escalar zero entre vetores não nulos garante ângulo de $90^\circ$.`,
            },
            {
              label: r`O ângulo é agudo, pois $4>2$`,
              feedback: r`O sinal do ângulo depende de $u\cdot v$, não da comparação entre coordenadas de um mesmo vetor.`,
            },
          ],
        },
      ],
    },
    {
      id: "matrizes",
      title: "Matrizes e determinantes",
      blocks: [
        {
          type: "text",
          text: r`Matrizes organizam dados, coeficientes de sistemas e transformações geométricas em tabelas retangulares. Somar duas matrizes é imediato (basta somar entrada por entrada), mas a multiplicação $AB$ segue uma regra própria porque representa aplicar uma transformação depois da outra.`,
        },
        {
          type: "intuition",
          title: "Linha deitada encontra coluna em pé",
          text: r`Para calcular o produto $AB$, pegue cada **linha de $A$** e combine com cada **coluna de $B$** exatamente como um produto escalar. É por isso que o número de colunas de $A$ precisa igualar o número de linhas de $B$, e também explica por que trocar a ordem ($BA$) em geral muda completamente o resultado ($AB\ne BA$).`,
        },
        {
          type: "compare",
          title: "Soma de matrizes vs. Produto de matrizes",
          left: {
            label: "Soma (A + B)",
            tone: "neutral",
            items: [
              r`Exige exatamente as mesmas dimensões ($m\times n$ com $m\times n$).`,
              r`Calculada entrada por entrada.`,
              r`A ordem não importa: $A+B=B+A$.`,
            ],
          },
          right: {
            label: "Produto (AB)",
            tone: "neutral",
            items: [
              r`Exige colunas de $A$ $=$ linhas de $B$ ($m\times k$ com $k\times n$ gera $m\times n$).`,
              r`Cada entrada $(i,j)$ é a linha $i$ de $A$ $\times$ coluna $j$ de $B$.`,
              r`A ordem importa: em geral, $AB\ne BA$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Multiplicando duas matrizes 2×2",
          open: true,
          statement: r`Calcule $AB$ para $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$ e $B=\begin{pmatrix}4&-1\\2&1\end{pmatrix}$.`,
          understand: r`Como $A$ é $2\times2$ e $B$ é $2\times2$, o produto $AB$ também será $2\times2$. Cada entrada $(i,j)$ nasce da linha $i$ de $A$ com a coluna $j$ de $B$.`,
          steps: [
            r`**Linha 1 de $A$ com colunas de $B$:** entrada $(1,1)=1\cdot4+2\cdot2=8$; entrada $(1,2)=1\cdot(-1)+2\cdot1=1$.`,
            r`**Linha 2 de $A$ com colunas de $B$:** entrada $(2,1)=0\cdot4+3\cdot2=6$; entrada $(2,2)=0\cdot(-1)+3\cdot1=3$.`,
          ],
          answer: r`$\begin{pmatrix}8&1\\6&3\end{pmatrix}$`,
          pitfalls: [
            r`Multiplicar posição por posição ($1\cdot4$, $2\cdot(-1)$, etc.): isso só vale para soma, nunca para produto de matrizes.`,
          ],
        },
        {
          type: "formula",
          title: "Determinantes",
          text: r`$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$$ O determinante associa um único número a cada matriz quadrada (no plano, $|\det A|$ mede o fator de escala de áreas; quando $\det A=0$, a matriz "amassa" o espaço e não tem inversa). No caso $3\times3$, use a regra de Sarrus ou expanda pela primeira linha com sinais alternados $(+,-,+)$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Determinante 3×3 pela primeira linha",
          open: true,
          statement: r`Calcule $\det\begin{pmatrix}2&1&0\\3&-1&4\\1&2&5\end{pmatrix}$.`,
          understand: r`Ao expandir pela 1ª linha, cada elemento multiplica o determinante $2\times2$ que sobra ao riscar sua linha e sua coluna, alternando sinais $(+,-,+)$. O zero no canto superior direito economiza uma conta!`,
          steps: [
            r`**Monte a expansão pela 1ª linha:** $$+2\det\begin{pmatrix}-1&4\\2&5\end{pmatrix}-1\det\begin{pmatrix}3&4\\1&5\end{pmatrix}+0\det\begin{pmatrix}3&-1\\1&2\end{pmatrix}.$$`,
            r`**Calcule os determinantes $2\times2$** com $ad-bc$: $(-1)\cdot5-4\cdot2=-13$ e $3\cdot5-4\cdot1=11$ (o terceiro termo zera porque multiplica por $0$).`,
            r`**Junte tudo respeitando o sinal menos do termo do meio:** $$2(-13)-1(11)+0=-26-11=-37.$$`,
          ],
          answer: r`$-37$`,
          pitfalls: [
            r`Esquecer de inverter o sinal do segundo termo na expansão pela primeira linha.`,
          ],
        },
      ],
    },
    {
      id: "sistemas",
      title: "Sistemas lineares",
      blocks: [
        {
          type: "text",
          text: r`Um sistema linear reúne várias equações que precisam valer ao mesmo tempo. Para resolver qualquer sistema sem se perder em contas, o método padrão é **escalonar**: combinar as equações para eliminar uma incógnita de cada vez até o sistema ficar em "escada".`,
        },
        {
          type: "intuition",
          title: "Três cenários possíveis (pensando em duas retas)",
          text: r`Imagine duas equações com $x$ e $y$, ou seja, duas retas no plano. Elas podem se cruzar em um ponto (**solução única**, sistema possível e determinado — SPD), ser a mesma reta escrita de duas formas (**infinitas soluções**, possível e indeterminado — SPI) ou ser paralelas distintas (**nenhuma solução**, impossível — SI).`,
        },
        {
          type: "recipe",
          title: "Roteiro de escalonamento",
          steps: [
            r`Escolha uma equação simples (de preferência com coeficiente $1$ ou $-1$) para eliminar uma variável das outras duas equações.`,
            r`Resolva o sistema menor que sobrou, eliminando a próxima variável.`,
            r`Observe o resultado: se surgir uma contradição como $0=5$, o sistema é **impossível**; se surgir $0=0$ (equação redundante), há **infinitas soluções**; caso contrário, volte substituindo de trás para frente.`,
          ],
        },
        {
          type: "formula",
          title: "Critério pelo determinante (sistema quadrado)",
          text: r`$$\det A\ne 0 \implies \text{solução única (SPD)}\qquad\qquad \det A=0 \implies \text{infinitas soluções (SPI) ou nenhuma (SI)}$$ O determinante da matriz dos coeficientes decide rápido se existe solução única, mas quando dá $0$ você ainda precisa escalonar para distinguir SPI de SI.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Escalonando um sistema 3×3",
          open: true,
          statement: r`Resolva o sistema $\begin{cases}x+y+z=6\\2x-y+z=3\\x+2y-z=2\end{cases}$.`,
          understand: r`Como os coeficientes de $z$ são todos $+1$ ou $-1$, o caminho mais limpo é usar a 3ª equação (que tem $-z$) para zerar $z$ nas outras duas e reduzir o problema a um sistema $2\times2$.`,
          steps: [
            r`**Elimine $z$** somando a 3ª equação com cada uma das duas primeiras:
- 1ª + 3ª: $(x+y+z)+(x+2y-z)=6+2 \implies 2x+3y=8$.
- 2ª + 3ª: $(2x-y+z)+(x+2y-z)=3+2 \implies 3x+y=5$.`,
            r`**Resolva o sistema $2\times2$:** da segunda nova equação, $y=5-3x$. Substituindo na primeira: $$2x+3(5-3x)=8 \implies 2x+15-9x=8 \implies -7x=-7 \implies x=1.$$`,
            r`**Substitua de volta** para achar $y$ e $z$: $y=5-3(1)=2$, e pela 1ª equação original, $1+2+z=6 \implies z=3$.`,
          ],
          answer: r`$(x,y,z)=(1,2,3)$`,
          takeaway: r`Antes de encerrar, teste a tripla encontrada nas três equações originais: $1+2+3=6$, $2-2+3=3$ e $1+4-3=2$. Conferido!`,
        },
        {
          type: "checkpoint",
          question: r`Num sistema linear $2\times2$, você calculou o determinante da matriz dos coeficientes e encontrou $\det A=0$. O que isso significa?`,
          options: [
            {
              label: r`O sistema com certeza não tem solução`,
              feedback: r`Não necessariamente! $\det A=0$ também ocorre quando uma equação é múltipla da outra, caso em que existem infinitas soluções.`,
            },
            {
              label: r`O sistema não tem solução única: pode ter infinitas soluções ou nenhuma`,
              correct: true,
              feedback: r`Isso mesmo! $\det A=0$ descarta solução única; escalonando o sistema, uma contradição ($0=5$) indica nenhuma solução e $0=0$ indica infinitas.`,
            },
            {
              label: r`A solução única é $(0,0)$`,
              feedback: r`A solução única $(0,0)$ acontece em sistemas homogêneos quando $\det A\ne 0$. Com $\det A=0$, nunca há solução única.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Com $u=(1,2)$ e $v=(3,-1)$, calcule $u+v$, $2u-v$ e $u\cdot v$.`,
        hint: r`Coordenada a coordenada.`,
        steps: [r`$u+v=(4,1)$, $2u-v=(2-3,4+1)$ e $u\cdot v=3-2$.`],
        answer: r`$(4,1)$, $(-1,5)$ e $1$`,
      },
      {
        statement: r`Calcule $\det\begin{pmatrix}2&3\\1&4\end{pmatrix}$.`,
        hint: r`$ad-bc$.`,
        steps: [r`$8-3$.`],
        answer: r`$5$`,
      },
    ],
    [
      {
        statement: r`Calcule $AB$ para $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ e $B=\begin{pmatrix}3&0\\1&2\end{pmatrix}$.`,
        hint: r`Linha de $A$ vezes coluna de $B$.`,
        steps: [r`$\begin{pmatrix}1\cdot3+2\cdot1&1\cdot0+2\cdot2\\0\cdot3+1\cdot1&0\cdot0+1\cdot2\end{pmatrix}$.`],
        answer: r`$\begin{pmatrix}5&4\\1&2\end{pmatrix}$`,
      },
      {
        statement: r`Resolva $x+y+z=6$, $2x-y+z=3$ e $x+2y-z=2$.`,
        hint: r`Some a 1ª com a 3ª para eliminar $z$.`,
        steps: [
          r`1ª + 3ª: $2x+3y=8$. 2ª + 3ª: $3x+y=5$.`,
          r`Da segunda, $y=5-3x$; então $2x+15-9x=8$, logo $x=1$, $y=2$ e $z=3$.`,
        ],
        answer: r`$(x,y,z)=(1,2,3)$`,
      },
    ],
    [
      {
        statement: r`Para que valor de $k$ os vetores $(2,k)$ e $(3,-6)$ são perpendiculares?`,
        hint: r`Produto escalar zero.`,
        steps: [r`$6-6k=0$.`],
        answer: r`$k=1$`,
      },
      {
        statement: r`Calcule $\det\begin{pmatrix}1&2&3\\0&1&4\\5&6&0\end{pmatrix}$.`,
        hint: r`Abra pela primeira linha.`,
        steps: [r`$1(0-24)-2(0-20)+3(0-5)=-24+40-15$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Classifique o sistema $x+ky=1$, $kx+y=1$ conforme o valor de $k$.`,
        hint: r`Determinante $1-k^2$; depois teste $k=1$ e $k=-1$.`,
        steps: [
          r`Se $k\ne\pm1$, o determinante não é $0$: solução única.`,
          r`$k=1$: as duas equações são $x+y=1$, com infinitas soluções. $k=-1$: $x-y=1$ e $-x+y=1$ se contradizem.`,
        ],
        answer: r`Única se $k\ne\pm1$; infinitas se $k=1$; nenhuma se $k=-1$`,
      },
    ],
  ],
  moreTopics: [],
};
