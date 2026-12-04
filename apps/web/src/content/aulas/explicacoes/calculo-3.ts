import type { LessonNotes } from "./types";

/** Cálculo 3 (UFRJ): explicações completas de todos os níveis dos exercícios das aulas. */
const r = String.raw;

export const calculo3Notes: LessonNotes = {
  "derivadas-parciais": {
    "0.0": {
      check: r`Calcule $f_x$ e $f_y$ para $f(x,y)=x^3y^2-2xy$.`,
      steps: [
        r`**Derivada parcial em $x$:** trate $y$ como constante (um número qualquer) e derive normalmente.`,
        r`**$f_x$:** $x^3y^2\to3x^2y^2$ (o $y^2$ é constante multiplicando); $-2xy\to-2y$.`,
        r`**$f_y$:** agora $x$ é constante. $x^3y^2\to2x^3y$; $-2xy\to-2x$.`,
      ],
      pitfalls: [r`Derivar as duas variáveis ao mesmo tempo (por exemplo, $3x^2\cdot2y$).`],
      takeaway: r`**Parcial = derivada comum com as outras variáveis congeladas.**`,
    },
    "0.1": {
      check: r`Qual é o domínio de $f(x,y)=\ln(x-y)$?`,
      steps: [
        r`**Logaritmo exige argumento positivo:** $x-y>0$, ou seja, $y<x$.`,
        r`**Geometricamente:** é a região abaixo da reta $y=x$, **sem** a reta (desigualdade estrita).`,
      ],
      pitfalls: [r`Incluir a reta $y=x$ (lá o argumento é $0$).`],
      takeaway: r`**Domínio em duas variáveis é uma região do plano:** escreva a condição e desenhe a curva de fronteira.`,
    },
    "0.2": {
      check: r`Para $f(x,y)=e^x\sen y$, calcule $f_x$ e $f_y$`,
      steps: [
        r`**$f_x$:** $\sen y$ é constante: $e^x\sen y$.`,
        r`**$f_y$:** $e^x$ é constante: $e^x\cos y$.`,
        r`**No ponto $\left(0,\frac\pi2\right)$:** $f_x=1\cdot1=1$; $f_y=1\cdot0=0$.`,
      ],
      pitfalls: [r`Substituir o ponto antes de derivar.`],
      takeaway: r`**Derive primeiro, substitua depois.**`,
    },
    "0.3": {
      check: r`Descreva as curvas de nível de $f(x,y)=x^2+y^2$.`,
      steps: [
        r`**Curva de nível $c$:** os pontos onde $f=c$. Aqui, $x^2+y^2=c$.`,
        r`**Casos:** $c>0$ → círculo de raio $\sqrt c$; $c=0$ → só a origem; $c<0$ → vazio.`,
        r`**Leitura:** o gráfico é um paraboloide; as curvas de nível são as "fatias horizontais", como num mapa topográfico.`,
      ],
      pitfalls: [r`Dizer raio $c$ (é $\sqrt c$).`],
      takeaway: r`**Curvas de nível = mapa topográfico do gráfico.** Círculos cada vez mais juntos indicam subida mais íngreme.`,
    },
    "1.0": {
      check: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}`,
      steps: [
        r`**Ideia: confronto.** Mostre que o módulo fica abaixo de algo que vai a zero.`,
        r`**Desigualdade-chave:** $x^2\le x^2+y^2$, então $\frac{x^2}{x^2+y^2}\le1$.`,
        r`**Logo:** $\left|\frac{x^2y}{x^2+y^2}\right|=\frac{x^2}{x^2+y^2}|y|\le|y|\to0$.`,
        r`**Pelo confronto, o limite é $0$.**`,
      ],
      pitfalls: [r`Testar algumas retas e concluir que o limite existe: caminhos só provam que **não** existe.`],
      takeaway: r`**Para provar que um limite existe em duas variáveis: confronto** (ou polares). Testar caminhos só serve para mostrar que não existe.`,
    },
    "1.1": {
      check: r`Mostre que $f(x,y)=\ln(x^2+y^2)$ satisfaz`,
      steps: [
        r`**$f_x$ (cadeia):** $\frac{2x}{x^2+y^2}$.`,
        r`**$f_{xx}$ (quociente):** $\frac{2(x^2+y^2)-2x\cdot2x}{(x^2+y^2)^2}=\frac{2(y^2-x^2)}{(x^2+y^2)^2}$.`,
        r`**Por simetria** (trocar $x$ e $y$): $f_{yy}=\frac{2(x^2-y^2)}{(x^2+y^2)^2}$.`,
        r`**Soma:** os numeradores são opostos, total $0$. ($f$ é harmônica.)`,
      ],
      pitfalls: [r`Errar o sinal no numerador do quociente.`],
      takeaway: r`**Use simetria:** se a função é simétrica em $x$ e $y$, $f_{yy}$ é $f_{xx}$ com as letras trocadas.`,
    },
    "1.2": {
      check: r`Se $z=xy^2$, com $x=t^2$ e $y=e^t$`,
      steps: [
        r`**Regra da cadeia:** $\frac{dz}{dt}=z_x\frac{dx}{dt}+z_y\frac{dy}{dt}$. Cada caminho de $t$ até $z$ contribui com uma parcela.`,
        r`**Peças:** $z_x=y^2$, $z_y=2xy$, $x'=2t$, $y'=e^t$.`,
        r`**Em $t=1$:** $x=1$, $y=e$. $\frac{dz}{dt}=e^2\cdot2+2e\cdot e=4e^2$.`,
      ],
      pitfalls: [r`Esquecer uma das parcelas.`],
      takeaway: r`**Cadeia em várias variáveis:** some sobre todos os caminhos (diagrama de árvore).`,
    },
    "2.0": {
      check: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$ não existe.`,
      steps: [
        r`**Estratégia: dois caminhos com limites diferentes.**`,
        r`**Eixo $x$ ($y=0$):** $\frac{x^2}{x^2}=1$.`,
        r`**Eixo $y$ ($x=0$):** $\frac{-y^2}{y^2}=-1$.`,
        r`**$1\ne-1$:** o limite não existe.`,
      ],
      pitfalls: [r`Testar só um caminho.`],
      takeaway: r`**Não existe:** basta achar dois caminhos com valores diferentes. Comece pelos eixos e retas $y=mx$.`,
    },
    "2.1": {
      check: r`Em $x^3+y^3+z^3+6xyz=1$, calcule`,
      steps: [
        r`**Derivação implícita:** com $F(x,y,z)=0$, vale $\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}$.`,
        r`**$F_x=3x^2+6yz$** e **$F_z=3z^2+6xy$**.`,
        r`**Simplifique o $3$:** $-\frac{x^2+2yz}{z^2+2xy}$.`,
      ],
      pitfalls: [r`Esquecer o sinal de menos da fórmula.`],
      takeaway: r`**$z_x=-\frac{F_x}{F_z}$, $z_y=-\frac{F_y}{F_z}$.**`,
    },
    "2.2": {
      check: r`Verifique o teorema de Clairaut`,
      steps: [
        r`**Clairaut:** se as derivadas segundas são contínuas, a ordem não importa: $f_{xy}=f_{yx}$.`,
        r`**Por $x$ primeiro:** $f_x=2xy^3+y\cos(xy)$. Derive em $y$ (produto no segundo termo): $6xy^2+\cos(xy)-xy\sen(xy)$.`,
        r`**Por $y$ primeiro:** $f_y=3x^2y^2+x\cos(xy)$. Derive em $x$: $6xy^2+\cos(xy)-xy\sen(xy)$.`,
        r`**Iguais** ✓.`,
      ],
      pitfalls: [r`Esquecer a regra do produto em $y\cos(xy)$.`],
      takeaway: r`**Clairaut serve de conferência:** se $f_{xy}\ne f_{yx}$ numa função "boa", tem conta errada.`,
    },
    "3.0": {
      check: r`Mostre que $u(x,t)=e^{-t}\sen x$ satisfaz a equação do calor`,
      steps: [
        r`**$u_t$:** $-e^{-t}\sen x$.`,
        r`**$u_x=e^{-t}\cos x$, $u_{xx}=-e^{-t}\sen x$.**`,
        r`**Iguais:** $u_t=u_{xx}$ ✓. A temperatura decai no tempo mantendo o formato senoidal.`,
      ],
      pitfalls: [r`Derivar só uma vez em $x$.`],
      takeaway: r`**Verificar EDP:** calcule as parciais pedidas e substitua.`,
    },
    "3.1": {
      check: r`Se $z=f(x,y)$ com $x=r\cos\theta$`,
      steps: [
        r`**Cadeia:** $z_r=f_xx_r+f_yy_r=f_x\cos\theta+f_y\sen\theta$.`,
        r`**$z_\theta=f_xx_\theta+f_yy_\theta=-f_xr\sen\theta+f_yr\cos\theta$**, então $\frac{z_\theta}r=-f_x\sen\theta+f_y\cos\theta$.`,
        r`**Eleve ao quadrado e some:** os termos cruzados $\pm2f_xf_y\sen\theta\cos\theta$ se cancelam.`,
        r`**Sobra** $f_x^2(\cos^2+\sen^2)+f_y^2(\sen^2+\cos^2)=f_x^2+f_y^2$.`,
      ],
      pitfalls: [r`Esquecer o $r$ em $x_\theta=-r\sen\theta$.`],
      takeaway: r`**$|\nabla f|^2$ não depende das coordenadas:** em polares é $z_r^2+\frac{z_\theta^2}{r^2}$.`,
    },
    "3.2": {
      check: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^4+y^2}`,
      steps: [
        r`**Retas $y=mx$:** $\frac{mx^3}{x^4+m^2x^2}=\frac{mx}{x^2+m^2}\to0$. Eixo $y$: $0$. Todas as retas dão $0$.`,
        r`**Mas isso não prova nada.** Repare que $x^4$ e $y^2$ têm o mesmo "peso" se $y\sim x^2$.`,
        r`**Parábola $y=x^2$:** $\frac{x^4}{x^4+x^4}=\frac12$.`,
        r`**$0\ne\frac12$:** o limite não existe.`,
      ],
      pitfalls: [r`Concluir que o limite é $0$ por ter testado "todas as retas".`],
      takeaway: r`**Quando as retas concordam, teste curvas que equilibram os termos do denominador** (aqui, $y=x^2$).`,
    },
  },

  "gradiente-e-otimizacao": {
    "0.0": {
      check: r`Calcule $\nabla f$ para $f=x^2y+y^3$`,
      steps: [
        r`**Gradiente = vetor das parciais:** $(f_x,f_y)$.`,
        r`**$f_x=2xy$, $f_y=x^2+3y^2$.** Em $(1,1)$: $(2,4)$.`,
      ],
      pitfalls: [r`Esquecer o $x^2$ em $f_y$.`],
      takeaway: r`**$\nabla f$ aponta para onde $f$ cresce mais rápido** e é perpendicular às curvas de nível.`,
    },
    "0.1": {
      check: r`Ache a derivada de $f=x^2+y^2$ em $(1,1)$ na direção de $(3,4)$.`,
      steps: [
        r`**Derivada direcional:** $D_\mathbf uf=\nabla f\cdot\mathbf u$, com $\mathbf u$ **unitário**.`,
        r`**Normalize:** $|(3,4)|=5$, $\mathbf u=\left(\frac35,\frac45\right)$.`,
        r`**$\nabla f(1,1)=(2,2)$:** $D_\mathbf uf=\frac{6+8}5=\frac{14}5$.`,
      ],
      pitfalls: [r`Usar $(3,4)$ sem normalizar (daria $14$).`],
      takeaway: r`**Direcional:** gradiente escalar vetor **unitário**.`,
    },
    "0.2": {
      check: r`Ache o plano tangente a $z=xy$ em $(2,3,6)$.`,
      steps: [
        r`**Fórmula:** $z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$.`,
        r`**$f_x=y=3$, $f_y=x=2$** no ponto.`,
        r`**Plano:** $z=6+3(x-2)+2(y-3)=3x+2y-6$.`,
      ],
      pitfalls: [r`Trocar $f_x$ e $f_y$ (aqui $f_x=y$, não $x$).`],
      takeaway: r`**Plano tangente = aproximação linear:** $z\approx f+f_x\Delta x+f_y\Delta y$.`,
    },
    "0.3": {
      check: r`Ache e classifique o ponto crítico de $f=x^2+y^2-4x+6y$.`,
      steps: [
        r`**Crítico: $\nabla f=0$.** $2x-4=0$, $2y+6=0$: $(2,-3)$.`,
        r`**Teste da 2ª derivada:** $D=f_{xx}f_{yy}-f_{xy}^2=2\cdot2-0=4>0$ e $f_{xx}>0$: mínimo.`,
        r`**Valor:** $4+9-8-18=-13$. (Completando quadrados: $(x-2)^2+(y+3)^2-13$.)`,
      ],
      pitfalls: [r`Classificar só pelo sinal de $f_{xx}$, sem $D$.`],
      takeaway: r`**$D>0,f_{xx}>0$:** mínimo. **$D>0,f_{xx}<0$:** máximo. **$D<0$:** sela. **$D=0$:** inconclusivo.`,
    },
    "1.0": {
      check: r`Em que direção $f=xe^y$ cresce mais rápido`,
      steps: [
        r`**A maior taxa de crescimento é na direção do gradiente**, e vale $|\nabla f|$.`,
        r`**$\nabla f=(e^y,xe^y)$**; em $(2,0)$: $(1,2)$.`,
        r`**Taxa:** $\sqrt{1+4}=\sqrt5$.`,
      ],
      pitfalls: [r`Dar a direção sem a taxa (ou a taxa como vetor).`],
      takeaway: r`**Máximo crescimento:** direção $\nabla f$, taxa $|\nabla f|$. Máximo decrescimento: $-\nabla f$.`,
    },
    "1.1": {
      check: r`Classifique o ponto crítico de $f=x^2-y^2$.`,
      steps: [
        r`**Crítico:** $2x=0$, $-2y=0$: $(0,0)$.`,
        r`**$D=2\cdot(-2)-0=-4<0$:** sela.`,
        r`**Intuição:** no eixo $x$ é um mínimo ($x^2$), no eixo $y$ é um máximo ($-y^2$). Formato de sela de cavalo.`,
      ],
      pitfalls: [r`Chamar de mínimo porque "$f(0,0)=0$ é pequeno".`],
      takeaway: r`**$D<0$ ⟹ sela:** sobe numa direção e desce em outra.`,
    },
    "1.2": {
      check: r`Use a aproximação linear de $f=\sqrt{x^2+y^2}$`,
      steps: [
        r`**Ponto base fácil:** $(3,4)$, onde $f=5$.`,
        r`**Parciais:** $f_x=\frac xf=\frac35$, $f_y=\frac yf=\frac45$.`,
        r`**Variações:** $\Delta x=0{,}1$, $\Delta y=-0{,}1$.`,
        r`**Aproximação:** $5+0{,}6\cdot0{,}1-0{,}8\cdot0{,}1=4{,}98$. (Exato: $4{,}982\ldots$)`,
      ],
      pitfalls: [r`Esquecer que $\Delta y$ é negativo.`],
      takeaway: r`**$f(a+\Delta x,b+\Delta y)\approx f(a,b)+f_x\Delta x+f_y\Delta y$.** Escolha um ponto base com conta exata.`,
    },
    "2.0": {
      check: r`Classifique os pontos críticos de $f=x^3+y^3-3xy$.`,
      steps: [
        r`**Sistema:** $3x^2-3y=0\Rightarrow y=x^2$; $3y^2-3x=0\Rightarrow x=y^2$.`,
        r`**Substitua:** $x=x^4\Rightarrow x(x^3-1)=0$: $x=0$ ou $x=1$. Pontos $(0,0)$ e $(1,1)$.`,
        r`**Hessiana:** $f_{xx}=6x$, $f_{yy}=6y$, $f_{xy}=-3$. $D=36xy-9$.`,
        r`**$(0,0)$:** $D=-9<0$, sela. **$(1,1)$:** $D=27>0$, $f_{xx}=6>0$, mínimo local; $f=1+1-3=-1$.`,
      ],
      pitfalls: [r`Perder a solução $x=0$ ao dividir por $x$.`],
      takeaway: r`**Sistema não linear dos críticos:** isole uma variável e substitua; fatore em vez de dividir.`,
    },
    "2.1": {
      check: r`Ache o máximo e o mínimo de $f=x+y$ no círculo`,
      steps: [
        r`**Lagrange:** no extremo com restrição $g=c$, $\nabla f=\lambda\nabla g$ (as curvas de nível tangenciam a restrição).`,
        r`**$(1,1)=\lambda(2x,2y)$:** $2\lambda x=2\lambda y\Rightarrow x=y$.`,
        r`**Na restrição:** $2x^2=2\Rightarrow x=\pm1$. Pontos $(1,1)$ e $(-1,-1)$.`,
        r`**Compare:** $f=2$ e $f=-2$. Máximo $2$, mínimo $-2$.`,
      ],
      pitfalls: [r`Esquecer de usar a restrição para achar os pontos.`],
      takeaway: r`**Lagrange:** resolva $\nabla f=\lambda\nabla g$ junto com $g=c$ e compare os valores de $f$ nos candidatos.`,
    },
    "2.2": {
      check: r`Uma caixa sem tampa deve ter volume $4$`,
      steps: [
        r`**Modele:** base $x\times y$, altura $z$. Material (sem tampa): $S=xy+2xz+2yz$. Restrição $xyz=4\Rightarrow z=\frac4{xy}$.`,
        r`**Elimine $z$:** $S=xy+\frac8y+\frac8x$.`,
        r`**Críticos:** $S_x=y-\frac8{x^2}=0$, $S_y=x-\frac8{y^2}=0$. Por simetria $x=y$, e $x^3=8$: $x=y=2$, $z=1$.`,
        r`**Área:** $4+4+4=12$.`,
      ],
      pitfalls: [r`Contar a tampa ($2xy$ em vez de $xy$).`],
      takeaway: r`**Otimização aplicada:** escreva a função e a restrição, elimine uma variável (ou Lagrange) e zere o gradiente.`,
    },
    "3.0": {
      check: r`Ache o ponto do plano $x+2y+2z=9$ mais próximo da origem.`,
      steps: [
        r`**Minimize o quadrado da distância** $x^2+y^2+z^2$ (mesmo ponto, conta mais fácil).`,
        r`**Lagrange:** $(2x,2y,2z)=\lambda(1,2,2)$: o ponto é múltiplo da normal, $(x,y,z)=t(1,2,2)$.`,
        r`**No plano:** $t+4t+4t=9$, $t=1$. Ponto $(1,2,2)$.`,
        r`**Distância:** $3$. Confere com a fórmula $\frac{|9|}{\sqrt{1+4+4}}=3$.`,
      ],
      pitfalls: [r`Minimizar a raiz (as derivadas ficam piores).`],
      takeaway: r`**O ponto mais próximo de um plano está na direção da normal** a partir do ponto dado.`,
    },
    "3.1": {
      check: r`Maximize $f=xyz$ com $x+y+z=12$`,
      steps: [
        r`**Lagrange:** $(yz,xz,xy)=\lambda(1,1,1)$, então $yz=xz=xy$.`,
        r`**Como tudo é positivo:** $yz=xz\Rightarrow y=x$; $xz=xy\Rightarrow z=y$.`,
        r`**Na restrição:** $3x=12$, $x=y=z=4$. Máximo $64$.`,
      ],
      pitfalls: [r`Dividir por variável que poderia ser zero sem justificar (aqui são positivas).`],
      takeaway: r`**Soma fixa ⟹ produto máximo com tudo igual.**`,
    },
    "3.2": {
      check: r`Classifique os pontos críticos de $f=x^4+y^4-4xy+1$.`,
      steps: [
        r`**Sistema:** $4x^3-4y=0\Rightarrow y=x^3$; $4y^3-4x=0\Rightarrow x=y^3$.`,
        r`**Substitua:** $x=x^9\Rightarrow x(x^8-1)=0$: $x=0,\pm1$. Pontos $(0,0)$, $(1,1)$, $(-1,-1)$.`,
        r`**$D=f_{xx}f_{yy}-f_{xy}^2=144x^2y^2-16$.**`,
        r`**$(0,0)$:** $D=-16$, sela. **$(\pm1,\pm1)$:** $D=128>0$, $f_{xx}=12>0$: mínimos, com $f=1+1-4+1=-1$.`,
      ],
      pitfalls: [r`Esquecer o ponto $(-1,-1)$.`],
      takeaway: r`**Equação tipo $x=x^9$:** fatore $x(x^8-1)$ para não perder raízes.`,
    },
  },

  "integrais-duplas": {
    "0.0": {
      check: r`Calcule $\displaystyle\int_0^2\!\!\int_0^3xy\,dy\,dx$.`,
      steps: [
        r`**Retângulo e integrando que separa ($x\cdot y$):** a dupla vira produto de simples.`,
        r`**$\int_0^2x\,dx=2$ e $\int_0^3y\,dy=\frac92$.** Produto: $9$.`,
      ],
      pitfalls: [r`Usar isso quando os limites dependem da outra variável (aí não separa).`],
      takeaway: r`**Retângulo + $f(x)g(y)$:** $\iint=\int f\cdot\int g$.`,
    },
    "0.1": {
      check: r`Calcule $\displaystyle\int_0^1\!\!\int_0^xy\,dy\,dx`,
      steps: [
        r`**De dentro para fora.** Por dentro (em $y$, com $x$ fixo): $\left[\frac{y^2}2\right]_0^x=\frac{x^2}2$.`,
        r`**Por fora:** $\int_0^1\frac{x^2}2dx=\frac16$.`,
      ],
      pitfalls: [r`Integrar em $x$ primeiro com limite $x$ (não faz sentido).`],
      takeaway: r`**Limite variável:** ele pertence à integral de fora; resolva a de dentro primeiro.`,
    },
    "0.2": {
      check: r`Use uma integral dupla para achar a área entre $y=x$ e $y=x^2$.`,
      steps: [
        r`**Área = $\iint_D1\,dA$.**`,
        r`**Região:** $0\le x\le1$, e para cada $x$, $y$ vai de $x^2$ (embaixo) a $x$ (em cima).`,
        r`**$\int_0^1\int_{x^2}^xdy\,dx=\int_0^1(x-x^2)dx=\frac16$.**`,
      ],
      pitfalls: [r`Inverter os limites em $y$ (dá área negativa).`],
      takeaway: r`**Área com dupla:** integre $1$. A integral de dentro devolve "cima menos baixo".`,
    },
    "0.3": {
      check: r`Calcule $\displaystyle\iint_Ry\sen x\,dA$`,
      steps: [
        r`**Retângulo e produto: separe.** $\int_0^\pi\sen x\,dx=2$; $\int_0^1y\,dy=\frac12$.`,
        r`**Resultado:** $1$.`,
      ],
      pitfalls: [r`Errar $\int_0^\pi\sen x=[-\cos x]_0^\pi=2$.`],
      takeaway: r`**Separável em retângulo:** sempre procure isso primeiro.`,
    },
    "1.0": {
      check: r`Calcule $\displaystyle\iint_Dxy\,dA$, com $D$ entre $y=x^2$ e $y=\sqrt x$.`,
      steps: [
        r`**Região:** cruzam em $0$ e $1$; em $(0,1)$, $\sqrt x>x^2$. Então $x^2\le y\le\sqrt x$.`,
        r`**Por dentro:** $x\left[\frac{y^2}2\right]_{x^2}^{\sqrt x}=\frac x2(x-x^4)=\frac12(x^2-x^5)$.`,
        r`**Por fora:** $\frac12\left(\frac13-\frac16\right)=\frac1{12}$.`,
      ],
      pitfalls: [r`Trocar qual curva está por cima.`],
      takeaway: r`**Tipo I:** $x$ entre números, $y$ entre curvas (baixo → cima).`,
    },
    "1.1": {
      check: r`Calcule $\displaystyle\iint_D(x^2+y^2)\,dA$ no disco`,
      steps: [
        r`**Disco + $x^2+y^2$: coordenadas polares.** $x^2+y^2=r^2$ e $dA=r\,dr\,d\theta$.`,
        r`**Limites:** $0\le r\le2$, $0\le\theta\le2\pi$.`,
        r`**$\int_0^{2\pi}\int_0^2r^3dr\,d\theta=2\pi\cdot4=8\pi$.**`,
      ],
      pitfalls: [r`Esquecer o $r$ do $dA$ (o "jacobiano").`],
      takeaway: r`**Polares:** $dA=r\,dr\,d\theta$. Nunca esqueça o $r$.`,
    },
    "1.2": {
      check: r`Ache o volume do sólido sob $z=6-x-2y$ no primeiro octante.`,
      steps: [
        r`**Base:** onde $z\ge0$, $x,y\ge0$: triângulo $x+2y\le6$, com $0\le x\le6$, $0\le y\le\frac{6-x}2$.`,
        r`**Por dentro:** $\int_0^{(6-x)/2}(6-x-2y)dy=(6-x)y-y^2\Big|_0^{(6-x)/2}=\frac{(6-x)^2}4$.`,
        r`**Por fora:** $\int_0^6\frac{(6-x)^2}4dx=\frac{216}{12}=18$.`,
        r`**Confere:** é um tetraedro de "arestas" $6,3,6$: $\frac{6\cdot3\cdot6}6=18$ ✓.`,
      ],
      pitfalls: [r`Usar o retângulo $[0,6]\times[0,3]$ como base (a base é triangular).`],
      takeaway: r`**Volume sob $z=f$:** $\iint_Df\,dA$, com $D$ a sombra do sólido no plano $xy$.`,
    },
    "2.0": {
      check: r`Calcule $\displaystyle\int_0^1\!\!\int_y^1\sen(x^2)\,dx\,dy`,
      steps: [
        r`**$\sen(x^2)$ não tem primitiva elementar em $x$.** Troque a ordem de integração.`,
        r`**Desenhe a região:** $0\le y\le1$ e $y\le x\le1$, ou seja, o triângulo $0\le y\le x\le1$. Na outra ordem: $0\le x\le1$, $0\le y\le x$.`,
        r`**Nova integral:** $\int_0^1\int_0^x\sen(x^2)dy\,dx=\int_0^1x\sen(x^2)dx$. Apareceu o $x$ que faltava!`,
        r`**Substituição $u=x^2$:** $\left[-\frac{\cos(x^2)}2\right]_0^1=\frac{1-\cos1}2$.`,
      ],
      pitfalls: [r`Trocar a ordem sem redesenhar a região (limites errados).`],
      takeaway: r`**Integral impossível numa ordem? Troque a ordem.** Sempre desenhe a região antes.`,
    },
    "2.1": {
      check: r`Calcule $\displaystyle\iint_Dy\,dA$ no semidisco superior`,
      steps: [
        r`**Polares:** $y=r\sen\theta$, $dA=r\,dr\,d\theta$, $0\le r\le1$, $0\le\theta\le\pi$ (só a metade de cima).`,
        r`**Separe:** $\int_0^\pi\sen\theta\,d\theta\cdot\int_0^1r^2dr=2\cdot\frac13=\frac23$.`,
      ],
      pitfalls: [r`Usar $\theta$ até $2\pi$ (daria $0$, a metade de baixo cancela).`],
      takeaway: r`**Semidisco superior:** $\theta\in[0,\pi]$.`,
    },
    "2.2": {
      check: r`Uma placa ocupa $[0,1]\times[0,1]$ com densidade`,
      steps: [
        r`**Massa:** $m=\iint(x+y)dA=\frac12+\frac12=1$.`,
        r`**Momento em $x$:** $\iint x(x+y)dA=\iint x^2+\iint xy=\frac13+\frac14=\frac7{12}$.`,
        r`**$\bar x=\frac{7/12}1=\frac7{12}$.** Maior que $\frac12$: faz sentido, a placa é mais densa à direita.`,
      ],
      pitfalls: [r`Esquecer de dividir pela massa.`],
      takeaway: r`**Centro de massa:** $\bar x=\frac{\iint x\rho\,dA}{\iint\rho\,dA}$.`,
    },
    "3.0": {
      check: r`Calcule $\displaystyle\int_{-\infty}^{\infty}e^{-x^2}\,dx`,
      steps: [
        r`**Não há primitiva elementar.** Truque: $I^2=\int e^{-x^2}dx\int e^{-y^2}dy=\iint_{\mathbb R^2}e^{-(x^2+y^2)}dA$.`,
        r`**Polares:** $\int_0^{2\pi}\int_0^\infty e^{-r^2}r\,dr\,d\theta$. O $r$ do jacobiano é exatamente o que faltava!`,
        r`**$\int_0^\infty e^{-r^2}r\,dr=\frac12$.** Então $I^2=2\pi\cdot\frac12=\pi$.`,
        r`**$I>0$:** $I=\sqrt\pi$.`,
      ],
      pitfalls: [r`Esquecer que se calculou $I^2$ e responder $\pi$.`],
      takeaway: r`**Integral gaussiana:** $\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$, via quadrado + polares.`,
    },
    "3.1": {
      check: r`Use polares para achar o volume da bola de raio $a$.`,
      steps: [
        r`**Metade de cima:** $z=\sqrt{a^2-r^2}$ sobre o disco $r\le a$. Volume total: o dobro.`,
        r`**$V=2\int_0^{2\pi}\int_0^a\sqrt{a^2-r^2}\,r\,dr\,d\theta$.**`,
        r`**Substituição $u=a^2-r^2$:** $\int_0^a\sqrt{a^2-r^2}r\,dr=\frac{a^3}3$.`,
        r`**$V=2\cdot2\pi\cdot\frac{a^3}3=\frac43\pi a^3$.**`,
      ],
      pitfalls: [r`Esquecer de dobrar.`],
      takeaway: r`**Sólidos simétricos:** calcule metade e dobre. O $r$ do jacobiano costuma facilitar a substituição.`,
    },
    "3.2": {
      check: r`Calcule $\displaystyle\int_0^1\!\!\int_{2y}^2e^{x^2}\,dx\,dy`,
      steps: [
        r`**$e^{x^2}$ não integra em $x$:** troque a ordem.`,
        r`**Região:** $0\le y\le1$, $2y\le x\le2$. Ou seja, $0\le y\le\frac x2$, $0\le x\le2$.`,
        r`**Nova:** $\int_0^2\int_0^{x/2}e^{x^2}dy\,dx=\int_0^2\frac x2e^{x^2}dx$.`,
        r`**Substituição:** $\left[\frac{e^{x^2}}4\right]_0^2=\frac{e^4-1}4$.`,
      ],
      pitfalls: [r`Errar o novo limite de $y$: é $\frac x2$, não $2x$.`],
      takeaway: r`**$e^{x^2}$, $\sen(x^2)$, $\cos(x^2)$ por dentro:** sinal de que é para trocar a ordem.`,
    },
  },

  "integrais-triplas": {
    "0.0": {
      check: r`Calcule $\displaystyle\int_0^1\!\!\int_0^1\!\!\int_0^1(x+y+z)`,
      steps: [
        r`**Separe em três integrais:** $\iiint x+\iiint y+\iiint z$.`,
        r`**Cada uma** é $\int_0^1t\,dt\cdot1\cdot1=\frac12$. Total $\frac32$.`,
      ],
      pitfalls: [r`Multiplicar em vez de somar as partes.`],
      takeaway: r`**Integral da soma = soma das integrais.** Use simetria entre as variáveis.`,
    },
    "0.1": {
      check: r`Ache o volume do tetraedro $x,y,z\ge0$, $x+y+z\le1$.`,
      steps: [
        r`**Volume = $\iiint1\,dV$.** Limites de fora para dentro: $x\in[0,1]$; $y\in[0,1-x]$; $z\in[0,1-x-y]$.`,
        r`**Por dentro:** $1-x-y$. **Meio:** $\int_0^{1-x}(1-x-y)dy=\frac{(1-x)^2}2$.`,
        r`**Fora:** $\int_0^1\frac{(1-x)^2}2dx=\frac16$.`,
      ],
      pitfalls: [r`Usar limites constantes (seria o cubo).`],
      takeaway: r`**Tetraedro de arestas $a,b,c$:** volume $\frac{abc}6$.`,
    },
    "0.2": {
      check: r`Calcule $\displaystyle\int_0^1\!\!\int_0^z\!\!\int_0^ydx\,dy\,dz`,
      steps: [
        r`**Dentro ($x$):** $y$.`,
        r`**Meio ($y$ de $0$ a $z$):** $\frac{z^2}2$.`,
        r`**Fora:** $\int_0^1\frac{z^2}2dz=\frac16$.`,
      ],
      pitfalls: [r`Integrar na ordem errada (a ordem é dada por $dx\,dy\,dz$).`],
      takeaway: r`**Ordem:** o primeiro diferencial é a integral de dentro.`,
    },
    "0.3": {
      check: r`Escreva o ponto $(1,1,\sqrt2)$ em coordenadas esféricas.`,
      steps: [
        r`**$\rho$ = distância à origem:** $\sqrt{1+1+2}=2$.`,
        r`**$\varphi$ = ângulo com o eixo $z$:** $\cos\varphi=\frac z\rho=\frac{\sqrt2}2$, $\varphi=\frac\pi4$.`,
        r`**$\theta$ = ângulo no plano $xy$:** $\tg\theta=\frac yx=1$, no 1º quadrante, $\theta=\frac\pi4$.`,
      ],
      pitfalls: [r`Confundir $\varphi$ (do eixo $z$) com $\theta$ (do eixo $x$).`],
      takeaway: r`**Esféricas:** $x=\rho\sen\varphi\cos\theta$, $y=\rho\sen\varphi\sen\theta$, $z=\rho\cos\varphi$.`,
    },
    "1.0": {
      check: r`Ache o volume entre o paraboloide $z=x^2+y^2$ e o plano $z=4$.`,
      steps: [
        r`**Cilíndricas:** paraboloide é $z=r^2$. Para cada $(r,\theta)$, $z$ vai de $r^2$ a $4$.`,
        r`**Projeção:** $r^2=4\Rightarrow r\le2$.`,
        r`**$V=\int_0^{2\pi}\int_0^2(4-r^2)r\,dr\,d\theta=2\pi\left[2r^2-\frac{r^4}4\right]_0^2=2\pi(8-4)=8\pi$.**`,
      ],
      pitfalls: [r`Esquecer o $r$ do $dV=r\,dz\,dr\,d\theta$.`],
      takeaway: r`**Simetria em torno do eixo $z$ → cilíndricas**, $dV=r\,dz\,dr\,d\theta$.`,
    },
    "1.1": {
      check: r`Calcule $\displaystyle\iiint_B(x^2+y^2+z^2)\,dV$ na bola`,
      steps: [
        r`**Bola + $x^2+y^2+z^2$ → esféricas:** integrando $\rho^2$, $dV=\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$.`,
        r`**Separe:** $\int_0^{2\pi}d\theta\cdot\int_0^\pi\sen\varphi\,d\varphi\cdot\int_0^1\rho^4d\rho=2\pi\cdot2\cdot\frac15=\frac{4\pi}5$.`,
      ],
      pitfalls: [r`Esquecer o $\rho^2\sen\varphi$.`],
      takeaway: r`**Esféricas:** $dV=\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$, com $\varphi\in[0,\pi]$.`,
    },
    "1.2": {
      check: r`Ache a massa do cubo $[0,1]^3$ com densidade`,
      steps: [
        r`**Massa = $\iiint\rho\,dV$.** Separa: $\int x\cdot\int y\cdot\int z=\left(\frac12\right)^3=\frac18$.`,
      ],
      pitfalls: [r`Somar em vez de multiplicar (o integrando é produto).`],
      takeaway: r`**Caixa + produto de funções de cada variável:** produto de integrais simples.`,
    },
    "2.0": {
      check: r`Ache o volume acima do cone $z=\sqrt{x^2+y^2}$`,
      steps: [
        r`**Esféricas:** o cone $z=r$ faz $45^\circ$ com o eixo $z$: $\varphi=\frac\pi4$. A esfera: $\rho=\sqrt2$.`,
        r`**"Acima do cone" é perto do eixo $z$:** $0\le\varphi\le\frac\pi4$.`,
        r`**Separe:** $2\pi\cdot\int_0^{\pi/4}\sen\varphi\,d\varphi\cdot\int_0^{\sqrt2}\rho^2d\rho=2\pi\left(1-\frac{\sqrt2}2\right)\frac{2\sqrt2}3$.`,
        r`**Simplifique:** $\frac{4\pi(\sqrt2-1)}3$.`,
      ],
      pitfalls: [r`Usar $\varphi$ de $\frac\pi4$ a $\pi$ (é a parte abaixo do cone).`],
      takeaway: r`**"Casquinha de sorvete" (cone + esfera):** esféricas com $\varphi$ de $0$ ao ângulo do cone.`,
    },
    "2.1": {
      check: r`Calcule $\displaystyle\iiint_Ez\,dV$ no cilindro`,
      steps: [
        r`**Cilíndricas:** $\int_0^{2\pi}\int_0^1\int_0^3z\,r\,dz\,dr\,d\theta$.`,
        r`**Separe:** $2\pi\cdot\frac12\cdot\frac92=\frac{9\pi}2$.`,
        r`**Interpretação:** volume $3\pi$ vezes altura média $\frac32$.`,
      ],
      pitfalls: [r`Esquecer o $r$.`],
      takeaway: r`**$\iiint z\,dV=$ volume $\times\bar z$.** Útil para conferir.`,
    },
    "2.2": {
      check: r`Ache a altura do centro de massa da meia bola sólida`,
      steps: [
        r`**Por simetria, $\bar x=\bar y=0$.** Falta $\bar z=\frac1V\iiint z\,dV$.`,
        r`**Esféricas:** $z=\rho\cos\varphi$, $\varphi\in[0,\frac\pi2]$. $\iiint z\,dV=2\pi\cdot\int_0^{\pi/2}\cos\varphi\sen\varphi\,d\varphi\cdot\int_0^1\rho^3d\rho=2\pi\cdot\frac12\cdot\frac14=\frac\pi4$.`,
        r`**$V=\frac{2\pi}3$:** $\bar z=\frac{\pi/4}{2\pi/3}=\frac38$.`,
      ],
      pitfalls: [r`Usar $\varphi$ até $\pi$ (bola inteira).`],
      takeaway: r`**Use simetria para zerar coordenadas do centro de massa.** Meia bola: $\bar z=\frac38R$.`,
    },
    "3.0": {
      check: r`Calcule $\displaystyle\iiint_Be^{(x^2+y^2+z^2)^{3/2}}`,
      steps: [
        r`**$(x^2+y^2+z^2)^{3/2}=\rho^3$:** esféricas.`,
        r`**Ângulos:** $\int d\theta\int\sen\varphi\,d\varphi=2\pi\cdot2=4\pi$.`,
        r`**Radial:** $\int_0^1e^{\rho^3}\rho^2d\rho$. O $\rho^2$ do jacobiano é a derivada de $\rho^3$ (a menos de $3$): $u=\rho^3$ dá $\frac{e-1}3$.`,
        r`**Total:** $\frac{4\pi(e-1)}3$.`,
      ],
      pitfalls: [r`Esquecer o $\rho^2$ e ficar com $\int e^{\rho^3}d\rho$, impossível.`],
      takeaway: r`**O jacobiano muitas vezes é o que torna a integral possível.**`,
    },
    "3.1": {
      check: r`Ache o volume dentro da esfera $x^2+y^2+z^2=4$ e fora do cilindro`,
      steps: [
        r`**Cilíndricas:** fora do cilindro $r\ge1$, dentro da esfera $r\le2$ e $|z|\le\sqrt{4-r^2}$.`,
        r`**$V=\int_0^{2\pi}\int_1^22\sqrt{4-r^2}\,r\,dr\,d\theta$.**`,
        r`**Substituição:** $\int_1^2\sqrt{4-r^2}r\,dr=\left[-\frac{(4-r^2)^{3/2}}3\right]_1^2=\frac{3^{3/2}}3=\sqrt3$.`,
        r`**$V=2\pi\cdot2\sqrt3=4\sqrt3\pi$.**`,
      ],
      pitfalls: [r`Esquecer o fator $2$ (parte de cima e de baixo).`],
      takeaway: r`**Esfera furada por cilindro:** cilíndricas, com $z$ entre $\pm\sqrt{R^2-r^2}$.`,
    },
    "3.2": {
      check: r`Reescreva $\displaystyle\int_0^1\!\!\int_0^x\!\!\int_0^yf\,dz\,dy\,dx`,
      steps: [
        r`**Escreva a região como cadeia de desigualdades:** $0\le z\le y\le x\le1$.`,
        r`**Nova ordem ($z$ por fora):** $z$ vai de $0$ a $1$.`,
        r`**Para $z$ fixo:** $y$ vai de $z$ a $1$; para $y$ fixo, $x$ vai de $y$ a $1$.`,
        r`**Resultado:** $\int_0^1\int_z^1\int_y^1f\,dx\,dy\,dz$.`,
      ],
      pitfalls: [r`Copiar os limites antigos trocando as letras.`],
      takeaway: r`**Trocar ordem em triplas:** escreva a região como $a\le u\le v\le w\le b$ e leia os limites na nova ordem.`,
    },
  },
};
