import { ex, exm, r } from "../algebra-linear/helpers";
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
    "Controladores PID (ação P, I e D, sintonia de Ziegler-Nichols e cuidados práticos), lugar das raízes, diagrama de Bode, margens de estabilidade e compensadores em avanço e atraso.",
  goals: [
    "Entender intuitivamente e matematicamente o papel de cada termo do controlador PID (P, I e D)",
    "Sintonizar um PID pelo método de Ziegler-Nichols e reconhecer problemas reais (ruído e windup)",
    "Esboçar o lugar das raízes e escolher o ganho K desejado",
    "Ler o diagrama de Bode e calcular margens de ganho e de fase",
    "Escolher entre compensadores em avanço e em atraso conforme o objetivo do projeto",
  ],
  sections: [
    {
      id: "o-que-e-controlar",
      title: "O problema de controlar um sistema",
      blocks: [
        {
          type: "text",
          text: r`Imagine manter um drone parado a $2$ metros de altura, um forno industrial cravado em $180^\circ\text{C}$ ou um carro a $100\text{ km/h}$ numa subida. Se você mandar apenas um comando fixo para o motor (**malha aberta**), qualquer rajada de vento, carga extra ou mudança na pista faz a saída escapar do alvo. A solução da engenharia de controle é a **malha fechada** (realimentação): medir a saída $y(t)$, comparar com a referência desejada $r(t)$ e agir continuamente sobre o **erro** $e(t)=r(t)-y(t)$.`,
        },
        {
          type: "intuition",
          title: "O cabo de guerra de todo controlador",
          text: r`Projetar um controlador é sempre equilibrar três desejos que puxam em direções opostas: **rapidez** (chegar logo no alvo), **precisão** (não estacionar fora do alvo) e **estabilidade** (não ficar balançando nem sair de controle). Se você corrige com força demais, chega rápido, mas passa do ponto (sobressinal) e oscila; se corrige devagar demais, o sistema fica lento ou nem alcança a referência.`,
        },
        {
          type: "list",
          items: [
            r`**Controlador PID:** o campeão da prática (mais de $90\%$ das malhas industriais e quase todo drone/robô); combina presente, passado e futuro do erro.`,
            r`**Lugar das raízes:** um mapa visual que mostra para onde os polos de malha fechada caminham quando você aumenta o ganho $K$.`,
            r`**Resposta em frequência (Bode) e compensadores:** mede a "folga" até a instabilidade (margens de ganho e fase) e ajusta ganho e fase faixa por faixa.`,
          ],
        },
      ],
    },
    {
      id: "pid",
      title: "Controlador PID: presente, passado e futuro do erro",
      blocks: [
        {
          type: "text",
          text: r`O controlador **PID** (Proporcional–Integral–Derivativo) calcula o sinal de controle $u(t)$ somando três contribuições baseadas no erro $e(t)=r(t)-y(t)$. Cada letra olha para o erro sob um ponto de vista diferente: **P** olha para o **presente**, **I** olha para o **passado** e **D** antecipa o **futuro**.`,
        },
        {
          type: "formula",
          title: "Lei do PID — no tempo e no domínio de Laplace",
          text: r`$$u(t)=K_p\,e(t)+K_i\int_0^t e(\tau)\,d\tau+K_d\frac{de(t)}{dt}$$ $$C(s)=\frac{U(s)}{E(s)}=K_p+\frac{K_i}{s}+K_d s=K_p\left(1+\frac{1}{T_i s}+T_d s\right)$$ A primeira escrita é a **forma paralela** ($K_p,K_i,K_d$ independentes); a segunda é a **forma padrão (industrial)**, onde $K_i=\dfrac{K_p}{T_i}$ ($T_i$ é o tempo integral) e $K_d=K_p T_d$ ($T_d$ é o tempo derivativo).`,
        },
        {
          type: "intuition",
          title: "A analogia do drone mantendo a altitude",
          text: r`Suponha que você quer um drone parado a $2\text{ m}$ de altura, mas existem gravidade e vento empurrando para baixo o tempo todo. Cada letra do PID entra com um papel muito claro para segurar o drone no lugar:`,
        },
        {
          type: "list",
          items: [
            r`**P (presente — a mola):** se o drone está $0{,}5\text{ m}$ abaixo do alvo, o termo $K_p e(t)$ acelera os motores proporcionalmente a esse erro. O problema? Se o drone chegasse exatamente em $2\text{ m}$, o erro seria $0$, o termo P zeraria e a gravidade puxaria o drone para baixo de novo! Por isso, num processo sem integrador próprio, **só o P sempre estaciona um pouco abaixo do alvo** (erro em regime permanente).`,
            r`**I (passado — a memória):** o termo $K_i\int e\,dt$ acumula todo erro que ficou sobrando ao longo do tempo. Mesmo que o erro seja pequenininho, enquanto ele não for **exatamente zero**, a integral continua crescendo e empurrando os motores cada vez mais forte — ela só para de subir quando o drone crava em $2\text{ m}$ ($e=0$). O custo? Como a integral carrega "embalo", ela tende a fazer o drone passar um pouco do alvo (mais sobressinal).`,
            r`**D (futuro — o freio / amortecedor):** o termo $K_d\frac{de}{dt}$ olha para a **velocidade** com que o erro está mudando. Se o drone está subindo rápido demais rumo aos $2\text{ m}$, o erro está despencando ($\dot e<0$), então o termo D já **pisa no freio antes de chegar**, segurando o sobressinal e matando a oscilação.`,
          ],
        },
        {
          type: "plot",
          plot: {
            alt: "Comparação da resposta ao degrau unitário de um mesmo sistema usando controle P, PI e PID.",
            caption:
              "Resposta ao degrau (alvo = 1): só P estaciona abaixo do alvo (erro permanente); PI zera o erro mas passa do ponto e oscila; PID combina erro zero, rapidez e bom amortecimento.",
            x: [0, 8],
            y: [0, 1.55],
            guides: [{ y: 1 }],
            curves: [
              {
                f: (t) =>
                  1 - Math.exp(-1.5 * t) * (Math.cos(1.5 * t) + Math.sin(1.5 * t)),
                label: "PID (rápido, amortecido, erro zero)",
                color: 1,
              },
              {
                f: (t) =>
                  1 -
                  Math.exp(-0.5 * t) *
                    (Math.cos(1.7 * t) + (0.5 / 1.7) * Math.sin(1.7 * t)),
                label: "PI (erro zero, mas mais oscilação)",
                color: 2,
              },
              {
                f: (t) => 0.75 * (1 - Math.exp(-1.2 * t)),
                label: "Só P (estaciona com erro em regime)",
                color: 3,
                dashed: true,
              },
            ],
          },
        },
        {
          type: "formula",
          title: "O que acontece quando você aumenta cada ganho?",
          text: r`$$\begin{array}{c|c|c|c|c} \text{Aumentar} & \text{Tempo de subida} & \text{Sobressinal} & \text{Acomodação} & \text{Erro em regime} \\\hline K_p & \text{Diminui} & \text{Aumenta} & \text{Muda pouco} & \text{Diminui (não zera)} \\[6pt] K_i & \text{Diminui} & \text{Aumenta} & \text{Aumenta} & \text{Zera!} \\[6pt] K_d & \text{Muda pouco} & \text{Diminui} & \text{Diminui} & \text{Não altera} \end{array}$$ Essa tabela resume o ajuste fino de bancada: use $K_p$ para dar força, $K_i$ para eliminar o erro permanente e $K_d$ para frear o sobressinal.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Por que o PI zera o erro em regime?",
          open: true,
          statement: r`Considere o processo $G(s)=\dfrac{1}{s+1}$ em malha fechada com realimentação unitária e entrada degrau unitário. Compare o erro em regime permanente usando apenas um controlador proporcional $C(s)=K_p$ e usando um controlador PI $C(s)=K_p+\dfrac{K_i}{s}$.`,
          understand: r`Para entrada degrau em realimentação unitária, o erro em regime é $e_{ss}=\dfrac{1}{1+K_p^{\text{est}}}$, onde $K_p^{\text{est}}=\lim_{s\to0}C(s)G(s)$ é a constante de erro de posição. Vamos ver como o polo na origem do integrador muda completamente esse limite.`,
          steps: [
            r`**Caso 1 — Apenas P ($C(s)=K_p$):** a malha aberta é $L(s)=C(s)G(s)=\dfrac{K_p}{s+1}$ (sistema tipo 0, sem integradores). Logo: $$K_p^{\text{est}}=\lim_{s\to0}\frac{K_p}{s+1}=K_p \implies e_{ss}=\frac{1}{1+K_p}.$$ Mesmo com $K_p=9$, ainda sobra $e_{ss}=\frac{1}{10}=10\%$ de erro!`,
            r`**Caso 2 — Controlador PI ($C(s)=K_p+\frac{K_i}{s}=\frac{K_p s+K_i}{s}$):** a malha aberta vira $L(s)=\dfrac{K_p s+K_i}{s(s+1)}$. O fator $s$ no denominador transformou a malha num sistema **tipo 1**!`,
            r`**Calcule o novo limite** (com $K_i>0$ e malha fechada estável): $$K_p^{\text{est}}=\lim_{s\to0}\frac{K_p s+K_i}{s(s+1)}=\infty \implies e_{ss}=\frac{1}{1+\infty}=0.$$`,
          ],
          answer: r`Com P o erro é $\dfrac{1}{1+K_p}>0$; com PI o integrador torna a malha tipo 1 e zera o erro ($e_{ss}=0$)`,
          pitfalls: [
            r`Achar que basta aumentar $K_p$ até o infinito para zerar o erro: na prática, $K_p$ muito alto satura o atuador e costuma instabilizar processos de ordem $\ge2$.`,
            r`Aplicar o teorema do valor final sem conferir estabilidade: $e_{ss}=0$ só vale se todos os polos de malha fechada ficarem no semiplano esquerdo.`,
          ],
          takeaway: r`O termo I adiciona um polo em $s=0$ (um integrador) à malha aberta — é exatamente isso que sobe o tipo do sistema e elimina o erro ao degrau.`,
        },
        {
          type: "compare",
          title: "PID ideal vs. PID real (o que acontece na prática)",
          left: {
            label: "Armadilhas do PID ideal",
            tone: "bad",
            items: [
              r`**Ruído no derivativo:** $K_d s$ tem módulo $K_d\omega$, que explode em alta frequência e amplifica qualquer ruído do sensor, fazendo o atuador tremer.`,
              r`**Windup (saturação integral):** se o motor ou válvula bate no limite ($100\%$), o erro continua existindo e a integral acumula um valor enorme; quando o erro inverte, demora a "descarregar" e gera sobressinal gigante.`,
              r`**Chute derivativo:** uma mudança brusca (degrau) no setpoint $r(t)$ cria um pico instantâneo na derivada do erro.`,
            ],
          },
          right: {
            label: "Soluções usadas na indústria",
            tone: "good",
            items: [
              r`**Derivada filtrada:** troca-se $K_d s$ por $\dfrac{K_d s}{1+T_f s}$ (filtro passa-baixas que segura o ganho em alta frequência).`,
              r`**Anti-windup:** congela ou limita o termo integral sempre que o atuador entra em saturação.`,
              r`**Derivada na saída:** aplica o termo D sobre $-y(t)$ em vez de $e(t)=r(t)-y(t)$, suavizando trocas bruscas de referência.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Sintonia prática: método de Ziegler-Nichols (malha fechada)",
          steps: [
            r`**Desligue I e D:** coloque $K_i=0$ ($T_i=\infty$) e $K_d=0$ ($T_d=0$), deixando apenas o ganho proporcional $K_p$ atuando.`,
            r`**Ache o limite de estabilidade:** vá aumentando $K_p$ aos poucos até a saída entrar em oscilação contínua de amplitude constante (sem crescer nem morrer). Anote esse **ganho crítico $K_u$** e o **período de oscilação $P_u$** (em segundos).`,
            r`**Calcule os parâmetros pela tabela abaixo** conforme o controlador escolhido (P, PI ou PID).`,
            r`**Faça o ajuste fino:** Ziegler-Nichols costuma gerar uma resposta agressiva (sobressinal perto de $25\%$); se precisar de menos oscilação, reduza um pouco $K_p$ ou aumente $T_i$.`,
          ],
        },
        {
          type: "formula",
          title: "Tabela de Ziegler-Nichols (a partir de Ku e Pu)",
          text: r`$$\begin{array}{c|c|c|c} \text{Controlador} & K_p & T_i & T_d \\\hline \text{P} & 0{,}5\,K_u & \infty & 0 \\[6pt] \text{PI} & 0{,}45\,K_u & P_u / 1{,}2 & 0 \\[6pt] \text{PID} & 0{,}6\,K_u & P_u / 2 & P_u / 8 \end{array}$$ Lembre das conversões para a forma paralela: $K_i=\dfrac{K_p}{T_i}$ e $K_d=K_p T_d$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Sintonizando um PID por Ziegler-Nichols",
          open: true,
          statement: r`Num ensaio em malha fechada com ação puramente proporcional, um processo entra em oscilação sustentada com ganho crítico $K_u=10$ e período $P_u=2\text{ s}$. Determine os parâmetros do PID na forma padrão ($K_p, T_i, T_d$) e na forma paralela ($K_p, K_i, K_d$).`,
          understand: r`Já temos exatamente os dois números que o método pede: $K_u=10$ e $P_u=2\text{ s}$. Primeiro tiramos $K_p$, $T_i$ e $T_d$ da linha do PID na tabela, e depois convertemos para $K_i$ e $K_d$.`,
          steps: [
            r`**Calcule o ganho proporcional $K_p$:** $$K_p = 0{,}6\,K_u = 0{,}6\cdot 10 = 6.$$`,
            r`**Calcule os tempos integral e derivativo ($T_i$ e $T_d$):** $$T_i = \frac{P_u}{2} = \frac{2}{2} = 1\text{ s}, \qquad T_d = \frac{P_u}{8} = \frac{2}{8} = 0{,}25\text{ s}.$$`,
            r`**Converta para a forma paralela ($K_i$ e $K_d$):** $$K_i = \frac{K_p}{T_i} = \frac{6}{1} = 6\text{ s}^{-1}, \qquad K_d = K_p T_d = 6\cdot 0{,}25 = 1{,}5\text{ s}.$$`,
            r`**Escreva o controlador completo:** $C(s)=6+\dfrac{6}{s}+1{,}5s$.`,
          ],
          answer: r`$K_p=6$, $T_i=1\text{ s}$, $T_d=0{,}25\text{ s}$ (ou $K_i=6\text{ s}^{-1}$ e $K_d=1{,}5\text{ s}$)`,
          pitfalls: [
            r`Esquecer de multiplicar por $K_p$ na conversão e escrever $K_i=1/T_i$ ou $K_d=T_d$: na forma padrão, $K_p$ está em evidência multiplicando todos os termos!`,
            r`Confundir período $P_u$ (em segundos) com frequência $\omega_u$ (em rad/s): se o enunciado der $\omega_u$ por Routh-Hurwitz, lembre que $P_u=\dfrac{2\pi}{\omega_u}$.`,
          ],
          takeaway: r`Ziegler-Nichols te dá $K_p, T_i, T_d$ direto; para passar para $K_p + K_i/s + K_d s$, sempre use $K_i=K_p/T_i$ e $K_d=K_p T_d$.`,
        },
        {
          type: "checkpoint",
          question: r`Um sistema controlado por PI já chega rápido ao alvo e tem erro em regime igual a zero, mas apresenta **sobressinal muito alto** e fica oscilando antes de estabilizar. Qual ajuste faz mais sentido testar primeiro?`,
          options: [
            {
              label: r`Aumentar bastante $K_i$`,
              feedback: r`Pelo contrário: aumentar $K_i$ acumula erro mais rápido e tende a **piorar** o sobressinal e a oscilação.`,
            },
            {
              label: r`Adicionar ação derivativa ($K_d > 0$) com filtro`,
              correct: true,
              feedback: r`Exato! O termo D atua como um freio antecipado quando a saída dispara rumo ao alvo, reduzindo o sobressinal e o tempo de acomodação sem perder o erro zero do termo I.`,
            },
            {
              label: r`Zerar $K_i$ e aumentar muito $K_p$`,
              feedback: r`Zerar $K_i$ traz de volta o erro em regime permanente, e aumentar $K_p$ costuma aumentar ainda mais a oscilação.`,
            },
          ],
        },
      ],
    },
    {
      id: "lugar-raizes",
      title: "Lugar das raízes: vendo os polos caminharem",
      blocks: [
        {
          type: "text",
          text: r`Em malha fechada com um ganho ajustável $K\ge0$, os polos do sistema são as raízes da equação característica $1+KG(s)H(s)=0$. Conforme você gira $K$ de $0$ até $\infty$, esses polos se movem pelo plano complexo $s$. O **lugar das raízes** é o desenho completo das trajetórias que eles percorrem.`,
        },
        {
          type: "intuition",
          title: "Por que desenhar isso vale ouro?",
          text: r`Você já sabe que polos mais à esquerda significam resposta mais rápida, polos longe do eixo real significam oscilação e qualquer polo no semiplano direito significa **instabilidade**. Com o lugar das raízes na mão, basta olhar o mapa para ver o que o ganho $K$ consegue — e o que ele **não** consegue — fazer sozinho.`,
        },
        {
          type: "formula",
          title: "Condições de ângulo e de módulo",
          text: r`$$1+KG(s)H(s)=0 \iff G(s)H(s)=-\frac{1}{K}$$ Um ponto $s$ pertence ao lugar das raízes se, e somente se, cumpre a **condição de ângulo**: $\angle G(s)H(s)=\pm180^\circ$. Para descobrir o ganho $K$ daquele ponto, usa-se a **condição de módulo**: $|KG(s)H(s)|=1 \implies K=\dfrac{1}{|G(s)H(s)|}$.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 4 passos para esboçar o lugar das raízes",
          steps: [
            r`**Início e fim:** marque os $n$ polos ($\times$) e $m$ zeros ($\circ$) de malha aberta. Os ramos **começam nos polos** ($K=0$) e **terminam nos zeros** ($K\to\infty$); os $n-m$ ramos que sobram vão ao infinito.`,
            r`**Trechos no eixo real:** um pedaço do eixo real faz parte do lugar se ficar **à esquerda de um número ímpar** de polos e zeros reais.`,
            r`**Assíntotas (para os $n-m$ ramos que vão ao infinito):** todas partem do centro $\sigma_a=\dfrac{\sum p-\sum z}{n-m}$ com ângulos $\theta_q=\dfrac{(2q+1)180^\circ}{n-m}$ ($q=0,1,\dots,n-m-1$).`,
            r`**Pontos de saída e cruzamento imaginário:** onde dois ramos se separam do eixo real vale $\dfrac{dK}{ds}=0$ (com $K=-\frac{1}{GH}$). Para achar onde cruza o eixo $j\omega$ (limite de estabilidade), use Routh-Hurwitz.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Lugar das raízes de G(s) = K / [s(s+4)]",
          open: true,
          statement: r`Para a malha unitária com $G(s)=\dfrac{K}{s(s+4)}$, determine os trechos no eixo real, as assíntotas, o ponto de saída do eixo real e o valor de $K$ que coloca os polos de malha fechada em $s=-2\pm j2$.`,
          understand: r`Temos $n=2$ polos reais (em $0$ e $-4$) e $m=0$ zeros. Vamos aplicar o roteiro passo a passo e depois usar o polinômio característico para achar $K$.`,
          steps: [
            r`**Eixo real:** andando da direita para a esquerda, só há número ímpar de polos à direita no intervalo entre $0$ e $-4$ (há $1$ polo à direita, o de $s=0$). Então o lugar no eixo real é o segmento $[-4, 0]$.`,
            r`**Assíntotas:** como $n-m=2$, há $2$ assíntotas com ângulos $\frac{180^\circ}{2}=90^\circ$ e $\frac{540^\circ}{2}=270^\circ$ ($\pm90^\circ$), centradas em $\sigma_a=\dfrac{0+(-4)}{2}=-2$.`,
            r`**Ponto de saída do eixo real:** de $1+\frac{K}{s(s+4)}=0$ tiramos $K=-s(s+4)=-s^2-4s$. Derivando e igualando a zero: $$\frac{dK}{ds}=-2s-4=0 \implies s=-2\quad (\text{com } K=4).$$ Para $K>4$, os polos sobem e descem pela reta vertical $\operatorname{Re}(s)=-2$.`,
            r`**Ganho para $s=-2\pm j2$:** o polinômio desejado é $(s+2-j2)(s+2+j2)=(s+2)^2+4=s^2+4s+8$. Comparando com $s^2+4s+K=0$, obtemos $K=8$.`,
          ],
          answer: r`Eixo real em $[-4,0]$, assíntotas $\pm90^\circ$ em $\sigma_a=-2$, saída em $s=-2$ ($K=4$) e $K=8$ para polos em $-2\pm j2$`,
          takeaway: r`Como os dois ramos ficam sempre no semiplano esquerdo ($\operatorname{Re}(s)<0$), esse sistema é estável para todo $K>0$ — mas aumentar $K$ acima de $4$ aumenta a oscilação.`,
        },
        {
          type: "checkpoint",
          question: r`Considere $G(s)=\dfrac{K}{(s+1)(s+3)(s+5)}$ com realimentação unitária. Quais trechos do eixo real pertencem ao lugar das raízes?`,
          options: [
            {
              label: r`Entre $-1$ e $-3$, e à esquerda de $-5$`,
              correct: true,
              feedback: r`Perfeito! Entre $-1$ e $-3$ há $1$ polo à direita (ímpar); entre $-3$ e $-5$ há $2$ polos (par, fora); à esquerda de $-5$ há $3$ polos (ímpar, dentro).`,
            },
            {
              label: r`Entre $0$ e $-1$, e entre $-3$ e $-5$`,
              feedback: r`Conte os polos à direita de cada trecho: entre $0$ e $-1$ há $0$ polos à direita (par), e entre $-3$ e $-5$ há $2$ polos (par). O lugar só fica onde a contagem é ímpar.`,
            },
            {
              label: r`Todo o semieixo negativo ($s<0$)`,
              feedback: r`Não: entre $-3$ e $-5$ existem $2$ polos à direita ($-1$ e $-3$), que é número par, então esse trecho não faz parte do lugar.`,
            },
          ],
        },
      ],
    },
    {
      id: "frequencia",
      title: "Resposta em frequência: Bode e margens de estabilidade",
      blocks: [
        {
          type: "text",
          text: r`Se você injetar uma senoide de frequência $\omega$ num sistema linear estável, a saída em regime será outra senoide de mesma frequência, apenas multiplicada pelo módulo $|G(j\omega)|$ e deslocada pela fase $\angle G(j\omega)$. O **diagrama de Bode** mostra isso em dois gráficos contra $\log\omega$: a **magnitude em decibéis** ($20\log_{10}|G(j\omega)|$) e a **fase em graus**.`,
        },
        {
          type: "intuition",
          title: "Por que usar decibéis e escala logarítmica?",
          text: r`Porque o logaritmo transforma multiplicação de fatores em **soma de gráficos**! Em vez de multiplicar curvas complicadas, você simplesmente soma retas: cada polo ou zero só "dobra" a inclinação a partir da sua frequência de corte.`,
        },
        {
          type: "list",
          items: [
            r`**Ganho constante $K$:** reta horizontal em $20\log_{10}K\text{ dB}$ e fase $0^\circ$ (para $K>0$). Dica rápida: $K=10\to 20\text{ dB}$; $K=2\to 6\text{ dB}$; $K=0{,}5\to -6\text{ dB}$.`,
            r`**Integrador $1/s$:** reta caindo a $-20\text{ dB/década}$ (passando por $0\text{ dB}$ em $\omega=1$) e fase fixa em $-90^\circ$.`,
            r`**Polo simples $\frac{1}{s/p+1}$:** plano até $\omega=p$; depois cai $-20\text{ dB/década}$ e perde $-90^\circ$ de fase (passando por $-45^\circ$ em $\omega=p$).`,
            r`**Zero simples $(s/z+1)$:** faz o oposto do polo — sobe $+20\text{ dB/década}$ e soma $+90^\circ$ de fase.`,
          ],
        },
        {
          type: "formula",
          title: "Margem de ganho (MG) e Margem de fase (MF)",
          text: r`$$MG=-20\log_{10}|G(j\omega_{180})|,\qquad MF=180^\circ+\angle G(j\omega_c)$$ $\omega_{180}$ é a frequência onde a fase cruza $-180^\circ$; $\omega_c$ é a frequência de cruzamento de ganho, onde $|G(j\omega_c)|=1$ ($0\text{ dB}$). Para sistemas de fase mínima, a malha fechada é estável quando $MG>0\text{ dB}$ e $MF>0^\circ$.`,
        },
        {
          type: "intuition",
          title: "O significado físico das margens",
          text: r`Na realimentação negativa, se a malha atrasar o sinal em $180^\circ$, ela inverte o sinal — e a realimentação negativa vira **realimentação positiva**! Se o ganho nessa frequência for $\ge1$ ($\ge0\text{ dB}$), o erro se realimenta e o sistema explode. Por isso, **MG** mede quanto você ainda pode aumentar o ganho antes de instabilizar, e **MF** mede quanto atraso de fase extra o sistema aguenta. Regra prática: $\zeta\approx\dfrac{MF}{100}$ (até uns $70^\circ$), então **$MF$ entre $45^\circ$ e $60^\circ$** costuma dar resposta rápida e bem amortecida.`,
        },
        {
          type: "warning",
          text: r`Cuidado com **atrasos puros de transporte** $e^{-sT}$ (como tubulações longas ou latência de rede): o módulo vale sempre $|e^{-j\omega T}|=1$ ($0\text{ dB}$), então ele não mexe no ganho, mas **subtrai $\omega T$ radianos da fase**, devorando a margem de fase e podendo instabilizar a malha!`,
        },
        {
          type: "checkpoint",
          question: r`No cruzamento de ganho ($\omega_c$, onde $|G(j\omega_c)|=0\text{ dB}$), você lê no diagrama de Bode que a fase é $\angle G(j\omega_c)=-130^\circ$. Qual é a margem de fase e o amortecimento aproximado?`,
          options: [
            {
              label: r`$MF=50^\circ$ e $\zeta\approx0{,}5$`,
              correct: true,
              feedback: r`Isso mesmo! $MF=180^\circ+(-130^\circ)=50^\circ$, e pela regra prática $\zeta\approx MF/100=0{,}5$ — uma resposta bem equilibrada.`,
            },
            {
              label: r`$MF=-50^\circ$ (instável)`,
              feedback: r`Cuidado com a fórmula: $MF=180^\circ+\angle G(j\omega_c)=180^\circ-130^\circ=+50^\circ>0$, então ainda há $50^\circ$ de folga antes de bater em $-180^\circ$.`,
            },
            {
              label: r`$MF=130^\circ$ e $\zeta\approx1{,}3$`,
              feedback: r`Você leu a própria fase em vez da distância até $-180^\circ$. A margem é sempre $180^\circ+\angle G(j\omega_c)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "compensadores",
      title: "Compensadores em avanço e em atraso",
      blocks: [
        {
          type: "text",
          text: r`Às vezes só girar o ganho $K$ não basta: aumentar $K$ para reduzir o erro em regime derruba a margem de fase e deixa o sistema oscilando demais. Nesses casos, inserimos um **compensador de fase** de primeira ordem para moldar o ganho e a fase exatamente onde precisamos.`,
        },
        {
          type: "formula",
          title: "Compensador de primeira ordem",
          text: r`$$C(s)=K_c\frac{s+z}{s+p}$$ No compensador em **avanço** ($z<p$), a fase positiva máxima adicionada ocorre em $\omega_m=\sqrt{zp}$ e vale $\sen\phi_m=\dfrac{p-z}{p+z}$.`,
        },
        {
          type: "compare",
          title: "Avanço de fase vs. Atraso de fase",
          left: {
            label: "Avanço de fase (z < p)",
            tone: "neutral",
            items: [
              r`O zero atua antes do polo: **soma fase positiva** perto do cruzamento $\omega_c$.`,
              r`**Objetivo:** aumentar a margem de fase, acelerar a resposta e reduzir o sobressinal (melhora o **transitório**).`,
              r`**Parente no PID:** age como um **PD com filtro** (evita o ganho infinito em alta frequência).`,
            ],
          },
          right: {
            label: "Atraso de fase (z > p, perto da origem)",
            tone: "neutral",
            items: [
              r`O polo vem antes do zero, bem perto de $s=0$: **eleva o ganho em baixa frequência** sem mexer quase nada na fase em $\omega_c$.`,
              r`**Objetivo:** diminuir o **erro em regime permanente** preservando a estabilidade atual.`,
              r`**Parente no PID:** age como um **PI aproximado** (reduz o erro por um fator $z/p$).`,
            ],
          },
        },
        {
          type: "text",
          text: r`E se o projeto exigir melhorar **tanto** o transitório **quanto** o erro em regime ao mesmo tempo? Basta combinar os dois blocos em série num **compensador avanço-atraso** — exatamente a versão em frequência do controlador **PID**.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(
        r`Qual termo do controlador PID elimina o erro em regime permanente para uma entrada degrau?`,
        r`Qual termo adiciona um integrador ($1/s$) à malha?`,
        [
          r`O termo **integral (I)** adiciona um polo na origem ($K_i/s$), transformando um processo tipo 0 em tipo 1 e zerando o erro ao degrau.`,
        ],
        r`O termo integral (I)`,
      ),
      ex(
        r`No PID, qual termo age como um "freio" antecipado para reduzir o sobressinal?`,
        r`Ele olha para a taxa de variação do erro.`,
        [r`O termo **derivativo (D)** responde a $\frac{de}{dt}$ e amortece a aproximação ao alvo.`],
        r`O termo derivativo (D)`,
      ),
      ex(
        r`Onde começa o lugar das raízes quando $K=0$?`,
        r`Em $1+KG(s)H(s)=0$, o que sobra quando $K\to0$?`,
        [r`As raízes coincidem com os polos de malha aberta ($G(s)H(s)=\infty$).`],
        r`Nos polos de malha aberta`,
      ),
      ex(
        r`Quantos dB vale um ganho de $10$?`,
        r`Use $20\log_{10}K$.`,
        [r`$20\log_{10}(10)=20\cdot 1=20\text{ dB}$.`],
        r`$20\text{ dB}$`,
      ),
      ex(
        r`Qual a margem de fase quando $\angle G(j\omega_c)=-135^\circ$ no cruzamento de ganho?`,
        r`$MF=180^\circ+\angle G(j\omega_c)$.`,
        [r`$MF=180^\circ-135^\circ=45^\circ$.`],
        r`$45^\circ$`,
      ),
    ],
    [
      exm(
        r`Pelo método de Ziegler-Nichols em malha fechada, um sistema oscila de forma sustentada com $K_u=20$ e $P_u=0{,}5\text{ s}$. Calcule os ganhos $K_p$, $K_i$ e $K_d$ do PID.`,
        r`Use $K_p=0{,}6K_u$, $T_i=P_u/2$, $T_d=P_u/8$ e depois converta para a forma paralela.`,
        [
          r`$K_p=0{,}6\cdot 20=12$.`,
          r`$T_i=\dfrac{0{,}5}{2}=0{,}25\text{ s}$ e $T_d=\dfrac{0{,}5}{8}=0{,}0625\text{ s}$.`,
          r`Convertendo: $K_i=\dfrac{K_p}{T_i}=\dfrac{12}{0{,}25}=48\text{ s}^{-1}$ e $K_d=K_p T_d=12\cdot 0{,}0625=0{,}75\text{ s}$.`,
        ],
        r`$K_p=12$, $K_i=48\text{ s}^{-1}$, $K_d=0{,}75\text{ s}$`,
        {
          understand: r`A tabela de Ziegler-Nichols entrega $K_p, T_i, T_d$ (forma padrão); para achar $K_i$ e $K_d$ (forma paralela), sempre convertemos multiplicando/dividindo por $K_p$.`,
          pitfalls: [r`Escrever $K_i=1/T_i=4$ esquecendo de multiplicar por $K_p$.`],
          takeaway: r`$K_i=K_p/T_i$ e $K_d=K_p T_d$ — cheque sempre as unidades ($\text{s}^{-1}$ e $\text{s}$).`,
        },
      ),
      ex(
        r`$G(s)=\dfrac{K}{s(s+2)}$: em qual parte do eixo real está o lugar das raízes?`,
        r`Fica à esquerda de um número ímpar de polos reais.`,
        [r`Os polos estão em $0$ e $-2$. Entre $0$ e $-2$ há $1$ polo à direita (ímpar); à esquerda de $-2$ há $2$ polos (par).`],
        r`Entre $0$ e $-2$`,
      ),
      ex(
        r`Assíntotas de $G(s)=\dfrac{K}{s(s+1)(s+5)}$: ângulos e centro.`,
        r`$n=3$, $m=0$, então $n-m=3$.`,
        [
          r`Ângulos: $\dfrac{(2q+1)180^\circ}{3}$ para $q=0,1,2\implies 60^\circ, 180^\circ, 300^\circ$ (ou $\pm60^\circ$ e $180^\circ$).`,
          r`Centro: $\sigma_a=\dfrac{0+(-1)+(-5)}{3}=-2$.`,
        ],
        r`$\pm60^\circ$ e $180^\circ$, centradas em $-2$`,
      ),
      ex(
        r`Se $|G(j\omega_{180})|=0{,}25$, qual é a margem de ganho em dB?`,
        r`$MG=-20\log_{10}|G(j\omega_{180})|$.`,
        [r`$-20\log_{10}(0{,}25)=20\log_{10}(4)\approx12{,}04\text{ dB}$.`],
        r`$\approx12\text{ dB}$`,
      ),
      ex(
        r`Com margem de fase de $50^\circ$, que fator de amortecimento $\zeta$ aproximado se espera?`,
        r`Regra prática: $\zeta\approx MF/100$.`,
        [r`$\zeta\approx\dfrac{50}{100}=0{,}5$.`],
        r`$\zeta\approx0{,}5$`,
      ),
    ],
    [
      exm(
        r`Um processo $G(s)=\dfrac{1}{s+1}$ usa controlador PI $C(s)=K_p+\dfrac{K_i}{s}$ em realimentação unitária. Mostre por que o erro ao degrau some e calcule os polos de malha fechada para $K_p=3$ e $K_i=4$.`,
        r`Escreva $C(s)G(s)$ e depois a equação característica $1+C(s)G(s)=0$.`,
        [
          r`Malha aberta: $C(s)G(s)=\dfrac{K_p s+K_i}{s(s+1)}$, que é tipo 1 $\implies K_p^{\text{est}}=\infty\implies e_{ss}=0$.`,
          r`Equação característica: $s(s+1)+K_p s+K_i=s^2+(1+K_p)s+K_i=0$.`,
          r`Para $K_p=3$ e $K_i=4$: $s^2+4s+4=(s+2)^2=0\implies$ polo duplo em $s=-2$ (estável e criticamente amortecido!).`,
        ],
        r`Erro zero (tipo 1); polos de malha fechada em $s=-2$ (duplo)`,
        {
          understand: r`Além de zerar o erro pelo integrador, o PI permite posicionar os dois polos da malha fechada escolhendo $K_p$ e $K_i$.`,
          pitfalls: [r`Esquecer de confirmar que os polos de malha fechada são estáveis antes de afirmar que $e_{ss}=0$.`],
          takeaway: r`Num processo de 1ª ordem, um controlador PI tem dois graus de liberdade ($K_p, K_i$) e permite alocar os dois polos onde você quiser.`,
        },
      ),
      ex(
        r`Ponto de saída do eixo real e ganho $K$ para polos em $-2\pm j2$ em $G(s)=\dfrac{K}{s(s+4)}$.`,
        r`Isole $K=-s(s+4)$ e faça $\frac{dK}{ds}=0$; depois compare $s^2+4s+K$ com $(s+2)^2+4$.`,
        [
          r`$\dfrac{dK}{ds}=-2s-4=0\implies s=-2$.`,
          r`$(s+2)^2+4=s^2+4s+8\implies K=8$.`,
        ],
        r`Saída em $s=-2$; $K=8$`,
      ),
      ex(
        r`$G(s)=\dfrac{10}{s+1}$: calcule módulo (em dB) e fase em $\omega=1\text{ rad/s}$.`,
        r`$|G(j\omega)|=\frac{10}{\sqrt{1+\omega^2}}$, $\angle G(j\omega)=-\arctan\omega$.`,
        [r`$|G(j1)|=\dfrac{10}{\sqrt2}\approx7{,}07\to 20\log_{10}(7{,}07)\approx17\text{ dB}$; fase $-\arctan(1)=-45^\circ$.`],
        r`$\approx17\text{ dB}$ e $-45^\circ$`,
      ),
      ex(
        r`Calcule a margem de fase de $G(s)=\dfrac{4}{s(s+2)}$.`,
        r`Ache $\omega_c$ resolvendo $|G(j\omega_c)|=1$ e depois calcule a fase nessa frequência.`,
        [
          r`$|G(j\omega)|=\dfrac{4}{\omega\sqrt{\omega^2+4}}=1\implies \omega^4+4\omega^2-16=0\implies \omega_c^2=-2+\sqrt{20}\approx2{,}47\implies \omega_c\approx1{,}57\text{ rad/s}$.`,
          r`Fase: $-90^\circ-\arctan\left(\dfrac{1{,}57}{2}\right)\approx-90^\circ-38{,}1^\circ=-128{,}1^\circ$.`,
          r`$MF=180^\circ-128{,}1^\circ=51{,}9^\circ$.`,
        ],
        r`$MF\approx51{,}9^\circ$`,
      ),
      ex(
        r`Compensador $C(s)=\dfrac{s+1}{s+10}$: é de avanço ou atraso? Qual a fase máxima adicionada e em que frequência ela ocorre?`,
        r`Compare $z$ e $p$, e use $\sen\phi_m=\frac{p-z}{p+z}$ em $\omega_m=\sqrt{zp}$.`,
        [
          r`$z=1<p=10$: compensador em **avanço**.`,
          r`$\sen\phi_m=\dfrac{10-1}{10+1}=\dfrac{9}{11}\approx0{,}818\implies \phi_m\approx54{,}9^\circ$, em $\omega_m=\sqrt{1\cdot10}=\sqrt{10}\approx3{,}16\text{ rad/s}$.`,
        ],
        r`Avanço, com $\phi_m\approx54{,}9^\circ$ em $\omega_m=\sqrt{10}\text{ rad/s}$`,
      ),
    ],
    [
      exm(
        r`Para $G(s)=\dfrac{K}{(s+1)(s+2)(s+3)}$, ache o ganho crítico $K_u$ e a frequência de oscilação $\omega_u$ onde o lugar das raízes cruza o eixo imaginário, e use Ziegler-Nichols para sintonizar um PID.`,
        r`Aplique Routh-Hurwitz em $s^3+6s^2+11s+(6+K)=0$ para achar $K_u$ e $\omega_u$, depois $P_u=2\pi/\omega_u$.`,
        [
          r`Polinômio característico: $(s+1)(s+2)(s+3)+K=s^3+6s^2+11s+6+K=0$.`,
          r`Por Routh, o limite de estabilidade é $6\cdot 11=6+K_u\implies K_u=60$.`,
          r`Equação auxiliar da linha $s^2$: $6s^2+66=0\implies s=\pm j\sqrt{11}$, logo $\omega_u=\sqrt{11}\approx3{,}32\text{ rad/s}$ e $P_u=\dfrac{2\pi}{\sqrt{11}}\approx1{,}89\text{ s}$.`,
          r`PID por Ziegler-Nichols: $K_p=0{,}6\cdot60=36$, $T_i=P_u/2\approx0{,}95\text{ s}$, $T_d=P_u/8\approx0{,}24\text{ s}$.`,
        ],
        r`$K_u=60$, $\omega_u=\sqrt{11}\approx3{,}32\text{ rad/s}$; PID com $K_p=36$, $T_i\approx0{,}95\text{ s}$, $T_d\approx0{,}24\text{ s}$`,
        {
          understand: r`Esta questão junta Routh-Hurwitz, lugar das raízes e sintonia de PID: em vez de testar na bancada, calculamos $K_u$ e $P_u$ analiticamente pelo cruzamento do eixo imaginário!`,
          pitfalls: [r`Usar $\omega_u$ diretamente no lugar de $P_u$ na tabela de Ziegler-Nichols: a tabela usa o **período** $P_u=2\pi/\omega_u$.`],
          takeaway: r`Routh-Hurwitz te dá $K_u$ e $\omega_u$ no papel; converter $\omega_u\to P_u=2\pi/\omega_u$ desbloqueia Ziegler-Nichols analiticamente.`,
        },
      ),
      ex(
        r`Por que a ação derivativa pura ($K_d s$) não se implementa assim na prática, e o que acontece se houver saturação do atuador num controlador PI/PID?`,
        r`Pense no ganho em alta frequência (ruído) e na acumulação da integral (windup).`,
        [
          r`Derivada pura: $|K_d j\omega|=K_d\omega\to\infty$ amplifica ruído de alta frequência; usa-se derivada filtrada $\dfrac{K_d s}{1+T_f s}$.`,
          r`Saturação: com o atuador travado no limite, a integral continua acumulando erro (windup) e causa grande sobressinal ao inverter; resolve-se com **anti-windup**.`,
        ],
        r`Derivada pura amplifica ruído (usa-se filtro); saturação causa windup integral (usa-se anti-windup)`,
      ),
      ex(
        r`Para $G(s)=\dfrac{K}{s(s+1)}$, qual $K$ dá erro à rampa de $0{,}05$? Esse ganho piora o amortecimento?`,
        r`Calcule $K_v=\lim_{s\to0}sG(s)$ e depois $\zeta$ na malha fechada $s^2+s+K=0$.`,
        [
          r`$K_v=K\implies e_{\text{rampa}}=\dfrac{1}{K}=0{,}05\implies K=20$.`,
          r`Malha fechada: $s^2+s+20=0$ tem $\omega_n=\sqrt{20}$ e $\zeta=\dfrac{1}{2\sqrt{20}}\approx0{,}11$ (muito oscilatório!).`,
        ],
        r`$K=20$, mas com $\zeta\approx0{,}11$; precisa de compensação (avanço, atraso ou ação D)`,
      ),
      ex(
        r`Com um atraso puro $e^{-sT}$ na malha, o que acontece com a margem de fase?`,
        r`Calcule módulo e fase de $e^{-j\omega T}$.`,
        [r`$|e^{-j\omega T}|=1$ (não muda $\omega_c$), mas a fase perde $-\omega_c T\text{ rad}$ (ou $-\frac{180^\circ}{\pi}\omega_c T$).`],
        r`Diminui em $\omega_c T$ radianos, podendo instabilizar a malha`,
      ),
      ex(
        r`Se um sistema com controle PID está oscilando com alta frequência por causa de ruído no sensor, mas tem boa resposta geral ao degrau, o que você deve ajustar?`,
        r`Qual termo do PID amplifica ruído de alta frequência?`,
        [
          r`O termo derivativo amplifica variações rápidas (ruído).`,
          r`Reduzir $K_d$ ou aumentar a constante de filtro $T_f$ em $\dfrac{K_d s}{1+T_f s}$ corta o ruído de alta frequência sem prejudicar o erro em regime.`,
        ],
        r`Filtrar melhor a derivada (aumentar $T_f$) ou reduzir $K_d$`,
      ),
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
