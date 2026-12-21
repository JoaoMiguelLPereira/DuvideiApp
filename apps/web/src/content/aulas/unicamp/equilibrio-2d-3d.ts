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
      id: "ideia-equilibrio",
      title: "Por que força zero não basta?",
      blocks: [
        {
          type: "text",
          text: r`Quando estudamos uma partícula (um ponto sem tamanho), garantir que a soma das forças é zero já basta para ela ficar parada. Mas um corpo real — uma porta, uma placa, um guindaste ou uma mesa — tem tamanho e forma: mesmo que a força resultante seja nula, forças aplicadas em pontos diferentes podem fazer o corpo **girar**.`,
        },
        {
          type: "intuition",
          title: "Translação vs. Rotação",
          text: r`Imagine segurar uma régua pelo meio e empurrar uma ponta para cima com $5\text{ N}$ e a outra ponta para baixo com os mesmos $5\text{ N}$. A soma das forças é $5-5=0$, então o centro da régua não sai do lugar — mas ela **gira** na sua mão. Para existir equilíbrio estático de verdade, o corpo precisa de duas coisas ao mesmo tempo: **não transladar** ($\sum\vec F=\vec 0$) e **não girar** ($\sum\vec\tau=\vec 0$).`,
        },
        {
          type: "recipe",
          title: "O roteiro universal para qualquer problema de equilíbrio",
          steps: [
            r`**Desenhe o diagrama de corpo livre:** isole o corpo e marque todas as forças que atuam sobre ele (peso no centro de gravidade, trações em cabos, reações em apoios e dobradiças).`,
            r`**Escolha um polo $O$ estratégico:** você pode calcular os torques em relação a qualquer ponto $O$, então escolha o ponto por onde passam **mais forças desconhecidas** — ali o braço $\vec r$ é zero e essas incógnitas somem da equação de torque.`,
            r`**Escreva as equações de força e de torque:** monte $\sum\vec F=\vec 0$ e $\sum\vec\tau_O=\vec 0$ (até $3$ equações no plano, ou até $6$ no espaço) e resolva o sistema.`,
          ],
        },
      ],
    },
    {
      id: "vetorial",
      title: "Torque vetorial e as seis equações",
      blocks: [
        {
          type: "text",
          text: r`No plano ($2\text{D}$), basta dizer se uma força gira no sentido horário ou anti-horário. No espaço ($3\text{D}$), isso não chega: um empurrão pode tentar torcer o corpo em torno do eixo $x$, do eixo $y$, do eixo $z$ ou de qualquer eixo inclinado. Por isso, o torque precisa ser um **vetor** definido pelo produto vetorial:`,
        },
        {
          type: "formula",
          title: "Torque em relação a um ponto O",
          text: r`$$\vec\tau = \vec r \times \vec F = \bigl(yF_z - zF_y,\; zF_x - xF_z,\; xF_y - yF_x\bigr)$$`,
        },
        {
          type: "list",
          items: [
            r`**Quem é $\vec r$:** é o vetor posição que vai **do polo $O$ até o ponto onde a força é aplicada** ($\vec r = P_{\text{força}} - O$). Se $O$ for a origem $(0,0,0)$, $\vec r=(x,y,z)$ são as próprias coordenadas do ponto de aplicação.`,
            r`**A ordem importa:** é sempre $\vec r \times \vec F$ (posição primeiro, força depois). Se você inverter para $\vec F \times \vec r$, o sinal de todas as componentes vira ao contrário.`,
            r`**O que cada componente mede:** $\tau_x$ mede a tendência de girar em torno do eixo $x$, $\tau_y$ em torno do eixo $y$ e $\tau_z$ em torno do eixo $z$ (sempre seguindo a regra da mão direita).`,
            r`**Caso plano ($2\text{D}$):** quando $\vec r=(x,y,0)$ e $\vec F=(F_x,F_y,0)$, as componentes $\tau_x$ e $\tau_y$ zeram e sobra apenas $\tau_z = xF_y - yF_x$ ($\tau_z>0$ é giro anti-horário; $\tau_z<0$ é giro horário).`,
          ],
        },
        {
          type: "formula",
          title: "As seis equações de equilíbrio no espaço",
          text: r`$$\sum F_x=0,\quad \sum F_y=0,\quad \sum F_z=0 \qquad\text{e}\qquad \sum\tau_x=0,\quad \sum\tau_y=0,\quad \sum\tau_z=0$$ No espaço são **seis** equações independentes. Num problema puramente plano (eixo $xy$), sobram **três** equações: $\sum F_x=0$, $\sum F_y=0$ e $\sum\tau_z=0$.`,
        },
        {
          type: "compare",
          title: "Não confunda: Problema plano (2D) vs. Espacial (3D)",
          left: {
            label: "No plano xy (2D)",
            tone: "neutral",
            items: [
              r`Forças e posições têm $z=0$ e $F_z=0$.`,
              r`Só existe giro em torno de $z$: $\tau_z = xF_y - yF_x$.`,
              r`Apenas $3$ equações úteis ($F_x$, $F_y$, $\tau_z$).`,
            ],
          },
          right: {
            label: "No espaço (3D)",
            tone: "neutral",
            items: [
              r`Forças e posições podem apontar em $x$, $y$ e $z$.`,
              r`Use o produto vetorial completo $\vec\tau=\vec r\times\vec F$.`,
              r`Até $6$ equações úteis; em placas horizontais com forças só verticais, sobram $3$ ($F_z$, $\tau_x$, $\tau_y$).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Placa horizontal sustentada por três cabos",
          open: true,
          statement: r`Uma placa retangular horizontal de $4\text{ m}\times 2\text{ m}$ e peso $400\text{ N}$ (aplicado no centro $(2,1,0)$) é sustentada por três cabos verticais presos nos cantos $A=(0,0,0)$, $B=(4,0,0)$ e $C=(0,2,0)$. Determine as trações nos três cabos.`,
          understand: r`Todas as forças (as três trações para cima, $A,B,C$, e o peso de $400\text{ N}$ para baixo) apontam na direção $z$. Logo, $\sum F_x=0$, $\sum F_y=0$ e $\sum\tau_z=0$ já dão $0=0$. Restam exatamente **três** equações úteis ($\sum\tau_x=0$, $\sum\tau_y=0$ e $\sum F_z=0$) para **três** incógnitas ($A$, $B$ e $C$).`,
          steps: [
            r`**Escolha o polo na origem $O=(0,0,0)$** (que coincide com o canto $A$): assim a tração $A$ tem $\vec r_A=\vec 0$ e não produz torque nenhum. Para uma força vertical $\vec F=(0,0,F_z)$ aplicada em $(x,y,0)$, a fórmula $\vec\tau=\vec r\times\vec F$ dá $\tau_x = yF_z$ e $\tau_y = -xF_z$.`,
            r`**Equilibre os torques em torno do eixo $x$ ($\sum\tau_x = \sum y_i F_{z,i} = 0$):** os cabos $A$ e $B$ estão sobre o eixo $x$ ($y=0$), então ambos somem! Ficam apenas $C$ (em $y=2$, para cima) e o peso (em $y=1$, para baixo): $$C\cdot 2 - 400\cdot 1 = 0 \implies 2C = 400 \implies C = 200\text{ N}.$$`,
            r`**Equilibre os torques em torno do eixo $y$ ($\sum\tau_y = -\sum x_i F_{z,i} = 0$):** agora $A$ e $C$ estão sobre o eixo $y$ ($x=0$) e somem! Restam $B$ (em $x=4$) e o peso (em $x=2$): $$-B\cdot 4 + 400\cdot 2 = 0 \implies 4B = 800 \implies B = 200\text{ N}.$$`,
            r`**Equilibre as forças verticais ($\sum F_z = 0$):** $$A + B + C - 400 = 0 \implies A + 200 + 200 = 400 \implies A = 0\text{ N}.$$`,
          ],
          answer: r`$A = 0\text{ N}$, $B = 200\text{ N}$, $C = 200\text{ N}$`,
          pitfalls: [
            r`Trocar os braços em $\tau_x$ e $\tau_y$: quem faz girar em torno do **eixo $x$** é a distância ao longo de **$y$**, e quem faz girar em torno do **eixo $y$** é a distância ao longo de **$x$**.`,
          ],
          takeaway: r`Repare no motivo físico de $A=0$: o centro da placa $(2,1)$ fica exatamente no ponto médio entre $B=(4,0)$ e $C=(0,2)$! Só os dois cabos $B$ e $C$ já equilibram o peso simetricamente.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando um torque 3D completo",
          open: true,
          statement: r`Um braço rígido sai da base fixa $O=(0,0,0)$ até a ponta $P=(2,0,3)\text{ m}$, onde atua uma força $\vec F=(0,10,-20)\text{ N}$. Calcule o vetor torque $\vec\tau$ na base $O$.`,
          understand: r`Como nem $\vec r$ nem $\vec F$ estão restritos a um único plano, aplicamos diretamente o produto vetorial $\vec\tau=\vec r\times\vec F$ componente por componente.`,
          steps: [
            r`**Identifique $\vec r$ e $\vec F$:** como o polo é a origem $O=(0,0,0)$, temos $\vec r = (x,y,z) = (2,0,3)\text{ m}$ e $\vec F = (F_x,F_y,F_z) = (0,10,-20)\text{ N}$.`,
            r`**Calcule $\tau_x = yF_z - zF_y$:** $$\tau_x = 0\cdot(-20) - 3\cdot 10 = -30\text{ N}\cdot\text{m}.$$`,
            r`**Calcule $\tau_y = zF_x - xF_z$:** atenção ao sinal duplo no segundo termo: $$\tau_y = 3\cdot 0 - 2\cdot(-20) = 0 + 40 = +40\text{ N}\cdot\text{m}.$$`,
            r`**Calcule $\tau_z = xF_y - yF_x$:** $$\tau_z = 2\cdot 10 - 0\cdot 0 = +20\text{ N}\cdot\text{m}.$$`,
          ],
          answer: r`$\vec\tau = (-30,\; 40,\; 20)\text{ N}\cdot\text{m}$`,
          pitfalls: [
            r`Errar a componente $y$ do determinante: lembre que o termo do meio leva sinal trocado no determinante, o que equivale a escrever $zF_x - xF_z$ (e **não** $xF_z - zF_x$).`,
          ],
          takeaway: r`Dica rápida de conferência: $\vec\tau$ tem de ser perpendicular tanto a $\vec r$ quanto a $\vec F$, então $\vec\tau\cdot\vec r$ e $\vec\tau\cdot\vec F$ devem dar zero. Aqui: $(-30)(2)+40(0)+20(3)=0$ e $(-30)(0)+40(10)+20(-20)=0$. Conferido!`,
        },
        {
          type: "checkpoint",
          question: r`Uma placa retangular horizontal está apoiada no plano $xy$ e sofre apenas forças verticais (ao longo do eixo $z$). Quantas equações de equilíbrio realmente úteis sobram?`,
          options: [
            {
              label: r`Todas as $6$ equações são independentes e úteis`,
              feedback: r`Não exatamente: como não há nenhuma força em $x$ nem em $y$, as somas $\sum F_x=0$, $\sum F_y=0$ e $\sum\tau_z=0$ viram $0=0$ automaticamente e não ajudam a achar as forças.`,
            },
            {
              label: r`Apenas $3$ equações: $\sum F_z=0$, $\sum\tau_x=0$ e $\sum\tau_y=0$`,
              correct: true,
              feedback: r`Perfeito! Forças puramente verticais só equilibram força em $z$ e giros em torno de $x$ e $y$. Por isso conseguimos resolver até $3$ apoios desconhecidos — e travamos quando há $4$ pernas numa mesa.`,
            },
            {
              label: r`Apenas $1$ equação: $\sum F_z=0$`,
              feedback: r`Se você usasse só $\sum F_z=0$, saberia a soma dos apoios, mas não quanto vai para cada um. Os torques $\sum\tau_x=0$ e $\sum\tau_y=0$ são essenciais para distribuir a carga.`,
            },
          ],
        },
      ],
    },
    {
      id: "cg",
      title: "Centro de gravidade e indeterminação",
      blocks: [
        {
          type: "text",
          text: r`Na prática, a gravidade puxa cada pedacinho de uma placa ou barra. Em vez de somar o torque de infinitas partículas, podemos concentrar o peso total $P=Mg$ em um único ponto: o **centro de gravidade (CG)**. Quando o campo gravitacional $g$ é uniforme, o CG coincide com o centro de massa.`,
        },
        {
          type: "formula",
          title: "Centro de gravidade de um corpo composto",
          text: r`$$\vec r_{\text{cg}} = \frac{\sum m_i\,\vec r_i}{\sum m_i} \quad\Longrightarrow\quad \bar x = \frac{\sum m_i x_i}{\sum m_i},\qquad \bar y = \frac{\sum m_i y_i}{\sum m_i},\qquad \bar z = \frac{\sum m_i z_i}{\sum m_i}$$ Para chapas homogêneas (espessura e densidade constantes), a massa $m_i$ é proporcional à **área** $A_i$, então você pode trocar $m_i$ por $A_i$ diretamente.`,
        },
        {
          type: "intuition",
          title: "O truque da massa negativa para furos",
          text: r`Precisa achar o CG de uma chapa com um furo ou recorte? Não perca tempo fatiando a peça em vários pedacinhos ao redor do buraco. Trate o corpo como a **peça inteira** (massa ou área positiva) somada a um **furo com massa (ou área) negativa**. Lembre-se de subtrair o furo tanto no **numerador** quanto no **denominador**!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Chapa retangular com recorte",
          open: true,
          statement: r`De uma chapa uniforme retangular $[0,6]\times[0,2]\text{ m}$ recorta-se um retângulo menor $[4,6]\times[0,1]\text{ m}$. Onde fica o centro de gravidade da peça final?`,
          understand: r`Como a chapa é uniforme, trabalhamos diretamente com as **áreas** no lugar das massas. Vamos subtrair o recorte (parte $2$) da chapa completa (parte $1$).`,
          steps: [
            r`**Calcule área e centro da chapa inteira:** o retângulo $6\times 2$ tem área $A_1 = 6\cdot 2 = 12\text{ m}^2$ e centro em $(x_1,y_1)=(3,1)\text{ m}$.`,
            r`**Calcule área e centro do recorte (com sinal negativo):** o retângulo $[4,6]\times[0,1]$ mede $2\times 1$, então entra como $A_2 = -2\text{ m}^2$, com centro em $(x_2,y_2)=(5,\; 0{,}5)\text{ m}$.`,
            r`**Ache a área total (denominador):** $A_{\text{total}} = 12 - 2 = 10\text{ m}^2$.`,
            r`**Calcule $\bar x$ e $\bar y$ pela média ponderada:** $$\bar x = \frac{12\cdot 3 - 2\cdot 5}{10} = \frac{36-10}{10} = 2{,}6\text{ m},\qquad \bar y = \frac{12\cdot 1 - 2\cdot 0{,}5}{10} = \frac{12-1}{10} = 1{,}1\text{ m}.$$`,
          ],
          answer: r`$\vec r_{\text{cg}} = (2{,}6;\; 1{,}1)\text{ m}$`,
          pitfalls: [
            r`Subtrair o furo no numerador e **esquecer de subtrair no denominador** (dividir por $12$ em vez de $10$).`,
          ],
          takeaway: r`Confira o bom senso físico: como tiramos massa do canto direito inferior, o centro de gravidade fugiu um pouco para a esquerda ($2{,}6 < 3$) e para cima ($1{,}1 > 1$).`,
        },
        {
          type: "text",
          text: r`Mesmo sabendo achar o centro de gravidade e montar todas as equações de equilíbrio, nem sempre a estática sozinha dá a resposta para todas as forças de apoio. Isso acontece quando existem **mais incógnitas do que equações úteis**.`,
        },
        {
          type: "warning",
          text: r`Uma mesa de **quatro** pernas tem quatro forças normais desconhecidas ($N_1,N_2,N_3,N_4$) e só **três** equações úteis ($\sum F_z=0$, $\sum\tau_x=0$, $\sum\tau_y=0$): ela é **estaticamente indeterminada**. Para descobrir quanto cada perna sustenta, seria preciso saber o quanto o piso e as pernas se deformam. É por isso que mesas de quatro pernas balançam em pisos irregulares e banquinhos de três, não.`,
        },
        {
          type: "compare",
          title: "Quando os apoios funcionam vs. Quando há problema",
          left: {
            label: "Determinado e estável",
            tone: "good",
            items: [
              r`$3$ apoios verticais **não alinhados** (como no Exemplo 1): $3$ incógnitas e $3$ equações, solução única.`,
              r`Se todos os cabos derem tração $T\ge 0$, o sistema fica em equilíbrio.`,
            ],
          },
          right: {
            label: "Indeterminado ou inviável",
            tone: "bad",
            items: [
              r`$4$ ou mais apoios verticais: faltam equações (estaticamente indeterminado).`,
              r`$3$ apoios em **linha reta**: não impedem o corpo de tombar para o lado.`,
              r`Se a conta der tração **negativa** num cabo, ele afrouxa (cabo só puxa, não empurra) e o corpo tomba.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Num problema com três cabos verticais sustentando uma placa, a conta do equilíbrio deu $A = -150\text{ N}$, $B = 300\text{ N}$ e $C = 250\text{ N}$. O que significa esse sinal negativo em $A$?`,
          options: [
            {
              label: r`Significa apenas que o cabo $A$ está puxando para cima com $150\text{ N}$`,
              feedback: r`Cuidado! Ao montar $\sum F_z=0$, já assumimos que as trações apontam para cima. Um valor negativo significa que seria preciso uma força para **baixo** (empurrar/comprimir) para manter o equilíbrio.`,
            },
            {
              label: r`Significa que o cabo $A$ teria de empurrar a placa para baixo; como cabos só puxam, ele afrouxa e a placa tomba`,
              correct: true,
              feedback: r`Exato! Um cabo flexível não consegue fazer força de compressão. Se o equilíbrio exige $A<0$, na realidade $A$ fica frouxo ($0\text{ N}$) e a placa gira em torno da linha que liga $B$ e $C$.`,
            },
          ],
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
