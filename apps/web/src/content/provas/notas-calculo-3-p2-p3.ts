import type { ExamNotes } from "./types";

/**
 * Notas didáticas das P2 e P3 de Cálculo III da UFRJ (superfícies, Stokes,
 * Gauss, campos conservativos). Juntadas às questões em `index.ts`.
 */
const r = String.raw;

const SABER = r`**O que você precisa saber antes:**`;

export const calculo3P2P3Notes: ExamNotes = {
  "p2-2026-1": {
    "Questão 1": {
      understand: r`Integral de superfície **escalar** (com $dS$): some $\sqrt z$ sobre um pedaço do paraboloide, entre as alturas $1$ e $5$.

${SABER} (1) para um gráfico $z=g(x,y)$: $dS=\sqrt{1+g_x^2+g_y^2}\,dA$; (2) polares.`,
      hint: r`$dS=\sqrt{1+x^2+y^2}\,dA$ e $z=\frac{1+r^2}2$. Então $\sqrt z\cdot\sqrt{1+r^2}=\frac{1+r^2}{\sqrt2}$: a raiz some. A sombra é o anel $1\le r\le3$.`,
      pitfalls: [
        r`Integrar na sombra sem o fator $\sqrt{1+g_x^2+g_y^2}$.`,
        r`Errar a sombra: $1\le z\le5$ vira $1\le r^2\le9$, ou seja, $1\le r\le3$ (não $r$ de $0$ a $3$).`,
        r`Esquecer o $r$ de $dA$ em polares.`,
      ],
      takeaway: r`**Integral de superfície de um gráfico:** $\iint_Sf\,dS=\iint_Df(x,y,g)\sqrt{1+g_x^2+g_y^2}\,dA$. Ache a sombra $D$ traduzindo as condições em $z$ para $x,y$. Se aparecerem duas raízes parecidas, elas costumam se juntar e sumir.`,
    },
    "Questão 2": {
      understand: r`Integral de linha no contorno de um **triângulo no espaço**, com vértices nos três eixos. A prova manda usar Stokes.

${SABER} (1) Stokes: $\oint_\Gamma F\cdot dr=\iint_S(\nabla\times F)\cdot d\vec S$; (2) rotacional; (3) vetor área de um triângulo: $\frac12\overrightarrow{AB}\times\overrightarrow{AC}$.`,
      hint: r`O rotacional é constante, $(2,2,2)$. Use o próprio triângulo como superfície: o fluxo de um campo constante por uma superfície plana é campo $\cdot$ vetor área, e o vetor área é $\frac12\overrightarrow{AB}\times\overrightarrow{AC}=\frac12(3,2,6)$.`,
      pitfalls: [
        r`Parametrizar os três lados: funciona, mas são três integrais.`,
        r`Errar a ordem do produto vetorial: $\overrightarrow{AB}\times\overrightarrow{AC}$ segue o sentido $A\to B\to C$; invertendo, o sinal troca.`,
        r`Esquecer o $\frac12$: o produto vetorial dá a área do **paralelogramo**.`,
      ],
      takeaway: r`**Stokes com rotacional constante e curva plana:** a resposta é rotacional $\cdot$ (vetor área da superfície plana). Para um triângulo $ABC$, o vetor área é $\frac12\overrightarrow{AB}\times\overrightarrow{AC}$, já com o sentido certo para $A\to B\to C$.`,
    },
    "Questão 3": {
      understand: r`Integral de linha num campo enorme, ao longo de uma curva com "voltinhas" ($\sin(4\pi t)$, $\cos(4\pi t)$). Parametrizar é inviável.

${SABER} (1) reconhecer um gradiente; (2) teorema fundamental das integrais de linha.`,
      hint: r`O campo é $\nabla\varphi$ com $\varphi=e^{xy}\sin z+x^2z\ln(1+y^2)$. Só importam as pontas: $\gamma(0)=(1,1,1)$ e $\gamma(1)=(2,2,2)$.`,
      pitfalls: [
        r`Começar a parametrizar antes de olhar o campo.`,
        r`Errar as pontas: em $t=1$, $\sin4\pi=0$ e $\cos4\pi=1$.`,
        r`Esquecer que o potencial tem que bater nas **três** derivadas; confira cada uma.`,
      ],
      takeaway: r`**Curva horrível = o campo provavelmente é conservativo.** Procure $\varphi$ olhando cada termo como derivada de algo ($ye^{xy}\sin z$ é $\partial_x$ de $e^{xy}\sin z$...). Confira as três derivadas e calcule $\varphi(\text{fim})-\varphi(\text{início})$.`,
    },
    "Questão 4": {
      understand: r`Fluxo para fora pelo elipsoide **sem as tampinhas** de cima e de baixo. O campo tem $\frac1{x^2+y^2}$, que **explode no eixo $z$**, e o eixo atravessa o sólido.

${SABER} (1) Teorema de Gauss; (2) fechar uma superfície com tampas e descontar; (3) que Gauss só vale onde o campo é suave.`,
      hint: r`Separe $F=(x,y,0)+(0,0,\frac1{x^2+y^2})$. A primeira tem divergente $2$ e fluxo zero nas tampas: fluxo $=2\cdot$volume. A segunda tem divergente zero, e as contribuições das tampas de cima e de baixo se cancelam.`,
      pitfalls: [
        r`Aplicar Gauss com o campo todo: ele não existe no eixo $z$.`,
        r`Usar o volume do elipsoide inteiro: o sólido é cortado em $z=\pm h$.`,
        r`Esquecer que $(x,y,0)$ é horizontal e não atravessa as tampas.`,
      ],
      takeaway: r`**Campo com uma parte singular:** separe a parte suave (Gauss direto) da parte singular (divergente costuma ser zero; contorne a singularidade e veja quais pedaços se cancelam). Superfície aberta: feche com tampas e desconte o fluxo delas.`,
    },
  },

  "p2-2025-2": {
    "Questão 1": {
      understand: r`Integral de $z$ sobre um pedaço da semiesfera de raio $2\pi$, entre o equador e uma **espiral** na esfera.

${SABER} (1) $dS$ de um gráfico; (2) área em polares; (3) ler uma curva pela sombra no plano $xy$.`,
      hint: r`Na esfera de raio $R$, $dS=\frac Rz\,dA$. Então $z\,dS=R\,dA$ e a integral vira $R\cdot$ (área da sombra). A sombra fica entre $r=2\pi-\theta$ e $r=2\pi$.`,
      pitfalls: [
        r`Parametrizar a esfera em esféricas e tentar descrever a espiral em $\varphi$: muito mais difícil.`,
        r`Esquecer o $\frac12$ da área em polares: $\frac12\int\left(r_{\text{fora}}^2-r_{\text{dentro}}^2\right)d\theta$.`,
      ],
      takeaway: r`**Na esfera, $z\,dS=R\,dA$.** Qualquer integral de $z$ sobre um pedaço da esfera vira $R$ vezes a área da sombra. Curvas na esfera: olhe a projeção no plano $xy$.`,
    },
    "Questão 2": {
      understand: r`Integral de linha de um campo cheio de $\cos(xy^3)$ e potências, numa curva que é a interseção de um cilindro com um plano.

${SABER} (1) separar a parte gradiente; (2) parametrizar a interseção cilindro $\cap$ plano.`,
      hint: r`$F=\nabla\left(xy^2z^3+\sin(xy^3)+\frac{z^2}2\right)+(0,xy,0)$. A parte gradiente só depende das pontas $(0,0,0)$ e $(0,2,2)$. O resto é $\int xy\,dy$ com $x=\sin t$, $y=1-\cos t$.`,
      pitfalls: [
        r`Testar o rotacional, ver que não é zero e parametrizar tudo: dá para tirar a parte gradiente primeiro.`,
        r`Errar o intervalo: $x\ge0$ dá $t\in[0,\pi]$.`,
        r`Errar o sentido: "crescimento de $z$" é $t$ de $0$ a $\pi$.`,
      ],
      takeaway: r`**Campo grande, mas o rotacional é pequeno → campo $=$ gradiente $+$ resto simples.** Tire o gradiente (pontas) e integre só o resto. Interseção de cilindro $(x-a)^2+(y-b)^2=R^2$ com plano: parametrize o cilindro com $\cos t$, $\sin t$ e tire $z$ do plano.`,
    },
    "Questão 3": {
      understand: r`Fluxo pela semiesfera de cima de um campo com $e^{y^2}\cos z$ e $e^{x^2}\sin z$, que não dão para integrar direto.

${SABER} (1) Gauss; (2) fechar a superfície com um disco e descontar; (3) volume da meia bola, $\frac23\pi R^3$.`,
      hint: r`O divergente é $3$. Feche com o disco $z=0$ (normal para baixo). Gauss: $\text{fluxo}_S+\text{fluxo}_D=3\cdot\frac23\pi$. No disco, $F_z=1$, então $\text{fluxo}_D=-\pi$.`,
      pitfalls: [
        r`Esquecer que a normal do disco aponta **para baixo** (para fora da meia bola).`,
        r`Somar o fluxo do disco em vez de subtrair.`,
        r`Errar o divergente: os termos com exponencial não dependem da própria variável ($e^{y^2}\cos z$ não depende de $x$).`,
      ],
      takeaway: r`**Superfície aberta + campo feio → feche e use Gauss.** Receita: (1) divergente (os termos feios costumam sumir); (2) feche com a superfície mais simples (disco, plano); (3) $\text{fluxo}_S=\iiint\nabla\cdot F-\text{fluxo da tampa}$, com a tampa orientada para fora do sólido.`,
    },
    "Questão 4": {
      understand: r`Ache $A$, $B$ e $C$ para o campo ser conservativo e depois calcule a integral de $(0,0,0)$ a $(1,1,1)$.

${SABER} (1) no $\mathbb R^3$ todo: conservativo $\iff\nabla\times F=\vec0$, ou seja, $P_y=Q_x$, $P_z=R_x$, $Q_z=R_y$; (2) achar potencial.`,
      hint: r`Cada igualdade de derivadas cruzadas fixa uma constante: $P_y=Q_x$ dá $A$, $P_z=R_x$ dá $C$, $Q_z=R_y$ dá $B$. Potencial: $2\sin(xy^2)+3\cos(x^2z)-4\sin(yz^2)$.`,
      pitfalls: [
        r`Comparar só uma parte das derivadas: os termos com $\cos$ e com $\sin$ precisam bater ao mesmo tempo.`,
        r`Esquecer que $\varphi(0,0,0)$ não é zero: $3\cos0=3$.`,
      ],
      takeaway: r`**"Ache as constantes para ser conservativo":** iguale as três derivadas cruzadas. Depois, ache o potencial integrando componente por componente e só acrescentando o que ainda não apareceu.`,
    },
  },

  "p2-2025-1": {
    "Questão 1": {
      understand: r`Área de uma **calota esférica**: a parte da esfera unitária dentro do cone $z=a\sqrt{x^2+y^2}$. Pede a área em função de $a$ e o limite quando $a\to0^+$.

${SABER} (1) na esfera de raio 1, $dS=\sin\varphi\,d\varphi\,d\theta$; (2) cone vira $\varphi$ fixo.`,
      hint: r`O cone é $\tan\varphi_0=\frac1a$. Área $=2\pi(1-\cos\varphi_0)$, e $\cos\varphi_0=\frac a{\sqrt{1+a^2}}$ pelo triângulo de catetos $1$ e $a$.`,
      pitfalls: [
        r`Errar o ângulo: $z=ar$ dá $\tan\varphi=\frac rz=\frac1a$ (e não $a$).`,
        r`Esquecer o $\sin\varphi$ do elemento de área.`,
      ],
      takeaway: r`**Área de calota até o ângulo $\varphi_0$:** $2\pi R^2(1-\cos\varphi_0)$. Ângulo dado por tangente? Use o triângulo retângulo para tirar o cosseno. Limites "fazem sentido"? Confira com a geometria (aqui, vira a semiesfera).`,
    },
    "Questão 2": {
      understand: r`Integral de linha numa curva na esfera (cortada pelos planos $z=\pm x$), com um campo que tem $x^2+y^2+z^2$ no denominador. A prova manda usar Stokes.

${SABER} (1) Stokes; (2) que a integral de linha só usa o campo **na curva**; (3) área de elipse $\pi ab$.`,
      hint: r`Na curva, $x^2+y^2+z^2=1$: troque o campo por $(-y,x,z^2)$, que é suave. O rotacional é $(0,0,2)$, e o fluxo é $2\cdot$ (área da sombra). A sombra é a elipse $2x^2+y^2\le1$, de área $\frac\pi{\sqrt2}$.`,
      pitfalls: [
        r`Aplicar Stokes com o campo original numa superfície que passa pela origem.`,
        r`Errar a sombra: substituindo $z^2=x^2$ na esfera, $2x^2+y^2=1$.`,
      ],
      takeaway: r`**Truque do "campo limpo":** a integral de linha só enxerga o campo sobre a curva. Se a curva está numa esfera, troque $x^2+y^2+z^2$ por $R^2$ antes de usar Stokes. Rotacional $(0,0,c)$ e superfície-gráfico: fluxo $=c\cdot$ área da sombra.`,
    },
    "Questão 3": {
      understand: r`O trabalho de um campo de $A$ a $B$ por uma **curva qualquer**. Se vale para qualquer curva, o campo tem que ser conservativo.

${SABER} achar potencial e teorema fundamental das integrais de linha.`,
      hint: r`$F=\nabla\left(e^{xyz}+\frac{y^3}3\right)$. Nas duas pontas $xyz=1$, então a exponencial se cancela e sobra $\frac13-\left(-\frac13\right)$.`,
      pitfalls: [
        r`Tentar escolher uma curva e parametrizar: não precisa.`,
        r`Esquecer o $\frac{y^3}3$ que vem do $y^2$ sobrando.`,
        r`Errar $(-1)^3=-1$ no ponto $A$.`,
      ],
      takeaway: r`**"Curva qualquer" no enunciado = campo conservativo.** Ache o potencial e avalie nas pontas.`,
    },
    "Questão 4": {
      understand: r`Fluxo pela fronteira de uma região (entre duas esferas, abaixo de um cone, no 1º octante) **menos uma das faces**.

${SABER} (1) Gauss; (2) esféricas; (3) fluxo por uma face plana.`,
      hint: r`Gauss na fronteira toda: $3\cdot\text{Vol}$, com o volume em esféricas ($1\le\rho\le2$, $\frac\pi4\le\varphi\le\frac\pi2$, $0\le\theta\le\frac\pi2$). Depois subtraia o fluxo pela face $y=0$, com normal $-\hat j$.`,
      pitfalls: [
        r`Errar o cone: $z\le\sqrt{x^2+y^2}$ é **abaixo** do cone, $\varphi\ge\frac\pi4$.`,
        r`Errar a normal da face $y=0$: para fora da região (que tem $y\ge0$) é $-\hat j$.`,
        r`Esquecer que as outras faces planas (como $x=0$ e $z=0$) continuam em $\Sigma$.`,
      ],
      takeaway: r`**Fronteira "menos uma face":** $\text{fluxo}_\Sigma=\iiint\nabla\cdot F\,dV-\text{fluxo pela face que falta}$ (com a normal para fora). Para faces planas, a normal é $\pm$ um vetor da base, e o fluxo vira uma integral dupla simples.`,
    },
  },

  "p2-2024-1": {
    "Questão 1": {
      understand: r`Área de uma "parede" curva: o cilindro parabólico $x=1-y^2$, entre $z=0$ e $z=y$.

${SABER} (1) para $x=g(y,z)$: $dS=\sqrt{1+g_y^2+g_z^2}\,dy\,dz$; (2) substituição.`,
      hint: r`Use $y$ e $z$ como parâmetros: $dS=\sqrt{1+4y^2}\,dy\,dz$, com $0\le z\le y$. Integrando $z$ primeiro aparece o $y$ que a substituição $u=1+4y^2$ pede.`,
      pitfalls: [
        r`Projetar no plano $xy$: a parede é vertical e a projeção é uma curva (área zero).`,
        r`Integrar $y$ primeiro: a substituição não funciona.`,
      ],
      takeaway: r`**Projete a superfície no plano onde ela "aparece de frente".** Se a superfície é $x=g(y,z)$, use $y,z$ como parâmetros. Escolha a ordem de integração que faz aparecer o fator para a substituição.`,
    },
    "Questão 2": {
      understand: r`(a) Ache $\alpha$ para a integral não depender do caminho; (b) calcule a integral para esse $\alpha$.

${SABER} independência do caminho $\iff$ conservativo $\iff$ rotacional zero (no $\mathbb R^3$ todo).`,
      hint: r`As condições com $z$ são automáticas. Só $P_y=Q_x$ importa: $-\alpha(x^2+xy)=x^2+xy$, então $\alpha=-1$. Potencial: $\frac{x^3y}3+\frac{x^2y^2}4+z^2$.`,
      pitfalls: [
        r`Esquecer a parte $z^2$ do potencial (vem de $R=2z$).`,
        r`Errar o sinal de $\alpha$.`,
      ],
      takeaway: r`**Independente do caminho = conservativo.** Iguale as derivadas cruzadas para achar a constante, monte o potencial e avalie nas pontas.`,
    },
    "Questão 3": {
      understand: r`Integral de linha numa **espiral no paraboloide**, que não é fechada. A prova manda usar Stokes.

${SABER} (1) Stokes; (2) fechar a curva com um caminho de volta; (3) $d\vec S$ de um gráfico com normal para cima.`,
      hint: r`O rotacional é $(0,0,2)$. Feche a espiral com um meridiano do paraboloide de volta à origem. O fluxo é $2\cdot$ (área da sombra, $\frac12\int_0^{3\pi/2}\theta^2d\theta$). Depois desconte o meridiano.`,
      pitfalls: [
        r`Usar Stokes numa curva aberta sem fechar.`,
        r`Esquecer de descontar o caminho de volta.`,
        r`Errar a área da sombra: em polares, a espiral é $r=\theta$, então a área é $\frac12\int\theta^2\,d\theta$.`,
      ],
      takeaway: r`**Stokes em curva aberta:** feche com um caminho simples (onde o campo é fácil), aplique Stokes na superfície cercada e desconte o caminho que você colocou. Uma conferência: separe gradiente $+$ resto.`,
    },
    "Questão 4": {
      understand: r`Fluxo para fora pela fronteira de uma **casca esférica** ($1\le\rho\le3$).

${SABER} (1) Gauss; (2) simetria: função ímpar numa região simétrica integra zero.`,
      hint: r`O divergente é $6z-x\sin(xy)$. A casca é simétrica: $z$ é ímpar em $z$, e $x\sin(xy)$ é ímpar em $y$. Fluxo $=0$.`,
      pitfalls: [
        r`Fazer a integral tripla em esféricas: funciona, mas a simetria resolve na hora.`,
        r`Errar a derivada de $\cos(xy)$ em $y$: $-x\sin(xy)$.`,
      ],
      takeaway: r`**Antes de integrar, procure simetria.** Região simétrica em relação a um plano coordenado + integrando ímpar naquela variável = zero.`,
    },
  },

  "p2-2023-1": {
    "Questão 1": {
      understand: r`Área de um pedaço do **cone** $z=\sqrt{x^2+y^2}$, entre o plano $z=1$ e o plano inclinado $x+2z=3$.

${SABER} (1) no cone de 45°, $dS=\sqrt2\,dA$; (2) completar quadrado para reconhecer elipse; (3) área de elipse $\pi ab$.`,
      hint: r`Área $=\sqrt2\cdot$ (área da sombra). A sombra é a elipse $\frac{(x+1)^2}4+\frac{y^2}3\le1$ **menos** o disco unitário. Área da sombra: $2\sqrt3\,\pi-\pi$.`,
      pitfalls: [
        r`Elevar ao quadrado sem cuidado: só vale porque $3-x>0$ na região.`,
        r`Esquecer de checar que o disco unitário está dentro da elipse.`,
        r`Esquecer o $\sqrt2$.`,
      ],
      takeaway: r`**Área no cone $z=\sqrt{x^2+y^2}$ = $\sqrt2\times$ área da sombra.** Para achar a sombra, substitua $z=r$ nas outras condições. Plano inclinado cortando o cone dá elipse na sombra.`,
    },
    "Questão 2": {
      understand: r`Integral de linha na curva cilindro $\cap$ plano, com campo que tem $e^z$. A prova manda usar Stokes.

${SABER} (1) Stokes; (2) para $z=g(x,y)$ com normal para cima, $d\vec S=(-g_x,-g_y,1)\,dA$.`,
      hint: r`Superfície: o pedaço do plano $z=1-x-y$ sobre o disco. $d\vec S=(1,1,1)\,dA$. No produto com o rotacional, os $e^z$ se cancelam e sobra $-5r^2$.`,
      pitfalls: [
        r`Escolher o pedaço do cilindro como superfície: o plano é muito mais simples.`,
        r`Errar a normal: projeção anti-horária pede normal para cima.`,
        r`Esquecer o $r$ de $dA$: $\int-5r^2\cdot r\,dr$.`,
      ],
      takeaway: r`**Stokes: escolha a superfície mais simples com aquela borda** (quase sempre um pedaço de plano). Faça o produto escalar antes de integrar: termos feios costumam se cancelar.`,
    },
    "Questão 3": {
      understand: r`Fluxo pela fronteira de um **cilindro sólido**, com normal **para dentro**.

${SABER} (1) Gauss; (2) coordenadas cilíndricas.`,
      hint: r`Divergente: $4(x^2+y^2)=4r^2$. Integral em cilíndricas: $4\pi hR^4$. Normal para dentro: troque o sinal.`,
      pitfalls: [
        r`Esquecer que a normal é **para dentro**: Gauss dá o fluxo para fora.`,
        r`Esquecer o $r$ de $dV$: $4r^2\cdot r\,dr$.`,
      ],
      takeaway: r`**Gauss sempre dá o fluxo para fora.** Se o enunciado pedir para dentro, troque o sinal no fim. Leia a orientação com atenção.`,
    },
    "Questão 4": {
      understand: r`Integral de linha numa curva (parábola cortada por um plano), orientada pelo crescimento de $z$.

${SABER} (1) achar potencial; (2) achar as pontas de uma curva definida por desigualdade.`,
      hint: r`$\varphi=xye^z+xz-\frac{2y}3$. As pontas são onde $y=0$: $(1,0,0)$ e $(-1,0,2)$. Como $z$ cresce, vai de $(1,0,0)$ a $(-1,0,2)$.`,
      pitfalls: [
        r`Ir no sentido de $x$ crescente: dá $+2$, com o sinal errado.`,
        r`Esquecer o termo $xz$ do potencial.`,
      ],
      takeaway: r`**Orientação dada por uma coordenada ("crescimento de $z$"):** veja qual ponta tem o menor valor dessa coordenada; ela é o início. Campo conservativo: $\varphi(\text{fim})-\varphi(\text{início})$.`,
    },
  },

  "p2-2022-2": {
    "Questão 1": {
      understand: r`Integral de linha num círculo de raio 4 na altura $z=5$. A prova manda usar Stokes.

${SABER} Stokes e rotacional.`,
      hint: r`Superfície: o disco no plano $z=5$, com normal $\hat k$. Só importa a componente $z$ do rotacional, que é $z=5$. Resposta: $5\cdot16\pi$.`,
      pitfalls: [
        r`Escolher o cilindro como superfície: o disco é muito mais simples.`,
        r`Errar a componente $z$ do rotacional: $Q_x-P_y=2z-z=z$.`,
      ],
      takeaway: r`**Curva plana horizontal → Stokes com o disco.** Só a componente $z$ do rotacional importa, e muitas vezes ela é constante no disco.`,
    },
    "Questão 2": {
      understand: r`Integral de $x^2+y^2$ sobre o cone entre $z=0$ e $z=1$.

${SABER} no cone de 45°, $dS=\sqrt2\,dA$.`,
      hint: r`$dS=\sqrt2\,dA$, sombra $r\le1$. A integral é $\sqrt2\int_0^{2\pi}\int_0^1r^2\cdot r\,dr\,d\theta$.`,
      pitfalls: [
        r`Esquecer o $\sqrt2$.`,
        r`Esquecer o $r$ de $dA$.`,
      ],
      takeaway: r`**No cone $z=\sqrt{x^2+y^2}$: $dS=\sqrt2\,dA$.** Integral sobre o cone = $\sqrt2\times$ integral na sombra.`,
    },
    "Questão 3": {
      understand: r`Área do gráfico de $f=xy$ sobre o disco unitário.

${SABER} área de gráfico $=\iint\sqrt{1+f_x^2+f_y^2}\,dA$.`,
      hint: r`$f_x=y$, $f_y=x$: o integrando é $\sqrt{1+r^2}$. Polares e $u=1+r^2$.`,
      pitfalls: [
        r`Esquecer o $r$ de $dA$: é ele que permite a substituição.`,
        r`Responder a área do disco ($\pi$): o gráfico é uma "sela" e tem área maior que a sombra.`,
      ],
      takeaway: r`**Área de gráfico:** $\iint\sqrt{1+f_x^2+f_y^2}\,dA$. Se der função de $x^2+y^2$, vá de polares.`,
    },
    "Questão 4": {
      understand: r`Integral de linha numa curva com $\cos^3t$ e $\sin^5t$. Parametrizar é um pesadelo.

${SABER} achar potencial.`,
      hint: r`$\varphi=x^2yz^3+e^{xy}+\sin z$. Pontas: $(1,0,0)$ e $\left(0,1,\frac\pi2\right)$.`,
      pitfalls: [
        r`Parametrizar sem testar se é conservativo.`,
        r`Esquecer que $e^0=1$ nas duas pontas.`,
      ],
      takeaway: r`**Sempre teste se é conservativo antes de parametrizar.**`,
    },
    "Questão 5": {
      understand: r`Fluxo para fora de $U=\rho^2(x,y,z)$ pela superfície **fechada** hemisfério + disco.

${SABER} (1) Gauss; (2) esféricas.`,
      hint: r`Divergente: $5\rho^2$. Em esféricas na meia bola ($0\le\rho\le1$, $0\le\varphi\le\frac\pi2$): $5\int_0^{2\pi}\int_0^{\pi/2}\int_0^1\rho^4\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi$.`,
      pitfalls: [
        r`Errar o divergente: $\frac{\partial}{\partial x}(\rho^2x)=\rho^2+2x^2$ (regra do produto).`,
        r`Esquecer o $\rho^2$ de $dV$.`,
      ],
      takeaway: r`**Superfície fechada → Gauss.** Campo do tipo $\rho^n(x,y,z)$ tem divergente $(n+3)\rho^n$.`,
    },
  },

  "p2-2022-1": {
    "Questão 1": {
      understand: r`Área de um pedaço do cone entre dois **cilindros** (um em volta do eixo $y$, outro em volta do eixo $x$).

${SABER} (1) no cone, $dS=\sqrt2\,dA$; (2) área de elipse $\pi ab$.`,
      hint: r`No cone $z^2=x^2+y^2$. Os cilindros viram elipses na sombra: $2x^2+y^2\ge1$ e $x^2+2y^2\le4$. Área da sombra: $2\sqrt2\,\pi-\frac\pi{\sqrt2}$.`,
      pitfalls: [
        r`Esquecer de substituir $z^2=x^2+y^2$ nos cilindros.`,
        r`Esquecer de checar que a elipse pequena está dentro da grande.`,
      ],
      takeaway: r`**Superfície no cone cortada por outras superfícies:** substitua $z^2=x^2+y^2$ nas condições para achar a sombra. Área $=\sqrt2\cdot$ área da sombra.`,
    },
    "Questão 2": {
      understand: r`Fluxo por um "copo" (cilindro com fundo de paraboloide), aberto em cima.

${SABER} (1) Gauss; (2) fluxo por um plano inclinado.`,
      hint: r`Feche com a tampa (o plano). Divergente $3$, volume do copo $28\pi$, total $84\pi$. Fluxo pela tampa: $36\pi$. Resposta: $84\pi-36\pi$.`,
      pitfalls: [
        r`Não perceber que tudo é centrado em $x=2$: troque $u=x-2$.`,
        r`Esquecer que o termo $\frac u2$ integra zero no disco.`,
      ],
      takeaway: r`**Copo aberto → feche com a tampa, Gauss, desconte a tampa.** Desloque a origem para o centro da figura.`,
    },
    "Questão 3": {
      understand: r`Integral de linha na **curva de Viviani** (esfera $\cap$ cilindro), com um campo que tem $x^2+y^2+z^2$ no denominador.

${SABER} (1) "limpar" o campo na curva; (2) gradiente numa curva fechada integra zero.`,
      hint: r`Na esfera, o denominador é $1$. O termo $\ln(1+e^{y^2})dy$ é gradiente e some na curva fechada. Sobra $\oint(-z\,dx+x\,dz)=-\int\cos^3t\,dt$.`,
      pitfalls: [
        r`Tentar integrar $\ln(1+e^{y^2})$.`,
        r`Esquecer que a curva é fechada.`,
      ],
      takeaway: r`**Na curva, troque o que for constante** ($x^2+y^2+z^2=1$). Termos $g(y)\,dy$ numa curva fechada integram zero.`,
    },
    "Questão 4": {
      understand: r`Trabalho de uma força ao longo de uma curva parametrizada com $\sin t$ e $\cos t$.

${SABER} separar a parte gradiente.`,
      hint: r`$F=\nabla(xy^2z)+(5e^{x^2},0,\cos z^2)$, e o resto também é gradiente. As pontas têm $x=0$ e $z=1$. Trabalho $=0$.`,
      pitfalls: [
        r`Tentar integrar $e^{x^2}$.`,
        r`Esquecer que as pontas têm o mesmo $x$ e $z$.`,
      ],
      takeaway: r`**Termos $f(x)\,dx$, $g(z)\,dz$ são gradientes.** Se as pontas coincidem nessas coordenadas, a contribuição é zero.`,
    },
  },

  "p3-2024-2": {
    "Questão 1": {
      understand: r`Pede uma parametrização do pedaço do paraboloide entre dois cones, o vetor normal e a área.

${SABER} (1) parametrizar gráfico em polares; (2) $\vec N=\varphi_r\times\varphi_\theta$ e $dS=|\vec N|\,dr\,d\theta$.`,
      hint: r`$\varphi(r,\theta)=\left(r\cos\theta,r\sin\theta,4-\frac{r^2}2\right)$. Os cones cortam em $r=1$ e $r=2$. $|\vec N|=r\sqrt{1+r^2}$.`,
      pitfalls: [
        r`Errar os cortes: resolva $4-\frac{r^2}2=r$ e $4-\frac{r^2}2=\frac72r$.`,
        r`Esquecer que $|\vec N|$ já inclui o "$r$".`,
      ],
      takeaway: r`**Parametrização em polares de $z=g(r)$:** $\varphi=(r\cos\theta,r\sin\theta,g(r))$. Normal $=\varphi_r\times\varphi_\theta$, área $=\iint|\vec N|$.`,
    },
    "Questão 2": {
      understand: r`Integral de $z^2$ sobre a esfera de raio 4 **fora** do cilindro de raio 2.

${SABER} parametrização esférica e $|\vec N|=R^2\sin\varphi$.`,
      hint: r`Fora do cilindro: $4\sin\varphi\ge2$, ou seja, $\frac\pi6\le\varphi\le\frac{5\pi}6$. Integral: $\int\int16\cos^2\varphi\cdot16\sin\varphi$.`,
      pitfalls: [
        r`Errar o intervalo: "fora do cilindro" é a faixa do meio.`,
        r`Esquecer o $R^2=16$ em $|\vec N|$.`,
      ],
      takeaway: r`**Esfera de raio $R$:** $dS=R^2\sin\varphi\,d\varphi\,d\theta$. Cilindro $x^2+y^2=a^2$ vira $R\sin\varphi=a$.`,
    },
    "Questão 3": {
      understand: r`A superfície é a rotação de uma reta em torno do eixo $z$ (um **cone**). Pede parametrização, normal com a orientação certa e o fluxo.

${SABER} (1) superfície de revolução; (2) fluxo $=\iint F\cdot\vec N\,dr\,d\theta$.`,
      hint: r`Cone $z=r-4$: $\varphi=(r\cos\theta,r\sin\theta,r-4)$, $\vec N=(-r\cos\theta,-r\sin\theta,r)$. Os termos com $\cos^3\theta$ e $\sin^3\theta$ integram zero.`,
      pitfalls: [
        r`Errar a orientação: a normal precisa ter terceira componente positiva.`,
        r`Integrar os termos com $\cos^3\theta$: dão zero de $0$ a $2\pi$.`,
      ],
      takeaway: r`**Rotação de $z=f(x)$ em torno do eixo $z$:** troque $x$ por $r$. Confira a orientação de $\vec N$ e troque a ordem do produto vetorial se precisar.`,
    },
    "Questão 4": {
      understand: r`Fluxo pela metade de baixo de um elipsoide, com normal para baixo, usando Gauss.

${SABER} (1) Gauss; (2) volume de elipsoide $\frac43\pi abc$; (3) área de elipse.`,
      hint: r`Divergente $2$. Feche com a tampa em $z=2$ (normal $+\hat k$). Gauss: $2\cdot\frac12\cdot\frac43\pi\cdot6=8\pi$. Tampa: $6\cdot3\pi=18\pi$. Resposta: $8\pi-18\pi$.`,
      pitfalls: [
        r`Errar o divergente: os termos feios não dependem da variável em que são derivados.`,
        r`Esquecer que a tampa está em $z=2$, onde $F_z=6$.`,
      ],
      takeaway: r`**Meio elipsoide → feche com a tampa e use Gauss.** Na tampa, só $F_z$ importa.`,
    },
  },
};
