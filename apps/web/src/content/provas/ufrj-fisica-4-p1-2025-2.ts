import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2025.2 de Física IV da UFRJ. Os enunciados são os da prova; as
 * resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

const DEG = Math.PI / 180;

/**
 * Dupla fenda com a = 5 µm, d = 20 µm e λ = 5·sen(5°) µm, ângulo em graus:
 * envoltória de difração zerando em 5° e quatro máximos antes dela.
 */
function doubleSlit(thetaDeg: number) {
  const s = Math.sin(thetaDeg * DEG) / Math.sin(5 * DEG);
  const beta = Math.PI * s;
  const envelope = beta === 0 ? 1 : (Math.sin(beta) / beta) ** 2;
  return 7 * Math.cos(4 * beta) ** 2 * envelope;
}

export const f4_p1_2025_2: Exam = {
  slug: "p1-2025-2",
  title: "P1",
  semester: "2025.2",
  details: "Física 4, Primeira Prova",
  questions: [
    q(
      r`Considere a superposição de duas ondas eletromagnéticas tal que $\vec E=E\cos(ky-\omega t)\,\hat x+E\cos(ky-\omega t+\Delta\phi)\,\hat z$. Qual alternativa corresponde às polarizações da onda quando a diferença de fase $\Delta\phi=0$, $\Delta\phi=\pi/2$ e $\Delta\phi=\pi$?`,
      [
        r`As duas componentes têm a **mesma amplitude** $E$ e são perpendiculares ($\hat x$ e $\hat z$), com a onda andando em $y$. A polarização depende só da defasagem entre elas.`,
        r`$\Delta\phi=0$: $E_x=E_z$ o tempo todo. O vetor oscila sempre ao longo da diagonal $\hat x+\hat z$: polarização **linear**.`,
        r`$\Delta\phi=\pi/2$: $E_z=E\cos(\theta+\pi/2)=-E\sen\theta$, com $\theta=ky-\omega t$. Então $E_x^2+E_z^2=E^2\cos^2\theta+E^2\sen^2\theta=E^2$: a ponta do vetor gira num círculo. Polarização **circular** (só porque as amplitudes são iguais; com amplitudes diferentes seria elíptica).`,
        r`$\Delta\phi=\pi$: $E_z=-E_x$ o tempo todo. O vetor oscila ao longo da outra diagonal, $\hat x-\hat z$: polarização **linear** de novo.`,
      ],
      r`(B) Linear, circular, linear`,
      {
        options: [
          "Circular, elíptica, linear",
          "Linear, circular, linear",
          "Elíptica, circular, linear",
          "Linear, circular, elíptica",
          "Elíptica, linear, circular",
        ],
      },
    ),
    q(
      r`Considere uma onda que se propaga na mesma direção e sentido do vetor $\hat x+\hat y$. Em um determinado instante de tempo e posição do espaço, as direções e os sentidos dos campos elétrico e magnético dessa onda podem ser:`,
      [
        r`Três condições para uma onda eletromagnética: $\vec E$ perpendicular à propagação, $\vec B$ perpendicular à propagação, e $\vec E\times\vec B$ apontando no sentido de propagação, aqui $\hat x+\hat y$.`,
        r`(A) $\vec E=\hat y$: $\vec E\cdot(\hat x+\hat y)=1\ne0$. Não é perpendicular à propagação. Descartada.`,
        r`(B) $\vec E$ paralelo a $\hat x+\hat y$: é a própria direção de propagação. Descartada.`,
        r`(D) e (E): $\vec E\cdot(\hat x+\hat y)=\mp\tfrac{1}{\sqrt2}\ne0$, pois as duas têm componente em $\hat x$. Descartadas.`,
        r`(C) $\vec E=\dfrac{\hat x-\hat y}{\sqrt2}$ e $\vec B=-\hat z$: os dois são perpendiculares a $\hat x+\hat y$. Falta o sentido: $\vec E\times\vec B=\dfrac{1}{\sqrt2}\left(-\hat x\times\hat z+\hat y\times\hat z\right)=\dfrac{1}{\sqrt2}(\hat y+\hat x)$, usando $\hat x\times\hat z=-\hat y$ e $\hat y\times\hat z=\hat x$. Aponta para $\hat x+\hat y$. ✓`,
      ],
      r`(C) $\vec E=(\hat x-\hat y)/\sqrt2$ e $\vec B=-\hat z$`,
      {
        options: [
          r`$\vec E=+\hat y$ e $\vec B=-\hat x$`,
          r`$\vec E=(\hat x+\hat y)/\sqrt2$ e $\vec B=+\hat z$`,
          r`$\vec E=(\hat x-\hat y)/\sqrt2$ e $\vec B=-\hat z$`,
          r`$\vec E=(\hat z-\hat x)/\sqrt2$ e $\vec B=+\hat y$`,
          r`$\vec E=(\hat x-\hat z)/\sqrt2$ e $\vec B=-\hat x$`,
        ],
      },
    ),
    q(
      r`Um banhista usa óculos escuros com polarizadores e se encontra na parte rasa de uma piscina, cujo índice de refração da água pode ser aproximado por $N=1{,}5$, por causa do cloro. O banhista se encontra ereto e olha fixamente para um ponto na superfície da água. Esse ponto está a uma distância horizontal de $30\ \text{cm}$ do eixo do corpo do banhista. Determine a altura vertical dos olhos do banhista, em relação à superfície da água. Considere que, nessa posição, o banhista não observa nenhuma luz.`,
      [
        r`Óculos polarizados têm eixo de transmissão vertical e bloqueiam luz polarizada na horizontal. Se o banhista não vê **nenhuma** luz refletida naquele ponto, a luz refletida está totalmente polarizada na horizontal: ela chega no ângulo de Brewster.`,
        r`Ângulo de Brewster, do ar para a água: $\tan\theta_p=\dfrac{N}{1}=1{,}5$, com $\theta_p$ medido a partir da normal, que aqui é a vertical.`,
        r`Geometria: os olhos estão a uma altura $h$ acima da água e o ponto está a $30\ \text{cm}$ na horizontal. O raio que vai do ponto aos olhos faz ângulo $\theta_p$ com a vertical, então $\tan\theta_p=\dfrac{30\ \text{cm}}{h}$.`,
        r`Igualando: $\dfrac{30}{h}=1{,}5$, logo $h=20\ \text{cm}$.`,
      ],
      r`(B) $20\ \text{cm}$`,
      {
        options: [
          "Não é possível determinar a altura com os dados do problema.",
          r`$20\ \text{cm}$`,
          r`$45\ \text{cm}$`,
          r`$60\ \text{cm}$`,
          r`$15\ \text{cm}$`,
        ],
      },
    ),
    q(
      r`Uma onda plana monocromática incide em uma fenda de largura $a$. A direção de propagação da onda incidente é perpendicular ao plano da abertura. Um padrão de difração é observado em um anteparo distante da abertura, de modo que o regime de Fraunhofer é válido. Com relação às regiões escuras do anteparo, pode-se afirmar que:

I. Ao aumentarmos a distância do anteparo à fenda, a distância entre as franjas aumenta.

II. Ao reduzirmos o comprimento de onda pela metade, as regiões que eram originalmente de mínimo permanecem pontos de interferência destrutiva.

III. Ao diminuirmos a largura da fenda, a distância entre as franjas diminui.`,
      [
        r`Mínimos de uma fenda: $a\sen\theta=m\lambda$, com $m=\pm1,\pm2,\dots$ No anteparo a distância $L$, para ângulos pequenos, $y_m=m\dfrac{\lambda L}{a}$, e as franjas escuras ficam espaçadas de $\Delta y=\dfrac{\lambda L}{a}$.`,
        r`**I. Verdadeira.** $\Delta y$ é proporcional a $L$: afastando o anteparo, o padrão se abre.`,
        r`**II. Verdadeira.** Um mínimo antigo tem $a\sen\theta=m\lambda$. Com $\lambda'=\lambda/2$, o mesmo ângulo dá $a\sen\theta=m\lambda=2m\lambda'$, que é a condição de mínimo de ordem $2m$. Continua escuro (e aparecem novos mínimos no meio).`,
        r`**III. Falsa.** $\Delta y$ é inversamente proporcional a $a$: fenda mais estreita espalha mais a luz, e as franjas se **afastam**.`,
      ],
      r`(A) Apenas I e II são verdadeiras.`,
      {
        options: [
          "Apenas I e II são verdadeiras.",
          "Apenas I é verdadeira",
          "Apenas II é verdadeira",
          "Apenas III é verdadeira",
          "Apenas II e III são verdadeiras",
          "Apenas I e III são verdadeiras",
        ],
      },
    ),
    q(
      r`Um feixe de luz passa por duas fendas cujas larguras são $5\ \mu\text{m}$, produzindo uma figura de difração cujo gráfico da intensidade em função da distância angular $\theta$ aparece na figura abaixo. Qual alternativa corresponde ao comprimento de onda $\lambda$ e a distância $d$ entre as fendas?`,
      [
        r`No gráfico, a envoltória de difração zera pela primeira vez em $\theta=5^\circ$. O primeiro mínimo de difração de uma fenda obedece $a\sen\theta=\lambda$, então $\lambda=a\sen5^\circ=5\sen(5^\circ)\ \mu\text{m}$ (cerca de $0{,}44\ \mu\text{m}$).`,
        r`Antes de $5^\circ$ aparecem $4$ máximos de interferência (o central e mais três), e o quinto, que cairia em $5^\circ$, some porque coincide com o mínimo de difração. Ou seja, o máximo de ordem $m=4$ é uma ordem ausente.`,
        r`Ordem ausente acontece quando $d\sen\theta=m\lambda$ e $a\sen\theta=\lambda$ ao mesmo tempo, o que dá $\dfrac{d}{a}=m=4$. Logo $d=4\cdot5\ \mu\text{m}=20\ \mu\text{m}$.`,
        r`Conferindo as alturas: no máximo $m=1$, $\beta=\pi\dfrac{a}{d}=\dfrac{\pi}{4}$ e a envoltória vale $\left(\dfrac{\sen(\pi/4)}{\pi/4}\right)^2\approx0{,}81$ do central; em $m=2$, $\beta=\dfrac{\pi}{2}$ dá $\approx0{,}41$. É o que o gráfico mostra (cerca de $7$, $6$ e $3$).`,
      ],
      r`(E) $\lambda=5\sen(5^\circ)\ \mu\text{m}$ e $d=20\ \mu\text{m}$`,
      {
        statementPlot: {
          alt: "Intensidade da dupla fenda em função do ângulo, de 0 a 8 graus: máximos de altura 7, cerca de 6, cerca de 3 e menos de 1, a envoltória zerando em 5 graus e máximos bem pequenos depois.",
          caption: "Intensidade (unidades arbitrárias) em função de θ (graus)",
          x: [0, 8],
          y: [0, 7.5],
          curves: [{ f: doubleSlit, label: "I(θ)", color: 1 }],
          guides: [{ x: 5 }],
          hideLegend: true,
        },
        options: [
          r`$\lambda=7\sen(5^\circ)\ \mu\text{m}$ e $d=20\ \mu\text{m}$`,
          r`$\lambda=7\sen(5^\circ)\ \mu\text{m}$ e $d=10\ \mu\text{m}$`,
          r`$\lambda=20\sen(5^\circ)\ \mu\text{m}$ e $d=10\ \mu\text{m}$`,
          r`$\lambda=5\sen(5^\circ)\ \mu\text{m}$ e $d=10\ \mu\text{m}$`,
          r`$\lambda=5\sen(5^\circ)\ \mu\text{m}$ e $d=20\ \mu\text{m}$`,
        ],
      },
    ),
    q(
      r`Uma fonte pontual emite ondas eletromagnéticas esféricas e monocromáticas. A intensidade da onda a $2\ \text{m}$ de distância da fonte vale $2{,}5\ \text{W/m}^2$. Determine: i) a potência da fonte e ii) a intensidade dessa onda a $10\ \text{m}$ de distância da fonte.`,
      [
        r`Uma fonte pontual espalha a potência $P$ igualmente sobre esferas: a uma distância $r$, $I=\dfrac{P}{4\pi r^2}$.`,
        r`i) $P=I\cdot4\pi r^2=2{,}5\cdot4\pi\cdot2^2=40\pi\ \text{W}$.`,
        r`ii) A intensidade cai com $1/r^2$: $I_{10}=I_2\left(\dfrac{2}{10}\right)^2=2{,}5\cdot0{,}04=0{,}1\ \text{W/m}^2$. Conferindo: $\dfrac{40\pi}{4\pi\cdot100}=0{,}1$. ✓`,
      ],
      r`(A) $40\pi\ \text{W}$ e $0{,}1\ \text{W/m}^2$`,
      {
        options: [
          r`$40\pi\ \text{W}$ e $0{,}1\ \text{W/m}^2$`,
          r`$20\pi\ \text{W}$ e $0{,}1\ \text{W/m}^2$`,
          r`$40\pi\ \text{W}$ e $0{,}5\ \text{W/m}^2$`,
          r`$20\pi\ \text{W}$ e $0{,}5\ \text{W/m}^2$`,
          r`$40\pi\ \text{W}$ e $2{,}5\ \text{W/m}^2$`,
        ],
      },
    ),
    q(
      r`Um feixe de luz de comprimento de onda de $630\ \text{nm}$ ilumina toda a extensão de um filme fino (de índice de refração $n=1{,}5$), conforme mostra a figura. Ao longo de todo o comprimento do filme fino, observa-se um total de 10 franjas claras e 9 franjas escuras (duas dessas franjas claras se encontram nas extremidades do filme). Determine o valor de $L_2-L_1$ em micrometros ($10^{-6}\ \text{m}$).

(Na figura, a luz incide de cima, perpendicularmente, sobre um filme em forma de cunha: a espessura vale $L_1$ na ponta esquerda e $L_2$, maior, na ponta direita.)`,
      [
        r`Num filme em cunha, cada franja clara corresponde a uma espessura que satisfaz a condição de interferência construtiva. Indo de uma franja clara para a seguinte, a diferença de caminho $2nt$ aumenta exatamente um comprimento de onda.`,
        r`Então, entre duas franjas claras vizinhas, a espessura muda $\Delta t=\dfrac{\lambda}{2n}=\dfrac{630\ \text{nm}}{2\cdot1{,}5}=210\ \text{nm}$. (Isso vale qualquer que seja a inversão de fase nas reflexões: ela só desloca todas as franjas juntas.)`,
        r`São $10$ franjas claras, com uma em cada ponta: de uma ponta à outra há $10-1=9$ intervalos entre claras (as 9 escuras ficam uma em cada intervalo).`,
        r`$L_2-L_1=9\cdot210\ \text{nm}=1890\ \text{nm}=1{,}89\ \mu\text{m}$.`,
      ],
      r`(A) $1{,}89\ \mu\text{m}$`,
      {
        options: ["$1{,}89$", "$2{,}10$", "$1{,}50$", "$2{,}56$", "$4{,}00$"],
      },
    ),
    q(
      r`Considere uma onda eletromagnética plana, monocromática e linearmente polarizada cujo campo magnético é dado pela expressão $$\vec B=(5\ \text{T}\,\hat x)\left[\sen\!\left(2\pi\ \text{rad}\left(\frac{y}{5\times10^{-7}\ \text{m}}-\frac{t}{5\times10^{-15}\ \text{s}}\right)\right)\right]$$ Em função dos dados do enunciado, calcule o que se pede. Substitua os valores de todas as constantes fundamentais na resposta final de cada item.

a) Determine o comprimento de onda, a direção e o sentido de propagação da onda eletromagnética.

b) Determine o índice de refração do meio no qual essa onda está se propagando.

c) Determine o vetor campo elétrico (módulo, direção e sentido) dessa onda eletromagnética.`,
      [
        r`**a)** A forma geral é $\sen\!\left(2\pi\left(\dfrac{y}{\lambda}-\dfrac{t}{T}\right)\right)$. Comparando: $\lambda=5\times10^{-7}\ \text{m}=500\ \text{nm}$ e o período é $T=5\times10^{-15}\ \text{s}$.`,
        r`A fase depende de $y-vt$ (sinal de menos entre os termos), então a onda se propaga na direção $y$, no sentido **positivo**: $+\hat y$.`,
        r`**b)** Velocidade no meio: $v=\dfrac{\lambda}{T}=\dfrac{5\times10^{-7}}{5\times10^{-15}}=10^{8}\ \text{m/s}$. Índice de refração: $n=\dfrac{c}{v}=\dfrac{3\times10^{8}}{10^{8}}=3$.`,
        r`**c)** Módulo: numa onda eletromagnética, $E_0=vB_0=10^{8}\cdot5=5\times10^{8}\ \text{V/m}$ (a relação usa a velocidade no meio, não $c$).`,
        r`Direção: $\vec E$ é perpendicular a $\vec B$ ($\hat x$) e à propagação ($\hat y$), então está em $\pm\hat z$. O sentido sai de $\vec E\times\vec B$ apontar para $+\hat y$: como $\hat z\times\hat x=\hat y$, o campo elétrico está em $+\hat z$ quando $\vec B$ está em $+\hat x$, os dois em fase.`,
        r`$\vec E=5\times10^{8}\,\hat z\,\sen\!\left(2\pi\left(\dfrac{y}{5\times10^{-7}}-\dfrac{t}{5\times10^{-15}}\right)\right)\ \text{V/m}$.`,
      ],
      r`a) $\lambda=500\ \text{nm}$, propagação no sentido $+\hat y$. b) $n=3$. c) $\vec E=5\times10^{8}\,\hat z\,\sen\!\left(2\pi\left(\frac{y}{5\times10^{-7}}-\frac{t}{5\times10^{-15}}\right)\right)\ \text{V/m}$.`,
    ),
    q(
      r`a) Quantas franjas claras aparecem entre os primeiros mínimos da envoltória de difração, localizados à direita e à esquerda do máximo central, em uma figura de difração de dupla fenda se $\lambda=550\ \text{nm}$, $d=0{,}30\ \text{mm}$ e $a=30{,}0\ \mu\text{m}$?

b) Qual é a razão entre as intensidades da terceira franja clara e da franja central? (Atenção: não é preciso calcular numericamente o seno ou cosseno do ângulo para a obtenção da resposta final. Deixe apenas indicado.)

c) Qual é a distância entre dois mínimos de difração se a distância entre as fendas e a tela é de $3\ \text{m}$?`,
      [
        r`**a)** Primeiro mínimo de difração: $a\sen\theta=\lambda$. Máximos de interferência: $d\sen\theta=m\lambda$. No primeiro mínimo de difração, $m=\dfrac{d}{a}=\dfrac{0{,}30\ \text{mm}}{30{,}0\ \mu\text{m}}=\dfrac{300}{30}=10$.`,
        r`O máximo $m=\pm10$ cai exatamente no mínimo de difração e não aparece. Ficam dentro da envoltória central os máximos $m=-9,\dots,0,\dots,9$: são $2\cdot9+1=19$ franjas claras.`,
        r`**b)** Intensidade de dupla fenda: $I=I_{\text{máx}}\cos^2\alpha\left(\dfrac{\sen\beta}{\beta}\right)^2$, com $\alpha=\dfrac{\pi d\sen\theta}{\lambda}$ e $\beta=\dfrac{\pi a\sen\theta}{\lambda}$. Nos máximos, $\cos^2\alpha=1$.`,
        r`Contando a partir da central, a terceira franja clara é $m=3$: $\sen\theta=\dfrac{3\lambda}{d}$ e $\beta=\pi a\cdot\dfrac{3}{d}=\dfrac{3\pi}{10}$.`,
        r`$\dfrac{I_3}{I_0}=\left(\dfrac{\sen(3\pi/10)}{3\pi/10}\right)^2\approx0{,}74$. (Se a franja central for contada como a primeira, a terceira é $m=2$, com $\beta=\pi/5$, e a razão fica $\left(\dfrac{\sen(\pi/5)}{\pi/5}\right)^2\approx0{,}88$.)`,
        r`**c)** Mínimos de difração: $a\sen\theta=p\lambda$; no anteparo, com ângulos pequenos, $y_p=p\dfrac{\lambda D}{a}$. Dois mínimos consecutivos ficam separados por $\Delta y=\dfrac{\lambda D}{a}=\dfrac{550\times10^{-9}\cdot3}{30\times10^{-6}}=0{,}055\ \text{m}=5{,}5\ \text{cm}$.`,
        r`Os dois primeiros mínimos, um de cada lado do máximo central, ficam a $2\cdot5{,}5=11\ \text{cm}$ um do outro.`,
      ],
      r`a) $19$ franjas claras. b) $\dfrac{I_3}{I_0}=\left(\dfrac{\sen(3\pi/10)}{3\pi/10}\right)^2\approx0{,}74$. c) $5{,}5\ \text{cm}$ entre mínimos consecutivos ($11\ \text{cm}$ entre os dois primeiros, em volta do máximo central).`,
    ),
  ],
};
