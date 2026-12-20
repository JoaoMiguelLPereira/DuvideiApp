import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f1LeisNewton: Lesson = {
  slug: "leis-de-newton",
  title: "Leis de Newton",
  summary: "Inércia, segunda lei, ação e reação, diagramas de corpo livre e referenciais inerciais.",
  goals: [
    "Entender o que cada lei diz (e o que ela não diz)",
    "Desenhar diagramas de corpo livre sem esquecer nem inventar forças",
    "Resolver sistemas de blocos ligados por fios e em contato",
  ],
  sections: [
    {
      id: "ideia",
      title: "A ideia central: força muda o movimento",
      blocks: [
        {
          type: "text",
          text: r`A intuição do dia a dia costuma enganar: parece que, *"para um objeto continuar se mexendo, alguém tem que ficar empurrando"*. Isaac Newton mostrou que a natureza funciona ao contrário: **força não serve para manter o movimento, e sim para mudar o movimento**.`,
        },
        {
          type: "intuition",
          title: "Por que as coisas param no chão comum?",
          text: r`Um disco de hóquei no gelo desliza quase sem parar depois da tacada porque quase nenhuma força horizontal age nele. No asfalto ou no carpete, uma caixa para logo depois que você solta porque o **atrito** é uma força que freia — não porque a "força do empurrão acabou".`,
        },
        {
          type: "text",
          text: r`Por isso, a pergunta certa em dinâmica nunca é *"qual força faz ele andar?"*, e sim ***"a velocidade está mudando?"***. Se a velocidade muda (em tamanho **ou em direção**, como numa curva), existe uma força resultante. Se a velocidade é constante em linha reta, a resultante é zero — mesmo que o corpo esteja a $100\text{ km/h}$.`,
        },
        {
          type: "compare",
          title: "Intuição comum vs. Física de Newton",
          left: {
            label: "Mito do dia a dia",
            tone: "bad",
            items: [
              r`"Se está se movendo, tem uma força resultante para frente."`,
              r`"Quando para, é porque a força que empurrou acabou."`,
              r`"Fazer curva com rapidez constante não exige força."`,
            ],
          },
          right: {
            label: "O que as Leis de Newton dizem",
            tone: "good",
            items: [
              r`Movimento retilíneo uniforme ($\vec v$ constante) tem $\vec F_{\text{res}}=\vec 0$.`,
              r`Um corpo só desacelera quando uma força age contra o movimento (como o atrito).`,
              r`Mudar a **direção** da velocidade também é acelerar, logo exige força resultante.`,
            ],
          },
        },
      ],
    },
    {
      id: "leis",
      title: "As três leis, uma por uma",
      blocks: [
        {
          type: "formula",
          title: "1ª Lei de Newton (Inércia)",
          text: r`$$\vec F_{\text{res}}=\vec 0 \iff \vec v=\text{constante}$$ Sem força resultante, um corpo em repouso continua em repouso, e um corpo em movimento segue em **linha reta com velocidade constante**.`,
        },
        {
          type: "text",
          text: r`**Massa** ($m$) é a medida da inércia — a "teimosia" de um corpo contra mudanças de velocidade: quanto maior a massa, mais difícil acelerar ou frear. Além disso, a 1ª lei só vale em **referenciais inerciais** (que não estão acelerando). Dentro de um ônibus freando, você sente que é "jogado para frente" sem que ninguém te empurre; isso acontece porque o ônibus está desacelerando (referencial não inercial), enquanto seu corpo apenas tenta manter a velocidade que já tinha.`,
        },
        {
          type: "formula",
          title: "2ª Lei de Newton (Princípio Fundamental da Dinâmica)",
          text: r`$$\vec F_{\text{res}}=\sum \vec F = m\vec a$$ onde $\vec F_{\text{res}}$ é a **soma vetorial** de todas as forças que agem no corpo, $m$ é a massa (em $\text{kg}$) e $\vec a$ é a aceleração (em $\text{m/s}^2$). Unidade de força: $1\text{ N}=1\text{ kg}\cdot\text{m/s}^2$.`,
        },
        {
          type: "text",
          text: r`Leia a 2ª lei como um procedimento: **some todas as forças aplicadas no corpo** (como vetores!) para achar $\vec F_{\text{res}}$. A aceleração $\vec a$ sempre aponta na **mesma direção e sentido de $\vec F_{\text{res}}$** — não necessariamente no sentido da velocidade (quando você freia, $\vec v$ vai para frente e $\vec a$ aponta para trás). Na prática, quebramos a equação vetorial em eixos perpendiculares independentes: $\sum F_x=ma_x$ e $\sum F_y=ma_y$.`,
        },
        {
          type: "formula",
          title: "3ª Lei de Newton (Ação e Reação)",
          text: r`$$\vec F_{A\to B}=-\vec F_{B\to A}$$ Toda força nasce em par: se o corpo $A$ exerce uma força em $B$, o corpo $B$ devolve em $A$ uma força de **mesmo módulo**, **mesma direção**, **mesma natureza** (gravitacional com gravitacional, contato com contato) e **sentido oposto**.`,
        },
        {
          type: "compare",
          title: "Não confunda equilíbrio (2ª lei) com ação e reação (3ª lei)",
          left: {
            label: "Par de ação e reação (3ª lei)",
            tone: "good",
            items: [
              r`Age em **corpos diferentes** ($A$ em $B$ e $B$ em $A$).`,
              r`**Nunca** se cancelam na conta de um único corpo.`,
              r`Ex.: a Terra puxa o livro (peso) e o livro puxa a Terra para cima.`,
            ],
          },
          right: {
            label: "Forças em equilíbrio no mesmo corpo (2ª lei)",
            tone: "neutral",
            items: [
              r`Agem no **mesmo corpo** (por isso podem se cancelar).`,
              r`Podem ter naturezas diferentes (ex.: peso é campo; normal é contato).`,
              r`Ex.: peso e normal no livro em cima da mesa — se o elevador acelerar, deixam de ser iguais!`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Armadilha clássica:** *"Se o cavalo puxa a carroça e a carroça puxa o cavalo com a mesma força, por que eles saem do lugar?"* Porque, para saber se a carroça anda, você soma **só as forças aplicadas na carroça** (puxão do cavalo para frente vs. atrito nas rodas para trás). A reação que a carroça faz no cavalo age *no cavalo*, não na carroça.`,
        },
        {
          type: "checkpoint",
          question: r`Um mosquito bate no para-brisa de um caminhão em alta velocidade. Como se comparam as intensidades da força do caminhão no mosquito e do mosquito no caminhão durante a colisão?`,
          options: [
            {
              label: r`A força do caminhão no mosquito é muito maior`,
              feedback: r`Cuidado: o que é muito maior no mosquito é a **aceleração** ($a=F/m$), porque a massa dele é minúscula. Pela 3ª lei, as forças do par têm sempre o mesmo módulo.`,
            },
            {
              label: r`As duas forças têm exatamente a mesma intensidade`,
              correct: true,
              feedback: r`Exato! Pela 3ª lei, $\vec F_{\text{caminhão}\to\text{mosquito}}=-\vec F_{\text{mosquito}\to\text{caminhão}}$. O efeito no mosquito é devastador apenas porque sua massa é minúscula.`,
            },
            {
              label: r`Depende da velocidade de cada um antes da batida`,
              feedback: r`A 3ª lei vale em qualquer instante e para quaisquer massas ou velocidades: o par ação e reação tem sempre módulos idênticos.`,
            },
          ],
        },
      ],
    },
    {
      id: "diagrama",
      title: "Diagrama de corpo livre: o passo que resolve metade da questão",
      blocks: [
        {
          type: "text",
          text: r`Quase todo erro em dinâmica acontece por dois motivos: **esquecer** uma força real ou **inventar** uma força que não existe. O **Diagrama de Corpo Livre (DCL)** elimina esse problema isolando o corpo e listando sistematicamente apenas as interações reais.`,
        },
        {
          type: "recipe",
          title: "Como montar um Diagrama de Corpo Livre sem erro",
          steps: [
            r`**Isole o corpo:** desenhe-o separado do resto (como uma caixa ou ponto). Se há dois blocos, faça um diagrama para cada um.`,
            r`**Forças de campo (à distância):** coloque o peso $\vec P=m\vec g$, sempre vertical para baixo.`,
            r`**Forças de contato:** olhe tudo o que **encosta** no corpo. Superfície gera normal $\vec N$ (perpendicular) e eventual atrito $\vec f$ (paralelo); fio gera tração $\vec T$ (sempre puxando ao longo do fio); outro bloco ou mão gera força de contato.`,
            r`**Proíba forças fantasmas:** não existe "força do movimento", "força da velocidade" nem "força aplicada que atravessa o ar". Se nada encosta e não é campo, não desenhe.`,
            r`**Escolha os eixos:** alinhe um eixo ($x$) com a direção da aceleração $\vec a$. Assim, no eixo perpendicular ($y$), a aceleração é zero e $\sum F_y=0$.`,
            r`**Monte e resolva:** escreva $\sum F_x=ma_x$ e $\sum F_y=ma_y$ para cada diagrama.`,
          ],
        },
        {
          type: "intuition",
          title: "Truque de prova: sistema inteiro vs. corpo isolado",
          text: r`Quando vários blocos andam juntos com a **mesma aceleração**, você pode enxergar o conjunto como um **bloco único** de massa $m_1+m_2$. Nesse sistema, forças internas (como tração de um fio ligando os blocos ou contato entre eles) aparecem em pares opostos e **se cancelam** pela 3ª lei. Isso dá a aceleração $a$ em uma linha! Depois, para achar a força interna, basta isolar o bloco que tem menos forças agindo nele.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Dois blocos em contato",
          open: true,
          statement: r`Dois blocos de massas $m_1=2\text{ kg}$ e $m_2=3\text{ kg}$ estão encostados sobre um piso horizontal sem atrito. Uma força horizontal $F=10\text{ N}$ empurra o bloco de $2\text{ kg}$. Determine a aceleração do conjunto e a força de contato entre os blocos.`,
          understand: r`Como os dois blocos permanecem encostados e avançam juntos, eles têm a mesma aceleração $a$. Usamos primeiro o **sistema completo** para achar $a$ sem nos preocupar com a força interna, e depois isolamos um único bloco para descobrir o contato $F_c$.`,
          steps: [
            r`**Ache a aceleração pelo sistema ($m_{\text{total}}=2+3=5\text{ kg}$):** na horizontal, a única força externa é $F=10\text{ N}$ (a força de contato entre os blocos é interna e se cancela). Pela 2ª lei: $$F=(m_1+m_2)a \implies 10=5a \implies a=2\text{ m/s}^2.$$`,
            r`**Isole o bloco de $3\text{ kg}$ (o mais simples):** na horizontal, nenhuma mão encosta nele; a única força horizontal agindo nele é o contato $F_c$ feito pelo bloco de $2\text{ kg}$, empurrando-o para frente: $$F_c=m_2 a = 3\cdot 2 = 6\text{ N}.$$`,
            r`**Confira no bloco de $2\text{ kg}$:** nele agem $10\text{ N}$ para frente (da mão) e $F_c=6\text{ N}$ para trás (reação do bloco de $3\text{ kg}$ pela 3ª lei): $$10 - 6 = 4\text{ N} = m_1 a = 2\cdot 2. \;\checkmark$$`,
          ],
          answer: r`$a=2\text{ m/s}^2$ e $F_c=6\text{ N}$`,
          pitfalls: [
            r`Achar que a mão "transmite" os $10\text{ N}$ inteiros para o segundo bloco. Parte dos $10\text{ N}$ ($4\text{ N}$) é usada para acelerar o bloco de $2\text{ kg}$; só os $6\text{ N}$ restantes empurram o bloco de $3\text{ kg}$.`,
          ],
          takeaway: r`Blocos acoplados: use o **sistema total** para achar $a$ e isole **um bloco** para achar a força interna.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Elevador acelerado e leitura da balança",
          open: true,
          statement: r`Uma pessoa de massa $m=60\text{ kg}$ está em pé sobre uma balança dentro de um elevador que sobe com aceleração $a=2\text{ m/s}^2$ (adote $g=10\text{ m/s}^2$). Qual força a balança indica?`,
          understand: r`A balança mede a força que ela própria faz para empurrar a pessoa para cima — ou seja, a **força normal $N$**, não o peso $mg$. Como a aceleração aponta para cima, tomamos o eixo vertical positivo para cima.`,
          steps: [
            r`**Monte o DCL da pessoa:** agem duas forças verticais — o peso $P=mg=60\cdot 10=600\text{ N}$ para baixo e a normal $N$ da balança para cima.`,
            r`**Aplique a 2ª lei no eixo vertical (positivo para cima, sentido de $\vec a$):** $$N - P = ma \implies N - 600 = 60\cdot 2.$$`,
            r`**Isole $N$:** $$N = 600 + 120 = 720\text{ N}.$$`,
          ],
          answer: r`$720\text{ N}$ (equivalente a uma leitura de $72\text{ kg}$ na balança)`,
          pitfalls: [
            r`Escrever $N=mg$ automaticamente. Quando há aceleração vertical, $N$ precisa superar o peso (se $\vec a$ é para cima) ou fica menor que o peso (se $\vec a$ é para baixo).`,
          ],
          takeaway: r`A balança marca a normal: $N=m(g+a)$ quando $\vec a$ aponta para cima, e $N=m(g-a)$ quando $\vec a$ aponta para baixo.`,
        },
        {
          type: "checkpoint",
          question: r`Um carro viaja em uma estrada perfeitamente reta a $90\text{ km/h}$ constantes. Qual é a força resultante sobre ele?`,
          options: [
            {
              label: r`Maior que zero, apontando para frente (força do motor)`,
              feedback: r`O motor empurra para frente, mas a resistência do ar e o atrito freiam na mesma medida. Se houvesse resultante para frente, a velocidade aumentaria.`,
            },
            {
              label: r`Zero, pois a velocidade é constante em módulo e direção`,
              correct: true,
              feedback: r`Perfeito! Velocidade constante em linha reta significa $\vec a=\vec 0$, logo $\vec F_{\text{res}}=m\vec a=\vec 0$ pela 1ª e 2ª leis.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Força de $20$ N num corpo de $4$ kg. Aceleração?`,
        hint: r`2ª lei: $a=F/m$.`,
        steps: [
          r`Só uma força age, então ela é a resultante: $F_{res}=20$ N.`,
          r`$F_{res}=ma\Rightarrow a=\frac{20}{4}=5$ m/s².`,
        ],
        answer: r`$5$ m/s²`,
        takeaway: r`Força resultante dividida pela massa dá a aceleração. Na mesma direção da força.`,
      },
      {
        statement: r`Que força acelera $1000$ kg a $2$ m/s²?`,
        hint: r`$F=ma$.`,
        steps: [r`$F_{res}=ma=1000\cdot2=2000$ N.`, r`Ou seja, $2$ kN de força **resultante** (se houver atrito, o motor precisa fazer mais que isso).`],
        answer: r`$2000$ N`,
        takeaway: r`$F=ma$ sempre fala da força **resultante**, não de uma força isolada.`,
      },
      {
        statement: r`Duas forças de $3$ N e $4$ N perpendiculares num corpo de $1$ kg. Aceleração?`,
        hint: r`Some como vetores: Pitágoras.`,
        steps: [
          r`Forças perpendiculares não se somam como números: $3+4=7$ está **errado**.`,
          r`Resultante: $\sqrt{3^2+4^2}=5$ N (a hipotenusa do triângulo das forças).`,
          r`$a=\frac{5}{1}=5$ m/s², na direção da resultante.`,
        ],
        answer: r`$5$ m/s²`,
        pitfalls: [r`Somar os módulos ($7$ N). Isso só vale para forças na mesma direção e sentido.`],
        takeaway: r`Forças são vetores: some por componentes ou, se perpendiculares, por Pitágoras.`,
      },
      {
        statement: r`Um livro em repouso numa mesa: qual a reação do peso dele?`,
        hint: r`Peso é a Terra puxando o livro. Inverta quem faz e quem recebe.`,
        steps: [
          r`Escreva a força com "quem faz → em quem": peso $=$ **Terra → livro**.`,
          r`A reação troca os papéis: **livro → Terra**, mesma intensidade, para cima. O livro puxa a Terra!`,
          r`A normal (mesa → livro) também age no livro, então **não** pode ser par de ação e reação com o peso.`,
        ],
        answer: r`A força do livro sobre a Terra`,
        pitfalls: [r`Responder "a normal". Normal e peso agem no mesmo corpo; par de ação e reação age em corpos diferentes e é do mesmo tipo de força.`],
        takeaway: r`Para achar a reação, escreva "A em B" e troque para "B em A".`,
      },
      {
        statement: r`Carro a $80$ km/h constantes numa reta. Força resultante?`,
        hint: r`1ª lei: velocidade constante em reta significa $a=0$.`,
        steps: [
          r`Velocidade constante em módulo **e** direção (reta): $\vec a=\vec 0$.`,
          r`$\vec F_{res}=m\vec a=\vec 0$. O motor empurra, mas o atrito e o ar freiam na mesma medida.`,
        ],
        answer: r`Zero`,
        pitfalls: [r`Achar que "se está andando, tem força para frente". Força resultante muda a velocidade, não a mantém.`],
        takeaway: r`Velocidade constante (em linha reta) $\Rightarrow$ resultante nula, não importa quão rápido.`,
      },
    ],
    [
      {
        statement: r`Blocos de $3$ e $2$ kg ligados por fio, puxados por $15$ N no de $3$ kg (sem atrito). Tração no fio?`,
        hint: r`Primeiro $a$ pelo sistema; depois isole o bloco de $2$ kg.`,
        understand: r`O fio está **entre** os blocos: a tração é força interna. Ache a aceleração com o sistema todo e depois olhe o bloco que só é puxado pelo fio.`,
        steps: [
          r`**Sistema (5 kg):** força externa horizontal só os $15$ N. $a=\frac{15}{5}=3$ m/s².`,
          r`**Bloco de 2 kg:** a única força horizontal nele é a tração $T$. $T=2\cdot3=6$ N.`,
          r`**Confira no de 3 kg:** $15-T=3\cdot3\Rightarrow T=6$ N. ✓`,
        ],
        answer: r`$6$ N`,
        pitfalls: [r`Achar que a tração é $15$ N. A força aplicada também acelera o bloco de $3$ kg; o fio só precisa acelerar o de $2$ kg.`],
        takeaway: r`Sistema para $a$, um bloco isolado para a força interna (escolha o bloco com menos forças).`,
      },
      {
        statement: r`Corpo de $2$ kg com $\vec F_1=4\hat i$ N e $\vec F_2=-2\hat i+6\hat j$ N. Aceleração?`,
        hint: r`Some componente a componente e divida por $m$.`,
        steps: [
          r`$x$: $4+(-2)=2$ N. $y$: $0+6=6$ N. Então $\vec F_{res}=2\hat i+6\hat j$ N.`,
          r`$\vec a=\frac{\vec F_{res}}{m}=\frac{2\hat i+6\hat j}{2}=\hat i+3\hat j$ m/s².`,
        ],
        answer: r`$\hat i+3\hat j$ m/s²`,
        takeaway: r`Em vetores: soma por componentes, e a 2ª lei vale em cada eixo separadamente.`,
      },
      {
        statement: r`Carro de $1200$ kg freia de $20$ m/s a $0$ em $40$ m. Força média de frenagem?`,
        hint: r`Cinemática para achar $a$ (Torricelli), depois $F=ma$.`,
        understand: r`Não há tempo no enunciado, só distância: é caso de **Torricelli**, $v^2=v_0^2+2a\Delta x$.`,
        steps: [
          r`$0=20^2+2a\cdot40\Rightarrow a=-\frac{400}{80}=-5$ m/s² (o sinal só diz que freia).`,
          r`$F=m|a|=1200\cdot5=6000$ N, no sentido contrário ao movimento.`,
        ],
        answer: r`$6000$ N`,
        takeaway: r`Dinâmica + cinemática: a aceleração é a ponte entre as duas.`,
      },
      {
        statement: r`Elevador de $500$ kg sobe acelerando a $2$ m/s² ($g=10$). Tração no cabo?`,
        hint: r`Forças: $T$ para cima, $mg$ para baixo; $a$ para cima.`,
        steps: [
          r`Diagrama: tração $T$ para cima, peso $mg=5000$ N para baixo.`,
          r`Eixo para cima (sentido de $a$): $T-mg=ma$.`,
          r`$T=m(g+a)=500\cdot12=6000$ N.`,
        ],
        answer: r`$6000$ N`,
        pitfalls: [r`Fazer $T=mg$. Isso só vale se o elevador estiver parado ou com velocidade constante.`],
        takeaway: r`Aceleração para cima: $T=m(g+a)$. Para baixo: $T=m(g-a)$.`,
      },
      {
        statement: r`Por que, ao empurrar uma parede, você não é empurrado para trás com força maior que a sua?`,
        hint: r`3ª lei: o par tem sempre o mesmo módulo.`,
        steps: [
          r`Você na parede e a parede em você formam um par de ação e reação.`,
          r`Pela 3ª lei, os módulos são **sempre** iguais, não importa quem "começou" nem quem é maior.`,
        ],
        answer: r`As forças de ação e reação têm o mesmo módulo`,
        takeaway: r`Ação e reação: mesmo módulo, mesma direção, sentidos opostos, corpos diferentes.`,
      },
    ],
    [
      {
        statement: r`Máquina de Atwood: $3$ kg e $5$ kg ($g=10$). Aceleração e tração?`,
        hint: r`O mais pesado desce. Uma equação por bloco, e some as duas.`,
        understand: r`Atwood é um fio numa polia com um bloco de cada lado. Os dois têm a mesma aceleração em módulo (o fio não estica): um sobe, o outro desce.`,
        steps: [
          r`Bloco de 5 kg (desce): $50-T=5a$. Bloco de 3 kg (sobe): $T-30=3a$.`,
          r`Somando, a tração some: $20=8a\Rightarrow a=2{,}5$ m/s².`,
          r`Volte em uma delas: $T=30+3\cdot2{,}5=37{,}5$ N.`,
        ],
        answer: r`$a=2{,}5$ m/s² e $T=37{,}5$ N`,
        pitfalls: [r`Achar que $T$ é o peso de um dos blocos ($30$ ou $50$ N). A tração fica **entre** os dois pesos.`],
        takeaway: r`Atwood: $a=\frac{(m_2-m_1)g}{m_1+m_2}$. Escreva cada equação no sentido do movimento daquele bloco.`,
      },
      {
        statement: r`Bloco de $4$ kg numa mesa sem atrito ligado por fio (polia) a um bloco de $1$ kg pendurado ($g=10$). Aceleração?`,
        hint: r`Só o peso do bloco pendurado puxa o sistema.`,
        steps: [
          r`No bloco da mesa, peso e normal se cancelam; na horizontal só há $T$: $T=4a$.`,
          r`No pendurado: $10-T=1\cdot a$.`,
          r`Somando: $10=5a\Rightarrow a=2$ m/s² (e $T=8$ N).`,
        ],
        answer: r`$2$ m/s²`,
        pitfalls: [r`Dividir $10$ N só por $1$ kg. O peso precisa acelerar **os dois** blocos.`],
        takeaway: r`Fio ideal com polia: a força que move entra uma vez, a massa total entra no denominador.`,
      },
      {
        statement: r`Três blocos de $1$, $2$ e $3$ kg em fila, puxados por $12$ N no de $3$ kg. Tração entre $1$ e $2$ kg?`,
        hint: r`$a=2$ m/s²; isole o bloco de $1$ kg, o último da fila.`,
        steps: [
          r`Sistema ($6$ kg): $a=\frac{12}{6}=2$ m/s².`,
          r`O fio entre $1$ e $2$ kg só tem que puxar o bloco de $1$ kg: $T=1\cdot2=2$ N.`,
          r`(O fio entre $2$ e $3$ kg puxa $1+2=3$ kg: $T'=6$ N.)`,
        ],
        answer: r`$2$ N`,
        takeaway: r`A tração num fio é a força que acelera **tudo o que vem atrás dele**.`,
      },
      {
        statement: r`Pessoa de $70$ kg numa balança dentro de elevador descendo e freando a $2$ m/s² ($g=10$). Leitura?`,
        hint: r`Descer freando significa aceleração para cima.`,
        understand: r`A balança marca a **normal**, não o peso. E o sentido da aceleração não é o do movimento: quem desce freando está acelerando para cima.`,
        steps: [
          r`Velocidade para baixo diminuindo $\Rightarrow\vec a$ para cima, $a=2$ m/s².`,
          r`Eixo para cima: $N-mg=ma\Rightarrow N=m(g+a)=70\cdot12=840$ N.`,
          r`Leitura maior que o peso ($700$ N): você se sente "mais pesado".`,
        ],
        answer: r`$840$ N`,
        pitfalls: [r`Usar $g-a$ porque "está descendo". O que importa é o sentido da aceleração, não o da velocidade.`],
        takeaway: r`Balança $=N=m(g+a_{\uparrow})$. Subindo acelerando ou descendo freando: pesa mais.`,
      },
      {
        statement: r`Corpo de $5$ kg com $\vec v(t)=(2t)\hat i+(3t^2)\hat j$. Força em $t=1$ s?`,
        hint: r`$\vec F=m\,d\vec v/dt$.`,
        steps: [
          r`Derive a velocidade: $\vec a(t)=2\hat i+6t\,\hat j$.`,
          r`Em $t=1$: $\vec a=2\hat i+6\hat j$ m/s².`,
          r`$\vec F=m\vec a=10\hat i+30\hat j$ N.`,
        ],
        answer: r`$10\hat i+30\hat j$ N`,
        takeaway: r`Com $\vec v(t)$ dada, derive para achar $\vec a$; com $\vec x(t)$, derive duas vezes.`,
      },
    ],
    [
      {
        statement: r`Corda de massa $m$ e comprimento $L$ puxada por $F$ numa ponta, sem atrito. Tração a uma distância $x$ da ponta puxada?`,
        hint: r`O pedaço de comprimento $L-x$ depois do ponto acelera com $a=F/m$.`,
        understand: r`Corda com massa: a tração **não** é igual em todos os pontos. Em cada ponto, ela tem que acelerar só o pedaço que vem depois.`,
        steps: [
          r`A corda inteira acelera com $a=\frac Fm$.`,
          r`O pedaço depois do ponto tem massa $\frac{m}{L}(L-x)$, e a única força horizontal nele é a tração $T$ no ponto.`,
          r`$T=\frac{m(L-x)}{L}\cdot\frac Fm=F\left(1-\frac xL\right)$. Confira: em $x=0$ dá $F$; na ponta solta, $0$.`,
        ],
        answer: r`$T=F(1-x/L)$`,
        takeaway: r`Mesma ideia dos blocos em fila: tração $=$ (massa que vem atrás) $\times\,a$.`,
      },
      {
        statement: r`Corpo cai num fluido com $F=-bv$. Velocidade terminal?`,
        hint: r`Na velocidade terminal, a aceleração é zero: $mg=bv_t$.`,
        steps: [
          r`Forças: peso $mg$ para baixo, arrasto $bv$ para cima. Conforme $v$ cresce, o arrasto cresce.`,
          r`Quando o arrasto alcança o peso, a resultante zera e a velocidade para de mudar: $mg=bv_t$.`,
          r`$v_t=\frac{mg}{b}$.`,
        ],
        answer: r`$v_t=mg/b$`,
        takeaway: r`Velocidade terminal = condição de equilíbrio: resultante zero.`,
      },
      {
        statement: r`Por que é mais fácil parar um carrinho de supermercado vazio do que cheio, na mesma velocidade?`,
        hint: r`Inércia: massa maior resiste mais à mudança de velocidade.`,
        steps: [
          r`Parar no mesmo tempo exige a mesma desaceleração $a$.`,
          r`$F=ma$: com mais massa, a mesma $a$ pede mais força.`,
        ],
        answer: r`A massa (inércia) maior exige mais força`,
        takeaway: r`Massa é a medida da inércia: a resistência a mudar a velocidade.`,
      },
      {
        statement: r`Atwood com polia móvel: massa $m_1$ pendurada no eixo da polia móvel e $m_2$ na ponta do fio. Relação entre as acelerações?`,
        hint: r`Vínculo do fio: o comprimento total não muda.`,
        understand: r`A polia móvel fica pendurada por **dois** trechos do fio. Se ela sobe $y$, cada trecho encurta $y$, então o fio "gasta" $2y$.`,
        steps: [
          r`Se $m_2$ desce $x$, sobra $x$ de fio para os dois trechos que seguram a polia.`,
          r`Cada trecho encurta $x/2$: a polia (e $m_1$) sobe $x/2$.`,
          r`Derivando duas vezes no tempo: $a_1=\frac{a_2}{2}$.`,
        ],
        answer: r`$a_1=a_2/2$`,
        pitfalls: [r`Supor acelerações iguais, como na Atwood simples.`],
        takeaway: r`Em polias móveis, escreva o vínculo do comprimento do fio antes de usar $F=ma$.`,
      },
      {
        statement: r`Um ímã e um prego se atraem. O prego é mais leve. Quem acelera mais, se estiverem livres?`,
        hint: r`Forças iguais e opostas (3ª lei); massas diferentes.`,
        steps: [
          r`3ª lei: o ímã puxa o prego com a mesma força que o prego puxa o ímã.`,
          r`$a=\frac Fm$: mesma $F$, massa menor $\Rightarrow$ aceleração maior.`,
        ],
        answer: r`O prego`,
        pitfalls: [r`Achar que o ímã "puxa mais forte" por ser o ímã. As forças são iguais; as acelerações é que diferem.`],
        takeaway: r`Ação e reação têm o mesmo módulo, mas os efeitos (acelerações) dependem das massas.`,
      },
    ],
  ],
  moreTopics: [],
};

export const f1PesoNormalTracao: Lesson = {
  slug: "forcas-peso-normal-e-tracao",
  title: "Forças Peso, Normal e Tração",
  summary: "Peso, força normal em planos e elevadores, tração em fios e polias, plano inclinado.",
  goals: [
    "Calcular peso e força normal em situações variadas",
    "Resolver o plano inclinado sem atrito",
    "Usar tração em fios ideais e polias",
  ],
  sections: [
    {
      id: "peso",
      title: "Peso: a única força que não precisa de contato",
      blocks: [
        {
          type: "text",
          text: r`Nos problemas de mecânica, quase todas as forças exigem contato físico (piso, fio, mola, parede). A única exceção habitual é o **peso**, que age à distância graças ao campo gravitacional da Terra.`,
        },
        {
          type: "formula",
          title: "Força Peso",
          text: r`$$\vec P=m\vec g,\qquad P=mg$$ onde $m$ é a massa (em $\text{kg}$) e $\vec g$ é o campo gravitacional local (perto da superfície da Terra, $g\approx 9{,}8\text{ m/s}^2$ ou $10\text{ m/s}^2$). A força peso aponta sempre na **vertical, para baixo** (para o centro do planeta).`,
        },
        {
          type: "compare",
          title: "Não confunda Massa com Peso",
          left: {
            label: "Massa (m)",
            tone: "neutral",
            items: [
              r`Mede a **inércia** (resistência a acelerar) e a quantidade de matéria.`,
              r`Unidade no SI: **quilograma ($\text{kg}$)**.`,
              r`É uma propriedade do corpo: **não muda** na Terra, na Lua ou no espaço.`,
            ],
          },
          right: {
            label: "Peso (P)",
            tone: "neutral",
            items: [
              r`É a **força** com que o planeta atrai o corpo.`,
              r`Unidade no SI: **newton ($\text{N}$)**.`,
              r`Depende de $g$: na Lua ($g\approx 1{,}6\text{ m/s}^2$), seu peso cai cerca de $6$ vezes.`,
            ],
          },
        },
      ],
    },
    {
      id: "normal",
      title: "Normal: a superfície que não deixa você atravessar",
      blocks: [
        {
          type: "text",
          text: r`Quando você coloca um livro sobre uma mesa, o peso puxa o livro para baixo, mas ele não afunda porque a mesa reage empurrando-o de volta. Essa força de reação do apoio chama-se **força normal** ($\vec N$), porque em geometria *"normal"* significa **perpendicular** à superfície.`,
        },
        {
          type: "intuition",
          title: "A normal não tem fórmula pronta — ela se ajusta",
          text: r`Pense na normal como o "esforço que a superfície precisa fazer" para impedir o corpo de atravessá-la. Se você apoia um dedo leve na mesa, a normal é pequena; se aperta com força para baixo, a mesa empurra mais forte de volta. Se o corpo descola da superfície, a normal zera ($N=0$). Você **sempre** descobre $N$ aplicando a 2ª lei ($\sum F_\perp = ma_\perp$) na direção perpendicular ao apoio.`,
        },
        {
          type: "warning",
          text: r`**O erro número 1 de dinâmica:** escrever $N=mg$ no automático. Isso só funciona quando a superfície é horizontal, não há aceleração vertical e nenhuma outra força vertical empurra ou puxa o corpo.`,
        },
        {
          type: "list",
          items: [
            r`**Empurrão vertical para baixo** de força $F$: o chão sustenta o peso e o empurrão, logo $N=mg+F$.`,
            r`**Puxão inclinado para cima** com ângulo $\theta$: a componente vertical $F\sin\theta$ ajuda a segurar o bloco, aliviando o chão: $N=mg-F\sin\theta$.`,
            r`**Plano inclinado** de ângulo $\theta$ (sem aceleração perpendicular ao plano): $N=mg\cos\theta$.`,
            r`**Elevador** acelerando a $a$: para cima, $N=m(g+a)$; para baixo, $N=m(g-a)$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Você arrasta uma mala pesada puxando a alça para frente e **para cima** (em ângulo $\theta$ acima da horizontal). Comparada ao peso $mg$ da mala, a força normal do chão sobre ela é:`,
          options: [
            {
              label: r`Igual a $mg$, porque a mala está num piso horizontal`,
              feedback: r`Mesmo num piso horizontal, a componente vertical da sua mão ($F\sin\theta$) puxa a mala para cima, reduzindo a força que o chão precisa fazer.`,
            },
            {
              label: r`Menor que $mg$, porque parte do peso é aliviada pelo puxão para cima`,
              correct: true,
              feedback: r`Exato! Pelo equilíbrio vertical, $N + F\sin\theta = mg \implies N = mg - F\sin\theta < mg$. (É por isso que puxar inclinado para cima também diminui o atrito!)`,
            },
            {
              label: r`Maior que $mg$, porque você está aplicando uma força extra`,
              feedback: r`A força só aumentaria a normal se você estivesse empurrando para baixo. Puxando para cima, você alivia o apoio do chão.`,
            },
          ],
        },
      ],
    },
    {
      id: "tracao",
      title: "Tração: fios puxam, nunca empurram",
      blocks: [
        {
          type: "text",
          text: r`Quando um fio esticado prende um bloco, ele exerce uma força chamada **tração** ($\vec T$). Diferente de uma barra rígida, um fio **só consegue puxar** (ao longo de sua própria direção, para longe do corpo) — você nunca consegue empurrar uma caixa usando um barbante frouxo.`,
        },
        {
          type: "list",
          items: [
            r`**Fio ideal (sem massa e inextensível):** tem a **mesma tração $T$ em toda a sua extensão** e transmite o mesmo módulo de aceleração entre os blocos que liga.`,
            r`**Polia ideal (sem massa e sem atrito):** apenas muda a direção do fio, mantendo a tração idêntica dos dois lados.`,
          ],
        },
        {
          type: "intuition",
          title: "Como polias móveis reduzem a força necessária",
          text: r`Se uma carga é sustentada por $n$ trechos paralelos do mesmo fio ideal, cada trecho puxa para cima com a mesma tração $T$, totalizando $nT$. Com $2$ trechos (uma polia móvel), você só faz metade da força ($T=P/2$) — mas, em troca, precisa puxar o dobro do comprimento de corda.`,
        },
      ],
    },
    {
      id: "plano",
      title: "Plano inclinado: gire os eixos para facilitar a vida",
      blocks: [
        {
          type: "text",
          text: r`Num plano inclinado de ângulo $\theta$, o bloco desliza **ao longo da rampa**, não na horizontal. Se você mantiver os eixos tradicionais (horizontal e vertical), a aceleração e a normal ficam tortas nas duas coordenadas. O truque que resolve tudo é **girar os eixos**: coloque o eixo $x$ paralelo ao plano e o eixo $y$ perpendicular a ele. Assim, $\vec a$ fica toda em $x$, $\vec N$ fica toda em $y$, e **apenas o peso** precisa ser decomposto.`,
        },
        {
          type: "formula",
          title: "Decomposição do peso no plano inclinado (sem atrito)",
          text: r`$$P_\parallel = mg\sin\theta \;\text{(puxa plano abaixo)},\qquad P_\perp = mg\cos\theta \;\text{(aperta contra o plano)}$$ Como não há movimento perpendicular ao plano ($a_y=0$), temos: $$N = mg\cos\theta,\qquad a = g\sin\theta.$$`,
        },
        {
          type: "intuition",
          title: "Como nunca confundir seno com cosseno na prova",
          text: r`Teste os casos extremos de cabeça! Se $\theta=0^\circ$ (chão plano), nada puxa o bloco para escorregar, então $P_\parallel$ precisa dar zero — e quem zera em $0^\circ$ é $\sin\theta$. Já em $\theta=90^\circ$ (parede vertical), o bloco cai livre com $a=g$ e não aperta a parede ($N=0$), exatamente como dão $g\sin 90^\circ=g$ e $mg\cos 90^\circ=0$.`,
        },
        {
          type: "recipe",
          title: "Roteiro para qualquer plano inclinado",
          steps: [
            r`Desenhe o peso $\vec P$ vertical para baixo e a normal $\vec N$ perpendicular à rampa.`,
            r`Decomponha apenas $\vec P$ em $P_\parallel = mg\sin\theta$ (ao longo da rampa) e $P_\perp = mg\cos\theta$ (perpendicular).`,
            r`No eixo perpendicular ($y$), iguale as forças para achar a normal: $N = P_\perp$ (se não houver outra força inclinada).`,
            r`No eixo paralelo ($x$), aplique $\sum F_x = ma$ ao longo da rampa.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Bloco num plano inclinado liso",
          open: true,
          statement: r`Um bloco de $2\text{ kg}$ é solto em um plano inclinado de $30^\circ$ sem atrito ($g=10\text{ m/s}^2$). Calcule a força normal e a aceleração de descida.`,
          understand: r`Girando os eixos para acompanhar a rampa, a normal equilibra a componente perpendicular do peso ($P_\perp$) e a componente paralela ($P_\parallel$) acelera o bloco.`,
          steps: [
            r`**Calcule o peso:** $P = mg = 2\cdot 10 = 20\text{ N}$.`,
            r`**Decomponha o peso** usando $\sin 30^\circ=0{,}5$ e $\cos 30^\circ\approx 0{,}866$: $$P_\perp = 20\cos 30^\circ \approx 17{,}3\text{ N},\qquad P_\parallel = 20\sin 30^\circ = 10\text{ N}.$$`,
            r`**Eixo perpendicular ($y$):** como o bloco não salta nem afunda na rampa ($a_y=0$), $N - P_\perp = 0 \implies N \approx 17{,}3\text{ N}$.`,
            r`**Eixo paralelo ($x$):** a única força ao longo da rampa é $P_\parallel$, logo: $$P_\parallel = ma \implies 10 = 2a \implies a = 5\text{ m/s}^2.$$`,
          ],
          answer: r`$N\approx 17{,}3\text{ N}$ e $a=5\text{ m/s}^2$ plano abaixo`,
          takeaway: r`Sem atrito, a aceleração no plano inclinado é $a=g\sin\theta$ — **não depende da massa** do bloco!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Plano inclinado ligado a bloco pendurado",
          open: true,
          statement: r`Um bloco $A$ de $6\text{ kg}$ sobre um plano inclinado de $30^\circ$ sem atrito está ligado, por um fio ideal que passa por uma polia no topo, a um bloco $B$ de $4\text{ kg}$ pendurado verticalmente ($g=10\text{ m/s}^2$). Determine o sentido do movimento, a aceleração e a tração no fio.`,
          understand: r`Como o fio é ideal, os dois blocos se movem com a mesma aceleração $a$ e sofrem a mesma tração $T$. Primeiro comparamos quem "puxa" mais forte ao longo da linha do fio: o peso de $B$ contra a componente paralela do peso de $A$.`,
          steps: [
            r`**Compare as forças que disputam o fio:** no bloco $B$ (pendurado), puxa para baixo $P_B = 4\cdot 10 = 40\text{ N}$. No bloco $A$ (no plano), puxa rampa abaixo $P_{A,\parallel} = 6\cdot 10\cdot \sin 30^\circ = 30\text{ N}$. Como $40\text{ N} > 30\text{ N}$, **$B$ desce e $A$ sobe a rampa**.`,
            r`**Escreva a 2ª lei para cada bloco no sentido do movimento:** para $B$ (descendo), $P_B - T = m_B a \implies 40 - T = 4a$. Para $A$ (subindo a rampa), $T - P_{A,\parallel} = m_A a \implies T - 30 = 6a$.`,
            r`**Some as duas equações** para eliminar a tração $T$: $$(40 - T) + (T - 30) = 4a + 6a \implies 10 = 10a \implies a = 1\text{ m/s}^2.$$`,
            r`**Substitua $a$ em uma das equações** para achar $T$: $$40 - T = 4\cdot 1 \implies T = 36\text{ N}.$$ (Conferindo em $A$: $36 - 30 = 6\cdot 1$. $\checkmark$)`,
          ],
          answer: r`$B$ desce com $a=1\text{ m/s}^2$ e $T=36\text{ N}$`,
          pitfalls: [
            r`Assumir que o bloco mais pesado sempre desce sem comparar com $\sin\theta$: aqui $A$ tem $6\text{ kg}$ (mais pesado que $B$!), mas como está numa rampa de $30^\circ$, só metade do peso dele ($30\text{ N}$) puxa o fio.`,
          ],
          takeaway: r`Em sistemas com polia, compare as forças motoras ao longo do fio antes de escrever os sinais de cada bloco.`,
        },
        {
          type: "checkpoint",
          question: r`Se você aumenta gradualmente o ângulo $\theta$ de uma rampa (de $10^\circ$ para $40^\circ$), o que acontece com a força normal $N$ sobre um bloco apoiado nela?`,
          options: [
            {
              label: r`A normal aumenta, porque fica mais inclinado`,
              feedback: r`Pelo contrário: quanto mais inclinada a rampa, menos o bloco aperta contra ela. Quando $\theta=90^\circ$ (parede vertical), a normal cai a zero.`,
            },
            {
              label: r`A normal diminui, pois $N=mg\cos\theta$ e $\cos\theta$ decresce`,
              correct: true,
              feedback: r`Isso mesmo! À medida que $\theta$ cresce de $0^\circ$ a $90^\circ$, $\cos\theta$ diminui, reduzindo $N=mg\cos\theta$, enquanto $P_\parallel=mg\sin\theta$ aumenta.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Peso de $60$ kg com $g=9{,}8$.`, r`$P=mg$.`, [r`$P=60\cdot9{,}8=588$ N.`], r`$588$ N`, {
        takeaway: r`Peso em newtons $=$ massa em kg $\times g$.`,
      }),
      exm(r`Mesma pessoa na Lua ($g=1{,}6$). Massa e peso?`, r`Massa é do corpo; peso depende do lugar.`, [r`Massa: continua $60$ kg.`, r`Peso: $60\cdot1{,}6=96$ N.`], r`$60$ kg e $96$ N`, {
        pitfalls: [r`Dizer que a massa diminui na Lua.`],
        takeaway: r`Muda o planeta, muda o peso; a massa fica.`,
      }),
      exm(r`Livro de $1$ kg em repouso numa mesa ($g=10$). Normal?`, r`Equilíbrio vertical: só peso e normal.`, [r`Em repouso: $N-mg=0\Rightarrow N=10$ N.`], r`$10$ N`, {
        takeaway: r`$N=mg$ é o caso particular: horizontal, parado, sem outras forças verticais.`,
      }),
      exm(r`Lustre de $5$ kg pendurado por um fio ($g=10$). Tração?`, r`Equilíbrio: tração para cima, peso para baixo.`, [r`$T-mg=0\Rightarrow T=50$ N.`], r`$50$ N`, {
        takeaway: r`Corpo pendurado e parado: tração $=$ peso.`,
      }),
      exm(r`Aceleração num plano de $45°$ sem atrito ($g=10$).`, r`$a=g\sin\theta$.`, [r`$a=10\sin45°\approx10\cdot0{,}707\approx7{,}07$ m/s².`], r`$\approx7{,}07$ m/s²`, {
        takeaway: r`Plano sem atrito: $a=g\sin\theta$, independente da massa.`,
      }),
    ],
    [
      exm(r`Caixa de $10$ kg com alguém empurrando-a para baixo com $30$ N ($g=10$). Normal?`, r`O chão precisa segurar o peso **e** o empurrão.`, [r`Verticais: $N$ para cima; $100$ N e $30$ N para baixo.`, r`Equilíbrio: $N=100+30=130$ N.`], r`$130$ N`, {
        pitfalls: [r`Responder $100$ N, como se a normal fosse sempre o peso.`],
        takeaway: r`A normal é o que sobra para fechar o equilíbrio vertical.`,
      }),
      exm(r`Caixa de $10$ kg puxada por $50$ N a $37°$ acima da horizontal ($\sin=0{,}6$, $g=10$). Normal?`, r`A componente vertical da força alivia o chão.`, [r`Componente vertical da força: $50\cdot0{,}6=30$ N, para cima.`, r`$N+30-100=0\Rightarrow N=70$ N.`], r`$70$ N`, {
        takeaway: r`Puxar inclinado para cima diminui a normal (e o atrito).`,
      }),
      exm(r`Quadro de $4$ kg pendurado por dois fios a $30°$ com a horizontal cada ($g=10$). Tração em cada fio?`, r`Simetria: as componentes verticais dos dois fios somam o peso.`, [r`Vertical de cada fio: $T\sin30°=\frac T2$.`, r`$2\cdot\frac T2=40\Rightarrow T=40$ N.`], r`$40$ N`, {
        understand: r`Cada fio sozinho puxa com $40$ N, igual ao peso inteiro! Fios pouco inclinados precisam de muita tração para sustentar.`,
        takeaway: r`Quanto mais horizontal o fio, maior a tração para segurar o mesmo peso.`,
      }),
      exm(r`Bloco desce um plano de $5$ m de comprimento e $3$ m de altura, sem atrito, do repouso ($g=10$). Velocidade no fim?`, r`$\sin\theta=\frac{\text{altura}}{\text{comprimento}}=0{,}6$.`, [r`$\sin\theta=\frac35$: $a=10\cdot0{,}6=6$ m/s².`, r`Torricelli: $v^2=2\cdot6\cdot5=60\Rightarrow v\approx7{,}75$ m/s.`], r`$\approx7{,}75$ m/s`, {
        takeaway: r`Plano descrito por medidas: $\sin\theta=h/L$. (Por energia, $v=\sqrt{2gh}$ dá o mesmo.)`,
      }),
      exm(r`Pessoa de $60$ kg num elevador subindo e freando a $3$ m/s² ($g=10$). Normal?`, r`Subindo e freando: aceleração para **baixo**.`, [r`$\vec a$ para baixo: eixo para baixo, $mg-N=ma$.`, r`$N=m(g-a)=60\cdot7=420$ N.`], r`$420$ N`, {
        pitfalls: [r`Usar $g+a$ porque "está subindo".`],
        takeaway: r`Veja o sentido da aceleração, não do movimento. Para baixo: sente-se mais leve.`,
      }),
    ],
    [
      exm(r`Bloco de $3$ kg num plano de $30°$ sem atrito ligado por polia no topo a um bloco de $2$ kg pendurado ($g=10$). Aceleração?`, r`Quem "puxa" cada lado: $m_2g$ contra $m_1g\sin\theta$.`, [r`Pendurado: $20$ N para baixo. No plano: $3\cdot10\cdot\sin30°=15$ N plano abaixo.`, r`O pendurado vence: o sistema anda nesse sentido.`, r`Sistema: $a=\frac{20-15}{3+2}=1$ m/s².`], r`$1$ m/s² (o pendurado desce)`, {
        understand: r`Primeiro descubra para que lado o sistema anda, comparando as forças que "puxam" cada lado.`,
        takeaway: r`Fio com polia: trate como uma fila só, com as forças ao longo do fio.`,
      }),
      exm(r`Mesmo sistema: tração.`, r`Isole o bloco pendurado: $m_2g-T=m_2a$.`, [r`$20-T=2\cdot1\Rightarrow T=18$ N.`, r`Confira no outro: $T-15=3\cdot1\Rightarrow T=18$ N. ✓`], r`$18$ N`, {
        takeaway: r`Tração: isole um bloco e confira no outro.`,
      }),
      exm(r`Semáforo de $20$ kg pendurado por dois cabos: um a $30°$ e outro a $60°$ com a horizontal ($g=10$). Trações?`, r`Equilíbrio em $x$ e em $y$: duas equações, duas incógnitas.`, [r`$x$: $T_1\cos30°=T_2\cos60°\Rightarrow T_2=\sqrt3T_1$.`, r`$y$: $T_1\sin30°+T_2\sin60°=200\Rightarrow0{,}5T_1+1{,}5T_1=200$.`, r`$T_1=100$ N e $T_2=100\sqrt3\approx173$ N.`], r`$T_1=100$ N e $T_2\approx173$ N`, {
        takeaway: r`Equilíbrio com cabos: $\sum F_x=0$ e $\sum F_y=0$. O cabo mais vertical carrega mais.`,
      }),
      exm(r`Com que aceleração horizontal deve andar um plano de $\theta$ para um bloco não escorregar (sem atrito)?`, r`O bloco acelera junto com o plano: a normal é quem fornece a força horizontal.`, [r`Forças no bloco: peso e normal. A aceleração é horizontal, então use eixos horizontal e vertical.`, r`Vertical: $N\cos\theta=mg$. Horizontal: $N\sin\theta=ma$.`, r`Dividindo: $a=g\tan\theta$.`], r`$a=g\tan\theta$`, {
        pitfalls: [r`Usar $N=mg\cos\theta$: aqui o bloco não está em repouso no plano parado, e a aceleração é horizontal.`],
        takeaway: r`Eixos: um deles **na direção da aceleração**, mesmo que não seja ao longo do plano.`,
      }),
      exm(r`Corpo de $2$ kg pendurado no teto de um vagão que acelera a $5$ m/s²: ângulo do fio com a vertical ($g=10$)?`, r`A tração tem uma parte vertical (segura o peso) e uma horizontal (acelera).`, [r`$T\cos\phi=mg$ e $T\sin\phi=ma$.`, r`$\tan\phi=\frac ag=0{,}5\Rightarrow\phi\approx26{,}6°$, inclinado para trás.`], r`$\approx26{,}6°$`, {
        takeaway: r`Pêndulo num veículo acelerando funciona como acelerômetro: $\tan\phi=a/g$.`,
      }),
    ],
    [
      exm(r`Polia ideal com talha de $4$ segmentos de corda sustentando uma carga de $800$ N. Força para segurar?`, r`Cada segmento tem a mesma tração $T$.`, [r`Os $4$ segmentos puxam a carga para cima: $4T=800$.`, r`$T=200$ N, que é a força na ponta da corda.`], r`$200$ N`, {
        takeaway: r`Talha com $n$ segmentos: força $=$ carga$/n$.`,
      }),
      exm(r`Pêndulo cônico: massa num fio de comprimento $L$ fazendo ângulo $\theta$ com a vertical. Período?`, r`$T\cos\theta=mg$; $T\sin\theta=m\omega^2L\sin\theta$.`, [r`A massa gira num círculo de raio $r=L\sin\theta$.`, r`Vertical: $T\cos\theta=mg$. Horizontal (centrípeta): $T\sin\theta=m\omega^2L\sin\theta\Rightarrow T=m\omega^2L$.`, r`Juntando: $\omega^2=\frac{g}{L\cos\theta}$, período $2\pi\sqrt{\frac{L\cos\theta}{g}}$.`], r`$2\pi\sqrt{L\cos\theta/g}$`, {
        takeaway: r`Pêndulo cônico: a parte horizontal da tração é a centrípeta.`,
      }),
      exm(r`Corrente pendurada em $L$ com massa $m$. Tração a uma altura $y$ acima da ponta de baixo?`, r`Em cada ponto, a corrente sustenta só o pedaço abaixo dele.`, [r`Pedaço abaixo do ponto: comprimento $y$, massa $\frac{m}{L}y$.`, r`Equilíbrio desse pedaço: $T=\frac{m}{L}yg$.`], r`$T=mgy/L$`, {
        takeaway: r`Fio com massa: a tração varia; cresce de baixo para cima.`,
      }),
      exm(r`Prove que, num plano sem atrito, o tempo para descer uma corda de um círculo vertical a partir do ponto mais alto não depende da corda.`, r`Corda de ângulo $\theta$ com a vertical: comprimento $2R\cos\theta$, $a=g\cos\theta$.`, [r`Uma corda que sai do topo fazendo $\theta$ com o diâmetro vertical tem comprimento $2R\cos\theta$.`, r`Ao longo dela, a aceleração é $g\cos\theta$ (componente do peso).`, r`$2R\cos\theta=\frac12g\cos\theta\,t^2\Rightarrow t=\sqrt{4R/g}$, sem $\theta$.`], r`$t=\sqrt{4R/g}$ para qualquer corda`, {
        takeaway: r`Corda mais inclinada é mais curta, mas com menos aceleração: os efeitos se compensam.`,
      }),
      exm(r`Uma pessoa de $70$ kg puxa a corda que a sustenta numa cadeira de $10$ kg presa a uma polia no teto (corda passa pela polia e volta à mão dela). Força para subir com velocidade constante ($g=10$)?`, r`Sistema pessoa $+$ cadeira: dois trechos da corda puxam para cima.`, [r`A corda puxa a cadeira com $T$ e a mão da pessoa com $T$: total $2T$ para cima no sistema.`, r`Velocidade constante: $2T=(70+10)\cdot10=800\Rightarrow T=400$ N.`], r`$400$ N`, {
        pitfalls: [r`Responder $800$ N, esquecendo que a própria mão também é puxada pela corda.`],
        takeaway: r`Escolha bem o sistema e conte quantos trechos de corda o seguram.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Atrito: Lesson = {
  slug: "atrito",
  title: "Atrito",
  summary: "Atrito estático e cinético, coeficientes, plano inclinado com atrito e sistemas de blocos.",
  goals: [
    "Distinguir atrito estático e cinético",
    "Saber quando o bloco começa a deslizar",
    "Resolver planos inclinados e sistemas com atrito",
  ],
  sections: [
    {
      id: "ideia",
      title: "O que é o atrito e para que lado ele aponta",
      blocks: [
        {
          type: "text",
          text: r`Mesmo superfícies que parecem lisas têm rugosidades microscópicas que se encaixam e interagem quando encostam. O **atrito** é a força de contato paralela à superfície que tenta impedir o **escorregamento** entre duas superfícies. Como atrito e normal vêm do mesmo contato (um paralelo, o outro perpendicular), quanto mais você aperta as superfícies uma contra a outra (maior $N$), maior fica o atrito.`,
        },
        {
          type: "intuition",
          title: "Atrito não é sempre contra o movimento",
          text: r`O atrito se opõe ao **deslizamento relativo** entre as superfícies — não necessariamente à velocidade do corpo. Quando você caminha, a sola do seu tênis empurra o chão para trás; para impedir o pé de escorregar para trás, o chão faz atrito **para frente**, e é exatamente esse atrito que te empurra para frente! Da mesma forma, uma caixa na carroceria de um caminhão que acelera só vai junto com o caminhão porque o atrito a puxa para frente.`,
        },
        {
          type: "warning",
          text: r`**Armadilha conceitual:** nunca diga que *"o atrito aponta contra a velocidade"*. Pergunte sempre: *"se não houvesse atrito, para que lado essa superfície escorregaria em relação à outra?"* — o atrito aponta no **sentido oposto** a esse escorregamento.`,
        },
      ],
    },
    {
      id: "estatico-cinetico",
      title: "Estático e cinético: duas situações diferentes",
      blocks: [
        {
          type: "text",
          text: r`O atrito se comporta de jeitos completamente diferentes antes de o corpo escorregar e depois que o escorregamento já começou:`,
        },
        {
          type: "formula",
          title: "Leis do atrito seco",
          text: r`$$\text{Estático (sem deslizar): } f_e \le f_{e,\text{máx}} = \mu_e N \qquad\qquad \text{Cinético (deslizando): } f_c = \mu_c N$$ onde $N$ é a força normal e $\mu_e$, $\mu_c$ são os coeficientes de atrito estático e cinético (adimensionais, em geral com $\mu_c < \mu_e$).`,
        },
        {
          type: "compare",
          title: "Atrito Estático vs. Atrito Cinético",
          left: {
            label: "Atrito Estático (sem deslizamento)",
            tone: "neutral",
            items: [
              r`Valor **variável**: assume exatamente o valor necessário para manter o repouso relativo, de $0$ até o limite $\mu_e N$.`,
              r`Só vale $f_e = \mu_e N$ na **iminência de movimento** (no limite de começar a deslizar).`,
              r`Geralmente tem coeficiente maior ($\mu_e > \mu_c$): tirar do lugar é mais difícil que manter deslizando.`,
            ],
          },
          right: {
            label: "Atrito Cinético (já deslizando)",
            tone: "neutral",
            items: [
              r`Valor **fixo**: vale sempre $f_c = \mu_c N$ (não depende da rapidez do deslizamento nem da área de contato).`,
              r`Aponta sempre no sentido oposto ao da **velocidade relativa** de deslizamento.`,
              r`Dissipa energia mecânica em forma de calor.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Roteiro para decidir: move ou não move?",
          steps: [
            r`**Calcule a normal $N$** (cuidado: se houver força inclinada ou plano inclinado, $N\ne mg$) e encontre o teto estático $f_{e,\text{máx}} = \mu_e N$.`,
            r`**Suponha que o bloco fica parado** e calcule qual força de atrito $f_{\text{nec}}$ seria necessária para fechar o equilíbrio ($\sum F=0$).`,
            r`**Compare $f_{\text{nec}}$ com $\mu_e N$:** se $f_{\text{nec}} \le \mu_e N$, ele **não se move** e o atrito atual vale exatamente $f_{\text{nec}}$. Se $f_{\text{nec}} > \mu_e N$, ele **desliza**, e o atrito passa a ser o cinético $f_c = \mu_c N$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Decidindo entre estático e cinético",
          open: true,
          statement: r`Uma caixa de $10\text{ kg}$ está parada sobre um piso horizontal onde $\mu_e=0{,}5$ e $\mu_c=0{,}3$ ($g=10\text{ m/s}^2$). (a) Se você empurrá-la horizontalmente com $40\text{ N}$, ela se move? Quanto vale o atrito? (b) E se você empurrar com $60\text{ N}$, qual será a aceleração?`,
          understand: r`Não sabemos de cara se a caixa sai do lugar. Primeiro calculamos o limite máximo que o atrito estático aguenta ($\mu_e N$); só depois comparamos com a força aplicada em cada caso.`,
          steps: [
            r`**Ache a normal e o atrito estático máximo:** como o piso é horizontal e o empurrão também é horizontal, $N = mg = 10\cdot 10 = 100\text{ N}$. O limite estático é: $$f_{e,\text{máx}} = \mu_e N = 0{,}5\cdot 100 = 50\text{ N}.$$`,
            r`**Item (a) — Empurrão de $40\text{ N}$:** para ficar parada, a caixa precisa de $f_{\text{nec}} = 40\text{ N}$ de atrito. Como $40\text{ N} \le 50\text{ N}$, o atrito estático dá conta! A caixa **permanece parada** e o atrito vale $40\text{ N}$.`,
            r`**Item (b) — Empurrão de $60\text{ N}$:** para segurar a caixa seriam precisos $60\text{ N}$, que superam o teto de $50\text{ N}$. Logo a caixa **entra em movimento** e o atrito passa a ser cinético: $$f_c = \mu_c N = 0{,}3\cdot 100 = 30\text{ N}.$$`,
            r`**Calcule a aceleração no item (b):** aplicando a 2ª lei na horizontal: $$F - f_c = ma \implies 60 - 30 = 10a \implies a = \frac{30}{10} = 3\text{ m/s}^2.$$`,
          ],
          answer: r`(a) Não se move, $f_e=40\text{ N}$; (b) $a=3\text{ m/s}^2$`,
          pitfalls: [
            r`Responder que o atrito no item (a) vale $50\text{ N}$: esse é o **máximo** possível, não o valor atual. Se o atrito fosse $50\text{ N}$ contra $40\text{ N}$, a caixa aceleraria para trás sozinha!`,
            r`Usar $\mu_e=0{,}5$ no cálculo da aceleração do item (b): uma vez que desliza, quem age é $\mu_c=0{,}3$.`,
          ],
          takeaway: r`Estático é "sob demanda" (até $\mu_e N$); cinético é "valor fixo" ($\mu_c N$).`,
        },
        {
          type: "checkpoint",
          question: r`Um armário pesado está sobre o piso com atrito estático máximo de $300\text{ N}$. Você o empurra com $120\text{ N}$ e ele não sai do lugar. Quanto vale a força de atrito agora?`,
          options: [
            {
              label: r`$300\text{ N}$`,
              feedback: r`Cuidado: $300\text{ N}$ é apenas o limite máximo que o chão suporta. Se o atrito valesse $300\text{ N}$ contra seus $120\text{ N}$, haveria $180\text{ N}$ de resultante empurrando o armário contra você!`,
            },
            {
              label: r`$120\text{ N}$`,
              correct: true,
              feedback: r`Perfeito! Enquanto não desliza, o atrito estático ajusta-se exatamente ao necessário para equilibrar a força aplicada: $f_e = 120\text{ N}$.`,
            },
            {
              label: r`Zero, porque o armário não está se movendo`,
              feedback: r`Se o atrito fosse zero, seus $120\text{ N}$ acelerariam o armário imediatamente.`,
            },
          ],
        },
      ],
    },
    {
      id: "plano",
      title: "Atrito no plano inclinado",
      blocks: [
        {
          type: "text",
          text: r`No plano inclinado de ângulo $\theta$, a normal vale $N = mg\cos\theta$, então o atrito máximo disponível é $\mu_e mg\cos\theta$. Enquanto isso, a componente do peso puxando rampa abaixo é $P_\parallel = mg\sin\theta$. Se você inclina a rampa aos poucos, o bloco só começa a escorregar quando $P_\parallel$ vence o atrito estático máximo: $mg\sin\theta_c = \mu_e mg\cos\theta_c$, o que cancela $m$ e $g$ e dá $\tan\theta_c = \mu_e$.`,
        },
        {
          type: "formula",
          title: "Plano inclinado com atrito",
          text: r`$$\text{Condição de repouso: } \tan\theta \le \mu_e \qquad (\text{ângulo limite: } \tan\theta_c=\mu_e)$$ $$\text{Descendo deslizando: } a = g(\sin\theta - \mu_c\cos\theta)$$ $$\text{Subindo deslizando: } a_{\text{freio}} = g(\sin\theta + \mu_c\cos\theta) \;\text{(contra a subida)}$$`,
        },
        {
          type: "warning",
          text: r`**Subindo e descendo têm acelerações diferentes!** Quando o bloco é lançado rampa acima, **tanto o peso ($mg\sin\theta$) quanto o atrito ($\mu_c mg\cos\theta$)** apontam rampa abaixo, somando forças para freá-lo. Quando ele desce, o atrito aponta rampa acima, subtraindo do peso. Nunca reutilize a aceleração da subida na descida.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Bloco no plano inclinado com atrito",
          open: true,
          statement: r`Um bloco de $5\text{ kg}$ é colocado sobre uma rampa de $37^\circ$ ($\sin 37^\circ=0{,}6$, $\cos 37^\circ=0{,}8$), com $\mu_e=0{,}6$, $\mu_c=0{,}5$ e $g=10\text{ m/s}^2$. Verifique se ele desliza e, em caso afirmativo, calcule sua aceleração.`,
          understand: r`Primeiro testamos se o bloco vence o atrito estático comparando a componente paralela do peso com $f_{e,\text{máx}}$. Só se ele deslizar é que calculamos a aceleração usando o coeficiente cinético.`,
          steps: [
            r`**Decomponha o peso ($P = 5\cdot 10 = 50\text{ N}$):** $$P_\parallel = 50\sin 37^\circ = 50\cdot 0{,}6 = 30\text{ N},\qquad N = P_\perp = 50\cos 37^\circ = 50\cdot 0{,}8 = 40\text{ N}.$$`,
            r`**Teste o atrito estático:** o atrito estático máximo é $f_{e,\text{máx}} = \mu_e N = 0{,}6\cdot 40 = 24\text{ N}$. Como $P_\parallel = 30\text{ N} > 24\text{ N}$ (ou, equivalentemente, $\tan 37^\circ = 0{,}75 > \mu_e = 0{,}6$), **o bloco escorrega ladeira abaixo**.`,
            r`**Calcule o atrito cinético** (que aponta rampa acima, contra a descida): $$f_c = \mu_c N = 0{,}5\cdot 40 = 20\text{ N}.$$`,
            r`**Aplique a 2ª lei ao longo da rampa:** $$P_\parallel - f_c = ma \implies 30 - 20 = 5a \implies a = \frac{10}{5} = 2\text{ m/s}^2.$$`,
          ],
          answer: r`Sim, ele desliza com aceleração $a=2\text{ m/s}^2$ rampa abaixo`,
          pitfalls: [
            r`Usar $N=mg=50\text{ N}$ no cálculo do atrito: na rampa, a normal é reduzida pelo $\cos\theta$, valendo $40\text{ N}$.`,
          ],
          takeaway: r`Compare $mg\sin\theta$ com $\mu_e mg\cos\theta$ para saber se desliza; se deslizar, troque $\mu_e$ por $\mu_c$.`,
        },
        {
          type: "checkpoint",
          question: r`Você dá um empurrão rápido em um bloco na base de uma rampa áspera, e ele sai deslizando **para cima**. Enquanto ele ainda está subindo, para que lado aponta a força de atrito cinético sobre ele?`,
          options: [
            {
              label: r`Para cima da rampa, ajudando o bloco a subir`,
              feedback: r`O atrito cinético sempre se opõe ao deslizamento relativo em relação à rampa. Se o bloco sobe pela rampa, o atrito aponta contra a subida.`,
            },
            {
              label: r`Para baixo da rampa, somando-se à componente $mg\sin\theta$ do peso`,
              correct: true,
              feedback: r`Exato! Na subida, tanto $mg\sin\theta$ quanto o atrito cinético apontam rampa abaixo, então o bloco freia com $a=g(\sin\theta+\mu_c\cos\theta)$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$N=100$ N e $\mu_c=0{,}2$. Atrito cinético?`, r`$f_c=\mu_cN$.`, [r`$f_c=0{,}2\cdot100=20$ N.`], r`$20$ N`, {
        takeaway: r`Cinético: sempre $\mu_cN$.`,
      }),
      exm(r`Bloco parado com $\mu_e=0{,}4$ e $N=50$ N, empurrado com $10$ N. Atrito?`, r`Estático se ajusta à necessidade.`, [r`Máximo: $0{,}4\cdot50=20$ N.`, r`Para ficar parado, precisa de $10$ N. Cabe: o atrito vale $10$ N.`], r`$10$ N`, {
        pitfalls: [r`Responder $20$ N: esse é o máximo, não o valor atual.`],
        takeaway: r`Estático: $f_e$ é o necessário para o equilíbrio, até o teto $\mu_eN$.`,
      }),
      exm(r`Qual costuma ser maior: $\mu_e$ ou $\mu_c$?`, r`O que é mais difícil: tirar do lugar ou manter deslizando?`, [r`Tirar um móvel do lugar exige um "tranco" maior; depois que desliza, fica mais fácil.`, r`Logo $\mu_e>\mu_c$.`], r`$\mu_e$`, {
        takeaway: r`$\mu_e>\mu_c$: começar é mais difícil que continuar.`,
      }),
      exm(r`Bloco desliza num piso com $\mu_c=0{,}25$ ($g=10$). Desaceleração?`, r`Só o atrito age na horizontal: $\mu_cmg=ma$.`, [r`$a=\mu_cg=0{,}25\cdot10=2{,}5$ m/s².`], r`$2{,}5$ m/s²`, {
        takeaway: r`Deslizando livre no plano horizontal: $a=\mu_cg$, sem depender da massa.`,
      }),
      exm(r`Ângulo em que um bloco com $\mu_e=1$ começa a escorregar.`, r`Iminência: $mg\sin\theta=\mu_emg\cos\theta$.`, [r`$\tan\theta=\mu_e=1\Rightarrow\theta=45°$.`], r`$45°$`, {
        takeaway: r`Ângulo limite: $\tan\theta_c=\mu_e$.`,
      }),
    ],
    [
      exm(r`Disco de hóquei a $10$ m/s com $\mu_c=0{,}1$ ($g=10$). Distância até parar?`, r`$a=\mu_cg=1$ m/s²; Torricelli.`, [r`$a=0{,}1\cdot10=1$ m/s².`, r`$d=\frac{v^2}{2a}=\frac{100}{2}=50$ m.`], r`$50$ m`, {
        takeaway: r`Frenagem por atrito: $d=\frac{v^2}{2\mu_cg}$.`,
      }),
      exm(r`Bloco de $5$ kg puxado por $30$ N com $\mu_c=0{,}2$ ($g=10$). Aceleração?`, r`$F-\mu_cmg=ma$.`, [r`Atrito: $0{,}2\cdot50=10$ N.`, r`$a=\frac{30-10}{5}=4$ m/s².`], r`$4$ m/s²`, {
        takeaway: r`Resultante $=$ força aplicada $-$ atrito.`,
      }),
      exm(r`Bloco desce um plano de $37°$ com $\mu_c=0{,}5$ ($\sin=0{,}6$, $\cos=0{,}8$, $g=10$). Aceleração?`, r`$a=g(\sin\theta-\mu_c\cos\theta)$.`, [r`Puxando para baixo: $g\sin\theta=6$. Atrito: $\mu_cg\cos\theta=0{,}5\cdot8=4$.`, r`$a=6-4=2$ m/s².`], r`$2$ m/s²`, {
        pitfalls: [r`Usar $N=mg$ no atrito: no plano, $N=mg\cos\theta$.`],
        takeaway: r`Descendo com atrito: $a=g(\sin\theta-\mu_c\cos\theta)$.`,
      }),
      exm(r`Carro a $20$ m/s freia com rodas travadas, $\mu_c=0{,}8$ ($g=10$). Distância?`, r`$a=\mu_cg=8$ m/s².`, [r`$d=\frac{400}{2\cdot8}=25$ m.`], r`$25$ m`, {
        takeaway: r`Roda travada desliza: usa o atrito cinético.`,
      }),
      exm(r`Bloco sobe um plano de $30°$ lançado a $10$ m/s, $\mu_c=0{,}2$ ($g=10$). Desaceleração?`, r`Subindo: peso e atrito apontam ladeira abaixo.`, [r`Peso: $g\sin30°=5$. Atrito: $\mu_cg\cos30°=0{,}2\cdot8{,}66\approx1{,}73$.`, r`$a=5+1{,}73\approx6{,}73$ m/s², contra o movimento.`], r`$\approx6{,}73$ m/s²`, {
        pitfalls: [r`Subtrair o atrito (como na descida).`],
        takeaway: r`Subindo: $a=g(\sin\theta+\mu_c\cos\theta)$.`,
      }),
    ],
    [
      exm(r`Bloco de $2$ kg numa mesa ($\mu_c=0{,}25$) ligado a um de $3$ kg pendurado ($g=10$). Aceleração?`, r`Puxa: peso do pendurado. Freia: atrito no da mesa.`, [r`Peso do pendurado: $30$ N. Atrito na mesa: $0{,}25\cdot20=5$ N.`, r`$a=\frac{30-5}{2+3}=5$ m/s².`], r`$5$ m/s²`, {
        takeaway: r`Sistema com fio: (forças a favor $-$ contra) $\div$ massa total.`,
      }),
      exm(r`Força mínima a $37°$ acima da horizontal para mover uma caixa de $10$ kg com $\mu_e=0{,}5$ ($g=10$)?`, r`Puxar inclinado reduz a normal: $N=mg-F\sin\theta$.`, [r`Iminência: $F\cos\theta=\mu_eN=\mu_e(mg-F\sin\theta)$.`, r`$0{,}8F=0{,}5(100-0{,}6F)=50-0{,}3F$.`, r`$1{,}1F=50\Rightarrow F\approx45{,}5$ N.`], r`$\approx45{,}5$ N`, {
        understand: r`Puxando na horizontal, precisaria de $50$ N. Inclinando, você perde um pouco de força útil mas alivia a normal, e no saldo gasta menos.`,
        takeaway: r`Força inclinada: refaça a normal antes de calcular o atrito.`,
      }),
      exm(r`Bloco A ($2$ kg) sobre B ($4$ kg); $\mu_e=0{,}3$ entre eles, chão liso; força em B ($g=10$). Maior força para A não escorregar?`, r`A só é acelerado pelo atrito com B: $a_{max}=\mu_eg$.`, [r`Em A, a única força horizontal é o atrito, no máximo $0{,}3\cdot20=6$ N: $a_{max}=\frac{6}{2}=3$ m/s².`, r`Os dois juntos com essa aceleração: $F=6\cdot3=18$ N.`], r`$18$ N`, {
        understand: r`O bloco de cima não é puxado por ninguém: só o atrito com o de baixo o leva junto.`,
        takeaway: r`Blocos empilhados: ache o limite no bloco "carregado", depois use o sistema.`,
      }),
      exm(r`Caixa no chão de um caminhão ($\mu_e=0{,}4$). Maior aceleração do caminhão sem a caixa deslizar ($g=10$)?`, r`O atrito estático é quem acelera a caixa.`, [r`$\mu_emg=ma_{max}\Rightarrow a_{max}=\mu_eg=4$ m/s².`], r`$4$ m/s²`, {
        takeaway: r`Aqui o atrito aponta **para frente**: é ele que leva a caixa.`,
      }),
      exm(r`Bloco desce com velocidade constante num plano de $20°$. Quanto vale $\mu_c$?`, r`Velocidade constante: resultante zero.`, [r`$mg\sin20°=\mu_cmg\cos20°$.`, r`$\mu_c=\tan20°\approx0{,}36$.`], r`$\approx0{,}36$`, {
        takeaway: r`Descida com $v$ constante: $\mu_c=\tan\theta$.`,
      }),
    ],
    [
      exm(r`Qual o ângulo da força que minimiza o esforço para arrastar uma caixa com coeficiente $\mu$?`, r`$F(\theta)=\frac{\mu mg}{\cos\theta+\mu\sin\theta}$: maximize o denominador.`, [r`Iminência: $F\cos\theta=\mu(mg-F\sin\theta)\Rightarrow F=\frac{\mu mg}{\cos\theta+\mu\sin\theta}$.`, r`Derive o denominador: $-\sin\theta+\mu\cos\theta=0\Rightarrow\tan\theta=\mu$.`], r`$\tan\theta=\mu$`, {
        takeaway: r`Otimização em física: escreva a grandeza em função do ângulo e derive.`,
      }),
      exm(r`Bloco sobe e desce um plano com atrito. Por que o tempo de descida é maior que o de subida?`, r`Compare as acelerações dos dois trechos.`, [r`Subindo: $a=g(\sin\theta+\mu\cos\theta)$, maior.`, r`Descendo: $a=g(\sin\theta-\mu\cos\theta)$, menor.`, r`Mesma distância, $t=\sqrt{2d/a}$: menor aceleração, mais tempo.`], r`Na descida a aceleração é menor`, {
        takeaway: r`Com atrito, a subida e a descida não são simétricas.`,
      }),
      exm(r`Corda enrolada num poste: com $\mu=0{,}3$ e $1{,}5$ volta, quanto uma força de $50$ N segura? (equação do cabrestante)`, r`$T_2=T_1e^{\mu\beta}$, com $\beta$ em radianos.`, [r`$\beta=1{,}5\cdot2\pi=3\pi$ rad.`, r`$e^{0{,}3\cdot3\pi}=e^{2{,}83}\approx16{,}9$.`, r`$T_2=50\cdot16{,}9\approx845$ N.`], r`$\approx845$ N`, {
        takeaway: r`Atrito em superfície curva cresce exponencialmente com o ângulo enrolado: por isso se dá voltas com a corda.`,
      }),
      exm(r`Por que carros com freios ABS param em distância menor que com rodas travadas?`, r`Pneu rolando sem deslizar usa qual atrito?`, [r`Roda travada desliza no asfalto: atrito **cinético**.`, r`Com ABS, a roda continua girando sem deslizar: o ponto de contato fica parado em relação ao chão, e o atrito é **estático**, que pode ser maior.`], r`Usa o atrito estático, maior que o cinético`, {
        takeaway: r`Rolar sem deslizar $=$ atrito estático no contato.`,
      }),
      exm(r`Bloco de $m$ empurrado contra uma parede vertical por uma força horizontal $F$. Menor $F$ para não cair?`, r`A força $F$ vira normal; o atrito sustenta o peso.`, [r`Horizontal: $N=F$.`, r`Vertical: o atrito (para cima) segura o peso: $mg\le\mu_eN=\mu_eF$.`, r`$F_{min}=\frac{mg}{\mu_e}$.`], r`$F=mg/\mu_e$`, {
        takeaway: r`A normal nem sempre é vertical: aqui ela vem da força que aperta o bloco na parede.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1ElasticaCentripeta: Lesson = {
  slug: "forcas-elastica-centripeta-e-de-arraste",
  title: "Forças Elástica, Centrípeta e de Arraste",
  summary: "Lei de Hooke e associação de molas, dinâmica do movimento circular (curvas, loop, órbitas) e resistência do ar.",
  goals: [
    "Aplicar a lei de Hooke e associar molas",
    "Identificar quem faz o papel de força centrípeta",
    "Resolver curvas planas e inclinadas e o loop",
    "Calcular a velocidade terminal com arraste",
  ],
  sections: [
    {
      id: "elastica",
      title: "Força elástica: a mola quer voltar",
      blocks: [
        {
          type: "text",
          text: r`Toda mola tem um **comprimento natural** $L_0$ quando está relaxada. Se você a estica ou comprime, ela reage tentando voltar ao tamanho original: é a **força elástica** (ou restauradora). Para deformações não muito grandes, dobrar a deformação dobra a força necessária — uma relação linear descoberta por Robert Hooke.`,
        },
        {
          type: "formula",
          title: "Lei de Hooke",
          text: r`$$F = -kx \qquad (\text{em módulo: } F = k|x|)$$ onde $k$ é a **constante elástica** da mola (em $\text{N/m}$, medindo o quão "dura" ela é) e $x = L - L_0$ é a **deformação** em relação ao comprimento natural — **não** o comprimento total da mola! O sinal negativo indica que a força aponta sempre no sentido contrário ao da deformação.`,
        },
        {
          type: "formula",
          title: "Associação de molas",
          text: r`$$\text{Em série: } \frac{1}{k_{\text{eq}}} = \frac{1}{k_1} + \frac{1}{k_2} \qquad\qquad \text{Em paralelo: } k_{\text{eq}} = k_1 + k_2$$`,
        },
        {
          type: "compare",
          title: "Molas em Série vs. Molas em Paralelo",
          left: {
            label: "Em série (uma na ponta da outra)",
            tone: "neutral",
            items: [
              r`As duas sentem **a mesma força** $F$ e as deformações se somam ($x=x_1+x_2$).`,
              r`O conjunto fica **mais mole** que a mais mole das molas ($k_{\text{eq}} < \min(k_1,k_2)$).`,
              r`Ex.: duas molas iguais de $k$ em série dão $k_{\text{eq}} = k/2$.`,
            ],
          },
          right: {
            label: "Em paralelo (lado a lado)",
            tone: "neutral",
            items: [
              r`As duas sofrem **a mesma deformação** $x$ e dividem a força ($F=F_1+F_2$).`,
              r`O conjunto fica **mais duro** ($k_{\text{eq}} > \max(k_1,k_2)$).`,
              r`Ex.: duas molas iguais de $k$ em paralelo dão $k_{\text{eq}} = 2k$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Atenção: as fórmulas de molas são o **inverso** das fórmulas de resistores elétricos (aqui, paralelo soma direto e série soma os inversos). Em vez de decorar, lembre da física: série = mesma força; paralelo = mesma deformação.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Molas em série sustentando um bloco",
          open: true,
          statement: r`Duas molas de constantes $k_1=200\text{ N/m}$ e $k_2=600\text{ N/m}$ são ligadas em série e penduradas no teto para sustentar um bloco de $3\text{ kg}$ em equilíbrio ($g=10\text{ m/s}^2$). Calcule a constante equivalente, a deformação total e quanto cada mola esticou.`,
          understand: r`Como estão em série, as duas molas suportam o mesmo peso $P=30\text{ N}$, mas a mola mais mole ($k_1$) estica mais que a mais dura ($k_2$).`,
          steps: [
            r`**Calcule o $k_{\text{eq}}$ em série:** $$\frac{1}{k_{\text{eq}}}=\frac{1}{200}+\frac{1}{600}=\frac{3+1}{600}=\frac{4}{600} \implies k_{\text{eq}}=\frac{600}{4}=150\text{ N/m}.$$`,
            r`**Ache a deformação total** igualando a força elástica ao peso $P=3\cdot 10=30\text{ N}$: $$k_{\text{eq}}\,x_{\text{total}} = P \implies 150\,x_{\text{total}}=30 \implies x_{\text{total}}=0{,}20\text{ m}\;(20\text{ cm}).$$`,
            r`**Ache a deformação de cada mola** usando que ambas sentem a mesma força $F=30\text{ N}$: $$x_1=\frac{30}{200}=0{,}15\text{ m}\;(15\text{ cm}),\qquad x_2=\frac{30}{600}=0{,}05\text{ m}\;(5\text{ cm}).$$ Confira: $x_1+x_2 = 0{,}15 + 0{,}05 = 0{,}20\text{ m}$. $\checkmark$`,
          ],
          answer: r`$k_{\text{eq}}=150\text{ N/m}$, $x_{\text{total}}=0{,}20\text{ m}$ ($x_1=0{,}15\text{ m}$ e $x_2=0{,}05\text{ m}$)`,
          takeaway: r`Em série, a mola de menor $k$ sofre a maior deformação ($x=F/k$).`,
        },
      ],
    },
    {
      id: "centripeta",
      title: "Força centrípeta: não é uma força nova",
      blocks: [
        {
          type: "text",
          text: r`Para um carro fazer uma curva ou uma pedra girar num barbante, a direção da velocidade muda o tempo todo — logo existe uma **aceleração centrípeta** ($a_c = v^2/R = \omega^2 R$) apontando para o centro da trajetória. Pela 2ª lei de Newton, precisa haver uma força resultante apontando para o centro.`,
        },
        {
          type: "intuition",
          title: "Por que você sente ser 'jogado para fora' na curva?",
          text: r`Não existe nenhuma força real te empurrando para fora! Pela 1ª lei (inércia), seu corpo quer continuar em linha reta. Quando o carro vira para a esquerda, é a porta ou o banco à sua direita que te empurra **para dentro da curva** para obrigar seu corpo a curvar junto. A chamada "força centrífuga" só aparece como sensação quando observamos de dentro do carro (um referencial não inercial).`,
        },
        {
          type: "formula",
          title: "Dinâmica do movimento circular",
          text: r`$$\sum F_{\text{para o centro}} = \frac{mv^2}{R} = m\omega^2 R$$ onde $R$ é o raio da curva, $v$ é a rapidez linear e $\omega = v/R$ é a velocidade angular (em $\text{rad/s}$).`,
        },
        {
          type: "warning",
          text: r`**Nunca desenhe uma seta chamada "$F_c$"** no diagrama de corpo livre! "Força centrípeta" não é uma força extra que surge do nada — é apenas o **papel** desempenhado pelas forças reais (atrito, normal, tração ou peso) que apontam para o centro. Desenhar $F_c$ junto com elas é contar a mesma força duas vezes.`,
        },
        {
          type: "recipe",
          title: "Como resolver qualquer problema de curva ou loop",
          steps: [
            r`Desenhe no DCL **apenas as forças reais** (peso, normal, tração, atrito).`,
            r`Localize onde fica o **centro da curva** naquele instante e adote o sentido **para o centro** como positivo na direção radial.`,
            r`Monte a 2ª lei radial: $(\text{forças para o centro}) - (\text{forças para fora}) = \dfrac{mv^2}{R}$.`,
            r`Se o problema pedir velocidade mínima ou máxima antes de descolar/soltar, use a condição limite **$N=0$** (ou **$T=0$**).`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Curva plana:** peso e normal são verticais e se cancelam; só o **atrito estático** aponta para o centro: $\mu_e mg \ge \dfrac{mv^2}{R} \implies v_{\text{máx}}=\sqrt{\mu_e g R}$.`,
            r`**Curva inclinada sem atrito:** a normal inclinada tem componente vertical ($N\cos\theta = mg$) e componente horizontal centrípeta ($N\sin\theta = mv^2/R$), dando $\tan\theta = \dfrac{v^2}{gR}$.`,
            r`**Topo de um loop (por dentro):** o centro está abaixo, logo peso e normal apontam ambos para baixo (para o centro): $mg + N = \dfrac{mv^2}{R}$. No limite de não cair ($N=0$), $v_{\text{mín}}=\sqrt{gR}$.`,
            r`**Topo de uma lombada (por fora):** o centro está abaixo, mas a normal aponta para cima (para fora do centro): $mg - N = \dfrac{mv^2}{R}$. Quanto mais rápido, menor fica $N$ (o carro "fica leve").`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Velocidade máxima numa curva plana",
          open: true,
          statement: r`Um carro entra em uma curva horizontal plana de raio $R=50\text{ m}$ onde o coeficiente de atrito estático entre os pneus e o asfalto é $\mu_e=0{,}8$ ($g=10\text{ m/s}^2$). Qual é a maior velocidade com que ele consegue contornar a curva sem derrapar?`,
          understand: r`Quem faz o carro curvar na pista plana é o atrito estático lateral dos pneus (sem derrapar, os pneus não deslizam para fora). Igualamos a força centrípeta exigida pela curva ao atrito estático máximo disponível.`,
          steps: [
            r`**Equilíbrio vertical:** não há movimento vertical, então $N = mg$.`,
            r`**Identifique quem faz a centrípeta:** na horizontal, apenas o atrito estático aponta para o centro da curva: $f_e = \dfrac{mv^2}{R}$.`,
            r`**Aplique o limite estático ($f_e \le \mu_e N$):** na velocidade máxima, o atrito atinge o teto $\mu_e mg$: $$\mu_e mg = \frac{mv_{\text{máx}}^2}{R}.$$`,
            r`**Cancele a massa $m$ e isole $v_{\text{máx}}$:** $$v_{\text{máx}} = \sqrt{\mu_e g R} = \sqrt{0{,}8\cdot 10\cdot 50} = \sqrt{400} = 20\text{ m/s}.$$`,
          ],
          answer: r`$20\text{ m/s}$ ($72\text{ km/h}$)`,
          takeaway: r`Na curva plana, a massa cancela: um caminhão e uma bicicleta têm o mesmo limite teórico de velocidade com os mesmos pneus.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Passando pelo topo de um loop",
          open: true,
          statement: r`Um carrinho de $m=50\text{ kg}$ passa pelo ponto mais alto de um loop circular vertical de raio $R=3{,}6\text{ m}$ ($g=10\text{ m/s}^2$). (a) Qual a velocidade mínima para ele não perder contato com o trilho? (b) Se ele passar lá em cima a $12\text{ m/s}$, qual será a força normal do trilho?`,
          understand: r`No ponto mais alto do loop, o centro do círculo está logo **abaixo** do carrinho. Tanto o peso $mg$ quanto a normal do trilho $N$ (que empurra para baixo) apontam para o centro!`,
          steps: [
            r`**Monte a equação radial no topo:** somando as forças para o centro (para baixo): $$mg + N = \frac{mv^2}{R}.$$`,
            r`**Item (a) — Velocidade mínima:** no limite de perder contato, o trilho para de apertar o carrinho, ou seja, $N=0$. Só o peso sobra para fazer a curva: $$mg = \frac{mv_{\text{mín}}^2}{R} \implies v_{\text{mín}} = \sqrt{gR} = \sqrt{10\cdot 3{,}6} = \sqrt{36} = 6\text{ m/s}.$$`,
            r`**Item (b) — Normal a $12\text{ m/s}$:** substituindo $m=50\text{ kg}$, $v=12\text{ m/s}$ e $R=3{,}6\text{ m}$ na equação radial: $$50\cdot 10 + N = \frac{50\cdot 12^2}{3{,}6} \implies 500 + N = \frac{50\cdot 144}{3{,}6} = 50\cdot 40 = 2000\text{ N}.$$`,
            r`**Isole $N$:** $$N = 2000 - 500 = 1500\text{ N}.$$`,
          ],
          answer: r`(a) $v_{\text{mín}}=6\text{ m/s}$; (b) $N=1500\text{ N}$`,
          pitfalls: [
            r`Colocar sinais opostos em $mg$ e $N$ no topo do loop: por dentro do trilho, o teto só pode empurrar para **baixo**, no mesmo sentido do peso.`,
          ],
          takeaway: r`No topo do loop: $mg+N=mv^2/R$. No limite de cair: $N=0 \implies v_{\text{mín}}=\sqrt{gR}$.`,
        },
        {
          type: "checkpoint",
          question: r`Quando um carro passa rapidamente pelo alto de uma lombada convexa (curvatura com o centro **abaixo** da pista), como a força normal $N$ da pista no carro se compara ao peso $mg$?`,
          options: [
            {
              label: r`$N > mg$, porque o carro aperta mais o chão`,
              feedback: r`Isso acontece no fundo de uma depressão (onde o centro está acima). No alto de uma lombada, você sente o estômago "subir" justamente porque a normal diminui.`,
            },
            {
              label: r`$N < mg$, porque parte do peso é usada como resultante centrípeta`,
              correct: true,
              feedback: r`Exato! Como o centro fica abaixo, $mg - N = mv^2/R \implies N = mg - mv^2/R < mg$. Se $v$ passar de $\sqrt{gR}$, $N$ zera e o carro salta!`,
            },
            {
              label: r`$N = mg$, porque a pista é horizontal bem no topo`,
              feedback: r`Mesmo que a tangente no topo seja horizontal, a trajetória é curva — logo há aceleração centrípeta para baixo e a resultante não pode ser zero.`,
            },
          ],
        },
      ],
    },
    {
      id: "arraste",
      title: "Arraste: o ar também freia",
      blocks: [
        {
          type: "text",
          text: r`No vácuo, todos os corpos caem com a mesma aceleração $g$. Mas, na atmosfera, o ar exerce uma **força de arraste** (resistência do fluido) contrária à velocidade, que **aumenta conforme o objeto ganha rapidez**. Um paraquedista começa caindo com aceleração $g$; à medida que $v$ cresce, o arraste para cima aumenta até **igualar o peso**. Nesse instante, a resultante zera e ele passa a cair com velocidade constante: a **velocidade terminal**.`,
        },
        {
          type: "formula",
          title: "Força de arraste e velocidade terminal",
          text: r`$$\text{Altas velocidades (quadrático): } D = \frac{1}{2}C\rho A v^2 \implies v_t = \sqrt{\frac{2mg}{C\rho A}}$$ $$\text{Baixas velocidades ou fluido viscoso (linear): } F = bv \implies v_t = \frac{mg}{b}$$ onde $C$ é o coeficiente de arraste (depende do formato), $\rho$ é a densidade do fluido e $A$ é a área frontal.`,
        },
        {
          type: "intuition",
          title: "Por que o paraquedas salva e uma formiga não se machuca ao cair",
          text: r`Abrir o paraquedas multiplica a área frontal $A$ por dezenas de vezes, fazendo $v_t = \sqrt{2mg/(C\rho A)}$ despencar de uns $200\text{ km/h}$ para cerca de $20\text{ km/h}$. E é também pela razão massa/área que uma folha de papel aberta cai devagar enquanto amassada cai rápido — e que uma formiga tem $v_t$ tão baixa que sobrevive a quedas de qualquer altura.`,
        },
        {
          type: "checkpoint",
          question: r`Quando um objeto em queda no ar atinge sua velocidade terminal, quanto valem a força resultante e a aceleração dele?`,
          options: [
            {
              label: r`Resultante zero e aceleração zero`,
              correct: true,
              feedback: r`Isso mesmo! Velocidade terminal significa velocidade constante ($\sum F=0$): o arraste para cima equilibra exatamente o peso para baixo.`,
            },
            {
              label: r`Resultante igual ao peso e aceleração igual a $g$`,
              feedback: r`Isso só ocorre no instante inicial da queda, quando $v=0$ e o arraste ainda é nulo.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Mola de $k=200$ N/m esticada $0{,}1$ m. Força?`, r`$F=kx$ (em módulo).`, [r`$F=200\cdot0{,}1=20$ N, puxando de volta.`], r`$20$ N`, {
        takeaway: r`Força elástica: $k$ vezes a deformação.`,
      }),
      exm(r`Duas molas de $100$ N/m em paralelo. $k_{eq}$?`, r`Paralelo: mesma deformação, forças somam.`, [r`$k_{eq}=100+100=200$ N/m.`], r`$200$ N/m`, {
        takeaway: r`Paralelo: $k_{eq}=k_1+k_2$ (mais dura).`,
      }),
      exm(r`Mesmas molas em série.`, r`Série: mesma força, deformações somam.`, [r`$\frac1{k_{eq}}=\frac1{100}+\frac1{100}=\frac2{100}\Rightarrow k_{eq}=50$ N/m.`], r`$50$ N/m`, {
        takeaway: r`Duas molas iguais em série: metade do $k$.`,
      }),
      exm(r`Pedra de $0{,}5$ kg girando a $4$ m/s em raio $1$ m. Força centrípeta?`, r`$F=mv^2/R$.`, [r`$F=\frac{0{,}5\cdot16}{1}=8$ N.`], r`$8$ N`, {
        takeaway: r`Resultante para o centro: $mv^2/R$.`,
      }),
      exm(r`Numa curva plana, que força faz o papel de centrípeta no carro?`, r`Qual força horizontal age no carro?`, [r`Peso e normal são verticais. A única força horizontal é a do chão nos pneus: o atrito estático, apontando para o centro.`], r`O atrito estático`, {
        pitfalls: [r`Dizer "a força centrípeta": ela é um papel, não uma força a mais.`],
        takeaway: r`Pergunte sempre: qual força real aponta para o centro?`,
      }),
    ],
    [
      exm(r`Massa de $2$ kg pendurada estica uma mola $5$ cm ($g=10$). Constante?`, r`Equilíbrio: $kx=mg$.`, [r`$k\cdot0{,}05=20\Rightarrow k=400$ N/m.`], r`$400$ N/m`, {
        pitfalls: [r`Usar $x=5$ em vez de $0{,}05$ m.`],
        takeaway: r`Pendurada em repouso: $kx=mg$. Passe para metros.`,
      }),
      exm(r`Velocidade mínima no topo de um loop de raio $2{,}5$ m ($g=10$).`, r`No limite, a normal some e só o peso faz a centrípeta.`, [r`$mg+N=\frac{mv^2}R$, com $N=0$: $v^2=gR=25$.`, r`$v_{min}=5$ m/s.`], r`$5$ m/s`, {
        takeaway: r`Topo de círculo vertical: $v_{min}=\sqrt{gR}$.`,
      }),
      exm(r`Curva inclinada sem atrito, raio $100$ m, para $20$ m/s ($g=10$). Ângulo?`, r`$N\cos\theta=mg$ e $N\sin\theta=\frac{mv^2}R$.`, [r`Dividindo: $\tan\theta=\frac{v^2}{gR}=\frac{400}{1000}=0{,}4$.`, r`$\theta\approx21{,}8°$.`], r`$\approx21{,}8°$`, {
        takeaway: r`Curva inclinada ideal: $\tan\theta=\frac{v^2}{gR}$.`,
      }),
      exm(r`Carro de $1000$ kg passa a $10$ m/s no topo de uma lombada de raio $20$ m ($g=10$). Normal?`, r`O centro está embaixo: $mg-N=mv^2/R$.`, [r`$\frac{mv^2}R=\frac{1000\cdot100}{20}=5000$ N.`, r`$N=10\,000-5000=5000$ N: metade do peso.`], r`$5000$ N`, {
        takeaway: r`No alto de uma lombada, a normal fica menor que o peso.`,
      }),
      exm(r`Velocidade máxima no topo da lombada antes de perder contato.`, r`Perder contato: $N=0$.`, [r`$mg=\frac{mv^2}R\Rightarrow v=\sqrt{gR}=\sqrt{200}\approx14{,}1$ m/s.`], r`$\approx14{,}1$ m/s`, {
        takeaway: r`"Perder contato" ou "na iminência de sair" $\Rightarrow N=0$.`,
      }),
    ],
    [
      exm(r`Balde com água girando num círculo vertical de raio $1$ m. Menor velocidade no alto sem derramar ($g=10$)?`, r`Mesmo critério do loop: no limite, só o peso faz a centrípeta.`, [r`$v_{min}=\sqrt{gR}=\sqrt{10}\approx3{,}16$ m/s.`], r`$\approx3{,}16$ m/s`, {
        understand: r`A água não cai porque o balde "puxa" a curva mais depressa do que a gravidade a derrubaria.`,
        takeaway: r`Círculo vertical: o topo é o ponto crítico.`,
      }),
      exm(r`Pedra de $0{,}2$ kg num fio de $0{,}5$ m girando num círculo vertical a $5$ m/s no ponto mais baixo ($g=10$). Tração ali?`, r`No ponto mais baixo, o centro está acima: $T-mg=mv^2/R$.`, [r`$\frac{mv^2}R=\frac{0{,}2\cdot25}{0{,}5}=10$ N.`, r`$T=mg+10=2+10=12$ N.`], r`$12$ N`, {
        pitfalls: [r`Fazer $T=mv^2/R$, esquecendo o peso.`],
        takeaway: r`Embaixo: $T=mg+\frac{mv^2}R$ (é onde o fio mais sofre).`,
      }),
      exm(r`Paraquedista de $80$ kg com $C\rho A/2=0{,}25$ kg/m ($g=10$). Velocidade terminal?`, r`Terminal: arraste $=$ peso.`, [r`$0{,}25v^2=800\Rightarrow v^2=3200$.`, r`$v_t\approx56{,}6$ m/s (uns $200$ km/h).`], r`$\approx56{,}6$ m/s`, {
        takeaway: r`Velocidade terminal: $\sum F=0$.`,
      }),
      exm(r`Rotor de parque (cilindro de raio $2$ m gira e o piso cai). Com $\mu_e=0{,}5$, qual a menor rotação ($g=10$)?`, r`A parede empurra para o centro (normal); o atrito segura o peso.`, [r`Normal: $N=m\omega^2R$ (é a centrípeta).`, r`Atrito segura o peso: $\mu_eN\ge mg\Rightarrow\mu_em\omega^2R=mg$.`, r`$\omega^2=\frac{g}{\mu_eR}=\frac{10}{1}=10\Rightarrow\omega\approx3{,}16$ rad/s $\approx30$ rpm.`], r`$\omega\approx3{,}16$ rad/s ($\approx30$ rpm)`, {
        takeaway: r`Aqui a normal é horizontal e faz a centrípeta; o atrito é vertical.`,
      }),
      exm(r`Velocidade de um satélite em órbita circular baixa ($R=6{,}4\times10^6$ m, $g=9{,}8$).`, r`A gravidade é a centrípeta: $mg=\frac{mv^2}R$.`, [r`$v=\sqrt{gR}=\sqrt{9{,}8\cdot6{,}4\times10^6}\approx7{,}9\times10^3$ m/s.`], r`$\approx7{,}9$ km/s`, {
        understand: r`Um satélite está "caindo" o tempo todo, mas vai tão rápido de lado que a Terra curva embaixo dele.`,
        takeaway: r`Órbita: o peso é a centrípeta.`,
      }),
    ],
    [
      exm(r`Curva inclinada de $\theta$ com atrito $\mu$: velocidade máxima.`, r`Na velocidade máxima, o carro tende a escapar para cima: atrito para baixo do plano.`, [r`Vertical: $N\cos\theta-\mu N\sin\theta=mg$.`, r`Horizontal (centro): $N\sin\theta+\mu N\cos\theta=\frac{mv^2}R$.`, r`Dividindo: $\frac{v^2}{gR}=\frac{\sin\theta+\mu\cos\theta}{\cos\theta-\mu\sin\theta}$.`], r`$v_{max}=\sqrt{gR\frac{\sin\theta+\mu\cos\theta}{\cos\theta-\mu\sin\theta}}$`, {
        takeaway: r`Na velocidade máxima o atrito aponta para baixo do plano; na mínima, para cima.`,
      }),
      exm(r`Corpo cai com arraste linear $bv$. Ache $v(t)$ partindo do repouso.`, r`$m\dot v=mg-bv$: separe variáveis.`, [r`$\frac{dv}{g-\frac bmv}=dt$.`, r`Integrando de $0$: $-\frac mb\ln\left(1-\frac{bv}{mg}\right)=t$.`, r`$v=\frac{mg}{b}\left(1-e^{-bt/m}\right)$: tende a $v_t=\frac{mg}b$.`], r`$v=\frac{mg}{b}(1-e^{-bt/m})$`, {
        takeaway: r`Arraste linear: aproximação exponencial da velocidade terminal.`,
      }),
      exm(r`Massa numa mesa girando (sem atrito) presa por fio que passa por um furo no centro e segura uma massa $M$ pendurada. Velocidade da massa $m$ em órbita de raio $r$?`, r`A massa pendurada está parada: $T=Mg$. Essa tração é a centrípeta de $m$.`, [r`$M$ em equilíbrio: $T=Mg$.`, r`$m$ em órbita: $T=\frac{mv^2}r$.`, r`$v=\sqrt{\frac{Mgr}{m}}$.`], r`$v=\sqrt{Mgr/m}$`, {
        takeaway: r`O fio liga os dois corpos pela mesma tração.`,
      }),
      exm(r`Mola de $k$ e comprimento natural $L_0$ com massa $m$ girando a $\omega$ numa mesa lisa. Raio da órbita?`, r`A força da mola é a centrípeta: $k(R-L_0)=m\omega^2R$.`, [r`Deformação: $R-L_0$. Força: $k(R-L_0)$, para o centro.`, r`$k(R-L_0)=m\omega^2R\Rightarrow R(k-m\omega^2)=kL_0$.`], r`$R=\frac{kL_0}{k-m\omega^2}$ (exige $\omega^2<k/m$)`, {
        pitfalls: [r`Usar $kR$: a força depende da deformação, não do comprimento.`],
        takeaway: r`A mola estica até a força dela fornecer exatamente a centrípeta.`,
      }),
      exm(r`Por que, numa curva, sentimos ser jogados para fora?`, r`Pense no referencial da rua (inercial).`, [r`Do chão: seu corpo tende a seguir reto (inércia). O carro curva e a porta ou o banco te empurram para dentro.`, r`Do carro (não inercial): parece que uma força te joga para fora, a "centrífuga".`], r`É a inércia; a "centrífuga" só existe no referencial do carro`, {
        takeaway: r`No referencial inercial, só há forças para o centro.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1EnergiaCineticaPotencial: Lesson = {
  slug: "energia-cinetica-e-potencial",
  title: "Energia Cinética e Potencial",
  summary: "Energia cinética, energia potencial gravitacional e elástica, unidades e ordens de grandeza.",
  goals: [
    "Calcular energia cinética e potencial",
    "Escolher o nível de referência para a potencial gravitacional",
    "Relacionar variação de energia com mudanças de velocidade e altura",
  ],
  sections: [
    {
      id: "por-que",
      title: "Por que falar de energia",
      blocks: [
        {
          type: "text",
          text: r`Com as leis de Newton, você precisa acompanhar a força e a aceleração instante a instante. Mas pense num carrinho descendo um tobogã cheio de curvas: a inclinação — e portanto a força normal e a aceleração — muda em cada metro da pista!`,
        },
        {
          type: "intuition",
          title: "Energia como contabilidade escalar",
          text: r`A energia resolve esse impasse mudando o jeito de olhar para o problema: em vez de seguir cada curva do caminho usando vetores, você faz uma **contabilidade numérica** comparando apenas o estado **inicial** e o **final**. Como energia é um **escalar** (só um número, sem direção nem setas), a conta fica muito mais curta.`,
        },
      ],
    },
    {
      id: "energias",
      title: "As três energias mecânicas",
      blocks: [
        {
          type: "formula",
          title: "Energia cinética, gravitacional e elástica",
          text: r`$$K = \frac{1}{2}mv^2,\qquad U_g = mgh,\qquad U_e = \frac{1}{2}kx^2$$ onde $m$ é a massa ($\text{kg}$), $v$ é a rapidez ($\text{m/s}$), $h$ é a altura em relação a um nível de referência ($\text{m}$), $k$ é a constante elástica ($\text{N/m}$) e $x$ é a deformação da mola ($\text{m}$). Unidade no SI: **joule** ($1\text{ J} = 1\text{ N}\cdot\text{m} = 1\text{ kg}\cdot\text{m}^2/\text{s}^2$).`,
        },
        {
          type: "list",
          items: [
            r`**Energia cinética ($K$):** é a energia associada ao movimento. Como $m>0$ e $v^2\ge 0$, ela **nunca é negativa**, e só depende do **módulo** da velocidade (virar a esquina sem mudar o velocímetro não muda $K$).`,
            r`**Energia potencial gravitacional ($U_g$):** é a energia armazenada pela posição num campo gravitacional. Erguer um objeto exige esforço que fica "guardado" como potencial para acelerar o objeto na descida.`,
            r`**Energia potencial elástica ($U_e$):** é a energia armazenada numa mola deformada. Tanto faz esticar ($x>0$) ou comprimir ($x<0$): como $x$ vai ao quadrado, $U_e$ é sempre positiva ou zero.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que dobrar a velocidade quadruplica o perigo",
          text: r`Repare no expoente de $v$ em $K=\frac{1}{2}mv^2$: a energia cinética cresce com o **quadrado** da velocidade. Dobrar a velocidade ($2v$) multiplica a energia por $2^2 = 4$; triplicar ($3v$) multiplica por $9$. É por isso que um carro a $80\text{ km/h}$ tem **$4$ vezes** mais energia para dissipar nos freios (e precisa de uma distância de frenagem cerca de $4$ vezes maior) do que a $40\text{ km/h}$.`,
        },
        {
          type: "compare",
          title: "O que muda se você trocar o nível de referência h = 0?",
          left: {
            label: "Depende da escolha",
            tone: "neutral",
            items: [
              r`O valor absoluto de $U_g = mgh$ num ponto específico.`,
              r`O sinal de $U_g$: se um objeto está **abaixo** do nível escolhido ($h<0$), sua $U_g$ é negativa — e não há nenhum problema nisso!`,
            ],
          },
          right: {
            label: "NUNCA muda",
            tone: "good",
            items: [
              r`A **variação** $\Delta U_g = mg(h_f - h_i)$ entre dois pontos.`,
              r`Velocidades, alturas relativas e qualquer previsão física do problema.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Dica prática e uma armadilha algébrica:** escolha $h=0$ sempre no **ponto mais baixo** do exercício para evitar números negativos. E na mola, **nunca** calcule a variação como $\frac{1}{2}k(x_f-x_i)^2$: o correto é a diferença dos quadrados, $\Delta U_e = \frac{1}{2}k(x_f^2 - x_i^2)$!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Energia cinética e altura equivalente",
          open: true,
          statement: r`Um carro de $1000\text{ kg}$ trafega a $72\text{ km/h}$ ($g=10\text{ m/s}^2$). Calcule sua energia cinética e descubra de que altura ele teria que cair, a partir do repouso, para armazenar essa mesma quantidade de energia.`,
          understand: r`Primeiro precisamos passar a velocidade de $\text{km/h}$ para o SI ($\text{m/s}$) dividindo por $3{,}6$. Depois aplicamos $K=\frac{1}{2}mv^2$ e igualamos o resultado a $mgh$.`,
          steps: [
            r`**Converta a velocidade para $\text{m/s}$:** $$v = \frac{72}{3{,}6} = 20\text{ m/s}.$$`,
            r`**Calcule a energia cinética:** $$K = \frac{1}{2}mv^2 = \frac{1}{2}\cdot 1000\cdot 20^2 = 500\cdot 400 = 200\,000\text{ J} = 200\text{ kJ}.$$`,
            r`**Ache a altura equivalente ($U_g = K$):** $$mgh = 200\,000 \implies 1000\cdot 10\cdot h = 200\,000 \implies h = \frac{200\,000}{10\,000} = 20\text{ m}.$$`,
          ],
          answer: r`$K = 200\text{ kJ}$, equivalente a uma queda de $20\text{ m}$ (cerca de $7$ andares)`,
          pitfalls: [
            r`Jogar $v=72$ direto na fórmula sem converter para $\text{m/s}$ — isso daria um erro de $3{,}6^2 \approx 13$ vezes!`,
          ],
          takeaway: r`Sempre converta $\text{km/h} \to \text{m/s}$ ($\div 3{,}6$) e $\text{g} \to \text{kg}$ antes de calcular joules.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Variação da energia elástica",
          open: true,
          statement: r`Uma mola de constante $k=200\text{ N/m}$ já está esticada em $x_i=0{,}1\text{ m}$. Quanto de energia elástica extra você armazena nela ao esticá-la até $x_f=0{,}3\text{ m}$?`,
          understand: r`Como $U_e=\frac{1}{2}kx^2$ não é linear em $x$, esticar os segundos $0{,}2\text{ m}$ custa muito mais energia do que esticar os primeiros $0{,}2\text{ m}$ (pois a mola já está puxando forte). Calculamos $U_e$ em cada posição e subtraímos.`,
          steps: [
            r`**Energia na posição inicial ($x_i=0{,}1\text{ m}$):** $$U_{e,i} = \frac{1}{2}\cdot 200\cdot (0{,}1)^2 = 100\cdot 0{,}01 = 1\text{ J}.$$`,
            r`**Energia na posição final ($x_f=0{,}3\text{ m}$):** $$U_{e,f} = \frac{1}{2}\cdot 200\cdot (0{,}3)^2 = 100\cdot 0{,}09 = 9\text{ J}.$$`,
            r`**Calcule a variação:** $$\Delta U_e = U_{e,f} - U_{e,i} = 9 - 1 = 8\text{ J}.$$`,
          ],
          answer: r`$8\text{ J}$`,
          pitfalls: [
            r`Fazer $\frac{1}{2}k(0{,}3 - 0{,}1)^2 = 100\cdot 0{,}04 = 4\text{ J}$: a variação é $\frac{1}{2}k(x_f^2 - x_i^2)$, nunca $\frac{1}{2}k(\Delta x)^2$!`,
          ],
          takeaway: r`Na variação de $K$ ou de $U_e$, subtraia os valores já elevados ao quadrado: $x_f^2 - x_i^2$.`,
        },
        {
          type: "checkpoint",
          question: r`Você calcula a variação de energia potencial gravitacional $\Delta U_g$ de uma caixa ao ser erguida do chão ($0\text{ m}$) até uma prateleira a $2\text{ m}$. Se você mudar o nível $h=0$ do chão para o teto (a $3\text{ m}$ do chão), o que acontece com $\Delta U_g$?`,
          options: [
            {
              label: r`Fica negativa, porque agora o chão e a prateleira têm alturas negativas`,
              feedback: r`As alturas $h_i=-3\text{ m}$ e $h_f=-1\text{ m}$ ficam negativas, mas a variação é $h_f - h_i = (-1) - (-3) = +2\text{ m}$, que continua positiva!`,
            },
            {
              label: r`Não muda nada: continua valendo $+mg\cdot 2\text{ m}$`,
              correct: true,
              feedback: r`Exato! Trocar o zero soma uma constante igual a $U_i$ e $U_f$, então a diferença $\Delta U_g = U_f - U_i$ é sempre idêntica.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$K$ de $2$ kg a $3$ m/s.`, r`$K=\frac12mv^2$.`, [r`$K=\frac12\cdot2\cdot3^2=9$ J.`], r`$9$ J`, {
        pitfalls: [r`Esquecer de elevar $v$ ao quadrado.`],
        takeaway: r`$K=\frac12mv^2$, com $v$ em m/s.`,
      }),
      exm(r`$U_g$ de $5$ kg a $10$ m de altura ($g=10$).`, r`$U_g=mgh$, com o chão como referência.`, [r`$U_g=5\cdot10\cdot10=500$ J.`], r`$500$ J`, {
        takeaway: r`$U_g=mgh$ em relação ao nível escolhido como zero.`,
      }),
      exm(r`Mola de $k=400$ N/m comprimida $0{,}1$ m. Energia?`, r`$U_e=\frac12kx^2$.`, [r`$U_e=\frac12\cdot400\cdot0{,}01=2$ J.`], r`$2$ J`, {
        takeaway: r`Comprimida ou esticada, a energia é positiva.`,
      }),
      exm(r`Se a velocidade triplica, a energia cinética fica quantas vezes maior?`, r`$K\propto v^2$.`, [r`$K'=\frac12m(3v)^2=9\cdot\frac12mv^2$.`], r`$9$ vezes`, {
        takeaway: r`Multiplicou $v$ por $n$: $K$ fica $n^2$ vezes maior.`,
      }),
      exm(r`Energia potencial pode ser negativa?`, r`Depende de onde você pôs o zero.`, [r`Com o zero no alto de uma mesa, um objeto no chão tem $h<0$ e $U_g=mgh<0$.`, r`Não há problema: só as variações importam.`], r`Sim, depende do nível de referência`, {
        takeaway: r`O sinal de $U$ é convenção; o de $\Delta U$, não.`,
      }),
    ],
    [
      exm(r`Corpo com $K=50$ J e $m=4$ kg. Velocidade?`, r`Isole $v$: $v=\sqrt{2K/m}$.`, [r`$v=\sqrt{\frac{2\cdot50}{4}}=\sqrt{25}=5$ m/s.`], r`$5$ m/s`, {
        takeaway: r`$v=\sqrt{2K/m}$.`,
      }),
      exm(r`Variação de $U_g$ ao subir $3$ andares ($9$ m) uma pessoa de $70$ kg ($g=10$).`, r`$\Delta U=mg\Delta h$.`, [r`$\Delta U=70\cdot10\cdot9=6300$ J.`], r`$6300$ J`, {
        takeaway: r`Só o desnível importa, não o caminho (escada ou elevador).`,
      }),
      exm(r`Energia para esticar uma mola de $0{,}1$ m para $0{,}2$ m ($k=100$ N/m).`, r`Diferença de $\frac12kx^2$ entre as duas deformações.`, [r`$U(0{,}2)=50\cdot0{,}04=2$ J; $U(0{,}1)=50\cdot0{,}01=0{,}5$ J.`, r`$\Delta U=1{,}5$ J.`], r`$1{,}5$ J`, {
        pitfalls: [r`Usar $\frac12k(0{,}1)^2$ (o acréscimo ao quadrado): $x^2$ não é linear.`],
        takeaway: r`$\Delta U_e=\frac12k(x_f^2-x_i^2)$.`,
      }),
      exm(r`Bala de $10$ g a $400$ m/s e bola de $0{,}5$ kg a $20$ m/s: qual tem mais energia?`, r`Calcule as duas, com a massa em kg.`, [r`Bala: $\frac12\cdot0{,}01\cdot160\,000=800$ J.`, r`Bola: $\frac12\cdot0{,}5\cdot400=100$ J.`], r`A bala ($800$ J)`, {
        pitfalls: [r`Usar $10$ em vez de $0{,}01$ kg.`],
        takeaway: r`A velocidade, ao quadrado, pesa mais que a massa.`,
      }),
      exm(r`Quanto vale $1$ kWh em joules?`, r`$1$ kW $=1000$ J/s; $1$ h $=3600$ s.`, [r`$1000\cdot3600=3{,}6\times10^6$ J.`], r`$3{,}6$ MJ`, {
        takeaway: r`kWh é energia (potência $\times$ tempo), não potência.`,
      }),
    ],
    [
      exm(r`Mola de $k=200$ N/m tem $4$ J. Deformação?`, r`$x=\sqrt{2U/k}$.`, [r`$x=\sqrt{\frac{2\cdot4}{200}}=\sqrt{0{,}04}=0{,}2$ m.`], r`$0{,}2$ m`, {
        takeaway: r`$x=\sqrt{2U/k}$.`,
      }),
      exm(r`Duas molas em série ($k_1=100$, $k_2=300$ N/m) puxadas com $30$ N. Energia total armazenada?`, r`Em série, a força é a mesma nas duas; $U=\frac{F^2}{2k}$.`, [r`Com $x=F/k$: $U=\frac12k\frac{F^2}{k^2}=\frac{F^2}{2k}$.`, r`$U_1=\frac{900}{200}=4{,}5$ J; $U_2=\frac{900}{600}=1{,}5$ J.`, r`Total: $6$ J.`], r`$6$ J`, {
        takeaway: r`Mesma força: a mola mais mole guarda mais energia.`,
      }),
      exm(r`Energia potencial de uma corrente de $2$ m e $4$ kg pendurada verticalmente a partir do chão (ponta de baixo no chão, $g=10$).`, r`Use a altura do centro de massa.`, [r`Corrente uniforme: centro de massa no meio, a $1$ m.`, r`$U=mgh_{cm}=4\cdot10\cdot1=40$ J.`], r`$40$ J`, {
        pitfalls: [r`Usar $h=2$ m (a ponta de cima).`],
        takeaway: r`Corpo extenso: $U_g=mgh_{cm}$.`,
      }),
      exm(r`Um carro a $36$ km/h e outro a $72$ km/h com a mesma massa. Razão das energias?`, r`A velocidade dobra.`, [r`$\frac{K_2}{K_1}=\left(\frac{72}{36}\right)^2=4$.`], r`O segundo tem $4$ vezes mais`, {
        takeaway: r`Razões dispensam converter unidades.`,
      }),
      exm(r`Energia cinética de translação da Terra ($6\times10^{24}$ kg, $30$ km/s).`, r`$K=\frac12mv^2$, com $v=3\times10^4$ m/s.`, [r`$v^2=9\times10^8$.`, r`$K=0{,}5\cdot6\times10^{24}\cdot9\times10^8=2{,}7\times10^{33}$ J.`], r`$2{,}7\times10^{33}$ J`, {
        takeaway: r`Em notação científica: multiplique mantissas, some expoentes.`,
      }),
    ],
    [
      exm(r`Mostre que $K=\frac{p^2}{2m}$, com $p=mv$.`, r`Substitua $v=p/m$.`, [r`$K=\frac12m\left(\frac pm\right)^2=\frac{p^2}{2m}$.`], r`$K=p^2/2m$`, {
        takeaway: r`$K=\frac{p^2}{2m}$ liga energia e momento (útil em colisões).`,
      }),
      exm(r`Potencial gravitacional exata: $U=-\frac{GMm}{r}$. Mostre que perto da superfície $\Delta U\approx mgh$.`, r`$r=R+h$ com $h\ll R$.`, [r`$\Delta U=U(R+h)-U(R)=GMm\left(\frac1R-\frac1{R+h}\right)=\frac{GMmh}{R(R+h)}$.`, r`Com $h\ll R$: $R+h\approx R$, então $\Delta U\approx\frac{GMm}{R^2}h=mgh$.`], r`$\Delta U\approx mgh$ com $g=GM/R^2$`, {
        takeaway: r`$mgh$ é a aproximação "perto da superfície" da gravitação.`,
      }),
      exm(r`Energia potencial de uma mola com massa pendurada em equilíbrio: mostre que, medindo $x$ a partir do equilíbrio, $U_{total}=\frac12kx^2+$ constante.`, r`Some elástica e gravitacional; use $kx_0=mg$.`, [r`Deformação total: $x_0+x$ (para baixo). $U=\frac12k(x_0+x)^2-mgx$.`, r`Expandindo: $\frac12kx_0^2+kx_0x+\frac12kx^2-mgx$; como $kx_0=mg$, os termos lineares se cancelam.`, r`$U=\frac12kx^2+\frac12kx_0^2$.`], r`$U=\frac12kx^2+\frac12kx_0^2$`, {
        takeaway: r`Mola vertical: medindo do equilíbrio, a gravidade "some" da energia.`,
      }),
      exm(r`Um corpo tem $K=100$ J; sua velocidade aumenta $10\%$. Nova energia?`, r`Velocidade vezes $1{,}1$: energia vezes $1{,}1^2$.`, [r`$K'=100\cdot1{,}21=121$ J (aumento de $21\%$).`], r`$121$ J`, {
        pitfalls: [r`Responder $110$ J.`],
        takeaway: r`Pequeno aumento em $v$ dá aumento de cerca do dobro em $K$.`,
      }),
      exm(r`Uma pessoa de $60$ kg sobe uma montanha de $1000$ m. Quantas calorias de energia potencial ganha? ($1$ cal $=4{,}18$ J, $g=10$)`, r`$mgh$ e converta.`, [r`$U=60\cdot10\cdot1000=6\times10^5$ J.`, r`$\frac{6\times10^5}{4{,}18}\approx1{,}44\times10^5$ cal $\approx144$ kcal.`], r`$\approx144$ kcal`, {
        takeaway: r`"Calorias" de comida são kcal: $1$ kcal $\approx4180$ J.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1ConservacaoEnergia: Lesson = {
  slug: "conservacao-de-energia",
  title: "Conservação de Energia",
  summary: "Conservação da energia mecânica, energia dissipada por atrito e potência.",
  goals: [
    "Aplicar a conservação da energia mecânica",
    "Incluir o trabalho do atrito como energia dissipada",
    "Calcular potência e rendimento",
  ],
  sections: [
    {
      id: "conservacao",
      title: "Energia mecânica se conserva (quando não há atrito)",
      blocks: [
        {
          type: "text",
          text: r`Quando uma bola rola em uma pista lisa (sem atrito nem resistência do ar), sua energia muda de forma o tempo todo: descendo, a altura vira rapidez (perde $U_g$ e ganha $K$); subindo, a rapidez vira altura (perde $K$ e ganha $U_g$). Mas a **soma** das duas permanece exatamente a mesma do começo ao fim.`,
        },
        {
          type: "intuition",
          title: "Dinheiro mudando de conta no mesmo banco",
          text: r`Imagine ter duas contas no mesmo banco: conta-corrente ($K$) e poupança ($U$). Se você transfere dinheiro de uma para a outra sem pagar nenhuma taxa externa (sem atrito), o seu **saldo total** ($E = K + U$) continua idêntico.`,
        },
        {
          type: "formula",
          title: "Conservação da energia mecânica",
          text: r`$$E = K + U \implies K_i + U_i = K_f + U_f$$ ou, abrindo todas as formas mecânicas: $$\frac{1}{2}mv_i^2 + mgh_i + \frac{1}{2}kx_i^2 = \frac{1}{2}mv_f^2 + mgh_f + \frac{1}{2}kx_f^2$$ Vale sempre que **apenas forças conservativas** (peso e força elástica) realizam trabalho.`,
        },
        {
          type: "text",
          text: r`Mas e a força normal da pista ou a tração do fio de um pêndulo? Elas podem existir à vontade sem estragar a conservação! Como apontam sempre **perpendicularmente ao movimento**, elas não aceleram nem freiam o corpo ao longo da trajetória — apenas mudam sua direção — e por isso **não transferem energia** ($W=0$). A grande vantagem é que o **formato do caminho não importa**: ao descer um desnível $h$ do repouso sem atrito, $v=\sqrt{2gh}$ vale numa queda livre, numa rampa reta ou num tobogã em espiral.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 4 passos para problemas de energia",
          steps: [
            r`**Escolha os dois instantes:** identifique um ponto inicial $i$ (onde você conhece os dados) e um ponto final $f$ (onde está o que você quer achar), além do nível $h=0$.`,
            r`**Cheque se há dissipação:** se não há atrito, arraste nem motor, use $E_i = E_f$. Se houver atrito, passe para a próxima seção ($E_i = E_f + E_{\text{dissipada}}$).`,
            r`**Liste cada termo em $i$ e em $f$:** pergunte-se em cada ponto: *"tem velocidade?"* ($K$), *"tem altura?"* ($U_g$), *"tem mola deformada?"* ($U_e$).`,
            r`**Iguale e resolva** para a incógnita.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Mola lançando bloco rampa acima",
          open: true,
          statement: r`Um bloco de massa $m=0{,}5\text{ kg}$ encosta em uma mola de constante $k=500\text{ N/m}$ comprimida de $x=0{,}2\text{ m}$ na base de uma rampa sem atrito ($g=10\text{ m/s}^2$). Ao soltar o sistema, qual é a altura máxima que o bloco atinge na rampa?`,
          understand: r`Não precisamos saber o ângulo da rampa! Como não há atrito, toda a energia potencial elástica inicialmente guardada na mola se converte em energia potencial gravitacional no ponto mais alto.`,
          steps: [
            r`**Defina os estados e o zero:** adotamos $h=0$ na base da rampa. No instante inicial ($i$), o bloco está parado ($v_i=0$), em $h_i=0$, com a mola comprimida de $x_i=0{,}2\text{ m}$. No ponto mais alto ($f$), o bloco para ($v_f=0$) e a mola já está solta e relaxada ($x_f=0$).`,
            r`**Calcule a energia mecânica inicial:** $$E_i = K_i + U_{g,i} + U_{e,i} = 0 + 0 + \frac{1}{2}kx_i^2 = \frac{1}{2}\cdot 500\cdot (0{,}2)^2 = 250\cdot 0{,}04 = 10\text{ J}.$$`,
            r`**Escreva a energia mecânica final:** $$E_f = K_f + U_{g,f} + U_{e,f} = 0 + mgh_{\text{máx}} + 0 = 0{,}5\cdot 10\cdot h_{\text{máx}} = 5h_{\text{máx}}.$$`,
            r`**Iguale $E_i = E_f$:** $$10 = 5h_{\text{máx}} \implies h_{\text{máx}} = 2\text{ m}.$$`,
          ],
          answer: r`$h_{\text{máx}} = 2\text{ m}$`,
          takeaway: r`Na altura máxima, a velocidade instantânea zera ($K_f=0$), mesmo sem sabermos a inclinação ou o formato da pista.`,
        },
        {
          type: "checkpoint",
          question: r`Uma criança desliza por um escorregador curvo perfeitamente liso (sem atrito). Por que a força normal exercida pelo escorregador não impede a conservação da energia mecânica?`,
          options: [
            {
              label: r`Porque a normal é sempre igual ao peso e cancela com ele`,
              feedback: r`Num escorregador curvo e inclinado, a normal **não** é igual ao peso! O motivo de ela não mudar a energia está no ângulo dela com o deslocamento.`,
            },
            {
              label: r`Porque a normal é sempre perpendicular ao deslocamento, logo não realiza trabalho`,
              correct: true,
              feedback: r`Isso! Uma força perpendicular à trajetória ($W = Nd\cos 90^\circ = 0$) apenas desvia o movimento, sem somar nem tirar energia mecânica.`,
            },
          ],
        },
      ],
    },
    {
      id: "atrito",
      title: "Com atrito: a energia não some, vira calor",
      blocks: [
        {
          type: "text",
          text: r`Se houver atrito ou resistência do ar, a energia mecânica $K+U$ **diminui** ao longo do movimento — mas a energia total do universo continua conservada: a parte que "sumiu" da mecânica foi convertida em **energia térmica** (o bloco e o chão esquentam).`,
        },
        {
          type: "formula",
          title: "Balanço energético com atrito",
          text: r`$$K_i + U_i = K_f + U_f + E_{\text{dissipada}},\qquad E_{\text{dissipada}} = |W_{\text{at}}| = f_c\,d$$ onde $f_c = \mu_c N$ é o atrito cinético constante ao longo de uma distância percorrida $d$.`,
        },
        {
          type: "compare",
          title: "Quando usar Energia vs. Leis de Newton?",
          left: {
            label: "Energia brilha quando pedem...",
            tone: "good",
            items: [
              r`Velocidade após descer ou subir um desnível.`,
              r`Altura máxima ou compressão máxima de uma mola.`,
              r`Distância percorrida até parar por atrito.`,
              r`Pistas curvas onde o ângulo varia.`,
            ],
          },
          right: {
            label: "Você ainda precisa de Newton/Cinemática para...",
            tone: "neutral",
            items: [
              r`Descobrir **quanto tempo** durou o percurso.`,
              r`Achar forças perpendiculares ao movimento, como a **normal** ou a **tração** num ponto específico.`,
              r`Resolver problemas combinados (ex.: loop = energia para achar $v$ + Newton para impor $N\ge 0$).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Descida lisa seguida de frenagem com atrito",
          open: true,
          statement: r`Um bloco é solto do repouso de uma altura $h=5\text{ m}$ em um tobogã sem atrito e, ao chegar à base horizontal, entra em um piso áspero com $\mu_c=0{,}5$ ($g=10\text{ m/s}^2$). Que distância $d$ ele percorre no piso horizontal até parar?`,
          understand: r`Podemos pular a etapa intermediária de calcular a velocidade na base do tobogã! Basta comparar diretamente o **início** (no alto, parado) com o **fim** (no chão, parado), contabilizando a energia dissipada pelo atrito no trecho plano.`,
          steps: [
            r`**Energia inicial (no alto do tobogã, $h=5\text{ m}$, $v_i=0$):** $$E_i = K_i + U_{g,i} = 0 + mgh = m\cdot 10\cdot 5 = 50m.$$`,
            r`**Energia final (parado no chão, $h=0$, $v_f=0$):** $$E_f = K_f + U_{g,f} = 0 + 0 = 0.$$`,
            r`**Energia dissipada pelo atrito no plano horizontal:** no piso horizontal, $N=mg$, então $f_c = \mu_c mg$. Ao longo da distância $d$: $$E_{\text{dissipada}} = f_c\,d = \mu_c mg\,d = 0{,}5\cdot m\cdot 10\cdot d = 5md.$$`,
            r`**Monte o balanço $E_i = E_f + E_{\text{dissipada}}$:** $$50m = 0 + 5md \implies d = \frac{50}{5} = 10\text{ m}.$$ Repare que a massa $m$ cancelou!`,
          ],
          answer: r`$d = 10\text{ m}$`,
          takeaway: r`No balanço de energia, você pode ligar o começo direto ao fim sem calcular velocidades intermediárias.`,
        },
      ],
    },
    {
      id: "potencia",
      title: "Potência: a rapidez com que a energia é transferida",
      blocks: [
        {
          type: "text",
          text: r`Subir três lances de escada andando ou correndo consome exatamente a **mesma variação de energia potencial** ($mgh$). A diferença é **em quanto tempo** você faz essa transferência. Quem entrega a mesma energia em menos tempo desenvolve maior **potência**.`,
        },
        {
          type: "formula",
          title: "Potência e rendimento",
          text: r`$$P_{\text{média}} = \frac{W}{\Delta t} = \frac{\Delta E}{\Delta t},\qquad P_{\text{instantânea}} = \vec F\cdot\vec v,\qquad \eta = \frac{P_{\text{útil}}}{P_{\text{total}}}$$ Unidade no SI: **watt** ($1\text{ W} = 1\text{ J/s}$). Conversão comum: $1\text{ cv} \approx 735\text{ W}$.`,
        },
        {
          type: "text",
          text: r`A relação $P = Fv$ (quando força e velocidade têm mesma direção) é muito útil para veículos: para manter velocidade constante $v$, o motor precisa fazer uma força igual às resistências (ar + rolamento) e entregar potência $P = F_{\text{resistência}}\cdot v$. Já o **rendimento** $\eta$ (sempre menor que $1$, ou $100\%$) mede que fração da potência consumida vira trabalho útil (o resto vira calor).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Bomba d'água com rendimento",
          open: true,
          statement: r`Uma bomba hidráulica eleva $600\text{ kg}$ de água a uma caixa a $10\text{ m}$ de altura em $1\text{ minuto}$ ($g=10\text{ m/s}^2$). Sabendo que o rendimento do motor é $\eta=80\%$, determine a potência útil e a potência total consumida da rede elétrica.`,
          understand: r`Primeiro calculamos a energia útil entregue à água ($\Delta U_g$) e dividimos pelo tempo em **segundos** para achar a potência útil. Depois usamos $\eta = P_{\text{útil}}/P_{\text{total}}$ para achar a potência total consumida.`,
          steps: [
            r`**Calcule a energia útil ganha pela água:** $$\Delta U_g = mgh = 600\cdot 10\cdot 10 = 60\,000\text{ J}.$$`,
            r`**Converta o tempo para segundos ($1\text{ min}=60\text{ s}$) e ache $P_{\text{útil}}$:** $$P_{\text{útil}} = \frac{\Delta E}{\Delta t} = \frac{60\,000}{60} = 1000\text{ W}.$$`,
            r`**Use o rendimento ($\eta = 80\% = 0{,}8$) para achar $P_{\text{total}}$:** $$\eta = \frac{P_{\text{útil}}}{P_{\text{total}}} \implies 0{,}8 = \frac{1000}{P_{\text{total}}} \implies P_{\text{total}} = \frac{1000}{0{,}8} = 1250\text{ W}.$$`,
          ],
          answer: r`$P_{\text{útil}} = 1000\text{ W}$ e $P_{\text{total}} = 1250\text{ W}$`,
          pitfalls: [
            r`Multiplicar $1000$ por $0{,}8$ ($800\text{ W}$): lembre que a bomba **gasta mais** da rede elétrica do que entrega à água — os $250\text{ W}$ extras aquecem o motor!`,
          ],
          takeaway: r`Para achar o consumo total a partir do útil, **divida** pelo rendimento: $P_{\text{total}} = P_{\text{útil}}/\eta$.`,
        },
        {
          type: "checkpoint",
          question: r`Um motor elétrico tem rendimento de $75\%$ e precisa entregar $300\text{ W}$ de potência mecânica útil no eixo. Quanta potência elétrica ele consome da tomada?`,
          options: [
            {
              label: r`$225\text{ W}$`,
              feedback: r`Atenção: $225\text{ W}$ seria $75\%$ de $300\text{ W}$, o que significaria gastar menos energia do que se produz — impossível! O consumo total é sempre maior que a potência útil.`,
            },
            {
              label: r`$400\text{ W}$`,
              correct: true,
              feedback: r`Exato! $P_{\text{total}} = \dfrac{P_{\text{útil}}}{\eta} = \dfrac{300}{0{,}75} = 400\text{ W}$ ($100\text{ W}$ são perdidos como calor).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Objeto cai de $20$ m do repouso ($g=10$). Velocidade ao chegar?`, r`$mgh=\frac12mv^2$.`, [r`Toda a $U$ vira $K$: $gh=\frac{v^2}2$.`, r`$v=\sqrt{2gh}=\sqrt{400}=20$ m/s.`], r`$20$ m/s`, {
        takeaway: r`Queda sem atrito: $v=\sqrt{2gh}$, qualquer que seja o caminho.`,
      }),
      exm(r`Bola lançada para cima a $10$ m/s ($g=10$). Altura máxima por energia?`, r`Toda a $K$ vira $U$ no topo.`, [r`$\frac12mv^2=mgh\Rightarrow h=\frac{v^2}{2g}=\frac{100}{20}=5$ m.`], r`$5$ m`, {
        takeaway: r`Mesma resposta de Torricelli, sem precisar de aceleração.`,
      }),
      exm(r`Mola de $k=100$ N/m comprimida $0{,}2$ m lança um bloco de $0{,}5$ kg (sem atrito). Velocidade?`, r`Energia elástica vira cinética.`, [r`$\frac12kx^2=\frac12mv^2\Rightarrow v^2=\frac{kx^2}{m}=\frac{100\cdot0{,}04}{0{,}5}=8$.`, r`$v\approx2{,}83$ m/s.`], r`$\approx2{,}83$ m/s`, {
        takeaway: r`Mola lançando: $v=x\sqrt{k/m}$.`,
      }),
      exm(r`Motor faz $6000$ J em $1$ min. Potência?`, r`$P=W/t$, com $t$ em segundos.`, [r`$P=\frac{6000}{60}=100$ W.`], r`$100$ W`, {
        pitfalls: [r`Dividir por $1$ (minuto).`],
        takeaway: r`Watt $=$ joule por **segundo**.`,
      }),
      exm(r`Motor recebe $1000$ W e entrega $800$ W. Rendimento?`, r`$\eta=P_{\text{útil}}/P_{total}$.`, [r`$\eta=\frac{800}{1000}=0{,}8=80\%$. Os outros $200$ W viram calor.`], r`$80\%$`, {
        takeaway: r`Rendimento é sempre menor que $1$.`,
      }),
    ],
    [
      exm(r`Pêndulo solto de $0{,}8$ m acima do ponto mais baixo ($g=10$). Velocidade no ponto mais baixo?`, r`A tração não faz trabalho; só o peso.`, [r`$v=\sqrt{2gh}=\sqrt{16}=4$ m/s.`], r`$4$ m/s`, {
        takeaway: r`Forças perpendiculares ao movimento (tração, normal) não mudam a energia.`,
      }),
      exm(r`Carrinho de montanha-russa a $5$ m/s no topo de $20$ m. Velocidade no vale ($0$ m), sem atrito ($g=10$)?`, r`$\frac12v_0^2+gh=\frac12v^2$.`, [r`$v^2=v_0^2+2gh=25+400=425$.`, r`$v\approx20{,}6$ m/s.`], r`$\approx20{,}6$ m/s`, {
        pitfalls: [r`Somar as velocidades ($5+20$): energias se somam, velocidades não.`],
        takeaway: r`$v^2=v_0^2+2gh$: some os **quadrados**.`,
      }),
      exm(r`Bloco de $2$ kg desliza $5$ m num piso com $\mu_c=0{,}2$ ($g=10$). Energia dissipada?`, r`$E_{dis}=f_cd=\mu_cmgd$.`, [r`$f_c=0{,}2\cdot20=4$ N.`, r`$E=4\cdot5=20$ J.`], r`$20$ J`, {
        takeaway: r`Energia dissipada $=$ atrito $\times$ distância.`,
      }),
      exm(r`Guindaste ergue $500$ kg a $10$ m em $20$ s ($g=10$). Potência útil?`, r`Energia ganha $\div$ tempo.`, [r`$\Delta U=500\cdot10\cdot10=50\,000$ J.`, r`$P=\frac{50\,000}{20}=2500$ W.`], r`$2500$ W`, {
        takeaway: r`Erguer com velocidade constante: $P=\frac{mgh}{t}$.`,
      }),
      exm(r`Carro com força de tração de $2000$ N a $25$ m/s. Potência?`, r`$P=Fv$.`, [r`$P=2000\cdot25=50\,000$ W $=50$ kW (uns $68$ cv).`], r`$50$ kW`, {
        takeaway: r`Veículos: $P=Fv$.`,
      }),
    ],
    [
      exm(r`Menor altura de onde soltar um carrinho para completar um loop de raio $R$ sem atrito.`, r`Energia **e** Newton: no topo, $v^2\ge gR$.`, [r`**Newton no topo:** $v_{min}^2=gR$.`, r`**Energia** do ponto de soltura ao topo (altura $2R$): $mgh=mg\,2R+\frac12mgR$.`, r`$h=2{,}5R$.`], r`$h=2{,}5R$`, {
        pitfalls: [r`Responder $h=2R$, achando que basta "chegar lá em cima" com velocidade zero.`],
        takeaway: r`Loop: condição de força no topo ($v^2=gR$) $+$ conservação de energia.`,
      }),
      exm(r`Bloco de $1$ kg a $4$ m/s comprime uma mola de $k=400$ N/m (sem atrito). Compressão máxima?`, r`Na compressão máxima, o bloco para: toda $K$ vira $U_e$.`, [r`$\frac12mv^2=\frac12kx^2\Rightarrow x^2=\frac{1\cdot16}{400}=0{,}04$.`, r`$x=0{,}2$ m.`], r`$0{,}2$ m`, {
        takeaway: r`Compressão máxima $\iff$ velocidade zero.`,
      }),
      exm(r`Esquiador de $60$ kg desce $30$ m de desnível e chega a $20$ m/s ($g=10$). Energia dissipada?`, r`O que perdeu de $U$ menos o que ganhou de $K$.`, [r`$\Delta U=60\cdot10\cdot30=18\,000$ J (perdeu).`, r`$K=\frac12\cdot60\cdot400=12\,000$ J (ganhou).`, r`Dissipado: $6000$ J.`], r`$6000$ J`, {
        takeaway: r`Energia dissipada $=E_i-E_f$.`,
      }),
      exm(r`Bloco solto de uma mola comprimida $0{,}1$ m ($k=800$ N/m), $m=0{,}5$ kg, sobe um plano sem atrito. Altura máxima ($g=10$)?`, r`$\frac12kx^2=mgh$.`, [r`$U_e=\frac12\cdot800\cdot0{,}01=4$ J.`, r`$4=0{,}5\cdot10\cdot h\Rightarrow h=0{,}8$ m.`], r`$0{,}8$ m`, {
        understand: r`O ângulo do plano não importa: energia só olha a altura.`,
        takeaway: r`Elástica vira gravitacional; o formato da rampa é irrelevante.`,
      }),
      exm(r`Bomba eleva $1000$ L de água a $15$ m em $5$ min com rendimento $60\%$ ($g=10$). Potência consumida?`, r`$1000$ L de água $=1000$ kg. Primeiro a útil, depois divida por $\eta$.`, [r`$P_{\text{útil}}=\frac{mgh}{t}=\frac{1000\cdot10\cdot15}{300}=500$ W.`, r`$P_{total}=\frac{500}{0{,}6}\approx833$ W.`], r`$\approx833$ W`, {
        pitfalls: [r`Multiplicar por $0{,}6$: a potência consumida é **maior** que a útil.`],
        takeaway: r`$P_{total}=P_{\text{útil}}/\eta$.`,
      }),
    ],
    [
      exm(r`Bloco solto no topo de uma semiesfera lisa de raio $R$. Em que altura (acima do centro) perde contato?`, r`$N=0$: $mg\cos\theta=\frac{mv^2}R$ e $v^2=2gR(1-\cos\theta)$.`, [r`**Newton** (radial), com $N=0$: $mg\cos\theta=\frac{mv^2}R$.`, r`**Energia:** desceu $R(1-\cos\theta)$, então $v^2=2gR(1-\cos\theta)$.`, r`$\cos\theta=2(1-\cos\theta)\Rightarrow\cos\theta=\frac23$; altura $R\cos\theta=\frac23R$.`], r`$h=\frac23R$`, {
        takeaway: r`Perda de contato: $N=0$ na equação radial, $v$ pela energia.`,
      }),
      exm(r`Bloco de $m$ cai de altura $h$ sobre uma mola vertical $k$. Compressão máxima?`, r`O bloco desce $h+x$ ao todo: $mg(h+x)=\frac12kx^2$.`, [r`Do soltura até a compressão máxima (parado): $mg(h+x)=\frac12kx^2$.`, r`$kx^2-2mgx-2mgh=0$.`, r`Raiz positiva: $x=\frac{mg+\sqrt{m^2g^2+2mghk}}{k}$.`], r`$x=\frac{mg+\sqrt{m^2g^2+2mghk}}{k}$`, {
        pitfalls: [r`Usar só $h$ na energia gravitacional, esquecendo que o bloco desce mais $x$ comprimindo a mola.`],
        takeaway: r`Conte toda a descida, inclusive dentro da mola.`,
      }),
      exm(r`Pêndulo de comprimento $L$ solto na horizontal. Tração no ponto mais baixo?`, r`$v^2=2gL$; $T-mg=\frac{mv^2}L$.`, [r`Energia: desce $L$, $v^2=2gL$.`, r`Newton no ponto mais baixo: $T-mg=\frac{m\cdot2gL}{L}=2mg$.`, r`$T=3mg$.`], r`$T=3mg$`, {
        takeaway: r`Não depende de $L$: o fio precisa aguentar $3$ vezes o peso.`,
      }),
      exm(r`Carro de $1000$ kg sobe uma rampa de $5\%$ a $20$ m/s com perdas de $500$ N ($g=10$). Potência necessária?`, r`Velocidade constante: o motor equilibra peso na rampa $+$ perdas.`, [r`Rampa de $5\%$: $\sin\theta\approx0{,}05$; componente do peso: $10\,000\cdot0{,}05=500$ N.`, r`Força do motor: $500+500=1000$ N.`, r`$P=Fv=1000\cdot20=20$ kW.`], r`$20$ kW`, {
        takeaway: r`Rampa de $p\%$: $\sin\theta\approx p/100$.`,
      }),
      exm(r`Pêndulo de fio $L$ com prego a $L/2$ abaixo do ponto de suspensão. De que ângulo soltar para a massa completar a volta em torno do prego?`, r`Loop de raio $L/2$: precisa de altura $2{,}5\cdot\frac L2$ acima do ponto mais baixo.`, [r`Em torno do prego, a massa faz um círculo de raio $r=\frac L2$: precisa sair de $2{,}5r=1{,}25L$ acima do ponto mais baixo.`, r`Soltando do ângulo $\theta$: altura $L(1-\cos\theta)=1{,}25L\Rightarrow\cos\theta=-0{,}25$.`, r`$\theta\approx104{,}5°$ (o fio precisa estar acima da horizontal, e esticado).`], r`$\theta\approx104{,}5°$ (acima da horizontal)`, {
        takeaway: r`Reconheça o "loop disfarçado" e use $h=2{,}5r$.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Trabalho: Lesson = {
  slug: "trabalho",
  title: "Trabalho",
  summary: "Trabalho de força constante e variável, teorema trabalho-energia e trabalho de molas e do peso.",
  goals: [
    "Calcular o trabalho de forças constantes e variáveis",
    "Aplicar o teorema trabalho-energia cinética",
    "Calcular trabalho pela área do gráfico força-posição",
  ],
  sections: [
    {
      id: "ideia",
      title: "Trabalho: como uma força transfere energia",
      blocks: [
        {
          type: "text",
          text: r`No cotidiano, "fazer trabalho" significa fazer esforço. Em física, não: se você segurar uma mala pesada parado por uma hora, seus músculos cansam, mas o trabalho mecânico sobre a mala é **zero**, porque não houve deslocamento. **Trabalho ($W$)** mede a quantidade de **energia transferida** por uma força a um corpo ao longo de um deslocamento.`,
        },
        {
          type: "intuition",
          title: "Por que só a parte na direção do movimento trabalha?",
          text: r`Imagine empurrar um vagão sobre trilhos: só a componente da sua força **ao longo dos trilhos** consegue acelerar ou frear o vagão. Empurrar de lado (perpendicular aos trilhos) apenas aperta as rodas contra o trilho, sem mudar em nada a rapidez nem a energia cinética do trem.`,
        },
        {
          type: "formula",
          title: "Trabalho de uma força constante",
          text: r`$$W = \vec F\cdot\vec d = Fd\cos\phi$$ onde $F$ é o módulo da força ($\text{N}$), $d$ é o módulo do deslocamento ($\text{m}$) e $\phi$ é o ângulo entre os vetores $\vec F$ e $\vec d$. Unidade: **joule** ($\text{J}$).`,
        },
        {
          type: "compare",
          title: "O sinal do trabalho depende do ângulo φ",
          left: {
            label: "Trabalho motor (W > 0) vs. nulo (W = 0)",
            tone: "good",
            items: [
              r`**$\phi < 90^\circ$ (a favor do movimento):** $W > 0$ — a força **entrega** energia ao corpo.`,
              r`**$\phi = 90^\circ$ (perpendicular):** $W = 0$ — normal num piso, tração de pêndulo e força centrípeta nunca realizam trabalho.`,
            ],
          },
          right: {
            label: "Trabalho resistente (W < 0)",
            tone: "bad",
            items: [
              r`**$\phi > 90^\circ$ (contra o movimento):** $W < 0$ — a força **retira** energia do corpo.`,
              r`Ex.: atrito cinético ($\phi=180^\circ$, $\cos 180^\circ=-1$) ou o peso durante uma subida.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Trabalho de uma força inclinada",
          open: true,
          statement: r`Uma pessoa puxa uma caixa por $d=4\text{ m}$ sobre um piso horizontal usando uma corda que faz $\phi=60^\circ$ com a horizontal, aplicando $F=50\text{ N}$ constantes. Calcule o trabalho realizado por essa força.`,
          understand: r`O deslocamento é totalmente horizontal, enquanto a força é inclinada. Aplicamos $W=Fd\cos\phi$, lembrando que apenas a projeção horizontal da força ($F\cos 60^\circ$) realiza trabalho.`,
          steps: [
            r`**Identifique os dados:** $F=50\text{ N}$, $d=4\text{ m}$, $\phi=60^\circ$ ($\cos 60^\circ = 0{,}5$).`,
            r`**Calcule o trabalho:** $$W = Fd\cos 60^\circ = 50\cdot 4\cdot 0{,}5 = 100\text{ J}.$$`,
            r`**Interprete as componentes:** a componente horizontal ($50\cos 60^\circ=25\text{ N}$) faz todo o trabalho ($25\cdot 4=100\text{ J}$); a vertical ($50\sin 60^\circ$) é perpendicular ao piso e faz trabalho zero.`,
          ],
          answer: r`$W = 100\text{ J}$`,
          takeaway: r`Força constante em ângulo $\phi$: multiplique a componente paralela ao deslocamento ($F\cos\phi$) pela distância $d$.`,
        },
      ],
    },
    {
      id: "variavel",
      title: "Força variável: integral e área",
      blocks: [
        {
          type: "text",
          text: r`E quando a força muda de intensidade ao longo do caminho — como na mola (quanto mais você estica, mais pesada fica) ou na gravidade longe da Terra? Aí não podemos fazer $F\cdot d$ com um único valor de $F$. Dividimos o percurso em passos minúsculos $dx$ (em cada um a força é quase constante) e somamos todos: essa soma é a **integral definida**, que geometricamente equivale à **área sob o gráfico $F\times x$**.`,
        },
        {
          type: "formula",
          title: "Trabalho de força variável e casos especiais",
          text: r`$$W = \int_{x_1}^{x_2} F(x)\,dx \quad (\text{área sob a curva } F\times x)$$ $$\text{Peso: } W_P = -mg\Delta h \qquad\qquad \text{Mola: } W_{\text{mola}} = -\frac{1}{2}k(x_2^2 - x_1^2)$$`,
        },
        {
          type: "warning",
          text: r`**Cuidado com "trabalho de quem?" na mola:** quando você estica uma mola devagar da posição natural ($0$) até $x$, a **sua mão** puxa no sentido do deslocamento ($W_{\text{mão}} = +\frac{1}{2}kx^2$), enquanto a **mola** puxa contra você ($W_{\text{mola}} = -\frac{1}{2}kx^2$). Leia sempre o sujeito da pergunta!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Trabalho pela área e pela integral",
          open: true,
          statement: r`Uma partícula se move ao longo do eixo $x$ de $x=0$ até $x=4\text{ m}$ sob ação de uma força $F(x)=5x$ (em newtons, com $x$ em metros). Calcule o trabalho realizado por essa força.`,
          understand: r`Como $F(x)=5x$ cresce linearmente com $x$, o gráfico $F\times x$ forma um triângulo reto. Podemos resolver tanto pela **área geométrica** quanto pela **integral** — os dois métodos devem dar exatamente o mesmo valor.`,
          steps: [
            r`**Pelo gráfico (área do triângulo):** em $x=0$, $F(0)=0$; em $x=4\text{ m}$, $F(4)=5\cdot 4=20\text{ N}$. A área sob a reta de $0$ a $4$ é um triângulo de base $b=4\text{ m}$ e altura $h=20\text{ N}$: $$W = \frac{b\cdot h}{2} = \frac{4\cdot 20}{2} = 40\text{ J}.$$`,
            r`**Pela integral (conferência):** $$W = \int_0^4 5x\,dx = \left[\frac{5x^2}{2}\right]_0^4 = \frac{5\cdot 4^2}{2} - 0 = \frac{80}{2} = 40\text{ J}. \;\checkmark$$`,
          ],
          answer: r`$W = 40\text{ J}$`,
          pitfalls: [
            r`Usar $F_{\text{final}}\cdot d = 20\cdot 4 = 80\text{ J}$: a força não valeu $20\text{ N}$ o tempo todo — ela começou em $0$ e cresceu até $20\text{ N}$.`,
          ],
          takeaway: r`Em gráficos $F\times x$ retos, calcule pela área (triângulos e trapézios); em curvas algébricas, integre $F(x)\,dx$.`,
        },
        {
          type: "checkpoint",
          question: r`Você segura uma caixa de $20\text{ kg}$ nos braços e caminha $10\text{ m}$ em linha reta com velocidade constante sobre um piso plano. Qual é o trabalho realizado pelo **peso** da caixa durante essa caminhada?`,
          options: [
            {
              label: r`$2000\text{ J}$`,
              feedback: r`Você multiplicou $mg$ ($200\text{ N}$) por $10\text{ m}$, mas esqueceu do $\cos\phi$: o peso é vertical e o deslocamento é horizontal!`,
            },
            {
              label: r`Zero, pois o peso é perpendicular ao deslocamento horizontal`,
              correct: true,
              feedback: r`Perfeito! O ângulo entre o peso (para baixo) e o deslocamento (horizontal) é $\phi=90^\circ$, logo $W = Fd\cos 90^\circ = 0$ (e $\Delta h=0$).`,
            },
          ],
        },
      ],
    },
    {
      id: "teorema",
      title: "Teorema trabalho-energia: a ponte com a velocidade",
      blocks: [
        {
          type: "text",
          text: r`Para que serve somar os trabalhos de todas as forças que agem em um corpo? A resposta vem do **Teorema Trabalho–Energia Cinética** (que equivale à 2ª lei de Newton integrada ao longo do percurso): a soma dos trabalhos de todas as forças é igual à variação da energia cinética.`,
        },
        {
          type: "formula",
          title: "Teorema Trabalho–Energia Cinética",
          text: r`$$W_{\text{total}} = \sum W = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$$`,
        },
        {
          type: "recipe",
          title: "Como aplicar o Teorema Trabalho–Energia",
          steps: [
            r`Liste **todas** as forças que agem no corpo durante o deslocamento.`,
            r`Calcule o trabalho de cada uma (descartando logo as perpendiculares ao movimento, como normal em piso plano) e some tudo para obter $W_{\text{total}}$.`,
            r`Iguale $W_{\text{total}}$ a $\frac{1}{2}m(v_f^2 - v_i^2)$ e isole a velocidade ou força desconhecida.`,
          ],
        },
        {
          type: "warning",
          text: r`**Atenção à álgebra:** $\Delta K = \frac{1}{2}m(v_f^2 - v_i^2)$, e **NÃO** $\frac{1}{2}m(v_f - v_i)^2$! Eleve cada velocidade ao quadrado antes de subtrair.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Encontrando a velocidade final pelo trabalho total",
          open: true,
          statement: r`Um bloco de massa $m=2\text{ kg}$ desliza sobre um piso horizontal com velocidade inicial $v_i=3\text{ m/s}$. Durante $d=4\text{ m}$, ele é empurrado por uma força horizontal constante $F=17\text{ N}$ enquanto sofre um atrito cinético $f_c=7\text{ N}$. Qual é a velocidade final do bloco?`,
          understand: r`Não precisamos achar a aceleração nem o tempo! Somamos o trabalho de todas as forças ao longo dos $4\text{ m}$ e igualamos à variação da energia cinética $\Delta K$.`,
          steps: [
            r`**Calcule o trabalho de cada força:** peso e normal são verticais (perpendiculares ao movimento), então $W_P = W_N = 0$. A força aplicada empurra a favor: $W_F = +17\cdot 4 = +68\text{ J}$. O atrito age contra: $W_{\text{at}} = -7\cdot 4 = -28\text{ J}$.`,
            r`**Some para achar o trabalho total:** $$W_{\text{total}} = 68 - 28 = 40\text{ J}.$$`,
            r`**Calcule a energia cinética inicial:** $$K_i = \frac{1}{2}mv_i^2 = \frac{1}{2}\cdot 2\cdot 3^2 = 9\text{ J}.$$`,
            r`**Aplique $W_{\text{total}} = K_f - K_i$:** $$40 = \frac{1}{2}\cdot 2\cdot v_f^2 - 9 \implies v_f^2 = 49 \implies v_f = 7\text{ m/s}.$$`,
          ],
          answer: r`$v_f = 7\text{ m/s}$`,
          takeaway: r`Quando o enunciado dá forças e distâncias e pede velocidades (sem falar de tempo), o Teorema Trabalho–Energia vai direto ao ponto.`,
        },
        {
          type: "checkpoint",
          question: r`Se o trabalho total realizado sobre uma partícula durante um trecho for igual a **zero** ($W_{\text{total}} = 0$), o que podemos garantir sobre o movimento dela?`,
          options: [
            {
              label: r`Que ela está obrigatoriamente parada`,
              feedback: r`$W_{\text{total}}=0$ significa $\Delta K = 0$, ou seja, $K_f = K_i$ — a rapidez não mudou, mas ela pode estar se movendo a $50\text{ m/s}$ ou até fazendo uma curva!`,
            },
            {
              label: r`Que o módulo da velocidade no fim é igual ao módulo da velocidade no início`,
              correct: true,
              feedback: r`Exato! $W_{\text{total}} = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2 = 0 \implies v_f = v_i$. A direção pode até ter mudado (como num movimento circular uniforme), mas a rapidez é a mesma.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Força de $10$ N na direção do deslocamento de $3$ m. Trabalho?`, r`$\phi=0$: $W=Fd$.`, [r`$W=10\cdot3\cdot\cos0°=30$ J.`], r`$30$ J`, {
        takeaway: r`Força paralela ao deslocamento: $W=Fd$.`,
      }),
      exm(r`Trabalho da normal num bloco que desliza num piso horizontal.`, r`Normal é perpendicular ao deslocamento.`, [r`$\phi=90°$: $W=Nd\cos90°=0$.`], r`Zero`, {
        takeaway: r`Força perpendicular ao movimento não realiza trabalho.`,
      }),
      exm(r`Trabalho do peso de $2$ kg descendo $5$ m ($g=10$).`, r`Peso e deslocamento no mesmo sentido: positivo.`, [r`$W=mgh=2\cdot10\cdot5=100$ J.`], r`$100$ J`, {
        takeaway: r`Descendo, o peso realiza trabalho positivo.`,
      }),
      exm(r`Atrito de $8$ N num deslocamento de $5$ m.`, r`Atrito contra o movimento: $\phi=180°$.`, [r`$W=8\cdot5\cdot\cos180°=-40$ J.`], r`$-40$ J`, {
        pitfalls: [r`Esquecer o sinal negativo.`],
        takeaway: r`Atrito cinético: $W=-f_cd$.`,
      }),
      exm(r`Trabalho total sobre um carro que vai de $10$ a $20$ m/s, $m=1000$ kg.`, r`Teorema: $W_{total}=\Delta K$.`, [r`$\Delta K=\frac12\cdot1000(20^2-10^2)=500\cdot300=150\,000$ J.`], r`$150$ kJ`, {
        pitfalls: [r`Fazer $\frac12m(20-10)^2$: é a diferença dos **quadrados**.`],
        takeaway: r`Trabalho total sem conhecer as forças: use $\Delta K$.`,
      }),
    ],
    [
      exm(r`Trabalho para esticar uma mola de $k=300$ N/m em $0{,}2$ m.`, r`Quem estica faz $\frac12kx^2$.`, [r`$W=\frac12\cdot300\cdot0{,}04=6$ J.`], r`$6$ J`, {
        takeaway: r`Esticar do natural até $x$: $W=\frac12kx^2$ (área do triângulo).`,
      }),
      exm(r`$F=3x^2$ N de $x=0$ a $x=2$ m. Trabalho?`, r`Força variável: integre.`, [r`$W=\int_0^23x^2dx=\left[x^3\right]_0^2=8$ J.`], r`$8$ J`, {
        pitfalls: [r`Fazer $F(2)\cdot2=24$: a força não foi $12$ N o tempo todo.`],
        takeaway: r`Força variável: $W=\int F\,dx$.`,
      }),
      exm(r`$\vec F=2\hat i+3\hat j$ N e $\vec d=4\hat i-\hat j$ m. Trabalho?`, r`Produto escalar.`, [r`$W=2\cdot4+3\cdot(-1)=8-3=5$ J.`], r`$5$ J`, {
        takeaway: r`Em vetores: $W=F_xd_x+F_yd_y$.`,
      }),
      exm(r`Bloco de $2$ kg a $6$ m/s para por atrito. Trabalho do atrito?`, r`O atrito é a única força que trabalha: $W=\Delta K$.`, [r`$\Delta K=0-\frac12\cdot2\cdot36=-36$ J.`], r`$-36$ J`, {
        takeaway: r`Sem saber a distância, use o teorema trabalho-energia.`,
      }),
      exm(r`Gráfico $F\times x$: $F$ sobe linearmente de $0$ a $10$ N entre $0$ e $4$ m. Trabalho?`, r`Área do triângulo.`, [r`$W=\frac12\cdot4\cdot10=20$ J.`], r`$20$ J`, {
        takeaway: r`Gráfico $F\times x$: trabalho é área.`,
      }),
    ],
    [
      exm(r`Bloco de $4$ kg do repouso, puxado por $20$ N por $5$ m com atrito de $8$ N. Velocidade final?`, r`$W_{total}=\Delta K$.`, [r`$W_{total}=(20-8)\cdot5=60$ J.`, r`$60=\frac12\cdot4\cdot v^2\Rightarrow v^2=30$, $v\approx5{,}48$ m/s.`], r`$\approx5{,}48$ m/s`, {
        takeaway: r`Some os trabalhos de todas as forças e iguale a $\Delta K$.`,
      }),
      exm(r`Mola de $k=200$ N/m de $x=0{,}1$ a $x=0{,}3$ m. Trabalho da mola?`, r`$W=-\frac12k(x_2^2-x_1^2)$.`, [r`$W=-100(0{,}09-0{,}01)=-8$ J.`, r`Negativo: a mola resiste a ser esticada mais.`], r`$-8$ J`, {
        pitfalls: [r`Usar $(0{,}3-0{,}1)^2$.`],
        takeaway: r`Trabalho da mola: $-\frac12k(x_f^2-x_i^2)$.`,
      }),
      exm(r`Trabalho do peso ao levar $10$ kg por uma rampa de $5$ m de comprimento e $3$ m de altura ($g=10$).`, r`O peso só "vê" o desnível.`, [r`Subindo $3$ m: $W_P=-mg\Delta h=-10\cdot10\cdot3=-300$ J.`, r`(Pela definição: $mg\cdot5\cdot\cos(90°+\theta)=-100\cdot5\cdot0{,}6$, o mesmo.)`], r`$-300$ J`, {
        takeaway: r`Trabalho do peso: $-mg\Delta h$, independente do caminho.`,
      }),
      exm(r`Pêndulo em movimento circular: trabalho da tração?`, r`A tração aponta para o centro; a velocidade é tangente.`, [r`Em todo instante, a tração é perpendicular ao deslocamento: $W=0$.`], r`Zero`, {
        takeaway: r`Força centrípeta não realiza trabalho.`,
      }),
      exm(r`$F=\frac{k}{x^2}$ de $x=a$ a $x=2a$. Trabalho?`, r`$\int kx^{-2}dx=-\frac kx$.`, [r`$W=\left[-\frac kx\right]_a^{2a}=-\frac{k}{2a}+\frac ka=\frac{k}{2a}$.`], r`$\frac{k}{2a}$`, {
        takeaway: r`Forças tipo $1/x^2$ (gravitação, Coulomb) se integram como $-1/x$.`,
      }),
    ],
    [
      exm(r`Trabalho para tirar um satélite de $m$ da superfície ($R$) até o infinito.`, r`$\int_R^\infty\frac{GMm}{r^2}dr$.`, [r`Contra a gravidade: $W=\int_R^\infty\frac{GMm}{r^2}dr=\left[-\frac{GMm}r\right]_R^\infty=\frac{GMm}R$.`, r`Com $g=\frac{GM}{R^2}$: $W=mgR$.`], r`$GMm/R$ ($=mgR$)`, {
        takeaway: r`Longe da superfície, $mgh$ não vale: integre a gravitação.`,
      }),
      exm(r`Corda de $L$ e massa $m$ pendurada da borda de uma mesa por inteiro. Trabalho para puxá-la toda de volta?`, r`Basta ver quanto sobe o centro de massa.`, [r`Pendurada, o centro de massa está $\frac L2$ abaixo da mesa. Em cima da mesa, está na altura da mesa.`, r`$W=mg\frac L2$.`], r`$mgL/2$`, {
        takeaway: r`Corpo que muda de forma: use o centro de massa.`,
      }),
      exm(r`$\vec F=y\hat i+x\hat j$ de $(0,0)$ a $(1,1)$ por qualquer caminho. Trabalho?`, r`$\vec F=\nabla(xy)$.`, [r`Note que $\frac{\partial}{\partial x}(xy)=y$ e $\frac{\partial}{\partial y}(xy)=x$: $\vec F=\nabla(xy)$.`, r`$W=xy\big|_{(0,0)}^{(1,1)}=1$ J.`], r`$1$ J (não depende do caminho)`, {
        takeaway: r`Se $\vec F$ é um gradiente, o trabalho é diferença de valores nas pontas.`,
      }),
      exm(r`$\vec F=-y\hat i+x\hat j$: trabalho numa volta no círculo unitário anti-horário.`, r`Parametrize $x=\cos t$, $y=\sin t$.`, [r`$d\vec r=(-\sin t\,\hat i+\cos t\,\hat j)dt$; $\vec F=-\sin t\,\hat i+\cos t\,\hat j$.`, r`$\vec F\cdot d\vec r=(\sin^2t+\cos^2t)dt=dt$.`, r`$W=\int_0^{2\pi}dt=2\pi$ J.`], r`$2\pi$ J (força não conservativa)`, {
        takeaway: r`Trabalho não nulo num caminho fechado: a força não é conservativa.`,
      }),
      exm(r`Um carro gasta trabalho para ir de $0$ a $v$ e de $v$ a $2v$. Razão entre os dois?`, r`$W=\Delta K$ em cada trecho.`, [r`$0\to v$: $\frac12mv^2$.`, r`$v\to2v$: $\frac12m(4v^2-v^2)=\frac32mv^2$.`, r`Razão: $3$.`], r`O segundo custa $3$ vezes mais`, {
        takeaway: r`Ganhar velocidade fica mais caro quanto mais rápido se está.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1ConservativasNao: Lesson = {
  slug: "forcas-conservativas-e-nao-conservativas",
  title: "Forças Conservativas e não Conservativas",
  summary: "Definição de força conservativa, energia potencial associada, trabalho das forças dissipativas.",
  goals: [
    "Reconhecer forças conservativas pelo trabalho em caminhos fechados",
    "Associar energia potencial a forças conservativas",
    "Aplicar o balanço com forças não conservativas",
  ],
  sections: [
    {
      id: "definicao",
      title: "O que torna uma força conservativa",
      blocks: [
        {
          type: "text",
          text: r`Imagine levantar um livro do chão até uma prateleira por qualquer trajetória — em linha reta, fazendo zigue-zague ou dando voltas — e depois trazê-lo de volta ao ponto exato de partida. Na subida, o peso fez trabalho negativo (tirou energia); na descida, devolveu exatamente a mesma quantia em trabalho positivo. Saldo da viagem completa: **zero**.`,
        },
        {
          type: "intuition",
          title: "Empréstimo sem juros vs. pedágio nos dois sentidos",
          text: r`Uma **força conservativa** funciona como um empréstimo sem juros: a energia que ela tira na ida é devolvida integralmente na volta. Já uma **força não conservativa** como o atrito cobra pedágio **nos dois sentidos**: ao arrastar uma caixa pelo chão até o ponto $B$ e voltar até $A$, o atrito é contra o movimento na ida **e** contra o movimento na volta — você perde energia o percurso inteiro.`,
        },
        {
          type: "text",
          text: r`Formalmente, uma força é **conservativa** quando o trabalho que ela realiza entre dois pontos $A$ e $B$ **não depende do caminho escolhido**, apenas das posições inicial e final. De forma equivalente, o trabalho dessa força ao longo de **qualquer caminho fechado** é sempre nulo ($\oint \vec F\cdot d\vec r = 0$).`,
        },
        {
          type: "compare",
          title: "Forças Conservativas vs. Forças Não Conservativas",
          left: {
            label: "Conservativas",
            tone: "good",
            items: [
              r`Trabalho independe do caminho (só olha início e fim).`,
              r`Trabalho em qualquer laço fechado é **zero**.`,
              r`Possuem uma energia potencial $U$ associada.`,
              r`Exemplos: **peso, força elástica, gravitação universal e força elétrica**.`,
            ],
          },
          right: {
            label: "Não conservativas (dissipativas ou motoras)",
            tone: "bad",
            items: [
              r`Trabalho **depende do caminho** (caminho mais longo = mais atrito).`,
              r`Trabalho em caminho fechado pode ser $\neq 0$.`,
              r`**Não** possuem energia potencial $U$.`,
              r`Exemplos: **atrito cinético, resistência do ar, força de um motor, empurrão da mão**.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Por que **não** é possível definir uma função de energia potencial $U(x)$ associada ao atrito cinético?`,
          options: [
            {
              label: r`Porque o atrito é pequeno demais perto do peso`,
              feedback: r`Não tem nada a ver com a intensidade da força — o que impede é a dependência do caminho.`,
            },
            {
              label: r`Porque o trabalho do atrito depende do caminho percorrido, e não apenas das posições inicial e final`,
              correct: true,
              feedback: r`Exato! Uma energia potencial $U$ só depende da posição ($W_c = U_i - U_f$). Como você pode gastar mais ou menos energia com o atrito dando voltas maiores entre os mesmos dois pontos, não existe $U(x)$ para ele.`,
            },
          ],
        },
      ],
    },
    {
      id: "potencial",
      title: "Por que só as conservativas têm energia potencial",
      blocks: [
        {
          type: "text",
          text: r`Quando o trabalho entre $A$ e $B$ só depende dos extremos e não da rota, conseguimos definir uma "conta-poupança" que depende exclusivamente da posição: a **energia potencial $U$**. Quanto maior $U$, mais trabalho a força conservativa **ainda tem guardado** para devolver.`,
        },
        {
          type: "formula",
          title: "Energia potencial e balanço geral da energia mecânica",
          text: r`$$W_c = -\Delta U = U_i - U_f \qquad\qquad W_{nc} = \Delta K + \Delta U = \Delta E_{\text{mec}}$$`,
        },
        {
          type: "list",
          items: [
            r`**Por que tem sinal menos em $W_c = -\Delta U$?** Quando um objeto cai, o peso (conservativo) faz trabalho **positivo** ($W_c > 0$) e a energia potencial gravitacional **diminui** ($\Delta U < 0$). Quando a mola empurra o bloco de volta, ela faz trabalho positivo e sua energia potencial elástica diminui.`,
            r`**O significado de $W_{nc} = \Delta E_{\text{mec}}$:** o trabalho das forças **não conservativas** é exatamente o quanto a energia mecânica total ($K+U$) mudou. Se há atrito, $W_{nc}<0$ e $E_{\text{mec}}$ diminui; se um motor empurra o carro, $W_{nc}>0$ e $E_{\text{mec}}$ aumenta.`,
          ],
        },
        {
          type: "recipe",
          title: "Como testar em 2D/3D se um campo de força F(x, y) é conservativo",
          steps: [
            r`Em 2D, uma força $\vec F(x,y) = F_x\,\hat i + F_y\,\hat j$ (definida em uma região sem "buracos") é conservativa se e somente se o rotacional for zero: $$\frac{\partial F_y}{\partial x} = \frac{\partial F_x}{\partial y}.$$`,
            r`Se as derivadas cruzadas forem **diferentes**, já pare: a força **não é conservativa** (não existe $U$).`,
            r`Se forem **iguais**, existe $U(x,y)$ tal que $\vec F = -\nabla U$, isto é, $F_x = -\dfrac{\partial U}{\partial x}$ e $F_y = -\dfrac{\partial U}{\partial y}$ — basta integrar para achar $U$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Ida e volta com peso e atrito",
          open: true,
          statement: r`Uma caixa de $10\text{ kg}$ é arrastada $10\text{ m}$ para a direita sobre um piso horizontal ($\mu_c=0{,}3$, $g=10\text{ m/s}^2$) e, em seguida, arrastada $10\text{ m}$ de volta ao ponto inicial. Calcule o trabalho total do peso e do atrito no percurso fechado.`,
          understand: r`Como o percurso começa e termina no mesmo ponto, uma força conservativa deve dar trabalho total zero, enquanto o atrito (não conservativo) dará trabalho diferente de zero.`,
          steps: [
            r`**Trabalho do peso:** a caixa começa e termina na mesma altura ($\Delta h=0$), além de o peso ser perpendicular ao chão o tempo todo: $$W_{\text{peso}} = -mg\Delta h = 0\text{ J}.$$`,
            r`**Calcule a força de atrito cinético:** no piso horizontal, $N = mg = 10\cdot 10 = 100\text{ N}$, logo: $$f_c = \mu_c N = 0{,}3\cdot 100 = 30\text{ N}.$$`,
            r`**Trabalho do atrito na ida e na volta:** na ida ($10\text{ m}$), o atrito aponta contra o movimento: $W_{\text{ida}} = -30\cdot 10 = -300\text{ J}$. Na volta ($10\text{ m}$), o movimento inverte e o atrito também inverte, continuando contra: $W_{\text{volta}} = -30\cdot 10 = -300\text{ J}$.`,
            r`**Some o ciclo completo:** $$W_{\text{at,total}} = -300 + (-300) = -600\text{ J} \ne 0.$$`,
          ],
          answer: r`Peso: $0\text{ J}$; atrito: $-600\text{ J}$`,
          pitfalls: [
            r`Achar que o trabalho do atrito na volta cancela o da ida ($-300 + 300 = 0$). O atrito muda de sentido junto com a velocidade, mantendo o ângulo de $180^\circ$ com o deslocamento nos dois trechos!`,
          ],
          takeaway: r`Em um caminho fechado: conservativa dá $0$; atrito acumula perda nos dois sentidos.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando W_nc pela energia mecânica",
          open: true,
          statement: r`Um objeto de $2\text{ kg}$ é solto do repouso de uma altura de $5\text{ m}$ e atinge o solo com velocidade de $8\text{ m/s}$ ($g=10\text{ m/s}^2$). Qual foi o trabalho realizado pela resistência do ar durante a queda?`,
          understand: r`Não conhecemos a fórmula da força de arraste do ar nem como ela variou na queda. Usamos diretamente $W_{nc} = \Delta E_{\text{mec}} = E_f - E_i$, pois a resistência do ar é a única força não conservativa atuando.`,
          steps: [
            r`**Calcule a energia mecânica inicial** (a $5\text{ m}$, parado, com $h=0$ no solo): $$E_i = K_i + U_{g,i} = 0 + mgh = 2\cdot 10\cdot 5 = 100\text{ J}.$$`,
            r`**Calcule a energia mecânica final** (no solo $h=0$, a $8\text{ m/s}$): $$E_f = K_f + U_{g,f} = \frac{1}{2}mv_f^2 + 0 = \frac{1}{2}\cdot 2\cdot 8^2 = 64\text{ J}.$$`,
            r`**Aplique $W_{nc} = E_f - E_i$:** $$W_{\text{ar}} = 64 - 100 = -36\text{ J}.$$`,
          ],
          answer: r`$W_{\text{ar}} = -36\text{ J}$`,
          takeaway: r`Sempre que pedir o trabalho de uma força não conservativa variável (arraste, motor, empurrão), compare $E_f - E_i$.`,
        },
        {
          type: "checkpoint",
          question: r`Se o trabalho total das forças não conservativas em um trecho foi $W_{nc} = +40\text{ J}$, o que aconteceu com a energia mecânica ($K+U$) do sistema?`,
          options: [
            {
              label: r`Aumentou em $40\text{ J}$`,
              correct: true,
              feedback: r`Isso mesmo! Como $W_{nc} = \Delta E_{\text{mec}}$, um trabalho não conservativo positivo (por exemplo, um motor ou empurrão externo) injeta $+40\text{ J}$ de energia mecânica no sistema.`,
            },
            {
              label: r`Diminuiu em $40\text{ J}$`,
              feedback: r`Cuidado com o sinal: diminuir em $40\text{ J}$ ocorreria se $W_{nc} = -40\text{ J}$ (como no caso do atrito).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`O atrito é conservativo?`, r`Calcule o trabalho numa ida e volta.`, [r`Na ida, o atrito é contra o movimento: $W<0$. Na volta, também: $W<0$.`, r`Num caminho fechado, o total é negativo, não zero.`], r`Não`, {
        takeaway: r`Atrito sempre "cobra pedágio" nos dois sentidos.`,
      }),
      exm(r`O peso é conservativo?`, r`O trabalho dele depende só da altura?`, [r`$W_P=-mg\Delta h$: só depende do desnível, não do caminho.`], r`Sim`, {
        takeaway: r`Trabalho que só depende das posições inicial e final: conservativa.`,
      }),
      exm(r`Trabalho do peso num caminho fechado.`, r`Começa e termina na mesma altura.`, [r`$\Delta h=0\Rightarrow W=0$.`], r`Zero`, {
        takeaway: r`Conservativa: trabalho zero em caminho fechado.`,
      }),
      exm(r`Se $W_{nc}=-50$ J, o que acontece com a energia mecânica?`, r`$\Delta E_{mec}=W_{nc}$.`, [r`$\Delta E=-50$ J: a energia mecânica diminui $50$ J (vira calor, por exemplo).`], r`Diminui $50$ J`, {
        takeaway: r`$W_{nc}$ é a variação da energia mecânica.`,
      }),
      exm(r`Cite duas forças conservativas.`, r`Quais forças têm energia potencial associada?`, [r`Peso ($U=mgh$) e força elástica ($U=\frac12kx^2$). Também a gravitacional e a elétrica.`], r`Peso e força elástica`, {
        takeaway: r`Tem energia potencial $\iff$ é conservativa.`,
      }),
    ],
    [
      exm(r`Uma pessoa ergue $20$ kg a $1$ m com velocidade constante ($g=10$). Trabalho dela e do peso?`, r`Velocidade constante: $\Delta K=0$, então $W_{total}=0$.`, [r`Peso: $W_P=-mg\Delta h=-200$ J.`, r`$W_{pessoa}+W_P=\Delta K=0\Rightarrow W_{pessoa}=+200$ J.`], r`Pessoa $+200$ J, peso $-200$ J`, {
        takeaway: r`Velocidade constante: os trabalhos se cancelam.`,
      }),
      exm(r`Bloco de $1$ kg solto de $5$ m chega a $8$ m/s ($g=10$). $W_{nc}$?`, r`$W_{nc}=E_f-E_i$.`, [r`$E_i=mgh=50$ J. $E_f=\frac12\cdot1\cdot64=32$ J.`, r`$W_{nc}=32-50=-18$ J (resistência do ar).`], r`$-18$ J`, {
        takeaway: r`Compare a energia mecânica no início e no fim.`,
      }),
      exm(r`$U(x)=3x^2$ J. Força?`, r`$F=-dU/dx$.`, [r`$F=-\frac{d}{dx}(3x^2)=-6x$ N.`, r`Força tipo mola, com $k=6$ N/m, puxando para $x=0$.`], r`$F=-6x$ N`, {
        takeaway: r`Força $=$ menos a derivada da energia potencial.`,
      }),
      exm(r`Força de motor empurra um carro de $1000$ kg de $0$ a $10$ m/s numa subida de $5$ m, sem atrito ($g=10$). Trabalho do motor?`, r`O motor é a força não conservativa: $W_{nc}=\Delta K+\Delta U$.`, [r`$\Delta K=\frac12\cdot1000\cdot100=50\,000$ J.`, r`$\Delta U=1000\cdot10\cdot5=50\,000$ J.`, r`$W_{motor}=100$ kJ.`], r`$100$ kJ`, {
        takeaway: r`Motor: paga a energia cinética **e** a potencial ganhas.`,
      }),
      exm(r`O trabalho de uma força num caminho fechado é $3$ J. Ela é conservativa?`, r`Conservativa teria trabalho zero em todo caminho fechado.`, [r`$3\neq0$: não é conservativa.`], r`Não`, {
        takeaway: r`Basta **um** caminho fechado com $W\neq0$ para descartar.`,
      }),
    ],
    [
      exm(r`$U(x,y)=x^2y$. Ache $\vec F$.`, r`$\vec F=-\nabla U$.`, [r`$\frac{\partial U}{\partial x}=2xy$, $\frac{\partial U}{\partial y}=x^2$.`, r`$\vec F=-2xy\hat i-x^2\hat j$.`], r`$\vec F=-2xy\hat i-x^2\hat j$`, {
        takeaway: r`Em 2D: cada componente é menos a derivada parcial.`,
      }),
      exm(r`$\vec F=2x\hat i+2y\hat j$ é conservativa? Ache $U$.`, r`Teste $\partial_xF_y=\partial_yF_x$, depois integre.`, [r`$\partial_xF_y=0=\partial_yF_x$: conservativa.`, r`$-\frac{\partial U}{\partial x}=2x\Rightarrow U=-x^2+g(y)$; $-\frac{\partial U}{\partial y}=2y\Rightarrow g=-y^2$.`, r`$U=-(x^2+y^2)$ (mais constante).`], r`Sim, $U=-(x^2+y^2)$`, {
        takeaway: r`Integre uma componente, a "constante" vira função da outra variável.`,
      }),
      exm(r`$\vec F=y\hat i-x\hat j$ é conservativa?`, r`Compare $\partial_xF_y$ com $\partial_yF_x$.`, [r`$\partial_xF_y=\partial_x(-x)=-1$ e $\partial_yF_x=\partial_y(y)=1$.`, r`$-1\neq1$: não é conservativa (ela "gira").`], r`Não`, {
        takeaway: r`Derivadas cruzadas diferentes $\Rightarrow$ não conservativa.`,
      }),
      exm(r`Bloco desliza num trilho com trechos com atrito; sai de $4$ m com $v=0$ e para num trecho plano a $1$ m de altura ($g=10$, $m=2$ kg). Energia dissipada?`, r`Compare a energia mecânica inicial e final; o caminho não importa.`, [r`$E_i=2\cdot10\cdot4=80$ J. $E_f=2\cdot10\cdot1=20$ J (parado).`, r`Dissipado: $60$ J.`], r`$60$ J`, {
        takeaway: r`Não precisa saber onde está o atrito: o balanço de energia resolve.`,
      }),
      exm(r`Por que a força magnética não muda a energia cinética de uma carga?`, r`$\vec F=q\vec v\times\vec B$ é sempre perpendicular a $\vec v$.`, [r`Força sempre perpendicular à velocidade: potência $\vec F\cdot\vec v=0$, trabalho zero.`, r`Pelo teorema trabalho-energia, $\Delta K=0$: só muda a direção.`], r`Porque é sempre perpendicular à velocidade`, {
        takeaway: r`$W=0$ não significa "sem efeito": a força pode curvar a trajetória.`,
      }),
    ],
    [
      exm(r`Mostre que uma força central $\vec F=f(r)\hat r$ é conservativa.`, r`Ache uma $U(r)$ com $-\nabla U=f(r)\hat r$.`, [r`Defina $U(r)=-\int f(r)\,dr$.`, r`O gradiente de uma função só de $r$ é $\frac{dU}{dr}\hat r$: $-\nabla U=f(r)\hat r=\vec F$.`], r`Existe $U(r)$ com $\vec F=-\nabla U$`, {
        takeaway: r`Gravitação e Coulomb são centrais: são conservativas.`,
      }),
      exm(r`Trabalho de $\vec F=x^2\hat i+xy\hat j$ de $(0,0)$ a $(1,1)$: pela reta $y=x$ e pelo caminho que vai a $(1,0)$ e sobe.`, r`Calcule as duas integrais de linha.`, [r`**Reta** $x=y=t$: $\vec F\cdot d\vec r=(t^2+t^2)dt$; $\int_0^12t^2dt=\frac23$.`, r`**Quebrado:** de $(0,0)$ a $(1,0)$: $\int_0^1x^2dx=\frac13$. De $(1,0)$ a $(1,1)$: $\int_0^1y\,dy=\frac12$. Total $\frac56$.`, r`Caminhos diferentes, trabalhos diferentes.`], r`$\frac23$ e $\frac56$: não conservativa`, {
        takeaway: r`Dois caminhos com trabalhos diferentes provam que não é conservativa.`,
      }),
      exm(r`Para uma força dissipativa como o arraste, por que não se define energia potencial?`, r`$U$ teria de ser função só da posição.`, [r`O trabalho do arraste depende do caminho e da velocidade, não só dos pontos inicial e final.`, r`Não existe uma função $U(x)$ cuja variação dê esse trabalho.`], r`O trabalho depende do caminho, não só das posições`, {
        takeaway: r`Sem independência de caminho, não há energia potencial.`,
      }),
      exm(r`Um carro freia a $20$ m/s até parar. Em que se transforma a energia cinética?`, r`Quem realizou trabalho foi o atrito nos freios.`, [r`O atrito (não conservativo) transforma a energia cinética em energia térmica dos freios, discos e pneus, e um pouco de som.`], r`Calor (energia térmica) nos freios`, {
        takeaway: r`Energia "dissipada" não some: vira calor.`,
      }),
      exm(r`Prove que o trabalho de uma força conservativa entre A e B independe do caminho, se o trabalho em todo caminho fechado é zero.`, r`Junte dois caminhos num laço.`, [r`Vá de A a B pelo caminho 1 ($W_1$) e volte por 2 ao contrário ($-W_2$).`, r`É um caminho fechado: $W_1-W_2=0\Rightarrow W_1=W_2$.`], r`$W_1=W_2$`, {
        takeaway: r`"Zero em caminho fechado" e "independe do caminho" são a mesma coisa.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1EnergiaForca: Lesson = {
  slug: "relacionando-energia-potencial-e-forca",
  title: "Relacionando Energia Potencial e Força",
  summary: "Força como derivada da energia potencial, curvas de energia, pontos de equilíbrio e pontos de retorno.",
  goals: [
    "Obter a força a partir de U(x)",
    "Ler gráficos de energia potencial",
    "Classificar equilíbrios como estável, instável ou neutro",
  ],
  sections: [
    {
      id: "forca",
      title: "A força é a inclinação da energia",
      blocks: [
        {
          type: "text",
          text: r`Até aqui, partíamos da força $\vec F$ para calcular a energia potencial $U$. Mas o caminho inverso é ainda mais poderoso: se você conhece a curva de energia potencial $U(x)$ (por exemplo, a interação entre dois átomos ou o perfil de um vale), consegue descobrir **direto** qual é a força em cada ponto apenas derivando.`,
        },
        {
          type: "formula",
          title: "Força como derivada negativa da energia potencial",
          text: r`$$F(x) = -\frac{dU}{dx},\qquad \vec F = -\nabla U = -\left(\frac{\partial U}{\partial x}\hat i + \frac{\partial U}{\partial y}\hat j + \frac{\partial U}{\partial z}\hat k\right)$$`,
        },
        {
          type: "intuition",
          title: "O gráfico de U(x) como uma montanha-russa",
          text: r`Imagine a curva $U(x)$ desenhada como o perfil de uma montanha-russa e a partícula como uma bolinha apoiada nela. A força sempre empurra a bolinha **ladeira abaixo**: quanto mais íngreme a rampa, mais intensa é a força; onde a curva é plana, a força é zero.`,
        },
        {
          type: "compare",
          title: "Como ler o sentido da força pela inclinação de U(x)",
          left: {
            label: "Subindo para a direita (U'(x) > 0)",
            tone: "neutral",
            items: [
              r`A ladeira sobe para a direita, logo a bolinha é empurrada para a **esquerda** ($F < 0$).`,
              r`O sinal negativo em $F=-dU/dx$ garante exatamente isso.`,
            ],
          },
          right: {
            label: "Descendo para a direita (U'(x) < 0)",
            tone: "neutral",
            items: [
              r`A ladeira desce para a direita, logo a bolinha é empurrada para a **direita** ($F > 0$).`,
              r`Onde $U(x)$ tem tangente horizontal ($U'(x)=0$), a força é **zero**.`,
            ],
          },
        },
      ],
    },
    {
      id: "equilibrio",
      title: "Equilíbrio: onde a ladeira é plana",
      blocks: [
        {
          type: "text",
          text: r`Um ponto de **equilíbrio** é um lugar onde a força resultante é nula, ou seja, $F(x) = -\dfrac{dU}{dx} = 0$ — os fundos de vale, topos de morro e platôs horizontais do gráfico. Mas o que acontece se você der um pequeno empurrãozinho na partícula para fora desse ponto? Isso define os três tipos de equilíbrio:`,
        },
        {
          type: "list",
          items: [
            r`**Equilíbrio estável (mínimo local, $U''(x_0) > 0$):** é a bolinha no fundo de um vale. Se você a afasta um pouco para qualquer lado, aparece uma força restauradora que a empurra **de volta** para o fundo, fazendo-a oscilar.`,
            r`**Equilíbrio instável (máximo local, $U''(x_0) < 0$):** é a bolinha equilibrada no alto de um morro. Qualquer sopro a tira do topo e a força a empurra **cada vez mais para longe**.`,
            r`**Equilíbrio neutro ou indiferente ($U$ constante numa região):** é a bolinha sobre uma mesa plana. Se você a move um pouco para o lado, a força continua zero e ela simplesmente fica ali.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que todo fundo de vale se comporta como uma mola?",
          text: r`Perto de qualquer mínimo suave $x_0$ (onde $U'(x_0)=0$ e $U''(x_0)>0$), a aproximação de Taylor dá $U(x)\approx U(x_0)+\frac{1}{2}U''(x_0)(x-x_0)^2$. Compare com $\frac{1}{2}k\Delta x^2$: para pequenas oscilações ao redor de um equilíbrio estável, o sistema age como uma mola de constante efetiva $k_{\text{ef}} = U''(x_0)$ e frequência angular $\omega = \sqrt{U''(x_0)/m}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando e classificando equilíbrios",
          open: true,
          statement: r`Uma partícula sujeita a uma força conservativa tem energia potencial $U(x)=x^3-3x$ (em joules, com $x$ em metros). Encontre a expressão da força $F(x)$, ache os pontos de equilíbrio e classifique cada um.`,
          understand: r`Para achar os equilíbrios, derivamos $U(x)$ e igualamos a zero (onde $F=0$). Para classificar entre estável e instável, checamos o sinal da segunda derivada $U''(x)$ em cada ponto.`,
          steps: [
            r`**Obtenha a força pela derivada:** $$F(x) = -\frac{dU}{dx} = -(3x^2 - 3) = -3x^2 + 3.$$`,
            r`**Encontre os equilíbrios ($F(x)=0 \iff U'(x)=0$):** $$3x^2 - 3 = 0 \implies x^2 = 1 \implies x = 1\text{ m}\;\text{ou}\;x = -1\text{ m}.$$`,
            r`**Calcule a segunda derivada** para saber a concavidade em cada ponto: $$U''(x) = \frac{d}{dx}(3x^2 - 3) = 6x.$$`,
            r`**Classifique cada ponto:** em $x=1\text{ m}$, $U''(1)=6 > 0$ (concavidade para cima = mínimo), logo é **estável**. Em $x=-1\text{ m}$, $U''(-1)=-6 < 0$ (concavidade para baixo = máximo), logo é **instável**.`,
          ],
          answer: r`$F(x)=-3x^2+3$; equilíbrio estável em $x=1\text{ m}$ e instável em $x=-1\text{ m}$`,
          pitfalls: [
            r`Esquecer o sinal de menos em $F=-dU/dx$ na hora de escrever a força.`,
            r`Trocar os sinais de $U''$: $U''>0$ é fundo de vale (**estável**), e $U''<0$ é topo de morro (**instável**).`,
          ],
          takeaway: r`Equilíbrio: $U'(x)=0$. Classificação: $U''>0 \to$ estável; $U''<0 \to$ instável.`,
        },
        {
          type: "checkpoint",
          question: r`Em um ponto de máximo local da curva de energia potencial $U(x)$, quanto vale a força $F(x)$ e qual é o tipo de equilíbrio?`,
          options: [
            {
              label: r`$F(x)=0$, equilíbrio instável`,
              correct: true,
              feedback: r`Exato! Todo máximo ou mínimo suave tem tangente horizontal ($U'=0 \implies F=0$), mas no máximo ($U''<0$) qualquer desvio faz a partícula descer para longe — equilíbrio instável.`,
            },
            {
              label: r`$F(x)$ é máxima, equilíbrio instável`,
              feedback: r`Cuidado: o que é máximo ali é $U(x)$, não a força! A força é a **inclinação** (derivada) de $U$, que é zero bem no topo do morro.`,
            },
            {
              label: r`$F(x)=0$, equilíbrio estável`,
              feedback: r`A força realmente é zero, mas no topo de um morro a partícula não volta se for empurrada: ela cai ladeira abaixo (instável). Estável é no mínimo.`,
            },
          ],
        },
      ],
    },
    {
      id: "retorno",
      title: "Lendo o gráfico com a energia total",
      blocks: [
        {
          type: "text",
          text: r`Se não há atrito, a energia mecânica total $E = K + U(x)$ permanece constante durante todo o movimento. Isso nos permite ler toda a história do movimento apenas traçando uma **linha horizontal** na altura $E$ sobre o gráfico de $U(x)$, porque a energia cinética $K = \frac{1}{2}mv^2$ nunca pode ser negativa:`,
        },
        {
          type: "recipe",
          title: "Como ler um gráfico de U(x) usando a reta horizontal E",
          steps: [
            r`**Região permitida ($U(x) \le E$):** onde a curva está **abaixo** da reta $E$, $K = E - U(x) \ge 0$. A distância vertical entre a reta $E$ e a curva $U(x)$ é exatamente a energia cinética naquele ponto!`,
            r`**Região proibida ($U(x) > E$):** onde a curva ultrapassa a reta $E$, teríamos $K < 0$ (velocidade ao quadrado negativa), o que é fisicamente impossível na mecânica clássica.`,
            r`**Pontos de retorno ($U(x) = E$):** onde a reta $E$ cruza a curva $U(x)$, temos $K=0 \implies v=0$. A partícula para instantaneamente e **inverte o sentido** do movimento.`,
          ],
        },
        {
          type: "warning",
          text: r`**Armadilha clássica de prova:** *"No ponto de retorno, a força é zero?"* **NÃO!** No ponto de retorno, quem zera é a **velocidade** ($K=0$). A força $F = -dU/dx$ geralmente **não é zero** ali — pelo contrário, ela é justamente quem freia a partícula até parar e a empurra de volta para a região permitida! Força zero acontece apenas nos pontos de **equilíbrio** ($U'=0$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Pontos de retorno, energia cinética máxima e força",
          open: true,
          statement: r`Uma partícula de massa $m=2\text{ kg}$ move-se sob uma energia potencial $U(x)=x^2-4x+5$ (em joules, $x$ em metros) com energia mecânica total constante $E=5\text{ J}$. Determine: (a) a região permitida e os pontos de retorno; (b) a velocidade máxima da partícula; (c) a força sobre ela no ponto de retorno $x=0$.`,
          understand: r`Os pontos de retorno vêm de igualar $U(x)=E$. A velocidade máxima acontece onde $K = E - U(x)$ é máxima — ou seja, no **mínimo** de $U(x)$ (equilíbrio estável). Já a força em $x=0$ vem de derivar $U(x)$, confirmando que força e velocidade não zeram juntas.`,
          steps: [
            r`**Item (a) — Pontos de retorno ($U(x)=E$):** $$x^2 - 4x + 5 = 5 \implies x^2 - 4x = 0 \implies x(x-4) = 0 \implies x=0\text{ m}\;\text{e}\;x=4\text{ m}.$$ Entre $0$ e $4$ (por exemplo em $x=2$), $U(2)=4-8+5=1\text{ J} < 5\text{ J}$, então a partícula fica presa oscilando na **região permitida $0 \le x \le 4\text{ m}$**.`,
            r`**Item (b) — Velocidade máxima:** $K = E - U(x)$ é máxima onde $U(x)$ é mínima. Derivando: $$U'(x) = 2x - 4 = 0 \implies x = 2\text{ m}.$$ Como $U''(2)=2>0$, é mínimo, onde $U(2)=1\text{ J}$. Logo: $$K_{\text{máx}} = E - U(2) = 5 - 1 = 4\text{ J} \implies \frac{1}{2}\cdot 2\cdot v_{\text{máx}}^2 = 4 \implies v_{\text{máx}} = 2\text{ m/s}.$$`,
            r`**Item (c) — Força no ponto de retorno $x=0$:** $$F(x) = -U'(x) = -(2x - 4) = 4 - 2x \implies F(0) = +4\text{ N}.$$ Mesmo com $v=0$ em $x=0$, a força vale $+4\text{ N}$, empurrando a partícula de volta para a direita!`,
          ],
          answer: r`(a) Permitido $0 \le x \le 4\text{ m}$, retornos em $x=0$ e $x=4\text{ m}$; (b) $v_{\text{máx}}=2\text{ m/s}$; (c) $F(0)=+4\text{ N}$`,
          takeaway: r`No ponto de retorno: $v=0$ e $U=E$, mas $F\ne 0$. No mínimo de $U$: $F=0$ e a velocidade é máxima!`,
        },
        {
          type: "checkpoint",
          question: r`Quando uma partícula atinge um **ponto de retorno** ($U(x)=E$), o que é obrigatoriamente zero nesse instante?`,
          options: [
            {
              label: r`Apenas a velocidade (e a energia cinética $K$), enquanto a força em geral é diferente de zero`,
              correct: true,
              feedback: r`Perfeito! Em $U=E$, $K = E - U = 0 \implies v = 0$. Se a força também fosse zero ali, a partícula ficaria parada para sempre e não "retornaria".`,
            },
            {
              label: r`Tanto a velocidade quanto a força resultante`,
              feedback: r`Armadilha clássica! Se a força fosse zero onde a velocidade é zero, a partícula ficaria em equilíbrio parado e nunca voltaria.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$U=5x^2$. Força em $x=2$.`, r`$F=-dU/dx$.`, [r`$F=-10x$; em $x=2$: $F=-20$ N.`, r`Negativa: aponta para $x=0$, o fundo do vale.`], r`$-20$ N`, {
        takeaway: r`Derive, troque o sinal, substitua.`,
      }),
      exm(r`Num mínimo de $U(x)$, o equilíbrio é...`, r`Afastando um pouco, a força puxa de volta ou empurra para longe?`, [r`De um lado do mínimo, $U$ sobe para a direita: força para a esquerda. Do outro, o contrário.`, r`Nos dois casos, a força aponta de volta ao mínimo.`], r`Estável`, {
        takeaway: r`Mínimo de $U$: estável.`,
      }),
      exm(r`Num máximo de $U(x)$, o equilíbrio é...`, r`Bolinha no alto de um morro.`, [r`Afastando um pouco, a força aponta para longe do máximo (ladeira abaixo).`], r`Instável`, {
        takeaway: r`Máximo de $U$: instável.`,
      }),
      exm(r`$U$ constante numa região. Força?`, r`Derivada de constante.`, [r`$F=-\frac{dU}{dx}=0$ em toda a região.`], r`Zero (equilíbrio neutro)`, {
        takeaway: r`$U$ plana: força zero em todo ponto.`,
      }),
      exm(r`O que é um ponto de retorno?`, r`Onde a energia cinética zera.`, [r`$K=E-U=0\Rightarrow U=E$. A velocidade se anula e o corpo inverte o sentido.`], r`Onde $U=E$ e a velocidade se anula`, {
        pitfalls: [r`Confundir com equilíbrio: no retorno a força em geral não é zero.`],
        takeaway: r`Retorno: $U=E$. Equilíbrio: $U'=0$.`,
      }),
    ],
    [
      exm(r`$U=4x^2-2x$. Equilíbrio?`, r`$U'=0$ e veja o sinal de $U''$.`, [r`$U'=8x-2=0\Rightarrow x=0{,}25$ m.`, r`$U''=8>0$: mínimo, estável.`], r`$x=0{,}25$ m (estável)`, {
        takeaway: r`Equilíbrio: $U'=0$. Tipo: sinal de $U''$.`,
      }),
      exm(r`$U=\frac12kx^2$ com $E=8$ J e $k=4$ N/m. Pontos de retorno?`, r`Retorno: $U=E$.`, [r`$\frac12\cdot4x^2=8\Rightarrow x^2=4\Rightarrow x=\pm2$ m.`], r`$x=\pm2$ m`, {
        takeaway: r`Na mola, os retornos são a amplitude: $A=\sqrt{2E/k}$.`,
      }),
      exm(r`$U=-\frac{a}{x}$ ($x>0$). Força?`, r`Derive com cuidado: $\frac{d}{dx}\left(-\frac ax\right)=\frac{a}{x^2}$.`, [r`$U'=\frac a{x^2}$.`, r`$F=-\frac{a}{x^2}$: negativa, aponta para $x=0$, atrativa.`], r`$F=-a/x^2$ (atrativa)`, {
        takeaway: r`$U=-a/x$ é o formato da gravitação: força atrativa $\propto1/x^2$.`,
      }),
      exm(r`$U=x^4-2x^2$. Equilíbrios?`, r`$U'=4x^3-4x=0$.`, [r`$4x(x^2-1)=0\Rightarrow x=0,\pm1$.`, r`$U''=12x^2-4$: em $\pm1$ vale $8>0$ (estáveis); em $0$ vale $-4<0$ (instável).`], r`$x=\pm1$ estáveis e $x=0$ instável`, {
        takeaway: r`"Poço duplo": dois vales separados por um morro.`,
      }),
      exm(r`Partícula de $2$ kg com $E=10$ J passa onde $U=6$ J. Velocidade?`, r`$K=E-U$.`, [r`$K=10-6=4$ J.`, r`$\frac12\cdot2\cdot v^2=4\Rightarrow v=2$ m/s.`], r`$2$ m/s`, {
        takeaway: r`No gráfico, $K$ é a distância vertical entre a reta $E$ e a curva $U$.`,
      }),
    ],
    [
      exm(r`$U=x^2-4x+5$ e partícula de $1$ kg em torno do mínimo. Frequência angular de oscilação?`, r`$\omega=\sqrt{U''/m}$.`, [r`$U''=2$ (constante; mínimo em $x=2$).`, r`$\omega=\sqrt{2/1}=\sqrt2$ rad/s.`], r`$\sqrt2$ rad/s`, {
        takeaway: r`Perto do mínimo, $k_{ef}=U''$ e $\omega=\sqrt{U''/m}$.`,
      }),
      exm(r`$U(x,y)=3x^2+2y$. Força em $(1,1)$?`, r`$\vec F=-\nabla U$.`, [r`$\nabla U=6x\hat i+2\hat j$.`, r`Em $(1,1)$: $\vec F=-6\hat i-2\hat j$ N.`], r`$-6\hat i-2\hat j$ N`, {
        takeaway: r`A força aponta para onde $U$ diminui mais rápido.`,
      }),
      exm(r`$U=x^3-3x$ e partícula com $E=1$ J partindo de $x=1$. Que regiões ela pode visitar?`, r`Permitido: $U(x)\le1$.`, [r`Retornos: $x^3-3x=1$, raízes $\approx-1{,}53$, $-0{,}35$ e $1{,}88$.`, r`Ela começa em $x=1$ (onde $U=-2<1$), no vale entre $-0{,}35$ e $1{,}88$.`, r`Para passar para $x<-0{,}35$, teria de vencer o morro em $x=-1$ ($U=2>1$): não consegue.`], r`Entre $x\approx-0{,}35$ e $x\approx1{,}88$ (oscila em torno de $x=1$)`, {
        takeaway: r`Raízes de $U=E$ são candidatas; a região certa é a que contém o ponto de partida.`,
      }),
      exm(r`Potencial de Lennard-Jones $U=\frac{A}{r^{12}}-\frac{B}{r^6}$. Distância de equilíbrio?`, r`$U'(r)=0$.`, [r`$U'=-12Ar^{-13}+6Br^{-7}=0$.`, r`Multiplique por $r^{13}$: $6Br^6=12A\Rightarrow r^6=\frac{2A}{B}$.`], r`$r_0=(2A/B)^{1/6}$`, {
        understand: r`Esse potencial descreve dois átomos: repulsão forte quando muito perto, atração fraca quando longe. O equilíbrio é o "tamanho" da ligação.`,
        takeaway: r`Potências negativas: derive com a regra do tombo e iguale a zero.`,
      }),
      exm(r`Uma bola num vale tem $U=mgh$ com $h=0{,}5x^2$. Que força aparece em $x=0{,}2$ ($m=1$, $g=10$)?`, r`$F=-\frac{dU}{dx}=-mg\frac{dh}{dx}$.`, [r`$\frac{dh}{dx}=x=0{,}2$.`, r`$F=-1\cdot10\cdot0{,}2=-2$ N, de volta para o centro do vale.`], r`$-2$ N (para o centro)`, {
        takeaway: r`Inclinação do terreno $\times mg$ dá a força ao longo dele.`,
      }),
    ],
    [
      exm(r`Pêndulo: $U=mgL(1-\cos\theta)$. Equilíbrios e estabilidade.`, r`$U'=mgL\sin\theta$ e $U''=mgL\cos\theta$.`, [r`$U'=0\Rightarrow\sin\theta=0\Rightarrow\theta=0$ ou $\pi$.`, r`$U''(0)=mgL>0$: estável (pendurado). $U''(\pi)=-mgL<0$: instável (de cabeça para cima).`], r`$\theta=0$ estável e $\theta=\pi$ instável`, {
        takeaway: r`Funciona com qualquer coordenada, inclusive ângulos.`,
      }),
      exm(r`Pequenas oscilações de $U=U_0\left(\frac{x^2}{a^2}-1\right)^2$ em torno de $x=a$, massa $m$.`, r`Calcule $U''(a)$.`, [r`$U'=\frac{4U_0x}{a^2}\left(\frac{x^2}{a^2}-1\right)$.`, r`Em $x=a$, o parêntese zera; só sobra a derivada dele: $U''(a)=\frac{4U_0a}{a^2}\cdot\frac{2a}{a^2}=\frac{8U_0}{a^2}$.`, r`$\omega=\sqrt{\frac{8U_0}{ma^2}}$.`], r`$\omega=\sqrt{8U_0/(ma^2)}$`, {
        takeaway: r`Em $x_0$ onde um fator zera, derive só esse fator (regra do produto).`,
      }),
      exm(r`Massa entre duas molas iguais de comprimento natural $L_0$ esticadas entre paredes a $2L$. Para deslocamento transversal $y$ pequeno, a força é linear?`, r`Compare os casos com e sem pré-tensão ($L>L_0$ ou $L=L_0$).`, [r`Com pré-tensão $T$, cada mola puxa ao longo de si, e a componente transversal é $\approx T\frac yL$: $F\approx-\frac{2T}{L}y$, linear.`, r`Sem pré-tensão ($L=L_0$), a tensão só aparece por causa do esticamento, que é $\propto y^2$: $F\propto y^3$.`], r`Linear se houver pré-tensão; cúbica se não houver`, {
        takeaway: r`Nem todo mínimo tem $U''>0$: se $U''=0$, a oscilação não é harmônica.`,
      }),
      exm(r`Mostre que, em 1D, todo movimento num poço de potencial é periódico entre os pontos de retorno.`, r`Use a conservação de energia: $v=\pm\sqrt{2(E-U)/m}$.`, [r`$v=\pm\sqrt{2(E-U)/m}$: a partícula vai num sentido até $U=E$, para e volta.`, r`O tempo de ida é $\int\frac{dx}{v}$, finito se $U'\neq0$ nos retornos; a volta é igual.`], r`Oscila entre os pontos de retorno com período $2\int dx/v$`, {
        takeaway: r`Em 1D, energia conservada basta para descrever o movimento.`,
      }),
      exm(r`Uma partícula com $E$ exatamente igual ao máximo de $U$ chega a esse máximo em tempo finito?`, r`Perto do máximo, $E-U\approx\frac12|U''|(x-x_0)^2$.`, [r`$v\approx\sqrt{\frac{|U''|}{m}}\,|x-x_0|$: a velocidade vai a zero linearmente.`, r`$t=\int\frac{dx}{v}\propto\int\frac{dx}{|x-x_0|}$, que diverge (logaritmo).`], r`Não: leva tempo infinito`, {
        takeaway: r`Chegar exatamente ao topo de um morro de potencial leva tempo infinito.`,
      }),
    ],
  ],
  moreTopics: [],
};
