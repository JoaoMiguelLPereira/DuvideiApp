import type { ExamNotes } from "./types";

/**
 * Notas didáticas das P1 de Cálculo III da UFRJ: o que a questão pede, uma
 * dica, onde a galera erra e a receita para levar para a prova. Ficam aqui,
 * separadas das resoluções, e são juntadas às questões em `index.ts`.
 * (A P1 2026.2 tem as notas direto no arquivo da prova.)
 */
const r = String.raw;

const SABER = r`**O que você precisa saber antes:**`;

export const calculo3P1Notes: ExamNotes = {
  "p1-2026-1": {
    "Questão 1": {
      understand: r`A integral vem escrita **em duas partes, com $y$ por fora**. Cada parte descreve um pedaço do plano limitado por arcos de círculo. (a) pede a mesma integral com $x$ por fora; (b) pede o valor para $f=\sqrt{x^2+y^2}$, usando polares.

${SABER} (1) reconhecer $x=-\sqrt{R^2-y^2}$ como metade de círculo; (2) completar quadrado ($x^2+y^2=2y$ é um círculo centrado em $(0,1)$); (3) polares, com $dA=r\,dr\,d\theta$.`,
      hint: r`Desenhe: é o **meio disco esquerdo de raio 2 com um "buraco"**, o meio disco esquerdo do círculo $x^2+(y-1)^2=1$. Na vertical, o buraco obriga a separar $-1\le x\le0$ em dois pedaços (abaixo e acima dele). Em polares, o buraco é $r\le2\sin\theta$.`,
      pitfalls: [
        r`Esquecer que, com $x$ por fora, a vertical que passa pelo buraco gera **duas** integrais em $y$ (abaixo e acima dele).`,
        r`Achar que o círculo pequeno é $r=2\cos\theta$. Ele está centrado no eixo $y$, então é $r=2\sin\theta$.`,
        r`Esquecer o $r$ do jacobiano: com $f=r$, o integrando em polares é $r\cdot r=r^2$, não $r$.`,
        r`Usar o buraco no ângulo errado: ele só existe para $\frac\pi2\le\theta\le\pi$; de $\pi$ a $\frac{3\pi}2$, $r$ começa em $0$.`,
      ],
      takeaway: r`**Trocar a ordem com região "furada":** desenhe, passe retas paralelas ao novo eixo e conte quantas vezes cada reta entra e sai da região. Cada entrada/saída vira um pedaço da integral. Em polares, círculo passando pela origem é sempre $r=2a\cos\theta$ (centro em $(a,0)$) ou $r=2a\sin\theta$ (centro em $(0,a)$).`,
    },
    "Questão 2": {
      understand: r`A região é cercada por **quatro curvas de duas famílias**: duas parábolas ($y=x^2$, $y=2x^2$) e duas elipses ($x^2+y^2=1$, $2x^2+y^2=1$). Em $x,y$ isso é impossível de descrever. A prova quer uma **mudança de variáveis** que transforme a região num quadrado.

${SABER} (1) mudança de variáveis com jacobiano $\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=1\Big/\left|\frac{\partial(u,v)}{\partial(x,y)}\right|$; (2) que entra o **módulo** do jacobiano.`,
      hint: r`Isole a constante de cada família: $v=\frac{y}{x^2}\in[1,2]$ e $w=\frac{1-y^2}{x^2}\in[1,2]$. Fatore $1-y^4=(1-y^2)(1+y^2)$: o integrando vira $v\cdot w\cdot\frac{1+y^2}{x^5}$, e esse último pedaço é (quase) o jacobiano.`,
      pitfalls: [
        r`Tentar descrever a região com limites em $x$ e $y$: são quatro curvas diferentes, não sai.`,
        r`Esquecer o **módulo** do jacobiano. No 2º quadrante $x<0$, então $x^5<0$ e o jacobiano é negativo; o módulo troca o sinal.`,
        r`Inverter a relação: $dx\,dy=\dfrac{dv\,dw}{\left|\partial(v,w)/\partial(x,y)\right|}$ (divide, não multiplica).`,
        r`Não conferir o sinal da resposta: o integrando é negativo na região toda, então $I<0$.`,
      ],
      takeaway: r`**Região limitada por duas famílias de curvas → cada família vira uma variável.** Receita: (1) escreva cada curva como "expressão $=$ constante"; (2) chame as expressões de $u$ e $v$; (3) calcule $\frac{\partial(u,v)}{\partial(x,y)}$ e procure esse pedaço no integrando; (4) use o módulo e confira o sinal no fim.`,
    },
    "Questão 3": {
      understand: r`É uma integral de linha de um campo **num meio círculo** (aberto), e a prova manda usar Green. Dois problemas: a curva não é fechada e o campo **explode na origem** (o denominador $9x^2+4y^2$ zera lá).

${SABER} (1) Teorema de Green e orientação da fronteira; (2) que Green só vale onde o campo é suave; (3) parametrizar elipse: $x=a\cos t$, $y=b\sin t$.`,
      hint: r`O rotacional do pedaço com denominador é **zero**; só sobra $\frac{\partial}{\partial x}\frac{x^2}2=x$. Feche a região **contornando a origem pela meia elipse $9x^2+4y^2=1$**: nela o denominador vale $1$ e a conta fica trivial. Os segmentos do eixo $x$ não contribuem.`,
      pitfalls: [
        r`Fechar com o segmento de $(-1,0)$ a $(1,0)$ e aplicar Green direto: o segmento passa pela origem, onde o campo não existe.`,
        r`Achar que "rotacional zero" significa integral zero. Com a origem envolvida, não significa.`,
        r`Errar o sentido: $C$ vai de $(-1,0)$ a $(1,0)$ **por cima**, ou seja, sentido **horário**. A elipse tem que ser percorrida no mesmo sentido ($t$ de $\pi$ até $0$).`,
        r`Esquecer que $\iint_Rx\,dA=0$ por simetria (região simétrica em relação ao eixo $y$, função ímpar em $x$).`,
      ],
      takeaway: r`**Campo com denominador do tipo $ax^2+by^2$ e singularidade na origem:** troque a curva pela elipse $ax^2+by^2=1$ (ou $=\varepsilon^2$), onde o denominador fica constante. Green na região entre as duas curvas mostra que as integrais são iguais (quando o rotacional ali é zero). Sempre confira o sentido de percurso.`,
    },
    "Questão 4": {
      understand: r`O sólido é a **lente** comum a duas bolas de raio 1 (centros $(0,0,0)$ e $(0,0,1)$), **tirando** uma bolinha de raio $\frac1{\sqrt3}$ que encosta na origem. Pede o volume.

${SABER} (1) coordenadas esféricas, com $dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$; (2) esfera que passa pela origem com centro em $(0,0,a)$ vira $\rho=2a\cos\varphi$.`,
      hint: r`Em esféricas as três esferas viram $\rho\le1$, $\rho\le2\cos\varphi$ e $\rho\ge\frac2{\sqrt3}\cos\varphi$. O teto troca em $\varphi=\frac\pi3$ (onde $1=2\cos\varphi$), e para $\varphi<\frac\pi6$ não sobra nada. Integre em dois pedaços: $[\frac\pi6,\frac\pi3]$ e $[\frac\pi3,\frac\pi2]$.`,
      pitfalls: [
        r`Integrar $\varphi$ desde $0$: para $\varphi<\frac\pi6$, a bolinha retirada cobre tudo (o "chão" fica acima do teto).`,
        r`Usar um teto só: o teto é $\rho=1$ até $\varphi=\frac\pi3$ e $\rho=2\cos\varphi$ depois.`,
        r`Esquecer o $\rho^2\sin\varphi$ de $dV$.`,
        r`Ir com $\varphi$ além de $\frac\pi2$: lá $\cos\varphi<0$ e $\rho\le2\cos\varphi$ não tem solução.`,
      ],
      takeaway: r`**Várias esferas passando pela origem → esféricas a partir da origem.** Receita: (1) escreva cada esfera como $\rho=\ldots$; (2) para cada $\varphi$, chão $=$ maior dos limites de baixo e teto $=$ menor dos de cima; (3) ache os ângulos onde o teto (ou o chão) troca e onde o intervalo some; (4) separe a integral nesses ângulos.`,
    },
  },

  "p1-2025-2": {
    "Questão 1": {
      understand: r`A integral está em $dx\,dy$ com o integrando $\cos^3x$ e limite inferior $\arcsin y$. Pede (a) o desenho da região, (b) a integral com a ordem trocada e (c) o valor.

${SABER} (1) que $x=\arcsin y$ é o mesmo que $y=\sin x$ para $0\le x\le\frac\pi2$; (2) trocar a ordem de integração; (3) substituição $u=\cos x$.`,
      hint: r`A região é a área **debaixo de $y=\sin x$**, de $0$ a $\frac\pi2$. Com $y$ por dentro, a integral em $y$ dá $\sin x\cos^3x$, e aí $u=\cos x$ resolve.`,
      pitfalls: [
        r`Achar que "à direita de $x=\arcsin y$" é "acima da curva". Como o seno é crescente, à direita é **abaixo**.`,
        r`Tentar integrar $\cos^3x$ em $x$ com limite $\arcsin y$: dá uma conta enorme. Trocar a ordem é o caminho.`,
        r`Errar o sinal da substituição: $\left[-\frac{\cos^4x}4\right]_0^{\pi/2}=0-\left(-\frac14\right)=+\frac14$.`,
      ],
      takeaway: r`**Limite com função inversa ($\arcsin$, $\ln$, $\sqrt{\ }$) → reescreva a curva com a função "normal" e troque a ordem.** Depois da troca, a integral de dentro costuma só multiplicar o integrando por um comprimento, e esse comprimento é exatamente o fator que faltava para uma substituição.`,
    },
    "Questão 2": {
      understand: r`O sólido fica entre um **paraboloide elíptico** (teto, $z=6-x^2-4y^2$) e um **cone elíptico** (chão, $z=\sqrt{x^2+4y^2}$). Pede o volume.

${SABER} (1) volume $=\iint(\text{teto}-\text{chão})\,dA$ sobre a sombra; (2) polares "elípticas" e o jacobiano delas.`,
      hint: r`Tudo depende de $x^2+4y^2$. Use $x=r\cos\theta$, $y=\frac r2\sin\theta$: então $x^2+4y^2=r^2$ e $dA=\frac r2\,dr\,d\theta$. Teto e chão se cruzam em $6-r^2=r$, ou seja, $r=2$.`,
      pitfalls: [
        r`Usar polares comuns: $x^2+4y^2$ não vira $r^2$, e a conta trava.`,
        r`Esquecer o $\frac12$ do jacobiano (vem do $\frac r2$ em $y$): o volume sairia o dobro.`,
        r`Errar a sombra: ela é onde teto e chão se encontram ($r=2$), não onde o teto toca $z=0$.`,
      ],
      takeaway: r`**Expressão do tipo $\frac{x^2}{a^2}+\frac{y^2}{b^2}$ → polares elípticas** $x=ar\cos\theta$, $y=br\sin\theta$, com $dA=ab\,r\,dr\,d\theta$. Para volume entre duas superfícies: iguale as duas para achar a sombra e integre (teto $-$ chão).`,
    },
    "Questão 3": {
      understand: r`É uma integral tripla de $\frac1{\sqrt{x^2+y^2+z^2}}=\frac1\rho$ numa região **dentro de um cone e entre duas esferas** que passam pela origem.

${SABER} (1) esféricas: $x^2+y^2+z^2=\rho^2$ e $dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$; (2) cone $z=k\sqrt{x^2+y^2}$ vira $\varphi$ constante; (3) esfera centrada em $(0,0,a)$ de raio $a$ vira $\rho=2a\cos\varphi$.`,
      hint: r`Cone: $\varphi=\frac\pi6$. Esferas: $\rho=2\cos\varphi$ e $\rho=6\cos\varphi$. Então $0\le\varphi\le\frac\pi6$, $2\cos\varphi\le\rho\le6\cos\varphi$, e o integrando vira $\frac1\rho\cdot\rho^2\sin\varphi=\rho\sin\varphi$.`,
      pitfalls: [
        r`Errar o ângulo do cone: $z=\sqrt3\,r$ dá $\tan\varphi=\frac1{\sqrt3}$, ou seja, $\varphi=\frac\pi6$ (e não $\frac\pi3$).`,
        r`Escrever as esferas como $\rho=1$ e $\rho=3$ (os raios). Elas **não** estão centradas na origem: são $\rho=2\cos\varphi$ e $\rho=6\cos\varphi$.`,
        r`Esquecer que o $\frac1\rho$ do integrando come um $\rho$ de $dV$: sobra $\rho\sin\varphi$.`,
      ],
      takeaway: r`**Cone + esferas pela origem → esféricas.** Receita: cone vira um ângulo $\varphi$ fixo, esfera centrada na origem vira $\rho=R$, esfera tangente à origem no eixo $z$ vira $\rho=2a\cos\varphi$. Monte $\rho$ por dentro (de uma superfície à outra), depois $\varphi$, depois $\theta$.`,
    },
    "Questão 4": {
      understand: r`Integral de linha de um campo ao longo de $y=\sin x$, de $x=0$ a $2\pi$. O termo $\sin(\sin(y^2))$ assusta: não tem primitiva.

${SABER} (1) teorema fundamental das integrais de linha ($\int_C\nabla\varphi\cdot dr=\varphi(B)-\varphi(A)$); (2) parametrizar um gráfico $y=g(x)$ por $x$; (3) integração por partes.`,
      hint: r`Separe o campo: $(x,\ \sin(\sin y^2))$ é um gradiente (cada componente só depende da sua variável), então só importam as pontas. Sobra $\int_C\frac{x^2}2\,dy$ com $dy=\cos x\,dx$.`,
      pitfalls: [
        r`Tentar achar a primitiva de $\sin(\sin y^2)$: não precisa! As pontas têm o mesmo $y=0$, então o termo some.`,
        r`Achar que o campo todo é conservativo: o pedaço $\frac{x^2}2$ na componente $dy$ não é.`,
        r`Errar o "por partes" duas vezes: $\int x^2\cos x\,dx=x^2\sin x+2x\cos x-2\sin x$. Derive para conferir.`,
      ],
      takeaway: r`**Termo sem primitiva num campo? Procure a parte conservativa.** Um termo $g(y)$ na componente $dy$ (ou $h(x)$ na $dx$) é sempre gradiente. Separe $\vec F=\nabla\varphi+\vec G$: a parte $\nabla\varphi$ só depende das pontas, e $\vec G$ costuma ser simples de integrar direto.`,
    },
  },

  "p1-2025-1": {
    "Questão 1": {
      understand: r`Uma integral dupla em $dy\,dx$ com integrando $\cos\left((y-1)^3\right)$, que **não tem primitiva** em $y$. Pede o valor.

${SABER} (1) trocar a ordem de integração; (2) substituição simples.`,
      hint: r`Troque a ordem. A curva $y=1-\sqrt x$ é $x=(1-y)^2$. Integrando primeiro em $x$, aparece o fator $(1-y)^2$, que é a derivada de $(y-1)^3$ (a menos de um 3).`,
      pitfalls: [
        r`Tentar substituição direto em $y$: não há o fator $(y-1)^2$ para "casar" com a derivada.`,
        r`Errar a inversão: $\sqrt x=1-y\Rightarrow x=(1-y)^2$ (vale porque $1-y\ge0$).`,
        r`Errar os limites da substituição: $y=0\Rightarrow u=-1$ e $y=1\Rightarrow u=0$; e $\sin(-1)=-\sin1$.`,
      ],
      takeaway: r`**Integrando sem primitiva + limite de fora "bonito" → troque a ordem.** A integral de dentro (na variável que não aparece no integrando) só multiplica pelo comprimento do intervalo, e esse comprimento é o fator que faltava para a substituição. Isso aparece em quase toda P1.`,
    },
    "Questão 2": {
      understand: r`O sólido fica **embaixo** do paraboloide elíptico $z=4-\frac{x^2}4-\frac{y^2}9$, **acima** de $z=0$ e **entre dois cilindros elípticos**. A sombra no plano $xy$ é um "anel" elíptico.

${SABER} (1) volume como integral dupla da altura; (2) polares elípticas $x=ar\cos\theta$, $y=br\sin\theta$ com $dA=ab\,r\,dr\,d\theta$.`,
      hint: r`Com $x=2r\cos\theta$, $y=3r\sin\theta$: tudo vira função de $r^2$, a sombra é $1\le r\le\sqrt2$ e $dA=6r\,dr\,d\theta$. A altura é $4-r^2$.`,
      pitfalls: [
        r`Esquecer o fator $6=2\cdot3$ do jacobiano.`,
        r`Usar $1\le r\le2$: os cilindros são $r^2=1$ e $r^2=2$, então $r$ vai de $1$ a $\sqrt2$.`,
        r`Esquecer de checar se o teto fica acima de $z=0$ na sombra toda (aqui fica: $4-r^2\ge2$).`,
      ],
      takeaway: r`**Tudo escrito com $\frac{x^2}{a^2}+\frac{y^2}{b^2}$ → polares elípticas.** O jacobiano é $ab\,r$: o $r$ das polares vezes o produto dos semieixos. A região vira um retângulo em $(r,\theta)$ e a conta fica de polares comum.`,
    },
    "Questão 3": {
      understand: r`É uma integral de linha **escalar** (com $ds$, sem campo): some os valores de $e^xy$ ao longo do pedaço da curva $x=\ln y$.

${SABER} (1) $ds=|\vec r\,'(t)|\,dt$; (2) parametrizar uma curva dada como $x=g(y)$ usando $y$ como parâmetro.`,
      hint: r`Use $y$ como parâmetro: $\gamma(y)=(\ln y,y)$, $1\le y\le e$. Então $e^x=y$ e $ds=\frac{\sqrt{1+y^2}}y\,dy$. O integrando vira $y\sqrt{1+y^2}$.`,
      pitfalls: [
        r`Esquecer o $ds$ e integrar só $e^xy\,dy$: falta o fator $\sqrt{1+(x')^2}$.`,
        r`Parametrizar por $x$ (com $y=e^x$) e errar os limites; funciona, mas é mais fácil por $y$.`,
        r`Preocupar-se com o sentido: na integral **escalar** o sentido de percurso não muda nada.`,
      ],
      takeaway: r`**Integral de linha escalar:** (1) parametrize pela variável mais cômoda; (2) escreva $f$ na curva (muitas vezes simplifica, como $e^{\ln y}=y$); (3) multiplique por $|\vec r\,'|$; (4) integre. O resultado não depende do sentido.`,
    },
    "Questão 4": {
      understand: r`Integral de linha de um campo **horrível** ($\ln(x+1)$, $\frac1{y+3}$...) sobre a metade direita do círculo de raio 2, percorrida no sentido **horário**. Parametrizar direto é um pesadelo.

${SABER} (1) Teorema de Green e o sinal quando a curva é horária; (2) fechar uma curva com um segmento e descontar o segmento; (3) polares para integrar em meio disco.`,
      hint: r`O rotacional é só $2x+1$: os termos feios somem. Feche com o segmento do eixo $y$ de $(0,-2)$ a $(0,2)$, aplique Green (com sinal de menos, porque fica horário) e desconte o segmento, onde só sobra $\int\frac{dy}{y+3}$.`,
      pitfalls: [
        r`Não perceber que a curva é **horária**: em $t=0$ está em $(0,2)$ e desce pela direita. Green entra com sinal trocado.`,
        r`Somar a integral do segmento em vez de **subtrair**.`,
        r`Esquecer que no segmento $x=0$ e $dx=0$: só o termo $\frac1{y+3}$ sobrevive.`,
        r`Errar $\iint_Dx\,dA$ no meio disco direito: não é zero (o meio disco não é simétrico em $x$); vale $\frac{16}3$.`,
      ],
      takeaway: r`**Curva aberta + campo feio → feche a curva e use Green.** Receita: (1) calcule $Q_x-P_y$ (os termos feios costumam sumir); (2) feche com um segmento onde o campo fique simples; (3) veja o sentido da curva fechada (anti-horário: $+$; horário: $-$); (4) $\int_C=\oint-\int_{\text{segmento}}$.`,
    },
  },

  "p1-2024-2": {
    "Questão 1": {
      understand: r`Integral dupla de $e^{x^2}$ com $x$ por dentro. $e^{x^2}$ **não tem primitiva elementar**, então do jeito que está não sai.

${SABER} (1) desenhar a região a partir dos limites; (2) trocar a ordem; (3) substituição $u=x^2$.`,
      hint: r`A região é o triângulo $(0,0)$, $(1,0)$, $(1,1)$. Com a ordem trocada, $\int_0^1\int_0^xe^{x^2}dy\,dx=\int_0^1xe^{x^2}dx$.`,
      pitfalls: [
        r`Tentar integrar $e^{x^2}$ em $x$ (série, partes...): não é o caminho.`,
        r`Trocar a ordem e escrever $\int_0^1\int_x^1$: os limites novos saem do desenho. Para $x$ fixo, $y$ vai de $0$ até $x$.`,
        r`Esquecer o $\frac12$ da substituição $u=x^2$.`,
      ],
      takeaway: r`**$e^{x^2}$, $\sin(x^2)$, $\cos(y^3)$... dentro de uma integral dupla = sinal para trocar a ordem.** É a questão mais clássica da P1. Depois da troca, aparece o fator ($x$, $y^2$...) que é a derivada do que está dentro da exponencial.`,
    },
    "Questão 2": {
      understand: r`Uma curva dada por equação em $x$ e $y$ com $\sqrt{x^2+y^2}$. (1) pede a equação em polares; (2) pede a área cercada por ela.

${SABER} (1) $x^2+y^2=r^2$, $x=r\cos\theta$, $\sqrt{x^2+y^2}=r$; (2) área em polares $=\frac12\int r^2\,d\theta$; (3) $\cos^2\theta=\frac{1+\cos2\theta}2$.`,
      hint: r`A curva é $r=2\cos\theta-1$, que só vale onde $r\ge0$: $-\frac\pi3\le\theta\le\frac\pi3$. Área $=\frac12\int_{-\pi/3}^{\pi/3}(2\cos\theta-1)^2d\theta$.`,
      pitfalls: [
        r`Integrar de $0$ a $2\pi$: onde $2\cos\theta-1<0$ a fórmula não descreve a curva (veio de $\sqrt{x^2+y^2}=r\ge0$).`,
        r`Esquecer o $\frac12$ da fórmula de área em polares.`,
        r`Errar o quadrado: $(2\cos\theta-1)^2=4\cos^2\theta-4\cos\theta+1$ (não esqueça o termo do meio).`,
      ],
      takeaway: r`**Curva com $\sqrt{x^2+y^2}$ → polares.** Substitua, simplifique $r$ e **descubra para quais $\theta$ vale $r\ge0$**: esses são os limites. Área em polares: $A=\frac12\int r^2\,d\theta$, e use simetria para dobrar metade da conta.`,
    },
    "Questão 3": {
      understand: r`Dois caminhos de $A=(0,4)$ a $B=(4,0)$ (uma reta e um arco de parábola) e o campo $F=(xy,4x)$. (1) pede a integral em cada caminho; (2) pede a integral na fronteira da região entre eles, por Green; (3) pede a relação entre tudo.

${SABER} (1) parametrizar segmento e gráfico de função; (2) Teorema de Green; (3) orientação da fronteira (anti-horário, região à esquerda).`,
      hint: r`Parametrize os dois por $x=t$. Para Green, $Q_x-P_y=4-x$ e a reta fica **acima** da parábola. A fronteira anti-horária é: parábola de $A$ a $B$ e reta de $B$ de volta a $A$, então $\oint=\int_{c_2}-\int_{c_1}$.`,
      pitfalls: [
        r`Errar quem está em cima: em $x=2$ a reta vale $2$ e a parábola $-2$. Com isso, o "teto" da integral dupla é a reta.`,
        r`Esquecer que $dy=-dt$ no segmento e $dy=(2t-5)dt$ na parábola.`,
        r`Escrever $\oint=\int_{c_1}+\int_{c_2}$: um dos dois caminhos é percorrido ao contrário na fronteira.`,
      ],
      takeaway: r`**Duas curvas com as mesmas pontas cercam uma região: a diferença das integrais é a integral fechada, que Green calcula.** Se os valores nos dois caminhos são diferentes, o campo **não** é conservativo. Para a orientação: anda-se com a região sempre à esquerda.`,
    },
    "Questão 4": {
      understand: r`Pede para decidir se $F=\frac{(x,y)}{x^2+y^2}$ é conservativo no plano **sem a origem** e, se for, achar um potencial.

${SABER} (1) teste do rotacional ($Q_x=P_y$); (2) que esse teste só garante conservativo em domínio **simplesmente conexo** (sem buracos); (3) achar potencial integrando $P$ em $x$ e ajustando $g(y)$.`,
      hint: r`O rotacional é zero, mas o domínio tem um buraco, então isso **não basta**. Procure o potencial na mão: $\varphi=\frac12\ln(x^2+y^2)$ funciona no domínio todo, então é conservativo.`,
      pitfalls: [
        r`Concluir "é conservativo" só porque $Q_x=P_y$. Com buraco, o campo $\frac{(-y,x)}{x^2+y^2}$ também tem rotacional zero e **não** é conservativo.`,
        r`Concluir "não é conservativo" só porque o domínio tem buraco. O buraco só tira a garantia; é preciso verificar.`,
        r`Esquecer de checar que o potencial está definido em **todo** o domínio (o $\ln(x^2+y^2)$ está, fora da origem).`,
      ],
      takeaway: r`**Conservativo, passo a passo:** (1) teste $Q_x=P_y$; se falhar, não é. (2) Se passar e o domínio não tiver buracos, é. (3) Se tiver buraco, ache o potencial na mão (ou calcule a integral numa volta em torno do buraco: se der $\ne0$, não é). Campo radial $\frac{(x,y)}{r^2}$: é; campo que "gira" $\frac{(-y,x)}{r^2}$: não é.`,
    },
  },

  "p1-2024-1": {
    "Questão 1": {
      understand: r`Uma integral dupla com integrando simples ($y$), mas o limite de cima é $\frac\pi2-\arcsin(-x)$. Dá para ir direto, mas a integral em $x$ fica feia.

${SABER} (1) inverter $y=\frac\pi2+\arcsin x$ para $x=-\cos y$; (2) trocar a ordem; (3) integração por partes.`,
      hint: r`Note que $\arcsin(-x)=-\arcsin x$, então a curva é $y=\frac\pi2+\arcsin x$, ou seja, $x=-\cos y$. Trocando a ordem: $\int_0^{\pi/2}y\cos y\,dy$, por partes.`,
      pitfalls: [
        r`Esquecer que $\arcsin$ é ímpar: $\arcsin(-x)=-\arcsin x$.`,
        r`Inverter errado: $x=\sin\left(y-\frac\pi2\right)=-\cos y$.`,
        r`Trocar a ordem e errar o lado: abaixo da curva crescente é à **direita** de $x=-\cos y$, até $x=0$.`,
      ],
      takeaway: r`**Mesmo quando dá para ir direto, veja se trocar a ordem simplifica.** Se o limite tem uma função inversa, a troca transforma o limite numa função "normal" ($\sin$, $\cos$, $e^y$...) e a integral de dentro vira só um comprimento.`,
    },
    "Questão 2": {
      understand: r`A integral tem $\frac{x+2y}{x-y}$ no expoente e $(x-y)^2$ no denominador. A região é limitada por retas. A prova quer uma **mudança de variáveis linear**.

${SABER} (1) mudança de variáveis e jacobiano; (2) que retas pela origem viram "$\frac vu=$ constante".`,
      hint: r`Tome $u=x-y$ e $v=x+2y$. Jacobiano: $3$, então $dx\,dy=\frac13du\,dv$. As retas $y=0$ e $y=-2x$ viram $v=u$ e $v=-u$. Integre $v$ primeiro, de $-u$ a $u$.`,
      pitfalls: [
        r`Usar o jacobiano ao contrário: $\frac{\partial(u,v)}{\partial(x,y)}=3$, então $dx\,dy=\frac13du\,dv$ (e não $3\,du\,dv$).`,
        r`Errar a região: as retas pela origem não viram $v$ constante, viram $v=\pm u$.`,
        r`Integrar $u$ por dentro: os limites de $v$ dependem de $u$, então $v$ tem que ficar por dentro.`,
      ],
      takeaway: r`**Mudança de variáveis "linear":** chame de $u$ e $v$ as expressões que aparecem no integrando. Traduza cada fronteira (retas com $u$ ou $v$ fixo viram lados; retas pela origem viram $v=ku$). Jacobiano de uma troca linear é uma constante: o determinante da matriz dos coeficientes.`,
    },
    "Questão 3": {
      understand: r`Integral de linha em volta do círculo de raio $\sqrt2$ de um campo que **não existe na origem** (o denominador $4x^2+y^2$ zera lá).

${SABER} (1) Green em região com buraco; (2) parametrizar elipse.`,
      hint: r`O rotacional é zero fora da origem. Então dá para trocar o círculo por **qualquer** curva em volta da origem, no mesmo sentido. Escolha a elipse $4x^2+y^2=1$, onde o denominador vale 1: o integrando fica constante, $-\frac12\,dt$.`,
      pitfalls: [
        r`Dizer "rotacional zero, logo a integral é zero": a origem está dentro da curva, e Green não vale lá.`,
        r`Parametrizar o círculo direto: dá $\int\frac{\ldots}{4\cdot2\cos^2t+2\sin^2t}dt$, bem mais difícil.`,
        r`Errar a parametrização da elipse: $4x^2+y^2=1$ é $x=\frac12\cos t$, $y=\sin t$.`,
      ],
      takeaway: r`**Rotacional zero + singularidade dentro da curva → troque a curva por uma onde o denominador é constante.** Se o denominador é $ax^2+by^2$, use a elipse $ax^2+by^2=1$. Esse tipo de campo dá $\pm2\pi$ (ou um múltiplo) por volta, e o sinal mostra o sentido do giro.`,
    },
    "Questão 4": {
      understand: r`Integral de $z$ numa região dentro da **esfera** de raio 2, dentro do **cone** $z\ge2\sqrt{x^2+y^2}$, no primeiro octante.

${SABER} (1) esféricas: $z=\rho\cos\varphi$, $dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$; (2) cone vira $\varphi$ constante; (3) primeiro octante dá $0\le\theta\le\frac\pi2$.`,
      hint: r`O cone é $\tan\varphi=\frac12$. A integral se separa: $\int_0^{\pi/2}d\theta\cdot\int_0^2\rho^3d\rho\cdot\int_0^\alpha\sin\varphi\cos\varphi\,d\varphi$, e $\sin^2\alpha=\frac15$ sai de um triângulo $1,2,\sqrt5$.`,
      pitfalls: [
        r`Errar o cone: $z=2r$ dá $\tan\varphi=\frac r z=\frac12$, e não $2$.`,
        r`Tentar achar $\alpha=\arctan\frac12$ em número: não precisa, só $\sin^2\alpha$.`,
        r`Usar $\theta$ de $0$ a $2\pi$: "$x,y\ge0$" é só o primeiro quadrante.`,
      ],
      takeaway: r`**Ângulo "feio" ($\arctan\frac12$)? Não calcule o ângulo, calcule o seno ou cosseno dele com um triângulo retângulo.** Em esféricas, quando todos os limites são constantes, a integral tripla vira produto de três integrais simples.`,
    },
  },

  "p1-2023-2": {
    "Questão 1": {
      understand: r`A região fica entre **duas elipses parecidas** ($x^2+\frac{y^2}3=1$ e $=3$), o eixo $x$ e a reta $y=x$. (a) pede a área escrita em $x,y$; (b) pede a área calculada com uma mudança de variáveis.

${SABER} (1) achar pontos de corte; (2) separar a integral quando a fronteira muda; (3) polares "esticadas" e seu jacobiano.`,
      hint: r`As duas elipses são $x^2+\frac{y^2}3=c$ com $c=1$ e $c=3$. Com $x=r\cos\theta$, $y=\sqrt3\,r\sin\theta$ elas viram $r=1$ e $r=\sqrt3$, e $dA=\sqrt3\,r\,dr\,d\theta$. A reta $y=x$ vira $\theta=\frac\pi6$.`,
      pitfalls: [
        r`Achar que $y=x$ é $\theta=\frac\pi4$. Nas polares esticadas, $\theta$ **não** é o ângulo de verdade: $\sqrt3\sin\theta=\cos\theta$ dá $\theta=\frac\pi6$.`,
        r`Em (a), esquecer que a borda esquerda muda em $y=\frac{\sqrt3}2$ (de elipse para reta): são duas integrais.`,
        r`Esquecer o $\sqrt3$ do jacobiano.`,
      ],
      takeaway: r`**Elipses "da mesma família" → polares esticadas** $x=ar\cos\theta$, $y=br\sin\theta$. As elipses viram círculos $r=$ constante. Mas atenção: retas pela origem viram $\theta$ constante com um valor **diferente** do ângulo real; recalcule sempre com a fórmula.`,
    },
    "Questão 2": {
      understand: r`Integral tripla de $\frac1{x^2+y^2+z^2}$ numa região: dentro da esfera de raio $2\sqrt3$, **fora** de outra esfera (que passa pela origem) e acima de um cone.

${SABER} (1) esféricas; (2) $x^2+y^2+z^2\ge4z$ é "fora da esfera de raio 2 centrada em $(0,0,2)$", que vira $\rho\ge4\cos\varphi$; (3) cone vira $\varphi$ fixo.`,
      hint: r`Em esféricas, o integrando $\frac1{\rho^2}$ **cancela** o $\rho^2$ de $dV$. Limites: $4\cos\varphi\le\rho\le2\sqrt3$, e o intervalo só existe para $\varphi\ge\frac\pi6$; o cone dá $\varphi\le\frac\pi3$.`,
      pitfalls: [
        r`Integrar $\varphi$ desde $0$: perto do eixo, $4\cos\varphi>2\sqrt3$ e não sobra região.`,
        r`Errar o cone: $z\ge\frac r{\sqrt3}$ dá $\tan\varphi\le\sqrt3$, ou seja, $\varphi\le\frac\pi3$.`,
        r`Ler $x^2+y^2+z^2\ge4z$ como "dentro": é **fora** da esfera menor.`,
      ],
      takeaway: r`**Em esféricas, sempre confira onde o intervalo de $\rho$ existe** (chão $\le$ teto). Isso dá limites extras para $\varphi$ que o enunciado não diz. E quando o integrando é $\frac1{\rho^2}$ ou $\frac1\rho$, aproveite: ele simplifica o $\rho^2$ de $dV$.`,
    },
    "Questão 3": {
      understand: r`Integral de linha escalar de $(x^2-y^2)e^{x^2+y^2}$ no semicírculo de raio 2 acima do eixo $x$.

${SABER} (1) parametrizar círculo e $ds=|\vec r\,'|dt$; (2) $\cos^2t-\sin^2t=\cos2t$.`,
      hint: r`No círculo, $x^2+y^2=4$ sempre: a exponencial vira a constante $e^4$. Sobra $\int_0^\pi4\cos2t\cdot2\,dt$, que dá zero.`,
      pitfalls: [
        r`Tentar integrar $e^{x^2+y^2}$ como se fosse variável: na curva ela é constante.`,
        r`Esquecer o $ds=2\,dt$ (raio 2).`,
        r`Desconfiar do zero e procurar erro: a função é positiva perto do eixo $x$ e negativa perto do eixo $y$, e as partes se cancelam.`,
      ],
      takeaway: r`**Antes de integrar numa curva, substitua a equação da curva no integrando.** No círculo $x^2+y^2=R^2$, qualquer função de $x^2+y^2$ vira constante. Simetria também ajuda: muitas integrais em semicírculos dão zero.`,
    },
    "Questão 4": {
      understand: r`Integral de linha no contorno de um **retângulo** em volta da origem, com um campo que tem uma parte suave e uma parte que explode na origem.

${SABER} (1) Green para a parte suave; (2) o valor clássico $\oint\frac{-y\,dx+x\,dy}{x^2+y^2}=2\pi$ numa volta anti-horária em torno da origem.`,
      hint: r`Separe $F=(-y,x)+\frac{(y,-x)}{x^2+y^2}$. A primeira, por Green, dá $2\cdot\text{área}=2\cdot8=16$. A segunda é **menos** o campo do ângulo, então dá $-2\pi$.`,
      pitfalls: [
        r`Aplicar Green no campo todo: a origem está dentro do retângulo.`,
        r`Errar o sinal da parte singular: $(y,-x)$ é **menos** $(-y,x)$, então dá $-2\pi$.`,
        r`Errar a área: $[-1,1]\times[-2,2]$ tem lados $2$ e $4$, área $8$.`,
      ],
      takeaway: r`**Campo = parte suave + campo do ângulo $\frac{(-y,x)}{x^2+y^2}$:** a parte suave sai por Green ($\iint(Q_x-P_y)$); o campo do ângulo dá $2\pi$ vezes o número de voltas em torno da origem (anti-horário), qualquer que seja o formato da curva.`,
    },
  },

  "p1-2023-1": {
    "Questão 1": {
      understand: r`A integral em $dy\,dx$ fica entre duas curvas que são **metades de elipses** (uma com centro na origem, outra com centro em $(1,0)$). (a) pede a ordem trocada; (b) pede a integral em polares.

${SABER} (1) reconhecer $y=2\sqrt{4-x^2}$ e $y=2\sqrt{2x-x^2}$ como elipses (eleve ao quadrado); (2) trocar a ordem; (3) escrever elipse em polares.`,
      hint: r`É o quarto da elipse grande ($\frac{x^2}4+\frac{y^2}{16}=1$) **sem** a metade de cima da elipse pequena ($(x-1)^2+\frac{y^2}4=1$). Na horizontal, até $y=2$ a reta atravessa o buraco (dois pedaços); de $2$ a $4$, um pedaço só.`,
      pitfalls: [
        r`Não perceber o "buraco": para $0\le y\le2$, a região tem dois pedaços (à esquerda e à direita da elipse pequena).`,
        r`Errar a elipse pequena ao isolar $x$: $x=1\pm\sqrt{1-\frac{y^2}4}$.`,
        r`Em polares, esquecer o $\rho$ do jacobiano ou errar qual curva vem primeiro (a pequena está mais perto da origem).`,
      ],
      takeaway: r`**Raiz quadrada no limite? Eleve ao quadrado e complete quadrado** para reconhecer a curva (círculo ou elipse). Desenhe tudo antes de trocar a ordem. Em polares, elipse que passa pela origem vira $\rho=\frac{\ldots\cos t}{\ldots}$; a curva mais perto da origem é o limite de baixo.`,
    },
    "Questão 2": {
      understand: r`A região é um **quadrado girado** ($|x+1|+|y+1|\le1$, um losango) e o integrando tem $x+y$ e $x-y$. A prova pede mudança de variáveis.

${SABER} (1) $|X|+|Y|\le1$ é um losango com lados nas retas $X\pm Y=\pm1$; (2) jacobiano de troca linear.`,
      hint: r`Tome $u=x+y$ e $v=x-y$. O losango vira o retângulo $-3\le u\le-1$, $-1\le v\le1$, com $dA=\frac12du\,dv$. A integral se separa num produto.`,
      pitfalls: [
        r`Esquecer o deslocamento: o centro é $(-1,-1)$, então $u=x+y$ vai de $-3$ a $-1$, não de $-1$ a $1$.`,
        r`Usar jacobiano $2$ em vez de $\frac12$.`,
        r`Tentar abrir os módulos em quatro casos: funciona, mas é muito mais longo.`,
      ],
      takeaway: r`**Quadrado girado de 45° → $u=x+y$, $v=x-y$.** Ele vira um retângulo e o jacobiano é $\frac12$. Se o integrando também for produto de uma função de $u$ por uma de $v$, a integral dupla vira produto de duas integrais simples.`,
    },
    "Questão 3": {
      understand: r`O sólido é a bola de raio 1 centrada em $(0,0,1)$, **tirando** a parte que está dentro da bola de raio 1 centrada na origem. Pede o volume.

${SABER} (1) esféricas; (2) $x^2+y^2+(z-1)^2\le1$ vira $\rho\le2\cos\varphi$.`,
      hint: r`Em esféricas: $1\le\rho\le2\cos\varphi$. O intervalo só existe se $2\cos\varphi\ge1$, ou seja, $\varphi\le\frac\pi3$.`,
      pitfalls: [
        r`Integrar $\varphi$ até $\frac\pi2$: depois de $\frac\pi3$ não sobra região.`,
        r`Inverter qual esfera é o chão: "$\ge1$" é o chão, $\rho\ge1$.`,
        r`Não conferir: dá para checar pela geometria (bola menos a lente das calotas).`,
      ],
      takeaway: r`**Esfera menos esfera → esféricas a partir do ponto que as duas "veem bem" (aqui, a origem).** Ache o ângulo onde as duas superfícies se cruzam: ele é o limite de $\varphi$. Volumes conhecidos (calotas, bolas) servem para conferir.`,
    },
    "Questão 4": {
      understand: r`Integral de linha num arco de $y=\cos x$, de $\left(-\frac\pi2,0\right)$ a $\left(\frac\pi2,0\right)$. O campo mistura exponenciais e $y^2$, $x^2$.

${SABER} (1) separar a parte conservativa; (2) parametrizar um gráfico por $x$; (3) integrais de funções ímpares em intervalo simétrico.`,
      hint: r`$e^{-x}dx+e^{-y}dy$ é gradiente de $-e^{-x}-e^{-y}$: só importam as pontas. Sobra $y^2dx+x^2dy$, com $y=\cos x$ e $dy=-\sin x\,dx$; o termo $x^2\sin x$ é ímpar e some.`,
      pitfalls: [
        r`Tentar parametrizar tudo: $e^{-\cos x}$ não tem primitiva.`,
        r`Esquecer o sinal de $dy=-\sin x\,dx$.`,
        r`Não ver que $x^2\sin x$ é ímpar no intervalo simétrico.`,
      ],
      takeaway: r`**Separe o campo em "gradiente + resto".** Termos do tipo $f(x)\,dx$ ou $g(y)\,dy$ são sempre gradientes. O resto costuma ser polinomial e sair direto. Em intervalos simétricos, procure funções ímpares para zerar.`,
    },
    "Questão 5": {
      understand: r`Integral de linha no contorno de um **triângulo equilátero**, com um campo que é "4 vezes o campo do ângulo" mais uma parte suave. A primeira pergunta é: **a origem está dentro do triângulo?**

${SABER} (1) o campo do ângulo $\frac{(-y,x)}{x^2+y^2}$ dá $2\pi$ por volta em torno da origem; (2) Green para a parte suave; (3) área do triângulo equilátero $\frac{\sqrt3}4\ell^2$.`,
      hint: r`Ache o terceiro vértice e confira que a origem fica dentro. Então a parte singular dá $4\cdot2\pi=8\pi$, e a parte suave dá $5\cdot\text{área}=5\cdot\frac{\sqrt3}4\cdot10$.`,
      pitfalls: [
        r`Não checar se a origem está dentro: se estivesse fora, a parte singular daria $0$.`,
        r`Esquecer o fator $4$ na parte singular.`,
        r`Errar o lado: $|AB|=\sqrt{1^2+3^2}=\sqrt{10}$, então a área é $\frac{\sqrt3}4\cdot10$.`,
      ],
      takeaway: r`**Com o campo do ângulo, a pergunta-chave é "a curva dá volta na origem?".** Se sim, cada volta anti-horária vale $2\pi$; se não, vale $0$. A parte suave sai por Green, e se o rotacional for constante, é só constante $\times$ área.`,
    },
  },

  "p1-2022-2": {
    "Questão 2": {
      understand: r`A prova não diz **qual** é a curva, só que ela é fechada e cerca uma área de $5$. Pede a integral de linha do campo.

${SABER} Teorema de Green: $\oint_CP\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA$.`,
      hint: r`Calcule $Q_x-P_y$: dá a constante $3$. Então a integral é $3\cdot\text{área}=15$, seja qual for a curva.`,
      pitfalls: [
        r`Achar que falta informação: o rotacional constante resolve sem saber a curva.`,
        r`Errar as derivadas: $Q_x=2x+3$ e $P_y=2x$ (o $\sin x$ e o $e^y$ somem).`,
      ],
      takeaway: r`**Curva fechada desconhecida, só com a área? Green, e o rotacional tem que dar constante.** Então $\oint=\text{constante}\times\text{área}$.`,
    },
    "Questão 3": {
      understand: r`Integral de linha ao longo de $y=\sin x$, de $x=0$ a $\frac\pi2$. Parametrizar dá uma conta horrível com $e^{x\sin x}$.

${SABER} (1) teste de campo conservativo; (2) achar potencial; (3) teorema fundamental das integrais de linha.`,
      hint: r`$Q_x=P_y$ e o domínio é o plano todo: o campo é conservativo. Potencial: $\varphi=e^{xy}+\sin x+\arctan y$. A resposta é $\varphi\left(\frac\pi2,1\right)-\varphi(0,0)$.`,
      pitfalls: [
        r`Parametrizar sem testar se é conservativo.`,
        r`Esquecer a função $g(y)$ ao achar o potencial: ela dá o $\arctan y$.`,
        r`Errar o ponto final: em $x=\frac\pi2$, $y=\sin\frac\pi2=1$.`,
      ],
      takeaway: r`**Primeiro reflexo em integral de linha de campo: teste se é conservativo** ($Q_x=P_y$ num domínio sem buracos). Se for, ache $\varphi$ (integre $P$ em $x$, ajuste $g(y)$ com $Q$) e faça $\varphi(\text{fim})-\varphi(\text{início})$.`,
    },
    "Questão 4": {
      understand: r`Integral dupla de $\cos$ de uma soma de quadrados numa região descrita pela mesma soma. A prova já dá a mudança de variáveis.

${SABER} (1) jacobiano; (2) polares; (3) substituição $u=\rho^2$.`,
      hint: r`Com $u=x+2y$, $v=3y-x$, a região vira um disco de raio $\sqrt{9\pi/2}$ e o jacobiano é $5$ (o $5$ na frente cancela). Depois, polares: $\int_0^{2\pi}\int_0^R\cos(\rho^2)\rho\,d\rho\,d\theta$.`,
      pitfalls: [
        r`Multiplicar pelo jacobiano em vez de dividir: $dx\,dy=\frac15du\,dv$.`,
        r`Esquecer o $\rho$ das polares, que é justamente o que permite a substituição.`,
        r`Errar $\sin\frac{9\pi}2$: $\frac{9\pi}2=4\pi+\frac\pi2$, então vale $1$.`,
      ],
      takeaway: r`**Duas mudanças seguidas é normal:** primeiro uma linear que transforma a elipse num círculo, depois polares. Um número "estranho" na frente da integral (como o $5$) quase sempre está lá para cancelar o jacobiano.`,
    },
    "Questão 5": {
      understand: r`Duas integrais somadas, que juntas descrevem um **setor circular**. (a) pede o desenho; (b) pede uma integral só, com a ordem trocada; (c) pede o valor para $f=e^{x^2+y^2}$.

${SABER} (1) desenhar a região; (2) trocar a ordem; (3) polares.`,
      hint: r`As partes se juntam no setor de raio $\sqrt3$ entre $\theta=0$ e $\theta=\frac\pi4$. Na horizontal: $y$ de $0$ a $\sqrt{3/2}$, $x$ de $y$ até $\sqrt{3-y^2}$. Para (c), polares: $\int_0^{\pi/4}\int_0^{\sqrt3}e^{r^2}r\,dr\,d\theta$.`,
      pitfalls: [
        r`Em (b), esquecer que agora é **uma** integral só (é o que a prova pede).`,
        r`Tentar calcular (c) em $x$ e $y$: $e^{x^2+y^2}$ não tem primitiva elementar.`,
        r`Esquecer o $r$ de $dA$: ele é o que deixa fazer $u=r^2$.`,
      ],
      takeaway: r`**Duas integrais somadas → desenhe e veja se viram uma região conhecida (setor, disco, triângulo).** $e^{x^2+y^2}$, $\cos(x^2+y^2)$ e parecidos pedem polares: o $r$ do jacobiano é o fator que falta para a substituição $u=r^2$.`,
    },
  },

  "p1-2022-1": {
    "Questão 1": {
      understand: r`A integral tem limite de baixo $y=\frac12\arccos\frac x2$, uma curva estranha. (1) pede o desenho da região; (2) pede o valor, trocando a ordem.

${SABER} (1) inverter $\arccos$ ($x=2\cos2y$); (2) que o $\arccos$ é **decrescente** (desigualdades viram); (3) $1+\cos2y=2\cos^2y$.`,
      hint: r`A curva é $x=2\cos2y$. Acima dela é $x\ge2\cos2y$. Trocando: $\int_0^{\pi/4}\int_{2\cos2y}^2\frac{dx}{\sqrt{2+x}}dy$. A integral em $x$ dá $4-2\sqrt{2+2\cos2y}=4-4\cos y$.`,
      pitfalls: [
        r`Não virar a desigualdade: como o $\arccos$ é decrescente, $\arccos\frac x2\le2y$ vira $\frac x2\ge\cos2y$.`,
        r`Não ver a identidade $2+2\cos2y=4\cos^2y$: sem ela a raiz trava.`,
        r`Esquecer que $\sqrt{\cos^2y}=|\cos y|=\cos y$ só porque $\cos y>0$ no intervalo.`,
      ],
      takeaway: r`**Limite com $\arccos$/$\arcsin$ → inverta para $\cos$/$\sin$ e troque a ordem.** Cuidado: ao aplicar uma função decrescente dos dois lados, a desigualdade vira. Raiz de $1\pm\cos2y$: use $1+\cos2y=2\cos^2y$ e $1-\cos2y=2\sin^2y$.`,
    },
    "Questão 2": {
      understand: r`A região é um "quadrilátero curvo" entre duas cúbicas ($y=1+x^3$, $y=2+x^3$) e duas retas pela origem. Pede a integral com uma mudança de variáveis.

${SABER} (1) escolher $u,v$ pelas fronteiras; (2) jacobiano e seu sinal.`,
      hint: r`Tome $u=y-x^3\in[1,2]$ e $v=\frac yx\in\left[\frac15,\frac12\right]$. O jacobiano é $\frac{y-3x^3}{x^2}$, e o integrando é $-\frac{1}{v^2}$ vezes ele. O jacobiano cancela: $I=-\int\int\frac1{v^2}du\,dv$.`,
      pitfalls: [
        r`Não perceber que a região fica em $x<0$ (as cúbicas só cruzam as retas para $x$ negativo).`,
        r`Esquecer de conferir o sinal do jacobiano antes de tirar o módulo.`,
        r`Errar a álgebra que liga integrando e jacobiano: escreva tudo sobre denominador comum.`,
      ],
      takeaway: r`**O integrando "feio" muitas vezes é o jacobiano disfarçado.** Depois de escolher $u$ e $v$ pelas fronteiras, calcule o jacobiano e divida o integrando por ele: o que sobra deve ser simples em $u,v$. Sempre confira o sinal do jacobiano na região.`,
    },
    "Questão 3": {
      understand: r`É o **volume do elipsoide** de semieixos $a$, $b$ e $c$ (a integral de $1$).

${SABER} (1) mudança de variáveis em 3D; (2) volume da bola unitária $\frac43\pi$.`,
      hint: r`Tome $x=au$, $y=bv$, $z=cw$: o elipsoide vira a bola unitária e o jacobiano é $abc$.`,
      pitfalls: [
        r`Tentar esféricas direto no elipsoide: os limites de $\rho$ ficam horríveis.`,
        r`Esquecer o jacobiano $abc$.`,
      ],
      takeaway: r`**Elipsoide → "estique" para uma bola** com $x=au$, $y=bv$, $z=cw$ (jacobiano $abc$). Volume: $\frac43\pi abc$. Confira com $a=b=c=R$.`,
    },
    "Questão 4": {
      understand: r`Integral de linha num arco de parábola, com um campo que tem $e^{xy}$. Não é conservativo, mas **quase**.

${SABER} (1) regra do produto ao contrário; (2) separar o campo em gradiente + resto; (3) parametrizar um gráfico.`,
      hint: r`$2xe^{xy}+x^2ye^{xy}=\frac{\partial}{\partial x}(x^2e^{xy})$ e $x^3e^{xy}=\frac{\partial}{\partial y}(x^2e^{xy})$. Então $F=\nabla(x^2e^{xy})+(0,x^2)$. O resto é $\int x^2\,dy$ com $dy=-2x\,dx$.`,
      pitfalls: [
        r`Testar $Q_x=P_y$, ver que falha e desistir: dá para separar a parte conservativa.`,
        r`Errar o sentido: "anti-horário" aqui é de $(2,0)$ para $(0,4)$, então $x$ vai de $2$ a $0$.`,
        r`Errar o potencial nas pontas: $x^2e^{xy}$ vale $4$ em $(2,0)$ e $0$ em $(0,4)$.`,
      ],
      takeaway: r`**Campo que "quase" é conservativo:** reconheça a derivada de um produto (aqui $x^2e^{xy}$), tire o gradiente e integre só o que sobrar. Se $Q_x-P_y$ for simples, o que sobra também é.`,
    },
  },
};
