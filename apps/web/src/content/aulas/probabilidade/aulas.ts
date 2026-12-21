import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const calculoProbabilidades: Lesson = {
  slug: "calculo-de-probabilidades",
  title: "Cálculo de Probabilidades",
  summary: "Espaço amostral, contagem, probabilidade condicional, independência e Bayes.",
  goals: [
    "Montar o espaço amostral e calcular probabilidades clássicas",
    "Usar permutações e combinações para contar casos",
    "Calcular probabilidade condicional e testar independência",
    "Aplicar a probabilidade total e o teorema de Bayes",
  ],
  sections: [
    {
      id: "fundamentos",
      title: "Espaço amostral e eventos",
      blocks: [
        {
          type: "text",
          text: r`Na vida real e na engenharia, quase nada vem com garantia absoluta: um dado pode dar qualquer face, um pacote de dados pode falhar na rede, um exame médico pode errar. A **probabilidade** dá um jeito preciso de medir essa incerteza antes de o experimento acontecer.`,
        },
        {
          type: "intuition",
          title: "Pense em Ω como o cardápio completo",
          text: r`Um **experimento aleatório** é qualquer processo cujo resultado você não sabe de antemão. O **espaço amostral** $\Omega$ é a lista de **todos** os resultados possíveis, sem faltar nenhum e sem repetir. Um **evento** $A \subseteq \Omega$ é simplesmente o subconjunto dos resultados pelos quais você está torcendo.`,
        },
        {
          type: "formula",
          title: "Probabilidade clássica (casos equiprováveis)",
          text: r`Quando todos os resultados de $\Omega$ têm a mesma chance de acontecer: $$P(A)=\frac{\#A}{\#\Omega}=\frac{\text{número de casos favoráveis}}{\text{número de casos possíveis}}.$$`,
        },
        {
          type: "compare",
          title: "Quando contar casos funciona vs. Quando é armadilha",
          left: {
            label: "Resultados realmente equiprováveis",
            tone: "good",
            items: [
              r`Lançar 2 moedas honestas e listar os pares ordenados: $\Omega=\{CC, CK, KC, KK\}$ ($4$ resultados com chance $\frac{1}{4}$ cada).`,
              r`Lançar 2 dados distintos e listar os $36$ pares $(d_1, d_2)$.`,
            ],
          },
          right: {
            label: "Armadilha clássica (NÃO equiprovável)",
            tone: "bad",
            items: [
              r`Achar que, ao lançar 2 moedas, "0 caras, 1 cara, 2 caras" têm $\frac{1}{3}$ cada — falso! "1 cara" acontece de dois jeitos ($CK$ e $KC$), então vale $\frac{2}{4}=\frac{1}{2}$.`,
              r`Achar que somas de 2 dados ($2$ a $12$) têm todas a mesma chance — a soma $7$ aparece $6$ vezes, enquanto a soma $2$ só aparece $1$ vez.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Limites básicos:** sempre $0 \le P(A) \le 1$, com $P(\Omega)=1$ (algo sempre acontece) e $P(\varnothing)=0$ (evento impossível).`,
            r`**Regra do complementar:** $P(A^c)=1-P(A)$. É a sua melhor amiga para perguntas com **"pelo menos um"** — em vez de contar todos os jeitos de ganhar, calcule a chance de não ganhar nenhuma vez e subtraia de $1$.`,
            r`**Regra da união:** $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Subtraímos $P(A\cap B)$ para não contar duas vezes quem está nos dois eventos ao mesmo tempo. Se $A$ e $B$ são **disjuntos** (mutuamente exclusivos, $A\cap B=\varnothing$), então $P(A\cup B)=P(A)+P(B)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Soma 7 em dois dados honestos",
          open: true,
          statement: r`Jogam-se dois dados honestos. Qual é a probabilidade de a soma das faces ser igual a $7$?`,
          understand: r`Para aplicar a fórmula clássica $\frac{\#A}{\#\Omega}$, precisamos garantir que todos os elementos de $\Omega$ sejam equiprováveis. Por isso pensamos nos dois dados como ordenados (dado 1 e dado 2).`,
          steps: [
            r`**Conte o total de casos possíveis ($\#\Omega$):** o primeiro dado tem $6$ faces e o segundo tem $6$ faces, formando $\#\Omega = 6 \cdot 6 = 36$ pares ordenados $(d_1, d_2)$ igualmente prováveis.`,
            r`**Liste os pares favoráveis ($d_1 + d_2 = 7$):** varra o primeiro dado de $1$ a $6$: $$(1,6),\ (2,5),\ (3,4),\ (4,3),\ (5,2),\ (6,1).$$ São exatamente $\#A = 6$ pares.`,
            r`**Divida favoráveis por possíveis:** $$P(\text{soma }7)=\frac{6}{36}=\frac{1}{6}.$$`,
          ],
          answer: r`$\dfrac{1}{6}$`,
          pitfalls: [
            r`Tratar $(2,5)$ e $(5,2)$ como um único caso: se você ignorar a ordem, os casos restantes deixam de ser equiprováveis (pois $(3,4)$ tem dois jeitos de sair e $(3,3)$ tem só um).`,
          ],
          takeaway: r`Em dados ou moedas, mantenha os objetos identificáveis (dado 1, dado 2) para preservar a equiprobabilidade.`,
        },
      ],
    },
    {
      id: "contagem",
      title: "Contagem: quando listar dá trabalho demais",
      blocks: [
        {
          type: "text",
          text: r`Listar $36$ pares de dados é tranquilo, mas ninguém vai listar as $2\,598\,960$ mãos possíveis de $5$ cartas num baralho. Para resolver problemas com espaços amostrais grandes, usamos técnicas de contagem.`,
        },
        {
          type: "intuition",
          title: "O princípio multiplicativo na prática",
          text: r`Se você monta um prato escolhendo $1$ entre $3$ massas e depois $1$ entre $4$ molhos, tem $3 \cdot 4 = 12$ pratos possíveis. Toda fórmula de contagem abaixo nasce dessa mesma ideia de multiplicar o número de opções de cada etapa.`,
        },
        {
          type: "formula",
          title: "Permutação, Arranjo e Combinação",
          text: r`Com $n$ objetos distintos disponíveis:
- **Permutação** (enfileirar todos os $n$): $P_n = n!$.
- **Arranjo** (escolher $k$ **importando a ordem**): $A_{n,k}=\dfrac{n!}{(n-k)!}=n(n-1)\cdots(n-k+1)$.
- **Combinação** (escolher $k$ **sem importar a ordem**): $$\binom{n}{k}=\frac{n!}{k!\,(n-k)!}.$$`,
        },
        {
          type: "text",
          text: r`Repare por que a combinação divide o arranjo por $k!$: se você escolheu as mesmas $k$ pessoas, existem $k!$ ordens diferentes para listá-las. Como numa comissão a ordem não muda o grupo, dividimos por $k!$ para colapsar todas essas reordenações em $1$ único grupo.`,
        },
        {
          type: "compare",
          title: "A ordem importa ou não importa?",
          left: {
            label: "Ordem IMPORTA (Arranjo / Mult.)",
            tone: "neutral",
            items: [
              r`**Pódio:** ouro, prata e bronze ($A \neq B \neq C$).`,
              r`**Senha ou código:** $123$ é diferente de $321$.`,
              r`**Fila de pessoas:** quem vai na frente muda o resultado.`,
            ],
          },
          right: {
            label: "Ordem NÃO importa (Combinação)",
            tone: "neutral",
            items: [
              r`**Comissão ou equipe:** Maria e João é a mesma dupla que João e Maria.`,
              r`**Mão de cartas / sorteio de bolas juntas:** só importa quais foram sorteadas.`,
              r`**Escolha de sabores numa pizza** ou itens numa cesta.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Roteiro de 3 passos para probabilidade com contagem",
          steps: [
            r`**Decida se vai trabalhar com ordem ou sem ordem** e mantenha a mesma escolha no numerador ($\#A$) e no denominador ($\#\Omega$).`,
            r`**Calcule $\#\Omega$** (total de jeitos sem restrição) usando princípio multiplicativo, arranjo ou combinação.`,
            r`**Calcule $\#A$** quebrando a condição em escolhas independentes (multiplique as possibilidades de cada grupo) e faça $\dfrac{\#A}{\#\Omega}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Comissão com combinação",
          open: true,
          statement: r`De um grupo de $5$ homens e $4$ mulheres, sorteia-se ao acaso uma comissão de $3$ pessoas. Qual a probabilidade de a comissão ter exatamente $2$ mulheres?`,
          understand: r`Uma comissão é um conjunto sem hierarquia: a ordem dos escolhidos não importa. Logo, vamos usar **combinações** tanto no total quanto nos casos favoráveis.`,
          steps: [
            r`**Calcule o total de comissões possíveis ($\#\Omega$):** há $5 + 4 = 9$ pessoas e queremos escolher $3$: $$\#\Omega = \binom{9}{3} = \frac{9\cdot 8\cdot 7}{3\cdot 2\cdot 1} = 84.$$`,
            r`**Calcule os casos favoráveis ($\#A$):** para ter exatamente $2$ mulheres numa comissão de $3$ pessoas, precisamos escolher $2$ dentre as $4$ mulheres **e** $1$ dentre os $5$ homens: $$\#A = \binom{4}{2}\cdot\binom{5}{1} = 6 \cdot 5 = 30.$$`,
            r`**Divida e simplifique:** $$P(A) = \frac{30}{84} = \frac{5}{14}.$$`,
          ],
          answer: r`$\dfrac{5}{14}$`,
          pitfalls: [
            r`Esquecer de escolher o $1$ homem restante e escrever só $\binom{4}{2}=6$ no numerador.`,
          ],
          takeaway: r`Quando a condição mistura grupos ("$2$ mulheres e $1$ homem"), conte cada grupo separado por combinação e multiplique.`,
        },
        {
          type: "checkpoint",
          question: r`Você precisa contar quantas senhas de $3$ dígitos **distintos** podem ser formadas com os algarismos $\{1,2,3,4,5\}$. Qual ferramenta usa?`,
          options: [
            {
              label: r`Combinação $\binom{5}{3} = 10$, porque escolhemos $3$ dígitos dentre $5$`,
              feedback: r`Cuidado! Numa senha, $123$ e $321$ são senhas diferentes — a ordem dos dígitos importa. Combinação ignora a ordem.`,
            },
            {
              label: r`Arranjo $A_{5,3} = 5\cdot 4\cdot 3 = 60$, porque os dígitos são distintos e a ordem importa`,
              correct: true,
              feedback: r`Isso mesmo! São $5$ opções para o 1º dígito, $4$ para o 2º e $3$ para o 3º — e como a ordem altera a senha, não dividimos por $3!$.`,
            },
            {
              label: r`$5^3 = 125$, pelo princípio multiplicativo`,
              feedback: r`$5^3$ valeria se pudesse repetir dígito (como $222$). Como o enunciado exige dígitos **distintos**, as opções diminuem a cada etapa: $5\cdot 4\cdot 3$.`,
            },
          ],
        },
      ],
    },
    {
      id: "condicional",
      title: "Probabilidade condicional e independência",
      blocks: [
        {
          type: "text",
          text: r`Muitas vezes você já tem uma informação parcial sobre o experimento antes de apostar no resultado. Saber que está nublado muda a chance de chover; saber que a primeira carta do baralho já saiu muda a chance da segunda.`,
        },
        {
          type: "intuition",
          title: "O espaço amostral encolheu para B",
          text: r`Quando dizemos **"dado que $B$ aconteceu"**, tudo o que está fora de $B$ deixa de existir. O conjunto $B$ vira o novo $100\%$, e a parte de $A$ que ainda pode acontecer é só o pedaço que está **dentro** de $B$, ou seja, $A \cap B$.`,
        },
        {
          type: "formula",
          title: "Probabilidade condicional e regra do produto",
          text: r`Para $P(B)>0$: $$P(A\mid B)=\frac{P(A\cap B)}{P(B)}\qquad\Longleftrightarrow\qquad P(A\cap B)=P(B)\,P(A\mid B).$$ A versão da direita (regra do produto) serve para calcular a chance de duas coisas acontecerem **em sequência**: primeiro ocorre $B$, e depois ocorre $A$ sabendo que $B$ já ocorreu.`,
        },
        {
          type: "text",
          text: r`E se saber que $B$ aconteceu **não mudar nada** na chance de $A$? Então dizemos que $A$ e $B$ são **independentes**: $P(A\mid B)=P(A)$, o que equivale à famosa conta: $$P(A\cap B)=P(A)\,P(B).$$ Lançamentos sucessivos de moeda ou dado são independentes; já tirar bolas ou cartas **sem reposição** torna a segunda retirada dependente da primeira.`,
        },
        {
          type: "compare",
          title: "Não confunda: Disjuntos vs. Independentes",
          left: {
            label: "Disjuntos (A ∩ B = ∅)",
            tone: "bad",
            items: [
              r`Não podem acontecer juntos: $P(A\cap B)=0$.`,
              r`Se $A$ aconteceu, você tem **certeza** de que $B$ não aconteceu ($P(B\mid A)=0$).`,
              r`Logo, eventos disjuntos (com chance $>0$) são **fortemente dependentes**!`,
            ],
          },
          right: {
            label: "Independentes (P(A ∩ B) = P(A)P(B))",
            tone: "good",
            items: [
              r`Podem acontecer juntos e a interseção vale o produto $P(A)P(B)>0$.`,
              r`Saber que $A$ aconteceu não altera a chance de $B$ ($P(B\mid A)=P(B)$).`,
              r`Ex.: "chover hoje" e "tirar 6 no dado".`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Retirada sem reposição",
          open: true,
          statement: r`Uma urna tem $3$ bolas vermelhas e $2$ azuis. Retiram-se $2$ bolas, uma após a outra, **sem reposição**. Qual a probabilidade de as duas serem vermelhas?`,
          understand: r`Queremos $P(V_1 \cap V_2)$, onde $V_1$ é "a 1ª é vermelha" e $V_2$ é "a 2ª é vermelha". Como não há reposição, o resultado da 1ª retirada muda a composição da urna para a 2ª.`,
          steps: [
            r`**Chance da 1ª ser vermelha:** na urna inicial há $3$ vermelhas num total de $5$ bolas, logo $P(V_1)=\dfrac{3}{5}$.`,
            r`**Chance da 2ª ser vermelha dado $V_1$:** se a 1ª foi vermelha e não voltou para a urna, sobraram $2$ vermelhas entre $4$ bolas, então $P(V_2\mid V_1)=\dfrac{2}{4}=\dfrac{1}{2}$.`,
            r`**Aplique a regra do produto:** $$P(V_1\cap V_2)=P(V_1)\,P(V_2\mid V_1)=\frac{3}{5}\cdot\frac{2}{4}=\frac{6}{20}=\frac{3}{10}.$$`,
          ],
          answer: r`$\dfrac{3}{10}$`,
          pitfalls: [
            r`Multiplicar $\frac{3}{5}\cdot\frac{3}{5}$ — isso só vale **com reposição**, quando as retiradas são independentes.`,
          ],
          takeaway: r`Em retiradas sequenciais sem reposição, atualize tanto o numerador quanto o denominador a cada passo.`,
        },
      ],
    },
    {
      id: "bayes",
      title: "Probabilidade total e Teorema de Bayes",
      blocks: [
        {
          type: "text",
          text: r`Em muitos problemas práticos você conhece a probabilidade do efeito dada a causa — por exemplo, a chance de um teste dar positivo em alguém doente —, mas o que você realmente quer saber é o contrário: **se o teste deu positivo, qual a chance de a pessoa estar doente?**`,
        },
        {
          type: "intuition",
          title: "Árvore de cenários: de onde veio o resultado?",
          text: r`Imagine que $\Omega$ é dividido em cenários que não se sobrepõem ($B_1, B_2, \dots, B_n$, como "fábrica A" e "fábrica B", ou "doente" e "saudável"). A **Probabilidade Total** soma a contribuição de cada cenário para formar $P(A)$. O **Teorema de Bayes** pega só a fatia de $A$ que veio do cenário $B_j$ e divide pelo total $P(A)$.`,
        },
        {
          type: "formula",
          title: "Probabilidade Total e Teorema de Bayes",
          text: r`Se $B_1,\dots,B_n$ formam uma partição de $\Omega$:
$$P(A)=\sum_{i=1}^n P(B_i)\,P(A\mid B_i)$$
$$P(B_j\mid A)=\frac{P(B_j)\,P(A\mid B_j)}{P(A)}=\frac{P(B_j)\,P(A\mid B_j)}{\sum_{i=1}^n P(B_i)\,P(A\mid B_i)}.$$`,
        },
        {
          type: "recipe",
          title: "Como resolver qualquer questão de Bayes sem travar",
          steps: [
            r`**Liste os cenários iniciais** ($B_1, B_2, \dots$) com suas probabilidades a priori $P(B_i)$.`,
            r`**Calcule o peso de cada caminho até $A$:** multiplique $P(B_i)\cdot P(A\mid B_i)$ para cada cenário.`,
            r`**Some todos os caminhos** para achar $P(A)$, e divida o caminho desejado $P(B_j)\,P(A\mid B_j)$ por esse total $P(A)$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — O teste médico e a taxa de base",
          open: true,
          statement: r`Uma doença atinge $1\%$ da população. Um exame dá positivo em $90\%$ dos doentes e dá falso positivo em $5\%$ dos saudáveis. Se uma pessoa sorteada ao acaso testou positivo, qual a probabilidade de estar realmente doente?`,
          understand: r`Temos dois cenários iniciais: Doente ($D$, $1\%$) e Saudável ($S$, $99\%$). Sabemos $P(+\mid D)=0{,}90$ e $P(+\mid S)=0{,}05$, e queremos inverter a condicional para achar $P(D\mid +)$.`,
          steps: [
            r`**Calcule os dois caminhos que levam ao teste positivo ($+$):**
- Caminho doente e positivo: $P(D)\,P(+\mid D) = 0{,}01 \cdot 0{,}90 = 0{,}009$.
- Caminho saudável e positivo (falso positivo): $P(S)\,P(+\mid S) = 0{,}99 \cdot 0{,}05 = 0{,}0495$.`,
            r`**Some os caminhos (Probabilidade Total):** $$P(+) = 0{,}009 + 0{,}0495 = 0{,}0585.$$`,
            r`**Aplique Bayes (fração do positivo que veio dos doentes):** $$P(D\mid +) = \frac{0{,}009}{0{,}0585} = \frac{90}{585} = \frac{2}{13} \approx 0{,}1538 = 15{,}4\%.$$`,
          ],
          answer: r`$\dfrac{2}{13} \approx 15{,}4\%$`,
          pitfalls: [
            r`Responder $90\%$ direto! $90\%$ é $P(+\mid D)$, a chance de dar positivo *sabendo* que está doente — o oposto do que foi perguntado.`,
          ],
          takeaway: r`Quando a doença é rara ($1\%$), mesmo um falso positivo pequeno ($5\%$) aplicado sobre os $99\%$ saudáveis gera mais positivos falsos ($0{,}0495$) do que verdadeiros ($0{,}009$).`,
        },
        {
          type: "warning",
          text: r`Nunca confunda $P(A\mid B)$ com $P(B\mid A)$! A chance de você falar português dado que nasceu no Brasil é quase $100\%$, mas a chance de ter nascido no Brasil dado que fala português não é $100\%$ (há Portugal, Angola, Moçambique...).`,
        },
        {
          type: "checkpoint",
          question: r`A fábrica A produz $60\%$ das peças ($2\%$ com defeito) e a B produz $40\%$ ($5\%$ com defeito). Para achar a chance de uma peça **defeituosa** ter vindo da fábrica A, qual é a conta certa no denominador $P(\text{defeito})$?`,
          options: [
            {
              label: r`$0{,}02 + 0{,}05 = 0{,}07$`,
              feedback: r`Faltou ponderar pelo tamanho de cada fábrica! As duas não produzem $50\%$ cada uma.`,
            },
            {
              label: r`$0{,}60\cdot 0{,}02 + 0{,}40\cdot 0{,}05 = 0{,}032$`,
              correct: true,
              feedback: r`Perfeito! Pela Probabilidade Total, ponderamos a taxa de defeito de cada fábrica pela sua participação na produção total: $0{,}012 + 0{,}020 = 0{,}032$.`,
            },
            {
              label: r`$0{,}60 \cdot 0{,}02 = 0{,}012$`,
              feedback: r`$0{,}012$ é apenas o **numerador** $P(A \cap \text{defeito})$. O denominador precisa somar todas as formas de a peça sair defeituosa (da A e da B).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Um dado honesto é lançado. $P(\text{par})$?`, r`Casos favoráveis: $2,4,6$.`, [r`$\frac36$.`], r`$\frac12$`),
      ex(r`Duas moedas honestas são lançadas. $P(\text{duas caras})$?`, r`$\Omega=\{CC,CK,KC,KK\}$.`, [r`Um caso em quatro.`], r`$\frac14$`),
      ex(r`Se $P(A)=0{,}3$, quanto vale $P(A^c)$?`, r`Complementar.`, [r`$1-0{,}3$.`], r`$0{,}7$`),
      ex(r`Quantos anagramas tem a palavra AMOR?`, r`Permutação de $4$ letras distintas.`, [r`$4!=24$.`], r`$24$`),
      ex(r`Calcule $\binom52$.`, r`$\frac{5!}{2!\,3!}$.`, [r`$\frac{5\cdot4}{2}$.`], r`$10$`),
    ],
    [
      ex(r`$P(A)=0{,}5$, $P(B)=0{,}4$ e $P(A\cap B)=0{,}2$. Calcule $P(A\cup B)$.`, r`Regra da união.`, [r`$0{,}5+0{,}4-0{,}2$.`], r`$0{,}7$`),
      ex(r`Dois dados. $P(\text{soma }7)$?`, r`Conte os pares.`, [r`$6$ de $36$.`], r`$\frac16$`),
      ex(r`Urna com $3$ vermelhas e $2$ azuis; tiram-se $2$ sem reposição. $P(\text{duas vermelhas})$?`, r`Multiplique as condicionais.`, [r`$\frac35\cdot\frac24$.`], r`$\frac3{10}$`),
      ex(r`$P(A\cap B)=0{,}12$ e $P(B)=0{,}4$. Calcule $P(A\mid B)$.`, r`Definição de condicional.`, [r`$\frac{0{,}12}{0{,}4}$.`], r`$0{,}3$`),
      ex(r`$A$ e $B$ independentes, $P(A)=0{,}3$, $P(B)=0{,}5$. Calcule $P(A\cap B)$ e $P(A\cup B)$.`, r`Independência: multiplique.`, [r`$P(A\cap B)=0{,}15$; $P(A\cup B)=0{,}3+0{,}5-0{,}15$.`], r`$0{,}15$ e $0{,}65$`),
    ],
    [
      ex(r`De $5$ homens e $4$ mulheres, sorteia-se uma comissão de $3$. $P(\text{exatamente }2\text{ mulheres})$?`, r`Combinações: escolha as mulheres e os homens separadamente.`, [r`Favoráveis: $\binom42\binom51=30$. Total: $\binom93=84$.`], r`$\frac{30}{84}=\frac5{14}$`),
      ex(r`Doença com prevalência $1\%$; teste com $90\%$ de acerto em doentes e $5\%$ de falso positivo. $P(\text{doente}\mid+)$?`, r`Bayes.`, [r`$P(+)=0{,}0585$; $\frac{0{,}009}{0{,}0585}$.`], r`$\frac2{13}\approx15{,}4\%$`),
      ex(r`Um dado é lançado $4$ vezes. $P(\text{pelo menos um }6)$?`, r`Complementar: nenhum $6$.`, [r`$1-\left(\frac56\right)^4=1-\frac{625}{1296}$.`], r`$\frac{671}{1296}\approx0{,}518$`),
      ex(r`Três pessoas fazem aniversário em meses aleatórios. $P(\text{três meses diferentes})$?`, r`$12\cdot11\cdot10$ casos favoráveis.`, [r`$\frac{12\cdot11\cdot10}{12^3}=\frac{1320}{1728}$.`], r`$\frac{55}{72}\approx0{,}764$`),
      ex(r`A fábrica A produz $60\%$ das peças, com $2\%$ de defeito; a B, $40\%$, com $5\%$. Uma peça é defeituosa. Qual a chance de ser da A?`, r`Probabilidade total e Bayes.`, [r`$P(D)=0{,}6\cdot0{,}02+0{,}4\cdot0{,}05=0{,}032$.`, r`$P(A\mid D)=\frac{0{,}012}{0{,}032}$.`], r`$0{,}375$`),
    ],
    [
      ex(r`Mostre que, se $A$ e $B$ são independentes, $A^c$ e $B$ também são.`, r`$P(A^c\cap B)=P(B)-P(A\cap B)$.`, [r`$=P(B)-P(A)P(B)=(1-P(A))P(B)=P(A^c)P(B)$.`], r`São independentes`),
      ex(r`Tiram-se $5$ cartas de um baralho de $52$. $P(\text{todas de copas})$?`, r`$\binom{13}{5}$ sobre $\binom{52}{5}$.`, [r`$\frac{1287}{2\,598\,960}$.`], r`$\approx0{,}0005$`),
      ex(r`Problema de Monty Hall: você escolhe $1$ de $3$ portas; o apresentador abre uma das outras, sem prêmio, e oferece a troca. Vale trocar?`, r`Qual a chance de ter acertado de primeira?`, [r`Você acerta de primeira com probabilidade $\frac13$; nos outros $\frac23$ dos casos o prêmio está na porta que sobra.`], r`Sim: trocando, ganha com probabilidade $\frac23$`),
      ex(r`Três moedas. $P(\text{exatamente }2\text{ caras})$?`, r`$\binom32$ posições para as caras.`, [r`$\frac{3}{8}$.`], r`$\frac38$`),
      ex(r`Sorteia-se um ponto $(x,y)$ uniforme no quadrado $[0,1]^2$. $P(x+y<1)$?`, r`Probabilidade geométrica: área.`, [r`É o triângulo abaixo da reta $x+y=1$, de área $\frac12$.`], r`$\frac12$`),
    ],
  ],
  moreTopics: [],
};

export const variaveisAleatorias: Lesson = {
  slug: "variaveis-aleatorias",
  title: "Variáveis Aleatórias",
  summary: "Discretas e contínuas, esperança, variância e as distribuições mais usadas.",
  goals: [
    "Trabalhar com funções de probabilidade e densidades",
    "Calcular esperança e variância",
    "Usar as distribuições binomial, Poisson, uniforme, exponencial e normal",
    "Padronizar uma normal e consultar a tabela",
  ],
  sections: [
    {
      id: "definicao",
      title: "Discretas e contínuas",
      blocks: [
        {
          type: "text",
          text: r`Trabalhar direto com descrições como "saiu cara, depois coroa" fica rápido demais inviável para fazer contas. Uma **variável aleatória** $X$ resolve isso traduzindo cada resultado do experimento em um **número** — por exemplo, a quantidade de caras em $10$ jogadas, ou o tempo em minutos até o ônibus chegar.`,
        },
        {
          type: "intuition",
          title: "Lista de saltos vs. Régua contínua",
          text: r`Uma variável é **discreta** quando seus valores possíveis podem ser contados um a um (como $0, 1, 2, 3$ clientes na fila). Ela é **contínua** quando pode assumir qualquer número real num intervalo (como $1{,}742\dots$ metros de altura ou $3{,}81\dots$ segundos de espera).`,
        },
        {
          type: "formula",
          title: "Função de probabilidade vs. Função densidade",
          text: r`**Discreta:** função de probabilidade $p(x)=P(X=x)$, com $p(x)\ge 0$ e $\sum_x p(x)=1$.
**Contínua:** função densidade $f(x)\ge 0$, com $\int_{-\infty}^{+\infty} f(x)\,dx=1$, onde a probabilidade é a **área** sob a curva: $$P(a\le X\le b)=\int_a^b f(x)\,dx.$$`,
        },
        {
          type: "compare",
          title: "Discreta vs. Contínua: onde todo mundo escorrega",
          left: {
            label: "Variável Discreta p(x)",
            tone: "neutral",
            items: [
              r`$p(x)$ já é uma probabilidade: sempre $0 \le p(x) \le 1$.`,
              r`$P(X=a)$ pode ser positivo (ex.: $P(X=2)=0{,}3$).`,
              r`$P(X < 2)$ é **diferente** de $P(X \le 2)$ porque falta o ponto $2$.`,
            ],
          },
          right: {
            label: "Variável Contínua f(x)",
            tone: "neutral",
            items: [
              r`$f(x)$ **não é** probabilidade, é densidade (pode até ser $>1$, contanto que a área total seja $1$).`,
              r`Num ponto isolado, a área tem largura zero: $P(X=a)=0$ sempre!`,
              r`$P(X < 2)$ e $P(X \le 2)$ dão o **mesmo** valor.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Em variáveis contínuas, $P(X=a)=0$ não significa que o resultado $a$ é impossível — significa apenas que, entre infinitos números reais num intervalo, a fração de área concentrada num único ponto sem largura é zero.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Achando a constante de normalização e uma probabilidade contínua",
          open: true,
          statement: r`Uma variável contínua $X$ tem função densidade $f(x)=kx^2$ para $x\in[0,2]$ e $f(x)=0$ fora desse intervalo. Encontre $k$ e calcule $P(X<1)$.`,
          understand: r`Para $f(x)$ ser uma densidade válida, a área total sob o gráfico precisa valer $1$. Isso fixa o valor de $k$. Depois, $P(X<1)$ é a integral de $f(x)$ até $1$.`,
          steps: [
            r`**Use a condição de área total igual a $1$:** como $f(x)=0$ fora de $[0,2]$, integramos só de $0$ a $2$: $$\int_0^2 kx^2\,dx = k\left[\frac{x^3}{3}\right]_0^2 = k\cdot\frac{8}{3} = 1 \implies k = \frac{3}{8}.$$`,
            r`**Calcule $P(X<1)$ integrando $f(x)=\frac{3}{8}x^2$ de $0$ até $1$:** $$P(X<1)=\int_0^1 \frac{3}{8}x^2\,dx = \frac{3}{8}\left[\frac{x^3}{3}\right]_0^1 = \frac{3}{8}\cdot\frac{1}{3} = \frac{1}{8}.$$`,
          ],
          answer: r`$k=\dfrac{3}{8}$ e $P(X<1)=\dfrac{1}{8}$`,
          pitfalls: [
            r`Esquecer de conferir se $f(x)\ge 0$ no intervalo (aqui $k=\frac{3}{8}>0$ e $x^2\ge 0$, então está tudo certo).`,
          ],
          takeaway: r`Viu parâmetro desconhecido numa densidade? Primeiro passo: integre tudo e iguale a $1$.`,
        },
      ],
    },
    {
      id: "esperanca",
      title: "Esperança e variância",
      blocks: [
        {
          type: "text",
          text: r`Em vez de olhar para uma tabela inteira de probabilidades, muitas vezes queremos resumir uma variável aleatória com dois números: onde fica o seu **centro** (esperança) e o quanto os valores **variam** ao redor desse centro (variância).`,
        },
        {
          type: "intuition",
          title: "Centro de gravidade e espalhamento",
          text: r`A **esperança** $E[X]$ (também chamada de média $\mu$) é o ponto de equilíbrio de uma gangorra onde cada valor $x$ recebe peso $p(x)$. Já a **variância** $\operatorname{Var}(X)$ mede a média das distâncias ao quadrado até o centro: quanto maior a variância, mais imprevisível e espalhada é $X$.`,
        },
        {
          type: "formula",
          title: "Esperança, Variância e Desvio Padrão",
          text: r`$$E[X]=\begin{cases}\sum_x x\,p(x)&\text{(discreta)}\\[4pt]\int_{-\infty}^{+\infty} x\,f(x)\,dx&\text{(contínua)}\end{cases}$$
$$\operatorname{Var}(X)=E\big[(X-E[X])^2\big]=E[X^2]-\big(E[X]\big)^2,\qquad \sigma=\sqrt{\operatorname{Var}(X)}.$$ Na hora da prova, a fórmula de atalho $E[X^2]-(E[X])^2$ evita calcular desvios quebrados.`,
        },
        {
          type: "list",
          items: [
            r`**Transformação linear:** $E[aX+b]=a\,E[X]+b$ e $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$. Somar uma constante $b$ só desloca o gráfico para o lado, sem espalhar mais os pontos — por isso $b$ **some** da variância!`,
            r`**Soma de variáveis:** $E[X+Y]=E[X]+E[Y]$ vale **sempre** (mesmo sem independência).`,
            r`**Variância da soma e diferença (se $X,Y$ independentes):** $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$ e $\operatorname{Var}(X-Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$. Repare que as variâncias se **somam até na subtração**, porque $(-1)^2=+1$: incertezas independentes não se cancelam.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Esperança e variância pelo atalho",
          open: true,
          statement: r`Uma variável discreta $X$ assume os valores $1, 2, 3$ com probabilidades $0{,}2;\; 0{,}5;\; 0{,}3$. Calcule $E[X]$, $\operatorname{Var}(X)$ e $\operatorname{Var}(2X+5)$.`,
          understand: r`Primeiro achamos $E[X]$ e $E[X^2]$ somando cada valor (ou quadrado) multiplicado pela sua probabilidade; depois aplicamos o atalho $E[X^2]-(E[X])^2$ e a propriedade $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$.`,
          steps: [
            r`**Calcule $E[X]$:** $$E[X]=1\cdot 0{,}2 + 2\cdot 0{,}5 + 3\cdot 0{,}3 = 0{,}2 + 1{,}0 + 0{,}9 = 2{,}1.$$`,
            r`**Calcule $E[X^2]$** (elevando os valores de $X$ ao quadrado, mantendo as mesmas probabilidades): $$E[X^2]=1^2\cdot 0{,}2 + 2^2\cdot 0{,}5 + 3^2\cdot 0{,}3 = 0{,}2 + 2{,}0 + 2{,}7 = 4{,}9.$$`,
            r`**Use a fórmula da variância:** $$\operatorname{Var}(X)=E[X^2]-(E[X])^2 = 4{,}9 - (2{,}1)^2 = 4{,}9 - 4{,}41 = 0{,}49.$$`,
            r`**Aplique a propriedade linear em $2X+5$:** somar $5$ não muda a variância, e multiplicar por $2$ multiplica por $2^2=4$: $$\operatorname{Var}(2X+5)=2^2\operatorname{Var}(X)=4\cdot 0{,}49=1{,}96.$$`,
          ],
          answer: r`$E[X]=2{,}1$, $\operatorname{Var}(X)=0{,}49$ e $\operatorname{Var}(2X+5)=1{,}96$`,
          pitfalls: [
            r`Elevar a probabilidade ao quadrado na hora de calcular $E[X^2]$! Só os valores $x$ vão ao quadrado; $p(x)$ permanece igual.`,
            r`Obter variância negativa: se deu menor que $0$, você trocou a ordem de $E[X^2]-(E[X])^2$ ou errou alguma soma.`,
          ],
          takeaway: r`A variância nunca pode ser negativa, e constantes somadas desaparecem dentro de $\operatorname{Var}$.`,
        },
        {
          type: "checkpoint",
          question: r`Se $X$ e $Y$ são independentes com $\operatorname{Var}(X)=4$ e $\operatorname{Var}(Y)=1$, quanto vale $\operatorname{Var}(2X - Y + 10)$?`,
          options: [
            {
              label: r`$7$`,
              feedback: r`Quase! Você lembrou que o $+10$ some e que o sinal de menos vira $+1$, mas esqueceu de elevar o coeficiente $2$ ao quadrado: $\operatorname{Var}(2X) = 2^2\operatorname{Var}(X) = 16$.`,
            },
            {
              label: r`$15$`,
              feedback: r`Cuidado com o sinal de menos! Como $\operatorname{Var}(-Y) = (-1)^2\operatorname{Var}(Y) = +\operatorname{Var}(Y)$, a variância de $Y$ **soma**, não subtrai.`,
            },
            {
              label: r`$17$`,
              correct: true,
              feedback: r`Exato! O $+10$ some, o $2$ vira $2^2=4$ e o $-1$ vira $(-1)^2=1$: $4\cdot 4 + 1\cdot 1 = 17$.`,
            },
          ],
        },
      ],
    },
    {
      id: "distribuicoes",
      title: "Distribuições principais e como escolher",
      blocks: [
        {
          type: "text",
          text: r`Em vez de deduzir $p(x)$, $E[X]$ e $\operatorname{Var}(X)$ do zero toda vez, reconhecemos os cinco modelos clássicos que aparecem o tempo todo na engenharia, computação e estatística.`,
        },
        {
          type: "recipe",
          title: "Como bater o olho no enunciado e escolher o modelo",
          steps: [
            r`**Binomial $(n,p)$:** há um número fixo $n$ de tentativas independentes, cada uma com chance $p$ de sucesso (ex.: jogar uma moeda $10$ vezes e contar as caras).`,
            r`**Poisson $(\lambda)$:** conta eventos raros ou aleatórios num intervalo contínuo de tempo/espaço com taxa média $\lambda$ conhecida (ex.: $3$ ligações por hora).`,
            r`**Uniforme $[a,b]$:** variável contínua onde todos os intervalos de mesmo tamanho dentro de $[a,b]$ têm a mesma chance.`,
            r`**Exponencial $(\lambda)$:** variável contínua que mede o **tempo de espera** até o próximo evento ocorrer (a contrapartida contínua da Poisson).`,
            r`**Normal $(\mu,\sigma)$:** curva em sino simétrica, com média $\mu$ e desvio padrão $\sigma$ dados no enunciado.`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Binomial** $X\sim\text{Bin}(n,p)$: $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$, com $E[X]=np$ e $\operatorname{Var}(X)=np(1-p)$. (Para $n=1$, chama-se **Bernoulli**.)`,
            r`**Poisson** $X\sim\text{Pois}(\lambda)$: $P(X=k)=\dfrac{e^{-\lambda}\lambda^k}{k!}$ ($k=0,1,2,\dots$), com $E[X]=\lambda$ e $\operatorname{Var}(X)=\lambda$.`,
            r`**Uniforme** $X\sim U(a,b)$: $f(x)=\dfrac{1}{b-a}$ em $[a,b]$, com $E[X]=\dfrac{a+b}{2}$ e $\operatorname{Var}(X)=\dfrac{(b-a)^2}{12}$.`,
            r`**Exponencial** $X\sim\text{Exp}(\lambda)$: $f(x)=\lambda e^{-\lambda x}$ ($x\ge 0$), $P(X>t)=e^{-\lambda t}$, com $E[X]=\dfrac{1}{\lambda}$ e $\operatorname{Var}(X)=\dfrac{1}{\lambda^2}$. **Não tem memória:** $P(X>s+t\mid X>s)=P(X>t)$.`,
            r`**Normal** $X\sim\mathcal N(\mu,\sigma^2)$: padronize transformando $X$ em $Z=\dfrac{X-\mu}{\sigma}\sim\mathcal N(0,1)$ para consultar a tabela da Normal padrão.`,
          ],
        },
        {
          type: "formula",
          title: "Padronização e valores da Normal para guardar",
          text: r`$$Z=\frac{X-\mu}{\sigma}\quad\text{(mede quantos desvios padrão }X\text{ está longe da média }\mu\text{)}$$
Referências rápidas da Normal padrão: $P(|Z|<1)\approx 68\%$, $\;P(|Z|<1{,}96)\approx 95\%$, $\;P(|Z|<2{,}576)\approx 99\%\;$ e $\;P(Z<2)\approx 0{,}9772$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Padronizando uma distribuição Normal",
          open: true,
          statement: r`As notas de um teste seguem uma distribuição Normal com média $\mu=50$ e desvio padrão $\sigma=10$. Qual a probabilidade de um aluno sorteado tirar mais de $70$? (Dado: $P(Z<2)=0{,}9772$.)`,
          understand: r`A tabela só dá valores para a Normal padrão $Z\sim\mathcal N(0,1)$. Então primeiro traduzimos $X=70$ para a escala de $Z$ usando $Z=\dfrac{X-\mu}{\sigma}$, e depois usamos o complementar porque a tabela dá $P(Z<z)$.`,
          steps: [
            r`**Padronize o corte $x=70$:** subtraia a média e divida pelo desvio padrão: $$z = \frac{70 - 50}{10} = 2.$$ Isso significa que $70$ está exatamente $2$ desvios padrão acima da média.`,
            r`**Reescreva a probabilidade em termos de $Z$:** $$P(X > 70) = P(Z > 2).$$`,
            r`**Use o complementar com o valor da tabela:** $$P(Z > 2) = 1 - P(Z < 2) = 1 - 0{,}9772 = 0{,}0228 \approx 2{,}28\%.$$`,
          ],
          answer: r`$0{,}0228$ (cerca de $2{,}28\%$)`,
          pitfalls: [
            r`Esquecer de fazer $1 - 0{,}9772$ quando a pergunta pede $X > 70$ (cauda direita) e responder $0{,}9772$ direto.`,
          ],
          takeaway: r`Desenhe mentalmente o sino antes de responder: se o corte $70$ está à direita da média $50$, $P(X>70)$ tem que ser menor que $50\%$.`,
        },
        {
          type: "checkpoint",
          question: r`Num pronto-socorro chegam, em média, $4$ pacientes por hora, de forma independente. Qual distribuição modela melhor o **número de pacientes** que chegam na próxima hora?`,
          options: [
            {
              label: r`Exponencial com $\lambda = 4$`,
              feedback: r`Quase! A Exponencial modela o **tempo de espera** contínuo até o próximo paciente (em horas ou minutos), não a contagem discreta de quantos chegaram.`,
            },
            {
              label: r`Poisson com $\lambda = 4$`,
              correct: true,
              feedback: r`Isso! Quando contamos o número discreto de ocorrências ($0, 1, 2, \dots$) num intervalo de tempo a partir de uma taxa média $\lambda$, usamos a distribuição de Poisson.`,
            },
            {
              label: r`Binomial com $n=4$`,
              feedback: r`Na Binomial precisaríamos de um limite máximo fixo $n$ de tentativas. Aqui podem chegar $5, 6, 10\dots$ pacientes na hora, então não há $n$ fixo.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$X$ vale $1,2,3$ com probabilidades $0{,}2;\ 0{,}5;\ 0{,}3$. Calcule $E[X]$.`, r`$\sum xp(x)$.`, [r`$0{,}2+1+0{,}9$.`], r`$2{,}1$`),
      ex(r`$p(x)=\frac x6$, para $x=1,2,3$, é uma função de probabilidade?`, r`Some.`, [r`$\frac{1+2+3}{6}=1$ e todos são positivos.`], r`Sim`),
      ex(r`Bernoulli com $p=0{,}3$: esperança e variância.`, r`$E=p$, $\operatorname{Var}=p(1-p)$.`, [r`$0{,}3$ e $0{,}3\cdot0{,}7$.`], r`$0{,}3$ e $0{,}21$`),
      ex(r`Binomial com $n=10$ e $p=0{,}5$: $E[X]$?`, r`$np$.`, [r`$10\cdot0{,}5$.`], r`$5$`),
      ex(r`$f(x)=2x$ em $[0,1]$. Calcule $P\left(X<\frac12\right)$.`, r`Integre a densidade.`, [r`$\int_0^{1/2}2x\,dx=\frac14$.`], r`$\frac14$`),
    ],
    [
      ex(r`Variância do $X$ do exercício 1.`, r`$E[X^2]-(E[X])^2$.`, [r`$E[X^2]=4{,}9$; $4{,}9-4{,}41$.`], r`$0{,}49$`),
      ex(r`Binomial $n=4$, $p=\frac12$: $P(X=2)$?`, r`$\binom42\left(\frac12\right)^4$.`, [r`$\frac{6}{16}$.`], r`$\frac38$`),
      ex(r`Poisson com $\lambda=2$: $P(X=0)$?`, r`$e^{-\lambda}$.`, [r`$e^{-2}$.`], r`$\approx0{,}135$`),
      ex(r`Uniforme em $[0,10]$: $P(2<X<5)$, $E[X]$ e $\operatorname{Var}(X)$.`, r`Fórmulas da uniforme.`, [r`$\frac{3}{10}$; $5$; $\frac{100}{12}$.`], r`$0{,}3$; $5$; $\frac{25}{3}$`),
      ex(r`$E[X]=4$ e $\operatorname{Var}(X)=1$. Calcule $E[2X+3]$ e $\operatorname{Var}(2X+3)$.`, r`Propriedades.`, [r`$2\cdot4+3$; $2^2\cdot1$.`], r`$11$ e $4$`),
    ],
    [
      ex(r`$f(x)=kx^2$ em $[0,2]$. Ache $k$ e $E[X]$.`, r`$\int f=1$.`, [r`$k\cdot\frac83=1\Rightarrow k=\frac38$.`, r`$E=\int_0^2x\cdot\frac38x^2dx=\frac38\cdot\frac{16}{4}$.`], r`$k=\frac38$, $E[X]=\frac32$`),
      ex(r`Exponencial com $\lambda=0{,}5$: $P(X>2)$ e média.`, r`$P(X>t)=e^{-\lambda t}$.`, [r`$e^{-1}$; $\frac1{0{,}5}$.`], r`$\approx0{,}368$; média $2$`),
      ex(r`$X$ normal com $\mu=50$, $\sigma=10$. $P(X>70)$? ($P(Z<2)=0{,}9772$.)`, r`Padronize.`, [r`$Z=\frac{70-50}{10}=2$; $1-0{,}9772$.`], r`$\approx0{,}0228$`),
      ex(r`Binomial $n=5$, $p=0{,}2$: $P(X\ge1)$?`, r`Complementar.`, [r`$1-0{,}8^5=1-0{,}32768$.`], r`$0{,}67232$`),
      ex(r`Chegam em média $3$ ligações por hora (Poisson). $P(\text{no máximo }1\text{ ligação})$?`, r`$P(0)+P(1)$.`, [r`$e^{-3}(1+3)$.`], r`$4e^{-3}\approx0{,}199$`),
    ],
    [
      ex(r`Mostre que a exponencial não tem memória: $P(X>s+t\mid X>s)=P(X>t)$.`, r`Use $P(X>t)=e^{-\lambda t}$.`, [r`$\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$.`], r`Vale`),
      ex(r`Mostre que $\operatorname{Var}(X)=E[X^2]-(E[X])^2$.`, r`Expanda $E[(X-\mu)^2]$.`, [r`$E[X^2-2\mu X+\mu^2]=E[X^2]-2\mu^2+\mu^2$.`], r`$E[X^2]-\mu^2$`),
      ex(r`$X$ e $Y$ independentes, com variâncias $2$ e $3$. Calcule $\operatorname{Var}(X+Y)$ e $\operatorname{Var}(X-Y)$.`, r`As variâncias se somam nos dois casos.`, [r`$2+3$ e $2+(-1)^2\cdot3$.`], r`$5$ e $5$`),
      ex(r`$X$ normal com $\mu=100$, $\sigma=15$. Ache $c$ com $P(X<c)=0{,}975$.`, r`$z=1{,}96$.`, [r`$c=100+1{,}96\cdot15$.`], r`$c=129{,}4$`),
      ex(r`Em média, quantos lançamentos de um dado são precisos até sair o primeiro $6$?`, r`Geométrica: $E=\frac1p$.`, [r`$p=\frac16$.`], r`$6$`),
    ],
  ],
  moreTopics: [],
};

export const estatisticaDescritiva: Lesson = {
  slug: "estatistica",
  title: "Estatística",
  summary: "Medidas de posição e dispersão, quartis, outliers, correlação e reta de regressão.",
  goals: [
    "Calcular média, mediana e moda",
    "Calcular variância, desvio padrão e coeficiente de variação",
    "Achar quartis e identificar outliers",
    "Calcular correlação e a reta de mínimos quadrados",
  ],
  sections: [
    {
      id: "posicao",
      title: "Medidas de posição",
      blocks: [
        {
          type: "text",
          text: r`Quando você coleta centenas de notas, salários ou tempos de resposta, olhar a lista inteira não ajuda muito. O primeiro passo da estatística descritiva é resumir onde os dados estão concentrados usando uma **medida de posição**.`,
        },
        {
          type: "formula",
          title: "Média aritmética e ponderada",
          text: r`$$\bar x=\frac{1}{n}\sum_{i=1}^n x_i,\qquad \bar x_p=\frac{\sum w_i x_i}{\sum w_i}.$$ Na média ponderada, cada valor $x_i$ é multiplicado pelo seu peso (ou frequência) $w_i$, dividindo no final pela soma dos pesos.`,
        },
        {
          type: "list",
          items: [
            r`**Mediana:** coloque os dados **em ordem crescente**. Se $n$ for ímpar, é o elemento exatamente do meio; se $n$ for par, é a média dos dois elementos centrais.`,
            r`**Moda:** o valor (ou categoria) que aparece com maior frequência — útil inclusive para dados não numéricos, como cor ou marca.`,
          ],
        },
        {
          type: "compare",
          title: "Média vs. Mediana: qual escolher?",
          left: {
            label: "Use a Média quando...",
            tone: "neutral",
            items: [
              r`Os dados são relativamente simétricos e sem valores absurdos.`,
              r`Você precisa somar ou combinar médias de grupos ponderando pelos tamanhos.`,
            ],
          },
          right: {
            label: "Use a Mediana quando...",
            tone: "good",
            items: [
              r`Existem valores extremos (outliers) puxando a lista — como salários, preços de imóveis ou tempos de atendimento.`,
              r`Em $1, 2, 3, 4, 100$, a média dá $22$, mas a mediana é $3$ (muito mais fiel ao grupo).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Erro clássico: calcular a mediana sem **ordenar** os números antes! Na lista $3, 1, 4, 1, 5$, o número do meio na ordem de chegada é $4$, mas ordenando fica $1, 1, 3, 4, 5$ e a mediana correta é $3$.`,
        },
      ],
    },
    {
      id: "dispersao",
      title: "Medidas de dispersão",
      blocks: [
        {
          type: "text",
          text: r`Duas turmas podem ter exatamente a mesma média $7{,}0$: numa delas todo mundo tirou entre $6{,}5$ e $7{,}5$; na outra metade tirou $4{,}0$ e metade tirou $10{,}0$. Para enxergar essa diferença, precisamos medir o **espalhamento** em torno da média.`,
        },
        {
          type: "intuition",
          title: "Por que elevar os desvios ao quadrado?",
          text: r`Se você tentar medir o espalhamento apenas somando os desvios $(x_i-\bar x)$, o resultado dá **zero sempre** — os desvios acima e abaixo da média se cancelam. Elevar ao quadrado deixa tudo positivo e penaliza mais quem foge longe do centro. Depois tiramos a raiz quadrada (desvio padrão) para voltar à unidade original dos dados.`,
        },
        {
          type: "formula",
          title: "Variância, Desvio Padrão e Coeficiente de Variação",
          text: r`Populacional: $\sigma^2=\dfrac{1}{n}\sum_{i=1}^n(x_i-\bar x)^2$. Amostral:
$$s^2=\frac{1}{n-1}\sum_{i=1}^n(x_i-\bar x)^2,\qquad s=\sqrt{s^2},\qquad CV=\frac{s}{\bar x}.$$`,
        },
        {
          type: "text",
          text: r`Por que dividimos por $n-1$ na amostra? Porque a média amostral $\bar x$ fica sempre um pouco mais perto dos pontos da própria amostra do que a média real da população. Dividir por $n$ daria uma variância sistematicamente menor; dividir por $n-1$ corrige esse viés. Já o **Coeficiente de Variação** $CV=\frac{s}{\bar x}$ (geralmente em porcentagem) tira a unidade de medida e permite comparar, por exemplo, a dispersão de alturas em metros com pesos em quilos.`,
        },
        {
          type: "list",
          items: [
            r`**Somar uma constante $c$** a todos os dados soma $+c$ na média, mas **não altera** a variância nem o desvio padrão (você só deslizou a nuvem inteira).`,
            r`**Multiplicar todos os dados por $k>0$** multiplica a média e o desvio padrão por $k$, e multiplica a variância por $k^2$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Variância amostral e CV passo a passo",
          open: true,
          statement: r`Calcule a variância amostral $s^2$, o desvio padrão $s$ e o coeficiente de variação dos dados $2, 4, 6, 8$.`,
          understand: r`Como o enunciado pede a variância **amostral**, calculamos primeiro $\bar x$, depois os desvios $(x_i-\bar x)$, elevamos ao quadrado, somamos tudo e dividimos por $n-1 = 3$.`,
          steps: [
            r`**Calcule a média ($\bar x$):** $$\bar x = \frac{2+4+6+8}{4} = \frac{20}{4} = 5.$$`,
            r`**Calcule os desvios em relação a $5$:** $2-5=-3$, $\;4-5=-1$, $\;6-5=1$, $\;8-5=3$. (Repare que a soma $-3-1+1+3=0$, ótimo teste para conferir a média!)`,
            r`**Eleve ao quadrado e some:** $$(-3)^2 + (-1)^2 + 1^2 + 3^2 = 9 + 1 + 1 + 9 = 20.$$`,
            r`**Divida por $n-1=3$ e tire a raiz:** $$s^2 = \frac{20}{3} \approx 6{,}67,\qquad s = \sqrt{\frac{20}{3}} \approx 2{,}58.$$`,
            r`**Calcule o coeficiente de variação:** $$CV = \frac{s}{\bar x} \approx \frac{2{,}58}{5} \approx 0{,}516 = 51{,}6\%.$$`,
          ],
          answer: r`$s^2 \approx 6{,}67$, $s \approx 2{,}58$ e $CV \approx 51{,}6\%$`,
          pitfalls: [
            r`Dividir por $n=4$ quando o exercício pede variância *amostral* ($s^2$ divide por $n-1$; só a *populacional* $\sigma^2$ divide por $n$).`,
          ],
          takeaway: r`Confira sempre se a soma dos desvios dá zero antes de elevar ao quadrado — evita carregar erro de média para o resto da conta.`,
        },
        {
          type: "checkpoint",
          question: r`Uma lista de salários tem média $3000$ e desvio padrão $400$. Se todos os funcionários receberem um aumento fixo de $500$ reais, o que acontece com a média e com o desvio padrão?`,
          options: [
            {
              label: r`Ambos aumentam em $500$`,
              feedback: r`A média aumenta $500$, mas a diferença entre o maior e o menor salário continua exatamente a mesma — os dados não se espalharam mais.`,
            },
            {
              label: r`A média passa para $3500$ e o desvio padrão continua $400$`,
              correct: true,
              feedback: r`Perfeito! Somar uma constante desloca a média no mesmo valor, mas não altera as distâncias dos pontos em relação à média — logo $s$ fica igual.`,
            },
            {
              label: r`A média continua $3000$ e o desvio padrão sobe`,
              feedback: r`Quando todo mundo ganha $+500$, a média também sobe $+500$. Só a dispersão (desvio padrão e variância) fica intacta.`,
            },
          ],
        },
      ],
    },
    {
      id: "quartis",
      title: "Quartis e outliers",
      blocks: [
        {
          type: "text",
          text: r`Assim como a média sofre com valores extremos, o desvio padrão também infla muito quando aparece um ponto fora da curva. Para analisar dados assimétricos e detectar **outliers** (valores discrepantes) de forma objetiva, usamos os quartis.`,
        },
        {
          type: "intuition",
          title: "Três cortes dividindo os dados em 4 fatias",
          text: r`Com os dados em ordem crescente, a mediana $Q_2$ corta o conjunto ao meio ($50\%$ para cada lado). O primeiro quartil $Q_1$ é a mediana da metade de baixo (marca os $25\%$), e o terceiro quartil $Q_3$ é a mediana da metade de cima (marca os $75\%$). A caixa do boxplot vai de $Q_1$ até $Q_3$ e guarda os **$50\%$ centrais** dos dados.`,
        },
        {
          type: "formula",
          title: "Amplitude interquartil (AIQ) e regra dos outliers",
          text: r`$$AIQ = Q_3 - Q_1$$ Um dado $x$ é considerado **outlier** (discrepante) pela regra padrão do boxplot se cair fora dos limites: $$x < Q_1 - 1{,}5\,AIQ \qquad\text{ou}\qquad x > Q_3 + 1{,}5\,AIQ.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Testando se um valor é outlier",
          open: true,
          statement: r`Em um conjunto de dados, $Q_1=10$ e $Q_3=20$. Determine os limites de detecção de outliers e verifique se o valor $40$ é discrepante.`,
          understand: r`Basta calcular a largura da caixa central ($AIQ = Q_3 - Q_1$) e somar/subtrair $1{,}5\,AIQ$ nas extremidades $Q_3$ e $Q_1$.`,
          steps: [
            r`**Calcule a amplitude interquartil:** $AIQ = Q_3 - Q_1 = 20 - 10 = 10$.`,
            r`**Calcule as duas cercas (limites):**
- Limite inferior: $Q_1 - 1{,}5\,AIQ = 10 - 1{,}5\cdot 10 = 10 - 15 = -5$.
- Limite superior: $Q_3 + 1{,}5\,AIQ = 20 + 1{,}5\cdot 10 = 20 + 15 = 35$.`,
            r`**Compare $40$ com os limites:** como $40 > 35$, o valor $40$ está além da cerca superior e é classificado como outlier.`,
          ],
          answer: r`Limites $[-5,\,35]$; sim, $40$ é outlier`,
          takeaway: r`A regra de $1{,}5\,AIQ$ não usa média nem desvio padrão, por isso ela mesma não é enganada pelos outliers que está tentando encontrar.`,
        },
      ],
    },
    {
      id: "correlacao",
      title: "Correlação e regressão",
      blocks: [
        {
          type: "text",
          text: r`Até agora olhamos para uma variável de cada vez. Na prática, queremos saber se duas variáveis andam juntas — por exemplo, horas de estudo e nota, ou área do apartamento e preço — e qual reta melhor descreve essa relação.`,
        },
        {
          type: "intuition",
          title: "Como o sinal dos desvios revela a tendência",
          text: r`Olhe para o produto $(x_i-\bar x)(y_i-\bar y)$: quando $x_i$ está acima da média $\bar x$ e $y_i$ também está acima de $\bar y$, os dois parênteses são positivos (produto $>0$). Se quando um sobe o outro desce, têm sinais opostos (produto $<0$). Dividindo pela dispersão de $x$ e de $y$, normalizamos o resultado para sempre caber entre $-1$ e $+1$.`,
        },
        {
          type: "formula",
          title: "Correlação linear de Pearson (r)",
          text: r`$$r=\frac{\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum_{i=1}^n(x_i-\bar x)^2\,\sum_{i=1}^n(y_i-\bar y)^2}},\qquad -1\le r\le 1.$$
- $r$ perto de $+1$: relação linear forte e crescente.
- $r$ perto de $-1$: relação linear forte e decrescente.
- $r$ perto de $0$: ausência de relação **linear**.`,
        },
        {
          type: "formula",
          title: "Reta de regressão por mínimos quadrados",
          text: r`$$\hat y = a + bx,\qquad b=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad a=\bar y - b\bar x.$$ A fórmula $a=\bar y - b\bar x$ garante que a melhor reta sempre passa pelo ponto central $(\bar x, \bar y)$ dos dados.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Encontrando a reta de regressão",
          open: true,
          statement: r`Encontre a reta de regressão $\hat y = a + bx$ para os pontos $(1,2)$, $(2,3)$ e $(3,5)$.`,
          understand: r`Para calcular $b$ e $a$, encontramos primeiro as médias $\bar x$ e $\bar y$, montamos os desvios $(x_i-\bar x)$ e $(y_i-\bar y)$, e substituímos nas fórmulas de $b$ e $a$.`,
          steps: [
            r`**Calcule as médias:** $\bar x = \dfrac{1+2+3}{3} = 2$ e $\bar y = \dfrac{2+3+5}{3} = \dfrac{10}{3}$.`,
            r`**Calcule os desvios:**
- $dx = (1-2,\, 2-2,\, 3-2) = (-1,\, 0,\, 1)$.
- $dy = \left(2-\frac{10}{3},\, 3-\frac{10}{3},\, 5-\frac{10}{3}\right) = \left(-\frac{4}{3},\, -\frac{1}{3},\, \frac{5}{3}\right)$.`,
            r`**Calcule o numerador e o denominador de $b$:**
- $\sum dx_i\,dy_i = (-1)\left(-\frac{4}{3}\right) + 0 + 1\cdot\frac{5}{3} = \frac{4}{3} + \frac{5}{3} = 3$.
- $\sum dx_i^2 = (-1)^2 + 0^2 + 1^2 = 2$.`,
            r`**Encontre $b$ e $a$:** $$b = \frac{3}{2} = 1{,}5,\qquad a = \bar y - b\bar x = \frac{10}{3} - 1{,}5\cdot 2 = \frac{10}{3} - 3 = \frac{1}{3}.$$`,
          ],
          answer: r`$\hat y = \dfrac{1}{3} + 1{,}5x$`,
          takeaway: r`Tanto $r$ quanto $b$ usam o mesmo numerador $\sum(x_i-\bar x)(y_i-\bar y)$, então $r$ e $b$ têm sempre o mesmo sinal.`,
        },
        {
          type: "warning",
          text: r`Dois alertas clássicos: **(1) Correlação não é causalidade** — vendas de sorvete e afogamentos têm correlação positiva porque ambos sobem no verão, não porque sorvete cause afogamento. **(2) $r=0$ não significa sem relação** — pontos numa parábola simétrica como $(-2,4),(-1,1),(0,0),(1,1),(2,4)$ têm relação exata $y=x^2$, mas dão $r=0$ porque não há tendência de *reta*.`,
        },
        {
          type: "checkpoint",
          question: r`Num conjunto de dados $(x_i, y_i)$, obteve-se $r = -0{,}94$. O que esse número indica?`,
          options: [
            {
              label: r`Quase não existe relação entre $x$ e $y$ porque o valor é negativo`,
              feedback: r`Não! O sinal negativo indica apenas a *direção* (quando $x$ sobe, $y$ desce). A força da relação vem de $|r|$ estar perto de $1$.`,
            },
            {
              label: r`Existe uma relação linear forte e decrescente entre $x$ e $y$`,
              correct: true,
              feedback: r`Correto! Como $-0{,}94$ está muito próximo de $-1$, os pontos se alinham bem perto de uma reta com inclinação negativa.`,
            },
            {
              label: r`Aumentar $x$ causa diretamente a queda de $y$`,
              feedback: r`Correlação forte não prova relação de causa e efeito — pode haver uma terceira variável influenciando as duas.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Média de $2,4,6,8$.`, r`Some e divida por $4$.`, [r`$\frac{20}{4}$.`], r`$5$`),
      ex(r`Mediana de $3,1,4,1,5$.`, r`Ordene.`, [r`$1,1,3,4,5$.`], r`$3$`),
      ex(r`Moda de $2,3,3,5,7$.`, r`O mais frequente.`, [r`$3$ aparece duas vezes.`], r`$3$`),
      ex(r`Amplitude de dados que vão de $2$ a $10$.`, r`Máximo menos mínimo.`, [r`$10-2$.`], r`$8$`),
      ex(r`Mediana de $1,2,3,4$.`, r`$n$ par: média dos dois do meio.`, [r`$\frac{2+3}{2}$.`], r`$2{,}5$`),
    ],
    [
      ex(r`Variância e desvio padrão amostrais de $2,4,6,8$.`, r`Divida por $n-1$.`, [r`$\frac{20}{3}$.`], r`$s^2\approx6{,}67$; $s\approx2{,}58$`),
      ex(r`Variância populacional dos mesmos dados.`, r`Divida por $n$.`, [r`$\frac{20}{4}$.`], r`$5$`),
      ex(r`Média ponderada: nota $6$ (peso $2$) e nota $8$ (peso $3$).`, r`$\frac{\sum w_ix_i}{\sum w_i}$.`, [r`$\frac{12+24}{5}$.`], r`$7{,}2$`),
      ex(r`Quartis de $1,2,\dots,9$ e a amplitude interquartil.`, r`$Q_2=5$; mediana de cada metade.`, [r`$Q_1=$ mediana de $1..4=2{,}5$; $Q_3=$ mediana de $6..9=7{,}5$.`], r`$Q_1=2{,}5$, $Q_2=5$, $Q_3=7{,}5$; $AIQ=5$`),
      ex(r`Média $50$ e desvio padrão $5$. Coeficiente de variação?`, r`$\frac{s}{\bar x}$.`, [r`$\frac5{50}$.`], r`$10\%$`),
    ],
    [
      ex(r`Valores $1$ (freq. $2$), $2$ (freq. $5$), $3$ (freq. $3$). Média e mediana.`, r`$n=10$; a mediana é a média do 5º e 6º.`, [r`Média: $\frac{2+10+9}{10}=2{,}1$.`, r`Ordenados: $1,1,2,2,2,2,2,3,3,3$; 5º e 6º valem $2$.`], r`Média $2{,}1$; mediana $2$`),
      ex(r`Soma-se $10$ a todos os dados. O que acontece com a média e a variância?`, r`Deslocar não espalha.`, [r`A média aumenta $10$; os desvios não mudam.`], r`Média $+10$; variância igual`),
      ex(r`Multiplicam-se todos os dados por $2$. E agora?`, r`Escala.`, [r`Média e $s$ dobram; variância $\times4$.`], r`Média $\times2$, $s\times2$, variância $\times4$`),
      ex(r`$Q_1=10$ e $Q_3=20$. O valor $40$ é outlier?`, r`Limites $Q_1-1{,}5AIQ$ e $Q_3+1{,}5AIQ$.`, [r`$AIQ=10$; limite superior $20+15=35$.`], r`Sim ($40>35$)`),
      ex(r`Correlação entre $x=(1,2,3)$ e $y=(2,4,6)$.`, r`É uma reta exata?`, [r`$y=2x$: relação linear perfeita e crescente.`], r`$r=1$`),
    ],
    [
      ex(r`Correlação entre $x=(1,2,3)$ e $y=(3,1,2)$.`, r`Desvios e a fórmula.`, [r`$dx=(-1,0,1)$, $dy=(1,-1,0)$; $\sum dx\,dy=-1$; $\sum dx^2=\sum dy^2=2$.`], r`$r=-0{,}5$`),
      ex(r`Mostre que $\sum(x_i-\bar x)=0$.`, r`$\sum x_i=n\bar x$.`, [r`$\sum x_i-n\bar x=n\bar x-n\bar x$.`], r`$0$`),
      ex(r`Turma A: $10$ alunos, média $6$. Turma B: $30$ alunos, média $8$. Média geral?`, r`Ponderada pelos tamanhos.`, [r`$\frac{60+240}{40}$.`], r`$7{,}5$`),
      ex(r`Dados $1,2,3,4,100$: média e mediana. Qual representa melhor?`, r`Efeito do valor extremo.`, [r`Média $22$; mediana $3$.`], r`A mediana ($3$)`),
      ex(r`Reta de regressão para $x=(1,2,3)$ e $y=(2,3,5)$.`, r`$b=\frac{\sum dx\,dy}{\sum dx^2}$.`, [r`$\bar x=2$, $\bar y=\frac{10}{3}$; $\sum dx\,dy=3$, $\sum dx^2=2$: $b=1{,}5$.`, r`$a=\frac{10}{3}-3=\frac13$.`], r`$y=\frac13+1{,}5x$`),
    ],
  ],
  moreTopics: [],
};

export const estimadores: Lesson = {
  slug: "estimadores-e-intervalo-de-confianca",
  title: "Estimadores e Intervalo de Confiança",
  summary: "Estimar a média e a proporção da população, com margem de erro.",
  goals: [
    "Entender estimador, viés e erro padrão",
    "Usar o Teorema Central do Limite",
    "Montar intervalos de confiança para média e proporção",
    "Calcular o tamanho de amostra necessário",
  ],
  sections: [
    {
      id: "estimadores",
      title: "Estimadores",
      blocks: [
        {
          type: "text",
          text: r`Na vida real quase nunca conseguimos medir a população inteira — ninguém entrevista $150$ milhões de eleitores nem quebra todas as lâmpadas de uma fábrica para testar a duração. Por isso sorteamos uma **amostra** de tamanho $n$ e usamos um **estimador** (uma fórmula calculada com a amostra) para dar o melhor palpite sobre o parâmetro desconhecido da população.`,
        },
        {
          type: "intuition",
          title: "O alvo e os dardos",
          text: r`Imagine atirar dardos em um alvo (o parâmetro verdadeiro $\mu$). Um estimador é **não viesado** quando a média dos dardos acerta o centro do alvo, sem puxar sistematicamente para cima ou para baixo. Já a **variância** (e o **erro padrão**) mede o quão agrupados ou espalhados os dardos caem quando repetimos a amostragem.`,
        },
        {
          type: "list",
          items: [
            r`**Estimadores principais:** a média amostral $\bar X$ estima $\mu$; a proporção amostral $\hat p$ estima $p$; a variância amostral $s^2$ (com $n-1$) estima $\sigma^2$.`,
            r`**Não viesado:** $E[\bar X]=\mu$ e $E[s^2]=\sigma^2$ (é justamente para garantir $E[s^2]=\sigma^2$ que dividimos $s^2$ por $n-1$).`,
            r`**Erro padrão:** é o desvio padrão do próprio estimador. Para $\bar X$, vale $EP(\bar X)=\dfrac{\sigma}{\sqrt n}$ — quanto maior a amostra $n$, menor a oscilação da média amostral.`,
            r`**Erro quadrático médio:** $EQM=\operatorname{Var}+\text{viés}^2$, que combina precisão e acurácia para comparar dois estimadores diferentes.`,
          ],
        },
        {
          type: "formula",
          title: "Teorema Central do Limite (TCL)",
          text: r`Para $n$ grande (regra prática: $n\ge 30$), a média amostral $\bar X$ segue aproximadamente uma distribuição Normal: $$\bar X \approx \mathcal N\!\left(\mu,\ \frac{\sigma^2}{n}\right)\qquad\text{logo}\qquad Z=\frac{\bar X-\mu}{\sigma/\sqrt n}\approx\mathcal N(0,1),$$ **qualquer que seja** o formato da distribuição da população original (desde que $\sigma$ seja finito).`,
        },
        {
          type: "text",
          text: r`O TCL explica por que a Normal aparece em todo lugar: mesmo se os dados individuais tiverem uma distribuição torta ou uniforme, a *média* de $30$ ou mais medições independentes acaba formando a curva em sino ao redor de $\mu$.`,
        },
        {
          type: "checkpoint",
          question: r`Uma população tem desvio padrão $\sigma=12$. Passando o tamanho da amostra de $n=9$ para $n=36$, o que acontece com o erro padrão da média $\bar X$?`,
          options: [
            {
              label: r`Cai pela metade (vai de $4$ para $2$)`,
              correct: true,
              feedback: r`Exato! Como o erro padrão é $\frac{\sigma}{\sqrt n}$, temos $\frac{12}{\sqrt{9}}=4$ e $\frac{12}{\sqrt{36}}=2$: quadruplicar $n$ corta o erro padrão pela metade.`,
            },
            {
              label: r`Fica $4$ vezes menor (vai de $4$ para $1$)`,
              feedback: r`Cuidado com a raiz quadrada! No denominador vai $\sqrt n$, não $n$: $\sqrt{36}=6$ é o dobro de $\sqrt{9}=3$.`,
            },
            {
              label: r`Não muda, porque $\sigma=12$ é fixo na população`,
              feedback: r`$\sigma$ é fixo, mas o erro padrão da média é $\frac{\sigma}{\sqrt n}$. Amostras maiores deixam a média $\bar X$ bem mais estável.`,
            },
          ],
        },
      ],
    },
    {
      id: "ic",
      title: "Intervalos de confiança",
      blocks: [
        {
          type: "text",
          text: r`Dizer apenas "a média da amostra deu $50$" é incompleto: será que $50$ está a $0{,}1$ ou a $10$ unidades da média real? Um **Intervalo de Confiança (IC)** resolve isso entregando uma faixa de valores plausíveis no formato: $$\text{estimativa pontual} \pm \text{fator crítico}\times\text{erro padrão}.$$`,
        },
        {
          type: "recipe",
          title: "Qual fórmula de IC usar na prova?",
          steps: [
            r`**Quer estimar a média $\mu$ e conhece o $\sigma$ da população?** Use a Normal ($z$).`,
            r`**Quer estimar a média $\mu$, mas só tem o desvio da amostra $s$?** Troque $\sigma$ por $s$ e troque $z$ pela tabela **t de Student** ($t_{n-1}$, com $n-1$ graus de liberdade).`,
            r`**Quer estimar uma proporção $p$?** Use $\hat p$ e a Normal ($z$) com erro padrão $\sqrt{\frac{\hat p(1-\hat p)}{n}}$.`,
          ],
        },
        {
          type: "formula",
          title: "Média com σ conhecido",
          text: r`$$\bar x\pm z\,\frac{\sigma}{\sqrt n},\qquad\text{com } z=1{,}645\ (90\%),\ 1{,}96\ (95\%),\ 2{,}576\ (99\%).$$`,
        },
        {
          type: "formula",
          title: "Média com σ desconhecido (t de Student)",
          text: r`$$\bar x\pm t_{n-1}\,\frac{s}{\sqrt n},$$ onde $t_{n-1}$ vem da tabela t com $n-1$ graus de liberdade (como $s$ é estimado da amostra, as caudas da t são mais largas que as da Normal, principalmente para $n$ pequeno).`,
        },
        {
          type: "formula",
          title: "Proporção populacional",
          text: r`$$\hat p\pm z\sqrt{\frac{\hat p(1-\hat p)}{n}}.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Montando um IC de 95% para a média",
          open: true,
          statement: r`Numa amostra de $n=100$ medições, obteve-se $\bar x=50$. Sabe-se que o desvio padrão populacional é $\sigma=10$. Construa o intervalo de confiança de $95\%$ para $\mu$.`,
          understand: r`Como conhecemos $\sigma=10$ e queremos estimar a média $\mu$ com $95\%$ de confiança, usamos a fórmula com $z=1{,}96$.`,
          steps: [
            r`**Calcule o erro padrão:** $$EP = \frac{\sigma}{\sqrt n} = \frac{10}{\sqrt{100}} = \frac{10}{10} = 1.$$`,
            r`**Calcule a margem de erro** multiplicando pelo $z$ de $95\%$ ($1{,}96$): $$E = z\cdot EP = 1{,}96\cdot 1 = 1{,}96.$$`,
            r`**Monte o intervalo** somando e subtraindo a margem de $\bar x = 50$: $$[50 - 1{,}96;\; 50 + 1{,}96] = [48{,}04;\; 51{,}96].$$`,
          ],
          answer: r`$[48{,}04;\ 51{,}96]$`,
          pitfalls: [
            r`Esquecer de tirar a raiz quadrada de $n$ e dividir $10$ por $100$ em vez de $\sqrt{100}=10$.`,
          ],
          takeaway: r`Aumentar o nível de confiança (de $95\%$ para $99\%$) aumenta $z$ e deixa o intervalo **mais largo** — você ganha segurança, mas perde precisão.`,
        },
        {
          type: "compare",
          title: "O que significa '95% de confiança'?",
          left: {
            label: "Interpretação CORRETA",
            tone: "good",
            items: [
              r`Descreve a confiabilidade do **método**: se repetíssemos a amostragem muitas vezes, cerca de $95\%$ dos intervalos gerados conteriam o verdadeiro $\mu$.`,
            ],
          },
          right: {
            label: "Interpretação ERRADA (armadilha de prova)",
            tone: "bad",
            items: [
              r`"Há $95\%$ de chance de $\mu$ estar dentro de $[48{,}04;\, 51{,}96]$" — falso! $\mu$ é uma constante fixa (não aleatória): ou está dentro, ou está fora.`,
            ],
          },
        },
      ],
    },
    {
      id: "tamanho",
      title: "Tamanho da amostra",
      blocks: [
        {
          type: "text",
          text: r`Em pesquisas eleitorais ou controle de qualidade, você define *antes* qual é a margem de erro máxima $E$ que tolera (por exemplo, $3$ pontos percentuais) e precisa descobrir quantas pessoas ou peças terá de amostrar.`,
        },
        {
          type: "formula",
          title: "Fórmulas para o tamanho da amostra n",
          text: r`Para isolar $n$ na margem de erro $E$:
- **Média:** $n=\left(\dfrac{z\,\sigma}{E}\right)^2$.
- **Proporção:** $n=\dfrac{z^2\,p(1-p)}{E^2}$. Quando não existe estimativa prévia de $p$, usamos **$p=0{,}5$** (o pior caso, pois $p(1-p)$ atinge seu valor máximo $0{,}25$ em $p=0{,}5$). **Arredonde sempre para cima!**`,
        },
        {
          type: "intuition",
          title: "Por que cortar o erro pela metade custa 4× mais caro",
          text: r`Como $n$ aparece ao quadrado (ou inversamente, $E$ cai com $1/\sqrt n$), diminuir a margem de erro pela metade exige **quadruplicar** o tamanho da amostra ($2^2 = 4$). Para reduzir a margem em $10$ vezes, você precisa de $100$ vezes mais amostras!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Planejando uma pesquisa de proporção",
          open: true,
          statement: r`Qual o tamanho mínimo de amostra necessário para estimar a intenção de voto em um candidato com $95\%$ de confiança e margem de erro máxima de $0{,}05$ ($5\%$), sem nenhuma pesquisa anterior?`,
          understand: r`Não conhecemos $p$ de antemão, então adotamos a hipótese conservadora $p=0{,}5$ para garantir que a margem nunca ultrapasse $E=0{,}05$. Para $95\%$, usamos $z=1{,}96$.`,
          steps: [
            r`**Substitua os valores na fórmula da proporção:** $$n = \frac{(1{,}96)^2 \cdot 0{,}5\cdot(1-0{,}5)}{(0{,}05)^2} = \frac{3{,}8416 \cdot 0{,}25}{0{,}0025}.$$`,
            r`**Simplifique a conta:** note que $\dfrac{0{,}25}{0{,}0025} = 100$, então: $$n = 3{,}8416 \cdot 100 = 384{,}16.$$`,
            r`**Arredonde para cima:** com $384$ pessoas a margem ainda passa um pouquinho de $0{,}05$, então precisamos de $385$.`,
          ],
          answer: r`$n = 385$`,
          pitfalls: [
            r`Arredondar $384{,}16$ para $384$: tamanho de amostra mínimo **sempre** arredonda para o próximo inteiro acima, mesmo que a parte decimal seja $0{,}01$.`,
          ],
          takeaway: r`Para $95\%$ de confiança e margem de $5\%$ sem informação prévia, o número clássico é sempre $385$ (ou cerca de $1068$ para margem de $3\%$).`,
        },
        {
          type: "checkpoint",
          question: r`Se o cálculo de tamanho de amostra para uma margem de erro máxima $E=2$ der $n = 96{,}04$, qual número inteiro devemos escolher?`,
          options: [
            {
              label: r`$96$, porque $,04$ arredonda para baixo`,
              feedback: r`Com $n=96$ a margem de erro fica ligeiramente *maior* que o limite $2$ pedido no projeto. Para respeitar o limite máximo $E$, só arredondamos para cima.`,
            },
            {
              label: r`$97$, porque tamanho de amostra mínimo sempre arredonda para cima`,
              correct: true,
              feedback: r`Perfeito! Com $97$ garantimos margem de erro menor ou igual a $2$; com $96$ passaríamos do limite.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Estimativa pontual da média com a amostra $4,6,8$.`, r`$\bar x$.`, [r`$\frac{18}{3}$.`], r`$6$`),
      ex(r`$30$ de $120$ entrevistados aprovam. Estimativa de $p$?`, r`$\hat p$.`, [r`$\frac{30}{120}$.`], r`$0{,}25$`),
      ex(r`Erro padrão da média com $\sigma=10$ e $n=25$.`, r`$\frac{\sigma}{\sqrt n}$.`, [r`$\frac{10}{5}$.`], r`$2$`),
      ex(r`Qual o $z$ de $95\%$ de confiança?`, r`Bilateral.`, [r`$P(|Z|<1{,}96)=0{,}95$.`], r`$1{,}96$`),
      ex(r`Aumentando $n$, o intervalo fica mais largo ou mais estreito?`, r`O erro padrão tem $\sqrt n$ embaixo.`, [r`Erro padrão menor.`], r`Mais estreito`),
    ],
    [
      ex(r`IC de $95\%$: $\bar x=50$, $\sigma=10$, $n=100$.`, r`$\bar x\pm1{,}96\cdot1$.`, [r`Margem $1{,}96$.`], r`$[48{,}04;\ 51{,}96]$`),
      ex(r`Mesmo caso, com $90\%$.`, r`$z=1{,}645$.`, [r`Margem $1{,}645$.`], r`$[48{,}355;\ 51{,}645]$`),
      ex(r`IC de $95\%$ para $p$ com $\hat p=0{,}4$ e $n=100$.`, r`Erro padrão $\sqrt{\frac{0{,}24}{100}}$.`, [r`$\approx0{,}049$; margem $\approx0{,}096$.`], r`$\approx[0{,}304;\ 0{,}496]$`),
      ex(r`$n=16$, $\bar x=20$, $s=4$, $t_{15}=2{,}131$ ($95\%$). IC para $\mu$.`, r`Erro padrão $\frac{4}{4}$.`, [r`Margem $2{,}131$.`], r`$[17{,}869;\ 22{,}131]$`),
      ex(r`Por que a variância amostral divide por $n-1$?`, r`Viés.`, [r`Dividindo por $n$, o estimador subestima $\sigma^2$ em média; com $n-1$ ele fica não viesado.`], r`Para que $E[s^2]=\sigma^2$`),
    ],
    [
      ex(r`Que $n$ dá margem $2$, com $\sigma=10$ e $95\%$?`, r`$n=\left(\frac{z\sigma}{E}\right)^2$.`, [r`$(9{,}8)^2=96{,}04$; arredonde para cima.`], r`$97$`),
      ex(r`Que $n$ dá margem $0{,}05$ para uma proporção, $95\%$, sem informação prévia?`, r`Use $p=0{,}5$.`, [r`$\frac{1{,}96^2\cdot0{,}25}{0{,}0025}=384{,}16$.`], r`$385$`),
      ex(r`Interprete "IC de $95\%$ $=[48;52]$".`, r`Fala do método, não deste intervalo.`, [r`Se repetíssemos a amostragem muitas vezes, cerca de $95\%$ dos intervalos conteriam $\mu$.`], r`Confiança no procedimento`),
      ex(r`População com $\mu=100$ e $\sigma=12$; amostras de $n=36$. $P(\bar X>104)$? ($P(Z<2)=0{,}9772$)`, r`TCL: erro padrão $2$.`, [r`$z=\frac{4}{2}=2$.`], r`$\approx0{,}0228$`),
      ex(r`Para cortar a margem de erro pela metade, por quanto multiplicar $n$?`, r`A margem é proporcional a $\frac{1}{\sqrt n}$.`, [r`$\frac{1}{\sqrt{4n}}=\frac12\cdot\frac{1}{\sqrt n}$.`], r`Por $4$`),
    ],
    [
      ex(r`Mostre que $E[\bar X]=\mu$ e $\operatorname{Var}(\bar X)=\frac{\sigma^2}{n}$ (amostra independente).`, r`Linearidade e variâncias somando.`, [r`$E[\bar X]=\frac1n\sum E[X_i]=\mu$.`, r`$\operatorname{Var}(\bar X)=\frac{1}{n^2}\cdot n\sigma^2$.`], r`Valem`),
      ex(r`Mostre que $\frac1n\sum(X_i-\bar X)^2$ tem esperança $\frac{n-1}{n}\sigma^2$.`, r`$\sum(X_i-\bar X)^2=\sum X_i^2-n\bar X^2$.`, [r`$E=n(\sigma^2+\mu^2)-n\left(\frac{\sigma^2}{n}+\mu^2\right)=(n-1)\sigma^2$; divida por $n$.`], r`É viesado para baixo`),
      ex(r`IC de $99\%$: $\bar x=200$, $\sigma=30$, $n=36$.`, r`$z=2{,}576$; erro padrão $5$.`, [r`Margem $12{,}88$.`], r`$[187{,}12;\ 212{,}88]$`),
      ex(r`Um IC de $95\%$ (com $\sigma$ conhecido e $n=100$) deu $[48;52]$. Quanto vale $\sigma$?`, r`Margem $2=1{,}96\frac{\sigma}{10}$.`, [r`$\sigma=\frac{20}{1{,}96}$.`], r`$\approx10{,}2$`),
      ex(r`$T_1$ é não viesado com variância $4$; $T_2$ tem viés $1$ e variância $2$. Qual tem menor EQM?`, r`$EQM=\operatorname{Var}+\text{viés}^2$.`, [r`$EQM_1=4$; $EQM_2=2+1=3$.`], r`$T_2$`),
    ],
  ],
  moreTopics: [],
};

export const testesHipoteses: Lesson = {
  slug: "testes-de-hipoteses-e-de-aderencia",
  title: "Testes de Hipóteses e de Aderência",
  summary: "Hipóteses, erros, p-valor, testes z e t, e o qui-quadrado.",
  goals: [
    "Formular H₀ e H₁ e entender os erros tipo I e II",
    "Fazer testes z e t para a média e testes para proporção",
    "Usar o p-valor para decidir",
    "Aplicar o qui-quadrado de aderência e de independência",
  ],
  sections: [
    {
      id: "logica",
      title: "A lógica do teste",
      blocks: [
        {
          type: "text",
          text: r`Um fabricante garante que seus pacotes de café têm média de $500\,\text{g}$, mas você pesa $36$ pacotes e encontra média $494\,\text{g}$. Será que a amostra deu azar ou a máquina está mesmo enchendo menos? Um **teste de hipóteses** transforma essa dúvida em uma regra matemática objetiva.`,
        },
        {
          type: "intuition",
          title: "Como num julgamento no tribunal",
          text: r`Começamos assumindo a "presunção de inocência": a **hipótese nula** $H_0$ representa o status quo ou "sem efeito" (ex.: $\mu=500$, moeda honesta). A **hipótese alternativa** $H_1$ é a suspeita que queremos investigar ($\mu\ne 500$, $\mu<500$, etc.). Só condenamos (rejeitamos $H_0$) se os dados observados forem improváveis demais para acontecer por puro acaso supondo $H_0$ verdadeira.`,
        },
        {
          type: "list",
          items: [
            r`**Erro tipo I ($\alpha$):** rejeitar $H_0$ quando ela é verdadeira ("condenar um inocente"). O nível de significância $\alpha$ (em geral $5\%$) é o risco máximo de Erro tipo I que aceitamos correr.`,
            r`**Erro tipo II ($\beta$):** não rejeitar $H_0$ quando ela é falsa ("absolver um culpado"). O **poder do teste** é $1-\beta$, a chance de detectar um efeito real quando ele existe.`,
            r`**p-valor:** supondo $H_0$ verdadeira, é a probabilidade de obter um resultado tão extremo quanto (ou mais extremo que) o da sua amostra. Quanto menor o p-valor, mais estranha a amostra parece sob $H_0$: **rejeitamos $H_0$ quando $\text{p-valor}\le \alpha$**.`,
          ],
        },
        {
          type: "compare",
          title: "Rejeitar H₀ vs. Não rejeitar H₀",
          left: {
            label: "Quando p-valor ≤ α (Rejeitamos H₀)",
            tone: "good",
            items: [
              r`Há evidência estatística suficiente contra $H_0$ ao nível $\alpha$.`,
              r`O resultado da amostra seria raro demais se $H_0$ fosse verdadeira.`,
            ],
          },
          right: {
            label: "Quando p-valor > α (Não rejeitamos H₀)",
            tone: "neutral",
            items: [
              r`Os dados são compatíveis com $H_0$ — não temos evidência para derrubá-la.`,
              r`**Nunca diga "provamos H₀"!** A amostra pode apenas ter sido pequena demais para enxergar a diferença.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`Cuidado com a leitura do p-valor: ele **não** é a probabilidade de $H_0$ ser verdadeira! Ele é a probabilidade dos *dados* (ou mais extremos) supondo que $H_0$ seja verdadeira.`,
        },
        {
          type: "checkpoint",
          question: r`Num teste ao nível de significância $\alpha=5\%$, o p-valor encontrado foi $0{,}018$. Qual a decisão correta?`,
          options: [
            {
              label: r`Rejeitar $H_0$, porque $\text{p-valor}=0{,}018 \le 0{,}05$`,
              correct: true,
              feedback: r`Isso! Se $H_0$ fosse verdadeira, um resultado tão extremo só ocorreria $1{,}8\%$ das vezes — abaixo do limite de corte $\alpha=5\%$, logo rejeitamos $H_0$.`,
            },
            {
              label: r`Não rejeitar $H_0$, porque $0{,}018$ é um número pequeno`,
              feedback: r`É justamente o contrário: quanto **menor** o p-valor, mais improvável é a amostra sob $H_0$, dando mais força para rejeitar $H_0$.`,
            },
            {
              label: r`Concluir que há $1{,}8\%$ de chance de $H_0$ estar certa`,
              feedback: r`Armadilha clássica! O p-valor mede $P(\text{dados tão extremos}\mid H_0\text{ verdadeira})$, nunca $P(H_0\text{ verdadeira}\mid\text{dados})$.`,
            },
          ],
        },
      ],
    },
    {
      id: "media",
      title: "Testes para média e proporção",
      blocks: [
        {
          type: "text",
          text: r`Para medir se a amostra $\bar x$ (ou $\hat p$) está "longe demais" do valor $\mu_0$ (ou $p_0$) defendido por $H_0$, medimos essa distância em **unidades de erro padrão**. Quanto maior o módulo dessa estatística de teste, mais longe de $H_0$ estamos.`,
        },
        {
          type: "formula",
          title: "Estatísticas de teste",
          text: r`- **Média, $\sigma$ conhecido:** $z=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}$.
- **Média, $\sigma$ desconhecido:** $t=\dfrac{\bar x-\mu_0}{s/\sqrt n}$ (segue $t$ de Student com $n-1$ graus de liberdade).
- **Proporção:** $z=\dfrac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}$ (repare que no denominador usamos $p_0$ da hipótese nula, não $\hat p$).`,
        },
        {
          type: "recipe",
          title: "Os 4 passos de qualquer teste z ou t",
          steps: [
            r`**Monte $H_0$ e $H_1$:** $H_0$ sempre usa $=$ ($\mu=\mu_0$). Olhe a pergunta para decidir $H_1$: "mudou/é diferente" $\to$ bilateral ($\ne$); "aumentou/é maior" $\to$ unilateral à direita ($>$); "diminuiu/é menor" $\to$ unilateral à esquerda ($<$).`,
            r`**Calcule a estatística de teste** ($z$ ou $t$).`,
            r`**Compare com o valor crítico** para $\alpha=5\%$: bilateral rejeita se $|z|>1{,}96$; unilateral à direita se $z>1{,}645$; unilateral à esquerda se $z<-1{,}645$ (ou use o p-valor).`,
            r`**Conclua no contexto do problema** ("rejeitamos $H_0$" ou "não há evidência para rejeitar $H_0$").`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Teste z bilateral para a média",
          open: true,
          statement: r`Queremos testar $H_0:\mu=50$ contra $H_1:\mu\ne 50$ ao nível $\alpha=5\%$. Numa amostra de $n=100$ observações com $\sigma=10$ conhecido, encontramos $\bar x=52$. Qual a conclusão?`,
          understand: r`Como $H_1$ tem $\ne$, o teste é **bilateral**. Como $\sigma$ é conhecido, calculamos $z$ e comparamos $|z|$ com o valor crítico bilateral de $5\%$, que é $1{,}96$.`,
          steps: [
            r`**Calcule o erro padrão:** $\dfrac{\sigma}{\sqrt n}=\dfrac{10}{\sqrt{100}}=1$.`,
            r`**Calcule a estatística $z$:** $$z = \frac{\bar x - \mu_0}{\sigma/\sqrt n} = \frac{52 - 50}{1} = 2.$$ Isso mostra que a média amostral está $2$ erros padrão acima de $50$.`,
            r`**Compare com a região crítica ($\alpha=5\%$ bilateral):** como $|z|=2 > 1{,}96$, o valor cai na região de rejeição (de fato, $\text{p-valor} = 2\cdot P(Z>2) \approx 2\cdot 0{,}0228 = 0{,}0456 < 0{,}05$).`,
          ],
          answer: r`Rejeita $H_0$ ao nível de $5\%$ ($\text{p-valor}\approx 0{,}046$)`,
          pitfalls: [
            r`No cálculo do p-valor bilateral, esquecer de multiplicar a probabilidade de uma cauda por $2$ ($0{,}0228 \times 2 = 0{,}0456$).`,
          ],
          takeaway: r`Rejeitar $H_0:\mu=\mu_0$ no teste bilateral a $5\%$ acontece exatamente quando $\mu_0$ fica fora do Intervalo de Confiança de $95\%$.`,
        },
      ],
    },
    {
      id: "qui-quadrado",
      title: "Qui-quadrado",
      blocks: [
        {
          type: "text",
          text: r`Os testes $z$ e $t$ avaliam uma média ou uma única proporção. Mas e se você quiser testar todas as $6$ faces de um dado de uma vez, ou verificar numa tabela se duas variáveis categóricas (como turno de estudo e aprovação) são independentes? Para isso existe o teste **qui-quadrado ($\chi^2$)**.`,
        },
        {
          type: "intuition",
          title: "Medindo a distância total entre o real e o esperado",
          text: r`Comparamos a contagem que **observamos** ($O$) em cada casinha com a contagem que **esperaríamos** ($E$) se $H_0$ fosse verdadeira. Elevamos $(O-E)^2$ para somar tudo positivamente, e dividimos por $E$ porque errar por $5$ quando se esperava $10$ é muito mais grave do que errar por $5$ quando se esperava $1000$.`,
        },
        {
          type: "formula",
          title: "Estatística Qui-quadrado",
          text: r`$$\chi^2=\sum\frac{(O-E)^2}{E}.$$ Como $\chi^2 \ge 0$ e cresce quando $O$ foge de $E$, o teste é **sempre unilateral à direita**: rejeitamos $H_0$ se $\chi^2 > \chi^2_{\text{crítico}}$.`,
        },
        {
          type: "compare",
          title: "Os dois testes Qui-quadrado: Aderência vs. Independência",
          left: {
            label: "Aderência (1 variável em k categorias)",
            tone: "neutral",
            items: [
              r`**Objetivo:** testar se os dados seguem uma distribuição teórica dada.`,
              r`**Esperado:** $E_i = n \cdot p_i$ (total vezes a probabilidade teórica da categoria $i$).`,
              r`**Graus de liberdade:** $k - 1 - (\text{parâmetros estimados dos dados})$.`,
            ],
          },
          right: {
            label: "Independência (tabela cruzada r × c)",
            tone: "neutral",
            items: [
              r`**Objetivo:** testar se duas variáveis categóricas são independentes.`,
              r`**Esperado na linha $i$, coluna $j$:** $E_{ij}=\dfrac{(\text{total linha }i)(\text{total coluna }j)}{n}$.`,
              r`**Graus de liberdade:** $(r-1)(c-1)$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Testando se um dado é honesto (aderência)",
          open: true,
          statement: r`Um dado foi lançado $60$ vezes e mostrou as frequências $8, 9, 12, 11, 6, 14$ para as faces $1$ a $6$. Ao nível de $5\%$ ($\chi^2_{5;\,5\%}=11{,}07$), há evidência de que o dado é viciado?`,
          understand: r`$H_0$ afirma que o dado é honesto ($p_i = \frac{1}{6}$ para cada face). Temos $k=6$ categorias e nenhum parâmetro estimado da amostra, portanto $6-1=5$ graus de liberdade.`,
          steps: [
            r`**Calcule as frequências esperadas ($E$):** em $60$ lançamentos de um dado honesto, esperamos $E = 60 \cdot \frac{1}{6} = 10$ vezes em cada face.`,
            r`**Calcule $\dfrac{(O-E)^2}{E}$ para cada face e some:** $$\chi^2 = \frac{(8-10)^2}{10} + \frac{(9-10)^2}{10} + \frac{(12-10)^2}{10} + \frac{(11-10)^2}{10} + \frac{(6-10)^2}{10} + \frac{(14-10)^2}{10}$$
$$= \frac{4 + 1 + 4 + 1 + 16 + 16}{10} = \frac{42}{10} = 4{,}2.$$`,
            r`**Compare com o valor crítico $11{,}07$:** como $4{,}2 < 11{,}07$, as diferenças observadas cabem perfeitamente dentro da variação natural do acaso.`,
          ],
          answer: r`Não se rejeita que o dado seja honesto ($\chi^2=4{,}2 < 11{,}07$)`,
          pitfalls: [
            r`Colocar as *proporções* no lugar das *contagens* ($O$ e $E$): a fórmula do qui-quadrado precisa sempre de frequências absolutas, nunca porcentagens.`,
          ],
          takeaway: r`Antes de somar os termos $\frac{(O-E)^2}{E}$, confira se $\sum O = \sum E = n$ — essa checagem rápida evita erros bobos ao montar os esperados.`,
        },
        {
          type: "checkpoint",
          question: r`Num teste qui-quadrado de independência com uma tabela $3\times 4$ ($3$ linhas e $4$ colunas), quantos graus de liberdade devemos procurar na tabela?`,
          options: [
            {
              label: r`$11$, porque $3\cdot 4 - 1 = 11$`,
              feedback: r`$k-1$ é a regra da *aderência* quando há $k$ categorias sem margens fixas. Numa tabela $r\times c$ de independência, usamos $(r-1)(c-1)$.`,
            },
            {
              label: r`$6$, porque $(3-1)(4-1)=2\cdot 3=6$`,
              correct: true,
              feedback: r`Exato! Numa tabela $r\times c$, os graus de liberdade são $(r-1)(c-1) = (3-1)(4-1) = 6$.`,
            },
            {
              label: r`$12$, porque há $12$ células na tabela`,
              feedback: r`$12$ é o total de células $r\cdot c$, mas os totais de linhas e colunas restringem quantas células podem variar livremente.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Hipóteses para testar se a média mudou em relação a $50$.`, r`Bilateral.`, [r`"Mudou" pode ser para cima ou para baixo.`], r`$H_0:\mu=50$; $H_1:\mu\ne50$`),
      ex(r`O que é o erro tipo I?`, r`Rejeitar quando não devia.`, [r`Rejeitar $H_0$ sendo ela verdadeira; probabilidade $\alpha$.`], r`Rejeitar $H_0$ verdadeira`),
      ex(r`p-valor $=0{,}03$ com $\alpha=5\%$. Decisão?`, r`$p\le\alpha$?`, [r`$0{,}03\le0{,}05$.`], r`Rejeita $H_0$`),
      ex(r`Valores críticos bilaterais a $5\%$.`, r`$95\%$ no meio.`, [r`$\pm1{,}96$.`], r`$\pm1{,}96$`),
      ex(r`Valor crítico unilateral à direita a $5\%$.`, r`$5\%$ numa cauda só.`, [r`$1{,}645$.`], r`$1{,}645$`),
    ],
    [
      ex(r`$\bar x=52$, $\mu_0=50$, $\sigma=10$, $n=100$, bilateral $5\%$.`, r`$z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}$.`, [r`$z=2>1{,}96$.`], r`Rejeita $H_0$`),
      ex(r`Mesmo caso com $n=25$.`, r`O erro padrão vira $2$.`, [r`$z=1<1{,}96$.`], r`Não rejeita`),
      ex(r`$n=16$, $\bar x=53$, $s=8$, $\mu_0=50$, $t_{15;2{,}5\%}=2{,}131$ (bilateral $5\%$).`, r`$t=\frac{3}{8/4}$.`, [r`$t=1{,}5<2{,}131$.`], r`Não rejeita`),
      ex(r`$\hat p=0{,}56$ com $n=400$; $H_0:p=0{,}5$, bilateral $5\%$.`, r`Erro padrão $\sqrt{\frac{0{,}25}{400}}=0{,}025$.`, [r`$z=\frac{0{,}06}{0{,}025}=2{,}4$.`], r`Rejeita $H_0$`),
      ex(r`p-valor bilateral para $z=2$. ($P(Z>2)=0{,}0228$)`, r`Duas caudas.`, [r`$2\cdot0{,}0228$.`], r`$0{,}0456$`),
    ],
    [
      ex(r`Um dado em $60$ lançamentos: $8,9,12,11,6,14$. É honesto a $5\%$? ($\chi^2_{5}=11{,}07$)`, r`Esperado $10$ por face.`, [r`$\chi^2=4{,}2$.`], r`Não se rejeita a honestidade`),
      ex(r`Afirma-se que $\mu<100$. $\bar x=97$, $\sigma=6$, $n=36$, $\alpha=5\%$.`, r`Unilateral à esquerda; erro padrão $1$.`, [r`$z=-3<-1{,}645$.`], r`Rejeita $H_0:\mu=100$; há evidência de $\mu<100$`),
      ex(r`O que é o poder de um teste e como aumentá-lo?`, r`$1-\beta$.`, [r`É a chance de rejeitar $H_0$ quando ela é falsa; aumenta com $n$ maior, efeito maior ou $\alpha$ maior.`], r`$1-\beta$; aumentar $n$ é o jeito usual`),
      ex(r`Tabela $2\times2$: $${"\\begin{bmatrix}30&20\\\\20&30\\end{bmatrix}"}$, $n=100$. Há associação a $5\%$? ($\chi^2_1=3{,}84$)`, r`Esperados: $25$ em cada casa.`, [r`$\chi^2=4\cdot\frac{5^2}{25}=4$.`], r`$4>3{,}84$: rejeita a independência`),
      ex(r`Qual a relação entre um IC de $95\%$ e um teste bilateral a $5\%$?`, r`$\mu_0$ dentro ou fora do intervalo.`, [r`Rejeita-se $H_0:\mu=\mu_0$ exatamente quando $\mu_0$ fica fora do IC.`], r`São equivalentes`),
    ],
    [
      ex(r`Uma moeda dá $60$ caras em $100$ lançamentos. É honesta a $5\%$?`, r`Teste de proporção.`, [r`Erro padrão $0{,}05$; $z=\frac{0{,}1}{0{,}05}=2$.`], r`Rejeita $H_0$ (p-valor $\approx0{,}046$)`),
      ex(r`$H_0:\mu=50$, $H_1:\mu>50$, $\sigma=10$, $n=100$, $\alpha=5\%$. Qual o poder se $\mu=52$? ($P(Z<0{,}355)\approx0{,}639$)`, r`Ache a região de rejeição em $\bar x$.`, [r`Rejeita se $\bar x>50+1{,}645\cdot1=51{,}645$.`, r`Com $\mu=52$: $P(\bar X>51{,}645)=P(Z>-0{,}355)$.`], r`$\approx0{,}639$`),
      ex(r`Por que, com $n$ muito grande, quase toda diferença vira "significativa"?`, r`O erro padrão encolhe.`, [r`$z$ cresce com $\sqrt n$: diferenças pequenas (e sem importância prática) passam a ser detectadas.`], r`Significância estatística $\ne$ importância prática`),
      ex(r`Teoria genética prevê $3:1$. Em $120$ plantas: $84$ e $36$. Os dados aderem a $5\%$? ($\chi^2_1=3{,}84$)`, r`Esperados $90$ e $30$.`, [r`$\chi^2=\frac{36}{90}+\frac{36}{30}=0{,}4+1{,}2=1{,}6$.`], r`Sim: $1{,}6<3{,}84$`),
      ex(r`Por que se diz "não rejeitar $H_0$" e não "aceitar $H_0$"?`, r`Ausência de evidência.`, [r`Pode haver diferença real que a amostra não teve poder para detectar (erro tipo II).`], r`Não rejeitar não prova $H_0$`),
    ],
  ],
  moreTopics: [],
};
