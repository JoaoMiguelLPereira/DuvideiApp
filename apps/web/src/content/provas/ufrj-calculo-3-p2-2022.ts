import type { Exam, ExamQuestion } from "./types";

/**
 * Segundas provas de Cálculo III da UFRJ de 2022 (2022.1 e 2022.2). Os
 * enunciados são os das provas; as resoluções são nossas, bem detalhadas:
 * cada passo diz o que fazer e por quê. Ainda sem os PDFs oficiais publicados.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const c3_p2_2022_2: Exam = {
  slug: "p2-2022-2",
  title: "P2",
  semester: "2022.2",
  details: "Cálculo 3, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Use o Teorema de Stokes para calcular a integral $\int_CF\cdot dr$ do campo vetorial $F(x,y,z)=(yz,\ 2xz,\ xy)$, onde $C$ é a curva dada pela interseção do cilindro $x^2+y^2=16$ com o plano $z=5$, orientada no sentido anti-horário quando visto de cima.`,
      [
        r`**A curva.** É o círculo de raio $4$ na altura $z=5$. A superfície mais simples com essa borda é o **disco** $x^2+y^2\le16$ no plano $z=5$. Anti-horário visto de cima pede normal **para cima** ($\hat k$), pela regra da mão direita.`,
        r`**Rotacional.** $\nabla\times F=\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)=(x-2x,\ y-y,\ 2z-z)=(-x,\ 0,\ z)$.`,
        r`**Só a componente $z$ importa.** No disco, $\hat n=\hat k$, então $(\nabla\times F)\cdot\hat n=z=5$ (constante no disco!).`,
        r`**Stokes:** $\oint_CF\cdot dr=\iint_D5\,dA=5\cdot\pi\cdot4^2=80\pi$.`,
      ],
      r`$80\pi$`,
    ),
    q(
      "Questão 2",
      r`Seja $S$ o pedaço do cone $z=\sqrt{x^2+y^2}$ acima do plano $z=0$ e embaixo do plano $z=1$. Calcule $I=\iint_S\left(x^2+y^2\right)dS$.`,
      [
        r`**Elemento de área no cone.** $z=\sqrt{x^2+y^2}$ tem $z_x=\frac xr$ e $z_y=\frac yr$, então $\sqrt{1+z_x^2+z_y^2}=\sqrt2$: $dS=\sqrt2\,dA$. (Vale para todo cone de $45^\circ$: a área "inclinada" é $\sqrt2$ vezes a sombra.)`,
        r`**A sombra.** $0\le z\le1$ com $z=r$ é o disco $r\le1$.`,
        r`**Em polares:** $I=\displaystyle\int_0^{2\pi}\int_0^1r^2\cdot\sqrt2\cdot r\,dr\,d\theta=\sqrt2\cdot2\pi\cdot\frac14=\frac{\sqrt2\,\pi}2\approx2{,}22$.`,
      ],
      r`$\dfrac{\sqrt2\,\pi}{2}$`,
    ),
    q(
      "Questão 3",
      r`Seja $f(x,y)=xy$ a função definida no disco unitário $D=\left\{(x,y)\in\mathbb R^2;\ x^2+y^2\le1\right\}$ e seja $S$ o gráfico da função $f$. Ache a área de $S$.`,
      [
        r`**Área de um gráfico.** $\text{Área}=\iint_D\sqrt{1+f_x^2+f_y^2}\,dA$. Aqui $f_x=y$ e $f_y=x$, então o integrando é $\sqrt{1+x^2+y^2}$.`,
        r`**Polares** (o integrando e o disco só dependem de $r$): $\displaystyle\int_0^{2\pi}\int_0^1\sqrt{1+r^2}\,r\,dr\,d\theta$.`,
        r`**Substituição** $u=1+r^2$, $du=2r\,dr$: $\displaystyle\int_0^1\sqrt{1+r^2}\,r\,dr=\frac13\left[(1+r^2)^{3/2}\right]_0^1=\frac{2\sqrt2-1}3$.`,
        r`**Área:** $\dfrac{2\pi}3\left(2\sqrt2-1\right)\approx3{,}83$. Um pouco maior que a do disco ($\pi\approx3{,}14$), como esperado para uma "sela" suave.`,
      ],
      r`$\dfrac{2\pi}{3}\left(2\sqrt2-1\right)$`,
    ),
    q(
      "Questão 4",
      r`Calcule a integral $\int_CF\cdot dr$ onde $F(x,y,z)=\left(2xyz^3+ye^{xy},\ x^2z^3+xe^{xy},\ 3x^2yz^2+\cos z\right)$ e $C$ é a curva parametrizada por $r(t)=\left(\cos^3t,\ \sin^5t,\ t\right)$, com $0\le t\le\frac\pi2$.`,
      [
        r`**Teste: é gradiente?** Os termos lembram derivadas de $x^2yz^3$ e $e^{xy}$. Chute $\varphi=x^2yz^3+e^{xy}+\sin z$.`,
        r`**Conferindo:** $\varphi_x=2xyz^3+ye^{xy}$ ✓; $\varphi_y=x^2z^3+xe^{xy}$ ✓; $\varphi_z=3x^2yz^2+\cos z$ ✓. Logo $F=\nabla\varphi$: só importam as pontas.`,
        r`**Pontas.** $r(0)=(1,0,0)$ e $r\left(\frac\pi2\right)=\left(0,1,\frac\pi2\right)$.`,
        r`**Valor:** $\varphi\left(0,1,\frac\pi2\right)=0+e^0+\sin\frac\pi2=2$ e $\varphi(1,0,0)=0+e^0+0=1$. Integral: $2-1=1$.`,
        r`**Moral.** Parametrizar com $\cos^3t$ e $\sin^5t$ seria um pesadelo. Sempre teste se o campo é conservativo antes!`,
      ],
      r`$1$`,
    ),
    q(
      "Questão 5",
      r`Seja $U=\left(x^2+y^2+z^2\right)\cdot(x,\ y,\ z)$. Calcule $$\iint_SU\cdot n\,dS$$ onde $S$ está orientado positivamente e é formado pelo hemisfério superior da esfera de raio $1$ e pelo disco unitário centrado na origem no plano $z=0$: $$S=\left\{(x,y,z)\mid x^2+y^2+z^2=1,\ z\ge0\right\}\cup\left\{(x,y,z)\mid x^2+y^2\le1,\ z=0\right\}$$`,
      [
        r`**Superfície fechada.** Hemisfério + disco = a fronteira inteira da meia bola $B$. "Orientada positivamente" = normal **para fora**. É o cenário do **Teorema de Gauss**.`,
        r`**Divergente.** $\frac{\partial}{\partial x}\left(\rho^2x\right)=\rho^2+2x^2$, e o mesmo em $y$ e $z$. Somando: $3\rho^2+2\left(x^2+y^2+z^2\right)=5\rho^2$.`,
        r`**Gauss em esféricas:** $\displaystyle\iiint_B5\rho^2\,dV=5\int_0^{2\pi}\int_0^{\pi/2}\int_0^1\rho^4\sin\varphi\,d\rho\,d\varphi\,d\theta=5\cdot2\pi\cdot1\cdot\frac15=2\pi$.`,
        r`**Conferência direta.** No hemisfério, $\rho=1$ e $n=(x,y,z)$, então $U\cdot n=\rho^2\cdot\rho^2=1$: o fluxo é a área, $2\pi$. No disco, $n=-\hat k$ e $U\cdot n=-\rho^2z=0$ (pois $z=0$). Total $2\pi$ ✓.`,
      ],
      r`$2\pi$`,
    ),
  ],
};

export const c3_p2_2022_1: Exam = {
  slug: "p2-2022-1",
  title: "P2",
  semester: "2022.1",
  details: "Cálculo 3, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Seja $S$ o pedaço do cone $z=\sqrt{x^2+y^2}$ acima do cilindro $z^2+x^2=1$ e embaixo do cilindro $z^2+y^2=4$. Calcule a área da superfície $S$.`,
      [
        r`**No cone, área $=\sqrt2\times$ sombra.** $dS=\sqrt2\,dA$ (como em todo cone $z=\sqrt{x^2+y^2}$). Basta achar a projeção no plano $xy$.`,
        r`**Traduzindo os cilindros.** No cone, $z^2=x^2+y^2$. "Acima" de $z^2+x^2=1$ significa $z^2+x^2\ge1\Rightarrow2x^2+y^2\ge1$: **fora** da elipse $\frac{x^2}{1/2}+y^2=1$. "Embaixo" de $z^2+y^2=4$ significa $x^2+2y^2\le4\Rightarrow\frac{x^2}4+\frac{y^2}2\le1$: **dentro** dessa elipse.`,
        r`**Uma elipse dentro da outra?** A pequena tem semieixos $\frac1{\sqrt2}$ e $1$; a grande, $2$ e $\sqrt2$. Nos pontos da pequena, $x^2+2y^2\le2<4$: ela está toda dentro da grande ✓. A sombra é um "anel elíptico".`,
        r`**Áreas das elipses** (área $=\pi ab$): grande, $\pi\cdot2\cdot\sqrt2=2\sqrt2\,\pi$; pequena, $\pi\cdot\frac1{\sqrt2}\cdot1=\frac{\pi}{\sqrt2}$. Sombra: $2\sqrt2\,\pi-\frac{\sqrt2}2\pi=\frac{3\sqrt2}2\pi$.`,
        r`**Área de $S$:** $\sqrt2\cdot\frac{3\sqrt2}2\pi=3\pi$.`,
      ],
      r`$3\pi$`,
    ),
    q(
      "Questão 2",
      r`Considere o campo vetorial $F(x,y)=(x-2)\mathbf i+y\,\mathbf j+z\,\mathbf k$. Calcule a integral $\int_\sigma F\cdot n\,ds$ onde o campo $F$ é definido e $\sigma$ é a superfície composta pelo cilindro $(x-2)^2+y^2=4$, cortado por cima pelo plano $z=\frac12(x+4)+6$, e completada por baixo pelo paraboloide $z=(x-2)^2+y^2$, formando desta maneira um "copo", com fundo parabólico e a parte lateral cilíndrica, deixando aberta a parte de cima. Sendo $n$ apontando para fora do "copo".`,
      [
        r`**Estratégia.** O "copo" é aberto em cima. Feche-o com a **tampa** $T$ (o pedaço do plano dentro do cilindro). Gauss dá o fluxo total para fora; depois tiramos o fluxo da tampa: $\text{fluxo}_\sigma=\iiint\nabla\cdot F\,dV-\text{fluxo}_T$.`,
        r`**Mudando a origem.** Tudo gira em torno de $x=2$. Use $u=x-2$: o cilindro vira $u^2+y^2=4$ (disco $D$ de raio $2$), o fundo $z=u^2+y^2=r^2$, a tampa $z=\frac{u+6}2+6=\frac u2+9$, e $F=(u,\ y,\ z)$.`,
        r`**Divergente:** $1+1+1=3$. **Volume do copo:** $\iint_D\left[\left(\frac u2+9\right)-r^2\right]dA$. O termo $\frac u2$ integra a zero no disco (simetria); $\iint9\,dA=36\pi$; $\iint r^2dA=2\pi\cdot\frac{2^4}4=8\pi$. Volume $=28\pi$, e $\iiint3\,dV=84\pi$.`,
        r`**Conferindo que a tampa fica acima do fundo.** Na borda $r=2$, o fundo está em $z=4$ e a tampa em $z\ge9-1=8$ ✓.`,
        r`**Fluxo pela tampa** (normal para cima, para fora do copo). Para $z=g(u,y)$: $d\vec S=(-g_u,-g_y,1)\,dA=\left(-\frac12,0,1\right)dA$. Então $F\cdot d\vec S=\left(-\frac u2+z\right)dA=\left(-\frac u2+\frac u2+9\right)dA=9\,dA$. Fluxo: $9\cdot4\pi=36\pi$.`,
        r`**Isolando:** $\text{fluxo}_\sigma=84\pi-36\pi=48\pi$.`,
      ],
      r`$48\pi$`,
    ),
    q(
      "Questão 3",
      r`Calcule a integral de linha do campo vetorial $\int_CF\,dr$, onde $C$ é a interseção da esfera $x^2+y^2+z^2=1$ com o cilindro $x^2+y^2=y$, parametrizada por $r(t)=\left(\cos t\sin t,\ (\sin t)^2,\ \cos t\right)$, $-\frac\pi2\le t\le\frac\pi2$, e $F$ é o campo vetorial: $$F(x,y,z)=\left(-\frac{z}{x^2+y^2+z^2},\ \ln\left(1+e^{y^2}\right),\ \frac{x}{x^2+y^2+z^2}\right)$$`,
      [
        r`**A curva é fechada.** $r\left(-\frac\pi2\right)=r\left(\frac\pi2\right)=(0,1,0)$. (É a "curva de Viviani".)`,
        r`**Limpando o campo na curva.** Sobre a esfera, $x^2+y^2+z^2=1$, então ao longo de $C$ o campo é $(-z,\ \ln(1+e^{y^2}),\ x)$. A integral de linha só enxerga os valores **sobre** a curva.`,
        r`**O termo assustador some.** $\ln\left(1+e^{y^2}\right)dy$ é a derivada de uma função só de $y$ (um gradiente). Numa curva **fechada**, integra a zero. Sobra $\oint(-z\,dx+x\,dz)$.`,
        r`**Derivadas da parametrização.** $x=\frac12\sin2t\Rightarrow dx=\cos2t\,dt$; $z=\cos t\Rightarrow dz=-\sin t\,dt$.`,
        r`**Montando:** $-z\,dx+x\,dz=-\cos t\cos2t\,dt-\cos t\sin^2t\,dt=-\cos t\left(\cos2t+\sin^2t\right)dt=-\cos t\cdot\cos^2t\,dt=-\cos^3t\,dt$ (usando $\cos2t=\cos^2t-\sin^2t$).`,
        r`**Integral:** $-\displaystyle\int_{-\pi/2}^{\pi/2}\cos^3t\,dt=-\left[\sin t-\frac{\sin^3t}3\right]_{-\pi/2}^{\pi/2}=-\left(\frac23+\frac23\right)=-\frac43$.`,
        r`**Com Stokes** (outro caminho): o campo limpo $(-z,\ \ln(1+e^{y^2}),\ x)$ tem rotacional $(0,-2,0)$ e não tem singularidades, então a integral é $-2$ vezes a "área projetada" da curva no plano $xz$, com o sinal da orientação. O resultado é o mesmo, $-\frac43$.`,
      ],
      r`$-\dfrac{4}{3}$`,
    ),
    q(
      "Questão 4",
      r`Calcule o trabalho realizado pela força $F(x,y,z)=\left(5e^{x^2}+y^2z,\ 2xyz,\ xy^2+\cos(z^2)\right)$, para deslocar uma partícula ao longo da curva $\gamma$ parametrizada por $r(t)=\left((1+\sin t)\sin t,\ t,\ (1+\sin t)\cos t\right)$ com $t\in[0,2\pi]$.`,
      [
        r`**Separando o campo.** $F=\nabla\left(xy^2z\right)+\left(5e^{x^2},\ 0,\ \cos(z^2)\right)$. Confira: $\nabla(xy^2z)=(y^2z,\ 2xyz,\ xy^2)$.`,
        r`**O resto também é gradiente.** $5e^{x^2}$ só depende de $x$ e está na componente $x$; $\cos(z^2)$ só depende de $z$ e está na componente $z$. São gradientes de $G(x)=\int5e^{x^2}dx$ e $H(z)=\int\cos(z^2)dz$, que **não precisamos escrever** (não têm forma elementar).`,
        r`**Potencial:** $\varphi=xy^2z+G(x)+H(z)$. O trabalho é $\varphi(\text{fim})-\varphi(\text{início})$.`,
        r`**Pontas.** $r(0)=(0,\ 0,\ 1)$ e $r(2\pi)=(0,\ 2\pi,\ 1)$. As duas têm $x=0$ e $z=1$.`,
        r`**Resultado.** $xy^2z=0$ nas duas pontas (pois $x=0$), e $G(x)$ e $H(z)$ têm o mesmo valor no início e no fim. Trabalho $=0$.`,
      ],
      r`$0$`,
    ),
  ],
};
