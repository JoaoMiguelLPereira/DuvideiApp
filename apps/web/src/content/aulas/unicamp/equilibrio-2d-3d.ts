import type { Lesson } from "../types";

const r = String.raw;

/** Equilíbrio Estático em Corpos de 2 ou 3 Dimensões, da Física 2 da Unicamp. */
export const equilibrioEmCorpos2D3D: Lesson = {
  slug: "equilibrio-estatico-em-corpos-de-2-ou-3-dimensoes",
  title: "Equilíbrio Estático em Corpos de 2 ou 3 Dimensões",
  summary:
    "Torque como vetor, as seis equações de equilíbrio no espaço, centro de gravidade de placas e corpos compostos e sistemas estaticamente indeterminados.",
  goals: [
    "calcular torques como produto vetorial",
    "aplicar as equações de equilíbrio em placas e corpos no espaço",
    "achar o centro de gravidade de corpos compostos",
  ],
  sections: [
    {
      id: "vetorial",
      title: "Torque vetorial e as seis equações",
      blocks: [
        {
          type: "formula",
          title: "Torque em relação a um ponto O",
          text: r`$$\vec\tau=\vec r\times\vec F$$ $\vec r$ vai de $O$ até o ponto onde a força age. No plano, só sobra a componente $\tau_z=xF_y-yF_x$.`,
        },
        {
          type: "formula",
          title: "Equilíbrio no espaço",
          text: r`$$\sum F_x=\sum F_y=\sum F_z=0\qquad\sum\tau_x=\sum\tau_y=\sum\tau_z=0$$ São **seis** equações; num problema plano, sobram **três** ($F_x$, $F_y$ e $\tau_z$).`,
        },
        {
          type: "example",
          statement: r`Uma placa horizontal de $4\times2$ m e $400$ N (centro em $(2,1)$) é sustentada por três cabos verticais nos cantos $A=(0,0)$, $B=(4,0)$ e $C=(0,2)$. Ache as trações.`,
          steps: [
            r`Momentos em torno do eixo $x$ (braços em $y$): $C\cdot2=400\cdot1$, $C=200$ N.`,
            r`Momentos em torno do eixo $y$ (braços em $x$): $B\cdot4=400\cdot2$, $B=200$ N.`,
            r`Forças verticais: $A+B+C=400$, então $A=0$.`,
          ],
          answer: r`$A=0$, $B=200$ N, $C=200$ N`,
        },
      ],
    },
    {
      id: "cg",
      title: "Centro de gravidade e indeterminação",
      blocks: [
        {
          type: "formula",
          title: "Corpo composto",
          text: r`$$\vec r_{cg}=\frac{\sum m_i\vec r_i}{\sum m_i}$$ Divida o corpo em partes simples (retângulos, triângulos), cada uma com seu centro. Um **furo** entra com massa **negativa**.`,
        },
        {
          type: "warning",
          text: r`Uma mesa de **quatro** pernas tem quatro forças desconhecidas e só três equações úteis ($F_z$, $\tau_x$, $\tau_y$): é **estaticamente indeterminada**. Por isso mesas de quatro pernas balançam e banquinhos de três, não.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\vec\tau=\vec r\times\vec F$ com $\vec r=(1,0,0)$ m e $\vec F=(0,10,0)$ N.`,
        hint: r`$\hat x\times\hat y=\hat z$.`,
        steps: [r`$(0\cdot0-0\cdot10,\ 0\cdot0-1\cdot0,\ 1\cdot10-0\cdot0)$.`],
        answer: r`$(0,0,10)$ N·m`,
      },
      {
        statement: r`Quantas equações de equilíbrio independentes há para um corpo rígido no espaço? E no plano?`,
        hint: r`Força e torque, cada um com suas componentes.`,
        steps: [r`Espaço: $3+3$. Plano: $2+1$.`],
        answer: r`$6$ no espaço, $3$ no plano`,
      },
      {
        statement: r`Uma placa em L é formada por um retângulo $2\times1$ (massa $2$, centro $(1;\ 0{,}5)$) e um quadrado $1\times1$ (massa $1$, centro $(0{,}5;\ 1{,}5)$). Onde fica o centro de gravidade?`,
        hint: r`Média ponderada em $x$ e em $y$.`,
        steps: [r`$\bar x=\frac{2+0{,}5}3$, $\bar y=\frac{1+1{,}5}3$.`],
        answer: r`$\approx(0{,}83;\ 0{,}83)$`,
      },
    ],
    [
      {
        statement: r`Uma porta de $2$ m de altura, $1$ m de largura e $200$ N tem duas dobradiças separadas por $1{,}6$ m. Qual a força horizontal em cada dobradiça?`,
        hint: r`O peso age a $0{,}5$ m da linha das dobradiças; torques na dobradiça de baixo.`,
        steps: [r`$H\cdot1{,}6=200\cdot0{,}5$.`],
        answer: r`$62{,}5$ N: a de cima puxa a porta, a de baixo empurra`,
      },
      {
        statement: r`Uma mesa redonda de três pernas, em triângulo equilátero em volta do centro, sustenta só o próprio peso $P$, no centro. Quanto cada perna sustenta?`,
        hint: r`Simetria.`,
        steps: [r`$\frac P3$ cada.`],
        answer: r`$\dfrac P3$`,
      },
      {
        statement: r`Num problema plano, uma força $\vec F=(3,4)$ N age no ponto $(2,1)$ m. Qual o torque em relação à origem?`,
        hint: r`$\tau_z=xF_y-yF_x$.`,
        steps: [r`$2\cdot4-1\cdot3$.`],
        answer: r`$5$ N·m (anti-horário)`,
      },
    ],
    [
      {
        statement: r`Uma placa quadrada $2\times2$ uniforme tem um furo quadrado $1\times1$ no canto $[1,2]\times[1,2]$. Ache o centro de gravidade.`,
        hint: r`Placa cheia (massa $4$, centro $(1,1)$) menos o furo (massa $1$, centro $(1{,}5;\ 1{,}5)$).`,
        steps: [r`$\bar x=\bar y=\frac{4\cdot1-1\cdot1{,}5}{3}=\frac{2{,}5}3$.`],
        answer: r`$\approx(0{,}83;\ 0{,}83)$`,
      },
      {
        statement: r`Uma mesa quadrada de quatro pernas sustenta uma carga fora do centro. Dá para achar a força em cada perna só com estática?`,
        hint: r`Conte incógnitas e equações.`,
        steps: [r`$4$ forças verticais e só $3$ equações ($F_z$, $\tau_x$, $\tau_y$).`],
        answer: r`Não: é estaticamente indeterminada (depende da deformação do piso e das pernas)`,
      },
      {
        statement: r`Na placa de $4\times2$ m e $400$ N sustentada pelos cantos $A=(0,0)$, $B=(4,0)$ e $C=(0,2)$, coloca-se uma carga de $200$ N em $(4,2)$. Ache as trações.`,
        hint: r`Agora há duas cargas: $400$ N em $(2,1)$ e $200$ N em $(4,2)$.`,
        steps: [
          r`Eixo $x$: $C\cdot2=400\cdot1+200\cdot2$, $C=400$ N.`,
          r`Eixo $y$: $B\cdot4=400\cdot2+200\cdot4$, $B=400$ N.`,
          r`$A=600-800=-200$ N: o cabo em $A$ teria que **empurrar**.`,
        ],
        answer: r`$A=-200$ N, $B=C=400$ N: o cabo de $A$ afrouxa e a placa tomba`,
      },
    ],
    [
      {
        statement: r`Um poste vertical de $3$ m tem no topo uma força horizontal $\vec F=(10,20,0)$ N. Qual o torque na base?`,
        hint: r`$\vec r=(0,0,3)$.`,
        steps: [r`$(0\cdot0-3\cdot20,\ 3\cdot10-0\cdot0,\ 0)$.`],
        answer: r`$(-60,\ 30,\ 0)$ N·m`,
      },
      {
        statement: r`Uma placa triangular uniforme de peso $W$ é sustentada nos três vértices. Quanto sustenta cada apoio?`,
        hint: r`O centro de gravidade é a média dos vértices.`,
        steps: [r`Com o peso no baricentro, os apoios $\frac W3$ satisfazem as três equações (e a solução é única).`],
        answer: r`$\dfrac W3$ cada`,
      },
      {
        statement: r`Mostre que, em equilíbrio, se $\sum\vec\tau=\vec0$ em relação a um ponto, vale em relação a qualquer outro.`,
        hint: r`Troque $\vec r_i$ por $\vec r_i-\vec a$ e use $\sum\vec F=\vec0$.`,
        steps: [r`$\sum(\vec r_i-\vec a)\times\vec F_i=\sum\vec r_i\times\vec F_i-\vec a\times\sum\vec F_i$.`],
        answer: r`A diferença é $\vec a\times\sum\vec F=\vec0$`,
      },
    ],
  ],
  moreTopics: ["Estática", "Torque", "Centro de gravidade"],
};
