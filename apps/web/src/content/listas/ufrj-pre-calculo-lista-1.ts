import type { ExamQuestion } from "@/content/provas";

import type { ProblemSet } from ".";

/**
 * Lista 1 de Pré-Cálculo da UFRJ. Os enunciados são os da lista; as
 * resoluções são nossas.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

const GROWTH = (n: number) => 1.01 ** n;

export const preCalculoLista1: ProblemSet = {
  slug: "lista-1",
  title: "Lista 1",
  summary: "Progressões, potências e juros compostos",
  questions: [
    q(
      r`Calcule o valor da soma $5+7+9+\dots+105$ e mostre todos os cálculos intermediários.`,
      [
        r`Os termos crescem de $2$ em $2$: é uma progressão aritmética com primeiro termo $a_1=5$ e razão $r=2$.`,
        r`Quantos termos? O termo geral é $a_n=a_1+(n-1)r$. Impondo $a_n=105$: $5+(n-1)\cdot2=105$, então $(n-1)\cdot2=100$, $n-1=50$ e $n=51$.`,
        r`Soma de uma PA: $S_n=\dfrac{n(a_1+a_n)}{2}$. Aqui, $S_{51}=\dfrac{51\cdot(5+105)}{2}=\dfrac{51\cdot110}{2}=51\cdot55$.`,
        r`$51\cdot55=50\cdot55+55=2750+55=2805$.`,
        r`Ideia por trás da fórmula: somando o primeiro com o último, o segundo com o penúltimo e assim por diante, cada par dá $110$. Com $51$ termos, são $25$ pares e o termo do meio, $55$: $25\cdot110+55=2805$. ✓`,
      ],
      r`$5+7+\dots+105=2805$ ($51$ termos, média $55$).`,
    ),
    q(
      r`Utilize produtos notáveis e propriedades da potenciação para calcular uma aproximação de $1{,}01^{12}$ até a segunda casa decimal.`,
      [
        r`Quadrado da soma: $1{,}01^2=(1+0{,}01)^2=1+2\cdot0{,}01+0{,}01^2=1+0{,}02+0{,}0001=1{,}0201$.`,
        r`Propriedade da potência de potência: $1{,}01^4=\left(1{,}01^2\right)^2=1{,}0201^2=(1+0{,}0201)^2=1+0{,}0402+0{,}0201^2\approx1{,}0402+0{,}0004=1{,}0406$.`,
        r`Agora $1{,}01^{12}=\left(1{,}01^4\right)^3\approx1{,}0406^3$. Cubo da soma, com $x=0{,}0406$: $(1+x)^3=1+3x+3x^2+x^3\approx1+0{,}1218+0{,}0049+0{,}0001=1{,}1268$.`,
        r`Até a segunda casa decimal: $1{,}01^{12}\approx1{,}13$.`,
        r`Outro caminho (binômio de Newton): $(1+0{,}01)^{12}=1+12\cdot0{,}01+66\cdot0{,}0001+220\cdot0{,}000001+\dots\approx1+0{,}12+0{,}0066+0{,}0002=1{,}1268$. Os termos seguintes são pequenos demais para mudar a segunda casa.`,
      ],
      r`$1{,}01^{12}\approx1{,}1268\approx1{,}13$.`,
    ),
    q(
      r`Faça uma tabela e um esboço do gráfico da função $f(n)=(1{,}01)^n$, para $n\in\{-2,-1,0,1,2,\dots,12\}$ (aqui você pode utilizar calculadoras).`,
      [
        r`Cada valor é o anterior vezes $1{,}01$ (para $n$ negativo, dividido): $f(-1)=\dfrac{1}{1{,}01}$ e $f(-2)=\dfrac{1}{1{,}0201}$.`,
        r`$$\begin{array}{c|c||c|c}n&f(n)&n&f(n)\\\hline -2&0{,}9803&5&1{,}0510\\-1&0{,}9901&6&1{,}0615\\0&1&7&1{,}0721\\1&1{,}0100&8&1{,}0829\\2&1{,}0201&9&1{,}0937\\3&1{,}0303&10&1{,}1046\\4&1{,}0406&11&1{,}1157\\&&12&1{,}1268\end{array}$$`,
        r`O gráfico é uma sequência de pontos (só $n$ inteiro) subindo devagar e quase em linha reta: cada passo sobe $1\%$ do valor anterior. É uma exponencial de base maior que $1$, então ela cresce um pouco mais rápido a cada passo, mas nesse trecho curto a curvatura quase não aparece.`,
      ],
      r`Tabela: de $f(-2)\approx0{,}980$ e $f(0)=1$ até $f(12)\approx1{,}127$, subindo $1\%$ a cada passo. O gráfico são pontos de uma exponencial crescente, quase retilínea nesse intervalo.`,
      {
        solutionPlot: {
          alt: "Quinze pontos de f(n) = 1,01 elevado a n, de n = -2 a 12, subindo de cerca de 0,98 até cerca de 1,127, sobre a curva exponencial.",
          caption: "f(n) = 1,01ⁿ para n de −2 a 12",
          x: [-2.5, 12.5],
          y: [0.96, 1.14],
          curves: [{ f: GROWTH, label: "1,01ˣ", color: 2, dashed: true }],
          points: Array.from({ length: 15 }, (_, i) => ({ x: i - 2, y: GROWTH(i - 2) })),
          hideLegend: true,
        },
      },
    ),
    q(
      r`Uma conta de poupança paga $1\%$ de juros ao mês, calculados sobre o saldo da conta no primeiro dia útil de cada mês. Você investiu $100$ reais no primeiro dia do ano, quanto você terá no final do primeiro mês? E no final do ano? E em $10$ anos? Escreva os resultados em números decimais.`,
      [
        r`Juros compostos: a cada mês o saldo é multiplicado por $1{,}01$. Depois de $n$ meses: $S(n)=100\cdot1{,}01^n$.`,
        r`Final do primeiro mês: $S(1)=100\cdot1{,}01=101{,}00$ reais.`,
        r`Final do ano ($12$ meses): $S(12)=100\cdot1{,}01^{12}\approx100\cdot1{,}1268=112{,}68$ reais (o valor do exercício 2).`,
        r`Em $10$ anos ($120$ meses): $S(120)=100\cdot1{,}01^{120}=100\cdot\left(1{,}01^{12}\right)^{10}\approx100\cdot3{,}3004=330{,}04$ reais.`,
        r`Repare: $10$ anos de $1\%$ ao mês não dão $120\%$ de rendimento, e sim cerca de $230\%$, porque os juros também rendem juros.`,
      ],
      r`$101{,}00$ reais em um mês, cerca de $112{,}68$ reais em um ano e cerca de $330{,}04$ reais em $10$ anos.`,
    ),
    q(
      r`Utilize o gráfico do exercício 3 para estimar:

a) em quantos meses você consegue aumentar em $10\%$ o seu investimento inicial a uma taxa de juros mensal de $1\%$.

b) a perda de poder aquisitivo em reais se você demorar três meses para receber $100$ reais com uma inflação de $1\%$ ao mês.`,
      [
        r`**a)** Aumentar $10\%$ é chegar a $1{,}10$ vez o valor inicial: procuramos $n$ com $1{,}01^n=1{,}10$.`,
        r`Na tabela do exercício 3: $f(9)\approx1{,}0937$ (ainda abaixo de $1{,}10$) e $f(10)\approx1{,}1046$ (já acima). A linha $y=1{,}10$ corta o gráfico entre $n=9$ e $n=10$, mais perto de $10$.`,
        r`Como os juros entram mês a mês, o investimento passa de $10\%$ no **décimo mês**. (Com logaritmo: $n=\dfrac{\ln1{,}1}{\ln1{,}01}\approx9{,}6$.)`,
        r`**b)** Com inflação de $1\%$ ao mês, em três meses os preços ficam $1{,}01^3\approx1{,}0303$ vezes maiores (do gráfico, $f(3)\approx1{,}03$).`,
        r`Então $100$ reais recebidos daqui a três meses compram o que hoje custa $\dfrac{100}{1{,}0303}\approx97{,}06$ reais.`,
        r`Perda de poder aquisitivo: $100-97{,}06\approx2{,}94$ reais, ou seja, quase $3$ reais.`,
      ],
      r`a) Cerca de $10$ meses ($1{,}01^9\approx1{,}094$ e $1{,}01^{10}\approx1{,}105$). b) Cerca de $2{,}94$ reais: os $100$ reais valem uns $97{,}06$ reais de hoje.`,
    ),
  ],
};
