import type { Lesson } from "../types";

const r = String.raw;

export const derivadasDeFuncoes: Lesson = {
  slug: "derivadas-de-funcoes",
  title: "Derivadas de funções",
  summary: "Definição, reta tangente, tabela de derivadas e quando a derivada não existe.",
  goals: [
    "Calcular derivadas pela definição",
    "Achar retas tangentes",
    "Usar a tabela de derivadas",
    "Reconhecer pontos sem derivada",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição e reta tangente",
      blocks: [
        {
          type: "formula",
          title: "Derivada",
          text: r`$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$$ É a inclinação da reta tangente ao gráfico em $x=a$, cuja equação é $y=f(a)+f'(a)(x-a)$.`,
        },
        {
          type: "example",
          statement: r`Ache a reta tangente a $y=x^3$ em $x=1$.`,
          steps: [r`$f'(x)=3x^2$, então a inclinação é $3$ e o ponto é $(1,1)$: $y=1+3(x-1)$.`],
          answer: r`$y=3x-2$`,
        },
      ],
    },
    {
      id: "tabela",
      title: "Tabela e derivabilidade",
      blocks: [
        {
          type: "formula",
          title: "Derivadas que se usam o tempo todo",
          text: r`$$(x^n)'=nx^{n-1}\quad (e^x)'=e^x\quad (\ln x)'=\tfrac1x\quad (\sen x)'=\cos x\quad (\cos x)'=-\sen x\quad (\tg x)'=\sec^2x$$`,
        },
        {
          type: "text",
          text: r`Toda função derivável é contínua, mas a volta é falsa. Em bicos, como $|x|$ em $0$, as derivadas laterais diferem e a derivada não existe.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Derive $f(x)=5x^4-3x^2+7$.`,
        hint: r`Termo a termo.`,
        steps: [r`$20x^3-6x$.`],
        answer: r`$f'(x)=20x^3-6x$`,
      },
      {
        statement: r`Use a definição para derivar $f(x)=\sqrt x$.`,
        hint: r`Racionalize o numerador.`,
        steps: [r`$\dfrac{\sqrt{x+h}-\sqrt x}{h}=\dfrac{1}{\sqrt{x+h}+\sqrt x}\to\dfrac1{2\sqrt x}$.`],
        answer: r`$f'(x)=\dfrac{1}{2\sqrt x}$`,
      },
    ],
    [
      {
        statement: r`Ache a reta tangente a $y=\dfrac1x$ em $x=2$.`,
        hint: r`$f'(x)=-\frac1{x^2}$.`,
        steps: [r`Ponto $\left(2,\frac12\right)$, inclinação $-\frac14$: $y=\frac12-\frac14(x-2)$.`],
        answer: r`$y=-\dfrac x4+1$`,
      },
    ],
    [
      {
        statement: r`$f(x)=|x-1|$ é derivável em $x=1$?`,
        hint: r`Calcule as derivadas laterais.`,
        steps: [r`Pela direita, $f=x-1$, com derivada $1$. Pela esquerda, $f=1-x$, com derivada $-1$.`],
        answer: r`Não: as derivadas laterais são $-1$ e $1$`,
      },
    ],
    [
      {
        statement: r`Ache $a$ e $b$ para que $f(x)=x^2$ (se $x\le1$) e $f(x)=ax+b$ (se $x>1$) seja derivável em $x=1$.`,
        hint: r`Precisa ser contínua e ter as derivadas laterais iguais.`,
        steps: [r`Continuidade: $1=a+b$. Derivadas: $2=a$.`],
        answer: r`$a=2$ e $b=-1$`,
      },
    ],
  ],
  moreTopics: ["derivadas"],
};

export const tecnicasDeDerivacao: Lesson = {
  slug: "tecnicas-de-derivacao",
  title: "Técnicas de derivação",
  summary: "Produto, quociente, cadeia, derivação implícita, logarítmica e funções inversas.",
  goals: [
    "Combinar as regras do produto, quociente e cadeia",
    "Derivar implicitamente",
    "Usar a derivação logarítmica",
    "Derivar as funções trigonométricas inversas",
  ],
  sections: [
    {
      id: "regras",
      title: "Produto, quociente e cadeia",
      blocks: [
        {
          type: "formula",
          title: "As três regras",
          text: r`$$(fg)'=f'g+fg'\qquad \left(\frac fg\right)'=\frac{f'g-fg'}{g^2}\qquad \big(f(g(x))\big)'=f'(g(x))\,g'(x)$$`,
        },
        {
          type: "formula",
          title: "Inversas",
          text: r`$$(\operatorname{arcsen}x)'=\frac{1}{\sqrt{1-x^2}}\qquad (\operatorname{arctg}x)'=\frac1{1+x^2}\qquad (a^x)'=a^x\ln a$$`,
        },
      ],
    },
    {
      id: "implicita-e-log",
      title: "Implícita e logarítmica",
      blocks: [
        {
          type: "text",
          text: r`**Implícita:** derive os dois lados em $x$; cada termo com $y$ ganha um $y'$. **Logarítmica:** quando há potência com $x$ na base e no expoente, ou muitos produtos, tire o $\ln$ antes de derivar.`,
        },
        {
          type: "example",
          statement: r`Derive $y=x^x$, para $x>0$.`,
          steps: [
            r`$\ln y=x\ln x$. Derivando: $\dfrac{y'}y=\ln x+1$.`,
          ],
          answer: r`$y'=x^x(\ln x+1)$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Derive $y=x^2\sen x$.`,
        hint: r`Produto.`,
        steps: [r`$2x\sen x+x^2\cos x$.`],
        answer: r`$y'=2x\sen x+x^2\cos x$`,
      },
      {
        statement: r`Derive $y=\ln(3x^2+1)$.`,
        hint: r`Cadeia: $\frac{(\text{de dentro})'}{\text{de dentro}}$.`,
        steps: [r`$\dfrac{6x}{3x^2+1}$.`],
        answer: r`$y'=\dfrac{6x}{3x^2+1}$`,
      },
    ],
    [
      {
        statement: r`Derive $y=\operatorname{arctg}(2x)$.`,
        hint: r`$\frac1{1+u^2}\cdot u'$.`,
        steps: [r`$\dfrac{1}{1+4x^2}\cdot2$.`],
        answer: r`$y'=\dfrac{2}{1+4x^2}$`,
      },
    ],
    [
      {
        statement: r`Em $x^2+xy+y^3=3$, ache $y'$ no ponto $(1,1)$.`,
        hint: r`Derive implicitamente e substitua o ponto.`,
        steps: [r`$2x+y+xy'+3y^2y'=0$. Em $(1,1)$: $3+4y'=0$.`],
        answer: r`$y'=-\dfrac34$`,
      },
    ],
    [
      {
        statement: r`Derive $y=\dfrac{(x^2+1)^3\sqrt{x}}{x+2}$, para $x>0$.`,
        hint: r`Derivação logarítmica: o $\ln$ separa tudo em somas.`,
        steps: [
          r`$\ln y=3\ln(x^2+1)+\frac12\ln x-\ln(x+2)$.`,
          r`$\dfrac{y'}y=\dfrac{6x}{x^2+1}+\dfrac1{2x}-\dfrac1{x+2}$.`,
        ],
        answer: r`$y'=\dfrac{(x^2+1)^3\sqrt x}{x+2}\left(\dfrac{6x}{x^2+1}+\dfrac{1}{2x}-\dfrac{1}{x+2}\right)$`,
      },
    ],
  ],
  moreTopics: ["derivadas"],
};

export const lhopital: Lesson = {
  slug: "regra-de-lhopital",
  title: "Regra de L'Hôpital",
  summary: "Limites indeterminados resolvidos com derivadas, inclusive 0·∞, ∞−∞ e potências.",
  goals: [
    "Usar L'Hôpital em 0/0 e ∞/∞",
    "Transformar outras indeterminações em quociente",
    "Tratar potências com logaritmo",
  ],
  sections: [
    {
      id: "regra",
      title: "A regra",
      blocks: [
        {
          type: "formula",
          title: "Formas 0/0 e ∞/∞",
          text: r`$$\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}$$ Derive em cima e embaixo **separadamente**. Confira a indeterminação antes de cada uso: sem ela, a regra dá resposta errada.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen x-x}{x^3}$.`,
          steps: [
            r`$\frac00$: $\dfrac{\cos x-1}{3x^2}$, ainda $\frac00$.`,
            r`$\dfrac{-\sen x}{6x}\to-\dfrac16$.`,
          ],
          answer: r`$-\dfrac16$`,
        },
      ],
    },
    {
      id: "outras-formas",
      title: "Outras indeterminações",
      blocks: [
        {
          type: "list",
          items: [
            r`$0\cdot\infty$: escreva $fg=\dfrac{f}{1/g}$.`,
            r`$\infty-\infty$: junte numa fração só.`,
            r`$1^\infty$, $0^0$ e $\infty^0$: calcule o limite de $\ln y$; a resposta é $e$ elevado a ele.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{x}$.`,
        hint: r`$\frac00$.`,
        steps: [r`$\dfrac{2e^{2x}}{1}\to2$.`],
        answer: r`$2$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to\infty}\frac{\ln x}{x}$.`,
        hint: r`$\frac\infty\infty$.`,
        steps: [r`$\dfrac{1/x}{1}\to0$.`],
        answer: r`$0$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to0^+}x\ln x$.`,
        hint: r`$0\cdot\infty$: escreva $\frac{\ln x}{1/x}$.`,
        steps: [r`$\dfrac{1/x}{-1/x^2}=-x\to0$.`],
        answer: r`$0$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to\infty}\left(1+\frac3x\right)^x$.`,
        hint: r`$1^\infty$: estude $x\ln\left(1+\frac3x\right)$.`,
        steps: [
          r`$\dfrac{\ln(1+3/x)}{1/x}$ é $\frac00$. Derivando: $\dfrac{\frac{-3/x^2}{1+3/x}}{-1/x^2}=\dfrac{3}{1+3/x}\to3$.`,
        ],
        answer: r`$e^3$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to0}\left(\frac1x-\frac1{\sen x}\right)$.`,
        hint: r`Junte: $\frac{\sen x-x}{x\sen x}$.`,
        steps: [
          r`$\frac00$: $\dfrac{\cos x-1}{\sen x+x\cos x}$, ainda $\frac00$.`,
          r`$\dfrac{-\sen x}{2\cos x-x\sen x}\to\dfrac02$.`,
        ],
        answer: r`$0$`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-derivada"],
};

export const taxas: Lesson = {
  slug: "taxa-de-variacao-e-taxas-relacionadas",
  title: "Taxa de variação e taxas relacionadas",
  summary: "Derivada como velocidade e problemas em que várias grandezas mudam juntas.",
  goals: [
    "Interpretar a derivada como taxa",
    "Montar e resolver taxas relacionadas",
  ],
  sections: [
    {
      id: "taxa",
      title: "Derivada como taxa",
      blocks: [
        {
          type: "text",
          text: r`Se $s(t)$ é posição, $s'(t)$ é velocidade e $s''(t)$ é aceleração. Em geral, $f'(a)$ diz quanto $f$ muda por unidade de $x$ perto de $a$, como o custo marginal na economia.`,
        },
      ],
    },
    {
      id: "relacionadas",
      title: "Taxas relacionadas",
      blocks: [
        {
          type: "formula",
          title: "Roteiro",
          text: r`1) Dê nomes ao que varia. 2) Escreva a equação que liga as grandezas. 3) Derive em relação ao tempo. 4) Só então substitua os valores do instante pedido.`,
        },
        {
          type: "example",
          statement: r`Um balão esférico recebe ar a $100\text{ cm}^3/\text{s}$. Com que velocidade o raio cresce quando ele mede $5$ cm?`,
          steps: [
            r`$V=\frac43\pi r^3$, então $\dfrac{dV}{dt}=4\pi r^2\dfrac{dr}{dt}$.`,
            r`$100=4\pi\cdot25\cdot\dfrac{dr}{dt}$.`,
          ],
          answer: r`$\dfrac{dr}{dt}=\dfrac1\pi\approx0{,}32$ cm/s`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Uma partícula tem posição $s(t)=t^3-6t^2+9t$. Em que instantes ela está parada, e qual é a aceleração em $t=2$?`,
        hint: r`Parada quando $v=s'=0$.`,
        steps: [r`$v=3t^2-12t+9=3(t-1)(t-3)$; $a=6t-12$.`],
        answer: r`Parada em $t=1$ e $t=3$; $a(2)=0$`,
      },
      {
        statement: r`O lado de um quadrado cresce $2$ cm/s. Com que rapidez cresce a área quando o lado mede $5$ cm?`,
        hint: r`$A=\ell^2$.`,
        steps: [r`$\dfrac{dA}{dt}=2\ell\dfrac{d\ell}{dt}=2\cdot5\cdot2$.`],
        answer: r`$20\text{ cm}^2/\text{s}$`,
      },
    ],
    [
      {
        statement: r`Uma escada de $10$ m está apoiada numa parede, e o pé se afasta a $1$ m/s. Com que velocidade o topo desce quando o pé está a $6$ m da parede?`,
        hint: r`$x^2+y^2=100$; nesse instante, $y=8$.`,
        steps: [r`$2xx'+2yy'=0$: $6\cdot1+8y'=0$.`],
        answer: r`O topo desce a $0{,}75$ m/s`,
      },
    ],
    [
      {
        statement: r`Uma pessoa de $2$ m se afasta de um poste de $6$ m a $1{,}5$ m/s. Com que velocidade se move a ponta da sombra?`,
        hint: r`Semelhança: $\frac{6}{x+s}=\frac{2}{s}$, com $x$ a distância ao poste e $s$ a sombra.`,
        steps: [
          r`$6s=2x+2s$, logo $s=\frac x2$. A ponta está em $x+s=\frac32x$.`,
          r`$\frac32\cdot1{,}5$.`,
        ],
        answer: r`$2{,}25$ m/s`,
      },
    ],
    [
      {
        statement: r`Um tanque cônico de ponta para baixo tem altura $6$ m e raio do topo $3$ m. A água sai a $2\text{ m}^3/\text{min}$. Com que velocidade o nível baixa quando a água está a $4$ m?`,
        hint: r`$r=\frac h2$, então $V=\frac{\pi h^3}{12}$.`,
        steps: [r`$\dfrac{dV}{dt}=\dfrac{\pi h^2}{4}\dfrac{dh}{dt}$: $-2=4\pi\dfrac{dh}{dt}$.`],
        answer: r`O nível baixa a $\dfrac1{2\pi}\approx0{,}16$ m/min`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-derivada"],
};

export const esboco: Lesson = {
  slug: "esboco-de-grafico",
  title: "Esboço de gráfico",
  summary: "Domínio, assíntotas, crescimento, extremos e concavidade, juntos num desenho.",
  goals: [
    "Seguir o roteiro de esboço",
    "Achar assíntotas",
    "Achar extremos e inflexões",
  ],
  sections: [
    {
      id: "roteiro",
      title: "Roteiro",
      blocks: [
        {
          type: "list",
          items: [
            r`**Domínio**, interseções com os eixos e simetrias.`,
            r`**Assíntotas:** verticais onde $f$ explode; horizontais pelos limites em $\pm\infty$.`,
            r`**Derivada primeira:** com $f'$, pontos críticos, crescimento, máximos e mínimos.`,
            r`**Derivada segunda:** com $f''$, concavidade e pontos de inflexão.`,
          ],
        },
      ],
    },
    {
      id: "exemplo",
      title: "Um exemplo completo",
      blocks: [
        {
          type: "plot",
          plot: {
            alt: "Gráfico de x ao cubo menos 3x ao quadrado, com máximo em (0,0), inflexão em (1,-2) e mínimo em (2,-4).",
            caption: "Máximo em (0, 0), inflexão em (1, −2), mínimo em (2, −4).",
            x: [-1.5, 3.5],
            y: [-5, 3],
            curves: [{ f: (x) => x ** 3 - 3 * x * x, label: "y = x³ − 3x²", color: 1 }],
            points: [
              { x: 0, y: 0, label: "máximo" },
              { x: 1, y: -2, label: "inflexão" },
              { x: 2, y: -4, label: "mínimo" },
            ],
          },
        },
        {
          type: "example",
          statement: r`Estude $f(x)=x^3-3x^2$.`,
          steps: [
            r`$f'=3x(x-2)$: cresce antes de $0$, decresce entre $0$ e $2$, cresce depois.`,
            r`$f''=6x-6$: côncava para baixo antes de $1$ e para cima depois.`,
          ],
          answer: r`Máximo $(0,0)$, mínimo $(2,-4)$ e inflexão $(1,-2)$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Onde $f(x)=x^2-4x$ cresce e decresce? Qual é o mínimo?`,
        hint: r`$f'=2x-4$.`,
        steps: [r`$f'<0$ para $x<2$ e $f'>0$ para $x>2$. $f(2)=-4$.`],
        answer: r`Decresce em $(-\infty,2)$, cresce em $(2,\infty)$; mínimo $-4$`,
      },
      {
        statement: r`Ache as assíntotas de $f(x)=\dfrac{3x-1}{x+2}$.`,
        hint: r`Vertical onde o denominador zera; horizontal pelo limite no infinito.`,
        steps: [r`$x=-2$ e $\displaystyle\lim_{x\to\pm\infty}f=3$.`],
        answer: r`$x=-2$ e $y=3$`,
      },
    ],
    [
      {
        statement: r`Estude $f(x)=xe^{-x}$: extremos e inflexão.`,
        hint: r`$f'=(1-x)e^{-x}$ e $f''=(x-2)e^{-x}$.`,
        steps: [r`Máximo em $x=1$, com $f(1)=\frac1e$. $f''$ troca de sinal em $x=2$.`],
        answer: r`Máximo $\left(1,\frac1e\right)$ e inflexão em $x=2$`,
      },
    ],
    [
      {
        statement: r`Estude $f(x)=\dfrac{x}{x^2+1}$: extremos e assíntotas.`,
        hint: r`$f'=\dfrac{1-x^2}{(x^2+1)^2}$.`,
        steps: [r`Críticos $\pm1$: máximo $f(1)=\frac12$ e mínimo $f(-1)=-\frac12$. No infinito, $f\to0$.`],
        answer: r`Máximo $\frac12$ em $1$, mínimo $-\frac12$ em $-1$, assíntota $y=0$`,
      },
    ],
    [
      {
        statement: r`Estude $f(x)=x^{2/3}$ em torno de $x=0$.`,
        hint: r`$f'=\frac23x^{-1/3}$ não existe em $0$.`,
        steps: [
          r`$f'<0$ para $x<0$ e $f'>0$ para $x>0$: mínimo em $0$, num bico (cúspide).`,
          r`$f''=-\frac29x^{-4/3}<0$ para $x\ne0$.`,
        ],
        answer: r`Mínimo $0$ em $x=0$, com cúspide; côncava para baixo nos dois lados`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-derivada"],
};
