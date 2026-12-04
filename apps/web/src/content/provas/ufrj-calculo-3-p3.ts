import type { Exam, ExamQuestion } from "./types";

/**
 * Terceiras provas de Cálculo III da UFRJ (superfícies parametrizadas, fluxo e
 * Gauss). Os enunciados são os das provas; as resoluções são nossas, bem
 * detalhadas: cada passo diz o que fazer e por quê. Ainda sem os PDFs oficiais.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const c3_p3_2024_2: Exam = {
  slug: "p3-2024-2",
  title: "P3",
  semester: "2024.2",
  details: "Cálculo 3, Terceira Prova",
  questions: [
    q(
      "Questão 1",
      r`Seja $S$ a porção do paraboloide circular $z=4-\left(\frac{x^2+y^2}{2}\right)$ compreendida entre os cones simples $z=\sqrt{x^2+y^2}$ e $z=\frac72\sqrt{x^2+y^2}$. Dê uma parametrização para $S$, um campo normal $\vec N$ que advém de tal parametrização e, em seguida, calcule a área de $S$. (Lembre-se que a área de $S$ é dada por $\iint_S1\,ds$.)`,
      [
        r`**Onde o paraboloide corta cada cone.** Em polares, o paraboloide é $z=4-\frac{r^2}2$. Com $z=r$: $r^2+2r-8=0$, então $r=2$. Com $z=\frac72r$: $r^2+7r-8=0$, então $r=1$. Entre os cones (confira em $r=1{,}5$: $z\approx2{,}9$, que fica entre $1{,}5$ e $5{,}25$) temos $1\le r\le2$.`,
        r`**Parametrização.** $\varphi(r,\theta)=\left(r\cos\theta,\ r\sin\theta,\ 4-\frac{r^2}2\right)$, com $1\le r\le2$ e $0\le\theta\le2\pi$.`,
        r`**Vetores tangentes.** $\varphi_r=(\cos\theta,\ \sin\theta,\ -r)$ e $\varphi_\theta=(-r\sin\theta,\ r\cos\theta,\ 0)$.`,
        r`**Normal:** $\vec N=\varphi_r\times\varphi_\theta=\left(r^2\cos\theta,\ r^2\sin\theta,\ r\right)$. (Ela aponta para cima e para fora, como esperado num paraboloide virado para baixo.)`,
        r`**Módulo:** $|\vec N|=\sqrt{r^4+r^2}=r\sqrt{r^2+1}$. É ele que faz o papel do "$dS$": $dS=|\vec N|\,dr\,d\theta$.`,
        r`**Área:** $\displaystyle\int_0^{2\pi}\int_1^2r\sqrt{1+r^2}\,dr\,d\theta=2\pi\cdot\frac13\left[(1+r^2)^{3/2}\right]_1^2=\frac{2\pi}3\left(5\sqrt5-2\sqrt2\right)\approx17{,}5$.`,
      ],
      r`$\varphi(r,\theta)=\left(r\cos\theta,r\sin\theta,4-\frac{r^2}2\right)$, $1\le r\le2$; $\vec N=(r^2\cos\theta,r^2\sin\theta,r)$; Área $=\dfrac{2\pi}{3}\left(5\sqrt5-2\sqrt2\right)$.`,
    ),
    q(
      "Questão 2",
      r`Sabendo que $S$ é a porção da esfera $x^2+y^2+z^2=16$ que não se encontra no interior do cilindro circular $x^2+y^2=4$, dê uma parametrização para $S$ e um campo normal $\vec N$ que advém de tal parametrização, depois calcule $\iint_Sz^2\,ds$.`,
      [
        r`**Parametrização esférica** (raio 4): $\varphi(\phi,\theta)=(4\sin\phi\cos\theta,\ 4\sin\phi\sin\theta,\ 4\cos\phi)$.`,
        r`**Normal.** $\vec N=\varphi_\phi\times\varphi_\theta=16\sin\phi\,(\sin\phi\cos\theta,\ \sin\phi\sin\theta,\ \cos\phi)$: radial, para fora, com $|\vec N|=16\sin\phi$.`,
        r`**Fora do cilindro.** $x^2+y^2=16\sin^2\phi\ge4\iff\sin\phi\ge\frac12\iff\frac\pi6\le\phi\le\frac{5\pi}6$. É a "faixa" do meio da esfera, sem as duas calotas.`,
        r`**Integral:** $\displaystyle\iint_Sz^2\,ds=\int_0^{2\pi}\int_{\pi/6}^{5\pi/6}16\cos^2\phi\cdot16\sin\phi\,d\phi\,d\theta=512\pi\left[-\frac{\cos^3\phi}3\right]_{\pi/6}^{5\pi/6}$.`,
        r`**Valores.** $\cos\frac\pi6=\frac{\sqrt3}2$, então $\cos^3=\frac{3\sqrt3}8$; em $\frac{5\pi}6$ é o oposto. O colchete vale $\frac23\cdot\frac{3\sqrt3}8=\frac{\sqrt3}4$. Resultado: $512\pi\cdot\frac{\sqrt3}4=128\sqrt3\,\pi\approx696{,}5$.`,
      ],
      r`$\varphi=(4\sin\phi\cos\theta,4\sin\phi\sin\theta,4\cos\phi)$, $\frac\pi6\le\phi\le\frac{5\pi}6$; $\vec N=16\sin\phi\,(\sin\phi\cos\theta,\sin\phi\sin\theta,\cos\phi)$; $\iint_Sz^2\,ds=128\sqrt3\,\pi$.`,
    ),
    q(
      "Questão 3",
      r`Seja $S$ a superfície de revolução gerada pela rotação da curva $C:\ z=-4+x,\ y=0$, com $0\le x\le6$, em torno do eixo $z$, orientada por campo normal unitário $\vec n$ com terceira componente positiva. Dê uma parametrização para $S$ e um campo normal $\vec N$ que advém de tal parametrização, com o mesmo sentido da normal unitária $\vec n$ anterior. Após, calcule $\iint_S\vec F\cdot d\vec s$, sendo $\vec F(x,y,z)=\left(x^2z,\ y^2z,\ 4-z\right)$, no aberto $U=\mathbb R^3$, e $S$ ordenada por $\vec n$ mencionada acima.`,
      [
        r`**Girando a reta.** O ponto $(x,0,x-4)$ gira em torno do eixo $z$: a distância ao eixo $x$ vira $r$ e a altura continua $r-4$. É o **cone** $z=r-4$, com $0\le r\le6$ (vértice em $(0,0,-4)$).`,
        r`**Parametrização:** $\varphi(r,\theta)=(r\cos\theta,\ r\sin\theta,\ r-4)$, $0\le r\le6$, $0\le\theta\le2\pi$.`,
        r`**Normal.** $\varphi_r=(\cos\theta,\sin\theta,1)$ e $\varphi_\theta=(-r\sin\theta,r\cos\theta,0)$, então $\vec N=\varphi_r\times\varphi_\theta=(-r\cos\theta,\ -r\sin\theta,\ r)$. A terceira componente, $r$, é positiva: é o sentido pedido ✓.`,
        r`**Produto escalar.** Com $x^2z=r^2\cos^2\theta\,z$: $\vec F\cdot\vec N=-r^3z\left(\cos^3\theta+\sin^3\theta\right)+r(4-z)$.`,
        r`**O termo feio some.** $\int_0^{2\pi}\cos^3\theta\,d\theta=\int_0^{2\pi}\sin^3\theta\,d\theta=0$. Sobra $r(4-z)=r\left(4-(r-4)\right)=r(8-r)$.`,
        r`**Fluxo:** $2\pi\displaystyle\int_0^6\left(8r-r^2\right)dr=2\pi\left(144-72\right)=144\pi$.`,
      ],
      r`$\varphi=(r\cos\theta,r\sin\theta,r-4)$, $0\le r\le6$; $\vec N=(-r\cos\theta,-r\sin\theta,r)$; fluxo $=144\pi$.`,
    ),
    q(
      "Questão 4",
      r`Dado o campo vetorial $$\vec F(x,y,z)=\left(x+\arctan(y^2+1),\ -2y+e^{-z^2}+\frac{x^2+z^2}{2},\ 3z\right)$$ de classe $C^1$ no aberto e conexo $U=\mathbb R^3$. Utilize este fato e o Teorema de Gauss para calcular $\iint_S\vec F\cdot d\vec s$, sendo $S$ o semi-elipsoide $x^2+\frac{y^2}9+\frac{(z-2)^2}4=1$, com $z\le2$, orientado por campo normal unitário $\vec n$ com terceira componente negativa.`,
      [
        r`**Divergente.** $\frac{\partial}{\partial x}(x+\arctan(y^2+1))=1$; $\frac{\partial}{\partial y}\left(-2y+e^{-z^2}+\frac{x^2+z^2}2\right)=-2$; $\frac{\partial}{\partial z}(3z)=3$. Total: $\nabla\cdot\vec F=2$. Os termos feios não contam!`,
        r`**Fechando a superfície.** $S$ é a metade de baixo do elipsoide (centro $(0,0,2)$, semieixos $1$, $3$ e $2$), com normal para baixo, ou seja, **para fora** da meia região $E$. Feche com a tampa $D$: $x^2+\frac{y^2}9\le1$ no plano $z=2$, com normal $+\hat k$ (também para fora de $E$).`,
        r`**Gauss:** $\text{fluxo}_S+\text{fluxo}_D=\iiint_E2\,dV=2\cdot\frac12\cdot\frac43\pi\cdot1\cdot3\cdot2=8\pi$ (o volume do elipsoide inteiro é $\frac43\pi abc$).`,
        r`**A tampa.** Em $z=2$, $F_z=3\cdot2=6$, e a área da elipse $x^2+\frac{y^2}9\le1$ é $\pi\cdot1\cdot3=3\pi$. $\text{fluxo}_D=6\cdot3\pi=18\pi$.`,
        r`**Isolando:** $\text{fluxo}_S=8\pi-18\pi=-10\pi$. O sinal negativo faz sentido: perto do fundo, $F_z=3z>0$ aponta para cima, contra a normal (que aponta para baixo).`,
      ],
      r`$-10\pi$`,
    ),
  ],
};
