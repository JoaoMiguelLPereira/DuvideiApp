import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de funções de várias variáveis escritas para o Cálculo II da UERJ:
 * diferenciabilidade, reta tangente e reta normal.
 */

export const diferenciabilidade: Lesson = {
  slug: "diferenciabilidade",
  title: "Diferenciabilidade",
  summary:
    "O que é uma função de duas variáveis ser diferenciável, como testar e para que serve a diferencial.",
  goals: [
    "decidir se uma função é diferenciável",
    "entender por que ter derivadas parciais não basta",
    "usar a diferencial para estimar variações e erros",
  ],
  sections: [
    {
      id: "ideia-plano-tangente",
      title: "Da reta tangente ao plano tangente",
      blocks: [
        {
          type: "text",
          text: r`Em Cálculo I, você viu que uma função $y=f(x)$ é derivável em $a$ quando o gráfico, visto bem de perto em $(a,f(a))$, se confunde com uma reta — a **reta tangente**. Com duas variáveis, $z=f(x,y)$ desenha uma superfície no espaço. Quando damos zoom em torno de um ponto $(a,b,f(a,b))$, o equivalente da reta tangente é uma folha plana que encosta suavemente na superfície: o **plano tangente**.`,
        },
        {
          type: "intuition",
          title: "O teste do zoom numa superfície",
          text: r`Imagine a diferença entre olhar de perto para uma colina suave e para a ponta de um cone (ou uma folha amassada com vinco). Na colina suave, quanto mais você aproxima a câmera, mais o terreno parece um plano inclinado. Já na ponta do cone ou em um rasgo da superfície, não importa o quanto você dê zoom: o bico ou o degrau nunca desaparecem. Ser **diferenciável** significa exatamente isso — ter um plano tangente que aproxima a superfície com precisão perto do ponto.`,
        },
        {
          type: "recipe",
          title: "O que você vai dominar nesta aula",
          steps: [
            r`**O significado da diferenciabilidade** e por que apenas calcular $f_x$ e $f_y$ não basta para garantir que o plano tangente existe.`,
            r`**O atalho prático da prova** para decidir rápido quando uma função é diferenciável (sem sofrer com limites toda vez).`,
            r`**A diferencial total $dz$**, usada para estimar variações, aproximar contas difíceis e calcular erros de medição.`,
          ],
        },
      ],
    },
    {
      id: "definicao",
      title: "Definição e critério prático",
      blocks: [
        {
          type: "text",
          text: r`Se saímos do ponto $(a,b)$ e damos pequenos passos $h=\Delta x$ e $k=\Delta y$, o plano tangente prevê que a altura $z$ deve variar aproximadamente $f_x(a,b)\,h + f_y(a,b)\,k$. A diferença entre o valor real da função e o valor previsto por esse plano é o **erro** $E(h,k)$. Para o plano tangente ser uma boa aproximação, não basta esse erro ir a zero — ele precisa encolher **mais rápido** do que a distância $\sqrt{h^2+k^2}$ até o ponto $(a,b)$.`,
        },
        {
          type: "formula",
          title: "Diferenciável em (a, b)",
          text: r`$$f(a+h,b+k)=f(a,b)+f_x(a,b)\,h+f_y(a,b)\,k+E(h,k)\quad\text{com}\quad\lim_{(h,k)\to(0,0)}\frac{E(h,k)}{\sqrt{h^2+k^2}}=0.$$`,
        },
        {
          type: "list",
          items: [
            r`**$(a,b)$** é o ponto onde estamos testando a diferenciabilidade, e **$(h,k)$** é o deslocamento a partir dele.`,
            r`**$f_x(a,b)\,h+f_y(a,b)\,k$** é a variação ao longo do plano tangente.`,
            r`**$E(h,k)$** é o resto (erro) da aproximação linear; dividir por $\sqrt{h^2+k^2}$ mede o erro relativo à distância.`,
          ],
        },
        {
          type: "recipe",
          title: "Como decidir na prova se f é diferenciável em (a, b)",
          steps: [
            r`**Cheque a continuidade:** toda função diferenciável é contínua. Se $\lim_{(x,y)\to(a,b)}f(x,y)\ne f(a,b)$ (ou o limite não existe), pare: $f$ **não** é diferenciável.`,
            r`**Use o critério das parciais contínuas:** calcule $f_x$ e $f_y$. Se as duas existem perto de $(a,b)$ e são **contínuas** em $(a,b)$, pode concluir direto que $f$ é diferenciável. Polinômios, exponenciais, senos, cossenos e combinações deles passam direto fora de divisões por zero ou raízes problemáticas.`,
            r`**Caso suspeito (função definida por partes ou bicos):** se as parciais não são contínuas no ponto, ache $f_x(a,b)$ e $f_y(a,b)$ pela definição e teste o limite de $\dfrac{E(h,k)}{\sqrt{h^2+k^2}}$ quando $(h,k)\to(0,0)$.`,
          ],
        },
        {
          type: "compare",
          title: "Uma variável vs. Duas variáveis",
          left: {
            label: "Em Cálculo I (1 variável)",
            tone: "good",
            items: [
              r`Existir a derivada $f'(a)$ já garante reta tangente e continuidade.`,
              r`Só existem dois lados para chegar em $a$: esquerda e direita.`,
            ],
          },
          right: {
            label: "Em Cálculo II (2 variáveis)",
            tone: "bad",
            items: [
              r`Existir $f_x(a,b)$ e $f_y(a,b)$ **não** garante plano tangente nem continuidade.`,
              r`As parciais só olham ao longo dos eixos $x$ e $y$, ignorando infinitas outras direções (diagonais, parábolas, espirais).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Ter as derivadas parciais **não basta**. Em $f(x,y)=\dfrac{xy}{x^2+y^2}$ (com $f(0,0)=0$), temos $f(h,0)=0$ e $f(0,k)=0$, logo $f_x(0,0)=f_y(0,0)=0$. Mas pela reta $y=x$, $f(x,x)=\dfrac{x^2}{2x^2}=\dfrac12\ne 0$: a função nem sequer é contínua na origem, então é impossível ser diferenciável lá.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Testando um caso suspeito pela definição",
          open: true,
          statement: r`Seja $f(x,y)=\dfrac{x^2y}{x^2+y^2}$ para $(x,y)\ne(0,0)$, com $f(0,0)=0$. Essa função é contínua e tem as duas parciais na origem; verifique pela definição se ela é diferenciável em $(0,0)$.`,
          understand: r`Como a fórmula muda em $(0,0)$, as derivadas parciais podem não ser contínuas lá. Vamos calcular $f_x(0,0)$ e $f_y(0,0)$ pela definição, montar o erro $E(h,k)$ e testar o limite de $E(h,k)/\sqrt{h^2+k^2}$.`,
          steps: [
            r`**Calcule as derivadas parciais em $(0,0)$:** sobre o eixo $x$, $f(h,0)=0$, então $$f_x(0,0)=\lim_{h\to0}\frac{f(h,0)-f(0,0)}{h}=\lim_{h\to0}\frac{0}{h}=0.$$ Da mesma forma, $f(0,k)=0$ dá $f_y(0,0)=0$.`,
            r`**Monte o erro $E(h,k)$** substituindo $(a,b)=(0,0)$ na definição: $$E(h,k)=f(h,k)-f(0,0)-0\cdot h-0\cdot k=\frac{h^2k}{h^2+k^2}.$$`,
            r`**Divida pela distância $\sqrt{h^2+k^2}$:** $$\frac{E(h,k)}{\sqrt{h^2+k^2}}=\frac{h^2k}{(h^2+k^2)\sqrt{h^2+k^2}}=\frac{h^2k}{(h^2+k^2)^{3/2}}.$$`,
            r`**Teste o caminho $k=h$ com $h\to0$:** $$\frac{h^3}{(2h^2)^{3/2}}=\frac{h^3}{2\sqrt{2}\,|h|^3}=\begin{cases}+\dfrac{1}{2\sqrt{2}}, & h>0,\\[6pt]-\dfrac{1}{2\sqrt{2}}, & h<0.\end{cases}$$ O limite não vai a zero (nem existe!).`,
          ],
          answer: r`$f$ **não** é diferenciável em $(0,0)$`,
          pitfalls: [
            r`Achar que, por ser contínua na origem (já que $|f(x,y)|\le |y|\to 0$) e ter $f_x(0,0)=f_y(0,0)=0$, ela automaticamente seria diferenciável.`,
          ],
          takeaway: r`Continuidade + existência de parciais ainda não garante diferenciabilidade. Só as **parciais contínuas** ou o limite $E/\sqrt{h^2+k^2}\to0$ garantem.`,
        },
        {
          type: "checkpoint",
          question: r`Sabemos apenas que $f_x(0,0)=2$ e $f_y(0,0)=-1$ existem. O que podemos garantir sobre $f$ em $(0,0)$?`,
          options: [
            {
              label: r`Que $f$ é diferenciável em $(0,0)$, pois já existem as duas parciais.`,
              feedback: r`Cuidado! Existir $f_x$ e $f_y$ no ponto olha apenas para os dois eixos coordenados e não garante que exista plano tangente.`,
            },
            {
              label: r`Que $f$ é contínua em $(0,0)$, mas pode não ser diferenciável.`,
              feedback: r`Nem a continuidade está garantida! No exemplo $xy/(x^2+y^2)$, as duas parciais valem $0$ na origem, mas a função nem contínua é.`,
            },
            {
              label: r`Ainda não dá para garantir nem continuidade nem diferenciabilidade.`,
              correct: true,
              feedback: r`Exato! Só poderíamos garantir diferenciabilidade (e continuidade) se soubéssemos que $f_x$ e $f_y$ são **contínuas** perto de $(0,0)$, ou testando o limite do erro $E(h,k)$ pela definição.`,
            },
          ],
        },
      ],
    },
    {
      id: "diferencial",
      title: "A diferencial e estimativas de variação",
      blocks: [
        {
          type: "text",
          text: r`Quando $f$ é diferenciável, o erro $E(dx,dy)$ é minúsculo para deslocamentos $dx=\Delta x$ e $dy=\Delta y$ pequenos. Desprezando esse resto, podemos aproximar a variação real da função $\Delta z=f(x+dx,y+dy)-f(x,y)$ pela variação no plano tangente, chamada de **diferencial total** $dz$.`,
        },
        {
          type: "formula",
          title: "Diferencial total",
          text: r`$$dz=f_x(x,y)\,dx+f_y(x,y)\,dy,\qquad \Delta z\approx dz\ \text{ para } dx,dy \text{ pequenos.}$$`,
        },
        {
          type: "intuition",
          title: "Somando pequenas contribuições",
          text: r`O termo $f_x\,dx$ estima o quanto $z$ muda por causa do empurrãozinho $dx$ na direção $x$, e $f_y\,dy$ estima o quanto $z$ muda por causa do empurrãozinho $dy$ na direção $y$. Perto de um ponto suave, a variação total é simplesmente a soma desses dois efeitos.`,
        },
        {
          type: "recipe",
          title: "Como estimar variações, valores e erros usando dz",
          steps: [
            r`**Escolha um ponto base $(a,b)$** bem próximo do ponto pedido onde as contas sejam redondas e exatas.`,
            r`**Calcule os acréscimos** $dx=x_{\text{novo}}-a$ e $dy=y_{\text{novo}}-b$ (com sinal: se diminuiu, é negativo!).`,
            r`**Calcule $f_x(a,b)$ e $f_y(a,b)$** e substitua em $dz=f_x(a,b)\,dx+f_y(a,b)\,dy$.`,
            r`**Responda ao que foi pedido:** para **variação**, dê $\Delta z\approx dz$; para **valor da função**, faça $f(x_{\text{novo}},y_{\text{novo}})\approx f(a,b)+dz$; para **erro máximo** em medidas, some em módulo: $|f_x|\,|\Delta x|+|f_y|\,|\Delta y|$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Estimando variação com a diferencial",
          open: true,
          statement: r`Estime a variação de $z=x^2+y^2$ de $(3,4)$ para $(3{,}01;\ 3{,}98)$.`,
          understand: r`Em vez de abrir $3{,}01^2+3{,}98^2$, partimos do ponto base $(3,4)$ e usamos a diferencial total $dz$ para estimar a mudança $\Delta z$ provocada pelos pequenos desvios em $x$ e $y$.`,
          steps: [
            r`**Identifique o ponto base e os acréscimos:** partindo de $(3,4)$ até $(3{,}01;\,3{,}98)$, temos $$dx=3{,}01-3=0{,}01\qquad\text{e}\qquad dy=3{,}98-4=-0{,}02.$$`,
            r`**Calcule as parciais em $(3,4)$:** $z_x=2x\implies z_x(3,4)=2\cdot 3=6$, e $z_y=2y\implies z_y(3,4)=2\cdot 4=8$.`,
            r`**Substitua na diferencial total:** $$dz=z_x(3,4)\,dx+z_y(3,4)\,dy=6\cdot 0{,}01+8\cdot(-0{,}02)=0{,}06-0{,}16=-0{,}10.$$`,
            r`**Compare com a conta exata (só para conferir):** $3{,}01^2+3{,}98^2-25=24{,}9005-25=-0{,}0995$, muito perto de $-0{,}10$.`,
          ],
          answer: r`$\Delta z\approx-0{,}1$`,
          pitfalls: [
            r`Colocar $+0{,}02$ no lugar de $-0{,}02$: como $y$ caiu de $4$ para $3{,}98$, $dy$ é negativo.`,
            r`Confundir a variação $\Delta z\approx -0{,}1$ com o novo valor da função ($z\approx 25-0{,}1=24{,}9$).`,
          ],
          takeaway: r`Variação aproximada é só $dz$; valor novo aproximado é $f(a,b)+dz$.`,
        },
        {
          type: "checkpoint",
          question: r`Para estimar $(1{,}98)^3\sqrt{9{,}04}$ com a diferencial de $f(x,y)=x^3\sqrt{y}$ a partir de $(2,9)$, quais valores devemos usar para $dx$ e $dy$?`,
          options: [
            {
              label: r`$dx=0{,}02$ e $dy=0{,}04$`,
              feedback: r`Atenção ao sinal de $dx$: como $1{,}98$ é menor que $2$, $x$ diminuiu, então $dx=1{,}98-2=-0{,}02$.`,
            },
            {
              label: r`$dx=-0{,}02$ e $dy=0{,}04$`,
              correct: true,
              feedback: r`Perfeito! Sempre fazemos $\text{novo}-\text{base}$: $dx=1{,}98-2=-0{,}02$ e $dy=9{,}04-9=0{,}04$.`,
            },
            {
              label: r`$dx=1{,}98$ e $dy=9{,}04$`,
              feedback: r`Essas são as coordenadas do ponto novo, não os pequenos deslocamentos a partir do ponto base $(2,9)$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`$f(x,y)=x^2y+e^y$ é diferenciável em todo o plano?`,
        hint: r`Calcule as parciais e veja se são contínuas.`,
        steps: [r`$f_x=2xy$ e $f_y=x^2+e^y$ são contínuas em todo o plano.`],
        answer: r`Sim`,
      },
      {
        statement: r`Calcule a diferencial de $z=x^2y$.`,
        hint: r`$dz=z_x\,dx+z_y\,dy$.`,
        steps: [r`$z_x=2xy$ e $z_y=x^2$.`],
        answer: r`$dz=2xy\,dx+x^2\,dy$`,
      },
      {
        statement: r`Calcule a diferencial de $z=x\,e^y$.`,
        hint: r`Derive em $x$ e em $y$.`,
        steps: [r`$z_x=e^y$ e $z_y=x\,e^y$.`],
        answer: r`$dz=e^y\,dx+x\,e^y\,dy$`,
      },
    ],
    [
      {
        statement: r`Calcule $f_x(0,0)$ e $f_y(0,0)$ para $f(x,y)=\dfrac{xy}{x^2+y^2}$, $f(0,0)=0$. $f$ é diferenciável na origem?`,
        hint: r`Use a definição de derivada parcial: $f(h,0)=0$.`,
        steps: [
          r`$f_x(0,0)=\displaystyle\lim_{h\to0}\frac{f(h,0)-0}{h}=0$, e da mesma forma $f_y(0,0)=0$.`,
          r`Mas $f$ não é contínua na origem (pela reta $y=x$ tende a $\frac12$). Logo não é diferenciável.`,
        ],
        answer: r`$f_x(0,0)=f_y(0,0)=0$, e $f$ não é diferenciável na origem`,
      },
      {
        statement: r`$f(x,y)=\sqrt{x^2+y^2}$ é diferenciável na origem?`,
        hint: r`Tente calcular $f_x(0,0)$.`,
        steps: [r`$\dfrac{f(h,0)-f(0,0)}{h}=\dfrac{|h|}{h}$ vale $1$ ou $-1$: o limite não existe.`],
        answer: r`Não: nem $f_x(0,0)$ existe`,
      },
      {
        statement: r`O raio e a altura de um cilindro foram medidos como $3$ cm e $10$ cm, cada um com erro de até $0{,}1$ cm. Estime o erro máximo no volume.`,
        hint: r`$V=\pi r^2h$ e $dV=2\pi rh\,dr+\pi r^2\,dh$.`,
        steps: [
          r`$dV=2\pi\cdot3\cdot10\cdot0{,}1+\pi\cdot9\cdot0{,}1=6\pi+0{,}9\pi$.`,
          r`$=6{,}9\pi\approx21{,}7$.`,
        ],
        answer: r`Cerca de $21{,}7\ \text{cm}^3$`,
      },
    ],
    [
      {
        statement: r`Mostre pela definição que $f(x,y)=x^2+3xy$ é diferenciável em $(1,2)$.`,
        hint: r`Calcule $E(h,k)=f(1+h,2+k)-f(1,2)-f_x h-f_y k$.`,
        steps: [
          r`$f(1,2)=7$, $f_x=2x+3y=8$ e $f_y=3x=3$ no ponto.`,
          r`$E=(1+h)^2+3(1+h)(2+k)-7-8h-3k=h^2+3hk$.`,
          r`$|h^2+3hk|\le h^2+3|h||k|\le\frac52(h^2+k^2)$, então $\dfrac{|E|}{\sqrt{h^2+k^2}}\le\frac52\sqrt{h^2+k^2}\to0$.`,
        ],
        answer: r`$E/\sqrt{h^2+k^2}\to0$: diferenciável`,
      },
      {
        statement: r`Use a diferencial para estimar $(2{,}02)^2\cdot(0{,}97)^3$.`,
        hint: r`$f(x,y)=x^2y^3$ perto de $(2,1)$.`,
        steps: [
          r`$f(2,1)=4$, $f_x=2xy^3=4$, $f_y=3x^2y^2=12$.`,
          r`$df=4\cdot0{,}02+12\cdot(-0{,}03)=0{,}08-0{,}36=-0{,}28$.`,
          r`Estimativa: $4-0{,}28=3{,}72$ (o valor exato é cerca de $3{,}724$).`,
        ],
        answer: r`$\approx3{,}72$`,
      },
      {
        statement: r`Um retângulo tem lados $x=10$ e $y=5$, medidos com erro de $0{,}1$ cada. Estime o erro absoluto e o erro relativo da área.`,
        hint: r`$A=xy$, $dA=y\,dx+x\,dy$.`,
        steps: [
          r`$dA=5\cdot0{,}1+10\cdot0{,}1=1{,}5$.`,
          r`Relativo: $\dfrac{1{,}5}{50}=3\%$.`,
        ],
        answer: r`$1{,}5$ unidades de área, cerca de $3\%$`,
      },
    ],
    [
      {
        statement: r`$f(x,y)=\sqrt[3]{xy}$ é diferenciável na origem?`,
        hint: r`As parciais na origem são $0$. Teste o erro pela reta $h=k$.`,
        steps: [
          r`$f(h,0)=0$ e $f(0,k)=0$, então $f_x(0,0)=f_y(0,0)=0$.`,
          r`Então $E(h,k)=f(h,k)=\sqrt[3]{hk}$. Com $h=k$: $\dfrac{h^{2/3}}{\sqrt2\,|h|}=\dfrac{1}{\sqrt2\,|h|^{1/3}}\to\infty$.`,
        ],
        answer: r`Não, apesar de ser contínua e ter as parciais`,
      },
      {
        statement: r`$f(x,y)=(x^2+y^2)\sen\!\left(\dfrac1{\sqrt{x^2+y^2}}\right)$ fora da origem e $f(0,0)=0$. Mostre que $f$ é diferenciável na origem.`,
        hint: r`$|f|\le x^2+y^2$.`,
        steps: [
          r`$\dfrac{|f(h,0)|}{|h|}\le|h|\to0$: $f_x(0,0)=0$, e da mesma forma $f_y(0,0)=0$.`,
          r`$E(h,k)=f(h,k)$ e $\dfrac{|E|}{\sqrt{h^2+k^2}}\le\sqrt{h^2+k^2}\to0$.`,
        ],
        answer: r`Diferenciável, com plano tangente $z=0$`,
        takeaway: r`Esta $f$ é diferenciável na origem mesmo com $f_x$ não contínua lá: o critério das parciais contínuas é suficiente, não necessário.`,
      },
      {
        statement: r`Mostre que diferenciável implica contínua.`,
        hint: r`Faça $(h,k)\to(0,0)$ na definição.`,
        steps: [
          r`$f(a+h,b+k)-f(a,b)=f_x h+f_y k+E(h,k)$.`,
          r`$f_x h+f_y k\to0$, e $E=\dfrac{E}{\sqrt{h^2+k^2}}\cdot\sqrt{h^2+k^2}\to0\cdot0=0$.`,
          r`Logo $f(a+h,b+k)\to f(a,b)$.`,
        ],
        answer: r`$\lim f(a+h,b+k)=f(a,b)$`,
      },
    ],
  ],
  moreTopics: ["Diferenciabilidade", "Diferencial total", "Derivadas parciais"],
};

export const retaTangenteVariasVariaveis: Lesson = {
  slug: "reta-tangente-varias-variaveis",
  title: "Reta Tangente",
  summary:
    "Reta tangente a curvas de nível no plano, a curvas dadas por parametrização e à interseção de duas superfícies.",
  goals: [
    "achar a reta tangente a uma curva de nível usando o gradiente",
    "achar a reta tangente a uma curva parametrizada",
    "achar a reta tangente à interseção de duas superfícies",
  ],
  sections: [
    {
      id: "tres-caminhos",
      title: "Os três cenários de reta tangente",
      blocks: [
        {
          type: "text",
          text: r`Quando uma questão de Cálculo II pede *"ache a reta tangente"*, a curva pode aparecer descrita de **três formas bem diferentes**. O significado geométrico é o mesmo (a reta que encosta na curva e acompanha seu movimento no ponto), mas a receita muda conforme o tipo de equação que o enunciado entrega.`,
        },
        {
          type: "recipe",
          title: "Identifique como a curva foi dada antes de derivar",
          steps: [
            r`**Curva de nível no plano ($f(x,y)=c$):** o gradiente $\nabla f(a,b)$ é **perpendicular** à curva. Ele entra como vetor **normal** da reta tangente.`,
            r`**Curva parametrizada ($r(t)$):** o parâmetro $t$ funciona como o tempo, então $r'(t_0)$ já é o vetor **diretor** (velocidade) da reta tangente.`,
            r`**Interseção de duas superfícies ($F=c_1$ e $G=c_2$):** a curva está nas duas superfícies ao mesmo tempo, logo sua direção tangente precisa ser perpendicular aos dois gradientes. Use o produto vetorial $\nabla F(P)\times\nabla G(P)$ como vetor **diretor**.`,
          ],
        },
      ],
    },
    {
      id: "nivel",
      title: "Curvas de nível: o gradiente é perpendicular",
      blocks: [
        {
          type: "text",
          text: r`Em uma curva de nível $f(x,y)=c$, o valor da função $f$ não muda enquanto você caminha ao longo da curva. Pela regra da cadeia, se $r(t)$ percorre essa curva, derivar $f(r(t))=c$ dá $\nabla f(r(t))\cdot r'(t)=0$. Isso prova que, em cada ponto $(a,b)$, o gradiente $\nabla f(a,b)$ é **perpendicular** ao vetor tangente $r'(t)$ — ou seja, ele é o **vetor normal** da reta tangente.`,
        },
        {
          type: "intuition",
          title: "Trilha plana na montanha",
          text: r`Pense numa trilha que contorna uma montanha mantendo sempre a mesma altitude (uma curva de nível). Para onde o terreno sobe mais rápido ($\nabla f$)? Exatamente em $90^\circ$ com a trilha! Por isso, qualquer ponto $(x,y)$ da reta tangente forma um vetor $(x-a,\,y-b)$ que faz $90^\circ$ com $\nabla f(a,b)$.`,
        },
        {
          type: "formula",
          title: "Reta tangente à curva f(x, y) = c em (a, b)",
          text: r`$$f_x(a,b)\,(x-a)+f_y(a,b)\,(y-b)=0$$`,
        },
        {
          type: "warning",
          text: r`No plano, $\nabla f(a,b)$ é **perpendicular** à reta tangente, **não** paralelo a ela! Se você montar $(x,y)=(a,b)+t\,\nabla f(a,b)$, estará escrevendo a **reta normal**, não a tangente.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Reta tangente a uma curva de nível",
          open: true,
          statement: r`Ache a reta tangente à circunferência $x^2+y^2=25$ em $(3,4)$.`,
          understand: r`A circunferência é a curva de nível $f(x,y)=25$ da função $f(x,y)=x^2+y^2$. Calculando $\nabla f(3,4)$, obtemos o vetor normal da reta tangente e igualamos o produto escalar $\nabla f(3,4)\cdot(x-3,\,y-4)$ a zero.`,
          steps: [
            r`**Defina $f$ e confira o ponto:** $f(x,y)=x^2+y^2$, e de fato $3^2+4^2=9+16=25$.`,
            r`**Calcule o gradiente em $(3,4)$:** como $f_x=2x$ e $f_y=2y$, temos $$\nabla f(3,4)=(2\cdot 3,\,2\cdot 4)=(6,8).$$`,
            r`**Monte a equação da reta tangente:** $$6(x-3)+8(y-4)=0\implies 6x-18+8y-32=0\implies 6x+8y=50.$$`,
            r`**Simplifique** dividindo tudo por $2$: $3x+4y=25$.`,
          ],
          answer: r`$3x+4y=25$`,
          takeaway: r`Se precisar da reta na forma paramétrica a partir do normal $(A,B)$, gire $90^\circ$ para achar o vetor diretor $(-B,A)$ — aqui, $(-4,3)$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Metade de cima da circunferência de raio 5 e a reta tangente no ponto (3, 4).",
            caption: r`A reta $3x+4y=25$ toca a circunferência só em $(3,4)$.`,
            x: [-6, 8],
            y: [-1, 8],
            curves: [
              { f: (x) => (Math.abs(x) <= 5 ? Math.sqrt(25 - x * x) : NaN), label: "x² + y² = 25", color: 1 },
              { f: (x) => (25 - 3 * x) / 4, label: "3x + 4y = 25", color: 2, dashed: true },
            ],
            points: [{ x: 3, y: 4, label: "(3, 4)" }],
          },
        },
        {
          type: "checkpoint",
          question: r`Para a curva de nível $x^2-y^2=5$, o gradiente em $(3,2)$ vale $\nabla f(3,2)=(6,-4)$. Qual vetor abaixo serve como **diretor** (paralelo) da reta tangente nesse ponto?`,
          options: [
            {
              label: r`$(6,-4)$`,
              feedback: r`Esse é o gradiente, que é **normal** (perpendicular) à reta tangente, não paralelo a ela.`,
            },
            {
              label: r`$(4,6)$ (ou $(2,3)$)`,
              correct: true,
              feedback: r`Isso mesmo! Como $\nabla f=(6,-4)$ é perpendicular à tangente, precisamos de um vetor $(u,v)$ tal que $6u-4v=0$. Tanto $(4,6)$ quanto $(2,3)$ satisfazem $6\cdot2-4\cdot3=0$.`,
            },
            {
              label: r`$(3,2)$`,
              feedback: r`$(3,2)$ é o ponto de tangência por onde a reta passa, não o vetor diretor dela.`,
            },
          ],
        },
      ],
    },
    {
      id: "espaco",
      title: "Curvas no espaço",
      blocks: [
        {
          type: "text",
          text: r`Em três dimensões ($\mathbb{R}^3$), uma única equação linear $Ax+By+Cz=D$ define um **plano**, não uma reta. Por isso, a reta tangente no espaço é sempre escrita na **forma vetorial (ou paramétrica)**: você precisa de um **ponto $P$** e de um **vetor diretor $\vec v$**.`,
        },
        {
          type: "formula",
          title: "Curva parametrizada r(t)",
          text: r`$$\text{ponto } r(t_0),\qquad \text{direção } r'(t_0):\qquad (x,y,z)=r(t_0)+s\,r'(t_0)$$`,
        },
        {
          type: "text",
          text: r`Aqui, $r(t_0)$ dá a posição da curva no instante $t_0$ e $r'(t_0)=(x'(t_0),y'(t_0),z'(t_0))$ é o vetor velocidade, que aponta exatamente na direção tangente. Trocamos o parâmetro da reta para $s$ para não misturar com o $t$ da curva.`,
        },
        {
          type: "intuition",
          title: "Curva presa na interseção de duas superfícies",
          text: r`E se a curva não vier parametrizada, mas sim como a quina onde duas superfícies $F(x,y,z)=c_1$ e $G(x,y,z)=c_2$ se encontram? Como um ponto que anda por essa quina pertence às duas superfícies ao mesmo tempo, a direção tangente tem que ser perpendicular a $\nabla F(P)$ **e** a $\nabla G(P)$. Em $\mathbb{R}^3$, a ferramenta feita sob medida para achar um vetor perpendicular a dois vetores dados é o **produto vetorial**.`,
        },
        {
          type: "formula",
          title: "Interseção de F = 0 e G = 0",
          text: r`$$\text{direção}=\nabla F(P)\times\nabla G(P),\qquad (x,y,z)=P+t\,\big(\nabla F(P)\times\nabla G(P)\big)$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Tangente à interseção de duas superfícies",
          open: true,
          statement: r`Ache a reta tangente à interseção da esfera $x^2+y^2+z^2=6$ com o plano $x+y+z=4$ em $P=(1,1,2)$.`,
          understand: r`Chamamos a esfera de $F(x,y,z)=x^2+y^2+z^2=6$ e o plano de $G(x,y,z)=x+y+z=4$. Calculamos os dois gradientes em $P$ (cada um é normal à sua superfície) e fazemos o produto vetorial para obter a direção tangente à curva de interseção.`,
          steps: [
            r`**Calcule os dois gradientes em $P=(1,1,2)$:** $$\nabla F(x,y,z)=(2x,2y,2z)\implies \nabla F(1,1,2)=(2,2,4),$$ $$\nabla G(x,y,z)=(1,1,1)\implies \nabla G(1,1,2)=(1,1,1).$$`,
            r`**Calcule o produto vetorial $\nabla F(P)\times\nabla G(P)$:** $$\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\ 2&2&4\\ 1&1&1\end{vmatrix}=(2\cdot1-4\cdot1,\;4\cdot1-2\cdot1,\;2\cdot1-2\cdot1)=(-2,2,0).$$`,
            r`**Simplifique o vetor diretor (opcional):** dividindo $(-2,2,0)$ por $2$, ficamos com $(-1,1,0)$, que aponta na mesma reta. (Conferindo rapidamente: $(-1,1,0)\cdot(2,2,4)=0$ e $(-1,1,0)\cdot(1,1,1)=0$!)`,
            r`**Escreva a reta tangente** passando por $P=(1,1,2)$: $(x,y,z)=(1,1,2)+t(-1,1,0)$.`,
          ],
          answer: r`$(x,y,z)=(1,1,2)+t(-1,1,0)$`,
          pitfalls: [
            r`Errar o sinal da componente do meio no produto vetorial: ela vale $a_3b_1-a_1b_3$ (não $a_1b_3-a_3b_1$).`,
          ],
          takeaway: r`Depois do produto vetorial, faça o produto escalar da direção encontrada com $\nabla F(P)$ e $\nabla G(P)$: os dois devem dar $0$.`,
        },
        {
          type: "compare",
          title: "Reta tangente no plano vs. no espaço",
          left: {
            label: "Curva de nível no plano",
            tone: "neutral",
            items: [
              r`Aceita equação cartesiana única: $f_x(a,b)(x-a)+f_y(a,b)(y-b)=0$.`,
              r`$\nabla f$ entra como vetor **normal**.`,
            ],
          },
          right: {
            label: "Curva no espaço",
            tone: "neutral",
            items: [
              r`Exige equação vetorial/paramétrica: $P+t\,\vec v$.`,
              r`Para $r(t)$, $\vec v=r'(t_0)$; para interseção de $F$ e $G$, $\vec v=\nabla F(P)\times\nabla G(P)$.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Para a curva parametrizada $r(t)=(t^2,\,3t,\,\cos(\pi t))$, qual é o vetor diretor da reta tangente no ponto em que $t=1$?`,
          options: [
            {
              label: r`$(1,\,3,\,-1)$`,
              feedback: r`Esse é $r(1)$, o **ponto** da curva onde a reta encosta, e não o vetor velocidade $r'(1)$.`,
            },
            {
              label: r`$(2,\,3,\,0)$`,
              correct: true,
              feedback: r`Certo! Derivando termo a termo, $r'(t)=(2t,\,3,\,-\pi\sen(\pi t))$. Em $t=1$, $\sen(\pi)=0$, logo $r'(1)=(2,3,0)$.`,
            },
            {
              label: r`$(2,\,3,\,-\pi)$`,
              feedback: r`Quase! A derivada de $\cos(\pi t)$ é $-\pi\sen(\pi t)$, e em $t=1$ temos $\sen(\pi)=0$, não $1$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a reta tangente à hipérbole $xy=6$ em $(2,3)$.`,
        hint: r`$\nabla(xy)=(y,x)$.`,
        steps: [r`$\nabla f=(3,2)$: $3(x-2)+2(y-3)=0$.`],
        answer: r`$3x+2y=12$`,
      },
      {
        statement: r`Ache a reta tangente à elipse $\dfrac{x^2}4+y^2=2$ em $(2,1)$.`,
        hint: r`$\nabla f=\left(\frac x2,2y\right)$.`,
        steps: [r`$\nabla f=(1,2)$: $(x-2)+2(y-1)=0$.`],
        answer: r`$x+2y=4$`,
      },
      {
        statement: r`Ache a reta tangente à curva $r(t)=(t,t^2,t^3)$ em $t=1$.`,
        hint: r`$r'(t)=(1,2t,3t^2)$.`,
        steps: [r`Ponto $(1,1,1)$ e direção $r'(1)=(1,2,3)$.`],
        answer: r`$(x,y,z)=(1,1,1)+s(1,2,3)$`,
      },
    ],
    [
      {
        statement: r`Ache a reta tangente à curva de nível de $f(x,y)=x^2-y^2$ que passa por $(3,2)$.`,
        hint: r`O nível é $f(3,2)=5$.`,
        steps: [r`$\nabla f=(2x,-2y)=(6,-4)$: $6(x-3)-4(y-2)=0$.`],
        answer: r`$3x-2y=5$`,
      },
      {
        statement: r`Ache a reta tangente à hélice $r(t)=(\cos t,\sen t,t)$ em $t=\dfrac\pi2$.`,
        hint: r`$r'(t)=(-\sen t,\cos t,1)$.`,
        steps: [r`Ponto $\left(0,1,\frac\pi2\right)$, direção $r'\!\left(\frac\pi2\right)=(-1,0,1)$.`],
        answer: r`$(x,y,z)=\left(0,1,\frac\pi2\right)+s(-1,0,1)$`,
      },
      {
        statement: r`Ache a reta tangente a $y=e^x$ em $(0,1)$ vendo a curva como nível de $F(x,y)=y-e^x$.`,
        hint: r`$\nabla F=(-e^x,1)$.`,
        steps: [r`$\nabla F(0,1)=(-1,1)$: $-(x-0)+(y-1)=0$.`],
        answer: r`$y=x+1$`,
      },
    ],
    [
      {
        statement: r`Ache a reta tangente à interseção do cilindro $x^2+y^2=5$ com o plano $z=x+y$ em $(1,2,3)$.`,
        hint: r`$F=x^2+y^2$ e $G=x+y-z$.`,
        steps: [
          r`$\nabla F=(2,4,0)$ e $\nabla G=(1,1,-1)$.`,
          r`$(2,4,0)\times(1,1,-1)=(4\cdot(-1)-0,\ 0-2\cdot(-1),\ 2-4)=(-4,2,-2)$.`,
          r`Direção $(-2,1,-1)$.`,
        ],
        answer: r`$(x,y,z)=(1,2,3)+t(-2,1,-1)$`,
      },
      {
        statement: r`Em que pontos da elipse $x^2+2y^2=6$ a reta tangente é paralela a $x+y=0$? Dê as retas.`,
        hint: r`A tangente é paralela a $x+y=0$ quando $\nabla f$ é paralelo a $(1,1)$.`,
        steps: [
          r`$\nabla f=(2x,4y)\parallel(1,1)$ dá $2x=4y$, ou seja, $x=2y$.`,
          r`$4y^2+2y^2=6$: $y=\pm1$, $x=\pm2$.`,
          r`Em $(2,1)$: $4(x-2)+4(y-1)=0$, $x+y=3$. Em $(-2,-1)$: $x+y=-3$.`,
        ],
        answer: r`Em $(2,1)$, $x+y=3$; em $(-2,-1)$, $x+y=-3$`,
      },
      {
        statement: r`Ache o ângulo entre as curvas $x^2+y^2=2$ e $y=x^2$ no ponto $(1,1)$.`,
        hint: r`O ângulo entre as curvas é o ângulo entre as tangentes.`,
        steps: [
          r`Circunferência: normal $(2,2)$, tangente na direção $(1,-1)$. Parábola: tangente na direção $(1,2)$.`,
          r`$\cos\theta=\dfrac{|1\cdot1+(-1)\cdot2|}{\sqrt2\sqrt5}=\dfrac1{\sqrt{10}}$.`,
        ],
        answer: r`$\theta=\arccos\dfrac1{\sqrt{10}}\approx71{,}6^\circ$`,
      },
    ],
    [
      {
        statement: r`Mostre que o gradiente é perpendicular às curvas de nível.`,
        hint: r`Parametrize a curva de nível por $r(t)$ e derive $f(r(t))=c$.`,
        steps: [
          r`Se $r(t)$ percorre $f(x,y)=c$, então $f(r(t))=c$ para todo $t$.`,
          r`Pela regra da cadeia, $\nabla f(r(t))\cdot r'(t)=0$: o gradiente é perpendicular à tangente $r'(t)$.`,
        ],
        answer: r`$\nabla f\cdot r'=0$`,
      },
      {
        statement: r`Ache a reta tangente à curva $r(t)=\left(e^t,\ e^{-t},\ \sqrt2\,t\right)$ em $t=0$ e o ponto em que ela corta o plano $z=\sqrt2$.`,
        hint: r`$r'(t)=\left(e^t,-e^{-t},\sqrt2\right)$.`,
        steps: [
          r`Ponto $(1,1,0)$ e direção $(1,-1,\sqrt2)$: $(1+s,\ 1-s,\ \sqrt2\,s)$.`,
          r`$z=\sqrt2$ quando $s=1$: ponto $(2,0,\sqrt2)$.`,
        ],
        answer: r`$(x,y,z)=(1,1,0)+s(1,-1,\sqrt2)$; corta em $(2,0,\sqrt2)$`,
      },
      {
        statement: r`Ache a reta tangente à interseção dos cilindros $x^2+y^2=2$ e $x^2+z^2=2$ no ponto $(1,1,1)$.`,
        hint: r`$\nabla F=(2x,2y,0)$, $\nabla G=(2x,0,2z)$.`,
        steps: [
          r`$\nabla F=(2,2,0)$ e $\nabla G=(2,0,2)$.`,
          r`$(2,2,0)\times(2,0,2)=(2\cdot2-0,\ 0-2\cdot2,\ 0-2\cdot2)=(4,-4,-4)$.`,
          r`Direção $(1,-1,-1)$.`,
        ],
        answer: r`$(x,y,z)=(1,1,1)+t(1,-1,-1)$`,
      },
    ],
  ],
  moreTopics: ["Vetor gradiente", "Curvas de nível", "Reta tangente"],
};

export const retaNormal: Lesson = {
  slug: "reta-normal",
  title: "Reta Normal",
  summary:
    "A reta perpendicular a uma superfície (ou a uma curva de nível) num ponto, na direção do gradiente.",
  goals: [
    "achar a reta normal a superfícies dadas por F(x, y, z) = 0 ou z = f(x, y)",
    "achar pontos com normal numa direção dada",
    "comparar superfícies que se tocam",
  ],
  sections: [
    {
      id: "superficie",
      title: "Reta normal a uma superfície",
      blocks: [
        {
          type: "text",
          text: r`Na aula anterior você viu que o gradiente $\nabla f(a,b)$ aponta em $90^\circ$ com uma curva de nível no plano. No espaço ($\mathbb{R}^3$), acontece exatamente o mesmo com uma **superfície de nível** $F(x,y,z)=k$: em qualquer ponto $P$ onde $\nabla F(P)\ne\vec 0$, o vetor gradiente $\nabla F(P)$ sai **perpendicular à superfície** (e portanto perpendicular ao plano tangente naquele ponto). A reta que passa por $P$ e segue essa direção é a **reta normal**.`,
        },
        {
          type: "intuition",
          title: "Um poste fincado no plano tangente",
          text: r`Se o plano tangente é o piso plano que encosta suavemente na superfície no ponto $P$, a reta normal é um poste fincado exatamente em pé ($90^\circ$) sobre esse piso. Por isso, diferentemente da reta tangente à interseção de duas superfícies, aqui **não** precisamos de produto vetorial: o próprio gradiente $\nabla F(P)$ já é o vetor diretor da reta normal!`,
        },
        {
          type: "formula",
          title: "Reta normal em P = (a, b, c)",
          text: r`$$(x,y,z)=(a,b,c)+t\,\nabla F(a,b,c)$$ Para um gráfico explícito $z=f(x,y)$, passe tudo para o mesmo lado definindo $F(x,y,z)=f(x,y)-z=0$: a direção normal fica $\big(f_x(a,b),\; f_y(a,b),\; -1\big)$.`,
        },
        {
          type: "compare",
          title: "Como obter o vetor diretor conforme o enunciado",
          left: {
            label: "Superfície implícita F(x, y, z) = k",
            tone: "good",
            items: [
              r`Derive $F$ diretamente nas três variáveis: $\nabla F=(F_x,F_y,F_z)$.`,
              r`Ex.: para $x^2+y^2+z^2=9$, $\nabla F=(2x,2y,2z)$.`,
            ],
          },
          right: {
            label: "Gráfico explícito z = f(x, y)",
            tone: "neutral",
            items: [
              r`Reescreva como nível zero: $F(x,y,z)=f(x,y)-z=0$.`,
              r`O gradiente vira $(f_x,f_y,-1)$ — **não esqueça o $-1$ na terceira coordenada!**`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Reta normal a um gráfico z = f(x, y)",
          open: true,
          statement: r`Ache a reta normal ao paraboloide $z=x^2+y^2$ em $(1,1,2)$.`,
          understand: r`Como a superfície foi dada na forma explícita $z=f(x,y)$, primeiro a escrevemos como superfície de nível $F(x,y,z)=0$ para poder calcular o gradiente em $\mathbb{R}^3$.`,
          steps: [
            r`**Reescreva como $F(x,y,z)=0$:** passando $z$ para a direita, definimos $F(x,y,z)=x^2+y^2-z$. (Conferindo o ponto: $1^2+1^2-2=0$, está na superfície.)`,
            r`**Calcule o gradiente de $F$:** $F_x=2x$, $F_y=2y$ e $F_z=-1$, logo $$\nabla F(x,y,z)=(2x,2y,-1).$$`,
            r`**Avalie em $P=(1,1,2)$:** $\nabla F(1,1,2)=(2\cdot1,\,2\cdot1,\,-1)=(2,2,-1)$.`,
            r`**Monte a reta normal** passando por $P$ com direção $\nabla F(P)$: $(x,y,z)=(1,1,2)+t(2,2,-1)$.`,
          ],
          answer: r`$(x,y,z)=(1,1,2)+t(2,2,-1)$`,
          pitfalls: [
            r`Esquecer de incluir o $-z$ em $F$ e usar um vetor de apenas duas coordenadas $(2x,2y)$ para uma reta no espaço.`,
          ],
        },
        {
          type: "text",
          text: r`No plano ($\mathbb{R}^2$), o raciocínio é o mesmo: a reta normal à curva de nível $f(x,y)=k$ em $(a,b)$ passa por $(a,b)$ na direção do gradiente, isto é, $(x,y)=(a,b)+t\,\nabla f(a,b)$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é um vetor diretor da reta normal à superfície $z=3x-y^2$ no ponto $(1,2,-1)$?`,
          options: [
            {
              label: r`$(3,\,-4)$`,
              feedback: r`Faltou a coordenada $z$! Uma superfície em $\mathbb{R}^3$ precisa de um vetor normal em $\mathbb{R}^3$, obtido via $F(x,y,z)=3x-y^2-z$.`,
            },
            {
              label: r`$(3,\,-4,\,-1)$`,
              correct: true,
              feedback: r`Exato! Com $F(x,y,z)=3x-y^2-z$, temos $\nabla F=(3,-2y,-1)$. Substituindo $y=2$, dá $(3,-4,-1)$.`,
            },
            {
              label: r`$(3,\,-4,\,1)$`,
              feedback: r`Atenção ao sinal de $z$: se você escolheu $F=3x-y^2-z$, então $F_z=-1$ (o oposto seria $(-3,4,1)$).`,
            },
          ],
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Usos da reta normal",
      blocks: [
        {
          type: "text",
          text: r`Em prova, muitas questões não pedem só para montar $(x,y,z)=P+t\,\nabla F(P)$: elas usam a direção normal para descobrir pontos especiais da superfície ou comparar duas superfícies no ponto em que se encontram.`,
        },
        {
          type: "list",
          items: [
            r`**Achar onde a normal aponta numa direção $\vec v$:** duas retas são paralelas quando seus vetores diretores são múltiplos. Resolva $\nabla F(x,y,z)=\lambda\,\vec v$ junto com a equação da superfície (quatro equações para achar $x,y,z$ e $\lambda$).`,
            r`**Mostrar que duas superfícies se tocam (são tangentes) em $P$:** confira que $P$ pertence às duas superfícies e que $\nabla F(P)$ e $\nabla G(P)$ são paralelos ($\nabla F(P)=\lambda\,\nabla G(P)$). Com normais paralelas no mesmo ponto, elas dividem o mesmo plano tangente.`,
            r`**Ângulo $\theta$ entre duas superfícies em $P$:** é o ângulo entre seus planos tangentes, que coincide com o ângulo entre os gradientes: $\cos\theta=\dfrac{|\nabla F(P)\cdot\nabla G(P)|}{\|\nabla F(P)\|\,\|\nabla G(P)\|}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando o ponto pela direção da normal",
          open: true,
          statement: r`Em que ponto do paraboloide $z=x^2+y^2$ a reta normal é paralela ao vetor $\vec v=(4,-2,-1)$?`,
          understand: r`Queremos encontrar $(x,y,z)$ sobre o paraboloide onde o vetor normal $\nabla F(x,y,z)$ seja um múltiplo escalar $\lambda\,\vec v$ do vetor dado.`,
          steps: [
            r`**Escreva o gradiente genérico:** para $F(x,y,z)=x^2+y^2-z=0$, temos $\nabla F(x,y,z)=(2x,\,2y,\,-1)$.`,
            r`**Imponha o paralelismo $\nabla F=\lambda\,\vec v$:** $$(2x,\,2y,\,-1)=\lambda(4,\,-2,\,-1)=(4\lambda,\,-2\lambda,\,-\lambda).$$`,
            r`**Resolva para $\lambda$, $x$ e $y$:** igualando a terceira coordenada, $-1=-\lambda\implies\lambda=1$. Substituindo nas outras duas: $2x=4\cdot1\implies x=2$ e $2y=-2\cdot1\implies y=-1$.`,
            r`**Ache $z$ na equação da superfície:** $z=2^2+(-1)^2=4+1=5$.`,
          ],
          answer: r`$(2,-1,5)$`,
          takeaway: r`Em gráficos $z=f(x,y)$, a componente $z$ de $\nabla F$ é sempre $-1$, o que costuma entregar o valor de $\lambda$ imediatamente.`,
        },
        {
          type: "warning",
          text: r`Qualquer múltiplo não nulo do gradiente serve como direção da reta: $(2,4,4)$ e $(1,2,2)$ dão exatamente a mesma reta. Simplificar o vetor diretor ajuda nas contas — mas, ao resolver $\nabla F=\lambda\,\vec v$, lembre-se de manter o fator $\lambda$ na igualdade!`,
        },
        {
          type: "checkpoint",
          question: r`No ponto comum $P=(1,1,1)$, duas superfícies têm gradientes $\nabla F(P)=(2,4,-2)$ e $\nabla G(P)=(-1,-2,1)$. O que podemos concluir?`,
          options: [
            {
              label: r`As superfícies são perpendiculares em $P$.`,
              feedback: r`Para serem perpendiculares, o produto escalar deveria dar $0$. Aqui, $(2,4,-2)\cdot(-1,-2,1)=-2-8-2=-12\ne0$.`,
            },
            {
              label: r`Elas têm a mesma reta normal e o mesmo plano tangente em $P$.`,
              correct: true,
              feedback: r`Perfeito! Note que $\nabla F(P)=-2\,\nabla G(P)$, então os vetores normais são paralelos. Logo, as superfícies se tangenciam em $P$.`,
            },
            {
              label: r`Elas não se tangenciam, porque os vetores têm sinais opostos.`,
              feedback: r`Sinais opostos apenas invertem o sentido ao longo da mesma reta (é um múltiplo com $\lambda=-2$). O plano perpendicular a ambos continua exatamente o mesmo!`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a reta normal à esfera $x^2+y^2+z^2=9$ em $(1,2,2)$.`,
        hint: r`$\nabla F=(2x,2y,2z)$.`,
        steps: [r`$\nabla F=(2,4,4)$, direção $(1,2,2)$.`],
        answer: r`$(x,y,z)=(1,2,2)+t(1,2,2)$ (passa pela origem)`,
      },
      {
        statement: r`Ache a reta normal à circunferência $x^2+y^2=25$ em $(3,4)$.`,
        hint: r`Direção $\nabla f=(6,8)$.`,
        steps: [r`$(3,4)+t(3,4)$: é a reta $y=\frac43x$, pelo centro.`],
        answer: r`$y=\dfrac43x$`,
      },
      {
        statement: r`Ache a reta normal ao plano $2x-y+3z=7$ em $(1,1,2)$.`,
        hint: r`O gradiente de um plano é o vetor dos coeficientes.`,
        steps: [r`O ponto está no plano ($2-1+6=7$) e $\nabla F=(2,-1,3)$.`],
        answer: r`$(x,y,z)=(1,1,2)+t(2,-1,3)$`,
      },
    ],
    [
      {
        statement: r`Ache a reta normal à superfície $xyz=6$ em $(1,2,3)$.`,
        hint: r`$\nabla F=(yz,xz,xy)$.`,
        steps: [r`$\nabla F=(6,3,2)$.`],
        answer: r`$(x,y,z)=(1,2,3)+t(6,3,2)$`,
      },
      {
        statement: r`Ache a reta normal à superfície $z=xy$ em $(2,3,6)$.`,
        hint: r`Direção $(f_x,f_y,-1)$.`,
        steps: [r`$f_x=y=3$ e $f_y=x=2$: direção $(3,2,-1)$.`],
        answer: r`$(x,y,z)=(2,3,6)+t(3,2,-1)$`,
      },
      {
        statement: r`Ache a reta normal ao cone $z^2=x^2+y^2$ em $(3,4,5)$.`,
        hint: r`$F=x^2+y^2-z^2$.`,
        steps: [r`$\nabla F=(6,8,-10)$, direção $(3,4,-5)$.`],
        answer: r`$(x,y,z)=(3,4,5)+t(3,4,-5)$`,
      },
    ],
    [
      {
        statement: r`Em que ponto a reta normal ao paraboloide $z=x^2+y^2$ em $(1,1,2)$ corta o plano $xy$?`,
        hint: r`A reta é $(1+2t,\ 1+2t,\ 2-t)$.`,
        steps: [r`$z=0$ quando $t=2$: ponto $(5,5,0)$.`],
        answer: r`$(5,5,0)$`,
      },
      {
        statement: r`Em que pontos do elipsoide $x^2+2y^2+3z^2=6$ a reta normal é paralela a $(1,1,1)$?`,
        hint: r`$\nabla F=(2x,4y,6z)=\lambda(1,1,1)$.`,
        steps: [
          r`$x=\frac\lambda2$, $y=\frac\lambda4$, $z=\frac\lambda6$.`,
          r`Na equação: $\lambda^2\left(\frac14+\frac18+\frac1{12}\right)=\frac{11\lambda^2}{24}=6$, então $\lambda=\pm\frac{12}{\sqrt{11}}$.`,
          r`Pontos $\pm\left(\frac6{\sqrt{11}},\frac3{\sqrt{11}},\frac2{\sqrt{11}}\right)$.`,
        ],
        answer: r`$\pm\dfrac{1}{\sqrt{11}}(6,3,2)$`,
      },
      {
        statement: r`Mostre que toda reta normal a uma esfera centrada na origem passa pela origem.`,
        hint: r`O gradiente em $P$ é $2P$.`,
        steps: [
          r`Em $P=(a,b,c)$, $\nabla F=(2a,2b,2c)$.`,
          r`A reta $P+t(2a,2b,2c)$ passa pela origem em $t=-\frac12$.`,
        ],
        answer: r`As normais são raios da esfera`,
      },
    ],
    [
      {
        statement: r`Mostre que a esfera $x^2+y^2+z^2=3$ e a superfície $xyz=1$ se tocam em $(1,1,1)$ (têm o mesmo plano tangente).`,
        hint: r`Compare os gradientes.`,
        steps: [
          r`O ponto está nas duas. $\nabla F=(2,2,2)$ e $\nabla G=(yz,xz,xy)=(1,1,1)$: paralelos.`,
          r`O plano tangente comum é $x+y+z=3$.`,
        ],
        answer: r`Mesmo plano tangente $x+y+z=3$`,
      },
      {
        statement: r`Ache o ângulo entre os paraboloides $z=x^2+y^2$ e $z=2-x^2-y^2$ no ponto $(1,0,1)$.`,
        hint: r`Ângulo entre os gradientes de $x^2+y^2-z$ e $x^2+y^2+z-2$.`,
        steps: [
          r`$\nabla F_1=(2,0,-1)$ e $\nabla F_2=(2,0,1)$.`,
          r`$\cos\theta=\dfrac{4-1}{\sqrt5\sqrt5}=\dfrac35$.`,
        ],
        answer: r`$\theta=\arccos\dfrac35\approx53{,}1^\circ$`,
      },
      {
        statement: r`Em que ponto do paraboloide $z=x^2+y^2$ a reta normal é paralela à reta $(x,y,z)=t(2,4,-1)$?`,
        hint: r`A normal é $(2x,2y,-1)$; compare com $(2,4,-1)$.`,
        steps: [
          r`$(2x,2y,-1)=\lambda(2,4,-1)$ dá $\lambda=1$, $x=1$, $y=2$.`,
          r`$z=1+4=5$.`,
        ],
        answer: r`$(1,2,5)$`,
      },
    ],
  ],
  moreTopics: ["Vetor gradiente", "Plano tangente", "Reta normal"],
};
