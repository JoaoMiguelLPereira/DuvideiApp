import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2026.1 de Física IV da UFRJ (Versões A, B e C). Os enunciados são os da
 * prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const f4_p1_2026_1_a: Exam = {
  slug: "p1-2026-1-a",
  title: "P1",
  semester: "2026.1",
  details: "Física 4, Primeira Prova, Versão A",
  questions: [
    q(
      r`Forno de microondas: as microondas de um forno de microondas possuem um comprimento de onda da ordem de $10{,}0\ \text{cm}$.

a) Qual deve ser a largura $L$ desse forno para que possa conter cinco planos antinodais do campo elétrico ao longo de sua largura no padrão de ondas estacionárias?

b) Qual a frequência $f$ dessas microondas?

c) As dimensões de fornos de microondas são projetadas para se adequarem a cozinhas domésticas. Estime o tamanho de um forno de ondas de rádio (considere frequências de $100\ \text{MHz}$) e o tamanho de um forno de ondas no espectro visível (para simplificar, considere $f\approx10^{15}\ \text{Hz}$). Explicite os elementos usados nessa estimativa.

d) Os fornos de microondas incluem um suporte (prato) girante. Explique (brevemente) por que é importante que ele gire.`,
      [
        r`**a)** As paredes do forno são metálicas, então o campo elétrico é nulo nelas: cada parede é um **nó**. Numa onda estacionária, nós e antinós se alternam, e dois antinós vizinhos estão separados por $\lambda/2$.`,
        r`Com nós nas duas paredes, cabem exatamente $n$ antinós quando $L=n\dfrac{\lambda}{2}$. Para $n=5$: $L=5\cdot\dfrac{10{,}0\ \text{cm}}{2}=25{,}0\ \text{cm}$.`,
        r`**b)** Microondas viajam à velocidade da luz: $f=\dfrac{c}{\lambda}=\dfrac{3{,}00\times10^{8}\ \text{m/s}}{0{,}100\ \text{m}}=3{,}00\times10^{9}\ \text{Hz}=3{,}0\ \text{GHz}$. (Fornos de verdade usam $2{,}45\ \text{GHz}$, com $\lambda\approx12\ \text{cm}$: mesma ordem de grandeza.)`,
        r`**c)** Elementos da estimativa: o tamanho do forno é fixado pelo comprimento de onda, $L=n\dfrac{\lambda}{2}$, mantendo o mesmo padrão do item (a), com $n=5$ antinós, e $\lambda=\dfrac{c}{f}$. Ou seja, o forno escala na proporção de $\lambda$.`,
        r`Rádio, $f=100\ \text{MHz}$: $\lambda=\dfrac{3\times10^{8}}{10^{8}}=3\ \text{m}$, então $L=5\cdot\dfrac{3\ \text{m}}{2}=7{,}5\ \text{m}$. É do tamanho de uma sala inteira; não cabe numa cozinha.`,
        r`Visível, $f\approx10^{15}\ \text{Hz}$: $\lambda=\dfrac{3\times10^{8}}{10^{15}}=3\times10^{-7}\ \text{m}=300\ \text{nm}$, então $L=5\cdot\dfrac{300\ \text{nm}}{2}=750\ \text{nm}\approx0{,}75\ \mu\text{m}$. É menor que uma célula: microscópico.`,
        r`**d)** A onda estacionária tem nós fixos no espaço, onde o campo elétrico é sempre zero. Um alimento parado num nó quase não esquenta, e num antinó esquenta muito: surgem pontos quentes e frios separados por cerca de $\lambda/2\approx5\ \text{cm}$.`,
        r`Girando o prato, cada parte do alimento passa alternadamente por nós e antinós. Na média ao longo do tempo, todas as partes recebem energia parecida e o aquecimento fica uniforme.`,
      ],
      r`a) $L=25{,}0\ \text{cm}$. b) $f=3{,}0\ \text{GHz}$. c) Com $L=5\lambda/2$ e $\lambda=c/f$: rádio, $L\approx7{,}5\ \text{m}$; visível, $L\approx0{,}75\ \mu\text{m}$. d) Os nós da onda estacionária são pontos frios fixos; girar faz o alimento passar por nós e antinós e aquecer por igual.`,
    ),
    q(
      r`Um feixe de luz monocromática, inicialmente não polarizada e com intensidade $I_0$, incide perpendicularmente em um conjunto de filtros polarizadores ideais. Este arranjo é essencial para o controle de irradiância em experimentos de óptica física.

a) Descreva o estado de oscilação do vetor campo elétrico $\vec E$ da luz antes e imediatamente após atravessar o primeiro polarizador. Sugestão: esboce um diagrama simples mostrando a orientação dos vetores de campo elétrico nos dois estados mencionados.

b) Considere que a luz atravessa o primeiro polarizador e, em seguida, um segundo filtro cujo eixo de transmissão está rotacionado de um ângulo $\theta$ em relação ao primeiro. Utilizando a Lei de Malus, demonstre por que a intensidade medida após o segundo filtro será nula quando os eixos estiverem em quadratura ($\theta=90^\circ$).

c) Se um terceiro polarizador for inserido entre os dois anteriores, com seu eixo posicionado a $45^\circ$, explique fisicamente por que passará a existir luz na saída do sistema. Sugestão: utilize a decomposição vetorial do campo elétrico para justificar sua resposta, demonstrando como o filtro intermediário "projeta" uma componente do campo na direção do último polarizador.`,
      [
        r`**a) Antes:** a luz não polarizada tem $\vec E$ sempre perpendicular à direção de propagação, mas a direção de oscilação dentro desse plano muda de forma aleatória e muito rápida. No diagrama, olhando o feixe de frente, aparecem setas em todas as direções, como os raios de uma roda.`,
        r`**Depois do primeiro polarizador:** só passa a componente de $\vec E$ paralela ao eixo de transmissão. A luz sai **linearmente polarizada**: $\vec E$ oscila sempre na mesma direção, a do eixo. No diagrama, sobra uma única seta de duas pontas, ao longo do eixo.`,
        r`A intensidade cai à metade: a média de $\cos^2$ sobre todas as direções é $\tfrac12$, então $I_1=\dfrac{I_0}{2}$.`,
        r`**b)** Depois do primeiro filtro, o campo tem amplitude $E_1$ ao longo do eixo 1. O segundo filtro só deixa passar a projeção no seu eixo: $E_2=E_1\cos\theta$. Como a intensidade é proporcional a $E^2$, vem a Lei de Malus: $I_2=I_1\cos^2\theta=\dfrac{I_0}{2}\cos^2\theta$.`,
        r`Com os eixos em quadratura, $\theta=90^\circ$ e $\cos90^\circ=0$: $I_2=0$. Fisicamente, o campo que chega é todo perpendicular ao eixo do segundo filtro, então não tem nenhuma componente que ele deixe passar.`,
        r`**c)** Com o filtro do meio a $45^\circ$: depois do primeiro, $E_1$ está no eixo 1. O do meio projeta esse campo no seu eixo, $E_m=E_1\cos45^\circ=\dfrac{E_1}{\sqrt2}$, e a luz sai polarizada a $45^\circ$, **não mais no eixo 1**.`,
        r`Esse novo campo, a $45^\circ$, tem componente ao longo do eixo do último polarizador (que está a $45^\circ$ do filtro do meio): $E_3=E_m\cos45^\circ=\dfrac{E_1}{2}$. Era exatamente essa componente que faltava sem o filtro do meio.`,
        r`Em intensidades: $I_3=\dfrac{I_0}{2}\cos^2 45^\circ\cos^2 45^\circ=\dfrac{I_0}{2}\cdot\dfrac12\cdot\dfrac12=\dfrac{I_0}{8}$. Ou seja: o polarizador não só bloqueia; ele redefine a direção de polarização. Por isso acrescentar um filtro pode fazer passar **mais** luz.`,
      ],
      r`a) Antes: $\vec E$ oscila em direções aleatórias no plano perpendicular ao feixe; depois: linearmente polarizada ao longo do eixo, com $I_1=I_0/2$. b) $I_2=\frac{I_0}{2}\cos^2\theta=0$ para $\theta=90^\circ$. c) O filtro do meio gira a polarização para $45^\circ$, criando uma componente no eixo do último: $I_{\text{saída}}=I_0/8$.`,
    ),
    q(
      r`Em um experimento de dupla fenda, as fendas estão separadas por uma distância $d=16\lambda$, e cada fenda possui largura $a=4\lambda$. A distância entre as fendas e o anteparo é $R$.

a) Determine a distância entre dois mínimos consecutivos de difração no anteparo, próximos ao máximo central, ou seja, utilizando a aproximação de pequenos ângulos.

b) Qual é o número máximo de máximos de interferência que podem ser observados no anteparo?

c) Calcule a razão entre a intensidade do primeiro máximo de interferência ($m=1$) e a intensidade do máximo central.`,
      [
        r`**a)** Os mínimos de difração de uma fenda de largura $a$ ficam em $a\sen\theta=p\lambda$, com $p=\pm1,\pm2,\dots$ Para ângulos pequenos, $\sen\theta\approx\tan\theta=\dfrac{y}{R}$, então $y_p=p\dfrac{\lambda R}{a}$.`,
        r`Dois mínimos consecutivos ($p$ e $p+1$) estão separados por $\Delta y=\dfrac{\lambda R}{a}=\dfrac{\lambda R}{4\lambda}=\dfrac{R}{4}$.`,
        r`Atenção: os dois mínimos que limitam o máximo central ($p=-1$ e $p=+1$) ficam a $2\dfrac{\lambda R}{a}=\dfrac{R}{2}$ um do outro. O máximo central é duas vezes mais largo que os laterais.`,
        r`**b)** Máximos de interferência: $d\sen\theta=m\lambda$, ou seja, $\sen\theta=\dfrac{m}{16}$. Como $|\sen\theta|<1$ para a luz chegar ao anteparo, $|m|\le15$: são $2\cdot15+1=31$ valores de $m$.`,
        r`Mas alguns máximos caem exatamente em mínimos de difração e somem (ordens ausentes). Isso acontece quando $\dfrac{m}{16}=\dfrac{p}{4}$, ou seja, $m=4p$: $m=\pm4,\pm8,\pm12$, que são $6$ máximos ausentes ($m=\pm16$ já estava fora).`,
        r`Total observável: $31-6=25$ máximos. (Só dentro do máximo central de difração, entre $m=-3$ e $m=3$, são $7$.)`,
        r`**c)** A intensidade da dupla fenda com largura finita é $I(\theta)=I_{\text{máx}}\cos^2\!\left(\dfrac{\pi d\sen\theta}{\lambda}\right)\left(\dfrac{\sen\beta}{\beta}\right)^2$, com $\beta=\dfrac{\pi a\sen\theta}{\lambda}$.`,
        r`No máximo $m=1$: $\sen\theta=\dfrac{\lambda}{d}=\dfrac{1}{16}$. O fator de interferência vale $\cos^2\pi=1$, e $\beta=\dfrac{\pi\cdot4\lambda}{\lambda}\cdot\dfrac{1}{16}=\dfrac{\pi}{4}$.`,
        r`$\dfrac{I_1}{I_0}=\left(\dfrac{\sen(\pi/4)}{\pi/4}\right)^2=\left(\dfrac{\sqrt2/2}{\pi/4}\right)^2=\left(\dfrac{2\sqrt2}{\pi}\right)^2=\dfrac{8}{\pi^2}\approx0{,}81$.`,
      ],
      r`a) $\Delta y=\dfrac{\lambda R}{a}=\dfrac{R}{4}$ (os dois mínimos em volta do máximo central ficam a $R/2$). b) $25$ máximos ($|m|\le15$, sem as ordens ausentes $m=\pm4,\pm8,\pm12$). c) $\dfrac{I_1}{I_0}=\dfrac{8}{\pi^2}\approx0{,}81$.`,
    ),
  ],
};

export const f4_p1_2026_1_b: Exam = {
  slug: "p1-2026-1-b",
  title: "P1",
  semester: "2026.1",
  details: "Física 4, Primeira Prova, Versão B",
  questions: [
    q(
      r`Considere uma onda eletromagnética senoidal tal que os campos sejam dados por: $\vec E=E_{\text{max}}\,\hat\jmath\,\sen(kx-\omega t)$ e $\vec B=B_{\text{max}}\,\hat k\,\sen(kx-\omega t+\phi)$, onde $-\pi\le\phi\le\pi$ e $(\hat\imath,\hat\jmath,\hat k)$ formam o conjunto de vetores unitários que representam os eixos cartesianos. Esta onda senoidal satisfaz as leis de Faraday e de Ampère, que se traduzem em: $$\frac{\partial E_y(x,t)}{\partial x}=-\frac{\partial B_z(x,t)}{\partial t}\qquad\text{e}\qquad-\frac{\partial B_z(x,t)}{\partial x}=\epsilon_0\mu_0\frac{\partial E_y(x,t)}{\partial t}$$ o que impõe vínculos entre os campos $\vec E$ e $\vec B$.

a) Qual a direção e o sentido de propagação dessa onda?

b) Determine $\phi$. Os campos $\vec E$ e $\vec B$ oscilam em fase?

c) A partir das equações acima, determine a relação entre $E_{\text{max}}$ e $B_{\text{max}}$.`,
      [
        r`**a)** Os campos dependem de $kx-\omega t$: uma crista ($kx-\omega t$ constante) anda para $x$ maior à medida que $t$ cresce. A onda se propaga na direção $x$, no sentido **positivo** ($+\hat\imath$).`,
        r`Conferindo com os campos: $\vec E$ em $\hat\jmath$ e $\vec B$ em $\hat k$ dão $\hat\jmath\times\hat k=\hat\imath$, o mesmo sentido.`,
        r`**b)** Lei de Faraday. Lado esquerdo: $\dfrac{\partial E_y}{\partial x}=E_{\text{max}}\,k\cos(kx-\omega t)$. Lado direito: $-\dfrac{\partial B_z}{\partial t}=-B_{\text{max}}(-\omega)\cos(kx-\omega t+\phi)=B_{\text{max}}\,\omega\cos(kx-\omega t+\phi)$.`,
        r`A igualdade $E_{\text{max}}k\cos(kx-\omega t)=B_{\text{max}}\omega\cos(kx-\omega t+\phi)$ precisa valer para **todo** $x$ e $t$. Com as duas amplitudes positivas, os cossenos têm que ser iguais sempre, o que só acontece com $\phi=0$.`,
        r`Então $\phi=0$: $\vec E$ e $\vec B$ oscilam **em fase**, atingindo máximo e zero nos mesmos pontos e instantes.`,
        r`**c)** Da lei de Faraday, com $\phi=0$: $E_{\text{max}}\,k=B_{\text{max}}\,\omega$, ou seja, $E_{\text{max}}=\dfrac{\omega}{k}B_{\text{max}}$.`,
        r`Da lei de Ampère: $-\dfrac{\partial B_z}{\partial x}=-B_{\text{max}}k\cos(kx-\omega t)$ e $\epsilon_0\mu_0\dfrac{\partial E_y}{\partial t}=-\epsilon_0\mu_0E_{\text{max}}\,\omega\cos(kx-\omega t)$. Logo $B_{\text{max}}\,k=\epsilon_0\mu_0\,\omega\,E_{\text{max}}$.`,
        r`Juntando as duas: $\dfrac{E_{\text{max}}}{B_{\text{max}}}=\dfrac{\omega}{k}$ e $\dfrac{E_{\text{max}}}{B_{\text{max}}}=\dfrac{k}{\epsilon_0\mu_0\,\omega}$. Igualando, $\left(\dfrac{\omega}{k}\right)^2=\dfrac{1}{\epsilon_0\mu_0}$, então a onda anda com $v=\dfrac{\omega}{k}=\dfrac{1}{\sqrt{\epsilon_0\mu_0}}=c$.`,
        r`Portanto $E_{\text{max}}=c\,B_{\text{max}}$, com $c=\dfrac{1}{\sqrt{\epsilon_0\mu_0}}\approx3\times10^{8}\ \text{m/s}$.`,
      ],
      r`a) Direção $x$, sentido $+\hat\imath$. b) $\phi=0$: $\vec E$ e $\vec B$ oscilam em fase. c) $E_{\text{max}}=\dfrac{\omega}{k}B_{\text{max}}=c\,B_{\text{max}}$, com $c=1/\sqrt{\epsilon_0\mu_0}$.`,
    ),
    q(
      r`As fibras ópticas operam baseadas no confinamento da luz em um núcleo central de vidro transparente. Para que o sinal não escape, a interface entre o núcleo e a casca externa deve garantir que a luz sofra sucessivas reflexões internas totais ao longo da fibra. A figura abaixo representa um raio de luz incidindo na face plana de um cabo de fibra óptica com núcleo que possui índice de refração $n_1$. O núcleo está envolvido por uma camada de material (casca) com índice de refração $n_2$.

(A imagem apresenta um esquema de um cilindro. Um raio de luz entra pela face frontal com um ângulo $\theta_i$, atravessa o núcleo de índice $n_1$ e reflete na interface superior com a casca de índice $n_2$, mantendo-se dentro do cilindro.)

a) Com base no diagrama, estabeleça a condição necessária entre $n_1$ e $n_2$ para que a luz seja guiada ao longo do cilindro sem escapar pelas paredes laterais.

b) Demonstre a expressão para o ângulo crítico $\theta_c$ na interface entre o núcleo e a casca.

c) Se a casca $n_2$ fosse contaminada por uma substância com índice de refração superior ao do vidro do núcleo, o que aconteceria com a trajetória do raio ao atingir a parede lateral? Justifique utilizando a Lei de Snell.`,
      [
        r`**a)** A luz só fica presa no núcleo se sofrer reflexão interna total na parede lateral. Isso só existe quando a luz vai de um meio **mais** refringente para um **menos** refringente. Então a condição é $n_1>n_2$: o núcleo precisa ter índice maior que a casca.`,
        r`**b)** Na interface núcleo-casca, a Lei de Snell dá $n_1\sen\theta=n_2\sen\theta_t$, com os ângulos medidos a partir da normal à parede lateral.`,
        r`Aumentando $\theta$, o ângulo transmitido $\theta_t$ cresce até chegar a $90^\circ$: o raio transmitido passa a andar rente à parede. Esse ângulo de incidência limite é o ângulo crítico.`,
        r`Pondo $\theta=\theta_c$ e $\theta_t=90^\circ$: $n_1\sen\theta_c=n_2\sen90^\circ=n_2$, logo $\sen\theta_c=\dfrac{n_2}{n_1}$, ou seja, $\theta_c=\arcsen\dfrac{n_2}{n_1}$. Para qualquer $\theta>\theta_c$, Snell pediria $\sen\theta_t>1$, o que é impossível, e toda a luz é refletida.`,
        r`Relação com a entrada: se o raio entra pela face frontal (vinda do ar) com ângulo $\theta_i$ e refrata para $\theta_r$, então na parede ele chega com $\theta=90^\circ-\theta_r$. A luz fica guiada se $\sen\theta_i\le\sqrt{n_1^2-n_2^2}$ (a abertura numérica da fibra).`,
        r`**c)** Se a casca passar a ter $n_2>n_1$, teríamos $\sen\theta_c=\dfrac{n_2}{n_1}>1$: não existe ângulo crítico, e a reflexão interna total deixa de acontecer para qualquer ângulo.`,
        r`Pela Lei de Snell, $\sen\theta_t=\dfrac{n_1}{n_2}\sen\theta<\sen\theta$ sempre tem solução: o raio **sempre refrata para dentro da casca**, aproximando-se da normal (porque entra num meio mais refringente). Só uma pequena parte é refletida a cada toque na parede, e o sinal vaza rapidamente para fora do núcleo.`,
      ],
      r`a) $n_1>n_2$. b) $\sen\theta_c=\dfrac{n_2}{n_1}$, vindo de $n_1\sen\theta_c=n_2\sen90^\circ$. c) Com $n_2>n_1$ não há ângulo crítico nem reflexão total: o raio refrata para a casca, aproximando-se da normal, e a luz escapa do núcleo.`,

    ),
    q(
      r`Após um exame oftalmológico, você pinga algumas gotas de colírio em seus olhos. A córnea (parte frontal do olho) possui índice de refração $n_1=1{,}38$, enquanto o colírio possui índice $n_2=1{,}50$. Após a aplicação, seus amigos observam que seus olhos parecem avermelhados, indicando que a luz vermelha de comprimento de onda $\lambda=600\ \text{nm}$ foi reforçada na luz refletida.

a) Qual é a espessura mínima da película de colírio sobre a córnea?

b) Suponha agora que você esteja usando lentes de contato, de modo que o colírio forme uma película sobre a lente, em vez da córnea. Se o índice de refração da lente é $n_3=1{,}55$ e a espessura da película é a mesma obtida no item (a), quais comprimentos (se é que existem) de onda da luz visível serão reforçados na luz refletida? Espectro visível: $[400\ \text{nm},\,700\ \text{nm}]$.

c) Suponha agora que a espessura da película de colírio não seja uniforme, variando continuamente sobre a superfície do olho. Descreva qualitativamente em uma frase como isso afetaria o padrão de cores observado na luz refletida.`,
      [
        r`**a)** Há duas reflexões: no topo (ar, $n=1$, para colírio, $1{,}50$) e embaixo (colírio, $1{,}50$, para córnea, $1{,}38$). Reflexão indo para um meio de índice **maior** inverte a fase (meio comprimento de onda); indo para um de índice menor, não.`,
        r`Topo: $1\to1{,}50$, inverte. Embaixo: $1{,}50\to1{,}38$, não inverte. Só uma das duas inverte, então já existe meio comprimento de onda de defasagem entre elas.`,
        r`Além disso, o raio de baixo percorre $2t$ a mais dentro do colírio. Para interferência construtiva, a diferença de caminho óptico precisa compensar a meia onda: $2n_2t=\left(m+\tfrac12\right)\lambda$, com $m=0,1,2,\dots$`,
        r`Espessura mínima ($m=0$): $t=\dfrac{\lambda}{4n_2}=\dfrac{600\ \text{nm}}{4\cdot1{,}50}=100\ \text{nm}$.`,
        r`**b)** Agora embaixo do colírio está a lente, com $n_3=1{,}55>1{,}50$: a reflexão de baixo **também** inverte. As duas inversões se cancelam e a condição de reforço vira $2n_2t=m\lambda$, com $m=1,2,\dots$`,
        r`Com $t=100\ \text{nm}$: $2n_2t=2\cdot1{,}50\cdot100=300\ \text{nm}$. Então $\lambda=\dfrac{300\ \text{nm}}{m}=300,\ 150,\ \dots\ \text{nm}$, todos fora do visível.`,
        r`Nenhum comprimento de onda visível é reforçado. Pelo contrário: $2n_2t=300\ \text{nm}=\tfrac12\cdot600\ \text{nm}$ é agora a condição de interferência **destrutiva** para $600\ \text{nm}$, e o vermelho que antes aparecia é que fica apagado.`,
        r`**c)** Com espessura variando, cada região reforça um comprimento de onda diferente (o que satisfaz $2n_2t=(m+\frac12)\lambda$ naquela espessura), e aparecem faixas coloridas, como as cores de uma bolha de sabão ou de óleo na água.`,
      ],
      r`a) $t_{\text{mín}}=\dfrac{\lambda}{4n_2}=100\ \text{nm}$. b) Nenhum: com as duas reflexões invertendo a fase, o reforço exige $\lambda=300/m\ \text{nm}$, fora do visível (e $600\ \text{nm}$ passa a ser cancelado). c) Cada espessura reforça uma cor diferente, formando faixas coloridas como numa bolha de sabão.`,

    ),
  ],
};

export const f4_p1_2026_1_c: Exam = {
  slug: "p1-2026-1-c",
  title: "P1",
  semester: "2026.1",
  details: "Física 4, Primeira Prova, Versão C",
  questions: [
    q(
      r`Considere um campo elétrico expresso por: $$\vec E=10\,\hat\imath\,\sen\!\left(4\pi\times10^{-2}z-4\pi\times10^{6}t\right)\ \text{V/m}$$ onde $\hat\imath$ é o vetor unitário que representa o eixo cartesiano associado a $x$, $t$ é o tempo em segundos e $z$ a posição no eixo $\hat k$ em metros.

a) Qual é a frequência $f$, o comprimento de onda $\lambda$ e a velocidade da luz no meio?

b) Se o meio possui uma permeabilidade magnética $\mu=4\pi\times10^{-7}\ \text{H/m}$, determine sua constante dielétrica $K$.

c) Calcule o campo magnético $\vec B$ (se preferir, use o campo $\vec H$).`,
      [
        r`**a)** Comparando com a forma geral $E_0\sen(kz-\omega t)$: $k=4\pi\times10^{-2}\ \text{rad/m}$ e $\omega=4\pi\times10^{6}\ \text{rad/s}$. O sinal de menos entre os termos indica que a onda anda no sentido $+z$.`,
        r`Frequência: $f=\dfrac{\omega}{2\pi}=\dfrac{4\pi\times10^{6}}{2\pi}=2\times10^{6}\ \text{Hz}=2\ \text{MHz}$.`,
        r`Comprimento de onda: $\lambda=\dfrac{2\pi}{k}=\dfrac{2\pi}{4\pi\times10^{-2}}=50\ \text{m}$.`,
        r`Velocidade no meio: $v=\dfrac{\omega}{k}=\dfrac{4\pi\times10^{6}}{4\pi\times10^{-2}}=10^{8}\ \text{m/s}$, um terço da velocidade da luz no vácuo. Conferindo: $v=\lambda f=50\cdot2\times10^{6}=10^{8}\ \text{m/s}$.`,
        r`**b)** Num meio, $v=\dfrac{1}{\sqrt{\mu\varepsilon}}$, e no vácuo $c=\dfrac{1}{\sqrt{\mu_0\varepsilon_0}}$. Aqui $\mu=4\pi\times10^{-7}\ \text{H/m}=\mu_0$, então só a permissividade muda: $\varepsilon=K\varepsilon_0$.`,
        r`Dividindo as duas: $\dfrac{c}{v}=\sqrt{\dfrac{\mu_0 K\varepsilon_0}{\mu_0\varepsilon_0}}=\sqrt K$, logo $K=\left(\dfrac{c}{v}\right)^2=\left(\dfrac{3\times10^{8}}{10^{8}}\right)^2=9$.`,
        r`**c)** Na onda eletromagnética, $\vec B$ é perpendicular a $\vec E$ e à direção de propagação, oscila em fase com $\vec E$, e as amplitudes se relacionam por $B_0=\dfrac{E_0}{v}=\dfrac{10}{10^{8}}=10^{-7}\ \text{T}$.`,
        r`Direção: $\vec E\times\vec B$ tem que apontar para $+z$, o sentido de propagação. Como $\vec E$ está em $\hat\imath$ e $\hat\imath\times\hat\jmath=\hat k$, o campo $\vec B$ está em $+\hat\jmath$.`,
        r`Então $\vec B=10^{-7}\,\hat\jmath\,\sen\!\left(4\pi\times10^{-2}z-4\pi\times10^{6}t\right)\ \text{T}$. Em termos de $\vec H=\vec B/\mu$: $H_0=\dfrac{10^{-7}}{4\pi\times10^{-7}}=\dfrac{1}{4\pi}\approx0{,}080\ \text{A/m}$, na mesma direção $\hat\jmath$.`,
      ],
      r`a) $f=2\ \text{MHz}$, $\lambda=50\ \text{m}$, $v=10^{8}\ \text{m/s}$. b) $K=9$. c) $\vec B=10^{-7}\,\hat\jmath\,\sen(4\pi\times10^{-2}z-4\pi\times10^{6}t)\ \text{T}$, ou $\vec H=\frac{1}{4\pi}\,\hat\jmath\,\sen(\dots)\ \text{A/m}$.`,
    ),
    q(
      r`Quando a luz não polarizada incide sobre uma superfície reflexiva não metálica (como vidro ou água), a luz refletida pode tornar-se parcial ou totalmente polarizada, dependendo do ângulo de incidência. Este fenômeno é amplamente utilizado na fabricação de óculos de sol polarizados para reduzir o brilho ofuscante em superfícies horizontais.

a) Descreva o que acontece com a direção de oscilação do campo elétrico $\vec E$ da luz refletida quando ela incide exatamente no "Ângulo de Brewster" ($\theta_p$). Em qual direção o campo elétrico da luz refletida estará orientado em relação ao plano de incidência?

b) No ângulo de Brewster, o raio refletido e o raio refratado são perpendiculares entre si. Desenhe um diagrama de raios contendo o raio incidente, o raio refletido e o raio refratado com as indicações de seus respectivos ângulos e represente o vetor campo elétrico nos três raios, utilizando pontos para indicar oscilações perpendiculares ao plano de incidência e setas para oscilações contidas no plano. Após o desenho, utilize a Lei de Snell-Descartes e a relação geométrica entre os raios refletido e refratado para demonstrar a expressão $\tan\theta_p=\dfrac{n_2}{n_1}$.

c) Explique, com base na natureza da polarização, por que os óculos de sol polarizados costumam ter seus eixos de transmissão orientados verticalmente. Como essa orientação ajuda a filtrar o brilho refletido por uma estrada plana ou pela superfície de um lago?`,
      [
        r`**a)** Separe o campo da luz incidente em duas componentes: uma contida no plano de incidência e outra perpendicular a ele. No ângulo de Brewster, a componente contida no plano **não é refletida**: toda ela é transmitida.`,
        r`Por isso a luz refletida sai **totalmente polarizada**, com o campo elétrico oscilando **perpendicularmente ao plano de incidência**, ou seja, paralelo à superfície.`,
        r`**b) O diagrama:** o raio incidente chega com ângulo $\theta_p$ em relação à normal; o refletido sai com o mesmo ângulo $\theta_p$ do outro lado da normal; o refratado entra no meio 2 com ângulo $\theta_r$. Entre o refletido e o refratado há $90^\circ$.`,
        r`Campo elétrico nos raios: no **incidente**, pontos e setas (luz não polarizada tem as duas componentes). No **refletido**, só pontos (só a componente perpendicular ao plano). No **refratado**, setas e alguns pontos: recebe toda a componente do plano e parte da perpendicular, e fica parcialmente polarizado.`,
        r`**Relação geométrica:** medindo a partir da superfície, o refletido faz $90^\circ-\theta_p$ e o refratado faz $90^\circ-\theta_r$. Como os dois raios formam $90^\circ$ entre si, $(90^\circ-\theta_p)+90^\circ+(90^\circ-\theta_r)=180^\circ$, ou seja, $\theta_p+\theta_r=90^\circ$.`,
        r`**Snell-Descartes:** $n_1\sen\theta_p=n_2\sen\theta_r$. Com $\theta_r=90^\circ-\theta_p$, fica $\sen\theta_r=\cos\theta_p$.`,
        r`Então $n_1\sen\theta_p=n_2\cos\theta_p$, e dividindo por $n_1\cos\theta_p$: $\tan\theta_p=\dfrac{n_2}{n_1}$.`,
        r`**c)** O brilho vem da luz refletida numa superfície horizontal. O plano de incidência é vertical (contém o raio e a normal, que é vertical), então a luz refletida fica polarizada perpendicularmente a ele, com o campo elétrico **horizontal**.`,
        r`Um polarizador com eixo de transmissão **vertical** bloqueia exatamente essa componente horizontal. O reflexo da estrada ou do lago, quase todo polarizado na horizontal, é cortado, enquanto o resto da cena (luz não polarizada) passa pela metade e continua visível.`,
      ],
      r`a) No ângulo de Brewster, a luz refletida é totalmente polarizada, com $\vec E$ perpendicular ao plano de incidência. b) $\theta_p+\theta_r=90^\circ$ e $n_1\sen\theta_p=n_2\cos\theta_p$ dão $\tan\theta_p=n_2/n_1$. c) O reflexo em superfícies horizontais é polarizado na horizontal; o eixo vertical dos óculos bloqueia essa componente.`,
    ),
    q(
      r`Considere um experimento com duas fendas de abertura desprezível, separadas por uma distância $d$. Um anteparo está localizado a uma distância $R$, perpendicular às fendas, e as fendas são iluminadas com onda eletromagnética de comprimento de onda $\lambda$.

a) Qual é a distância, no anteparo, entre um máximo de interferência e o mínimo adjacente?

Suponha agora que o primeiro máximo de interferência ocorre em um ângulo $\theta_1$. Em seguida, o sistema é completamente imerso em um líquido transparente, sendo iluminado pela mesma luz. Nesse novo meio, o primeiro máximo ocorre em um ângulo $\theta_2$.

b) Qual é o índice de refração do líquido?

c) Qual é o comprimento de onda da luz nesse líquido?`,
      [
        r`**a)** Máximos: $d\sen\theta=m\lambda$. Mínimos: $d\sen\theta=\left(m+\tfrac12\right)\lambda$. Para ângulos pequenos, $\sen\theta\approx\tan\theta=\dfrac{y}{R}$.`,
        r`Então $y_{\text{máx}}=m\dfrac{\lambda R}{d}$ e $y_{\text{mín}}=\left(m+\tfrac12\right)\dfrac{\lambda R}{d}$. A distância entre um máximo e o mínimo vizinho é metade do espaçamento entre máximos: $\Delta y=\dfrac{\lambda R}{2d}$.`,
        r`**b)** No ar, o primeiro máximo ($m=1$) obedece $d\sen\theta_1=\lambda$.`,
        r`No líquido, a frequência é a mesma mas a luz anda mais devagar, então o comprimento de onda encurta: $\lambda_n=\dfrac{\lambda}{n}$. O primeiro máximo passa a obedecer $d\sen\theta_2=\lambda_n=\dfrac{\lambda}{n}$.`,
        r`Dividindo uma equação pela outra: $\dfrac{\sen\theta_1}{\sen\theta_2}=n$. Como $n>1$, $\theta_2<\theta_1$: as franjas ficam mais juntas dentro do líquido.`,
        r`**c)** $\lambda_n=\dfrac{\lambda}{n}=\lambda\,\dfrac{\sen\theta_2}{\sen\theta_1}$. Também dá para escrever direto da condição de máximo no líquido: $\lambda_n=d\sen\theta_2$.`,
      ],
      r`a) $\Delta y=\dfrac{\lambda R}{2d}$. b) $n=\dfrac{\sen\theta_1}{\sen\theta_2}$. c) $\lambda_n=\lambda\dfrac{\sen\theta_2}{\sen\theta_1}=d\sen\theta_2$.`,
    ),
  ],
};
