import type { Lesson } from "../types";

const r = String.raw;

export const parciais: Lesson = {
  slug: "derivadas-parciais",
  title: "Funções de várias variáveis e derivadas parciais",
  summary: "Domínio, curvas de nível, limites por caminhos, parciais e regra da cadeia.",
  goals: [
    "Achar domínio e curvas de nível",
    "Mostrar que um limite não existe usando caminhos",
    "Calcular derivadas parciais de qualquer ordem",
    "Usar a regra da cadeia e a derivação implícita",
  ],
  sections: [
    {
      id: "funcoes",
      title: "Funções de duas variáveis",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo 1, uma função recebia um único número $x$ e devolvia um resultado $y=f(x)$. No mundo real, quase tudo depende de várias entradas ao mesmo tempo: a temperatura de uma chapa metálica depende da posição $(x,y)$, e o custo de uma caixa depende de largura, altura e profundidade. Em $z=f(x,y)$, você entra com um par $(x,y)$ do plano e recebe um único número real $z$.`,
        },
        {
          type: "intuition",
          title: "Domínio é o chão; o gráfico é o relevo",
          text: r`O **domínio** de $f(x,y)$ não é mais um intervalo na reta, e sim uma região do plano $xy$ com todos os pontos $(x,y)$ onde a fórmula faz sentido. Já o **gráfico** mora no espaço 3D: sobre cada ponto $(x,y)$ do domínio no "chão", você marca a altura $z=f(x,y)$, formando uma superfície (como uma montanha ou uma tenda).`,
        },
        {
          type: "recipe",
          title: "Como achar e desenhar o domínio sem errar",
          steps: [
            r`Liste todas as restrições da fórmula: **denominadores $\ne 0$**, **dentro de raízes pares $\ge 0$** e **dentro de logaritmos $> 0$**.`,
            r`Troque o sinal de desigualdade por "$=$" para descobrir a **fronteira** da região (uma reta, uma circunferência, uma parábola...).`,
            r`Veja se a borda entra (**linha cheia** para $\le$ ou $\ge$) ou fica fora (**linha tracejada** para $<$, $>$ ou $\ne$) e teste um ponto simples, como $(0,0)$, para saber qual lado pintar.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando o domínio com raiz quadrada",
          open: true,
          statement: r`Qual é o domínio de $f(x,y)=\sqrt{9-x^2-y^2}$ e como ele aparece no plano $xy$?`,
          understand: r`Como há uma raiz quadrada, o que está dentro dela não pode ser negativo. Precisamos transformar essa condição algébrica em uma região geométrica do plano.`,
          steps: [
            r`**Escreva a restrição da raiz:** precisamos que $$9-x^2-y^2\ge 0.$$`,
            r`**Isole $x^2+y^2$:** somando $x^2+y^2$ nos dois lados, obtemos $$x^2+y^2\le 9.$$`,
            r`**Identifique a fronteira e o lado válido:** a igualdade $x^2+y^2=9$ é a circunferência de centro na origem $(0,0)$ e raio $3$. Testando a origem $(0,0)$: $0^2+0^2=0\le 9$ (verdadeiro!), então pintamos o interior, incluindo a borda porque o sinal é $\le$.`,
          ],
          answer: r`O disco fechado de centro na origem $(0,0)$ e raio $3$: $\{(x,y)\in\mathbb{R}^2 \mid x^2+y^2\le 9\}$.`,
          pitfalls: [
            r`Confundir o **domínio** (um disco plano em $\mathbb{R}^2$) com o **gráfico** de $f(x,y)$ (que é o hemisfério superior da esfera de raio $3$ em $\mathbb{R}^3$).`,
          ],
          takeaway: r`Apareceu $\sqrt{R^2-x^2-y^2}$? O domínio é o disco fechado de raio $R$. Se a raiz estivesse no denominador, a borda ficaria de fora ($x^2+y^2<R^2$).`,
        },
        {
          type: "text",
          text: r`Desenhar superfícies 3D à mão dá trabalho e distorce distâncias. Para enxergar o formato de $z=f(x,y)$ no papel plano, usamos o mesmo truque dos mapas topográficos: **curvas de nível**. Para cada constante $c$, desenhamos no plano $xy$ a curva $f(x,y)=c$, que equivale a fatiar a superfície na altura $z=c$ e projetar o corte no chão.`,
        },
        {
          type: "intuition",
          title: "Como ler um mapa de curvas de nível",
          text: r`Todos os pontos de uma mesma curva têm exatamente a mesma altura $c$. Se você desenha curvas para valores igualmente espaçados (como $c=0,2,4$), onde elas aparecem **muito juntas** a superfície está subindo rápido (terreno íngreme); onde ficam **bem afastadas**, a superfície é mais suave.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Três retas paralelas x mais 2y igual a 0, 2 e 4, curvas de nível de f igual a x mais 2y.",
            caption: "Curvas de nível de f(x, y) = x + 2y: retas paralelas, igualmente espaçadas.",
            x: [-3, 5],
            y: [-3, 3],
            curves: [
              { f: (x) => -x / 2, label: "c = 0", color: 1 },
              { f: (x) => (2 - x) / 2, label: "c = 2", color: 2 },
              { f: (x) => (4 - x) / 2, label: "c = 4", color: 3 },
            ],
          },
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Esboçando curvas de nível",
          open: false,
          statement: r`Descreva as curvas de nível de $f(x,y)=y-x^2$ para $c=-1$, $c=0$ e $c=2$.`,
          understand: r`Para encontrar a curva de nível de altura $c$, igualamos $f(x,y)=c$ e isolamos $y$ para reconhecer a curva no plano $xy$.`,
          steps: [
            r`**Iguale à constante $c$:** $y-x^2=c \implies y=x^2+c$.`,
            r`**Substitua cada valor:** para $c=-1$ temos $y=x^2-1$; para $c=0$, $y=x^2$; para $c=2$, $y=x^2+2$.`,
          ],
          answer: r`Parábolas voltadas para cima com vértice em $(0,c)$: $y=x^2-1$, $y=x^2$ e $y=x^2+2$.`,
          takeaway: r`Curvas de nível de $f(x,y)$ são sempre curvas no plano 2D ($xy$), nunca superfícies em 3D.`,
        },
      ],
    },
    {
      id: "limites",
      title: "Limites e continuidade",
      blocks: [
        {
          type: "text",
          text: r`Em uma variável, só há dois jeitos de se aproximar de um ponto $x_0$: pela esquerda ou pela direita. Se os dois limites laterais concordam, o limite existe. Já no plano $\mathbb{R}^2$, você pode chegar a um ponto $(x_0,y_0)$ por **infinitos caminhos**: retas horizontais, verticais, inclinadas, parábolas, espirais... O limite $\displaystyle\lim_{(x,y)\to(x_0,y_0)}f(x,y)=L$ só existe se **todo e qualquer caminho** levar ao mesmo valor $L$.`,
        },
        {
          type: "intuition",
          title: "Por que testar caminhos nunca prova que o limite existe",
          text: r`Imagine testar se uma ponte é segura passando só por duas tábuas. Se uma tábua quebra, você já provou que a ponte não é segura. Mas se as duas aguentarem, ainda pode haver uma tábua podre escondida em outro lugar. Com limites em $\mathbb{R}^2$ é igual: **dois caminhos com resultados diferentes provam que o limite NÃO existe; caminhos iguais só dão um suspeito.**`,
        },
        {
          type: "formula",
          title: "Teste dos dois caminhos",
          text: r`Se ao aproximar $(x,y)\to(x_0,y_0)$ por um caminho $C_1$ obtemos $L_1$, e por outro caminho $C_2$ obtemos $L_2\ne L_1$, então $$\lim_{(x,y)\to(x_0,y_0)}f(x,y)\quad\textbf{não existe}.$$`,
        },
        {
          type: "compare",
          title: "Como provar que NÃO existe vs. Como provar que EXISTE",
          left: {
            label: "Para mostrar que NÃO existe",
            tone: "bad",
            items: [
              r`Teste os eixos ($y=0$ e $x=0$) e depois a família de retas $y=mx$ (ou $x=my$).`,
              r`Se o limite depender de $m$, acabou: caminhos diferentes dão números diferentes.`,
              r`Todas as retas empataram? Tente parábolas como $y=x^2$ ou $x=y^2$ para igualar os graus do denominador.`,
            ],
          },
          right: {
            label: "Para mostrar que EXISTE",
            tone: "good",
            items: [
              r`Nunca basta testar 2, 10 ou todas as retas possíveis.`,
              r`Estime $|f(x,y)-L|$ usando desigualdades válidas para todo $(x,y)$, como $0\le\dfrac{x^2}{x^2+y^2}\le 1$.`,
              r`Mostre que $0\le |f(x,y)-L|\le g(x,y)$ com $g(x,y)\to 0$ (Teorema do Confronto).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Mostrando que um limite não existe",
          open: true,
          statement: r`Verifique se existe $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$.`,
          understand: r`Na origem $(0,0)$, numerador e denominador têm grau total $2$: $xy$ tem grau $1+1=2$, e $x^2+y^2$ também tem grau $2$. Esse empate de graus costuma indicar que o limite depende da direção de chegada — vamos testar as retas $y=mx$.`,
          steps: [
            r`**Substitua $y=mx$ na expressão** (com $x\ne 0$, já que apenas nos aproximamos de $(0,0)$): $$\frac{x(mx)}{x^2+(mx)^2}=\frac{mx^2}{x^2(1+m^2)}.$$`,
            r`**Simplifique o fator $x^2$:** como $x\ne 0$, cancelamos $x^2$ em cima e embaixo e sobra $$\frac{m}{1+m^2}.$$`,
            r`**Compare dois valores de $m$:** pela reta $y=0$ ($m=0$), a função vale constantemente $0$, então o limite é $0$. Pela reta $y=x$ ($m=1$), a função vale constantemente $\dfrac{1}{1+1}=\dfrac12$, então o limite é $\dfrac12$.`,
          ],
          answer: r`Como $0\ne \frac12$, o limite não existe.`,
          takeaway: r`Quando numerador e denominador empatam no grau perto da origem, teste a família $y=mx$ logo de cara.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Provando que o limite existe pelo confronto",
          open: true,
          statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^3}{x^2+y^2}$, caso exista.`,
          understand: r`Aqui o numerador tem grau $3$ e o denominador tem grau $2$: o numerador vai para zero mais rápido. Todas as retas $y=mx$ dão $0$, então o candidato é $L=0$. Para provar de verdade, vamos cercar o módulo da função usando a desigualdade $x^2\le x^2+y^2$.`,
          steps: [
            r`**Separe a parte limitada em módulo:** para $(x,y)\ne(0,0)$, escreva $$\left|\frac{x^3}{x^2+y^2}-0\right|=\frac{x^2}{x^2+y^2}\cdot |x|.$$`,
            r`**Use que $y^2\ge 0$:** como $x^2\le x^2+y^2$ e o denominador é positivo, a fração nunca passa de $1$: $$\frac{x^2}{x^2+y^2}\le 1.$$`,
            r`**Aplique o Teorema do Confronto:** multiplicando por $|x|\ge 0$, temos $$0\le\left|\frac{x^3}{x^2+y^2}\right|\le 1\cdot |x|=|x|.$$ Como $|x|\to 0$ quando $(x,y)\to(0,0)$, a função fica espremida entre $0$ e $0$.`,
          ],
          answer: r`O limite existe e vale $0$.`,
          takeaway: r`Em frações com $x^2+y^2$ no denominador, tente isolar $\dfrac{x^2}{x^2+y^2}\le 1$ ou $\dfrac{y^2}{x^2+y^2}\le 1$ e deixar sobrar um termo que vai a zero.`,
        },
        {
          type: "text",
          text: r`A partir do limite definimos a **continuidade**: $f$ é contínua em $(x_0,y_0)$ quando $f(x_0,y_0)$ existe, o limite em $(x_0,y_0)$ existe e $\displaystyle\lim_{(x,y)\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$. Somas, produtos, composições e quocientes (com denominador $\ne 0$) de polinômios, raízes, exponenciais, senos e cossenos são contínuos em todo o seu domínio.`,
        },
        {
          type: "checkpoint",
          question: r`Você calculou o limite de $f(x,y)$ quando $(x,y)\to(0,0)$ ao longo de $y=0$, de $x=0$ e de toda reta $y=mx$, e em **todos** esses caminhos deu $0$. O que dá para concluir?`,
          options: [
            {
              label: r`O limite existe e vale $0$`,
              feedback: r`Armadilha clássica! Todas as retas darem $0$ não garante que o limite existe — uma parábola como $y=x^2$ ainda pode dar outro valor (veja o último desafio desta aula!).`,
            },
            {
              label: r`Ainda não está provado: se o limite existir, será $0$, mas falta usar confronto ou testar curvas não retas`,
              correct: true,
              feedback: r`Exato! Caminhos iguais só dão um candidato. Para concluir de vez, você precisa provar com uma desigualdade (como o confronto) ou achar uma curva que dê um valor diferente de $0$.`,
            },
            {
              label: r`O limite certamente não existe`,
              feedback: r`Não necessariamente: em $\dfrac{x^3}{x^2+y^2}$, todas as retas dão $0$ e o limite realmente existe e vale $0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "parciais",
      title: "Derivadas parciais",
      blocks: [
        {
          type: "text",
          text: r`Agora queremos medir a **taxa de variação** (inclinação) de uma função de duas variáveis. Numa superfície 3D, a inclinação depende da direção em que você anda. As duas direções básicas são paralelas aos eixos: andar na direção $x$ (com $y$ congelado) ou andar na direção $y$ (com $x$ congelado).`,
        },
        {
          type: "intuition",
          title: "Fatiando a superfície com um plano",
          text: r`Ao fixar $y=y_0$, você fatia a superfície com um plano vertical paralelo ao eixo $x$ e enxerga uma curva comum de uma variável só: $g(x)=f(x,y_0)$. A **derivada parcial em relação a $x$** ($f_x$ ou $\frac{\partial f}{\partial x}$) é apenas a inclinação dessa curva naquele corte. Da mesma forma, $f_y$ (ou $\frac{\partial f}{\partial y}$) é a inclinação do corte quando você congela $x=x_0$.`,
        },
        {
          type: "formula",
          title: "Definição e regra prática",
          text: r`$$f_x(x,y)=\frac{\partial f}{\partial x}=\lim_{h\to 0}\frac{f(x+h,y)-f(x,y)}{h},\qquad f_y(x,y)=\frac{\partial f}{\partial y}=\lim_{h\to 0}\frac{f(x,y+h)-f(x,y)}{h}$$ **Na prática:** para achar $f_x$, derive em $x$ usando as regras do Cálculo 1 e tratando $y$ como uma **constante comum**. Para achar $f_y$, derive em $y$ tratando $x$ como constante.`,
        },
        {
          type: "warning",
          text: r`Cuidado quando $x$ está na base e $y$ no expoente, como em $f(x,y)=x^y$ ($x>0$). Para $f_x$, $y$ é constante, então vale a **regra da potência**: $f_x=y x^{y-1}$. Para $f_y$, $x$ é constante, então vale a **regra da exponencial**: $f_y=x^y\ln x$. Nunca misture as duas!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Derivadas parciais de primeira ordem",
          open: true,
          statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=x^2y+e^{xy}$.`,
          understand: r`Temos dois termos somados. Em cada derivada parcial, uma letra manda (é a variável) e a outra apenas acompanha como número fixo.`,
          steps: [
            r`**Calcule $f_x$ ($y$ constante):** em $x^2y$, mantemos $y$ multiplicando e derivamos $x^2$, obtendo $2xy$. Em $e^{xy}$, pela regra da cadeia em $x$, a derivada de $e^{(\text{const})\cdot x}$ é $\text{const}\cdot e^{(\text{const})\cdot x}=ye^{xy}$. Somando: $$f_x=2xy+ye^{xy}.$$`,
            r`**Calcule $f_y$ ($x$ constante):** em $x^2y$, $x^2$ é constante multiplicando $y$, então a derivada em $y$ é $x^2\cdot 1=x^2$. Em $e^{xy}$, agora $x$ é a constante no expoente, então a derivada em $y$ é $xe^{xy}$. Somando: $$f_y=x^2+xe^{xy}.$$`,
          ],
          answer: r`$f_x=2xy+ye^{xy}$ e $f_y=x^2+xe^{xy}$`,
          takeaway: r`Em $e^{xy}$, derivar em $x$ faz descer $y$, e derivar em $y$ faz descer $x$.`,
        },
        {
          type: "text",
          text: r`Como $f_x$ e $f_y$ também são funções de $(x,y)$, podemos derivá-las de novo para obter as **derivadas parciais de segunda ordem**: $f_{xx}$, $f_{xy}$, $f_{yx}$ e $f_{yy}$. Fique atento à ordem nas duas notações: em subscrito ($f_{xy}=(f_x)_y$), você deriva da **esquerda para a direita** (primeiro $x$, depois $y$); na notação de Leibniz $\left(\dfrac{\partial^2 f}{\partial y\,\partial x}=\dfrac{\partial}{\partial y}\!\left(\dfrac{\partial f}{\partial x}\right)\right)$, você deriva da **direita para a esquerda** (primeiro $x$, depois $y$).`,
        },
        {
          type: "formula",
          title: "Teorema de Clairaut (derivadas mistas)",
          text: r`Se $f_{xy}$ e $f_{yx}$ forem contínuas perto de $(a,b)$, a ordem de derivação não importa: $$f_{xy}(a,b)=f_{yx}(a,b)$$`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Segunda ordem e Teorema de Clairaut",
          open: false,
          statement: r`Para $f(x,y)=x^3y^2+\cos(2x+y)$, calcule $f_{xx}$ e $f_{xy}$, e confira se $f_{yx}$ dá o mesmo resultado.`,
          understand: r`Primeiro achamos $f_x$ e $f_y$; depois derivamos novamente. Como $f$ combina polinômios e cosseno, as derivadas são contínuas e $f_{xy}$ deve bater com $f_{yx}$.`,
          steps: [
            r`**Calcule $f_x$:** $f_x=3x^2y^2-2\sen(2x+y)$ (o $2$ sai pela regra da cadeia de $2x+y$ em relação a $x$).`,
            r`**Derive $f_x$ em $x$ e depois em $y$:** $$f_{xx}=6xy^2-4\cos(2x+y),\qquad f_{xy}=6x^2y-2\cos(2x+y).$$`,
            r`**Confira com $f_{yx}$:** temos $f_y=2x^3y-\sen(2x+y)$; derivando em $x$, vem $f_{yx}=6x^2y-2\cos(2x+y)$, idêntico a $f_{xy}$.`,
          ],
          answer: r`$f_{xx}=6xy^2-4\cos(2x+y)$ e $f_{xy}=f_{yx}=6x^2y-2\cos(2x+y)$`,
          takeaway: r`Em funções suaves, calcular $f_{yx}$ é um ótimo jeito de conferir $f_{xy}$ (ou escolher a ordem mais fácil na prova).`,
        },
      ],
    },
    {
      id: "cadeia",
      title: "Regra da cadeia e derivação implícita",
      blocks: [
        {
          type: "text",
          text: r`Muitas vezes uma grandeza $z=f(x,y)$ depende da posição $(x,y)$, e essa posição muda com o tempo $t$: pense numa formiga andando pela curva $(x(t),y(t))$ sobre uma chapa aquecida. Como calcular a taxa de variação $\dfrac{dz}{dt}$ da temperatura sentida pela formiga sem precisar substituir tudo em função de $t$ antes?`,
        },
        {
          type: "intuition",
          title: "Árvore de dependências: some todos os caminhos",
          text: r`Quando $t$ muda um pouquinho, ele afeta $z$ por **dois caminhos**: mexendo em $x$ e mexendo em $y$. Pelo caminho de $x$, a variação de $z$ é a sensibilidade $\frac{\partial z}{\partial x}$ vezes a velocidade $\frac{dx}{dt}$. Pelo caminho de $y$, é $\frac{\partial z}{\partial y}$ vezes $\frac{dy}{dt}$. A variação total $\dfrac{dz}{dt}$ é simplesmente a soma dos dois efeitos.`,
        },
        {
          type: "formula",
          title: "Regra da cadeia",
          text: r`Se $z=f(x,y)$ com $x=x(t)$ e $y=y(t)$: $$\frac{dz}{dt}=\frac{\partial z}{\partial x}\frac{dx}{dt}+\frac{\partial z}{\partial y}\frac{dy}{dt}$$ Se $x=x(u,v)$ e $y=y(u,v)$ dependerem de duas variáveis (como coordenadas polares $r,\theta$), trocamos $d$ por $\partial$ e fazemos uma fórmula para cada variável: $$\frac{\partial z}{\partial u}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial u}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial u},\qquad \frac{\partial z}{\partial v}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial v}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial v}$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Regra da cadeia num instante t",
          open: true,
          statement: r`Se $z=x^2y+3xy^4$, com $x=\sen(2t)$ e $y=\cos t$, calcule $\dfrac{dz}{dt}$ em $t=0$.`,
          understand: r`Substituir $x$ e $y$ dentro de $z$ daria uma expressão trigonométrica enorme. Usando a regra da cadeia, calculamos as derivadas separadamente e já trocamos os valores numéricos de $t=0$ antes de multiplicar.`,
          steps: [
            r`**Calcule as parciais de $z$:** $$\frac{\partial z}{\partial x}=2xy+3y^4,\qquad \frac{\partial z}{\partial y}=x^2+12xy^3.$$`,
            r`**Calcule as derivadas de $x(t)$ e $y(t)$:** $$\frac{dx}{dt}=2\cos(2t),\qquad \frac{dy}{dt}=-\sen t.$$`,
            r`**Avalie tudo em $t=0$:** temos $x(0)=\sen 0=0$ e $y(0)=\cos 0=1$. Nas derivadas temporais, $\left.\dfrac{dx}{dt}\right|_{t=0}=2\cos 0=2$ e $\left.\dfrac{dy}{dt}\right|_{t=0}=-\sen 0=0$.`,
            r`**Substitua nas parciais e aplique a fórmula:** em $(0,1)$, $\dfrac{\partial z}{\partial x}=2(0)(1)+3(1)^4=3$ e $\dfrac{\partial z}{\partial y}=0^2+0=0$. Portanto, $$\left.\frac{dz}{dt}\right|_{t=0}=3\cdot 2 + 0\cdot 0 = 6.$$`,
          ],
          answer: r`$\left.\dfrac{dz}{dt}\right|_{t=0}=6$`,
          takeaway: r`Se a questão pede $\dfrac{dz}{dt}$ num valor específico $t_0$, encontre $x(t_0), y(t_0), x'(t_0), y'(t_0)$ primeiro e só trabalhe com números!`,
        },
        {
          type: "text",
          text: r`E quando $z$ não vem isolado, mas preso numa equação implícita $F(x,y,z)=0$ (como $x^2+y^2+z^2-1=0$)? Não precisa isolar $z$! Basta derivar a equação $F(x,y,z(x,y))=0$ em $x$ pela regra da cadeia (com $y$ constante, logo $\frac{\partial y}{\partial x}=0$): $$F_x\cdot 1 + F_y\cdot 0 + F_z\cdot\frac{\partial z}{\partial x}=0 \implies \frac{\partial z}{\partial x}=-\frac{F_x}{F_z}.$$`,
        },
        {
          type: "formula",
          title: "Derivação implícita",
          text: r`Para $F(x,y)=0$ definindo $y(x)$: $$\frac{dy}{dx}=-\frac{F_x}{F_y}\quad (F_y\ne 0)$$ Para $F(x,y,z)=0$ definindo $z(x,y)$: $$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z},\qquad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}\quad (F_z\ne 0)$$`,
        },
        {
          type: "warning",
          text: r`Dois cuidados para não perder ponto bobo: (1) passe **todos** os termos para o mesmo lado para montar $F=0$ antes de derivar, e (2) não esqueça o **sinal de menos** nem inverta a fração! Dica visual: em $\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}$, a letra de baixo ($x$) vai para o numerador ($F_x$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 6 — Derivação implícita na esfera",
          open: true,
          statement: r`Na esfera $x^2+y^2+z^2=1$, calcule $\dfrac{\partial z}{\partial x}$ e $\dfrac{\partial z}{\partial y}$ (para $z\ne 0$).`,
          understand: r`Em vez de isolar $z=\pm\sqrt{1-x^2-y^2}$ e derivar uma raiz quadrada, jogamos tudo para um lado para formar $F(x,y,z)=0$ e usamos as fórmulas da derivação implícita.`,
          steps: [
            r`**Escreva na forma $F(x,y,z)=0$:** passe o $1$ para a esquerda, obtendo $$F(x,y,z)=x^2+y^2+z^2-1=0.$$`,
            r`**Calcule as três parciais de $F$** (tratando $x,y,z$ como variáveis independentes): $$F_x=2x,\qquad F_y=2y,\qquad F_z=2z.$$`,
            r`**Aplique as fórmulas implícitas:** $$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}=-\frac{2x}{2z}=-\frac{x}{z},\qquad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}=-\frac{2y}{2z}=-\frac{y}{z}.$$`,
          ],
          answer: r`$\dfrac{\partial z}{\partial x}=-\dfrac{x}{z}$ e $\dfrac{\partial z}{\partial y}=-\dfrac{y}{z}$`,
          pitfalls: [
            r`Esquecer o sinal de menos da fórmula ou colocar $F_z$ no numerador.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`A equação $x^2z+yz^3=4$ define $z$ implicitamente como função de $x$ e $y$. Qual expressão dá corretamente $\dfrac{\partial z}{\partial x}$?`,
          options: [
            {
              label: r`$-\dfrac{2xz}{x^2+3yz^2}$`,
              correct: true,
              feedback: r`Perfeito! Com $F(x,y,z)=x^2z+yz^3-4=0$, temos $F_x=2xz$ e $F_z=x^2+3yz^2$, logo $\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}=-\dfrac{2xz}{x^2+3yz^2}$.`,
            },
            {
              label: r`$\dfrac{2xz}{x^2+3yz^2}$`,
              feedback: r`Quase! Você calculou $F_x$ e $F_z$ direitinho, mas esqueceu o sinal de menos da fórmula $\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}$.`,
            },
            {
              label: r`$-\dfrac{x^2+3yz^2}{2xz}$`,
              feedback: r`A fração ficou de cabeça para baixo: a fórmula é $-\dfrac{F_x}{F_z}$ (a variável de baixo $x$ vai no numerador), e não $-\dfrac{F_z}{F_x}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=x^3y^2-2xy$.`,
        hint: r`Uma variável de cada vez; a outra é constante.`,
        steps: [r`$f_x=3x^2y^2-2y$ e $f_y=2x^3y-2x$.`],
        answer: r`$f_x=3x^2y^2-2y$ e $f_y=2x^3y-2x$`,
      },
      {
        statement: r`Qual é o domínio de $f(x,y)=\ln(x-y)$?`,
        hint: r`O logaritmo pede argumento positivo.`,
        steps: [r`$x-y>0$.`],
        answer: r`O semiplano $y<x$, abaixo da reta $y=x$`,
      },
      {
        statement: r`Para $f(x,y)=e^x\sen y$, calcule $f_x$ e $f_y$ no ponto $\left(0,\frac\pi2\right)$.`,
        hint: r`Derive e depois substitua.`,
        steps: [r`$f_x=e^x\sen y$ e $f_y=e^x\cos y$. No ponto: $1$ e $0$.`],
        answer: r`$f_x=1$ e $f_y=0$`,
      },
      {
        statement: r`Descreva as curvas de nível de $f(x,y)=x^2+y^2$.`,
        hint: r`Resolva $x^2+y^2=c$ para cada $c$.`,
        steps: [r`Para $c>0$, círculos de raio $\sqrt c$; para $c=0$, só a origem; para $c<0$, nada.`],
        answer: r`Círculos centrados na origem, de raio $\sqrt c$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$.`,
        hint: r`$\frac{x^2}{x^2+y^2}\le1$.`,
        steps: [
          r`$\left|\dfrac{x^2y}{x^2+y^2}\right|=\dfrac{x^2}{x^2+y^2}|y|\le|y|$.`,
          r`Como $|y|\to0$, pelo confronto o limite é $0$.`,
        ],
        answer: r`$0$`,
      },
      {
        statement: r`Mostre que $f(x,y)=\ln(x^2+y^2)$ satisfaz $f_{xx}+f_{yy}=0$.`,
        hint: r`Calcule $f_{xx}$ e use a simetria para $f_{yy}$.`,
        steps: [
          r`$f_x=\dfrac{2x}{x^2+y^2}$ e $f_{xx}=\dfrac{2(y^2-x^2)}{(x^2+y^2)^2}$.`,
          r`Trocando os papéis, $f_{yy}=\dfrac{2(x^2-y^2)}{(x^2+y^2)^2}$. A soma é $0$.`,
        ],
        answer: r`$f_{xx}+f_{yy}=0$`,
      },
      {
        statement: r`Se $z=xy^2$, com $x=t^2$ e $y=e^t$, calcule $\dfrac{dz}{dt}$ em $t=1$.`,
        hint: r`$z_x\,x'+z_y\,y'$.`,
        steps: [
          r`$\dfrac{dz}{dt}=y^2\cdot2t+2xy\cdot e^t$.`,
          r`Em $t=1$: $x=1$ e $y=e$. Fica $2e^2+2e^2$.`,
        ],
        answer: r`$4e^2$`,
      },
    ],
    [
      {
        statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$ não existe.`,
        hint: r`Compare os eixos.`,
        steps: [r`Pelo eixo $x$ ($y=0$): $1$. Pelo eixo $y$ ($x=0$): $-1$.`],
        answer: r`Não existe`,
      },
      {
        statement: r`Em $x^3+y^3+z^3+6xyz=1$, calcule $\dfrac{\partial z}{\partial x}$.`,
        hint: r`$-\frac{F_x}{F_z}$.`,
        steps: [r`$F_x=3x^2+6yz$ e $F_z=3z^2+6xy$.`],
        answer: r`$\dfrac{\partial z}{\partial x}=-\dfrac{x^2+2yz}{z^2+2xy}$`,
      },
      {
        statement: r`Verifique o teorema de Clairaut para $f(x,y)=x^2y^3+\sen(xy)$.`,
        hint: r`Calcule $f_{xy}$ e $f_{yx}$ separadamente.`,
        steps: [
          r`$f_x=2xy^3+y\cos(xy)$, logo $f_{xy}=6xy^2+\cos(xy)-xy\sen(xy)$.`,
          r`$f_y=3x^2y^2+x\cos(xy)$, logo $f_{yx}=6xy^2+\cos(xy)-xy\sen(xy)$.`,
        ],
        answer: r`$f_{xy}=f_{yx}=6xy^2+\cos(xy)-xy\sen(xy)$`,
      },
    ],
    [
      {
        statement: r`Mostre que $u(x,t)=e^{-t}\sen x$ satisfaz a equação do calor $u_t=u_{xx}$.`,
        hint: r`Derive uma vez em $t$ e duas em $x$.`,
        steps: [r`$u_t=-e^{-t}\sen x$, $u_x=e^{-t}\cos x$ e $u_{xx}=-e^{-t}\sen x$.`],
        answer: r`$u_t=u_{xx}=-e^{-t}\sen x$`,
      },
      {
        statement: r`Se $z=f(x,y)$ com $x=r\cos\theta$ e $y=r\sen\theta$, mostre que $z_r^2+\dfrac{z_\theta^2}{r^2}=f_x^2+f_y^2$.`,
        hint: r`Escreva $z_r$ e $z_\theta$ pela regra da cadeia e some os quadrados.`,
        steps: [
          r`$z_r=f_x\cos\theta+f_y\sen\theta$ e $z_\theta=-f_xr\sen\theta+f_yr\cos\theta$.`,
          r`$z_r^2+\frac{z_\theta^2}{r^2}=f_x^2(\cos^2\theta+\sen^2\theta)+f_y^2(\sen^2\theta+\cos^2\theta)$, pois os termos cruzados se cancelam.`,
        ],
        answer: r`A soma é $f_x^2+f_y^2$`,
      },
      {
        statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^4+y^2}$ não existe, embora valha $0$ em toda reta pela origem.`,
        hint: r`Teste a parábola $y=x^2$.`,
        steps: [
          r`Na reta $y=mx$: $\dfrac{mx^3}{x^4+m^2x^2}=\dfrac{mx}{x^2+m^2}\to0$. No eixo $y$ também dá $0$.`,
          r`Na parábola $y=x^2$: $\dfrac{x^4}{2x^4}=\dfrac12$.`,
        ],
        answer: r`Não existe: as retas dão $0$ e a parábola dá $\frac12$`,
      },
    ],
  ],
  moreTopics: [],
};
