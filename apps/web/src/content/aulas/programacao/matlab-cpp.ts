import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";
import { c, code } from "./helpers";

export const linguagemMatlab: Lesson = {
  slug: "matlab",
  title: "Matlab",
  summary:
    "Vetores e matrizes, operações elemento a elemento, scripts e funções, laços e condicionais, gráficos, sistemas lineares e equações diferenciais com ode45.",
  goals: [
    "Criar e indexar vetores e matrizes",
    "Diferenciar operações matriciais e elemento a elemento",
    "Escrever scripts, funções e funções anônimas",
    "Fazer gráficos e resolver sistemas lineares",
    "Resolver equações diferenciais com ode45",
  ],
  sections: [
    {
      id: "matrizes",
      title: "Vetores e matrizes",
      blocks: [
        {
          type: "text",
          text: r`Em linguagens como C ou Python, processar listas de números quase sempre exige escrever um laço ${c("for")}. O **Matlab** (*MATrix LABoratory*) nasceu com outra filosofia: aqui, **tudo é matriz** — até um número isolado é tratado como uma matriz $1 \times 1$. Por isso, contas com vetores, sinais e sistemas lineares ficam quase idênticas ao que você escreve no papel.`,
        },
        {
          type: "intuition",
          title: "A regra de ouro da sintaxe",
          text: r`Dentro de colchetes ${c("[ ... ]")}, **espaço ou vírgula** anda para o lado (mesma linha), enquanto **ponto e vírgula** (${c(";")}) pula para a linha de baixo. Já o ${c(";")} no **final** de um comando apenas diz ao Matlab: *"calcule isso, mas não imprima o resultado na tela"*. E atenção ao detalhe que mais derruba quem vem de C/Python: os índices começam em **1**, não em 0.`,
        },
        {
          type: "text",
          text: code("matlab", r`
v = [1 2 3 4];          % vetor linha (1x4)
w = [1; 2; 3];          % vetor coluna (3x1)
A = [1 2; 3 4];         % matriz 2x2
t = 0:0.5:2;            % início:passo:fim -> [0 0.5 1 1.5 2]
x = linspace(0, 1, 5);  % 5 pontos igualmente espaçados de 0 a 1

A(2, 1)                 % 3 (linha 2, coluna 1)
A(:, 2)                 % todas as linhas da coluna 2 -> [2; 4]
v(end)                  % último elemento -> 4
size(A), numel(v)       % [2 2] e 4 elementos
zeros(2, 3), ones(3), eye(3), rand(2)`),
        },
        {
          type: "compare",
          title: "Álgebra matricial vs. Elemento a elemento (o ponto faz toda a diferença)",
          left: {
            label: "Sem ponto (*, /, ^): álgebra linear",
            tone: "neutral",
            items: [
              r`${c("A * B")}: produto de matrizes (exige colunas de ${c("A")} = linhas de ${c("B")}).`,
              r`${c("A ^ 2")}: equivale a ${c("A * A")} (exige matriz quadrada).`,
              r`${c("A'")}: transposta (e conjugada se houver números complexos); ${c("inv(A)")}, ${c("det(A)")}, ${c("eig(A)")} fazem inversa, determinante e autovalores.`,
            ],
          },
          right: {
            label: "Com ponto (.*, ./, .^): posição por posição",
            tone: "good",
            items: [
              r`${c("A .* B")}: multiplica cada entrada de ${c("A")} pela correspondente em ${c("B")}.`,
              r`${c("x .^ 2")}: eleva cada elemento do vetor ${c("x")} ao quadrado.`,
              r`${c("1 ./ x")}: divide $1$ por cada elemento de ${c("x")}.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`Funções matemáticas como ${c("sin")}, ${c("cos")}, ${c("exp")} e ${c("sqrt")} já operam **elemento a elemento** por padrão.`,
            r`Funções de resumo como ${c("sum")}, ${c("mean")} e ${c("max")} atuam **por coluna** numa matriz (e resumem o vetor inteiro quando a entrada é um vetor).`,
          ],
        },
        {
          type: "warning",
          text: r`Escrever ${c("x^2")} quando ${c("x")} é um vetor linha dá erro de dimensão, porque o Matlab tenta multiplicar ${c("x * x")} como matrizes. Sempre que quiser aplicar potência, multiplicação ou divisão **em cada ponto** de um vetor, use o ponto antes do operador: ${c("x.^2")}, ${c(".*")} e ${c("./")}.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Avaliando uma expressão em vários pontos sem usar laço",
          open: true,
          statement: r`Calcule $f(x) = x^2 e^{-x}$ no Matlab para $x = 0, 1, 2, 3$ em uma única expressão vetorizada.`,
          understand: r`Queremos gerar o vetor de entradas ${c("x")} e aplicar a fórmula em cada posição simultaneamente, tomando cuidado com os operadores que precisam de ponto.`,
          steps: [
            r`**Crie o vetor de pontos:** ${c("x = 0:3;")} produz ${c("[0 1 2 3]")}.`,
            r`**Eleve cada elemento ao quadrado:** como ${c("x")} é um vetor, use ${c("x.^2")} (dá ${c("[0 1 4 9]")}).`,
            r`**Aplique a exponencial:** ${c("exp(-x)")} já calcula $e^{-x_i}$ para cada elemento automaticamente.`,
            r`**Multiplique termo a termo:** para multiplicar o vetor ${c("x.^2")} pelo vetor ${c("exp(-x)")} posição por posição, use ${c(".*")}: ${c("y = (x.^2) .* exp(-x);")}.`,
          ],
          answer: r`${c("x = 0:3; y = (x.^2) .* exp(-x);")}`,
          pitfalls: [
            r`Esquecer o ponto em ${c("x^2")} ou em ${c("* exp(-x)")} — ambos causam erro de dimensão entre vetores $1 \times 4$.`,
          ],
          takeaway: r`Viu dois vetores multiplicando, dividindo ou um vetor elevado a potência? Coloque o ponto (${c(".*")}, ${c("./")}, ${c(".^")}).`,
        },
        {
          type: "checkpoint",
          question: r`Dado ${c("x = [1 2 3]")}, qual comando calcula $y_i = \dfrac{1}{x_i^2}$ em cada posição?`,
          options: [
            {
              label: r`${c("1 / x^2")}`,
              feedback: r`Sem os pontos, o Matlab tenta calcular potência matricial ${c("x*x")} e divisão matricial, o que falha para um vetor $1 \times 3$.`,
            },
            {
              label: r`${c("1 ./ (x .^ 2)")}`,
              correct: true,
              feedback: r`Perfeito! ${c("x .^ 2")} eleva cada elemento ao quadrado (${c("[1 4 9]")}) e ${c("1 ./ ...")} divide $1$ por cada um deles.`,
            },
            {
              label: r`${c("1 / (x .^ 2)")}`,
              feedback: r`Quase: ${c("x .^ 2")} funciona, mas ${c("1 / v")} sem ponto é divisão matricial (mínimos quadrados), não divisão elemento a elemento.`,
            },
          ],
        },
      ],
    },
    {
      id: "programas",
      title: "Scripts, funções e controle",
      blocks: [
        {
          type: "text",
          text: r`Digitar comandos soltos serve para testes rápidos, mas problemas reais pedem código organizado e reutilizável. No Matlab você combina **scripts**, **funções** e **funções anônimas**, além de estruturas clássicas de controle (${c("for")}, ${c("while")}, ${c("if")}) e um atalho poderoso chamado **indexação lógica**.`,
        },
        {
          type: "text",
          text: code("matlab", r`
function [m, s] = estat(v)
% ESTAT média e desvio padrão de um vetor
    m = mean(v);
    s = std(v);
end

f = @(x) x.^2 - 2;       % função anônima de uma linha
f(3)                     % 7

soma = 0;
for k = 1:10
    if mod(k, 2) == 0
        soma = soma + k;
    end
end
disp(soma)               % 30

n = 0;
while 2^n < 1000
    n = n + 1;
end                      % n = 10`),
        },
        {
          type: "compare",
          title: "Script, função tradicional ou função anônima?",
          left: {
            label: "Script e Função (function)",
            tone: "neutral",
            items: [
              r`**Script:** arquivo ${c(".m")} com comandos em sequência; enxerga e altera as variáveis do *Workspace* aberto.`,
              r`**Função:** começa com ${c("function [saidas] = nome(entradas)")}; tem variáveis locais isoladas e deve ficar no arquivo ${c("nome.m")} (ou no fim de um script).`,
            ],
          },
          right: {
            label: "Função anônima (@)",
            tone: "good",
            items: [
              r`Criada na hora com ${c("f = @(x) ...")}, sem precisar de arquivo separado.`,
              r`Ideal para passar fórmulas diretamente para ${c("ode45")}, ${c("fzero")} ou gráficos.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Como a indexação lógica substitui um for + if",
          text: r`Quando você escreve ${c("v > 2")}, o Matlab compara cada item com $2$ e devolve um vetor máscara feito só de ${c("1")} (*true*) e ${c("0")} (*false*). Passar essa máscara dentro de ${c("v(v > 2)")} funciona como um filtro: o Matlab coleta apenas os elementos nas posições marcadas com ${c("1")}, sem precisar de laço nem variável auxiliar.`,
        },
        {
          type: "list",
          items: [
            r`Comparação de **diferente** é ${c("~=")} (não ${c("!=")}). Lógica: ${c("&&")} (e), ${c("||")} (ou), ${c("~")} (não).`,
            r`Todo bloco ${c("function")}, ${c("for")}, ${c("while")} e ${c("if")} fecha com ${c("end")} (não há chaves ${c("{ }")}).`,
            r`Para imprimir texto formatado, use ${c("fprintf('x = %.3f\\n', x)")}.`,
          ],
        },
        {
          type: "warning",
          text: r`Evite crescer vetores aos poucos dentro de um laço (${c("y(k) = ...")}), porque o Matlab precisa realocar memória a cada iteração e o código fica muito lento. Sempre que souber o tamanho final, pré-aloque com ${c("y = zeros(1, N);")} ou vetorize a conta de vez. Lembre também que o Matlab varre matrizes **coluna por coluna** ao indexar com ${c("A(A > 2)")}.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Filtrando um vetor com indexação lógica",
          open: true,
          statement: r`O que o Matlab devolve ao executar os comandos abaixo? ${code("matlab", r`
v = [5 3 8 1 9];
v(v > 4)`)}`,
          understand: r`Em vez de extrair um único índice numérico, estamos passando uma condição lógica dentro dos parênteses para filtrar o vetor.`,
          steps: [
            r`**Avalie a condição elemento a elemento:** comparando cada entrada de ${c("[5 3 8 1 9]")} com $4$, temos $5>4$ (V), $3>4$ (F), $8>4$ (V), $1>4$ (F), $9>4$ (V). A máscara lógica é ${c("[1 0 1 0 1]")}.`,
            r`**Filtre as posições verdadeiras:** ${c("v(v > 4)")} seleciona os elementos nas posições $1$, $3$ e $5$, mantendo a ordem original.`,
          ],
          answer: r`${c("[5 8 9]")}`,
          takeaway: r`Use ${c("v(cond)")} para **extrair** os elementos que satisfazem a condição e ${c("sum(cond)")} para **contar** quantos são.`,
        },
        {
          type: "checkpoint",
          question: r`Dado ${c("v = [2 -1 5 -3 4]")}, o que retorna ${c("sum(v < 0)")}?`,
          options: [
            {
              label: r`${c("[-1 -3]")}`,
              feedback: r`${c("[-1 -3]")} seria o resultado de ${c("v(v < 0)")}. Aqui aplicamos ${c("sum")} diretamente na máscara lógica.`,
            },
            {
              label: r`${c("-4")}`,
              feedback: r`${c("-4")} seria ${c("sum(v(v < 0))")}, a soma dos valores negativos. ${c("sum(v < 0)")} soma os ${c("1")}s e ${c("0")}s da comparação.`,
            },
            {
              label: r`${c("2")}`,
              correct: true,
              feedback: r`Exato! ${c("v < 0")} gera ${c("[0 1 0 1 0]")}, e somar esses valores conta quantos elementos são negativos: $2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "numerico",
      title: "Gráficos, sistemas e EDOs",
      blocks: [
        {
          type: "text",
          text: r`É na computação numérica que o Matlab mostra por que é o queridinho dos cursos de engenharia: em poucas linhas você desenha gráficos comparativos, resolve sistemas lineares $Ax = b$, encontra raízes de polinômios, ajusta curvas e integra equações diferenciais que não têm solução fácil no papel.`,
        },
        {
          type: "text",
          text: code("matlab", r`
x = linspace(0, 2*pi, 200);
plot(x, sin(x), 'b-', x, cos(x), 'r--');
xlabel('x'); ylabel('y'); legend('sen', 'cos'); grid on;

A = [2 1; 1 3];  b = [3; 5];
x = A \ b                % resolve A x = b -> [0.8; 1.4]

p = [1 -3 2];            % x^2 - 3x + 2
roots(p)                 % 2 e 1
c = polyfit(xd, yd, 1);  % reta de mínimos quadrados

% EDO: y' = -2y, y(0) = 1, de t = 0 até t = 3
[t, y] = ode45(@(t, y) -2*y, [0 3], 1);
plot(t, y)`),
        },
        {
          type: "compare",
          title: "Resolvendo $Ax = b$: qual comando usar?",
          left: {
            label: "Use x = A \\ b (barra invertida)",
            tone: "good",
            items: [
              r`Resolve diretamente por fatoração (eliminação gaussiana / LU) sem montar a matriz inversa.`,
              r`Faz muito menos operações em sistemas grandes e tem **maior precisão numérica**.`,
            ],
          },
          right: {
            label: "Evite x = inv(A) * b",
            tone: "bad",
            items: [
              r`Calcular ${c("inv(A)")} primeiro exige mais tempo de processamento.`,
              r`Amplifica erros de arredondamento, principalmente se ${c("A")} for mal condicionada.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como preparar uma EDO de 2ª ordem para o ode45",
          steps: [
            r`**Defina o vetor de estados:** como o ${c("ode45")} só resolve sistemas de **1ª ordem** $\mathbf{y}' = \mathbf{f}(t, \mathbf{y})$, chame ${c("y(1)")} de $y$ (posição) e ${c("y(2)")} de $y'$ (velocidade).`,
            r`**Escreva as duas derivadas:** a primeira é sempre ${c("y(2)")} (pois $y_1' = y' = y_2$). Para a segunda, isole $y''$ na EDO e troque $y$ por ${c("y(1)")} e $y'$ por ${c("y(2)")}.`,
            r`**Empilhe em um vetor coluna:** a função anônima precisa devolver ${c("@(t, y) [y(2); ...]")}, com **ponto e vírgula** separando as linhas.`,
            r`**Chame o solver:** passe a função, o intervalo ${c("[t0 tf]")} e a condição inicial em coluna ${c("[y0; dy0]")}.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Escrevendo uma EDO de 2ª ordem para o ode45",
          open: true,
          statement: r`Escreva a chamada do ${c("ode45")} para resolver $y'' + 3y' + 2y = 0$ no intervalo $0 \le t \le 5$, com $y(0) = 1$ e $y'(0) = 0$.`,
          understand: r`Precisamos reduzir a EDO de ordem 2 a um sistema de duas equações de ordem 1 usando os estados $y_1 = y$ e $y_2 = y'$.`,
          steps: [
            r`**Nomeie os estados:** faça $y_1 = y$ e $y_2 = y'$.`,
            r`**Monte a 1ª equação:** derivando $y_1$, obtemos $y_1' = y' = y_2$, ou seja, ${c("y(2)")}.`,
            r`**Monte a 2ª equação:** isolando $y''$ na EDO, temos $y'' = -2y - 3y'$, então $y_2' = -2y_1 - 3y_2$, ou seja, ${c("-2*y(1) - 3*y(2)")}.`,
            r`**Monte a chamada completa** com o vetor coluna de derivadas, intervalo ${c("[0 5]")} e condição inicial ${c("[1; 0]")}: ${c("[t, Y] = ode45(@(t, y) [y(2); -2*y(1) - 3*y(2)], [0 5], [1; 0]);")}.`,
          ],
          answer: r`${c("[t, Y] = ode45(@(t, y) [y(2); -2*y(1) - 3*y(2)], [0 5], [1; 0]);")}`,
          pitfalls: [
            r`Separar as derivadas com vírgula em vez de ${c(";")} gera um vetor linha e faz o ${c("ode45")} acusar erro de dimensão.`,
          ],
          takeaway: r`Na matriz de saída ${c("Y")}, a primeira coluna ${c("Y(:, 1)")} guarda $y(t)$ e a segunda coluna ${c("Y(:, 2)")} guarda $y'(t)$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual polinômio está sendo resolvido por ${c("roots([1 0 -4])")} e qual é o resultado?`,
          options: [
            {
              label: r`$x^2 - 4 = 0$, devolvendo ${c("2")} e ${c("-2")}`,
              correct: true,
              feedback: r`Isso! Os coeficientes vão da maior potência até o termo independente: $1x^2 + 0x - 4 = 0$, cujas raízes são $2$ e $-2$.`,
            },
            {
              label: r`$x^2 - 4x = 0$, devolvendo ${c("0")} e ${c("4")}`,
              feedback: r`Atenção à posição do zero: o ${c("0")} é o coeficiente de $x^1$, então não existe termo em $x$ e ${c("-4")} é o termo constante.`,
            },
            {
              label: r`$x - 4 = 0$, devolvendo ${c("4")}`,
              feedback: r`Um vetor com $3$ coeficientes representa um polinômio de grau $3 - 1 = 2$, nunca de grau $1$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O que gera ${c("1:2:9")}?`, r`Início, passo, fim.`, [r`De 1 a 9 de 2 em 2.`], r`${c("[1 3 5 7 9]")}`),
      ex(r`Com ${c("A = [1 2; 3 4]")}, quanto vale ${c("A(1, 2)")}?`, r`Linha 1, coluna 2.`, [r`Primeira linha: 1 2.`], r`${c("2")}`),
      ex(r`Qual a diferença entre ${c("A * A")} e ${c("A .* A")}?`, r`Ponto.`, [r`Sem ponto: produto de matrizes; com ponto: elemento a elemento.`], r`Produto matricial contra elemento a elemento`),
      ex(r`Como se transpõe uma matriz ${c("A")}?`, r`Apóstrofo.`, [r`${c("A'")}.`], r`${c("A'")}`),
      ex(r`Em que índice começa um vetor no Matlab?`, r`Diferente de C e Python.`, [r`O primeiro elemento é ${c("v(1)")}.`], r`$1$`),
    ],
    [
      ex(r`Com ${c("x = [1 2 3]")}, o que dá ${c("x.^2")}?`, r`Cada um ao quadrado.`, [r`1, 4, 9.`], r`${c("[1 4 9]")}`),
      ex(r`Com ${c("A = [1 2; 3 4]")}, quanto vale ${c("sum(A)")}?`, r`Soma por coluna.`, [r`Colunas: $1+3$ e $2+4$.`], r`${c("[4 6]")}`),
      ex(r`Defina a função anônima $g(x)=e^{-x}\cos x$ que funcione com vetores.`, r`Elemento a elemento.`, [r`${c("g = @(x) exp(-x) .* cos(x);")}.`], r`${c("g = @(x) exp(-x).*cos(x)")}`),
      ex(r`Resolva no Matlab $x+y=3$ e $x-y=1$.`, r`${c("A \\ b")}.`, [r`${c("[1 1; 1 -1] \\ [3; 1]")}.`], r`${c("[2; 1]")}: $x=2$, $y=1$`),
      ex(r`O que imprime? ${code("matlab", r`
s = 0;
for k = 1:4
    s = s + k^2;
end
disp(s)`)}`, r`Soma dos quadrados de 1 a 4.`, [r`$1+4+9+16$.`], r`${c("30")}`),
    ],
    [
      ex(r`Raízes de $x^3-6x^2+11x-6$ com o Matlab.`, r`${c("roots")} com os coeficientes.`, [r`${c("roots([1 -6 11 -6])")}.`, r`Fatora como $(x-1)(x-2)(x-3)$.`], r`${c("3, 2, 1")}`),
      ex(r`Escreva o comando que conta quantos elementos de ${c("v")} são negativos, sem laço.`, r`Indexação lógica e soma.`, [r`${c("v < 0")} dá 1 nos negativos; somar conta.`], r`${c("sum(v < 0)")}`),
      ex(r`Escreva a EDO $y''+y=0$, $y(0)=1$, $y'(0)=0$ para o ode45.`, r`Estados $y_1=y$, $y_2=y'$.`, [r`$y_1'=y_2$; $y_2'=-y_1$.`, r`${c("[t, Y] = ode45(@(t, y) [y(2); -y(1)], [0 10], [1; 0]);")}`], r`Sistema ${c("[y(2); -y(1)]")} com condição ${c("[1; 0]")}`),
      ex(r`Ajuste uma reta aos pontos ${c("xd = [0 1 2]")}, ${c("yd = [1 3 5]")}.`, r`${c("polyfit(xd, yd, 1)")}.`, [r`Os pontos estão sobre $y=2x+1$.`], r`${c("[2 1]")}: $y=2x+1$`),
      ex(r`Por que ${c("A \\ b")} é preferível a ${c("inv(A) * b")}?`, r`Custo e precisão.`, [r`${c("\\")} resolve por eliminação (LU) sem formar a inversa: menos operações e menos erro de arredondamento.`], r`Mais rápido e numericamente mais estável`),
    ],
    [
      ex(r`O que devolve ${c("A(A > 2)'")} com ${c("A = [1 4; 3 2]")}? (Matlab percorre por coluna)`, r`Ordem coluna a coluna: 1, 3, 4, 2.`, [r`Maiores que 2: 3 e 4, nessa ordem.`], r`${c("[3 4]")}`),
      ex(r`Implemente o método de Newton para $f(x)=x^2-2$ a partir de $x_0=1$, com 5 iterações.`, r`$x_{k+1}=x_k-\frac{f}{f'}$.`, [r`${code("matlab", r`
f = @(x) x.^2 - 2;  df = @(x) 2*x;
x = 1;
for k = 1:5
    x = x - f(x) / df(x);
end`)}`, r`Converge para $\sqrt2$.`], r`$x\approx1{,}414214$`),
      ex(r`Gere a matriz $5\times5$ com $A_{ij}=i+j$ sem laço.`, r`${c("meshgrid")} ou soma de vetores.`, [r`${c("[J, I] = meshgrid(1:5); A = I + J;")}`, r`Ou ${c("A = (1:5)' + (1:5);")} (expansão automática).`], r`${c("A = (1:5)' + (1:5)")}`),
      ex(r`Massa-mola $\ddot x+0{,}5\dot x+4x=0$, $x(0)=1$: escreva a chamada do ode45 até $t=20$.`, r`Estados posição e velocidade.`, [r`$\dot x_1=x_2$; $\dot x_2=-4x_1-0{,}5x_2$.`], r`${c("ode45(@(t, x) [x(2); -4*x(1) - 0.5*x(2)], [0 20], [1; 0])")}`),
      ex(r`Por que este código é lento e como melhorar? ${code("matlab", r`
y = [];
for k = 1:100000
    y(k) = sin(k);
end`)}`, r`Crescimento do vetor.`, [r`O vetor cresce a cada volta, forçando realocações.`, r`Pré-aloque com ${c("y = zeros(1, 100000);")} ou vetorize: ${c("y = sin(1:100000);")}.`], r`Vetor crescendo no laço; pré-alocar ou vetorizar`),
    ],
  ],
  moreTopics: [],
};

export const linguagemCpp: Lesson = {
  slug: "c-plus-plus",
  title: "C++",
  summary:
    "Entrada e saída com iostream, referências, sobrecarga, classes e objetos, construtores, herança e polimorfismo, STL (vector, map, string, algoritmos), templates e ponteiros inteligentes.",
  goals: [
    "Escrever programas com iostream e std::string",
    "Usar referências e sobrecarga de funções",
    "Criar classes com construtores, encapsulamento e herança",
    "Usar vector, map e os algoritmos da STL",
    "Gerenciar memória com RAII e ponteiros inteligentes",
  ],
  sections: [
    {
      id: "basico",
      title: "Do C para o C++",
      blocks: [
        {
          type: "text",
          text: r`Se você já programou em C, o **C++** mantém o mesmo desempenho próximo do hardware, mas elimina as dores de cabeça mais comuns do dia a dia: você não precisa mais acertar especificadores como ${c("%d")} ou ${c("%s")}, para de sofrer com vetores de ${c("char")} de tamanho fixo e ganha **referências** para alterar variáveis sem encher o código de ponteiros ${c("*")} e ${c("&")}.`,
        },
        {
          type: "text",
          text: code("c++", r`
#include <iostream>
#include <string>
using namespace std;

void dobra(int &x) { x *= 2; }   // referência: altera o original

int main() {
    string nome;
    int n;
    cin >> nome >> n;
    dobra(n);
    cout << "Olá, " << nome << "! " << n << endl;
    return 0;
}`),
        },
        {
          type: "intuition",
          title: "Entendendo <<, >> e referências sem decorar",
          text: r`Pense nas setas de fluxo pelo sentido dos dados: em ${c("cout << valor")}, o dado vai **para** a saída (${c("cout")}); em ${c("cin >> var")}, o dado vem da entrada **para** a variável (${c("var")}). Já uma **referência** (${c("int &x")}) não é uma variável separada nem um ponteiro para você desreferenciar: ela é um **apelido** ligado diretamente à mesma posição de memória da variável original.`,
        },
        {
          type: "compare",
          title: "Como passar argumentos para funções",
          left: {
            label: "Por valor (T x)",
            tone: "neutral",
            items: [
              r`Cria uma **cópia** local do argumento.`,
              r`Seguro para tipos pequenos (${c("int")}, ${c("double")}), mas caro se você copiar uma ${c("string")} ou um ${c("vector")} gigante.`,
            ],
          },
          right: {
            label: "Por referência (T &x e const T &x)",
            tone: "good",
            items: [
              r`${c("T &x")}: altera diretamente a variável do chamador.`,
              r`${c("const T &x")}: **evita a cópia** e ao mesmo tempo **proíbe alterações** — padrão ideal para leitura de objetos grandes.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`${c("std::string")} cresce dinamicamente, concatena com ${c("+")}, compara com ${c("==")} e informa o tamanho com ${c(".size()")}.`,
            r`**Sobrecarga de funções:** você pode ter duas funções com o mesmo nome, desde que os tipos ou a quantidade de parâmetros sejam diferentes.`,
            r`**${c("auto")}:** o compilador deduz o tipo da variável pela expressão da direita, mantendo a checagem estática de tipos.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Valor contra referência na prática",
          open: true,
          statement: r`O que imprime o programa abaixo? ${code("c++", r`
void somaDez(int a, int &b) {
    a += 10;
    b += 10;
}
int main() {
    int x = 5, y = 5;
    somaDez(x, y);
    cout << x << " " << y;
}`)}`,
          understand: r`Precisamos identificar qual parâmetro recebe uma cópia independente e qual atua como apelido para a variável original.`,
          steps: [
            r`**Analise o 1º parâmetro (${c("int a")}):** não tem ${c("&")}, então ${c("a")} recebe apenas uma cópia do valor $5$. Somar $10$ deixa ${c("a = 15")}, mas ${c("x")} continua valendo $5$.`,
            r`**Analise o 2º parâmetro (${c("int &b")}):** tem ${c("&")}, logo ${c("b")} é um apelido para ${c("y")}. Somar $10$ em ${c("b")} modifica diretamente ${c("y")}, que passa para $15$.`,
            r`**Leia a saída:** ao voltar para ${c("main")}, ${c("cout")} imprime ${c("x")} ($5$) e ${c("y")} ($15$).`,
          ],
          answer: r`${c("5 15")}`,
          pitfalls: [
            r`Confundir o ${c("&")} na declaração do parâmetro (${c("int &b")}, que cria uma referência) com o operador ${c("&x")} usado em C para pegar um endereço.`,
          ],
          takeaway: r`Se a função precisa alterar o argumento, use ${c("T &")}; se só precisa ler um objeto pesado sem copiar, use ${c("const T &")}.`,
        },
        {
          type: "checkpoint",
          question: r`Qual assinatura é mais indicada para uma função que apenas conta as vogais de uma ${c("string")} grande, sem alterá-la?`,
          options: [
            {
              label: r`${c("int contaVogais(string s)")}`,
              feedback: r`Funciona, mas copia a ${c("string")} inteira toda vez que a função é chamada, desperdiçando tempo e memória.`,
            },
            {
              label: r`${c("int contaVogais(const string &s)")}`,
              correct: true,
              feedback: r`Exato! O ${c("&")} evita copiar o texto e o ${c("const")} garante que a função não vai modificá-lo acidentalmente.`,
            },
            {
              label: r`${c("int contaVogais(string &s)")}`,
              feedback: r`Evita a cópia, mas sem ${c("const")} você não consegue passar textos literais como ${c("contaVogais(\"ola\")")} e deixa a função livre para alterar o original.`,
            },
          ],
        },
      ],
    },
    {
      id: "classes",
      title: "Classes e objetos",
      blocks: [
        {
          type: "text",
          text: r`Em C, você agrupa variáveis em uma ${c("struct")}, mas qualquer função do programa pode alterar seus campos livremente (por exemplo, colocar um saldo negativo numa conta bancária). Em C++, uma **${c("class")}** junta os dados e as operações no mesmo lugar e usa **encapsulamento** para impedir acessos inválidos.`,
        },
        {
          type: "text",
          text: code("c++", r`
class Conta {
private:
    double saldo;
public:
    Conta(double inicial) : saldo(inicial) {}
    void deposita(double v) { if (v > 0) saldo += v; }
    double getSaldo() const { return saldo; }
};

class Poupanca : public Conta {
    double taxa;
public:
    Poupanca(double s, double t) : Conta(s), taxa(t) {}
    void rende() { deposita(getSaldo() * taxa); }
};

Conta c(100.0);
c.deposita(50);
cout << c.getSaldo();   // 150`),
        },
        {
          type: "list",
          items: [
            r`**Encapsulamento:** atributos ficam em ${c("private")} (só métodos da classe mexem), enquanto a interface segura fica em ${c("public")}.`,
            r`**Construtor e lista de inicialização:** ${c("Conta(double inicial) : saldo(inicial) {}")} inicializa os atributos antes do corpo ${c("{}")} rodar (e permite chamar o construtor da classe base com ${c(": Conta(s)")}).`,
            r`**Destrutor (${c("~Conta()")}):** é chamado automaticamente quando o objeto é destruído (ao sair do bloco ${c("{ }")} ou via ${c("delete")}).`,
            r`**Métodos ${c("const")}:** o ${c("const")} depois dos parênteses promete que o método só lê o objeto, sem alterar atributos.`,
          ],
        },
        {
          type: "intuition",
          title: "Como o polimorfismo com virtual decide qual método rodar",
          text: r`Se você tem um ponteiro da classe base apontando para um objeto derivado (${c("Conta *p = new Poupanca(...);")}), por padrão o C++ olha só para o **tipo do ponteiro** (${c("Conta*")}) e chama o método da base. A palavra ${c("virtual")} muda essa regra: ela manda o programa olhar o **objeto real** na memória durante a execução e chamar a versão sobrescrita (${c("override")}).`,
        },
        {
          type: "compare",
          title: "Ligação estática vs. Polimorfismo dinâmico",
          left: {
            label: "Sem virtual (ligação estática)",
            tone: "neutral",
            items: [
              r`Decisão tomada em **tempo de compilação** pelo tipo declarado do ponteiro ou referência.`,
              r`Mesmo que ${c("Base *p")} aponte para uma ${c("Derivada")}, ${c("p->f()")} chama ${c("Base::f()")}.`,
            ],
          },
          right: {
            label: "Com virtual e override (dinâmica)",
            tone: "good",
            items: [
              r`Decisão tomada em **tempo de execução** pelo tipo real do objeto apontado.`,
              r`${c("p->f()")} chama ${c("Derivada::f()")}, permitindo tratar subclasses diferentes de forma uniforme.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Sempre que uma classe base tiver métodos ${c("virtual")}, declare também um **destrutor ${c("virtual")}** (${c("virtual ~Base() = default;")}). Sem ele, fazer ${c("delete p")} em um ponteiro ${c("Base*")} que aponta para uma ${c("Derivada")} roda apenas o destrutor da base e vaza os recursos da classe derivada.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Polimorfismo e ordem dos destrutores",
          open: true,
          statement: r`O que imprime o programa abaixo? ${code("c++", r`
class Base {
public:
    virtual void fala() const { cout << "B"; }
    virtual ~Base() { cout << "~B"; }
};
class Derivada : public Base {
public:
    void fala() const override { cout << "D"; }
    ~Derivada() { cout << "~D"; }
};
int main() {
    Base *p = new Derivada();
    p->fala();
    delete p;
}`)}`,
          understand: r`Temos um ponteiro da classe base apontando para um objeto derivado, com método e destrutor virtuais.`,
          steps: [
            r`**Alocação:** ${c("new Derivada()")} cria um objeto ${c("Derivada")} na memória e guarda seu endereço em ${c("Base *p")}.`,
            r`**Chamada polimórfica:** como ${c("fala()")} é ${c("virtual")}, ${c("p->fala()")} consulta o tipo real do objeto (${c("Derivada")}) e imprime ${c("D")}.`,
            r`**Destruição:** como ${c("~Base()")} também é ${c("virtual")}, ${c("delete p")} chama primeiro o destrutor da classe derivada (${c("~D")}) e em seguida o da classe base (${c("~B")}).`,
          ],
          answer: r`${c("D~D~B")}`,
          pitfalls: [
            r`Trocar a ordem dos destrutores: objetos são construídos da base para a derivada, e destruídos **na ordem inversa** (derivada primeiro, base depois).`,
          ],
          takeaway: r`Marque os métodos polimórficos com ${c("virtual")} na base e ${c("override")} na derivada, e nunca esqueça o destrutor virtual na base.`,
        },
        {
          type: "checkpoint",
          question: r`Em ${c("class A { public: void f() { cout << \"A\"; } };")} (sem ${c("virtual")}) e ${c("class B : public A { public: void f() { cout << \"B\"; } };")}, o que imprime ${c("A *p = new B(); p->f();")}?`,
          options: [
            {
              label: r`${c("A")}`,
              correct: true,
              feedback: r`Isso! Sem ${c("virtual")}, vale a ligação estática: o compilador escolhe ${c("A::f()")} olhando apenas o tipo do ponteiro (${c("A*")}).`,
            },
            {
              label: r`${c("B")}`,
              feedback: r`Só imprimiria ${c("B")} se ${c("f()")} fosse declarada como ${c("virtual")} na classe ${c("A")}.`,
            },
            {
              label: r`Erro de compilação`,
              feedback: r`Compila perfeitamente porque ${c("B")} herda publicamente de ${c("A")}; apenas não há despacho dinâmico sem ${c("virtual")}.`,
            },
          ],
        },
      ],
    },
    {
      id: "stl",
      title: "STL, templates e memória",
      blocks: [
        {
          type: "text",
          text: r`Em C clássico você precisa reescrever listas dinâmicas, buscas, ordenação e ainda lembrar de dar ${c("free()")} em todo caminho de saída. O C++ moderno resolve esses dois problemas com a **STL (*Standard Template Library*)** — estruturas e algoritmos genéricos prontos — e com **RAII**, que amarra a liberação da memória ao fim do escopo.`,
        },
        {
          type: "text",
          text: code("c++", r`
#include <vector>
#include <map>
#include <algorithm>
#include <memory>

vector<int> v = {5, 2, 8, 1};
v.push_back(3);                    // [5, 2, 8, 1, 3]
sort(v.begin(), v.end());          // [1, 2, 3, 5, 8]
for (int x : v) cout << x << " ";

map<string, int> idade;
idade["ana"] = 20;
idade["bia"] = 22;
for (const auto &[nome, i] : idade) // ordenado pela chave
    cout << nome << " " << i << "\n";

template <typename T>
T maior(T a, T b) { return a > b ? a : b; }

auto p = make_unique<Conta>(100.0); // libera sozinho ao sair do escopo`),
        },
        {
          type: "compare",
          title: "Qual container da STL escolher?",
          left: {
            label: "Sequência: vector",
            tone: "neutral",
            items: [
              r`Vetor dinâmico com elementos contíguos na memória.`,
              r`Acesso por índice ${c("v[i]")} em $O(1)$ e inserção no final (${c("push_back")}) em $O(1)$ amortizado.`,
              r`Escolha padrão quando você só precisa de uma lista.`,
            ],
          },
          right: {
            label: "Chave-valor: map vs. unordered_map",
            tone: "good",
            items: [
              r`${c("map")}: árvore balanceada; mantém as chaves **sempre ordenadas** com busca em $O(\log n)$.`,
              r`${c("unordered_map")}: tabela hash; sem ordenação, mas com busca em $O(1)$ em média.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "O que é RAII em uma frase",
          text: r`**RAII** (*Resource Acquisition Is Initialization*) significa entregar a posse de um recurso (memória alocada, arquivo aberto, conexão) a um objeto local. Quando a execução sai das chaves ${c("{ }")} — seja no fim normal da função ou por causa de uma exceção —, o destrutor de ${c("unique_ptr")} ou ${c("shared_ptr")} roda automaticamente e chama ${c("delete")} por você, eliminando vazamentos de memória.`,
        },
        {
          type: "list",
          items: [
            r`A biblioteca ${c("<algorithm>")} traz ${c("sort")}, ${c("find")}, ${c("count")}, ${c("max_element")} e ${c("reverse")}, todos funcionando sobre intervalos ${c("(inicio, fim)")} de iteradores.`,
            r`**Templates (${c("template <typename T>")})** geram funções e classes genéricas que funcionam para qualquer tipo compatível, sem perder velocidade.`,
            r`Prefira ${c("make_unique<T>(...)")} (posse exclusiva) ou ${c("make_shared<T>(...)")} (posse compartilhada) no lugar de ${c("new")}/${c("delete")} manuais.`,
          ],
        },
        {
          type: "warning",
          text: r`Nunca apague elementos de um ${c("vector")} dentro de um ${c("for")} incrementando ${c("i++")} normalmente (${c("v.erase(v.begin() + i)")}): quando você remove ${c("v[i]")}, o elemento seguinte escorrega para a posição ${c("i")} e acaba pulado na próxima volta. Para filtrar e apagar elementos, use o idioma **erase-remove_if**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Vector com iteradores reversos",
          open: true,
          statement: r`O que imprime o trecho abaixo? ${code("c++", r`
vector<int> v = {4, 1, 3};
v.push_back(2);
sort(v.rbegin(), v.rend());
cout << v[0] << v.back();`)}`,
          understand: r`Precisamos acompanhar as alterações no ${c("vector")} passo a passo e entender o efeito de passar iteradores reversos (${c("rbegin")}, ${c("rend")}) para ${c("sort")}.`,
          steps: [
            r`**Inserção no final:** ${c("v.push_back(2)")} acrescenta $2$ ao fim, deixando ${c("v = {4, 1, 3, 2}")}.`,
            r`**Ordenação com iteradores reversos:** ${c("rbegin()")} aponta do fim para o começo. Ordenar em ordem crescente de trás para frente equivale a ordenar o vetor em **ordem decrescente**: ${c("v = {4, 3, 2, 1}")}.`,
            r`**Leitura das pontas:** ${c("v[0]")} é o primeiro elemento ($4$) e ${c("v.back()")} é o último ($1$). Imprimindo um seguido do outro sem espaço, sai ${c("41")}.`,
          ],
          answer: r`${c("41")}`,
          pitfalls: [
            r`Achar que ${c("sort(v.rbegin(), v.rend())")} dá erro ou apenas inverte o vetor sem ordenar — na verdade ele ordena do maior para o menor.`,
          ],
          takeaway: r`${c("sort(v.begin(), v.end())")} ordena crescente; ${c("sort(v.rbegin(), v.rend())")} ordena decrescente.`,
        },
        {
          type: "checkpoint",
          question: r`Você precisa guardar a nota de cada aluno associada ao nome e consultar a nota de um aluno pelo nome o mais rápido possível, sem precisar listar os nomes em ordem alfabética. Qual container escolher?`,
          options: [
            {
              label: r`${c("std::vector<double>")}`,
              feedback: r`Um ${c("vector")} indexa por posição numérica ($0, 1, 2\dots$), não por ${c("string")}. Procurar um nome exigiria percorrer a lista inteira em $O(n)$.`,
            },
            {
              label: r`${c("std::map<string, double>")}`,
              feedback: r`Funciona e ordena os nomes automaticamente, mas usa árvore balanceada com busca em $O(\log n)$. Quando ordem não importa, há opção mais rápida.`,
            },
            {
              label: r`${c("std::unordered_map<string, double>")}`,
              correct: true,
              feedback: r`Perfeito! Por usar tabela hash, ele associa nome a nota com busca em $O(1)$ em média quando não há necessidade de ordenação.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual objeto imprime na tela em C++?`, r`Saída padrão.`, [r`${c("cout")}, com ${c("<<")}.`], r`${c("cout")}`),
      ex(r`O que ${c("v.push_back(7)")} faz num ${c("vector")}?`, r`Adiciona no fim.`, [r`Insere 7 no final, aumentando o tamanho.`], r`Acrescenta 7 no fim`),
      ex(r`Qual palavra torna um membro inacessível fora da classe?`, r`Encapsulamento.`, [r`${c("private")}.`], r`${c("private")}`),
      ex(r`O que é um construtor?`, r`Roda na criação.`, [r`Método com o nome da classe, chamado ao criar o objeto, que inicializa os atributos.`], r`Método que inicializa o objeto na criação`),
      ex(r`Que tipo do C++ guarda texto e cresce sozinho?`, r`Cabeçalho ${c("<string>")}.`, [r`${c("std::string")}.`], r`${c("string")}`),
    ],
    [
      ex(r`O que imprime? ${code("c++", r`
void f(int x)  { x = 10; }
void g(int &x) { x = 20; }
int main() { int a = 1; f(a); g(a); cout << a; }`)}`, r`Valor contra referência.`, [r`${c("f")} altera uma cópia; ${c("g")} altera o original.`], r`${c("20")}`),
      ex(r`O que imprime? ${code("c++", r`
vector<int> v = {3, 1, 2};
sort(v.begin(), v.end());
for (int x : v) cout << x;`)}`, r`Ordem crescente.`, [r`1, 2, 3.`], r`${c("123")}`),
      ex(r`Quantos elementos tem ${c("map<string,int> m")} depois de ${c("m[\"a\"] = 1; m[\"b\"] = 2; m[\"a\"] = 3;")}?`, r`Chaves repetidas.`, [r`"a" é sobrescrita; ficam "a" e "b".`], r`$2$`),
      ex(r`Por que passar ${c("const vector<int> &v")} em vez de ${c("vector<int> v")}?`, r`Cópia.`, [r`Por valor copiaria o vetor inteiro; a referência constante evita a cópia e impede alterações.`], r`Evita cópia e protege contra alteração`),
      ex(r`Escreva uma função template que troca dois valores.`, r`${c("template <typename T>")} e referências.`, [r`${code("c++", r`
template <typename T>
void troca(T &a, T &b) { T t = a; a = b; b = t; }`)}`], r`Template com dois parâmetros por referência`),
    ],
    [
      ex(r`O que imprime? ${code("c++", r`
class A { public: virtual void f() { cout << "A"; } };
class B : public A { public: void f() override { cout << "B"; } };
int main() { A *p = new B(); p->f(); delete p; }`)}`, r`${c("virtual")}.`, [r`O método é virtual: chama a versão do objeto real (B).`], r`${c("B")}`),
      ex(r`E se ${c("f")} não fosse ${c("virtual")} no exemplo anterior?`, r`Ligação estática.`, [r`Sem virtual, a chamada é decidida pelo tipo do ponteiro (A*).`], r`Imprimiria ${c("A")}`),
      ex(r`Conte quantas vezes 2 aparece em ${c("vector<int> v")} com a STL.`, r`${c("<algorithm>")}.`, [r`${c("count(v.begin(), v.end(), 2)")}.`], r`${c("count(v.begin(), v.end(), 2)")}`),
      ex(r`O que imprime? ${code("c++", r`
string s = "abc";
s += "de";
cout << s.size() << s[1];`)}`, r`Tamanho e índice 1.`, [r`"abcde" tem 5 letras; ${c("s[1]")} é "b".`], r`${c("5b")}`),
      ex(r`Qual a vantagem de ${c("make_unique<Conta>(100)")} sobre ${c("new Conta(100)")}?`, r`Quem chama ${c("delete")}?`, [r`O ${c("unique_ptr")} libera a memória sozinho ao sair de escopo, mesmo se houver exceção.`], r`Libera automaticamente (RAII), sem vazamento`),
    ],
    [
      ex(r`O que imprime? ${code("c++", r`
struct X {
    X()  { cout << "c"; }
    ~X() { cout << "d"; }
};
int main() { X a; { X b; } cout << "-"; }`)}`, r`Destrutor ao sair do escopo.`, [r`Cria a (c), cria b (c), fecha o bloco e destrói b (d), imprime "-", e no fim de main destrói a (d).`], r`${c("ccd-d")}`),
      ex(r`Escreva um laço que soma os valores de um ${c("map<string,double> precos")}.`, r`For de intervalo com pares.`, [r`${code("c++", r`
double total = 0;
for (const auto &[nome, p] : precos)
    total += p;`)}`], r`Percorrer os pares somando o segundo elemento`),
      ex(r`Por que uma classe base com métodos virtuais deve ter destrutor virtual?`, r`${c("delete")} por ponteiro da base.`, [r`Se ${c("delete")} for chamado num ponteiro da base apontando para uma derivada, sem destrutor virtual só o destrutor da base roda.`, r`Recursos da derivada vazam (comportamento indefinido).`], r`Para destruir corretamente objetos derivados apagados via ponteiro da base`),
      ex(r`Qual a complexidade de buscar uma chave em ${c("map")} e em ${c("unordered_map")}?`, r`Árvore contra tabela hash.`, [r`${c("map")} é árvore balanceada: $O(\log n)$.`, r`${c("unordered_map")} é hash: $O(1)$ em média.`], r`$O(\log n)$ e $O(1)$ em média`),
      ex(r`Corrija: ${code("c++", r`
vector<int> v = {1, 2, 3, 4};
for (int i = 0; i < v.size(); i++)
    if (v[i] % 2 == 0) v.erase(v.begin() + i);`)}`, r`Apagar enquanto percorre pula elementos.`, [r`Ao apagar ${c("v[i]")}, o próximo desce para a posição ${c("i")} e é pulado.`, r`Use ${c("v.erase(remove_if(v.begin(), v.end(), [](int x){ return x % 2 == 0; }), v.end());")}.`], r`Usar o idioma erase-remove_if (ou não incrementar i após apagar)`),
    ],
  ],
  moreTopics: [],
};
