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
      id: "visao-geral-c",
      title: "Como um programa em C funciona?",
      blocks: [
        {
          type: "text",
          text: r`C é uma linguagem **compilada** e próxima do hardware: antes de rodar seu código, um programa chamado compilador (como o ${c("gcc")}) traduz todas as instruções de uma vez para código de máquina. É por isso que C é tão rápida — e também por isso que ela exige que você diga o tipo de cada variável e cuide da memória com precisão.`,
        },
        {
          type: "intuition",
          title: "A receita traduzida antes de ir para a cozinha",
          text: r`Imagine que você escreveu uma receita em português, mas o cozinheiro só entende comandos em código binário. Compilar é traduzir a receita inteira antes de começar: se faltar um ingrediente ou houver um erro de sintaxe, o tradutor avisa na hora, antes mesmo de você ligar o fogão.`,
        },
        {
          type: "recipe",
          title: "Do arquivo .c ao programa rodando",
          steps: [
            r`**Escrever o código:** salve suas instruções em um arquivo de texto, como ${c("prog.c")}.`,
            r`**Compilar:** rode ${c("gcc -Wall prog.c -o prog")} no terminal (a opção ${c("-Wall")} pede ao compilador para mostrar avisos úteis de bugs comuns).`,
            r`**Executar:** rode ${c("./prog")} no Linux/macOS (ou ${c("prog.exe")} no Windows).`,
          ],
        },
      ],
    },
    {
      id: "basico",
      title: "Primeiro programa, tipos e operadores",
      blocks: [
        {
          type: "text",
          text: r`Todo programa em C começa a executar na função ${c("main")}. Para usar comandos prontos de entrada e saída (como ${c("printf")} e ${c("scanf")}), você importa a biblioteca padrão com ${c("#include <stdio.h>")}. Cada instrução termina com ponto e vírgula (${c(";")}), e blocos de código ficam entre chaves (${c("{ }")}).`,
        },
        {
          type: "text",
          text: code("c", r`
#include <stdio.h>

int main(void) {
    int idade = 20;
    double altura = 1.75;
    printf("Tenho %d anos e %.2f m\n", idade, altura);
    return 0; /* indica ao sistema que terminou sem erro */
}`),
        },
        {
          type: "text",
          text: r`Como C reserva o espaço exato de cada dado na memória, você precisa declarar o **tipo** da variável antes de usá-la e usar o marcador certo na hora de imprimir ou ler:`,
        },
        {
          type: "list",
          items: [
            r`${c("int")}: números inteiros (ex.: ${c("-5")}, ${c("42")}). Marcador: ${c("%d")}.`,
            r`${c("float")} e ${c("double")}: números reais com vírgula (ex.: ${c("1.75")}). Prefira ${c("double")} pela maior precisão. No ${c("printf")}, ambos usam ${c("%f")} (ou ${c("%.2f")} para 2 casas); no ${c("scanf")}, ${c("double")} exige ${c("%lf")}.`,
            r`${c("char")}: um único caractere entre aspas simples, como ${c("'A'")}. Marcador: ${c("%c")} (e ${c("%s")} para textos/strings).`,
            r`**Leitura com ${c("scanf")}:** escrevemos ${c('scanf("%d", &x);')}. O ${c("&")} significa *"endereço de x"* — sem ele, o ${c("scanf")} não sabe onde guardar o valor digitado.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que 7 / 2 dá 3 em C?",
          text: r`Em C, o operador ${c("/")} olha para os tipos dos dois lados da conta. Se os dois números forem inteiros (${c("int")}), ele faz **divisão inteira** e descarta tudo depois da vírgula: ${c("7 / 2")} vale ${c("3")}, e o resto vem com ${c("7 % 2")} (que dá ${c("1")}). Basta transformar pelo menos um dos lados em real — escrevendo ${c("7.0 / 2")} ou ${c("(double) 7 / 2")} — para obter ${c("3.5")}.`,
        },
        {
          type: "list",
          items: [
            r`**Comparações:** ${c("==")} (igual), ${c("!=")} (diferente), ${c("<")}, ${c("<=")}, ${c(">")}, ${c(">=")}.`,
            r`**Lógica:** ${c("&&")} (E), ${c("||")} (OU), ${c("!")} (NÃO). Em C não existe booleano nativo no estilo clássico: ${c("0")} é **falso** e qualquer outro número é **verdadeiro**.`,
            r`**Atalhos úteis:** ${c("x++")} soma 1 em ${c("x")}; ${c("x += 3")} equivale a ${c("x = x + 3")} (o mesmo vale para ${c("-=")}, ${c("*=")}, ${c("/=")}).`,
          ],
        },
        {
          type: "compare",
          title: "Atribuição vs. Comparação (e outros perigos)",
          left: {
            label: "Certo",
            tone: "good",
            items: [
              r`${c("if (x == 5)")}: compara se ${c("x")} vale 5.`,
              r`${c("if (0 < x && x < 10)")}: testa as duas condições ligadas por ${c("&&")}.`,
              r`${c('scanf("%d", &x);')}: passa o endereço de ${c("x")}.`,
            ],
          },
          right: {
            label: "Armadilha clássica",
            tone: "bad",
            items: [
              r`${c("if (x = 5)")}: **grava** 5 dentro de ${c("x")} e entra no ${c("if")} sempre (porque 5 é diferente de 0)!`,
              r`${c("if (0 < x < 10)")}: em C isso vira ${c("(0 < x) < 10")}, que compara ${c("0")} ou ${c("1")} com ${c("10")} — sempre verdadeiro!`,
              r`${c('scanf("%d", x);')}: esquecer o ${c("&")} faz o programa tentar escrever em um endereço inválido.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Divisão inteira, conversão e resto",
          open: true,
          statement: r`Qual é a saída do trecho abaixo? ${code("c", r`
int a = 7, b = 2;
double x = a / b;
double y = (double) a / b;
printf("%.1f %.1f %d\n", x, y, a % b);`)}`,
          understand: r`Queremos descobrir o valor guardado em ${c("x")}, em ${c("y")} e o resultado de ${c("a % b")}. O ponto-chave é notar em que momento a conversão para ${c("double")} acontece.`,
          steps: [
            r`**Linha 2 (${c("double x = a / b;")}):** antes de guardar em ${c("x")}, o C calcula ${c("a / b")}. Como ${c("a")} e ${c("b")} são ambos ${c("int")}, acontece divisão inteira: ${c("7 / 2")} dá ${c("3")}. Só depois esse ${c("3")} vira ${c("3.0")} para caber em ${c("x")}.`,
            r`**Linha 3 (${c("double y = (double) a / b;")}):** o *cast* ${c("(double)")} se aplica primeiro a ${c("a")}, transformando-o em ${c("7.0")}. Agora temos ${c("7.0 / 2")}, divisão real, que dá ${c("3.5")}.`,
            r`**Linha 4 (${c("a % b")}):** o operador ${c("%")} calcula o resto da divisão inteira de $7$ por $2$. Como $7 = 3 \cdot 2 + 1$, o resto é ${c("1")}.`,
          ],
          answer: r`${c("3.0 3.5 1")}`,
          pitfalls: [
            r`Escrever ${c("(double) (a / b)")} não resolve! Os parênteses forçam ${c("a / b")} a ser calculado primeiro como inteiro (${c("3")}), e só depois convertem para ${c("3.0")}.`,
          ],
          takeaway: r`Se precisar de resultado com vírgula a partir de dois ${c("int")}, converta pelo menos um operando **antes** da divisão: ${c("(double) a / b")}.`,
        },
        {
          type: "checkpoint",
          question: r`Se ${c("int x = 0;")}, o que acontece ao executar ${c('if (x = 3) printf("Oi");')}?`,
          options: [
            {
              label: r`Não imprime nada, porque x vale 0`,
              feedback: r`Olhe com calma para o operador dentro do parêntese: há apenas um ${c("=")}, não dois (${c("==")}).`,
            },
            {
              label: r`Atribui 3 a x e imprime "Oi"`,
              correct: true,
              feedback: r`Exato! Um único ${c("=")} é atribuição: ${c("x")} passa a valer ${c("3")}, e o valor da expressão é ${c("3")}. Como em C qualquer valor diferente de zero é verdadeiro, o ${c("printf")} é executado.`,
            },
            {
              label: r`Dá erro de compilação porque = não pode ir no if`,
              feedback: r`Infelizmente C aceita atribuições dentro de ${c("if")} sem dar erro (no máximo um aviso com ${c("-Wall")}). Por isso esse bug engana tanta gente.`,
            },
          ],
        },
      ],
    },
    {
      id: "controle",
      title: "Decisões e laços",
      blocks: [
        {
          type: "text",
          text: r`Programas reais raramente executam de cima a baixo em linha reta: eles precisam escolher caminhos conforme os dados (${c("if / else")} e ${c("switch")}) e repetir ações até atingir um objetivo (${c("for")}, ${c("while")} e ${c("do-while")}).`,
        },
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
    printf("%d ", i);        /* imprime: 0 1 2 3 4 */
}

while (n > 0) {
    soma += n % 10;          /* pega o último dígito */
    n /= 10;                 /* remove o último dígito */
}`),
        },
        {
          type: "recipe",
          title: "Qual estrutura de repetição escolher?",
          steps: [
            r`**${c("for (início; condição; passo)")}:** use quando você sabe a contagem ou o intervalo (ex.: percorrer de ${c("0")} até ${c("n - 1")}). O ${c("início")} roda uma única vez; antes de cada volta testa-se a ${c("condição")}; ao fim de cada volta executa-se o ${c("passo")}.`,
            r`**${c("while (condição)")}:** use quando o número de voltas depende de algo que muda dentro do laço (ex.: dividir ${c("n")} por ${c("10")} até zerar, ou ler entradas até o usuário digitar ${c("-1")}).`,
            r`**${c("do { ... } while (condição);")}:** igual ao ${c("while")}, mas testa a condição só no final — garante que o bloco rode **pelo menos uma vez** (muito útil para validar entrada ou exibir menus).`,
          ],
        },
        {
          type: "compare",
          title: "Alterando o fluxo dentro do laço: break vs. continue",
          left: {
            label: "break (encerra tudo)",
            tone: "neutral",
            items: [
              r`Interrompe o laço **imediatamente** e continua o programa depois das chaves.`,
              r`Útil quando você já encontrou o que procurava numa busca.`,
            ],
          },
          right: {
            label: "continue (pula esta volta)",
            tone: "neutral",
            items: [
              r`Abandona apenas a **iteração atual** e salta para o teste da próxima volta (no ${c("for")}, executa o ${c("passo")} antes).`,
              r`Útil para ignorar casos especiais, como números negativos ou pares.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`No ${c("switch (x)")}, cada ${c("case")} precisa terminar com ${c("break;")}. Se você esquecer o ${c("break")}, o programa entra no caso certo e **continua executando todos os casos de baixo** ("efeito cascata") até achar um ${c("break")} ou o fim do bloco.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Rastreando um laço while passo a passo",
          open: true,
          statement: r`Faça o teste de mesa e diga o que o trecho abaixo imprime: ${code("c", r`
int n = 427, soma = 0;
while (n > 0) {
    soma += n % 10;
    n /= 10;
}
printf("%d\n", soma);`)}`,
          understand: r`Em cada volta do ${c("while")}, ${c("n % 10")} extrai o algarismo das unidades de ${c("n")}, e a divisão inteira ${c("n /= 10")} descarta esse algarismo. Vamos acompanhar ${c("n")} e ${c("soma")} volta por volta.`,
          steps: [
            r`**Início:** ${c("n = 427")}, ${c("soma = 0")}. Como ${c("427 > 0")}, entra na 1ª volta.`,
            r`**Volta 1:** ${c("427 % 10")} vale ${c("7")}, então ${c("soma = 0 + 7 = 7")}. Depois ${c("427 / 10")} (inteira) dá ${c("n = 42")}.`,
            r`**Volta 2:** ${c("42 > 0")} é verdadeiro. ${c("42 % 10")} vale ${c("2")}, então ${c("soma = 7 + 2 = 9")}. Depois ${c("42 / 10")} dá ${c("n = 4")}.`,
            r`**Volta 3:** ${c("4 > 0")} é verdadeiro. ${c("4 % 10")} vale ${c("4")}, então ${c("soma = 9 + 4 = 13")}. Depois ${c("4 / 10")} dá ${c("n = 0")}.`,
            r`**Parada:** testa ${c("n > 0")} com ${c("n = 0")} — falso! O laço termina e o ${c("printf")} imprime ${c("soma")}.`,
          ],
          answer: r`${c("13")}`,
          takeaway: r`Combinar ${c("% 10")} com ${c("/= 10")} é o padrão clássico em C para visitar um número inteiro dígito por dígito.`,
        },
        {
          type: "checkpoint",
          question: r`Quantas vezes a palavra "Oi" é impressa por ${c('for (int i = 0; i < 4; i++) printf("Oi");')}?`,
          options: [
            {
              label: r`3 vezes`,
              feedback: r`Conte os valores de ${c("i")} que satisfazem ${c("i < 4")}: ${c("0, 1, 2, 3")}. São 4 números, não 3.`,
            },
            {
              label: r`4 vezes`,
              correct: true,
              feedback: r`Perfeito! Começando em ${c("0")} e indo enquanto ${c("i < 4")}, ${c("i")} assume os valores ${c("0, 1, 2, 3")} — exatamente 4 voltas (esse é o padrão para percorrer um vetor de tamanho 4!).`,
            },
            {
              label: r`5 vezes`,
              feedback: r`Quando ${c("i")} chega a ${c("4")}, a condição ${c("4 < 4")} dá falso e o laço para sem imprimir a 5ª vez.`,
            },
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
          text: r`Em vez de colocar todo o código dentro de ${c("main")}, dividimos tarefas em **funções** reutilizáveis. E, quando precisamos guardar vários valores do mesmo tipo em sequência (como as notas de uma turma), usamos um **vetor** — uma fila contígua de variáveis na memória.`,
        },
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
    printf("%.2f\n", media(notas, 4));   /* imprime 7.75 */
    return 0;
}`),
        },
        {
          type: "intuition",
          title: "Por que a função recebe 'n' separado e consegue alterar o vetor?",
          text: r`Quando você passa uma variável comum (${c("int x")}) para uma função, o C tira uma **cópia (passagem por valor)**: alterar o parâmetro dentro da função não afeta quem chamou. Já com vetores, copiar milhões de números seria lento; por isso, ao escrever ${c("media(notas, 4)")}, o C passa apenas o **endereço de onde o vetor começa**. Como a função só recebe o ponto de partida (e não o tamanho), passamos ${c("n = 4")} junto — e qualquer escrita em ${c("v[i]")} muda o vetor original!`,
        },
        {
          type: "text",
          text: r`E textos (**strings**) em C? C não tem um tipo ${c("string")} próprio: uma string é apenas um vetor de ${c("char")} terminado pelo caractere especial ${c("'\\0'")} (nulo), que avisa onde o texto acaba. Por exemplo, ${c('char nome[20] = "Ana";')} guarda ${c("'A'")}, ${c("'n'")}, ${c("'a'")}, ${c("'\\0'")} nas 4 primeiras posições.`,
        },
        {
          type: "list",
          items: [
            r`**Índices de 0 a ${c("n - 1")}:** um vetor ${c("double notas[4]")} tem posições ${c("notas[0]")}, ${c("notas[1]")}, ${c("notas[2]")} e ${c("notas[3]")}. Acessar ${c("notas[4]")} não dá erro de compilação, mas lê ou corrompe memória vizinha!`,
            r`**Funções de ${c("<string.h>")}:** ${c("strlen(s)")} devolve o tamanho (sem contar o ${c("'\\0'")}); ${c("strcpy(dest, orig)")} copia texto; ${c("strcmp(a, b)")} compara textos (devolve ${c("0")} se forem iguais); ${c("strcat(a, b)")} junta ${c("b")} ao fim de ${c("a")}.`,
          ],
        },
        {
          type: "compare",
          title: "Trabalhando com strings em C",
          left: {
            label: "Jeito certo",
            tone: "good",
            items: [
              r`Comparar conteúdo: ${c("if (strcmp(a, b) == 0)")}.`,
              r`Copiar conteúdo: ${c("strcpy(destino, origem)")}.`,
              r`Reservar espaço para ${c("N")} letras + ${c("'\\0'")}: ${c("char s[N + 1];")}.`,
            ],
          },
          right: {
            label: "Erro clássico",
            tone: "bad",
            items: [
              r`${c("if (a == b)")}: compara os **endereços** na memória, que serão diferentes mesmo com textos iguais!`,
              r`${c("destino = origem;")}: vetores não podem ser copiados com ${c("=")}.`,
              r`Esquecer espaço para o ${c("'\\0'")}: ${c('char s[3] = "Ana";')} não deixa lugar para o terminador.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Encontrando o maior elemento de um vetor",
          open: true,
          statement: r`Escreva e rastreie uma função ${c("maior(int v[], int n)")} que devolve o maior valor de um vetor não vazio, e teste-a em ${c("v = {3, 9, 4, 12, 5}")}.`,
          understand: r`Não podemos inicializar o recorde com ${c("0")}, porque o vetor pode ter apenas números negativos (ex.: ${c("{-8, -3, -10}")}). O jeito seguro é começar assumindo que o primeiro elemento ${c("v[0]")} é o maior e compará-lo com todos os seguintes.`,
          steps: [
            r`**Escreva a função** percorrendo de ${c("i = 1")} até ${c("n - 1")}: ${code("c", r`
int maior(int v[], int n) {
    int m = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] > m)
            m = v[i];
    }
    return m;
}`)}`,
            r`**Rastreie com ${c("v = {3, 9, 4, 12, 5}")}, ${c("n = 5")}:** começamos com ${c("m = v[0] = 3")}.`,
            r`**${c("i = 1")}:** ${c("v[1] = 9 > 3")} (verdadeiro) $\to$ ${c("m = 9")}.`,
            r`**${c("i = 2")}:** ${c("v[2] = 4 > 9")} (falso) $\to$ ${c("m")} segue ${c("9")}.`,
            r`**${c("i = 3")}:** ${c("v[3] = 12 > 9")} (verdadeiro) $\to$ ${c("m = 12")}.`,
            r`**${c("i = 4")}:** ${c("v[4] = 5 > 12")} (falso) $\to$ sai do laço e devolve ${c("12")}.`,
          ],
          answer: r`${c("12")}`,
          pitfalls: [
            r`Inicializar ${c("m = 0")}: se todos os valores do vetor forem negativos, a função devolverá ${c("0")} por engano.`,
            r`Escrever ${c("i <= n")} no ${c("for")}: quando ${c("i == n")}, você lê ${c("v[n]")}, fora do vetor.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual condição verifica corretamente se duas strings ${c("a")} e ${c("b")} têm o mesmo texto em C?`,
          options: [
            {
              label: r`${c("a == b")}`,
              feedback: r`Em C, o nome de um vetor representa seu endereço inicial. Logo ${c("a == b")} compara endereços na memória, e quase sempre dá falso mesmo para palavras idênticas.`,
            },
            {
              label: r`${c("strcmp(a, b) == 0")}`,
              correct: true,
              feedback: r`Isso mesmo! ${c("strcmp")} compara letra por letra e devolve ${c("0")} quando as duas strings são idênticas (negativo se ${c("a")} vem antes no alfabeto, positivo se vem depois).`,
            },
            {
              label: r`${c("strcmp(a, b) == 1")}`,
              feedback: r`Cuidado com a convenção de ${c("strcmp")}: ela devolve **0** para igualdade (diferença zero entre os textos), não 1.`,
            },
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
          text: r`Até aqui, funções recebiam cópias de variáveis comuns e vetores tinham tamanho fixo na compilação. **Ponteiros** resolvem as duas limitações ao manipular endereços de memória diretamente. Junto com ${c("struct")} (para agrupar dados relacionados) e ${c("malloc")}/${c("free")} (para pedir memória sob demanda), eles formam o coração da linguagem C.`,
        },
        {
          type: "intuition",
          title: "Endereço vs. conteúdo (a analogia da casa e do papelzinho)",
          text: r`Pense em uma variável ${c("int x = 10;")} como uma casa no endereço ${c("1004")} com o número ${c("10")} guardado na sala. Um ponteiro ${c("int *p = &x;")} é um papelzinho onde você anotou o endereço ${c("1004")}. O operador ${c("&")} pergunta *"qual é o endereço da casa?"*; já o operador ${c("*")} em ${c("*p")} diz *"vá até o endereço anotado em ${c("p")} e mexa no que está dentro da casa"*.`,
        },
        {
          type: "text",
          text: code("c", r`
#include <stdlib.h>

void troca(int *a, int *b) {
    int t = *a;   /* guarda o valor apontado por a */
    *a = *b;      /* escreve o valor de b dentro da casa de a */
    *b = t;       /* escreve t dentro da casa de b */
}
/* chamada na main: troca(&x, &y); */

typedef struct {
    char nome[30];
    double nota;
} Aluno;

Aluno *turma = malloc(n * sizeof(Aluno));
if (turma != NULL) {
    turma[0].nota = 8.0;
    free(turma);  /* devolve a memória quando não precisar mais */
}`),
        },
        {
          type: "list",
          items: [
            r`**${c("struct")}:** agrupa campos de tipos diferentes em um só tipo (como ${c("Aluno")}). Com uma variável direta (${c("Aluno a;")}), acessamos com ponto: ${c("a.nota")}. Com um ponteiro (${c("Aluno *p = &a;")}), usamos seta: ${c("p->nota")}, que é atalho para ${c("(*p).nota")}.`,
            r`**Alocação dinâmica (${c("<stdlib.h>")}):** ${c("malloc(bytes)")} reserva memória em tempo de execução e devolve o endereço inicial (ou ${c("NULL")} se faltar memória). Tudo que você alocar com ${c("malloc")} deve ser devolvido com ${c("free")}.`,
            r`**Aritmética de ponteiros:** somar ${c("1")} a um ponteiro ${c("int *p")} faz ele avançar ${c("sizeof(int)")} bytes (para o próximo inteiro). Por isso ${c("v[i]")} é exatamente a mesma coisa que ${c("*(v + i)")}.`,
          ],
        },
        {
          type: "compare",
          title: "Ponteiros e memória: boas práticas vs. erros fatais",
          left: {
            label: "Seguro",
            tone: "good",
            items: [
              r`Passar endereços quando a função precisa alterar variáveis: ${c("troca(&x, &y)")}.`,
              r`Multiplicar por ${c("sizeof")}: ${c("malloc(n * sizeof(Aluno))")}.`,
              r`Chamar ${c("free(turma)")} uma única vez quando terminar de usar.`,
            ],
          },
          right: {
            label: "Bug de memória",
            tone: "bad",
            items: [
              r`Devolver endereço de variável local (${c("int x; return &x;")}): ${c("x")} morre ao fim da função.`,
              r`Fazer ${c("malloc")} em laço sem ${c("free")}: **vazamento de memória** (a RAM vai acabando).`,
              r`Desreferenciar ponteiro não inicializado ou ${c("NULL")}: fecha o programa (*segmentation fault*).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Alterando uma variável através de um ponteiro",
          open: true,
          statement: r`O que imprime o código abaixo? ${code("c", r`
int x = 10;
int *p = &x;
*p = *p + 5;
printf("%d\n", x);`)}`,
          understand: r`A variável ${c("x")} nunca aparece à esquerda do ${c("=")} depois da primeira linha, mas ${c("p")} guarda o endereço de ${c("x")}. Precisamos ver o que ${c("*p = *p + 5")} faz na memória.`,
          steps: [
            r`**Linha 1:** cria ${c("x")} na memória valendo ${c("10")}.`,
            r`**Linha 2:** ${c("p")} recebe ${c("&x")} (o endereço de ${c("x")}). Dizemos que ${c("p")} aponta para ${c("x")}.`,
            r`**Linha 3:** do lado direito, ${c("*p")} lê o valor guardado no endereço apontado por ${c("p")} — ou seja, lê ${c("10")}. Soma ${c("5")}, obtendo ${c("15")}. Do lado esquerdo, ${c("*p = ...")} grava ${c("15")} no endereço apontado por ${c("p")} — modificando o próprio ${c("x")}.`,
            r`**Linha 4:** imprime o novo valor de ${c("x")}.`,
          ],
          answer: r`${c("15")}`,
          takeaway: r`Modificar ${c("*p")} altera diretamente a variável para a qual ${c("p")} aponta — é exatamente esse mecanismo que permite a função ${c("troca(&x, &y)")} funcionar.`,
        },
        {
          type: "checkpoint",
          question: r`Se ${c("Aluno *p = &turma[2];")}, como você lê o campo ${c("nota")} desse terceiro aluno usando ${c("p")}?`,
          options: [
            {
              label: r`${c("p.nota")}`,
              feedback: r`O operador ponto (${c(".")}) só funciona quando você tem a ${c("struct")} diretamente (como ${c("turma[2].nota")}). Como ${c("p")} é um **ponteiro**, é preciso desreferenciar antes ou usar a seta.`,
            },
            {
              label: r`${c("p->nota")} (ou ${c("(*p).nota")})`,
              correct: true,
              feedback: r`Exato! A seta ${c("p->nota")} é a forma limpa e idiomática em C para acessar um campo através de um ponteiro para ${c("struct")}.`,
            },
            {
              label: r`${c("*p.nota")}`,
              feedback: r`Cuidado com a precedência! O ponto ${c(".")} tem prioridade sobre o ${c("*")}, então ${c("*p.nota")} é lido como ${c("*(p.nota)")}, que não compila.`,
            },
          ],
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
      id: "visao-geral-python",
      title: "Por que Python é tão diferente de C?",
      blocks: [
        {
          type: "text",
          text: r`Enquanto C pede que você declare tipos, feche chaves e gerencie memória manualmente para ganhar velocidade máxima, Python foi projetado para **clareza e produtividade**. Você escreve algoritmos com muito menos código, sem ponto e vírgula, e o próprio interpretador gerencia os tipos e a memória para você.`,
        },
        {
          type: "compare",
          title: "C vs. Python num piscar de olhos",
          left: {
            label: "Em C",
            tone: "neutral",
            items: [
              r`Você declara o tipo antes (${c("int x = 5;")}) e ele não muda.`,
              r`Blocos são marcados por chaves ${c("{ }")} e instruções terminam com ${c(";")}.`,
              r`${c("7 / 2")} dá ${c("3")} (divisão inteira).`,
            ],
          },
          right: {
            label: "Em Python",
            tone: "neutral",
            items: [
              r`Tipagem dinâmica (${c("x = 5")}): a variável assume o tipo do valor.`,
              r`Blocos são definidos pela **indentação** (4 espaços à direita após ${c(":")}).`,
              r`${c("7 / 2")} dá ${c("3.5")}; divisão inteira tem operador próprio (${c("7 // 2")} dá ${c("3")}).`,
            ],
          },
        },
      ],
    },
    {
      id: "basico",
      title: "Tipos, operadores e entrada",
      blocks: [
        {
          type: "text",
          text: r`Em Python, criar uma variável é apenas dar um nome a um valor usando ${c("=")}. Para interagir com quem usa o programa, usamos ${c("input()")} para ler do teclado e ${c("print()")} para mostrar na tela — especialmente com **f-strings** (${c('f"..."')}), que permitem misturar texto e variáveis entre chaves.`,
        },
        {
          type: "text",
          text: code("python", r`
nome = input("Seu nome: ")
idade = int(input("Idade: "))     # converte o texto digitado em int
altura = 1.75
print(f"{nome} tem {idade} anos e {altura:.2f} m")`),
        },
        {
          type: "list",
          items: [
            r`**Tipos principais:** ${c("int")} (inteiro), ${c("float")} (real), ${c("str")} (texto), ${c("bool")} (${c("True")} ou ${c("False")}, sempre com inicial maiúscula) e ${c("None")} (ausência de valor).`,
            r`**Aritmética:** ${c("/")} **sempre** devolve ${c("float")} (${c("7 / 2")} é ${c("3.5")}); ${c("//")} faz divisão inteira (${c("7 // 2")} é ${c("3")}); ${c("%")} dá o resto; ${c("**")} calcula potência (${c("2 ** 10")} é ${c("1024")}).`,
            r`**Lógica em palavras:** ${c("and")}, ${c("or")}, ${c("not")}. E diferente de C, comparações encadeadas funcionam como na matemática: ${c("0 < x < 10")} testa se ${c("x")} está entre 0 e 10.`,
          ],
        },
        {
          type: "warning",
          text: r`${c("input()")} **sempre** devolve texto (${c("str")}), mesmo que a pessoa digite um número! Se você não converter com ${c("int()")} ou ${c("float()")}, tentar somar ${c('"2" + "3"')} junta os textos e dá ${c('"23"')} em vez de ${c("5")}.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Operadores numéricos e conversão de entrada",
          open: true,
          statement: r`O que imprime este código se o usuário digitar ${c("7")} e depois ${c("2")}? ${code("python", r`
a_txt = input()
b_txt = input()
a, b = int(a_txt), int(b_txt)
print(a_txt + b_txt, a / b, a // b, a ** b)`)}`,
          understand: r`As duas primeiras variáveis guardam **strings** (${c('"7"')} e ${c('"2"')}), enquanto ${c("a")} e ${c("b")} guardam **inteiros** (${c("7")} e ${c("2")}). Vamos avaliar cada uma das quatro expressões do ${c("print")}.`,
          steps: [
            r`**${c("a_txt + b_txt")}:** como são duas strings, ${c("+")} **concatena** os textos: ${c('"7" + "2"')} vira ${c('"72"')}.`,
            r`**${c("a / b")}:** divisão comum em Python sempre retorna número real (${c("float")}): $7 / 2 = $ ${c("3.5")}.`,
            r`**${c("a // b")}:** divisão inteira descarta a parte decimal: ${c("7 // 2")} dá ${c("3")}.`,
            r`**${c("a ** b")}:** potência $7^2 = $ ${c("49")}.`,
          ],
          answer: r`${c("72 3.5 3 49")}`,
          takeaway: r`Converta valores vindos de ${c("input()")} assim que os ler, e lembre da dupla ${c("/")} (real) vs. ${c("//")} (inteira).`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o resultado de ${c("9 // 2 + 2 ** 3")} em Python?`,
          options: [
            {
              label: r`${c("12.5")}`,
              feedback: r`Quase! Você calculou ${c("9 / 2")} (${c("4.5")}) em vez de ${c("9 // 2")} (divisão inteira, que dá ${c("4")}).`,
            },
            {
              label: r`${c("12")}`,
              correct: true,
              feedback: r`Isso! A potência ${c("2 ** 3")} vale ${c("8")} e a divisão inteira ${c("9 // 2")} vale ${c("4")}. Somando: ${c("4 + 8 = 12")}.`,
            },
            {
              label: r`${c("10")}`,
              feedback: r`Cuidado: ${c("2 ** 3")} em Python é potência ($2^3 = 8$), não multiplicação ($2 \cdot 3 = 6$).`,
            },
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
          text: r`Em vez de gerenciar vetores fixos manualmente como em C, Python traz coleções prontas e muito expressivas. As três que você mais vai usar são **listas** (sequências que crescem e mudam), **tuplas** (sequências fixas) e **dicionários** (tabelas de chave $\to$ valor).`,
        },
        {
          type: "text",
          text: code("python", r`
notas = [7.0, 8.5, 6.0]
notas.append(9.5)          # vira [7.0, 8.5, 6.0, 9.5]
print(notas[0], notas[-1]) # primeiro e último: 7.0 9.5
print(notas[1:3])          # fatia (índices 1 e 2): [8.5, 6.0]
print(len(notas), sum(notas) / len(notas))

ponto = (3, 4)             # tupla: imutável (não aceita append)
x, y = ponto               # desempacota: x = 3, y = 4

idades = {"ana": 20, "bia": 22}
idades["caio"] = 19        # adiciona nova chave
for nome, idade in idades.items():
    print(nome, idade)`),
        },
        {
          type: "intuition",
          title: "Como ler fatias lista[início:fim:passo] sem errar",
          text: r`Pense na fatia ${c("lista[início:fim]")} como um intervalo semiaberto $[\text{início}, \text{fim})$: o índice ${c("início")} **entra**, mas o índice ${c("fim")} **fica de fora**! Por isso ${c("notas[1:3]")} pega exatamente $3 - 1 = 2$ elementos (índices ${c("1")} e ${c("2")}). Índices negativos contam do fim para o começo (${c("-1")} é o último), e omitir um extremo significa "até a ponta" — logo ${c("lista[::-1]")} percorre tudo de trás para frente, invertendo a lista.`,
        },
        {
          type: "compare",
          title: "Qual coleção escolher?",
          left: {
            label: "Por posição (listas e tuplas)",
            tone: "good",
            items: [
              r`**Lista ${c("[...]")}:** mutável — use quando precisar adicionar (${c(".append")}), remover ou alterar itens.`,
              r`**Tupla ${c("(...)")}:** imutável (como strings) — ideal para registros fixos, como coordenadas ${c("(x, y)")}.`,
            ],
          },
          right: {
            label: "Por nome/chave (dicionários)",
            tone: "neutral",
            items: [
              r`**Dicionário ${c("{chave: valor}")}:** liga uma chave única a um valor (como um cadastro por nome ou RA).`,
              r`Use ${c("d.get(k, padrão)")} quando a chave puder não existir: evita o erro ${c("KeyError")}.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Escrever ${c("b = a")} **não copia** uma lista! Tanto ${c("a")} quanto ${c("b")} passam a apontar para o **mesmo objeto** na memória: se você fizer ${c("b.append(9)")}, ${c("a")} também ganha o ${c("9")}. Para fazer uma cópia independente, escreva ${c("b = a.copy()")} ou ${c("b = a[:]")}.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Fatiamento e apelidos de lista",
          open: true,
          statement: r`O que imprime? ${code("python", r`
v = [1, 2, 3, 4, 5, 6]
print(v[1:5:2], v[-2:])`)}`,
          understand: r`Temos duas fatias na lista ${c("v")} (índices de ${c("0")} a ${c("5")}). Na primeira, há início, fim e passo; na segunda, só início negativo.`,
          steps: [
            r`**Fatia ${c("v[1:5:2]")}:** começa no índice ${c("1")} (valor ${c("2")}), vai até **antes** do índice ${c("5")} (ou seja, até o índice ${c("4")}), pulando de ${c("2")} em ${c("2")}. Os índices visitados são ${c("1")} e ${c("3")}, cujos valores são ${c("2")} e ${c("4")}: gera ${c("[2, 4]")}.`,
            r`**Fatia ${c("v[-2:]")}:** o índice ${c("-2")} é o penúltimo elemento (${c("5")}). Como o fim foi omitido, a fatia vai até o final da lista: pega os índices ${c("-2")} e ${c("-1")}, gerando ${c("[5, 6]")}.`,
          ],
          answer: r`${c("[2, 4] [5, 6]")}`,
          pitfalls: [
            r`Incluir o índice ${c("5")} em ${c("v[1:5:2]")}: lembre que o índice de parada nunca entra na fatia (embora com passo 2 ele já não fosse cair no 5, com passo 1 isso faria diferença).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Depois de executar ${c("a = [10, 20]")}, ${c("b = a")} e ${c("b.append(30)")}, quanto vale ${c("a")}?`,
          options: [
            {
              label: r`${c("[10, 20]")}`,
              feedback: r`Muita gente cai nessa! Em Python, ${c("b = a")} não cria uma lista nova — apenas cria um segundo nome para a mesma lista. Para manter ${c("a")} intacta, seria preciso ${c("b = a.copy()")}.`,
            },
            {
              label: r`${c("[10, 20, 30]")}`,
              correct: true,
              feedback: r`Exato! Como ${c("a")} e ${c("b")} apontam para a mesma lista na memória, modificar através de ${c("b")} também aparece quando você olha para ${c("a")}.`,
            },
          ],
        },
      ],
    },
    {
      id: "fluxo",
      title: "Decisões, laços e funções",
      blocks: [
        {
          type: "text",
          text: r`Em Python, decisões usam ${c("if")}, ${c("elif")} (contração de *else if*) e ${c("else")}. Já o laço ${c("for")} é bem mais limpo que o de C: em vez de mexer com índices manuais o tempo todo, ele percorre **diretamente** os itens de qualquer coleção (ou de uma sequência numérica gerada por ${c("range")}).`,
        },
        {
          type: "text",
          text: code("python", r`
def media(valores):
    """Calcula a média aritmética de uma lista."""
    return sum(valores) / len(valores)

for i in range(1, 6):      # gera 1, 2, 3, 4, 5 (6 fica de fora)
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
            r`**${c("range")}:** ${c("range(n)")} vai de ${c("0")} até ${c("n - 1")}; ${c("range(a, b, p)")} vai de ${c("a")} até **antes** de ${c("b")}, de ${c("p")} em ${c("p")}.`,
            r`**Laços elegantes:** ${c("enumerate(lista)")} entrega índice e valor juntos (${c("for i, val in enumerate(lista):")}); ${c("zip(a, b)")} percorre duas listas em paralelo.`,
            r`**Funções flexíveis:** parâmetros podem ter valor padrão (${c("def pot(x, n=2): return x ** n")}), e uma função pode devolver vários valores de uma vez (${c("return minimo, maximo")}), retornando uma tupla que você já desempacota na chamada.`,
          ],
        },
        {
          type: "recipe",
          title: "Como ler e escrever uma compreensão de lista (list comprehension)",
          steps: [
            r`**Comece pelo laço:** pense em ${c("for k in colecao")} (quem vai ser percorrido).`,
            r`**Filtre se precisar:** adicione ${c("if condicao")} no final (quais elementos entram).`,
            r`**Transforme na frente:** escreva no começo o valor que quer guardar na nova lista, tudo dentro de colchetes: ${c("[expressao for k in colecao if condicao]")}.`,
          ],
        },
        {
          type: "warning",
          text: r`Nunca use uma lista vazia como valor padrão em função (${c("def f(x, lista=[]):")})! O Python cria essa lista padrão **uma única vez** quando define a função, e todas as chamadas futuras vão compartilhar e acumular itens nela. O padrão seguro é ${c("def f(x, lista=None):")} e, dentro da função, fazer ${c("if lista is None: lista = []")}.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Transformando um laço em compreensão de lista",
          open: true,
          statement: r`Escreva uma compreensão de lista que gere os quadrados apenas dos números ímpares de $1$ a $9$, e confira o resultado.`,
          understand: r`Com um laço tradicional, criaríamos uma lista vazia, faríamos um ${c("for")} de $1$ até $9$, testaríamos ${c("k % 2 == 1")} e daríamos ${c(".append(k ** 2)")}. A compreensão resume esses quatro passos em uma linha.`,
          steps: [
            r`**Defina o intervalo:** queremos os inteiros de $1$ a $9$ inclusive, então usamos ${c("range(1, 10)")} (lembre que o $10$ fica fora).`,
            r`**Adicione o filtro de ímpares:** um número ${c("k")} é ímpar quando ${c("k % 2 == 1")} (ou ${c("k % 2 != 0")}).`,
            r`**Coloque a transformação na frente:** queremos o quadrado ${c("k ** 2")}. Montando tudo: ${c("[k ** 2 for k in range(1, 10) if k % 2 == 1]")}.`,
            r`**Verifique os valores:** os ímpares são $1, 3, 5, 7, 9$, cujos quadrados dão $1, 9, 25, 49, 81$.`,
          ],
          answer: r`${c("[1, 9, 25, 49, 81]")}`,
          takeaway: r`Compreensões deixam código de filtro e transformação mais legível e mais rápido que ${c("append")} em laço.`,
        },
        {
          type: "checkpoint",
          question: r`O que produz a expressão ${c("[k + 1 for k in range(4) if k != 2]")}?`,
          options: [
            {
              label: r`${c("[1, 2, 4]")}`,
              correct: true,
              feedback: r`Perfeito! ${c("range(4)")} gera ${c("0, 1, 2, 3")}; o filtro ${c("if k != 2")} remove o ${c("2")}, sobrando ${c("0, 1, 3")}; somando ${c("1")} a cada um obtemos ${c("[1, 2, 4]")}.`,
            },
            {
              label: r`${c("[1, 2, 3, 4]")}`,
              feedback: r`Faltou aplicar o filtro ${c("if k != 2")}: quando ${c("k")} vale ${c("2")}, ele é pulado antes de virar ${c("k + 1")}.`,
            },
            {
              label: r`${c("[1, 3, 4]")}`,
              feedback: r`A condição ${c("k != 2")} testa o valor **original** de ${c("k")} (que vem do ${c("range")}), não o resultado ${c("k + 1")}. Assim quem sai é ${c("k = 2")} (que daria ${c("3")}), não ${c("k = 1")} (que dá ${c("2")}).`,
            },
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
          text: r`Listas comuns do Python são ótimas para texto e dados mistos, mas não foram feitas para Álgebra Linear ou Cálculo Numérico: escrever ${c("[1, 2] + [3, 4]")} **cola** as duas listas em ${c("[1, 2, 3, 4]")}, em vez de somar coordenada a coordenada. A biblioteca **NumPy** resolve isso trazendo vetores e matrizes de verdade, e o **Matplotlib** desenha gráficos a partir deles.`,
        },
        {
          type: "text",
          text: code("python", r`
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 2 * np.pi, 100)   # 100 pontos de 0 a 2*pi
y = np.sin(x)                         # calcula sen(x) nos 100 de uma vez

A = np.array([[2, 1], [1, 3]])
b = np.array([3, 5])
sol = np.linalg.solve(A, b)           # resolve o sistema A x = b

plt.plot(x, y)
plt.xlabel("x"); plt.ylabel("sen x")
plt.show()`),
        },
        {
          type: "intuition",
          title: "Vetorização: contas no array inteiro sem escrever for",
          text: r`Quando você escreve ${c("y = np.sin(x)")}, não existe nenhum laço ${c("for")} no seu código Python: o NumPy aplica a função em todos os elementos de ${c("x")} de uma só vez, usando rotinas compiladas em C por baixo dos panos. Além de ficar muito mais curto de escrever, o código roda dezenas de vezes mais rápido.`,
        },
        {
          type: "compare",
          title: "Não confunda * com @ no NumPy (nem array com lista)",
          left: {
            label: "Operações no NumPy",
            tone: "good",
            items: [
              r`${c("a + b")}: soma elemento a elemento (em listas comuns, ${c("+")} concatena!).`,
              r`${c("a * b")}: multiplica **elemento a elemento** (mesmo em matrizes!).`,
              r`${c("A @ B")}: faz o **produto matricial** (ou produto escalar entre dois vetores 1D).`,
            ],
          },
          right: {
            label: "Armadilha clássica",
            tone: "bad",
            items: [
              r`Usar ${c("A * B")} esperando multiplicação de matrizes: em NumPy isso multiplica entrada por entrada.`,
              r`Chamar ${c("math.sin(x)")} em um array NumPy: dá erro! Use sempre ${c("np.sin(x)")}, ${c("np.exp(x)")}, etc.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Produto elemento a elemento vs. produto escalar e sistemas",
          open: true,
          statement: r`Dados ${c("a = np.array([1, 2, 3])")} e ${c("b = np.array([4, 5, 6])")}, o que imprime ${c("print(a * b, a @ b)")}?`,
          understand: r`Os dois operadores têm significados bem diferentes no NumPy: ${c("*")} atua entrada por entrada devolvendo um novo array, enquanto ${c("@")} faz o produto interno (escalar) de vetores, devolvendo um único número.`,
          steps: [
            r`**Calculando ${c("a * b")}:** multiplicamos cada coordenada pela correspondente: $[1\cdot 4,\; 2\cdot 5,\; 3\cdot 6] = [4,\; 10,\; 18]$.`,
            r`**Calculando ${c("a @ b")}:** fazemos o produto escalar, multiplicando e somando tudo: $1\cdot 4 + 2\cdot 5 + 3\cdot 6 = 4 + 10 + 18 = 32$.`,
            r`**Na hora de imprimir:** o NumPy exibe arrays sem vírgula entre os elementos (${c("[ 4 10 18]")}) seguido do escalar ${c("32")}.`,
          ],
          answer: r`${c("[ 4 10 18] 32")}`,
          takeaway: r`Guarde esta regra: no NumPy, ${c("*")} é sempre **elemento a elemento** e ${c("@")} é **produto de matrizes/vetores**.`,
        },
        {
          type: "checkpoint",
          question: r`Você tem um vetor ${c("x = np.linspace(0, 10, 500)")} e quer calcular $e^{-x}\sen(x)$ em todos os pontos. Qual linha funciona corretamente?`,
          options: [
            {
              label: r`${c("math.exp(-x) * math.sin(x)")}`,
              feedback: r`As funções do módulo padrão ${c("math")} só aceitam um número de cada vez e dão erro ao receber um array do NumPy.`,
            },
            {
              label: r`${c("np.exp(-x) * np.sin(x)")}`,
              correct: true,
              feedback: r`Exato! Tanto ${c("np.exp")} quanto ${c("np.sin")} são vetorizadas (calculam nos 500 pontos de uma vez), e ${c("*")} multiplica os dois arrays resultantes elemento a elemento.`,
            },
            {
              label: r`${c("np.exp(-x) @ np.sin(x)")}`,
              feedback: r`Cuidado: o operador ${c("@")} faria o produto escalar (somando os 500 produtos e devolvendo um único número), em vez de gerar os 500 valores da função.`,
            },
          ],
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
