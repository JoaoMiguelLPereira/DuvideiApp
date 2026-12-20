import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const espacosVetoriais: Lesson = {
  slug: "espacos-vetoriais",
  title: "Espaços Vetoriais",
  summary: "O que é um espaço vetorial, exemplos além de Rⁿ e como testar subespaços.",
  goals: [
    "Reconhecer espaços vetoriais: Rⁿ, matrizes, polinômios, funções",
    "Testar se um subconjunto é subespaço com os três critérios",
    "Achar contraexemplos quando não é",
    "Descrever um subespaço por geradores",
  ],
  sections: [
    {
      id: "definicao",
      title: "A ideia de espaço vetorial",
      blocks: [
        {
          type: "text",
          text: r`Em Geometria Analítica, você acostumou a pensar em vetor como uma seta em $\mathbb R^2$ ou $\mathbb R^3$. Em Álgebra Linear, damos um passo mais poderoso: percebemos que **matrizes, polinômios e funções** obedecem exatamente às mesmas regras algébricas das setas — dá para somar dois elementos e multiplicá-los por números reais sem sair do conjunto.`,
        },
        {
          type: "intuition",
          title: "Mesmo comportamento, roupagens diferentes",
          text: r`Compare somar dois polinômios $(1+2x+3x^2)+(4-x+5x^2)=5+x+8x^2$ com somar dois vetores $(1,2,3)+(4,-1,5)=(5,1,8)$. É literalmente a mesma conta! Por isso chamamos qualquer conjunto com essa estrutura de **espaço vetorial**, e seus elementos de "vetores" — mesmo quando são matrizes ou funções.`,
        },
        {
          type: "formula",
          title: "O que define um espaço vetorial V",
          text: r`Um conjunto não vazio $V$, equipado com uma **soma** ($u+v$) e um **produto por escalar** ($k\cdot u$, com $k\in\mathbb R$), é um espaço vetorial quando a soma e o produto por escalar são **fechados** em $V$ e valem as 8 regras usuais da álgebra: soma comutativa ($u+v=v+u$) e associativa, existência do **vetor zero** ($v+0=v$) e do oposto ($v+(-v)=0$), distributivas, $(ab)v=a(bv)$ e $1\cdot v=v$.`,
        },
        {
          type: "list",
          items: [
            r`**$\mathbb R^n$:** listas ordenadas de $n$ números reais, somando e multiplicando entrada por entrada.`,
            r`**$M_{m\times n}$:** matrizes com $m$ linhas e $n$ colunas, com a soma usual de matrizes e multiplicação de cada entrada por $k$.`,
            r`**$P_n$:** polinômios de grau **no máximo** $n$ (incluindo o polinômio nulo), somando coeficiente a coeficiente.`,
            r`**$\mathcal F(\mathbb R)$:** funções $f:\mathbb R\to\mathbb R$, com $(f+g)(x)=f(x)+g(x)$ e $(kf)(x)=k\,f(x)$.`,
          ],
        },
        {
          type: "warning",
          text: r`Repare no detalhe em $P_n$: é grau **no máximo** $n$, nunca "grau exatamente $n$". Se fosse grau exatamente $2$, somar $x^2+x$ com $-x^2$ daria $x$ (grau $1$), saindo do conjunto!`,
        },
        {
          type: "text",
          text: r`A grande vantagem dessa abstração é economizar trabalho: tudo o que você aprender sobre combinação linear, base, dimensão e transformação linear vale de uma só vez para $\mathbb R^n$, matrizes, polinômios e funções.`,
        },
      ],
    },
    {
      id: "subespaco",
      title: "Subespaços",
      blocks: [
        {
          type: "text",
          text: r`Na prática, raramente precisamos conferir os 8 axiomas do zero. Quase sempre já estamos dentro de um espaço vetorial grande conhecido $V$ (como $\mathbb R^3$, $P_2$ ou $M_{2\times2}$) e queremos saber se um subconjunto $W\subseteq V$ forma, por conta própria, um espaço vetorial com as mesmas operações. Quando isso acontece, chamamos $W$ de **subespaço vetorial**.`,
        },
        {
          type: "intuition",
          title: "O teste do clube fechado",
          text: r`Pense em $W$ como um "clube fechado" dentro de $V$: você já sabe que as regras como comutatividade e distributividade funcionam para todo mundo em $V$. A única dúvida é se as operações **mantêm você dentro do clube** e se a origem (o zero) está lá.`,
        },
        {
          type: "formula",
          title: "Teste dos três critérios para subespaço",
          text: r`$W\subseteq V$ é subespaço vetorial se, e somente se: **(1) Zero está em $W$:** $0_V\in W$; **(2) Fechado para a soma:** $u,v\in W \implies u+v\in W$; **(3) Fechado para escalar:** $u\in W,\ k\in\mathbb R \implies k\,u\in W$.`,
        },
        {
          type: "recipe",
          title: "Roteiro para testar se W é subespaço",
          steps: [
            r`**Teste o vetor zero primeiro:** substitua o zero de $V$ (ex.: $(0,0,0)$, matriz nula ou polinômio $0$) na condição de $W$. Se falhar, pare na hora: já não é subespaço.`,
            r`**Pegue dois vetores genéricos** $u,v\in W$ (use letras diferentes, como $u=(x_1,y_1,z_1)$ e $v=(x_2,y_2,z_2)$, **nunca** números específicos!) e verifique se $u+v$ ainda obedece à condição de $W$.`,
            r`**Pegue um vetor genérico $u\in W$ e um escalar genérico $k\in\mathbb R$** e verifique se $k\,u$ obedece à condição de $W$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Plano pela origem em R³",
          open: true,
          statement: r`Verifique se $W=\{(x,y,z)\in\mathbb R^3:\ x+y+z=0\}$ é subespaço de $\mathbb R^3$.`,
          understand: r`Um vetor pertence a $W$ quando a soma das suas três coordenadas dá zero. Precisamos testar se o vetor $(0,0,0)$ satisfaz isso e se somar ou multiplicar por $k$ preserva essa soma nula.`,
          steps: [
            r`**Critério 1 (vetor zero):** para $(0,0,0)$, temos $0+0+0=0$. Logo, $(0,0,0)\in W$.`,
            r`**Critério 2 (soma):** sejam $u=(x_1,y_1,z_1)\in W$ e $v=(x_2,y_2,z_2)\in W$. Isso significa que $x_1+y_1+z_1=0$ e $x_2+y_2+z_2=0$. A soma é $u+v=(x_1+x_2,\ y_1+y_2,\ z_1+z_2)$. Somando suas coordenadas: $$(x_1+x_2)+(y_1+y_2)+(z_1+z_2)=(x_1+y_1+z_1)+(x_2+y_2+z_2)=0+0=0.$$ Logo, $u+v\in W$.`,
            r`**Critério 3 (produto por escalar):** seja $u=(x,y,z)\in W$ (ou seja, $x+y+z=0$) e $k\in\mathbb R$. Temos $ku=(kx,ky,kz)$. Somando suas coordenadas: $$kx+ky+kz=k(x+y+z)=k\cdot 0=0.$$ Logo, $ku\in W$.`,
          ],
          answer: r`Sim, $W$ é subespaço vetorial de $\mathbb R^3$.`,
          takeaway: r`Na prova, nunca teste a soma e o escalar com números fixos (tipo $(1,-1,0)$) para concluir que É subespaço: números só servem para provar que NÃO é.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Subespaço de polinômios",
          open: true,
          statement: r`Mostre que $W=\{p\in P_2:\ p(1)=0\}$ é subespaço vetorial de $P_2$.`,
          understand: r`Aqui os "vetores" são polinômios de grau até $2$, e a regra de entrada no conjunto é zerar quando substituímos $x=1$. Os três critérios funcionam exatamente da mesma forma.`,
          steps: [
            r`**Critério 1 (polinômio nulo):** o vetor zero de $P_2$ é $0(x)=0$ para todo $x$. Em particular, $0(1)=0$, então o polinômio nulo está em $W$.`,
            r`**Critério 2 (soma):** sejam $p,q\in W$, isto é, $p(1)=0$ e $q(1)=0$. Pela definição de soma de polinômios, $(p+q)(1)=p(1)+q(1)=0+0=0$. Logo, $p+q\in W$.`,
            r`**Critério 3 (escalar):** para $p\in W$ e $k\in\mathbb R$, temos $(kp)(1)=k\,p(1)=k\cdot 0=0$. Logo, $kp\in W$.`,
          ],
          answer: r`Sim, $W$ é subespaço de $P_2$.`,
          pitfalls: [
            r`Não confunda $p(1)=0$ com $p(0)=1$: se a condição fosse $p(0)=1$, o polinômio nulo teria $0(0)=0\ne 1$ e falharia logo no Critério 1.`,
          ],
        },
        {
          type: "text",
          text: r`**Regra prática geométrica:** conjuntos descritos por **equações lineares homogêneas** (igualadas a zero, sem termo constante e sem produtos ou potências de variáveis) são sempre subespaços. Em $\mathbb R^3$, os únicos subespaços possíveis são: a origem $\{0\}$, retas que passam pela origem, planos que passam pela origem e o próprio $\mathbb R^3$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual dos subconjuntos abaixo **é** um subespaço vetorial de $P_2$?`,
          options: [
            {
              label: r`$\{p\in P_2:\ p(0)=1\}$`,
              feedback: r`Não é: o polinômio nulo satisfaz $0(0)=0\ne 1$, então ele já falha no primeiro critério.`,
            },
            {
              label: r`$\{p\in P_2:\ p(2)=0\}$`,
              correct: true,
              feedback: r`Correto! O polinômio nulo zera em $x=2$, e se $p(2)=0$ e $q(2)=0$, então $(p+q)(2)=0$ e $(kp)(2)=0$.`,
            },
            {
              label: r`$\{p\in P_2:\ \text{grau}(p)=2\}$`,
              feedback: r`Não é: $(x^2+x)+(-x^2)=x$ tem grau $1$, além de o polinômio nulo não pertencer ao conjunto.`,
            },
          ],
        },
      ],
    },
    {
      id: "contraexemplos",
      title: "Quando não é: contraexemplos",
      blocks: [
        {
          type: "text",
          text: r`Para provar que um conjunto **é** subespaço, você precisa de uma demonstração com vetores genéricos. Já para provar que **não é**, o trabalho é muito mais rápido: basta exibir **um único contraexemplo numérico** que quebre um dos três critérios.`,
        },
        {
          type: "compare",
          title: "Sinais de que É subespaço vs. Suspeitos clássicos de falha",
          left: {
            label: "Costuma ser subespaço",
            tone: "good",
            items: [
              r`Equações lineares igualadas a $0$ (ex.: $2x-3y+z=0$).`,
              r`Condições lineares em matrizes ou funções igualadas a $0$ (ex.: $A^T=A$, $\operatorname{tr}(A)=0$, $f(0)=0$).`,
              r`Espaços gerados por combinações lineares $\operatorname{span}\{v_1,\dots,v_k\}$.`,
            ],
          },
          right: {
            label: "Sinais de alerta (quase sempre falha)",
            tone: "bad",
            items: [
              r`Termo constante diferente de zero (ex.: $y=x+1$, $\operatorname{tr}(A)=2$).`,
              r`Desigualdades ($\ge$, $\le$, $>$, $<$), módulo ou restrição a inteiros.`,
              r`Produtos, quadrados ou raízes entre variáveis ($xy=0$, $x^2=y^2$, $\det A=0$).`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Termo constante $\ne 0$:** em $W=\{(x,y):\ y=x+1\}$, o vetor $(0,0)$ não entra, pois $0\ne 0+1$.`,
            r`**Desigualdade:** em $W=\{(x,y):\ x\ge 0\}$, temos $(1,0)\in W$, mas multiplicar por $k=-1$ dá $(-1,0)\notin W$.`,
            r`**Produto de variáveis:** em $W=\{(x,y):\ xy=0\}$ (a união dos eixos), $(1,0)\in W$ e $(0,1)\in W$, mas $(1,0)+(0,1)=(1,1)$ tem $1\cdot 1=1\ne 0$.`,
            r`**Determinante nulo:** em $\{A\in M_{2\times2}:\ \det A=0\}$, as matrizes $${m([1, 0], [0, 0])}$ e $${m([0, 0], [0, 1])}$ têm $\det=0$, mas a soma delas é $I$, que tem $\det I=1\ne 0$.`,
            r`**Grau exato:** nos polinômios de grau **exatamente** $2$, $(x^2+x)+(-x^2)=x$ cai para grau $1$.`,
          ],
        },
        {
          type: "warning",
          text: r`Conter o vetor zero é condição **necessária**, mas **não suficiente**! Conjuntos como $\{(x,y):\ xy=0\}$ e $\{(x,y):\ x\ge 0\}$ passam pelo teste do zero e mesmo assim **não** são subespaços. Sempre confira a soma e o produto por escalar.`,
        },
        {
          type: "checkpoint",
          question: r`O primeiro quadrante $W=\{(x,y)\in\mathbb R^2:\ x\ge 0\text{ e }y\ge 0\}$ contém $(0,0)$ e é fechado para a soma. Por que ele **não** é subespaço de $\mathbb R^2$?`,
          options: [
            {
              label: r`Porque falha no produto por escalar negativo: $(1,1)\in W$, mas $(-1)\cdot(1,1)=(-1,-1)\notin W$`,
              correct: true,
              feedback: r`Exato! Os três critérios precisam valer juntos. Um escalar negativo inverte o sinal das coordenadas e joga o vetor para fora do primeiro quadrante.`,
            },
            {
              label: r`Porque uma soma de dois vetores do primeiro quadrante pode ter coordenada negativa`,
              feedback: r`Na verdade a soma de números $\ge 0$ continua $\ge 0$, então o critério da soma funciona aqui. O problema é multiplicar por $k<0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "geradores",
      title: "Subespaços como espaços gerados",
      blocks: [
        {
          type: "text",
          text: r`Existe um jeito garantido de fabricar subespaços sem precisar conferir os três critérios: todo **espaço gerado** $\operatorname{span}\{v_1,\dots,v_k\}$ — isto é, o conjunto de todas as combinações lineares $c_1v_1+\dots+c_kv_k$ — é automaticamente um subespaço vetorial. E fazer o caminho inverso (sair da forma paramétrica ou das equações e escrever como $\operatorname{span}$) é a base de quase tudo que faremos nas próximas aulas.`,
        },
        {
          type: "recipe",
          title: "Como descrever um subespaço por geradores",
          steps: [
            r`Se $W$ veio por equações, resolva o sistema linear isolando as variáveis dependentes em função das **variáveis livres** (parâmetros).`,
            r`Escreva o vetor genérico de $W$ usando apenas essas variáveis livres.`,
            r`Quebre o vetor em uma soma, separando **uma letra por parcela**, e coloque cada letra em evidência — os vetores numéricos multiplicados pelas letras formam um conjunto gerador.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Extraindo geradores dos parâmetros",
          open: true,
          statement: r`Descreva por geradores o subespaço $W=\{(a,\ b,\ a+b,\ a-b):\ a,b\in\mathbb R\}\subset\mathbb R^4$.`,
          understand: r`O vetor genérico já está escrito com duas variáveis livres ($a$ e $b$). Basta separar a parcela que depende de $a$ da parcela que depende de $b$.`,
          steps: [
            r`**Separe os termos com $a$ e com $b$** coordenada por coordenada: $$(a,\ b,\ a+b,\ a-b)=(a,\ 0,\ a,\ a)+(0,\ b,\ b,\ -b).$$`,
            r`**Coloque cada parâmetro em evidência** fora do respectivo vetor: $$=a(1,0,1,1)+b(0,1,1,-1).$$`,
            r`**Leia os geradores:** como $a$ e $b$ percorrem todos os reais, $W$ é exatamente o conjunto de todas as combinações lineares de $(1,0,1,1)$ e $(0,1,1,-1)$.`,
          ],
          answer: r`$W=\operatorname{span}\{(1,0,1,1),\ (0,1,1,-1)\}$`,
          takeaway: r`Esse mesmo truque prova de graça que $W$ é subespaço: se deu para escrever como $\operatorname{span}\{\dots\}$, já é subespaço!`,
        },
        {
          type: "text",
          text: r`Por fim, vale guardar uma diferença importante sobre operações com subespaços: a **interseção** de dois subespaços é sempre um subespaço, mas a **união** geralmente não é (por exemplo, o eixo $x$ unido ao eixo $y$ contém $(1,0)$ e $(0,1)$, mas não contém a soma $(1,1)$).`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$W=\{(x,y):\ y=2x\}$ é subespaço de $\mathbb R^2$?`, r`Equação linear homogênea.`, [r`Contém $(0,0)$, e somas e múltiplos de pontos com $y=2x$ continuam com $y=2x$.`], r`Sim (é a reta $y=2x$)`),
      ex(r`$W=\{(x,y):\ y=x+1\}$ é subespaço?`, r`Teste o zero.`, [r`$(0,0)$: $0\ne0+1$.`], r`Não`),
      ex(r`$W=\{(x,y,z):\ x+y+z=0\}$ é subespaço de $\mathbb R^3$?`, r`Os três testes.`, [r`Zero ✓; soma e múltiplo mantêm a soma das coordenadas igual a $0$ ✓.`], r`Sim`),
      ex(r`$W=\{(x,y):\ x\ge0\}$ é subespaço?`, r`Multiplique por um número negativo.`, [r`$(1,0)\in W$, mas $-1\cdot(1,0)=(-1,0)\notin W$.`], r`Não`),
      ex(r`O conjunto das matrizes $2\times2$ simétricas é subespaço de $M_{2\times2}$?`, r`Use $A^T=A$.`, [r`$0^T=0$; $(A+B)^T=A^T+B^T=A+B$; $(kA)^T=kA$.`], r`Sim`),
    ],
    [
      ex(r`$W=\{(x,y):\ xy=0\}$ é subespaço?`, r`Some um vetor de cada eixo.`, [r`$(1,0),(0,1)\in W$, mas $(1,1)$: $1\cdot1\ne0$.`], r`Não`),
      ex(r`$W=\{p\in P_2:\ p(1)=0\}$ é subespaço de $P_2$?`, r`Avalie a soma e o múltiplo em $1$.`, [r`O zero zera em $1$; $(p+q)(1)=0+0$; $(kp)(1)=k\cdot0$.`], r`Sim`),
      ex(r`$W=\{p\in P_2:\ p(0)=1\}$ é subespaço?`, r`O polinômio zero está?`, [r`O polinômio zero vale $0$ em $x=0$, não $1$.`], r`Não`),
      ex(r`$W=\{A\in M_{2\times2}:\ \det A=0\}$ é subespaço?`, r`Some duas matrizes de determinante zero.`, [r`$${m([1, 0], [0, 0])}+${m([0, 0], [0, 1])}=I$, com $\det I=1$.`], r`Não`),
      ex(r`$W=\{(x,y,z):\ x=2y,\ z=0\}$ é subespaço? Dê um gerador.`, r`Escreva o vetor genérico.`, [r`$(2y,\ y,\ 0)=y(2,1,0)$.`], r`Sim: $W=\operatorname{span}\{(2,1,0)\}$`),
    ],
    [
      ex(r`$W=\{(x,y,z):\ x^2=y^2\}$ é subespaço?`, r`Procure dois vetores de $W$ cuja soma sai.`, [r`$(1,1,0)$ e $(1,-1,0)$ estão em $W$; a soma $(2,0,0)$: $4\ne0$.`], r`Não`),
      ex(r`As soluções de $Ax=b$ formam um subespaço?`, r`Depende de $b$: teste o zero.`, [r`Se $b=0$: é o núcleo, subespaço.`, r`Se $b\ne0$: $A\cdot0=0\ne b$, o zero não é solução.`], r`Só quando $b=0$`),
      ex(r`As funções contínuas $f$ com $f(0)=0$ formam um subespaço?`, r`Soma de contínuas é contínua.`, [r`A função zero serve; $(f+g)(0)=0$; $(kf)(0)=0$.`], r`Sim`),
      ex(r`A união de dois subespaços é subespaço? Dê um exemplo.`, r`Eixos $x$ e $y$ em $\mathbb R^2$.`, [r`$(1,0)$ e $(0,1)$ estão na união, mas $(1,1)$ não.`], r`Em geral não`),
      ex(r`As matrizes $2\times2$ antissimétricas ($A^T=-A$) formam subespaço? Qual um gerador?`, r`A diagonal de uma antissimétrica é zero.`, [r`Os três testes valem como no caso simétrico.`, r`$A=${m([0, "b"], ["-b", 0])}=b${m([0, 1], [-1, 0])}$.`], r`Sim, gerado por $${m([0, 1], [-1, 0])}$`),
    ],
    [
      ex(r`Para qual $k$ o conjunto $\{(x,y,z):\ x+y+z=k\}$ é subespaço?`, r`Ele precisa conter o zero.`, [r`$0+0+0=k\Rightarrow k=0$, e com $k=0$ funciona.`], r`$k=0$`),
      ex(r`Mostre que $W=\{(a,\ b,\ a+b,\ a-b)\}$ é subespaço de $\mathbb R^4$ e dê geradores.`, r`Escreva como combinação.`, [r`$(a,b,a+b,a-b)=a(1,0,1,1)+b(0,1,1,-1)$: é um espaço gerado.`], r`$\operatorname{span}\{(1,0,1,1),(0,1,1,-1)\}$`),
      ex(r`Os pontos de coordenadas inteiras de $\mathbb R^2$ formam subespaço?`, r`Multiplique por $\frac12$.`, [r`$(1,0)$ tem coordenadas inteiras, $\frac12(1,0)$ não.`], r`Não`),
      ex(r`Os polinômios de grau **exatamente** $2$ formam subespaço?`, r`Some dois deles com coeficientes de $x^2$ opostos.`, [r`$(x^2+x)+(-x^2)=x$, de grau $1$. E o zero não tem grau $2$.`], r`Não`),
      ex(r`Em $\mathbb R^2$, defina $(x,y)\oplus(a,b)=(x+a,y+b)$ e $k\odot(x,y)=(kx,0)$. É espaço vetorial?`, r`Teste $1\odot v=v$.`, [r`$1\odot(1,1)=(1,0)\ne(1,1)$.`], r`Não: falha o axioma $1\cdot v=v$`),
    ],
  ],
  moreTopics: [],
};

export const basesDimensao: Lesson = {
  slug: "bases-e-dimensao",
  title: "Bases e Dimensão",
  summary: "Base como conjunto gerador LI, coordenadas, dimensão e como completar uma base.",
  goals: [
    "Decidir se um conjunto é base",
    "Calcular coordenadas de um vetor numa base",
    "Achar base e dimensão de subespaços",
    "Completar um conjunto LI até virar base",
  ],
  sections: [
    {
      id: "base",
      title: "O que é uma base",
      blocks: [
        {
          type: "text",
          text: r`Um conjunto gerador diz quais peças você usa para construir todo o espaço $V$. Mas um conjunto gerador pode ter peças sobrando — vetores que são apenas combinações dos outros. Quando você enxuga o conjunto até ficar **sem nenhuma redundância**, mantendo o poder de gerar tudo, você encontrou uma **base**.`,
        },
        {
          type: "formula",
          title: "Definição de Base",
          text: r`Um conjunto $B=\{v_1,\dots,v_n\}$ é uma **base** de $V$ quando **gera $V$** (todo $v\in V$ é combinação $a_1v_1+\dots+a_nv_n$) e é **LI** (a única forma de obter $a_1v_1+\dots+a_nv_n=0$ é com $a_1=\dots=a_n=0$).`,
        },
        {
          type: "compare",
          title: "O papel de cada condição na definição",
          left: {
            label: "Gerar V (alcance total)",
            tone: "good",
            items: [
              r`Garante **existência**: nenhum vetor de $V$ fica de fora.`,
              r`Se você tirar um vetor de uma base, ela **para de gerar** $V$.`,
            ],
          },
          right: {
            label: "Ser LI (sem redundância)",
            tone: "neutral",
            items: [
              r`Garante **unicidade**: cada vetor de $V$ tem uma única receita de montagem.`,
              r`Se você acrescentar um vetor qualquer à base, o conjunto **vira LD**.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Base canônica de $\mathbb R^n$:** $e_1=(1,0,\dots,0),\dots,e_n=(0,\dots,0,1)$.`,
            r`**Base canônica de $P_n$:** $\{1,\ x,\ x^2,\ \dots,\ x^n\}$.`,
            r`**Base canônica de $M_{2\times2}$:** as quatro matrizes com um único $1$ e o resto zero: $${m([1, 0], [0, 0])},\ ${m([0, 1], [0, 0])},\ ${m([0, 0], [1, 0])},\ ${m([0, 0], [0, 1])}$.`,
          ],
        },
        {
          type: "intuition",
          title: "Em português claro",
          text: r`Uma base é um "conjunto mínimo de geradores" e, ao mesmo tempo, um "conjunto máximo de vetores LI": não falta nada e não sobra nada.`,
        },
      ],
    },
    {
      id: "dimensao",
      title: "Dimensão",
      blocks: [
        {
          type: "text",
          text: r`Um espaço vetorial tem infinitas bases diferentes (em $\mathbb R^2$, além de $\{(1,0),(0,1)\}$, serve $\{(1,1),(1,-1)\}$ e infinitas outras). O fato notável é que **todas as bases de um mesmo espaço têm exatamente o mesmo número de vetores**. Esse número é a **dimensão** de $V$, escrita $\dim V$.`,
        },
        {
          type: "list",
          items: [
            r`$\dim\mathbb R^n = n$ (por exemplo, $\dim\mathbb R^3=3$).`,
            r`$\dim P_n = n+1$ (cuidado com o termo constante $1=x^0$: $P_2=\{a+bx+cx^2\}$ tem dimensão **$3$**!).`,
            r`$\dim M_{m\times n} = m\cdot n$ (por exemplo, $\dim M_{2\times 3}=6$).`,
            r`$\dim\{0\} = 0$ (o espaço nulo tem base vazia).`,
          ],
        },
        {
          type: "warning",
          text: r`Armadilha clássica: a dimensão de $P_n$ é **$n+1$**, não $n$. Sempre conte o polinômio constante $1$ na base $\{1,x,\dots,x^n\}$.`,
        },
        {
          type: "formula",
          title: "Atalho poderoso quando já sabemos a dimensão",
          text: r`Se $\dim V = n$ e você tem **exatamente $n$ vetores**, basta checar uma propriedade: $n$ vetores **LI** já geram $V$ (formam base), e $n$ vetores que **geram $V$** já são LI (formam base). Em $\mathbb R^n$, basta colocar os $n$ vetores numa matriz quadrada e conferir se $\det\ne 0$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Base e dimensão a partir de uma equação",
          open: true,
          statement: r`Encontre uma base e a dimensão de $W=\{(x,y,z)\in\mathbb R^3:\ x+y-z=0\}$.`,
          understand: r`Temos uma equação linear com três variáveis. Vamos isolar uma variável em função das outras duas para encontrar geradores de $W$ e depois conferir se esses geradores são LI.`,
          steps: [
            r`**Isole $z$ na equação:** $z = x+y$. As variáveis $x$ e $y$ ficam livres.`,
            r`**Escreva o vetor genérico e separe os parâmetros:** $$(x,\ y,\ x+y) = (x,0,x) + (0,y,y) = x(1,0,1) + y(0,1,1).$$ Isso mostra que $\{(1,0,1),\ (0,1,1)\}$ gera $W$.`,
            r`**Confira se são LI:** como são apenas dois vetores e um não é múltiplo escalar do outro (a primeira entrada de $(0,1,1)$ é $0$, enquanto em $(1,0,1)$ é $1$), eles são LI.`,
          ],
          answer: r`Base: $\{(1,0,1),\ (0,1,1)\}$; logo $\dim W = 2$.`,
          takeaway: r`Para subespaços dados por equações lineares sem redundância, vale o atalho: $\dim W = (\text{número de variáveis}) - (\text{número de equações independentes})$. Aqui: $3-1=2$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a dimensão do espaço $P_3$ (polinômios de grau no máximo $3$)?`,
          options: [
            {
              label: r`$3$`,
              feedback: r`Quase! Você contou $x, x^2, x^3$, mas esqueceu o termo constante $1$. Um polinômio de $P_3$ é $a_0 + a_1 x + a_2 x^2 + a_3 x^3$, que tem $4$ coeficientes livres.`,
            },
            {
              label: r`$4$`,
              correct: true,
              feedback: r`Isso mesmo! A base canônica de $P_3$ é $\{1, x, x^2, x^3\}$, com $3+1=4$ vetores.`,
            },
            {
              label: r`Infinita`,
              feedback: r`Há infinitos polinômios em $P_3$, mas todos são gerados por apenas $4$ monômios ($1, x, x^2, x^3$). Só o espaço de todos os polinômios sem limite de grau tem dimensão infinita.`,
            },
          ],
        },
      ],
    },
    {
      id: "coordenadas",
      title: "Coordenadas",
      blocks: [
        {
          type: "text",
          text: r`Quando fixamos uma **base ordenada** $B=(v_1,\dots,v_n)$ de $V$, todo vetor $v\in V$ se escreve de uma **única** maneira como $v=a_1v_1+\dots+a_nv_n$. Os pesos $(a_1,\dots,a_n)$ são as **coordenadas** de $v$ na base $B$, denotadas por $[v]_B$.`,
        },
        {
          type: "intuition",
          title: "Coordenadas são a receita de montagem naquela base",
          text: r`Na base canônica de $\mathbb R^3$, $(1,2,3)=1e_1+2e_2+3e_3$, então as coordenadas são as próprias entradas. Quando mudamos para outra base $B$, você está trocando os eixos de referência: $[v]_B$ diz quantos passos andar em cada novo eixo para chegar ao mesmo ponto $v$. **A ordem dos vetores em $B$ importa**: trocar $v_1$ e $v_2$ de lugar troca $a_1$ e $a_2$ de lugar.`,
        },
        {
          type: "recipe",
          title: "Como calcular [v]_B",
          steps: [
            r`Monte a equação vetorial $v = a_1v_1 + a_2v_2 + \dots + a_nv_n$.`,
            r`Iguale entrada por entrada (ou coeficiente a coeficiente, no caso de polinômios e matrizes) para obter um sistema linear nas incógnitas $a_1,\dots,a_n$.`,
            r`Resolva o sistema; a solução única $(a_1,\dots,a_n)$ é $[v]_B$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando coordenadas numa base não canônica",
          open: true,
          statement: r`Encontre as coordenadas de $v=(1,2,3)$ na base $B=\{(1,0,0),\ (1,1,0),\ (1,1,1)\}$.`,
          understand: r`Queremos descobrir os números $a,b,c$ tais que $a(1,0,0)+b(1,1,0)+c(1,1,1)=(1,2,3)$.`,
          steps: [
            r`**Expanda a combinação linear:** $$a(1,0,0)+b(1,1,0)+c(1,1,1)=(a+b+c,\ b+c,\ c).$$`,
            r`**Iguale ao vetor $v=(1,2,3)$** para montar o sistema: $$\begin{cases}a+b+c=1\\ b+c=2\\ c=3\end{cases}$$`,
            r`**Resolva de baixo para cima:** da última equação, $c=3$. Substituindo na segunda, $b+3=2\implies b=-1$. Substituindo na primeira, $a+(-1)+3=1\implies a=-1$.`,
          ],
          answer: r`$[v]_B=(-1,-1,3)$`,
          pitfalls: [
            r`Não confunda achar $[v]_B$ com calcular $1\cdot v_1 + 2\cdot v_2 + 3\cdot v_3$: os números $(1,2,3)$ são as coordenadas na base **canônica**, não os coeficientes na base $B$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Qual é o vetor de coordenadas do polinômio $p(x)=5-2x^2$ na base ordenada $B=(1,\ x,\ x^2)$ de $P_2$?`,
          options: [
            {
              label: r`$(5,-2,0)$`,
              feedback: r`Atenção à ordem da base $B=(1, x, x^2)$! A segunda posição corresponde ao coeficiente de $x$ (que é $0$), e a terceira ao de $x^2$ (que é $-2$).`,
            },
            {
              label: r`$(5,0,-2)$`,
              correct: true,
              feedback: r`Perfeito! Como $p(x)=5\cdot 1 + 0\cdot x + (-2)\cdot x^2$, as coordenadas na ordem $(1,x,x^2)$ são $(5,0,-2)$.`,
            },
            {
              label: r`$(-2,0,5)$`,
              feedback: r`Essa seria a resposta se a base estivesse na ordem $(x^2, x, 1)$. Como a base dada começa em $1$ e termina em $x^2$, inverta a ordem.`,
            },
          ],
        },
      ],
    },
    {
      id: "extrair-completar",
      title: "Extrair e completar bases",
      blocks: [
        {
          type: "text",
          text: r`Em problemas reais, você raramente recebe uma base pronta. Ou recebe **vetores demais** (um conjunto gerador com vetores redundantes que precisa ser enxugado), ou recebe **vetores de menos** (um conjunto LI que precisa ser completado até virar base).`,
        },
        {
          type: "recipe",
          title: "Como extrair uma base de um conjunto gerador",
          steps: [
            r`Coloque os vetores dados **como colunas** de uma matriz $A$.`,
            r`Escalone $A$ até identificar as **colunas com pivô**.`,
            r`Monte a base pegando os **vetores originais** que ocupavam essas posições de pivô (as colunas sem pivô são combinações das anteriores e devem ser descartadas).`,
          ],
        },
        {
          type: "warning",
          text: r`Atenção ao colocar vetores em **colunas**: operações elementares nas linhas preservam quais colunas são LI ou LD, mas **alteram o espaço coluna**. Por isso, após escalonar, volte e pegue os **vetores originais** das colunas pivô! (Se preferir colocar os vetores em **linhas**, aí sim as linhas não nulas da matriz escalonada já são base do espaço gerado.)`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Completando um conjunto LI até virar base",
          open: true,
          statement: r`Complete o conjunto LI $S=\{(1,2,0)\}$ até formar uma base de $\mathbb R^3$.`,
          understand: r`Como $\dim\mathbb R^3=3$ e já temos $1$ vetor não nulo, precisamos acrescentar mais $2$ vetores de modo que o trio final seja LI ($\det\ne 0$). A aposta mais fácil é testar vetores da base canônica.`,
          steps: [
            r`**Tente acrescentar $e_1=(1,0,0)$ e $e_3=(0,0,1)$** (ou teste um por vez). Colocando os três vetores como colunas numa matriz $3\times 3$: $$A=${m([1, 1, 0], [2, 0, 0], [0, 0, 1])}.$$`,
            r`**Calcule o determinante** (expandindo pela última linha, que só tem um elemento não nulo): $$\det A = 1\cdot\det${m([1, 1], [2, 0])}=1\cdot(0-2)=-2\ne 0.$$`,
            r`**Conclua pelo atalho da dimensão:** $3$ vetores LI em $\mathbb R^3$ já formam uma base.`,
          ],
          answer: r`Por exemplo, $\{(1,2,0),\ (1,0,0),\ (0,0,1)\}$ é base de $\mathbb R^3$.`,
          takeaway: r`Para completar uma base em $\mathbb R^n$, comece tentando os vetores da base canônica ($e_1,e_2,\dots$) e confira com determinante ou escalonamento.`,
        },
        {
          type: "formula",
          title: "Dimensão da soma (prévia da próxima aula)",
          text: r`$$\dim(U+W)=\dim U+\dim W-\dim(U\cap W).$$ Na próxima aula vamos ver como usar essa relação para calcular dimensões sem fazer contas desnecessárias.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\{(1,0),(0,1)\}$ é base de $\mathbb R^2$?`, r`É a base canônica.`, [r`É LI e gera $\mathbb R^2$.`], r`Sim`),
      ex(r`Qual a dimensão de $P_2$?`, r`Base $\{1,x,x^2\}$.`, [r`Três vetores.`], r`$3$`),
      ex(r`Qual a dimensão de $M_{2\times2}$?`, r`Quantas entradas livres?`, [r`Quatro entradas, base com quatro matrizes.`], r`$4$`),
      ex(r`$\{(1,1),(2,2)\}$ é base de $\mathbb R^2$?`, r`São LI?`, [r`$(2,2)=2(1,1)$: LD.`], r`Não`),
      ex(r`Coordenadas de $(3,5)$ na base canônica.`, r`Na canônica, as coordenadas são as próprias entradas.`, [r`$(3,5)=3e_1+5e_2$.`], r`$(3,5)$`),
    ],
    [
      ex(r`Coordenadas de $(3,5)$ na base $\{(1,1),(1,-1)\}$.`, r`Resolva $a+b=3$, $a-b=5$.`, [r`$a=4$, $b=-1$.`], r`$(4,-1)$`),
      ex(r`Base e dimensão de $W=\{(x,y,z):\ x+y-z=0\}$.`, r`Isole $z$.`, [r`$(x,y,x+y)=x(1,0,1)+y(0,1,1)$.`], r`$\{(1,0,1),(0,1,1)\}$, dimensão $2$`),
      ex(r`$\{(1,1,0),(1,0,1),(0,1,1)\}$ é base de $\mathbb R^3$?`, r`Determinante.`, [r`$\det${m([1, 1, 0], [1, 0, 1], [0, 1, 1])}=1(0-1)-1(1-0)+0=-2\ne0$.`], r`Sim`),
      ex(r`Coordenadas de $p=2+3x+x^2$ na base $\{1,x,x^2\}$.`, r`Leia os coeficientes.`, [r`$p=2\cdot1+3\cdot x+1\cdot x^2$.`], r`$(2,3,1)$`),
      ex(r`Base e dimensão das matrizes $2\times2$ simétricas.`, r`$${m(["a", "b"], ["b", "c"])}$ tem três números livres.`, [r`$a${m([1, 0], [0, 0])}+b${m([0, 1], [1, 0])}+c${m([0, 0], [0, 1])}$.`], r`Dimensão $3$, com essas três matrizes como base`),
    ],
    [
      ex(r`Base e dimensão de $\operatorname{span}\{(1,2,1),(2,4,2),(1,0,1),(0,1,0)\}$.`, r`Procure relações entre os vetores.`, [r`$(2,4,2)=2(1,2,1)$ e $(1,2,1)=(1,0,1)+2(0,1,0)$.`, r`$(1,0,1)$ e $(0,1,0)$ são LI.`], r`Base $\{(1,0,1),(0,1,0)\}$, dimensão $2$`),
      ex(r`Complete $\{(1,1,0)\}$ até uma base de $\mathbb R^3$.`, r`Acrescente vetores da base canônica e teste o determinante.`, [r`$\{(1,1,0),(0,1,0),(0,0,1)\}$: $\det${m([1, 0, 0], [1, 1, 0], [0, 0, 1])}=1\ne0$.`], r`Por exemplo, $\{(1,1,0),(0,1,0),(0,0,1)\}$`),
      ex(r`Base e dimensão de $W=\{(x,y,z,w):\ x+y=0,\ z-w=0\}$.`, r`Duas equações independentes em quatro variáveis.`, [r`$y=-x$, $w=z$: $(x,-x,z,z)=x(1,-1,0,0)+z(0,0,1,1)$.`], r`$\{(1,-1,0,0),(0,0,1,1)\}$, dimensão $2$`),
      ex(r`Coordenadas de $(1,2,3)$ na base $\{(1,0,0),(1,1,0),(1,1,1)\}$.`, r`Resolva de baixo para cima.`, [r`$c=3$, $b+c=2\Rightarrow b=-1$, $a+b+c=1\Rightarrow a=-1$.`], r`$(-1,-1,3)$`),
      ex(r`$U$ é o plano $z=0$ e $W$ o plano $x=0$ em $\mathbb R^3$. Calcule $\dim(U+W)$.`, r`A interseção é o eixo $y$.`, [r`$\dim(U\cap W)=1$.`, r`$2+2-1=3$.`], r`$3$ (ou seja, $U+W=\mathbb R^3$)`),
    ],
    [
      ex(r`Base e dimensão de $\{p\in P_3:\ p(1)=p(-1)=0\}$.`, r`$p$ tem as raízes $1$ e $-1$: é múltiplo de $x^2-1$.`, [r`$p=(x^2-1)(a+bx)=a(x^2-1)+b(x^3-x)$.`], r`Base $\{x^2-1,\ x^3-x\}$, dimensão $2$`),
      ex(r`Para quais $k$ o conjunto $\{(1,k,0),(0,1,k),(k,0,1)\}$ é base de $\mathbb R^3$?`, r`Determinante não nulo.`, [r`$\det${m([1, 0, "k"], ["k", 1, 0], [0, "k", 1])}=1(1-0)-0+k(k^2-0)=1+k^3$.`], r`$k\ne-1$`),
      ex(r`Qual a dimensão das matrizes $3\times3$ triangulares superiores?`, r`Conte as entradas que podem ser não nulas.`, [r`Diagonal e acima: $3+2+1$.`], r`$6$`),
      ex(r`Por que $n$ vetores LI num espaço de dimensão $n$ formam base?`, r`Se não gerassem, dava para acrescentar um vetor fora do gerado.`, [r`Acrescentar um vetor fora do gerado manteria LI, dando $n+1$ vetores LI num espaço de dimensão $n$, o que é impossível.`], r`Porque eles automaticamente geram o espaço`),
      ex(r`$W_1=\operatorname{span}\{(1,0,1),(0,1,1)\}$ e $W_2=\operatorname{span}\{(1,1,0),(1,2,1)\}$. Calcule $\dim(W_1\cap W_2)$.`, r`Ache a equação de cada plano.`, [r`$W_1$: $x+y-z=0$. $W_2$: normal $(1,1,0)\times(1,2,1)=(1,-1,1)$, plano $x-y+z=0$.`, r`Interseção: somando, $x=0$; então $y=z$: $\operatorname{span}\{(0,1,1)\}$.`], r`$1$`),
    ],
  ],
  moreTopics: [],
};

export const operacoesSubespacos: Lesson = {
  slug: "operacoes-com-subespacos",
  title: "Operação com Subespaço Vetorial",
  summary: "Soma, interseção e soma direta de subespaços, e a fórmula da dimensão.",
  goals: [
    "Calcular a soma de dois subespaços",
    "Calcular a interseção resolvendo as equações juntas",
    "Decidir se uma soma é direta",
    "Usar dim(U + W) = dim U + dim W − dim(U ∩ W)",
  ],
  sections: [
    {
      id: "soma-intersecao",
      title: "Soma e interseção",
      blocks: [
        {
          type: "text",
          text: r`Dados dois subespaços $U$ e $W$ de um mesmo espaço $V$, existem duas operações naturais para combinar os dois e produzir novos subespaços: a **interseção** $U\cap W$ (os vetores que pertencem aos dois ao mesmo tempo) e a **soma** $U+W=\{u+w:\ u\in U,\ w\in W\}$ (todos os vetores que conseguimos montar somando um vetor de $U$ com um vetor de $W$).`,
        },
        {
          type: "intuition",
          title: "Pense em dois planos pela origem em R³",
          text: r`A **interseção** $U\cap W$ é a reta onde os dois planos se cruzam — exige cumprir as regras dos dois, por isso encolhe. Já a **soma** $U+W$ é tudo o que você alcança combinando direções dos dois planos — como você ganhou mais liberdade, dois planos diferentes somam o espaço $\mathbb R^3$ inteiro!`,
        },
        {
          type: "compare",
          title: "Interseção vs. Soma",
          left: {
            label: "Interseção (U ∩ W)",
            tone: "neutral",
            items: [
              r`Vetores que satisfazem as condições de $U$ **e** de $W$ simultaneamente.`,
              r`Está contida tanto em $U$ quanto em $W$ ($\dim(U\cap W)\le\dim U,\dim W$).`,
              r`Método natural: **juntar as equações** de $U$ e de $W$ num único sistema.`,
            ],
          },
          right: {
            label: "Soma (U + W)",
            tone: "good",
            items: [
              r`Todas as somas $u+w$ possíveis ($u\in U$, $w\in W$).`,
              r`Contém tanto $U$ quanto $W$ — é o menor subespaço que engloba os dois.`,
              r`Método natural: **juntar os geradores** de $U$ e de $W$ e extrair uma base.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como achar U ∩ W quando os subespaços vêm por geradores",
          steps: [
            r`Escreva um vetor genérico de $U$ como combinação dos geradores de $U$ (usando parâmetros $a,b,\dots$).`,
            r`Escreva um vetor genérico de $W$ como combinação dos geradores de $W$ (usando outros parâmetros $c,d,\dots$).`,
            r`Iguale os dois vetores, resolva o sistema para achar a relação entre os parâmetros e substitua de volta em $U$ (ou em $W$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Interseção por equações",
          open: true,
          statement: r`Sejam $U=\{(x,y,z)\in\mathbb R^3:\ x+y-z=0\}$ e $W=\{(x,y,z)\in\mathbb R^3:\ x-y=0\}$. Ache uma base para $U\cap W$.`,
          understand: r`Como os dois subespaços são dados por equações cartesianas, estar em $U\cap W$ significa simplesmente obedecer às duas equações ao mesmo tempo.`,
          steps: [
            r`**Junte as duas equações** num sistema: $$\begin{cases}x+y-z=0\\ x-y=0\end{cases}$$`,
            r`**Expresse as variáveis em função de $x$:** da segunda equação, $y=x$. Substituindo na primeira, $x+x-z=0\implies z=2x$.`,
            r`**Escreva o vetor genérico e separe o parâmetro:** $(x,y,z)=(x,x,2x)=x(1,1,2)$.`,
          ],
          answer: r`$U\cap W=\operatorname{span}\{(1,1,2)\}$ (base $\{(1,1,2)\}$, dimensão $1$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Interseção quando os dois vêm por geradores",
          open: true,
          statement: r`Sejam $U=\operatorname{span}\{(1,0,1),(0,1,0)\}$ e $W=\operatorname{span}\{(1,1,0),(0,1,1)\}$. Encontre $U\cap W$.`,
          understand: r`Um vetor está em $U\cap W$ se pode ser escrito tanto com os geradores de $U$ quanto com os geradores de $W$. Vamos igualar as duas formas genéricas.`,
          steps: [
            r`**Monte um vetor em $U$ e um vetor em $W$ e iguale:** $$a(1,0,1)+b(0,1,0) = c(1,1,0)+d(0,1,1) \implies (a,\ b,\ a) = (c,\ c+d,\ d).$$`,
            r`**Iguale coordenada a coordenada:** da 1ª coordenada vem $a=c$; da 3ª coordenada vem $a=d$; e substituindo na 2ª coordenada obtemos $b=c+d=a+a=2a$.`,
            r`**Substitua de volta** em $(a,b,a)$: obtemos $(a,2a,a)=a(1,2,1)$.`,
          ],
          answer: r`$U\cap W=\operatorname{span}\{(1,2,1)\}$`,
          takeaway: r`Conferência rápida: $(1,2,1)=1(1,0,1)+2(0,1,0)\in U$ e $(1,2,1)=1(1,1,0)+1(0,1,1)\in W$. Sempre vale checar no final!`,
        },
      ],
    },
    {
      id: "formula",
      title: "A fórmula da dimensão",
      blocks: [
        {
          type: "text",
          text: r`Muitas questões nem pedem para você achar os vetores de $U+W$ ou $U\cap W$ — só querem saber a **dimensão** deles. Para isso existe uma relação exata ligando as quatro dimensões:`,
        },
        {
          type: "formula",
          title: "Fórmula de Grassmann (Dimensão da Soma)",
          text: r`$$\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$$ onde $\dim U$ e $\dim W$ são as dimensões de cada subespaço, $\dim(U+W)$ é a da soma e $\dim(U\cap W)$ é a da interseção.`,
        },
        {
          type: "intuition",
          title: "A mesma lógica do diagrama de Venn",
          text: r`Quando você soma $\dim U + \dim W$, qualquer direção independente que esteja na interseção $U\cap W$ acabou sendo contada **duas vezes** (uma em $U$ e outra em $W$). Subtrair $\dim(U\cap W)$ corrige exatamente essa contagem dupla.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Usando Grassmann sem fazer sistema",
          open: true,
          statement: r`Em $\mathbb R^3$, $U$ e $W$ são dois planos distintos que passam pela origem. Qual é a dimensão de $U\cap W$?`,
          understand: r`Não temos as equações dos planos, só o fato de serem dois planos diferentes ($\dim U=\dim W=2$) dentro de $\mathbb R^3$.`,
          steps: [
            r`**Descubra $\dim(U+W)$:** como $U+W$ contém $U$, sua dimensão é pelo menos $2$. E como $U\ne W$, $W$ tem algum vetor fora de $U$, então $U+W$ é estritamente maior que $U$. Como o espaço ambiente é $\mathbb R^3$ (dimensão $3$), a única possibilidade é $U+W=\mathbb R^3$, logo $\dim(U+W)=3$.`,
            r`**Aplique a fórmula de Grassmann:** $$3 = 2 + 2 - \dim(U\cap W) \implies \dim(U\cap W) = 4 - 3 = 1.$$`,
          ],
          answer: r`$\dim(U\cap W)=1$ (dois planos distintos pela origem em $\mathbb R^3$ sempre se cortam numa reta).`,
        },
        {
          type: "checkpoint",
          question: r`Se $U$ e $W$ são subespaços de $\mathbb R^4$ com $\dim U=2$ e $\dim W=3$, é possível que $U\cap W=\{0\}$?`,
          options: [
            {
              label: r`Sim, basta escolher vetores LI entre $U$ e $W$`,
              feedback: r`Pela fórmula de Grassmann, se $\dim(U\cap W)=0$, então $\dim(U+W)=2+3-0=5$, o que é impossível dentro de $\mathbb R^4$ (que tem dimensão máxima $4$)!`,
            },
            {
              label: r`Não, porque em $\mathbb R^4$ vale $\dim(U+W)\le 4$, o que força $\dim(U\cap W)\ge 1$`,
              correct: true,
              feedback: r`Exato! Como $\dim(U+W)=2+3-\dim(U\cap W)\le 4$, precisamos ter $\dim(U\cap W)\ge 1$: um plano e um hiperplano em $\mathbb R^4$ sempre compartilham pelo menos uma reta pela origem.`,
            },
          ],
        },
      ],
    },
    {
      id: "soma-direta",
      title: "Soma direta",
      blocks: [
        {
          type: "text",
          text: r`O caso mais limpo de soma de subespaços acontece quando $U$ e $W$ não compartilham **nenhum** vetor além do zero. Quando não há sobreposição entre eles, chamamos a soma de **soma direta** e trocamos o sinal $+$ por $\oplus$.`,
        },
        {
          type: "formula",
          title: "Definição de soma direta",
          text: r`Escrevemos $U\oplus W$ quando $U\cap W=\{0\}$. Nesse caso, todo vetor $v\in U+W$ se escreve de **um único jeito** como $v=u+w$ ($u\in U$, $w\in W$) e as dimensões se somam direto: $\dim(U\oplus W)=\dim U+\dim W$.`,
        },
        {
          type: "recipe",
          title: "Como testar se V = U ⊕ W em dimensão finita",
          steps: [
            r`**Confira primeiro as dimensões:** calcule $\dim U + \dim W$. Se não for igual a $\dim V$, **já pode responder NÃO** (é impossível dar $V=U\oplus W$).`,
            r`**Se $\dim U + \dim W = \dim V$, basta verificar só uma das duas coisas:** ou que $U\cap W=\{0\}$, ou que os geradores de $U$ e $W$ juntos geram $V$ (como a quantidade de vetores já bate com $\dim V$, uma garante a outra!).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Decompondo uma matriz em simétrica + antissimétrica",
          open: true,
          statement: r`Mostre que $M_{2\times2}=S\oplus A_{\text{anti}}$ (simétricas $\oplus$ antissimétricas) e decomponha $M=${m([1, 2], [4, 3])}$.`,
          understand: r`Uma matriz é simétrica se $B^T=B$ e antissimétrica se $C^T=-C$. Queremos provar que a interseção é só a matriz nula, que toda matriz $M$ se escreve como soma de uma de cada, e calcular essa soma para a matriz dada.`,
          steps: [
            r`**Interseção é nula:** se uma matriz $X$ pertence a $S\cap A_{\text{anti}}$, ela satisfaz $X^T=X$ e $X^T=-X$ ao mesmo tempo. Logo $X=-X\implies 2X=0\implies X=0$. Assim, $S\cap A_{\text{anti}}=\{0\}$.`,
            r`**Toda matriz se decompõe (soma gera $M_{2\times2}$):** para qualquer $M$, escreva $$M=\underbrace{\frac{M+M^T}{2}}_{B}+\underbrace{\frac{M-M^T}{2}}_{C}.$$ Repare que $B^T=\frac{M^T+M}{2}=B$ (simétrica) e $C^T=\frac{M^T-M}{2}=-C$ (antissimétrica). Logo $M_{2\times2}=S\oplus A_{\text{anti}}$.`,
            r`**Calcule para $M=${m([1, 2], [4, 3])}$:** temos $M^T=${m([1, 4], [2, 3])}$. Então: $$B=\frac{1}{2}\left(${m([1, 2], [4, 3])}+${m([1, 4], [2, 3])}\right)=\frac{1}{2}${m([2, 6], [6, 6])}=${m([1, 3], [3, 3])},\qquad C=\frac{1}{2}\left(${m([1, 2], [4, 3])}-${m([1, 4], [2, 3])}\right)=\frac{1}{2}${m([0, -2], [2, 0])}=${m([0, -1], [1, 0])}.$$`,
          ],
          answer: r`$M=${m([1, 3], [3, 3])}+${m([0, -1], [1, 0])}$`,
          takeaway: r`Confirme somando as duas parcelas no final: ${m([1, 3], [3, 3])}+${m([0, -1], [1, 0])}=${m([1, 2], [4, 3])}$, com a primeira simétrica e a segunda antissimétrica.`,
        },
        {
          type: "warning",
          text: r`Não confunda $U\cup W$ (união) com $U+W$ (soma)! A união junta apenas os vetores que já estavam em $U$ ou em $W$ — e quase nunca é subespaço. A soma $U+W$ permite **somar** um vetor de $U$ com um de $W$, preenchendo todo o menor subespaço que contém $U$ e $W$.`,
        },
        {
          type: "checkpoint",
          question: r`Em $\mathbb R^3$, $U$ é o plano $z=0$ ($\dim U=2$) e $W$ é uma reta que passa pela origem ($\dim W=1$). Quando vale $\mathbb R^3=U\oplus W$?`,
          options: [
            {
              label: r`Sempre, porque $2+1=3$`,
              feedback: r`Cuidado! $2+1=3$ é necessário, mas se a reta $W$ estiver **dentro** do plano $U$ (por exemplo, o eixo $x$), então $U\cap W=W\ne\{0\}$ e a soma $U+W$ será só o plano $U$, nunca $\mathbb R^3$.`,
            },
            {
              label: r`Somente quando a reta $W$ não estiver contida no plano $U$`,
              correct: true,
              feedback: r`Exato! Se $W\not\subseteq U$, o único ponto da reta dentro do plano é a origem ($U\cap W=\{0\}$). Junto com $\dim U+\dim W=2+1=3$, isso garante $\mathbb R^3=U\oplus W$.`,
            },
            {
              label: r`Somente quando $W$ for perpendicular ao plano $U$`,
              feedback: r`Não precisa ser perpendicular! Qualquer reta que fure o plano só na origem (como a gerada por $(1,1,1)$) dá soma direta, mesmo inclinada.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$U$ é o eixo $x$ e $W$ o eixo $y$ em $\mathbb R^2$. Quem é $U+W$? A soma é direta?`, r`$(x,y)=(x,0)+(0,y)$.`, [r`Todo vetor do plano é soma de um de cada; a interseção é só a origem.`], r`$U\oplus W=\mathbb R^2$`),
      ex(r`Com os mesmos $U$ e $W$, quem é $U\cap W$?`, r`Pontos nos dois eixos.`, [r`Só a origem.`], r`$\{0\}$`),
      ex(r`$U=\operatorname{span}\{(1,0,0)\}$ e $W=\operatorname{span}\{(0,1,0)\}$. Quem é $U+W$?`, r`Junte os geradores.`, [r`$\operatorname{span}\{(1,0,0),(0,1,0)\}$.`], r`O plano $z=0$`),
      ex(r`$\mathbb R^3=U\oplus W$, com $U$ o plano $z=0$ e $W$ o eixo $z$?`, r`Interseção e dimensões.`, [r`$U\cap W=\{0\}$ e $2+1=3$.`], r`Sim`),
      ex(r`$\dim U=2$, $\dim W=2$ em $\mathbb R^3$ e $\dim(U\cap W)=1$. Quanto vale $\dim(U+W)$?`, r`Fórmula de Grassmann.`, [r`$2+2-1$.`], r`$3$`),
    ],
    [
      ex(r`$U=\{x+y+z=0\}$ e $W=\operatorname{span}\{(1,1,1)\}$. Vale $\mathbb R^3=U\oplus W$?`, r`$(1,1,1)$ está em $U$?`, [r`$1+1+1=3\ne0$: não está, então $U\cap W=\{0\}$.`, r`$2+1=3$.`], r`Sim`),
      ex(r`$U=\{x=y\}$ e $W=\{x=-y\}$ em $\mathbb R^2$. Vale $\mathbb R^2=U\oplus W$?`, r`São duas retas diferentes pela origem.`, [r`Interseção: $x=y=-y\Rightarrow$ só a origem; $1+1=2$.`], r`Sim`),
      ex(r`$U=\operatorname{span}\{(1,0,1),(0,1,0)\}$ e $W=\operatorname{span}\{(1,1,1)\}$. Quem são $U+W$ e $U\cap W$?`, r`$(1,1,1)$ está em $U$?`, [r`$(1,1,1)=(1,0,1)+(0,1,0)\in U$, então $W\subseteq U$.`], r`$U+W=U$ e $U\cap W=W$`),
      ex(r`Decomponha $A=${m([1, 2], [4, 3])}$ em simétrica + antissimétrica.`, r`$\frac{A+A^T}{2}$ e $\frac{A-A^T}{2}$.`, [r`$A^T=${m([1, 4], [2, 3])}$.`], r`$${m([1, 3], [3, 3])}+${m([0, -1], [1, 0])}$`),
      ex(r`$U=\{x=0\}$ e $W=\{y=0\}$ em $\mathbb R^3$. Quem é $U\cap W$?`, r`Junte as equações.`, [r`$x=y=0$, $z$ livre.`], r`O eixo $z$: $\operatorname{span}\{(0,0,1)\}$`),
    ],
    [
      ex(r`$U=\operatorname{span}\{(1,1,0,0),(0,1,1,0)\}$ e $W=\operatorname{span}\{(0,0,1,1),(1,0,0,1)\}$. A soma é direta?`, r`Veja se os quatro vetores juntos são LI.`, [r`$(1,1,0,0)-(0,1,1,0)+(0,0,1,1)=(1,0,0,1)$: LD.`, r`$\dim(U+W)=3$, então $\dim(U\cap W)=2+2-3=1$; por exemplo $(1,0,-1,0)$ está nos dois.`], r`Não: $U\cap W=\operatorname{span}\{(1,0,-1,0)\}$`),
      ex(r`Decomponha $1+2x+3x^2+4x^3$ em parte par + parte ímpar.`, r`Par: potências pares de $x$.`, [r`Par: $1+3x^2$. Ímpar: $2x+4x^3$.`], r`$(1+3x^2)+(2x+4x^3)$`),
      ex(r`$U=\{x+y-z=0\}$ e $W=\{x-y=0\}$ em $\mathbb R^3$. Ache $U\cap W$.`, r`Junte as equações.`, [r`$x=y$, $z=2x$.`], r`$\operatorname{span}\{(1,1,2)\}$`),
      ex(r`$U=\operatorname{span}\{(1,0,0),(0,1,0)\}$. Encontre $W$ com $\mathbb R^3=U\oplus W$.`, r`Uma reta fora do plano $z=0$.`, [r`$W=\operatorname{span}\{(0,0,1)\}$: interseção zero e $2+1=3$.`], r`Por exemplo, $W=\operatorname{span}\{(0,0,1)\}$`),
      ex(r`$U=\operatorname{span}\{(1,2,3)\}$ e $W=\operatorname{span}\{(2,4,6)\}$. Quem são $U+W$ e $U\cap W$?`, r`Os geradores são paralelos.`, [r`$(2,4,6)=2(1,2,3)$: $U=W$.`], r`$U+W=U\cap W=U$`),
    ],
    [
      ex(r`Mostre que $U\cup W$ só é subespaço quando um contém o outro.`, r`Suponha $u\in U\setminus W$ e $w\in W\setminus U$ e olhe $u+w$.`, [r`Se $u+w\in U$, então $w=(u+w)-u\in U$, contradição. Se $u+w\in W$, então $u\in W$, contradição.`, r`Logo $u+w\notin U\cup W$.`], r`Só quando $U\subseteq W$ ou $W\subseteq U$`),
      ex(r`Em $M_{2\times2}$, $U$ são as triangulares superiores e $W$ as inferiores. Calcule $U+W$, $U\cap W$ e confira a fórmula.`, r`O que está nas duas?`, [r`$U\cap W$ são as diagonais (dimensão $2$).`, r`$\dim(U+W)=3+3-2=4$: é $M_{2\times2}$ inteiro.`], r`$U+W=M_{2\times2}$; $U\cap W=$ diagonais`),
      ex(r`$U=\{x+y=0\}$ e $W=\{z+w=0\}$ em $\mathbb R^4$. Base de $U\cap W$.`, r`Junte as duas equações.`, [r`$y=-x$, $w=-z$: $(x,-x,z,-z)$.`], r`$\{(1,-1,0,0),(0,0,1,-1)\}$`),
      ex(r`$\mathbb R^2=U\oplus W$ com $U=\operatorname{span}\{(1,1)\}$ e $W=\operatorname{span}\{(1,-1)\}$. Decomponha $(3,1)$.`, r`$(3,1)=a(1,1)+b(1,-1)$.`, [r`$a+b=3$, $a-b=1$: $a=2$, $b=1$.`], r`$(3,1)=(2,2)+(1,-1)$`),
      ex(r`Mostre que $U+W$ é o menor subespaço que contém $U$ e $W$.`, r`Qualquer subespaço que contém $U$ e $W$ contém as somas.`, [r`Se $S$ é subespaço com $U,W\subseteq S$, então $u+w\in S$ para todo $u,w$, ou seja, $U+W\subseteq S$.`], r`Todo subespaço que contém os dois contém $U+W$`),
    ],
  ],
  moreTopics: [],
};
