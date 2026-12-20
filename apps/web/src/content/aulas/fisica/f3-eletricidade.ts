import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f3Cargas: Lesson = {
  slug: "cargas-eletricas",
  title: "Cargas Elétricas",
  summary: "Carga elétrica, quantização e conservação, condutores e isolantes, eletrização e lei de Coulomb.",
  goals: [
    "Entender quantização e conservação da carga",
    "Descrever os processos de eletrização",
    "Aplicar a lei de Coulomb e somar forças vetorialmente",
  ],
  sections: [
    {
      id: "carga",
      title: "O que é carga elétrica",
      blocks: [
        {
          type: "text",
          text: r`Quando você esfrega uma bexiga no cabelo e ela gruda na parede, ou leva um choque na maçaneta em dia seco, está vendo a **carga elétrica** em ação. Toda matéria é formada por prótons (carga positiva), elétrons (carga negativa) e nêutrons (sem carga). Um corpo **neutro** não está vazio de cargas: ele apenas possui exatamente a mesma quantidade de prótons e elétrons, de modo que os efeitos se cancelam.`,
        },
        {
          type: "intuition",
          title: "Carregar um corpo é mexer nos elétrons",
          text: r`Os prótons ficam fortemente presos no núcleo atômico, enquanto os elétrons orbitam na parte externa e podem saltar de um corpo para outro. Por isso, eletrizar um objeto significa quase sempre **transferir elétrons**: um corpo fica **negativo** quando recebe elétrons em excesso, e **positivo** quando perde elétrons (sobrando mais prótons do que elétrons).`,
        },
        {
          type: "formula",
          title: "Quantização e conservação da carga",
          text: r`$$|q| = n\,e, \qquad e = 1{,}6 \times 10^{-19}\text{ C}, \qquad \sum q_{\text{antes}} = \sum q_{\text{depois}}$$
Aqui, $e$ é o módulo da **carga elementar** (de um próton ou elétron) e $n \in \mathbb{N}$ é o número inteiro de elétrons em excesso ou em falta. Além disso, em qualquer **sistema isolado**, a soma algébrica das cargas nunca muda — cargas não são criadas nem destruídas, apenas redistribuídas.`,
        },
        {
          type: "list",
          items: [
            r`**Atração e repulsão:** cargas de mesmo sinal se repelem; cargas de sinais opostos se atraem.`,
            r`**Ordem de grandeza:** $1\text{ C}$ é uma carga gigantesca (equivale a $6{,}25 \times 10^{18}$ elétrons). Em eletrostática, usamos submúltiplos: $1\,\mu\text{C} = 10^{-6}\text{ C}$, $1\text{ nC} = 10^{-9}\text{ C}$ e $1\text{ pC} = 10^{-12}\text{ C}$.`,
            r`**Conversão obrigatória:** sempre passe $\mu\text{C}$, $\text{nC}$ ou $\text{cm}$ para o Sistema Internacional ($\text{C}$ e $\text{m}$) antes de substituir nas fórmulas.`,
          ],
        },
        {
          type: "warning",
          text: r`Um corpo eletrizado positivamente **perdeu elétrons** — ele não "ganhou prótons". E lembre-se da quantização: toda carga livre na natureza precisa ser múltipla inteira de $e = 1{,}6 \times 10^{-19}\text{ C}$ (não existe carga de $1{,}5\,e$).`,
        },
        {
          type: "checkpoint",
          question: r`Uma esfera metálica inicialmente neutra passa a ter carga elétrica líquida de $+4{,}8 \times 10^{-19}\text{ C}$. O que aconteceu com ela?`,
          options: [
            {
              label: r`Ganhou $3$ prótons vindos do ambiente`,
              feedback: r`Quase nunca se transferem prótons, pois eles ficam presos no núcleo dos átomos. A carga positiva surge pela saída de elétrons.`,
            },
            {
              label: r`Perdeu $3$ elétrons`,
              correct: true,
              feedback: r`Perfeito! Dividindo $4{,}8 \times 10^{-19}$ por $1{,}6 \times 10^{-19}$, obtemos $n = 3$. Como a carga final é positiva, a esfera ficou com déficit de $3$ elétrons.`,
            },
            {
              label: r`Ganhou $3$ elétrons`,
              feedback: r`Se tivesse ganhado elétrons (que têm carga negativa), a esfera ficaria com carga $-4{,}8 \times 10^{-19}\text{ C}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "eletrizacao",
      title: "Como se eletriza um corpo",
      blocks: [
        {
          type: "text",
          text: r`A forma como as cargas se movem depende do material. Entender a diferença entre condutores e isolantes é o primeiro passo para prever o que acontece quando dois corpos se aproximam ou se encostam.`,
        },
        {
          type: "compare",
          title: "Condutores vs. Isolantes",
          left: {
            label: "Condutores (ex.: metais, grafite)",
            tone: "good",
            items: [
              r`Possuem **elétrons livres** que circulam por todo o material.`,
              r`A carga em excesso se espalha pela superfície externa.`,
              r`Podem ser eletrizados por contato e por indução facilmente.`,
            ],
          },
          right: {
            label: "Isolantes / Dielétricos (ex.: plástico, vidro)",
            tone: "neutral",
            items: [
              r`Os elétrons ficam presos aos seus átomos; não há fluxo livre.`,
              r`A carga fica parada exatamente onde foi depositada.`,
              r`Sofrem **polarização** quando expostos a um corpo carregado.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Os três processos de eletrização",
          steps: [
            r`**Atrito:** ao esfregar dois materiais diferentes, um arranca elétrons do outro. Eles terminam com cargas de **mesmo módulo e sinais opostos** ($+q$ e $-q$).`,
            r`**Contato:** dois condutores se tocam e a carga total se redistribui entre eles. Se as esferas forem **idênticas**, cada uma fica com a média aritmética (respeitando os sinais!): $$q_{\text{final}} = \frac{q_1 + q_2}{2}.$$`,
            r`**Indução:** aproxime um corpo carregado (indutor) de um condutor neutro **sem tocar**; as cargas do condutor se separam. Ligue o condutor à terra (os elétrons sobem ou descem), **desligue o terra com o indutor ainda perto** e só então afaste o indutor. O condutor termina com carga **oposta** à do indutor.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que um pente carregado atrai papel neutro? (Polarização)",
          text: r`Mesmo sem cargas livres, as moléculas de um isolante se "esticam" perto de um corpo carregado: o lado mais próximo do pente fica com carga de sinal oposto ao dele, e o lado mais distante fica com o mesmo sinal. Como a força elétrica cai com o quadrado da distância, a **atração** na face próxima vence a **repulsão** na face distante — por isso um corpo carregado sempre atrai objetos neutros.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Contatos sucessivos entre esferas idênticas",
          open: true,
          statement: r`Três esferas condutoras idênticas $A$, $B$ e $C$ têm cargas iniciais $q_A = +6\,\mu\text{C}$, $q_B = -2\,\mu\text{C}$ e $q_C = 0$. Primeiro $A$ toca $B$ e é separada; em seguida $B$ toca $C$. Qual é a carga final de cada esfera?`,
          understand: r`Como as esferas são idênticas, cada contato divide a soma algébrica das cargas igualmente entre as duas esferas envolvidas.`,
          steps: [
            r`**Contato entre $A$ e $B$:** somamos as cargas com sinal e dividimos por $2$: $$q_A' = q_B' = \frac{q_A + q_B}{2} = \frac{+6 + (-2)}{2} = \frac{+4}{2} = +2\,\mu\text{C}.$$`,
            r`**Contato entre $B$ e $C$:** agora $B$ entra no segundo contato com $+2\,\mu\text{C}$ e $C$ com $0$: $$q_B'' = q_C'' = \frac{q_B' + q_C}{2} = \frac{+2 + 0}{2} = +1\,\mu\text{C}.$$`,
            r`**Conferência pela conservação:** soma final $= q_A' + q_B'' + q_C'' = 2 + 1 + 1 = +4\,\mu\text{C}$, exatamente igual à soma inicial $+6 - 2 + 0 = +4\,\mu\text{C}$.`,
          ],
          answer: r`$q_A = +2\,\mu\text{C}$, $q_B = +1\,\mu\text{C}$ e $q_C = +1\,\mu\text{C}$`,
          pitfalls: [
            r`Esquecer o sinal negativo de $q_B$ e somar $6+2$ em vez de $6+(-2)$.`,
            r`Afastar o indutor antes de cortar o fio terra no processo de indução (nesse caso, as cargas voltam e o condutor fica neutro).`,
          ],
        },
      ],
    },
    {
      id: "coulomb",
      title: "Lei de Coulomb",
      blocks: [
        {
          type: "text",
          text: r`Sabemos quando duas cargas se atraem ou se repelem, mas falta saber **com que intensidade**. A Lei de Coulomb dá o módulo da força elétrica entre duas cargas pontuais em repouso no vácuo (ou no ar).`,
        },
        {
          type: "formula",
          title: "Lei de Coulomb e Superposição",
          text: r`$$F = k\frac{|q_1 q_2|}{r^2}, \qquad k = \frac{1}{4\pi\varepsilon_0} \approx 9{,}0 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$$
Aqui, $|q_1|$ e $|q_2|$ são os módulos das cargas (em C) e $r$ é a distância entre seus centros (em m). Se houver três ou mais cargas, vale o **Princípio da Superposição**: a força resultante em uma carga é a **soma vetorial** das forças individuais: $\vec{F}_{\text{res}} = \sum \vec{F}_i$.`,
        },
        {
          type: "intuition",
          title: "Igual à gravidade, só que muito mais forte",
          text: r`A estrutura matemática é gêmea da Gravitação Universal ($F = G\frac{m_1 m_2}{r^2}$): cai com o quadrado da distância (dobrou $r$, a força cai para $1/4$; triplicou $r$, cai para $1/9$). A diferença é que a carga pode atrair **ou** repelir, e $k$ é tão maior que $G$ que entre dois prótons a força elétrica é cerca de $10^{36}$ vezes mais intensa que a gravitacional.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando a força com conversão de unidades",
          open: true,
          statement: r`Duas cargas pontuais idênticas de $+2\,\mu\text{C}$ estão separadas por $3\text{ cm}$ no vácuo. Calcule o módulo e o sentido da força elétrica entre elas.`,
          understand: r`Antes de substituir na Lei de Coulomb, convertemos $\mu\text{C}$ para $\text{C}$ e $\text{cm}$ para $\text{m}$. Como ambas são positivas, a força será de repulsão.`,
          steps: [
            r`**Converta para o SI:** $q_1 = q_2 = 2\,\mu\text{C} = 2 \times 10^{-6}\text{ C}$, e $r = 3\text{ cm} = 3 \times 10^{-2}\text{ m}$.`,
            r`**Eleve $q$ e $r$ ao quadrado com cuidado:** $q_1 q_2 = (2 \times 10^{-6})^2 = 4 \times 10^{-12}\text{ C}^2$, e $r^2 = (3 \times 10^{-2})^2 = 9 \times 10^{-4}\text{ m}^2$.`,
            r`**Substitua na Lei de Coulomb:** $$F = 9 \times 10^9 \cdot \frac{4 \times 10^{-12}}{9 \times 10^{-4}} = \frac{9}{9} \cdot 4 \cdot 10^{9 - 12 - (-4)} = 4 \times 10^1 = 40\text{ N}.$$`,
          ],
          answer: r`$40\text{ N}$, repulsiva (ao longo da reta que une as cargas)`,
          takeaway: r`Separar os números das potências de $10$ evita erros bobos de calculadora.`,
        },
        {
          type: "recipe",
          title: "Como achar força resultante e ponto de equilíbrio",
          steps: [
            r`**Para 3 ou mais cargas:** calcule o módulo $F_i$ de cada par sem sinal; desenhe cada seta na carga-alvo (repulsão ou atração); decomponha nos eixos $x$ e $y$ e só então some as componentes.`,
            r`**Equilíbrio entre duas cargas fixas de mesmo sinal:** o ponto onde $\vec{F}_{\text{res}} = \vec{0}$ fica **entre** elas, mais perto da carga de menor módulo.`,
            r`**Equilíbrio entre duas cargas fixas de sinais opostos:** entre elas as forças apontam para o mesmo lado e nunca se anulam! O ponto de equilíbrio fica **fora** do segmento, do lado da carga de menor módulo.`,
            r`**Monte a conta:** iguale os módulos $F_1 = F_2$, corte $k$ e a carga de prova $|q_0|$, e tire a raiz quadrada dos dois lados antes de isolar a posição.`,
          ],
        },
        {
          type: "warning",
          text: r`Com três cargas formando um triângulo ou quadrado, **nunca some os módulos diretamente** ($F_1 + F_2$): forças são vetores! E não coloque o sinal das cargas dentro da fórmula $F = k\frac{|q_1 q_2|}{r^2}$ — o sinal serve apenas para você desenhar a seta para o lado certo.`,
        },
        {
          type: "checkpoint",
          question: r`Uma carga $+q$ está fixa em $x = 0$ e uma carga $-4q$ está fixa em $x = d$. Onde devemos colocar uma terceira carga $Q$ para que a força resultante sobre ela seja nula?`,
          options: [
            {
              label: r`Entre $x = 0$ e $x = d$, mais perto de $+q$`,
              feedback: r`Cuidado! Entre as duas cargas, $+q$ e $-4q$ têm sinais opostos, então uma empurra e a outra puxa $Q$ para o **mesmo** lado — as forças se somam e nunca zeram.`,
            },
            {
              label: r`À esquerda de $+q$ ($x < 0$)`,
              correct: true,
              feedback: r`Exato! Como os sinais são opostos, o equilíbrio só ocorre fora do intervalo entre elas e mais perto da carga de menor módulo ($+q$), para compensar a maior intensidade de $-4q$.`,
            },
            {
              label: r`À direita de $-4q$ ($x > d$)`,
              feedback: r`À direita de $-4q$, você está mais perto justamente da carga **maior** ($4q$): a força dela sempre vencerá a de $+q$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Quantos elétrons formam $-1$ C?`, r`$n=q/e$.`, [r`Cada elétron carrega $1{,}6\times10^{-19}$ C. Quantos "pacotes" cabem em $1$ C?`, r`$n=\frac{1}{1{,}6\times10^{-19}}$.`], r`$6{,}25\times10^{18}$`, {
        takeaway: r`$1$ C são $6{,}25\times10^{18}$ elétrons: uma carga gigantesca.`,
      }),
      exm(r`Duas cargas de $1\,\mu$C a $1$ m. Força?`, r`$kq^2/r^2$.`, [r`$q=10^{-6}$ C, então $q^2=10^{-12}$; $r^2=1$.`, r`$F=9\times10^9\cdot10^{-12}$.`], r`$9\times10^{-3}$ N`, {
        takeaway: r`Converta $\mu$C para C antes de tudo.`,
      }),
      exm(r`Distância dobra: força?`, r`$1/r^2$.`, [r`$F\propto\frac{1}{r^2}$: com $2r$, o denominador fica $4r^2$.`, r`$F'=\frac{F}{4}$.`], r`Cai para $1/4$`, {
        pitfalls: [r`Dizer que cai à metade: a dependência é com o **quadrado** da distância.`],
        takeaway: r`Distância $\times n$ ⟹ força $\div n^2$.`,
      }),
      exm(r`Duas esferas iguais com $+6$ e $-2\,\mu$C se tocam. Carga de cada uma depois?`, r`Média.`, [r`Carga total (conservada): $6+(-2)=+4\,\mu$C.`, r`Esferas iguais dividem igualmente: $\frac{6-2}{2}$.`], r`$+2\,\mu$C cada`, {
        pitfalls: [r`Somar os módulos ($6+2$) esquecendo o sinal da negativa.`],
        takeaway: r`Contato entre esferas iguais: cada uma fica com a média **com sinal**.`,
      }),
      exm(r`Um corpo pode ter carga de $2{,}4\times10^{-19}$ C?`, r`Múltiplo de $e$?`, [r`Toda carga é um número **inteiro** de cargas elementares.`, r`$\frac{2{,}4}{1{,}6}=1{,}5$.`, r`Meio elétron não existe.`], r`Não: não é múltiplo de $e$`, {
        takeaway: r`Teste de quantização: $q/e$ tem que dar inteiro.`,
      }),
    ],
    [
      exm(r`Elétron e próton no hidrogênio ($r=5{,}3\times10^{-11}$ m). Força elétrica?`, r`$ke^2/r^2$.`, [r`As duas cargas têm módulo $e$: $q_1q_2=e^2=2{,}56\times10^{-38}$.`, r`$r^2=(5{,}3\times10^{-11})^2=2{,}81\times10^{-21}$.`, r`$\frac{9\times10^9\cdot2{,}56\times10^{-38}}{2{,}81\times10^{-21}}$.`], r`$\approx8{,}2\times10^{-8}$ N`, {
        takeaway: r`Parece pouco, mas para um elétron é uma força enorme: é ela que segura o átomo.`,
      }),
      exm(r`Cargas $+q$ em $x=0$ e $+4q$ em $x=3$ m. Onde uma terceira carga fica em equilíbrio?`, r`Entre elas: $\frac{q}{x^2}=\frac{4q}{(3-x)^2}$.`, [r`Mesmo sinal: o ponto fica **entre** elas (fora, as duas empurram para o mesmo lado).`, r`Igualando as forças: $\frac{q}{x^2}=\frac{4q}{(3-x)^2}$. Tirando a raiz: $\frac{1}{x}=\frac{2}{3-x}$.`, r`$3-x=2x$.`], r`$x=1$ m`, {
        understand: r`Não importa o sinal nem o valor da terceira carga: ela aparece dos dois lados e cancela.`,
        takeaway: r`O equilíbrio fica mais perto da carga **menor**.`,
      }),
      exm(r`Três cargas de $1\,\mu$C nos vértices de um triângulo equilátero de $1$ m. Força numa delas?`, r`Duas forças de $9$ mN a $60°$.`, [r`Cada vizinha empurra com $F=\frac{9\times10^9\cdot10^{-12}}{1}=9$ mN, ao longo do lado.`, r`As duas forças fazem $60°$ entre si; por simetria, a resultante fica na bissetriz, e cada uma contribui com $F\cos30°$.`, r`$2\cdot9\times10^{-3}\cos30°$.`], r`$\approx15{,}6$ mN`, {
        pitfalls: [r`Somar $9+9=18$ mN: as forças não são paralelas.`],
        takeaway: r`Forças iguais com ângulo $\alpha$ entre si: resultante $2F\cos(\alpha/2)$.`,
      }),
      exm(r`Duas esferas iguais se repelem com $0{,}9$ N a $10$ cm com cargas iguais. Carga de cada?`, r`$q=r\sqrt{F/k}$.`, [r`$F=\frac{kq^2}{r^2}\Rightarrow q=r\sqrt{\frac{F}{k}}$.`, r`$\frac{F}{k}=\frac{0{,}9}{9\times10^9}=10^{-10}$.`, r`$0{,}1\sqrt{10^{-10}}$.`], r`$1\,\mu$C`, {
        takeaway: r`Isolar $q$ em Coulomb: $q=r\sqrt{F/k}$.`,
      }),
      exm(r`Como eletrizar uma esfera metálica por indução com carga positiva usando um bastão negativo?`, r`Aproxime, aterre, desligue o terra, afaste.`, [r`Com o bastão perto, os elétrons livres da esfera são repelidos para o lado oposto.`, r`O bastão repele elétrons para o terra; corta-se o terra com o bastão perto; a esfera fica com falta de elétrons.`], r`Aproximar, aterrar, desligar o terra e só então afastar o bastão`, {
        pitfalls: [r`Afastar o bastão antes de desligar o terra: os elétrons voltam e a esfera fica neutra.`],
        takeaway: r`Na indução, o corpo fica com carga **oposta** à do indutor.`,
      }),
    ],
    [
      exm(r`Razão entre força elétrica e gravitacional entre dois prótons.`, r`$\frac{ke^2}{Gm^2}$.`, [r`As duas forças caem com $1/r^2$, então a razão não depende da distância.`, r`$\frac{9\times10^9\cdot2{,}56\times10^{-38}}{6{,}67\times10^{-11}\cdot(1{,}67\times10^{-27})^2}$.`], r`$\approx1{,}2\times10^{36}$`, {
        takeaway: r`Entre partículas, a gravidade é desprezível; ela só domina em escala de planeta porque a matéria é neutra.`,
      }),
      exm(r`Duas bolinhas de $1$ g penduradas por fios de $50$ cm no mesmo ponto, com mesma carga, ficam a $10$ cm. Carga ($g=10$)?`, r`$\tan\theta=\frac{F}{mg}$, $\tan\theta\approx\frac{0{,}05}{0{,}5}$.`, [r`Em cada bolinha: peso para baixo, tração no fio e força elétrica horizontal. Equilíbrio: $\tan\theta=\frac{F}{mg}$.`, r`Cada bolinha está a $5$ cm do centro com fio de $50$ cm: ângulo pequeno, $\tan\theta\approx0{,}1$.`, r`$F=10^{-3}\cdot10\cdot0{,}1=10^{-3}$ N.`, r`$q=0{,}1\sqrt{\frac{10^{-3}}{9\times10^9}}$.`], r`$\approx33$ nC`, {
        pitfalls: [r`Usar $10$ cm como distância de cada bolinha ao eixo: são $5$ cm (metade da separação).`],
        takeaway: r`Pêndulo carregado: $\tan\theta=F_{\text{el}}/mg$.`,
      }),
      exm(r`Cargas $q$ nos quatro cantos de um quadrado de lado $a$. Força numa delas?`, r`Duas a $a$ e uma a $a\sqrt2$.`, [r`As duas vizinhas empurram com $\frac{kq^2}{a^2}$ cada, perpendiculares entre si: resultante $\sqrt2\frac{kq^2}{a^2}$ ao longo da diagonal.`, r`A oposta, a $a\sqrt2$, empurra com $\frac{kq^2}{2a^2}$, também ao longo da diagonal.`, r`$\frac{kq^2}{a^2}\left(\sqrt2+\frac12\right)$.`], r`$\frac{kq^2}{a^2}(\sqrt2+\tfrac12)\approx1{,}91\frac{kq^2}{a^2}$, para fora`, {
        takeaway: r`Use a simetria para descobrir a direção antes de calcular.`,
      }),
      exm(r`$+q$ em $x=0$ e $-q$ em $x=d$. Onde uma carga de prova sente força nula?`, r`Entre elas, as forças se somam.`, [r`Entre as cargas, uma empurra e a outra puxa para o **mesmo** lado: nunca anula.`, r`Fora delas, a mais perto domina sempre, e com cargas iguais em módulo nunca se anulam.`], r`Em nenhum ponto (exceto no infinito)`, {
        takeaway: r`Sinais opostos: equilíbrio só fora, do lado da menor. Se forem iguais em módulo, não existe.`,
      }),
      exm(r`Uma moeda de cobre tem $\sim2\times10^{23}$ átomos com $29$ elétrons cada. Que fração dos elétrons tirar para dar $1\,\mu$C?`, r`$n=6{,}25\times10^{12}$.`, [r`Elétrons a tirar: $n=\frac{10^{-6}}{1{,}6\times10^{-19}}=6{,}25\times10^{12}$.`, r`Elétrons na moeda: $2\times10^{23}\cdot29=5{,}8\times10^{24}$.`, r`$\frac{6{,}25\times10^{12}}{5{,}8\times10^{24}}$.`], r`$\approx10^{-12}$`, {
        takeaway: r`Eletrizar mexe numa fração ínfima dos elétrons.`,
      }),
    ],
    [
      exm(r`Carga $Q$ dividida em $q$ e $Q-q$. Que $q$ maximiza a repulsão a uma distância fixa?`, r`Maximize $q(Q-q)$.`, [r`$F\propto q(Q-q)=Qq-q^2$.`, r`Derivada: $Q-2q=0$.`], r`$q=Q/2$`, {
        takeaway: r`Produto com soma fixa é máximo quando as partes são iguais.`,
      }),
      exm(r`Carga $q$ de massa $m$ oscila no eixo de um anel de carga $Q$ (sinal oposto) e raio $R$. Período para pequenas oscilações?`, r`$F\approx-\frac{kQq}{R^3}z$.`, [r`Campo do anel no eixo: $E=\frac{kQz}{(z^2+R^2)^{3/2}}$. Para $z\ll R$: $E\approx\frac{kQz}{R^3}$.`, r`Como os sinais são opostos, a força puxa de volta ao centro: $F\approx-\frac{kQq}{R^3}z$, uma "mola".`, r`$\omega^2=\frac{kQq}{mR^3}$.`], r`$T=2\pi\sqrt{\frac{mR^3}{kQq}}$`, {
        takeaway: r`Força $\propto-z$ ⟹ MHS com $\omega^2=k_{\text{ef}}/m$.`,
      }),
      exm(r`Por que um pente eletrizado atrai papel neutro?`, r`Polarização.`, [r`O pente polariza o papel: cargas opostas ficam mais perto e a atração vence a repulsão.`, r`Como a força cai com a distância, o lado mais próximo ganha.`], r`Por indução (polarização); a carga oposta fica mais próxima`, {
        takeaway: r`Corpo carregado atrai neutro, sempre (nunca repele).`,
      }),
      exm(r`Duas cargas positivas $q$ em $(\pm a,0)$. Força numa carga $Q$ em $(0,y)$; onde é máxima?`, r`$F_y=\frac{2kqQy}{(a^2+y^2)^{3/2}}$.`, [r`As componentes $x$ se cancelam; cada carga contribui com $\frac{kqQ}{a^2+y^2}\cdot\frac{y}{\sqrt{a^2+y^2}}$ em $y$.`, r`Derive: $a^2+y^2-3y^2=0$.`], r`Em $y=a/\sqrt2$`, {
        understand: r`Em $y=0$ a força é nula (simetria); longe, ela cai. Então tem um máximo no meio.`,
        takeaway: r`Mesmo resultado do campo máximo no eixo de um anel.`,
      }),
      exm(r`Teorema de Earnshaw: uma carga pode ficar em equilíbrio estável só com forças eletrostáticas?`, r`Lei de Gauss em torno do ponto.`, [r`Equilíbrio estável exigiria campo apontando para dentro em todas as direções, o que daria fluxo líquido sem carga dentro.`, r`Isso contradiz a lei de Gauss.`], r`Não`, {
        takeaway: r`Só com eletrostática, equilíbrios são sempre instáveis em alguma direção.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3CampoPontual: Lesson = {
  slug: "campo-eletrico-e-cargas-pontuais",
  title: "Campo Elétrico e Cargas Pontuais",
  summary: "Campo elétrico, linhas de campo, campo de cargas pontuais e de dipolos, movimento de cargas em campos.",
  goals: [
    "Calcular o campo de cargas pontuais por superposição",
    "Desenhar e interpretar linhas de campo",
    "Resolver o movimento de cargas em campo uniforme",
  ],
  sections: [
    {
      id: "campo",
      title: "Por que inventar o campo",
      blocks: [
        {
          type: "text",
          text: r`A Lei de Coulomb funciona muito bem para duas cargas, mas seria exaustivo recalcular todas as interações toda vez que trocássemos a carga colocada em um ponto. A saída brilhante da física foi separar o problema em duas etapas: primeiro, as cargas-fonte criam um **campo elétrico** $\vec{E}$ ao redor delas; depois, qualquer carga de prova $q_0$ que entrar nesse ponto sente uma força dada simplesmente por $\vec{F} = q_0 \vec{E}$.`,
        },
        {
          type: "intuition",
          title: "O campo existe mesmo sem ninguém para senti-lo",
          text: r`Pense no campo elétrico como o "clima" de cada ponto da sala: você mede a temperatura do ponto sem precisar colocar ninguém lá, e só depois vê quanto calor uma pessoa sente ao entrar ali. Da mesma forma, $\vec{E}$ pertence ao espaço criado pelas cargas-fonte e **não depende** da carga de prova $q_0$ que você usa para medi-lo.`,
        },
        {
          type: "formula",
          title: "Definição de campo elétrico e campo de carga pontual",
          text: r`$$\vec{E} = \frac{\vec{F}}{q_0}, \qquad E = k\frac{|q|}{r^2}$$
No SI, $\vec{E}$ é medido em $\text{N/C}$. Para uma carga-fonte pontual $q$, o campo tem direção radial: aponta **para fora** (afastamento) se $q > 0$ e **para dentro** (aproximação) se $q < 0$.`,
        },
        {
          type: "compare",
          title: "Não confunda o campo E com a força F",
          left: {
            label: "Campo elétrico E",
            tone: "good",
            items: [
              r`Depende apenas da **carga-fonte** $q$ e da distância $r$.`,
              r`Se dobrar a carga de prova $q_0$, $E$ **não muda** (a força dobra, e a razão $F/q_0$ fica igual).`,
              r`Sentido fixo: sai da carga positiva e entra na negativa.`,
            ],
          },
          right: {
            label: "Força elétrica F = q₀E",
            tone: "neutral",
            items: [
              r`Depende da **carga de prova** $q_0$ colocada no ponto.`,
              r`Se $q_0 > 0$ (ex.: próton), $\vec{F}$ tem o **mesmo sentido** de $\vec{E}$.`,
              r`Se $q_0 < 0$ (ex.: elétron), $\vec{F}$ tem **sentido oposto** ao de $\vec{E}$.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Em um ponto do espaço, o campo elétrico $\vec{E}$ aponta para a direita com módulo $500\text{ N/C}$. Se colocarmos ali um elétron ($q = -e$), qual será o sentido da força sobre ele?`,
          options: [
            {
              label: r`Para a direita, no mesmo sentido de $\vec{E}$`,
              feedback: r`Cuidado! $\vec{E}$ sempre aponta no sentido da força sobre uma carga **positiva**. Como o elétron é negativo, o sinal menos em $\vec{F} = q\vec{E}$ inverte a seta.`,
            },
            {
              label: r`Para a esquerda, no sentido oposto a $\vec{E}$`,
              correct: true,
              feedback: r`Isso mesmo! Como $q = -e < 0$, $\vec{F} = (-e)\vec{E}$ aponta exatamente contra as linhas de campo.`,
            },
            {
              label: r`Nula, pois o campo não depende da carga colocada`,
              feedback: r`O campo $\vec{E}$ não depende de $q_0$, mas a **força** $\vec{F} = q_0\vec{E}$ depende! Só seria nula se $q_0 = 0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "superposicao",
      title: "Várias cargas e linhas de campo",
      blocks: [
        {
          type: "text",
          text: r`Quando há duas ou mais cargas-fonte, o campo resultante em um ponto $P$ também segue a superposição vetorial: $\vec{E}_{\text{res}} = \vec{E}_1 + \vec{E}_2 + \cdots$. Para visualizar o campo no espaço todo, desenhamos **linhas de campo**.`,
        },
        {
          type: "recipe",
          title: "Roteiro para calcular o campo resultante de várias cargas",
          steps: [
            r`Calcule o **módulo** de cada campo com $E_i = k\frac{|q_i|}{r_i^2}$ (sem usar sinal de $q_i$ na conta).`,
            r`No ponto $P$, desenhe a seta de cada $\vec{E}_i$: **saindo** da carga se ela for positiva, **apontando para** a carga se ela for negativa.`,
            r`Procure simetrias: se duas setas têm mesmo módulo e inclinações opostas em relação a um eixo, suas componentes perpendiculares se cancelam.`,
            r`Decomponha o que sobrar em $x$ e $y$ e some as componentes.`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Regras das linhas de campo:** saem das cargas positivas e chegam nas negativas (ou vão ao infinito); **nunca se cruzam** (senão o campo teria duas direções num mesmo ponto); ficam mais próximas onde o campo é mais intenso.`,
            r`**Dipolo elétrico:** um par $+q$ e $-q$ separado por $\vec{d}$ (de $-$ para $+$) tem momento de dipolo $\vec{p} = q\vec{d}$. Num campo uniforme $\vec{E}$, sofre torque $\vec{\tau} = \vec{p} \times \vec{E}$ ($\tau = pE\sin\theta$) e tem energia potencial $U = -\vec{p}\cdot\vec{E} = -pE\cos\theta$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Campo no ponto médio entre cargas opostas",
          open: true,
          statement: r`Uma carga $q_1 = +2\,\mu\text{C}$ está em $x = 0$ e uma carga $q_2 = -2\,\mu\text{C}$ está em $x = 2\text{ m}$. Determine o campo elétrico resultante no ponto médio $x = 1\text{ m}$.`,
          understand: r`Mesmo que as cargas tenham sinais opostos e valores iguais, seus campos no meio **não** se cancelam! Desenhar as setas primeiro mostra logo que ambos apontam para o mesmo lado.`,
          steps: [
            r`**Calcule o módulo de cada campo:** ambas estão a $r = 1\text{ m}$ do ponto médio, e $|q_1| = |q_2| = 2 \times 10^{-6}\text{ C}$: $$E_1 = E_2 = \frac{9 \times 10^9 \cdot 2 \times 10^{-6}}{1^2} = 1{,}8 \times 10^4\text{ N/C}.$$`,
            r`**Determine os sentidos:** $q_1$ é positiva (à esquerda de $x=1$), logo $\vec{E}_1$ aponta para longe dela, isto é, para **$+x$** (direita). Já $q_2$ é negativa (à direita de $x=1$), logo $\vec{E}_2$ aponta para perto dela, também para **$+x$** (direita)!`,
            r`**Some os vetores:** como ambos apontam para $+x$: $$E_{\text{res}} = E_1 + E_2 = 1{,}8 \times 10^4 + 1{,}8 \times 10^4 = 3{,}6 \times 10^4\text{ N/C}.$$`,
          ],
          answer: r`$3{,}6 \times 10^4\text{ N/C}$ no sentido de $+x$`,
          pitfalls: [
            r`Achar que no ponto médio de cargas $+q$ e $-q$ o campo é zero. Ali quem é zero é o **potencial**, não o campo!`,
          ],
        },
        {
          type: "warning",
          text: r`Para encontrar o ponto onde o **campo é nulo**, vale a mesma regra de Coulomb: se as duas cargas têm **mesmo sinal**, o ponto fica entre elas (mais perto da menor); se têm **sinais opostos**, fica fora delas, do lado da de menor módulo.`,
        },
      ],
    },
    {
      id: "movimento",
      title: "Carga se movendo num campo uniforme",
      blocks: [
        {
          type: "text",
          text: r`Entre duas placas planas paralelas carregadas, as linhas de campo são retas paralelas igualmente espaçadas: o campo elétrico $\vec{E}$ é **uniforme** (mesmo módulo, direção e sentido em todo ponto). Uma partícula de carga $q$ e massa $m$ ali dentro sofre uma força constante e, portanto, tem aceleração constante.`,
        },
        {
          type: "intuition",
          title: "É um lançamento de projétil disfarçado",
          text: r`Na direção perpendicular ao campo não há força elétrica, então a partícula anda em **MRU** (velocidade constante). Na direção do campo, a aceleração é constante — exatamente como a gravidade num lançamento oblíquo ou horizontal, só que com $\frac{|q|E}{m}$ no lugar de $g$. Para elétrons e prótons, a aceleração elétrica chega a $10^{12}$–$10^{15}\text{ m/s}^2$, então o peso é completamente desprezível.`,
        },
        {
          type: "formula",
          title: "Aceleração e atalho de energia",
          text: r`$$\vec{a} = \frac{q\vec{E}}{m}, \qquad \Delta K = \frac{1}{2}mv^2 - \frac{1}{2}mv_0^2 = |q|E\,d$$
Use a cinemática ($\vec{a} = q\vec{E}/m$) quando o problema pedir tempo de voo ou desvio lateral; use o atalho de energia quando pedir a velocidade após percorrer uma distância $d$ ao longo do campo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Deflexão de um elétron entre placas",
          open: true,
          statement: r`Um elétron ($m = 9{,}11 \times 10^{-31}\text{ kg}$, $|q| = 1{,}6 \times 10^{-19}\text{ C}$) entra horizontalmente com velocidade $v_0 = 2 \times 10^7\text{ m/s}$ entre duas placas paralelas de comprimento $L = 4\text{ cm}$, onde existe um campo uniforme vertical para baixo de $E = 2{,}0 \times 10^3\text{ N/C}$. Qual o desvio vertical ao sair das placas?`,
          understand: r`O movimento se divide em dois eixos independentes: horizontal com velocidade constante $v_0$ (que fixa o tempo dentro das placas) e vertical com aceleração constante para cima (pois a carga do elétron é negativa e o campo aponta para baixo).`,
          steps: [
            r`**Tempo de travessia (MRU horizontal):** $$t = \frac{L}{v_0} = \frac{0{,}04}{2 \times 10^7} = 2{,}0 \times 10^{-9}\text{ s}.$$`,
            r`**Aceleração vertical (para cima):** $$a_y = \frac{|q|E}{m} = \frac{1{,}6 \times 10^{-19} \cdot 2{,}0 \times 10^3}{9{,}11 \times 10^{-31}} \approx 3{,}51 \times 10^{14}\text{ m/s}^2.$$`,
            r`**Desvio vertical (MUV com $v_{0y} = 0$):** $$y = \frac{1}{2}a_y t^2 = 0{,}5 \cdot (3{,}51 \times 10^{14}) \cdot (2{,}0 \times 10^{-9})^2 = 0{,}5 \cdot 3{,}51 \cdot 4 \cdot 10^{-4} \approx 7{,}0 \times 10^{-4}\text{ m} = 0{,}70\text{ mm}.$$`,
          ],
          answer: r`$0{,}70\text{ mm}$ para cima`,
          takeaway: r`No movimento bidimensional em campo uniforme, o eixo perpendicular ao campo dá o **tempo**, e o eixo do campo dá o **desvio**.`,
        },
        {
          type: "checkpoint",
          question: r`Um próton e um elétron são soltos do repouso no mesmo campo elétrico uniforme. Após $1\,\mu\text{s}$ (sem bater nas placas), quem tem maior módulo de velocidade?`,
          options: [
            {
              label: r`Os dois têm a mesma velocidade, pois têm cargas de mesmo módulo`,
              feedback: r`A **força** elétrica ($eE$) tem o mesmo módulo nos dois, mas a aceleração é $a = F/m$. Como as massas são muito diferentes, as velocidades também são.`,
            },
            {
              label: r`O elétron, porque sua massa é cerca de $1836$ vezes menor que a do próton`,
              correct: true,
              feedback: r`Correto! Ambos sentem força de módulo $eE$, mas $a = eE/m$ é muito maior para o elétron por ser muito mais leve (e ele acelera no sentido oposto ao do próton).`,
            },
            {
              label: r`O próton, porque sua carga é positiva`,
              feedback: r`O sinal da carga só decide o sentido do movimento (a favor ou contra $\vec{E}$), não o módulo da aceleração.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Campo de $1\,\mu$C a $3$ m.`, r`$kq/r^2$.`, [r`$kq=9\times10^9\cdot10^{-6}=9\times10^3$; $r^2=9$.`, r`$\frac{9\times10^3}{9}$.`], r`$1000$ N/C`, {
        takeaway: r`$E=kq/r^2$, sempre com $q$ em coulombs.`,
      }),
      exm(r`Força num elétron num campo de $1000$ N/C.`, r`$eE$.`, [r`$F=eE=1{,}6\times10^{-19}\cdot1000$.`, r`$1{,}6\times10^{-16}$.`, r`Carga negativa: força contra o campo.`], r`$1{,}6\times10^{-16}$ N, oposta ao campo`, {
        takeaway: r`Elétron vai **contra** as linhas de campo.`,
      }),
      exm(r`As linhas de campo podem se cruzar?`, r`Campo tem uma só direção em cada ponto.`, [r`Se duas linhas se cruzassem, o campo naquele ponto teria duas direções ao mesmo tempo.`, r`Não.`], r`Não`, {
        takeaway: r`Em cada ponto, um único vetor campo.`,
      }),
      exm(r`Campo aponta para fora de cargas de qual sinal?`, r`Força numa carga de prova positiva.`, [r`Uma carga de prova positiva é repelida por cargas positivas.`, r`Positivas.`], r`Positivas`, {
        takeaway: r`Sai da $+$, entra na $-$.`,
      }),
      exm(r`Força de $0{,}02$ N numa carga de $4\,\mu$C. Campo?`, r`$F/q$.`, [r`$E=\frac{0{,}02}{4\times10^{-6}}$.`, r`$5000$.`], r`$5000$ N/C`, {
        takeaway: r`$E=F/q$: unidade N/C.`,
      }),
    ],
    [
      exm(r`Aceleração de um elétron em $E=10^4$ N/C.`, r`$eE/m$.`, [r`Força: $eE=1{,}6\times10^{-19}\cdot10^4=1{,}6\times10^{-15}$ N.`, r`$\frac{1{,}6\times10^{-15}}{9{,}11\times10^{-31}}$.`], r`$\approx1{,}76\times10^{15}$ m/s²`, {
        takeaway: r`Elétrons são tão leves que acelerações de $10^{15}$ m/s² são comuns: o peso some perto disso.`,
      }),
      exm(r`Duas cargas $+q$ iguais em $x=\pm a$. Campo na origem?`, r`Simetria.`, [r`A da esquerda empurra para $+x$; a da direita, para $-x$, com o mesmo módulo.`, r`Iguais e opostos.`], r`Zero`, {
        takeaway: r`Ponto de simetria entre cargas iguais: campo nulo.`,
      }),
      exm(r`Campo no ponto $(0,a)$ para as mesmas cargas.`, r`Componentes $x$ se cancelam.`, [r`Distância de cada carga ao ponto: $a\sqrt2$, então cada campo vale $\frac{kq}{2a^2}$.`, r`Cada um faz $45°$ com o eixo $y$; sobram as componentes $y$: $2\frac{kq}{2a^2}\cdot\frac{1}{\sqrt2}$.`], r`$\frac{kq}{\sqrt2a^2}$ para $+y$`, {
        pitfalls: [r`Usar $a$ como distância em vez de $a\sqrt2$.`],
        takeaway: r`Simetria: some só a componente que não cancela.`,
      }),
      exm(r`Gota de óleo de $10^{-14}$ kg em equilíbrio num campo vertical de $6{,}1\times10^4$ N/C ($g=9{,}8$). Quantos elétrons em excesso?`, r`$qE=mg$.`, [r`Equilíbrio: força elétrica para cima igual ao peso.`, r`$q=\frac{mg}{E}=\frac{9{,}8\times10^{-14}}{6{,}1\times10^4}=1{,}6\times10^{-18}$ C.`, r`$n=q/e=10$.`], r`$10$ elétrons`, {
        takeaway: r`É o experimento de Millikan: foi assim que se mediu $e$.`,
      }),
      exm(r`Dipolo de $p=2\times10^{-9}$ C·m a $90°$ de $E=10^5$ N/C. Torque?`, r`$pE\sin\theta$.`, [r`$\tau=pE\sin90°=2\times10^{-9}\cdot10^5$.`, r`$2\times10^{-4}$.`], r`$2\times10^{-4}$ N·m`, {
        takeaway: r`Torque máximo a $90°$; nulo quando alinhado.`,
      }),
    ],
    [
      exm(r`Elétron entra a $2\times10^6$ m/s perpendicular a um campo de $10^4$ N/C entre placas de $5$ cm. Desvio ao sair?`, r`$t=L/v$; $y=\frac12at^2$.`, [r`Na horizontal, velocidade constante: $t=\frac{0{,}05}{2\times10^6}=2{,}5\times10^{-8}$ s. Na vertical, $a=1{,}76\times10^{15}$.`, r`$y=0{,}5\cdot1{,}76\times10^{15}\cdot6{,}25\times10^{-16}$.`, r`Dá mais de meio metro: muito maior que a distância entre placas reais.`], r`$\approx0{,}55$ m (bate na placa antes de sair)`, {
        understand: r`É um projétil "deitado": o campo faz o papel da gravidade.`,
        takeaway: r`Separe: velocidade constante na direção perpendicular ao campo, MUV ao longo dele.`,
      }),
      exm(r`Campo de um dipolo no eixo, longe ($x\gg d$).`, r`Diferença de dois campos.`, [r`No eixo, a positiva e a negativa dão campos opostos, de módulos quase iguais.`, r`$kq\left[\frac1{(x-d/2)^2}-\frac1{(x+d/2)^2}\right]\approx\frac{2kqd}{x^3}$.`], r`$E\approx\frac{2kp}{x^3}$`, {
        takeaway: r`Dipolo cai com $1/r^3$: mais rápido que uma carga, porque as duas quase se cancelam de longe.`,
      }),
      exm(r`Energia para girar um dipolo de alinhado para oposto ao campo.`, r`$\Delta U=-pE\cos180°+pE\cos0°$.`, [r`$U=-pE\cos\theta$: alinhado vale $-pE$; oposto vale $+pE$.`, r`$pE+pE$.`], r`$2pE$`, {
        takeaway: r`Alinhado é o mínimo de energia; oposto, o máximo.`,
      }),
      exm(r`Cargas $+q$ em $(0,0)$ e $-2q$ em $(d,0)$. Onde o campo se anula no eixo $x$?`, r`À esquerda da menor carga: $\frac{q}{x^2}=\frac{2q}{(x+d)^2}$.`, [r`Sinais opostos: entre elas os campos se somam. O ponto fica fora, do lado da menor ($+q$), à esquerda.`, r`Chamando de $x$ a distância até $+q$: $\frac{q}{x^2}=\frac{2q}{(x+d)^2}$.`, r`$x+d=\sqrt2x$: $x=\frac{d}{\sqrt2-1}=2{,}41d$.`], r`Em $x\approx-2{,}41d$`, {
        pitfalls: [r`Procurar o ponto entre as cargas: com sinais opostos, ali os campos apontam para o mesmo lado.`],
        takeaway: r`Campo nulo com sinais opostos: fora, do lado da carga menor.`,
      }),
      exm(r`Próton solto do repouso num campo de $500$ N/C. Velocidade após $2$ cm?`, r`$qEd=\frac12mv^2$.`, [r`O trabalho da força elétrica vira energia cinética.`, r`$v^2=\frac{2\cdot1{,}6\times10^{-19}\cdot500\cdot0{,}02}{1{,}67\times10^{-27}}=1{,}92\times10^9$.`], r`$\approx4{,}4\times10^4$ m/s`, {
        takeaway: r`Energia é mais rápido que cinemática quando não pedem o tempo.`,
      }),
    ],
    [
      exm(r`Dipolo num campo uniforme oscila em torno do alinhamento. Período para pequenas oscilações (momento de inércia $I$)?`, r`$\tau=-pE\theta$.`, [r`Torque restaurador: $\tau=-pE\sin\theta\approx-pE\theta$.`, r`$I\ddot\theta=-pE\theta$.`], r`$T=2\pi\sqrt{I/(pE)}$`, {
        takeaway: r`Igual a um pêndulo de torção, com $pE$ no lugar de $\kappa$.`,
      }),
      exm(r`Força sobre um dipolo num campo não uniforme $E(x)$, alinhado com $x$.`, r`$F=p\frac{dE}{dx}$.`, [r`As duas cargas sentem campos ligeiramente diferentes.`, r`$F=qE(x+d)-qE(x)\approx qd\frac{dE}{dx}$.`], r`$F=p\,dE/dx$ (puxado para onde o campo é mais forte)`, {
        takeaway: r`Campo uniforme só gira o dipolo; não uniforme, também o puxa.`,
      }),
      exm(r`Carga de prova no centro de um hexágono com $+q$ em cinco vértices e nada no sexto. Campo no centro (lado $a$)?`, r`Complete com o sexto e subtraia.`, [r`Num hexágono regular, a distância do centro ao vértice é $a$.`, r`Seis cargas: zero. Sem a sexta: o campo dela com sinal trocado.`, r`O campo da sexta apontaria para longe dela; sem ela, sobra o oposto.`], r`$kq/a^2$, apontando para o vértice vazio`, {
        takeaway: r`Truque: complete a figura simétrica e subtraia o que falta.`,
      }),
      exm(r`Elétron lançado a $45°$ contra um campo uniforme vertical (como um projétil). Alcance máximo para $v_0$ e $E$?`, r`Aceleração $eE/m$.`, [r`É exatamente um projétil com "gravidade" $a=\frac{eE}{m}$.`, r`$R=\frac{v_0^2}{a}$ com $a=\frac{eE}m$.`], r`$R=mv_0^2/(eE)$`, {
        takeaway: r`Troque $g$ por $qE/m$ e use as fórmulas de projétil.`,
      }),
      exm(r`Quadrupolo: $+q$ em $\pm d$ e $-2q$ na origem. Como cai o campo no eixo longe?`, r`Monopolo e dipolo se anulam.`, [r`Carga total zero (sem termo $1/x^2$) e é simétrico (sem termo de dipolo $1/x^3$).`, r`Expandindo, o primeiro termo não nulo é $\propto\frac{1}{x^4}$.`], r`$E\propto1/x^4$`, {
        takeaway: r`Carga: $1/r^2$; dipolo: $1/r^3$; quadrupolo: $1/r^4$.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3CampoExtensos: Lesson = {
  slug: "campo-eletrico-e-corpos-extensos",
  title: "Campo Elétrico e Corpos Extensos",
  summary: "Distribuições contínuas de carga: fio, anel, disco e plano infinito.",
  goals: [
    "Escrever dq para distribuições linear, superficial e volumétrica",
    "Integrar o campo de fio, anel e disco",
    "Usar simetria para cancelar componentes",
  ],
  sections: [
    {
      id: "ideia",
      title: "A ideia: picotar e somar",
      blocks: [
        {
          type: "text",
          text: r`Na prática, quase nunca temos cargas pontuais isoladas — temos fios, barras, anéis, placas e esferas carregadas. Como não dá para usar $E = kQ/r^2$ diretamente quando pontos diferentes do objeto estão a distâncias diferentes do ponto de interesse, a estratégia é **picotar** o corpo em pedacinhos infinitesimais $dq$ tão minúsculos que cada um se comporta como uma carga pontual, e depois somar tudo com uma integral.`,
        },
        {
          type: "intuition",
          title: "Da soma discreta à integral (com ajuda da simetria)",
          text: r`Integrar nada mais é do que somar infinitas setinhas $d\vec{E}$ de cada pedacinho $dq$. E a melhor notícia é que **a simetria costuma fazer metade do trabalho antes de você integrar**: no eixo de um anel ou na mediatriz de um fio, cada pedacinho de um lado tem um gêmeo do outro lado que cancela a componente lateral, sobrando apenas a componente ao longo do eixo de simetria.`,
        },
        {
          type: "formula",
          title: "Elemento de campo e densidades de carga",
          text: r`$$d\vec{E} = k\frac{dq}{r^2}\hat{r}, \qquad dq = \lambda\,dl = \sigma\,dA = \rho\,dV$$
Use a densidade adequada à geometria do corpo:`,
        },
        {
          type: "list",
          items: [
            r`**Densidade linear $\lambda$ (C/m):** para fios, barras e arcos ($dq = \lambda\,dx$ em reta, ou $dq = \lambda R\,d\theta$ em arco). Se uniforme, $\lambda = Q/L$.`,
            r`**Densidade superficial $\sigma$ (C/m²):** para placas, discos e cascas ($dq = \sigma\,dA$). Num disco dividido em anéis finos de raio $r$ e largura $dr$: $dA = 2\pi r\,dr$.`,
            r`**Densidade volumétrica $\rho$ (C/m³):** para sólidos 3D ($dq = \rho\,dV$). Numa esfera dividida em cascas finas de raio $r$: $dV = 4\pi r^2\,dr$.`,
          ],
        },
        {
          type: "recipe",
          title: "Roteiro em 4 passos para integrar qualquer distribuição",
          steps: [
            r`**Escolha o pedacinho $dq$:** expresse $dq$ em função de uma única variável de integração ao longo do objeto (ex.: $x$, $r$ ou $\theta$).`,
            r`**Escreva $dE$:** substitua $dq$ e a distância $r$ do pedacinho até o ponto $P$ em $dE = k\frac{dq}{r^2}$.`,
            r`**Projete nas componentes:** use a simetria para eliminar o que se cancela e multiplique $dE$ por $\cos\alpha$ ou $\sen\alpha$ para ficar só com a componente sobrevivente.`,
            r`**Integre nos limites do objeto:** lembre que as coordenadas do ponto $P$ (como $z$ ou $a$) são **constantes** durante a integral!`,
          ],
        },
        {
          type: "warning",
          text: r`**Nunca integre o vetor sem projetar antes!** Somar os módulos $\int dE$ só funciona quando todos os pedacinhos apontam exatamente na mesma direção (como ao longo do eixo de uma barra reta). Se as setas apontarem em direções diferentes, você precisa projetar cada $dE$ em $x$, $y$ ou $z$ antes de integrar.`,
        },
        {
          type: "checkpoint",
          question: r`Para calcular o campo no eixo de um disco circular carregado com densidade superficial uniforme $\sigma$, dividimos o disco em anéis finos concêntricos de raio $r$ e espessura $dr$. Qual é a carga $dq$ de cada anel?`,
          options: [
            {
              label: r`$dq = \sigma\,dr$`,
              feedback: r`Falta a circunferência do anel! $\sigma$ tem unidade $\text{C/m}^2$, então precisa ser multiplicada por uma **área** $dA$, não por um comprimento $dr$.`,
            },
            {
              label: r`$dq = \sigma\,(2\pi r\,dr)$`,
              correct: true,
              feedback: r`Exato! Um anel fino de comprimento $2\pi r$ e largura $dr$ tem área $dA = 2\pi r\,dr$, logo $dq = \sigma\,2\pi r\,dr$.`,
            },
            {
              label: r`$dq = \sigma\,(\pi r^2)$`,
              feedback: r`$\pi r^2$ é a área do disco inteiro até o raio $r$, não a área do anel infinitesimal de espessura $dr$.`,
            },
          ],
        },
      ],
    },
    {
      id: "resultados",
      title: "Os resultados que você precisa saber",
      blocks: [
        {
          type: "text",
          text: r`Quatro geometrias clássicas aparecem em quase todas as listas e provas. Mais importante do que decorar as fórmulas é saber interpretá-las e testar seus casos extremos.`,
        },
        {
          type: "formula",
          title: "Campos clássicos no eixo de simetria",
          text: r`$$\text{Anel (raio }R\text{, carga }Q\text{): } E = \frac{kQz}{(z^2 + R^2)^{3/2}}$$
$$\text{Fio reto infinito: } E = \frac{2k\lambda}{r} = \frac{\lambda}{2\pi\varepsilon_0 r}$$
$$\text{Disco (raio }R\text{, densidade }\sigma\text{): } E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2 + R^2}}\right)$$
$$\text{Plano infinito: } E = \frac{\sigma}{2\varepsilon_0}\ \text{(uniforme, independe da distância)}$$`,
        },
        {
          type: "compare",
          title: "Testes de sanidade: conferindo limites extremos",
          left: {
            label: "Muito longe do corpo (z ≫ R)",
            tone: "good",
            items: [
              r`Todo objeto finito visto de longe parece um ponto.`,
              r`No anel: $(z^2+R^2)^{3/2} \approx z^3$, logo $E \approx \frac{kQz}{z^3} = \frac{kQ}{z^2}$.`,
              r`Se sua resposta para um corpo finito não virar $kQ/z^2$ longe dele, há um erro de álgebra!`,
            ],
          },
          right: {
            label: "Muito perto do disco (z ≪ R)",
            tone: "neutral",
            items: [
              r`Pertinho do centro do disco, as bordas somem de vista e ele parece um plano infinito.`,
              r`A fração $\frac{z}{\sqrt{z^2+R^2}} \to 0$.`,
              r`O campo do disco vira $E \to \frac{\sigma}{2\varepsilon_0}$, exatamente o do plano infinito.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Campo no prolongamento de uma barra finita",
          open: true,
          statement: r`Uma barra fina de comprimento $L$ e carga total positiva $Q$ uniforme está sobre o eixo $x$, de $x = 0$ até $x = L$. Calcule o campo elétrico no ponto $P$ em $x = L + a$ ($a > 0$).`,
          understand: r`Como o ponto $P$ está sobre o próprio eixo da barra, todos os pedacinhos $dq$ empurram uma carga de prova positiva para $+x$. Todas as setas têm a mesma direção e sentido, então integramos direto sem precisar decompor.`,
          steps: [
            r`**Escreva $dq$ e a distância até $P$:** um pedacinho em posição $x$ de comprimento $dx$ tem carga $dq = \lambda\,dx$ (com $\lambda = Q/L$) e está a uma distância $r = (L + a) - x$ do ponto $P$.`,
            r`**Monte o elemento de campo $dE$:** $$dE = \frac{k\lambda\,dx}{(L + a - x)^2}.$$`,
            r`**Integre de $x = 0$ até $x = L$:** fazendo a substituição $u = L + a - x$ ($du = -dx$; quando $x=0$, $u=L+a$; quando $x=L$, $u=a$): $$E = k\lambda \int_0^L \frac{dx}{(L+a-x)^2} = k\lambda \left[\frac{1}{L+a-x}\right]_0^L = k\lambda \left(\frac{1}{a} - \frac{1}{L+a}\right).$$`,
            r`**Coloque no mesmo denominador e substitua $\lambda = Q/L$:** $$E = k\frac{Q}{L}\left(\frac{(L+a)-a}{a(L+a)}\right) = k\frac{Q}{L}\cdot\frac{L}{a(L+a)} = \frac{kQ}{a(L+a)}.$$`,
          ],
          answer: r`$E = \dfrac{kQ}{a(L+a)}$ na direção $+x$`,
          takeaway: r`Teste de sanidade: se $a \gg L$, então $L+a \approx a$ e $E \approx \frac{kQ}{a^2}$ (carga pontual!). Passou no teste.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Deduzindo o campo no eixo de um anel",
          open: true,
          statement: r`Mostre por integração que o campo no eixo de um anel de raio $R$ e carga uniforme $Q$, a uma distância $z$ do centro, vale $E_z = \dfrac{kQz}{(z^2+R^2)^{3/2}}$.`,
          understand: r`Por simetria, pedaços opostos do anel cancelam as componentes perpendiculares ao eixo $z$. Só precisamos somar a componente $dE_z = dE\cos\theta$ de todos os pedacinhos.`,
          steps: [
            r`**Geometria constante:** todo pedacinho $dq$ do anel está à mesma distância $r = \sqrt{z^2 + R^2}$ do ponto $P$, e faz o mesmo ângulo $\theta$ com o eixo $z$, onde $\cos\theta = \frac{z}{\sqrt{z^2 + R^2}}$.`,
            r`**Escreva $dE_z$:** $$dE_z = dE\cos\theta = \frac{k\,dq}{z^2 + R^2}\cdot\frac{z}{\sqrt{z^2 + R^2}} = \frac{kz}{(z^2 + R^2)^{3/2}}\,dq.$$`,
            r`**Integre sobre o anel:** como $k$, $z$ e $R$ não mudam quando percorremos o anel, tudo sai da integral, sobrando apenas $\int dq = Q$: $$E_z = \frac{kz}{(z^2+R^2)^{3/2}}\int dq = \frac{kQz}{(z^2+R^2)^{3/2}}.$$`,
          ],
          answer: r`$E_z = \dfrac{kQz}{(z^2+R^2)^{3/2}}$ ao longo do eixo`,
          pitfalls: [
            r`Achar que $z$ varia na integral: quem varia ao somar os pedacinhos do anel é a posição no anel, não a coordenada $z$ do ponto onde medimos o campo.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Você está a $10\text{ cm}$ de um plano infinito uniformemente carregado com densidade $\sigma$ e mede um campo $E_0$. Se você se afastar para $30\text{ cm}$ do plano, qual será o novo campo?`,
          options: [
            {
              label: r`$E_0 / 9$, pois o campo cai com $1/r^2$`,
              feedback: r`$1/r^2$ vale para carga pontual. Em um plano infinito, ao se afastar, a área do plano que contribui efetivamente na direção perpendicular aumenta e compensa a queda pela distância.`,
            },
            {
              label: r`$E_0 / 3$, pois cai com $1/r$`,
              feedback: r`Queda com $1/r$ é típica de um **fio** infinito, não de um plano infinito.`,
            },
            {
              label: r`$E_0$, exatamente o mesmo valor`,
              correct: true,
              feedback: r`Correto! O campo de um plano infinito vale $E = \frac{\sigma}{2\varepsilon_0}$ em qualquer ponto — ele é perfeitamente uniforme e não depende da distância.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Fio de $2$ m com $4\,\mu$C uniformes. Densidade linear?`, r`$Q/L$.`, [r`$\lambda=\frac{4\,\mu\text{C}}{2\text{ m}}$.`, r`$2\,\mu$C/m.`], r`$2\,\mu$C/m`, {
        takeaway: r`$\lambda=Q/L$.`,
      }),
      exm(r`Campo de um fio infinito com $\lambda=1\,\mu$C/m a $1$ m.`, r`$2k\lambda/r$.`, [r`$E=\frac{2k\lambda}{r}=\frac{2\cdot9\times10^9\cdot10^{-6}}{1}$.`, r`$2\cdot9\times10^3$.`], r`$1{,}8\times10^4$ N/C`, {
        takeaway: r`Fio infinito: $E\propto1/r$ (não $1/r^2$).`,
      }),
      exm(r`Campo no centro de um anel uniformemente carregado.`, r`Simetria.`, [r`Cada pedacinho tem um "parceiro" do lado oposto, à mesma distância.`, r`Contribuições opostas se cancelam.`], r`Zero`, {
        takeaway: r`No centro de um anel, campo nulo (mas o potencial não!).`,
      }),
      exm(r`Plano infinito com $\sigma=8{,}85\times10^{-12}$ C/m². Campo?`, r`$\sigma/2\varepsilon_0$.`, [r`$\frac{\sigma}{\varepsilon_0}=1$; com o fator $2$: $\frac12$.`], r`$0{,}5$ N/C`, {
        takeaway: r`Plano infinito: $\sigma/(2\varepsilon_0)$, sem depender da distância.`,
      }),
      exm(r`Longe de um anel ($z\gg R$), o campo se parece com o de quê?`, r`$z^2+R^2\approx z^2$.`, [r`$\frac{kQz}{(z^2)^{3/2}}=$`, r`$\frac{kQ}{z^2}$.`], r`Uma carga pontual`, {
        takeaway: r`De longe, todo objeto carregado vira carga pontual.`,
      }),
    ],
    [
      exm(r`Anel de $R=0{,}1$ m e $Q=10$ nC. Campo no eixo a $z=0{,}1$ m.`, r`$\frac{kQz}{(z^2+R^2)^{3/2}}$.`, [r`$kQ=9\times10^9\cdot10^{-8}=90$; $z^2+R^2=0{,}02$.`, r`$\frac{90\cdot0{,}1}{(0{,}02)^{3/2}}=\frac{9}{2{,}83\times10^{-3}}$.`], r`$\approx3{,}2\times10^3$ N/C`, {
        takeaway: r`Calcule $z^2+R^2$ primeiro e depois eleve a $3/2$.`,
      }),
      exm(r`Em que $z$ o campo do anel é máximo?`, r`Derive.`, [r`$\frac{d}{dz}\frac{z}{(z^2+R^2)^{3/2}}=\frac{(z^2+R^2)-3z^2}{(z^2+R^2)^{5/2}}$.`, r`$R^2-2z^2=0$.`], r`$z=R/\sqrt2$`, {
        understand: r`No centro o campo é zero; longe, cai. Tem que existir um máximo no meio.`,
        takeaway: r`Campo do anel: máximo em $z=R/\sqrt2$.`,
      }),
      exm(r`Dois planos paralelos com $+\sigma$ e $-\sigma$. Campo entre eles e fora?`, r`Some os de cada plano.`, [r`Cada plano dá $\frac{\sigma}{2\varepsilon_0}$: o positivo aponta para longe dele, o negativo, para perto.`, r`Entre: $\frac\sigma{\varepsilon_0}$; fora: zero.`], r`$\sigma/\varepsilon_0$ entre e zero fora`, {
        takeaway: r`É o capacitor de placas: campo uniforme dentro, nulo fora.`,
      }),
      exm(r`Disco de raio $R$ muito perto ($z\ll R$): campo?`, r`$\frac{z}{\sqrt{z^2+R^2}}\to0$.`, [r`O termo $\frac{z}{\sqrt{z^2+R^2}}$ vai a zero.`, r`$\frac{\sigma}{2\varepsilon_0}$.`], r`$\sigma/(2\varepsilon_0)$, como o plano infinito`, {
        takeaway: r`De muito perto, o disco "parece" infinito.`,
      }),
      exm(r`Escreva $dq$ para uma esfera com $\rho(r)=\rho_0\frac rR$ em cascas.`, r`Casca de raio $r$ e espessura $dr$.`, [r`Volume da casca: área $4\pi r^2$ vezes espessura $dr$.`, r`$dq=\rho_0\frac rR4\pi r^2dr$.`], r`$dq=\frac{4\pi\rho_0}{R}r^3dr$`, {
        takeaway: r`Densidade variável: escolha pedacinhos onde ela é constante (cascas).`,
      }),
    ],
    [
      exm(r`Fio finito de $-a$ a $a$ no eixo $x$; campo no ponto $(0,y)$.`, r`Componente $y$: $\int\frac{k\lambda y\,dx}{(x^2+y^2)^{3/2}}$.`, [r`Por simetria, as componentes $x$ de $x$ e $-x$ se cancelam.`, r`Integrando de $-a$ a $a$ (substituição $x=y\tan\theta$): $\frac{k\lambda}{y}\frac{2a}{\sqrt{a^2+y^2}}$.`], r`$E=\frac{2k\lambda a}{y\sqrt{a^2+y^2}}$`, {
        takeaway: r`Integrais com $(x^2+y^2)^{3/2}$: substitua $x=y\tan\theta$.`,
      }),
      exm(r`Mostre que o fio finito tende ao infinito quando $a\to\infty$.`, r`Limite.`, [r`$\frac{2a}{\sqrt{a^2+y^2}}\to2$.`, r`Fica $\frac{2k\lambda}{y}$.`], r`$E\to2k\lambda/y$`, {
        takeaway: r`Teste de limite: resultado geral tem que reproduzir o caso conhecido.`,
      }),
      exm(r`Semianel de raio $R$ com carga $Q$. Campo no centro.`, r`Só a componente de simetria sobra.`, [r`Todo pedacinho está à distância $R$ do centro; $dq=\lambda R\,d\theta$.`, r`$\lambda=\frac{Q}{\pi R}$; $E=\int_0^\pi\frac{k\lambda R\,d\theta}{R^2}\sin\theta=\frac{2k\lambda}{R}$.`], r`$E=\frac{2kQ}{\pi R^2}$`, {
        takeaway: r`Arcos: use $dq=\lambda R\,d\theta$ e integre no ângulo.`,
      }),
      exm(r`Disco com $\sigma=1\,\mu$C/m² e $R=0{,}2$ m. Campo a $0{,}2$ m no eixo.`, r`$\frac{\sigma}{2\varepsilon_0}(1-\frac{1}{\sqrt2})$.`, [r`Com $z=R$: $\frac{z}{\sqrt{z^2+R^2}}=\frac{1}{\sqrt2}$, e $1-\frac{1}{\sqrt2}\approx0{,}293$.`, r`$\frac{10^{-6}}{1{,}77\times10^{-11}}\cdot0{,}293$.`], r`$\approx1{,}66\times10^4$ N/C`, {
        takeaway: r`$2\varepsilon_0\approx1{,}77\times10^{-11}$.`,
      }),
      exm(r`Barra de comprimento $L$ e carga $Q$. Campo no ponto a $d$ do centro, na mediatriz.`, r`Fio finito com $a=L/2$.`, [r`É o fio finito com $a=L/2$ e $\lambda=Q/L$.`, r`$E=\frac{2k\lambda(L/2)}{d\sqrt{L^2/4+d^2}}$.`], r`$E=\frac{kQ}{d\sqrt{d^2+L^2/4}}$`, {
        takeaway: r`Reaproveite resultados prontos trocando os parâmetros.`,
      }),
    ],
    [
      exm(r`Deduza o campo do disco integrando anéis.`, r`Anel de raio $r$: $dq=\sigma2\pi r\,dr$.`, [r`Cada anel dá o campo do anel com $Q\to dq$: $dE=\frac{kz\sigma2\pi r\,dr}{(z^2+r^2)^{3/2}}$.`, r`$\int_0^R=\pi k\sigma z\cdot\left[\frac{2}{z}-\frac{2}{\sqrt{z^2+R^2}}\right]$.`, r`Com $k=\frac{1}{4\pi\varepsilon_0}$, simplifica.`], r`$E=\frac{\sigma}{2\varepsilon_0}\left(1-\frac{z}{\sqrt{z^2+R^2}}\right)$`, {
        takeaway: r`Objeto 2D = soma de anéis; 3D = soma de discos ou cascas.`,
      }),
      exm(r`Plano infinito com um furo circular de raio $R$. Campo no eixo a $z$.`, r`Plano menos disco.`, [r`Superposição: plano cheio menos um disco que "tapa" o furo.`, r`$\frac{\sigma}{2\varepsilon_0}-\frac{\sigma}{2\varepsilon_0}\left(1-\frac{z}{\sqrt{z^2+R^2}}\right)$.`], r`$E=\frac{\sigma}{2\varepsilon_0}\frac{z}{\sqrt{z^2+R^2}}$`, {
        takeaway: r`Furo = objeto cheio menos o pedaço que falta.`,
      }),
      exm(r`Fio semi-infinito (de $0$ a $\infty$ no eixo $x$). Campo no ponto $(0,y)$: componentes.`, r`Integre de $0$ a $\infty$.`, [r`Sem simetria esquerda-direita, as componentes $x$ não se cancelam.`, r`$E_y=\frac{k\lambda}{y}$; $E_x=-\frac{k\lambda}{y}$.`], r`$|E_x|=|E_y|=k\lambda/y$: o campo faz $45°$ com o fio`, {
        takeaway: r`Fio semi-infinito: metade do $E_y$ do fio inteiro, mais um $E_x$ de mesmo módulo.`,
      }),
      exm(r`Casca hemisférica de raio $R$ com $\sigma$. Campo no centro.`, r`Anéis a ângulo $\theta$.`, [r`Picote em anéis de raio $R\sin\theta$ e largura $R\,d\theta$; só a componente ao longo do eixo sobra ($\cos\theta$).`, r`$dE=k\frac{\sigma2\pi R^2\sin\theta\,d\theta}{R^2}\cos\theta$.`, r`$\int_0^{\pi/2}\sin\theta\cos\theta\,d\theta=\frac12$.`], r`$E=\frac{\sigma}{4\varepsilon_0}$`, {
        takeaway: r`Superfícies esféricas: $dA=2\pi R^2\sin\theta\,d\theta$.`,
      }),
      exm(r`Por que o campo de um plano infinito não diminui com a distância?`, r`Quanto do plano "contribui" muda com $z$.`, [r`Ao se afastar, cada carga contribui menos, mas uma área maior contribui com componente perpendicular relevante; os efeitos se compensam exatamente.`], r`A perda com a distância é compensada pela área que contribui`, {
        takeaway: r`Plano infinito: campo uniforme, em qualquer distância.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3Gauss: Lesson = {
  slug: "lei-de-gauss",
  title: "Lei de Gauss",
  summary: "Fluxo elétrico, lei de Gauss e aplicações com simetria esférica, cilíndrica e plana; condutores em equilíbrio.",
  goals: [
    "Calcular fluxo elétrico",
    "Escolher superfícies gaussianas adequadas",
    "Achar campos de esferas, cilindros e planos",
    "Aplicar Gauss a condutores",
  ],
  sections: [
    {
      id: "fluxo",
      title: "Fluxo: quantas linhas atravessam",
      blocks: [
        {
          type: "text",
          text: r`Integrar pela Lei de Coulomb dá trabalho mesmo em figuras simétricas como esferas e cilindros. A **Lei de Gauss** é um atalho poderoso baseado em simetria — e, para entendê-la, precisamos primeiro definir o **fluxo elétrico** $\Phi_E$, que mede "quantas linhas de campo atravessam uma superfície".`,
        },
        {
          type: "intuition",
          title: "Analogia da janela ao vento",
          text: r`Imagine o vento soprando com intensidade $E$ atravessando uma janela de área $A$. Entra muito ar quando o vento é forte ($E$ grande), quando a janela é larga ($A$ grande) e quando a janela está **de frente** para o vento. Se você girar a janela até deixá-la paralela ao vento ("de lado"), nenhuma corrente de ar a atravessa — fluxo zero.`,
        },
        {
          type: "formula",
          title: "Fluxo elétrico por uma superfície",
          text: r`$$\Phi_E = \vec{E}\cdot\vec{A} = E\,A\,\cos\theta \quad (\text{campo uniforme em placa plana}), \qquad \Phi_E = \int \vec{E}\cdot d\vec{A}$$
O vetor área $\vec{A}$ tem módulo $A$ e aponta na direção **normal** (perpendicular) à superfície. Para superfícies fechadas, a normal aponta sempre **para fora**.`,
        },
        {
          type: "warning",
          text: r`**Armadilha clássica do ângulo:** $\theta$ é o ângulo entre $\vec{E}$ e a **normal** da superfície — **não** entre $\vec{E}$ e a própria superfície! Se o campo fura a placa perpendicularmente, ele é paralelo à normal ($\theta = 0^\circ$), dando $\cos 0^\circ = 1$ (fluxo máximo).`,
        },
        {
          type: "checkpoint",
          question: r`Um campo elétrico uniforme de $200\text{ N/C}$ incide sobre uma placa plana de área $0{,}5\text{ m}^2$ fazendo um ângulo de $30^\circ$ com o **plano da placa**. Qual é o fluxo elétrico?`,
          options: [
            {
              label: r`$200 \cdot 0{,}5 \cdot \cos 30^\circ \approx 86{,}6\text{ N}\cdot\text{m}^2/\text{C}$`,
              feedback: r`Caiu na pegadinha! $30^\circ$ é o ângulo com a **placa**, não com a normal. A normal é perpendicular à placa, então o ângulo com a normal é $90^\circ - 30^\circ = 60^\circ$.`,
            },
            {
              label: r`$200 \cdot 0{,}5 \cdot \cos 60^\circ = 50\text{ N}\cdot\text{m}^2/\text{C}$`,
              correct: true,
              feedback: r`Perfeito! Como o campo faz $30^\circ$ com a placa, ele faz $\theta = 90^\circ - 30^\circ = 60^\circ$ com a normal. Assim, $\Phi_E = 200 \cdot 0{,}5 \cdot \cos 60^\circ = 50\text{ N}\cdot\text{m}^2/\text{C}$.`,
            },
            {
              label: r`$200 \cdot 0{,}5 = 100\text{ N}\cdot\text{m}^2/\text{C}$`,
              feedback: r`Isso seria o fluxo máximo, quando o campo é perpendicular à placa ($\theta = 0^\circ$ com a normal).`,
            },
          ],
        },
      ],
    },
    {
      id: "gauss",
      title: "Lei de Gauss",
      blocks: [
        {
          type: "text",
          text: r`Imagine agora envolver uma região do espaço com uma superfície fechada imaginária (como uma bexiga transparente — que chamamos de **superfície gaussiana**). Toda linha de campo que nasce dentro dela sai para fora (fluxo positivo); toda linha que vem de fora e apenas atravessa a bexiga entra por um lado e sai pelo outro, somando zero no total. Por isso, o fluxo líquido depende **apenas** da carga que está lá dentro.`,
        },
        {
          type: "formula",
          title: "Lei de Gauss",
          text: r`$$\Phi_E = \oint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{int}}}{\varepsilon_0}$$
Aqui, $\oint$ indica integral sobre uma superfície **fechada**, $Q_{\text{int}}$ é a soma algébrica das cargas **dentro** da superfície (com sinal!), e $\varepsilon_0 \approx 8{,}85 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$ é a permissividade do vácuo.`,
        },
        {
          type: "recipe",
          title: "Como usar Gauss para calcular o campo E sem sofrer",
          steps: [
            r`**Reconheça a simetria:** Gauss vale sempre, mas só isola $E$ facilmente em três simetrias: **esférica**, **cilíndrica** (fios/cilindros longos) ou **plana**.`,
            r`**Escolha a gaussiana passando pelo ponto desejado:**
- Simetria esférica $\to$ esfera concêntrica de raio $r$ ($A = 4\pi r^2$).
- Simetria cilíndrica $\to$ cilindro coaxial de raio $r$ e comprimento $L$: nas tampas $\vec{E} \perp d\vec{A}$ (fluxo $0$), só conta a lateral ($A = 2\pi r L$).
- Simetria plana $\to$ caixinha (cilindro ou paralelepípedo) atravessando o plano: só contam as duas tampas ($A_{\text{total}} = 2A$).`,
            r`**Tire $E$ da integral:** onde o campo é paralelo à normal e tem módulo constante, $\oint \vec{E}\cdot d\vec{A}$ vira simplesmente $E \cdot A_{\text{útil}}$.`,
            r`**Calcule $Q_{\text{int}}$ e isole $E$:** cuidado! $Q_{\text{int}}$ é só a carga **dentro** da gaussiana (se $r < R$ numa esfera maciça, você pega só uma fração da carga total).`,
          ],
        },
        {
          type: "compare",
          title: "Fluxo zero vs. Campo zero",
          left: {
            label: "Fluxo Φ = 0 na superfície",
            tone: "neutral",
            items: [
              r`Garante apenas que $Q_{\text{int}} = 0$ (carga líquida interna nula).`,
              r`Pode existir um campo forte atravessando a superfície!`,
              r`As linhas externas que entram saem na mesma quantidade.`,
            ],
          },
          right: {
            label: "Campo E = 0 em toda a superfície",
            tone: "good",
            items: [
              r`Implica automaticamente que $\Phi_E = 0$ e $Q_{\text{int}} = 0$.`,
              r`Só podemos concluir $E = 0$ quando a **simetria** garante que $E$ tem o mesmo módulo em toda a gaussiana.`,
            ],
          },
        },
      ],
    },
    {
      id: "resultados",
      title: "Resultados clássicos",
      blocks: [
        {
          type: "text",
          text: r`Aplicando o roteiro da Lei de Gauss às simetrias esférica, cilíndrica e plana, obtemos direto os campos mais importantes da eletrostática:`,
        },
        {
          type: "formula",
          title: "Campos clássicos obtidos pela Lei de Gauss",
          text: r`$$\text{Esfera carregada (fora, }r \ge R\text{): } E = \frac{kQ}{r^2}$$
$$\text{Esfera maciça isolante uniforme (dentro, }r < R\text{): } E = \frac{kQr}{R^3} = \frac{\rho r}{3\varepsilon_0}$$
$$\text{Casca esférica uniforme (dentro, }r < R\text{): } E = 0$$
$$\text{Fio ou cilindro longo (fora): } E = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{2k\lambda}{r}$$`,
        },
        {
          type: "intuition",
          title: "Por que dentro de uma esfera maciça o campo cresce linearmente com r?",
          text: r`Dentro de uma esfera maciça uniforme de raio $R$, uma gaussiana de raio $r < R$ envolve apenas a fração de volume $\frac{\frac{4}{3}\pi r^3}{\frac{4}{3}\pi R^3} = \frac{r^3}{R^3}$ da carga total $Q$. Na Lei de Gauss, temos $E\cdot 4\pi r^2 = \frac{Q}{\varepsilon_0}\frac{r^3}{R^3}$: o $r^3$ de cima divide pelo $r^2$ da área e sobra $r$! Assim, $E = 0$ bem no centro e cresce em linha reta até o máximo na superfície.`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Esfera maciça isolante por dentro e por fora",
          open: true,
          statement: r`Uma esfera isolante maciça de raio $R = 10\text{ cm}$ tem carga total $Q = +1\,\mu\text{C}$ distribuída uniformemente em seu volume. Calcule o campo elétrico a $r_1 = 5\text{ cm}$ e a $r_2 = 20\text{ cm}$ do centro.`,
          understand: r`Em $r_1 = 5\text{ cm} < R$, estamos **dentro** da esfera, então só conta a carga envolvida pela gaussiana de raio $5\text{ cm}$. Em $r_2 = 20\text{ cm} > R$, estamos **fora**, e toda a carga $Q$ está dentro da gaussiana.`,
          steps: [
            r`**Para $r_1 = 5\text{ cm} = 0{,}05\text{ m}$ (interior):** a fração de carga dentro da gaussiana é $\left(\frac{r_1}{R}\right)^3 = \left(\frac{5}{10}\right)^3 = \frac{1}{8}$, logo $Q_{\text{int}} = \frac{1\,\mu\text{C}}{8} = 0{,}125\,\mu\text{C}$. Aplicando $E \cdot 4\pi r_1^2 = \frac{Q_{\text{int}}}{\varepsilon_0}$, isto é, $E = k\frac{Q_{\text{int}}}{r_1^2}$ (que equivale a $\frac{k Q r_1}{R^3}$): $$E_1 = \frac{9 \times 10^9 \cdot 10^{-6} \cdot 0{,}05}{(0{,}10)^3} = \frac{450}{10^{-3}} = 4{,}5 \times 10^5\text{ N/C}.$$`,
            r`**Para $r_2 = 20\text{ cm} = 0{,}20\text{ m}$ (exterior):** toda a carga $Q$ fica dentro da gaussiana, então a esfera age como uma carga pontual no centro: $$E_2 = \frac{kQ}{r_2^2} = \frac{9 \times 10^9 \cdot 10^{-6}}{(0{,}20)^2} = \frac{9 \times 10^3}{0{,}04} = 2{,}25 \times 10^5\text{ N/C}.$$`,
          ],
          answer: r`$4{,}5 \times 10^5\text{ N/C}$ (em $5\text{ cm}$) e $2{,}25 \times 10^5\text{ N/C}$ (em $20\text{ cm}$)`,
          pitfalls: [
            r`Usar a carga total $Q$ dentro da esfera ($r < R$): se $\rho$ é constante, você precisa multiplicar $Q$ por $(r/R)^3$ (ou integrar $\rho$ se a densidade variar com $r$).`,
          ],
        },
      ],
    },
    {
      id: "condutores",
      title: "Condutores em equilíbrio",
      blocks: [
        {
          type: "text",
          text: r`Em um condutor metálico existem elétrons livres em abundância. Quando dizemos que o condutor está em **equilíbrio eletrostático**, significa que as cargas pararam de se mover. E para que nenhum elétron livre sinta força ($\vec{F} = q\vec{E} = \vec{0}$), é obrigatório que o campo elétrico seja **nulo em todo o interior do material condutor**.`,
        },
        {
          type: "list",
          items: [
            r`**$E = 0$ dentro do metal:** se houvesse campo interno, os elétrons se moveriam até criar um campo contrário que o cancelasse.`,
            r`**Toda carga em excesso vai para a superfície:** desenhando uma gaussiana inteira dentro do metal logo abaixo da superfície, como $E=0$ em toda ela, a Lei de Gauss obriga $Q_{\text{int}} = 0$ — não sobra carga líquida no interior.`,
            r`**Campo logo fora da superfície:** usando uma caixinha gaussiana que atravessa a superfície (uma tampa no metal com $E=0$, outra tampa logo fora no ar), sai $E_{\text{fora}} = \frac{\sigma}{\varepsilon_0}$, perpendicular à superfície.`,
            r`**Blindagem (Gaiola de Faraday):** uma cavidade vazia (sem carga dentro) cercada por um condutor tem $E = 0$, protegendo o interior contra campos elétricos externos.`,
          ],
        },
        {
          type: "warning",
          text: r`**A pergunta mais cobrada de Gauss com condutores:** imagine uma carga $+q$ colocada dentro de uma **cavidade** de uma casca condutora (que tem carga líquida total $Q$). Desenhando uma gaussiana que envolve a cavidade passando por dentro do metal, como $E = 0$ no metal, o fluxo é zero e $Q_{\text{int}}$ precisa ser zero! Logo, a parede **interna** da cavidade atrai uma carga induzida de **$-q$**, e a superfície **externa** fica com o restante, **$Q + q$** (conservando a carga total da casca).`,
        },
        {
          type: "checkpoint",
          question: r`Uma casca condutora esférica inicialmente neutra (carga total zero) possui uma carga pontual de $+3\,\mu\text{C}$ suspensa no centro de sua cavidade interna, sem tocar a casca. Quais são as cargas nas superfícies interna e externa da casca?`,
          options: [
            {
              label: r`Interna: $0$ e externa: $+3\,\mu\text{C}$`,
              feedback: r`Se a parede interna tivesse carga zero, uma gaussiana dentro do metal envolveria $+3\,\mu\text{C}$, gerando campo dentro do metal — o que viola o equilíbrio eletrostático.`,
            },
            {
              label: r`Interna: $-3\,\mu\text{C}$ e externa: $+3\,\mu\text{C}$`,
              correct: true,
              feedback: r`Exato! A parede interna assume $-3\,\mu\text{C}$ para zerar o fluxo numa gaussiana dentro do metal ($+3 - 3 = 0$). Como a casca era neutra, a superfície externa fica com $+3\,\mu\text{C}$.`,
            },
            {
              label: r`Interna: $-3\,\mu\text{C}$ e externa: $0$`,
              feedback: r`Cuidado com a conservação da carga! A casca é neutra ($q_{\text{int}} + q_{\text{ext}} = 0$), então se $-3\,\mu\text{C}$ vão para dentro, $+3\,\mu\text{C}$ sobram para fora.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Fluxo através de uma superfície fechada com $8{,}85\times10^{-12}$ C dentro.`, r`$Q/\varepsilon_0$.`, [r`$\Phi=\frac{8{,}85\times10^{-12}}{8{,}85\times10^{-12}}$.`, r`$1$.`], r`$1$ N·m²/C`, {
        takeaway: r`Fluxo por superfície fechada: $Q_{int}/\varepsilon_0$, qualquer que seja a forma.`,
      }),
      exm(r`Fluxo por uma superfície fechada sem carga dentro (mas com cargas fora).`, r`Só a interna conta.`, [r`Cada linha das cargas de fora que entra na superfície também sai.`, r`Zero.`], r`Zero`, {
        pitfalls: [r`Concluir que o campo é zero: o fluxo é zero, o campo não.`],
        takeaway: r`Cargas de fora não mudam o fluxo total.`,
      }),
      exm(r`Campo dentro de uma casca esférica carregada.`, r`Gaussiana interna sem carga.`, [r`Gaussiana esférica dentro da casca: $Q_{int}=0$; por simetria $E$ seria igual em toda ela, então $E\cdot4\pi r^2=0$.`, r`Zero.`], r`Zero`, {
        takeaway: r`Dentro de casca esférica uniforme: $E=0$.`,
      }),
      exm(r`Onde fica a carga em excesso de um condutor em equilíbrio?`, r`$E=0$ dentro.`, [r`Gaussiana logo abaixo da superfície, dentro do metal: $E=0$, então $Q_{int}=0$.`, r`Na superfície.`], r`Na superfície`, {
        takeaway: r`Condutor: carga só na superfície.`,
      }),
      exm(r`Campo uniforme de $100$ N/C perpendicular a uma área de $2$ m². Fluxo?`, r`$EA$.`, [r`Perpendicular à área = paralelo à normal: $\cos0°=1$.`, r`$\Phi=100\cdot2=200$.`], r`$200$ N·m²/C`, {
        takeaway: r`Fluxo máximo quando o campo "fura" a superfície de frente.`,
      }),
    ],
    [
      exm(r`Mesmo campo fazendo $60°$ com a normal.`, r`$EA\cos\theta$.`, [r`$\Phi=100\cdot2\cdot\cos60°$.`, r`$100$.`], r`$100$ N·m²/C`, {
        pitfalls: [r`Usar $\sin60°$: o ângulo dado já é com a normal.`],
        takeaway: r`$\Phi=EA\cos\theta$, $\theta$ medido da normal.`,
      }),
      exm(r`Carga $q$ no centro de um cubo. Fluxo por uma face?`, r`Seis faces iguais.`, [r`Fluxo total: $\frac{q}{\varepsilon_0}$. Por simetria, as seis faces recebem o mesmo.`, r`$\frac{q}{6\varepsilon_0}$.`], r`$q/(6\varepsilon_0)$`, {
        takeaway: r`Gauss + simetria dispensa integrar.`,
      }),
      exm(r`Cilindro longo com $\lambda=2\,\mu$C/m. Campo a $0{,}5$ m.`, r`$\frac{2k\lambda}{r}$.`, [r`$2k\lambda=2\cdot9\times10^9\cdot2\times10^{-6}=36\times10^3$.`, r`$\frac{36\times10^3}{0{,}5}$.`], r`$7{,}2\times10^4$ N/C`, {
        takeaway: r`Fora de um cilindro, o campo é o de um fio no eixo.`,
      }),
      exm(r`Campo logo fora de um condutor com $\sigma=8{,}85$ nC/m².`, r`$\sigma/\varepsilon_0$.`, [r`$E=\frac{8{,}85\times10^{-9}}{8{,}85\times10^{-12}}$.`, r`$1000$.`], r`$1000$ N/C`, {
        pitfalls: [r`Usar $\sigma/(2\varepsilon_0)$ do plano isolado: no condutor o campo dentro é zero e todo o fluxo sai por um lado.`],
        takeaway: r`Logo fora de condutor: $\sigma/\varepsilon_0$.`,
      }),
      exm(r`Esfera maciça uniforme: em que raio interno o campo é metade do campo na superfície?`, r`$E\propto r$ dentro.`, [r`Dentro, $E=\frac{kQr}{R^3}$ cresce linearmente com $r$.`, r`$r=R/2$.`], r`$r=R/2$`, {
        takeaway: r`Esfera uniforme: $E$ linear dentro, $1/r^2$ fora.`,
      }),
    ],
    [
      exm(r`Casca condutora (raios $a<b$) sem carga líquida com $+q$ no centro. Cargas nas superfícies?`, r`$E=0$ no metal.`, [r`Gaussiana dentro do metal: $E=0$, então a carga dentro dela é zero. Logo a parede interna precisa ter $-q$.`, r`Interna: $-q$; externa: $+q$.`], r`$-q$ na interna e $+q$ na externa`, {
        takeaway: r`A parede interna sempre "espelha" a carga da cavidade com sinal trocado.`,
      }),
      exm(r`Cilindro maciço de raio $R$ com $\rho$ uniforme. Campo dentro.`, r`Gaussiana cilíndrica de raio $r$.`, [r`Carga dentro da gaussiana: $\rho\pi r^2L$. Fluxo: só pela lateral.`, r`$E\cdot2\pi rL=\frac{\rho\pi r^2L}{\varepsilon_0}$.`], r`$E=\frac{\rho r}{2\varepsilon_0}$`, {
        takeaway: r`O comprimento $L$ da gaussiana sempre cancela.`,
      }),
      exm(r`Placa isolante infinita de espessura $d$ com $\rho$ uniforme. Campo dentro, a $x$ do plano central.`, r`Gaussiana simétrica.`, [r`Caixinha com tampas em $\pm x$: fluxo pelas duas tampas, carga $\rho\cdot2xA$ dentro.`, r`$2EA=\frac{\rho2xA}{\varepsilon_0}$.`], r`$E=\frac{\rho x}{\varepsilon_0}$`, {
        takeaway: r`Simetria plana: gaussiana em caixa, só as tampas contam.`,
      }),
      exm(r`Esfera com $\rho=\rho_0\frac{r}{R}$. Campo dentro.`, r`$Q_{int}=\int_0^r\rho_0\frac{r'}{R}4\pi r'^2dr'$.`, [r`Densidade variável: a carga interna precisa de integral em cascas.`, r`$Q_{int}=\frac{\pi\rho_0r^4}{R}$; $E4\pi r^2=\frac{Q_{int}}{\varepsilon_0}$.`], r`$E=\frac{\rho_0r^2}{4\varepsilon_0R}$`, {
        pitfalls: [r`Fazer $Q_{int}=\rho\cdot\frac43\pi r^3$: isso só vale para $\rho$ constante.`],
        takeaway: r`$\rho$ variável: $Q_{int}=\int\rho\,4\pi r^2dr$.`,
      }),
      exm(r`Campo da Terra perto da superfície é $\sim150$ N/C para baixo. Carga da Terra ($R=6{,}4\times10^6$ m)?`, r`$E=\frac{kQ}{R^2}$.`, [r`Campo para baixo = apontando para dentro: carga negativa.`, r`$Q=\frac{150\cdot4{,}1\times10^{13}}{9\times10^9}$.`], r`$\approx-6{,}8\times10^5$ C`, {
        takeaway: r`Sentido do campo dá o sinal: para dentro, negativa.`,
      }),
    ],
    [
      exm(r`Esfera com cavidade esférica descentrada (carga $\rho$ uniforme fora da cavidade). Mostre que o campo na cavidade é uniforme.`, r`Esfera cheia menos esfera da cavidade.`, [r`Esfera cheia com $+\rho$ mais uma esfera na cavidade com $-\rho$. Dentro de esfera uniforme, $\vec E=\frac{\rho}{3\varepsilon_0}\vec r$.`, r`$\vec E=\frac{\rho}{3\varepsilon_0}\vec r-\frac{\rho}{3\varepsilon_0}(\vec r-\vec a)$.`], r`$\vec E=\frac{\rho\vec a}{3\varepsilon_0}$, uniforme`, {
        takeaway: r`Buraco = carga negativa sobreposta.`,
      }),
      exm(r`Por que dentro de um carro você fica protegido de raios?`, r`Gaiola de Faraday.`, [r`A carga corre pela lataria (condutor) e o campo dentro fica praticamente nulo.`], r`A lataria age como gaiola de Faraday`, {
        pitfalls: [r`Achar que são os pneus de borracha: o raio atravessa quilômetros de ar, não vai parar em pneu.`],
        takeaway: r`Casca condutora blinda o interior.`,
      }),
      exm(r`Mostre a lei de Gauss para uma carga pontual no centro de uma esfera.`, r`$E$ constante e radial.`, [r`Na esfera, $E$ tem o mesmo módulo e é paralelo à normal em todo ponto.`, r`$\oint E\,dA=\frac{kq}{r^2}4\pi r^2=\frac{q}{\varepsilon_0}$.`], r`$\Phi=q/\varepsilon_0$, independente do raio`, {
        takeaway: r`A área cresce com $r^2$ e o campo cai com $1/r^2$: o fluxo fica igual.`,
      }),
      exm(r`Coaxial: fio interno com $+\lambda$ e cilindro externo com $-\lambda$. Campo entre e fora.`, r`Gaussiana cilíndrica.`, [r`Entre: só $+\lambda$ dentro; fora: carga total zero.`, r`Entre: $E\cdot2\pi rL=\frac{\lambda L}{\varepsilon_0}$.`], r`$\frac{\lambda}{2\pi\varepsilon_0r}$ entre e zero fora`, {
        takeaway: r`Cabo coaxial: o campo fica preso entre os condutores.`,
      }),
      exm(r`Lei de Gauss na forma diferencial: $\nabla\cdot\vec E=\frac{\rho}{\varepsilon_0}$. Ache $\rho$ para $\vec E=ax\hat i$.`, r`Divergente.`, [r`$\nabla\cdot\vec E=\frac{\partial(ax)}{\partial x}$.`, r`$\nabla\cdot\vec E=a$.`], r`$\rho=\varepsilon_0a$ (uniforme)`, {
        takeaway: r`Divergente do campo = onde há carga.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3Potencial: Lesson = {
  slug: "potencial-eletrico",
  title: "Potencial Elétrico",
  summary: "Energia potencial elétrica, potencial de cargas e distribuições, superfícies equipotenciais e relação entre E e V.",
  goals: [
    "Calcular energia potencial e potencial elétrico",
    "Somar potenciais (escalares) de várias cargas",
    "Obter E a partir de V e V a partir de E",
  ],
  sections: [
    {
      id: "ideia",
      title: "Potencial é \"altura\" elétrica",
      blocks: [
        {
          type: "text",
          text: r`Calcular campos elétricos exige somar vetores, decompor ângulos e cuidar de direções. Assim como na mecânica muitas vezes é bem mais simples usar **energia** ($mgh$) em vez de forças, na eletrostática trocamos o vetor $\vec{E}$ por uma grandeza escalar (um simples número em cada ponto): o **potencial elétrico** $V$.`,
        },
        {
          type: "intuition",
          title: "A ladeira elétrica",
          text: r`Pense no potencial elétrico $V$ como a **altitude** de um morro (com referência $V = 0$ no infinito). Uma carga **positiva** solta no espaço funciona como uma bola solta na ladeira: ela tende a "descer" espontaneamente do potencial mais alto para o mais baixo. Já uma carga **negativa** faz o contrário: tende a "subir" para potenciais maiores.`,
        },
        {
          type: "formula",
          title: "Energia potencial elétrica e potencial",
          text: r`$$U = k\frac{q_1 q_2}{r}, \qquad V = \frac{U}{q_0}, \qquad V_{\text{pontual}} = k\frac{q}{r}$$
A unidade de potencial no SI é o **volt** ($1\text{ V} = 1\text{ J/C}$). Para várias cargas pontuais, o potencial total é a soma algébrica simples: $V_{\text{total}} = \sum k\frac{q_i}{r_i}$.`,
        },
        {
          type: "compare",
          title: "Campo elétrico E (vetor) vs. Potencial V (escalar)",
          left: {
            label: "Campo elétrico E",
            tone: "neutral",
            items: [
              r`É **vetor**: exige desenho das setas e decomposição em $x$ e $y$.`,
              r`Na fórmula $E = k|q|/r^2$, você usa o módulo $|q|$ e cai com $1/r^2$.`,
              r`O sinal da carga só decide o sentido da seta.`,
            ],
          },
          right: {
            label: "Potencial elétrico V",
            tone: "good",
            items: [
              r`É **escalar**: só soma números, sem ângulos nem componentes.`,
              r`Na fórmula $V = kq/r$, você usa $q$ **com sinal** e cai com $1/r$.`,
              r`Carga positiva dá $V > 0$; carga negativa dá $V < 0$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Somando potenciais com sinal",
          open: true,
          statement: r`Uma carga $q_1 = +3\text{ nC}$ está na origem $(0,0)$ e outra $q_2 = -3\text{ nC}$ está em $(4,0)\text{ m}$. Calcule o potencial elétrico resultante no ponto $P = (0,3)\text{ m}$.`,
          understand: r`Como o potencial é escalar, não precisamos achar ângulos nem decompor vetores: basta descobrir a distância de cada carga até $P$ e somar $k\frac{q_1}{r_1} + k\frac{q_2}{r_2}$ mantendo o sinal de cada carga.`,
          steps: [
            r`**Calcule as distâncias até $P = (0,3)$:** de $(0,0)$ até $(0,3)$, temos $r_1 = 3\text{ m}$. De $(4,0)$ até $(0,3)$, pelo teorema de Pitágoras: $$r_2 = \sqrt{(0-4)^2 + (3-0)^2} = \sqrt{16 + 9} = 5\text{ m}.$$`,
            r`**Escreva o potencial de cada carga (com sinal!):** como $q_1 = +3 \times 10^{-9}\text{ C}$ e $q_2 = -3 \times 10^{-9}\text{ C}$, podemos colocar $k \cdot (3 \times 10^{-9}) = 9 \times 10^9 \cdot 3 \times 10^{-9} = 27\text{ V}\cdot\text{m}$ em evidência: $$V = k\frac{q_1}{r_1} + k\frac{q_2}{r_2} = 27\left(\frac{1}{3} - \frac{1}{5}\right).$$`,
            r`**Finalize a fração:** $$V = 27\left(\frac{5 - 3}{15}\right) = 27 \cdot \frac{2}{15} = \frac{54}{15} = 3{,}6\text{ V}.$$`,
          ],
          answer: r`$V = +3{,}6\text{ V}$`,
          pitfalls: [
            r`Esquecer o sinal negativo de $q_2$ e somar $\frac{1}{3} + \frac{1}{5}$ em vez de subtrair.`,
            r`Elevar as distâncias ao quadrado no denominador ($r^2$ é do campo; no potencial é $r$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Duas cargas de $+q$ e $-q$ estão fixas em $x = -a$ e $x = +a$. No ponto médio $x = 0$, o que podemos afirmar sobre o potencial $V$ e o campo $E$?`,
          options: [
            {
              label: r`$V = 0$ e $E = 0$`,
              feedback: r`O potencial realmente zera ($k\frac{q}{a} + k\frac{-q}{a} = 0$), mas o campo não: em $x=0$, o campo de $+q$ aponta para $+x$ e o de $-q$ também aponta para $+x$!`,
            },
            {
              label: r`$V = 0$, mas $E \neq 0$`,
              correct: true,
              feedback: r`Exato! Como escalares de sinais opostos a mesma distância, os potenciais se anulam ($V = 0$). Já os campos vetoriais apontam ambos da carga positiva para a negativa, somando-se.`,
            },
            {
              label: r`$V \neq 0$ e $E = 0$`,
              feedback: r`Isso aconteceria se as duas cargas tivessem o **mesmo sinal** ($+q$ e $+q$), onde os campos se cancelam no meio e os potenciais dobram.`,
            },
          ],
        },
      ],
    },
    {
      id: "relacao",
      title: "Relação entre E e V",
      blocks: [
        {
          type: "text",
          text: r`Se o potencial $V$ é a "altitude" do relevo elétrico, o campo elétrico $\vec{E}$ é a **inclinação** (declive) da ladeira: ele aponta exatamente na direção em que $V$ diminui mais depressa e é sempre perpendicular às **superfícies equipotenciais** (as "curvas de nível" onde $V$ é constante).`,
        },
        {
          type: "formula",
          title: "Ligação matemática entre campo e potencial",
          text: r`$$V_B - V_A = -\int_A^B \vec{E}\cdot d\vec{l}, \qquad \vec{E} = -\nabla V = -\left(\frac{\partial V}{\partial x}\hat{i} + \frac{\partial V}{\partial y}\hat{j} + \frac{\partial V}{\partial z}\hat{k}\right)$$
No caso especial de um **campo uniforme**, a relação fica bem simples: andando uma distância $d$ **a favor** do campo, $\Delta V = -E\,d$ (ou $|\Delta V| = E\,d$). Por isso, $1\text{ N/C} = 1\text{ V/m}$.`,
        },
        {
          type: "warning",
          text: r`Campo zero **não** implica potencial zero, e potencial zero **não** implica campo zero! O potencial é a altura e o campo é a inclinação: no centro de um anel carregado, o "fundo do vale" é plano ($E=0$), mas fica elevado ($V = kQ/R \neq 0$). Já no meio de um dipolo $+q/-q$, o terreno cruza a altitude zero ($V=0$) descendo uma rampa bem inclinada ($E \neq 0$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Obtendo o campo a partir de V(x,y)",
          open: true,
          statement: r`Em certa região do espaço, o potencial elétrico (em volts) varia com as coordenadas (em metros) segundo $V(x,y) = 3x^2 - 2y$. Determine o vetor campo elétrico $\vec{E}$ no ponto $(1, 1)$.`,
          understand: r`Como sabemos $V(x,y)$, não precisamos integrar nada: basta derivar $V$ parcialmente em relação a $x$ e a $y$ e trocar os sinais ($\vec{E} = -\nabla V$).`,
          steps: [
            r`**Calcule as derivadas parciais:** tratando $y$ como constante para derivar em $x$, e $x$ como constante para derivar em $y$: $$\frac{\partial V}{\partial x} = 6x, \qquad \frac{\partial V}{\partial y} = -2.$$`,
            r`**Aplique o sinal negativo de $\vec{E} = -\nabla V$:** $$E_x = -\frac{\partial V}{\partial x} = -6x, \qquad E_y = -\frac{\partial V}{\partial y} = -(-2) = +2.$$`,
            r`**Substitua o ponto $(x,y) = (1,1)$:** $$E_x = -6(1) = -6\text{ V/m}, \qquad E_y = +2\text{ V/m}.$$`,
          ],
          answer: r`$\vec{E} = (-6\hat{i} + 2\hat{j})\text{ V/m}$`,
          pitfalls: [
            r`Esquecer o sinal de menos de $\vec{E} = -\nabla V$: o campo aponta para onde o potencial **cai**, nunca para onde sobe.`,
          ],
        },
      ],
    },
    {
      id: "energia",
      title: "Energia e condutores",
      blocks: [
        {
          type: "text",
          text: r`Quando uma carga $q$ se move livremente apenas sob ação do campo elétrico de um ponto $A$ para um ponto $B$, a energia mecânica se conserva ($\Delta K + \Delta U = 0$): logo, $\Delta K = -q\,\Delta V = q(V_A - V_B)$. Em física atômica, é comum medir energia em **elétron-volts** ($1\text{ eV} = 1{,}6 \times 10^{-19}\text{ J}$): um elétron ou próton acelerado por $1\text{ V}$ ganha exatamente $1\text{ eV}$ de energia cinética.`,
        },
        {
          type: "list",
          items: [
            r`**Condutor em equilíbrio é equipotencial:** como $\vec{E} = \vec{0}$ dentro do condutor e perpendicular à superfície, caminhar entre dois pontos quaisquer dele dá $\Delta V = -\int \vec{E}\cdot d\vec{l} = 0$. Toda a superfície e todo o interior estão ao **mesmo potencial** ($V = kQ/R$ numa esfera condutora).`,
            r`**Esferas condutoras ligadas por fio:** viram um único condutor em equilíbrio, logo ficam com o **mesmo potencial** ($k\frac{q_1}{R_1} = k\frac{q_2}{R_2}$). A esfera menor recebe menos carga, mas fica com densidade superficial $\sigma = \frac{q}{4\pi R^2} \propto \frac{1}{R}$ **maior** — é o **poder das pontas** (para-raios).`,
          ],
        },
        {
          type: "recipe",
          title: "Como calcular a energia de montagem de um sistema de cargas",
          steps: [
            r`Conte **todos os pares distintos** $(i,j)$ sem repetir nenhum ($3$ cargas $\to 3$ pares; $4$ cargas $\to 6$ pares).`,
            r`Para cada par, calcule $U_{ij} = k\frac{q_i q_j}{r_{ij}}$ usando os valores de $q_i$ e $q_j$ **com sinal**.`,
            r`Some todos os pares: esse total é o trabalho necessário para trazer as cargas do infinito até suas posições.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um próton ($q = +e$) é solto do repouso em um ponto onde o potencial é $V_A = 100\text{ V}$ e move-se espontaneamente até outro ponto com $V_B = 40\text{ V}$. Quanto ele ganha de energia cinética?`,
          options: [
            {
              label: r`$60\text{ eV}$`,
              correct: true,
              feedback: r`Isso mesmo! Como é positivo, o próton vai espontaneamente do potencial maior ($100\text{ V}$) para o menor ($40\text{ V}$), atravessando $|\Delta V| = 60\text{ V}$. Como sua carga é $1\,e$, o ganho de energia cinética é $\Delta K = 60\text{ eV}$.`,
            },
            {
              label: r`$140\text{ eV}$`,
              feedback: r`O que importa na energia ganha é a **diferença** de potencial $\Delta V = V_B - V_A = -60\text{ V}$, e não a soma $100 + 40$.`,
            },
            {
              label: r`Não se move, pois cargas positivas vão para potenciais maiores`,
              feedback: r`É o oposto: cargas **positivas** descem a ladeira (vão para $V$ menor), enquanto cargas **negativas** sobem para $V$ maior.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Potencial a $0{,}3$ m de $1$ nC.`, r`$kq/r$.`, [r`$kq=9\times10^9\cdot10^{-9}=9$.`, r`$\frac{9}{0{,}3}$.`], r`$30$ V`, {
        takeaway: r`$k\cdot1$ nC $=9$ V·m: atalho útil.`,
      }),
      exm(r`Energia de $2\,\mu$C num ponto a $100$ V.`, r`$qV$.`, [r`$U=qV=2\times10^{-6}\cdot100$.`, r`$2\times10^{-4}$.`], r`$2\times10^{-4}$ J`, {
        takeaway: r`$U=qV$.`,
      }),
      exm(r`Campo uniforme de $500$ V/m: diferença de potencial em $4$ cm ao longo do campo.`, r`$Ed$.`, [r`$|\Delta V|=Ed=500\cdot0{,}04$.`, r`$20$.`], r`$20$ V (cai no sentido do campo)`, {
        takeaway: r`A favor do campo, o potencial cai.`,
      }),
      exm(r`Potencial é escalar ou vetor?`, r`Energia por carga.`, [r`Energia é um número, sem direção; dividida por carga, continua número.`, r`Escalar.`], r`Escalar`, {
        takeaway: r`Potenciais de várias cargas se somam como números, com sinal.`,
      }),
      exm(r`Elétron acelerado por $100$ V. Energia ganha?`, r`$eV$.`, [r`$\Delta K=e\cdot\Delta V$: por definição, $1$ eV para cada volt.`, r`$100$ eV.`, r`Em joules: $100\cdot1{,}6\times10^{-19}$.`], r`$100$ eV $=1{,}6\times10^{-17}$ J`, {
        takeaway: r`Carga $e$ atravessando $V$ volts ganha $V$ elétron-volts.`,
      }),
    ],
    [
      exm(r`Velocidade do elétron acelerado por $100$ V a partir do repouso.`, r`$\frac12mv^2=eV$.`, [r`Toda a energia $eV=1{,}6\times10^{-17}$ J vira cinética.`, r`$v=\sqrt{\frac{2\cdot1{,}6\times10^{-17}}{9{,}11\times10^{-31}}}$.`], r`$\approx5{,}9\times10^6$ m/s`, {
        takeaway: r`$v=\sqrt{2qV/m}$.`,
      }),
      exm(r`Energia potencial de duas cargas de $+1\,\mu$C a $1$ cm.`, r`$kq^2/r$.`, [r`$kq^2=9\times10^9\cdot10^{-12}=9\times10^{-3}$.`, r`$\frac{9\times10^{-3}}{0{,}01}$.`], r`$0{,}9$ J`, {
        takeaway: r`$U>0$: mesmo sinal, foi preciso trabalho para aproximar.`,
      }),
      exm(r`Potencial no centro de um quadrado de lado $a$ com $+q$ nos quatro cantos.`, r`Distância $a/\sqrt2$.`, [r`Do centro a cada canto: metade da diagonal, $\frac{a\sqrt2}{2}=\frac{a}{\sqrt2}$.`, r`Cada carga dá $\frac{kq\sqrt2}{a}$; são quatro iguais: $4\frac{kq\sqrt2}{a}$.`], r`$\frac{4\sqrt2\,kq}{a}$`, {
        takeaway: r`Potencial: só some números, sem se preocupar com direções.`,
      }),
      exm(r`Mesmo quadrado com $+q,-q,+q,-q$ alternados. Potencial e campo no centro?`, r`Some e use simetria.`, [r`Mesma distância, duas $+$ e duas $-$: os potenciais somam zero.`, r`Campos: cada carga tem a oposta (mesmo sinal) no canto diagonal, e os campos delas se cancelam.`], r`$V=0$ e $E=0$`, {
        takeaway: r`$V$ e $E$ são independentes: um ser zero não garante o outro (aqui ambos são).`,
      }),
      exm(r`$V=3x^2-2y$ (SI). Campo em $(1,1)$.`, r`$-\nabla V$.`, [r`$\nabla V=(6x,\,-2)$.`, r`$-(6x\hat i-2\hat j)$.`, r`Em $x=1$: $-6\hat i+2\hat j$.`], r`$-6\hat i+2\hat j$ V/m`, {
        pitfalls: [r`Esquecer o sinal de menos em $\vec E=-\nabla V$.`],
        takeaway: r`$\vec E=-\nabla V$: derive e troque o sinal.`,
      }),
    ],
    [
      exm(r`Trabalho para montar três cargas de $1\,\mu$C nos vértices de um triângulo equilátero de $0{,}1$ m.`, r`Soma dos três pares.`, [r`Três pares, todos com $r=0{,}1$ m: cada um vale $\frac{9\times10^{-3}}{0{,}1}=0{,}09$ J.`, r`$3\cdot\frac{9\times10^{-3}}{0{,}1}$.`], r`$0{,}27$ J`, {
        takeaway: r`Energia de montagem: some sobre os pares.`,
      }),
      exm(r`Potencial no eixo de um anel ($Q$, $R$) a uma distância $z$.`, r`Todos os pontos à mesma distância.`, [r`Todos os pedacinhos estão a $\sqrt{z^2+R^2}$ do ponto; como $V$ é escalar, basta somar as cargas.`, r`$\frac{kQ}{\sqrt{z^2+R^2}}$.`], r`$V=\frac{kQ}{\sqrt{z^2+R^2}}$`, {
        takeaway: r`Potencial do anel sai sem integral: mesma distância para todo pedaço.`,
      }),
      exm(r`Derive o potencial do anel para achar o campo.`, r`$E_z=-\frac{dV}{dz}$.`, [r`$-\frac{d}{dz}kQ(z^2+R^2)^{-1/2}=kQz(z^2+R^2)^{-3/2}$.`, r`$kQz(z^2+R^2)^{-3/2}$.`], r`$E=\frac{kQz}{(z^2+R^2)^{3/2}}$`, {
        takeaway: r`Calcular $V$ e derivar costuma ser mais fácil que integrar o campo vetorial.`,
      }),
      exm(r`Esfera condutora de $R=10$ cm a $9000$ V. Carga?`, r`$V=kQ/R$.`, [r`$Q=\frac{VR}{k}=\frac{9000\cdot0{,}1}{9\times10^9}$.`, r`$Q=\frac{900}{9\times10^9}$.`], r`$100$ nC`, {
        takeaway: r`Esfera condutora: $V=kQ/R$ na superfície e em todo o interior.`,
      }),
      exm(r`Duas esferas condutoras ($R$ e $2R$) longe uma da outra são ligadas por fio com carga total $Q$. Carga em cada?`, r`Mesmo potencial: $\frac{q_1}{R}=\frac{q_2}{2R}$.`, [r`Ligadas por fio, viram um só condutor: mesmo potencial.`, r`$q_2=2q_1$; $q_1+q_2=Q$.`], r`$Q/3$ na menor e $2Q/3$ na maior`, {
        takeaway: r`Condutores ligados: mesmo $V$, carga proporcional ao raio.`,
      }),
    ],
    [
      exm(r`No caso anterior, compare as densidades superficiais.`, r`$\sigma=\frac{q}{4\pi R^2}$.`, [r`$\sigma_1\propto\frac{1}{R^2}$, $\sigma_2\propto\frac{2}{4R^2}$.`, r`A menor tem o dobro da densidade.`], r`$\sigma_1=2\sigma_2$: pontas finas concentram carga (para-raios)`, {
        takeaway: r`Curvatura maior (raio menor) ⟹ mais carga por área e campo mais forte.`,
      }),
      exm(r`Potencial de uma esfera maciça uniforme dentro dela ($r<R$).`, r`Integre o campo de fora para dentro.`, [r`Na superfície, $V=\frac{kQ}{R}$. Entrando, some $-\int\vec E\cdot d\vec l$ com o campo interno $\frac{kQr}{R^3}$.`, r`$V(r)=\frac{kQ}{R}+\int_r^R\frac{kQr'}{R^3}dr'$.`], r`$V=\frac{kQ}{2R^3}(3R^2-r^2)$`, {
        takeaway: r`No centro, $V=\frac32\frac{kQ}{R}$: maior que na superfície.`,
      }),
      exm(r`Potencial de um fio infinito: por que não dá para pôr $V=0$ no infinito?`, r`$\int\frac{dr}{r}$ diverge.`, [r`$V(r)=-2k\lambda\ln r+C$ diverge em $r\to\infty$.`, r`A carga também vai ao infinito, então a referência usual não funciona.`], r`O logaritmo diverge; escolhe-se outra referência`, {
        takeaway: r`Só diferenças de potencial têm sentido físico.`,
      }),
      exm(r`Energia armazenada numa esfera condutora de carga $Q$ e raio $R$.`, r`$U=\frac12QV$.`, [r`O $\frac12$ aparece porque o potencial cresce de $0$ a $V$ enquanto a carga é trazida.`, r`$\frac12Q\frac{kQ}{R}$.`], r`$U=\frac{kQ^2}{2R}$`, {
        takeaway: r`Energia de carregar um condutor: $\frac12QV$.`,
      }),
      exm(r`Potencial de um dipolo longe: mostre que $V=\frac{kp\cos\theta}{r^2}$.`, r`$r_\pm\approx r\mp\frac d2\cos\theta$.`, [r`$kq\left(\frac1{r_+}-\frac1{r_-}\right)\approx\frac{kqd\cos\theta}{r^2}$.`, r`Com $p=qd$.`], r`$V=kp\cos\theta/r^2$`, {
        takeaway: r`Dipolo: $V\propto1/r^2$ e $E\propto1/r^3$.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3Capacitores: Lesson = {
  slug: "capacitores",
  title: "Capacitores",
  summary: "Capacitância, capacitor de placas paralelas, associações, energia armazenada e dielétricos.",
  goals: [
    "Calcular capacitâncias de geometrias simples",
    "Associar capacitores em série e paralelo",
    "Calcular energia armazenada e o efeito de dielétricos",
  ],
  sections: [
    {
      id: "capacitancia",
      title: "O que é capacitância",
      blocks: [
        {
          type: "text",
          text: r`Um **capacitor** é um dispositivo formado por dois condutores próximos (separados por ar ou por um isolante) projetado para armazenar carga elétrica e energia. Ao ligá-lo a uma bateria de tensão $V$, uma placa acumula $+Q$ e a outra $-Q$. Quanto maior a tensão aplicada, maior a carga acumulada — e a razão entre as duas é sempre constante: essa constante chama-se **capacitância** $C$.`,
        },
        {
          type: "intuition",
          title: "Analogia do reservatório de água",
          text: r`Imagine encher um tanque cilíndrico: $Q$ é a quantidade de água, $V$ é a altura que a água atinge e $C$ é a **área da base** do tanque. Se você despejar o dobro de água ($2Q$), o nível dobra ($2V$), mas a área da base do tanque ($C$) continua exatamente a mesma! A capacitância depende **só da geometria** das placas e do material entre elas, nunca de $Q$ ou $V$.`,
        },
        {
          type: "formula",
          title: "Definição de capacitância e geometrias básicas",
          text: r`$$C = \frac{Q}{V}, \qquad C_{\text{placas}} = \frac{\varepsilon_0 A}{d}, \qquad C_{\text{esfera}} = 4\pi\varepsilon_0 R$$
No SI, mede-se em **farads** ($1\text{ F} = 1\text{ C/V}$). Como $1\text{ F}$ é uma capacitância enorme, circuitos reais usam $\mu\text{F}$ ($10^{-6}\text{ F}$), $\text{nF}$ ($10^{-9}\text{ F}$) e $\text{pF}$ ($10^{-12}\text{ F}$).`,
        },
        {
          type: "warning",
          text: r`**Pegadinha clássica:** "se eu dobrar a tensão $V$ aplicada ao capacitor, o que acontece com $C$?" **Nada!** Dobrar $V$ faz dobrar $Q$, mantendo $C = Q/V$ inalterado. Você só muda $C$ alterando a área $A$, a distância $d$ ou o material dielétrico entre as placas.`,
        },
      ],
    },
    {
      id: "associacoes",
      title: "Associações",
      blocks: [
        {
          type: "text",
          text: r`Em circuitos, frequentemente combinamos vários capacitores para atingir a capacitância ou a tensão máxima desejada. As regras para **paralelo** e **série** funcionam exatamente ao contrário das regras de resistores.`,
        },
        {
          type: "formula",
          title: "Associações em paralelo e em série",
          text: r`$$\text{Paralelo: } C_{\text{eq}} = C_1 + C_2 + \cdots, \qquad \text{Série: } \frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2} + \cdots$$
Para apenas dois capacitores em série, vale o atalho produto sobre soma: $C_{\text{eq}} = \dfrac{C_1 C_2}{C_1 + C_2}$.`,
        },
        {
          type: "compare",
          title: "Capacitores em Paralelo vs. Série",
          left: {
            label: "Paralelo (ligados aos mesmos dois nós)",
            tone: "good",
            items: [
              r`**Mesma tensão $V$** em todos os capacitores.`,
              r`A carga total se soma: $Q_{\text{total}} = Q_1 + Q_2$.`,
              r`$C_{\text{eq}}$ **aumenta** (é como somar as áreas das placas).`,
            ],
          },
          right: {
            label: "Série (um atrás do outro, sem ramificação)",
            tone: "neutral",
            items: [
              r`**Mesma carga $Q$** em todos (por indução entre placas internas).`,
              r`A tensão se divide: $V_{\text{total}} = V_1 + V_2$.`,
              r`$C_{\text{eq}}$ é **menor** que o menor capacitor (como aumentar $d$).`,
              r`O **menor** capacitor fica com a **maior** tensão ($V_i = Q/C_i$).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Divisão de carga e tensão em série",
          open: true,
          statement: r`Dois capacitores de $C_1 = 3\,\mu\text{F}$ e $C_2 = 6\,\mu\text{F}$ são ligados em série a uma bateria de $12\text{ V}$. Determine a capacitância equivalente, a carga em cada capacitor e a tensão em cada um.`,
          understand: r`Em série, calculamos primeiro $C_{\text{eq}}$ pelo inverso da soma, depois achamos a carga $Q$ que sai da bateria (que será a mesma nos dois capacitores) e, por fim, usamos $V_i = Q/C_i$.`,
          steps: [
            r`**Capacitância equivalente em série:** usando o atalho produto/soma: $$C_{\text{eq}} = \frac{C_1 C_2}{C_1 + C_2} = \frac{3 \cdot 6}{3 + 6} = \frac{18}{9} = 2\,\mu\text{F}.$$`,
            r`**Carga armazenada em cada capacitor:** a carga total puxada da bateria é $Q = C_{\text{eq}} V = 2\,\mu\text{F} \cdot 12\text{ V} = 24\,\mu\text{C}$. Como estão em série, ambos ficam com $Q_1 = Q_2 = 24\,\mu\text{C}$.`,
            r`**Tensão em cada capacitor:** $$V_1 = \frac{Q}{C_1} = \frac{24\,\mu\text{C}}{3\,\mu\text{F}} = 8\text{ V}, \qquad V_2 = \frac{Q}{C_2} = \frac{24\,\mu\text{C}}{6\,\mu\text{F}} = 4\text{ V}.$$`,
          ],
          answer: r`$C_{\text{eq}} = 2\,\mu\text{F}$; $Q = 24\,\mu\text{C}$ em cada; $V_1 = 8\text{ V}$ e $V_2 = 4\text{ V}$`,
          takeaway: r`Conferência rápida: $V_1 + V_2 = 8 + 4 = 12\text{ V}$, e o menor capacitor ($3\,\mu\text{F}$) realmente ficou com a maior tensão!`,
        },
        {
          type: "checkpoint",
          question: r`Dois capacitores, $C_1 = 2\,\mu\text{F}$ e $C_2 = 10\,\mu\text{F}$, são ligados **em série** a uma fonte de $12\text{ V}$. Qual deles terá maior diferença de potencial entre as placas?`,
          options: [
            {
              label: r`$C_1$ ($2\,\mu\text{F}$), porque em série a carga $Q$ é a mesma e $V = Q/C$`,
              correct: true,
              feedback: r`Isso! Com a mesma carga $Q$, quem tem menor capacitância precisa de mais tensão ($V_1 = Q/C_1$) para segurar essa mesma carga.`,
            },
            {
              label: r`$C_2$ ($10\,\mu\text{F}$), porque tem maior capacitância`,
              feedback: r`Maior capacitância significa que ele guarda a mesma carga gastando **menos** tensão. Em série, a divisão de tensão é inversamente proporcional a $C$.`,
            },
            {
              label: r`Os dois ficam com $12\text{ V}$`,
              feedback: r`Ficar com a mesma tensão da fonte acontece na ligação em **paralelo**, não em série.`,
            },
          ],
        },
      ],
    },
    {
      id: "energia",
      title: "Energia e dielétricos",
      blocks: [
        {
          type: "text",
          text: r`Enquanto carregamos um capacitor, a tensão começa em zero e sobe linearmente até $V$, por isso o trabalho médio por unidade de carga é $\frac{1}{2}V$, e a energia armazenada vale $U = \frac{1}{2}QV$. Essa energia fica guardada no próprio **campo elétrico** entre as placas. Além disso, preencher o espaço entre as placas com um material isolante (**dielétrico** de constante $\kappa > 1$) polariza o material, reduz o campo interno e aumenta a capacitância para $C = \kappa C_0$.`,
        },
        {
          type: "formula",
          title: "Energia armazenada, densidade de energia e dielétrico",
          text: r`$$U = \frac{1}{2}QV = \frac{1}{2}CV^2 = \frac{Q^2}{2C}, \qquad u = \frac{1}{2}\varepsilon_0 E^2\ \text{(no vácuo)}, \qquad C = \kappa C_0$$
As três formas de $U$ são equivalentes (trocando $Q = CV$), mas escolher a certa evita erros quando mexemos nas placas ou inserimos um dielétrico.`,
        },
        {
          type: "compare",
          title: "O teste decisivo: ligado ou desligado da bateria?",
          left: {
            label: "Ligado à bateria (V constante)",
            tone: "good",
            items: [
              r`A bateria mantém $V$ fixo nos terminais.`,
              r`Use $U = \frac{1}{2}CV^2$ (pois $V$ não muda!).`,
              r`Se inserir dielétrico ($C \to \kappa C_0$), entram mais cargas ($Q$ sobe) e $U$ **aumenta** $\kappa$ vezes.`,
            ],
          },
          right: {
            label: "Desligado da bateria (Q constante)",
            tone: "neutral",
            items: [
              r`A carga $Q$ fica presa nas placas sem ter para onde ir.`,
              r`Use $U = \frac{Q^2}{2C}$ (pois $Q$ não muda!).`,
              r`Se inserir dielétrico ($C \to \kappa C_0$), $V = Q/C$ cai e $U$ **diminui** $\kappa$ vezes.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Capacitor de placas paralelas completo",
          open: true,
          statement: r`Um capacitor de placas paralelas a vácuo tem área $A = 0{,}01\text{ m}^2$ e separação $d = 1\text{ mm}$, e é conectado a uma bateria de $100\text{ V}$. Calcule sua capacitância, a carga armazenada e a energia acumulada.`,
          understand: r`Convertemos $d = 1\text{ mm} = 10^{-3}\text{ m}$, usamos a fórmula geométrica $C = \varepsilon_0 A/d$ e depois $Q = CV$ e $U = \frac{1}{2}CV^2$.`,
          steps: [
            r`**Calcule a capacitância:** usando $\varepsilon_0 = 8{,}85 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$: $$C = \frac{8{,}85 \times 10^{-12} \cdot 0{,}01}{10^{-3}} = 8{,}85 \times 10^{-12} \cdot 10^1 = 88{,}5 \times 10^{-12}\text{ F} = 88{,}5\text{ pF}.$$`,
            r`**Calcule a carga armazenada:** $$Q = C\,V = 88{,}5 \times 10^{-12}\text{ F} \cdot 100\text{ V} = 8{,}85 \times 10^{-9}\text{ C} = 8{,}85\text{ nC}.$$`,
            r`**Calcule a energia armazenada:** $$U = \frac{1}{2}CV^2 = \frac{1}{2} \cdot 88{,}5 \times 10^{-12} \cdot (100)^2 = 44{,}25 \times 10^{-12} \cdot 10^4 \approx 0{,}44 \times 10^{-6}\text{ J} = 0{,}44\,\mu\text{J}.$$`,
          ],
          answer: r`$C = 88{,}5\text{ pF}$, $Q = 8{,}85\text{ nC}$ e $U \approx 0{,}44\,\mu\text{J}$`,
        },
        {
          type: "checkpoint",
          question: r`Um capacitor é carregado por uma bateria, depois **desligado** dela, e só então inserimos um dielétrico de constante $\kappa = 3$ entre suas placas. O que acontece com $Q$, $V$ e $U$?`,
          options: [
            {
              label: r`$V$ permanece igual, enquanto $Q$ e $U$ triplicam`,
              feedback: r`Isso aconteceria se o capacitor continuasse **ligado** à bateria! Desligado, as cargas não têm como entrar nem sair, então $Q$ é que fica constante.`,
            },
            {
              label: r`$Q$ permanece igual, enquanto $V$ e $U$ caem para $1/3$ do valor inicial`,
              correct: true,
              feedback: r`Perfeito! Desligado $\Rightarrow Q$ constante. Como $C$ triplica ($3C_0$), temos $V = Q/C \to V_0/3$ e $U = Q^2/(2C) \to U_0/3$ (o dielétrico é puxado para dentro, realizando trabalho).`,
            },
            {
              label: r`$Q$ permanece igual, $V$ cai para $1/3$ e $U$ triplica`,
              feedback: r`Olhe para $U = \frac{Q^2}{2C}$: como $Q$ é fixo e $C$ está no **denominador**, triplicar $C$ divide a energia por $3$!`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$10\,\mu$F a $12$ V. Carga?`, r`$CV$.`, [r`$Q=CV=10\,\mu\text{F}\cdot12$ V.`, r`$120\,\mu$C.`], r`$120\,\mu$C`, {
        takeaway: r`$Q=CV$; $\mu$F vezes V dá $\mu$C.`,
      }),
      exm(r`$4$ e $6\,\mu$F em paralelo.`, r`Some.`, [r`Paralelo de capacitores soma direto: $4+6$.`, r`$10$.`], r`$10\,\mu$F`, {
        takeaway: r`Capacitor em paralelo: soma.`,
      }),
      exm(r`$3$ e $6\,\mu$F em série.`, r`Produto/soma.`, [r`$C_{eq}=\frac{3\cdot6}{3+6}$.`, r`$\frac{18}{9}$.`], r`$2\,\mu$F`, {
        pitfalls: [r`Somar $3+6=9$: isso é paralelo.`],
        takeaway: r`Série: o equivalente é menor que o menor.`,
      }),
      exm(r`Energia em $2\,\mu$F a $100$ V.`, r`$\frac12CV^2$.`, [r`$U=\frac12\cdot2\times10^{-6}\cdot100^2$.`, r`$10^{-6}\cdot10^4$.`], r`$10$ mJ`, {
        takeaway: r`$U=\frac12CV^2$.`,
      }),
      exm(r`Distância entre as placas dobra: capacitância?`, r`$1/d$.`, [r`$C=\frac{\varepsilon_0A}{d}$: $d$ no denominador.`, r`Metade.`], r`Cai pela metade`, {
        takeaway: r`Placas mais próximas ⟹ capacitância maior.`,
      }),
    ],
    [
      exm(r`Capacitor com dielétrico $\kappa=4$: antes $5$ pF, depois?`, r`$\kappa C_0$.`, [r`$C=4\cdot5$.`, r`$20$.`], r`$20$ pF`, {
        takeaway: r`Dielétrico multiplica $C$ por $\kappa$.`,
      }),
      exm(r`Capacitância da Terra como esfera ($R=6{,}4\times10^6$ m).`, r`$4\pi\varepsilon_0R$.`, [r`$4\pi\varepsilon_0=\frac{1}{k}$, então $C=\frac{R}{k}$.`, r`$\frac{6{,}4\times10^6}{9\times10^9}$.`], r`$\approx0{,}71$ mF`, {
        takeaway: r`Até a Terra tem menos de $1$ mF: farad é uma unidade enorme.`,
      }),
      exm(r`$2$, $3$ e $6\,\mu$F em série com $12$ V. Carga e tensão em cada?`, r`$C_{eq}=1\,\mu$F.`, [r`$\frac{1}{C_{eq}}=\frac12+\frac13+\frac16=1$, então $C_{eq}=1\,\mu$F.`, r`$Q=12\,\mu$C; $V=6$, $4$, $2$ V.`, r`Confira: $6+4+2=12$ V.`], r`$12\,\mu$C; $6$, $4$ e $2$ V`, {
        takeaway: r`Série: mesma carga; o menor capacitor pega a maior tensão.`,
      }),
      exm(r`Área de placas a $1$ mm para $1$ F.`, r`$A=\frac{Cd}{\varepsilon_0}$.`, [r`Isolando $A$ de $C=\frac{\varepsilon_0A}{d}$.`, r`$\frac{10^{-3}}{8{,}85\times10^{-12}}$.`], r`$\approx1{,}1\times10^8$ m² (um quadrado de $10$ km de lado)`, {
        takeaway: r`Supercapacitores usam materiais porosos e distâncias atômicas para chegar a farads.`,
      }),
      exm(r`Densidade de energia num campo de $10^6$ V/m no ar.`, r`$\frac12\varepsilon_0E^2$.`, [r`$u=\frac12\varepsilon_0E^2$.`, r`$0{,}5\cdot8{,}85\times10^{-12}\cdot10^{12}$.`], r`$\approx4{,}4$ J/m³`, {
        takeaway: r`A energia fica guardada no **campo**, entre as placas.`,
      }),
    ],
    [
      exm(r`Capacitor carregado e desligado da bateria; as placas são afastadas ao dobro. O que acontece com $Q$, $V$ e $U$?`, r`$Q$ fica.`, [r`Desligado: a carga não tem para onde ir, $Q$ fixo.`, r`$C$ cai à metade; $V$ dobra; $U=\frac{Q^2}{2C}$ dobra.`], r`$Q$ igual, $V$ e $U$ dobram (o trabalho de afastar vira energia)`, {
        pitfalls: [r`Usar $\frac12CV^2$ com $V$ fixo: aqui é $Q$ que fica fixo.`],
        takeaway: r`Desligado ⟹ $Q$ constante ⟹ use $Q^2/2C$.`,
      }),
      exm(r`Mesmo afastamento, mas ligado à bateria.`, r`$V$ fica.`, [r`Ligado: a bateria mantém $V$.`, r`$C$ cai à metade; $Q$ cai à metade; $U$ cai à metade.`], r`$V$ igual; $Q$ e $U$ caem à metade`, {
        takeaway: r`Ligado ⟹ $V$ constante ⟹ use $\frac12CV^2$.`,
      }),
      exm(r`$C_1=2\,\mu$F carregado a $100$ V é ligado a $C_2=3\,\mu$F descarregado. Tensão final e energia perdida?`, r`Carga conserva.`, [r`Carga inicial: $Q=2\cdot100=200\,\mu$C, que se divide até as tensões ficarem iguais (eles ficam em paralelo).`, r`$V=\frac{200}{5}=40$ V.`, r`$U_i=10$ mJ; $U_f=\frac12\cdot5\times10^{-6}\cdot1600=4$ mJ.`], r`$40$ V; perde $6$ mJ`, {
        understand: r`A carga se conserva, a energia não: parte vira calor nos fios e radiação.`,
        takeaway: r`Ligar capacitores: conserve a **carga**, nunca a energia.`,
      }),
      exm(r`Capacitor esférico de raios $a$ e $b$.`, r`$V=kQ\left(\frac1a-\frac1b\right)$.`, [r`Entre as esferas, o campo é o de uma carga pontual $Q$; integrando de $a$ a $b$ sai $V$.`, r`$C=\frac{Q}{V}$.`], r`$C=4\pi\varepsilon_0\frac{ab}{b-a}$`, {
        takeaway: r`Receita geral: suponha $Q$, ache $E$ por Gauss, integre para $V$, faça $Q/V$.`,
      }),
      exm(r`Capacitor cilíndrico (coaxial) de comprimento $L$, raios $a$ e $b$.`, r`$V=\frac{\lambda}{2\pi\varepsilon_0}\ln\frac ba$.`, [r`Campo entre os cilindros: $\frac{\lambda}{2\pi\varepsilon_0r}$; integrando de $a$ a $b$ aparece o logaritmo.`, r`$C=\frac{\lambda L}{V}$.`], r`$C=\frac{2\pi\varepsilon_0L}{\ln(b/a)}$`, {
        takeaway: r`Mesma receita: $Q\to E\to V\to C$.`,
      }),
    ],
    [
      exm(r`Placa metálica de espessura $t$ inserida no meio de um capacitor de placas a $d$. Nova capacitância?`, r`Dois capacitores em série com espaços somando $d-t$.`, [r`Dentro do metal $E=0$: é como se a distância efetiva fosse só o ar restante.`, r`$C=\frac{\varepsilon_0A}{d-t}$.`], r`$\frac{\varepsilon_0A}{d-t}$ (independe da posição)`, {
        takeaway: r`Placa metálica "encurta" a distância entre as placas.`,
      }),
      exm(r`Dielétrico $\kappa$ ocupando metade da área das placas. Capacitância?`, r`Dois em paralelo.`, [r`Lado a lado, sob a mesma tensão: paralelo. Cada um com área $A/2$.`, r`$\frac{\varepsilon_0A}{2d}(1+\kappa)$.`], r`$C=C_0\frac{1+\kappa}{2}$`, {
        takeaway: r`Dielétrico dividindo a **área** ⟹ paralelo.`,
      }),
      exm(r`Dielétrico $\kappa$ ocupando metade da distância entre as placas.`, r`Dois em série.`, [r`Empilhados, com a mesma carga: série. Cada um com distância $d/2$.`, r`$\frac{1}{C}=\frac{d/2}{\varepsilon_0A}+\frac{d/2}{\kappa\varepsilon_0A}$.`], r`$C=C_0\frac{2\kappa}{1+\kappa}$`, {
        takeaway: r`Dielétrico dividindo a **distância** ⟹ série.`,
      }),
      exm(r`Força entre as placas de um capacitor com carga $Q$ e área $A$.`, r`$F=-\frac{dU}{dx}$ com $Q$ fixo.`, [r`Com $Q$ fixo e distância $x$: $C=\frac{\varepsilon_0A}{x}$.`, r`$U=\frac{Q^2x}{2\varepsilon_0A}$.`, r`$U$ cresce com $x$: as placas querem se aproximar.`], r`$F=\frac{Q^2}{2\varepsilon_0A}$ (atrativa)`, {
        takeaway: r`Força a partir da energia: $F=-dU/dx$.`,
      }),
      exm(r`Mostre que a energia de um capacitor de placas é $u\cdot$volume, com $u=\frac12\varepsilon_0E^2$.`, r`$U=\frac12CV^2$ com $V=Ed$.`, [r`$\frac12\frac{\varepsilon_0A}{d}E^2d^2=\frac12\varepsilon_0E^2(Ad)$.`, r`$Ad$ é o volume entre as placas.`], r`$U=\frac12\varepsilon_0E^2\cdot Ad$`, {
        takeaway: r`Energia elétrica = densidade $\frac12\varepsilon_0E^2$ vezes volume.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3Corrente: Lesson = {
  slug: "corrente-eletrica",
  title: "Corrente Elétrica",
  summary: "Corrente, densidade de corrente, velocidade de deriva e sentido convencional.",
  goals: [
    "Calcular corrente e carga transportada",
    "Relacionar corrente com a velocidade de deriva",
    "Usar a densidade de corrente",
  ],
  sections: [
    {
      id: "corrente",
      title: "Corrente: carga por tempo",
      blocks: [
        {
          type: "text",
          text: r`Até aqui estudamos cargas paradas (eletrostática). Agora vamos colocá-las em movimento ao longo de um fio condutor: quando você aplica uma diferença de potencial nas pontas de um metal, o campo elétrico interno empurra os elétrons livres. A **corrente elétrica** $i$ mede exatamente a taxa com que a carga elétrica atravessa uma seção reta do fio a cada segundo.`,
        },
        {
          type: "formula",
          title: "Corrente elétrica e densidade de corrente",
          text: r`$$i = \frac{dq}{dt}, \qquad i_{\text{const}} = \frac{\Delta q}{\Delta t}, \qquad J = \frac{i}{A} = n\,|q|\,v_d$$
A unidade de corrente no SI é o **ampère** ($1\text{ A} = 1\text{ C/s}$): uma corrente de $1\text{ A}$ significa cerca de $6{,}25 \times 10^{18}$ elétrons passando por segundo. Já $J$ (em $\text{A/m}^2$) é a **densidade de corrente** (corrente por unidade de área $A$), $n$ é a concentração de portadores por volume ($\text{m}^{-3}$) e $v_d$ é a **velocidade de deriva**.`,
        },
        {
          type: "list",
          items: [
            r`**Corrente constante vs. variável:** se $i$ é constante, $q = i\,\Delta t$. Se $i(t)$ varia no tempo, $q = \int_{t_1}^{t_2} i(t)\,dt$ (numericamente igual à área sob o gráfico $i \times t$).`,
            r`**Ampère-hora (Ah):** baterias de celular ou carro vêm especificadas em $\text{mAh}$ ou $\text{Ah}$. Isso mede **carga elétrica** (e não corrente!), pois $1\text{ Ah} = 1\text{ A} \cdot 3600\text{ s} = 3600\text{ C}$.`,
            r`**Conservação da carga:** em regime estacionário num fio sem ramificações, a carga não se acumula em lugar nenhum — logo a corrente $i$ é exatamente a mesma em toda seção do fio.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Carga transportada por corrente variável",
          open: true,
          statement: r`A corrente elétrica em um fio varia com o tempo segundo $i(t) = 6t^2 + 2$ (com $i$ em ampères e $t$ em segundos). Quanta carga atravessa uma seção reta do fio entre $t = 0$ e $t = 2\text{ s}$?`,
          understand: r`Como a corrente não é constante, não podemos fazer simplesmente $i\cdot\Delta t$. Precisamos integrar $i(t)$ no intervalo de tempo pedido.`,
          steps: [
            r`**Monte a integral a partir de $i = dq/dt$:** $$q = \int_0^2 i(t)\,dt = \int_0^2 (6t^2 + 2)\,dt.$$`,
            r`**Calcule a primitiva e aplique os limites:** $$q = \left[6\frac{t^3}{3} + 2t\right]_0^2 = \left[2t^3 + 2t\right]_0^2 = (2\cdot 2^3 + 2\cdot 2) - 0 = 16 + 4 = 20\text{ C}.$$`,
          ],
          answer: r`$20\text{ C}$`,
          takeaway: r`Dada $q(t)$, **derive** para achar $i(t)$. Dada $i(t)$, **integre** para achar $q$.`,
        },
      ],
    },
    {
      id: "deriva",
      title: "Sentido e velocidade de deriva",
      blocks: [
        {
          type: "text",
          text: r`Por convenção histórica, adotamos como **sentido convencional** da corrente o sentido em que se moveriam **cargas positivas** (do potencial maior para o menor). Nos fios metálicos, quem realmente anda são os elétrons (negativos), que se deslocam no sentido **oposto** ao convencional — e com uma velocidade média surpreendentemente baixa, da ordem de décimos de milímetro por segundo!`,
        },
        {
          type: "intuition",
          title: "Por que a lâmpada acende na hora se o elétron anda tão devagar?",
          text: r`Pense em uma mangueira já **totalmente cheia de água**: quando você abre a torneira, a água sai na outra ponta no mesmo instante, mesmo que cada gotinha dentro da mangueira caminhe devagar. No fio é igual: ele já está lotado de elétrons livres. Ao fechar o interruptor, o **campo elétrico** se propaga pelo fio quase à velocidade da luz e empurra todos os elétrons do circuito ao mesmo tempo.`,
        },
        {
          type: "compare",
          title: "Fio grosso vs. Fio fino ligados em série",
          left: {
            label: "O que fica IGUAL",
            tone: "good",
            items: [
              r`A **corrente elétrica $i$** é exatamente a mesma nos dois trechos.`,
              r`Toda carga que entra no trecho grosso precisa sair pelo trecho fino.`,
            ],
          },
          right: {
            label: "O que MUDA com a área A",
            tone: "neutral",
            items: [
              r`A **densidade de corrente $J = i/A$** é maior no trecho fino.`,
              r`A **velocidade de deriva $v_d = \frac{i}{n\,|q|\,A}$** é maior no trecho fino (os elétrons aceleram no estreitamento, como água no bico da mangueira).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando a velocidade de deriva no cobre",
          open: true,
          statement: r`Um fio de cobre de área transversal $A = 1\text{ mm}^2$ conduz uma corrente constante de $2\text{ A}$. Sabendo que a densidade de elétrons livres do cobre é $n = 8{,}5 \times 10^{28}\text{ m}^{-3}$, calcule a velocidade de deriva $v_d$ dos elétrons.`,
          understand: r`Isolamos $v_d$ na relação $i = n\,e\,A\,v_d$. O único cuidado crítico é converter $1\text{ mm}^2$ para $\text{m}^2$ antes de jogar na conta.`,
          steps: [
            r`**Converta a área para o SI:** como $1\text{ mm} = 10^{-3}\text{ m}$, temos $A = 1\text{ mm}^2 = (10^{-3}\text{ m})^2 = 10^{-6}\text{ m}^2$.`,
            r`**Isole $v_d$:** $$v_d = \frac{i}{n\,e\,A} = \frac{2}{8{,}5 \times 10^{28} \cdot 1{,}6 \times 10^{-19} \cdot 10^{-6}}.$$`,
            r`**Agrupe os números e as potências de $10$:** no denominador, $8{,}5 \cdot 1{,}6 = 13{,}6$ e $10^{28 - 19 - 6} = 10^3$: $$v_d = \frac{2}{13{,}6 \times 10^3} \approx 0{,}147 \times 10^{-3}\text{ m/s} \approx 1{,}5 \times 10^{-4}\text{ m/s}.$$`,
          ],
          answer: r`$v_d \approx 1{,}5 \times 10^{-4}\text{ m/s}$ ($0{,}15\text{ mm/s}$)`,
          pitfalls: [
            r`Converter $1\text{ mm}^2$ como $10^{-3}\text{ m}^2$ em vez de $10^{-6}\text{ m}^2$ (erro de um fator $1000$!).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um fio cilíndrico conduz uma corrente $i$ constante e se estreita até ficar com a **metade do diâmetro** original. O que acontece com a velocidade de deriva $v_d$ no trecho mais fino?`,
          options: [
            {
              label: r`Dobra ($2v_d$)` ,
              feedback: r`Atenção! A área da seção circular é $A = \frac{\pi d^2}{4}$: se o diâmetro cai à metade, a área cai para **$1/4$**, não para metade.`,
            },
            {
              label: r`Quadruplica ($4v_d$)`,
              correct: true,
              feedback: r`Perfeito! Como a corrente $i$ se mantém e $A \propto d^2$ cai para $1/4$, temos $v_d = \frac{i}{n\,e\,A}$ aumentando $4$ vezes.`,
            },
            {
              label: r`Permanece igual, pois a corrente é a mesma`,
              feedback: r`A corrente $i$ é a mesma, mas ela precisa passar por uma área $4$ vezes menor — logo os elétrons precisam derivar $4$ vezes mais rápido.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$30$ C passam em $10$ s. Corrente?`, r`$q/t$.`, [r`$i=\frac{30}{10}$.`, r`$3$.`], r`$3$ A`, {
        takeaway: r`$i=q/t$.`,
      }),
      exm(r`$2$ A durante $1$ min. Carga?`, r`$it$.`, [r`$1$ min $=60$ s.`, r`$q=2\cdot60=120$.`], r`$120$ C`, {
        pitfalls: [r`Usar $t=1$ sem converter minutos em segundos.`],
        takeaway: r`Tempo sempre em segundos.`,
      }),
      exm(r`Quantos elétrons por segundo em $1$ A?`, r`$i/e$.`, [r`$1$ C por segundo, dividido pela carga de cada elétron.`, r`$\frac{1}{1{,}6\times10^{-19}}=6{,}25\times10^{18}$.`], r`$6{,}25\times10^{18}$`, {
        takeaway: r`Elétrons por segundo $=i/e$.`,
      }),
      exm(r`O sentido convencional é o do movimento de quê?`, r`Cargas positivas.`, [r`Foi definido antes de se saber que, nos metais, quem anda são os elétrons.`, r`Positivas.`], r`Cargas positivas`, {
        takeaway: r`Corrente convencional: sentido oposto ao dos elétrons.`,
      }),
      exm(r`$5$ A num fio de $2$ mm². Densidade de corrente?`, r`$i/A$.`, [r`$2$ mm² $=2\times10^{-6}$ m².`, r`$\frac{5}{2\times10^{-6}}$.`], r`$2{,}5\times10^6$ A/m²`, {
        takeaway: r`$1$ mm² $=10^{-6}$ m².`,
      }),
    ],
    [
      exm(r`$q(t)=4t^2$ C. Corrente em $t=3$ s.`, r`Derive.`, [r`$i=\frac{dq}{dt}=8t$.`, r`Em $t=3$: $8\cdot3$.`], r`$24$ A`, {
        takeaway: r`$q(t)$ dada ⟹ derive para achar $i$.`,
      }),
      exm(r`Bateria de $50$ Ah: por quanto tempo fornece $5$ A?`, r`Ah/A.`, [r`Ah é carga: $t=\frac{q}{i}=\frac{50\text{ Ah}}{5\text{ A}}$.`, r`$10$ h.`], r`$10$ h`, {
        takeaway: r`Ampère-hora ÷ ampère = horas.`,
      }),
      exm(r`Feixe de prótons de $1$ mA. Quantos prótons por segundo?`, r`$i/e$.`, [r`$\frac{10^{-3}}{1{,}6\times10^{-19}}$.`], r`$6{,}25\times10^{15}$`, {
        takeaway: r`Partículas por segundo $=i/q$.`,
      }),
      exm(r`Mesma corrente num fio que afina pela metade do diâmetro. O que muda na velocidade de deriva?`, r`$A\propto d^2$.`, [r`$v_d=\frac{i}{nqA}$: com $i$ igual, $v_d\propto\frac1A$.`, r`Área cai a $\frac14$.`], r`Quadruplica`, {
        pitfalls: [r`Achar que dobra: área depende do **quadrado** do diâmetro.`],
        takeaway: r`Fio mais fino, mesma corrente ⟹ elétrons mais rápidos.`,
      }),
      exm(r`Quanto tempo um elétron leva para percorrer $1$ m de fio com $v_d=10^{-4}$ m/s?`, r`$L/v_d$.`, [r`$t=\frac{1}{10^{-4}}$.`, r`$10^4$ s.`], r`$\approx2{,}8$ h`, {
        takeaway: r`Elétron individual é lento; o sinal é que é rápido.`,
      }),
    ],
    [
      exm(r`$i(t)=2e^{-t}$ A. Carga total que passa de $0$ a $\infty$.`, r`Integre.`, [r`Carga é a área sob $i(t)$.`, r`$\int_0^\infty2e^{-t}dt$.`, r`$=2\left[-e^{-t}\right]_0^\infty=2$.`], r`$2$ C`, {
        takeaway: r`Corrente variável: $q=\int i\,dt$.`,
      }),
      exm(r`Densidade de corrente $J=J_0\frac rR$ num fio de raio $R$. Corrente total?`, r`$\int J\,2\pi r\,dr$.`, [r`Anel fino de raio $r$: área $2\pi r\,dr$, onde $J$ é constante.`, r`$\frac{2\pi J_0}{R}\cdot\frac{R^3}{3}$.`], r`$i=\frac23\pi J_0R^2$`, {
        takeaway: r`$J$ variável: $i=\int J\,dA$, em anéis.`,
      }),
      exm(r`Anel com carga $Q$ girando a $\omega$. Corrente equivalente?`, r`Carga passa uma vez por volta.`, [r`Olhando um ponto fixo, toda a carga $Q$ passa por ele uma vez a cada período $T=\frac{2\pi}{\omega}$.`, r`$i=\frac{Q}{T}=\frac{Q\omega}{2\pi}$.`], r`$Q\omega/(2\pi)$`, {
        takeaway: r`Carga girando é corrente: $i=Q/T$.`,
      }),
      exm(r`Elétron no átomo de Bohr ($v=2{,}2\times10^6$ m/s, $r=5{,}3\times10^{-11}$ m). Corrente equivalente?`, r`$\frac{ev}{2\pi r}$.`, [r`Período: $T=\frac{2\pi r}{v}$, então $i=\frac{e}{T}=\frac{ev}{2\pi r}$.`, r`$\frac{1{,}6\times10^{-19}\cdot2{,}2\times10^6}{3{,}33\times10^{-10}}$.`], r`$\approx1{,}06$ mA`, {
        takeaway: r`Órbita = espira de corrente: é a origem do magnetismo atômico.`,
      }),
      exm(r`Por que a luz acende quase na hora, se os elétrons andam tão devagar?`, r`O campo se propaga.`, [r`O campo elétrico se estabelece em todo o fio quase à velocidade da luz; todos os elétrons começam a derivar ao mesmo tempo.`], r`O campo se propaga rápido e move os elétrons do fio todo`, {
        takeaway: r`Rápido é o sinal (campo), não os elétrons.`,
      }),
    ],
    [
      exm(r`Mostre que, em regime estacionário, a corrente é a mesma em todas as seções de um fio de espessura variável.`, r`Conservação da carga.`, [r`Se entrasse mais carga do que sai num trecho, a carga ali cresceria; em regime estacionário isso não acontece.`], r`Pela conservação da carga (equação da continuidade)`, {
        takeaway: r`Num fio sem ramificações, a corrente é a mesma em todo lugar.`,
      }),
      exm(r`Equação da continuidade: $\nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}$. O que significa?`, r`Balanço de carga.`, [r`O fluxo líquido de corrente saindo de um ponto é a taxa com que a carga ali diminui.`], r`A carga se conserva localmente`, {
        takeaway: r`Carga não some nem aparece: só flui.`,
      }),
      exm(r`Tempo médio entre colisões no cobre ($\sigma=6\times10^7$ S/m, $n=8{,}5\times10^{28}$): $\tau=\frac{m\sigma}{ne^2}$.`, r`Substitua.`, [r`$\frac{9{,}11\times10^{-31}\cdot6\times10^7}{8{,}5\times10^{28}\cdot2{,}56\times10^{-38}}$.`], r`$\approx2{,}5\times10^{-14}$ s`, {
        takeaway: r`Os elétrons colidem trilhões de vezes por segundo: por isso a deriva é lenta.`,
      }),
      exm(r`Num feixe de elétrons de $10$ kV e $1$ mA, quantos elétrons há por metro de feixe?`, r`$n_L=\frac{i}{ev}$.`, [r`Velocidade: energia $eV$ vira cinética.`, r`$v=\sqrt{2eV/m}=5{,}9\times10^7$ m/s.`, r`$\frac{10^{-3}}{1{,}6\times10^{-19}\cdot5{,}9\times10^7}$.`], r`$\approx1{,}06\times10^8$ por metro`, {
        takeaway: r`Feixe: $i=n_Lev$ (partículas por metro × carga × velocidade).`,
      }),
      exm(r`Corrente num semicondutor com elétrons e lacunas: como se somam as contribuições?`, r`Cargas opostas, sentidos opostos.`, [r`Elétrons para um lado e lacunas para o outro produzem corrente no mesmo sentido: $J=e(n v_n+p v_p)$.`], r`Somam-se: $J=e(nv_n+pv_p)$`, {
        takeaway: r`Carga negativa indo para a esquerda = corrente para a direita.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3ResistenciaOhm: Lesson = {
  slug: "resistencia-e-lei-de-ohm",
  title: "Resistência e Lei de Ohm",
  summary: "Resistência, resistividade, lei de Ohm, associação de resistores e variação com a temperatura.",
  goals: [
    "Aplicar a lei de Ohm",
    "Calcular resistência pela resistividade",
    "Associar resistores em série e paralelo",
  ],
  sections: [
    {
      id: "ohm",
      title: "Resistência e resistividade",
      blocks: [
        {
          type: "text",
          text: r`Para manter uma corrente $i$ passando por um condutor, é preciso aplicar uma tensão $V$ entre suas pontas, porque os elétrons colidem o tempo todo com os átomos do material. A **resistência elétrica** $R$ mede o quanto o componente dificulta a passagem de corrente; já a **resistividade** $\rho$ é uma propriedade intrínseca do **material** (o cobre tem $\rho$ baixíssima; a borracha, altíssima).`,
        },
        {
          type: "formula",
          title: "Lei de Ohm e Segunda Lei de Ohm (resistividade)",
          text: r`$$V = R\,i, \qquad R = \rho\frac{L}{A}, \qquad \vec{J} = \sigma\vec{E}\quad \left(\sigma = \frac{1}{\rho}\right)$$
Aqui, $R$ é medida em **ohms** ($\Omega$), $L$ é o comprimento do fio (em $\text{m}$), $A$ é a área da seção reta (em $\text{m}^2$) e $\rho$ é a resistividade (em $\Omega\cdot\text{m}$; para o cobre a $20\,^\circ\text{C}$, $\rho \approx 1{,}7 \times 10^{-8}\ \Omega\cdot\text{m}$).`,
        },
        {
          type: "intuition",
          title: "Por que R cresce com L e cai com A?",
          text: r`Pense em um corredor cheio de gente: quanto mais **comprido** o corredor ($L$ maior), mais obstáculos você enfrenta — por isso $R \propto L$. Quanto mais **largo** o corredor ($A$ maior), mais faixas livres existem para passar — por isso $R \propto 1/A$. Para fio circular de diâmetro $d$, $A = \frac{\pi d^2}{4}$, então dobrar o diâmetro quadruplica a área e reduz $R$ a $1/4$.`,
        },
        {
          type: "compare",
          title: "Material ôhmico vs. Não ôhmico",
          left: {
            label: "Componente ôhmico",
            tone: "good",
            items: [
              r`Obedece à **Lei de Ohm**: $R$ é **constante** para qualquer $V$ ou $i$ (a temperatura fixa).`,
              r`O gráfico $V \times i$ é uma **reta** passando pela origem.`,
              r`Exemplos: resistores comerciais, fios metálicos em temperatura constante.`,
            ],
          },
          right: {
            label: "Componente não ôhmico",
            tone: "neutral",
            items: [
              r`$R = V/i$ ainda **define** a resistência num ponto, mas $R$ muda conforme a tensão varia.`,
              r`O gráfico $V \times i$ é curvo.`,
              r`Exemplos: diodos, LEDs, lâmpadas incandescentes (que esquentam muito).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Armadilha do fio esticado:** se um fio é esticado até triplicar seu comprimento ($L \to 3L$), seu volume ($V_{\text{vol}} = A\cdot L$) **permanece constante**, o que significa que o fio afina ($A \to A/3$)! Logo, $R = \rho\frac{3L}{A/3} = 9R_0$: esticar $n$ vezes multiplica a resistência por **$n^2$**, e não por $n$.`,
        },
        {
          type: "checkpoint",
          question: r`Um fio metálico cilíndrico de resistência $R_0 = 5\ \Omega$ é esticado uniformemente até atingir o **triplo** de seu comprimento inicial, mantendo o volume constante. Qual será sua nova resistência?`,
          options: [
            {
              label: r`$15\ \Omega$`,
              feedback: r`Você multiplicou $L$ por $3$, mas esqueceu que, para manter o volume constante, a área da seção caiu para $A/3$.`,
            },
            {
              label: r`$45\ \Omega$`,
              correct: true,
              feedback: r`Exato! $L$ triplica ($\times 3$) e a área $A$ cai para $1/3$ (o que também multiplica $R$ por $3$). No total, $R = 3 \cdot 3 \cdot R_0 = 9 \cdot 5 = 45\ \Omega$.`,
            },
            {
              label: r`$5\ \Omega$, pois a resistividade $\rho$ do metal não mudou`,
              feedback: r`A resistividade $\rho$ é do material e realmente não muda, mas a **resistência** $R = \rho L/A$ depende das dimensões do fio!`,
            },
          ],
        },
      ],
    },
    {
      id: "associacoes",
      title: "Série e paralelo",
      blocks: [
        {
          type: "text",
          text: r`Circuitos reais ligam dezenas de resistores juntos. Para analisá-los, substituímos grupos em **série** ou em **paralelo** por um único resistor equivalente $R_{\text{eq}}$ que puxe a mesma corrente da fonte.`,
        },
        {
          type: "formula",
          title: "Associação de resistores",
          text: r`$$\text{Série: } R_{\text{eq}} = R_1 + R_2 + \cdots, \qquad \text{Paralelo: } \frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots$$
Atalhos úteis para o paralelo: para **dois** resistores, $R_{\text{eq}} = \dfrac{R_1 R_2}{R_1 + R_2}$; para **$n$ resistores iguais** de valor $R$, $R_{\text{eq}} = \dfrac{R}{n}$.`,
        },
        {
          type: "compare",
          title: "Série vs. Paralelo em resistores",
          left: {
            label: "Série (mesmo caminho)",
            tone: "neutral",
            items: [
              r`A corrente **não tem escolha**: passa a **mesma corrente $i$** por todos.`,
              r`A tensão se divide proporcionalmente: $V_k = V_{\text{total}}\frac{R_k}{R_{\text{eq}}}$ (**divisor de tensão**).`,
              r`$R_{\text{eq}}$ é sempre **maior** que o maior resistor.`,
            ],
          },
          right: {
            label: "Paralelo (mesmos dois nós)",
            tone: "good",
            items: [
              r`Todos estão ligados aos **mesmos dois pontos**: **mesma tensão $V$**.`,
              r`A corrente se divide (passa mais corrente pelo **menor** resistor).`,
              r`$R_{\text{eq}}$ é sempre **menor** que o menor resistor (mais caminhos livres!).`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como resolver circuitos mistos sem errar",
          steps: [
            r`**Marque os nós:** qualquer trecho ligado por fio ideal (sem resistor) tem o mesmo potencial e forma um único nó (dê letras $A, B, C\dots$).`,
            r`**Reduza de dentro para fora:** identifique blocos puros em série (mesmo fio sem bifurcação) ou paralelo (mesmo par de letras) e substitua pelo equivalente.`,
            r`**Ache a corrente total** na fonte com $i = V/R_{\text{eq}}$ e depois **volte de trás para frente** desfazendo os blocos para achar cada tensão e corrente parcial.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado — Circuito misto completo",
          open: true,
          statement: r`Resistores de $6\ \Omega$ e $3\ \Omega$ estão ligados em paralelo, e esse conjunto está em série com um resistor de $2\ \Omega$. O circuito inteiro é ligado a uma fonte ideal de $12\text{ V}$. Calcule a corrente total e a corrente que passa pelo resistor de $6\ \Omega$.`,
          understand: r`Primeiro reduzimos o paralelo ($6\ \Omega \parallel 3\ \Omega$), depois somamos com o de $2\ \Omega$ em série para achar a corrente total, e por fim voltamos ao bloco paralelo para descobrir a tensão nele.`,
          steps: [
            r`**Resolva o paralelo de $6\ \Omega$ e $3\ \Omega$:** $$R_p = \frac{6 \cdot 3}{6 + 3} = \frac{18}{9} = 2\ \Omega.$$`,
            r`**Some com o resistor de $2\ \Omega$ em série:** $$R_{\text{eq}} = R_p + 2 = 2 + 2 = 4\ \Omega.$$`,
            r`**Calcule a corrente total da fonte:** $$i_{\text{total}} = \frac{V}{R_{\text{eq}}} = \frac{12}{4} = 3\text{ A}.$$`,
            r`**Volte para o bloco paralelo:** a corrente $i_{\text{total}} = 3\text{ A}$ passa pelo equivalente $R_p = 2\ \Omega$, logo a tensão sobre o paralelo é $V_p = R_p \cdot i_{\text{total}} = 2 \cdot 3 = 6\text{ V}$. Como $6\ \Omega$ e $3\ \Omega$ estão em paralelo, ambos recebem $6\text{ V}$, então: $$i_{6\,\Omega} = \frac{V_p}{6} = \frac{6}{6} = 1\text{ A}\qquad (\text{e } i_{3\,\Omega} = \frac{6}{3} = 2\text{ A}).$$`,
          ],
          answer: r`Corrente total $= 3\text{ A}$; corrente no resistor de $6\ \Omega = 1\text{ A}$`,
          pitfalls: [
            r`Parar na conta $\frac{1}{R_p} = \frac{1}{6} + \frac{1}{3} = \frac{1}{2}$ e esquecer de inverter no final para achar $R_p = 2\ \Omega$.`,
          ],
        },
      ],
    },
    {
      id: "temperatura",
      title: "Resistência e temperatura",
      blocks: [
        {
          type: "text",
          text: r`A resistência de um componente não depende só da geometria: ela também muda com a temperatura. Nos **metais**, aquecer o fio faz os átomos da rede cristalina vibrarem com maior amplitude, aumentando o número de colisões com os elétrons livres: por isso a resistividade **aumenta** com $T$ ($\alpha > 0$). Já em **semicondutores** e no **carbono**, o aquecimento libera muito mais portadores de carga disponíveis, fazendo a resistividade **diminuir** ($\alpha < 0$).`,
        },
        {
          type: "formula",
          title: "Variação linear com a temperatura",
          text: r`$$\rho(T) = \rho_0\big[1 + \alpha(T - T_0)\big], \qquad R(T) = R_0\big[1 + \alpha(T - T_0)\big]$$
onde $\rho_0$ e $R_0$ são os valores na temperatura de referência $T_0$ e $\alpha$ é o **coeficiente de temperatura da resistividade** (em $^\circ\text{C}^{-1}$ ou $\text{K}^{-1}$).`,
        },
        {
          type: "checkpoint",
          question: r`Por que uma lâmpada incandescente comum (filamento metálico de tungstênio, $\alpha > 0$) costuma queimar justamente no instante em que você aperta o interruptor para ligá-la?`,
          options: [
            {
              label: r`Porque frio o filamento tem resistência muito menor, deixando passar um pico de corrente ao ligar`,
              correct: true,
              feedback: r`Exato! Como o tungstênio é metal ($\alpha > 0$), em temperatura ambiente sua resistência chega a ser $10$ vezes menor do que quando está aceso a $\sim 2000\,^\circ\text{C}$. Na partida, $i = V/R$ dá um pico intenso que rompe um ponto já desgastado.`,
            },
            {
              label: r`Porque frio o filamento tem resistência muito maior e esquenta mais rápido`,
              feedback: r`Nos metais, a resistência **sobe** com a temperatura ($\alpha > 0$); logo, quando está frio, a resistência é **menor**, não maior.`,
            },
            {
              label: r`Porque a tensão da tomada sobe para o dobro quando o interruptor fecha`,
              feedback: r`A tensão da rede permanece a mesma; o que muda bruscamente é a corrente $i = V/R$ devido à resistência baixa do filamento frio.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$12$ V num resistor de $4$ Ω. Corrente?`, r`$V/R$.`, [r`$i=\frac{12}{4}$.`, r`$3$.`], r`$3$ A`, {
        takeaway: r`$i=V/R$.`,
      }),
      exm(r`$10$ Ω e $20$ Ω em série.`, r`Some.`, [r`Série soma direto: $10+20$.`, r`$30$.`], r`$30$ Ω`, {
        takeaway: r`Resistor em série: soma.`,
      }),
      exm(r`$10$ Ω e $10$ Ω em paralelo.`, r`Iguais: metade.`, [r`$\frac{10\cdot10}{10+10}$.`, r`$5$.`], r`$5$ Ω`, {
        takeaway: r`$n$ resistores iguais em paralelo: $R/n$.`,
      }),
      exm(r`Fio com comprimento dobrado: resistência?`, r`$R\propto L$.`, [r`$R=\rho\frac LA$ com $L\to2L$.`, r`Dobra.`], r`Dobra`, {
        takeaway: r`$R\propto L$.`,
      }),
      exm(r`Fio com diâmetro dobrado: resistência?`, r`$R\propto1/d^2$.`, [r`Área $\propto d^2$: dobrar $d$ quadruplica $A$.`, r`$\frac14$.`], r`Cai para $1/4$`, {
        pitfalls: [r`Dizer que cai à metade: a área vai com o quadrado do diâmetro.`],
        takeaway: r`$R\propto1/d^2$.`,
      }),
    ],
    [
      exm(r`Fio de cobre de $100$ m e $1$ mm².`, r`$\rho L/A$.`, [r`$A=10^{-6}$ m².`, r`$\frac{1{,}7\times10^{-8}\cdot100}{10^{-6}}$.`], r`$1{,}7$ Ω`, {
        takeaway: r`Converta mm² para m² antes de usar $\rho L/A$.`,
      }),
      exm(r`$3$, $6$ e $2$ Ω em paralelo.`, r`$\frac13+\frac16+\frac12=1$.`, [r`Com denominador $6$: $\frac{2+1+3}{6}=1$.`, r`$R_{eq}=1$.`], r`$1$ Ω`, {
        pitfalls: [r`Parar em $\frac{1}{R_{eq}}=1$ e esquecer de inverter (aqui coincide, mas não em geral).`],
        takeaway: r`Paralelo: some os inversos e **inverta** no final.`,
      }),
      exm(r`Filamento de tungstênio de $20$ Ω a $20$ °C ($\alpha=4{,}5\times10^{-3}$/°C). Resistência a $2020$ °C (aproximação linear)?`, r`$R_0(1+\alpha\Delta T)$.`, [r`$\Delta T=2000$ °C; $\alpha\Delta T=9$.`, r`$20(1+9)$.`], r`$\approx200$ Ω`, {
        takeaway: r`Lâmpada fria tem resistência muito menor: por isso queima ao ligar.`,
      }),
      exm(r`Campo elétrico num fio de cobre com $J=10^6$ A/m².`, r`$E=\rho J$.`, [r`$J=\sigma E\Rightarrow E=\rho J=1{,}7\times10^{-8}\cdot10^6$.`, r`$1{,}7\times10^{-2}$.`], r`$0{,}017$ V/m`, {
        takeaway: r`Dentro de fio com corrente, $E\neq0$ (não é equilíbrio eletrostático).`,
      }),
      exm(r`Divisor de tensão: $1$ kΩ e $2$ kΩ em série com $9$ V. Tensão no de $2$ kΩ?`, r`Proporção.`, [r`Mesma corrente; tensão proporcional a $R$. O de $2$ kΩ tem $\frac23$ do total.`, r`$9\cdot\frac23$.`], r`$6$ V`, {
        takeaway: r`Série: $V_i=V\cdot R_i/R_{\text{total}}$.`,
      }),
    ],
    [
      exm(r`Doze resistores de $R$ nas arestas de um cubo. Resistência entre vértices opostos.`, r`Simetria: $3$, $6$, $3$ caminhos.`, [r`Saindo do vértice, a corrente se divide igualmente em $3$ arestas; depois em $6$; depois converge por $3$.`, r`Vértices simétricos têm o mesmo potencial e podem ser juntados: três blocos em série.`, r`$\frac R3+\frac R6+\frac R3$.`], r`$\frac56R$`, {
        takeaway: r`Pontos de mesmo potencial podem ser ligados sem mudar nada.`,
      }),
      exm(r`Escada infinita de resistores $R$ (série) e $R$ (paralelo). Resistência de entrada?`, r`$R_{eq}=R+\frac{RR_{eq}}{R+R_{eq}}$.`, [r`Tirar um degrau de uma escada infinita deixa outra escada infinita igual: o resto vale $R_{eq}$.`, r`$R_{eq}^2-RR_{eq}-R^2=0$.`], r`$R_{eq}=\frac{1+\sqrt5}{2}R\approx1{,}62R$`, {
        takeaway: r`Estruturas infinitas: o resto é igual ao todo.`,
      }),
      exm(r`Fio de $10$ Ω é esticado até o dobro do comprimento (volume constante). Nova resistência?`, r`$L$ dobra, $A$ cai à metade.`, [r`Volume $LA$ constante: se $L$ dobra, $A$ cai à metade.`, r`$R=\rho\frac LA$: dobra pelo $L$ e dobra pelo $A$: $\times4$.`], r`$40$ Ω`, {
        pitfalls: [r`Responder $20$ Ω esquecendo que o fio também afina.`],
        takeaway: r`Esticar $n$ vezes ⟹ $R\times n^2$.`,
      }),
      exm(r`Resistência entre as faces de um tronco de cone de raios $a$ e $b$ e comprimento $L$.`, r`Some discos: $\int\frac{\rho\,dx}{\pi r(x)^2}$.`, [r`Fatias finas em série, cada uma com $dR=\frac{\rho\,dx}{\pi r^2}$.`, r`$r$ linear em $x$: a integral dá $\frac{\rho L}{\pi ab}$.`], r`$R=\frac{\rho L}{\pi ab}$`, {
        takeaway: r`Seção variável: fatias em série, $R=\int\rho\,dx/A(x)$.`,
      }),
      exm(r`Casca cilíndrica (raios $a$ e $b$, comprimento $L$) conduzindo radialmente. Resistência?`, r`$dR=\frac{\rho\,dr}{2\pi rL}$.`, [r`Cascas finas em série: comprimento $dr$, área $2\pi rL$.`, r`$\int_a^b$.`], r`$R=\frac{\rho}{2\pi L}\ln\frac ba$`, {
        takeaway: r`Escolha fatias perpendiculares à corrente.`,
      }),
    ],
    [
      exm(r`Ponte de Wheatstone equilibrada com $R_1=100$, $R_2=200$, $R_3=150$ Ω. Valor de $R_x$?`, r`$\frac{R_1}{R_2}=\frac{R_3}{R_x}$.`, [r`Ponte equilibrada: corrente zero no galvanômetro, as razões são iguais.`, r`$R_x=150\cdot2$.`], r`$300$ Ω`, {
        takeaway: r`Ponte equilibrada: produtos cruzados iguais.`,
      }),
      exm(r`Por que o paralelo é sempre menor que o menor resistor?`, r`Caminhos a mais.`, [r`Cada caminho extra deixa passar mais corrente com a mesma tensão.`, r`Mais corrente com a mesma tensão = resistência menor.`], r`Cada ramo novo só acrescenta caminhos para a corrente`, {
        takeaway: r`Teste rápido: paralelo < menor; série > maior.`,
      }),
      exm(r`Resistor de carbono ($\alpha<0$): esquenta e a corrente aumenta ou diminui (mesma tensão)?`, r`$\alpha<0$: $R$ cai.`, [r`Esquentando, $R$ diminui; com $V$ fixo, $i=V/R$ cresce.`, r`Corrente aumenta.`], r`Aumenta`, {
        takeaway: r`$\alpha<0$: esquenta ⟹ conduz melhor.`,
      }),
      exm(r`Combine um fio de cobre e um de carbono em série para ter resistência que não varia com a temperatura. Razão das resistências?`, r`$R_1\alpha_1+R_2\alpha_2=0$.`, [r`Em série, as variações somam: $\Delta R=(R_1\alpha_1+R_2\alpha_2)\Delta T$, que deve ser zero.`, r`$\alpha_{Cu}=3{,}9\times10^{-3}$, $\alpha_C=-5\times10^{-4}$.`, r`$\frac{R_C}{R_{Cu}}=\frac{3{,}9\times10^{-3}}{5\times10^{-4}}$.`], r`$R_C/R_{Cu}\approx7{,}8$`, {
        takeaway: r`Coeficientes de sinais opostos se compensam.`,
      }),
      exm(r`Modelo de Drude: por que a resistividade dos metais cresce com a temperatura?`, r`Colisões com a rede.`, [r`Mais vibração da rede, mais colisões, menor tempo entre elas: $\rho=\frac{m}{ne^2\tau}$ cresce.`], r`Mais colisões com a rede vibrando (menor $\tau$)`, {
        takeaway: r`Metal: $\tau$ cai com $T$, $\rho$ sobe.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3PotenciaFem: Lesson = {
  slug: "potencia-e-forca-eletromotriz",
  title: "Potência e Força Eletromotriz",
  summary: "Potência elétrica, efeito Joule, fem e resistência interna, leis de Kirchhoff e circuito RC.",
  goals: [
    "Calcular potência dissipada e fornecida",
    "Modelar fontes reais com resistência interna",
    "Aplicar as leis de Kirchhoff",
    "Resolver carga e descarga de capacitores",
  ],
  sections: [
    {
      id: "potencia",
      title: "Potência e efeito Joule",
      blocks: [
        {
          type: "text",
          text: r`Quando uma carga $dq$ atravessa um componente sob tensão $V$, ela transfere energia elétrica igual a $V\,dq$. Dividindo pelo tempo $dt$, obtemos a **potência elétrica** $P = V\,i$: quanta energia por segundo é fornecida por uma fonte ou dissipada em calor num resistor (o chamado **efeito Joule**).`,
        },
        {
          type: "formula",
          title: "Potência elétrica e energia consumida",
          text: r`$$P = V\,i = R\,i^2 = \frac{V^2}{R}, \qquad E = P\,\Delta t$$
No SI, potência é medida em **watts** ($1\text{ W} = 1\text{ J/s}$). Na conta de luz, a energia $E$ é medida em quilowatt-hora ($1\text{ kWh} = 1000\text{ W} \cdot 3600\text{ s} = 3{,}6 \times 10^6\text{ J}$).`,
        },
        {
          type: "compare",
          title: "Mais resistência = mais potência ou menos? Escolha pela grandeza fixa!",
          left: {
            label: "Em série (mesma corrente i)",
            tone: "neutral",
            items: [
              r`Use $P = R\,i^2$ (como $i$ é igual para todos, $P \propto R$).`,
              r`O resistor **maior** dissipa **mais** potência e esquenta mais.`,
            ],
          },
          right: {
            label: "Em paralelo / na tomada (mesma tensão V)",
            tone: "good",
            items: [
              r`Use $P = \frac{V^2}{R}$ (como $V$ é fixo, $P \propto 1/R$).`,
              r`O resistor **menor** dissipa **mais** potência (é por isso que o chuveiro no modo "inverno" usa uma resistência menor!).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`$\text{kWh}$ mede **energia** (potência $\times$ tempo), não potência! E quando uma questão liga uma lâmpada nominal ($60\text{ W} / 120\text{ V}$) em outra tensão ou em série, lembre-se de que o que se conserva na lâmpada é a sua **resistência** $R = V_{\text{nom}}^2/P_{\text{nom}}$, não a potência de $60\text{ W}$.`,
        },
        {
          type: "checkpoint",
          question: r`Dois resistores, $R_1 = 10\ \Omega$ e $R_2 = 20\ \Omega$, são ligados **em paralelo** a uma bateria de $12\text{ V}$. Qual deles dissipa mais potência?`,
          options: [
            {
              label: r`$R_1$ ($10\ \Omega$), pois ambos estão sob $12\text{ V}$ e $P = V^2/R$`,
              correct: true,
              feedback: r`Exato! Em paralelo, os dois têm $V = 12\text{ V}$, logo $P_1 = 12^2/10 = 14{,}4\text{ W}$ e $P_2 = 12^2/20 = 7{,}2\text{ W}$. O menor resistor deixa passar o dobro de corrente e dissipa o dobro de calor.`,
            },
            {
              label: r`$R_2$ ($20\ \Omega$), pois $P = R\,i^2$`,
              feedback: r`Cuidado! $P = R\,i^2$ só mostra proporcionalidade direta com $R$ quando a **corrente $i$** é a mesma (série). Em paralelo, a corrente é diferente nos dois ramos.`,
            },
            {
              label: r`Os dois dissipam a mesma potência`,
              feedback: r`Como estão sob a mesma tensão $V = 12\text{ V}$ e têm resistências diferentes, a corrente e a potência são diferentes.`,
            },
          ],
        },
      ],
    },
    {
      id: "fem",
      title: "Fem e resistência interna",
      blocks: [
        {
          type: "text",
          text: r`Uma pilha ou bateria ideal entregaria sempre a mesma tensão nos terminais, qualquer que fosse a corrente puxada. Na vida real, as reações químicas dentro da bateria geram uma **força eletromotriz (fem)** $\varepsilon$, mas o próprio interior da bateria oferece uma **resistência interna** $r$. Quando passa corrente $i$, parte da tensão fica gasta lá dentro ($r\,i$), reduzindo a tensão disponível nos terminais.`,
        },
        {
          type: "formula",
          title: "Equação da fonte real",
          text: r`$$V = \varepsilon - r\,i, \qquad i = \frac{\varepsilon}{R + r}$$
- **Circuito aberto ($i = 0$):** $V = \varepsilon$ (um voltímetro ideal ligado à pilha desconectada mede a fem).
- **Curto-circuito ($R = 0$):** $i_{\text{máx}} = \varepsilon / r$.
- **Máxima transferência de potência:** a potência $P = R i^2$ entregue à carga externa $R$ é máxima quando $R = r$ (rendimento de $50\%$, pois metade da energia aquece a própria bateria).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Fonte real alimentando um resistor",
          open: true,
          statement: r`Uma bateria de fem $\varepsilon = 12\text{ V}$ e resistência interna $r = 0{,}5\ \Omega$ alimenta um resistor de carga $R = 5{,}5\ \Omega$. Calcule a corrente do circuito, a tensão medida nos terminais da bateria e a potência útil entregue ao resistor.`,
          understand: r`A resistência total do laço é a soma da carga externa com a resistência interna ($R + r$). Depois de achar a corrente, calculamos a queda interna $r\,i$ para saber quanto sobra nos terminais.`,
          steps: [
            r`**Calcule a corrente total:** $$i = \frac{\varepsilon}{R + r} = \frac{12}{5{,}5 + 0{,}5} = \frac{12}{6} = 2\text{ A}.$$`,
            r`**Calcule a tensão nos terminais da bateria:** $$V = \varepsilon - r\,i = 12 - 0{,}5 \cdot 2 = 12 - 1 = 11\text{ V}.$$ (Confira pela carga: $V = R\,i = 5{,}5 \cdot 2 = 11\text{ V}$!)`,
            r`**Calcule a potência entregue à carga:** $$P = V\,i = 11 \cdot 2 = 22\text{ W}.$$ (A bateria gera $\varepsilon\,i = 24\text{ W}$ no total e desperdiça $r\,i^2 = 2\text{ W}$ internamente.)`,
          ],
          answer: r`$i = 2\text{ A}$, $V = 11\text{ V}$ e $P = 22\text{ W}$`,
        },
      ],
    },
    {
      id: "kirchhoff",
      title: "Leis de Kirchhoff",
      blocks: [
        {
          type: "text",
          text: r`Quando um circuito possui várias malhas e mais de uma bateria em ramos diferentes, muitas vezes não há resistores simplesmente em série ou em paralelo. Para resolver qualquer circuito linear, usamos as duas **Leis de Kirchhoff**.`,
        },
        {
          type: "formula",
          title: "Leis dos Nós e das Malhas",
          text: r`$$\text{Lei dos Nós: } \sum i_{\text{entra}} = \sum i_{\text{sai}} \qquad \text{Lei das Malhas: } \sum_{\text{malha}} \Delta V = 0$$
A primeira expressa a **conservação da carga** (não nasce nem some corrente num nó); a segunda expressa a **conservação da energia** (dar uma volta completa no circuito e voltar ao mesmo ponto dá variação líquida de potencial igual a zero).`,
        },
        {
          type: "recipe",
          title: "Roteiro infalível para aplicar Kirchhoff",
          steps: [
            r`**Chute os sentidos das correntes:** dê um nome ($i_1, i_2, i_3$) e desenhe uma seta para a corrente em cada ramo. Não se preocupe se errar o sentido!`,
            r`**Aplique a Lei dos Nós:** escreva as relações entre as correntes nos nós onde os ramos se encontram.`,
            r`**Percorra cada malha fechada somando $\Delta V$:**
- Atravessando um resistor **a favor** da seta da corrente: soma **$-R\,i$** (queda de potencial); **contra** a seta: **$+R\,i$**.
- Atravessando uma bateria do terminal **$-$ para o $+$**: soma **$+\varepsilon$**; do **$+$ para o $-$**: **$-\varepsilon$**.`,
            r`**Resolva o sistema:** se alguma corrente der **negativa**, o módulo está perfeito — só quer dizer que o sentido real dela é o oposto ao que você chutou.`,
          ],
        },
        {
          type: "intuition",
          title: "Atalho poderoso: método do potencial do nó",
          text: r`Se vários ramos conectam os mesmos dois nós $A$ e $B$, fixe $V_B = 0$ e chame de $V$ o potencial desconhecido do nó $A$. Cada ramo com bateria $\varepsilon_k$ (apontando para $A$) e resistência $R_k$ joga uma corrente $i_k = \frac{\varepsilon_k - V}{R_k}$ no nó $A$. Somando todas e igualando a zero, você resolve o circuito inteiro com **uma única equação de 1º grau** em $V$, sem sistema!`,
        },
        {
          type: "warning",
          text: r`Depois de escolher o sentido das setas das correntes no passo 1, **não troque os sentidos no meio da resolução**! Se o sinal de uma corrente sair negativo no final, apenas interprete que ela flui no sentido contrário.`,
        },
      ],
    },
    {
      id: "rc",
      title: "Circuito RC",
      blocks: [
        {
          type: "text",
          text: r`Quando ligamos um resistor $R$ e um capacitor $C$ em série com uma bateria $\varepsilon$, o capacitor não carrega instantaneamente: a corrente começa alta, vai carregando as placas e, conforme a tensão no capacitor cresce e se opõe à bateria, a corrente cai exponencialmente até parar.`,
        },
        {
          type: "formula",
          title: "Carga, descarga e constante de tempo τ",
          text: r`$$\text{Carga: } q(t) = C\varepsilon\left(1 - e^{-t/\tau}\right), \qquad \text{Descarga: } q(t) = Q_0\,e^{-t/\tau}, \qquad \tau = R\,C$$
A **constante de tempo** $\tau = RC$ tem unidade de segundos ($\Omega\cdot\text{F} = \text{s}$). Tanto na carga quanto na descarga, o módulo da corrente elétrica decai exponencialmente desde o início: $i(t) = \frac{\varepsilon}{R}e^{-t/\tau}$ (na carga) ou $i(t) = \frac{V_0}{R}e^{-t/\tau}$ (na descarga).`,
        },
        {
          type: "compare",
          title: "Comportamento do capacitor nos extremos do tempo",
          left: {
            label: "Logo ao fechar a chave (t = 0, descarregado)",
            tone: "good",
            items: [
              r`Como $q = 0$, a tensão no capacitor é $V_C = 0$.`,
              r`Ele age como um **fio ideal (curto-circuito)**!`,
              r`A corrente inicial é máxima: $i(0) = \varepsilon/R$.`,
            ],
          },
          right: {
            label: "Muito tempo depois (t → ∞, após ~5τ)",
            tone: "neutral",
            items: [
              r`A carga chega praticamente a $100\%$ de $C\varepsilon$ (em $t = 1\tau$, chega a $63{,}2\%$).`,
              r`Como $V_C = \varepsilon$, o capacitor bloqueia a passagem e age como **circuito aberto** (fio cortado).`,
              r`A corrente no ramo do capacitor cai a **zero**.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Analisando um circuito RC no instante t = τ",
          open: true,
          statement: r`Um resistor $R = 2\text{ k}\Omega$ e um capacitor descarregado $C = 50\,\mu\text{F}$ são ligados em série a uma bateria de $\varepsilon = 10\text{ V}$. Calcule a constante de tempo $\tau$, a corrente inicial $i(0)$ e a carga no capacitor após um tempo $t = \tau$.`,
          understand: r`Primeiro convertemos $\text{k}\Omega$ e $\mu\text{F}$ para o SI para achar $\tau = RC$. Depois aplicamos a equação de carga com $t/\tau = 1$.`,
          steps: [
            r`**Calcule a constante de tempo $\tau$:** com $R = 2 \times 10^3\ \Omega$ e $C = 50 \times 10^{-6}\text{ F}$: $$\tau = R\,C = (2 \times 10^3)(50 \times 10^{-6}) = 100 \times 10^{-3} = 0{,}1\text{ s}.$$`,
            r`**Corrente inicial ($t = 0$):** no instante inicial o capacitor age como um fio, logo: $$i(0) = \frac{\varepsilon}{R} = \frac{10}{2 \times 10^3} = 5 \times 10^{-3}\text{ A} = 5\text{ mA}.$$`,
            r`**Carga máxima e carga em $t = \tau$:** a carga final será $Q_{\text{máx}} = C\varepsilon = 50\,\mu\text{F} \cdot 10\text{ V} = 500\,\mu\text{C}$. Como $e^{-1} \approx 0{,}368$: $$q(\tau) = 500\,\mu\text{C}\,(1 - e^{-1}) \approx 500 \cdot (1 - 0{,}368) = 500 \cdot 0{,}632 = 316\,\mu\text{C}.$$`,
          ],
          answer: r`$\tau = 0{,}1\text{ s}$, $i(0) = 5\text{ mA}$ e $q(\tau) \approx 316\,\mu\text{C}$`,
        },
        {
          type: "checkpoint",
          question: r`Em um circuito RC em série com uma bateria de $12\text{ V}$ e um resistor de $4\ \Omega$, o capacitor está inicialmente **descarregado**. Qual é a corrente que passa pelo resistor imediatamente após fechar a chave ($t = 0^+$)?`,
          options: [
            {
              label: r`$0\text{ A}$, pois o capacitor tem placas isoladas entre si`,
              feedback: r`Isso vale só depois de muito tempo ($t \to \infty$), quando o capacitor está cheio! Em $t = 0$, com $V_C = 0$, as cargas correm livremente para carregar as placas.`,
            },
            {
              label: r`$3\text{ A}$, pois em $t = 0$ o capacitor descarregado age como um fio em curto`,
              correct: true,
              feedback: r`Perfeito! Com $q(0) = 0$, a tensão no capacitor é $0\text{ V}$, então toda a tensão da bateria ($12\text{ V}$) fica sobre o resistor de $4\ \Omega$: $i(0) = 12/4 = 3\text{ A}$.`,
            },
            {
              label: r`Depende do valor da capacitância $C$`,
              feedback: r`A capacitância $C$ determina **quanto tempo** ($\tau = RC$) leva para carregar, mas em $t = 0$ a corrente inicial depende apenas de $\varepsilon$ e $R$ ($i_0 = \varepsilon/R$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Lâmpada de $60$ W em $120$ V. Corrente?`, r`$P/V$.`, [r`$P=Vi\Rightarrow i=\frac{60}{120}$.`, r`$0{,}5$.`], r`$0{,}5$ A`, {
        takeaway: r`$i=P/V$.`,
      }),
      exm(r`Resistência dessa lâmpada.`, r`$V^2/P$.`, [r`$P=\frac{V^2}{R}\Rightarrow R=\frac{V^2}{P}$.`, r`$\frac{14\,400}{60}$.`], r`$240$ Ω`, {
        takeaway: r`Dados nominais ($P$ e $V$) dão $R=V^2/P$.`,
      }),
      exm(r`Chuveiro de $5500$ W por $15$ min. Energia em kWh?`, r`$Pt$.`, [r`$5500$ W $=5{,}5$ kW; $15$ min $=0{,}25$ h.`, r`$5{,}5\cdot0{,}25$.`], r`$1{,}375$ kWh`, {
        takeaway: r`kWh: potência em kW vezes tempo em **horas**.`,
      }),
      exm(r`Pilha de $1{,}5$ V com $r=0{,}5$ Ω em curto. Corrente?`, r`$\varepsilon/r$.`, [r`Curto: $R=0$, só sobra a resistência interna.`, r`$i=\frac{1{,}5}{0{,}5}=3$.`], r`$3$ A`, {
        takeaway: r`Corrente de curto $=\varepsilon/r$.`,
      }),
      exm(r`Constante de tempo de $10$ kΩ e $100\,\mu$F.`, r`$RC$.`, [r`$\tau=10^4\cdot10^{-4}$.`, r`$1$.`], r`$1$ s`, {
        takeaway: r`kΩ × $\mu$F = ms; aqui $10\cdot100=1000$ ms.`,
      }),
    ],
    [
      exm(r`Duas lâmpadas de $60$ W/$120$ V em série em $120$ V. Potência de cada?`, r`Corrente cai à metade.`, [r`Cada lâmpada tem $240$ Ω; em série, $480$ Ω: a corrente cai à metade.`, r`$P=Ri^2$ com $i/2$: $\frac14$.`], r`$15$ W cada`, {
        pitfalls: [r`Dizer $30$ W cada (metade): a potência vai com o **quadrado** da corrente.`],
        takeaway: r`A resistência é o que não muda; recalcule a corrente.`,
      }),
      exm(r`Fonte de $9$ V entrega $1$ A e a tensão nos terminais é $8{,}5$ V. Resistência interna?`, r`$\varepsilon-V=ri$.`, [r`A queda dentro da fonte é $9-8{,}5=0{,}5$ V com $1$ A.`, r`$r=0{,}5$.`], r`$0{,}5$ Ω`, {
        takeaway: r`A tensão "perdida" ($\varepsilon-V$) fica na resistência interna.`,
      }),
      exm(r`Capacitor carregando: fração da carga final após $2\tau$.`, r`$1-e^{-2}$.`, [r`$\frac{q}{C\varepsilon}=1-e^{-t/\tau}$ com $t=2\tau$.`, r`$1-0{,}135$.`], r`$\approx86{,}5\%$`, {
        takeaway: r`$1\tau$: $63\%$; $2\tau$: $86\%$; $5\tau$: $\approx99\%$.`,
      }),
      exm(r`Tempo para um capacitor descarregar até metade da carga.`, r`$e^{-t/\tau}=\frac12$.`, [r`Tirando o logaritmo: $\frac{t}{\tau}=\ln2$.`, r`$t=\tau\ln2$.`], r`$\approx0{,}69\tau$`, {
        takeaway: r`Meia-vida de um RC: $\tau\ln2$.`,
      }),
      exm(r`Malha com $12$ V, $6$ V (opostas) e $3$ Ω. Corrente?`, r`Some as fem com sinal.`, [r`Baterias opostas: a de $12$ V vence, a fem líquida é $12-6=6$ V.`, r`$\frac{12-6}{3}$.`], r`$2$ A`, {
        takeaway: r`Fem em oposição se subtraem.`,
      }),
    ],
    [
      exm(r`Duas baterias ($10$ V com $1$ Ω e $6$ V com $1$ Ω) em paralelo alimentando $4$ Ω. Corrente no resistor?`, r`Nó de cima com potencial $V$: $\frac{10-V}1+\frac{6-V}1=\frac V4$.`, [r`Corrente que chega ao nó pelas baterias = corrente que desce pelo resistor.`, r`$16=2{,}25V$: $V=7{,}11$.`, r`$i=\frac{V}{4}$.`], r`$\approx1{,}78$ A`, {
        understand: r`A bateria de $6$ V tem fem menor que $V$: ela está sendo **carregada** (corrente negativa no ramo dela).`,
        takeaway: r`Ramos em paralelo: use o potencial do nó.`,
      }),
      exm(r`Potência máxima que uma bateria de $12$ V e $0{,}2$ Ω entrega a uma carga.`, r`$R=r$: $\frac{\varepsilon^2}{4r}$.`, [r`Com $R=r$: $i=\frac{\varepsilon}{2r}$ e $P=ri^2=\frac{\varepsilon^2}{4r}$.`, r`$\frac{144}{0{,}8}$.`], r`$180$ W`, {
        takeaway: r`$P_{\max}=\varepsilon^2/4r$.`,
      }),
      exm(r`Energia dissipada no resistor enquanto um capacitor $C$ carrega até $\varepsilon$.`, r`Bateria fornece $Q\varepsilon=C\varepsilon^2$.`, [r`A bateria empurra toda a carga $Q=C\varepsilon$ pela fem $\varepsilon$: fornece $C\varepsilon^2$.`, r`Capacitor guarda $\frac12C\varepsilon^2$.`, r`O resto vira calor no resistor.`], r`$\frac12C\varepsilon^2$ (metade, qualquer que seja $R$)`, {
        takeaway: r`Carregar um capacitor por resistor desperdiça sempre metade.`,
      }),
      exm(r`Corrente de carga de um RC com $\varepsilon=10$ V, $R=1$ kΩ, $C=1\,\mu$F, em $t=1$ ms.`, r`$i=\frac{\varepsilon}{R}e^{-t/RC}$.`, [r`$\tau=RC=1$ ms, então $t=\tau$. Corrente inicial: $\frac{10}{1000}=10$ mA.`, r`$10^{-2}e^{-1}$.`], r`$\approx3{,}7$ mA`, {
        takeaway: r`A corrente de carga **cai** com o tempo.`,
      }),
      exm(r`Fio de $1$ Ω leva $10$ A para uma casa. Se a mesma potência fosse levada com o dobro da tensão, a perda no fio...`, r`$i$ cai à metade; perda $Ri^2$.`, [r`Mesma potência $P=Vi$: dobrar $V$ divide $i$ por $2$.`, r`Perda $Ri^2$: $\frac14$.`], r`Cai para $1/4$ (por isso se transmite em alta tensão)`, {
        takeaway: r`Perda na linha $\propto i^2$: alta tensão, baixa corrente.`,
      }),
    ],
    [
      exm(r`Circuito: $\varepsilon_1=12$ V no ramo 1 com $2$ Ω, $\varepsilon_2=6$ V no ramo 2 com $2$ Ω, ramo central só com $4$ Ω, todos entre os mesmos nós. Corrente no ramo central?`, r`Potencial do nó: $\frac{12-V}{2}+\frac{6-V}{2}=\frac V4$.`, [r`Três ramos entre os mesmos dois nós: uma incógnita $V$.`, r`$18-2V=\frac V2$: $V=7{,}2$.`, r`$i=\frac{7{,}2}{4}$.`], r`$1{,}8$ A`, {
        takeaway: r`Potencial do nó resolve em uma equação o que Kirchhoff faria em três.`,
      }),
      exm(r`Mostre que a potência na carga é máxima para $R=r$.`, r`$P=\frac{\varepsilon^2R}{(R+r)^2}$.`, [r`$P=Ri^2$ com $i=\frac{\varepsilon}{R+r}$.`, r`$\frac{dP}{dR}=0$: $(R+r)-2R=0$.`], r`$R=r$, com rendimento de $50\%$`, {
        takeaway: r`Casamento de impedâncias: carga igual à resistência interna.`,
      }),
      exm(r`Galvanômetro de $50$ Ω e fundo de escala $1$ mA. Que resistor em paralelo o transforma em amperímetro de $1$ A?`, r`Shunt leva $0{,}999$ A.`, [r`Em paralelo, mesma tensão: $50\cdot10^{-3}=R_s\cdot0{,}999$.`, r`$R_s=\frac{50\cdot10^{-3}}{0{,}999}$.`], r`$\approx0{,}05$ Ω`, {
        takeaway: r`Amperímetro: shunt pequeno em paralelo (resistência total baixa).`,
      }),
      exm(r`Mesmo galvanômetro como voltímetro de $10$ V: resistor em série?`, r`$R_{total}=\frac{10}{10^{-3}}$.`, [r`Com $10$ V, a corrente tem que ser $1$ mA: $R_{total}=10\,000$ Ω.`, r`$10\,000-50$.`], r`$9950$ Ω`, {
        takeaway: r`Voltímetro: resistência grande em série (para não desviar corrente).`,
      }),
      exm(r`Capacitor de $C$ carregado a $V_0$ se descarrega em $R$. Energia total dissipada (integre $Ri^2$).`, r`$i=\frac{V_0}Re^{-t/RC}$.`, [r`$\int_0^\infty\frac{V_0^2}{R}e^{-2t/RC}dt=\frac{V_0^2}{R}\frac{RC}{2}$.`], r`$\frac12CV_0^2$, toda a energia inicial`, {
        takeaway: r`Conservação de energia: tudo que estava no capacitor vira calor.`,
      }),
    ],
  ],
  moreTopics: [],
};
