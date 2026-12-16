import { q } from "./q";
import type { Reforco } from "./types";

const r = String.raw;

/** Mais exercícios (e explicação onde faltava) nas aulas de matemática que tinham 3 por nível. */
export const MATEMATICA_EXTRA: Record<string, Reforco> = {
  "introducao-as-curvas": {
    exercises: [
      [
        q(r`Que curva é $r(t)=(2\cos t,\ 2\sen t)$?`, r`$x^2+y^2$.`, r`$4\cos^2t+4\sen^2t=4$.`, r`A circunferência de raio $2$`),
        q(r`Que curva é $r(t)=(t,\ 3)$?`, r`$y$ é constante.`, r`Reta horizontal.`, r`A reta $y=3$`),
      ],
      [
        q(r`Elimine o parâmetro de $r(t)=(t+1,\ t^2)$.`, r`$t=x-1$.`, r`$y=(x-1)^2$.`, r`A parábola $y=(x-1)^2$`),
        q(r`Elimine o parâmetro de $r(t)=(\cosh t,\ \senh t)$.`, r`$\cosh^2t-\senh^2t=1$ e $\cosh t\ge1$.`, r`$x^2-y^2=1$ com $x\ge1$.`, r`O ramo direito da hipérbole $x^2-y^2=1$`),
      ],
      [
        q(r`Que curva é $r(t)=\left(t,\ \frac1t\right)$, $t>0$?`, r`$xy=1$.`, r`Só $x>0$.`, r`O ramo da hipérbole $xy=1$ no 1º quadrante`),
        q(r`Em que pontos a curva $r(t)=(t^2,\ 2t)$ cruza a reta $y=x$?`, r`$t^2=2t$.`, r`$t=0$ ou $t=2$.`, r`$(0,0)$ e $(4,4)$`),
      ],
      [
        q(r`Mostre que $r(t)=(\cos t,\sen t,\sen t)$ fica num plano e descreva a curva.`, r`$z=y$ e $x^2+y^2=1$.`, r`Interseção de um cilindro com um plano inclinado.`, r`Uma elipse no plano $z=y$`),
        q(r`Que curva é $r(t)=(t\cos t,\ t\sen t)$, $t\ge0$?`, r`A distância à origem é $t$ e o ângulo também é $t$.`, r`Em polares, $r=\theta$.`, r`Uma espiral de Arquimedes`),
      ],
    ],
  },

  "aplicacoes-de-parametrizacao-de-curvas": {
    exercises: [
      [
        q(r`Calcule $\dfrac{dy}{dx}$ para $x=\cos t$, $y=\sen t$ em $t=\frac\pi4$.`, r`$\frac{y'}{x'}=\frac{\cos t}{-\sen t}$.`, r`Em $\frac\pi4$: $-1$.`, r`$-1$`),
        q(r`Ache o comprimento de $r(t)=(t,t)$, $0\le t\le1$.`, r`$|r'|=\sqrt2$.`, r`$\sqrt2\cdot1$.`, r`$\sqrt2$`),
      ],
      [
        q(r`Ache o ponto de tangente vertical de $x=t^2-2t$, $y=t^3$.`, r`$x'=2t-2=0$.`, r`$t=1$.`, r`$(-1,1)$`),
        q(r`Ache o comprimento de $r(t)=(\cos2t,\ \sen2t)$, $0\le t\le\pi$.`, r`$|r'|=2$.`, r`$2\pi$: a circunferência é percorrida uma vez.`, r`$2\pi$`),
      ],
      [
        q(r`Ache a área sob um arco da cicloide $x=t-\sen t$, $y=1-\cos t$.`, r`$\int y\,x'\,dt=\int_0^{2\pi}(1-\cos t)^2dt$.`, r`$2\pi+\pi$.`, r`$3\pi$`),
        q(r`Ache o comprimento de $r(t)=(e^t\cos t,\ e^t\sen t)$ de $t=0$ a $t=\ln2$.`, r`$|r'|=\sqrt2e^t$.`, r`$\sqrt2(2-1)$.`, r`$\sqrt2$`),
      ],
      [
        q(r`Ache a reta tangente à cicloide $x=t-\sen t$, $y=1-\cos t$ em $t=\frac\pi2$.`, r`$\frac{dy}{dx}=\frac{\sen t}{1-\cos t}=1$; ponto $\left(\frac\pi2-1,\ 1\right)$.`, r`$y-1=x-\frac\pi2+1$.`, r`$y=x+2-\dfrac\pi2$`),
        q(r`Ache o comprimento de $x=t^2$, $y=t^3$, $0\le t\le1$.`, r`$|r'|=t\sqrt{4+9t^2}$.`, r`$\left[\frac{(4+9t^2)^{3/2}}{27}\right]_0^1$.`, r`$\dfrac{13\sqrt{13}-8}{27}$`),
      ],
    ],
  },

  "derivada-de-vetores-e-aplicacoes": {
    exercises: [
      [
        q(r`Derive $r(t)=(\cos2t,\ \sen2t)$.`, r`Componente a componente.`, r`Cadeia em cada uma.`, r`$r'(t)=(-2\sen2t,\ 2\cos2t)$`),
        q(r`Qual é a rapidez de $r(t)=(3t,4t)$?`, r`$|r'|$.`, r`$|(3,4)|$.`, r`$5$`),
      ],
      [
        q(r`Ache o vetor tangente unitário da hélice $(\cos t,\sen t,t)$.`, r`$|r'|=\sqrt2$.`, r`$\frac{r'}{|r'|}$.`, r`$T=\dfrac{(-\sen t,\ \cos t,\ 1)}{\sqrt2}$`),
        q(r`Qual é a regra para $(u\times v)'$?`, r`Como a do produto, mantendo a ordem.`, r`O produto vetorial não comuta.`, r`$u'\times v+u\times v'$`),
      ],
      [
        q(r`Ache a aceleração de $r(t)=(t^2,t^3)$ em $t=1$.`, r`$r''=(2,6t)$.`, r`Em $t=1$.`, r`$(2,6)$`),
        q(r`Em que instante a rapidez de $r(t)=(t,\ t^2-4t)$ é mínima?`, r`$|v|^2=1+(2t-4)^2$.`, r`Mínimo quando $2t-4=0$.`, r`Em $t=2$, rapidez $1$`),
      ],
      [
        q(r`Para $r(t)=(t,t^2)$ em $t=1$, decomponha a aceleração em componentes tangencial e normal.`, r`$v=(1,2)$, $a=(0,2)$; $a_T=\frac{a\cdot v}{|v|}$, $a_N=\frac{|v\times a|}{|v|}$.`, r`$a_T=\frac4{\sqrt5}$, $a_N=\frac2{\sqrt5}$.`, r`$a_T=\dfrac4{\sqrt5}$ e $a_N=\dfrac2{\sqrt5}$`),
        q(r`Uma partícula faz movimento circular uniforme de raio $2$ m a $3$ m/s. Qual é a aceleração?`, r`$\frac{v^2}R$, apontando para o centro.`, r`$\frac92$.`, r`$4{,}5$ m/s², centrípeta`),
      ],
    ],
  },

  "integral-de-vetores-e-aplicacoes": {
    after: [
      {
        id: "da-aceleracao-a-posicao",
        title: "Da aceleração à posição",
        blocks: [
          {
            type: "text",
            text: r`Integrar uma função vetorial é integrar cada componente, com um vetor constante no lugar do $C$. Com isso dá para voltar da aceleração à velocidade e à posição: duas integrais, e duas condições iniciais vetoriais para achar as constantes.`,
          },
          {
            type: "example",
            statement: r`Um projétil sai da origem com $v(0)=(20,20)$ m/s e $a=(0,-10)$ m/s². Ache $r(t)$ e o alcance.`,
            steps: [
              r`$v(t)=(20,\ 20-10t)$ e $r(t)=(20t,\ 20t-5t^2)$.`,
              r`Volta ao chão quando $20t-5t^2=0$: $t=4$ s. Então $x=80$.`,
            ],
            answer: r`$r(t)=(20t,\ 20t-5t^2)$; alcance $80$ m`,
          },
          {
            type: "warning",
            text: r`Deslocamento é $\int v\,dt$ (um vetor); distância percorrida é $\int|v|\,dt$ (um número). Numa volta completa o deslocamento é zero, mas a distância não.`,
          },
        ],
      },
    ],
    exercises: [
      [
        q(r`Calcule $\displaystyle\int_0^2(1,\ 2t)\,dt$.`, r`Componente a componente.`, r`$(2,\ 4)$.`, r`$(2,4)$`),
        q(r`Ache $r(t)$ com $r'(t)=(\cos t,-\sen t)$ e $r(0)=(0,1)$.`, r`Integre e use $r(0)$.`, r`$(\sen t+c_1,\ \cos t+c_2)$ com $c_1=c_2=0$.`, r`$r(t)=(\sen t,\ \cos t)$`),
      ],
      [
        q(r`Ache $r(t)$ com $v(t)=(2t,3t^2)$ e $r(0)=(1,1)$.`, r`Integre.`, r`$(t^2+1,\ t^3+1)$.`, r`$r(t)=(t^2+1,\ t^3+1)$`),
        q(r`Calcule $\displaystyle\int_0^1\left(e^{2t},\ \frac1{1+t}\right)dt$.`, r`Componente a componente.`, r`$\left(\frac{e^2-1}2,\ \ln2\right)$.`, r`$\left(\dfrac{e^2-1}2,\ \ln2\right)$`),
      ],
      [
        q(r`Com $v(t)=(3\cos t,\ 3\sen t)$, $0\le t\le\pi$, ache o deslocamento e a distância percorrida.`, r`$r=(3\sen t,\ -3\cos t)+C$; $|v|=3$.`, r`Deslocamento $(0,6)$; distância $3\pi$.`, r`Deslocamento $(0,6)$; distância $3\pi$`),
        q(r`Um projétil sai da origem com $v(0)=(20,20)$ e $a=(0,-10)$. Qual é o alcance?`, r`$y=20t-5t^2$.`, r`$t=4$, $x=80$.`, r`$80$ m`),
      ],
      [
        q(r`Com aceleração constante $(0,-g)$, posição inicial $r_0$ e velocidade inicial $v_0$, ache $r(t)$.`, r`Integre duas vezes.`, r`$v=v_0+(0,-gt)$.`, r`$r(t)=r_0+v_0t+\left(0,-\dfrac{gt^2}2\right)$`),
        q(r`Ache $r(t)$ com $a(t)=(e^t,\ e^{-t})$, $v(0)=(1,-1)$ e $r(0)=(1,1)$.`, r`$v=(e^t,\ -e^{-t})$ já satisfaz $v(0)$.`, r`$r=(e^t,\ e^{-t})$ já satisfaz $r(0)$.`, r`$r(t)=(e^t,\ e^{-t})$`),
      ],
    ],
  },

  "retas-e-planos-relativos-as-curvas": {
    exercises: [
      [
        q(r`Ache a reta tangente à hélice $(\cos t,\sen t,t)$ em $t=0$.`, r`Ponto $(1,0,0)$, $r'(0)=(0,1,1)$.`, r`Reta pelo ponto.`, r`$(x,y,z)=(1,0,0)+s(0,1,1)$`),
        q(r`Qual é a curvatura de uma reta?`, r`A direção não muda.`, r`$T'=0$.`, r`$0$`),
      ],
      [
        q(r`Calcule a curvatura de $y=x^3$ em $x=1$.`, r`$\kappa=\frac{|y''|}{(1+y'^2)^{3/2}}$.`, r`$\frac{6}{10^{3/2}}$.`, r`$\kappa=\dfrac{3}{5\sqrt{10}}$`),
        q(r`Ache o plano normal a $r(t)=(t,t^2,t^3)$ em $t=0$.`, r`Normal ao plano: $r'(0)=(1,0,0)$.`, r`Pela origem.`, r`$x=0$`),
      ],
      [
        q(r`Qual é a curvatura de uma circunferência de raio $3$?`, r`$\kappa=\frac1R$.`, r`Constante.`, r`$\dfrac13$`),
        q(r`Calcule a curvatura da hélice $(a\cos t,\ a\sen t,\ bt)$.`, r`$\kappa=\frac{|r'\times r''|}{|r'|^3}$.`, r`$|r'|=\sqrt{a^2+b^2}$ e $|r'\times r''|=a\sqrt{a^2+b^2}$.`, r`$\kappa=\dfrac{a}{a^2+b^2}$`),
      ],
      [
        q(r`Em que ponto $y=e^x$ tem curvatura máxima?`, r`$\kappa=\frac{e^x}{(1+e^{2x})^{3/2}}$; derive.`, r`Zera quando $1+e^{2x}=3e^{2x}$: $e^{2x}=\frac12$.`, r`Em $x=-\dfrac{\ln2}2$`),
        q(r`Qual é o raio do círculo osculador de $y=x^2$ no ponto $(1,1)$?`, r`$\kappa=\frac{2}{5^{3/2}}$.`, r`$R=\frac1\kappa$.`, r`$R=\dfrac{5\sqrt5}2$`),
      ],
    ],
  },

  "introducao-as-funcoes-vetoriais": {
    exercises: [
      [
        q(r`Calcule $F(1,2)$ para $F(x,y)=(x^2,\ xy,\ y)$.`, r`Substitua.`, r`$(1,2,2)$.`, r`$(1,2,2)$`),
        q(r`Ache o domínio de $F(x,y)=\left(\frac1x,\ \sqrt y\right)$.`, r`As duas componentes.`, r`$x\neq0$ e $y\ge0$.`, r`$\{(x,y)\mid x\neq0,\ y\ge0\}$`),
      ],
      [
        q(r`Qual é a imagem do quadrado $[0,1]^2$ por $F(x,y)=(x+y,\ x-y)$?`, r`Transformação linear: leva vértices em vértices.`, r`$(0,0)$, $(1,1)$, $(2,0)$, $(1,-1)$.`, r`O quadrado (losango) de vértices $(0,0)$, $(1,1)$, $(2,0)$, $(1,-1)$`),
        q(r`Escreva $F(x,y)=(2x+y,\ x-y)$ como multiplicação por matriz.`, r`Coeficientes por linha.`, r`$\begin{pmatrix}2&1\\1&-1\end{pmatrix}$.`, r`$\begin{pmatrix}2&1\\1&-1\end{pmatrix}$`),
      ],
      [
        q(r`$F(x,y)=(x^3,\ y)$ é injetora?`, r`$x^3$ é injetora.`, r`Cada imagem vem de um só ponto.`, r`Sim`),
        q(r`Qual é a imagem da reta $r=1$ pelas coordenadas polares $T(r,\theta)=(r\cos\theta,r\sen\theta)$?`, r`Pontos a distância $1$ da origem.`, r`$\theta$ percorre os ângulos.`, r`A circunferência de raio $1$`),
      ],
      [
        q(r`Ache a inversa de $F(x,y)=(2x+y,\ x-y)$.`, r`$u+v=3x$.`, r`$x=\frac{u+v}3$, $y=\frac{u-2v}3$.`, r`$F^{-1}(u,v)=\left(\dfrac{u+v}3,\ \dfrac{u-2v}3\right)$`),
        q(r`Com $F(x,y)=(x+y,\ xy)$ e $G(t)=(\cos t,\sen t)$, ache $F\circ G$.`, r`Substitua.`, r`$(\cos t+\sen t,\ \sen t\cos t)$.`, r`$(\cos t+\sen t,\ \sen t\cos t)$`),
      ],
    ],
  },

  "derivadas-de-funcoes-vetoriais": {
    exercises: [
      [
        q(r`Ache a jacobiana de $F(x,y)=(x^2,y^2)$.`, r`Linhas = gradientes das componentes.`, r`$\begin{pmatrix}2x&0\\0&2y\end{pmatrix}$.`, r`$\begin{pmatrix}2x&0\\0&2y\end{pmatrix}$`),
        q(r`Calcule o jacobiano de $F(r,\theta)=(r\cos\theta,\ r\sen\theta)$.`, r`$\det$ da jacobiana.`, r`$r\cos^2\theta+r\sen^2\theta$.`, r`$r$`),
      ],
      [
        q(r`Ache a jacobiana de $F(x,y)=(xy,\ x+y,\ x-y)$.`, r`Três linhas, duas colunas.`, r`$\begin{pmatrix}y&x\\1&1\\1&-1\end{pmatrix}$.`, r`$\begin{pmatrix}y&x\\1&1\\1&-1\end{pmatrix}$`),
        q(r`Quanto vale o jacobiano das polares em $r=2$?`, r`É $r$.`, r`$2$.`, r`$2$`),
      ],
      [
        q(r`Que área tem a imagem do quadrado unitário por $F(x,y)=(2x+y,\ x+3y)$?`, r`$|\det|$.`, r`$6-1$.`, r`$5$`),
        q(r`Com $G(t)=(t,t^2)$ e $F(x,y)=(x+y,\ xy)$, calcule $(F\circ G)'(0)$.`, r`$F\circ G=(t+t^2,\ t^3)$.`, r`Derivada $(1+2t,\ 3t^2)$.`, r`$(1,0)$`),
      ],
      [
        q(r`Com $G(u,v)=(uv,\ u+v)$ e $F(x,y)=(x+y,\ x-y)$, ache $D(F\circ G)(1,1)$.`, r`$F\circ G=(uv+u+v,\ uv-u-v)$.`, r`Derive e substitua.`, r`$\begin{pmatrix}2&2\\0&0\end{pmatrix}$`),
        q(r`Calcule o jacobiano de $F(x,y,z)=(x+y+z,\ xy,\ z)$.`, r`Desenvolva pela 3ª linha $(0,0,1)$.`, r`$\det\begin{pmatrix}1&1\\y&x\end{pmatrix}$.`, r`$x-y$`),
      ],
    ],
  },

  "aproximacao-de-funcoes": {
    exercises: [
      [
        q(r`Ache a linearização de $\sqrt x$ em $x=4$.`, r`$f=2$, $f'=\frac14$.`, r`$L=2+\frac{x-4}4$.`, r`$L(x)=2+\dfrac{x-4}4$`),
        q(r`Calcule $dy$ para $y=x^3$ em $x=2$ com $dx=0{,}1$.`, r`$dy=3x^2dx$.`, r`$12\cdot0{,}1$.`, r`$1{,}2$`),
      ],
      [
        q(r`Estime $\sqrt{26}$ por linearização.`, r`Em $x=25$: $5+\frac{1}{10}(x-25)$.`, r`$5+0{,}1$.`, r`$\approx5{,}1$`),
        q(r`Faça um passo do método de Newton para $x^2-2=0$ a partir de $x_0=1$.`, r`$x_1=x_0-\frac{f}{f'}$.`, r`$1-\frac{-1}{2}$.`, r`$x_1=1{,}5$`),
      ],
      [
        q(r`Estime $\sen0{,}1$ pela linearização em $0$.`, r`$L=x$.`, r`$0{,}1$.`, r`$\approx0{,}1$`),
        q(r`A aresta de um cubo mede $10\pm0{,}1$ cm. Estime o erro no volume.`, r`$dV=3a^2da$.`, r`$300\cdot0{,}1$.`, r`$\approx30$ cm³`),
      ],
      [
        q(r`Faça um passo de Newton para $\cos x=x$ a partir de $x_0=1$.`, r`$f=\cos x-x$, $f'=-\sen x-1$.`, r`$1-\frac{-0{,}4597}{-1{,}8415}$.`, r`$x_1\approx0{,}750$`),
        q(r`Estime $\ln1{,}05$ por linearização.`, r`Em $x=1$: $L=x-1$.`, r`$0{,}05$.`, r`$\approx0{,}05$`),
      ],
    ],
  },

  "aplicacoes-da-integral": {
    exercises: [
      [
        q(r`Calcule o trabalho da força $F(x)=3x$ (N) de $x=0$ a $x=2$ m.`, r`$\int F\,dx$.`, r`$\left[\frac{3x^2}2\right]_0^2$.`, r`$6$ J`),
        q(r`Qual é o valor médio de $x^2$ em $[0,3]$?`, r`$\frac13\int_0^3x^2dx$.`, r`$\frac13\cdot9$.`, r`$3$`),
      ],
      [
        q(r`Ache o centróide do triângulo sob $y=x$, $0\le x\le1$.`, r`Área $\frac12$; $\bar x=\frac{\int x\cdot x}{A}$, $\bar y=\frac{\int\frac{x^2}2}{A}$.`, r`$\bar x=\frac{1/3}{1/2}$, $\bar y=\frac{1/6}{1/2}$.`, r`$\left(\frac23,\frac13\right)$`),
        q(r`Quanto trabalho é preciso para esticar uma mola de $k=100$ N/m de $0$ a $0{,}1$ m?`, r`$\int kx\,dx=\frac{kx^2}2$.`, r`$50\cdot0{,}01$.`, r`$0{,}5$ J`),
      ],
      [
        q(r`Ache a área da superfície gerada girando $y=x$, $0\le x\le1$, em torno do eixo $x$.`, r`$2\pi\int y\sqrt{1+y'^2}\,dx$.`, r`$2\pi\sqrt2\int_0^1x\,dx$.`, r`$\sqrt2\,\pi$`),
        q(r`Uma comporta retangular vertical tem $2$ m de largura e vai da superfície até $3$ m de profundidade. Com $\rho g=10^4$ N/m³, qual é a força da água?`, r`$\int\rho g\,y\cdot2\,dy$.`, r`$10^4\cdot2\cdot\frac92$.`, r`$9\cdot10^4$ N`),
      ],
      [
        q(r`Ache o centróide do semidisco superior de raio $R$.`, r`$\bar y=\frac{1}{A}\int_{-R}^R\frac{R^2-x^2}2dx$.`, r`$\frac{2R^3/3}{\pi R^2/2}$.`, r`$\left(0,\dfrac{4R}{3\pi}\right)$`),
        q(r`Mostre, girando $y=\sqrt{R^2-x^2}$ em torno do eixo $x$, que a área da esfera é $4\pi R^2$.`, r`$y\sqrt{1+y'^2}=R$.`, r`$2\pi\int_{-R}^RR\,dx$.`, r`$4\pi R^2$`),
      ],
    ],
  },

  conicas: {
    after: [
      {
        id: "classificar-conicas",
        title: "Classificando pela matriz",
        blocks: [
          {
            type: "text",
            text: r`Em $ax^2+bxy+cy^2=k$, a parte quadrática tem matriz $A=\begin{pmatrix}a&b/2\\b/2&c\end{pmatrix}$. Girando os eixos para os autovetores de $A$, o termo $xy$ some e sobra $\lambda_1u^2+\lambda_2v^2=k$.`,
          },
          {
            type: "list",
            items: [
              r`$\lambda_1,\lambda_2$ com o mesmo sinal (o de $k$): **elipse** (circunferência se forem iguais).`,
              r`Sinais opostos: **hipérbole**.`,
              r`Um autovalor nulo: **parábola** (ou par de retas).`,
              r`Atalho: $\det A=ac-\frac{b^2}4$ positivo → elipse; negativo → hipérbole; zero → parábola.`,
            ],
          },
          {
            type: "example",
            statement: r`Classifique $5x^2-4xy+8y^2=36$ e ache os semieixos.`,
            steps: [r`$A=\begin{pmatrix}5&-2\\-2&8\end{pmatrix}$: autovalores $4$ e $9$.`, r`$4u^2+9v^2=36$, ou seja, $\frac{u^2}9+\frac{v^2}4=1$.`],
            answer: r`Elipse com semieixos $3$ e $2$`,
          },
        ],
      },
    ],
    exercises: [
      [
        q(r`Classifique $x^2+4y^2=4$.`, r`Coeficientes positivos.`, r`$\frac{x^2}4+y^2=1$.`, r`Elipse`),
        q(r`Classifique $x^2-y^2=1$.`, r`Sinais opostos.`, r`Forma padrão.`, r`Hipérbole`),
        q(r`Classifique $y=x^2$.`, r`Só uma variável ao quadrado.`, r`Forma padrão.`, r`Parábola`),
      ],
      [
        q(r`Escreva a matriz da forma $2x^2+6xy+y^2$.`, r`Fora da diagonal, metade do coeficiente de $xy$.`, r`$\frac62=3$.`, r`$\begin{pmatrix}2&3\\3&1\end{pmatrix}$`),
        q(r`Classifique $3x^2+2xy+3y^2=4$.`, r`Autovalores de $\begin{pmatrix}3&1\\1&3\end{pmatrix}$.`, r`$4$ e $2$, positivos.`, r`Elipse`),
        q(r`Classifique $x^2+2xy+y^2+x=0$.`, r`$\det$ da parte quadrática.`, r`$1-1=0$.`, r`Parábola`),
      ],
      [
        q(r`Classifique $5x^2+6xy+5y^2=8$ e escreva-a nos eixos girados.`, r`Autovalores $8$ e $2$.`, r`$8u^2+2v^2=8$.`, r`Elipse $u^2+\frac{v^2}4=1$`),
        q(r`Classifique $xy=1$.`, r`Autovalores de $\begin{pmatrix}0&\frac12\\\frac12&0\end{pmatrix}$: $\pm\frac12$.`, r`Sinais opostos.`, r`Hipérbole, com eixos girados de $45^\circ$`),
        q(r`Ache os autovalores de $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ e classifique $x^2+4xy+y^2=1$.`, r`$(1-\lambda)^2=4$.`, r`$\lambda=3$ e $\lambda=-1$.`, r`Hipérbole`),
        q(r`Classifique $x^2-4xy+4y^2=0$.`, r`Quadrado perfeito.`, r`$(x-2y)^2=0$.`, r`Degenerada: a reta $x=2y$`),
      ],
      [
        q(r`Para quais $k$ a cônica $x^2+kxy+y^2=1$ é uma elipse?`, r`$\det=1-\frac{k^2}4>0$.`, r`$k^2<4$.`, r`$-2<k<2$`),
        q(r`Ache os semieixos de $5x^2-4xy+8y^2=36$.`, r`Autovalores $4$ e $9$.`, r`$\frac{u^2}9+\frac{v^2}4=1$.`, r`$3$ e $2$`),
        q(r`A forma $2x^2+2xy+y^2$ é positiva definida?`, r`$a>0$ e $\det>0$.`, r`$\det=2-1=1$.`, r`Sim`),
        q(r`Identifique $x^2+y^2+2x-4y=4$.`, r`Complete quadrados.`, r`$(x+1)^2+(y-2)^2=9$.`, r`Circunferência de centro $(-1,2)$ e raio $3$`),
      ],
    ],
  },

  "superficies-planos-cilindros-e-quadricas": {
    after: [
      {
        id: "quadricas",
        title: "Reconhecendo as quádricas",
        blocks: [
          {
            type: "list",
            items: [
              r`$\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$: **elipsoide** (esfera se $a=b=c$).`,
              r`$\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=1$: **hiperboloide de uma folha**.`,
              r`$-\frac{x^2}{a^2}-\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$: **hiperboloide de duas folhas**.`,
              r`$z^2=\frac{x^2}{a^2}+\frac{y^2}{b^2}$: **cone**.`,
              r`$z=\frac{x^2}{a^2}+\frac{y^2}{b^2}$: **paraboloide elíptico**; $z=\frac{x^2}{a^2}-\frac{y^2}{b^2}$: **paraboloide hiperbólico** (sela).`,
              r`Equação sem uma das variáveis (como $x^2+y^2=4$ em $\mathbb R^3$): **cilindro** paralelo ao eixo que falta.`,
            ],
          },
          {
            type: "text",
            text: r`Para reconhecer, olhe os **traços**: cortando por $z=k$, $x=k$ e $y=k$ aparecem elipses, hipérboles ou parábolas, e o padrão identifica a superfície.`,
          },
          {
            type: "formula",
            title: "Distância de ponto a plano",
            text: r`$$d\big(P,\ ax+by+cz=d\big)=\frac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}$$`,
          },
        ],
      },
    ],
    exercises: [
      [
        q(r`Calcule $(1,0,0)\times(0,1,0)$.`, r`$\mathbf i\times\mathbf j$.`, r`$\mathbf k$.`, r`$(0,0,1)$`),
        q(r`Qual é um vetor normal ao plano $z=3$?`, r`O plano é horizontal.`, r`Coeficientes de $x,y,z$: $(0,0,1)$.`, r`$(0,0,1)$`),
        q(r`Que superfície é $x^2+y^2=4$ em $\mathbb R^3$?`, r`$z$ é livre.`, r`Circunferência repetida em todas as alturas.`, r`Cilindro circular de raio $2$ em volta do eixo $z$`),
        q(r`Que superfície é $x^2+y^2+z^2=9$?`, r`Distância à origem.`, r`Igual a $3$.`, r`Esfera de raio $3$`),
        q(r`Que superfície é $z=x^2+y^2$?`, r`Traços horizontais são círculos.`, r`Traços verticais são parábolas.`, r`Paraboloide (elíptico)`),
      ],
      [
        q(r`Ache o plano pela origem com normal $(1,2,3)$.`, r`$ax+by+cz=d$ com $d=0$.`, r`Pela origem.`, r`$x+2y+3z=0$`),
        q(r`Qual é a área do paralelogramo gerado por $u=(1,0,0)$ e $v=(1,1,0)$?`, r`$|u\times v|$.`, r`$u\times v=(0,0,1)$.`, r`$1$`),
        q(r`Classifique $x^2+y^2-z^2=1$.`, r`Dois sinais $+$, um $-$, lado direito $1$.`, r`Traços horizontais: círculos para todo $z$.`, r`Hiperboloide de uma folha`),
        q(r`Classifique $\frac{x^2}4+\frac{y^2}9+z^2=1$.`, r`Todos positivos.`, r`Forma padrão.`, r`Elipsoide`),
      ],
      [
        q(r`Qual é a distância entre os planos paralelos $x+y+z=1$ e $x+y+z=4$?`, r`$\frac{|4-1|}{\sqrt3}$.`, r`$\frac3{\sqrt3}$.`, r`$\sqrt3$`),
        q(r`Classifique $z^2=x^2+y^2$.`, r`Traços horizontais: círculos de raio $|z|$.`, r`Passa pela origem.`, r`Cone (duas folhas)`),
      ],
      [
        q(r`Ache a reta interseção dos planos $x+y+z=1$ e $x-y=0$.`, r`Direção: $(1,1,1)\times(1,-1,0)$; um ponto: $x=y=0$, $z=1$.`, r`$(1,1,-2)$.`, r`$(x,y,z)=(0,0,1)+t(1,1,-2)$`),
        q(r`Classifique $x^2-y^2-z^2=1$.`, r`Um $+$, dois $-$.`, r`Traços $x=k$ só existem para $|k|\ge1$.`, r`Hiperboloide de duas folhas`),
        q(r`Classifique $z=x^2-y^2$.`, r`Traços: parábolas para cima e para baixo.`, r`Forma padrão.`, r`Paraboloide hiperbólico (sela)`),
        q(r`Ache o volume do paralelepípedo gerado por $u=(1,0,0)$, $v=(0,2,0)$, $w=(1,1,3)$.`, r`$|\det(u,v,w)|$.`, r`Triangular: $1\cdot2\cdot3$.`, r`$6$`),
      ],
    ],
  },

  "integrais-e-problema-do-valor-inicial": {
    exercises: [
      [
        q(r`Resolva $y'=2x$ com $y(0)=1$.`, r`Integre.`, r`$y=x^2+C$ e $C=1$.`, r`$y=x^2+1$`),
        q(r`Resolva $y'=\sen x$ com $y(0)=0$.`, r`$y=-\cos x+C$.`, r`$-1+C=0$.`, r`$y=1-\cos x$`),
      ],
      [
        q(r`Resolva $y'=\dfrac1{1+x^2}$ com $y(0)=0$.`, r`$\arctg x+C$.`, r`$C=0$.`, r`$y=\arctg x$`),
        q(r`Resolva $y''=6x$ com $y(0)=0$ e $y'(0)=1$.`, r`$y'=3x^2+1$.`, r`$y=x^3+x$.`, r`$y=x^3+x$`),
      ],
      [
        q(r`A velocidade é $v(t)=10-2t$ m/s e $s(0)=0$. Quando a partícula para, e onde?`, r`$v=0$ e $s=\int v$.`, r`$t=5$; $s=10t-t^2=25$.`, r`Em $t=5$ s, a $25$ m`),
        q(r`Resolva $y'=x\sqrt{x^2+1}$ com $y(0)=1$.`, r`Substituição $u=x^2+1$.`, r`$y=\frac13(x^2+1)^{3/2}+C$ e $C=\frac23$.`, r`$y=\dfrac{(x^2+1)^{3/2}+2}{3}$`),
      ],
      [
        q(r`Resolva $y''=e^{-x}$ com $y(0)=0$ e $y'(0)=0$.`, r`$y'=-e^{-x}+1$.`, r`$y=e^{-x}+x-1$.`, r`$y=x+e^{-x}-1$`),
        q(r`Ache a curva que passa por $(1,2)$ e tem inclinação $3x^2$ em cada ponto.`, r`$y'=3x^2$.`, r`$y=x^3+C$ e $1+C=2$.`, r`$y=x^3+1$`),
      ],
    ],
  },

  logica: {
    exercises: [
      [
        q(r`Negue: "Todo aluno estuda".`, r`A negação de "todo" é "existe ... que não".`, r`$\neg(\forall x\,P)=\exists x\,\neg P$.`, r`Existe um aluno que não estuda`),
        q(r`Se $p$ é verdadeira e $q$ é falsa, quanto vale $p\wedge q$?`, r`"E" exige as duas.`, r`$V\wedge F$.`, r`Falsa`),
      ],
      [
        q(r`Escreva a contrapositiva de "se chove, então a rua molha".`, r`$\neg q\to\neg p$.`, r`Troque e negue.`, r`Se a rua não molha, então não chove`),
        q(r`Em que caso $p\to q$ é falsa?`, r`Tabela-verdade.`, r`Só quando a hipótese vale e a conclusão não.`, r`Quando $p$ é verdadeira e $q$ é falsa`),
      ],
      [
        q(r`Negue $p\to q$.`, r`$p\to q\equiv\neg p\vee q$.`, r`De Morgan.`, r`$p\wedge\neg q$`),
        q(r`A afirmação "$\forall x\in\mathbb R,\ x^2\ge x$" é verdadeira? Escreva a negação.`, r`Teste $x=\frac12$.`, r`$\frac14<\frac12$.`, r`Falsa; a negação "$\exists x,\ x^2<x$" é verdadeira`),
      ],
      [
        q(r`$\big((p\to q)\wedge(q\to r)\big)\to(p\to r)$ é uma tautologia?`, r`Silogismo hipotético.`, r`Se $p$ vale, $q$ vale, logo $r$ vale.`, r`Sim`),
        q(r`Negue a definição de limite: "$\forall\varepsilon>0\ \exists\delta>0:\ |x|<\delta\Rightarrow|f(x)|<\varepsilon$".`, r`Troque os quantificadores e negue a implicação.`, r`$\neg(A\Rightarrow B)=A\wedge\neg B$.`, r`$\exists\varepsilon>0\ \forall\delta>0\ \exists x:\ |x|<\delta$ e $|f(x)|\ge\varepsilon$`),
      ],
    ],
  },

  "razao-e-proporcao": {
    exercises: [
      [
        q(r`Qual é a razão entre $15$ e $25$, simplificada?`, r`Divida por $5$.`, r`$\frac{15}{25}$.`, r`$\dfrac35$`),
        q(r`Resolva $\dfrac34=\dfrac x{20}$.`, r`Produto cruzado.`, r`$4x=60$.`, r`$x=15$`),
      ],
      [
        q(r`$5$ operários fazem uma obra em $12$ dias. Em quantos dias $6$ operários fazem a mesma obra?`, r`Inversamente proporcional.`, r`$5\cdot12=6\cdot x$.`, r`$10$ dias`),
        q(r`Num mapa na escala $1:50\,000$, $3$ cm correspondem a quanto?`, r`$3\cdot50\,000$ cm.`, r`$150\,000$ cm.`, r`$1{,}5$ km`),
      ],
      [
        q(r`Divida $120$ em partes proporcionais a $2$, $3$ e $5$.`, r`$120\div10=12$ por parte.`, r`$24$, $36$, $60$.`, r`$24$, $36$ e $60$`),
        q(r`A $60$ km/h uma viagem leva $2$ h. Quanto leva a $80$ km/h?`, r`Inversamente proporcional.`, r`$60\cdot2=80\cdot t$.`, r`$1{,}5$ h`),
      ],
      [
        q(r`$4$ máquinas produzem $200$ peças em $5$ h. Quantas peças $6$ máquinas produzem em $8$ h?`, r`Diretamente proporcional às duas.`, r`$200\cdot\frac64\cdot\frac85$.`, r`$480$ peças`),
        q(r`Divida $100$ em partes inversamente proporcionais a $2$ e $3$.`, r`Proporcionais a $\frac12$ e $\frac13$, ou seja, a $3$ e $2$.`, r`$100\div5=20$.`, r`$60$ e $40$`),
      ],
    ],
  },

  "serie-de-fourier-topicos-avancados": {
    exercises: [
      [
        q(r`Como se escreve o coeficiente complexo $c_n$ ($n>0$) a partir de $a_n$ e $b_n$?`, r`$a_n\cos nx+b_n\sen nx=c_ne^{inx}+c_{-n}e^{-inx}$.`, r`Use $\cos=\frac{e^{i\theta}+e^{-i\theta}}2$ e $\sen=\frac{e^{i\theta}-e^{-i\theta}}{2i}$.`, r`$c_n=\dfrac{a_n-ib_n}{2}$`),
        q(r`Num ponto de salto, para que valor converge a série de Fourier?`, r`Teorema de Dirichlet.`, r`Média dos laterais.`, r`Para $\frac{f(x^-)+f(x^+)}2$`),
      ],
      [
        q(r`Quanto é, aproximadamente, o "estouro" do fenômeno de Gibbs perto de um salto?`, r`Não some com mais termos.`, r`Cerca de $9\%$ do tamanho do salto.`, r`$\approx9\%$ do salto`),
        q(r`Escreva a identidade de Parseval para $f$ de período $2\pi$.`, r`Energia.`, r`$\frac1\pi\int_{-\pi}^\pi f^2$.`, r`$\dfrac1\pi\displaystyle\int_{-\pi}^{\pi}f^2\,dx=\dfrac{a_0^2}2+\sum_{n\ge1}(a_n^2+b_n^2)$`),
      ],
      [
        q(r`A série de $f(x)=x$ em $(-\pi,\pi)$ é $2\sum\frac{(-1)^{n+1}}n\sen nx$. Use $x=\frac\pi2$ para somar $1-\frac13+\frac15-\cdots$.`, r`$\sen\frac{n\pi}2$ só não zera para $n$ ímpar.`, r`$\frac\pi2=2\left(1-\frac13+\frac15-\cdots\right)$.`, r`$\dfrac\pi4$`),
        q(r`Quando dá para derivar uma série de Fourier termo a termo?`, r`Precisa de regularidade.`, r`$f$ contínua e periódica, com $f'$ seccionalmente contínua.`, r`Quando $f$ é contínua e periódica e $f'$ é seccionalmente contínua`),
      ],
      [
        q(r`Use a série de $x^2$ para concluir o valor de $\sum\frac1{n^2}$.`, r`$x^2=\frac{\pi^2}3+4\sum\frac{(-1)^n}{n^2}\cos nx$; tome $x=\pi$.`, r`$\pi^2=\frac{\pi^2}3+4\sum\frac1{n^2}$.`, r`$\dfrac{\pi^2}6$`),
        q(r`Ache a resposta periódica de $y''+4y=\sen3t$.`, r`Chute $A\sen3t$.`, r`$(-9+4)A=1$.`, r`$y_p=-\dfrac{\sen3t}{5}$`),
      ],
    ],
  },
};
