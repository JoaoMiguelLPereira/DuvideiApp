import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2023.1 de Física IV da UFRJ. Os enunciados são os da prova; as
 * resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const f4_p1_2023_1: Exam = {
  slug: "p1-2023-1",
  title: "P1",
  semester: "2023.1",
  details: "Física 4, Primeira Prova",
  questions: [
    q(
      r`Uma onda eletromagnética de frequência $f$ viaja num material magnético isolante com constante dielétrica relativa $4$ e permeabilidade magnética relativa igual a $4$ nessa frequência. Qual é a velocidade de propagação da onda?`,
      [
        r`Num meio, $v=\dfrac{1}{\sqrt{\mu\varepsilon}}$, com $\varepsilon=\kappa\varepsilon_0$ e $\mu=\kappa_m\mu_0$. Então $v=\dfrac{1}{\sqrt{\kappa\kappa_m}}\cdot\dfrac{1}{\sqrt{\mu_0\varepsilon_0}}=\dfrac{c}{\sqrt{\kappa\kappa_m}}$.`,
        r`Com $\kappa=4$ e $\kappa_m=4$: $v=\dfrac{c}{\sqrt{16}}=\dfrac{c}{4}$. O índice de refração do material é $n=4$.`,
      ],
      r`(A) $c/4$`,
      { options: ["$c/4$", "$c/2$", "$c/8$", "$c$"] },
    ),
    q(
      r`Uma dada onda eletromagnética plana e monocromática se propaga no vácuo na direção e sentido do vetor $(\hat x+\hat y)/\sqrt2$. Se em um dado instante de tempo e em um determinado plano da frente de onda dessa onda, o vetor campo magnético aponta da direção e sentido de $-\hat z$. O campo elétrico correspondente está na direção e sentido de qual vetor?`,
      [
        r`$\vec E$ tem que ser perpendicular à propagação, $(\hat x+\hat y)/\sqrt2$, e a $\vec B$, que está em $\hat z$. Isso elimina (C), que é a própria direção de propagação, e (D), que é o sentido oposto a ela. Sobram $\pm(\hat x-\hat y)/\sqrt2$.`,
        r`O sentido vem de $\vec E\times\vec B$ apontar para a propagação. Testando (A): $(\hat x-\hat y)\times(-\hat z)=-\hat x\times\hat z+\hat y\times\hat z=\hat y+\hat x$, usando $\hat x\times\hat z=-\hat y$ e $\hat y\times\hat z=\hat x$. ✓`,
        r`A (B), com o sinal oposto, daria $\vec E\times\vec B$ no sentido contrário ao da propagação.`,
      ],
      r`(A) $(\hat x-\hat y)/\sqrt2$`,
      {
        options: [
          r`$(\hat x-\hat y)/\sqrt2$`,
          r`$(-\hat x+\hat y)/\sqrt2$`,
          r`$(\hat x+\hat y)/\sqrt2$`,
          r`$(-\hat x-\hat y)/\sqrt2$`,
        ],
      },
    ),
    q(
      r`Uma onda eletromagnética plana e monocromática oscila entre dois espelhos planos ideais (paralelos) em um modo normal de oscilação. Apenas sobre o vetor campo elétrico dessa onda, é verdadeiro afirmar que:`,
      [
        r`Entre espelhos a uma distância $L$, o modo normal precisa ter nós do campo elétrico nos dois espelhos: $L=m\dfrac{\lambda}{2}$. Os nós ficam espaçados de $\lambda/2$, então quantos nós cabem entre os espelhos depende de $\lambda$. **(A) é verdadeira.**`,
        r`(B) Falsa: o espelho ideal é um condutor, e o campo elétrico é **nulo** na superfície dele.`,
        r`(C) Falsa: a onda é transversal e se propaga perpendicularmente aos espelhos, então o campo elétrico é **paralelo** aos planos dos espelhos, não normal.`,
        r`(D) Falsa: $\vec E$ e $\vec B$ são perpendiculares entre si, e numa onda estacionária ainda ficam defasados de um quarto de período (onde um é máximo, o outro é nulo).`,
      ],
      r`(A) A quantidade de nós entre os espelhos é função do comprimento de onda.`,
      {
        options: [
          `a quantidade de "nós" (campo nulo) entre os espelhos é função do comprimento de onda.`,
          "o campo NÃO É nulo nas superfícies dos espelhos.",
          "a direção do campo é NORMAL aos planos dos espelhos.",
          "o campo oscila na mesma direção e em fase ao campo magnético.",
        ],
      },
    ),
    q(
      r`Um satélite localizado a uma altura $H$ acima da superfície da Terra transmite ondas eletromagnéticas harmônicas com frequência de $100\ \text{MHz}$, uniformemente, em todas as direções, com uma potência média $P$. Qual é a expressão para a intensidade da onda que chega em um receptor na superfície da Terra?`,
      [
        r`Emissão uniforme em todas as direções: a potência $P$ se espalha sobre esferas centradas no satélite.`,
        r`O receptor está a uma distância $H$ (logo abaixo do satélite), sobre uma esfera de área $4\pi H^2$. Intensidade: $I=\dfrac{P}{4\pi H^2}$. A frequência não entra na conta.`,
        r`As alternativas com raiz quadrada têm a forma de uma amplitude de campo, não de uma intensidade.`,
      ],
      r`(A) $\dfrac{P}{4\pi H^2}$`,
      {
        options: [
          r`$\dfrac{P}{4\pi H^2}$`,
          r`$\dfrac{P}{2\pi H^2}$`,
          r`$\sqrt{\dfrac{P}{4\pi H^2}}$`,
          r`$\sqrt{\dfrac{P}{2\pi H^2}}$`,
        ],
      },
    ),
    q(
      r`Um anteparo possui duas fendas idênticas de larguras desprezíveis e distantes uma da outra de $d$. O anteparo é iluminado por um feixe monocromático de comprimento de onda $\lambda$. Na tela de observação, distante do anteparo pela distância $R$, conta-se uma quantidade $N$ de franjas claras nas posições definidas pela abertura angular $-15^\circ\le\Delta\theta\le15^\circ$. Ao se aumentar a distância entre a tela e o anteparo, sem modificar os outros dados, é verdade que:`,
      [
        r`As franjas claras ficam nos ângulos dados por $d\sen\theta=m\lambda$. Essa condição só envolve $d$ e $\lambda$, não a distância $R$ até a tela.`,
        r`Afastar a tela faz as franjas ficarem mais espaçadas **em distância** ($y=R\tan\theta$ cresce), mas os **ângulos** de cada franja continuam os mesmos.`,
        r`Então, dentro da mesma abertura angular de $-15^\circ$ a $15^\circ$, cabem exatamente as mesmas franjas: o número $N$ não muda.`,
      ],
      r`(A) O número de franjas claras NÃO MUDA na mesma abertura angular.`,
      {
        options: [
          "O número de franjas claras NÃO MUDA na mesma abertura angular.",
          "O número de franjas claras AUMENTA na mesma abertura angular.",
          "O número de franjas claras DIMINUI na mesma abertura angular.",
        ],
      },
    ),
    q(
      r`Um feixe de comprimento de onda $600\ \text{nm}$ (no ar) ilumina uma bolha de sabão com índice de refração $3/2$. Observa-se que a intensidade dos raios refletidos pela bolha é máxima. O valor mínimo (não nulo) da espessura dessa bolha de sabão é dado por`,
      [
        r`Reflexão de fora ($1\to1{,}5$) inverte a fase; reflexão de dentro ($1{,}5\to1$, ar dentro da bolha) não inverte. Só uma inverte: há meia onda de defasagem de saída.`,
        r`Reflexão máxima (construtiva): $2nt=\left(m+\tfrac12\right)\lambda$.`,
        r`Menor espessura ($m=0$): $t=\dfrac{\lambda}{4n}=\dfrac{600\ \text{nm}}{4\cdot1{,}5}=100\ \text{nm}$.`,
      ],
      r`(A) $100\ \text{nm}$`,
      {
        options: [r`$100\ \text{nm}$`, r`$150\ \text{nm}$`, r`$300\ \text{nm}$`, r`$200\ \text{nm}$`],
      },
    ),
    q(
      r`Luz laser de comprimento de onda $\lambda$ ilumina um anteparo com duas fendas idênticas, produzindo um padrão de difração numa tela à distância $R$ do anteparo. Os centros das franjas CLARAS laterais do padrão de INTENSIDADE são separados de $0{,}01R$ (na tela) e a terceira franja clara (lateral) da interferência está ausente. Qual é a largura $a$ das fendas?`,
      [
        r`Espaçamento entre franjas claras: $\Delta y=\dfrac{\lambda R}{d}=0{,}01R$, então $d=100\lambda$.`,
        r`A terceira franja lateral ($m=\pm3$) some porque cai no primeiro mínimo de difração: $d\sen\theta=3\lambda$ e $a\sen\theta=\lambda$ ao mesmo tempo, logo $\dfrac{d}{a}=3$.`,
        r`$a=\dfrac{100\lambda}{3}\approx33{,}3\lambda$.`,
      ],
      r`(A) $33\lambda<a<34\lambda$ ($a\approx33{,}3\lambda$)`,
      {
        options: [
          r`$33\lambda<a<34\lambda$`,
          r`$16\lambda<a<17\lambda$`,
          r`$6\lambda<a<8\lambda$`,
          r`$3\lambda<a<4\lambda$`,
        ],
      },
    ),
    q(
      r`Considere um campo elétrico de uma onda plana monocromática dado por $$\vec E(z,t)=E_0\cos\!\left[kz-2\pi t\left(\frac{2\times10^{15}}{3}\right)\frac{1}{\text{s}}\right]\hat x$$ propagando-se no ar ($n_a=1$), em direção a uma superfície plana de uma placa de vidro ($n_v=3/2$) que se encontra perpendicularmente à direção de propagação da onda (plano $xy$). Na equação anterior, considere $k$ e $E_0$ constantes. Nos itens a seguir, apresente com clareza o desenvolvimento e a justificativa das respectivas respostas. Determine o que se pede em função dos dados do enunciado e substituindo todas as constantes pelos seus respectivos valores.

a) Sabendo que a intensidade da onda incidente (no ar) vale $I_0=1{,}0\ \text{W/cm}^2$, qual o valor da amplitude $E_0$ do campo elétrico da onda incidente?

b) Determine a polarização das ondas incidente, refletida e refratada.

c) Sabendo que a amplitude do campo elétrico refletido na interface ar-vidro é dada por $$E_0^r=E_0\left(\frac{n_v-n_a}{n_v+n_a}\right)$$ qual é a intensidade $I_r$ da onda refletida? Além disso, calcule a intensidade $I_R$ da onda refratada (justifique!).

d) Calcule os valores dos comprimentos de onda $\lambda_r$ e $\lambda_R$ das ondas refletida (que se propaga no ar) e refratada (propagando-se no vidro), respectivamente.`,
      [
        r`**Dados da onda:** a fase é $kz-\omega t$ com $\omega=2\pi f$, então $f=\dfrac{2\times10^{15}}{3}\ \text{Hz}\approx6{,}67\times10^{14}\ \text{Hz}$, e a onda anda no sentido $+\hat z$, em direção à placa.`,
        r`**a)** $I_0=1{,}0\ \text{W/cm}^2=1{,}0\times10^{4}\ \text{W/m}^2$. Com $I=\dfrac12c\varepsilon_0E_0^2$: $E_0=\sqrt{\dfrac{2I_0}{c\varepsilon_0}}=\sqrt{\dfrac{2\times10^{4}}{3\times10^{8}\cdot8{,}85\times10^{-12}}}\approx\sqrt{7{,}5\times10^{6}}\approx2{,}7\times10^{3}\ \text{V/m}$.`,
        r`**b)** A incidente é **linearmente polarizada** na direção $\hat x$. Na incidência normal, o campo é tangente à interface, e as condições de contorno mantêm essa direção: a refletida (que anda em $-\hat z$) e a refratada (que anda em $+\hat z$ no vidro) também são linearmente polarizadas em $\hat x$.`,
        r`Detalhe: como o vidro tem índice maior, a refletida volta com a fase invertida (meio período) em relação à incidente. A direção de polarização continua $\hat x$.`,
        r`**c)** $E_0^r=E_0\dfrac{1{,}5-1}{1{,}5+1}=0{,}2\,E_0$. A intensidade vai com o quadrado da amplitude, e a refletida está no mesmo meio (ar): $I_r=(0{,}2)^2I_0=0{,}04\cdot1{,}0=0{,}04\ \text{W/cm}^2=4{,}0\times10^{2}\ \text{W/m}^2$.`,
        r`Refratada, por conservação de energia: o vidro não absorve e a área iluminada é a mesma dos dois lados da interface, então o que não volta passa: $I_R=I_0-I_r=0{,}96\ \text{W/cm}^2=9{,}6\times10^{3}\ \text{W/m}^2$.`,
        r`Conferindo pelos campos: a amplitude transmitida é $E_0^R=E_0\dfrac{2n_a}{n_a+n_v}=0{,}8\,E_0$, e no vidro $I=\dfrac12n_vc\varepsilon_0E^2$, então $I_R=n_v(0{,}8)^2I_0=1{,}5\cdot0{,}64\cdot I_0=0{,}96\,I_0$. ✓`,
        r`**d)** A frequência não muda na reflexão nem na refração. No ar: $\lambda_r=\dfrac{c}{f}=\dfrac{3\times10^{8}}{(2/3)\times10^{15}}=4{,}5\times10^{-7}\ \text{m}=450\ \text{nm}$ (o mesmo da incidente).`,
        r`No vidro a luz anda a $\dfrac{c}{n_v}$: $\lambda_R=\dfrac{\lambda_r}{n_v}=\dfrac{450\ \text{nm}}{1{,}5}=300\ \text{nm}$.`,
      ],
      r`a) $E_0\approx2{,}7\times10^{3}\ \text{V/m}$. b) As três são linearmente polarizadas em $\hat x$ (a refletida com fase invertida). c) $I_r=0{,}04\ \text{W/cm}^2$ e $I_R=0{,}96\ \text{W/cm}^2$. d) $\lambda_r=450\ \text{nm}$ e $\lambda_R=300\ \text{nm}$.`,
      { label: "Questão D1" },
    ),
  ],
};
