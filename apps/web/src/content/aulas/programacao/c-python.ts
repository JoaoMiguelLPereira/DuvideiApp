import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";
import { c, code } from "./helpers";

export const linguagemC: Lesson = {
  slug: "c",
  title: "C",
  summary:
    "Estrutura de um programa, tipos e operadores, entrada e saída, decisões e laços, funções, vetores e strings, ponteiros, structs e alocação dinâmica.",
  goals: [
    "Escrever, compilar e rodar um programa em C",
    "Usar tipos, operadores, printf e scanf",
    "Controlar o fluxo com if, switch, for e while",
    "Criar funções e passar vetores e ponteiros",
    "Usar structs e alocar memória com malloc e free",
  ],
  sections: [
    {
      id: "basico",
      title: "Primeiro programa, tipos e operadores",
      blocks: [
        {
          type: "text",
          text: r`Todo programa C começa em ${c("main")}. As bibliotecas entram com ${c("#include")}; compila-se com ${c("gcc prog.c -o prog")} e roda-se com ${c("./prog")}.`,
        },
        {
          type: "text",
          text: code("c", r`
#include <stdio.h>

int main(void) {
    int idade = 20;
    double altura = 1.75;
    printf("Tenho %d anos e %.2f m\n", idade, altura);
    return 0;
}`),
        },
        {
          type: "list",
          items: [
            r`Tipos básicos: ${c("int")} (inteiro), ${c("float")} e ${c("double")} (reais), ${c("char")} (um caractere). Formatos do printf: ${c("%d")}, ${c("%f")}, ${c("%c")}, ${c("%s")}.`,
            r`Leitura: ${c("scanf(\"%d\", &x);")}. O ${c("&")} passa o endereço da variável.`,
            r`Aritmética: ${c("+ - * / %")}. Entre inteiros, ${c("/")} descarta a parte decimal: ${c("7 / 2")} dá ${c("3")}; ${c("7 % 2")} (resto) dá ${c("1")}.`,
            r`Comparação ${c("== != < <= > >=")} e lógica ${c("&& || !")}. Em C, zero é falso e qualquer outro valor é verdadeiro.`,
            r`Atalhos: ${c("x++")} soma 1; ${c("x += 3")} é ${c("x = x + 3")}.`,
          ],
        },
        {
          type: "warning",
          text: r`${c("=")} atribui e ${c("==")} compara. ${c("if (x = 5)")} atribui 5 a x e é sempre verdadeiro: erro clássico.`,
        },
      ],
    },
    {
      id: "controle",
      title: "Decisões e laços",
      blocks: [
        {
          type: "text",
          text: code("c", r`
if (nota >= 5.0) {
    printf("Aprovado\n");
} else if (nota >= 3.0) {
    printf("Prova final\n");
} else {
    printf("Reprovado\n");
}

for (int i = 0; i < 5; i++) {
    printf("%d ", i);        /* 0 1 2 3 4 */
}

while (n > 0) {
    soma += n % 10;          /* soma dos dígitos */
    n /= 10;
}`),
        },
        {
          type: "list",
          items: [
            r`${c("for (início; condição; passo)")} quando se sabe quantas vezes repetir; ${c("while")} quando depende de uma condição; ${c("do { } while ( );")} roda pelo menos uma vez.`,
            r`${c("break")} sai do laço; ${c("continue")} pula para a próxima volta.`,
            r`${c("switch")} escolhe entre valores inteiros; cada ${c("case")} precisa de ${c("break")}, senão "cai" no seguinte.`,
          ],
        },
      ],
    },
    {
      id: "funcoes",
      title: "Funções, vetores e strings",
      blocks: [
        {
          type: "text",
          text: code("c", r`
double media(double v[], int n) {
    double soma = 0;
    for (int i = 0; i < n; i++)
        soma += v[i];
    return soma / n;
}

int main(void) {
    double notas[4] = {7.0, 8.5, 6.0, 9.5};
    printf("%.2f\n", media(notas, 4));   /* 7.75 */
    return 0;
}`),
        },
        {
          type: "list",
          items: [
            r`Parâmetros comuns são passados **por valor** (a função recebe uma cópia). Vetores são passados pelo endereço do primeiro elemento, então a função pode alterá-los.`,
            r`Índices vão de ${c("0")} a ${c("n-1")}. Acessar fora disso não dá erro de compilação, mas corrompe memória.`,
            r`String é vetor de ${c("char")} terminado em ${c("'\\0'")}: ${c("char nome[20] = \"Ana\";")}. Funções em ${c("string.h")}: ${c("strlen")}, ${c("strcpy")}, ${c("strcmp")}, ${c("strcat")}.`,
          ],
        },
      ],
    },
    {
      id: "ponteiros",
      title: "Ponteiros, structs e memória",
      blocks: [
        {
          type: "text",
          text: r`Um **ponteiro** guarda um endereço. ${c("int *p = &x;")} faz ${c("p")} apontar para ${c("x")}; ${c("*p")} acessa o valor apontado. Com ponteiros, uma função consegue alterar variáveis de quem a chamou.`,
        },
        {
          type: "text",
          text: code("c", r`
void troca(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}
/* uso: troca(&x, &y); */

typedef struct {
    char nome[30];
    double nota;
} Aluno;

Aluno *turma = malloc(n * sizeof(Aluno));
turma[0].nota = 8.0;
free(turma);`),
        },
        {
          type: "list",
          items: [
            r`${c("struct")} agrupa campos; acesso com ${c(".")}, ou com ${c("->")} a partir de um ponteiro (${c("p->nota")} é ${c("(*p).nota")}).`,
            r`${c("malloc")} (em ${c("stdlib.h")}) reserva memória em tempo de execução e devolve ${c("NULL")} se faltar; todo ${c("malloc")} precisa de um ${c("free")}.`,
            r`Aritmética de ponteiros: ${c("v[i]")} é o mesmo que ${c("*(v + i)")}.`,
          ],
        },
        {
          type: "example",
          statement: r`O que imprime? ${code("c", r`
int x = 10;
int *p = &x;
*p = *p + 5;
printf("%d\n", x);`)}`,
          steps: [r`${c("p")} aponta para ${c("x")}.`, r`${c("*p = *p + 5")} altera o próprio ${c("x")}: $10+5$.`],
          answer: r`${c("15")}`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quanto vale ${c("17 / 5")} em C, com inteiros?`, r`Divisão inteira.`, [r`$17/5=3{,}4$, sem a parte decimal.`], r`${c("3")}`),
      ex(r`Quanto vale ${c("17 % 5")}?`, r`Resto.`, [r`$17=3\cdot5+2$.`], r`${c("2")}`),
      ex(r`Qual formato do printf imprime um ${c("double")} com duas casas?`, r`Precisão depois do ponto.`, [r`${c("%.2f")}.`], r`${c("%.2f")}`),
      ex(r`O que imprime ${c("for (int i = 1; i <= 3; i++) printf(\"%d\", i * i);")}?`, r`Quadrados de 1 a 3.`, [r`$1$, $4$, $9$ sem espaços.`], r`${c("149")}`),
      ex(r`Por que ${c("scanf(\"%d\", &x)")} usa ${c("&")}?`, r`O scanf precisa escrever na variável.`, [r`Passa o endereço de ${c("x")} para o scanf guardar o valor lá.`], r`Para passar o endereço de x`),
    ],
    [
      ex(r`O que imprime? ${code("c", r`
int s = 0;
for (int i = 0; i < 10; i += 3)
    s += i;
printf("%d", s);`)}`, r`Valores de i: 0, 3, 6, 9.`, [r`$0+3+6+9$.`], r`${c("18")}`),
      ex(r`O que imprime ${c("printf(\"%d\", 5 > 3 && 2 > 4);")}?`, r`Verdadeiro vira 1, falso 0.`, [r`${c("5 > 3")} é 1; ${c("2 > 4")} é 0; E lógico dá 0.`], r`${c("0")}`),
      ex(r`Quanto vale ${c("(double) 7 / 2")}?`, r`Conversão antes da divisão.`, [r`O 7 vira double: divisão real.`], r`${c("3.5")}`),
      ex(r`O que imprime? ${code("c", r`
int n = 4321, soma = 0;
while (n > 0) { soma += n % 10; n /= 10; }
printf("%d", soma);`)}`, r`Soma dos dígitos.`, [r`$1+2+3+4$.`], r`${c("10")}`),
      ex(r`Por que ${c("void dobra(int x) { x = 2 * x; }")} não altera a variável de quem chama?`, r`Passagem por valor.`, [r`A função recebe uma cópia; mudar a cópia não muda o original.`, r`Para alterar, use ponteiro: ${c("void dobra(int *x) { *x = 2 * *x; }")}.`], r`Porque C passa por valor; use um ponteiro`),
    ],
    [
      ex(r`O que imprime? ${code("c", r`
int v[5] = {3, 1, 4, 1, 5};
int *p = v + 2;
printf("%d %d", *p, *(p + 1));`)}`, r`${c("v + 2")} aponta para ${c("v[2]")}.`, [r`${c("*p")} é ${c("v[2]")} $=4$; ${c("*(p+1)")} é ${c("v[3]")} $=1$.`], r`${c("4 1")}`),
      ex(r`Escreva uma função que devolve o maior elemento de um vetor de ${c("int")}.`, r`Comece pelo primeiro e compare.`, [r`${code("c", r`
int maior(int v[], int n) {
    int m = v[0];
    for (int i = 1; i < n; i++)
        if (v[i] > m) m = v[i];
    return m;
}`)}`], r`Percorrer guardando o maior visto até agora`),
      ex(r`O que há de errado? ${code("c", r`
char a[10] = "oi", b[10] = "oi";
if (a == b) printf("iguais");`)}`, r`O que ${c("==")} compara em vetores?`, [r`${c("a == b")} compara os endereços, que são diferentes.`, r`O certo é ${c("strcmp(a, b) == 0")}.`], r`Compara endereços; use ${c("strcmp")}`),
      ex(r`Quantos bytes ${c("malloc(10 * sizeof(int))")} reserva, se ${c("int")} tem 4 bytes?`, r`Multiplique.`, [r`$10\cdot4$.`], r`$40$ bytes`),
      ex(r`O que imprime? ${code("c", r`
int x = 5;
switch (x) {
    case 5: printf("A");
    case 6: printf("B"); break;
    default: printf("C");
}`)}`, r`Faltou ${c("break")} no case 5.`, [r`Entra no case 5, imprime A e cai no 6, imprime B e sai.`], r`${c("AB")}`),
    ],
    [
      ex(r`O que imprime? ${code("c", r`
int f(int n) {
    if (n <= 1) return 1;
    return n * f(n - 1);
}
int main(void) { printf("%d", f(5)); }`)}`, r`Recursão: fatorial.`, [r`$5\cdot4\cdot3\cdot2\cdot1$.`], r`${c("120")}`),
      ex(r`Qual o problema deste código? ${code("c", r`
int *cria(void) {
    int x = 42;
    return &x;
}`)}`, r`Onde vive ${c("x")}?`, [r`${c("x")} é local: deixa de existir quando a função termina.`, r`O ponteiro devolvido aponta para memória inválida. Use ${c("malloc")} ou devolva o valor.`], r`Devolve o endereço de uma variável local que já não existe`),
      ex(r`Escreva o laço que inverte um vetor ${c("v")} de tamanho ${c("n")} no próprio lugar.`, r`Troque as pontas indo para o meio.`, [r`${code("c", r`
for (int i = 0; i < n / 2; i++) {
    int t = v[i];
    v[i] = v[n - 1 - i];
    v[n - 1 - i] = t;
}`)}`], r`Trocar ${c("v[i]")} com ${c("v[n-1-i]")} até a metade`),
      ex(r`Com ${c("Aluno *p = &turma[2];")}, como se escreve a nota do terceiro aluno de duas formas?`, r`${c("->")} e ${c("(*p).")}.`, [r`${c("p->nota")} ou ${c("(*p).nota")}; também ${c("turma[2].nota")}.`], r`${c("p->nota")} ou ${c("(*p).nota")}`),
      ex(r`Um programa faz ${c("malloc")} dentro de um laço de um milhão de voltas e nunca chama ${c("free")}. O que acontece?`, r`Memória não devolvida.`, [r`Cada volta reserva memória que nunca é liberada: vazamento de memória.`, r`O consumo cresce até o programa ficar lento ou o sistema negar memória.`], r`Vazamento de memória`),
    ],
  ],
  moreTopics: [],
};

export const linguagemPython: Lesson = {
  slug: "python",
  title: "Python",
  summary:
    "Tipos e operadores, listas, tuplas e dicionários, decisões e laços, funções, compreensões, arquivos e um começo de NumPy e Matplotlib.",
  goals: [
    "Usar variáveis, tipos e operadores do Python",
    "Manipular listas, fatias, tuplas e dicionários",
    "Escrever laços com for, range e while",
    "Definir funções e usar compreensões de lista",
    "Fazer contas com vetores no NumPy e gráficos no Matplotlib",
  ],
  sections: [
    {
      id: "basico",
      title: "Tipos, operadores e entrada",
      blocks: [
        {
          type: "text",
          text: r`Python não declara tipos: a variável ganha o tipo do valor. Os blocos são definidos pela **indentação** (4 espaços), não por chaves.`,
        },
        {
          type: "text",
          text: code("python", r`
nome = input("Seu nome: ")
idade = int(input("Idade: "))
altura = 1.75
print(f"{nome} tem {idade} anos e {altura:.2f} m")`),
        },
        {
          type: "list",
          items: [
            r`Tipos: ${c("int")}, ${c("float")}, ${c("str")}, ${c("bool")} (${c("True")}/${c("False")}), ${c("None")}.`,
            r`${c("/")} sempre dá real (${c("7 / 2")} é ${c("3.5")}); ${c("//")} é divisão inteira (${c("3")}); ${c("%")} é resto; ${c("**")} é potência (${c("2 ** 10")} é ${c("1024")}).`,
            r`Lógica em palavras: ${c("and")}, ${c("or")}, ${c("not")}. Comparações encadeadas valem: ${c("0 < x < 10")}.`,
            r`${c("input")} sempre devolve texto; converta com ${c("int()")} ou ${c("float()")}.`,
          ],
        },
      ],
    },
    {
      id: "colecoes",
      title: "Listas, tuplas e dicionários",
      blocks: [
        {
          type: "text",
          text: code("python", r`
notas = [7.0, 8.5, 6.0]
notas.append(9.5)          # [7.0, 8.5, 6.0, 9.5]
print(notas[0], notas[-1]) # 7.0 9.5
print(notas[1:3])          # [8.5, 6.0]
print(len(notas), sum(notas) / len(notas))

ponto = (3, 4)             # tupla: não muda
x, y = ponto               # desempacota

idades = {"ana": 20, "bia": 22}
idades["caio"] = 19
for nome, idade in idades.items():
    print(nome, idade)`),
        },
        {
          type: "list",
          items: [
            r`Fatias ${c("lista[início:fim:passo]")}: o fim não entra. ${c("lista[::-1]")} inverte.`,
            r`Listas mudam (mutáveis); tuplas e strings não.`,
            r`Dicionário liga chave a valor; ${c("d.get(k, padrão)")} evita erro se a chave não existir.`,
          ],
        },
        {
          type: "warning",
          text: r`${c("b = a")} não copia a lista: as duas variáveis apontam para a mesma. Para copiar, ${c("b = a.copy()")} ou ${c("b = a[:]")}.`,
        },
      ],
    },
    {
      id: "fluxo",
      title: "Decisões, laços e funções",
      blocks: [
        {
          type: "text",
          text: code("python", r`
def media(valores):
    """Média aritmética de uma lista."""
    return sum(valores) / len(valores)

for i in range(1, 6):      # 1, 2, 3, 4, 5
    if i % 2 == 0:
        print(i, "par")
    elif i == 5:
        print(i, "último")
    else:
        print(i, "ímpar")

quadrados = [k ** 2 for k in range(5)]        # [0, 1, 4, 9, 16]
pares = [k for k in range(10) if k % 2 == 0]  # [0, 2, 4, 6, 8]`),
        },
        {
          type: "list",
          items: [
            r`${c("range(n)")} vai de ${c("0")} a ${c("n-1")}; ${c("range(a, b, p)")} vai de ${c("a")} até antes de ${c("b")}, de ${c("p")} em ${c("p")}.`,
            r`${c("enumerate(lista)")} dá índice e valor; ${c("zip(a, b)")} percorre duas listas juntas.`,
            r`Funções podem ter valores padrão: ${c("def f(x, n=2):")}, e devolver várias coisas: ${c("return a, b")}.`,
          ],
        },
      ],
    },
    {
      id: "numpy",
      title: "NumPy e Matplotlib",
      blocks: [
        {
          type: "text",
          text: code("python", r`
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 2 * np.pi, 100)   # 100 pontos
y = np.sin(x)                         # conta em todos de uma vez

A = np.array([[2, 1], [1, 3]])
b = np.array([3, 5])
sol = np.linalg.solve(A, b)           # resolve A x = b

plt.plot(x, y)
plt.xlabel("x"); plt.ylabel("sen x")
plt.show()`),
        },
        {
          type: "text",
          text: r`No NumPy, ${c("*")} entre arrays multiplica **elemento a elemento**; o produto de matrizes é ${c("A @ B")}. Operações vetorizadas são muito mais rápidas que laços em Python puro.`,
        },
        {
          type: "example",
          statement: r`O que imprime? ${code("python", r`
v = [1, 2, 3, 4, 5, 6]
print(v[1:5:2], v[-2:])`)}`,
          steps: [r`${c("v[1:5:2]")}: índices 1 e 3, valores 2 e 4.`, r`${c("v[-2:]")}: os dois últimos.`],
          answer: r`${c("[2, 4] [5, 6]")}`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quanto vale ${c("7 // 2")} em Python?`, r`Divisão inteira.`, [r`Parte inteira de $3{,}5$.`], r`${c("3")}`),
      ex(r`Quanto vale ${c("2 ** 5")}?`, r`Potência.`, [r`$2^5$.`], r`${c("32")}`),
      ex(r`O que ${c("range(3)")} produz?`, r`Começa em 0.`, [r`0, 1 e 2.`], r`${c("0, 1, 2")}`),
      ex(r`Qual o último elemento de ${c("[4, 8, 15]")} com índice negativo?`, r`${c("-1")}.`, [r`${c("lista[-1]")}.`], r`${c("15")}`),
      ex(r`Qual o tipo de ${c("input()")}?`, r`Sempre texto.`, [r`Devolve ${c("str")}.`], r`${c("str")}`),
    ],
    [
      ex(r`O que imprime ${c("print([k * 2 for k in range(4)])")}?`, r`Dobra 0 a 3.`, [r`0, 2, 4, 6.`], r`${c("[0, 2, 4, 6]")}`),
      ex(r`O que imprime ${c("print(\"engenharia\"[::-1][:3])")}?`, r`Inverte e pega 3.`, [r`Invertido: "airahnegne"; os 3 primeiros.`], r`${c("air")}`),
      ex(r`O que imprime? ${code("python", r`
a = [1, 2]
b = a
b.append(3)
print(a)`)}`, r`${c("b = a")} copia?`, [r`Não: as duas apontam para a mesma lista.`], r`${c("[1, 2, 3]")}`),
      ex(r`Escreva uma função que devolve quantas vogais tem uma palavra.`, r`Percorra e teste ${c("in")}.`, [r`${code("python", r`
def vogais(p):
    return sum(1 for ch in p.lower() if ch in "aeiou")`)}`], r`Contar os caracteres que estão em "aeiou"`),
      ex(r`O que imprime ${c("print({\"a\": 1, \"b\": 2}.get(\"c\", 0))")}?`, r`Chave ausente com padrão.`, [r`"c" não existe: devolve o padrão.`], r`${c("0")}`),
    ],
    [
      ex(r`O que imprime? ${code("python", r`
total = 0
for i in range(1, 11):
    if i % 3 == 0:
        continue
    total += i
print(total)`)}`, r`Pula 3, 6 e 9.`, [r`$55-(3+6+9)$.`], r`${c("37")}`),
      ex(r`O que imprime? ${code("python", r`
import numpy as np
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])
print(a * b, a @ b)`)}`, r`Elemento a elemento e produto escalar.`, [r`${c("a * b")}: 4, 10, 18. ${c("a @ b")}: $4+10+18$.`], r`${c("[ 4 10 18] 32")}`),
      ex(r`Escreva com compreensão a lista dos quadrados dos ímpares de 1 a 9.`, r`Filtro com ${c("if")}.`, [r`${c("[k ** 2 for k in range(1, 10) if k % 2 == 1]")}.`], r`${c("[1, 9, 25, 49, 81]")}`),
      ex(r`Conte as palavras de uma frase com um dicionário.`, r`${c("split")} e ${c("get")}.`, [r`${code("python", r`
cont = {}
for p in frase.split():
    cont[p] = cont.get(p, 0) + 1`)}`], r`Somar 1 em ${c("cont[p]")} para cada palavra`),
      ex(r`Resolva com NumPy: $2x+y=3$ e $x+3y=5$.`, r`${c("np.linalg.solve")}.`, [r`$A=\begin{bmatrix}2&1\\1&3\end{bmatrix}$, $b=(3,5)$.`, r`Pela regra de Cramer: $\det A=5$; $x=\frac{9-5}{5}$, $y=\frac{10-3}{5}$.`], r`$x=0{,}8$ e $y=1{,}4$`),
    ],
    [
      ex(r`O que imprime? ${code("python", r`
def f(x, lista=[]):
    lista.append(x)
    return lista
f(1)
print(f(2))`)}`, r`O padrão é criado uma vez só.`, [r`A lista padrão é a mesma em todas as chamadas.`], r`${c("[1, 2]")} (por isso se usa ${c("lista=None")})`),
      ex(r`Escreva uma função recursiva para o n-ésimo número de Fibonacci e diga por que ela é lenta.`, r`${c("fib(n-1) + fib(n-2)")}.`, [r`${code("python", r`
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)`)}`, r`Recalcula os mesmos valores muitas vezes: custo exponencial. Guardar resultados (memoização) ou usar laço resolve.`], r`Fica exponencial por recalcular subproblemas`),
      ex(r`Calcule a integral de $\sin x$ de $0$ a $\pi$ pelos trapézios com NumPy, usando ${c("x = np.linspace(0, np.pi, 1001)")}.`, r`${c("np.trapezoid(y, x)")} (no NumPy antigo, ${c("np.trapz")}).`, [r`${c("np.trapezoid(np.sin(x), x)")}.`, r`O valor exato é $2$; com 1000 intervalos, o erro é da ordem de $10^{-6}$.`], r`$\approx2{,}0000$`),
      ex(r`O que imprime ${c("print(sorted([\"bb\", \"a\", \"ccc\"], key=len, reverse=True))")}?`, r`Ordena por tamanho, decrescente.`, [r`Tamanhos 3, 2, 1.`], r`${c("['ccc', 'bb', 'a']")}`),
      ex(r`Por que ${c("0.1 + 0.2 == 0.3")} dá ${c("False")} em Python, e como comparar?`, r`Ponto flutuante.`, [r`$0{,}1$ não tem representação binária exata; a soma dá ${c("0.30000000000000004")}.`, r`Compare com tolerância: ${c("abs(a - b) < 1e-9")} ou ${c("math.isclose(a, b)")}.`], r`Erro de arredondamento; use tolerância`),
    ],
  ],
  moreTopics: [],
};
