import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2025.1 de Física IV da UFRJ. Os enunciados são os da prova; as
 * resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const f4_p1_2025_1: Exam = {
  slug: "p1-2025-1",
  title: "P1",
  semester: "2025.1",
  details: "Física 4, Primeira Prova",
  questions: [
    q(
      r`Uma onda eletromagnética harmônica plana possui uma amplitude de campo elétrico dada por $E_0=300\ \text{V/m}$, um comprimento de onda $\lambda=300\ \text{nm}$ e se propaga no vácuo no sentido positivo de $x$. Qual opção corresponde a uma possível expressão para o campo magnético, considerando que o vetor campo elétrico dessa onda está disposto ao longo do eixo $z$?`,
      [
        r`**Amplitude:** no vácuo, $B_0=\dfrac{E_0}{c}=\dfrac{300}{3\times10^{8}}=10^{-6}\ \text{T}=1\ \mu\text{T}$. Isso já elimina (B) e (C), com $300\ \mu\text{T}$.`,
        r`**Número de onda e frequência:** $k=\dfrac{2\pi}{\lambda}=\dfrac{2\pi}{300\times10^{-9}}\ \text{rad/m}$ e $f=\dfrac{c}{\lambda}=\dfrac{3\times10^{8}}{3\times10^{-7}}=10^{15}\ \text{Hz}$, então $\omega=2\pi\times10^{15}\ \text{rad/s}$.`,
        r`**Sentido:** propagação em $+x$ pede a fase $kx-\omega t$. A (D) tem $kx+\omega t$ (andaria em $-x$) e ainda usa $150\ \text{nm}$. Descartada.`,
        r`**Direção:** $\vec B$ tem que ser perpendicular a $\vec E$ (eixo $z$) e à propagação ($x$), logo está no eixo $y$. Sobra a (A).`,
        r`Ela é possível: com $\vec B=+1\ \mu\text{T}\,\hat y\cos(\dots)$, para $\vec E\times\vec B$ apontar em $+\hat x$ o campo elétrico deve ser $\vec E=-300\,\hat z\cos(\dots)\ \text{V/m}$, pois $(-\hat z)\times\hat y=\hat x$. O enunciado só diz que $\vec E$ está ao longo do eixo $z$, então esse sentido é permitido.`,
      ],
      r`(A) $\vec B=1\ \mu\text{T}\,\hat y\cos\!\left(\frac{2\pi}{300\times10^{-9}}x-2\pi\times10^{15}t\right)$`,
      {
        options: [
          r`$\vec B(x,y)=1\ \mu\text{T}\,\hat y\cos\!\left(\left(\frac{2\pi}{300\times10^{-9}}\ \frac{\text{rad}}{\text{m}}\right)x-\left(2\pi\times10^{15}\ \frac{\text{rad}}{\text{s}}\right)t\right)$`,
          r`$\vec B(x,y)=300\ \mu\text{T}\,\hat z\cos\!\left(\left(\frac{2\pi}{300\times10^{-9}}\ \frac{\text{rad}}{\text{m}}\right)x-\left(2\pi\times10^{15}\ \frac{\text{rad}}{\text{s}}\right)t\right)$`,
          r`$\vec B(x,y)=300\ \mu\text{T}\,\hat z\cos\!\left(\left(\frac{2\pi}{300\times10^{-9}}\ \frac{\text{rad}}{\text{m}}\right)x+\left(2\pi\times10^{14}\ \frac{\text{rad}}{\text{s}}\right)t\right)$`,
          r`$\vec B(x,y)=1\ \mu\text{T}\,\hat y\cos\!\left(\left(\frac{2\pi}{150\times10^{-9}}\ \frac{\text{rad}}{\text{m}}\right)x+\left(2\pi\times10^{15}\ \frac{\text{rad}}{\text{s}}\right)t\right)$`,
        ],
      },
    ),
    q(
      r`Em uma experiência com duas fendas idênticas de $0{,}25\ \mu\text{m}$ de largura e com espaçamento de $8{,}00\ \mu\text{m}$ entre elas, um padrão de intensidade é observado em um anteparo colocado a uma distância de $5{,}00\ \text{m}$ das fendas. Quantas franjas brilhantes são observadas dentro do máximo central da difração?`,
      [
        r`O máximo central de difração vai até o primeiro mínimo de difração, $a\sen\theta=\lambda$. Os máximos de interferência ficam em $d\sen\theta=m\lambda$.`,
        r`No primeiro mínimo de difração, $m=\dfrac{d}{a}=\dfrac{8{,}00}{0{,}25}=32$. O máximo $m=\pm32$ coincide com o mínimo e não aparece.`,
        r`Ficam dentro do máximo central os máximos $m=-31,\dots,0,\dots,31$: são $2\cdot31+1=63$ franjas brilhantes. A distância de $5\ \text{m}$ até o anteparo não interfere na contagem.`,
      ],
      r`(C) $63$`,
      { options: ["$42$", "$21$", "$63$", "$74$", "$85$"] },
    ),
    q(
      r`Qual das expressões abaixo pode corresponder ao campo magnético de uma onda eletromagnética polarizada na direção $\hat x$ e que se propaga na direção e sentido de $-\hat y$?`,
      [
        r`**Sentido de propagação:** uma onda andando em $-y$ tem fase $ky+\omega t$. Isso deixa só (A) e (B); (C) e (D) andam em $+y$, e (E) e (F) andam ao longo de $x$.`,
        r`**Direção do campo magnético:** a polarização de uma onda é a direção do campo **elétrico**, aqui $\hat x$. O campo magnético tem que ser perpendicular a $\vec E$ ($\hat x$) e à propagação ($\hat y$), então fica no eixo $z$. Isso elimina a (B), que tem $\vec B$ paralelo a $\vec E$.`,
        r`(A) é possível: com $\vec B=-B_0\hat z\cos(ky+\omega t)$, o campo elétrico $\vec E=-E_0\hat x\cos(ky+\omega t)$ dá $\vec E\times\vec B\propto(-\hat x)\times(-\hat z)=\hat x\times\hat z=-\hat y$, o sentido de propagação. ✓`,
      ],
      r`(A) $-B_0\hat z\cos(ky+\omega t)$`,
      {
        options: [
          r`$-B_0\hat z\cos(ky+\omega t)$`,
          r`$B_0\hat x\cos(ky+\omega t)$`,
          r`$B_0\hat x\cos(ky-\omega t)$`,
          r`$B_0\hat z\cos(ky-\omega t)$`,
          r`$-B_0\hat y\cos(kx-\omega t)$`,
          r`$-B_0\hat y\cos(kx+\omega t)$`,
        ],
      },
    ),
    q(
      r`Em um experimento de dupla fenda de Young com separação $d$ entre as fendas iluminadas com uma luz monocromática com comprimento de onda $\lambda$, desprezando os efeitos de difração, mede-se que o número total de franjas brilhantes no anteparo de observação, excluindo-se a franja central, é $N$. Considere a situação de uma nova dupla fenda com distância entre fendas $d/2$ sendo iluminada pela mesma luz monocromática. O número total de franjas brilhantes no anteparo de observação nesta nova configuração é:`,
      [
        r`Franjas brilhantes: $d\sen\theta=m\lambda$. Como $|\sen\theta|<1$, só existem as ordens com $|m|<\dfrac{d}{\lambda}$.`,
        r`Sem contar a central, há uma franja de cada lado para cada ordem: $N\approx2\cdot\dfrac{d}{\lambda}$ (a parte inteira de $d/\lambda$, dos dois lados).`,
        r`Com separação $d/2$: o número de ordens cai pela metade, $N'\approx2\cdot\dfrac{d/2}{\lambda}=\dfrac{N}{2}$. As franjas ficam mais espaçadas ($\sen\theta=m\lambda/(d/2)$ dobra), então cabem metade delas até $90^\circ$.`,
      ],
      r`(B) $\dfrac{N}{2}$`,
      {
        options: [
          "$N$",
          r`$\dfrac{N}{2}$`,
          "$2N$",
          "Não há mais interferência",
          "$2N/d$",
        ],
      },
    ),
    q(
      r`Um cubo possui $27\ \text{m}^3$ de volume. Em uma das faces, o cubo é coberto por um material escuro ideal, enquanto a face oposta à anterior é feita de um espelho ideal. Ilumina-se, totalmente, cada uma dessas duas faces do cubo com luz de $100\ \text{W/m}^2$ de intensidade. O módulo da força resultante sentida pelo cubo é:`,
      [
        r`Aresta: $\sqrt[3]{27}=3\ \text{m}$, então cada face tem área $A=9\ \text{m}^2$.`,
        r`Pressão de radiação com incidência normal: numa superfície que **absorve** tudo, $p=\dfrac{I}{c}$; num **espelho** ideal, o momento da luz se inverte e $p=\dfrac{2I}{c}$.`,
        r`Face escura: $F_1=\dfrac{IA}{c}=\dfrac{100\cdot9}{3\times10^{8}}=3\times10^{-6}\ \text{N}=3\ \mu\text{N}$. Face espelhada: $F_2=\dfrac{2IA}{c}=6\ \mu\text{N}$.`,
        r`As faces são opostas e cada luz empurra a sua face para dentro do cubo, então as forças têm sentidos contrários: $F=F_2-F_1=6-3=3\ \mu\text{N}$, apontando da face espelhada para a escura.`,
      ],
      r`(E) $3\ \mu\text{N}$`,
      {
        options: [
          r`$1{,}5\ \mu\text{N}$`,
          r`$0\ \mu\text{N}$`,
          r`$9\ \mu\text{N}$`,
          r`$1\ \mu\text{N}$`,
          r`$3\ \mu\text{N}$`,
        ],
      },
    ),
    q(
      r`Um dado feixe monocromático não polarizado parte de um meio com índice de refração $n_i$ em direção a outro meio, com índice de refração $n_r$. Observa-se que o feixe refletido é linearmente polarizado e o ângulo do feixe refratado com a normal é $60^\circ$. A razão entre os índices de refração $\dfrac{n_r}{n_i}$ vale:`,
      [
        r`Feixe refletido linearmente polarizado: a luz incide no ângulo de Brewster $\theta_p$. Nesse ângulo, o refletido e o refratado são perpendiculares, ou seja, $\theta_p+\theta_{\text{refratado}}=90^\circ$.`,
        r`Com o refratado a $60^\circ$: $\theta_p=90^\circ-60^\circ=30^\circ$.`,
        r`Ângulo de Brewster: $\tan\theta_p=\dfrac{n_r}{n_i}$, então $\dfrac{n_r}{n_i}=\tan30^\circ=\dfrac{\sqrt3}{3}$.`,
        r`Conferindo com Snell: $n_i\sen30^\circ=n_r\sen60^\circ$ dá $\dfrac{n_r}{n_i}=\dfrac{1/2}{\sqrt3/2}=\dfrac{1}{\sqrt3}=\dfrac{\sqrt3}{3}$. ✓ (A luz vai para um meio menos refringente: $n_r<n_i$.)`,
      ],
      r`(D) $\dfrac{\sqrt3}{3}$`,
      {
        options: [
          r`$\sqrt3$`,
          r`$\dfrac{1}{2}$`,
          "$2$",
          r`$\dfrac{\sqrt3}{3}$`,
          r`$\dfrac{2\sqrt3}{3}$`,
        ],
      },
    ),
    q(
      r`Um feixe de luz não polarizada, com intensidade $I_0$, incide sobre um conjunto de dois polarizadores lineares, com eixos de polarização perpendiculares. Qual alternativa corresponde à intensidade da luz que sai do arranjo de polarizadores neste caso e quando um terceiro polarizador é colocado entre o primeiro e o segundo, com eixo de polarização a $45^\circ$ com respeito do primeiro?`,
      [
        r`Primeiro polarizador: a luz não polarizada sai com metade da intensidade, $I_1=\dfrac{I_0}{2}$, polarizada ao longo do eixo 1.`,
        r`**Só dois polarizadores**, a $90^\circ$: pela Lei de Malus, $I=I_1\cos^2 90^\circ=0$.`,
        r`**Com o terceiro no meio**, a $45^\circ$: $I_2=\dfrac{I_0}{2}\cos^2 45^\circ=\dfrac{I_0}{4}$, e o último está a $45^\circ$ do filtro do meio: $I=\dfrac{I_0}{4}\cos^2 45^\circ=\dfrac{I_0}{8}$.`,
      ],
      r`(A) $0$ e $\dfrac{I_0}{8}$`,
      {
        options: [
          r`$0$ e $\dfrac{I_0}{8}$`,
          r`$I_0$ e $\dfrac{I_0}{2}$`,
          r`$\dfrac{I_0}{2}$ e $\dfrac{I_0}{8}$`,
          r`$\dfrac{I_0}{2}$ e $\dfrac{I_0}{4}$`,
          r`$\dfrac{I_0}{2}$ e $0$`,
        ],
      },
    ),
  ],
};
