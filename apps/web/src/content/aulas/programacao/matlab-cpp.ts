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
          text: r`No Matlab, tudo é matriz. Linhas se separam com ${c(";")}, elementos com espaço ou vírgula. Ponto e vírgula no fim da linha esconde o resultado. Os índices começam em **1**.`,
        },
        {
          type: "text",
          text: code("matlab", r`
v = [1 2 3 4];          % vetor linha
w = [1; 2; 3];          % vetor coluna
A = [1 2; 3 4];         % matriz 2x2
t = 0:0.5:2;            % 0 0.5 1 1.5 2
x = linspace(0, 1, 5);  % 5 pontos de 0 a 1

A(2, 1)                 % 3 (linha 2, coluna 1)
A(:, 2)                 % segunda coluna
v(end)                  % 4
size(A), numel(v)       % [2 2] e 4
zeros(2, 3), ones(3), eye(3), rand(2)`),
        },
        {
          type: "list",
          items: [
            r`${c("A'")} transpõe; ${c("inv(A)")} inverte; ${c("det(A)")} é o determinante; ${c("eig(A)")} dá os autovalores.`,
            r`${c("A * B")} é produto de matrizes; ${c("A .* B")}, ${c("A ./ B")} e ${c("A .^ 2")} operam **elemento a elemento**.`,
            r`Funções como ${c("sin")}, ${c("exp")}, ${c("sqrt")} já atuam em cada elemento; ${c("sum")}, ${c("mean")}, ${c("max")} resumem por coluna.`,
          ],
        },
        {
          type: "warning",
          text: r`${c("x^2")} com ${c("x")} vetor dá erro (ou calcula ${c("x*x")} de matriz). Para elevar cada elemento, use ${c("x.^2")}.`,
        },
      ],
    },
    {
      id: "programas",
      title: "Scripts, funções e controle",
      blocks: [
        {
          type: "text",
          text: code("matlab", r`
function [m, s] = estat(v)
% ESTAT média e desvio padrão de um vetor
    m = mean(v);
    s = std(v);
end

f = @(x) x.^2 - 2;       % função anônima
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
          type: "list",
          items: [
            r`Funções ficam num arquivo com o mesmo nome (${c("estat.m")}) ou no fim de um script.`,
            r`Diferente: ${c("~=")}. Lógica: ${c("&&")}, ${c("||")}, ${c("~")}.`,
            r`Indexação lógica: ${c("v(v > 2)")} pega os elementos maiores que 2, sem laço.`,
            r`${c("fprintf('x = %.3f\\n', x)")} imprime formatado.`,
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
          text: code("matlab", r`
x = linspace(0, 2*pi, 200);
plot(x, sin(x), 'b-', x, cos(x), 'r--');
xlabel('x'); ylabel('y'); legend('sen', 'cos'); grid on;

A = [2 1; 1 3];  b = [3; 5];
x = A \ b                % resolve A x = b: [0.8; 1.4]

p = [1 -3 2];            % x^2 - 3x + 2
roots(p)                 % 2 e 1
c = polyfit(xd, yd, 1);  % reta de mínimos quadrados

% EDO: y' = -2y, y(0) = 1, de 0 a 3
[t, y] = ode45(@(t, y) -2*y, [0 3], 1);
plot(t, y)`),
        },
        {
          type: "text",
          text: r`Use ${c("A \\ b")} em vez de ${c("inv(A) * b")}: é mais rápido e mais preciso. Para EDO de ordem 2, transforme num sistema de primeira ordem com um vetor de estados.`,
        },
        {
          type: "example",
          statement: r`O que o Matlab devolve? ${code("matlab", r`
v = [5 3 8 1 9];
v(v > 4)`)}`,
          steps: [r`${c("v > 4")} é ${c("[1 0 1 0 1]")}.`, r`Pega os elementos nas posições verdadeiras.`],
          answer: r`${c("[5 8 9]")}`,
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
          type: "list",
          items: [
            r`${c("cout <<")} imprime e ${c("cin >>")} lê, sem formatos como ${c("%d")}.`,
            r`${c("string")} cresce sozinha e compara com ${c("==")}; tamanho com ${c(".size()")}.`,
            r`**Referência** (${c("int &x")}) é um apelido para a variável: altera o original sem a sintaxe de ponteiro. ${c("const string &s")} evita cópia sem permitir alteração.`,
            r`**Sobrecarga:** funções com o mesmo nome e parâmetros diferentes. ${c("auto")} deduz o tipo.`,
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
            r`**Encapsulamento:** dados ${c("private")}, acesso por métodos ${c("public")}.`,
            r`O **construtor** inicializa o objeto; o **destrutor** (${c("~Conta()")}) roda quando ele sai de escopo.`,
            r`**Herança** (${c(": public Conta")}) reaproveita a classe base. **Polimorfismo:** métodos ${c("virtual")} chamados por ponteiro ou referência da base executam a versão da classe derivada.`,
            r`Métodos ${c("const")} prometem não alterar o objeto.`,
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
          text: code("c++", r`
#include <vector>
#include <map>
#include <algorithm>

vector<int> v = {5, 2, 8, 1};
v.push_back(3);                    // 5 2 8 1 3
sort(v.begin(), v.end());          // 1 2 3 5 8
for (int x : v) cout << x << " ";

map<string, int> idade;
idade["ana"] = 20;
idade["bia"] = 22;
for (auto &[nome, i] : idade)      // ordenado pela chave
    cout << nome << " " << i << "\n";

template <typename T>
T maior(T a, T b) { return a > b ? a : b; }

auto p = make_unique<Conta>(100.0); // libera sozinho`),
        },
        {
          type: "list",
          items: [
            r`${c("vector")} é um vetor dinâmico; ${c("map")} guarda pares chave-valor ordenados; ${c("unordered_map")}, sem ordem e em média mais rápido.`,
            r`${c("<algorithm>")}: ${c("sort")}, ${c("find")}, ${c("count")}, ${c("max_element")}, ${c("reverse")}.`,
            r`**Templates** escrevem código genérico que funciona para vários tipos.`,
            r`**RAII:** o recurso é liberado no destrutor. ${c("unique_ptr")} e ${c("shared_ptr")} substituem ${c("new")}/${c("delete")} manuais e evitam vazamentos.`,
          ],
        },
        {
          type: "example",
          statement: r`O que imprime? ${code("c++", r`
vector<int> v = {4, 1, 3};
v.push_back(2);
sort(v.rbegin(), v.rend());
cout << v[0] << v.back();`)}`,
          steps: [r`Depois do ${c("push_back")}: 4 1 3 2.`, r`Ordenar com iteradores reversos deixa em ordem decrescente: 4 3 2 1.`],
          answer: r`${c("41")}`,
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
