import type { ExamNotes } from "./types";

/**
 * Notas didáticas das provas finais (PF) de Cálculo III da UFRJ. A PF mistura
 * a matéria toda: integrais duplas e triplas, Green, Stokes e Gauss.
 * Juntadas às questões em `index.ts`.
 */
const r = String.raw;

const SABER = r`**O que você precisa saber antes:**`;

export const calculo3PFNotes: ExamNotes = {
  "pf-2026-1": {
    "Questão 1": {
      understand: r`A região é escrita como um **produto $\le0$** de duas expressões. Cada expressão é um círculo. Pede a área.

${SABER} (1) completar quadrado; (2) produto $\le0$ = sinais opostos; (3) área de segmento circular.`,
      hint: r`Produto $\le0$: dentro de um disco e fora do outro. Então $\text{área}=\text{área}(A)+\text{área}(B)-2\,\text{área}(A\cap B)$. Os círculos se cruzam em $x=1$; a lente vale $\pi-1$.`,
      pitfalls: [
        r`Achar que é só a interseção ou só a união: é a união **menos** a interseção (diferença simétrica).`,
        r`Subtrair a lente uma vez só: ela foi contada em $A$ e em $B$, então sai duas vezes.`,
        r`Esquecer que a reta $x=1$ passa pelo centro de $B$: metade da lente é meio disco de $B$.`,
      ],
      takeaway: r`**"Produto $\le0$" = dentro de uma curva e fora da outra.** Área $=$ soma das áreas $-2\times$ interseção. Para a interseção de dois círculos, corte pela reta que passa pelos pontos de encontro.`,
    },
    "Questão 2": {
      understand: r`Integral de linha do **campo do ângulo** $\frac{(-y,x)}{x^2+y^2}$ num arco de círculo que **não** está centrado na origem.

${SABER} (1) fora da origem, esse campo é $\nabla\theta$; (2) por isso a integral é a variação do ângulo polar ao longo da curva.`,
      hint: r`A integral é $\Delta\theta$: o ângulo começa em $\frac{7\pi}6$ (ponto $(-\sqrt3,-1)$) e, passando por cima da origem no sentido horário, termina em $-\frac\pi6$. $\Delta\theta=-\frac{4\pi}3$.`,
      pitfalls: [
        r`Calcular $\theta$ final como $\frac{11\pi}6$: o ângulo varia de forma contínua, e andando no sentido horário ele **diminui** até $-\frac\pi6$.`,
        r`Dizer que é zero porque o rotacional é zero: o domínio tem buraco.`,
        r`Errar o ângulo inicial: $(-\sqrt3,-1)$ está no 3º quadrante.`,
      ],
      takeaway: r`**Campo do ângulo:** $\int_C\frac{-y\,dx+x\,dy}{x^2+y^2}=$ variação do ângulo polar ao longo de $C$ (contando as voltas). Desenhe a curva e acompanhe o ângulo de perto.`,
    },
    "Questão 3": {
      understand: r`Integral de linha na borda de uma "superfície em leque": uma volta de hélice ligada à origem por dois segmentos. O campo tem $e^{x^2}$, $e^{y^2}$, $e^{z^2}$.

${SABER} (1) separar a parte gradiente; (2) parametrizar segmentos; (3) Stokes, para conferir.`,
      hint: r`$(e^{x^2},e^{y^2},e^{z^2})$ é gradiente e some na curva fechada. Sobra $(z,x,y)$, que tem rotacional $(1,1,1)$. Integre $(z,x,y)$ na hélice ($3\pi$) e nos dois segmentos ($-\pi$ e $0$).`,
      pitfalls: [
        r`Esquecer os dois segmentos: a hélice sozinha não é fechada.`,
        r`Tentar integrar $e^{x^2}$.`,
        r`Errar $\int_0^{2\pi}t\sin t\,dt=-2\pi$.`,
      ],
      takeaway: r`**A borda de uma superfície é tudo o que a cerca**, inclusive segmentos de ligação. Termos $f(x)\,dx$, $g(y)\,dy$, $h(z)\,dz$ são gradientes e somem em curva fechada.`,
    },
    "Questão 4": {
      understand: r`Fluxo para fora pela fronteira de um sólido, com um campo cheio de $\sec^2$, $\ln$, $\tan$ e $e^z\sin x$.

${SABER} (1) Gauss; (2) volume como integral dupla da altura; (3) escolher a ordem de integração.`,
      hint: r`O divergente dá **exatamente 1** (os termos feios se cancelam aos pares). O fluxo é o volume: $\iint_D ye^{xy}\,dA$. Integre em $x$ primeiro: $\int ye^{xy}dx=e^{xy}$.`,
      pitfalls: [
        r`Desistir no divergente: derive com calma, termo a termo, e os pares se cancelam.`,
        r`Integrar $y$ primeiro: $\int ye^{xy}dy$ pede partes e fica longo.`,
        r`Errar a região: $xy\ge1$ dentro de $[0,2]^2$ exige $y\ge\frac12$.`,
      ],
      takeaway: r`**Campo assustador em superfície fechada: calcule o divergente antes de qualquer coisa.** Muitas vezes sobra uma constante, e o fluxo vira constante $\times$ volume.`,
    },
  },

  "pf-2025-2": {
    "Questão 1": {
      understand: r`Uma curva dada por $(x^2+y^2)^{3/2}=xy$. Pede a equação em polares, o domínio de $\theta$, o esboço e a área cercada.

${SABER} (1) polares; (2) área $=\frac12\int\rho^2d\theta$; (3) média de $\sin^2$.`,
      hint: r`Fica $\rho=\frac12\sin2\theta$. Só vale onde $xy\ge0$: 1º e 3º quadrantes, duas pétalas. Área de uma pétala: $\frac12\int_0^{\pi/2}\frac14\sin^22\theta\,d\theta$.`,
      pitfalls: [
        r`Usar $\theta$ de $0$ a $2\pi$: no 2º e 4º quadrantes $\rho$ seria negativo.`,
        r`Esquecer de dobrar (duas pétalas).`,
        r`Esquecer o $\frac12$ da área em polares.`,
      ],
      takeaway: r`**Rosa $\rho=a\sin(n\theta)$:** ache onde $\rho\ge0$, conte as pétalas e calcule uma só com $\frac12\int\rho^2d\theta$. A média de $\sin^2$ num período é $\frac12$.`,
    },
    "Questão 2": {
      understand: r`Fluxo por uma **tigela** (paraboloide $z=x^2+y^2-4$, abaixo de $z=0$) de um campo que é uma carga pontual na origem mais $\frac{3z}4\hat k$. A origem fica **na borda**, não na tigela.

${SABER} (1) campo $\frac{(x,y,z)}{\rho^3}$ tem divergente zero fora da origem e fluxo $4\pi$ por uma esfera em volta dela; (2) Gauss com uma bolinha retirada.`,
      hint: r`Separe. O campo de carga: feche com o disco $z=0$ (fluxo zero ali) e tire uma meia bolinha da origem (fluxo $2\pi$ por ela). Pela tigela, com normal para cima, dá $-2\pi$. O resto, $(0,0,\frac{3z}4)$, direto: $-6\pi$.`,
      pitfalls: [
        r`Aplicar Gauss com a origem na borda sem tirar a bolinha.`,
        r`Errar o sinal: a normal pedida é para cima, oposta à normal "para fora" do sólido fechado.`,
        r`Esquecer que no plano $z=0$ o campo de carga é horizontal (fluxo zero).`,
      ],
      takeaway: r`**Campo de carga pontual $\frac{\vec r}{\rho^3}$:** fluxo $4\pi\times$ (fração de esfera em volta da origem que a superfície "enxerga"). Origem dentro: $4\pi$; na borda plana: $2\pi$; fora: $0$. Separe sempre a parte singular.`,
    },
    "Questão 3": {
      understand: r`Integral de $\sqrt{1+x^2+y^2}$ sobre a sela $z=xy$, dentro do cilindro $x^2+y^2=2x$.

${SABER} (1) $dS$ de um gráfico; (2) círculo pela origem em polares: $r=2\cos\theta$; (3) $\int\cos^4$.`,
      hint: r`$dS=\sqrt{1+x^2+y^2}\,dA$: as duas raízes se multiplicam e somem. Sobra $\iint_D(1+r^2)\,dA$, com $0\le r\le2\cos\theta$, $-\frac\pi2\le\theta\le\frac\pi2$.`,
      pitfalls: [
        r`Usar $\theta$ de $0$ a $2\pi$: o disco $(x-1)^2+y^2\le1$ só vive em $-\frac\pi2\le\theta\le\frac\pi2$.`,
        r`Errar $\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta=\frac{3\pi}8$.`,
      ],
      takeaway: r`**Se o integrando é $\sqrt{1+f_x^2+f_y^2}$, a prova quer que ele cancele com o $dS$.** Círculo $x^2+y^2=2ax$ em polares: $r=2a\cos\theta$, $|\theta|\le\frac\pi2$.`,
    },
    "Questão 4": {
      understand: r`Pede para decidir se dois campos são conservativos e calcular a integral do que for.

${SABER} (1) no $\mathbb R^3$, conservativo $\iff$ rotacional zero; (2) teorema fundamental das integrais de linha.`,
      hint: r`Em $\vec F$, o $\sin x$ na segunda componente estraga: $\nabla\times\vec F=(0,0,\cos x)$. Em $\vec G$, cada componente só depende da própria variável: é conservativo. Nas pontas $y=z=0$, então sobra $x^3$: $1-(-1)=2$.`,
      pitfalls: [
        r`Achar que precisa de primitiva para $s\cos(e^s)$: as integrais de $0$ a $0$ somem.`,
        r`Esquecer que uma derivada cruzada diferente já basta para "não conservativo".`,
      ],
      takeaway: r`**Campo em que cada componente depende só da própria variável é sempre conservativo.** Para "não conservativo", basta achar **uma** derivada cruzada diferente.`,
    },
  },

  "pf-2025-1": {
    "Questão 1": {
      understand: r`Área cercada por $(x-2y)^2+\frac{(2x+y)^2}4=1$, uma elipse girada.

${SABER} (1) mudança de variáveis linear; (2) área de elipse $\pi ab$.`,
      hint: r`Com $u=x-2y$, $v=2x+y$: elipse $u^2+\frac{v^2}4=1$, área $2\pi$. O jacobiano é $5$, então a área em $xy$ é $\frac{2\pi}5$.`,
      pitfalls: [
        r`Multiplicar por $5$ em vez de dividir.`,
        r`Tentar girar os eixos com seno e cosseno: funciona, mas é bem mais longo.`,
      ],
      takeaway: r`**Elipse girada:** chame de $u$ e $v$ o que está dentro dos quadrados. Área em $xy$ $=$ área em $uv$ $\div\left|\frac{\partial(u,v)}{\partial(x,y)}\right|$.`,
    },
    "Questão 2": {
      understand: r`Integral de $z^2+1$ na bola de raio $\sqrt5$ **sem** o cilindro de raio 1 que a atravessa.

${SABER} (1) coordenadas cilíndricas; (2) substituição $w=5-r^2$.`,
      hint: r`Cilíndricas: $1\le r\le\sqrt5$, $|z|\le\sqrt{5-r^2}$. Integre $z$ primeiro, depois troque $w=5-r^2$ (o $r\,dr$ vira $-\frac{dw}2$).`,
      pitfalls: [
        r`Usar esféricas: o cilindro fica feio.`,
        r`Esquecer o $r$ de $dV$.`,
        r`Errar os limites de $w$: $r=1\Rightarrow w=4$, $r=\sqrt5\Rightarrow w=0$.`,
      ],
      takeaway: r`**Bola com furo cilíndrico → cilíndricas.** Para cada $r$, $z$ vai de $-\sqrt{R^2-r^2}$ a $\sqrt{R^2-r^2}$. Potências de $\sqrt{R^2-r^2}$ vezes $r$: substitua $w=R^2-r^2$.`,
    },
    "Questão 3": {
      understand: r`Integral de linha numa elipse (plano $\cap$ cilindro), com um campo que tem $\frac1y$, $\frac x{y^2}$ e $\cos z$.

${SABER} (1) achar gradientes escondidos; (2) gradiente em curva fechada integra zero; (3) $\int_0^{2\pi}\sin^2=\int_0^{2\pi}\cos^2=\pi$.`,
      hint: r`$\left(\frac1y,-\frac x{y^2},0\right)=\nabla\frac xy$, e os termos $2$ e $\cos z$ também são gradientes. Sobra $\oint(z,0,xy)\cdot d\vec r$.`,
      pitfalls: [
        r`Não reconhecer $\nabla\frac xy$.`,
        r`Errar $\vec r\,'(t)=(-\sin t,-\cos t,\cos t)$.`,
      ],
      takeaway: r`**Curva fechada: tire tudo que for gradiente.** Procure derivadas de quocientes ($\frac xy$), de produtos e termos de uma variável só.`,
    },
    "Questão 4": {
      understand: r`Fluxo por uma "cápsula" fechada (meia esfera + cilindro + disco no fundo), com um campo que tem $\rho$ no denominador.

${SABER} (1) Gauss; (2) fluxo de um campo que gira em volta do eixo $z$.`,
      hint: r`Separe $\vec F=\frac{(-y,x,0)}\rho+(0,0,3z)$. A primeira parte é tangente a todas as faces (fluxo zero em cada uma). A segunda: $3\cdot$Volume $=3\cdot36\pi$.`,
      pitfalls: [
        r`Aplicar Gauss com o campo todo: ele não existe na origem, que está dentro.`,
        r`Errar o volume: meia bola $18\pi$ + cilindro de altura 2, $18\pi$.`,
      ],
      takeaway: r`**Campo que só gira em volta do eixo $z$ ($(-y,x,0)\times$ algo) tem fluxo zero por superfícies de revolução em volta desse eixo e por planos horizontais.** Separe e faça Gauss só na parte suave.`,
    },
  },

  "pf-2024-2": {
    "Questão 1": {
      understand: r`Volume do sólido sobre o meio disco $x^2+y^2\le1$, $y\ge0$, entre os planos $z=-1$ e $z=1-y$.

${SABER} volume $=\iint(\text{teto}-\text{chão})\,dA$ e polares.`,
      hint: r`Altura: $(1-y)-(-1)=2-y$. Volume $=2\cdot\frac\pi2-\iint y\,dA$, e $\iint y\,dA=\frac23$.`,
      pitfalls: [
        r`Usar só o teto ($1-y$) esquecendo o chão em $z=-1$.`,
        r`Esquecer o $r$ de $dA$ em $\iint y\,dA$.`,
      ],
      takeaway: r`**Volume entre dois planos sobre uma região plana:** integre a diferença das alturas. Separe em "constante $\times$ área" mais o resto.`,
    },
    "Questão 2": {
      understand: r`Integral de linha numa curva horrível de propósito.

${SABER} teste de conservativo e potencial.`,
      hint: r`$P_y=Q_x=2xy$: conservativo, com $f=\frac{x^2y^2}2$. Pontas: $(0,0)$ e $(-1,3)$.`,
      pitfalls: [
        r`Parametrizar a curva.`,
        r`Errar a ponta final: $\sin^2(2\pi)=0$, então $x=1-2=-1$.`,
      ],
      takeaway: r`**Curva horrível = sinal de campo conservativo.** Teste, ache o potencial e use as pontas.`,
    },
    "Questão 3": {
      understand: r`Fluxo para fora pela esfera $x^2+y^2+(z-1)^2=1$ (bola encostada na origem).

${SABER} (1) Gauss; (2) esfera pela origem em esféricas: $\rho\le2\cos\phi$.`,
      hint: r`Divergente: $x^2+y^2+z^2=\rho^2$. Integral: $\int\int\int_0^{2\cos\phi}\rho^4\sin\phi$, com $0\le\phi\le\frac\pi2$.`,
      pitfalls: [
        r`Usar $0\le\rho\le1$: a bola não está centrada na origem.`,
        r`Esquecer o $\rho^2$ de $dV$ (fica $\rho^4$).`,
      ],
      takeaway: r`**Bola encostada na origem → esféricas com $\rho\le2a\cos\phi$.** Ou desloque o centro, $z=1+w$, para conferir.`,
    },
    "Questão 4": {
      understand: r`Fluxo por uma faixa de cone ($z=1-r$, $\frac12\le r\le1$), com normal para fora, **sem** tampas.

${SABER} (1) parametrização em polares; (2) $\vec N=\varphi_r\times\varphi_\theta$; (3) fluxo $=\iint F\cdot\vec N\,dr\,d\theta$.`,
      hint: r`$\varphi=(r\cos\theta,r\sin\theta,1-r)$, $\vec N=(r\cos\theta,r\sin\theta,r)$ (aponta para fora). Integre $\vec F\cdot\vec N=r^2\cos^2\theta+2r^2\sin^2\theta+3r(1-r)$.`,
      pitfalls: [
        r`Usar Gauss: a superfície não é fechada (e fechar daria mais trabalho).`,
        r`Esquecer de conferir o sentido de $\vec N$.`,
        r`Dividir por $|\vec N|$: no fluxo, o $|\vec N|$ do $dS$ cancela com o do $\vec n$.`,
      ],
      takeaway: r`**Fluxo pela definição:** $\iint\vec F(\varphi)\cdot(\varphi_u\times\varphi_v)\,du\,dv$. Confira se a normal aponta para o lado pedido; se não, troque o sinal.`,
    },
  },

  "pf-2024-1": {
    "Questão 1": {
      understand: r`Duas integrais somadas, limitadas por duas parábolas deitadas. (a) uma integral só, com a ordem trocada; (b) o valor para uma $f$ que só depende de $y$.

${SABER} (1) trocar a ordem; (2) substituição $u=$ denominador.`,
      hint: r`Juntando: $0\le y\le1$, $2y^2\le x\le y^2+1$. Com $f(y)$, a integral em $x$ dá $f(y)(1-y^2)$, e $1-y^2$ é a derivada do denominador $1+3y-y^3$ dividida por 3.`,
      pitfalls: [
        r`Trocar quem está à esquerda: em $y=\frac12$, $2y^2=\frac12<y^2+1$.`,
        r`Não ver a derivada do denominador no numerador.`,
      ],
      takeaway: r`**Duas integrais somadas → uma só, trocando a ordem.** Se $f$ depende só de uma variável, integre primeiro na outra: aparece o comprimento, que costuma completar a substituição.`,
    },
    "Questão 2": {
      understand: r`Integral de $e^{(x^2+4y^2)^2}$ entre dois paraboloides elípticos dentro de um cilindro elíptico.

${SABER} (1) polares elípticas; (2) substituição $u=r^4$.`,
      hint: r`Tudo é função de $w=x^2+4y^2$. A altura é $3w$. Com $x=r\cos\theta$, $y=\frac r2\sin\theta$: $\int\int3r^2e^{r^4}\frac r2\,dr\,d\theta$.`,
      pitfalls: [
        r`Esquecer o $\frac12$ do jacobiano.`,
        r`Inverter teto e chão.`,
        r`Desconfiar de $e^{16}$: o número é enorme mesmo.`,
      ],
      takeaway: r`**Tudo em função de $x^2+4y^2$ → polares elípticas.** Integre $z$ primeiro (a altura) e depois a substituição aparece sozinha.`,
    },
    "Questão 3": {
      understand: r`Fluxo por um cilindro **deitado** (em volta do eixo $x$), com normal apontando **para o eixo**.

${SABER} (1) parametrizar cilindro em volta do eixo $x$; (2) orientação da normal.`,
      hint: r`$\varphi=(x,\sqrt2\cos t,\sqrt2\sin t)$; $\varphi_x\times\varphi_t=(0,-y,-z)$, que aponta para dentro ✓. Os termos $\cos^3t\sin t$ e $\sin^3t\cos t$ somem; sobra $-2\sin^2t$.`,
      pitfalls: [
        r`Usar a normal para fora: o enunciado pede **para o eixo**.`,
        r`Parametrizar como se fosse em volta do eixo $z$.`,
      ],
      takeaway: r`**Cilindro em volta do eixo $x$:** $(x,R\cos t,R\sin t)$. Sempre confira para onde aponta $\varphi_u\times\varphi_v$ comparando com o enunciado.`,
    },
    "Questão 4": {
      understand: r`(a) Onde o campo não existe; (b) o rotacional; (c) a integral numa hélice crescente.

${SABER} (1) potencial; (2) domínio de um campo.`,
      hint: r`Potencial: $f=-\frac1{\sqrt{x^2+y^2}}-\frac1z$. A curva não é fechada: vai de $(1,0,1)$ a $(1,0,e^{2\pi})$. Só a parte em $z$ muda.`,
      pitfalls: [
        r`Achar que é zero porque "dá uma volta": a curva **sobe** e não é fechada.`,
        r`Esquecer o plano $z=0$ no domínio.`,
      ],
      takeaway: r`**Rotacional zero + potencial definido na região da curva:** integral $=f(\text{fim})-f(\text{início})$. Confira se a curva fica dentro do domínio.`,
    },
  },

  "pf-2023-2": {
    "Questão 1": {
      understand: r`Integral de $ye^{x^2}$ com $x$ por dentro. (a) desenho; (b) ordem trocada; (c) valor.

${SABER} trocar a ordem e substituição.`,
      hint: r`Com $x$ por fora: $0\le y\le\sqrt x$. A integral em $y$ dá $\frac x2$, e $\int\frac x2e^{x^2}dx=\frac14e^{x^2}$.`,
      pitfalls: [
        r`Tentar integrar $e^{x^2}$ direto.`,
        r`Errar o limite: $x=y^2\iff y=\sqrt x$.`,
      ],
      takeaway: r`**$e^{x^2}$ na integral dupla → trocar a ordem.** É a questão mais clássica.`,
    },
    "Questão 2": {
      understand: r`Integral de $\sin(x^3)$ com $x$ por dentro.

${SABER} trocar a ordem e substituição.`,
      hint: r`A região fica abaixo de $y=x^2$. Trocando: $\int_0^1x^2\sin(x^3)\,dx$, com $u=x^3$.`,
      pitfalls: [
        r`Errar a região: $x\ge\sqrt y$ é $y\le x^2$ (abaixo da parábola).`,
        r`Esquecer o $\frac13$ da substituição.`,
      ],
      takeaway: r`**Sem primitiva? Troque a ordem.** O comprimento ($x^2$) é a derivada do que está dentro do seno.`,
    },
    "Questão 4": {
      understand: r`Fluxo pelo elipsoide de um campo que gira em volta do eixo $z$ (com $\rho^2$ no denominador) mais $2z\hat k$.

${SABER} (1) Gauss; (2) contornar a singularidade; (3) volume de elipsoide.`,
      hint: r`A parte que gira tem divergente zero e fluxo zero numa esferinha em volta da origem: contribui $0$. A parte $(0,0,2z)$: $2\cdot\frac43\pi\cdot2\cdot3\cdot2=32\pi$.`,
      pitfalls: [
        r`Aplicar Gauss com o campo todo.`,
        r`Errar os semieixos: $2$, $3$ e $2$.`,
      ],
      takeaway: r`**Campo singular dentro da superfície:** tire uma bolinha, use Gauss entre as duas superfícies e calcule o fluxo na bolinha (que costuma ser simples).`,
    },
  },

  "pf-2023-1": {
    "Questão 1": {
      understand: r`Volume entre duas esferas encostadas na origem, acima do cone de 45°.

${SABER} esféricas; esfera de raio $a$ centrada em $(0,0,a)$ vira $\rho=2a\cos\phi$.`,
      hint: r`$2\cos\phi\le\rho\le4\cos\phi$, $0\le\phi\le\frac\pi4$. Em $\rho$: $\frac{56}3\cos^3\phi$.`,
      pitfalls: [
        r`Escrever as esferas como $\rho=1$ e $\rho=2$.`,
        r`Errar o cone: $z=r$ é $\phi=\frac\pi4$, e "acima" é $\phi\le\frac\pi4$.`,
      ],
      takeaway: r`**Esferas encostadas na origem + cone → esféricas.** Monte $\rho$ entre as esferas e $\phi$ até o cone.`,
    },
    "Questão 2": {
      understand: r`Área de um **toro**: um círculo girando em volta do eixo $z$, sem tocar o eixo.

${SABER} (1) completar quadrado; (2) área de superfície de revolução; (3) Pappus (para conferir).`,
      hint: r`O círculo tem centro a distância $4$ do eixo e raio $2$. $dS=(\text{distância ao eixo})\cdot(\text{arco})$: $\int\int2(4+2\cos t)\,dt\,d\theta=32\pi^2$.`,
      pitfalls: [
        r`Esquecer o fator de distância ao eixo.`,
        r`Errar o centro: $y^2-8y+16$ dá $(y-4)^2$.`,
      ],
      takeaway: r`**Superfície de revolução:** área $=\int2\pi\cdot(\text{distância ao eixo})\,ds$. Pappus: comprimento da curva $\times$ caminho percorrido pelo centroide.`,
    },
    "Questão 3": {
      understand: r`Fluxo por uma faixa de esfera entre dois planos, pela definição (com parametrização).

${SABER} parametrização esférica e $\vec N=R^2\sin\phi\,(\ldots)$.`,
      hint: r`Na esfera, $\vec N=R\sin\phi\,(x,y,z)$ e $\vec F\cdot(x,y,z)$ simplifica para $z+z^2$. Os limites: $\frac\pi6\le\phi\le\frac{3\pi}4$.`,
      pitfalls: [
        r`Errar os ângulos: $\cos\phi=\frac{\sqrt3}2$ dá $\frac\pi6$ e $\cos\phi=-\frac{\sqrt2}2$ dá $\frac{3\pi}4$.`,
        r`Errar o sinal em $\cos^3\frac{3\pi}4=-\frac{\sqrt2}4$.`,
      ],
      takeaway: r`**Na esfera, a normal é radial:** $\vec F\cdot\vec N=R\sin\phi\,\left(\vec F\cdot(x,y,z)\right)$. Calcule $\vec F\cdot(x,y,z)$ antes: costuma simplificar muito.`,
    },
    "Questão 4": {
      understand: r`Integral de linha numa curva plano $\cap$ esfera, usando Stokes.

${SABER} (1) Stokes; (2) $d\vec S$ de um plano; (3) área de elipse.`,
      hint: r`Rotacional: $(-1,-2xz,-1)$. Com o plano $z=1-x$, $\vec N=(1,0,1)$: o produto dá $-2$. A sombra é a elipse $2x^2+y^2\le1$, de área $\frac\pi{\sqrt2}$.`,
      pitfalls: [
        r`Escolher a calota da esfera como superfície: o plano é muito mais simples.`,
        r`Errar a sombra: substitua $z-1=-x$ na esfera.`,
      ],
      takeaway: r`**Stokes com curva plano $\cap$ esfera:** use o pedaço do plano. Se o produto rotacional $\cdot\vec N$ for constante, a resposta é constante $\times$ área da sombra.`,
    },
  },
};
