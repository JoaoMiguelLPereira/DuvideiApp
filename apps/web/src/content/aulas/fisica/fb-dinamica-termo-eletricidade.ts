import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const fbLeisNewtonBasico: Lesson = {
  slug: "leis-newton-basico",
  title: "Leis de Newton e forças do dia a dia",
  summary:
    "As três leis de Newton, massa vs. peso, força normal, tração, atrito estático e cinético e plano inclinado.",
  goals: [
    "Aplicar as três leis de Newton sem cair na armadilha de cancelar ação e reação",
    "Diferenciar massa (kg) e peso (N) e desenhar o diagrama de corpo livre",
    "Calcular força normal, tração em blocos ligados e força de atrito",
    "Decompor o peso em um plano inclinado",
  ],
  sections: [
    {
      id: "tres-leis",
      title: "As três leis de Newton em linguagem direta",
      blocks: [
        {
          type: "text",
          text: r`Até aqui na cinemática você descreveu **como** os corpos se movem (posição, velocidade, aceleração). A Dinâmica responde ao **porquê**: o que faz um objeto parado começar a andar, um carro frear ou uma curva acontecer? Tudo isso se resume às **três leis de Newton**.`,
        },
        {
          type: "intuition",
          title: "O mito do movimento contínuo",
          text: r`No dia a dia parece que "para manter algo andando, é preciso empurrar sempre". Mas isso só acontece porque o atrito e o ar ficam freando tudo! No espaço, sem ar nem atrito, se você empurrar uma sonda uma única vez e soltar, ela segue em linha reta com velocidade constante para sempre. **Força não serve para manter movimento — serve para mudar a velocidade** (acelerar, frear ou fazer curva).`,
        },
        {
          type: "list",
          items: [
            r`**1ª Lei (Inércia):** se a força resultante é zero ($\vec F_R=\vec 0$), quem está parado fica parado e quem está em movimento segue em **linha reta com velocidade constante** (MRU).`,
            r`**2ª Lei (Dinâmica):** a força resultante produz aceleração proporcional à massa: $\vec F_R=m\vec a$. No SI, $1\text{ N}=1\text{ kg}\cdot\text{m/s}^2$.`,
            r`**3ª Lei (Ação e reação):** se o corpo A aplica uma força $\vec F$ em B, o corpo B reage aplicando $-\vec F$ em A — mesmo módulo, mesma direção, sentidos opostos.`,
          ],
        },
        {
          type: "formula",
          title: "Segunda Lei de Newton",
          text: r`$$\vec F_R = m\vec a$$ aqui $\vec F_R$ é a **força resultante** (a soma vetorial de todas as forças que atuam no **mesmo** corpo, em $\text{N}$), $m$ é a **massa** ($\text{kg}$, que mede a inércia — a "preguiça" do corpo de mudar de velocidade) e $\vec a$ é a **aceleração** ($\text{m/s}^2$), sempre na mesma direção e sentido de $\vec F_R$.`,
        },
        {
          type: "compare",
          title: "Equilíbrio (1ª Lei) vs. Ação e Reação (3ª Lei)",
          left: {
            label: "Forças em equilíbrio",
            tone: "good",
            items: [
              r`Atuam no **mesmo corpo**, por isso podem se cancelar ($\vec F_R=\vec 0$).`,
              r`Podem ter origens diferentes (ex.: peso e normal num livro parado na mesa).`,
              r`Só existem iguais quando não há aceleração naquela direção.`,
            ],
          },
          right: {
            label: "Par ação e reação",
            tone: "neutral",
            items: [
              r`Atuam em **corpos diferentes** (uma em A, a outra em B) — **nunca** se cancelam!`,
              r`Têm sempre a **mesma natureza** (ambas de contato, ou ambas gravitacionais).`,
              r`São iguais em módulo **sempre**, mesmo havendo aceleração.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Armadilha clássica de prova:** se um caminhão colide com um mosquito, o caminhão faz no mosquito uma força de **exatamente mesmo módulo** que o mosquito faz no caminhão (3ª Lei!). O que muda brutalmente é a aceleração ($a=F/m$), porque a massa do mosquito é minúscula perto da do caminhão.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Identificando forças, equilíbrio e aceleração",
          open: true,
          statement: r`Um bloco de $2\text{ kg}$ está em repouso sobre uma mesa horizontal ($g=10\text{ m/s}^2$). (a) Quais forças verticais atuam no bloco e quanto valem? (b) Essas forças formam um par ação-reação? (c) Se aplicarmos uma força horizontal resultante de $6\text{ N}$ no bloco, qual será sua aceleração?`,
          understand: r`Primeiro analisamos a vertical, onde o bloco está parado ($\vec F_R=\vec 0$). Depois checamos a definição de ação-reação (corpos diferentes) e aplicamos a 2ª Lei na horizontal.`,
          steps: [
            r`**Forças verticais no bloco:** atuam o **peso** para baixo, $P=mg=2\cdot 10=20\text{ N}$, e a força **normal** da mesa para cima. Como o bloco não sobe nem afunda ($a_y=0$), elas se equilibram: $N=P=20\text{ N}$.`,
            r`**Sobre ação e reação:** **não** formam par ação-reação, pois tanto $P$ quanto $N$ atuam no **próprio bloco**. A reação do peso está no centro da Terra (o bloco puxa a Terra para cima com $20\text{ N}$), e a reação da normal está na mesa (o bloco empurra a mesa para baixo com $20\text{ N}$).`,
            r`**Aceleração horizontal:** pela 2ª Lei de Newton, $F_R=ma\implies 6=2a\implies a=3\text{ m/s}^2$.`,
          ],
          answer: r`(a) Peso $P=20\text{ N}$ e Normal $N=20\text{ N}$; (b) Não, ambas atuam no bloco; (c) $a=3\text{ m/s}^2$`,
          takeaway: r`Para saber se duas forças são ação e reação, pergunte: "A faz em B e B faz em A?" Se as duas setas apontam para o mesmo objeto, NÃO é ação-reação.`,
        },
        {
          type: "checkpoint",
          question: r`Um carro viaja em linha reta numa rodovia mantendo velocidade constante de $80\text{ km/h}$. O que podemos afirmar sobre a força resultante que atua no carro?`,
          options: [
            {
              label: r`Aponta para frente, para manter os $80\text{ km/h}$`,
              feedback: r`Cuidado com a intuição cotidiana: o motor empurra para frente, mas o ar e o atrito freiam para trás na mesma medida. Se houvesse resultante para frente, a velocidade aumentaria!`,
            },
            {
              label: r`É nula ($\vec F_R=\vec 0$)`,
              correct: true,
              feedback: r`Isso! Pela 1ª Lei de Newton, velocidade constante em linha reta (MRU) significa aceleração zero, logo força resultante zero.`,
            },
            {
              label: r`Aponta para trás, por causa do atrito`,
              feedback: r`Se a resultante apontasse para trás, o carro estaria freando e a velocidade cairia abaixo de $80\text{ km/h}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "forcas-comuns",
      title: "Peso, normal, tração e atrito",
      blocks: [
        {
          type: "text",
          text: r`Quase todo problema de Dinâmica Básica usa apenas quatro forças. Antes de sair escrevendo $F_R=ma$, faça um **diagrama de corpo livre (DCL)**: desenhe o corpo isolado e marque todas as forças que agem **nele**.`,
        },
        {
          type: "formula",
          title: "Peso e força de atrito",
          text: r`$$P = mg \qquad\qquad f_{a,\text{máx}} = \mu_e N \qquad\qquad f_{a,\text{cin}} = \mu_c N$$ onde $g$ é a gravidade local ($\approx 10\text{ m/s}^2$ na Terra), $N$ é a força normal ($\text{N}$), $\mu_e$ é o coeficiente de atrito **estático** e $\mu_c$ é o **cinético** (em geral $\mu_c < \mu_e$).`,
        },
        {
          type: "list",
          items: [
            r`**Peso ($\vec P$):** puxa sempre para o centro da Terra (vertical para baixo). Massa ($m$, em $\text{kg}$) é a mesma na Terra e na Lua; já o peso ($P=mg$, em $\text{N}$) muda com $g$.`,
            r`**Normal ($\vec N$):** força de contato da superfície, sempre **perpendicular** a ela. Só vale $N=P$ em superfície horizontal sem outras forças verticais empurrando ou puxando.`,
            r`**Tração ($\vec T$):** força transmitida por um fio ou corda — uma corda só consegue **puxar**, nunca empurrar.`,
            r`**Atrito ($\vec f_a$):** opõe-se ao deslizamento (ou à tendência de deslizar) entre as superfícies em contato.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que o atrito estático é um 'camaleão'?",
          text: r`Imagine empurrar uma geladeira pesada. Se você empurra com $10\text{ N}$ e ela não sai do lugar, o atrito estático devolve exatamente $10\text{ N}$ (não o máximo $\mu_e N$!). Se aumentar para $50\text{ N}$ e ela ainda ficar parada, o atrito sobe para $50\text{ N}$. Só no instante exato em que ela está prestes a deslizar o atrito atinge o teto $f_{a,\text{máx}}=\mu_e N$. Depois que começa a andar, vale a fórmula fixa do atrito cinético: $f_{a,\text{cin}}=\mu_c N$.`,
        },
        {
          type: "recipe",
          title: "Roteiro para blocos ligados ou encostados",
          steps: [
            r`Desenhe as forças em cada bloco separadamente (peso, normal, tração/contato e atrito, se houver).`,
            r`Escolha o sentido do movimento como **positivo**.`,
            r`Para achar a **aceleração $a$** rápido, olhe todos os blocos como um **único sistema**: forças internas (como tração $T$ ou o empurrão entre blocos) se cancelam, e fica $F_{R,\text{ext}}=m_{\text{total}}\,a$.`,
            r`Com $a$ na mão, isole **um** bloco e aplique $F_R=ma$ nele para descobrir a tração $T$ ou a força de contato.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Dois blocos em contato",
          open: true,
          statement: r`Dois blocos A ($2\text{ kg}$) e B ($3\text{ kg}$) estão encostados numa mesa horizontal sem atrito. Uma força horizontal de $20\text{ N}$ empurra o bloco A contra B. Calcule a aceleração do conjunto e a força que A exerce em B.`,
          understand: r`Os dois blocos andam juntos com a mesma aceleração $a$. Primeiro usamos o conjunto inteiro para achar $a$; depois isolamos o bloco B para achar a força de contato $F_{AB}$ (que é uma força interna do par).`,
          steps: [
            r`**Passo 1 — Olhe o conjunto A+B:** a massa total é $m_{\text{total}}=2+3=5\text{ kg}$. Na horizontal, a única força externa é $20\text{ N}$ (a força de A em B e de B em A se cancelam dentro do conjunto). Logo: $$F_{R,\text{ext}} = m_{\text{total}}\,a \implies 20 = 5a \implies a = 4\text{ m/s}^2.$$`,
            r`**Passo 2 — Isole o bloco B:** olhando só para B, a única força horizontal que atua nele é o empurrão $F_{AB}$ que A faz em B (os $20\text{ N}$ estão aplicados em A, não em B!). Aplicando $F_R=m_B a$: $$F_{AB} = 3\cdot 4 = 12\text{ N}.$$`,
            r`**Checagem rápida no bloco A:** em A atuam $20\text{ N}$ para frente e a reação $F_{BA}=12\text{ N}$ para trás. Resultante em A: $20-12=8\text{ N}=2\cdot 4=m_A a$. Tudo bate!`,
          ],
          answer: r`$a=4\text{ m/s}^2$ e $F_{AB}=12\text{ N}$`,
          pitfalls: [
            r`Achar que a força de $20\text{ N}$ "passa inteira" para o bloco B. Parte dela ($8\text{ N}$) é gasta para acelerar o próprio bloco A.`,
          ],
          takeaway: r`Conjunto inteiro dá $a$; isolar o bloco da ponta dá a força de contato ou tração direto.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Ele se move ou fica parado no atrito?",
          open: true,
          statement: r`Um caixote de $5\text{ kg}$ está num piso horizontal com $\mu_e=0{,}5$ e $\mu_c=0{,}4$ ($g=10\text{ m/s}^2$). Qual é a força de atrito e a aceleração se o empurrarmos horizontalmente com (a) $20\text{ N}$ e (b) $35\text{ N}$?`,
          understand: r`Antes de calcular aceleração, precisamos descobrir o limite máximo do atrito estático $f_{a,\text{máx}}=\mu_e N$ para comparar com a força aplicada.`,
          steps: [
            r`**Calcule a normal e o atrito estático máximo:** na horizontal sem outras forças verticais, $N=P=5\cdot 10=50\text{ N}$. Logo: $$f_{a,\text{máx}}=\mu_e N = 0{,}5\cdot 50 = 25\text{ N}.$$`,
            r`**Caso (a) — Empurrão de $20\text{ N}$:** como $20\text{ N} < 25\text{ N}$, não vence o atrito máximo! O caixote fica **parado** ($a=0$) e o atrito estático assume exatamente $f_a=20\text{ N}$ para equilibrar.`,
            r`**Caso (b) — Empurrão de $35\text{ N}$:** como $35\text{ N} > 25\text{ N}$, o caixote **desliza**. Agora quem manda é o atrito **cinético**: $$f_{a,\text{cin}}=\mu_c N = 0{,}4\cdot 50 = 20\text{ N}.$$ A resultante fica $F_R=35-20=15\text{ N}$, dando aceleração $a=\dfrac{15}{5}=3\text{ m/s}^2$.`,
          ],
          answer: r`(a) $f_a=20\text{ N}$ e $a=0$; (b) $f_a=20\text{ N}$ e $a=3\text{ m/s}^2$`,
          takeaway: r`Compare sempre $F$ com $\mu_e N$. Se $F\le\mu_e N$, $f_a=F$ e $a=0$. Se $F>\mu_e N$, troque para $\mu_c N$ e calcule $a$.`,
        },
      ],
    },
    {
      id: "plano-inclinado",
      title: "Plano inclinado sem mistério",
      blocks: [
        {
          type: "text",
          text: r`Numa rampa inclinada de ângulo $\theta$ com a horizontal, em vez de usar eixos horizontal e vertical, **inclinamos os eixos junto com a rampa**. Por quê? Porque o bloco só desliza ao longo da rampa — então a aceleração perpendicular à superfície é zero! Para isso, decompomos o peso $\vec P$ em duas partes: uma que **escorrega** ($P_x$) e outra que **aperta** a rampa ($P_y$).`,
        },
        {
          type: "intuition",
          title: "Macete para nunca trocar seno e cosseno",
          text: r`Teste na cabeça o caso extremo de uma rampa totalmente plana ($\theta=0^\circ$): o bloco não escorrega ($P_x=0$) e aperta a mesa com o peso todo ($P_y=P$). Como $\sin 0^\circ=0$ e $\cos 0^\circ=1$, a componente que **escorrega** leva $\sin\theta$ e a que **aperta** a rampa leva $\cos\theta$!`,
        },
        {
          type: "formula",
          title: "Componentes do peso no plano inclinado",
          text: r`$$P_x = P\sin\theta = mg\sin\theta \quad (\text{paralela à rampa}),\qquad P_y = P\cos\theta = mg\cos\theta \quad (\text{perpendicular à rampa})$$ Como não há movimento perpendicular à rampa, a normal equilibra $P_y$: $N = P_y = mg\cos\theta$.`,
        },
        {
          type: "text",
          text: r`Sem atrito, a única força ao longo da rampa é $P_x$, então $mg\sin\theta = ma \implies a = g\sin\theta$ — a massa cancela! Com atrito cinético freando a descida, $P_x - f_a = ma \implies mg\sin\theta - \mu_c mg\cos\theta = ma$, logo $a = g(\sin\theta - \mu_c\cos\theta)$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Bloco descendo rampa com atrito",
          open: true,
          statement: r`Um bloco de $5\text{ kg}$ desce um plano inclinado de $53^\circ$ ($\sin 53^\circ=0{,}8$, $\cos 53^\circ=0{,}6$) com atrito cinético $\mu_c=0{,}5$ ($g=10\text{ m/s}^2$). Calcule a força normal, o atrito e a aceleração de descida.`,
          understand: r`Decompomos o peso em $P_x$ (puxa para baixo na rampa) e $P_y$ (dá a normal $N$). Da normal tiramos o atrito $f_a=\mu_c N$, e depois aplicamos $P_x-f_a=ma$.`,
          steps: [
            r`**Peso e suas componentes:** $P=mg=5\cdot 10=50\text{ N}$. Logo: $$P_x = 50\cdot 0{,}8 = 40\text{ N},\qquad N = P_y = 50\cdot 0{,}6 = 30\text{ N}.$$`,
            r`**Força de atrito cinético** (apontando rampa acima, contra a descida): $$f_a = \mu_c N = 0{,}5\cdot 30 = 15\text{ N}.$$`,
            r`**2ª Lei ao longo da rampa:** $$P_x - f_a = ma \implies 40 - 15 = 5a \implies 25 = 5a \implies a = 5\text{ m/s}^2.$$`,
          ],
          answer: r`$N=30\text{ N}$, $f_a=15\text{ N}$ e $a=5\text{ m/s}^2$`,
          pitfalls: [
            r`Usar $N=P=50\text{ N}$ para calcular o atrito no plano inclinado. Na rampa, quem aperta o piso é só $P_y=P\cos\theta$, então $N < P$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um bloco de $2\text{ kg}$ desce uma rampa **sem atrito** com aceleração de $5\text{ m/s}^2$. Se colocarmos um bloco de $6\text{ kg}$ na mesma rampa sem atrito, qual será sua aceleração?`,
          options: [
            {
              label: r`$15\text{ m/s}^2$ (triplica, pois o peso triplicou)`,
              feedback: r`O peso $P_x$ triplica, mas a massa (inércia) também triplica! Na divisão $a=P_x/m$, o $3$ corta em cima e embaixo.`,
            },
            {
              label: r`$5\text{ m/s}^2$ (continua igual)`,
              correct: true,
              feedback: r`Perfeito! Sem atrito, $a=g\sin\theta$, que depende apenas da gravidade e da inclinação da rampa — a massa se cancela.`,
            },
            {
              label: r`$1{,}67\text{ m/s}^2$ (cai para um terço)`,
              feedback: r`Isso aconteceria se a força fosse a mesma, mas a gravidade puxa um bloco 3 vezes mais pesado com uma força 3 vezes maior.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Qual é o peso de uma pessoa de $60\text{ kg}$ na Terra ($g=10\text{ m/s}^2$) e na Lua ($g=1{,}6\text{ m/s}^2$)?`,
        r`Use $P=mg$; a massa não muda.`,
        [
          r`Na Terra: $P=60\cdot 10=600\text{ N}$.`,
          r`Na Lua: $P=60\cdot 1{,}6=96\text{ N}$.`,
        ],
        r`$600\text{ N}$ na Terra e $96\text{ N}$ na Lua`,
        {
          pitfalls: [r`Dizer que a massa muda na Lua.`],
          takeaway: r`Massa é intrínseca (kg); peso é força gravitacional (N).`,
        },
      ),
      exm(
        r`Um bloco de $4\text{ kg}$ recebe uma força resultante horizontal de $12\text{ N}$. Qual é sua aceleração?`,
        r`Use $F_R=ma$.`,
        [r`$12=4a\implies a=3\text{ m/s}^2$.`],
        r`$3\text{ m/s}^2$`,
        {
          takeaway: r`$a=F_R/m$.`,
        },
      ),
      exm(
        r`Um livro está parado sobre uma mesa. O peso do livro e a força normal da mesa formam um par ação-reação?`,
        r`Verifique em quais corpos cada força atua.`,
        [
          r`Não! Tanto o peso quanto a normal atuam no **próprio livro** (por isso se equilibram).`,
          r`A reação do peso do livro é a força que o livro faz puxando a Terra para cima.`,
        ],
        r`Não — ambas atuam no mesmo corpo (o livro)`,
        {
          pitfalls: [r`Achar que quaisquer duas forças iguais e opostas são ação e reação.`],
          takeaway: r`Ação e reação atuam sempre em corpos distintos.`,
        },
      ),
    ],
    [
      exm(
        r`Um caixote de $10\text{ kg}$ está num piso horizontal com $\mu_e=0{,}4$ e $\mu_c=0{,}3$ ($g=10\text{ m/s}^2$). Empurramos o caixote horizontalmente com $30\text{ N}$. Ele se move? Qual é a força de atrito?`,
        r`Calcule primeiro o atrito estático máximo $f_{a,\text{máx}}=\mu_e N$.`,
        [
          r`$N=P=10\cdot 10=100\text{ N}$.`,
          r`$f_{a,\text{máx}}=0{,}4\cdot 100=40\text{ N}$.`,
          r`Como $30\text{ N} < 40\text{ N}$, o caixote **não se move**, e o atrito estático vale exatamente $30\text{ N}$ (e não $40\text{ N}$!).`,
        ],
        r`Não se move; $f_a=30\text{ N}$`,
        {
          pitfalls: [r`Responder que o atrito vale $40\text{ N}$ (se fosse $40\text{ N}$, o caixote aceleraria para trás!).`],
          takeaway: r`Atrito estático é variável: iguala a força aplicada até o máximo $\mu_e N$.`,
        },
      ),
      exm(
        r`Um bloco de $5\text{ kg}$ desliza por um plano inclinado liso de $30^\circ$ ($g=10\text{ m/s}^2$, $\sin 30^\circ=0{,}5$). Qual é sua aceleração?`,
        r`Sem atrito, $a=g\sin\theta$.`,
        [r`$a=10\cdot 0{,}5=5\text{ m/s}^2$.`],
        r`$5\text{ m/s}^2$`,
        {
          takeaway: r`Num plano inclinado sem atrito, $a=g\sin\theta$.`,
        },
      ),
    ],
    [
      exm(
        r`Uma pessoa de $70\text{ kg}$ está sobre uma balança dentro de um elevador que sobe acelerado com $a=2\text{ m/s}^2$ ($g=10\text{ m/s}^2$). Qual força a balança indica (força normal)?`,
        r`A resultante para cima é $N-P=ma$.`,
        [
          r`$P=70\cdot 10=700\text{ N}$.`,
          r`$N-700=70\cdot 2=140\implies N=840\text{ N}$ (equivalente a $84\text{ kg}$ na balança).`,
        ],
        r`$840\text{ N}$`,
        {
          takeaway: r`Subindo acelerado (ou descendo freando): $N=m(g+a)$.`,
        },
      ),
      exm(
        r`Dois blocos de $3\text{ kg}$ e $7\text{ kg}$ estão ligados por um fio ideal passando por uma polia fixa ideal (máquina de Atwood, $g=10\text{ m/s}^2$). Calcule a aceleração e a tração no fio.`,
        r`No conjunto, $F_R=P_2-P_1=(m_1+m_2)a$.`,
        [
          r`$P_2-P_1=70-30=40\text{ N}$. Massa total: $3+7=10\text{ kg}$.`,
          r`$a=\frac{40}{10}=4\text{ m/s}^2$.`,
          r`No bloco de $3\text{ kg}$ (sobe): $T-30=3\cdot 4\implies T=42\text{ N}$.`,
        ],
        r`$a=4\text{ m/s}^2$ e $T=42\text{ N}$`,
        {
          takeaway: r`Resolva primeiro o sistema todo para achar $a$, depois isole um bloco para achar $T$.`,
        },
      ),
    ],
    [
      exm(
        r`Um bloco de $4\text{ kg}$ desce um plano inclinado de $37^\circ$ ($\sin 37^\circ=0{,}6$, $\cos 37^\circ=0{,}8$) com coeficiente de atrito cinético $\mu_c=0{,}25$ ($g=10\text{ m/s}^2$). Qual é a aceleração do bloco?`,
        r`Calcule $P_x$, $N=P_y$, $f_a=\mu_c N$ e aplique $P_x-f_a=ma$.`,
        [
          r`$P=40\text{ N}\implies P_x=40\cdot 0{,}6=24\text{ N}$ e $N=P_y=40\cdot 0{,}8=32\text{ N}$.`,
          r`$f_a=0{,}25\cdot 32=8\text{ N}$.`,
          r`$24-8=4a\implies 16=4a\implies a=4\text{ m/s}^2$.`,
        ],
        r`$4\text{ m/s}^2$`,
        {
          takeaway: r`Plano inclinado com atrito descendo: $a=g(\sin\theta-\mu_c\cos\theta)$.`,
        },
      ),
    ],
  ],
  moreTopics: ["Leis de Newton", "Atrito", "Plano inclinado"],
};

export const fbTrabalhoEnergiaPotencia: Lesson = {
  slug: "trabalho-energia-potencia",
  title: "Trabalho, energia e potência",
  summary:
    "Trabalho de uma força constante, energias cinética e potenciais, conservação da energia mecânica, potência e rendimento.",
  goals: [
    "Calcular o trabalho de uma força constante e identificar quando ele é positivo, negativo ou nulo",
    "Calcular energia cinética, potencial gravitacional e potencial elástica",
    "Resolver problemas usando conservação da energia mecânica e trabalho do atrito",
    "Calcular potência média, consumo em kWh e rendimento de máquinas",
  ],
  sections: [
    {
      id: "trabalho",
      title: "Trabalho: força transferindo energia",
      blocks: [
        {
          type: "text",
          text: r`Usar $F_R=ma$ funciona muito bem em trajetórias retas, mas fica trabalhoso quando o caminho faz curvas (como uma montanha-russa) ou quando uma mola varia a força o tempo todo. A abordagem por **energia** contorna tudo isso: ela compara apenas o início e o fim. Na física, **trabalho ($W$)** é exatamente a energia transferida para (ou retirada de) um corpo por uma força ao longo de um deslocamento, medida em **joules ($\text{J}=\text{N}\cdot\text{m}$)**.`,
        },
        {
          type: "intuition",
          title: "Cansar o braço nem sempre é trabalho na Física",
          text: r`Se você segurar uma caixa de $20\text{ kg}$ parada no ar, seu braço cansa, mas o trabalho físico é **zero** porque não houve deslocamento ($d=0$). E se você andar em piso plano segurando a caixa na mesma altura, a força do braço aponta para cima ($90^\circ$ com o deslocamento horizontal), então $\cos 90^\circ=0$ e o trabalho da sua sustentação também é **zero**! Só existe trabalho quando a força tem componente na direção do movimento.`,
        },
        {
          type: "formula",
          title: "Trabalho de uma força constante e Teorema da Energia Cinética",
          text: r`$$W = F\cdot d\cdot \cos\theta \qquad\qquad W_{\text{resultante}} = \Delta E_c = E_{c,\text{final}} - E_{c,\text{inicial}}$$ onde $F$ é o módulo da força ($\text{N}$), $d$ é o deslocamento ($\text{m}$) e $\theta$ é o ângulo entre $\vec F$ e $\vec d$. O trabalho total de todas as forças vai direto para a variação de energia cinética do corpo.`,
        },
        {
          type: "list",
          items: [
            r`$\theta=0^\circ$ ($\cos\theta=1$): trabalho **motor** ($W>0$, ajuda o movimento e aumenta a energia do corpo).`,
            r`$\theta=90^\circ$ ($\cos\theta=0$): trabalho **nulo** ($W=0$; força normal e força centrípeta nunca realizam trabalho!).`,
            r`$\theta=180^\circ$ ($\cos\theta=-1$): trabalho **resistente** ($W<0$, como o atrito freando um bloco).`,
          ],
        },
        {
          type: "compare",
          title: "Sinal do trabalho: o que acontece com a energia",
          left: {
            label: "Trabalho positivo (motor)",
            tone: "good",
            items: [
              r`Ângulo agudo ($\theta < 90^\circ$) entre força e deslocamento.`,
              r`A força **injeta** energia no movimento (ex.: gravidade puxando uma pedra que cai).`,
            ],
          },
          right: {
            label: "Trabalho negativo ou nulo",
            tone: "bad",
            items: [
              r`$\theta = 90^\circ$: força perpendicular não acelera nem freia ($W=0$).`,
              r`$\theta > 90^\circ$: a força **retira** energia cinética (ex.: atrito ou gravidade quando você joga uma bola para cima).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Força inclinada e atrito no deslocamento",
          open: true,
          statement: r`Uma criança puxa um trenó por $10\text{ m}$ numa superfície horizontal usando uma corda inclinada de $60^\circ$ acima da horizontal ($\cos 60^\circ=0{,}5$) com força de $40\text{ N}$. O atrito horizontal com o chão vale $12\text{ N}$. Calcule o trabalho da corda, da força normal, do atrito e o trabalho resultante.`,
          understand: r`Cada força tem seu próprio ângulo $\theta$ com o deslocamento horizontal $\vec d$: a corda faz $60^\circ$, a normal faz $90^\circ$ (vertical contra horizontal) e o atrito faz $180^\circ$ (sempre oposto ao movimento).`,
          steps: [
            r`**Trabalho da corda:** $W_{\text{corda}} = F\cdot d\cdot \cos 60^\circ = 40\cdot 10\cdot 0{,}5 = 200\text{ J}$.`,
            r`**Trabalho da normal:** como $\vec N$ é perpendicular ao deslocamento ($\theta=90^\circ$), $W_N = N\cdot 10\cdot \cos 90^\circ = 0\text{ J}$.`,
            r`**Trabalho do atrito:** oposto ao movimento ($\theta=180^\circ$, $\cos 180^\circ=-1$), logo $W_{f_a} = 12\cdot 10\cdot (-1) = -120\text{ J}$.`,
            r`**Trabalho resultante:** somamos tudo: $W_{\text{total}} = 200 + 0 - 120 = 80\text{ J}$ (essa é a energia que sobra para acelerar o trenó).`,
          ],
          answer: r`$W_{\text{corda}}=200\text{ J}$, $W_N=0$, $W_{f_a}=-120\text{ J}$ e $W_{\text{total}}=80\text{ J}$`,
          takeaway: r`O trabalho total pode ser achado somando os trabalhos individuais ($W_1+W_2+\dots$), cada um com seu $\cos\theta$.`,
        },
      ],
    },
    {
      id: "energias-conservacao",
      title: "Energia mecânica e conservação",
      blocks: [
        {
          type: "text",
          text: r`A **energia mecânica ($E_m$)** reúne a energia ligada à velocidade (**cinética**) e as energias "guardadas" pela posição (**potencial gravitacional** pela altura e **potencial elástica** pela deformação de uma mola):`,
        },
        {
          type: "formula",
          title: "Energias cinética, potencial e mecânica",
          text: r`$$E_c = \frac{1}{2}mv^2,\qquad E_{pg} = mgh,\qquad E_{pe} = \frac{1}{2}kx^2$$ $$E_m = E_c + E_{pg} + E_{pe}$$ onde $m$ é a massa ($\text{kg}$), $v$ é a velocidade ($\text{m/s}$), $h$ é a altura em relação a um nível de referência $h=0$ ($\text{m}$), $k$ é a constante da mola ($\text{N/m}$) e $x$ é o quanto ela foi esticada ou comprimida ($\text{m}$).`,
        },
        {
          type: "intuition",
          title: "Energia mecânica é como dinheiro dividido em três bolsos",
          text: r`Pense que você tem 100 reais guardados em três bolsos: **movimento** ($E_c$), **altura** ($E_{pg}$) e **mola** ($E_{pe}$). Quando **não há atrito**, nenhum centavo vaza — ao descer uma montanha-russa, você apenas passa dinheiro do bolso "altura" para o bolso "movimento", mantendo o total $E_m$ intacto. Já o **atrito** é um furo no bolso que deixa energia escapar em forma de calor: $E_{m,\text{final}} = E_{m,\text{inicial}} - E_{\text{dissipada}}$.`,
        },
        {
          type: "recipe",
          title: "Passo a passo para problemas de conservação de energia",
          steps: [
            r`Escolha dois pontos claros: **Início (A)** e **Fim (B)**, e fixe o nível $h=0$ (em geral no ponto mais baixo do trajeto).`,
            r`Veja quais energias estão zeradas em A e B ($v=0\implies E_c=0$; $h=0\implies E_{pg}=0$; mola relaxada $\implies E_{pe}=0$).`,
            r`**Sem atrito:** iguale $E_{m,A}=E_{m,B}$. **Com atrito:** faça $E_{m,B}=E_{m,A}+W_{\text{atrito}}$ (lembrando que $W_{\text{atrito}}<0$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Montanha-russa sem atrito",
          open: true,
          statement: r`Um carrinho de montanha-russa parte do repouso de uma altura de $20\text{ m}$ ($g=10\text{ m/s}^2$, sem atrito). Com que velocidade ele passa pelo ponto mais baixo ($h=0$)?`,
          understand: r`Não sabemos o formato dos trilhos nem o tempo de descida — e nem precisamos! Sem forças dissipativas, toda a energia potencial gravitacional no topo se converte em energia cinética na base.`,
          steps: [
            r`**Energia no topo (A):** parte do repouso ($v_A=0\implies E_{c,A}=0$) na altura $h=20\text{ m}$: $$E_{m,A} = mgh = m\cdot 10\cdot 20 = 200m.$$`,
            r`**Energia na base (B):** está em $h=0$ ($E_{pg,B}=0$) com velocidade $v$: $$E_{m,B} = \frac{1}{2}mv^2.$$`,
            r`**Iguale $E_{m,A}=E_{m,B}$:** a massa $m$ aparece nos dois lados e cancela! $$mgh = \frac{1}{2}mv^2 \implies v^2 = 2gh = 2\cdot 10\cdot 20 = 400 \implies v = 20\text{ m/s}.$$`,
          ],
          answer: r`$20\text{ m/s}$`,
          pitfalls: [
            r`Achar que falta a massa $m$ no enunciado. Na conservação entre $E_{pg}$ e $E_c$ sem mola, $m$ sempre cancela!`,
          ],
          takeaway: r`Partindo do repouso sem atrito, a velocidade após cair uma altura $h$ é sempre $v=\sqrt{2gh}$, não importa se o caminho é reto ou cheio de curvas.`,
        },
        {
          type: "warning",
          text: r`**Atenção ao quadrado em $E_c=\frac{1}{2}mv^2$:** se a velocidade de um carro **dobra**, a energia cinética (e a distância necessária para frear) **quadruplica**! Por isso $80\text{ km/h}$ tem 4 vezes mais energia que $40\text{ km/h}$.`,
        },
        {
          type: "checkpoint",
          question: r`Um skatista parte do repouso no alto de uma rampa sem atrito de altura $h$ e chega embaixo com velocidade $v$. Para que ele chegue embaixo com o **dobro** da velocidade ($2v$), a altura inicial da rampa deve ser:`,
          options: [
            {
              label: r`$2h$`,
              feedback: r`Quase! Como $v=\sqrt{2gh}$, dobrar a altura aumenta a velocidade apenas por $\sqrt{2}$ (cerca de $1{,}41v$).`,
            },
            {
              label: r`$4h$`,
              correct: true,
              feedback: r`Exato! Em $mgh=\frac{1}{2}mv^2$, dobrar $v$ deixa $v^2$ quatro vezes maior, exigindo uma altura $4h$.`,
            },
            {
              label: r`$\sqrt{2}\,h$`,
              feedback: r`A raiz vai na fórmula da velocidade, não na da altura: $h = \frac{v^2}{2g}$ cresce com o quadrado de $v$.`,
            },
          ],
        },
      ],
    },
    {
      id: "potencia-rendimento",
      title: "Potência e rendimento",
      blocks: [
        {
          type: "text",
          text: r`Subir uma escada andando devagar ou correndo realiza o **mesmo trabalho** $mgh$ contra a gravidade — afinal, você levou a mesma massa até a mesma altura. O que muda ao correr é a **rapidez** com que a energia é entregue: isso é a **potência**, medida no SI em **watts ($1\text{ W}=1\text{ J/s}$)**.`,
        },
        {
          type: "formula",
          title: "Potência média e rendimento",
          text: r`$$P_m = \frac{W}{\Delta t} = \frac{\Delta E}{\Delta t} = F\cdot v,\qquad \eta = \frac{P_{\text{útil}}}{P_{\text{total}}}$$ onde $P_{\text{total}}$ é a potência consumida (da tomada ou combustível), $P_{\text{útil}}$ é a parte efetivamente convertida na tarefa desejada e $\eta$ é o **rendimento** (entre $0$ e $1$, ou $0\%$ a $100\%$). A relação $P=Fv$ vale quando uma força constante $F$ atua no sentido da velocidade $v$.`,
        },
        {
          type: "text",
          text: r`Na conta de luz, a energia elétrica aparece em **quilowatt-hora ($\text{kWh}$)**: $$E(\text{kWh}) = P(\text{kW})\times \Delta t(\text{h}).$$ Como $1\text{ kW}=1000\text{ W}$ e $1\text{ h}=3600\text{ s}$, vale $1\text{ kWh}=1000\cdot 3600=3{,}6\times 10^6\text{ J}$.`,
        },
        {
          type: "warning",
          text: r`**Não confunda $\text{kW}$ com $\text{kWh}$!** Quilowatt ($\text{kW}$) mede **potência** (ritmo de gasto de energia). Quilowatt-hora ($\text{kWh}$) mede **energia** total consumida (potência multiplicada pelo tempo de uso) — e é por ela que você paga na conta de luz.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Potência útil vs. energia paga na conta de luz",
          open: true,
          statement: r`Um motor elétrico puxa $2500\text{ W}$ da tomada e trabalha com rendimento de $80\%$. (a) Qual é a potência útil disponível para erguer cargas? (b) Se ele funcionar por $2\text{ horas}$, quantos $\text{kWh}$ serão cobrados na conta de luz?`,
          understand: r`O rendimento $\eta=0{,}80$ reduz a potência que entra ($P_{\text{total}}$) para a que sai fazendo trabalho ($P_{\text{útil}}$). Já a companhia elétrica cobra por toda a energia que entrou pela tomada ($P_{\text{total}}$), incluindo o que virou calor no motor.`,
          steps: [
            r`**Potência útil:** usando $P_{\text{útil}}=\eta\cdot P_{\text{total}}$: $$P_{\text{útil}} = 0{,}80\cdot 2500 = 2000\text{ W}$$ (os outros $500\text{ W}$ se perdem em aquecimento e atrito interno).`,
            r`**Energia consumida da rede:** convertemos $P_{\text{total}}=2500\text{ W}=2{,}5\text{ kW}$ e multiplicamos pelas $2\text{ h}$: $$E = 2{,}5\text{ kW}\cdot 2\text{ h} = 5\text{ kWh}.$$`,
          ],
          answer: r`(a) $2000\text{ W}$ ($2\text{ kW}$); (b) $5\text{ kWh}$`,
          pitfalls: [
            r`Calcular a conta de luz usando $P_{\text{útil}}$ ($2\text{ kW}$) em vez de $P_{\text{total}}$ ($2{,}5\text{ kW}$). A energia perdida em calor também veio da rede elétrica!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um ferro de passar de $1000\text{ W}$ ($1\text{ kW}$) fica ligado durante $30\text{ minutos}$ ($0{,}5\text{ h}$). Quanta energia elétrica ele consome nesse tempo?`,
          options: [
            {
              label: r`$2\text{ kWh}$`,
              feedback: r`Você dividiu $1$ por $0{,}5$ em vez de multiplicar! Como $E=P\cdot\Delta t$, quanto menos tempo ligado, menos energia gasta.`,
            },
            {
              label: r`$0{,}5\text{ kWh}$`,
              correct: true,
              feedback: r`Certo! $E = 1\text{ kW}\times 0{,}5\text{ h} = 0{,}5\text{ kWh}$.`,
            },
            {
              label: r`$30\,000\text{ kWh}$`,
              feedback: r`Cuidado com as unidades: não multiplique $\text{W}$ por minutos! Passe para $\text{kW}$ ($1$) e horas ($0{,}5$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Uma força horizontal constante de $25\text{ N}$ empurra uma caixa por $8\text{ m}$ no mesmo sentido. Qual é o trabalho realizado?`,
        r`Use $W=Fd\cos 0^\circ$.`,
        [r`$W=25\cdot 8\cdot 1=200\text{ J}$.`],
        r`$200\text{ J}$`,
        {
          takeaway: r`Força na direção do deslocamento: $W=Fd$.`,
        },
      ),
      exm(
        r`Calcule a energia cinética de um carro de $1000\text{ kg}$ a $20\text{ m/s}$.`,
        r`Use $E_c=\frac{1}{2}mv^2$.`,
        [r`$E_c=\frac{1}{2}\cdot 1000\cdot 20^2=500\cdot 400=200\,000\text{ J}=200\text{ kJ}$.`],
        r`$200\text{ kJ}$ ($2\times 10^5\text{ J}$)`,
        {
          pitfalls: [r`Esquecer de elevar a velocidade ao quadrado.`],
          takeaway: r`Dobrar a velocidade quadruplica a energia cinética.`,
        },
      ),
      exm(
        r`Um chuveiro de $5000\text{ W}$ fica ligado por $12\text{ min}$ ($0{,}2\text{ h}$). Quanta energia consome em $\text{kWh}$?`,
        r`Passe a potência para $\text{kW}$ e multiplique pelo tempo em horas.`,
        [r`$P=5\text{ kW}\implies E=5\cdot 0{,}2=1\text{ kWh}$.`],
        r`$1\text{ kWh}$`,
        {
          takeaway: r`$\text{kWh}$ é unidade de **energia**, não de potência.`,
        },
      ),
    ],
    [
      exm(
        r`Um motor ergue uma carga de $200\text{ kg}$ a $15\text{ m}$ de altura em $10\text{ s}$ ($g=10\text{ m/s}^2$). Qual é a potência útil média do motor?`,
        r`O trabalho mínimo para erguer é $mgh$; divida pelo tempo.`,
        [
          r`$W=mgh=200\cdot 10\cdot 15=30\,000\text{ J}$.`,
          r`$P=\frac{30\,000}{10}=3000\text{ W}=3\text{ kW}$.`,
        ],
        r`$3000\text{ W}$ ($3\text{ kW}$)`,
        {
          takeaway: r`Para erguer em velocidade constante, $P_{\text{útil}}=mgh/\Delta t$.`,
        },
      ),
      exm(
        r`Uma mola de constante $k=400\text{ N/m}$ é comprimida em $0{,}2\text{ m}$ e solta um bloco de $0{,}5\text{ kg}$ numa mesa lisa. Qual a velocidade do bloco ao deixar a mola?`,
        r`Toda a energia elástica $\frac{1}{2}kx^2$ vira energia cinética $\frac{1}{2}mv^2$.`,
        [
          r`$\frac{1}{2}\cdot 400\cdot 0{,}2^2=\frac{1}{2}\cdot 0{,}5\cdot v^2\implies 8=0{,}25v^2\implies v^2=32\implies v=4\sqrt{2}\approx 5{,}66\text{ m/s}$.`,
        ],
        r`$4\sqrt{2}\text{ m/s}\approx 5{,}66\text{ m/s}$`,
        {
          takeaway: r`Mola sem atrito: $\frac{1}{2}kx^2=\frac{1}{2}mv^2$.`,
        },
      ),
    ],
    [
      exm(
        r`Um bloco de $2\text{ kg}$ desce do repouso de uma rampa de $5\text{ m}$ de altura e chega à base com $8\text{ m/s}$ ($g=10\text{ m/s}^2$). Quanta energia foi dissipada pelo atrito?`,
        r`Compare a energia mecânica inicial (no topo) com a final (na base).`,
        [
          r`Inicial: $E_i=mgh=2\cdot 10\cdot 5=100\text{ J}$.`,
          r`Final: $E_f=\frac{1}{2}mv^2=\frac{1}{2}\cdot 2\cdot 8^2=64\text{ J}$.`,
          r`Dissipada: $100-64=36\text{ J}$ (trabalho do atrito: $-36\text{ J}$).`,
        ],
        r`$36\text{ J}$`,
        {
          takeaway: r`Com atrito, $E_{\text{dissipada}}=E_{m,\text{inicial}}-E_{m,\text{final}}$.`,
        },
      ),
      exm(
        r`Uma bomba elétrica consome $2000\text{ W}$ da rede com rendimento de $75\%$. Quanta água (em kg) ela consegue elevar a $10\text{ m}$ de altura em $1\text{ minuto}$ ($g=10\text{ m/s}^2$)?`,
        r`Ache a potência útil ($0{,}75\times 2000$), multiplique por $60\text{ s}$ e iguale a $mgh$.`,
        [
          r`$P_{\text{útil}}=0{,}75\cdot 2000=1500\text{ W}$.`,
          r`Energia útil em $60\text{ s}$: $E=1500\cdot 60=90\,000\text{ J}$.`,
          r`$mgh=90\,000\implies m\cdot 10\cdot 10=90\,000\implies m=900\text{ kg}$ ($900\text{ L}$).`,
        ],
        r`$900\text{ kg}$ ($900\text{ L}$)`,
        {
          takeaway: r`Rendimento sempre reduz a potência total para a potência útil: $P_{\text{útil}}=\eta P_{\text{total}}$.`,
        },
      ),
    ],
    [
      exm(
        r`Um carro de $1200\text{ kg}$ sobe uma rampa com velocidade constante de $15\text{ m/s}$, ganhando $1{,}5\text{ m}$ de altura por segundo, contra uma força de resistência do ar e pneus de $400\text{ N}$ ($g=10\text{ m/s}^2$). Qual potência útil o motor entrega?`,
        r`A potência total vence tanto a resistência ($F_{\text{res}}v$) quanto o ganho de energia potencial por segundo ($mg\frac{\Delta h}{\Delta t}$).`,
        [
          r`Contra a resistência: $P_1=400\cdot 15=6000\text{ W}$.`,
          r`Contra a gravidade: $P_2=mg\frac{\Delta h}{\Delta t}=1200\cdot 10\cdot 1{,}5=18\,000\text{ W}$.`,
          r`Potência útil total: $P=6000+18\,000=24\,000\text{ W}=24\text{ kW}$.`,
        ],
        r`$24\text{ kW}$`,
        {
          takeaway: r`Em velocidade constante, a potência do motor é a soma das taxas de trabalho contra cada força resistente.`,
        },
      ),
    ],
  ],
  moreTopics: ["Trabalho e energia", "Conservação de energia", "Potência e rendimento"],
};

export const fbTermologiaBasica: Lesson = {
  slug: "termologia-basica",
  title: "Temperatura, calor e mudanças de estado",
  summary:
    "Escalas Celsius, Kelvin e Fahrenheit, calor sensível, calor latente, equilíbrio térmico e propagação de calor.",
  goals: [
    "Converter temperaturas e variações de temperatura entre Celsius, Kelvin e Fahrenheit",
    "Distinguir temperatura (estado) de calor (energia em trânsito)",
    "Calcular calor sensível e calor latente em aquecimentos e mudanças de fase",
    "Resolver problemas de equilíbrio térmico em calorímetros e reconhecer condução, convecção e irradiação",
  ],
  sections: [
    {
      id: "escalas",
      title: "Temperatura e escalas termométricas",
      blocks: [
        {
          type: "text",
          text: r`No cotidiano dizemos "estou com calor", mas na Física **temperatura** e **calor** são coisas bem diferentes. **Temperatura** mede o grau de agitação das moléculas de um corpo (uma propriedade daquele objeto num dado instante). Já **calor** é a energia térmica em **trânsito**, fluindo espontaneamente do corpo mais quente para o mais frio até os dois atingirem a mesma temperatura (**equilíbrio térmico**).`,
        },
        {
          type: "intuition",
          title: "Por que a Física prefere a escala Kelvin?",
          text: r`A escala Celsius colocou o $0$ no ponto de fusão do gelo por praticidade, o que cria temperaturas negativas como $-15\,^\circ\text{C}$. Mas moléculas não têm "agitação negativa"! A escala **Kelvin** (escala absoluta) coloca o $0\text{ K}$ (aprox. $-273\,^\circ\text{C}$) onde a agitação térmica é mínima — por isso não existe Kelvin negativo. Além disso, o tamanho de $1\text{ K}$ é idêntico ao de $1\,^\circ\text{C}$.`,
        },
        {
          type: "formula",
          title: "Conversão entre Celsius, Kelvin e Fahrenheit",
          text: r`$$T_K = T_C + 273 \qquad\qquad \frac{T_C}{5} = \frac{T_F - 32}{9}$$ Para **variações** de temperatura: $$\Delta T_K = \Delta T_C \qquad\qquad \frac{\Delta T_C}{5}=\frac{\Delta T_F}{9}$$ A fração $5/9$ vem das divisões entre gelo e ebulição da água: $100$ graus na Celsius ($0$ a $100$) equivalem a $180$ graus na Fahrenheit ($32$ a $212$), e $\frac{100}{180}=\frac{5}{9}$.`,
        },
        {
          type: "warning",
          text: r`**Atenção com variações ($\Delta T$):** se a temperatura sobe $10\,^\circ\text{C}$, em Kelvin ela também sobe **$10\text{ K}$** (e **não** $283\text{ K}$!), e em Fahrenheit ela sobe $10\cdot\frac{9}{5}=18\,^\circ\text{F}$ (sem somar $32$!). O $+273$ e o $-32$ servem apenas para converter uma temperatura fixa, nunca uma diferença.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Temperatura fixa vs. variação de temperatura",
          open: true,
          statement: r`Numa tarde, a temperatura de uma sala sobe de $20\,^\circ\text{C}$ para $35\,^\circ\text{C}$. (a) Qual é a temperatura final em Kelvin e em Fahrenheit? (b) De quanto foi a variação $\Delta T$ em Kelvin e em Fahrenheit?`,
          understand: r`No item (a) queremos converter um **valor** de temperatura ($35\,^\circ\text{C}$). No item (b) queremos converter uma **variação** ($\Delta T_C = 35-20=15\,^\circ\text{C}$).`,
          steps: [
            r`**Item (a) — Temperatura final ($35\,^\circ\text{C}$):** em Kelvin, somamos $273$: $$T_K = 35 + 273 = 308\text{ K}.$$ Em Fahrenheit, usamos $\frac{T_C}{5}=\frac{T_F-32}{9}$: $$\frac{35}{5} = \frac{T_F-32}{9} \implies 7 = \frac{T_F-32}{9} \implies T_F - 32 = 63 \implies T_F = 95\,^\circ\text{F}.$$`,
            r`**Item (b) — Variação ($\Delta T_C = 15\,^\circ\text{C}$):** em Kelvin, a variação é igual à de Celsius: $$\Delta T_K = 15\text{ K}.$$ Em Fahrenheit, multiplicamos por $9/5$: $$\frac{15}{5} = \frac{\Delta T_F}{9} \implies \Delta T_F = 3\cdot 9 = 27\,^\circ\text{F}.$$`,
          ],
          answer: r`(a) $308\text{ K}$ e $95\,^\circ\text{F}$; (b) $\Delta T_K=15\text{ K}$ e $\Delta T_F=27\,^\circ\text{F}$`,
          takeaway: r`Pergunte sempre se a questão pede "a temperatura" (use $T_K=T_C+273$ e $T_F-32$) ou "a variação/aumento/queda" (use $\Delta T_K=\Delta T_C$ e $\Delta T_F=1{,}8\,\Delta T_C$).`,
        },
        {
          type: "checkpoint",
          question: r`A febre de um paciente caiu de $40\,^\circ\text{C}$ para $37\,^\circ\text{C}$. Qual foi essa **variação** de temperatura na escala Kelvin?`,
          options: [
            {
              label: r`$-3\text{ K}$`,
              correct: true,
              feedback: r`Perfeito! Como $1\text{ K}$ tem o mesmo tamanho de $1\,^\circ\text{C}$, uma queda de $3\,^\circ\text{C}$ é uma queda de $3\text{ K}$.`,
            },
            {
              label: r`$270\text{ K}$`,
              feedback: r`Você somou $273$ numa variação! Veja: $(37+273)-(40+273) = 310 - 313 = -3\text{ K}$. O $273$ cancela na subtração.`,
            },
            {
              label: r`$-276\text{ K}$`,
              feedback: r`Não se subtrai $273$ para achar uma variação: a diferença entre duas temperaturas em Kelvin é idêntica à diferença em Celsius.`,
            },
          ],
        },
      ],
    },
    {
      id: "calorimetria",
      title: "Calor sensível, calor latente e equilíbrio térmico",
      blocks: [
        {
          type: "text",
          text: r`Quando uma substância pura recebe ou perde calor (a pressão constante), duas coisas podem acontecer — **nunca ao mesmo tempo**: ou a **temperatura muda** (**calor sensível**), ou o **estado físico muda** enquanto a temperatura fica congelada num patamar (**calor latente**).`,
        },
        {
          type: "formula",
          title: "Equações fundamentais da calorimetria",
          text: r`$$Q_{\text{sensível}} = m\cdot c\cdot \Delta T \qquad\qquad Q_{\text{latente}} = m\cdot L$$ Em sistema isolado (calorímetro ideal): $$\sum Q = 0 \quad (\text{soma de todo calor cedido e recebido} = 0)$$ Aqui $m$ é a massa ($\text{g}$ ou $\text{kg}$), $\Delta T = T_{\text{final}}-T_{\text{inicial}}$ (assim, quem esquenta tem $Q>0$ e quem esfria tem $Q<0$), $c$ é o **calor específico** (indica quanta energia $1\text{ g}$ precisa para mudar $1\,^\circ\text{C}$) e $L$ é o **calor latente** (energia por grama para derreter ou ferver).`,
        },
        {
          type: "text",
          text: r`Para a água, vale guardar os valores clássicos de prova: $c_{\text{água}}=1\text{ cal/(g}\cdot^\circ\text{C)}\approx 4{,}2\text{ J/(g}\cdot^\circ\text{C)}$, $L_{\text{fusão}}=80\text{ cal/g}$ (a $0\,^\circ\text{C}$) e $L_{\text{vaporização}}=540\text{ cal/g}$ (a $100\,^\circ\text{C}$). Note que o calor específico da água é altíssimo: ela demora muito mais para esquentar ou esfriar que metais como ferro ($c\approx 0{,}1$) ou areia ($c\approx 0{,}2$).`,
        },
        {
          type: "recipe",
          title: "Passo a passo para problemas de equilíbrio térmico",
          steps: [
            r`Liste cada corpo participante com sua massa $m$, calor específico $c$ e temperatura inicial $T_i$.`,
            r`Confira se algum corpo cruza $0\,^\circ\text{C}$ ou $100\,^\circ\text{C}$ (no caso da água). Se houver gelo a $0\,^\circ\text{C}$, teste primeiro se a água quente tem calor suficiente para derretê-lo todo.`,
            r`Escreva $Q=mc(T_f-T_i)$ usando sempre **$T_{\text{final}}-T_{\text{inicial}}$** — assim os sinais $+$ e $-$ saem certos automaticamente.`,
            r`Some todos os calores, iguale a zero ($\sum Q=0$) e resolva para $T_f$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Mistura de água quente e fria",
          open: true,
          statement: r`Misturam-se $200\text{ g}$ de água a $80\,^\circ\text{C}$ com $300\text{ g}$ de água a $30\,^\circ\text{C}$ num recipiente isolado. Qual é a temperatura final de equilíbrio?`,
          understand: r`Como o recipiente é isolado, nenhum calor escapa para fora: o calor perdido pela água quente ($Q_1 < 0$) é exatamente o calor ganho pela água fria ($Q_2 > 0$), logo $Q_1+Q_2=0$. Como ambas já são água líquida entre $30\,^\circ\text{C}$ e $80\,^\circ\text{C}$, não há mudança de estado.`,
          steps: [
            r`**Monte $Q_1 + Q_2 = 0$** usando $c=1\text{ cal/(g}\cdot^\circ\text{C)}$ e $\Delta T = T_f - T_i$: $$200\cdot 1\cdot (T_f - 80) + 300\cdot 1\cdot (T_f - 30) = 0.$$`,
            r`**Simplifique antes de multiplicar** dividindo a equação toda por $100$: $$2(T_f - 80) + 3(T_f - 30) = 0.$$`,
            r`**Distribua e isole $T_f$:** $$2T_f - 160 + 3T_f - 90 = 0 \implies 5T_f = 250 \implies T_f = 50\,^\circ\text{C}.$$`,
          ],
          answer: r`$50\,^\circ\text{C}$`,
          takeaway: r`Conferência intuitiva: a média simples seria $55\,^\circ\text{C}$, mas como há mais água fria ($300\text{ g}$) do que quente ($200\text{ g}$), o equilíbrio fica mais perto de $30\,^\circ\text{C}$ ($50\,^\circ\text{C}$).`,
        },
        {
          type: "checkpoint",
          question: r`Dois blocos de mesma massa — um de alumínio ($c=0{,}22\text{ cal/(g}\cdot^\circ\text{C)}$) e outro de água ($c=1{,}0\text{ cal/(g}\cdot^\circ\text{C)}$) — recebem a **mesma quantidade de calor** $Q$. Qual deles sofre maior aumento de temperatura?`,
          options: [
            {
              label: r`O de alumínio, porque tem menor calor específico`,
              correct: true,
              feedback: r`Isso! Em $\Delta T = \frac{Q}{mc}$, quanto menor o calor específico $c$, mais a temperatura dispara com a mesma energia.`,
            },
            {
              label: r`O de água, porque tem maior calor específico`,
              feedback: r`Ao contrário: $c$ alto significa que a substância "resiste" a mudar de temperatura, exigindo muito mais calor para subir $1\,^\circ\text{C}$.`,
            },
            {
              label: r`Os dois aumentam exatamente igual`,
              feedback: r`Só subiriam igual se tivessem o mesmo produto $mc$. Como $c$ é diferente, $\Delta T$ também é.`,
            },
          ],
        },
      ],
    },
    {
      id: "propagacao",
      title: "Como o calor se propaga",
      blocks: [
        {
          type: "text",
          text: r`O calor sempre viaja do mais quente para o mais frio, mas ele pode pegar três caminhos físicos diferentes dependendo de existir um sólido, um fluido em movimento ou até o vazio:`,
        },
        {
          type: "list",
          items: [
            r`**Condução:** as partículas vibram e passam agitação para as vizinhas, **sem transporte de matéria**. Predomina nos sólidos (ex.: cabo metálico da panela esquentando no fogo).`,
            r`**Convecção:** o fluido quente (menos denso) sobe e o fluido frio (mais denso) desce, formando correntes circulares **com movimento de matéria**. Só ocorre em líquidos e gases (ex.: ar-condicionado instalado no alto da parede).`,
            r`**Irradiação:** energia transmitida por ondas eletromagnéticas (infravermelho). É a **única** forma de propagação que atravessa o **vácuo** (ex.: calor do Sol chegando à Terra).`,
          ],
        },
        {
          type: "compare",
          title: "Condução vs. Convecção (onde os alunos confundem)",
          left: {
            label: "Condução",
            tone: "neutral",
            items: [
              r`Acontece principalmente em **sólidos**.`,
              r`Os átomos **não saem do lugar**; apenas passam vibração adiante.`,
              r`Metais conduzem muito bem; madeira, isopor e ar parado são ótimos isolantes.`,
            ],
          },
          right: {
            label: "Convecção",
            tone: "good",
            items: [
              r`Só acontece em **fluidos** (líquidos e gases).`,
              r`A matéria **circula** de verdade por diferença de densidade (quente sobe, frio desce).`,
              r`Explica brisas marítimas, água fervendo na panela e congelador no alto da geladeira.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "O cobertor não esquenta — você é quem esquenta o cobertor!",
          text: r`No inverno, o cobertor não produz calor nenhum: ele apenas aprisiona uma camada de ar parado ao redor do seu corpo, bloqueando a **condução** e a **convecção** para fora. A garrafa térmica usa os três mecanismos ao mesmo tempo: tem **vácuo** entre as paredes (barra condução e convecção), vidro **espelhado** (reflete a irradiação) e tampa isolante.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Identificando o mecanismo em situações reais",
          open: true,
          statement: r`Identifique o principal processo de propagação de calor em cada caso: (a) congelador posicionado na parte de cima da geladeira; (b) colher de metal esquentando dentro de uma xícara de chá; (c) aquecimento da Terra pela luz solar.`,
          understand: r`Pergunte: a matéria está circulando em fluido (convecção), vibrando parada num sólido (condução) ou viajando pelo vácuo por ondas (irradiação)?`,
          steps: [
            r`**(a) Congelador no alto:** o ar esfriado lá em cima fica mais denso e **desce**, enquanto o ar mais quente lá de baixo sobe para ser resfriado. Há circulação de fluido $\implies$ **convecção**.`,
            r`**(b) Colher de metal no chá:** o calor sobe pelo cabo sólido sem o metal se deslocar, passando vibração entre os átomos e elétrons $\implies$ **condução**.`,
            r`**(c) Sol aquecendo a Terra:** entre o Sol e a Terra existe quase apenas vácuo, onde condução e convecção são impossíveis $\implies$ **irradiação**.`,
          ],
          answer: r`(a) Convecção; (b) Condução; (c) Irradiação`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Converta $27\,^\circ\text{C}$ para Kelvin e $68\,^\circ\text{F}$ para Celsius.`,
        r`Use $T_K=T_C+273$ e $T_C/5=(T_F-32)/9$.`,
        [
          r`$T_K=27+273=300\text{ K}$.`,
          r`$\frac{T_C}{5}=\frac{68-32}{9}=\frac{36}{9}=4\implies T_C=20\,^\circ\text{C}$.`,
        ],
        r`$300\text{ K}$ e $20\,^\circ\text{C}$`,
        {
          takeaway: r`Temperatura ambiente ($27\,^\circ\text{C}$) é $300\text{ K}$ — número redondo muito usado em provas.`,
        },
      ),
      exm(
        r`Quanto calor é necessário para aquecer $500\text{ g}$ de água de $20\,^\circ\text{C}$ até $60\,^\circ\text{C}$? ($c=1\text{ cal/(g}\cdot^\circ\text{C)}$)`,
        r`Use $Q=mc\Delta T$.`,
        [r`$Q=500\cdot 1\cdot (60-20)=500\cdot 40=20\,000\text{ cal}=20\text{ kcal}$.`],
        r`$20\,000\text{ cal}$ ($20\text{ kcal}$)`,
        {
          takeaway: r`Confira se $m$ está em gramas quando $c$ está em $\text{cal/(g}\cdot^\circ\text{C)}$.`,
        },
      ),
      exm(
        r`Por que uma garrafa térmica tem paredes espelhadas e vácuo entre elas?`,
        r`Relacione cada recurso a um processo de propagação de calor.`,
        [
          r`O **vácuo** bloqueia condução e convecção (que precisam de meio material).`,
          r`As paredes **espelhadas** refletem o infravermelho, reduzindo a irradiação.`,
        ],
        r`Vácuo bloqueia condução/convecção; espelho reduz irradiação`,
        {
          takeaway: r`No vácuo, só existe irradiação.`,
        },
      ),
    ],
    [
      exm(
        r`Quanto calor é necessário para transformar $100\text{ g}$ de gelo a $0\,^\circ\text{C}$ em água líquida a $20\,^\circ\text{C}$? ($L_f=80\text{ cal/g}$, $c_{\text{água}}=1\text{ cal/(g}\cdot^\circ\text{C)}$)`,
        r`Faça em duas etapas: derreter o gelo ($Q=mL$) e depois aquecer a água ($Q=mc\Delta T$).`,
        [
          r`Fusão a $0\,^\circ\text{C}$: $Q_1=100\cdot 80=8000\text{ cal}$.`,
          r`Aquecimento de $0$ a $20\,^\circ\text{C}$: $Q_2=100\cdot 1\cdot 20=2000\text{ cal}$.`,
          r`Total: $Q=8000+2000=10\,000\text{ cal}=10\text{ kcal}$.`,
        ],
        r`$10\,000\text{ cal}$ ($10\text{ kcal}$)`,
        {
          pitfalls: [r`Esquecer a etapa de calor latente e calcular apenas $mc\Delta T$.`],
          takeaway: r`Toda vez que cruzar $0\,^\circ\text{C}$ ou $100\,^\circ\text{C}$ na água, inclua o calor latente.`,
        },
      ),
      exm(
        r`Um bloco de ferro de $400\text{ g}$ ($c=0{,}1\text{ cal/(g}\cdot^\circ\text{C)}$) a $100\,^\circ\text{C}$ é colocado em $200\text{ g}$ de água ($c=1$) a $28\,^\circ\text{C}$. Qual a temperatura de equilíbrio?`,
        r`Aplique $Q_{\text{ferro}}+Q_{\text{água}}=0$.`,
        [
          r`$400\cdot 0{,}1\cdot (T_f-100)+200\cdot 1\cdot (T_f-28)=0$.`,
          r`$40(T_f-100)+200(T_f-28)=0\implies (T_f-100)+5(T_f-28)=0$.`,
          r`$6T_f=240\implies T_f=40\,^\circ\text{C}$.`,
        ],
        r`$40\,^\circ\text{C}$`,
        {
          takeaway: r`A água tem calor específico alto, então sua temperatura varia bem menos que a dos metais.`,
        },
      ),
    ],
    [
      exm(
        r`Em qual temperatura a escala Celsius e a escala Fahrenheit marcam exatamente o mesmo número?`,
        r`Faça $T_C=T_F=x$ na equação $\frac{T_C}{5}=\frac{T_F-32}{9}$.`,
        [
          r`$\frac{x}{5}=\frac{x-32}{9}\implies 9x=5x-160\implies 4x=-160\implies x=-40$.`,
        ],
        r`$-40\,^\circ\text{C} = -40\,^\circ\text{F}$`,
        {
          takeaway: r`$-40$ é o único ponto em que Celsius e Fahrenheit coincidem.`,
        },
      ),
      exm(
        r`Um ebulidor de $420\text{ W}$ aquece $500\text{ g}$ de água de $20\,^\circ\text{C}$ até $80\,^\circ\text{C}$ sem perdas ($c=4{,}2\text{ J/(g}\cdot^\circ\text{C)}$). Quanto tempo leva?`,
        r`Calcule $Q$ em joules e use $P=Q/\Delta t$.`,
        [
          r`$Q=500\cdot 4{,}2\cdot 60=126\,000\text{ J}$.`,
          r`$\Delta t=\frac{126\,000}{420}=300\text{ s}=5\text{ min}$.`,
        ],
        r`$300\text{ s}$ ($5\text{ min}$)`,
        {
          takeaway: r`Quando potência está em watts ($\text{J/s}$), use o calor específico em joules ($4{,}2\text{ J/(g}\cdot^\circ\text{C)}$).`,
        },
      ),
    ],
    [
      exm(
        r`Colocam-se $100\text{ g}$ de gelo a $0\,^\circ\text{C}$ em $200\text{ g}$ de água a $30\,^\circ\text{C}$ ($L_f=80\text{ cal/g}$, $c=1$). Todo o gelo derrete? Qual é a temperatura final e quanta massa de gelo sobra?`,
        r`Compare o calor máximo que a água pode ceder até $0\,^\circ\text{C}$ com o calor necessário para derreter todo o gelo.`,
        [
          r`Calor máximo cedido pela água até $0\,^\circ\text{C}$: $Q_{\text{água}}=200\cdot 1\cdot 30=6000\text{ cal}$.`,
          r`Calor para derreter todo o gelo: $Q_{\text{gelo}}=100\cdot 80=8000\text{ cal}$.`,
          r`Como $6000 < 8000$, nem todo o gelo derrete! O equilíbrio fica em $0\,^\circ\text{C}$.`,
          r`Massa derretida: $m=\frac{6000}{80}=75\text{ g}\implies$ sobram $100-75=25\text{ g}$ de gelo.`,
        ],
        r`Não derrete tudo: $T_f=0\,^\circ\text{C}$ e sobram $25\text{ g}$ de gelo`,
        {
          takeaway: r`Com gelo e água, sempre teste primeiro se a água tem calor suficiente para derreter todo o gelo.`,
        },
      ),
    ],
  ],
  moreTopics: ["Escalas termométricas", "Calorimetria", "Propagação de calor"],
};

export const fbOndasEletricidadeBasica: Lesson = {
  slug: "ondas-eletricidade-basica",
  title: "Ondas, óptica e eletricidade básica",
  summary:
    "Equação fundamental das ondas, som vs. luz, refração, corrente elétrica, 1ª Lei de Ohm, potência elétrica e circuitos em série e paralelo.",
  goals: [
    "Relacionar velocidade, frequência, período e comprimento de onda ($v=\\lambda f$)",
    "Diferenciar ondas mecânicas e eletromagnéticas e calcular índice de refração",
    "Aplicar a 1ª Lei de Ohm ($U=Ri$) e as fórmulas de potência elétrica",
    "Calcular resistência equivalente em associações simples em série e paralelo",
  ],
  sections: [
    {
      id: "ondas-optica",
      title: "Ondas e luz: o essencial",
      blocks: [
        {
          type: "text",
          text: r`Quando você balança uma corda ou fala com alguém, a corda e o ar não viajam até o outro lado da sala — o que se propaga é uma perturbação levando **energia** (e não matéria). **Ondas mecânicas** (som, ondas no mar, cordas) precisam de um meio material para existir; já **ondas eletromagnéticas** (luz, rádio, Wi-Fi, raios X) viajam até no vácuo, a $c=3\times 10^8\text{ m/s}$.`,
        },
        {
          type: "intuition",
          title: "Como entender v = λf sem decorar",
          text: r`Imagine um trem passando por uma estação onde cada vagão mede $\lambda$ metros (comprimento de onda). Se passam $f$ vagões por segundo (frequência, em $\text{Hz}$), quantos metros de trem atravessam a plataforma a cada segundo? Exatamente o tamanho de um vagão vezes a quantidade por segundo: $v = \lambda \cdot f$!`,
        },
        {
          type: "formula",
          title: "Equação fundamental da ondulatória e refração",
          text: r`$$T = \frac{1}{f},\qquad v = \lambda f,\qquad n = \frac{c}{v}$$ onde $f$ é a **frequência** ($\text{Hz}$, quantas oscilações por segundo a fonte produz), $T$ é o **período** ($\text{s}$, tempo de uma oscilação), $\lambda$ é o **comprimento de onda** ($\text{m}$, distância entre duas cristas seguidas), $v$ é a velocidade da onda no meio ($\text{m/s}$) e $n$ é o **índice de refração** do meio ($n\ge 1$).`,
        },
        {
          type: "warning",
          text: r`**Regra de ouro da refração (mudança de meio):** quando a luz entra na água ou o som passa do ar para a água, a velocidade $v$ e o comprimento de onda $\lambda$ mudam, mas a **frequência $f$ NUNCA muda** — porque quem define o ritmo das oscilações é a fonte emissora, não o meio!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Luz passando do ar para a água",
          open: true,
          statement: r`Uma luz vermelha de frequência $f=4\times 10^{14}\text{ Hz}$ viaja no ar ($v\approx c=3\times 10^8\text{ m/s}$) e entra na água ($n=4/3$). Calcule: (a) o comprimento de onda no ar; (b) a velocidade da luz na água; (c) a frequência e o comprimento de onda dentro da água.`,
          understand: r`Em $n=c/v$, quanto maior $n$, mais devagar a luz anda. Ao cruzar do ar para a água, $f$ se mantém idêntica e $\lambda$ diminui na mesma proporção que $v$.`,
          steps: [
            r`**No ar:** usando $v=\lambda f$: $$\lambda_{\text{ar}} = \frac{c}{f} = \frac{3\times 10^8}{4\times 10^{14}} = 0{,}75\times 10^{-6}\text{ m} = 7{,}5\times 10^{-7}\text{ m}.$$`,
            r`**Velocidade na água:** usando $n=\frac{c}{v_{\text{água}}}$: $$v_{\text{água}} = \frac{3\times 10^8}{4/3} = \frac{9}{4}\times 10^8 = 2{,}25\times 10^8\text{ m/s}.$$`,
            r`**Frequência e $\lambda$ na água:** a frequência **não muda** ($f=4\times 10^{14}\text{ Hz}$). Logo: $$\lambda_{\text{água}} = \frac{v_{\text{água}}}{f} = \frac{2{,}25\times 10^8}{4\times 10^{14}} = 5{,}625\times 10^{-7}\text{ m}.$$`,
          ],
          answer: r`(a) $7{,}5\times 10^{-7}\text{ m}$; (b) $2{,}25\times 10^8\text{ m/s}$; (c) $f=4\times 10^{14}\text{ Hz}$ e $\lambda=5{,}625\times 10^{-7}\text{ m}$`,
          takeaway: r`Na refração da luz: $n$ sobe $\implies$ $v$ cai $\implies$ $\lambda$ cai na mesma razão, com $f$ travada pela fonte.`,
        },
        {
          type: "checkpoint",
          question: r`Um feixe de luz passa do ar ($n\approx 1$) para o vidro ($n=1{,}5$). O que acontece com sua velocidade $v$, seu comprimento de onda $\lambda$ e sua frequência $f$?`,
          options: [
            {
              label: r`$v$ e $\lambda$ diminuem, enquanto $f$ permanece constante`,
              correct: true,
              feedback: r`Perfeito! A frequência depende só da fonte; como $n$ aumentou, $v=c/n$ diminui e $\lambda=v/f$ diminui junto.`,
            },
            {
              label: r`$v$, $\lambda$ e $f$ diminuem todos juntos`,
              feedback: r`A frequência nunca muda na refração! Se ela mudasse, a cor de um objeto mudaria só porque você colocou óculos de vidro.`,
            },
            {
              label: r`$v$ diminui, enquanto $\lambda$ e $f$ permanecem constantes`,
              feedback: r`Se $f$ fica constante e $v$ cai em $v=\lambda f$, o comprimento de onda $\lambda$ precisa cair junto para manter a igualdade.`,
            },
          ],
        },
      ],
    },
    {
      id: "ohm-potencia",
      title: "Corrente, tensão, Lei de Ohm e potência elétrica",
      blocks: [
        {
          type: "text",
          text: r`Para entender circuitos elétricos sem abstração demais, vale olhar para as três grandezas que controlam qualquer aparelho ligado na tomada:`,
        },
        {
          type: "intuition",
          title: "A analogia da caixa d'água",
          text: r`Imagine água descendo por um cano: a **tensão ($U$, em volts $\text{V}$)** é a pressão que empurra as cargas; a **corrente ($i$, em ampères $\text{A}$)** é a vazão de carga por segundo ($i=\Delta Q/\Delta t$); e a **resistência ($R$, em ohms $\Omega$)** é um estreitamento no cano que dificulta a passagem. Maior pressão ($U$) aumenta a vazão ($i$); maior aperto ($R$) diminui a vazão.`,
        },
        {
          type: "formula",
          title: "1ª Lei de Ohm e potência elétrica",
          text: r`$$U = R\cdot i \qquad\qquad P = U\cdot i = R\cdot i^2 = \frac{U^2}{R}$$ A potência $P$ (em watts, $\text{W}$) mede quanta energia elétrica vira calor, luz ou movimento por segundo. As três expressões de potência são equivalentes (basta substituir $U=Ri$ ou $i=U/R$ em $P=Ui$).`,
        },
        {
          type: "warning",
          text: r`**Qual fórmula de potência escolher na hora da comparação?** Olhe primeiro para o que está **fixo**! Se os aparelhos estão na mesma tomada (**$U$ constante**), use $P=\frac{U^2}{R}$: **menor resistência dá maior potência** (por isso o modo "Inverno" do chuveiro reduz $R$!). Se estão ligados em série (**$i$ constante**), use $P=Ri^2$: aí o maior $R$ dissipa mais.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Corrente e resistência de um chuveiro",
          open: true,
          statement: r`Um chuveiro de $4400\text{ W}$ funciona ligado numa rede de $220\text{ V}$. Qual é a corrente elétrica que passa por ele e qual é a resistência do chuveiro?`,
          understand: r`Temos potência $P$ e tensão $U$. Com $P=Ui$ descobrimos direto a corrente $i$, e depois usamos a 1ª Lei de Ohm ($U=Ri$) para achar $R$.`,
          steps: [
            r`**Ache a corrente $i$:** usando $P=Ui$: $$4400 = 220\cdot i \implies i = \frac{4400}{220} = 20\text{ A}.$$`,
            r`**Ache a resistência $R$:** usando $U=Ri$: $$220 = R\cdot 20 \implies R = \frac{220}{20} = 11\,\Omega.$$`,
            r`**Atalho opcional com $P=U^2/R$:** também poderíamos achar $R$ direto sem passar por $i$: $4400 = \frac{220^2}{R} = \frac{48\,400}{R} \implies R = 11\,\Omega$.`,
          ],
          answer: r`$i=20\text{ A}$ e $R=11\,\Omega$`,
          takeaway: r`Com $P$ e $U$ nominais do aparelho, você sempre acha $i=P/U$ e $R=U^2/P$.`,
        },
      ],
    },
    {
      id: "serie-paralelo",
      title: "Resistores em série e em paralelo",
      blocks: [
        {
          type: "text",
          text: r`Quando vários resistores são ligados juntos, tudo depende de **como** a corrente percorre o caminho: em fila única (**série**) ou se dividindo em ramos separados (**paralelo**).`,
        },
        {
          type: "formula",
          title: "Associação de resistores",
          text: r`$$\text{Série (mesma corrente): } R_{\text{eq}} = R_1 + R_2 + \dots$$ $$\text{Paralelo (mesma tensão): } \frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots \quad\left(\text{para dois: } R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}\right)$$ Se houver $n$ resistores **iguais** de valor $R$ em paralelo, a conta encurta ainda mais: $R_{\text{eq}} = \dfrac{R}{n}$.`,
        },
        {
          type: "compare",
          title: "Série vs. Paralelo num piscar de olhos",
          left: {
            label: "Em série (um caminho só)",
            tone: "neutral",
            items: [
              r`**Mesma corrente ($i$)** atravessa todos; a tensão $U$ da fonte se divide entre eles.`,
              r`$R_{\text{eq}}$ é sempre **maior** que o maior resistor (somam-se obstáculos).`,
              r`Se um queimar ou abrir a chave, **todos param**.`,
            ],
          },
          right: {
            label: "Em paralelo (caminhos separados)",
            tone: "good",
            items: [
              r`**Mesma tensão ($U$)** em todos os ramos; a corrente total se divide.`,
              r`$R_{\text{eq}}$ é sempre **menor** que o menor resistor (mais caminhos abertos facilitam a passagem).`,
              r`Se você desliga um aparelho em casa, **os outros continuam** — por isso tomadas são em paralelo!`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como resolver um circuito misto sem se perder",
          steps: [
            r`Olhe de dentro para fora e ache um grupo que esteja claramente só em **série** (mesmo fio sem bifurcação) ou só em **paralelo** (preso exatamente nos mesmos dois pontos).`,
            r`Troque esse grupo pela sua $R_{\text{eq}}$ e redesenhe o circuito mais enxuto.`,
            r`Repita até sobrar **um único** resistor equivalente $R_{\text{eq,total}}$ ligado à fonte.`,
            r`Calcule a corrente total $i_{\text{total}}=U_{\text{fonte}}/R_{\text{eq,total}}$ e, se precisar, volte usando $U=Ri$ para achar tensão ou corrente em cada ramo.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Circuito misto completo",
          open: true,
          statement: r`Dois resistores de $10\,\Omega$ em paralelo estão ligados em série com um resistor de $5\,\Omega$, e o conjunto inteiro é conectado a uma bateria de $20\text{ V}$. Calcule $R_{\text{eq}}$, a corrente total e a corrente em cada resistor de $10\,\Omega$.`,
          understand: r`Primeiro juntamos os dois resistores de $10\,\Omega$ que estão em paralelo (mesmos terminais), depois somamos com o de $5\,\Omega$ em série, achamos a corrente total e por fim vemos como ela se divide no paralelo.`,
          steps: [
            r`**Passo 1 — Resolva o paralelo:** como são dois resistores iguais de $10\,\Omega$, podemos usar o atalho $R/n$ (ou produto pela soma): $$R_p = \frac{10}{2} = 5\,\Omega.$$`,
            r`**Passo 2 — Some com o resistor em série:** agora $R_p=5\,\Omega$ está em fila única com o outro resistor de $5\,\Omega$: $$R_{\text{eq}} = 5 + 5 = 10\,\Omega.$$`,
            r`**Passo 3 — Corrente total da bateria:** $$i_{\text{total}} = \frac{U}{R_{\text{eq}}} = \frac{20}{10} = 2\text{ A}.$$ Essa corrente inteira ($2\text{ A}$) passa pelo resistor de $5\,\Omega$ (que consome $U_5 = 5\cdot 2 = 10\text{ V}$).`,
            r`**Passo 4 — Divisão no paralelo:** nos resistores de $10\,\Omega$ chegam os $2\text{ A}$ que se dividem igualmente por terem resistências iguais: $1\text{ A}$ em cada (conferência: $10\cdot 1 = 10\text{ V}$, somando $10\text{ V}+10\text{ V}=20\text{ V}$ da bateria!).`,
          ],
          answer: r`$R_{\text{eq}}=10\,\Omega$, $i_{\text{total}}=2\text{ A}$ e $1\text{ A}$ em cada resistor de $10\,\Omega$`,
        },
        {
          type: "checkpoint",
          question: r`Três lâmpadas idênticas estão ligadas em **paralelo** numa tomada de $120\text{ V}$. Se ligarmos uma quarta lâmpada idêntica em paralelo junto com elas, o que acontece com a resistência equivalente e com a corrente total puxada da tomada?`,
          options: [
            {
              label: r`A resistência equivalente diminui e a corrente total aumenta`,
              correct: true,
              feedback: r`Exato! Cada ramo em paralelo abre mais um caminho para a corrente ($R_{\text{eq}}=R/n$ cai), fazendo a tomada fornecer mais corrente total (é por isso que ligar muitos aparelhos numa mesma régua pode desarmar o disjuntor!).`,
            },
            {
              label: r`A resistência equivalente aumenta e a corrente total diminui`,
              feedback: r`Isso aconteceria se adicionássemos lâmpadas em série, tornando o caminho único mais comprido e difícil.`,
            },
            {
              label: r`A resistência equivalente diminui e a corrente total diminui`,
              feedback: r`Com tensão fixa ($120\text{ V}$), se a resistência equivalente cai, a corrente $i=U/R_{\text{eq}}$ precisa aumentar.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Uma estação de rádio FM transmite em $100\text{ MHz}$ ($10^8\text{ Hz}$). Sabendo que $c=3\times 10^8\text{ m/s}$, qual é o comprimento de onda?`,
        r`Use $v=\lambda f$.`,
        [r`$\lambda=\frac{3\times 10^8}{10^8}=3\text{ m}$.`],
        r`$3\text{ m}$`,
        {
          takeaway: r`Em $v=\lambda f$, converta MHz para Hz ($1\text{ MHz}=10^6\text{ Hz}$).`,
        },
      ),
      exm(
        r`Um resistor de $15\,\Omega$ é ligado a uma bateria de $30\text{ V}$. Qual é a corrente que passa por ele?`,
        r`Use $U=Ri$.`,
        [r`$i=\frac{U}{R}=\frac{30}{15}=2\text{ A}$.`],
        r`$2\text{ A}$`,
        {
          takeaway: r`$i=U/R$.`,
        },
      ),
      exm(
        r`O índice de refração do vidro é $n=1{,}5$. Qual é a velocidade da luz nesse vidro ($c=3\times 10^8\text{ m/s}$)?`,
        r`Use $n=c/v$.`,
        [r`$v=\frac{3\times 10^8}{1{,}5}=2\times 10^8\text{ m/s}$.`],
        r`$2\times 10^8\text{ m/s}$`,
        {
          takeaway: r`Quanto maior o índice de refração $n$, mais devagar a luz anda no meio.`,
        },
      ),
    ],
    [
      exm(
        r`Dois resistores de $6\,\Omega$ e $3\,\Omega$ são ligados (a) em série e (b) em paralelo. Calcule $R_{\text{eq}}$ em cada caso.`,
        r`Em série, some; em paralelo para dois resistores, faça produto pela soma.`,
        [
          r`(a) Série: $R_{\text{eq}}=6+3=9\,\Omega$.`,
          r`(b) Paralelo: $R_{\text{eq}}=\frac{6\cdot 3}{6+3}=\frac{18}{9}=2\,\Omega$.`,
        ],
        r`(a) $9\,\Omega$; (b) $2\,\Omega$`,
        {
          takeaway: r`Em paralelo, $R_{\text{eq}}$ é sempre **menor** que o menor resistor.`,
        },
      ),
      exm(
        r`Uma onda sonora de $680\text{ Hz}$ viaja no ar a $340\text{ m/s}$. Qual é seu período e seu comprimento de onda?`,
        r`Use $T=1/f$ e $\lambda=v/f$.`,
        [
          r`$T=\frac{1}{680}\approx 1{,}47\times 10^{-3}\text{ s}$ ($1{,}47\text{ ms}$).`,
          r`$\lambda=\frac{340}{680}=0{,}5\text{ m}$.`,
        ],
        r`$T\approx 1{,}47\text{ ms}$ e $\lambda=0{,}5\text{ m}$`,
        {
          takeaway: r`Período e frequência são inversos um do outro.`,
        },
      ),
    ],
    [
      exm(
        r`Um chuveiro de $220\text{ V}$ tem duas posições: "Verão" ($3300\text{ W}$) e "Inverno" ($5500\text{ W}$). Para esquentar mais no inverno, a resistência elétrica do chuveiro deve aumentar ou diminuir?`,
        r`Use $P=U^2/R$ com a tensão $U$ fixa da rede.`,
        [
          r`Como $U=220\text{ V}$ é constante, $P=\frac{U^2}{R}$ mostra que potência e resistência são **inversamente proporcionais**.`,
          r`Logo, no inverno a resistência **diminui** (passa mais corrente e dissipa mais calor).`,
        ],
        r`Deve diminuir`,
        {
          pitfalls: [r`Usar $P=Ri^2$ achando que $i$ é constante e concluir o contrário.`],
          takeaway: r`Com tensão $U$ fixa (tomada), menor resistência = maior potência ($P=U^2/R$).`,
        },
      ),
      exm(
        r`Um resistor de $4\,\Omega$ está em série com o conjunto paralelo de dois resistores de $12\,\Omega$ e $6\,\Omega$, tudo ligado a $24\text{ V}$. Qual é a corrente total do circuito?`,
        r`Resolva o paralelo primeiro, some com o resistor em série e aplique $i=U/R_{\text{eq}}$.`,
        [
          r`Paralelo: $R_p=\frac{12\cdot 6}{12+6}=\frac{72}{18}=4\,\Omega$.`,
          r`Série: $R_{\text{eq}}=4+4=8\,\Omega$.`,
          r`Corrente total: $i=\frac{24}{8}=3\text{ A}$.`,
        ],
        r`$3\text{ A}$`,
        {
          takeaway: r`Em circuitos mistos, reduza de dentro para fora (paralelo $\to$ série) até chegar a um único resistor.`,
        },
      ),
    ],
    [
      exm(
        r`Um disjuntor de $30\text{ A}$ protege um circuito residencial de $120\text{ V}$. Nele estão ligados em paralelo um forno de $1800\text{ W}$ e uma cafeteira de $1200\text{ W}$. Ainda é possível ligar um secador de $1200\text{ W}$ sem desarmar o disjuntor?`,
        r`Em paralelo, a potência total é a soma das potências (e $i_{\text{total}}=P_{\text{total}}/U$).`,
        [
          r`Potência máxima suportada pelo disjuntor: $P_{\text{máx}}=120\cdot 30=3600\text{ W}$.`,
          r`Forno + cafeteira: $1800+1200=3000\text{ W}$ (sobram só $600\text{ W}$).`,
          r`Com o secador ($+1200\text{ W}$), totaliza $4200\text{ W}$ ($35\text{ A}>30\text{ A}$): o disjuntor **desarma**!`,
        ],
        r`Não — totalizaria $35\text{ A}$ ($4200\text{ W}$) e o disjuntor desarmaria`,
        {
          takeaway: r`Em circuitos paralelos, cada aparelho ligado aumenta a corrente total puxada da rede.`,
        },
      ),
    ],
  ],
  moreTopics: ["Ondulatória", "Lei de Ohm", "Circuitos elétricos"],
};
