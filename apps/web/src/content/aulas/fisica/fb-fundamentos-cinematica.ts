import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const fbUnidadesNotacao: Lesson = {
  slug: "unidades-notacao",
  title: "Unidades, notação científica e ordem de grandeza",
  summary:
    "Sistema Internacional (SI), prefixos, conversão de unidades, notação científica, algarismos significativos e análise dimensional.",
  goals: [
    "Usar as unidades fundamentais do Sistema Internacional (SI) e seus prefixos",
    "Converter unidades de comprimento, tempo, velocidade, área e volume sem errar a potência de 10",
    "Escrever números em notação científica e estimar ordens de grandeza",
    "Conferir se uma fórmula faz sentido usando análise dimensional",
  ],
  sections: [
    {
      id: "si-prefixos",
      title: "Sistema Internacional (SI) e prefixos",
      blocks: [
        {
          type: "text",
          text: r`Na física, um número sozinho não diz nada: "5" pode ser $5\text{ mm}$, $5\text{ km}$ ou $5\text{ s}$. Para o mundo todo falar a mesma língua, adotamos o **Sistema Internacional de Unidades (SI)**.`,
        },
        {
          type: "list",
          items: [
            r`**Comprimento:** metro ($\text{m}$)`,
            r`**Massa:** quilograma ($\text{kg}$)`,
            r`**Tempo:** segundo ($\text{s}$)`,
            r`**Corrente elétrica:** ampère ($\text{A}$)`,
            r`**Temperatura:** kelvin ($\text{K}$)`,
          ],
        },
        {
          type: "text",
          text: r`Todas as outras unidades nascem dessas: velocidade é $\text{m/s}$, força é $\text{N}=\text{kg}\cdot\text{m/s}^2$, energia é $\text{J}=\text{N}\cdot\text{m}$ e potência é $\text{W}=\text{J/s}$. Quando os números ficam muito grandes ou muito pequenos, usamos **prefixos** que representam potências de $10$.`,
        },
        {
          type: "formula",
          title: "Prefixos mais usados na física",
          text: r`$$\text{G (giga)}=10^9,\quad \text{M (mega)}=10^6,\quad \text{k (quilo)}=10^3$$ $$\text{c (centi)}=10^{-2},\quad \text{m (mili)}=10^{-3},\quad \mu\text{ (micro)}=10^{-6},\quad \text{n (nano)}=10^{-9}$$`,
        },
        {
          type: "warning",
          text: r`**Atenção com o quilograma:** a unidade padrão de massa no SI já tem o prefixo "quilo" ($\text{kg}$), e não o grama ($\text{g}$). Em fórmulas como $F=ma$ ou $E_c=\frac{1}{2}mv^2$, converta sempre a massa para $\text{kg}$ ($1\text{ kg}=1000\text{ g}$).`,
        },
      ],
    },
    {
      id: "conversoes",
      title: "Conversão de unidades sem decorar",
      blocks: [
        {
          type: "text",
          text: r`O jeito mais seguro de converter qualquer unidade é multiplicar por frações que valem $1$ (como $\frac{1000\text{ m}}{1\text{ km}}$) até a unidade antiga cancelar. Para velocidade, área e volume, três relações aparecem em quase toda prova:`,
        },
        {
          type: "formula",
          title: "Conversões campeãs de prova",
          text: r`$$\text{km/h} \xrightarrow{\div\,3{,}6} \text{m/s},\qquad \text{m/s} \xrightarrow{\times\,3{,}6} \text{km/h}$$ $$1\text{ m}^2 = 10^4\text{ cm}^2,\qquad 1\text{ m}^3 = 1000\text{ L} = 10^6\text{ cm}^3,\qquad 1\text{ L}=1\text{ dm}^3$$`,
        },
        {
          type: "warning",
          text: r`**Erro clássico em área e volume:** $1\text{ m}=100\text{ cm}$, mas $1\text{ m}^2$ **não** é $100\text{ cm}^2$! Como a unidade está ao quadrado, o fator também vai ao quadrado: $(10^2)^2=10^4\text{ cm}^2$. Para volume, vai ao cubo: $(10^2)^3=10^6\text{ cm}^3$.`,
        },
        {
          type: "example",
          statement: r`Um carro anda a $90\text{ km/h}$. Qual é sua velocidade em $\text{m/s}$? E quantos metros ele percorre em $10\text{ s}$?`,
          steps: [
            r`Para passar de $\text{km/h}$ para $\text{m/s}$, dividimos por $3{,}6$: $v=\frac{90}{3{,}6}=25\text{ m/s}$.`,
            r`Por quê $3{,}6$? Porque $\frac{1\text{ km}}{1\text{ h}}=\frac{1000\text{ m}}{3600\text{ s}}=\frac{1}{3{,}6}\text{ m/s}$.`,
            r`Em $10\text{ s}$, a distância percorrida é $25\text{ m/s}\times 10\text{ s}=250\text{ m}$.`,
          ],
          answer: r`$25\text{ m/s}$ e $250\text{ m}$`,
        },
      ],
    },
    {
      id: "notacao-ordem",
      title: "Notação científica e ordem de grandeza",
      blocks: [
        {
          type: "text",
          text: r`Em **notação científica**, escrevemos qualquer número positivo na forma $N\times 10^n$, onde $1 \le N < 10$ e $n$ é um inteiro. Isso evita contar zeros e facilita multiplicar e dividir potências de $10$.`,
        },
        {
          type: "formula",
          title: "Notação científica e ordem de grandeza",
          text: r`$$x = N \times 10^n \quad (1 \le N < 10)$$ A **ordem de grandeza** é a potência de $10$ mais próxima: se $N < \sqrt{10}\approx 3{,}16$, fica $10^n$; se $N \ge 3{,}16$, sobe para $10^{n+1}$.`,
        },
        {
          type: "text",
          text: r`Por que o corte é em $\sqrt{10}\approx 3{,}16$ e não em $5$? Porque na escala de potências de $10$, o ponto médio entre $10^0$ e $10^1$ é $10^{0{,}5}=\sqrt{10}\approx 3{,}16$.`,
        },
        {
          type: "example",
          statement: r`A velocidade da luz no vácuo é $c=300\,000\,000\text{ m/s}$ e o raio da Terra é $R=6\,370\text{ km}$. Escreva ambos em notação científica (em metros) e dê a ordem de grandeza de cada um.`,
          steps: [
            r`$c = 3{,}0\times 10^8\text{ m/s}$. Como $3{,}0 < 3{,}16$, a ordem de grandeza é $10^8\text{ m/s}$.`,
            r`$R = 6\,370\text{ km} = 6\,370\,000\text{ m} = 6{,}37\times 10^6\text{ m}$.`,
            r`Como $6{,}37 \ge 3{,}16$, a ordem de grandeza sobe uma potência: $10^7\text{ m}$.`,
          ],
          answer: r`$c=3{,}0\times 10^8\text{ m/s}$ (OG: $10^8$) e $R=6{,}37\times 10^6\text{ m}$ (OG: $10^7$)`,
        },
      ],
    },
    {
      id: "analise-dimensional",
      title: "Análise dimensional: o detector de fórmulas erradas",
      blocks: [
        {
          type: "text",
          text: r`Você nunca pode somar metros com segundos, nem igualar velocidade a aceleração. Na **análise dimensional**, trocamos cada grandeza por sua dimensão básica — comprimento $[L]$, massa $[M]$ e tempo $[T]$ — e conferimos se os dois lados da equação batem.`,
        },
        {
          type: "formula",
          title: "Dimensões básicas da mecânica",
          text: r`$$[v]=LT^{-1},\qquad [a]=LT^{-2},\qquad [F]=MLT^{-2},\qquad [E]=ML^2T^{-2}$$`,
        },
        {
          type: "example",
          statement: r`Alguém chutou na prova que o período de um pêndulo é $T=2\pi\sqrt{g/L}$. Use análise dimensional para verificar se a fórmula pode estar certa.`,
          steps: [
            r`O lado esquerdo é tempo: $[T]=T$.`,
            r`No lado direito, $2\pi$ não tem unidade. Dentro da raiz, $[g/L]=\frac{LT^{-2}}{L}=T^{-2}$.`,
            r`Tirando a raiz, $\sqrt{T^{-2}}=T^{-1}$, que é inverso de tempo (frequência), não tempo! Logo a fórmula está invertida — o correto tem $\sqrt{L/g}$.`,
          ],
          answer: r`Está incorreta: o lado direito tem dimensão $T^{-1}$, não $T$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Converta $72\text{ km/h}$ para $\text{m/s}$.`,
        r`Divida por $3{,}6$.`,
        [r`$v=\frac{72}{3{,}6}=20\text{ m/s}$.`],
        r`$20\text{ m/s}$`,
        {
          pitfalls: [r`Multiplicar por $3{,}6$ em vez de dividir: lembre que o número em $\text{m/s}$ é sempre menor que em $\text{km/h}$.`],
          takeaway: r`$\text{km/h}\to\text{m/s}$: divide por $3{,}6$; o caminho inverso multiplica.`,
        },
      ),
      exm(
        r`Escreva $0{,}00045\text{ m}$ em notação científica e em milímetros.`,
        r`Desloque a vírgula até ficar um dígito entre $1$ e $9$.`,
        [
          r`Deslocando a vírgula $4$ casas para a direita: $4{,}5\times 10^{-4}\text{ m}$.`,
          r`Como $1\text{ m}=10^3\text{ mm}$, multiplicamos por $10^3$: $4{,}5\times 10^{-1}\text{ mm}=0{,}45\text{ mm}$.`,
        ],
        r`$4{,}5\times 10^{-4}\text{ m}=0{,}45\text{ mm}$`,
        {
          takeaway: r`Número menor que $1$ tem expoente negativo na notação científica.`,
        },
      ),
      exm(
        r`Qual é a ordem de grandeza de $1$ dia, em segundos?`,
        r`Calcule $24\times 60\times 60$, ponha em notação científica e compare com $3{,}16$.`,
        [
          r`$1\text{ dia}=24\times 3600=86\,400\text{ s}=8{,}64\times 10^4\text{ s}$.`,
          r`Como $8{,}64\ge 3{,}16$, a ordem de grandeza é $10^5\text{ s}$.`,
        ],
        r`$10^5\text{ s}$`,
        {
          pitfalls: [r`Responder $10^4\text{ s}$ esquecendo de verificar se $N\ge 3{,}16$.`],
          takeaway: r`Sempre compare a mantissa com $\sqrt{10}\approx 3{,}16$.`,
        },
      ),
    ],
    [
      exm(
        r`Uma piscina tem $25\,000\text{ L}$ de água. Qual é esse volume em $\text{m}^3$ e em $\text{cm}^3$?`,
        r`Use $1\text{ m}^3=1000\text{ L}$ e $1\text{ L}=1000\text{ cm}^3$.`,
        [
          r`Em $\text{m}^3$: $\frac{25\,000}{1000}=25\text{ m}^3$.`,
          r`Em $\text{cm}^3$: $25\,000\times 1000=2{,}5\times 10^7\text{ cm}^3$.`,
        ],
        r`$25\text{ m}^3$ e $2{,}5\times 10^7\text{ cm}^3$`,
        {
          takeaway: r`$1\text{ m}^3=10^3\text{ L}=10^6\text{ cm}^3$.`,
        },
      ),
      exm(
        r`Uma chapa metálica tem área de $400\text{ cm}^2$. Qual é sua área em $\text{m}^2$?`,
        r`Lembre que $1\text{ m}^2=10^4\text{ cm}^2$.`,
        [r`$A=400\times 10^{-4}\text{ m}^2=4\times 10^{-2}\text{ m}^2=0{,}04\text{ m}^2$.`],
        r`$0{,}04\text{ m}^2$`,
        {
          pitfalls: [r`Dividir por $100$ em vez de $10\,000$.`],
          takeaway: r`Para áreas, o fator linear vai ao quadrado.`,
        },
      ),
      exm(
        r`Qual a unidade no SI da constante $k$ na lei de Hooke $F=kx$ (onde $F$ é força e $x$ é deformação)?`,
        r`Isole $k=F/x$ e substitua as unidades do SI.`,
        [
          r`$k=\frac{F}{x}\implies [k]=\frac{\text{N}}{\text{m}}$.`,
          r`Em unidades fundamentais: $\frac{\text{kg}\cdot\text{m/s}^2}{\text{m}}=\text{kg/s}^2$.`,
        ],
        r`$\text{N/m}$ (ou $\text{kg/s}^2$)`,
        {
          takeaway: r`Para descobrir a unidade de uma constante, isole-a na equação.`,
        },
      ),
    ],
    [
      exm(
        r`A densidade do mercúrio é $13{,}6\text{ g/cm}^3$. Converta para $\text{kg/m}^3$.`,
        r`Converta numerador ($\text{g}\to\text{kg}$) e denominador ($\text{cm}^3\to\text{m}^3$) juntos.`,
        [
          r`$13{,}6\,\frac{10^{-3}\text{ kg}}{10^{-6}\text{ m}^3}=13{,}6\times 10^3\text{ kg/m}^3=13\,600\text{ kg/m}^3$.`,
        ],
        r`$13\,600\text{ kg/m}^3$`,
        {
          pitfalls: [r`Dividir por $1000$ em vez de multiplicar por $1000$.`],
          takeaway: r`$1\text{ g/cm}^3=1000\text{ kg/m}^3$.`,
        },
      ),
      exm(
        r`Um coração bate cerca de $70$ vezes por minuto. Qual é a ordem de grandeza do número de batimentos em $1$ ano?`,
        r`Multiplique batimentos/min pelos minutos de $1$ ano ($365\times 24\times 60$).`,
        [
          r`Minutos em $1$ ano: $365\times 24\times 60=525\,600\approx 5{,}26\times 10^5\text{ min}$.`,
          r`Batimentos: $70\times 5{,}26\times 10^5\approx 3{,}68\times 10^7$.`,
          r`Como $3{,}68\ge 3{,}16$, a ordem de grandeza é $10^8$.`,
        ],
        r`$10^8$ batimentos`,
        {
          takeaway: r`Em estimativas de ordem de grandeza, mantenha 2 ou 3 algarismos e arredonde só no final.`,
        },
      ),
      exm(
        r`A força de arrasto do ar sobre um corpo é modelada por $F=\frac{1}{2}C\rho A v^2$, onde $\rho$ é densidade ($\text{kg/m}^3$), $A$ é área e $v$ é velocidade. Qual é a dimensão do coeficiente $C$?`,
        r`Calcule a dimensão de $\rho A v^2$ e compare com $[F]=MLT^{-2}$.`,
        [
          r`$[\rho A v^2]=(ML^{-3})(L^2)(L^2T^{-2})=MLT^{-2}$.`,
          r`Como já é igual a $[F]$, $C$ é adimensional ($[C]=1$).`,
        ],
        r`$C$ é adimensional (sem unidade)`,
        {
          takeaway: r`Coeficientes de arrasto e atrito costumam ser números puros (adimensionais).`,
        },
      ),
    ],
    [
      exm(
        r`A velocidade $v$ de uma onda numa corda tensa depende apenas da tração $T$ (força) e da densidade linear $\mu$ (massa por comprimento, $\text{kg/m}$): $v=k\,T^\alpha\mu^\beta$, com $k$ adimensional. Encontre $\alpha$ e $\beta$.`,
        r`Iguale as potências de $M$, $L$ e $T$ nos dois lados.`,
        [
          r`Lado esquerdo: $M^0 L^1 T^{-1}$.`,
          r`Lado direito: $(MLT^{-2})^\alpha(ML^{-1})^\beta=M^{\alpha+\beta}L^{\alpha-\beta}T^{-2\alpha}$.`,
          r`Comparando $T$: $-2\alpha=-1\implies \alpha=\frac{1}{2}$.`,
          r`Comparando $M$: $\alpha+\beta=0\implies \beta=-\frac{1}{2}$.`,
          r`Conferindo $L$: $\alpha-\beta=\frac{1}{2}-(-\frac{1}{2})=1$. ✓ Logo $v=k\sqrt{T/\mu}$.`,
        ],
        r`$\alpha=\frac{1}{2}$ e $\beta=-\frac{1}{2}$ ($v=k\sqrt{T/\mu}$)`,
        {
          takeaway: r`Análise dimensional permite até deduzir a forma de leis físicas a menos de uma constante numérica.`,
        },
      ),
    ],
  ],
  moreTopics: ["Sistema Internacional", "Notação científica", "Análise dimensional"],
};

export const fbVetoresBasico: Lesson = {
  slug: "vetores-basico",
  title: "Escalares, vetores e leitura de gráficos",
  summary:
    "Grandezas escalares e vetoriais, soma de vetores, decomposição com seno e cosseno e interpretação de gráficos na física.",
  goals: [
    "Diferenciar grandezas escalares e vetoriais no cotidiano e nas equações",
    "Calcular o vetor resultante para vetores na mesma direção, opostos ou perpendiculares",
    "Decompor um vetor em componentes horizontal e vertical usando seno e cosseno",
    "Interpretar inclinação e área sob a curva em gráficos físicos",
  ],
  sections: [
    {
      id: "escalares-vetores",
      title: "Escalar ou vetor?",
      blocks: [
        {
          type: "text",
          text: r`Algumas grandezas ficam completamente definidas só com um número e uma unidade: $2\text{ kg}$ de massa, $30\text{ s}$ de tempo, $25\,^\circ\text{C}$ de temperatura. Essas são **grandezas escalares**.`,
        },
        {
          type: "text",
          text: r`Outras precisam de **módulo** (tamanho), **direção** (reta de ação, ex.: horizontal) e **sentido** (para a direita ou para a esquerda): deslocamento, velocidade, aceleração e força. Essas são **grandezas vetoriais**, representadas por uma seta ($\vec v$, $\vec F$).`,
        },
      ],
    },
    {
      id: "soma-vetores",
      title: "Somando vetores: os 3 casos essenciais",
      blocks: [
        {
          type: "text",
          text: r`Quando duas forças $\vec F_1$ e $\vec F_2$ atuam no mesmo corpo, o resultado não é simplesmente $F_1+F_2$ — depende do ângulo entre elas.`,
        },
        {
          type: "formula",
          title: "Resultante de dois vetores",
          text: r`$$\text{Mesma direção e sentido: } R = A + B$$ $$\text{Sentidos opostos: } R = |A - B|$$ $$\text{Perpendiculares }(90^\circ)\text{: } R = \sqrt{A^2 + B^2}$$`,
        },
        {
          type: "text",
          text: r`Em geral, para qualquer ângulo $\theta$ entre os vetores, vale a lei dos cossenos: $R=\sqrt{A^2+B^2+2AB\cos\theta}$. Os três casos acima são apenas $\theta=0^\circ$, $180^\circ$ e $90^\circ$!`,
        },
        {
          type: "example",
          statement: r`Um barco navega para o leste a $8\text{ m/s}$ enquanto a correnteza o empurra para o norte a $6\text{ m/s}$. Qual é o módulo da velocidade resultante em relação à margem?`,
          steps: [
            r`Leste e norte são perpendiculares ($90^\circ$).`,
            r`Aplicando Pitágoras: $v_R=\sqrt{8^2+6^2}=\sqrt{64+36}=\sqrt{100}=10\text{ m/s}$.`,
          ],
          answer: r`$10\text{ m/s}$`,
        },
      ],
    },
    {
      id: "decomposicao",
      title: "Decomposição: quebrando um vetor em x e y",
      blocks: [
        {
          type: "text",
          text: r`Quando uma força puxa um bloco na diagonal, uma parte dela move o bloco para a frente (componente horizontal) e outra tenta levantá-lo (componente vertical). Quebrar o vetor nos eixos $x$ e $y$ transforma qualquer problema diagonal em duas contas retas.`,
        },
        {
          type: "formula",
          title: "Componentes de um vetor de módulo A",
          text: r`$$A_x = A\cos\theta,\qquad A_y = A\sin\theta$$ (quando $\theta$ é o ângulo entre o vetor e o eixo $x$).`,
        },
        {
          type: "warning",
          text: r`**Regra de ouro:** o **cosseno** fica sempre colado ao ângulo (cateto adjacente); o **seno** fica separado do ângulo (cateto oposto). Se o enunciado der o ângulo com a vertical, $A_y$ leva $\cos\theta$ e $A_x$ leva $\sin\theta$.`,
        },
      ],
    },
    {
      id: "graficos",
      title: "O que um gráfico físico conta",
      blocks: [
        {
          type: "text",
          text: r`Gráficos aparecem em toda a Física Básica. Antes de fazer qualquer conta, olhe para **o que está nos eixos** e lembre de duas ferramentas visuais:`,
        },
        {
          type: "list",
          items: [
            r`**Inclinação da reta** ($\frac{\Delta y}{\Delta x}$): dá a taxa de variação. Em $s\times t$, a inclinação é a **velocidade**; em $v\times t$, é a **aceleração**.`,
            r`**Área sob o gráfico** ($\text{base}\times\text{altura}$, ou triângulo/trapézio): multiplica os eixos. Em $v\times t$, a área é o **deslocamento**; em $F\times d$, a área é o **trabalho**.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Duas forças de $12\text{ N}$ e $5\text{ N}$ atuam no mesmo ponto. Qual é a resultante se tiverem: (a) mesmo sentido; (b) sentidos opostos; (c) ângulo de $90^\circ$?`,
        r`Some no mesmo sentido, subtraia em sentidos opostos e use Pitágoras em $90^\circ$.`,
        [
          r`(a) $R=12+5=17\text{ N}$.`,
          r`(b) $R=12-5=7\text{ N}$.`,
          r`(c) $R=\sqrt{12^2+5^2}=\sqrt{144+25}=\sqrt{169}=13\text{ N}$.`,
        ],
        r`(a) $17\text{ N}$; (b) $7\text{ N}$; (c) $13\text{ N}$`,
        {
          takeaway: r`A resultante de $A$ e $B$ está sempre entre $|A-B|$ e $A+B$.`,
        },
      ),
      exm(
        r`Uma força de $20\text{ N}$ forma $60^\circ$ com a horizontal. Calcule suas componentes horizontal e vertical (use $\cos 60^\circ=0{,}5$ e $\sin 60^\circ\approx 0{,}87$).`,
        r`Horizontal é adjacente ao ângulo ($\cos$); vertical é oposta ($\sin$).`,
        [
          r`$F_x=20\cos 60^\circ=20\cdot 0{,}5=10\text{ N}$.`,
          r`$F_y=20\sin 60^\circ\approx 20\cdot 0{,}87=17{,}4\text{ N}$.`,
        ],
        r`$F_x=10\text{ N}$ e $F_y\approx 17{,}4\text{ N}$`,
        {
          takeaway: r`Adjacente ao ângulo = cosseno; oposto = seno.`,
        },
      ),
      exm(
        r`Classifique como escalar ou vetorial: distância percorrida, deslocamento, energia cinética, aceleração.`,
        r`Pergunte se faz sentido dizer "para onde" a grandeza aponta.`,
        [
          r`Distância percorrida e energia cinética: só precisam de número e unidade $\implies$ escalares.`,
          r`Deslocamento e aceleração: precisam de direção e sentido $\implies$ vetoriais.`,
        ],
        r`Escalares: distância e energia; Vetoriais: deslocamento e aceleração`,
        {
          takeaway: r`Distância é escalar (quanto andou); deslocamento é vetor (do início ao fim em linha reta).`,
        },
      ),
    ],
    [
      exm(
        r`Uma pessoa anda $30\text{ m}$ para o leste, depois $40\text{ m}$ para o norte. Compare a distância percorrida com o módulo do deslocamento.`,
        r`Distância é a soma do caminho; deslocamento é a hipotenusa.`,
        [
          r`Distância percorrida: $30+40=70\text{ m}$.`,
          r`Deslocamento: $|\Delta\vec r|=\sqrt{30^2+40^2}=\sqrt{2500}=50\text{ m}$.`,
        ],
        r`Distância $=70\text{ m}$; deslocamento $=50\text{ m}$`,
        {
          pitfalls: [r`Confundir deslocamento com distância total percorrida.`],
          takeaway: r`Deslocamento só olha o ponto inicial e o ponto final.`,
        },
      ),
      exm(
        r`Um vetor tem componentes $A_x=9$ e $A_y=-12$. Qual é seu módulo?`,
        r`Use Pitágoras: o sinal negativo desaparece ao elevar ao quadrado.`,
        [r`$|\vec A|=\sqrt{9^2+(-12)^2}=\sqrt{81+144}=\sqrt{225}=15$.`],
        r`$15$`,
        {
          takeaway: r`Módulo é sempre positivo: $|\vec A|=\sqrt{A_x^2+A_y^2}$.`,
        },
      ),
      exm(
        r`Num gráfico $v\times t$, a velocidade é constante igual a $12\text{ m/s}$ de $t=0$ até $t=5\text{ s}$. Que grandeza a área sob a curva representa e qual é seu valor?`,
        r`Multiplique as unidades dos eixos: $(\text{m/s})\times\text{s}=\text{m}$.`,
        [
          r`A área de $v\times t$ representa o deslocamento $\Delta s$.`,
          r`Retângulo de base $5\text{ s}$ e altura $12\text{ m/s}$: $\Delta s=5\times 12=60\text{ m}$.`,
        ],
        r`Deslocamento de $60\text{ m}$`,
        {
          takeaway: r`Área de $v\times t$ = deslocamento.`,
        },
      ),
    ],
    [
      exm(
        r`Três forças atuam num objeto: $10\text{ N}$ para a direita, $4\text{ N}$ para a esquerda e $8\text{ N}$ para cima. Qual é o módulo da força resultante?`,
        r`Resolva primeiro o eixo $x$, depois combine com o eixo $y$ por Pitágoras.`,
        [
          r`No eixo $x$: $F_x=10-4=6\text{ N}$ (para a direita).`,
          r`No eixo $y$: $F_y=8\text{ N}$ (para cima).`,
          r`Resultante: $F_R=\sqrt{6^2+8^2}=\sqrt{100}=10\text{ N}$.`,
        ],
        r`$10\text{ N}$`,
        {
          takeaway: r`Com vários vetores, reduza tudo a $F_x$ e $F_y$ primeiro e só no fim aplique Pitágoras.`,
        },
      ),
      exm(
        r`Dois vetores de módulos iguais a $F$ formam entre si um ângulo de $120^\circ$. Qual é o módulo da soma?`,
        r`Use $R=\sqrt{A^2+B^2+2AB\cos 120^\circ}$, com $\cos 120^\circ=-0{,}5$.`,
        [
          r`$R=\sqrt{F^2+F^2+2F^2(-0{,}5)}=\sqrt{2F^2-F^2}=\sqrt{F^2}=F$.`,
        ],
        r`$F$`,
        {
          takeaway: r`Dois vetores iguais a $120^\circ$ têm resultante igual ao próprio módulo $F$.`,
        },
      ),
    ],
    [
      exm(
        r`Um avião aponta para o norte com velocidade $200\text{ km/h}$ em relação ao ar, mas há um vento de $50\text{ km/h}$ soprando do leste para o oeste. Em qual direção o piloto deveria apontar para voar exatamente para o norte, e qual seria sua velocidade em relação ao solo?`,
        r`A componente para o leste do avião precisa cancelar o vento de $50\text{ km/h}$ para o oeste.`,
        [
          r`O piloto aponta para o nordeste formando ângulo $\theta$ com o norte tal que $200\sin\theta=50\implies \sin\theta=0{,}25$ ($\theta\approx 14{,}5^\circ$ a leste do norte).`,
          r`A velocidade para o norte (em relação ao solo) é $v_{\text{solo}}=\sqrt{200^2-50^2}=\sqrt{37\,500}\approx 193{,}6\text{ km/h}$.`,
        ],
        r`$\approx 14{,}5^\circ$ a leste do norte, com $v_{\text{solo}}\approx 193{,}6\text{ km/h}$`,
        {
          takeaway: r`Para anular um vento lateral, incline o vetor velocidade contra o vento.`,
        },
      ),
    ],
  ],
  moreTopics: ["Vetores", "Trigonometria", "Gráficos na física"],
};

export const fbMovimentoUniforme: Lesson = {
  slug: "movimento-uniforme",
  title: "Movimento Uniforme (MU)",
  summary:
    "Referencial, velocidade média, função horária da posição, encontro de móveis, velocidade relativa e gráficos do MU.",
  goals: [
    "Calcular velocidade média e evitar a armadilha da média aritmética de velocidades",
    "Escrever e usar a função horária do Movimento Uniforme",
    "Resolver problemas de encontro e ultrapassagem usando função horária ou velocidade relativa",
    "Ler e construir os gráficos $s\\times t$ e $v\\times t$ do MU",
  ],
  sections: [
    {
      id: "referencial-vm",
      title: "Referencial e velocidade média",
      blocks: [
        {
          type: "text",
          text: r`Estar parado ou em movimento depende do **referencial**: sentado dentro de um ônibus em estrada reta, você está parado em relação ao motorista, mas a $80\text{ km/h}$ em relação à árvore na calçada.`,
        },
        {
          type: "formula",
          title: "Velocidade média",
          text: r`$$v_m = \frac{\Delta s}{\Delta t} = \frac{s - s_0}{t - t_0}$$`,
        },
        {
          type: "warning",
          text: r`**Armadilha famosa:** se você faz a ida de um trajeto a $60\text{ km/h}$ e volta o mesmo trecho a $40\text{ km/h}$, a velocidade média **não** é $50\text{ km/h}$! Você passa mais tempo devagar do que rápido. Calcule sempre $\frac{\text{distância total}}{\text{tempo total}}$ (nesse caso dá $48\text{ km/h}$).`,
        },
      ],
    },
    {
      id: "funcao-horaria",
      title: "Função horária do MU e encontros",
      blocks: [
        {
          type: "text",
          text: r`No **Movimento Uniforme (MU)**, a velocidade é constante e diferente de zero: o corpo percorre distâncias iguais em tempos iguais. A posição em qualquer instante $t$ segue uma equação do 1º grau:`,
        },
        {
          type: "formula",
          title: "Função horária da posição (MU)",
          text: r`$$s(t) = s_0 + v\cdot t$$ Se $v>0$, o movimento é **progressivo** (a favor da trajetória); se $v<0$, é **retrógrado** (contra a trajetória).`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico posição por tempo de dois móveis em MU que se encontram no instante t = 4 s na posição s = 12 m",
            caption: "No gráfico s × t do MU, cada móvel é uma reta. O cruzamento marca o instante e a posição do encontro.",
            x: [0, 6],
            y: [0, 22],
            curves: [
              { f: (t) => 4 + 2 * t, label: "A: s = 4 + 2t", color: 1 },
              { f: (t) => 20 - 2 * t, label: "B: s = 20 − 2t", color: 2 },
            ],
            points: [{ x: 4, y: 12, label: "Encontro (4, 12)" }],
          },
        },
        {
          type: "example",
          statement: r`Dois carros partem no mesmo instante de cidades separadas por $300\text{ km}$, indo um ao encontro do outro, com velocidades constantes de $60\text{ km/h}$ e $90\text{ km/h}$. Depois de quanto tempo eles se encontram e a que distância da primeira cidade?`,
          steps: [
            r`Colocando a origem na primeira cidade: $s_A(t)=60t$ e $s_B(t)=300-90t$.`,
            r`No encontro, $s_A(t)=s_B(t)\implies 60t=300-90t\implies 150t=300\implies t=2\text{ h}$.`,
            r`Posição do encontro: $s_A(2)=60\cdot 2=120\text{ km}$ da primeira cidade.`,
          ],
          answer: r`$2\text{ h}$, a $120\text{ km}$ da primeira cidade`,
        },
      ],
    },
    {
      id: "velocidade-relativa",
      title: "Velocidade relativa (atalho para encontros e ultrapassagens)",
      blocks: [
        {
          type: "text",
          text: r`Em vez de montar duas funções horárias, você pode "sentar" em um dos móveis e olhar como o outro se aproxima ou se afasta:`,
        },
        {
          type: "formula",
          title: "Velocidade relativa em linha reta",
          text: r`$$\text{Sentidos opostos: } v_{\text{rel}} = v_A + v_B \qquad\text{Mesmo sentido: } v_{\text{rel}} = |v_A - v_B|$$`,
        },
        {
          type: "text",
          text: r`No exemplo anterior, os carros se aproximavam em sentidos opostos com $v_{\text{rel}}=60+90=150\text{ km/h}$. Para vencer $300\text{ km}$: $t=300/150=2\text{ h}$ em uma linha!`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Um corredor percorre $400\text{ m}$ em $50\text{ s}$. Qual é sua velocidade média em $\text{m/s}$ e em $\text{km/h}$?`,
        r`Calcule $\Delta s/\Delta t$ e depois multiplique por $3{,}6$.`,
        [
          r`$v_m=\frac{400}{50}=8\text{ m/s}$.`,
          r`Em $\text{km/h}$: $8\times 3{,}6=28{,}8\text{ km/h}$.`,
        ],
        r`$8\text{ m/s}$ ($28{,}8\text{ km/h}$)`,
        {
          takeaway: r`$v_m=\Delta s/\Delta t$, e $\text{m/s}\times 3{,}6=\text{km/h}$.`,
        },
      ),
      exm(
        r`Um móvel obedece a $s=15-3t$ (no SI). Determine a posição inicial, a velocidade e o instante em que passa pela origem ($s=0$).`,
        r`Compare com $s=s_0+vt$ e faça $s=0$.`,
        [
          r`$s_0=15\text{ m}$ e $v=-3\text{ m/s}$ (movimento retrógrado).`,
          r`Para $s=0$: $15-3t=0\implies t=5\text{ s}$.`,
        ],
        r`$s_0=15\text{ m}$, $v=-3\text{ m/s}$ e $t=5\text{ s}$`,
        {
          takeaway: r`O coeficiente de $t$ é sempre a velocidade (com sinal).`,
        },
      ),
      exm(
        r`A luz viaja a $3\times 10^8\text{ m/s}$. Quanto tempo leva para ir do Sol à Terra, distantes $1{,}5\times 10^{11}\text{ m}$?`,
        r`Use $\Delta t=\Delta s/v$.`,
        [
          r`$\Delta t=\frac{1{,}5\times 10^{11}}{3\times 10^8}=0{,}5\times 10^3=500\text{ s}$ (cerca de $8\text{ min }20\text{ s}$).`,
        ],
        r`$500\text{ s}$ ($\approx 8{,}3\text{ min}$)`,
        {
          takeaway: r`Com potências de 10, divida as mantissas e subtraia os expoentes.`,
        },
      ),
    ],
    [
      exm(
        r`Um trem de $200\text{ m}$ de comprimento move-se a $20\text{ m/s}$. Quanto tempo ele leva para atravessar completamente uma ponte de $300\text{ m}$?`,
        r`A travessia completa termina quando a traseira do trem sai da ponte: $\Delta s = L_{\text{trem}}+L_{\text{ponte}}$.`,
        [
          r`$\Delta s=200+300=500\text{ m}$.`,
          r`$\Delta t=\frac{500}{20}=25\text{ s}$.`,
        ],
        r`$25\text{ s}$`,
        {
          pitfalls: [r`Usar apenas $300\text{ m}$ e esquecer o comprimento do próprio trem.`],
          takeaway: r`Em travessia de corpo extenso, some o comprimento do móvel ao da ponte/túnel.`,
        },
      ),
      exm(
        r`Dois ciclistas partem juntos no mesmo sentido a $6\text{ m/s}$ e $9\text{ m/s}$. Depois de quanto tempo a distância entre eles será de $150\text{ m}$?`,
        r`Use a velocidade relativa no mesmo sentido: $v_{\text{rel}}=|v_B-v_A|$.`,
        [
          r`$v_{\text{rel}}=9-6=3\text{ m/s}$.`,
          r`$\Delta t=\frac{150}{3}=50\text{ s}$.`,
        ],
        r`$50\text{ s}$`,
        {
          takeaway: r`Mesmo sentido: subtraia as velocidades.`,
        },
      ),
    ],
    [
      exm(
        r`Um carro vai de A até B ($120\text{ km}$) a $60\text{ km/h}$ e volta de B até A a $40\text{ km/h}$. Qual é a velocidade escalar média da viagem completa?`,
        r`Calcule o tempo de cada trecho separado e depois divida $240\text{ km}$ pelo tempo total.`,
        [
          r`Ida: $t_1=\frac{120}{60}=2\text{ h}$. Volta: $t_2=\frac{120}{40}=3\text{ h}$.`,
          r`Distância total: $240\text{ km}$. Tempo total: $2+3=5\text{ h}$.`,
          r`$v_m=\frac{240}{5}=48\text{ km/h}$.`,
        ],
        r`$48\text{ km/h}$`,
        {
          pitfalls: [r`Fazer $(60+40)/2=50\text{ km/h}$.`],
          takeaway: r`Para distâncias iguais, $v_m=\frac{2v_1v_2}{v_1+v_2}$ (média harmônica).`,
        },
      ),
      exm(
        r`Um carro A sai às 8h a $80\text{ km/h}$. Às 9h, um carro B sai do mesmo ponto no mesmo sentido a $100\text{ km/h}$. A que horas B alcança A?`,
        r`Quando B sai (às 9h), A já está $80\text{ km}$ à frente.`,
        [
          r`Vantagem inicial de A às 9h: $d=80\text{ km}$.`,
          r`Velocidade relativa: $v_{\text{rel}}=100-80=20\text{ km/h}$.`,
          r`Tempo após 9h: $\Delta t=\frac{80}{20}=4\text{ h}\implies$ alcance às $13\text{ h}$.`,
        ],
        r`Às $13\text{ h}$`,
        {
          takeaway: r`Quando um móvel sai depois, avance o primeiro até o instante de largada do segundo.`,
        },
      ),
    ],
    [
      exm(
        r`Um carro de $4\text{ m}$ a $108\text{ km/h}$ ultrapassa um caminhão de $16\text{ m}$ a $72\text{ km/h}$ na mesma direção. Quanto tempo dura a ultrapassagem completa (da frente do carro alcançar a traseira do caminhão até a traseira do carro passar a frente do caminhão) e quanto o carro anda na estrada nesse intervalo?`,
        r`Converta para $\text{m/s}$, some os comprimentos e use $v_{\text{rel}}$.`,
        [
          r`$v_{\text{carro}}=30\text{ m/s}$, $v_{\text{cam}}=20\text{ m/s}\implies v_{\text{rel}}=10\text{ m/s}$.`,
          r`Distância relativa a vencer: $4+16=20\text{ m}\implies \Delta t=\frac{20}{10}=2\text{ s}$.`,
          r`Na estrada, o carro percorre $\Delta s=30\times 2=60\text{ m}$.`,
        ],
        r`$2\text{ s}$ e $60\text{ m}$ na estrada`,
        {
          takeaway: r`Na ultrapassagem, o tempo vem de $v_{\text{rel}}$, mas a distância na estrada usa a velocidade real do carro.`,
        },
      ),
    ],
  ],
  moreTopics: ["Movimento uniforme", "Velocidade média", "Velocidade relativa"],
};

export const fbMuvQuedaLivre: Lesson = {
  slug: "muv-queda-livre",
  title: "Movimento Uniformemente Variado (MUV) e queda livre",
  summary:
    "Aceleração constante, as três equações do MUV (incluindo Torricelli), gráficos e queda livre.",
  goals: [
    "Entender o significado físico da aceleração e dos sinais de velocidade e aceleração",
    "Escolher rapidamente qual das três equações do MUV resolve o problema",
    "Ler gráficos $v\\times t$ e $s\\times t$ de movimentos acelerados e retardados",
    "Resolver problemas de queda livre e lançamento vertical",
  ],
  sections: [
    {
      id: "aceleracao",
      title: "O que é aceleração",
      blocks: [
        {
          type: "text",
          text: r`Se a velocidade muda, existe **aceleração**. Dizer que um carro acelera a $3\text{ m/s}^2$ significa que, a cada $1\text{ s}$, sua velocidade aumenta em $3\text{ m/s}$. No **MUV**, essa variação por segundo é sempre a mesma (aceleração constante).`,
        },
        {
          type: "formula",
          title: "Aceleração média",
          text: r`$$a = \frac{\Delta v}{\Delta t} = \frac{v - v_0}{\Delta t}$$`,
        },
        {
          type: "warning",
          text: r`**Aceleração negativa nem sempre é freada!** O movimento é **acelerado** (módulo da velocidade cresce) quando $v$ e $a$ têm o **mesmo sinal**; é **retardado** (está freando) quando $v$ e $a$ têm **sinais opostos**.`,
        },
      ],
    },
    {
      id: "equacoes-muv",
      title: "As 3 equações do MUV (e como escolher)",
      blocks: [
        {
          type: "text",
          text: r`Todo problema de MUV envolve 5 grandezas: $v_0$, $v$, $a$, $t$ e $\Delta s$. Cada equação deixa uma delas de fora — escolha a equação que **não** precisa da grandeza que o enunciado não deu nem pediu!`,
        },
        {
          type: "formula",
          title: "Equações do MUV",
          text: r`$$v = v_0 + at \qquad (\text{sem }\Delta s)$$ $$\Delta s = v_0 t + \frac{1}{2}at^2 \qquad (\text{sem }v)$$ $$v^2 = v_0^2 + 2a\Delta s \qquad (\text{Torricelli, sem }t)$$`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico velocidade por tempo de um corpo partindo de 2 m/s com aceleração constante de 3 m/s²",
            caption: "No gráfico v × t do MUV, a curva é uma reta: a inclinação é a aceleração e a área (trapézio) é o deslocamento.",
            x: [0, 5],
            y: [0, 16],
            curves: [{ f: (t) => 2 + 3 * t, label: "v(t) = 2 + 3t", color: 1 }],
            area: { top: (t) => 2 + 3 * t, bottom: () => 0, from: 0, to: 4 },
            points: [
              { x: 0, y: 2, label: "v₀ = 2" },
              { x: 4, y: 14, label: "v(4) = 14" },
            ],
          },
        },
        {
          type: "example",
          statement: r`Um carro a $20\text{ m/s}$ pisa no freio com desaceleração constante de $4\text{ m/s}^2$. Qual distância ele percorre até parar?`,
          steps: [
            r`Dados: $v_0=20\text{ m/s}$, $v=0$ (para), $a=-4\text{ m/s}^2$. Não temos nem queremos $t \implies$ **Torricelli**!`,
            r`$0^2 = 20^2 + 2(-4)\Delta s \implies 0 = 400 - 8\Delta s \implies \Delta s = \frac{400}{8} = 50\text{ m}$.`,
          ],
          answer: r`$50\text{ m}$`,
        },
      ],
    },
    {
      id: "queda-livre",
      title: "Queda livre e lançamento vertical",
      blocks: [
        {
          type: "text",
          text: r`Sem resistência do ar, todos os corpos caem com a mesma aceleração da gravidade $g\approx 10\text{ m/s}^2$ (ou $9{,}8\text{ m/s}^2$), **independentemente da massa**. É apenas um MUV na vertical!`,
        },
        {
          type: "formula",
          title: "Queda livre (solto do repouso) e lançamento vertical",
          text: r`$$\text{Queda do repouso: } h = \frac{1}{2}gt^2,\qquad v = gt,\qquad v = \sqrt{2gh}$$ $$\text{Lançamento para cima: } t_{\text{subida}} = \frac{v_0}{g},\qquad H_{\text{máx}} = \frac{v_0^2}{2g}$$`,
        },
        {
          type: "warning",
          text: r`**No ponto mais alto da trajetória:** a velocidade é **zero** ($v=0$), mas a aceleração **não** é zero — a gravidade $g$ continua puxando o corpo para baixo o tempo todo.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Um carro parte do repouso e atinge $24\text{ m/s}$ em $6\text{ s}$ com aceleração constante. Qual é sua aceleração?`,
        r`Use $v=v_0+at$ com $v_0=0$.`,
        [r`$24 = 0 + a\cdot 6 \implies a = 4\text{ m/s}^2$.`],
        r`$4\text{ m/s}^2$`,
        {
          takeaway: r`"Parte do repouso" sempre significa $v_0=0$.`,
        },
      ),
      exm(
        r`Uma pedra é solta do repouso de uma altura de $45\text{ m}$ ($g=10\text{ m/s}^2$). Em quanto tempo ela chega ao chão?`,
        r`Use $h=\frac{1}{2}gt^2$.`,
        [r`$45=\frac{1}{2}\cdot 10\cdot t^2\implies 45=5t^2\implies t^2=9\implies t=3\text{ s}$.`],
        r`$3\text{ s}$`,
        {
          takeaway: r`Em queda livre com $g=10\text{ m/s}^2$, $h=5t^2$.`,
        },
      ),
      exm(
        r`Uma bola é lançada verticalmente para cima a $30\text{ m/s}$ ($g=10\text{ m/s}^2$). Quanto tempo ela leva para atingir a altura máxima?`,
        r`Na altura máxima, $v=0$.`,
        [r`$t_{\text{subida}}=\frac{v_0}{g}=\frac{30}{10}=3\text{ s}$.`],
        r`$3\text{ s}$`,
        {
          takeaway: r`A cada segundo subindo, a velocidade diminui em $10\text{ m/s}$.`,
        },
      ),
    ],
    [
      exm(
        r`Um trem a $10\text{ m/s}$ acelera a $2\text{ m/s}^2$ durante $8\text{ s}$. Que distância ele percorre nesse intervalo?`,
        r`Use $\Delta s=v_0 t+\frac{1}{2}at^2$.`,
        [r`$\Delta s=10\cdot 8+\frac{1}{2}\cdot 2\cdot 8^2=80+64=144\text{ m}$.`],
        r`$144\text{ m}$`,
        {
          takeaway: r`Com $v_0$, $a$ e $t$, $\Delta s=v_0 t+\frac{1}{2}at^2$ resolve direto.`,
        },
      ),
      exm(
        r`Uma bola é lançada para cima a $20\text{ m/s}$ ($g=10\text{ m/s}^2$). Qual é a altura máxima atingida e quanto tempo ela fica no ar até voltar à mão?`,
        r`Use $H_{\text{máx}}=v_0^2/(2g)$ e lembre que o tempo de descida iguala o de subida.`,
        [
          r`$H_{\text{máx}}=\frac{20^2}{2\cdot 10}=\frac{400}{20}=20\text{ m}$.`,
          r`$t_{\text{subida}}=\frac{20}{10}=2\text{ s}\implies t_{\text{total}}=4\text{ s}$.`,
        ],
        r`$20\text{ m}$ e $4\text{ s}$ no ar`,
        {
          takeaway: r`Sem ar, subida e descida são simétricas: $t_{\text{total}}=2t_{\text{subida}}$.`,
        },
      ),
    ],
    [
      exm(
        r`Um motorista a $72\text{ km/h}$ vê um obstáculo a $60\text{ m}$. Seu tempo de reação até pisar no freio é $0{,}5\text{ s}$, e a freada desacelera o carro a $5\text{ m/s}^2$. Ele bate no obstáculo?`,
        r`Some a distância percorrida em MU durante a reação com a distância de freada em MUV.`,
        [
          r`$v_0=72/3{,}6=20\text{ m/s}$.`,
          r`Reação (MU): $d_1=20\cdot 0{,}5=10\text{ m}$.`,
          r`Freada (Torricelli): $0=20^2+2(-5)d_2\implies d_2=40\text{ m}$.`,
          r`Total: $d=10+40=50\text{ m}<60\text{ m}\implies$ **não bate** (para $10\text{ m}$ antes).`,
        ],
        r`Não bate: para a $50\text{ m}$ ($10\text{ m}$ antes do obstáculo)`,
        {
          pitfalls: [r`Esquecer de converter $72\text{ km/h}$ para $\text{m/s}$ ou ignorar a distância durante o tempo de reação.`],
          takeaway: r`Distância de parada = reação (MU) + frenagem (MUV).`,
        },
      ),
      exm(
        r`Um objeto cai do repouso de um prédio e percorre $35\text{ m}$ no último segundo de queda ($g=10\text{ m/s}^2$). Qual é a altura do prédio?`,
        r`A distância percorrida no último segundo é $h(T)-h(T-1)=5T^2-5(T-1)^2$.`,
        [
          r`$5T^2-5(T^2-2T+1)=35\implies 10T-5=35\implies T=4\text{ s}$.`,
          r`Altura total: $H=5\cdot 4^2=80\text{ m}$.`,
        ],
        r`$80\text{ m}$`,
        {
          takeaway: r`Em queda livre, a distância percorrida no $n$-ésimo segundo é $5(2n-1)$ metros.`,
        },
      ),
    ],
    [
      exm(
        r`Um carro A está parado no sinal. No instante em que o sinal abre, ele arranca com $a=2\text{ m/s}^2$ enquanto uma moto B passa por ele a $12\text{ m/s}$ constantes. Em quanto tempo A alcança B e qual é a velocidade de A nesse instante?`,
        r`Iguale $s_A(t)=\frac{1}{2}at^2$ com $s_B(t)=v_B t$.`,
        [
          r`$\frac{1}{2}\cdot 2\cdot t^2=12t\implies t^2-12t=0\implies t=12\text{ s}$ ($t=0$ é a largada).`,
          r`Velocidade de A nesse instante: $v_A=2\cdot 12=24\text{ m/s}$ (o dobro da moto!).`,
        ],
        r`$12\text{ s}$ e $24\text{ m/s}$`,
        {
          takeaway: r`Quando um móvel parte do repouso em MUV e alcança um em MU, sua velocidade no encontro é sempre o dobro da velocidade do MU.`,
        },
      ),
    ],
  ],
  moreTopics: ["MUV", "Equação de Torricelli", "Queda livre"],
};
