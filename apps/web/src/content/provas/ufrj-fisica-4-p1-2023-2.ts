import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2023.2 de Física IV da UFRJ (Versão A). Os enunciados são os da
 * prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const f4_p1_2023_2_a: Exam = {
  slug: "p1-2023-2-a",
  title: "P1",
  semester: "2023.2",
  details: "Física 4, Primeira Prova, Versão A",
  questions: [
    q(
      r`Você está trabalhando em um laboratório de ótica com um equipamento capaz de simular eletronicamente o funcionamento de uma rede de difração, de forma que pode variar livremente seus parâmetros. Usando um feixe laser de comprimento de onda $\lambda$, você quer ser capaz de ter uma separação angular entre as diversas ordens de difração que seja suficiente para vê-las sem nenhuma sobreposição entre si. Em um plano distante, para dobrar a distância entre a ordem 0 e a ordem 1, você deve:`,
      [
        r`Máximos da rede: $d\sen\theta=m\lambda$. A ordem 1 fica em $\sen\theta_1=\dfrac{\lambda}{d}$.`,
        r`Num plano distante, a uma distância $D$, e com ângulos pequenos: $y_1\approx D\theta_1\approx\dfrac{\lambda D}{d}$. A distância entre a ordem 0 ($y=0$) e a ordem 1 é inversamente proporcional a $d$.`,
        r`Para dobrar $y_1$, com o mesmo $\lambda$ e o mesmo plano, é preciso dividir $d$ por 2: **diminuir o espaçamento entre as fendas pela metade**.`,
      ],
      r`(B) Diminuir o espaçamento entre as fendas pela metade.`,
      {
        options: [
          "Dobrar o espaçamento entre as fendas.",
          "Diminuir o espaçamento entre as fendas pela metade.",
          "Quadruplicar o espaçamento entre as fendas.",
          "Nenhuma das alternativas anteriores.",
        ],
      },
    ),
    q(
      r`Qual é a menor espessura $t$ de um filme anti-refletor, feito com material de índice de refração $n_f=1{,}40$ sobre o vidro ($n_v=1{,}52$), para o qual há interferência destrutiva para a componente da luz branca cujo comprimento de onda no ar é $\lambda_0=560\ \text{nm}$, em incidência normal?`,
      [
        r`Reflexões: ar para filme ($1\to1{,}40$) inverte a fase; filme para vidro ($1{,}40\to1{,}52$) também inverte. As duas inversões se cancelam.`,
        r`Interferência destrutiva só pela diferença de caminho: $2n_ft=\left(m+\tfrac12\right)\lambda_0$.`,
        r`Menor espessura ($m=0$): $t=\dfrac{\lambda_0}{4n_f}=\dfrac{560\ \text{nm}}{4\cdot1{,}40}=100\ \text{nm}=0{,}100\ \mu\text{m}$.`,
      ],
      r`(B) $0{,}095\ \mu\text{m}\le t<0{,}105\ \mu\text{m}$ ($t=0{,}100\ \mu\text{m}$)`,
      {
        options: [
          r`$0{,}085\ \mu\text{m}\le t<0{,}095\ \mu\text{m}$`,
          r`$0{,}095\ \mu\text{m}\le t<0{,}105\ \mu\text{m}$`,
          r`$0{,}105\ \mu\text{m}\le t<0{,}115\ \mu\text{m}$`,
          r`$0{,}115\ \mu\text{m}\le t<0{,}125\ \mu\text{m}$`,
        ],
      },
    ),
    q(
      r`Duas fendas finas, separadas por uma distância $d$, são iluminadas por um feixe de laser de comprimento de onda $\lambda$. Considerando $d=8\lambda$, para um anteparo localizado a uma distância muito grande das fendas, qual é o número $N$ de franjas claras observadas?`,
      [
        r`Franjas claras: $d\sen\theta=m\lambda$, ou seja, $\sen\theta=\dfrac{m}{8}$.`,
        r`Para a luz chegar ao anteparo, $|\sen\theta|<1$, então $|m|\le7$ (a ordem $m=\pm8$ sairia a $90^\circ$, rente às fendas, e não atinge o anteparo).`,
        r`$m=-7,\dots,0,\dots,7$: são $N=15$ franjas claras. Mesmo contando as de $90^\circ$, seriam $17$: nos dois casos, entre $10$ e $20$.`,
      ],
      r`(B) $10\le N<20$ ($N=15$)`,
      {
        options: [r`$1\le N<10$`, r`$10\le N<20$`, r`$20\le N<30$`, r`$N>30$`],
      },
    ),
    q(
      r`Um feixe paralelo de luz não polarizada, propagando-se no ar, incide formando um ângulo de $60^\circ$ em relação à normal numa superfície plana de um material transparente. Se o feixe refletido é linearmente polarizado, qual é o índice de refração ($n$) desse material?`,
      [
        r`Refletido linearmente polarizado: a luz incide no ângulo de Brewster, $\theta_p=60^\circ$.`,
        r`Do ar para o material: $\tan\theta_p=n$, então $n=\tan60^\circ=\sqrt3\approx1{,}73$.`,
      ],
      r`(D) $1{,}6\le n<1{,}8$ ($n=\sqrt3\approx1{,}73$)`,
      {
        options: [r`$1{,}0\le n<1{,}2$`, r`$1{,}2\le n<1{,}4$`, r`$1{,}4\le n<1{,}6$`, r`$1{,}6\le n<1{,}8$`],
      },
    ),
    q(
      r`Qual das expressões abaixo pode corresponder ao campo magnético de uma onda eletromagnética plana, polarizada na direção $\hat y$ e que se propaga na direção $-\hat x$?`,
      [
        r`**Sentido de propagação:** para andar em $-x$, a fase tem que ser $kx+\omega t$. Isso deixa só a (A); a (B) anda em $+x$, e (C) e (D) andam ao longo de $z$.`,
        r`**Direção:** polarização em $\hat y$ é o campo **elétrico** em $\hat y$. O magnético é perpendicular a $\vec E$ ($y$) e à propagação ($x$), então fica no eixo $z$, como na (A).`,
        r`**Sentido:** com $\vec E=+E_0\hat y\cos(kx+\omega t)$ e $\vec B=-B_0\hat z\cos(kx+\omega t)$: $\hat y\times(-\hat z)=-\hat x$, o sentido de propagação. ✓`,
      ],
      r`(A) $-B_0\hat z\cos(kx+\omega t)$`,
      {
        options: [
          r`$-B_0\hat z\cos(kx+\omega t)$`,
          r`$B_0\hat z\cos(kx-\omega t)$`,
          r`$-B_0\hat x\cos(kz+\omega t)$`,
          r`$B_0\hat x\cos(kz-\omega t)$`,
        ],
      },
    ),
    q(
      r`Luz laser de comprimento de onda $\lambda$ ilumina duas fendas idênticas, produzindo um padrão de interferência num anteparo à distância $R$, localizado muito distante das fendas. As bandas claras do padrão observado são separadas de $0{,}01R$ e a terceira banda nos dois lados do máximo central está ausente. Qual é a largura $a$ das fendas?`,
      [
        r`Espaçamento entre bandas claras: $\Delta y=\dfrac{\lambda R}{d}=0{,}01R$, então $d=100\lambda$.`,
        r`A terceira banda ($m=\pm3$) some porque cai no primeiro mínimo de difração: $d\sen\theta=3\lambda$ e $a\sen\theta=\lambda$ ao mesmo tempo, o que dá $\dfrac{d}{a}=3$.`,
        r`$a=\dfrac{d}{3}=\dfrac{100\lambda}{3}\approx33{,}3\lambda$.`,
      ],
      r`(C) $30\lambda\le a<40\lambda$ ($a\approx33{,}3\lambda$)`,
      {
        options: [
          r`$10\lambda\le a<20\lambda$`,
          r`$20\lambda\le a<30\lambda$`,
          r`$30\lambda\le a<40\lambda$`,
          r`$40\lambda\le a<60\lambda$`,
        ],
      },
    ),
    q(
      r`Considere a luz solar que atravessa a janela de uma casa. Tanto a parte da frente quanto a parte de trás da janela é revestida por películas polarizadoras. A intensidade da radiação solar que chega na janela é $I$. Qual deve ser o ângulo entre os eixos de polarização das películas para que a intensidade da luz solar no interior da casa seja $I/2$?`,
      [
        r`A luz solar não é polarizada: a primeira película já deixa passar só $\dfrac I2$.`,
        r`A segunda, a um ângulo $\theta$ da primeira: $I_{\text{final}}=\dfrac I2\cos^2\theta$. Para continuar valendo $\dfrac I2$, é preciso $\cos^2\theta=1$, ou seja, $\theta=0^\circ$: os eixos alinhados.`,
      ],
      r`(A) $0^\circ$`,
      { options: ["$0^\\circ$", "$30^\\circ$", "$45^\\circ$", "$60^\\circ$"] },
    ),
    q(
      r`Um feixe de luz laser monocromática tem área $A=1{,}0\ \text{mm}^2$ e intensidade uniforme. Em incidência normal, qual é a amplitude do seu campo elétrico oscilante se a força que este feixe exerce sobre uma superfície totalmente refletora é de $2{,}5\times10^{-9}\ \text{N}$?`,
      [
        r`Superfície totalmente refletora: $F=\dfrac{2IA}{c}$, então $I=\dfrac{Fc}{2A}=\dfrac{2{,}5\times10^{-9}\cdot3\times10^{8}}{2\cdot1{,}0\times10^{-6}}=3{,}75\times10^{5}\ \text{W/m}^2$.`,
        r`Intensidade e amplitude: $I=\dfrac12c\varepsilon_0E_0^2$, logo $E_0=\sqrt{\dfrac{2I}{c\varepsilon_0}}=\sqrt{\dfrac{7{,}5\times10^{5}}{3\times10^{8}\cdot8{,}85\times10^{-12}}}\approx\sqrt{2{,}8\times10^{8}}\approx1{,}7\times10^{4}\ \text{V/m}$.`,
        r`O valor calculado, $1{,}7\times10^{4}\ \text{V/m}$, não bate exatamente com nenhuma alternativa; a mais próxima é $1{,}5\times10^{4}\ \text{V/m}$. Vale conferir com o gabarito oficial.`,
      ],
      r`(C) $1{,}5\times10^{4}\ \text{V/m}$ (a conta dá cerca de $1{,}7\times10^{4}\ \text{V/m}$; é a alternativa mais próxima)`,
      {
        options: [
          r`$0{,}5\times10^{4}\ \text{V/m}$`,
          r`$1{,}0\times10^{4}\ \text{V/m}$`,
          r`$1{,}5\times10^{4}\ \text{V/m}$`,
          r`$2{,}0\times10^{4}\ \text{V/m}$`,
        ],
      },
    ),
    q(
      r`Considere o campo elétrico de uma onda plana dado por: $$\vec E(y,t)=E_0\cos(ky+\omega t)\,\hat x,$$ propagando-se no ar em direção a uma superfície plana de um espelho plano totalmente refletor, de área $A=1{,}0\ \text{m}^2$, que se encontra perpendicularmente à direção de propagação da onda.

a) Encontre uma expressão para o campo magnético $\vec B$ dessa onda.

b) Encontre uma expressão para o vetor de Poynting $\vec S$ e a intensidade $I$ dessa onda.

c) Para $E_0=10{,}0\ \text{V/m}$, qual é a força exercida pela onda sobre o espelho ao ser refletida por ele?`,
      [
        r`**a)** A fase $ky+\omega t$ indica propagação no sentido $-\hat y$. No ar (praticamente o vácuo), $B_0=\dfrac{E_0}{c}$, e $\vec B$ é perpendicular a $\hat x$ e a $\hat y$: fica no eixo $z$.`,
        r`Sentido: $\vec E\times\vec B$ tem que apontar para $-\hat y$. Como $\hat x\times\hat z=-\hat y$, o campo magnético está em $+\hat z$: $\vec B=\dfrac{E_0}{c}\cos(ky+\omega t)\,\hat z$.`,
        r`**b)** $\vec S=\dfrac{1}{\mu_0}\vec E\times\vec B=\dfrac{E_0^2}{\mu_0c}\cos^2(ky+\omega t)\,(\hat x\times\hat z)=-\dfrac{E_0^2}{\mu_0c}\cos^2(ky+\omega t)\,\hat y$, que também se escreve $-c\varepsilon_0E_0^2\cos^2(ky+\omega t)\,\hat y$.`,
        r`A intensidade é a média no tempo do módulo (a média de $\cos^2$ é $\tfrac12$): $I=\dfrac{E_0^2}{2\mu_0c}=\dfrac12c\varepsilon_0E_0^2$.`,
        r`**c)** Com $E_0=10{,}0\ \text{V/m}$: $I=\dfrac12\cdot3\times10^{8}\cdot8{,}85\times10^{-12}\cdot100\approx0{,}133\ \text{W/m}^2$.`,
        r`Espelho totalmente refletor: $F=\dfrac{2IA}{c}=\dfrac{2\cdot0{,}133\cdot1{,}0}{3\times10^{8}}\approx8{,}9\times10^{-10}\ \text{N}$. Note que $\dfrac{2IA}{c}=\varepsilon_0E_0^2A$, o que dá o mesmo valor direto: $8{,}85\times10^{-12}\cdot100\cdot1=8{,}85\times10^{-10}\ \text{N}$.`,
      ],
      r`a) $\vec B=\dfrac{E_0}{c}\cos(ky+\omega t)\,\hat z$. b) $\vec S=-\dfrac{E_0^2}{\mu_0c}\cos^2(ky+\omega t)\,\hat y$ e $I=\dfrac{E_0^2}{2\mu_0c}=\dfrac12c\varepsilon_0E_0^2$. c) $F=\varepsilon_0E_0^2A\approx8{,}9\times10^{-10}\ \text{N}$.`,
      { label: "Questão D1" },
    ),
    q(
      r`Uma onda monocromática com amplitude de campo elétrico $E_0$, intensidade $I_0$ e comprimento de onda $\lambda$ incide em duas fendas muito finas, espaçadas de uma distância $d=100\lambda$, como indicado na figura abaixo. Considere $R\gg d$ e $R\gg y$. Respostas sem justificativas não serão consideradas.

(Na figura, $r_1$ e $r_2$ são as distâncias de cada fenda até um ponto do anteparo, a uma altura $y$ do eixo central; $\theta$ é o ângulo desse ponto visto das fendas, e $R$ é a distância até o anteparo.)

a) Encontre uma expressão para o campo $E(y)$ e a intensidade $I(y)$ no anteparo a partir dos campos na região das fendas. Sugestão: $\cos(a+b)+\cos(a-b)=2\cos(a)\cos(b)$.

b) Qual é o menor valor de $y$, em módulo e diferente de zero, para o qual observa-se um máximo de intensidade ($I_{\text{max}}$) no anteparo? Escreva sua resposta em termos de $R$. Qual o valor de $I_{\text{max}}$?

c) Qual é o menor valor de $y$ em módulo para o qual se observa um mínimo de intensidade ($I_{\text{min}}$) no anteparo? Escreva sua resposta em termos de $R$.`,
      [
        r`**a)** Cada fenda funciona como uma fonte, e as duas oscilam em fase. Num ponto do anteparo chegam $E_1=E_0\cos(kr_1-\omega t)$ e $E_2=E_0\cos(kr_2-\omega t)$ (com $R\gg y$, as amplitudes das duas são praticamente iguais).`,
        r`Pela sugestão, com $a=\dfrac{k(r_1+r_2)}{2}-\omega t$ e $b=\dfrac{k(r_2-r_1)}{2}$: $E=E_1+E_2=2E_0\cos\!\left(\dfrac{k(r_2-r_1)}{2}\right)\cos\!\left(\dfrac{k(r_1+r_2)}{2}-\omega t\right)$.`,
        r`Diferença de caminho, com $R\gg d$: $r_2-r_1\approx d\sen\theta\approx\dfrac{d\,y}{R}$. Então $\dfrac{k(r_2-r_1)}{2}=\dfrac{\pi d\,y}{\lambda R}=\dfrac{100\pi y}{R}$.`,
        r`Amplitude no anteparo: $E(y)=2E_0\cos\!\left(\dfrac{100\pi y}{R}\right)$. A intensidade é proporcional ao quadrado da amplitude, e cada fenda sozinha daria $I_0$: $I(y)=4I_0\cos^2\!\left(\dfrac{100\pi y}{R}\right)$.`,
        r`**b)** Máximos quando $\cos^2=1$: $\dfrac{100\pi y}{R}=m\pi$, ou seja, $y=\dfrac{mR}{100}$. O menor diferente de zero é $y=\dfrac{R}{100}$ (o mesmo que $\dfrac{\lambda R}{d}$), e lá $I_{\text{max}}=4I_0$.`,
        r`**c)** Mínimos quando $\cos^2=0$: $\dfrac{100\pi y}{R}=\dfrac{\pi}{2}$ no primeiro, ou seja, $y=\dfrac{R}{200}$, com $I_{\text{min}}=0$.`,
      ],
      r`a) $E(y)=2E_0\cos\!\left(\frac{100\pi y}{R}\right)$ (amplitude) e $I(y)=4I_0\cos^2\!\left(\frac{100\pi y}{R}\right)$. b) $y=\frac{R}{100}$, com $I_{\text{max}}=4I_0$. c) $y=\frac{R}{200}$, com $I_{\text{min}}=0$.`,
      { label: "Questão D2" },
    ),
  ],
};
