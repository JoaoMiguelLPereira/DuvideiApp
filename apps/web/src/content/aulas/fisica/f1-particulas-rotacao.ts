import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f1MomentoImpulso: Lesson = {
  slug: "momento-linear-e-impulso",
  title: "Momento Linear e Impulso",
  summary: "Quantidade de movimento, impulso, teorema do impulso e força média em colisões.",
  goals: [
    "Calcular momento linear e impulso",
    "Aplicar o teorema do impulso",
    "Achar a força média a partir do gráfico F×t",
  ],
  sections: [
    {
      id: "momento",
      title: "Momento linear: a \"quantidade de movimento\"",
      blocks: [
        {
          type: "text",
          text: r`Imagine tentar parar dois corpos com as mãos: uma bola de tênis a $100\text{ km/h}$ e um caminhão a $10\text{ km/h}$. Mesmo muito mais lento, o caminhão é absurdamente mais difícil de frear. Isso mostra que a velocidade sozinha não conta a história inteira do movimento: precisamos combinar **massa** e **velocidade**. Essa grandeza é o **momento linear** (também chamado de quantidade de movimento).`,
        },
        {
          type: "intuition",
          title: "Inércia em movimento",
          text: r`Pense no momento linear como o "peso dinâmico" de um objeto: dobrar a massa ou dobrar a velocidade dobra a quantidade de movimento — e dobra o esforço necessário para pará-lo. Como o movimento tem direção e sentido, o momento também aponta para onde o corpo vai.`,
        },
        {
          type: "formula",
          title: "Momento linear",
          text: r`$$\vec p = m\vec v$$ onde $m$ é a massa (em $\text{kg}$) e $\vec v$ é a velocidade (em $\text{m/s}$). A unidade no SI é $\text{kg}\cdot\text{m/s}$, e $\vec p$ é um **vetor** com a mesma direção e o mesmo sentido de $\vec v$.`,
        },
        {
          type: "compare",
          title: "Momento linear vs. Energia cinética",
          left: {
            label: "Momento linear (p = mv)",
            tone: "neutral",
            items: [
              r`É um **vetor**: tem direção, sentido e sinal ($\pm$ em 1D).`,
              r`Corpos em sentidos opostos podem se cancelar ($\vec P_{\text{total}} = \vec 0$).`,
              r`Cresce **linearmente** com a velocidade ($v$).`,
            ],
          },
          right: {
            label: "Energia cinética (K = ½mv²)",
            tone: "neutral",
            items: [
              r`É um **escalar**: nunca é negativa ($K \ge 0$).`,
              r`Energias nunca se cancelam: dois corpos em movimento sempre têm $K_{\text{total}} > 0$.`,
              r`Cresce com o **quadrado** da velocidade ($v^2$).`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Momento é vetor!** Duas bolas idênticas vindo uma contra a outra com a mesma rapidez $v$ têm momento total **zero** ($\vec p_1 + \vec p_2 = \vec 0$), mas energia cinética total bem positiva ($mv^2$). Em qualquer problema 1D, escolha primeiro um sentido positivo e use sinais com rigor.`,
        },
        {
          type: "checkpoint",
          question: r`Dois carrinhos idênticos de $2\text{ kg}$ vêm em sentidos opostos na mesma reta, ambos com rapidez de $3\text{ m/s}$. Quais são o momento linear total e a energia cinética total do sistema?`,
          options: [
            {
              label: r`Momento total $12\text{ kg}\cdot\text{m/s}$ e energia cinética $18\text{ J}$`,
              feedback: r`Você somou os módulos dos momentos sem considerar o sinal! Como eles têm sentidos opostos, um tem $p = +6$ e o outro $p = -6\text{ kg}\cdot\text{m/s}$.`,
            },
            {
              label: r`Momento total $0$ e energia cinética $18\text{ J}$`,
              correct: true,
              feedback: r`Exato! Os vetores momento são $+6$ e $-6\text{ kg}\cdot\text{m/s}$, somando $0$. Já a energia cinética de cada um é $\frac{1}{2}\cdot 2\cdot 3^2 = 9\text{ J}$, totalizando $18\text{ J}$.`,
            },
            {
              label: r`Momento total $0$ e energia cinética $0\text{ J}$`,
              feedback: r`O momento de fato zera por ser vetor, mas energia cinética é escalar positivo: o movimento dos dois carrinhos guarda energia mesmo em sentidos opostos.`,
            },
          ],
        },
      ],
    },
    {
      id: "impulso",
      title: "Impulso: a força agindo durante um tempo",
      blocks: [
        {
          type: "text",
          text: r`Se você quer mudar o momento linear de um corpo — fazê-lo acelerar, frear ou mudar de direção — precisa aplicar uma força resultante durante algum intervalo de tempo. Pela 2ª lei de Newton na sua forma mais geral, $\vec F_{\text{res}} = \dfrac{d\vec p}{dt}$. Integrando no tempo, chegamos ao **impulso** $\vec J$.`,
        },
        {
          type: "formula",
          title: "Impulso e Teorema do Impulso",
          text: r`$$\vec J = \int_{t_i}^{t_f} \vec F\,dt = \vec F_m\,\Delta t, \qquad \vec J = \Delta\vec p = \vec p_f - \vec p_i$$ onde $\vec F_m$ é a força resultante média durante o intervalo $\Delta t = t_f - t_i$. A unidade de $\vec J$ é $\text{N}\cdot\text{s}$ (que equivale a $\text{kg}\cdot\text{m/s}$).`,
        },
        {
          type: "intuition",
          title: "Duas leituras que salvam na prova",
          text: r`**1) No gráfico $F \times t$, o impulso é a área** sob a curva (área acima do eixo é impulso positivo; abaixo, negativo). **2) Por que airbag, capacete e dobrar os joelhos funcionam:** para levar você da velocidade $v$ até zero, o $\Delta p$ é o mesmo de qualquer jeito. Aumentando o **tempo** $\Delta t$ de parada, a força média $F_m = \dfrac{\Delta p}{\Delta t}$ despenca. Bater num painel rígido para em milésimos de segundo; no airbag, em décimos.`,
        },
        {
          type: "recipe",
          title: "Como resolver problemas de impulso sem errar sinal",
          steps: [
            r`**Escolha um eixo positivo** (por exemplo, o sentido de saída após o choque) e escreva $v_i$ e $v_f$ **com sinal**.`,
            r`**Calcule $\Delta p = m(v_f - v_i)$:** se o corpo bate e volta, os sinais são opostos, então os módulos acabam se **somando**.`,
            r`**Conecte $\vec J$ à força:** se a força for constante (ou o enunciado pedir a força média), faça $J = F_m\Delta t$. Se der gráfico $F\times t$, calcule a área; se der função $F(t)$, integre.`,
            r`**Atenção a outras forças:** $\vec J = \Delta\vec p$ vale para o impulso da **resultante**. Em choques verticais mais lentos, o peso também age durante $\Delta t$ (então $F_{\text{res}} = F_{\text{chão}} - mg$).`,
          ],
        },
        {
          type: "warning",
          text: r`**Armadilha clássica do quique:** se uma bola chega a $10\text{ m/s}$ na parede e volta a $8\text{ m/s}$, ela **não** variou $2\text{ m/s}$ — ela zerou os $10\text{ m/s}$ e ainda ganhou $8\text{ m/s}$ para o outro lado! Tomando a volta como positiva: $\Delta v = +8 - (-10) = +18\text{ m/s}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Bola quicando na parede",
          open: true,
          statement: r`Uma bola de $0{,}4\text{ kg}$ atinge perpendicularmente uma parede a $10\text{ m/s}$ e volta na mesma direção a $8\text{ m/s}$. O contato dura $0{,}02\text{ s}$. Calcule o impulso recebido pela bola e a força média exercida pela parede.`,
          understand: r`Não conhecemos a força instante a instante durante o amassamento da bola, mas sabemos as velocidades antes e depois. Logo, calculamos o impulso pelo Teorema do Impulso ($J = \Delta p$) e depois dividimos pelo tempo de contato para achar $F_m$.`,
          steps: [
            r`**Defina o sentido positivo:** escolhemos o sentido de volta (para longe da parede) como $+$. Assim, $v_i = -10\text{ m/s}$ e $v_f = +8\text{ m/s}$.`,
            r`**Calcule a variação do momento linear:** $$\Delta p = m(v_f - v_i) = 0{,}4\,\bigl(8 - (-10)\bigr) = 0{,}4 \cdot 18 = 7{,}2\text{ kg}\cdot\text{m/s}.$$ Logo, $J = 7{,}2\text{ N}\cdot\text{s}$ no sentido de volta.`,
            r`**Encontre a força média:** $$F_m = \frac{J}{\Delta t} = \frac{7{,}2}{0{,}02} = 360\text{ N}.$$`,
          ],
          answer: r`$J = 7{,}2\text{ N}\cdot\text{s}$ e $F_m = 360\text{ N}$ (no sentido da parede para a bola)`,
          pitfalls: [
            r`Fazer $0{,}4\cdot(10 - 8) = 0{,}8\text{ N}\cdot\text{s}$ esquecendo que a velocidade inverteu de sentido.`,
          ],
          takeaway: r`Em rebatidas e quiques, o módulo da variação de velocidade é a **soma** das rapidezes ($v_i + v_f$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Gráfico F × t (força variável)",
          open: true,
          statement: r`Um bloco de $2\text{ kg}$, inicialmente em repouso sobre uma superfície lisa, recebe uma força horizontal cujo gráfico $F \times t$ é um triângulo de base $0{,}04\text{ s}$ e altura máxima $400\text{ N}$. Qual é a velocidade final do bloco e qual foi a força média no intervalo?`,
          understand: r`Como a força varia com o tempo, usamos a área do gráfico $F\times t$ para obter o impulso total $J$. Com $J = \Delta p$, achamos a velocidade final; dividindo $J$ por $\Delta t$, achamos $F_m$.`,
          steps: [
            r`**Calcule a área do triângulo** para achar o impulso: $$J = \text{área} = \frac{\text{base} \cdot \text{altura}}{2} = \frac{0{,}04 \cdot 400}{2} = 8\text{ N}\cdot\text{s}.$$`,
            r`**Use o Teorema do Impulso** ($v_i = 0$): $$J = m v_f - 0 \implies 8 = 2\,v_f \implies v_f = 4\text{ m/s}.$$`,
            r`**Calcule a força média** no intervalo de $0{,}04\text{ s}$: $$F_m = \frac{J}{\Delta t} = \frac{8}{0{,}04} = 200\text{ N}.$$`,
          ],
          answer: r`$v_f = 4\text{ m/s}$ e $F_m = 200\text{ N}$`,
          takeaway: r`Num pulso triangular simétrico, a força média vale exatamente metade do pico ($F_{\text{máx}}/2$).`,
        },
        {
          type: "checkpoint",
          question: r`Uma bola de $0{,}5\text{ kg}$ bate perpendicularmente numa parede a $6\text{ m/s}$ e volta a $4\text{ m/s}$. Se o contato durou $0{,}05\text{ s}$, qual é o módulo da força média da parede?`,
          options: [
            {
              label: r`$20\text{ N}$`,
              feedback: r`Você usou $\Delta v = 6 - 4 = 2\text{ m/s}$, esquecendo que a bola voltou no sentido oposto!`,
            },
            {
              label: r`$100\text{ N}$`,
              correct: true,
              feedback: r`Perfeito! Com sentido de volta positivo, $\Delta p = 0{,}5\cdot(4 - (-6)) = 5\text{ N}\cdot\text{s}$, e $F_m = \dfrac{5}{0{,}05} = 100\text{ N}$.`,
            },
            {
              label: r`$10\text{ N}$`,
              feedback: r`Quase lá na variação de momento ($\Delta p = 5\text{ N}\cdot\text{s}$), mas faltou dividir pelo tempo $\Delta t = 0{,}05\text{ s}$ (e não multiplicar por $2$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Momento de $3$ kg a $4$ m/s.`, r`$p=mv$.`, [r`$p=3\cdot4=12$ kg·m/s, no sentido da velocidade.`], r`$12$ kg·m/s`, {
        takeaway: r`$\vec p=m\vec v$.`,
      }),
      exm(r`Força de $50$ N por $0{,}2$ s. Impulso?`, r`$J=F\Delta t$.`, [r`$J=50\cdot0{,}2=10$ N·s.`], r`$10$ N·s`, {
        takeaway: r`Força constante: impulso $=F\Delta t$.`,
      }),
      exm(r`Impulso para levar $2$ kg do repouso a $5$ m/s.`, r`$J=\Delta p$.`, [r`$J=2\cdot5-0=10$ N·s.`], r`$10$ N·s`, {
        takeaway: r`Sem saber a força, o impulso vem de $\Delta p$.`,
      }),
      exm(r`Por que o airbag diminui a força sobre o passageiro?`, r`O $\Delta p$ para parar é o mesmo; o que muda?`, [r`O passageiro vai de $v$ a $0$ de qualquer jeito: $\Delta p$ fixo.`, r`O airbag aumenta o tempo de parada, e $F_m=\Delta p/\Delta t$ diminui.`], r`Aumenta o tempo de contato`, {
        pitfalls: [r`Dizer que o airbag "absorve o impulso": o impulso é o mesmo.`],
        takeaway: r`Mesmo $\Delta p$, mais tempo, menos força.`,
      }),
      exm(r`Unidade de impulso no SI.`, r`Força $\times$ tempo.`, [r`N·s $=$ (kg·m/s²)·s $=$ kg·m/s, a mesma do momento.`], r`N·s (kg·m/s)`, {
        takeaway: r`Impulso e momento têm a mesma unidade, como deveria ($J=\Delta p$).`,
      }),
    ],
    [
      exm(r`Bola de $0{,}15$ kg a $40$ m/s é rebatida de volta a $50$ m/s em $1$ ms. Força média?`, r`Ela inverte o sentido: $\Delta p=m(50+40)$.`, [r`Sentido de saída positivo: $\Delta p=0{,}15\,(50-(-40))=13{,}5$ kg·m/s.`, r`$F_m=\frac{13{,}5}{0{,}001}=13\,500$ N.`], r`$13{,}5$ kN`, {
        pitfalls: [r`Usar $50-40=10$ m/s: a velocidade mudou de sentido.`],
        takeaway: r`Rebatida: as velocidades se **somam** em $\Delta p$.`,
      }),
      exm(r`Gráfico $F\times t$: triângulo de pico $200$ N e base $0{,}1$ s. Impulso?`, r`Área do gráfico.`, [r`$J=\frac12\cdot0{,}1\cdot200=10$ N·s.`], r`$10$ N·s`, {
        takeaway: r`Impulso $=$ área sob $F(t)$.`,
      }),
      exm(r`Bola de $0{,}5$ kg cai de $5$ m e para no chão em $0{,}05$ s, sem quicar ($g=10$). Força média do chão?`, r`$v=\sqrt{2gh}=10$ m/s. Durante o choque, o peso também age.`, [r`Velocidade ao chegar: $10$ m/s. $\Delta p=0{,}5\cdot10=5$ kg·m/s (para cima).`, r`Forças no choque: chão $F$ para cima, peso $5$ N para baixo: $(F-5)\cdot0{,}05=5$.`, r`$F=100+5=105$ N.`], r`$105$ N`, {
        pitfalls: [r`Esquecer o peso: dá $100$ N. Ele importa quando o choque não é tão rápido.`],
        takeaway: r`O impulso é da **resultante**: some todas as forças durante o contato.`,
      }),
      exm(r`Carro de $1000$ kg a $20$ m/s bate e para em $0{,}1$ s. Força média?`, r`$F_m=\Delta p/\Delta t$.`, [r`$\Delta p=1000\cdot20=20\,000$ kg·m/s.`, r`$F_m=\frac{20\,000}{0{,}1}=2\times10^5$ N, uns $20$ pesos do carro.`], r`$2\times10^5$ N`, {
        takeaway: r`Choques curtos geram forças enormes.`,
      }),
      exm(r`$F=6t$ N de $0$ a $2$ s num corpo de $3$ kg parado. Velocidade final?`, r`Força variável: $J=\int F\,dt$.`, [r`$J=\int_0^26t\,dt=3t^2\big|_0^2=12$ N·s.`, r`$\Delta p=12\Rightarrow v=\frac{12}{3}=4$ m/s.`], r`$4$ m/s`, {
        takeaway: r`Força dependendo do tempo: integre para o impulso.`,
      }),
    ],
    [
      exm(r`Bola de $0{,}2$ kg bate a $10$ m/s a $60°$ da normal numa parede e sai com o mesmo ângulo e velocidade. Impulso?`, r`A componente paralela à parede não muda; a normal inverte.`, [r`Componente normal: $10\cos60°=5$ m/s, chega $-5$ e sai $+5$.`, r`$\Delta p=0{,}2\cdot(5-(-5))=2$ N·s, perpendicular à parede. A componente paralela não muda.`], r`$2$ N·s, perpendicular à parede`, {
        takeaway: r`Impulso é vetor: trate cada componente separadamente.`,
      }),
      exm(r`Mangueira lança $2$ kg/s de água a $10$ m/s contra uma parede (a água para). Força na parede?`, r`$F=\frac{\Delta p}{\Delta t}=\dot m\,v$.`, [r`A cada segundo, $2$ kg de água perdem $10$ m/s: $\frac{\Delta p}{\Delta t}=2\cdot10=20$ N.`], r`$20$ N`, {
        takeaway: r`Fluxo contínuo: força $=$ (massa por segundo) $\times$ (variação de velocidade).`,
      }),
      exm(r`Corpo de $2$ kg a $3\hat i$ m/s recebe impulso $4\hat j$ N·s. Nova velocidade?`, r`$\vec v=\vec v_0+\vec J/m$.`, [r`$\Delta\vec v=\frac{4\hat j}{2}=2\hat j$.`, r`$\vec v=3\hat i+2\hat j$ m/s, módulo $\sqrt{13}\approx3{,}6$ m/s.`], r`$3\hat i+2\hat j$ m/s ($\approx3{,}6$ m/s)`, {
        takeaway: r`Impulso perpendicular desvia sem frear.`,
      }),
      exm(r`Pessoa de $70$ kg pula de $1{,}25$ m e dobra os joelhos, parando em $0{,}2$ s ($g=10$). Força média nas pernas?`, r`$v=\sqrt{2gh}=5$ m/s. Some o peso.`, [r`$\Delta p=70\cdot5=350$ kg·m/s.`, r`$(F-700)\cdot0{,}2=350\Rightarrow F=1750+700=2450$ N.`], r`$2450$ N`, {
        takeaway: r`Chão empurrando: $F=mg+\frac{\Delta p}{\Delta t}$.`,
      }),
      exm(r`Se ela não dobrar os joelhos e parar em $0{,}01$ s?`, r`Mesmo $\Delta p$, tempo $20$ vezes menor.`, [r`$F=\frac{350}{0{,}01}+700=35\,000+700=35\,700$ N.`, r`Mais de $50$ vezes o peso: pode quebrar ossos.`], r`$35{,}7$ kN (perigoso)`, {
        takeaway: r`Dividir o tempo por $20$ multiplica a força por $\approx20$.`,
      }),
    ],
    [
      exm(r`Areia cai a $0{,}5$ kg/s numa esteira que anda a $2$ m/s. Força para manter a esteira com velocidade constante?`, r`A cada segundo, $0{,}5$ kg de areia precisa ganhar $2$ m/s.`, [r`$F=\frac{dp}{dt}=\dot mv=0{,}5\cdot2=1$ N.`], r`$1$ N`, {
        understand: r`A esteira não acelera, mas a areia que cai precisa ser acelerada até a velocidade dela: isso exige força.`,
        takeaway: r`Massa variável: $F=\dot m\,v$.`,
      }),
      exm(r`Potência dessa força e taxa de aumento da energia cinética da areia. Por que diferem?`, r`$P=Fv$; $\frac{dK}{dt}=\frac12\dot mv^2$.`, [r`$P=Fv=1\cdot2=2$ W.`, r`$\frac{dK}{dt}=\frac12\cdot0{,}5\cdot4=1$ W.`, r`A diferença ($1$ W) é dissipada pelo atrito enquanto a areia escorrega até pegar a velocidade da esteira.`], r`$2$ W contra $1$ W; metade vira calor`, {
        takeaway: r`Momento se conserva sempre; energia mecânica, nem sempre.`,
      }),
      exm(r`Corrente de massa $\lambda$ por metro é solta com a ponta tocando uma balança. Mostre que, quando um comprimento $y$ já caiu, a balança marca $3\lambda yg$.`, r`Peso do que está na balança $+$ taxa de momento que chega.`, [r`Peso da parte já caída: $\lambda yg$.`, r`Elos chegando com $v^2=2gy$, a uma taxa $\lambda v$ kg/s, sendo parados: $\frac{dp}{dt}=\lambda v\cdot v=2\lambda gy$.`, r`Total: $3\lambda gy$.`], r`$3\lambda gy$`, {
        takeaway: r`Balança $=$ peso apoiado $+$ força para parar o que chega.`,
      }),
      exm(r`Foguete lança gás a $u=2000$ m/s em relação a ele a $10$ kg/s. Empuxo?`, r`$F=u\dot m$.`, [r`$F=2000\cdot10=20\,000$ N.`], r`$20$ kN`, {
        takeaway: r`Empuxo $=$ velocidade de exaustão $\times$ vazão.`,
      }),
      exm(r`Equação do foguete: velocidade final ao queimar de $m_0$ até $m_f$, sem gravidade.`, r`$m\,dv=-u\,dm$.`, [r`Expelindo $|dm|$ com velocidade $u$ para trás, o foguete ganha $dv$: $m\,dv=-u\,dm$.`, r`$\int dv=-u\int_{m_0}^{m_f}\frac{dm}{m}\Rightarrow\Delta v=u\ln\frac{m_0}{m_f}$.`], r`$\Delta v=u\ln(m_0/m_f)$`, {
        takeaway: r`Foguete: o ganho de velocidade cresce só com o **logaritmo** da razão de massas.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1ConservacaoMomento: Lesson = {
  slug: "conservacao-do-momento-linear",
  title: "Conservação do Momento Linear",
  summary: "Sistemas isolados, explosões, recuo e problemas de pessoas em barcos.",
  goals: [
    "Reconhecer quando o momento total se conserva",
    "Resolver explosões e recuos",
    "Usar a conservação em cada direção separadamente",
  ],
  sections: [
    {
      id: "porque",
      title: "Por que o momento total se conserva",
      blocks: [
        {
          type: "text",
          text: r`Imagine dois patinadores parados no gelo que se empurram. Pela 3ª lei de Newton, a força que o patinador A faz em B é exatamente igual em módulo e oposta em sentido à força que B faz em A ($\vec F_{AB} = -\vec F_{BA}$) — e ambas atuam durante exatamente o **mesmo tempo** $\Delta t$. Logo, os impulsos $\vec J_A$ e $\vec J_B$ são iguais e opostos, fazendo as variações de momento se anularem no total.`,
        },
        {
          type: "intuition",
          title: "Forças internas só trocam momento de mão",
          text: r`Tudo o que acontece **dentro** do sistema (empurrões, molas comprimidas entre blocos, explosões) apenas transfere momento de uma parte para outra: o que um corpo ganha para a frente, o outro ganha para trás. Só uma força vinda de **fora** (externa) consegue alterar o momento total do conjunto.`,
        },
        {
          type: "formula",
          title: "Conservação do Momento Linear",
          text: r`$$\sum\vec F_{\text{ext}} = \vec 0 \implies \vec P = \sum_i m_i\vec v_i = \text{constante} \quad (\vec P_{\text{antes}} = \vec P_{\text{depois}})$$ O segredo está em escolher o **sistema** de modo que as forças principais da interação fiquem internas.`,
        },
        {
          type: "checkpoint",
          question: r`Dois patinadores de $50\text{ kg}$ e $75\text{ kg}$, inicialmente parados no gelo sem atrito, se empurram. Se o de $50\text{ kg}$ sai a $3\text{ m/s}$ para a direita, qual será a velocidade do outro?`,
          options: [
            {
              label: r`$2\text{ m/s}$ para a esquerda`,
              correct: true,
              feedback: r`Isso! Como começaram parados, $P_{\text{antes}} = 0$. Depois, $50\cdot 3 + 75\,v = 0 \implies v = -2\text{ m/s}$ (para a esquerda).`,
            },
            {
              label: r`$3\text{ m/s}$ para a esquerda`,
              feedback: r`As forças são iguais, mas as massas são diferentes! Quem tem $1{,}5\times$ mais massa sai $1{,}5\times$ mais devagar para manter $m_1v_1 = m_2v_2$.`,
            },
            {
              label: r`$4{,}5\text{ m/s}$ para a esquerda`,
              feedback: r`Inverteu a razão: o corpo **mais pesado** recua mais devagar que o mais leve, não mais rápido.`,
            },
          ],
        },
      ],
    },
    {
      id: "quando",
      title: "Quando posso usar, direções independentes e explosões",
      blocks: [
        {
          type: "text",
          text: r`Na vida real quase nunca existe um sistema perfeitamente isolado de tudo. Mesmo assim, a conservação do momento funciona em três situações muito comuns:`,
        },
        {
          type: "list",
          items: [
            r`**Resultante externa nula:** se todas as forças de fora somam zero (como peso e normal num plano horizontal liso), o vetor $\vec P$ inteiro se conserva.`,
            r`**Só uma direção livre:** se há forças externas na vertical (peso e normal), mas **nenhuma na horizontal**, conserva-se apenas $P_x$. Exemplo clássico: chuva ou um tijolo caindo verticalmente dentro de um carrinho em movimento.`,
            r`**Choques e explosões muito rápidos:** peso e atrito existem, mas no instante minúsculo $\Delta t \to 0$ da explosão ou colisão, o impulso dessas forças externas finitas é desprezível perto das forças gigantescas do evento.`,
          ],
        },
        {
          type: "compare",
          title: "Momento linear vs. Energia cinética em explosões",
          left: {
            label: "Momento total (conserva)",
            tone: "good",
            items: [
              r`Numa bomba parada que explode, $\vec P = \vec 0$ antes e $\vec P = \vec 0$ depois.`,
              r`Cada pedaço que voa para um lado é compensado pelos outros para o lado oposto.`,
            ],
          },
          right: {
            label: "Energia cinética (NÃO conserva)",
            tone: "bad",
            items: [
              r`Antes da explosão, $K = 0$; depois, todos os fragmentos têm $K > 0$!`,
              r`A energia extra veio da energia química da pólvora/combustível — nunca iguale $K_i = K_f$ em explosões.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Passo a passo para problemas de explosão, recuo e engate",
          steps: [
            r`**Defina o sistema** incluindo todos os corpos que se empurram ou se juntam.`,
            r`**Verifique os eixos:** em qual direção $\sum F_{\text{ext}} = 0$? Conserve o momento separadamente em $x$ e em $y$ onde for válido.`,
            r`**Escreva $\vec P_{\text{antes}} = \vec P_{\text{depois}}$ com sinais:** lembre que, se tudo começa parado, $\vec P_{\text{antes}} = \vec 0$, então os momentos finais devem se cancelar.`,
            r`**Isole a incógnita** e interprete o sinal negativo como sentido oposto ao eixo positivo.`,
          ],
        },
        {
          type: "warning",
          text: r`**Explosão em movimento:** se o objeto já estava andando antes de explodir, o momento total depois **não é zero** — é igual ao momento $\vec P_{\text{antes}}$ que ele já carregava!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Recuo de um canhão",
          open: true,
          statement: r`Um canhão de $500\text{ kg}$, inicialmente em repouso sobre trilhos lisos horizontais, dispara horizontalmente um projétil de $5\text{ kg}$ a $300\text{ m/s}$. Qual é a velocidade de recuo do canhão?`,
          understand: r`Durante o disparo, os gases da explosão exercem forças internas enormes entre o canhão e o projétil. Como não há atrito nos trilhos, $\sum F_{\text{ext},x} = 0$ e $P_x$ se conserva.`,
          steps: [
            r`**Defina o sistema e o eixo:** sistema = canhão $+$ projétil; sentido positivo = sentido do tiro.`,
            r`**Momento antes do tiro:** ambos estão parados, logo $P_i = 0$.`,
            r`**Momento depois do tiro:** $$P_f = m_{\text{proj}}\,v_{\text{proj}} + M_{\text{canhão}}\,V = 5\cdot 300 + 500\,V.$$`,
            r`**Iguale $P_i = P_f$ e resolva:** $$0 = 1500 + 500\,V \implies V = -\frac{1500}{500} = -3\text{ m/s}.$$`,
          ],
          answer: r`$V = -3\text{ m/s}$ (o canhão recua a $3\text{ m/s}$ no sentido oposto ao tiro)`,
          takeaway: r`Partindo do repouso, os módulos dos momentos são iguais ($m_1v_1 = m_2v_2$): o corpo mais leve sai muito mais rápido.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Explosão em 2D durante o movimento",
          open: true,
          statement: r`Um bloco de $3\text{ kg}$ desliza a $10\text{ m/s}$ no sentido $+x$ sobre gelo sem atrito e explode em dois pedaços: um de $1\text{ kg}$ sai a $12\text{ m/s}$ no sentido $+y$. Qual é o vetor velocidade do pedaço de $2\text{ kg}$?`,
          understand: r`Mesmo que a trajetória mude para duas dimensões após a explosão, nenhuma força externa horizontal age. Portanto, conservamos $P_x$ e $P_y$ de forma independente.`,
          steps: [
            r`**Calcule o momento inicial por componentes:** antes da explosão, o bloco inteiro anda só em $+x$, logo $P_{x,i} = 3\cdot 10 = 30\text{ kg}\cdot\text{m/s}$ e $P_{y,i} = 0$.`,
            r`**Conserve $P_x$:** o pedaço de $1\text{ kg}$ foi só em $+y$ ($v_{1x} = 0$), então todo o momento em $x$ fica com o de $2\text{ kg}$: $$30 = 1\cdot 0 + 2\,v_{2x} \implies v_{2x} = 15\text{ m/s}.$$`,
            r`**Conserve $P_y$:** como não havia momento em $y$ antes, os dois pedaços precisam se cancelar em $y$: $$0 = 1\cdot 12 + 2\,v_{2y} \implies v_{2y} = -6\text{ m/s}.$$`,
          ],
          answer: r`$\vec v_2 = 15\hat i - 6\hat j\text{ m/s}$ (módulo $\sqrt{15^2 + (-6)^2} = \sqrt{261} \approx 16{,}2\text{ m/s}$)`,
          pitfalls: [
            r`Esquecer de carregar $P_{x,i} = 30$ depois da explosão e igualar tudo a zero.`,
          ],
          takeaway: r`Em explosões 2D, quebre o vetor momento em $P_x$ e $P_y$: você ganha duas equações simples de 1º grau.`,
        },
        {
          type: "checkpoint",
          question: r`Um carrinho de $4\text{ kg}$ anda a $6\text{ m/s}$ numa pista horizontal sem atrito quando um tijolo de $2\text{ kg}$ cai verticalmente sobre ele e fica preso. O que acontece com a velocidade horizontal do carrinho?`,
          options: [
            {
              label: r`Continua $6\text{ m/s}$, porque o tijolo caiu de cima e não empurrou na horizontal`,
              feedback: r`Cuidado! Para o tijolo passar de $v_x = 0$ para a velocidade do carrinho, o atrito interno entre eles freia o carrinho. A massa em movimento aumentou, mantendo $P_x$ constante.`,
            },
            {
              label: r`Cai para $4\text{ m/s}$, porque $P_x$ se conserva com massa total $6\text{ kg}$`,
              correct: true,
              feedback: r`Exato! Na horizontal não há força externa, então $P_x = 4\cdot 6 = 24\text{ kg}\cdot\text{m/s}$ se conserva: $6\,V = 24 \implies V = 4\text{ m/s}$.`,
            },
            {
              label: r`Não dá para saber, porque o peso do tijolo é força externa`,
              feedback: r`O peso age na **vertical** ($y$). Ele altera $P_y$ (que é absorvido pela normal da pista), mas não muda o momento horizontal $P_x$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Patinadores de $50$ e $70$ kg parados se empurram; o de $50$ sai a $1{,}4$ m/s. Velocidade do outro?`, r`Começam parados: momentos finais opostos.`, [r`$0=50\cdot1{,}4+70v\Rightarrow v=-1$ m/s.`], r`$1$ m/s no sentido oposto`, {
        takeaway: r`Partindo do repouso: $m_1v_1=m_2v_2$ em módulo.`,
      }),
      exm(r`Rifle de $4$ kg dispara bala de $10$ g a $800$ m/s. Recuo?`, r`$4V=0{,}01\cdot800$.`, [r`Momento da bala: $0{,}01\cdot800=8$ kg·m/s.`, r`Rifle: $4V=8\Rightarrow V=2$ m/s para trás.`], r`$2$ m/s`, {
        pitfalls: [r`Usar $10$ em vez de $0{,}01$ kg.`],
        takeaway: r`Recuo: mesmo momento da bala, em sentido oposto.`,
      }),
      exm(r`O momento de um sistema se conserva se houver forças internas?`, r`Forças internas vêm em pares de ação e reação.`, [r`Os pares têm soma zero, então não mudam o momento total.`, r`O que importa é a resultante **externa** ser nula.`], r`Sim`, {
        takeaway: r`Forças internas trocam momento entre as partes, mas não mudam o total.`,
      }),
      exm(r`Bomba parada explode em dois pedaços iguais. Se um sai a $10$ m/s para leste, e o outro?`, r`$\vec P=0$ antes e depois.`, [r`$m\cdot10+m\cdot v=0\Rightarrow v=-10$ m/s.`], r`$10$ m/s para oeste`, {
        takeaway: r`Massas iguais partindo do repouso: velocidades iguais e opostas.`,
      }),
      exm(r`Carrinho de $2$ kg a $3$ m/s recebe por cima um tijolo de $1$ kg (caindo vertical). Nova velocidade?`, r`Na horizontal não há força externa: conserve só $P_x$.`, [r`Antes: $P_x=2\cdot3=6$ (o tijolo não tem velocidade horizontal).`, r`Depois: $3v=6\Rightarrow v=2$ m/s.`], r`$2$ m/s`, {
        pitfalls: [r`Achar que a velocidade não muda porque "o tijolo caiu de cima".`],
        takeaway: r`Conserve o momento na direção em que não há força externa.`,
      }),
    ],
    [
      exm(r`Pessoa de $60$ kg pula a $3$ m/s de um barco parado de $120$ kg. Velocidade do barco?`, r`$0=60\cdot3-120V$.`, [r`$120V=180\Rightarrow V=1{,}5$ m/s, para o lado oposto ao pulo.`], r`$1{,}5$ m/s no sentido oposto`, {
        takeaway: r`É por isso que é difícil pular de um barco pequeno.`,
      }),
      exm(r`Projétil a $20$ m/s explode em dois pedaços iguais; um fica parado. Velocidade do outro?`, r`$m\cdot20=\frac m2\cdot0+\frac m2v$.`, [r`Antes: $P=20m$. Depois: $\frac m2v$.`, r`$v=40$ m/s.`], r`$40$ m/s`, {
        takeaway: r`Explosão em movimento: o momento total é o de antes, não zero.`,
      }),
      exm(r`Corpo parado de $3$ kg explode em três de $1$ kg: um a $3\hat i$, outro a $4\hat j$ m/s. O terceiro?`, r`Os três momentos somam zero.`, [r`$1\cdot3\hat i+1\cdot4\hat j+1\cdot\vec v=\vec 0$.`, r`$\vec v=-3\hat i-4\hat j$, módulo $5$ m/s.`], r`$-3\hat i-4\hat j$ m/s ($5$ m/s)`, {
        takeaway: r`Explosão em 2D: conserve cada componente.`,
      }),
      exm(r`Vagão de $10$ t a $2$ m/s engata num de $5$ t parado. Velocidade do conjunto?`, r`Saem juntos: $m_1v_1=(m_1+m_2)V$.`, [r`$10\cdot2=15V\Rightarrow V\approx1{,}33$ m/s.`, r`(Toneladas nos dois lados: não precisa converter.)`], r`$\approx1{,}33$ m/s`, {
        takeaway: r`Engate: a massa aumenta, a velocidade cai na mesma proporção.`,
      }),
      exm(r`Astronauta de $80$ kg parado joga uma chave de $0{,}5$ kg a $8$ m/s. Velocidade dele?`, r`$80V=0{,}5\cdot8$.`, [r`$80V=4\Rightarrow V=0{,}05$ m/s, no sentido oposto.`], r`$0{,}05$ m/s no sentido oposto`, {
        takeaway: r`No espaço, jogar algo é a única forma de se mover.`,
      }),
    ],
    [
      exm(r`Pessoa de $60$ kg anda $4$ m num barco de $140$ kg (sem atrito com a água). Quanto o barco anda?`, r`O centro de massa do sistema não se move.`, [r`Pessoa anda $4-d$ em relação à margem; barco anda $d$ para trás.`, r`CM fixo: $60(4-d)=140d\Rightarrow240=200d\Rightarrow d=1{,}2$ m.`], r`$1{,}2$ m no sentido oposto`, {
        understand: r`Os $4$ m são em relação ao **barco**. Em relação à margem, a pessoa anda menos, porque o barco foge para trás.`,
        pitfalls: [r`Usar $60\cdot4=140d$, com os $4$ m como se fossem em relação à margem.`],
        takeaway: r`Sistema isolado parado: o CM não sai do lugar.`,
      }),
      exm(r`Granada a $10$ m/s para leste explode em dois pedaços de mesma massa; um vai para o norte a $10$ m/s. E o outro?`, r`$2m\cdot10\hat i=m\cdot10\hat j+m\vec v$.`, [r`$\vec v=20\hat i-10\hat j$ m/s.`, r`Módulo: $\sqrt{500}\approx22{,}4$ m/s. Ângulo: $\arctan\frac{10}{20}\approx26{,}6°$ ao sul do leste.`], r`$\approx22{,}4$ m/s, $26{,}6°$ ao sul do leste`, {
        takeaway: r`Isole o vetor desconhecido e calcule módulo e direção.`,
      }),
      exm(r`Projétil lançado a $20$ m/s a $45°$ explode no topo em dois pedaços iguais; um cai na vertical. Onde cai o outro? ($g=10$)`, r`No topo, só há $v_x$. Um pedaço para na horizontal: o outro dobra $v_x$.`, [r`Sem explodir, o alcance seria $\frac{v_0^2}{g}=40$ m, com o topo em $x=20$ m.`, r`No topo, $v_x\approx14{,}1$ m/s. Um pedaço fica com $v_x=0$; o outro, com $2\cdot14{,}1$ (conservação de $P_x$).`, r`A queda leva o mesmo tempo da subida, em que o projétil andou $20$ m; com o dobro de $v_x$, ele anda $40$ m: cai em $20+40=60$ m.`], r`A $60$ m do lançamento`, {
        takeaway: r`Outro jeito: o CM cai em $40$ m; um pedaço em $20$, o outro em $60$.`,
      }),
      exm(r`Bala de $20$ g atravessa um bloco de $1$ kg parado: entra a $500$ e sai a $300$ m/s. Velocidade do bloco?`, r`$0{,}02\cdot500=0{,}02\cdot300+1\cdot V$.`, [r`$10=6+V\Rightarrow V=4$ m/s.`], r`$4$ m/s`, {
        takeaway: r`O momento que a bala perde vai para o bloco.`,
      }),
      exm(r`Carrinho de $10$ kg a $2$ m/s; uma pessoa de $50$ kg pula nele correndo a $4$ m/s no mesmo sentido. Velocidade final?`, r`$10\cdot2+50\cdot4=60v$.`, [r`$20+200=220=60v\Rightarrow v\approx3{,}67$ m/s.`], r`$\approx3{,}67$ m/s`, {
        takeaway: r`Corpos que ficam juntos: momento total $\div$ massa total.`,
      }),
    ],
    [
      exm(r`Núcleo parado ($m$) decai em partícula alfa ($4$ u) e núcleo filho ($222$ u). Que fração da energia cinética fica com a alfa?`, r`Momentos iguais: $K=\frac{p^2}{2m}\propto\frac1m$.`, [r`Mesmo $p$ para os dois: $K_\alpha:K_{filho}=222:4$.`, r`$\frac{K_\alpha}{K_{total}}=\frac{222}{226}\approx98\%$.`], r`$\approx98\%$`, {
        takeaway: r`Mesmo momento: o mais leve leva quase toda a energia.`,
      }),
      exm(r`Duas pessoas de $m$ num carrinho de $M$ sem atrito pulam para trás com velocidade $u$ relativa ao carrinho: juntas ou uma de cada vez. Qual deixa o carrinho mais rápido?`, r`Faça os dois casos com cuidado com a velocidade relativa.`, [r`Juntas: $V=\frac{2mu}{M+2m}$.`, r`Uma de cada vez: a primeira dá $\frac{mu}{M+2m}$; a segunda, empurrando uma massa menor, dá $\frac{mu}{M+m}$. Soma maior.`], r`Uma de cada vez`, {
        takeaway: r`É por isso que foguetes têm estágios.`,
      }),
      exm(r`Bloco de $M$ numa mesa lisa com rampa curva; um bloquinho $m$ sobe a rampa a $v_0$. Altura máxima (sem atrito)?`, r`No topo, os dois têm a mesma velocidade horizontal; use $P_x$ e energia.`, [r`$P_x$: $mv_0=(M+m)V\Rightarrow V=\frac{mv_0}{M+m}$.`, r`Energia: $\frac12mv_0^2=\frac12(M+m)V^2+mgh$.`, r`$h=\frac{v_0^2}{2g}\frac{M}{M+m}$.`], r`$h=\frac{v_0^2}{2g}\frac{M}{M+m}$`, {
        takeaway: r`Rampa que pode se mover: parte da energia fica no movimento do conjunto.`,
      }),
      exm(r`Corpo de $5$ kg a $8\hat i$ m/s explode em dois: $2$ kg com $10\hat j$ m/s. Velocidade do outro?`, r`$40\hat i=20\hat j+3\vec v$.`, [r`$\vec P=5\cdot8\hat i=40\hat i$.`, r`$3\vec v=40\hat i-20\hat j\Rightarrow\vec v\approx13{,}3\hat i-6{,}67\hat j$ m/s.`], r`$13{,}3\hat i-6{,}67\hat j$ m/s`, {
        takeaway: r`O momento total antes da explosão continua depois.`,
      }),
      exm(r`Um homem num carrinho sem atrito joga bolas para trás continuamente. O carrinho acelera para a frente mesmo sem nada empurrar de fora. Por quê?`, r`Sistema homem $+$ carrinho $+$ bolas.`, [r`O momento total do sistema se conserva.`, r`Cada bola leva momento para trás; o carrinho ganha a mesma quantidade para a frente.`], r`Como um foguete: momento total constante`, {
        takeaway: r`Foguete: joga massa para trás para ir para a frente.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Colisoes: Lesson = {
  slug: "colisoes",
  title: "Colisões",
  summary: "Colisões elásticas e inelásticas, coeficiente de restituição, pêndulo balístico e colisões em 2D.",
  goals: [
    "Classificar colisões pela energia",
    "Resolver colisões elásticas e totalmente inelásticas em 1D",
    "Usar o coeficiente de restituição",
    "Resolver colisões em duas dimensões",
  ],
  sections: [
    {
      id: "regra",
      title: "A regra de ouro: momento sempre, energia às vezes",
      blocks: [
        {
          type: "text",
          text: r`Numa colisão, os corpos interagem durante um intervalo minúsculo com forças internas gigantescas — muito maiores que o peso ou o atrito. Por isso, **em toda colisão entre corpos livres, o momento total se conserva**. Já a energia cinética nem sempre fica intacta: dependendo do material, parte dela pode se transformar em calor, som e deformação permanente.`,
        },
        {
          type: "intuition",
          title: "Por que o momento nunca \"vaza\" como calor?",
          text: r`A energia pode se esconder na vibração microscópica dos átomos (calor) ou amassando a lataria do carro. O momento linear, porém, não tem forma térmica: as forças de contato entre os dois corpos vêm em pares de ação e reação, então todo momento que sai de um entra exatamente no outro.`,
        },
        {
          type: "compare",
          title: "Classificação das colisões",
          left: {
            label: "Elástica (e = 1)",
            tone: "good",
            items: [
              r`Conserva o **momento total** $\vec P$ **e** a **energia cinética** $K$.`,
              r`Os corpos "quicam" sem deformação permanente (bolas de bilhar, átomos).`,
            ],
          },
          right: {
            label: "Inelástica (0 ≤ e < 1)",
            tone: "neutral",
            items: [
              r`Conserva o **momento total** $\vec P$, mas **perde energia cinética** ($K_f < K_i$).`,
              r`Caso extremo — **totalmente inelástica** ($e = 0$): os corpos saem **grudados**, perdendo o máximo possível de energia.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "se dois carros batem, amassam e saem grudados perdendo metade da energia, o momento não diminui?" **Não!** O momento linear é o mesmo logo antes e logo depois do choque. Só a energia cinética diminuiu.`,
        },
        {
          type: "checkpoint",
          question: r`Dois vagões se chocam numa linha sem atrito e seguem engatados juntos. O que se conserva durante a colisão?`,
          options: [
            {
              label: r`Apenas o momento linear total`,
              correct: true,
              feedback: r`Certo! Como saíram grudados, é uma colisão totalmente inelástica: o momento se conserva, mas parte da energia cinética vira calor, som e deformação no engate.`,
            },
            {
              label: r`O momento linear total e a energia cinética total`,
              feedback: r`Se saíram grudados, houve perda máxima de energia cinética relativa. Só colisões elásticas conservam $K$.`,
            },
            {
              label: r`Nenhum dos dois, pois o engate envolve força interna`,
              feedback: r`Forças internas nunca alteram o momento total! Elas só trocam momento entre os vagões.`,
            },
          ],
        },
      ],
    },
    {
      id: "um",
      title: "Colisões em uma dimensão e coeficiente de restituição",
      blocks: [
        {
          type: "text",
          text: r`Em colisões unidimensionais (frontais), temos dois casos principais: quando os corpos grudam (uma equação resolve) e quando ricocheteiam (precisamos de uma segunda equação, além do momento).`,
        },
        {
          type: "formula",
          title: "Colisão totalmente inelástica (grudam)",
          text: r`$$m_1v_{1i} + m_2v_{2i} = (m_1 + m_2)V$$ onde $V$ é a velocidade comum do conjunto após o choque. Lembre-se de usar sinais para $v_{1i}$ e $v_{2i}$!`,
        },
        {
          type: "formula",
          title: "Coeficiente de restituição",
          text: r`$$e = \frac{v_{2f} - v_{1f}}{v_{1i} - v_{2i}} = \frac{\text{velocidade de afastamento}}{\text{velocidade de aproximação}}$$ Vale $e = 1$ na colisão **elástica**, $e = 0$ quando **grudam**, e $0 < e < 1$ nas inelásticas intermediárias.`,
        },
        {
          type: "intuition",
          title: "O atalho que evita contas quadráticas nas elásticas",
          text: r`Em vez de escrever $\frac{1}{2}m_1v_{1i}^2 + \frac{1}{2}m_2v_{2i}^2 = \frac{1}{2}m_1v_{1f}^2 + \frac{1}{2}m_2v_{2f}^2$ (que dá equação do 2º grau horrível), use $e = 1$: $$v_{2f} - v_{1f} = v_{1i} - v_{2i}$$ Isso diz que, num choque elástico, **a velocidade relativa apenas inverte de sentido**. Junto com o momento, vira um sistema linear de duas equações fácil de resolver!`,
        },
        {
          type: "formula",
          title: "Fórmulas prontas: elástica 1D com alvo parado (v₂ᵢ = 0)",
          text: r`$$v_{1f} = \frac{m_1 - m_2}{m_1 + m_2}\,v_{1i}, \qquad v_{2f} = \frac{2m_1}{m_1 + m_2}\,v_{1i}$$`,
        },
        {
          type: "list",
          items: [
            r`**Massas iguais ($m_1 = m_2$):** os corpos **trocam de velocidade** ($v_{1f} = 0$ e $v_{2f} = v_{1i}$).`,
            r`**Projétil leve em alvo muito pesado ($m_1 \ll m_2$):** o leve volta quase com a mesma rapidez ($v_{1f} \approx -v_{1i}$) e o pesado mal sai do lugar (bola na parede).`,
            r`**Projétil pesado em alvo muito leve ($m_1 \gg m_2$):** o pesado quase não sente ($v_{1f} \approx v_{1i}$) e o leve dispara a quase **o dobro** da velocidade ($v_{2f} \approx 2v_{1i}$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Colisão elástica com os dois corpos em movimento",
          open: true,
          statement: r`Um bloco de $2\text{ kg}$ a $+6\text{ m/s}$ colide elasticamente de frente com outro bloco de $4\text{ kg}$ que vem em sentido oposto a $-3\text{ m/s}$. Quais são as velocidades após o choque?`,
          understand: r`Como o alvo não está parado, não podemos aplicar direto a fórmula de alvo em repouso. O jeito mais rápido e seguro é montar o sistema linear com conservação do momento e $e = 1$.`,
          steps: [
            r`**Equação do momento linear:** $$m_1v_{1i} + m_2v_{2i} = m_1v_{1f} + m_2v_{2f} \implies 2\cdot 6 + 4\cdot(-3) = 2v_{1f} + 4v_{2f}.$$ Como $12 - 12 = 0$, temos $2v_{1f} + 4v_{2f} = 0 \implies v_{1f} = -2v_{2f}$.`,
            r`**Equação da restituição ($e = 1$):** $$v_{2f} - v_{1f} = v_{1i} - v_{2i} = 6 - (-3) = 9.$$`,
            r`**Resolva o sistema substituindo $v_{1f} = -2v_{2f}$:** $$v_{2f} - (-2v_{2f}) = 9 \implies 3v_{2f} = 9 \implies v_{2f} = +3\text{ m/s}.$$`,
            r`**Ache $v_{1f}$:** $v_{1f} = -2\cdot 3 = -6\text{ m/s}$. Confira: momento final $= 2(-6) + 4(3) = 0$ ✓ e afastamento $= 3 - (-6) = 9$ ✓.`,
          ],
          answer: r`$v_{1f} = -6\text{ m/s}$ e $v_{2f} = +3\text{ m/s}$ (cada um volta exatamente com a rapidez que veio)`,
          takeaway: r`Para qualquer colisão elástica 1D, momento $+$ ($v_{2f} - v_{1f} = v_{1i} - v_{2i}$) resolve em três linhas sem equações quadráticas.`,
        },
        {
          type: "checkpoint",
          question: r`Uma bola de $1\text{ kg}$ a $8\text{ m/s}$ atinge elasticamente de frente outra de $3\text{ kg}$ que está parada. Após o choque, o que acontece com a bola de $1\text{ kg}$?`,
          options: [
            {
              label: r`Ela segue para a frente mais devagar`,
              feedback: r`Isso só aconteceria se o projétil fosse mais pesado que o alvo ($m_1 > m_2$). Como $m_1 < m_2$, o numerador $m_1 - m_2$ fica negativo!`,
            },
            {
              label: r`Ela para totalmente`,
              feedback: r`Ela só pararia se as massas fossem iguais ($m_1 = m_2$).`,
            },
            {
              label: r`Ela volta no sentido oposto a $4\text{ m/s}$`,
              correct: true,
              feedback: r`Correto! $v_{1f} = \frac{1 - 3}{1 + 3}\cdot 8 = -\frac{2}{4}\cdot 8 = -4\text{ m/s}$ (bate num alvo mais pesado e ricocheteia para trás).`,
            },
          ],
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Pêndulo balístico e colisões em 2D",
      blocks: [
        {
          type: "text",
          text: r`Muitos problemas de prova juntam uma colisão com outro movimento logo depois — o campeão de aparições é o **pêndulo balístico**, usado para medir a velocidade de uma bala.`,
        },
        {
          type: "recipe",
          title: "Como resolver o pêndulo balístico em duas etapas separadas",
          steps: [
            r`**Etapa 1 — O impacto (bala se aloja no bloco):** use **somente conservação do momento** ($mv = (m+M)V$). Aqui a bala rasga a madeira e quase toda a energia vira calor — **não** use energia aqui!`,
            r`**Etapa 2 — A subida do conjunto:** depois que já estão juntos com velocidade $V$, o fio e o peso atuam externamente (o momento não se conserva mais), mas não há dissipação — use **conservação da energia mecânica** ($\frac{1}{2}(m+M)V^2 = (m+M)gh$).`,
          ],
        },
        {
          type: "warning",
          text: r`**Erro mortal no pêndulo balístico:** igualar $\frac{1}{2}mv^2$ direto a $(m+M)gh$. Isso ignora que mais de $95\%$ da energia cinética da bala virou calor dentro do bloco durante o choque inelástico!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Pêndulo balístico passo a passo",
          open: true,
          statement: r`Uma bala de $10\text{ g}$ atinge horizontalmente um bloco de madeira de $2\text{ kg}$ suspenso por fios e fica alojada nele. O conjunto sobe $5\text{ cm}$ até parar momentaneamente ($g = 10\text{ m/s}^2$). Qual era a velocidade da bala?`,
          understand: r`Trabalhamos de trás para a frente: a altura final $h$ revela a velocidade $V$ logo após o impacto (via energia), e essa velocidade $V$ revela a velocidade inicial $v$ da bala (via momento).`,
          steps: [
            r`**Etapa 2 (subida por energia mecânica):** com $h = 0{,}05\text{ m}$, $$\frac{1}{2}(m+M)V^2 = (m+M)gh \implies V = \sqrt{2gh} = \sqrt{2\cdot 10\cdot 0{,}05} = 1\text{ m/s}.$$`,
            r`**Etapa 1 (choque por momento linear):** convertendo $10\text{ g} = 0{,}01\text{ kg}$, $$0{,}01\,v = (0{,}01 + 2)\cdot 1 \implies 0{,}01\,v = 2{,}01 \implies v = 201\text{ m/s}.$$`,
            r`**Confira quanta energia se perdeu:** antes havia $\frac{1}{2}(0{,}01)(201)^2 \approx 202\text{ J}$; depois do impacto sobrou apenas $\frac{1}{2}(2{,}01)(1)^2 \approx 1\text{ J}$. Quase $99{,}5\%$ virou calor e deformação.`,
          ],
          answer: r`$v = 201\text{ m/s}$`,
          pitfalls: [
            r`Esquecer de converter $10\text{ g}$ para $0{,}01\text{ kg}$, ou esquecer a massa $0{,}01\text{ kg}$ da bala na soma $m+M$.`,
          ],
          takeaway: r`Choque que gruda $+$ subida: **momento no choque**, **energia na subida**.`,
        },
        {
          type: "text",
          text: r`**Colisões em 2D (cruzamentos e sinuca):** quando os corpos não estão na mesma linha, basta escrever a conservação do momento em duas equações independentes: $P_{x,\text{antes}} = P_{x,\text{depois}}$ e $P_{y,\text{antes}} = P_{y,\text{depois}}$. Um resultado famoso da sinuca: numa colisão **elástica** em 2D entre **massas iguais** com uma delas inicialmente parada, as duas bolas sempre saem formando **$90°$ entre si** ($\theta_1 + \theta_2 = 90°$).`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Bolas iguais, choque elástico frontal, uma parada. O que acontece?`, r`Use as fórmulas com $m_1=m_2$.`, [r`$v_{1f}=\frac{m-m}{2m}v=0$ e $v_{2f}=\frac{2m}{2m}v=v$.`], r`A que vinha para e a outra sai com a velocidade dela`, {
        takeaway: r`Elástica com massas iguais: trocam de velocidade.`,
      }),
      exm(r`Carro de $1000$ kg a $10$ m/s bate num parado de $1000$ kg e saem juntos. Velocidade?`, r`Totalmente inelástica: $m_1v_1=(m_1+m_2)V$.`, [r`$1000\cdot10=2000V\Rightarrow V=5$ m/s.`], r`$5$ m/s`, {
        takeaway: r`Grudaram: momento total $\div$ massa total.`,
      }),
      exm(r`Energia perdida no choque anterior.`, r`Calcule $K$ antes e depois.`, [r`Antes: $\frac12\cdot1000\cdot100=50\,000$ J. Depois: $\frac12\cdot2000\cdot25=25\,000$ J.`, r`Perdeu $25\,000$ J: metade.`], r`$25$ kJ`, {
        takeaway: r`Momento conservado não significa energia conservada.`,
      }),
      exm(r`Bola cai e volta com metade da velocidade. Coeficiente de restituição?`, r`$e=\frac{\text{afastamento}}{\text{aproximação}}$ (o chão fica parado).`, [r`$e=\frac{v/2}{v}=0{,}5$.`], r`$e=0{,}5$`, {
        takeaway: r`Contra uma superfície fixa: $e=\frac{v_{\text{saída}}}{v_{chegada}}$.`,
      }),
      exm(r`Em que tipo de colisão a energia cinética se conserva?`, r`Definição.`, [r`Na elástica ($e=1$).`], r`Elástica`, {
        takeaway: r`Elástica: conserva $\vec P$ e $K$. Inelástica: só $\vec P$.`,
      }),
    ],
    [
      exm(r`$2$ kg a $6$ m/s bate elasticamente em $1$ kg parado. Velocidades finais?`, r`Fórmulas do alvo parado.`, [r`$v_1=\frac{2-1}{3}\cdot6=2$ m/s.`, r`$v_2=\frac{2\cdot2}{3}\cdot6=8$ m/s.`, r`Confira o momento: $12=2\cdot2+1\cdot8$. ✓`], r`$2$ m/s e $8$ m/s`, {
        takeaway: r`Sempre confira o momento no final.`,
      }),
      exm(r`$1$ kg a $6$ m/s bate elasticamente em $2$ kg parado.`, r`Agora o projétil é o mais leve.`, [r`$v_1=\frac{1-2}{3}\cdot6=-2$ m/s (volta).`, r`$v_2=\frac{2\cdot1}{3}\cdot6=4$ m/s.`], r`$-2$ m/s (volta) e $4$ m/s`, {
        takeaway: r`Projétil mais leve que o alvo: volta.`,
      }),
      exm(r`$3$ kg a $4$ m/s e $1$ kg a $-4$ m/s colidem e grudam. Velocidade?`, r`Use os sinais: um vem de cada lado.`, [r`$3\cdot4+1\cdot(-4)=4V\Rightarrow8=4V\Rightarrow V=2$ m/s.`], r`$2$ m/s`, {
        pitfalls: [r`Somar os momentos sem sinal: $12+4=16$.`],
        takeaway: r`Sentidos opostos: momentos com sinais opostos.`,
      }),
      exm(r`Bola solta de $1{,}8$ m quica até $0{,}8$ m. Coeficiente de restituição?`, r`$v=\sqrt{2gh}$, então $e=\sqrt{h_2/h_1}$.`, [r`$e=\frac{\sqrt{2gh_2}}{\sqrt{2gh_1}}=\sqrt{\frac{0{,}8}{1{,}8}}=\sqrt{0{,}444}\approx0{,}67$.`], r`$e\approx0{,}67$`, {
        pitfalls: [r`Fazer $\frac{0{,}8}{1{,}8}$ sem a raiz.`],
        takeaway: r`Quiques: $e=\sqrt{h_{depois}/h_{antes}}$.`,
      }),
      exm(r`Fração da energia perdida numa colisão totalmente inelástica com alvo parado de mesma massa.`, r`$V=v/2$; compare as energias.`, [r`Antes: $\frac12mv^2$. Depois: $\frac12(2m)\left(\frac v2\right)^2=\frac14mv^2$.`, r`Ficou metade: perdeu $50\%$.`], r`$50\%$`, {
        takeaway: r`Alvo parado, grudam: sobra a fração $\frac{m_1}{m_1+m_2}$ da energia.`,
      }),
    ],
    [
      exm(r`Choque com $e=0{,}5$: $2$ kg a $4$ m/s em $2$ kg parado. Velocidades finais?`, r`Momento e restituição: duas equações lineares.`, [r`Momento: $2\cdot4=2v_1+2v_2\Rightarrow v_1+v_2=4$.`, r`Restituição: $v_2-v_1=0{,}5\cdot(4-0)=2$.`, r`Somando: $2v_2=6\Rightarrow v_2=3$, $v_1=1$ m/s.`], r`$v_1=1$ e $v_2=3$ m/s`, {
        takeaway: r`Qualquer choque 1D: momento $+$ restituição $=$ sistema linear.`,
      }),
      exm(r`Bola de bilhar a $2$ m/s bate elasticamente (fora do centro) noutra igual parada; uma sai a $30°$. Ângulo e velocidade da outra?`, r`Massas iguais, elástica, alvo parado: saem a $90°$ entre si.`, [r`A outra sai a $90°-30°=60°$ do lado oposto.`, r`Os momentos formam um triângulo retângulo com hipotenusa $2$: $v_1=2\cos30°\approx1{,}73$ e $v_2=2\sin30°=1$ m/s.`], r`A outra sai a $60°$ do lado oposto, com $1$ m/s (a primeira com $1{,}73$ m/s)`, {
        takeaway: r`Sinuca: depois do choque, as bolas saem em ângulo reto.`,
      }),
      exm(r`Carro de $1500$ kg a $20$ m/s para leste bate num de $2500$ kg a $10$ m/s para norte; grudam. Velocidade final?`, r`Componente por componente.`, [r`$P_x=1500\cdot20=30\,000$; $P_y=2500\cdot10=25\,000$; $M=4000$ kg.`, r`$v=\frac{\sqrt{30\,000^2+25\,000^2}}{4000}\approx9{,}8$ m/s.`, r`Direção: $\arctan\frac{25}{30}\approx39{,}8°$ ao norte do leste.`], r`$\approx9{,}8$ m/s a $39{,}8°$ ao norte do leste`, {
        takeaway: r`Cruzamento: conserve $P_x$ e $P_y$ separados e junte no fim.`,
      }),
      exm(r`Nêutron (massa $1$) bate elasticamente de frente num núcleo de carbono parado (massa $12$). Fração de energia transferida?`, r`$\frac{K_2}{K_1}=\frac{4m_1m_2}{(m_1+m_2)^2}$.`, [r`Com $v_2=\frac{2m_1}{m_1+m_2}v$: $\frac{K_2}{K_1}=\frac{m_2}{m_1}\left(\frac{2m_1}{m_1+m_2}\right)^2=\frac{4m_1m_2}{(m_1+m_2)^2}$.`, r`$\frac{4\cdot12}{13^2}=\frac{48}{169}\approx28\%$.`], r`$\approx28\%$`, {
        takeaway: r`A transferência é máxima com massas iguais (por isso se usa água para frear nêutrons).`,
      }),
      exm(r`Bloco de $1$ kg a $5$ m/s bate em mola presa a um bloco de $4$ kg parado (mesa lisa). Compressão máxima com $k=400$ N/m?`, r`Na compressão máxima, os dois têm a mesma velocidade.`, [r`Momento: $1\cdot5=5V\Rightarrow V=1$ m/s.`, r`Energia: $\frac12\cdot1\cdot25=\frac12\cdot5\cdot1+\frac12kx^2\Rightarrow12{,}5-2{,}5=200x^2$.`, r`$x^2=0{,}05\Rightarrow x\approx0{,}22$ m.`], r`$x\approx0{,}22$ m`, {
        understand: r`Enquanto um é mais rápido que o outro, a mola continua comprimindo. A compressão é máxima quando a velocidade relativa zera.`,
        takeaway: r`Máxima compressão: velocidades iguais (como num choque que "gruda" por um instante).`,
      }),
    ],
    [
      exm(r`Mostre que, num choque elástico 1D, a velocidade relativa se inverte: $v_{2f}-v_{1f}=-(v_{2i}-v_{1i})$.`, r`Use momento e energia, fatorando $a^2-b^2$.`, [r`Momento: $m_1(v_{1i}-v_{1f})=m_2(v_{2f}-v_{2i})$.`, r`Energia: $m_1(v_{1i}-v_{1f})(v_{1i}+v_{1f})=m_2(v_{2f}-v_{2i})(v_{2f}+v_{2i})$.`, r`Dividindo: $v_{1i}+v_{1f}=v_{2i}+v_{2f}$, que se reorganiza no resultado.`], r`$v_{1i}+v_{1f}=v_{2i}+v_{2f}$, isto é, $e=1$`, {
        takeaway: r`Elástica 1D $\iff e=1$: troque a equação de energia por essa.`,
      }),
      exm(r`Bola de basquete ($M$) com bola de tênis ($m\ll M$) em cima, soltas de $h$. Até que altura a de tênis sobe (choques elásticos)?`, r`A de basquete quica e volta com $v$, encontrando a de tênis descendo com $v$.`, [r`As duas chegam ao chão com $v=\sqrt{2gh}$. A grande quica e sobe com $v$.`, r`No referencial da grande, a pequena chega a $2v$ e volta a $2v$. No chão: $2v+v=3v$.`, r`Altura $\propto v^2$: $9h$.`], r`$9h$`, {
        takeaway: r`Choque com algo muito pesado: vá ao referencial dele, onde a bola só "quica".`,
      }),
      exm(r`Dois corpos colidem e grudam. Mostre que a energia perdida é $\frac12\mu v_{rel}^2$, com $\mu=\frac{m_1m_2}{m_1+m_2}$.`, r`Separe a energia em parte do CM $+$ parte relativa.`, [r`$K=\frac12Mv_{CM}^2+\frac12\mu v_{rel}^2$.`, r`O momento conserva $v_{CM}$; ao grudar, $v_{rel}=0$.`, r`Perde-se exatamente $\frac12\mu v_{rel}^2$.`], r`$\Delta K=\frac12\mu v_{rel}^2$`, {
        takeaway: r`A energia do CM nunca pode ser perdida num choque isolado; só a relativa.`,
      }),
      exm(r`Pêndulo balístico com bala de $5$ g e bloco de $1$ kg num fio de $1$ m; o bloco sobe até $60°$ ($g=10$). Velocidade da bala?`, r`Altura: $h=L(1-\cos60°)=0{,}5$ m.`, [r`Subida: $V=\sqrt{2gh}=\sqrt{10}\approx3{,}16$ m/s.`, r`Choque: $0{,}005v=1{,}005\cdot3{,}16\Rightarrow v\approx636$ m/s.`], r`$\approx636$ m/s`, {
        takeaway: r`Ângulo do pêndulo vira altura: $h=L(1-\cos\theta)$.`,
      }),
      exm(r`Partícula de massa $m$ a $v$ bate elasticamente em outra de massa $M$ parada e sai a $90°$ da direção inicial. Que fração da energia ela perde?`, r`Conserve $p_x$, $p_y$ e a energia.`, [r`$x$: $Mv_2\cos\phi=mv$. $y$: $Mv_2\sin\phi=mv_1$. Energia: $mv^2=mv_1^2+Mv_2^2$.`, r`Somando os quadrados das duas primeiras: $M^2v_2^2=m^2(v^2+v_1^2)$. Na energia: $v_1^2=v^2\frac{M-m}{M+m}$.`, r`Perde a fração $1-\frac{M-m}{M+m}=\frac{2m}{M+m}$.`], r`Perde a fração $\frac{2m}{M+m}$ (exige $M>m$)`, {
        takeaway: r`Em 2D elástico: três equações (duas de momento e uma de energia).`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1CentroMassa: Lesson = {
  slug: "centro-de-massa",
  title: "Centro de Massa",
  summary: "Centro de massa de partículas e corpos contínuos, movimento do centro de massa.",
  goals: [
    "Calcular o centro de massa de sistemas discretos e contínuos",
    "Usar simetria e figuras compostas",
    "Aplicar a segunda lei ao centro de massa",
  ],
  sections: [
    {
      id: "posicao",
      title: "Onde fica o centro de massa",
      blocks: [
        {
          type: "text",
          text: r`Até aqui tratamos corpos como se fossem pontinhos sem tamanho. Mas e quando temos um bastão, uma placa com recorte ou várias massas juntas? O **centro de massa (CM)** é o ponto que representa a **posição média** de toda a massa do sistema — se o objeto fosse equilibrado na ponta de um dedo sob gravidade uniforme, seria exatamente ali.`,
        },
        {
          type: "intuition",
          title: "Pense numa gangorra",
          text: r`Duas massas iguais ficam equilibradas bem no meio. Se uma tiver o triplo da massa da outra, o ponto de equilíbrio fica três vezes mais perto da massa mais pesada. O CM é exatamente essa **média ponderada pelas massas**.`,
        },
        {
          type: "formula",
          title: "Centro de massa (discreto e contínuo)",
          text: r`$$\vec r_{\text{CM}} = \frac{\sum m_i\vec r_i}{\sum m_i}, \qquad \vec r_{\text{CM}} = \frac{1}{M}\int \vec r\,dm$$ Na prática, você calcula cada coordenada separadamente: $x_{\text{CM}} = \dfrac{\sum m_i x_i}{M}$, $y_{\text{CM}} = \dfrac{\sum m_i y_i}{M}$ e $z_{\text{CM}} = \dfrac{\sum m_i z_i}{M}$.`,
        },
        {
          type: "recipe",
          title: "Como achar o CM rápido (sem integrar à toa)",
          steps: [
            r`**Use a simetria primeiro:** em todo corpo homogêneo, o CM fica sobre qualquer eixo ou centro de simetria (no meio da barra, no centro do disco ou da esfera).`,
            r`**Figuras compostas:** divida em peças simples e substitua cada peça por uma partícula de mesma massa colocada no seu próprio CM.`,
            r`**Recortes e buracos:** pense na placa inteira **menos** o pedaço recortado, tratando o buraco como uma **"massa negativa"** colocada no CM do recorte.`,
            r`**Densidade variável ou contorno curvo:** integre $\int x\,dm / \int dm$ usando um elemento $dm$ que acompanhe a simetria (anéis, discos ou fatias).`,
          ],
        },
        {
          type: "warning",
          text: r`**O CM não precisa estar dentro do material!** Num anel, numa ferradura ou numa placa em formato de L, o centro de massa muitas vezes fica no espaço vazio.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Sistema de partículas no plano",
          open: true,
          statement: r`Três partículas estão no plano $xy$: $1\text{ kg}$ em $(0,0)$, $2\text{ kg}$ em $(3,0)$ e $3\text{ kg}$ em $(0,4)$ (coordenadas em metros). Onde fica o centro de massa do sistema?`,
          understand: r`Como são massas pontuais, basta calcular a média ponderada de $x$ e de $y$ usando a massa total $M = 1 + 2 + 3 = 6\text{ kg}$.`,
          steps: [
            r`**Calcule $x_{\text{CM}}$:** só a partícula de $2\text{ kg}$ tem $x \ne 0$: $$x_{\text{CM}} = \frac{1\cdot 0 + 2\cdot 3 + 3\cdot 0}{1 + 2 + 3} = \frac{6}{6} = 1\text{ m}.$$`,
            r`**Calcule $y_{\text{CM}}$:** só a partícula de $3\text{ kg}$ tem $y \ne 0$: $$y_{\text{CM}} = \frac{1\cdot 0 + 2\cdot 0 + 3\cdot 4}{6} = \frac{12}{6} = 2\text{ m}.$$`,
          ],
          answer: r`$\vec r_{\text{CM}} = (1,\ 2)\text{ m}$`,
          takeaway: r`Calcule $x_{\text{CM}}$ e $y_{\text{CM}}$ de forma totalmente independente — cada eixo é uma média ponderada simples.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Placa com buraco (truque da massa negativa)",
          open: true,
          statement: r`De uma placa quadrada homogênea de lado $2\text{ m}$ (com canto inferior esquerdo na origem), recorta-se um quadrado de lado $1\text{ m}$ no canto superior direito. Onde fica o CM da peça restante?`,
          understand: r`Como a placa é homogênea (espessura e densidade constantes), a massa de cada parte é proporcional à sua **área** $A$. Podemos trocar $m$ por $A$ e subtrair o recorte.`,
          steps: [
            r`**Dados da placa inteira:** área $A_1 = 2^2 = 4\text{ m}^2$, com CM no centro $(1,\ 1)\text{ m}$.`,
            r`**Dados do recorte (massa negativa):** ocupa de $x=1$ a $2$ e $y=1$ a $2$, logo tem área $A_2 = -1^2 = -1\text{ m}^2$ e CM em $(1{,}5,\ 1{,}5)\text{ m}$.`,
            r`**Calcule $x_{\text{CM}}$** (por simetria na diagonal, $y_{\text{CM}} = x_{\text{CM}}$): $$x_{\text{CM}} = \frac{A_1 x_1 + A_2 x_2}{A_1 + A_2} = \frac{4\cdot 1 - 1\cdot 1{,}5}{4 - 1} = \frac{2{,}5}{3} = \frac{5}{6} \approx 0{,}83\text{ m}.$$`,
          ],
          answer: r`$(5/6,\ 5/6)\text{ m} \approx (0{,}83,\ 0{,}83)\text{ m}$`,
          pitfalls: [
            r`Somar $4 + 1 = 5$ no denominador em vez de subtrair $4 - 1 = 3$ (a área final é menor que a original!).`,
          ],
          takeaway: r`Em placas homogêneas com recortes, use áreas no lugar das massas e coloque sinal negativo tanto no numerador quanto no denominador do buraco.`,
        },
        {
          type: "checkpoint",
          question: r`Uma massa de $1\text{ kg}$ está em $x = 0$ e outra de $3\text{ kg}$ está em $x = 4\text{ m}$. Onde fica o centro de massa?`,
          options: [
            {
              label: r`Em $x = 2\text{ m}$`,
              feedback: r`O ponto médio ($2\text{ m}$) só vale para massas **iguais**. Aqui uma é três vezes mais pesada que a outra.`,
            },
            {
              label: r`Em $x = 1\text{ m}$`,
              feedback: r`Você puxou o CM para o lado da massa **mais leve**! Lembre da gangorra: o CM fica sempre mais perto do corpo mais pesado.`,
            },
            {
              label: r`Em $x = 3\text{ m}$`,
              correct: true,
              feedback: r`Exato! $x_{\text{CM}} = \dfrac{1\cdot 0 + 3\cdot 4}{1 + 3} = \dfrac{12}{4} = 3\text{ m}$ — três vezes mais perto da massa de $3\text{ kg}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "movimento",
      title: "O CM se move como uma partícula",
      blocks: [
        {
          type: "text",
          text: r`Por que fazemos tanto esforço para achar o CM? Porque ele obedece exatamente às leis de Newton de uma partícula única, mesmo que o objeto esteja girando, vibrando ou até explodindo no ar.`,
        },
        {
          type: "formula",
          title: "Movimento do centro de massa",
          text: r`$$M\vec a_{\text{CM}} = \sum\vec F_{\text{ext}}, \qquad \vec P_{\text{total}} = M\vec v_{\text{CM}}$$ onde $M = \sum m_i$ é a massa total do sistema e $\sum\vec F_{\text{ext}}$ é a soma apenas das forças **externas**.`,
        },
        {
          type: "intuition",
          title: "O CM ignora qualquer bagunça interna",
          text: r`Jogue uma chave de boca girando para o alto: cada ponta faz uma trajetória maluca, mas o CM descreve uma **parábola perfeita**. Se um fogo de artifício explode no meio do voo, os fragmentos voam para todo lado, mas o CM deles continua seguindo a parábola original até o primeiro pedaço bater no chão (ou em algo externo).`,
        },
        {
          type: "warning",
          text: r`**Consequência poderosa para provas:** se $\sum F_{\text{ext},x} = 0$ e o sistema começa **parado** ($\vec v_{\text{CM}} = \vec 0$), então **o CM nunca sai do lugar** na horizontal ($\Delta x_{\text{CM}} = 0$). É assim que se resolve qualquer problema de "pessoa andando num barco": $$m_{\text{pessoa}}\Delta x_{\text{pessoa}} + m_{\text{barco}}\Delta x_{\text{barco}} = 0$$ onde os deslocamentos $\Delta x$ são medidos em relação à **margem**!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Pessoa andando no barco (CM fixo)",
          open: true,
          statement: r`Uma pessoa de $60\text{ kg}$ está parada na popa de um barco de $140\text{ kg}$ sobre água sem atrito e caminha $4\text{ m}$ até a proa. Quanto o barco se desloca em relação à margem?`,
          understand: r`Não há força externa horizontal (desprezamos o atrito com a água) e tudo começa em repouso. Logo, o CM do sistema pessoa $+$ barco não se move em relação à margem. O segredo é tomar cuidado: os $4\text{ m}$ são medidos **sobre o barco**, enquanto o barco recua $d$ em relação à margem.`,
          steps: [
            r`**Defina os deslocamentos em relação à margem:** se a pessoa anda para a direita e o barco recua uma distância $d$ para a esquerda ($\Delta x_{\text{barco}} = -d$), então em relação à margem a pessoa avançou apenas $\Delta x_{\text{pessoa}} = 4 - d$.`,
            r`**Imponha $\Delta x_{\text{CM}} = 0$:** $$m_{\text{pessoa}}\Delta x_{\text{pessoa}} + m_{\text{barco}}\Delta x_{\text{barco}} = 0 \implies 60(4 - d) + 140(-d) = 0.$$`,
            r`**Resolva para $d$:** $$240 - 60d - 140d = 0 \implies 200d = 240 \implies d = 1{,}2\text{ m}.$$`,
          ],
          answer: r`$1{,}2\text{ m}$ no sentido oposto ao da caminhada`,
          pitfalls: [
            r`Escrever $60\cdot 4 = 140\,d$ (o que daria $1{,}71\text{ m}$), usando $4\text{ m}$ como se fosse o deslocamento relativo à margem em vez de relativo ao barco.`,
          ],
          takeaway: r`Em barcos e carrinhos livres: $\Delta x_{\text{pessoa, margem}} + |\Delta x_{\text{barco, margem}}| = L_{\text{caminhado}}$.`,
        },
        {
          type: "checkpoint",
          question: r`Um projétil lançado obliquamente explode no ponto mais alto de sua trajetória em dois fragmentos de massas diferentes (sem resistência do ar). Como se move o centro de massa dos dois fragmentos logo após a explosão?`,
          options: [
            {
              label: r`Cai verticalmente a partir do ponto da explosão`,
              feedback: r`A explosão é uma força **interna**! Ela não consegue zerar o momento horizontal que o sistema já tinha.`,
            },
            {
              label: r`Desvia para o lado do fragmento mais pesado`,
              feedback: r`Os fragmentos vão para lados diferentes, mas a média ponderada pelas massas (o CM) continua obedecendo apenas à gravidade.`,
            },
            {
              label: r`Continua exatamente na mesma parábola que o projétil seguiria se não tivesse explodido`,
              correct: true,
              feedback: r`Perfeito! Enquanto nenhum fragmento tocar o chão, a única força externa continua sendo o peso total $Mg$, então $M\vec a_{\text{CM}} = M\vec g$ mantém a parábola intacta.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$2$ kg em $x=0$ e $2$ kg em $x=4$ m. CM?`, r`Massas iguais: ponto médio.`, [r`$x_{CM}=\frac{2\cdot0+2\cdot4}{4}=2$ m.`], r`$x=2$ m`, {
        takeaway: r`Massas iguais: CM no meio.`,
      }),
      exm(r`$1$ kg em $x=0$ e $3$ kg em $x=4$ m. CM?`, r`Média ponderada pelas massas.`, [r`$x_{CM}=\frac{1\cdot0+3\cdot4}{4}=3$ m, mais perto do mais pesado.`], r`$x=3$ m`, {
        takeaway: r`O CM puxa para o lado da maior massa.`,
      }),
      exm(r`Onde fica o CM de uma barra homogênea de $2$ m?`, r`Simetria.`, [r`Barra homogênea é simétrica em relação ao meio: CM a $1$ m de cada ponta.`], r`A $1$ m de cada ponta`, {
        takeaway: r`Use simetria antes de qualquer conta.`,
      }),
      exm(r`O CM de um anel fica dentro do material?`, r`Simetria de rotação.`, [r`Por simetria, o CM está no centro do anel, onde não há massa nenhuma.`], r`Não, fica no centro vazio`, {
        takeaway: r`O CM é um ponto geométrico, não precisa estar no objeto.`,
      }),
      exm(r`Corpos de $2$ kg a $3$ m/s e $1$ kg a $-3$ m/s. Velocidade do CM?`, r`$v_{CM}=P/M$.`, [r`$P=2\cdot3+1\cdot(-3)=3$ kg·m/s. $M=3$ kg.`, r`$v_{CM}=1$ m/s.`], r`$1$ m/s`, {
        takeaway: r`$v_{CM}=\frac{\text{momento total}}{\text{massa total}}$.`,
      }),
    ],
    [
      exm(r`Terra ($6\times10^{24}$ kg) e Lua ($7{,}4\times10^{22}$ kg) a $3{,}84\times10^8$ m. Distância do CM ao centro da Terra?`, r`Origem na Terra: $x_{CM}=\frac{m_Ld}{M+m_L}$.`, [r`$x_{CM}=\frac{7{,}4\times10^{22}\cdot3{,}84\times10^8}{6{,}07\times10^{24}}\approx4{,}7\times10^6$ m.`, r`Menor que o raio da Terra ($6{,}4\times10^6$ m): o CM fica dentro da Terra.`], r`$\approx4{,}7\times10^6$ m (dentro da Terra)`, {
        takeaway: r`Ponha a origem num dos corpos: a conta fica com um termo só.`,
      }),
      exm(r`Placa quadrada de lado $2$ com um quadrado de lado $1$ recortado num canto. CM (origem no canto oposto ao recorte)?`, r`Placa inteira menos o recorte ("massa negativa").`, [r`Placa inteira: área $4$, CM em $(1,1)$. Recorte: área $1$, CM em $(1{,}5;\ 1{,}5)$.`, r`$x_{CM}=\frac{4\cdot1-1\cdot1{,}5}{4-1}=\frac{2{,}5}{3}\approx0{,}83$; por simetria, $y$ igual.`], r`$(0{,}83;\ 0{,}83)$`, {
        takeaway: r`Buraco: subtraia, como se fosse massa negativa.`,
      }),
      exm(r`Projétil explode no ar em dois pedaços; um cai a $50$ m e outro (mesma massa) a $70$ m do lançamento. Onde cairia sem explodir (pedaços caindo ao mesmo tempo)?`, r`O CM segue a parábola original.`, [r`A explosão é interna: o CM continua a mesma trajetória.`, r`Pedaços iguais caindo juntos: CM no meio, $\frac{50+70}{2}=60$ m.`], r`$60$ m`, {
        takeaway: r`Explosão não desvia o CM.`,
      }),
      exm(r`Barra de $L$ com densidade $\lambda=kx$. CM?`, r`$x_{CM}=\frac{\int x\lambda\,dx}{\int\lambda\,dx}$.`, [r`Massa: $\int_0^Lkx\,dx=\frac{kL^2}{2}$.`, r`Momento: $\int_0^Lkx^2dx=\frac{kL^3}{3}$.`, r`$x_{CM}=\frac{2L}{3}$: mais perto da ponta mais densa.`], r`$x=\frac23L$`, {
        takeaway: r`Densidade variável: integre $x\,dm$ e $dm$.`,
      }),
      exm(r`Duas massas de $1$ e $3$ kg ligadas por mola numa mesa lisa, puxadas por $8$ N. Aceleração do CM?`, r`A mola é interna; só importa a força externa.`, [r`$a_{CM}=\frac{F_{ext}}{M}=\frac{8}{4}=2$ m/s².`, r`Os blocos podem oscilar um em relação ao outro, mas o CM acelera certinho.`], r`$2$ m/s²`, {
        takeaway: r`$\vec a_{CM}=\sum\vec F_{ext}/M$, ignorando forças internas.`,
      }),
    ],
    [
      exm(r`CM de um semicírculo de arame (raio $R$).`, r`$dm=\lambda R\,d\theta$, $y=R\sin\theta$.`, [r`Por simetria, $x_{CM}=0$.`, r`$y_{CM}=\frac{1}{\pi R}\int_0^\pi R\sin\theta\cdot R\,d\theta=\frac{R}{\pi}\cdot2=\frac{2R}{\pi}$.`], r`$y=\frac{2R}{\pi}$`, {
        takeaway: r`Arcos: use o ângulo como variável de integração.`,
      }),
      exm(r`CM de uma placa semicircular homogênea.`, r`Faixas horizontais de largura $2\sqrt{R^2-y^2}$.`, [r`Área: $\frac{\pi R^2}{2}$.`, r`$y_{CM}=\frac{2}{\pi R^2}\int_0^Ry\cdot2\sqrt{R^2-y^2}\,dy=\frac{2}{\pi R^2}\cdot\frac23R^3=\frac{4R}{3\pi}$.`], r`$y=\frac{4R}{3\pi}$`, {
        takeaway: r`Placa: mais massa perto da base que no arame, então CM mais baixo ($\frac{4R}{3\pi}<\frac{2R}{\pi}$).`,
      }),
      exm(r`Triângulo homogêneo com vértices $(0,0)$, $(3,0)$ e $(0,3)$. CM?`, r`O CM de um triângulo é a média dos vértices (baricentro).`, [r`$\left(\frac{0+3+0}{3},\ \frac{0+0+3}{3}\right)=(1,\ 1)$.`], r`$(1,\ 1)$`, {
        takeaway: r`Triângulo homogêneo: baricentro $=$ média dos vértices.`,
      }),
      exm(r`Cão de $10$ kg anda $8$ m num bote de $30$ kg (sem atrito). Quanto o cão se move em relação à margem?`, r`CM parado: $10d_c=30d_b$, com $d_c+d_b=8$.`, [r`Os $8$ m são a distância relativa: $d_c+d_b=8$.`, r`CM fixo: $10d_c=30d_b\Rightarrow d_b=\frac{d_c}{3}$.`, r`$d_c+\frac{d_c}3=8\Rightarrow d_c=6$ m.`], r`$6$ m`, {
        takeaway: r`Deslocamentos em relação à margem são inversamente proporcionais às massas.`,
      }),
      exm(r`Escada de $10$ m e $20$ kg com uma pessoa de $80$ kg a $8$ m da base (ao longo da escada). CM do conjunto ao longo da escada?`, r`Escada: CM no meio ($5$ m).`, [r`$x_{CM}=\frac{20\cdot5+80\cdot8}{100}=\frac{740}{100}=7{,}4$ m.`], r`$7{,}4$ m da base`, {
        takeaway: r`Corpo extenso $=$ partícula no seu CM.`,
      }),
    ],
    [
      exm(r`CM de um cone sólido homogêneo de altura $h$ (medido do vértice).`, r`Fatias de raio proporcional a $z$: $dm\propto z^2dz$.`, [r`$\bar z=\frac{\int_0^hz\cdot z^2dz}{\int_0^hz^2dz}=\frac{h^4/4}{h^3/3}=\frac34h$.`], r`$\frac34h$ do vértice ($h/4$ da base)`, {
        takeaway: r`Sólidos de revolução: fatie em discos.`,
      }),
      exm(r`CM de um hemisfério sólido de raio $R$ (a partir da base plana).`, r`Discos de área $\pi(R^2-z^2)$.`, [r`$\bar z=\frac{\int_0^Rz(R^2-z^2)dz}{\int_0^R(R^2-z^2)dz}=\frac{R^4/4}{2R^3/3}=\frac38R$.`], r`$\frac38R$`, {
        takeaway: r`Hemisfério sólido: $\frac38R$ (casca: $\frac R2$).`,
      }),
      exm(r`Corda de $L$ sobre uma mesa lisa com um pedaço $y$ pendurado. Ache a aceleração em função de $y$ e mostre que $y$ cresce exponencialmente.`, r`Toda a corda acelera junto; só o peso do pedaço pendurado puxa.`, [r`Força: $\lambda yg$. Massa total: $\lambda L$.`, r`$\lambda L\ddot y=\lambda yg\Rightarrow\ddot y=\frac gLy$.`, r`Partindo do repouso: $y=y_0\cosh\left(\sqrt{g/L}\,t\right)$, que cresce exponencialmente.`], r`$\ddot y=\frac gLy$, solução em cosseno hiperbólico`, {
        takeaway: r`Força proporcional a $+y$: crescimento exponencial (o oposto da mola).`,
      }),
      exm(r`Quantas pilhas de dominós (de comprimento $L$) se pode empilhar com balanço máximo? Balanço total com $n$ peças.`, r`O CM das peças de cima deve ficar sobre a borda da de baixo.`, [r`Começando de cima: a 1ª peça avança $\frac L2$, a 2ª $\frac L4$, a 3ª $\frac L6$... a $k$-ésima $\frac{L}{2k}$.`, r`Total: $\frac L2\left(1+\frac12+\frac13+\dots+\frac1n\right)$, a série harmônica.`], r`$\frac L2\sum_{k=1}^n\frac1k$, que cresce sem limite`, {
        takeaway: r`Equilíbrio de pilhas: o CM de cima tem de ficar sobre o apoio.`,
      }),
      exm(r`Mostre que $\vec P_{total}=M\vec v_{CM}$.`, r`Derive $M\vec r_{CM}=\sum m_i\vec r_i$.`, [r`$M\vec r_{CM}=\sum m_i\vec r_i$.`, r`Derivando no tempo: $M\vec v_{CM}=\sum m_i\vec v_i=\vec P$.`], r`$\vec P=M\vec v_{CM}$`, {
        takeaway: r`Momento conservado $\iff$ CM com velocidade constante.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1MomentoInercia: Lesson = {
  slug: "momento-de-inercia",
  title: "Momento de Inércia",
  summary: "Energia cinética de rotação, momento de inércia de corpos comuns, eixos paralelos e rolamento.",
  goals: [
    "Calcular momentos de inércia de sistemas e corpos",
    "Aplicar o teorema dos eixos paralelos",
    "Usar energia de rotação e rolamento sem deslizar",
  ],
  sections: [
    {
      id: "ideia",
      title: "Momento de inércia: a \"massa\" da rotação",
      blocks: [
        {
          type: "text",
          text: r`Na translação, a massa $m$ mede o quanto um corpo resiste a mudar sua velocidade linear. Na rotação, o papel equivalente pertence ao **momento de inércia** $I$, que mede o quanto o corpo resiste a acelerar ou frear seu giro. Mas na rotação há uma diferença crucial: não basta saber *quanta* massa existe — importa principalmente **a que distância do eixo** ela está distribuída.`,
        },
        {
          type: "intuition",
          title: "Bastão pelo meio vs. pela ponta",
          text: r`Faça o teste mental com uma vassoura: girá-la segurando pelo meio é leve; segurando por uma ponta é bem mais pesado. A massa da vassoura é a mesma, mas no segundo caso boa parte dela está muito mais longe da sua mão (o eixo). É por isso também que equilibristas usam varas longas: quanto maior $I$, mais lento o giro começa, dando tempo de corrigir o equilíbrio.`,
        },
        {
          type: "formula",
          title: "Definição e energia cinética de rotação",
          text: r`$$I = \sum_i m_i r_i^2 = \int r^2\,dm, \qquad K_{\text{rot}} = \frac{1}{2}I\omega^2$$ onde $r$ é a distância perpendicular de cada pedacinho de massa até o **eixo de rotação** (não até a origem!) e $\omega$ é a velocidade angular em $\text{rad/s}$. A unidade de $I$ é $\text{kg}\cdot\text{m}^2$.`,
        },
        {
          type: "warning",
          text: r`**Atenção ao $r^2$ e à unidade de $\omega$:** dobrar a distância da massa ao eixo **quadruplica** o momento de inércia! E na fórmula $K_{\text{rot}} = \frac{1}{2}I\omega^2$, nunca jogue $\omega$ em $\text{rpm}$ ou $\text{rev/s}$ direto: converta sempre para $\text{rad/s}$ ($\omega = 2\pi f$).`,
        },
        {
          type: "checkpoint",
          question: r`Dois halteres têm exatamente a mesma massa total e o mesmo comprimento. No haltere A, as anilhas ficam perto do centro da barra; no haltere B, ficam nas pontas. Qual deles é mais difícil de girar em torno do centro?`,
          options: [
            {
              label: r`Os dois têm a mesma dificuldade, pois têm a mesma massa`,
              feedback: r`A massa total é igual, mas na rotação a distância $r$ ao eixo entra ao quadrado ($I = \sum mr^2$).`,
            },
            {
              label: r`O haltere B, pois sua massa está mais longe do eixo`,
              correct: true,
              feedback: r`Exato! Como $I = \sum mr^2$, concentrar a massa longe do eixo aumenta muito o momento de inércia, exigindo mais torque para girar.`,
            },
            {
              label: r`O haltere A, pois a massa concentrada no centro gira mais rápido`,
              feedback: r`Pelo contrário: menor $I$ significa **menor** resistência a mudar o giro, então o haltere A é bem mais fácil de girar.`,
            },
          ],
        },
      ],
    },
    {
      id: "tabela",
      title: "Os momentos de inércia que caem em prova",
      blocks: [
        {
          type: "text",
          text: r`Em provas, você quase nunca precisa integrar $\int r^2\,dm$ do zero. Você memoriza 5 formas clássicas (todas com eixo passando pelo **centro de massa**) e usa o **Teorema dos Eixos Paralelos** para qualquer outro eixo paralelo.`,
        },
        {
          type: "formula",
          title: "Momentos de inércia clássicos (eixo no CM)",
          text: r`$$\begin{array}{l|c}
\text{Corpo homogêneo (eixo pelo CM)} & I_{\text{CM}} \\\hline
\text{Anel ou casca cilíndrica (eixo central)} & MR^2 \\[6pt]
\text{Disco ou cilindro maciço (eixo central)} & \dfrac{1}{2}MR^2 \\[6pt]
\text{Casca esférica (eixo diametral)} & \dfrac{2}{3}MR^2 \\[6pt]
\text{Esfera maciça (eixo diametral)} & \dfrac{2}{5}MR^2 \\[6pt]
\text{Barra delgada de comprimento } L\text{ (eixo perpendicular no meio)} & \dfrac{1}{12}ML^2
\end{array}$$`,
        },
        {
          type: "intuition",
          title: "Macete para não confundir as frações",
          text: r`Repare no coeficiente na frente de $MR^2$: quanto mais massa encostada na borda, maior o número. No **anel**, $100\%$ da massa está a distância $R$, então dá $1\,MR^2$. No **disco**, a massa espalha do centro à borda, caindo para $\frac{1}{2}MR^2$. Na **esfera maciça**, muita massa está bem perto do eixo central, baixando ainda mais para $\frac{2}{5}MR^2 = 0{,}4\,MR^2$.`,
        },
        {
          type: "formula",
          title: "Teorema dos Eixos Paralelos (Steiner)",
          text: r`$$I = I_{\text{CM}} + Md^2$$ onde $I_{\text{CM}}$ é o momento de inércia pelo eixo que passa no **centro de massa**, $M$ é a massa total do corpo e $d$ é a distância entre o eixo do CM e o novo eixo **paralelo** a ele.`,
        },
        {
          type: "warning",
          text: r`**Regra sagrada do Teorema de Steiner:** a equação $I = I_{\text{CM}} + Md^2$ **só funciona partindo do CM** (e sempre **somando** $Md^2$)! O eixo pelo CM tem sempre o **menor** momento de inércia entre todos os eixos paralelos. Se você quiser ir da borda esquerda para outro ponto fora do CM, precisa voltar ao CM primeiro.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Mudando o eixo com Steiner",
          open: true,
          statement: r`Calcule: (a) o momento de inércia de uma barra homogênea de massa $M$ e comprimento $L$ em torno de uma de suas pontas; (b) o momento de inércia de um disco homogêneo de massa $M$ e raio $R$ em torno de um eixo perpendicular passando pela sua borda.`,
          understand: r`Em ambos os casos conhecemos $I_{\text{CM}}$ da tabela e queremos o valor para um eixo paralelo deslocado de uma distância $d$.`,
          steps: [
            r`**Item (a) — Barra pela ponta:** pelo centro, $I_{\text{CM}} = \frac{1}{12}ML^2$. A ponta fica a $d = \frac{L}{2}$ do centro: $$I_{\text{ponta}} = \frac{1}{12}ML^2 + M\left(\frac{L}{2}\right)^2 = \left(\frac{1}{12} + \frac{1}{4}\right)ML^2 = \frac{4}{12}ML^2 = \frac{1}{3}ML^2.$$`,
            r`**Item (b) — Disco pela borda:** pelo centro, $I_{\text{CM}} = \frac{1}{2}MR^2$. A borda fica a $d = R$ do centro: $$I_{\text{borda}} = \frac{1}{2}MR^2 + MR^2 = \frac{3}{2}MR^2.$$`,
          ],
          answer: r`(a) $\dfrac{1}{3}ML^2$ e (b) $\dfrac{3}{2}MR^2$`,
          takeaway: r`Guarde $\frac{1}{3}ML^2$ para barra pela ponta — aparece tanto quanto $\frac{1}{12}ML^2$!`,
        },
        {
          type: "checkpoint",
          question: r`Sabendo que uma barra de massa $M$ e comprimento $L$ tem $I_{\text{ponta}} = \frac{1}{3}ML^2$ em torno da extremidade esquerda, um aluno calculou $I$ em torno do ponto a $L/4$ da ponta fazendo $\frac{1}{3}ML^2 + M\left(\frac{L}{4}\right)^2$. Isso está certo?`,
          options: [
            {
              label: r`Sim, basta somar $Md^2$ a partir de qualquer eixo conhecido`,
              feedback: r`Armadilha! O teorema dos eixos paralelos **só vale partindo do centro de massa** ($I_{\text{CM}}$). Da ponta para $L/4$, você na verdade está se *aproximando* do CM, então $I$ deveria diminuir!`,
            },
            {
              label: r`Não, é preciso partir de $I_{\text{CM}} = \frac{1}{12}ML^2$ com $d = \frac{L}{4}$`,
              correct: true,
              feedback: r`Exato! Como o ponto a $L/4$ da ponta está a $d = \frac{L}{2} - \frac{L}{4} = \frac{L}{4}$ do centro, o certo é $I = \frac{1}{12}ML^2 + M\left(\frac{L}{4}\right)^2 = \frac{7}{48}ML^2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "rolamento",
      title: "Rolar sem deslizar: translação e rotação juntas",
      blocks: [
        {
          type: "text",
          text: r`Quando uma roda, cilindro ou esfera **rola sem deslizar** pelo chão, seu centro de massa avança com velocidade $v_{\text{CM}}$ enquanto o corpo gira com velocidade angular $\omega$ em torno do CM. Para a base da roda não patinar no chão, os dois movimentos ficam travados um no outro.`,
        },
        {
          type: "formula",
          title: "Vínculo do rolamento e energia cinética total",
          text: r`$$v_{\text{CM}} = \omega R, \qquad a_{\text{CM}} = \alpha R, \qquad K = \frac{1}{2}Mv_{\text{CM}}^2 + \frac{1}{2}I_{\text{CM}}\omega^2$$ A energia cinética total é a soma da **translação do CM** com a **rotação em torno do CM**.`,
        },
        {
          type: "intuition",
          title: "Por que a esfera ganha do disco e do anel numa corrida de rampa?",
          text: r`Na descida, a energia potencial $Mgh$ tem de pagar duas contas: fazer o corpo **andar** ($\frac{1}{2}Mv^2$) e fazê-lo **girar** ($\frac{1}{2}I_{\text{CM}}\omega^2$). Se $I_{\text{CM}} = c\,MR^2$ e $\omega = v/R$, então $K = \frac{1}{2}(1+c)Mv^2$. Quanto **menor** o coeficiente $c$, menos energia é "desviada" para o giro e mais velocidade sobra para descer a rampa! Por isso a ordem de chegada é sempre: **esfera ($c=0{,}4$) → disco ($c=0{,}5$) → anel ($c=1$)**, independentemente da massa ou do raio.`,
        },
        {
          type: "warning",
          text: r`**Rolar sem deslizar NÃO gasta energia mecânica!** Mesmo havendo atrito estático para fazer a roda girar, o ponto da roda que toca o chão está **instantaneamente parado** em relação ao solo — logo o atrito estático não realiza trabalho ($W = 0$), e a energia mecânica se conserva.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Esfera descendo rampa rolando sem deslizar",
          open: true,
          statement: r`Uma esfera maciça de massa $M$ e raio $R$ parte do repouso no topo de uma rampa de altura $h$ e desce rolando sem deslizar. Qual é a velocidade do seu centro de massa ao chegar à base?`,
          understand: r`Como o rolamento é sem deslizar, a energia mecânica se conserva. Vamos igualar a energia potencial inicial $Mgh$ à soma das duas energias cinéticas (translação $+$ rotação) na base.`,
          steps: [
            r`**Escreva a conservação da energia:** $$Mgh = \frac{1}{2}Mv^2 + \frac{1}{2}I_{\text{CM}}\omega^2.$$`,
            r`**Substitua $I_{\text{CM}} = \frac{2}{5}MR^2$ e a condição $\omega = \frac{v}{R}$:** $$\frac{1}{2}I_{\text{CM}}\omega^2 = \frac{1}{2}\left(\frac{2}{5}MR^2\right)\left(\frac{v}{R}\right)^2 = \frac{1}{5}Mv^2.$$`,
            r`**Junte as duas parcelas e corte $M$:** $$Mgh = \frac{1}{2}Mv^2 + \frac{1}{5}Mv^2 = \frac{7}{10}Mv^2 \implies gh = \frac{7}{10}v^2.$$`,
            r`**Isole $v$:** $$v = \sqrt{\frac{10}{7}gh}.$$ Note que é menor que $\sqrt{2gh}$ (que seria a velocidade se ela escorregasse sem girar).`,
          ],
          answer: r`$v = \sqrt{\dfrac{10}{7}gh}$`,
          pitfalls: [
            r`Esquecer o termo $\frac{1}{2}I\omega^2$ e responder $\sqrt{2gh}$ como se fosse um bloquinho deslizando.`,
          ],
          takeaway: r`Para qualquer corpo rolando sem deslizar de uma altura $h$: $v = \sqrt{\dfrac{2gh}{1 + I_{\text{CM}}/(MR^2)}}$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Duas massas de $1$ kg a $0{,}5$ m de um eixo. Momento de inércia?`, r`$I=\sum mr^2$.`, [r`$I=1\cdot0{,}5^2+1\cdot0{,}5^2=0{,}5$ kg·m².`], r`$0{,}5$ kg·m²`, {
        takeaway: r`Partículas: some $mr^2$ de cada uma.`,
      }),
      exm(r`Disco de $2$ kg e raio $0{,}3$ m. $I$ pelo eixo central?`, r`$I=\frac12MR^2$.`, [r`$I=\frac12\cdot2\cdot0{,}09=0{,}09$ kg·m².`], r`$0{,}09$ kg·m²`, {
        takeaway: r`Disco: $\frac12MR^2$.`,
      }),
      exm(r`$I=2$ kg·m² girando a $3$ rad/s. Energia de rotação?`, r`$K=\frac12I\omega^2$.`, [r`$K=\frac12\cdot2\cdot9=9$ J.`], r`$9$ J`, {
        takeaway: r`$K_{rot}=\frac12I\omega^2$, com $\omega$ em rad/s.`,
      }),
      exm(r`Anel e disco de mesma massa e raio: qual tem maior $I$?`, r`Onde está a massa em cada um?`, [r`No anel, toda a massa está a distância $R$: $I=MR^2$.`, r`No disco, parte está perto do centro: $I=\frac12MR^2$.`], r`O anel`, {
        takeaway: r`Massa longe do eixo $\Rightarrow I$ maior.`,
      }),
      exm(r`Barra de $3$ kg e $2$ m pela ponta.`, r`$I=\frac13ML^2$.`, [r`$I=\frac13\cdot3\cdot4=4$ kg·m².`], r`$4$ kg·m²`, {
        takeaway: r`Barra pela ponta: $\frac13ML^2$ (pelo centro, $\frac1{12}$).`,
      }),
    ],
    [
      exm(r`Barra de $1$ m e $1{,}2$ kg pelo centro.`, r`$I=\frac1{12}ML^2$.`, [r`$I=\frac{1{,}2\cdot1}{12}=0{,}1$ kg·m².`], r`$0{,}1$ kg·m²`, {
        takeaway: r`Mesma barra: pelo centro é $4$ vezes menor que pela ponta.`,
      }),
      exm(r`Use eixos paralelos para achar $I$ de uma barra pela ponta a partir do centro.`, r`$d=L/2$.`, [r`$I=I_{CM}+Md^2=\frac1{12}ML^2+M\frac{L^2}{4}=\frac{1+3}{12}ML^2=\frac13ML^2$.`], r`$\frac13ML^2$`, {
        takeaway: r`Eixos paralelos: sempre a partir do CM, sempre somando.`,
      }),
      exm(r`Esfera de $5$ kg e raio $0{,}2$ m. $I$?`, r`$I=\frac25MR^2$.`, [r`$I=0{,}4\cdot5\cdot0{,}04=0{,}08$ kg·m².`], r`$0{,}08$ kg·m²`, {
        takeaway: r`Esfera maciça: $\frac25MR^2$.`,
      }),
      exm(r`Cilindro maciço de $2$ kg rola a $3$ m/s. Energia cinética total?`, r`$K=\frac12Mv^2+\frac12I\omega^2$, com $I=\frac12MR^2$ e $\omega=v/R$.`, [r`Rotação: $\frac12\cdot\frac12MR^2\cdot\frac{v^2}{R^2}=\frac14Mv^2$.`, r`Total: $\frac34Mv^2=\frac34\cdot2\cdot9=13{,}5$ J.`], r`$13{,}5$ J`, {
        pitfalls: [r`Calcular só $\frac12Mv^2=9$ J, esquecendo o giro.`],
        takeaway: r`Rolando: some a cinética de translação e a de rotação.`,
      }),
      exm(r`Disco de $I=0{,}5$ kg·m² passa de $0$ a $10$ rad/s. Trabalho?`, r`Teorema trabalho-energia na rotação.`, [r`$W=\Delta K=\frac12\cdot0{,}5\cdot100=25$ J.`], r`$25$ J`, {
        takeaway: r`Trabalho na rotação $=\Delta\left(\frac12I\omega^2\right)$.`,
      }),
    ],
    [
      exm(r`Corrida de anel, disco e esfera rolando a mesma rampa. Ordem de chegada?`, r`$v^2=\frac{2gh}{1+I/MR^2}$: menor $I/MR^2$, mais rápido.`, [r`$Mgh=\frac12Mv^2\left(1+\frac{I}{MR^2}\right)$.`, r`$\frac{I}{MR^2}$: esfera $0{,}4$, disco $0{,}5$, anel $1$.`, r`A massa e o raio não importam, só a forma.`], r`Esfera, disco, anel`, {
        takeaway: r`Rolando: vence quem tem massa mais concentrada perto do eixo.`,
      }),
      exm(r`Velocidade de um anel que rola sem deslizar de uma altura de $1{,}8$ m ($g=10$).`, r`Anel: $\frac{I}{MR^2}=1$, então metade da energia vai para o giro.`, [r`$Mgh=\frac12Mv^2+\frac12Mv^2=Mv^2$.`, r`$v=\sqrt{gh}=\sqrt{18}\approx4{,}24$ m/s.`], r`$\approx4{,}24$ m/s`, {
        takeaway: r`Anel rolando: $v=\sqrt{gh}$.`,
      }),
      exm(r`Disco de raio $R$: $I$ por um eixo perpendicular que passa na borda.`, r`Eixos paralelos com $d=R$.`, [r`$I=\frac12MR^2+MR^2=\frac32MR^2$.`], r`$\frac32MR^2$`, {
        takeaway: r`Útil para rolamento: o ponto de contato é um eixo na borda.`,
      }),
      exm(r`Cilindro maciço rolando: que fração da energia é de rotação?`, r`$K_{rot}=\frac14Mv^2$; $K_{total}=\frac34Mv^2$.`, [r`$\frac{\frac14Mv^2}{\frac34Mv^2}=\frac13$.`], r`$1/3$`, {
        takeaway: r`Fração de rotação: $\frac{I/MR^2}{1+I/MR^2}$.`,
      }),
      exm(r`Volante (disco) de $100$ kg e raio $0{,}5$ m a $3000$ rpm. Energia armazenada?`, r`Converta rpm para rad/s.`, [r`$I=\frac12\cdot100\cdot0{,}25=12{,}5$ kg·m².`, r`$\omega=\frac{2\pi\cdot3000}{60}\approx314$ rad/s.`, r`$K=\frac12\cdot12{,}5\cdot314^2\approx617$ kJ.`], r`$\approx617$ kJ`, {
        pitfalls: [r`Usar $3000$ direto: $\omega$ precisa estar em rad/s.`],
        takeaway: r`Volantes guardam energia em $\omega^2$: girar rápido compensa.`,
      }),
    ],
    [
      exm(r`Deduza $I=\frac12MR^2$ para um disco.`, r`Anéis de raio $r$: $dm=\frac{M}{\pi R^2}2\pi r\,dr$.`, [r`Anel fino de raio $r$ e largura $dr$: $dm=\frac{2M}{R^2}r\,dr$, e contribui $r^2dm$.`, r`$I=\int_0^R\frac{2M}{R^2}r^3dr=\frac{2M}{R^2}\cdot\frac{R^4}{4}=\frac12MR^2$.`], r`$\frac12MR^2$`, {
        takeaway: r`Integre em "cascas" que estão todas à mesma distância do eixo.`,
      }),
      exm(r`Deduza $I=\frac25MR^2$ para a esfera maciça.`, r`Discos: $dI=\frac12(dm)\rho^2$ com $\rho^2=R^2-z^2$.`, [r`Disco na altura $z$: raio $\rho=\sqrt{R^2-z^2}$, massa $dm=\frac{3M}{4\pi R^3}\pi(R^2-z^2)dz$.`, r`$I=\int_{-R}^R\frac12\rho^2dm=\frac{3M}{8R^3}\int_{-R}^R(R^2-z^2)^2dz=\frac{3M}{8R^3}\cdot\frac{16R^5}{15}=\frac25MR^2$.`], r`$\frac25MR^2$`, {
        takeaway: r`Corpos complicados: fatie em peças cujo $I$ você já conhece.`,
      }),
      exm(r`Teorema dos eixos perpendiculares: ache $I$ de um disco por um diâmetro.`, r`Para placa plana: $I_z=I_x+I_y$.`, [r`Por simetria, $I_x=I_y$. Logo $I_z=2I_x$.`, r`$\frac12MR^2=2I_x\Rightarrow I_x=\frac14MR^2$.`], r`$\frac14MR^2$`, {
        takeaway: r`Eixos perpendiculares só valem para corpos planos.`,
      }),
      exm(r`Bola rolando sem deslizar entra num loop de raio $R$ ($r\ll R$). Altura mínima de partida?`, r`No topo, $v^2=gR$; a energia cinética rolando é $\frac7{10}Mv^2$.`, [r`Topo: $v^2=gR$.`, r`Energia: $Mgh=Mg\,2R+\frac7{10}MgR$.`, r`$h=2R+0{,}7R=2{,}7R$.`], r`$h=2{,}7R$`, {
        takeaway: r`Rolando, precisa de mais altura que deslizando ($2{,}5R$): parte da energia fica no giro.`,
      }),
      exm(r`Ioiô (disco de raio $R$, fio enrolado) cai com o fio preso. Velocidade após descer $h$?`, r`O fio desenrola sem deslizar: $v=\omega R$.`, [r`$Mgh=\frac12Mv^2+\frac12\cdot\frac12MR^2\cdot\frac{v^2}{R^2}=\frac34Mv^2$.`, r`$v=\sqrt{\frac43gh}$.`], r`$v=\sqrt{\frac43gh}$`, {
        takeaway: r`Ioiô é como um disco rolando num "chão" vertical (o fio).`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Torque: Lesson = {
  slug: "torque",
  title: "Torque",
  summary: "Torque como produto vetorial, segunda lei para rotação, equilíbrio de corpos rígidos e rolamento com forças.",
  goals: [
    "Calcular torques e o braço de alavanca",
    "Aplicar a segunda lei da rotação",
    "Resolver problemas de equilíbrio estático",
    "Combinar translação e rotação (polias com massa, rolamento)",
  ],
  sections: [
    {
      id: "torque",
      title: "Torque: a \"força\" que faz girar",
      blocks: [
        {
          type: "text",
          text: r`Para abrir uma porta pesada, não basta aplicar muita força: importa **onde** você empurra e **em que direção**. Empurrar perto da dobradiça é duro; na maçaneta é fácil; e empurrar na direção da dobradiça (puxando a porta para fora do batente) não gira nada! O **torque** (ou momento de uma força) mede exatamente a capacidade de uma força produzir rotação em torno de um eixo.`,
        },
        {
          type: "formula",
          title: "Torque e 2ª Lei de Newton para Rotação",
          text: r`$$\vec\tau = \vec r \times \vec F, \qquad \tau = rF\sen\phi = F\,d_\perp, \qquad \sum\tau = I\alpha$$ onde $\vec r$ vai do eixo ao ponto de aplicação da força, $\phi$ é o ângulo entre $\vec r$ e $\vec F$, $d_\perp = r\sen\phi$ é o **braço de alavanca** (distância perpendicular do eixo à linha de ação da força), e $\alpha$ é a aceleração angular (em $\text{rad/s}^2$).`,
        },
        {
          type: "intuition",
          title: "Dois jeitos equivalentes de calcular o torque",
          text: r`Você sempre pode escolher o caminho geométrico mais fácil: **(1) decompor a força** pegando só a parte perpendicular ao braço ($F_\perp = F\sen\phi$) e multiplicar por $r$; ou **(2) prolongar a linha da força** e achar a distância perpendicular $d_\perp$ do eixo até essa reta, multiplicando $F\cdot d_\perp$. Se a linha da força passar direto pelo eixo, $d_\perp = 0$ e o torque é **zero**.`,
        },
        {
          type: "warning",
          text: r`**Convenção de sinais:** em 2D, escolha um sentido de giro positivo (em geral, **anti-horário $+$**, **horário $-$**) e aplique esse sinal a todo torque e à aceleração angular $\alpha$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Torque inclinado e aceleração angular",
          open: true,
          statement: r`Uma chave de boca de $0{,}4\text{ m}$ é puxada com uma força de $25\text{ N}$ formando $30°$ com o cabo da chave. Qual é o torque aplicado no parafuso? Se esse mesmo torque agir sobre uma roda de momento de inércia $I = 2\text{ kg}\cdot\text{m}^2$, qual será a aceleração angular?`,
          understand: r`Como a força não é perpendicular ao cabo, apenas a componente perpendicular $F\sen 30°$ gera rotação. Depois, aplicamos $\sum\tau = I\alpha$.`,
          steps: [
            r`**Calcule o torque:** com $r = 0{,}4\text{ m}$, $F = 25\text{ N}$ e $\phi = 30°$, $$\tau = rF\sen 30° = 0{,}4 \cdot 25 \cdot 0{,}5 = 5\text{ N}\cdot\text{m}.$$`,
            r`**Calcule a aceleração angular:** $$\alpha = \frac{\tau}{I} = \frac{5}{2} = 2{,}5\text{ rad/s}^2.$$`,
          ],
          answer: r`$\tau = 5\text{ N}\cdot\text{m}$ e $\alpha = 2{,}5\text{ rad/s}^2$`,
          takeaway: r`Força paralela ao braço ($\phi = 0°$ ou $180°$) dá torque zero; máxima eficiência ocorre em $\phi = 90°$.`,
        },
      ],
    },
    {
      id: "equilibrio",
      title: "Equilíbrio de corpo rígido",
      blocks: [
        {
          type: "text",
          text: r`Para um objeto extenso (uma viga, uma escada, uma placa pendurada) ficar totalmente parado em equilíbrio estático, não basta a resultante das forças ser zero — ele também não pode começar a tombar ou girar.`,
        },
        {
          type: "formula",
          title: "As duas condições de equilíbrio estático",
          text: r`$$\sum\vec F = \vec 0 \quad (\text{não translada}), \qquad \sum\vec\tau = \vec 0 \quad (\text{não gira})$$`,
        },
        {
          type: "recipe",
          title: "Receita infalível para problemas de estática",
          steps: [
            r`**Desenhe todas as forças no corpo:** coloque o peso total $Mg$ no **centro de massa** (no meio de uma viga homogênea); pinos/dobradiças têm duas componentes desconhecidas ($R_x, R_y$); paredes lisas só têm normal perpendicular.`,
            r`**Escolha o eixo (polo) estratégico para $\sum\tau = 0$:** em equilíbrio, a soma dos torques vale zero em relação a **qualquer** ponto! Coloque o eixo exatamente onde atuam as forças desconhecidas que você quer eliminar — como passam pelo eixo, têm braço zero e somem da equação.`,
            r`**Monte $\sum\tau = 0$** igualando os torques no sentido anti-horário aos torques no sentido horário.`,
            r`**Use $\sum F_x = 0$ e $\sum F_y = 0$** para encontrar as forças de apoio que faltaram.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dois erros clássicos em estática:** (1) esquecer de colocar o peso da própria viga ou escada no seu centro de massa; (2) usar o comprimento da escada como braço de alavanca em vez da distância **perpendicular** à linha de ação da força ($d_\perp$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Viga apoiada nas pontas com carga",
          open: true,
          statement: r`Uma viga homogênea de $4\text{ m}$ de comprimento e $20\text{ kg}$ de massa está apoiada horizontalmente nas duas extremidades $A$ e $B$. Uma caixa de $30\text{ kg}$ é colocada a $1\text{ m}$ da extremidade $A$ ($g = 10\text{ m/s}^2$). Calcule as forças normais $R_A$ e $R_B$ dos apoios.`,
          understand: r`Temos duas incógnitas ($R_A$ e $R_B$). Colocando o eixo de torque no ponto $A$, eliminamos $R_A$ imediatamente e achamos $R_B$ em uma única linha.`,
          steps: [
            r`**Liste as forças verticais:** peso da viga $P_{\text{viga}} = 20\cdot 10 = 200\text{ N}$ no meio ($2\text{ m}$ de $A$); peso da caixa $P_{\text{caixa}} = 30\cdot 10 = 300\text{ N}$ a $1\text{ m}$ de $A$; reação $R_A$ em $x=0$ e $R_B$ em $x=4\text{ m}$.`,
            r`**Torques em torno de $A$** ($R_A$ tem braço $0$; $R_B$ gira no sentido anti-horário $+$; os pesos giram no horário $-$): $$R_B\cdot 4 - 200\cdot 2 - 300\cdot 1 = 0 \implies 4R_B = 700 \implies R_B = 175\text{ N}.$$`,
            r`**Equilíbrio vertical ($\sum F_y = 0$):** $$R_A + R_B = 200 + 300 = 500\text{ N} \implies R_A = 500 - 175 = 325\text{ N}.$$`,
          ],
          answer: r`$R_A = 325\text{ N}$ e $R_B = 175\text{ N}$`,
          takeaway: r`Como a caixa está mais perto de $A$, o apoio $A$ carrega a maior parte do peso — ótima checagem rápida de bom senso!`,
        },
        {
          type: "checkpoint",
          question: r`Numa escada apoiada entre um chão áspero e uma parede lisa, você precisa achar a normal da parede sem ter que descobrir antes a normal e o atrito do chão. Qual é o melhor ponto para escolher como eixo de torques?`,
          options: [
            {
              label: r`O centro de massa da escada`,
              feedback: r`No CM o peso some, mas tanto a normal quanto o atrito do chão continuam aparecendo na equação de torque!`,
            },
            {
              label: r`O topo da escada (contato com a parede)`,
              feedback: r`Aí você elimina exatamente a normal da parede, que era o que você queria calcular.`,
            },
            {
              label: r`A base da escada (contato com o chão)`,
              correct: true,
              feedback: r`Perfeito! Na base atuam duas forças desconhecidas (normal e atrito do chão). Colocando o eixo ali, ambas têm braço zero e sobra apenas a normal da parede contra o peso.`,
            },
          ],
        },
      ],
    },
    {
      id: "rotacao-translacao",
      title: "Quando gira e anda ao mesmo tempo",
      blocks: [
        {
          type: "text",
          text: r`Quando uma polia tem massa (ou um cilindro rola por uma rampa sob ação de forças), precisamos acoplar a dinâmica de translação ($\sum F = ma$) com a dinâmica de rotação ($\sum\tau = I\alpha$) usando o vínculo geométrico entre elas ($a = \alpha R$ quando o fio não escorrega ou o corpo rola sem deslizar).`,
        },
        {
          type: "compare",
          title: "Polia sem massa (ideal) vs. Polia com massa (real)",
          left: {
            label: "Polia ideal (I = 0)",
            tone: "neutral",
            items: [
              r`Não precisa de torque para girar ($0\cdot\alpha = 0$).`,
              r`Por isso, a tração é **igual** dos dois lados do fio ($T_1 = T_2$).`,
            ],
          },
          right: {
            label: "Polia com massa (I > 0)",
            tone: "good",
            items: [
              r`Para ter aceleração angular $\alpha$, precisa de um **torque líquido**!`,
              r`As trações **NÃO são iguais**: $(T_2 - T_1)R = I\alpha$, onde o lado que puxa no sentido do giro tem tração maior.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Trabalho e potência na rotação",
          text: r`$$W = \int_{\theta_i}^{\theta_f} \tau\,d\theta, \qquad P = \tau\omega$$ São as versões angulares diretas de $W = \int F\,dx$ e $P = Fv$.`,
        },
        {
          type: "warning",
          text: r`**Armadilha em máquina de Atwood:** se o enunciado informar a massa ou o momento de inércia da polia, **nunca** iguale $T_1 = T_2$. A diferença entre as trações é justamente o que faz a polia girar!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Polia com massa e bloco caindo",
          open: true,
          statement: r`Um fio leve está enrolado em uma polia em forma de disco homogêneo de massa $M = 2\text{ kg}$ e raio $R = 0{,}1\text{ m}$, que gira sem atrito em seu eixo fixo. Um bloco de massa $m = 1\text{ kg}$ é preso à ponta do fio e solto do repouso ($g = 10\text{ m/s}^2$). Qual é a aceleração do bloco e a tração no fio?`,
          understand: r`O bloco desce transladando ($mg - T = ma$) enquanto a tração do fio aplica torque na polia ($TR = I\alpha$). Como o fio não escorrega na borda da polia, $a = \alpha R$.`,
          steps: [
            r`**Equação do bloco** (tomando para baixo como positivo): $$mg - T = ma \implies 1\cdot 10 - T = 1\cdot a \implies 10 - T = a.$$`,
            r`**Equação da polia** (disco: $I = \frac{1}{2}MR^2$ e vínculo $\alpha = \frac{a}{R}$): $$TR = I\alpha = \left(\frac{1}{2}MR^2\right)\left(\frac{a}{R}\right) \implies T = \frac{1}{2}Ma = \frac{1}{2}\cdot 2\cdot a = a.$$ (Repare que o raio $R$ cancela sozinho!)`,
            r`**Resolva o sistema** substituindo $T = a$ na primeira equação: $$10 - a = a \implies 2a = 10 \implies a = 5\text{ m/s}^2, \qquad T = 5\text{ N}.$$`,
          ],
          answer: r`$a = 5\text{ m/s}^2$ e $T = 5\text{ N}$`,
          pitfalls: [
            r`Achar que o bloco cai com $g = 10\text{ m/s}^2$ ou que a tração vale o peso $mg = 10\text{ N}$: a polia "rouba" metade da força para ganhar rotação.`,
          ],
          takeaway: r`Uma polia em forma de disco de massa $M$ funciona na equação final como se somasse uma massa efetiva $M/2$ à inércia do sistema.`,
        },
        {
          type: "checkpoint",
          question: r`Numa máquina de Atwood em que o bloco $2$ ($5\text{ kg}$) desce e puxa o bloco $1$ ($3\text{ kg}$) para cima passando por uma polia **com massa**, como são as trações $T_1$ e $T_2$ nos dois lados do fio?`,
          options: [
            {
              label: r`$T_1 = T_2$, porque o fio é o mesmo`,
              feedback: r`Isso só vale quando a polia tem massa desprezível (ou não gira). Se $T_1 = T_2$, o torque líquido na polia seria zero e ela não aceleraria!`,
            },
            {
              label: r`$T_2 > T_1$, para gerar torque no sentido do movimento`,
              correct: true,
              feedback: r`Correto! Como o bloco $2$ desce, a polia precisa acelerar girando para o lado do bloco $2$. Isso exige um torque líquido $(T_2 - T_1)R > 0$, logo $T_2 > T_1$.`,
            },
            {
              label: r`$T_1 > T_2$, porque o bloco $1$ está subindo`,
              feedback: r`Se $T_1 > T_2$, a polia giraria para o lado do bloco $1$, o que contraria o movimento de descida do bloco $2$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Força de $20$ N perpendicular a uma chave de $0{,}3$ m. Torque?`, r`Perpendicular: $\tau=rF$.`, [r`$\tau=0{,}3\cdot20=6$ N·m.`], r`$6$ N·m`, {
        takeaway: r`Força perpendicular ao braço: $\tau=rF$.`,
      }),
      exm(r`Mesma força a $30°$ com a chave.`, r`Só a componente perpendicular gira: $\tau=rF\sin\phi$.`, [r`$\tau=0{,}3\cdot20\cdot\sin30°=3$ N·m.`], r`$3$ N·m`, {
        takeaway: r`Inclinar a força reduz o torque.`,
      }),
      exm(r`Torque de $10$ N·m num disco de $I=2$ kg·m². Aceleração angular?`, r`$\alpha=\tau/I$.`, [r`$\alpha=\frac{10}{2}=5$ rad/s².`], r`$5$ rad/s²`, {
        takeaway: r`$\sum\tau=I\alpha$, o "$F=ma$" da rotação.`,
      }),
      exm(r`Gangorra: $30$ kg a $2$ m do apoio. Onde sentar $40$ kg para equilibrar?`, r`Torques iguais em relação ao apoio.`, [r`$30g\cdot2=40g\cdot d\Rightarrow d=1{,}5$ m.`], r`$1{,}5$ m do outro lado`, {
        takeaway: r`Gangorra: mais pesado, mais perto do apoio.`,
      }),
      exm(r`Por que maçanetas ficam longe das dobradiças?`, r`Pense em $\tau=Fd$.`, [r`Para o mesmo torque necessário, um braço maior exige menos força.`], r`Para ter maior braço de alavanca`, {
        takeaway: r`Alavanca: troca força por distância.`,
      }),
    ],
    [
      exm(r`Viga de $4$ m e $20$ kg apoiada nas pontas com $30$ kg a $1$ m da ponta A ($g=10$). Reações?`, r`Torques em A: $R_A$ some.`, [r`Peso da viga ($200$ N) no meio, a $2$ m de A; carga ($300$ N) a $1$ m de A.`, r`Torques em A: $R_B\cdot4=200\cdot2+300\cdot1=700\Rightarrow R_B=175$ N.`, r`Forças: $R_A+R_B=500\Rightarrow R_A=325$ N.`], r`$R_A=325$ N e $R_B=175$ N`, {
        takeaway: r`Uma incógnita por vez: torques no ponto da outra incógnita.`,
      }),
      exm(r`Motor com $50$ N·m a $100$ rad/s. Potência?`, r`$P=\tau\omega$.`, [r`$P=50\cdot100=5000$ W.`], r`$5$ kW`, {
        takeaway: r`$P=\tau\omega$ é o $P=Fv$ da rotação.`,
      }),
      exm(r`Disco de $I=0{,}5$ kg·m² a $20$ rad/s freado por $2$ N·m. Tempo até parar?`, r`$\alpha=\tau/I$; depois cinemática angular.`, [r`$\alpha=\frac{2}{0{,}5}=4$ rad/s² (freando).`, r`$t=\frac{20}{4}=5$ s.`], r`$5$ s`, {
        takeaway: r`Dinâmica dá $\alpha$; o resto é MCUV.`,
      }),
      exm(r`$\vec r=2\hat i$ m e $\vec F=3\hat j$ N. Torque?`, r`$\vec\tau=\vec r\times\vec F$.`, [r`$\vec\tau=2\cdot3\,(\hat i\times\hat j)=6\hat k$ N·m: gira no sentido anti-horário visto de cima.`], r`$6\hat k$ N·m`, {
        takeaway: r`O torque aponta no eixo de rotação (mão direita).`,
      }),
      exm(r`Barra de $1$ m presa por uma ponta, solta na horizontal. Aceleração angular inicial ($g=10$)?`, r`Peso no centro: $\tau=mg\frac L2$; $I=\frac13mL^2$.`, [r`$mg\frac L2=\frac13mL^2\alpha$.`, r`$\alpha=\frac{3g}{2L}=15$ rad/s².`], r`$15$ rad/s²`, {
        takeaway: r`Corpo extenso preso: torque do peso no CM, $I$ em relação ao pino.`,
      }),
    ],
    [
      exm(r`Escada de $5$ m e $20$ kg apoiada numa parede lisa, base a $3$ m da parede. Atrito no chão para equilíbrio ($g=10$)?`, r`Torques na base: somem normal e atrito do chão.`, [r`Topo a $4$ m de altura (Pitágoras). Parede lisa: só normal horizontal $N_p$.`, r`Torques na base: $N_p\cdot4=200\cdot1{,}5$ (peso no meio, a $1{,}5$ m na horizontal) $\Rightarrow N_p=75$ N.`, r`Horizontal: atrito $=N_p=75$ N.`], r`$75$ N`, {
        pitfalls: [r`Usar o comprimento da escada como braço, em vez das distâncias perpendiculares.`],
        takeaway: r`Braço de alavanca: distância **perpendicular** à linha de ação.`,
      }),
      exm(r`Atwood com polia de disco de $2$ kg; massas de $3$ e $5$ kg ($g=10$). Aceleração?`, r`$a=\frac{(m_2-m_1)g}{m_1+m_2+M/2}$.`, [r`Blocos: $50-T_2=5a$ e $T_1-30=3a$. Polia: $(T_2-T_1)R=\frac12MR^2\frac aR\Rightarrow T_2-T_1=a$.`, r`Somando tudo: $20=(5+3+1)a\Rightarrow a\approx2{,}22$ m/s².`], r`$\approx2{,}22$ m/s²`, {
        takeaway: r`Polia de disco "soma" metade da massa dela à inércia do sistema.`,
      }),
      exm(r`Cilindro maciço rolando sem deslizar num plano de $30°$ ($g=10$). Aceleração?`, r`$a=\frac{g\sin\theta}{1+I/MR^2}$.`, [r`$Mg\sin\theta-f=Ma$ e $fR=\frac12MR^2\frac aR\Rightarrow f=\frac12Ma$.`, r`$g\sin\theta=\frac32a\Rightarrow a=\frac{5}{1{,}5}\approx3{,}33$ m/s².`], r`$\approx3{,}33$ m/s²`, {
        takeaway: r`É o atrito que faz o corpo girar; ele freia a translação.`,
      }),
      exm(r`Mesmo cilindro: atrito mínimo $\mu$ para não deslizar.`, r`$f=\frac13mg\sin\theta\le\mu mg\cos\theta$.`, [r`$f=\frac12Ma=\frac12M\cdot\frac23g\sin\theta=\frac13Mg\sin\theta$.`, r`$\frac13Mg\sin\theta\le\mu Mg\cos\theta\Rightarrow\mu\ge\frac{\tan30°}{3}\approx0{,}19$.`], r`$\mu\ge0{,}19$`, {
        takeaway: r`Atrito estático necessário $\le\mu N$.`,
      }),
      exm(r`Placa de $10$ kg pendurada por uma haste horizontal de $2$ m (massa desprezível) presa na parede por pino e sustentada por um cabo a $30°$ na ponta. Tração no cabo ($g=10$, placa na ponta)?`, r`Torques no pino: as forças do pino somem.`, [r`Componente vertical do cabo: $T\sin30°$, a $2$ m do pino.`, r`$T\sin30°\cdot2=100\cdot2\Rightarrow T=200$ N.`], r`$200$ N`, {
        takeaway: r`Cabo pouco inclinado precisa de muita tração.`,
      }),
    ],
    [
      exm(r`Bola de boliche lançada deslizando a $v_0$ sem girar, com atrito $\mu$. Velocidade quando passa a rolar sem deslizar?`, r`Atrito freia a translação e acelera o giro: $v=v_0-\mu gt$, $\omega R=\frac52\mu gt$.`, [r`Translação: $a=-\mu g\Rightarrow v=v_0-\mu gt$.`, r`Rotação: $\mu MgR=\frac25MR^2\alpha\Rightarrow\omega R=\frac52\mu gt$.`, r`Rola quando $v=\omega R$: $v_0=\frac72\mu gt$, e então $v=\frac57v_0$.`], r`$v=\frac57v_0$`, {
        takeaway: r`Deslizando, o atrito trabalha até $v=\omega R$; daí em diante, rola.`,
      }),
      exm(r`Em que altura se deve dar uma tacada horizontal numa bola de bilhar para ela rolar sem deslizar desde o início?`, r`$F=Ma$ e $F(h-R)=\frac25MR^2\frac aR$.`, [r`Sem atrito necessário: $F=Ma$ e o torque da tacada dá exatamente $\alpha=a/R$.`, r`$F(h-R)=\frac25MR\,a=\frac25RF\Rightarrow h-R=\frac25R$.`], r`$h=\frac75R$ acima da mesa`, {
        takeaway: r`Acima desse ponto, a bola sai com "efeito para frente"; abaixo, "para trás".`,
      }),
      exm(r`Carretel puxado pelo fio horizontal saindo por baixo do eixo interno (raio $r$), raio externo $R$, rolando sem deslizar. Para que lado anda?`, r`Calcule o torque em relação ao ponto de contato com o chão.`, [r`O ponto de contato é o eixo instantâneo de rotação.`, r`A força passa a $R-r>0$ acima do contato e aponta para a frente: torque que faz o carretel rolar para a frente.`], r`Para o lado em que é puxado`, {
        takeaway: r`Rolamento: o ponto de contato é um ótimo eixo para torques.`,
      }),
      exm(r`Barra de $L$ em pé, apoiada sem atrito, cai. Velocidade da ponta de cima ao chegar ao chão se a base fosse presa por pino?`, r`Energia: CM desce $\frac L2$; $I=\frac13mL^2$.`, [r`$mg\frac L2=\frac12\cdot\frac13mL^2\omega^2\Rightarrow\omega=\sqrt{3g/L}$.`, r`Ponta: $v=\omega L=\sqrt{3gL}$, maior que $\sqrt{2gL}$ de uma queda livre de $L$!`], r`$v=\sqrt{3gL}$`, {
        takeaway: r`Pontos longe do eixo podem cair mais rápido que em queda livre.`,
      }),
      exm(r`Caixa alta ($h$ de altura, base $b$) num caminhão que freia. Que desaceleração a tomba (sem deslizar)?`, r`No referencial do caminhão, a "força de inércia" $ma$ age no CM, para a frente.`, [r`Tomba em torno da aresta da frente. Torques nessa aresta: $ma\cdot\frac h2$ (tomba) contra $mg\cdot\frac b2$ (segura).`, r`Limite: $ma\frac h2=mg\frac b2\Rightarrow a=g\frac bh$.`], r`$a=g\,b/h$`, {
        takeaway: r`Corpos altos e estreitos tombam com menos aceleração.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1MomentoAngular: Lesson = {
  slug: "momento-angular",
  title: "Momento Angular",
  summary: "Momento angular de partículas e corpos, conservação, patinadora, colisões com rotação e precessão.",
  goals: [
    "Calcular o momento angular de partículas e corpos rígidos",
    "Aplicar a conservação do momento angular",
    "Resolver colisões que envolvem rotação",
    "Entender a precessão do pião",
  ],
  sections: [
    {
      id: "definicao",
      title: "Momento angular: o momento da rotação",
      blocks: [
        {
          type: "text",
          text: r`Assim como o momento linear $\vec p = m\vec v$ mede a "quantidade de movimento" na translação, o **momento angular** $\vec L$ mede a "quantidade de movimento de rotação". E a relação com a dinâmica é idêntica: enquanto uma força resultante muda $\vec p$, um **torque externo resultante** muda $\vec L$.`,
        },
        {
          type: "formula",
          title: "Momento angular e 2ª Lei em forma angular",
          text: r`$$\vec L = \vec r \times \vec p \quad (\text{partícula}), \qquad L = I\omega \quad (\text{corpo rígido em eixo fixo}), \qquad \sum\vec\tau_{\text{ext}} = \frac{d\vec L}{dt}$$ A unidade no SI é $\text{kg}\cdot\text{m}^2/\text{s}$ (que também equivale a $\text{J}\cdot\text{s}$).`,
        },
        {
          type: "intuition",
          title: "Partícula andando em linha reta também tem momento angular!",
          text: r`Isso confunde muita gente: uma bala voando em linha reta não está girando, mas **tem** momento angular em relação a qualquer ponto $O$ fora da sua reta! Pense: se ela acertasse a borda de uma porta giratória parada em $O$, faria a porta girar. O valor desse momento angular é simplesmente: $$L = m v\,d_\perp$$ onde $d_\perp$ é a distância perpendicular do ponto $O$ até a linha da trajetória da partícula (o "braço" do momento linear).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Momento angular de uma partícula em linha reta",
          open: true,
          statement: r`Uma partícula de $2\text{ kg}$ move-se a $3\text{ m/s}$ ao longo da reta horizontal $y = 4\text{ m}$, no sentido $+x$. Qual é o seu momento angular em relação à origem $(0,0)$ no instante em que passa por $x = 5\text{ m}$?`,
          understand: r`Podemos usar a definição vetorial $\vec L = \vec r \times \vec p$ ou o atalho $L = mv\,d_\perp$. Os dois devem dar exatamente o mesmo resultado.`,
          steps: [
            r`**Pelo atalho $L = mv\,d_\perp$:** a trajetória é a reta horizontal $y = 4\text{ m}$, cuja distância perpendicular até a origem é constante e vale $d_\perp = 4\text{ m}$. Logo, $$L = 2 \cdot 3 \cdot 4 = 24\text{ kg}\cdot\text{m}^2/\text{s}.$$ Como ela passa acima da origem indo para $+x$, o giro em torno da origem é horário (direção $-\hat k$).`,
            r`**Conferindo com produto vetorial:** $\vec r = 5\hat i + 4\hat j\text{ m}$ e $\vec p = 2\cdot 3\hat i = 6\hat i\text{ kg}\cdot\text{m/s}$. Como $\hat i \times \hat i = \vec 0$ e $\hat j \times \hat i = -\hat k$: $$\vec L = (5\hat i + 4\hat j) \times 6\hat i = 24\,(\hat j \times \hat i) = -24\hat k\text{ kg}\cdot\text{m}^2/\text{s}.$$`,
          ],
          answer: r`$\vec L = -24\hat k\text{ kg}\cdot\text{m}^2/\text{s}$ (módulo $24\text{ kg}\cdot\text{m}^2/\text{s}$, constante ao longo de toda a reta)`,
          takeaway: r`Para uma partícula livre em movimento retilíneo uniforme, $d_\perp$ não muda, então $\vec L$ em relação a qualquer ponto fixo é constante!`,
        },
      ],
    },
    {
      id: "conservacao",
      title: "Conservação do momento angular e colisões com giro",
      blocks: [
        {
          type: "text",
          text: r`Quando a soma dos torques **externos** em relação a um eixo ou ponto fixo é zero, o momento angular do sistema não pode mudar. É um dos princípios de conservação mais espetaculares da Física: explica desde a pirueta de uma patinadora no gelo até a velocidade vertiginosa dos pulsares (estrelas colapsadas) e a 2ª lei de Kepler nas órbitas planetárias.`,
        },
        {
          type: "formula",
          title: "Conservação do momento angular",
          text: r`$$\sum\vec\tau_{\text{ext}} = \vec 0 \implies \vec L = \text{constante} \implies I_i\omega_i = I_f\omega_f$$ Quando $I$ diminui, $\omega$ aumenta na mesma proporção (e vice-versa).`,
        },
        {
          type: "compare",
          title: "L conservado: o que acontece com a energia cinética K = L²/(2I)?",
          left: {
            label: "Patinadora fecha os braços (I diminui)",
            tone: "neutral",
            items: [
              r`$L$ fica constante e $I$ diminui, logo $\omega$ aumenta.`,
              r`Como $K = \dfrac{L^2}{2I}$, a energia cinética **AUMENTA**!`,
              r`De onde vem a energia? Do **trabalho dos músculos** puxando os braços para dentro contra a tendência centrífuga.`,
            ],
          },
          right: {
            label: "Dois discos grudam girando (I aumenta)",
            tone: "neutral",
            items: [
              r`$L$ fica constante e $I_{\text{total}}$ aumenta, logo $\omega$ diminui.`,
              r`Como $K = \dfrac{L^2}{2I}$, a energia cinética **DIMINUI**!`,
              r`Para onde foi a energia? Virou **calor no atrito** entre os discos enquanto escorregavam até girar juntos.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como resolver colisões que envolvem rotação (bala na barra, pessoa no carrossel)",
          steps: [
            r`**Escolha o eixo certo:** se o alvo gira preso num pino, o pino faz uma força externa impulsiva durante o choque (por isso o momento linear $\vec p$ **NÃO** se conserva!). Mas tomando o **eixo exatamente no pino**, a força do pino tem $d_\perp = 0$ e **não gera torque**. Logo, conserve **$L$ em relação ao pino**!`,
            r`**Calcule $L_i$ antes do choque:** se for uma partícula vindo em linha reta, use $L_i = mv\,d_\perp$.`,
            r`**Calcule o $I_f$ total depois do choque:** some o $I$ do corpo rígido (em relação ao pino!) com $mr^2$ do projétil ou pessoa que ficou preso a distância $r$ do eixo.`,
            r`**Iguale $L_i = I_f\omega_f$** e isole $\omega_f$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Não misture os dois momentos em colisões com pino!** Quando uma bala acerta uma porta ou barra presa por um pino, $\vec P$ **não** se conserva (o pino segura a barra) e $K$ **não** se conserva se ficarem grudados. Só **$L$ em torno do pino** se conserva.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Pessoa andando até o centro da plataforma",
          open: true,
          statement: r`Uma plataforma horizontal ($I_{\text{plat}} = 200\text{ kg}\cdot\text{m}^2$) gira livremente a $1\text{ rad/s}$ com uma pessoa de $50\text{ kg}$ em pé na borda ($R = 2\text{ m}$). A pessoa caminha até o centro da plataforma. Qual é a nova velocidade angular e o que acontece com a energia cinética?`,
          understand: r`O atrito dos passos da pessoa é uma força interna ao sistema pessoa $+$ plataforma, e o eixo central não exerce torque no plano do giro. Portanto, $L$ se conserva.`,
          steps: [
            r`**Calcule $I_i$ inicial** (pessoa na borda conta como partícula a $r = R$): $$I_i = I_{\text{plat}} + mR^2 = 200 + 50\cdot 2^2 = 200 + 200 = 400\text{ kg}\cdot\text{m}^2.$$`,
            r`**Calcule $I_f$ final** (pessoa no centro, $r = 0$): $$I_f = 200 + 50\cdot 0^2 = 200\text{ kg}\cdot\text{m}^2.$$`,
            r`**Conserve $L = I\omega$:** $$400\cdot 1 = 200\,\omega_f \implies \omega_f = 2\text{ rad/s}.$$`,
            r`**Compare as energias cinéticas:** $K_i = \frac{1}{2}(400)(1)^2 = 200\text{ J}$, enquanto $K_f = \frac{1}{2}(200)(2)^2 = 400\text{ J}$. A energia dobrou graças ao trabalho muscular da pessoa caminhando para dentro!`,
          ],
          answer: r`$\omega_f = 2\text{ rad/s}$ (a energia cinética dobra de $200\text{ J}$ para $400\text{ J}$)`,
          takeaway: r`Na conservação de $L$, se $I$ cai pela metade, $\omega$ dobra — e $K = \frac{1}{2}I\omega^2$ dobra junto.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Bala alojada numa barra presa por um pino",
          open: true,
          statement: r`Uma bala de $10\text{ g}$ a $300\text{ m/s}$ atinge perpendicularmente a extremidade de uma barra homogênea parada de $1\text{ m}$ e $3\text{ kg}$, presa sem atrito por um pino no seu centro, e fica alojada na ponta. Qual é a velocidade angular $\omega_f$ logo após o impacto?`,
          understand: r`Durante o impacto, o pino aplica uma força na barra, então o momento linear não se conserva. Tomando o pino (centro da barra) como eixo, essa força tem torque zero, então o momento angular total em torno do centro se conserva.`,
          steps: [
            r`**Momento angular inicial** (só a bala tem movimento, a $d_\perp = L/2 = 0{,}5\text{ m}$ do pino, com $m = 0{,}01\text{ kg}$): $$L_i = m v\,d_\perp = 0{,}01 \cdot 300 \cdot 0{,}5 = 1{,}5\text{ kg}\cdot\text{m}^2/\text{s}.$$`,
            r`**Momento de inércia final** (barra pelo centro $+$ bala alojada a $0{,}5\text{ m}$): $$I_f = \frac{1}{12}ML^2 + m\left(\frac{L}{2}\right)^2 = \frac{1}{12}\cdot 3\cdot 1^2 + 0{,}01\cdot 0{,}5^2 = 0{,}25 + 0{,}0025 = 0{,}2525\text{ kg}\cdot\text{m}^2.$$`,
            r`**Conserve $L_i = L_f = I_f\omega_f$:** $$\omega_f = \frac{1{,}5}{0{,}2525} \approx 5{,}94\text{ rad/s}.$$`,
          ],
          answer: r`$\omega_f \approx 5{,}94\text{ rad/s}$`,
          pitfalls: [
            r`Tentar conservar o momento linear $mv = (M+m)v_{\text{CM}}$ (ignora o tranco do pino!) ou esquecer de incluir $m(L/2)^2$ da bala no $I_f$.`,
          ],
          takeaway: r`Choque com corpo preso em pino = conserve $L$ em torno do pino.`,
        },
        {
          type: "checkpoint",
          question: r`Uma patinadora girando no gelo puxa os braços para junto do corpo e reduz seu momento de inércia $I$ pela metade (sem torque externo). O que acontece com sua velocidade angular $\omega$ e sua energia cinética de rotação $K$?`,
          options: [
            {
              label: r`$\omega$ dobra e $K$ permanece constante`,
              feedback: r`$\omega$ realmente dobra para manter $L = I\omega$ constante, mas lembre de $K = \frac{1}{2}I\omega^2$: como $\omega$ está ao quadrado, $K$ não fica igual!`,
            },
            {
              label: r`$\omega$ dobra e $K$ também dobra`,
              correct: true,
              feedback: r`Exato! $I' = I/2 \implies \omega' = 2\omega$. Assim, $K' = \frac{1}{2}\left(\frac{I}{2}\right)(2\omega)^2 = 2\cdot\left(\frac{1}{2}I\omega^2\right) = 2K$. O ganho vem do trabalho dos braços.`,
            },
            {
              label: r`$\omega$ cai pela metade e $K$ também cai pela metade`,
              feedback: r`Com menos inércia ($I$ menor) e mesmo $L$, o giro fica mais **rápido**, não mais lento.`,
            },
          ],
        },
      ],
    },
    {
      id: "precessao",
      title: "Precessão: por que o pião não cai",
      blocks: [
        {
          type: "text",
          text: r`Coloque um pião parado inclinado sobre a ponta e solte: ele cai na mesma hora por causa do torque do peso. Mas gire o pião bem rápido e solte inclinado: em vez de tombar, o eixo dele começa a descrever lentamente um cone no ar! Esse movimento se chama **precessão**.`,
        },
        {
          type: "intuition",
          title: "Torque perpendicular a L desvia o eixo sem derrubá-lo",
          text: r`Lembre do movimento circular uniforme: uma força centrípeta sempre perpendicular à velocidade $\vec v$ muda a *direção* de $\vec v$ sem mudar o seu módulo — fazendo o carro fazer curva em círculo. No pião acontece a mesma mágica: o peso gera um torque $\vec\tau$ **horizontal**, perpendicular a $\vec L$. Como $d\vec L = \vec\tau\,dt$, o incremento $d\vec L$ aponta para o lado, apenas **girando a direção** do eixo do pião em círculo em vez de fazê-lo cair para baixo!`,
        },
        {
          type: "formula",
          title: "Velocidade angular de precessão",
          text: r`$$\Omega = \frac{\tau}{L} = \frac{Mgr}{I\omega}$$ onde $M$ é a massa do pião, $r$ é a distância da ponta de apoio ao CM, $I$ é o momento de inércia em torno do eixo de simetria e $\omega$ é a velocidade angular de rotação própria (válida no regime de giro rápido, $\omega \gg \Omega$).`,
        },
        {
          type: "warning",
          text: r`**Repare no $\omega$ no denominador!** Quanto **mais rápido** o pião ou giroscópio gira ($\omega$ maior), **mais lenta** é a precessão ($\Omega$ menor) e mais estável ele fica.`,
        },
        {
          type: "checkpoint",
          question: r`Um giroscópio está em precessão estável com frequência angular $\Omega$. Se você faz o rotor girar duas vezes mais rápido ($\omega \to 2\omega$), o que acontece com a velocidade de precessão $\Omega$?`,
          options: [
            {
              label: r`Cai pela metade ($\Omega/2$)`,
              correct: true,
              feedback: r`Isso mesmo! Como $\Omega = \dfrac{Mgr}{I\omega}$, dobrar o momento angular de giro $L = I\omega$ torna o eixo duas vezes mais "teimoso" para desviar, reduzindo $\Omega$ à metade.`,
            },
            {
              label: r`Dobra ($2\Omega$)`,
              feedback: r`Cuidado: $\omega$ está no **denominador** de $\Omega = \frac{Mgr}{I\omega}$, não no numerador!`,
            },
            {
              label: r`Não muda, pois o torque do peso $Mgr$ é o mesmo`,
              feedback: r`O torque $\tau$ é o mesmo, mas a mudança de direção $\Delta\theta \approx \dfrac{\tau\,\Delta t}{L}$ fica menor quando $L = I\omega$ é maior.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Disco de $I=3$ kg·m² a $4$ rad/s. Momento angular?`, r`$L=I\omega$.`, [r`$L=3\cdot4=12$ kg·m²/s.`], r`$12$ kg·m²/s`, {
        takeaway: r`Corpo rígido: $L=I\omega$.`,
      }),
      exm(r`Partícula de $2$ kg a $3$ m/s passando a $4$ m (distância perpendicular) de um ponto. $L$?`, r`$L=mvd_\perp$.`, [r`$L=2\cdot3\cdot4=24$ kg·m²/s.`], r`$24$ kg·m²/s`, {
        takeaway: r`Partícula em reta: $L=mv\times$ distância da reta ao ponto.`,
      }),
      exm(r`Patinadora reduz $I$ pela metade. O que acontece com $\omega$?`, r`$L=I\omega$ constante.`, [r`$I\omega=\frac I2\omega'\Rightarrow\omega'=2\omega$.`], r`Dobra`, {
        takeaway: r`Sem torque externo: $I$ e $\omega$ inversamente proporcionais.`,
      }),
      exm(r`O momento angular se conserva quando...`, r`$\frac{d\vec L}{dt}=\sum\vec\tau_{ext}$.`, [r`Se o torque externo resultante é zero, $\frac{d\vec L}{dt}=0$.`], r`O torque externo é nulo`, {
        takeaway: r`Paralelo exato com o momento linear (força externa nula).`,
      }),
      exm(r`Unidade de momento angular.`, r`$I\omega$: kg·m² $\times$ 1/s.`, [r`kg·m²/s, que é o mesmo que J·s.`], r`kg·m²/s`, {
        takeaway: r`kg·m²/s $=$ J·s (a unidade da constante de Planck).`,
      }),
    ],
    [
      exm(r`Patinadora com $I=4$ kg·m² a $2$ rev/s fecha os braços para $I=1{,}6$. Nova rotação?`, r`$I_1\omega_1=I_2\omega_2$ (pode usar rev/s dos dois lados).`, [r`$4\cdot2=1{,}6\,\omega_2\Rightarrow\omega_2=5$ rev/s.`], r`$5$ rev/s`, {
        takeaway: r`Na conservação, qualquer unidade de $\omega$ serve, se for a mesma dos dois lados.`,
      }),
      exm(r`Razão entre energias final e inicial no exercício anterior.`, r`$K=\frac{L^2}{2I}$ com $L$ fixo.`, [r`$\frac{K_f}{K_i}=\frac{I_i}{I_f}=\frac{4}{1{,}6}=2{,}5$.`], r`$2{,}5$ vezes maior`, {
        pitfalls: [r`Achar que a energia também se conserva.`],
        takeaway: r`$L$ constante e $I$ menor: energia de rotação maior (vem dos músculos).`,
      }),
      exm(r`Disco de $I=2$ a $10$ rad/s cai sobre outro igual parado; giram juntos. $\omega$ final?`, r`Conservação de $L$, como um choque inelástico.`, [r`$2\cdot10=(2+2)\omega\Rightarrow\omega=5$ rad/s.`, r`(A energia cai pela metade: o atrito entre os discos dissipou.)`], r`$5$ rad/s`, {
        takeaway: r`"Grudam girando" é o choque totalmente inelástico da rotação.`,
      }),
      exm(r`Torque de $4$ N·m por $3$ s. Variação de $L$?`, r`$\Delta L=\tau\Delta t$ (impulso angular).`, [r`$\Delta L=4\cdot3=12$ kg·m²/s.`], r`$12$ kg·m²/s`, {
        takeaway: r`Impulso angular: $\tau\Delta t=\Delta L$.`,
      }),
      exm(r`Planeta em órbita elíptica é mais rápido perto ou longe do Sol?`, r`A gravidade aponta para o Sol: torque zero, $L=mvr_\perp$ constante.`, [r`Com $L$ constante, $r$ menor exige $v$ maior.`], r`Mais rápido perto (2ª lei de Kepler)`, {
        takeaway: r`Força central $\Rightarrow L$ conservado.`,
      }),
    ],
    [
      exm(r`Bala de $10$ g a $300$ m/s se aloja na ponta de uma barra de $1$ m e $3$ kg presa pelo centro, perpendicular. $\omega$ final?`, r`Conserve $L$ em relação ao pino; a bala tem $L=mvr$.`, [r`Antes: $L=0{,}01\cdot300\cdot0{,}5=1{,}5$ kg·m²/s.`, r`Depois: $I=\frac1{12}\cdot3\cdot1^2+0{,}01\cdot0{,}5^2=0{,}2525$ kg·m².`, r`$\omega=\frac{1{,}5}{0{,}2525}\approx5{,}94$ rad/s.`], r`$\approx5{,}94$ rad/s`, {
        pitfalls: [r`Conservar o momento linear: o pino faz força externa durante o choque.`],
        takeaway: r`Choque com corpo preso num pino: conserve $L$ em relação ao pino.`,
      }),
      exm(r`Pessoa de $60$ kg corre a $3$ m/s tangente e pula na borda de um carrossel parado ($I=500$, $R=2$ m). $\omega$?`, r`$mvR=(I+mR^2)\omega$.`, [r`Antes: $L=60\cdot3\cdot2=360$ kg·m²/s.`, r`Depois: $I_{total}=500+60\cdot4=740$ kg·m².`, r`$\omega=\frac{360}{740}\approx0{,}49$ rad/s.`], r`$\approx0{,}49$ rad/s`, {
        takeaway: r`Pessoa na borda conta como partícula: $mR^2$.`,
      }),
      exm(r`Estrela de raio $7\times10^5$ km e período de $30$ dias colapsa em estrela de nêutrons de $10$ km. Novo período?`, r`$I\propto R^2$, $L$ constante: $T\propto R^2$.`, [r`$I\omega$ constante e $\omega=\frac{2\pi}T$: $\frac{R_1^2}{T_1}=\frac{R_2^2}{T_2}$.`, r`$T_2=T_1\left(\frac{R_2}{R_1}\right)^2=30\cdot86\,400\cdot\left(\frac{10}{7\times10^5}\right)^2\approx5{,}3\times10^{-4}$ s.`], r`$\approx5{,}3\times10^{-4}$ s (quase $2000$ voltas por segundo)`, {
        takeaway: r`Encolher muito $\Rightarrow$ girar absurdamente rápido (pulsares).`,
      }),
      exm(r`Pião de $0{,}5$ kg, CM a $4$ cm da ponta, $I=5\times10^{-4}$ kg·m², a $100$ rad/s ($g=10$). Taxa de precessão?`, r`$\Omega=\frac{Mgr}{I\omega}$.`, [r`$Mgr=0{,}5\cdot10\cdot0{,}04=0{,}2$ N·m.`, r`$I\omega=5\times10^{-4}\cdot100=0{,}05$ kg·m²/s.`, r`$\Omega=\frac{0{,}2}{0{,}05}=4$ rad/s.`], r`$4$ rad/s`, {
        takeaway: r`Precessão: torque dividido pelo momento angular.`,
      }),
      exm(r`$\vec r=\hat i+2\hat j$ m e $\vec p=3\hat i$ kg·m/s. $\vec L$?`, r`$\vec L=\vec r\times\vec p$.`, [r`$\hat i\times3\hat i=\vec0$; $2\hat j\times3\hat i=6(\hat j\times\hat i)=-6\hat k$.`], r`$-6\hat k$ kg·m²/s`, {
        takeaway: r`Só a parte de $\vec r$ perpendicular a $\vec p$ contribui.`,
      }),
    ],
    [
      exm(r`Barra de $M$ e $L$ em repouso numa mesa lisa recebe, na ponta, um impulso perpendicular $J$. Velocidade do CM e $\omega$?`, r`$J=Mv$; impulso angular em relação ao CM: $J\frac L2=\frac1{12}ML^2\omega$.`, [r`Translação: $J=Mv_{CM}\Rightarrow v_{CM}=\frac JM$.`, r`Rotação em torno do CM: $J\frac L2=\frac1{12}ML^2\omega\Rightarrow\omega=\frac{6J}{ML}$.`], r`$v=J/M$ e $\omega=6J/(ML)$`, {
        takeaway: r`Corpo livre: o CM translada como partícula e gira em torno do CM.`,
      }),
      exm(r`No caso anterior, que ponto da barra fica momentaneamente parado logo após o impulso?`, r`Velocidade de um ponto a $x$ do centro: $v_{CM}-\omega x=0$.`, [r`$x=\frac{v_{CM}}{\omega}=\frac{J/M}{6J/(ML)}=\frac L6$, do lado oposto à ponta atingida.`], r`A $L/6$ do centro, longe da ponta atingida (centro de percussão)`, {
        takeaway: r`É o "ponto doce" do taco: batendo ali, a mão não sente tranco.`,
      }),
      exm(r`Massa $m$ gira numa mesa lisa presa a um fio que passa por um furo; puxando o fio, o raio cai de $r_1$ a $r_2$. Razão das velocidades e trabalho feito?`, r`A tração aponta para o furo: torque zero, $L$ conserva.`, [r`$mv_1r_1=mv_2r_2\Rightarrow\frac{v_2}{v_1}=\frac{r_1}{r_2}$.`, r`$W=\Delta K=\frac12mv_1^2\left(\frac{r_1^2}{r_2^2}-1\right)$, positivo: quem puxa trabalha.`], r`$v_2/v_1=r_1/r_2$ e $W=\frac12mv_1^2(r_1^2/r_2^2-1)$`, {
        takeaway: r`Força central conserva $L$, mas pode mudar a energia.`,
      }),
      exm(r`Por que um helicóptero precisa de rotor de cauda?`, r`Sistema helicóptero: $L$ total começa zero.`, [r`O motor gira o rotor num sentido; pela conservação de $L$ (ou pela reação ao torque), a cabine tende a girar no oposto.`, r`O rotor de cauda empurra o ar de lado, fazendo um torque que compensa.`], r`Para anular o torque de reação do rotor principal`, {
        takeaway: r`Torques internos também vêm em pares: girar uma parte gira a outra ao contrário.`,
      }),
      exm(r`Mostre que $\frac{d\vec L}{dt}=\vec\tau$ para uma partícula.`, r`Derive $\vec r\times\vec p$ pela regra do produto.`, [r`$\frac{d\vec L}{dt}=\dot{\vec r}\times\vec p+\vec r\times\dot{\vec p}=\vec v\times m\vec v+\vec r\times\vec F$.`, r`$\vec v\times\vec v=\vec0$, então sobra $\vec r\times\vec F=\vec\tau$.`], r`O primeiro termo é zero; sobra $\vec r\times\vec F=\vec\tau$`, {
        takeaway: r`$\vec\tau=\frac{d\vec L}{dt}$ é a 2ª lei de Newton "vista" em rotação.`,
      }),
    ],
  ],
  moreTopics: [],
};
