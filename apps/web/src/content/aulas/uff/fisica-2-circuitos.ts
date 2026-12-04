import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

/** Aulas de circuitos escritas para a Física 2 da UFF. */

export const uffCircuitos1: Lesson = {
  slug: "circuitos-1",
  title: "Circuitos I",
  summary: "Associação de resistores, divisores de tensão e de corrente e medidores.",
  goals: [
    "Achar a resistência equivalente de associações em série, paralelo e mistas",
    "Usar divisores de tensão e de corrente",
    "Entender como ligar amperímetros e voltímetros",
  ],
  sections: [
    {
      id: "associacoes",
      title: "Associação de resistores",
      blocks: [
        {
          type: "formula",
          title: "Série e paralelo",
          text: r`**Série** (mesma corrente): $$R_{eq}=R_1+R_2+\dots$$ **Paralelo** (mesma tensão): $$\frac1{R_{eq}}=\frac1{R_1}+\frac1{R_2}+\dots,\qquad\text{dois: }R_{eq}=\frac{R_1R_2}{R_1+R_2}$$`,
        },
        {
          type: "text",
          text: r`Em série, a $R_{eq}$ é **maior** que a maior das resistências; em paralelo, é **menor** que a menor. Em associações mistas, resolva de dentro para fora: junte os grupos mais simples primeiro e vá redesenhando.`,
        },
        {
          type: "example",
          statement: r`Um resistor de $4$ Ω está em série com o paralelo de $6$ Ω e $3$ Ω, tudo ligado a $12$ V. Ache a corrente em cada resistor.`,
          steps: [
            r`$6\parallel3=\frac{18}{9}=2$ Ω; $R_{eq}=4+2=6$ Ω; $I=\frac{12}6=2$ A.`,
            r`Tensão no paralelo: $2\cdot2=4$ V.`,
            r`$I_6=\frac46$ A e $I_3=\frac43$ A (somam $2$ A).`,
          ],
          answer: r`$2$ A no de $4$ Ω; $\frac23$ A no de $6$ Ω; $\frac43$ A no de $3$ Ω`,
        },
      ],
    },
    {
      id: "divisores",
      title: "Divisores e medidores",
      blocks: [
        {
          type: "formula",
          title: "Divisores",
          text: r`**Tensão** (série): $$V_1=V\frac{R_1}{R_1+R_2}$$ **Corrente** (paralelo): $$I_1=I\frac{R_2}{R_1+R_2}$$ No divisor de corrente, o resistor **menor** leva a corrente **maior**.`,
        },
        {
          type: "text",
          text: r`O **amperímetro** entra em **série** com o trecho medido e deve ter resistência quase zero. O **voltímetro** entra em **paralelo** e deve ter resistência enorme. Um voltímetro de resistência finita "rouba" corrente e mede menos do que a tensão real.`,
        },
        {
          type: "warning",
          text: r`Uma fonte real tem resistência interna $r$: a tensão nos terminais é $V=\varepsilon-Ir$, menor que a fem quando há corrente.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resistores de $2$, $3$ e $5$ Ω em série. $R_{eq}$?`, r`Some.`, [r`$2+3+5$.`], r`$10$ Ω`),
      ex(r`$6$ Ω em paralelo com $3$ Ω. $R_{eq}$?`, r`Produto sobre soma.`, [r`$\frac{18}{9}$.`], r`$2$ Ω`),
      ex(r`Três resistores de $6$ Ω em paralelo. $R_{eq}$?`, r`$n$ iguais em paralelo: $\frac Rn$.`, [r`$\frac63$.`], r`$2$ Ω`),
      ex(r`Como se liga um amperímetro, e qual deve ser a resistência dele?`, r`Ele precisa ser atravessado pela corrente.`, [r`Em série; resistência quase zero para não mudar a corrente.`], r`Em série, com resistência quase nula`),
      ex(r`Numa associação em série, que grandeza é igual em todos os resistores?`, r`Só há um caminho.`, [r`A mesma carga passa por todos.`], r`A corrente`),
    ],
    [
      ex(r`$12$ V em série com $2$ Ω e $4$ Ω. Corrente e tensão no de $4$ Ω?`, r`$I=\frac{V}{R_{eq}}$.`, [r`$I=\frac{12}6=2$ A.`, r`$V_4=2\cdot4$.`], r`$2$ A e $8$ V`),
      ex(r`$6$ A se dividem entre $3$ Ω e $6$ Ω em paralelo. Corrente em cada?`, r`Divisor de corrente.`, [r`$I_3=6\cdot\frac{6}{9}=4$ A.`, r`$I_6=6-4$.`], r`$4$ A no de $3$ Ω e $2$ A no de $6$ Ω`),
      ex(r`$4$ Ω em série com ($6$ Ω $\parallel$ $3$ Ω). $R_{eq}$?`, r`Resolva o paralelo primeiro.`, [r`$4+2$.`], r`$6$ Ω`),
      ex(r`Duas lâmpadas iguais em paralelo numa fonte ideal. Se uma queima, o brilho da outra muda?`, r`O que fica igual num paralelo?`, [r`A tensão na lâmpada que sobra continua igual à da fonte; a corrente e a potência dela não mudam.`], r`Não muda`),
      ex(r`$10$ Ω e $40$ Ω em paralelo ligados a $20$ V. Correntes e $R_{eq}$?`, r`Mesma tensão nos dois.`, [r`$I_{10}=2$ A, $I_{40}=0{,}5$ A, total $2{,}5$ A.`, r`$R_{eq}=\frac{20}{2{,}5}$.`], r`$2$ A, $0{,}5$ A e $R_{eq}=8$ Ω`),
    ],
    [
      ex(r`Entre $A$ e $B$ há dois ramos em paralelo: um com $2$ Ω e $4$ Ω em série e outro com $3$ Ω e $3$ Ω em série. Ache $R_{AB}$ e a corrente total com $9$ V.`, r`Cada ramo vale $6$ Ω.`, [r`$6\parallel6=3$ Ω.`, r`$I=\frac93$.`], r`$R_{AB}=3$ Ω e $I=3$ A`),
      ex(r`Duas lâmpadas de $60$ W/$120$ V são ligadas em série a $120$ V. Potência de cada?`, r`Ache a resistência de cada uma.`, [r`$R=\frac{120^2}{60}=240$ Ω; $I=\frac{120}{480}=0{,}25$ A.`, r`$P=I^2R=0{,}0625\cdot240$.`], r`$15$ W cada (um quarto)`),
      ex(r`Um divisor tem $10$ kΩ e $10$ kΩ em série com $20$ V. Um voltímetro de $10$ kΩ mede a tensão em um deles. Quanto ele marca?`, r`O voltímetro fica em paralelo com o resistor.`, [r`$10\parallel10=5$ kΩ.`, r`$V=20\cdot\frac{5}{15}$.`], r`$\approx6{,}7$ V, em vez de $10$ V`),
      ex(r`Uma fonte de $12$ V com resistência interna de $1$ Ω alimenta $5$ Ω. Corrente e tensão nos terminais?`, r`$I=\frac{\varepsilon}{R+r}$.`, [r`$I=\frac{12}6=2$ A.`, r`$V=12-2\cdot1$.`], r`$2$ A e $10$ V`),
      ex(r`Lâmpadas iguais: $A$ em série com o paralelo de $B$ e $C$. Qual brilha mais, e quantas vezes mais?`, r`Por $A$ passa a corrente total.`, [r`$B$ e $C$ levam $\frac I2$ cada.`, r`$P=I^2R$: $P_A=4P_B$.`], r`$A$, com $4$ vezes a potência de $B$ (ou de $C$)`),
    ],
    [
      ex(r`Doze resistores $R$ formam as arestas de um cubo. Ache a resistência entre vértices opostos.`, r`Use a simetria: os três vizinhos de cada ponta estão no mesmo potencial.`, [r`A corrente $I$ se divide em $3$, depois em $6$, depois se junta em $3$.`, r`$V=\frac I3R+\frac I6R+\frac I3R=\frac56IR$.`], r`$R_{eq}=\dfrac56R$`),
      ex(r`Uma escada infinita tem, em cada degrau, um $R$ em série e um $R$ em paralelo. Ache a resistência de entrada.`, r`Adicionar um degrau não muda $R_{eq}$.`, [r`$x=R+\frac{Rx}{R+x}\Rightarrow x^2-Rx-R^2=0$.`], r`$R_{eq}=\dfrac{1+\sqrt5}{2}R\approx1{,}62R$`),
      ex(r`Numa ponte de Wheatstone equilibrada, $R_1=10$, $R_2=20$ e $R_3=30$ Ω. Quanto vale $R_4$, com $R_1R_4=R_2R_3$?`, r`Equilíbrio: o galvanômetro não acusa corrente.`, [r`$R_4=\frac{20\cdot30}{10}$.`], r`$60$ Ω`),
      ex(r`$N$ resistores iguais $R$. Qual é a razão entre a $R_{eq}$ em série e em paralelo?`, r`Série: $NR$; paralelo: $\frac RN$.`, [r`$\frac{NR}{R/N}$.`], r`$N^2$`),
      ex(r`Com três resistores de $6$ Ω, quais resistências equivalentes dá para montar usando os três?`, r`Teste série, paralelo e as mistas.`, [r`Série: $18$. Paralelo: $2$.`, r`$6+(6\parallel6)=9$. $(6+6)\parallel6=4$.`], r`$18$, $9$, $4$ e $2$ Ω`),
    ],
  ],
  moreTopics: [],
};

export const uffCircuitos2: Lesson = {
  slug: "circuitos-2",
  title: "Circuitos II",
  summary: "Leis de Kirchhoff em circuitos com várias malhas e o circuito RC.",
  goals: [
    "Resolver circuitos com várias malhas pelas leis de Kirchhoff",
    "Descrever a carga e a descarga de um capacitor",
    "Usar a constante de tempo RC",
  ],
  sections: [
    {
      id: "kirchhoff",
      title: "Leis de Kirchhoff",
      blocks: [
        {
          type: "list",
          items: [
            r`**Lei dos nós:** a soma das correntes que entram num nó é igual à soma das que saem (conservação da carga).`,
            r`**Lei das malhas:** a soma das variações de potencial numa volta fechada é zero (conservação da energia).`,
            r`**Sinais:** atravessando um resistor **no sentido** da corrente, o potencial **cai** $iR$. Atravessando uma fonte do $-$ para o $+$, o potencial **sobe** $\varepsilon$.`,
          ],
        },
        {
          type: "text",
          text: r`Escolha um sentido para cada corrente (no chute). Se alguma der negativa, ela corre no sentido contrário; as contas continuam valendo. Com dois nós, costuma ser mais rápido chamar de $V$ o potencial do nó de cima e escrever uma equação só.`,
        },
        {
          type: "example",
          statement: r`Entre dois nós há três ramos: $12$ V com $2$ Ω, $4$ V com $2$ Ω (as duas fontes com o $+$ para cima) e um resistor de $4$ Ω. Ache as correntes.`,
          steps: [
            r`Com o nó de baixo em $0$ e o de cima em $V$: $\frac{12-V}{2}+\frac{4-V}{2}=\frac V4$.`,
            r`$8-V=\frac V4\Rightarrow V=6{,}4$ V.`,
            r`$I_1=\frac{12-6{,}4}2=2{,}8$ A; $I_2=\frac{4-6{,}4}2=-1{,}2$ A; $I_3=\frac{6{,}4}4=1{,}6$ A.`,
          ],
          answer: r`$2{,}8$ A saindo da fonte de $12$ V; $1{,}2$ A **entrando** na de $4$ V (ela está sendo carregada); $1{,}6$ A no resistor de $4$ Ω`,
        },
      ],
    },
    {
      id: "rc",
      title: "Circuito RC",
      blocks: [
        {
          type: "formula",
          title: "Carga e descarga",
          text: r`$$\tau=RC$$ **Carga** (fonte $\varepsilon$, capacitor vazio): $$q=C\varepsilon\left(1-e^{-t/\tau}\right),\qquad i=\frac\varepsilon Re^{-t/\tau}$$ **Descarga** (a partir de $q_0$): $$q=q_0e^{-t/\tau},\qquad |i|=\frac{q_0}{RC}e^{-t/\tau}$$`,
        },
        {
          type: "text",
          text: r`Logo depois de ligar, o capacitor vazio se comporta como um **fio**; depois de muito tempo, como um **circuito aberto** (não passa corrente). Em $t=\tau$, a carga chega a $63\%$ do final; depois de uns $5\tau$, o transitório acabou.`,
        },
        {
          type: "warning",
          text: r`Ao carregar um capacitor por um resistor, a fonte fornece $C\varepsilon^2$: metade fica no capacitor e **metade vira calor** no resistor, qualquer que seja $R$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Enuncie a lei dos nós. Que conservação ela expressa?`, r`Carga não se acumula num nó.`, [r`Soma das correntes que entram = soma das que saem.`], r`Conservação da carga`),
      ex(r`Enuncie a lei das malhas. Que conservação ela expressa?`, r`Volta fechada.`, [r`A soma das variações de potencial numa malha é zero.`], r`Conservação da energia`),
      ex(r`Atravessando um resistor no sentido da corrente, o potencial sobe ou cai? Quanto?`, r`A corrente vai do potencial maior para o menor.`, [r`Cai $iR$.`], r`Cai $iR$`),
      ex(r`Constante de tempo de um RC com $R=10$ kΩ e $C=100\,\mu$F.`, r`$\tau=RC$.`, [r`$10^4\cdot10^{-4}$.`], r`$1$ s`),
      ex(r`Num nó entram $3$ A e $2$ A. Por um fio saem $1$ A. Quanto sai pelo outro fio?`, r`Lei dos nós.`, [r`$3+2=1+x$.`], r`$4$ A`),
    ],
    [
      ex(r`Uma malha tem uma bateria de $9$ V e outra de $3$ V em oposição, além de $2$ Ω e $4$ Ω. Corrente?`, r`As fem opostas se subtraem.`, [r`$I=\frac{9-3}{2+4}$.`], r`$1$ A, no sentido imposto pela de $9$ V`),
      ex(r`Uma malha tem baterias de $6$ V e $3$ V no mesmo sentido e $3$ Ω. Corrente?`, r`As fem se somam.`, [r`$\frac{9}{3}$.`], r`$3$ A`),
      ex(r`Um capacitor de $100\,\mu$F carrega por $10$ kΩ ligado a $10$ V. Carga final e carga em $t=\tau$?`, r`$Q=C\varepsilon$; em $\tau$, $63\%$.`, [r`$Q=10^{-4}\cdot10=1$ mC.`, r`$0{,}632\cdot1$ mC.`], r`$1$ mC e $\approx0{,}63$ mC`),
      ex(r`No mesmo circuito, qual é a corrente logo após ligar e muito tempo depois?`, r`Capacitor vazio é fio; cheio é aberto.`, [r`$i_0=\frac{10}{10^4}$.`], r`$1$ mA no início e zero no fim`),
      ex(r`Um capacitor descarrega com $\tau=1$ s. Em quanto tempo a tensão cai à metade?`, r`$e^{-t/\tau}=\frac12$.`, [r`$t=\tau\ln2$.`], r`$\approx0{,}69$ s`),
    ],
    [
      ex(r`Três ramos entre dois nós: $10$ V com $1$ Ω, $5$ V com $1$ Ω (fontes com o $+$ para cima) e $2$ Ω. Ache as correntes.`, r`Chame de $V$ o nó de cima.`, [r`$(10-V)+(5-V)=\frac V2\Rightarrow V=6$ V.`, r`$I_1=4$ A; $I_2=-1$ A; $I_3=3$ A.`], r`$4$ A da fonte de $10$ V, $1$ A entrando na de $5$ V e $3$ A no de $2$ Ω`),
      ex(r`Uma bateria de $12$ V ($r=0{,}5$ Ω) carrega uma de $9$ V ($r=0{,}5$ Ω) por um fio de $2$ Ω (+ com +). Corrente e potência que vira energia química na de $9$ V?`, r`As fem se opõem na malha.`, [r`$I=\frac{12-9}{0{,}5+0{,}5+2}=1$ A.`, r`$P=\varepsilon I=9\cdot1$.`], r`$1$ A e $9$ W`),
      ex(r`Fonte de $12$ V, $R_1=2$ Ω em série e, depois, $R_2=4$ Ω em paralelo com $C=10\,\mu$F. Muito tempo depois, quanto vale a carga do capacitor?`, r`No regime, não passa corrente pelo capacitor.`, [r`$I=\frac{12}{6}=2$ A; $V_C=V_{R_2}=8$ V.`, r`$q=CV$.`], r`$80\,\mu$C`),
      ex(r`Num RC carregando, com $\tau=2$ s, quanto tempo leva para a corrente cair a $10\%$ do valor inicial?`, r`$e^{-t/\tau}=0{,}1$.`, [r`$t=\tau\ln10=2\cdot2{,}30$.`], r`$\approx4{,}6$ s`),
      ex(r`Um capacitor de $100\,\mu$F é carregado até $10$ V por um resistor. Quanta energia fica nele e quanta vira calor?`, r`A fonte entrega $C\varepsilon^2$.`, [r`$U_C=\frac12C\varepsilon^2=\frac12\cdot10^{-4}\cdot100$.`], r`$5$ mJ no capacitor e $5$ mJ no resistor`),
    ],
    [
      ex(r`Escreva a lei das malhas para um RC carregando e resolva a equação para $q(t)$.`, r`$\varepsilon-iR-\frac qC=0$ com $i=\frac{dq}{dt}$.`, [r`$\frac{dq}{dt}=\frac{C\varepsilon-q}{RC}$: separe e integre de $0$ a $q$.`, r`$-\ln\frac{C\varepsilon-q}{C\varepsilon}=\frac t{RC}$.`], r`$q=C\varepsilon\left(1-e^{-t/RC}\right)$`),
      ex(r`Mostre que, na descarga de $C$ a partir de $V_0$ por $R$, a energia dissipada é $\frac12CV_0^2$.`, r`Integre $Ri^2$ de $0$ a $\infty$.`, [r`$i=\frac{V_0}Re^{-t/RC}$.`, r`$\int_0^\infty\frac{V_0^2}{R}e^{-2t/RC}dt=\frac{V_0^2}{R}\cdot\frac{RC}2$.`], r`$\dfrac12CV_0^2$: toda a energia guardada`),
      ex(r`Um capacitor de $2\,\mu$F a $100$ V é ligado, por um resistor, a outro de $2\,\mu$F vazio. Tensão final e energia perdida?`, r`A carga se conserva e se divide.`, [r`$Q=200\,\mu$C; no fim, $V=\frac{200}{4}=50$ V.`, r`Antes: $\frac12\cdot2\times10^{-6}\cdot10^4=10$ mJ. Depois: $2\cdot\frac12\cdot2\times10^{-6}\cdot2500=5$ mJ.`], r`$50$ V em cada; $5$ mJ viram calor, qualquer que seja o resistor`),
      ex(r`Fonte de $12$ V com $R_1=4$ Ω e $R_2=4$ Ω em série, e $C=2\,\mu$F em paralelo com $R_2$, ligada há muito tempo. Tira-se a fonte (o ramo de $R_1$ fica aberto). Tensão inicial do capacitor e $\tau$ da descarga?`, r`Ele descarrega só por $R_2$.`, [r`$V_C=6$ V (metade dos $12$).`, r`$\tau=R_2C=4\cdot2\times10^{-6}$.`], r`$6$ V e $\tau=8\,\mu$s`),
      ex(r`Quanto tempo, em constantes de tempo, um capacitor leva para chegar a $99\%$ da carga final?`, r`$1-e^{-t/\tau}=0{,}99$.`, [r`$t=\tau\ln100$.`], r`$\approx4{,}6\,\tau$`),
    ],
  ],
  moreTopics: [],
};

export const uffCircuitosIndutores: Lesson = {
  slug: "circuitos-com-indutores",
  title: "Circuitos com Indutores",
  summary: "Circuitos RL, energia no indutor, oscilações LC e o RLC amortecido.",
  goals: [
    "Descrever o crescimento e o decaimento da corrente num RL",
    "Calcular a energia no indutor",
    "Analisar as oscilações LC e o amortecimento no RLC",
  ],
  sections: [
    {
      id: "rl",
      title: "Circuito RL",
      blocks: [
        {
          type: "formula",
          title: "Crescimento e decaimento",
          text: r`$$\tau=\frac LR$$ **Ligando** uma fonte $\varepsilon$: $$i=\frac\varepsilon R\left(1-e^{-t/\tau}\right)$$ **Desligando** (a partir de $I_0$): $$i=I_0e^{-t/\tau}$$ Energia no indutor: $U=\frac12Li^2$.`,
        },
        {
          type: "text",
          text: r`O indutor se opõe a **mudanças** de corrente ($\varepsilon_L=-L\frac{di}{dt}$). Logo depois de ligar, ele se comporta como um **circuito aberto** (a corrente começa em zero); depois de muito tempo, como um **fio**. É o contrário do capacitor.`,
        },
        {
          type: "example",
          statement: r`Um indutor de $0{,}2$ H e um resistor de $4$ Ω são ligados a $12$ V. Ache $\tau$, a corrente final, a corrente em $t=\tau$ e a energia final no indutor.`,
          steps: [
            r`$\tau=\frac{0{,}2}4=0{,}05$ s; $I_f=\frac{12}4=3$ A.`,
            r`$i(\tau)=3(1-e^{-1})=3\cdot0{,}632$.`,
            r`$U=\frac12\cdot0{,}2\cdot3^2$.`,
          ],
          answer: r`$\tau=50$ ms, $I_f=3$ A, $i(\tau)\approx1{,}9$ A e $U=0{,}9$ J`,
        },
      ],
    },
    {
      id: "lc",
      title: "Circuitos LC e RLC",
      blocks: [
        {
          type: "formula",
          title: "Oscilações LC",
          text: r`$$\omega=\frac1{\sqrt{LC}},\qquad q=q_0\cos(\omega t),\qquad I_{\max}=\omega q_0$$ A energia passa do capacitor ($\frac{q^2}{2C}$) para o indutor ($\frac12Li^2$) e volta, como num massa-mola: $q\leftrightarrow x$, $L\leftrightarrow m$, $\frac1C\leftrightarrow k$.`,
        },
        {
          type: "text",
          text: r`Com um resistor (RLC série), a energia vai sendo dissipada. Se $R<2\sqrt{L/C}$, ainda há oscilação, com amplitude caindo como $e^{-Rt/2L}$ (subamortecido). Com $R=2\sqrt{L/C}$, o amortecimento é **crítico**; acima disso, a carga só decai, sem oscilar.`,
        },
        {
          type: "warning",
          text: r`Abrir de repente um circuito com indutor faz $\frac{di}{dt}$ enorme e gera uma tensão altíssima: é a faísca na chave. Por isso se põe um resistor ou um diodo em paralelo com bobinas.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Constante de tempo de um RL com $L=3$ H e $R=6$ Ω.`, r`$\tau=\frac LR$.`, [r`$\frac36$.`], r`$0{,}5$ s`),
      ex(r`Logo depois de fechar a chave num RL, quanto vale a corrente?`, r`O indutor se opõe à mudança.`, [r`A corrente não pula: começa em zero.`], r`Zero`),
      ex(r`Muito tempo depois de ligado em CC, como o indutor se comporta?`, r`$\frac{di}{dt}=0$.`, [r`Sem variação de corrente, não há fem induzida.`], r`Como um fio (curto-circuito)`),
      ex(r`Energia num indutor de $0{,}5$ H com $2$ A.`, r`$U=\frac12Li^2$.`, [r`$\frac12\cdot0{,}5\cdot4$.`], r`$1$ J`),
      ex(r`Frequência angular de um LC com $L=4$ mH e $C=25\,\mu$F.`, r`$\omega=\frac1{\sqrt{LC}}$.`, [r`$LC=10^{-7}$; $\frac1{\sqrt{10^{-7}}}$.`], r`$\approx3{,}2\times10^3$ rad/s`),
    ],
    [
      ex(r`RL com $12$ V, $R=3$ Ω e $L=0{,}6$ H. Corrente final, $\tau$ e corrente em $t=0{,}2$ s?`, r`$t=0{,}2$ s é exatamente $\tau$.`, [r`$I_f=4$ A; $\tau=0{,}2$ s.`, r`$i=4(1-e^{-1})$.`], r`$4$ A, $0{,}2$ s e $\approx2{,}5$ A`),
      ex(r`No mesmo circuito, qual é a taxa de crescimento da corrente logo após ligar?`, r`Em $t=0$, $i=0$: toda a fem fica no indutor.`, [r`$\frac{di}{dt}=\frac\varepsilon L=\frac{12}{0{,}6}$.`], r`$20$ A/s`),
      ex(r`Uma corrente de $2$ A decai num RL com $L=2$ H e $R=4$ Ω. Em quanto tempo cai a $1$ A?`, r`$t=\tau\ln2$.`, [r`$\tau=0{,}5$ s; $0{,}5\cdot0{,}693$.`], r`$\approx0{,}35$ s`),
      ex(r`Um capacitor de $4\,\mu$F carregado a $50$ V é ligado a $L=1$ mH. Corrente máxima?`, r`Energia: $\frac12CV^2=\frac12LI^2$.`, [r`$I=V\sqrt{C/L}=50\sqrt{4\times10^{-3}}$.`], r`$\approx3{,}2$ A`),
      ex(r`Frequência (em Hz) desse circuito LC.`, r`$f=\frac{1}{2\pi\sqrt{LC}}$.`, [r`$\sqrt{LC}=\sqrt{4\times10^{-9}}=6{,}3\times10^{-5}$ s.`], r`$\approx2{,}5$ kHz`),
    ],
    [
      ex(r`Num RL ligado a $12$ V, qual é a tensão no indutor no instante em que a corrente é metade da final?`, r`Malha: $\varepsilon=iR+V_L$.`, [r`$iR=\frac\varepsilon2=6$ V.`], r`$6$ V`),
      ex(r`Um indutor de $2$ H com $3$ A é ligado só a um resistor. Quanta energia o resistor dissipa até a corrente zerar?`, r`Toda a energia magnética vira calor.`, [r`$\frac12\cdot2\cdot9$.`], r`$9$ J`),
      ex(r`Num LC com $L=1$ mH e $C=4\,\mu$F, quanto tempo depois do capacitor estar carregado toda a energia está no indutor?`, r`Um quarto de período.`, [r`$\frac T4=\frac\pi2\sqrt{LC}=\frac\pi2\cdot6{,}3\times10^{-5}$.`], r`$\approx0{,}1$ ms`),
      ex(r`RLC série com $L=10$ mH e $C=1\,\mu$F. Que $R$ dá amortecimento crítico?`, r`$R=2\sqrt{L/C}$.`, [r`$\frac LC=10^4$; $2\cdot100$.`], r`$200$ Ω`),
      ex(r`Num RL sendo ligado, em que instante a energia no indutor é metade da final?`, r`Energia $\propto i^2$: $i=\frac{I_f}{\sqrt2}$.`, [r`$1-e^{-t/\tau}=0{,}707\Rightarrow e^{-t/\tau}=0{,}293$.`], r`$t\approx1{,}23\,\tau$`),
    ],
    [
      ex(r`Escreva a lei das malhas para um RL sendo ligado e resolva para $i(t)$.`, r`$\varepsilon-iR-L\frac{di}{dt}=0$.`, [r`$\frac{di}{\varepsilon/R-i}=\frac RL\,dt$; integre com $i(0)=0$.`], r`$i=\dfrac\varepsilon R\left(1-e^{-Rt/L}\right)$`),
      ex(r`Fonte de $10$ V em série com $R_1=10$ Ω, alimentando $R_2=10$ Ω em paralelo com um indutor ideal. Corrente na fonte logo após ligar e muito tempo depois?`, r`No início o indutor é aberto; no fim, um fio.`, [r`$t=0^+$: $\frac{10}{20}=0{,}5$ A.`, r`$t\to\infty$: o indutor curta $R_2$; $\frac{10}{10}=1$ A, toda pelo indutor.`], r`$0{,}5$ A no início e $1$ A no fim`),
      ex(r`Num LC, em que instante a energia está dividida igualmente entre capacitor e indutor (partindo do capacitor cheio)?`, r`$q^2=\frac{q_0^2}2$.`, [r`$\cos^2\omega t=\frac12\Rightarrow\omega t=\frac\pi4$.`], r`$t=\dfrac T8$`),
      ex(r`Um indutor de $1$ H leva $2$ A quando a chave é aberta; um resistor de $1$ kΩ em paralelo dá caminho à corrente. Qual é a tensão no indutor logo após abrir?`, r`A corrente no indutor não pula: os $2$ A passam pelo resistor.`, [r`$V=2\cdot1000$.`], r`$2000$ V (sem o resistor, seria ainda maior: faísca)`),
      ex(r`RLC série com $R=20$ Ω, $L=0{,}1$ H e $C=10\,\mu$F. Em quanto tempo a amplitude da oscilação cai à metade?`, r`Amplitude $\propto e^{-Rt/2L}$.`, [r`$\frac R{2L}=100$ s⁻¹.`, r`$t=\frac{\ln2}{100}$.`], r`$\approx6{,}9$ ms`),
    ],
  ],
  moreTopics: [],
};
