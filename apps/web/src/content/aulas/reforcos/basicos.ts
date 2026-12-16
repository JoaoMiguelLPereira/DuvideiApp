import type { LessonExercise } from "../types";
import { q } from "./q";
import type { Reforco } from "./types";

const r = String.raw;

type Levels = [LessonExercise[], LessonExercise[], LessonExercise[], LessonExercise[]];

/** Parametrização de curvas: a mesma aula aparece com dois slugs. */
const PARAMETRIZACAO: Levels = [
  [
    q(r`Parametrize o segmento de $(1,2)$ até $(4,6)$.`, r`$\gamma(t)=A+t(B-A)$, $0\le t\le1$.`, r`$B-A=(3,4)$.`, r`$\gamma(t)=(1+3t,\ 2+4t)$, $0\le t\le1$`),
    q(r`Parametrize a circunferência de centro $(1,-1)$ e raio $2$ (anti-horária).`, r`Centro mais raio vezes $(\cos t,\sen t)$.`, r`$0\le t\le2\pi$.`, r`$\gamma(t)=(1+2\cos t,\ -1+2\sen t)$`),
    q(r`Parametrize o gráfico de $y=x^2$ de $x=0$ a $x=2$.`, r`Use $x=t$.`, r`$y=t^2$.`, r`$\gamma(t)=(t,\ t^2)$, $0\le t\le2$`),
  ],
  [
    q(r`Use a parametrização para achar o comprimento do segmento de $(1,2)$ a $(4,6)$.`, r`$|\gamma'|=|(3,4)|$.`, r`$\int_0^15\,dt$.`, r`$5$`),
    q(r`Parametrize a circunferência $x^2+y^2=9$ no sentido horário.`, r`Troque o sinal do seno.`, r`$0\le t\le2\pi$.`, r`$\gamma(t)=(3\cos t,\ -3\sen t)$`),
    q(r`Ache o comprimento de $\gamma(t)=(2\cos t,\ 2\sen t,\ 0)$, $0\le t\le\pi$.`, r`$|\gamma'|=2$.`, r`$2\pi$.`, r`$2\pi$ (meia circunferência de raio $2$)`),
  ],
  [
    q(r`Parametrize a interseção do cilindro $x^2+y^2=1$ com o plano $z=2-x$.`, r`$x=\cos t$, $y=\sen t$; $z$ vem do plano.`, r`$z=2-\cos t$.`, r`$\gamma(t)=(\cos t,\ \sen t,\ 2-\cos t)$, $0\le t\le2\pi$`),
    q(r`Parametrize a interseção da esfera $x^2+y^2+z^2=4$ com o plano $z=1$.`, r`$x^2+y^2=3$ na altura $1$.`, r`Circunferência de raio $\sqrt3$.`, r`$\gamma(t)=(\sqrt3\cos t,\ \sqrt3\sen t,\ 1)$`),
    q(r`Ache o comprimento de duas voltas da hélice $(\cos t,\sen t,t)$.`, r`$|\gamma'|=\sqrt2$ e $0\le t\le4\pi$.`, r`$\sqrt2\cdot4\pi$.`, r`$4\sqrt2\,\pi$`),
  ],
  [
    q(r`Parametrize a interseção do paraboloide $z=x^2+y^2$ com o plano $z=4$.`, r`$x^2+y^2=4$ na altura $4$.`, r`Raio $2$.`, r`$\gamma(t)=(2\cos t,\ 2\sen t,\ 4)$`),
    q(r`Parametrize o arco da parábola $x=y^2$ de $(0,0)$ a $(4,2)$.`, r`Use $y=t$.`, r`$x=t^2$, $0\le t\le2$.`, r`$\gamma(t)=(t^2,\ t)$, $0\le t\le2$`),
    q(r`Parametrize a reta interseção dos planos $x+y+z=1$ e $x=y$.`, r`Faça $x=y=t$.`, r`$z=1-2t$.`, r`$\gamma(t)=(t,\ t,\ 1-2t)$`),
    q(r`Ache o comprimento de um arco da cicloide $\gamma(t)=(t-\sen t,\ 1-\cos t)$, $0\le t\le2\pi$.`, r`$|\gamma'|=\sqrt{2-2\cos t}=2\sen\frac t2$.`, r`$\int_0^{2\pi}2\sen\frac t2\,dt$.`, r`$8$`),
  ],
];

/** Aulas de base: equações, trigonometria, PVI e as aulas de matemática e física básicas. */
export const BASICOS: Record<string, Reforco> = {
  "parametrizacao-de-curvas": { exercises: PARAMETRIZACAO },
  "parametrizacao-de-curvas-para-integrais-de-linha": { exercises: PARAMETRIZACAO },

  equacoes: {
    exercises: [
      [
        q(r`Resolva $2^x=32$.`, r`$32=2^5$.`, r`Iguale os expoentes.`, r`$x=5$`),
        q(r`Resolva $\log_2x=3$.`, r`Definição de log.`, r`$x=2^3$.`, r`$x=8$`),
      ],
      [
        q(r`Resolva $\cos x=\dfrac12$ em $[0,2\pi]$.`, r`Ângulo de referência $\frac\pi3$; cosseno positivo no 1º e 4º quadrantes.`, r`$\frac\pi3$ e $2\pi-\frac\pi3$.`, r`$\dfrac\pi3$ e $\dfrac{5\pi}3$`),
        q(r`Resolva $3^{x+1}=27$.`, r`$27=3^3$.`, r`$x+1=3$.`, r`$x=2$`),
      ],
      [
        q(r`Resolva $\log x+\log(x-3)=1$ (base $10$).`, r`$\log[x(x-3)]=1$.`, r`$x^2-3x-10=0$: $x=5$ ou $x=-2$; só $x=5$ está no domínio.`, r`$x=5$`),
        q(r`Resolva $4^x-3\cdot2^x+2=0$.`, r`$u=2^x$: $u^2-3u+2=0$.`, r`$u=1$ ou $u=2$.`, r`$x=0$ ou $x=1$`),
      ],
      [
        q(r`Resolva $\sen^2x=\dfrac14$ em $[0,2\pi)$.`, r`$\sen x=\pm\frac12$.`, r`Quatro ângulos com referência $\frac\pi6$.`, r`$\dfrac\pi6$, $\dfrac{5\pi}6$, $\dfrac{7\pi}6$, $\dfrac{11\pi}6$`),
        q(r`Resolva $e^{2x}-e^x-6=0$.`, r`$u=e^x$: $(u-3)(u+2)=0$.`, r`$u=-2$ é impossível.`, r`$x=\ln3$`),
      ],
    ],
  },

  trigonometria: {
    exercises: [
      [q(r`Calcule $\sen\dfrac\pi6$ e $\cos\dfrac\pi3$.`, r`Ângulos notáveis.`, r`Os dois valem $\frac12$.`, r`Ambos valem $\dfrac12$`)],
      [
        q(r`Calcule $\cos75^\circ$.`, r`$\cos(45^\circ+30^\circ)$.`, r`$\frac{\sqrt2}2\cdot\frac{\sqrt3}2-\frac{\sqrt2}2\cdot\frac12$.`, r`$\dfrac{\sqrt6-\sqrt2}{4}$`),
        q(r`Simplifique $\sen^2x+\cos^2x+\tg^2x$.`, r`$1+\tg^2x$.`, r`Identidade.`, r`$\sec^2x$`),
      ],
      [
        q(r`Se $\tg x=2$ com $x$ no 1º quadrante, ache $\sen x$ e $\cos x$.`, r`Triângulo de catetos $2$ e $1$, hipotenusa $\sqrt5$.`, r`$\sen=\frac2{\sqrt5}$, $\cos=\frac1{\sqrt5}$.`, r`$\sen x=\dfrac2{\sqrt5}$ e $\cos x=\dfrac1{\sqrt5}$`),
        q(r`Com $\sen a=\frac35$ e $\cos b=\frac5{13}$ ($a,b$ no 1º quadrante), calcule $\sen(a+b)$.`, r`$\cos a=\frac45$, $\sen b=\frac{12}{13}$.`, r`$\frac{15}{65}+\frac{48}{65}$.`, r`$\dfrac{63}{65}$`),
      ],
      [
        q(r`Qual é o período de $\sen3x$?`, r`$\frac{2\pi}{k}$.`, r`$k=3$.`, r`$\dfrac{2\pi}3$`),
        q(r`Qual é o valor máximo de $3\sen x+4\cos x$?`, r`$a\sen x+b\cos x=R\sen(x+\varphi)$ com $R=\sqrt{a^2+b^2}$.`, r`$\sqrt{9+16}$.`, r`$5$`),
      ],
    ],
  },

  "integrais-e-problema-do-valor-inicial": {
    exercises: [
      [],
      [
        q(r`Resolva $y'=3x^2-2$ com $y(1)=0$.`, r`$y=x^3-2x+C$.`, r`$1-2+C=0$.`, r`$y=x^3-2x+1$`),
        q(r`Resolva $y'=e^{2x}$ com $y(0)=1$.`, r`$y=\frac{e^{2x}}2+C$.`, r`$C=\frac12$.`, r`$y=\dfrac{e^{2x}+1}2$`),
        q(r`Resolva $y'=\dfrac1x$ ($x>0$) com $y(e)=2$.`, r`$y=\ln x+C$.`, r`$1+C=2$.`, r`$y=\ln x+1$`),
      ],
      [
        q(r`Resolva $y''=2$ com $y(0)=0$ e $y'(0)=0$.`, r`$y'=2x$.`, r`$y=x^2$.`, r`$y=x^2$`),
        q(r`Resolva $y'=\cos2x$ com $y(0)=1$.`, r`$y=\frac{\sen2x}2+C$.`, r`$C=1$.`, r`$y=\dfrac{\sen2x}2+1$`),
        q(r`Uma pedra é lançada para cima a $20$ m/s do chão, com $a=-10$ m/s². Qual é a altura máxima?`, r`$v=20-10t$ e $s=20t-5t^2$.`, r`$v=0$ em $t=2$.`, r`$20$ m`),
      ],
      [
        q(r`Resolva $y'=xe^x$ com $y(0)=0$.`, r`Por partes: $\int xe^x=(x-1)e^x$.`, r`$-1+C=0$.`, r`$y=(x-1)e^x+1$`),
        q(r`Resolva $y''=\dfrac1{x^2}$ ($x>0$) com $y(1)=0$ e $y'(1)=0$.`, r`$y'=-\frac1x+1$.`, r`$y=-\ln x+x-1$.`, r`$y=x-1-\ln x$`),
        q(r`Resolva $y'=\dfrac1{\sqrt{1-x^2}}$ com $y(0)=\pi$.`, r`$y=\arcsen x+C$.`, r`$C=\pi$.`, r`$y=\arcsen x+\pi$`),
      ],
    ],
  },

  "numeros-decimais-e-fracoes": {
    exercises: [
      [
        q(r`Escreva $0{,}25$ como fração irredutível.`, r`$\frac{25}{100}$.`, r`Simplifique por $25$.`, r`$\dfrac14$`),
        q(r`Escreva $\dfrac38$ como decimal.`, r`Divida $3$ por $8$.`, r`$0{,}375$.`, r`$0{,}375$`),
        q(r`Calcule $\dfrac12+\dfrac13$.`, r`Denominador comum $6$.`, r`$\frac36+\frac26$.`, r`$\dfrac56$`),
      ],
      [
        q(r`Calcule $\dfrac23\cdot\dfrac94$.`, r`Simplifique antes.`, r`$\frac{18}{12}$.`, r`$\dfrac32$`),
        q(r`Calcule $\dfrac34\div\dfrac12$.`, r`Multiplique pelo inverso.`, r`$\frac34\cdot2$.`, r`$\dfrac32$`),
        q(r`Escreva $0{,}333\ldots$ como fração.`, r`$x=0{,}333\ldots$: $10x-x=3$.`, r`$9x=3$.`, r`$\dfrac13$`),
      ],
      [
        q(r`Calcule $1{,}2+0{,}35$.`, r`Alinhe as vírgulas.`, r`$1{,}20+0{,}35$.`, r`$1{,}55$`),
        q(r`Calcule $0{,}1\times0{,}02$.`, r`Some as casas decimais: $1+2$.`, r`$1\times2=2$ com $3$ casas.`, r`$0{,}002$`),
        q(r`Calcule $2\frac12-\frac34$.`, r`$2\frac12=\frac52$.`, r`$\frac{10}4-\frac34$.`, r`$\dfrac74$`),
      ],
      [
        q(r`Escreva $1{,}2323\ldots$ como fração.`, r`$x=1{,}2323\ldots$: $100x-x=122$.`, r`$99x=122$.`, r`$\dfrac{122}{99}$`),
        q(r`Calcule $\dfrac{0{,}5\cdot0{,}4}{0{,}02}$.`, r`$0{,}5\cdot0{,}4=0{,}2$.`, r`$\frac{0{,}2}{0{,}02}$.`, r`$10$`),
        q(r`Qual é maior: $\dfrac{7}{9}$ ou $0{,}78$?`, r`$\frac79=0{,}777\ldots$`, r`Compare as casas.`, r`$0{,}78$`),
        q(r`Calcule $\left(\dfrac23\right)^{-2}$.`, r`Expoente negativo inverte.`, r`$\left(\frac32\right)^2$.`, r`$\dfrac94$`),
      ],
    ],
  },

  "porcentagem-e-juros": {
    exercises: [
      [
        q(r`Quanto é $20\%$ de $150$?`, r`$0{,}2\cdot150$.`, r`$30$.`, r`$30$`),
        q(r`$30$ é que porcentagem de $120$?`, r`$\frac{30}{120}$.`, r`$0{,}25$.`, r`$25\%$`),
        q(r`Um preço de $200$ sobe $10\%$. Qual é o novo preço?`, r`Fator $1{,}1$.`, r`$200\cdot1{,}1$.`, r`$220$`),
      ],
      [
        q(r`Um produto de $80$ tem $15\%$ de desconto. Quanto fica?`, r`Fator $0{,}85$.`, r`$80\cdot0{,}85$.`, r`$68$`),
        q(r`Dois aumentos seguidos de $10\%$ equivalem a que aumento?`, r`$1{,}1\cdot1{,}1$.`, r`$1{,}21$.`, r`$21\%$`),
        q(r`Quanto rendem $1000$ a juros simples de $2\%$ ao mês por $5$ meses?`, r`$J=Cit$.`, r`$1000\cdot0{,}02\cdot5$.`, r`$100$`),
      ],
      [
        q(r`Quanto vira $1000$ a juros compostos de $10\%$ ao ano em $2$ anos?`, r`$M=C(1+i)^t$.`, r`$1000\cdot1{,}21$.`, r`$1210$`),
        q(r`Um preço caiu de $50$ para $40$. Qual foi a variação percentual?`, r`$\frac{40-50}{50}$.`, r`$-0{,}2$.`, r`Queda de $20\%$`),
        q(r`Depois de uma queda de $20\%$, que aumento faz o preço voltar ao original?`, r`$0{,}8\cdot(1+x)=1$.`, r`$1+x=1{,}25$.`, r`$25\%$`),
      ],
      [
        q(r`Em quanto tempo um capital dobra a juros compostos de $10\%$ ao ano?`, r`$1{,}1^t=2$.`, r`$t=\frac{\ln2}{\ln1{,}1}$.`, r`$\approx7{,}3$ anos`),
        q(r`Qual taxa anual equivale a $1\%$ ao mês (juros compostos)?`, r`$1{,}01^{12}-1$.`, r`$1{,}1268-1$.`, r`$\approx12{,}68\%$ ao ano`),
        q(r`Um aumento de $20\%$ seguido de um desconto de $20\%$ dá que variação?`, r`$1{,}2\cdot0{,}8$.`, r`$0{,}96$.`, r`Queda de $4\%$`),
        q(r`Quanto vira $1000$ a $1\%$ ao mês, compostos, em $12$ meses?`, r`$1000\cdot1{,}01^{12}$.`, r`$1{,}01^{12}\approx1{,}1268$.`, r`$\approx1126{,}83$`),
      ],
    ],
  },

  "vetores-matrizes-e-sistemas": {
    exercises: [
      [
        q(r`Calcule $(1,2)+(3,-1)$.`, r`Some coordenada a coordenada.`, r`$(4,1)$.`, r`$(4,1)$`),
        q(r`Calcule $2\cdot(1,-3)$.`, r`Multiplique cada coordenada.`, r`$(2,-6)$.`, r`$(2,-6)$`),
        q(r`Calcule o módulo de $(3,4)$.`, r`$\sqrt{x^2+y^2}$.`, r`$\sqrt{25}$.`, r`$5$`),
      ],
      [
        q(r`Calcule $(1,2)\cdot(3,4)$.`, r`$x_1x_2+y_1y_2$.`, r`$3+8$.`, r`$11$`),
        q(r`Calcule $\det\begin{pmatrix}2&1\\3&4\end{pmatrix}$.`, r`$ad-bc$.`, r`$8-3$.`, r`$5$`),
        q(r`Calcule $\begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}1&0\\3&1\end{pmatrix}$.`, r`Linha por coluna.`, r`$\begin{pmatrix}1+6&0+2\\0+3&0+1\end{pmatrix}$.`, r`$\begin{pmatrix}7&2\\3&1\end{pmatrix}$`),
      ],
      [
        q(r`Resolva $x+y=5$, $x-y=1$.`, r`Some as equações.`, r`$2x=6$.`, r`$x=3$, $y=2$`),
        q(r`Ache a inversa de $\begin{pmatrix}2&1\\1&1\end{pmatrix}$.`, r`$\frac1{\det}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$, $\det=1$.`, r`Troque e mude sinais.`, r`$\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`),
        q(r`Qual é o ângulo entre $(1,0)$ e $(1,1)$?`, r`$\cos\theta=\frac{u\cdot v}{|u||v|}$.`, r`$\frac{1}{\sqrt2}$.`, r`$45^\circ$`),
      ],
      [
        q(r`Classifique o sistema $2x+y=3$, $4x+2y=6$.`, r`A segunda é o dobro da primeira.`, r`Uma equação só.`, r`Possível e indeterminado (infinitas soluções)`),
        q(r`Classifique o sistema $2x+y=3$, $4x+2y=7$.`, r`Dobre a primeira: $4x+2y=6$.`, r`$6\neq7$.`, r`Impossível (sem solução)`),
        q(r`Resolva $x+y+z=6$, $y+z=5$, $z=3$.`, r`De baixo para cima.`, r`$z=3$, $y=2$, $x=1$.`, r`$(1,2,3)$`),
        q(r`Calcule o determinante da matriz diagonal com $1$, $2$ e $3$ na diagonal.`, r`Produto da diagonal.`, r`$1\cdot2\cdot3$.`, r`$6$`),
      ],
    ],
  },

  "unidades-notacao": {
    exercises: [
      [
        q(r`Escreva $3500$ em notação científica.`, r`Uma casa antes da vírgula.`, r`$3{,}5\cdot10^3$.`, r`$3{,}5\cdot10^3$`),
        q(r`Quantos centímetros há em $1$ km?`, r`$1$ km $=1000$ m $=10^5$ cm.`, r`$1000\cdot100$.`, r`$10^5$ cm`),
      ],
      [
        q(r`Calcule $(2\cdot10^3)(3\cdot10^4)$.`, r`Multiplique as mantissas e some os expoentes.`, r`$6\cdot10^7$.`, r`$6\cdot10^7$`),
        q(r`Converta $5\ \mu$m para metros.`, r`$\mu=10^{-6}$.`, r`$5\cdot10^{-6}$.`, r`$5\cdot10^{-6}$ m`),
      ],
      [
        q(r`Converta $90$ km/h para m/s.`, r`Divida por $3{,}6$.`, r`$\frac{90}{3{,}6}$.`, r`$25$ m/s`),
        q(r`Qual é a ordem de grandeza de $8\cdot10^5$?`, r`Mantissa maior que $\sqrt{10}\approx3{,}16$ sobe uma ordem.`, r`$8>3{,}16$.`, r`$10^6$`),
      ],
      [
        q(r`Calcule $\dfrac{6\cdot10^8}{2\cdot10^{-2}}$.`, r`Divida as mantissas e subtraia os expoentes.`, r`$3\cdot10^{10}$.`, r`$3\cdot10^{10}$`),
        q(r`Quantos segundos há num ano, em ordem de grandeza?`, r`$365\cdot24\cdot3600\approx3{,}15\cdot10^7$.`, r`$3{,}15<3{,}16$.`, r`$10^7$ s`),
      ],
    ],
  },

  "vetores-basico": {
    exercises: [
      [
        q(r`Duas forças de $3$ N e $4$ N são perpendiculares. Qual é a resultante?`, r`Pitágoras.`, r`$\sqrt{9+16}$.`, r`$5$ N`),
        q(r`Decomponha uma força de $10$ N a $30^\circ$ com a horizontal.`, r`$F_x=F\cos\theta$, $F_y=F\sen\theta$.`, r`$10\cdot0{,}866$ e $10\cdot0{,}5$.`, r`$F_x\approx8{,}66$ N e $F_y=5$ N`),
      ],
      [
        q(r`Some os vetores $(2,3)$ e $(-1,4)$.`, r`Componente a componente.`, r`$(1,7)$.`, r`$(1,7)$`),
        q(r`Qual é a resultante de duas forças de $5$ N em sentidos opostos?`, r`Mesma direção, sentidos opostos: subtraia.`, r`$5-5$.`, r`$0$`),
      ],
      [
        q(r`Qual é a componente vertical de um vetor de módulo $10$ a $60^\circ$ com a horizontal?`, r`$10\sen60^\circ$.`, r`$10\cdot0{,}866$.`, r`$\approx8{,}66$`),
        q(r`Forças de $6$ N e $8$ N são perpendiculares. Qual é o ângulo da resultante com a de $6$ N?`, r`$\tg\theta=\frac86$.`, r`$\arctg\frac43$.`, r`$\approx53^\circ$`),
      ],
      [
        q(r`Entre que valores pode estar a resultante de forças de $3$ N e $5$ N?`, r`Mínima com sentidos opostos, máxima com o mesmo sentido.`, r`$5-3$ e $5+3$.`, r`Entre $2$ N e $8$ N`),
        q(r`Três forças de $10$ N fazem $120^\circ$ entre si. Qual é a resultante?`, r`Simetria.`, r`As componentes se cancelam.`, r`$0$`),
      ],
    ],
  },

  "movimento-uniforme": {
    exercises: [
      [
        q(r`Um carro percorre $100$ km em $2$ h. Qual é a velocidade média?`, r`$\frac{\Delta s}{\Delta t}$.`, r`$\frac{100}{2}$.`, r`$50$ km/h`),
        q(r`Com $s=10+5t$ (SI), onde está o móvel em $t=4$ s?`, r`Substitua.`, r`$10+20$.`, r`$30$ m`),
      ],
      [
        q(r`Dois carros a $60$ km/h e $40$ km/h vão um em direção ao outro, a $200$ km de distância. Em quanto tempo se encontram?`, r`Velocidade relativa $100$ km/h.`, r`$\frac{200}{100}$.`, r`$2$ h`),
        q(r`Quantos metros percorre um carro a $72$ km/h em $10$ s?`, r`$72$ km/h $=20$ m/s.`, r`$20\cdot10$.`, r`$200$ m`),
      ],
      [
        q(r`Um trem de $200$ m a $20$ m/s atravessa uma ponte de $300$ m. Quanto tempo leva?`, r`Precisa percorrer ponte mais trem.`, r`$\frac{500}{20}$.`, r`$25$ s`),
        q(r`Um carro vai a $60$ km/h e volta a $40$ km/h pela mesma estrada. Qual é a velocidade média da viagem?`, r`Distância total sobre tempo total (média harmônica).`, r`$\frac{2\cdot60\cdot40}{60+40}$.`, r`$48$ km/h`),
      ],
      [
        q(r`O carro A sai às 8 h a $60$ km/h; B sai do mesmo ponto às 9 h a $90$ km/h, na mesma direção. Quando e onde B alcança A?`, r`$60t=90(t-1)$, com $t$ em horas desde as 8 h.`, r`$t=3$.`, r`Às 11 h, a $180$ km da partida`),
        q(r`Um grito volta como eco $2$ s depois. Com o som a $340$ m/s, a que distância está o paredão?`, r`O som vai e volta.`, r`$\frac{340\cdot2}{2}$.`, r`$340$ m`),
      ],
    ],
  },

  "muv-queda-livre": {
    exercises: [
      [
        q(r`Um carro parte do repouso com $a=2$ m/s². Qual é a velocidade após $5$ s?`, r`$v=v_0+at$.`, r`$0+10$.`, r`$10$ m/s`),
        q(r`Um objeto cai do repouso por $2$ s ($g=10$). Qual é a velocidade?`, r`$v=gt$.`, r`$10\cdot2$.`, r`$20$ m/s`),
      ],
      [
        q(r`Um carro a $20$ m/s freia a $5$ m/s². Quanto percorre até parar?`, r`Torricelli: $0=v_0^2-2ad$.`, r`$d=\frac{400}{10}$.`, r`$40$ m`),
        q(r`De que altura cai um objeto que leva $3$ s para chegar ao chão ($g=10$)?`, r`$h=\frac12gt^2$.`, r`$5\cdot9$.`, r`$45$ m`),
      ],
      [
        q(r`Uma bola é lançada para cima a $30$ m/s ($g=10$). Qual é a altura máxima?`, r`$h=\frac{v_0^2}{2g}$.`, r`$\frac{900}{20}$.`, r`$45$ m`),
        q(r`Com que velocidade chega ao chão um objeto solto de $80$ m ($g=10$)?`, r`$v=\sqrt{2gh}$.`, r`$\sqrt{1600}$.`, r`$40$ m/s`),
      ],
      [
        q(r`Um carro vai de $0$ a $100$ km/h em $10$ s. Qual é a aceleração média?`, r`$100$ km/h $\approx27{,}8$ m/s.`, r`$\frac{27{,}8}{10}$.`, r`$\approx2{,}78$ m/s²`),
        q(r`Do alto de um prédio de $25$ m, lança-se uma pedra para cima a $20$ m/s ($g=10$). Quando ela chega ao chão?`, r`$-25=20t-5t^2$.`, r`$t^2-4t-5=0$: $t=5$.`, r`$5$ s`),
      ],
    ],
  },

  "leis-newton-basico": {
    exercises: [
      [
        q(r`Que força acelera $2$ kg a $3$ m/s²?`, r`$F=ma$.`, r`$2\cdot3$.`, r`$6$ N`),
        q(r`Qual é o peso de uma pessoa de $70$ kg ($g=10$)?`, r`$P=mg$.`, r`$70\cdot10$.`, r`$700$ N`),
      ],
      [
        q(r`Uma força resultante de $10$ N age sobre $5$ kg. Qual é a aceleração?`, r`$a=\frac Fm$.`, r`$\frac{10}5$.`, r`$2$ m/s²`),
        q(r`Um bloco de $10$ kg é puxado com $30$ N num piso com atrito de $10$ N. Qual é a aceleração?`, r`Resultante $30-10$.`, r`$\frac{20}{10}$.`, r`$2$ m/s²`),
      ],
      [
        q(r`Num elevador subindo com aceleração de $2$ m/s², quanto marca a balança de uma pessoa de $60$ kg ($g=10$)?`, r`$N=m(g+a)$.`, r`$60\cdot12$.`, r`$720$ N`),
        q(r`Blocos de $2$ kg e $3$ kg, encostados num piso liso, são empurrados por $10$ N. Qual é a força entre eles?`, r`$a=\frac{10}5=2$; o de trás empurra o da frente.`, r`$3\cdot2$.`, r`$6$ N`),
      ],
      [
        q(r`Qual é a aceleração de um bloco num plano inclinado de $30^\circ$ sem atrito ($g=10$)?`, r`$a=g\sen\theta$.`, r`$10\cdot0{,}5$.`, r`$5$ m/s²`),
        q(r`Na máquina de Atwood com massas de $3$ kg e $2$ kg ($g=10$), qual é a aceleração?`, r`$a=\frac{m_1-m_2}{m_1+m_2}g$.`, r`$\frac15\cdot10$.`, r`$2$ m/s²`),
      ],
    ],
  },

  "trabalho-energia-potencia": {
    exercises: [
      [
        q(r`Uma força de $10$ N desloca um corpo $5$ m na sua direção. Qual é o trabalho?`, r`$W=Fd$.`, r`$50$.`, r`$50$ J`),
        q(r`Qual é a energia cinética de $2$ kg a $3$ m/s?`, r`$\frac12mv^2$.`, r`$\frac12\cdot2\cdot9$.`, r`$9$ J`),
      ],
      [
        q(r`Qual é a energia potencial de $5$ kg a $10$ m de altura ($g=10$)?`, r`$mgh$.`, r`$5\cdot10\cdot10$.`, r`$500$ J`),
        q(r`Um aparelho usa $600$ J em $2$ min. Qual é a potência?`, r`$P=\frac Et$ com $t=120$ s.`, r`$\frac{600}{120}$.`, r`$5$ W`),
      ],
      [
        q(r`Com que velocidade chega ao chão um corpo solto de $20$ m ($g=10$, sem atrito)?`, r`$mgh=\frac12mv^2$.`, r`$v=\sqrt{400}$.`, r`$20$ m/s`),
        q(r`Que energia fica numa mola de $k=200$ N/m comprimida $0{,}1$ m?`, r`$\frac12kx^2$.`, r`$100\cdot0{,}01$.`, r`$1$ J`),
      ],
      [
        q(r`Um motor ergue $100$ kg a $10$ m em $20$ s ($g=10$). Qual é a potência útil?`, r`$\frac{mgh}{t}$.`, r`$\frac{10\,000}{20}$.`, r`$500$ W`),
        q(r`Um bloco de $2$ kg a $10$ m/s para por atrito. Qual é o trabalho do atrito?`, r`Variação da energia cinética.`, r`$0-\frac12\cdot2\cdot100$.`, r`$-100$ J`),
      ],
    ],
  },

  "termologia-basica": {
    exercises: [
      [
        q(r`Converta $25$ °C para kelvin.`, r`$T=\theta+273$.`, r`$25+273$.`, r`$298$ K`),
        q(r`Converta $212$ °F para Celsius.`, r`$\frac{\theta_C}{5}=\frac{\theta_F-32}{9}$.`, r`$\frac{180}9\cdot5$.`, r`$100$ °C`),
      ],
      [
        q(r`Quanto calor esquenta $1$ kg de água de $20$ °C a $80$ °C ($c=1$ cal/g·°C)?`, r`$Q=mc\Delta\theta$.`, r`$1000\cdot1\cdot60$.`, r`$60\,000$ cal ($60$ kcal)`),
        q(r`Uma barra de aço de $1$ m ($\alpha=1{,}2\cdot10^{-5}$ /°C) esquenta $100$ °C. Quanto ela dilata?`, r`$\Delta L=L_0\alpha\Delta\theta$.`, r`$1\cdot1{,}2\cdot10^{-5}\cdot100$.`, r`$1{,}2$ mm`),
      ],
      [
        q(r`Quanto calor funde $1$ kg de gelo a $0$ °C ($L=80$ cal/g)?`, r`$Q=mL$.`, r`$1000\cdot80$.`, r`$80\,000$ cal`),
        q(r`Misturam-se $1$ kg de água a $80$ °C e $1$ kg a $20$ °C. Qual é a temperatura final?`, r`Massas iguais: média.`, r`$\frac{80+20}2$.`, r`$50$ °C`),
      ],
      [
        q(r`Misturam-se $200$ g de água a $20$ °C e $100$ g a $80$ °C. Qual é a temperatura final?`, r`Média ponderada pelas massas.`, r`$\frac{200\cdot20+100\cdot80}{300}$.`, r`$40$ °C`),
        q(r`Em que temperatura as escalas Celsius e Fahrenheit marcam o mesmo número?`, r`$\frac x5=\frac{x-32}9$.`, r`$9x=5x-160$.`, r`$-40$`),
      ],
    ],
  },

  "ondas-eletricidade-basica": {
    exercises: [
      [
        q(r`Uma onda tem $\lambda=2$ m e $f=170$ Hz. Qual é a velocidade?`, r`$v=\lambda f$.`, r`$2\cdot170$.`, r`$340$ m/s`),
        q(r`Que corrente passa por $4\ \Omega$ ligado a $12$ V?`, r`$I=\frac VR$.`, r`$\frac{12}4$.`, r`$3$ A`),
      ],
      [
        q(r`Qual é o período de uma onda de $50$ Hz?`, r`$T=\frac1f$.`, r`$\frac1{50}$.`, r`$0{,}02$ s`),
        q(r`Qual é a potência de um aparelho de $220$ V que puxa $5$ A?`, r`$P=VI$.`, r`$220\cdot5$.`, r`$1100$ W`),
      ],
      [
        q(r`Qual é o comprimento de onda de uma luz de $5\cdot10^{14}$ Hz ($c=3\cdot10^8$ m/s)?`, r`$\lambda=\frac cf$.`, r`$6\cdot10^{-7}$ m.`, r`$600$ nm`),
        q(r`Quanta energia gasta uma lâmpada de $100$ W ligada por $10$ h?`, r`$E=Pt$.`, r`$0{,}1$ kW $\cdot10$ h.`, r`$1$ kWh`),
      ],
      [
        q(r`Uma corda de $0{,}5$ m com ondas a $200$ m/s: qual é a frequência fundamental?`, r`$f=\frac v{2L}$.`, r`$\frac{200}{1}$.`, r`$200$ Hz`),
        q(r`Qual é a resistência de um chuveiro de $4400$ W em $220$ V?`, r`$R=\frac{V^2}P$.`, r`$\frac{48\,400}{4400}$.`, r`$11\ \Omega$`),
      ],
    ],
  },
};
