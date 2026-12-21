import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de EDO de 1ª ordem escritas para Equações Diferenciais Ordinárias da
 * UERJ: modelagem, outras EDOs (exatas, homogêneas, Bernoulli) e aplicações.
 */

export const modelagensDeEdo: Lesson = {
  slug: "modelagens-de-edo-de-1a-ordem",
  title: "Modelagens de EDO de 1ª Ordem",
  summary:
    "Transformar uma situação em equação diferencial: crescimento, decaimento, resfriamento, misturas e o modelo logístico.",
  goals: [
    "traduzir taxas de variação em equações diferenciais",
    "montar e resolver modelos de crescimento, resfriamento e mistura",
    "interpretar o comportamento da solução a longo prazo",
  ],
  sections: [
    {
      id: "como-modelar",
      title: "Como traduzir um problema em EDO",
      blocks: [
        {
          type: "text",
          text: r`Na Física, na Biologia, na Química e na Economia, quase nunca recebemos de graça a fórmula pronta de uma grandeza $y(t)$. O que observamos na prática é **como ela está mudando** naquele instante — se cresce rápido, se esfria devagar ou se entra e sai de um recipiente. Modelar é exatamente traduzir essas frases em uma equação diferencial.`,
        },
        {
          type: "intuition",
          title: "Dicionário de bolso: de português para símbolos",
          text: r`Sempre que ler **"taxa de variação de $y$ no tempo"**, escreva $\dfrac{dy}{dt}$ (ou $y'$). **"Proporcional a $A$"** vira uma constante $k$ multiplicando $A$ ($kA$, ou $-kA$ quando estiver diminuindo). **"Equilíbrio"** significa o valor em que a grandeza para de mudar, ou seja, $\dfrac{dy}{dt}=0$.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 4 passos para montar e resolver",
          steps: [
            r`**Defina as variáveis e unidades:** deixe claro o que é $t$ (segundos, minutos, anos) e o que é a função ($P$, $T$, $Q$).`,
            r`**Escreva a EDO:** traduza a regra de variação do enunciado para $\dfrac{dy}{dt}=\dots$ e anote a condição inicial $y(0)=y_0$.`,
            r`**Resolva a EDO:** separe as variáveis ou use fator integrante, e use os dados numéricos do enunciado para achar $C$ e $k$.`,
            r`**Interprete o resultado:** confira se o sinal faz sentido e veja para onde a solução vai quando $t\to\infty$.`,
          ],
        },
      ],
    },
    {
      id: "traduzir",
      title: "De palavras para equações",
      blocks: [
        {
          type: "text",
          text: r`Quase todos os problemas clássicos de modelagem de 1ª ordem se encaixam em um de três comportamentos: crescimento/decaimento livre, aproximação da temperatura ambiente ou crescimento limitado por recursos.`,
        },
        {
          type: "formula",
          title: "Os três modelos clássicos e suas soluções",
          text: r`$$\underbrace{\frac{dP}{dt}=kP}_{\text{crescimento/decaimento}}\qquad\underbrace{\frac{dT}{dt}=-k\,(T-T_a)}_{\text{resfriamento de Newton}}\qquad\underbrace{\frac{dP}{dt}=kP\left(1-\frac PK\right)}_{\text{logístico}}$$
Soluções gerais a partir de $t=0$:
- **Exponencial:** $P(t)=P_0e^{kt}$ ($P_0=P(0)$ e $k$ é a taxa relativa).
- **Newton:** $T(t)=T_a+(T_0-T_a)e^{-kt}$ ($T_a$ é o ambiente, $T_0=T(0)$ e $k>0$).
- **Logístico:** $P(t)=\dfrac{K}{1+\left(\frac K{P_0}-1\right)e^{-kt}}$ ($K$ é a capacidade máxima do ambiente).`,
        },
        {
          type: "intuition",
          title: "Por que cada equação tem essa cara?",
          text: r`No modelo **exponencial**, quanto maior $P$, maior a variação — não existe freio. No de **Newton**, quem manda na velocidade de esfriamento é a diferença $T-T_a$: café pelando numa sala fria esfria rápido; quando chega perto de $T_a$, a diferença diminui e ele quase para de mudar. Já no **logístico**, quando $P$ é pequeno, $1-\frac{P}{K}\approx 1$ (parece exponencial); quando $P$ se aproxima de $K$, esse fator vai a zero e trava o crescimento.`,
        },
        {
          type: "compare",
          title: "Crescimento exponencial vs. Modelo logístico",
          left: {
            label: "Exponencial (P' = kP)",
            tone: "neutral",
            items: [
              r`Assume recursos infinitos.`,
              r`A taxa relativa $P'/P=k$ é sempre constante.`,
              r`Se $k>0$, $P(t)\to\infty$ (irreal a longo prazo).`,
            ],
          },
          right: {
            label: "Logístico (P' = kP(1 − P/K))",
            tone: "good",
            items: [
              r`Considera o limite $K$ do ambiente (teto).`,
              r`Se $0<P_0<K$, cresce em forma de "S" e estabiliza em $K$.`,
              r`O crescimento mais rápido acontece na metade do teto ($P=K/2$).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Resfriamento de Newton sem arredondar k cedo",
          open: true,
          statement: r`Um objeto a $80^\circ$C é colocado numa sala a $20^\circ$C. Depois de $5$ minutos, sua temperatura cai para $50^\circ$C. Qual será a temperatura após $15$ minutos?`,
          understand: r`A taxa de resfriamento é proporcional à diferença entre a temperatura do objeto $T(t)$ e a da sala ($T_a=20$). Como $15$ minutos é múltiplo de $5$ minutos, podemos resolver usando potências de $e^{-5k}$ sem precisar aproximar $\ln$.`,
          steps: [
            r`**Monte a EDO e separe as variáveis:** $$\frac{dT}{dt}=-k(T-20)\implies\frac{dT}{T-20}=-k\,dt.$$ Integrando os dois lados, temos $\ln|T-20|=-kt+C_1$, o que dá $T(t)=20+Ce^{-kt}$.`,
            r`**Use a condição inicial $T(0)=80$:** $$80=20+C\,e^0\implies C=60.$$ Logo, $T(t)=20+60e^{-kt}$.`,
            r`**Use $T(5)=50$ para descobrir $e^{-5k}$:** $$50=20+60e^{-5k}\implies 30=60e^{-5k}\implies e^{-5k}=\frac{1}{2}.$$`,
            r`**Calcule $T(15)$ usando propriedade de potência:** $$T(15)=20+60e^{-15k}=20+60\big(e^{-5k}\big)^3=20+60\left(\frac{1}{2}\right)^3=20+\frac{60}{8}=27{,}5^\circ\text{C}.$$`,
          ],
          answer: r`$27{,}5^\circ$C`,
          pitfalls: [
            r`Escrever $\frac{dT}{dt}=-kT$ em vez de $-k(T-T_a)$: isso faria o objeto esfriar até $0^\circ$C, ignorando a sala a $20^\circ$C.`,
          ],
          takeaway: r`Antes de isolar $k$ com logaritmo, veja se o tempo pedido é múltiplo do tempo dado — trocar $e^{-15k}$ por $(e^{-5k})^3$ deixa a conta exata.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Modelo logístico passo a passo",
          open: true,
          statement: r`Uma população segue a EDO $\dfrac{dP}{dt}=0{,}2\,P\left(1-\dfrac{P}{500}\right)$ com $P(0)=50$. Encontre $P(t)$ e o instante em que a população atinge $250$ indivíduos.`,
          understand: r`É uma logística pronta: basta identificar a taxa $k$, a capacidade $K$ e $P_0$, montar a fórmula da solução e depois resolver $P(t)=250$.`,
          steps: [
            r`**Identifique os parâmetros:** comparando com $P'=kP\left(1-\frac{P}{K}\right)$, temos $k=0{,}2$, $K=500$ e $P_0=50$.`,
            r`**Calcule o coeficiente da exponencial:** $$\frac{K}{P_0}-1=\frac{500}{50}-1=9.$$ Substituindo na solução logística: $$P(t)=\frac{500}{1+9e^{-0{,}2t}}.$$`,
            r`**Iguale $P(t)$ a $250$ para achar o tempo:** $$\frac{500}{1+9e^{-0{,}2t}}=250\implies 1+9e^{-0{,}2t}=2\implies 9e^{-0{,}2t}=1\implies e^{-0{,}2t}=\frac{1}{9}.$$`,
            r`**Aplique $\ln$ nos dois lados:** $$-0{,}2t=\ln\left(\frac{1}{9}\right)=-\ln 9\implies t=\frac{\ln 9}{0{,}2}=5\ln 9.$$`,
          ],
          answer: r`$P(t)=\dfrac{500}{1+9e^{-0{,}2t}}$; atinge $250$ em $t=5\ln 9\approx 10{,}99$`,
          takeaway: r`Na logística, o instante em que $P$ atinge metade da capacidade ($K/2$) é exatamente quando o termo $(K/P_0-1)e^{-kt}$ vale $1$.`,
        },
        {
          type: "warning",
          text: r`A lei de Newton $\dfrac{dT}{dt}=-k(T-T_a)$ com $k>0$ vale **também para aquecimento**! Se um copo gelado ($T=5^\circ$C) entra numa sala quente ($T_a=25^\circ$C), então $T-T_a=-20<0$, e o sinal de menos torna $-k(T-T_a)>0$ — a temperatura sobe naturalmente rumo a $25^\circ$C.`,
        },
        {
          type: "checkpoint",
          question: r`Uma barra de metal a $10^\circ$C é colocada dentro de um forno mantido a $100^\circ$C. Sendo $k>0$, qual EDO descreve corretamente sua temperatura $T(t)$?`,
          options: [
            {
              label: r`$\dfrac{dT}{dt}=k(T-100)$`,
              feedback: r`Cuidado com o sinal: para $T=10<100$, isso daria $\frac{dT}{dt}<0$, fazendo a barra esfriar dentro do forno! A forma padrão leva sinal negativo: $-k(T-T_a)$.`,
            },
            {
              label: r`$\dfrac{dT}{dt}=-k(T-100)$`,
              correct: true,
              feedback: r`Exato! Como $T<100$, temos $T-100<0$, e o sinal de menos garante $\frac{dT}{dt}>0$: a barra esquenta até estabilizar em $100^\circ$C.`,
            },
            {
              label: r`$\dfrac{dT}{dt}=-kT$`,
              feedback: r`Essa equação faria a temperatura cair para $0^\circ$C, ignorando o forno a $100^\circ$C. A taxa depende da diferença $T-100$.`,
            },
          ],
        },
      ],
    },
    {
      id: "mistura",
      title: "Problemas de mistura",
      blocks: [
        {
          type: "text",
          text: r`Em problemas de tanque, um líquido entra trazendo alguma substância dissolvida (sal, poluente, corante), mistura-se na hora e sai pelo ralo. A variável que acompanhamos é a **quantidade total de soluto** $Q(t)$ dentro do tanque (em kg ou g), usando sempre o balanço de massa.`,
        },
        {
          type: "formula",
          title: "Taxa de entrada menos taxa de saída",
          text: r`$$\frac{dQ}{dt}=\underbrace{c_{\text{in}}\,r_{\text{in}}}_{\text{taxa que entra}}-\underbrace{\frac{Q(t)}{V(t)}\,r_{\text{out}}}_{\text{taxa que sai}}$$
- $Q(t)$: quantidade de soluto no tanque no instante $t$.
- $c_{\text{in}}$ e $r_{\text{in}}$: concentração e vazão do fluxo que **entra** (se entra água pura, $c_{\text{in}}=0$).
- $V(t)=V_0+(r_{\text{in}}-r_{\text{out}})t$: volume de líquido no tanque no instante $t$.
- $\dfrac{Q(t)}{V(t)}$ e $r_{\text{out}}$: concentração instantânea dentro do tanque e vazão de **saída**.`,
        },
        {
          type: "intuition",
          title: "Por que a entrada tem concentração fixa e a saída usa Q/V?",
          text: r`O líquido que entra vem de fora (uma torneira com concentração constante $c_{\text{in}}$ dada no enunciado). Já o líquido que sai vem de **dentro do tanque**: como a mistura é uniforme, cada litro que escoa carrega a concentração média atual do tanque, que é justamente $\dfrac{Q(t)}{V(t)}$.`,
        },
        {
          type: "recipe",
          title: "Passo a passo para resolver qualquer mistura",
          steps: [
            r`**Escreva o volume $V(t)$:** se $r_{\text{in}}=r_{\text{out}}$, o volume fica constante ($V(t)=V_0$). Se forem diferentes, use $V(t)=V_0+(r_{\text{in}}-r_{\text{out}})t$.`,
            r`**Monte a EDO:** calcule entrada ($c_{\text{in}}r_{\text{in}}$) menos saída ($\frac{Q}{V(t)}r_{\text{out}}$).`,
            r`**Escolha o método:** se $V$ for constante, a EDO é separável ou linear simples; se $V(t)$ variar com $t$, passe o termo com $Q$ para a esquerda e aplique o **fator integrante** $\mu(t)$.`,
            r`**Aplique $Q(0)$** para achar a constante $C$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Mistura com volume constante",
          open: true,
          statement: r`Um tanque tem $100$ L de água com $10$ kg de sal. Entra salmoura com $0{,}2$ kg/L a $5$ L/min e sai mistura a $5$ L/min. Ache $Q(t)$ e diga para quanto a quantidade de sal tende.`,
          understand: r`Como entra $5$ L/min e sai $5$ L/min, o volume não muda ($V(t)=100$ L). Basta multiplicar concentração por vazão na entrada e na saída para montar a EDO linear.`,
          steps: [
            r`**Calcule as taxas de entrada e saída:** entra $0{,}2\cdot 5=1\text{ kg/min}$; sai $\dfrac{Q}{100}\cdot 5=\dfrac{Q}{20}\text{ kg/min}$.`,
            r`**Monte a EDO e organize na forma linear:** $$\frac{dQ}{dt}=1-\frac{Q}{20}\implies\frac{dQ}{dt}+\frac{1}{20}Q=1.$$`,
            r`**Aplique o fator integrante $\mu(t)=e^{\int \frac{1}{20}dt}=e^{t/20}$:** $$\big(e^{t/20}Q\big)'=e^{t/20}\implies e^{t/20}Q=20e^{t/20}+C\implies Q(t)=20+Ce^{-t/20}.$$`,
            r`**Use a condição inicial $Q(0)=10$:** $$10=20+C\implies C=-10\implies Q(t)=20-10e^{-t/20}.$$`,
            r`**Interprete quando $t\to\infty$:** $e^{-t/20}\to 0$, então $Q(t)\to 20$ kg (que corresponde a $0{,}2\text{ kg/L}\times 100\text{ L}$: com o tempo, o tanque inteiro assume a concentração da salmoura de entrada).`,
          ],
          answer: r`$Q(t)=20-10e^{-t/20}$, tendendo a $20$ kg`,
          pitfalls: [
            r`Confundir **quantidade** $Q(t)$ (em kg) com **concentração** $Q(t)/V(t)$ (em kg/L): na taxa de entrada, multiplique $0{,}2$ pela vazão $5$, não deixe $0{,}2$ sozinho.`,
          ],
        },
        {
          type: "warning",
          text: r`**Cuidado quando as vazões são diferentes!** Se entram $3$ L/min e saem $2$ L/min, o tanque ganha $1$ L a cada minuto, então $V(t)=V_0+t$. Usar $V_0$ fixo nesse caso é um erro clássico de prova — e a EDO passa a exigir fator integrante com coeficiente variável.`,
        },
        {
          type: "checkpoint",
          question: r`Um tanque começa com $50$ L de água salgada. Entra água pura a $3$ L/min e sai mistura a $2$ L/min. Qual é o termo da taxa de saída na EDO para $Q(t)$?`,
          options: [
            {
              label: r`$\dfrac{Q}{50}\cdot 2$`,
              feedback: r`Quase: a vazão de saída é $2$, mas como entra $3$ L/min e sai $2$ L/min, o volume cresce $1$ L por minuto e não fica fixo em $50$ L.`,
            },
            {
              label: r`$\dfrac{Q}{50+t}\cdot 2$`,
              correct: true,
              feedback: r`Perfeito! O volume no instante $t$ é $V(t)=50+(3-2)t=50+t$, logo a concentração de saída é $\frac{Q}{50+t}$, multiplicada por $r_{\text{out}}=2$ L/min.`,
            },
            {
              label: r`$\dfrac{Q}{50-t}\cdot 3$`,
              feedback: r`Dois detalhes trocados: como entra mais líquido do que sai, o volume aumenta ($50+t$), e a vazão de saída é $2$ L/min (não $3$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Uma população cresce a uma taxa proporcional ao seu tamanho. Escreva e resolva a EDO.`,
        hint: r`"Proporcional ao tamanho": $P'=kP$.`,
        steps: [r`Separando, $P=P_0e^{kt}$.`],
        answer: r`$P'=kP$, $P(t)=P_0e^{kt}$`,
      },
      {
        statement: r`Um tanque tem $100$ L de água com sal. Entra água pura a $5$ L/min e sai mistura a $5$ L/min. Escreva a EDO para a quantidade de sal $Q$.`,
        hint: r`Não entra sal; sai $\frac Q{100}\cdot5$.`,
        steps: [r`$Q'=-\dfrac Q{20}$.`],
        answer: r`$Q'=-\dfrac{Q}{20}$`,
      },
      {
        statement: r`Escreva a lei do resfriamento de Newton para uma xícara a $T$ graus numa sala a $25^\circ$C.`,
        hint: r`A taxa é proporcional à diferença de temperatura.`,
        steps: [r`$T'=-k(T-25)$, com $k>0$.`],
        answer: r`$\dfrac{dT}{dt}=-k(T-25)$`,
      },
    ],
    [
      {
        statement: r`Uma cultura começa com $100$ bactérias e dobra a cada $3$ horas. Quantas há após $9$ horas?`,
        hint: r`$P=100\cdot2^{t/3}$.`,
        steps: [r`$9$ horas são $3$ dobras: $100\cdot8$.`],
        answer: r`$800$`,
      },
      {
        statement: r`O carbono-14 tem meia-vida de $5730$ anos. Que fração resta depois de $11460$ anos? Quanto vale $k$?`,
        hint: r`São duas meias-vidas.`,
        steps: [
          r`$\frac12\cdot\frac12=\frac14$.`,
          r`$e^{-5730k}=\frac12$ dá $k=\dfrac{\ln2}{5730}\approx1{,}21\cdot10^{-4}$ por ano.`,
        ],
        answer: r`$\frac14$; $k=\frac{\ln2}{5730}$`,
      },
      {
        statement: r`Um café a $90^\circ$C, numa sala a $20^\circ$C, está a $60^\circ$C depois de $10$ min. Qual a temperatura aos $20$ min?`,
        hint: r`$T=20+70e^{-kt}$; ache $e^{-10k}$.`,
        steps: [
          r`$60=20+70e^{-10k}$: $e^{-10k}=\frac47$.`,
          r`$T(20)=20+70\left(\frac47\right)^2=20+\frac{160}7$.`,
        ],
        answer: r`$\approx42{,}9^\circ$C`,
      },
    ],
    [
      {
        statement: r`Resolva $P'=0{,}5\,P\left(1-\frac P{1000}\right)$ com $P(0)=100$. Para quanto $P$ tende?`,
        hint: r`Use a fórmula da logística com $K=1000$.`,
        steps: [r`$\frac K{P_0}-1=9$: $P=\dfrac{1000}{1+9e^{-0{,}5t}}$.`],
        answer: r`$P(t)=\dfrac{1000}{1+9e^{-0{,}5t}}$, tendendo a $1000$`,
      },
      {
        statement: r`Um corpo de massa $1$ kg cai com resistência do ar proporcional à velocidade: $v'=10-2v$, $v(0)=0$. Ache $v(t)$ e a velocidade terminal.`,
        hint: r`Equilíbrio $v=5$.`,
        steps: [r`$v=5+Ce^{-2t}$ e $v(0)=0$ dá $C=-5$.`],
        answer: r`$v=5(1-e^{-2t})$; terminal $5$ m/s`,
      },
      {
        statement: r`Na logística $P=\dfrac{1000}{1+9e^{-0{,}5t}}$, quando a população chega a $500$?`,
        hint: r`$1+9e^{-0{,}5t}=2$.`,
        steps: [r`$e^{-0{,}5t}=\frac19$: $t=2\ln9$.`],
        answer: r`$t=2\ln9\approx4{,}4$`,
      },
    ],
    [
      {
        statement: r`No problema do café ($90^\circ$C, sala $20^\circ$C, $60^\circ$C aos $10$ min), quando ele chega a $30^\circ$C?`,
        hint: r`$e^{-kt}=\frac17$ e $e^{-10k}=\frac47$.`,
        steps: [
          r`$k=\dfrac{\ln(7/4)}{10}$.`,
          r`$t=\dfrac{\ln7}{k}=\dfrac{10\ln7}{\ln(7/4)}\approx\dfrac{19{,}46}{0{,}560}$.`,
        ],
        answer: r`$\approx34{,}8$ min`,
      },
      {
        statement: r`Um tanque começa com $100$ L de água pura. Entra salmoura de $0{,}1$ kg/L a $3$ L/min e sai mistura a $2$ L/min. Quanto sal há quando o volume é $200$ L?`,
        understand: r`O volume muda: $V=100+t$. A EDO fica linear com coeficiente variável.`,
        hint: r`$Q'+\dfrac{2Q}{100+t}=0{,}3$; fator integrante $(100+t)^2$.`,
        steps: [
          r`$\big((100+t)^2Q\big)'=0{,}3(100+t)^2$, então $(100+t)^2Q=0{,}1(100+t)^3+C$.`,
          r`$Q(0)=0$: $C=-0{,}1\cdot10^6=-10^5$. Logo $Q=0{,}1(100+t)-\dfrac{10^5}{(100+t)^2}$.`,
          r`$V=200$ em $t=100$: $Q=20-\dfrac{10^5}{4\cdot10^4}=20-2{,}5$.`,
        ],
        answer: r`$17{,}5$ kg`,
        pitfalls: [r`Usar $V=100$ fixo: entra mais do que sai, então o volume cresce.`],
      },
      {
        statement: r`Uma notícia se espalha numa cidade de $N$ pessoas com taxa proporcional ao produto de quem sabe ($y$) e quem não sabe. Escreva a EDO e diga que modelo é.`,
        hint: r`Quem não sabe: $N-y$.`,
        steps: [r`$y'=k\,y\,(N-y)=kN\,y\left(1-\frac yN\right)$.`],
        answer: r`$y'=ky(N-y)$: logística com capacidade $N$`,
      },
    ],
  ],
  moreTopics: ["Modelagem", "Equações diferenciais", "Crescimento exponencial"],
};

export const outrasEdosDePrimeiraOrdem: Lesson = {
  slug: "outras-edos-de-1a-ordem",
  title: "Outras EDO's de 1ª Ordem",
  summary:
    "Equações exatas, homogêneas e de Bernoulli: quando não é separável nem linear, uma troca certa resolve.",
  goals: [
    "reconhecer e resolver equações exatas",
    "resolver equações homogêneas com y = vx",
    "resolver equações de Bernoulli com v = y^(1−n)",
  ],
  sections: [
    {
      id: "escolhendo-o-metodo",
      title: "Como bater o olho e escolher o método certo",
      blocks: [
        {
          type: "text",
          text: r`Na prova, o enunciado raramente avisa *"esta aqui é de Bernoulli"* ou *"use equação exata"*. Ele só pede para resolver a EDO. Quando a equação não é separável nem linear logo de cara, uma inspeção rápida de 10 segundos na estrutura algébrica mostra qual técnica destrava a conta.`,
        },
        {
          type: "recipe",
          title: "Checklist rápido para classificar uma EDO de 1ª ordem",
          steps: [
            r`**Dá para isolar $x$ de um lado e $y$ do outro?** Se $y'=g(x)h(y)$, é **separável**.`,
            r`**Só aparecem $y$ e $y'$ no 1º grau?** Se tiver a forma $y'+p(x)y=q(x)$, é **linear** (use fator integrante).`,
            r`**Tem uma potência $y^n$ estragando a linearidade?** Se for $y'+p(x)y=q(x)y^n$, é de **Bernoulli** ($v=y^{1-n}$ transforma em linear).`,
            r`**Tudo aparece como razão $\dfrac{y}{x}$ (ou todos os termos têm o mesmo grau)?** É **homogênea** ($y=vx$ transforma em separável).`,
            r`**Está escrita como $M(x,y)\,dx+N(x,y)\,dy=0$?** Teste $M_y=N_x$ para ver se é **exata** (ou se um fator integrante a torna exata).`,
          ],
        },
      ],
    },
    {
      id: "exatas",
      title: "Equações exatas",
      blocks: [
        {
          type: "text",
          text: r`A ideia da equação exata vem lá de Cálculo 2: se uma solução puder ser escrita como curva de nível $F(x,y)=C$, sua diferencial total vale $dF=F_x\,dx+F_y\,dy=0$. Então, quando olhamos para $M\,dx+N\,dy=0$ e suspeitamos que $M$ e $N$ são as derivadas parciais de uma mesma função $F$, basta testar o teorema de Clairaut ($F_{xy}=F_{yx}$).`,
        },
        {
          type: "formula",
          title: "Critério de exatidão e solução implícita",
          text: r`Para $M(x,y)\,dx+N(x,y)\,dy=0$:
$$\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}\quad\Longleftrightarrow\quad\text{existe }F(x,y)\text{ com }F_x=M\text{ e }F_y=N.$$
Quando isso acontece, a solução geral da EDO é dada implicitamente por $$F(x,y)=C.$$`,
        },
        {
          type: "recipe",
          title: "Roteiro em 4 passos para achar F(x,y)",
          steps: [
            r`**Teste a exatidão:** calcule $M_y$ (derivando $M$ em $y$, com $x$ fixo) e $N_x$ (derivando $N$ em $x$, com $y$ fixo). Só siga se $M_y=N_x$.`,
            r`**Integre $M$ em $x$:** escreva $F(x,y)=\int M(x,y)\,dx+g(y)$. Não coloque só "$+C$" — como a integral foi em $x$, a constante pode ser qualquer função $g(y)$!`,
            r`**Derive $F$ em $y$ e iguale a $N$:** de $F_y=N$, isole $g'(y)$. **Sinal de controle:** todo termo com $x$ precisa cancelar aqui; se sobrar $x$, volte e confira as derivadas.`,
            r`**Integre $g'(y)$ em $y$** para achar $g(y)$ e finalize escrevendo **$F(x,y)=C$**.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Resolvendo uma equação exata",
          open: true,
          statement: r`Resolva $(2x+y)\,dx+(x+2y)\,dy=0$.`,
          understand: r`A equação já está no formato $M\,dx+N\,dy=0$, com $M(x,y)=2x+y$ e $N(x,y)=x+2y$. Vamos conferir se $M_y=N_x$ e reconstruir $F(x,y)$.`,
          steps: [
            r`**Teste de exatidão:** $$M_y=\frac{\partial}{\partial y}(2x+y)=1,\qquad N_x=\frac{\partial}{\partial x}(x+2y)=1.$$ Como $M_y=N_x$, a EDO é exata.`,
            r`**Integre $M$ em relação a $x$** (tratando $y$ como constante): $$F(x,y)=\int(2x+y)\,dx=x^2+xy+g(y).$$`,
            r`**Derive em $y$ e compare com $N(x,y)=x+2y$:** $$F_y=x+g'(y)=x+2y\implies g'(y)=2y.$$ (Repare que o $x$ cancelou perfeitamente!)`,
            r`**Integre $g'(y)$ em $y$ e monte a solução geral:** $$g(y)=\int 2y\,dy=y^2\implies F(x,y)=x^2+xy+y^2.$$ Igualando a uma constante $C$, obtemos a família de curvas de nível.`,
          ],
          answer: r`$x^2+xy+y^2=C$`,
          pitfalls: [
            r`Esquecer de escrever $=C$ no final (dar só $x^2+xy+y^2$ é dar a função potencial, não a solução da EDO).`,
            r`Colocar $+C$ em vez de $+g(y)$ ao integrar $M$ em $x$ — se fizer isso, você perde o termo $y^2$.`,
          ],
        },
        {
          type: "text",
          text: r`E se $M_y\ne N_x$? Nem tudo está perdido: muitas vezes a equação fica exata depois de multiplicá-la inteira por um **fator integrante** $\mu$.`,
        },
        {
          type: "formula",
          title: "Fator integrante para equações não exatas",
          text: r`- Se $\dfrac{M_y-N_x}{N}$ depender **só de $x$**, então $\mu(x)=e^{\int\frac{M_y-N_x}{N}\,dx}$.
- Se $\dfrac{N_x-M_y}{M}$ depender **só de $y$**, então $\mu(y)=e^{\int\frac{N_x-M_y}{M}\,dy}$.`,
        },
        {
          type: "intuition",
          title: "Como não trocar a ordem no numerador",
          text: r`Se o quociente precisa depender só de **$x$**, quem divide é **$N$** (a parte de $dy$) e em cima vai $M_y-N_x$. Se precisar depender só de **$y$**, tudo se inverte: quem divide é **$M$** e em cima vai $N_x-M_y$. Achado $\mu$, **multiplique a EDO inteira por $\mu$** antes de integrar!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Consertando uma não exata com fator integrante",
          open: true,
          statement: r`Resolva $(3xy+y^2)\,dx+(x^2+xy)\,dy=0$ para $x>0$.`,
          understand: r`Primeiro testamos se é exata. Como não é, calculamos $(M_y-N_x)/N$ para ver se depende só de $x$ e produz um fator integrante $\mu(x)$.`,
          steps: [
            r`**Teste de exatidão:** $M=3xy+y^2\implies M_y=3x+2y$; $\;N=x^2+xy\implies N_x=2x+y$. Como $M_y\ne N_x$, não é exata.`,
            r`**Procure um fator integrante em $x$:** $$\frac{M_y-N_x}{N}=\frac{(3x+2y)-(2x+y)}{x^2+xy}=\frac{x+y}{x(x+y)}=\frac{1}{x}.$$ Só depende de $x$, então funciona!`,
            r`**Calcule $\mu(x)$:** $$\mu(x)=e^{\int\frac{1}{x}\,dx}=e^{\ln x}=x.$$`,
            r`**Multiplique a EDO por $x$ e confira a nova exatidão:** $$(3x^2y+xy^2)\,dx+(x^3+x^2y)\,dy=0.$$ Agora $\tilde M_y=3x^2+2xy$ e $\tilde N_x=3x^2+2xy$: virou exata!`,
            r`**Integre como exata:** $$F(x,y)=\int(3x^2y+xy^2)\,dx=x^3y+\frac{1}{2}x^2y^2+g(y).$$ Derivando em $y$: $F_y=x^3+x^2y+g'(y)=x^3+x^2y\implies g'(y)=0$, logo $g(y)=0$.`,
          ],
          answer: r`$x^3y+\dfrac{1}{2}x^2y^2=C$`,
          takeaway: r`Não tente integrar $M$ ou $N$ originais depois de achar $\mu$: primeiro multiplique os dois termos por $\mu$ e só então integre a nova equação.`,
        },
        {
          type: "checkpoint",
          question: r`Ao testar a equação $(2xy+1)\,dx+(x^2+3y^2)\,dy=0$, o que concluímos?`,
          options: [
            {
              label: r`Não é exata, porque $2xy+1\ne x^2+3y^2$`,
              feedback: r`Armadilha! O critério de exatidão não compara $M$ com $N$, e sim as derivadas cruzadas $M_y$ e $N_x$.`,
            },
            {
              label: r`É exata, pois $M_y=2x=N_x$`,
              correct: true,
              feedback: r`Isso! Derivando $M=2xy+1$ em $y$ obtemos $2x$, e derivando $N=x^2+3y^2$ em $x$ também obtemos $2x$.`,
            },
            {
              label: r`Precisa de fator integrante $\mu(x)$ antes de resolver`,
              feedback: r`Só usamos fator integrante quando $M_y\ne N_x$. Aqui $M_y=2x$ e $N_x=2x$ já são iguais, então ela já é exata.`,
            },
          ],
        },
      ],
    },
    {
      id: "homogeneas-bernoulli",
      title: "Homogêneas e Bernoulli",
      blocks: [
        {
          type: "text",
          text: r`Quando a EDO vem com $y'$ isolado e não é separável nem linear, duas substituições clássicas resolvem quase todas as questões de prova: a substituição **$y=vx$** (para EDOs homogêneas) e a substituição **$v=y^{1-n}$** (para equações de Bernoulli).`,
        },
        {
          type: "warning",
          text: r`**"Homogênea" tem dois sentidos diferentes em EDO!** Aqui em 1ª ordem, significa que tudo depende apenas da razão $\dfrac{y}{x}$. Mais à frente no curso (EDOs lineares de 2ª ordem), "homogênea" significa apenas que o lado direito é zero. O nome é igual, mas são ideias totalmente diferentes.`,
        },
        {
          type: "formula",
          title: "EDO Homogênea: y' = f(y/x)",
          text: r`Faça a troca $y=vx$ (com $v=v(x)$). Pela regra do produto, $y'=v+x\,v'$, e a EDO vira **separável** em $v$ e $x$:
$$v+x\,v'=f(v)\quad\Longrightarrow\quad x\,v'=f(v)-v\quad\Longrightarrow\quad\frac{dv}{f(v)-v}=\frac{dx}{x}.$$`,
        },
        {
          type: "intuition",
          title: "Como reconhecer uma homogênea em 5 segundos",
          text: r`Se você dividir o numerador e o denominador da fração de $y'$ pela maior potência de $x$ e **todos** os $x$ e $y$ se juntarem em blocos $\dfrac{y}{x}$, ela é homogênea. No final da conta, lembre sempre de desfazer a troca colocando $v=\dfrac{y}{x}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Resolvendo uma EDO homogênea",
          open: true,
          statement: r`Resolva $x^2y'=xy+y^2$ para $x>0$.`,
          understand: r`Todos os termos ($x^2$, $xy$, $y^2$) têm grau $2$. Dividindo por $x^2$, tudo fica em função de $y/x$, confirmando que é homogênea.`,
          steps: [
            r`**Reescreva em função de $\dfrac{y}{x}$:** dividindo os dois lados por $x^2$: $$y'=\frac{y}{x}+\left(\frac{y}{x}\right)^2.$$`,
            r`**Aplique $y=vx$ e $y'=v+xv'$:** $$v+xv'=v+v^2\implies xv'=v^2.$$`,
            r`**Separe as variáveis e integre** (para $v\ne 0$): $$\frac{dv}{v^2}=\frac{dx}{x}\implies\int v^{-2}\,dv=\int\frac{dx}{x}\implies -\frac{1}{v}=\ln|x|+C.$$`,
            r`**Isole $v$ e volte para $v=\dfrac{y}{x}$:** $$v=-\frac{1}{\ln|x|+C}\implies\frac{y}{x}=-\frac{1}{\ln|x|+C}\implies y=-\frac{x}{\ln|x|+C}.$$ (Além da solução trivial $y=0$.)`,
          ],
          answer: r`$y=-\dfrac{x}{\ln|x|+C}$ (e $y=0$)`,
          pitfalls: [
            r`Esquecer de substituir **$y'$ por $v+xv'$** — trocar apenas $y=vx$ e escrever $v'$ no lugar de $y'$ arruína a equação.`,
          ],
        },
        {
          type: "formula",
          title: "Bernoulli: y' + p(x) y = q(x) y^n",
          text: r`Para $n\ne 0, 1$, faça $v=y^{1-n}$. Dividindo a equação por $y^n$ e usando $v'=(1-n)y^{-n}y'$, ela vira **linear** em $v$:
$$v'+(1-n)\,p(x)\,v=(1-n)\,q(x).$$`,
        },
        {
          type: "intuition",
          title: "O truque para nunca errar a fórmula de Bernoulli",
          text: r`Em vez de decorar $v'+(1-n)pv=(1-n)q$, basta lembrar **quem é $v=y^{1-n}$**, dividir a EDO inteira por $y^n$ para deixar $y^{-n}y'$ e $y^{1-n}$ à vista, e derivar $v$ pela regra da cadeia. Os sinais aparecem certinhos na sua frente.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Transformando Bernoulli em linear",
          open: true,
          statement: r`Resolva $y'+\dfrac{2}{x}y=x^2y^2$ para $x>0$.`,
          understand: r`Sem o $y^2$ do lado direito, seria uma EDO linear! Como aparece $y^2$, é Bernoulli com $n=2$. Vamos usar $v=y^{1-2}=y^{-1}$ para transformá-la em linear.`,
          steps: [
            r`**Divida toda a EDO por $y^2$** (para $y\ne 0$): $$y^{-2}y'+\frac{2}{x}y^{-1}=x^2.$$`,
            r`**Faça a troca $v=y^{-1}$:** derivando em $x$, temos $v'=-y^{-2}y'$, logo $y^{-2}y'=-v'$. Substituindo na equação: $$-v'+\frac{2}{x}v=x^2\implies v'-\frac{2}{x}v=-x^2.$$`,
            r`**Resolva a linear em $v$ com fator integrante:** $$\mu(x)=e^{\int-\frac{2}{x}\,dx}=e^{-2\ln x}=x^{-2}=\frac{1}{x^2}.$$ Multiplicando a equação linear por $\dfrac{1}{x^2}$: $$\left(\frac{v}{x^2}\right)'=-1\implies\frac{v}{x^2}=-x+C\implies v=Cx^2-x^3.$$`,
            r`**Volte para $y$ usando $v=\dfrac{1}{y}$:** $$y=\frac{1}{Cx^2-x^3}.$$`,
          ],
          answer: r`$y=\dfrac{1}{Cx^2-x^3}$ (e $y=0$)`,
        },
        {
          type: "compare",
          title: "Não confunda os dois métodos",
          left: {
            label: "EDO Homogênea",
            tone: "neutral",
            items: [
              r`Formato: $y'=f(y/x)$.`,
              r`Troca: $y=vx$ (com $y'=v+xv'$).`,
              r`Transforma a EDO em **separável**.`,
            ],
          },
          right: {
            label: "EDO de Bernoulli",
            tone: "good",
            items: [
              r`Formato: $y'+p(x)y=q(x)y^n$.`,
              r`Troca: $v=y^{1-n}$ (dividindo por $y^n$).`,
              r`Transforma a EDO em **linear**.`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Para resolver $y'-3y=e^{2x}y^4$ pelo método de Bernoulli, qual substituição devemos escolher?`,
          options: [
            {
              label: r`$v=y^{-3}$`,
              correct: true,
              feedback: r`Exato! Aqui $n=4$, então $v=y^{1-n}=y^{1-4}=y^{-3}$, o que converte a equação numa EDO linear em $v$.`,
            },
            {
              label: r`$v=y^4$`,
              feedback: r`Cuidado: $v=y^n$ não elimina a potência não linear. O expoente certo é $1-n=1-4=-3$, porque $v'=-3y^{-4}y'$ casa perfeitamente quando dividimos a EDO por $y^4$.`,
            },
            {
              label: r`$v=\dfrac{y}{x}$`,
              feedback: r`A troca $v=y/x$ (ou $y=vx$) é para EDOs homogêneas! Esta equação tem $y'$ e $y^4$ com $e^{2x}$, que é o formato de Bernoulli.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`$(3x^2+2y)\,dx+(2x+2y)\,dy=0$ é exata? Resolva.`,
        hint: r`$M_y=2$, $N_x=2$.`,
        steps: [
          r`Exata. $F=x^3+2xy+g(y)$; $F_y=2x+g'=2x+2y$, $g=y^2$.`,
        ],
        answer: r`$x^3+2xy+y^2=C$`,
      },
      {
        statement: r`Classifique $y'+y=x\,y^3$.`,
        hint: r`Compare com $y'+py=qy^n$.`,
        steps: [r`É Bernoulli com $n=3$, $p=1$, $q=x$.`],
        answer: r`Bernoulli ($n=3$)`,
      },
      {
        statement: r`Resolva a homogênea $y'=\dfrac{x+y}{x}$.`,
        hint: r`$y'=1+\frac yx$; troque $y=vx$.`,
        steps: [r`$v+xv'=1+v$: $v'=\frac1x$, $v=\ln|x|+C$.`],
        answer: r`$y=x\ln|x|+Cx$`,
      },
    ],
    [
      {
        statement: r`Resolva $y'=y-y^2$ como Bernoulli.`,
        hint: r`$n=2$, $v=\frac1y$.`,
        steps: [
          r`$v'=-\dfrac{y'}{y^2}=-\dfrac1y+1=-v+1$.`,
          r`$v'+v=1$: $v=1+Ce^{-x}$.`,
        ],
        answer: r`$y=\dfrac1{1+Ce^{-x}}$`,
      },
      {
        statement: r`Resolva a homogênea $y'=\dfrac yx+\dfrac xy$.`,
        hint: r`Com $y=vx$: $xv'=\frac1v$.`,
        steps: [r`$v\,dv=\frac{dx}x$: $\frac{v^2}2=\ln|x|+C$.`],
        answer: r`$y^2=2x^2\ln|x|+Cx^2$`,
      },
      {
        statement: r`Resolva $(y\,e^{xy})\,dx+(x\,e^{xy}+2y)\,dy=0$ com $y(0)=1$.`,
        hint: r`Confira $M_y=N_x$.`,
        steps: [
          r`$M_y=e^{xy}+xy\,e^{xy}=N_x$: exata.`,
          r`$F=e^{xy}+g(y)$; $F_y=xe^{xy}+g'=xe^{xy}+2y$: $g=y^2$.`,
          r`$F(0,1)=1+1=2$.`,
        ],
        answer: r`$e^{xy}+y^2=2$`,
      },
    ],
    [
      {
        statement: r`Resolva $y'+\dfrac yx=x\,y^2$ ($x>0$).`,
        hint: r`Bernoulli com $n=2$: $v=\frac1y$.`,
        steps: [
          r`$v'=-\dfrac{y'}{y^2}=-x+\dfrac{1}{xy}=-x+\dfrac vx$, ou $v'-\dfrac vx=-x$.`,
          r`Fator integrante $\frac1x$: $\left(\frac vx\right)'=-1$, $v=-x^2+Cx$.`,
        ],
        answer: r`$y=\dfrac1{Cx-x^2}$`,
      },
      {
        statement: r`Resolva $xy'=y+x\,e^{-y/x}$.`,
        hint: r`$y'=v+e^{-v}$ com $v=\frac yx$.`,
        steps: [
          r`$xv'=e^{-v}$: $e^v\,dv=\frac{dx}x$.`,
          r`$e^v=\ln|x|+C$, $v=\ln(\ln|x|+C)$.`,
        ],
        answer: r`$y=x\ln\big(\ln|x|+C\big)$`,
      },
      {
        statement: r`Mostre que $(x^2+y^2+x)\,dx+xy\,dy=0$ não é exata e ache um fator integrante $\mu(x)$.`,
        hint: r`$\frac{M_y-N_x}{N}$.`,
        steps: [
          r`$M_y=2y$, $N_x=y$: não é exata.`,
          r`$\dfrac{2y-y}{xy}=\dfrac1x$: $\mu=e^{\ln x}=x$.`,
        ],
        answer: r`$\mu(x)=x$`,
      },
    ],
    [
      {
        statement: r`Termine o exercício anterior: resolva $(x^3+xy^2+x^2)\,dx+x^2y\,dy=0$.`,
        hint: r`Agora é exata.`,
        steps: [
          r`$M_y=2xy=N_x$. $F=\int x^2y\,dy=\frac{x^2y^2}2+h(x)$.`,
          r`$F_x=xy^2+h'=x^3+xy^2+x^2$: $h=\frac{x^4}4+\frac{x^3}3$.`,
        ],
        answer: r`$\dfrac{x^4}4+\dfrac{x^2y^2}2+\dfrac{x^3}3=C$`,
      },
      {
        statement: r`Resolva $y'=y+y^3$.`,
        hint: r`Bernoulli com $n=3$: $v=y^{-2}$.`,
        steps: [
          r`$v'=-2y^{-3}y'=-2y^{-2}-2=-2v-2$.`,
          r`$v'+2v=-2$: $v=-1+Ce^{-2x}$.`,
        ],
        answer: r`$y^2=\dfrac1{Ce^{-2x}-1}$`,
      },
      {
        statement: r`Mostre que, numa equação exata, as soluções são curvas de nível de $F$.`,
        hint: r`Derive $F(x,y(x))$.`,
        steps: [r`$\frac{d}{dx}F(x,y(x))=F_x+F_yy'=M+Ny'=0$: $F$ é constante ao longo da solução.`],
        answer: r`$F(x,y(x))=C$`,
      },
    ],
  ],
  moreTopics: ["Equações exatas", "Equação de Bernoulli", "EDO homogênea"],
};

export const aplicacaoDeEdosDePrimeiraOrdem: Lesson = {
  slug: "aplicacao-de-edos-de-1a-ordem",
  title: "Aplicação de EDO's de 1ª Ordem",
  summary:
    "Circuitos RL e RC, juros e empréstimos, trajetórias ortogonais, escoamento de tanques e outras aplicações.",
  goals: [
    "resolver circuitos RL e RC",
    "achar trajetórias ortogonais de uma família de curvas",
    "aplicar EDOs a finanças e a problemas de saúde",
  ],
  sections: [
    {
      id: "visao-geral-aplicacoes",
      title: "A mesma matemática em mundos diferentes",
      blocks: [
        {
          type: "text",
          text: r`Circuitos elétricos, juros de empréstimo e concentração de remédio no sangue parecem problemas de disciplinas completamente distintas. Mas, quando traduzimos cada um deles para a linguagem de taxas de variação, quase todos caem na **mesma EDO linear de 1ª ordem**: $\dfrac{dy}{dt}+a\,y=b$.`,
        },
        {
          type: "intuition",
          title: "Como ler a solução antes mesmo de fazer a conta",
          text: r`Em qualquer sistema do tipo $y'+ay=b$ com $a>0$ e $b$ constantes, existem apenas dois ingredientes: um **valor de equilíbrio** $y_{\text{eq}}=\dfrac{b}{a}$ (onde $y'=0$) e uma **velocidade de ajuste** dada por $e^{-at}$. Partindo do zero ($y(0)=0$), a resposta sempre segue a curva de subida suave $y(t)=\dfrac{b}{a}\left(1-e^{-at}\right)$.`,
        },
      ],
    },
    {
      id: "circuitos",
      title: "Circuitos e finanças",
      blocks: [
        {
          type: "text",
          text: r`Em circuitos simples de uma malha, a **Lei de Kirchhoff das Tensões** diz que a soma das quedas de tensão nos componentes é igual à tensão $E$ da fonte. Num resistor vale $R\,i$; num indutor vale $L\,\dfrac{di}{dt}$; e num capacitor vale $\dfrac{q}{C}$, lembrando que a corrente é a taxa de variação da carga ($i=\dfrac{dq}{dt}$).`,
        },
        {
          type: "formula",
          title: "Circuitos RL e RC com fonte constante E",
          text: r`$$\underbrace{L\,i'+R\,i=E}_{\text{circuito RL}}\ \Longrightarrow\ i(t)=\frac ER\left(1-e^{-\frac RL t}\right)$$
$$\underbrace{R\,q'+\frac qC=E}_{\text{circuito RC}}\ \Longrightarrow\ q(t)=CE\left(1-e^{-\frac{1}{RC}t}\right)$$
(partindo do circuito descarregado: $i(0)=0$ e $q(0)=0$). Os tempos característicos $\tau=\dfrac LR$ (no RL) e $\tau=RC$ (no RC) são as **constantes de tempo** que medem a rapidez com que o circuito atinge o regime estacionário.`,
        },
        {
          type: "warning",
          text: r`**E se a fonte for desligada após algum tempo?** Nesse momento $E$ passa a ser **$0$**! A EDO vira homogênea ($Li'+Ri=0$ ou $Rq'+\frac{q}{C}=0$) e a condição inicial passa a ser o valor que $i$ ou $q$ tinha no instante do desligamento, gerando decaimento exponencial puro ($i(t)=i_0e^{-\frac{R}{L}t}$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Resolvendo um circuito RL passo a passo",
          open: true,
          statement: r`Um circuito RL em série tem fonte $E=20$ V, resistor $R=5\ \Omega$, indutor $L=10$ H e corrente inicial $i(0)=0$. Encontre $i(t)$ resolvendo a EDO e determine a corrente de regime permanente.`,
          understand: r`Aplicamos a lei das malhas $Li'+Ri=E$, colocamos na forma padrão $i'+ai=b$ e usamos fator integrante com $i(0)=0$.`,
          steps: [
            r`**Monte a EDO e normalize o termo $i'$:** $$10\,i'+5\,i=20\implies i'+0{,}5\,i=2.$$`,
            r`**Calcule o fator integrante $\mu(t)=e^{\int 0{,}5\,dt}=e^{0{,}5t}$ e multiplique:** $$\big(e^{0{,}5t}\,i\big)'=2e^{0{,}5t}.$$`,
            r`**Integre ambos os lados e isole $i(t)$:** $$e^{0{,}5t}\,i=\frac{2}{0{,}5}e^{0{,}5t}+C=4e^{0{,}5t}+C\implies i(t)=4+Ce^{-0{,}5t}.$$`,
            r`**Use $i(0)=0$ para achar $C$:** $$0=4+C\implies C=-4\implies i(t)=4\left(1-e^{-0{,}5t}\right).$$`,
            r`**Analise o regime permanente ($t\to\infty$):** como $e^{-0{,}5t}\to 0$, temos $i(t)\to 4$ A (que é exatamente $\frac{E}{R}=\frac{20}{5}$).`,
          ],
          answer: r`$i(t)=4\left(1-e^{-0{,}5t}\right)$ A; corrente de regime $4$ A`,
          takeaway: r`No regime permanente com fonte contínua, a derivada zera ($i'=0$) e o indutor se comporta como um fio comum, deixando $i_\infty=E/R$.`,
        },
        {
          type: "text",
          text: r`A mesma estrutura linear aparece em **finanças contínuas**: quando uma conta ou dívida rende juros contínuos à taxa $r$ e sofre saques ou pagamentos contínuos a uma taxa constante $p$, o saldo $B(t)$ varia segundo a diferença entre o que os juros somam ($+rB$) e o que sai ($-p$).`,
        },
        {
          type: "formula",
          title: "Saldo com juros contínuos e pagamentos",
          text: r`$$B'=rB-p\ \Longrightarrow\ B(t)=\frac pr+\left(B_0-\frac pr\right)e^{rt}$$
Aqui $B_0=B(0)$ é o saldo inicial, $r$ é a taxa contínua por período e $p$ é o valor pago por período. Se for uma **aplicação com depósitos** contínuos, o sinal de $p$ vira positivo ($B'=rB+p$).`,
        },
        {
          type: "compare",
          title: "Empréstimo (pagando) vs. Aplicação (depositando)",
          left: {
            label: "Quitar empréstimo (B' = rB − p)",
            tone: "neutral",
            items: [
              r`Os juros aumentam a dívida ($+rB$) e o pagamento diminui ($-p$).`,
              r`Para quitar no prazo $T$, imponha $B(T)=0$ e isole $p$.`,
              r`Exige $p>rB_0$, senão a dívida nunca diminui.`,
            ],
          },
          right: {
            label: "Fazer aplicação (B' = rB + p)",
            tone: "good",
            items: [
              r`Tanto os juros ($+rB$) quanto os depósitos ($+p$) somam ao saldo.`,
              r`Começando do zero ($B_0=0$), dá $B(t)=\dfrac{p}{r}(e^{rt}-1)$.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando a prestação para quitar um empréstimo",
          open: true,
          statement: r`Um empréstimo de $5\,000$ reais sofre juros contínuos de $2\%$ ao mês e é pago continuamente à taxa $p$ reais/mês. Qual valor de $p$ quita a dívida em $10$ meses? (Use $e^{0{,}2}\approx 1{,}2214$.)`,
          understand: r`Temos $B_0=5\,000$ e $r=0{,}02$ na equação $B'=rB-p$. Queremos escolher $p$ para que o saldo chegue a zero em $t=10$.`,
          steps: [
            r`**Monte $B(t)$ com os dados do problema:** como $\dfrac{p}{r}=\dfrac{p}{0{,}02}=50p$, a solução é $$B(t)=50p+(5\,000-50p)e^{0{,}02t}.$$`,
            r`**Imponha a condição de quitação $B(10)=0$:** $$50p+(5\,000-50p)e^{0{,}2}=0\implies 50p-50p\,e^{0{,}2}=-5\,000\,e^{0{,}2}.$$`,
            r`**Isole $p$ trocando os sinais:** $$50p\left(e^{0{,}2}-1\right)=5\,000\,e^{0{,}2}\implies p=\frac{100\,e^{0{,}2}}{e^{0{,}2}-1}.$$`,
            r`**Substitua $e^{0{,}2}\approx 1{,}2214$:** $$p\approx\frac{122{,}14}{0{,}2214}\approx 551{,}7\text{ reais por mês}.$$`,
          ],
          answer: r`$\approx 551{,}7$ reais por mês`,
        },
        {
          type: "checkpoint",
          question: r`Um circuito RL tem $E=24$ V, $R=6\ \Omega$, $L=3$ H e $i(0)=0$. Para qual valor a corrente tende no regime permanente ($t\to\infty$)?`,
          options: [
            {
              label: r`$4$ A`,
              correct: true,
              feedback: r`Perfeito! Na solução $i(t)=\frac{E}{R}\left(1-e^{-Rt/L}\right)$, quando $t\to\infty$ a exponencial vai a zero e sobra $i_\infty=\frac{E}{R}=\frac{24}{6}=4$ A.`,
            },
            {
              label: r`$8$ A`,
              feedback: r`Cuidado: $8$ seria $\frac{E}{L}$, mas quem limita a corrente de regime permanente é a resistência $R$, não a indutância $L$.`,
            },
            {
              label: r`$0$ A`,
              feedback: r`$0$ A só aconteceria se a fonte fosse desligada ($E=0$). Com a fonte de $24$ V ligada, a corrente sobe de $0$ até $\frac{E}{R}=4$ A.`,
            },
          ],
        },
      ],
    },
    {
      id: "ortogonais",
      title: "Trajetórias ortogonais",
      blocks: [
        {
          type: "text",
          text: r`Duas famílias de curvas são **ortogonais** quando toda curva de uma corta as curvas da outra em ângulo reto ($90^\circ$). Na Física, esse é exatamente o par formado por **linhas de campo elétrico** e **curvas equipotenciais**, ou por linhas de corrente de um fluido e curvas de potencial.`,
        },
        {
          type: "intuition",
          title: "Por que trocamos y' por −1/y' ?",
          text: r`A derivada $y'$ em um ponto $(x,y)$ é o coeficiente angular $m_1$ da reta tangente à curva naquele ponto. Duas retas são perpendiculares quando $m_1\cdot m_2=-1$, isto é, $m_2=-\dfrac{1}{m_1}$. Por isso, se a família original satisfaz $y'=f(x,y)$, a família ortogonal precisa satisfazer $y'=-\dfrac{1}{f(x,y)}$.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 4 passos para achar trajetórias ortogonais",
          steps: [
            r`**Derive a família dada** implicitamente em relação a $x$.`,
            r`**Elimine o parâmetro $c$:** se $c$ ainda aparecer na equação derivada, isole $c$ na equação original da família e substitua, obtendo $y'=f(x,y)$.`,
            r`**Inverta com sinal trocado:** escreva a nova EDO $y'=-\dfrac{1}{f(x,y)}$.`,
            r`**Resolva a nova EDO:** a solução (com uma nova constante $k$) é a família ortogonal.`,
          ],
        },
        {
          type: "warning",
          text: r`**Nunca pule o passo de eliminar a constante $c$!** Se você inverter a inclinação ainda carregando $c$, vai encontrar as curvas ortogonais a apenas *uma* curva isolada da família, e não à família inteira.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Trajetórias ortogonais das parábolas y = cx²",
          open: true,
          statement: r`Ache as trajetórias ortogonais das parábolas $y=cx^2$.`,
          understand: r`Como a constante $c$ multiplica $x^2$, ela não desaparece sozinha quando derivamos — precisaremos usar a equação original para eliminar $c$ antes de inverter a inclinação.`,
          steps: [
            r`**Derive a equação da família em $x$:** $$y=cx^2\implies y'=2cx.$$`,
            r`**Elimine a constante $c$:** da equação original, $c=\dfrac{y}{x^2}$ (para $x\ne 0$). Substituindo em $y'$: $$y'=2\left(\frac{y}{x^2}\right)x=\frac{2y}{x}.$$`,
            r`**Troque pela inclinação perpendicular (recíproca negativa):** $$y'=-\frac{x}{2y}.$$`,
            r`**Separe as variáveis e integre:** $$2y\,dy=-x\,dx\implies\int 2y\,dy=-\int x\,dx\implies y^2=-\frac{x^2}{2}+C_1.$$ Multiplicando tudo por $2$ e chamando $k=2C_1$, obtemos $x^2+2y^2=k$.`,
          ],
          answer: r`As elipses $x^2+2y^2=k$`,
          takeaway: r`Se o parâmetro $c$ estiver somando (ex.: $y=x^2+c$), ele some direto ao derivar; se estiver multiplicando ou dentro de outro termo, isole $c$ na equação original e substitua.`,
        },
        {
          type: "checkpoint",
          question: r`Depois de derivar e eliminar a constante de uma família de curvas, você obteve $y'=\dfrac{3x^2}{y}$. Qual EDO dá as trajetórias ortogonais?`,
          options: [
            {
              label: r`$y'=\dfrac{y}{3x^2}$`,
              feedback: r`Quase! Você inverteu a fração, mas esqueceu de trocar o sinal. Retas perpendiculares exigem $m_2=-\dfrac{1}{m_1}$.`,
            },
            {
              label: r`$y'=-\dfrac{y}{3x^2}$`,
              correct: true,
              feedback: r`Exato! A recíproca negativa de $\frac{3x^2}{y}$ é $-\frac{y}{3x^2}$, garantindo que o produto das inclinações em qualquer interseção valha $-1$.`,
            },
            {
              label: r`$y'=-\dfrac{3x^2}{y}$`,
              feedback: r`Aqui você apenas trocou o sinal sem inverter numerador e denominador; o produto das inclinações não daria $-1$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Um circuito RL tem $E=12$ V, $R=4\ \Omega$, $L=2$ H e $i(0)=0$. Ache $i(t)$ e a corrente de regime.`,
        hint: r`$\frac ER=3$ e $\frac RL=2$.`,
        steps: [r`$i=3(1-e^{-2t})$.`],
        answer: r`$i(t)=3(1-e^{-2t})$; regime $3$ A`,
      },
      {
        statement: r`$1000$ reais rendem $10\%$ ao ano, com juros contínuos. Quanto há após $10$ anos?`,
        hint: r`$B'=0{,}1B$.`,
        steps: [r`$1000e^{0{,}1\cdot10}=1000e$.`],
        answer: r`$\approx$ $2718$ reais`,
      },
      {
        statement: r`Ache as trajetórias ortogonais das retas $y=cx$.`,
        hint: r`$y'=\frac yx$.`,
        steps: [r`Ortogonais: $y'=-\frac xy$, ou $y\,dy=-x\,dx$.`],
        answer: r`As circunferências $x^2+y^2=k$`,
      },
    ],
    [
      {
        statement: r`Um circuito RC tem $R=10\ \Omega$, $C=0{,}01$ F, $E=5$ V e $q(0)=0$. Ache $q(t)$.`,
        hint: r`$RC=0{,}1$ e $CE=0{,}05$.`,
        steps: [r`$q=0{,}05\left(1-e^{-10t}\right)$.`],
        answer: r`$q(t)=0{,}05(1-e^{-10t})$ C`,
      },
      {
        statement: r`Ache as trajetórias ortogonais das hipérboles $x^2-y^2=c$.`,
        hint: r`$2x-2yy'=0$ dá $y'=\frac xy$.`,
        steps: [r`Ortogonais: $y'=-\frac yx$: $\frac{dy}y=-\frac{dx}x$.`],
        answer: r`As hipérboles $xy=k$`,
      },
      {
        statement: r`Um tanque esvazia segundo $h'=-\sqrt h$, com $h(0)=16$. Quando ele esvazia?`,
        hint: r`Separe: $h^{-1/2}dh=-dt$.`,
        steps: [r`$2\sqrt h=-t+8$. $h=0$ em $t=8$.`],
        answer: r`$t=8$`,
      },
    ],
    [
      {
        statement: r`Um empréstimo de $10\,000$ reais cresce a $1\%$ ao mês (juros contínuos) e é pago continuamente à taxa $p$ por mês. Que $p$ quita em $24$ meses?`,
        hint: r`$B(24)=0$ em $B=\frac pr+\left(B_0-\frac pr\right)e^{rt}$.`,
        steps: [
          r`$\frac pr\left(1-e^{24r}\right)=-B_0e^{24r}$, então $p=\dfrac{rB_0e^{24r}}{e^{24r}-1}$.`,
          r`$p=\dfrac{100\,e^{0{,}24}}{e^{0{,}24}-1}=\dfrac{127{,}12}{0{,}2712}$.`,
        ],
        answer: r`$\approx$ $469$ reais por mês`,
      },
      {
        statement: r`Um remédio entra no sangue a $2$ mg/h e é eliminado à taxa $0{,}5c$. Com $c(0)=0$, ache $c(t)$ e quando chega a $90\%$ do nível de equilíbrio.`,
        hint: r`$c'=2-0{,}5c$; equilíbrio $4$.`,
        steps: [
          r`$c=4(1-e^{-0{,}5t})$.`,
          r`$90\%$: $e^{-0{,}5t}=0{,}1$, $t=2\ln10$.`,
        ],
        answer: r`$c=4(1-e^{-0{,}5t})$; $t\approx4{,}6$ h`,
      },
      {
        statement: r`No circuito RL com $E=12$ V, $R=4\ \Omega$, $L=2$ H, a fonte é desligada quando $i=3$ A. Em quanto tempo a corrente cai a $1\%$?`,
        hint: r`Sem fonte: $2i'+4i=0$.`,
        steps: [r`$i=3e^{-2t}$. $e^{-2t}=0{,}01$: $t=\frac{\ln100}2$.`],
        answer: r`$\approx2{,}3$ s`,
      },
    ],
    [
      {
        statement: r`Mostre que as trajetórias ortogonais das circunferências $x^2+y^2=2cx$ são as circunferências $x^2+y^2=2ky$.`,
        hint: r`Ache a EDO da primeira família e confira que a segunda satisfaz a recíproca negativa.`,
        steps: [
          r`Derivando e eliminando $c$: $y'=\dfrac{y^2-x^2}{2xy}$.`,
          r`Ortogonais: $y'=\dfrac{2xy}{x^2-y^2}$.`,
          r`Em $x^2+y^2=2ky$: $2x+2yy'=2ky'$, $y'=\dfrac{x}{k-y}$, e com $k=\frac{x^2+y^2}{2y}$, $y'=\dfrac{2xy}{x^2-y^2}$. Confere.`,
        ],
        answer: r`As circunferências $x^2+y^2=2ky$, tangentes ao eixo $x$ na origem`,
      },
      {
        statement: r`Um corpo é achado a $30^\circ$C numa sala a $20^\circ$C; $2$ horas depois está a $25^\circ$C. Supondo $37^\circ$C na hora da morte, quanto tempo antes da primeira medida ela ocorreu?`,
        hint: r`$T=20+10e^{-kt}$ com $t=0$ na primeira medida.`,
        steps: [
          r`$25=20+10e^{-2k}$: $k=\frac{\ln2}2$.`,
          r`$37=20+10e^{-kt}$: $e^{-kt}=1{,}7$, $t=-\dfrac{2\ln1{,}7}{\ln2}\approx-1{,}53$ h.`,
        ],
        answer: r`Cerca de $1$ h $32$ min antes`,
      },
      {
        statement: r`Um investidor deposita continuamente $200$ reais por mês numa aplicação que rende $0{,}5\%$ ao mês (contínuo), começando do zero. Quanto tem após $60$ meses?`,
        hint: r`$B'=0{,}005B+200$, $B(0)=0$.`,
        steps: [
          r`$B=\dfrac{200}{0{,}005}\left(e^{0{,}005t}-1\right)=40\,000\left(e^{0{,}005t}-1\right)$.`,
          r`$t=60$: $40\,000(e^{0{,}3}-1)\approx40\,000\cdot0{,}3499$.`,
        ],
        answer: r`$\approx$ $13\,996$ reais`,
      },
    ],
  ],
  moreTopics: ["Circuitos RL e RC", "Trajetórias ortogonais", "Aplicações de EDO"],
};
