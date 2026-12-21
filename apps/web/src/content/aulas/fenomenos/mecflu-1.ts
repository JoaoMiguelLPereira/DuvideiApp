import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const estaticaFluidos: Lesson = {
  slug: "estatica-dos-fluidos",
  title: "Estática dos Fluidos",
  summary: "Pressão hidrostática, manômetros, forças em superfícies submersas, empuxo e movimento de corpo rígido.",
  goals: [
    "Calcular pressões com a lei de Stevin e usar manômetros",
    "Calcular a força e o centro de pressão em superfícies planas e curvas",
    "Aplicar o princípio de Arquimedes e a estabilidade",
    "Tratar fluidos em aceleração e rotação",
  ],
  sections: [
    {
      id: "intro-estatica",
      title: "Por que um fluido parado só exerce pressão?",
      blocks: [
        {
          type: "text",
          text: r`Quando a água está completamente parada dentro de um tanque ou de uma represa, não existe movimento relativo entre camadas vizinhas — logo, não há atrito interno (tensão de cisalhamento $\tau = 0$). A única força que o fluido consegue transmitir é perpendicular às superfícies com que encosta: a **pressão** $p$ (força por unidade de área, medida em pascal, $1\text{ Pa} = 1\text{ N/m}^2$).`,
        },
        {
          type: "intuition",
          title: "Pressão empurra igual para todos os lados",
          text: r`Em um fluido em repouso, a pressão em um ponto não aponta em uma direção só — ela comprime um pontinho infinitesimal com a **mesma intensidade em todas as direções** (inclusive de baixo para cima e para os lados). É por isso que, ao mergulhar, você sente a água apertar seus ouvidos qualquer que seja a posição da sua cabeça.`,
        },
      ],
    },
    {
      id: "pressao",
      title: "Pressão, Lei de Stevin e Manômetros",
      blocks: [
        {
          type: "text",
          text: r`Se você mergulhar mais fundo, a coluna de fluido em cima de você fica mais pesada. Fazendo o equilíbrio de forças em um bloquinho de fluido de altura $h$, massa específica $\rho$ e gravidade $g$ (ou peso específico $\gamma = \rho g$), chegamos à lei fundamental da hidrostática:`,
        },
        {
          type: "formula",
          title: "Lei de Stevin",
          text: r`$$p = p_0 + \rho g h = p_0 + \gamma h$$ onde $p_0$ é a pressão na superfície de referência (em geral a atmosférica), $\rho$ é a massa específica do fluido (para água doce, $\rho \approx 1000\text{ kg/m}^3$), $g \approx 9{,}81\text{ m/s}^2$ e $h$ é a **profundidade vertical** medida para baixo.`,
        },
        {
          type: "intuition",
          title: "O formato do tanque não importa (Paradoxo Hidrostático)",
          text: r`Só o desnível vertical $h$ entra na conta! Um tubo fino de $10\text{ m}$ de altura ligado a um barril produz exatamente a mesma pressão no fundo que uma piscina inteira de $10\text{ m}$ de profundidade. E mais: dois pontos na **mesma altura**, conectados pelo **mesmo fluido contínuo** em repouso, têm obrigatoriamente a **mesma pressão**.`,
        },
        {
          type: "compare",
          title: "Pressão Absoluta vs. Pressão Manométrica",
          left: {
            label: "Pressão absoluta (p_abs)",
            tone: "neutral",
            items: [
              r`Medida a partir do **vácuo perfeito** ($p = 0$).`,
              r`$p_{\text{abs}} = p_{\text{atm}} + p_{\text{man}}$.`,
              r`Referência ao nível do mar: $1\text{ atm} = 101{,}3\text{ kPa} \approx 10{,}3\text{ m}$ de água $= 760\text{ mm}$ de mercúrio.`,
            ],
          },
          right: {
            label: "Pressão manométrica (p_man)",
            tone: "good",
            items: [
              r`Medida em relação à **pressão atmosférica local** (o zero do manômetro é $p_{\text{atm}}$).`,
              r`É a que aparece na maior parte dos problemas de tubulações e comportas (onde $p_{\text{atm}}$ atua por fora também e se cancela).`,
              r`Valores negativos indicam **vácuo** (pressão abaixo da atmosférica).`,
            ],
          },
        },
        {
          type: "text",
          text: r`Outra consequência direta do equilíbrio hidrostático é o **Princípio de Pascal**: qualquer variação de pressão aplicada a um fluido incompressível confinado se transmite integralmente a todos os seus pontos. Em uma prensa hidráulica com pistões na mesma altura, $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$ — uma força pequena na área pequena multiplica-se na área grande.`,
        },
        {
          type: "recipe",
          title: "Como ler qualquer manômetro em U sem decorar fórmulas",
          steps: [
            r`**Escolha o ponto de partida** (por exemplo, a pressão $p_A$ que você quer descobrir) e caminhe continuamente pelo tubo até a outra ponta.`,
            r`**Desceu no fluido?** A pressão aumenta: **some** $+\rho g h$, usando o $\rho$ do fluido daquele trecho e o desnível vertical $h$.`,
            r`**Subiu no fluido?** A pressão diminui: **subtraia** $-\rho g h$.`,
            r`**Atalho de ouro:** se dois pontos estão na mesma altura e ligados por baixo (ou por cima) pelo **mesmo fluido contínuo**, você pode pular direto de um ramo para o outro mantendo a pressão igual.`,
          ],
        },
        {
          type: "warning",
          text: r`Só é permitido pular horizontalmente de um ramo do manômetro para o outro se o trecho que liga os dois pontos contiver **um único fluido contínuo**. Se houver uma interface separando água de mercúrio no meio do caminho, você precisa caminhar até a interface e descer/subir trecho por trecho!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Caminhando por um manômetro em U",
          open: true,
          statement: r`Um tanque com água ($\rho_{\text{água}} = 1000\text{ kg/m}^3$) está ligado a um manômetro em U contendo mercúrio ($\rho_{\text{Hg}} = 13\,600\text{ kg/m}^3$), aberto para a atmosfera na outra ponta. O centro $A$ do tanque está $0{,}40\text{ m}$ acima da interface água-mercúrio, e a coluna de mercúrio no ramo aberto sobe $0{,}25\text{ m}$ acima dessa interface. Calcule a pressão **manométrica** em $A$ (use $g = 9{,}81\text{ m/s}^2$).`,
          understand: r`Como queremos a pressão manométrica, na ponta aberta para o ar temos $p_{\text{atm}} = 0\text{ kPa}$ (manométrica). Vamos começar em $A$ e caminhar pelo tubo somando ao descer e subtraindo ao subir até chegar ao ar livre.`,
          steps: [
            r`**Comece em $A$ e desça até a interface água-mercúrio ($0{,}40\text{ m}$ abaixo):** como estamos descendo na água, somamos o peso da coluna de água: $$p_{\text{interface}} = p_A + \rho_{\text{água}}\,g\,(0{,}40).$$`,
            r`**Pule para o outro ramo na mesma altura:** abaixo da interface, o tubo em U está todo preenchido com mercúrio contínuo, então o ponto do ramo direito na mesma cota da interface também tem pressão $p_{\text{interface}}$.`,
            r`**Suba $0{,}25\text{ m}$ pelo mercúrio até o ar livre:** como estamos subindo no mercúrio, subtraímos $\rho_{\text{Hg}}\,g\,(0{,}25)$ e igualamos à pressão manométrica do ar ($0$): $$p_A + \rho_{\text{água}}\,g\,(0{,}40) - \rho_{\text{Hg}}\,g\,(0{,}25) = 0.$$`,
            r`**Isole $p_A$ e substitua os números:** $$p_A = g\left(13\,600 \cdot 0{,}25 - 1000 \cdot 0{,}40\right) = 9{,}81\,(3400 - 400) = 9{,}81 \cdot 3000 = 29\,430\text{ Pa}.$$`,
          ],
          answer: r`$p_A \approx 29{,}4\text{ kPa}$ (manométrica)`,
          takeaway: r`Com a regra "desce soma, sobe subtrai", você resolve manômetros com quantos fluidos forem sem precisar memorizar nenhuma fórmula pronta.`,
        },
        {
          type: "checkpoint",
          question: r`Três tanques têm exatamente a mesma altura de água ($2\text{ m}$), mas formatos diferentes: um cilíndrico largo, um funil que alarga para cima e um tubo bem estreito. Onde a pressão hidrostática no fundo é maior?`,
          options: [
            {
              label: r`No funil, porque contém o maior peso total de água`,
              feedback: r`Cuidado! As paredes inclinadas do funil sustentam parte do peso da água sobre elas. Pela Lei de Stevin ($p = p_0 + \rho gh$), o que decide a pressão no fundo é apenas a profundidade vertical $h$.`,
            },
            {
              label: r`Nos três a pressão no fundo é exatamente a mesma`,
              correct: true,
              feedback: r`Exato! Como o fluido é o mesmo e a profundidade vertical $h = 2\text{ m}$ é idêntica, $p = p_0 + \rho gh$ dá o mesmo valor nos três casos — esse é o clássico paradoxo hidrostático.`,
            },
            {
              label: r`No tubo estreito, porque a água fica mais comprimida`,
              feedback: r`A água é praticamente incompressível e o diâmetro do tubo não altera $\rho g h$. Só a coluna vertical $h$ importa.`,
            },
          ],
        },
      ],
    },
    {
      id: "superficies",
      title: "Forças em superfícies submersas",
      blocks: [
        {
          type: "text",
          text: r`Em uma barragem ou comporta de represa, a pressão não é constante: ela é menor no topo e vai crescendo linearmente com a profundidade. Para projetar os parafusos e dobradiças da comporta, precisamos resumir toda essa distribuição de pressão em duas informações: a **força resultante $F$** e o **ponto onde ela atua** (chamado de **centro de pressão**).`,
        },
        {
          type: "intuition",
          title: "Por que o centro de pressão fica abaixo do centroide?",
          text: r`Como a pressão cresce de forma linear com a profundidade, a pressão **média** sobre uma comporta plana é simplesmente a pressão no seu centro geométrico (centroide). Por isso, a força total vale $F = p_c A$. Mas o ponto de aplicação **não** é o centroide! Como a metade inferior da comporta sente pressões maiores do que a metade superior, ela "puxa" o centro de aplicação da força resultante para **baixo** do centroide.`,
        },
        {
          type: "formula",
          title: "Superfície plana submersa",
          text: r`$$F = \rho g\,h_c\,A, \qquad y_{cp} = y_c + \frac{I_c}{y_c\,A}$$ onde $A$ é a área da superfície, $h_c$ é a profundidade vertical do centroide, $y$ é medido **ao longo do plano da comporta** a partir da interseção com a superfície livre ($h_c = y_c \sen\theta$ para inclinação $\theta$), e $I_c$ é o momento de inércia da área em torno do eixo centroidal paralelo à superfície (para um retângulo de largura $b$ e altura $H$, $I_c = \dfrac{b H^3}{12}$).`,
        },
        {
          type: "recipe",
          title: "Passo a passo para força e centro de pressão",
          steps: [
            r`**Localize o centroide** da superfície plana, calcule a área $A$ e encontre a profundidade vertical $h_c$ até a superfície livre (com pressão manométrica zero).`,
            r`**Calcule a força resultante:** $F = \rho g h_c A$ (ela atua perpendicularmente à superfície).`,
            r`**Ache $y_c$ ao longo do plano** (se a comporta é vertical, $y_c = h_c$; se é inclinada de ângulo $\theta$ com a horizontal, $y_c = \dfrac{h_c}{\sen\theta}$) e calcule $I_c$.`,
            r`**Encontre o centro de pressão:** $y_{cp} = y_c + \dfrac{I_c}{y_c A}$. Caso especial muito útil: numa comporta retangular vertical com o topo exatamente na superfície livre, a pressão forma um triângulo e o centro de pressão cai exatamente em $y_{cp} = \dfrac{2}{3}H$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Comporta vertical totalmente submersa",
          open: true,
          statement: r`Uma comporta retangular vertical de largura $b = 2\text{ m}$ e altura $H = 3\text{ m}$ tem sua borda superior a $1\text{ m}$ abaixo da superfície livre da água ($\rho = 1000\text{ kg/m}^3$, $g = 9{,}81\text{ m/s}^2$). Determine a força resultante da água e a profundidade do centro de pressão.`,
          understand: r`Como o topo não está na superfície livre, não podemos usar o atalho $\frac{2}{3}H$. Vamos aplicar as duas fórmulas gerais diretamente com $y = h$ (porque a comporta é vertical).`,
          steps: [
            r`**Calcule a área e a profundidade do centroide:** a área é $A = b H = 2 \cdot 3 = 6\text{ m}^2$. O centro do retângulo fica a $1{,}5\text{ m}$ abaixo da borda superior, portanto a profundidade do centroide é: $$h_c = 1 + \frac{3}{2} = 2{,}5\text{ m}.$$`,
            r`**Calcule a força resultante:** $$F = \rho g h_c A = 1000 \cdot 9{,}81 \cdot 2{,}5 \cdot 6 = 147\,150\text{ N} \approx 147{,}2\text{ kN}.$$`,
            r`**Calcule o momento de inércia centroidal $I_c$:** para um retângulo, $$I_c = \frac{b H^3}{12} = \frac{2 \cdot 3^3}{12} = \frac{54}{12} = 4{,}5\text{ m}^4.$$`,
            r`**Encontre o centro de pressão $y_{cp}$** (como a comporta é vertical, $y_c = h_c = 2{,}5\text{ m}$): $$y_{cp} = y_c + \frac{I_c}{y_c A} = 2{,}5 + \frac{4{,}5}{2{,}5 \cdot 6} = 2{,}5 + \frac{4{,}5}{15} = 2{,}5 + 0{,}3 = 2{,}8\text{ m}.$$`,
          ],
          answer: r`$F \approx 147{,}2\text{ kN}$, atuando a $2{,}8\text{ m}$ de profundidade ($0{,}3\text{ m}$ abaixo do centroide)`,
          pitfalls: [
            r`Usar $\frac{2}{3}H$ quando a comporta tem água acima do topo. Conforme a comporta afunda muito, $\frac{I_c}{y_c A}$ diminui e $y_{cp}$ se aproxima do centroide.`,
          ],
        },
        {
          type: "text",
          text: r`E se a parede for uma **superfície curva** (como um arco cilíndrico)? Não é preciso integrar a pressão ao longo da curva: separamos a força em duas componentes usando um bloco de fluido imaginário encostado na curva:`,
        },
        {
          type: "list",
          items: [
            r`**Componente horizontal ($F_H$):** é exatamente igual à força sobre a **projeção vertical plana** da superfície curva (calculada com $F_H = \rho g h_c A_{\text{proj}}$).`,
            r`**Componente vertical ($F_V$):** tem módulo igual ao **peso da coluna de fluido** situada verticalmente acima da superfície até a superfície livre (mesmo que o fluido esteja do outro lado, caso em que usamos o peso do volume imaginário apontando para cima).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se aumentarmos muito a profundidade em que uma mesma comporta vertical está submersa (afundando-a cada vez mais), o que acontece com a distância entre o centro de pressão e o centroide ($y_{cp} - y_c$)?`,
          options: [
            {
              label: r`Fica cada vez maior, porque a pressão aumenta`,
              feedback: r`A força total $F$ aumenta, mas a pressão relativa entre o topo e o fundo da comporta fica cada vez mais parecida. Olhe para $\dfrac{I_c}{y_c A}$: quando $y_c$ cresce, essa fração diminui!`,
            },
            {
              label: r`Fica cada vez menor, tendendo a zero`,
              correct: true,
              feedback: r`Isso mesmo! Como $y_{cp} - y_c = \dfrac{I_c}{y_c A}$ e $I_c$ e $A$ são constantes, quanto maior $y_c$, menor é o deslocamento: em grandes profundidades, a pressão fica quase uniforme sobre a comporta.`,
            },
            {
              label: r`Permanece constante, pois só depende das dimensões da comporta`,
              feedback: r`As dimensões fixam $I_c$ e $A$, mas $y_c$ aparece no denominador de $\dfrac{I_c}{y_c A}$, então a distância varia com a profundidade.`,
            },
          ],
        },
      ],
    },
    {
      id: "empuxo",
      title: "Empuxo, estabilidade e fluido em corpo rígido",
      blocks: [
        {
          type: "intuition",
          title: "De onde vem o empuxo?",
          text: r`O empuxo não é uma força misteriosa nova: é apenas a **resultante das forças de pressão** em volta de um corpo submerso. Como o fundo do objeto está mais profundo que o topo, a pressão embaixo empurra para cima com mais intensidade do que a pressão em cima empurra para baixo. A diferença líquida é exatamente igual ao peso do fluido que caberia no espaço ocupado pela parte submersa.`,
        },
        {
          type: "formula",
          title: "Princípio de Arquimedes",
          text: r`$$E = \rho_{\text{fluido}}\,g\,V_{\text{submerso}}$$ Para um corpo flutuando em equilíbrio ($P = E$), a fração do volume que fica submersa depende apenas da razão das massas específicas: $$\frac{V_{\text{submerso}}}{V_{\text{total}}} = \frac{\rho_{\text{corpo}}}{\rho_{\text{fluido}}}.$$`,
        },
        {
          type: "text",
          text: r`Flutuar não basta — o barco também não pode virar de ponta-cabeça com qualquer onda. Essa é a **estabilidade**: para corpos totalmente submersos (como submarinos), o centro de empuxo $B$ (centroide do volume deslocado) precisa ficar acima do centro de gravidade $G$. Já em corpos flutuantes, ao inclinar o barco, o volume submerso muda de forma e o centro de empuxo se desloca, criando um ponto de interseção chamado **metacentro ($M$)**. O corpo é estável quando **$M$ fica acima de $G$** ($\overline{GM} > 0$), pois o binário peso-empuxo gera um torque restaurador que endireita o barco.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Quanto uma balsa afunda ao receber carga?",
          open: true,
          statement: r`Uma balsa retangular de base $2\text{ m} \times 3\text{ m}$ flutua em água doce ($\rho = 1000\text{ kg/m}^3$). Quando colocamos sobre ela uma caixa de $600\text{ kg}$, quantos centímetros a mais a balsa afunda?`,
          understand: r`Não precisamos saber o peso original da balsa! Para equilibrar o peso extra $\Delta P = m_{\text{carga}}\,g$, o empuxo precisa crescer exatamente $\Delta E = \Delta P$, o que exige deslocar um volume extra de água $\Delta V = A_{\text{base}}\,\Delta h$.`,
          steps: [
            r`**Iguale o peso da carga ao empuxo extra:** $$\Delta E = \Delta P \implies \rho_{\text{água}}\,g\,\Delta V = m_{\text{carga}}\,g.$$`,
            r`**Corte $g$ dos dois lados e ache o volume extra deslocado:** $$\Delta V = \frac{m_{\text{carga}}}{\rho_{\text{água}}} = \frac{600}{1000} = 0{,}6\text{ m}^3.$$`,
            r`**Relacione o volume extra com a área da linha d'água ($A = 2 \cdot 3 = 6\text{ m}^2$):** $$\Delta V = A\,\Delta h \implies \Delta h = \frac{0{,}6}{6} = 0{,}10\text{ m}.$$`,
          ],
          answer: r`A balsa afunda $10\text{ cm}$ a mais`,
          takeaway: r`Em problemas de acréscimo ou retirada de carga, trabalhe direto com $\Delta V = \dfrac{\Delta m}{\rho_{\text{fluido}}}$ — você evita contas desnecessárias com a massa do casco.`,
        },
        {
          type: "text",
          text: r`Por fim, um fluido dentro de um tanque que se move como um **corpo rígido** (sem escorregamento interno entre camadas) também não tem cisalhamento ($\tau = 0$). Só que agora a aceleração $\vec a$ se soma à gravidade, inclinando ou curvando a superfície livre:`,
        },
        {
          type: "formula",
          title: "Fluidos em aceleração linear e rotação uniforme",
          text: r`$$\text{Aceleração horizontal } a:\quad \tg\theta = \frac{a}{g} \qquad\qquad \text{Rotação com velocidade angular } \omega:\quad z(r) = z_0 + \frac{\omega^2 r^2}{2g}$$ onde $\theta$ é o ângulo que a superfície livre sobe para trás na aceleração horizontal, e $z(r)$ é a elevação da superfície parabólica a uma distância radial $r$ do eixo em relação ao ponto central $z_0$.`,
        },
        {
          type: "warning",
          text: r`Em um tanque cilíndrico fechado ou aberto girando a $\omega$, o fluido que sobe nas bordas vem do centro — o **volume total de fluido se conserva**. Para um cilindro de raio $R$ inicialmente cheio até a altura $H_0$ (sem derramar), a altura final na borda sobe $\dfrac{\omega^2 R^2}{4g}$ e no centro desce os mesmos $\dfrac{\omega^2 R^2}{4g}$, somando um desnível total centro-borda de $\dfrac{\omega^2 R^2}{2g}$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Pressão manométrica a $10$ m de profundidade na água ($g=10$).`, r`$\rho gh$.`, [r`$1000\cdot10\cdot10$.`], r`$100$ kPa`),
      ex(r`Relação entre pressão absoluta e manométrica.`, r`Atmosfera.`, [r`$p_{abs}=p_{atm}+p_{man}$.`], r`$p_{abs}=p_{atm}+p_{man}$`),
      ex(r`Enuncie o princípio de Arquimedes.`, r`Volume deslocado.`, [r`O empuxo é igual ao peso do fluido deslocado.`], r`$E=\rho gV_{sub}$`),
      ex(r`Quantos metros de água equivalem a $1$ atm?`, r`$\frac{101\,300}{9810}$.`, [r`$\approx10{,}3$.`], r`$\approx10{,}3$ m`),
      ex(r`Enuncie o princípio de Pascal.`, r`Transmissão.`, [r`Variações de pressão se transmitem integralmente ao fluido.`], r`A pressão se transmite a todo o fluido`),
    ],
    [
      ex(r`Manômetro em U com mercúrio e desnível de $0{,}2$ m (ar dos dois lados). $\Delta p$?`, r`$\rho_{Hg}=13\,600$.`, [r`$13\,600\cdot9{,}81\cdot0{,}2$.`], r`$\approx26{,}7$ kPa`),
      ex(r`Prensa hidráulica com áreas de $10$ e $1000$ cm² e $100$ N no pistão pequeno. Força no grande?`, r`Mesma pressão.`, [r`$100\cdot100$.`], r`$10\,000$ N`),
      ex(r`Madeira com $\rho=600$ kg/m³ flutua na água. Fração submersa?`, r`$\frac{\rho_c}{\rho_f}$.`, [r`$\frac{600}{1000}$.`], r`$60\%$`),
      ex(r`Comporta vertical de $2$ m de largura e $3$ m de altura, topo na superfície. Força?`, r`$h_c=1{,}5$ m, $A=6$ m².`, [r`$9810\cdot1{,}5\cdot6$.`], r`$\approx88{,}3$ kN`),
      ex(r`Tanque com $2$ m de óleo ($\rho=800$) sobre $1$ m de água. Pressão manométrica no fundo?`, r`Some as camadas.`, [r`$800\cdot9{,}81\cdot2+1000\cdot9{,}81\cdot1$.`], r`$\approx25{,}5$ kPa`),
    ],
    [
      ex(r`Centro de pressão da comporta anterior.`, r`$I_c=\frac{2\cdot3^3}{12}=4{,}5$.`, [r`$1{,}5+\frac{4{,}5}{1{,}5\cdot6}$.`], r`$2$ m abaixo da superfície`),
      ex(r`Pedra de $3$ kg e $1$ L submersa na água ($g=10$). Peso aparente?`, r`Peso menos empuxo.`, [r`$30-10$.`], r`$20$ N`),
      ex(r`Que fração de um iceberg ($917$ kg/m³) fica submersa no mar ($1025$ kg/m³)?`, r`Razão das densidades.`, [r`$\frac{917}{1025}$.`], r`$\approx89\%$`),
      ex(r`Caminhão-tanque acelera a $5$ m/s² ($g=10$). Inclinação da superfície?`, r`$\tan\theta=\frac ag$.`, [r`$\arctan0{,}5$.`], r`$\approx26{,}6^\circ$`),
      ex(r`Balsa de $2\times3$ m recebe $600$ kg de carga. Quanto afunda a mais?`, r`Volume extra deslocado.`, [r`$\frac{600}{1000\cdot6}$ m.`], r`$10$ cm`),
    ],
    [
      ex(r`Superfície em quarto de círculo, raio $2$ m e largura $1$ m, com água acima. Componentes da força?`, r`Horizontal na projeção; vertical é o peso da água.`, [r`$F_H=9810\cdot1\cdot2\approx19{,}6$ kN.`, r`$F_V=9810\cdot\frac{\pi\cdot4}{4}\approx30{,}8$ kN.`], r`$F_H\approx19{,}6$ kN e $F_V\approx30{,}8$ kN`),
      ex(r`Recipiente gira a $10$ rad/s. Quanto a superfície sobe a $0{,}2$ m do eixo ($g=10$)?`, r`$\frac{\omega^2r^2}{2g}$.`, [r`$\frac{100\cdot0{,}04}{20}$.`], r`$0{,}2$ m`),
      ex(r`Condição de estabilidade de um corpo flutuante.`, r`Metacentro.`, [r`Altura metacêntrica $\overline{GM}>0$.`], r`Metacentro acima do centro de gravidade`),
      ex(r`Por que o centro de pressão fica abaixo do centroide?`, r`Distribuição da pressão.`, [r`A pressão cresce com a profundidade, então a parte de baixo empurra mais.`], r`A pressão aumenta para baixo`),
      ex(r`Barômetro de água: que altura indicaria $1$ atm?`, r`$h=\frac{p}{\rho g}$.`, [r`$\frac{101\,300}{9810}$.`], r`$\approx10{,}3$ m`),
    ],
  ],
  moreTopics: [],
};

export const formaIntegral: Lesson = {
  slug: "forma-integral-para-volume-de-controle",
  title: "Forma Integral para Volume de Controle",
  summary: "Conservação de massa, quantidade de movimento e energia; Bernoulli e equação da energia com perdas.",
  goals: [
    "Aplicar a conservação de massa",
    "Calcular forças com a equação da quantidade de movimento",
    "Usar Bernoulli e a equação da energia com bombas e perdas",
    "Medir velocidades e vazões com Pitot e Venturi",
  ],
  sections: [
    {
      id: "intro-vc",
      title: "Sistema vs. Volume de Controle",
      blocks: [
        {
          type: "text",
          text: r`As leis da Física (conservação de massa, 2ª Lei de Newton e 1ª Lei da Termodinâmica) foram escritas originalmente para um **sistema**: uma porção fixa de matéria que você acompanha enquanto ela se move. Só que, em um tubo, bomba ou turbina, passam trilhões de partículas diferentes por segundo — seria impraticável seguir todas elas.`,
        },
        {
          type: "intuition",
          title: "A ideia do balanço no caixa do banco",
          text: r`Em vez de seguir cada molécula, desenhamos uma região fixa no espaço pela qual o fluido atravessa: o **Volume de Controle (VC)**. O **Teorema de Transporte de Reynolds** traduz qualquer lei de sistema para o VC usando uma lógica de caixa bancário: a variação dentro do sistema equivale ao **acúmulo dentro do VC** mais **o que sai menos o que entra** pelas fronteiras. Em **regime permanente** (nada muda com o tempo no VC), o acúmulo é zero e a conta fica apenas um balanço de entradas e saídas!`,
        },
      ],
    },
    {
      id: "massa",
      title: "Conservação de massa (Continuidade)",
      blocks: [
        {
          type: "text",
          text: r`Em regime permanente, a massa não aparece nem desaparece dentro do volume de controle: toda a massa que entra por segundo precisa sair por segundo.`,
        },
        {
          type: "formula",
          title: "Equação da continuidade em regime permanente",
          text: r`$$\dot m = \rho_1 A_1 V_1 = \rho_2 A_2 V_2 \qquad\Longrightarrow\qquad \text{incompressível (}\rho\text{ cte): } Q = A_1 V_1 = A_2 V_2$$ onde $\dot m$ é a vazão mássica ($\text{kg/s}$), $Q = AV$ é a vazão volumétrica ($\text{m}^3/\text{s}$), $A$ é a área transversal perpendicular ao escoamento e $V$ é a velocidade média na seção.`,
        },
        {
          type: "intuition",
          title: "Por que tampar metade da mangueira acelera tanto a água?",
          text: r`Para um líquido incompressível, a vazão $Q = AV$ é constante ao longo de um tubo sem desvios. Como a área de um círculo cresce com o quadrado do diâmetro ($A = \frac{\pi D^2}{4}$), reduzir o diâmetro pela metade faz a área cair **$4$ vezes** — obrigando a velocidade a **quadruplicar**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Tubulação com redução e derivação",
          open: true,
          statement: r`Água escoa em regime permanente por um tubo de diâmetro $D_1 = 0{,}20\text{ m}$ com velocidade média $V_1 = 2{,}0\text{ m/s}$. Adiante, o tubo se divide em dois ramos iguais de diâmetro $D_2 = 0{,}10\text{ m}$. Calcule a vazão total $Q_1$ e a velocidade $V_2$ em cada ramo.`,
          understand: r`Como a água é incompressível e não há acúmulo na bifurcação, a vazão volumétrica que entra no tubo principal se reparte igualmente entre os dois ramos.`,
          steps: [
            r`**Calcule a área e a vazão na entrada:** $$A_1 = \frac{\pi D_1^2}{4} = \frac{\pi (0{,}20)^2}{4} = 0{,}01\pi \approx 0{,}0314\text{ m}^2,$$ $$Q_1 = A_1 V_1 = 0{,}0314 \cdot 2{,}0 \approx 0{,}0628\text{ m}^3/\text{s} \;(62{,}8\text{ L/s}).$$`,
            r`**Aplique a continuidade na bifurcação:** como os dois ramos são idênticos, $Q_1 = 2 Q_2 = 2 A_2 V_2$. Note que $D_2 = \frac{D_1}{2}$, logo $A_2 = \frac{A_1}{4}$.`,
            r`**Isole $V_2$:** $$A_1 V_1 = 2\left(\frac{A_1}{4}\right) V_2 \implies V_2 = 2 V_1 = 2 \cdot 2{,}0 = 4{,}0\text{ m/s}.$$`,
          ],
          answer: r`$Q_1 \approx 0{,}0628\text{ m}^3/\text{s}$ e $V_2 = 4{,}0\text{ m/s}$`,
          takeaway: r`Trabalhar simbolicamente com razões de áreas ($A_2 = A_1/4$) poupa conta e reduz erros de arredondamento com $\pi$.`,
        },
        {
          type: "checkpoint",
          question: r`Um bocal reduz o diâmetro interno de um tubo de $12\text{ cm}$ para $4\text{ cm}$ (3 vezes menor) conduzindo água em regime permanente. O que acontece com a velocidade média da água na saída?`,
          options: [
            {
              label: r`Aumenta $3$ vezes`,
              feedback: r`Atenção! $3$ é a razão dos diâmetros, mas a continuidade usa a **área** ($A \propto D^2$). Como o diâmetro caiu $3$ vezes, a área caiu $3^2 = 9$ vezes.`,
            },
            {
              label: r`Aumenta $9$ vezes`,
              correct: true,
              feedback: r`Perfeito! Por $A_1 V_1 = A_2 V_2$, temos $V_2 = V_1\left(\dfrac{D_1}{D_2}\right)^2 = V_1 \cdot 3^2 = 9 V_1$.`,
            },
            {
              label: r`Diminui $9$ vezes`,
              feedback: r`Ao contrário: com seção mais estreita, o mesmo volume por segundo precisa passar muito mais rápido.`,
            },
          ],
        },
      ],
    },
    {
      id: "movimento",
      title: "Quantidade de movimento e forças em estruturas",
      blocks: [
        {
          type: "text",
          text: r`Para descobrir que força um jato faz numa placa ou qual força os parafusos de uma curva de tubulação precisam segurar, aplicamos a 2ª Lei de Newton ao volume de controle. Lembre que quantidade de movimento é um **vetor** ($\dot m \vec V$): mudar a direção do escoamento (mesmo sem mudar o módulo da velocidade!) já exige uma força resultante.`,
        },
        {
          type: "formula",
          title: "Equação da quantidade de movimento (regime permanente)",
          text: r`$$\sum \vec F = \sum_{\text{saídas}} \dot m\,\vec V - \sum_{\text{entradas}} \dot m\,\vec V$$ onde $\sum \vec F$ reúne **todas as forças externas sobre o fluido dentro do VC**: forças de pressão ($pA$ empurrando para dentro nas seções cortadas), o peso do fluido e a força $\vec R$ que a parede sólida faz sobre o fluido.`,
        },
        {
          type: "recipe",
          title: "Roteiro à prova de erros de sinal",
          steps: [
            r`**Desenhe o VC** cortando as seções de entrada e saída perpendicularmente ao fluxo, e envolva a parede interna do tubo ou pá.`,
            r`**Use pressões manométricas:** como a pressão atmosférica empurra por todo o contorno externo, trabalhar com $p_{\text{man}}$ cancela automaticamente $p_{\text{atm}}$ nas contas.`,
            r`**Marque todas as forças no VC:** $p_1 A_1$ e $p_2 A_2$ sempre **entram** no VC (empurrando o fluido para dentro); desenhe $R_x$ e $R_y$ nos sentidos positivos dos eixos.`,
            r`**Aplique eixo por eixo** ($\sum F_x$ e $\sum F_y$), respeitando o sinal das componentes de $\vec V$. Se encontrar $R_x$ negativo, o sentido real é o oposto; por fim, a força **do fluido sobre a parede** é $-\vec R$.`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Jato livre contra placa perpendicular parada:** o jato entra com $V$ e sai paralelo à placa ($V_x = 0$), então $F = \rho Q V$.`,
            r`**Pá curva que desvia o jato em $180^\circ$:** entra com $+V$ e volta com $-V$, logo $\Delta V_x = -V - (+V) = -2V$ e a força dobra: $F = 2\rho Q V$.`,
            r`**Placa se afastando com velocidade $u$ ($u < V$):** mude o referencial para a placa usando a velocidade relativa $V_{\text{rel}} = V - u$; a vazão que realmente atinge a placa é $\rho A (V - u)$, resultando em $F = \rho A (V - u)^2$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Força numa curva horizontal de 90°",
          open: true,
          statement: r`Água ($\rho = 1000\text{ kg/m}^3$) entra horizontalmente no sentido $+x$ em uma curva de $90^\circ$ de diâmetro constante ($A = 0{,}01\text{ m}^2$) com velocidade $V = 10\text{ m/s}$ e pressão manométrica $p_1 = 50\text{ kPa}$, saindo no sentido $+y$ com $V = 10\text{ m/s}$ e $p_2 = 45\text{ kPa}$. Calcule as componentes da força que a **água exerce sobre a curva**.`,
          understand: r`Como a curva está na horizontal, o peso atua em $z$ e não entra em $x$ nem em $y$. Primeiro achamos a força $\vec R = (R_x, R_y)$ da curva sobre a água e, no final, trocamos o sinal para obter a força da água sobre a curva.`,
          steps: [
            r`**Calcule a vazão mássica:** $$\dot m = \rho A V = 1000 \cdot 0{,}01 \cdot 10 = 100\text{ kg/s}.$$`,
            r`**Monte o balanço em $x$:** na entrada (seção 1), a pressão $p_1 A$ empurra o VC no sentido $+x$ e a velocidade é $V_{1x} = +10\text{ m/s}$. Na saída (seção 2), o fluxo vai em $+y$, logo $V_{2x} = 0$ e a força de pressão $p_2 A$ aponta em $-y$ (zero em $x$). Assim: $$p_1 A + R_x = \dot m(0) - \dot m(+10) \implies 50\,000(0{,}01) + R_x = -1000$$ $$500 + R_x = -1000 \implies R_x = -1500\text{ N}.$$`,
            r`**Monte o balanço em $y$:** na saída (seção 2), a água sai para $+y$, então a pressão externa $p_2 A$ empurra o VC para dentro, ou seja, no sentido **$-y$**, e $V_{2y} = +10\text{ m/s}$ (com $V_{1y} = 0$): $$-p_2 A + R_y = \dot m(+10) - \dot m(0) \implies -45\,000(0{,}01) + R_y = +1000$$ $$-450 + R_y = 1000 \implies R_y = +1450\text{ N}.$$`,
            r`**Inverta o sinal para ter a força da água na curva:** $$\vec F_{\text{água}\to\text{curva}} = -\vec R = (+1500\text{ N},\,-1450\text{ N}).$$`,
          ],
          answer: r`$F_x = +1{,}50\text{ kN}$ (empurrando para a frente) e $F_y = -1{,}45\text{ kN}$ (empurrando para trás da saída)`,
          pitfalls: [
            r`Colocar $+p_2 A$ no balanço em $y$! Pressão sempre comprime o volume de controle: se o fluido sai em $+y$, o resto da tubulação empurra a saída no sentido $-y$.`,
          ],
        },
      ],
    },
    {
      id: "energia",
      title: "Bernoulli e a Equação da Energia",
      blocks: [
        {
          type: "text",
          text: r`Quando queremos relacionar pressão, velocidade e cota entre dois pontos de uma linha de escoamento, usamos o balanço de energia mecânica. Na versão idealizada (sem atrito e sem máquinas), temos a famosa **Equação de Bernoulli**:`,
        },
        {
          type: "formula",
          title: "Equação de Bernoulli",
          text: r`$$\frac{p}{\rho g} + \frac{V^2}{2g} + z = \text{constante}$$ Cada parcela tem unidade de **comprimento (metros)** e representa uma forma de energia por unidade de peso (chamada de **carga**): carga de pressão $\left(\dfrac{p}{\gamma}\right)$, carga cinética $\left(\dfrac{V^2}{2g}\right)$ e carga potencial $\left(z\right)$.`,
        },
        {
          type: "compare",
          title: "Bernoulli ideal vs. Equação da Energia real",
          left: {
            label: "Bernoulli (4 hipóteses obrigatórias)",
            tone: "neutral",
            items: [
              r`Regime permanente ($\partial/\partial t = 0$).`,
              r`Fluido incompressível ($\rho$ constante).`,
              r`Escoamento **sem atrito** (invíscido) e sem bombas ou turbinas.`,
              r`Aplicada **ao longo de uma linha de corrente** (ou em escoamento irrotacional).`,
            ],
          },
          right: {
            label: "Equação da Energia (tubulações reais)",
            tone: "good",
            items: [
              r`Inclui **bombas** ($h_B$ entra no lado $1$ porque fornece energia ao fluido).`,
              r`Inclui **turbinas** ($h_T$ vai no lado $2$ porque retira energia do fluido).`,
              r`Inclui **perda de carga** ($h_L$ vai no lado $2$ porque o atrito transforma energia mecânica em calor irreversível).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Equação da Energia com máquinas e perdas",
          text: r`$$\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_B = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L$$ Potência hidráulica entregue ao fluido: $P_{\text{hid}} = \gamma Q h_B$. Considerando o rendimento $\eta$, a potência necessária no eixo da **bomba** é $P_{\text{bomba}} = \dfrac{\gamma Q h_B}{\eta}$, e a potência elétrica/mecânica extraída pela **turbina** é $P_{\text{turb}} = \eta\,\gamma Q h_T$.`,
        },
        {
          type: "text",
          text: r`Três dispositivos clássicos são aplicações diretas de Bernoulli:`,
        },
        {
          type: "list",
          items: [
            r`**Furo em tanque grande (Torricelli):** na superfície livre ($1$), $p_1 = 0$ manométrica e $V_1 \approx 0$ (tanque largo); no jato livre ($2$), $p_2 = 0$ manométrica. Sobra $\dfrac{V_2^2}{2g} = z_1 - z_2 = h \implies V = \sqrt{2gh}$.`,
            r`**Tubo de Pitot:** mede a velocidade num ponto parando o fluido suavemente num furo frontal (ponto de estagnação, $V_2 = 0$). A diferença entre pressão de estagnação e pressão estática dá $V = \sqrt{\dfrac{2\Delta p}{\rho}}$.`,
            r`**Medidor de Venturi:** estreita o tubo da seção $1$ para a garganta $2$. Combinando Bernoulli com continuidade ($A_1 V_1 = A_2 V_2$), a queda de pressão $p_1 - p_2$ permite medir diretamente a vazão $Q$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Dimensionando a potência de uma bomba",
          open: true,
          statement: r`Uma bomba recalca água ($\gamma = 9810\text{ N/m}^3$) com vazão $Q = 0{,}04\text{ m}^3/\text{s}$ de um reservatório aberto ($z_1 = 0\text{ m}$) até um reservatório elevado aberto ($z_2 = 15\text{ m}$). A perda de carga total na tubulação vale $h_L = 3\text{ m}$ e o rendimento da bomba é $\eta = 0{,}75$. Calcule a carga manométrica da bomba $h_B$ e a potência no eixo.`,
          understand: r`Escolhemos os pontos $1$ e $2$ nas superfícies livres dos dois reservatórios. Como são tanques grandes abertos para a atmosfera, $p_1 = p_2 = 0$ (manométricas) e $V_1 \approx V_2 \approx 0$ — simplificando muito a equação da energia!`,
          steps: [
            r`**Escreva a equação da energia entre as duas superfícies (sem turbina, $h_T = 0$):** $$\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_B = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_L.$$`,
            r`**Zere pressões manométricas e velocidades nos reservatórios:** $$0 + 0 + 0 + h_B = 0 + 0 + 15 + 3 \implies h_B = 18\text{ m}.$$`,
            r`**Calcule a potência hidráulica e divida pelo rendimento $\eta$:** $$P_{\text{bomba}} = \frac{\gamma Q h_B}{\eta} = \frac{9810 \cdot 0{,}04 \cdot 18}{0{,}75} = \frac{7063{,}2}{0{,}75} = 9417{,}6\text{ W}.$$`,
          ],
          answer: r`$h_B = 18\text{ m}$ e $P_{\text{bomba}} \approx 9{,}42\text{ kW}$`,
          takeaway: r`A bomba precisa vencer o desnível geométrico ($15\text{ m}$) **mais** a perda de carga por atrito ($3\text{ m}$). E atenção ao rendimento: para bombas dividimos por $\eta$ (o motor gasta mais); para turbinas multiplicamos por $\eta$ (se extrai menos).`,
        },
        {
          type: "checkpoint",
          question: r`Num tubo horizontal de diâmetro **constante** conduzindo água com atrito em regime permanente, você mede $p_1 = 200\text{ kPa}$ na entrada e $p_2 = 160\text{ kPa}$ na saída. Como explicar essa queda de pressão?`,
          options: [
            {
              label: r`A água acelerou ao longo do tubo, trocando pressão por energia cinética`,
              feedback: r`Pela continuidade ($Q = A V$), se o diâmetro é constante e o fluido é incompressível, a velocidade média $V$ **não muda** ($V_1 = V_2$).`,
            },
            {
              label: r`Ela corresponde exatamente à perda de carga por atrito: $h_L = \dfrac{p_1 - p_2}{\gamma}$`,
              correct: true,
              feedback: r`Exato! Como $V_1 = V_2$ e $z_1 = z_2$, a equação da energia fica $\dfrac{p_1}{\gamma} = \dfrac{p_2}{\gamma} + h_L$, ou seja, toda a queda de pressão foi dissipada em perda de carga $h_L$.`,
            },
            {
              label: r`Viola Bernoulli, pois em tubo horizontal de seção constante a pressão teria que ser igual`,
              feedback: r`Bernoulli exige escoamento **sem atrito**. Num tubo real com atrito, a pressão cai justamente por causa de $h_L$!`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Vazão num tubo de $0{,}01$ m² com $2$ m/s.`, r`$Q=AV$.`, [r`$0{,}01\cdot2$.`], r`$0{,}02$ m³/s`),
      ex(r`O diâmetro cai pela metade. E a velocidade?`, r`$A\propto D^2$.`, [r`Área $\frac14$.`], r`Quadruplica`),
      ex(r`Hipóteses de Bernoulli.`, r`Quatro.`, [r`Permanente, incompressível, sem atrito, ao longo de uma linha de corrente.`], r`Permanente, incompressível, invíscido, linha de corrente`),
      ex(r`Vazão mássica de $0{,}02$ m³/s de água.`, r`$\rho Q$.`, [r`$1000\cdot0{,}02$.`], r`$20$ kg/s`),
      ex(r`Velocidade de saída num furo $h$ abaixo da superfície.`, r`Torricelli.`, [r`$\sqrt{2gh}$.`], r`$V=\sqrt{2gh}$`),
    ],
    [
      ex(r`Tubo de $0{,}1$ m com $2$ m/s reduz para $0{,}05$ m. Nova velocidade?`, r`$V_2=V_1\left(\frac{D_1}{D_2}\right)^2$.`, [r`$2\cdot4$.`], r`$8$ m/s`),
      ex(r`Furo a $5$ m de profundidade ($g=10$). Velocidade de saída?`, r`$\sqrt{2gh}$.`, [r`$\sqrt{100}$.`], r`$10$ m/s`),
      ex(r`Jato de água de $0{,}01$ m² a $10$ m/s contra placa perpendicular. Força?`, r`$\rho QV$.`, [r`$Q=0{,}1$; $1000\cdot0{,}1\cdot10$.`], r`$1000$ N`),
      ex(r`Venturi com $2$ m/s na entrada e $8$ m/s na garganta (água). $p_1-p_2$?`, r`$\frac12\rho(V_2^2-V_1^2)$.`, [r`$500\cdot60$.`], r`$30$ kPa`),
      ex(r`Pitot no ar ($\rho=1{,}2$) lê $\Delta p=200$ Pa. Velocidade?`, r`$\sqrt{2\Delta p/\rho}$.`, [r`$\sqrt{333}$.`], r`$\approx18{,}3$ m/s`),
    ],
    [
      ex(r`Bomba com $Q=0{,}05$ m³/s, $H=20$ m e $\eta=0{,}8$ (água). Potência no eixo?`, r`$\frac{\gamma QH}{\eta}$.`, [r`$\frac{9810\cdot0{,}05\cdot20}{0{,}8}$.`], r`$\approx12{,}3$ kW`),
      ex(r`O mesmo jato ($0{,}1$ m³/s a $10$ m/s) numa pá que o desvia $180^\circ$. Força?`, r`A velocidade troca de sinal.`, [r`$\rho Q\cdot2V$.`], r`$2000$ N`),
      ex(r`Tubo horizontal de diâmetro constante: $200$ kPa na entrada e $150$ kPa na saída. Perda de carga?`, r`$V$ e $z$ iguais.`, [r`$\frac{50\,000}{9810}$.`], r`$\approx5{,}1$ m`),
      ex(r`Curva de $90^\circ$ com $\dot m$ e $V$ constantes. Módulo da força do fluido (sem pressão)?`, r`$\vec V$ muda de $x$ para $y$.`, [r`$\Delta\vec V$ tem módulo $V\sqrt2$.`], r`$\dot mV\sqrt2$`),
      ex(r`Como a altura de um tanque varia ao esvaziar por um furo de área $a$?`, r`Continuidade com Torricelli.`, [r`$A\frac{dh}{dt}=-a\sqrt{2gh}$.`], r`$\frac{dh}{dt}=-\frac aA\sqrt{2gh}$`),
    ],
    [
      ex(r`Jato de $0{,}01$ m² a $10$ m/s numa placa que se afasta a $4$ m/s. Força?`, r`Velocidade relativa $6$ m/s.`, [r`$1000\cdot0{,}01\cdot36$.`], r`$360$ N`),
      ex(r`Bocal reduz de $0{,}1$ para $0{,}02$ m², com $0{,}2$ m³/s e saída livre. Pressão na entrada?`, r`$V_1=2$, $V_2=10$ m/s.`, [r`$p_1=\frac12\rho(100-4)$.`], r`$48$ kPa (manométrica)`),
      ex(r`Turbina com $Q=1$ m³/s, queda de $50$ m e $\eta=0{,}9$. Potência?`, r`$\eta\gamma QH$.`, [r`$0{,}9\cdot9810\cdot50$.`], r`$\approx441$ kW`),
      ex(r`O que é o coeficiente de energia cinética $\alpha$?`, r`Perfil não uniforme.`, [r`Corrige $\frac{V^2}{2g}$ para perfis reais: $\alpha=2$ no laminar e $\approx1$ no turbulento.`], r`Correção do perfil de velocidades`),
      ex(r`Sifão com saída $3$ m abaixo da superfície do tanque ($g=10$). Velocidade de saída sem perdas?`, r`Bernoulli entre a superfície e a saída.`, [r`$\sqrt{2\cdot10\cdot3}$.`], r`$\approx7{,}7$ m/s`),
    ],
  ],
  moreTopics: [],
};

export const analiseDiferencial: Lesson = {
  slug: "analise-diferencial-do-movimento-dos-fluidos",
  title: "Análise Diferencial do Movimento dos Fluidos",
  summary: "Campos de velocidade, aceleração material, continuidade, vorticidade, função corrente e Navier-Stokes.",
  goals: [
    "Calcular a aceleração material num campo de velocidades",
    "Verificar a continuidade e usar a função corrente",
    "Calcular vorticidade e reconhecer escoamentos irrotacionais",
    "Resolver casos exatos de Navier-Stokes (Couette e Poiseuille)",
  ],
  sections: [
    {
      id: "intro-diferencial",
      title: "Do Volume de Controle ao ponto a ponto",
      blocks: [
        {
          type: "text",
          text: r`A abordagem por Volume de Controle responde muito bem quanto vale a força total numa curva ou a potência de uma bomba, mas trata o interior da caixa como uma "caixa-preta": não nos diz como a velocidade varia da parede até o centro do tubo nem onde aparecem vórtices. Na **análise diferencial**, diminuímos o volume de controle até um cubinho infinitesimal $(dx, dy, dz)$ para obter equações que valem **em cada ponto** $(x, y, z, t)$ do escoamento.`,
        },
      ],
    },
    {
      id: "cinematica",
      title: "Cinemática: aceleração material e vorticidade",
      blocks: [
        {
          type: "text",
          text: r`Em Mecânica dos Fluidos usamos a **descrição euleriana**: ficamos parados olhando o campo de velocidades $\vec V(x,y,z,t) = (u, v, w)$ em cada ponto do espaço. Mas, se quisermos aplicar a 2ª Lei de Newton, precisamos da aceleração **de uma partícula fluida** enquanto ela viaja pelo campo.`,
        },
        {
          type: "intuition",
          title: "Por que um escoamento permanente ainda acelera a partícula?",
          text: r`Imagine uma cachoeira filmada em regime permanente: a foto da água em qualquer ponto nunca muda com o tempo ($\frac{\partial\vec V}{\partial t} = 0$). Mesmo assim, uma gota que entra devagar no topo da queda e chega rápida lá embaixo **acelerou**! Ela mudou de velocidade não porque o tempo passou no mesmo lugar, mas porque **foi levada para um lugar mais rápido**. Essa parte é a **aceleração convectiva**.`,
        },
        {
          type: "formula",
          title: "Derivada material (aceleração da partícula)",
          text: r`$$\vec a = \frac{D\vec V}{Dt} = \underbrace{\frac{\partial\vec V}{\partial t}}_{\text{local}} + \underbrace{(\vec V\cdot\nabla)\vec V}_{\text{convectiva}}$$ No plano 2D, com $\vec V = (u, v)$: $$a_x = \frac{\partial u}{\partial t} + u\frac{\partial u}{\partial x} + v\frac{\partial u}{\partial y}, \qquad a_y = \frac{\partial v}{\partial t} + u\frac{\partial v}{\partial x} + v\frac{\partial v}{\partial y}.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando a aceleração material em 2D",
          open: true,
          statement: r`Um campo de velocidades bidimensional é dado por $u = 3x + 2t$ e $v = -3y$. Calcule o vetor aceleração $\vec a = (a_x, a_y)$ no ponto $(x, y) = (1, 2)$ no instante $t = 1$.`,
          understand: r`Aplicamos diretamente as fórmulas de $a_x$ e $a_y$, separando a derivada no tempo (termo local) das derivadas espaciais multiplicadas pelas velocidades (termo convectivo).`,
          steps: [
            r`**Calcule as derivadas parciais de $u = 3x + 2t$:** $$\frac{\partial u}{\partial t} = 2, \qquad \frac{\partial u}{\partial x} = 3, \qquad \frac{\partial u}{\partial y} = 0.$$`,
            r`**Monte $a_x$ e avalie em $(1, 2)$ com $t = 1$** (aqui $u(1,2,1) = 3(1) + 2(1) = 5$): $$a_x = \frac{\partial u}{\partial t} + u\frac{\partial u}{\partial x} + v\frac{\partial u}{\partial y} = 2 + (3x+2t)\cdot 3 + (-3y)\cdot 0 = 2 + 5\cdot 3 = 17.$$`,
            r`**Calcule as derivadas parciais de $v = -3y$ e monte $a_y$:** $\frac{\partial v}{\partial t} = 0$, $\frac{\partial v}{\partial x} = 0$, $\frac{\partial v}{\partial y} = -3$. No ponto $(1,2)$, $v = -6$: $$a_y = 0 + u(0) + v(-3) = (-6)(-3) = 18.$$`,
          ],
          answer: r`$\vec a(1, 2, 1) = (17,\,18)$`,
          pitfalls: [
            r`Esquecer de multiplicar $\dfrac{\partial u}{\partial x}$ por $u$ na aceleração convectiva: não é só derivar no espaço, é $u\dfrac{\partial u}{\partial x} + v\dfrac{\partial u}{\partial y}$.`,
          ],
        },
        {
          type: "text",
          text: r`Além de transladar e acelerar, um elemento de fluido pode **girar** em torno do próprio centro. Medimos essa rotação pela **vorticidade**:`,
        },
        {
          type: "formula",
          title: "Vorticidade e potencial de velocidades",
          text: r`$$\vec\omega = \nabla\times\vec V \qquad\Longrightarrow\qquad \text{no plano 2D: }\omega_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y}$$ A taxa de rotação da partícula é $\Omega_z = \frac{1}{2}\omega_z$. Quando $\vec\omega = \vec 0$ em toda parte, o escoamento é **irrotacional**, e existe uma função escalar $\phi$ (**potencial de velocidades**) tal que $\vec V = \nabla\phi$ (ou seja, $u = \frac{\partial\phi}{\partial x}$ e $v = \frac{\partial\phi}{\partial y}$).`,
        },
        {
          type: "checkpoint",
          question: r`No escoamento de cisalhamento simples $u = 4y$, $v = 0$ (linhas de corrente perfeitamente retas e paralelas), a vorticidade é zero?`,
          options: [
            {
              label: r`Sim, porque a água se move em linha reta e não faz curvas`,
              feedback: r`Armadilha clássica! Imagine colocar um palito vertical dentro desse escoamento: a ponta de cima (maior $y$) anda mais rápido que a de baixo, fazendo o palito **girar** no sentido horário!`,
            },
            {
              label: r`Não: $\omega_z = -4 \ne 0$, logo o escoamento é rotacional`,
              correct: true,
              feedback: r`Exato! Calculando $\omega_z = \dfrac{\partial v}{\partial x} - \dfrac{\partial u}{\partial y} = 0 - 4 = -4$. A taxa de rotação é $\Omega_z = -2\text{ rad/s}$ (sentido horário).`,
            },
          ],
        },
      ],
    },
    {
      id: "continuidade",
      title: "Continuidade diferencial e função corrente",
      blocks: [
        {
          type: "text",
          text: r`Aplicando a conservação de massa ao cubinho infinitesimal $(dx, dy, dz)$, obtemos a forma diferencial da equação da continuidade. Para fluidos incompressíveis ($\rho$ constante), ela diz que o **divergente** da velocidade é nulo — ou seja, não há acúmulo nem "sumidouro" de volume em ponto algum:`,
        },
        {
          type: "formula",
          title: "Equação da continuidade diferencial",
          text: r`$$\frac{\partial\rho}{\partial t} + \nabla\cdot(\rho\vec V) = 0 \qquad\Longrightarrow\qquad \text{incompressível: }\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0.$$`,
        },
        {
          type: "text",
          text: r`Em escoamentos **bidimensionais e incompressíveis** ($\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0$), podemos simplificar o problema trocando duas funções desconhecidas ($u$ e $v$) por uma única função escalar, a **função corrente $\psi(x,y)$**:`,
        },
        {
          type: "formula",
          title: "Função corrente (2D incompressível)",
          text: r`$$u = \frac{\partial\psi}{\partial y}, \qquad v = -\frac{\partial\psi}{\partial x}$$ As curvas onde $\psi = \text{constante}$ são exatamente as **linhas de corrente**, e a vazão volumétrica por unidade de profundidade entre duas linhas vale $|\psi_2 - \psi_1|$.`,
        },
        {
          type: "compare",
          title: "Não confunda Potencial (φ) com Função Corrente (ψ)",
          left: {
            label: "Potencial de velocidades (φ)",
            tone: "neutral",
            items: [
              r`Existe quando o escoamento é **irrotacional** ($\vec\omega = 0$).`,
              r`$u = \dfrac{\partial\phi}{\partial x}$ e $v = \dfrac{\partial\phi}{\partial y}$ (mesma variável, sem sinal menos).`,
              r`Se também for incompressível, $\nabla^2\phi = 0$ (Laplace).`,
            ],
          },
          right: {
            label: "Função corrente (ψ)",
            tone: "good",
            items: [
              r`Existe quando o escoamento é **2D incompressível** ($\nabla\cdot\vec V = 0$).`,
              r`$u = \dfrac{\partial\psi}{\partial y}$ e $v = -\dfrac{\partial\psi}{\partial x}$ (derivada cruzada e sinal menos em $v$).`,
              r`Satisfaz a continuidade **automaticamente**: $\psi_{xy} - \psi_{yx} = 0$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando v e a função corrente ψ",
          open: true,
          statement: r`Em um escoamento 2D incompressível em regime permanente, a componente horizontal é $u = 3x^2 - y$. Determine uma expressão possível para $v(x, y)$ (supondo $v = 0$ quando $y = 0$) e encontre a função corrente $\psi(x, y)$.`,
          understand: r`Primeiro usamos $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0$ para achar $v$. Depois integramos $u = \frac{\partial\psi}{\partial y}$ e $v = -\frac{\partial\psi}{\partial x}$ para montar $\psi$.`,
          steps: [
            r`**Use a continuidade para achar $\dfrac{\partial v}{\partial y}$:** $$\frac{\partial v}{\partial y} = -\frac{\partial u}{\partial x} = -\frac{\partial}{\partial x}(3x^2 - y) = -6x.$$`,
            r`**Integre em $y$** (lembrando que a "constante" de integração pode depender de $x$): $$v(x, y) = \int (-6x)\,dy = -6xy + f(x).$$ Como $v = 0$ em $y = 0$, temos $f(x) = 0$, logo $v = -6xy$.`,
            r`**Integre $u = \dfrac{\partial\psi}{\partial y}$ em relação a $y$:** $$\psi(x, y) = \int (3x^2 - y)\,dy = 3x^2 y - \frac{y^2}{2} + g(x).$$`,
            r`**Use $v = -\dfrac{\partial\psi}{\partial x}$ para achar $g(x)$:** $$-\frac{\partial\psi}{\partial x} = -(6xy + g'(x)) = -6xy - g'(x).$$ Comparando com $v = -6xy$, vem $g'(x) = 0$, ou seja, $g(x) = C$ (constante).`,
          ],
          answer: r`$v(x, y) = -6xy$ e $\psi(x, y) = 3x^2 y - \dfrac{y^2}{2} + C$`,
          pitfalls: [
            r`Colocar apenas uma constante numérica $C$ ao integrar em $y$ uma equação com derivadas parciais: a constante em relação a $y$ é uma função arbitrária $f(x)$ ou $g(x)$!`,
          ],
        },
      ],
    },
    {
      id: "navier-stokes",
      title: "Equação de Navier-Stokes e soluções exatas",
      blocks: [
        {
          type: "text",
          text: r`Quando escrevemos a 2ª Lei de Newton para um cubinho de fluido newtoniano (onde a tensão viscosa é proporcional à taxa de deformação) e incompressível, chegamos à equação central de toda a Mecânica dos Fluidos:`,
        },
        {
          type: "formula",
          title: "Equação de Navier-Stokes (incompressível, viscosidade constante)",
          text: r`$$\underbrace{\rho\frac{D\vec V}{Dt}}_{\text{inércia}} = \underbrace{-\nabla p}_{\text{pressão}} + \underbrace{\rho\vec g}_{\text{peso}} + \underbrace{\mu\nabla^2\vec V}_{\text{viscosidade}}$$ Se desprezarmos a viscosidade ($\mu = 0$), obtemos a **equação de Euler**, que integrada ao longo de uma linha de corrente em regime permanente reproduz exatamente a equação de **Bernoulli**.`,
        },
        {
          type: "text",
          text: r`Por causa do termo não linear $(\vec V\cdot\nabla)\vec V$, Navier-Stokes em geral exige simulação numérica. Mas em geometrias simples com escoamento laminar totalmente desenvolvido, os termos não lineares **zeram** e conseguimos soluções exatas famosas:`,
        },
        {
          type: "recipe",
          title: "Como resolver casos exatos (Couette e Poiseuille)",
          steps: [
            r`**Assuma escoamento laminar, permanente e totalmente desenvolvido paralelo ao eixo $x$:** $v = w = 0$ e $\frac{\partial u}{\partial t} = 0$.`,
            r`**Aplique a continuidade:** $\frac{\partial u}{\partial x} = 0 \implies$ $u$ só depende da coordenada transversal ($y$ ou $r$). Isso zera toda a aceleração convectiva ($u\frac{\partial u}{\partial x} = 0$)!`,
            r`**Integre a equação diferencial que sobrou** (equilíbrio direto entre gradiente de pressão e termo viscoso) e aplique a **condição de não escorregamento**: o fluido colado à parede tem a mesma velocidade da parede.`,
          ],
        },
        {
          type: "formula",
          title: "Duas soluções clássicas: Couette e Hagen-Poiseuille",
          text: r`**Couette** (duas placas planas separadas por $h$, inferior fixa, superior a $U$, sem $\frac{dp}{dx}$): $$u(y) = \frac{Uy}{h}, \qquad \tau = \frac{\mu U}{h}\;\text{(constante)}.$$ **Hagen-Poiseuille em tubo circular** (raio $R$, queda de pressão $-\frac{dp}{dx} > 0$): $$u(r) = u_{\max}\left(1 - \frac{r^2}{R^2}\right), \qquad u_{\text{méd}} = \frac{u_{\max}}{2}, \qquad Q = \frac{\pi R^4}{8\mu}\left(-\frac{dp}{dx}\right), \qquad \tau_w = \frac{R}{2}\left(-\frac{dp}{dx}\right).$$`,
        },
        {
          type: "intuition",
          title: "O poder da 4ª potência em Poiseuille",
          text: r`Repare no $R^4$ na fórmula da vazão $Q$: a vazão é extremamente sensível ao raio do tubo! Se uma tubulação ou vaso sanguíneo tiver seu raio reduzido pela metade, manter a mesma vazão $Q$ passa a exigir **$2^4 = 16$ vezes mais** queda de pressão por metro.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Escoamento laminar num capilar (Poiseuille)",
          open: true,
          statement: r`Óleo ($\mu = 0{,}05\text{ Pa}\cdot\text{s}$) escoa em regime laminar e permanente dentro de um tubo horizontal de raio $R = 2\text{ mm}$ e comprimento $L = 1{,}0\text{ m}$, sob uma diferença de pressão $\Delta p = 4000\text{ Pa}$. Calcule a vazão $Q$, a velocidade média $u_{\text{méd}}$ e a tensão de cisalhamento na parede $\tau_w$.`,
          understand: r`Como o tubo é circular e o escoamento é laminar sob queda de pressão constante, temos $-\frac{dp}{dx} = \frac{\Delta p}{L} = 4000\text{ Pa/m}$. Basta usar as relações de Hagen-Poiseuille em unidades do SI ($R = 2\times 10^{-3}\text{ m}$).`,
          steps: [
            r`**Calcule a vazão volumétrica $Q$:** $$Q = \frac{\pi R^4}{8\mu}\left(-\frac{dp}{dx}\right) = \frac{\pi\,(2\times 10^{-3})^4}{8 \cdot 0{,}05}\cdot 4000 = \frac{\pi \cdot 16\times 10^{-12}}{0{,}4}\cdot 4000 = 1{,}6\pi\times 10^{-7} \approx 5{,}03\times 10^{-7}\text{ m}^3/\text{s}.$$`,
            r`**Calcule a velocidade média:** com $A = \pi R^2 = \pi(4\times 10^{-6})\text{ m}^2$: $$u_{\text{méd}} = \frac{Q}{A} = \frac{1{,}6\pi\times 10^{-7}}{4\pi\times 10^{-6}} = 0{,}04\text{ m/s}\;(\text{e } u_{\max} = 2 u_{\text{méd}} = 0{,}08\text{ m/s}).$$`,
            r`**Calcule a tensão na parede $\tau_w$:** $$\tau_w = \frac{R}{2}\left(-\frac{dp}{dx}\right) = \frac{2\times 10^{-3}}{2}\cdot 4000 = 4{,}0\text{ Pa}.$$`,
          ],
          answer: r`$Q \approx 5{,}03\times 10^{-7}\text{ m}^3/\text{s}$, $u_{\text{méd}} = 0{,}04\text{ m/s}$ e $\tau_w = 4{,}0\text{ Pa}$`,
          takeaway: r`Lembre da ligação rápida: $\tau_w = \frac{R}{2}\left(-\frac{dp}{dx}\right)$ vem direto de um simples balanço de força entre a pressão empurrando o cilindro de fluido ($\Delta p \cdot \pi R^2$) e o atrito segurando na casca externa ($\tau_w \cdot 2\pi R L$).`,
        },
        {
          type: "checkpoint",
          question: r`Num escoamento de Poiseuille laminar em tubo circular com **vazão $Q$ fixa**, se trocarmos o tubo por outro de raio **metade** do original (mesmo fluido e mesmo comprimento), o que acontece com a queda de pressão $\Delta p$ necessária?`,
          options: [
            {
              label: r`Aumenta $4$ vezes`,
              feedback: r`$4$ vezes seria a redução da área $\pi R^2$. Mas a velocidade máxima também cai com $R^2$ — o efeito combinado dá $R^4$!`,
            },
            {
              label: r`Aumenta $16$ vezes`,
              correct: true,
              feedback: r`Exato! Como $Q = \dfrac{\pi R^4 \Delta p}{8\mu L}$, isolando $\Delta p$ vemos que $\Delta p \propto \dfrac{1}{R^4}$. Reduzindo $R$ à metade, $\Delta p$ multiplica por $2^4 = 16$.`,
            },
            {
              label: r`Aumenta $2$ vezes`,
              feedback: r`Não! A relação com o raio na fórmula de Hagen-Poiseuille é à quarta potência ($R^4$), não linear.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Condição de continuidade para escoamento incompressível.`, r`Divergente.`, [r`$\nabla\cdot\vec V=0$.`], r`$\nabla\cdot\vec V=0$`),
      ex(r`$u=2x$, $v=-2y$ é incompressível?`, r`Some as derivadas.`, [r`$2-2=0$.`], r`Sim`),
      ex(r`Fórmula da vorticidade no plano.`, r`Rotacional.`, [r`$\omega_z=\frac{\partial v}{\partial x}-\frac{\partial u}{\partial y}$.`], r`$\omega_z=v_x-u_y$`),
      ex(r`O que é a aceleração convectiva?`, r`Mudança de posição.`, [r`Variação de velocidade por mudar de ponto num campo não uniforme, mesmo em regime permanente.`], r`$(\vec V\cdot\nabla)\vec V$`),
      ex(r`Perfil de velocidades no escoamento de Couette.`, r`Placa móvel.`, [r`Linear.`], r`$u=Uy/h$`),
    ],
    [
      ex(r`$u=x$, $v=y$ é incompressível?`, r`$1+1$.`, [r`Divergente $2$.`], r`Não`),
      ex(r`Aceleração de $u=2x$, $v=-2y$ no ponto $(1,1)$.`, r`$a_x=u u_x+vu_y$.`, [r`$a_x=2x\cdot2=4$; $a_y=(-2y)(-2)=4$.`], r`$(4,4)$`),
      ex(r`$\psi=xy$. Velocidades?`, r`$u=\psi_y$, $v=-\psi_x$.`, [r`$u=x$, $v=-y$.`], r`$u=x$, $v=-y$`),
      ex(r`Vorticidade de $u=y$, $v=0$.`, r`$\omega_z=0-1$.`, [r`Diferente de zero.`], r`$\omega_z=-1$: rotacional`),
      ex(r`Relação entre velocidade média e máxima no Poiseuille em tubo.`, r`Perfil parabólico.`, [r`Metade.`], r`$u_{med}=u_{max}/2$`),
    ],
    [
      ex(r`Couette com $U=2$ m/s, $h=2$ mm, $\mu=0{,}1$ Pa·s. Tensão?`, r`$\frac{\mu U}{h}$.`, [r`$\frac{0{,}2}{0{,}002}$.`], r`$100$ Pa`),
      ex(r`$u=3x^2$ (2D incompressível). Ache $v$.`, r`$v_y=-u_x$.`, [r`$\frac{\partial v}{\partial y}=-6x$.`], r`$v=-6xy+f(x)$`),
      ex(r`Se o escoamento é irrotacional e incompressível, que equação o potencial satisfaz?`, r`$\nabla\cdot\nabla\phi$.`, [r`Laplace.`], r`$\nabla^2\phi=0$`),
      ex(r`Linhas $\psi=2$ e $\psi=5$ m²/s. Vazão entre elas (por metro)?`, r`Diferença.`, [r`$5-2$.`], r`$3$ m³/s por metro`),
      ex(r`O que diz cada termo de Navier-Stokes?`, r`Lado direito.`, [r`Inércia $=$ gradiente de pressão $+$ peso $+$ viscosidade.`], r`Inércia, pressão, gravidade e viscosidade`),
    ],
    [
      ex(r`Poiseuille: $R=1$ mm, $\mu=0{,}001$ Pa·s, $-\frac{dp}{dx}=1000$ Pa/m. Vazão?`, r`$\frac{\pi R^4}{8\mu}\left(-\frac{dp}{dx}\right)$.`, [r`$\frac{\pi\cdot10^{-12}\cdot1000}{0{,}008}$.`], r`$\approx3{,}9\times10^{-7}$ m³/s`),
      ex(r`Tensão na parede nesse tubo.`, r`$\frac R2\left(-\frac{dp}{dx}\right)$.`, [r`$0{,}0005\cdot1000$.`], r`$0{,}5$ Pa`),
      ex(r`De onde vem Bernoulli?`, r`Euler.`, [r`Integrando a equação de Euler (Navier-Stokes sem viscosidade) ao longo de uma linha de corrente, em regime permanente e incompressível.`], r`Da equação de Euler integrada`),
      ex(r`Em $u=y$, $v=0$, o fluido gira e deforma. Taxa de rotação?`, r`Metade da vorticidade.`, [r`$\frac12\omega_z=-\frac12$.`], r`$-\frac12$ rad/s (horário)`),
      ex(r`Por que $\psi$ só existe em 2D incompressível (ou axissimétrico)?`, r`Construção.`, [r`Ela é feita para satisfazer identicamente a continuidade com duas componentes.`], r`É construída a partir da continuidade 2D`),
    ],
  ],
  moreTopics: [],
};

export const analiseDimensional: Lesson = {
  slug: "analise-dimensional",
  title: "Análise Dimensional",
  summary: "Dimensões, teorema dos Pi de Buckingham, números adimensionais e semelhança de modelos.",
  goals: [
    "Escrever dimensões de grandezas físicas",
    "Aplicar o teorema dos Pi de Buckingham",
    "Interpretar Reynolds, Froude, Mach, Euler e Weber",
    "Escalar modelos por semelhança de Reynolds ou de Froude",
  ],
  sections: [
    {
      id: "intro-dimensional",
      title: "Por que reduzir variáveis com adimensionais?",
      blocks: [
        {
          type: "text",
          text: r`Imagine tentar descobrir experimentalmente a força de arrasto sobre um carro ou submarino variando um parâmetro de cada vez: velocidade $V$, tamanho $D$, densidade $\rho$ e viscosidade $\mu$. Se você testar $10$ valores de cada um, precisará de $10^4 = 10\,000$ ensaios! A **Análise Dimensional** resolve isso mostrando que um fenômeno físico não depende das unidades humanas (metros, segundos, quilos), e sim apenas de **grupos sem unidade** (adimensionais). Com isso, aqueles $10\,000$ testes viram **uma única curva universal** com $10$ pontos!`,
        },
      ],
    },
    {
      id: "buckingham",
      title: "Homogeneidade dimensional e Teorema dos Pi",
      blocks: [
        {
          type: "text",
          text: r`Toda equação física válida precisa ser **dimensionalmente homogênea**: todos os termos somados ou igualados devem ter exatamente as mesmas dimensões. Em Mecânica dos Fluidos (sem transferência de calor), todas as grandezas se escrevem com três dimensões básicas: **Massa ($M$)**, **Comprimento ($L$)** e **Tempo ($T$)**:`,
        },
        {
          type: "formula",
          title: "Dimensões básicas mais usadas (sistema MLT)",
          text: r`$$[V]=LT^{-1}, \quad [a]=LT^{-2}, \quad [F]=MLT^{-2}, \quad [p]=ML^{-1}T^{-2}, \quad [\rho]=ML^{-3}, \quad [\mu]=ML^{-1}T^{-1}, \quad [\nu]=L^2T^{-1}, \quad [P]=ML^2T^{-3}.$$`,
        },
        {
          type: "formula",
          title: "Teorema dos Pi de Buckingham",
          text: r`Se um problema físico envolve $n$ variáveis e $k$ dimensões fundamentais independentes (quase sempre $k=3$: $M, L, T$), ele pode ser reduzido a **$n - k$ grupos adimensionais $\Pi$** independentes: $$\Pi_1 = \varphi(\Pi_2, \Pi_3, \dots, \Pi_{n-k}).$$`,
        },
        {
          type: "recipe",
          title: "Passo a passo: método das variáveis repetidas",
          steps: [
            r`**Conte $n$ e $k$:** liste todas as $n$ variáveis do enunciado e quantas dimensões básicas ($M, L, T$) aparecem. O número de grupos será $n - k$.`,
            r`**Escolha $k$ variáveis repetidas** que contenham juntas todas as dimensões presentes e que **não formem um grupo adimensional entre si**. Na dúvida, escolha uma geométrica ($D$ ou $L$), uma cinemática ($V$) e uma dinâmica ($\rho$). **Dica:** nunca escolha a variável dependente (ex.: a força $F$ que você quer isolar) como repetida!`,
            r`**Monte cada grupo $\Pi$** combinando uma das $n-k$ variáveis restantes com as repetidas elevadas a expoentes $a, b, c$ (ex.: $\Pi_1 = F\,\rho^a V^b D^c$).`,
            r`**Zere os expoentes de $M$, $L$ e $T$** para descobrir $a, b, c$ e confira no final se todas as dimensões realmente se cancelaram.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Encontrando os grupos do arrasto numa esfera",
          open: true,
          statement: r`A força de arrasto $F$ sobre uma esfera lisa depende de $\rho$, $V$, $D$ e $\mu$. Use o Teorema dos $\Pi$ de Buckingham para encontrar os grupos adimensionais do problema.`,
          understand: r`Temos $n = 5$ variáveis ($F, \rho, V, D, \mu$) e $k = 3$ dimensões ($M, L, T$), portanto encontraremos $5 - 3 = 2$ grupos adimensionais. Escolhemos $\rho$, $V$ e $D$ como variáveis repetidas e deixamos $F$ e $\mu$ para formar $\Pi_1$ e $\Pi_2$.`,
          steps: [
            r`**Monte $\Pi_1$ com a variável $F$:** escrevemos $\Pi_1 = F\,\rho^a V^b D^c$ e substituímos as dimensões: $$[\Pi_1] = (MLT^{-2})(ML^{-3})^a(LT^{-1})^b(L)^c = M^{1+a}\,L^{1-3a+b+c}\,T^{-2-b} = M^0 L^0 T^0.$$`,
            r`**Resolva o sistema para $\Pi_1$:**
- Em $M$: $1 + a = 0 \implies a = -1$.
- Em $T$: $-2 - b = 0 \implies b = -2$.
- Em $L$: $1 - 3(-1) + (-2) + c = 0 \implies 2 + c = 0 \implies c = -2$.
Logo, $\Pi_1 = \dfrac{F}{\rho V^2 D^2}$.`,
            r`**Monte $\Pi_2$ com a variável $\mu$:** escrevemos $\Pi_2 = \mu\,\rho^a V^b D^c$: $$[\Pi_2] = (ML^{-1}T^{-1})(ML^{-3})^a(LT^{-1})^b(L)^c = M^{1+a}\,L^{-1-3a+b+c}\,T^{-1-b} = M^0 L^0 T^0.$$`,
            r`**Resolva o sistema para $\Pi_2$:**
- Em $M$: $1 + a = 0 \implies a = -1$.
- Em $T$: $-1 - b = 0 \implies b = -1$.
- Em $L$: $-1 - 3(-1) + (-1) + c = 0 \implies 1 + c = 0 \implies c = -1$.
Logo, $\Pi_2 = \dfrac{\mu}{\rho V D}$, cujo inverso é o famoso número de Reynolds: $Re = \dfrac{\rho V D}{\mu}$.`,
          ],
          answer: r`$\dfrac{F}{\rho V^2 D^2} = \varphi(Re)$`,
          takeaway: r`Você sempre pode inverter ou multiplicar um $\Pi$ por constante sem perder a adimensionalidade (por isso trocamos $\frac{\mu}{\rho VD}$ pelo clássico $Re = \frac{\rho VD}{\mu}$).`,
        },
        {
          type: "checkpoint",
          question: r`A perda de pressão $\Delta p$ num tubo horizontal depende de $\rho$, $V$, $D$, $\mu$, $L$ e da rugosidade $\varepsilon$ ($n = 7$ variáveis). Quantos grupos adimensionais descrevem o problema?`,
          options: [
            {
              label: r`$3$ grupos`,
              feedback: r`$3$ é o número $k$ de dimensões básicas ($M, L, T$). A quantidade de grupos é $n - k$.`,
            },
            {
              label: r`$4$ grupos`,
              correct: true,
              feedback: r`Isso! Com $n = 7$ variáveis e $k = 3$ dimensões ($M, L, T$), temos $7 - 3 = 4$ grupos: $\dfrac{\Delta p}{\rho V^2} = \varphi\left(Re, \dfrac{L}{D}, \dfrac{\varepsilon}{D}\right)$ — a base do diagrama de Moody!`,
            },
            {
              label: r`$7$ grupos`,
              feedback: r`$7$ é o total de variáveis originais, antes de eliminar as $3$ dimensões fundamentais.`,
            },
          ],
        },
      ],
    },
    {
      id: "numeros",
      title: "Os números adimensionais principais",
      blocks: [
        {
          type: "text",
          text: r`Em quase toda a Mecânica dos Fluidos aparecem os mesmos grupos adimensionais. Cada um deles não é apenas uma fórmula: é o **placar da disputa entre duas forças físicas** no escoamento:`,
        },
        {
          type: "list",
          items: [
            r`**Reynolds** $Re = \dfrac{\rho V L}{\mu} = \dfrac{V L}{\nu}$ — **Inércia / Viscosidade.** Quando $Re$ é pequeno, a viscosidade freia perturbações (escoamento laminar); quando $Re$ é grande, a inércia vence e o escoamento vira turbulento.`,
            r`**Froude** $Fr = \dfrac{V}{\sqrt{g L}}$ — **Inércia / Gravidade.** Governa escoamentos com **superfície livre**, como ondas, canais abertos, vertedouros e cascos de navios.`,
            r`**Mach** $Ma = \dfrac{V}{c}$ — **Velocidade do fluido / Velocidade do som ($c$).** Mede efeitos de compressibilidade; acima de $Ma \approx 0{,}3$ já não podemos considerar $\rho$ constante.`,
            r`**Euler** $Eu = \dfrac{\Delta p}{\rho V^2}$ — **Força de pressão / Inércia.** Muito usado em quedas de pressão, válvulas e cavitação.`,
            r`**Weber** $We = \dfrac{\rho V^2 L}{\sigma}$ — **Inércia / Tensão superficial ($\sigma$).** Importante quando há gotas, bolhas, filmes finos ou jatos capilares.`,
          ],
        },
        {
          type: "intuition",
          title: "Como saber qual número adimensional importa na prova?",
          text: r`Pergunte-se que fenômeno aparece no enunciado: **tubo fechado com atrito** $\to$ Reynolds; **superfície livre, barragem, rio ou navio** $\to$ Froude; **gás em alta velocidade** $\to$ Mach; **gotas ou bolhas pequenas** $\to$ Weber.`,
        },
      ],
    },
    {
      id: "semelhanca",
      title: "Semelhança física e ensaios com modelos",
      blocks: [
        {
          type: "text",
          text: r`Para que o ensaio de um **modelo em escala reduzida** (índice $m$) represente fielmente o **protótipo real** (índice $p$), precisamos de três níveis de semelhança:`,
        },
        {
          type: "list",
          items: [
            r`**Geométrica:** o modelo é uma cópia em escala exata do protótipo, com razão de comprimentos $\lambda = \dfrac{L_m}{L_p}$.`,
            r`**Cinemática:** as linhas de corrente têm o mesmo formato (as velocidades em pontos correspondentes mantêm a mesma razão).`,
            r`**Dinâmica:** os grupos adimensionais dominantes são iguais ($\Pi_m = \Pi_p$), garantindo que as razões de forças sejam idênticas.`,
          ],
        },
        {
          type: "formula",
          title: "Escalas para Reynolds e Froude",
          text: r`**Mesmo $Re$** (com o mesmo fluido, $\nu_m = \nu_p$): $$V_m L_m = V_p L_p \implies V_m = V_p\,\frac{L_p}{L_m} = \frac{V_p}{\lambda}.$$ **Mesmo $Fr$** (com $\lambda = \dfrac{L_m}{L_p}$ e mesmo $g$): $$V_m = V_p\,\sqrt{\lambda}, \qquad \frac{t_m}{t_p} = \sqrt{\lambda}, \qquad \frac{Q_m}{Q_p} = \frac{A_m V_m}{A_p V_p} = \lambda^2 \cdot \lambda^{1/2} = \lambda^{5/2}.$$`,
        },
        {
          type: "warning",
          text: r`Em geral é **impossível** igualar $Re$ e $Fr$ ao mesmo tempo usando o mesmo fluido! Repare nas fórmulas: para um modelo menor ($\lambda < 1$), $Re$ exige velocidade **maior** ($V_m > V_p$), enquanto $Fr$ exige velocidade **menor** ($V_m < V_p$). Em ensaios de navios na água, iguala-se o Froude (para acertar as ondas de superfície) e corrige-se o arrasto viscoso analiticamente.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Escalando um vertedouro de barragem",
          open: true,
          statement: r`Um vertedouro de barragem (superfície livre) com vazão real $Q_p = 1000\text{ m}^3/\text{s}$ será testado em laboratório em escala $1:25$ ($\lambda = \frac{1}{25}$). Qual deve ser a vazão $Q_m$ no modelo? E $1\text{ min}$ medido no modelo corresponde a quanto tempo no protótipo?`,
          understand: r`Como o escoamento num vertedouro tem superfície livre dominada pela gravidade, usamos a **semelhança de Froude** ($Fr_m = Fr_p$), aplicando $\lambda = \frac{1}{25} = 0{,}04$.`,
          steps: [
            r`**Calcule a vazão no modelo usando $\dfrac{Q_m}{Q_p} = \lambda^{5/2}$:** $$\lambda^{5/2} = \left(\frac{1}{25}\right)^{5/2} = \left(\frac{1}{5}\right)^5 = \frac{1}{3125}.$$ Logo: $$Q_m = \frac{1000}{3125} = 0{,}32\text{ m}^3/\text{s}.$$`,
            r`**Calcule a escala de tempo usando $\dfrac{t_m}{t_p} = \lambda^{1/2}$:** $$\frac{t_m}{t_p} = \sqrt{\frac{1}{25}} = \frac{1}{5} \implies t_p = 5\,t_m.$$`,
            r`**Converta $t_m = 1\text{ min}$:** $t_p = 5 \cdot 1\text{ min} = 5\text{ min}$.`,
          ],
          answer: r`$Q_m = 0{,}32\text{ m}^3/\text{s}$, e $1\text{ min}$ no modelo equivale a $5\text{ min}$ no protótipo`,
          takeaway: r`No modelo reduzido por Froude, os acontecimentos passam **mais depressa** (por $\sqrt{\lambda}$), e a vazão despenca muito rápido ($\lambda^{5/2}$).`,
        },
        {
          type: "checkpoint",
          question: r`Você testa um modelo $1:4$ de automóvel ($\lambda = \frac{1}{4}$) em um túnel de vento com o **mesmo ar** da rua, respeitando a semelhança de Reynolds. Se o carro real anda a $25\text{ m/s}$ ($90\text{ km/h}$), qual velocidade de vento precisa no túnel e qual risco surge?`,
          options: [
            {
              label: r`$6{,}25\text{ m/s}$, sem nenhum problema`,
              feedback: r`Você dividiu por $4$ em vez de multiplicar! Na semelhança de Reynolds com o mesmo fluido, $V_m L_m = V_p L_p$: modelo $4$ vezes menor exige vento $4$ vezes mais rápido.`,
            },
            {
              label: r`$100\text{ m/s}$, e já começam efeitos de compressibilidade ($Ma \approx 0{,}3$)!`,
              correct: true,
              feedback: r`Perfeito! $V_m = 25 \cdot 4 = 100\text{ m/s}$. Como a velocidade do som no ar é $c \approx 340\text{ m/s}$, temos $Ma \approx \dfrac{100}{340} \approx 0{,}29 \approx 0{,}3$, onde o ar começa a se comportar como compressível!`,
            },
            {
              label: r`$50\text{ m/s}$, usando $\sqrt{4}$`,
              feedback: r`Raiz quadrada é para a semelhança de **Froude**, não de **Reynolds**.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Dimensões da viscosidade dinâmica.`, r`$\tau=\mu\frac{du}{dy}$.`, [r`$\frac{ML^{-1}T^{-2}}{T^{-1}}$.`], r`$ML^{-1}T^{-1}$`),
      ex(r`O que o número de Reynolds compara?`, r`Duas forças.`, [r`Inércia e viscosidade.`], r`Inércia/viscosidade`),
      ex(r`Quantos grupos com $5$ variáveis e $3$ dimensões?`, r`$n-k$.`, [r`$5-3$.`], r`$2$`),
      ex(r`Quando o número de Froude importa?`, r`Gravidade.`, [r`Escoamentos com superfície livre (ondas, canais, navios).`], r`Com superfície livre`),
      ex(r`A partir de que Mach a compressibilidade importa?`, r`Regra prática.`, [r`Acima de $\approx0{,}3$.`], r`$Ma>0{,}3$`),
    ],
    [
      ex(r`$Re$ para água ($\nu=10^{-6}$) a $1$ m/s num tubo de $0{,}05$ m.`, r`$\frac{VD}{\nu}$.`, [r`$\frac{0{,}05}{10^{-6}}$.`], r`$50\,000$ (turbulento)`),
      ex(r`Navio a $10$ m/s, modelo $1:10$ por Froude. Velocidade do modelo?`, r`$V_p\sqrt{\lambda}$.`, [r`$10\sqrt{0{,}1}$.`], r`$\approx3{,}16$ m/s`),
      ex(r`Dimensões de potência.`, r`Força vezes velocidade.`, [r`$MLT^{-2}\cdot LT^{-1}$.`], r`$ML^2T^{-3}$`),
      ex(r`Modelo $1:5$ com o mesmo fluido, mesmo $Re$. Velocidade do modelo?`, r`$V_m=V_p\frac{L_p}{L_m}$.`, [r`$5$ vezes.`], r`$5V_p$`),
      ex(r`Escreva os grupos do arrasto numa esfera.`, r`$F,\rho,V,D,\mu$.`, [r`Coeficiente de força e Reynolds.`], r`$\frac{F}{\rho V^2D^2}=\varphi(Re)$`),
    ],
    [
      ex(r`Período de um pêndulo depende de $L$, $g$ e $m$. Grupo adimensional?`, r`A massa não combina.`, [r`$T\sqrt{\frac gL}$ é o único grupo, logo é constante.`], r`$T\sqrt{g/L}=$ cte`),
      ex(r`Carro a $25$ m/s, modelo $1:4$ no túnel de ar por Reynolds. Problema?`, r`$V_m=100$ m/s.`, [r`$Ma\approx0{,}3$: compressibilidade começa a aparecer.`], r`$100$ m/s: efeitos de Mach`),
      ex(r`Grupos da perda de pressão num tubo.`, r`$\Delta p,\rho,V,D,\mu,L,\varepsilon$.`, [r`$7-3=4$ grupos.`], r`$\frac{\Delta p}{\rho V^2}=\varphi\left(Re,\frac LD,\frac\varepsilon D\right)$`),
      ex(r`Mesmo $Re$ e mesmo fluido. Razão entre as forças no modelo e no protótipo?`, r`$F\propto\rho V^2L^2$ e $VL$ é constante.`, [r`$(VL)^2$ igual.`], r`As forças são iguais`),
      ex(r`O que o número de Weber mede?`, r`Tensão superficial.`, [r`Inércia contra tensão superficial (gotas, bolhas, jatos).`], r`Inércia/tensão superficial`),
    ],
    [
      ex(r`Vertedouro com modelo $1:25$ por Froude e $1000$ m³/s no protótipo. Vazão no modelo?`, r`$\lambda^{5/2}$.`, [r`$\frac{1000}{25^{2{,}5}}=\frac{1000}{3125}$.`], r`$0{,}32$ m³/s`),
      ex(r`Nesse modelo, $1$ min corresponde a quanto tempo no protótipo?`, r`$\lambda^{1/2}=\frac15$.`, [r`$5$ vezes mais.`], r`$5$ min`),
      ex(r`Velocidade de ondas $c$ depende de $g$, $\lambda$ e da profundidade $h$. Grupos?`, r`$4-2$.`, [r`$\frac{c}{\sqrt{g\lambda}}$ e $\frac h\lambda$.`], r`$\frac{c}{\sqrt{g\lambda}}=\varphi\left(\frac h\lambda\right)$`),
      ex(r`Por que não se iguala $Re$ e $Fr$ num modelo de navio com água?`, r`Escalas de $V$ contrárias.`, [r`$Re$ pede $V_m$ maior; $Fr$ pede $V_m$ menor. Seria preciso um fluido com $\nu$ muito menor.`], r`Exigem escalas de velocidade incompatíveis`),
      ex(r`Grupo adimensional da potência de uma bomba.`, r`$P,\rho,N,D$.`, [r`Coeficiente de potência.`], r`$\frac{P}{\rho N^3D^5}$`),
    ],
  ],
  moreTopics: [],
};
