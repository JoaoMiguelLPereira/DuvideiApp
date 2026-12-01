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
          text: r`O átomo tem um **núcleo** pequeno e denso, com **prótons** (carga $+$) e **nêutrons** (sem carga), e uma **eletrosfera** com **elétrons** (carga $-$). Quase toda a massa está no núcleo.`,
        },
        {
          type: "formula",
          title: "Número atômico e de massa",
          text: r`$Z$ = número de prótons (define o elemento). $A=Z+N$ = prótons + nêutrons. Notação: $^{A}_{Z}\mathrm{X}$. Num átomo neutro, elétrons $=Z$; num íon de carga $q$, elétrons $=Z-q$.`,
        },
        {
          type: "list",
          items: [
            r`**Isótopos:** mesmo $Z$, $A$ diferente ($^{12}\mathrm{C}$ e $^{14}\mathrm{C}$).`,
            r`**Isóbaros:** mesmo $A$. **Isótonos:** mesmo número de nêutrons.`,
            r`**Isoeletrônicos:** mesmo número de elétrons ($\mathrm{Na^+}$, $\mathrm{Mg^{2+}}$, $\mathrm{F^-}$ e $\mathrm{Ne}$ têm $10$).`,
          ],
        },
        {
          type: "formula",
          title: "Massa atômica média",
          text: r`É a média ponderada dos isótopos pela abundância: $\bar M=\sum(\text{massa do isótopo})\times(\text{fração})$. Cloro: $0{,}75\cdot35+0{,}25\cdot37=35{,}5$.`,
        },
      ],
    },
    {
      id: "modelos",
      title: "Modelos atômicos",
      blocks: [
        {
          type: "list",
          items: [
            r`**Dalton (1808):** esferas maciças e indivisíveis.`,
            r`**Thomson (1897):** descobre o elétron; "pudim de passas".`,
            r`**Rutherford (1911):** folha de ouro: o átomo é quase todo vazio, com um núcleo pequeno e positivo.`,
            r`**Bohr (1913):** elétrons em níveis de energia fixos; ao mudar de nível, absorvem ou emitem luz de energia bem definida.`,
            r`**Modelo atual (quântico):** orbitais, regiões de maior probabilidade de achar o elétron.`,
          ],
        },
        {
          type: "formula",
          title: "Energia no átomo de hidrogênio (Bohr)",
          text: r`$E_n=-\dfrac{13{,}6\ \text{eV}}{n^2}$. Na transição $n_i\to n_f$, o fóton tem energia $|E_{n_i}-E_{n_f}|$ e comprimento de onda $\lambda=\dfrac{hc}{E}$.`,
        },
      ],
    },
    {
      id: "distribuicao",
      title: "Distribuição eletrônica",
      blocks: [
        {
          type: "text",
          text: r`Os elétrons ocupam subníveis $s$ (até $2$), $p$ (até $6$), $d$ (até $10$) e $f$ (até $14$), em ordem crescente de energia, que é a ordem das diagonais do **diagrama de Pauling**:`,
        },
        {
          type: "formula",
          title: "Ordem de preenchimento",
          text: r`$1s\ 2s\ 2p\ 3s\ 3p\ 4s\ 3d\ 4p\ 5s\ 4d\ 5p\ 6s\ 4f\ 5d\ 6p\ 7s\ 5f\ 6d\ 7p$`,
        },
        {
          type: "example",
          statement: r`Distribua o ferro ($Z=26$) e o íon $\mathrm{Fe^{2+}}$.`,
          steps: [
            r`$\mathrm{Fe}$: $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^6$. Camada de valência: $4s^2$.`,
            r`Íons perdem elétrons da camada **mais externa** (maior $n$), não do último subnível preenchido: saem os dois do $4s$.`,
          ],
          answer: r`$\mathrm{Fe^{2+}}$: $[\mathrm{Ar}]\,3d^6$`,
        },
        {
          type: "list",
          items: [
            r`**Pauli:** cada orbital comporta no máximo $2$ elétrons, de spins opostos.`,
            r`**Hund:** num subnível, os elétrons ocupam primeiro orbitais vazios, com spins paralelos (o nitrogênio, $2p^3$, tem $3$ elétrons desemparelhados).`,
            r`Exceções clássicas: $\mathrm{Cr}=[\mathrm{Ar}]\,4s^1\,3d^5$ e $\mathrm{Cu}=[\mathrm{Ar}]\,4s^1\,3d^{10}$ (subnível $d$ meio cheio ou cheio é mais estável).`,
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
          text: r`Os elementos estão em ordem crescente de $Z$. As **linhas** são os períodos (o número da camada de valência) e as **colunas** são os grupos (mesma configuração de valência, logo propriedades parecidas).`,
        },
        {
          type: "list",
          items: [
            r`**Bloco** $s$ (grupos $1$ e $2$): metais alcalinos e alcalino-terrosos.`,
            r`**Bloco** $p$ (grupos $13$ a $18$): inclui halogênios ($17$) e gases nobres ($18$).`,
            r`**Bloco** $d$ (grupos $3$ a $12$): metais de transição.`,
            r`**Bloco** $f$: lantanídeos e actinídeos.`,
          ],
        },
        {
          type: "text",
          text: r`Truque: o período é o maior $n$ da distribuição; para os blocos $s$ e $p$, o grupo vem dos elétrons de valência ($ns^2np^3$ tem $5$ elétrons: grupo $15$).`,
        },
      ],
    },
    {
      id: "propriedades",
      title: "Propriedades periódicas",
      blocks: [
        {
          type: "text",
          text: r`Quase tudo se explica por duas coisas: **quantas camadas** o átomo tem (cresce para baixo) e a **carga nuclear efetiva** que os elétrons de valência sentem (cresce para a direita).`,
        },
        {
          type: "list",
          items: [
            r`**Raio atômico:** aumenta para **baixo** (mais camadas) e para a **esquerda** (núcleo puxa menos).`,
            r`**Energia de ionização** (energia para arrancar um elétron): o oposto do raio, aumenta para cima e para a direita.`,
            r`**Eletronegatividade** (força de atrair elétrons numa ligação): aumenta para cima e para a direita. Ordem útil: $\mathrm{F>O>N\approx Cl>Br>C\approx S>H}$.`,
            r`**Caráter metálico:** aumenta para baixo e para a esquerda (o césio é dos mais metálicos).`,
          ],
        },
        {
          type: "formula",
          title: "Raio de íons",
          text: r`Cátion é **menor** que o átomo ($\mathrm{Na^+<Na}$); ânion é **maior** ($\mathrm{Cl^->Cl}$). Entre isoeletrônicos, quanto mais prótons, menor: $\mathrm{O^{2-}>F^->Na^+>Mg^{2+}}$.`,
        },
        {
          type: "warning",
          text: r`A energia de ionização tem exceções: $\mathrm{N>O}$ (o $p^3$ meio cheio é estável) e $\mathrm{Be>B}$. E as energias **sucessivas** dão um salto enorme quando se começa a tirar elétrons de uma camada interna: isso revela o grupo do elemento.`,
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
          type: "list",
          items: [
            r`**Iônica:** metal + não metal. O metal **doa** elétrons e forma cátion; o não metal **recebe** e forma ânion. Ex.: $\mathrm{NaCl}$. Formam retículos cristalinos, com alto ponto de fusão; conduzem fundidos ou em solução.`,
            r`**Covalente:** não metal + não metal (ou H). Os átomos **compartilham** pares de elétrons. Ex.: $\mathrm{H_2O}$, $\mathrm{CO_2}$.`,
            r`**Metálica:** metal + metal. Cátions num "mar de elétrons" livres: conduz eletricidade e é maleável.`,
          ],
        },
        {
          type: "formula",
          title: "Fórmula de compostos iônicos",
          text: r`As cargas totais precisam se cancelar: "cruze" as cargas. $\mathrm{Al^{3+}}$ e $\mathrm{O^{2-}}$ dão $\mathrm{Al_2O_3}$; $\mathrm{Ca^{2+}}$ e $\mathrm{Cl^-}$ dão $\mathrm{CaCl_2}$.`,
        },
        {
          type: "text",
          text: r`**Regra do octeto:** os átomos tendem a ficar com $8$ elétrons na valência (o $\mathrm{H}$, com $2$). Há exceções: $\mathrm{B}$ e $\mathrm{Be}$ ficam com menos (o $\mathrm{BF_3}$ tem $6$ em volta do $\mathrm{B}$), e elementos do $3^\circ$ período em diante podem ter mais ($\mathrm{PCl_5}$, $\mathrm{SF_6}$).`,
        },
      ],
    },
    {
      id: "geometria",
      title: "Geometria (VSEPR)",
      blocks: [
        {
          type: "text",
          text: r`Os pares de elétrons em volta do átomo central se repelem e se afastam ao máximo. Conte as **regiões de elétrons** (cada ligação, simples ou múltipla, conta $1$; cada par não ligante conta $1$). A geometria **molecular** olha só para os átomos.`,
        },
        {
          type: "list",
          items: [
            r`$2$ regiões: linear ($180^\circ$). Ex.: $\mathrm{CO_2}$.`,
            r`$3$ regiões: trigonal plana ($120^\circ$), ex. $\mathrm{BF_3}$; com $1$ par livre, angular, ex. $\mathrm{SO_2}$.`,
            r`$4$ regiões: tetraédrica ($109{,}5^\circ$), ex. $\mathrm{CH_4}$; com $1$ par livre, piramidal, ex. $\mathrm{NH_3}$; com $2$, angular, ex. $\mathrm{H_2O}$ ($\approx104{,}5^\circ$).`,
            r`$5$ regiões: bipirâmide trigonal ($\mathrm{PCl_5}$). $6$ regiões: octaédrica ($\mathrm{SF_6}$); com $2$ pares livres, quadrado plana ($\mathrm{XeF_4}$).`,
          ],
        },
        {
          type: "formula",
          title: "Hibridização",
          text: r`$2$ regiões: $sp$; $3$: $sp^2$; $4$: $sp^3$; $5$: $sp^3d$; $6$: $sp^3d^2$. Cada ligação simples é $\sigma$; a dupla tem $1\,\sigma+1\,\pi$; a tripla, $1\,\sigma+2\,\pi$.`,
        },
      ],
    },
    {
      id: "polaridade",
      title: "Polaridade",
      blocks: [
        {
          type: "text",
          text: r`Uma ligação é **polar** quando os átomos têm eletronegatividades diferentes. A **molécula** é polar se os dipolos das ligações **não se cancelam**, o que depende da geometria.`,
        },
        {
          type: "example",
          statement: r`$\mathrm{CO_2}$ e $\mathrm{H_2O}$ têm ligações polares. As moléculas são polares?`,
          steps: [
            r`$\mathrm{CO_2}$ é linear: os dois dipolos $\mathrm{C=O}$ apontam em sentidos opostos e se cancelam.`,
            r`$\mathrm{H_2O}$ é angular: os dipolos somam.`,
          ],
          answer: r`$\mathrm{CO_2}$ apolar; $\mathrm{H_2O}$ polar`,
        },
        {
          type: "warning",
          text: r`Atalho: se o átomo central **não tem pares livres** e **todos os ligantes são iguais** ($\mathrm{CH_4}$, $\mathrm{CCl_4}$, $\mathrm{BF_3}$, $\mathrm{CO_2}$), a molécula é apolar. Caso contrário, quase sempre é polar.`,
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
          text: r`Ligações químicas seguram os átomos **dentro** de uma molécula. As interações intermoleculares, mais fracas, seguram as moléculas **umas nas outras**. São elas que decidem se a substância é sólida, líquida ou gasosa.`,
        },
        {
          type: "list",
          items: [
            r`**Dipolo induzido (London):** em todas as moléculas; as únicas nas apolares ($\mathrm{CH_4}$, $\mathrm{I_2}$). Crescem com o **tamanho** (massa) e a **área de contato**.`,
            r`**Dipolo-dipolo:** entre moléculas polares ($\mathrm{HCl}$).`,
            r`**Ligação de hidrogênio:** caso forte de dipolo, quando o $\mathrm{H}$ está ligado a $\mathrm{F}$, $\mathrm{O}$ ou $\mathrm{N}$ ($\mathrm{H_2O}$, $\mathrm{NH_3}$, $\mathrm{HF}$, álcoois).`,
            r`**Íon-dipolo:** entre íons e moléculas polares; é o que dissolve sais na água.`,
          ],
        },
        {
          type: "formula",
          title: "Ordem de força (para moléculas de tamanho parecido)",
          text: r`London $<$ dipolo-dipolo $<$ ligação de hidrogênio $<$ íon-dipolo.`,
        },
      ],
    },
    {
      id: "consequencias",
      title: "Consequências",
      blocks: [
        {
          type: "list",
          items: [
            r`**Ponto de ebulição:** interações mais fortes, mais alto. $\mathrm{H_2O}$ ferve a $100\,^\circ\mathrm{C}$, e $\mathrm{H_2S}$, mais pesado, a $-60\,^\circ\mathrm{C}$: é a ligação de hidrogênio.`,
            r`**Pressão de vapor:** interações mais fortes, menor (o líquido evapora menos). A acetona evapora mais rápido que a água.`,
            r`**Solubilidade:** "semelhante dissolve semelhante". Polar dissolve polar (etanol na água); apolar dissolve apolar ($\mathrm{I_2}$ em $\mathrm{CCl_4}$).`,
            r`**Forma da molécula:** cadeias lineares têm mais contato que ramificadas: o $n$-pentano ferve acima do neopentano.`,
          ],
        },
        {
          type: "example",
          statement: r`Ordene pelo ponto de ebulição: $\mathrm{HF}$, $\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HI}$.`,
          steps: [
            r`De $\mathrm{HCl}$ a $\mathrm{HI}$, cresce o tamanho e as forças de London: $\mathrm{HCl<HBr<HI}$.`,
            r`O $\mathrm{HF}$ faz ligação de hidrogênio e fica acima de todos.`,
          ],
          answer: r`$\mathrm{HCl<HBr<HI<HF}$`,
        },
        {
          type: "text",
          text: r`**Sabões e detergentes** têm uma ponta polar (que fica na água) e uma cadeia apolar (que prende a gordura), formando **micelas** que levam a gordura embora com a água.`,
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
          type: "formula",
          title: "Relações fundamentais",
          text: r`$1$ mol $=6{,}02\times10^{23}$ partículas. $n=\dfrac{m}{M}$ ($M$: massa molar em g/mol, soma das massas atômicas). Gás nas CNTP: $1$ mol ocupa $22{,}4$ L. Fora delas: $PV=nRT$, com $R=0{,}082$ atm·L/(mol·K).`,
        },
        {
          type: "example",
          statement: r`Quantos mols há em $117$ g de $\mathrm{NaCl}$? ($\mathrm{Na}=23$, $\mathrm{Cl}=35{,}5$)`,
          steps: [r`$M=58{,}5$ g/mol; $n=\frac{117}{58{,}5}$.`],
          answer: r`$2$ mol`,
        },
      ],
    },
    {
      id: "calculos",
      title: "Cálculo estequiométrico",
      blocks: [
        {
          type: "list",
          items: [
            r`**1.** Balanceie a equação: os coeficientes são a proporção **em mols**.`,
            r`**2.** Passe o dado para mols.`,
            r`**3.** Use a proporção dos coeficientes.`,
            r`**4.** Passe o resultado para a unidade pedida (g, L, partículas).`,
          ],
        },
        {
          type: "example",
          statement: r`Massa de $\mathrm{CO_2}$ formada na queima de $16$ g de $\mathrm{CH_4}$.`,
          steps: [
            r`$\mathrm{CH_4+2O_2\rightarrow CO_2+2H_2O}$.`,
            r`$16$ g de $\mathrm{CH_4}$ $=1$ mol, que dá $1$ mol de $\mathrm{CO_2}$ $=44$ g.`,
          ],
          answer: r`$44$ g`,
        },
        {
          type: "list",
          items: [
            r`**Reagente limitante:** o que acaba primeiro. Compare as quantidades em mol com a proporção da equação; o produto é calculado a partir do limitante.`,
            r`**Rendimento:** $\frac{\text{obtido}}{\text{teórico}}\times100\%$.`,
            r`**Pureza:** só a parte pura reage. Multiplique a massa da amostra pela porcentagem de pureza antes de tudo.`,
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
          text: r`Com a composição percentual: suponha $100$ g, passe cada elemento para mols, divida tudo pelo menor e arredonde (se der $1{,}5$, multiplique tudo por $2$). Isso dá a **fórmula mínima**. A **molecular** é um múltiplo dela que bate com a massa molar.`,
        },
        {
          type: "example",
          statement: r`$40\%$ C, $6{,}67\%$ H, $53{,}3\%$ O, com $M=180$ g/mol.`,
          steps: [
            r`Em $100$ g: C $\frac{40}{12}=3{,}33$; H $6{,}67$; O $\frac{53{,}3}{16}=3{,}33$. Dividindo por $3{,}33$: $1:2:1$.`,
            r`Fórmula mínima $\mathrm{CH_2O}$ ($30$ g/mol); $\frac{180}{30}=6$.`,
          ],
          answer: r`$\mathrm{C_6H_{12}O_6}$`,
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
