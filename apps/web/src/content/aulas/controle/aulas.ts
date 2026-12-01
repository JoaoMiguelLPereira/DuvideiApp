import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const sistemasDinamicos: Lesson = {
  slug: "analise-de-sistemas-dinamicos-lineares",
  title: "Análise de Sistemas Dinâmicos Lineares",
  summary:
    "Transformada de Laplace, função de transferência, polos e zeros, resposta de primeira e segunda ordem, estabilidade de Routh-Hurwitz e erro em regime.",
  goals: [
    "Obter funções de transferência a partir de equações diferenciais e diagramas de blocos",
    "Calcular a resposta ao degrau de sistemas de primeira e segunda ordem",
    "Relacionar polos com sobressinal, tempo de acomodação e estabilidade",
    "Aplicar o critério de Routh-Hurwitz",
    "Calcular erro em regime permanente pelo tipo do sistema",
  ],
  sections: [
    {
      id: "laplace",
      title: "Laplace e função de transferência",
      blocks: [
        {
          type: "formula",
          title: "Transformadas mais usadas",
          text: r`$$\mathcal L\{1\}=\frac1s,\quad \mathcal L\{t\}=\frac1{s^2},\quad \mathcal L\{e^{-at}\}=\frac1{s+a},\quad \mathcal L\{\sin\omega t\}=\frac{\omega}{s^2+\omega^2}$$ $$\mathcal L\{\dot f\}=sF(s)-f(0),\qquad \mathcal L\{\ddot f\}=s^2F-sf(0)-\dot f(0)$$`,
        },
        {
          type: "text",
          text: r`A **função de transferência** é a razão saída/entrada com condições iniciais nulas: $G(s)=\frac{Y(s)}{U(s)}$. As raízes do numerador são os **zeros**; as do denominador, os **polos**.`,
        },
        {
          type: "formula",
          title: "Teoremas do valor final e inicial",
          text: r`$$y(\infty)=\lim_{s\to0}sY(s),\qquad y(0^+)=\lim_{s\to\infty}sY(s)$$ O do valor final só vale se o sistema for estável.`,
        },
        {
          type: "formula",
          title: "Realimentação",
          text: r`$$\frac{Y}{R}=\frac{G}{1+GH}$$ Blocos em série se multiplicam; em paralelo, se somam.`,
        },
      ],
    },
    {
      id: "resposta",
      title: "Resposta de primeira e segunda ordem",
      blocks: [
        {
          type: "formula",
          title: "Primeira ordem",
          text: r`$$G(s)=\frac{K}{\tau s+1},\qquad y(t)=K\left(1-e^{-t/\tau}\right)\ \text{(degrau unitário)}$$ Em $t=\tau$ chega a $63{,}2\%$; acomoda (2%) em $4\tau$.`,
        },
        {
          type: "formula",
          title: "Segunda ordem",
          text: r`$$G(s)=\frac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2},\qquad s=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$$`,
        },
        {
          type: "formula",
          title: "Especificações (subamortecido, 0 < ζ < 1)",
          text: r`$$M_p=e^{-\zeta\pi/\sqrt{1-\zeta^2}},\quad t_p=\frac{\pi}{\omega_n\sqrt{1-\zeta^2}},\quad t_s\approx\frac{4}{\zeta\omega_n}$$`,
        },
        {
          type: "list",
          items: [
            r`$\zeta=0$: oscila sem parar. $0<\zeta<1$: subamortecido. $\zeta=1$: criticamente amortecido. $\zeta>1$: superamortecido.`,
            r`Polos mais à esquerda: resposta mais rápida. Mais longe do eixo real: oscila mais.`,
          ],
        },
        {
          type: "example",
          statement: r`$G(s)=\frac{25}{s^2+6s+25}$. Calcule $\omega_n$, $\zeta$, sobressinal e tempo de acomodação.`,
          steps: [r`$\omega_n^2=25$: $\omega_n=5$.`, r`$2\zeta\omega_n=6$: $\zeta=0{,}6$.`, r`$M_p=e^{-0{,}6\pi/0{,}8}=e^{-2{,}356}=0{,}095$; $t_s=\frac4{3}$.`],
          answer: r`$\omega_n=5$ rad/s, $\zeta=0{,}6$, $M_p\approx9{,}5\%$, $t_s\approx1{,}33$ s`,
        },
      ],
    },
    {
      id: "estabilidade",
      title: "Estabilidade e erro em regime",
      blocks: [
        {
          type: "text",
          text: r`Um sistema linear é **estável** se todos os polos têm parte real negativa (semiplano esquerdo). O **critério de Routh-Hurwitz** diz quantos polos estão no semiplano direito sem calcular as raízes: é o número de trocas de sinal na primeira coluna da tabela.`,
        },
        {
          type: "formula",
          title: "Tabela de Routh",
          text: r`Para $a_3s^3+a_2s^2+a_1s+a_0$: linhas $s^3: a_3\ a_1$; $s^2: a_2\ a_0$; $s^1: \frac{a_2a_1-a_3a_0}{a_2}$; $s^0: a_0$. Estável se todos forem positivos: $a_2a_1>a_3a_0$.`,
        },
        {
          type: "formula",
          title: "Erro em regime (realimentação unitária)",
          text: r`$$e_{degrau}=\frac1{1+K_p},\quad e_{rampa}=\frac1{K_v},\quad K_p=\lim_{s\to0}G,\quad K_v=\lim_{s\to0}sG$$ O **tipo** é o número de integradores ($1/s$) em $G$: tipo 0 tem erro finito ao degrau; tipo 1 zera o erro ao degrau e tem erro finito à rampa.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Transformada de Laplace de $e^{-3t}$.`, r`$\frac1{s+a}$.`, [r`$a=3$.`], r`$\frac1{s+3}$`),
      ex(r`Polos de $G(s)=\frac{1}{(s+2)(s+5)}$.`, r`Raízes do denominador.`, [r`$s=-2$ e $s=-5$.`], r`$-2$ e $-5$`),
      ex(r`$G(s)=\frac{4}{2s+1}$. Ganho estático e constante de tempo?`, r`Forma $\frac{K}{\tau s+1}$.`, [r`$K=4$, $\tau=2$.`], r`$K=4$ e $\tau=2$ s`),
      ex(r`Um sistema tem polos em $-1$ e $+2$. É estável?`, r`Algum polo no semiplano direito?`, [r`$+2$ tem parte real positiva.`], r`Não`),
      ex(r`Malha fechada com $G=\frac{10}{s+1}$ e realimentação unitária.`, r`$\frac{G}{1+G}$.`, [r`$\frac{10}{s+1+10}$.`], r`$\frac{10}{s+11}$`),
    ],
    [
      ex(r`Valor final de $y(t)$ para degrau unitário em $G(s)=\frac{6}{s^2+5s+3}$.`, r`$\lim_{s\to0}s\cdot\frac1s\cdot G$.`, [r`$G(0)=\frac63$.`], r`$2$`),
      ex(r`$G(s)=\frac{16}{s^2+4s+16}$. $\omega_n$ e $\zeta$?`, r`Compare com a forma padrão.`, [r`$\omega_n=4$; $2\zeta\cdot4=4$.`], r`$\omega_n=4$ rad/s e $\zeta=0{,}5$`),
      ex(r`Sobressinal com $\zeta=0{,}5$.`, r`$e^{-\zeta\pi/\sqrt{1-\zeta^2}}$.`, [r`$\frac{0{,}5\pi}{0{,}866}=1{,}814$; $e^{-1{,}814}$.`], r`$\approx16{,}3\%$`),
      ex(r`Primeira ordem com $\tau=0{,}5$ s: tempo de acomodação (2%)?`, r`$4\tau$.`, [r`$4\cdot0{,}5$.`], r`$2$ s`),
      ex(r`Erro em regime ao degrau, realimentação unitária, $G=\frac{9}{s+3}$.`, r`$K_p=G(0)=3$.`, [r`$\frac1{1+3}$.`], r`$0{,}25$`),
    ],
    [
      ex(r`Para que $K$ o sistema $s^3+3s^2+2s+K$ é estável?`, r`Routh: $a_2a_1>a_3a_0$ e $K>0$.`, [r`$3\cdot2>K$.`], r`$0<K<6$`),
      ex(r`Com $K=6$ no sistema anterior, a que frequência ele oscila?`, r`Linha $s^2$: $3s^2+6=0$.`, [r`$s^2=-2$: $s=\pm j\sqrt2$.`], r`$\omega=\sqrt2\approx1{,}41$ rad/s`),
      ex(r`Erro à rampa com $G=\frac{10}{s(s+2)}$ (realimentação unitária).`, r`$K_v=\lim sG$.`, [r`$K_v=\frac{10}{2}=5$.`], r`$e=0{,}2$`),
      ex(r`Que $\zeta$ dá sobressinal de $10\%$?`, r`$\zeta=\frac{-\ln M_p}{\sqrt{\pi^2+\ln^2M_p}}$.`, [r`$\ln0{,}1=-2{,}303$; $\frac{2{,}303}{\sqrt{9{,}87+5{,}30}}=\frac{2{,}303}{3{,}895}$.`], r`$\zeta\approx0{,}59$`),
      ex(r`Massa-mola-amortecedor $m\ddot x+c\dot x+kx=F$ com $m=1$, $c=4$, $k=20$. Função de transferência $X/F$ e $\zeta$.`, r`Laplace com condições nulas.`, [r`$\frac{1}{s^2+4s+20}$; $\omega_n=\sqrt{20}=4{,}47$; $\zeta=\frac{4}{2\cdot4{,}47}$.`], r`$\frac{1}{s^2+4s+20}$ e $\zeta\approx0{,}45$`),
    ],
    [
      ex(r`Malha unitária com $G=\frac{K}{s(s+4)}$. Que $K$ dá $\zeta=0{,}5$ em malha fechada?`, r`MF: $s^2+4s+K$.`, [r`$\omega_n=\sqrt K$; $2\zeta\omega_n=4$: $\omega_n=4$.`], r`$K=16$`),
      ex(r`Routh de $s^4+2s^3+3s^2+4s+5$. Quantos polos instáveis?`, r`Monte a tabela.`, [r`$s^4: 1\ 3\ 5$; $s^3: 2\ 4$; $s^2: \frac{6-4}{2}=1$, $5$.`, r`$s^1: \frac{4-10}{1}=-6$; $s^0: 5$.`, r`Sinais: $+,+,+,-,+$: duas trocas.`], r`$2$ polos no semiplano direito`),
      ex(r`Mostre que, para segunda ordem subamortecida, o tempo de pico é $\frac{\pi}{\omega_d}$.`, r`Derive $y(t)$ e iguale a zero.`, [r`$\dot y(t)\propto e^{-\zeta\omega_nt}\sin\omega_dt$.`, r`O primeiro zero após $t=0$ é $\omega_dt=\pi$.`], r`$t_p=\pi/\omega_d$, com $\omega_d=\omega_n\sqrt{1-\zeta^2}$`),
      ex(r`Um polo em $-1$ e outro em $-20$. Que aproximação de primeira ordem descreve bem a resposta?`, r`Polo dominante.`, [r`O polo em $-20$ decai $20$ vezes mais rápido; o dominante é $-1$.`, r`Mantenha o ganho estático: $G\approx\frac{G(0)}{s+1}$.`], r`Primeira ordem com polo em $-1$ (o mesmo ganho estático)`),
      ex(r`Malha unitária com $G=\frac{K(s+1)}{s^2(s+10)}$. Erro à rampa e à parábola $\frac{t^2}2$?`, r`Tipo 2.`, [r`$K_v=\infty$: erro à rampa nulo.`, r`$K_a=\lim s^2G=\frac{K}{10}$: erro $\frac{10}{K}$.`], r`Zero à rampa e $10/K$ à parábola`),
    ],
  ],
  moreTopics: [],
};

export const controladorClassico: Lesson = {
  slug: "projeto-de-controlador-classico",
  title: "Projeto de Controlador Clássico",
  summary:
    "Lugar das raízes, diagrama de Bode, margens de ganho e de fase, compensadores em avanço e atraso e controladores PID.",
  goals: [
    "Esboçar o lugar das raízes",
    "Construir o diagrama de Bode assintótico",
    "Calcular margens de ganho e de fase",
    "Projetar compensadores em avanço e atraso",
    "Entender a ação de cada termo do PID",
  ],
  sections: [
    {
      id: "lugar-raizes",
      title: "Lugar das raízes",
      blocks: [
        {
          type: "text",
          text: r`O **lugar das raízes** mostra como os polos de malha fechada se movem quando o ganho $K$ vai de $0$ a $\infty$, na equação $1+KG(s)H(s)=0$. Começa nos polos de malha aberta e termina nos zeros (ou no infinito).`,
        },
        {
          type: "list",
          items: [
            r`No eixo real, o lugar fica à **esquerda de um número ímpar** de polos e zeros reais.`,
            r`Assíntotas: $n-m$ ramos vão ao infinito com ângulos $\frac{(2q+1)180°}{n-m}$, centradas em $\sigma_a=\frac{\sum p-\sum z}{n-m}$.`,
            r`Pontos de saída do eixo real: onde $\frac{dK}{ds}=0$.`,
            r`Condição de módulo: $|KGH|=1$ dá o $K$ de um ponto do lugar. Condição de ângulo: $\angle GH=\pm180°$.`,
          ],
        },
      ],
    },
    {
      id: "frequencia",
      title: "Resposta em frequência",
      blocks: [
        {
          type: "text",
          text: r`No **diagrama de Bode**, plota-se $20\log|G(j\omega)|$ em dB e a fase em graus, contra $\log\omega$. Cada polo real em $p$ derruba $20$ dB/década a partir de $\omega=p$ e soma $-90°$ de fase; cada zero faz o contrário; um integrador $1/s$ é uma reta de $-20$ dB/década com fase $-90°$.`,
        },
        {
          type: "formula",
          title: "Margens de estabilidade",
          text: r`$$MG=-20\log|G(j\omega_{180})|,\qquad MF=180°+\angle G(j\omega_c)$$ $\omega_{180}$: onde a fase é $-180°$. $\omega_c$: onde $|G|=1$ (0 dB). Estável em malha fechada (sistema de fase mínima) se $MG>0$ e $MF>0$.`,
        },
        {
          type: "text",
          text: r`Regra prática: $\zeta\approx\frac{MF}{100}$ para $MF$ até uns $70°$. Margem de fase de $45°$ a $60°$ dá boa resposta.`,
        },
      ],
    },
    {
      id: "compensadores",
      title: "Compensadores e PID",
      blocks: [
        {
          type: "formula",
          title: "Avanço e atraso",
          text: r`$$C(s)=K_c\frac{s+z}{s+p}$$ **Avanço** ($z<p$): soma fase perto do cruzamento e melhora a resposta transitória. **Atraso** ($z>p$, perto da origem): aumenta o ganho em baixa frequência e reduz o erro em regime.`,
        },
        {
          type: "formula",
          title: "PID",
          text: r`$$C(s)=K_p+\frac{K_i}{s}+K_ds=K_p\left(1+\frac1{T_is}+T_ds\right)$$`,
        },
        {
          type: "list",
          items: [
            r`**P:** acelera a resposta e reduz o erro, mas não zera o erro ao degrau num processo tipo 0.`,
            r`**I:** zera o erro ao degrau (vira tipo 1), mas tende a aumentar o sobressinal.`,
            r`**D:** antecipa a tendência e amortece; amplifica ruído, então costuma vir com filtro.`,
            r`**Ziegler-Nichols** (malha fechada): ache o ganho crítico $K_u$ e o período $P_u$ da oscilação; PID: $K_p=0{,}6K_u$, $T_i=P_u/2$, $T_d=P_u/8$.`,
          ],
        },
        {
          type: "example",
          statement: r`Ziegler-Nichols: o sistema oscila com $K_u=10$ e período $P_u=2$ s. Ajuste do PID?`,
          steps: [r`$K_p=0{,}6\cdot10=6$.`, r`$T_i=1$ s, $T_d=0{,}25$ s.`, r`$K_i=K_p/T_i=6$, $K_d=K_pT_d=1{,}5$.`],
          answer: r`$K_p=6$, $K_i=6$ s⁻¹, $K_d=1{,}5$ s`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Onde começa o lugar das raízes ($K=0$)?`, r`Polos ou zeros?`, [r`Nos polos de malha aberta.`], r`Nos polos de malha aberta`),
      ex(r`Quantos dB vale um ganho de $10$?`, r`$20\log$.`, [r`$20\log10$.`], r`$20$ dB`),
      ex(r`Qual termo do PID elimina o erro em regime ao degrau?`, r`Integrador.`, [r`O integral.`], r`O integral (I)`),
      ex(r`Inclinação assintótica de Bode após um polo simples.`, r`Por década.`, [r`$-20$ dB/década.`], r`$-20$ dB/década`),
      ex(r`Margem de fase com fase de $-135°$ no cruzamento de ganho.`, r`$180°+\angle G$.`, [r`$180-135$.`], r`$45°$`),
    ],
    [
      ex(r`$G=\frac{K}{s(s+2)}$: em que parte do eixo real está o lugar das raízes?`, r`À esquerda de número ímpar de polos.`, [r`Entre $0$ e $-2$: um polo à direita (ímpar).`], r`Entre $0$ e $-2$`),
      ex(r`Assíntotas de $G=\frac{K}{s(s+1)(s+5)}$: ângulos e centro.`, r`$n-m=3$.`, [r`Ângulos $60°$, $180°$, $300°$.`, r`$\sigma_a=\frac{0-1-5}{3}$.`], r`$\pm60°$ e $180°$, centradas em $-2$`),
      ex(r`$|G(j\omega_{180})|=0{,}25$. Margem de ganho?`, r`$-20\log0{,}25$.`, [r`$20\log4=12{,}04$.`], r`$\approx12$ dB`),
      ex(r`Ziegler-Nichols: $K_u=20$, $P_u=0{,}5$ s. Ganhos do PID?`, r`$0{,}6K_u$, $P_u/2$, $P_u/8$.`, [r`$K_p=12$; $T_i=0{,}25$; $T_d=0{,}0625$.`], r`$K_p=12$, $K_i=48$ s⁻¹, $K_d=0{,}75$ s`),
      ex(r`Com margem de fase de $50°$, que amortecimento aproximado se espera?`, r`$\zeta\approx MF/100$.`, [r`$50/100$.`], r`$\zeta\approx0{,}5$`),
    ],
    [
      ex(r`Ponto de saída do eixo real em $G=\frac{K}{s(s+4)}$.`, r`$K=-s(s+4)$; $\frac{dK}{ds}=0$.`, [r`$-2s-4=0$.`], r`$s=-2$`),
      ex(r`No mesmo sistema, que $K$ põe os polos de malha fechada em $-2\pm j2$?`, r`$s^2+4s+K$.`, [r`$(s+2)^2+4=s^2+4s+8$.`], r`$K=8$`),
      ex(r`$G(s)=\frac{10}{s+1}$: módulo e fase em $\omega=1$ rad/s.`, r`$|G|=\frac{10}{\sqrt{1+\omega^2}}$, $\angle=-\arctan\omega$.`, [r`$\frac{10}{\sqrt2}=7{,}07$ ($17$ dB); $-45°$.`], r`$\approx17$ dB e $-45°$`),
      ex(r`Margem de fase de $G=\frac{4}{s(s+2)}$.`, r`Ache $\omega_c$ com $|G|=1$.`, [r`$\omega^2(\omega^2+4)=16$: $\omega^2=-2+\sqrt{20}=2{,}47$, $\omega_c=1{,}57$.`, r`Fase: $-90°-\arctan\frac{1{,}57}{2}=-90-38{,}1$.`], r`$MF\approx51{,}9°$`),
      ex(r`Compensador $C=\frac{s+1}{s+10}$: avanço ou atraso? Qual a fase máxima?`, r`$\sin\phi_m=\frac{p-z}{p+z}$.`, [r`$z=1<p=10$: avanço.`, r`$\sin\phi_m=\frac{9}{11}=0{,}818$.`], r`Avanço, com $\phi_m\approx54{,}9°$ em $\omega=\sqrt{10}$`),
    ],
    [
      ex(r`$G=\frac{K}{(s+1)(s+2)(s+3)}$. Ganho em que o lugar cruza o eixo imaginário, e a frequência.`, r`Routh em $s^3+6s^2+11s+6+K$.`, [r`Limite: $6\cdot11=6+K$: $K=60$.`, r`$6s^2+66=0$: $s=\pm j\sqrt{11}$.`], r`$K=60$ e $\omega=\sqrt{11}\approx3{,}32$ rad/s`),
      ex(r`Processo $G=\frac{1}{s+1}$ com controlador PI $K_p+\frac{K_i}s$. Por que o erro ao degrau some?`, r`Tipo do sistema.`, [r`O PI introduz um integrador: $CG$ vira tipo 1.`, r`$K_p=\infty$: $e=\frac1{1+\infty}=0$.`], r`O integrador torna o sistema tipo 1, com erro zero ao degrau`),
      ex(r`Para $G=\frac{K}{s(s+1)}$, que $K$ dá erro à rampa de $0{,}05$? Isso piora o amortecimento?`, r`$K_v=K$.`, [r`$\frac1K=0{,}05$: $K=20$.`, r`MF: $s^2+s+20$ tem $\zeta=\frac{1}{2\sqrt{20}}=0{,}11$, muito oscilatório.`], r`$K=20$, mas com $\zeta\approx0{,}11$; pede compensação (atraso ou avanço)`),
      ex(r`Por que a ação derivativa pura não se implementa na prática?`, r`Ganho em alta frequência.`, [r`$K_ds$ tem ganho que cresce sem limite com $\omega$ e amplifica ruído de medição.`, r`Usa-se $\frac{K_ds}{1+T_fs}$, com filtro.`], r`Amplifica ruído; usa-se derivada filtrada`),
      ex(r`Com atraso puro $e^{-sT}$ na malha, o que acontece com a margem de fase?`, r`$|e^{-j\omega T}|=1$, fase $-\omega T$.`, [r`Não muda o módulo, mas tira $\omega_cT$ radianos de fase.`], r`Diminui em $\omega_cT$ rad (pode instabilizar)`),
    ],
  ],
  moreTopics: [],
};

export const metodosControle: Lesson = {
  slug: "metodos-de-controle",
  title: "Métodos de Controle",
  summary:
    "Espaço de estados, controlabilidade e observabilidade, alocação de polos, observadores, controle digital e estruturas como cascata e feedforward.",
  goals: [
    "Escrever modelos em espaço de estados e passar para função de transferência",
    "Testar controlabilidade e observabilidade",
    "Projetar realimentação de estados por alocação de polos",
    "Entender observadores e o princípio da separação",
    "Conhecer controle digital, cascata e feedforward",
  ],
  sections: [
    {
      id: "estados",
      title: "Espaço de estados",
      blocks: [
        {
          type: "formula",
          title: "Modelo de estados",
          text: r`$$\dot x=Ax+Bu,\qquad y=Cx+Du$$ $$G(s)=C(sI-A)^{-1}B+D$$ Os polos são os autovalores de $A$.`,
        },
        {
          type: "text",
          text: r`Para $\ddot y+a_1\dot y+a_0y=u$, escolha $x_1=y$, $x_2=\dot y$: $A=\begin{bmatrix}0&1\\-a_0&-a_1\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$, $C=\begin{bmatrix}1&0\end{bmatrix}$.`,
        },
        {
          type: "formula",
          title: "Controlabilidade e observabilidade",
          text: r`$$\mathcal C=\begin{bmatrix}B&AB&\cdots&A^{n-1}B\end{bmatrix},\qquad \mathcal O=\begin{bmatrix}C\\CA\\\vdots\\CA^{n-1}\end{bmatrix}$$ Controlável se $\mathcal C$ tem posto $n$; observável se $\mathcal O$ tem posto $n$.`,
        },
      ],
    },
    {
      id: "alocacao",
      title: "Alocação de polos e observadores",
      blocks: [
        {
          type: "text",
          text: r`Com **realimentação de estados** $u=-Kx+r$, a malha fechada fica $\dot x=(A-BK)x$. Se o sistema é controlável, dá para pôr os polos onde quiser: iguale $\det(sI-A+BK)$ ao polinômio desejado.`,
        },
        {
          type: "text",
          text: r`Quando nem todos os estados são medidos, um **observador** estima $\hat x$: $\dot{\hat x}=A\hat x+Bu+L(y-C\hat x)$. O erro de estimação segue $\dot e=(A-LC)e$; escolhe-se $L$ para que ele suma rápido (polos $2$ a $5$ vezes mais rápidos que os da malha). Pelo **princípio da separação**, controlador e observador se projetam separadamente.`,
        },
        {
          type: "text",
          text: r`O **LQR** escolhe $K$ minimizando $J=\int(x^TQx+u^TRu)\,dt$: equilibra desempenho ($Q$) e esforço de controle ($R$).`,
        },
      ],
    },
    {
      id: "pratica",
      title: "Controle digital e estruturas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Controle digital:** o computador amostra a cada $T$ segundos. Usa-se a transformada $z$; um polo $s$ vira $z=e^{sT}$, e a estabilidade passa a ser $|z|<1$. A taxa de amostragem deve ser bem maior que a banda do sistema (regra prática: $10$ a $30$ vezes).`,
            r`**Discretização do PID:** a integral vira soma e a derivada vira diferença: $u_k=K_pe_k+K_iT\sum e_j+\frac{K_d}{T}(e_k-e_{k-1})$.`,
            r`**Cascata:** uma malha interna rápida (ex.: vazão) dentro de uma externa lenta (ex.: nível). Rejeita perturbações cedo.`,
            r`**Feedforward:** mede a perturbação e compensa antes que ela afete a saída. Combina bem com realimentação.`,
            r`**Anti-windup:** quando o atuador satura, para de integrar o erro para não acumular.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Polos de $A=\begin{bmatrix}-1&0\\0&-3\end{bmatrix}$.`, r`Autovalores de matriz diagonal.`, [r`A diagonal.`], r`$-1$ e $-3$`),
      ex(r`Quantas linhas tem a matriz de observabilidade de um sistema de ordem $3$ com uma saída?`, r`$C, CA, CA^2$.`, [r`$3$ blocos de $1$ linha.`], r`$3$`),
      ex(r`O que faz uma malha em cascata?`, r`Malha interna e externa.`, [r`A malha interna rápida corrige perturbações antes que cheguem à variável externa.`], r`Usa uma malha interna rápida dentro da externa`),
      ex(r`Em controle digital, para que $|z|$ o sistema é estável?`, r`Círculo unitário.`, [r`Polos dentro do círculo unitário.`], r`$|z|<1$`),
      ex(r`O que o feedforward precisa medir?`, r`Atua antes do efeito.`, [r`A perturbação (ou a referência).`], r`A perturbação`),
    ],
    [
      ex(r`Escreva em espaço de estados $\ddot y+3\dot y+2y=u$.`, r`$x_1=y$, $x_2=\dot y$.`, [r`$\dot x_1=x_2$; $\dot x_2=-2x_1-3x_2+u$.`], r`$A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$, $C=\begin{bmatrix}1&0\end{bmatrix}$`),
      ex(r`Polos do sistema anterior.`, r`$\det(sI-A)$.`, [r`$s^2+3s+2=(s+1)(s+2)$.`], r`$-1$ e $-2$`),
      ex(r`É controlável? $A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$.`, r`$\mathcal C=[B\ AB]$.`, [r`$AB=\begin{bmatrix}1\\-3\end{bmatrix}$; $\det\begin{bmatrix}0&1\\1&-3\end{bmatrix}=-1\ne0$.`], r`Sim, posto 2`),
      ex(r`Polo contínuo em $s=-2$ amostrado com $T=0{,}1$ s. Polo discreto?`, r`$z=e^{sT}$.`, [r`$e^{-0{,}2}$.`], r`$z\approx0{,}819$`),
      ex(r`Por que o observador deve ter polos mais rápidos que os do controlador?`, r`A estimativa alimenta o controle.`, [r`Se o erro de estimação demorar a sumir, o controle age sobre estados errados e degrada a resposta.`], r`Para a estimativa convergir antes de pesar no desempenho`),
    ],
    [
      ex(r`Para o sistema $\ddot y+3\dot y+2y=u$, ache $K=[k_1\ k_2]$ que põe os polos em $-4$ e $-5$.`, r`$\det(sI-A+BK)=s^2+(3+k_2)s+(2+k_1)$.`, [r`Desejado: $(s+4)(s+5)=s^2+9s+20$.`, r`$3+k_2=9$, $2+k_1=20$.`], r`$K=[18\ \ 6]$`),
      ex(r`É controlável? $A=\begin{bmatrix}-1&0\\0&-2\end{bmatrix}$, $B=\begin{bmatrix}1\\0\end{bmatrix}$.`, r`$[B\ AB]$.`, [r`$AB=\begin{bmatrix}-1\\0\end{bmatrix}$; a segunda linha é toda zero.`], r`Não: o modo em $-2$ não é afetado por $u$`),
      ex(r`Função de transferência de $A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$, $B=\begin{bmatrix}0\\1\end{bmatrix}$, $C=\begin{bmatrix}1&0\end{bmatrix}$.`, r`Forma canônica.`, [r`É a forma canônica controlável de $\frac1{s^2+3s+2}$.`], r`$\frac{1}{s^2+3s+2}$`),
      ex(r`PID digital: $K_p=2$, $K_i=1$, $K_d=0{,}5$, $T=0{,}1$. Erros: $e_0=1$, $e_1=0{,}8$. Calcule $u_1$ (integral pela soma de $e_0$ e $e_1$).`, r`$u_1=K_pe_1+K_iT(e_0+e_1)+\frac{K_d}T(e_1-e_0)$.`, [r`$1{,}6+0{,}1\cdot1{,}8+5\cdot(-0{,}2)=1{,}6+0{,}18-1$.`], r`$u_1=0{,}78$`),
      ex(r`O que é windup e como o anti-windup resolve?`, r`Saturação do atuador.`, [r`Com o atuador saturado, o erro persiste e a integral cresce muito; quando o erro inverte, demora a "descarregar", causando grande sobressinal.`, r`O anti-windup congela ou corrige a integral enquanto há saturação.`], r`Integral acumulada durante a saturação; anti-windup limita essa acumulação`),
    ],
    [
      ex(r`Projete o observador $L=\begin{bmatrix}l_1\\l_2\end{bmatrix}$ para o mesmo sistema com polos do erro em $-10$ e $-10$.`, r`$\det(sI-A+LC)$.`, [r`$A-LC=\begin{bmatrix}-l_1&1\\-2-l_2&-3\end{bmatrix}$; $\det(sI-A+LC)=s^2+(3+l_1)s+(3l_1+2+l_2)$.`, r`$(s+10)^2=s^2+20s+100$: $l_1=17$, $3\cdot17+2+l_2=100$.`], r`$L=\begin{bmatrix}17\\47\end{bmatrix}$`),
      ex(r`É observável? $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, $C=\begin{bmatrix}0&1\end{bmatrix}$ (mede só a velocidade).`, r`$\mathcal O=\begin{bmatrix}C\\CA\end{bmatrix}$.`, [r`$CA=\begin{bmatrix}0&0\end{bmatrix}$; posto $1$.`], r`Não: medindo só a velocidade, não dá para saber a posição`),
      ex(r`Um tanque tem controle de nível que mexe na válvula, mas a pressão da linha varia e atrapalha. Que estrutura usar?`, r`Perturbação na malha interna.`, [r`Cascata: malha interna de vazão (mede vazão e ajusta a válvula), cujo set-point vem do controlador de nível.`], r`Controle em cascata nível → vazão`),
      ex(r`No LQR, o que acontece com o ganho $K$ se aumentarmos muito $R$?`, r`$R$ pesa o esforço de controle.`, [r`Controle caro: o otimizador usa ganhos menores e resposta mais lenta.`], r`$K$ diminui: menos esforço, resposta mais lenta`),
      ex(r`Por que, em espaço de estados, a realimentação $u=-Kx$ sozinha não garante erro zero ao degrau, e como resolver?`, r`Falta integrador.`, [r`O ganho estático de malha fechada não é necessariamente $1$.`, r`Soluções: ganho de referência $N$ ($u=-Kx+Nr$) ou um estado integral do erro $\dot x_I=r-y$.`], r`Não há integrador; usa-se ganho de pré-compensação ou ação integral aumentada`),
    ],
  ],
  moreTopics: [],
};
