import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de circuitos escritas para a Física 3 da UERJ: Circuitos I
 * (associações e divisores), Circuitos II (Kirchhoff e RC) e Circuitos com
 * Indutores (RL, LC e RLC).
 */

export const circuitosI: Lesson = {
  slug: "circuitos-i",
  title: "Circuitos I",
  summary:
    "Resistores em série e em paralelo, resistência equivalente, divisores de tensão e de corrente e a resistência interna da bateria.",
  goals: [
    "calcular a resistência equivalente de associações",
    "achar a corrente e a tensão em cada resistor",
    "considerar a resistência interna de uma fonte",
  ],
  sections: [
    {
      id: "associacoes",
      title: "Série e paralelo",
      blocks: [
        {
          type: "formula",
          title: "Resistência equivalente",
          text: r`$$\text{série: } R_{eq}=R_1+R_2+\cdots\qquad \text{paralelo: } \frac1{R_{eq}}=\frac1{R_1}+\frac1{R_2}+\cdots$$ Dois em paralelo: $R_{eq}=\dfrac{R_1R_2}{R_1+R_2}$ ("produto sobre soma").`,
        },
        {
          type: "list",
          items: [
            r`**Em série:** a mesma **corrente** passa por todos; as tensões se somam.`,
            r`**Em paralelo:** todos têm a mesma **tensão**; as correntes se somam.`,
            r`O equivalente em paralelo é sempre **menor** que o menor dos resistores.`,
          ],
        },
        {
          type: "example",
          statement: r`Um resistor de $2\ \Omega$ está em série com um paralelo de $6\ \Omega$ e $3\ \Omega$, ligado a $12$ V. Ache as correntes.`,
          steps: [
            r`$6\parallel3=\frac{18}9=2\ \Omega$; total $4\ \Omega$; $I=\frac{12}4=3$ A.`,
            r`Tensão no paralelo: $3\cdot2=6$ V. Correntes: $\frac66=1$ A e $\frac63=2$ A.`,
          ],
          answer: r`$3$ A no de $2\ \Omega$; $1$ A no de $6\ \Omega$; $2$ A no de $3\ \Omega$`,
        },
      ],
    },
    {
      id: "divisores",
      title: "Divisores e resistência interna",
      blocks: [
        {
          type: "formula",
          title: "Divisor de tensão",
          text: r`Em série, a tensão se divide na proporção das resistências: $$V_2=V\,\frac{R_2}{R_1+R_2}.$$`,
        },
        {
          type: "formula",
          title: "Fonte real",
          text: r`Uma bateria de fem $\varepsilon$ e resistência interna $r$, ligada a uma carga $R$: $$I=\frac{\varepsilon}{R+r}\qquad V_{\text{terminais}}=\varepsilon-rI.$$`,
        },
        {
          type: "warning",
          text: r`Antes de juntar resistores, confira se estão mesmo em série (um atrás do outro, sem desvio entre eles) ou em paralelo (ligados aos **mesmos dois nós**).`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache o equivalente de $2\ \Omega$, $3\ \Omega$ e $5\ \Omega$ em série.`,
        hint: r`Some.`,
        steps: [r`$2+3+5$.`],
        answer: r`$10\ \Omega$`,
      },
      {
        statement: r`Ache o equivalente de $6\ \Omega$ e $3\ \Omega$ em paralelo.`,
        hint: r`Produto sobre soma.`,
        steps: [r`$\frac{18}9$.`],
        answer: r`$2\ \Omega$`,
      },
      {
        statement: r`Que corrente passa num resistor de $4\ \Omega$ ligado a $12$ V?`,
        hint: r`$I=\frac VR$.`,
        steps: [r`$\frac{12}4$.`],
        answer: r`$3$ A`,
      },
    ],
    [
      {
        statement: r`Um divisor de tensão tem $1\ \text{k}\Omega$ e $4\ \text{k}\Omega$ em série com $10$ V. Qual a tensão no de $4\ \text{k}\Omega$?`,
        hint: r`$V\frac{R_2}{R_1+R_2}$.`,
        steps: [r`$10\cdot\frac45$.`],
        answer: r`$8$ V`,
      },
      {
        statement: r`Três resistores de $6\ \Omega$ em paralelo equivalem a quanto?`,
        hint: r`$n$ iguais em paralelo: $\frac Rn$.`,
        steps: [r`$\frac63$.`],
        answer: r`$2\ \Omega$`,
      },
      {
        statement: r`Uma bateria de $12$ V com resistência interna $0{,}5\ \Omega$ alimenta uma carga de $5{,}5\ \Omega$. Ache a corrente e a tensão nos terminais.`,
        hint: r`$I=\frac\varepsilon{R+r}$.`,
        steps: [r`$I=\frac{12}6=2$ A; $V=12-0{,}5\cdot2=11$ V.`],
        answer: r`$2$ A e $11$ V`,
      },
    ],
    [
      {
        statement: r`Um resistor de $4\ \Omega$ está em série com um paralelo entre $12\ \Omega$ e um ramo de $2\ \Omega+4\ \Omega$. A fonte é de $24$ V. Ache as correntes.`,
        hint: r`O ramo $2+4$ vale $6\ \Omega$; $12\parallel6=4\ \Omega$.`,
        steps: [
          r`Total $8\ \Omega$; $I=3$ A.`,
          r`Tensão no paralelo: $3\cdot4=12$ V. No de $12\ \Omega$: $1$ A; no ramo de $6\ \Omega$: $2$ A.`,
        ],
        answer: r`$3$ A, $1$ A e $2$ A`,
      },
      {
        statement: r`Resistores de $2$, $3$ e $6\ \Omega$ estão em paralelo com $6$ V. Qual a potência total?`,
        hint: r`$P=\frac{V^2}R$ em cada um.`,
        steps: [r`$18+12+6=36$ W (confere: $R_{eq}=1\ \Omega$ e $\frac{36}1=36$).`],
        answer: r`$36$ W`,
      },
      {
        statement: r`Com uma bateria de $9$ V e resistores de $1\ \text{k}\Omega$, como obter $3$ V?`,
        hint: r`Divisor: a fração da tensão é a fração da resistência.`,
        steps: [r`Dois em série com um: $V=9\cdot\frac{1}{1+2}=3$ V no resistor sozinho.`],
        answer: r`Três resistores em série: tensão de $3$ V em cada`,
      },
    ],
    [
      {
        statement: r`Numa ponte de Wheatstone equilibrada, $R_1=10\ \Omega$, $R_2=20\ \Omega$ e $R_3=15\ \Omega$. Quanto vale $R_4$?`,
        hint: r`Equilíbrio: $\frac{R_1}{R_2}=\frac{R_3}{R_4}$.`,
        steps: [r`$R_4=R_3\frac{R_2}{R_1}=15\cdot2$.`],
        answer: r`$30\ \Omega$`,
      },
      {
        statement: r`Uma bateria de $12$ V tem $r=2\ \Omega$. Que carga $R$ recebe a maior potência, e quanto?`,
        hint: r`$P=\frac{\varepsilon^2R}{(R+r)^2}$ é máxima em $R=r$.`,
        steps: [r`$R=2\ \Omega$: $I=3$ A e $P=9\cdot2=18$ W $=\frac{\varepsilon^2}{4r}$.`],
        answer: r`$R=2\ \Omega$, $P=18$ W`,
      },
      {
        statement: r`$n$ resistores iguais $R$ são ligados primeiro em série e depois em paralelo à mesma fonte. Qual a razão entre as potências?`,
        hint: r`$P=\frac{V^2}{R_{eq}}$.`,
        steps: [r`$\frac{P_{par}}{P_{ser}}=\frac{nR}{R/n}=n^2$.`],
        answer: r`Em paralelo a potência é $n^2$ vezes maior`,
      },
    ],
  ],
  moreTopics: ["Associação de resistores", "Circuitos elétricos", "Lei de Ohm"],
};

export const circuitosII: Lesson = {
  slug: "circuitos-ii",
  title: "Circuitos II",
  summary:
    "Leis de Kirchhoff para circuitos com várias fontes e circuitos RC: carga e descarga de capacitores.",
  goals: [
    "aplicar as leis de Kirchhoff (nós e malhas)",
    "resolver circuitos com mais de uma fonte",
    "descrever a carga e a descarga de um capacitor",
  ],
  sections: [
    {
      id: "kirchhoff",
      title: "Leis de Kirchhoff",
      blocks: [
        {
          type: "list",
          items: [
            r`**Lei dos nós:** a soma das correntes que **entram** num nó é igual à das que **saem** (a carga não se acumula).`,
            r`**Lei das malhas:** a soma das variações de potencial ao longo de qualquer caminho fechado é **zero**. Atravessando um resistor no sentido da corrente, $-RI$; atravessando uma fonte do $-$ para o $+$, $+\varepsilon$.`,
          ],
        },
        {
          type: "example",
          statement: r`Duas fontes, $12$ V com $R_1=2\ \Omega$ e $6$ V com $R_3=2\ \Omega$, alimentam juntas um resistor central $R_2=4\ \Omega$ (os três ramos ligam o mesmo nó de cima ao de baixo). Ache as correntes.`,
          steps: [
            r`Chame $V$ o potencial do nó de cima (o de baixo é $0$). Lei dos nós: $\dfrac{V-12}2+\dfrac V4+\dfrac{V-6}2=0$.`,
            r`$2V-24+V+2V-12=0$: $V=7{,}2$ V.`,
            r`$I_1=\frac{12-7{,}2}2=2{,}4$ A (sai da fonte de $12$ V); $I_2=\frac{7{,}2}4=1{,}8$ A; $I_3=\frac{6-7{,}2}2=-0{,}6$ A.`,
          ],
          answer: r`$2{,}4$ A, $1{,}8$ A e $0{,}6$ A **entrando** na fonte de $6$ V (ela está sendo carregada)`,
        },
        {
          type: "warning",
          text: r`O sentido escolhido para cada corrente é um chute. Se der negativa, ela anda no sentido contrário; as contas continuam certas.`,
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
          text: r`Carregando com fonte $\varepsilon$: $$q(t)=C\varepsilon\left(1-e^{-t/\tau}\right)\qquad i(t)=\frac\varepsilon R\,e^{-t/\tau}\qquad \tau=RC.$$ Descarregando a partir de $Q_0$: $q(t)=Q_0\,e^{-t/\tau}$.`,
        },
        {
          type: "text",
          text: r`Em $t=\tau$, o capacitor chegou a $63\%$ da carga final; em $5\tau$, passa de $99\%$. Logo após ligar, o capacitor descarregado age como um **fio**; depois de muito tempo, como um circuito **aberto**.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Num nó entram $3$ A e $2$ A, e por um fio saem $4$ A. Quanto sai pelo último fio?`,
        hint: r`Entra $=$ sai.`,
        steps: [r`$5-4$.`],
        answer: r`$1$ A saindo`,
      },
      {
        statement: r`Qual a constante de tempo de um RC com $R=1\ \text{k}\Omega$ e $C=1\ \mu$F?`,
        hint: r`$\tau=RC$.`,
        steps: [r`$10^3\cdot10^{-6}$.`],
        answer: r`$1$ ms`,
      },
      {
        statement: r`Uma pilha de $9$ V alimenta dois resistores em série; um tem $3$ V. Quanto tem o outro?`,
        hint: r`Lei das malhas.`,
        steps: [r`$9-3$.`],
        answer: r`$6$ V`,
      },
    ],
    [
      {
        statement: r`Um capacitor de $100\ \mu$F carrega por $R=10\ \text{k}\Omega$ com $\varepsilon=10$ V. Ache $\tau$, a carga final e a carga em $t=1$ s.`,
        hint: r`$\tau=RC$ e $q=C\varepsilon(1-e^{-t/\tau})$.`,
        steps: [r`$\tau=1$ s; $C\varepsilon=10^{-3}$ C; $q(1)=10^{-3}(1-e^{-1})$.`],
        answer: r`$\tau=1$ s, $1$ mC e $\approx0{,}63$ mC`,
      },
      {
        statement: r`Em quanto tempo um capacitor descarregando perde metade da carga?`,
        hint: r`$e^{-t/\tau}=\frac12$.`,
        steps: [r`$t=\tau\ln2$.`],
        answer: r`$t=\tau\ln2\approx0{,}69\,\tau$`,
      },
      {
        statement: r`Duas baterias opostas, de $12$ V e $4$ V, estão numa malha com $4\ \Omega$ de resistência total. Qual a corrente?`,
        hint: r`As fems se subtraem.`,
        steps: [r`$\frac{12-4}4$.`],
        answer: r`$2$ A, no sentido da bateria de $12$ V`,
      },
    ],
    [
      {
        statement: r`No RC carregando ($100\ \mu$F, $10$ V), compare a energia final no capacitor com a energia que a bateria forneceu.`,
        hint: r`$U=\frac12C\varepsilon^2$ e a bateria fornece $Q\varepsilon$.`,
        steps: [
          r`$U=\frac12\cdot10^{-4}\cdot100=5$ mJ.`,
          r`A bateria fornece $Q\varepsilon=10^{-3}\cdot10=10$ mJ.`,
        ],
        answer: r`Metade ($5$ mJ) fica no capacitor e metade é dissipada no resistor`,
      },
      {
        statement: r`Duas fontes, $10$ V e $5$ V, cada uma com $1\ \Omega$ interno, estão em paralelo alimentando uma carga de $2\ \Omega$. Ache a tensão na carga e as correntes.`,
        hint: r`Lei dos nós com $V$ no nó de cima.`,
        steps: [
          r`$(V-10)+(V-5)+\frac V2=0$: $2{,}5V=15$, $V=6$ V.`,
          r`Carga: $3$ A. Fonte de $10$ V: $4$ A saindo; fonte de $5$ V: $1$ A entrando.`,
        ],
        answer: r`$6$ V; $3$ A na carga; $4$ A e $-1$ A nas fontes`,
      },
      {
        statement: r`Qual a corrente inicial num RC que começa a carregar, com $\varepsilon=10$ V e $R=10\ \text{k}\Omega$?`,
        hint: r`Descarregado, o capacitor age como fio.`,
        steps: [r`$\frac{10}{10^4}$.`],
        answer: r`$1$ mA`,
      },
    ],
    [
      {
        statement: r`Quanto tempo leva um capacitor para chegar a $99\%$ da carga final?`,
        hint: r`$1-e^{-t/\tau}=0{,}99$.`,
        steps: [r`$e^{-t/\tau}=0{,}01$: $t=\tau\ln100$.`],
        answer: r`$\approx4{,}6\,\tau$`,
      },
      {
        statement: r`Mostre que, ao descarregar, toda a energia $\frac{Q_0^2}{2C}$ é dissipada no resistor.`,
        hint: r`Integre $Ri^2$ de $0$ a $\infty$, com $i=\frac{Q_0}{RC}e^{-t/RC}$.`,
        steps: [
          r`$\displaystyle\int_0^\infty R\frac{Q_0^2}{R^2C^2}e^{-2t/RC}dt=\frac{Q_0^2}{RC^2}\cdot\frac{RC}2$.`,
        ],
        answer: r`$\dfrac{Q_0^2}{2C}$`,
      },
      {
        statement: r`No exemplo das duas fontes ($12$ V, $6$ V, resistores de $2$, $4$ e $2\ \Omega$), confira o resultado pelas malhas.`,
        hint: r`Malha da esquerda: $12-2I_1-4I_2=0$; malha da direita: $6-2I_3-4I_2=0$; nó: $I_2=I_1+I_3$.`,
        steps: [
          r`Com $I_1=2{,}4$ e $I_2=1{,}8$: $12-4{,}8-7{,}2=0$. ✓`,
          r`Com $I_3=-0{,}6$: $6+1{,}2-7{,}2=0$. ✓ E $2{,}4-0{,}6=1{,}8$. ✓`,
        ],
        answer: r`As duas leis dão as mesmas correntes`,
      },
    ],
  ],
  moreTopics: ["Leis de Kirchhoff", "Circuito RC", "Capacitores"],
};

export const circuitosComIndutores: Lesson = {
  slug: "circuitos-com-indutores",
  title: "Circuitos com Indutores",
  summary:
    "Indutor, circuito RL, energia magnética, oscilações LC e o circuito RLC.",
  goals: [
    "descrever o crescimento e o decaimento da corrente num RL",
    "calcular a energia num indutor",
    "achar a frequência das oscilações LC e RLC",
  ],
  sections: [
    {
      id: "rl",
      title: "Indutor e circuito RL",
      blocks: [
        {
          type: "text",
          text: r`Um **indutor** se opõe a **mudanças** de corrente: entre seus terminais aparece $\varepsilon_L=-L\frac{di}{dt}$. Ele é a "inércia" do circuito: a corrente nele nunca pula.`,
        },
        {
          type: "formula",
          title: "RL ligando e desligando",
          text: r`$$i(t)=\frac\varepsilon R\left(1-e^{-t/\tau}\right)\qquad i(t)=i_0\,e^{-t/\tau}\qquad \tau=\frac LR$$ Energia guardada: $U_B=\frac12Li^2$.`,
        },
        {
          type: "text",
          text: r`Logo depois de ligar, o indutor age como um circuito **aberto** (a corrente ainda é zero); depois de muito tempo, como um **fio**. É o contrário do capacitor.`,
        },
      ],
    },
    {
      id: "lc",
      title: "LC e RLC",
      blocks: [
        {
          type: "formula",
          title: "Oscilações LC",
          text: r`$$q(t)=Q_0\cos(\omega t)\qquad \omega=\frac1{\sqrt{LC}}$$ A energia passa do capacitor ($\frac{q^2}{2C}$) para o indutor ($\frac12Li^2$) e volta, como um massa-mola: $L\leftrightarrow m$, $\frac1C\leftrightarrow k$.`,
        },
        {
          type: "formula",
          title: "RLC em série",
          text: r`$$L\,q''+R\,q'+\frac qC=0$$ Subamortecido quando $R<2\sqrt{L/C}$: oscila com $\omega'=\sqrt{\frac1{LC}-\left(\frac R{2L}\right)^2}$ e amplitude caindo como $e^{-Rt/2L}$. Em $R=2\sqrt{L/C}$, amortecimento crítico.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual a constante de tempo de um RL com $L=2$ H e $R=4\ \Omega$?`,
        hint: r`$\tau=\frac LR$.`,
        steps: [r`$\frac24$.`],
        answer: r`$0{,}5$ s`,
      },
      {
        statement: r`Quanta energia guarda um indutor de $0{,}5$ H com $2$ A?`,
        hint: r`$\frac12Li^2$.`,
        steps: [r`$\frac12\cdot0{,}5\cdot4$.`],
        answer: r`$1$ J`,
      },
      {
        statement: r`Ache a frequência de um LC com $L=1$ H e $C=1\ \mu$F.`,
        hint: r`$\omega=\frac1{\sqrt{LC}}$ e $f=\frac\omega{2\pi}$.`,
        steps: [r`$\omega=\frac1{10^{-3}}=1000$ rad/s; $f=\frac{1000}{2\pi}$.`],
        answer: r`$\omega=1000$ rad/s, $f\approx159$ Hz`,
      },
    ],
    [
      {
        statement: r`Um RL tem $\varepsilon=12$ V, $R=6\ \Omega$ e $L=3$ H. Ache $i(t)$ e $i(0{,}5)$.`,
        hint: r`$\tau=0{,}5$ s e $\frac\varepsilon R=2$ A.`,
        steps: [r`$i=2(1-e^{-2t})$; $i(0{,}5)=2(1-e^{-1})$.`],
        answer: r`$\approx1{,}26$ A`,
      },
      {
        statement: r`A corrente num indutor de $0{,}2$ H cai $3$ A em $0{,}01$ s. Qual a fem induzida?`,
        hint: r`$|\varepsilon|=L\left|\frac{\Delta i}{\Delta t}\right|$.`,
        steps: [r`$0{,}2\cdot\frac3{0{,}01}$.`],
        answer: r`$60$ V`,
      },
      {
        statement: r`Num LC com $L=1$ H, $C=1\ \mu$F e $Q_0=10\ \mu$C, qual a corrente máxima?`,
        hint: r`$i_{max}=\omega Q_0$.`,
        steps: [r`$1000\cdot10^{-5}$.`],
        answer: r`$0{,}01$ A`,
      },
    ],
    [
      {
        statement: r`No RL com $\tau=0{,}5$ s, quando a corrente chega a $90\%$ do valor final?`,
        hint: r`$e^{-t/\tau}=0{,}1$.`,
        steps: [r`$t=0{,}5\ln10$.`],
        answer: r`$\approx1{,}15$ s`,
      },
      {
        statement: r`Num LC, quando a carga do capacitor é $\frac{Q_0}2$, que fração da energia está no indutor?`,
        hint: r`Energia no capacitor $\propto q^2$.`,
        steps: [r`No capacitor: $\left(\frac12\right)^2=\frac14$ do total. No indutor, o resto.`],
        answer: r`$\frac34$`,
      },
      {
        statement: r`Um RLC tem $R=100\ \Omega$, $L=1$ H e $C=10\ \mu$F. Ele oscila? Com que frequência angular?`,
        hint: r`Compare $R$ com $2\sqrt{L/C}$.`,
        steps: [
          r`$2\sqrt{L/C}=2\sqrt{10^5}\approx632\ \Omega>100$: subamortecido.`,
          r`$\omega'=\sqrt{10^5-50^2}=\sqrt{97\,500}$.`,
        ],
        answer: r`Sim, com $\omega'\approx312$ rad/s`,
      },
    ],
    [
      {
        statement: r`No RLC anterior ($L=1$ H, $C=10\ \mu$F), que $R$ dá amortecimento crítico?`,
        hint: r`$R=2\sqrt{L/C}$.`,
        steps: [r`$2\sqrt{10^5}$.`],
        answer: r`$\approx632\ \Omega$`,
      },
      {
        statement: r`Mostre que, quando um RL é desligado, a energia dissipada no resistor é toda a energia $\frac12Li_0^2$ do indutor.`,
        hint: r`$\int_0^\infty Ri_0^2e^{-2Rt/L}dt$.`,
        steps: [r`$Ri_0^2\cdot\dfrac L{2R}=\dfrac12Li_0^2$.`],
        answer: r`$\dfrac12Li_0^2$`,
      },
      {
        statement: r`Indutores de $2$ H e $3$ H (sem acoplamento) equivalem a quanto em série? E em paralelo?`,
        hint: r`Indutores se combinam como resistores.`,
        steps: [r`Série: $5$ H. Paralelo: $\frac{6}{5}$ H.`],
        answer: r`$5$ H e $1{,}2$ H`,
      },
    ],
  ],
  moreTopics: ["Indutância", "Circuito RL", "Circuito LC"],
};
