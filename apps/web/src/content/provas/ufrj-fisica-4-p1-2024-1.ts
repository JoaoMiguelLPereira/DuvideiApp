import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2024.1 de Física IV da UFRJ. Os enunciados são os da prova; as
 * resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

/**
 * Dupla fenda com a/d = 1/4, em função de u = y/(λR/d): máximos de
 * interferência nos inteiros e a envoltória zerando em u = ±4.
 */
function quarterSlits(u: number) {
  const beta = (Math.PI * u) / 4;
  const envelope = beta === 0 ? 1 : (Math.sin(beta) / beta) ** 2;
  return Math.cos(Math.PI * u) ** 2 * envelope;
}

export const f4_p1_2024_1: Exam = {
  slug: "p1-2024-1",
  title: "P1",
  semester: "2024.1",
  details: "Física 4, Primeira Prova",
  questions: [
    q(
      r`Suponha uma onda eletromagnética monocromática de comprimento de onda $\lambda$ que se desloca no sentido negativo do eixo $Ox$ cujo campo elétrico é dado por $\vec E(x,t)=\hat y\,E_{\text{max}}\cos(kx+\omega t)$. Após a reflexão desta onda na superfície de um condutor colocado sobre o plano $yz$, ocorre superposição desta onda incidente com a onda refletida, gerando uma onda estacionária. O menor valor de $x$ diferente de zero que corresponde a um plano nodal de $\vec E$, isto é, um plano para o qual $\vec E=0$, é dado por:`,
      [
        r`O condutor está em $x=0$. Dentro de um condutor ideal o campo elétrico é nulo, e o campo tangente à superfície tem que ser contínuo: na superfície, $\vec E=0$. Então $x=0$ é um **nó**.`,
        r`Somando a incidente com a refletida (que tem a fase invertida para zerar o campo em $x=0$): $E_y=E_{\text{max}}[\cos(kx+\omega t)-\cos(kx-\omega t)]=-2E_{\text{max}}\sen(kx)\sen(\omega t)$.`,
        r`Os nós são onde $\sen(kx)=0$: $kx=m\pi$, ou seja, $x=m\dfrac{\lambda}{2}$. O menor valor diferente de zero é $x=\dfrac{\lambda}{2}$. Nós vizinhos de uma onda estacionária sempre ficam a meio comprimento de onda um do outro.`,
      ],
      r`(B) $\lambda/2$`,
      { options: [r`$\lambda$`, r`$\lambda/2$`, r`$3\lambda/2$`, r`$4\lambda$`, r`$\lambda/4$`] },
    ),
    q(
      r`As paredes de uma bolha de sabão têm aproximadamente o mesmo índice de refração da água ($n\approx1{,}3$). Há ar dentro e fora da bolha. Qual é o comprimento de onda (no ar) da luz visível que é mais fortemente refletida de um ponto da bolha de sabão que tem espessura da parede igual a $300\ \text{nm}$?`,
      [
        r`Reflexão de fora ($1\to1{,}3$): inverte a fase. Reflexão de dentro ($1{,}3\to1$, ar dentro da bolha): não inverte. Só uma inverte, então há meia onda de defasagem já de saída.`,
        r`Reflexão mais forte (construtiva): $2nt=\left(m+\tfrac12\right)\lambda$, com $2nt=2\cdot1{,}3\cdot300=780\ \text{nm}$.`,
        r`$\lambda=\dfrac{780}{m+\frac12}$: $m=0$ dá $1560\ \text{nm}$ (infravermelho); $m=1$ dá $520\ \text{nm}$ (verde, visível); $m=2$ dá $312\ \text{nm}$ (ultravioleta).`,
        r`O único visível é $\lambda=520\ \text{nm}$.`,
      ],
      r`(C) $500\ \text{nm}\le\lambda<550\ \text{nm}$ ($\lambda=520\ \text{nm}$)`,
      {
        options: [
          r`$400\ \text{nm}\le\lambda<450\ \text{nm}$`,
          r`$450\ \text{nm}\le\lambda<500\ \text{nm}$`,
          r`$500\ \text{nm}\le\lambda<550\ \text{nm}$`,
          r`$550\ \text{nm}\le\lambda<600\ \text{nm}$`,
          r`$600\ \text{nm}\le\lambda<650\ \text{nm}$`,
        ],
      },
    ),
    q(
      r`Dois polarizadores, P1 e P2, estão alinhados um à frente do outro. Os ângulos do eixo de transmissão da radiação de P1 e P2 são, respectivamente, $60^\circ$ e $30^\circ$, em relação à linha vertical. Um terceiro polarizador com eixo de transmissão na direção vertical é posicionado atrás de P2. Se a luz solar incide em P1 com intensidade $I_0$, qual a intensidade final do feixe de luz após atravessar P3?`,
      [
        r`Luz solar é não polarizada: P1 deixa passar metade, $I_1=\dfrac{I_0}{2}$, polarizada a $60^\circ$ da vertical.`,
        r`P2 está a $60^\circ-30^\circ=30^\circ$ de P1. Lei de Malus: $I_2=I_1\cos^2 30^\circ=\dfrac{I_0}{2}\cdot\dfrac34=\dfrac{3I_0}{8}$.`,
        r`P3 (vertical, $0^\circ$) está a $30^\circ$ de P2: $I_3=I_2\cos^2 30^\circ=\dfrac{3I_0}{8}\cdot\dfrac34=\dfrac{9I_0}{32}$.`,
      ],
      r`(D) $9I_0/32$`,
      { options: [r`$3I_0/4$`, "$0$", r`$9I_0/16$`, r`$9I_0/32$`] },
    ),
    q(
      r`Uma onda eletromagnética plana que se propaga no vácuo no sentido positivo do eixo $x$ tem componentes $E_x=E_y=0$ e $E_z=3{,}0\,\sen(2\pi x-t)\ \text{V/m}$. Qual das alternativas abaixo indica corretamente o comprimento de onda, a amplitude $B_0$ do campo magnético e sua direção quando o campo elétrico associado à onda aponta no sentido positivo do eixo $z$?`,
      [
        r`**Comprimento de onda:** o número de onda é $k=2\pi\ \text{rad/m}$, então $\lambda=\dfrac{2\pi}{k}=1\ \text{m}$.`,
        r`**Amplitude:** no vácuo, $B_0=\dfrac{E_0}{c}=\dfrac{3{,}0}{3\times10^{8}}=10^{-8}\ \text{T}$. (O "$t$" sem coeficiente no enunciado é só uma escrita simplificada da fase; o que vale aqui é a relação $E_0=cB_0$ do vácuo.)`,
        r`**Direção:** $\vec E\times\vec B$ aponta no sentido de propagação, $+\hat x$. Com $\vec E$ em $+\hat z$: $\hat z\times(-\hat y)=\hat x$, então $\vec B$ aponta em $-\hat y$.`,
      ],
      r`(A) $\lambda=1\ \text{m}$; $B_0=10^{-8}\ \text{T}$; $-\hat y$`,
      {
        options: [
          r`$\lambda=1\ \text{m}$; $B_0=10^{-8}\ \text{T}$; $-\hat y$`,
          r`$\lambda=2\ \text{m}$; $B_0=10^{-8}\ \text{T}$; $-\hat z$`,
          r`$\lambda=1\ \text{m}$; $B_0=3{,}0\ \text{T}$; $-\hat x$`,
          r`$\lambda=3\ \text{m}$; $B_0=3{,}0\ \text{T}$; $-\hat y$`,
          r`$\lambda=3\ \text{m}$; $B_0=10^{-8}\ \text{T}$; $-\hat y$`,
        ],
      },
    ),
    q(
      r`Em um experimento sobre reflexão e refração com luz linearmente polarizada incidindo numa superfície plana de vidro, verifica-se que a luz incidente é totalmente refratada quando posicionada no ângulo $\theta=56^\circ$, formado com a direção normal à superfície do vidro. Podemos dizer que:`,
      [
        r`Luz que não reflete nada num certo ângulo: é o ângulo de Brewster. Conferindo: $\tan56^\circ\approx1{,}48$, um índice típico de vidro.`,
        r`No ângulo de Brewster, só a componente do campo elétrico **contida no plano de incidência** deixa de ser refletida; a componente perpendicular continua refletindo.`,
        r`Para a luz ser totalmente refratada, ela não pode ter componente perpendicular ao plano: a polarização incidente é paralela ao plano de incidência. A luz refratada continua linearmente polarizada, então (B) e (C) estão erradas, e (A) descreve a polarização que seria refletida.`,
      ],
      r`(D) A polarização incidente é paralela ao plano de incidência da luz.`,
      {
        options: [
          "A polarização da onda incidente é paralela à superfície da interface entre os dois meios.",
          "A luz refratada é elipticamente polarizada.",
          "A luz refratada é circularmente polarizada.",
          "A polarização incidente é paralela ao plano de incidência da luz.",
        ],
      },
    ),
    q(
      r`Suponha que você ilumina duas fendas finas com luz coerente monocromática no ar e encontra o primeiro mínimo de interferência num ângulo $\alpha$ acima do máximo central. Você então repete o experimento com as fendas imersas em um líquido transparente e encontra o primeiro mínimo de interferência agora em um ângulo $0{,}65\,\alpha$ acima do máximo central. Considerando pequenos ângulos, qual é o índice de refração do líquido?`,
      [
        r`Primeiro mínimo: $d\sen\theta=\dfrac{\lambda}{2}$. Com ângulos pequenos, $\theta\approx\dfrac{\lambda}{2d}$: o ângulo é proporcional ao comprimento de onda.`,
        r`No líquido, $\lambda_n=\dfrac{\lambda}{n}$, então o ângulo também fica dividido por $n$: $0{,}65\,\alpha=\dfrac{\alpha}{n}$.`,
        r`$n=\dfrac{1}{0{,}65}\approx1{,}54$.`,
      ],
      r`(B) $1{,}52\le n<1{,}56$ ($n\approx1{,}54$)`,
      {
        options: [
          r`$1{,}48\le n<1{,}52$`,
          r`$1{,}52\le n<1{,}56$`,
          r`$1{,}56\le n<1{,}60$`,
          r`$1{,}60\le n<1{,}64$`,
        ],
      },
    ),
    q(
      r`Avalie as afirmativas abaixo e diga se são verdadeiras ($V$) ou falsas ($F$). Todas as respostas devem apresentar justificativas.

a) Ao incidir numa placa de vidro de espessura $d$, fazendo um ângulo $\theta$ com a direção normal, um raio luminoso propagando no ar sofre uma translação, sem alterar a sua inclinação ao sair da placa.

b) Onda plana monocromática de comprimento de onda $\lambda=0{,}5\ \mu\text{m}$ ilumina uma rede de difração contendo $N=800\ \text{linhas/mm}$. Apenas dois máximos de difração são observados à esquerda do máximo central.`,
      [
        r`**a) Verdadeira.** Na entrada, Snell: $\sen\theta=n\sen\theta'$. As faces da placa são paralelas, então o raio chega na face de saída com o mesmo $\theta'$, e Snell de novo: $n\sen\theta'=\sen\theta_{\text{saída}}$. Logo $\theta_{\text{saída}}=\theta$: o raio sai paralelo ao que entrou.`,
        r`Mas, dentro do vidro, ele andou inclinado de $\theta'\ne\theta$, então sai deslocado lateralmente: o desvio vale $\dfrac{d\,\sen(\theta-\theta')}{\cos\theta'}$. É uma translação, sem mudar a inclinação.`,
        r`**b) Verdadeira.** Distância entre linhas: $d=\dfrac{1}{800}\ \text{mm}=1{,}25\ \mu\text{m}$. Máximos da rede: $d\sen\theta=m\lambda$.`,
        r`Como $|\sen\theta|<1$, só existem ordens com $|m|<\dfrac{d}{\lambda}=\dfrac{1{,}25}{0{,}5}=2{,}5$, ou seja, $m=0,\pm1,\pm2$. De cada lado do central aparecem exatamente dois máximos ($m=1$ e $m=2$, em $\sen\theta=0{,}4$ e $0{,}8$).`,
      ],
      r`a) V: as faces paralelas fazem o raio sair com o mesmo ângulo, só deslocado. b) V: $d=1{,}25\ \mu\text{m}$ e $|m|<d/\lambda=2{,}5$, então há só $m=\pm1$ e $\pm2$.`,
    ),
    q(
      r`Considere um laser de hélio-neônio cuja potência é $P$. O feixe é cônico com ângulo de divergência $\theta=0{,}1\ \text{rad}$, conforme mostrado na figura abaixo. Considere $\theta\ll1$.

(Na figura, $\theta$ é a abertura total do cone de luz que sai do laser.)

Suponha que um anteparo circular de superfície totalmente refletora e diâmetro $D$ é posicionado a uma distância $D$ da saída do laser, perpendicularmente ao eixo do cone de luz e com o centro sobre o eixo.

a) Considerando que a intensidade $I$ do laser é uniforme, encontre uma expressão para $I$ a uma distância $D$ da saída do laser.

b) Encontre uma expressão para a pressão de radiação $p_r$ exercida pelo feixe à distância $D$ da saída do laser.

c) Encontre uma expressão para o módulo da força $F$ média exercida pelo feixe sobre o anteparo.`,
      [
        r`**a)** A abertura total é $\theta$, então o raio do feixe a uma distância $D$ é $r=D\tan\dfrac{\theta}{2}\approx\dfrac{D\theta}{2}$, usando $\theta\ll1$.`,
        r`Área iluminada: $A=\pi r^2=\dfrac{\pi D^2\theta^2}{4}$. Intensidade uniforme: $I=\dfrac{P}{A}=\dfrac{4P}{\pi\theta^2D^2}$. Com $\theta=0{,}1$: $I=\dfrac{400P}{\pi D^2}$.`,
        r`**b)** Superfície totalmente refletora com incidência (quase) normal: o momento da luz se inverte, e $p_r=\dfrac{2I}{c}=\dfrac{8P}{\pi c\,\theta^2D^2}=\dfrac{800P}{\pi cD^2}$.`,
        r`**c)** O anteparo tem raio $\dfrac D2$, maior que o raio do feixe, $\dfrac{D\theta}{2}=0{,}05D$. Então o feixe inteiro bate no anteparo, e a força é a pressão vezes a área iluminada: $F=p_r\cdot A=\dfrac{2I}{c}\cdot\dfrac{P}{I}=\dfrac{2P}{c}$.`,
        r`Faz sentido: o feixe leva momento $\dfrac{P}{c}$ por segundo e volta com o mesmo momento ao contrário, uma variação de $\dfrac{2P}{c}$ por segundo. A força não depende de $D$ nem de $\theta$.`,
      ],
      r`a) $I=\dfrac{4P}{\pi\theta^2D^2}=\dfrac{400P}{\pi D^2}$. b) $p_r=\dfrac{2I}{c}=\dfrac{800P}{\pi cD^2}$. c) $F=\dfrac{2P}{c}$.`,
    ),
    q(
      r`Considere o padrão de difração formado pela passagem de uma onda plana monocromática por duas fendas de largura $a$ separadas por uma distância $d$, num anteparo localizado a uma distância $R$ das fendas, tal que $R\gg a$ e $R\gg d$, como mostrado na figura abaixo.

(Na figura, $y$ é a altura do ponto $P$ do anteparo, medida a partir do eixo central.)

a) Para quais valores de $y$ são observados os mínimos de difração?

b) Para quais valores de $y$ são observados os máximos de interferência?

c) Qual é a razão entre a largura e a distância entre as fendas ($\tfrac{a}{d}$) de modo que o quarto máximo de interferência à direita do máximo central coincida com o primeiro mínimo de difração? Faça um esboço do padrão de intensidade observado no anteparo em função de $y$.`,
      [
        r`Como $R\gg a,d$, os ângulos são pequenos e $\sen\theta\approx\tan\theta=\dfrac{y}{R}$.`,
        r`**a)** Mínimos de difração: $a\sen\theta=p\lambda$, com $p=\pm1,\pm2,\dots$ Então $y=p\dfrac{\lambda R}{a}$ (sem o $p=0$, que é o centro do máximo central).`,
        r`**b)** Máximos de interferência: $d\sen\theta=m\lambda$, com $m=0,\pm1,\pm2,\dots$ Então $y=m\dfrac{\lambda R}{d}$.`,
        r`**c)** Quarto máximo ($m=4$) no primeiro mínimo de difração ($p=1$): $4\dfrac{\lambda R}{d}=\dfrac{\lambda R}{a}$, logo $\dfrac{a}{d}=\dfrac14$.`,
        r`**Esboço:** franjas de interferência igualmente espaçadas, de $\dfrac{\lambda R}{d}$ em $\dfrac{\lambda R}{d}$, com altura controlada pela envoltória de difração. Dentro do máximo central da envoltória cabem $7$ franjas ($m=-3$ a $3$); as de ordem $\pm4$ somem, porque caem nos zeros da envoltória; depois vêm franjas bem mais fracas.`,
      ],
      r`a) $y=p\dfrac{\lambda R}{a}$, $p=\pm1,\pm2,\dots$ b) $y=m\dfrac{\lambda R}{d}$, $m=0,\pm1,\dots$ c) $\dfrac{a}{d}=\dfrac14$: 7 franjas no máximo central, ordens $\pm4$ ausentes.`,
      {
        solutionPlot: {
          alt: "Intensidade da dupla fenda com a/d = 1/4 em função de y: franjas igualmente espaçadas, sete delas dentro da envoltória central, que zera onde cairiam as franjas de ordem ±4, e franjas bem mais baixas depois.",
          caption: "Intensidade relativa em função de y, em unidades de λR/d",
          x: [-9, 9],
          y: [0, 1.1],
          curves: [
            { f: quarterSlits, label: "intensidade", color: 1 },
            {
              f: (u) => {
                const beta = (Math.PI * u) / 4;
                return beta === 0 ? 1 : (Math.sin(beta) / beta) ** 2;
              },
              label: "envoltória de difração",
              color: 2,
              dashed: true,
            },
          ],
          guides: [{ x: -4 }, { x: 4 }],
        },
      },
    ),
  ],
};
