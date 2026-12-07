import type { Exam, ExamQuestion } from "./types";

/**
 * Provas finais de Física IV da UFRJ: ótica física (fendas, filmes finos,
 * polarização), relatividade, Compton, Bohr e poço infinito. Os enunciados são
 * os das provas; as resoluções são nossas. Ainda sem os PDFs oficiais.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const f4_pf_2025_1: Exam = {
  slug: "pf-2025-1",
  title: "PF",
  semester: "2025.1",
  details: "Física 4, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Num espalhamento Compton de um fóton por uma partícula livre em repouso, o fóton é espalhado de $45^\circ$ em relação à trajetória retilínea inicial do fóton incidente. Considere o comprimento de onda inicial do fóton $\lambda$ enquanto o comprimento de onda de fóton espalhado vale $3\lambda$. Determine a massa de repouso da partícula.`,
      [
        r`Fórmula de Compton para um alvo de massa $m_0$: $\lambda'-\lambda=\dfrac{h}{m_0c}(1-\cos\theta)$.`,
        r`Aqui $\lambda'-\lambda=3\lambda-\lambda=2\lambda$ e $1-\cos45^\circ=1-\dfrac{\sqrt2}2=\dfrac{2-\sqrt2}{2}$.`,
        r`Então $2\lambda=\dfrac{h}{m_0c}\cdot\dfrac{2-\sqrt2}{2}$, e isolando a massa: $m_0=\dfrac{h}{\lambda c}\left(\dfrac{2-\sqrt2}{4}\right)$.`,
      ],
      r`(C) $m_0=\dfrac{h}{\lambda c}\left(\dfrac{2-\sqrt2}{4}\right)$`,
      {
        options: [
          r`$m_0=\frac{h}{\lambda c}\left(\frac{2-\sqrt3}{2}\right)$`,
          r`$m_0=\frac{h}{\lambda c}\left(\frac{1}{2}\right)$`,
          r`$m_0=\frac{h}{\lambda c}\left(\frac{2-\sqrt2}{4}\right)$`,
          r`$m_0=\frac{h}{\lambda c}\left(\frac{3-\sqrt2}{4}\right)$`,
          r`$m_0=\frac{h}{\lambda c}\left(\frac{1-\sqrt2}{3}\right)$`,
        ],
      },
    ),
    q(
      "Questão 2",
      r`Um feixe de luz monocromática incide sobre uma fenda simples de largura $a=0{,}8\ mm$. Em uma tela plana que está a $4$ m de distancia do anteparo plano que contém a fenda, observa-se que a franja central tem $4{,}0\ mm$ de largura. Com base nesses dados, determine o comprimento de onda da luz incidente:`,
      [
        r`A franja central vai do primeiro mínimo de um lado ao do outro. O primeiro mínimo fica em $a\sin\theta=\lambda$; com ângulo pequeno, $y_1=\dfrac{\lambda L}{a}$.`,
        r`Largura da central: $2y_1=\dfrac{2\lambda L}{a}=4{,}0\ mm$, então $y_1=2{,}0\ mm$.`,
        r`$\lambda=\dfrac{a\,y_1}{L}=\dfrac{0{,}8\times10^{-3}\cdot2{,}0\times10^{-3}}{4}=4\times10^{-7}\ m=400\ nm$.`,
      ],
      r`(A) $400\ nm$`,
      { options: [r`$400\ nm$`, r`$800\ nm$`, r`$200\ nm$`, r`$300\ nm$`, r`$600\ nm$`] },
    ),
    q(
      "Questão 3",
      r`Uma partícula de massa $m$ se encontra dentro de uma caixa de potencial infinito e pode ser encontrada entre $0<x<L$. A função de onda da partícula é dada pelo segundo estado excitado. Uma posição cuja a densidade de probabilidade de encontrar a partícula é nula vale:`,
      [
        r`No poço infinito, $\psi_n(x)=\sqrt{\tfrac2L}\sin\left(\dfrac{n\pi x}{L}\right)$. O fundamental é $n=1$, então o segundo estado excitado é $n=3$.`,
        r`A densidade $|\psi_3|^2$ zera onde $\sin\left(\dfrac{3\pi x}{L}\right)=0$, ou seja, $x=\dfrac L3$ e $x=\dfrac{2L}3$ dentro da caixa.`,
        r`Nas outras: em $x=\frac L2$ o seno vale $-1$ (máximo); em $x=\frac L4$ e $\frac{3L}4$ vale $\pm\frac{\sqrt2}2$, não zero.`,
      ],
      r`(A) $x=\dfrac{L}{3}$`,
      { options: [r`$x=\frac{L}{3}$`, r`$x=\frac{L}{2}$`, r`$x=\frac{L}{4}$`, r`$x=\frac{3L}{4}$`] },
    ),
    q(
      "Questão 4",
      r`Em relação a um referencial inercial de laboratório $L$, um fóton de um pulso eletromagnético colide elasticamente com uma partícula de massa de repouso $3m$. Antes da colisão, o fóton possui momento linear $+(3mc)\hat x$ enquanto a partícula se move ao longo do eixo $x$ com velocidade negativa e energia total $\sqrt{18}mc^2$. Após a colisão, o fóton é espalhado para o ângulo $\theta=90^\circ$, em relação à sua trajetória inicial. Qual o vetor momento linear total do sistema após a colisão?`,
      [
        r`O momento total se conserva na colisão: basta calcular o total antes.`,
        r`Partícula: $E^2=(pc)^2+(Mc^2)^2$ com $M=3m$. Então $(pc)^2=18m^2c^4-9m^2c^4=9m^2c^4$ e $|p|=3mc$. Como ela anda no sentido negativo, $\vec p_{part}=-(3mc)\hat x$.`,
        r`Total antes: $(3mc)\hat x-(3mc)\hat x=\vec 0$. Depois da colisão continua zero, qualquer que seja o ângulo de espalhamento.`,
      ],
      r`(D) $\vec p=0$`,
      {
        options: [
          r`$\vec p=-(3mc)\hat x$`,
          r`$\vec p=(6mc)\hat x$`,
          r`$\vec p=-(2mc)\hat x$`,
          r`$\vec p=0$`,
          r`$\vec p=(4mc)\hat y$`,
        ],
      },
    ),
    q(
      "Questão 5",
      r`Uma onda plana senoidal possui os seguintes campos elétricos e magnético, respectivamente, $\vec E=E_0\left[\dfrac{\hat i+2\hat j}{\sqrt5}\right]\cos(kz+\omega t)$ e $\vec B=B_0\left[\dfrac{2\hat i-\hat j}{\sqrt5}\right]\cos(kz+\omega t)$. A direção de polarização e o sentido de propagação dessa onda são dados, respectivamente, pelos vetores unitários:`,
      [
        r`A polarização é a direção de $\vec E$. Como $\vec E$ oscila sempre ao longo do mesmo vetor fixo, a onda é linearmente polarizada na direção $\dfrac{\hat i+2\hat j}{\sqrt5}$.`,
        r`A fase $kz+\omega t$ fica constante quando $z$ diminui com o tempo: a onda anda no sentido $-\hat k$.`,
        r`Conferindo com $\vec E\times\vec B$: $(\hat i+2\hat j)\times(2\hat i-\hat j)=-\hat k-4\hat k=-5\hat k$. Aponta para $-\hat k$, como esperado.`,
      ],
      r`(E) $\dfrac{\hat i+2\hat j}{\sqrt5}$ e $-\hat k$`,
      {
        options: [
          r`A onda não é polarizada linearmente`,
          r`$\frac{\hat i+2\hat j}{\sqrt5}$ e $\hat k$`,
          r`$\frac{2\hat i-\hat j}{\sqrt5}$ e $-\hat k$`,
          r`$\frac{2\hat i-\hat j}{\sqrt5}$ e $\hat k$`,
          r`$\frac{\hat i+2\hat j}{\sqrt5}$ e $-\hat k$`,
        ],
      },
    ),
    q(
      "Questão 6",
      r`Em um experimento de dupla fenda de Young, duas fendas paralelas com $3\ mm$ de distância uma da outra são iluminadas coerentemente com luz verde $(500\ nm)$ e com luz violeta $(400\ nm)$. Determine a menor distância, em relação ao máximo central na tela, para que a interferência construtiva ocorra para ambas as cores simultaneamente. Considere que a tela de observação está a $2\ m$ do plano das fendas.`,
      [
        r`Máximos claros em $y=\dfrac{m\lambda L}{d}$. Para coincidir: $m_1\cdot500=m_2\cdot400$, ou seja, $5m_1=4m_2$.`,
        r`O menor par não nulo é $m_1=4$ (verde) e $m_2=5$ (violeta): os dois dão $m\lambda=2000\ nm$.`,
        r`$y=\dfrac{2000\times10^{-9}\cdot2}{3\times10^{-3}}=1{,}33\times10^{-3}\ m=1{,}33\ mm$.`,
      ],
      r`(C) $1{,}33\ mm$`,
      { options: [r`$0{,}02\ mm$`, r`$2{,}67\ mm$`, r`$1{,}33\ mm$`, r`$0{,}17\ mm$`, r`$1{,}00\ mm$`] },
    ),
    q(
      "Questão 7",
      r`Um feixe de luz monocromático possui frequência de $0{,}5\times10^{15}\ Hz$, parte do ar e incide quase perpendicularmente em um filete de água, de espessura $t$, conforme a figura. Os índices de refração dos materiais são $n_{ar}=1$, $n_{\text{água}}=1{,}2$ e $n_{vidro}=1{,}5$. A espessura do vidro $d=3\ cm$ e a figura está fora de escala. Determine o menor valor não nulo para a espessura do filete de água $t$ para que os feixes em $A$ interfiram destrutivamente.

(Figura: de cima para baixo, ar, uma camada de água de espessura $t$ e uma placa de vidro de espessura $d$. Os feixes em $A$ são os refletidos para cima, de volta ao ar; $B$ é o feixe que atravessa tudo.)`,
      [
        r`Comprimento de onda no ar: $\lambda_0=\dfrac cf=\dfrac{3\times10^8}{0{,}5\times10^{15}}=600\ nm$.`,
        r`Reflexões: no ar→água ($1\to1{,}2$) e na água→vidro ($1{,}2\to1{,}5$) o índice aumenta, então as duas ganham meia onda. As inversões se cancelam e só conta o caminho extra $2n_{\text{água}}t$.`,
        r`Destrutiva: $2n_{\text{água}}t=\left(m+\tfrac12\right)\lambda_0$. A menor espessura é com $m=0$: $t=\dfrac{\lambda_0}{4n_{\text{água}}}=\dfrac{600}{4\cdot1{,}2}=125\ nm$.`,
        r`A espessura do vidro não entra: os feixes em $A$ só refletem nas duas faces da água.`,
      ],
      r`(E) $125\ nm$`,
      { options: [r`$150\ nm$`, r`$100\ nm$`, r`$300\ nm$`, r`$255\ nm$`, r`$125\ nm$`] },
    ),
  ],
};

const fendas = r`A figura (a) mostra as franjas de interferência em um sistema de duas fendas de largura $a$, quando iluminadas por luz de comprimento de onde $\lambda$, enquanto que (b) mostra a figura de difração de uma única fenda, de mesma largura, para uma região próxima ao máximo central, quando iluminada pela mesma fonte.

(Figura: em (b), uma faixa clara central limitada por regiões escuras. Em (a), a mesma faixa clara aparece cortada por 4 linhas escuras, formando 5 franjas claras.)`;

const onda = r`O campo elétrico de uma onda eletromagnética plana e monocromática que se propaga no vácuo é descrito por
$$\vec E(\vec r,t)=E_0\sin(kz-wt)\,\hat x+E_0\sin(kz-wt+\phi)\,\hat y$$
Onde $k$, $w$ e $E_0$ são constantes positivas. Em função dos dados do enunciado e de constantes fundamentais, calcule o que se pede, justificando os cálculos. **Atenção: NÃO substituía os valores das constantes fundamentais na resposta final de cada item.**`;

const beta = r`Num determinado processo radioativo de decaimento beta, a partícula beta (elétron, massa de repouso igual a $m_0$) deixa o núcleo atômico com uma velocidade $\alpha c$, com $\alpha>0$ e $c$ a velocidade da luz, relativa ao núcleo que está decaindo. Se o núcleo se move com velocidade de $\frac{3c}{4}$ no referencial do laboratório, encontre em termos de $\alpha$ e das constantes fundamentais:`;

export const f4_pf_2024_2_a: Exam = {
  slug: "pf-2024-2",
  title: "PF",
  semester: "2024.2",
  details: "Física 4, Prova Final, Versão A",
  questions: [
    q(
      "Questão 1a",
      r`${fendas}

a) Calcule a distância $d$ entre as duas fendas da figura a).`,
      [
        r`A faixa clara de (b) é o máximo central de difração de uma fenda: vai até o primeiro mínimo, $a\sin\theta=\lambda$. Em (a), as franjas de interferência ficam dentro dessa mesma faixa.`,
        r`Máximos de interferência: $d\sin\theta=m\lambda$. O primeiro mínimo de difração apaga o máximo de ordem $m$ com $\dfrac{m\lambda}{d}=\dfrac{\lambda}{a}$, isto é, $m=\dfrac da$.`,
        r`Se a primeira ordem apagada é $m=d/a$, cabem dentro da central as ordens $0,\pm1,\dots,\pm\left(\tfrac da-1\right)$: são $2\dfrac da-1$ franjas claras.`,
        r`A figura mostra 5 franjas claras: $2\dfrac da-1=5$, logo $d=3a$ (a ordem $m=\pm3$ cai no mínimo de difração e some).`,
      ],
      r`$d=3a$ (5 franjas claras dentro do máximo central de difração).`,
    ),
    q(
      "Questão 1b",
      r`${fendas}

b) Encontre a separação espacial entre dois máximos de interferência adjacentes, próximos ao máximo central, em uma tela a distância $R$ das fendas.`,
      [
        r`Perto do centro o ângulo é pequeno: $y_m=R\tan\theta\approx R\sin\theta=\dfrac{m\lambda R}{d}$.`,
        r`Entre máximos vizinhos: $\Delta y=\dfrac{\lambda R}{d}$. Com $d=3a$ do item a: $\Delta y=\dfrac{\lambda R}{3a}$.`,
      ],
      r`$\Delta y=\dfrac{\lambda R}{d}=\dfrac{\lambda R}{3a}$`,
    ),
    q(
      "Questão 1c",
      r`${fendas}

c) Calcule a intensidade do segundo máximo de interferência da figura a), sabendo que a intensidade do máximo central é $I_{max}$.`,
      [
        r`Fenda dupla com fendas largas: $I=I_{max}\cos^2\left(\dfrac{\pi d\sin\theta}{\lambda}\right)\left(\dfrac{\sin\beta}{\beta}\right)^2$, com $\beta=\dfrac{\pi a\sin\theta}{\lambda}$.`,
        r`Nos máximos de interferência o cosseno ao quadrado vale 1; só sobra o envelope de difração.`,
        r`Segundo máximo (ordem $m=2$, contando o central como zero): $d\sin\theta=2\lambda$, e com $d=3a$ fica $a\sin\theta=\dfrac{2\lambda}3$, ou seja, $\beta=\dfrac{2\pi}3$.`,
        r`$\sin\beta=\dfrac{\sqrt3}2$, então $\left(\dfrac{\sin\beta}\beta\right)^2=\dfrac{3/4}{4\pi^2/9}=\dfrac{27}{16\pi^2}\approx0{,}17$.`,
        r`Se a prova contar o central como primeiro máximo, o "segundo" é $m=1$: $\beta=\dfrac\pi3$ e $I=\dfrac{27}{4\pi^2}I_{max}\approx0{,}68\,I_{max}$.`,
      ],
      r`$I_2=\dfrac{27}{16\pi^2}I_{max}\approx0{,}17\,I_{max}$ (para $m=1$: $\dfrac{27}{4\pi^2}I_{max}\approx0{,}68\,I_{max}$).`,
    ),
    q(
      "Questão 2a",
      r`${onda}

a) Determine o comprimento de onda, o período de oscilação, a direção e o sentido de propagação dessa onda.`,
      [
        r`Comparando com $\sin(kz-wt)$: $\lambda=\dfrac{2\pi}{k}$ e $T=\dfrac{2\pi}{w}$. No vácuo $w=ck$, então também $T=\dfrac{2\pi}{ck}$.`,
        r`A fase $kz-wt$ fica constante quando $z$ cresce com o tempo: a onda anda ao longo do eixo $z$, no sentido $+\hat z$.`,
      ],
      r`$\lambda=\dfrac{2\pi}{k}$, $T=\dfrac{2\pi}{w}$; propaga-se na direção $z$, sentido $+\hat z$.`,
    ),
    q(
      "Questão 2b",
      r`${onda}

b) determine o vetor campo magnético (módulo, direção e sentido) dessa onda eletromagnética.`,
      [
        r`Para onda plana no vácuo: $\vec B=\dfrac1c\,\hat k\times\vec E$, com $\hat k=\hat z$ a direção de propagação.`,
        r`$\hat z\times\hat x=\hat y$ e $\hat z\times\hat y=-\hat x$.`,
        r`$\vec B=\dfrac{E_0}{c}\left[-\sin(kz-wt+\phi)\,\hat x+\sin(kz-wt)\,\hat y\right]$.`,
        r`Módulo: $|\vec B|=\dfrac{|\vec E|}{c}=\dfrac{E_0}{c}\sqrt{\sin^2(kz-wt)+\sin^2(kz-wt+\phi)}$. $\vec B$ fica no plano $xy$, perpendicular a $\vec E$ e a $\hat z$, com $\vec E\times\vec B$ apontando para $+\hat z$.`,
      ],
      r`$\vec B=\dfrac{E_0}{c}\left[-\sin(kz-wt+\phi)\,\hat x+\sin(kz-wt)\,\hat y\right]$, com $|\vec B|=|\vec E|/c$, perpendicular a $\vec E$ e a $\hat z$.`,
    ),
    q(
      "Questão 2c",
      r`${onda}

c) Determine a polarização da onda nos casos em que $\phi=0$, $\phi=\frac{\pi}{2}$ e $\phi=\frac{\pi}{4}$.`,
      [
        r`$\phi=0$: as duas componentes são iguais o tempo todo, $\vec E=E_0\sin(kz-wt)(\hat x+\hat y)$. Polarização linear na direção $\dfrac{\hat x+\hat y}{\sqrt2}$, a $45^\circ$ dos eixos.`,
        r`$\phi=\frac\pi2$: $E_y=E_0\cos(kz-wt)$. Mesma amplitude e defasagem de $90^\circ$, então $E_x^2+E_y^2=E_0^2$: polarização circular. Em $z=0$, $\vec E=E_0(-\sin wt,\ \cos wt)$: sai de $\hat y$ e gira para $-\hat x$, sentido anti-horário para quem vê a onda chegando.`,
        r`$\phi=\frac\pi4$: mesma amplitude, defasagem diferente de $0$, $\pi$ e $\pm\frac\pi2$. A ponta de $\vec E$ descreve uma elipse inclinada, com eixos nas diagonais $\hat x\pm\hat y$: polarização elíptica.`,
      ],
      r`$\phi=0$: linear a $45^\circ$ ($\hat x+\hat y$); $\phi=\frac\pi2$: circular; $\phi=\frac\pi4$: elíptica.`,
    ),
    q(
      "Questão 3a",
      r`Usando o modelo de Bohr, mostre que a velocidade $v_n$ do elétron no nível $n$ é dada por:
$$v_n=\frac{e^2}{2n\epsilon_0h}$$`,
      [
        r`Postulado de Bohr: $mv_nr_n=n\dfrac{h}{2\pi}$.`,
        r`A atração elétrica é a força centrípeta: $\dfrac{mv_n^2}{r_n}=\dfrac{e^2}{4\pi\epsilon_0r_n^2}$, ou seja, $mv_n^2r_n=\dfrac{e^2}{4\pi\epsilon_0}$.`,
        r`Dividindo a segunda pela primeira, $m$ e $r_n$ somem: $v_n=\dfrac{e^2}{4\pi\epsilon_0}\cdot\dfrac{2\pi}{nh}=\dfrac{e^2}{2n\epsilon_0h}$.`,
      ],
      r`$v_n=\dfrac{e^2}{2n\epsilon_0h}$, dividindo a equação da força ($mv^2r=\frac{e^2}{4\pi\epsilon_0}$) pela quantização ($mvr=\frac{nh}{2\pi}$).`,
    ),
    q(
      "Questão 3b",
      r`Calcule os períodos orbitais $T_1$ e $T_2$ para níveis $n=1$ e $n=2$, respectivamente. Determine o valor da razão $T_2/T_1$.`,
      [
        r`Raio, da quantização: $r_n=\dfrac{nh}{2\pi mv_n}=\dfrac{nh}{2\pi m}\cdot\dfrac{2n\epsilon_0h}{e^2}=\dfrac{n^2\epsilon_0h^2}{\pi me^2}$.`,
        r`Período: $T_n=\dfrac{2\pi r_n}{v_n}=\dfrac{2n^2\epsilon_0h^2}{me^2}\cdot\dfrac{2n\epsilon_0h}{e^2}=\dfrac{4n^3\epsilon_0^2h^3}{me^4}$.`,
        r`$T_1=\dfrac{4\epsilon_0^2h^3}{me^4}\approx1{,}5\times10^{-16}\ s$ e $T_2=\dfrac{32\epsilon_0^2h^3}{me^4}\approx1{,}2\times10^{-15}\ s$.`,
        r`Como $T_n\propto n^3$: $\dfrac{T_2}{T_1}=2^3=8$.`,
      ],
      r`$T_n=\dfrac{4n^3\epsilon_0^2h^3}{me^4}$: $T_1=\dfrac{4\epsilon_0^2h^3}{me^4}\approx1{,}5\times10^{-16}\ s$, $T_2=8T_1\approx1{,}2\times10^{-15}\ s$ e $T_2/T_1=8$.`,
    ),
    q(
      "Questão 4a",
      r`${beta}

a) A velocidade do elétron no referencial do laboratório quando ele é emitido na mesma direção de movimento do núcleo.`,
      [
        r`Soma relativística de velocidades: $u=\dfrac{u'+v}{1+u'v/c^2}$, com $u'=\alpha c$ (em relação ao núcleo) e $v=\frac{3c}{4}$.`,
        r`$u=\dfrac{\alpha c+\frac34c}{1+\frac34\alpha}=\dfrac{(4\alpha+3)c}{4+3\alpha}$, no sentido do movimento do núcleo.`,
        r`Conferência: com $\alpha<1$ o resultado é menor que $c$; com $\alpha\to1$ dá exatamente $c$.`,
      ],
      r`$u=\dfrac{(4\alpha+3)c}{4+3\alpha}$, no sentido do núcleo.`,
    ),
    q(
      "Questão 4b",
      r`${beta}

b) A velocidade do elétron no referencial do laboratório quando ele é emitido no sentido oposto ao do movimento do núcleo.`,
      [
        r`Agora $u'=-\alpha c$: $u=\dfrac{-\alpha c+\frac34c}{1-\frac34\alpha}=\dfrac{(3-4\alpha)c}{4-3\alpha}$.`,
        r`Sinal: se $\alpha<\frac34$ o elétron ainda anda no sentido do núcleo no laboratório; se $\alpha=\frac34$ fica parado; se $\alpha>\frac34$ anda no sentido oposto.`,
      ],
      r`$u=\dfrac{(3-4\alpha)c}{4-3\alpha}$, medida no sentido do núcleo (negativa quando $\alpha>\frac34$).`,
    ),
    q(
      "Questão 4c",
      r`${beta}

c) A energia cinética do elétron medida no referencial do núcleo que está decaindo, para as duas situações.`,
      [
        r`No referencial do núcleo, o elétron sai com rapidez $\alpha c$ nos dois casos; só o sentido muda, e a energia cinética não depende do sentido.`,
        r`$K=(\gamma-1)m_0c^2$ com $\gamma=\dfrac1{\sqrt{1-\alpha^2}}$.`,
      ],
      r`Nas duas situações, $K=\left(\dfrac{1}{\sqrt{1-\alpha^2}}-1\right)m_0c^2$.`,
    ),
  ],
};
