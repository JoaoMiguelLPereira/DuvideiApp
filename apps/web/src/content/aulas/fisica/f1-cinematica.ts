import { ex, r } from "../algebra-linear/helpers";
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
      id: "componentes",
      title: "Grandezas, componentes e soma",
      blocks: [
        {
          type: "text",
          text: r`**Escalares** têm só valor e unidade (massa, tempo, energia). **Vetores** têm módulo, direção e sentido (deslocamento, velocidade, força). Unidades do SI: metro, quilograma, segundo.`,
        },
        {
          type: "formula",
          title: "Componentes e módulo",
          text: r`$$\vec A=A_x\hat i+A_y\hat j+A_z\hat k,\qquad A_x=A\cos\theta,\ A_y=A\sin\theta,\qquad |\vec A|=\sqrt{A_x^2+A_y^2+A_z^2}$$ No plano, a direção é $\theta=\arctan\frac{A_y}{A_x}$ (cuidado com o quadrante).`,
        },
        {
          type: "text",
          text: r`Para somar vetores, some componente a componente: $\vec A+\vec B=(A_x+B_x)\hat i+(A_y+B_y)\hat j+(A_z+B_z)\hat k$. Graficamente, é a regra do paralelogramo ou "ponta com cauda".`,
        },
      ],
    },
    {
      id: "produtos",
      title: "Produto escalar e vetorial",
      blocks: [
        {
          type: "formula",
          title: "Produto escalar",
          text: r`$$\vec A\cdot\vec B=AB\cos\phi=A_xB_x+A_yB_y+A_zB_z$$ Dá um número. É zero quando os vetores são perpendiculares.`,
        },
        {
          type: "formula",
          title: "Produto vetorial",
          text: r`$$|\vec A\times\vec B|=AB\sin\phi,\qquad \vec A\times\vec B=\begin{vmatrix}\hat i&\hat j&\hat k\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}$$ Dá um vetor perpendicular aos dois, pela regra da mão direita. $\hat i\times\hat j=\hat k$, e $\vec B\times\vec A=-\vec A\times\vec B$.`,
        },
        {
          type: "example",
          statement: r`$\vec A=3\hat i+4\hat j$ e $\vec B=4\hat i-3\hat j$. Calcule $\vec A\cdot\vec B$ e $\vec A\times\vec B$.`,
          steps: [r`$\vec A\cdot\vec B=12-12=0$: são perpendiculares.`, r`$\vec A\times\vec B=(A_xB_y-A_yB_x)\hat k=(-9-16)\hat k$.`],
          answer: r`$\vec A\cdot\vec B=0$ e $\vec A\times\vec B=-25\hat k$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Módulo de $\vec A=6\hat i+8\hat j$.`, r`Pitágoras.`, [r`$\sqrt{36+64}$.`], r`$10$`),
      ex(r`Componentes de um vetor de módulo $10$ a $30°$ do eixo $x$.`, r`$A\cos\theta$, $A\sin\theta$.`, [r`$10\cdot0{,}866$ e $10\cdot0{,}5$.`], r`$A_x\approx8{,}66$ e $A_y=5$`),
      ex(r`$\vec A=2\hat i+\hat j$, $\vec B=\hat i-3\hat j$. Calcule $\vec A+\vec B$.`, r`Some as componentes.`, [r`$(2+1)\hat i+(1-3)\hat j$.`], r`$3\hat i-2\hat j$`),
      ex(r`Velocidade, massa, força e tempo: quais são vetores?`, r`Precisam de direção?`, [r`Velocidade e força têm direção e sentido.`], r`Velocidade e força`),
      ex(r`Quanto vale $\hat i\times\hat j$?`, r`Regra da mão direita.`, [r`Ciclo $i\to j\to k$.`], r`$\hat k$`),
    ],
    [
      ex(r`Ângulo entre $\vec A=\hat i+\hat j$ e $\vec B=\hat i$.`, r`$\cos\phi=\frac{\vec A\cdot\vec B}{AB}$.`, [r`$\frac{1}{\sqrt2\cdot1}$.`], r`$45°$`),
      ex(r`Direção de $\vec A=-3\hat i+3\hat j$.`, r`Segundo quadrante.`, [r`$\arctan(-1)$ dá $-45°$; somando $180°$.`], r`$135°$ com o eixo $x$`),
      ex(r`$\vec A=2\hat i+3\hat j-\hat k$, $\vec B=\hat i-\hat j+2\hat k$. Calcule $\vec A\cdot\vec B$.`, r`Componente a componente.`, [r`$2-3-2$.`], r`$-3$`),
      ex(r`Uma pessoa anda $3$ km para leste e $4$ km para norte. Deslocamento?`, r`Módulo e direção.`, [r`$\sqrt{9+16}=5$ km; $\arctan\frac43=53{,}1°$.`], r`$5$ km a $53{,}1°$ ao norte do leste`),
      ex(r`Para que valor de $a$ os vetores $a\hat i+2\hat j$ e $4\hat i-6\hat j$ são perpendiculares?`, r`Produto escalar zero.`, [r`$4a-12=0$.`], r`$a=3$`),
    ],
    [
      ex(r`Calcule $(2\hat i+\hat j)\times(\hat i+3\hat k)$.`, r`Determinante.`, [r`$\hat i(1\cdot3-0)-\hat j(2\cdot3-0)+\hat k(0-1)$.`], r`$3\hat i-6\hat j-\hat k$`),
      ex(r`Área do paralelogramo formado por $\vec A=3\hat i$ e $\vec B=2\hat i+4\hat j$.`, r`$|\vec A\times\vec B|$.`, [r`$\vec A\times\vec B=12\hat k$.`], r`$12$`),
      ex(r`Três forças: $10$ N a $0°$, $10$ N a $90°$ e $F$. Qual $F$ equilibra as outras?`, r`Soma zero.`, [r`$\vec F=-(10\hat i+10\hat j)$, módulo $14{,}1$ N.`], r`$14{,}1$ N a $225°$`),
      ex(r`Componente de $\vec A=4\hat i+3\hat j$ na direção de $\hat u=\frac{\hat i+\hat j}{\sqrt2}$.`, r`$\vec A\cdot\hat u$.`, [r`$\frac{7}{\sqrt2}$.`], r`$\approx4{,}95$`),
      ex(r`$|\vec A|=5$, $|\vec B|=3$, $\phi=60°$. Calcule $|\vec A+\vec B|$.`, r`Lei dos cossenos: $A^2+B^2+2AB\cos\phi$.`, [r`$25+9+15=49$.`], r`$7$`),
    ],
    [
      ex(r`Mostre que $|\vec A\times\vec B|^2+(\vec A\cdot\vec B)^2=A^2B^2$.`, r`$\sin^2+\cos^2$.`, [r`$A^2B^2\sin^2\phi+A^2B^2\cos^2\phi=A^2B^2$.`], r`Identidade verificada`),
      ex(r`Volume do paralelepípedo de arestas $\hat i$, $\hat i+\hat j$ e $\hat i+\hat j+\hat k$.`, r`$|\vec A\cdot(\vec B\times\vec C)|$.`, [r`$\vec B\times\vec C=\hat i-\hat j$; $\vec A\cdot(\hat i-\hat j)=1$.`], r`$1$`),
      ex(r`Um avião voa a $200$ km/h para o norte com vento de $50$ km/h para leste. Velocidade em relação ao solo?`, r`Soma vetorial.`, [r`$\sqrt{200^2+50^2}=206$; $\arctan\frac{50}{200}=14°$.`], r`$\approx206$ km/h, $14°$ a leste do norte`),
      ex(r`Ache um vetor unitário perpendicular a $\hat i+\hat j$ e $\hat j+\hat k$.`, r`Produto vetorial e normalize.`, [r`$(\hat i+\hat j)\times(\hat j+\hat k)=\hat i-\hat j+\hat k$; módulo $\sqrt3$.`], r`$\frac{1}{\sqrt3}(\hat i-\hat j+\hat k)$`),
      ex(r`Se $\vec A\cdot\vec B=|\vec A\times\vec B|$, qual o ângulo entre eles?`, r`$\cos\phi=\sin\phi$.`, [r`$\tan\phi=1$.`], r`$45°$`),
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
      id: "definicoes",
      title: "Definições",
      blocks: [
        {
          type: "formula",
          title: "Velocidade e aceleração",
          text: r`$$v_m=\frac{\Delta x}{\Delta t},\quad v=\frac{dx}{dt},\quad a_m=\frac{\Delta v}{\Delta t},\quad a=\frac{dv}{dt}=\frac{d^2x}{dt^2}$$`,
        },
        {
          type: "text",
          text: r`**Deslocamento** é $\Delta x=x_f-x_i$ (pode ser negativo); **distância percorrida** soma todos os trechos, sempre positiva. **Rapidez média** é distância/tempo. Velocidade e aceleração com o mesmo sinal: o móvel acelera; com sinais opostos: freia.`,
        },
      ],
    },
    {
      id: "graficos",
      title: "Gráficos e integração",
      blocks: [
        {
          type: "list",
          items: [
            r`No gráfico $x(t)$, a velocidade é a **inclinação** da reta tangente.`,
            r`No gráfico $v(t)$, a aceleração é a inclinação, e o **deslocamento é a área** sob a curva.`,
            r`Integrando: $v(t)=v_0+\int_0^ta\,dt$ e $x(t)=x_0+\int_0^tv\,dt$.`,
          ],
        },
        {
          type: "example",
          statement: r`$x(t)=2t^3-6t$ (SI). Ache $v$ e $a$ em $t=2$ s e quando o corpo para.`,
          steps: [r`$v=6t^2-6$: em $t=2$, $v=18$ m/s.`, r`$a=12t$: em $t=2$, $a=24$ m/s².`, r`$v=0$: $t^2=1$, $t=1$ s.`],
          answer: r`$v=18$ m/s, $a=24$ m/s² e para em $t=1$ s`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Um carro anda $120$ km em $1{,}5$ h. Velocidade média?`, r`$\Delta x/\Delta t$.`, [r`$120/1{,}5$.`], r`$80$ km/h`),
      ex(r`Converta $72$ km/h para m/s.`, r`Divida por $3{,}6$.`, [r`$72/3{,}6$.`], r`$20$ m/s`),
      ex(r`Velocidade passa de $10$ para $30$ m/s em $4$ s. Aceleração média?`, r`$\Delta v/\Delta t$.`, [r`$20/4$.`], r`$5$ m/s²`),
      ex(r`Um corredor dá uma volta numa pista de $400$ m e volta ao início. Deslocamento e distância?`, r`Início e fim iguais.`, [r`$\Delta x=0$; distância $400$ m.`], r`Deslocamento $0$ e distância $400$ m`),
      ex(r`$x=5+3t$ (SI). Velocidade?`, r`Derivada.`, [r`$dx/dt=3$.`], r`$3$ m/s`),
    ],
    [
      ex(r`$x=4t^2-2t$. Velocidade em $t=3$ s.`, r`$v=8t-2$.`, [r`$24-2$.`], r`$22$ m/s`),
      ex(r`Vai $60$ km a $30$ km/h e volta $60$ km a $60$ km/h. Rapidez média?`, r`Tempo total.`, [r`$2+1=3$ h; $120/3$.`], r`$40$ km/h`),
      ex(r`$v(t)=3t^2$ e $x(0)=2$. Ache $x(2)$.`, r`Integre.`, [r`$x=2+t^3$.`], r`$10$ m`),
      ex(r`Gráfico $v(t)$: $10$ m/s constante por $5$ s. Deslocamento?`, r`Área.`, [r`$10\cdot5$.`], r`$50$ m`),
      ex(r`$v=12-4t$. Quando inverte o sentido?`, r`$v=0$.`, [r`$t=3$ s.`], r`$t=3$ s`),
    ],
    [
      ex(r`$x=t^3-6t^2+9t$. Em que instantes a velocidade é zero?`, r`$v=3t^2-12t+9$.`, [r`$t^2-4t+3=0$.`], r`$t=1$ s e $t=3$ s`),
      ex(r`Mesmo $x(t)$: distância percorrida de $0$ a $3$ s.`, r`Some os trechos entre as paradas.`, [r`$x(0)=0$, $x(1)=4$, $x(3)=0$.`, r`$4+4$.`], r`$8$ m (deslocamento zero)`),
      ex(r`$a=6t$ (SI), $v(0)=2$, $x(0)=0$. Ache $x(2)$.`, r`Integre duas vezes.`, [r`$v=2+3t^2$; $x=2t+t^3$.`], r`$12$ m`),
      ex(r`Velocidade média entre $t=1$ e $t=3$ s para $x=2t^2$.`, r`$\frac{x(3)-x(1)}{2}$.`, [r`$\frac{18-2}{2}$.`], r`$8$ m/s`),
      ex(r`Gráfico $v(t)$: de $0$ a $10$ m/s em $4$ s (reta), depois constante por $6$ s. Deslocamento?`, r`Triângulo + retângulo.`, [r`$\frac12\cdot4\cdot10+10\cdot6=20+60$.`], r`$80$ m`),
    ],
    [
      ex(r`$a=-kv$ com $v(0)=v_0$. Ache $v(t)$.`, r`Separe variáveis.`, [r`$\frac{dv}{v}=-k\,dt$; $\ln\frac v{v_0}=-kt$.`], r`$v=v_0e^{-kt}$`),
      ex(r`No caso anterior, que distância o corpo percorre até parar?`, r`Integre $v$ de $0$ a $\infty$.`, [r`$\int_0^\infty v_0e^{-kt}dt=\frac{v_0}k$.`], r`$v_0/k$`),
      ex(r`$a=-4x$ (SI) com $v=0$ em $x=2$. Velocidade em $x=0$?`, r`$a=v\frac{dv}{dx}$.`, [r`$v\,dv=-4x\,dx$: $\frac{v^2}2=2(4-x^2)$.`], r`$|v|=4$ m/s`),
      ex(r`Um carro faz metade do **tempo** a $40$ e metade a $60$ km/h. Velocidade média?`, r`Tempos iguais.`, [r`Média aritmética.`], r`$50$ km/h`),
      ex(r`$x(t)=A\sin\omega t$. Mostre que $a=-\omega^2x$.`, r`Derive duas vezes.`, [r`$v=A\omega\cos\omega t$; $a=-A\omega^2\sin\omega t$.`], r`$a=-\omega^2x$`),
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
          type: "formula",
          title: "Aceleração constante",
          text: r`$$v=v_0+at,\qquad x=x_0+v_0t+\tfrac12at^2,\qquad v^2=v_0^2+2a\Delta x,\qquad \Delta x=\frac{v_0+v}{2}t$$`,
        },
        {
          type: "text",
          text: r`Escolha um sentido positivo e mantenha. A equação de **Torricelli** ($v^2=v_0^2+2a\Delta x$) é útil quando o tempo não aparece no problema.`,
        },
      ],
    },
    {
      id: "queda",
      title: "Queda livre",
      blocks: [
        {
          type: "text",
          text: r`Sem resistência do ar, todo corpo cai com $g\approx9{,}8$ m/s², para baixo. Com eixo $y$ para cima: $a=-g$. No ponto mais alto de um lançamento vertical, $v=0$ (mas a aceleração continua $-g$).`,
        },
        {
          type: "formula",
          title: "Lançamento vertical",
          text: r`$$t_{subida}=\frac{v_0}{g},\qquad h_{max}=\frac{v_0^2}{2g},\qquad v_{chegada}=v_0\ \text{(mesmo nível)}$$`,
        },
        {
          type: "example",
          statement: r`Uma pedra cai de $45$ m. Tempo de queda e velocidade ao chegar ($g=10$ m/s²)?`,
          steps: [r`$45=5t^2$: $t=3$ s.`, r`$v=gt=30$ m/s.`],
          answer: r`$3$ s e $30$ m/s`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Parte do repouso com $a=2$ m/s². Velocidade após $5$ s?`, r`$v=at$.`, [r`$2\cdot5$.`], r`$10$ m/s`),
      ex(r`Mesmo caso: distância em $5$ s.`, r`$\frac12at^2$.`, [r`$\frac12\cdot2\cdot25$.`], r`$25$ m`),
      ex(r`Carro a $20$ m/s freia com $5$ m/s². Tempo até parar?`, r`$v=v_0+at$.`, [r`$0=20-5t$.`], r`$4$ s`),
      ex(r`Mesmo carro: distância de frenagem.`, r`Torricelli.`, [r`$0=400-10\Delta x$.`], r`$40$ m`),
      ex(r`Objeto solto: velocidade após $2$ s ($g=10$).`, r`$v=gt$.`, [r`$10\cdot2$.`], r`$20$ m/s`),
    ],
    [
      ex(r`Bola lançada para cima a $20$ m/s ($g=10$). Altura máxima?`, r`$v_0^2/2g$.`, [r`$400/20$.`], r`$20$ m`),
      ex(r`Mesma bola: tempo total no ar.`, r`Sobe e desce.`, [r`Subida $2$ s; total $4$ s.`], r`$4$ s`),
      ex(r`Um avião precisa de $60$ m/s para decolar e acelera a $3$ m/s². Pista mínima?`, r`$v^2=2a\Delta x$.`, [r`$\frac{3600}{6}$.`], r`$600$ m`),
      ex(r`Passa de $10$ para $30$ m/s em $100$ m. Aceleração?`, r`Torricelli.`, [r`$900-100=200a$.`], r`$4$ m/s²`),
      ex(r`Distância percorrida no $3$º segundo, partindo do repouso com $a=4$ m/s².`, r`$x(3)-x(2)$.`, [r`$18-8$.`], r`$10$ m`),
    ],
    [
      ex(r`Carro A parte do repouso com $2$ m/s² no instante em que B passa a $20$ m/s constantes. Quando A alcança B?`, r`$t^2=20t$.`, [r`$t=20$ s.`], r`$t=20$ s, a $400$ m`),
      ex(r`Motorista a $30$ m/s reage em $0{,}5$ s e freia a $6$ m/s². Distância total até parar?`, r`Reação + frenagem.`, [r`$15+\frac{900}{12}=15+75$.`], r`$90$ m`),
      ex(r`Pedra largada de um poço; o som volta em $3$ s ($g=10$, som $340$ m/s). Profundidade aproximada?`, r`$t_q+h/340=3$.`, [r`Tente $h=40$: $t_q=2{,}83$, $t_s=0{,}12$: $2{,}95$. $h\approx41$: $2{,}86+0{,}12=2{,}98$.`], r`$\approx41$ m`),
      ex(r`Bola lançada para cima a $15$ m/s do alto de um prédio de $20$ m ($g=10$). Tempo até o chão?`, r`$-20=15t-5t^2$.`, [r`$t^2-3t-4=0$.`], r`$4$ s`),
      ex(r`Duas bolas: uma solta de $80$ m e outra lançada do chão para cima a $40$ m/s no mesmo instante. Quando se encontram?`, r`Soma das distâncias $=80$.`, [r`$5t^2+(40t-5t^2)=80$.`], r`$t=2$ s, a $60$ m do chão`),
    ],
    [
      ex(r`Corpo em MRUV percorre $10$ m no 1º segundo e $30$ m no 3º. Aceleração e velocidade inicial?`, r`$x(1)=v_0+a/2$; $x(3)-x(2)=v_0+2{,}5a$.`, [r`$v_0+0{,}5a=10$; $v_0+2{,}5a=30$.`], r`$a=10$ m/s² e $v_0=5$ m/s`),
      ex(r`Gotas caem de uma torneira a $5$ m de altura em intervalos iguais; quando uma chega ao chão, a 5ª está saindo. Onde está a 2ª? ($g=10$)`, r`Tempo de queda $1$ s; intervalo $0{,}25$ s.`, [r`A 2ª caiu há $0{,}75$ s: $5\cdot0{,}5625=2{,}81$ m.`], r`$\approx2{,}2$ m acima do chão`),
      ex(r`Um trem freia de $v$ a $0$ em $d$. Se a velocidade fosse $2v$, com a mesma aceleração, qual a distância?`, r`$d\propto v^2$.`, [r`Quadruplica.`], r`$4d$`),
      ex(r`Carro a $25$ m/s está $50$ m atrás de um caminhão a $15$ m/s e freia. Aceleração mínima para não bater?`, r`Velocidade relativa $10$ m/s zera em $50$ m.`, [r`$0=100-2a\cdot50$.`], r`$1$ m/s²`),
      ex(r`Mostre que, em queda livre a partir do repouso, as distâncias em segundos sucessivos estão na razão $1:3:5:7$.`, r`$x(n)-x(n-1)$.`, [r`$\frac g2[n^2-(n-1)^2]=\frac g2(2n-1)$.`], r`Proporcionais a $2n-1$: $1,3,5,7\ldots$`),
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
      title: "Cinemática vetorial",
      blocks: [
        {
          type: "formula",
          title: "Vetores posição, velocidade e aceleração",
          text: r`$$\vec r=x\hat i+y\hat j+z\hat k,\qquad \vec v=\frac{d\vec r}{dt},\qquad \vec a=\frac{d\vec v}{dt}$$ Cada componente se trata como um movimento em linha reta independente.`,
        },
        {
          type: "text",
          text: r`A velocidade é sempre **tangente** à trajetória. A aceleração pode ter uma parte **tangencial** (muda o módulo da velocidade) e uma **normal** ou centrípeta (muda a direção).`,
        },
        {
          type: "formula",
          title: "Componentes tangencial e normal",
          text: r`$$a_t=\frac{d|\vec v|}{dt}=\frac{\vec a\cdot\vec v}{v},\qquad a_n=\frac{v^2}{R}=\sqrt{a^2-a_t^2}$$ $R$ é o raio de curvatura da trajetória naquele ponto.`,
        },
        {
          type: "example",
          statement: r`$\vec r=(2t)\hat i+(t^2)\hat j$ (SI). Velocidade, aceleração e equação da trajetória.`,
          steps: [r`$\vec v=2\hat i+2t\hat j$; $\vec a=2\hat j$.`, r`$x=2t$, então $t=x/2$ e $y=x^2/4$.`],
          answer: r`$\vec v=2\hat i+2t\hat j$, $\vec a=2\hat j$, trajetória $y=x^2/4$ (parábola)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\vec r=3t\hat i+4t\hat j$. Módulo da velocidade?`, r`$\vec v=3\hat i+4\hat j$.`, [r`$\sqrt{9+16}$.`], r`$5$ m/s`),
      ex(r`$\vec v=2\hat i+t\hat j$. Aceleração?`, r`Derive.`, [r`$d\vec v/dt$.`], r`$\hat j$ m/s²`),
      ex(r`Partícula vai de $(1,2)$ a $(4,6)$ m em $2$ s. Velocidade média?`, r`$\Delta\vec r/\Delta t$.`, [r`$\frac{3\hat i+4\hat j}{2}$.`], r`$1{,}5\hat i+2\hat j$ m/s ($2{,}5$ m/s)`),
      ex(r`Em movimento circular com módulo de velocidade constante, existe aceleração?`, r`A direção muda.`, [r`Sim, centrípeta.`], r`Sim, a centrípeta`),
      ex(r`$\vec r=t^2\hat i+3\hat j$. Em que direção é o movimento?`, r`Só $x$ varia.`, [r`$y$ constante.`], r`Paralelo ao eixo $x$`),
    ],
    [
      ex(r`$\vec r=(t^3)\hat i+(2t)\hat j$. Velocidade e aceleração em $t=1$.`, r`Derive.`, [r`$\vec v=3t^2\hat i+2\hat j$; $\vec a=6t\hat i$.`], r`$\vec v=3\hat i+2\hat j$, $\vec a=6\hat i$`),
      ex(r`$\vec a=2\hat i$, $\vec v_0=3\hat j$, $\vec r_0=0$. Posição em $t=2$.`, r`Integre por componente.`, [r`$x=t^2=4$; $y=3t=6$.`], r`$4\hat i+6\hat j$ m`),
      ex(r`$\vec r=\cos t\,\hat i+\sin t\,\hat j$. Trajetória?`, r`$x^2+y^2$.`, [r`$\cos^2+\sin^2=1$.`], r`Círculo de raio $1$`),
      ex(r`Velocidade $10$ m/s numa curva de raio $25$ m. Aceleração normal?`, r`$v^2/R$.`, [r`$100/25$.`], r`$4$ m/s²`),
      ex(r`$\vec v=3\hat i+4\hat j$ e $\vec a=2\hat i$. Aceleração tangencial?`, r`$\frac{\vec a\cdot\vec v}{v}$.`, [r`$\frac{6}{5}$.`], r`$1{,}2$ m/s²`),
    ],
    [
      ex(r`Mesmo caso: aceleração normal e raio de curvatura.`, r`$a_n=\sqrt{a^2-a_t^2}$.`, [r`$\sqrt{4-1{,}44}=1{,}6$; $R=\frac{25}{1{,}6}$.`], r`$a_n=1{,}6$ m/s² e $R\approx15{,}6$ m`),
      ex(r`$\vec r=(2t^2)\hat i+(t^2-4t)\hat j$. Quando a velocidade é perpendicular à aceleração?`, r`$\vec v\cdot\vec a=0$.`, [r`$\vec v=4t\hat i+(2t-4)\hat j$; $\vec a=4\hat i+2\hat j$.`, r`$16t+4t-8=0$.`], r`$t=0{,}4$ s`),
      ex(r`$\vec r=(3t)\hat i+(4t-5t^2)\hat j$. Altura máxima ($y$ máximo)?`, r`$v_y=0$.`, [r`$4-10t=0$: $t=0{,}4$; $y=1{,}6-0{,}8$.`], r`$0{,}8$ m`),
      ex(r`Partícula em hélice: $\vec r=\cos t\,\hat i+\sin t\,\hat j+t\hat k$. Módulo da velocidade?`, r`Derive.`, [r`$\vec v=-\sin t\,\hat i+\cos t\,\hat j+\hat k$.`], r`$\sqrt2$ (constante)`),
      ex(r`$\vec v(t)=2t\hat i+3\hat j$ e $\vec r(0)=\hat j$. Posição em $t=3$.`, r`Integre.`, [r`$x=t^2$; $y=1+3t$.`], r`$9\hat i+10\hat j$`),
    ],
    [
      ex(r`Na hélice anterior, calcule $a_t$ e $a_n$.`, r`$|\vec v|$ é constante.`, [r`$a_t=0$; $\vec a=-\cos t\,\hat i-\sin t\,\hat j$, $|\vec a|=1$.`], r`$a_t=0$ e $a_n=1$`),
      ex(r`Raio de curvatura da hélice.`, r`$R=v^2/a_n$.`, [r`$\frac{2}{1}$.`], r`$R=2$`),
      ex(r`$\vec r=t\hat i+t^2\hat j$. Raio de curvatura em $t=0$.`, r`$\vec v=\hat i$, $\vec a=2\hat j$ (perpendiculares).`, [r`$a_n=2$; $R=\frac{1}{2}$.`], r`$R=0{,}5$`),
      ex(r`Mostre que, se $|\vec v|$ é constante, então $\vec a\perp\vec v$.`, r`Derive $\vec v\cdot\vec v$.`, [r`$\frac{d}{dt}(\vec v\cdot\vec v)=2\vec v\cdot\vec a=0$.`], r`$\vec v\cdot\vec a=0$`),
      ex(r`Uma partícula tem $\vec a=-\omega^2\vec r$. Que tipo de movimento pode ser?`, r`Componente a componente: MHS.`, [r`Cada componente oscila: elipse (ou círculo, ou reta).`], r`Trajetória elíptica (círculo como caso particular)`),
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
      id: "projeteis",
      title: "Projéteis",
      blocks: [
        {
          type: "text",
          text: r`Sem ar, o movimento horizontal é **uniforme** ($a_x=0$) e o vertical é **queda livre** ($a_y=-g$). Os dois acontecem ao mesmo tempo e de forma independente; o tempo é o elo entre eles.`,
        },
        {
          type: "formula",
          title: "Equações",
          text: r`$$x=v_0\cos\theta\,t,\qquad y=v_0\sin\theta\,t-\tfrac12gt^2,\qquad y=x\tan\theta-\frac{g x^2}{2v_0^2\cos^2\theta}$$`,
        },
        {
          type: "formula",
          title: "Mesmo nível de lançamento e chegada",
          text: r`$$T=\frac{2v_0\sin\theta}{g},\qquad H=\frac{v_0^2\sin^2\theta}{2g},\qquad R=\frac{v_0^2\sin2\theta}{g}$$ Alcance máximo a $45°$; ângulos complementares ($30°$ e $60°$) dão o mesmo alcance.`,
        },
        {
          type: "example",
          statement: r`Bola chutada a $20$ m/s, $30°$ acima da horizontal ($g=10$). Alcance e altura máxima?`,
          steps: [r`$R=\frac{400\sin60°}{10}=34{,}6$ m.`, r`$H=\frac{400\cdot0{,}25}{20}=5$ m.`],
          answer: r`$R\approx34{,}6$ m e $H=5$ m`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Bola rola de uma mesa de $1{,}25$ m a $2$ m/s ($g=10$). Tempo de queda?`, r`$h=5t^2$.`, [r`$t^2=0{,}25$.`], r`$0{,}5$ s`),
      ex(r`Mesma bola: a que distância da mesa cai?`, r`$x=v_0t$.`, [r`$2\cdot0{,}5$.`], r`$1$ m`),
      ex(r`Componentes de $v_0=10$ m/s a $60°$.`, r`$\cos60°=0{,}5$.`, [r`$v_x=5$; $v_y=8{,}66$.`], r`$v_x=5$ e $v_y\approx8{,}66$ m/s`),
      ex(r`No ponto mais alto de um lançamento oblíquo, quanto vale $v_y$?`, r`Para de subir.`, [r`$v_y=0$; resta $v_x$.`], r`$v_y=0$`),
      ex(r`Qual ângulo dá alcance máximo (mesmo nível)?`, r`$\sin2\theta=1$.`, [r`$2\theta=90°$.`], r`$45°$`),
    ],
    [
      ex(r`$v_0=30$ m/s a $45°$ ($g=10$). Alcance?`, r`$v_0^2/g$.`, [r`$900/10$.`], r`$90$ m`),
      ex(r`$v_0=20$ m/s a $53°$ ($\sin=0{,}8$, $g=10$). Tempo de voo?`, r`$2v_0\sin\theta/g$.`, [r`$\frac{2\cdot16}{10}$.`], r`$3{,}2$ s`),
      ex(r`Mesmo lançamento: altura máxima.`, r`$v_y^2/2g$.`, [r`$\frac{256}{20}$.`], r`$12{,}8$ m`),
      ex(r`Avião a $100$ m/s, a $500$ m de altura, solta um pacote. Onde cai, horizontalmente? ($g=10$)`, r`$t=\sqrt{2h/g}$.`, [r`$t=10$ s; $x=1000$ m.`], r`$1000$ m à frente do ponto de soltura`),
      ex(r`Velocidade do pacote ao chegar ao chão.`, r`$v_y=gt$.`, [r`$v_y=100$; $\sqrt{100^2+100^2}$.`], r`$\approx141$ m/s a $45°$ abaixo da horizontal`),
    ],
    [
      ex(r`Pedra lançada horizontalmente de um penhasco de $80$ m cai a $60$ m da base ($g=10$). Velocidade de lançamento?`, r`$t=4$ s.`, [r`$60/4$.`], r`$15$ m/s`),
      ex(r`Bola lançada a $25$ m/s, $37°$ ($\sin=0{,}6$), de um prédio de $20$ m ($g=10$). Tempo até o chão?`, r`$-20=15t-5t^2$.`, [r`$t^2-3t-4=0$.`], r`$4$ s`),
      ex(r`Mesma bola: alcance horizontal.`, r`$v_x=20$.`, [r`$20\cdot4$.`], r`$80$ m`),
      ex(r`Que outro ângulo dá o mesmo alcance que $20°$?`, r`Complementar.`, [r`$90-20$.`], r`$70°$`),
      ex(r`Para que ângulo o alcance é igual à altura máxima?`, r`$R=H$: $2\sin\theta\cos\theta=\frac{\sin^2\theta}{2}$.`, [r`$\tan\theta=4$.`], r`$\theta\approx76°$`),
    ],
    [
      ex(r`Um jogador lança a bola a $10$ m/s para acertar uma cesta a $3$ m de distância horizontal, na mesma altura. Quais ângulos servem? ($g=10$)`, r`$\sin2\theta=gR/v_0^2$.`, [r`$\sin2\theta=0{,}3$: $2\theta=17{,}5°$ ou $162{,}5°$.`], r`$\theta\approx8{,}7°$ ou $81{,}3°$`),
      ex(r`Mostre que a trajetória de um projétil é uma parábola.`, r`Elimine $t$.`, [r`$t=\frac{x}{v_0\cos\theta}$ em $y$: $y=x\tan\theta-\frac{gx^2}{2v_0^2\cos^2\theta}$, quadrática em $x$.`], r`$y$ é função quadrática de $x$`),
      ex(r`Alcance máximo num plano inclinado para cima de $\alpha$: qual ângulo de lançamento (medido da horizontal)?`, r`Bissetriz entre o plano e a vertical.`, [r`$\theta=45°+\frac\alpha2$.`], r`$\theta=45°+\alpha/2$`),
      ex(r`Um canhão acerta um alvo a $1000$ m de distância e $0$ de altura com $v_0=200$ m/s ($g=10$). Menor tempo de voo?`, r`Ângulo menor: $\sin2\theta=0{,}25$.`, [r`$\theta=7{,}24°$; $T=\frac{2\cdot200\cdot0{,}126}{10}$.`], r`$T\approx5{,}04$ s`),
      ex(r`Macaco solto de um galho no instante do disparo de um dardo apontado para ele. Mostre que o dardo acerta.`, r`Ambos caem $\frac12gt^2$.`, [r`Sem gravidade, o dardo iria em linha reta até o macaco.`, r`Com gravidade, os dois caem a mesma distância $\frac12gt^2$ no mesmo tempo.`], r`O dardo acerta (se tiver alcance)`),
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
      id: "composicao",
      title: "Composição de velocidades",
      blocks: [
        {
          type: "formula",
          title: "Velocidade relativa",
          text: r`$$\vec v_{A/C}=\vec v_{A/B}+\vec v_{B/C},\qquad \vec v_{A/B}=-\vec v_{B/A}$$ Leia "A em relação a C". Os índices de dentro se cancelam.`,
        },
        {
          type: "text",
          text: r`Se $B$ se move com velocidade constante em relação a $C$, as acelerações medidas em $B$ e em $C$ são iguais: os dois são referenciais inerciais equivalentes (relatividade de Galileu).`,
        },
        {
          type: "example",
          statement: r`Um barco com velocidade $4$ m/s em relação à água atravessa um rio de $80$ m com correnteza de $3$ m/s, apontando direto para a outra margem. Tempo de travessia e quanto desce o rio?`,
          steps: [r`Tempo: $80/4=20$ s (só a componente perpendicular atravessa).`, r`Arrasto: $3\cdot20=60$ m. Velocidade em relação à terra: $5$ m/s.`],
          answer: r`$20$ s, descendo $60$ m`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Trem A a $80$ km/h e B a $60$ km/h no mesmo sentido. Velocidade de A em relação a B?`, r`Subtraia.`, [r`$80-60$.`], r`$20$ km/h`),
      ex(r`Mesmos trens em sentidos opostos.`, r`Some.`, [r`$80+60$.`], r`$140$ km/h`),
      ex(r`Pessoa anda a $1$ m/s para a frente num trem a $20$ m/s. Velocidade em relação ao solo?`, r`Soma.`, [r`$20+1$.`], r`$21$ m/s`),
      ex(r`Se $\vec v_{A/B}=5\hat i$, quanto vale $\vec v_{B/A}$?`, r`Oposto.`, [r`$-5\hat i$.`], r`$-5\hat i$`),
      ex(r`Escada rolante a $1$ m/s; pessoa sobe a $1$ m/s em relação aos degraus. Velocidade em relação ao prédio?`, r`Soma.`, [r`$1+1$.`], r`$2$ m/s`),
    ],
    [
      ex(r`Barco a $5$ m/s (em relação à água) desce um rio com correnteza de $2$ m/s e depois sobe. Velocidades em relação à margem?`, r`Soma e diferença.`, [r`$7$ e $3$ m/s.`], r`$7$ m/s descendo e $3$ m/s subindo`),
      ex(r`Barco do exercício anterior percorre $42$ m rio abaixo e volta. Tempo total?`, r`$42/7+42/3$.`, [r`$6+14$.`], r`$20$ s`),
      ex(r`Chuva cai vertical a $8$ m/s; carro anda a $6$ m/s. Velocidade da chuva vista do carro?`, r`$\vec v_{c/carro}=\vec v_c-\vec v_{carro}$.`, [r`$\sqrt{64+36}=10$ m/s.`], r`$10$ m/s, inclinada $37°$ da vertical para trás`),
      ex(r`Dois carros partem do mesmo ponto: um a $30$ m/s para leste e outro a $40$ m/s para norte. Velocidade relativa?`, r`Módulo da diferença.`, [r`$\sqrt{900+1600}$.`], r`$50$ m/s`),
      ex(r`Avião com $250$ km/h em relação ao ar, vento de $50$ km/h de oeste para leste. Rumo para voar para o norte?`, r`Componente leste do avião cancela o vento.`, [r`$\sin\alpha=\frac{50}{250}=0{,}2$.`], r`$\approx11{,}5°$ a oeste do norte`),
    ],
    [
      ex(r`No caso anterior, qual a velocidade em relação ao solo?`, r`Componente norte.`, [r`$\sqrt{250^2-50^2}$.`], r`$\approx245$ km/h`),
      ex(r`Barco a $5$ m/s quer cruzar um rio de $60$ m com correnteza de $3$ m/s chegando exatamente em frente. Para onde apontar e quanto tempo leva?`, r`Componente rio acima cancela a correnteza.`, [r`$\sin\alpha=0{,}6$: $37°$ rio acima; velocidade útil $4$ m/s.`], r`$37°$ rio acima, em $15$ s`),
      ex(r`Dois trens de $100$ m cada, a $20$ e $30$ m/s em sentidos opostos. Tempo para se cruzarem completamente?`, r`Velocidade relativa $50$; distância $200$.`, [r`$200/50$.`], r`$4$ s`),
      ex(r`Em um trem acelerando a $2$ m/s², um passageiro solta uma bola. Que aceleração horizontal ele vê na bola?`, r`Referencial não inercial.`, [r`No solo, a bola não tem aceleração horizontal; o trem tem $+2$.`, r`Relativa: $0-2$.`], r`$2$ m/s² para trás`),
      ex(r`Escada rolante leva uma pessoa parada em $60$ s; andando na escada parada leva $40$ s. Andando na escada em movimento?`, r`Some as velocidades: $\frac L{60}+\frac L{40}$.`, [r`$\frac1t=\frac1{60}+\frac1{40}=\frac{5}{120}$.`], r`$24$ s`),
    ],
    [
      ex(r`Barco de velocidade $u$ num rio de largura $L$ e correnteza $w>u$. Qual o menor arrasto rio abaixo possível?`, r`Não dá para chegar em frente. Ângulo ótimo: $\sin\alpha=u/w$.`, [r`O arrasto mínimo é $L\frac{\sqrt{w^2-u^2}}{u}$.`], r`$L\sqrt{w^2-u^2}/u$`),
      ex(r`Um nadador vai e volta $L$ ao longo do rio (correnteza $w$) e outro vai e volta $L$ atravessando (chegando em frente), ambos com velocidade $u$ na água. Quem chega primeiro?`, r`$t_1=\frac{2Lu}{u^2-w^2}$, $t_2=\frac{2L}{\sqrt{u^2-w^2}}$.`, [r`$\frac{t_1}{t_2}=\frac{u}{\sqrt{u^2-w^2}}>1$.`], r`O que atravessa (é a ideia do experimento de Michelson-Morley)`),
      ex(r`Navio A a $10$ km/h para norte e B a $10$ km/h para leste; B está $10$ km ao norte de A. Menor distância entre eles?`, r`Movimento relativo de B em relação a A.`, [r`$\vec v_{B/A}=10\hat i-10\hat j$; posição inicial $10\hat j$.`, r`Distância do ponto à reta: $10\sin45°$.`], r`$\approx7{,}07$ km`),
      ex(r`Gotas de chuva deixam rastros a $60°$ da vertical na janela lateral de um carro a $20$ m/s. Velocidade da chuva (vertical) em relação ao solo?`, r`$\tan60°=\frac{20}{v}$.`, [r`$v=\frac{20}{\sqrt3}$.`], r`$\approx11{,}5$ m/s`),
      ex(r`Em um elevador subindo com velocidade constante, uma moeda cai do teto ($2{,}5$ m). Tempo de queda ($g=10$)?`, r`Referencial inercial: igual ao parado.`, [r`$2{,}5=5t^2$.`], r`$\approx0{,}71$ s`),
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
      title: "Grandezas angulares",
      blocks: [
        {
          type: "formula",
          title: "Relações do MCU",
          text: r`$$\omega=\frac{2\pi}{T}=2\pi f,\qquad v=\omega R,\qquad a_c=\frac{v^2}{R}=\omega^2R$$ $\theta=\theta_0+\omega t$. A aceleração aponta sempre para o centro.`,
        },
        {
          type: "list",
          items: [
            r`**Correia ou engrenagens em contato:** a velocidade linear da borda é a mesma: $\omega_1R_1=\omega_2R_2$.`,
            r`**Mesmo eixo:** a velocidade angular é a mesma: $\omega_1=\omega_2$.`,
            r`Rotação em rpm: $\omega=\frac{2\pi\cdot\text{rpm}}{60}$.`,
          ],
        },
        {
          type: "example",
          statement: r`Um disco de $0{,}2$ m de raio gira a $300$ rpm. Velocidade de um ponto da borda e aceleração centrípeta?`,
          steps: [r`$\omega=\frac{2\pi\cdot300}{60}=10\pi\approx31{,}4$ rad/s.`, r`$v=31{,}4\cdot0{,}2=6{,}28$ m/s; $a_c=\omega^2R=197$ m/s².`],
          answer: r`$v\approx6{,}3$ m/s e $a_c\approx197$ m/s²`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Período de $0{,}5$ s. Frequência?`, r`$f=1/T$.`, [r`$1/0{,}5$.`], r`$2$ Hz`),
      ex(r`Frequência de $5$ Hz. Velocidade angular?`, r`$2\pi f$.`, [r`$10\pi$.`], r`$\approx31{,}4$ rad/s`),
      ex(r`$\omega=4$ rad/s e $R=0{,}5$ m. Velocidade linear?`, r`$\omega R$.`, [r`$4\cdot0{,}5$.`], r`$2$ m/s`),
      ex(r`$v=10$ m/s e $R=5$ m. Aceleração centrípeta?`, r`$v^2/R$.`, [r`$100/5$.`], r`$20$ m/s²`),
      ex(r`Período do ponteiro dos minutos de um relógio?`, r`Uma volta.`, [r`$60$ min.`], r`$3600$ s`),
    ],
    [
      ex(r`Velocidade angular da Terra em torno do próprio eixo.`, r`$T=24$ h.`, [r`$\frac{2\pi}{86\,400}$.`], r`$\approx7{,}27\times10^{-5}$ rad/s`),
      ex(r`Velocidade de um ponto no equador ($R=6{,}4\times10^6$ m).`, r`$\omega R$.`, [r`$7{,}27\times10^{-5}\cdot6{,}4\times10^6$.`], r`$\approx465$ m/s`),
      ex(r`Engrenagem A ($R=10$ cm) a $60$ rpm aciona B ($R=4$ cm). Rotação de B?`, r`$\omega_AR_A=\omega_BR_B$.`, [r`$60\cdot\frac{10}{4}$.`], r`$150$ rpm`),
      ex(r`Roda de bicicleta de raio $0{,}35$ m a $10$ m/s (sem deslizar). Rotação em rpm?`, r`$\omega=v/R$.`, [r`$\omega=28{,}6$ rad/s; $\cdot\frac{60}{2\pi}$.`], r`$\approx273$ rpm`),
      ex(r`Quanto gira (em rad) um disco a $3$ rad/s em $5$ s?`, r`$\omega t$.`, [r`$15$ rad.`], r`$15$ rad ($\approx2{,}4$ voltas)`),
    ],
    [
      ex(r`Bicicleta: coroa de $20$ cm e catraca de $5$ cm (raios), roda de $35$ cm. Pedalando a $1$ volta/s, velocidade da bicicleta?`, r`Correia liga coroa e catraca; catraca e roda no mesmo eixo.`, [r`$\omega_{cat}=2\pi\cdot\frac{20}{5}=8\pi$; $v=8\pi\cdot0{,}35$.`], r`$\approx8{,}8$ m/s`),
      ex(r`Satélite em órbita circular a $7{,}5$ km/s com período de $90$ min. Raio da órbita?`, r`$R=\frac{vT}{2\pi}$.`, [r`$\frac{7500\cdot5400}{2\pi}$.`], r`$\approx6{,}45\times10^6$ m`),
      ex(r`Duas partículas na mesma circunferência: A com período $4$ s, B com $6$ s, mesmo sentido, partindo juntas. Quando se encontram de novo?`, r`$\omega_A-\omega_B$ dá uma volta.`, [r`$\frac1{t}=\frac14-\frac16=\frac1{12}$.`], r`$12$ s`),
      ex(r`Centrífuga com aceleração de $1000g$ e raio $0{,}1$ m. Rotação em rpm? ($g=9{,}8$)`, r`$\omega=\sqrt{a/R}$.`, [r`$\omega=\sqrt{98\,000}=313$ rad/s.`], r`$\approx2990$ rpm`),
      ex(r`Aceleração centrípeta da Lua ($R=3{,}84\times10^8$ m, $T=27{,}3$ dias).`, r`$\frac{4\pi^2R}{T^2}$.`, [r`$T=2{,}36\times10^6$ s; $\frac{39{,}5\cdot3{,}84\times10^8}{5{,}57\times10^{12}}$.`], r`$\approx2{,}7\times10^{-3}$ m/s²`),
    ],
    [
      ex(r`Mostre que $a_c=\omega^2R$ derivando $\vec r=R(\cos\omega t\,\hat i+\sin\omega t\,\hat j)$.`, r`Derive duas vezes.`, [r`$\vec a=-\omega^2\vec r$; módulo $\omega^2R$ e aponta para o centro.`], r`$\vec a=-\omega^2\vec r$`),
      ex(r`Disco com dois furos separados por $30°$ gira a $f$; uma bala atravessa os dois discos coaxiais a $1$ m de distância a $300$ m/s e passa pelos furos. Menor $f$?`, r`O disco gira $30°$ no tempo de voo.`, [r`$t=1/300$ s; $\frac{\pi/6}{1/300}=50\pi$ rad/s.`], r`$f=25$ Hz`),
      ex(r`Ponteiros das horas e dos minutos se sobrepõem ao meio-dia. Quando se sobrepõem de novo?`, r`Diferença de $\omega$ dá uma volta.`, [r`$\frac1t=\frac1{1}-\frac1{12}$ (em h).`], r`Após $\frac{12}{11}$ h $\approx$ 1 h 5 min 27 s`),
      ex(r`Por que pessoas no equador "pesam" um pouco menos?`, r`Parte da gravidade fornece a centrípeta.`, [r`$a_c=\omega^2R=0{,}034$ m/s², cerca de $0{,}3\%$ de $g$.`], r`Cerca de $0{,}34\%$ da gravidade vira centrípeta`),
      ex(r`Engrenagens A ($20$ dentes), B ($40$ dentes) e C ($10$ dentes) em linha. A gira a $100$ rpm. Rotação de C?`, r`Engrenagens intermediárias não mudam a relação final.`, [r`$\omega_C=100\cdot\frac{20}{10}$.`], r`$200$ rpm (no mesmo sentido de A)`),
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
      title: "Aceleração angular constante",
      blocks: [
        {
          type: "formula",
          title: "Equações do MCUV",
          text: r`$$\omega=\omega_0+\alpha t,\qquad \theta=\theta_0+\omega_0t+\tfrac12\alpha t^2,\qquad \omega^2=\omega_0^2+2\alpha\Delta\theta$$`,
        },
        {
          type: "formula",
          title: "Ligação com o movimento linear",
          text: r`$$s=R\theta,\qquad v=R\omega,\qquad a_t=R\alpha,\qquad a_c=\omega^2R,\qquad a=\sqrt{a_t^2+a_c^2}$$`,
        },
        {
          type: "example",
          statement: r`Um motor sai do repouso e chega a $120$ rad/s em $6$ s. Aceleração angular e voltas dadas?`,
          steps: [r`$\alpha=\frac{120}{6}=20$ rad/s².`, r`$\Delta\theta=\frac12\cdot20\cdot36=360$ rad; voltas $=\frac{360}{2\pi}$.`],
          answer: r`$\alpha=20$ rad/s² e $\approx57$ voltas`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Roda passa de $10$ a $30$ rad/s em $4$ s. Aceleração angular?`, r`$\Delta\omega/\Delta t$.`, [r`$20/4$.`], r`$5$ rad/s²`),
      ex(r`$\alpha=2$ rad/s² a partir do repouso. $\omega$ após $5$ s?`, r`$\alpha t$.`, [r`$2\cdot5$.`], r`$10$ rad/s`),
      ex(r`$\alpha=4$ rad/s², $R=0{,}5$ m. Aceleração tangencial?`, r`$R\alpha$.`, [r`$0{,}5\cdot4$.`], r`$2$ m/s²`),
      ex(r`Quantos radianos tem uma volta?`, r`Circunferência.`, [r`$2\pi$.`], r`$2\pi$ rad`),
      ex(r`Ventilador desligado vai de $20$ rad/s a $0$ em $10$ s. Aceleração angular?`, r`Negativa.`, [r`$-20/10$.`], r`$-2$ rad/s²`),
    ],
    [
      ex(r`Mesmo ventilador: quantos radianos gira até parar?`, r`$\frac{\omega_0+\omega}2t$.`, [r`$10\cdot10$.`], r`$100$ rad`),
      ex(r`Disco a $\omega=6$ rad/s com $\alpha=8$ rad/s², ponto a $0{,}5$ m. Aceleração total?`, r`$a_t=4$, $a_c=18$.`, [r`$\sqrt{16+324}$.`], r`$\approx18{,}4$ m/s²`),
      ex(r`Roda de raio $0{,}3$ m freia de $15$ m/s a $0$ em $3$ s. Aceleração angular?`, r`$\omega_0=50$ rad/s.`, [r`$-50/3$.`], r`$\approx-16{,}7$ rad/s²`),
      ex(r`Do repouso, $\alpha=3$ rad/s². Quantas voltas em $4$ s?`, r`$\frac12\alpha t^2$.`, [r`$24$ rad; $/2\pi$.`], r`$\approx3{,}8$ voltas`),
      ex(r`$\omega$ vai de $0$ a $40$ rad/s em $100$ rad. Aceleração angular?`, r`Torricelli angular.`, [r`$1600=2\alpha\cdot100$.`], r`$8$ rad/s²`),
    ],
    [
      ex(r`Carro numa curva de $50$ m acelerando: $v=10$ m/s e $a_t=1{,}5$ m/s². Aceleração total?`, r`$a_c=2$.`, [r`$\sqrt{2^2+1{,}5^2}$.`], r`$2{,}5$ m/s²`),
      ex(r`Do repouso com $\alpha$ constante: em que ângulo $a_c=a_t$?`, r`$\omega^2=2\alpha\theta$; $\omega^2R=\alpha R$.`, [r`$2\alpha\theta=\alpha$.`], r`$\theta=0{,}5$ rad`),
      ex(r`$\theta(t)=2t^3-t$ (rad). Aceleração angular em $t=1$ s.`, r`Derive duas vezes.`, [r`$\omega=6t^2-1$; $\alpha=12t$.`], r`$12$ rad/s²`),
      ex(r`CD acelera de $200$ a $500$ rpm em $2$ s. Quantas voltas nesse tempo?`, r`Média das rotações × tempo.`, [r`$\frac{350}{60}\cdot2$.`], r`$\approx11{,}7$ voltas`),
      ex(r`Uma roda dá $40$ voltas freando uniformemente de $600$ rpm até parar. Tempo de frenagem?`, r`$\Delta\theta=\frac{\omega_0}2t$.`, [r`$\omega_0=10$ voltas/s; $40=5t$.`], r`$8$ s`),
    ],
    [
      ex(r`$\alpha=-k\omega$. Ache $\omega(t)$ e o ângulo total até parar.`, r`Separe variáveis.`, [r`$\omega=\omega_0e^{-kt}$; $\theta=\int_0^\infty\omega\,dt$.`], r`$\omega=\omega_0e^{-kt}$ e $\theta_{total}=\omega_0/k$`),
      ex(r`Do repouso com $\alpha$ constante, mostre que o ângulo entre $\vec a$ e $\vec v$ satisfaz $\tan\phi=2\theta$.`, r`$\tan\phi=a_c/a_t$.`, [r`$a_c=\omega^2R=2\alpha\theta R$; $a_t=\alpha R$.`], r`$\tan\phi=2\theta$`),
      ex(r`Uma partícula percorre uma circunferência de $R=2$ m com $s(t)=t^2$ (m). Aceleração total em $t=2$ s.`, r`$v=2t$, $a_t=2$.`, [r`$v=4$; $a_c=8$; $\sqrt{4+64}$.`], r`$\approx8{,}25$ m/s²`),
      ex(r`Por que a aceleração de um ponto da roda de um carro freando não aponta para o centro?`, r`Duas componentes.`, [r`Há $a_t$ (oposta ao movimento) além de $a_c$; a soma aponta para dentro e para trás.`], r`Porque há também aceleração tangencial`),
      ex(r`Disco do repouso, $\alpha=2$ rad/s², raio $0{,}5$ m. Quando a aceleração total de um ponto da borda vale $5$ m/s²?`, r`$a_t=1$; $a_c=\sqrt{24}$.`, [r`$\omega^2\cdot0{,}5=4{,}90$; $\omega=3{,}13$; $t=\omega/\alpha$.`], r`$t\approx1{,}57$ s`),
    ],
  ],
  moreTopics: [],
};
