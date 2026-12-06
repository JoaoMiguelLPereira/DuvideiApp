import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2024.1 de Física III da UFRJ (questões 1.1 a 1.6 e 2.1). Os
 * enunciados são os da prova; as resoluções são nossas. As figuras foram
 * redesenhadas a partir da prova.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

const between = (from: number, to: number, f: (x: number) => number) => (x: number) =>
  x >= from && x <= to ? f(x) : NaN;

// 1.3: V(x) em unidades de kq/(1 m), com x em metros.
const v13 = (x: number) => {
  const d1 = Math.abs(x);
  const d2 = Math.abs(x - 2);
  return d1 < 0.05 || d2 < 0.05 ? NaN : 1 / d1 - 4 / d2;
};

// 2.1: E em unidades de σ0/ε0 e V em unidades de σ0D/ε0, com z em unidades de D.
const e21 = (z: number) => (z <= 1 ? Math.exp(-z) : Math.exp(-1));
const v21 = (z: number) => (z <= 1 ? Math.exp(-z) - Math.exp(-1) : -Math.exp(-1) * (z - 1));

export const f3_p1_2024_1: Exam = {
  slug: "p1-2024-1",
  title: "P1",
  semester: "2024.1",
  details: "Física 3, Primeira Prova (questões 1.1 a 1.6 e 2.1)",
  questions: [
    q(
      "Questão 1.1",
      r`Temos dois anéis circulares, finos, paralelos, 1 e 2, com eixo comum $x$ e densidades lineares constantes. O primeiro anel tem seu centro em $x=0$, raio $a/2$ e carga $Q$. O segundo anel tem seu centro em $x=2a$ e carga $8Q$. Qual deve ser o raio do segundo anel para que o campo elétrico resultante no ponto médio entre os anéis seja nulo?`,
      [
        r`**Campo de um anel no eixo.** Para um anel de carga $q$ e raio $R$, a uma distância $d$ do centro ao longo do eixo: $E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q\,d}{\left(d^2+R^2\right)^{3/2}}$, apontando para longe do anel (se $q>0$).`,
        r`**No ponto médio, $x=a$.** Os dois anéis estão à distância $d=a$. Os dois são positivos, então os campos apontam em sentidos opostos e podem se cancelar se tiverem o mesmo módulo.`,
        r`**Anel 1** ($R_1=a/2$): $E_1=\dfrac{1}{4\pi\varepsilon_0}\dfrac{Qa}{\left(a^2+a^2/4\right)^{3/2}}=\dfrac{1}{4\pi\varepsilon_0}\dfrac{Qa}{\left(5a^2/4\right)^{3/2}}$.`,
        r`**Anel 2** (raio $R_2$): $E_2=\dfrac{1}{4\pi\varepsilon_0}\dfrac{8Qa}{\left(a^2+R_2^2\right)^{3/2}}$.`,
        r`**Igualando:** $\left(a^2+R_2^2\right)^{3/2}=8\left(\dfrac{5a^2}{4}\right)^{3/2}=\left(4\cdot\dfrac{5a^2}{4}\right)^{3/2}=\left(5a^2\right)^{3/2}$ (porque $8=4^{3/2}$). Logo $a^2+R_2^2=5a^2$ e $R_2=2a$.`,
      ],
      r`(F) $R_2=2a$`,
      { options: [r`$8a$`, r`$a$`, r`$a/2$`, r`$4a$`, r`$a/4$`, r`$2a$`] },
    ),
    q(
      "Questão 1.2",
      r`Considere um cilindro isolante e infinito, de raio $R$, uniformemente carregado. Sabendo que o campo elétrico produzido por este cilindro em um ponto a uma distância $s_0<R$ do eixo tem módulo igual a $E_0$, a que distância fora do cilindro o campo elétrico terá o mesmo módulo $E_0$?`,
      [
        r`**Gauss com cilindro coaxial** de raio $s$ e altura $h$, com densidade $\rho$: $E\cdot2\pi sh=\dfrac{Q_{\text{int}}}{\varepsilon_0}$.`,
        r`**Dentro** ($s<R$): $Q_{\text{int}}=\rho\pi s^2h$, então $E=\dfrac{\rho s}{2\varepsilon_0}$. Em $s_0$: $E_0=\dfrac{\rho s_0}{2\varepsilon_0}$.`,
        r`**Fora** ($s>R$): $Q_{\text{int}}=\rho\pi R^2h$, então $E=\dfrac{\rho R^2}{2\varepsilon_0s}$.`,
        r`**Igualando a $E_0$:** $\dfrac{\rho R^2}{2\varepsilon_0s}=\dfrac{\rho s_0}{2\varepsilon_0}\Rightarrow s=\dfrac{R^2}{s_0}$. Como $s_0<R$, de fato $s>R$: o ponto está fora.`,
      ],
      r`(D) $s=\dfrac{R^2}{s_0}$`,
      {
        options: [
          r`$\dfrac{s_0^2}{R}$`,
          r`$\sqrt{\dfrac{s_0^3}{R}}$`,
          r`$\sqrt{\dfrac{R^3}{s_0}}$`,
          r`$\dfrac{R^2}{s_0}$`,
          r`$2s_0$`,
          r`$2R$`,
          "Não existe um ponto fora do cilindro onde o campo tem este módulo, pois ele sempre deve cair com a distância até o eixo",
        ],
      },
    ),
    q(
      "Questão 1.3",
      r`Considere duas partículas carregadas posicionadas ao longo do eixo X: uma com carga $q$ ($q>0$), localizada na origem, e a outra $-4q$, situada em $(2\,m,0)$. O potencial elétrico resultante, $V$, é ilustrado, como função da coordenada $x$, na figura. Utilizando os pontos destacados no gráfico, determine os valores de $a$ e $b$. Note que $V_{\text{min}}$ indica o menor valor assumido pelo potencial na região $x<0$.`,
      [
        r`**Potencial para $x<0$.** Chamando $u=-x>0$ (distância até a origem), a distância até a outra carga é $2+u$: $V=kq\left(\dfrac1u-\dfrac{4}{2+u}\right)$.`,
        r`**Zero, $(b,0)$:** $\dfrac1u=\dfrac{4}{2+u}\Rightarrow2+u=4u\Rightarrow u=\dfrac23$. Logo $b=-\dfrac23\,m$.`,
        r`**Mínimo, $(a,V_{\text{min}})$:** $\dfrac{dV}{du}=kq\left(-\dfrac{1}{u^2}+\dfrac{4}{(2+u)^2}\right)=0\Rightarrow(2+u)^2=4u^2\Rightarrow2+u=2u\Rightarrow u=2$. Logo $a=-2\,m$, com $V_{\text{min}}=kq\left(\dfrac12-1\right)=-\dfrac{kq}{2\,m}$.`,
        r`Faz sentido: perto da origem domina $+q$ ($V\to+\infty$); longe, domina $-4q$ ($V<0$, tendendo a zero por baixo). No meio, $V$ cruza o zero e passa por um mínimo.`,
      ],
      r`(B) $a=-2\,m$ e $b=-\dfrac23\,m$`,
      {
        statementPlot: {
          alt: "Gráfico de V contra x, com q na origem e −4q em x = 2. Para x < 0, V vem de zero por baixo, passa por um mínimo no ponto (a, Vmin), sobe, cruza o zero no ponto (b, 0) e vai a +∞ perto da origem. Entre 0 e 2 desce de +∞ a −∞; para x > 2 sobe de −∞ em direção a zero.",
          caption: "V(x) em unidades de kq/(1 m), com x em metros",
          x: [-5, 4],
          y: [-3, 3],
          curves: [{ f: between(-5, 4, v13), label: "V(x)", color: 1 }],
          points: [
            { x: -2, y: v13(-2), label: "(a, V_min)" },
            { x: -2 / 3, y: 0, label: "(b, 0)" },
            { x: 0, y: 0, label: "q" },
            { x: 2, y: 0, label: "−4q" },
          ],
          guides: [{ x: 2 }],
        },
        options: [
          r`$-1\,m,\ -\tfrac12\,m$`,
          r`$-2\,m,\ -\tfrac23\,m$`,
          r`$-\tfrac52\,m,\ -\tfrac23\,m$`,
          r`$-4\,m,\ -\tfrac23\,m$`,
          r`$-\tfrac52\,m,\ -2\,m$`,
          r`$-2\,m,\ -\tfrac12\,m$`,
        ],
      },
    ),
    q(
      "Questão 1.4",
      r`Considere um próton que, inicialmente em repouso, está localizado na origem $(0,0)$ de um sistema de coordenadas cartesianas $XY$. O próton está sob a influência de um campo elétrico, cujo potencial é descrito por $V(y)=-ae^{by}$, onde $a$ e $b$ são constantes positivas. Determine a velocidade do próton ao atingir a posição $(0,d)$, com $d>0$. A massa do próton é denotada por $m$ e sua carga por $q$.`,
      [
        r`**Conservação de energia.** Só a força elétrica trabalha: $\dfrac12mv^2-0=q\left[V(0)-V(d)\right]$.`,
        r`**Diferença de potencial.** $V(0)=-a$ e $V(d)=-ae^{bd}$, então $V(0)-V(d)=a\left(e^{bd}-1\right)>0$. O próton (positivo) vai para onde o potencial é menor, como deve.`,
        r`**Velocidade.** $v=\sqrt{\dfrac{2qa}{m}\left(e^{bd}-1\right)}$.`,
      ],
      r`(C) $v=\sqrt{\dfrac{2qa}{m}\left(e^{bd}-1\right)}$`,
      {
        options: [
          r`$\sqrt{\dfrac{2qa}{m}\left(e^{bd}+e\right)}$`,
          r`$\sqrt{\dfrac{2qa}{m}\left(e^{bd}-e^{-bd}\right)}$`,
          r`$\sqrt{\dfrac{2qa}{m}\left(e^{bd}-1\right)}$`,
          r`$\sqrt{\dfrac{qa}{m}\left(e^{bd}+1\right)}$`,
          r`$\sqrt{\dfrac{2qa}{m}\left(1-e^{-bd}\right)}$`,
          r`$\sqrt{\dfrac{2qa}{m}\left(e^{bd}-e\right)}$`,
        ],
      },
    ),
    q(
      "Questão 1.5",
      r`Considere um bastão fino, rígido, isolante, neutro, disposto no eixo X, entre $x=0$ e $x=2L>0$. Fixo em sua extremidade $x=0$, ele possui uma partícula de carga $q$, ao passo que, também fixo na sua outra extremidade $x=2L$, há uma partícula de carga $Q$. Além disso, no ponto $x=3L$, há uma partícula de carga $2Q$. Qual deve ser o valor de $q$ para que tal bastão seja atraído pela partícula em $x=3L$? Suponha que $Q<0$.`,
      [
        r`**Força em cada ponta** (com $k=\tfrac{1}{4\pi\varepsilon_0}$; o sinal indica o sentido em $x$). Em $Q$, à distância $L$ de $2Q$: $F_{Q}=-k\dfrac{Q\cdot2Q}{L^2}=-\dfrac{2kQ^2}{L^2}$. Como $Q$ e $2Q$ têm o mesmo sinal, é repulsão: aponta para $-x$, para longe de $3L$.`,
        r`Em $q$, à distância $3L$: $F_q=-k\dfrac{q\cdot2Q}{9L^2}=-\dfrac{2kqQ}{9L^2}$ (positiva, ou seja, para $+x$, se $q$ e $Q$ tiverem sinais opostos).`,
        r`**Força no bastão.** $F=F_Q+F_q=-\dfrac{2kQ}{L^2}\left(Q+\dfrac q9\right)$. Ser atraído por $2Q$ é ter $F>0$ (para $+x$).`,
        r`Como $Q<0$, o fator $-\dfrac{2kQ}{L^2}$ é positivo. Então precisa $Q+\dfrac q9>0$, ou seja, $q>-9Q$. (Como $-9Q>0$, a carga $q$ tem que ser positiva e grande o bastante para vencer a repulsão da ponta mais próxima.)`,
      ],
      r`(E) $q>-9Q$`,
      {
        options: [
          r`$q>-3Q/2$`,
          r`$q<0$`,
          r`$q<-9Q$`,
          r`$q<9Q$`,
          r`$q>-9Q$`,
          r`$q<-3Q/2$`,
          "Não existe tal valor, pois a partícula e a extremidade do bastão mais próxima dela possuem cargas de mesmo sinal",
        ],
      },
    ),
    q(
      "Questão 1.6",
      r`Um objeto condutor possui duas cavidades. No interior de uma dessas cavidades, há uma partícula de carga $q>0$, enquanto no interior da outra cavidade há uma partícula de carga $-2q$. Na região externa ao objeto, há ainda uma terceira partícula de carga $2q$. Supondo que o sistema se encontra em equilíbrio eletrostático e que o objeto condutor possui uma carga total igual a $q$, podemos afirmar que a carga total distribuída sobre a superfície externa vale:`,
      [
        r`**Paredes das cavidades.** Uma gaussiana dentro do metal envolvendo cada cavidade tem $\vec E=\vec0$, então a carga dentro dela é zero. A parede da cavidade com $q$ fica com $-q$; a da cavidade com $-2q$ fica com $+2q$.`,
        r`**Superfície externa.** A carga do condutor ($q$) é a soma das três superfícies: $q=-q+2q+Q_{\text{ext}}$, logo $Q_{\text{ext}}=0$.`,
        r`A partícula de fora ($2q$) não muda esse total: ela só redistribui a carga da superfície externa (induz regiões positivas e negativas que somam zero).`,
      ],
      r`(A) $0$`,
      { options: [r`$0$`, r`$q$`, r`$-q$`, r`$2q$`, r`$-2q$`, r`$3q$`, r`$-3q$`] },
    ),
    q(
      "Questão 2.1",
      r`Uma chapa plana, infinita, em $z=0$, possui uma densidade superficial de carga $\sigma_0=\text{constante}>0$. Na região $-\infty<z<0$ temos um material condutor em equilíbrio eletrostático; na região $0\le z\le D$ temos uma lâmina isolante com densidade volumar de carga dada por $\rho(z)=-\left(\dfrac{\sigma_0}{D}\right)\exp\left(-\dfrac zD\right)$ e, finalmente, na região $D<z<\infty$ temos vácuo.

1. Determine a carga total $Q(z)$ dentro de um cilindro fechado, com eixo na direção $Z$ e bases circulares de área $A$, situadas nos planos $z$ e $-z$, nos dois seguintes casos: (i) $0<z<D$, e (ii) $D<z<\infty$.

2. Usando a lei de Gauss, e detalhando todas as suposições e passagens, determine o campo elétrico $E(z)$ como função de $z$ para as duas situações apresentadas no item anterior.

3. Faça um gráfico $E_z\times z$ para $0<z<2D$. Seja detalhista com os valores nos pontos mais relevantes.

4. Obtenha o potencial $V(z)$ como função de $z$ para as duas situações apresentadas no segundo item. Suponha que o valor $V_D$ do potencial na superfície em $z=D$ seja nulo.

5. Faça um gráfico $V\times z$ para $0<z<2D$. Novamente, seja detalhista com os valores nos pontos mais relevantes.`,
      [
        r`**1) Carga no cilindro.** A metade de baixo ($-z<z'<0$) fica dentro do condutor, sem carga volumar. Entram a chapa (área $A$) e a lâmina de $0$ até $z$ (ou até $D$). (i) $0<z<D$: $Q(z)=\sigma_0A+A\displaystyle\int_0^z-\dfrac{\sigma_0}{D}e^{-z'/D}dz'=\sigma_0A-\sigma_0A\left(1-e^{-z/D}\right)=\sigma_0A\,e^{-z/D}$.`,
        r`(ii) $z>D$: a lâmina inteira está dentro, $Q=\sigma_0A\,e^{-1}=\dfrac{\sigma_0A}{e}$.`,
        r`**2) Suposições.** O sistema é plano e infinito: invariante por translações em $x$ e $y$, então $\vec E=E_z(z)\hat z$. Na lateral do cilindro, $\vec E$ é tangente e não há fluxo. Na base de baixo, dentro do condutor, $\vec E=\vec0$. Só a base de cima contribui: $\Phi=E_z(z)A$.`,
        r`**2) Gauss.** $E_z(z)A=\dfrac{Q(z)}{\varepsilon_0}$. (i) $0<z<D$: $E_z=\dfrac{\sigma_0}{\varepsilon_0}e^{-z/D}$. (ii) $z>D$: $E_z=\dfrac{\sigma_0}{e\,\varepsilon_0}$, constante, como o de um plano.`,
        r`**3) Gráfico de $E_z$** (em unidades de $\sigma_0/\varepsilon_0$): começa em $1$ em $z=0^+$, decai exponencialmente (concavidade para cima) até $e^{-1}\approx0{,}37$ em $z=D$ e fica constante em $0{,}37$ até $2D$. É contínuo em $z=D$ (não há carga superficial ali).`,
        r`**4) Potencial com $V(D)=0$.** $V(z)=V(D)-\displaystyle\int_D^zE_z\,dz'$. (i) $0<z<D$: $V(z)=\int_z^D\dfrac{\sigma_0}{\varepsilon_0}e^{-z'/D}dz'=\dfrac{\sigma_0D}{\varepsilon_0}\left(e^{-z/D}-e^{-1}\right)$.`,
        r`(ii) $z>D$: $V(z)=-\dfrac{\sigma_0}{e\,\varepsilon_0}(z-D)$, uma reta decrescente.`,
        r`**5) Gráfico de $V$** (em unidades de $\sigma_0D/\varepsilon_0$): $V(0)=1-e^{-1}\approx0{,}63$ (é também o potencial do condutor inteiro); desce com concavidade para cima até $0$ em $z=D$; depois segue em linha reta com inclinação $-e^{-1}$, chegando a $V(2D)=-e^{-1}\approx-0{,}37$. A inclinação é contínua em $D$, porque o campo é contínuo.`,
      ],
      r`1) $Q=\sigma_0Ae^{-z/D}$ ($0<z<D$) e $Q=\sigma_0A/e$ ($z>D$). 2) $E_z=\dfrac{\sigma_0}{\varepsilon_0}e^{-z/D}$ e $E_z=\dfrac{\sigma_0}{e\varepsilon_0}$. 3) De $\sigma_0/\varepsilon_0$ caindo até $0{,}37\,\sigma_0/\varepsilon_0$ em $D$, depois constante. 4) $V=\dfrac{\sigma_0D}{\varepsilon_0}(e^{-z/D}-e^{-1})$ e $V=-\dfrac{\sigma_0}{e\varepsilon_0}(z-D)$. 5) De $0{,}63$ em $0$ a $0$ em $D$ e $-0{,}37$ em $2D$ (unidades de $\sigma_0D/\varepsilon_0$).`,
      {
        solutionPlot: {
          alt: "Dois gráficos no mesmo eixo, de z = 0 a 2D. E (azul): começa em 1, cai exponencialmente até 0,37 em z = D e fica constante. V (laranja): começa em 0,63, cai em curva até 0 em z = D e depois desce em reta até −0,37 em 2D.",
          caption: "E_z em unidades de σ₀/ε₀ e V em unidades de σ₀D/ε₀, com z em unidades de D",
          x: [0, 2.05],
          y: [-0.5, 1.1],
          curves: [
            { f: between(0, 2, e21), label: "E_z", color: 1 },
            { f: between(0, 2, v21), label: "V", color: 2 },
          ],
          points: [
            { x: 0, y: 1 },
            { x: 1, y: Math.exp(-1), label: "D" },
            { x: 0, y: 1 - Math.exp(-1) },
            { x: 2, y: -Math.exp(-1), label: "2D" },
          ],
          guides: [{ x: 1 }],
        },
      },
    ),
  ],
};
