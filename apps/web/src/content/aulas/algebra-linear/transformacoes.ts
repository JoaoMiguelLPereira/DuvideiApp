import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const transformacoesLineares: Lesson = {
  slug: "transformacoes-lineares",
  title: "Transformações Lineares",
  summary: "Funções que respeitam soma e produto por escalar, sua matriz, núcleo e imagem.",
  goals: [
    "Decidir se uma transformação é linear",
    "Montar a matriz canônica pelas imagens da base",
    "Achar uma transformação a partir das imagens de uma base",
    "Calcular núcleo, imagem e usar o teorema do núcleo e da imagem",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição e teste",
      blocks: [
        {
          type: "text",
          text: r`Em Álgebra Linear, os vetores não ficam parados: eles são girados, espelhados, projetados, derivados ou esticados. Uma **transformação linear** é exatamente o tipo de função que realiza esses movimentos sem "entortar" a estrutura do espaço — ela mantém retas como retas, mantém paralelismo e deixa a origem sempre no mesmo lugar.`,
        },
        {
          type: "intuition",
          title: "O que significa respeitar a estrutura linear?",
          text: r`Quer dizer que a ordem entre fazer combinações lineares e aplicar $T$ não importa: somar dois vetores antes ou depois de aplicar $T$ dá o mesmo resultado, e esticar um vetor por um número $k$ antes ou depois também dá o mesmo resultado. Em resumo, $T$ preserva combinações lineares: $T(au+bv)=a\,T(u)+b\,T(v)$.`,
        },
        {
          type: "formula",
          title: "Transformação linear",
          text: r`Uma função $T:V\to W$ entre espaços vetoriais reais é **linear** se, para todos $u,v\in V$ e todo escalar $k\in\mathbb R$: $$T(u+v)=T(u)+T(v)\qquad\text{e}\qquad T(ku)=k\,T(u).$$`,
        },
        {
          type: "text",
          text: r`Da segunda propriedade sai um atalho poderoso: tomando $k=0$, temos $T(0)=T(0\cdot u)=0\cdot T(u)=0$. Ou seja, **toda transformação linear leva o zero do domínio no zero do contradomínio**. Além disso, para funções de $\mathbb R^n$ em $\mathbb R^m$, $T$ é linear se e somente se cada coordenada da saída for uma soma do tipo $a_1x_1+\dots+a_nx_n$ — sem constantes somadas, sem produtos entre variáveis, sem potências diferentes de $1$ e sem funções como seno ou módulo.`,
        },
        {
          type: "compare",
          title: "É linear vs. Não é linear",
          left: {
            label: "Transformações lineares",
            tone: "good",
            items: [
              r`$T(x,y)=(2x-y,\ 3x)$: só combinações lineares puras das variáveis.`,
              r`Rotações, reflexões e projeções por retas que passam pela origem.`,
              r`Fora de $\mathbb R^n$: derivar polinômios ($T(p)=p'$), transpor matrizes ($T(A)=A^T$) e calcular o traço.`,
            ],
          },
          right: {
            label: "NÃO são lineares",
            tone: "bad",
            items: [
              r`$T(x,y)=(x+1,\ y)$: constante somada desloca a origem ($T(0,0)=(1,0)\ne(0,0)$).`,
              r`$T(x,y)=(xy,\ x)$ ou $(x^2,\ y)$: produto ou potência de variáveis quebra $T(ku)=kT(u)$.`,
              r`$T(x,y)=(|x|,\ \sin y)$: módulo, seno, raiz ou exponencial não preservam escala nem soma.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como testar se T é linear na prova",
          steps: [
            r`**Teste relâmpago do zero:** calcule $T(0)$. Se der diferente de $0$, pare na hora — **não é linear**. (Se der $0$, ainda não prova que é linear: apenas não descartou.)`,
            r`**Procure sinais de não linearidade:** se houver produto entre variáveis ($xy$), potência ($x^2$), módulo, raiz ou constante somada, escolha vetores numéricos simples para exibir um contraexemplo de $T(ku)\ne kT(u)$ ou $T(u+v)\ne T(u)+T(v)$.`,
            r`**Prove genericamente quando for linear:** tome vetores genéricos $u,v\in V$ e $k\in\mathbb R$, abra $T(u+v)$ até chegar em $T(u)+T(v)$, e abra $T(ku)$ até chegar em $kT(u)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Testando com o critério do zero e contraexemplo",
          open: true,
          statement: r`Decida se $T_1(x,y)=(x+1,\ y)$ e $T_2(x,y)=(xy,\ x)$ são transformações lineares.`,
          understand: r`Vamos aplicar o teste do zero primeiro. Quando ele passar (der zero), precisamos investigar se os dois axiomas da linearidade realmente valem.`,
          steps: [
            r`**Teste $T_1$ no vetor nulo:** $$T_1(0,0)=(0+1,\ 0)=(1,0)\ne(0,0).$$ Como uma transformação linear obrigatoriamente leva zero em zero, $T_1$ **não é linear**.`,
            r`**Teste $T_2$ no vetor nulo:** $T_2(0,0)=(0\cdot 0,\ 0)=(0,0)$. Passou no teste do zero, mas isso **não garante** linearidade!`,
            r`**Teste a homogeneidade em $T_2$** escolhendo $v=(1,1)$ e $k=2$: $$T_2(2v)=T_2(2,2)=(2\cdot 2,\ 2)=(4,2),$$ enquanto $$2\,T_2(v)=2\,T_2(1,1)=2(1\cdot 1,\ 1)=2(1,1)=(2,2).$$ Como $(4,2)\ne(2,2)$, a propriedade $T_2(kv)=k\,T_2(v)$ falhou.`,
          ],
          answer: r`Nenhuma das duas é linear`,
          pitfalls: [
            r`Achar que $T(0)=0$ basta para concluir que $T$ é linear. Como vimos em $T_2$, levar zero em zero é **necessário**, mas **não suficiente**.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`A função $T(x,y)=(x^2,\ 2y)$ satisfaz $T(0,0)=(0,0)$. Ela é uma transformação linear?`,
          options: [
            {
              label: r`Sim, porque leva a origem na origem e não tem constante somada`,
              feedback: r`Armadilha clássica! Passar por $(0,0)$ é obrigatório, mas não suficiente: o termo $x^2$ faz $T(2,0)=(4,0)$, enquanto $2T(1,0)=(2,0)$.`,
            },
            {
              label: r`Não, porque o termo $x^2$ quebra a proporcionalidade ($T(2,0)\ne 2T(1,0)$)`,
              correct: true,
              feedback: r`Exato! Testando $v=(1,0)$ e $k=2$, temos $T(2,0)=(4,0)\ne 2(1,0)=(2,0)$. Logo, não é linear.`,
            },
            {
              label: r`Não, porque a segunda coordenada multiplica $y$ por $2$`,
              feedback: r`Multiplicar uma coordenada por constante ($2y$) é perfeitamente linear; o problema está exclusivamente na potência $x^2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "matriz",
      title: "A matriz de uma transformação",
      blocks: [
        {
          type: "text",
          text: r`Uma propriedade extraordinária das transformações lineares é que você não precisa conhecer $T(v)$ para todos os infinitos vetores de $V$: basta saber o que $T$ faz nos vetores de uma **base** $\{v_1,\dots,v_n\}$! Como qualquer vetor se escreve de forma única como $v=a_1v_1+\dots+a_nv_n$, a linearidade determina automaticamente: $$T(v)=a_1T(v_1)+\dots+a_nT(v_n).$$`,
        },
        {
          type: "intuition",
          title: "Por que as imagens da base canônica viram colunas?",
          text: r`Em $\mathbb R^n$, todo vetor $x=(x_1,\dots,x_n)$ já é a combinação $x_1e_1+\dots+x_ne_n$ dos vetores da base canônica. Aplicando $T$, vem $T(x)=x_1T(e_1)+\dots+x_nT(e_n)$. Mas combinar colunas com pesos $x_1,\dots,x_n$ é exatamente a definição da multiplicação matriz-vetor $Ax$!`,
        },
        {
          type: "formula",
          title: "Matriz canônica",
          text: r`A matriz canônica $[T]$ de $T:\mathbb R^n\to\mathbb R^m$ tem dimensões $m\times n$ e suas **colunas** são $T(e_1),\dots,T(e_n)$, de modo que $T(x)=[T]\,x$. Por exemplo, para $T(x,y)=(2x-y,\ x+3y)$, temos $T(1,0)=(2,1)$ e $T(0,1)=(-1,3)$, logo $$[T]=${m([2, -1], [1, 3])}.$$`,
        },
        {
          type: "warning",
          text: r`Nunca coloque $T(e_1),\dots,T(e_n)$ como **linhas**! Eles entram sempre em pé, como **colunas**. Além disso, para $T:\mathbb R^n\to\mathbb R^m$, a matriz tem $m$ linhas (saída) e $n$ colunas (entrada).`,
        },
        {
          type: "recipe",
          title: "Como achar T(x,y) a partir das imagens de outra base",
          steps: [
            r`Escreva o vetor genérico $(x,y)$ como combinação linear $a\,v_1 + b\,v_2$ da base fornecida, resolvendo o sistema para achar $a$ e $b$ em função de $x$ e $y$.`,
            r`Aplique $T$ nos dois lados usando a linearidade: $T(x,y) = a\,T(v_1) + b\,T(v_2)$.`,
            r`Substitua os valores dados de $T(v_1)$ e $T(v_2)$ e simplifique cada coordenada.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando T(x,y) a partir de uma base não canônica",
          open: true,
          statement: r`Seja $T:\mathbb R^2\to\mathbb R^2$ linear com $T(1,1)=(3,1)$ e $T(1,-1)=(1,1)$. Encontre a expressão geral de $T(x,y)$.`,
          understand: r`Não sabemos $T(1,0)$ nem $T(0,1)$ diretamente, mas $\{(1,1),(1,-1)\}$ é uma base de $\mathbb R^2$. Se descobrirmos como escrever $(x,y)$ nessa base, a linearidade entrega $T(x,y)$.`,
          steps: [
            r`**Escreva $(x,y)$ na base $\{(1,1),(1,-1)\}$:** queremos $a,b\in\mathbb R$ tais que $$(x,y)=a(1,1)+b(1,-1)=(a+b,\ a-b).$$`,
            r`**Resolva o sistema para $a$ e $b$:** somando $a+b=x$ com $a-b=y$, obtemos $2a=x+y \implies a=\dfrac{x+y}{2}$. Subtraindo a segunda da primeira, $2b=x-y \implies b=\dfrac{x-y}{2}$. Logo: $$(x,y)=\frac{x+y}{2}(1,1)+\frac{x-y}{2}(1,-1).$$`,
            r`**Aplique $T$ usando a linearidade:** $$T(x,y)=\frac{x+y}{2}\,T(1,1)+\frac{x-y}{2}\,T(1,-1)=\frac{x+y}{2}(3,1)+\frac{x-y}{2}(1,1).$$`,
            r`**Simplifique coordenada a coordenada:** $$\left(\frac{3x+3y+x-y}{2},\ \frac{x+y+x-y}{2}\right)=\left(\frac{4x+2y}{2},\ \frac{2x}{2}\right)=(2x+y,\ x).$$`,
            r`**Conferência rápida:** $T(1,1)=(2+1,\ 1)=(3,1)$ ✓ e $T(1,-1)=(2-1,\ 1)=(1,1)$ ✓.`,
          ],
          answer: r`$T(x,y)=(2x+y,\ x)$`,
          takeaway: r`Se o enunciado pedir a matriz canônica depois disso, basta ler as colunas diretamente: $[T]=${m([2, 1], [1, 0])}$.`,
        },
      ],
    },
    {
      id: "nucleo-imagem",
      title: "Núcleo e imagem",
      blocks: [
        {
          type: "text",
          text: r`Para entender o alcance e a perda de informação de $T:V\to W$, definimos dois subespaços fundamentais: o **núcleo** $N(T)=\{v\in V : T(v)=0\}$ (quem é anulado por $T$) e a **imagem** $\operatorname{Im}(T)=\{T(v) : v\in V\}$ (quem é atingido por $T$). Quando $T:\mathbb R^n\to\mathbb R^m$ tem matriz canônica $A$, o núcleo é o espaço nulo de $A$ (soluções de $Ax=0$) e a imagem é o espaço coluna de $A$ (gerado por $T(e_1),\dots,T(e_n)$).`,
        },
        {
          type: "intuition",
          title: "Conservação de dimensões",
          text: r`Imagine a dimensão do domínio $\dim V$ como a quantidade total de "graus de liberdade" que entram em $T$. Toda dimensão que cai no núcleo $N(T)$ é informação esmagada a zero; as dimensões que sobrevivem formam a imagem $\operatorname{Im}(T)$. Somando o que zerou com o que sobreviveu, recuperamos exatamente a dimensão de partida.`,
        },
        {
          type: "formula",
          title: "Teorema do núcleo e da imagem",
          text: r`$$\dim N(T)+\dim\operatorname{Im}(T)=\dim V\qquad(\text{dimensão do domínio}).$$`,
        },
        {
          type: "text",
          text: r`Esses dois subespaços respondem na hora se $T$ é injetora, sobrejetora ou bijetora:`,
        },
        {
          type: "list",
          items: [
            r`$T$ é **injetora** (vetores diferentes nunca colidem no mesmo resultado) $\iff N(T)=\{0\}$, ou seja, $\dim N(T)=0$. (Porque $T(u)=T(v)\iff T(u-v)=0\iff u-v\in N(T)$.)`,
            r`$T$ é **sobrejetora** (cobre todo o contradomínio) $\iff \operatorname{Im}(T)=W$, ou seja, $\dim\operatorname{Im}(T)=\dim W$.`,
            r`Quando $\dim V=\dim W$, as duas propriedades andam juntas: injetora $\iff$ sobrejetora $\iff$ bijetora.`,
            r`Se $\dim V>\dim W$, nunca é injetora (há dimensões demais para caber sem esmagar algo no núcleo); se $\dim V<\dim W$, nunca é sobrejetora (faltam dimensões para cobrir $W$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Calculando núcleo, imagem e classificando T",
          open: true,
          statement: r`Para $T:\mathbb R^3\to\mathbb R^3$ definida por $T(x,y,z)=(x+y,\ y+z,\ x+2y+z)$, encontre $N(T)$, $\operatorname{Im}(T)$ e diga se $T$ é injetora ou sobrejetora.`,
          understand: r`O domínio é $\mathbb R^3$ ($\dim V=3$). Primeiro resolvemos $T(x,y,z)=(0,0,0)$ para achar o núcleo; depois usamos o teorema para descobrir $\dim\operatorname{Im}(T)$ e descrevemos a imagem pelas colunas de $T$.`,
          steps: [
            r`**Encontre o núcleo resolvendo $T(x,y,z)=(0,0,0)$:** $$\begin{cases}x+y=0\\ y+z=0\\ x+2y+z=0\end{cases}$$ Repare que a terceira equação é exatamente a soma das duas primeiras, então ela não traz restrição nova. Fazendo $z=t$, obtemos $y=-t$ e $x=-y=t$. Logo, os vetores do núcleo são $(t,-t,t)=t(1,-1,1)$, isto é, $$N(T)=\operatorname{span}\{(1,-1,1)\}, \qquad \dim N(T)=1.$$`,
            r`**Calcule a dimensão da imagem pelo teorema:** como $\dim V=3$, $$\dim\operatorname{Im}(T)=3-\dim N(T)=3-1=2.$$`,
            r`**Descreva a imagem pelas colunas da matriz:** $T(e_1)=(1,0,1)$, $T(e_2)=(1,1,2)$ e $T(e_3)=(0,1,1)$. Como $\dim\operatorname{Im}(T)=2$ e $(1,0,1)$ e $(1,1,2)$ não são múltiplos, eles são LI e formam uma base da imagem. Além disso, escrevendo a saída como $(X,Y,Z)=(x+y,\ y+z,\ x+2y+z)$, notamos que $Z=X+Y$: logo, a imagem é o plano de equação $z=x+y$.`,
            r`**Classifique $T$:** como $N(T)\ne\{(0,0,0)\}$, $T$ **não é injetora**; como $\dim\operatorname{Im}(T)=2<3$, $T$ **não é sobrejetora**.`,
          ],
          answer: r`$N(T)=\operatorname{span}\{(1,-1,1)\}$; $\operatorname{Im}(T)=\{z=x+y\}$ (gerado por $(1,0,1)$ e $(1,1,2)$); nem injetora nem sobrejetora`,
          takeaway: r`Conferência obrigatória: $\dim N(T)+\dim\operatorname{Im}(T)=1+2=3=\dim\mathbb R^3$.`,
        },
        {
          type: "checkpoint",
          question: r`Seja $T:\mathbb R^5\to\mathbb R^3$ linear. Sabendo que $\dim N(T)=2$, o que podemos concluir sobre $T$?`,
          options: [
            {
              label: r`É sobrejetora, mas não é injetora`,
              correct: true,
              feedback: r`Perfeito! Pelo teorema, $\dim\operatorname{Im}(T)=5-2=3=\dim\mathbb R^3$, então a imagem cobre todo $\mathbb R^3$ (sobrejetora). Mas $\dim N(T)=2>0$, então não é injetora.`,
            },
            {
              label: r`É injetora, mas não é sobrejetora`,
              feedback: r`Inverteu as conclusões: como $\dim N(T)=2\ne 0$, existem infinitos vetores indo para zero (não é injetora), e $\dim\operatorname{Im}(T)=5-2=3$ atinge todo $\mathbb R^3$.`,
            },
            {
              label: r`Não é injetora nem sobrejetora`,
              feedback: r`De fato não é injetora ($\dim N(T)=2$), porém $\dim\operatorname{Im}(T)=5-2=3$ iguala a dimensão inteira do contradomínio $\mathbb R^3$, o que garante que $T$ é sobrejetora.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$T(x,y)=(x+y,\ x)$ é linear?`, r`Coordenadas são combinações de $x$ e $y$.`, [r`Sem constantes nem produtos.`], r`Sim`),
      ex(r`$T(x,y)=(x+1,\ y)$ é linear?`, r`Calcule $T(0,0)$.`, [r`$T(0,0)=(1,0)\ne0$.`], r`Não`),
      ex(r`$T(x,y)=(xy,\ x)$ é linear?`, r`Teste $T(2v)$.`, [r`$T(2,2)=(4,2)$, mas $2T(1,1)=(2,2)$.`], r`Não`),
      ex(r`Matriz de $T(x,y)=(2x-y,\ x+3y)$.`, r`Colunas $T(e_1)$ e $T(e_2)$.`, [r`$T(1,0)=(2,1)$, $T(0,1)=(-1,3)$.`], r`$${m([2, -1], [1, 3])}$`),
      ex(r`$T(x,y,z)=(x+y,\ z)$. Calcule $T(1,2,3)$.`, r`Substitua.`, [r`$(1+2,\ 3)$.`], r`$(3,3)$`),
    ],
    [
      ex(r`Núcleo de $T(x,y,z)=(x+y,\ y+z)$.`, r`Resolva $T=0$.`, [r`$x=-y$, $z=-y$: $(-t,t,-t)$.`], r`$\operatorname{span}\{(1,-1,1)\}$`),
      ex(r`Imagem da mesma $T$.`, r`Teorema do núcleo e da imagem.`, [r`$\dim\operatorname{Im}=3-1=2$, dentro de $\mathbb R^2$.`], r`$\operatorname{Im}(T)=\mathbb R^2$`),
      ex(r`$T$ linear com $T(1,0)=(2,1)$ e $T(0,1)=(-1,3)$. Calcule $T(3,2)$.`, r`$(3,2)=3e_1+2e_2$.`, [r`$3(2,1)+2(-1,3)$.`], r`$(4,9)$`),
      ex(r`$T$ linear com $T(1,1)=(3,1)$ e $T(1,-1)=(1,1)$. Encontre $T(x,y)$.`, r`Escreva $(x,y)$ na base $\{(1,1),(1,-1)\}$.`, [r`$(x,y)=\frac{x+y}{2}(1,1)+\frac{x-y}{2}(1,-1)$.`, r`Aplique $T$ e simplifique.`], r`$T(x,y)=(2x+y,\ x)$`),
      ex(r`$T:P_2\to P_2$, $T(p)=p'$, é linear? Qual o núcleo?`, r`Derivada da soma é a soma das derivadas.`, [r`$(p+q)'=p'+q'$ e $(kp)'=kp'$.`, r`$p'=0\iff p$ é constante.`], r`É linear; núcleo $=$ polinômios constantes`),
    ],
    [
      ex(r`$T(x,y,z)=(x+y,\ y+z,\ x+2y+z)$: núcleo, imagem e equação da imagem.`, r`A terceira coordenada é a soma das outras.`, [r`Núcleo: $(t,-t,t)$.`, r`Imagem: gerada por $(1,0,1)$ e $(1,1,2)$; toda imagem satisfaz $z=x+y$.`], r`$N=\operatorname{span}\{(1,-1,1)\}$; $\operatorname{Im}$: plano $z=x+y$`),
      ex(r`A $T$ do exercício anterior é injetora? Sobrejetora?`, r`Olhe o núcleo e a dimensão da imagem.`, [r`Núcleo não trivial: não injetora. Imagem de dimensão $2<3$: não sobrejetora.`], r`Nem injetora nem sobrejetora`),
      ex(r`Uma $T:\mathbb R^2\to\mathbb R^3$ pode ser sobrejetora?`, r`Dimensão máxima da imagem.`, [r`$\dim\operatorname{Im}\le2<3$.`], r`Não`),
      ex(r`Núcleo de $T(x,y,z)=(x-z,\ y)$.`, r`$x=z$ e $y=0$.`, [r`$(t,0,t)$.`], r`$\operatorname{span}\{(1,0,1)\}$`),
      ex(r`Encontre $T:\mathbb R^3\to\mathbb R^3$ linear com núcleo $\operatorname{span}\{(1,1,1)\}$.`, r`Use diferenças de coordenadas.`, [r`$T(x,y,z)=(x-y,\ y-z,\ 0)$ zera exatamente quando $x=y=z$.`], r`Por exemplo, $T(x,y,z)=(x-y,\ y-z,\ 0)$`),
    ],
    [
      ex(r`Existe $T$ linear com $T(1,2)=(3,4)$ e $T(2,4)=(5,6)$?`, r`$(2,4)=2(1,2)$.`, [r`Teria que valer $T(2,4)=2T(1,2)=(6,8)\ne(5,6)$.`], r`Não existe`),
      ex(r`Mostre que $T$ é injetora $\iff N(T)=\{0\}$.`, r`$T(u)=T(v)\iff T(u-v)=0$.`, [r`Se $N=\{0\}$ e $T(u)=T(v)$, então $u-v\in N$, logo $u=v$.`, r`Se $T$ é injetora e $T(v)=0=T(0)$, então $v=0$.`], r`As duas condições são equivalentes`),
      ex(r`$T:P_2\to P_2$, $T(p)=p+p'$. Matriz na base $\{1,x,x^2\}$. $T$ é inversível?`, r`Calcule $T(1)$, $T(x)$, $T(x^2)$.`, [r`$T(1)=1$, $T(x)=x+1$, $T(x^2)=x^2+2x$.`, r`Colunas $(1,0,0)$, $(1,1,0)$, $(0,2,1)$: triangular com $\det=1$.`], r`$${m([1, 1, 0], [0, 1, 2], [0, 0, 1])}$; inversível`),
      ex(r`$T:M_{2\times2}\to M_{2\times2}$, $T(A)=A-A^T$. Núcleo e imagem.`, r`Quando $A-A^T=0$?`, [r`Núcleo: simétricas (dimensão $3$).`, r`$A-A^T$ é sempre antissimétrica; imagem: antissimétricas (dimensão $1$). Confere: $3+1=4$.`], r`$N=$ simétricas; $\operatorname{Im}=$ antissimétricas`),
      ex(r`Existe $T:\mathbb R^3\to\mathbb R^3$ linear com $N(T)=\operatorname{Im}(T)$?`, r`Teorema do núcleo e da imagem.`, [r`Teríamos $d+d=3$, impossível.`], r`Não existe`),
    ],
  ],
  moreTopics: [],
};

export const representacoesTL: Lesson = {
  slug: "representacoes-de-tl",
  title: "Representações de TL",
  summary: "A matriz de uma transformação em outras bases e a mudança de base.",
  goals: [
    "Montar a matriz de T em bases quaisquer",
    "Calcular a matriz de mudança de base",
    "Usar [T]_B = P⁻¹ A P",
    "Escolher bases que deixam a matriz simples",
  ],
  sections: [
    {
      id: "matriz-em-bases",
      title: "Matriz numa base qualquer",
      blocks: [
        {
          type: "text",
          text: r`A matriz canônica não é a única forma de representar uma transformação linear — e muitas vezes nem é a mais simples. Além disso, quando $T$ age em espaços de polinômios ($P_2$) ou de matrizes ($M_{2\times 2}$), precisamos escolher bases para transformar vetores abstratos em vetores de coordenadas e poder escrever $T$ como matriz.`,
        },
        {
          type: "intuition",
          title: "Como funciona a matriz [T]_{B,C}?",
          text: r`A lógica é exatamente a mesma da matriz canônica, só trocando a régua de medida: pegue cada vetor da base de entrada $B$, aplique $T$ nele e meça o resultado usando a régua da base de saída $C$ (isto é, ache as coordenadas $[T(v_j)]_C$). Cada vetor de coordenadas vira uma coluna de $[T]_{B,C}$.`,
        },
        {
          type: "formula",
          title: "Matriz de T em bases quaisquer",
          text: r`Dadas uma base $B=\{v_1,\dots,v_n\}$ do domínio $V$ e uma base $C$ do contradomínio $W$, a matriz $[T]_{B,C}$ tem como coluna $j$ o vetor $[T(v_j)]_C$ e satisfaz $$[T(v)]_C=[T]_{B,C}\,[v]_B.$$ Quando $V=W$ e usamos a mesma base na entrada e na saída ($C=B$), escrevemos apenas $[T]_B$.`,
        },
        {
          type: "warning",
          text: r`Preste atenção à ordem: em $[T]_{B,C}$, entram coordenadas na base **$B$** (à esquerda) e saem coordenadas na base **$C$** (à direita). Trocar $B$ e $C$ de lugar inverte as regras de entrada e saída.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Encontrando a matriz na base certa",
          open: true,
          statement: r`Ache a matriz da reflexão $T(x,y)=(y,x)$ na base $B=\{(1,1),(1,-1)\}$ (usando $B$ na entrada e na saída).`,
          understand: r`Chamemos $v_1=(1,1)$ e $v_2=(1,-1)$. Para montar $[T]_B$, precisamos calcular $T(v_1)$ e $T(v_2)$ e escrever cada resultado como combinação linear de $v_1$ e $v_2$.`,
          steps: [
            r`**Aplique $T$ em $v_1=(1,1)$ e escreva na base $B$:** $$T(1,1)=(1,1)=1\cdot v_1+0\cdot v_2 \implies [T(v_1)]_B=${m([1], [0])}.$$`,
            r`**Aplique $T$ em $v_2=(1,-1)$ e escreva na base $B$:** $$T(1,-1)=(-1,1)=0\cdot v_1+(-1)\cdot v_2 \implies [T(v_2)]_B=${m([0], [-1])}.$$`,
            r`**Monte $[T]_B$ com essas coordenadas nas colunas:** $$[T]_B=${m([1, 0], [0, -1])}.$$`,
          ],
          answer: r`$[T]_B=${m([1, 0], [0, -1])}$`,
          takeaway: r`Na base canônica a reflexão era $${m([0, 1], [1, 0])}$; na base $B$, a matriz ficou **diagonal**! Isso revela a geometria pura do movimento: a reta $y=x$ fica parada ($+1$) e a direção perpendicular inverte de sentido ($-1$). Achar essa "base boa" é o coração da diagonalização.`,
        },
        {
          type: "checkpoint",
          question: r`Para montar a **segunda coluna** de $[T]_{B,C}$, onde $B=\{v_1,v_2\}$ é a base do domínio e $C$ é a base do contradomínio, o que você deve calcular?`,
          options: [
            {
              label: r`As coordenadas de $T(v_2)$ na base $C$`,
              correct: true,
              feedback: r`Isso! Cada coluna $j$ guarda $[T(v_j)]_C$: você aplica $T$ no $j$-ésimo vetor de $B$ e mede a saída na base $C$.`,
            },
            {
              label: r`As coordenadas de $T(v_2)$ na base $B$`,
              feedback: r`Cuidado: $B$ é a base do domínio (entrada); quem recebe a saída $T(v_2)$ é a base $C$ do contradomínio.`,
            },
            {
              label: r`As coordenadas de $v_2$ na base $C$`,
              feedback: r`Sem aplicar $T$, você estaria montando apenas a matriz de mudança da base $B$ para a base $C$, e não a matriz da transformação.`,
            },
          ],
        },
      ],
    },
    {
      id: "mudanca-base",
      title: "Mudança de base",
      blocks: [
        {
          type: "text",
          text: r`Em vez de recalcular $[T(v_j)]_B$ toda vez que mudamos de coordenadas, podemos conectar diretamente a matriz canônica $A$ de $T:\mathbb R^n\to\mathbb R^n$ com a matriz $[T]_B$ em uma base $B$ usando a **matriz de mudança de base** $P$.`,
        },
        {
          type: "formula",
          title: "Matriz de mudança de base",
          text: r`Se $P$ é a matriz cujas **colunas** são os vetores da base $B$ (escritos na base canônica), então $$v=P\,[v]_B\qquad\text{e}\qquad[v]_B=P^{-1}v.$$`,
        },
        {
          type: "intuition",
          title: "A viagem de ida e volta: por que P⁻¹ A P funciona?",
          text: r`Imagine que você tem um vetor $[v]_B$ escrito no "idioma" da base $B$, mas sua máquina $A$ só entende a base canônica. O que faz $[T]_B = P^{-1}AP$ ao multiplicar $[v]_B$ pela direita? Primeiro $P$ traduz $[v]_B$ para o vetor canônico $v$; depois $A$ aplica a transformação e devolve $Av$ na canônica; por fim $P^{-1}$ traduz o resultado de volta para o idioma de $B$.`,
        },
        {
          type: "formula",
          title: "Mudança de base de uma transformação",
          text: r`Se $A$ é a matriz canônica de $T:\mathbb R^n\to\mathbb R^n$ e $P$ tem os vetores de $B$ nas colunas, então $$[T]_B=P^{-1}AP\qquad\text{e}\qquad A=P\,[T]_B\,P^{-1}.$$ Matrizes ligadas por uma relação da forma $P^{-1}AP$ são chamadas **semelhantes**.`,
        },
        {
          type: "warning",
          text: r`Não troque $P$ por $P^{-1}$! Lembre sempre de como testar na hora: como os vetores de $B$ são as **colunas** de $P$, então $P$ leva coordenadas em $B$ para a base canônica ($v=P[v]_B$). Logo, em $[T]_B = P^{-1}AP$, quem encosta primeiro em $[v]_B$ (à direita) é $P$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Recuperando a matriz canônica a partir de [T]_B",
          open: true,
          statement: r`Sabe-se que $[T]_B=${m([2, 0], [0, 3])}$ na base $B=\{(1,1),(1,-1)\}$. Encontre a matriz canônica $A$ de $T$.`,
          understand: r`Chamando $[T]_B$ de $D$, queremos voltar da base $B$ para a canônica, então usamos $A=P\,D\,P^{-1}$, onde $P$ tem os vetores de $B$ nas colunas.`,
          steps: [
            r`**Monte $P$ e calcule $P^{-1}$:** colocando $(1,1)$ e $(1,-1)$ nas colunas, temos $$P=${m([1, 1], [1, -1])}, \qquad \det P=1(-1)-1(1)=-2.$$ Invertendo a matriz $2\times 2$: $$P^{-1}=\frac{1}{-2}${m([-1, -1], [-1, 1])}=\frac12${m([1, 1], [1, -1])}.$$`,
            r`**Multiplique $P$ por $D=[T]_B$:** $$PD=${m([1, 1], [1, -1])}${m([2, 0], [0, 3])}=${m([2, 3], [2, -3])}.$$`,
            r`**Multiplique o resultado por $P^{-1}$ à direita:** $$A=(PD)P^{-1}=${m([2, 3], [2, -3])}\cdot\frac12${m([1, 1], [1, -1])}=\frac12${m([5, -1], [-1, 5])}=${m(["\\frac52", "-\\frac12"], ["-\\frac12", "\\frac52"])}.$$`,
            r`**Conferência rápida:** aplicando $A$ nos vetores de $B$, vem $A(1,1)=(2,2)=2(1,1)$ ✓ e $A(1,-1)=(3,-3)=3(1,-1)$ ✓.`,
          ],
          answer: r`$A=\frac12${m([5, -1], [-1, 5])}$`,
          pitfalls: [
            r`Usar $P^{-1}DP$ em vez de $PDP^{-1}$ ao passar de $[T]_B$ para $A$. A conferência final aplicando $A$ nos vetores da base $B$ evita esse erro na hora.`,
          ],
        },
        {
          type: "text",
          text: r`Como matrizes semelhantes representam a **mesma** transformação linear vista em bases diferentes, qualquer propriedade intrínseca da transformação não muda: matrizes semelhantes têm sempre o mesmo **determinante**, o mesmo **traço**, o mesmo **posto** e os mesmos **autovalores**.`,
        },
        {
          type: "checkpoint",
          question: r`Se $B=P^{-1}AP$ e $\det A = 6$, quanto vale $\det B$?`,
          options: [
            {
              label: r`$6$`,
              correct: true,
              feedback: r`Exato! $\det(P^{-1}AP)=\det(P^{-1})\det(A)\det(P)=\frac{1}{\det P}\cdot 6\cdot\det P = 6$. Matrizes semelhantes têm sempre o mesmo determinante.`,
            },
            {
              label: r`Depende de $\det P$`,
              feedback: r`Os fatores $\det(P^{-1})=1/\det P$ e $\det P$ se cancelam no produto, então o resultado independe de $P$.`,
            },
            {
              label: r`$-6$`,
              feedback: r`A inversa $P^{-1}$ divide pelo determinante ($1/\det P$), não troca o sinal de $\det A$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Matriz canônica de $T(x,y)=(x-y,\ 2x)$.`, r`Colunas $T(e_1)$, $T(e_2)$.`, [r`$T(1,0)=(1,2)$, $T(0,1)=(-1,0)$.`], r`$${m([1, -1], [2, 0])}$`),
      ex(r`Matriz de mudança da base $B=\{(1,1),(1,-1)\}$ para a canônica.`, r`Os vetores de $B$ viram colunas.`, [r`$P=${m([1, 1], [1, -1])}$.`], r`$${m([1, 1], [1, -1])}$`),
      ex(r`$[v]_B$ para $v=(3,1)$ e $B=\{(1,1),(1,-1)\}$.`, r`Resolva $a+b=3$, $a-b=1$.`, [r`$a=2$, $b=1$.`], r`$(2,1)$`),
      ex(r`Matriz canônica da reflexão na reta $y=x$, $T(x,y)=(y,x)$.`, r`Colunas.`, [r`$T(e_1)=(0,1)$, $T(e_2)=(1,0)$.`], r`$${m([0, 1], [1, 0])}$`),
      ex(r`Matriz canônica da rotação de $90^\circ$ no sentido anti-horário.`, r`$e_1$ vai para $e_2$ e $e_2$ vai para $-e_1$.`, [r`Colunas $(0,1)$ e $(-1,0)$.`], r`$${m([0, -1], [1, 0])}$`),
    ],
    [
      ex(r`$[T]_B$ para $T(x,y)=(y,x)$ e $B=\{(1,1),(1,-1)\}$.`, r`Escreva $T(v_1)$ e $T(v_2)$ na base $B$.`, [r`$T(1,1)=v_1$; $T(1,-1)=-v_2$.`], r`$${m([1, 0], [0, -1])}$`),
      ex(r`Matriz canônica de $T:\mathbb R^3\to\mathbb R^2$, $T(x,y,z)=(x+y,\ y-z)$.`, r`Três colunas.`, [r`$T(e_1)=(1,0)$, $T(e_2)=(1,1)$, $T(e_3)=(0,-1)$.`], r`$${m([1, 1, 0], [0, 1, -1])}$`),
      ex(r`$T(x,y)=(x+y,\ x-y)$. Calcule $[T]_{B,C}$ com $B$ canônica e $C=\{(1,1),(0,1)\}$.`, r`Escreva $T(e_1)$ e $T(e_2)$ na base $C$.`, [r`$T(e_1)=(1,1)=1\cdot(1,1)+0\cdot(0,1)$.`, r`$T(e_2)=(1,-1)=1\cdot(1,1)-2\cdot(0,1)$.`], r`$${m([1, 1], [0, -2])}$`),
      ex(r`Calcule $P^{-1}$ para $P=${m([1, 1], [1, -1])}$.`, r`Fórmula da $2\times2$.`, [r`$\det=-2$: $-\frac12${m([-1, -1], [-1, 1])}$.`], r`$\frac12${m([1, 1], [1, -1])}$`),
      ex(r`$T:P_1\to P_1$, $T(a+bx)=b$ (a derivada). Matriz na base $\{1,x\}$.`, r`$T(1)$ e $T(x)$ nas coordenadas.`, [r`$T(1)=0\to(0,0)$; $T(x)=1\to(1,0)$.`], r`$${m([0, 1], [0, 0])}$`),
    ],
    [
      ex(r`$[T]_B=${m([2, 0], [0, 3])}$ com $B=\{(1,1),(1,-1)\}$. Ache a matriz canônica.`, r`$A=P[T]_BP^{-1}$.`, [r`$PD=${m([2, 3], [2, -3])}$; vezes $P^{-1}=\frac12${m([1, 1], [1, -1])}$.`], r`$\frac12${m([5, -1], [-1, 5])}$`),
      ex(r`Matriz canônica da projeção na reta $y=x$ e sua matriz na base $\{(1,1),(1,-1)\}$.`, r`$(1,1)$ fica parado e $(1,-1)$ vai a zero.`, [r`Na base $B$: $${m([1, 0], [0, 0])}$.`, r`Canônica: $P\,\operatorname{diag}(1,0)\,P^{-1}=\frac12${m([1, 1], [1, 1])}$.`], r`Canônica $\frac12${m([1, 1], [1, 1])}$; na base $B$, $${m([1, 0], [0, 0])}$`),
      ex(r`Coordenadas de $p=3+2x$ na base $\{1+x,\ 1-x\}$.`, r`$a(1+x)+b(1-x)=3+2x$.`, [r`$a+b=3$, $a-b=2$.`], r`$\left(\frac52,\frac12\right)$`),
      ex(r`$[T]_B=${m([1, 2], [0, 1])}$ na base $B=\{(1,0),(1,1)\}$. Calcule $T(2,1)$.`, r`$[v]_B$, aplique a matriz, volte para a canônica.`, [r`$(2,1)=1\cdot(1,0)+1\cdot(1,1)$: $[v]_B=(1,1)$.`, r`$[T(v)]_B=(1+2,\ 1)=(3,1)$.`, r`$T(v)=3(1,0)+1(1,1)$.`], r`$(4,1)$`),
      ex(r`Mostre que matrizes semelhantes têm o mesmo determinante.`, r`$\det(P^{-1}AP)$.`, [r`$\det(P^{-1})\det A\det P=\frac{1}{\det P}\det A\det P=\det A$.`], r`$\det(P^{-1}AP)=\det A$`),
    ],
    [
      ex(r`Matriz canônica da reflexão na reta $y=2x$.`, r`$R=2uu^T-I$, com $u$ unitário na direção da reta.`, [r`$u=\frac{1}{\sqrt5}(1,2)$, $uu^T=\frac15${m([1, 2], [2, 4])}$.`, r`$\frac25${m([1, 2], [2, 4])}-I$.`], r`$\frac15${m([-3, 4], [4, 3])}$`),
      ex(r`Matriz de mudança da base $B=\{(1,0),(1,1)\}$ para $C=\{(1,1),(0,1)\}$, isto é, $[v]_C$ a partir de $[v]_B$.`, r`Escreva cada vetor de $B$ na base $C$.`, [r`$(1,0)=1(1,1)-1(0,1)$; $(1,1)=1(1,1)+0(0,1)$.`], r`$${m([1, 1], [-1, 0])}$`),
      ex(r`Qual a matriz da identidade $I(v)=v$ numa base $B$ qualquer (usando $B$ na entrada e na saída)?`, r`$I(v_j)=v_j$.`, [r`A coluna $j$ é o $j$-ésimo vetor da base canônica.`], r`A identidade $I$`),
      ex(r`$T:P_2\to P_2$, $T(p)=x\,p'$. Matriz na base $\{1,x,x^2\}$.`, r`Calcule $T(1)$, $T(x)$, $T(x^2)$.`, [r`$T(1)=0$, $T(x)=x$, $T(x^2)=2x^2$.`], r`$${m([0, 0, 0], [0, 1, 0], [0, 0, 2])}$`),
      ex(r`Matriz canônica da rotação de $45^\circ$.`, r`$${m(["\\cos\\theta", "-\\sin\\theta"], ["\\sin\\theta", "\\cos\\theta"])}$.`, [r`$\cos45^\circ=\sin45^\circ=\frac{\sqrt2}{2}$.`], r`$\frac{\sqrt2}{2}${m([1, -1], [1, 1])}$`),
    ],
  ],
  moreTopics: [],
};

export const compostaInversa: Lesson = {
  slug: "tl-composta-e-inversa",
  title: "TL Composta e Inversa",
  summary: "Composição como produto de matrizes e como achar a transformação inversa.",
  goals: [
    "Compor transformações e montar a matriz da composta",
    "Decidir se uma transformação é inversível",
    "Calcular a inversa resolvendo o sistema ou invertendo a matriz",
    "Usar (S∘T)⁻¹ = T⁻¹∘S⁻¹",
  ],
  sections: [
    {
      id: "composicao",
      title: "Composição",
      blocks: [
        {
          type: "text",
          text: r`Na prática, quase nunca aplicamos apenas uma transformação isolada: queremos girar um objeto e depois projetá-lo, ou aplicar um cisalhamento e depois uma escala. Encadear duas transformações $T:U\to V$ e $S:V\to W$ em sequência define a **composta** $S\circ T:U\to W$, dada por $(S\circ T)(v)=S(T(v))$. A composta de transformações lineares continua sendo linear.`,
        },
        {
          type: "intuition",
          title: "Quem age primeiro fica colado no vetor",
          text: r`Na notação $S(T(v))$, o vetor $v$ entra primeiro na transformação mais interna ($T$), e só o resultado $T(v)$ é entregue para $S$. Passando para matrizes, $S(T(v))$ vira $[S]([T]v)=([S][T])v$. Por isso, **a matriz de quem age primeiro fica à direita**.`,
        },
        {
          type: "formula",
          title: "Matriz da composta",
          text: r`$$[S\circ T]=[S]\,[T].$$ Como multiplicação de matrizes em geral não comuta, a ordem importa: $S\circ T$ costuma ser diferente de $T\circ S$.`,
        },
        {
          type: "warning",
          text: r`Leia $S\circ T$ sempre da **direita para a esquerda**: primeiro age $T$, depois age $S$. Além disso, a dimensão de saída de $T$ precisa coincidir com a dimensão de entrada de $S$ para a composição (e o produto matricial) fazer sentido.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando S∘T e T∘S por fórmula e por matrizes",
          open: true,
          statement: r`Dadas $T(x,y)=(x+y,\ y)$ e $S(x,y)=(2x,\ y)$, calcule $(S\circ T)(x,y)$ e $(T\circ S)(x,y)$, e confira usando matrizes.`,
          understand: r`Vamos substituir uma fórmula dentro da outra nas duas ordens para ver que o resultado muda, e depois confirmar que $[S\circ T]=[S][T]$.`,
          steps: [
            r`**Calcule $S\circ T$ (primeiro $T$, depois $S$):** $$(S\circ T)(x,y)=S(T(x,y))=S(x+y,\ y)=(2(x+y),\ y)=(2x+2y,\ y).$$`,
            r`**Calcule $T\circ S$ (primeiro $S$, depois $T$):** $$(T\circ S)(x,y)=T(S(x,y))=T(2x,\ y)=(2x+y,\ y).$$`,
            r`**Confira com as matrizes:** temos $[S]=${m([2, 0], [0, 1])}$ e $[T]=${m([1, 1], [0, 1])}$. Multiplicando na ordem $[S][T]$: $$[S][T]=${m([2, 0], [0, 1])}${m([1, 1], [0, 1])}=${m([2, 2], [0, 1])},$$ que gera exatamente $(2x+2y,\ y)$ ✓ (enquanto $[T][S]=${m([2, 1], [0, 1])}$ gera $(2x+y,\ y)$).`,
          ],
          answer: r`$S\circ T=(2x+2y,\ y)$ e $T\circ S=(2x+y,\ y)$ (a ordem importa)`,
        },
        {
          type: "checkpoint",
          question: r`Você quer aplicar **primeiro** uma projeção $P$ e **depois** uma rotação $R$. Qual produto de matrizes representa esse movimento composto?`,
          options: [
            {
              label: r`$R\,P$`,
              correct: true,
              feedback: r`Perfeito! Quem age primeiro ($P$) fica à direita, colado ao vetor $v$: $R(Pv)=(RP)v$.`,
            },
            {
              label: r`$P\,R$`,
              feedback: r`Cuidado: em $P(Rv)$, você estaria aplicando a rotação $R$ primeiro e só depois a projeção $P$.`,
            },
            {
              label: r`$R+P$`,
              feedback: r`Compor transformações em sequência corresponde a multiplicar as matrizes, nunca a somá-las.`,
            },
          ],
        },
      ],
    },
    {
      id: "inversa",
      title: "Transformação inversa",
      blocks: [
        {
          type: "text",
          text: r`Uma transformação $T:V\to V$ é **inversível** quando conseguimos desfazer perfeitamente sua ação — isto é, existe uma transformação $T^{-1}:V\to V$ tal que $T\circ T^{-1}=T^{-1}\circ T=I$. Em dimensão finita, existir inversa equivale a qualquer uma destas três condições:`,
        },
        {
          type: "list",
          items: [
            r`$T$ é **bijetora** (injetora e sobrejetora);`,
            r`$N(T)=\{0\}$ (nenhum vetor não nulo é esmagado a zero);`,
            r`$\det [T]\ne 0$ (a matriz canônica é inversível).`,
          ],
        },
        {
          type: "recipe",
          title: "Dois métodos para calcular T⁻¹",
          steps: [
            r`**Método 1 (sistema direto):** escreva $(u,v)=T(x,y)$ e isole $x$ e $y$ em função de $u$ e $v$. É o mais rápido para sistemas simples ou transformações em polinômios.`,
            r`**Método 2 (pela matriz):** monte $[T]$, confirme que $\det[T]\ne 0$ e calcule $[T^{-1}]=[T]^{-1}$ (pela fórmula da $2\times 2$ ou por escalonamento $[T\mid I]\to[I\mid T^{-1}]$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando T⁻¹ pela matriz",
          open: true,
          statement: r`Verifique se $T(x,y)=(x+2y,\ 3x+7y)$ é inversível e encontre $T^{-1}(x,y)$.`,
          understand: r`Como $T:\mathbb R^2\to\mathbb R^2$, montamos sua matriz $2\times 2$, testamos se $\det\ne 0$ e usamos a fórmula da inversa $2\times 2$.`,
          steps: [
            r`**Monte a matriz e calcule o determinante:** $$[T]=${m([1, 2], [3, 7])}, \qquad \det[T]=1\cdot 7-2\cdot 3=1\ne 0.$$ Como o determinante é diferente de zero, $T$ é inversível.`,
            r`**Calcule $[T]^{-1}$** (troque a diagonal principal, inverta os sinais da secundária e divida por $\det[T]=1$): $$[T^{-1}]=[T]^{-1}=${m([7, -2], [-3, 1])}.$$`,
            r`**Escreva a fórmula de $T^{-1}$:** multiplicando $[T]^{-1}$ por $(x,y)$, obtemos $$T^{-1}(x,y)=(7x-2y,\ -3x+y).$$`,
            r`**Prova real:** $T(T^{-1}(x,y))=T(7x-2y,\ -3x+y)=((7x-2y)+2(-3x+y),\ 3(7x-2y)+7(-3x+y))=(x,y)$ ✓.`,
          ],
          answer: r`$T^{-1}(x,y)=(7x-2y,\ -3x+y)$`,
        },
        {
          type: "formula",
          title: "Inversa da composta",
          text: r`$$(S\circ T)^{-1}=T^{-1}\circ S^{-1}.$$`,
        },
        {
          type: "intuition",
          title: "A regra da meia e do sapato",
          text: r`Em $S\circ T$, você coloca a meia ($T$) e depois o sapato ($S$). Para desfazer o processo, você precisa **tirar o sapato primeiro ($S^{-1}$) e só depois tirar a meia ($T^{-1}$)** — por isso a ordem se inverte em $T^{-1}\circ S^{-1}$!`,
        },
        {
          type: "warning",
          text: r`Projeções **nunca** são inversíveis: ao achatar o espaço (por exemplo, $P(x,y)=(x,0)$), infinitos pontos diferentes vão parar no mesmo lugar e a coordenada $y$ é perdida para sempre. Já rotações, reflexões, escalas não nulas e cisalhamentos preservam a informação e são sempre inversíveis.`,
        },
        {
          type: "checkpoint",
          question: r`Se $T$ e $S$ são transformações lineares inversíveis de $\mathbb R^n$ em $\mathbb R^n$, quem é $(S\circ T)^{-1}$?`,
          options: [
            {
              label: r`$S^{-1}\circ T^{-1}$`,
              feedback: r`Cuidado com a ordem! Aplicando $S\circ T$ depois de $S^{-1}\circ T^{-1}$, $T$ e $S^{-1}$ ficam presos no meio sem se cancelar.`,
            },
            {
              label: r`$T^{-1}\circ S^{-1}$`,
              correct: true,
              feedback: r`Exato! Desfaz-se primeiro o último passo ($S$): $(T^{-1}\circ S^{-1})\circ(S\circ T)=T^{-1}\circ(S^{-1}\circ S)\circ T=T^{-1}\circ T=I$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$T(x,y)=(x+y,\ y)$, $S(x,y)=(2x,\ y)$. Calcule $S\circ T$.`, r`$S(T(x,y))$.`, [r`$S(x+y,\ y)$.`], r`$(2x+2y,\ y)$`),
      ex(r`Com as mesmas, calcule $T\circ S$.`, r`$T(S(x,y))$.`, [r`$T(2x,\ y)$.`], r`$(2x+y,\ y)$`),
      ex(r`Confira que a matriz de $S\circ T$ é $[S][T]$.`, r`$[S]=${m([2, 0], [0, 1])}$, $[T]=${m([1, 1], [0, 1])}$.`, [r`$[S][T]=${m([2, 2], [0, 1])}$, que é a matriz de $(2x+2y,\ y)$ ✓.`], r`$${m([2, 2], [0, 1])}$`),
      ex(r`$T(x,y)=(x+y,\ x-y)$ é inversível?`, r`Determinante.`, [r`$\det${m([1, 1], [1, -1])}=-2\ne0$.`], r`Sim`),
      ex(r`Inversa de $T(x,y)=(2x,\ 3y)$.`, r`Desfaça cada coordenada.`, [r`Divida por $2$ e por $3$.`], r`$T^{-1}(x,y)=\left(\frac x2,\ \frac y3\right)$`),
    ],
    [
      ex(r`Inversa de $T(x,y)=(x+y,\ x-y)$.`, r`$u=x+y$, $v=x-y$; isole.`, [r`$x=\frac{u+v}{2}$, $y=\frac{u-v}{2}$.`], r`$T^{-1}(u,v)=\left(\frac{u+v}{2},\ \frac{u-v}{2}\right)$`),
      ex(r`Inversa de $T(x,y)=(x+2y,\ 3x+7y)$.`, r`Inverta a matriz.`, [r`$\det=1$; $${m([7, -2], [-3, 1])}$.`], r`$T^{-1}(x,y)=(7x-2y,\ -3x+y)$`),
      ex(r`$R$ é a rotação de $90^\circ$. Quem é $R\circ R$?`, r`Duas rotações de $90^\circ$.`, [r`$${m([0, -1], [1, 0])}^2=${m([-1, 0], [0, -1])}$.`], r`A rotação de $180^\circ$: $-I$`),
      ex(r`$T(x,y,z)=(x+y,\ y+z,\ x+z)$ é inversível?`, r`Determinante.`, [r`$\det${m([1, 1, 0], [0, 1, 1], [1, 0, 1])}=1(1)-1(0-1)+0=2$.`], r`Sim`),
      ex(r`Encontre a inversa da $T$ do exercício anterior.`, r`Some as três coordenadas: $u+v+w=2(x+y+z)$.`, [r`$x+y+z=\frac{u+v+w}{2}$; tire $v=y+z$: $x=\frac{u-v+w}{2}$.`, r`Do mesmo jeito: $y=\frac{u+v-w}{2}$, $z=\frac{-u+v+w}{2}$.`], r`$T^{-1}(u,v,w)=\frac12(u-v+w,\ u+v-w,\ -u+v+w)$`),
    ],
    [
      ex(r`Por que a projeção $P(x,y)=(x,0)$ não é inversível?`, r`Olhe o núcleo.`, [r`$P(0,1)=(0,0)$: núcleo não trivial. E $P\circ P=P$.`], r`Ela não é injetora`),
      ex(r`$T:\mathbb R^3\to\mathbb R^2$ e $S:\mathbb R^2\to\mathbb R^3$. A composta $S\circ T:\mathbb R^3\to\mathbb R^3$ pode ser inversível?`, r`Dimensão da imagem.`, [r`A imagem de $S\circ T$ cabe na imagem de $S$, de dimensão no máximo $2$.`], r`Não`),
      ex(r`Com $S(x,y)=(2x,\ y)$ e $T(x,y)=(x+y,\ y)$, calcule $(S\circ T)^{-1}$ de dois jeitos.`, r`Direto, ou por $T^{-1}\circ S^{-1}$.`, [r`$S\circ T=(2x+2y,\ y)$: $y=v$, $x=\frac u2-v$.`, r`$S^{-1}(u,v)=\left(\frac u2,v\right)$, $T^{-1}(a,b)=(a-b,b)$: $T^{-1}(S^{-1}(u,v))=\left(\frac u2-v,\ v\right)$ ✓.`], r`$\left(\frac u2-v,\ v\right)$`),
      ex(r`$T:P_1\to P_1$, $T(a+bx)=(a+b)+(a-b)x$. É inversível? Quem é a inversa?`, r`Matriz na base $\{1,x\}$.`, [r`$${m([1, 1], [1, -1])}$, $\det=-2$.`, r`$c=a+b$, $d=a-b$: $a=\frac{c+d}{2}$, $b=\frac{c-d}{2}$.`], r`Sim: $T^{-1}(c+dx)=\frac{c+d}{2}+\frac{c-d}{2}x$`),
      ex(r`Se $T$ é inversível e $T\circ T=T$, mostre que $T=I$.`, r`Componha com $T^{-1}$.`, [r`$T^{-1}\circ T\circ T=T^{-1}\circ T\Rightarrow T=I$.`], r`$T=I$`),
    ],
    [
      ex(r`Dê um exemplo de $T\ne0$ com $T\circ T=0$.`, r`Mande $e_2$ em $e_1$ e $e_1$ em zero.`, [r`$T(x,y)=(y,0)$: $T(T(x,y))=T(y,0)=(0,0)$.`], r`$T(x,y)=(y,\ 0)$`),
      ex(r`Se $A$ e $B$ são $n\times n$ e $AB=I$, mostre que $BA=I$.`, r`$\det$ e invertibilidade.`, [r`$\det A\det B=1$, então $A$ é inversível.`, r`$B=A^{-1}AB=A^{-1}$, e $BA=A^{-1}A=I$.`], r`$BA=I$`),
      ex(r`Para quais $k$ a transformação $T(x,y,z)=(x+ky,\ y+kz,\ z+kx)$ é inversível?`, r`Determinante.`, [r`$\det${m([1, "k", 0], [0, 1, "k"], ["k", 0, 1])}=1+k^3$.`], r`$k\ne-1$`),
      ex(r`Mostre que $R_\alpha\circ R_\beta=R_{\alpha+\beta}$ (rotações).`, r`Multiplique as matrizes e use as fórmulas de soma de arcos.`, [r`A entrada $(1,1)$ é $\cos\alpha\cos\beta-\sin\alpha\sin\beta=\cos(\alpha+\beta)$.`, r`A $(2,1)$ é $\sin\alpha\cos\beta+\cos\alpha\sin\beta=\sin(\alpha+\beta)$; as outras são análogas.`], r`$R_\alpha R_\beta=R_{\alpha+\beta}$`),
      ex(r`$T(x,y)=(y,-x)$. Calcule $T^4$ e use isso para achar $T^{-1}$.`, r`$T$ é uma rotação de $-90^\circ$.`, [r`Quatro rotações de $-90^\circ$ dão a identidade: $T^4=I$.`, r`Então $T^{-1}=T^3$, a rotação de $+90^\circ$.`], r`$T^{-1}(x,y)=(-y,\ x)$`),
    ],
  ],
  moreTopics: [],
};

export const transformacoesGeometricas: Lesson = {
  slug: "transformacoes-geometricas",
  title: "Transformações Geométricas",
  summary: "Rotações, reflexões, projeções, escalas e cisalhamentos no plano e no espaço.",
  goals: [
    "Escrever as matrizes de rotação, reflexão, projeção, escala e cisalhamento",
    "Compor movimentos geométricos multiplicando matrizes",
    "Entender o efeito em áreas pelo determinante",
    "Reconhecer quais movimentos são inversíveis",
  ],
  sections: [
    {
      id: "catalogo",
      title: "As transformações básicas do plano",
      blocks: [
        {
          type: "text",
          text: r`Na computação gráfica, na robótica e na física, girar, espelhar, projetar, esticar e inclinar objetos são **transformações lineares**. E você não precisa decorar dezenas de matrizes no escuro: para montar a matriz de qualquer movimento linear do plano, basta responder a uma única pergunta — **para onde vão $e_1=(1,0)$ e $e_2=(0,1)$?** Essas duas respostas são as colunas da matriz.`,
        },
        {
          type: "intuition",
          title: "De onde vem a matriz da rotação?",
          text: r`Gire o vetor $e_1=(1,0)$ de um ângulo $\theta$ no sentido anti-horário: ele para sobre o círculo unitário no ponto $(\cos\theta,\ \sin\theta)$. Agora gire $e_2=(0,1)$ dos mesmos $\theta$: ele sai de $90^\circ$ para $90^\circ+\theta$, indo parar em $(-\sin\theta,\ \cos\theta)$. Colocando essas duas imagens em pé como colunas, nasce $R_\theta$.`,
        },
        {
          type: "formula",
          title: "Rotação de ângulo θ (anti-horário)",
          text: r`$$R_\theta=${m(["\\cos\\theta", "-\\sin\\theta"], ["\\sin\\theta", "\\cos\\theta"])},\qquad\det R_\theta=\cos^2\theta+\sin^2\theta=1.$$`,
        },
        {
          type: "text",
          text: r`Com a mesma regra (olhar o destino de $e_1$ e $e_2$), obtemos todas as transformações geométricas clássicas do plano:`,
        },
        {
          type: "list",
          items: [
            r`**Reflexão** no eixo $x$: $${m([1, 0], [0, -1])}$ ($e_1$ fica, $e_2$ inverte); no eixo $y$: $${m([-1, 0], [0, 1])}$ ($e_1$ inverte, $e_2$ fica); na reta $y=x$: $${m([0, 1], [1, 0])}$ (troca $x$ e $y$).`,
            r`**Reflexão** numa reta pela origem com direção unitária $u$: $2uu^T-I$ (mantém $u$ fixo e inverte o componente perpendicular).`,
            r`**Projeção** ortogonal numa reta com direção unitária $u$: $uu^T$. No eixo $x$, por exemplo, fica $${m([1, 0], [0, 0])}$ (zera a coordenada $y$).`,
            r`**Escala:** $${m(["a", 0], [0, "b"])}$ multiplica por $a$ na horizontal e por $b$ na vertical.`,
            r`**Cisalhamento** horizontal: $${m([1, "k"], [0, 1])}$ mantém a altura $y$ e empurra cada ponto horizontalmente em $k\,y$ (quanto mais alto, mais desliza para o lado).`,
          ],
        },
        {
          type: "compare",
          title: "Não confunda: reflexão vs. projeção",
          left: {
            label: "Reflexão",
            tone: "good",
            items: [
              r`Espelha para o outro lado da reta: o componente perpendicular troca de sinal ($v_\perp \mapsto -v_\perp$).`,
              r`É inversível ($\det = -1$): aplicar duas vezes volta ao ponto original ($R^2=I$).`,
            ],
          },
          right: {
            label: "Projeção",
            tone: "neutral",
            items: [
              r`Esmaga sobre a reta: o componente perpendicular vira zero ($v_\perp \mapsto 0$).`,
              r`Não é inversível ($\det = 0$): aplicar duas vezes dá o mesmo resultado ($P^2=P$).`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Qual matriz representa a **projeção ortogonal no eixo $y$**?`,
          options: [
            {
              label: r`$${m([0, 0], [0, 1])}$`,
              correct: true,
              feedback: r`Exato! $e_1=(1,0)$ é esmagado em $(0,0)$ e $e_2=(0,1)$ permanece em $(0,1)$, então $(x,y)\mapsto(0,y)$.`,
            },
            {
              label: r`$${m([-1, 0], [0, 1])}$`,
              feedback: r`Essa é a reflexão no eixo $y$: ela manda $(1,0)$ para $(-1,0)$ em vez de zerar a coordenada $x$.`,
            },
            {
              label: r`$${m([1, 0], [0, 0])}$`,
              feedback: r`Essa projeta no eixo $x$ (mantém $e_1$ e zera $e_2$).`,
            },
          ],
        },
      ],
    },
    {
      id: "area",
      title: "O que acontece com as áreas",
      blocks: [
        {
          type: "text",
          text: r`Quando uma matriz $A$ transforma uma figura no plano, não precisamos redesenhar tudo para saber o que aconteceu com a área: o determinante concentra toda essa informação em um único número.`,
        },
        {
          type: "formula",
          title: "Fator de área e orientação",
          text: r`$$\text{Área}(A(\Omega)) = |\det A|\cdot\text{Área}(\Omega).$$ Além disso, o **sinal** de $\det A$ diz se a orientação foi preservada ($+$) ou invertida como num espelho ($-$).`,
        },
        {
          type: "intuition",
          title: "Por que |det A| mede a mudança de área?",
          text: r`O quadrado unitário formado por $e_1$ e $e_2$ tem área $1$. Depois da transformação $A$, ele vira o paralelogramo gerado pelas colunas $Ae_1$ e $Ae_2$, cuja área é exatamente $|\det A|$. Como qualquer figura pode ser preenchida por quadradinhos, toda área é multiplicada pelo mesmo fator $|\det A|$.`,
        },
        {
          type: "list",
          items: [
            r`**Rotações** ($\det=+1$): preservam áreas e orientação.`,
            r`**Reflexões** ($\det=-1$): preservam áreas ($|\det|=1$), mas invertem a orientação.`,
            r`**Cisalhamentos** ($\det=+1$): transformam um quadrado num paralelogramo de mesma base e mesma altura, então a área **não muda**, mesmo inclinando a figura!`,
            r`**Projeções** ($\det=0$): achatam o plano numa reta, reduzindo toda área a zero.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Área da imagem de um triângulo",
          open: true,
          statement: r`Encontre a imagem do triângulo de vértices $(0,0)$, $(1,0)$ e $(0,1)$ pela transformação $A=${m([2, 1], [0, 3])}$ e calcule a área do triângulo resultante.`,
          understand: r`Podemos calcular os vértices da imagem e usar a fórmula da área do triângulo, ou multiplicar a área original por $|\det A|$. Vamos fazer pelos dois caminhos para confirmar.`,
          steps: [
            r`**Calcule os vértices transformados:** $A(0,0)=(0,0)$, $A(1,0)=(2,0)$ (primeira coluna) e $A(0,1)=(1,3)$ (segunda coluna).`,
            r`**Calcule a área usando o determinante:** o triângulo original tem base $1$ e altura $1$, logo $\text{Área}_{\text{original}}=\frac12$. Como $$\det A=\det${m([2, 1], [0, 3])}=2\cdot 3-1\cdot 0=6,$$ temos $$\text{Área}_{\text{final}}=|\det A|\cdot\text{Área}_{\text{original}}=6\cdot\frac12=3.$$`,
            r`**Conferência geométrica:** o triângulo de vértices $(0,0)$, $(2,0)$ e $(1,3)$ tem base $2$ no eixo $x$ e altura $3$, cuja área é $\frac{2\cdot 3}{2}=3$ ✓.`,
          ],
          answer: r`Vértices $(0,0)$, $(2,0)$, $(1,3)$; área $=3$`,
          pitfalls: [
            r`Esquecer o módulo em $|\det A|$ quando o determinante é negativo (como em reflexões).`,
          ],
        },
      ],
    },
    {
      id: "composicoes",
      title: "Compondo movimentos",
      blocks: [
        {
          type: "text",
          text: r`Executar um movimento geométrico depois do outro corresponde a multiplicar as matrizes, mantendo sempre o **primeiro movimento à direita**. Algumas combinações aparecem o tempo todo:`,
        },
        {
          type: "list",
          items: [
            r`Duas rotações: $R_\alpha R_\beta=R_{\alpha+\beta}$ (os ângulos se somam).`,
            r`Duas reflexões em retas que passam pela origem e formam ângulo $\alpha$: o resultado é uma **rotação** de $2\alpha$.`,
            r`Rotação de $180^\circ$ é $-I=${m([-1, 0], [0, -1])}$: cada ponto vai para o simétrico pela origem.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Compondo duas reflexões no plano",
          open: true,
          statement: r`Reflita primeiro no eixo $x$ e depois na reta $y=x$. Que movimento geométrico único resulta?`,
          understand: r`Quem age primeiro (reflexão no eixo $x$) fica à direita no produto matricial; quem age depois (reflexão em $y=x$) fica à esquerda.`,
          steps: [
            r`**Monte as duas matrizes:** reflexão no eixo $x$ é $S_x=${m([1, 0], [0, -1])}$ e reflexão em $y=x$ é $S_{y=x}=${m([0, 1], [1, 0])}$.`,
            r`**Multiplique na ordem correta ($S_{y=x}\cdot S_x$):** $$S_{y=x}\,S_x=${m([0, 1], [1, 0])}${m([1, 0], [0, -1])}=${m([0, -1], [1, 0])}.$$`,
            r`**Identifique a matriz resultante:** comparando com $R_\theta=${m(["\\cos\\theta", "-\\sin\\theta"], ["\\sin\\theta", "\\cos\\theta"])}$, vemos $\cos\theta=0$ e $\sin\theta=1$, ou seja, $\theta=90^\circ$. Isso confere com a regra geométrica: do eixo $x$ até a reta $y=x$ há $45^\circ$, e duas reflexões produzem uma rotação de $2\cdot 45^\circ=90^\circ$.`,
          ],
          answer: r`Rotação de $90^\circ$ (no sentido anti-horário)`,
          pitfalls: [
            r`Trocar a ordem para $S_x S_{y=x}=${m([0, 1], [-1, 0])}$, que daria uma rotação de $-90^\circ$ (sentido horário).`,
          ],
        },
        {
          type: "text",
          text: r`Em $\mathbb R^3$, vale a mesma ideia: uma rotação em torno de um dos eixos deixa esse eixo parado e gira os outros dois como no plano.`,
        },
        {
          type: "formula",
          title: "Rotação de θ em torno do eixo z em R³",
          text: r`$$R_{z,\theta}=${m(["\\cos\\theta", "-\\sin\\theta", 0], ["\\sin\\theta", "\\cos\\theta", 0], [0, 0, 1])}.$$ Repare que $e_3=(0,0,1)$ vai para $(0,0,1)$ (o eixo $z$ fica fixo) e as coordenadas $(x,y)$ giram exatamente por $R_\theta$.`,
        },
        {
          type: "checkpoint",
          question: r`Você aplica um cisalhamento horizontal ($k=3$) em um quadrado de lado $2$ (área $4$) e depois gira o resultado em $30^\circ$. Qual é a área da figura final?`,
          options: [
            {
              label: r`$4$`,
              correct: true,
              feedback: r`Exato! Tanto o cisalhamento ($\det=1$) quanto a rotação ($\det=1$) preservam áreas, logo a área continua $4$.`,
            },
            {
              label: r`$12$`,
              feedback: r`Cuidado: o fator $k=3$ fica fora da diagonal principal na matriz $${m([1, 3], [0, 1])}$, cujo determinante é $1\cdot 1-3\cdot 0=1$, e não $3$.`,
            },
            {
              label: r`$4\cos 30^\circ$`,
              feedback: r`Uma rotação apenas gira a figura sem encolhê-la: $\det R_{30^\circ}=\cos^2 30^\circ+\sin^2 30^\circ=1$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Matriz da reflexão no eixo $x$.`, r`$e_1$ fica, $e_2$ inverte.`, [r`Colunas $(1,0)$ e $(0,-1)$.`], r`$${m([1, 0], [0, -1])}$`),
      ex(r`Gire $(1,2)$ de $90^\circ$ no sentido anti-horário.`, r`$${m([0, -1], [1, 0])}$.`, [r`$(0\cdot1-1\cdot2,\ 1\cdot1+0\cdot2)$.`], r`$(-2,\ 1)$`),
      ex(r`Matriz da ampliação por $3$ e o efeito nas áreas.`, r`$3I$.`, [r`$\det(3I)=9$.`], r`$${m([3, 0], [0, 3])}$; áreas $\times9$`),
      ex(r`Matriz da projeção no eixo $y$.`, r`$e_1$ vai a zero, $e_2$ fica.`, [r`Colunas $(0,0)$ e $(0,1)$.`], r`$${m([0, 0], [0, 1])}$`),
      ex(r`Cisalhamento horizontal com $k=2$: matriz e imagem de $(1,1)$.`, r`$${m([1, 2], [0, 1])}$.`, [r`$(1+2,\ 1)$.`], r`$${m([1, 2], [0, 1])}$; $(3,1)$`),
    ],
    [
      ex(r`Matriz da rotação de $60^\circ$.`, r`$\cos60^\circ=\frac12$, $\sin60^\circ=\frac{\sqrt3}{2}$.`, [r`Substitua em $R_\theta$.`], r`$${m(["\\frac12", "-\\frac{\\sqrt3}{2}"], ["\\frac{\\sqrt3}{2}", "\\frac12"])}$`),
      ex(r`Reflita na reta $y=x$ e depois gire $90^\circ$. Que movimento resulta?`, r`$R_{90}\cdot S$.`, [r`$${m([0, -1], [1, 0])}${m([0, 1], [1, 0])}=${m([-1, 0], [0, 1])}$.`], r`Reflexão no eixo $y$`),
      ex(r`Qual a área da imagem do quadrado unitário por um cisalhamento?`, r`$\det${m([1, "k"], [0, 1])}$.`, [r`$\det=1$.`], r`$1$ (a área não muda)`),
      ex(r`Projete $(3,1)$ na reta $y=x$.`, r`$uu^T$ com $u=\frac{1}{\sqrt2}(1,1)$, ou a fórmula da projeção.`, [r`$\frac{(3,1)\cdot(1,1)}{2}(1,1)=2(1,1)$.`], r`$(2,2)$`),
      ex(r`Qual a matriz da rotação de $180^\circ$?`, r`$\cos180^\circ=-1$, $\sin180^\circ=0$.`, [r`$${m([-1, 0], [0, -1])}$.`], r`$-I$`),
    ],
    [
      ex(r`Matriz da reflexão na reta $y=-x$.`, r`$e_1$ vai para $(0,-1)$.`, [r`$e_1\mapsto(0,-1)$, $e_2\mapsto(-1,0)$.`], r`$${m([0, -1], [-1, 0])}$`),
      ex(r`Mostre que rotações preservam comprimentos.`, r`$\|R_\theta v\|^2=(R_\theta v)^T(R_\theta v)$ e $R_\theta^TR_\theta=I$.`, [r`$R_\theta^TR_\theta=I$ (as colunas são unitárias e perpendiculares).`, r`$\|R_\theta v\|^2=v^TR_\theta^TR_\theta v=v^Tv=\|v\|^2$.`], r`$\|R_\theta v\|=\|v\|$`),
      ex(r`Reflita no eixo $x$ e depois na reta $y=x$. Qual o movimento resultante?`, r`$S_{y=x}\cdot S_x$.`, [r`$${m([0, 1], [1, 0])}${m([1, 0], [0, -1])}=${m([0, -1], [1, 0])}$.`], r`Rotação de $90^\circ$`),
      ex(r`Matriz da rotação de $90^\circ$ em torno do eixo $z$ em $\mathbb R^3$.`, r`Gire $x,y$ e deixe $z$.`, [r`$e_1\mapsto e_2$, $e_2\mapsto-e_1$, $e_3\mapsto e_3$.`], r`$${m([0, -1, 0], [1, 0, 0], [0, 0, 1])}$`),
      ex(r`Imagem do triângulo $(0,0)$, $(1,0)$, $(0,1)$ por $${m([2, 1], [0, 3])}$ e sua área.`, r`Área $\times|\det|$.`, [r`Vértices $(0,0)$, $(2,0)$, $(1,3)$; área $\frac12\cdot6$.`], r`Área $3$`),
    ],
    [
      ex(r`Matriz da projeção ortogonal na reta $y=2x$.`, r`$uu^T$ com $u=\frac{1}{\sqrt5}(1,2)$.`, [r`$\frac15${m([1, 2], [2, 4])}$.`], r`$\frac15${m([1, 2], [2, 4])}$`),
      ex(r`Entre rotação, reflexão, projeção e cisalhamento, quais são inversíveis?`, r`Olhe os determinantes.`, [r`Rotação ($1$), reflexão ($-1$), cisalhamento ($1$): inversíveis. Projeção ($0$): não.`], r`Todas menos a projeção`),
      ex(r`Encontre a rotação que leva $(3,4)$ em $(5,0)$.`, r`$(3,4)$ faz ângulo $\theta$ com $\cos\theta=\frac35$, $\sin\theta=\frac45$; gire $-\theta$.`, [r`$R_{-\theta}=${m(["\\frac35", "\\frac45"], ["-\\frac45", "\\frac35"])}$.`, r`Confira: $\left(\frac{9+16}{5},\ \frac{-12+12}{5}\right)=(5,0)$ ✓.`], r`$\frac15${m([3, 4], [-4, 3])}$`),
      ex(r`Reflita no eixo $x$ e depois estique o eixo $x$ por $2$. Matriz e efeito na área.`, r`Escala vezes reflexão.`, [r`$${m([2, 0], [0, 1])}${m([1, 0], [0, -1])}=${m([2, 0], [0, -1])}$; $|\det|=2$.`], r`$${m([2, 0], [0, -1])}$; áreas $\times2$, orientação invertida`),
      ex(r`Em $\mathbb R^3$: matrizes da reflexão no plano $z=0$ e da projeção nele.`, r`$z$ troca de sinal / vira zero.`, [r`Reflexão: $\operatorname{diag}(1,1,-1)$. Projeção: $\operatorname{diag}(1,1,0)$.`], r`$${m([1, 0, 0], [0, 1, 0], [0, 0, -1])}$ e $${m([1, 0, 0], [0, 1, 0], [0, 0, 0])}$`),
    ],
  ],
  moreTopics: [],
};
