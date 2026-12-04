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
          text: r`A intuição do dia a dia diz que "para algo se mover, alguém tem que empurrar". Newton diz outra coisa: **força não é o que mantém o movimento, é o que muda o movimento**. Um disco de hóquei no gelo desliza quase sem parar justamente porque quase nenhuma força age nele. No chão comum, as coisas param porque o **atrito** é uma força que freia, não porque "a força acabou".`,
        },
        {
          type: "text",
          text: r`Por isso, a pergunta certa nunca é "qual força faz ele andar?", e sim "**qual é a aceleração?**". Se a velocidade (módulo **ou direção**) está mudando, existe força resultante. Se não está, a resultante é zero, mesmo que o corpo esteja a $100$ km/h.`,
        },
      ],
    },
    {
      id: "leis",
      title: "As três leis, uma por uma",
      blocks: [
        {
          type: "formula",
          title: "1ª lei (inércia)",
          text: r`$\vec F_{res}=\vec 0\iff\vec v=\text{constante}$`,
        },
        {
          type: "text",
          text: r`Sem força resultante, o corpo fica como está: parado continua parado, andando em linha reta continua andando em linha reta com a mesma velocidade. **Massa** é a medida dessa "teimosia" (inércia): quanto mais massa, mais difícil mudar a velocidade. A 1ª lei vale em referenciais **inerciais** (que não estão acelerando); dentro de um ônibus freando, você "é jogado para frente" sem força nenhuma te empurrando, porque o ônibus é que não é inercial.`,
        },
        {
          type: "formula",
          title: "2ª lei (princípio fundamental)",
          text: r`$\vec F_{res}=\sum\vec F=m\vec a$`,
        },
        {
          type: "text",
          text: r`Leia como uma receita: **some todas as forças** que agem **num corpo** (somando como vetores!) e o resultado é massa vezes aceleração. A aceleração tem sempre a **mesma direção e sentido da resultante**, não necessariamente da velocidade. Em componentes, são duas (ou três) equações independentes: $\sum F_x=ma_x$ e $\sum F_y=ma_y$. Unidade: $1\text{ N}=1\text{ kg}\cdot\text{m/s}^2$.`,
        },
        {
          type: "formula",
          title: "3ª lei (ação e reação)",
          text: r`$\vec F_{A\to B}=-\vec F_{B\to A}$`,
        },
        {
          type: "text",
          text: r`Forças sempre vêm em pares: se A puxa B, B puxa A com a mesma intensidade, em sentido oposto, e **as duas são do mesmo tipo** (gravitacional com gravitacional, contato com contato). O ponto-chave: **cada força do par age num corpo diferente**. Por isso elas nunca se cancelam: para cancelar, as forças teriam que estar no mesmo corpo.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "peso e normal são ação e reação?" **Não.** As duas agem no **mesmo** corpo (o livro). A reação do peso (Terra puxa livro) é o livro puxando a Terra; a reação da normal (mesa empurra livro) é o livro empurrando a mesa. Peso e normal só são iguais quando o livro está em equilíbrio vertical, e isso é a **2ª** lei, não a 3ª.`,
        },
        {
          type: "warning",
          text: r`**Outra dúvida clássica:** "se ação e reação são iguais, como o cavalo consegue puxar a carroça?" Porque para saber se a carroça anda, você só olha as forças **na carroça** (cavalo puxando para frente, atrito do chão para trás). A força que a carroça faz no cavalo age no cavalo, e não entra nessa conta.`,
        },
      ],
    },
    {
      id: "diagrama",
      title: "Diagrama de corpo livre: o passo que resolve metade da questão",
      blocks: [
        {
          type: "text",
          text: r`Quase todo erro em dinâmica vem de uma força esquecida ou inventada. O diagrama de corpo livre evita isso: desenhe **só o corpo**, como um ponto ou caixinha, e coloque as setas das forças que **agem nele**.`,
        },
        {
          type: "list",
          items: [
            r`**1. Isole o corpo.** Se há dois blocos, são dois diagramas (ou um diagrama do sistema todo, quando servir).`,
            r`**2. Forças de campo:** o peso $m\vec g$, sempre para baixo.`,
            r`**3. Forças de contato:** veja **tudo que encosta** no corpo. Superfície dá normal (perpendicular a ela) e talvez atrito (paralelo); fio dá tração (sempre puxando, ao longo do fio); mão ou outro bloco dá força de contato.`,
            r`**4. Nada de "força do movimento"** ou "força da velocidade": se nada encosta e não é campo, não existe força.`,
            r`**5. Eixos:** um deles na direção da aceleração. Assim, na outra direção $\sum F=0$.`,
            r`**6. Escreva** $\sum F_x=ma_x$ e $\sum F_y=ma_y$ e resolva.`,
          ],
        },
        {
          type: "text",
          text: r`**Sistema ou corpo a corpo?** Blocos que andam juntos com a mesma aceleração podem ser tratados como **um corpo só** de massa $m_1+m_2$: as forças **internas** (tração entre eles, contato entre eles) se cancelam por ação e reação e somem da conta. Use isso para achar $a$ rápido; depois isole **um** bloco para achar a força interna.`,
        },
        {
          type: "example",
          statement: r`Blocos de $2$ kg e $3$ kg encostados num piso sem atrito; uma força de $10$ N empurra o de $2$ kg. Aceleração e força de contato?`,
          steps: [
            r`**Sistema (5 kg):** a única força horizontal externa é $10$ N. A força de contato é interna e some: $a=\frac{10}{5}=2$ m/s².`,
            r`**Isole o bloco de 3 kg:** a única força horizontal nele é o contato $F_c$, empurrando para frente. 2ª lei: $F_c=3\cdot2=6$ N.`,
            r`**Confira pelo outro bloco:** no de $2$ kg agem $10$ N para frente e $F_c=6$ N para trás (3ª lei): $10-6=4=2\cdot2$. ✓`,
          ],
          answer: r`$a=2$ m/s² e $F_c=6$ N`,
        },
        {
          type: "warning",
          text: r`Repare: a força de contato ($6$ N) é **menor** que os $10$ N aplicados. A mão não "passa" a força inteira adiante; parte dela é gasta acelerando o primeiro bloco.`,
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
          type: "formula",
          title: "Peso",
          text: r`$$\vec P=m\vec g,\qquad P=mg$$ Sempre vertical, para baixo (para o centro da Terra).`,
        },
        {
          type: "text",
          text: r`**Massa** (kg) é a quantidade de matéria e a inércia do corpo: é a mesma na Terra, na Lua ou no espaço. **Peso** (N) é a força com que um planeta puxa esse corpo, e depende de $g$. No dia a dia se diz "peso $70$ kg", mas em física isso é massa; o peso é $700$ N.`,
        },
      ],
    },
    {
      id: "normal",
      title: "Normal: a superfície que não deixa você atravessar",
      blocks: [
        {
          type: "text",
          text: r`A normal é a força que uma superfície faz para impedir que o corpo a atravesse. Ela é **perpendicular** (normal, em geometria) à superfície e sempre **empurra** o corpo para fora dela. O valor dela **não tem fórmula pronta**: ela assume o valor necessário para o corpo não afundar. Você o descobre pela 2ª lei na direção perpendicular à superfície.`,
        },
        {
          type: "warning",
          text: r`**O erro mais comum do capítulo:** escrever $N=mg$ sempre. Isso só vale numa superfície horizontal, sem outras forças verticais e sem aceleração vertical. Alguém empurrando a caixa para baixo, uma força puxando inclinada, um plano inclinado ou um elevador acelerando mudam a normal.`,
        },
        {
          type: "list",
          items: [
            r`**Empurrão para baixo** de $F$: $N=mg+F$.`,
            r`**Puxão inclinado** para cima com componente vertical $F\sin\theta$: $N=mg-F\sin\theta$.`,
            r`**Plano inclinado:** $N=mg\cos\theta$.`,
            r`**Elevador** com aceleração $a$ para cima: $N=m(g+a)$; para baixo: $N=m(g-a)$. É isso que a balança marca ("peso aparente").`,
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
          text: r`Um fio esticado puxa cada corpo preso a ele, **ao longo do fio** e **para longe** do corpo. Num **fio ideal** (sem massa e inextensível), a tração é a **mesma em todo o fio**, e uma **polia ideal** (sem massa e sem atrito) só muda a direção do fio, mantendo a mesma tração dos dois lados.`,
        },
        {
          type: "text",
          text: r`**Polias móveis e talhas:** se vários trechos do mesmo fio sustentam uma carga, cada trecho puxa com $T$. Com $n$ trechos, a carga recebe $nT$. Por isso talhas reduzem a força necessária (mas você puxa mais corda).`,
        },
      ],
    },
    {
      id: "plano",
      title: "Plano inclinado: gire os eixos",
      blocks: [
        {
          type: "text",
          text: r`No plano inclinado, o bloco se move **ao longo** do plano. Então escolha os eixos assim: $x$ paralelo ao plano e $y$ perpendicular. Assim a aceleração fica toda em $x$, e a normal fica toda em $y$. Só o **peso** fica torto e precisa ser decomposto:`,
        },
        {
          type: "formula",
          title: "Plano inclinado de ângulo θ",
          text: r`$$P_\parallel=mg\sin\theta\ \text{(desce o plano)},\qquad P_\perp=mg\cos\theta\ \text{(aperta contra o plano)}$$ $$N=mg\cos\theta,\qquad a=g\sin\theta\ \text{(sem atrito)}$$`,
        },
        {
          type: "warning",
          text: r`**Seno ou cosseno?** Teste os extremos: com $\theta=0$ (chão plano), nada empurra o bloco ladeira abaixo, então a parte paralela tem que dar zero: é $\sin\theta$. Com $\theta=90°$ (parede), o bloco cai livre: $g\sin90°=g$. ✓`,
        },
        {
          type: "example",
          statement: r`Bloco de $2$ kg num plano de $30°$ sem atrito ($g=10$). Normal e aceleração?`,
          steps: [
            r`**Peso:** $P=20$ N. Componentes: $P_\perp=20\cos30°\approx17{,}3$ N e $P_\parallel=20\sin30°=10$ N.`,
            r`**Eixo $y$** (sem aceleração): $N=P_\perp\approx17{,}3$ N. Menor que o peso!`,
            r`**Eixo $x$:** $P_\parallel=ma\Rightarrow a=\frac{10}{2}=5$ m/s², plano abaixo.`,
          ],
          answer: r`$N\approx17{,}3$ N e $a=5$ m/s²`,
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
          text: r`Atrito é a força que a superfície faz **ao longo** dela, contra o **escorregamento** entre as duas superfícies. Ele aparece junto com a normal (as duas são o mesmo contato, uma paralela e outra perpendicular), e é proporcional a ela: apertar mais as superfícies aumenta o atrito.`,
        },
        {
          type: "warning",
          text: r`**Atrito não é sempre "contra o movimento".** Ele é contra o **deslizamento relativo** (ou a tendência dele). Quando você anda, o pé empurra o chão para trás e o atrito no pé aponta **para frente**: é ele que te faz andar. A caixa na carroceria de um caminhão que acelera também é levada para frente pelo atrito.`,
        },
      ],
    },
    {
      id: "estatico-cinetico",
      title: "Estático e cinético: duas situações diferentes",
      blocks: [
        {
          type: "formula",
          title: "Leis do atrito",
          text: r`$$f_e\le\mu_eN,\qquad f_c=\mu_cN,\qquad \mu_c<\mu_e$$`,
        },
        {
          type: "list",
          items: [
            r`**Estático (não desliza):** ele vale **o que for preciso** para impedir o deslizamento, até um máximo $\mu_eN$. Se você empurra uma caixa pesada com $10$ N e ela não sai do lugar, o atrito vale $10$ N, não $\mu_eN$.`,
            r`**Cinético (já desliza):** vale sempre $\mu_cN$, contra a velocidade relativa. Não depende de quão rápido o bloco anda.`,
            r`$\mu_e$ costuma ser maior que $\mu_c$: é mais difícil **tirar** do lugar do que **manter** deslizando.`,
          ],
        },
        {
          type: "text",
          text: r`**Roteiro para "move ou não move?":** (1) suponha que **não** desliza e calcule o atrito necessário para o equilíbrio; (2) compare com o máximo $\mu_eN$. Se o necessário cabe, fica parado e o atrito é esse valor. Se não cabe, desliza, e o atrito passa a ser $\mu_cN$.`,
        },
        {
          type: "example",
          statement: r`Caixa de $10$ kg, $\mu_e=0{,}5$, $\mu_c=0{,}3$ ($g=10$). Empurrada com $40$ N, ela se move? E com $60$ N, qual a aceleração?`,
          steps: [
            r`**Normal:** chão horizontal, força horizontal: $N=mg=100$ N. Atrito estático máximo: $0{,}5\cdot100=50$ N.`,
            r`**Com $40$ N:** para ficar parada, precisaria de $40$ N de atrito. Cabe ($40<50$): fica parada, e o atrito vale $40$ N.`,
            r`**Com $60$ N:** precisaria de $60$ N, mais que $50$: desliza. Atrito cinético: $0{,}3\cdot100=30$ N.`,
            r`$a=\frac{60-30}{10}=3$ m/s².`,
          ],
          answer: r`Com $40$ N fica parada; com $60$ N, $a=3$ m/s²`,
        },
      ],
    },
    {
      id: "plano",
      title: "Atrito no plano inclinado",
      blocks: [
        {
          type: "text",
          text: r`No plano, a normal é $mg\cos\theta$, então o atrito máximo é $\mu mg\cos\theta$. A parte do peso que puxa ladeira abaixo é $mg\sin\theta$. O atrito aponta **contra o sentido em que o bloco desliza (ou tende a deslizar)**: subindo, aponta para baixo; descendo, para cima.`,
        },
        {
          type: "formula",
          title: "Plano inclinado com atrito",
          text: r`$$\text{descendo: }a=g(\sin\theta-\mu_c\cos\theta),\qquad\text{subindo: }a=-g(\sin\theta+\mu_c\cos\theta)$$ Fica parado se $\tan\theta\le\mu_e$; o ângulo limite é $\tan\theta_c=\mu_e$.`,
        },
        {
          type: "warning",
          text: r`**Subindo e descendo são contas diferentes.** Na subida, peso e atrito trabalham juntos para frear. Na descida, o atrito luta contra o peso. Não reaproveite a aceleração de um trecho no outro.`,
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
          text: r`Uma mola tem um comprimento natural. Esticada ou comprimida, ela faz uma força **contra a deformação**, tentando voltar a ele. Para deformações pequenas, essa força é **proporcional** à deformação: deformar o dobro exige o dobro da força. A constante $k$ (N/m) mede a "dureza" da mola.`,
        },
        {
          type: "formula",
          title: "Lei de Hooke",
          text: r`$$F=-kx$$ $x$ é a deformação (quanto mudou em relação ao comprimento natural), **não** o comprimento da mola. O sinal de menos diz que a força é contrária a $x$.`,
        },
        {
          type: "formula",
          title: "Associação de molas",
          text: r`$$\text{série: }\frac1{k_{eq}}=\frac1{k_1}+\frac1{k_2},\qquad \text{paralelo: }k_{eq}=k_1+k_2$$`,
        },
        {
          type: "list",
          items: [
            r`**Em série** (uma depois da outra): as duas sentem **a mesma força** e as deformações se somam. Fica mais **mole** que a mais mole delas.`,
            r`**Em paralelo** (lado a lado, dividindo a carga): têm **a mesma deformação** e as forças se somam. Fica mais **dura**.`,
          ],
        },
        {
          type: "warning",
          text: r`As fórmulas são o **contrário** das de resistores: aqui, série usa inversos e paralelo soma direto. Não decore; lembre de "mesma força" (série) e "mesma deformação" (paralelo).`,
        },
      ],
    },
    {
      id: "centripeta",
      title: "Força centrípeta: não é uma força nova",
      blocks: [
        {
          type: "text",
          text: r`Para fazer uma curva, algo precisa puxar o corpo para dentro: pela 2ª lei, se a aceleração é centrípeta ($v^2/R$ para o centro), a **resultante** também é. Mas não existe uma "força centrípeta" à parte. É um **papel**: tração, normal, atrito ou gravidade, conforme a situação, é quem faz esse papel.`,
        },
        {
          type: "formula",
          title: "Dinâmica circular",
          text: r`$$\sum F_{\text{para o centro}}=\frac{mv^2}{R}=m\omega^2R$$`,
        },
        {
          type: "warning",
          text: r`**Nunca desenhe uma seta "$F_c$"** no diagrama de corpo livre junto com as outras forças. Desenhe as forças reais e some as componentes que apontam para o centro: essa soma é que vale $mv^2/R$. Desenhar $F_c$ a mais conta a mesma força duas vezes.`,
        },
        {
          type: "list",
          items: [
            r`**Curva plana:** só o atrito estático aponta para o centro: $\mu_emg\ge\frac{mv^2}R\Rightarrow v_{max}=\sqrt{\mu_egR}$.`,
            r`**Curva inclinada sem atrito:** a normal se inclina e sua parte horizontal faz a curva: $\tan\theta=\frac{v^2}{gR}$.`,
            r`**Topo do loop ou de um círculo vertical:** peso e normal (ou tração) apontam para baixo, para o centro: $mg+N=\frac{mv^2}R$. A velocidade mínima é quando $N=0$: $v_{min}=\sqrt{gR}$.`,
            r`**Topo de uma lombada:** o centro fica abaixo, a normal aponta para cima: $mg-N=\frac{mv^2}R$. Mais rápido, menor a normal (o carro "fica leve").`,
          ],
        },
        {
          type: "example",
          statement: r`Carro numa curva plana de $50$ m de raio com $\mu_e=0{,}8$ ($g=10$). Velocidade máxima?`,
          steps: [
            r`**Quem faz a centrípeta?** O atrito estático dos pneus, apontando para o centro da curva.`,
            r`**Limite:** o atrito máximo é $\mu_emg$. Ele precisa dar conta de $\frac{mv^2}R$: $\mu_emg=\frac{mv^2}R$.`,
            r`A massa cancela: $v=\sqrt{\mu_egR}=\sqrt{0{,}8\cdot10\cdot50}=20$ m/s.`,
          ],
          answer: r`$20$ m/s ($72$ km/h)`,
        },
      ],
    },
    {
      id: "arraste",
      title: "Arraste: o ar também freia",
      blocks: [
        {
          type: "text",
          text: r`A resistência do ar cresce com a velocidade. Quem cai começa acelerando com $g$, mas conforme ganha velocidade o arraste aumenta, até **igualar o peso**. A partir daí a resultante é zero e a velocidade para de crescer: é a **velocidade terminal**.`,
        },
        {
          type: "formula",
          title: "Resistência do ar",
          text: r`$$D=\tfrac12C\rho Av^2,\qquad mg=D\Rightarrow v_t=\sqrt{\frac{2mg}{C\rho A}}$$ Em velocidades baixas (ou num líquido viscoso), o arraste é linear: $F=bv$, e $v_t=\frac{mg}{b}$.`,
        },
        {
          type: "text",
          text: r`Por isso o paraquedas funciona: aumenta muito a área $A$ e derruba $v_t$. E por isso, com ar, objetos pesados e compactos caem mais rápido que leves e espalhados.`,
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
          text: r`Com as leis de Newton, você acompanha o movimento instante a instante. Muitas vezes isso é trabalho demais: num tobogã cheio de curvas, a força muda a cada ponto. A energia é uma "contabilidade" que permite comparar **o começo e o fim** sem olhar o caminho. Ela é um **escalar** (só um número, sem direção), o que facilita muito as contas.`,
        },
      ],
    },
    {
      id: "energias",
      title: "As três energias mecânicas",
      blocks: [
        {
          type: "formula",
          title: "Energias",
          text: r`$$K=\tfrac12mv^2,\qquad U_g=mgh,\qquad U_e=\tfrac12kx^2$$ Unidade: joule ($1$ J $=1$ N·m $=1$ kg·m²/s²).`,
        },
        {
          type: "list",
          items: [
            r`**Cinética $K$:** energia do movimento. Nunca é negativa e só depende do **módulo** da velocidade, não da direção.`,
            r`**Potencial gravitacional $U_g$:** energia "guardada" pela altura. Erguer algo armazena energia que volta quando ele cai.`,
            r`**Potencial elástica $U_e$:** energia guardada numa mola deformada (esticada **ou** comprimida: $x^2$ é sempre positivo).`,
          ],
        },
        {
          type: "text",
          text: r`A energia cinética cresce com o **quadrado** da velocidade: dobrar a velocidade **quadruplica** $K$. Por isso uma batida a $80$ km/h é muito pior que a $40$ km/h, e a distância de frenagem também quadruplica.`,
        },
        {
          type: "warning",
          text: r`**De onde se mede a altura?** De onde você quiser! O nível $h=0$ é uma escolha. Só as **variações** $\Delta U=mg\Delta h$ têm significado físico, e elas não dependem da escolha. Escolha o ponto mais baixo do problema e evite sinais negativos. (Se algo estiver abaixo do zero escolhido, $U_g$ fica negativa, e tudo bem.)`,
        },
        {
          type: "example",
          statement: r`Carro de $1000$ kg a $72$ km/h. Energia cinética? De que altura teria de cair para ter essa energia ($g=10$)?`,
          steps: [
            r`**Converta:** $72$ km/h $=20$ m/s.`,
            r`$K=\frac12\cdot1000\cdot20^2=200\,000$ J $=200$ kJ.`,
            r`**Altura equivalente:** $mgh=K\Rightarrow h=\frac{200\,000}{1000\cdot10}=20$ m. Bater a $72$ km/h é como cair de um prédio de $7$ andares.`,
          ],
          answer: r`$K=200$ kJ, equivalente a cair de $20$ m`,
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
          text: r`Uma bola rolando numa pista lisa troca energia o tempo todo: descendo, perde altura e ganha velocidade; subindo, o contrário. Mas a **soma** $E=K+U$ fica constante. É como dinheiro passando de uma conta para outra no mesmo banco: o total não muda.`,
        },
        {
          type: "formula",
          title: "Conservação da energia mecânica",
          text: r`$$E=K+U,\qquad K_i+U_i=K_f+U_f$$ Vale quando só forças **conservativas** (peso, mola) realizam trabalho. A normal pode existir: perpendicular ao movimento, ela não realiza trabalho.`,
        },
        {
          type: "text",
          text: r`**A grande vantagem:** o caminho não importa. A velocidade no fim de um tobogã sem atrito só depende do desnível: $v=\sqrt{2gh}$, seja ele reto, curvo ou em espiral. Por Newton, você teria que conhecer a forma da pista.`,
        },
        {
          type: "list",
          items: [
            r`**1.** Escolha os dois instantes que interessam (inicial e final) e o nível $h=0$.`,
            r`**2.** Escreva $K$ e $U$ (gravitacional **e** elástica, se houver mola) em cada um.`,
            r`**3.** Iguale as somas (ou some a energia dissipada no lado final) e resolva.`,
          ],
        },
      ],
    },
    {
      id: "atrito",
      title: "Com atrito: a energia não some, vira calor",
      blocks: [
        {
          type: "formula",
          title: "Balanço com atrito",
          text: r`$$K_i+U_i=K_f+U_f+E_{dissipada},\qquad E_{dissipada}=|W_{at}|=f_c\,d$$`,
        },
        {
          type: "text",
          text: r`A energia total do universo continua conservada: o que "some" da energia mecânica vira energia térmica (o bloco e o piso esquentam). Para um atrito constante ao longo de uma distância $d$, a energia dissipada é $f_c\,d$.`,
        },
        {
          type: "warning",
          text: r`**Use energia ou Newton?** Energia é ótima para perguntas de "velocidade em tal ponto", "altura máxima", "até onde vai". Mas ela **não dá tempo** nem direção. Se a pergunta é "quanto tempo" ou "qual a força em tal ponto", você ainda vai precisar de cinemática ou da 2ª lei (às vezes, das duas juntas, como no loop).`,
        },
        {
          type: "example",
          statement: r`Bloco solto de $5$ m de altura num tobogã sem atrito entra num trecho plano com $\mu_c=0{,}5$. Que distância percorre no plano até parar?`,
          steps: [
            r`**Início:** parado a $5$ m: $E=mgh$. **Fim:** parado no plano ($h=0$): $E=0$.`,
            r`**O que sumiu** foi dissipado pelo atrito no trecho plano: $\mu_cmg\,d$.`,
            r`$mgh=\mu_cmgd\Rightarrow d=\frac{h}{\mu_c}=\frac{5}{0{,}5}=10$ m. A massa cancela!`,
          ],
          answer: r`$10$ m`,
        },
      ],
    },
    {
      id: "potencia",
      title: "Potência: a rapidez com que a energia é transferida",
      blocks: [
        {
          type: "formula",
          title: "Potência",
          text: r`$$P=\frac{W}{\Delta t}=\frac{\Delta E}{\Delta t},\qquad P=\vec F\cdot\vec v,\qquad \eta=\frac{P_{\text{útil}}}{P_{total}}$$ Unidade: watt ($1$ W $=1$ J/s); $1$ cv $\approx735$ W.`,
        },
        {
          type: "text",
          text: r`Subir uma escada correndo ou andando exige a **mesma energia** ($mgh$), mas correndo você entrega essa energia em menos tempo: **mais potência**. A forma $P=Fv$ é útil para veículos: em velocidade constante, o motor entrega $P=F_{\text{resistência}}\cdot v$.`,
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
          text: r`Em física, "trabalho" não é esforço. Segurar uma mala parada por uma hora cansa, mas o trabalho é **zero**: não há deslocamento. Trabalho mede a **energia que uma força transfere** a um corpo enquanto ele se desloca. Só a parte da força **na direção do deslocamento** conta.`,
        },
        {
          type: "formula",
          title: "Força constante",
          text: r`$$W=\vec F\cdot\vec d=Fd\cos\phi$$ $\phi$ é o ângulo entre a força e o deslocamento.`,
        },
        {
          type: "list",
          items: [
            r`**$\phi<90°$ (a favor):** $W>0$, a força dá energia ao corpo.`,
            r`**$\phi>90°$ (contra):** $W<0$, a força tira energia. O atrito cinético quase sempre é assim.`,
            r`**$\phi=90°$:** $W=0$. A normal num piso, a tração num pêndulo e qualquer força centrípeta não realizam trabalho.`,
          ],
        },
      ],
    },
    {
      id: "variavel",
      title: "Força variável: integral e área",
      blocks: [
        {
          type: "formula",
          title: "Força que muda com a posição",
          text: r`$$W=\int_{x_1}^{x_2}F(x)\,dx$$ No gráfico $F\times x$, o trabalho é a **área** sob a curva (abaixo do eixo, negativa).`,
        },
        {
          type: "list",
          items: [
            r`**Peso:** $W_P=-mg\Delta h$. Subindo, negativo; descendo, positivo. Só depende do desnível, não do caminho.`,
            r`**Mola** de $x_1$ a $x_2$: $W=-\frac12k(x_2^2-x_1^2)$. A mola trabalha contra você quando você a deforma mais.`,
          ],
        },
        {
          type: "warning",
          text: r`**Trabalho da mola $\neq$ trabalho de quem estica a mola.** Esticando devagar, você faz $+\frac12kx^2$ e a mola faz $-\frac12kx^2$. Leia com atenção "trabalho **de quem**".`,
        },
      ],
    },
    {
      id: "teorema",
      title: "Teorema trabalho-energia: a ponte com a velocidade",
      blocks: [
        {
          type: "formula",
          title: "Teorema trabalho-energia",
          text: r`$$W_{total}=\Delta K=\tfrac12mv_f^2-\tfrac12mv_i^2$$`,
        },
        {
          type: "text",
          text: r`Some o trabalho de **todas** as forças (ou calcule o trabalho da resultante): o resultado é exatamente quanto a energia cinética mudou. É a 2ª lei de Newton "integrada" ao longo do caminho. Se o trabalho total é positivo, o corpo acelera; negativo, freia; zero, mantém a rapidez.`,
        },
        {
          type: "example",
          statement: r`Força de $50$ N a $60°$ da horizontal arrasta uma caixa $4$ m. Trabalho da força?`,
          steps: [
            r`O deslocamento é horizontal; a força faz $60°$ com ele.`,
            r`Só a componente horizontal trabalha: $50\cos60°=25$ N.`,
            r`$W=25\cdot4=100$ J. (A componente vertical não realiza trabalho.)`,
          ],
          answer: r`$100$ J`,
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
          text: r`Leve um livro do chão até uma prateleira por um caminho qualquer e traga de volta. O peso fez trabalho negativo na subida e positivo na descida, e no total deu **zero**: a energia "emprestada" foi devolvida. Agora arraste uma caixa pelo chão e volte: o atrito fez trabalho negativo **nos dois sentidos**, e a energia não volta mais.`,
        },
        {
          type: "text",
          text: r`Essa é a diferença. Uma força é **conservativa** quando o trabalho dela entre dois pontos **não depende do caminho**, só do início e do fim. Equivalente: em qualquer caminho **fechado**, o trabalho total é zero.`,
        },
        {
          type: "list",
          items: [
            r`**Conservativas:** peso, força elástica, força gravitacional, força elétrica. Todas dependem só da posição.`,
            r`**Não conservativas:** atrito, arraste do ar, força de um motor, força que você faz com a mão. Dependem do caminho, da velocidade ou de "decisões".`,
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
          text: r`Como o trabalho de uma força conservativa só depende das posições, dá para "guardar" esse trabalho numa função da posição: a **energia potencial** $U$. É uma espécie de conta-poupança: o trabalho que a força **ainda pode** devolver.`,
        },
        {
          type: "formula",
          title: "Energia potencial e balanço",
          text: r`$$W_c=-\Delta U,\qquad W_{nc}=\Delta K+\Delta U=\Delta E_{mec}$$`,
        },
        {
          type: "list",
          items: [
            r`**Sinal de $W_c=-\Delta U$:** se a força conservativa faz trabalho positivo (o livro cai), a energia potencial **diminui**.`,
            r`**$W_{nc}=\Delta E_{mec}$:** o trabalho das forças não conservativas é exatamente o quanto a energia mecânica mudou. Atrito: $W_{nc}<0$, energia mecânica diminui. Motor: $W_{nc}>0$, aumenta.`,
          ],
        },
        {
          type: "text",
          text: r`**Teste em 2D/3D:** $\vec F$ é conservativa se $\nabla\times\vec F=\vec 0$ (num domínio sem buracos). No plano, basta checar $\frac{\partial F_y}{\partial x}=\frac{\partial F_x}{\partial y}$. Aí existe $U$ com $\vec F=-\nabla U$.`,
        },
        {
          type: "example",
          statement: r`Caixa de $10$ kg arrastada $10$ m num piso ($\mu_c=0{,}3$, $g=10$) indo e voltando ao ponto inicial. Trabalho do peso e do atrito no percurso todo?`,
          steps: [
            r`**Peso:** começa e termina na mesma altura: $W=-mg\Delta h=0$. (Na verdade, é perpendicular ao chão o tempo todo.)`,
            r`**Atrito:** vale $0{,}3\cdot100=30$ N e é contra o movimento **na ida e na volta**: $-30\cdot10$ em cada trecho.`,
            r`Total do atrito: $-600$ J. Num caminho fechado, $\neq0$: não conservativo.`,
          ],
          answer: r`Peso: $0$; atrito: $-600$ J`,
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
          type: "formula",
          title: "Força e gradiente",
          text: r`$$F(x)=-\frac{dU}{dx},\qquad \vec F=-\nabla U$$`,
        },
        {
          type: "text",
          text: r`Imagine o gráfico de $U(x)$ como o **perfil de uma montanha-russa** e a partícula como uma bolinha sobre ele. A força empurra a bolinha **ladeira abaixo**: onde $U$ sobe para a direita ($U'>0$), a força aponta para a esquerda; onde desce, para a direita. Ladeira íngreme, força grande; trecho plano, força zero.`,
        },
      ],
    },
    {
      id: "equilibrio",
      title: "Equilíbrio: onde a ladeira é plana",
      blocks: [
        {
          type: "text",
          text: r`Equilíbrio é onde a força é zero, ou seja, $\frac{dU}{dx}=0$: topos e fundos do gráfico. Mas eles se comportam de forma bem diferente:`,
        },
        {
          type: "list",
          items: [
            r`**Estável (mínimo, $U''>0$):** a bolinha no fundo de um vale. Empurre um pouco e ela volta, oscilando.`,
            r`**Instável (máximo, $U''<0$):** a bolinha no alto de um morro. Qualquer empurrão e ela vai embora.`,
            r`**Neutro ($U$ plana numa região):** a bolinha numa mesa. Empurre e ela fica onde parar.`,
          ],
        },
        {
          type: "text",
          text: r`**Perto de um mínimo, tudo vira mola.** Expandindo $U\approx U_0+\frac12U''(x_0)(x-x_0)^2$, a força fica $F\approx-U''(x_0)(x-x_0)$: uma mola de constante $k=U''(x_0)$. Por isso pequenas oscilações têm $\omega=\sqrt{U''(x_0)/m}$.`,
        },
      ],
    },
    {
      id: "retorno",
      title: "Lendo o gráfico com a energia total",
      blocks: [
        {
          type: "text",
          text: r`Desenhe no gráfico de $U(x)$ uma **reta horizontal** na altura da energia total $E$. Como $K=E-U\ge0$:`,
        },
        {
          type: "list",
          items: [
            r`**Onde $U<E$:** a partícula pode estar ali, com $K=E-U$ (a distância entre a reta e a curva é a energia cinética).`,
            r`**Onde $U>E$:** região **proibida**: precisaria de $K<0$.`,
            r`**Onde $U=E$:** **pontos de retorno**. A velocidade zera e a partícula volta.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "no ponto de retorno a força é zero?" **Não.** A **velocidade** é zero; a força (inclinação do gráfico) geralmente não é, e é justamente ela que faz a partícula voltar. Força zero é no equilíbrio, que é outra coisa.`,
        },
        {
          type: "example",
          statement: r`$U(x)=x^3-3x$ (J). Ache os pontos de equilíbrio e classifique.`,
          steps: [
            r`**Equilíbrio:** $U'=3x^2-3=0\Rightarrow x=\pm1$.`,
            r`**Classifique pela segunda derivada:** $U''=6x$.`,
            r`$x=1$: $U''=6>0$, mínimo, **estável**. $x=-1$: $U''=-6<0$, máximo, **instável**.`,
          ],
          answer: r`$x=1$ estável e $x=-1$ instável`,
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
