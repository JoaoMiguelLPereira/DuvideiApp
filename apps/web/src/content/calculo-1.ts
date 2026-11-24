/**
 * Questões de Cálculo 1 escritas para o site, com resolução passo a passo.
 * Conteúdo original: não copie enunciados nem resoluções de livros ou de
 * outros sites. Fórmulas em LaTeX entre $...$ (na linha) ou $$...$$ (bloco).
 */
export type ExerciseLevel = "fácil" | "médio" | "difícil";

export type Exercise = {
  level: ExerciseLevel;
  statement: string;
  steps: string[];
  answer: string;
};

export type Topic = {
  slug: string;
  title: string;
  summary: string;
  exercises: Exercise[];
};

const r = String.raw;

export const calculo1: Topic[] = [
  {
    slug: "funcoes",
    title: "Funções",
    summary: "Domínio, composição, inversa e logaritmos.",
    exercises: [
      {
        level: "fácil",
        statement: r`Determine o domínio de $f(x)=\dfrac{\sqrt{12-3x}}{x-1}$.`,
        steps: [
          r`A raiz quadrada exige radicando não negativo: $12-3x\ge 0$, ou seja, $x\le 4$.`,
          r`O denominador não pode ser zero: $x-1\ne 0$, ou seja, $x\ne 1$.`,
          r`Juntando as duas condições, ficam os números até $4$, menos o $1$.`,
        ],
        answer: r`$D=(-\infty,1)\cup(1,4]$`,
      },
      {
        level: "médio",
        statement: r`Sejam $f(x)=2x+3$ e $g(x)=x^2-1$. Para quais valores de $x$ vale $f(g(x))=g(f(x))$?`,
        steps: [
          r`Calcule as compostas: $f(g(x))=2(x^2-1)+3=2x^2+1$.`,
          r`E também $g(f(x))=(2x+3)^2-1=4x^2+12x+8$.`,
          r`Igualando: $2x^2+1=4x^2+12x+8$, isto é, $2x^2+12x+7=0$.`,
          r`Por Bhaskara, $$x=\frac{-12\pm\sqrt{144-56}}{4}=\frac{-12\pm 2\sqrt{22}}{4}.$$`,
        ],
        answer: r`$x=-3\pm\dfrac{\sqrt{22}}{2}$`,
      },
      {
        level: "médio",
        statement: r`Encontre a inversa de $f(x)=\dfrac{5x-2}{x+3}$, com $x\ne -3$.`,
        steps: [
          r`Escreva $y=\dfrac{5x-2}{x+3}$ e isole $x$: $y(x+3)=5x-2$.`,
          r`Junte os termos com $x$: $yx-5x=-2-3y$, logo $x(y-5)=-2-3y$.`,
          r`Divida e troque os sinais: $x=\dfrac{3y+2}{5-y}$, com $y\ne 5$.`,
          r`Por fim, troque $y$ por $x$ para escrever a inversa.`,
        ],
        answer: r`$f^{-1}(x)=\dfrac{3x+2}{5-x}$, com $x\ne 5$`,
      },
      {
        level: "fácil",
        statement: r`Um reservatório com $900$ litros é esvaziado a $15$ litros por minuto. Escreva o volume $V$ em função do tempo $t$ (em minutos), dê o domínio e diga quando restam $240$ litros.`,
        steps: [
          r`A cada minuto saem $15$ litros: $V(t)=900-15t$.`,
          r`O volume não fica negativo: $900-15t\ge 0$ dá $t\le 60$. Como $t\ge 0$, o domínio é $[0,60]$.`,
          r`Para restarem $240$ litros: $900-15t=240$, então $15t=660$ e $t=44$.`,
        ],
        answer: r`$V(t)=900-15t$, com $t\in[0,60]$; restam $240$ litros em $t=44$ min`,
      },
      {
        level: "médio",
        statement: r`Resolva $\ln(x+2)+\ln(x-1)=\ln 10$.`,
        steps: [
          r`Os logaritmos só existem se $x+2>0$ e $x-1>0$, portanto $x>1$.`,
          r`A soma de logaritmos vira produto: $\ln[(x+2)(x-1)]=\ln 10$.`,
          r`Então $(x+2)(x-1)=10$, isto é, $x^2+x-12=0$, com raízes $x=3$ e $x=-4$.`,
          r`Como $x>1$, a raiz $-4$ é descartada.`,
        ],
        answer: r`$x=3$`,
      },
    ],
  },
  {
    slug: "limites",
    title: "Limites",
    summary: "Indeterminações, limite fundamental, limites no infinito e confronto.",
    exercises: [
      {
        level: "fácil",
        statement: r`Calcule $\displaystyle\lim_{x\to 3}\frac{x^2+2x-15}{x-3}$.`,
        steps: [
          r`Substituindo $x=3$ aparece $\frac{0}{0}$, então é preciso simplificar.`,
          r`Fatore o numerador: $x^2+2x-15=(x-3)(x+5)$.`,
          r`Para $x\ne 3$, a fração é igual a $x+5$, que tende a $8$.`,
        ],
        answer: r`$8$`,
      },
      {
        level: "médio",
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sqrt{x+16}-4}{x}$.`,
        steps: [
          r`A substituição direta dá $\frac{0}{0}$. Multiplique em cima e embaixo pelo conjugado $\sqrt{x+16}+4$.`,
          r`O numerador vira $(x+16)-16=x$: $$\frac{x}{x\left(\sqrt{x+16}+4\right)}=\frac{1}{\sqrt{x+16}+4}.$$`,
          r`Fazendo $x\to 0$, o denominador tende a $4+4=8$.`,
        ],
        answer: r`$\dfrac{1}{8}$`,
      },
      {
        level: "fácil",
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sen(7x)}{3x}$.`,
        steps: [
          r`Use o limite fundamental $\displaystyle\lim_{u\to 0}\frac{\sen u}{u}=1$ com $u=7x$.`,
          r`Ajuste a fração: $\dfrac{\sen(7x)}{3x}=\dfrac{7}{3}\cdot\dfrac{\sen(7x)}{7x}$.`,
          r`Quando $x\to 0$, a segunda fração tende a $1$.`,
        ],
        answer: r`$\dfrac{7}{3}$`,
      },
      {
        level: "fácil",
        statement: r`Calcule $\displaystyle\lim_{x\to\infty}\frac{4x^3-x+6}{5x^3+2x^2}$.`,
        steps: [
          r`Divida numerador e denominador pela maior potência, $x^3$: $$\frac{4-\frac{1}{x^2}+\frac{6}{x^3}}{5+\frac{2}{x}}.$$`,
          r`Quando $x\to\infty$, todas as frações com $x$ no denominador tendem a $0$.`,
        ],
        answer: r`$\dfrac{4}{5}$`,
      },
      {
        level: "difícil",
        statement: r`Calcule $\displaystyle\lim_{x\to-\infty}\frac{\sqrt{9x^2+x}}{2x-1}$.`,
        steps: [
          r`Coloque $x^2$ em evidência na raiz: $\sqrt{9x^2+x}=|x|\sqrt{9+\frac{1}{x}}$.`,
          r`Como $x\to-\infty$, temos $|x|=-x$. É aqui que costuma acontecer o erro de sinal.`,
          r`Divida tudo por $x$: $$\frac{-x\sqrt{9+\frac1x}}{2x-1}=\frac{-\sqrt{9+\frac1x}}{2-\frac1x}.$$`,
          r`Passando ao limite: $\dfrac{-\sqrt 9}{2}=-\dfrac32$.`,
        ],
        answer: r`$-\dfrac{3}{2}$`,
      },
      {
        level: "médio",
        statement: r`Calcule $\displaystyle\lim_{x\to 0}x^4\cos\!\left(\frac{5}{x}\right)$.`,
        steps: [
          r`O cosseno oscila, mas fica sempre entre $-1$ e $1$.`,
          r`Multiplicando por $x^4\ge 0$: $-x^4\le x^4\cos\!\left(\frac5x\right)\le x^4$.`,
          r`Os dois extremos tendem a $0$ quando $x\to 0$. Pelo teorema do confronto, o meio também.`,
        ],
        answer: r`$0$`,
      },
    ],
  },
  {
    slug: "continuidade",
    title: "Continuidade",
    summary: "Funções por partes, tipos de descontinuidade e valor intermediário.",
    exercises: [
      {
        level: "fácil",
        statement: r`Determine $k$ para que $f$ seja contínua em $x=2$, sendo $f(x)=kx+1$ se $x<2$ e $f(x)=x^2-k$ se $x\ge 2$.`,
        steps: [
          r`Pela esquerda: $\displaystyle\lim_{x\to 2^-}(kx+1)=2k+1$.`,
          r`Pela direita, e no próprio ponto: $f(2)=4-k$.`,
          r`Igualando: $2k+1=4-k$, então $3k=3$.`,
        ],
        answer: r`$k=1$`,
      },
      {
        level: "médio",
        statement: r`Classifique as descontinuidades de $f(x)=\dfrac{x^2-x-6}{x^2-9}$.`,
        steps: [
          r`Fatore: $f(x)=\dfrac{(x-3)(x+2)}{(x-3)(x+3)}$. O denominador zera em $x=3$ e $x=-3$.`,
          r`Em $x=3$, o fator $(x-3)$ cancela e $\displaystyle\lim_{x\to 3}f(x)=\frac{5}{6}$. O limite existe, mas $f(3)$ não: a descontinuidade é removível.`,
          r`Em $x=-3$, o numerador $x+2$ tende a $-1$ e o denominador $x+3$ tende a $0$: os limites laterais são infinitos.`,
        ],
        answer: r`Removível em $x=3$ e infinita em $x=-3$`,
      },
      {
        level: "médio",
        statement: r`Mostre que $x^3+2x-7=0$ tem exatamente uma raiz real e que ela está entre $1$ e $2$.`,
        steps: [
          r`Seja $p(x)=x^3+2x-7$, que é contínua. Temos $p(1)=-4<0$ e $p(2)=5>0$.`,
          r`Pelo teorema do valor intermediário, existe $c\in(1,2)$ com $p(c)=0$.`,
          r`Para a unicidade, $p'(x)=3x^2+2>0$ para todo $x$. Logo $p$ é crescente e não pode zerar duas vezes.`,
        ],
        answer: r`Há uma única raiz real, e ela está em $(1,2)$`,
      },
      {
        level: "médio",
        statement: r`Encontre $a$ e $b$ para que $f$ seja contínua em $\mathbb{R}$: $f(x)=-2$ se $x\le -1$; $f(x)=ax+b$ se $-1<x<3$; $f(x)=10$ se $x\ge 3$.`,
        steps: [
          r`Em $x=-1$, os dois lados devem coincidir: $-a+b=-2$.`,
          r`Em $x=3$: $3a+b=10$.`,
          r`Subtraindo a primeira da segunda: $4a=12$, então $a=3$. Daí $b=-2+3=1$.`,
        ],
        answer: r`$a=3$ e $b=1$`,
      },
      {
        level: "fácil",
        statement: r`Estude a continuidade de $f(x)=\dfrac{|x-4|}{x-4}$ em $x=4$.`,
        steps: [
          r`Se $x>4$, então $|x-4|=x-4$ e $f(x)=1$.`,
          r`Se $x<4$, então $|x-4|=-(x-4)$ e $f(x)=-1$.`,
          r`Os limites laterais são $1$ e $-1$: diferentes, então o limite não existe.`,
        ],
        answer: r`Descontinuidade de salto em $x=4$`,
      },
    ],
  },
  {
    slug: "derivadas",
    title: "Derivadas",
    summary: "Definição, regras do produto, quociente e cadeia, implícita e logarítmica.",
    exercises: [
      {
        level: "fácil",
        statement: r`Pela definição, calcule a derivada de $f(x)=3x^2-x$.`,
        steps: [
          r`Monte o quociente: $\dfrac{f(x+h)-f(x)}{h}$, com $f(x+h)=3x^2+6xh+3h^2-x-h$.`,
          r`Subtraindo $f(x)$ sobra $6xh+3h^2-h$. Dividindo por $h$: $6x+3h-1$.`,
          r`Faça $h\to 0$.`,
        ],
        answer: r`$f'(x)=6x-1$`,
      },
      {
        level: "fácil",
        statement: r`Derive $f(x)=x^3e^{2x}$.`,
        steps: [
          r`Regra do produto com $u=x^3$ e $v=e^{2x}$: $u'=3x^2$ e, pela cadeia, $v'=2e^{2x}$.`,
          r`$f'(x)=3x^2e^{2x}+x^3\cdot 2e^{2x}$.`,
          r`Coloque $x^2e^{2x}$ em evidência.`,
        ],
        answer: r`$f'(x)=x^2e^{2x}(3+2x)$`,
      },
      {
        level: "médio",
        statement: r`Derive $f(x)=\dfrac{2x-1}{x^2+4}$.`,
        steps: [
          r`Regra do quociente: $$f'(x)=\frac{2(x^2+4)-(2x-1)(2x)}{(x^2+4)^2}.$$`,
          r`No numerador: $2x^2+8-4x^2+2x=-2x^2+2x+8$.`,
        ],
        answer: r`$f'(x)=\dfrac{-2x^2+2x+8}{(x^2+4)^2}$`,
      },
      {
        level: "médio",
        statement: r`Derive $f(x)=\ln(5+\cos 3x)$.`,
        steps: [
          r`Pela cadeia, $(\ln u)'=\dfrac{u'}{u}$, com $u=5+\cos 3x$.`,
          r`$u'=-3\sen 3x$ (cadeia de novo, por causa do $3x$).`,
        ],
        answer: r`$f'(x)=-\dfrac{3\sen 3x}{5+\cos 3x}$`,
      },
      {
        level: "médio",
        statement: r`Encontre a reta tangente à curva $x^2+xy+y^2=7$ no ponto $(1,2)$.`,
        steps: [
          r`O ponto está na curva: $1+2+4=7$.`,
          r`Derive os dois lados em relação a $x$, lembrando que $y$ depende de $x$: $2x+y+xy'+2yy'=0$.`,
          r`Isole: $y'=-\dfrac{2x+y}{x+2y}$. Em $(1,2)$, $y'=-\dfrac{4}{5}$.`,
          r`Reta com essa inclinação passando por $(1,2)$.`,
        ],
        answer: r`$y-2=-\dfrac45(x-1)$`,
      },
      {
        level: "difícil",
        statement: r`Derive $f(x)=x^{\sen x}$, para $x>0$.`,
        steps: [
          r`A variável está na base e no expoente, então use logaritmo: $\ln f=\sen x\cdot\ln x$.`,
          r`Derive os dois lados: $\dfrac{f'}{f}=\cos x\,\ln x+\dfrac{\sen x}{x}$.`,
          r`Multiplique por $f(x)=x^{\sen x}$.`,
        ],
        answer: r`$f'(x)=x^{\sen x}\left(\cos x\,\ln x+\dfrac{\sen x}{x}\right)$`,
      },
    ],
  },
  {
    slug: "aplicacoes-da-derivada",
    title: "Aplicações da derivada",
    summary: "Tangente, taxas relacionadas, otimização, extremos e L'Hôpital.",
    exercises: [
      {
        level: "fácil",
        statement: r`Encontre a reta tangente ao gráfico de $f(x)=x^3-4x+1$ em $x=2$.`,
        steps: [
          r`O ponto: $f(2)=8-8+1=1$.`,
          r`A inclinação: $f'(x)=3x^2-4$, então $f'(2)=8$.`,
          r`A reta: $y-1=8(x-2)$.`,
        ],
        answer: r`$y=8x-15$`,
      },
      {
        level: "médio",
        statement: r`Uma escada de $10$ m está apoiada em uma parede. A base escorrega a $0{,}6$ m/s, afastando-se da parede. Com que velocidade o topo desce quando a base está a $6$ m da parede?`,
        steps: [
          r`Sejam $x$ a distância da base e $y$ a altura do topo: $x^2+y^2=100$.`,
          r`Derive em relação ao tempo: $2x\dfrac{dx}{dt}+2y\dfrac{dy}{dt}=0$, logo $\dfrac{dy}{dt}=-\dfrac{x}{y}\dfrac{dx}{dt}$.`,
          r`Quando $x=6$, $y=\sqrt{100-36}=8$.`,
          r`$\dfrac{dy}{dt}=-\dfrac{6}{8}\cdot 0{,}6=-0{,}45$. O sinal negativo indica que o topo desce.`,
        ],
        answer: r`O topo desce a $0{,}45$ m/s`,
      },
      {
        level: "fácil",
        statement: r`Com $240$ m de cerca, quer-se fechar um terreno retangular encostado em um muro, que dispensa cerca nesse lado. Quais dimensões dão a maior área?`,
        steps: [
          r`Seja $x$ cada lado perpendicular ao muro. O lado paralelo mede $240-2x$, com $0\le x\le 120$.`,
          r`A área é $A(x)=x(240-2x)=240x-2x^2$.`,
          r`$A'(x)=240-4x=0$ dá $x=60$. Como $A''(x)=-4<0$, é um máximo.`,
          r`O outro lado mede $240-120=120$.`,
        ],
        answer: r`$60$ m por $120$ m, com área de $7200\text{ m}^2$`,
      },
      {
        level: "difícil",
        statement: r`Uma caixa sem tampa, de base quadrada, deve ter volume de $108\text{ cm}^3$. Quais dimensões gastam menos material?`,
        steps: [
          r`Com base de lado $x$ e altura $h$: $x^2h=108$, logo $h=\dfrac{108}{x^2}$.`,
          r`A área de material é a base mais quatro laterais: $$S(x)=x^2+4xh=x^2+\frac{432}{x},\quad x>0.$$`,
          r`$S'(x)=2x-\dfrac{432}{x^2}=0$ dá $x^3=216$, ou seja, $x=6$.`,
          r`$S''(x)=2+\dfrac{864}{x^3}>0$, então é um mínimo. A altura é $h=\dfrac{108}{36}=3$.`,
        ],
        answer: r`Base de $6$ cm por $6$ cm e altura de $3$ cm (material: $108\text{ cm}^2$)`,
      },
      {
        level: "médio",
        statement: r`Encontre o máximo e o mínimo absolutos de $f(x)=x^3-6x^2+9x+2$ em $[0,5]$.`,
        steps: [
          r`$f'(x)=3x^2-12x+9=3(x-1)(x-3)$, então os pontos críticos são $x=1$ e $x=3$.`,
          r`Compare os críticos e os extremos: $f(0)=2$, $f(1)=6$, $f(3)=2$ e $f(5)=22$.`,
        ],
        answer: r`Máximo $22$ em $x=5$; mínimo $2$ em $x=0$ e em $x=3$`,
      },
      {
        level: "médio",
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{e^{3x}-1-3x}{x^2}$.`,
        steps: [
          r`É $\frac00$. Por L'Hôpital, derive em cima e embaixo: $\dfrac{3e^{3x}-3}{2x}$.`,
          r`Ainda é $\frac00$. Aplique de novo: $\dfrac{9e^{3x}}{2}$.`,
          r`Agora basta substituir $x=0$.`,
        ],
        answer: r`$\dfrac{9}{2}$`,
      },
    ],
  },
  {
    slug: "integrais",
    title: "Integrais",
    summary: "Primitivas, teorema fundamental, substituição e deslocamento.",
    exercises: [
      {
        level: "fácil",
        statement: r`Calcule $\displaystyle\int\left(6x^2-\frac4x+\sqrt x\right)dx$.`,
        steps: [
          r`Integre termo a termo: $\int 6x^2\,dx=2x^3$ e $\int\frac4x\,dx=4\ln|x|$.`,
          r`Escreva $\sqrt x=x^{1/2}$: a primitiva é $\frac{2}{3}x^{3/2}$.`,
        ],
        answer: r`$2x^3-4\ln|x|+\dfrac23x^{3/2}+C$`,
      },
      {
        level: "fácil",
        statement: r`Calcule $\displaystyle\int_1^3(2x+5)\,dx$.`,
        steps: [
          r`Uma primitiva de $2x+5$ é $F(x)=x^2+5x$.`,
          r`Pelo teorema fundamental: $F(3)-F(1)=24-6$.`,
        ],
        answer: r`$18$`,
      },
      {
        level: "médio",
        statement: r`Calcule $\displaystyle\int x\sqrt{x^2+9}\,dx$.`,
        steps: [
          r`Substitua $u=x^2+9$. Então $du=2x\,dx$, ou seja, $x\,dx=\frac12du$.`,
          r`A integral vira $\displaystyle\frac12\int u^{1/2}\,du=\frac12\cdot\frac23u^{3/2}=\frac13u^{3/2}$.`,
          r`Volte para $x$.`,
        ],
        answer: r`$\dfrac13(x^2+9)^{3/2}+C$`,
      },
      {
        level: "médio",
        statement: r`Calcule $\displaystyle\frac{d}{dx}\int_2^{x^3}\cos(t^2)\,dt$.`,
        steps: [
          r`Pelo teorema fundamental, $\displaystyle\frac{d}{du}\int_2^u\cos(t^2)\,dt=\cos(u^2)$.`,
          r`Aqui $u=x^3$, então entra a regra da cadeia com $u'=3x^2$.`,
          r`Como $u^2=x^6$, o resultado é $\cos(x^6)\cdot 3x^2$.`,
        ],
        answer: r`$3x^2\cos(x^6)$`,
      },
      {
        level: "fácil",
        statement: r`Calcule $\displaystyle\int_0^{\pi/2}\sen^3x\cos x\,dx$.`,
        steps: [
          r`Substitua $u=\sen x$, com $du=\cos x\,dx$.`,
          r`Os limites mudam: $x=0$ dá $u=0$ e $x=\frac{\pi}{2}$ dá $u=1$.`,
          r`$\displaystyle\int_0^1u^3\,du=\left[\frac{u^4}{4}\right]_0^1$.`,
        ],
        answer: r`$\dfrac14$`,
      },
      {
        level: "difícil",
        statement: r`Uma partícula tem velocidade $v(t)=t^2-4t+3$ (em m/s). Entre $t=0$ e $t=3$, qual é o deslocamento e qual é a distância percorrida?`,
        steps: [
          r`O deslocamento é $\displaystyle\int_0^3v\,dt=\left[\frac{t^3}{3}-2t^2+3t\right]_0^3=9-18+9=0$.`,
          r`Para a distância, é preciso ver onde $v$ muda de sinal: $v(t)=(t-1)(t-3)$, positiva em $[0,1)$ e negativa em $(1,3)$.`,
          r`$\displaystyle\int_0^1v\,dt=\frac13-2+3=\frac43$ e $\displaystyle\int_1^3v\,dt=0-\frac43=-\frac43$.`,
          r`A distância soma os módulos: $\frac43+\frac43$.`,
        ],
        answer: r`Deslocamento $0$ m; distância $\dfrac83$ m`,
      },
    ],
  },
  {
    slug: "tecnicas-de-integracao",
    title: "Técnicas de integração",
    summary: "Partes, trigonométricas, frações parciais e integrais impróprias.",
    exercises: [
      {
        level: "fácil",
        statement: r`Calcule $\displaystyle\int xe^{4x}\,dx$.`,
        steps: [
          r`Por partes, com $u=x$ e $dv=e^{4x}dx$: $du=dx$ e $v=\frac14e^{4x}$.`,
          r`$\displaystyle\int xe^{4x}\,dx=\frac{x}{4}e^{4x}-\frac14\int e^{4x}\,dx$.`,
          r`A integral que sobrou vale $\frac14e^{4x}$.`,
        ],
        answer: r`$\dfrac{x}{4}e^{4x}-\dfrac{1}{16}e^{4x}+C$`,
      },
      {
        level: "médio",
        statement: r`Calcule $\displaystyle\int\ln(2x)\,dx$, para $x>0$.`,
        steps: [
          r`Por partes, com $u=\ln(2x)$ e $dv=dx$: $du=\frac1x\,dx$ e $v=x$.`,
          r`$\displaystyle\int\ln(2x)\,dx=x\ln(2x)-\int x\cdot\frac1x\,dx$.`,
        ],
        answer: r`$x\ln(2x)-x+C$`,
      },
      {
        level: "médio",
        statement: r`Calcule $\displaystyle\int\sen^2(3x)\,dx$.`,
        steps: [
          r`Use $\sen^2\theta=\dfrac{1-\cos 2\theta}{2}$ com $\theta=3x$.`,
          r`$\displaystyle\int\frac{1-\cos 6x}{2}\,dx=\frac{x}{2}-\frac12\cdot\frac{\sen 6x}{6}$.`,
        ],
        answer: r`$\dfrac{x}{2}-\dfrac{\sen 6x}{12}+C$`,
      },
      {
        level: "médio",
        statement: r`Calcule $\displaystyle\int\frac{dx}{x^2+x-6}$.`,
        steps: [
          r`Fatore: $x^2+x-6=(x-2)(x+3)$.`,
          r`Escreva $\dfrac{1}{(x-2)(x+3)}=\dfrac{A}{x-2}+\dfrac{B}{x+3}$, isto é, $1=A(x+3)+B(x-2)$.`,
          r`Com $x=2$: $A=\frac15$. Com $x=-3$: $B=-\frac15$.`,
          r`Integre: $\frac15\ln|x-2|-\frac15\ln|x+3|$.`,
        ],
        answer: r`$\dfrac15\ln\left|\dfrac{x-2}{x+3}\right|+C$`,
      },
      {
        level: "difícil",
        statement: r`Calcule $\displaystyle\int\sqrt{25-x^2}\,dx$.`,
        steps: [
          r`Substitua $x=5\sen\theta$, com $-\frac{\pi}{2}\le\theta\le\frac{\pi}{2}$. Então $dx=5\cos\theta\,d\theta$ e $\sqrt{25-x^2}=5\cos\theta$.`,
          r`A integral vira $\displaystyle 25\int\cos^2\theta\,d\theta=\frac{25}{2}\left(\theta+\sen\theta\cos\theta\right)$.`,
          r`Volte para $x$: $\theta=\arcsen\frac{x}{5}$, $\sen\theta=\frac x5$ e $\cos\theta=\frac{\sqrt{25-x^2}}{5}$.`,
        ],
        answer: r`$\dfrac{25}{2}\arcsen\dfrac{x}{5}+\dfrac{x}{2}\sqrt{25-x^2}+C$`,
      },
      {
        level: "médio",
        statement: r`Decida se $\displaystyle\int_1^\infty\frac{dx}{x^4}$ converge e, se convergir, calcule.`,
        steps: [
          r`Troque o infinito por $b$: $\displaystyle\int_1^bx^{-4}\,dx=\left[-\frac{1}{3x^3}\right]_1^b=\frac13-\frac{1}{3b^3}$.`,
          r`Quando $b\to\infty$, o segundo termo tende a $0$.`,
        ],
        answer: r`Converge, e vale $\dfrac13$`,
      },
    ],
  },
  {
    slug: "aplicacoes-da-integral",
    title: "Aplicações da integral",
    summary: "Áreas, volumes, valor médio e comprimento de arco.",
    exercises: [
      {
        level: "fácil",
        statement: r`Calcule a área da região entre $y=x^2$ e $y=2x+3$.`,
        steps: [
          r`As curvas se cortam quando $x^2=2x+3$, isto é, $x=-1$ e $x=3$.`,
          r`Nesse intervalo a reta fica por cima: $A=\displaystyle\int_{-1}^3(2x+3-x^2)\,dx$.`,
          r`Com $F(x)=x^2+3x-\frac{x^3}{3}$: $F(3)=9$ e $F(-1)=-\frac53$.`,
          r`$A=9+\frac53$.`,
        ],
        answer: r`$\dfrac{32}{3}$`,
      },
      {
        level: "fácil",
        statement: r`A região sob $y=\sqrt x$, de $x=0$ a $x=9$, gira em torno do eixo $x$. Qual é o volume do sólido?`,
        steps: [
          r`Cada fatia é um disco de raio $\sqrt x$, com área $\pi x$.`,
          r`$V=\displaystyle\int_0^9\pi x\,dx=\pi\left[\frac{x^2}{2}\right]_0^9$.`,
        ],
        answer: r`$\dfrac{81\pi}{2}$`,
      },
      {
        level: "médio",
        statement: r`A região entre $y=x$ e $y=x^2$ gira em torno do eixo $x$. Qual é o volume?`,
        steps: [
          r`As curvas se encontram em $x=0$ e $x=1$, e ali $x\ge x^2$.`,
          r`Cada fatia é um anel, com raio externo $x$ e interno $x^2$: área $\pi(x^2-x^4)$.`,
          r`$V=\displaystyle\pi\int_0^1(x^2-x^4)\,dx=\pi\left(\frac13-\frac15\right)$.`,
        ],
        answer: r`$\dfrac{2\pi}{15}$`,
      },
      {
        level: "difícil",
        statement: r`A região entre $y=4x-x^2$ e o eixo $x$ gira em torno do eixo $y$. Qual é o volume?`,
        steps: [
          r`A parábola corta o eixo em $x=0$ e $x=4$. Cascas cilíndricas evitam isolar $x$.`,
          r`Cada casca tem raio $x$ e altura $4x-x^2$: $V=\displaystyle 2\pi\int_0^4x(4x-x^2)\,dx$.`,
          r`$\displaystyle\int_0^4(4x^2-x^3)\,dx=\frac{256}{3}-64=\frac{64}{3}$.`,
        ],
        answer: r`$\dfrac{128\pi}{3}$`,
      },
      {
        level: "fácil",
        statement: r`Qual é o valor médio de $f(x)=x^2+1$ em $[0,3]$?`,
        steps: [
          r`O valor médio é $\displaystyle\frac{1}{3-0}\int_0^3(x^2+1)\,dx$.`,
          r`A integral vale $\left[\frac{x^3}{3}+x\right]_0^3=9+3=12$.`,
        ],
        answer: r`$4$`,
      },
      {
        level: "médio",
        statement: r`Calcule o comprimento do arco de $y=\frac23x^{3/2}$, de $x=0$ a $x=3$.`,
        steps: [
          r`$y'=x^{1/2}$, logo $1+(y')^2=1+x$.`,
          r`$L=\displaystyle\int_0^3\sqrt{1+x}\,dx=\left[\frac23(1+x)^{3/2}\right]_0^3$.`,
          r`$L=\frac23(8-1)$.`,
        ],
        answer: r`$\dfrac{14}{3}$`,
      },
    ],
  },
];

export function findTopic(slug: string): Topic | undefined {
  return calculo1.find((topic) => topic.slug === slug);
}

export const calculo1Total = calculo1.reduce(
  (total, topic) => total + topic.exercises.length,
  0,
);
