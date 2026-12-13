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
          type: "list",
          items: [
            r`**1ª Lei (Inércia):** sem força resultante ($\vec F_R=\vec 0$), um corpo parado continua parado e um corpo em movimento continua em **linha reta com velocidade constante** (MRU). Movimento constante não precisa de força para se manter!`,
            r`**2ª Lei (Dinâmica):** a força resultante causa aceleração proporcional à massa: $\vec F_R=m\vec a$. A unidade de força é o newton ($1\text{ N}=1\text{ kg}\cdot\text{m/s}^2$).`,
            r`**3ª Lei (Ação e reação):** se o corpo A empurra B com força $\vec F$, B empurra A com $-\vec F$ (mesmo módulo, mesma direção, sentidos opostos).`,
          ],
        },
        {
          type: "formula",
          title: "Segunda Lei de Newton",
          text: r`$$\vec F_R = m\vec a$$`,
        },
        {
          type: "warning",
          text: r`**Ação e reação NUNCA se cancelam!** Elas atuam em **corpos diferentes** (uma em A, a outra em B). Para somar ou cancelar forças, elas precisam atuar no **mesmo** corpo.`,
        },
      ],
    },
    {
      id: "forcas-comuns",
      title: "Peso, normal, tração e atrito",
      blocks: [
        {
          type: "text",
          text: r`Quase todo problema de Dinâmica Básica usa apenas quatro forças. Antes de escrever $F_R=ma$, desenhe todas as forças que atuam no bloco (**diagrama de corpo livre**).`,
        },
        {
          type: "formula",
          title: "Peso e força de atrito",
          text: r`$$P = mg \qquad\qquad f_{a,\text{máx}} = \mu_e N \qquad\qquad f_{a,\text{cin}} = \mu_c N$$`,
        },
        {
          type: "list",
          items: [
            r`**Peso ($\vec P$):** puxa sempre verticalmente para baixo. Massa ($m$, em kg) é a mesma na Terra e na Lua; o peso ($P=mg$, em N) muda com $g$.`,
            r`**Normal ($\vec N$):** força de contato da superfície, sempre **perpendicular** a ela. Em superfície horizontal sem forças verticais extras, $N=P$.`,
            r`**Tração ($\vec T$):** força que um fio ou corda faz — sempre **puxando** ao longo do fio.`,
            r`**Atrito ($\vec f_a$):** opõe-se ao deslizamento (ou à tendência de deslizar). Se o corpo não se mexe, o atrito estático vale exatamente o necessário para segurá-lo (até o limite $\mu_e N$).`,
          ],
        },
        {
          type: "example",
          statement: r`Dois blocos A ($2\text{ kg}$) e B ($3\text{ kg}$) estão encostados numa mesa horizontal sem atrito. Uma força horizontal de $20\text{ N}$ empurra o bloco A contra B. Calcule a aceleração do conjunto e a força que A exerce em B.`,
          steps: [
            r`Olhando o conjunto inteiro ($m_{\text{total}}=2+3=5\text{ kg}$): $F_R=m_{\text{total}}a\implies 20=5a\implies a=4\text{ m/s}^2$.`,
            r`Isolando apenas o bloco B (a única força horizontal nele é o empurrão $F_{AB}$ de A): $F_{AB}=m_B a=3\cdot 4=12\text{ N}$.`,
          ],
          answer: r`$a=4\text{ m/s}^2$ e $F_{AB}=12\text{ N}$`,
        },
      ],
    },
    {
      id: "plano-inclinado",
      title: "Plano inclinado sem mistério",
      blocks: [
        {
          type: "text",
          text: r`Numa rampa inclinada de ângulo $\theta$ com a horizontal, inclinamos os eixos junto com a rampa: o peso $\vec P$ se divide em uma componente que **escorrega** pela rampa ($P_x$) e outra que **aperta** a rampa ($P_y$).`,
        },
        {
          type: "formula",
          title: "Componentes do peso no plano inclinado",
          text: r`$$P_x = P\sin\theta \quad (\text{paralela à rampa}),\qquad P_y = P\cos\theta \quad (\text{perpendicular à rampa, }N=P_y)$$`,
        },
        {
          type: "text",
          text: r`Sem atrito, a aceleração de descida é $a=\frac{P\sin\theta}{m}=g\sin\theta$ — não depende da massa do bloco!`,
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
          text: r`Na física, **trabalho ($W$)** é a energia transferida para (ou retirada de) um corpo por meio de uma força ao longo de um deslocamento. Sua unidade no SI é o **joule ($\text{J}=\text{N}\cdot\text{m}$)**.`,
        },
        {
          type: "formula",
          title: "Trabalho de uma força constante",
          text: r`$$W = F\cdot d\cdot \cos\theta$$ onde $\theta$ é o ângulo entre a força $\vec F$ e o deslocamento $\vec d$.`,
        },
        {
          type: "list",
          items: [
            r`$\theta=0^\circ$ ($\cos\theta=1$): trabalho **motor** (positivo, ajuda o movimento).`,
            r`$\theta=90^\circ$ ($\cos\theta=0$): trabalho **nulo** (força normal e força centrípeta não realizam trabalho!).`,
            r`$\theta=180^\circ$ ($\cos\theta=-1$): trabalho **resistente** (negativo, como o atrito freando um bloco).`,
          ],
        },
      ],
    },
    {
      id: "energias-conservacao",
      title: "Energia mecânica e conservação",
      blocks: [
        {
          type: "text",
          text: r`A **energia mecânica ($E_m$)** é a soma da energia de movimento (**cinética**) com as energias armazenadas (**potenciais**):`,
        },
        {
          type: "formula",
          title: "Energias cinética, potencial e mecânica",
          text: r`$$E_c = \frac{1}{2}mv^2,\qquad E_{pg} = mgh,\qquad E_{pe} = \frac{1}{2}kx^2$$ $$E_m = E_c + E_{pg} + E_{pe}$$`,
        },
        {
          type: "text",
          text: r`Se não houver forças dissipativas (atrito, resistência do ar), a energia mecânica **se conserva**: $E_{m,\text{inicial}}=E_{m,\text{final}}$. Isso resolve problemas de montanha-russa, rampas curvas e pêndulos sem precisar calcular aceleração nem tempo!`,
        },
        {
          type: "example",
          statement: r`Um carrinho de montanha-russa parte do repouso de uma altura de $20\text{ m}$ ($g=10\text{ m/s}^2$, sem atrito). Com que velocidade ele passa pelo ponto mais baixo ($h=0$)?`,
          steps: [
            r`Sem atrito, $E_{m,\text{topo}}=E_{m,\text{base}}\implies mgh=\frac{1}{2}mv^2$.`,
            r`A massa $m$ cancela! $v=\sqrt{2gh}=\sqrt{2\cdot 10\cdot 20}=\sqrt{400}=20\text{ m/s}$.`,
          ],
          answer: r`$20\text{ m/s}$`,
        },
      ],
    },
    {
      id: "potencia-rendimento",
      title: "Potência e rendimento",
      blocks: [
        {
          type: "text",
          text: r`Subir uma escada andando ou correndo gasta o mesmo trabalho contra a gravidade, mas correndo exige mais **potência** (energia por segundo). A unidade no SI é o **watt ($1\text{ W}=1\text{ J/s}$)**.`,
        },
        {
          type: "formula",
          title: "Potência média e rendimento",
          text: r`$$P_m = \frac{W}{\Delta t} = \frac{\Delta E}{\Delta t} = F\cdot v,\qquad \eta = \frac{P_{\text{útil}}}{P_{\text{total}}}$$`,
        },
        {
          type: "text",
          text: r`Na conta de luz, a energia aparece em **quilowatt-hora ($\text{kWh}$)**: $E(\text{kWh})=P(\text{kW})\times \Delta t(\text{h})$. Como $1\text{ kW}=1000\text{ W}$ e $1\text{ h}=3600\text{ s}$, vale $1\text{ kWh}=3{,}6\times 10^6\text{ J}$.`,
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
          text: r`**Temperatura** mede o grau de agitação das partículas de um corpo. Já **calor** é a energia térmica que flui espontaneamente do corpo mais quente para o mais frio — ninguém "tem calor", o calor está sempre em trânsito.`,
        },
        {
          type: "formula",
          title: "Conversão entre Celsius, Kelvin e Fahrenheit",
          text: r`$$T_K = T_C + 273 \qquad\qquad \frac{T_C}{5} = \frac{T_F - 32}{9}$$ Para **variações** de temperatura: $\Delta T_K = \Delta T_C$ e $\frac{\Delta T_C}{5}=\frac{\Delta T_F}{9}$.`,
        },
        {
          type: "warning",
          text: r`**Atenção com variações ($\Delta T$):** se a temperatura sobe $10\,^\circ\text{C}$, em Kelvin ela também sobe $10\text{ K}$ (e **não** $283\text{ K}$!).`,
        },
      ],
    },
    {
      id: "calorimetria",
      title: "Calor sensível, calor latente e equilíbrio térmico",
      blocks: [
        {
          type: "text",
          text: r`Quando um corpo recebe calor, duas coisas podem acontecer (nunca ao mesmo tempo numa substância pura): ou a **temperatura muda** (**calor sensível**), ou o **estado físico muda** mantendo a temperatura constante (**calor latente**).`,
        },
        {
          type: "formula",
          title: "Equações fundamentais da calorimetria",
          text: r`$$Q_{\text{sensível}} = m\cdot c\cdot \Delta T \qquad\qquad Q_{\text{latente}} = m\cdot L$$ Em sistema isolado (equilíbrio térmico): $$\sum Q = 0 \quad (\text{calor cedido} + \text{calor recebido} = 0)$$`,
        },
        {
          type: "text",
          text: r`Para a água líquida, vale guardar os valores clássicos: $c_{\text{água}}=1\text{ cal/(g}\cdot^\circ\text{C)}\approx 4{,}2\text{ J/(g}\cdot^\circ\text{C)}$, $L_{\text{fusão}}=80\text{ cal/g}$ (a $0\,^\circ\text{C}$) e $L_{\text{vaporização}}=540\text{ cal/g}$ (a $100\,^\circ\text{C}$).`,
        },
        {
          type: "example",
          statement: r`Misturam-se $200\text{ g}$ de água a $80\,^\circ\text{C}$ com $300\text{ g}$ de água a $30\,^\circ\text{C}$ num recipiente isolado. Qual é a temperatura final de equilíbrio?`,
          steps: [
            r`Pelo equilíbrio térmico, $Q_1+Q_2=0\implies 200\cdot 1\cdot (T_f-80)+300\cdot 1\cdot (T_f-30)=0$.`,
            r`Dividindo por $100$: $2(T_f-80)+3(T_f-30)=0\implies 5T_f-160-90=0\implies 5T_f=250$.`,
            r`$T_f=50\,^\circ\text{C}$.`,
          ],
          answer: r`$50\,^\circ\text{C}$`,
        },
      ],
    },
    {
      id: "propagacao",
      title: "Como o calor se propaga",
      blocks: [
        {
          type: "list",
          items: [
            r`**Condução:** partícula passa agitação para a vizinha, sem transporte de matéria. Predomina nos sólidos (ex.: cabo da panela esquentando).`,
            r`**Convecção:** fluido quente (menos denso) sobe e fluido frio (mais denso) desce. Só ocorre em líquidos e gases (ex.: ar-condicionado no alto da parede).`,
            r`**Irradiação:** ondas eletromagnéticas (infravermelho). É a única que atravessa o **vácuo** (ex.: calor do Sol chegando à Terra).`,
          ],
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
          text: r`Uma **onda** transporta **energia**, não matéria. **Ondas mecânicas** (como o som e ondas na água) precisam de um meio material para se propagar; **ondas eletromagnéticas** (luz, rádio, Wi-Fi, raios X) viajam inclusive no vácuo, a $c=3\times 10^8\text{ m/s}$.`,
        },
        {
          type: "formula",
          title: "Equação fundamental da ondulatória e refração",
          text: r`$$T = \frac{1}{f},\qquad v = \lambda f,\qquad n = \frac{c}{v}$$ onde $f$ é a frequência ($\text{Hz}$), $T$ é o período ($\text{s}$), $\lambda$ é o comprimento de onda ($\text{m}$) e $n$ é o índice de refração do meio.`,
        },
        {
          type: "warning",
          text: r`**Quando uma onda muda de meio (refração):** a velocidade $v$ e o comprimento de onda $\lambda$ mudam, mas a **frequência $f$ nunca muda** — ela depende só da fonte!`,
        },
      ],
    },
    {
      id: "ohm-potencia",
      title: "Corrente, tensão, Lei de Ohm e potência elétrica",
      blocks: [
        {
          type: "text",
          text: r`Num circuito elétrico, a **tensão ($U$, em volts $\text{V}$)** é o "empurrão" elétrico, a **corrente ($i$, em ampères $\text{A}$)** é o fluxo de carga por segundo ($i=\Delta Q/\Delta t$), e a **resistência ($R$, em ohms $\Omega$)** mede a dificuldade que o material oferece à passagem da corrente.`,
        },
        {
          type: "formula",
          title: "1ª Lei de Ohm e potência elétrica",
          text: r`$$U = R\cdot i,\qquad P = U\cdot i = R\cdot i^2 = \frac{U^2}{R}$$`,
        },
        {
          type: "example",
          statement: r`Um chuveiro de $4400\text{ W}$ funciona em $220\text{ V}$. Qual é a corrente elétrica e qual é a resistência do chuveiro?`,
          steps: [
            r`De $P=Ui$: $4400=220\cdot i\implies i=\frac{4400}{220}=20\text{ A}$.`,
            r`De $U=Ri$: $220=R\cdot 20\implies R=11\,\Omega$.`,
          ],
          answer: r`$i=20\text{ A}$ e $R=11\,\Omega$`,
        },
      ],
    },
    {
      id: "serie-paralelo",
      title: "Resistores em série e em paralelo",
      blocks: [
        {
          type: "formula",
          title: "Associação de resistores",
          text: r`$$\text{Série (mesma corrente): } R_{\text{eq}} = R_1 + R_2 + \dots$$ $$\text{Paralelo (mesma tensão): } \frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots \quad\left(\text{para dois: } R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}\right)$$`,
        },
        {
          type: "text",
          text: r`Na sua casa, as tomadas são ligadas em **paralelo**: todas recebem a mesma tensão ($127\text{ V}$ ou $220\text{ V}$) e, se você desliga a TV, a geladeira continua funcionando!`,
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
