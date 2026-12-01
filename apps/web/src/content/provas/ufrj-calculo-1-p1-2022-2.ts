import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2022.2 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

/** f(x) = 5x^(2/3) + 2x^(5/3), da questão 5 */
const f5 = (x: number) => {
  const c = Math.cbrt(x);
  return 5 * c * c + 2 * c ** 5;
};

export const p1_2022_2: Exam = {
  slug: "p1-2022-2",
  title: "P1",
  semester: "2022.2",
  details: "Cálculo 1 (Veteranos), Primeira Prova",
  questions: [
    q(
      r`Seja $f:[0,4]\to\mathbb R$ uma função contínua tal que $f(0)=\frac12$, $f(1)=2$, $f(2)=-\frac32$, $f(3)=\frac32$ e $f(4)=-\frac12$. Considere as seguintes afirmações:`,
      [
        r`A ferramenta aqui é o **Teorema do Valor Intermediário**: se $f$ é contínua e passa de um lado para o outro de uma altura $c$, ela atinge $c$ no meio do caminho.`,
        r`Para $y=1$, olhe os valores em sequência: $\frac12\to2$ (passa por $1$), $2\to-\frac32$ (passa), $-\frac32\to\frac32$ (passa), $\frac32\to-\frac12$ (passa). São $4$ intervalos diferentes, então há **pelo menos $4$** intersecções: (B) é verdadeira.`,
        r`(A) não dá para garantir "exatamente": entre os pontos dados a função pode oscilar e cruzar $y=1$ mais vezes.`,
        r`(C) também não: $f(1)=2$ garante uma intersecção com $y=2$, mas pode haver outras. (D) não dá para garantir: entre os pontos dados, $f$ pode descer até $-2$.`,
      ],
      r`(B) A reta $y=1$ se intersepta com o gráfico de $f$ pelo menos $4$ vezes.`,
      {
        label: "Questão 1.1",
        options: [
          r`A reta $y=1$ se intersepta com o gráfico de $f$ exatamente $4$ vezes.`,
          r`A reta $y=1$ se intersepta com o gráfico de $f$ pelo menos $4$ vezes.`,
          r`A reta $y=2$ se intersepta apenas uma vez com o gráfico de $f$.`,
          r`A reta $y=-2$ não se intersepta com o gráfico de $f$.`,
        ],
      },
    ),
    q(
      r`A equação $2022x^7+9x-2022=0$`,
      [
        r`Seja $p(x)=2022x^7+9x-2022$. Então $p'(x)=7\cdot2022\,x^6+9>0$ para todo $x$: $p$ é **estritamente crescente** e por isso corta o zero **no máximo uma vez**.`,
        r`$p(0)=-2022<0$ e $p(1)=2022+9-2022=9>0$. Pelo Teorema do Valor Intermediário, existe uma raiz entre $0$ e $1$, que é **positiva**.`,
        r`Juntando: exatamente uma raiz real, e ela é positiva. Não há raiz negativa.`,
      ],
      r`(C) tem exatamente uma raiz real positiva, mas não tem uma raiz real negativa.`,
      {
        label: "Questão 1.2",
        options: [
          "tem exatamente uma raiz real negativa, mas não tem uma raiz real positiva.",
          "tem pelo menos três raízes reais.",
          "tem exatamente uma raiz real positiva, mas não tem uma raiz real negativa.",
          "não tem raízes reais.",
        ],
      },
    ),
    q(
      r`A função $\dfrac{\sqrt{4x^2+2x+1}}{\alpha x^2+\beta x+3}$ terá duas assíntotas horizontais distintas se e somente se`,
      [
        r`Para $|x|$ grande, o numerador se comporta como $\sqrt{4x^2}=2|x|$. O módulo é o que pode separar os lados: $|x|=x$ em $+\infty$ e $|x|=-x$ em $-\infty$.`,
        r`**Se $\alpha\ne0$:** o denominador cresce como $x^2$, mais rápido que $2|x|$. A função vai a $0$ dos dois lados: uma assíntota só, $y=0$.`,
        r`**Se $\alpha=0$ e $\beta\ne0$:** fica $\dfrac{2|x|}{\beta x}$, que tende a $\dfrac2\beta$ em $+\infty$ e a $-\dfrac2\beta$ em $-\infty$. São duas assíntotas **distintas**.`,
        r`**Se $\alpha=\beta=0$:** o denominador é $3$ e a função vai a $+\infty$: nenhuma assíntota horizontal.`,
      ],
      r`(C) $\alpha=0$ e $\beta\ne0$`,
      {
        label: "Questão 1.3",
        options: [
          r`$\alpha\ne0$ e $\beta=0$.`,
          r`$\alpha=0$ e $\beta=0$.`,
          r`$\alpha=0$ e $\beta\ne0$.`,
          r`$\alpha\ne0$ e $\beta\ne0$.`,
        ],
      },
    ),
    q(
      r`Um recipiente em formato cônico é construído com altura fixa de $60\,\text{cm}$. A circunferência da base mede $62{,}80\,\text{cm}$ com um possível erro de $0{,}1\,\text{cm}$. Dê uma estimativa para o erro no cálculo do volume da peça (use nas contas a aproximação $\pi\approx3{,}14$).`,
      [
        r`Escreva o volume em função do que foi medido, a circunferência $C$. Como $C=2\pi r$, o raio é $r=\dfrac{C}{2\pi}$.`,
        r`$V=\dfrac13\pi r^2h=\dfrac13\pi\cdot\dfrac{C^2}{4\pi^2}\cdot h=\dfrac{C^2h}{12\pi}$.`,
        r`Estimativa do erro por diferencial: $\Delta V\approx dV=V'(C)\,dC=\dfrac{2Ch}{12\pi}\,dC=\dfrac{Ch}{6\pi}\,dC$.`,
        r`Com $C=62{,}8$, $h=60$, $dC=0{,}1$ e $\pi\approx3{,}14$: $dV=\dfrac{62{,}8\cdot60}{6\cdot3{,}14}\cdot0{,}1=\dfrac{3768}{18{,}84}\cdot0{,}1=200\cdot0{,}1=20$.`,
        r`Para ter ideia do tamanho: o volume é $V=\dfrac{62{,}8^2\cdot60}{12\cdot3{,}14}=6280\,\text{cm}^3$, então o erro é de cerca de $0{,}3\%$.`,
      ],
      r`Erro estimado de $20\,\text{cm}^3$ no volume`,
      { label: "Questão 1.4" },
    ),
    q(
      r`Seja $f:\mathbb R\to\mathbb R$ definida por $$f(x)=\begin{cases}\dfrac{\sen(ax)}{5^x-1}, & \text{se } x<0\\[6pt] \dfrac{x^2-4x+3}{|x-1|}, & \text{se } 0\le x<1\\[6pt] b, & \text{se } x=1\\[2pt] x^{\frac{c}{x-1}}, & \text{se } x>1\end{cases}$$ Determine o valor das constantes reais $a$, $b$ e $c$ que tornam $f$ contínua em todo $\mathbb R$.`,
      [
        r`Dentro de cada pedaço a função já é contínua (para $x<0$, $5^x-1\ne0$). Só precisamos olhar as emendas $x=0$ e $x=1$.`,
        r`**O pedaço do meio:** para $0\le x<1$, $|x-1|=1-x$ e $x^2-4x+3=(x-1)(x-3)$. Então $f(x)=\dfrac{(x-1)(x-3)}{-(x-1)}=3-x$. Em particular, $f(0)=3$.`,
        r`**Em $x=0$:** pela esquerda, $\sen(ax)\approx ax$ e $5^x-1\approx x\ln5$ perto de $0$ (limites fundamentais). Então $\displaystyle\lim_{x\to0^-}\frac{\sen(ax)}{5^x-1}=\frac{a}{\ln5}$. Contínua exige $\dfrac{a}{\ln5}=3$, ou seja, $a=3\ln5$.`,
        r`**Em $x=1$, pela esquerda:** $\displaystyle\lim_{x\to1^-}(3-x)=2$. Então $b=f(1)=2$.`,
        r`**Em $x=1$, pela direita:** escreva $x^{\frac{c}{x-1}}=e^{\frac{c\ln x}{x-1}}$. Como $\dfrac{\ln x}{x-1}\to1$ quando $x\to1$ (é a derivada de $\ln$ em $1$), o expoente tende a $c$ e o limite é $e^c$.`,
        r`Contínua exige $e^c=2$, ou seja, $c=\ln2$.`,
      ],
      r`$a=3\ln5$, $b=2$ e $c=\ln2$`,
      { label: "Questão 2" },
    ),
    q(
      r`Considere a curva plana determinada pela equação $y^2=x+\ln\!\left(\dfrac yx\right)$. Sabendo que a variável $y$ é dada implicitamente em função de $x$ próximo do ponto $Q=(1,1)$, determine a equação da reta tangente ao gráfico dessa curva no ponto $Q$.`,
      [
        r`Confirme que $Q$ está na curva: $1^2=1+\ln1=1$. ✓`,
        r`Use $\ln\!\left(\dfrac yx\right)=\ln y-\ln x$ e derive implicitamente, lembrando que $y=y(x)$: $2y\,y'=1+\dfrac{y'}{y}-\dfrac1x$.`,
        r`Em $Q=(1,1)$: $2y'=1+y'-1$, ou seja, $y'=0$.`,
        r`A tangente é horizontal e passa por $(1,1)$: $y=1$.`,
      ],
      r`$y=1$`,
      { label: "Questão 3" },
    ),
    q(
      r`A superfície de um cubo oco, de aresta $5\,\text{cm}$, é feita de um material que se encolhe uniformemente a uma taxa constante de $7\,\text{cm}^2/\text{s}$. Determine com que taxa está diminuindo o volume do cubo no momento em que sua aresta mede $4\,\text{cm}$.`,
      [
        r`Seja $x(t)$ a aresta. Área da superfície: $S=6x^2$. Volume: $V=x^3$. A área diminui, então $\dfrac{dS}{dt}=-7$.`,
        r`Derivando a área: $\dfrac{dS}{dt}=12x\,\dfrac{dx}{dt}$, então $\dfrac{dx}{dt}=\dfrac{-7}{12x}$.`,
        r`Derivando o volume: $\dfrac{dV}{dt}=3x^2\,\dfrac{dx}{dt}=3x^2\cdot\dfrac{-7}{12x}=-\dfrac{7x}{4}$.`,
        r`Em $x=4$: $\dfrac{dV}{dt}=-7\,\text{cm}^3/\text{s}$. (A aresta inicial de $5\,\text{cm}$ não entra na conta: o que importa é o instante pedido.)`,
      ],
      r`O volume diminui a $7\,\text{cm}^3/\text{s}$`,
      { label: "Questão 4" },
    ),
    q(
      r`Seja $f(x)=5x^{\frac23}+2x^{\frac53}$. Sabendo que $f'(x)=\dfrac{10(1+x)}{3\sqrt[3]{x}}$ e $f''(x)=\dfrac{10(2x-1)}{9\sqrt[3]{x^4}}$ para todo $x\ne0$, determine, caso existam:

(a) assíntotas horizontais e verticais do gráfico de $f$;

(b) intervalos onde $f$ é crescente e intervalos onde $f$ é decrescente;

(c) máximos e mínimos locais de $f$;

(d) intervalos onde o gráfico de $f$ é côncavo para cima e intervalos onde o gráfico de $f$ é côncavo para baixo;

(e) pontos de inflexão do gráfico de $f$.

Utilizando os resultados dos itens anteriores, esboce o gráfico de $f$.`,
      [
        r`**(a)** $f$ é contínua em toda a reta (raiz cúbica existe para qualquer $x$), então **não há assíntota vertical**. Escrevendo $f(x)=x^{\frac23}(5+2x)$: quando $x\to+\infty$, $f\to+\infty$; quando $x\to-\infty$, $x^{\frac23}\to+\infty$ e $5+2x\to-\infty$, então $f\to-\infty$. **Não há assíntota horizontal.**`,
        r`**(b)** Sinal de $f'$: o numerador $1+x$ troca em $x=-1$ e o denominador $\sqrt[3]x$ troca em $x=0$. Para $x<-1$: $\frac{(-)}{(-)}>0$. Para $-1<x<0$: $\frac{(+)}{(-)}<0$. Para $x>0$: $\frac{(+)}{(+)}>0$. Logo $f$ é **crescente** em $(-\infty,-1]$ e em $[0,+\infty)$, e **decrescente** em $[-1,0]$.`,
        r`**(c)** Em $x=-1$, $f$ passa de crescente para decrescente: **máximo local** $f(-1)=5-2=3$. Em $x=0$, passa de decrescente para crescente: **mínimo local** $f(0)=0$. (Em $0$ a derivada não existe: o gráfico tem um bico.)`,
        r`**(d)** $\sqrt[3]{x^4}>0$ para $x\ne0$, então o sinal de $f''$ é o de $2x-1$. O gráfico é **côncavo para baixo** em $(-\infty,0)$ e em $\left(0,\frac12\right)$, e **côncavo para cima** em $\left(\frac12,+\infty\right)$.`,
        r`**(e)** A concavidade só troca em $x=\frac12$: **ponto de inflexão** $\left(\frac12,\,f\!\left(\frac12\right)\right)$, com $f\!\left(\frac12\right)=\left(\frac12\right)^{\frac23}\left(5+1\right)=\dfrac{6}{\sqrt[3]4}\approx3{,}78$. Em $x=0$ não é inflexão: é côncavo para baixo dos dois lados.`,
        r`**Esboço:** $f$ corta o eixo em $x=0$ e em $x=-\frac52$ (onde $5+2x=0$). Vem de $-\infty$ subindo, passa por $\left(-\frac52,0\right)$, chega ao máximo $(-1,3)$, desce até o bico em $(0,0)$, sobe côncava para baixo até a inflexão em $x=\frac12$ e depois sobe côncava para cima.`,
      ],
      r`(a) não há assíntotas; (b) crescente em $(-\infty,-1]$ e $[0,\infty)$, decrescente em $[-1,0]$; (c) máximo local em $(-1,3)$, mínimo local em $(0,0)$; (d) côncava para baixo em $(-\infty,0)$ e $\left(0,\frac12\right)$, para cima em $\left(\frac12,\infty\right)$; (e) inflexão em $\left(\frac12,\frac{6}{\sqrt[3]4}\right)$`,
      {
        label: "Questão 5",
        solutionPlot: {
          alt: "Gráfico de f(x) = 5x^(2/3) + 2x^(5/3): vem de baixo, cruza o eixo em x = −2,5, sobe até o máximo (−1, 3), desce até um bico em (0, 0), sobe de novo passando pela inflexão em x = 0,5 e continua subindo.",
          caption: "Esboço de $f(x)=5x^{2/3}+2x^{5/3}$, com o máximo, o mínimo (bico), a inflexão e os zeros marcados.",
          x: [-3.2, 1.7],
          y: [-3, 12],
          curves: [{ f: f5, label: "f(x)", color: 1 }],
          points: [
            { x: -2.5, y: 0, label: "−5/2" },
            { x: -1, y: 3, label: "máx (−1, 3)" },
            { x: 0, y: 0, label: "mín (0, 0)" },
            { x: 0.5, y: f5(0.5), label: "inflexão" },
          ],
          hideLegend: true,
        },
      },
    ),
  ],
};
