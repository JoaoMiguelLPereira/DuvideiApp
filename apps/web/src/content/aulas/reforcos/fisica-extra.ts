import { q } from "./q";
import type { Reforco } from "./types";

const r = String.raw;

/** Mais exercícios nas aulas de física que tinham 3 por nível. */
export const FISICA_EXTRA: Record<string, Reforco> = {
  "circuitos-i": {
    exercises: [
      [
        q(r`Qual é a resistência equivalente de $2\ \Omega$ e $3\ \Omega$ em série?`, r`Em série, soma.`, r`$2+3$.`, r`$5\ \Omega$`),
        q(r`Qual é a resistência equivalente de $6\ \Omega$ e $3\ \Omega$ em paralelo?`, r`$\frac{R_1R_2}{R_1+R_2}$.`, r`$\frac{18}9$.`, r`$2\ \Omega$`),
      ],
      [
        q(r`Uma bateria de $12$ V alimenta $4\ \Omega$ e $2\ \Omega$ em série. Qual é a corrente?`, r`$I=\frac{V}{R_{eq}}$.`, r`$\frac{12}6$.`, r`$2$ A`),
        q(r`Num divisor de tensão com $10$ V, $R_1=2$ kΩ e $R_2=3$ kΩ, qual é a tensão em $R_2$?`, r`$V_2=V\frac{R_2}{R_1+R_2}$.`, r`$10\cdot\frac35$.`, r`$6$ V`),
      ],
      [
        q(r`Uma bateria com $\varepsilon=12$ V e $r=0{,}5\ \Omega$ alimenta $R=5{,}5\ \Omega$. Ache a corrente e a tensão nos terminais.`, r`$I=\frac{\varepsilon}{R+r}$; $V=\varepsilon-Ir$.`, r`$I=2$ A; $V=12-1$.`, r`$I=2$ A e $V=11$ V`),
        q(r`Qual é a resistência equivalente de três resistores iguais $R$ em paralelo?`, r`$\frac1{R_{eq}}=\frac3R$.`, r`Inverta.`, r`$\dfrac R3$`),
      ],
      [
        q(r`Uma fonte com $\varepsilon=12$ V e $r=2\ \Omega$ alimenta um resistor $R$. Qual é a máxima potência que $R$ pode receber?`, r`Máxima quando $R=r$: $P=\frac{\varepsilon^2}{4r}$.`, r`$\frac{144}{8}$.`, r`$18$ W (com $R=2\ \Omega$)`),
        q(r`Um resistor de $2\ \Omega$ está em série com o paralelo de $6\ \Omega$ e $3\ \Omega$, ligado a $12$ V. Qual é a corrente no de $6\ \Omega$?`, r`$R_{eq}=2+2=4$; $I=3$ A.`, r`Tensão no paralelo: $3\cdot2=6$ V.`, r`$1$ A`),
      ],
    ],
  },

  "circuitos-ii": {
    exercises: [
      [
        q(r`O que diz a lei dos nós de Kirchhoff?`, r`Conservação da carga.`, r`O que entra é o que sai.`, r`A soma das correntes que entram num nó é igual à soma das que saem`),
        q(r`Qual é a constante de tempo de um circuito RC com $R=1$ kΩ e $C=1$ mF?`, r`$\tau=RC$.`, r`$10^3\cdot10^{-3}$.`, r`$1$ s`),
      ],
      [
        q(r`Que fração da carga final um capacitor atinge após uma constante de tempo?`, r`$q=q_{max}(1-e^{-t/\tau})$.`, r`$1-e^{-1}$.`, r`$\approx63\%$`),
        q(r`Duas baterias, de $9$ V e $3$ V, estão em série com polaridades opostas e um resistor de $2\ \Omega$. Qual é a corrente?`, r`As fem se subtraem.`, r`$\frac{9-3}{2}$.`, r`$3$ A`),
      ],
      [
        q(r`Em quanto tempo um capacitor que se descarrega por um resistor perde metade da carga?`, r`$e^{-t/\tau}=\frac12$.`, r`$t=\tau\ln2$.`, r`$t=RC\ln2\approx0{,}69\,RC$`),
        q(r`Uma fonte de $12$ V alimenta $R_1=2\ \Omega$ em série com dois resistores de $4\ \Omega$ em paralelo. Ache a corrente total e em cada ramo.`, r`O paralelo dá $2\ \Omega$.`, r`$I=\frac{12}4=3$ A, que se divide igualmente.`, r`$3$ A no total; $1{,}5$ A em cada ramo`),
      ],
      [
        q(r`Ao carregar um capacitor $C$ com uma fonte $\varepsilon$ por um resistor, quanta energia o resistor dissipa?`, r`A fonte fornece $C\varepsilon^2$; o capacitor guarda $\frac12C\varepsilon^2$.`, r`A diferença vira calor.`, r`$\dfrac12C\varepsilon^2$, a mesma que fica no capacitor`),
        q(r`Duas fontes, $\varepsilon_1=6$ V com $R_1=1\ \Omega$ e $\varepsilon_2=3$ V com $R_2=1\ \Omega$, estão em paralelo com $R_3=1\ \Omega$ (polos positivos no mesmo nó). Ache as correntes.`, r`Tensão $V$ no nó: $(6-V)+(3-V)=V$.`, r`$V=3$ V.`, r`$I_1=3$ A, $I_2=0$, $I_3=3$ A`),
      ],
    ],
  },

  "dimensoes-e-unidades": {
    exercises: [
      [
        q(r`Converta $72$ km/h para m/s.`, r`Divida por $3{,}6$.`, r`$\frac{72}{3{,}6}$.`, r`$20$ m/s`),
        q(r`Qual é a dimensão de força?`, r`$F=ma$.`, r`$M\cdot LT^{-2}$.`, r`$[F]=MLT^{-2}$`),
      ],
      [
        q(r`Converta $1$ g/cm³ para kg/m³.`, r`$1$ g $=10^{-3}$ kg; $1$ cm³ $=10^{-6}$ m³.`, r`$\frac{10^{-3}}{10^{-6}}$.`, r`$1000$ kg/m³`),
        q(r`Qual é a dimensão de energia?`, r`$E=\frac12mv^2$.`, r`$M\cdot L^2T^{-2}$.`, r`$[E]=ML^2T^{-2}$`),
      ],
      [
        q(r`A equação $v^2=v_0^2+2a\,\Delta x$ é dimensionalmente consistente?`, r`Compare as dimensões dos termos.`, r`$L^2T^{-2}$ em todos.`, r`Sim`),
        q(r`O período de um pêndulo depende só de $L$ e $g$. Por análise dimensional, como?`, r`$T=kL^ag^b$; $T^1=L^a(LT^{-2})^b$.`, r`$-2b=1$ e $a+b=0$: $b=-\frac12$, $a=\frac12$.`, r`$T\propto\sqrt{L/g}$`),
      ],
      [
        q(r`Converta $1$ kWh para joules.`, r`$1000$ W $\cdot3600$ s.`, r`$3{,}6\cdot10^6$.`, r`$3{,}6\cdot10^6$ J`),
        q(r`Qual é a dimensão de $G$ em $F=G\dfrac{m_1m_2}{r^2}$?`, r`$[G]=\frac{[F]L^2}{M^2}$.`, r`$\frac{MLT^{-2}L^2}{M^2}$.`, r`$M^{-1}L^3T^{-2}$`),
      ],
    ],
  },

  "algarismos-significativos": {
    exercises: [
      [
        q(r`Quantos algarismos significativos tem $0{,}00340$?`, r`Zeros à esquerda não contam; o zero final conta.`, r`$3$, $4$, $0$.`, r`$3$`),
        q(r`Calcule $2{,}5\times3{,}42$ com os algarismos certos.`, r`Produto: menor número de AS ($2$).`, r`$8{,}55\to8{,}6$.`, r`$8{,}6$`),
      ],
      [
        q(r`Calcule $12{,}11+0{,}3$ com os algarismos certos.`, r`Soma: menor número de casas decimais ($1$).`, r`$12{,}41\to12{,}4$.`, r`$12{,}4$`),
        q(r`Quantos algarismos significativos tem $4{,}0\times10^3$?`, r`Conte só a mantissa.`, r`$4$ e $0$.`, r`$2$`),
      ],
      [
        q(r`Qual é a área de um retângulo de $3{,}2$ cm por $4{,}15$ cm?`, r`$2$ AS no resultado.`, r`$13{,}28\to13$.`, r`$13$ cm²`),
        q(r`Arredonde $0{,}04567$ para $2$ algarismos significativos.`, r`Os significativos começam no $4$.`, r`$0{,}046$.`, r`$0{,}046$`),
      ],
      [
        q(r`Calcule $\sqrt{16{,}0}$ com os algarismos certos.`, r`Mantém $3$ AS.`, r`$4{,}00$.`, r`$4{,}00$`),
        q(r`Qual é o erro relativo da medida $10{,}0\pm0{,}1$?`, r`$\frac{0{,}1}{10{,}0}$.`, r`$0{,}01$.`, r`$1\%$`),
      ],
    ],
  },

  "introducao-ao-equilibrio-estatico": {
    exercises: [
      [
        q(r`Quais são as duas condições de equilíbrio de um corpo rígido?`, r`Translação e rotação.`, r`Força e torque.`, r`$\sum\vec F=\vec0$ e $\sum\vec\tau=\vec0$`),
        q(r`Numa gangorra, uma criança de $30$ kg está a $2$ m do apoio. A que massa a $3$ m do outro lado a equilibra?`, r`Torques iguais.`, r`$30\cdot2=m\cdot3$.`, r`$20$ kg`),
      ],
      [
        q(r`Uma barra uniforme de $10$ kg e $4$ m está apoiada nas pontas. Quanto cada apoio sustenta ($g=10$ m/s²)?`, r`Simetria.`, r`$\frac{100}{2}$.`, r`$50$ N cada`),
        q(r`Ache o centro de gravidade de $2$ kg em $x=0$ e $3$ kg em $x=5$ m.`, r`$\bar x=\frac{\sum mx}{\sum m}$.`, r`$\frac{15}{5}$.`, r`$x=3$ m`),
      ],
      [
        q(r`Uma barra de $2$ m e $20$ kg apoia-se em $x=0$ e $x=2$, com $10$ kg pendurados em $x=0{,}5$. Ache as reações ($g=10$).`, r`Torques em torno de $x=0$.`, r`$2N_2=200\cdot1+100\cdot0{,}5$: $N_2=125$ N.`, r`$N_1=175$ N e $N_2=125$ N`),
        q(r`De um quadrado de lado $2$ (com um canto na origem) retira-se o quadrado $[0,1]^2$. Onde fica o centro de gravidade?`, r`Some o inteiro e "subtraia" o pedaço.`, r`$\frac{4(1,1)-1\cdot(0{,}5;\ 0{,}5)}{3}$.`, r`$\left(\frac76,\frac76\right)$`),
      ],
      [
        q(r`Uma escada de $5$ m e $20$ kg encosta numa parede lisa, com o pé a $3$ m da parede. Ache as forças e o atrito mínimo ($g=10$).`, r`Torque em torno do pé: $N_p\cdot4=200\cdot1{,}5$.`, r`$N_p=75$ N, atrito $75$ N, normal do chão $200$ N.`, r`$\mu_{min}=\dfrac{75}{200}=0{,}375$`),
        q(r`Até que ângulo uma caixa cúbica homogênea pode ser inclinada sobre uma aresta antes de tombar?`, r`Tomba quando o CG passa da vertical da aresta.`, r`A diagonal da face faz $45^\circ$ com a base.`, r`$45^\circ$`),
      ],
    ],
  },

  "equilibrio-estatico-em-cordas-e-barras": {
    exercises: [
      [
        q(r`Um peso de $100$ N pende de uma corda vertical. Qual é a tensão?`, r`Equilíbrio vertical.`, r`$T=P$.`, r`$100$ N`),
        q(r`Um peso $P$ pende de duas cordas simétricas que fazem $60^\circ$ com a horizontal. Qual é a tensão em cada?`, r`$2T\sen60^\circ=P$.`, r`$T=\frac{P}{\sqrt3}$.`, r`$T=\dfrac{P}{\sqrt3}\approx0{,}58P$`),
      ],
      [
        q(r`Um peso de $100$ N pende de duas cordas que fazem $30^\circ$ e $60^\circ$ com a horizontal. Ache as tensões.`, r`$T_1\cos30^\circ=T_2\cos60^\circ$ e $T_1\sen30^\circ+T_2\sen60^\circ=100$.`, r`$T_1=\frac{T_2}{\sqrt3}$; então $\frac{2T_2}{\sqrt3}=100$.`, r`$T_1=50$ N (a de $30^\circ$) e $T_2=50\sqrt3\approx86{,}6$ N`),
        q(r`Uma barra horizontal de $2$ m e $10$ kg tem dobradiça na parede e um cabo vertical na ponta. Qual é a tensão ($g=10$)?`, r`Torque em torno da dobradiça.`, r`$T\cdot2=100\cdot1$.`, r`$50$ N`),
      ],
      [
        q(r`Uma barra horizontal de $2$ m e $10$ kg tem dobradiça na parede e, na ponta, um cabo que faz $30^\circ$ com a barra. Ache a tensão e a força da dobradiça ($g=10$).`, r`$T\sen30^\circ\cdot2=100\cdot1$.`, r`$T=100$ N; $H=T\cos30^\circ$, $V=100-T\sen30^\circ$.`, r`$T=100$ N; dobradiça: $H\approx86{,}6$ N e $V=50$ N`),
        q(r`Uma barra de $3$ m e $30$ kg pende de dois fios verticais em $x=0$ e $x=2$ m. Ache as tensões ($g=10$).`, r`Torque em torno de $x=0$: o peso atua em $1{,}5$ m.`, r`$2T_2=300\cdot1{,}5$.`, r`$T_1=75$ N e $T_2=225$ N`),
      ],
      [
        q(r`Um peso de $10$ N pende do meio de uma corda quase esticada, cujos lados fazem $5^\circ$ com a horizontal. Qual é a tensão?`, r`$2T\sen5^\circ=10$.`, r`$\sen5^\circ\approx0{,}087$.`, r`$\approx57$ N: cordas quase retas têm tensões enormes`),
        q(r`Na barra com cabo a $30^\circ$ ($2$ m, $10$ kg), pendura-se mais $20$ kg na ponta. Qual é a nova tensão ($g=10$)?`, r`$T\sen30^\circ\cdot2=100\cdot1+200\cdot2$.`, r`$T=500$.`, r`$500$ N`),
      ],
    ],
  },

  elasticidade: {
    after: [
      {
        id: "tres-modulos",
        title: "Os três módulos",
        blocks: [
          {
            type: "formula",
            title: "Tensão = módulo × deformação",
            text: r`Tração: $\dfrac FA=Y\dfrac{\Delta L}{L}$ (Young). $\quad$ Cisalhamento: $\dfrac FA=S\dfrac{\Delta x}{h}$. $\quad$ Volume: $\Delta p=-B\dfrac{\Delta V}{V}$.`,
          },
          {
            type: "text",
            text: r`Os três dizem a mesma coisa: no regime elástico, a deformação relativa é proporcional à tensão (lei de Hooke). Módulos grandes significam materiais rígidos: o aço tem $Y\approx2\cdot10^{11}$ Pa, a borracha cerca de $10^6$ Pa.`,
          },
          {
            type: "example",
            statement: r`Um fio de aço ($Y=2\cdot10^{11}$ Pa) de $2$ m e seção $1$ mm² sustenta $200$ N. Quanto ele estica?`,
            steps: [r`$\Delta L=\frac{FL}{AY}=\frac{200\cdot2}{10^{-6}\cdot2\cdot10^{11}}$.`],
            answer: r`$2\cdot10^{-3}$ m $=2$ mm`,
          },
        ],
      },
    ],
    exercises: [
      [
        q(r`Como se define o módulo de Young?`, r`Razão entre duas grandezas.`, r`Tensão sobre deformação.`, r`$Y=\dfrac{F/A}{\Delta L/L}$`),
        q(r`Qual é a tensão num fio de $1$ mm² que sustenta $1000$ N?`, r`$\frac FA$ com $A=10^{-6}$ m².`, r`$\frac{1000}{10^{-6}}$.`, r`$10^9$ Pa`),
      ],
      [
        q(r`Um fio de aço ($Y=2\cdot10^{11}$ Pa), $2$ m, $1$ mm², sustenta $200$ N. Quanto estica?`, r`$\Delta L=\frac{FL}{AY}$.`, r`$\frac{400}{2\cdot10^5}$.`, r`$2$ mm`),
        q(r`Uma barra de $1$ m alonga $1$ mm. Qual é a deformação?`, r`$\frac{\Delta L}L$.`, r`$\frac{10^{-3}}{1}$.`, r`$10^{-3}$ ($0{,}1\%$)`),
      ],
      [
        q(r`Um material com $B=2\cdot10^9$ Pa sofre um aumento de pressão de $10^7$ Pa. Qual é a variação relativa de volume?`, r`$\frac{\Delta V}V=-\frac{\Delta p}{B}$.`, r`$-\frac{10^7}{2\cdot10^9}$.`, r`$-0{,}5\%$`),
        q(r`Um bloco de altura $0{,}1$ m e base $0{,}01$ m² ($S=10^8$ Pa) recebe uma força de cisalhamento de $1000$ N. Quanto o topo se desloca?`, r`$\Delta x=\frac{Fh}{AS}$.`, r`$\frac{100}{10^6}$.`, r`$10^{-4}$ m $=0{,}1$ mm`),
      ],
      [
        q(r`Dois fios iguais sustentam um peso: primeiro emendados (em série), depois lado a lado (em paralelo). Compare os alongamentos com o de um fio só.`, r`Em série o comprimento dobra; em paralelo a área dobra.`, r`$\Delta L\propto\frac{FL}{A}$.`, r`Em série alonga o dobro; em paralelo, a metade`),
        q(r`Quanta energia elástica fica num fio que estica $2$ mm sob $200$ N?`, r`$U=\frac12F\,\Delta L$.`, r`$\frac12\cdot200\cdot0{,}002$.`, r`$0{,}2$ J`),
      ],
    ],
  },

  "equilibrio-estatico-em-corpos-de-2-ou-3-dimensoes": {
    exercises: [
      [
        q(r`Calcule o torque de $F=(0,10,0)$ N aplicada em $r=(1,0,0)$ m.`, r`$\tau=r\times F$.`, r`$\mathbf i\times10\mathbf j$.`, r`$(0,0,10)$ N·m`),
        q(r`Quantas equações de equilíbrio independentes há para um corpo rígido em 3D?`, r`Força e torque, cada um com $3$ componentes.`, r`$3+3$.`, r`$6$`),
      ],
      [
        q(r`Calcule o torque de $F=(0,0,-10)$ N aplicada em $r=(2,1,0)$ m.`, r`Produto vetorial.`, r`$(1\cdot(-10)-0,\ 0-2\cdot(-10),\ 0)$.`, r`$(-10,\ 20,\ 0)$ N·m`),
        q(r`Uma mesa quadrada com $4$ pernas iguais tem uma carga $P$ no centro. Quanto cada perna sustenta (supondo simetria)?`, r`Simetria.`, r`$\frac P4$.`, r`$\dfrac P4$`),
      ],
      [
        q(r`Uma placa de $2\times1$ m e $40$ kg (CG no centro) apoia-se em $(0,0)$, $(2,0)$ e $(1,1)$. Ache as reações ($g=10$).`, r`$\sum F_z=0$ e torques em torno dos eixos $x$ e $y$.`, r`$C\cdot1=400\cdot0{,}5$; $2B+C=400$; $A+B+C=400$.`, r`$A=100$ N, $B=100$ N, $C=200$ N`),
        q(r`Por que uma mesa de $4$ pernas é estaticamente indeterminada?`, r`Compare incógnitas e equações úteis.`, r`$4$ reações verticais e só $3$ equações ($F_z$, $\tau_x$, $\tau_y$).`, r`Há mais incógnitas que equações: é hiperestática`),
      ],
      [
        q(r`Forças $(0,0,5)$ N em $(1,0,0)$ e $(0,0,-5)$ N em $(-1,0,0)$ formam um binário. Qual é o torque total?`, r`Some os dois $r\times F$.`, r`Cada um dá $(0,-5,0)$.`, r`$(0,-10,0)$ N·m (o mesmo em relação a qualquer ponto)`),
        q(r`Uma porta de $20$ kg e $1$ m de largura pende de duas dobradiças separadas por $1{,}6$ m. Qual é a força horizontal em cada dobradiça ($g=10$)?`, r`Torque do peso em torno da dobradiça de baixo.`, r`$H\cdot1{,}6=200\cdot0{,}5$.`, r`$62{,}5$ N (para fora na de cima, para dentro na de baixo)`),
      ],
    ],
  },

  "espelhos-e-lentes": {
    exercises: [
      [
        q(r`Um objeto está a $2$ m de um espelho plano. Onde fica a imagem?`, r`Simetria.`, r`Mesma distância, atrás do espelho.`, r`A $2$ m atrás do espelho (virtual)`),
        q(r`Qual é a distância focal de um espelho côncavo de raio $20$ cm?`, r`$f=\frac R2$.`, r`$10$ cm.`, r`$10$ cm`),
      ],
      [
        q(r`Um objeto está a $30$ cm de um espelho côncavo de $f=10$ cm. Ache a imagem.`, r`$\frac1f=\frac1p+\frac1q$.`, r`$\frac1q=\frac1{10}-\frac1{30}$: $q=15$; $m=-\frac{15}{30}$.`, r`Real e invertida, a $15$ cm, metade do tamanho`),
        q(r`Uma lente convergente de $f=20$ cm forma imagem de um objeto a $60$ cm. Onde e de que tamanho?`, r`Mesma equação.`, r`$\frac1q=\frac1{20}-\frac1{60}$: $q=30$; $m=-\frac12$.`, r`Real, a $30$ cm, invertida e com metade do tamanho`),
      ],
      [
        q(r`Um objeto está a $10$ cm de um espelho convexo de $f=-10$ cm. Ache a imagem.`, r`$\frac1q=-\frac1{10}-\frac1{10}$.`, r`$q=-5$; $m=\frac12$.`, r`Virtual, direita, a $5$ cm atrás do espelho, metade do tamanho`),
        q(r`Qual é a vergência de uma lente de $f=0{,}5$ m?`, r`$V=\frac1f$ (em metros).`, r`$\frac1{0{,}5}$.`, r`$2$ di`),
      ],
      [
        q(r`Uma lupa de $f=5$ cm é usada com o objeto a $4$ cm. Ache a imagem e o aumento.`, r`$\frac1q=\frac15-\frac14$.`, r`$q=-20$; $m=-\frac{q}{p}=5$.`, r`Virtual, direita, a $20$ cm, $5$ vezes maior`),
        q(r`Duas lentes delgadas, $f_1=20$ cm e $f_2=-30$ cm, estão encostadas. Qual é a distância focal do conjunto?`, r`As vergências se somam.`, r`$\frac1f=\frac1{20}-\frac1{30}=\frac1{60}$.`, r`$f=60$ cm (convergente)`),
      ],
    ],
  },

  "refracao-em-superficies-esfericas": {
    exercises: [
      [
        q(r`Um peixe está a $1$ m de profundidade ($n_{\text{água}}=1{,}33$). A que profundidade aparente ele é visto de cima, na vertical?`, r`Superfície plana: $q=-\frac{n_2}{n_1}p$.`, r`$\frac{1}{1{,}33}\cdot1$.`, r`$\approx0{,}75$ m`),
        q(r`Ache a distância focal de uma lente biconvexa simétrica com $n=1{,}5$ e $|R|=20$ cm.`, r`$\frac1f=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right)$ com $R_1=20$, $R_2=-20$.`, r`$0{,}5\cdot\frac{2}{20}$.`, r`$f=20$ cm`),
      ],
      [
        q(r`Um objeto no ar está a $40$ cm de uma superfície convexa de vidro ($n=1{,}5$, $R=10$ cm). Onde fica a imagem?`, r`$\frac{n_1}p+\frac{n_2}q=\frac{n_2-n_1}R$.`, r`$\frac1{40}+\frac{1{,}5}q=0{,}05$: $\frac{1{,}5}q=0{,}025$.`, r`$q=60$ cm, dentro do vidro (real)`),
        q(r`Ache a distância focal de uma lente plano-convexa com $n=1{,}5$ e $R=30$ cm.`, r`Um raio é infinito.`, r`$\frac1f=0{,}5\cdot\frac1{30}$.`, r`$f=60$ cm`),
      ],
      [
        q(r`Ache a distância focal de uma lente bicôncava simétrica com $n=1{,}5$ e $|R|=20$ cm.`, r`$R_1=-20$, $R_2=20$.`, r`$\frac1f=0{,}5\left(-\frac1{20}-\frac1{20}\right)$.`, r`$f=-20$ cm (divergente)`),
        q(r`Uma lente de vidro ($n=1{,}5$) com $f=20$ cm no ar é mergulhada em água ($n=1{,}33$). Qual é a nova distância focal?`, r`Troque $n-1$ por $\frac{n}{n_{meio}}-1$.`, r`$\frac{0{,}128}{0{,}5}$ vezes a vergência.`, r`$\approx78$ cm`),
      ],
      [
        q(r`Uma esfera de vidro ($n=1{,}5$) de raio $10$ cm recebe luz de um objeto muito distante. Onde se forma a imagem final?`, r`1ª superfície: $\frac{1{,}5}{q_1}=\frac{0{,}5}{10}$, $q_1=30$ cm. 2ª: objeto virtual a $10$ cm além dela.`, r`$\frac{1{,}5}{-10}+\frac1{q}=\frac{1-1{,}5}{-10}$: $\frac1q=0{,}2$.`, r`A $5$ cm além da esfera`),
        q(r`Uma lente biconvexa de vidro ($n=1{,}5$) pode virar divergente? Quando?`, r`O fator é $\frac{n}{n_{meio}}-1$.`, r`Fica negativo se $n_{meio}>1{,}5$.`, r`Sim, mergulhada num meio com índice maior que $1{,}5$`),
      ],
    ],
  },

  "atomo-de-hidrogenio": {
    exercises: [
      [
        q(r`Qual é a energia do estado fundamental do hidrogênio?`, r`$E_n=-\frac{13{,}6}{n^2}$ eV.`, r`$n=1$.`, r`$-13{,}6$ eV`),
        q(r`Quantos estados (contando o spin) há no nível $n=2$?`, r`$2n^2$.`, r`$2\cdot4$.`, r`$8$`),
      ],
      [
        q(r`Que energia é preciso para ionizar o hidrogênio a partir de $n=2$?`, r`$|E_2|$.`, r`$\frac{13{,}6}4$.`, r`$3{,}4$ eV`),
        q(r`Quais são os valores possíveis de $l$ para $n=3$?`, r`$0\le l\le n-1$.`, r`$0$, $1$, $2$.`, r`$l=0,1,2$ (s, p, d)`),
      ],
      [
        q(r`Qual é o comprimento de onda da transição $3\to2$ (Balmer-α)?`, r`$\Delta E=13{,}6\left(\frac14-\frac19\right)$ eV e $\lambda=\frac{1240}{\Delta E}$ nm.`, r`$\Delta E\approx1{,}89$ eV.`, r`$\approx656$ nm (vermelho)`),
        q(r`Quais são os valores de $m_l$ para $l=2$?`, r`$-l\le m_l\le l$.`, r`$-2,\dots,2$.`, r`$-2,-1,0,1,2$ (cinco valores)`),
      ],
      [
        q(r`Sem contar o spin, quantos estados tem o nível $n$?`, r`$\sum_{l=0}^{n-1}(2l+1)$.`, r`Soma dos ímpares.`, r`$n^2$`),
        q(r`Qual é o raio de Bohr do nível $n=3$?`, r`$r_n=n^2a_0$, com $a_0\approx0{,}053$ nm.`, r`$9\cdot0{,}053$.`, r`$\approx0{,}48$ nm`),
      ],
    ],
  },
};
