import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const fbUnidadesNotacao: Lesson = {
  slug: "unidades-notacao",
  title: "Unidades, notação científica e ordem de grandeza",
  summary:
    "Sistema Internacional (SI), prefixos, conversão de unidades, notação científica, algarismos significativos e análise dimensional.",
  goals: [
    "Usar as unidades fundamentais do Sistema Internacional (SI) e seus prefixos",
    "Converter unidades de comprimento, tempo, velocidade, área e volume sem errar a potência de 10",
    "Escrever números em notação científica e estimar ordens de grandeza",
    "Conferir se uma fórmula faz sentido usando análise dimensional",
  ],
  sections: [
    {
      id: "si-prefixos",
      title: "Sistema Internacional (SI) e prefixos",
      blocks: [
        {
          type: "text",
          text: r`Imagine ler uma receita que diz "adicione 5 de açúcar" ou uma placa que marca "limite: 60". Sem unidade, um número sozinho na Física não comunica nada — $5\text{ mm}$, $5\text{ m}$ e $5\text{ km}$ descrevem tamanhos completamente diferentes. Para evitar confusão entre laboratórios, engenheiros e países (como já aconteceu até em missões espaciais), usamos um padrão único: o **Sistema Internacional de Unidades (SI)**.`,
        },
        {
          type: "list",
          items: [
            r`**Comprimento:** metro ($\text{m}$)`,
            r`**Massa:** quilograma ($\text{kg}$)`,
            r`**Tempo:** segundo ($\text{s}$)`,
            r`**Corrente elétrica:** ampère ($\text{A}$)`,
            r`**Temperatura:** kelvin ($\text{K}$)`,
          ],
        },
        {
          type: "text",
          text: r`Todas as outras grandezas da mecânica nascem combinando essas unidades básicas: velocidade é $\text{m/s}$, aceleração é $\text{m/s}^2$, força é newton ($\text{N}=\text{kg}\cdot\text{m/s}^2$), energia é joule ($\text{J}=\text{N}\cdot\text{m}$) e potência é watt ($\text{W}=\text{J/s}$).`,
        },
        {
          type: "intuition",
          title: "Por que existem prefixos?",
          text: r`Medir o tamanho de uma bactéria em metros dá $0{,}000002\text{ m}$, e a distância entre cidades dá $450\,000\text{ m}$. Em vez de carregar fileiras de zeros, trocamos a potência de $10$ por uma letra na frente da unidade. Pense no prefixo como um **apelido numérico**: onde está escrito $\text{k}$ (quilo), você lê $\times 10^3$; onde está $\text{m}$ (mili), você lê $\times 10^{-3}$.`,
        },
        {
          type: "formula",
          title: "Prefixos mais usados na física",
          text: r`$$\text{G (giga)}=10^9,\quad \text{M (mega)}=10^6,\quad \text{k (quilo)}=10^3$$ $$\text{c (centi)}=10^{-2},\quad \text{m (mili)}=10^{-3},\quad \mu\text{ (micro)}=10^{-6},\quad \text{n (nano)}=10^{-9}$$ Para passar de uma unidade com prefixo para a unidade pura, basta substituir a letra pela potência correspondente (por exemplo, $5\text{ }\mu\text{m} = 5\times 10^{-6}\text{ m}$).`,
        },
        {
          type: "warning",
          text: r`**Atenção com o quilograma:** a unidade padrão de massa no SI já carrega o prefixo "quilo" ($\text{kg}$), e **não** o grama ($\text{g}$). Antes de jogar a massa em fórmulas como $F=ma$ ou $E_c=\frac{1}{2}mv^2$, converta sempre para $\text{kg}$ ($1\text{ kg}=1000\text{ g}$, ou seja, $1\text{ g}=10^{-3}\text{ kg}$).`,
        },
        {
          type: "checkpoint",
          question: r`Um corpo de massa $m = 500\text{ g}$ recebe uma aceleração de $2\text{ m/s}^2$. Qual é o erro de quem faz $F = 500 \times 2 = 1000\text{ N}$?`,
          options: [
            {
              label: r`Esqueceu de converter a massa de gramas para quilogramas ($\text{kg}$)`,
              correct: true,
              feedback: r`Isso mesmo! O newton ($\text{N}=\text{kg}\cdot\text{m/s}^2$) exige massa em $\text{kg}$. Como $500\text{ g} = 0{,}5\text{ kg}$, a força correta é $F = 0{,}5 \times 2 = 1\text{ N}$.`,
            },
            {
              label: r`Esqueceu de passar a aceleração para $\text{km/h}^2$`,
              feedback: r`Não! A unidade padrão de comprimento e tempo no SI é justamente metro e segundo, então $\text{m/s}^2$ já está no SI. O problema está na massa em gramas.`,
            },
            {
              label: r`Não há erro, pois grama é a unidade fundamental de massa do SI`,
              feedback: r`Armadilha clássica! Por razões históricas, a unidade-base de massa no SI é o quilograma ($\text{kg}$), e não o grama ($\text{g}$).`,
            },
          ],
        },
      ],
    },
    {
      id: "conversoes",
      title: "Conversão de unidades sem decorar",
      blocks: [
        {
          type: "text",
          text: r`Tentar decorar "para lá multiplica, para cá divide" falha na hora da prova, principalmente quando a unidade aparece ao quadrado, ao cubo ou em frações como $\text{g/cm}^3$. Existe um método universal que nunca erra: **multiplicar por frações que valem $1$** até a unidade antiga cancelar.`,
        },
        {
          type: "intuition",
          title: "Por que multiplicar por uma fração funciona?",
          text: r`Como $1\text{ km}$ e $1000\text{ m}$ são a mesma distância, a razão $\dfrac{1000\text{ m}}{1\text{ km}}$ vale exatamente $1$. Multiplicar qualquer grandeza por $1$ não muda seu valor físico — só troca a roupa dela. Escreva a unidade que você quer eliminar no lado oposto (numerador vs. denominador) para que ela corte como na álgebra.`,
        },
        {
          type: "formula",
          title: "Conversões campeãs de prova",
          text: r`$$\text{km/h} \xrightarrow{\div\,3{,}6} \text{m/s},\qquad \text{m/s} \xrightarrow{\times\,3{,}6} \text{km/h}$$ $$1\text{ m}^2 = 10^4\text{ cm}^2,\qquad 1\text{ m}^3 = 1000\text{ L} = 10^6\text{ cm}^3,\qquad 1\text{ L}=1\text{ dm}^3$$ O fator $3{,}6$ vem direto do método da fração: $\dfrac{1\text{ km}}{1\text{ h}}=\dfrac{1000\text{ m}}{3600\text{ s}}=\dfrac{1}{3{,}6}\text{ m/s}$.`,
        },
        {
          type: "compare",
          title: "Conversão linear vs. Área e Volume",
          left: {
            label: "Jeito certo (eleva o fator junto)",
            tone: "good",
            items: [
              r`Comprimento: $1\text{ m} = 10^2\text{ cm}$.`,
              r`Área: $1\text{ m}^2 = (10^2\text{ cm})^2 = 10^4\text{ cm}^2$.`,
              r`Volume: $1\text{ m}^3 = (10^2\text{ cm})^3 = 10^6\text{ cm}^3$.`,
            ],
          },
          right: {
            label: "Erro clássico (esquece o expoente)",
            tone: "bad",
            items: [
              r`Achar que $1\text{ m}^2 = 100\text{ cm}^2$ (errou por um fator de $100$!).`,
              r`Achar que $1\text{ m}^3 = 100\text{ cm}^3$ (um cubo de $1\text{ m}$ tem $100\times 100\times 100$ cubinhos de $1\text{ cm}$!).`,
              r`Multiplicar por $3{,}6$ ao ir de $\text{km/h}$ para $\text{m/s}$ (o número em $\text{m/s}$ é sempre menor!).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Velocidade em km/h e m/s",
          open: true,
          statement: r`Um carro anda a $90\text{ km/h}$. Qual é sua velocidade em $\text{m/s}$? E quantos metros ele percorre em $10\text{ s}$?`,
          understand: r`Queremos trocar $\text{km}$ por $\text{m}$ e $\text{h}$ por $\text{s}$ para que todas as unidades fiquem compatíveis com o tempo de $10\text{ s}$.`,
          steps: [
            r`**Aplique as frações unitárias** para cortar $\text{km}$ e $\text{h}$: $$90\,\frac{\text{km}}{\text{h}} \times \frac{1000\text{ m}}{1\text{ km}} \times \frac{1\text{ h}}{3600\text{ s}} = 90 \times \frac{1000}{3600}\text{ m/s} = \frac{90}{3{,}6}\text{ m/s}.$$`,
            r`**Faça a divisão:** $\dfrac{90}{3{,}6} = \dfrac{900}{36} = 25\text{ m/s}$. Isso significa que o carro avança $25$ metros a cada segundo.`,
            r`**Calcule a distância em $10\text{ s}$:** $$\Delta s = 25\,\frac{\text{m}}{\text{s}} \times 10\text{ s} = 250\text{ m}.$$`,
          ],
          answer: r`$25\text{ m/s}$ e $250\text{ m}$`,
          pitfalls: [
            r`Na dúvida se divide ou multiplica por $3{,}6$, pense no valor: $36\text{ km/h} = 10\text{ m/s}$. O número em $\text{m/s}$ é sempre menor que em $\text{km/h}$.`,
          ],
          takeaway: r`Para velocidade: $\text{km/h} \to \text{m/s}$ divide por $3{,}6$; $\text{m/s} \to \text{km/h}$ multiplica por $3{,}6$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Conversão composta (densidade)",
          open: true,
          statement: r`A densidade do alumínio é $2{,}7\text{ g/cm}^3$. Converta esse valor para $\text{kg/m}^3$.`,
          understand: r`Aqui temos uma unidade composta: grama no numerador e centímetro cúbico no denominador. Vamos converter cada parte separadamente usando potências de $10$.`,
          steps: [
            r`**Troque cada unidade pela sua equivalente no SI:** sabemos que $1\text{ g} = 10^{-3}\text{ kg}$ e que $1\text{ cm} = 10^{-2}\text{ m}$, logo $1\text{ cm}^3 = (10^{-2}\text{ m})^3 = 10^{-6}\text{ m}^3$.`,
            r`**Substitua na razão:** $$2{,}7\,\frac{\text{g}}{\text{cm}^3} = 2{,}7 \times \frac{10^{-3}\text{ kg}}{10^{-6}\text{ m}^3}.$$`,
            r`**Divida as potências de $10$** subtraindo os expoentes ($-3 - (-6) = +3$): $$2{,}7 \times 10^{-3-(-6)}\text{ kg/m}^3 = 2{,}7 \times 10^3\text{ kg/m}^3 = 2\,700\text{ kg/m}^3.$$`,
          ],
          answer: r`$2\,700\text{ kg/m}^3$`,
          takeaway: r`Para converter $\text{g/cm}^3$ para $\text{kg/m}^3$, basta multiplicar por $1000$ ($10^3$).`,
        },
      ],
    },
    {
      id: "notacao-ordem",
      title: "Notação científica e ordem de grandeza",
      blocks: [
        {
          type: "text",
          text: r`Na Física lidamos ao mesmo tempo com o raio de um átomo ($\approx 0{,}0000000001\text{ m}$) e a distância até o Sol ($\approx 150\,000\,000\,000\text{ m}$). Escrever tantos zeros cansa e convida ao erro. A **notação científica** resolve isso separando o valor em um número pequeno (a mantissa) vezes uma potência de $10$.`,
        },
        {
          type: "formula",
          title: "Notação científica e ordem de grandeza",
          text: r`$$x = N \times 10^n \qquad (1 \le N < 10,\; n\in\mathbb{Z})$$ A **ordem de grandeza** é a potência de $10$ mais próxima de $x$: se $N < \sqrt{10}\approx 3{,}16$, fica $10^n$; se $N \ge 3{,}16$, sobe para $10^{n+1}$.`,
        },
        {
          type: "intuition",
          title: "Por que o corte é em 3,16 e não em 5?",
          text: r`Entre $10^0 = 1$ e $10^1 = 10$, a metade no *expoente* é $10^{0{,}5} = \sqrt{10} \approx 3{,}16$. Veja com um exemplo: $400$ ($4 \times 10^2$) está $4$ vezes acima de $100$, mas apenas $2{,}5$ vezes abaixo de $1000$. Em escala de potências (multiplicativa), $400$ está mais perto de $1000$ ($10^3$) do que de $100$ ($10^2$)!`,
        },
        {
          type: "recipe",
          title: "Como achar a notação científica e a ordem de grandeza",
          steps: [
            r`Desloque a vírgula até sobrar **um único algarismo diferente de zero** antes dela — esse é o $N$ (com $1 \le N < 10$).`,
            r`Conte quantas casas a vírgula andou: se o número original era **grande** ($\ge 10$), o expoente $n$ é positivo; se era **pequeno** ($< 1$), $n$ é negativo.`,
            r`Compare $N$ com $3{,}16$: se $N < 3{,}16$, mantenha $10^n$; se $N \ge 3{,}16$, some $1$ no expoente e responda $10^{n+1}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Velocidade da luz e raio da Terra",
          open: true,
          statement: r`A velocidade da luz no vácuo é $c=300\,000\,000\text{ m/s}$ e o raio da Terra é $R=6\,370\text{ km}$. Escreva ambos em notação científica (em metros) e dê a ordem de grandeza de cada um.`,
          understand: r`Primeiro deixamos tudo em metros, depois ajustamos a vírgula para que a mantissa fique entre $1$ e $10$ e, por fim, comparamos com $3{,}16$.`,
          steps: [
            r`**Velocidade da luz ($c$):** em $300\,000\,000$, a vírgula anda $8$ casas para a esquerda até depois do $3$: $c = 3{,}0\times 10^8\text{ m/s}$.`,
            r`**Ordem de grandeza de $c$:** como $N = 3{,}0 < 3{,}16$, o expoente não sobe. A ordem de grandeza é $10^8\text{ m/s}$.`,
            r`**Raio da Terra ($R$) em metros:** trocando $\text{km}$ por $10^3\text{ m}$, temos $R = 6\,370 \times 10^3\text{ m} = 6\,370\,000\text{ m}$. Movendo a vírgula $6$ casas para a esquerda: $R = 6{,}37\times 10^6\text{ m}$.`,
            r`**Ordem de grandeza de $R$:** como $N = 6{,}37 \ge 3{,}16$, o expoente sobe uma unidade ($6+1=7$): a ordem de grandeza é $10^7\text{ m}$.`,
          ],
          answer: r`$c=3{,}0\times 10^8\text{ m/s}$ (OG: $10^8\text{ m/s}$) e $R=6{,}37\times 10^6\text{ m}$ (OG: $10^7\text{ m}$)`,
          pitfalls: [
            r`Deixar $R = 63{,}7 \times 10^5\text{ m}$ e comparar $63{,}7$ com $3{,}16$: só podemos comparar com $3{,}16$ depois que $N$ estiver entre $1$ e $10$.`,
          ],
          takeaway: r`Coloque sempre na forma padrão $1 \le N < 10$ antes de testar o corte $3{,}16$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a ordem de grandeza da espessura de uma folha de papel de $0{,}00045\text{ m}$?`,
          options: [
            {
              label: r`$10^{-4}\text{ m}$`,
              feedback: r`Cuidado! Em notação científica, $0{,}00045 = 4{,}5 \times 10^{-4}\text{ m}$. Como $4{,}5 \ge 3{,}16$, o expoente precisa subir $1$ unidade: $-4 + 1 = -3$.`,
            },
            {
              label: r`$10^{-3}\text{ m}$`,
              correct: true,
              feedback: r`Perfeito! Escrevemos $4{,}5 \times 10^{-4}\text{ m}$. Como $4{,}5 \ge 3{,}16$, somamos $+1$ ao expoente negativo: $-4 + 1 = -3$, dando $10^{-3}\text{ m}$ ($1\text{ mm}$ está mais perto de $0{,}45\text{ mm}$ do que $0{,}1\text{ mm}$!).`,
            },
            {
              label: r`$10^{-5}\text{ m}$`,
              feedback: r`Atenção ao sinal: subir a potência de $10$ significa somar $+1$ no expoente ($-4+1=-3$), e não deixar mais negativo ($-5$).`,
            },
          ],
        },
      ],
    },
    {
      id: "analise-dimensional",
      title: "Análise dimensional: o detector de fórmulas erradas",
      blocks: [
        {
          type: "text",
          text: r`Você nunca pode somar $3\text{ metros}$ com $2\text{ segundos}$, nem dizer que uma velocidade é igual a uma força. Toda equação física verdadeira precisa ter a **mesma dimensão física dos dois lados**. Na **análise dimensional**, trocamos cada grandeza por suas dimensões fundamentais — comprimento ($L$), massa ($M$) e tempo ($T$) — para verificar fórmulas ou descobrir unidades.`,
        },
        {
          type: "formula",
          title: "Dimensões básicas da mecânica",
          text: r`$$[v]=LT^{-1},\qquad [a]=LT^{-2},\qquad [F]=MLT^{-2},\qquad [E]=ML^2T^{-2}$$ Cada expressão vem direto da definição: como $F = m\cdot a$, multiplicamos $[m]=M$ por $[a]=LT^{-2}$ e obtemos $[F]=MLT^{-2}$.`,
        },
        {
          type: "compare",
          title: "O que a análise dimensional garante vs. O que ela não vê",
          left: {
            label: "O que ela detecta com certeza",
            tone: "good",
            items: [
              r`Fórmulas com sinais ou expoentes errados (ex.: confundir $\sqrt{L/g}$ com $\sqrt{g/L}$).`,
              r`A unidade no SI de qualquer constante desconhecida numa equação.`,
              r`A forma de leis físicas ligando grandezas (a menos de um número puro).`,
            ],
          },
          right: {
            label: "Limitações do método",
            tone: "bad",
            items: [
              r`Números puros como $2$, $\pi$ ou $\frac{1}{2}$ são adimensionais ($[2\pi]=1$).`,
              r`Ela não diferencia $E_c = \frac{1}{2}mv^2$ de $E_c = mv^2$ — ambas têm dimensão $ML^2T^{-2}$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Testando a fórmula do pêndulo",
          open: true,
          statement: r`Alguém chutou na prova que o período de um pêndulo é $T=2\pi\sqrt{g/L}$. Use análise dimensional para verificar se a fórmula pode estar certa.`,
          understand: r`Período $T$ é um intervalo de tempo (dimensão $T$). Se o lado direito não der dimensão $T$, a fórmula está garantidamente errada.`,
          steps: [
            r`**Lado esquerdo:** como o período é o tempo de uma oscilação completa, $[T] = T$.`,
            r`**Lado direito (dentro da raiz):** $2\pi$ é adimensional. Já a gravidade é uma aceleração ($[g] = LT^{-2}$) e o comprimento do fio é $[L] = L$. Dividindo um pelo outro: $$\left[\frac{g}{L}\right] = \frac{LT^{-2}}{L} = T^{-2}.$$`,
            r`**Tire a raiz quadrada:** $$\left[2\pi\sqrt{\frac{g}{L}}\right] = \sqrt{T^{-2}} = (T^{-2})^{1/2} = T^{-1}.$$`,
            r`**Compare os dois lados:** $T^{-1}$ é unidade de **frequência** ($\text{s}^{-1} = \text{Hz}$), não de tempo ($T$)! Para dar $T$, a fração dentro da raiz teria que estar invertida: $\sqrt{L/g}$ dá $\sqrt{L/(LT^{-2})} = \sqrt{T^2} = T$.`,
          ],
          answer: r`Está incorreta: o lado direito tem dimensão $T^{-1}$, não $T$ (o correto usa $\sqrt{L/g}$).`,
          takeaway: r`Na prova, se bater dúvida se um termo multiplica ou divide, cheque as dimensões: leva 20 segundos e salva pontos.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Converta $72\text{ km/h}$ para $\text{m/s}$.`,
        r`Divida por $3{,}6$.`,
        [r`$v=\frac{72}{3{,}6}=20\text{ m/s}$.`],
        r`$20\text{ m/s}$`,
        {
          pitfalls: [r`Multiplicar por $3{,}6$ em vez de dividir: lembre que o número em $\text{m/s}$ é sempre menor que em $\text{km/h}$.`],
          takeaway: r`$\text{km/h}\to\text{m/s}$: divide por $3{,}6$; o caminho inverso multiplica.`,
        },
      ),
      exm(
        r`Escreva $0{,}00045\text{ m}$ em notação científica e em milímetros.`,
        r`Desloque a vírgula até ficar um dígito entre $1$ e $9$.`,
        [
          r`Deslocando a vírgula $4$ casas para a direita: $4{,}5\times 10^{-4}\text{ m}$.`,
          r`Como $1\text{ m}=10^3\text{ mm}$, multiplicamos por $10^3$: $4{,}5\times 10^{-1}\text{ mm}=0{,}45\text{ mm}$.`,
        ],
        r`$4{,}5\times 10^{-4}\text{ m}=0{,}45\text{ mm}$`,
        {
          takeaway: r`Número menor que $1$ tem expoente negativo na notação científica.`,
        },
      ),
      exm(
        r`Qual é a ordem de grandeza de $1$ dia, em segundos?`,
        r`Calcule $24\times 60\times 60$, ponha em notação científica e compare com $3{,}16$.`,
        [
          r`$1\text{ dia}=24\times 3600=86\,400\text{ s}=8{,}64\times 10^4\text{ s}$.`,
          r`Como $8{,}64\ge 3{,}16$, a ordem de grandeza é $10^5\text{ s}$.`,
        ],
        r`$10^5\text{ s}$`,
        {
          pitfalls: [r`Responder $10^4\text{ s}$ esquecendo de verificar se $N\ge 3{,}16$.`],
          takeaway: r`Sempre compare a mantissa com $\sqrt{10}\approx 3{,}16$.`,
        },
      ),
    ],
    [
      exm(
        r`Uma piscina tem $25\,000\text{ L}$ de água. Qual é esse volume em $\text{m}^3$ e em $\text{cm}^3$?`,
        r`Use $1\text{ m}^3=1000\text{ L}$ e $1\text{ L}=1000\text{ cm}^3$.`,
        [
          r`Em $\text{m}^3$: $\frac{25\,000}{1000}=25\text{ m}^3$.`,
          r`Em $\text{cm}^3$: $25\,000\times 1000=2{,}5\times 10^7\text{ cm}^3$.`,
        ],
        r`$25\text{ m}^3$ e $2{,}5\times 10^7\text{ cm}^3$`,
        {
          takeaway: r`$1\text{ m}^3=10^3\text{ L}=10^6\text{ cm}^3$.`,
        },
      ),
      exm(
        r`Uma chapa metálica tem área de $400\text{ cm}^2$. Qual é sua área em $\text{m}^2$?`,
        r`Lembre que $1\text{ m}^2=10^4\text{ cm}^2$.`,
        [r`$A=400\times 10^{-4}\text{ m}^2=4\times 10^{-2}\text{ m}^2=0{,}04\text{ m}^2$.`],
        r`$0{,}04\text{ m}^2$`,
        {
          pitfalls: [r`Dividir por $100$ em vez de $10\,000$.`],
          takeaway: r`Para áreas, o fator linear vai ao quadrado.`,
        },
      ),
      exm(
        r`Qual a unidade no SI da constante $k$ na lei de Hooke $F=kx$ (onde $F$ é força e $x$ é deformação)?`,
        r`Isole $k=F/x$ e substitua as unidades do SI.`,
        [
          r`$k=\frac{F}{x}\implies [k]=\frac{\text{N}}{\text{m}}$.`,
          r`Em unidades fundamentais: $\frac{\text{kg}\cdot\text{m/s}^2}{\text{m}}=\text{kg/s}^2$.`,
        ],
        r`$\text{N/m}$ (ou $\text{kg/s}^2$)`,
        {
          takeaway: r`Para descobrir a unidade de uma constante, isole-a na equação.`,
        },
      ),
    ],
    [
      exm(
        r`A densidade do mercúrio é $13{,}6\text{ g/cm}^3$. Converta para $\text{kg/m}^3$.`,
        r`Converta numerador ($\text{g}\to\text{kg}$) e denominador ($\text{cm}^3\to\text{m}^3$) juntos.`,
        [
          r`$13{,}6\,\frac{10^{-3}\text{ kg}}{10^{-6}\text{ m}^3}=13{,}6\times 10^3\text{ kg/m}^3=13\,600\text{ kg/m}^3$.`,
        ],
        r`$13\,600\text{ kg/m}^3$`,
        {
          pitfalls: [r`Dividir por $1000$ em vez de multiplicar por $1000$.`],
          takeaway: r`$1\text{ g/cm}^3=1000\text{ kg/m}^3$.`,
        },
      ),
      exm(
        r`Um coração bate cerca de $70$ vezes por minuto. Qual é a ordem de grandeza do número de batimentos em $1$ ano?`,
        r`Multiplique batimentos/min pelos minutos de $1$ ano ($365\times 24\times 60$).`,
        [
          r`Minutos em $1$ ano: $365\times 24\times 60=525\,600\approx 5{,}26\times 10^5\text{ min}$.`,
          r`Batimentos: $70\times 5{,}26\times 10^5\approx 3{,}68\times 10^7$.`,
          r`Como $3{,}68\ge 3{,}16$, a ordem de grandeza é $10^8$.`,
        ],
        r`$10^8$ batimentos`,
        {
          takeaway: r`Em estimativas de ordem de grandeza, mantenha 2 ou 3 algarismos e arredonde só no final.`,
        },
      ),
      exm(
        r`A força de arrasto do ar sobre um corpo é modelada por $F=\frac{1}{2}C\rho A v^2$, onde $\rho$ é densidade ($\text{kg/m}^3$), $A$ é área e $v$ é velocidade. Qual é a dimensão do coeficiente $C$?`,
        r`Calcule a dimensão de $\rho A v^2$ e compare com $[F]=MLT^{-2}$.`,
        [
          r`$[\rho A v^2]=(ML^{-3})(L^2)(L^2T^{-2})=MLT^{-2}$.`,
          r`Como já é igual a $[F]$, $C$ é adimensional ($[C]=1$).`,
        ],
        r`$C$ é adimensional (sem unidade)`,
        {
          takeaway: r`Coeficientes de arrasto e atrito costumam ser números puros (adimensionais).`,
        },
      ),
    ],
    [
      exm(
        r`A velocidade $v$ de uma onda numa corda tensa depende apenas da tração $T$ (força) e da densidade linear $\mu$ (massa por comprimento, $\text{kg/m}$): $v=k\,T^\alpha\mu^\beta$, com $k$ adimensional. Encontre $\alpha$ e $\beta$.`,
        r`Iguale as potências de $M$, $L$ e $T$ nos dois lados.`,
        [
          r`Lado esquerdo: $M^0 L^1 T^{-1}$.`,
          r`Lado direito: $(MLT^{-2})^\alpha(ML^{-1})^\beta=M^{\alpha+\beta}L^{\alpha-\beta}T^{-2\alpha}$.`,
          r`Comparando $T$: $-2\alpha=-1\implies \alpha=\frac{1}{2}$.`,
          r`Comparando $M$: $\alpha+\beta=0\implies \beta=-\frac{1}{2}$.`,
          r`Conferindo $L$: $\alpha-\beta=\frac{1}{2}-(-\frac{1}{2})=1$. ✓ Logo $v=k\sqrt{T/\mu}$.`,
        ],
        r`$\alpha=\frac{1}{2}$ e $\beta=-\frac{1}{2}$ ($v=k\sqrt{T/\mu}$)`,
        {
          takeaway: r`Análise dimensional permite até deduzir a forma de leis físicas a menos de uma constante numérica.`,
        },
      ),
    ],
  ],
  moreTopics: ["Sistema Internacional", "Notação científica", "Análise dimensional"],
};

export const fbVetoresBasico: Lesson = {
  slug: "vetores-basico",
  title: "Escalares, vetores e leitura de gráficos",
  summary:
    "Grandezas escalares e vetoriais, soma de vetores, decomposição com seno e cosseno e interpretação de gráficos na física.",
  goals: [
    "Diferenciar grandezas escalares e vetoriais no cotidiano e nas equações",
    "Calcular o vetor resultante para vetores na mesma direção, opostos ou perpendiculares",
    "Decompor um vetor em componentes horizontal e vertical usando seno e cosseno",
    "Interpretar inclinação e área sob a curva em gráficos físicos",
  ],
  sections: [
    {
      id: "escalares-vetores",
      title: "Escalar ou vetor?",
      blocks: [
        {
          type: "text",
          text: r`Se alguém disser "ande $5\text{ metros}$", você logo pergunta: "para que lado?". Já se disser "espere $5\text{ segundos}$", a informação está completa. Essa diferença divide todas as grandezas da Física em dois grupos: **escalares** e **vetoriais**.`,
        },
        {
          type: "compare",
          title: "Grandeza Escalar vs. Grandeza Vetorial",
          left: {
            label: "Escalar (só número e unidade)",
            tone: "neutral",
            items: [
              r`Fica totalmente definida com um **valor** e uma **unidade** (ex.: $2\text{ kg}$, $30\text{ s}$, $25\,^\circ\text{C}$).`,
              r`Não faz sentido perguntar "para onde aponta?" (não existe $20\,^\circ\text{C}$ para o norte).`,
              r`Exemplos: massa, tempo, temperatura, distância percorrida e energia.`,
            ],
          },
          right: {
            label: "Vetorial (precisa de seta)",
            tone: "good",
            items: [
              r`Exige **módulo** (tamanho), **direção** (reta: horizontal, vertical...) e **sentido** (direita, esquerda, cima, baixo).`,
              r`Representada por uma seta acima da letra ($\vec v$, $\vec F$, $\Delta\vec r$).`,
              r`Exemplos: deslocamento, velocidade, aceleração e força.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "Distância percorrida vs. Deslocamento",
          text: r`Imagine correr uma volta inteira numa pista circular de $400\text{ m}$ e parar exatamente onde começou. O seu relógio marca **distância percorrida** $= 400\text{ m}$ (escalar, mede o caminho gasto pelo tênis). Mas o seu **deslocamento** $\Delta\vec r$ é **zero** (vetor que liga o ponto inicial ao ponto final em linha reta)!`,
        },
        {
          type: "checkpoint",
          question: r`Um elevador sobe do térreo ao 4º andar ($12\text{ m}$) e depois desce de volta ao térreo. Qual afirmação está correta?`,
          options: [
            {
              label: r`A distância percorrida foi $24\text{ m}$ e o deslocamento foi $0\text{ m}$`,
              correct: true,
              feedback: r`Exato! Ele percorreu $12+12=24\text{ m}$ no total (escalar), mas começou e terminou no mesmo lugar, então o vetor deslocamento é nulo.`,
            },
            {
              label: r`Tanto a distância percorrida quanto o deslocamento foram $24\text{ m}$`,
              feedback: r`Atenção: $24\text{ m}$ é apenas a distância total percorrida. O deslocamento só olha a diferença entre a posição final e a inicial.`,
            },
            {
              label: r`Tanto a distância percorrida quanto o deslocamento foram $0\text{ m}$`,
              feedback: r`O elevador se moveu bastante! O deslocamento é zero porque voltou ao início, mas a distância percorrida soma todo o trajeto ($24\text{ m}$).`,
            },
          ],
        },
      ],
    },
    {
      id: "soma-vetores",
      title: "Somando vetores: os 3 casos essenciais",
      blocks: [
        {
          type: "text",
          text: r`Se duas pessoas empurram uma caixa com $4\text{ N}$ e $3\text{ N}$, a força resultante pode dar $7\text{ N}$ (empurrando juntas), $1\text{ N}$ (empurrando uma contra a outra) ou $5\text{ N}$ (empurrando a $90^\circ$). Com vetores, **o ângulo manda no resultado**.`,
        },
        {
          type: "intuition",
          title: "Como visualizar a soma: ponta na cauda",
          text: r`Para somar $\vec A + \vec B$ geometricamente, coloque a origem (cauda) de $\vec B$ na ponta da seta de $\vec A$, como quem dá dois passos seguidos. O **vetor resultante** $\vec R$ sai do início do primeiro e chega na ponta do último.`,
        },
        {
          type: "formula",
          title: "Resultante de dois vetores",
          text: r`$$\text{Mesma direção e sentido } (\theta=0^\circ): \quad R = A + B$$ $$\text{Sentidos opostos } (\theta=180^\circ): \quad R = |A - B|$$ $$\text{Perpendiculares } (\theta=90^\circ): \quad R = \sqrt{A^2 + B^2}$$ No caso geral, para qualquer ângulo $\theta$ entre as origens dos dois vetores, vale: $$R = \sqrt{A^2 + B^2 + 2AB\cos\theta}$$`,
        },
        {
          type: "warning",
          text: r`**Cuidado com o sinal na lei dos cossenos:** na geometria de triângulos aparece $-2AB\cos\alpha$, mas na soma de vetores (com os dois vetores saindo do mesmo ponto formando $\theta$) o sinal é **positivo**: $+2AB\cos\theta$. Por isso, para $\theta=0^\circ$ ($\cos 0^\circ=1$), obtemos $\sqrt{(A+B)^2}=A+B$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Barco atravessando correnteza",
          open: true,
          statement: r`Um barco navega para o leste a $8\text{ m/s}$ enquanto a correnteza o empurra para o norte a $6\text{ m/s}$. Qual é o módulo da velocidade resultante em relação à margem?`,
          understand: r`O barco tem duas velocidades simultâneas em direções perpendiculares (leste e norte formam $90^\circ$). A resultante é a hipotenusa desse triângulo retângulo.`,
          steps: [
            r`**Identifique as componentes e o ângulo:** $v_x = 8\text{ m/s}$ (leste) e $v_y = 6\text{ m/s}$ (norte), com $\theta = 90^\circ$ entre si.`,
            r`**Aplique Pitágoras:** $$v_R = \sqrt{8^2 + 6^2} = \sqrt{64 + 36} = \sqrt{100}.$$`,
            r`**Calcule a raiz:** $v_R = 10\text{ m/s}$.`,
          ],
          answer: r`$10\text{ m/s}$`,
          takeaway: r`Triângulos $3\text{-}4\text{-}5$ (e seus múltiplos como $6\text{-}8\text{-}10$) aparecem o tempo todo em vetores perpendiculares!`,
        },
      ],
    },
    {
      id: "decomposicao",
      title: "Decomposição: quebrando um vetor em x e y",
      blocks: [
        {
          type: "text",
          text: r`Quando um problema tem três ou quatro forças em direções inclinadas diferentes, somar por desenhos vira um caos. A saída elegante é quebrar cada vetor inclinado em duas partes perpendiculares — uma no eixo horizontal ($x$) e outra no eixo vertical ($y$). Depois disso, tudo vira conta de mais e menos!`,
        },
        {
          type: "intuition",
          title: "Sombra no chão e sombra na parede",
          text: r`Pense em uma força inclinada $\vec A$ como uma lanterna projetando sombras: $A_x$ é o tamanho da sombra no chão (o quanto puxa para a frente) e $A_y$ é o tamanho da sombra na parede (o quanto puxa para cima).`,
        },
        {
          type: "formula",
          title: "Componentes de um vetor de módulo A",
          text: r`$$A_x = A\cos\theta,\qquad A_y = A\sen\theta$$ (quando $\theta$ é o ângulo entre o vetor e o eixo $x$). E para voltar das componentes ao módulo original: $$A = \sqrt{A_x^2 + A_y^2}$$`,
        },
        {
          type: "warning",
          text: r`**Não decore "$x$ é sempre cosseno"!** A regra verdadeira é da trigonometria: o **cosseno** fica sempre **colado ao ângulo** (cateto adjacente); o **seno** fica **separado do ângulo** (cateto oposto). Se o enunciado der o ângulo $\theta$ com a *vertical*, $A_y$ leva $\cos\theta$ e $A_x$ leva $\sen\theta$.`,
        },
        {
          type: "recipe",
          title: "Como somar vários vetores usando decomposição",
          steps: [
            r`Escolha dois eixos perpendiculares ($x$ e $y$) e defina o sentido positivo de cada um.`,
            r`Decomponha cada vetor inclinado em $x$ e $y$, colocando sinal negativo em componentes que apontam para o lado contrário.`,
            r`Some todas as componentes em $x$ para achar $R_x$ e todas em $y$ para achar $R_y$.`,
            r`Combine $R_x$ e $R_y$ por Pitágoras: $R = \sqrt{R_x^2 + R_y^2}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Decompondo uma força inclinada",
          open: true,
          statement: r`Uma criança puxa um carrinho com uma força de $50\text{ N}$ formando $37^\circ$ acima da horizontal (dados: $\cos 37^\circ \approx 0{,}8$ e $\sen 37^\circ \approx 0{,}6$). Quanto dessa força empurra o carrinho para a frente e quanto tenta levantá-lo do chão?`,
          understand: r`O ângulo de $37^\circ$ está medido em relação à horizontal ($x$). Portanto, a componente horizontal é o cateto adjacente ($\cos$) e a vertical é o cateto oposto ($\sen$).`,
          steps: [
            r`**Componente horizontal** (colada ao ângulo de $37^\circ$, puxa para a frente): $$F_x = F\cos 37^\circ = 50 \times 0{,}8 = 40\text{ N}.$$`,
            r`**Componente vertical** (separada do ângulo, puxa para cima): $$F_y = F\sen 37^\circ = 50 \times 0{,}6 = 30\text{ N}.$$`,
            r`**Conferência rápida:** $\sqrt{40^2 + 30^2} = \sqrt{1600+900} = 50\text{ N}$. Bate exatamente com o módulo original!`,
          ],
          answer: r`$40\text{ N}$ para a frente e $30\text{ N}$ para cima`,
          takeaway: r`As componentes $F_x$ e $F_y$ são sempre menores ou iguais ao vetor original $F$.`,
        },
        {
          type: "checkpoint",
          question: r`Uma placa está pendurada por um cabo cuja tração $T$ faz um ângulo de $30^\circ$ com a **vertical**. Qual expressão dá a componente horizontal $T_x$?`,
          options: [
            {
              label: r`$T\cos 30^\circ$`,
              feedback: r`Cuidado! O ângulo de $30^\circ$ está encostado na vertical, não na horizontal. Quem fica colado ao ângulo é a componente vertical $T_y = T\cos 30^\circ$.`,
            },
            {
              label: r`$T\sen 30^\circ$`,
              correct: true,
              feedback: r`Perfeito! Como o ângulo foi dado em relação à vertical, a horizontal é o cateto oposto ao ângulo — logo usa seno: $T_x = T\sen 30^\circ$.`,
            },
          ],
        },
      ],
    },
    {
      id: "graficos",
      title: "O que um gráfico físico conta",
      blocks: [
        {
          type: "text",
          text: r`Em vez de escrever um texto gigante ou dar uma fórmula pronta, muitas questões entregam um gráfico. Para traduzir qualquer gráfico da Física sem decorar caso por caso, você só precisa observar o que acontece quando **divide** os eixos (inclinação) e quando **multiplica** os eixos (área).`,
        },
        {
          type: "recipe",
          title: "Checklist de leitura de qualquer gráfico",
          steps: [
            r`**Leia os eixos e as unidades primeiro:** veja o que está na vertical ($y$) e na horizontal ($x$), e confira se precisa converter ($\text{km/h}$ vs. $\text{m/s}$, $\text{cm}$ vs. $\text{m}$).`,
            r`**Olhe a inclinação** $\dfrac{\Delta y}{\Delta x}$: divida a unidade de $y$ pela de $x$ para descobrir o que a inclinação mede.`,
            r`**Olhe a área sob a curva** ($\text{base} \times \text{altura}$): multiplique a unidade de $y$ pela de $x$ para descobrir o que a área mede.`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Inclinação da reta** ($\dfrac{\Delta y}{\Delta x}$): em $s\times t$, $\frac{\text{m}}{\text{s}}$ é a **velocidade**; em $v\times t$, $\frac{\text{m/s}}{\text{s}} = \text{m/s}^2$ é a **aceleração**.`,
            r`**Área sob o gráfico** (retângulo, triângulo ou trapézio): em $v\times t$, $(\text{m/s})\cdot\text{s} = \text{m}$ dá o **deslocamento**; em $F\times d$, $\text{N}\cdot\text{m} = \text{J}$ dá o **trabalho**.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Extraindo aceleração e deslocamento de um gráfico v × t",
          open: true,
          statement: r`Um móvel parte do repouso ($v=0$ em $t=0$) e sua velocidade cresce em linha reta até atingir $12\text{ m/s}$ em $t=4\text{ s}$. Usando o gráfico $v\times t$, encontre a aceleração e o deslocamento nesse intervalo.`,
          understand: r`No gráfico $v\times t$, a reta sobe de $(0,0)$ até $(4,12)$. A inclinação dessa reta dá a aceleração, e a área do triângulo formado abaixo dela dá o deslocamento.`,
          steps: [
            r`**Calcule a aceleração pela inclinação:** $$a = \frac{\Delta v}{\Delta t} = \frac{12 - 0}{4 - 0} = 3\text{ m/s}^2.$$`,
            r`**Calcule o deslocamento pela área do triângulo** de base $4\text{ s}$ e altura $12\text{ m/s}$: $$\Delta s = \text{Área} = \frac{\text{base} \times \text{altura}}{2} = \frac{4 \times 12}{2} = 24\text{ m}.$$`,
          ],
          answer: r`Aceleração $= 3\text{ m/s}^2$ e deslocamento $= 24\text{ m}$`,
          pitfalls: [
            r`Esquecer de dividir por $2$ quando a figura sob o gráfico é um triângulo (ou trapézio $\frac{(B+b)h}{2}$).`,
          ],
          takeaway: r`Em caso de dúvida sobre o significado da inclinação ou da área, faça a conta só com as **unidades** dos eixos: a própria unidade revela a grandeza!`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Duas forças de $12\text{ N}$ e $5\text{ N}$ atuam no mesmo ponto. Qual é a resultante se tiverem: (a) mesmo sentido; (b) sentidos opostos; (c) ângulo de $90^\circ$?`,
        r`Some no mesmo sentido, subtraia em sentidos opostos e use Pitágoras em $90^\circ$.`,
        [
          r`(a) $R=12+5=17\text{ N}$.`,
          r`(b) $R=12-5=7\text{ N}$.`,
          r`(c) $R=\sqrt{12^2+5^2}=\sqrt{144+25}=\sqrt{169}=13\text{ N}$.`,
        ],
        r`(a) $17\text{ N}$; (b) $7\text{ N}$; (c) $13\text{ N}$`,
        {
          takeaway: r`A resultante de $A$ e $B$ está sempre entre $|A-B|$ e $A+B$.`,
        },
      ),
      exm(
        r`Uma força de $20\text{ N}$ forma $60^\circ$ com a horizontal. Calcule suas componentes horizontal e vertical (use $\cos 60^\circ=0{,}5$ e $\sin 60^\circ\approx 0{,}87$).`,
        r`Horizontal é adjacente ao ângulo ($\cos$); vertical é oposta ($\sin$).`,
        [
          r`$F_x=20\cos 60^\circ=20\cdot 0{,}5=10\text{ N}$.`,
          r`$F_y=20\sin 60^\circ\approx 20\cdot 0{,}87=17{,}4\text{ N}$.`,
        ],
        r`$F_x=10\text{ N}$ e $F_y\approx 17{,}4\text{ N}$`,
        {
          takeaway: r`Adjacente ao ângulo = cosseno; oposto = seno.`,
        },
      ),
      exm(
        r`Classifique como escalar ou vetorial: distância percorrida, deslocamento, energia cinética, aceleração.`,
        r`Pergunte se faz sentido dizer "para onde" a grandeza aponta.`,
        [
          r`Distância percorrida e energia cinética: só precisam de número e unidade $\implies$ escalares.`,
          r`Deslocamento e aceleração: precisam de direção e sentido $\implies$ vetoriais.`,
        ],
        r`Escalares: distância e energia; Vetoriais: deslocamento e aceleração`,
        {
          takeaway: r`Distância é escalar (quanto andou); deslocamento é vetor (do início ao fim em linha reta).`,
        },
      ),
    ],
    [
      exm(
        r`Uma pessoa anda $30\text{ m}$ para o leste, depois $40\text{ m}$ para o norte. Compare a distância percorrida com o módulo do deslocamento.`,
        r`Distância é a soma do caminho; deslocamento é a hipotenusa.`,
        [
          r`Distância percorrida: $30+40=70\text{ m}$.`,
          r`Deslocamento: $|\Delta\vec r|=\sqrt{30^2+40^2}=\sqrt{2500}=50\text{ m}$.`,
        ],
        r`Distância $=70\text{ m}$; deslocamento $=50\text{ m}$`,
        {
          pitfalls: [r`Confundir deslocamento com distância total percorrida.`],
          takeaway: r`Deslocamento só olha o ponto inicial e o ponto final.`,
        },
      ),
      exm(
        r`Um vetor tem componentes $A_x=9$ e $A_y=-12$. Qual é seu módulo?`,
        r`Use Pitágoras: o sinal negativo desaparece ao elevar ao quadrado.`,
        [r`$|\vec A|=\sqrt{9^2+(-12)^2}=\sqrt{81+144}=\sqrt{225}=15$.`],
        r`$15$`,
        {
          takeaway: r`Módulo é sempre positivo: $|\vec A|=\sqrt{A_x^2+A_y^2}$.`,
        },
      ),
      exm(
        r`Num gráfico $v\times t$, a velocidade é constante igual a $12\text{ m/s}$ de $t=0$ até $t=5\text{ s}$. Que grandeza a área sob a curva representa e qual é seu valor?`,
        r`Multiplique as unidades dos eixos: $(\text{m/s})\times\text{s}=\text{m}$.`,
        [
          r`A área de $v\times t$ representa o deslocamento $\Delta s$.`,
          r`Retângulo de base $5\text{ s}$ e altura $12\text{ m/s}$: $\Delta s=5\times 12=60\text{ m}$.`,
        ],
        r`Deslocamento de $60\text{ m}$`,
        {
          takeaway: r`Área de $v\times t$ = deslocamento.`,
        },
      ),
    ],
    [
      exm(
        r`Três forças atuam num objeto: $10\text{ N}$ para a direita, $4\text{ N}$ para a esquerda e $8\text{ N}$ para cima. Qual é o módulo da força resultante?`,
        r`Resolva primeiro o eixo $x$, depois combine com o eixo $y$ por Pitágoras.`,
        [
          r`No eixo $x$: $F_x=10-4=6\text{ N}$ (para a direita).`,
          r`No eixo $y$: $F_y=8\text{ N}$ (para cima).`,
          r`Resultante: $F_R=\sqrt{6^2+8^2}=\sqrt{100}=10\text{ N}$.`,
        ],
        r`$10\text{ N}$`,
        {
          takeaway: r`Com vários vetores, reduza tudo a $F_x$ e $F_y$ primeiro e só no fim aplique Pitágoras.`,
        },
      ),
      exm(
        r`Dois vetores de módulos iguais a $F$ formam entre si um ângulo de $120^\circ$. Qual é o módulo da soma?`,
        r`Use $R=\sqrt{A^2+B^2+2AB\cos 120^\circ}$, com $\cos 120^\circ=-0{,}5$.`,
        [
          r`$R=\sqrt{F^2+F^2+2F^2(-0{,}5)}=\sqrt{2F^2-F^2}=\sqrt{F^2}=F$.`,
        ],
        r`$F$`,
        {
          takeaway: r`Dois vetores iguais a $120^\circ$ têm resultante igual ao próprio módulo $F$.`,
        },
      ),
    ],
    [
      exm(
        r`Um avião aponta para o norte com velocidade $200\text{ km/h}$ em relação ao ar, mas há um vento de $50\text{ km/h}$ soprando do leste para o oeste. Em qual direção o piloto deveria apontar para voar exatamente para o norte, e qual seria sua velocidade em relação ao solo?`,
        r`A componente para o leste do avião precisa cancelar o vento de $50\text{ km/h}$ para o oeste.`,
        [
          r`O piloto aponta para o nordeste formando ângulo $\theta$ com o norte tal que $200\sin\theta=50\implies \sin\theta=0{,}25$ ($\theta\approx 14{,}5^\circ$ a leste do norte).`,
          r`A velocidade para o norte (em relação ao solo) é $v_{\text{solo}}=\sqrt{200^2-50^2}=\sqrt{37\,500}\approx 193{,}6\text{ km/h}$.`,
        ],
        r`$\approx 14{,}5^\circ$ a leste do norte, com $v_{\text{solo}}\approx 193{,}6\text{ km/h}$`,
        {
          takeaway: r`Para anular um vento lateral, incline o vetor velocidade contra o vento.`,
        },
      ),
    ],
  ],
  moreTopics: ["Vetores", "Trigonometria", "Gráficos na física"],
};

export const fbMovimentoUniforme: Lesson = {
  slug: "movimento-uniforme",
  title: "Movimento Uniforme (MU)",
  summary:
    "Referencial, velocidade média, função horária da posição, encontro de móveis, velocidade relativa e gráficos do MU.",
  goals: [
    "Calcular velocidade média e evitar a armadilha da média aritmética de velocidades",
    "Escrever e usar a função horária do Movimento Uniforme",
    "Resolver problemas de encontro e ultrapassagem usando função horária ou velocidade relativa",
    "Ler e construir os gráficos $s\\times t$ e $v\\times t$ do MU",
  ],
  sections: [
    {
      id: "referencial-vm",
      title: "Referencial e velocidade média",
      blocks: [
        {
          type: "text",
          text: r`Você está parado ou em movimento agora? Depende de quem pergunta! Para a cadeira onde você está sentado, sua velocidade é zero; para alguém na Lua, você está girando com a Terra a centenas de metros por segundo. Em cinemática, toda descrição começa escolhendo um **referencial** (o ponto de vista) e uma orientação para a trajetória.`,
        },
        {
          type: "intuition",
          title: "O que é velocidade média na prática?",
          text: r`Numa viagem de carro, você para no semáforo, acelera na reta e reduz na curva. A **velocidade média** ignora essas variações momentâneas e pergunta: *"se o carro tivesse mantido uma velocidade única constante do começo ao fim para cumprir o mesmo $\Delta s$ no mesmo $\Delta t$, qual seria ela?"*`,
        },
        {
          type: "formula",
          title: "Velocidade média",
          text: r`$$v_m = \frac{\Delta s}{\Delta t} = \frac{s - s_0}{t - t_0}$$ Aqui $s_0$ é a posição inicial (em $t_0$) e $s$ é a posição final (em $t$). O sinal de $\Delta s$ indica se o móvel avançou ($v_m > 0$) ou recuou ($v_m < 0$) em relação à orientação da estrada.`,
        },
        {
          type: "warning",
          text: r`**Armadilha famosa da média aritmética:** se você faz a ida de um trajeto a $60\text{ km/h}$ e volta o mesmo trecho a $40\text{ km/h}$, a velocidade média **não** é $\frac{60+40}{2}=50\text{ km/h}$! Na volta devagar você gasta **mais tempo**, então a velocidade menor pesa mais. Calcule sempre $\dfrac{\text{distância total}}{\text{tempo total}}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando a velocidade média em dois trechos",
          open: true,
          statement: r`Um ônibus percorre $120\text{ km}$ de uma rodovia a $60\text{ km/h}$ constantes e depois percorre mais $120\text{ km}$ a $40\text{ km/h}$ constantes. Qual foi a velocidade escalar média na viagem toda?`,
          understand: r`Como os dois trechos têm velocidades diferentes, precisamos achar primeiro quanto tempo durou cada trecho, somar os tempos e dividir a distância total pelo tempo total.`,
          steps: [
            r`**Tempo do 1º trecho:** usando $\Delta t = \dfrac{\Delta s}{v}$, temos $$\Delta t_1 = \frac{120\text{ km}}{60\text{ km/h}} = 2\text{ h}.$$`,
            r`**Tempo do 2º trecho:** $$\Delta t_2 = \frac{120\text{ km}}{40\text{ km/h}} = 3\text{ h}.$$`,
            r`**Divida o total pelo tempo total:** a distância total é $120 + 120 = 240\text{ km}$ e o tempo total é $2 + 3 = 5\text{ h}$, logo $$v_m = \frac{240\text{ km}}{5\text{ h}} = 48\text{ km/h}.$$`,
          ],
          answer: r`$48\text{ km/h}$`,
          pitfalls: [
            r`Fazer a média simples $(60+40)/2=50\text{ km/h}$: ela só funciona quando os dois trechos duram o **mesmo tempo**, e não quando têm a mesma distância.`,
          ],
          takeaway: r`Velocidade média é sempre $\dfrac{\Delta s_{\text{total}}}{\Delta t_{\text{total}}}$. Nunca tire média aritmética das velocidades sem conferir os tempos!`,
        },
        {
          type: "checkpoint",
          question: r`Um ciclista pedala $1\text{ hora}$ a $20\text{ km/h}$ e depois mais $1\text{ hora}$ a $30\text{ km/h}$ no mesmo sentido. Qual é sua velocidade média nessas $2\text{ horas}$?`,
          options: [
            {
              label: r`$25\text{ km/h}$`,
              correct: true,
              feedback: r`Certo! Ele andou $20\text{ km}$ na 1ª hora e $30\text{ km}$ na 2ª hora: total de $50\text{ km}$ em $2\text{ h}$, dando $50/2 = 25\text{ km/h}$. Como os **tempos** foram iguais, aqui a média aritmética coincide!`,
            },
            {
              label: r`$24\text{ km/h}$`,
              feedback: r`Cuidado! $24\text{ km/h}$ seria a resposta se ele tivesse percorrido **distâncias** iguais a $20\text{ km/h}$ e $30\text{ km/h}$. Aqui o enunciado deu **tempos** iguais ($1\text{ h}$ cada).`,
            },
          ],
        },
      ],
    },
    {
      id: "funcao-horaria",
      title: "Função horária do MU e encontros",
      blocks: [
        {
          type: "text",
          text: r`No **Movimento Uniforme (MU)**, a velocidade é constante e diferente de zero: o corpo percorre distâncias exatamente iguais a cada segundo (como uma esteira de aeroporto ou um carro no piloto automático em linha reta). Se sabemos onde ele começou ($s_0$) e quanto anda por segundo ($v$), podemos prever sua posição em qualquer instante $t$.`,
        },
        {
          type: "formula",
          title: "Função horária da posição (MU)",
          text: r`$$s(t) = s_0 + v\cdot t$$ É uma função do 1º grau (reta no gráfico $s\times t$): $s_0$ é a posição em $t=0$ e $v$ é a velocidade escalar constante. Se $v>0$, o movimento é **progressivo** (no sentido positivo do eixo); se $v<0$, é **retrógrado** (no sentido contrário).`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico posição por tempo de dois móveis em MU que se encontram no instante t = 4 s na posição s = 12 m",
            caption: "No gráfico s × t do MU, cada móvel é uma reta. O cruzamento marca o instante e a posição do encontro.",
            x: [0, 6],
            y: [0, 22],
            curves: [
              { f: (t) => 4 + 2 * t, label: "A: s = 4 + 2t", color: 1 },
              { f: (t) => 20 - 2 * t, label: "B: s = 20 − 2t", color: 2 },
            ],
            points: [{ x: 4, y: 12, label: "Encontro (4, 12)" }],
          },
        },
        {
          type: "recipe",
          title: "Roteiro para qualquer problema de encontro",
          steps: [
            r`**Fixe uma origem e um sentido positivo** na estrada (por exemplo, $s=0$ na cidade A, crescendo em direção à cidade B).`,
            r`**Escreva $s_A(t)$ e $s_B(t)$:** atenção ao sinal de $v$! Quem anda no sentido escolhido leva $+v$; quem vem em sentido contrário leva $-v$.`,
            r`**Iguale as posições** $s_A(t) = s_B(t)$ para descobrir o instante $t$ em que estão no mesmo lugar.`,
            r`**Substitua esse $t$** em uma das equações para achar a posição exata do encontro.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Encontro de dois carros",
          open: true,
          statement: r`Dois carros partem no mesmo instante de cidades separadas por $300\text{ km}$, indo um ao encontro do outro, com velocidades constantes de $60\text{ km/h}$ e $90\text{ km/h}$. Depois de quanto tempo eles se encontram e a que distância da primeira cidade?`,
          understand: r`Os carros saem de posições diferentes ($0$ e $300\text{ km}$) em sentidos opostos. Ao escrever as funções horárias no mesmo eixo, um terá velocidade positiva e o outro negativa.`,
          steps: [
            r`**Monte as funções horárias** colocando a origem ($s=0$) na primeira cidade e orientando o eixo para a segunda: carro A sai de $s_{0A}=0$ com $v_A = +60\text{ km/h}$, logo $s_A(t)=60t$. Carro B sai de $s_{0B}=300\text{ km}$ vindo contra o eixo ($v_B = -90\text{ km/h}$), logo $s_B(t)=300-90t$.`,
            r`**Iguale $s_A(t)=s_B(t)$:** $$60t = 300 - 90t \implies 60t + 90t = 300 \implies 150t = 300 \implies t = 2\text{ h}.$$`,
            r`**Ache a posição do encontro** substituindo $t=2\text{ h}$ em $s_A$: $$s_A(2) = 60 \cdot 2 = 120\text{ km}.$$ (Conferindo em B: $s_B(2) = 300 - 90\cdot 2 = 120\text{ km}$. Bateu!)`,
          ],
          answer: r`$2\text{ h}$, a $120\text{ km}$ da primeira cidade`,
          pitfalls: [
            r`Escrever $s_B(t) = 300 + 90t$: se B estivesse com $+90\text{ km/h}$, ele estaria se afastando ainda mais além do km $300$, e os carros nunca se encontrariam!`,
          ],
          takeaway: r`No encontro, o sinal da velocidade na função horária depende da orientação escolhida no desenho.`,
        },
      ],
    },
    {
      id: "velocidade-relativa",
      title: "Velocidade relativa (atalho para encontros e ultrapassagens)",
      blocks: [
        {
          type: "text",
          text: r`Em vez de montar duas funções horárias, você pode usar um atalho muito poderoso: escolher o referencial de **um dos próprios móveis**. Quando você faz isso, o seu móvel fica "parado" e toda a aproximação ou afastamento fica concentrada na **velocidade relativa** do outro.`,
        },
        {
          type: "intuition",
          title: "Sentando no teto do carro A",
          text: r`Se você está numa estrada a $100\text{ km/h}$ e outro carro vem na sua direção a $80\text{ km/h}$, para você ele se aproxima muito rápido ($100+80=180\text{ km/h}$). Mas se ele vai no mesmo sentido que você a $80\text{ km/h}$, parece que você está passando por ele devagarinho ($100-80=20\text{ km/h}$).`,
        },
        {
          type: "formula",
          title: "Velocidade relativa em linha reta",
          text: r`$$\text{Sentidos opostos: } v_{\text{rel}} = v_A + v_B \qquad\text{Mesmo sentido: } v_{\text{rel}} = |v_A - v_B|$$ O tempo para vencer uma separação inicial $d$ é simplesmente $\Delta t = \dfrac{d}{v_{\text{rel}}}$.`,
        },
        {
          type: "compare",
          title: "Encontro de frente vs. Perseguição/Ultrapassagem",
          left: {
            label: "Sentidos opostos (somam)",
            tone: "good",
            items: [
              r`Os dois contribuem para fechar a distância entre eles: $v_{\text{rel}} = v_A + v_B$.`,
              r`No exemplo anterior ($60$ e $90\text{ km/h}$ separados por $300\text{ km}$): $v_{\text{rel}}=150\text{ km/h} \implies t = 300/150 = 2\text{ h}$ em uma linha!`,
            ],
          },
          right: {
            label: "Mesmo sentido (subtraem)",
            tone: "neutral",
            items: [
              r`Um foge enquanto o outro persegue: só conta a diferença $v_{\text{rel}} = |v_A - v_B|$.`,
              r`Se tiverem a mesma velocidade ($v_A = v_B$), $v_{\text{rel}} = 0$ e a distância entre eles nunca muda.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Ultrapassagem de dois trens",
          open: true,
          statement: r`Um trem A de $120\text{ m}$ a $25\text{ m/s}$ e um trem B de $180\text{ m}$ a $15\text{ m/s}$ viajam em trilhos paralelos no **mesmo sentido**. Quanto tempo dura a ultrapassagem completa (desde a frente de A alcançar a traseira de B até a traseira de A passar a frente de B)?`,
          understand: r`Em corpos extensos (trens, caminhões), não basta a frente passar a traseira: o trem de trás só termina a ultrapassagem quando seu último vagão deixa a locomotiva do outro. A distância relativa total a vencer é a soma dos dois comprimentos.`,
          steps: [
            r`**Calcule a distância relativa a vencer:** $\Delta s_{\text{rel}} = L_A + L_B = 120 + 180 = 300\text{ m}$.`,
            r`**Calcule a velocidade relativa** (como estão no mesmo sentido, subtraímos): $$v_{\text{rel}} = 25 - 15 = 10\text{ m/s}.$$`,
            r`**Divida um pelo outro:** $$\Delta t = \frac{300\text{ m}}{10\text{ m/s}} = 30\text{ s}.$$`,
          ],
          answer: r`$30\text{ s}$`,
          pitfalls: [
            r`Usar apenas o comprimento de um dos trens (esquece que a frente de A precisa percorrer B inteiro **mais** o próprio comprimento de A para a traseira sair).`,
          ],
          takeaway: r`Em ultrapassagens completas de veículos extensos, a distância relativa é sempre $L_1 + L_2$.`,
        },
        {
          type: "checkpoint",
          question: r`Dois carros andam numa avenida a $80\text{ km/h}$ e $50\text{ km/h}$, em **sentidos opostos**. Qual é o módulo da velocidade relativa entre eles?`,
          options: [
            {
              label: r`$30\text{ km/h}$`,
              feedback: r`Atenção: subtrair ($80-50$) vale quando eles estão no **mesmo sentido**. Em sentidos opostos, a distância entre eles muda pela soma das velocidades.`,
            },
            {
              label: r`$130\text{ km/h}$`,
              correct: true,
              feedback: r`Isso mesmo! Em sentidos opostos, as velocidades se somam: $v_{\text{rel}} = 80 + 50 = 130\text{ km/h}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Um corredor percorre $400\text{ m}$ em $50\text{ s}$. Qual é sua velocidade média em $\text{m/s}$ e em $\text{km/h}$?`,
        r`Calcule $\Delta s/\Delta t$ e depois multiplique por $3{,}6$.`,
        [
          r`$v_m=\frac{400}{50}=8\text{ m/s}$.`,
          r`Em $\text{km/h}$: $8\times 3{,}6=28{,}8\text{ km/h}$.`,
        ],
        r`$8\text{ m/s}$ ($28{,}8\text{ km/h}$)`,
        {
          takeaway: r`$v_m=\Delta s/\Delta t$, e $\text{m/s}\times 3{,}6=\text{km/h}$.`,
        },
      ),
      exm(
        r`Um móvel obedece a $s=15-3t$ (no SI). Determine a posição inicial, a velocidade e o instante em que passa pela origem ($s=0$).`,
        r`Compare com $s=s_0+vt$ e faça $s=0$.`,
        [
          r`$s_0=15\text{ m}$ e $v=-3\text{ m/s}$ (movimento retrógrado).`,
          r`Para $s=0$: $15-3t=0\implies t=5\text{ s}$.`,
        ],
        r`$s_0=15\text{ m}$, $v=-3\text{ m/s}$ e $t=5\text{ s}$`,
        {
          takeaway: r`O coeficiente de $t$ é sempre a velocidade (com sinal).`,
        },
      ),
      exm(
        r`A luz viaja a $3\times 10^8\text{ m/s}$. Quanto tempo leva para ir do Sol à Terra, distantes $1{,}5\times 10^{11}\text{ m}$?`,
        r`Use $\Delta t=\Delta s/v$.`,
        [
          r`$\Delta t=\frac{1{,}5\times 10^{11}}{3\times 10^8}=0{,}5\times 10^3=500\text{ s}$ (cerca de $8\text{ min }20\text{ s}$).`,
        ],
        r`$500\text{ s}$ ($\approx 8{,}3\text{ min}$)`,
        {
          takeaway: r`Com potências de 10, divida as mantissas e subtraia os expoentes.`,
        },
      ),
    ],
    [
      exm(
        r`Um trem de $200\text{ m}$ de comprimento move-se a $20\text{ m/s}$. Quanto tempo ele leva para atravessar completamente uma ponte de $300\text{ m}$?`,
        r`A travessia completa termina quando a traseira do trem sai da ponte: $\Delta s = L_{\text{trem}}+L_{\text{ponte}}$.`,
        [
          r`$\Delta s=200+300=500\text{ m}$.`,
          r`$\Delta t=\frac{500}{20}=25\text{ s}$.`,
        ],
        r`$25\text{ s}$`,
        {
          pitfalls: [r`Usar apenas $300\text{ m}$ e esquecer o comprimento do próprio trem.`],
          takeaway: r`Em travessia de corpo extenso, some o comprimento do móvel ao da ponte/túnel.`,
        },
      ),
      exm(
        r`Dois ciclistas partem juntos no mesmo sentido a $6\text{ m/s}$ e $9\text{ m/s}$. Depois de quanto tempo a distância entre eles será de $150\text{ m}$?`,
        r`Use a velocidade relativa no mesmo sentido: $v_{\text{rel}}=|v_B-v_A|$.`,
        [
          r`$v_{\text{rel}}=9-6=3\text{ m/s}$.`,
          r`$\Delta t=\frac{150}{3}=50\text{ s}$.`,
        ],
        r`$50\text{ s}$`,
        {
          takeaway: r`Mesmo sentido: subtraia as velocidades.`,
        },
      ),
    ],
    [
      exm(
        r`Um carro vai de A até B ($120\text{ km}$) a $60\text{ km/h}$ e volta de B até A a $40\text{ km/h}$. Qual é a velocidade escalar média da viagem completa?`,
        r`Calcule o tempo de cada trecho separado e depois divida $240\text{ km}$ pelo tempo total.`,
        [
          r`Ida: $t_1=\frac{120}{60}=2\text{ h}$. Volta: $t_2=\frac{120}{40}=3\text{ h}$.`,
          r`Distância total: $240\text{ km}$. Tempo total: $2+3=5\text{ h}$.`,
          r`$v_m=\frac{240}{5}=48\text{ km/h}$.`,
        ],
        r`$48\text{ km/h}$`,
        {
          pitfalls: [r`Fazer $(60+40)/2=50\text{ km/h}$.`],
          takeaway: r`Para distâncias iguais, $v_m=\frac{2v_1v_2}{v_1+v_2}$ (média harmônica).`,
        },
      ),
      exm(
        r`Um carro A sai às 8h a $80\text{ km/h}$. Às 9h, um carro B sai do mesmo ponto no mesmo sentido a $100\text{ km/h}$. A que horas B alcança A?`,
        r`Quando B sai (às 9h), A já está $80\text{ km}$ à frente.`,
        [
          r`Vantagem inicial de A às 9h: $d=80\text{ km}$.`,
          r`Velocidade relativa: $v_{\text{rel}}=100-80=20\text{ km/h}$.`,
          r`Tempo após 9h: $\Delta t=\frac{80}{20}=4\text{ h}\implies$ alcance às $13\text{ h}$.`,
        ],
        r`Às $13\text{ h}$`,
        {
          takeaway: r`Quando um móvel sai depois, avance o primeiro até o instante de largada do segundo.`,
        },
      ),
    ],
    [
      exm(
        r`Um carro de $4\text{ m}$ a $108\text{ km/h}$ ultrapassa um caminhão de $16\text{ m}$ a $72\text{ km/h}$ na mesma direção. Quanto tempo dura a ultrapassagem completa (da frente do carro alcançar a traseira do caminhão até a traseira do carro passar a frente do caminhão) e quanto o carro anda na estrada nesse intervalo?`,
        r`Converta para $\text{m/s}$, some os comprimentos e use $v_{\text{rel}}$.`,
        [
          r`$v_{\text{carro}}=30\text{ m/s}$, $v_{\text{cam}}=20\text{ m/s}\implies v_{\text{rel}}=10\text{ m/s}$.`,
          r`Distância relativa a vencer: $4+16=20\text{ m}\implies \Delta t=\frac{20}{10}=2\text{ s}$.`,
          r`Na estrada, o carro percorre $\Delta s=30\times 2=60\text{ m}$.`,
        ],
        r`$2\text{ s}$ e $60\text{ m}$ na estrada`,
        {
          takeaway: r`Na ultrapassagem, o tempo vem de $v_{\text{rel}}$, mas a distância na estrada usa a velocidade real do carro.`,
        },
      ),
    ],
  ],
  moreTopics: ["Movimento uniforme", "Velocidade média", "Velocidade relativa"],
};

export const fbMuvQuedaLivre: Lesson = {
  slug: "muv-queda-livre",
  title: "Movimento Uniformemente Variado (MUV) e queda livre",
  summary:
    "Aceleração constante, as três equações do MUV (incluindo Torricelli), gráficos e queda livre.",
  goals: [
    "Entender o significado físico da aceleração e dos sinais de velocidade e aceleração",
    "Escolher rapidamente qual das três equações do MUV resolve o problema",
    "Ler gráficos $v\\times t$ e $s\\times t$ de movimentos acelerados e retardados",
    "Resolver problemas de queda livre e lançamento vertical",
  ],
  sections: [
    {
      id: "aceleracao",
      title: "O que é aceleração",
      blocks: [
        {
          type: "text",
          text: r`Um carro no sinal verde não pula instantaneamente de $0$ para $60\text{ km/h}$: sua velocidade vai mudando ao longo do tempo. A grandeza que mede **a rapidez com que a velocidade varia** é a **aceleração**. Quando essa variação por segundo é sempre a mesma, temos o **Movimento Uniformemente Variado (MUV)**.`,
        },
        {
          type: "intuition",
          title: "Lendo a unidade m/s² em português claro",
          text: r`Dizer que um corpo tem aceleração $a = 3\text{ m/s}^2$ significa $3\text{ (m/s) por segundo}$: se ele parte de $2\text{ m/s}$, após $1\text{ s}$ está a $5\text{ m/s}$, após $2\text{ s}$ está a $8\text{ m/s}$, e assim por diante.`,
        },
        {
          type: "formula",
          title: "Aceleração média",
          text: r`$$a = \frac{\Delta v}{\Delta t} = \frac{v - v_0}{\Delta t}$$ onde $v_0$ é a velocidade inicial, $v$ é a velocidade final e $\Delta t$ é o tempo transcorrido. No MUV, $a$ é constante e diferente de zero.`,
        },
        {
          type: "compare",
          title: "Acelerado vs. Retardado (cuidado com o sinal negativo!)",
          left: {
            label: "Movimento Acelerado (ganha rapidez)",
            tone: "good",
            items: [
              r`Acontece quando $v$ e $a$ têm o **mesmo sinal** (ambos $+$ ou ambos $-$).`,
              r`Exemplo 1: $v = +10\text{ m/s}$ e $a = +2\text{ m/s}^2$ (avança cada vez mais rápido).`,
              r`Exemplo 2: $v = -10\text{ m/s}$ e $a = -2\text{ m/s}^2$ (vai de ré ficando cada vez mais rápido: $-10 \to -12 \to -14\text{ m/s}$!).`,
            ],
          },
          right: {
            label: "Movimento Retardado (está freando)",
            tone: "bad",
            items: [
              r`Acontece quando $v$ e $a$ têm **sinais opostos** (um $+$ e o outro $-$).`,
              r`Exemplo 1: $v = +10\text{ m/s}$ e $a = -2\text{ m/s}^2$ (indo para frente e freando).`,
              r`Exemplo 2: $v = -10\text{ m/s}$ e $a = +2\text{ m/s}^2$ (indo de ré e freando até parar).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Aceleração negativa não é sinônimo de freada!** Antes de dizer que um corpo está freando porque $a < 0$, olhe sempre para o sinal da velocidade $v$. Só freia quando $v$ e $a$ apontam em sentidos contrários.`,
        },
        {
          type: "checkpoint",
          question: r`Num trecho retilíneo, um móvel tem velocidade $v = -12\text{ m/s}$ e aceleração $a = -3\text{ m/s}^2$. Como podemos classificar esse movimento?`,
          options: [
            {
              label: r`Retardado, porque a aceleração é negativa`,
              feedback: r`Armadilha clássica! Como $v$ também é negativa ($-12\text{ m/s}$), daqui a $1\text{ s}$ a velocidade será $-12 + (-3) = -15\text{ m/s}$: o módulo passou de $12$ para $15\text{ m/s}$, ou seja, ele ficou mais rápido!`,
            },
            {
              label: r`Acelerado, porque $v$ e $a$ têm o mesmo sinal`,
              correct: true,
              feedback: r`Exato! Como $v$ e $a$ apontam no mesmo sentido (ambos negativos), o módulo da velocidade cresce de $12\text{ m/s}$ para $15\text{ m/s}$, caracterizando movimento acelerado (e retrógrado).`,
            },
          ],
        },
      ],
    },
    {
      id: "equacoes-muv",
      title: "As 3 equações do MUV (e como escolher)",
      blocks: [
        {
          type: "text",
          text: r`Todo problema de MUV envolve exatamente **5 grandezas**: velocidade inicial ($v_0$), velocidade final ($v$), aceleração ($a$), tempo ($t$) e deslocamento ($\Delta s$). Muita gente trava tentando adivinhar qual equação usar — mas existe um truque infalível: cada uma das 3 equações do MUV deixa **uma grandeza de fora**.`,
        },
        {
          type: "formula",
          title: "Equações do MUV",
          text: r`$$v = v_0 + at \qquad (\text{sem }\Delta s)$$ $$\Delta s = v_0 t + \frac{1}{2}at^2 \qquad (\text{sem }v)$$ $$v^2 = v_0^2 + 2a\Delta s \qquad (\text{Torricelli, sem }t)$$`,
        },
        {
          type: "recipe",
          title: "Como escolher a equação certa em 10 segundos",
          steps: [
            r`Liste as 5 grandezas: $v_0$, $v$, $a$, $t$ e $\Delta s$.`,
            r`Anote os valores dados no enunciado (lembre: *"parte do repouso"* $\implies v_0 = 0$; *"até parar"* $\implies v = 0$) e marque a incógnita pedida.`,
            r`Olhe qual grandeza ficou **sem uso** (nem foi dada, nem foi pedida). Use a equação que **não** contém essa grandeza!`,
          ],
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico velocidade por tempo de um corpo partindo de 2 m/s com aceleração constante de 3 m/s²",
            caption: "No gráfico v × t do MUV, a curva é uma reta: a inclinação é a aceleração e a área (trapézio) é o deslocamento.",
            x: [0, 5],
            y: [0, 16],
            curves: [{ f: (t) => 2 + 3 * t, label: "v(t) = 2 + 3t", color: 1 }],
            area: { top: (t) => 2 + 3 * t, bottom: () => 0, from: 0, to: 4 },
            points: [
              { x: 0, y: 2, label: "v₀ = 2" },
              { x: 4, y: 14, label: "v(4) = 14" },
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Freada com Torricelli",
          open: true,
          statement: r`Um carro a $20\text{ m/s}$ pisa no freio com desaceleração constante de $4\text{ m/s}^2$. Qual distância ele percorre até parar?`,
          understand: r`Listando as 5 grandezas: temos $v_0 = 20\text{ m/s}$, $v = 0$ ("até parar"), $a = -4\text{ m/s}^2$ (oposto à velocidade) e queremos $\Delta s$. Quem ficou de fora? O tempo $t$! Logo, vamos direto de **Torricelli**.`,
          steps: [
            r`**Escreva Torricelli e substitua os dados** (não esqueça o sinal negativo em $a$): $$v^2 = v_0^2 + 2a\Delta s \implies 0^2 = 20^2 + 2(-4)\Delta s.$$`,
            r`**Faça as potências e multiplicações:** $$0 = 400 - 8\Delta s.$$`,
            r`**Isole $\Delta s$:** $$8\Delta s = 400 \implies \Delta s = \frac{400}{8} = 50\text{ m}.$$`,
          ],
          answer: r`$50\text{ m}$`,
          pitfalls: [
            r`Colocar $a = +4\text{ m/s}^2$ em vez de $-4\text{ m/s}^2$: isso daria $\Delta s = -50\text{ m}$, sinal de que o carro acelerou ao contrário em vez de frear!`,
          ],
          takeaway: r`Não apareceu tempo $t$ no enunciado nem na pergunta? Torricelli resolve em duas linhas.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Decolagem com tempo e posição",
          open: true,
          statement: r`Um avião parte do repouso na pista e acelera constantemente a $2{,}5\text{ m/s}^2$ durante $20\text{ s}$ até decolar. Qual é sua velocidade ao sair do chão e qual comprimento de pista ele percorreu?`,
          understand: r`Temos $v_0 = 0$ ("parte do repouso"), $a = 2{,}5\text{ m/s}^2$ e $t = 20\text{ s}$. Para achar $v$ (sem usar $\Delta s$), usamos $v = v_0 + at$. Para achar $\Delta s$ direto dos dados iniciais (sem depender de $v$), usamos $\Delta s = v_0 t + \frac{1}{2}at^2$.`,
          steps: [
            r`**Velocidade na decolagem** ($v = v_0 + at$): $$v = 0 + 2{,}5 \cdot 20 = 50\text{ m/s}\quad (180\text{ km/h}).$$`,
            r`**Comprimento percorrido na pista** ($\Delta s = v_0 t + \frac{1}{2}at^2$): $$\Delta s = 0 \cdot 20 + \frac{1}{2} \cdot 2{,}5 \cdot 20^2 = 1{,}25 \cdot 400 = 500\text{ m}.$$`,
          ],
          answer: r`$50\text{ m/s}$ e $500\text{ m}$ de pista`,
          takeaway: r`Quando um corpo parte do repouso ($v_0=0$), as equações encolhem para $v=at$, $\Delta s=\frac{1}{2}at^2$ e $v^2=2a\Delta s$.`,
        },
      ],
    },
    {
      id: "queda-livre",
      title: "Queda livre e lançamento vertical",
      blocks: [
        {
          type: "text",
          text: r`Solte uma moeda e uma folha de papel amassada dentro de um tubo sem ar: as duas chegam ao fundo exatamente juntas. Sem resistência do ar, todos os corpos próximos à superfície da Terra caem com a mesma **aceleração da gravidade** $g \approx 10\text{ m/s}^2$ (ou $9{,}8\text{ m/s}^2$), **não importa a massa**. Ou seja: queda livre e lançamento vertical não são matéria nova — são apenas MUV na vertical com $a = \pm g$!`,
        },
        {
          type: "intuition",
          title: "A simetria da subida e da descida",
          text: r`Jogue uma bola para cima a $30\text{ m/s}$ (com $g=10\text{ m/s}^2$). A gravidade puxa para baixo, então a cada segundo ela perde $10\text{ m/s}$: $30 \to 20 \to 10 \to 0$ (altura máxima em $3\text{ s}$). Na descida, ganha $10\text{ m/s}$ por segundo: $0 \to 10 \to 20 \to 30\text{ m/s}$ em mais $3\text{ s}$. O filme da descida é o espelho exato da subida!`,
        },
        {
          type: "formula",
          title: "Queda livre (solto do repouso) e lançamento vertical",
          text: r`$$\text{Queda do repouso }(v_0=0)\text{: } h = \frac{1}{2}gt^2,\qquad v = gt,\qquad v = \sqrt{2gh}$$ $$\text{Lançamento para cima: } t_{\text{subida}} = \frac{v_0}{g},\qquad H_{\text{máx}} = \frac{v_0^2}{2g}$$ Todas saem das 3 equações do MUV trocando $a$ por $g$ (na descida) ou $-g$ (na subida) e usando $v=0$ no ponto mais alto.`,
        },
        {
          type: "warning",
          text: r`**Clássica de vestibular — ponto mais alto:** no topo da trajetória, o corpo para por um instante ($v = 0$), mas a **aceleração NÃO é zero**! Se $a$ fosse zero lá em cima, a bola ficaria flutuando no ar para sempre. A gravidade $g$ continua atuando para baixo em todo o percurso.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Lançamento vertical para cima",
          open: true,
          statement: r`Uma bola é lançada verticalmente para cima a $30\text{ m/s}$ a partir do chão (considere $g = 10\text{ m/s}^2$ e despreze o ar). Calcule o tempo de subida, a altura máxima e a velocidade com que volta ao chão.`,
          understand: r`Orientando o eixo para cima, $v_0 = +30\text{ m/s}$ e a gravidade aponta para baixo ($a = -g = -10\text{ m/s}^2$). Na altura máxima, a velocidade vertical zera ($v = 0$).`,
          steps: [
            r`**Tempo de subida** usando $v = v_0 - gt$ com $v = 0$: $$0 = 30 - 10t_{\text{subida}} \implies 10t_{\text{subida}} = 30 \implies t_{\text{subida}} = 3\text{ s}.$$`,
            r`**Altura máxima** usando Torricelli ($v^2 = v_0^2 - 2gH_{\text{máx}}$) com $v = 0$: $$0^2 = 30^2 - 2\cdot 10\cdot H_{\text{máx}} \implies 20H_{\text{máx}} = 900 \implies H_{\text{máx}} = 45\text{ m}.$$`,
            r`**Velocidade ao voltar ao chão:** pela simetria do movimento sem atrito (ou caindo do repouso de $45\text{ m}$: $v = gt_{\text{descida}} = 10\cdot 3$), ela volta ao chão com módulo de $30\text{ m/s}$ (para baixo).`,
          ],
          answer: r`$t_{\text{subida}} = 3\text{ s}$, $H_{\text{máx}} = 45\text{ m}$ e volta com $30\text{ m/s}$`,
          takeaway: r`Sem resistência do ar, o tempo de subida é igual ao de descida ($t_{\text{total}} = 2t_{\text{subida}}$) e a rapidez na volta ao mesmo nível iguala a rapidez de lançamento.`,
        },
        {
          type: "checkpoint",
          question: r`Uma pedra é lançada para cima e atinge o ponto mais alto da trajetória. Nesse exato instante, quanto valem sua velocidade e sua aceleração (com $g=10\text{ m/s}^2$)?`,
          options: [
            {
              label: r`Velocidade $= 0$ e aceleração $= 0$`,
              feedback: r`Quase! A velocidade de fato zera no topo, mas se a aceleração também fosse zero, nada puxaria a pedra de volta — ela ficaria parada no ar!`,
            },
            {
              label: r`Velocidade $= 0$ e aceleração $= 10\text{ m/s}^2$ para baixo`,
              correct: true,
              feedback: r`Perfeito! A velocidade passa pelo zero na inversão entre subir e descer, mas a gravidade continua atuando o tempo inteiro com $g = 10\text{ m/s}^2$ para baixo.`,
            },
            {
              label: r`Velocidade $= 10\text{ m/s}$ e aceleração $= 0$`,
              feedback: r`Inverteu! No ponto mais alto a pedra para de subir ($v=0$), enquanto a aceleração da gravidade vale $g = 10\text{ m/s}^2$ o trajeto inteiro.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(
        r`Um carro parte do repouso e atinge $24\text{ m/s}$ em $6\text{ s}$ com aceleração constante. Qual é sua aceleração?`,
        r`Use $v=v_0+at$ com $v_0=0$.`,
        [r`$24 = 0 + a\cdot 6 \implies a = 4\text{ m/s}^2$.`],
        r`$4\text{ m/s}^2$`,
        {
          takeaway: r`"Parte do repouso" sempre significa $v_0=0$.`,
        },
      ),
      exm(
        r`Uma pedra é solta do repouso de uma altura de $45\text{ m}$ ($g=10\text{ m/s}^2$). Em quanto tempo ela chega ao chão?`,
        r`Use $h=\frac{1}{2}gt^2$.`,
        [r`$45=\frac{1}{2}\cdot 10\cdot t^2\implies 45=5t^2\implies t^2=9\implies t=3\text{ s}$.`],
        r`$3\text{ s}$`,
        {
          takeaway: r`Em queda livre com $g=10\text{ m/s}^2$, $h=5t^2$.`,
        },
      ),
      exm(
        r`Uma bola é lançada verticalmente para cima a $30\text{ m/s}$ ($g=10\text{ m/s}^2$). Quanto tempo ela leva para atingir a altura máxima?`,
        r`Na altura máxima, $v=0$.`,
        [r`$t_{\text{subida}}=\frac{v_0}{g}=\frac{30}{10}=3\text{ s}$.`],
        r`$3\text{ s}$`,
        {
          takeaway: r`A cada segundo subindo, a velocidade diminui em $10\text{ m/s}$.`,
        },
      ),
    ],
    [
      exm(
        r`Um trem a $10\text{ m/s}$ acelera a $2\text{ m/s}^2$ durante $8\text{ s}$. Que distância ele percorre nesse intervalo?`,
        r`Use $\Delta s=v_0 t+\frac{1}{2}at^2$.`,
        [r`$\Delta s=10\cdot 8+\frac{1}{2}\cdot 2\cdot 8^2=80+64=144\text{ m}$.`],
        r`$144\text{ m}$`,
        {
          takeaway: r`Com $v_0$, $a$ e $t$, $\Delta s=v_0 t+\frac{1}{2}at^2$ resolve direto.`,
        },
      ),
      exm(
        r`Uma bola é lançada para cima a $20\text{ m/s}$ ($g=10\text{ m/s}^2$). Qual é a altura máxima atingida e quanto tempo ela fica no ar até voltar à mão?`,
        r`Use $H_{\text{máx}}=v_0^2/(2g)$ e lembre que o tempo de descida iguala o de subida.`,
        [
          r`$H_{\text{máx}}=\frac{20^2}{2\cdot 10}=\frac{400}{20}=20\text{ m}$.`,
          r`$t_{\text{subida}}=\frac{20}{10}=2\text{ s}\implies t_{\text{total}}=4\text{ s}$.`,
        ],
        r`$20\text{ m}$ e $4\text{ s}$ no ar`,
        {
          takeaway: r`Sem ar, subida e descida são simétricas: $t_{\text{total}}=2t_{\text{subida}}$.`,
        },
      ),
    ],
    [
      exm(
        r`Um motorista a $72\text{ km/h}$ vê um obstáculo a $60\text{ m}$. Seu tempo de reação até pisar no freio é $0{,}5\text{ s}$, e a freada desacelera o carro a $5\text{ m/s}^2$. Ele bate no obstáculo?`,
        r`Some a distância percorrida em MU durante a reação com a distância de freada em MUV.`,
        [
          r`$v_0=72/3{,}6=20\text{ m/s}$.`,
          r`Reação (MU): $d_1=20\cdot 0{,}5=10\text{ m}$.`,
          r`Freada (Torricelli): $0=20^2+2(-5)d_2\implies d_2=40\text{ m}$.`,
          r`Total: $d=10+40=50\text{ m}<60\text{ m}\implies$ **não bate** (para $10\text{ m}$ antes).`,
        ],
        r`Não bate: para a $50\text{ m}$ ($10\text{ m}$ antes do obstáculo)`,
        {
          pitfalls: [r`Esquecer de converter $72\text{ km/h}$ para $\text{m/s}$ ou ignorar a distância durante o tempo de reação.`],
          takeaway: r`Distância de parada = reação (MU) + frenagem (MUV).`,
        },
      ),
      exm(
        r`Um objeto cai do repouso de um prédio e percorre $35\text{ m}$ no último segundo de queda ($g=10\text{ m/s}^2$). Qual é a altura do prédio?`,
        r`A distância percorrida no último segundo é $h(T)-h(T-1)=5T^2-5(T-1)^2$.`,
        [
          r`$5T^2-5(T^2-2T+1)=35\implies 10T-5=35\implies T=4\text{ s}$.`,
          r`Altura total: $H=5\cdot 4^2=80\text{ m}$.`,
        ],
        r`$80\text{ m}$`,
        {
          takeaway: r`Em queda livre, a distância percorrida no $n$-ésimo segundo é $5(2n-1)$ metros.`,
        },
      ),
    ],
    [
      exm(
        r`Um carro A está parado no sinal. No instante em que o sinal abre, ele arranca com $a=2\text{ m/s}^2$ enquanto uma moto B passa por ele a $12\text{ m/s}$ constantes. Em quanto tempo A alcança B e qual é a velocidade de A nesse instante?`,
        r`Iguale $s_A(t)=\frac{1}{2}at^2$ com $s_B(t)=v_B t$.`,
        [
          r`$\frac{1}{2}\cdot 2\cdot t^2=12t\implies t^2-12t=0\implies t=12\text{ s}$ ($t=0$ é a largada).`,
          r`Velocidade de A nesse instante: $v_A=2\cdot 12=24\text{ m/s}$ (o dobro da moto!).`,
        ],
        r`$12\text{ s}$ e $24\text{ m/s}$`,
        {
          takeaway: r`Quando um móvel parte do repouso em MUV e alcança um em MU, sua velocidade no encontro é sempre o dobro da velocidade do MU.`,
        },
      ),
    ],
  ],
  moreTopics: ["MUV", "Equação de Torricelli", "Queda livre"],
};
