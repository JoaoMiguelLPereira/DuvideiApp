import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const vetoresPlanoEspaco: Lesson = {
  slug: "vetores-no-plano-e-no-espaco",
  title: "Vetores no Plano e no Espaço",
  summary: "Operações, norma, produto escalar, projeção, produto vetorial, retas e planos.",
  goals: [
    "Operar com vetores e calcular normas",
    "Usar o produto escalar para ângulos e perpendicularidade",
    "Projetar um vetor sobre outro",
    "Escrever equações de planos e calcular distâncias",
  ],
  sections: [
    {
      id: "operacoes",
      title: "Operações, pontos e norma",
      blocks: [
        {
          type: "text",
          text: r`Muitas grandezas em física, engenharia e computação não cabem em um único número: velocidade, força e deslocamento têm **direção**, **sentido** e **tamanho**. Um **vetor** em $\mathbb R^2$ ou $\mathbb R^3$ representa exatamente isso, descrito pelas coordenadas $\vec u=(u_1,u_2)$ ou $\vec u=(u_1,u_2,u_3)$.`,
        },
        {
          type: "intuition",
          title: "Ponto é endereço; vetor é deslocamento",
          text: r`Um ponto $A=(1,2)$ marca uma posição fixa no mapa. Já um vetor $\vec u=(1,2)$ é um comando de movimento ("ande $1$ na horizontal e $2$ na vertical"), não importa onde você comece. Por isso, o vetor que leva você do ponto $A$ até o ponto $B$ é sempre **chegada menos saída**: $\vec{AB}=B-A$.`,
        },
        {
          type: "formula",
          title: "Operações, norma e normalização",
          text: r`Para $\vec u=(u_1,u_2,u_3)$, $\vec v=(v_1,v_2,v_3)$ e $k\in\mathbb R$:
$$\vec u\pm\vec v=(u_1\pm v_1,\ u_2\pm v_2,\ u_3\pm v_3),\qquad k\vec u=(ku_1,ku_2,ku_3)$$
$$\|\vec u\|=\sqrt{u_1^2+u_2^2+u_3^2},\qquad \hat u=\frac{\vec u}{\|\vec u\|}\ (\vec u\ne\vec0)$$
Multiplicar por $k>0$ estica ou encolhe mantendo o sentido; se $k<0$, inverte o sentido. Já $\|\vec u\|$ é o **comprimento (norma)** do vetor, e $\hat u$ é o **vetor unitário** (norma $1$) na mesma direção e sentido de $\vec u$.`,
        },
        {
          type: "compare",
          title: "Ponto vs. Vetor (não confunda na conta)",
          left: {
            label: "Ponto (endereço fixo)",
            tone: "neutral",
            items: [
              r`Marca um lugar: $A=(1,-1,2)$ e $B=(2,1,4)$.`,
              r`Deslocamento de $A$ até $B$: $\vec{AB}=B-A$ (**nunca** $A+B$).`,
              r`Distância entre $A$ e $B$: $\|\vec{AB}\|=\|B-A\|$.`,
            ],
          },
          right: {
            label: "Vetor (movimento)",
            tone: "good",
            items: [
              r`Somar $\vec u+\vec v$ encadeia dois movimentos (regra do paralelogramo).`,
              r`Se $\vec v=(v_1,v_2,v_3)$ está na origem, $\vec{OP}=P$.`,
              r`Normalizar $\vec u$ preserva direção e sentido, deixando $\|\hat u\|=1$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Deslocamento, distância e vetor unitário",
          open: true,
          statement: r`Dados os pontos $A=(1,-1,2)$ e $B=(2,1,4)$, encontre o vetor $\vec{AB}$, a distância entre $A$ e $B$ e o vetor unitário na mesma direção e sentido de $\vec{AB}$.`,
          understand: r`Primeiro achamos o deslocamento de $A$ para $B$ fazendo chegada menos saída ($B-A$). Depois calculamos seu comprimento pela norma e dividimos cada coordenada por essa norma para obter comprimento $1$.`,
          steps: [
            r`**Calcule $\vec{AB}=B-A$** subtraindo coordenada a coordenada: $$\vec{AB}=(2-1,\ 1-(-1),\ 4-2)=(1,2,2).$$`,
            r`**Calcule a distância entre $A$ e $B$**, que é a norma $\|\vec{AB}\|$: $$\|\vec{AB}\|=\sqrt{1^2+2^2+2^2}=\sqrt{1+4+4}=\sqrt{9}=3.$$`,
            r`**Normalize** dividindo o vetor pela sua norma $3$: $$\hat u=\frac{\vec{AB}}{\|\vec{AB}\|}=\frac{1}{3}(1,2,2)=\left(\frac{1}{3},\frac{2}{3},\frac{2}{3}\right).$$`,
          ],
          answer: r`$\vec{AB}=(1,2,2)$, distância $3$ e vetor unitário $\left(\frac{1}{3},\frac{2}{3},\frac{2}{3}\right)$`,
          takeaway: r`Para conferir se você normalizou certo, tire a norma da resposta: $\sqrt{(1/3)^2+(2/3)^2+(2/3)^2}=\sqrt{9/9}=1$.`,
        },
        {
          type: "checkpoint",
          question: r`Se $A=(3,1)$ e $B=(5,5)$, qual é o vetor unitário na mesma direção e sentido de $\vec{AB}$?`,
          options: [
            {
              label: r`$(2,4)$`,
              feedback: r`Esse é o vetor $\vec{AB}=B-A$, mas a norma dele é $\sqrt{2^2+4^2}=\sqrt{20}\ne 1$. Falta dividir pela norma.`,
            },
            {
              label: r`$\left(\dfrac{1}{\sqrt5},\,\dfrac{2}{\sqrt5}\right)$`,
              correct: true,
              feedback: r`Perfeito! $\vec{AB}=(5-3,5-1)=(2,4)$ tem norma $\sqrt{20}=2\sqrt5$. Dividindo por $2\sqrt5$, obtemos $\left(\dfrac{1}{\sqrt5},\dfrac{2}{\sqrt5}\right)$, de norma $1$.`,
            },
            {
              label: r`$\left(-\dfrac{1}{\sqrt5},\,-\dfrac{2}{\sqrt5}\right)$`,
              feedback: r`Atenção ao sentido! Você usou $A-B=(-2,-4)$, que aponta de $B$ para $A$. Lembre-se: sempre **chegada menos saída** ($B-A$).`,
            },
          ],
        },
      ],
    },
    {
      id: "produto-escalar",
      title: "Produto escalar e ângulos",
      blocks: [
        {
          type: "text",
          text: r`Em 3D, olhar para um desenho engana fácil: duas retas que parecem formar $90^\circ$ no papel podem estar em ângulos bem diferentes no espaço. Para medir ângulos e testar perpendicularidade com exatidão apenas usando coordenadas, usamos o **produto escalar** ($\vec u\cdot\vec v$), uma operação que pega dois vetores e devolve um **número**.`,
        },
        {
          type: "formula",
          title: "Duas formas do produto escalar",
          text: r`$$\vec u\cdot\vec v=u_1v_1+u_2v_2+u_3v_3=\|\vec u\|\|\vec v\|\cos\theta$$ onde $\theta\in[0,\pi]$ é o ângulo entre $\vec u$ e $\vec v$. Em particular, quando $\vec v=\vec u$ ($\theta=0$), temos $\vec u\cdot\vec u=\|\vec u\|^2$.`,
        },
        {
          type: "intuition",
          title: "Um medidor de alinhamento",
          text: r`Pense em $\vec u\cdot\vec v$ como um "placar de quanto dois vetores apontam para o mesmo lado": se caminham no mesmo sentido ($\theta<90^\circ$), $\cos\theta>0$ e o produto é positivo; se são perpendiculares ($\theta=90^\circ$), $\cos 90^\circ=0$ e o produto zera; se apontam para lados opostos ($\theta>90^\circ$), o produto fica negativo.`,
        },
        {
          type: "list",
          items: [
            r`$\vec u\cdot\vec v=0\iff$ $\vec u$ e $\vec v$ são **perpendiculares (ortogonais)**.`,
            r`$\vec u\cdot\vec v>0$: ângulo agudo ($0\le\theta<90^\circ$); $\vec u\cdot\vec v<0$: ângulo obtuso ($90^\circ<\theta\le180^\circ$).`,
            r`Fórmula do ângulo (para vetores não nulos): $\cos\theta=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando o ângulo entre dois vetores",
          open: true,
          statement: r`Encontre o ângulo $\theta$ entre $\vec u=(1,0,1)$ e $\vec v=(0,1,1)$.`,
          understand: r`Queremos usar $\cos\theta=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$. Para isso, calculamos o produto escalar pelas coordenadas e dividimos pelas duas normas.`,
          steps: [
            r`**Calcule o produto escalar** multiplicando coordenada a coordenada e somando: $$\vec u\cdot\vec v=1\cdot 0+0\cdot 1+1\cdot 1=0+0+1=1.$$`,
            r`**Calcule as normas** de cada vetor: $$\|\vec u\|=\sqrt{1^2+0^2+1^2}=\sqrt2,\qquad \|\vec v\|=\sqrt{0^2+1^2+1^2}=\sqrt2.$$`,
            r`**Substitua na fórmula de $\cos\theta$:** $$\cos\theta=\frac{1}{\sqrt2\cdot\sqrt2}=\frac{1}{2}.$$ Como $\theta\in[0^\circ,180^\circ]$ e $\cos 60^\circ=\frac{1}{2}$, concluímos que $\theta=60^\circ$.`,
          ],
          answer: r`$60^\circ$ (ou $\frac{\pi}{3}$ rad)`,
          takeaway: r`Se o exercício pedir apenas para saber se são perpendiculares, você nem precisa calcular as normas: basta testar se $\vec u\cdot\vec v=0$.`,
        },
        {
          type: "warning",
          text: r`Dois cuidados importantes: (1) $\vec u\cdot\vec v$ é sempre um **número escalar**, nunca um vetor; (2) $\vec u\cdot\vec v=0$ **não** significa que algum vetor seja zero — dois vetores não nulos como $(1,2)$ e $(-2,1)$ dão produto escalar zero simplesmente por serem perpendiculares.`,
        },
      ],
    },
    {
      id: "projecao",
      title: "Projeção ortogonal",
      blocks: [
        {
          type: "text",
          text: r`Na física e na geometria, quase sempre precisamos quebrar um vetor $\vec u$ em duas partes perpendiculares: quanto de $\vec u$ atua **ao longo** de uma direção $\vec v$ (como a força puxando um carrinho ao longo de uma rampa) e quanto atua **perpendicularmente** a ela.`,
        },
        {
          type: "intuition",
          title: "A sombra de u sobre a reta de v",
          text: r`Imagine uma lanterna iluminando $\vec u$ exatamente de cima (perpendicular à reta de $\vec v$). A sombra que $\vec u$ projeta sobre $\vec v$ é o vetor $\operatorname{proj}_{\vec v}\vec u$. O pedaço que sobra para fechar o triângulo retângulo, $\vec u_{\perp}=\vec u-\operatorname{proj}_{\vec v}\vec u$, é automaticamente perpendicular a $\vec v$.`,
        },
        {
          type: "formula",
          title: "Projeção de u sobre v",
          text: r`$$\operatorname{proj}_{\vec v}\vec u=\frac{\vec u\cdot\vec v}{\vec v\cdot\vec v}\,\vec v=\frac{\vec u\cdot\vec v}{\|\vec v\|^2}\,\vec v$$ e a decomposição ortogonal fica $\vec u=\underbrace{\operatorname{proj}_{\vec v}\vec u}_{\text{paralela a }\vec v}+\underbrace{\big(\vec u-\operatorname{proj}_{\vec v}\vec u\big)}_{\text{perpendicular a }\vec v}$. Note por que $\vec v$ aparece duas vezes no denominador: uma divide $\|\vec v\|$ de $\vec u\cdot\vec v=\|\vec u\|\|\vec v\|\cos\theta$, e a outra transforma $\vec v$ no vetor unitário $\frac{\vec v}{\|\vec v\|}$.`,
        },
        {
          type: "recipe",
          title: "Como projetar e decompor sem erro",
          steps: [
            r`Calcule o produto escalar $\vec u\cdot\vec v$ (numerador) e $\vec v\cdot\vec v=\|\vec v\|^2$ (denominador).`,
            r`Divida um pelo outro para achar o fator $\alpha=\dfrac{\vec u\cdot\vec v}{\vec v\cdot\vec v}$ e multiplique por **$\vec v$**: isso é $\operatorname{proj}_{\vec v}\vec u$.`,
            r`Se quiser a parte perpendicular $\vec u_{\perp}$, subtraia: $\vec u_{\perp}=\vec u-\operatorname{proj}_{\vec v}\vec u$ (e confira que $\vec u_{\perp}\cdot\vec v=0$).`,
          ],
        },
        {
          type: "warning",
          text: r`No denominador vai $\vec v\cdot\vec v=\|\vec v\|^2$ (ao quadrado), **não** $\|\vec v\|$. Além disso, a projeção de $\vec u$ **sobre $\vec v$** aponta sempre na direção de **$\vec v$** — é um múltiplo de $\vec v$, nunca de $\vec u$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Projetando e decompondo um vetor",
          open: true,
          statement: r`Projete $\vec u=(1,2,3)$ sobre $\vec v=(1,1,1)$ e encontre também a componente de $\vec u$ perpendicular a $\vec v$.`,
          understand: r`Queremos achar a sombra de $\vec u$ na direção de $\vec v$ usando a fórmula da projeção, e depois subtrair essa sombra de $\vec u$ para obter a parte ortogonal.`,
          steps: [
            r`**Calcule os dois produtos escalares:** $$\vec u\cdot\vec v=1\cdot 1+2\cdot 1+3\cdot 1=6,\qquad \vec v\cdot\vec v=1^2+1^2+1^2=3.$$`,
            r`**Monte a projeção** multiplicando o quociente pelo vetor $\vec v$: $$\operatorname{proj}_{\vec v}\vec u=\frac{6}{3}(1,1,1)=2(1,1,1)=(2,2,2).$$`,
            r`**Encontre a parte perpendicular** subtraindo a projeção de $\vec u$: $$\vec u_{\perp}=\vec u-\operatorname{proj}_{\vec v}\vec u=(1,2,3)-(2,2,2)=(-1,0,1).$$ Conferindo: $\vec u_{\perp}\cdot\vec v=-1+0+1=0$ ✓.`,
          ],
          answer: r`Projeção: $(2,2,2)$; componente perpendicular: $(-1,0,1)$`,
          takeaway: r`A verificação $\vec u_{\perp}\cdot\vec v=0$ leva 2 segundos e garante que você não errou nenhuma conta.`,
        },
      ],
    },
    {
      id: "retas-planos",
      title: "Produto vetorial, planos e distâncias",
      blocks: [
        {
          type: "text",
          text: r`Enquanto o produto escalar devolve um número, o **produto vetorial** $\vec u\times\vec v$ (só existe em $\mathbb R^3$) devolve um **novo vetor perpendicular aos dois**. Isso resolve dois problemas centrais da geometria no espaço: medir áreas e encontrar a equação de um plano.`,
        },
        {
          type: "formula",
          title: "Produto vetorial e área",
          text: r`$$\vec u\times\vec v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$$ Ele satisfaz $\vec u\times\vec v\perp\vec u$ e $\vec u\times\vec v\perp\vec v$, e seu comprimento vale $$\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\|\sen\theta$$ que é exatamente a **área do paralelogramo** formado por $\vec u$ e $\vec v$ (portanto, a área do triângulo é $\frac{1}{2}\|\vec u\times\vec v\|$).`,
        },
        {
          type: "formula",
          title: "Equação do plano",
          text: r`O plano que passa pelo ponto $P=(x_0,y_0,z_0)$ e tem **vetor normal** $\vec n=(a,b,c)$ (perpendicular ao plano) tem equação:
$$a(x-x_0)+b(y-y_0)+c(z-z_0)=0\quad\Longleftrightarrow\quad ax+by+cz=d$$
onde $d=ax_0+by_0+cz_0$.`,
        },
        {
          type: "intuition",
          title: "De onde vem a equação do plano?",
          text: r`Se $X=(x,y,z)$ é um ponto qualquer do plano, o vetor $\vec{PX}=X-P$ está inteiramente contido no plano. Como o vetor normal $\vec n=(a,b,c)$ é perpendicular ao plano, ele precisa ser perpendicular a $\vec{PX}$: basta impor $\vec n\cdot(X-P)=0$, que abre exatamente em $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$!`,
        },
        {
          type: "formula",
          title: "Distância de ponto a plano",
          text: r`A distância do ponto $Q=(x_1,y_1,z_1)$ ao plano $ax+by+cz=d$ é:
$$d\big(Q,\ ax+by+cz=d\big)=\frac{|ax_1+by_1+cz_1-d|}{\sqrt{a^2+b^2+c^2}}.$$
Geometricamente, isso equivale ao comprimento da projeção de $\vec{PQ}$ sobre o vetor normal $\vec n=(a,b,c)$.`,
        },
        {
          type: "recipe",
          title: "Como achar o plano que passa por três pontos A, B, C",
          steps: [
            r`Monte dois vetores que moram dentro do plano partindo do mesmo ponto: $\vec u=\vec{AB}=B-A$ e $\vec v=\vec{AC}=C-A$.`,
            r`Calcule o vetor normal fazendo o produto vetorial: $\vec n=\vec u\times\vec v=(a,b,c)$.`,
            r`Escreva $ax+by+cz=d$ e substitua um dos pontos (ex.: $A$) para descobrir o valor de $d$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Plano por três pontos e distância",
          open: true,
          statement: r`Ache a equação do plano que passa por $A=(1,0,0)$, $B=(0,1,0)$ e $C=(0,0,2)$, e calcule a distância do ponto $Q=(2,2,2)$ até esse plano.`,
          understand: r`Primeiro criamos dois vetores contidos no plano e tiramos o produto vetorial para achar a normal $\vec n$. Depois usamos um dos pontos para achar $d$ e, por fim, aplicamos a fórmula da distância.`,
          steps: [
            r`**Forme dois vetores no plano** a partir de $A$: $$\vec{AB}=B-A=(-1,1,0),\qquad \vec{AC}=C-A=(-1,0,2).$$`,
            r`**Ache a normal com o produto vetorial:** $$\vec n=(-1,1,0)\times(-1,0,2)=\big(1\cdot 2-0\cdot 0,\ 0\cdot(-1)-(-1)\cdot 2,\ (-1)\cdot 0-1\cdot(-1)\big)=(2,2,1).$$`,
            r`**Escreva a equação do plano:** temos $2x+2y+z=d$. Substituindo $A=(1,0,0)$: $2(1)+2(0)+0=2$, logo o plano é $2x+2y+z=2$.`,
            r`**Calcule a distância de $Q=(2,2,2)$ ao plano:** $$d=\frac{|2(2)+2(2)+1(2)-2|}{\sqrt{2^2+2^2+1^2}}=\frac{|4+4+2-2|}{\sqrt{9}}=\frac{8}{3}.$$`,
          ],
          answer: r`Plano: $2x+2y+z=2$; distância: $\dfrac{8}{3}$`,
          pitfalls: [
            r`Na fórmula da distância, lembre de passar $d$ para o mesmo lado ($ax_1+by_1+cz_1-d$): se o plano é $2x+2y+z=2$, no módulo vai $-2$, não $+2$.`,
          ],
        },
        {
          type: "compare",
          title: "Plano vs. Reta no espaço",
          left: {
            label: "Plano: ax + by + cz = d",
            tone: "neutral",
            items: [
              r`$(a,b,c)$ é o vetor **normal** (perpendicular ao plano).`,
              r`O ângulo entre dois planos é o ângulo entre suas normais $\vec n_1$ e $\vec n_2$.`,
            ],
          },
          right: {
            label: "Reta: X(t) = P₀ + t·d",
            tone: "neutral",
            items: [
              r`$\vec d$ é o vetor **diretor** (aponta ao longo da reta).`,
              r`Para achar interseção de reta com plano, substitua $x(t),y(t),z(t)$ na equação do plano e ache $t$.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Na equação do plano $2x-y+3z=6$, o que representa o vetor $(2,-1,3)$?`,
          options: [
            {
              label: r`Um vetor contido dentro do plano`,
              feedback: r`Cuidado! Um vetor que mora dentro do plano precisa ser perpendicular a $(2,-1,3)$, isto é, ter produto escalar zero com ele.`,
            },
            {
              label: r`Um vetor normal (perpendicular) ao plano`,
              correct: true,
              feedback: r`Isso mesmo! Os coeficientes de $x,y,z$ em $ax+by+cz=d$ formam exatamente o vetor normal $\vec n=(a,b,c)$, perpendicular a qualquer vetor contido no plano.`,
            },
            {
              label: r`Um ponto que pertence obrigatoriamente ao plano`,
              feedback: r`Testando $(2,-1,3)$ na equação: $2(2)-(-1)+3(3)=14\ne 6$, então esse ponto nem está no plano. $(2,-1,3)$ é a direção normal.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calcule $\|(3,4)\|$.`, r`$\sqrt{3^2+4^2}$.`, [r`$\sqrt{25}$.`], r`$5$`),
      ex(
        r`Com $\vec u=(1,2,-1)$ e $\vec v=(2,0,3)$, calcule $\vec u+\vec v$ e $2\vec u-\vec v$.`,
        r`Coordenada a coordenada.`,
        [r`$\vec u+\vec v=(3,2,2)$.`, r`$2\vec u-\vec v=(2-2,\ 4-0,\ -2-3)$.`],
        r`$(3,2,2)$ e $(0,4,-5)$`,
      ),
      ex(
        r`Com os mesmos vetores, calcule $\vec u\cdot\vec v$.`,
        r`Multiplique coordenada a coordenada e some.`,
        [r`$2+0-3$.`],
        r`$-1$`,
      ),
      ex(
        r`Normalize $(1,2,2)$.`,
        r`Divida pela norma.`,
        [r`$\|(1,2,2)\|=3$.`],
        r`$\left(\frac13,\frac23,\frac23\right)$`,
      ),
      ex(
        r`$(1,2)$ e $(-2,1)$ são perpendiculares?`,
        r`Produto escalar.`,
        [r`$-2+2=0$.`],
        r`Sim`,
      ),
    ],
    [
      ex(
        r`Ângulo entre $(1,0,1)$ e $(0,1,1)$.`,
        r`$\cos\theta=\frac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$.`,
        [r`$\cos\theta=\frac{1}{\sqrt2\sqrt2}=\frac12$.`],
        r`$60^\circ$`,
      ),
      ex(
        r`Projete $\vec u=(2,3)$ sobre $\vec v=(1,0)$.`,
        r`Fórmula da projeção.`,
        [r`$\frac{2}{1}(1,0)$.`],
        r`$(2,0)$`,
      ),
      ex(
        r`Projete $\vec u=(1,2,3)$ sobre $\vec v=(1,1,1)$.`,
        r`$\frac{\vec u\cdot\vec v}{\vec v\cdot\vec v}\vec v$.`,
        [r`$\frac63(1,1,1)$.`],
        r`$(2,2,2)$`,
      ),
      ex(
        r`Calcule $(1,0,0)\times(0,1,0)$.`,
        r`Use a fórmula ou a regra da mão direita.`,
        [r`$(0\cdot0-0\cdot1,\ 0\cdot0-1\cdot0,\ 1\cdot1-0\cdot0)$.`],
        r`$(0,0,1)$`,
      ),
      ex(
        r`Plano que passa por $(1,2,3)$ com normal $(2,-1,1)$.`,
        r`$2x-y+z=d$ e substitua o ponto.`,
        [r`$d=2-2+3=3$.`],
        r`$2x-y+z=3$`,
      ),
    ],
    [
      ex(
        r`Distância do ponto $(1,1,1)$ ao plano $x+2y+2z=2$.`,
        r`Fórmula da distância.`,
        [r`$\frac{|1+2+2-2|}{\sqrt{1+4+4}}=\frac{3}{3}$.`],
        r`$1$`,
      ),
      ex(
        r`Para qual $k$ os vetores $(1,k,2)$ e $(3,1,-1)$ são perpendiculares?`,
        r`Produto escalar zero.`,
        [r`$3+k-2=0$.`],
        r`$k=-1$`,
      ),
      ex(
        r`Ângulo entre os planos $x+y=0$ e $y+z=0$.`,
        r`É o ângulo entre as normais.`,
        [r`Normais $(1,1,0)$ e $(0,1,1)$: $\cos\theta=\frac{1}{\sqrt2\sqrt2}=\frac12$.`],
        r`$60^\circ$`,
      ),
      ex(
        r`Plano por $(1,0,0)$, $(0,1,0)$ e $(0,0,2)$.`,
        r`Normal pelo produto vetorial de dois vetores do plano.`,
        [r`$(-1,1,0)\times(-1,0,2)=(2,2,1)$.`, r`$2x+2y+z=2$.`],
        r`$2x+2y+z=2$`,
      ),
      ex(
        r`Se $\|\vec u\|=3$, $\|\vec v\|=4$ e $\vec u\cdot\vec v=2$, quanto vale $\|\vec u+\vec v\|$?`,
        r`$\|\vec u+\vec v\|^2=(\vec u+\vec v)\cdot(\vec u+\vec v)$.`,
        [r`$=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2=9+4+16=29$.`],
        r`$\sqrt{29}$`,
      ),
    ],
    [
      ex(
        r`Distância do ponto $P=(2,0,1)$ à reta que passa pela origem com direção $\vec d=(1,1,0)$.`,
        r`$d=\frac{\|\vec{OP}\times\vec d\|}{\|\vec d\|}$ (área do paralelogramo dividida pela base).`,
        [r`$(2,0,1)\times(1,1,0)=(-1,1,2)$, de norma $\sqrt6$.`, r`$\frac{\sqrt6}{\sqrt2}$.`],
        r`$\sqrt3$`,
      ),
      ex(
        r`Mostre a lei do paralelogramo: $\|\vec u+\vec v\|^2+\|\vec u-\vec v\|^2=2\|\vec u\|^2+2\|\vec v\|^2$.`,
        r`Expanda os dois quadrados com o produto escalar.`,
        [
          r`$\|\vec u\pm\vec v\|^2=\|\vec u\|^2\pm2\,\vec u\cdot\vec v+\|\vec v\|^2$.`,
          r`Somando, os termos $\pm2\,\vec u\cdot\vec v$ se cancelam.`,
        ],
        r`Vale para quaisquer $\vec u,\vec v$`,
      ),
      ex(
        r`Encontre os vetores de norma $3$ perpendiculares a $(1,1,0)$ e a $(0,1,1)$.`,
        r`O produto vetorial dá a direção.`,
        [r`$(1,1,0)\times(0,1,1)=(1,-1,1)$, de norma $\sqrt3$.`, r`Ajuste para norma $3$: multiplique por $\pm\frac{3}{\sqrt3}=\pm\sqrt3$.`],
        r`$\pm\sqrt3\,(1,-1,1)$`,
      ),
      ex(
        r`Interseção da reta $(1+t,\ 2t,\ 3-t)$ com o plano $x+y+z=10$.`,
        r`Substitua na equação do plano e ache $t$.`,
        [r`$(1+t)+2t+(3-t)=4+2t=10\Rightarrow t=3$.`],
        r`$(4,\ 6,\ 0)$`,
      ),
      ex(
        r`Área do triângulo de vértices $A(1,0,0)$, $B(0,1,0)$ e $C(0,0,1)$.`,
        r`Metade de $\|\vec{AB}\times\vec{AC}\|$.`,
        [r`$\vec{AB}=(-1,1,0)$, $\vec{AC}=(-1,0,1)$; produto vetorial $(1,1,1)$.`, r`$\frac12\sqrt3$.`],
        r`$\frac{\sqrt3}{2}$`,
      ),
    ],
  ],
  moreTopics: [],
};

export const vetoresRn: Lesson = {
  slug: "vetores-no-rn-combinacao-linear",
  title: "Vetores no Rⁿ - Combinação Linear",
  summary: "O espaço Rⁿ, combinações lineares e dependência e independência linear.",
  goals: [
    "Operar com vetores em Rⁿ, inclusive produto escalar e norma",
    "Escrever um vetor como combinação linear de outros",
    "Decidir se um conjunto é LI ou LD",
    "Entender o que LD quer dizer geometricamente",
  ],
  sections: [
    {
      id: "rn",
      title: "O espaço Rⁿ",
      blocks: [
        {
          type: "text",
          text: r`Problemas reais raramente têm só $2$ ou $3$ variáveis: uma carteira com $10$ ativos, um sinal com $100$ amostras ou um sistema com $n$ incógnitas vivem em $\mathbb R^n$, o conjunto das listas ordenadas de $n$ números reais $(x_1,x_2,\dots,x_n)$. Mesmo quando $n>3$ e não dá mais para desenhar setas no papel, toda a álgebra continua funcionando exatamente igual.`,
        },
        {
          type: "formula",
          title: "Operações, produto escalar e norma em Rⁿ",
          text: r`Para $\vec u=(u_1,\dots,u_n)$ e $\vec v=(v_1,\dots,v_n)$ em $\mathbb R^n$:
$$\vec u+\vec v=(u_1+v_1,\dots,u_n+v_n),\qquad k\vec u=(ku_1,\dots,ku_n)$$
$$\vec u\cdot\vec v=u_1v_1+\dots+u_nv_n,\qquad \|\vec u\|=\sqrt{\vec u\cdot\vec u}=\sqrt{u_1^2+\dots+u_n^2}$$
E assim como em $\mathbb R^2$ e $\mathbb R^3$, dizemos que $\vec u$ e $\vec v$ são **ortogonais (perpendiculares)** quando $\vec u\cdot\vec v=0$.`,
        },
        {
          type: "intuition",
          title: "Sem desenho, o produto escalar vira nossos olhos",
          text: r`Em $\mathbb R^4$ ou $\mathbb R^{10}$, você não tem régua nem transferidor, mas a desigualdade de Cauchy–Schwarz ($|\vec u\cdot\vec v|\le\|\vec u\|\|\vec v\|$) garante que $\cos\theta=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$ continua sempre entre $-1$ e $1$. Assim, comprimento, ângulo e perpendicularidade passam para qualquer dimensão.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Norma e ortogonalidade em R⁴",
          open: true,
          statement: r`Em $\mathbb R^4$, considere $\vec u=(1,1,1,1)$ e $\vec v=(1,-1,1,-1)$. Calcule a norma de cada um e verifique se eles são ortogonais.`,
          understand: r`Aplicamos as mesmas definições de norma e produto escalar, apenas somando sobre as $4$ coordenadas.`,
          steps: [
            r`**Calcule as normas:** $$\|\vec u\|=\sqrt{1^2+1^2+1^2+1^2}=\sqrt{4}=2,\qquad \|\vec v\|=\sqrt{1^2+(-1)^2+1^2+(-1)^2}=\sqrt{4}=2.$$`,
            r`**Calcule o produto escalar:** $$\vec u\cdot\vec v=1\cdot 1+1\cdot(-1)+1\cdot 1+1\cdot(-1)=1-1+1-1=0.$$`,
            r`**Conclua:** como $\vec u\cdot\vec v=0$, os vetores são ortogonais em $\mathbb R^4$.`,
          ],
          answer: r`$\|\vec u\|=2$, $\|\vec v\|=2$, e os vetores são ortogonais`,
        },
        {
          type: "checkpoint",
          question: r`Para qual valor de $k$ os vetores $(1,2,0,-1)$ e $(3,k,5,1)$ em $\mathbb R^4$ são ortogonais?`,
          options: [
            {
              label: r`$k=1$`,
              feedback: r`Confira a conta: $1\cdot 3+2\cdot 1+0\cdot 5+(-1)\cdot 1=3+2+0-1=4\ne 0$.`,
            },
            {
              label: r`$k=-1$`,
              correct: true,
              feedback: r`Exato! O produto escalar é $1\cdot 3+2k+0\cdot 5+(-1)\cdot 1=2k+2$. Igualando a zero, temos $2k+2=0\implies k=-1$.`,
            },
            {
              label: r`$k=-2$`,
              feedback: r`Quase: com $k=-2$, o produto escalar dá $3+2(-2)-1=-2\ne 0$. Lembre-se de incluir a quarta coordenada $(-1)\cdot 1=-1$.`,
            },
          ],
        },
      ],
    },
    {
      id: "combinacao",
      title: "Combinação linear",
      blocks: [
        {
          type: "text",
          text: r`Suponha que você tenha alguns vetores "ingredientes" $\vec v_1,\dots,\vec v_k$ e queira saber se é possível fabricar um vetor alvo $\vec w$ apenas esticando (multiplicando por números) e somando esses ingredientes. Essa ideia é a base de toda a Álgebra Linear: **combinação linear**.`,
        },
        {
          type: "formula",
          title: "Combinação linear e espaço gerado",
          text: r`Dizemos que $\vec w$ é **combinação linear** de $\vec v_1,\dots,\vec v_k$ quando existem escalares $a_1,\dots,a_k\in\mathbb R$ tais que:
$$a_1\vec v_1+a_2\vec v_2+\dots+a_k\vec v_k=\vec w.$$
O conjunto de todos os vetores que podem ser formados assim chama-se **espaço gerado**, denotado por $\operatorname{span}\{\vec v_1,\dots,\vec v_k\}$.`,
        },
        {
          type: "intuition",
          title: "Combinação linear é um sistema linear disfarçado",
          text: r`A pergunta *"$\vec w$ é combinação linear de $\vec v_1,\dots,\vec v_k$?"* é **exatamente a mesma pergunta** que *"o sistema linear $A\vec x=\vec w$ tem solução?"*, onde **as colunas da matriz $A$ são os vetores $\vec v_1,\dots,\vec v_k$** e as incógnitas são os pesos $a_1,\dots,a_k$.`,
        },
        {
          type: "recipe",
          title: "Como escrever um vetor como combinação linear",
          steps: [
            r`Monte a equação $a_1\vec v_1+\dots+a_k\vec v_k=\vec w$ com incógnitas $a_1,\dots,a_k$.`,
            r`Iguale coordenada por coordenada para formar um sistema linear (ou escalone a matriz aumentada $[\,\vec v_1\ \dots\ \vec v_k \mid \vec w\,]$).`,
            r`Se o sistema tiver solução, substitua os $a_i$ achados. Se for impossível, $\vec w$ **não** é combinação linear.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando os pesos da combinação linear",
          open: true,
          statement: r`Escreva $\vec w=(3,5,7)$ como combinação linear de $\vec v_1=(1,1,1)$ e $\vec v_2=(0,1,2)$.`,
          understand: r`Queremos encontrar números $a$ e $b$ tais que $a(1,1,1)+b(0,1,2)=(3,5,7)$. Como são $3$ coordenadas para apenas $2$ incógnitas, achamos $a$ e $b$ nas duas primeiras e testamos obrigatoriamente na terceira.`,
          steps: [
            r`**Expanda o lado esquerdo:** $$a(1,1,1)+b(0,1,2)=(a,\ a+b,\ a+2b)=(3,5,7).$$`,
            r`**Resolva usando as duas primeiras coordenadas:** da 1ª coordenada vem $a=3$. Substituindo na 2ª, $3+b=5\implies b=2$.`,
            r`**Confira na 3ª coordenada:** $a+2b=3+2(2)=7$ ✓. Como todas as coordenadas fecharam, os pesos servem!`,
          ],
          answer: r`$(3,5,7)=3(1,1,1)+2(0,1,2)$`,
          pitfalls: [
            r`Nunca pare antes de testar todas as coordenadas! Se o alvo fosse $(3,5,9)$, ainda acharíamos $a=3$ e $b=2$ nas duas primeiras, mas na terceira $3+2(2)=7\ne 9$ — e o vetor **não** seria combinação linear.`,
          ],
        },
      ],
    },
    {
      id: "li-ld",
      title: "Dependência e independência linear",
      blocks: [
        {
          type: "text",
          text: r`Se você já tem os vetores $(1,0)$ e $(0,1)$, colocar $(2,3)$ na lista não permite alcançar nenhum ponto novo no plano: ele é redundante. O conceito de **independência linear (LI)** serve justamente para separar conjuntos "enxutos" (sem redundância) de conjuntos com vetores sobrando (**LD**).`,
        },
        {
          type: "formula",
          title: "Definição de LI e LD",
          text: r`O conjunto $\{\vec v_1,\dots,\vec v_k\}$ é **linearmente independente (LI)** se a única combinação que dá o vetor zero é a trivial (todos os pesos nulos):
$$a_1\vec v_1+\dots+a_k\vec v_k=\vec0\ \Longrightarrow\ a_1=\dots=a_k=0.$$
Se existir alguma combinação com **pelo menos um $a_i\ne 0$** dando $\vec0$, o conjunto é **linearmente dependente (LD)**.`,
        },
        {
          type: "intuition",
          title: "O que LD significa na prática e na geometria",
          text: r`Se existe uma combinação não trivial igual a $\vec0$ (digamos com $a_1\ne 0$), você pode isolar $\vec v_1$ em função dos demais. Ou seja: **LD significa que pelo menos um vetor é combinação linear dos outros** — ele pode ser removido sem diminuir o espaço gerado. Geometricamente, $2$ vetores são LD quando são **paralelos** (mesma reta); $3$ vetores em $\mathbb R^3$ são LD quando estão no **mesmo plano**.`,
        },
        {
          type: "recipe",
          title: "Como decidir rápido se um conjunto é LI ou LD",
          steps: [
            r`**Testes instantâneos:** se o conjunto contém $\vec0$, é **LD**. Se há mais vetores do que coordenadas (mais de $n$ vetores em $\mathbb R^n$, como $4$ vetores em $\mathbb R^3$), é **sempre LD**.`,
            r`**Apenas $2$ vetores:** são LD se e somente se um for múltiplo escalar do outro ($\vec v_2=k\vec v_1$).`,
            r`**$n$ vetores em $\mathbb R^n$ (matriz quadrada):** monte a matriz com os vetores e calcule o determinante: LI $\iff\det\ne 0$.`,
            r`**Caso geral ($k$ vetores em $\mathbb R^n$):** coloque os vetores como colunas e escalone: LI $\iff$ toda coluna tem pivô (posto $=k$).`,
          ],
        },
        {
          type: "compare",
          title: "Linearmente Independente (LI) vs. Linearmente Dependente (LD)",
          left: {
            label: "LI (sem redundância)",
            tone: "good",
            items: [
              r`Nenhum vetor é combinação dos outros.`,
              r`$a_1\vec v_1+\dots+a_k\vec v_k=\vec0$ só admite $a_1=\dots=a_k=0$.`,
              r`Toda coluna da matriz tem pivô (nenhuma variável livre).`,
              r`Se a matriz for quadrada ($n$ vetores em $\mathbb R^n$): $\det\ne 0$.`,
            ],
          },
          right: {
            label: "LD (há vetor redundante)",
            tone: "bad",
            items: [
              r`Pelo menos um vetor pode ser escrito usando os outros.`,
              r`Existe solução não trivial para $a_1\vec v_1+\dots+a_k\vec v_k=\vec0$.`,
              r`Sobra coluna sem pivô no escalonamento.`,
              r`Se a matriz for quadrada: $\det=0$. Sempre vale se houver $\vec0$ ou $k>n$ em $\mathbb R^n$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Testando LI/LD pelo determinante",
          open: true,
          statement: r`O conjunto $\{(1,2,3),(4,5,6),(7,8,9)\}$ em $\mathbb R^3$ é LI ou LD? Se for LD, encontre uma relação entre os vetores.`,
          understand: r`Como temos $3$ vetores em $\mathbb R^3$, a matriz formada por eles é quadrada $3\times 3$. Podemos usar o determinante para decidir rápido se é LI ou LD.`,
          steps: [
            r`**Monte a matriz com os vetores nas colunas e calcule o determinante:** $$\det${m([1, 4, 7], [2, 5, 8], [3, 6, 9])}=1(45-48)-4(18-24)+7(12-15)=-3+24-21=0.$$`,
            r`**Interprete $\det=0$:** como o determinante zerou, o conjunto é **LD** (um vetor é combinação dos outros dois).`,
            r`**Ache a relação de dependência:** observe que cada coordenada aumenta em progressão aritmética ($1,4,7$; $2,5,8$; $3,6,9$). Fazendo o do meio vezes $2$ menos o primeiro: $$2(4,5,6)-(1,2,3)=(8-1,\ 10-2,\ 12-3)=(7,8,9).$$ Ou seja, $(1,2,3)-2(4,5,6)+(7,8,9)=\vec0$.`,
          ],
          answer: r`LD, com a relação $(7,8,9)=2(4,5,6)-(1,2,3)$`,
          takeaway: r`Não basta testar se nenhum vetor é múltiplo de outro em pares! Aqui nenhum par é paralelo, mas os três juntos são coplanares (LD).`,
        },
        {
          type: "warning",
          text: r`Só existe determinante para matriz **quadrada** ($n$ vetores em $\mathbb R^n$). Se você tiver $3$ vetores em $\mathbb R^4$, ou $4$ vetores em $\mathbb R^3$, **não** tente calcular determinante — use escalonamento ou o critério da dimensão ($k>n\implies$ LD).`,
        },
        {
          type: "checkpoint",
          question: r`Sem fazer nenhuma conta, o conjunto $\{(1,2,3),\ (0,-1,4),\ (5,5,5),\ (2,0,1)\}$ em $\mathbb R^3$ é:`,
          options: [
            {
              label: r`LI, porque nenhum vetor é múltiplo direto de outro`,
              feedback: r`Cuidado! A partir de $3$ vetores, independência linear não é olhar só pares. Além disso, em $\mathbb R^3$ não cabe um conjunto LI com $4$ vetores.`,
            },
            {
              label: r`LD, porque há mais vetores ($4$) do que coordenadas ($3$)`,
              correct: true,
              feedback: r`Perfeito! A matriz com os vetores como colunas é $3\times 4$: ela tem no máximo $3$ pivôs para $4$ colunas, então pelo menos uma coluna fica sem pivô (variável livre) e gera uma combinação não trivial igual a $\vec0$.`,
            },
            {
              label: r`Impossível saber sem calcular o determinante`,
              feedback: r`Primeiro, uma matriz $3\times 4$ não é quadrada, então nem tem determinante! Segundo, qualquer conjunto com mais de $n$ vetores em $\mathbb R^n$ é automaticamente LD.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(
        r`Calcule $(1,0,2,-1)+(2,1,0,3)$.`,
        r`Coordenada a coordenada.`,
        [r`$(1+2,\ 0+1,\ 2+0,\ -1+3)$.`],
        r`$(3,1,2,2)$`,
      ),
      ex(r`Calcule $\|(1,1,1,1)\|$.`, r`Raiz da soma dos quadrados.`, [r`$\sqrt4$.`], r`$2$`),
      ex(
        r`$(4,6)=2(1,1)+2(1,2)$?`,
        r`Faça a conta.`,
        [r`$2(1,1)+2(1,2)=(2+2,\ 2+4)=(4,6)$.`],
        r`Sim`,
      ),
      ex(
        r`$\{(1,2),(2,4)\}$ é LI?`,
        r`São paralelos?`,
        [r`$(2,4)=2(1,2)$.`],
        r`Não, é LD`,
      ),
      ex(
        r`$\{(1,0,0),(0,1,0)\}$ é LI?`,
        r`$a(1,0,0)+b(0,1,0)=(a,b,0)$.`,
        [r`$(a,b,0)=0\Rightarrow a=b=0$.`],
        r`Sim`,
      ),
    ],
    [
      ex(
        r`Escreva $(3,5,7)$ como combinação de $(1,1,1)$ e $(0,1,2)$.`,
        r`Resolva o sistema e confira a terceira coordenada.`,
        [r`$a=3$, $b=2$, e $3+4=7$ ✓.`],
        r`$3(1,1,1)+2(0,1,2)$`,
      ),
      ex(
        r`$\{(1,1,0),(0,1,1),(1,0,1)\}$ é LI?`,
        r`Determinante da matriz com esses vetores.`,
        [r`$\det${m([1, 0, 1], [1, 1, 0], [0, 1, 1])}=1(1-0)-0+1(1-0)=2\ne0$.`],
        r`Sim`,
      ),
      ex(
        r`$\{(1,2,3),(4,5,6),(7,8,9)\}$ é LI? Se for LD, ache uma relação.`,
        r`Calcule o determinante; depois procure $\vec v_3=a\vec v_1+b\vec v_2$.`,
        [r`$\det=0$: LD.`, r`$(7,8,9)=2(4,5,6)-(1,2,3)$.`],
        r`LD: $(7,8,9)=2(4,5,6)-(1,2,3)$`,
      ),
      ex(
        r`Em $\mathbb R^4$, $\{(1,0,1,0),(0,1,0,1),(1,1,1,1)\}$ é LI?`,
        r`Some os dois primeiros.`,
        [r`$(1,0,1,0)+(0,1,0,1)=(1,1,1,1)$.`],
        r`LD`,
      ),
      ex(
        r`Por que $4$ vetores em $\mathbb R^3$ são sempre LD?`,
        r`Quantos pivôs cabem numa matriz $3\times4$?`,
        [r`A matriz com os vetores como colunas tem no máximo $3$ pivôs, então alguma coluna fica sem pivô (variável livre).`],
        r`Há no máximo $3$ pivôs para $4$ colunas`,
      ),
    ],
    [
      ex(
        r`Para quais $k$ o conjunto $\{(1,k,1),(1,1,k),(k,1,1)\}$ é LD? (O determinante vale $-(k-1)^2(k+2)$.)`,
        r`LD quando o determinante zera.`,
        [r`$(k-1)^2(k+2)=0$.`],
        r`$k=1$ ou $k=-2$`,
      ),
      ex(
        r`Em $\mathbb R^4$, $(1,1,1,1)$ e $(1,-1,1,-1)$ são perpendiculares?`,
        r`Produto escalar.`,
        [r`$1-1+1-1=0$.`],
        r`Sim`,
      ),
      ex(
        r`$\{\vec u,\vec v\}$ é LI e $\vec w=\vec u+\vec v$. $\{\vec u,\vec v,\vec w\}$ é LI?`,
        r`Procure uma combinação não trivial que dê zero.`,
        [r`$\vec u+\vec v-\vec w=\vec0$.`],
        r`Não, é LD`,
      ),
      ex(
        r`$\{\vec u,\vec v,\vec w\}$ é LI. Mostre que $\{\vec u+\vec v,\ \vec v+\vec w,\ \vec u+\vec w\}$ também é.`,
        r`Escreva $a(\vec u+\vec v)+b(\vec v+\vec w)+c(\vec u+\vec w)=\vec0$ e agrupe.`,
        [
          r`$(a+c)\vec u+(a+b)\vec v+(b+c)\vec w=\vec0$, então $a+c=a+b=b+c=0$.`,
          r`Daí $b=c$, $a=-c$ e $b+c=2c=0$: tudo zero.`,
        ],
        r`É LI`,
      ),
      ex(
        r`$(2,3,5)$ é combinação de $(1,1,2)$ e $(1,2,3)$?`,
        r`Resolva com as duas primeiras coordenadas e teste a terceira.`,
        [r`$a+b=2$, $a+2b=3\Rightarrow b=1$, $a=1$.`, r`Terceira: $2+3=5$ ✓.`],
        r`Sim: $(1,1,2)+(1,2,3)$`,
      ),
    ],
    [
      ex(
        r`Para quais $a,b$ o vetor $(a,b,1)$ pertence a $\operatorname{span}\{(1,0,1),(0,1,1)\}$?`,
        r`$s(1,0,1)+t(0,1,1)=(s,t,s+t)$.`,
        [r`$s=a$, $t=b$, e $s+t=1$.`],
        r`Quando $a+b=1$`,
      ),
      ex(
        r`Mostre que todo conjunto que contém o vetor zero é LD.`,
        r`Dê peso $1$ ao vetor zero.`,
        [r`$1\cdot\vec0+0\cdot\vec v_2+\dots=\vec0$ é uma combinação não trivial.`],
        r`É sempre LD`,
      ),
      ex(
        r`Mostre que $\{\vec u-\vec v,\ \vec v-\vec w,\ \vec w-\vec u\}$ é sempre LD.`,
        r`Some os três.`,
        [r`$(\vec u-\vec v)+(\vec v-\vec w)+(\vec w-\vec u)=\vec0$, com pesos $1,1,1$.`],
        r`É sempre LD`,
      ),
      ex(
        r`Qual o maior valor de $x+2y+2z$ quando $x^2+y^2+z^2=1$?`,
        r`É $(1,2,2)\cdot(x,y,z)$: use $|\vec u\cdot\vec v|\le\|\vec u\|\|\vec v\|$ (Cauchy–Schwarz).`,
        [
          r`$(1,2,2)\cdot(x,y,z)\le\|(1,2,2)\|\cdot1=3$.`,
          r`A igualdade vale quando $(x,y,z)$ aponta como $(1,2,2)$: $\frac13(1,2,2)$.`,
        ],
        r`$3$, em $\left(\frac13,\frac23,\frac23\right)$`,
      ),
      ex(
        r`Os polinômios $1+x$, $1-x$ e $x^2$ são LI?`,
        r`Use as coordenadas (termo constante, coeficiente de $x$, de $x^2$).`,
        [
          r`Coordenadas: $(1,1,0)$, $(1,-1,0)$, $(0,0,1)$.`,
          r`$\det${m([1, 1, 0], [1, -1, 0], [0, 0, 1])}=-2\ne0$.`,
        ],
        r`Sim, são LI`,
      ),
    ],
  ],
  moreTopics: [],
};
