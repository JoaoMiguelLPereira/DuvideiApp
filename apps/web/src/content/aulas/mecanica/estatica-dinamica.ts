import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const estatica: Lesson = {
  slug: "estatica",
  title: "Estática",
  summary: "Forças, momentos, equilíbrio de corpos rígidos, apoios, cargas distribuídas, centroides e atrito.",
  goals: [
    "Decompor forças e calcular resultantes e momentos",
    "Desenhar o diagrama de corpo livre",
    "Calcular reações de apoio com as equações de equilíbrio",
    "Lidar com cargas distribuídas, centroides e atrito",
  ],
  sections: [
    {
      id: "forcas-momentos",
      title: "Forças e momentos",
      blocks: [
        {
          type: "text",
          text: r`Força é um vetor: tem módulo, direção e sentido. Para somar forças, decomponha cada uma em $x$ e $y$: uma força $F$ que faz ângulo $\theta$ com a horizontal tem componentes $F_x=F\cos\theta$ e $F_y=F\sin\theta$. A **resultante** é a soma das componentes.`,
        },
        {
          type: "formula",
          title: "Momento de uma força",
          text: r`No plano: $M=F\,d$, com $d$ a distância **perpendicular** do ponto à linha de ação da força. Em 3D: $\vec M=\vec r\times\vec F$. Anti-horário costuma ser positivo.`,
        },
        {
          type: "text",
          text: r`Um **binário** são duas forças iguais, opostas e paralelas, separadas por $d$. Ele não empurra o corpo, só gira, e seu momento $Fd$ é o mesmo em relação a qualquer ponto.`,
        },
      ],
    },
    {
      id: "equilibrio",
      title: "Equilíbrio e apoios",
      blocks: [
        {
          type: "formula",
          title: "Equações de equilíbrio no plano",
          text: r`$$\sum F_x=0,\qquad\sum F_y=0,\qquad\sum M_O=0.$$ São três equações, então dá para achar até três incógnitas.`,
        },
        {
          type: "list",
          items: [
            r`**Rolete (apoio móvel):** $1$ reação, perpendicular à superfície.`,
            r`**Pino (apoio fixo):** $2$ reações, horizontal e vertical.`,
            r`**Engaste:** $3$ reações: horizontal, vertical e um momento.`,
          ],
        },
        {
          type: "text",
          text: r`O passo mais importante é o **diagrama de corpo livre (DCL)**: isole o corpo, troque cada apoio pelas suas reações e desenhe todas as forças e momentos aplicados. Com 3 reações bem colocadas, a estrutura é **isostática**; com mais, **hiperestática**.`,
        },
        {
          type: "example",
          statement: r`Viga biapoiada de $6$ m com carga de $12$ kN a $2$ m do apoio $A$. Reações?`,
          steps: [
            r`Momentos em $A$: $R_B\cdot6=12\cdot2$, então $R_B=4$ kN.`,
            r`Forças verticais: $R_A+R_B=12$, então $R_A=8$ kN.`,
          ],
          answer: r`$R_A=8$ kN e $R_B=4$ kN`,
        },
      ],
    },
    {
      id: "distribuidas-atrito",
      title: "Cargas distribuídas, centroides e atrito",
      blocks: [
        {
          type: "text",
          text: r`Uma carga distribuída é trocada por uma força concentrada igual à **área** do diagrama de carga, aplicada no **centroide** dessa área. Retangular $q$ em $L$: $qL$ no meio. Triangular de $0$ a $q$: $\frac{qL}{2}$ a $\frac{2L}{3}$ do lado do zero.`,
        },
        {
          type: "formula",
          title: "Centroide de figuras compostas",
          text: r`$$\bar x=\frac{\sum A_i\,\bar x_i}{\sum A_i},\qquad\bar y=\frac{\sum A_i\,\bar y_i}{\sum A_i}.$$`,
        },
        {
          type: "formula",
          title: "Atrito seco",
          text: r`Enquanto não desliza, $f\le\mu_sN$. Deslizando, $f=\mu_kN$. Num plano inclinado, o bloco começa a escorregar quando $\tan\theta=\mu_s$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resultante de duas forças perpendiculares de $3$ N e $4$ N.`, r`Pitágoras.`, [r`$\sqrt{9+16}$.`], r`$5$ N`),
      ex(r`Momento de uma força de $20$ N aplicada perpendicularmente a $0{,}5$ m do ponto.`, r`$M=Fd$.`, [r`$20\cdot0{,}5$.`], r`$10$ N·m`),
      ex(r`Quais as equações de equilíbrio de um corpo rígido no plano?`, r`Forças e momentos.`, [r`Soma de forças em $x$ e $y$ e soma de momentos nulas.`], r`$\sum F_x=0$, $\sum F_y=0$, $\sum M=0$`),
      ex(r`Quantas reações tem um engaste no plano?`, r`Impede todo movimento.`, [r`Duas forças e um momento.`], r`$3$`),
      ex(r`O que é um diagrama de corpo livre?`, r`Isolar o corpo.`, [r`Desenho do corpo isolado com todas as forças e reações que agem sobre ele.`], r`O corpo isolado com todas as forças`),
    ],
    [
      ex(r`Viga biapoiada de $6$ m com $12$ kN no meio. Reações?`, r`Simetria.`, [r`Cada apoio leva metade.`], r`$6$ kN em cada apoio`),
      ex(r`Viga biapoiada de $6$ m com $12$ kN a $2$ m de $A$. Reações?`, r`Momento em $A$.`, [r`$6R_B=24$; $R_A=12-4$.`], r`$R_A=8$ kN, $R_B=4$ kN`),
      ex(r`Carga uniforme de $4$ kN/m em $5$ m. Resultante e posição.`, r`Área do retângulo.`, [r`$4\cdot5$, no meio.`], r`$20$ kN a $2{,}5$ m`),
      ex(r`Bloco de $100$ N no chão com $\mu_s=0{,}3$. Força horizontal mínima para movê-lo?`, r`$\mu_sN$.`, [r`$0{,}3\cdot100$.`], r`$30$ N`),
      ex(r`Componentes de $100$ N a $30^\circ$ da horizontal.`, r`Cosseno e seno.`, [r`$100\cos30^\circ$ e $100\sin30^\circ$.`], r`$F_x\approx86{,}6$ N, $F_y=50$ N`),
    ],
    [
      ex(r`$\vec r=(2,0,0)$ m e $\vec F=(0,3,0)$ N. Momento?`, r`$\vec r\times\vec F$.`, [r`$\hat i\times\hat j=\hat k$: $2\cdot3$.`], r`$(0,0,6)$ N·m`),
      ex(r`Peso de $200$ N pendurado por dois cabos simétricos, cada um a $30^\circ$ da horizontal. Tração?`, r`Componentes verticais somam o peso.`, [r`$2T\sin30^\circ=200$.`], r`$T=200$ N`),
      ex(r`Viga em balanço de $3$ m com $5$ kN na ponta. Reações no engaste?`, r`Força e momento.`, [r`$V=5$ kN; $M=5\cdot3$.`], r`$V=5$ kN e $M=15$ kN·m`),
      ex(r`Retângulo $2\times4$ de $x=0$ a $2$ unido a um quadrado $2\times2$ de $x=2$ a $4$. Calcule $\bar x$.`, r`Áreas $8$ e $4$, centros $1$ e $3$.`, [r`$\frac{8\cdot1+4\cdot3}{12}=\frac{20}{12}$.`], r`$\bar x=\frac53$`),
      ex(r`Com $\mu_s=0{,}5$, a que inclinação o bloco começa a escorregar?`, r`$\tan\theta=\mu_s$.`, [r`$\arctan0{,}5$.`], r`$\approx26{,}6^\circ$`),
    ],
    [
      ex(r`Viga biapoiada de $4$ m com carga triangular de $0$ (em $A$) a $6$ kN/m (em $B$). Reações?`, r`Resultante $12$ kN a $\frac{2L}{3}$ de $A$.`, [r`$4R_B=12\cdot\frac83=32$.`, r`$R_A=12-8$.`], r`$R_A=4$ kN, $R_B=8$ kN`),
      ex(r`Escada de $5$ m e $200$ N, pé a $3$ m da parede lisa. Atrito mínimo no chão?`, r`Topo a $4$ m; momentos no pé.`, [r`$N_p\cdot4=200\cdot1{,}5$, $N_p=75$ N.`, r`Atrito $=75$ N e normal do chão $=200$ N.`], r`$\mu_s\ge0{,}375$`),
      ex(r`Força de $50$ N aplicada na ponta de um braço de $2$ m, fazendo $30^\circ$ com ele. Momento?`, r`Só a componente perpendicular gira.`, [r`$2\cdot50\sin30^\circ$.`], r`$50$ N·m`),
      ex(r`Binário de forças de $10$ N separadas por $0{,}4$ m. Momento em relação a um ponto qualquer?`, r`Binário não depende do ponto.`, [r`$10\cdot0{,}4$.`], r`$4$ N·m em relação a qualquer ponto`),
      ex(r`Viga com dois apoios de pino. É isostática?`, r`Conte reações e equações.`, [r`$4$ reações e $3$ equações.`], r`Não: hiperestática de grau $1$`),
    ],
  ],
  moreTopics: [],
};

export const dinamica: Lesson = {
  slug: "dinamica",
  title: "Dinâmica",
  summary: "Cinemática, leis de Newton, trabalho e energia, impulso e quantidade de movimento, corpo rígido.",
  goals: [
    "Descrever movimentos retilíneos, de projéteis e circulares",
    "Aplicar a segunda lei de Newton com atrito",
    "Usar energia e quantidade de movimento",
    "Analisar a rotação de corpos rígidos",
  ],
  sections: [
    {
      id: "cinematica",
      title: "Cinemática",
      blocks: [
        {
          type: "formula",
          title: "Aceleração constante",
          text: r`$$v=v_0+at,\qquad x=x_0+v_0t+\tfrac12at^2,\qquad v^2=v_0^2+2a\,\Delta x.$$ Converta sempre: $1$ m/s $=3{,}6$ km/h.`,
        },
        {
          type: "text",
          text: r`**Projéteis:** o movimento horizontal tem velocidade constante e o vertical tem aceleração $-g$. Alcance no mesmo nível: $R=\frac{v_0^2\sin2\theta}{g}$ (máximo a $45^\circ$).`,
        },
        {
          type: "formula",
          title: "Movimento circular",
          text: r`$v=\omega r$ e aceleração centrípeta $a_c=\frac{v^2}{r}=\omega^2r$, apontando para o centro.`,
        },
      ],
    },
    {
      id: "newton-energia",
      title: "Newton, energia e quantidade de movimento",
      blocks: [
        {
          type: "formula",
          title: "Segunda lei",
          text: r`$$\sum\vec F=m\vec a.$$ Faça o diagrama de corpo livre e escreva a equação em cada direção.`,
        },
        {
          type: "list",
          items: [
            r`**Trabalho:** $W=Fd\cos\theta$. **Teorema trabalho-energia:** $W_{total}=\Delta K$, com $K=\frac12mv^2$.`,
            r`**Energia mecânica:** sem atrito, $K+U$ se conserva; $U_g=mgh$ e $U_{mola}=\frac12kx^2$.`,
            r`**Impulso:** $I=F\,\Delta t=\Delta p$, com $p=mv$.`,
            r`**Colisões:** a quantidade de movimento total se conserva. Na perfeitamente inelástica os corpos saem juntos e há perda de energia cinética.`,
          ],
        },
      ],
    },
    {
      id: "corpo-rigido",
      title: "Corpo rígido",
      blocks: [
        {
          type: "formula",
          title: "Rotação",
          text: r`$$\sum M=I\alpha,\qquad K_{rot}=\tfrac12I\omega^2,\qquad L=I\omega.$$ Momentos de inércia: disco ou cilindro maciço $\frac12mR^2$; anel $mR^2$; esfera maciça $\frac25mR^2$; barra pelo centro $\frac1{12}mL^2$.`,
        },
        {
          type: "text",
          text: r`No **rolamento sem deslizar**, $v=\omega R$ e a energia cinética é a soma da translação com a rotação. Sem torque externo, o momento angular $L$ se conserva (a patinadora que fecha os braços gira mais rápido).`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$72$ km/h em m/s.`, r`Divida por $3{,}6$.`, [r`$\frac{72}{3{,}6}$.`], r`$20$ m/s`),
      ex(r`Aceleração centrípeta a $10$ m/s numa curva de raio $5$ m.`, r`$\frac{v^2}{r}$.`, [r`$\frac{100}{5}$.`], r`$20$ m/s²`),
      ex(r`Força para acelerar $2$ kg a $3$ m/s².`, r`$F=ma$.`, [r`$2\cdot3$.`], r`$6$ N`),
      ex(r`Energia cinética de $2$ kg a $3$ m/s.`, r`$\frac12mv^2$.`, [r`$\frac12\cdot2\cdot9$.`], r`$9$ J`),
      ex(r`Quantidade de movimento de $0{,}5$ kg a $4$ m/s.`, r`$p=mv$.`, [r`$0{,}5\cdot4$.`], r`$2$ kg·m/s`),
    ],
    [
      ex(r`Queda livre de $20$ m ($g=10$). Velocidade final e tempo.`, r`$v^2=2gh$.`, [r`$v=\sqrt{400}$; $t=\frac{v}{g}$.`], r`$20$ m/s em $2$ s`),
      ex(r`Alcance de um projétil lançado a $20$ m/s e $30^\circ$ ($g=10$).`, r`$\frac{v_0^2\sin2\theta}{g}$.`, [r`$\frac{400\cdot0{,}866}{10}$.`], r`$\approx34{,}6$ m`),
      ex(r`Bloco de $5$ kg puxado por $20$ N, $\mu_k=0{,}2$, $g=10$. Aceleração?`, r`Atrito $\mu mg$.`, [r`Atrito $=10$ N; $a=\frac{20-10}{5}$.`], r`$2$ m/s²`),
      ex(r`Trabalho de uma força de $10$ N ao longo de $3$ m, a $60^\circ$ do deslocamento.`, r`$Fd\cos\theta$.`, [r`$30\cdot0{,}5$.`], r`$15$ J`),
      ex(r`Bloco desce sem atrito uma rampa de $5$ m de altura ($g=10$). Velocidade embaixo?`, r`$mgh=\frac12mv^2$.`, [r`$v=\sqrt{2\cdot10\cdot5}$.`], r`$10$ m/s`),
    ],
    [
      ex(r`$2$ kg a $3$ m/s batem em $1$ kg parado e saem juntos. Velocidade final e energia perdida?`, r`Conservação de $p$.`, [r`$6=3v$, $v=2$ m/s.`, r`$K$: $9$ J antes e $6$ J depois.`], r`$2$ m/s; perda de $3$ J`),
      ex(r`Mola de $k=200$ N/m comprimida $0{,}1$ m lança $0{,}5$ kg. Velocidade?`, r`$\frac12kx^2=\frac12mv^2$.`, [r`$v=\sqrt{\frac{200\cdot0{,}01}{0{,}5}}$.`], r`$2$ m/s`),
      ex(r`Força média de $100$ N durante $0{,}02$ s. Impulso?`, r`$F\Delta t$.`, [r`$100\cdot0{,}02$.`], r`$2$ N·s`),
      ex(r`Momento de inércia de um disco de $2$ kg e raio $0{,}5$ m.`, r`$\frac12mR^2$.`, [r`$\frac12\cdot2\cdot0{,}25$.`], r`$0{,}25$ kg·m²`),
      ex(r`Velocidade mínima no topo de um loop de raio $2{,}5$ m ($g=10$).`, r`Só o peso faz a centrípeta.`, [r`$mg=\frac{mv^2}{R}$; $v=\sqrt{gR}$.`], r`$5$ m/s`),
    ],
    [
      ex(r`Torque de $10$ N·m num disco de $I=0{,}5$ kg·m². Aceleração angular?`, r`$M=I\alpha$.`, [r`$\frac{10}{0{,}5}$.`], r`$20$ rad/s²`),
      ex(r`Cilindro maciço rola sem deslizar de $3$ m de altura ($g=10$). Velocidade embaixo?`, r`$mgh=\frac12mv^2+\frac12\cdot\frac12mR^2\cdot\frac{v^2}{R^2}$.`, [r`$gh=\frac34v^2$; $v=\sqrt{\frac{4gh}{3}}=\sqrt{40}$.`], r`$\approx6{,}3$ m/s`),
      ex(r`Patinadora reduz o momento de inércia de $4$ para $2$ kg·m², girando a $3$ rad/s. Nova velocidade?`, r`$L$ se conserva.`, [r`$4\cdot3=2\omega$.`], r`$6$ rad/s`),
      ex(r`Período de um pêndulo simples de $1$ m ($g=9{,}8$).`, r`$T=2\pi\sqrt{L/g}$.`, [r`$2\pi\sqrt{0{,}102}$.`], r`$\approx2{,}0$ s`),
      ex(r`Por que, na mesma rampa, uma esfera maciça chega antes de um anel de mesma massa e raio?`, r`Energia dividida entre translação e rotação.`, [r`O anel tem $I$ maior e "gasta" mais energia girando, sobrando menos para a translação.`], r`A esfera tem menor momento de inércia`),
    ],
  ],
  moreTopics: [],
};
