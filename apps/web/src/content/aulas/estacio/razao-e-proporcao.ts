import type { Lesson } from "../types";

const r = String.raw;

/** Razão e Proporção, da Matemática Básica da Estácio. */
export const razaoEProporcao: Lesson = {
  slug: "razao-e-proporcao",
  title: "Razão e Proporção",
  summary:
    "Como comparar quantidades com razões e escalas, usar proporções, identificar grandezas direta e inversamente proporcionais e resolver regras de três simples e compostas.",
  goals: [
    "Interpretar razões, proporções e escalas (incluindo conversão de unidades)",
    "Distinguir razão parte-parte de razão parte-todo em problemas de mistura e divisão",
    "Decidir se duas grandezas são direta ou inversamente proporcionais",
    "Montar e resolver regras de três simples e compostas sem multiplicar cruzado no escuro",
  ],
  sections: [
    {
      id: "por-que-proporcao",
      title: "Por que comparar por razão e proporção?",
      blocks: [
        {
          type: "text",
          text: r`Imagine dois descontos de $20$ reais: em um lanche de $40$ reais, você pagou metade do preço; em uma TV de $4\,000$ reais, mal fez diferença. Comparar por **diferença** ($40-20$ vs. $4\,000-20$) esconde o tamanho relativo da mudança. Quando você divide uma quantidade pela outra, aparece a ideia de **razão** — a base de receitas, escalas de mapas, diluições, consumo de combustível e prazos de obra.`,
        },
        {
          type: "intuition",
          title: "Pense na receita que mantém o sabor",
          text: r`Se um bolo leva $2$ ovos para cada $3$ xícaras de farinha e você quer fazer um bolo maior sem alterar a textura, precisa multiplicar os dois ingredientes pelo **mesmo fator** ($4$ ovos e $6$ xícaras, ou $6$ ovos e $9$ xícaras). Manter uma **proporção** é exatamente isso: variar as quantidades mantendo a mesma relação entre elas.`,
        },
        {
          type: "recipe",
          title: "O roteiro desta aula",
          steps: [
            r`**Ler e montar razões e escalas:** comparar grandezas na mesma unidade e usar o produto cruzado com consciência.`,
            r`**Classificar a relação entre grandezas:** descobrir se elas caminham no mesmo sentido (direta) ou em sentidos opostos (inversa).`,
            r`**Resolver regra de três simples e composta:** montar a equação coluna por coluna sem depender de macetes cegos.`,
          ],
        },
      ],
    },
    {
      id: "razao",
      title: "Razão, proporção e escalas",
      blocks: [
        {
          type: "text",
          text: r`A **razão** entre um número $a$ e um número $b$ (com $b\ne0$) é o quociente $\dfrac{a}{b}$, também escrito como $a:b$ (lê-se "$a$ está para $b$"). Ela responde quantas unidades de $a$ existem para cada unidade de $b$ — e, como toda fração, pode ser simplificada dividindo numerador e denominador pelo mesmo número.`,
        },
        {
          type: "text",
          text: r`Quando duas razões expressam a mesma comparação, temos uma **proporção**: $\dfrac{a}{b}=\dfrac{c}{d}$. Multiplicando os dois lados por $b\cdot d$ para eliminar os denominadores, chegamos à propriedade fundamental do **produto cruzado**.`,
        },
        {
          type: "formula",
          title: "Proporção, produto cruzado e propriedade da soma",
          text: r`$$\frac{a}{b}=\frac{c}{d} \iff a\cdot d = b\cdot c \qquad (b\ne0,\; d\ne0)$$ Além disso, se várias razões são iguais a uma constante $k$, a soma dos numeradores sobre a soma dos denominadores também vale $k$: $$\frac{a}{b}=\frac{c}{d}=k \implies \frac{a+c}{b+d}=k \qquad (b+d\ne0)$$`,
        },
        {
          type: "intuition",
          title: "Cuidado com razão parte-parte vs. parte-todo",
          text: r`Se uma tinta é preparada na razão $1:3$ (corante : base), isso quer dizer $1$ parte de corante para $3$ partes de base — logo, a mistura pronta tem $1+3=4$ partes no total! Portanto, o corante representa $\dfrac{1}{4}$ da mistura final, **não** $\dfrac{1}{3}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Resolvendo uma proporção simplificando antes",
          open: true,
          statement: r`Resolva $\dfrac{x}{6}=\dfrac{10}{15}$.`,
          understand: r`Queremos descobrir o valor de $x$ que torna as duas frações equivalentes. Podemos aplicar o produto cruzado direto ou simplificar a fração conhecida antes para fazer contas menores.`,
          steps: [
            r`**Simplifique a razão conhecida** dividindo numerador e denominador por $5$: $$\frac{10}{15}=\frac{10\div 5}{15\div 5}=\frac{2}{3}.$$`,
            r`**Reescreva a proporção e aplique o produto cruzado** ($a\cdot d = b\cdot c$): $$\frac{x}{6}=\frac{2}{3} \implies 3\cdot x = 6\cdot 2 \implies 3x = 12.$$`,
            r`**Isole $x$** dividindo os dois lados por $3$: $$x = \frac{12}{3} = 4.$$`,
          ],
          answer: r`$x=4$`,
          takeaway: r`Simplificar uma das frações antes de multiplicar cruzado evita números grandes e reduz erros de conta.`,
        },
        {
          type: "text",
          text: r`Uma **escala** é uma razão especial muito cobrada em provas: ela compara uma medida no desenho (mapa, planta ou maquete) com a medida correspondente na vida real.`,
        },
        {
          type: "formula",
          title: "Escala cartográfica e conversão de unidades",
          text: r`$$\text{Escala}=\frac{\text{medida no desenho}}{\text{medida real}}$$ As duas medidas precisam estar na **mesma unidade** (em geral, centímetros). Para converter comprimentos no fim da conta: $$1\text{ m}=100\text{ cm} \qquad \text{e} \qquad 1\text{ km}=1\,000\text{ m}=100\,000\text{ cm}$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Descobrindo a distância real pela escala",
          open: true,
          statement: r`Em um mapa na escala $1:250\,000$, a distância entre duas cidades mede $4\text{ cm}$. Qual é a distância real entre elas, em quilômetros?`,
          understand: r`A escala $1:250\,000$ significa que cada $1\text{ cm}$ no mapa corresponde a $250\,000\text{ cm}$ na realidade. Montamos a proporção em centímetros e depois convertemos para quilômetros.`,
          steps: [
            r`**Monte a proporção** mantendo as duas medidas em centímetros: $$\frac{1}{250\,000}=\frac{4}{d_{\text{real}}}.$$`,
            r`**Aplique o produto cruzado:** $$1\cdot d_{\text{real}} = 4\cdot 250\,000 = 1\,000\,000\text{ cm}.$$`,
            r`**Converta de centímetros para quilômetros** dividindo por $100\,000$ (ou cortando $5$ zeros): $$d_{\text{real}}=\frac{1\,000\,000}{100\,000}=10\text{ km}.$$`,
          ],
          answer: r`$10\text{ km}$`,
          pitfalls: [
            r`Dividir por $1\,000$ em vez de $100\,000$: $1\,000$ converte **metros** para quilômetros, não centímetros!`,
          ],
          takeaway: r`Na dúvida, faça em duas etapas: de cm para m corte $2$ zeros ($\div 100$); de m para km corte mais $3$ zeros ($\div 1\,000$).`,
        },
        {
          type: "compare",
          title: "Atenção em razões e escalas",
          left: {
            label: "Jeito certo",
            tone: "good",
            items: [
              r`Simplificar a fração conhecida antes de multiplicar cruzado.`,
              r`Colocar desenho e medida real na **mesma unidade** antes de montar a escala.`,
              r`Somar as partes da razão ($a+b$) quando o problema der o **total** da mistura.`,
            ],
          },
          right: {
            label: "Erro clássico de prova",
            tone: "bad",
            items: [
              r`Misturar cm e km na mesma razão de escala sem converter.`,
              r`Confundir razão entre duas partes ($1:4$) com fração do total ($\frac14$ em vez de $\frac15$).`,
              r`Multiplicar em linha reta ($\frac{a}{b}=\frac{c}{d} \Rightarrow a\cdot c=b\cdot d$) em vez de cruzado.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Para preparar $600\text{ mL}$ de refresco, o rótulo pede uma diluição na razão $1:5$ (xarope : água). Quantos mL de xarope devem ser usados?`,
          options: [
            {
              label: r`$120\text{ mL}$`,
              feedback: r`Cuidado! Você dividiu $600$ por $5$, mas a razão $1:5$ significa $1$ parte de xarope e $5$ partes de água — são $6$ partes no total, não $5$.`,
            },
            {
              label: r`$100\text{ mL}$`,
              correct: true,
              feedback: r`Exato! Somando $1+5=6$ partes iguais, cada parte vale $\dfrac{600}{6}=100\text{ mL}$. Como o xarope corresponde a $1$ parte, vão $100\text{ mL}$ de xarope (e $500\text{ mL}$ de água).`,
            },
            {
              label: r`$500\text{ mL}$`,
              feedback: r`$500\text{ mL}$ é a quantidade de **água** ($5$ das $6$ partes), não de xarope. Releia sempre qual parte a pergunta pede.`,
            },
          ],
        },
      ],
    },
    {
      id: "regra-de-tres",
      title: "Grandezas proporcionais e regra de três",
      blocks: [
        {
          type: "text",
          text: r`Antes de montar qualquer regra de três, você precisa responder à pergunta mais importante do problema: **como as grandezas variam entre si?** Duas grandezas proporcionais sempre se encaixam em um de dois comportamentos opostos.`,
        },
        {
          type: "compare",
          title: "Diretamente vs. Inversamente proporcionais",
          left: {
            label: "Diretamente proporcionais",
            tone: "good",
            items: [
              r`**Ideia:** se uma dobra, a outra também dobra; se cai pela metade, a outra também cai pela metade.`,
              r`**Constante:** a **razão** $\dfrac{y}{x}=k$ permanece fixa.`,
              r`**Exemplos:** quantidade de produto e valor pago; horas trabalhadas e peças produzidas.`,
              r`**Divisão proporcional a $p, q$:** cada parte vale $p\cdot k$ e $q\cdot k$, somando $(p+q)k$.`,
            ],
          },
          right: {
            label: "Inversamente proporcionais",
            tone: "neutral",
            items: [
              r`**Ideia:** se uma dobra, a outra cai pela metade; se triplica, a outra fica dividida por $3$.`,
              r`**Constante:** o **produto** $x\cdot y=k$ permanece fixo.`,
              r`**Exemplos:** velocidade e tempo de viagem; número de operários e dias de obra.`,
              r`**Divisão inversa a $p, q$:** equivale a dividir **diretamente** pelos inversos $\dfrac{1}{p}$ e $\dfrac{1}{q}$.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Por que NÃO se multiplica cruzado na inversa?",
          text: r`Pense em uma viagem de $240\text{ km}$: a $60\text{ km/h}$ você leva $4\text{ h}$ ($60\cdot 4=240$); a $120\text{ km/h}$ você leva $2\text{ h}$ ($120\cdot 2=240$). O que fica constante é a **multiplicação na mesma linha**, e não em cruz! Se você multiplicasse cruzado, concluiria que dobrando a velocidade a viagem demoraria o dobro ($8\text{ h}$), o que não faz sentido.`,
        },
        {
          type: "recipe",
          title: "Como resolver qualquer regra de três (simples ou composta)",
          steps: [
            r`**Organize os dados em colunas**, uma coluna para cada grandeza e duas linhas (cenário conhecido e cenário com a incógnita $x$).`,
            r`**Trave a coluna do $x$** e analise cada outra coluna **separadamente em relação a $x$** (imaginando todas as demais grandezas congeladas).`,
            r`Pergunte: *"Se essa grandeza aumenta, o que acontece com $x$?"* Se $x$ **aumenta** (direta), copie a fração da coluna na mesma ordem; se $x$ **diminui** (inversa), **inverta** a fração dessa coluna.`,
            r`Escreva a fração da coluna do $x$ igual ao **produto** das frações das demais colunas (já invertidas as que forem inversas) e resolva.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Regra de três simples inversa",
          open: true,
          statement: r`$6$ torneiras idênticas enchem um reservatório em $10$ horas. Em quantas horas $4$ dessas torneiras enchem o mesmo reservatório?`,
          understand: r`As duas grandezas são quantidade de torneiras e tempo. Precisamos primeiro decidir se são direta ou inversamente proporcionais antes de montar a conta.`,
          steps: [
            r`**Compare as grandezas:** com **menos** torneiras abertas, o tanque demora **mais** tempo para encher (e com mais torneiras, menos tempo). Logo, são **inversamente proporcionais**.`,
            r`**Monte usando produto constante** (ou invertendo uma das colunas): $$\text{torneiras}_1 \cdot \text{tempo}_1 = \text{torneiras}_2 \cdot \text{tempo}_2 \implies 6 \cdot 10 = 4 \cdot x.$$`,
            r`**Resolva para $x$:** $$4x = 60 \implies x = \frac{60}{4} = 15\text{ horas}.$$`,
          ],
          answer: r`$15$ horas`,
          pitfalls: [
            r`Montar $\dfrac{6}{4}=\dfrac{10}{x}$ e multiplicar cruzado daria $x=\dfrac{40}{6}\approx 6{,}7$ horas — absurdo, pois menos torneiras não podem encher mais rápido!`,
          ],
          takeaway: r`Na regra de três simples inversa, multiplique **em linha reta** (cada cenário multiplicado por si mesmo), nunca em cruz.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Regra de três composta (com direta e inversa juntas)",
          open: true,
          statement: r`Em uma fábrica, $5$ máquinas produzem $300$ peças trabalhando $6$ horas. Em quantas horas $3$ dessas máquinas produzem $450$ peças?`,
          understand: r`Temos três grandezas: **máquinas**, **peças** e **horas** (onde está o $x$). Vamos comparar máquinas com horas e peças com horas, **uma de cada vez**, deixando a outra grandeza fixa.`,
          steps: [
            r`**Organize as colunas:** no cenário 1 temos $5$ máquinas, $300$ peças e $6$ horas; no cenário 2 temos $3$ máquinas, $450$ peças e $x$ horas: $$\begin{array}{c|c|c}\text{Máquinas} & \text{Peças} & \text{Horas}\\\hline 5 & 300 & 6\\ 3 & 450 & x\end{array}$$`,
            r`**Compare cada grandeza com horas (coluna do $x$):** **máquinas $\leftrightarrow$ horas** (com peças fixas): mais máquinas exigem **menos** horas, então é **inversa** (invertemos $\frac{5}{3}$ para $\frac{3}{5}$). Já **peças $\leftrightarrow$ horas** (com máquinas fixas): mais peças exigem **mais** horas, então é **direta** (mantemos $\frac{300}{450}$).`,
            r`**Monte a equação** igualando a fração do $x$ ao produto das demais (já ajustadas): $$\frac{6}{x} = \frac{3}{5} \cdot \frac{300}{450}.$$`,
            r`**Simplifique antes de multiplicar** ($\dfrac{300}{450}=\dfrac{2}{3}$): $$\frac{6}{x} = \frac{3}{5} \cdot \frac{2}{3} = \frac{2}{5}.$$`,
            r`**Multiplique cruzado e isole $x$:** $$2x = 6\cdot 5 = 30 \implies x = 15\text{ horas}.$$`,
          ],
          answer: r`$15$ horas`,
          takeaway: r`Na regra de três composta, nunca compare máquinas com peças: compare **sempre** cada coluna com a coluna da incógnita $x$.`,
        },
        {
          type: "warning",
          text: r`Jamais saia multiplicando cruzado no piloto automático. Pergunte sempre antes: *"se esta grandeza aumenta, a grandeza do $x$ aumenta ou diminui?"*. E em problemas de **divisão em partes inversamente proporcionais** a $a, b, c$, lembre-se do truque: divida **diretamente** por $\dfrac{1}{a}, \dfrac{1}{b}, \dfrac{1}{c}$ (tirando o MMC para trabalhar com inteiros).`,
        },
        {
          type: "checkpoint",
          question: r`Uma equipe de $8$ digitadores termina um relatório em $6$ horas. Se apenas $3$ digitadores trabalharem no mesmo ritmo, em quanto tempo terminarão?`,
          options: [
            {
              label: r`$2{,}25$ horas`,
              feedback: r`Aqui houve multiplicação cruzada ($\frac{8}{3}=\frac{6}{x}$), como se fossem diretamente proporcionais. Mas menos pessoas trabalhando levam **mais** tempo, nunca menos!`,
            },
            {
              label: r`$16$ horas`,
              correct: true,
              feedback: r`Correto! Digitadores e tempo são inversamente proporcionais, então o produto é constante: $8\cdot 6 = 3\cdot x \implies 48 = 3x \implies x = 16$ horas.`,
            },
            {
              label: r`$11$ horas`,
              feedback: r`Não se soma nem subtrai a diferença de pessoas ($6+5$): proporcionalidade funciona por multiplicação/divisão, mantendo o total de $8\cdot 6 = 48$ horas-pessoa.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual a razão entre $12$ e $18$, simplificada?`,
        hint: r`Divida os dois por $6$.`,
        steps: [r`$\frac{12}{18}=\frac23$.`],
        answer: r`$\dfrac23$`,
      },
      {
        statement: r`Num mapa na escala $1:100\,000$, duas cidades estão a $5$ cm. Qual a distância real?`,
        hint: r`$5\cdot100\,000$ cm.`,
        steps: [r`$500\,000$ cm $=5$ km.`],
        answer: r`$5$ km`,
      },
      {
        statement: r`Resolva $\dfrac{3}{x}=\dfrac{9}{12}$.`,
        hint: r`Produto cruzado.`,
        steps: [r`$9x=36$.`],
        answer: r`$x=4$`,
      },
    ],
    [
      {
        statement: r`$3$ kg de feijão custam $12$ reais. Quanto custam $7$ kg?`,
        hint: r`Diretamente proporcional.`,
        steps: [r`$\frac{12}3=4$ reais por kg; $7\cdot4$.`],
        answer: r`$28$ reais`,
      },
      {
        statement: r`Divida $300$ em partes diretamente proporcionais a $2$ e $3$.`,
        hint: r`São $5$ partes iguais de $60$.`,
        steps: [r`$2\cdot60$ e $3\cdot60$.`],
        answer: r`$120$ e $180$`,
      },
      {
        statement: r`Um carro a $80$ km/h faz uma viagem em $3$ h. Quanto tempo leva a $120$ km/h?`,
        hint: r`Inversamente proporcional.`,
        steps: [r`$80\cdot3=120\cdot t$.`],
        answer: r`$2$ h`,
      },
    ],
    [
      {
        statement: r`$5$ máquinas fazem $400$ peças em $8$ horas. Quantas peças $8$ máquinas fazem em $6$ horas?`,
        hint: r`Peças crescem com máquinas e com horas.`,
        steps: [r`$400\cdot\frac85\cdot\frac68$.`],
        answer: r`$480$ peças`,
      },
      {
        statement: r`Uma receita usa $3$ xícaras de farinha para $2$ ovos. Com $5$ ovos, quantas xícaras?`,
        hint: r`$\frac32=\frac x5$.`,
        steps: [r`$2x=15$.`],
        answer: r`$7{,}5$ xícaras`,
      },
      {
        statement: r`Um suco concentrado se dilui na razão $1:4$ (suco : água). Quanto concentrado vai em $2$ L de bebida pronta?`,
        hint: r`São $5$ partes no total.`,
        steps: [r`$\frac15\cdot2$.`],
        answer: r`$0{,}4$ L`,
      },
    ],
    [
      {
        statement: r`Divida $1100$ em partes inversamente proporcionais a $2$, $3$ e $6$.`,
        hint: r`Inversamente a $2,3,6$ é diretamente a $\frac12,\frac13,\frac16$, ou seja, a $3,2,1$.`,
        steps: [r`$6$ partes de $\frac{1100}6$: $3\cdot\frac{1100}6$, $2\cdot\frac{1100}6$ e $\frac{1100}6$.`],
        answer: r`$550$, $\approx366{,}7$ e $\approx183{,}3$`,
      },
      {
        statement: r`$6$ pedreiros, trabalhando $8$ h por dia, levantam um muro em $10$ dias. Em quantos dias $4$ pedreiros, trabalhando $10$ h por dia, levantam o mesmo muro?`,
        hint: r`Dias são inversamente proporcionais a pedreiros e a horas por dia.`,
        steps: [r`$10\cdot\frac64\cdot\frac8{10}$.`],
        answer: r`$12$ dias`,
      },
      {
        statement: r`Mostre que, se $\dfrac ab=\dfrac cd$, então $\dfrac{a+c}{b+d}$ também é igual a essa razão.`,
        hint: r`Chame $\frac ab=\frac cd=k$.`,
        steps: [r`$a=kb$ e $c=kd$, então $\dfrac{a+c}{b+d}=\dfrac{k(b+d)}{b+d}=k$.`],
        answer: r`$\dfrac{a+c}{b+d}=\dfrac ab$`,
      },
    ],
  ],
  moreTopics: ["Razão e proporção", "Regra de três"],
};
