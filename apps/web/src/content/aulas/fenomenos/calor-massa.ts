import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const conducao: Lesson = {
  slug: "conducao",
  title: "Condução",
  summary: "Lei de Fourier, resistências térmicas, cilindros, isolamento, aletas, geração interna e regime transiente.",
  goals: [
    "Aplicar a lei de Fourier em paredes planas e cilíndricas",
    "Montar circuitos de resistências térmicas",
    "Usar o raio crítico, aletas e geração interna",
    "Resolver transientes pela capacitância concentrada",
  ],
  sections: [
    {
      id: "fourier",
      title: "Lei de Fourier e resistências",
      blocks: [
        {
          type: "text",
          text: r`Quando você segura o cabo de uma panela quente no fogão, o calor chega à sua mão atravessando o metal sem que o sólido saia do lugar. Esse transporte de energia por agitação molecular em meios parados é a **condução**. Na engenharia, além de calcular esse fluxo, queremos combinar várias camadas (tijolo, isolante, filme de ar) sem precisar reintegrar equações diferenciais toda hora.`,
        },
        {
          type: "intuition",
          title: "Por que o sinal negativo e por que parece eletricidade?",
          text: r`O calor sempre escoa do lado mais quente para o mais frio. Se a temperatura sobe no sentido positivo de $x$ ($\frac{dT}{dx}>0$), o calor anda para trás, contra o gradiente — daí o sinal de menos na Lei de Fourier. E, em regime permanente sem geração, o fluxo $q$ é constante ao longo da parede, exatamente como a corrente elétrica $I$ num fio: $q=\frac{\Delta T}{R_{\text{tot}}}$ faz o mesmo papel da Lei de Ohm $I=\frac{\Delta V}{R}$.`,
        },
        {
          type: "formula",
          title: "Lei de Fourier",
          text: r`$$q=-kA\frac{dT}{dx}$$ Em uma parede plana de espessura $L$ em regime permanente, o perfil de temperatura é linear e a taxa de calor (em W) vira: $$q=\frac{kA\,\Delta T}{L}$$ Aqui, $A$ é a área perpendicular ao fluxo ($\text{m}^2$) e $k$ é a **condutividade térmica** ($\text{W/(m}\cdot\text{K)}$): metais têm $k$ alto (dezenas a centenas, como cobre $\approx400$ e aço $\approx50$); materiais de construção ficam perto de $1$; isolantes como lã de vidro ficam entre $0{,}03$ e $0{,}1$.`,
        },
        {
          type: "formula",
          title: "Analogia elétrica e resistências térmicas",
          text: r`$$q=\frac{\Delta T}{R_{\text{tot}}}$$ Cada mecanismo vira uma resistência em $\text{K/W}$:
- **Parede plana (condução):** $R_{\text{cond}}=\dfrac{L}{kA}$
- **Convecção na superfície:** $R_{\text{conv}}=\dfrac{1}{hA}$
- **Parede cilíndrica (raios $r_1<r_2$, comprimento $L$):** $R_{\text{cil}}=\dfrac{\ln(r_2/r_1)}{2\pi kL}$

Em **série** (camadas atravessadas em sequência pelo mesmo fluxo), somamos as resistências: $R_{\text{tot}}=\sum R_i$. Em **paralelo** (caminhos lado a lado com a mesma $\Delta T$), somamos os inversos: $\dfrac{1}{R_{\text{tot}}}=\sum\dfrac{1}{R_i}$.`,
        },
        {
          type: "recipe",
          title: "Como montar o circuito térmico sem errar",
          steps: [
            r`Identifique a diferença de temperatura total $\Delta T=T_{\text{quente}}-T_{\text{frio}}$ entre os pontos conhecidos.`,
            r`Desenhe o caminho do calor: camadas em sequência ficam em **série**; seções lado a lado ficam em **paralelo**.`,
            r`Calcule cada resistência $R_i$ (não esqueça as convecções nas faces externa e interna, se houver $h$ no enunciado!).`,
            r`Encontre o fluxo $q=\dfrac{\Delta T}{R_{\text{tot}}}$. Para achar a temperatura em qualquer interface intermediária, use $q=\dfrac{T_{\text{antes}}-T_{\text{depois}}}{R_{\text{trecho}}}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Parede composta e temperatura de interface",
          open: true,
          statement: r`Uma parede plana de $A=1\text{ m}^2$ é formada por tijolo ($L_1=0{,}2\text{ m}$, $k_1=0{,}8\text{ W/(m}\cdot\text{K)}$) colado em isolante ($L_2=0{,}05\text{ m}$, $k_2=0{,}04\text{ W/(m}\cdot\text{K)}$). As faces externas estão a $35\,^\circ\text{C}$ (lado do tijolo) e $5\,^\circ\text{C}$ (lado do isolante). Calcule o fluxo de calor $q$ e a temperatura $T_{\text{int}}$ na interface entre o tijolo e o isolante.`,
          understand: r`O calor atravessa primeiro o tijolo e depois o isolante, então as duas camadas estão em série. Calculando $R_1$ e $R_2$, achamos $q$ e depois usamos a queda de temperatura só no tijolo para encontrar $T_{\text{int}}$.`,
          steps: [
            r`**Calcule a resistência do tijolo:** $$R_1=\frac{L_1}{k_1 A}=\frac{0{,}2}{0{,}8\cdot 1}=0{,}25\text{ K/W}.$$`,
            r`**Calcule a resistência do isolante:** $$R_2=\frac{L_2}{k_2 A}=\frac{0{,}05}{0{,}04\cdot 1}=1{,}25\text{ K/W}.$$`,
            r`**Some em série e ache o fluxo:** $R_{\text{tot}}=0{,}25+1{,}25=1{,}5\text{ K/W}$. Com $\Delta T=35-5=30\,^\circ\text{C}$: $$q=\frac{\Delta T}{R_{\text{tot}}}=\frac{30}{1{,}5}=20\text{ W}.$$`,
            r`**Encontre a temperatura na interface:** os mesmos $20\text{ W}$ atravessam o tijolo, então $$T_{\text{int}}=35-q R_1=35-20\cdot 0{,}25=30\,^\circ\text{C}.$$`,
          ],
          answer: r`$q=20\text{ W}$ e $T_{\text{int}}=30\,^\circ\text{C}$`,
          pitfalls: [
            r`Esquecer de converter espessuras de cm para m antes de dividir por $k$.`,
            r`Usar a fórmula $\frac{kA\Delta T}{L}$ para camadas diferentes sem somar as resistências.`,
          ],
          takeaway: r`A camada isolante concentra $25\,^\circ\text{C}$ dos $30\,^\circ\text{C}$ de queda porque tem a maior resistência ($1{,}25$ contra $0{,}25\text{ K/W}$).`,
        },
        {
          type: "compare",
          title: "Parede plana vs. Parede cilíndrica",
          left: {
            label: "Parede plana",
            tone: "neutral",
            items: [
              r`Área $A$ constante ao longo da espessura $L$.`,
              r`Resistência: $R=\dfrac{L}{kA}$.`,
              r`Perfil de temperatura $T(x)$ é uma **reta**.`,
            ],
          },
          right: {
            label: "Cilindro oco",
            tone: "neutral",
            items: [
              r`Área $2\pi r L$ cresce conforme o raio $r$ aumenta.`,
              r`Resistência: $R=\dfrac{\ln(r_2/r_1)}{2\pi kL}$.`,
              r`Perfil de temperatura $T(r)$ é **logarítmico**.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Se você adicionar convecção externa ($h=10\text{ W/(m}^2\cdot\text{K)}$) de um lado da parede de $1\text{ m}^2$ do Exemplo 1, o que acontece com a resistência térmica total?`,
          options: [
            {
              label: r`Soma-se $R_{\text{conv}}=\dfrac{1}{hA}=0{,}1\text{ K/W}$ em série`,
              correct: true,
              feedback: r`Exato! O calor atravessa a parede e depois passa para o fluido por convecção, então $R_{\text{conv}}$ entra em série somando $0{,}1\text{ K/W}$.`,
            },
            {
              label: r`Soma-se $R_{\text{conv}}=hA=10\text{ K/W}$ em série`,
              feedback: r`Cuidado: quanto maior $h$ ou $A$, mais fácil passa o calor, ou seja, **menor** a resistência. Por isso $R_{\text{conv}}=\frac{1}{hA}$, nunca $hA$.`,
            },
            {
              label: r`Coloca-se $R_{\text{conv}}$ em paralelo com o isolante`,
              feedback: r`Paralelo só ocorre quando o calor se divide entre caminhos simultâneos. Aqui todo o calor que sai do isolante precisa passar pela convecção, logo é série.`,
            },
          ],
        },
      ],
    },
    {
      id: "isolamento",
      title: "Isolamento, aletas e geração",
      blocks: [
        {
          type: "text",
          text: r`Nem sempre "mais material" reduz a troca de calor, e muitas vezes queremos justamente o contrário: dissipar calor rápido (como em processadores e radiadores) ou evitar que um chip ou fio com geração interna derreta. Três modelos clássicos resolvem esses casos.`,
        },
        {
          type: "intuition",
          title: "O paradoxo do raio crítico de isolamento",
          text: r`Imagine encapar um fio elétrico bem fino com plástico isolante. A camada de plástico dificulta a condução (aumenta $R_{\text{cond}}$), **mas** também aumenta o raio externo $r$ e, portanto, a área externa $2\pi r L$ exposta ao ar (diminui $R_{\text{conv}}=\frac{1}{2\pi r L h}$). Enquanto o tubo for fino demais, o ganho de área vence e a perda de calor **aumenta**!`,
        },
        {
          type: "formula",
          title: "Raio crítico de isolamento",
          text: r`Para um cilindro revestido por um isolante de condutividade $k$ exposto a convecção $h$: $$r_c=\frac{k}{h}$$ (Para uma esfera, $r_c=\frac{2k}{h}$.) Enquanto o raio externo $r<r_c$, adicionar isolante **aumenta** a perda de calor; só quando $r>r_c$ o isolamento passa a reduzir a perda.`,
        },
        {
          type: "warning",
          text: r`Na fórmula $r_c=\frac{k}{h}$, use sempre a condutividade $k$ do **isolante** (não a do tubo metálico!). Além disso, em tubulações industriais comuns ($r_1$ de vários centímetros), em geral já temos $r_1>r_c$, então qualquer espessura de isolante reduz a perda.`,
        },
        {
          type: "formula",
          title: "Aletas (superfícies estendidas)",
          text: r`Quando o $h$ do fluido é baixo (como no ar), colam-se **aletas** metálicas para multiplicar a área de troca. Para uma **aleta muito longa** (temperatura da ponta igual à do ambiente): $$q_f=\sqrt{hPkA_c}\,(T_b-T_\infty),$$ onde $P$ é o perímetro da seção transversal, $A_c$ é a área da seção e $T_b$ é a temperatura na base. A **eficiência da aleta** $\eta_f=\dfrac{q_f}{hA_f(T_b-T_\infty)}$ compara o calor real com o caso ideal em que toda a aleta ficasse a $T_b$.`,
        },
        {
          type: "formula",
          title: "Geração interna uniforme de calor",
          text: r`Numa parede plana de espessura $2L$ (meia espessura $L$, com o centro em $x=0$) que gera calor internamente a uma taxa $\dot q$ ($\text{W/m}^3$) e tem ambas as faces mantidas a $T_s$, o perfil de temperatura é parabólico e o pico fica no centro: $$T_{\max}=T_s+\frac{\dot q L^2}{2k}$$ Em regime permanente, todo o calor gerado sai pelas duas faces, dando um fluxo por face de $q''=\dot q L$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Geração interna e pico de temperatura",
          open: true,
          statement: r`Uma placa metálica de espessura total $2\text{ cm}$ ($L=0{,}01\text{ m}$), com $k=20\text{ W/(m}\cdot\text{K)}$, gera calor uniformemente a $\dot q=10^6\text{ W/m}^3$. Se as duas faces são mantidas a $T_s=80\,^\circ\text{C}$, qual a temperatura máxima no centro e o fluxo de calor que sai por cada face?`,
          understand: r`Atenção à definição de $L$: na fórmula da placa simétrica, $L$ é a **meia espessura** (do centro até a face). Substituímos $L=0{,}01\text{ m}$ diretamente para achar $\Delta T_{\max}$ e $q''$.`,
          steps: [
            r`**Identifique a meia espessura:** como a espessura total é $2\text{ cm}$, a distância do centro à face é $L=1\text{ cm}=0{,}01\text{ m}$.`,
            r`**Calcule a elevação máxima de temperatura:** $$\Delta T_{\max}=\frac{\dot q L^2}{2k}=\frac{10^6\cdot (0{,}01)^2}{2\cdot 20}=\frac{10^6\cdot 10^{-4}}{40}=\frac{100}{40}=2{,}5\,^\circ\text{C}.$$`,
            r`**Some à temperatura da superfície:** $T_{\max}=80+2{,}5=82{,}5\,^\circ\text{C}$.`,
            r`**Calcule o fluxo que sai por cada face:** por simetria, metade da placa (espessura $L$) descarrega por uma face: $$q''=\dot q L=10^6\cdot 0{,}01=10^4\text{ W/m}^2=10\text{ kW/m}^2.$$`,
          ],
          answer: r`$T_{\max}=82{,}5\,^\circ\text{C}$ e $q''=10\text{ kW/m}^2$ por face`,
          pitfalls: [
            r`Colocar a espessura total $2L$ no lugar de $L$ na fórmula $\frac{\dot q L^2}{2k}$ — isso multiplica a resposta por $4$!`,
          ],
        },
      ],
    },
    {
      id: "transiente",
      title: "Regime transiente",
      blocks: [
        {
          type: "text",
          text: r`Quando uma peça quente é mergulhada em óleo ou água, sua temperatura varia com o tempo $t$. Resolver a equação do calor com derivadas no espaço e no tempo dá trabalho — mas, se a peça conduzir calor por dentro muito mais rápido do que perde pela superfície, podemos tratá-la como um bloco único com temperatura uniforme $T(t)$.`,
        },
        {
          type: "intuition",
          title: "O significado físico do número de Biot",
          text: r`O número de Biot compara a resistência à condução **dentro** do sólido com a resistência à convecção **fora** dele: $Bi=\frac{L_c/k}{1/h}=\frac{hL_c}{k}$. Se $Bi$ for bem pequeno ($<0{,}1$), a temperatura dentro do corpo praticamente não varia de um ponto a outro — como uma batata pequena de cobre fervendo, que esquenta toda por igual.`,
        },
        {
          type: "formula",
          title: "Número de Biot e comprimento característico",
          text: r`$$Bi=\frac{hL_c}{k},\qquad L_c=\frac{V}{A}$$ Para as geometrias clássicas:
- **Placa grande (espessura $2L$):** $L_c=L$
- **Cilindro longo (raio $r$):** $L_c=\dfrac{r}{2}$
- **Esfera (raio $r$):** $L_c=\dfrac{r}{3}$`,
        },
        {
          type: "formula",
          title: "Método da capacitância concentrada (Bi < 0,1)",
          text: r`$$\frac{T(t)-T_\infty}{T_i-T_\infty}=e^{-t/\tau},\qquad\tau=\frac{\rho V c}{hA}=\frac{\rho c L_c}{h}$$ Aqui $T_i$ é a temperatura inicial do corpo, $T_\infty$ é a do fluido e $\tau$ é a **constante de tempo térmica** (em segundos): após $t=\tau$, a diferença de temperatura cai para $e^{-1}\approx 36{,}8\%$ do valor inicial.`,
        },
        {
          type: "compare",
          title: "Qual método usar no transiente?",
          left: {
            label: "Bi < 0,1 (capacitância concentrada)",
            tone: "good",
            items: [
              r`Temperatura espacialmente uniforme: $T$ depende só de $t$.`,
              r`Resolução direta com exponencial $e^{-t/\tau}$.`,
            ],
          },
          right: {
            label: "Bi ≥ 0,1 (gradientes internos importam)",
            tone: "neutral",
            items: [
              r`O centro esfria ou esquenta bem mais devagar que a superfície.`,
              r`Exige soluções em série (termo único) ou cartas de Heisler.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Resfriamento de esfera de aço",
          open: true,
          statement: r`Uma esfera de aço ($k=200\text{ W/(m}\cdot\text{K)}$, $\rho=8000\text{ kg/m}^3$, $c=500\text{ J/(kg}\cdot\text{K)}$) de raio $r=1\text{ cm}=0{,}01\text{ m}$ está inicialmente a $T_i=300\,^\circ\text{C}$ e é resfriada em ar a $T_\infty=25\,^\circ\text{C}$ com $h=20\text{ W/(m}^2\cdot\text{K)}$. Verifique se o modelo concentrado vale e calcule o tempo para que a diferença de temperatura caia a $10\%$ do valor inicial.`,
          understand: r`Primeiro testamos $Bi<0{,}1$ usando $L_c=r/3$ (esfera). Validado o critério, calculamos a constante de tempo $\tau$ e isolamos $t$ na exponencial.`,
          steps: [
            r`**Calcule $L_c$ e o número de Biot:** para esfera, $L_c=\frac{r}{3}=\frac{0{,}01}{3}\approx 3{,}33\times 10^{-3}\text{ m}$. Logo: $$Bi=\frac{h L_c}{k}=\frac{20\cdot 3{,}33\times 10^{-3}}{200}\approx 3{,}3\times 10^{-4}<0{,}1.$$ Como $Bi$ é muito menor que $0{,}1$, a capacitância concentrada vale com folga!`,
            r`**Calcule a constante de tempo $\tau$:** $$\tau=\frac{\rho c L_c}{h}=\frac{8000\cdot 500\cdot 0{,}00333}{20}\approx 667\text{ s}.$$`,
            r`**Resolva para $t$ quando a razão vale $0{,}10$:** $$\frac{T-T_\infty}{T_i-T_\infty}=e^{-t/\tau}=0{,}10 \implies -\frac{t}{\tau}=\ln(0{,}10)=-\ln 10.$$`,
            r`**Calcule o tempo:** $t=\tau\ln 10\approx 667\cdot 2{,}303\approx 1536\text{ s}\approx 25{,}6\text{ min}$.`,
          ],
          answer: r`$Bi\approx 3{,}3\times 10^{-4}$ (vale), $\tau\approx 667\text{ s}$ e $t\approx 1540\text{ s}$ ($\approx 26\text{ min}$)`,
          takeaway: r`Sempre verifique $Bi<0{,}1$ antes de usar $e^{-t/\tau}$: na prova, pular essa checagem custa pontos mesmo que o resto esteja certo.`,
        },
        {
          type: "checkpoint",
          question: r`Se duplicarmos o coeficiente de convecção $h$ no exemplo da esfera (mantendo $Bi<0{,}1$), o que acontece com a constante de tempo $\tau$?`,
          options: [
            {
              label: r`Dobra, pois o calor sai mais devagar`,
              feedback: r`Pense no papel de $h$: quanto maior $h$, mais intensa é a troca com o fluido, então a peça atinge o equilíbrio **mais rápido** ($\tau$ diminui).`,
            },
            {
              label: r`Cai pela metade, pois $\tau=\dfrac{\rho c L_c}{h}$ é inversamente proporcional a $h$`,
              correct: true,
              feedback: r`Isso! $h$ está no denominador de $\tau$: dobrando $h$, o resfriamento fica duas vezes mais rápido e $\tau$ cai pela metade.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Enuncie a lei de Fourier.`, r`Gradiente.`, [r`$q=-kA\frac{dT}{dx}$.`], r`$q=-kA\,dT/dx$`),
      ex(r`Parede com $k=1$, $A=10$ m², $\Delta T=20$ °C, $L=0{,}2$ m. Calor?`, r`$\frac{kA\Delta T}{L}$.`, [r`$\frac{1\cdot10\cdot20}{0{,}2}$.`], r`$1000$ W`),
      ex(r`Resistência térmica de condução numa parede plana.`, r`Analogia.`, [r`$\frac{L}{kA}$.`], r`$L/(kA)$`),
      ex(r`Resistência de convecção.`, r`Newton.`, [r`$\frac{1}{hA}$.`], r`$1/(hA)$`),
      ex(r`Por que o sinal negativo na lei de Fourier?`, r`Sentido do fluxo.`, [r`O calor flui do quente para o frio, contra o gradiente.`], r`O calor desce o gradiente`),
    ],
    [
      ex(r`Parede de tijolo e isolante (exemplo da aula) com convecção $h=10$ dos dois lados. Fluxo?`, r`Some $2\cdot\frac{1}{10}$.`, [r`$R=1{,}5+0{,}2=1{,}7$; $\frac{30}{1{,}7}$.`], r`$\approx17{,}6$ W`),
      ex(r`Tubo com $r_1=0{,}05$, $r_2=0{,}06$ m, $k=50$, $L=1$ m. Resistência?`, r`$\frac{\ln(r_2/r_1)}{2\pi kL}$.`, [r`$\frac{0{,}182}{314}$.`], r`$\approx5{,}8\times10^{-4}$ K/W`),
      ex(r`$20$ W atravessam o tijolo ($R=0{,}25$ K/W). Queda de temperatura nele?`, r`$q R$.`, [r`$20\cdot0{,}25$.`], r`$5$ °C`),
      ex(r`Fluxo de $1000$ W por $10$ m².`, r`$q''=\frac qA$.`, [r`$100$.`], r`$100$ W/m²`),
      ex(r`Duas camadas em paralelo com $R_1=2$ e $R_2=2$ K/W. Equivalente?`, r`Inversos.`, [r`$\frac12+\frac12=1$.`], r`$1$ K/W`),
    ],
    [
      ex(r`Raio crítico com isolante de $k=0{,}1$ e $h=10$.`, r`$\frac kh$.`, [r`$0{,}01$ m.`], r`$1$ cm`),
      ex(r`Esfera de aço ($k=200$) de raio $1$ cm com $h=20$. Biot?`, r`$L_c=\frac r3$.`, [r`$\frac{20\cdot0{,}00333}{200}$.`], r`$\approx3{,}3\times10^{-4}$: concentrada vale`),
      ex(r`Constante de tempo dessa esfera ($\rho=8000$, $c=500$).`, r`$\frac{\rho cL_c}{h}$.`, [r`$\frac{8000\cdot500\cdot0{,}00333}{20}$.`], r`$\approx667$ s`),
      ex(r`Parede com $\dot q=10^6$ W/m³, meia espessura $1$ cm, $k=20$. Quanto o centro fica acima da superfície?`, r`$\frac{\dot qL^2}{2k}$.`, [r`$\frac{10^6\cdot10^{-4}}{40}$.`], r`$2{,}5$ °C`),
      ex(r`O que é resistência de contato?`, r`Interface.`, [r`Queda de temperatura numa junta por causa da rugosidade e do ar preso entre as superfícies.`], r`Resistência na interface entre sólidos`),
    ],
    [
      ex(r`Quanto tempo a esfera leva para a diferença de temperatura cair a $10\%$?`, r`$e^{-t/\tau}=0{,}1$.`, [r`$t=\tau\ln10=667\cdot2{,}303$.`], r`$\approx1540$ s ($\approx26$ min)`),
      ex(r`Isolar um fio fino com raio menor que o crítico aumenta ou diminui a perda?`, r`Abaixo de $r_c$.`, [r`A área externa cresce mais do que a resistência.`], r`Aumenta`),
      ex(r`Calor de uma aleta muito longa.`, r`Fórmula.`, [r`$\sqrt{hPkA_c}\,\theta_b$.`], r`$q=\sqrt{hPkA_c}(T_b-T_\infty)$`),
      ex(r`Quando a capacitância concentrada não vale?`, r`Biot.`, [r`$Bi>0{,}1$: gradientes internos importantes.`], r`$Bi>0{,}1$`),
      ex(r`Por que aletas de cobre são melhores que de aço?`, r`Condutividade.`, [r`$k$ maior leva o calor até a ponta com pouca queda de temperatura: eficiência maior.`], r`Maior condutividade, maior eficiência`),
    ],
  ],
  moreTopics: [],
};

export const conveccao: Lesson = {
  slug: "conveccao",
  title: "Convecção",
  summary: "Lei de Newton, números de Nusselt, Reynolds e Prandtl, correlações, convecção natural e trocadores de calor.",
  goals: [
    "Usar a lei de resfriamento de Newton",
    "Calcular h com correlações de convecção forçada",
    "Reconhecer a convecção natural pelo número de Rayleigh",
    "Dimensionar trocadores pela média logarítmica",
  ],
  sections: [
    {
      id: "newton",
      title: "Lei de Newton e números adimensionais",
      blocks: [
        {
          type: "text",
          text: r`Assoprar um café quente esfria a bebida muito mais rápido do que deixá-la parada. Isso é **convecção**: o calor passa da superfície para o fluido por condução na camada colada à parede e é carregado embora pelo movimento do fluido. Em vez de resolver as equações de Navier-Stokes em cada problema, agrupamos toda essa complexidade hidrodinâmica no coeficiente $h$.`,
        },
        {
          type: "formula",
          title: "Lei de resfriamento de Newton",
          text: r`$$q=hA(T_s-T_\infty)$$ Aqui $T_s$ é a temperatura da superfície, $T_\infty$ a do fluido distante e $h$ é o **coeficiente de transferência de calor por convecção** ($\text{W/(m}^2\cdot\text{K)}$). Ordens de grandeza típicas: ar em convecção natural ($5$ a $25$), ar forçado ($25$ a $250$), água forçada ($100$ a $20\,000$), ebulição e condensação (milhares a centenas de milhares).`,
        },
        {
          type: "intuition",
          title: "Para que servem os números adimensionais?",
          text: r`Cada número adimensional compara dois fenômenos físicos que competem entre si. Graças a eles, um ensaio em escala reduzida no laboratório gera uma correlação que funciona para tubos, placas e fluidos de qualquer tamanho.`,
        },
        {
          type: "list",
          items: [
            r`**Nusselt ($Nu=\dfrac{hL}{k_f}$):** mede o quanto a convecção melhora a troca de calor em comparação com condução pura através de uma camada de fluido de espessura $L$.`,
            r`**Reynolds ($Re=\dfrac{\rho V L}{\mu}=\dfrac{VL}{\nu}$):** compara inércia e viscosidade na convecção forçada (define se o escoamento é laminar ou turbulento).`,
            r`**Prandtl ($Pr=\dfrac{\nu}{\alpha}=\dfrac{\mu c_p}{k_f}$):** propriedade do fluido que compara a difusão de quantidade de movimento com a difusão de calor (ar $\approx0{,}7$, água $\approx7$, óleos $\gg1$, metais líquidos $\ll1$).`,
            r`**Rayleigh ($Ra=Gr\,Pr=\dfrac{g\beta\Delta T L^3}{\nu\alpha}$):** substitui o Reynolds na **convecção natural**, comparando empuxo térmico com forças viscosas e difusão de calor.`,
          ],
        },
        {
          type: "warning",
          text: r`Armadilha clássica: no número de Nusselt $Nu=\frac{hL}{k_f}$ (parecido com Biot na forma!), $k_f$ é a condutividade térmica do **fluido**, nunca a do sólido. Já no número de Biot $Bi=\frac{hL_c}{k_s}$, usa-se o $k_s$ do **sólido**.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a principal diferença entre os números de Biot ($Bi=hL_c/k_s$) e de Nusselt ($Nu=hL/k_f$)?`,
          options: [
            {
              label: r`São exatamente o mesmo número com nomes diferentes`,
              feedback: r`Apesar da fórmula parecida, eles usam condutividades diferentes e respondem a perguntas opostas.`,
            },
            {
              label: r`Biot usa o $k$ do sólido (avalia gradientes internos); Nusselt usa o $k$ do fluido (mede a convecção)`,
              correct: true,
              feedback: r`Perfeito! $Bi$ compara condução no sólido com convecção externa; $Nu$ compara a convecção com a condução no próprio fluido.`,
            },
          ],
        },
      ],
    },
    {
      id: "correlacoes",
      title: "Correlações",
      blocks: [
        {
          type: "text",
          text: r`Na prática, você quase nunca recebe $h$ pronto no enunciado avançado: primeiro você calcula os adimensionais do escoamento, entra numa correlação empírica para achar $Nu$ e, só então, isola $h=\frac{Nu\,k_f}{L}$.`,
        },
        {
          type: "recipe",
          title: "Passo a passo para achar h por correlações",
          steps: [
            r`Avalie as propriedades do fluido ($\nu$, $k_f$, $Pr$) na temperatura de filme $T_f=(T_s+T_\infty)/2$ (escoamento externo) ou temperatura média de mistura (interno).`,
            r`Calcule $Re$ (forçada) ou $Ra$ (natural) usando o comprimento característico certo ($L$ na placa, $D$ no tubo).`,
            r`Verifique o regime (laminar vs. turbulento) e escolha a correlação correspondente para $Nu$.`,
            r`Isole $h=\dfrac{Nu\,k_f}{L}$ e jogue na Lei de Newton $q=hA(T_s-T_\infty)$.`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Placa plana laminar ($Re_L<5\times10^5$):** $\overline{Nu}_L=0{,}664\,Re_L^{1/2}Pr^{1/3}$.`,
            r`**Tubo laminar desenvolvido ($Re_D<2300$):** $Nu_D=3{,}66$ (parede a temperatura constante) ou $Nu_D=4{,}36$ (fluxo de calor constante).`,
            r`**Tubo turbulento ($Re_D>10^4$, Dittus-Boelter):** $Nu_D=0{,}023\,Re_D^{0{,}8}Pr^n$, com $n=0{,}4$ se o fluido está sendo aquecido ($T_s>T_m$) e $n=0{,}3$ se está sendo resfriado.`,
            r`**Convecção natural:** $Nu=C\,Ra^m$; numa placa vertical, a transição para turbulento ocorre em $Ra\approx10^9$.`,
          ],
        },
        {
          type: "formula",
          title: "Analogia de Chilton-Colburn",
          text: r`$$St\,Pr^{2/3}=\frac{C_f}{2},\qquad St=\frac{Nu}{Re\,Pr}$$ Quando você conhece o fator de atrito $C_f$ do escoamento, consegue estimar diretamente o número de Stanton $St$ e, portanto, a troca de calor (turbulência aumenta atrito e troca térmica juntos).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando h num tubo turbulento",
          open: true,
          statement: r`Água ($k_f=0{,}6\text{ W/(m}\cdot\text{K)}$, $Pr=5$) escoa em regime turbulento com $Re_D=10^4$ dentro de um tubo de diâmetro $D=0{,}02\text{ m}$, sendo **aquecida** pela parede. Calcule $Nu_D$ pela correlação de Dittus-Boelter e encontre $h$.`,
          understand: r`Como o escoamento é interno, turbulento e a água está sendo aquecida, usamos Dittus-Boelter com $n=0{,}4$ e depois convertemos $Nu_D$ em $h$ usando o diâmetro $D$ e a condutividade da água.`,
          steps: [
            r`**Calcule as potências de $Re_D$ e $Pr$:** $Re_D^{0{,}8}=(10^4)^{0{,}8}=10^{3{,}2}\approx 1585$ e $Pr^{0{,}4}=5^{0{,}4}\approx 1{,}904$.`,
            r`**Aplique Dittus-Boelter:** $$Nu_D=0{,}023\cdot 1585\cdot 1{,}904\approx 69{,}4.$$`,
            r`**Isole $h$ usando $Nu_D=\dfrac{hD}{k_f}$:** $$h=\frac{Nu_D\,k_f}{D}=\frac{69{,}4\cdot 0{,}6}{0{,}02}\approx 2080\text{ W/(m}^2\cdot\text{K)}.$$`,
          ],
          answer: r`$Nu_D\approx 69{,}4$ e $h\approx 2080\text{ W/(m}^2\cdot\text{K)}$`,
          pitfalls: [
            r`Trocar o expoente $n$: $0{,}4$ é para fluido **aquecido**, $0{,}3$ para fluido **resfriado**.`,
            r`Usar raio no lugar de diâmetro $D$ ao converter $Nu_D$ em $h$.`,
          ],
        },
      ],
    },
    {
      id: "trocadores",
      title: "Trocadores de calor",
      blocks: [
        {
          type: "text",
          text: r`Num trocador de calor (como o radiador de um carro ou um condensador industrial), um fluido quente transfere energia para um fluido frio através de uma parede sólida sem misturá-los. Como as temperaturas mudam ao longo do equipamento, a diferença $\Delta T$ não é constante — por isso usamos uma média especial.`,
        },
        {
          type: "formula",
          title: "Média Logarítmica das Temperaturas (LMTD) e balanço",
          text: r`$$q=UA\,\Delta T_{ml},\qquad\Delta T_{ml}=\frac{\Delta T_1-\Delta T_2}{\ln(\Delta T_1/\Delta T_2)}$$ onde $U$ é o coeficiente global de troca ($\text{W/(m}^2\cdot\text{K)}$, reunindo convecção interna, condução na parede, convecção externa e eventuais incrustações), e $\Delta T_1$, $\Delta T_2$ são as diferenças de temperatura entre quente e frio nas **duas extremidades** do trocador. Pelo balanço de energia em cada corrente: $$q=\dot m_h c_{p,h}(T_{h,\text{ent}}-T_{h,\text{saí}})=\dot m_c c_{p,c}(T_{c,\text{saí}}-T_{c,\text{ent}}).$$`,
        },
        {
          type: "compare",
          title: "Arranjo paralelo vs. Contracorrente",
          left: {
            label: "Escoamento paralelo",
            tone: "neutral",
            items: [
              r`Os dois fluidos entram na mesma ponta e andam no mesmo sentido.`,
              r`$\Delta T_1=T_{h,\text{ent}}-T_{c,\text{ent}}$ e $\Delta T_2=T_{h,\text{saí}}-T_{c,\text{saí}}$.`,
              r`A temperatura de saída fria **nunca** ultrapassa a saída quente.`,
            ],
          },
          right: {
            label: "Contracorrente (mais eficiente)",
            tone: "good",
            items: [
              r`Os fluidos entram por pontas opostas e cruzam em sentidos contrários.`,
              r`$\Delta T_1=T_{h,\text{ent}}-T_{c,\text{saí}}$ e $\Delta T_2=T_{h,\text{saí}}-T_{c,\text{ent}}$.`,
              r`Gera $\Delta T_{ml}$ maior (exige área $A$ menor) e a saída fria pode ficar mais quente que a saída quente!`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Incrustações e método ε-NTU",
          text: r`Com o uso, sujeira e calcário depositam nas paredes e criam uma resistência térmica extra (**fator de incrustação**), derrubando $U$. Já na hora de fazer contas: se você conhece as quatro temperaturas terminais e quer dimensionar a área $A$, a **$\Delta T_{ml}$** resolve direto. Se você já tem um trocador pronto ($UA$ conhecido) e **não conhece as temperaturas de saída**, o método **$\varepsilon$-NTU** evita iterações.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando ΔT_ml e área em contracorrente",
          open: true,
          statement: r`Num trocador em **contracorrente**, o fluido quente entra a $100\,^\circ\text{C}$ e sai a $60\,^\circ\text{C}$, enquanto o fluido frio entra a $20\,^\circ\text{C}$ e sai a $50\,^\circ\text{C}$. Se $U=500\text{ W/(m}^2\cdot\text{K)}$ e a área vale $A=2\text{ m}^2$, qual é a taxa de calor trocada?`,
          understand: r`O passo crítico em contracorrente é montar corretamente $\Delta T_1$ e $\Delta T_2$ olhando quem encontra quem em cada ponta do equipamento.`,
          steps: [
            r`**Calcule $\Delta T_1$ na ponta da entrada quente (onde está a saída fria):** $$\Delta T_1=T_{h,\text{ent}}-T_{c,\text{saí}}=100-50=50\,^\circ\text{C}.$$`,
            r`**Calcule $\Delta T_2$ na ponta da saída quente (onde está a entrada fria):** $$\Delta T_2=T_{h,\text{saí}}-T_{c,\text{ent}}=60-20=40\,^\circ\text{C}.$$`,
            r`**Calcule a média logarítmica:** $$\Delta T_{ml}=\frac{50-40}{\ln(50/40)}=\frac{10}{\ln(1{,}25)}\approx\frac{10}{0{,}2231}\approx 44{,}8\,^\circ\text{C}.$$`,
            r`**Ache o calor trocado:** $$q=UA\,\Delta T_{ml}=500\cdot 2\cdot 44{,}8\approx 44\,800\text{ W}=44{,}8\text{ kW}.$$`,
          ],
          answer: r`$\Delta T_{ml}\approx 44{,}8\,^\circ\text{C}$ e $q\approx 44{,}8\text{ kW}$`,
          pitfalls: [
            r`Subtrair entrada quente menos entrada fria ($100-20$) num problema de **contracorrente** — isso só vale para escoamento paralelo!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Você tem um trocador já instalado ($U$ e $A$ conhecidos) e sabe apenas as vazões e temperaturas de entrada dos dois fluidos. Qual método é o mais indicado?`,
          options: [
            {
              label: r`Média logarítmica direta ($\Delta T_{ml}$)`,
              feedback: r`Sem as temperaturas de saída você não consegue calcular $\Delta T_1$ e $\Delta T_2$ direto — precisaria chutar e iterar.`,
            },
            {
              label: r`Método $\varepsilon$-NTU`,
              correct: true,
              feedback: r`Correto! O método $\varepsilon$-NTU foi feito justamente para problemas de verificação (saídas desconhecidas a partir de $UA$ e das entradas).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Lei de resfriamento de Newton.`, r`$h$.`, [r`$q=hA\Delta T$.`], r`$q=hA(T_s-T_\infty)$`),
      ex(r`Defina o número de Nusselt.`, r`$h$, comprimento, $k$ do fluido.`, [r`$\frac{hL}{k}$.`], r`$Nu=hL/k$`),
      ex(r`Diferença entre convecção forçada e natural.`, r`O que move o fluido.`, [r`Forçada: bomba ou ventilador. Natural: empuxo por diferença de densidade.`], r`Movimento imposto x empuxo`),
      ex(r`O que o número de Prandtl compara?`, r`Duas difusividades.`, [r`Viscosidade cinemática e difusividade térmica.`], r`$\nu/\alpha$`),
      ex(r`Que arranjo de trocador é mais eficiente?`, r`Diferença média.`, [r`Contracorrente.`], r`Contracorrente`),
    ],
    [
      ex(r`$h=25$, $A=2$ m², $\Delta T=40$ °C. Calor?`, r`$hA\Delta T$.`, [r`$25\cdot2\cdot40$.`], r`$2000$ W`),
      ex(r`$Nu=100$ num tubo de $0{,}05$ m com água ($k=0{,}6$). $h$?`, r`$\frac{Nu\,k}{D}$.`, [r`$\frac{60}{0{,}05}$.`], r`$1200$ W/(m²·K)`),
      ex(r`Tubo laminar de $1$ cm, parede a temperatura constante, água ($k=0{,}6$). $h$?`, r`$Nu=3{,}66$.`, [r`$\frac{3{,}66\cdot0{,}6}{0{,}01}$.`], r`$\approx220$ W/(m²·K)`),
      ex(r`Dittus-Boelter com $Re=10^4$ e $Pr=5$ (aquecimento).`, r`$Re^{0{,}8}\approx1585$; $Pr^{0{,}4}\approx1{,}90$.`, [r`$0{,}023\cdot1585\cdot1{,}90$.`], r`$Nu\approx69$`),
      ex(r`Placa com $Re_L=10^5$ e $Pr=0{,}7$. $\overline{Nu}$?`, r`$0{,}664Re^{1/2}Pr^{1/3}$.`, [r`$0{,}664\cdot316\cdot0{,}888$.`], r`$\approx186$`),
    ],
    [
      ex(r`Contracorrente: quente $100\to60$ °C, frio $20\to50$ °C. $\Delta T_{ml}$?`, r`Pontas: $50$ e $40$.`, [r`$\frac{10}{\ln1{,}25}$.`], r`$\approx44{,}8$ °C`),
      ex(r`Com $U=500$ e $A=2$ m², quanto calor esse trocador troca?`, r`$UA\Delta T_{ml}$.`, [r`$1000\cdot44{,}8$.`], r`$\approx44{,}8$ kW`),
      ex(r`Água a $0{,}5$ kg/s aquecida $30$ °C ($c_p=4180$). Calor?`, r`$\dot mc_p\Delta T$.`, [r`$0{,}5\cdot4180\cdot30$.`], r`$\approx62{,}7$ kW`),
      ex(r`Defina o número de Rayleigh.`, r`Natural.`, [r`$Ra=\frac{g\beta\Delta TL^3}{\nu\alpha}$.`], r`$Ra=Gr\,Pr$`),
      ex(r`Por que, em contracorrente, a saída fria pode ficar mais quente que a saída quente?`, r`Onde cada saída está.`, [r`A saída fria encontra a entrada quente.`], r`A saída fria troca com a entrada quente`),
    ],
    [
      ex(r`$Nu=69$ num tubo de $2$ cm com água ($k=0{,}6$). $h$?`, r`$\frac{Nu\,k}{D}$.`, [r`$\frac{41{,}4}{0{,}02}$.`], r`$\approx2070$ W/(m²·K)`),
      ex(r`Em que Rayleigh a convecção natural numa placa vertical fica turbulenta?`, r`Valor típico.`, [r`$\approx10^9$.`], r`$Ra\approx10^9$`),
      ex(r`O que é um fator de incrustação?`, r`Sujeira.`, [r`Resistência térmica extra causada por depósitos nas superfícies.`], r`Resistência de depósitos`),
      ex(r`Escreva a analogia de Chilton-Colburn.`, r`Atrito e calor.`, [r`$St\,Pr^{2/3}=\frac{C_f}{2}$.`], r`$St\,Pr^{2/3}=C_f/2$`),
      ex(r`Quando preferir o método $\varepsilon$-NTU à média logarítmica?`, r`O que se conhece.`, [r`Quando as temperaturas de saída não são conhecidas (verificação de um trocador existente).`], r`Saídas desconhecidas`),
    ],
  ],
  moreTopics: [],
};

export const radiacao: Lesson = {
  slug: "radiacao",
  title: "Radiação",
  summary: "Corpo negro, Stefan-Boltzmann, Wien, emissividade, Kirchhoff, fatores de forma e troca entre superfícies.",
  goals: [
    "Usar Stefan-Boltzmann e a lei de Wien",
    "Entender emissividade, absortividade e Kirchhoff",
    "Usar fatores de forma e suas regras",
    "Calcular trocas entre superfícies e o efeito de escudos",
  ],
  sections: [
    {
      id: "corpo-negro",
      title: "Corpo negro",
      blocks: [
        {
          type: "text",
          text: r`Tanto a condução quanto a convecção precisam de matéria para transportar calor. A **radiação térmica**, não: ela viaja por ondas eletromagnéticas mesmo através do vácuo (é assim que o Sol aquece a Terra). Todo corpo acima do zero absoluto ($T>0\text{ K}$) emite radiação continuamente — quanto mais quente, mais energia ele irradia.`,
        },
        {
          type: "intuition",
          title: "O que é um 'corpo negro'?",
          text: r`Apesar do nome, não significa necessariamente algo preto ao olho humano! Um **corpo negro** é uma superfície idealizada que absorve $100\%$ de toda radiação que chega até ela (de qualquer ângulo ou comprimento de onda) e, por isso mesmo, representa o **teto máximo** de emissão possível para uma dada temperatura $T$.`,
        },
        {
          type: "formula",
          title: "Lei de Stefan-Boltzmann",
          text: r`$$E_b=\sigma T^4$$ Aqui $E_b$ é o poder emissivo do corpo negro ($\text{W/m}^2$), $\sigma=5{,}67\times10^{-8}\text{ W/(m}^2\cdot\text{K}^4)$ é a constante de Stefan-Boltzmann e $T$ deve estar **obrigatoriamente em Kelvin**. Como vai à quarta potência, dobrar a temperatura absoluta multiplica a emissão por $2^4=16$!`,
        },
        {
          type: "formula",
          title: "Lei de deslocamento de Wien",
          text: r`$$\lambda_{\max}\,T=2898\text{ }\mu\text{m}\cdot\text{K}$$ Ela mostra em que comprimento de onda o corpo emite seu pico: o Sol ($\approx5800\text{ K}$) tem pico em $\approx0{,}5\text{ }\mu\text{m}$ (**luz visível**), enquanto objetos a temperatura ambiente ($\approx300\text{ K}$) têm pico perto de $9{,}7\text{ }\mu\text{m}$ (**infravermelho**).`,
        },
        {
          type: "warning",
          text: r`Dois erros fatais em radiação: (1) jogar temperatura em Celsius direto na fórmula $T^4$ (converta sempre $T(\text{K})=T(^\circ\text{C})+273{,}15$), e (2) escrever $(T_1-T_2)^4$ em vez de $(T_1^4-T_2^4)$!`,
        },
        {
          type: "checkpoint",
          question: r`Se a temperatura absoluta de um corpo negro dobrar de $300\text{ K}$ para $600\text{ K}$, o que acontece com seu poder emissivo $E_b$ e com o comprimento de onda de pico $\lambda_{\max}$?`,
          options: [
            {
              label: r`$E_b$ dobra e $\lambda_{\max}$ cai pela metade`,
              feedback: r`$\lambda_{\max}$ realmente cai pela metade pela Lei de Wien, mas em Stefan-Boltzmann a temperatura está elevada à **quarta potência** ($T^4$), não à primeira.`,
            },
            {
              label: r`$E_b$ aumenta $16$ vezes e $\lambda_{\max}$ cai pela metade`,
              correct: true,
              feedback: r`Exato! $2^4=16$ vezes mais energia irradiada, e o pico desloca para metade do comprimento de onda ($\lambda_{\max}\propto 1/T$).`,
            },
          ],
        },
      ],
    },
    {
      id: "superficies-reais",
      title: "Superfícies reais",
      blocks: [
        {
          type: "text",
          text: r`Superfícies reais emitem menos que um corpo negro e, ao receberem radiação de fora, dividem essa energia em três destinos: parte é absorvida, parte é refletida e parte atravessa o material.`,
        },
        {
          type: "list",
          items: [
            r`**Emissividade ($\varepsilon=\dfrac{E}{E_b}$):** fica entre $0$ e $1$. Metais polidos têm $\varepsilon$ baixo ($\approx0{,}05$ a $0{,}15$, por isso garrafas térmicas são espelhadas por dentro); tintas foscas, tijolo e pele humana ficam perto de $0{,}9$ a $0{,}98$.`,
            r`**Balanço da radiação incidente:** absortividade $\alpha$ $+$ refletividade $\rho$ $+$ transmissividade $\tau=1$. Para superfícies **opacas** ($\tau=0$), vale $\alpha+\rho=1$.`,
            r`**Lei de Kirchhoff:** para **superfícies cinzentas** (propriedades que não variam com o comprimento de onda), a capacidade de absorver iguala a de emitir: $\alpha=\varepsilon$.`,
          ],
        },
        {
          type: "formula",
          title: "Corpo pequeno num ambiente grande",
          text: r`Quando uma superfície de área $A$ e emissividade $\varepsilon$ a temperatura $T_s$ está cercada por um recinto muito maior (ou céu/paredes) a $T_{\text{viz}}$: $$q=\varepsilon\sigma A\,(T_s^4-T_{\text{viz}}^4)$$ Quando $T_s$ e $T_{\text{viz}}$ não são muito distantes, podemos linearizar essa troca para somar direto com a convecção: $q=h_{\text{rad}}A(T_s-T_{\text{viz}})$, com $h_{\text{rad}}\approx4\varepsilon\sigma T_{\text{méd}}^3$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Perda simultânea por convecção e radiação",
          open: true,
          statement: r`Uma placa de $A=1\text{ m}^2$ com emissividade $\varepsilon=0{,}9$ está a $T_s=400\text{ K}$ em um ambiente onde tanto o ar quanto as paredes estão a $T_\infty=T_{\text{viz}}=300\text{ K}$. Sabendo que $h=10\text{ W/(m}^2\cdot\text{K)}$, calcule a perda total de calor da placa.`,
          understand: r`A placa perde calor ao mesmo tempo para o ar (por convecção) e para as paredes (por radiação). Como são dois caminhos paralelos saindo da mesma superfície, somamos $q_{\text{conv}}+q_{\text{rad}}$.`,
          steps: [
            r`**Calcule a parcela de convecção:** $$q_{\text{conv}}=hA(T_s-T_\infty)=10\cdot 1\cdot(400-300)=1000\text{ W}.$$`,
            r`**Calcule as quartas potências em Kelvin:** $T_s^4=400^4=2{,}56\times 10^{10}\text{ K}^4$ e $T_{\text{viz}}^4=300^4=0{,}81\times 10^{10}\text{ K}^4$.`,
            r`**Calcule a parcela de radiação:** $$q_{\text{rad}}=\varepsilon\sigma A(T_s^4-T_{\text{viz}}^4)=0{,}9\cdot 5{,}67\times 10^{-8}\cdot 1\cdot(2{,}56-0{,}81)\times 10^{10}\approx 893\text{ W}.$$`,
            r`**Some as duas perdas:** $q_{\text{tot}}=1000+893\approx 1893\text{ W}\approx 1{,}9\text{ kW}$.`,
          ],
          answer: r`$q_{\text{tot}}\approx 1{,}9\text{ kW}$ ($1000\text{ W}$ de convecção $+$ $893\text{ W}$ de radiação)`,
          takeaway: r`Mesmo a $400\text{ K}$ ($\approx127\,^\circ\text{C}$), a radiação responde por quase metade da perda de calor ao ar livre — ignorá-la em convecção natural gera erros enormes.`,
        },
      ],
    },
    {
      id: "fatores",
      title: "Fatores de forma e troca",
      blocks: [
        {
          type: "text",
          text: r`Quando duas superfícies trocam calor entre si (e não mais um corpo pequeno num salão gigante), importa **o quanto uma enxerga a outra**. Definimos o **fator de forma** $F_{ij}$ como a fração da radiação que sai da superfície $i$ e atinge diretamente a superfície $j$.`,
        },
        {
          type: "formula",
          title: "Três regras de ouro dos fatores de forma",
          text: r`Com estas três propriedades você resolve quase todos os problemas de geometria sem fazer integrais duplas:
- **Reciprocidade:** $A_i F_{ij}=A_j F_{ji}$
- **Regra da soma (para qualquer recinto fechado):** $\sum_{j=1}^N F_{ij}=1$
- **Auto-visão:** toda superfície **plana ou convexa** não enxerga a si mesma, então $F_{ii}=0$ (já superfícies côncavas podem ter $F_{ii}>0$).`,
        },
        {
          type: "formula",
          title: "Placas paralelas infinitas e efeito de escudo",
          text: r`Para duas placas paralelas grandes com emissividades $\varepsilon_1$ e $\varepsilon_2$: $$q''=\frac{\sigma(T_1^4-T_2^4)}{\dfrac{1}{\varepsilon_1}+\dfrac{1}{\varepsilon_2}-1}$$ Se você colocar no meio um **escudo de radiação** fino com a mesma emissividade, o calor tem de atravessar duas trocas em série em vez de uma: o fluxo cai exatamente pela **metade** (com $N$ escudos iguais, cai para $\frac{1}{N+1}$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Placas paralelas e escudo de radiação",
          open: true,
          statement: r`Duas placas paralelas grandes com $\varepsilon_1=\varepsilon_2=0{,}8$ estão a $T_1=600\text{ K}$ e $T_2=400\text{ K}$. Calcule o fluxo líquido $q''$ entre elas e o novo fluxo após inserir um escudo com $\varepsilon_s=0{,}8$ entre as placas.`,
          understand: r`Aplicamos a fórmula das placas paralelas infinitas diretamente no caso sem escudo e depois usamos a regra das resistências em série com o escudo.`,
          steps: [
            r`**Calcule o denominador sem escudo:** $$\frac{1}{\varepsilon_1}+\frac{1}{\varepsilon_2}-1=\frac{1}{0{,}8}+\frac{1}{0{,}8}-1=1{,}25+1{,}25-1=1{,}5.$$`,
            r`**Calcule $T_1^4-T_2^4$:** $600^4=1{,}296\times 10^{11}\text{ K}^4$ e $400^4=0{,}256\times 10^{11}\text{ K}^4$, logo $T_1^4-T_2^4=1{,}04\times 10^{11}\text{ K}^4$.`,
            r`**Ache o fluxo sem escudo:** $$q''=\frac{5{,}67\times 10^{-8}\cdot 1{,}04\times 10^{11}}{1{,}5}=\frac{5896{,}8}{1{,}5}\approx 3931\text{ W/m}^2\approx 3{,}9\text{ kW/m}^2.$$`,
            r`**Insira o escudo de $\varepsilon_s=0{,}8$:** surgem duas lacunas idênticas em série (placa 1 $\to$ escudo e escudo $\to$ placa 2), cada uma com denominador $1{,}5$, dobrando a resistência total para $3{,}0$. Logo o fluxo cai pela metade: $q''_{\text{escudo}}\approx 1{,}97\text{ kW/m}^2\approx 2{,}0\text{ kW/m}^2$.`,
          ],
          answer: r`$q''\approx 3{,}9\text{ kW/m}^2$ sem escudo e $\approx 2{,}0\text{ kW/m}^2$ com o escudo`,
          takeaway: r`Quanto menor a emissividade do escudo (alumínio polido, por exemplo), maior é o denominador $\frac{1}{\varepsilon_1}+\frac{1}{\varepsilon_s}-1$ e ainda mais drástica é a redução da troca.`,
        },
        {
          type: "checkpoint",
          question: r`Uma esfera pequena (superfície 1, $A_1=1\text{ m}^2$) está totalmente envolvida por uma cavidade maior (superfície 2, $A_2=4\text{ m}^2$). Quanto valem $F_{12}$ e $F_{21}$?`,
          options: [
            {
              label: r`$F_{12}=1$ e $F_{21}=0{,}25$`,
              correct: true,
              feedback: r`Perfeito! Como a esfera é convexa ($F_{11}=0$) e está cercada só por 2, toda radiação que sai de 1 bate em 2 ($F_{12}=1$). Pela reciprocidade, $F_{21}=\frac{A_1}{A_2}F_{12}=\frac{1}{4}=0{,}25$.`,
            },
            {
              label: r`$F_{12}=0{,}25$ e $F_{21}=1$`,
              feedback: r`Invertido! Quem vê apenas a outra superfície é a esfera interna ($F_{12}=1$); já a cavidade externa é côncava e boa parte da radiação dela acerta ela mesma ($F_{22}=0{,}75$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Lei de Stefan-Boltzmann.`, r`Quarta potência.`, [r`$E_b=\sigma T^4$.`], r`$E_b=\sigma T^4$`),
      ex(r`O que é um corpo negro?`, r`Ideal.`, [r`Absorve toda a radiação e emite o máximo possível em cada temperatura.`], r`Absorvedor e emissor ideal`),
      ex(r`Enuncie a lei de Kirchhoff (superfície cinzenta).`, r`Emissão e absorção.`, [r`$\alpha=\varepsilon$.`], r`$\alpha=\varepsilon$`),
      ex(r`Pico de emissão do Sol ($5800$ K).`, r`Wien.`, [r`$\frac{2898}{5800}$.`], r`$\approx0{,}5$ μm`),
      ex(r`A radiação precisa de um meio?`, r`Ondas eletromagnéticas.`, [r`Não: atravessa o vácuo.`], r`Não`),
    ],
    [
      ex(r`Poder emissivo de um corpo negro a $1000$ K.`, r`$\sigma T^4$.`, [r`$5{,}67\times10^{-8}\cdot10^{12}$.`], r`$56{,}7$ kW/m²`),
      ex(r`Superfície de $1$ m², $\varepsilon=0{,}8$, a $500$ K num ambiente a $300$ K. Perda?`, r`$\varepsilon\sigma A(T_s^4-T^4)$.`, [r`$0{,}8\cdot5{,}67\times10^{-8}(6{,}25-0{,}81)\times10^{10}$.`], r`$\approx2{,}47$ kW`),
      ex(r`Pico de emissão de um corpo a $300$ K.`, r`$\frac{2898}{300}$.`, [r`$\approx9{,}7$.`], r`$\approx9{,}7$ μm (infravermelho)`),
      ex(r`$A_1=1$, $A_2=4$ m² e $F_{12}=1$. $F_{21}$?`, r`Reciprocidade.`, [r`$\frac{1\cdot1}{4}$.`], r`$0{,}25$`),
      ex(r`Uma esfera dentro de outra. $F_{11}$ da esfera interna?`, r`Convexa.`, [r`Não se vê.`], r`$0$`),
    ],
    [
      ex(r`Placas paralelas com $\varepsilon=0{,}8$, a $600$ K e $400$ K. Fluxo?`, r`Denominador $1{,}25+1{,}25-1$.`, [r`$\frac{5{,}67\times10^{-8}(1{,}296-0{,}256)\times10^{11}}{1{,}5}$.`], r`$\approx3{,}9$ kW/m²`),
      ex(r`Com um escudo de mesma emissividade entre elas?`, r`Duas resistências iguais em série.`, [r`Metade.`], r`$\approx2{,}0$ kW/m²`),
      ex(r`Coeficiente de radiação linearizado com $\varepsilon=1$ a $300$ K.`, r`$4\sigma T^3$.`, [r`$4\cdot5{,}67\times10^{-8}\cdot2{,}7\times10^7$.`], r`$\approx6{,}1$ W/(m²·K)`),
      ex(r`Dobrando a temperatura absoluta, quanto aumenta a emissão?`, r`$T^4$.`, [r`$2^4$.`], r`$16$ vezes`),
      ex(r`Por que o vidro causa efeito estufa?`, r`Transmissividade espectral.`, [r`Deixa passar o visível do Sol, mas é opaco ao infravermelho emitido pelo interior.`], r`Transparente ao visível, opaco ao infravermelho`),
    ],
    [
      ex(r`Placa a $400$ K em ar e paredes a $300$ K, $h=10$, $\varepsilon=0{,}9$, $A=1$ m². Perda total?`, r`Some convecção e radiação.`, [r`Convecção: $1000$ W. Radiação: $0{,}9\cdot5{,}67\times10^{-8}(2{,}56-0{,}81)\times10^{10}\approx893$ W.`], r`$\approx1{,}9$ kW`),
      ex(r`Por que um termopar num gás quente pode marcar menos que a temperatura real?`, r`Paredes frias.`, [r`Ele perde calor por radiação para as paredes e fica abaixo da temperatura do gás.`], r`Perde calor por radiação`),
      ex(r`Duas superfícies formam um recinto fechado e $F_{12}=0{,}3$. $F_{11}$?`, r`Regra da soma.`, [r`$1-0{,}3$.`], r`$0{,}7$`),
      ex(r`Por que garrafas térmicas são espelhadas por dentro?`, r`Emissividade.`, [r`Baixa emissividade reduz a troca por radiação.`], r`Reduzir a radiação`),
      ex(r`Uma superfície cinzenta com $\varepsilon=0{,}3$ recebe $1000$ W/m² e é opaca. Quanto absorve e reflete?`, r`$\alpha=\varepsilon$; $\rho=1-\alpha$.`, [r`$300$ e $700$ W/m².`], r`Absorve $300$ e reflete $700$ W/m²`),
    ],
  ],
  moreTopics: [],
};

export const fundamentosMassa: Lesson = {
  slug: "fundamentos-de-transferencia-de-massa",
  title: "Fundamentos de Transferência de Massa",
  summary: "Concentrações, frações, fluxos difusivo e total, lei de Fick, difusividades e analogias com o calor.",
  goals: [
    "Converter concentrações e frações mássicas e molares",
    "Aplicar a lei de Fick",
    "Separar fluxo difusivo e fluxo total",
    "Usar Schmidt, Sherwood e Lewis e a analogia com o calor",
  ],
  sections: [
    {
      id: "concentracoes",
      title: "Concentrações",
      blocks: [
        {
          type: "text",
          text: r`Na transferência de calor, medimos "quanto calor há num ponto" usando uma única grandeza: a temperatura $T$. Na **transferência de massa**, uma mistura tem vários componentes e precisamos dizer quanto existe da espécie $A$ por unidade de volume — e podemos fazer isso contando **massa** (kg) ou **mols** (mol). Saber transitar entre essas duas bases é o primeiro passo para não tropeçar nas unidades.`,
        },
        {
          type: "formula",
          title: "Concentrações e frações (mássica vs. molar)",
          text: r`- **Concentração mássica $\rho_A$ ($\text{kg/m}^3$) e molar $C_A$ ($\text{mol/m}^3$):** conectadas pela massa molar $M_A$: $$\rho_A=M_A C_A$$
- **Fração mássica $w_A$ e fração molar $x_A$ (ou $y_A$ em gases):** $$w_A=\frac{\rho_A}{\rho},\qquad x_A=\frac{C_A}{C}$$ com $\sum w_i=1$ e $\sum x_i=1$.
- **Para gás ideal:** concentração molar total $C=\dfrac{p}{RT}$, fração molar pela pressão parcial $y_A=\dfrac{p_A}{p}$ e massa molar média da mistura $M=\sum x_i M_i$.`,
        },
        {
          type: "compare",
          title: "Base mássica vs. Base molar",
          left: {
            label: "Base mássica (ρ_A, w_A)",
            tone: "neutral",
            items: [
              r`Fluxos em $\text{kg/(m}^2\cdot\text{s)}$.`,
              r`Natural quando há balanços de massa total ou escoamentos.`,
            ],
          },
          right: {
            label: "Base molar (C_A, x_A ou y_A)",
            tone: "neutral",
            items: [
              r`Fluxos em $\text{mol/(m}^2\cdot\text{s)}$.`,
              r`Natural em gases ideais ($y_A=p_A/p$) e reações químicas.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Convertendo fração molar em mássica no ar",
          open: true,
          statement: r`O ar seco tem composição molar aproximada de $21\%$ de $\mathrm{O_2}$ ($M_{\mathrm{O_2}}=32\text{ g/mol}$) e $79\%$ de $\mathrm{N_2}$ ($M_{\mathrm{N_2}}=28\text{ g/mol}$). Calcule a massa molar média do ar e a fração mássica de oxigênio $w_{\mathrm{O_2}}$.`,
          understand: r`Imagine uma amostra com $1\text{ mol}$ total de ar: ela contém $0{,}21\text{ mol}$ de $\mathrm{O_2}$ e $0{,}79\text{ mol}$ de $\mathrm{N_2}$. Multiplicando cada número de mols pela respectiva massa molar, achamos a massa de $\mathrm{O_2}$ e a massa total.`,
          steps: [
            r`**Calcule a massa de $\mathrm{O_2}$ em $1\text{ mol}$ de ar:** $m_{\mathrm{O_2}}=0{,}21\cdot 32=6{,}72\text{ g}$.`,
            r`**Calcule a massa de $\mathrm{N_2}$ em $1\text{ mol}$ de ar:** $m_{\mathrm{N_2}}=0{,}79\cdot 28=22{,}12\text{ g}$.`,
            r`**Some para achar a massa molar média do ar:** $M=6{,}72+22{,}12=28{,}84\text{ g/mol}$.`,
            r`**Divida a massa de $\mathrm{O_2}$ pela massa total:** $$w_{\mathrm{O_2}}=\frac{6{,}72}{28{,}84}\approx 0{,}233\ (23{,}3\%).$$`,
          ],
          answer: r`$M\approx 28{,}8\text{ g/mol}$ e $w_{\mathrm{O_2}}\approx 0{,}233$`,
          takeaway: r`Como o $\mathrm{O_2}$ ($32\text{ g/mol}$) é mais pesado que o $\mathrm{N_2}$ ($28\text{ g/mol}$), a fração **mássica** de oxigênio ($23{,}3\%$) é sempre maior que a fração **molar** ($21\%$).`,
        },
        {
          type: "checkpoint",
          question: r`Em uma mistura binária onde $M_A>M_B$, a fração mássica $w_A$ comparada à fração molar $x_A$ será:`,
          options: [
            {
              label: r`Maior ($w_A>x_A$), pois cada mol de $A$ pesa mais que a média`,
              correct: true,
              feedback: r`Isso mesmo! Moléculas mais pesadas contribuem mais para a massa total do que para a contagem de moléculas.`,
            },
            {
              label: r`Sempre igual ($w_A=x_A$)`,
              feedback: r`Só seria igual se $M_A=M_B$. Quando as massas molares diferem, $w_A$ e $x_A$ têm valores diferentes.`,
            },
          ],
        },
      ],
    },
    {
      id: "fick",
      title: "Lei de Fick e fluxos",
      blocks: [
        {
          type: "text",
          text: r`Por que uma gota de corante se espalha num copo d'água parado? Por causa da agitação térmica aleatória das moléculas, que gera um transporte líquido da região mais concentrada para a menos concentrada (**difusão**). Mas, se além disso o fluido estiver escoando em conjunto, as moléculas também são carregadas pelo movimento global (**advecção / arraste**).`,
        },
        {
          type: "formula",
          title: "Lei de Fick (fluxo difusivo)",
          text: r`$$J_A=-D_{AB}\frac{dC_A}{dz}$$ Aqui $J_A$ é o fluxo molar difusivo ($\text{mol/(m}^2\cdot\text{s)}$) em relação à velocidade média da mistura, e $D_{AB}$ é a **difusividade mássica** ($\text{m}^2\text{/s}$). Ordens de grandeza: gases $\sim 10^{-5}\text{ m}^2\text{/s}$, líquidos $\sim 10^{-9}\text{ m}^2\text{/s}$ (dez mil vezes mais lento!) e sólidos bem menores ainda. Em gases, $D_{AB}\propto\dfrac{T^{3/2}}{p}$.`,
        },
        {
          type: "formula",
          title: "Fluxo molar total (difusão + arraste)",
          text: r`$$N_A=x_A(N_A+N_B)+J_A=x_A(N_A+N_B)-CD_{AB}\frac{dx_A}{dz}$$ O primeiro termo representa a espécie $A$ sendo arrastada pelo fluxo molar total $(N_A+N_B)$ (proporcional à sua fração $x_A$), e o segundo termo é a difusão pura de Fick.`,
        },
        {
          type: "intuition",
          title: "Quando o fluxo total N_A vira só difusão J_A?",
          text: r`Há dois cenários clássicos de prova em que o termo de arraste $x_A(N_A+N_B)$ zera (ou fica desprezível) e $N_A=J_A$:
1. **Contradifusão equimolar:** para cada mol de $A$ que vai num sentido, $1\text{ mol}$ de $B$ vai no sentido oposto ($N_A=-N_B \implies N_A+N_B=0$).
2. **Solução muito diluída:** quando $x_A\ll 1$, a parcela $x_A(N_A+N_B)$ é minúscula frente a $J_A$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Fluxo difusivo e tempo de difusão",
          open: true,
          statement: r`Um gás com $D_{AB}=2\times 10^{-5}\text{ m}^2\text{/s}$ difunde através de uma camada parada de $L=1\text{ cm}=0{,}01\text{ m}$ com diferença de concentração $\Delta C_A=0{,}5\text{ mol/m}^3$. Calcule o fluxo difusivo $J_A$ e estime o tempo característico $\tau_{\text{dif}}\sim\frac{L^2}{D}$ para difundir $1\text{ cm}$ no ar ($D\sim 10^{-5}$) contra na água ($D\sim 10^{-9}$).`,
          understand: r`Em uma camada de espessura $L$ com concentração variando linearmente, $\frac{dC_A}{dz}\approx -\frac{\Delta C_A}{L}$. Já a escala de tempo vem de análise dimensional de $D$ ($\text{m}^2/\text{s}$).`,
          steps: [
            r`**Aplique a Lei de Fick em diferença finita:** $$J_A=D_{AB}\frac{\Delta C_A}{L}=2\times 10^{-5}\cdot\frac{0{,}5}{0{,}01}=2\times 10^{-5}\cdot 50=10^{-3}\text{ mol/(m}^2\cdot\text{s)}.$$`,
            r`**Estime o tempo de difusão de $1\text{ cm}$ no ar:** $$\tau_{\text{ar}}\sim\frac{L^2}{D_{\text{ar}}}=\frac{(0{,}01)^2}{10^{-5}}=\frac{10^{-4}}{10^{-5}}=10\text{ s}.$$`,
            r`**Estime o tempo de difusão de $1\text{ cm}$ na água:** $$\tau_{\text{água}}\sim\frac{(0{,}01)^2}{10^{-9}}=\frac{10^{-4}}{10^{-9}}=10^5\text{ s}\approx 28\text{ h}\ (\text{mais de um dia!}).$$`,
          ],
          answer: r`$J_A=10^{-3}\text{ mol/(m}^2\cdot\text{s)}$; $\tau_{\text{ar}}\sim 10\text{ s}$ vs. $\tau_{\text{água}}\sim 10^5\text{ s}$`,
          takeaway: r`É por isso que você mexe o café com a colher: esperar o açúcar difundir $1\text{ cm}$ na água parada levaria cerca de um dia!`,
        },
      ],
    },
    {
      id: "analogias",
      title: "Analogia com o calor",
      blocks: [
        {
          type: "text",
          text: r`A melhor notícia de Transferência de Massa é que você não precisa decorar tudo do zero: as equações de conservação de massa, calor e quantidade de movimento têm exatamente a mesma estrutura matemática.`,
        },
        {
          type: "compare",
          title: "Dicionário Calor ↔ Massa",
          left: {
            label: "Transferência de Calor",
            tone: "neutral",
            items: [
              r`Potencial motriz: Temperatura $T$.`,
              r`Lei de Fourier: $q''=-k\,\dfrac{dT}{dz}$.`,
              r`Difusividade térmica: $\alpha=\dfrac{k}{\rho c_p}$.`,
              r`Número de Prandtl: $Pr=\dfrac{\nu}{\alpha}$.`,
              r`Número de Nusselt: $Nu=\dfrac{hL}{k}$.`,
            ],
          },
          right: {
            label: "Transferência de Massa",
            tone: "good",
            items: [
              r`Potencial motriz: Concentração $C_A$.`,
              r`Lei de Fick: $J_A=-D_{AB}\,\dfrac{dC_A}{dz}$.`,
              r`Difusividade mássica: $D_{AB}$.`,
              r`Número de Schmidt: $Sc=\dfrac{\nu}{D_{AB}}$.`,
              r`Número de Sherwood: $Sh=\dfrac{h_m L}{D_{AB}}$.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Número de Lewis (conectando calor e massa)",
          text: r`$$Le=\frac{\alpha}{D_{AB}}=\frac{Sc}{Pr}$$ Ele compara quão rápido o calor se difunde em relação à massa. Para muitas misturas de ar e vapor d'água, $Le\approx 1$ (camada limite térmica e mássica têm quase a mesma espessura).`,
        },
        {
          type: "checkpoint",
          question: r`Se você dobrar a pressão de um gás ideal (mantendo $T$ constante), o que acontece com sua difusividade mássica $D_{AB}$?`,
          options: [
            {
              label: r`Dobra, pois há mais colisões por segundo`,
              feedback: r`Pense no caminho livre médio: com o dobro de moléculas no mesmo espaço, as moléculas batem mais umas nas outras e avançam **menos** longe — a difusão fica mais lenta.`,
            },
            {
              label: r`Cai pela metade, pois $D_{AB}\propto\dfrac{T^{3/2}}{p}$`,
              correct: true,
              feedback: r`Exato! Em gases, $D_{AB}$ é inversamente proporcional à pressão $p$, então dobrar a pressão reduz $D_{AB}$ à metade.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Enuncie a lei de Fick.`, r`Gradiente de concentração.`, [r`$J_A=-D_{AB}\frac{dC_A}{dz}$.`], r`$J=-D\,dC/dz$`),
      ex(r`Unidade de difusividade.`, r`Como a térmica.`, [r`m²/s.`], r`m²/s`),
      ex(r`Onde a difusão é mais rápida: gás ou líquido?`, r`Ordens de grandeza.`, [r`Gás: $10^{-5}$ contra $10^{-9}$ m²/s.`], r`No gás`),
      ex(r`Defina fração molar.`, r`Mols.`, [r`Mols de $A$ sobre mols totais.`], r`$x_A=C_A/C$`),
      ex(r`Qual número de calor corresponde ao Sherwood?`, r`Analogia.`, [r`Nusselt.`], r`Nusselt`),
    ],
    [
      ex(r`Concentração molar total de um gás ideal a $1$ atm e $298$ K.`, r`$\frac{p}{RT}$.`, [r`$\frac{101\,325}{8{,}314\cdot298}$.`], r`$\approx40{,}9$ mol/m³`),
      ex(r`Mistura de $2$ kg de $A$ e $3$ kg de $B$. Fração mássica de $A$?`, r`Massa sobre total.`, [r`$\frac25$.`], r`$0{,}4$`),
      ex(r`Fração mássica de $\mathrm{O_2}$ no ar ($21\%$ em mol).`, r`Ponderar pelas massas molares.`, [r`$\frac{6{,}72}{28{,}84}$.`], r`$\approx0{,}233$`),
      ex(r`$D=2\times10^{-5}$ m²/s, $\Delta C=0{,}5$ mol/m³ em $1$ cm. Fluxo difusivo?`, r`$D\frac{\Delta C}{L}$.`, [r`$2\times10^{-5}\cdot50$.`], r`$10^{-3}$ mol/(m²·s)`),
      ex(r`Schmidt do ar com $\nu=1{,}5\times10^{-5}$ e $D=2\times10^{-5}$ m²/s.`, r`$\frac\nu D$.`, [r`$0{,}75$.`], r`$0{,}75$`),
    ],
    [
      ex(r`De $300$ para $400$ K, quanto aumenta a difusividade de um gás?`, r`$T^{3/2}$.`, [r`$\left(\frac43\right)^{1{,}5}$.`], r`$\approx1{,}54$ vezes`),
      ex(r`O que mede o número de Lewis?`, r`$\frac{\alpha}{D}$.`, [r`Rapidez da difusão de calor frente à de massa.`], r`Difusão térmica/mássica`),
      ex(r`Quando o fluxo total é igual ao difusivo?`, r`Sem movimento global.`, [r`Na contradifusão equimolar, ou com $A$ muito diluído.`], r`Contradifusão equimolar (ou $A$ diluído)`),
      ex(r`Massa molar média do ar.`, r`$\sum x_iM_i$.`, [r`$0{,}21\cdot32+0{,}79\cdot28$.`], r`$\approx28{,}8$ g/mol`),
      ex(r`O que acontece com $D$ de um gás ao dobrar a pressão?`, r`$D\propto\frac1p$.`, [r`Cai à metade.`], r`Cai à metade`),
    ],
    [
      ex(r`Tempo para difundir $1$ cm na água ($D=10^{-9}$ m²/s).`, r`$\frac{L^2}{D}$.`, [r`$\frac{10^{-4}}{10^{-9}}$.`], r`$\sim10^5$ s (cerca de um dia)`),
      ex(r`E no ar ($D=10^{-5}$ m²/s)?`, r`$\frac{10^{-4}}{10^{-5}}$.`, [r`$10$ s.`], r`$\sim10$ s`),
      ex(r`Por que um perfume se espalha numa sala em segundos, e não em horas?`, r`Difusão pura seria lenta para metros.`, [r`$\frac{L^2}{D}$ para $3$ m daria horas; quem espalha são as correntes de convecção.`], r`Por convecção, não só difusão`),
      ex(r`Pressão parcial de $\mathrm{O_2}$ no ar a $1$ atm.`, r`$y_Ap$.`, [r`$0{,}21\cdot101{,}3$.`], r`$\approx21{,}3$ kPa`),
      ex(r`Escreva o fluxo total de $A$ numa mistura binária.`, r`Difusão mais arraste.`, [r`$N_A=x_A(N_A+N_B)-CD_{AB}\frac{dx_A}{dz}$.`], r`$N_A=x_A(N_A+N_B)+J_A$`),
    ],
  ],
  moreTopics: [],
};

export const difusaoMassica: Lesson = {
  slug: "difusao-massica",
  title: "Difusão Mássica",
  summary: "Difusão em regime permanente, através de gás estagnado, em membranas e transiente em meio semi-infinito.",
  goals: [
    "Calcular fluxos difusivos em paredes e membranas",
    "Tratar difusão através de gás estagnado (tubo de Stefan)",
    "Usar solubilidade e permeabilidade",
    "Resolver difusão transiente com a função erro",
  ],
  sections: [
    {
      id: "permanente",
      title: "Regime permanente",
      blocks: [
        {
          type: "text",
          text: r`Quando uma substância atravessa uma parede sólida ou uma membrana em regime permanente (sem acúmulo nem reação química), o perfil de concentração se estabiliza. Se a espécie for diluída ou houver contradifusão equimolar, aplicamos exatamente a mesma lógica de **resistências em série** que vimos na condução de calor.`,
        },
        {
          type: "formula",
          title: "Parede plana, cilindro e membranas (solubilidade e permeabilidade)",
          text: r`- **Parede plana (espessura $L$):** $N_A=\dfrac{D_{AB}(C_{A1}-C_{A2})}{L}$, com resistência difusiva $R_m=\dfrac{L}{D_{AB}A}$.
- **Parede cilíndrica (raios $r_1<r_2$):** $R_m=\dfrac{\ln(r_2/r_1)}{2\pi D_{AB}L}$.
- **Membranas gás-sólido:** um gás se dissolve na face do sólido com concentração $C_A=S\,p_A$, onde $S$ é a **solubilidade** (lei de Henry). Definindo a **permeabilidade** $P_m=D_{AB}S$, o fluxo em função das pressões parciais externas vira: $$N_A=\frac{P_m(p_{A1}-p_{A2})}{L}.$$`,
        },
        {
          type: "warning",
          text: r`Cuidado com a interface gás-sólido! A concentração $C_A$ dá um salto ao entrar no sólido (depende da solubilidade $S$). Nunca misture pressão parcial do gás com $D_{AB}$ sem incluir $S$ (ou usar direto $P_m=D_{AB}S$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Permeação através de uma membrana",
          open: true,
          statement: r`Uma membrana polimérica de espessura $L=0{,}1\text{ mm}=10^{-4}\text{ m}$ e permeabilidade $P_m=10^{-12}\text{ mol/(m}\cdot\text{s}\cdot\text{Pa)}$ separa um gás com diferença de pressão parcial $\Delta p=10^5\text{ Pa}$. Calcule o fluxo molar $N_A$ que atravessa a membrana.`,
          understand: r`Como o enunciado já fornece a permeabilidade $P_m=D_{AB}S$ e a diferença de pressão parcial $\Delta p$, usamos a forma da Lei de Fick já escrita para membranas.`,
          steps: [
            r`**Padronize a espessura em metros:** $L=0{,}1\text{ mm}=0{,}1\times 10^{-3}\text{ m}=10^{-4}\text{ m}$.`,
            r`**Substitua na equação da permeabilidade:** $$N_A=\frac{P_m\,\Delta p}{L}=\frac{10^{-12}\cdot 10^5}{10^{-4}}=\frac{10^{-7}}{10^{-4}}=10^{-3}\text{ mol/(m}^2\cdot\text{s)}.$$`,
          ],
          answer: r`$N_A=10^{-3}\text{ mol/(m}^2\cdot\text{s)}$`,
          takeaway: r`Se houver duas membranas diferentes coladas em série, some suas resistências $\frac{L_1}{P_{m,1}}+\frac{L_2}{P_{m,2}}$ no denominador!`,
        },
      ],
    },
    {
      id: "estagnado",
      title: "Difusão através de gás estagnado",
      blocks: [
        {
          type: "text",
          text: r`Imagine um tubo vertical com água líquida no fundo e ar seco soprando lá em cima (**tubo de Stefan**). A água evapora e o vapor $A$ sobe ($N_A>0$), mas o ar $B$ não se dissolve na água líquida e não tem para onde ir no fundo — logo, em regime permanente, o fluxo líquido de ar é zero ($N_B=0$).`,
        },
        {
          type: "intuition",
          title: "Por que aparece um logaritmo em vez de reta?",
          text: r`Como há menos ar perto do líquido e mais ar no topo, o ar $B$ tende a difundir para baixo. Para impedir que o ar atravesse o fundo fechado ($N_B=0$), surge um **vento global suave para cima** (fluxo convectivo de Stefan) que empurra o ar de volta. E esse mesmo vento global carrega o vapor $A$ junto, tornando $N_A$ **maior** do que a difusão pura de Fick!`,
        },
        {
          type: "formula",
          title: "Fluxo no tubo de Stefan (gás B estagnado, N_B = 0)",
          text: r`$$N_A=\frac{C D_{AB}}{L}\ln\left(\frac{1-x_{A2}}{1-x_{A1}}\right)$$ Aqui $C=\frac{p}{RT}$ é a concentração molar total do gás, $L$ é a distância da superfície do líquido até o topo do tubo, e $x_{A1}$, $x_{A2}$ são as frações molares do vapor na interface do líquido e no topo. Quando $A$ é muito diluído ($x_A\ll 1$), $\ln\frac{1-x_{A2}}{1-x_{A1}}\approx x_{A1}-x_{A2}$, recuperando a Lei de Fick simples.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Tubo de Stefan vs. Fick simples",
          open: true,
          statement: r`Num tubo de Stefan com $L=0{,}1\text{ m}$, $C=40{,}9\text{ mol/m}^3$ e $D_{AB}=2{,}6\times 10^{-5}\text{ m}^2\text{/s}$, a fração molar do vapor na superfície do líquido é $x_{A1}=0{,}10$ e no topo é $x_{A2}=0$. Calcule $N_A$ pela equação exata e compare com o que daria a Lei de Fick simples.`,
          understand: r`Aplicamos primeiro a fórmula exata com o logaritmo (que inclui o arraste global) e depois a aproximação linear $\frac{CD_{AB}(x_{A1}-x_{A2})}{L}$ para ver a diferença.`,
          steps: [
            r`**Calcule o pré-fator $\dfrac{CD_{AB}}{L}$:** $$\frac{CD_{AB}}{L}=\frac{40{,}9\cdot 2{,}6\times 10^{-5}}{0{,}1}\approx 0{,}01063\text{ mol/(m}^2\cdot\text{s)}.$$`,
            r`**Calcule o fator logarítmico:** $$\ln\left(\frac{1-x_{A2}}{1-x_{A1}}\right)=\ln\left(\frac{1-0}{1-0{,}10}\right)=\ln\left(\frac{1}{0{,}90}\right)\approx 0{,}1054.$$`,
            r`**Ache o fluxo exato no tubo de Stefan:** $$N_A=0{,}01063\cdot 0{,}1054\approx 1{,}12\times 10^{-3}\text{ mol/(m}^2\cdot\text{s)}.$$`,
            r`**Compare com Fick simples:** $N_{A,\text{Fick}}=0{,}01063\cdot(0{,}10-0)\approx 1{,}06\times 10^{-3}\text{ mol/(m}^2\cdot\text{s)}$ — cerca de $5\%$ menor porque ignora o arraste global.`,
          ],
          answer: r`$N_A\approx 1{,}12\times 10^{-3}\text{ mol/(m}^2\cdot\text{s)}$ (Fick simples dá $\approx 1{,}06\times 10^{-3}$, cerca de $5\%$ menor)`,
          takeaway: r`Quanto maior a fração molar $x_{A1}$ na interface (líquido mais volátil ou mais quente), maior é o erro de usar Fick simples no lugar do tubo de Stefan.`,
        },
        {
          type: "checkpoint",
          question: r`Num tubo de Stefan aberto no topo, se o nível do líquido baixar (aumentando a distância $L$ até a boca do tubo), o que acontece com a taxa de evaporação $N_A$?`,
          options: [
            {
              label: r`Aumenta, porque há mais ar no tubo`,
              feedback: r`Pense na resistência difusiva: o vapor precisa viajar um caminho $L$ maior até escapar no topo, então a taxa cai.`,
            },
            {
              label: r`Diminui, pois $N_A$ é inversamente proporcional a $L$`,
              correct: true,
              feedback: r`Exato! Quanto mais fundo o líquido desce, maior o caminho difusivo $L$ no denominador e mais lenta fica a evaporação.`,
            },
          ],
        },
      ],
    },
    {
      id: "transiente",
      title: "Difusão transiente",
      blocks: [
        {
          type: "text",
          text: r`Em processos como a **cementação** do aço (carbono entrando na superfície de uma engrenagem para endurecê-la) ou a **dopagem** de pastilhas de silício, a difusão varia com a posição $z$ e com o tempo $t$. Para tempos curtos ou peças espessas em que a frente de concentração ainda não atingiu o outro lado, tratamos o sólido como um **meio semi-infinito**.`,
        },
        {
          type: "formula",
          title: "Solução em meio semi-infinito (função erro)",
          text: r`Com a superfície mantida em $C_s$ a partir de $t=0$ e o interior inicialmente uniforme em $C_i$: $$\frac{C(z,t)-C_s}{C_i-C_s}=\operatorname{erf}\left(\frac{z}{2\sqrt{D_{AB}t}}\right)$$ Valores úteis para prova: $\operatorname{erf}(0)=0$, $\;\operatorname{erf}(0{,}5)\approx 0{,}52$, $\;\operatorname{erf}(1)\approx 0{,}84\;$ e $\;\operatorname{erf}(2)\approx 0{,}995\approx 1$.`,
        },
        {
          type: "intuition",
          title: "A regra da raiz do tempo (√t)",
          text: r`A profundidade de penetração escala com $\sqrt{D_{AB}t}$. Isso traz duas consequências práticas diretas:
- Para atingir a mesma razão de concentração no **dobro** da profundidade $z$, você precisa de **$4$ vezes** mais tempo ($2^2=4$)!
- Quando $\frac{z}{2\sqrt{D_{AB}t}}\ge 2$ (ou seja, além de $z\approx 4\sqrt{D_{AB}t}$), $\operatorname{erf}(2)\approx 1$ e $C\approx C_i$: o material ainda "nem percebeu" que a difusão começou.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Tempo de cementação no aço",
          open: true,
          statement: r`Um aço com concentração inicial de carbono $C_i=0{,}2\%$ tem sua superfície mantida em $C_s=1{,}2\%$. Quanto tempo é necessário para atingir $C=0{,}8\%$ a uma profundidade de $z=0{,}5\text{ mm}=5\times 10^{-4}\text{ m}$, sabendo que $D=10^{-11}\text{ m}^2\text{/s}$ e $\operatorname{erf}(0{,}37)\approx 0{,}40$?`,
          understand: r`Substituímos $C$, $C_s$ e $C_i$ no lado esquerdo para achar o valor de $\operatorname{erf}(\eta)$, igualamos ao argumento $\eta=0{,}37$ e isolamos o tempo $t$.`,
          steps: [
            r`**Calcule a razão adimensional de concentração:** $$\frac{C-C_s}{C_i-C_s}=\frac{0{,}8-1{,}2}{0{,}2-1{,}2}=\frac{-0{,}4}{-1{,}0}=0{,}40.$$`,
            r`**Encontre o argumento da função erro:** como $\operatorname{erf}(0{,}37)\approx 0{,}40$, temos $$\frac{z}{2\sqrt{Dt}}=0{,}37.$$`,
            r`**Isole $\sqrt{Dt}$:** $$\sqrt{Dt}=\frac{z}{2\cdot 0{,}37}=\frac{5\times 10^{-4}}{0{,}74}\approx 6{,}76\times 10^{-4}\text{ m}.$$`,
            r`**Eleve ao quadrado e divida por $D$:** $$t=\frac{(6{,}76\times 10^{-4})^2}{10^{-11}}=\frac{4{,}57\times 10^{-7}}{10^{-11}}\approx 4{,}6\times 10^4\text{ s}\approx 12{,}7\text{ h}.$$`,
          ],
          answer: r`$t\approx 4{,}6\times 10^4\text{ s}$ ($\approx 13\text{ h}$)`,
          pitfalls: [
            r`Trocar $C_s$ e $C_i$ no numerador e denominador — lembre que em $z=0$, $\operatorname{erf}(0)=0 \implies C=C_s$, então $C_s$ tem de ser o valor subtraído em cima e embaixo!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se o processo de cementação leva $4\text{ horas}$ para atingir certa concentração a $0{,}5\text{ mm}$ de profundidade, quanto tempo levará para atingir essa mesma concentração a $1{,}0\text{ mm}$ (o dobro da profundidade)?`,
          options: [
            {
              label: r`$8\text{ horas}$ (o dobro do tempo)`,
              feedback: r`Não é linear! Como o argumento depende de $\frac{z}{\sqrt{t}}$, dobrar $z$ exige quadruplicar $t$ para manter $\sqrt{t}$ dobrado.`,
            },
            {
              label: r`$16\text{ horas}$ ($4$ vezes o tempo)`,
              correct: true,
              feedback: r`Perfeito! Como $z\propto\sqrt{t}$, para dobrar $z$ precisamos de $2^2=4$ vezes o tempo: $4\cdot 4=16\text{ horas}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fluxo difusivo numa parede plana.`, r`Diferença de concentração.`, [r`$\frac{D(C_1-C_2)}{L}$.`], r`$N_A=D\Delta C/L$`),
      ex(r`O que é um gás estagnado?`, r`$N_B$.`, [r`Espécie que não tem fluxo líquido ($N_B=0$).`], r`Espécie com fluxo nulo`),
      ex(r`Defina permeabilidade.`, r`$D$ e $S$.`, [r`$P_m=DS$.`], r`Difusividade vezes solubilidade`),
      ex(r`Profundidade de penetração na difusão transiente.`, r`Raiz.`, [r`$\sim\sqrt{Dt}$.`], r`$\sim\sqrt{Dt}$`),
      ex(r`Que função aparece na difusão em meio semi-infinito?`, r`Gauss.`, [r`Função erro.`], r`$\operatorname{erf}$`),
    ],
    [
      ex(r`Membrana com $D=10^{-9}$ m²/s, $1$ mm de espessura, concentrações $2$ e $0{,}5$ mol/m³. Fluxo?`, r`$\frac{D\Delta C}{L}$.`, [r`$\frac{10^{-9}\cdot1{,}5}{10^{-3}}$.`], r`$1{,}5\times10^{-6}$ mol/(m²·s)`),
      ex(r`Penetração em $1$ h com $D=10^{-9}$ m²/s.`, r`$\sqrt{Dt}$.`, [r`$\sqrt{3{,}6\times10^{-6}}$.`], r`$\approx1{,}9$ mm`),
      ex(r`Tubo de Stefan: $x_{A1}=0{,}1$, $x_{A2}=0$, $C=40{,}9$ mol/m³, $D=2{,}6\times10^{-5}$, $L=0{,}1$ m. $N_A$?`, r`Fórmula com $\ln$.`, [r`$\frac{40{,}9\cdot2{,}6\times10^{-5}}{0{,}1}\ln\frac{1}{0{,}9}=0{,}0106\cdot0{,}105$.`], r`$\approx1{,}12\times10^{-3}$ mol/(m²·s)`),
      ex(r`Pela lei de Fick simples, quanto daria? Qual a diferença?`, r`$\frac{CD\Delta x}{L}$.`, [r`$0{,}0106\cdot0{,}1\approx1{,}06\times10^{-3}$.`], r`Cerca de $5\%$ menor`),
      ex(r`Resistência difusiva de uma parede cilíndrica.`, r`Como a térmica.`, [r`$\frac{\ln(r_2/r_1)}{2\pi DL}$.`], r`$\ln(r_2/r_1)/(2\pi DL)$`),
    ],
    [
      ex(r`Para dobrar a profundidade de cementação, quanto tempo a mais?`, r`$z\propto\sqrt t$.`, [r`$2^2$.`], r`$4$ vezes`),
      ex(r`No meio semi-infinito, quanto vale $\frac{C-C_s}{C_i-C_s}$ onde $\frac{z}{2\sqrt{Dt}}=0{,}5$?`, r`$\operatorname{erf}(0{,}5)$.`, [r`$\approx0{,}52$.`], r`$\approx0{,}52$`),
      ex(r`Membrana: $P_m=10^{-12}$ mol/(m·s·Pa), $L=0{,}1$ mm, $\Delta p=10^5$ Pa. Fluxo?`, r`$\frac{P_m\Delta p}{L}$.`, [r`$\frac{10^{-12}\cdot10^5}{10^{-4}}$.`], r`$10^{-3}$ mol/(m²·s)`),
      ex(r`Por que o fluxo no tubo de Stefan é maior que pelo Fick simples?`, r`Movimento global.`, [r`O ar estagnado obriga uma velocidade média em direção à saída, que arrasta o vapor.`], r`O arraste global ajuda`),
      ex(r`Por que a evaporação acelera conforme o nível do líquido sobe no tubo de Stefan?`, r`$L$ no denominador.`, [r`Caminho difusivo menor.`], r`O caminho $L$ diminui`),
    ],
    [
      ex(r`Aço com $0{,}2\%$ de C; superfície a $1{,}2\%$. Tempo para ter $0{,}8\%$ a $0{,}5$ mm com $D=10^{-11}$ m²/s ($\operatorname{erf}(0{,}37)\approx0{,}4$)?`, r`$\frac{0{,}8-1{,}2}{0{,}2-1{,}2}=0{,}4$.`, [r`$\frac{z}{2\sqrt{Dt}}=0{,}37$, $\sqrt{Dt}\approx6{,}76\times10^{-4}$.`, r`$t=\frac{4{,}57\times10^{-7}}{10^{-11}}$.`], r`$\approx4{,}6\times10^4$ s ($\approx13$ h)`),
      ex(r`Em que profundidade a concentração praticamente não mudou?`, r`$\operatorname{erf}(2)\approx1$.`, [r`$z\approx4\sqrt{Dt}$.`], r`Além de $\approx4\sqrt{Dt}$`),
      ex(r`O que é difusão com reação química e o módulo de Thiele?`, r`Catalisador poroso.`, [r`Compara a velocidade de reação com a de difusão: Thiele grande significa que só a casca do grão reage.`], r`Reação contra difusão no grão`),
      ex(r`Duas membranas em série. Como combinar?`, r`Resistências.`, [r`Some $\frac{L_i}{P_iA}$.`], r`Somando as resistências`),
      ex(r`Hidrogênio atravessa uma parede de aço proporcional a $\sqrt p$. Por quê?`, r`Dissolução dissociativa.`, [r`O $\mathrm{H_2}$ se dissocia em átomos ao se dissolver (lei de Sieverts): $C\propto\sqrt p$.`], r`Lei de Sieverts`),
    ],
  ],
  moreTopics: [],
};

export const conveccaoMassica: Lesson = {
  slug: "conveccao-massica",
  title: "Convecção Mássica",
  summary: "Coeficiente de transferência de massa, correlações de Sherwood, analogia calor-massa e evaporação.",
  goals: [
    "Calcular fluxos com o coeficiente de transferência de massa",
    "Usar correlações de Sherwood",
    "Aplicar a analogia de Chilton-Colburn",
    "Resolver problemas de evaporação e resfriamento evaporativo",
  ],
  sections: [
    {
      id: "coeficiente",
      title: "Coeficiente de transferência de massa",
      blocks: [
        {
          type: "text",
          text: r`Quando um fluido escoa sobre uma poça d'água, uma pastilha de naftalina ou um cristal de açúcar, o movimento do fluido renova a camada próxima à superfície e acelera muito a remoção de massa. Esse processo é a **convecção mássica**, e assim como fizemos com $h$ na Lei de Newton do calor, resumimos a hidrodinâmica no coeficiente $h_m$.`,
        },
        {
          type: "formula",
          title: "Lei convectiva de massa (análoga à Lei de Newton)",
          text: r`$$N_A=h_m A\,(C_{A,s}-C_{A,\infty}) \quad\text{ou}\quad \dot m_A=h_m A\,(\rho_{A,s}-\rho_{A,\infty})$$ Aqui $h_m$ é o **coeficiente de transferência de massa** e tem unidade de **velocidade ($\text{m/s}$)**! Na superfície de um líquido puro em contato com gás, a concentração de vapor na interface ($C_{A,s}$ ou $\rho_{A,s}$) é a concentração de **saturação** na temperatura da superfície.`,
        },
        {
          type: "formula",
          title: "Resistências entre duas fases (teoria dos dois filmes)",
          text: r`Quando a espécie atravessa duas fases em série (por exemplo, um gás se dissolvendo em um líquido agitado), com relação de equilíbrio na interface $C_{A,1}=m\,C_{A,2}$: $$\frac{1}{K}=\frac{1}{k_1}+\frac{m}{k_2}$$ O filme com o menor coeficiente (maior resistência $\frac{1}{k_1}$ ou $\frac{m}{k_2}$) é o gargalo que **controla** a velocidade global do processo.`,
        },
        {
          type: "checkpoint",
          question: r`Se o fluxo mássico $\dot m_A$ está em $\text{kg/s}$, a área $A$ em $\text{m}^2$ e $\rho_A$ em $\text{kg/m}^3$, qual é a unidade do coeficiente de transferência de massa $h_m$?`,
          options: [
            {
              label: r`$\text{m/s}$`,
              correct: true,
              feedback: r`Exato! Dividindo $\text{kg/s}$ por $(\text{m}^2 \cdot \text{kg/m}^3)$, cortamos $\text{kg}$ e sobra $\text{m}^3/(\text{m}^2\cdot\text{s})=\text{m/s}$.`,
            },
            {
              label: r`$\text{W/(m}^2\cdot\text{K)}$`,
              feedback: r`Essa é a unidade do coeficiente convectivo de **calor** ($h$). Em massa, $h_m$ tem dimensão de velocidade ($\text{m/s}$).`,
            },
          ],
        },
      ],
    },
    {
      id: "correlacoes",
      title: "Correlações",
      blocks: [
        {
          type: "text",
          text: r`Graças à analogia entre calor e massa, você não precisa decorar novas correlações do zero: pegue a correlação de convecção térmica da mesma geometria e faça a troca $Nu\to Sh$ e $Pr\to Sc$.`,
        },
        {
          type: "list",
          items: [
            r`**Placa plana laminar ($Re_L<5\times 10^5$):** $\overline{Sh}_L=0{,}664\,Re_L^{1/2}Sc^{1/3}$.`,
            r`**Esfera (Ranz-Marshall):** $Sh=2+0{,}6\,Re^{1/2}Sc^{1/3}$. Para uma gota ou partícula parada num fluido em repouso ($Re=0$), sobra $Sh=\dfrac{h_m d}{D_{AB}}=2$, ou seja, $h_m=\dfrac{2D_{AB}}{d}$ (difusão pura radial!).`,
            r`**Tubo turbulento (análoga de Dittus-Boelter):** $Sh=0{,}023\,Re^{0{,}8}Sc^{1/3}$.`,
          ],
        },
        {
          type: "formula",
          title: "Analogia de Chilton-Colburn (ligando h e h_m)",
          text: r`$$\frac{h}{h_m}=\rho c_p\,Le^{2/3}=\rho c_p\left(\frac{\alpha}{D_{AB}}\right)^{2/3}$$ Medindo o coeficiente de calor $h$ num experimento térmico, você calcula imediatamente o $h_m$ no mesmo escoamento — sem precisar medir concentrações!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando h_m por Sherwood e por Chilton-Colburn",
          open: true,
          statement: r`(a) Ar ($D_{AB}=2{,}5\times 10^{-5}\text{ m}^2\text{/s}$, $Sc=0{,}6$) escoa em regime laminar sobre uma placa plana de $L=0{,}5\text{ m}$ com $Re_L=10^5$. Calcule $\overline{Sh}_L$ e $h_m$. (b) Se num outro ensaio com ar ($\rho=1{,}2\text{ kg/m}^3$, $c_p=1007\text{ J/(kg}\cdot\text{K)}$, $Le^{2/3}=0{,}9$) o coeficiente térmico for $h=20\text{ W/(m}^2\cdot\text{K)}$, quanto vale $h_m$ por Chilton-Colburn?`,
          understand: r`Na parte (a), entramos na correlação da placa laminar e isolamos $h_m=\frac{\overline{Sh}_L D_{AB}}{L}$. Na parte (b), dividimos $h$ por $\rho c_p Le^{2/3}$.`,
          steps: [
            r`**Calcule $\overline{Sh}_L$ na placa laminar:** $(10^5)^{1/2}\approx 316{,}2$ e $(0{,}6)^{1/3}\approx 0{,}8434$. Logo: $$\overline{Sh}_L=0{,}664\cdot 316{,}2\cdot 0{,}8434\approx 177.$$`,
            r`**Converta $\overline{Sh}_L$ em $h_m$:** $$h_m=\frac{\overline{Sh}_L\,D_{AB}}{L}=\frac{177\cdot 2{,}5\times 10^{-5}}{0{,}5}\approx 8{,}9\times 10^{-3}\text{ m/s}.$$`,
            r`**Aplique Chilton-Colburn no item (b):** $$h_m=\frac{h}{\rho c_p\,Le^{2/3}}=\frac{20}{1{,}2\cdot 1007\cdot 0{,}9}=\frac{20}{1087{,}6}\approx 0{,}0184\text{ m/s}.$$`,
          ],
          answer: r`(a) $\overline{Sh}_L\approx 177$ e $h_m\approx 8{,}9\times 10^{-3}\text{ m/s}$; (b) $h_m\approx 0{,}018\text{ m/s}$`,
        },
      ],
    },
    {
      id: "evaporacao",
      title: "Evaporação",
      blocks: [
        {
          type: "text",
          text: r`Quando você sai da piscina num dia de vento, sente frio mesmo que o ar esteja morno. O motivo é o acoplamento entre calor e massa: para evaporar, a água absorve **calor latente de vaporização** ($h_{fg}$) diretamente da superfície molhada, resfriando-a até atingir um equilíbrio com o calor que chega do ar por convecção.`,
        },
        {
          type: "formula",
          title: "Balanço de energia no resfriamento evaporativo",
          text: r`Em regime permanente, todo o calor sensível transferido do ar para a superfície por convecção alimenta a evaporação: $$h\,(T_\infty-T_s)=h_m\,(\rho_{v,s}-\rho_{v,\infty})\,h_{fg}$$ Esse balanço explica o **termômetro de bulbo úmido** (que sempre marca temperatura menor que o bulbo seco quando o ar não está saturado), as torres de resfriamento industriais e a regulação térmica do corpo pelo suor.`,
        },
        {
          type: "intuition",
          title: "Por que dias úmidos parecem muito mais abafados?",
          text: r`O suor só resfria sua pele quando **evapora** (retirando $h_{fg}$). Em dias secos, $\rho_{v,\infty}$ é pequeno, então a diferença $(\rho_{v,s}-\rho_{v,\infty})$ é grande e o suor evapora fácil. Em dias muito úmidos, o ar já está quase saturado ($\rho_{v,\infty}\approx\rho_{v,s}$): a força motriz quase zera, o suor escorre sem evaporar e o corpo não consegue dissipar calor.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Taxa de evaporação e potência de resfriamento",
          open: true,
          statement: r`Água evapora de uma bandeja de área $A=1\text{ m}^2$ com $h_m=0{,}02\text{ m/s}$. A concentração de vapor saturado na superfície é $\rho_{v,s}=0{,}023\text{ kg/m}^3$ e no ar ambiente é $\rho_{v,\infty}=0{,}010\text{ kg/m}^3$. Sabendo que $h_{fg}=2{,}44\text{ MJ/kg}$, calcule a taxa de evaporação $\dot m_v$ e o calor retirado por segundo.`,
          understand: r`Primeiro achamos a taxa mássica evaporada $\dot m_v$ pela lei convectiva de massa e depois multiplicamos pelo calor latente $h_{fg}$ para achar a potência térmica consumida pela mudança de fase.`,
          steps: [
            r`**Calcule a força motriz de concentração:** $\Delta\rho_v=\rho_{v,s}-\rho_{v,\infty}=0{,}023-0{,}010=0{,}013\text{ kg/m}^3$.`,
            r`**Calcule a taxa mássica de evaporação:** $$\dot m_v=h_m A\,\Delta\rho_v=0{,}02\cdot 1\cdot 0{,}013=2{,}6\times 10^{-4}\text{ kg/s}.$$`,
            r`**Multiplique pelo calor latente $h_{fg}=2{,}44\times 10^6\text{ J/kg}$:** $$q_{\text{evap}}=\dot m_v\,h_{fg}=2{,}6\times 10^{-4}\cdot 2{,}44\times 10^6\approx 634\text{ W}.$$`,
          ],
          answer: r`$\dot m_v=2{,}6\times 10^{-4}\text{ kg/s}$ e $q_{\text{evap}}\approx 634\text{ W}$`,
          takeaway: r`Repare na eficiência da evaporação: apenas $0{,}26\text{ g/s}$ de água evaporando já retiram $634\text{ W}$ de calor!`,
        },
        {
          type: "checkpoint",
          question: r`Quando o ar ambiente está com $100\%$ de umidade relativa ($\rho_{v,\infty}=\rho_{v,s}$ na temperatura do ar), o que marca um termômetro de bulbo úmido em comparação com o de bulbo seco?`,
          options: [
            {
              label: r`Marca a mesma temperatura do bulbo seco, pois não há evaporação líquida`,
              correct: true,
              feedback: r`Exato! Sem diferença de concentração ($\rho_{v,s}-\rho_{v,\infty}=0$), a água não evapora, não retira calor latente e $T_s=T_\infty$.`,
            },
            {
              label: r`Marca bem menos, porque a água no pano sempre resfria`,
              feedback: r`A água só resfria se conseguir **evaporar**. Com o ar saturado a $100\%$, a força motriz de massa zera e não há resfriamento evaporativo.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Equação do fluxo por convecção mássica.`, r`Análoga a Newton.`, [r`$N_A=h_mA\Delta C$.`], r`$N=h_mA(C_s-C_\infty)$`),
      ex(r`Defina o número de Sherwood.`, r`Análogo de Nusselt.`, [r`$\frac{h_mL}{D}$.`], r`$Sh=h_mL/D$`),
      ex(r`Unidade de $h_m$.`, r`$\frac{\text{mol/(m}^2\text{s)}}{\text{mol/m}^3}$.`, [r`m/s.`], r`m/s`),
      ex(r`$Sh$ de uma esfera parada num fluido em repouso.`, r`Só difusão.`, [r`$2$.`], r`$2$`),
      ex(r`Como adaptar uma correlação de calor para massa?`, r`Troque os números.`, [r`$Nu\to Sh$ e $Pr\to Sc$.`], r`$Nu\to Sh$, $Pr\to Sc$`),
    ],
    [
      ex(r`$h_m=0{,}02$ m/s, $A=1$ m², vapor a $0{,}023$ kg/m³ na superfície e $0{,}010$ no ar. Taxa de evaporação?`, r`$h_mA\Delta\rho$.`, [r`$0{,}02\cdot0{,}013$.`], r`$2{,}6\times10^{-4}$ kg/s`),
      ex(r`Placa com $Re_L=10^5$ e $Sc=0{,}6$. $\overline{Sh}$?`, r`$0{,}664Re^{1/2}Sc^{1/3}$.`, [r`$0{,}664\cdot316\cdot0{,}843$.`], r`$\approx177$`),
      ex(r`Com $D=2{,}5\times10^{-5}$ e $L=0{,}5$ m, quanto vale $h_m$?`, r`$\frac{Sh\,D}{L}$.`, [r`$\frac{177\cdot2{,}5\times10^{-5}}{0{,}5}$.`], r`$\approx8{,}9\times10^{-3}$ m/s`),
      ex(r`Gota com $Re=100$ e $Sc=0{,}6$. $Sh$ por Ranz-Marshall?`, r`$2+0{,}6Re^{1/2}Sc^{1/3}$.`, [r`$2+0{,}6\cdot10\cdot0{,}843$.`], r`$\approx7{,}1$`),
      ex(r`Uma esfera de diâmetro $d$ parada no ar. $h_m$?`, r`$Sh=2$.`, [r`$h_m=\frac{2D}{d}$.`], r`$2D/d$`),
    ],
    [
      ex(r`$h=20$ W/(m²·K), ar com $\rho=1{,}2$, $c_p=1007$ e $Le^{2/3}\approx0{,}9$. $h_m$?`, r`Chilton-Colburn.`, [r`$\frac{20}{1{,}2\cdot1007\cdot0{,}9}$.`], r`$\approx0{,}018$ m/s`),
      ex(r`Calor retirado ao evaporar $2{,}6\times10^{-4}$ kg/s de água ($h_{fg}=2{,}44$ MJ/kg).`, r`$\dot mh_{fg}$.`, [r`$2{,}6\times10^{-4}\cdot2{,}44\times10^6$.`], r`$\approx634$ W`),
      ex(r`Placa laminar: dobrando a velocidade, quanto muda $h_m$?`, r`$Sh\propto Re^{1/2}$.`, [r`$\sqrt2$.`], r`Aumenta $\approx41\%$`),
      ex(r`Por que o bulbo úmido marca menos que o seco?`, r`Evaporação.`, [r`A evaporação retira calor latente até que a convecção equilibre.`], r`A evaporação resfria`),
      ex(r`Por que o suor refresca pouco em dias úmidos?`, r`Força motriz.`, [r`O ar já tem muito vapor, $\Delta\rho_v$ é pequeno e pouca água evapora.`], r`Diferença de concentração pequena`),
    ],
    [
      ex(r`Teoria dos dois filmes: $k_1=0{,}01$ e $k_2=0{,}001$ m/s, $m=1$. Coeficiente global?`, r`$\frac1K=\frac1{k_1}+\frac{m}{k_2}$.`, [r`$100+1000=1100$.`], r`$K\approx9{,}1\times10^{-4}$ m/s (o filme 2 controla)`),
      ex(r`Como medir $h_m$ com naftalina?`, r`Sublimação.`, [r`Mede-se a massa perdida por uma peça de naftalina num escoamento e a pressão de vapor conhecida dá a força motriz.`], r`Pela perda de massa por sublimação`),
      ex(r`Escreva o balanço de energia de uma superfície molhada em regime permanente.`, r`Convecção supre a evaporação.`, [r`$h(T_\infty-T_s)=h_m(\rho_{v,s}-\rho_{v,\infty})h_{fg}$.`], r`Calor sensível recebido $=$ calor latente perdido`),
      ex(r`Uma bolinha de açúcar dissolve na água parada. Fluxo depende de quê?`, r`$Sh=2$.`, [r`$h_m=\frac{2D}{d}$: dissolve mais rápido quanto menor.`], r`De $D$, do diâmetro e da solubilidade`),
      ex(r`Escreva o Sherwood para um tubo turbulento.`, r`Análogo de Dittus-Boelter.`, [r`$0{,}023Re^{0{,}8}Sc^{1/3}$.`], r`$Sh=0{,}023\,Re^{0{,}8}Sc^{1/3}$`),
    ],
  ],
  moreTopics: [],
};
