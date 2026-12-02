import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2024.2 de Física IV da UFRJ (Versão A). Os enunciados são os da
 * prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

/** Pontos lidos do gráfico da questão 9: (1/d em mm⁻¹, Δy em mm). */
const FRINGES: [number, number][] = [
  [1.0, 0.5],
  [1.25, 0.7],
  [1.67, 1.0],
  [2.5, 1.3],
  [3.33, 1.7],
  [5.0, 2.7],
  [6.67, 3.5],
  [10.0, 5.5],
];

export const f4_p1_2024_2_a: Exam = {
  slug: "p1-2024-2-a",
  title: "P1",
  semester: "2024.2",
  details: "Física 4, Primeira Prova, Versão A",
  questions: [
    q(
      r`Uma onda eletromagnética harmônica plana possui uma amplitude de campo magnético dada por $B_0=1{,}0\ \mu\text{T}$, um comprimento de onda $\lambda=300\ \text{nm}$ e se propaga no vácuo no sentido positivo de $x$. Qual opção corresponde a uma possível expressão para o campo elétrico, considerando que o vetor campo magnético dessa onda está disposto ao longo do eixo $y$?`,
      [
        r`**Amplitude:** no vácuo, $E_0=cB_0=3\times10^{8}\cdot1{,}0\times10^{-6}=300\ \text{V/m}$. Isso elimina (A) e (D), com $1\ \text{V/m}$.`,
        r`**Frequência:** $f=\dfrac{c}{\lambda}=\dfrac{3\times10^{8}}{3\times10^{-7}}=10^{15}\ \text{Hz}$, então $\omega=2\pi\times10^{15}\ \text{rad/s}$. A (C) usa $10^{14}$ e ainda tem $kx+\omega t$, que andaria em $-x$. Descartada.`,
        r`**Direção:** $\vec E$ tem que ser perpendicular a $\vec B$ (eixo $y$) e à propagação ($x$): fica no eixo $z$. Sobra a (B), com $k=\dfrac{2\pi}{300\times10^{-9}}\ \text{rad/m}$ e fase $kx-\omega t$ (sentido $+x$). ✓`,
        r`Ela é possível: com $\vec E=+300\,\hat z\cos(\dots)$, o produto $\vec E\times\vec B$ aponta para $+\hat x$ se $\vec B=-1\ \mu\text{T}\,\hat y\cos(\dots)$, pois $\hat z\times(-\hat y)=\hat x$. O enunciado só diz que $\vec B$ está ao longo do eixo $y$.`,
      ],
      r`(B) $\vec E=300\ \tfrac{\text{V}}{\text{m}}\,\hat z\cos\!\left(\frac{2\pi}{300\times10^{-9}}x-2\pi\times10^{15}t\right)$`,
      {
        options: [
          r`$\vec E(x,t)=1\ \frac{\text{V}}{\text{m}}\,\hat x\cos\!\left(\left(\frac{2\pi}{300\times10^{-9}}\ \frac{\text{rad}}{\text{m}}\right)x-\left(2\pi\times10^{14}\ \frac{\text{rad}}{\text{s}}\right)t\right)$`,
          r`$\vec E(x,t)=300\ \frac{\text{V}}{\text{m}}\,\hat z\cos\!\left(\left(\frac{2\pi}{300\times10^{-9}}\ \frac{\text{rad}}{\text{m}}\right)x-\left(2\pi\times10^{15}\ \frac{\text{rad}}{\text{s}}\right)t\right)$`,
          r`$\vec E(x,t)=300\ \frac{\text{V}}{\text{m}}\,\hat z\cos\!\left(\left(\frac{2\pi}{300\times10^{-9}}\ \frac{\text{rad}}{\text{m}}\right)x+\left(2\pi\times10^{14}\ \frac{\text{rad}}{\text{s}}\right)t\right)$`,
          r`$\vec E(x,t)=1\ \frac{\text{V}}{\text{m}}\,\hat x\cos\!\left(\left(\frac{2\pi}{150\times10^{-9}}\ \frac{\text{rad}}{\text{m}}\right)x+\left(2\pi\times10^{15}\ \frac{\text{rad}}{\text{s}}\right)t\right)$`,
        ],
      },
    ),
    q(
      r`Um feixe de luz entra num tubo sólido feito de plástico com índice de refração $n=\dfrac{5}{3}$. A luz propaga paralelamente à superfície superior do tubo, como mostrado na figura abaixo. Você deseja cortar a face $AB$ de tal forma que a luz seja totalmente refletida dentro do tubo após o primeiro contato com ela. Qual é o maior valor de $\theta$ para o tubo colocado em água ($n_a=\tfrac43$)?

(Na figura, o tubo é horizontal e faz uma curva para baixo. A face $AB$ é o corte diagonal no canto, e $\theta$ é o ângulo, no ponto $A$, entre a face $AB$ e a superfície superior do tubo.)`,
      [
        r`**Ângulo de incidência na face:** a face $AB$ faz ângulo $\theta$ com a horizontal, então a normal a ela faz ângulo $\theta$ com a vertical. O raio é horizontal, logo chega na face com ângulo de incidência $\varphi=90^\circ-\theta$.`,
        r`**Reflexão total:** acontece se $\varphi\ge\theta_c$, com $\sen\theta_c=\dfrac{n_a}{n}=\dfrac{4/3}{5/3}=\dfrac45=0{,}8$, ou seja, $\theta_c\approx53{,}1^\circ$.`,
        r`Então $90^\circ-\theta\ge53{,}1^\circ$, isto é, $\theta\le36{,}9^\circ$. O maior valor é $\theta_{\text{máx}}=90^\circ-\theta_c\approx36{,}9^\circ$, que está entre $30^\circ$ e $45^\circ$.`,
        r`Comparação: no ar, $\sen\theta_c=\dfrac35$, $\theta_c\approx36{,}9^\circ$ e $\theta_{\text{máx}}\approx53{,}1^\circ$. A água em volta "rouba" luz com mais facilidade, então o corte precisa ser mais inclinado.`,
      ],
      r`(B) $30^\circ<\theta\le45^\circ$ ($\theta_{\text{máx}}=90^\circ-\arcsen\tfrac45\approx36{,}9^\circ$)`,
      {
        options: [
          r`$\theta<30^\circ$`,
          r`$30^\circ<\theta\le45^\circ$`,
          r`$45^\circ<\theta\le60^\circ$`,
          r`$\theta>60^\circ$`,
        ],
      },
    ),
    q(
      r`Uma fonte de luz coerente e monocromática de comprimento de onda $\lambda$ é utilizada num experimento cuja montagem está esquematizada na figura abaixo. A distância entre o plano das fendas e o anteparo é $L$. Luz incide normalmente sobre o anteparo, que possui duas fendas $F_1$ e $F_2$, com a mesma abertura (desprezível) e separadas por uma distância $d$. A distância $d$ é tal que os primeiros máximos laterais de interferência se localizam sobre as fendas $F_3$ e $F_4$ do segundo anteparo. Elas possuem a mesma abertura das fendas do anteparo $A$, mas estão separadas por uma distância $2d$. Qual opção corresponde à diferença de fase $\phi$ (em radianos) entre as ondas provenientes de $F_1$ e $F_2$ quando atingem as fendas $F_3$ e $F_4$ e ao valor da separação $d$?

(Na figura, $F_3$ fica a uma distância $d$ acima do eixo central e $F_4$ a uma distância $d$ abaixo, no anteparo que está a uma distância $L$ das fendas $F_1$ e $F_2$.)`,
      [
        r`**Fase:** num máximo de interferência de ordem $m$, a diferença de caminho é $m\lambda$ e a diferença de fase é $\phi=2\pi m$. Os primeiros máximos laterais têm $m=\pm1$, então $\phi=2\pi$ (em módulo) tanto em $F_3$ quanto em $F_4$.`,
        r`**Separação:** com ângulos pequenos, o primeiro máximo lateral fica em $y_1=\dfrac{\lambda L}{d}$, medido a partir do centro.`,
        r`$F_3$ e $F_4$ estão a $2d$ uma da outra, simétricas, ou seja, a $y=d$ do centro. Impondo $y_1=d$: $\dfrac{\lambda L}{d}=d$, logo $d^2=\lambda L$ e $d=\sqrt{\lambda L}$.`,
      ],
      r`(A) $\phi=2\pi$ e $d=\sqrt{\lambda L}$`,
      {
        options: [
          r`$\phi=2\pi$ e $d=\sqrt{\lambda L}$`,
          r`$\phi=1{,}5\pi$ e $d=\sqrt{2\lambda L}$`,
          r`$\phi=2\pi$ e $d=\sqrt{2\lambda L}$`,
          r`$\phi=6\pi$ e $d=\sqrt{4\lambda L}$`,
          r`$\phi=6\pi$ e $d=\sqrt{\lambda L}$`,
        ],
      },
    ),
    q(
      r`A figura abaixo mostra uma camada superior de índice de refração $n_1=1{,}5$ e espessura $t$, depositada sobre uma camada espessa de índice de refração $n_2=3$. O sistema está imerso em ar $n_0=1$. Luz monocromática com comprimento de onda $\lambda_0=600\ \text{nm}$ incide sobre a camada de espessura $t$ com um ângulo de incidência $\theta_0$ pequeno. Qual valor corresponde à mínima espessura $t$ da camada superior para que ela funcione como uma camada anti-reflexo (mínima reflexão) para este comprimento de onda em incidência normal?

(Na figura, o raio 1 é refletido no topo da camada $n_1$ e o raio 4 é o que atravessa a camada, reflete na interface com $n_2$ e volta ao ar.)`,
      [
        r`Duas reflexões: no topo ($n_0=1\to n_1=1{,}5$) e embaixo ($n_1=1{,}5\to n_2=3$). As duas vão para um meio de índice **maior**, então as duas invertem a fase. As inversões se cancelam.`,
        r`Sobra só a diferença de caminho dentro da camada, $2n_1t$ (incidência quase normal). Para reflexão mínima (interferência destrutiva): $2n_1t=\left(m+\tfrac12\right)\lambda_0$.`,
        r`Mínima espessura ($m=0$): $t=\dfrac{\lambda_0}{4n_1}=\dfrac{600\ \text{nm}}{4\cdot1{,}5}=100\ \text{nm}$. É a famosa camada de "um quarto de onda".`,
      ],
      r`(A) $t=100\ \text{nm}$`,
      {
        options: [
          r`$t=100\ \text{nm}$`,
          r`$t=150\ \text{nm}$`,
          r`$t=200\ \text{nm}$`,
          r`$t=50\ \text{nm}$`,
        ],
      },
    ),
    q(
      r`As micro-ondas num forno de micro-ondas têm um comprimento de onda $\lambda=10\ \text{cm}$. Qual deve ser o tamanho $L$ mínimo do forno para que contenha no padrão de ondas estacionárias cinco planos antinodais do campo elétrico ao longo de seu comprimento?`,
      [
        r`As paredes metálicas são nós do campo elétrico. Nós e antinós se alternam, com antinós vizinhos separados por $\lambda/2$.`,
        r`Com nós nas duas paredes, $n$ antinós cabem quando $L=n\dfrac{\lambda}{2}$. Para $n=5$: $L=5\cdot\dfrac{10\ \text{cm}}{2}=25\ \text{cm}$, que está no intervalo de $20$ a $30\ \text{cm}$.`,
      ],
      r`(B) $20\ \text{cm}\le L<30\ \text{cm}$ ($L=25\ \text{cm}$)`,
      {
        options: [
          r`$10\ \text{cm}\le L<20\ \text{cm}$`,
          r`$20\ \text{cm}\le L<30\ \text{cm}$`,
          r`$30\ \text{cm}\le L<40\ \text{cm}$`,
          r`$40\ \text{cm}\le L<50\ \text{cm}$`,
          r`$L\ge50\ \text{cm}$`,
        ],
      },
    ),
    q(
      r`Podemos modelar razoavelmente bem o bulbo de uma lâmpada incandescente por uma esfera de diâmetro $d$. Tipicamente, apenas $5\%$ da energia vai para produção da luz visível, o restante vai para a região não visível do infravermelho. Podemos dizer sobre a amplitude do campo elétrico $E_0$ de uma onda harmônica com a mesma intensidade da luz visível produzida na superfície do bulbo de uma lâmpada incandescente que:`,
      [
        r`A potência visível $0{,}05P$ sai pela superfície da esfera, de área $4\pi\left(\dfrac d2\right)^2=\pi d^2$. Intensidade na superfície: $I=\dfrac{0{,}05P}{\pi d^2}$, proporcional a $\dfrac{1}{d^2}$.`,
        r`Para uma onda harmônica, $I=\dfrac12c\varepsilon_0E_0^2$, então $E_0=\sqrt{\dfrac{2I}{c\varepsilon_0}}$, proporcional a $\sqrt I$.`,
        r`$E_0\propto\sqrt{\dfrac{1}{d^2}}=\dfrac1d$.`,
      ],
      r`(C) É proporcional a $1/d$`,
      {
        options: [
          "É proporcional a $d$",
          "É proporcional a $d^2$",
          "É proporcional a $1/d$",
          "É proporcional a $1/d^2$",
          "Não é proporcional a $d$",
        ],
      },
    ),
    q(
      r`Considere a luz solar que atravessa a janela de uma casa. Tanto a parte da frente quanto a parte de trás da janela é revestida por películas polarizadoras. A intensidade da radiação solar (não polarizada) que chega na janela é $I$. Qual deve ser o ângulo entre os eixos de polarização das películas para que a intensidade da luz solar no interior da casa seja de $I/4$?`,
      [
        r`Primeira película: a luz solar não polarizada sai com metade da intensidade, $\dfrac I2$, polarizada no eixo dessa película.`,
        r`Segunda película, a um ângulo $\theta$ da primeira (Lei de Malus): $I_{\text{final}}=\dfrac I2\cos^2\theta$.`,
        r`Impondo $\dfrac I2\cos^2\theta=\dfrac I4$: $\cos^2\theta=\dfrac12$, então $\cos\theta=\dfrac{\sqrt2}{2}$ e $\theta=45^\circ$.`,
      ],
      r`(B) $45^\circ$`,
      { options: ["$0^\\circ$", "$45^\\circ$", "$30^\\circ$", "$60^\\circ$", "$90^\\circ$"] },
    ),
    q(
      r`O campo elétrico de uma onda eletromagnética que se propaga no vácuo é dado por $$\vec E(x,y,z,t)=\left(7{,}0\ \tfrac{\text{V}}{\text{m}}\right)\cos\!\left(\frac{\pi}{50\cdot10^{-9}}(z+ct)\right)\hat x$$ Em função dos dados do enunciado e das constantes fundamentais dadas no formulário, determine:

a) A direção e o sentido de propagação da onda eletromagnética.

b) A frequência da onda eletromagnética.

c) O vetor campo magnético $\vec B(x,y,z,t)$ da onda eletromagnética.

d) O vetor de Poynting associado a esta onda eletromagnética.`,
      [
        r`**a)** O campo depende de $z+ct$: um ponto de fase constante tem $z=-ct+\text{const}$, ou seja, anda para $z$ **menor**. A onda se propaga na direção $z$, no sentido **negativo** ($-\hat z$).`,
        r`**b)** O número de onda é $k=\dfrac{\pi}{50\times10^{-9}}=\dfrac{2\pi}{100\times10^{-9}}\ \text{rad/m}$, então $\lambda=100\ \text{nm}$. Frequência: $f=\dfrac{c}{\lambda}=\dfrac{3\times10^{8}}{10^{-7}}=3\times10^{15}\ \text{Hz}$.`,
        r`**c)** Amplitude: $B_0=\dfrac{E_0}{c}=\dfrac{7{,}0}{3\times10^{8}}\approx2{,}3\times10^{-8}\ \text{T}$. $\vec B$ é perpendicular a $\vec E$ ($\hat x$) e à propagação ($z$), então está no eixo $y$.`,
        r`Sentido: $\vec E\times\vec B$ tem que apontar para $-\hat z$. Como $\hat x\times\hat y=\hat z$, precisamos de $\hat x\times(-\hat y)=-\hat z$. Logo $\vec B=-\dfrac{7{,}0}{3\times10^{8}}\cos\!\left(\dfrac{\pi}{50\times10^{-9}}(z+ct)\right)\hat y\ \text{T}\approx-2{,}3\times10^{-8}\cos(\dots)\,\hat y\ \text{T}$.`,
        r`**d)** $\vec S=\dfrac{1}{\mu_0}\vec E\times\vec B=\dfrac{E_0B_0}{\mu_0}\cos^2(\dots)\,\hat x\times(-\hat y)=-\dfrac{E_0^2}{\mu_0c}\cos^2(\dots)\,\hat z$.`,
        r`Valor: $\dfrac{E_0^2}{\mu_0c}=\dfrac{49}{4\pi\times10^{-7}\cdot3\times10^{8}}=\dfrac{49}{377}\approx0{,}13\ \text{W/m}^2$. Então $\vec S\approx-0{,}13\cos^2\!\left(\dfrac{\pi}{50\times10^{-9}}(z+ct)\right)\hat z\ \text{W/m}^2$, com média no tempo de cerca de $0{,}065\ \text{W/m}^2$.`,
      ],
      r`a) Direção $z$, sentido $-\hat z$. b) $f=3\times10^{15}\ \text{Hz}$ ($\lambda=100\ \text{nm}$). c) $\vec B\approx-2{,}3\times10^{-8}\cos\!\left(\frac{\pi}{50\times10^{-9}}(z+ct)\right)\hat y\ \text{T}$. d) $\vec S\approx-0{,}13\cos^2(\dots)\,\hat z\ \text{W/m}^2$.`,

    ),
    q(
      r`Em seu trabalho numa empresa de ótica, você é encarregado de determinar o comprimento de onda $\lambda$ da luz produzida por um laser. Para isso, você passa a luz do laser por duas fendas finas separadas por uma distância $d$. Você observa o padrão de interferência num anteparo distante $0{,}900\ \text{m}$ das fendas e mede a separação $\Delta y$ entre franjas claras adjacentes na porção do padrão próxima ao centro do anteparo. Usando um microscópio, você mede também $d$. Mas ambos $\Delta y$ e $d$ são pequenos e difíceis de medir precisamente, então você repete os experimentos para diferentes pares de fendas, cada um com um diferente valor de $d$. Seus resultados são mostrados na figura abaixo, onde você graficou $\Delta y$ como função de $1/d$. A linha no gráfico corresponde à melhor reta que se ajusta aos resultados. Considere aproximação de pequenos ângulos: $\sen\theta\approx\theta$.

a) Explique porque os resultados experimentais graficados como na figura podem ser representados por uma reta.

b) Use a figura para determinar o comprimento de onda $\lambda$ do laser.`,
      [
        r`**a)** Franjas claras: $d\sen\theta=m\lambda$. Com ângulos pequenos, $\sen\theta\approx\tan\theta=\dfrac{y}{D}$, com $D=0{,}900\ \text{m}$. Então $y_m=m\dfrac{\lambda D}{d}$, e franjas vizinhas ficam a $\Delta y=\dfrac{\lambda D}{d}$.`,
        r`Escrevendo $\Delta y=(\lambda D)\cdot\dfrac1d$: com $\lambda$ e $D$ fixos, $\Delta y$ é proporcional a $\dfrac1d$. No gráfico de $\Delta y$ contra $\dfrac1d$, os pontos ficam numa reta que passa pela origem, com inclinação $\lambda D$.`,
        r`**b)** Inclinação da reta, usando um ponto bem afastado: em $\dfrac1d=10{,}0\ \text{mm}^{-1}$, $\Delta y\approx5{,}4\ \text{mm}$. Então $\text{inclinação}\approx\dfrac{5{,}4\ \text{mm}}{10{,}0\ \text{mm}^{-1}}=0{,}54\ \text{mm}^2=0{,}54\times10^{-6}\ \text{m}^2$.`,
        r`$\lambda=\dfrac{\text{inclinação}}{D}=\dfrac{0{,}54\times10^{-6}\ \text{m}^2}{0{,}900\ \text{m}}=6{,}0\times10^{-7}\ \text{m}\approx600\ \text{nm}$ (luz laranja-avermelhada). Como é leitura de gráfico, valores entre uns $580$ e $610\ \text{nm}$ são aceitáveis.`,
      ],
      r`a) $\Delta y=\lambda D\cdot\dfrac1d$: com $\lambda$ e $D$ fixos, $\Delta y$ é proporcional a $1/d$, uma reta pela origem de inclinação $\lambda D$. b) Inclinação $\approx0{,}54\ \text{mm}^2$, então $\lambda\approx\dfrac{0{,}54\times10^{-6}}{0{,}900}\approx6{,}0\times10^{-7}\ \text{m}=600\ \text{nm}$.`,
      {

        statementPlot: {
          alt: "Gráfico de Δy em milímetros contra 1/d em mm⁻¹: oito pontos experimentais entre 1/d = 1 e 10, quase alinhados numa reta que passa perto da origem e chega a cerca de 5,4 mm em 1/d = 10.",
          caption: "Δy (mm) em função de 1/d (mm⁻¹), com a melhor reta",
          x: [0, 12],
          y: [0, 6],
          curves: [{ f: (x) => 0.54 * x, label: "melhor reta", color: 2 }],
          points: FRINGES.map(([x, y]) => ({ x, y })),
          hideLegend: true,
        },
      },
    ),
  ],
};
