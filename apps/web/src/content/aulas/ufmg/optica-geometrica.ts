import type { Lesson } from "../types";

const r = String.raw;

/** Espelhos e Lentes, da Física da UFMG (Óptica Geométrica). */
export const espelhosELentes: Lesson = {
  slug: "espelhos-e-lentes",
  title: "Espelhos e Lentes",
  summary:
    "Espelhos planos e esféricos, lentes delgadas, a equação de Gauss, aumento linear, vergência e associação de lentes.",
  goals: [
    "usar a equação de Gauss com a convenção de sinais certa",
    "dizer se a imagem é real ou virtual, direita ou invertida, maior ou menor",
    "combinar duas lentes, juntas ou separadas",
  ],
  sections: [
    {
      id: "formacao-de-imagens",
      title: "Como espelhos e lentes formam imagens",
      blocks: [
        {
          type: "text",
          text: r`Quando você olha para um espelho de banheiro, usa uma lupa ou ajusta um projetor, o problema físico é sempre o mesmo: um objeto emite (ou reflete) raios de luz em várias direções, e um elemento óptico desvia esses raios. **Onde os raios vão parar depois do desvio** define onde a imagem se forma, se ela cabe numa tela e qual será o seu tamanho.`,
        },
        {
          type: "intuition",
          title: "O segredo do modelo paraxial",
          text: r`Na prática, a geometria exata de uma esfera não junta *todos* os raios num único ponto perfeito. Mas, se considerarmos apenas raios que chegam perto do centro do espelho ou da lente e com ângulos pequenos em relação ao eixo principal (**aproximação paraxial**), todos os raios que saem de um ponto do objeto passam a convergir (ou parecer divergir) de um único ponto imagem. É essa aproximação que transforma trigonometria pesada em uma equação algébrica simples.`,
        },
        {
          type: "compare",
          title: "Imagem real vs. Imagem virtual (não confunda!)",
          left: {
            label: "Imagem real (s' > 0)",
            tone: "good",
            items: [
              r`Os raios de luz **realmente se cruzam** no ponto da imagem depois de refletir ou refratar.`,
              r`Pode ser **projetada** numa parede, anteparo ou sensor de câmera.`,
              r`Para um único objeto real, costuma sair **invertida** ($m<0$).`,
            ],
          },
          right: {
            label: "Imagem virtual (s' < 0)",
            tone: "neutral",
            items: [
              r`Os raios **não se cruzam** ali; apenas seus prolongamentos parecem sair daquele ponto.`,
              r`**Não** pode ser projetada num anteparo — você só a vê olhando *para dentro* do espelho ou *através* da lente.`,
              r`Para um único objeto real, costuma sair **direita** ($m>0$).`,
            ],
          },
        },
      ],
    },
    {
      id: "espelhos",
      title: "Espelhos planos e esféricos",
      blocks: [
        {
          type: "text",
          text: r`No **espelho plano**, os raios refletem mantendo o mesmo ângulo com a normal e parecem vir de trás do espelho. Por isso, a imagem é sempre **virtual**, **direita**, do **mesmo tamanho** do objeto e fica exatamente à mesma distância atrás do espelho que o objeto está na frente.`,
        },
        {
          type: "text",
          text: r`Já num **espelho esférico** de raio de curvatura $R$, a superfície curva funciona como um "funil" ou um "espalhador" de luz. Raios que chegam paralelos ao eixo principal se encontram (no **côncavo**) ou parecem divergir (no **convexo**) de um ponto especial chamado **foco**, cuja distância ao vértice do espelho é $f = \frac{R}{2}$.`,
        },
        {
          type: "formula",
          title: "Equação de Gauss e aumento linear transversal",
          text: r`$$\frac{1}{s}+\frac{1}{s'}=\frac{1}{f}\qquad\qquad m=\frac{y'}{y}=-\frac{s'}{s}$$
- $s$: distância do **objeto** até o vértice do espelho (ou centro da lente).
- $s'$: distância da **imagem** até o vértice.
- $f$: **distância focal** ($f = R/2$ para espelhos esféricos; no espelho plano, $R \to \infty \implies f \to \infty$ e $s' = -s$).
- $y$ e $y'$: alturas do objeto e da imagem; $m$ é o **aumento linear**.`,
        },
        {
          type: "intuition",
          title: "Entendendo os sinais sem decorar uma tabela cega",
          text: r`Toda a convenção de sinais gira em torno de uma pergunta simples: **a luz realmente passa por ali depois de interagir com o espelho?** No espelho, a luz bate na frente e volta para a frente — então a **frente** é o lado real ($+$) e **atrás** do espelho é o lado virtual ($-$). Já no aumento $m = -\frac{s'}{s}$, o sinal de menos aparece porque uma imagem real de um objeto real ($s>0, s'>0$) sempre cruza o eixo e fica de cabeça para baixo ($m<0$); quando a imagem é virtual ($s'<0$), o "menos com menos" dá $m>0$ (de cabeça para cima).`,
        },
        {
          type: "list",
          items: [
            r`**Foco ($f$):** $f > 0$ para espelho **côncavo** (foco real, na frente); $f < 0$ para espelho **convexo** (foco virtual, atrás).`,
            r`**Posição da imagem ($s'$):** $s' > 0$ indica imagem **real** (na frente do espelho); $s' < 0$ indica imagem **virtual** (atrás do espelho).`,
            r`**Orientação e tamanho ($m$):** $m < 0$ significa imagem **invertida**; $m > 0$ significa imagem **direita**; $|m| > 1$ é **maior** que o objeto e $|m| < 1$ é **menor**.`,
          ],
        },
        {
          type: "recipe",
          title: "Roteiro para não errar nenhuma conta com Gauss",
          steps: [
            r`**Fixe os sinais antes da conta:** escreva $f$ com o sinal certo ($+$ se côncavo/convergente, $-$ se convexo/divergente) e confira se todas as distâncias estão na **mesma unidade** (tudo em $\text{cm}$ ou tudo em $\text{m}$).`,
            r`**Isole $\frac{1}{s'}$:** use $\frac{1}{s'} = \frac{1}{f} - \frac{1}{s}$ e reduza ao mesmo denominador.`,
            r`**Inverta a fração no final:** ache $s'$ virando o resultado de ponta-cabeça (não entregue $\frac{1}{s'}$ como resposta!).`,
            r`**Calcule $m = -\frac{s'}{s}$:** leia o sinal de $s'$ (real/virtual), o sinal de $m$ (invertida/direita) e o módulo $|m|$ (maior/menor).`,
          ],
        },
        {
          type: "warning",
          text: r`Dois erros clássicos de prova: (1) esquecer o sinal negativo de $f$ no espelho **convexo** (ou lente divergente); (2) achar $\frac{1}{s'} = \frac{2}{30}$ e parar ali — você precisa **inverter** para obter $s' = \frac{30}{2} = 15\text{ cm}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Objeto diante de um espelho côncavo",
          open: true,
          statement: r`Um objeto de altura $4\text{ cm}$ está a $30\text{ cm}$ de um espelho côncavo de foco $10\text{ cm}$. Determine a posição e as características da imagem.`,
          understand: r`Como o espelho é côncavo, o foco é positivo ($f = +10\text{ cm}$). O objeto é real e está na frente do espelho ($s = +30\text{ cm}$), além do centro de curvatura ($R = 2f = 20\text{ cm}$). Vamos aplicar Gauss para achar $s'$ e depois calcular $m$.`,
          steps: [
            r`**Substitua na equação de Gauss:** com $s = 30\text{ cm}$ e $f = 10\text{ cm}$,
$$\frac{1}{30} + \frac{1}{s'} = \frac{1}{10}.$$`,
            r`**Isole $\frac{1}{s'}$ usando o MMC ($30$):**
$$\frac{1}{s'} = \frac{1}{10} - \frac{1}{30} = \frac{3 - 1}{30} = \frac{2}{30} = \frac{1}{15}.$$`,
            r`**Inverta para achar $s'$:**
$$s' = +15\text{ cm}.$$ Como $s' > 0$, a imagem é **real** e se forma $15\text{ cm}$ na frente do espelho.`,
            r`**Calcule o aumento linear $m$:**
$$m = -\frac{s'}{s} = -\frac{15}{30} = -0{,}5.$$ O sinal negativo mostra que a imagem é **invertida**, e $|m| = 0{,}5$ indica que tem **metade** da altura do objeto ($y' = -0{,}5 \cdot 4 = -2\text{ cm}$).`,
          ],
          answer: r`Imagem real, invertida, com metade do tamanho ($2\text{ cm}$), a $15\text{ cm}$ na frente do espelho`,
          pitfalls: [
            r`Colocar $m = +\frac{s'}{s}$ sem o sinal de menos: isso faria você achar que a imagem real é direita, o que está errado para um único espelho.`,
          ],
          takeaway: r`Em um espelho côncavo, quando o objeto está além de $2f$ ($s > 2f$), a imagem real sempre se forma entre $f$ e $2f$, invertida e reduzida.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Espelho de maquiagem (objeto entre o foco e o espelho)",
          open: false,
          statement: r`Um rosto está a $5\text{ cm}$ de um espelho côncavo de foco $10\text{ cm}$. Onde se forma a imagem e como ela aparece?`,
          understand: r`Agora o objeto está **mais perto** do espelho do que o foco ($s = 5\text{ cm} < f = 10\text{ cm}$). Espere um resultado com $s' < 0$ (imagem virtual e ampliada — exatamente o que acontece num espelho de aumento!).`,
          steps: [
            r`**Aplique Gauss:**
$$\frac{1}{s'} = \frac{1}{10} - \frac{1}{5} = \frac{1 - 2}{10} = -\frac{1}{10}.$$`,
            r`**Inverta para achar $s'$:** $s' = -10\text{ cm}$ (imagem **virtual**, $10\text{ cm}$ atrás do espelho).`,
            r`**Calcule o aumento:**
$$m = -\frac{s'}{s} = -\frac{-10}{5} = +2.$$`,
          ],
          answer: r`Virtual, direita e $2$ vezes maior, parecendo estar $10\text{ cm}$ atrás do espelho`,
          takeaway: r`Colocar o objeto entre o espelho côncavo e seu foco inverte o comportamento: em vez de projetar uma imagem real, o espelho amplia uma imagem virtual direita.`,
        },
        {
          type: "checkpoint",
          question: r`Ao usar a equação de Gauss para um espelho esférico com objeto real ($s > 0$), você obtém $s' = -12\text{ cm}$ e $m = +0{,}4$. O que esses sinais garantem sobre o espelho e a imagem?`,
          options: [
            {
              label: r`A imagem é real, direita e menor, e o espelho é côncavo.`,
              feedback: r`Atenção ao sinal de $s'$: $s' < 0$ significa imagem **virtual** (atrás do espelho), nunca real.`,
            },
            {
              label: r`A imagem é virtual, direita e menor, e o espelho é convexo.`,
              correct: true,
              feedback: r`Exato! $s' < 0$ garante imagem virtual; $m = +0{,}4 > 0$ garante direita e $|m| < 1$ garante menor. O único espelho que forma imagem virtual **menor** de um objeto real é o convexo ($f < 0$, como retrovisores de carro).`,
            },
            {
              label: r`A imagem é virtual, invertida e ampliada, e o espelho é convexo.`,
              feedback: r`Olhe o sinal e o módulo de $m$: $m = +0{,}4$ é positivo (imagem **direita**, não invertida) e menor que $1$ (imagem **menor**, não ampliada).`,
            },
          ],
        },
      ],
    },
    {
      id: "lentes",
      title: "Lentes delgadas",
      blocks: [
        {
          type: "text",
          text: r`Boas notícias: uma lente delgada obedece **exatamente à mesma** equação de Gauss ($\frac{1}{s} + \frac{1}{s'} = \frac{1}{f}$) e à mesma fórmula de aumento ($m = -\frac{s'}{s}$) que os espelhos esféricos!`,
        },
        {
          type: "intuition",
          title: "O que muda do espelho para a lente?",
          text: r`No espelho, a luz reflete e volta para o mesmo lado. Na lente, a luz **atravessa**. Portanto, o "lado para onde a luz vai" é o **outro lado** da lente: é lá que uma imagem real ($s' > 0$) se forma, podendo ser projetada numa tela. Se $s' < 0$, a imagem é virtual e parece estar do **mesmo lado** do objeto (você a vê olhando através da lente).`,
        },
        {
          type: "compare",
          title: "Espelhos vs. Lentes na convenção de Gauss",
          left: {
            label: "Espelhos",
            tone: "neutral",
            items: [
              r`$f > 0$: **côncavo**; $f < 0$: **convexo**.`,
              r`Imagem real ($s' > 0$): **na frente** do espelho (mesmo lado do objeto).`,
              r`Imagem virtual ($s' < 0$): **atrás** do espelho.`,
            ],
          },
          right: {
            label: "Lentes delgadas",
            tone: "neutral",
            items: [
              r`$f > 0$: **convergente**; $f < 0$: **divergente**.`,
              r`Imagem real ($s' > 0$): do **outro lado** da lente (lado por onde a luz sai).`,
              r`Imagem virtual ($s' < 0$): do **mesmo lado** do objeto.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Vergência (o \"grau\" da lente) e lentes justapostas",
          text: r`$$V = \frac{1}{f}\qquad\text{(com }f\text{ obrigatoriamente em metros, e }V\text{ em dioptrias: }\text{di}=\text{m}^{-1}\text{)}$$ Quando duas ou mais lentes delgadas estão **justapostas** (encostadas uma na outra), o conjunto equivale a uma única lente cuja vergência é a soma das vergências individuais:
$$V_{\text{eq}} = V_1 + V_2 \quad\Longleftrightarrow\quad \frac{1}{f_{\text{eq}}} = \frac{1}{f_1} + \frac{1}{f_2}.$$`,
        },
        {
          type: "warning",
          text: r`Nunca calcule vergência usando $f$ em centímetros! Se $f = 25\text{ cm}$, converta primeiro para $f = 0{,}25\text{ m}$ e só então faça $V = \frac{1}{0{,}25} = +4\text{ di}$. Lembre também do caso da **lupa**: quando o objeto fica entre uma lente convergente e o foco ($s < f$), sai $s' < 0$ e $m > 1$ — uma imagem virtual, direita e ampliada.`,
        },
        {
          type: "recipe",
          title: "Como resolver duas lentes separadas por uma distância d",
          steps: [
            r`**Resolva a lente 1 isoladamente:** usando $s_1$ e $f_1$, encontre a posição da primeira imagem $s_1'$ e o primeiro aumento $m_1 = -\frac{s_1'}{s_1}$.`,
            r`**Passe a imagem 1 como objeto da lente 2:** a distância do objeto à segunda lente é $s_2 = d - s_1'$. Se $s_1' < d$, a primeira imagem cai antes da segunda lente ($s_2 > 0$, objeto real). Se $s_1' > d$, ela tentaria se formar *depois* da segunda lente, mas os raios são interceptados antes: $s_2 < 0$ (**objeto virtual**!).`,
            r`**Resolva a lente 2 com Gauss:** use $s_2$ (com seu sinal!) e $f_2$ para achar $s_2'$ e $m_2 = -\frac{s_2'}{s_2}$.`,
            r`**Calcule o aumento total multiplicando:** $m_{\text{total}} = m_1 \cdot m_2$ (nunca some os aumentos!).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Associação de duas lentes separadas (incluindo objeto virtual)",
          open: true,
          statement: r`Duas lentes convergentes têm focos $f_1 = 20\text{ cm}$ e $f_2 = 10\text{ cm}$ e estão separadas por $d = 25\text{ cm}$. Um objeto é colocado $30\text{ cm}$ antes da primeira lente. Onde se forma a imagem final e qual o aumento total?`,
          understand: r`Vamos tratar o problema em duas etapas em cascata: a lente 1 forma uma imagem intermediária que serve de entrada para a lente 2. Fique atento ao valor de $s_1'$ em comparação com a distância $d = 25\text{ cm}$ entre as lentes.`,
          steps: [
            r`**Etapa 1 (primeira lente):** com $s_1 = 30\text{ cm}$ e $f_1 = 20\text{ cm}$,
$$\frac{1}{s_1'} = \frac{1}{20} - \frac{1}{30} = \frac{3 - 2}{60} = \frac{1}{60} \implies s_1' = +60\text{ cm}.$$
O primeiro aumento é $m_1 = -\frac{60}{30} = -2$.`,
            r`**Transição para a segunda lente:** a imagem intermediária se formaria $60\text{ cm}$ depois da lente 1, mas a lente 2 está a apenas $d = 25\text{ cm}$! Logo, essa imagem cairia $60 - 25 = 35\text{ cm}$ **depois** da lente 2 — ela entra na conta como **objeto virtual**:
$$s_2 = d - s_1' = 25 - 60 = -35\text{ cm}.$$`,
            r`**Etapa 2 (segunda lente):** aplicando Gauss com $s_2 = -35\text{ cm}$ e $f_2 = +10\text{ cm}$,
$$\frac{1}{s_2'} = \frac{1}{f_2} - \frac{1}{s_2} = \frac{1}{10} - \frac{1}{-35} = \frac{1}{10} + \frac{1}{35} = \frac{7 + 2}{70} = \frac{9}{70}.$$
Invertendo: $s_2' = \frac{70}{9} \approx +7{,}8\text{ cm}$ (imagem **real**, $7{,}8\text{ cm}$ depois da lente 2).`,
            r`**Aumento total:** calculamos $m_2 = -\frac{s_2'}{s_2} = -\frac{70/9}{-35} = +\frac{2}{9}$, e multiplicamos:
$$m_{\text{total}} = m_1 \cdot m_2 = (-2) \cdot \left(+\frac{2}{9}\right) = -\frac{4}{9} \approx -0{,}44.$$`,
          ],
          answer: r`Imagem real a $\frac{70}{9}\text{ cm}$ ($\approx 7{,}8\text{ cm}$) depois da segunda lente, invertida e com $\frac{4}{9}$ do tamanho do objeto`,
          pitfalls: [
            r`Usar $s_2 = +35\text{ cm}$ em vez de $-35\text{ cm}$: como os raios ainda estão convergindo para um ponto *além* da lente 2, $s_2$ precisa ser negativo.`,
            r`Somar $m_1 + m_2$ em vez de multiplicar $m_1 \cdot m_2$: a lente 2 amplia/reduz uma imagem que já veio ampliada por $m_1$, então os fatores se multiplicam.`,
          ],
          takeaway: r`A fórmula $s_2 = d - s_1'$ já traz o sinal correto de $s_2$ automaticamente: se der positivo, o objeto está antes da lente 2; se der negativo, está depois (objeto virtual).`,
        },
        {
          type: "checkpoint",
          question: r`Num sistema de duas lentes separadas por $20\text{ cm}$, a primeira lente produziria sozinha uma imagem real a $s_1' = 35\text{ cm}$ dela. Qual é o valor de $s_2$ para usar na segunda lente?`,
          options: [
            {
              label: r`$s_2 = +15\text{ cm}$`,
              feedback: r`Cuidado com o sinal! $35\text{ cm}$ é maior que a separação de $20\text{ cm}$, então a imagem 1 cairia $15\text{ cm}$ **depois** da lente 2 — isso é um objeto virtual.`,
            },
            {
              label: r`$s_2 = -15\text{ cm}$`,
              correct: true,
              feedback: r`Perfeito! Aplicando $s_2 = d - s_1' = 20 - 35 = -15\text{ cm}$. Como os raios são interceptados pela segunda lente antes de cruzar, o objeto para ela é virtual ($s_2 < 0$).`,
            },
            {
              label: r`$s_2 = +55\text{ cm}$`,
              feedback: r`Você somou $20 + 35$, mas a luz avança da lente 1 para a lente 2, que já fica $20\text{ cm}$ adiante. A relação correta é $s_2 = d - s_1'$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual é a distância focal de um espelho côncavo de raio $40$ cm?`,
        hint: r`$f=\frac R2$.`,
        steps: [r`$f=\frac{40}2$.`],
        answer: r`$20$ cm`,
      },
      {
        statement: r`Um objeto está a $60$ cm de uma lente convergente de foco $20$ cm. Onde se forma a imagem e qual o aumento?`,
        hint: r`Equação de Gauss.`,
        steps: [r`$\frac1{s'}=\frac1{20}-\frac1{60}=\frac2{60}$, $s'=30$ cm.`, r`$m=-\frac{30}{60}$.`],
        answer: r`$s'=30$ cm (real), $m=-0{,}5$`,
      },
      {
        statement: r`Uma lente tem vergência de $+5$ dioptrias. Qual a distância focal? Ela é convergente ou divergente?`,
        hint: r`$f=\frac1V$ em metros.`,
        steps: [r`$f=\frac15=0{,}2$ m.`],
        answer: r`$20$ cm, convergente`,
      },
    ],
    [
      {
        statement: r`Um objeto está a $30$ cm de um espelho convexo de foco $-15$ cm. Caracterize a imagem.`,
        hint: r`No espelho convexo, $f<0$.`,
        steps: [r`$\frac1{s'}=-\frac1{15}-\frac1{30}=-\frac3{30}$, $s'=-10$ cm.`, r`$m=-\frac{-10}{30}=\frac13$.`],
        answer: r`Virtual, direita, $\frac13$ do tamanho, $10$ cm atrás do espelho`,
      },
      {
        statement: r`Uma lupa de foco $10$ cm observa um inseto a $5$ cm dela. Qual o aumento?`,
        hint: r`O objeto está entre a lente e o foco.`,
        steps: [r`$\frac1{s'}=\frac1{10}-\frac15=-\frac1{10}$, $s'=-10$ cm.`, r`$m=-\frac{-10}5=2$.`],
        answer: r`$m=2$: imagem virtual, direita e com o dobro do tamanho`,
      },
      {
        statement: r`Um objeto está a $20$ cm de uma lente divergente de foco $-20$ cm. Onde fica a imagem?`,
        hint: r`Lente divergente sempre dá imagem virtual de objeto real.`,
        steps: [r`$\frac1{s'}=-\frac1{20}-\frac1{20}=-\frac1{10}$, $s'=-10$ cm.`, r`$m=\frac{10}{20}=0{,}5$.`],
        answer: r`$10$ cm antes da lente, virtual, direita, metade do tamanho`,
      },
    ],
    [
      {
        statement: r`Onde colocar um objeto diante de um espelho côncavo de foco $12$ cm para obter uma imagem real com o dobro do tamanho?`,
        hint: r`Real e ampliada: $m=-2$, ou seja, $s'=2s$.`,
        steps: [r`$\frac1s+\frac1{2s}=\frac3{2s}=\frac1{12}$.`, r`$s=18$ cm e $s'=36$ cm.`],
        answer: r`A $18$ cm do espelho (imagem a $36$ cm)`,
      },
      {
        statement: r`Duas lentes justapostas têm vergências $+4$ di e $-1{,}5$ di. Qual a distância focal do conjunto?`,
        hint: r`Vergências se somam.`,
        steps: [r`$V=4-1{,}5=2{,}5$ di.`, r`$f=\frac1{2{,}5}$ m.`],
        answer: r`$f=0{,}4$ m $=40$ cm (convergente)`,
      },
      {
        statement: r`Um projetor forma numa tela a $3$ m da lente uma imagem $50$ vezes maior que o slide. Qual o foco da lente?`,
        hint: r`Imagem real e invertida: $m=-50$.`,
        steps: [r`$s=\frac{s'}{50}=\frac3{50}=0{,}06$ m.`, r`$\frac1f=\frac1{0{,}06}+\frac13=\frac{50}3+\frac13=17$ di.`],
        answer: r`$f=\frac1{17}$ m $\approx5{,}9$ cm`,
      },
    ],
    [
      {
        statement: r`Duas lentes convergentes, de focos $10$ cm e $20$ cm, estão separadas por $40$ cm. Um objeto está $15$ cm antes da primeira. Caracterize a imagem final.`,
        hint: r`A imagem da primeira lente é o objeto da segunda.`,
        steps: [
          r`Primeira: $\frac1{s_1'}=\frac1{10}-\frac1{15}=\frac1{30}$, $s_1'=30$ cm, $m_1=-2$.`,
          r`Essa imagem fica $40-30=10$ cm antes da segunda: $s_2=10$ cm.`,
          r`Segunda: $\frac1{s_2'}=\frac1{20}-\frac1{10}=-\frac1{20}$, $s_2'=-20$ cm, $m_2=2$.`,
          r`$m=m_1m_2=-4$.`,
        ],
        answer: r`Virtual, $20$ cm antes da segunda lente, invertida e $4$ vezes maior`,
      },
      {
        statement: r`Mostre que, numa lente convergente, a menor distância possível entre um objeto real e sua imagem real é $4f$.`,
        hint: r`Escreva $D=s+s'$ em função de $s$ e minimize.`,
        steps: [
          r`$s'=\frac{sf}{s-f}$, então $D(s)=s+\frac{sf}{s-f}=\frac{s^2}{s-f}$ para $s>f$.`,
          r`$D'(s)=\frac{s(s-2f)}{(s-f)^2}=0$ dá $s=2f$.`,
          r`$D(2f)=\frac{4f^2}{f}=4f$.`,
        ],
        answer: r`Mínimo em $s=s'=2f$, com $D=4f$`,
      },
      {
        statement: r`Um objeto se aproxima de um espelho côncavo de foco $20$ cm, indo de $60$ cm para $30$ cm. O que acontece com a imagem?`,
        hint: r`Calcule $s'$ e $m$ nas duas posições.`,
        steps: [
          r`$s=60$: $\frac1{s'}=\frac1{20}-\frac1{60}=\frac1{30}$, $s'=30$ cm, $m=-0{,}5$.`,
          r`$s=30$: $\frac1{s'}=\frac1{20}-\frac1{30}=\frac1{60}$, $s'=60$ cm, $m=-2$.`,
        ],
        answer: r`A imagem se afasta de $30$ para $60$ cm e cresce de $0{,}5$ para $2$ vezes, sempre real e invertida`,
      },
    ],
  ],
  moreTopics: ["Óptica geométrica", "Refração", "Instrumentos ópticos"],
};

/** Refração em Superfícies Esféricas, da Física da UFMG (Óptica Geométrica). */
export const refracaoEmSuperficiesEsfericas: Lesson = {
  slug: "refracao-em-superficies-esfericas",
  title: "Refração em Superfícies Esféricas",
  summary:
    "Imagem formada por uma superfície esférica entre dois meios, profundidade aparente e a equação dos fabricantes de lentes.",
  goals: [
    "aplicar a equação da superfície refratora esférica com os sinais certos",
    "calcular profundidade aparente",
    "obter o foco de uma lente a partir dos raios e do índice de refração",
  ],
  sections: [
    {
      id: "da-lei-de-snell-a-superficie",
      title: "Da Lei de Snell à superfície refratora",
      blocks: [
        {
          type: "text",
          text: r`Na aula anterior, usamos a equação de Gauss diretamente para lentes delgadas no ar. Mas **de onde vem** a distância focal $f$ de uma lente? Por que uma lente de vidro converge no ar, mas uma bolha de ar com o mesmo formato **diverge** dentro da água? Para responder a isso, precisamos olhar para o que acontece em cada interface onde a luz muda de meio.`,
        },
        {
          type: "intuition",
          title: "A ponte entre Snell e Gauss",
          text: r`Quando um raio atravessa uma fronteira esférica entre dois meios de índices $n_1$ e $n_2$, ele sofre refração segundo a Lei de Snell ($n_1 \sen\theta_1 = n_2 \sen\theta_2$). Na aproximação paraxial (ângulos pequenos, onde $\sen\theta \approx \theta$), essa lei vira uma relação linear simples entre as posições $s$ do objeto e $s'$ da imagem. Uma lente comum nada mais é do que **duas** superfícies dessas coladas uma na outra!`,
        },
      ],
    },
    {
      id: "superficie",
      title: "Uma superfície esférica",
      blocks: [
        {
          type: "text",
          text: r`Considere uma única fronteira esférica de raio de curvatura $R$ separando dois meios transparentes: a luz parte de um objeto no meio de índice $n_1$ e entra no meio de índice $n_2$.`,
        },
        {
          type: "formula",
          title: "Equação da superfície refratora esférica",
          text: r`$$\frac{n_1}{s}+\frac{n_2}{s'}=\frac{n_2-n_1}{R}\qquad\qquad m=-\frac{n_1\,s'}{n_2\,s}$$
- $n_1$: índice de refração do meio **de onde a luz vem** (meio incidente).
- $n_2$: índice de refração do meio **para onde a luz vai** (meio refratado).
- $s$ e $s'$: distâncias do objeto e da imagem até o vértice da superfície.
- $R$: raio de curvatura da superfície esférica.`,
        },
        {
          type: "intuition",
          title: "Como ler os sinais de R, s' e m sem errar",
          text: r`A lógica é idêntica à das lentes: o lado "real" ($+$) é o lado **para onde a luz vai** (o meio $n_2$). Se o centro da esfera que forma a superfície estiver lá dentro de $n_2$, então $R > 0$ (superfície **convexa** vista por quem chega com a luz). Se o centro da esfera estiver do lado de onde a luz veio ($n_1$), então $R < 0$ (superfície **côncava**). E repare no fator $\frac{n_1}{n_2}$ dentro do aumento $m$: como os meios antes e depois têm índices diferentes, o desvio da inclinação muda a altura da imagem.`,
        },
        {
          type: "compare",
          title: "Resumo dos sinais na superfície refratora",
          left: {
            label: "Sinais positivos (+)",
            tone: "good",
            items: [
              r`$R > 0$: centro de curvatura no lado de $n_2$ (superfície **convexa** vista pelo objeto).`,
              r`$s' > 0$: imagem **real**, formada dentro do meio $n_2$.`,
              r`$m > 0$: imagem **direita**.`,
            ],
          },
          right: {
            label: "Sinais negativos (-)",
            tone: "neutral",
            items: [
              r`$R < 0$: centro de curvatura no lado de $n_1$ (superfície **côncava** vista pelo objeto).`,
              r`$s' < 0$: imagem **virtual**, que parece estar do lado de $n_1$.`,
              r`$m < 0$: imagem **invertida**.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Nunca troque $n_1$ por $n_2$! $n_1$ é sempre o meio onde a luz **começa** a viagem (no objeto), e $n_2$ é o meio para onde ela **vai** (em direção ao observador). Se você olha de fora para um peixe na água, $n_1 = 1{,}33$ (água) e $n_2 = 1$ (ar) — e não o contrário!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Objeto visto através de um bastão de vidro",
          open: true,
          statement: r`Um bastão maciço de vidro ($n = 1{,}5$) tem a ponta arredondada em forma convexa de raio $5\text{ cm}$. Um pequeno objeto está no ar ($n = 1$), sobre o eixo, a $20\text{ cm}$ da ponta. Onde se forma a imagem e qual o seu aumento?`,
          understand: r`A luz sai do objeto no ar ($n_1 = 1$) e entra no vidro ($n_2 = 1{,}5$). Como a ponta é **convexa** vista pelo objeto, a "barriga" aponta para o ar e o centro de curvatura fica dentro do vidro (lado para onde a luz vai), logo $R = +5\text{ cm}$.`,
          steps: [
            r`**Identifique os dados com sinais:** $n_1 = 1$, $n_2 = 1{,}5$, $s = +20\text{ cm}$ e $R = +5\text{ cm}$.`,
            r`**Substitua na equação da superfície refratora:**
$$\frac{1}{20} + \frac{1{,}5}{s'} = \frac{1{,}5 - 1}{5} = \frac{0{,}5}{5} = 0{,}1.$$`,
            r`**Isole $\frac{1{,}5}{s'}$ e resolva para $s'$:**
$$\frac{1{,}5}{s'} = 0{,}1 - \frac{1}{20} = 0{,}1 - 0{,}05 = 0{,}05 \implies s' = \frac{1{,}5}{0{,}05} = +30\text{ cm}.$$
Como $s' > 0$, a imagem é **real** e se forma $30\text{ cm}$ dentro do vidro.`,
            r`**Calcule o aumento linear $m$** (lembrando dos índices $n_1$ e $n_2$!):
$$m = -\frac{n_1\,s'}{n_2\,s} = -\frac{1 \cdot 30}{1{,}5 \cdot 20} = -\frac{30}{30} = -1.$$`,
          ],
          answer: r`Imagem real, $30\text{ cm}$ dentro do vidro, invertida e do mesmo tamanho ($m = -1$)`,
          pitfalls: [
            r`Esquecer o fator $\frac{n_1}{n_2}$ em $m$: se você usasse $-\frac{s'}{s}$, acharia $-1{,}5$ em vez de $-1$.`,
          ],
          takeaway: r`Na superfície refratora, confira sempre dois pontos antes da conta: quem é $n_1 \to n_2$ e onde fica o centro de curvatura para decidir o sinal de $R$.`,
        },
        {
          type: "formula",
          title: "Caso especial: superfície plana e profundidade aparente",
          text: r`Numa superfície plana (como a água parada de uma piscina), o raio de curvatura tende ao infinito ($R \to \infty$), o que zera o lado direito $\frac{n_2-n_1}{R} = 0$:
$$\frac{n_1}{s} + \frac{n_2}{s'} = 0 \quad\implies\quad s' = -\frac{n_2}{n_1}\,s.$$`,
        },
        {
          type: "intuition",
          title: "Por que a piscina parece mais rasa?",
          text: r`Quando você olha de fora ($n_2 = 1$) para uma moeda no fundo da água ($n_1 = 1{,}33$), temos $s' = -\frac{1}{1{,}33}s \approx -0{,}75\,s$. O sinal negativo avisa que a imagem é **virtual** (parece estar ainda dentro da água, lado de $n_1$), mas a uma profundidade equivalente a apenas $75\%$ da real! Já para um mergulhador olhando de baixo para um pássaro no ar ($n_1 = 1, n_2 = 1{,}33$), acontece o oposto: $s' = -1{,}33\,s$, ou seja, o pássaro parece mais distante.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Moeda no fundo da piscina",
          open: false,
          statement: r`Uma moeda está no fundo de uma piscina de $2{,}0\text{ m}$ de profundidade ($n_{\text{água}} = 1{,}33$). Vista quase na vertical por alguém de fora (no ar, $n = 1$), a que profundidade ela parece estar?`,
          understand: r`A luz sai da moeda (na água, logo $n_1 = 1{,}33$) e chega ao observador (no ar, logo $n_2 = 1$). Como a superfície da água é plana, usamos $s' = -\frac{n_2}{n_1}s$.`,
          steps: [
            r`**Aplique a fórmula da superfície plana** com $s = 2{,}0\text{ m}$:
$$s' = -\frac{1}{1{,}33} \cdot 2{,}0 \approx -1{,}50\text{ m}.$$`,
            r`**Interprete o sinal:** $s' < 0$ indica imagem virtual, do mesmo lado da água, a $1{,}50\text{ m}$ abaixo da superfície.`,
          ],
          answer: r`Parece estar a $1{,}50\text{ m}$ de profundidade (ou seja, $0{,}50\text{ m}$ mais rasa do que realmente é)`,
        },
        {
          type: "checkpoint",
          question: r`Você observa de cima (no ar, $n=1$) um peixe nadando na água ($n=1{,}33$). Na equação da superfície plana $s' = -\frac{n_2}{n_1}s$, quais valores você deve substituir para $n_1$ e $n_2$?`,
          options: [
            {
              label: r`$n_1 = 1$ e $n_2 = 1{,}33$`,
              feedback: r`Inverteu! A luz vai do **peixe** até o **seu olho** — não do olho até o peixe. Logo, o meio de origem ($n_1$) é a água.`,
            },
            {
              label: r`$n_1 = 1{,}33$ e $n_2 = 1$`,
              correct: true,
              feedback: r`Isso mesmo! $n_1$ é sempre o meio de onde a luz parte (água, junto ao peixe) e $n_2$ é o meio para onde a luz entra (ar, onde você observa). Assim sai $|s'| < s$: o peixe parece mais raso.`,
            },
          ],
        },
      ],
    },
    {
      id: "fabricantes",
      title: "Duas superfícies: a lente",
      blocks: [
        {
          type: "text",
          text: r`Agora podemos juntar tudo e responder de onde sai o foco $f$ de uma lente. Uma lente delgada feita de um material de índice $n_{\text{lente}}$ e imersa num meio de índice $n_{\text{meio}}$ é formada por **duas** superfícies esféricas bem próximas: a face 1 (raio $R_1$), por onde a luz entra, e a face 2 (raio $R_2$), por onde a luz sai.`,
        },
        {
          type: "intuition",
          title: "Por que a espessura some da conta?",
          text: r`A luz refrata na primeira face e formaria uma imagem a uma distância $s_1'$. Como a lente é delgada (espessura $d \approx 0$), essa primeira imagem funciona imediatamente como objeto da segunda face na posição $s_2 = -s_1'$. Quando você escreve a equação da superfície refratora para cada face e **soma as duas**, os termos $\frac{n_{\text{lente}}}{s_1'}$ e $-\frac{n_{\text{lente}}}{s_1'}$ se cancelam exatamente — e sobra a equação famosa abaixo!`,
        },
        {
          type: "formula",
          title: "Equação dos fabricantes de lentes",
          text: r`$$\frac{1}{f}=\left(\frac{n_{\text{lente}}}{n_{\text{meio}}}-1\right)\left(\frac{1}{R_1}-\frac{1}{R_2}\right)$$
- $n_{\text{lente}}$: índice de refração do material da lente.
- $n_{\text{meio}}$: índice de refração do meio ao redor (no ar, $n_{\text{meio}} \approx 1$).
- $R_1$: raio da **primeira** face (por onde a luz entra).
- $R_2$: raio da **segunda** face (por onde a luz sai).`,
        },
        {
          type: "recipe",
          title: "Como acertar os sinais de R₁ e R₂ toda vez",
          steps: [
            r`**Trace o sentido da luz** (pense sempre na luz indo da esquerda para a direita).`,
            r`**Olhe para a face 1 ($R_1$):** se o centro de curvatura dela fica à **direita** (lado para onde a luz vai), $R_1 > 0$; se fica à **esquerda**, $R_1 < 0$.`,
            r`**Olhe para a face 2 ($R_2$):** mesma regra! Centro à **direita** dá $R_2 > 0$; centro à **esquerda** (caso típico da segunda face de uma lente biconvexa) dá $R_2 < 0$.`,
            r`**Face plana:** tem raio infinito ($R \to \infty$), então o termo $\frac{1}{R}$ simplesmente vale $0$.`,
          ],
        },
        {
          type: "warning",
          text: r`Duas armadilhas clássicas de prova:
1. **Sinal de $R_2$ numa lente biconvexa:** a face 1 é convexa para quem entra ($R_1 > 0$), mas a face 2 tem seu centro do lado de onde a luz veio ($R_2 < 0$). Por causa do sinal **menos** da fórmula, $\frac{1}{R_1} - \frac{1}{R_2}$ **soma** os dois inversos em módulo!
2. **O formato não garante convergência:** uma lente biconvexa só converge se $n_{\text{lente}} > n_{\text{meio}}$. Se ela for feita de ar dentro da água (uma bolha em forma de lente, $n_{\text{lente}} = 1 < n_{\text{meio}} = 1{,}33$), o fator $\left(\frac{n_{\text{lente}}}{n_{\text{meio}}} - 1\right)$ fica **negativo** e a lente **diverge**!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — O foco de uma lente no ar e dentro da água",
          open: true,
          statement: r`Uma lente biconvexa simétrica de vidro ($n = 1{,}5$) tem raios de curvatura de módulo $20\text{ cm}$. Calcule sua distância focal (a) no ar ($n_{\text{ar}} = 1$) e (b) mergulhada na água ($n_{\text{água}} = 1{,}33$).`,
          understand: r`Em uma lente biconvexa, a primeira face tem centro do lado por onde a luz sai ($R_1 = +20\text{ cm}$) e a segunda face tem centro do lado de onde a luz vem ($R_2 = -20\text{ cm}$). O fator geométrico $\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ é o mesmo nos dois casos; só muda o índice do meio!`,
          steps: [
            r`**Calcule o fator geométrico da lente:**
$$\frac{1}{R_1} - \frac{1}{R_2} = \frac{1}{20} - \frac{1}{-20} = \frac{1}{20} + \frac{1}{20} = \frac{2}{20} = 0{,}1\text{ cm}^{-1}.$$`,
            r`**Item (a) — No ar ($n_{\text{meio}} = 1$):**
$$\frac{1}{f_{\text{ar}}} = \left(\frac{1{,}5}{1} - 1\right)\cdot 0{,}1 = 0{,}5 \cdot 0{,}1 = 0{,}05\text{ cm}^{-1} \implies f_{\text{ar}} = \frac{1}{0{,}05} = +20\text{ cm}.$$`,
            r`**Item (b) — Na água ($n_{\text{meio}} = 1{,}33$):**
$$\frac{n_{\text{lente}}}{n_{\text{meio}}} - 1 = \frac{1{,}5}{1{,}33} - 1 \approx 1{,}128 - 1 = 0{,}128.$$
Multiplicando pelo mesmo fator geométrico $0{,}1\text{ cm}^{-1}$:
$$\frac{1}{f_{\text{água}}} \approx 0{,}128 \cdot 0{,}1 = 0{,}0128\text{ cm}^{-1} \implies f_{\text{água}} \approx \frac{1}{0{,}0128} \approx +78\text{ cm}.$$`,
          ],
          answer: r`(a) $f_{\text{ar}} = 20\text{ cm}$; (b) $f_{\text{água}} \approx 78\text{ cm}$ (a lente fica quase $4$ vezes mais fraca dentro da água)`,
          takeaway: r`Quanto menor a diferença entre $n_{\text{lente}}$ e $n_{\text{meio}}$, menos a luz se desvia na interface e maior fica a distância focal — por isso enxergamos tudo embaçado debaixo d'água sem óculos de natação!`,
        },
        {
          type: "checkpoint",
          question: r`Uma lente biconvexa feita de plástico ($n = 1{,}4$) é mergulhada em um óleo transparente de índice $n_{\text{óleo}} = 1{,}6$. Como ela se comporta nesse óleo?`,
          options: [
            {
              label: r`Continua convergente, só que com foco menor.`,
              feedback: r`Verifique o sinal de $\frac{n_{\text{lente}}}{n_{\text{meio}}} - 1$: como $1{,}4 < 1{,}6$, essa razão é menor que $1$, então o fator fica negativo.`,
            },
            {
              label: r`Passa a se comportar como lente divergente ($f < 0$).`,
              correct: true,
              feedback: r`Correto! Na biconvexa, $\left(\frac{1}{R_1} - \frac{1}{R_2}\right) > 0$, mas como $n_{\text{lente}} < n_{\text{meio}}$, temos $\left(\frac{1{,}4}{1{,}6} - 1\right) < 0$. O produto dá $\frac{1}{f} < 0$, ou seja, ela diverge a luz!`,
            },
            {
              label: r`Deixa de desviar a luz ($f \to \infty$).`,
              feedback: r`Ela só deixaria de desviar a luz se os dois índices fossem exatamente iguais ($n_{\text{lente}} = n_{\text{meio}}$), zerando $\frac{1}{f}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Um peixe está a $1{,}33$ m de profundidade. Visto de cima, a que profundidade ele parece estar? ($n_{água}=1{,}33$)`,
        hint: r`Superfície plana: $s'=-\frac{n_2}{n_1}s$.`,
        steps: [r`$s'=-\frac1{1{,}33}\cdot1{,}33=-1$ m.`],
        answer: r`A $1$ m de profundidade`,
      },
      {
        statement: r`Uma lente biconvexa de vidro ($n=1{,}5$), com $R_1=10$ cm e $R_2=-10$ cm, está no ar. Qual o foco?`,
        hint: r`Equação dos fabricantes.`,
        steps: [r`$\frac1f=0{,}5\left(\frac1{10}+\frac1{10}\right)=0{,}1$.`],
        answer: r`$f=10$ cm`,
      },
      {
        statement: r`Uma superfície côncava, vista pelo lado de onde vem a luz, tem $R$ positivo ou negativo?`,
        hint: r`Onde fica o centro de curvatura?`,
        steps: [r`O centro fica do lado de onde a luz vem, não do lado por onde sai.`],
        answer: r`Negativo`,
      },
    ],
    [
      {
        statement: r`No bastão de vidro do exemplo ($n=1{,}5$, $R=5$ cm), o objeto está agora a $5$ cm da ponta. Caracterize a imagem.`,
        hint: r`Mesma equação, outro $s$.`,
        steps: [r`$\frac15+\frac{1{,}5}{s'}=0{,}1$, então $\frac{1{,}5}{s'}=-0{,}1$ e $s'=-15$ cm.`, r`$m=-\frac{1\cdot(-15)}{1{,}5\cdot5}=2$.`],
        answer: r`Virtual, $15$ cm antes da ponta (no ar), direita e com o dobro do tamanho`,
      },
      {
        statement: r`Uma lente plano-convexa ($n=1{,}5$) tem a face plana voltada para o objeto e a curva com $R_2=-15$ cm. Qual o foco no ar?`,
        hint: r`Face plana: $\frac1{R_1}=0$.`,
        steps: [r`$\frac1f=0{,}5\left(0+\frac1{15}\right)=\frac1{30}$.`],
        answer: r`$f=30$ cm`,
      },
      {
        statement: r`No bastão do exemplo ($n=1{,}5$, $R=5$ cm), a que distância deve estar o objeto para a imagem ir ao infinito?`,
        hint: r`$s'\to\infty$ zera o termo $\frac{n_2}{s'}$.`,
        steps: [r`$\frac1s=\frac{0{,}5}5$, então $s=10$ cm.`],
        answer: r`$10$ cm (o foco do lado do ar)`,
      },
    ],
    [
      {
        statement: r`Uma lente biconvexa de vidro ($n=1{,}5$, $R_1=20$ cm, $R_2=-20$ cm) tem foco de $20$ cm no ar. Qual o foco dentro d'água ($n=1{,}33$)?`,
        hint: r`Troque $n_{meio}$.`,
        steps: [r`$\frac{1{,}5}{1{,}33}-1\approx0{,}128$.`, r`$\frac1f=0{,}128\cdot\frac2{20}\approx0{,}0128$.`],
        answer: r`$f\approx78$ cm: a lente fica bem mais fraca`,
      },
      {
        statement: r`Um peixe está no centro de um aquário esférico de raio $15$ cm ($n=1{,}33$, despreze o vidro). Onde ele parece estar, visto de fora?`,
        hint: r`A luz vai da água ($n_1=1{,}33$) para o ar; o centro de curvatura fica do lado da água, então $R=-15$ cm.`,
        steps: [
          r`$\frac{1{,}33}{15}+\frac1{s'}=\frac{1-1{,}33}{-15}$, então $\frac1{s'}=\frac{0{,}33-1{,}33}{15}=-\frac1{15}$ e $s'=-15$ cm.`,
          r`$m=-\frac{1{,}33\cdot(-15)}{1\cdot15}=1{,}33$.`,
        ],
        answer: r`No próprio centro, mas $1{,}33$ vez maior`,
      },
      {
        statement: r`Uma lente bicôncava de vidro ($n=1{,}5$) tem $R_1=-12$ cm e $R_2=12$ cm. Qual o foco no ar?`,
        hint: r`Equação dos fabricantes; preste atenção nos sinais.`,
        steps: [r`$\frac1f=0{,}5\left(-\frac1{12}-\frac1{12}\right)=-\frac1{12}$.`],
        answer: r`$f=-12$ cm (divergente)`,
      },
    ],
    [
      {
        statement: r`Deduza a equação dos fabricantes a partir de duas superfícies esféricas, para uma lente delgada de índice $n$ no ar.`,
        hint: r`A imagem $s_1'$ da primeira face é objeto virtual da segunda: $s_2=-s_1'$.`,
        steps: [
          r`Primeira face: $\frac1{s}+\frac{n}{s_1'}=\frac{n-1}{R_1}$.`,
          r`Segunda face: $\frac{n}{-s_1'}+\frac1{s'}=\frac{1-n}{R_2}$.`,
          r`Somando, os termos em $s_1'$ se cancelam: $\frac1s+\frac1{s'}=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right)$.`,
        ],
        answer: r`$\dfrac1f=(n-1)\left(\dfrac1{R_1}-\dfrac1{R_2}\right)$`,
      },
      {
        statement: r`Uma bola de vidro maciça ($n=1{,}5$) de raio $2$ cm recebe raios paralelos. Onde eles se concentram?`,
        hint: r`Duas superfícies. Na primeira, $s=\infty$.`,
        steps: [
          r`Primeira face ($R=2$): $\frac{1{,}5}{s_1'}=\frac{0{,}5}2$, $s_1'=6$ cm, ou seja, $2$ cm além da face de trás.`,
          r`Segunda face: objeto virtual, $s_2=-2$ cm; $R=-2$ cm; $\frac{1{,}5}{-2}+\frac1{s'}=\frac{-0{,}5}{-2}$.`,
          r`$\frac1{s'}=0{,}25+0{,}75=1$, então $s'=1$ cm.`,
        ],
        answer: r`$1$ cm depois da face de trás ($3$ cm do centro)`,
      },
      {
        statement: r`Uma bolha de ar com forma de lente biconvexa ($R_1=10$ cm, $R_2=-10$ cm) está dentro d'água ($n=1{,}33$). Ela converge ou diverge a luz? Qual o foco?`,
        hint: r`Aqui $n_{lente}=1$ e $n_{meio}=1{,}33$.`,
        steps: [r`$\frac1{1{,}33}-1\approx-0{,}248$.`, r`$\frac1f=-0{,}248\cdot0{,}2\approx-0{,}0496$.`],
        answer: r`Diverge, com $f\approx-20$ cm`,
      },
    ],
  ],
  moreTopics: ["Óptica geométrica", "Índice de refração", "Lentes"],
};
