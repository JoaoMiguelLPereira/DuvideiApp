import type { Lesson } from "../types";

const r = String.raw;

/** Aplicações da Integral, do Cálculo B (MAT1158) da PUC-Rio. */
export const aplicacoesDaIntegral: Lesson = {
  slug: "aplicacoes-da-integral",
  title: "Aplicações da Integral",
  summary:
    "Valor médio, trabalho, massa e centro de massa, área de superfície de revolução e força de um fluido.",
  goals: [
    "calcular o valor médio de uma função",
    "calcular trabalho, massa e centro de massa com integrais",
    "calcular áreas de superfícies de revolução e forças hidrostáticas",
  ],
  sections: [
    {
      id: "ideia",
      title: "Somar pedacinhos: valor médio, trabalho e massa",
      blocks: [
        {
          type: "text",
          text: r`Quando uma grandeza é constante, a conta é de multiplicação: força vezes distância dá trabalho; densidade vezes comprimento dá massa; altura vezes largura dá área. O problema aparece quando **a grandeza muda ao longo do caminho** — uma mola fica mais dura quanto mais você estica, uma barra é mais densa numa ponta que na outra, a pressão da água aumenta com a profundidade.`,
        },
        {
          type: "intuition",
          title: "O truque de todas as aplicações",
          text: r`Em vez de tentar calcular tudo de uma vez, você **fatie o problema em pedacinhos tão finos** que, dentro de um único pedacinho de largura $dx$, tudo parece constante. Calcule a contribuição desse único pedacinho (um elemento $dW$, $dM$, $dF$...) e depois **use a integral para somar todos os pedaços** de $a$ até $b$.`,
        },
        {
          type: "recipe",
          title: "Receita universal para montar qualquer integral",
          steps: [
            r`**Escolha a variável de corte** ($x$, $y$ ou $h$) e identifique onde o objeto começa e termina ($[a, b]$).`,
            r`**Escreva a contribuição de uma única fatia** na posição $x$, tratando o que varia como constante naquela fatia fina.`,
            r`**Integre de $a$ até $b$** para somar todas as fatias (trocando $\Delta x$ por $dx$).`,
          ],
        },
        {
          type: "text",
          text: r`A primeira aplicação dessa ideia é perguntar: *se uma função $f(x)$ variou de $a$ até $b$, qual altura constante daria exatamente a mesma área total?* Essa altura é o **valor médio** de $f$ no intervalo.`,
        },
        {
          type: "formula",
          title: "Valor médio de uma função e Teorema do Valor Médio",
          text: r`$$\bar f=\frac{1}{b-a}\int_a^b f(x)\,dx$$ Aqui $\int_a^b f(x)\,dx$ é a área líquida total e $b-a$ é a largura da base. Pelo **Teorema do Valor Médio para Integrais**, se $f$ for contínua em $[a,b]$, existe pelo menos um ponto $c\in[a,b]$ em que $f(c)=\bar f$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de f(x) = sen(x) em [0, pi] comparado com a reta horizontal de altura média 2/pi.",
            caption: "A área sob f(x) = sen(x) em [0, π] é igual à área do retângulo de altura constante f̄ = 2/π ≈ 0,64.",
            x: [0, 3.15],
            y: [0, 1.15],
            curves: [
              { f: (x) => Math.sin(x), label: "f(x) = sen(x)", color: 1 },
              { f: () => 2 / Math.PI, label: "Valor médio f̄ = 2/π", color: 2, dashed: true },
            ],
            area: {
              top: (x) => Math.sin(x),
              bottom: () => 0,
              from: 0,
              to: Math.PI,
            },
            points: [
              {
                x: Math.asin(2 / Math.PI),
                y: 2 / Math.PI,
                label: "f(c) = f̄",
              },
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Valor médio e ponto c",
          open: true,
          statement: r`Encontre o valor médio de $f(x)=3x^2+1$ no intervalo $[0,2]$ e determine o ponto $c\in[0,2]$ onde $f(c)=\bar f$.`,
          understand: r`Primeiro integramos $f(x)$ em $[0,2]$ e dividimos pelo comprimento do intervalo ($2-0=2$). Depois igualamos $f(c)$ ao valor encontrado.`,
          steps: [
            r`**Calcule a integral em $[0,2]$:** $$\int_0^2(3x^2+1)\,dx=\left[x^3+x\right]_0^2=(2^3+2)-(0)=10.$$`,
            r`**Divida pelo comprimento do intervalo** $b-a=2-0=2$: $$\bar f=\frac{10}{2}=5.$$`,
            r`**Encontre $c\in[0,2]$** resolvendo $f(c)=\bar f$: $$3c^2+1=5\implies 3c^2=4\implies c^2=\frac{4}{3}.$$ Como $c$ deve estar em $[0,2]$, descartamos o sinal negativo e ficamos com $c=\dfrac{2}{\sqrt3}=\dfrac{2\sqrt3}{3}\approx 1{,}15$.`,
          ],
          answer: r`$\bar f=5$, atingido em $c=\dfrac{2\sqrt3}{3}$`,
          pitfalls: [
            r`Esquecer de dividir por $(b-a)$ na frente da integral: sem o $\frac{1}{b-a}$, você calcula a área, não a média.`,
          ],
        },
        {
          type: "text",
          text: r`Agora pense em **trabalho** na Física. Se você empurra uma caixa com força constante $F$ por uma distância $d$, o trabalho é $W=F\cdot d$. Mas e se a força mudar conforme a posição $x$, como numa **mola**? Pela **Lei de Hooke**, para manter uma mola deslocada $x$ metros da posição natural (repouso), você precisa fazer força $F(x)=kx$, onde $k$ é a constante elástica da mola. Num deslocamento minúsculo $dx$, a força quase não muda, então o trabalho nesse pedacinho é $dW=F(x)\,dx$. Somando tudo de $a$ até $b$, chegamos à integral.`,
        },
        {
          type: "formula",
          title: "Trabalho de uma força variável e Lei de Hooke",
          text: r`$$W=\int_a^b F(x)\,dx$$ Para uma mola com $F(x)=kx$ (onde $x$ é a deformação a partir do comprimento natural), o trabalho para ir da deformação $x_1$ até $x_2$ é: $$W=\int_{x_1}^{x_2} kx\,dx=\frac{1}{2}k\left(x_2^2-x_1^2\right)$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Trabalho para esticar uma mola já tensionada",
          open: true,
          statement: r`Uma mola tem constante elástica $k=200\text{ N/m}$. Calcule o trabalho necessário para esticá-la de $x=0{,}1\text{ m}$ até $x=0{,}3\text{ m}$ (medidos a partir do seu comprimento natural).`,
          understand: r`A força cresce linearmente com a deformação: $F(x)=200x$. Como a mola já começa esticada em $0{,}1\text{ m}$, os limites da integral são de $0{,}1$ até $0{,}3$ (não de $0$ até $0{,}2$!).`,
          steps: [
            r`**Monte a integral do trabalho** com $F(x)=200x$ e limites $[0{,}1;\,0{,}3]$: $$W=\int_{0{,}1}^{0{,}3} 200x\,dx.$$`,
            r`**Calcule a primitiva e aplique os limites:** $$W=\left[100x^2\right]_{0{,}1}^{0{,}3}=100\left(0{,}3^2-0{,}1^2\right)=100(0{,}09-0{,}01)=100\cdot 0{,}08=8.$$`,
          ],
          answer: r`$8\text{ J}$`,
          pitfalls: [
            r`Usar $\frac{1}{2}k(\Delta x)^2=\frac{1}{2}\cdot 200\cdot(0{,}2)^2=4\text{ J}$: essa fórmula só vale quando a mola parte do repouso ($x_1=0$). Esticar de $0{,}1$ a $0{,}3\text{ m}$ exige mais força do que esticar de $0$ a $0{,}2\text{ m}$.`,
            r`Se o enunciado der a deformação em centímetros, converta para metros antes de integrar se $k$ estiver em $\text{N/m}$.`,
          ],
        },
        {
          type: "text",
          text: r`A mesma lógica resolve **massa e centro de massa** de uma barra reta sobre o intervalo $[a,b]$ cuja densidade linear $\rho(x)$ (massa por unidade de comprimento, em $\text{kg/m}$) varia ao longo da barra. Um pedacinho de comprimento $dx$ na posição $x$ tem massa $dM=\rho(x)\,dx$. Somando os $dM$, temos a massa total $M$. Já o **centro de massa** $\bar x$ é o ponto de equilíbrio da barra: uma média das posições $x$, ponderada pela massa de cada pedacinho.`,
        },
        {
          type: "formula",
          title: "Massa e centro de massa de uma barra",
          text: r`$$M=\int_a^b \rho(x)\,dx \qquad \bar x=\frac{1}{M}\int_a^b x\,\rho(x)\,dx$$ A integral $\int_a^b x\,\rho(x)\,dx$ é chamada de **momento** da barra em relação à origem. Quanto maior a densidade $\rho(x)$ em uma região, mais ela "puxa" $\bar x$ para perto dela.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Massa e ponto de equilíbrio de uma barra",
          open: true,
          statement: r`Uma barra de $3\text{ m}$ ocupa o intervalo $[0,3]$ e tem densidade linear $\rho(x)=1+2x\text{ kg/m}$. Encontre sua massa total $M$ e a posição do centro de massa $\bar x$.`,
          understand: r`Primeiro integramos $\rho(x)$ para achar a massa $M$. Depois integramos $x\,\rho(x)$ (o momento) e dividimos por $M$.`,
          steps: [
            r`**Calcule a massa total $M$:** $$M=\int_0^3(1+2x)\,dx=\left[x+x^2\right]_0^3=(3+9)-0=12\text{ kg}.$$`,
            r`**Calcule o momento em relação à origem:** $$\int_0^3 x(1+2x)\,dx=\int_0^3(x+2x^2)\,dx=\left[\frac{x^2}{2}+\frac{2x^3}{3}\right]_0^3=\frac{9}{2}+\frac{2\cdot 27}{3}=\frac{9}{2}+18=\frac{45}{2}\text{ kg}\cdot\text{m}.$$`,
            r`**Divida o momento pela massa** para achar $\bar x$: $$\bar x=\frac{45/2}{12}=\frac{45}{24}=\frac{15}{8}=1{,}875\text{ m}.$$`,
          ],
          answer: r`$M=12\text{ kg}$ e $\bar x=\dfrac{15}{8}\text{ m}=1{,}875\text{ m}$`,
          takeaway: r`Faça um teste de sanidade: o meio geométrico da barra é $1{,}5\text{ m}$, e $\rho(x)=1+2x$ cresce para a direita. Por isso $\bar x=1{,}875\text{ m}$ tinha mesmo que ficar maior que $1{,}5\text{ m}$!`,
        },
        {
          type: "checkpoint",
          question: r`Uma barra ocupa $[0,4]$ e fica cada vez mais densa perto de $x=0$ (por exemplo, $\rho(x)=5-x$). Sem fazer conta, onde você espera que esteja o centro de massa $\bar x$?`,
          options: [
            {
              label: r`Exatamente no meio, em $\bar x=2$`,
              feedback: r`$\bar x=2$ só aconteceria se a barra fosse homogênea ($\rho$ constante) ou simétrica em torno de $x=2$. Aqui o lado esquerdo pesa mais.`,
            },
            {
              label: r`Mais perto da ponta esquerda ($\bar x<2$)`,
              correct: true,
              feedback: r`Isso! Como há mais massa concentrada perto de $x=0$, o ponto de equilíbrio $\bar x$ é puxado para a esquerda do centro geométrico ($2$).`,
            },
            {
              label: r`Mais perto da ponta direita ($\bar x>2$)`,
              feedback: r`Ao contrário: $\rho(0)=5$ é maior que $\rho(4)=1$, então a ponta pesada é a esquerda, não a direita.`,
            },
          ],
        },
      ],
    },
    {
      id: "geometria",
      title: "Centroide, superfícies e fluidos",
      blocks: [
        {
          type: "text",
          text: r`Quando passamos de uma barra unidimensional para uma **chapa plana homogênea** (densidade constante $\rho$) sob o gráfico $y=f(x)\ge 0$ em $[a,b]$, o centro de massa depende apenas da geometria e recebe o nome de **centroide** $(\bar x,\bar y)$.`,
        },
        {
          type: "intuition",
          title: "De onde vem aquele f²/2 no ȳ?",
          text: r`Imagine fatiar a região em retângulos verticais bem finos na posição $x$, com base $dx$ e altura $f(x)$. A área de uma fatia é $dA=f(x)\,dx$. O centro de um retângulo vertical fica exatamente na metade da altura: sua coordenada $x$ é $x$, e sua coordenada $y$ é $\frac{f(x)}{2}$. Multiplicando cada coordenada pela área $dA$ da fatia e integrando: o momento em $y$ ganha $x\cdot f(x)\,dx$, e o momento em $x$ ganha $\frac{f(x)}{2}\cdot f(x)\,dx=\frac{f(x)^2}{2}\,dx$.`,
        },
        {
          type: "formula",
          title: "Centroide da região sob y = f(x) ≥ 0",
          text: r`$$A=\int_a^b f(x)\,dx \qquad \bar x=\frac{1}{A}\int_a^b x\,f(x)\,dx \qquad \bar y=\frac{1}{A}\int_a^b \frac{f(x)^2}{2}\,dx$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Centroide sob uma curva",
          open: true,
          statement: r`Calcule o centroide $(\bar x,\bar y)$ da região limitada por $y=\sqrt{x}$, o eixo $x$ e a reta $x=4$.`,
          understand: r`A região está entre $y=0$ e $f(x)=\sqrt{x}$ no intervalo $[0,4]$. Vamos calcular a área $A$ e depois os dois momentos divididos por $A$.`,
          steps: [
            r`**Calcule a área $A$:** $$A=\int_0^4 x^{1/2}\,dx=\left[\frac{2}{3}x^{3/2}\right]_0^4=\frac{2}{3}\cdot 4^{3/2}=\frac{2}{3}\cdot 8=\frac{16}{3}.$$`,
            r`**Calcule $\bar x$:** primeiro o momento $\int_0^4 x\cdot x^{1/2}\,dx$: $$\int_0^4 x^{3/2}\,dx=\left[\frac{2}{5}x^{5/2}\right]_0^4=\frac{2}{5}\cdot 32=\frac{64}{5}.$$ Dividindo pela área $A=\frac{16}{3}$: $$\bar x=\frac{64/5}{16/3}=\frac{64}{5}\cdot\frac{3}{16}=\frac{12}{5}=2{,}4.$$`,
            r`**Calcule $\bar y$:** note que $f(x)^2=(\sqrt{x})^2=x$, então: $$\int_0^4 \frac{f(x)^2}{2}\,dx=\frac{1}{2}\int_0^4 x\,dx=\frac{1}{2}\left[\frac{x^2}{2}\right]_0^4=\frac{1}{2}\cdot 8=4.$$ Dividindo por $A=\frac{16}{3}$: $$\bar y=\frac{4}{16/3}=\frac{12}{16}=\frac{3}{4}=0{,}75.$$`,
          ],
          answer: r`$\left(\dfrac{12}{5},\;\dfrac{3}{4}\right)$`,
          takeaway: r`Confira se o centroide faz sentido no desenho: a região tem $x\in[0,4]$ e é mais alta à direita ($\bar x=2{,}4>2$), e tem $y\in[0,2]$ sendo mais larga embaixo ($\bar y=0{,}75<1$).`,
        },
        {
          type: "text",
          text: r`Agora vamos para a **área de superfície de revolução**. Quando giramos o gráfico de $y=f(x)\ge 0$ (com $x\in[a,b]$) em torno do eixo $x$, cada pedacinho inclinado da curva de comprimento $ds=\sqrt{1+f'(x)^2}\,dx$ dá uma volta completa formando uma fita estreita (como a lateral de um tronco de cone fino). Essa fita tem circunferência $2\pi f(x)$ (pois o raio é $y=f(x)$) e largura inclinada $ds$.`,
        },
        {
          type: "formula",
          title: "Área de superfície de revolução (em torno do eixo x)",
          text: r`$$S=2\pi\int_a^b f(x)\sqrt{1+f'(x)^2}\,dx$$ Lembre da estrutura: $(\text{comprimento do círculo } 2\pi r)\times(\text{comprimento do arco } ds)$.`,
        },
        {
          type: "compare",
          title: "Não confunda volume de disco com área de superfície",
          left: {
            label: "Área de superfície (casca externa)",
            tone: "good",
            items: [
              r`Mede a **casca** (só o contorno gira em torno do eixo $x$).`,
              r`Usa a circunferência $2\pi f(x)$ multiplicada pelo arco inclinado $ds=\sqrt{1+f'(x)^2}\,dx$.`,
              r`Errar trocando $ds$ por $dx$ subestima a área sempre que a curva é inclinada!`,
            ],
          },
          right: {
            label: "Volume de revolução (sólido cheio)",
            tone: "neutral",
            items: [
              r`Mede o **miolo preenchido** dentro do sólido.`,
              r`Usa a área do disco $\pi f(x)^2$ multiplicada pela espessura reta $dx$.`,
              r`Aqui não entra $f'(x)$ na fórmula dos discos.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Área de superfície simplificando a raiz",
          open: true,
          statement: r`Calcule a área da superfície gerada pela rotação de $y=2\sqrt{x}$, para $x\in[3,8]$, em torno do eixo $x$.`,
          understand: r`Calculamos $f'(x)$, montamos $\sqrt{1+f'(x)^2}$ e simplificamos o produto $f(x)\sqrt{1+f'(x)^2}$ antes de tentar integrar.`,
          steps: [
            r`**Calcule a derivada $f'(x)$:** como $f(x)=2x^{1/2}$, temos $$f'(x)=2\cdot\frac{1}{2}x^{-1/2}=\frac{1}{\sqrt{x}}.$$`,
            r`**Monte e simplifique o integrando:** $$1+f'(x)^2=1+\frac{1}{x}=\frac{x+1}{x}.$$ Ao multiplicar por $f(x)=2\sqrt{x}$, o $\sqrt{x}$ cancela: $$f(x)\sqrt{1+f'(x)^2}=2\sqrt{x}\cdot\frac{\sqrt{x+1}}{\sqrt{x}}=2\sqrt{x+1}.$$`,
            r`**Integre de $3$ até $8$:** $$S=2\pi\int_3^8 2\sqrt{x+1}\,dx=4\pi\int_3^8(x+1)^{1/2}\,dx=4\pi\left[\frac{2}{3}(x+1)^{3/2}\right]_3^8.$$`,
            r`**Substitua os limites:** $$S=\frac{8\pi}{3}\left(9^{3/2}-4^{3/2}\right)=\frac{8\pi}{3}(27-8)=\frac{152\pi}{3}.$$`,
          ],
          answer: r`$\dfrac{152\pi}{3}$`,
          takeaway: r`Em quase toda questão de superfície de revolução, $f(x)$ e $1+f'(x)^2$ são escolhidos para simplificar juntos ou formar um quadrado perfeito dentro da raiz. Simplifique tudo antes de integrar!`,
        },
        {
          type: "checkpoint",
          question: r`Para calcular a área lateral de um cone girando $y=2x$ ($x\in[0,1]$) em torno do eixo $x$, qual é a integral correta?`,
          options: [
            {
              label: r`$2\pi\int_0^1 2x\,dx$`,
              feedback: r`Faltou o fator do arco $ds=\sqrt{1+f'(x)^2}\,dx$! Sem $\sqrt{1+2^2}=\sqrt{5}$, você ignora a inclinação da geratriz do cone.`,
            },
            {
              label: r`$2\pi\int_0^1 2x\sqrt{1+4}\,dx$`,
              correct: true,
              feedback: r`Perfeito! Aqui $f(x)=2x$ e $f'(x)=2$, então $\sqrt{1+f'(x)^2}=\sqrt{1+4}=\sqrt{5}$, dando $2\pi\sqrt{5}\int_0^1 2x\,dx=2\pi\sqrt{5}$.`,
            },
            {
              label: r`$\pi\int_0^1 (2x)^2\,dx$`,
              feedback: r`Essa é a fórmula de **volume** pelo método dos discos ($\pi r^2\,dx$), não a de área da superfície.`,
            },
          ],
        },
        {
          type: "text",
          text: r`As duas últimas aplicações lidam com **fluidos em repouso ou sendo bombeados**. Em um líquido de massa específica $\rho$ e gravidade $g$ (para a água, $\rho g\approx 9800\text{ N/m}^3$), a pressão na profundidade $h$ abaixo da superfície livre vale $P=\rho g h$. Como a pressão cresce com a profundidade, em uma placa vertical submersa a parte de baixo sofre muito mais força que a de cima. Por isso, **fatiamos a placa horizontalmente**: toda faixa fina na profundidade $h$ tem aproximadamente a mesma pressão $\rho g h$ e área $dA=L(h)\,dh$, onde $L(h)$ é a largura da placa naquela profundidade.`,
        },
        {
          type: "formula",
          title: "Força hidrostática numa placa vertical",
          text: r`$$F=\int_a^b \rho\,g\,h\;L(h)\,dh$$ Aqui $h$ é a **profundidade medida a partir da superfície do líquido**, e $L(h)$ é a largura horizontal da placa na profundidade $h$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 6 — Força da água numa comporta triangular",
          open: true,
          statement: r`Uma comporta vertical em forma de triângulo isósceles tem base $4\text{ m}$ rente à superfície da água e altura $3\text{ m}$ apontando para baixo. Calcule a força total da água sobre um lado da comporta (use $\rho g=9800\text{ N/m}^3$).`,
          understand: r`A profundidade $h$ vai de $0$ (superfície, onde a largura é $4\text{ m}$) até $3$ (vértice inferior, onde a largura é $0$). Precisamos achar $L(h)$ usando semelhança de triângulos.`,
          steps: [
            r`**Encontre a largura $L(h)$ na profundidade $h$:** na profundidade $h$, a distância que falta até a ponta de baixo é $3-h$. Por semelhança com o triângulo inteiro (base $4$, altura $3$): $$\frac{L(h)}{4}=\frac{3-h}{3}\implies L(h)=\frac{4}{3}(3-h).$$ (Confira nos extremos: em $h=0$ dá $4$; em $h=3$ dá $0$.)`,
            r`**Monte a integral da força** em $h\in[0,3]$: $$F=\int_0^3 9800\,h\cdot\frac{4}{3}(3-h)\,dh=\frac{39\,200}{3}\int_0^3(3h-h^2)\,dh.$$`,
            r`**Calcule a integral:** $$\int_0^3(3h-h^2)\,dh=\left[\frac{3h^2}{2}-\frac{h^3}{3}\right]_0^3=\frac{27}{2}-9=\frac{9}{2}.$$`,
            r`**Multiplique pela constante da frente:** $$F=\frac{39\,200}{3}\cdot\frac{9}{2}=19\,600\cdot 3=58\,800\text{ N}.$$`,
          ],
          answer: r`$58\,800\text{ N}$`,
          pitfalls: [
            r`Multiplicar a área inteira pela pressão do fundo ($h=3$): a água não empurra o topo com a mesma força que empurra o fundo.`,
            r`Confundir a coordenada vertical $y$ (quando você põe $y=0$ no fundo) com a profundidade $h$ (distância até a superfície da água).`,
          ],
        },
        {
          type: "text",
          text: r`Por fim, e se quisermos **bombear o líquido para fora de um tanque**? Aqui juntamos trabalho e fatiamento horizontal. Cada fatia horizontal de líquido na altura $y$ tem um volume $dV=A_{\text{fatia}}(y)\,dy$, um peso $dF=\rho g\,dV$, e precisa ser erguida por uma **distância de subida** $d(y)$ até a saída no topo do tanque. O trabalho de erguer só essa fatia é $dW=dF\cdot d(y)$, e a integral soma o trabalho de todas as fatias.`,
        },
        {
          type: "warning",
          text: r`Em problemas de bombear líquido, cada fatia sobe uma distância **diferente** (o fundo sobe mais que o topo!). Escolha um eixo claro (por exemplo, $y=0$ no fundo e $y=H$ na borda) e escreva **separadamente** o peso da fatia $\rho g\,A(y)\,dy$ e a distância de subida $d(y)$ antes de integrar.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 7 — Bombeando água de um tanque cônico",
          open: true,
          statement: r`Um tanque em forma de cone invertido (vértice para baixo) tem raio $2\text{ m}$ no topo e altura $4\text{ m}$, e está completamente cheio de água. Calcule o trabalho necessário para bombear toda a água até a borda superior (use $\rho g=9800\text{ N/m}^3$).`,
          understand: r`Vamos colocar $y=0$ no vértice (fundo) e $y=4$ na borda superior. Na altura $y$, a fatia de água é um disco cujo raio $r(y)$ cresce com $y$, e ela precisa subir uma distância $4-y$.`,
          steps: [
            r`**Ache o raio $r(y)$ da fatia** por semelhança de triângulos (no topo $y=4$, o raio é $2$): $$\frac{r(y)}{y}=\frac{2}{4}\implies r(y)=\frac{y}{2}.$$`,
            r`**Escreva o peso $dF$ da fatia** de espessura $dy$: $$dV=\pi r(y)^2\,dy=\pi\frac{y^2}{4}\,dy\implies dF=9800\cdot\frac{\pi y^2}{4}\,dy=2450\pi y^2\,dy.$$`,
            r`**Escreva a distância de subida** até a borda ($y=4$): cada fatia na altura $y$ sobe $d(y)=4-y$.`,
            r`**Integre o trabalho de $y=0$ até $y=4$:** $$W=\int_0^4 2450\pi y^2(4-y)\,dy=2450\pi\int_0^4(4y^2-y^3)\,dy=2450\pi\left[\frac{4y^3}{3}-\frac{y^4}{4}\right]_0^4.$$ Calculando nos limites: $$\frac{4\cdot 64}{3}-\frac{256}{4}=\frac{256}{3}-64=\frac{64}{3}\implies W=2450\pi\cdot\frac{64}{3}=\frac{156\,800\pi}{3}\text{ J}.$$`,
          ],
          answer: r`$\dfrac{156\,800\pi}{3}\text{ J}\approx 1{,}64\cdot 10^5\text{ J}$`,
          takeaway: r`Se o tanque estivesse cheio só até $3\text{ m}$ de altura, o único ajuste seria mudar os limites da integral para $[0,3]$ — a distância até a borda continuaria sendo $4-y$!`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache o valor médio de $f(x)=x^2$ em $[0,3]$.`,
        hint: r`$\frac13\int_0^3x^2\,dx$.`,
        steps: [r`$\frac13\cdot9$.`],
        answer: r`$3$`,
      },
      {
        statement: r`Quanto trabalho se faz para esticar uma mola de $k=100$ N/m em $0{,}2$ m a partir do repouso?`,
        hint: r`$\int_0^{0{,}2}100x\,dx$.`,
        steps: [r`$\frac12\cdot100\cdot0{,}04$.`],
        answer: r`$2$ J`,
      },
      {
        statement: r`Uma barra em $[0,2]$ (metros) tem densidade $\rho(x)=2+x$ kg/m. Qual a massa?`,
        hint: r`$\int_0^2(2+x)\,dx$.`,
        steps: [r`$4+2$.`],
        answer: r`$6$ kg`,
      },
    ],
    [
      {
        statement: r`Ache o valor médio de $\sen x$ em $[0,\pi]$.`,
        hint: r`$\int_0^\pi\sen x\,dx=2$.`,
        steps: [r`$\frac2\pi$.`],
        answer: r`$\dfrac2\pi\approx0{,}64$`,
      },
      {
        statement: r`Qual o trabalho da força $F(x)=3x^2$ N de $x=1$ a $x=2$ m?`,
        hint: r`$\int_1^23x^2\,dx$.`,
        steps: [r`$x^3\Big|_1^2=8-1$.`],
        answer: r`$7$ J`,
      },
      {
        statement: r`Ache o centro de massa de uma barra em $[0,2]$ com densidade $\rho(x)=x$.`,
        hint: r`$M=2$ e $\int_0^2x^2\,dx=\frac83$.`,
        steps: [r`$\bar x=\frac{8/3}{2}$.`],
        answer: r`$\bar x=\dfrac43$ (mais perto da ponta pesada)`,
      },
    ],
    [
      {
        statement: r`Ache o centroide da região sob $y=x^2$ em $[0,1]$.`,
        hint: r`$A=\frac13$.`,
        steps: [
          r`$\bar x=\dfrac{\int_0^1x^3\,dx}{1/3}=\dfrac{1/4}{1/3}=\dfrac34$.`,
          r`$\bar y=\dfrac{\int_0^1\frac{x^4}2\,dx}{1/3}=\dfrac{1/10}{1/3}=\dfrac3{10}$.`,
        ],
        answer: r`$\left(\frac34,\ \frac3{10}\right)$`,
      },
      {
        statement: r`Calcule a área da superfície gerada girando $y=x$, $x\in[0,1]$, em torno do eixo $x$.`,
        hint: r`$\sqrt{1+1}=\sqrt2$.`,
        steps: [r`$2\pi\sqrt2\int_0^1x\,dx=\pi\sqrt2$ (é a lateral de um cone: $\pi rg$ com $r=1$, $g=\sqrt2$).`],
        answer: r`$\pi\sqrt2$`,
      },
      {
        statement: r`Um tanque cilíndrico de raio $1$ m e altura $2$ m está cheio de água. Quanto trabalho é preciso para bombear toda a água até a borda? Use $\rho g=9800$ N/m³.`,
        hint: r`A fatia na altura $y$ pesa $9800\pi\,dy$ e sobe $2-y$.`,
        steps: [r`$W=\displaystyle\int_0^29800\pi(2-y)\,dy=9800\pi\cdot2$.`],
        answer: r`$\approx6{,}2\cdot10^4$ J`,
      },
    ],
    [
      {
        statement: r`Mostre que a área da esfera de raio $r$ é $4\pi r^2$ girando $y=\sqrt{r^2-x^2}$.`,
        hint: r`$y\sqrt{1+y'^2}=r$.`,
        steps: [
          r`$y'=-\frac xy$, então $y\sqrt{1+\frac{x^2}{y^2}}=\sqrt{y^2+x^2}=r$.`,
          r`$S=2\pi\displaystyle\int_{-r}^rr\,dx=2\pi r\cdot2r$.`,
        ],
        answer: r`$4\pi r^2$`,
      },
      {
        statement: r`Em que ponto $c$ a função $f(x)=x^2$ atinge seu valor médio em $[0,3]$?`,
        hint: r`O valor médio é $3$.`,
        steps: [r`$c^2=3$.`],
        answer: r`$c=\sqrt3$`,
      },
      {
        statement: r`Uma comporta vertical retangular de $2$ m de largura vai da superfície da água até $3$ m de profundidade. Qual a força da água sobre ela? Use $\rho g=9800$ N/m³.`,
        hint: r`$F=\int_0^39800\,h\cdot2\,dh$.`,
        steps: [r`$19\,600\cdot\frac92$.`],
        answer: r`$88\,200$ N`,
        pitfalls: [r`Usar a pressão do fundo na placa toda: a pressão varia com a profundidade.`],
      },
    ],
  ],
  moreTopics: ["Aplicações da integral", "Centro de massa", "Trabalho"],
};
