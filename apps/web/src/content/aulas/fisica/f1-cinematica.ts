import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f1Vetores: Lesson = {
  slug: "vetores",
  title: "Vetores",
  summary: "Grandezas escalares e vetoriais, componentes, soma, produto escalar e produto vetorial.",
  goals: [
    "Distinguir grandezas escalares e vetoriais",
    "Decompor vetores em componentes e somá-los",
    "Calcular produto escalar e ângulo entre vetores",
    "Calcular produto vetorial e usar a regra da mão direita",
  ],
  sections: [
    {
      id: "por-que",
      title: "Por que a física precisa de vetores",
      blocks: [
        {
          type: "text",
          text: r`Se alguém diz "andei $5$ km", você não sabe onde a pessoa foi parar. Falta dizer **para onde**. Grandezas assim, que precisam de **módulo, direção e sentido**, são **vetores**: deslocamento, velocidade, aceleração, força. Já massa, tempo, temperatura e energia ficam completas só com um número e uma unidade: são **escalares**.`,
        },
        {
          type: "text",
          text: r`Isso muda a conta: $3$ kg $+$ $4$ kg são sempre $7$ kg, mas $3$ N $+$ $4$ N pode dar qualquer coisa entre $1$ N e $7$ N, dependendo do ângulo entre as forças. Boa parte dos erros de Física 1 vem de somar vetores como se fossem números.`,
        },
      ],
    },
    {
      id: "componentes",
      title: "Componentes: transformar seta em números",
      blocks: [
        {
          type: "text",
          text: r`Trabalhar com setas e ângulos é chato. O truque é "projetar a sombra" do vetor em cada eixo: são as **componentes**. Um vetor de módulo $A$ fazendo ângulo $\theta$ com o eixo $x$ tem sombra $A\cos\theta$ no eixo $x$ e $A\sin\theta$ no eixo $y$. Daí em diante, cada eixo é uma conta comum de números.`,
        },
        {
          type: "formula",
          title: "Componentes e módulo",
          text: r`$$\vec A=A_x\hat i+A_y\hat j+A_z\hat k,\qquad A_x=A\cos\theta,\ A_y=A\sin\theta,\qquad |\vec A|=\sqrt{A_x^2+A_y^2+A_z^2}$$ No plano, a direção é $\theta=\arctan\frac{A_y}{A_x}$.`,
        },
        {
          type: "text",
          text: r`$\hat i$, $\hat j$, $\hat k$ são os **vetores unitários** (módulo $1$) nas direções $x$, $y$, $z$. Escrever $\vec A=3\hat i+4\hat j$ é só dizer "$3$ para a direita e $4$ para cima".`,
        },
        {
          type: "formula",
          title: "Soma de vetores",
          text: r`$$\vec A+\vec B=(A_x+B_x)\hat i+(A_y+B_y)\hat j+(A_z+B_z)\hat k$$ Graficamente: coloque a cauda de $\vec B$ na ponta de $\vec A$; a soma vai da cauda de $\vec A$ à ponta de $\vec B$.`,
        },
        {
          type: "warning",
          text: r`**Cuidado com o quadrante:** a calculadora devolve $\arctan$ só entre $-90°$ e $90°$. Se $A_x<0$, o vetor aponta para a esquerda e você precisa somar $180°$. Faça sempre um rascunho do vetor antes de confiar no ângulo.`,
        },
        {
          type: "warning",
          text: r`**Seno ou cosseno?** Não decore "$x$ é cosseno". O cosseno vai na componente **adjacente** ao ângulo dado. Se o ângulo é medido a partir do eixo $y$, os papéis se invertem.`,
        },
      ],
    },
    {
      id: "produtos",
      title: "Os dois produtos: escalar e vetorial",
      blocks: [
        {
          type: "text",
          text: r`Existem duas formas de "multiplicar" vetores, e cada uma responde a uma pergunta diferente. O **produto escalar** mede **o quanto um vetor aponta na direção do outro** e dá um número (aparece em trabalho, $W=\vec F\cdot\vec d$). O **produto vetorial** mede **o quanto eles "giram" um em relação ao outro** e dá um vetor perpendicular aos dois (aparece em torque e força magnética).`,
        },
        {
          type: "formula",
          title: "Produto escalar",
          text: r`$$\vec A\cdot\vec B=AB\cos\phi=A_xB_x+A_yB_y+A_zB_z$$ É máximo com vetores paralelos, zero com vetores perpendiculares e negativo quando o ângulo passa de $90°$. Serve para achar ângulos: $\cos\phi=\frac{\vec A\cdot\vec B}{AB}$.`,
        },
        {
          type: "formula",
          title: "Produto vetorial",
          text: r`$$|\vec A\times\vec B|=AB\sin\phi,\qquad \vec A\times\vec B=\begin{vmatrix}\hat i&\hat j&\hat k\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}$$ É zero com vetores paralelos e máximo com perpendiculares. O módulo é a **área do paralelogramo** formado por eles.`,
        },
        {
          type: "list",
          items: [
            r`**Regra da mão direita:** dedos apontando para $\vec A$, curve-os em direção a $\vec B$; o polegar dá o sentido de $\vec A\times\vec B$.`,
            r`**Ciclo:** $\hat i\times\hat j=\hat k$, $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$. Na ordem contrária, troca o sinal.`,
            r`**A ordem importa:** $\vec B\times\vec A=-\vec A\times\vec B$. E $\hat i\times\hat i=\vec 0$.`,
          ],
        },
        {
          type: "example",
          statement: r`$\vec A=3\hat i+4\hat j$ e $\vec B=4\hat i-3\hat j$. Calcule $\vec A\cdot\vec B$ e $\vec A\times\vec B$.`,
          steps: [
            r`**Escalar:** multiplique componente com componente e some: $3\cdot4+4\cdot(-3)=12-12=0$. Logo os vetores são perpendiculares.`,
            r`**Vetorial:** os dois estão no plano $xy$, então o resultado só tem $\hat k$: $(A_xB_y-A_yB_x)\hat k=(3\cdot(-3)-4\cdot4)\hat k=-25\hat k$.`,
            r`**Confere:** $|\vec A\times\vec B|=AB\sin90°=5\cdot5=25$. ✓`,
          ],
          answer: r`$\vec A\cdot\vec B=0$ e $\vec A\times\vec B=-25\hat k$`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Módulo de $\vec A=6\hat i+8\hat j$.`, r`As componentes são os catetos; o módulo, a hipotenusa.`, [r`$|\vec A|=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}$.`], r`$10$`, {
        pitfalls: [r`Somar $6+8=14$. Componentes perpendiculares se combinam por Pitágoras.`],
        takeaway: r`$|\vec A|=\sqrt{A_x^2+A_y^2+A_z^2}$.`,
      }),
      exm(r`Componentes de um vetor de módulo $10$ a $30°$ do eixo $x$.`, r`Adjacente ao ângulo: cosseno; oposto: seno.`, [r`O ângulo está colado ao eixo $x$: $A_x=10\cos30°=10\cdot0{,}866\approx8{,}66$.`, r`$A_y=10\sin30°=10\cdot0{,}5=5$.`, r`Confira: $\sqrt{8{,}66^2+5^2}\approx10$. ✓`], r`$A_x\approx8{,}66$ e $A_y=5$`, {
        takeaway: r`Componente $=$ módulo $\times$ (cosseno do ângulo com aquele eixo).`,
      }),
      exm(r`$\vec A=2\hat i+\hat j$, $\vec B=\hat i-3\hat j$. Calcule $\vec A+\vec B$.`, r`Some $\hat i$ com $\hat i$ e $\hat j$ com $\hat j$.`, [r`$x$: $2+1=3$. $y$: $1+(-3)=-2$.`], r`$3\hat i-2\hat j$`, {
        takeaway: r`Soma de vetores é soma componente a componente.`,
      }),
      exm(r`Velocidade, massa, força e tempo: quais são vetores?`, r`Pergunte: "faz sentido dizer para onde?"`, [r`Velocidade: "$10$ m/s para o norte" faz sentido. Força: "$5$ N para cima" também. São vetores.`, r`Massa e tempo não têm direção: escalares.`], r`Velocidade e força`, {
        takeaway: r`Se a grandeza precisa de "para onde", é vetor.`,
      }),
      exm(r`Quanto vale $\hat i\times\hat j$?`, r`Regra da mão direita, ou o ciclo $i\to j\to k$.`, [r`Na ordem do ciclo $\hat i\to\hat j\to\hat k$, o produto de dois seguidos dá o próximo, com sinal $+$.`], r`$\hat k$`, {
        pitfalls: [r`Trocar a ordem: $\hat j\times\hat i=-\hat k$.`],
        takeaway: r`$\hat i\times\hat j=\hat k$, $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$.`,
      }),
    ],
    [
      exm(r`Ângulo entre $\vec A=\hat i+\hat j$ e $\vec B=\hat i$.`, r`$\cos\phi=\frac{\vec A\cdot\vec B}{AB}$.`, [r`$\vec A\cdot\vec B=1\cdot1+1\cdot0=1$.`, r`$A=\sqrt2$, $B=1$: $\cos\phi=\frac{1}{\sqrt2}$, então $\phi=45°$.`], r`$45°$`, {
        takeaway: r`Ângulo entre vetores: produto escalar dividido pelo produto dos módulos.`,
      }),
      exm(r`Direção de $\vec A=-3\hat i+3\hat j$.`, r`Desenhe: $x$ negativo, $y$ positivo. Segundo quadrante.`, [r`$\arctan\frac{3}{-3}=\arctan(-1)$: a calculadora dá $-45°$, que está no 4º quadrante. Errado!`, r`O vetor está no 2º quadrante: some $180°$: $-45°+180°=135°$.`], r`$135°$ com o eixo $x$`, {
        pitfalls: [r`Aceitar o $-45°$ da calculadora sem desenhar o vetor.`],
        takeaway: r`Se $A_x<0$, some $180°$ ao $\arctan$.`,
      }),
      exm(r`$\vec A=2\hat i+3\hat j-\hat k$, $\vec B=\hat i-\hat j+2\hat k$. Calcule $\vec A\cdot\vec B$.`, r`Multiplique componente a componente e some.`, [r`$2\cdot1+3\cdot(-1)+(-1)\cdot2=2-3-2=-3$.`, r`Negativo: o ângulo entre eles passa de $90°$.`], r`$-3$`, {
        takeaway: r`O sinal do produto escalar diz se o ângulo é agudo ($+$), reto ($0$) ou obtuso ($-$).`,
      }),
      exm(r`Uma pessoa anda $3$ km para leste e $4$ km para norte. Deslocamento?`, r`Deslocamento é vetor: dê módulo e direção.`, [r`Leste $=\hat i$, norte $=\hat j$: $\vec d=3\hat i+4\hat j$ km.`, r`Módulo: $\sqrt{9+16}=5$ km.`, r`Direção: $\arctan\frac43\approx53{,}1°$ a partir do leste, rumo ao norte.`], r`$5$ km a $53{,}1°$ ao norte do leste`, {
        pitfalls: [r`Responder $7$ km: isso é a distância percorrida, não o deslocamento.`],
        takeaway: r`Resposta vetorial completa: módulo **e** direção.`,
      }),
      exm(r`Para que valor de $a$ os vetores $a\hat i+2\hat j$ e $4\hat i-6\hat j$ são perpendiculares?`, r`Perpendiculares $\iff$ produto escalar zero.`, [r`$a\cdot4+2\cdot(-6)=4a-12$.`, r`$4a-12=0\Rightarrow a=3$.`], r`$a=3$`, {
        takeaway: r`"Perpendicular" em prova quase sempre vira "produto escalar $=0$".`,
      }),
    ],
    [
      exm(r`Calcule $(2\hat i+\hat j)\times(\hat i+3\hat k)$.`, r`Monte o determinante com $\hat i,\hat j,\hat k$ na 1ª linha.`, [r`Linhas: $(\hat i,\hat j,\hat k)$, $(2,1,0)$, $(1,0,3)$.`, r`$\hat i(1\cdot3-0\cdot0)-\hat j(2\cdot3-0\cdot1)+\hat k(2\cdot0-1\cdot1)$.`, r`$=3\hat i-6\hat j-\hat k$.`], r`$3\hat i-6\hat j-\hat k$`, {
        understand: r`Componentes que faltam valem zero: $2\hat i+\hat j$ é $(2,1,0)$ e $\hat i+3\hat k$ é $(1,0,3)$.`,
        pitfalls: [r`Esquecer o sinal de menos no termo do $\hat j$.`],
        takeaway: r`Determinante: $+\hat i$, $-\hat j$, $+\hat k$. Confira: o resultado tem produto escalar zero com os dois vetores.`,
      }),
      exm(r`Área do paralelogramo formado por $\vec A=3\hat i$ e $\vec B=2\hat i+4\hat j$.`, r`Área $=|\vec A\times\vec B|$.`, [r`No plano: $\vec A\times\vec B=(A_xB_y-A_yB_x)\hat k=(3\cdot4-0\cdot2)\hat k=12\hat k$.`, r`Área $=12$. (Faz sentido: base $3$, altura $4$.)`], r`$12$`, {
        takeaway: r`Módulo do produto vetorial $=$ área do paralelogramo; metade dele, a do triângulo.`,
      }),
      exm(r`Três forças: $10$ N a $0°$, $10$ N a $90°$ e $F$. Qual $F$ equilibra as outras?`, r`Equilíbrio: soma das três $=\vec 0$.`, [r`As duas conhecidas: $10\hat i+10\hat j$.`, r`$\vec F=-(10\hat i+10\hat j)$, módulo $\sqrt{200}\approx14{,}1$ N.`, r`Aponta para o 3º quadrante: $45°+180°=225°$.`], r`$14{,}1$ N a $225°$`, {
        takeaway: r`A força que equilibra é a resultante das outras com o sinal trocado.`,
      }),
      exm(r`Componente de $\vec A=4\hat i+3\hat j$ na direção de $\hat u=\frac{\hat i+\hat j}{\sqrt2}$.`, r`Projeção numa direção unitária: $\vec A\cdot\hat u$.`, [r`$\vec A\cdot\hat u=\frac{4\cdot1+3\cdot1}{\sqrt2}=\frac{7}{\sqrt2}\approx4{,}95$.`], r`$\approx4{,}95$`, {
        pitfalls: [r`Usar $\hat i+\hat j$ sem dividir por $\sqrt2$: a direção precisa ser **unitária**.`],
        takeaway: r`Componente de $\vec A$ numa direção $=\vec A\cdot\hat u$, com $|\hat u|=1$.`,
      }),
      exm(r`$|\vec A|=5$, $|\vec B|=3$, $\phi=60°$. Calcule $|\vec A+\vec B|$.`, r`$|\vec A+\vec B|^2=A^2+B^2+2AB\cos\phi$.`, [r`$(\vec A+\vec B)\cdot(\vec A+\vec B)=A^2+B^2+2\vec A\cdot\vec B$.`, r`$25+9+2\cdot5\cdot3\cdot\frac12=49$, logo $|\vec A+\vec B|=7$.`], r`$7$`, {
        pitfalls: [r`Usar $-2AB\cos\phi$ (essa é a lei dos cossenos para a **diferença**, ou com o ângulo interno do triângulo).`],
        takeaway: r`Módulo da soma: $\sqrt{A^2+B^2+2AB\cos\phi}$, com $\phi$ o ângulo entre os vetores.`,
      }),
    ],
    [
      exm(r`Mostre que $|\vec A\times\vec B|^2+(\vec A\cdot\vec B)^2=A^2B^2$.`, r`Use as fórmulas com seno e cosseno.`, [r`$|\vec A\times\vec B|^2=A^2B^2\sin^2\phi$ e $(\vec A\cdot\vec B)^2=A^2B^2\cos^2\phi$.`, r`Somando: $A^2B^2(\sin^2\phi+\cos^2\phi)=A^2B^2$.`], r`Identidade verificada`, {
        takeaway: r`Escalar e vetorial são as "partes cosseno e seno" da relação entre dois vetores.`,
      }),
      exm(r`Volume do paralelepípedo de arestas $\hat i$, $\hat i+\hat j$ e $\hat i+\hat j+\hat k$.`, r`Produto misto: $|\vec A\cdot(\vec B\times\vec C)|$.`, [r`$\vec B\times\vec C=(1,1,0)\times(1,1,1)=\hat i(1-0)-\hat j(1-0)+\hat k(1-1)=\hat i-\hat j$.`, r`$\vec A\cdot(\hat i-\hat j)=1$.`], r`$1$`, {
        takeaway: r`Volume $=|\vec A\cdot(\vec B\times\vec C)|$: área da base (vetorial) vezes altura (escalar).`,
      }),
      exm(r`Um avião voa a $200$ km/h para o norte com vento de $50$ km/h para leste. Velocidade em relação ao solo?`, r`Velocidade em relação ao solo $=$ do avião em relação ao ar $+$ do vento.`, [r`$\vec v=50\hat i+200\hat j$ km/h (leste $=\hat i$).`, r`Módulo: $\sqrt{200^2+50^2}\approx206$ km/h.`, r`Desvio: $\arctan\frac{50}{200}\approx14°$, medido a partir do norte.`], r`$\approx206$ km/h, $14°$ a leste do norte`, {
        takeaway: r`Velocidades relativas se somam como vetores.`,
      }),
      exm(r`Ache um vetor unitário perpendicular a $\hat i+\hat j$ e $\hat j+\hat k$.`, r`O produto vetorial é perpendicular aos dois; depois divida pelo módulo.`, [r`$(1,1,0)\times(0,1,1)=\hat i(1-0)-\hat j(1-0)+\hat k(1-0)=\hat i-\hat j+\hat k$.`, r`Módulo $\sqrt3$; divida.`], r`$\frac{1}{\sqrt3}(\hat i-\hat j+\hat k)$`, {
        takeaway: r`Perpendicular a dois vetores: produto vetorial. Unitário: divida pelo módulo. (O oposto também serve.)`,
      }),
      exm(r`Se $\vec A\cdot\vec B=|\vec A\times\vec B|$, qual o ângulo entre eles?`, r`$AB\cos\phi=AB\sin\phi$.`, [r`Cancele $AB$: $\cos\phi=\sin\phi\Rightarrow\tan\phi=1$.`, r`Entre $0°$ e $180°$: $\phi=45°$.`], r`$45°$`, {
        takeaway: r`Troque os produtos pelas formas com $\cos$ e $\sin$ e compare.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Velocidade: Lesson = {
  slug: "velocidade-e-aceleracao",
  title: "Velocidade e Aceleração",
  summary: "Posição, deslocamento, velocidade média e instantânea, aceleração e leitura de gráficos.",
  goals: [
    "Diferenciar deslocamento e distância percorrida",
    "Calcular velocidades e acelerações médias e instantâneas",
    "Derivar e integrar a posição no tempo",
    "Ler gráficos de posição e velocidade",
  ],
  sections: [
    {
      id: "posicao",
      title: "Posição, deslocamento e distância",
      blocks: [
        {
          type: "text",
          text: r`Tudo começa escolhendo uma **origem** e um sentido positivo numa reta. A posição $x$ diz onde o corpo está em relação à origem (pode ser negativa). O **deslocamento** $\Delta x=x_f-x_i$ só compara onde terminou com onde começou. A **distância percorrida** soma todo o caminho, com idas e voltas, e nunca é negativa.`,
        },
        {
          type: "warning",
          text: r`**Exemplo que confunde:** quem dá uma volta completa numa pista de $400$ m percorre $400$ m, mas tem deslocamento **zero**. Por isso a velocidade média dessa volta é zero, enquanto a **rapidez média** (distância/tempo) não é.`,
        },
      ],
    },
    {
      id: "definicoes",
      title: "Velocidade e aceleração: médias e instantâneas",
      blocks: [
        {
          type: "formula",
          title: "As quatro definições",
          text: r`$$v_m=\frac{\Delta x}{\Delta t},\quad v=\frac{dx}{dt},\quad a_m=\frac{\Delta v}{\Delta t},\quad a=\frac{dv}{dt}=\frac{d^2x}{dt^2}$$`,
        },
        {
          type: "text",
          text: r`A **média** olha só o começo e o fim do intervalo. A **instantânea** é o que o velocímetro mostra num instante: é a média num intervalo tão curto que vira derivada. Na prática: se te dão $x(t)$, **derive** para achar $v(t)$; derive de novo para $a(t)$.`,
        },
        {
          type: "text",
          text: r`**Acelerar ou frear?** Não é o sinal de $a$ sozinho que decide. Se $v$ e $a$ têm o **mesmo sinal**, o módulo da velocidade aumenta (acelera). Com **sinais opostos**, diminui (freia). Um carro andando para trás ($v<0$) com $a<0$ está ficando mais rápido.`,
        },
        {
          type: "warning",
          text: r`**Velocidade média não é a média das velocidades.** Ir a $30$ km/h e voltar a $60$ km/h não dá $45$ km/h de média: você passa mais **tempo** no trecho lento. Sempre calcule distância total sobre tempo total.`,
        },
      ],
    },
    {
      id: "graficos",
      title: "Lendo gráficos (e o caminho de volta: integrar)",
      blocks: [
        {
          type: "list",
          items: [
            r`**Gráfico $x(t)$:** a velocidade é a **inclinação** da reta tangente. Reta inclinada: velocidade constante. Curva: velocidade mudando. Ponto de máximo ou mínimo: $v=0$ (o corpo vira).`,
            r`**Gráfico $v(t)$:** a aceleração é a inclinação, e o **deslocamento é a área** entre a curva e o eixo $t$ (área abaixo do eixo conta negativa).`,
            r`**Caminho inverso:** de $a$ para $v$ e de $v$ para $x$, **integre**: $v(t)=v_0+\int_0^ta\,dt$ e $x(t)=x_0+\int_0^tv\,dt$. A constante de integração vem da condição inicial.`,
          ],
        },
        {
          type: "example",
          statement: r`$x(t)=2t^3-6t$ (SI). Ache $v$ e $a$ em $t=2$ s e quando o corpo para.`,
          steps: [
            r`**Velocidade:** derive a posição: $v=6t^2-6$. Em $t=2$: $v=24-6=18$ m/s.`,
            r`**Aceleração:** derive de novo: $a=12t$. Em $t=2$: $a=24$ m/s².`,
            r`**Parar** significa $v=0$: $6t^2=6\Rightarrow t=1$ s (o $t=-1$ não serve).`,
          ],
          answer: r`$v=18$ m/s, $a=24$ m/s² e para em $t=1$ s`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Um carro anda $120$ km em $1{,}5$ h. Velocidade média?`, r`$v_m=\Delta x/\Delta t$.`, [r`$v_m=\frac{120}{1{,}5}=80$ km/h.`], r`$80$ km/h`, {
        takeaway: r`Velocidade média: deslocamento total sobre tempo total.`,
      }),
      exm(r`Converta $72$ km/h para m/s.`, r`$1$ km/h $=\frac{1000\text{ m}}{3600\text{ s}}=\frac{1}{3{,}6}$ m/s.`, [r`$\frac{72}{3{,}6}=20$ m/s.`], r`$20$ m/s`, {
        takeaway: r`km/h $\to$ m/s: divida por $3{,}6$. m/s $\to$ km/h: multiplique.`,
      }),
      exm(r`Velocidade passa de $10$ para $30$ m/s em $4$ s. Aceleração média?`, r`$a_m=\Delta v/\Delta t$.`, [r`$\Delta v=30-10=20$ m/s; $a_m=\frac{20}{4}=5$ m/s².`, r`Leia: a velocidade aumenta $5$ m/s a cada segundo.`], r`$5$ m/s²`, {
        takeaway: r`Aceleração é quanto a velocidade muda por segundo.`,
      }),
      exm(r`Um corredor dá uma volta numa pista de $400$ m e volta ao início. Deslocamento e distância?`, r`Compare início e fim; depois some o caminho.`, [r`Termina onde começou: $\Delta x=0$.`, r`O caminho todo mede $400$ m.`], r`Deslocamento $0$ e distância $400$ m`, {
        takeaway: r`Deslocamento só liga início e fim; distância soma tudo.`,
      }),
      exm(r`$x=5+3t$ (SI). Velocidade?`, r`Derive $x$ em relação a $t$.`, [r`$v=\frac{dx}{dt}=3$ m/s, constante (o $5$ é só a posição inicial).`], r`$3$ m/s`, {
        takeaway: r`Em $x=x_0+vt$, o número que multiplica $t$ é a velocidade.`,
      }),
    ],
    [
      exm(r`$x=4t^2-2t$. Velocidade em $t=3$ s.`, r`Derive: $v=8t-2$.`, [r`$v(t)=8t-2$.`, r`$v(3)=24-2=22$ m/s.`], r`$22$ m/s`, {
        pitfalls: [r`Calcular $x(3)/3$: isso é velocidade **média** de $0$ a $3$ s, não instantânea.`],
        takeaway: r`"Velocidade em $t=\dots$" pede a instantânea: derive e substitua.`,
      }),
      exm(r`Vai $60$ km a $30$ km/h e volta $60$ km a $60$ km/h. Rapidez média?`, r`Ache o tempo de cada trecho.`, [r`Ida: $\frac{60}{30}=2$ h. Volta: $\frac{60}{60}=1$ h. Total: $3$ h.`, r`Distância total $120$ km: $\frac{120}{3}=40$ km/h.`], r`$40$ km/h`, {
        pitfalls: [r`Fazer $\frac{30+60}{2}=45$. O trecho lento dura mais, então pesa mais.`],
        takeaway: r`Distâncias iguais com velocidades diferentes: nunca faça a média simples.`,
      }),
      exm(r`$v(t)=3t^2$ e $x(0)=2$. Ache $x(2)$.`, r`Integre $v$ e use $x(0)$.`, [r`$x(t)=\int3t^2dt=t^3+C$.`, r`$x(0)=2\Rightarrow C=2$: $x=t^3+2$.`, r`$x(2)=8+2=10$ m.`], r`$10$ m`, {
        pitfalls: [r`Esquecer a posição inicial (a constante $C$).`],
        takeaway: r`Integrar devolve uma constante: ela é a condição inicial.`,
      }),
      exm(r`Gráfico $v(t)$: $10$ m/s constante por $5$ s. Deslocamento?`, r`Área sob $v(t)$.`, [r`Retângulo de altura $10$ e base $5$: $50$ m.`], r`$50$ m`, {
        takeaway: r`Área do gráfico $v\times t$ $=$ deslocamento.`,
      }),
      exm(r`$v=12-4t$. Quando inverte o sentido?`, r`Inverter o sentido: $v$ passa por zero e troca de sinal.`, [r`$12-4t=0\Rightarrow t=3$ s.`, r`Antes, $v>0$; depois, $v<0$: inverteu.`], r`$t=3$ s`, {
        takeaway: r`Inversão de sentido $\iff v=0$ com troca de sinal.`,
      }),
    ],
    [
      exm(r`$x=t^3-6t^2+9t$. Em que instantes a velocidade é zero?`, r`$v=3t^2-12t+9$.`, [r`$v=\frac{dx}{dt}=3t^2-12t+9$.`, r`$3(t^2-4t+3)=0\Rightarrow(t-1)(t-3)=0$.`], r`$t=1$ s e $t=3$ s`, {
        takeaway: r`Paradas: zeros de $v(t)$. Em polinômio, fatore.`,
      }),
      exm(r`Mesmo $x(t)$: distância percorrida de $0$ a $3$ s.`, r`O corpo para em $t=1$ s e volta: some os trechos separadamente.`, [r`Posições nas paradas: $x(0)=0$, $x(1)=1-6+9=4$, $x(3)=27-54+27=0$.`, r`De $0$ a $1$ s: anda $4$ m. De $1$ a $3$ s: volta $4$ m.`, r`Distância: $4+4=8$ m. (Deslocamento: $0$.)`], r`$8$ m (deslocamento zero)`, {
        pitfalls: [r`Fazer $x(3)-x(0)=0$ e dizer que a distância é zero.`],
        takeaway: r`Distância percorrida: quebre o intervalo nas paradas e some os $|\Delta x|$.`,
      }),
      exm(r`$a=6t$ (SI), $v(0)=2$, $x(0)=0$. Ache $x(2)$.`, r`Integre duas vezes, usando cada condição inicial.`, [r`$v=\int6t\,dt=3t^2+C$; $v(0)=2$: $v=2+3t^2$.`, r`$x=\int(2+3t^2)dt=2t+t^3+C'$; $x(0)=0$: $C'=0$.`, r`$x(2)=4+8=12$ m.`], r`$12$ m`, {
        pitfalls: [r`Usar $x=x_0+v_0t+\frac12at^2$: isso só vale com aceleração **constante**, e aqui $a$ varia.`],
        takeaway: r`Aceleração variável: integre. As fórmulas do MRUV não valem.`,
      }),
      exm(r`Velocidade média entre $t=1$ e $t=3$ s para $x=2t^2$.`, r`$v_m=\frac{x(3)-x(1)}{3-1}$.`, [r`$x(3)=18$, $x(1)=2$.`, r`$v_m=\frac{18-2}{2}=8$ m/s.`], r`$8$ m/s`, {
        takeaway: r`Média: só as pontas do intervalo importam.`,
      }),
      exm(r`Gráfico $v(t)$: de $0$ a $10$ m/s em $4$ s (reta), depois constante por $6$ s. Deslocamento?`, r`Área: triângulo + retângulo.`, [r`Triângulo: $\frac12\cdot4\cdot10=20$ m.`, r`Retângulo: $10\cdot6=60$ m.`, r`Total: $80$ m.`], r`$80$ m`, {
        takeaway: r`Gráfico $v(t)$ com retas: quebre a área em figuras simples.`,
      }),
    ],
    [
      exm(r`$a=-kv$ com $v(0)=v_0$. Ache $v(t)$.`, r`$\frac{dv}{dt}=-kv$: separe variáveis.`, [r`$\frac{dv}{v}=-k\,dt$.`, r`Integre: $\ln v-\ln v_0=-kt\Rightarrow\ln\frac{v}{v_0}=-kt$.`, r`$v=v_0e^{-kt}$: a velocidade decai exponencialmente.`], r`$v=v_0e^{-kt}$`, {
        understand: r`A aceleração depende da velocidade, não do tempo: vira uma EDO simples. Junte tudo de $v$ de um lado e tudo de $t$ do outro.`,
        takeaway: r`$a=f(v)$: separe $\frac{dv}{f(v)}=dt$ e integre.`,
      }),
      exm(r`No caso anterior, que distância o corpo percorre até parar?`, r`Integre $v(t)$ de $0$ a $\infty$.`, [r`O corpo nunca para de fato, mas a distância converge.`, r`$\int_0^\infty v_0e^{-kt}dt=v_0\left[-\frac{e^{-kt}}{k}\right]_0^\infty=\frac{v_0}k$.`], r`$v_0/k$`, {
        takeaway: r`Tempo infinito não significa distância infinita: a integral imprópria pode convergir.`,
      }),
      exm(r`$a=-4x$ (SI) com $v=0$ em $x=2$. Velocidade em $x=0$?`, r`Aceleração em função da posição: $a=v\frac{dv}{dx}$.`, [r`Regra da cadeia: $a=\frac{dv}{dt}=\frac{dv}{dx}\frac{dx}{dt}=v\frac{dv}{dx}$.`, r`$v\,dv=-4x\,dx\Rightarrow\frac{v^2}{2}=-2x^2+C$; com $v=0$ em $x=2$: $C=8$.`, r`Em $x=0$: $\frac{v^2}2=8\Rightarrow|v|=4$ m/s.`], r`$|v|=4$ m/s`, {
        understand: r`Não há tempo no problema, só posição. O truque $a=v\,dv/dx$ elimina o tempo.`,
        takeaway: r`$a=f(x)$: use $v\,dv=f(x)\,dx$.`,
      }),
      exm(r`Um carro faz metade do **tempo** a $40$ e metade a $60$ km/h. Velocidade média?`, r`Agora os **tempos** são iguais.`, [r`Em tempo $T$ total: distância $40\frac T2+60\frac T2=50T$.`, r`$v_m=\frac{50T}{T}=50$ km/h.`], r`$50$ km/h`, {
        pitfalls: [r`Confundir com o caso de distâncias iguais (que daria $48$ km/h).`],
        takeaway: r`Tempos iguais: média aritmética. Distâncias iguais: média harmônica.`,
      }),
      exm(r`$x(t)=A\sin\omega t$. Mostre que $a=-\omega^2x$.`, r`Derive duas vezes.`, [r`$v=A\omega\cos\omega t$.`, r`$a=-A\omega^2\sin\omega t=-\omega^2(A\sin\omega t)=-\omega^2x$.`], r`$a=-\omega^2x$`, {
        takeaway: r`$a=-\omega^2x$ é a assinatura do movimento harmônico simples (você vai rever isso no MHS).`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1MRUV: Lesson = {
  slug: "movimento-retilineo-uniformemente-variado",
  title: "Movimento Retilíneo Uniformemente Variado",
  summary: "Equações do MRUV, Torricelli, frenagem, encontros e queda livre.",
  goals: [
    "Aplicar as equações horárias com aceleração constante",
    "Usar a equação de Torricelli",
    "Resolver problemas de encontro e frenagem",
    "Resolver queda livre e lançamento vertical",
  ],
  sections: [
    {
      id: "equacoes",
      title: "Equações do MRUV",
      blocks: [
        {
          type: "text",
          text: r`MRUV é o movimento em linha reta com **aceleração constante**: a velocidade muda sempre a mesma quantidade por segundo. É o caso de um carro freando de forma uniforme ou de algo caindo sem resistência do ar. Só nesse caso valem as fórmulas abaixo (se $a$ varia, é preciso integrar).`,
        },
        {
          type: "formula",
          title: "Aceleração constante",
          text: r`$$v=v_0+at,\qquad x=x_0+v_0t+\tfrac12at^2,\qquad v^2=v_0^2+2a\Delta x,\qquad \Delta x=\frac{v_0+v}{2}t$$`,
        },
        {
          type: "text",
          text: r`**Qual equação usar?** Cada uma deixa de fora uma grandeza. Liste o que o problema dá e o que pede, e escolha a equação que **não tem** a grandeza que você não conhece nem quer:`,
        },
        {
          type: "list",
          items: [
            r`Sem $\Delta x$: $v=v_0+at$.`,
            r`Sem $v$ final: $x=x_0+v_0t+\frac12at^2$.`,
            r`Sem **tempo**: Torricelli, $v^2=v_0^2+2a\Delta x$. É a favorita em frenagens ("em quantos metros para?").`,
            r`Sem $a$: $\Delta x=\frac{v_0+v}{2}t$ (a velocidade média é a média das velocidades, só no MRUV).`,
          ],
        },
        {
          type: "warning",
          text: r`**Sinais:** escolha um sentido positivo no começo e não mude mais. Um carro freando que anda no sentido positivo tem $a$ **negativa**. A maior parte dos erros de MRUV é um sinal trocado no meio da conta.`,
        },
      ],
    },
    {
      id: "queda",
      title: "Queda livre e lançamento vertical",
      blocks: [
        {
          type: "text",
          text: r`Queda livre é MRUV com $a=g\approx9{,}8$ m/s² (muitas vezes $10$), sempre **para baixo**, sem depender da massa: sem ar, uma pena e um martelo caem juntos. Usando eixo $y$ para cima, $a=-g$ durante **todo** o movimento: subindo, parando no alto e descendo.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "no ponto mais alto a aceleração é zero?" **Não.** A **velocidade** é zero, por um instante; a aceleração continua $g$ para baixo. Se ela fosse zero ali, a bola ficaria parada no ar.`,
        },
        {
          type: "formula",
          title: "Lançamento vertical (volta ao mesmo nível)",
          text: r`$$t_{subida}=\frac{v_0}{g},\qquad h_{max}=\frac{v_0^2}{2g},\qquad t_{total}=\frac{2v_0}{g},\qquad v_{chegada}=v_0$$ A descida é o "filme" da subida ao contrário: mesmo tempo, mesma velocidade em cada altura.`,
        },
        {
          type: "example",
          statement: r`Uma pedra cai de $45$ m. Tempo de queda e velocidade ao chegar ($g=10$ m/s²)?`,
          steps: [
            r`Parte do repouso ($v_0=0$). Medindo a queda para baixo: $h=\frac12gt^2\Rightarrow45=5t^2\Rightarrow t=3$ s.`,
            r`$v=gt=10\cdot3=30$ m/s.`,
            r`Confira por Torricelli: $v^2=2gh=900\Rightarrow v=30$ m/s. ✓`,
          ],
          answer: r`$3$ s e $30$ m/s`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Parte do repouso com $a=2$ m/s². Velocidade após $5$ s?`, r`$v=v_0+at$ com $v_0=0$.`, [r`$v=0+2\cdot5=10$ m/s.`], r`$10$ m/s`, {
        takeaway: r`"Parte do repouso" é a forma da prova dizer $v_0=0$.`,
      }),
      exm(r`Mesmo caso: distância em $5$ s.`, r`$\Delta x=v_0t+\frac12at^2$.`, [r`$\Delta x=0+\frac12\cdot2\cdot5^2=25$ m.`, r`Confira: velocidade média $\frac{0+10}{2}=5$ m/s, vezes $5$ s $=25$ m. ✓`], r`$25$ m`, {
        pitfalls: [r`Fazer $v\cdot t=10\cdot5=50$ m: a velocidade não foi $10$ m/s o tempo todo.`],
        takeaway: r`Com aceleração, distância $\neq$ velocidade final $\times$ tempo.`,
      }),
      exm(r`Carro a $20$ m/s freia com $5$ m/s². Tempo até parar?`, r`$v=v_0+at$, com $a$ negativa e $v=0$.`, [r`Sentido do movimento positivo: $a=-5$ m/s².`, r`$0=20-5t\Rightarrow t=4$ s.`], r`$4$ s`, {
        takeaway: r`Frenagem: $a$ com sinal oposto a $v$; parar é $v=0$.`,
      }),
      exm(r`Mesmo carro: distância de frenagem.`, r`O tempo não é necessário: Torricelli.`, [r`$v^2=v_0^2+2a\Delta x\Rightarrow0=400-10\Delta x$.`, r`$\Delta x=40$ m.`], r`$40$ m`, {
        takeaway: r`Distância de frenagem: $d=\frac{v_0^2}{2|a|}$.`,
      }),
      exm(r`Objeto solto: velocidade após $2$ s ($g=10$).`, r`"Solto" significa $v_0=0$; $v=gt$.`, [r`$v=10\cdot2=20$ m/s, para baixo.`], r`$20$ m/s`, {
        takeaway: r`Em queda livre, a velocidade cresce $10$ m/s a cada segundo.`,
      }),
    ],
    [
      exm(r`Bola lançada para cima a $20$ m/s ($g=10$). Altura máxima?`, r`No topo $v=0$; use Torricelli.`, [r`$0=v_0^2-2gh\Rightarrow h=\frac{v_0^2}{2g}=\frac{400}{20}=20$ m.`], r`$20$ m`, {
        takeaway: r`$h_{max}=\frac{v_0^2}{2g}$.`,
      }),
      exm(r`Mesma bola: tempo total no ar.`, r`Subida e descida levam o mesmo tempo.`, [r`Subida: $0=20-10t\Rightarrow t=2$ s.`, r`Descida igual: total $4$ s.`], r`$4$ s`, {
        pitfalls: [r`Responder só o tempo de subida.`],
        takeaway: r`Voltando ao mesmo nível: $t_{total}=\frac{2v_0}{g}$.`,
      }),
      exm(r`Um avião precisa de $60$ m/s para decolar e acelera a $3$ m/s². Pista mínima?`, r`Sem tempo: Torricelli com $v_0=0$.`, [r`$60^2=0+2\cdot3\cdot\Delta x\Rightarrow\Delta x=\frac{3600}{6}=600$ m.`], r`$600$ m`, {
        takeaway: r`Pergunta de "comprimento mínimo" com velocidades dadas: Torricelli.`,
      }),
      exm(r`Passa de $10$ para $30$ m/s em $100$ m. Aceleração?`, r`Torricelli.`, [r`$30^2=10^2+2a\cdot100\Rightarrow900-100=200a$.`, r`$a=4$ m/s².`], r`$4$ m/s²`, {
        pitfalls: [r`Fazer $(30-10)^2$: Torricelli usa a diferença dos **quadrados**.`],
        takeaway: r`$a=\frac{v^2-v_0^2}{2\Delta x}$.`,
      }),
      exm(r`Distância percorrida no $3$º segundo, partindo do repouso com $a=4$ m/s².`, r`"No 3º segundo" é de $t=2$ a $t=3$ s.`, [r`$x(t)=2t^2$.`, r`$x(3)-x(2)=18-8=10$ m.`], r`$10$ m`, {
        pitfalls: [r`Calcular $x(3)=18$ m: essa é a distância **em** $3$ s, não **no 3º** segundo.`],
        takeaway: r`"No $n$-ésimo segundo" $=x(n)-x(n-1)$.`,
      }),
    ],
    [
      exm(r`Carro A parte do repouso com $2$ m/s² no instante em que B passa a $20$ m/s constantes. Quando A alcança B?`, r`Equação de cada um a partir do mesmo ponto; iguale.`, [r`$x_A=t^2$ e $x_B=20t$.`, r`$t^2=20t\Rightarrow t=0$ (o momento em que se cruzam) ou $t=20$ s.`, r`Posição: $x=20\cdot20=400$ m.`], r`$t=20$ s, a $400$ m`, {
        understand: r`Encontro: os dois estão na **mesma posição** no mesmo instante. Escreva $x(t)$ de cada um com a mesma origem e o mesmo relógio.`,
        takeaway: r`Encontro: $x_A(t)=x_B(t)$.`,
      }),
      exm(r`Motorista a $30$ m/s reage em $0{,}5$ s e freia a $6$ m/s². Distância total até parar?`, r`Duas fases: reação (velocidade constante) e frenagem.`, [r`Reação: o carro ainda anda a $30$ m/s: $30\cdot0{,}5=15$ m.`, r`Frenagem: $\frac{30^2}{2\cdot6}=75$ m.`, r`Total: $90$ m.`], r`$90$ m`, {
        pitfalls: [r`Esquecer o trecho de reação, em que o carro ainda não freia.`],
        takeaway: r`Tempo de reação: movimento uniforme antes do MRUV.`,
      }),
      exm(r`Pedra largada de um poço; o som volta em $3$ s ($g=10$, som $340$ m/s). Profundidade aproximada?`, r`$3$ s $=$ tempo da queda $+$ tempo do som subir.`, [r`Queda: $t_q=\sqrt{2h/g}$. Som: $t_s=h/340$.`, r`Teste: $h=40$ dá $2{,}83+0{,}12=2{,}95$ s; $h=41$ dá $2{,}86+0{,}12=2{,}98$ s. Perto de $3$.`], r`$\approx41$ m`, {
        understand: r`O tempo medido não é só a queda: inclui o som voltando. Por isso a profundidade fica um pouco menor que os $45$ m que daria ignorando o som.`,
        takeaway: r`Separe o tempo total em etapas e some.`,
      }),
      exm(r`Bola lançada para cima a $15$ m/s do alto de um prédio de $20$ m ($g=10$). Tempo até o chão?`, r`Origem no topo, para cima positivo: o chão é $y=-20$.`, [r`$-20=15t-5t^2\Rightarrow5t^2-15t-20=0\Rightarrow t^2-3t-4=0$.`, r`$(t-4)(t+1)=0\Rightarrow t=4$ s.`], r`$4$ s`, {
        pitfalls: [r`Usar $y=+20$ para o chão, ou separar em subida e descida sem necessidade.`],
        takeaway: r`Uma equação só descreve subida e descida; o sinal do eixo faz o trabalho.`,
      }),
      exm(r`Duas bolas: uma solta de $80$ m e outra lançada do chão para cima a $40$ m/s no mesmo instante. Quando se encontram?`, r`A que cai desce $5t^2$; a outra sobe $40t-5t^2$. Juntas, cobrem $80$ m.`, [r`$5t^2+(40t-5t^2)=80\Rightarrow40t=80\Rightarrow t=2$ s.`, r`Altura: $40\cdot2-5\cdot4=60$ m.`], r`$t=2$ s, a $60$ m do chão`, {
        understand: r`As duas têm a mesma aceleração, então, uma em relação à outra, se aproximam a $40$ m/s constantes: $80/40=2$ s.`,
        takeaway: r`Corpos com a mesma aceleração: o movimento relativo é uniforme.`,
      }),
    ],
    [
      exm(r`Corpo em MRUV percorre $10$ m no 1º segundo e $30$ m no 3º. Aceleração e velocidade inicial?`, r`$x(1)-x(0)=v_0+a/2$; $x(3)-x(2)=v_0+2{,}5a$.`, [r`Com $x=v_0t+\frac a2t^2$: 1º segundo $=v_0+0{,}5a=10$.`, r`3º segundo: $(3v_0+4{,}5a)-(2v_0+2a)=v_0+2{,}5a=30$.`, r`Subtraindo: $2a=20\Rightarrow a=10$ m/s², $v_0=5$ m/s.`], r`$a=10$ m/s² e $v_0=5$ m/s`, {
        takeaway: r`No MRUV, cada segundo percorre $a$ metros a mais que o anterior.`,
      }),
      exm(r`Gotas caem de uma torneira a $5$ m de altura em intervalos iguais; quando uma chega ao chão, a 5ª está saindo. Onde está a 2ª? ($g=10$)`, r`Tempo de queda $1$ s, dividido em $4$ intervalos de $0{,}25$ s.`, [r`Queda total: $5=5t^2\Rightarrow t=1$ s.`, r`Da 1ª à 5ª há $4$ intervalos: cada um $0{,}25$ s. A 2ª saiu há $0{,}75$ s.`, r`Caiu $5\cdot0{,}75^2\approx2{,}81$ m; está a $5-2{,}81\approx2{,}2$ m do chão.`], r`$\approx2{,}2$ m acima do chão`, {
        pitfalls: [r`Dividir em $5$ intervalos: entre $5$ gotas há $4$ espaços.`, r`Responder $2{,}81$ m, que é quanto ela **caiu**.`],
        takeaway: r`Desenhe a situação e conte intervalos, não gotas.`,
      }),
      exm(r`Um trem freia de $v$ a $0$ em $d$. Se a velocidade fosse $2v$, com a mesma aceleração, qual a distância?`, r`$d=\frac{v^2}{2a}$: proporcional a $v^2$.`, [r`Dobrando $v$, $v^2$ fica $4$ vezes maior.`], r`$4d$`, {
        takeaway: r`Distância de frenagem cresce com o **quadrado** da velocidade.`,
      }),
      exm(r`Carro a $25$ m/s está $50$ m atrás de um caminhão a $15$ m/s e freia. Aceleração mínima para não bater?`, r`Do ponto de vista do caminhão, o carro chega a $10$ m/s e tem $50$ m para zerar essa velocidade.`, [r`Velocidade relativa: $25-15=10$ m/s.`, r`Torricelli relativo: $0=10^2-2a\cdot50\Rightarrow a=1$ m/s².`], r`$1$ m/s²`, {
        understand: r`Não precisa parar o carro: basta ele chegar à velocidade do caminhão antes de encostar.`,
        pitfalls: [r`Usar $25$ m/s e exigir que o carro pare.`],
        takeaway: r`Perseguição: trabalhe com velocidade e distância **relativas**.`,
      }),
      exm(r`Mostre que, em queda livre a partir do repouso, as distâncias em segundos sucessivos estão na razão $1:3:5:7$.`, r`Distância no $n$-ésimo segundo: $x(n)-x(n-1)$.`, [r`$x(n)-x(n-1)=\frac g2[n^2-(n-1)^2]=\frac g2(2n-1)$.`, r`Para $n=1,2,3,4$: $1,3,5,7$ vezes $\frac g2$.`], r`Proporcionais a $2n-1$: $1,3,5,7\ldots$`, {
        takeaway: r`Regra de Galileu: partindo do repouso, distâncias em intervalos iguais seguem os ímpares.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Mov2D: Lesson = {
  slug: "movimento-em-duas-ou-tres-dimensoes",
  title: "Movimento em Duas ou Três Dimensões",
  summary: "Vetor posição, velocidade e aceleração no plano e no espaço, componentes tangencial e normal.",
  goals: [
    "Escrever posição, velocidade e aceleração como vetores",
    "Derivar e integrar componente a componente",
    "Separar a aceleração em tangencial e normal",
  ],
  sections: [
    {
      id: "vetores",
      title: "Cinemática vetorial: uma reta por eixo",
      blocks: [
        {
          type: "text",
          text: r`No plano ou no espaço, a posição deixa de ser um número e vira um vetor $\vec r$ que vai da origem até o corpo. A boa notícia: **cada componente é um movimento em linha reta independente**. Tudo o que você fez com $x(t)$ em 1D, faz agora com $x(t)$, $y(t)$ e $z(t)$, um de cada vez.`,
        },
        {
          type: "formula",
          title: "Vetores posição, velocidade e aceleração",
          text: r`$$\vec r=x\hat i+y\hat j+z\hat k,\qquad \vec v=\frac{d\vec r}{dt}=\frac{dx}{dt}\hat i+\frac{dy}{dt}\hat j+\frac{dz}{dt}\hat k,\qquad \vec a=\frac{d\vec v}{dt}$$`,
        },
        {
          type: "text",
          text: r`**Trajetória** é o desenho do caminho, sem o tempo. Para achá-la, isole $t$ numa componente e substitua na outra. Ex.: $x=2t$ e $y=t^2$ dão $t=x/2$ e $y=x^2/4$, uma parábola.`,
        },
      ],
    },
    {
      id: "tangencial-normal",
      title: "Aceleração tangencial e normal",
      blocks: [
        {
          type: "text",
          text: r`A velocidade é sempre **tangente** à trajetória. Já a aceleração pode apontar para qualquer lado, e vale separá-la em duas partes com papéis bem diferentes:`,
        },
        {
          type: "list",
          items: [
            r`**Tangencial** $a_t$ (na direção de $\vec v$): muda o **módulo** da velocidade. É o pedal do acelerador ou do freio.`,
            r`**Normal** ou centrípeta $a_n$ (perpendicular a $\vec v$, apontando para dentro da curva): muda a **direção**. É o volante.`,
          ],
        },
        {
          type: "formula",
          title: "Componentes tangencial e normal",
          text: r`$$a_t=\frac{d|\vec v|}{dt}=\frac{\vec a\cdot\vec v}{v},\qquad a_n=\frac{v^2}{R}=\sqrt{a^2-a_t^2}$$ $R$ é o raio de curvatura da trajetória naquele ponto: curva fechada, $R$ pequeno.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "velocidade constante de $60$ km/h numa curva: tem aceleração?" **Tem.** O módulo é constante ($a_t=0$), mas a direção muda ($a_n\neq0$). Aceleração zero só com velocidade constante **em módulo e direção**.`,
        },
        {
          type: "example",
          statement: r`$\vec r=(2t)\hat i+(t^2)\hat j$ (SI). Velocidade, aceleração e equação da trajetória.`,
          steps: [
            r`**Derive cada componente:** $\vec v=2\hat i+2t\hat j$; derive de novo: $\vec a=2\hat j$ (constante).`,
            r`**Trajetória:** de $x=2t$, $t=x/2$; em $y$: $y=\frac{x^2}{4}$.`,
            r`Repare: aceleração constante e só em $y$, velocidade constante em $x$. É exatamente o padrão de um lançamento de projétil.`,
          ],
          answer: r`$\vec v=2\hat i+2t\hat j$, $\vec a=2\hat j$, trajetória $y=x^2/4$ (parábola)`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$\vec r=3t\hat i+4t\hat j$. Módulo da velocidade?`, r`Derive: $\vec v=3\hat i+4\hat j$.`, [r`$\vec v=\frac{d\vec r}{dt}=3\hat i+4\hat j$ m/s.`, r`$|\vec v|=\sqrt{9+16}=5$ m/s.`], r`$5$ m/s`, {
        takeaway: r`Velocidade vetorial: derive cada componente; módulo por Pitágoras.`,
      }),
      exm(r`$\vec v=2\hat i+t\hat j$. Aceleração?`, r`Derive cada componente em $t$.`, [r`$\frac{d}{dt}(2)=0$ e $\frac{d}{dt}(t)=1$: $\vec a=\hat j$.`], r`$\hat j$ m/s²`, {
        takeaway: r`Componente constante da velocidade não contribui para a aceleração.`,
      }),
      exm(r`Partícula vai de $(1,2)$ a $(4,6)$ m em $2$ s. Velocidade média?`, r`$\vec v_m=\frac{\Delta\vec r}{\Delta t}$.`, [r`$\Delta\vec r=(4-1)\hat i+(6-2)\hat j=3\hat i+4\hat j$.`, r`$\vec v_m=\frac{3\hat i+4\hat j}{2}=1{,}5\hat i+2\hat j$, módulo $2{,}5$ m/s.`], r`$1{,}5\hat i+2\hat j$ m/s ($2{,}5$ m/s)`, {
        takeaway: r`Velocidade média é vetor: deslocamento vetorial sobre o tempo.`,
      }),
      exm(r`Em movimento circular com módulo de velocidade constante, existe aceleração?`, r`Aceleração mede mudança do **vetor** velocidade.`, [r`A direção de $\vec v$ muda o tempo todo, então $\vec v$ muda.`, r`Essa aceleração aponta para o centro: centrípeta, $a=v^2/R$.`], r`Sim, a centrípeta`, {
        pitfalls: [r`Achar que "velocidade constante" (só o módulo) implica aceleração zero.`],
        takeaway: r`Mudar a direção também é acelerar.`,
      }),
      exm(r`$\vec r=t^2\hat i+3\hat j$. Em que direção é o movimento?`, r`Qual componente muda com o tempo?`, [r`$y=3$ fixo; só $x=t^2$ varia.`, r`$\vec v=2t\hat i$: sempre paralela a $x$.`], r`Paralelo ao eixo $x$`, {
        takeaway: r`Componente constante na posição: não há movimento naquela direção.`,
      }),
    ],
    [
      exm(r`$\vec r=(t^3)\hat i+(2t)\hat j$. Velocidade e aceleração em $t=1$.`, r`Derive duas vezes, depois substitua.`, [r`$\vec v=3t^2\hat i+2\hat j$; $\vec a=6t\hat i$.`, r`Em $t=1$: $\vec v=3\hat i+2\hat j$ e $\vec a=6\hat i$.`], r`$\vec v=3\hat i+2\hat j$, $\vec a=6\hat i$`, {
        pitfalls: [r`Substituir $t=1$ antes de derivar (derivada de constante dá zero).`],
        takeaway: r`Derive primeiro, substitua o instante depois.`,
      }),
      exm(r`$\vec a=2\hat i$, $\vec v_0=3\hat j$, $\vec r_0=0$. Posição em $t=2$.`, r`Integre por componente, cada uma com sua condição inicial.`, [r`$x$: $a_x=2$, $v_{0x}=0\Rightarrow x=t^2$.`, r`$y$: $a_y=0$, $v_{0y}=3\Rightarrow y=3t$.`, r`$t=2$: $x=4$, $y=6$.`], r`$4\hat i+6\hat j$ m`, {
        takeaway: r`Aceleração constante: cada eixo é um MRUV (ou MRU) separado.`,
      }),
      exm(r`$\vec r=\cos t\,\hat i+\sin t\,\hat j$. Trajetória?`, r`Elimine $t$: use $\cos^2+\sin^2=1$.`, [r`$x=\cos t$, $y=\sin t$.`, r`$x^2+y^2=\cos^2t+\sin^2t=1$.`], r`Círculo de raio $1$`, {
        takeaway: r`Seno e cosseno com o mesmo argumento: pense em círculo.`,
      }),
      exm(r`Velocidade $10$ m/s numa curva de raio $25$ m. Aceleração normal?`, r`$a_n=v^2/R$.`, [r`$a_n=\frac{100}{25}=4$ m/s², apontando para o centro da curva.`], r`$4$ m/s²`, {
        takeaway: r`$a_n=v^2/R$: mais rápido ou curva mais fechada, mais aceleração.`,
      }),
      exm(r`$\vec v=3\hat i+4\hat j$ e $\vec a=2\hat i$. Aceleração tangencial?`, r`Projete $\vec a$ na direção de $\vec v$: $\frac{\vec a\cdot\vec v}{v}$.`, [r`$\vec a\cdot\vec v=2\cdot3+0\cdot4=6$; $v=5$.`, r`$a_t=\frac65=1{,}2$ m/s². Positiva: o módulo da velocidade está aumentando.`], r`$1{,}2$ m/s²`, {
        takeaway: r`$a_t$ é a "parte" da aceleração na direção da velocidade.`,
      }),
    ],
    [
      exm(r`Mesmo caso: aceleração normal e raio de curvatura.`, r`$a_n=\sqrt{a^2-a_t^2}$ e depois $R=v^2/a_n$.`, [r`$a=2$: $a_n=\sqrt{4-1{,}44}=\sqrt{2{,}56}=1{,}6$ m/s².`, r`$R=\frac{v^2}{a_n}=\frac{25}{1{,}6}\approx15{,}6$ m.`], r`$a_n=1{,}6$ m/s² e $R\approx15{,}6$ m`, {
        takeaway: r`$a_t$ e $a_n$ são catetos; $a$ é a hipotenusa.`,
      }),
      exm(r`$\vec r=(2t^2)\hat i+(t^2-4t)\hat j$. Quando a velocidade é perpendicular à aceleração?`, r`Perpendicular: $\vec v\cdot\vec a=0$.`, [r`$\vec v=4t\hat i+(2t-4)\hat j$; $\vec a=4\hat i+2\hat j$.`, r`$\vec v\cdot\vec a=16t+4t-8=20t-8=0$.`, r`$t=0{,}4$ s.`], r`$t=0{,}4$ s`, {
        understand: r`Nesse instante, $a_t=0$: o módulo da velocidade é mínimo (ou máximo).`,
        takeaway: r`$\vec v\perp\vec a$ é quando o módulo da velocidade para de mudar.`,
      }),
      exm(r`$\vec r=(3t)\hat i+(4t-5t^2)\hat j$. Altura máxima ($y$ máximo)?`, r`No ponto mais alto, $v_y=0$.`, [r`$v_y=\frac{dy}{dt}=4-10t=0\Rightarrow t=0{,}4$ s.`, r`$y(0{,}4)=1{,}6-5\cdot0{,}16=0{,}8$ m.`], r`$0{,}8$ m`, {
        pitfalls: [r`Exigir $\vec v=\vec 0$: no topo $v_x$ continua $3$ m/s.`],
        takeaway: r`Altura máxima: zere só a componente vertical da velocidade.`,
      }),
      exm(r`Partícula em hélice: $\vec r=\cos t\,\hat i+\sin t\,\hat j+t\hat k$. Módulo da velocidade?`, r`Derive e calcule o módulo.`, [r`$\vec v=-\sin t\,\hat i+\cos t\,\hat j+\hat k$.`, r`$|\vec v|=\sqrt{\sin^2t+\cos^2t+1}=\sqrt2$.`], r`$\sqrt2$ (constante)`, {
        takeaway: r`Gira em $xy$ e sobe em $z$: hélice com rapidez constante.`,
      }),
      exm(r`$\vec v(t)=2t\hat i+3\hat j$ e $\vec r(0)=\hat j$. Posição em $t=3$.`, r`Integre cada componente e use $\vec r(0)$.`, [r`$x=t^2+C_1$, $x(0)=0\Rightarrow x=t^2$.`, r`$y=3t+C_2$, $y(0)=1\Rightarrow y=1+3t$.`, r`$t=3$: $x=9$, $y=10$.`], r`$9\hat i+10\hat j$`, {
        takeaway: r`Integração vetorial: uma constante por componente.`,
      }),
    ],
    [
      exm(r`Na hélice anterior, calcule $a_t$ e $a_n$.`, r`$|\vec v|$ é constante, então $a_t=0$.`, [r`$a_t=\frac{d|\vec v|}{dt}=0$ (módulo $\sqrt2$ fixo).`, r`$\vec a=-\cos t\,\hat i-\sin t\,\hat j$, com $|\vec a|=1$.`, r`$a_n=\sqrt{1-0}=1$.`], r`$a_t=0$ e $a_n=1$`, {
        takeaway: r`Rapidez constante: toda a aceleração é normal.`,
      }),
      exm(r`Raio de curvatura da hélice.`, r`$R=v^2/a_n$.`, [r`$R=\frac{(\sqrt2)^2}{1}=2$.`, r`Maior que o raio $1$ do cilindro: a subida "estica" a curva.`], r`$R=2$`, {
        takeaway: r`Raio de curvatura: $R=v^2/a_n$.`,
      }),
      exm(r`$\vec r=t\hat i+t^2\hat j$. Raio de curvatura em $t=0$.`, r`$\vec v=\hat i$, $\vec a=2\hat j$ (perpendiculares).`, [r`Em $t=0$: $\vec v=\hat i$ e $\vec a=2\hat j$, perpendiculares, então $a_n=2$.`, r`$R=\frac{v^2}{a_n}=\frac12$.`], r`$R=0{,}5$`, {
        takeaway: r`Se $\vec a\perp\vec v$, toda a aceleração é normal.`,
      }),
      exm(r`Mostre que, se $|\vec v|$ é constante, então $\vec a\perp\vec v$.`, r`$|\vec v|^2=\vec v\cdot\vec v$ é constante: derive.`, [r`$\vec v\cdot\vec v=v^2=$ constante.`, r`Derivando: $\frac{d}{dt}(\vec v\cdot\vec v)=2\vec v\cdot\vec a=0$.`], r`$\vec v\cdot\vec a=0$`, {
        takeaway: r`Módulo constante $\Rightarrow$ derivada perpendicular. Vale para qualquer vetor.`,
      }),
      exm(r`Uma partícula tem $\vec a=-\omega^2\vec r$. Que tipo de movimento pode ser?`, r`Componente a componente: $\ddot x=-\omega^2x$ e $\ddot y=-\omega^2y$.`, [r`Cada componente é um MHS com a mesma frequência: $x=A\cos(\omega t+\alpha)$, $y=B\cos(\omega t+\beta)$.`, r`Combinando, a trajetória é uma elipse (círculo se $A=B$ e defasagem de $90°$; reta se em fase).`], r`Trajetória elíptica (círculo como caso particular)`, {
        takeaway: r`Aceleração apontando para a origem e proporcional à distância: oscilação em cada eixo.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Lancamento: Lesson = {
  slug: "lancamento-horizontal-e-obliquo",
  title: "Lançamento Horizontal e Oblíquo",
  summary: "Movimento de projéteis: independência dos movimentos, alcance, altura máxima e trajetória.",
  goals: [
    "Separar o movimento em horizontal (uniforme) e vertical (queda livre)",
    "Calcular tempo de voo, alcance e altura máxima",
    "Resolver lançamentos de alturas diferentes",
  ],
  sections: [
    {
      id: "ideia",
      title: "A ideia que resolve tudo: dois movimentos ao mesmo tempo",
      blocks: [
        {
          type: "text",
          text: r`Um projétil parece fazer uma curva complicada, mas ele está fazendo **duas coisas simples ao mesmo tempo**. Na horizontal, nada o empurra nem freia (sem ar): velocidade **constante**. Na vertical, só a gravidade age: **queda livre**, igual a uma pedra jogada para cima. Um não interfere no outro.`,
        },
        {
          type: "text",
          text: r`Experimento mental: solte uma bola e, no mesmo instante, atire outra na horizontal da mesma altura. As duas chegam ao chão **juntas**. A velocidade horizontal não ajuda nem atrapalha a queda.`,
        },
        {
          type: "text",
          text: r`O que liga os dois movimentos é o **tempo**: é o mesmo relógio nos dois eixos. Quase todo problema segue o roteiro: use um eixo para achar $t$, depois use esse $t$ no outro eixo.`,
        },
      ],
    },
    {
      id: "equacoes",
      title: "Equações do lançamento",
      blocks: [
        {
          type: "list",
          items: [
            r`**Decomponha** a velocidade inicial: $v_{0x}=v_0\cos\theta$ e $v_{0y}=v_0\sin\theta$ ($\theta$ medido da horizontal).`,
            r`**Horizontal (MRU):** $x=v_{0x}t$, e $v_x$ nunca muda.`,
            r`**Vertical (MRUV com $a=-g$):** $y=y_0+v_{0y}t-\frac12gt^2$ e $v_y=v_{0y}-gt$.`,
            r`**Lançamento horizontal:** é o caso $\theta=0$: $v_{0y}=0$, e o tempo de queda depende **só da altura**: $t=\sqrt{2h/g}$.`,
          ],
        },
        {
          type: "formula",
          title: "Trajetória (eliminando o tempo)",
          text: r`$$y=x\tan\theta-\frac{g x^2}{2v_0^2\cos^2\theta}$$ É uma parábola.`,
        },
        {
          type: "formula",
          title: "Atalhos: só quando sai e chega na mesma altura",
          text: r`$$T=\frac{2v_0\sin\theta}{g},\qquad H=\frac{v_0^2\sin^2\theta}{2g},\qquad R=\frac{v_0^2\sin2\theta}{g}$$ Alcance máximo a $45°$; ângulos complementares ($30°$ e $60°$) dão o mesmo alcance.`,
        },
        {
          type: "warning",
          text: r`**Cuidado com os atalhos:** se o projétil sai de um prédio, de uma mesa ou cai num ponto mais alto, $T$, $H$ e $R$ acima **não valem**. Volte às equações de $x(t)$ e $y(t)$ e resolva a equação do 2º grau para o tempo.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "no ponto mais alto a velocidade é zero?" Só a **vertical**. A horizontal continua $v_0\cos\theta$; a bola está andando para o lado. E a aceleração continua $g$ para baixo o tempo todo.`,
        },
        {
          type: "example",
          statement: r`Bola chutada a $20$ m/s, $30°$ acima da horizontal ($g=10$). Alcance e altura máxima?`,
          steps: [
            r`**Componentes:** $v_{0x}=20\cos30°\approx17{,}3$ m/s e $v_{0y}=20\sin30°=10$ m/s.`,
            r`**Altura máxima** (só o eixo vertical): $H=\frac{v_{0y}^2}{2g}=\frac{100}{20}=5$ m.`,
            r`**Tempo de voo** (sai e volta ao chão): $T=\frac{2v_{0y}}{g}=2$ s.`,
            r`**Alcance:** $R=v_{0x}T=17{,}3\cdot2\approx34{,}6$ m. (Pelo atalho: $\frac{400\sin60°}{10}$, o mesmo.)`,
          ],
          answer: r`$R\approx34{,}6$ m e $H=5$ m`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Bola rola de uma mesa de $1{,}25$ m a $2$ m/s ($g=10$). Tempo de queda?`, r`Lançamento horizontal: o tempo vem só da altura.`, [r`$v_{0y}=0$: $1{,}25=\frac12\cdot10\cdot t^2=5t^2$.`, r`$t^2=0{,}25\Rightarrow t=0{,}5$ s.`], r`$0{,}5$ s`, {
        pitfalls: [r`Usar os $2$ m/s no cálculo do tempo: eles são horizontais e não afetam a queda.`],
        takeaway: r`Tempo de queda: $t=\sqrt{2h/g}$, independente da velocidade horizontal.`,
      }),
      exm(r`Mesma bola: a que distância da mesa cai?`, r`Horizontal é uniforme: $x=v_0t$.`, [r`$x=2\cdot0{,}5=1$ m.`], r`$1$ m`, {
        takeaway: r`Ache o tempo pela vertical e use na horizontal.`,
      }),
      exm(r`Componentes de $v_0=10$ m/s a $60°$.`, r`Ângulo com a horizontal: $\cos$ na horizontal, $\sin$ na vertical.`, [r`$v_x=10\cos60°=5$ m/s.`, r`$v_y=10\sin60°\approx8{,}66$ m/s.`], r`$v_x=5$ e $v_y\approx8{,}66$ m/s`, {
        takeaway: r`Primeiro passo de todo lançamento oblíquo: decompor $v_0$.`,
      }),
      exm(r`No ponto mais alto de um lançamento oblíquo, quanto vale $v_y$?`, r`O corpo para de subir e começa a descer.`, [r`$v_y$ passa de positiva a negativa: no topo, $v_y=0$.`, r`$v_x$ continua igual; a velocidade ali é $v_0\cos\theta$, horizontal.`], r`$v_y=0$`, {
        pitfalls: [r`Dizer que a velocidade inteira é zero no topo.`],
        takeaway: r`No topo: $v_y=0$, $v=v_x$ e $a=g$.`,
      }),
      exm(r`Qual ângulo dá alcance máximo (mesmo nível)?`, r`$R=\frac{v_0^2\sin2\theta}{g}$: maximize $\sin2\theta$.`, [r`$\sin2\theta$ é no máximo $1$, quando $2\theta=90°$.`], r`$45°$`, {
        takeaway: r`Mesmo nível, sem ar: $45°$ dá o maior alcance.`,
      }),
    ],
    [
      exm(r`$v_0=30$ m/s a $45°$ ($g=10$). Alcance?`, r`A $45°$, $\sin2\theta=1$: $R=v_0^2/g$.`, [r`$R=\frac{900\cdot1}{10}=90$ m.`], r`$90$ m`, {
        takeaway: r`$R_{max}=v_0^2/g$.`,
      }),
      exm(r`$v_0=20$ m/s a $53°$ ($\sin=0{,}8$, $g=10$). Tempo de voo?`, r`Subida e descida: $T=2v_{0y}/g$.`, [r`$v_{0y}=20\cdot0{,}8=16$ m/s.`, r`$T=\frac{2\cdot16}{10}=3{,}2$ s.`], r`$3{,}2$ s`, {
        takeaway: r`O tempo de voo depende só da componente vertical.`,
      }),
      exm(r`Mesmo lançamento: altura máxima.`, r`$H=\frac{v_{0y}^2}{2g}$.`, [r`$H=\frac{16^2}{20}=\frac{256}{20}=12{,}8$ m.`], r`$12{,}8$ m`, {
        pitfalls: [r`Usar $v_0=20$ em vez de $v_{0y}=16$.`],
        takeaway: r`Altura máxima: Torricelli só com a componente vertical.`,
      }),
      exm(r`Avião a $100$ m/s, a $500$ m de altura, solta um pacote. Onde cai, horizontalmente? ($g=10$)`, r`O pacote sai com a velocidade do avião: lançamento horizontal.`, [r`Queda: $500=5t^2\Rightarrow t=10$ s.`, r`Horizontal: $x=100\cdot10=1000$ m.`], r`$1000$ m à frente do ponto de soltura`, {
        understand: r`O pacote não "cai reto": ao ser solto, ele já tem os $100$ m/s horizontais do avião. Visto do avião, ele cai sempre logo abaixo.`,
        takeaway: r`Objeto solto de algo em movimento herda a velocidade dele.`,
      }),
      exm(r`Velocidade do pacote ao chegar ao chão.`, r`Ache $v_y$ na chegada e combine com $v_x$.`, [r`$v_y=gt=100$ m/s (para baixo); $v_x=100$ m/s.`, r`$v=\sqrt{100^2+100^2}\approx141$ m/s.`, r`Ângulo: $\tan\alpha=\frac{v_y}{v_x}=1$, $45°$ abaixo da horizontal.`], r`$\approx141$ m/s a $45°$ abaixo da horizontal`, {
        takeaway: r`Velocidade final: some as componentes como vetores.`,
      }),
    ],
    [
      exm(r`Pedra lançada horizontalmente de um penhasco de $80$ m cai a $60$ m da base ($g=10$). Velocidade de lançamento?`, r`Tempo pela altura, velocidade pela horizontal.`, [r`$80=5t^2\Rightarrow t=4$ s.`, r`$v_0=\frac{60}{4}=15$ m/s.`], r`$15$ m/s`, {
        takeaway: r`Lançamento horizontal: altura dá o tempo; alcance $/$ tempo dá $v_0$.`,
      }),
      exm(r`Bola lançada a $25$ m/s, $37°$ ($\sin=0{,}6$), de um prédio de $20$ m ($g=10$). Tempo até o chão?`, r`Origem no topo do prédio: o chão é $y=-20$.`, [r`$v_{0y}=25\cdot0{,}6=15$ m/s.`, r`$-20=15t-5t^2\Rightarrow t^2-3t-4=0\Rightarrow(t-4)(t+1)=0$.`, r`$t=4$ s.`], r`$4$ s`, {
        pitfalls: [r`Usar $T=2v_{0y}/g=3$ s: esse atalho só vale para chegada na mesma altura.`],
        takeaway: r`Alturas diferentes: equação do 2º grau em $t$, fique com a raiz positiva.`,
      }),
      exm(r`Mesma bola: alcance horizontal.`, r`$v_x=25\cos37°=20$ m/s.`, [r`$v_x=25\cdot0{,}8=20$ m/s.`, r`$x=20\cdot4=80$ m.`], r`$80$ m`, {
        takeaway: r`Alcance $=v_x\times$ tempo de voo total.`,
      }),
      exm(r`Que outro ângulo dá o mesmo alcance que $20°$?`, r`$\sin2\theta$ se repete para ângulos complementares.`, [r`$\sin40°=\sin140°$: $2\theta=140°\Rightarrow\theta=70°$.`], r`$70°$`, {
        takeaway: r`$\theta$ e $90°-\theta$ têm o mesmo alcance (o mais alto demora mais).`,
      }),
      exm(r`Para que ângulo o alcance é igual à altura máxima?`, r`$R=H$: $2\sin\theta\cos\theta=\frac{\sin^2\theta}{2}$.`, [r`$\frac{v_0^2\cdot2\sin\theta\cos\theta}{g}=\frac{v_0^2\sin^2\theta}{2g}$.`, r`Cancele $\frac{v_0^2\sin\theta}{g}$: $2\cos\theta=\frac{\sin\theta}{2}\Rightarrow\tan\theta=4$.`, r`$\theta=\arctan4\approx76°$.`], r`$\theta\approx76°$`, {
        takeaway: r`Igualar fórmulas e cancelar $v_0$ e $g$: o ângulo não depende da velocidade.`,
      }),
    ],
    [
      exm(r`Um jogador lança a bola a $10$ m/s para acertar uma cesta a $3$ m de distância horizontal, na mesma altura. Quais ângulos servem? ($g=10$)`, r`$\sin2\theta=gR/v_0^2$.`, [r`$\sin2\theta=\frac{10\cdot3}{100}=0{,}3$.`, r`$2\theta=17{,}5°$ ou $180°-17{,}5°=162{,}5°$.`, r`$\theta\approx8{,}7°$ ou $81{,}3°$.`], r`$\theta\approx8{,}7°$ ou $81{,}3°$`, {
        takeaway: r`Alcance abaixo do máximo: sempre há dois ângulos, um rasante e um "de lob".`,
      }),
      exm(r`Mostre que a trajetória de um projétil é uma parábola.`, r`Isole $t$ em $x(t)$ e substitua em $y(t)$.`, [r`$t=\frac{x}{v_0\cos\theta}$.`, r`$y=v_0\sin\theta\frac{x}{v_0\cos\theta}-\frac g2\frac{x^2}{v_0^2\cos^2\theta}=x\tan\theta-\frac{gx^2}{2v_0^2\cos^2\theta}$.`, r`É da forma $y=bx-cx^2$: parábola com concavidade para baixo.`], r`$y$ é função quadrática de $x$`, {
        takeaway: r`Trajetória: elimine o tempo.`,
      }),
      exm(r`Alcance máximo num plano inclinado para cima de $\alpha$: qual ângulo de lançamento (medido da horizontal)?`, r`Resultado clássico: bissetriz entre o plano e a vertical.`, [r`No plano horizontal ($\alpha=0$), o ótimo é $45°$, metade do caminho entre o chão e a vertical.`, r`No plano inclinado, o ótimo é a metade do caminho entre o plano ($\alpha$) e a vertical ($90°$): $\frac{\alpha+90°}{2}$.`], r`$\theta=45°+\alpha/2$`, {
        takeaway: r`Alcance máximo: mire na bissetriz entre a superfície e a vertical.`,
      }),
      exm(r`Um canhão acerta um alvo a $1000$ m de distância e $0$ de altura com $v_0=200$ m/s ($g=10$). Menor tempo de voo?`, r`O menor tempo vem do ângulo menor: $\sin2\theta=gR/v_0^2$.`, [r`$\sin2\theta=\frac{10\cdot1000}{40000}=0{,}25\Rightarrow2\theta\approx14{,}5°$, $\theta\approx7{,}24°$.`, r`$T=\frac{2v_0\sin\theta}{g}=\frac{2\cdot200\cdot0{,}126}{10}\approx5{,}04$ s.`], r`$T\approx5{,}04$ s`, {
        takeaway: r`Dos dois ângulos, o rasante chega mais rápido.`,
      }),
      exm(r`Macaco solto de um galho no instante do disparo de um dardo apontado para ele. Mostre que o dardo acerta.`, r`Compare cada um com o que aconteceria sem gravidade.`, [r`Sem gravidade, o dardo iria em linha reta até o macaco, que ficaria parado.`, r`Com gravidade, os dois caem $\frac12gt^2$ abaixo dessa situação, no mesmo tempo.`, r`A queda é igual para os dois, então o encontro continua acontecendo.`], r`O dardo acerta (se tiver alcance)`, {
        takeaway: r`A gravidade "puxa" todos igualmente: no referencial em queda livre, tudo anda em linha reta.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Relativo: Lesson = {
  slug: "movimento-relativo",
  title: "Movimento Relativo",
  summary: "Velocidade relativa em uma e duas dimensões, travessias de rio e chuva vista de um carro.",
  goals: [
    "Somar velocidades entre referenciais",
    "Resolver problemas de travessia de rio",
    "Entender que a aceleração é a mesma em referenciais inerciais",
  ],
  sections: [
    {
      id: "referencial",
      title: "Velocidade depende de quem olha",
      blocks: [
        {
          type: "text",
          text: r`Dentro de um avião, o passageiro ao lado está parado. Para quem está no chão, ele está a $900$ km/h. Os dois estão certos: velocidade só tem sentido **em relação a algo** (o referencial). Por isso a notação usa dois índices: $\vec v_{A/B}$ é a velocidade de A medida por quem está em B.`,
        },
        {
          type: "formula",
          title: "Regra da composição",
          text: r`$$\vec v_{A/C}=\vec v_{A/B}+\vec v_{B/C},\qquad \vec v_{A/B}=-\vec v_{B/A}$$ Os índices "de dentro" se encaixam e somem: $A/\cancel{B}+\cancel{B}/C=A/C$.`,
        },
        {
          type: "list",
          items: [
            r`**Mesmo sentido:** as velocidades relativas se subtraem (um trem "anda devagar" ao lado do outro).`,
            r`**Sentidos opostos:** se somam (por isso cruzar outro carro na estrada parece tão rápido).`,
            r`**Direções diferentes:** some como **vetores**, com componentes ou Pitágoras.`,
          ],
        },
        {
          type: "warning",
          text: r`**Como não errar o sinal:** escreva a frase da regra com os índices antes de pôr números. Ex.: "velocidade da chuva em relação ao carro" $=\vec v_{chuva/solo}-\vec v_{carro/solo}$, porque $\vec v_{chuva/carro}=\vec v_{chuva/solo}+\vec v_{solo/carro}$.`,
        },
      ],
    },
    {
      id: "rio",
      title: "Travessia de rio: o problema clássico",
      blocks: [
        {
          type: "text",
          text: r`O barco tem velocidade $\vec v_{b/a}$ em relação à **água**, e a água anda com a correnteza $\vec v_{a/m}$ em relação à **margem**. O que você vê da margem é a soma: $\vec v_{b/m}=\vec v_{b/a}+\vec v_{a/m}$. Duas perguntas típicas têm respostas diferentes:`,
        },
        {
          type: "list",
          items: [
            r`**Atravessar no menor tempo:** aponte o barco **direto para a outra margem**. Toda a velocidade do barco serve para atravessar; a correnteza só o arrasta rio abaixo.`,
            r`**Chegar exatamente em frente:** aponte **um pouco rio acima**, de modo que a componente do barco contra a correnteza a anule. Demora mais, mas não desvia.`,
          ],
        },
        {
          type: "example",
          statement: r`Um barco com velocidade $4$ m/s em relação à água atravessa um rio de $80$ m com correnteza de $3$ m/s, apontando direto para a outra margem. Tempo de travessia e quanto desce o rio?`,
          steps: [
            r`**Atravessar:** só a componente perpendicular às margens conta: $4$ m/s. $t=\frac{80}{4}=20$ s.`,
            r`**Arrasto:** durante esses $20$ s, a correnteza leva o barco $3\cdot20=60$ m rio abaixo.`,
            r`**Velocidade vista da margem:** $\sqrt{4^2+3^2}=5$ m/s, na diagonal.`,
          ],
          answer: r`$20$ s, descendo $60$ m`,
        },
        {
          type: "text",
          text: r`**E a aceleração?** Se um referencial se move com velocidade **constante** em relação a outro, os dois medem a mesma aceleração (é derivada de uma velocidade somada a uma constante). Por isso as leis de Newton valem igual nos dois: são referenciais **inerciais**. Num trem acelerando, não: lá surgem acelerações "fantasmas".`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Trem A a $80$ km/h e B a $60$ km/h no mesmo sentido. Velocidade de A em relação a B?`, r`Mesmo sentido: subtraia.`, [r`$v_{A/B}=v_{A/solo}-v_{B/solo}=80-60=20$ km/h.`, r`Quem está em B vê A se afastar devagar, a $20$ km/h.`], r`$20$ km/h`, {
        takeaway: r`Mesmo sentido: velocidade relativa é a diferença.`,
      }),
      exm(r`Mesmos trens em sentidos opostos.`, r`Sentidos opostos: some.`, [r`Com $B$ a $-60$: $v_{A/B}=80-(-60)=140$ km/h.`], r`$140$ km/h`, {
        takeaway: r`Sentidos opostos: velocidade relativa é a soma dos módulos.`,
      }),
      exm(r`Pessoa anda a $1$ m/s para a frente num trem a $20$ m/s. Velocidade em relação ao solo?`, r`$v_{p/s}=v_{p/t}+v_{t/s}$.`, [r`$v_{p/s}=1+20=21$ m/s.`], r`$21$ m/s`, {
        takeaway: r`Encaixe os índices: pessoa/trem $+$ trem/solo $=$ pessoa/solo.`,
      }),
      exm(r`Se $\vec v_{A/B}=5\hat i$, quanto vale $\vec v_{B/A}$?`, r`Trocar quem observa inverte o sentido.`, [r`$\vec v_{B/A}=-\vec v_{A/B}=-5\hat i$.`], r`$-5\hat i$`, {
        takeaway: r`$\vec v_{B/A}=-\vec v_{A/B}$.`,
      }),
      exm(r`Escada rolante a $1$ m/s; pessoa sobe a $1$ m/s em relação aos degraus. Velocidade em relação ao prédio?`, r`Mesma direção e sentido: some.`, [r`$v_{p/\text{prédio}}=v_{p/e}+v_{e/\text{prédio}}=1+1=2$ m/s (com $e$ = escada).`], r`$2$ m/s`, {
        takeaway: r`Velocidade em relação ao chão $=$ relativa $+$ a do "veículo".`,
      }),
    ],
    [
      exm(r`Barco a $5$ m/s (em relação à água) desce um rio com correnteza de $2$ m/s e depois sobe. Velocidades em relação à margem?`, r`Descendo: a favor da correnteza. Subindo: contra.`, [r`Descendo: $5+2=7$ m/s.`, r`Subindo: $5-2=3$ m/s.`], r`$7$ m/s descendo e $3$ m/s subindo`, {
        takeaway: r`A favor da correnteza soma; contra, subtrai.`,
      }),
      exm(r`Barco do exercício anterior percorre $42$ m rio abaixo e volta. Tempo total?`, r`Cada trecho com sua velocidade.`, [r`Descida: $\frac{42}{7}=6$ s. Subida: $\frac{42}{3}=14$ s.`, r`Total: $20$ s.`], r`$20$ s`, {
        pitfalls: [r`Achar que a correnteza "se compensa" na ida e volta: o trecho lento dura mais.`],
        takeaway: r`Ida e volta com correnteza sempre demora mais que em água parada.`,
      }),
      exm(r`Chuva cai vertical a $8$ m/s; carro anda a $6$ m/s. Velocidade da chuva vista do carro?`, r`$\vec v_{c/carro}=\vec v_c-\vec v_{carro}$.`, [r`Carro para a frente ($+\hat i$): $\vec v_{c/carro}=-8\hat j-6\hat i$.`, r`Módulo: $\sqrt{64+36}=10$ m/s.`, r`Ângulo com a vertical: $\tan\alpha=\frac68$, $\alpha\approx37°$, inclinada para trás.`], r`$10$ m/s, inclinada $37°$ da vertical para trás`, {
        understand: r`Por isso a chuva parece vir "de frente" quando você corre ou dirige.`,
        takeaway: r`Visto de quem se move, tudo ganha uma velocidade extra contrária ao seu movimento.`,
      }),
      exm(r`Dois carros partem do mesmo ponto: um a $30$ m/s para leste e outro a $40$ m/s para norte. Velocidade relativa?`, r`$\vec v_{1/2}=\vec v_1-\vec v_2$; módulo por Pitágoras.`, [r`$\vec v_{1/2}=30\hat i-40\hat j$.`, r`$|\vec v_{1/2}|=\sqrt{900+1600}=50$ m/s.`], r`$50$ m/s`, {
        pitfalls: [r`Fazer $40-30=10$ ou $30+40=70$: as velocidades são perpendiculares.`],
        takeaway: r`Direções diferentes: subtraia como vetores.`,
      }),
      exm(r`Avião com $250$ km/h em relação ao ar, vento de $50$ km/h de oeste para leste. Rumo para voar para o norte?`, r`O avião aponta um pouco para oeste, para anular o vento.`, [r`Componente leste-oeste do avião deve cancelar os $50$ km/h do vento: $250\sin\alpha=50$.`, r`$\sin\alpha=0{,}2\Rightarrow\alpha\approx11{,}5°$, a oeste do norte.`], r`$\approx11{,}5°$ a oeste do norte`, {
        pitfalls: [r`Usar $\tan\alpha=\frac{50}{250}$: o módulo $250$ é a **hipotenusa** (velocidade em relação ao ar), não um cateto.`],
        takeaway: r`Para seguir reto com vento lateral, aponte contra o vento: $\sin\alpha=\frac{v_{vento}}{v_{\text{avião}}}$.`,
      }),
    ],
    [
      exm(r`No caso anterior, qual a velocidade em relação ao solo?`, r`Sobra a componente norte do avião.`, [r`$v_{solo}=\sqrt{250^2-50^2}=\sqrt{60000}\approx245$ km/h.`], r`$\approx245$ km/h`, {
        takeaway: r`Compensar o vento custa velocidade efetiva.`,
      }),
      exm(r`Barco a $5$ m/s quer cruzar um rio de $60$ m com correnteza de $3$ m/s chegando exatamente em frente. Para onde apontar e quanto tempo leva?`, r`Componente rio acima do barco cancela a correnteza.`, [r`$5\sin\alpha=3\Rightarrow\sin\alpha=0{,}6$, $\alpha\approx37°$ rio acima (em relação à perpendicular).`, r`Sobra para atravessar: $5\cos\alpha=4$ m/s.`, r`$t=\frac{60}{4}=15$ s.`], r`$37°$ rio acima, em $15$ s`, {
        takeaway: r`Chegar em frente: o barco é a hipotenusa; correnteza e velocidade útil são os catetos.`,
      }),
      exm(r`Dois trens de $100$ m cada, a $20$ e $30$ m/s em sentidos opostos. Tempo para se cruzarem completamente?`, r`Velocidade relativa $50$ m/s; distância $200$ m.`, [r`Do ponto de vista de um trem, o outro vem a $20+30=50$ m/s.`, r`Para cruzar inteiro, a frente de um percorre os dois comprimentos: $200$ m.`, r`$t=\frac{200}{50}=4$ s.`], r`$4$ s`, {
        pitfalls: [r`Usar só $100$ m: é preciso que a traseira de um passe pela traseira do outro.`],
        takeaway: r`Cruzamento: soma dos comprimentos sobre a velocidade relativa.`,
      }),
      exm(r`Em um trem acelerando a $2$ m/s², um passageiro solta uma bola. Que aceleração horizontal ele vê na bola?`, r`Compare com o solo, que é inercial.`, [r`Do solo: depois de solta, nada empurra a bola na horizontal: $a_x=0$.`, r`O trem acelera $+2$ m/s². Aceleração relativa: $0-2=-2$ m/s².`, r`O passageiro vê a bola "ser jogada" para trás, sem força nenhuma: o trem não é inercial.`], r`$2$ m/s² para trás`, {
        takeaway: r`Em referencial acelerado, aparece uma aceleração contrária à dele.`,
      }),
      exm(r`Escada rolante leva uma pessoa parada em $60$ s; andando na escada parada leva $40$ s. Andando na escada em movimento?`, r`As velocidades somam: $\frac L{60}+\frac L{40}$.`, [r`Escada: $\frac L{60}$. Pessoa: $\frac L{40}$.`, r`Juntas: $\frac L{60}+\frac L{40}=\frac{5L}{120}=\frac{L}{24}$.`, r`$t=24$ s.`], r`$24$ s`, {
        pitfalls: [r`Somar os tempos ($100$ s) ou fazer a média ($50$ s).`],
        takeaway: r`Some as velocidades, não os tempos: $\frac1t=\frac1{t_1}+\frac1{t_2}$.`,
      }),
    ],
    [
      exm(r`Barco de velocidade $u$ num rio de largura $L$ e correnteza $w>u$. Qual o menor arrasto rio abaixo possível?`, r`Não dá para chegar em frente. Ângulo ótimo: $\sin\alpha=u/w$.`, [r`Como $w>u$, o barco nunca anula a correnteza.`, r`O melhor é a velocidade resultante ser perpendicular a $\vec u$; isso dá $\sin\alpha=u/w$ (ângulo com a margem a montante).`, r`O arrasto vale $L\frac{\sqrt{w^2-u^2}}{u}$.`], r`$L\sqrt{w^2-u^2}/u$`, {
        understand: r`Desenhe o vetor correnteza e um círculo de raio $u$ na ponta dele: a resultante mais "inclinada" é tangente ao círculo.`,
        takeaway: r`Correnteza mais rápida que o barco: o menor desvio vem da resultante tangente ao círculo de velocidades possíveis.`,
      }),
      exm(r`Um nadador vai e volta $L$ ao longo do rio (correnteza $w$) e outro vai e volta $L$ atravessando (chegando em frente), ambos com velocidade $u$ na água. Quem chega primeiro?`, r`$t_1=\frac{2Lu}{u^2-w^2}$, $t_2=\frac{2L}{\sqrt{u^2-w^2}}$.`, [r`Ao longo: $t_1=\frac{L}{u+w}+\frac{L}{u-w}=\frac{2Lu}{u^2-w^2}$.`, r`Atravessando em frente: velocidade útil $\sqrt{u^2-w^2}$, $t_2=\frac{2L}{\sqrt{u^2-w^2}}$.`, r`$\frac{t_1}{t_2}=\frac{u}{\sqrt{u^2-w^2}}>1$: o que vai ao longo demora mais.`], r`O que atravessa (é a ideia do experimento de Michelson-Morley)`, {
        takeaway: r`Compare tempos pela razão: simplifica muito.`,
      }),
      exm(r`Navio A a $10$ km/h para norte e B a $10$ km/h para leste; B está $10$ km ao norte de A. Menor distância entre eles?`, r`Fique "em cima" de A: veja o movimento de B em relação a A.`, [r`$\vec v_{B/A}=10\hat i-10\hat j$: B anda em diagonal, a $45°$, em direção ao sudeste.`, r`Posição inicial de B em relação a A: $10\hat j$.`, r`A menor distância é a distância de A à reta que B percorre: $10\sin45°\approx7{,}07$ km.`], r`$\approx7{,}07$ km`, {
        understand: r`No referencial de A, A está parado e só B se move, em linha reta: vira um problema de geometria.`,
        takeaway: r`Menor distância entre dois móveis: vá para o referencial de um deles.`,
      }),
      exm(r`Gotas de chuva deixam rastros a $60°$ da vertical na janela lateral de um carro a $20$ m/s. Velocidade da chuva (vertical) em relação ao solo?`, r`No rastro: horizontal $20$ m/s (do carro), vertical $v$ (da chuva).`, [r`$\tan60°=\frac{20}{v}$.`, r`$v=\frac{20}{\sqrt3}\approx11{,}5$ m/s.`], r`$\approx11{,}5$ m/s`, {
        takeaway: r`O rastro na janela mostra a velocidade **relativa** ao carro.`,
      }),
      exm(r`Em um elevador subindo com velocidade constante, uma moeda cai do teto ($2{,}5$ m). Tempo de queda ($g=10$)?`, r`Velocidade constante: referencial inercial, igual a estar parado.`, [r`Dentro do elevador, tudo acontece como se ele estivesse parado.`, r`$2{,}5=5t^2\Rightarrow t^2=0{,}5\Rightarrow t\approx0{,}71$ s.`], r`$\approx0{,}71$ s`, {
        pitfalls: [r`Somar ou subtrair a velocidade do elevador: ela não muda nada lá dentro.`],
        takeaway: r`Velocidade constante não se percebe por dentro; aceleração, sim.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1MCU: Lesson = {
  slug: "movimento-circular-uniforme",
  title: "Movimento Circular Uniforme",
  summary: "Período, frequência, velocidade angular, aceleração centrípeta e transmissão por polias e engrenagens.",
  goals: [
    "Relacionar período, frequência e velocidade angular",
    "Calcular a aceleração centrípeta",
    "Resolver acoplamentos por correia, engrenagem e eixo",
  ],
  sections: [
    {
      id: "grandezas",
      title: "Medindo o giro: período, frequência e velocidade angular",
      blocks: [
        {
          type: "text",
          text: r`No MCU, o corpo dá voltas num círculo sempre com a mesma rapidez. Em vez de perguntar "quantos metros por segundo", é mais natural perguntar "**quanto ele gira** por segundo". Daí as grandezas angulares:`,
        },
        {
          type: "list",
          items: [
            r`**Período $T$:** tempo de uma volta completa (s).`,
            r`**Frequência $f$:** voltas por segundo (Hz). É o inverso do período: $f=1/T$. Em rpm, são voltas por minuto.`,
            r`**Velocidade angular $\omega$:** ângulo percorrido por segundo, em **rad/s**. Uma volta tem $2\pi$ rad, então $\omega=\frac{2\pi}{T}=2\pi f$.`,
          ],
        },
        {
          type: "formula",
          title: "Relações do MCU",
          text: r`$$\omega=\frac{2\pi}{T}=2\pi f,\qquad v=\omega R,\qquad \theta=\theta_0+\omega t$$`,
        },
        {
          type: "text",
          text: r`**Por que $v=\omega R$?** Num disco girando, todos os pontos dão uma volta no mesmo tempo (mesmo $\omega$), mas o ponto da borda percorre um círculo maior. Mais longe do centro, mais rápido. Isso só funciona com o ângulo em **radianos** (é a definição de radiano: arco $=$ raio $\times$ ângulo).`,
        },
        {
          type: "warning",
          text: r`**Rpm não é rad/s.** Converta antes de usar $v=\omega R$: $\omega=\frac{2\pi\cdot\text{rpm}}{60}$. Esquecer essa conversão é o erro mais comum do capítulo.`,
        },
      ],
    },
    {
      id: "centripeta",
      title: "Aceleração centrípeta: por que existe se a rapidez é constante",
      blocks: [
        {
          type: "text",
          text: r`A rapidez não muda, mas a **direção** da velocidade muda o tempo todo, e velocidade é vetor. Logo existe aceleração. Ela aponta sempre **para o centro** (puxa a velocidade para "dentro" da curva) e se chama centrípeta.`,
        },
        {
          type: "formula",
          title: "Aceleração centrípeta",
          text: r`$$a_c=\frac{v^2}{R}=\omega^2R$$ Use a forma com $v$ se conhece a velocidade linear e a forma com $\omega$ se conhece a rotação.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "centrífuga" é uma força que joga para fora? No referencial do chão, **não existe** força para fora. O que existe é a tendência (inércia) de seguir em linha reta; a força real (atrito, tração, normal) puxa para dentro. A sensação de ser "jogado para fora" no carro é o seu corpo querendo seguir reto.`,
        },
      ],
    },
    {
      id: "acoplamentos",
      title: "Polias, correias e engrenagens",
      blocks: [
        {
          type: "text",
          text: r`Problemas de transmissão se resolvem com **duas regras**. O segredo é identificar, em cada ligação, o que é igual:`,
        },
        {
          type: "list",
          items: [
            r`**Correia ou engrenagens encostadas:** a correia não escorrega, então as **bordas** andam juntas: mesma velocidade **linear** $v$. Logo $\omega_1R_1=\omega_2R_2$: a roda menor gira mais rápido.`,
            r`**Mesmo eixo** (presas uma na outra): giram juntas, mesma velocidade **angular** $\omega$. A maior tem borda mais rápida.`,
            r`Com engrenagens, raio é proporcional ao número de dentes: $\omega_1N_1=\omega_2N_2$.`,
          ],
        },
        {
          type: "example",
          statement: r`Um disco de $0{,}2$ m de raio gira a $300$ rpm. Velocidade de um ponto da borda e aceleração centrípeta?`,
          steps: [
            r`**Converta:** $\omega=\frac{2\pi\cdot300}{60}=10\pi\approx31{,}4$ rad/s.`,
            r`**Velocidade linear:** $v=\omega R=31{,}4\cdot0{,}2\approx6{,}28$ m/s.`,
            r`**Centrípeta:** $a_c=\omega^2R=(31{,}4)^2\cdot0{,}2\approx197$ m/s², uns $20g$!`,
          ],
          answer: r`$v\approx6{,}3$ m/s e $a_c\approx197$ m/s²`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Período de $0{,}5$ s. Frequência?`, r`$f=1/T$.`, [r`$f=\frac{1}{0{,}5}=2$ Hz: duas voltas por segundo.`], r`$2$ Hz`, {
        takeaway: r`Período e frequência são inversos.`,
      }),
      exm(r`Frequência de $5$ Hz. Velocidade angular?`, r`$\omega=2\pi f$.`, [r`Cada volta tem $2\pi$ rad; $5$ voltas/s: $\omega=10\pi\approx31{,}4$ rad/s.`], r`$\approx31{,}4$ rad/s`, {
        pitfalls: [r`Responder $5$ rad/s: Hz conta voltas, não radianos.`],
        takeaway: r`$\omega=2\pi f$.`,
      }),
      exm(r`$\omega=4$ rad/s e $R=0{,}5$ m. Velocidade linear?`, r`$v=\omega R$.`, [r`$v=4\cdot0{,}5=2$ m/s.`], r`$2$ m/s`, {
        takeaway: r`$v=\omega R$, com $\omega$ em rad/s.`,
      }),
      exm(r`$v=10$ m/s e $R=5$ m. Aceleração centrípeta?`, r`$a_c=v^2/R$.`, [r`$a_c=\frac{100}{5}=20$ m/s², para o centro.`], r`$20$ m/s²`, {
        takeaway: r`$a_c=v^2/R$ aponta para o centro.`,
      }),
      exm(r`Período do ponteiro dos minutos de um relógio?`, r`Quanto tempo ele leva para dar uma volta?`, [r`O ponteiro dos minutos dá uma volta por hora: $T=60$ min $=3600$ s.`], r`$3600$ s`, {
        pitfalls: [r`Responder $60$ s (esse é o ponteiro dos segundos).`],
        takeaway: r`Período: tempo de **uma volta**, em segundos no SI.`,
      }),
    ],
    [
      exm(r`Velocidade angular da Terra em torno do próprio eixo.`, r`Uma volta por dia: $T=24$ h.`, [r`$T=24\cdot3600=86\,400$ s.`, r`$\omega=\frac{2\pi}{86\,400}\approx7{,}27\times10^{-5}$ rad/s.`], r`$\approx7{,}27\times10^{-5}$ rad/s`, {
        takeaway: r`Passe o período para segundos antes de dividir.`,
      }),
      exm(r`Velocidade de um ponto no equador ($R=6{,}4\times10^6$ m).`, r`$v=\omega R$ com o $\omega$ da Terra.`, [r`$v=7{,}27\times10^{-5}\cdot6{,}4\times10^6\approx465$ m/s.`, r`Cerca de $1670$ km/h, e a gente nem sente.`], r`$\approx465$ m/s`, {
        takeaway: r`Todos os pontos da Terra têm o mesmo $\omega$; $v$ depende da distância ao eixo.`,
      }),
      exm(r`Engrenagem A ($R=10$ cm) a $60$ rpm aciona B ($R=4$ cm). Rotação de B?`, r`Engrenagens encostadas: mesma velocidade na borda.`, [r`$\omega_AR_A=\omega_BR_B\Rightarrow60\cdot10=\omega_B\cdot4$.`, r`$\omega_B=150$ rpm. (Aqui dá para usar rpm direto: a unidade é a mesma dos dois lados.)`], r`$150$ rpm`, {
        pitfalls: [r`Achar que a menor gira mais devagar: é o contrário.`],
        takeaway: r`Contato: $\omega$ inversamente proporcional ao raio.`,
      }),
      exm(r`Roda de bicicleta de raio $0{,}35$ m a $10$ m/s (sem deslizar). Rotação em rpm?`, r`$\omega=v/R$, depois converta.`, [r`$\omega=\frac{10}{0{,}35}\approx28{,}6$ rad/s.`, r`Em rpm: $28{,}6\cdot\frac{60}{2\pi}\approx273$ rpm.`], r`$\approx273$ rpm`, {
        takeaway: r`Rolar sem deslizar: a velocidade do centro da roda é $\omega R$.`,
      }),
      exm(r`Quanto gira (em rad) um disco a $3$ rad/s em $5$ s?`, r`$\Delta\theta=\omega t$.`, [r`$\Delta\theta=3\cdot5=15$ rad.`, r`Em voltas: $\frac{15}{2\pi}\approx2{,}4$.`], r`$15$ rad ($\approx2{,}4$ voltas)`, {
        takeaway: r`Radianos para voltas: divida por $2\pi$.`,
      }),
    ],
    [
      exm(r`Bicicleta: coroa de $20$ cm e catraca de $5$ cm (raios), roda de $35$ cm. Pedalando a $1$ volta/s, velocidade da bicicleta?`, r`Coroa e catraca: corrente (mesmo $v$). Catraca e roda: mesmo eixo (mesmo $\omega$).`, [r`Coroa: $\omega=2\pi$ rad/s. Corrente: $\omega_{cat}\cdot5=2\pi\cdot20\Rightarrow\omega_{cat}=8\pi$ rad/s.`, r`Roda no mesmo eixo da catraca: $\omega_{roda}=8\pi$ rad/s.`, r`$v=8\pi\cdot0{,}35\approx8{,}8$ m/s.`], r`$\approx8{,}8$ m/s`, {
        understand: r`São duas ligações diferentes: identifique a regra de cada uma antes de fazer contas.`,
        takeaway: r`Corrente/correia: mesmo $v$. Eixo: mesmo $\omega$.`,
      }),
      exm(r`Satélite em órbita circular a $7{,}5$ km/s com período de $90$ min. Raio da órbita?`, r`Uma volta: $2\pi R=vT$.`, [r`$T=5400$ s.`, r`$R=\frac{vT}{2\pi}=\frac{7500\cdot5400}{2\pi}\approx6{,}45\times10^6$ m.`, r`Só uns $50$ km acima do raio da Terra: órbita baixa.`], r`$\approx6{,}45\times10^6$ m`, {
        takeaway: r`Em uma volta, a distância é $2\pi R$: $v=\frac{2\pi R}{T}$.`,
      }),
      exm(r`Duas partículas na mesma circunferência: A com período $4$ s, B com $6$ s, mesmo sentido, partindo juntas. Quando se encontram de novo?`, r`A precisa "tirar uma volta" de vantagem.`, [r`Em voltas/s: A faz $\frac14$, B faz $\frac16$. A ganha $\frac14-\frac16=\frac1{12}$ volta por segundo.`, r`Uma volta de vantagem: $t=12$ s.`], r`$12$ s`, {
        takeaway: r`Encontro no mesmo sentido: $\frac1t=\frac1{T_A}-\frac1{T_B}$.`,
      }),
      exm(r`Centrífuga com aceleração de $1000g$ e raio $0{,}1$ m. Rotação em rpm? ($g=9{,}8$)`, r`$a_c=\omega^2R\Rightarrow\omega=\sqrt{a/R}$.`, [r`$a=9800$ m/s²: $\omega=\sqrt{\frac{9800}{0{,}1}}=\sqrt{98\,000}\approx313$ rad/s.`, r`rpm: $313\cdot\frac{60}{2\pi}\approx2990$.`], r`$\approx2990$ rpm`, {
        takeaway: r`Conhecendo $a_c$ e $R$, a rotação sai de $\omega=\sqrt{a_c/R}$.`,
      }),
      exm(r`Aceleração centrípeta da Lua ($R=3{,}84\times10^8$ m, $T=27{,}3$ dias).`, r`$a_c=\omega^2R=\frac{4\pi^2R}{T^2}$.`, [r`$T=27{,}3\cdot86\,400\approx2{,}36\times10^6$ s.`, r`$a_c=\frac{39{,}5\cdot3{,}84\times10^8}{5{,}57\times10^{12}}\approx2{,}7\times10^{-3}$ m/s².`], r`$\approx2{,}7\times10^{-3}$ m/s²`, {
        understand: r`Esse número é cerca de $g/3600$, e a Lua está $60$ raios terrestres longe ($60^2=3600$). Foi assim que Newton testou a lei da gravitação.`,
        takeaway: r`$a_c=\frac{4\pi^2R}{T^2}$ quando o dado é o período.`,
      }),
    ],
    [
      exm(r`Mostre que $a_c=\omega^2R$ derivando $\vec r=R(\cos\omega t\,\hat i+\sin\omega t\,\hat j)$.`, r`Derive duas vezes.`, [r`$\vec v=R\omega(-\sin\omega t\,\hat i+\cos\omega t\,\hat j)$, de módulo $\omega R$.`, r`$\vec a=-R\omega^2(\cos\omega t\,\hat i+\sin\omega t\,\hat j)=-\omega^2\vec r$.`, r`O sinal de menos diz que aponta para o centro; o módulo é $\omega^2R$.`], r`$\vec a=-\omega^2\vec r$`, {
        takeaway: r`$\vec a=-\omega^2\vec r$: sempre para o centro.`,
      }),
      exm(r`Disco com dois furos separados por $30°$ gira a $f$; uma bala atravessa os dois discos coaxiais a $1$ m de distância a $300$ m/s e passa pelos furos. Menor $f$?`, r`No tempo de voo da bala entre os discos, eles giram $30°$.`, [r`Tempo de voo: $t=\frac{1}{300}$ s.`, r`$30°=\frac\pi6$ rad nesse tempo: $\omega=\frac{\pi/6}{1/300}=50\pi$ rad/s.`, r`$f=\frac{\omega}{2\pi}=25$ Hz.`], r`$f=25$ Hz`, {
        understand: r`Os dois discos estão no mesmo eixo e giram juntos. O segundo furo precisa chegar à posição da bala enquanto ela voa.`,
        takeaway: r`Ligue os dois movimentos pelo tempo, como no lançamento.`,
      }),
      exm(r`Ponteiros das horas e dos minutos se sobrepõem ao meio-dia. Quando se sobrepõem de novo?`, r`O dos minutos precisa dar uma volta a mais.`, [r`Em voltas por hora: minutos $1$, horas $\frac1{12}$.`, r`Ganho: $1-\frac1{12}=\frac{11}{12}$ volta/h. Uma volta de vantagem: $t=\frac{12}{11}$ h.`], r`Após $\frac{12}{11}$ h $\approx$ 1 h 5 min 27 s`, {
        takeaway: r`Mesmo raciocínio das partículas na pista: diferença das frequências.`,
      }),
      exm(r`Por que pessoas no equador "pesam" um pouco menos?`, r`Parte da gravidade é usada para fazer a curva.`, [r`No equador, você gira com a Terra: precisa de força resultante para o centro.`, r`A balança marca $N=m(g-\omega^2R)$; $\omega^2R\approx0{,}034$ m/s², cerca de $0{,}3\%$ de $g$.`], r`Cerca de $0{,}34\%$ da gravidade vira centrípeta`, {
        takeaway: r`Movimento circular exige resultante para o centro; ela "come" parte do peso aparente.`,
      }),
      exm(r`Engrenagens A ($20$ dentes), B ($40$ dentes) e C ($10$ dentes) em linha. A gira a $100$ rpm. Rotação de C?`, r`Em cada contato, $\omega N$ se conserva.`, [r`$\omega_AN_A=\omega_BN_B=\omega_CN_C$.`, r`$\omega_C=100\cdot\frac{20}{10}=200$ rpm. B não muda a relação final.`, r`Sentido: cada contato inverte; dois contatos, mesmo sentido de A.`], r`$200$ rpm (no mesmo sentido de A)`, {
        takeaway: r`Engrenagem intermediária só troca o sentido, não a relação de rotação.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1CircularAcelerado: Lesson = {
  slug: "movimento-circular-acelerado",
  title: "Movimento Circular Acelerado",
  summary: "Aceleração angular, equações análogas ao MRUV e as componentes tangencial e centrípeta.",
  goals: [
    "Aplicar as equações com aceleração angular constante",
    "Relacionar grandezas angulares e lineares",
    "Compor aceleração tangencial e centrípeta",
  ],
  sections: [
    {
      id: "mcuv",
      title: "Quando o giro acelera: o MRUV angular",
      blocks: [
        {
          type: "text",
          text: r`Um ventilador ligando ou um motor desligando não giram com $\omega$ constante. A **aceleração angular** $\alpha=\frac{d\omega}{dt}$ (rad/s²) mede quanto a velocidade angular muda por segundo. A boa notícia: se $\alpha$ é constante, as equações são **exatamente as do MRUV**, só trocando as letras.`,
        },
        {
          type: "list",
          items: [
            r`$x\to\theta$ (posição vira ângulo)`,
            r`$v\to\omega$ (velocidade vira velocidade angular)`,
            r`$a\to\alpha$ (aceleração vira aceleração angular)`,
          ],
        },
        {
          type: "formula",
          title: "Equações do MCUV",
          text: r`$$\omega=\omega_0+\alpha t,\qquad \theta=\theta_0+\omega_0t+\tfrac12\alpha t^2,\qquad \omega^2=\omega_0^2+2\alpha\Delta\theta,\qquad \Delta\theta=\frac{\omega_0+\omega}{2}t$$ O mesmo raciocínio de "escolher a equação que não tem a grandeza que falta" funciona aqui.`,
        },
        {
          type: "warning",
          text: r`**Voltas, rpm e radianos:** as equações pedem rad, rad/s e rad/s². Se o problema fala em voltas, converta ($1$ volta $=2\pi$ rad) ou use todas as grandezas em voltas e voltas/s, **sem misturar**.`,
        },
      ],
    },
    {
      id: "linear",
      title: "Do giro para o ponto: as duas acelerações",
      blocks: [
        {
          type: "formula",
          title: "Ligação com o movimento linear",
          text: r`$$s=R\theta,\qquad v=R\omega,\qquad a_t=R\alpha,\qquad a_c=\omega^2R=\frac{v^2}{R}$$`,
        },
        {
          type: "text",
          text: r`Um ponto de um disco que acelera tem **duas** acelerações ao mesmo tempo, perpendiculares entre si:`,
        },
        {
          type: "list",
          items: [
            r`**Tangencial** $a_t=R\alpha$: ao longo da borda, muda a rapidez. Existe só se $\omega$ está mudando.`,
            r`**Centrípeta** $a_c=\omega^2R$: para o centro, muda a direção. Existe sempre que há giro, e cresce à medida que $\omega$ aumenta.`,
          ],
        },
        {
          type: "formula",
          title: "Aceleração total",
          text: r`$$a=\sqrt{a_t^2+a_c^2}$$ Como são perpendiculares, combine por Pitágoras, nunca somando direto.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "aceleração angular constante significa aceleração constante?" **Não.** $a_t$ fica constante, mas $a_c=\omega^2R$ cresce com o tempo. A aceleração total muda de módulo e de direção.`,
        },
        {
          type: "example",
          statement: r`Um motor sai do repouso e chega a $120$ rad/s em $6$ s. Aceleração angular e voltas dadas?`,
          steps: [
            r`**Aceleração angular:** $\alpha=\frac{\Delta\omega}{\Delta t}=\frac{120}{6}=20$ rad/s².`,
            r`**Ângulo:** do repouso, $\Delta\theta=\frac12\alpha t^2=\frac12\cdot20\cdot36=360$ rad.`,
            r`**Voltas:** $\frac{360}{2\pi}\approx57$ voltas.`,
          ],
          answer: r`$\alpha=20$ rad/s² e $\approx57$ voltas`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Roda passa de $10$ a $30$ rad/s em $4$ s. Aceleração angular?`, r`$\alpha=\Delta\omega/\Delta t$.`, [r`$\alpha=\frac{30-10}{4}=5$ rad/s².`], r`$5$ rad/s²`, {
        takeaway: r`Mesma conta da aceleração média, com grandezas angulares.`,
      }),
      exm(r`$\alpha=2$ rad/s² a partir do repouso. $\omega$ após $5$ s?`, r`$\omega=\omega_0+\alpha t$, com $\omega_0=0$.`, [r`$\omega=0+2\cdot5=10$ rad/s.`], r`$10$ rad/s`, {
        takeaway: r`$\omega=\omega_0+\alpha t$ é o $v=v_0+at$ do giro.`,
      }),
      exm(r`$\alpha=4$ rad/s², $R=0{,}5$ m. Aceleração tangencial?`, r`$a_t=R\alpha$.`, [r`$a_t=0{,}5\cdot4=2$ m/s².`], r`$2$ m/s²`, {
        takeaway: r`Para passar de angular para linear, multiplique por $R$.`,
      }),
      exm(r`Quantos radianos tem uma volta?`, r`Comprimento da circunferência dividido pelo raio.`, [r`$\frac{2\pi R}{R}=2\pi$ rad.`], r`$2\pi$ rad`, {
        takeaway: r`$1$ volta $=2\pi$ rad $=360°$.`,
      }),
      exm(r`Ventilador desligado vai de $20$ rad/s a $0$ em $10$ s. Aceleração angular?`, r`Está freando: $\alpha$ negativa.`, [r`$\alpha=\frac{0-20}{10}=-2$ rad/s².`], r`$-2$ rad/s²`, {
        takeaway: r`Frenagem: $\alpha$ com sinal oposto a $\omega$.`,
      }),
    ],
    [
      exm(r`Mesmo ventilador: quantos radianos gira até parar?`, r`$\Delta\theta=\frac{\omega_0+\omega}2t$.`, [r`$\Delta\theta=\frac{20+0}{2}\cdot10=100$ rad (cerca de $16$ voltas).`], r`$100$ rad`, {
        takeaway: r`Com $\alpha$ constante, use a média das velocidades angulares.`,
      }),
      exm(r`Disco a $\omega=6$ rad/s com $\alpha=8$ rad/s², ponto a $0{,}5$ m. Aceleração total?`, r`$a_t=R\alpha=4$, $a_c=\omega^2R=18$.`, [r`$a_t=0{,}5\cdot8=4$ m/s².`, r`$a_c=36\cdot0{,}5=18$ m/s².`, r`$a=\sqrt{16+324}\approx18{,}4$ m/s².`], r`$\approx18{,}4$ m/s²`, {
        pitfalls: [r`Somar $4+18=22$: as componentes são perpendiculares.`],
        takeaway: r`$a=\sqrt{a_t^2+a_c^2}$.`,
      }),
      exm(r`Roda de raio $0{,}3$ m freia de $15$ m/s a $0$ em $3$ s. Aceleração angular?`, r`Passe a velocidade linear para angular: $\omega_0=v/R$.`, [r`$\omega_0=\frac{15}{0{,}3}=50$ rad/s.`, r`$\alpha=\frac{0-50}{3}\approx-16{,}7$ rad/s².`], r`$\approx-16{,}7$ rad/s²`, {
        takeaway: r`Converta tudo para angular (ou tudo para linear) antes de aplicar as equações.`,
      }),
      exm(r`Do repouso, $\alpha=3$ rad/s². Quantas voltas em $4$ s?`, r`$\Delta\theta=\frac12\alpha t^2$, depois divida por $2\pi$.`, [r`$\Delta\theta=\frac12\cdot3\cdot16=24$ rad.`, r`$\frac{24}{2\pi}\approx3{,}8$ voltas.`], r`$\approx3{,}8$ voltas`, {
        takeaway: r`Ângulo em rad $\div2\pi=$ número de voltas.`,
      }),
      exm(r`$\omega$ vai de $0$ a $40$ rad/s em $100$ rad. Aceleração angular?`, r`Sem tempo: Torricelli angular.`, [r`$\omega^2=\omega_0^2+2\alpha\Delta\theta\Rightarrow1600=2\alpha\cdot100$.`, r`$\alpha=8$ rad/s².`], r`$8$ rad/s²`, {
        takeaway: r`Torricelli também vale no giro: $\omega^2=\omega_0^2+2\alpha\Delta\theta$.`,
      }),
    ],
    [
      exm(r`Carro numa curva de $50$ m acelerando: $v=10$ m/s e $a_t=1{,}5$ m/s². Aceleração total?`, r`$a_c=v^2/R=2$.`, [r`$a_c=\frac{100}{50}=2$ m/s².`, r`$a=\sqrt{2^2+1{,}5^2}=\sqrt{6{,}25}=2{,}5$ m/s².`], r`$2{,}5$ m/s²`, {
        takeaway: r`Curva acelerando: centrípeta da curva, tangencial do pedal.`,
      }),
      exm(r`Do repouso com $\alpha$ constante: em que ângulo $a_c=a_t$?`, r`$\omega^2=2\alpha\theta$; iguale $\omega^2R=\alpha R$.`, [r`$a_c=\omega^2R$ e, do repouso, $\omega^2=2\alpha\theta$: $a_c=2\alpha\theta R$.`, r`$a_t=\alpha R$. Igualando: $2\alpha\theta R=\alpha R\Rightarrow\theta=0{,}5$ rad.`], r`$\theta=0{,}5$ rad`, {
        takeaway: r`Do repouso: $a_c/a_t=2\theta$, não depende de $\alpha$ nem de $R$.`,
      }),
      exm(r`$\theta(t)=2t^3-t$ (rad). Aceleração angular em $t=1$ s.`, r`Derive duas vezes.`, [r`$\omega=\frac{d\theta}{dt}=6t^2-1$.`, r`$\alpha=\frac{d\omega}{dt}=12t$; em $t=1$: $12$ rad/s².`], r`$12$ rad/s²`, {
        pitfalls: [r`Usar as equações de $\alpha$ constante: aqui $\alpha$ varia.`],
        takeaway: r`Com $\theta(t)$ dado, derive, como em cinemática linear.`,
      }),
      exm(r`CD acelera de $200$ a $500$ rpm em $2$ s. Quantas voltas nesse tempo?`, r`Rotação média $\times$ tempo (em minutos ou passando para voltas/s).`, [r`Média: $\frac{200+500}{2}=350$ rpm $=\frac{350}{60}$ voltas/s.`, r`Em $2$ s: $\frac{350}{60}\cdot2\approx11{,}7$ voltas.`], r`$\approx11{,}7$ voltas`, {
        takeaway: r`Dá para trabalhar em voltas direto, desde que tudo esteja em voltas.`,
      }),
      exm(r`Uma roda dá $40$ voltas freando uniformemente de $600$ rpm até parar. Tempo de frenagem?`, r`$\Delta\theta=\frac{\omega_0+0}2t$.`, [r`$600$ rpm $=10$ voltas/s.`, r`$40=\frac{10+0}{2}t=5t\Rightarrow t=8$ s.`], r`$8$ s`, {
        takeaway: r`Frenagem uniforme até parar: a rotação média é metade da inicial.`,
      }),
    ],
    [
      exm(r`$\alpha=-k\omega$. Ache $\omega(t)$ e o ângulo total até parar.`, r`$\frac{d\omega}{dt}=-k\omega$: separe variáveis.`, [r`$\frac{d\omega}{\omega}=-k\,dt\Rightarrow\omega=\omega_0e^{-kt}$.`, r`$\theta_{total}=\int_0^\infty\omega_0e^{-kt}dt=\frac{\omega_0}{k}$.`], r`$\omega=\omega_0e^{-kt}$ e $\theta_{total}=\omega_0/k$`, {
        takeaway: r`Freio proporcional à velocidade: decaimento exponencial, ângulo total finito.`,
      }),
      exm(r`Do repouso com $\alpha$ constante, mostre que o ângulo entre $\vec a$ e $\vec v$ satisfaz $\tan\phi=2\theta$.`, r`$\vec v$ é tangente; $\tan\phi=a_c/a_t$.`, [r`$\vec v$ é tangente, então $\phi$ é o ângulo entre $\vec a$ e a direção tangencial: $\tan\phi=\frac{a_c}{a_t}$.`, r`$a_c=\omega^2R=2\alpha\theta R$ e $a_t=\alpha R$.`, r`$\tan\phi=\frac{2\alpha\theta R}{\alpha R}=2\theta$.`], r`$\tan\phi=2\theta$`, {
        takeaway: r`No começo a aceleração é quase tangente; com o tempo, vira quase centrípeta.`,
      }),
      exm(r`Uma partícula percorre uma circunferência de $R=2$ m com $s(t)=t^2$ (m). Aceleração total em $t=2$ s.`, r`$v=ds/dt=2t$; $a_t=dv/dt=2$.`, [r`$v=2t$; em $t=2$: $v=4$ m/s. $a_t=2$ m/s².`, r`$a_c=\frac{v^2}R=\frac{16}{2}=8$ m/s².`, r`$a=\sqrt{4+64}\approx8{,}25$ m/s².`], r`$\approx8{,}25$ m/s²`, {
        takeaway: r`Com $s(t)$ ao longo da curva: derive para $v$ e $a_t$; $a_c$ vem de $v^2/R$.`,
      }),
      exm(r`Por que a aceleração de um ponto da roda de um carro freando não aponta para o centro?`, r`Além da centrípeta, há uma componente tangencial.`, [r`Girando, há $a_c$ para o centro.`, r`Freando, $\omega$ diminui: há $a_t$ contra o movimento.`, r`A soma aponta para dentro **e** para trás.`], r`Porque há também aceleração tangencial`, {
        takeaway: r`Aceleração só aponta para o centro quando $\omega$ é constante.`,
      }),
      exm(r`Disco do repouso, $\alpha=2$ rad/s², raio $0{,}5$ m. Quando a aceleração total de um ponto da borda vale $5$ m/s²?`, r`$a_t=1$ fixo; ache o $a_c$ que completa $5$.`, [r`$a_t=R\alpha=1$ m/s². Então $a_c=\sqrt{25-1}=\sqrt{24}\approx4{,}90$ m/s².`, r`$\omega^2\cdot0{,}5=4{,}90\Rightarrow\omega\approx3{,}13$ rad/s.`, r`$t=\frac{\omega}{\alpha}\approx1{,}57$ s.`], r`$t\approx1{,}57$ s`, {
        takeaway: r`Separe: o que é constante ($a_t$) e o que cresce ($a_c$).`,
      }),
    ],
  ],
  moreTopics: [],
};
