import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const estruturaAtomica: Lesson = {
  slug: "estrutura-atomica",
  title: "Estrutura Atômica",
  summary: "Partículas do átomo, isótopos, modelos atômicos e distribuição eletrônica.",
  goals: [
    "Contar prótons, nêutrons e elétrons de átomos e íons",
    "Reconhecer isótopos, isóbaros, isótonos e espécies isoeletrônicas",
    "Entender a evolução dos modelos atômicos até Bohr",
    "Fazer a distribuição eletrônica pelo diagrama de Pauling",
  ],
  sections: [
    {
      id: "particulas",
      title: "Partículas e notação",
      blocks: [
        {
          type: "text",
          text: r`O que faz um átomo de ferro ser diferente de um átomo de oxigênio ou de ouro? Todos os átomos são feitos exatamente das mesmas três peças básicas: **prótons** (carga $+$), **nêutrons** (carga $0$) e **elétrons** (carga $-$). Os prótons e nêutrons ficam espremidos no **núcleo** central, enquanto os elétrons circulam ao redor na **eletrosfera**.`,
        },
        {
          type: "intuition",
          title: "Um estádio de futebol e uma bolinha de gude",
          text: r`Se o átomo fosse do tamanho de um estádio de futebol, o núcleo seria uma bolinha de gude no centro do gramado. Mesmo sendo minúsculo, **quase toda a massa do átomo está no núcleo** (um próton e um nêutron pesam cerca de $1836$ vezes mais que um elétron). Já a eletrosfera ocupa quase todo o volume e é quem decide como o átomo reage e faz ligações.`,
        },
        {
          type: "formula",
          title: "Número atômico (Z), número de massa (A) e contagem de partículas",
          text: r`$$^{A}_{Z}\mathrm{X}^{q} \qquad\text{com}\qquad A = Z + N \qquad\text{e}\qquad e^- = Z - q$$ onde $Z$ é o **número de prótons** (a identidade do elemento: mudou $Z$, mudou o elemento), $N$ é o número de nêutrons, $A$ é o **número de massa** e $q$ é a carga do íon (num átomo neutro, $q=0$, logo $e^- = Z$).`,
        },
        {
          type: "compare",
          title: "Cátion vs. Ânion: não erre o sinal ao contar elétrons",
          left: {
            label: "Cátion (carga positiva, q > 0)",
            tone: "good",
            items: [
              r`**Perdeu** elétrons (carga negativa), ficando com sobra de prótons.`,
              r`Subtraia a carga de $Z$: $e^- = Z - q$.`,
              r`Ex.: $\mathrm{Mg}$ ($Z=12$) $\to \mathrm{Mg^{2+}}$ tem $12 - 2 = 10$ elétrons.`,
            ],
          },
          right: {
            label: "Ânion (carga negativa, q < 0)",
            tone: "neutral",
            items: [
              r`**Ganhou** elétrons, ficando com excesso de carga negativa.`,
              r`Some o módulo da carga a $Z$: $e^- = Z - (-|q|) = Z + |q|$.`,
              r`Ex.: $\mathrm{Cl}$ ($Z=17$) $\to \mathrm{Cl^-}$ tem $17 + 1 = 18$ elétrons.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Nunca mexa no número de prótons ($Z$) ou no número de massa ($A$) quando um átomo vira íon: reações químicas só ganham ou perdem **elétrons**. Além disso, carga $+2$ significa **2 elétrons a menos**, nunca a mais!`,
        },
        {
          type: "text",
          text: r`Muitas questões comparam átomos diferentes pelo que eles têm em comum. Um macete simples está na própria letra destacada no nome:`,
        },
        {
          type: "list",
          items: [
            r`**Isótopos** (mesmo **p**rótons, $Z$): são átomos do mesmo elemento com massas diferentes, ex. $^{12}_{6}\mathrm{C}$ e $^{14}_{6}\mathrm{C}$.`,
            r`**Isóbaros** (mesmo número de mass**a**, $A$): elementos diferentes que coincidem em $A$, ex. $^{40}_{20}\mathrm{Ca}$ e $^{40}_{18}\mathrm{Ar}$.`,
            r`**Isótonos** (mesmo **n**êutrons, $N = A - Z$): ex. $^{40}_{20}\mathrm{Ca}$ ($20$ nêutrons) e $^{39}_{19}\mathrm{K}$ ($20$ nêutrons).`,
            r`**Isoeletrônicos** (mesmo número de elétrons): ex. $\mathrm{O^{2-}}$, $\mathrm{F^-}$, $\mathrm{Ne}$, $\mathrm{Na^+}$ e $\mathrm{Mg^{2+}}$ têm todos $10$ elétrons.`,
          ],
        },
        {
          type: "formula",
          title: "Massa atômica média",
          text: r`$$\bar M = \sum (\text{massa do isótopo}) \times (\text{fração de abundância})$$ Na natureza, os elementos vêm como misturas de isótopos. É por isso que a tabela periódica traz números quebrados (como $35{,}5$ para o cloro): fazemos uma média ponderada pela porcentagem de cada isótopo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Contando partículas e calculando massa atômica média",
          open: true,
          statement: r`(a) Determine prótons, nêutrons e elétrons do cátion $^{27}_{13}\mathrm{Al^{3+}}$. (b) Sabendo que o boro natural tem $20\%$ de $^{10}\mathrm{B}$ (massa $10$) e $80\%$ de $^{11}\mathrm{B}$ (massa $11$), calcule sua massa atômica média.`,
          understand: r`Em (a), lemos $Z=13$ e $A=27$ diretamente na notação e descontamos a carga $+3$ para achar os elétrons. Em (b), convertemos as porcentagens em frações decimais ($0{,}20$ e $0{,}80$) e fazemos a média ponderada.`,
          steps: [
            r`**Partículas de $^{27}_{13}\mathrm{Al^{3+}}$:** o número inferior é $Z=13$, logo são **$13$ prótons**. Os nêutrons vêm de $N = A - Z = 27 - 13 = 14$. Como a carga é $+3$ (perdeu $3$ elétrons), temos $e^- = 13 - 3 = 10$ elétrons.`,
            r`**Massa média do boro:** multiplicamos cada massa pela sua fração ($20\%=0{,}20$ e $80\%=0{,}80$): $$\bar M = 0{,}20\cdot 10 + 0{,}80\cdot 11 = 2{,}0 + 8{,}8 = 10{,}8.$$`,
          ],
          answer: r`(a) $13$ prótons, $14$ nêutrons e $10$ elétrons; (b) $\bar M = 10{,}8$`,
          takeaway: r`Repare que $10{,}8$ fica bem mais perto de $11$ do que de $10$ — na média ponderada, o resultado sempre puxa para o isótopo mais abundante.`,
        },
        {
          type: "checkpoint",
          question: r`Quantos prótons, nêutrons e elétrons existem no íon $^{32}_{16}\mathrm{S^{2-}}$?`,
          options: [
            {
              label: r`$16$ prótons, $16$ nêutrons e $14$ elétrons`,
              feedback: r`Cuidado com o sinal da carga: $2-$ significa que o átomo **ganhou** $2$ elétrons negativos, e não perdeu. Então somamos $2$ a $16$.`,
            },
            {
              label: r`$16$ prótons, $16$ nêutrons e $18$ elétrons`,
              correct: true,
              feedback: r`Isso mesmo! $Z=16$ dá $16$ prótons; $N=32-16=16$ nêutrons; e a carga $2-$ indica $16+2=18$ elétrons.`,
            },
            {
              label: r`$18$ prótons, $14$ nêutrons e $18$ elétrons`,
              feedback: r`Quem muda ao formar um íon são os elétrons, nunca os prótons! O número atômico $Z=16$ continua o mesmo.`,
            },
          ],
        },
      ],
    },
    {
      id: "modelos",
      title: "Modelos atômicos",
      blocks: [
        {
          type: "text",
          text: r`Os modelos atômicos não foram chutes aleatórios: cada modelo nasceu para explicar um experimento novo — e só foi substituído quando outro experimento mostrou algo que o anterior não conseguia explicar.`,
        },
        {
          type: "list",
          items: [
            r`**Dalton (1808) — "Bola de bilhar":** esferas maciças, indivisíveis e indestrutíveis. Explicava a conservação da massa e as proporções fixas das reações, mas não explicava fenômenos elétricos.`,
            r`**Thomson (1897) — "Pudim de passas":** ao estudar raios catódicos, descobriu o **elétron** e provou que o átomo é divisível. Imaginou uma esfera positiva com elétrons negativos incrustados.`,
            r`**Rutherford (1911) — Modelo nuclear:** bombardeou uma folha finíssima de ouro com partículas $\alpha$ (positivas). Como quase todas passaram direto, concluiu que o átomo é **quase todo vazio**; como algumas poucas foram rebatidas com força, concluiu que existe um **núcleo muito pequeno, denso e positivo**.`,
            r`**Bohr (1913) — Níveis quantizados:** para explicar por que o átomo não entra em colapso e por que cada elemento emite cores específicas de luz, propôs que os elétrons giram em **níveis de energia fixos**, sem perder energia enquanto permanecem no mesmo nível.`,
            r`**Modelo quântico atual (Schrödinger / Heisenberg):** o elétron tem comportamento dual (onda e partícula) e não segue uma órbita exata. Falamos em **orbitais**: regiões do espaço onde há maior probabilidade de encontrar o elétron.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que os fogos de artifício têm cores definidas?",
          text: r`Pense nos níveis de Bohr como os degraus de uma escada: o elétron pode ficar no degrau $1$ ou no degrau $2$, nunca flutuando entre eles. Para subir, precisa **absorver** exatamente a energia da diferença entre os degraus. Quando cai de volta para um degrau mais baixo, **emite** essa diferença exata na forma de um fóton de luz — e energia exata significa cor exata.`,
        },
        {
          type: "formula",
          title: "Energia dos níveis no hidrogênio (Bohr)",
          text: r`$$E_n = -\frac{13{,}6\ \text{eV}}{n^2} \qquad\text{e}\qquad \Delta E = |E_{n_i} - E_{n_f}| = \frac{hc}{\lambda}$$ onde $n=1,2,3,\dots$ é o número da camada, $h \approx 6{,}63\times 10^{-34}\ \text{J}\cdot\text{s}$ é a constante de Planck, $c \approx 3\times 10^8\ \text{m/s}$ é a velocidade da luz e $\lambda$ é o comprimento de onda ($1\ \text{eV} = 1{,}6\times 10^{-19}\ \text{J}$).`,
        },
        {
          type: "compare",
          title: "Modelo de Bohr vs. Modelo Quântico Atual",
          left: {
            label: "Bohr (órbitas circulares fixas)",
            tone: "neutral",
            items: [
              r`Elétron visto apenas como partícula em trajetória definida (órbita).`,
              r`Energia quantizada em camadas ($n = 1, 2, 3, \dots$).`,
              r`Funciona muito bem para o hidrogênio, mas falha para átomos com vários elétrons.`,
            ],
          },
          right: {
            label: "Modelo Quântico (orbitais / nuvens)",
            tone: "good",
            items: [
              r`Elétron tem natureza dual (onda e partícula) e obedece ao princípio da incerteza.`,
              r`Não há trajetória exata, mas **orbitais** (regiões de alta probabilidade).`,
              r`Descreve corretamente todos os átomos e explica a geometria das ligações.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Energia e cor do fóton na transição n = 4 para n = 2",
          open: true,
          statement: r`Calcule a energia (em $\text{eV}$) e o comprimento de onda aproximado do fóton emitido quando o elétron do hidrogênio salta de $n=4$ para $n=2$.`,
          understand: r`Primeiro achamos a energia em cada nível usando a fórmula de Bohr em $\text{eV}$ e calculamos $\Delta E = |E_4 - E_2|$. Depois, como $h$ e $c$ estão no SI, convertemos $\Delta E$ de $\text{eV}$ para Joules antes de calcular $\lambda$.`,
          steps: [
            r`**Calcule a energia em cada nível:** $$E_2 = -\frac{13{,}6}{2^2} = -\frac{13{,}6}{4} = -3{,}40\ \text{eV}, \qquad E_4 = -\frac{13{,}6}{4^2} = -\frac{13{,}6}{16} = -0{,}85\ \text{eV}.$$`,
            r`**Ache a energia do fóton emitido:** $$\Delta E = |E_4 - E_2| = |-0{,}85 - (-3{,}40)| = 2{,}55\ \text{eV}.$$`,
            r`**Converta para Joules e ache $\lambda$:** $$E = 2{,}55\cdot 1{,}6\times 10^{-19} = 4{,}08\times 10^{-19}\ \text{J}$$ $$\lambda = \frac{hc}{E} = \frac{6{,}63\times 10^{-34}\cdot 3\times 10^8}{4{,}08\times 10^{-19}} \approx 4{,}88\times 10^{-7}\ \text{m} = 488\ \text{nm}\ (\text{luz azul-esverdeada}).$$`,
          ],
          answer: r`$\Delta E = 2{,}55\ \text{eV}$ e $\lambda \approx 488\ \text{nm}$`,
          pitfalls: [
            r`Esquecer de converter $\text{eV}$ para Joules antes de dividir $hc$ por $E$: as unidades precisam estar todas no SI.`,
            r`Confundir emissão com absorção: saltar de um nível **maior** para um **menor** ($4 \to 2$) **emite** um fóton; subir ($2 \to 4$) **absorve** um fóton.`,
          ],
        },
      ],
    },
    {
      id: "distribuicao",
      title: "Distribuição eletrônica",
      blocks: [
        {
          type: "text",
          text: r`Cada camada $n$ comporta no máximo $2n^2$ elétrons ($2$ na $n=1$, $8$ na $n=2$, $18$ na $n=3$) e é dividida em subníveis $s$, $p$, $d$ e $f$. Como os subníveis têm energias diferentes, um subnível da camada $4$ pode ter **menos** energia que um da camada $3$ (por isso $4s$ enche antes de $3d$). A ordem crescente de energia é dada pelas diagonais do **diagrama de Pauling**:`,
        },
        {
          type: "formula",
          title: "Ordem energética e capacidade dos subníveis",
          text: r`$$1s\ 2s\ 2p\ 3s\ 3p\ 4s\ 3d\ 4p\ 5s\ 4d\ 5p\ 6s\ 4f\ 5d\ 6p\ 7s\ 5f\ 6d\ 7p$$ Capacidades máximas: **$s$** ($1$ orbital $\to 2\,e^-$), **$p$** ($3$ orbitais $\to 6\,e^-$), **$d$** ($5$ orbitais $\to 10\,e^-$) e **$f$** ($7$ orbitais $\to 14\,e^-$).`,
        },
        {
          type: "recipe",
          title: "Como distribuir átomos neutros e íons sem cair em armadilhas",
          steps: [
            r`**Átomo neutro:** some os elétrons seguindo a ordem de Pauling até atingir $Z$.`,
            r`**Cátion (perdeu elétrons):** distribua **primeiro o átomo neutro** e só depois retire os elétrons da **camada mais externa** (maior $n$, a camada de valência) — não do último subnível escrito!`,
            r`**Ânion (ganhou elétrons):** some a carga negativa ao total de elétrons e preencha normalmente na ordem de Pauling.`,
          ],
        },
        {
          type: "text",
          text: r`Para distribuir os elétrons *dentro* de cada orbital de um subnível (e saber quantos ficam desemparelhados), usamos duas regras:`,
        },
        {
          type: "list",
          items: [
            r`**Princípio da exclusão de Pauli:** dois elétrons num mesmo átomo não podem ter os quatro números quânticos iguais; na prática, cada orbital comporta no máximo $2$ elétrons, e com **spins opostos** ($\uparrow\downarrow$).`,
            r`**Regra de Hund ("regra do ônibus"):** em orbitais de mesma energia (como os $3$ orbitais $p$ ou os $5$ orbitais $d$), os elétrons ocupam primeiro todos os orbitais vazios com spins paralelos ($\uparrow\ \uparrow\ \uparrow$) antes de começar a formar pares. Por isso o nitrogênio ($2p^3$) tem $3$ elétrons desemparelhados.`,
            r`**Exceções clássicas ($d$ meio cheio ou cheio):** subníveis $d^5$ e $d^{10}$ são especialmente estáveis, então um elétron migra do $4s$ para o $3d$ no cromo e no cobre: $\mathrm{Cr}$ ($Z=24$) $= [\mathrm{Ar}]\,4s^1\,3d^5$ e $\mathrm{Cu}$ ($Z=29$) $= [\mathrm{Ar}]\,4s^1\,3d^{10}$.`,
          ],
        },
        {
          type: "compare",
          title: "Ordem de preenchimento vs. Ordem de retirada",
          left: {
            label: "Preenchimento (energia crescente)",
            tone: "neutral",
            items: [
              r`Segue as diagonais do diagrama de Pauling.`,
              r`O subnível $4s$ enche **antes** do $3d$.`,
              r`Ex.: $\mathrm{Ni}$ ($Z=28$) preenche $4s^2$ e depois $3d^8$.`,
            ],
          },
          right: {
            label: "Ionização (camada mais externa sai antes)",
            tone: "good",
            items: [
              r`Quem está na casca externa (maior $n$) sofre menos atração e sai primeiro.`,
              r`O subnível $4s$ perde elétrons **antes** do $3d$.`,
              r`Ex.: $\mathrm{Ni^{2+}}$ perde os $2$ do $4s$ e fica $[\mathrm{Ar}]\,3d^8$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Distribuição do Ni (Z = 28), do Ni²⁺ e elétrons desemparelhados",
          open: true,
          statement: r`Faça a distribuição eletrônica do níquel neutro ($\mathrm{Ni}$, $Z=28$) e do íon $\mathrm{Ni^{2+}}$, e diga quantos elétrons desemparelhados o $\mathrm{Ni^{2+}}$ possui.`,
          understand: r`Distribuímos os $28$ elétrons pela ordem de Pauling, identificamos a camada mais externa (maior $n$) para retirar $2$ elétrons e formarmos $\mathrm{Ni^{2+}}$, e depois preenchemos os $5$ orbitais $3d$ pela regra de Hund.`,
          steps: [
            r`**Níquel neutro ($28\,e^-$):** $$1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^8 \quad (\text{ou } [\mathrm{Ar}]\,4s^2\,3d^8).$$ A camada de valência (maior $n$) é $n=4$, ou seja, **$4s^2$**.`,
            r`**Formação do $\mathrm{Ni^{2+}}$:** os elétrons que saem primeiro são sempre os mais externos ($4s^2$), não os do $3d$! Retirando os $2$ elétrons de $4s$, sobra: $$\mathrm{Ni^{2+}}: 1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,3d^8 = [\mathrm{Ar}]\,3d^8.$$`,
            r`**Elétrons desemparelhados ($3d^8$):** o subnível $d$ tem $5$ orbitais. Pela regra de Hund, os $5$ primeiros elétrons ocupam um orbital cada ($\uparrow\ \uparrow\ \uparrow\ \uparrow\ \uparrow$), e os $3$ seguintes formam pares em três deles ($\uparrow\downarrow\ \uparrow\downarrow\ \uparrow\downarrow\ \uparrow\ \uparrow$). Sobram **$2$ elétrons desemparelhados**.`,
          ],
          answer: r`$\mathrm{Ni^{2+}}$: $[\mathrm{Ar}]\,3d^8$, com $2$ elétrons desemparelhados`,
          pitfalls: [
            r`Tirar os $2$ elétrons do $3d^8$ e escrever $[\mathrm{Ar}]\,4s^2\,3d^6$: erro clássico! Sempre saem primeiro os elétrons de maior $n$ (a casca externa).`,
          ],
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Exceção do cobre (Z = 29)",
          open: false,
          statement: r`Escreva a distribuição eletrônica do cobre neutro ($\mathrm{Cu}$, $Z=29$) e do íon $\mathrm{Cu^+}$.`,
          understand: r`Seguindo Pauling direto, o cobre terminaria em $4s^2\,3d^9$. Mas como $d^{10}$ completo tem estabilidade extra, um elétron do $4s$ passa para o $3d$.`,
          steps: [
            r`**Cobre neutro ($29\,e^-$):** pela estabilidade da subcamada $3d^{10}$ cheia, a distribuição real é $$[\mathrm{Ar}]\,4s^1\,3d^{10}.$$`,
            r`**Formação do $\mathrm{Cu^+}$:** retiramos o elétron da camada mais externa ($4s^1$), obtendo $$[\mathrm{Ar}]\,3d^{10}.$$`,
          ],
          answer: r`$\mathrm{Cu}$: $[\mathrm{Ar}]\,4s^1\,3d^{10}$; $\mathrm{Cu^+}$: $[\mathrm{Ar}]\,3d^{10}$`,
          takeaway: r`Guarde as duas grandes exceções da primeira série de transição: $\mathrm{Cr}$ ($4s^1\,3d^5$) e $\mathrm{Cu}$ ($4s^1\,3d^{10}$).`,
        },
        {
          type: "checkpoint",
          question: r`Ao formar o cátion $\mathrm{Co^{2+}}$ a partir do cobalto neutro ($[\mathrm{Ar}]\,4s^2\,3d^7$), de qual subnível saem os $2$ elétrons?`,
          options: [
            {
              label: r`Do subnível $3d$, porque foi o último a ser preenchido`,
              feedback: r`Armadilha clássica! A ordem de preenchimento segue a energia, mas quem está "do lado de fora" do átomo (maior $n$) é a camada $4$, não a $3$.`,
            },
            {
              label: r`Do subnível $4s$, porque pertence à camada mais externa ($n=4$)`,
              correct: true,
              feedback: r`Perfeito! Cátions de metais de transição sempre perdem primeiro os elétrons do subnível $ns$ mais externo antes de perderem elétrons $(n-1)d$.`,
            },
            {
              label: r`Um do $4s$ e um do $3d$`,
              feedback: r`Não há divisão: os dois elétrons saem da camada mais externa ($4s^2$), deixando $[\mathrm{Ar}]\,3d^7$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quantos prótons, nêutrons e elétrons tem $^{23}_{11}\mathrm{Na}$?`, r`$N=A-Z$.`, [r`$p=11$, $n=23-11$, $e=11$.`], r`$11$ prótons, $12$ nêutrons, $11$ elétrons`),
      ex(r`$^{12}\mathrm{C}$ e $^{14}\mathrm{C}$ são o quê entre si?`, r`Mesmo elemento.`, [r`Mesmo $Z=6$, massas diferentes.`], r`Isótopos`),
      ex(r`Quantos elétrons tem o $\mathrm{Cl^-}$ ($Z=17$)?`, r`Carga $-1$: ganhou um elétron.`, [r`$17+1$.`], r`$18$`),
      ex(r`Distribua o oxigênio ($Z=8$).`, r`Pauling.`, [r`$2+2+4$.`], r`$1s^2\,2s^2\,2p^4$`),
      ex(r`Qual experimento mostrou que o átomo tem um núcleo pequeno e positivo?`, r`Folha de ouro.`, [r`A maioria das partículas $\alpha$ atravessava; poucas eram desviadas fortemente.`], r`O de Rutherford`),
    ],
    [
      ex(r`Distribua o ferro ($Z=26$) e diga a camada de valência.`, r`Até $3d$.`, [r`$1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^6$.`], r`Valência: $4s^2$`),
      ex(r`Distribua o $\mathrm{Fe^{2+}}$.`, r`Saem os elétrons de maior $n$.`, [r`Perde os dois do $4s$.`], r`$[\mathrm{Ar}]\,3d^6$`),
      ex(r`O cloro tem $75\%$ de $^{35}\mathrm{Cl}$ e $25\%$ de $^{37}\mathrm{Cl}$. Massa atômica média?`, r`Média ponderada.`, [r`$0{,}75\cdot35+0{,}25\cdot37=26{,}25+9{,}25$.`], r`$35{,}5$`),
      ex(r`O que $\mathrm{Na^+}$, $\mathrm{Mg^{2+}}$, $\mathrm{F^-}$ e $\mathrm{Ne}$ têm em comum?`, r`Conte os elétrons.`, [r`$11-1=12-2=9+1=10$.`], r`São isoeletrônicos ($10$ elétrons)`),
      ex(r`Quantos elétrons cabem, no máximo, na camada $n=3$?`, r`$2n^2$.`, [r`$2\cdot9$.`], r`$18$`),
    ],
    [
      ex(r`No hidrogênio, qual a energia do fóton emitido na transição $n=3\to n=2$?`, r`$E_n=-\frac{13{,}6}{n^2}$ eV.`, [r`$13{,}6\left(\frac14-\frac19\right)=13{,}6\cdot\frac{5}{36}$.`], r`$\approx1{,}89$ eV`),
      ex(r`$^{40}_{20}\mathrm{Ca}$ e $^{39}_{19}\mathrm{K}$: qual a relação?`, r`Conte os nêutrons.`, [r`$40-20=20$ e $39-19=20$.`], r`Isótonos`),
      ex(r`Um elemento tem distribuição terminando em $3p^5$. Qual é, e onde fica na tabela?`, r`Some os elétrons.`, [r`$2+2+6+2+5=17$.`], r`Cloro: $3^\circ$ período, grupo $17$`),
      ex(r`Quantos elétrons desemparelhados tem o $\mathrm{Fe^{2+}}$ ($3d^6$)?`, r`Hund: $5$ orbitais $d$.`, [r`Cinco com um elétron, e um deles recebe o sexto.`], r`$4$`),
      ex(r`Um átomo tem $35$ prótons e $45$ nêutrons. Qual o número de massa e o elemento?`, r`$A=Z+N$.`, [r`$A=80$; $Z=35$ é o bromo.`], r`$^{80}\mathrm{Br}$`),
    ],
    [
      ex(r`Um elemento tem isótopos de massa $63$ e $65$ e massa média $63{,}55$. Qual a abundância do de massa $63$?`, r`$63x+65(1-x)=63{,}55$.`, [r`$65-2x=63{,}55\Rightarrow x=0{,}725$.`], r`$72{,}5\%$`),
      ex(r`Qual o comprimento de onda da transição $3\to2$ do hidrogênio? ($h=6{,}63\times10^{-34}$ J·s, $c=3\times10^8$ m/s, $1$ eV $=1{,}6\times10^{-19}$ J)`, r`$\lambda=\frac{hc}{E}$.`, [r`$E=1{,}89\cdot1{,}6\times10^{-19}\approx3{,}02\times10^{-19}$ J.`, r`$\lambda=\frac{1{,}99\times10^{-25}}{3{,}02\times10^{-19}}\approx6{,}6\times10^{-7}$ m.`], r`$\approx660$ nm (luz vermelha)`),
      ex(r`Distribua o cromo ($Z=24$).`, r`É exceção: $d$ meio cheio.`, [r`Em vez de $4s^2\,3d^4$, fica $4s^1\,3d^5$.`], r`$[\mathrm{Ar}]\,4s^1\,3d^5$`),
      ex(r`Enuncie o princípio de exclusão de Pauli.`, r`Números quânticos.`, [r`Dois elétrons de um átomo não podem ter os quatro números quânticos iguais.`], r`No máximo $2$ elétrons por orbital, com spins opostos`),
      ex(r`Quantos elétrons desemparelhados tem o nitrogênio ($2p^3$)? Por quê?`, r`Regra de Hund.`, [r`Os três elétrons $p$ ocupam orbitais diferentes, com spins paralelos.`], r`$3$`),
    ],
  ],
  moreTopics: [],
};

export const tabelaPeriodica: Lesson = {
  slug: "tabela-periodica",
  title: "Tabela Periódica",
  summary: "Organização da tabela e as propriedades periódicas: raio, energia de ionização, eletronegatividade.",
  goals: [
    "Localizar elementos por período, grupo e bloco",
    "Prever a variação do raio atômico e iônico",
    "Comparar energias de ionização e afinidades eletrônicas",
    "Usar a eletronegatividade para prever ligações",
  ],
  sections: [
    {
      id: "organizacao",
      title: "Organização",
      blocks: [
        {
          type: "text",
          text: r`A tabela periódica não tem aquele formato cheio de degraus por acaso: ela é um **mapa visual da distribuição eletrônica**. Os elementos ficam em ordem crescente de número atômico ($Z$). As linhas horizontais (**períodos**, de $1$ a $7$) mostram quantas camadas ocupadas o átomo tem; já as colunas verticais (**grupos**, de $1$ a $18$) reúnem elementos com a **mesma configuração na camada de valência**, o que explica por que eles reagem de forma parecida.`,
        },
        {
          type: "list",
          items: [
            r`**Bloco $s$ (grupos $1$ e $2$):** metais alcalinos (grupo $1$, $ns^1$) e alcalino-terrosos (grupo $2$, $ns^2$).`,
            r`**Bloco $p$ (grupos $13$ a $18$):** inclui os calcogênios ($16$), os halogênios ($17$, $ns^2np^5$) e os gases nobres ($18$, camada completa).`,
            r`**Bloco $d$ (grupos $3$ a $12$):** metais de transição, onde o subnível $(n-1)d$ está sendo preenchido.`,
            r`**Bloco $f$ (lantanídeos e actinídeos):** metais de transição interna (subnível $f$).`,
          ],
        },
        {
          type: "recipe",
          title: "Como achar período e grupo a partir da distribuição eletrônica",
          steps: [
            r`**Período:** olhe para o **maior valor de $n$** na distribuição (essa é a camada de valência).`,
            r`**Bloco:** veja em qual subnível entra o último elétron na ordem energética ($s$, $p$, $d$ ou $f$).`,
            r`**Grupo:** no bloco $s$, o grupo é o próprio nº de elétrons $ns$ ($1$ ou $2$). No bloco $p$, some **$10$** aos elétrons de valência ($ns+np$): ex., $3s^2\,3p^5$ tem $7$ elétrons de valência $\to$ grupo $17$. No bloco $d$, some os elétrons de $ns$ e $(n-1)d$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Localizando um elemento pelo número atômico",
          open: true,
          statement: r`Encontre o período, o bloco e o grupo do elemento de número atômico $Z=34$.`,
          understand: r`Para localizar um elemento sem consultar a tabela, distribuímos os $34$ elétrons por Pauling e lemos o maior $n$ (período), o último subnível (bloco) e os elétrons da camada de valência (grupo).`,
          steps: [
            r`**Distribua os $34$ elétrons:** $$1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^{10}\,4p^4 \quad (\text{ou } [\mathrm{Ar}]\,3d^{10}\,4s^2\,4p^4).$$`,
            r`**Identifique o período e o bloco:** o maior $n$ é **$4$** ($4^\circ$ período), e o último subnível preenchido na ordem energética é $4p$ (**bloco $p$**).`,
            r`**Ache o grupo:** na camada de valência ($n=4$) há $2+4=6$ elétrons ($4s^2\,4p^4$). Como está no bloco $p$, somamos $10$: grupo $6+10=16$ (família dos calcogênios).`,
          ],
          answer: r`Selênio ($\mathrm{Se}$): $4^\circ$ período, grupo $16$, bloco $p$`,
          takeaway: r`Se o elemento está no bloco $p$, conte só os elétrons do maior $n$ ($ns$ e $np$) — não inclua o $3d^{10}$ interno — e some $10$ ao total.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Localizando um elemento do bloco d",
          open: false,
          statement: r`Encontre o período, o bloco e o grupo do vanádio ($Z=23$).`,
          understand: r`Distribuímos os $23$ elétrons por Pauling e verificamos em qual subnível entra o último elétron. No bloco $d$, o grupo é a soma dos elétrons de $ns$ com os de $(n-1)d$.`,
          steps: [
            r`**Distribua os $23$ elétrons:** $[\mathrm{Ar}]\,4s^2\,3d^3$.`,
            r`**Leia período, bloco e grupo:** o maior $n$ é $4$ (**$4^\circ$ período**), o último subnível energético é $3d$ (**bloco $d$**) e a soma dos elétrons de valência $4s$ e $3d$ dá $2+3=5$ (**grupo $5$**).`,
          ],
          answer: r`$4^\circ$ período, bloco $d$, grupo $5$`,
          takeaway: r`No bloco $d$, não some $10$: some apenas os elétrons de $ns$ e $(n-1)d$.`,
        },
        {
          type: "checkpoint",
          question: r`Um átomo neutro tem distribuição terminando em $3s^2\,3p^5$. Em qual período e grupo ele está?`,
          options: [
            {
              label: r`$3^\circ$ período, grupo $7$`,
              feedback: r`Quase! Ele realmente tem $7$ elétrons de valência ($2+5$), mas como termina em $p$, fica do lado direito da tabela: some $10$ para pular os metais de transição.`,
            },
            {
              label: r`$3^\circ$ período, grupo $17$`,
              correct: true,
              feedback: r`Exato! Maior $n=3$ ($3^\circ$ período) e $7$ elétrons de valência no bloco $p \implies 7+10=$ grupo $17$ (é o cloro, halogênio).`,
            },
            {
              label: r`$5^\circ$ período, grupo $15$`,
              feedback: r`O expoente $5$ em $3p^5$ é a quantidade de elétrons no subnível $p$, não o período. O período é o número da camada ($n=3$).`,
            },
          ],
        },
      ],
    },
    {
      id: "propriedades",
      title: "Propriedades periódicas",
      blocks: [
        {
          type: "text",
          text: r`Em vez de decorar setinhas para todos os lados, entenda os **dois únicos motores** por trás das propriedades periódicas:`,
        },
        {
          type: "intuition",
          title: "Camadas vs. Carga nuclear efetiva (Zef)",
          text: r`**Descendo num grupo**, você acrescenta uma camada eletrônica nova a cada linha: o átomo incha como uma cebola e os elétrons externos ficam longe do núcleo. **Andando para a direita num mesmo período**, você continua na *mesma* camada, mas adiciona prótons no núcleo. Os elétrons da mesma camada "blindam" mal uns aos outros, então a **carga nuclear efetiva** aumenta e o núcleo puxa a eletrosfera com mais força, encolhendo o átomo.`,
        },
        {
          type: "compare",
          title: "O mapa rápido das tendências na tabela",
          left: {
            label: "Crescem para BAIXO e ESQUERDA (átomo grande)",
            tone: "neutral",
            items: [
              r`**Raio atômico:** mais camadas (para baixo) e menor atração nuclear efetiva (para a esquerda).`,
              r`**Caráter metálico:** elétron externo longe e pouco preso $\to$ facilidade de perder elétrons e virar cátion.`,
            ],
          },
          right: {
            label: "Crescem para CIMA e DIREITA (átomo pequeno)",
            tone: "good",
            items: [
              r`**Energia de ionização:** elétron perto de um núcleo forte exige mais energia para sair.`,
              r`**Eletronegatividade e afinidade eletrônica:** núcleo atrai com força elétrons de fora (exceto gases nobres para eletronegatividade).`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Raio atômico:** cresce para **baixo** (mais camadas) e para a **esquerda** (menor carga nuclear efetiva puxando a camada).`,
            r`**Energia de ionização (EI):** energia mínima para arrancar um elétron de um átomo isolado no estado gasoso. Quanto menor e mais preso o elétron, mais difícil arrancar: cresce para **cima** e para a **direita** (oposto do raio).`,
            r`**Afinidade eletrônica (AE):** energia envolvida quando um átomo gasoso recebe um elétron. Tende a crescer para cima e para a direita, mas atenção ao clássico $\mathrm{Cl > F}$: o flúor é tão pequeno que a repulsão entre os elétrons na camada $2p$ atrapalha o elétron que chega.`,
            r`**Eletronegatividade:** força com que um átomo atrai elétrons **numa ligação química** (gases nobres em geral não entram na fila). Ordem de ouro: $\mathrm{F > O > N \approx Cl > Br > I \approx S \approx C > H}$.`,
            r`**Caráter metálico:** facilidade de perder elétrons e formar cátions; cresce junto com o raio (para **baixo** e para a **esquerda**, tendo o césio como um dos mais metálicos).`,
          ],
        },
        {
          type: "formula",
          title: "Raio de íons e séries isoeletrônicas",
          text: r`$$\text{Cátion} < \text{Átomo neutro} \ (\mathrm{Na^+ < Na}) \qquad\qquad \text{Ânion} > \text{Átomo neutro} \ (\mathrm{Cl^- > Cl})$$ Entre espécies **isoeletrônicas** (mesmo nº de elétrons), quanto **mais prótons** no núcleo, mais forte a atração e **menor o raio**: $$\mathrm{O^{2-}\ (8p) > F^-\ (9p) > Na^+\ (11p) > Mg^{2+}\ (12p)}.$$`,
        },
        {
          type: "warning",
          text: r`Duas pegadinhas clássicas de Energia de Ionização: **(1)** No mesmo período, $\mathrm{Be > B}$ ($2s^2$ cheio é mais estável que $2p^1$) e $\mathrm{N > O}$ (no $\mathrm{N}$, o $2p^3$ está meio cheio e sem repulsão de par; no $\mathrm{O}$, o $4^\circ$ elétron emparelhado em $2p^4$ sofre repulsão e sai mais fácil). **(2) Energias sucessivas:** quando um grande salto ocorre após a $k$-ésima ionização, você começou a arrancar elétrons de uma camada interna — logo o elemento tem **$k$ elétrons de valência**!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Comparando raios isoeletrônicos e achando o grupo por EI",
          open: true,
          statement: r`(a) Ordene em ordem decrescente de raio: $\mathrm{K^+}$, $\mathrm{Cl^-}$, $\mathrm{Ca^{2+}}$, $\mathrm{S^{2-}}$. (b) Um elemento do $3^\circ$ período tem $EI_1 = 738$, $EI_2 = 1451$ e $EI_3 = 7733\ \text{kJ/mol}$. Qual é o seu grupo?`,
          understand: r`Em (a), conferimos se todos os íons têm a mesma quantidade de elétrons e comparamos o número de prótons ($Z$). Em (b), procuramos onde ocorre o salto gigantesco entre energias de ionização sucessivas.`,
          steps: [
            r`**Contando elétrons em (a):** $\mathrm{S^{2-}}$ ($16+2=18$), $\mathrm{Cl^-}$ ($17+1=18$), $\mathrm{K^+}$ ($19-1=18$) e $\mathrm{Ca^{2+}}$ ($20-2=18$). Todos são **isoeletrônicos** ($18\,e^-$).`,
            r`**Comparando os prótons:** quem tem menos prótons puxa a nuvem de $18$ elétrons com menos força (fica maior). Como $16 < 17 < 19 < 20$, a ordem decrescente de raio é $\mathrm{S^{2-} > Cl^- > K^+ > Ca^{2+}}$.`,
            r`**Analisando o salto em (b):** $EI_2$ é cerca de $2\times EI_1$, mas $EI_3$ salta mais de $5\times$ em relação a $EI_2$. O salto acontece **depois do $2^\circ$ elétron**, sinal de que o $3^\circ$ elétron já estava numa camada interna muito mais presa. Logo há **$2$ elétrons de valência** (grupo $2$).`,
          ],
          answer: r`(a) $\mathrm{S^{2-} > Cl^- > K^+ > Ca^{2+}}$; (b) Grupo $2$ (é o magnésio, $\mathrm{Mg}$)`,
          takeaway: r`Em séries isoeletrônicas, **mais prótons = raio menor**. Em energias sucessivas, **conte quantos elétrons saem antes do salto** para descobrir o nº de elétrons de valência.`,
        },
        {
          type: "checkpoint",
          question: r`Por que a $1^{\text{a}}$ energia de ionização do nitrogênio ($\mathrm{N}$, $2p^3$) é maior que a do oxigênio ($\mathrm{O}$, $2p^4$)?`,
          options: [
            {
              label: r`Porque o nitrogênio tem maior carga nuclear que o oxigênio`,
              feedback: r`Ao contrário: o oxigênio tem $Z=8$ e o nitrogênio tem $Z=7$, então pela carga nuclear esperaríamos $\mathrm{O > N}$. Há outro efeito vencendo aqui.`,
            },
            {
              label: r`Porque o subnível $2p^3$ do $\mathrm{N}$ é meio cheio e, no $\mathrm{O}$, o $4^\circ$ elétron já entra emparelhado sofrendo repulsão`,
              correct: true,
              feedback: r`Isso! No $\mathrm{N}$, cada orbital $p$ tem $1$ elétron (arranjo estável). No $\mathrm{O}$, um orbital $p$ fica com $2$ elétrons juntos, e a repulsão entre eles facilita arrancar esse elétron.`,
            },
            {
              label: r`Porque o nitrogênio está num período abaixo do oxigênio`,
              feedback: r`Os dois estão no mesmo período ($2^\circ$ período), lado a lado na tabela.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual elemento está no $3^\circ$ período, grupo $1$?`, r`Metal alcalino.`, [r`$1s^2\,2s^2\,2p^6\,3s^1$: $Z=11$.`], r`Sódio ($\mathrm{Na}$)`),
      ex(r`Qual o grupo dos halogênios?`, r`$ns^2np^5$.`, [r`Sete elétrons de valência.`], r`Grupo $17$`),
      ex(r`Qual o grupo dos gases nobres?`, r`Camada de valência completa.`, [r`Última coluna.`], r`Grupo $18$`),
      ex(r`Quem tem maior raio: $\mathrm{K}$ ou $\mathrm{Na}$?`, r`Mesmo grupo.`, [r`$\mathrm{K}$ tem uma camada a mais.`], r`$\mathrm{K}$`),
      ex(r`Qual o elemento mais eletronegativo?`, r`Canto superior direito (sem gases nobres).`, [r`Flúor.`], r`$\mathrm{F}$`),
    ],
    [
      ex(r`Ordene por raio: $\mathrm{Na}$, $\mathrm{Mg}$, $\mathrm{Al}$.`, r`Mesmo período.`, [r`O raio diminui para a direita.`], r`$\mathrm{Na>Mg>Al}$`),
      ex(r`Ordene pela 1ª energia de ionização: $\mathrm{Li}$, $\mathrm{C}$, $\mathrm{F}$.`, r`Mesmo período.`, [r`Aumenta para a direita.`], r`$\mathrm{Li<C<F}$`),
      ex(r`Compare os raios: $\mathrm{Na^+}$ com $\mathrm{Na}$, e $\mathrm{Cl^-}$ com $\mathrm{Cl}$.`, r`Perder elétrons encolhe; ganhar incha.`, [r`$\mathrm{Na^+}$ perde a camada $3s$.`], r`$\mathrm{Na^+<Na}$ e $\mathrm{Cl^->Cl}$`),
      ex(r`Em que bloco está o ferro?`, r`Último subnível preenchido: $3d$.`, [r`Metal de transição.`], r`Bloco $d$`),
      ex(r`Entre $\mathrm{Li}$, $\mathrm{Na}$, $\mathrm{K}$ e $\mathrm{Cs}$, qual o mais metálico?`, r`Para baixo no grupo.`, [r`O mais abaixo.`], r`$\mathrm{Cs}$`),
    ],
    [
      ex(r`Ordene por raio: $\mathrm{O^{2-}}$, $\mathrm{F^-}$, $\mathrm{Na^+}$, $\mathrm{Mg^{2+}}$.`, r`Todos têm $10$ elétrons.`, [r`Mais prótons puxam mais: $8<9<11<12$ prótons.`], r`$\mathrm{O^{2-}>F^->Na^+>Mg^{2+}}$`),
      ex(r`Por que a 1ª energia de ionização do $\mathrm{N}$ é maior que a do $\mathrm{O}$?`, r`Compare $2p^3$ e $2p^4$.`, [r`O $\mathrm{N}$ tem o $2p$ meio cheio (estável); no $\mathrm{O}$, o quarto elétron está emparelhado e a repulsão facilita tirá-lo.`], r`Estabilidade do $p^3$ meio cheio`),
      ex(r`Um elemento tem $EI_1=496$ e $EI_2=4562$ kJ/mol. Qual o grupo?`, r`Onde está o salto.`, [r`O salto vem logo depois do 1º elétron: só um de valência.`], r`Grupo $1$ (é o sódio)`),
      ex(r`Localize o elemento $Z=20$.`, r`Distribua.`, [r`$[\mathrm{Ar}]\,4s^2$.`], r`Cálcio: $4^\circ$ período, grupo $2$`),
      ex(r`Entre $\mathrm{F}$ e $\mathrm{Cl}$, qual tem maior afinidade eletrônica (libera mais energia ao ganhar um elétron)?`, r`O $\mathrm{F}$ é pequeno demais.`, [r`No $\mathrm{F}$, a repulsão entre elétrons na camada pequena atrapalha.`], r`$\mathrm{Cl}$`),
    ],
    [
      ex(r`Um elemento tem um grande salto depois da $3^{a}$ energia de ionização. Qual o grupo?`, r`Três elétrons de valência.`, [r`$ns^2np^1$.`], r`Grupo $13$ (por exemplo, $\mathrm{Al}$)`),
      ex(r`Qual a fórmula do composto entre $\mathrm{Mg}$ (grupo $2$) e $\mathrm{Cl}$ (grupo $17$)?`, r`$\mathrm{Mg^{2+}}$ e $\mathrm{Cl^-}$.`, [r`Dois $\mathrm{Cl^-}$ para cada $\mathrm{Mg^{2+}}$.`], r`$\mathrm{MgCl_2}$`),
      ex(r`Por que o raio diminui ao longo de um período?`, r`Mesma camada, mais prótons.`, [r`A carga nuclear efetiva aumenta e a blindagem quase não muda: o núcleo puxa mais.`], r`Aumenta a carga nuclear efetiva`),
      ex(r`Qual o elemento do $4^\circ$ período, grupo $15$, e sua distribuição?`, r`$4s^2\,3d^{10}\,4p^3$.`, [r`$Z=18+2+10+3=33$.`], r`Arsênio: $[\mathrm{Ar}]\,3d^{10}\,4s^2\,4p^3$`),
      ex(r`$\mathrm{Na}$ tem eletronegatividade $0{,}9$ e $\mathrm{Cl}$, $3{,}2$. Que ligação se espera?`, r`Diferença maior que $\approx1{,}7$.`, [r`$\Delta=2{,}3$.`], r`Iônica`),
    ],
  ],
  moreTopics: [],
};

export const ligacoes: Lesson = {
  slug: "ligacoes-quimicas",
  title: "Ligações Químicas",
  summary: "Ligações iônica, covalente e metálica, estruturas de Lewis, geometria e polaridade.",
  goals: [
    "Identificar o tipo de ligação",
    "Montar estruturas de Lewis e montar fórmulas de compostos iônicos",
    "Prever a geometria molecular (VSEPR)",
    "Decidir a polaridade e a hibridização",
  ],
  sections: [
    {
      id: "tipos",
      title: "Tipos de ligação",
      blocks: [
        {
          type: "text",
          text: r`Átomos isolados (com exceção dos gases nobres) são em geral menos estáveis do que quando estão ligados. Ao formar ligações, eles diminuem sua energia — transferindo, compartilhando ou colocando elétrons em comum. O tipo de ligação depende da **eletronegatividade** dos átomos envolvidos.`,
        },
        {
          type: "compare",
          title: "Ligação Iônica vs. Ligação Covalente",
          left: {
            label: "Iônica (metal + não metal)",
            tone: "neutral",
            items: [
              r`Grande diferença de eletronegatividade ($\Delta EN \gtrsim 1{,}7$): o metal **doa** elétrons (vira cátion) e o não metal **recebe** (vira ânion).`,
              r`Forma um **retículo cristalino** 3D de íons (não há "molécula" isolada de $\mathrm{NaCl}$).`,
              r`Sólidos duros de **alto ponto de fusão**; conduzem eletricidade apenas **fundidos ou dissolvidos em água** (quando os íons ficam livres).`,
            ],
          },
          right: {
            label: "Covalente (não metal + não metal ou H)",
            tone: "good",
            items: [
              r`Átomos com eletronegatividade parecida **compartilham** pares de elétrons.`,
              r`Forma **moléculas** discretas (como $\mathrm{H_2O}$ e $\mathrm{CO_2}$) ou redes covalentes (como diamante).`,
              r`Compostos moleculares costumam ter **pontos de fusão e ebulição menores** e em geral não conduzem eletricidade.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "E a ligação metálica?",
          text: r`Quando dois ou mais **metais** se juntam (como num fio de cobre), nenhum deles quer segurar os elétrons de valência com força. O resultado é um **mar de elétrons livres** banhando os cátions metálicos fixos: é por isso que metais conduzem corrente elétrica e calor com facilidade e podem ser dobrados em chapas e fios sem quebrar.`,
        },
        {
          type: "formula",
          title: "Fórmulas iônicas e energia de rede",
          text: r`Num composto iônico, a carga total é zero: para $M^{a+}$ e $X^{b-}$, "cruze" os valores e simplifique $\to M_bX_a$ (ex.: $\mathrm{Al^{3+}}$ e $\mathrm{O^{2-}}$ dão $\mathrm{Al_2O_3}$; $\mathrm{Ca^{2+}}$ e $\mathrm{Cl^-}$ dão $\mathrm{CaCl_2}$). A força que prende o cristal (**energia de rede**) cresce com as cargas e diminui com o raio dos íons: $\mathrm{MgO}$ ($+2/-2$) tem atração muito maior que $\mathrm{NaCl}$ ($+1/-1$).`,
        },
        {
          type: "recipe",
          title: "Passo a passo para desenhar uma estrutura de Lewis",
          steps: [
            r`**Some os elétrons de valência** de todos os átomos (se for cátion, subtraia a carga; se for ânion, some).`,
            r`**Escolha o átomo central** (normalmente o menos eletronegativo; o $\mathrm{H}$ nunca é central).`,
            r`**Faça ligações simples** ligando cada vizinho ao centro ($2\,e^-$ por traço) e **complete os octetos dos terminais** com pares livres ($\mathrm{H}$ para em $2\,e^-$).`,
            r`**Distribua o resto no átomo central.** Se o central ficar com menos de $8\,e^-$, transforme pares livres de um vizinho em ligações **duplas ou triplas** (exceto em $\mathrm{Be}$ e $\mathrm{B}$).`,
          ],
        },
        {
          type: "warning",
          text: r`**Exceções ao octeto e ressonância:** $\mathrm{Be}$ ($4\,e^-$) e $\mathrm{B}$ ($6\,e^-$, ex. $\mathrm{BF_3}$) ficam estáveis com menos de $8$ elétrons. Já elementos do **$3^\circ$ período em diante** ($\mathrm{P}$, $\mathrm{S}$, $\mathrm{Xe}$) podem expandir o octeto ($\mathrm{PCl_5}$ com $10\,e^-$, $\mathrm{SF_6}$ com $12\,e^-$). E quando é possível desenhar duas estruturas de Lewis equivalentes (como no ozônio, $\mathrm{O_3}$), ocorre **ressonância**: a molécula real é uma média das duas, com todas as ligações de mesmo comprimento.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Fórmula iônica e estrutura de Lewis do formaldeído (CH₂O)",
          open: true,
          statement: r`(a) Qual a fórmula do composto iônico formado por $\mathrm{Mg^{2+}}$ e $\mathrm{N^{3-}}$? (b) Desenhe a estrutura de Lewis do formaldeído ($\mathrm{CH_2O}$).`,
          understand: r`Em (a), equilibramos as cargas positiva e negativa para dar zero. Em (b), somamos os elétrons de valência de todos os átomos, ligamos os terminais ao carbono central e ajustamos com ligação múltipla se faltar octeto no centro.`,
          steps: [
            r`**Fórmula iônica ($\mathrm{Mg^{2+}}$ e $\mathrm{N^{3-}}$):** cruzando os módulos das cargas, precisamos de $3$ íons $\mathrm{Mg^{2+}}$ (carga $+6$) para $2$ íons $\mathrm{N^{3-}}$ (carga $-6$). Soma total $= 0 \implies \mathrm{Mg_3N_2}$.`,
            r`**Total de elétrons de valência no $\mathrm{CH_2O}$:** $\mathrm{C}$ (grupo $14$) dá $4\,e^-$, cada $\mathrm{H}$ dá $1\,e^-$ e $\mathrm{O}$ (grupo $16$) dá $6\,e^-$: $$4 + 2(1) + 6 = 12\,e^-.$$`,
            r`**Esqueleto e octeto dos terminais:** o $\mathrm{C}$ é o átomo central. Fazendo $3$ ligações simples ($\mathrm{C-H}$, $\mathrm{C-H}$ e $\mathrm{C-O}$), gastamos $3\times 2 = 6\,e^-$. Os $6\,e^-$ restantes ($3$ pares livres) vão para o terminal $\mathrm{O}$ completar seu octeto (os $\mathrm{H}$ já estão completos com $2\,e^-$).`,
            r`**Complete o octeto do átomo central:** o $\mathrm{C}$ ficou com apenas $6\,e^-$ ($3$ ligações). Então puxamos $1$ par livre do $\mathrm{O}$ para virar uma **ligação dupla $\mathrm{C=O}$**. Agora o $\mathrm{C}$ tem $8\,e^-$ ($2$ simples $+$ $1$ dupla) e o $\mathrm{O}$ continua com $8\,e^-$ ($1$ dupla $+$ $2$ pares livres).`,
          ],
          answer: r`(a) $\mathrm{Mg_3N_2}$; (b) Carbono central com duas ligações simples $\mathrm{C-H}$ e uma dupla $\mathrm{C=O}$ (com $2$ pares livres no $\mathrm{O}$)`,
          takeaway: r`Nunca deixe o carbono sem $4$ ligações ($8\,e^-$) numa molécula neutra orgânica; se sobrou par livre no oxigênio ou nitrogênio vizinho, puxe para formar dupla ou tripla.`,
        },
      ],
    },
    {
      id: "geometria",
      title: "Geometria (VSEPR)",
      blocks: [
        {
          type: "intuition",
          title: "A analogia dos balões amarrados",
          text: r`Imagine amarrar $2$, $3$ ou $4$ balões pelo bico no mesmo ponto: eles se empurram até ficarem o mais longe possível uns dos outros no espaço 3D. Os pares de elétrons em volta do átomo central fazem a mesma coisa (modelo **VSEPR** — repulsão dos pares de elétrons da camada de valência).`,
        },
        {
          type: "text",
          text: r`Para prever a forma, conte quantas **regiões de elétrons** existem ao redor do átomo central: cada ligação (**simples, dupla ou tripla**) conta como **$1$ região**, e cada **par não ligante (livre)** conta como **$1$ região**. Atenção: os pares livres empurram as ligações, mas a **geometria molecular** descreve só a posição dos **átomos** (pares livres ficam "invisíveis" no nome final e fecham levemente o ângulo por ocuparem mais espaço).`,
        },
        {
          type: "list",
          items: [
            r`**$2$ regiões:** linear ($180^\circ$). Ex.: $\mathrm{CO_2}$ ($2$ duplas, $0$ par livre).`,
            r`**$3$ regiões:** sem par livre $\to$ **trigonal plana** ($120^\circ$, ex. $\mathrm{BF_3}$); com $1$ par livre $\to$ **angular** ($<120^\circ$, ex. $\mathrm{SO_2}$).`,
            r`**$4$ regiões:** sem par livre $\to$ **tetraédrica** ($109{,}5^\circ$, ex. $\mathrm{CH_4}$); com $1$ par livre $\to$ **piramidal** ($\approx 107^\circ$, ex. $\mathrm{NH_3}$); com $2$ pares livres $\to$ **angular** ($\approx 104{,}5^\circ$, ex. $\mathrm{H_2O}$).`,
            r`**$5$ regiões:** sem par livre $\to$ **bipirâmide trigonal** (ex. $\mathrm{PCl_5}$).`,
            r`**$6$ regiões:** sem par livre $\to$ **octaédrica** ($90^\circ$, ex. $\mathrm{SF_6}$); com $2$ pares livres em lados opostos $\to$ **quadrado plana** (ex. $\mathrm{XeF_4}$).`,
          ],
        },
        {
          type: "compare",
          title: "Arranjo eletrônico (4 regiões) vs. Geometria molecular",
          left: {
            label: "0 par livre (tudo são ligações)",
            tone: "good",
            items: [
              r`Ex.: $\mathrm{CH_4}$ ($4$ ligações, $0$ par livre).`,
              r`As $4$ pontas visíveis formam um **tetraedro** ($109{,}5^\circ$).`,
            ],
          },
          right: {
            label: "1 ou 2 pares livres (empurram sem aparecer)",
            tone: "neutral",
            items: [
              r`$3$ ligações + $1$ par livre ($\mathrm{NH_3}$) $\to$ **piramidal** ($\approx 107^\circ$).`,
              r`$2$ ligações + $2$ pares livres ($\mathrm{H_2O}$) $\to$ **angular** ($\approx 104{,}5^\circ$).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Hibridização e ligações sigma (σ) e pi (π)",
          text: r`$$\begin{array}{c|ccccc}\text{Regiões no centro}&2&3&4&5&6\\\hline\text{Hibridização}&sp&sp^2&sp^3&sp^3d&sp^3d^2\end{array}$$ Toda ligação simples é $1\,\sigma$; uma dupla tem $1\,\sigma + 1\,\pi$; uma tripla tem $1\,\sigma + 2\,\pi$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Geometria do PF₃ e ligações no HCN",
          open: true,
          statement: r`(a) Determine a geometria e a hibridização do trifluoreto de fósforo ($\mathrm{PF_3}$). (b) Conte as ligações $\sigma$ e $\pi$ e dê a hibridização do carbono no $\mathrm{HCN}$ ($\mathrm{H-C\equiv N}$).`,
          understand: r`Em (a), contamos os elétrons de valência do fósforo para descobrir quantas ligações e quantos pares livres existem ao redor dele. Em (b), olhamos quantas regiões cercam o carbono no $\mathrm{HCN}$ e decompomos a tripla ligação.`,
          steps: [
            r`**Analisando o $\mathrm{PF_3}$:** o $\mathrm{P}$ (grupo $15$) tem $5$ elétrons de valência. Usa $3$ para fazer ligações simples $\mathrm{P-F}$ e sobram $2$ elétrons, isto é, **$1$ par livre**. Total ao redor do $\mathrm{P}$: $3$ ligações $+$ $1$ par livre $= 4$ regiões $\implies$ hibridização **$sp^3$**. Como $1$ região é um par livre, a geometria molecular é **piramidal** ($<109{,}5^\circ$).`,
            r`**Analisando o $\mathrm{HCN}$ ($\mathrm{H-C\equiv N}$):** o carbono tem $1$ ligação simples ($\mathrm{C-H}$) e $1$ ligação tripla ($\mathrm{C\equiv N}$). Cada ligação múltipla conta como apenas $1$ região $\implies 2$ regiões ao redor do $\mathrm{C}$ $\implies$ hibridização **$sp$** (geometria linear, $180^\circ$).`,
            r`**Contando $\sigma$ e $\pi$ no $\mathrm{HCN}$:** a ligação simples $\mathrm{H-C}$ vale $1\,\sigma$; a tripla $\mathrm{C\equiv N}$ vale $1\,\sigma + 2\,\pi$. Total na molécula: **$2\,\sigma$ e $2\,\pi$**.`,
          ],
          answer: r`(a) Piramidal, $sp^3$; (b) $2\sigma + 2\pi$, carbono $sp$`,
          pitfalls: [
            r`Contar uma ligação tripla como $3$ regiões na VSEPR: não importa se é simples, dupla ou tripla, cada ligação entre dois átomos vale apenas **$1$ região** na hora de achar geometria e hibridização.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Tanto o $\mathrm{BF_3}$ quanto o $\mathrm{NH_3}$ têm $3$ átomos ligados ao átomo central. Por que o $\mathrm{BF_3}$ é trigonal plano e o $\mathrm{NH_3}$ é piramidal?`,
          options: [
            {
              label: r`Porque o flúor é maior que o hidrogênio`,
              feedback: r`O tamanho dos ligantes pode ajustar ângulos, mas não muda a geometria básica de plana para piramidal.`,
            },
            {
              label: r`Porque o nitrogênio tem $1$ par de elétrons livre que empurra as $3$ ligações $\mathrm{N-H}$ para baixo, enquanto o boro não tem pares livres`,
              correct: true,
              feedback: r`Exato! O boro ($3$ elétrons de valência) usa todos nas $3$ ligações ($3$ regiões $\to$ trigonal plana). O nitrogênio ($5$ elétrons) fica com $1$ par livre ($4$ regiões $\to$ piramidal).`,
            },
            {
              label: r`Porque o boro faz ligações duplas e o nitrogênio só simples`,
              feedback: r`No $\mathrm{BF_3}$ as ligações $\mathrm{B-F}$ são simples (o boro é exceção ao octeto com $6$ elétrons).`,
            },
          ],
        },
      ],
    },
    {
      id: "polaridade",
      title: "Polaridade",
      blocks: [
        {
          type: "text",
          text: r`Não confunda **ligação polar** com **molécula polar**! Uma ligação covalente é polar sempre que une átomos de eletronegatividades diferentes: o átomo mais eletronegativo puxa os elétrons para si e cria um pequeno vetor dipolo ($\mu$). Já a **polaridade da molécula** depende da **soma vetorial** de todos esses dipolos na geometria 3D.`,
        },
        {
          type: "intuition",
          title: "Cabo de guerra em 3D",
          text: r`Se duas pessoas com a mesma força puxam uma corda em sentidos opostos ($180^\circ$), a corda não sai do lugar: a resultante é zero! Com moléculas é igual: ligações muito polares podem **se cancelar** se a geometria for perfeitamente simétrica.`,
        },
        {
          type: "recipe",
          title: "Passo a passo para decidir a polaridade de uma molécula",
          steps: [
            r`**Veja se as ligações são polares:** há diferença de eletronegatividade entre os átomos ligados? (Ligações entre átomos iguais, como $\mathrm{O=O}$, têm dipolo zero).`,
            r`**Ache a geometria 3D (VSEPR):** conte ligações e pares livres no átomo central.`,
            r`**Faça a soma vetorial dos dipolos:** se não há pares livres no centro e **todos os ligantes são idênticos**, a simetria cancela os vetores ($\mu=0$, **apolar**). Se houver pares livres assimétricos ou ligantes diferentes, sobra vetor resultante (**polar**).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Ligação polar vs. molécula polar (CS₂, SiF₄ e NF₃)",
          open: true,
          statement: r`$\mathrm{CS_2}$, $\mathrm{SiF_4}$ e $\mathrm{NF_3}$ possuem ligações covalentes polares. Quais dessas moléculas são polares e quais são apolares?`,
          understand: r`Para decidir a polaridade de cada molécula, primeiro determinamos sua geometria VSEPR (contando pares livres no átomo central) e depois verificamos se os vetores dipolo se cancelam no espaço.`,
          steps: [
            r`**$\mathrm{CS_2}$ ($\mathrm{S=C=S}$):** o carbono tem $2$ regiões e $0$ par livre $\to$ geometria **linear** ($180^\circ$). Os dois dipolos $\mathrm{C\to S}$ têm mesma intensidade e sentidos opostos: **se cancelam** ($\mu_{\text{total}}=0$) $\implies$ **apolar**.`,
            r`**$\mathrm{SiF_4}$:** o silício (grupo $14$) tem $4$ ligações iguais e $0$ par livre $\to$ geometria **tetraédrica** perfeitamente simétrica. Os quatro dipolos $\mathrm{Si\to F}$ apontam para os vértices do tetraedro e **se cancelam** $\implies$ **apolar**.`,
            r`**$\mathrm{NF_3}$:** o nitrogênio (grupo $15$) tem $3$ ligações e **$1$ par livre** $\to$ geometria **piramidal**. Os três dipolos $\mathrm{N\to F}$ apontam todos para baixo da pirâmide e **não se cancelam** $\implies$ **polar**.`,
          ],
          answer: r`$\mathrm{CS_2}$ e $\mathrm{SiF_4}$ são apolares; $\mathrm{NF_3}$ é polar`,
          takeaway: r`Olhou para uma molécula e achou $1$ par livre assimétrico no átomo central (como $\mathrm{NF_3}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$ ou $\mathrm{SO_2}$)? A simetria quebrou: a molécula é polar!`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — SO₃ vs. PCl₃",
          open: false,
          statement: r`Por que o trióxido de enxofre ($\mathrm{SO_3}$) é apolar, enquanto o tricloreto de fósforo ($\mathrm{PCl_3}$) é polar?`,
          understand: r`As duas fórmulas têm $1$ átomo central ligado a $3$ átomos iguais. A diferença está na existência ou não de par livre no átomo central.`,
          steps: [
            r`**$\mathrm{SO_3}$:** o enxofre (grupo $16$, $6\,e^-$ de valência) usa todos os $6$ elétrons nas ligações com os $3$ oxigênios ($0$ par livre) $\to$ geometria **trigonal plana** ($120^\circ$). Os $3$ vetores iguais a $120^\circ$ se anulam $\implies$ **apolar**.`,
            r`**$\mathrm{PCl_3}$:** o fósforo (grupo $15$, $5\,e^-$ de valência) usa $3$ elétrons nas ligações $\mathrm{P-Cl}$ e fica com **$1$ par livre** $\to$ geometria **piramidal**. Os $3$ vetores não estão no mesmo plano e não se anulam $\implies$ **polar**.`,
          ],
          answer: r`$\mathrm{SO_3}$ é trigonal plano (apolar) e $\mathrm{PCl_3}$ é piramidal (polar)`,
        },
        {
          type: "warning",
          text: r`**Atalho seguro de prova:** se o átomo central **não tem pares livres** e **todos os ligantes ao redor são idênticos** ($\mathrm{CO_2}$, $\mathrm{BF_3}$, $\mathrm{CH_4}$, $\mathrm{CCl_4}$, $\mathrm{PCl_5}$, $\mathrm{SF_6}$), os dipolos se anulam e a molécula é **apolar**. Se tiver ligantes diferentes (como $\mathrm{CHCl_3}$) ou pares livres assimétricos ($\mathrm{H_2O}$, $\mathrm{NH_3}$, $\mathrm{SO_2}$), a molécula é **polar**. (Única exceção rara de par livre que cancela: geometrias simétricas como $\mathrm{XeF_4}$ quadrado plana).`,
        },
        {
          type: "checkpoint",
          question: r`Se trocarmos apenas um átomo de cloro do $\mathrm{CCl_4}$ (apolar) por um hidrogênio, formando o clorofórmio ($\mathrm{CHCl_3}$), o que acontece com a polaridade da molécula?`,
          options: [
            {
              label: r`Continua apolar, porque a geometria ainda é tetraédrica`,
              feedback: r`A geometria continua tetraédrica, mas os quatro puxões ao redor do carbono não são mais iguais ($\mathrm{C-H}$ é bem diferente de $\mathrm{C-Cl}$), então a soma vetorial deixa de dar zero.`,
            },
            {
              label: r`Passa a ser polar, porque os ligantes não são mais todos iguais e os dipolos não se cancelam`,
              correct: true,
              feedback: r`Perfeito! Sem simetria total nos ligantes, o vetor resultante aponta para o lado dos átomos de cloro, tornando o $\mathrm{CHCl_3}$ polar.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Que tipo de ligação há no $\mathrm{NaCl}$?`, r`Metal + não metal.`, [r`$\mathrm{Na}$ doa um elétron ao $\mathrm{Cl}$.`], r`Iônica`),
      ex(r`E no $\mathrm{H_2O}$?`, r`Não metais.`, [r`Pares compartilhados.`], r`Covalente (polar)`),
      ex(r`Que ligação mantém um fio de cobre?`, r`Metal puro.`, [r`Cátions num mar de elétrons.`], r`Metálica`),
      ex(r`Quantos elétrons de valência tem o nitrogênio?`, r`Grupo $15$.`, [r`$2s^2\,2p^3$.`], r`$5$`),
      ex(r`Fórmula do composto entre $\mathrm{Ca^{2+}}$ e $\mathrm{Cl^-}$.`, r`Cancele as cargas.`, [r`Dois $\mathrm{Cl^-}$ por $\mathrm{Ca^{2+}}$.`], r`$\mathrm{CaCl_2}$`),
    ],
    [
      ex(r`Geometria e polaridade do $\mathrm{CO_2}$.`, r`Duas regiões em volta do C.`, [r`Linear: os dipolos se cancelam.`], r`Linear, apolar`),
      ex(r`Geometria e polaridade do $\mathrm{H_2O}$.`, r`Quatro regiões, duas livres.`, [r`Angular, $\approx104{,}5^\circ$.`], r`Angular, polar`),
      ex(r`Geometria e polaridade do $\mathrm{NH_3}$.`, r`Quatro regiões, uma livre.`, [r`Piramidal.`], r`Piramidal, polar`),
      ex(r`Geometria e polaridade do $\mathrm{CH_4}$.`, r`Quatro regiões, nenhuma livre, ligantes iguais.`, [r`Tetraédrica, $109{,}5^\circ$.`], r`Tetraédrica, apolar`),
      ex(r`Geometria do $\mathrm{BF_3}$. Ele obedece ao octeto?`, r`Três regiões em volta do B.`, [r`Trigonal plana; o $\mathrm{B}$ fica com só $6$ elétrons.`], r`Trigonal plana, apolar; não obedece ao octeto`),
    ],
    [
      ex(r`Hibridização do carbono no $\mathrm{CH_4}$, $\mathrm{C_2H_4}$ e $\mathrm{C_2H_2}$.`, r`Conte as regiões de cada C.`, [r`$4$, $3$ e $2$ regiões.`], r`$sp^3$, $sp^2$ e $sp$`),
      ex(r`Quantas ligações $\sigma$ e $\pi$ tem o $\mathrm{C_2H_4}$? E o $\mathrm{C_2H_2}$?`, r`Dupla $=\sigma+\pi$; tripla $=\sigma+2\pi$.`, [r`$\mathrm{C_2H_4}$: $4$ C–H + $1$ C=C: $5\sigma$, $1\pi$.`, r`$\mathrm{C_2H_2}$: $2$ C–H + C≡C: $3\sigma$, $2\pi$.`], r`$5\sigma+1\pi$ e $3\sigma+2\pi$`),
      ex(r`Geometria e polaridade do $\mathrm{SO_2}$.`, r`O S tem um par livre.`, [r`Três regiões, uma livre: angular.`], r`Angular, polar`),
      ex(r`Fórmula do composto entre $\mathrm{Al^{3+}}$ e $\mathrm{O^{2-}}$.`, r`$2\cdot(+3)+3\cdot(-2)=0$.`, [r`Cruze as cargas.`], r`$\mathrm{Al_2O_3}$`),
      ex(r`O $\mathrm{CCl_4}$ tem ligações polares. A molécula é polar?`, r`Geometria tetraédrica simétrica.`, [r`Os quatro dipolos se cancelam.`], r`Apolar`),
    ],
    [
      ex(r`Geometria e hibridização do $\mathrm{SF_6}$.`, r`Seis regiões.`, [r`Octaedro; octeto expandido.`], r`Octaédrica, $sp^3d^2$`),
      ex(r`Geometria do $\mathrm{PCl_5}$.`, r`Cinco regiões, nenhuma livre.`, [r`Três no plano e duas axiais.`], r`Bipirâmide trigonal`),
      ex(r`Geometria do $\mathrm{XeF_4}$.`, r`Seis regiões: quatro ligações e dois pares livres.`, [r`Os pares livres ficam opostos.`], r`Quadrado plana`),
      ex(r`O ozônio ($\mathrm{O_3}$) tem uma ligação simples e uma dupla na estrutura de Lewis, mas as duas medem o mesmo. Por quê?`, r`Ressonância.`, [r`Há duas estruturas equivalentes; a real é uma média, com ligações intermediárias.`], r`Ressonância`),
      ex(r`Quem tem maior energia de rede: $\mathrm{NaCl}$ ou $\mathrm{MgO}$?`, r`Cargas dos íons.`, [r`$\mathrm{Mg^{2+}}$ e $\mathrm{O^{2-}}$ têm cargas duplas e são pequenos: atração muito maior.`], r`$\mathrm{MgO}$ (por isso funde a $\approx2800\,^\circ\mathrm{C}$)`),
    ],
  ],
  moreTopics: [],
};

export const interacoesIntermoleculares: Lesson = {
  slug: "interacoes-intermoleculares",
  title: "Interações Intermoleculares",
  summary: "Forças de London, dipolo-dipolo, ligação de hidrogênio e como elas explicam pontos de ebulição e solubilidade.",
  goals: [
    "Identificar as interações entre moléculas",
    "Comparar pontos de ebulição e pressões de vapor",
    "Prever solubilidade (semelhante dissolve semelhante)",
    "Explicar propriedades especiais da água",
  ],
  sections: [
    {
      id: "tipos",
      title: "Os tipos de interação",
      blocks: [
        {
          type: "text",
          text: r`Quando você ferve água na panela, a água vira vapor — ou seja, continua sendo $\mathrm{H_2O}$, não se transforma em hidrogênio e oxigênio! Isso mostra que há dois níveis bem diferentes de atração na matéria: as **ligações químicas** (intramoleculares, que mantêm os átomos presos *dentro* da molécula) e as **interações intermoleculares** (mais fracas, que mantêm uma molécula grudada na *vizinha*).`,
        },
        {
          type: "compare",
          title: "Ligação Química vs. Interação Intermolecular",
          left: {
            label: "Ligação química (dentro da molécula)",
            tone: "neutral",
            items: [
              r`Une átomos (covalente, iônica, metálica).`,
              r`Energia muito alta: só quebra em **reações químicas**.`,
              r`Define qual é a substância.`,
            ],
          },
          right: {
            label: "Interação intermolecular (entre moléculas)",
            tone: "good",
            items: [
              r`Atrai moléculas vizinhas umas às outras.`,
              r`Energia bem menor: quebra ao **derreter, ferver ou dissolver**.`,
              r`Define estado físico, ponto de ebulição e solubilidade.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Dipolo induzido (Forças de London):** existe em **todas** as moléculas e é a única interação entre moléculas **apolares** ($\mathrm{CH_4}$, $\mathrm{I_2}$, $\mathrm{CCl_4}$). Surge de desequilíbrios passageiros na nuvem de elétrons e fica **mais forte** quanto maiores forem a **massa** (nuvem eletrônica maior) e a **área de contato** da molécula.`,
            r`**Dipolo-dipolo (dipolo permanente):** acontece entre moléculas **polares** ($\mathrm{HCl}$, $\mathrm{H_2S}$, acetona). O lado $\delta^+$ de uma molécula atrai o lado $\delta^-$ da vizinha.`,
            r`**Ligação de hidrogênio:** é um caso extremo e muito forte de dipolo-dipolo, que só ocorre quando o $\mathrm{H}$ está ligado **diretamente** a $\mathrm{F}$, $\mathrm{O}$ ou $\mathrm{N}$ ($\mathrm{H_2O}$, $\mathrm{NH_3}$, $\mathrm{HF}$, álcoois). Como $\mathrm{F}$, $\mathrm{O}$ e $\mathrm{N}$ são pequenos e muito eletronegativos, deixam o $\mathrm{H}$ quase "desencapado" com carga positiva bem concentrada.`,
            r`**Íon-dipolo:** atração entre um íon ($\mathrm{Na^+}$ ou $\mathrm{Cl^-}$) e moléculas polares ($\mathrm{H_2O}$). É a interação responsável por dissolver sais na água.`,
          ],
        },
        {
          type: "formula",
          title: "Ordem de força (para moléculas de tamanho parecido)",
          text: r`$$\text{London} < \text{Dipolo-dipolo} < \text{Ligação de hidrogênio} < \text{Íon-dipolo}$$`,
        },
        {
          type: "recipe",
          title: "Como identificar a interação predominante em 3 passos",
          steps: [
            r`**Há íons misturados com moléculas polares** (ex.: sal dissolvido em água)? A interação principal é **íon-dipolo**.`,
            r`**A substância é pura e a molécula é apolar** (simétrica, como $\mathrm{CO_2}$, $\mathrm{CH_4}$ ou $\mathrm{Br_2}$)? Só existem **forças de London** (dipolo induzido).`,
            r`**A molécula é polar?** Procure $\mathrm{H}$ ligado **diretamente** a $\mathrm{F}$, $\mathrm{O}$ ou $\mathrm{N}$. Se existir $\to$ **ligação de hidrogênio**; se não existir $\to$ **dipolo-dipolo**.`,
          ],
        },
        {
          type: "warning",
          text: r`Ter $\mathrm{H}$ e $\mathrm{O}$ na mesma fórmula **não garante** ligação de hidrogênio! No éter dimetílico ($\mathrm{CH_3-O-CH_3}$), todos os hidrogênios estão ligados ao carbono ($\mathrm{C-H}$), e não ao oxigênio. Logo, moléculas puras de éter fazem apenas **dipolo-dipolo**, enquanto o etanol ($\mathrm{CH_3CH_2-OH}$) tem grupo $\mathrm{O-H}$ e faz **ligação de hidrogênio**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Classificando a interação predominante",
          open: true,
          statement: r`Indique a interação intermolecular predominante em: (a) $\mathrm{Br_2}$ líquido; (b) $\mathrm{H_2S}$ líquido; (c) $\mathrm{NH_3}$ líquida; (d) $\mathrm{KBr}$ dissolvido em água.`,
          understand: r`Aplicamos o roteiro de 3 passos: primeiro verificamos se há íons em mistura; depois, para substâncias puras, checamos a polaridade e se existe $\mathrm{H}$ ligado diretamente a $\mathrm{F}$, $\mathrm{O}$ ou $\mathrm{N}$.`,
          steps: [
            r`**$\mathrm{Br_2}$:** ligação entre dois átomos iguais $\implies$ molécula **apolar** $\implies$ apenas **forças de London**.`,
            r`**$\mathrm{H_2S}$:** o enxofre tem $2$ pares livres (geometria angular), então a molécula é **polar**. Como o $\mathrm{H}$ está ligado ao $\mathrm{S}$ (e não a $\mathrm{F}$, $\mathrm{O}$ ou $\mathrm{N}$), domina a interação **dipolo-dipolo**.`,
            r`**$\mathrm{NH_3}$:** molécula **polar** com $\mathrm{H}$ ligado diretamente ao nitrogênio ($\mathrm{N-H}$) $\implies$ **ligação de hidrogênio**.`,
            r`**$\mathrm{KBr}$ em água:** o sal libera íons $\mathrm{K^+}$ e $\mathrm{Br^-}$, que interagem com os dipolos das moléculas de $\mathrm{H_2O}$ $\implies$ **íon-dipolo**.`,
          ],
          answer: r`(a) London; (b) dipolo-dipolo; (c) ligação de hidrogênio; (d) íon-dipolo`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a interação intermolecular predominante entre moléculas de etanol ($\mathrm{CH_3CH_2OH}$) puro?`,
          options: [
            {
              label: r`Forças de London apenas`,
              feedback: r`Toda molécula tem forças de London, mas o etanol é polar e possui um grupo $\mathrm{O-H}$, então há uma interação muito mais forte dominando.`,
            },
            {
              label: r`Ligação de hidrogênio`,
              correct: true,
              feedback: r`Correto! O etanol tem $\mathrm{H}$ ligado diretamente ao oxigênio ($\mathrm{O-H}$), formando ligações de hidrogênio intensas entre suas moléculas.`,
            },
            {
              label: r`Íon-dipolo`,
              feedback: r`Íon-dipolo precisa de um **íon** (como $\mathrm{Na^+}$), e o etanol é uma substância molecular neutra.`,
            },
          ],
        },
      ],
    },
    {
      id: "consequencias",
      title: "Consequências",
      blocks: [
        {
          type: "text",
          text: r`Tudo o que você observa no dia a dia — por que a água ferve a $100\,^\circ\mathrm{C}$, por que a acetona evapora tão rápido na mão, por que óleo e água não se misturam e até por que o gelo boia — é consequência direta da força dessas interações entre as moléculas:`,
        },
        {
          type: "list",
          items: [
            r`**Ponto de ebulição (PE):** interações mais fortes exigem mais energia para separar as moléculas, logo **elevam o PE**. A água ($\mathrm{H_2O}$, $18\ \text{g/mol}$) ferve a $100\,^\circ\mathrm{C}$ graças às ligações de hidrogênio, enquanto o $\mathrm{H_2S}$ ($34\ \text{g/mol}$, bem mais pesado!) ferve a $-60\,^\circ\mathrm{C}$ por fazer só dipolo-dipolo.`,
            r`**Pressão de vapor (evaporação):** interações mais fortes seguram o líquido, deixando a pressão de vapor **menor** (evapora menos). A acetona tem interações mais fracas que a água, por isso tem maior pressão de vapor e seca bem mais rápido.`,
            r`**Forma da molécula (área de contato):** entre isômeros apolares, cadeias **lineares** encostam mais nas vizinhas do que cadeias **ramificadas** (mais arredondadas): o $n$-pentano ferve acima do neopentano.`,
            r`**Solubilidade ("semelhante dissolve semelhante"):** substâncias com interações parecidas se misturam porque as novas atrações compensam as antigas. Polar/ligação de H dissolve em polar (etanol em água); apolar dissolve em apolar ($\mathrm{I_2}$ em $\mathrm{CCl_4}$).`,
            r`**Água especial:** as ligações de hidrogênio dão à água alta **tensão superficial** (insetos andam sobre ela) e fazem o **gelo boiar** (no estado sólido, as ligações de H organizam uma rede aberta com mais espaço vazio, deixando o gelo menos denso que a água líquida).`,
          ],
        },
        {
          type: "compare",
          title: "Quando as interações ficam mais fortes: o que sobe e o que desce?",
          left: {
            label: "Propriedades que SOBEM",
            tone: "good",
            items: [
              r`**Ponto de fusão e ponto de ebulição:** precisa de mais calor para separar as moléculas.`,
              r`**Viscosidade e tensão superficial:** as moléculas ficam mais "grudadas" umas nas outras.`,
            ],
          },
          right: {
            label: "Propriedades que DESCEM",
            tone: "neutral",
            items: [
              r`**Pressão de vapor:** menos moléculas conseguem escapar do líquido para o gás.`,
              r`**Volatilidade (velocidade de evaporação):** o líquido evapora mais devagar.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Como o sabão limpa gordura se água e óleo não se misturam?",
          text: r`As moléculas de sabão e detergente são "duas caras": têm uma **cabeça polar/iônica** (que adora água) e uma **cauda carbônica apolar** (que adora gordura). Na água, várias moléculas de sabão cercam a gotinha de gordura com as caudas para dentro e as cabeças para fora, formando **micelas** que são levadas embora pela água.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Mesmo peso, pontos de ebulição muito diferentes",
          open: true,
          statement: r`Propano ($\mathrm{CH_3CH_2CH_3}$, $44\ \text{g/mol}$), etanal ($\mathrm{CH_3CHO}$, $44\ \text{g/mol}$) e etanol ($\mathrm{CH_3CH_2OH}$, $46\ \text{g/mol}$) têm massas molares quase idênticas. Ordene-os em ordem crescente de ponto de ebulição e explique por quê.`,
          understand: r`Como os três têm massas quase iguais, o tamanho da nuvem eletrônica (forças de London) é parecido. Quem decide a ordem é o **tipo** de interação intermolecular que cada molécula consegue fazer.`,
          steps: [
            r`**Propano ($\mathrm{CH_3CH_2CH_3}$):** formado só por $\mathrm{C}$ e $\mathrm{H}$ $\implies$ molécula praticamente **apolar** $\implies$ só faz **forças de London** (interação mais fraca, PE $= -42\,^\circ\mathrm{C}$).`,
            r`**Etanal ($\mathrm{CH_3CHO}$):** o grupo $\mathrm{C=O}$ torna a molécula **polar**, mas não há $\mathrm{H}$ ligado ao oxigênio (todos os $\mathrm{H}$ estão nos carbonos) $\implies$ faz **dipolo-dipolo** (PE $= 20\,^\circ\mathrm{C}$).`,
            r`**Etanol ($\mathrm{CH_3CH_2OH}$):** possui o grupo **$\mathrm{O-H}$**, permitindo **ligações de hidrogênio** intensas entre as moléculas $\implies$ exige muito mais energia para ferver (PE $= 78\,^\circ\mathrm{C}$).`,
          ],
          answer: r`Propano ($-42\,^\circ\mathrm{C}$) $<$ etanal ($20\,^\circ\mathrm{C}$) $<$ etanol ($78\,^\circ\mathrm{C}$)`,
          pitfalls: [
            r`Achar que o etanal ($\mathrm{CH_3CHO}$) faz ligação de hidrogênio só porque tem $\mathrm{O}$ e $\mathrm{H}$ na fórmula: o $\mathrm{H}$ precisa estar ligado **diretamente** ao $\mathrm{O}$, como em $\mathrm{O-H}$.`,
            r`Achar que ligações de hidrogênio **intramoleculares** (dentro da mesma molécula, como no $o$-nitrofenol) aumentam o ponto de ebulição: na verdade elas *diminuem*, porque a molécula se "abraça" por dentro e sobra menos atração para as vizinhas!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Propan-1-ol ($\mathrm{CH_3CH_2CH_2OH}$, PE $= 97\,^\circ\mathrm{C}$) e metoxietano ($\mathrm{CH_3OCH_2CH_3}$, PE $= 7\,^\circ\mathrm{C}$) têm exatamente a mesma fórmula molecular ($\mathrm{C_3H_8O}$) e a mesma massa molar. Quem tem **maior pressão de vapor** a $25\,^\circ\mathrm{C}$?`,
          options: [
            {
              label: r`O propan-1-ol, porque suas ligações de hidrogênio seguram mais vapor`,
              feedback: r`Cuidado com o sentido inverso! Interações mais fortes seguram o líquido e **diminuem** a quantidade de moléculas que escapam para o vapor.`,
            },
            {
              label: r`O metoxietano, porque faz interações mais fracas e evapora muito mais fácil`,
              correct: true,
              feedback: r`Exato! Sem ligações de hidrogênio, o metoxietano tem interações mais fracas (PE bem menor), logo evapora com facilidade e tem pressão de vapor bem maior.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Que interação há entre moléculas de $\mathrm{CH_4}$?`, r`Apolar.`, [r`Só dipolo induzido.`], r`London`),
      ex(r`E entre moléculas de $\mathrm{HCl}$?`, r`Polar, sem H ligado a F, O ou N.`, [r`Dipolo permanente.`], r`Dipolo-dipolo (além de London)`),
      ex(r`E entre moléculas de água?`, r`H ligado a O.`, [r`Ligação de hidrogênio.`], r`Ligação de hidrogênio`),
      ex(r`Quando existe ligação de hidrogênio?`, r`Três elementos.`, [r`H ligado a átomo pequeno e muito eletronegativo.`], r`H ligado a $\mathrm{F}$, $\mathrm{O}$ ou $\mathrm{N}$`),
      ex(r`Que interação dissolve o $\mathrm{NaCl}$ na água?`, r`Íons e moléculas polares.`, [r`Os íons são cercados pelas moléculas de água.`], r`Íon-dipolo`),
    ],
    [
      ex(r`Por que a água ferve a $100\,^\circ\mathrm{C}$ e o $\mathrm{H_2S}$ a $-60\,^\circ\mathrm{C}$?`, r`Qual faz ligação de hidrogênio?`, [r`Só a água tem H ligado a O.`], r`Ligações de hidrogênio na água`),
      ex(r`Ordene pelo ponto de ebulição: $\mathrm{F_2}$, $\mathrm{Cl_2}$, $\mathrm{Br_2}$, $\mathrm{I_2}$.`, r`Apolares: London cresce com o tamanho.`, [r`Massa crescente.`], r`$\mathrm{F_2<Cl_2<Br_2<I_2}$`),
      ex(r`$n$-pentano ou neopentano (mesma fórmula): qual ferve mais alto?`, r`Área de contato.`, [r`A cadeia linear encosta mais nas vizinhas.`], r`$n$-pentano`),
      ex(r`Etanol se mistura com água; hexano não. Por quê?`, r`Semelhante dissolve semelhante.`, [r`O etanol faz ligação de hidrogênio com a água; o hexano é apolar.`], r`Polaridade e ligação de hidrogênio`),
      ex(r`O que diz a regra "semelhante dissolve semelhante"?`, r`Polaridade.`, [r`Substâncias com interações parecidas se misturam.`], r`Polar dissolve polar; apolar dissolve apolar`),
    ],
    [
      ex(r`Ordene pelo ponto de ebulição: $\mathrm{HF}$, $\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HI}$.`, r`O $\mathrm{HF}$ é especial.`, [r`$\mathrm{HCl<HBr<HI}$ por London; o $\mathrm{HF}$ tem ligação de hidrogênio.`], r`$\mathrm{HCl<HBr<HI<HF}$`),
      ex(r`Por que o gelo boia na água?`, r`Arranjo das ligações de hidrogênio.`, [r`No gelo, as ligações de hidrogênio formam uma rede aberta, com mais espaço vazio.`], r`O gelo é menos denso que a água líquida`),
      ex(r`Etanol ($78\,^\circ\mathrm{C}$) e éter dimetílico ($-24\,^\circ\mathrm{C}$) têm a mesma fórmula. Por que a diferença?`, r`Quem tem O–H?`, [r`Só o etanol tem H ligado a O.`], r`Ligação de hidrogênio no etanol`),
      ex(r`Por que a água tem tensão superficial alta (insetos andam sobre ela)?`, r`Atrações na superfície.`, [r`As moléculas da superfície são puxadas para dentro pelas ligações de hidrogênio.`], r`Ligações de hidrogênio fortes`),
      ex(r`Quem tem maior pressão de vapor a $25\,^\circ\mathrm{C}$: acetona ou água?`, r`Interações mais fracas evaporam mais.`, [r`A acetona não faz ligação de hidrogênio entre si.`], r`Acetona`),
    ],
    [
      ex(r`Por que o iodo ($\mathrm{I_2}$) dissolve no $\mathrm{CCl_4}$ mas pouco na água?`, r`Polaridade.`, [r`$\mathrm{I_2}$ e $\mathrm{CCl_4}$ são apolares; a água prefere interagir consigo mesma.`], r`Semelhante dissolve semelhante`),
      ex(r`Butan-1-ol e pentano têm massas parecidas. Qual ferve mais alto?`, r`O–H.`, [r`O butanol faz ligação de hidrogênio.`], r`Butan-1-ol`),
      ex(r`Como um sabão remove gordura?`, r`Duas pontas diferentes.`, [r`A cadeia apolar se prende à gordura e a ponta polar fica na água, formando micelas.`], r`Formando micelas`),
      ex(r`Ordene pelo ponto de ebulição: propano, etanol, água, $\mathrm{NaCl}$.`, r`Do mais fraco ao iônico.`, [r`London $<$ ligação H (etanol) $<$ ligação H mais extensa (água) $<$ ligação iônica.`], r`Propano $<$ etanol $<$ água $<$ $\mathrm{NaCl}$`),
      ex(r`Por que o $o$-nitrofenol ferve abaixo do $p$-nitrofenol?`, r`Ligação de hidrogênio dentro da molécula.`, [r`No isômero orto, o O–H se liga ao grupo nitro da própria molécula (intramolecular) e sobra pouca ligação entre moléculas.`], r`Ligação de hidrogênio intramolecular no orto`),
    ],
  ],
  moreTopics: [],
};

export const estequiometria: Lesson = {
  slug: "estequiometria",
  title: "Estequiometria",
  summary: "Mol, massa molar, balanceamento, reagente limitante, rendimento, pureza e fórmulas.",
  goals: [
    "Converter entre massa, mol, número de partículas e volume de gás",
    "Balancear equações",
    "Fazer cálculos com reagente limitante, rendimento e pureza",
    "Achar fórmula mínima e molecular",
  ],
  sections: [
    {
      id: "mol",
      title: "O mol",
      blocks: [
        {
          type: "text",
          text: r`Átomos e moléculas são pequenos demais para serem pesados um a um numa balança. Por isso a química usa uma unidade de contagem própria, igual a "dúzia" ($12$) ou "cento" ($100$): o **mol**. Um mol é um pacote com exatamente $6{,}02\times 10^{23}$ entidades (constante de Avogadro).`,
        },
        {
          type: "intuition",
          title: "Por que esse número estranho (6,02 × 10²³)?",
          text: r`Ele foi escolhido de propósito para ligar o mundo microscópico à balança do laboratório: se uma molécula de água tem massa $18\ \text{u}$, então **$1\ \text{mol}$ de moléculas de água pesa exatamente $18\ \text{g}$**. Essa massa de $1\ \text{mol}$ é a **massa molar ($M$)**, medida em $\text{g/mol}$.`,
        },
        {
          type: "formula",
          title: "As conversões fundamentais do mol",
          text: r`$$1\ \text{mol} = 6{,}02\times 10^{23}\ \text{partículas} \qquad\qquad n = \frac{m}{M}$$ **Para gases:** nas **CNTP** ($0\,^\circ\mathrm{C}$ e $1\ \text{atm}$), $1\ \text{mol}$ de qualquer gás ideal ocupa **$22{,}4\ \text{L}$**. Fora das CNTP, usamos Clapeyron: $$PV = nRT$$ com $R = 0{,}082\ \text{atm}\cdot\text{L}/(\text{mol}\cdot\text{K})$ e temperatura **$T$ sempre em Kelvin** ($T_{\text{K}} = T_{^\circ\mathrm{C}} + 273$).`,
        },
        {
          type: "compare",
          title: "Volume de gás: quando usar 22,4 L/mol vs. PV = nRT",
          left: {
            label: "Atalho 22,4 L/mol (só nas CNTP)",
            tone: "good",
            items: [
              r`Exige exatamente $T = 0\,^\circ\mathrm{C}\ (273\ \text{K})$ e $P = 1\ \text{atm}$.`,
              r`Basta multiplicar os mols por $22{,}4\ \text{L}$: $V = 22{,}4\cdot n$.`,
            ],
          },
          right: {
            label: "Equação de Clapeyron (qualquer T e P)",
            tone: "neutral",
            items: [
              r`Obrigatória em qualquer temperatura diferente de $0\,^\circ\mathrm{C}$ (ex.: $25\,^\circ\mathrm{C}$ ou $27\,^\circ\mathrm{C}$) ou pressão $\ne 1\ \text{atm}$.`,
              r`Converta sempre Celsius para Kelvin ($+273$) antes de jogar em $PV = nRT$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Mols, moléculas e volume de gás fora das CNTP",
          open: true,
          statement: r`(a) Quantos mols e quantas moléculas há em $88\ \text{g}$ de $\mathrm{CO_2}$? ($\mathrm{C}=12$, $\mathrm{O}=16$). (b) Qual o volume ocupado por $1{,}5\ \text{mol}$ de um gás ideal a $27\,^\circ\mathrm{C}$ e $2\ \text{atm}$?`,
          understand: r`Em (a), calculamos a massa molar do $\mathrm{CO_2}$, dividimos a massa dada por $M$ para achar os mols e multiplicamos por $6{,}02\times 10^{23}$. Em (b), como a temperatura não é $0\,^\circ\mathrm{C}$, passamos para Kelvin e aplicamos $PV = nRT$.`,
          steps: [
            r`**Massa molar e mols de $\mathrm{CO_2}$:** $$M(\mathrm{CO_2}) = 12 + 2\cdot 16 = 44\ \text{g/mol} \implies n = \frac{m}{M} = \frac{88}{44} = 2\ \text{mol}.$$`,
            r`**Número de moléculas:** multiplicando pela constante de Avogadro: $$N = 2 \cdot 6{,}02\times 10^{23} = 1{,}204\times 10^{24}\ \text{moléculas}.$$`,
            r`**Volume do gás a $27\,^\circ\mathrm{C}$ e $2\ \text{atm}$:** primeiro convertemos a temperatura para Kelvin: $T = 27 + 273 = 300\ \text{K}$. Isolando $V$ em $PV = nRT$: $$V = \frac{nRT}{P} = \frac{1{,}5 \cdot 0{,}082 \cdot 300}{2} = \frac{36{,}9}{2} = 18{,}45\ \text{L}.$$`,
          ],
          answer: r`(a) $2\ \text{mol}$ ($1{,}204\times 10^{24}$ moléculas); (b) $18{,}45\ \text{L}$`,
          pitfalls: [
            r`Usar $22{,}4\ \text{L/mol}$ quando a temperatura está em $27\,^\circ\mathrm{C}$ ou $300\ \text{K}$: $22{,}4\ \text{L/mol}$ só vale exatamente nas CNTP ($273\ \text{K}$ e $1\ \text{atm}$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para calcular o volume de um gás a $27\,^\circ\mathrm{C}$ e $1\ \text{atm}$ usando $PV=nRT$ com $R=0{,}082\ \text{atm}\cdot\text{L}/(\text{mol}\cdot\text{K})$, que valor você deve colocar em $T$?`,
          options: [
            {
              label: r`$27$`,
              feedback: r`Cuidado! A unidade de $R$ tem Kelvin ($\text{K}$). Se você usar Celsius direto, a conta erra por mais de $10$ vezes.`,
            },
            {
              label: r`$300\ \text{K}$`,
              correct: true,
              feedback: r`Exato! Somamos $273$ para passar de Celsius para Kelvin: $T = 27 + 273 = 300\ \text{K}$.`,
            },
            {
              label: r`$273\ \text{K}$`,
              feedback: r`$273\ \text{K}$ corresponde a $0\,^\circ\mathrm{C}$ (CNTP). Para $27\,^\circ\mathrm{C}$, somamos $27 + 273 = 300\ \text{K}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "calculos",
      title: "Cálculo estequiométrico",
      blocks: [
        {
          type: "text",
          text: r`Numa equação química balanceada, os coeficientes na frente das fórmulas medem **proporções em mols** (ou em número de moléculas), e **nunca em gramas** — afinal, $1\ \text{mol}$ de $\mathrm{H_2}$ pesa $2\ \text{g}$, enquanto $1\ \text{mol}$ de $\mathrm{O_2}$ pesa $32\ \text{g}$. Por isso, o mol é a ponte obrigatória entre reagentes e produtos.`,
        },
        {
          type: "recipe",
          title: "Roteiro universal de estequiometria (em 4 passos)",
          steps: [
            r`**Balanceie a equação:** os coeficientes dão a proporção em mols. (Em combustões de hidrocarbonetos/álcoois, siga a ordem **C $\to$ H $\to$ O**).`,
            r`**Passe o dado para mols:** se houver informação de **pureza** da amostra reagente, aplique a porcentagem de pureza *antes* de calcular os mols (impureza não reage).`,
            r`**Use a proporção em mols:** monte a regra de três com os coeficientes. Se o problema der quantidades de *dois* reagentes, descubra primeiro quem é o **reagente limitante**.`,
            r`**Converta para a unidade pedida** (g, L, partículas). Se o problema falar em **rendimento**, aplique-o no produto calculado no final.`,
          ],
        },
        {
          type: "compare",
          title: "Pureza vs. Rendimento: onde aplicar cada porcentagem?",
          left: {
            label: "Pureza (no REAGENTE — no início)",
            tone: "neutral",
            items: [
              r`A amostra tem sujeira/inertes que não reagem.`,
              r`Multiplique a massa da amostra pela pureza **antes** de transformar em mols.`,
              r`Ex.: $200\ \text{g}$ com $80\%$ de pureza $\implies$ só $160\ \text{g}$ reagem.`,
            ],
          },
          right: {
            label: "Rendimento (no PRODUTO — no fim)",
            tone: "good",
            items: [
              r`A reação não converte $100\%$ por perdas ou reações paralelas.`,
              r`$\text{Rendimento} = \dfrac{\text{obtido}}{\text{teórico}} \times 100\%$.`,
              r`Calcule o produto teórico ($100\%$) e só então multiplique pelo rendimento.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Armadilha do reagente limitante:** o reagente limitante **nem sempre** é o que tem menor massa ou menos mols! É aquele que **acaba primeiro na proporção da equação**. Regra infalível: passe os dois reagentes para mols e divida cada um pelo respectivo coeficiente da equação — o **menor quociente** indica o limitante.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Limitante e rendimento na queima do magnésio",
          open: true,
          statement: r`Reagem $72\ \text{g}$ de $\mathrm{Mg}$ ($M=24$) com $32\ \text{g}$ de $\mathrm{O_2}$ ($M=32$) segundo $2\mathrm{Mg} + \mathrm{O_2} \rightarrow 2\mathrm{MgO}$ ($M(\mathrm{MgO})=40$). Qual é o reagente limitante? Se forem obtidos $68\ \text{g}$ de $\mathrm{MgO}$, qual foi o rendimento?`,
          understand: r`Como temos massas dos dois reagentes, primeiro passamos ambos para mols e descobrimos quem acaba antes na proporção $2:1$. Depois calculamos o $\mathrm{MgO}$ teórico usando apenas o limitante e comparamos com os $68\ \text{g}$ obtidos.`,
          steps: [
            r`**Passe os reagentes para mols:** $$n(\mathrm{Mg}) = \frac{72}{24} = 3\ \text{mol}, \qquad n(\mathrm{O_2}) = \frac{32}{32} = 1\ \text{mol}.$$`,
            r`**Ache o limitante pela proporção $2\ \mathrm{Mg} : 1\ \mathrm{O_2}$:** dividindo os mols pelos coeficientes da equação, temos $\mathrm{Mg}\to \frac{3}{2}=1{,}5$ e $\mathrm{O_2}\to \frac{1}{1}=1{,}0$. O menor quociente é o do **$\mathrm{O_2}$**, logo **$\mathrm{O_2}$ é o limitante** (consome $2\ \text{mol}$ de $\mathrm{Mg}$ e sobra $1\ \text{mol}$ de $\mathrm{Mg}$ em excesso).`,
            r`**Calcule o $\mathrm{MgO}$ teórico a partir do limitante:** $1\ \text{mol}$ de $\mathrm{O_2}$ forma $2\ \text{mol}$ de $\mathrm{MgO}$. Em gramas: $$m_{\text{teórico}} = 2 \cdot 40 = 80\ \text{g}.$$`,
            r`**Calcule o rendimento:** $$\text{Rendimento} = \frac{68}{80} \times 100\% = 85\%.$$`,
          ],
          answer: r`Limitante: $\mathrm{O_2}$; rendimento: $85\%$`,
          takeaway: r`Depois de descobrir quem é o limitante, esqueça completamente o reagente em excesso na hora de calcular quanto produto se forma.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Cálculo com pureza de reagente",
          open: false,
          statement: r`Uma amostra de $210\ \text{g}$ de magnesita com $80\%$ de pureza em $\mathrm{MgCO_3}$ ($M=84\ \text{g/mol}$) sofre decomposição térmica: $\mathrm{MgCO_3} \rightarrow \mathrm{MgO} + \mathrm{CO_2}$. Qual massa de $\mathrm{CO_2}$ ($M=44\ \text{g/mol}$) é liberada?`,
          understand: r`Os $20\%$ de impureza são inertes e não produzem gás. Primeiro calculamos a massa pura de $\mathrm{MgCO_3}$, passamos para mols e usamos a proporção $1:1$.`,
          steps: [
            r`**Aplique a pureza no reagente:** $m_{\text{pura}}(\mathrm{MgCO_3}) = 210 \cdot 0{,}80 = 168\ \text{g}$.`,
            r`**Passe para mols e use a proporção $1:1$:** $$n(\mathrm{MgCO_3}) = \frac{168}{84} = 2\ \text{mol} \implies n(\mathrm{CO_2}) = 2\ \text{mol}.$$`,
            r`**Converta para gramas:** $m(\mathrm{CO_2}) = 2 \cdot 44 = 88\ \text{g}$.`,
          ],
          answer: r`$88\ \text{g}$ de $\mathrm{CO_2}$`,
        },
        {
          type: "checkpoint",
          question: r`Numa reação com $200\ \text{g}$ de calcário contendo $80\%$ de pureza em $\mathrm{CaCO_3}$, qual massa você deve converter em mols para calcular os produtos?`,
          options: [
            {
              label: r`$200\ \text{g}$, e depois multiplico o produto final por $0{,}80$`,
              feedback: r`Embora na matemática simples pareça igual se houver só um reagente, conceitualmente está errado e quebra se houver limitante: a impureza nem entra na reação!`,
            },
            {
              label: r`$160\ \text{g}$, porque apenas os $80\%$ puros de $\mathrm{CaCO_3}$ participam da reação`,
              correct: true,
              feedback: r`Isso mesmo! $200 \times 0{,}80 = 160\ \text{g}$ de $\mathrm{CaCO_3}$ real; os outros $40\ \text{g}$ são impurezas inertes.`,
            },
          ],
        },
      ],
    },
    {
      id: "formulas",
      title: "Fórmula mínima e molecular",
      blocks: [
        {
          type: "text",
          text: r`Quando um laboratório analisa uma substância desconhecida, o primeiro dado que sai é a porcentagem em massa de cada elemento. A partir dela encontramos a **fórmula mínima** (a menor proporção inteira entre os átomos, ex.: $\mathrm{CH_2O}$) e, com a massa molar real do composto, descobrimos a **fórmula molecular** (a quantidade real de átomos na molécula, ex.: $\mathrm{C_6H_{12}O_6}$).`,
        },
        {
          type: "recipe",
          title: "Como achar fórmula mínima e fórmula molecular",
          steps: [
            r`**Suponha $100\ \text{g}$ de amostra:** assim cada porcentagem vira diretamente massa em gramas.`,
            r`**Converta cada massa em mols:** divida a massa de cada elemento pela sua massa atômica ($n = m/M$).`,
            r`**Divida todos os mols pelo menor valor encontrado:** isso dá a proporção entre os átomos. Se algum resultado terminar em decimal conhecido (ex.: $1{,}5$ ou $1{,}33$), **não arredonde** — multiplique todos os índices por $2$ ou $3$ para virarem inteiros. Essa é a **fórmula mínima**.`,
            r`**Passe para a fórmula molecular:** calcule o fator inteiro $k = \dfrac{M_{\text{molecular}}}{M_{\text{mínima}}}$ e multiplique os índices da fórmula mínima por $k$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Fórmula mínima e molecular do butano",
          open: true,
          statement: r`Um hidrocarboneto gasoso possui $82{,}76\%$ de $\mathrm{C}$ e $17{,}24\%$ de $\mathrm{H}$ em massa, com massa molar $M=58\ \text{g/mol}$. Determine sua fórmula mínima e sua fórmula molecular. ($\mathrm{C}=12$, $\mathrm{H}=1$)`,
          understand: r`Assumindo $100\ \text{g}$ do composto, transformamos as porcentagens em massas, dividimos pela massa atômica para achar mols e dividimos pelo menor resultado. Se surgir um decimal como $2{,}5$, multiplicamos todos os índices por $2$ antes de passar à fórmula molecular.`,
          steps: [
            r`**Em $100\ \text{g}$, passe para mols:** $$n_{\mathrm{C}} = \frac{82{,}76}{12} \approx 6{,}90\ \text{mol}, \qquad n_{\mathrm{H}} = \frac{17{,}24}{1} = 17{,}24\ \text{mol}.$$`,
            r`**Divida pelo menor valor ($6{,}90$):** $$\mathrm{C}: \frac{6{,}90}{6{,}90} = 1, \qquad \mathrm{H}: \frac{17{,}24}{6{,}90} = 2{,}50.$$`,
            r`**Transforme em inteiros:** como apareceu $2{,}50$, **não arredonde**! Multiplicando ambos os índices por $2$, temos $1\times 2 = 2$ e $2{,}5\times 2 = 5$. Logo, a **fórmula mínima** é $\mathrm{C_2H_5}$.`,
            r`**Ache a fórmula molecular:** a massa da fórmula mínima é $M(\mathrm{C_2H_5}) = 2\cdot 12 + 5\cdot 1 = 29\ \text{g/mol}$. Dividindo a massa molar real por ela: $$k = \frac{58}{29} = 2 \implies (\mathrm{C_2H_5})_2 = \mathrm{C_4H_{10}}.$$`,
          ],
          answer: r`Fórmula mínima: $\mathrm{C_2H_5}$; fórmula molecular: $\mathrm{C_4H_{10}}$`,
          pitfalls: [
            r`Se a divisão pelo menor mol der $1$ para $2{,}5$ (ou $1$ para $1{,}5$), **nunca** arredonde! Multiplique todos os índices por $2$ (ou por $3$, se terminar em $0{,}33$ ou $0{,}67$, como $1{,}33$ ou $1{,}67$) para preservar a proporção exata.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Massa molar da água. ($\mathrm{H}=1$, $\mathrm{O}=16$)`, r`$2\cdot1+16$.`, [r`$18$.`], r`$18$ g/mol`),
      ex(r`Quantos mols há em $36$ g de água?`, r`$n=\frac mM$.`, [r`$\frac{36}{18}$.`], r`$2$ mol`),
      ex(r`Quantas moléculas há em $1$ mol?`, r`Constante de Avogadro.`, [r`$6{,}02\times10^{23}$.`], r`$6{,}02\times10^{23}$`),
      ex(r`Balanceie: $\mathrm{H_2+O_2\rightarrow H_2O}$.`, r`Iguale os oxigênios.`, [r`$2\mathrm{H_2}+\mathrm{O_2}\rightarrow2\mathrm{H_2O}$.`], r`$2,1,2$`),
      ex(r`Massa molar do $\mathrm{CO_2}$. ($\mathrm{C}=12$)`, r`$12+2\cdot16$.`, [r`$44$.`], r`$44$ g/mol`),
    ],
    [
      ex(r`Balanceie a combustão do metano: $\mathrm{CH_4+O_2\rightarrow CO_2+H_2O}$.`, r`C, depois H, depois O.`, [r`$1$ C; $4$ H dão $2\mathrm{H_2O}$; oxigênios: $2+2=4$, então $2\mathrm{O_2}$.`], r`$\mathrm{CH_4+2O_2\rightarrow CO_2+2H_2O}$`),
      ex(r`Massa de $\mathrm{CO_2}$ na queima de $16$ g de $\mathrm{CH_4}$.`, r`Proporção $1:1$.`, [r`$1$ mol de $\mathrm{CH_4}$ dá $1$ mol de $\mathrm{CO_2}$.`], r`$44$ g`),
      ex(r`Volume de $2$ mol de gás nas CNTP.`, r`$22{,}4$ L/mol.`, [r`$2\cdot22{,}4$.`], r`$44{,}8$ L`),
      ex(r`Quantos mols há em $117$ g de $\mathrm{NaCl}$? ($\mathrm{Na}=23$, $\mathrm{Cl}=35{,}5$)`, r`$M=58{,}5$.`, [r`$\frac{117}{58{,}5}$.`], r`$2$ mol`),
      ex(r`Balanceie a combustão do propano: $\mathrm{C_3H_8+O_2\rightarrow CO_2+H_2O}$.`, r`$3\mathrm{CO_2}$ e $4\mathrm{H_2O}$.`, [r`Oxigênios: $6+4=10$, ou seja, $5\mathrm{O_2}$.`], r`$\mathrm{C_3H_8+5O_2\rightarrow3CO_2+4H_2O}$`),
    ],
    [
      ex(r`$4$ g de $\mathrm{H_2}$ reagem com $16$ g de $\mathrm{O_2}$. Qual o limitante e quanta água se forma?`, r`Passe para mols: $\mathrm{2H_2+O_2\rightarrow2H_2O}$.`, [r`$\mathrm{H_2}$: $2$ mol; $\mathrm{O_2}$: $0{,}5$ mol. Para $2$ mol de $\mathrm{H_2}$ seria preciso $1$ mol de $\mathrm{O_2}$: falta $\mathrm{O_2}$.`, r`$0{,}5$ mol de $\mathrm{O_2}$ dá $1$ mol de água.`], r`Limitante: $\mathrm{O_2}$; $18$ g de água`),
      ex(r`No exercício anterior obtiveram-se $14{,}4$ g de água. Qual o rendimento?`, r`Obtido sobre teórico.`, [r`$\frac{14{,}4}{18}$.`], r`$80\%$`),
      ex(r`$200$ g de calcário com $80\%$ de $\mathrm{CaCO_3}$ se decompõem: $\mathrm{CaCO_3\rightarrow CaO+CO_2}$. Massa de $\mathrm{CO_2}$? ($\mathrm{Ca}=40$)`, r`Só $160$ g reagem.`, [r`$\frac{160}{100}=1{,}6$ mol de $\mathrm{CaCO_3}$, que dá $1{,}6$ mol de $\mathrm{CO_2}$.`, r`$1{,}6\cdot44$.`], r`$70{,}4$ g`),
      ex(r`Composição: $40\%$ C, $6{,}67\%$ H, $53{,}3\%$ O. Fórmula mínima?`, r`$100$ g e divida pelo menor.`, [r`$3{,}33:6{,}67:3{,}33=1:2:1$.`], r`$\mathrm{CH_2O}$`),
      ex(r`A mesma substância tem $M=180$ g/mol. Fórmula molecular?`, r`$\frac{180}{30}$.`, [r`Seis vezes a mínima.`], r`$\mathrm{C_6H_{12}O_6}$`),
    ],
    [
      ex(r`$\mathrm{Fe_2O_3+3CO\rightarrow2Fe+3CO_2}$. Quanto ferro sai de $320$ g de $\mathrm{Fe_2O_3}$? ($\mathrm{Fe}=56$)`, r`$M(\mathrm{Fe_2O_3})=160$.`, [r`$2$ mol de $\mathrm{Fe_2O_3}$ dão $4$ mol de $\mathrm{Fe}$.`, r`$4\cdot56$.`], r`$224$ g`),
      ex(r`Massa de $\mathrm{CO_2}$ na queima de $46$ g de etanol ($\mathrm{C_2H_6O}$).`, r`$\mathrm{C_2H_6O+3O_2\rightarrow2CO_2+3H_2O}$.`, [r`$1$ mol de etanol dá $2$ mol de $\mathrm{CO_2}$.`], r`$88$ g`),
      ex(r`Volume de $2$ mol de gás a $300$ K e $1$ atm.`, r`$V=\frac{nRT}{P}$.`, [r`$2\cdot0{,}082\cdot300$.`], r`$49{,}2$ L`),
      ex(r`Massa de $\mathrm{NH_3}$ formada com $10$ g de $\mathrm{H_2}$ e $\mathrm{N_2}$ em excesso.`, r`$\mathrm{N_2+3H_2\rightarrow2NH_3}$.`, [r`$5$ mol de $\mathrm{H_2}$ dão $\frac{10}{3}$ mol de $\mathrm{NH_3}$.`, r`$\frac{10}{3}\cdot17$.`], r`$\approx56{,}7$ g`),
      ex(r`Porcentagem de nitrogênio no $\mathrm{NH_4NO_3}$.`, r`$M=80$ g/mol; dois N.`, [r`$\frac{28}{80}$.`], r`$35\%$`),
    ],
  ],
  moreTopics: [],
};
